import type { APIRoute } from 'astro';
import { getCloudflareEnv, getServerSecret } from '../../server-env';

export const prerender = false;

type EmailEnv = {
	EMAIL?: EmailBinding;
	CONTACT_EMAIL?: string;
};

const FROM_ADDRESS = 'contacto@webgae.com';
const SUBJECT = 'Nuevo mensaje desde webgae.com';

function json(body: Record<string, unknown>, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function getErrorCode(error: unknown): string | undefined {
	if (
		error &&
		typeof error === 'object' &&
		'code' in error &&
		typeof (error as { code?: unknown }).code === 'string'
	) {
		return (error as { code: string }).code;
	}
	return undefined;
}

function emailErrorResponse(error: unknown, context: string): Response {
	const code = getErrorCode(error);

	// TypeError sin code: payload mal formado (p. ej. falta `to` o una
	// dirección de correo sin `name`).
	if (!code && error instanceof TypeError) {
		console.error(`[${context}] TypeError en EMAIL.send (payload no válido):`, error);
		return json({ message: 'La solicitud de contacto no es válida.' }, 400);
	}

	switch (code) {
		case 'E_RECIPIENT_PLAN_RESTRICTED':
			console.error(`[${context}] Destinatario no verificado en el plan actual (${code}):`, error);
			return json(
				{ message: 'El destinatario del formulario no está habilitado para recibir correos.' },
				403
			);
		case 'E_RATE_LIMIT_EXCEEDED':
			console.error(`[${context}] Límite de envíos excedido (${code}):`, error);
			return json(
				{ message: 'Se han enviado demasiados mensajes. Inténtalo de nuevo en unos minutos.' },
				429
			);
		case 'E_SENDER_DOMAIN_NOT_AVAILABLE':
			console.error(`[${context}] Dominio remitente no disponible (${code}):`, error);
			return json({ message: 'No se pudo enviar el correo. Inténtalo de nuevo más tarde.' }, 400);
		case 'E_VALIDATION_ERROR':
			console.error(`[${context}] Error de validación de EMAIL.send (${code}):`, error);
			return json({ message: 'La solicitud de contacto no es válida.' }, 400);
		default:
			console.error(`[${context}] Error inesperado enviando el correo:`, error);
			return json(
				{ message: 'No se pudo enviar el correo. Inténtalo de nuevo más tarde.' },
				500
			);
	}
}

export const POST: APIRoute = async ({ request }) => {
	const runtimeEnv = await getCloudflareEnv<EmailEnv>();
	const emailBinding = runtimeEnv.EMAIL;
	const contactEmail =
		(await getServerSecret('CONTACT_EMAIL')) || runtimeEnv.CONTACT_EMAIL;

	if (!emailBinding || typeof emailBinding.send !== 'function') {
		console.error('Binding EMAIL no disponible en el entorno del Worker');
		return json({ message: 'Error de configuración del servicio de correo.' }, 500);
	}

	if (!contactEmail) {
		console.error('CONTACT_EMAIL no configurada en el entorno del Worker');
		return json({ message: 'Error de configuración del servicio de correo.' }, 500);
	}

	let data: {
		name?: string;
		email?: string;
		subject?: string;
		message?: string;
		website?: string;
	};
	try {
		data = await request.json();
	} catch {
		return json({ message: 'Solicitud no válida.' }, 400);
	}

	const { name, email, subject, message, website } = data ?? {};

	// 1. Honeypot check: Si el campo 'website' está lleno, es un bot
	if (website) {
		console.warn('Spam detectado vía honeypot');
		return json({ message: 'Spam detectado' }, 400);
	}

	if (!name || !email || !message) {
		return json(
			{ message: 'Faltan campos requeridos (nombre, email o mensaje)' },
			400
		);
	}

	// 2. Validación básica de spam para evitar strings sin sentido
	const isGibberish = (str: string) => {
		// Si el string es largo pero no tiene espacios, es probable que sea basura tipo "axHKADoIoCXDSdrAgDroFRNs"
		return str.length > 15 && !str.includes(' ');
	};

	if (isGibberish(name) || (subject && isGibberish(subject))) {
		console.warn('Spam detectado vía patrones de texto sin sentido');
		return json({ message: 'El contenido parece spam' }, 400);
	}

	const safeSubject = subject || 'Sin asunto';
	const text = [
		'Nuevo mensaje de contacto desde webgae.com',
		'',
		`Nombre: ${name}`,
		`Email: ${email}`,
		`Asunto: ${safeSubject}`,
		'',
		'Mensaje:',
		message,
	].join('\n');

	const html = `
		<h2>Nuevo Mensaje de Contacto</h2>
		<p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
		<p><strong>Email:</strong> ${escapeHtml(email)}</p>
		<p><strong>Asunto:</strong> ${escapeHtml(safeSubject)}</p>
		<p><strong>Mensaje:</strong></p>
		<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
	`;

	try {
		const result = await emailBinding.send({
			from: FROM_ADDRESS,
			to: contactEmail,
			replyTo: email,
			subject: SUBJECT,
			text,
			html,
		});

		return json({ message: 'Correo enviado con éxito', id: result.messageId });
	} catch (error) {
		return emailErrorResponse(error, 'send-email');
	}
};
