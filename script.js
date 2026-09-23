const translations = {
	en: {
		'nav.work': '<span>01</span> Work',
		'nav.about': '<span>02</span> About',
		'nav.cv': 'CV',
		'nav.contact': '<span>03</span> Contact',
		availability: 'Available for work',
		'intro.kicker': 'VALENCIA, ES <span>/</span> 2026',
		'intro.eyebrow': 'Web developer · IT · systems',
		'intro.title': 'I make things,<br><em>then make them work.</em>',
		'intro.note': 'Junior developer working across web, desktop and the systems underneath. I like understanding the whole shape of a product.',
		'intro.work': 'View work <span aria-hidden="true">↓</span>',
		'intro.github': 'GitHub <span aria-hidden="true">↗</span>',
		'intro.cv': 'CV <span aria-hidden="true">↗</span>',
		'work.index': '01 / SELECTED WORK',
		'work.title': 'Things I have<br><em>actually built.</em>',
		'work.aside': 'A small selection of software projects, with the decisions left visible.',
		'web.type': 'WEB PLATFORM <span class="project-status">/ BUILT</span>',
		'web.summary': 'A unified multiplatform platform built with Flutter, with an AI layer and a relational database behind it.',
		'link.demo': 'Live demo <span aria-hidden="true">↗</span>',
		'link.repository': 'Repository <span aria-hidden="true">↗</span>',
		'link.case': 'Case study <span aria-hidden="true">↗</span>',
		'web.evidence': 'BUILD NOTES / AEDUSWEB',
		'web.problem.label': 'THE PROBLEM',
		'web.problem.text': 'Team workflows often split incidents, chat and automation across separate tools.',
		'case.scope.label': 'MY PART',
		'web.scope.text': 'I built the public Flutter application and connected the API, Groq/LLaMA classification and PostgreSQL data layer.',
		'case.architecture.label': 'ARCHITECTURE',
		'web.architecture.text': 'Flutter UI → API → PostgreSQL, with Groq/LLaMA used for incident classification and Vercel for deployment.',
		'case.read': 'Read the build notes',
		'web.idea.label': 'THE IDEA',
		'web.idea.text': 'A multiplatform product that brings a web interface, AI-assisted processing and live data into one place.',
		'case.build.label': 'BUILD',
		'web.build.text': 'Flutter for the application layer, Groq API with LLaMA 3.3 for NLP, and PostgreSQL for persistence.',
		'case.decisions.label': 'DECISIONS',
		'web.decisions.text': 'Keep the product portable without giving up a structured relational core or useful real-time feedback.',
		'case.result.label': 'RESULT / LEARNED',
		'web.result.text': 'The current build is available as a live demo and repository. The project has been a practical exercise in connecting product UI, AI services and data design.',
		'case.state.label': 'CURRENT STATE',
		'web.state.text': 'A live web demo and public repository are available. I do not claim production scale or measured performance here.',
		'app.type': 'DESKTOP CLIENT <span class="project-status">/ BUILT</span>',
		'app.summary': 'A native Java 21 back-office client for working with large amounts of data without a sluggish interface.',
		'app.evidence': 'BUILD NOTES / AEDUSAPP',
		'app.problem.label': 'THE PROBLEM',
		'app.problem.text': 'A browser was not the right fit for a data-heavy back-office workflow that needed a responsive power-user experience.',
		'app.scope.text': 'I built the JavaFX client and the PostgreSQL integration shown in the public repository.',
		'app.architecture.text': 'JavaFX UI → HikariCP connection pool → PostgreSQL, packaged and run through Maven.',
		'app.build.text': 'Java 21 and JavaFX, with AtlantaFX for the visual layer and HikariCP for database connection pooling.',
		'app.decisions.text': 'Use multithreading to keep the UI responsive, and treat keyboard shortcuts as a first-class interaction.',
		'app.result.text': 'A native client focused on high-volume work. It sharpened my understanding of concurrency, desktop UI and database access.',
		'app.state.text': 'The public repository includes Maven run and package instructions. There is no live demo for this desktop project.',
		'about.index': '02 / THE PERSON BEHIND THE CODE',
		'about.title': 'Not just the<br><em>interface.</em>',
		'about.lede': "I'm Mario, a junior developer from Valencia. I came into development through systems and support, so I tend to look at both the product and the place where it has to run.",
		'about.note': 'I like making useful things, understanding how they work, and improving the parts that get in the way.',
		'timeline.dam': 'Higher Technician in Multiplatform Application Development',
		'timeline.smr': 'Technician in Microcomputer Systems and Networks',
		'timeline.dev': 'Multiplatform developer · Internship',
		'timeline.it': 'IT technician · Internship',
		'stack.index': '03 / WORKING MATERIALS',
		'stack.title': 'The tools<br><em>in context.</em>',
		'stack.web': 'WEB / APP',
		'stack.backend': 'BACKEND',
		'stack.data': 'DATA',
		'stack.systems': 'SYSTEMS',
		'stack.tools': 'TOOLS',
		'now.index': '04 / NOW',
		'now.title': 'A work in<br><em>progress.</em>',
		'now.building': 'BUILDING',
		'now.building.text': 'Exploring a multiplatform product with AI-assisted processing.',
		'now.looking': 'LOOKING FOR',
		'now.looking.title': 'Junior development<br>/ IT opportunities',
		'now.looking.text': 'Open to roles where software and systems meet.',
		'now.based': 'BASED IN',
		'contact.index': '05 / CONTACT',
		'contact.title': 'Have something<br><em>worth building?</em>',
		'contact.note': 'Send me a message. I am always interested in hearing what needs to be made clearer, faster or more useful.',
		'footer.top': 'BACK TO TOP ↑'
	},
	es: {
		'nav.work': '<span>01</span> Trabajo',
		'nav.about': '<span>02</span> Sobre mí',
		'nav.cv': 'CV',
		'nav.contact': '<span>03</span> Contacto',
		availability: 'Disponible para trabajar',
		'intro.kicker': 'VALENCIA, ES <span>/</span> 2026',
		'intro.eyebrow': 'Desarrollo web · IT · sistemas',
		'intro.title': 'Hago cosas,<br><em>y consigo que funcionen.</em>',
		'intro.note': 'Desarrollador junior entre web, escritorio y los sistemas que hay debajo. Me gusta entender un producto completo.',
		'intro.work': 'Ver proyectos <span aria-hidden="true">↓</span>',
		'intro.github': 'GitHub <span aria-hidden="true">↗</span>',
		'intro.cv': 'CV <span aria-hidden="true">↗</span>',
		'work.index': '01 / TRABAJO SELECCIONADO',
		'work.title': 'Cosas que he<br><em>construido de verdad.</em>',
		'work.aside': 'Una selección breve de proyectos, con las decisiones a la vista.',
		'web.type': 'PLATAFORMA WEB <span class="project-status">/ CONSTRUIDO</span>',
		'web.summary': 'Una plataforma multiplataforma construida con Flutter, con una capa de IA y una base de datos relacional detrás.',
		'link.demo': 'Demo <span aria-hidden="true">↗</span>',
		'link.repository': 'Repositorio <span aria-hidden="true">↗</span>',
		'link.case': 'Caso de estudio <span aria-hidden="true">↗</span>',
		'web.evidence': 'NOTAS DE BUILD / AEDUSWEB',
		'web.problem.label': 'EL PROBLEMA',
		'web.problem.text': 'Los flujos de trabajo suelen separar incidencias, chat y automatización en herramientas distintas.',
		'case.scope.label': 'MI PARTE',
		'web.scope.text': 'Construí la aplicación pública en Flutter y conecté la API, la clasificación con Groq/LLaMA y la capa de datos PostgreSQL.',
		'case.architecture.label': 'ARQUITECTURA',
		'web.architecture.text': 'UI Flutter → API → PostgreSQL, con Groq/LLaMA para clasificar incidencias y Vercel para el despliegue.',
		'case.read': 'Leer las notas de build',
		'web.idea.label': 'LA IDEA',
		'web.idea.text': 'Un producto multiplataforma que reúne interfaz web, procesamiento asistido por IA y datos en tiempo real.',
		'case.build.label': 'BUILD',
		'web.build.text': 'Flutter para la aplicación, Groq API con LLaMA 3.3 para NLP y PostgreSQL para la persistencia.',
		'case.decisions.label': 'DECISIONES',
		'web.decisions.text': 'Mantener el producto portable sin renunciar a un núcleo relacional estructurado ni a feedback útil en tiempo real.',
		'case.result.label': 'RESULTADO / APRENDIDO',
		'web.result.text': 'La versión actual está disponible en una demo y un repositorio. El proyecto ha servido para conectar interfaz, servicios de IA y diseño de datos.',
		'case.state.label': 'ESTADO ACTUAL',
		'web.state.text': 'Hay una demo web y un repositorio público. No afirmo escala de producción ni rendimiento medido.',
		'app.type': 'CLIENTE DE ESCRITORIO <span class="project-status">/ CONSTRUIDO</span>',
		'app.summary': 'Un cliente nativo de back-office en Java 21 para trabajar con muchos datos sin una interfaz lenta.',
		'app.evidence': 'NOTAS DE BUILD / AEDUSAPP',
		'app.problem.label': 'EL PROBLEMA',
		'app.problem.text': 'El navegador no era el entorno adecuado para un flujo de back-office con muchos datos y una experiencia de usuario exigente.',
		'app.scope.text': 'Construí el cliente JavaFX y la integración con PostgreSQL que aparece en el repositorio público.',
		'app.architecture.text': 'UI JavaFX → pool de conexiones HikariCP → PostgreSQL, empaquetado y ejecutado con Maven.',
		'app.build.text': 'Java 21 y JavaFX, con AtlantaFX para la capa visual y HikariCP para el pool de conexiones.',
		'app.decisions.text': 'Usar varios hilos para mantener la interfaz fluida y tratar los atajos de teclado como una interacción principal.',
		'app.result.text': 'Un cliente nativo centrado en trabajo de alto volumen. Me ayudó a entender mejor concurrencia, UI de escritorio y acceso a datos.',
		'app.state.text': 'El repositorio público incluye instrucciones para ejecutar y empaquetar con Maven. No hay demo online de este proyecto de escritorio.',
		'about.index': '02 / LA PERSONA DETRÁS DEL CÓDIGO',
		'about.title': 'No solo la<br><em>interfaz.</em>',
		'about.lede': 'Soy Mario, desarrollador junior de Valencia. Llegué al desarrollo desde sistemas y soporte, así que suelo mirar tanto el producto como el lugar donde tiene que funcionar.',
		'about.note': 'Me gusta crear cosas útiles, entender cómo funcionan y mejorar las partes que estorban.',
		'timeline.dam': 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma',
		'timeline.smr': 'Técnico en Sistemas Microinformáticos y Redes',
		'timeline.dev': 'Desarrollador multiplataforma · Prácticas',
		'timeline.it': 'Técnico informático · Prácticas',
		'stack.index': '03 / HERRAMIENTAS DE TRABAJO',
		'stack.title': 'Las herramientas<br><em>en contexto.</em>',
		'stack.web': 'WEB / APP',
		'stack.backend': 'BACKEND',
		'stack.data': 'DATOS',
		'stack.systems': 'SISTEMAS',
		'stack.tools': 'HERRAMIENTAS',
		'now.index': '04 / AHORA',
		'now.title': 'Un trabajo en<br><em>progreso.</em>',
		'now.building': 'CONSTRUYENDO',
		'now.building.text': 'Explorando un producto multiplataforma con procesamiento asistido por IA.',
		'now.looking': 'BUSCANDO',
		'now.looking.title': 'Oportunidades junior<br>/ desarrollo e IT',
		'now.looking.text': 'Abierto a puestos donde se encuentren software y sistemas.',
		'now.based': 'UBICACIÓN',
		'contact.index': '05 / CONTACTO',
		'contact.title': '¿Tienes algo que<br><em>merezca construirse?</em>',
		'contact.note': 'Escríbeme. Me interesa saber qué necesita ser más claro, más rápido o más útil.',
		'footer.top': 'VOLVER ARRIBA ↑'
	}
};

