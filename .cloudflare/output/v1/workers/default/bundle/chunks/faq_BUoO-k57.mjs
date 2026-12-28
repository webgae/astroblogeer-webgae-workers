globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { b as maybeRenderHead, k as createComponent, l as renderComponent, y as renderTemplate } from "./compiler_Q2jw90EZ.mjs";
import { t as $$Layout } from "./Layout_DuIqADtY.mjs";
import { t as $$BaseHead } from "./BaseHead_BB_-qCJQ.mjs";
import { t as FaqAccordion } from "./FaqAccordion_C07DIBz-.mjs";
// src/pages/faq.astro
var faq_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Faq,
	file: () => $$file,
	url: () => $$url
});
var $$Faq = createComponent(($$result, $$props, $$slots) => {
	const pageTitle = "Preguntas Frecuentes";
	const description = "Encuentra respuestas a las preguntas más comunes sobre nuestros servicios de desarrollo web.";
	const faqs = [
		{
			question: "¿Qué tipo de servicios de desarrollo web ofrecen?",
			answer: "Ofrecemos una amplia gama de servicios, incluyendo desarrollo web a medida, creación de tiendas online (e-commerce), optimización SEO, mantenimiento web, consultoría y desarrollo de aplicaciones web personalizadas."
		},
		{
			question: "¿Cuál es el proceso de trabajo para un nuevo proyecto web?",
			answer: "Nuestro proceso generalmente incluye una fase inicial de consulta y descubrimiento, planificación detallada, diseño UI/UX, desarrollo, pruebas exhaustivas, lanzamiento y soporte post-lanzamiento. Mantenemos una comunicación constante con el cliente en cada etapa."
		},
		{
			question: "¿Cuánto tiempo tarda en desarrollarse un sitio web?",
			answer: "El tiempo de desarrollo varía significativamente según la complejidad y el alcance del proyecto. Un sitio web básico puede tardar de 2 a 4 semanas, mientras que proyectos más complejos como tiendas online o aplicaciones personalizadas pueden llevar de 2 a 4 meses o más."
		},
		{
			question: "¿Cuál es el costo de un sitio web?",
			answer: "El costo depende de muchos factores, como las funcionalidades requeridas, el diseño, el número de páginas y la complejidad general. Ofrecemos presupuestos personalizados después de una consulta inicial para entender tus necesidades específicas. Puedes consultar nuestra página de Precios para más detalles."
		},
		{
			question: "¿Ofrecen servicios de mantenimiento web?",
			answer: "Sí, ofrecemos planes de mantenimiento mensual que incluyen actualizaciones de seguridad, copias de seguridad regulares, monitoreo de rendimiento y soporte técnico para asegurar que tu sitio web funcione siempre de manera óptima."
		},
		{
			question: "¿Pueden ayudarme con el SEO de mi sitio web?",
			answer: "Absolutamente. Ofrecemos servicios de optimización SEO para mejorar la visibilidad de tu sitio web en los motores de búsqueda. Esto incluye auditorías SEO, investigación de palabras clave, optimización on-page y estrategias de contenido."
		},
		{
			question: "¿Qué plataformas de e-commerce utilizan?",
			answer: "Somos especialistas en WooCommerce para WordPress, pero también trabajamos con otras plataformas según las necesidades del cliente. Nos adaptamos para ofrecer la mejor solución para tu tienda online."
		},
		{
			question: "¿Necesito tener el contenido listo antes de empezar el proyecto?",
			answer: "No es estrictamente necesario tener todo el contenido listo al inicio, pero es muy recomendable tener al menos un borrador o una idea clara. El contenido es fundamental para el diseño y la estructura del sitio, y tenerlo a tiempo ayuda a evitar retrasos."
		},
		{
			question: "¿Mi sitio web será responsive (adaptable a móviles)?",
			answer: "Sí, todos los sitios web que desarrollamos son completamente responsive, lo que significa que se verán y funcionarán perfectamente en cualquier dispositivo, ya sea un ordenador de escritorio, una tablet o un smartphone."
		},
		{
			question: "¿Cómo puedo solicitar un presupuesto?",
			answer: "Puedes solicitar un presupuesto a través de nuestra página de Contacto, rellenando el formulario o enviándonos un correo electrónico. Nos pondremos en contacto contigo lo antes posible para discutir tu proyecto."
		},
		{
			question: "¿Ofrecen garantía sobre sus trabajos?",
			answer: "Sí, todos nuestros proyectos incluyen un período de garantía post-lanzamiento para cubrir cualquier error o problema que pueda surgir y que esté relacionado con nuestro desarrollo. La satisfacción del cliente es nuestra prioridad."
		},
		{
			question: "¿Puedo actualizar el contenido de mi sitio web yo mismo?",
			answer: "Sí, la mayoría de los sitios web que desarrollamos incluyen un sistema de gestión de contenido (CMS) fácil de usar, como WordPress, que te permitirá actualizar textos, imágenes y otras secciones sin necesidad de conocimientos técnicos avanzados."
		},
		{
			question: "¿Qué métodos de pago aceptan?",
			answer: "Aceptamos diversas formas de pago, incluyendo transferencias bancarias y pagos a través de plataformas seguras. Los detalles específicos se discutirán durante la fase de contratación."
		},
		{
			question: "¿Trabajan con clientes internacionales?",
			answer: "Sí, trabajamos con clientes de todo el mundo. La comunicación se realiza principalmente de forma remota a través de videollamadas, correo electrónico y herramientas de gestión de proyectos."
		},
		{
			question: "¿Qué es el diseño UI/UX y por qué es importante?",
			answer: "UI (User Interface) se refiere a la interfaz de usuario (lo que ves y con lo que interactúas), mientras que UX (User Experience) se refiere a la experiencia general del usuario al interactuar con el sitio. Ambos son cruciales para crear un sitio web atractivo, intuitivo y fácil de usar, lo que mejora la satisfacción del usuario y los resultados de tu negocio."
		}
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BaseHead", $$BaseHead, {
		"title": pageTitle,
		"description": description
	})}${maybeRenderHead($$result)}<section class="w-screen ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] text-center p-0 bg-gradient-to-r from-accent to-accent-dark text-white relative z-10 overflow-hidden"><div class="max-w-[1200px] mx-auto py-[clamp(3rem,8vh,6rem)] px-8 md:py-10 md:px-4"><h1 class="text-[clamp(2.5rem,5vw,3.5rem)] mb-4 text-white font-extrabold tracking-tight md:text-4xl">${pageTitle}</h1><p class="text-[clamp(1rem,2.5vw,1.3rem)] max-w-[800px] mx-auto mb-6 leading-relaxed opacity-95 md:text-base">Encuentra respuestas a las preguntas más frecuentes sobre nuestros servicios de desarrollo web y cómo podemos ayudarte.</p></div></section><main class="max-w-[1280px] mx-auto p-8 md:p-4"><section class="flex flex-col gap-8"><div class="max-w-[900px] mx-auto p-8 bg-white dark:bg-component-bg rounded-lg shadow-sm">${renderComponent($$result, "FaqAccordion", FaqAccordion, {
		"client:load": true,
		"items": faqs,
		"client:component-hydration": "load",
		"client:component-path": "/src/components/FaqAccordion.jsx",
		"client:component-export": "default"
	})}</div></section><section class="text-center py-12 px-8 bg-white dark:bg-component-bg rounded-xl shadow-lg mt-12"><h2 class="text-gray-900 dark:text-white text-4xl mb-4 md:text-3xl">¿No encuentras lo que buscas?</h2><p class="text-gray-600 dark:text-gray-300 max-w-[700px] mx-auto mb-8 leading-relaxed">Si tienes alguna otra pregunta o necesitas información más detallada, no dudes en contactarnos directamente.</p><a href="/contact" class="inline-block bg-gradient-to-r from-accent to-accent-dark text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 mt-6 hover:-translate-y-0.5 hover:scale-105 hover:shadow-lg">Contacta con nosotros</a></section></main>` })}`;
}, "/src/pages/faq.astro", void 0);
var $$file = "/app/applet/src/pages/faq.astro";
var $$url = "/faq";
// \0virtual:astro:page:src/pages/faq@_@astro
var page = () => faq_exports;
export { page };

//# sourceMappingURL=faq_BUoO-k57.mjs.map