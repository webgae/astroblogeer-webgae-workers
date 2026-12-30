export type CourseCategory =
	| "Diseño y UX/UI"
	| "Desarrollo Web"
	| "Inteligencia Artificial"
	| "Infraestructura y Herramientas"
	| "Productividad Digital";

export type CourseStatus = "available" | "upcoming";

export interface Course {
	id: string;
	title: string;
	description: string;
	url: string;
	category: CourseCategory;
	level: string;
	status: CourseStatus;
	image?: string;
}

export const COURSE_CATEGORIES: CourseCategory[] = [
	"Diseño y UX/UI",
	"Desarrollo Web",
	"Inteligencia Artificial",
	"Infraestructura y Herramientas",
	"Productividad Digital",
];

export const COURSES: Course[] = [
	{
		id: "curso-ux-ui",
		title: "Curso-UX/UI",
		description:
			"Fundamentos prácticos de experiencia de usuario, arquitectura de información y diseño de interfaces digitales.",
		url: "https://ximosa.github.io/Curso-UX-UI-/",
		category: "Diseño y UX/UI",
		level: "Inicial / Intermedio",
		status: "available",
	},
	{
		id: "desarrollo-web-ia",
		title: "Desarrollo web con IA",
		description:
			"Flujos de trabajo modernos para diseñar, programar y optimizar proyectos web apoyados en inteligencia artificial.",
		url: "https://ximosa.github.io/WebIA/",
		category: "Desarrollo Web",
		level: "Intermedio",
		status: "available",
	},
	{
		id: "desarrollador-web-freelance",
		title: "Desarrollador Web Freelance",
		description:
			"Guía práctica para trabajar como desarrollador web freelance: captación de clientes, presupuestos, flujo de trabajo y entrega de proyectos.",
		url: "https://ximosa.github.io/desarrollador-web-freelance/",
		category: "Desarrollo Web",
		level: "Inicial / Intermedio",
		status: "available",
	},
	{
		id: "curso-crear-la-web-de-tu-negocio",
		title: "Crear la web de tu negocio",
		description:
			"Curso paso a paso para planificar, crear y lanzar la página web profesional de tu negocio desde cero.",
		url: "https://ximosa.github.io/curso-crear-la-web-de-tu-negocio/",
		category: "Desarrollo Web",
		level: "Inicial",
		status: "available",
	},
	{
		id: "curso-elegir-la-tecnologia-web",
		title: "Cómo elegir la tecnología correcta para tu negocio",
		description:
			"Compara WordPress, desarrollo a medida, Astro, Next.js, Headless CMS, Shopify y Webflow con criterio empresarial: coste real a tres años, mantenimiento y cómo contratar sin errores.",
		url: "https://ximosa.github.io/curso-elegir-la-tecnolog-a-web/",
		category: "Desarrollo Web",
		level: "Inicial / Intermedio",
		status: "available",
	},
	{
		id: "curso-ia",
		title: "Curso IA",
		description:
			"Introducción práctica a herramientas de inteligencia artificial generativa aplicadas a creación y productividad.",
		url: "https://aiestudio.vercel.app/",
		category: "Inteligencia Artificial",
		level: "Inicial",
		status: "available",
	},
	{
		id: "curso-geo",
		title: "Curso práctico de GEO",
		description:
			"Estrategias de Generative Engine Optimization para estructurar contenidos visibles y citables por motores de IA.",
		url: "https://ximosa.github.io/curso-practico-de-GEO/",
		category: "Inteligencia Artificial",
		level: "Práctico",
		status: "available",
	},
	{
		id: "curso-cloudflare",
		title: "Curso Cloudflare",
		description:
			"Despliegue, rendimiento en el borde, DNS, seguridad y Workers para sitios y aplicaciones web modernas.",
		url: "https://ximosa.github.io/curso-Cloudflare/",
		category: "Infraestructura y Herramientas",
		level: "Intermedio",
		status: "available",
	},
	{
		id: "curso-git",
		title: "Curso Git",
		description:
			"Control de versiones paso a paso: repositorios, ramas, fusiones y buenas prácticas para proyectos reales.",
		url: "https://ximosa.github.io/Git--curso/",
		category: "Infraestructura y Herramientas",
		level: "Inicial",
		status: "available",
	},
	{
		id: "curso-tramites",
		title: "Curso Trámites",
		description:
			"Guía clara y práctica para gestionar trámites digitales y certificados con seguridad y autonomía.",
		url: "https://tramiteclaro-three.vercel.app/",
		category: "Productividad Digital",
		level: "Inicial",
		status: "available",
	},
];
