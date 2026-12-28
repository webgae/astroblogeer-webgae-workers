import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
	const resendApiKey =
		import.meta.env.RESEND_API_KEY ||
		process.env.RESEND_API_KEY ||
		(locals && locals.runtime && locals.runtime.env && locals.runtime.env.RESEND_API_KEY);

	if (!resendApiKey) {
		console.error('RESEND_API_KEY no encontrada en ninguna fuente');
		return new Response(
			JSON.stringify({
				message: 'Error de configuración: No se encontró la RESEND_API_KEY.',
			}),
			{ status: 500 }
		);
	}

	const resend = new Resend(resendApiKey);

	try {
		const data = await request.json();
		const { name, email, subject, message, website } = data;

		// 1. Honeypot check: Si el campo 'website' está lleno, es un bot
		if (website) {
			console.warn('Spam detectado vía honeypot');
			return new Response(
				JSON.stringify({ message: 'Spam detectado' }),
				{ status: 400 }
			);
		}

		if (!name || !email || !message) {
			return new Response(
				JSON.stringify({ message: 'Faltan campos requeridos (nombre, email o mensaje)' }),
				{ status: 400 }
			);
		}

		// 2. Validación básica de spam para evitar strings sin sentido
		const isGibberish = (str: string) => {
			// Si el string es largo pero no tiene espacios, es probable que sea basura tipo "axHKADoIoCXDSdrAgDroFRNs"
			return str.length > 15 && !str.includes(' ');
		};

		if (isGibberish(name) || (subject && isGibberish(subject))) {
			console.warn('Spam detectado vía patrones de texto sin sentido');
			return new Response(
				JSON.stringify({ message: 'El contenido parece spam' }),
				{ status: 400 }
			);
		}

		const sendResult = await resend.emails.send({
			from: 'Formulario Webgae <onboarding@resend.dev>',
			to: ['ximosa@gmail.com'],
			reply_to: email,
			subject: `Nuevo mensaje de ${name}: ${subject || 'Sin asunto'}`,
			html: `
				<h2>Nuevo Mensaje de Contacto</h2>
				<p><strong>Nombre:</strong> ${name}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p><strong>Asunto:</strong> ${subject}</p>
				<p><strong>Mensaje:</strong></p>
				<p>${message.replace(/\n/g, '<br>')}</p>
			`,
		});

		if (sendResult.error) {
			console.error('Error enviando email con Resend:', sendResult.error);
			return new Response(
				JSON.stringify({
					message: 'Error al enviar el correo con Resend',
					error: sendResult.error
				}),
				{ status: 500 }
			);
		}

		return new Response(
			JSON.stringify({ message: 'Correo enviado con éxito', id: sendResult.data?.id }),
			{ status: 200 }
		);
	} catch (error) {
		console.error('Excepción en el servidor:', error);
		return new Response(
			JSON.stringify({
				message: 'Error interno del servidor',
				error: error instanceof Error ? error.message : String(error)
			}),
			{ status: 500 }
		);
	}
};
