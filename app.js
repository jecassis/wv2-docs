/**
    app.js: Renderer, hash router and search for the WebView2 Component API docs.
    Data comes from window.API (api-data.js). No build step or dependencies.
 **/

'use strict';

(function () {
    const API = window.API;
    const contentEl = document.getElementById('content');
    const sidebarEl = document.getElementById('sidebar');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    document.getElementById('api-version').textContent = 'v' + API.meta.version;

    // --- Helpers

    function esc(s) {
        return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function slug(s) {
        return String(s).replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function highlightType(t) {
        return esc(t).replace(/(Fb2k[A-Za-z0-9]+)/g, '<span class="sig-type">$1</span>');
    }

    // Build a flat search index across every documented member.
    function buildIndex() {
        const idx = [];
        Object.keys(API.categories).forEach((cid) => {
            const cat = API.categories[cid];
            cat.members.forEach((m) => idx.push({ name: m.name, desc: m.desc || '', kind: 'method', cat: cat.name, route: '#/' + cid, anchor: slug(m.name) }));
        });
        API.eventGroups.forEach((g) => {
            g.events.forEach((e) => idx.push({ name: e.name, desc: e.desc || '', kind: 'event', cat: g.name, route: '#/events', anchor: slug(e.name) }));
        });
        API.facade.members.forEach((m) => idx.push({ name: m.name, desc: m.desc || '', kind: 'facade', cat: 'fb2k', route: '#/facade', anchor: slug(m.name) }));
        API.types.forEach((t) => idx.push({ name: t.name, desc: t.desc || '', kind: 'type', cat: 'Data Types', route: '#/types', anchor: slug(t.name) }));
        if (API.host) {
            Object.keys(API.host.categories).forEach((cid) => {
                const cat = API.host.categories[cid];
                cat.members.forEach((m) =>
                    idx.push({ name: m.name, desc: m.desc || '', kind: m.memberKind === 'property' ? 'property' : 'host', cat: 'host.' + cat.name, route: '#/host-' + cid, anchor: slug(m.name) })
                );
            });
        }
        return idx;
    }

    const searchIndex = buildIndex();

    // --- Rendering: shared pieces

    function paramsTable(params) {
        if (!params || params.length === 0) {
            return '';
        }
        const rows = params
            .map(
                (p) => `
                <tr>
                    <td class="pname">${esc(p.name)}${p.optional ? '<span class="badge-opt">optional</span>' : ''}</td>
                    <td class="ptype">${highlightType(p.type)}</td>
                    <td>${esc(p.desc || '')}</td>
                </tr>`
            )
            .join('');
        return `
            <div class="section-label">Parameters</div>
            <table class="params">
                <thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead>
                <tbody>${rows}</tbody>
            </table>`;
    }

    function methodSignature(m) {
        const args = (m.params || [])
            .map((p) => `<span class="sig-param">${esc(p.name)}${p.optional ? '?' : ''}</span>`)
            .join('<span class="sig-punct">, </span>');
        const ret = m.returns ? highlightType(m.returns.type) : 'void';
        const paramsObj = m.params && m.params.length ? `<span class="sig-punct">{ </span>${args}<span class="sig-punct"> }</span>` : '';
        return `<span class="sig-fn">fb2k.invoke</span><span class="sig-punct">(</span><span class="sig-kw">'${esc(m.name)}'</span>${paramsObj ? '<span class="sig-punct">, </span>' + paramsObj : ''}<span class="sig-punct">)</span><span class="sig-punct"> → </span><span class="sig-type">Promise&lt;${ret}&gt;</span>`;
    }

    // The same method exposed as a namespaced helper: fb2k.<ns>.<method>(positional args).
    function namespacedSignature(m) {
        const dot = m.name.indexOf('.');
        const ns = m.name.slice(0, dot);
        const method = m.name.slice(dot + 1);
        const args = (m.params || [])
            .map((p) => `<span class="sig-param">${esc(p.name)}${p.optional ? '?' : ''}</span>`)
            .join('<span class="sig-punct">, </span>');
        const ret = m.returns ? highlightType(m.returns.type) : 'void';
        return `<span class="sig-fn">fb2k.${esc(ns)}.${esc(method)}</span><span class="sig-punct">(</span>${args}<span class="sig-punct">)</span><span class="sig-punct"> → </span><span class="sig-type">Promise&lt;${ret}&gt;</span>`;
    }

    function memberCard(m, kindBadge) {
        const anchor = slug(m.name);
        const returns = m.returns
            ? `<div class="returns"><span class="section-label" style="display:inline">Returns </span><span class="rtype">${highlightType(m.returns.type)}</span>${m.returns.desc ? ' — ' + esc(m.returns.desc) : ''}</div>`
            : '';
        const example = m.example
            ? `<div class="example-block"><div class="lbl">Example</div><pre><code>${esc(m.example)}</code></pre></div>`
            : '';
        return `
            <section class="member" id="${anchor}">
                <div class="sig">
                    <span class="kind-badge ${kindBadge}">${kindBadge}</span>
                    <h3>${esc(m.name)}</h3>
                    <a class="anchor" href="#${anchor}" title="Permalink">#</a>
                </div>
                <p class="desc">${esc(m.desc || '')}</p>
                <div class="signature-line"><span class="sig-label">invoke</span>${methodSignature(m)}</div>
                <div class="signature-line"><span class="sig-label">namespaced</span>${namespacedSignature(m)}</div>
                ${paramsTable(m.params)}
                ${returns}
                ${example}
            </section>`;
    }

    // --- Views

    function overviewView() {
        const totalMethods = Object.keys(API.categories).reduce((n, cid) => n + API.categories[cid].members.length, 0);
        const totalEvents = API.eventGroups.reduce((n, g) => n + g.events.length, 0);
        const hostTotal = API.host ? Object.keys(API.host.categories).reduce((n, cid) => n + API.host.categories[cid].members.length, 0) : 0;
        const cards = API.nav
            .filter((g) => g.title === 'Namespaces')[0]
            .items.map((it) => {
                const cat = API.categories[it.id];
                return `
                    <a class="cat-card" href="#/${it.id}">
                        <h3><span class="dot method"></span>${esc(cat.name)}</h3>
                        <p>${esc(cat.summary)}</p>
                        <div class="meta">${cat.members.length} methods</div>
                    </a>`;
            })
            .join('');
        const hostCards = API.host
            ? API.nav
                  .filter((g) => g.title === 'Host Object')[0]
                  .items.map((it) => {
                      const cat = API.host.categories[it.id.slice(5)];
                      return `
                    <a class="cat-card" href="#/${it.id}">
                        <h3><span class="dot host"></span>${esc(cat.name)}</h3>
                        <p>${esc(cat.summary)}</p>
                        <div class="meta">${cat.members.length} members</div>
                    </a>`;
                  })
                  .join('')
            : '';
        return `
            <div class="hero">
                <h1>${esc(API.meta.title)}</h1>
                <p class="lead">${esc(API.meta.description)}</p>
                <div class="stats">
                    <div class="stat"><div class="num">${totalMethods}</div><div class="lbl">invoke methods</div></div>
                    <div class="stat"><div class="num">${totalEvents}</div><div class="lbl">events</div></div>
                    <div class="stat"><div class="num">${hostTotal}</div><div class="lbl">host members</div></div>
                    <div class="stat"><div class="num">${API.types.length}</div><div class="lbl">data types</div></div>
                    <div class="stat"><div class="num">${API.facade.members.length}</div><div class="lbl">façade members</div></div>
                </div>
            </div>
            <p>There are two ways to talk to the component. The <code>${esc(API.meta.facade)}</code> façade exposes a unified,
            typed surface — call host methods with <a href="#/facade">fb2k.invoke</a> (or the equivalent namespaced helper
            <code>fb2k.&lt;namespace&gt;.&lt;method&gt;(…)</code>) and subscribe to notifications with
            <a href="#/facade">fb2k.on</a>. Alternatively, templates can call the native
            <a href="#/host-component">host object</a> directly through <code>chrome.webview.hostObjects.foo_uie_webview</code>.
            Start with the <a href="#/getting-started">Getting Started</a> guide, or jump into a namespace below.</p>
            <h2 style="margin:28px 0 4px;font-size:19px;"><span class="dot method"></span> Façade namespaces</h2>
            <p style="margin:0 0 6px;color:var(--text-muted);font-size:13.5px;">Call via <code>fb2k.invoke('&lt;namespace&gt;.&lt;method&gt;', params)</code> or the namespaced helper <code>fb2k.&lt;namespace&gt;.&lt;method&gt;(…)</code>.</p>
            <div class="cat-grid">${cards}</div>
            <h2 style="margin:36px 0 4px;font-size:19px;"><span class="dot host"></span> Host object</h2>
            <p style="margin:0 0 6px;color:var(--text-muted);font-size:13.5px;">The native COM object, called via <code>chrome.webview.hostObjects.foo_uie_webview</code>.</p>
            <div class="cat-grid">${hostCards}</div>`;
    }

    function gettingStartedView() {
        return `
            <div class="page-head">
                <div class="crumbs">Guide</div>
                <h1>Getting Started</h1>
                <p>Using the ${esc(API.meta.facade)} façade inside a WebView2 template.</p>
            </div>
            <p>The component injects the global <code>fb2k</code> object from the installed
            <code>webview/fb2k.js</code> helper in the foobar2000 profile directory; no import or build step is
            required. If the helper cannot be read, injection fails and the component logs a console warning.
            For autocomplete, include <code>fb2k.d.ts</code> in your editor's JavaScript or TypeScript project.
            Use <code>// @ts-check</code> at the top of a JavaScript file to enable checking for that file;
            placing it in HTML alone does not configure checking for the template.</p>

            <div class="section-label">Calling host methods</div>
            <pre><code>// invoke() takes a dot-separated path and always returns a Promise.
await fb2k.invoke('playback.play', { paused: false });
await fb2k.invoke('playback.seek', { time: 42.5 });

const state = await fb2k.invoke('playback.getState');
console.log(state.position, '/', state.length);

// Read/format the current track.
const title = await fb2k.invoke('playback.getFormattedText', { text: '%artist% - %title%' });
const cover = await fb2k.invoke('playback.getArtwork', { type: 'front' }); // data URI
const coverUrl = await fb2k.invoke('playback.getArtworkUrl', { type: 'front' }); // cacheable URL

// invokeSync() is the blocking variant for hot paths / synchronous getters.
const volume = fb2k.invokeSync('playback.getVolume');</code></pre>

            <div class="section-label">Namespaced API</div>
            <p>Every method is also exposed as a <code>fb2k.&lt;namespace&gt;.&lt;method&gt;()</code> helper, built automatically
            from the same routing table. Each returns a Promise and accepts either a params object or positional
            arguments — both forms are equivalent.</p>
            <pre><code>// Positional or params-object — your choice; both are equivalent.
await fb2k.playback.play({ paused: false });
await fb2k.playback.seek(42.5);              // positional
await fb2k.component.print('Hello');         // === fb2k.invoke('component.print', { text: 'Hello' })
await fb2k.playlist.setName(0, 'Favourites');// === fb2k.invoke('playlist.setName', { index: 0, name: 'Favourites' })

const state = await fb2k.playback.getState();
const items = await fb2k.playlist.getItems(active);</code></pre>

            <div class="section-label">Subscribing to events</div>
            <pre><code>// on() takes a colon-separated name and returns an unsubscribe function.
const off = fb2k.on('playback:trackChanged', () => refresh());
off(); // ...later, stop listening.

fb2k.on('playback:volumeChanged', ({ volume }) => console.log(volume, 'dBFS'));
fb2k.on('playback:time', ({ time }) => updateSeekBar(time));
fb2k.once('visualisation:sharedBuffer', (e) => startVisualiser(e));

// Inter-panel messaging.
fb2k.on('panel:notify', ({ name, info }) => console.log(name, info));
await fb2k.invoke('panel.notify', { name: 'theme', info: JSON.stringify({ accent: '#c00' }) });</code></pre>
            <p><code>fb2k.on()</code> handlers fire reliably even when a template also declares top-level
            <code>onPlayback*</code> / <code>on_notify_data</code> functions — the façade chains those legacy callbacks
            instead of letting them replace its dispatcher.</p>

            <div class="section-label">Controlling other panels</div>
            <p>A local template can navigate and zoom other panels by the name set in their preferences, even while
            they show an external site. Pages loaded from the web cannot call these methods.</p>
            <pre><code>// Each call returns the number of panels affected.
await fb2k.panel.navigateOther('Receiver', 'https://www.foobar2000.org/');
await fb2k.panel.navigateOther('Receiver'); // back to its own template
await fb2k.panel.setZoomOther('Receiver', 0.8); // 1 is 100%

await fb2k.panel.setZoomFactor(1.25); // this panel</code></pre>
            <p>Zoom factors survive navigation but are not saved, so set them each time the template loads.
            <a href="#/panel">panel.setZoomOther</a> returns 0 while the target panel is still starting up; try again later.</p>

            <div class="section-label">Artwork URLs</div>
            <p><a href="#/playback">playback.getArtworkUrl</a> returns a cacheable now-playing artwork URL, or an
            empty string when nothing is playing. Request a new URL on track and metadata changes. Lookup tries
            external files, embedded art, the stream's dynamic front cover, then the stub image; if none is
            available in a supported format, the image request returns HTTP 404. Use an image error handler
            to display a placeholder. <code>playback.getArtwork</code> remains available for data URIs.</p>

            <div class="section-label">Visualization timer</div>
            <p>The 50 Hz timer starts only after the document registers a consumer. Subscribe to
            <code>visualisation:timer</code> or <code>visualisation:sharedBuffer</code>, define a legacy
            <code>onTimer</code> callback, or call <code>panel.requestSharedBuffer</code> to opt in.
            Native <code>sharedbufferreceived</code> listeners registered through the injected helper also opt in.
            Register consumers again after navigation. Unsubscribing does not disable the timer for the current
            document. Hidden panels, including panels inside inactive tabs, skip timer processing.</p>

            <div class="section-label">Working with metadb handle lists</div>
            <p>Queries such as <a href="#/library">library.search</a> and <a href="#/playlist">playlist.getItemHandles</a>
            return an <em>owned</em> list id. Always release it when finished:</p>
            <pre><code>const list = await fb2k.invoke('library.search', { query: 'artist HAS Radiohead' });
try {
    const count = await fb2k.invoke('list.count', { list });
    for (let i = 0; i &lt; count; i++) {
        const handle = await fb2k.invoke('list.item', { list, index: i });
        console.log(await fb2k.invoke('handle.path', { handle }));
    }
} finally {
    await fb2k.invoke('list.release', { list });
}</code></pre>

            <div class="section-label">Discovering the surface</div>
            <pre><code>console.log(fb2k.methods); // every dotted path accepted by invoke()/invokeSync()</code></pre>`;
    }

    function categoryView(cid) {
        const cat = API.categories[cid];
        if (!cat) {
            return notFoundView();
        }
        const members = cat.members.map((m) => memberCard(m, 'method')).join('');
        return `
            <div class="page-head">
                <div class="crumbs">Namespaces</div>
                <h1><span class="dot method"></span>${esc(cat.name)}</h1>
                <p>${esc(cat.summary)}</p>
            </div>
            ${members}`;
    }

    function hostSignature(m) {
        const base = 'chrome.webview.hostObjects.sync.foo_uie_webview';
        if (m.memberKind === 'property') {
            const ret = m.returns ? highlightType(m.returns.type) : 'void';
            return `<span class="sig-punct">${esc(base)}.</span><span class="sig-fn">${esc(m.name)}</span><span class="sig-punct"> : </span><span class="sig-type">${ret}</span>`;
        }
        const args = (m.params || [])
            .map((p) => `<span class="sig-param">${esc(p.name)}${p.optional ? '?' : ''}</span>`)
            .join('<span class="sig-punct">, </span>');
        const ret = m.returns ? highlightType(m.returns.type) : 'void';
        return `<span class="sig-punct">${esc(base)}.</span><span class="sig-fn">${esc(m.name)}</span><span class="sig-punct">(</span>${args}<span class="sig-punct">)</span><span class="sig-punct"> → </span><span class="sig-type">${ret}</span>`;
    }

    function hostMemberCard(m) {
        const anchor = slug(m.name);
        const badge = m.memberKind === 'property' ? 'property' : 'method';
        const access = m.memberKind === 'property' ? `<span class="badge-opt">${esc(m.access || 'read-only')}</span>` : '';
        const returns = m.returns
            ? `<div class="returns"><span class="section-label" style="display:inline">Returns </span><span class="rtype">${highlightType(m.returns.type)}</span>${m.returns.desc ? ' — ' + esc(m.returns.desc) : ''}</div>`
            : '';
        const example = m.example ? `<div class="example-block"><div class="lbl">Example</div><pre><code>${esc(m.example)}</code></pre></div>` : '';
        return `
            <section class="member" id="${anchor}">
                <div class="sig">
                    <span class="kind-badge ${badge}">${badge}</span>
                    <h3>${esc(m.name)}</h3>
                    ${access}
                    <a class="anchor" href="#${anchor}" title="Permalink">#</a>
                </div>
                <p class="desc">${esc(m.desc || '')}</p>
                <div class="signature-line">${hostSignature(m)}</div>
                ${paramsTable(m.params)}
                ${returns}
                ${example}
            </section>`;
    }

    function hostCategoryView(cid) {
        const cat = API.host.categories[cid];
        if (!cat) {
            return notFoundView();
        }
        const members = cat.members.map(hostMemberCard).join('');
        return `
            <div class="page-head">
                <div class="crumbs">Host Object · <code>chrome.webview.hostObjects.foo_uie_webview</code></div>
                <h1><span class="dot host"></span>${esc(cat.name)}</h1>
                <p>${esc(cat.summary)}</p>
            </div>
            ${members}`;
    }

    function eventsView() {
        const groups = API.eventGroups
            .map((g) => {
                const cards = g.events
                    .map((e) => {
                        const anchor = slug(e.name);
                        return `
                            <section class="member" id="${anchor}">
                                <div class="sig">
                                    <span class="kind-badge event">event</span>
                                    <h3>${esc(e.name)}</h3>
                                    <a class="anchor" href="#${anchor}" title="Permalink">#</a>
                                </div>
                                <p class="desc">${esc(e.desc || '')}</p>
                                <div class="signature-line"><span class="sig-fn">fb2k.on</span><span class="sig-punct">(</span><span class="sig-kw">'${esc(e.name)}'</span><span class="sig-punct">, (</span><span class="sig-param">payload</span><span class="sig-punct">) => { ... })</span></div>
                                <div class="section-label">Payload</div>
                                <div class="signature-line">${highlightType(e.payload)}</div>
                            </section>`;
                    })
                    .join('');
                return `<h2 style="margin:28px 0 14px;font-size:19px;">${esc(g.name)}</h2>${cards}`;
            })
            .join('');
        return `
            <div class="page-head">
                <div class="crumbs">Events</div>
                <h1><span class="dot event"></span>Events</h1>
                <p>Subscribe with <code>fb2k.on(name, handler)</code>. Handlers receive the payload shown for each event.</p>
            </div>
            ${groups}`;
    }

    function facadeView() {
        const members = API.facade.members
            .map((m) => {
                const anchor = slug(m.name);
                const returns = m.returns
                    ? `<div class="returns"><span class="section-label" style="display:inline">Returns </span><span class="rtype">${highlightType(m.returns.type)}</span>${m.returns.desc ? ' — ' + esc(m.returns.desc) : ''}</div>`
                    : '';
                const example = m.example ? `<div class="example-block"><div class="lbl">Example</div><pre><code>${esc(m.example)}</code></pre></div>` : '';
                return `
                    <section class="member" id="${anchor}">
                        <div class="sig">
                            <span class="kind-badge facade">member</span>
                            <h3>${esc(m.name)}</h3>
                            <a class="anchor" href="#${anchor}" title="Permalink">#</a>
                        </div>
                        <p class="desc">${esc(m.desc || '')}</p>
                        ${returns}
                        ${example}
                    </section>`;
            })
            .join('');
        return `
            <div class="page-head">
                <div class="crumbs">Reference</div>
                <h1><span class="dot facade"></span>fb2k façade</h1>
                <p>${esc(API.facade.summary)}</p>
            </div>
            ${members}`;
    }

    function typesView() {
        const cards = API.types
            .map((t) => {
                const anchor = slug(t.name);
                const rows = t.fields
                    .map(
                        (f) => `
                        <tr>
                            <td class="pname">${esc(f.name)}</td>
                            <td class="ptype">${highlightType(f.type)}</td>
                            <td>${esc(f.desc || '')}</td>
                        </tr>`
                    )
                    .join('');
                return `
                    <section class="member" id="${anchor}">
                        <div class="sig">
                            <span class="kind-badge type">interface</span>
                            <h3>${esc(t.name)}</h3>
                            <a class="anchor" href="#${anchor}" title="Permalink">#</a>
                        </div>
                        <p class="desc">${esc(t.desc || '')}</p>
                        <table class="params">
                            <thead><tr><th>Property</th><th>Type</th><th>Description</th></tr></thead>
                            <tbody>${rows}</tbody>
                        </table>
                    </section>`;
            })
            .join('');
        return `
            <div class="page-head">
                <div class="crumbs">Reference</div>
                <h1><span class="dot type"></span>Data Types</h1>
                <p>Object shapes returned by invoke methods and delivered with events.</p>
            </div>
            ${cards}`;
    }

    function notFoundView() {
        return `<div class="page-head"><h1>Not found</h1><p>No documentation matches this route. <a href="#/overview">Back to overview</a>.</p></div>`;
    }

    // --- Sidebar

    function renderSidebar(activeRoute) {
        const html = API.nav
            .map((group) => {
                const links = group.items
                    .map((it) => {
                        const route = '#/' + it.id;
                        const active = route === activeRoute ? ' active' : '';
                        let count = '';
                        if (API.host && it.id.indexOf('host-') === 0 && API.host.categories[it.id.slice(5)]) {
                            count = `<span class="count">${API.host.categories[it.id.slice(5)].members.length}</span>`;
                        } else if (API.categories[it.id]) {
                            count = `<span class="count">${API.categories[it.id].members.length}</span>`;
                        } else if (it.id === 'events') {
                            count = `<span class="count">${API.eventGroups.reduce((n, g) => n + g.events.length, 0)}</span>`;
                        } else if (it.id === 'types') {
                            count = `<span class="count">${API.types.length}</span>`;
                        } else if (it.id === 'facade') {
                            count = `<span class="count">${API.facade.members.length}</span>`;
                        }
                        const dot = group.kind ? `<span class="dot ${group.kind}"></span>` : '';
                        return `<a class="nav-link${active}" href="${route}">${dot}${esc(it.label)}${count}</a>`;
                    })
                    .join('');
                return `<div class="group"><div class="group-title">${esc(group.title)}</div>${links}</div>`;
            })
            .join('');
        sidebarEl.innerHTML = html;
    }

    // --- Router

    function render() {
        const hash = location.hash || '#/overview';
        const parts = hash.replace(/^#\//, '').split('#');
        const route = parts[0] || 'overview';
        const anchor = parts[1];

        let view;
        if (route === 'overview' || route === '') {
            view = overviewView();
        } else if (route === 'getting-started') {
            view = gettingStartedView();
        } else if (route === 'events') {
            view = eventsView();
        } else if (route === 'facade') {
            view = facadeView();
        } else if (route === 'types') {
            view = typesView();
        } else if (route.indexOf('host-') === 0 && API.host && API.host.categories[route.slice(5)]) {
            view = hostCategoryView(route.slice(5));
        } else if (API.categories[route]) {
            view = categoryView(route);
        } else {
            view = notFoundView();
        }

        contentEl.innerHTML = view;
        renderSidebar('#/' + route);
        closeSidebar();

        if (anchor) {
            const el = document.getElementById(anchor);
            if (el) {
                el.scrollIntoView();
            }
        } else {
            contentEl.parentElement.scrollTop = 0;
            window.scrollTo(0, 0);
        }
        document.title = API.meta.title + (route !== 'overview' ? ' · ' + route : '');
    }

    // --- Search

    let activeResult = -1;

    function runSearch(q) {
        q = q.trim().toLowerCase();
        if (!q) {
            searchResults.classList.remove('open');
            searchResults.innerHTML = '';
            return;
        }
        const matches = searchIndex
            .filter((it) => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))
            .slice(0, 40);
        activeResult = -1;
        if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-empty">No matches</div>';
        } else {
            searchResults.innerHTML = matches
                .map(
                    (m, i) => `
                    <div class="sr-item" data-route="${m.route}#${m.anchor}" data-i="${i}">
                        <span class="dot ${m.kind}"></span>
                        <span class="sr-name">${esc(m.name)}</span>
                        <span class="sr-cat">${esc(m.cat)}</span>
                    </div>`
                )
                .join('');
        }
        searchResults.classList.add('open');
    }

    function goToResult(el) {
        if (!el) {
            return;
        }
        location.hash = el.getAttribute('data-route');
        searchResults.classList.remove('open');
        searchInput.value = '';
    }

    searchInput.addEventListener('input', (e) => runSearch(e.target.value));
    searchInput.addEventListener('keydown', (e) => {
        const items = Array.from(searchResults.querySelectorAll('.sr-item'));
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeResult = Math.min(activeResult + 1, items.length - 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeResult = Math.max(activeResult - 1, 0);
        } else if (e.key === 'Enter') {
            goToResult(items[activeResult] || items[0]);
            return;
        } else if (e.key === 'Escape') {
            searchResults.classList.remove('open');
            searchInput.blur();
            return;
        }
        items.forEach((it, i) => it.classList.toggle('active', i === activeResult));
        if (items[activeResult]) {
            items[activeResult].scrollIntoView({ block: 'nearest' });
        }
    });
    searchResults.addEventListener('click', (e) => {
        const item = e.target.closest('.sr-item');
        goToResult(item);
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search')) {
            searchResults.classList.remove('open');
        }
    });
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });

    // --- Mobile sidebar

    const scrim = document.getElementById('scrim');
    function openSidebar() {
        sidebarEl.classList.add('open');
        scrim.classList.add('open');
    }
    function closeSidebar() {
        sidebarEl.classList.remove('open');
        scrim.classList.remove('open');
    }
    document.getElementById('hamburger').addEventListener('click', () => {
        if (sidebarEl.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
    scrim.addEventListener('click', closeSidebar);

    // --- Boot

    window.addEventListener('hashchange', render);
    render();
})();
