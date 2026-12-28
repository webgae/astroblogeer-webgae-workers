/// <reference types="astro/client" />

interface ImportMetaEnv {
	// Variables de servidor (también disponibles en runtime vía
	// locals.runtime.env en Cloudflare). Nunca expongas secretos con
	// prefijo PUBLIC_ salvo que sean realmente públicos.
	readonly RESEND_API_KEY?: string;
	readonly CONTACT_EMAIL?: string;
	readonly EMAIL_FROM?: string;
	readonly AI_MODEL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

// Binding mínimo de Workers AI usado por /api/chat (evita depender de
// @cloudflare/workers-types solo para este método).
interface WorkersAiBinding {
	run(
		model: string,
		input: {
			messages: Array<{ role: string; content: string }>;
			max_tokens?: number;
			temperature?: number;
		}
	): Promise<Record<string, unknown>>;
}

declare global {
	namespace App {
		interface Locals {
			runtime?: {
				env: {
					AI?: WorkersAiBinding;
					RESEND_API_KEY?: string;
					CONTACT_EMAIL?: string;
					EMAIL_FROM?: string;
					AI_MODEL?: string;
				};
				cf?: unknown;
				ctx?: {
					waitUntil?: (promise: Promise<unknown>) => void;
				};
			};
		}
	}
}

export {};
