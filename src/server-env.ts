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

export async function getServerSecret(key: string): Promise<string | undefined> {
	const fromAstro = getSecret(key);
	if (fromAstro) return fromAstro;

	const fromImportMeta = (import.meta.env as Record<string, string | undefined>)[key];
	if (fromImportMeta) return fromImportMeta;

	if (typeof process !== 'undefined' && process.env?.[key]) {
		return process.env[key];
	}

	const cfEnv = await getCloudflareEnv<Record<string, unknown>>();
	const fromCf = cfEnv[key];
	return typeof fromCf === 'string' && fromCf ? fromCf : undefined;
}
