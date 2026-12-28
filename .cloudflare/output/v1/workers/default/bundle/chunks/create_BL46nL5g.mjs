globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
// src/pages/api/posts/create.ts
var create_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request, cookies }) => {
	const accessToken = cookies.get("google_access_token")?.value;
	if (!accessToken) return new Response(JSON.stringify({ error: "No autorizado" }), { status: 401 });
	const BLOG_ID = process.env.BLOGGER_BLOG_ID;
	if (!BLOG_ID) return new Response(JSON.stringify({ error: "BLOG_ID no configurado" }), { status: 500 });
	try {
		const { title, content, labels } = await request.json();
		if (!title || !content) return new Response(JSON.stringify({ error: "Título y contenido son obligatorios" }), { status: 400 });
		const requestBody = {
			kind: "blogger#post",
			blog: { id: BLOG_ID },
			title,
			content,
			labels: labels || []
		};
		const createResponse = await fetch(`https://www.googleapis.com/blogger/v3/blogs/${BLOG_ID}/posts/?isDraft=true`, {
			method: "POST",
			headers: {
				"Authorization": `Bearer ${accessToken}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(requestBody)
		});
		if (!createResponse.ok) {
			const errorData = await createResponse.json();
			console.error("Error al crear post en Blogger:", errorData);
			return new Response(JSON.stringify({
				error: "Error al crear post en Blogger",
				details: errorData
			}), { status: createResponse.status });
		}
		const newPost = await createResponse.json();
		return new Response(JSON.stringify(newPost), { status: 201 });
	} catch (error) {
		console.error("Error interno:", error);
		return new Response(JSON.stringify({ error: "Error interno del servidor" }), { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/api/posts/create@_@ts
var page = () => create_exports;
export { page };

//# sourceMappingURL=create_BL46nL5g.mjs.map