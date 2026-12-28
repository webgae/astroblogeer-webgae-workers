import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { slugify } from '../utils';
import { getBloggerFetchHeaders, getServerSecret } from '../server-env';

export const prerender = false;

export async function GET(context) {
	const API_KEY = await getServerSecret('BLOGGER_API_KEY');
	const BLOG_ID = await getServerSecret('BLOGGER_BLOG_ID');

	let posts = [];
	if (API_KEY && BLOG_ID) {
		try {
			const URL = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(BLOG_ID)}/posts?key=${encodeURIComponent(API_KEY)}&fetchBodies=true&maxResults=500`;
			const response = await fetch(URL, {
				headers: getBloggerFetchHeaders(context.request?.url || context.url),
			});
			if (response.ok) {
				const data = await response.json();
				posts = data.items || [];
			}
		} catch (error) {
			console.warn('Could not fetch Blogger posts for RSS feed:', error);
		}
	}

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: post.title,
			pubDate: new Date(post.published),
			description: post.content.substring(0, 200) + '...',
			link: `/blog/${slugify(post.title)}/`,
		})),
	});
}
