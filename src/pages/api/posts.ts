import type { APIRoute } from 'astro';
import { getFirstImage } from '../../utils';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
	const API_KEY = import.meta.env.BLOGGER_API_KEY || process.env.BLOGGER_API_KEY;
	const BLOG_ID = import.meta.env.BLOGGER_BLOG_ID || process.env.BLOGGER_BLOG_ID;

	if (!API_KEY || !BLOG_ID) {
		return new Response(JSON.stringify({ error: 'Blogger API credentials not configured' }), { status: 500 });
	}

	const url = new URL(request.url);
	const nextPageToken = url.searchParams.get('pageToken');

	let bloggerUrl = `https://www.googleapis.com/blogger/v3/blogs/${BLOG_ID}/posts?key=${API_KEY}&fetchBodies=true&maxResults=3&status=PUBLISHED`;

	if (nextPageToken) {
		bloggerUrl += `&pageToken=${nextPageToken}`;
	}

	try {
		const response = await fetch(bloggerUrl);
		if (!response.ok) {
			return new Response(JSON.stringify({ error: 'Failed to fetch posts' }), { status: 500 });
		}
		const data = await response.json();

		return new Response(JSON.stringify(data), { status: 200 });
	} catch (error) {
		return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
	}
};
