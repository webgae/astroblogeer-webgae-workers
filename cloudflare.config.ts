import { bindings, defineConfig } from "@cloudflare/config/public";

// Configuracion de Cloudflare Workers requerida por @astrojs/cloudflare v15+
// (@cloudflare/vite-plugin v2+). Consolida los valores de wrangler.jsonc y wrangler.toml.
export default defineConfig({
	// TODO: confirmar que este account_id corresponde a la cuenta de despliegue deseada
	// (tomado de wrangler.toml).
	accountId: "09d478adf120a3052d0e95d1993665dc",
	worker: {
		// TODO: confirmar el nombre definitivo del Worker:
		// wrangler.jsonc tenia "astroblogeer-webgae" y wrangler.toml tenia "astroblogger2".
		name: "astroblogeer-webgae",
		compatibilityDate: "2026-12-28",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			// Binding de Workers AI usado por /api/chat (proveniente de wrangler.toml).
			AI: bindings.ai(),
			// Binding KV de sesiones por defecto de Astro (proveniente de wrangler.jsonc).
			// TODO: confirmar que este KV namespace ID sigue activo.
			SESSION: bindings.kv({ id: "75339142f2804e08bb335eec9926ede0" }),
			// Variable no secreta (proveniente de wrangler.toml).
			CONTACT_EMAIL: bindings.text("ximosa@gmail.com"),
			// TODO: definir secretos con `wrangler secret put <NOMBRE>` o en el panel de Cloudflare:
			// - RESEND_API_KEY
			// - EMAIL_FROM (opcional)
			// - AI_MODEL (opcional)
			// - BLOGGER_API_KEY (si se usan rutas dinamicas de Blogger)
			// - BLOGGER_BLOG_ID (si se usan rutas dinamicas de Blogger)
		},
	},
});
