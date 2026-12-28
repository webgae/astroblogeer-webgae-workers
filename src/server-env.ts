import { getSecret } from 'astro:env/server';

export async function getCloudflareEnv<
	T extends Record<string, unknown> = Record<string, unknown>,
>(): Promise<Partial<T>> {
	try {
		const cfModule = 'cloudflare:workers';
		const mod = await import(/* @vite-ignore */ cfModule);
		return (mod?.env ?? {}) as Partial<T>;
	} catch {
		return {};
	}
}

function normalizeSecret(value: unknown): string | undefined {
	if (typeof value !== 'string') return undefined;
	const trimmed = value.trim();
	return trimmed ? trimmed : undefined;
}

export async function getServerSecret(key: string): Promise<string | undefined> {
	const fromAstro = normalizeSecret(getSecret(key));
	if (fromAstro) return fromAstro;

	const fromImportMeta = normalizeSecret(
		(import.meta.env as Record<string, string | undefined>)[key],
	);
	if (fromImportMeta) return fromImportMeta;

	if (typeof process !== 'undefined') {
		const fromProcess = normalizeSecret(process.env?.[key]);
		if (fromProcess) return fromProcess;
	}

	const cfEnv = await getCloudflareEnv<Record<string, unknown>>();
	return normalizeSecret(cfEnv[key]);
}

export function getBloggerFetchHeaders(
	requestUrl?: URL | string,
): Record<string, string> {
	const headers: Record<string, string> = { Accept: 'application/json' };
	if (requestUrl) {
		try {
			const origin = new URL(String(requestUrl)).origin;
			if (origin.startsWith('http://') || origin.startsWith('https://')) {
				headers.Referer = `${origin}/`;
			}
		} catch {
			// Ignore malformed URLs
		}
	}
	return headers;
}
