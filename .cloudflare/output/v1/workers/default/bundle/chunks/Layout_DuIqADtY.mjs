globalThis.process ??= {};
globalThis.process.env ??= {};
import { C as addAttribute, E as createRenderInstruction, O as createAstro, b as maybeRenderHead, g as renderSlot, k as createComponent, l as renderComponent, r as spreadAttributes, x as renderHead, y as renderTemplate } from "./compiler_Q2jw90EZ.mjs";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/components/HeaderLink.astro
createAstro("https://webgae.com");
var $$HeaderLink = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HeaderLink;
	const { href, class: className = "", button, ...props } = Astro.props;
	const pathname = Astro.url.pathname.replace("/", "");
	const subpath = pathname.match(/[^\\/]+/g);
	const isActive = href === pathname || href === "/" + (subpath?.[0] ?? "");
	const classes = [];
	if (className) classes.push(className);
	classes.push("text-gray-300 hover:text-accent transition-colors");
	if (isActive) classes.push("font-bold underline");
	if (button) classes.push("px-3 py-1 rounded-md font-bold transition-colors");
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")}${addAttribute(classes.join(" "), "class")}${spreadAttributes(props)}>${renderSlot($$result, $$slots["default"])}</a>`;
}, "/src/components/HeaderLink.astro", void 0);
// src/components/Header.astro
createAstro("https://webgae.com");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const navLinks = [
		{
			href: "/",
			text: "Inicio"
		},
		{
			href: "/blog",
			text: "Blog"
		},
		{
			href: "/about",
			text: "Sobre mí"
		},
		{
			href: "/servicios",
			text: "Servicios",
			dropdown: true
		}
	];
	const serviceLinks = [
		{
			href: "/servicios",
			text: "Servicios"
		},
		{
			href: "/diseno-ux-ui",
			text: "Diseño y Desarrollo Web"
		},
		{
			href: "/react-frontend",
			text: "Desarrollo Frontend con React"
		},
		{
			href: "/seo-marketing",
			text: "SEO y Marketing Digital"
		},
		{
			href: "/woocommerce",
			text: "Tienda Online con WooCommerce"
		},
		{
			href: "/wordpress",
			text: "Sitios Web con WordPress"
		},
		{
			href: "/precios",
			text: "Precios"
		}
	];
	const { pathname } = Astro.url;
	const isHomePage = pathname === "/";
	return renderTemplate`${maybeRenderHead($$result)}<header id="main-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 group"${addAttribute(isHomePage, "data-is-home")}><!-- Fondo dinámico --><div class="absolute inset-0 transition-all duration-300 -z-10 group-data-[scrolled=true]:bg-white/90 dark:group-data-[scrolled=true]:bg-gray-900/90 group-data-[scrolled=true]:backdrop-blur-md group-data-[scrolled=true]:shadow-md"></div><nav class="max-w-content mx-auto flex items-center justify-between h-20 px-4 relative z-10"><a href="/" class="flex items-center gap-2 text-2xl font-bold transition-colors text-gray-900 dark:text-white group-data-[is-home=true]:text-white group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-900 dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-white hover:text-accent"><svg class="w-8 h-8 text-accent group-data-[is-home=true]:text-white group-data-[is-home=true]:group-data-[scrolled=true]:text-accent dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg><span class="md:hidden">WG</span><span class="hidden md:inline">Webgae</span></a><!-- Navegación de escritorio --><div class="hidden md:flex items-center gap-6">${navLinks.map((link) => {
		if (link.dropdown) return renderTemplate`<div class="relative"><button${addAttribute(`dropdown-toggle-${link.text.toLowerCase().replace(/\s+/g, "-")}`, "id")} class="font-medium transition-colors text-gray-700 dark:text-gray-300 group-data-[is-home=true]:text-gray-200 group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-700 dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-300 hover:text-accent group-data-[is-home=true]:hover:text-white group-data-[is-home=true]:group-data-[scrolled=true]:hover:text-accent flex items-center gap-1">${link.text}<svg class="w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button><div${addAttribute(`dropdown-menu-${link.text.toLowerCase().replace(/\s+/g, "-")}`, "id")} class="hidden absolute top-full left-0 bg-white dark:bg-gray-900 shadow-lg rounded-md mt-2 z-50 min-w-56 py-2">${serviceLinks.map((service) => renderTemplate`<a${addAttribute(service.href, "href")} class="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">${service.text}</a>`)}</div></div>`;
		else return renderTemplate`${renderComponent($$result, "HeaderLink", $$HeaderLink, {
			"href": link.href,
			"class": "font-medium transition-colors text-gray-700 dark:text-gray-300 group-data-[is-home=true]:text-gray-200 group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-700 dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-300 hover:text-accent group-data-[is-home=true]:hover:text-white group-data-[is-home=true]:group-data-[scrolled=true]:hover:text-accent"
		}, { "default": ($$result) => renderTemplate`${link.text}` })}`;
	})}</div><!-- Controles del Header: Contacto, Toggle de Tema y Menú Móvil --><div class="flex items-center gap-4"><!-- Botón de Contacto (siempre visible) --><a href="/contact" class="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg font-semibold text-sm transition-all duration-200 hover:bg-accent-dark hover:shadow-lg group-data-[is-home=true]:bg-white group-data-[is-home=true]:text-accent group-data-[is-home=true]:group-data-[scrolled=true]:bg-accent group-data-[is-home=true]:group-data-[scrolled=true]:text-white group-data-[is-home=true]:hover:bg-gray-100 group-data-[is-home=true]:group-data-[scrolled=true]:hover:bg-accent-dark"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg><span>Contacto</span></a><!-- Toggle de Tema --><button id="theme-toggle-button" class="relative w-8 h-8 flex items-center justify-center rounded-full transition-colors text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 group-data-[is-home=true]:text-white group-data-[is-home=true]:hover:bg-white/20 group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-700 dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-300 group-data-[is-home=true]:group-data-[scrolled=true]:hover:bg-gray-200 dark:group-data-[is-home=true]:group-data-[scrolled=true]:hover:bg-gray-700" aria-label="Toggle theme"><span class="sr-only">Toggle theme</span><svg id="theme-icon-light" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg><svg id="theme-icon-dark" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg></button><!-- Botón de Menú Móvil --><button id="mobile-menu-toggle" class="md:hidden w-8 h-8 flex items-center justify-center transition-colors text-gray-700 dark:text-gray-300 group-data-[is-home=true]:text-white group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-700 dark:group-data-[is-home=true]:group-data-[scrolled=true]:text-gray-300" aria-label="Toggle menu"><span class="sr-only">Toggle menu</span><svg id="menu-icon-open" class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg><svg id="menu-icon-close" class="w-6 h-6 hidden" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div></nav><!-- Overlay de Navegación Móvil --><div id="mobile-menu-overlay" class="hidden fixed inset-0 bg-white dark:bg-gray-900 z-40 md:hidden overflow-y-auto"><!-- Botón de cerrar en la esquina superior derecha --><button id="mobile-menu-close" class="absolute top-8 right-8 w-8 h-8 flex items-center justify-center text-gray-900 dark:text-white hover:text-accent transition-colors" aria-label="Cerrar menú"><span class="sr-only">Cerrar menú</span><svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button><div class="flex flex-col items-center justify-start gap-8 py-8 px-8 pt-20">${navLinks.map((link) => renderTemplate`<a${addAttribute(link.href, "href")} class="mobile-menu-link text-3xl font-bold text-gray-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors">${link.text}</a>`)}<!-- Enlaces de Servicios para móvil -->${serviceLinks.map((service) => renderTemplate`<a${addAttribute(service.href, "href")} class="mobile-menu-link text-xl font-medium text-gray-800 dark:text-gray-200 hover:text-accent dark:hover:text-accent transition-colors">${service.text}</a>`)}<!-- Botón de Contacto en menú móvil --><a href="/contact" class="mobile-menu-link inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-semibold text-lg transition-all duration-200 hover:bg-accent-dark hover:shadow-lg mt-4"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg><span>Contacto</span></a></div></div></header><script>
	function initHeader() {
		const header = document.getElementById("main-header");
		const themeToggleButton = document.getElementById(
			"theme-toggle-button",
		);
		const themeIconLight = document.getElementById("theme-icon-light");
		const themeIconDark = document.getElementById("theme-icon-dark");
		const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
		const mobileMenuOverlay = document.getElementById(
			"mobile-menu-overlay",
		);
		const menuIconOpen = document.getElementById("menu-icon-open");
		const menuIconClose = document.getElementById("menu-icon-close");

		// Verificar si estamos en la home usando el atributo data
		const isHomePage = header?.getAttribute("data-is-home") === "true";

		if (isHomePage) {
			document.body.classList.add("is-home");
		} else {
			document.body.classList.remove("is-home");
		}

		// --- Lógica del Tema ---
		const applyTheme = (theme) => {
			if (theme === "dark") {
				document.documentElement.classList.add("dark");
				if (themeIconLight) themeIconLight.style.display = "none";
				if (themeIconDark) themeIconDark.style.display = "block";
			} else {
				document.documentElement.classList.remove("dark");
				if (themeIconLight) themeIconLight.style.display = "block";
				if (themeIconDark) themeIconDark.style.display = "none";
			}
		};

		// Inicializar tema
		const currentTheme =
			localStorage.getItem("theme") ||
			(window.matchMedia("(prefers-color-scheme: dark)").matches
				? "dark"
				: "light");
		applyTheme(currentTheme);

		if (themeToggleButton) {
			themeToggleButton.onclick = () => {
				const newTheme = document.documentElement.classList.contains(
					"dark",
				)
					? "light"
					: "dark";
				localStorage.setItem("theme", newTheme);
				applyTheme(newTheme);
			};
		}

		// --- Lógica del Menú Móvil ---
		if (mobileMenuToggle && mobileMenuOverlay) {
			mobileMenuToggle.onclick = () => {
				const isHidden = mobileMenuOverlay.classList.contains("hidden");

				if (isHidden) {
					// Abrir menú
					mobileMenuOverlay.classList.remove("hidden");
					document.body.style.overflow = "hidden";
					menuIconOpen.classList.add("hidden");
					menuIconClose.classList.remove("hidden");
				} else {
					// Cerrar menú
					mobileMenuOverlay.classList.add("hidden");
					document.body.style.overflow = "";
					menuIconOpen.classList.remove("hidden");
					menuIconClose.classList.add("hidden");
				}
			};
		}

		// --- Lógica del Botón de Cerrar Menú Móvil ---
		const mobileMenuClose = document.getElementById("mobile-menu-close");
		if (mobileMenuClose && mobileMenuOverlay) {
			mobileMenuClose.onclick = () => {
				// Cerrar menú
				mobileMenuOverlay.classList.add("hidden");
				document.body.style.overflow = "";
				if (menuIconOpen) menuIconOpen.classList.remove("hidden");
				if (menuIconClose) menuIconClose.classList.add("hidden");
			};
		}

		// --- Lógica del Dropdown ---
		const dropdownToggle = document.getElementById(
			"dropdown-toggle-servicios",
		);
		const dropdownMenu = document.getElementById("dropdown-menu-servicios");
		const dropdownArrow = dropdownToggle?.querySelector("svg");

		if (dropdownToggle && dropdownMenu) {
			dropdownToggle.onclick = (e) => {
				e.stopPropagation();
				const isHidden = dropdownMenu.classList.contains("hidden");

				if (isHidden) {
					dropdownMenu.classList.remove("hidden");
					if (dropdownArrow)
						dropdownArrow.classList.add("rotate-180");
				} else {
					dropdownMenu.classList.add("hidden");
					if (dropdownArrow)
						dropdownArrow.classList.remove("rotate-180");
				}

				// Cerrar otros dropdowns si los hay, pero por ahora solo uno
			};

			// Cerrar dropdown al hacer clic fuera
			document.addEventListener("click", (e) => {
				if (
					!dropdownToggle.contains(e.target) &&
					!dropdownMenu.contains(e.target)
				) {
					dropdownMenu.classList.add("hidden");
					if (dropdownArrow)
						dropdownArrow.classList.remove("rotate-180");
				}
			});
		}

		// Cerrar el menú móvil cuando se hace clic en un enlace
		const mobileMenuLinks = document.querySelectorAll(".mobile-menu-link");
		mobileMenuLinks.forEach((link) => {
			link.addEventListener("click", () => {
				if (mobileMenuOverlay) {
					mobileMenuOverlay.classList.add("hidden");
					document.body.style.overflow = "";
					if (menuIconOpen) menuIconOpen.classList.remove("hidden");
					if (menuIconClose) menuIconClose.classList.add("hidden");
				}
			});
		});

		// --- Lógica de Estilo y Ocultar Header al Hacer Scroll ---
		let lastScrollY = window.scrollY;

		const handleScroll = () => {
			const scrollY = window.scrollY;

			if (header) {
				if (scrollY > 50) {
					header.setAttribute("data-scrolled", "true");
				} else {
					header.setAttribute("data-scrolled", "false");
				}

				// Ocultar al hacer scroll hacia abajo
				if (scrollY > lastScrollY && scrollY > 200) {
					header.classList.add("-translate-y-full");
				} else {
					header.classList.remove("-translate-y-full");
				}
			}

			lastScrollY = scrollY <= 0 ? 0 : scrollY;
		};

		window.removeEventListener("scroll", handleScroll);
		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
	}

	initHeader();
	document.addEventListener("astro:after-swap", initHeader);