const year = document.querySelector('#year');
const root = document.documentElement;
const savedLanguage = localStorage.getItem('portfolio-language');
const savedTheme = localStorage.getItem('portfolio-theme');

if (year) year.textContent = new Date().getFullYear();

function setLanguage(language) {
	document.querySelectorAll('[data-i18n]').forEach((element) => {
		const value = translations[language][element.dataset.i18n];
		if (value) element.innerHTML = value;
	});
	root.lang = language;
	document.title = language === 'es' ? 'Mario Fernandez / Desarrollo e IT' : 'Mario Fernandez / Developer & IT';
	document.querySelector('.language-switch')?.setAttribute('aria-label', language === 'es' ? 'Idioma' : 'Language');
	const themeToggle = document.querySelector('[data-theme-toggle]');
	if (themeToggle) themeToggle.setAttribute('aria-label', language === 'es'
		? (root.dataset.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
		: (root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
	document.querySelectorAll('[data-language]').forEach((button) => {
		button.setAttribute('aria-pressed', String(button.dataset.language === language));
	});
	localStorage.setItem('portfolio-language', language);
}

function setTheme(theme) {
	root.dataset.theme = theme;
	const themeLabel = document.querySelector('[data-theme-label]');
	const themeToggle = document.querySelector('[data-theme-toggle]');
	const isSpanish = root.lang === 'es';
	if (themeLabel) themeLabel.textContent = theme.toUpperCase();
	if (themeToggle) {
		themeToggle.setAttribute('aria-label', isSpanish
			? (theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')
			: (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'));
		themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
	}
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101110' : '#f1f0e9');
	localStorage.setItem('portfolio-theme', theme);
}

document.querySelectorAll('[data-language]').forEach((button) => {
	button.addEventListener('click', () => setLanguage(button.dataset.language));
});

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
	setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});

const sectionLinks = [...document.querySelectorAll('[data-section-link]')];
const sections = sectionLinks.map((link) => document.getElementById(link.dataset.sectionLink)).filter(Boolean);
const setActiveSection = (sectionId) => {
	sectionLinks.forEach((link) => {
		const isCurrent = link.dataset.sectionLink === sectionId;
		link.classList.toggle('is-active', isCurrent);
		if (isCurrent) link.setAttribute('aria-current', 'location');
		else link.removeAttribute('aria-current');
	});
};

sectionLinks.forEach((link) => link.addEventListener('click', () => setActiveSection(link.dataset.sectionLink)));

if ('IntersectionObserver' in window && sections.length) {
	const sectionObserver = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			setActiveSection(entry.target.id);
		});
	}, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

	sections.forEach((section) => sectionObserver.observe(section));
}

const laptopScene = document.querySelector('[data-laptop]');
const laptop = laptopScene?.querySelector('.laptop');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (laptopScene && laptop && !reducedMotion) {
	laptopScene.addEventListener('pointermove', (event) => {
		const bounds = laptopScene.getBoundingClientRect();
		const x = (event.clientX - bounds.left) / bounds.width - 0.5;
		const y = (event.clientY - bounds.top) / bounds.height - 0.5;
		laptop.style.setProperty('--rotate-y', `${-19 + x * 12}deg`);
		laptop.style.setProperty('--rotate-x', `${-7 - y * 8}deg`);
	});
	laptopScene.addEventListener('pointerleave', () => {
		laptop.style.setProperty('--rotate-y', '-19deg');
		laptop.style.setProperty('--rotate-x', '-7deg');
	});
}

setLanguage(savedLanguage || 'en');
setTheme(savedTheme || 'dark');
