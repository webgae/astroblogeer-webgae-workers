import type { APIRoute } from 'astro';
import { getBloggerFetchHeaders, getServerSecret } from '../../server-env';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
	const API_KEY = await getServerSecret('BLOGGER_API_KEY');
	const BLOG_ID = await getServerSecret('BLOGGER_BLOG_ID');

	if (!API_KEY || !BLOG_ID) {
		const missing = [
			!API_KEY ? 'BLOGGER_API_KEY' : null,
			!BLOG_ID ? 'BLOGGER_BLOG_ID' : null,
		].filter(Boolean);
		return new Response(
			JSON.stringify({ error: 'Blogger API credentials not configured', missing }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			},
		);
	}

	const url = new URL(request.url);
	const nextPageToken = url.searchParams.get('pageToken');
	const query = url.searchParams.get('q')?.trim();
	const label = url.searchParams.get('label')?.trim();

	let bloggerUrl: string;
	if (query) {
		bloggerUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts/search?q=${encodeURIComponent(query)}&key=${encodeURIComponent(API_KEY)}&fetchBodies=true&maxResults=20&status=PUBLISHED`;
	} else if (label) {
		bloggerUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts?labels=${encodeURIComponent(label)}&key=${encodeURIComponent(API_KEY)}&fetchBodies=true&maxResults=20&status=PUBLISHED`;
	} else {
		bloggerUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts?key=${encodeURIComponent(API_KEY)}&fetchBodies=true&maxResults=3&status=PUBLISHED`;
		if (nextPageToken) {
			bloggerUrl += `&pageToken=${encodeURIComponent(nextPageToken)}`;
		}
	}

	try {
		const response = await fetch(bloggerUrl, {
			headers: getBloggerFetchHeaders(request.url),
		});
		if (!response.ok) {
			let detail = response.statusText;
			try {
				const errJson = await response.json();
				detail = errJson?.error?.message || detail;
			} catch {
				// Ignore non-JSON error body
			}
			return new Response(JSON.stringify({ error: 'Failed to fetch posts', detail }), {
				status: response.status,
				headers: { 'Content-Type': 'application/json' },
			});
		}
		const data = await response.json();

		return new Response(JSON.stringify(data), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	} catch {
		return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
			status: 500,
			headers: { 'Content-Type': 'application/json' },
		});
	}
};
