globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
// src/pages/api/posts.ts
var posts_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var GET = async ({ request }) => {
	const API_KEY = process.env.BLOGGER_API_KEY;
	const BLOG_ID = process.env.BLOGGER_BLOG_ID;
	if (!API_KEY || !BLOG_ID) return new Response(JSON.stringify({ error: "Blogger API credentials not configured" }), { status: 500 });
	const nextPageToken = new URL(request.url).searchParams.get("pageToken");
	let bloggerUrl = `https://www.googleapis.com/blogger/v3/blogs/${BLOG_ID}/posts?key=${API_KEY}&fetchBodies=true&maxResults=3&status=PUBLISHED`;
	if (nextPageToken) bloggerUrl += `&pageToken=${nextPageToken}`;
	try {
		const response = await fetch(bloggerUrl);
		if (!response.ok) return new Response(JSON.stringify({ error: "Failed to fetch posts" }), { status: 500 });
		const data = await response.json();
		return new Response(JSON.stringify(data), { status: 200 });
	} catch (error) {
		return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/posts@_@ts
var page = () => posts_exports;
export { page };

//# sourceMappingURL=posts_C0yKXtii.mjs.map