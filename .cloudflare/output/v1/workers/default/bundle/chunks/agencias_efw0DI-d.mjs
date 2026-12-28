globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { b as maybeRenderHead, k as createComponent, l as renderComponent, y as renderTemplate } from "./compiler_Q2jw90EZ.mjs";
import { t as $$Layout } from "./Layout_DuIqADtY.mjs";
import { t as $$HeroIllustration } from "./HeroIllustration_GaC0D-oj.mjs";
// src/pages/agencias.astro
var agencias_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Agencias,
	file: () => $$file,
	url: () => $$url
});
var $$Agencias = createComponent(($$result, $$props, $$slots) => {
	const metadata = {
		title: "Agencias (Marca Blanca) - Webgae",
		description: "Servicios de desarrollo we marca blanca para agencias de marketing y diseño. Escala tu agencia con un socio técnico confiable."
	};
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": metadata.title,
		"description": metadata.description
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="relative min-h-[80vh] flex items-center bg-white dark:bg-black overflow-hidden border-b border-gray-200 dark:border-gray-800"><div class="relative z-10 max-w-7xl mx-auto px-6 w-full py-20"><div class="max-w-3xl"><h1 class="text-5xl md:text-7xl font-bold tracking-tighter text-black dark:text-white mb-6">Tú diseñas y vendes.<br><span class="text-gray-500">Yo construyo.</span></h1><p class="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed font-light">Desarrollo web marca blanca para agencias creativas. Entrega proyectos técnicamente perfectos sin contratar un equipo in-house.</p><div class="flex flex-col sm:flex-row gap-4"><a href="#contacto" class="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-black border border-transparent rounded-none hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-colors duration-200">Contactar como Agencia</a><a href="#beneficios" class="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-black bg-transparent border border-black rounded-none hover:bg-black hover:text-white dark:text-white dark:border-white dark:hover:bg-white dark:hover:text-black transition-colors duration-200">Ver Beneficios</a></div></div></div><!-- Hero Illustration (Bottom Left Absolute) --><div class="absolute bottom-0 right-0 md:right-10 lg:right-20 pointer-events-none transform scale-75 md:scale-100 origin-bottom-right opacity-80 z-0">${renderComponent($$result, "HeroIllustration", $$HeroIllustration, {})}</div></section><section id="beneficios" class="py-24 bg-gray-50 dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800"><div class="max-w-7xl mx-auto px-6"><h2 class="text-3xl font-bold mb-16 text-black dark:text-white tracking-tight">Por qué elegirme como tu socio técnico</h2><div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8"><!-- Card 1 --><div class="p-8 bg-white dark:bg-black border border-gray-100 dark:border-gray-800 hover:border-black dark:hover:border-white transition-colors duration-300"><div class="w-12 h-12 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center mb-6"><svg class="w-6 h-6 text-black dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg></div><h3 class="text-xl font-bold mb-3 text-black dark:text-white">Escalabilidad</h3><p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Aumenta tu capacidad de producción sin los costes fijos de contratar empleados.</p></div><!-- Card 2 --><div class="p-8 bg-white dark:bg-black border border-gray-100 dark:border-gray-800 hover:border-black dark:hover:border-white transition-colors duration-300"><div class="w-12 h-12 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center mb-6"><svg class="w-6 h-6 text-black dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg></div><h3 class="text-xl font-bold mb-3 text-black dark:text-white">100% Marca Blanca</h3><p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Trabajo bajo tu marca. Tu cliente nunca sabrá que existo a menos que tú lo decidas.</p></div><!-- Card 3 --><div class="p-8 bg-white dark:bg-black border border-gray-100 dark:border-gray-800 hover:border-black dark:hover:border-white transition-colors duration-300"><div class="w-12 h-12 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center mb-6"><svg class="w-6 h-6 text-black dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><h3 class="text-xl font-bold mb-3 text-black dark:text-white">Calidad Técnica</h3><p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Código limpio, optimizado para SEO y performance. Nada de plantillas baratas.</p></div><!-- Card 4 --><div class="p-8 bg-white dark:bg-black border border-gray-100 dark:border-gray-800 hover:border-black dark:hover:border-white transition-colors duration-300"><div class="w-12 h-12 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center mb-6"><svg class="w-6 h-6 text-black dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><h3 class="text-xl font-bold mb-3 text-black dark:text-white">Plazos Garantizados</h3><p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">Fechas de entrega serias. Comunicación fluida para que tus proyectos no se retrasen.</p></div></div></div></section><section class="py-24 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800"><div class="max-w-7xl mx-auto px-6"><h2 class="text-3xl font-bold mb-16 text-black dark:text-white tracking-tight">Cómo funciona</h2><div class="grid md:grid-cols-4 gap-8">${[
		{
			step: "01",
			title: "Briefing",
			desc: "Me pasas el diseño (Figma, XD) y los requisitos funcionales."
		},
		{
			step: "02",
			title: "Desarrollo",
			desc: "Construyo el sitio en entorno de pruebas privado."
		},
		{
			step: "03",
			title: "QA & Review",
			desc: "Revisión conjunta y ajustes finales."
		},
		{
			step: "04",
			title: "Entrega",
			desc: "Migración al servidor del cliente o entrega de archivos."
		}
	].map((item) => renderTemplate`<div class="group"><div class="text-4xl font-bold text-gray-200 dark:text-gray-800 mb-4 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">${item.step}</div><h3 class="text-lg font-bold mb-2 text-black dark:text-white">${item.title}</h3><p class="text-gray-600 dark:text-gray-400 text-sm">${item.desc}</p></div>`)}</div></div></section><section class="py-24 bg-gray-50 dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800"><div class="max-w-7xl mx-auto px-6 text-center"><h2 class="text-2xl font-bold mb-12 text-black dark:text-white tracking-tight">Experto en tu Stack</h2><div class="flex flex-wrap justify-center gap-x-12 gap-y-8">${[
		"WordPress",
		"WooCommerce",
		"Astro",
		"Next.js",
		"React",
		"Tailwind CSS"
	].map((tech) => renderTemplate`<span class="text-xl md:text-2xl text-gray-400 hover:text-black dark:hover:text-white font-medium cursor-default transition-colors duration-300">${tech}</span>`)}</div></div></section><section id="contacto" class="py-32 bg-white dark:bg-black flex items-center justify-center px-6"><div class="text-center max-w-2xl"><h2 class="text-4xl md:text-5xl font-bold mb-8 text-black dark:text-white tracking-tighter">¿Listo para escalar?</h2><p class="text-xl text-gray-600 dark:text-gray-400 mb-10 font-light">Hablemos sobre cómo puedo ayudar a tu agencia a entregar más y mejores proyectos web.</p><a href="/contact" class="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white bg-black rounded-none hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 transition-all duration-200 shadow-lg">Contactar Ahora</a></div></section>` })}`;
}, "/src/pages/agencias.astro", void 0);
var $$file = "/app/applet/src/pages/agencias.astro";
var $$url = "/agencias";
// \0virtual:astro:page:src/pages/agencias@_@astro
var page = () => agencias_exports;
export { page };

//# sourceMappingURL=agencias_efw0DI-d.mjs.map