<\/script>`;
}, "/src/components/Header.astro", void 0);
// src/components/Footer.astro
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<footer class="bg-gray-900 text-white py-12"><div class="max-w-content mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"><!-- Navegación --><div><h3 class="text-lg font-semibold mb-4">Navegación</h3><ul class="space-y-2"><li><a href="/" class="text-gray-300 hover:text-white transition-colors">Inicio</a></li><li><a href="/about" class="text-gray-300 hover:text-white transition-colors">Sobre mí</a></li><li><a href="/blog" class="text-gray-300 hover:text-white transition-colors">Blog</a></li></ul></div><!-- Servicios --><div><h3 class="text-lg font-semibold mb-4">Servicios</h3><ul class="space-y-2"><li><a href="/wordpress" class="text-gray-300 hover:text-white transition-colors">WordPress</a></li><li><a href="/woocommerce" class="text-gray-300 hover:text-white transition-colors">WooCommerce</a></li><li><a href="/react-frontend" class="text-gray-300 hover:text-white transition-colors">React/Frontend</a></li><li><a href="/diseno-ux-ui" class="text-gray-300 hover:text-white transition-colors">Diseño UX/UI</a></li><li><a href="/agencias" class="text-gray-300 hover:text-white transition-colors">Agencias (Marca Blanca)</a></li></ul></div><!-- Recursos --><div><h3 class="text-lg font-semibold mb-4">Recursos</h3><ul class="space-y-2"><li><a href="/faq" class="text-gray-300 hover:text-white transition-colors">FAQ</a></li><li><a href="/contact" class="text-gray-300 hover:text-white transition-colors">Contacto</a></li><li><a href="/precios" class="text-gray-300 hover:text-white transition-colors">Precios</a></li><li><a href="/legal/politica-de-privacidad/" class="text-gray-300 hover:text-white transition-colors">Privacidad</a></li><li><a href="https://accesibilidad-web.vercel.app/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Accesibilidad</a></li><li><a href="https://img.webgae.com/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Imágenes Web</a></li></ul></div><!-- Cursos --><div><h3 class="text-lg font-semibold mb-4">Cursos</h3><ul class="space-y-2"><li><a href="https://ximosa.github.io/Git--curso/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Curso Git</a></li><li><a href="https://aiestudio.vercel.app/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Curso IA</a></li><li><a href="https://tramiteclaro-three.vercel.app/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Curso Trámites</a></li><li><a href="https://ximosa.github.io/curso-Cloudflare/" class="text-gray-300 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">Curso Cloudflare</a></li></ul></div></div><div class="mt-8 text-center text-sm text-gray-400"><p>© ${(/* @__PURE__ */ new Date()).getFullYear()} Joaquín. Todos los derechos reservados.</p></div></footer>`;
}, "/src/components/Footer.astro", void 0);
// src/components/ChatWidget.astro
var $$ChatWidget = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div data-chat-root data-astro-cid-pmyxn7tj><!-- Botón flotante --><button type="button" data-chat-toggle class="fixed right-5 bottom-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-action-blue text-white shadow-xl transition-transform duration-200 hover:scale-105 focus:outline-2 focus:outline-offset-2 focus:outline-action-blue" aria-expanded="false" aria-controls="webgae-chat-panel" aria-label="Abrir el chat con el asistente de Webgae" data-astro-cid-pmyxn7tj><span data-chat-icon-open data-astro-cid-pmyxn7tj><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-pmyxn7tj><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" data-astro-cid-pmyxn7tj></path></svg></span><span data-chat-icon-close class="hidden" data-astro-cid-pmyxn7tj><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-pmyxn7tj><line x1="18" y1="6" x2="6" y2="18" data-astro-cid-pmyxn7tj></line><line x1="6" y1="6" x2="18" y2="18" data-astro-cid-pmyxn7tj></line></svg></span></button><!-- Panel del chat --><section id="webgae-chat-panel" data-chat-panel class="chat-panel fixed inset-x-4 bottom-24 z-[60] flex h-[min(34rem,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:inset-x-auto sm:right-5 sm:w-96" role="dialog" aria-label="Chat con el asistente de Webgae" aria-hidden="true" inert data-astro-cid-pmyxn7tj><header class="flex items-center gap-3 bg-gray-900 px-4 py-3 text-white dark:bg-gray-800" data-astro-cid-pmyxn7tj><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-sm font-bold" aria-hidden="true" data-astro-cid-pmyxn7tj>W</div><div class="min-w-0 flex-1" data-astro-cid-pmyxn7tj><p class="truncate text-sm font-semibold" data-astro-cid-pmyxn7tj>Asistente de Webgae</p><p class="truncate text-xs text-gray-300" data-astro-cid-pmyxn7tj>Cuéntame tu caso y te ayudo a concretarlo</p></div><button type="button" data-chat-reset class="rounded-full p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white" title="Reiniciar conversación" aria-label="Reiniciar conversación" data-astro-cid-pmyxn7tj><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-pmyxn7tj><polyline points="1 4 1 10 7 10" data-astro-cid-pmyxn7tj></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" data-astro-cid-pmyxn7tj></path></svg></button><button type="button" data-chat-close class="rounded-full p-2 text-gray-300 transition-colors hover:bg-white/10 hover:text-white" aria-label="Cerrar el chat" data-astro-cid-pmyxn7tj><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-pmyxn7tj><line x1="18" y1="6" x2="6" y2="18" data-astro-cid-pmyxn7tj></line><line x1="6" y1="6" x2="18" y2="18" data-astro-cid-pmyxn7tj></line></svg></button></header><div data-chat-messages class="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4 dark:bg-gray-800/50" role="log" aria-live="polite" aria-label="Mensajes del chat" data-astro-cid-pmyxn7tj></div><div class="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900" data-astro-cid-pmyxn7tj><form data-chat-form class="flex items-center gap-2 p-3" data-astro-cid-pmyxn7tj><label class="sr-only" for="webgae-chat-input" data-astro-cid-pmyxn7tj>Tu mensaje</label><input id="webgae-chat-input" data-chat-input type="text" name="message" class="min-w-0 flex-1 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-action-blue focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white" placeholder="Ej.: mi web carga lenta en el móvil…" maxlength="1200" autocomplete="off" enterkeyhint="send" data-astro-cid-pmyxn7tj><button type="submit" data-chat-send class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-action-blue text-white transition-opacity hover:bg-action-blue-dark disabled:cursor-not-allowed disabled:opacity-50" aria-label="Enviar mensaje" data-astro-cid-pmyxn7tj><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-pmyxn7tj><line x1="22" y1="2" x2="11" y2="13" data-astro-cid-pmyxn7tj></line><polygon points="22 2 15 22 11 13 2 9 22 2" data-astro-cid-pmyxn7tj></polygon></svg></button></form><p class="px-4 pb-3 text-center text-[11px] text-gray-400 dark:text-gray-500" data-astro-cid-pmyxn7tj>Solo envío algo a Joaquín si me confirmas que lo haga.</p></div></section></div>${renderScript($$result, "/src/components/ChatWidget.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/ChatWidget.astro", void 0);
// node_modules/astro/components/ClientRouter.astro
createAstro("https://webgae.com");
var $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ClientRouter;
	const { fallback = "animate" } = Astro.props;
	return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/astro/components/ClientRouter.astro", void 0);
// src/layouts/Layout.astro
createAstro("https://webgae.com");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description, isHomePage = false } = Astro.props;
	return renderTemplate`<html lang="es"><head><meta charset="UTF-8"><meta name="description"${addAttribute(description, "content")}><meta name="viewport" content="width=device-width"><link rel="icon"${addAttribute(new URL("/favicon.svg", Astro.site), "href")} type="image/svg+xml"><link rel="icon"${addAttribute(new URL("/favicon.ico", Astro.site), "href")} sizes="32x32"><link rel="apple-touch-icon"${addAttribute(new URL("/apple-touch-icon.png", Astro.site), "href")}><link rel="manifest"${addAttribute(new URL("/manifest.json", Astro.site), "href")}><title>${title}</title><!-- Importar la fuente Inter desde Google Fonts --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">${renderComponent($$result, "ClientRouter", $$ClientRouter, {})}<script>
			// Función para aplicar el tema inmediatamente y evitar FOUC
			const theme = (() => {
				if (
					typeof localStorage !== "undefined" &&
					localStorage.getItem("theme")
				) {
					return localStorage.getItem("theme");
				}
				if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
					return "dark";
				}
				return "light";
			})();

			if (theme === "dark") {
				document.documentElement.classList.add("dark");
			} else {
				document.documentElement.classList.remove("dark");
			}

			window.localStorage.setItem("theme", theme);
		<\/script>${renderHead($$result)}</head><body${addAttribute(["bg-white dark:bg-gray-900 text-gray-900 dark:text-white", { "pt-20": !isHomePage }], "class:list")}>${renderComponent($$result, "Header", $$Header, {})}<div id="page-wrapper">${renderSlot($$result, $$slots["default"])}</div>${renderSlot($$result, $$slots["floating"])}${renderComponent($$result, "Footer", $$Footer, {})}${renderComponent($$result, "ChatWidget", $$ChatWidget, {})}</body></html>`;
}, "/src/layouts/Layout.astro", void 0);
export { renderScript as n, $$Layout as t };

//# sourceMappingURL=Layout_DuIqADtY.mjs.map