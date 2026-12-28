globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
// src/pages/api/blogger/labels.ts
var labels_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async () => {
	return new Response(JSON.stringify([
		"Diseño Web",
		"Desarrollo Web",
		"Recursos"
	]), { status: 200 });
};
// \0virtual:astro:page:src/pages/api/blogger/labels@_@ts
var page = () => labels_exports;
export { page };

//# sourceMappingURL=labels_BknaZZfw.mjs.map