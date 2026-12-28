globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { t as Resend } from "./dist_yBtszrDg.mjs";
// src/pages/api/send-email.ts
var send_email_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var POST = async ({ request, locals }) => {
	const resendApiKey = process.env.RESEND_API_KEY || locals && locals.runtime && locals.runtime.env && locals.runtime.env.RESEND_API_KEY;
	if (!resendApiKey) {
		console.error("RESEND_API_KEY no encontrada en ninguna fuente");
		return new Response(JSON.stringify({ message: "Error de configuración: No se encontró la RESEND_API_KEY." }), { status: 500 });
	}
	const resend = new Resend(resendApiKey);
	try {
		const { name, email, subject, message, website } = await request.json();
		if (website) {
			console.warn("Spam detectado vía honeypot");
			return new Response(JSON.stringify({ message: "Spam detectado" }), { status: 400 });
		}
		if (!name || !email || !message) return new Response(JSON.stringify({ message: "Faltan campos requeridos (nombre, email o mensaje)" }), { status: 400 });
		const isGibberish = (str) => {
			return str.length > 15 && !str.includes(" ");
		};
		if (isGibberish(name) || subject && isGibberish(subject)) {
			console.warn("Spam detectado vía patrones de texto sin sentido");
			return new Response(JSON.stringify({ message: "El contenido parece spam" }), { status: 400 });
		}
		const sendResult = await resend.emails.send({
			from: "Formulario Webgae <onboarding@resend.dev>",
			to: ["ximosa@gmail.com"],
			reply_to: email,
			subject: `Nuevo mensaje de ${name}: ${subject || "Sin asunto"}`,
			html: `
				<h2>Nuevo Mensaje de Contacto</h2>
				<p><strong>Nombre:</strong> ${name}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p><strong>Asunto:</strong> ${subject}</p>
				<p><strong>Mensaje:</strong></p>
				<p>${message.replace(/\n/g, "<br>")}</p>
			`
		});
		if (sendResult.error) {
			console.error("Error enviando email con Resend:", sendResult.error);
			return new Response(JSON.stringify({
				message: "Error al enviar el correo con Resend",
				error: sendResult.error
			}), { status: 500 });
		}
		return new Response(JSON.stringify({
			message: "Correo enviado con éxito",
			id: sendResult.data?.id
		}), { status: 200 });
	} catch (error) {
		console.error("Excepción en el servidor:", error);
		return new Response(JSON.stringify({
			message: "Error interno del servidor",
			error: error instanceof Error ? error.message : String(error)
		}), { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/send-email@_@ts
var page = () => send_email_exports;
export { page };

//# sourceMappingURL=send-email_BEix-yGt.mjs.map