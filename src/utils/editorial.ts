export type EditorialThemeId =
	| "ux-ui"
	| "guides"
	| "ai"
	| "marketing"
	| "academy"
	| "business";

export interface EditorialTheme {
	id: EditorialThemeId;
	label: string;
	shortLabel: string;
	eyebrow: string;
	badgeClass: string;
	accentBarClass: string;
	cardTintClass: string;
	editorialFocus: string;
	ctaTitle: string;
	ctaDescription: string;
	ctaLabel: string;
	ctaHref: string;
}

export const EDITORIAL_THEMES: Record<EditorialThemeId, EditorialTheme> = {
	"ux-ui": {
		id: "ux-ui",
		label: "Diseño UX/UI y Desarrollo Web",
		shortLabel: "UX/UI & Web",
		eyebrow: "Arquitectura visual y frontend",
		badgeClass:
			"bg-blue-50 text-[#174EA6] border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
		accentBarClass: "bg-[#174EA6]",
		cardTintClass: "from-blue-50/80 to-white dark:from-slate-800/80 dark:to-slate-900",
		editorialFocus:
			"Artículo orientado a diseño de interfaces, experiencia de usuario y arquitectura web moderna.",
		ctaTitle: "¿Necesitas mejorar la experiencia UX/UI o el rendimiento de tu web?",
		ctaDescription:
			"Diseñamos interfaces claras, rápidas y pensadas para convertir.",
		ctaLabel: "Explorar Diseño UX/UI",
		ctaHref: "/diseno-ux-ui",
	},
	guides: {
		id: "guides",
		label: "Guías y Tutoriales",
		shortLabel: "Guía técnica",
		eyebrow: "Procedimiento paso a paso",
		badgeClass:
			"bg-slate-100 text-[#20242B] border-[#DCE1E7] dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
		accentBarClass: "bg-slate-800 dark:bg-slate-300",
		cardTintClass: "from-slate-100/90 to-white dark:from-slate-800/80 dark:to-slate-900",
		editorialFocus:
			"Guía práctica con pasos verificables, ejemplos de código y recomendaciones técnicas.",
		ctaTitle: "¿Prefieres delegar la implementación técnica de tu proyecto?",
		ctaDescription:
			"Te ayudo a construir, migrar u optimizar tu sitio con código limpio y mantenible.",
		ctaLabel: "Ver servicios técnicos",
		ctaHref: "/servicios",
	},
	ai: {
		id: "ai",
		label: "Inteligencia Artificial y Tecnología",
		shortLabel: "IA & Tecnología",
		eyebrow: "Innovación y automatización",
		badgeClass:
			"bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
		accentBarClass: "bg-indigo-600",
		cardTintClass: "from-indigo-50/70 to-white dark:from-indigo-950/40 dark:to-slate-900",
		editorialFocus:
			"Análisis sobre inteligencia artificial aplicada, flujos modernos y herramientas digitales.",
		ctaTitle: "¿Quieres integrar flujos con IA y tecnología moderna en tu web?",
		ctaDescription:
			"Descubre nuestras formaciones y soluciones prácticas aplicadas a proyectos reales.",
		ctaLabel: "Explorar Academia Webgae",
		ctaHref: "/academia/",
	},
	marketing: {
		id: "marketing",
		label: "Marketing Digital y GEO",
		shortLabel: "Marketing & GEO",
		eyebrow: "Visibilidad y posicionamiento",
		badgeClass:
			"bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
		accentBarClass: "bg-emerald-600",
		cardTintClass: "from-emerald-50/70 to-white dark:from-emerald-950/40 dark:to-slate-900",
		editorialFocus:
			"Estrategias de posicionamiento orgánico, SEO técnico y optimización para motores generativos.",
		ctaTitle: "¿Buscas más visibilidad orgánica y mejor conversión?",
		ctaDescription:
			"Optimizamos la estructura técnica y el contenido de tu web para captar tráfico cualificado.",
		ctaLabel: "Ver SEO y Marketing",
		ctaHref: "/seo-marketing",
	},
	academy: {
		id: "academy",
		label: "Formación y Academia Webgae",
		shortLabel: "Academia",
		eyebrow: "Recurso formativo",
		badgeClass:
			"bg-sky-50 text-sky-900 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
		accentBarClass: "bg-sky-700",
		cardTintClass: "from-sky-50/80 to-white dark:from-sky-950/40 dark:to-slate-900",
		editorialFocus:
			"Contenido educativo estructurado para aprender herramientas, módulos y prácticas reales.",
		ctaTitle: "Sigue aprendiendo con los cursos abiertos de Webgae",
		ctaDescription:
			"Accede a todos los cursos gratuitos sobre desarrollo web, UX/UI, IA y Cloudflare.",
		ctaLabel: "Ir a Academia Webgae",
		ctaHref: "/academia/",
	},
	business: {
		id: "business",
		label: "Negocios y Emprendimiento",
		shortLabel: "Negocios",
		eyebrow: "Estrategia digital",
		badgeClass:
			"bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
		accentBarClass: "bg-amber-600",
		cardTintClass: "from-amber-50/70 to-white dark:from-amber-950/30 dark:to-slate-900",
		editorialFocus:
			"Enfoque práctico para negocios digitales, comercio electrónico, clientes y rentabilidad.",
		ctaTitle: "¿Llevamos tu proyecto digital al siguiente nivel?",
		ctaDescription:
			"Solicita una valoración técnica clara y adaptada a los objetivos de tu negocio.",
		ctaLabel: "Solicitar consulta",
		ctaHref: "/contact",
	},
};

export function getEditorialTheme(
	labels: string[] = [],
	title = "",
): EditorialTheme {
	const haystack = `${labels.join(" ")} ${title}`.toLowerCase();

	if (/\b(curso|academia|formaci[oó]n|aprender)\b/.test(haystack)) {
		return EDITORIAL_THEMES.academy;
	}
	if (/\b(geo|seo|marketing|tr[aá]fico|posicionamiento|anal[ií]tica)\b/.test(haystack)) {
		return EDITORIAL_THEMES.marketing;
	}
	if (/\b(ia|ai|inteligencia artificial|gemini|chatgpt|llm|prompt)\b/.test(haystack)) {
		return EDITORIAL_THEMES.ai;
	}
	if (/\b(ux|ui|dise[nñ]o|figma|astro|react|frontend|tailwind|css)\b/.test(haystack)) {
		return EDITORIAL_THEMES["ux-ui"];
	}
	if (/\b(negocio|freelance|empresa|agencia|woocommerce|ecommerce|tienda|cliente)\b/.test(haystack)) {
		return EDITORIAL_THEMES.business;
	}
	return EDITORIAL_THEMES.guides;
}

export function estimateReadingTime(content = ""): {
	minutes: number;
	label: string;
	wordCount: number;
} {
	const plain = content.replace(/<[^>]*>/g, " ").trim();
	if (!plain) {
		return { minutes: 1, label: "1 min de lectura", wordCount: 0 };
	}
	const wordCount = plain.split(/\s+/).filter(Boolean).length;
	const minutes = Math.max(1, Math.ceil(wordCount / 200));
	return {
		minutes,
		label: `${minutes} min de lectura`,
		wordCount,
	};
}

export function extractExcerpt(content = "", maxLength = 150): string {
	const text = content
		.replace(/<[^>]*>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/\s+/g, " ")
		.trim();

	if (!text) return "";
	if (text.length <= maxLength) return text;
	return `${text.substring(0, maxLength).trimEnd()}...`;
}

export function formatEditorialDate(dateInput: string | Date): string {
	const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
	return date.toLocaleDateString("es-ES", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}
