globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as d, r as t, t as u } from "./jsxRuntime.module_Bbz2pJZm.mjs";
// src/components/FaqAccordion.jsx
var _jsxFileName = "/app/applet/src/components/FaqAccordion.jsx";
function FaqItem({ item, isOpen, onClick }) {
	return u("div", {
		className: `rounded-xl overflow-hidden transition-all duration-300 border border-gray-100 dark:border-gray-700 ${isOpen ? "bg-gray-50 dark:bg-gray-800" : "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"}`,
		children: [u("button", {
			className: `w-full bg-transparent border-none text-left p-6 text-lg font-semibold cursor-pointer flex justify-between items-center transition-all duration-300 relative leading-relaxed text-primary dark:text-white hover:text-primary-light dark:hover:text-gray-200`,
			onClick,
			children: [u("span", { children: item.question }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 5
			}, this), u("span", { className: `w-6 h-6 transition-all duration-400 relative shrink-0 text-primary dark:text-white before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:w-4 before:h-0.5 before:bg-current before:-translate-x-1/2 before:-translate-y-1/2 before:transition-all before:duration-400 after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:w-0.5 after:h-4 after:bg-current after:-translate-x-1/2 after:-translate-y-1/2 after:transition-all after:duration-400 ${isOpen ? "[&::after]:rotate-90 [&::after]:opacity-0 [&::before]:rotate-180" : ""}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 5
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 6,
			columnNumber: 4
		}, this), u("div", {
			className: `overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] px-6 ${isOpen ? "max-h-[400px] pb-6 opacity-100" : "max-h-0 opacity-0"}`,
			children: u("p", {
				className: "m-0 text-base leading-relaxed text-gray-600 dark:text-gray-300",
				children: item.answer
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 5
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 4
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 5,
		columnNumber: 3
	}, this);
}
function FaqAccordion({ items }) {
	const [openIndex, setOpenIndex] = t(d(null), "openIndex");
	const handleClick = (index) => {
		setOpenIndex(openIndex === index ? null : index);
	};
	return u("div", {
		className: "space-y-4",
		children: items.map((item, index) => u(FaqItem, {
			item,
			isOpen: openIndex === index,
			onClick: () => handleClick(index)
		}, index, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 5
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 3
	}, this);
}
export { FaqAccordion as t };

//# sourceMappingURL=FaqAccordion_C07DIBz-.mjs.map