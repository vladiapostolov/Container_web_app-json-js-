// Client renderer: fetches ./app.json and renders the described page into #app
// Progressive enhancement: if JavaScript is disabled or fails, the static HTML still shows.
document.addEventListener('DOMContentLoaded', async () => {
	const root = document.getElementById('app') || document.body;

	try {
		const res = await fetch('./app.json', { cache: 'no-store' });
		if (!res.ok) throw new Error(`Failed to load app.json (status ${res.status})`);
		const json = await res.json();
		const app = json.app || json;
		const pages = app.pages || [];
		if (!pages.length) {
			root.textContent = 'No pages defined in app.json.';
			return;
		}

		const path = '/' + location.pathname.replace(/^\//, '').replace(/\?.*$/, '');
		const page = pages.find(p => p.path === path) || pages[0];
		renderPage(page, root);
	} catch (err) {
		console.warn('app.js:', err && err.message ? err.message : err);
		// leave the static markup visible as fallback
	}
});

function renderPage(page = {}, container) {
	if (!page.elements) return;
	container.innerHTML = '';
	page.elements.forEach(spec => container.appendChild(renderElement(spec)));
}

function renderElement(spec = {}) {
	const tag = (spec.type || 'div').toLowerCase();
	const el = document.createElement(safeTag(tag));
	if (spec.id) el.id = spec.id;
	if (spec.class) el.className = spec.class;
	if (spec.text != null) el.textContent = String(spec.text);
	if (spec.href && el.tagName === 'A') el.setAttribute('href', spec.href);
	if (Array.isArray(spec.children)) spec.children.forEach(c => el.appendChild(renderElement(c)));
	return el;
}

function safeTag(t) {
	const allowed = new Set(['div','span','p','h1','h2','h3','section','article','a','ul','ol','li']);
	return allowed.has(t) ? t : 'div';
}

