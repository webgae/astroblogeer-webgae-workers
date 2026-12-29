/// <reference types="astro/client" />

interface ImportMetaEnv {
	// Variables de servidor (también disponibles en runtime vía
	// locals.runtime.env en Cloudflare). Nunca expongas secretos con
	// prefijo PUBLIC_ salvo que sean realmente públicos.
	readonly CONTACT_EMAIL?: string;
	readonly AI_MODEL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

declare global {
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

	// Binding de Cloudflare Email Sending configurado en wrangler.jsonc
	// ("send_email": [{ "name": "EMAIL" }]).
	interface EmailBinding {
		send(message: {
			from: string | { email: string; name?: string };
			to:
				| string
				| { email: string; name?: string }
				| Array<string | { email: string; name?: string }>;
			subject: string;
			html?: string;
			text?: string;
			replyTo?: string | { email: string; name?: string };
			cc?:
				| string
				| { email: string; name?: string }
				| Array<string | { email: string; name?: string }>;
			bcc?:
				| string
				| { email: string; name?: string }
				| Array<string | { email: string; name?: string }>;
			headers?: Record<string, string>;
		}): Promise<{ messageId: string }>;
	}

	namespace App {
		interface Locals {
			runtime?: {
				env: {
					AI?: WorkersAiBinding;
					EMAIL?: EmailBinding;
					CONTACT_EMAIL?: string;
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
