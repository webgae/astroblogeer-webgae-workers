globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as __exportAll } from "./rolldown-runtime_SJECZJSh.mjs";
import { b as maybeRenderHead, k as createComponent, l as renderComponent, y as renderTemplate } from "./compiler_Q2jw90EZ.mjs";
import { t as $$Layout } from "./Layout_DuIqADtY.mjs";
import { n as d, r as t, t as u } from "./jsxRuntime.module_Bbz2pJZm.mjs";
// src/components/ContactForm.jsx
var _jsxFileName = "/app/applet/src/components/ContactForm.jsx";
function ContactForm() {
	const [formData, setFormData] = t(d({
		name: "",
		email: "",
		subject: "",
		message: "",
		website: ""
	}), "formData");
	const [status, setStatus] = t(d("idle"), "status");
	const [errorMessage, setErrorMessage] = t(d(""), "errorMessage");
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value
		}));
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setStatus("loading");
		setErrorMessage("");
		try {
			const response = await fetch("/api/send-email", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData)
			});
			const result = await response.json();
			if (!response.ok) {
				const errorDetail = result.error ? JSON.stringify(result.error) : "";
				throw new Error(`${result.message} ${errorDetail}`);
			}
			setStatus("success");
			setFormData({
				name: "",
				email: "",
				subject: "",
				message: "",
				website: ""
			});
		} catch (error) {
			console.error("Error:", error);
			setStatus("error");
			setErrorMessage(error.message);
		}
	};
	return u("div", {
		className: "bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-full",
		children: [u("h3", {
			className: "text-2xl font-bold text-primary dark:text-white mb-6",
			children: "Envíame un mensaje"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 13
		}, this), status === "success" ? u("div", {
			className: "text-center py-12 animate-fade-in",
			children: [
				u("div", {
					className: "w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4",
					children: u("svg", {
						className: "w-8 h-8 text-green-600 dark:text-green-400",
						fill: "none",
						stroke: "currentColor",
						viewBox: "0 0 24 24",
						children: u("path", {
							strokeLinecap: "round",
							strokeLinejoin: "round",
							strokeWidth: "2",
							d: "M5 13l4 4L19 7"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 57,
							columnNumber: 29
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 25
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 21
				}, this),
				u("h4", {
					className: "text-xl font-bold text-primary dark:text-white mb-2",
					children: "¡Mensaje Enviado!"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 21
				}, this),
				u("p", {
					className: "text-gray-600 dark:text-gray-400",
					children: "Gracias por contactarme. Te responderé lo antes posible."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 21
				}, this),
				u("button", {
					onClick: () => setStatus("idle"),
					className: "mt-6 px-6 py-2 bg-gray-100 dark:bg-gray-700 text-primary dark:text-white rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors",
					children: "Enviar otro mensaje"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 21
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 54,
			columnNumber: 17
		}, this) : u("form", {
			onSubmit: handleSubmit,
			className: "space-y-6",
			children: [
				u("div", { children: [u("label", {
					htmlFor: "name",
					className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
					children: "Nombre"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 72,
					columnNumber: 25
				}, this), u("input", {
					type: "text",
					id: "name",
					name: "name",
					value: formData.name,
					onInput: handleChange,
					required: true,
					className: "w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-primary dark:text-white focus:ring-2 focus:ring-primary dark:focus:ring-white focus:border-transparent outline-none transition-all",
					placeholder: "Tu nombre"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 73,
					columnNumber: 25
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 71,
					columnNumber: 21
				}, this),
				u("div", { children: [u("label", {
					htmlFor: "email",
					className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
					children: "Email"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 86,
					columnNumber: 25
				}, this), u("input", {
					type: "email",
					id: "email",
					name: "email",
					value: formData.email,
					onInput: handleChange,
					required: true,
					className: "w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-primary dark:text-white focus:ring-2 focus:ring-primary dark:focus:ring-white focus:border-transparent outline-none transition-all",
					placeholder: "tu@email.com"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 87,
					columnNumber: 25
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 85,
					columnNumber: 21
				}, this),
				u("div", { children: [u("label", {
					htmlFor: "subject",
					className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
					children: "Asunto"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 100,
					columnNumber: 25
				}, this), u("input", {
					type: "text",
					id: "subject",
					name: "subject",
					value: formData.subject,
					onInput: handleChange,
					className: "w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-primary dark:text-white focus:ring-2 focus:ring-primary dark:focus:ring-white focus:border-transparent outline-none transition-all",
					placeholder: "¿Sobre qué quieres hablar?"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 101,
					columnNumber: 25
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 99,
					columnNumber: 21
				}, this),
				u("div", { children: [u("label", {
					htmlFor: "message",
					className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
					children: "Mensaje"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 113,
					columnNumber: 25
				}, this), u("textarea", {
					id: "message",
					name: "message",
					value: formData.message,
					onInput: handleChange,
					required: true,
					rows: "4",
					className: "w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-primary dark:text-white focus:ring-2 focus:ring-primary dark:focus:ring-white focus:border-transparent outline-none transition-all resize-none",
					placeholder: "Cuéntame sobre tu proyecto..."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 25
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 112,
					columnNumber: 21
				}, this),
				u("div", {
					className: "hidden",
					"aria-hidden": "true",
					children: [u("label", {
						htmlFor: "website",
						children: "Website"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 128,
						columnNumber: 25
					}, this), u("input", {
						type: "text",
						id: "website",
						name: "website",
						tabIndex: "-1",
						autoComplete: "off",
						value: formData.website,
						onInput: handleChange
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 129,
						columnNumber: 25
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 21
				}, this),
				status === "error" && u("div", {
					className: "p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm break-words",
					children: errorMessage || "Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 141,
					columnNumber: 25
				}, this),
				u("button", {
					type: "submit",
					disabled: status === "loading",
					className: "w-full py-4 px-6 bg-primary dark:bg-white text-white dark:text-primary rounded-xl font-bold text-lg hover:opacity-90 transition-all transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none shadow-lg",
					children: status === "loading" ? u("span", {
						className: "flex items-center justify-center gap-2",
						children: [u("svg", {
							className: "animate-spin h-5 w-5",
							xmlns: "http://www.w3.org/2000/svg",
							fill: "none",
							viewBox: "0 0 24 24",
							children: [u("circle", {
								className: "opacity-25",
								cx: "12",
								cy: "12",
								r: "10",
								stroke: "currentColor",
								strokeWidth: "4"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 154,
								columnNumber: 37
							}, this), u("path", {
								className: "opacity-75",
								fill: "currentColor",
								d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 155,
								columnNumber: 37
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 153,
							columnNumber: 33
						}, this), "Enviando..."]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 152,
						columnNumber: 29
					}, this) : "Enviar Mensaje"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 146,
					columnNumber: 21
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 70,
			columnNumber: 17
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 9
	}, this);
}
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
var $$Contact = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Contacto",
		"description": "Contáctanos para cualquier duda o proyecto. Estamos aquí para ayudarte a transformar tu presencia digital."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="text-center pt-12 px-6 pb-0 md:pt-8 sm:px-4 relative overflow-hidden"><h1 class="text-5xl text-gray-900 dark:text-gray-100 mb-4 md:text-4xl sm:text-3xl font-bold">Contacto</h1><p class="text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-[800px] mx-auto md:mb-8 sm:text-base">¿Tienes alguna pregunta, proyecto en mente o simplemente quieres saludar? ¡No dudes en contactarnos! Estamos aquí para ayudarte a hacer realidad tus ideas.</p></section><section class="max-w-[1400px] mx-auto py-12 px-6 animate-fade-in-up md:py-8 sm:px-4"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16 md:gap-8 sm:gap-6"><div class="rounded-2xl shadow-2xl p-10 h-fit border border-gray-light animate-slide-in-left dark:border-gray-light/20 md:p-8 sm:p-6"><h2 class="text-3xl text-gray-900 dark:text-gray-100 mb-6 md:text-2xl font-bold">Información de Contacto</h2><div class="contact-details"><div class="text-center mb-6"><p class="mb-2"><a href="https://forms.gle/pCq7uu95ZrdHd6N26" target="_blank" rel="noopener noreferrer" class="text-accent no-underline inline-flex items-center gap-2 font-semibold transition-all duration-300 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10,9 9,9 8,9"></polyline></svg>Usar un Formulario Seguro desde aqui<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"></path><polyline points="7,7 17,7 17,17"></polyline></svg></a></p><p class="mb-2"><a href="https://wa.me/34667590554" target="_blank" rel="noopener noreferrer" class="text-[#25d366] no-underline inline-flex items-center gap-2 font-semibold transition-all duration-300 hover:no-underline hover:-translate-y-px group"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="transition-transform duration-300 group-hover:scale-110"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>Hablamos por WhatsApp</a></p></div><div class="flex items-start mb-6 text-gray-600 dark:text-gray-400 leading-relaxed"><div><strong class="block text-gray-900 dark:text-gray-100 mb-1">Dirección:</strong><p>24 horas online<br>España</p></div></div><div class="flex items-start mb-6 text-gray-600 dark:text-gray-400 leading-relaxed"><div><strong class="block text-gray-900 dark:text-gray-100 mb-1">Teléfono:</strong><p>¿Prefieres hablarlo? Escríbeme primero y concertamos una llamada para analizar tu proyecto sin compromiso.</p></div></div><div class="flex items-start mb-6 text-gray-600 dark:text-gray-400 leading-relaxed"><div><strong class="block text-gray-900 dark:text-gray-100 mb-1">Email:</strong><p><a href="mailto:info@webgae.com" class="text-accent no-underline hover:underline">info@webgae.com</a></p><p><a href="mailto:ximosa@gmail.com" class="text-accent no-underline hover:underline">ximosa@gmail.com</a></p></div></div></div></div><div class="animate-fade-in-up delay-200 h-full">${renderComponent($$result, "ContactForm", ContactForm, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/src/components/ContactForm.jsx",
		"client:component-export": "default"
	})}</div></div><section class="py-16 px-6 text-center md:py-12 sm:px-4"><h2 class="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">Preguntas Frecuentes</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 sm:gap-6"><div class="rounded-xl p-8 border border-gray-light shadow-md transition-all duration-300 animate-fade-in-up hover:-translate-y-1 hover:shadow-lg dark:border-gray-light/20 [animation-delay:0.1s] sm:p-6"><h3 class="text-accent mb-4 text-xl font-semibold">¿Cuánto tiempo toma un proyecto web?</h3><p class="text-gray-600 dark:text-gray-400 leading-relaxed">El tiempo de desarrollo varía según la complejidad. Un sitio web básico puede tomar 2-4 semanas, mientras que aplicaciones más complejas pueden requerir 2-6 meses.</p></div><div class="rounded-xl p-8 border border-gray-light shadow-md transition-all duration-300 animate-fade-in-up hover:-translate-y-1 hover:shadow-lg dark:border-gray-light/20 [animation-delay:0.2s] sm:p-6"><h3 class="text-accent mb-4 text-xl font-semibold">¿Ofrecen mantenimiento después del lanzamiento?</h3><p class="text-gray-600 dark:text-gray-400 leading-relaxed">Sí, ofrezco servicios de mantenimiento y soporte continuo para asegurar que tu sitio web se mantenga actualizado y funcionando correctamente.</p></div><div class="rounded-xl p-8 border border-gray-light shadow-md transition-all duration-300 animate-fade-in-up hover:-translate-y-1 hover:shadow-lg dark:border-gray-light/20 [animation-delay:0.3s] sm:p-6"><h3 class="text-accent mb-4 text-xl font-semibold">¿Trabajan con clientes internacionales?</h3><p class="text-gray-600 dark:text-gray-400 leading-relaxed">¡Por supuesto! Trabajo con clientes de todo el mundo. La comunicación se realiza principalmente en español e inglés, y utilizo herramientas como Zoom para reuniones.</p></div><div class="rounded-xl p-8 border border-gray-light shadow-md transition-all duration-300 animate-fade-in-up hover:-translate-y-1 hover:shadow-lg dark:border-gray-light/20 [animation-delay:0.4s] sm:p-6"><h3 class="text-accent mb-4 text-xl font-semibold">¿Cuál es el proceso de trabajo?</h3><p class="text-gray-600 dark:text-gray-400 leading-relaxed">Comenzamos con una consulta inicial, luego definimos los requisitos, creo un diseño y presupuesto, desarrollo el proyecto con actualizaciones regulares, y finalmente lanzamos y mantenemos.</p></div></div></section></section>` })}`;
}, "/src/pages/contact.astro", void 0);
var $$file = "/app/applet/src/pages/contact.astro";
var $$url = "/contact";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };

//# sourceMappingURL=contact_BgT63MX6.mjs.map