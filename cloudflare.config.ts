import { bindings, defineConfig } from "@cloudflare/config/public";

// Configuracion de Cloudflare Workers requerida por @astrojs/cloudflare v15+
// (@cloudflare/vite-plugin v2+). Consolida los valores de wrangler.jsonc y wrangler.toml.
export default defineConfig({
	// TODO: confirmar que este account_id corresponde a la cuenta de despliegue deseada
	// (tomado de wrangler.toml).
	accountId: "09d478adf120a3052d0e95d1993665dc",
	worker: {
		name: "astroblogeer-webgae-workers",
		compatibilityDate: "2026-12-28",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			// Binding de Workers AI usado por /api/chat (proveniente de wrangler.toml).
			AI: bindings.ai(),
			// Cloudflare Email Sending: restringido a un remitente y un destinatario verificados.
			EMAIL: bindings.sendEmail({
				destinationAddress: "ximosa@gmail.com",
				allowedSenderAddresses: ["contacto@webgae.com"],
			}),
			// Binding KV de sesiones por defecto de Astro (proveniente de wrangler.jsonc).
			// TODO: confirmar que este KV namespace ID sigue activo.
			SESSION: bindings.kv({ id: "75339142f2804e08bb335eec9926ede0" }),
			// Variables no secretas (sincronizadas con wrangler.jsonc).
			BLOGGER_BLOG_ID: bindings.text("2756493429384988662"),
			CONTACT_EMAIL: bindings.text("ximosa@gmail.com"),
			SITE: bindings.text("https://webgae.com"),
			// Secretos requeridos (configurar con `wrangler secret put <NOMBRE>`):
			// - BLOGGER_API_KEY
			// Opcionales: AI_MODEL
		},
	},
});
