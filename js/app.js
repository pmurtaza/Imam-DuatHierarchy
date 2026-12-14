/* Imam & Duat Hierarchy — UI. Vanilla JS, hash routes, no build step. */
(function () {
  'use strict';
  var SH = window.SH, $ = SH.$, $$ = SH.$$, esc = SH.esc;
  var D = window.ID_DATA, DUAT = window.ID_DUAT || [], HUDUD = window.ID_HUDUD || [];
  var app = document.getElementById('app');
  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function leaf(name, sub, fields, no, ref, links) { return { name: name, sub: sub || '', no: no || null, ref: ref || '', links: links || [], fields: (fields || []).filter(function (f) { return f[1]; }) }; }
  function refLink(l) {
    return (l.ref ? '<a class="ref-link" target="_blank" rel="noopener" href="' + esc(l.ref) + '">Reference ↗</a>' : '') +
      (l.links && l.links.length ? '<span class="x-links">' + l.links.map(function (x) { return '<a href="' + esc(x[1]) + '">' + esc(x[0]) + ' ↗</a>'; }).join('') + '</span>' : '');
  }
  /* The same Dai or Imam on the sister sites. */
  function sis(name) {
    var s = ((window.APP || {}).sisters || []).filter(function (x) { return x.name === name; })[0]; if (!s) return '';
    return /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://' + location.hostname + ':' + s.port + '/' : (s.url || '');
  }
  function xl(kind, no) {
    var c = sis('Miqaat Calendar'), p = sis('Ziyarat Planner'), out = [];
    if (c) out.push([kind === 'dai' ? 'Urus in the calendar' : 'In the calendar', c + '#/' + kind + '/' + no]);
    if (p && kind === 'dai') out.push(['Mazaar in the planner', p + '#/dai/' + no]);
    return out;
  }
  function branch(name, children, key) { return { name: name, children: children, key: key || null }; }
  function groupBy(rows, fn) {
    var keys = [], map = {};
    rows.forEach(function (r) { var k = fn(r); if (!map[k]) { map[k] = []; keys.push(k); } map[k].push(r); });
    return keys.map(function (k) { return [k, map[k]]; });
  }

  /* ------------------------------------------------- the whole hierarchy */
  var CAL_IMAMS = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1 };
  var anbiya = branch('Anbiya (Nutaqa) and their Awsiya', D.ANBIYA.map(function (a) {
    return leaf(a.name, 'Wasi: ' + a.wasi, [['Title', a.title], ['Wasi', a.wasi]], a.no);
  }), 'anbiya');
  var panjatan = branch('Panjatan Pak', D.PANJATAN.map(function (p) {
    return leaf(p.name, p.title, [['Title', p.title], ['Resting place', p.resting]], p.no);
  }), 'panjatan');
  var imams = branch('Imams', D.IMAM_PERIODS.map(function (p) {
    return branch(p.name, D.IMAMS.filter(function (i) { return i.no >= p.range[0] && i.no <= p.range[1]; }).map(function (i) {
      return leaf(i.name, [i.aka ? 'also known as ' + i.aka : '', i.reign ? 'Khilafat ' + i.reign : '', i.resting || ''].filter(Boolean).join(' · ') || (i.note || ''),
        [['Also known as', i.aka], ['Kuniyat', i.kuniyat], ['Father', i.father], ['Mother', i.mother], ['Milad', i.milad], ['Khilafat', i.reign ? i.reign + ' (' + i.ce + ' CE)' : ''], ['Capital', i.capital], ['Wafat', i.wafat],
         ['Resting place', i.resting], ['Note', i.note]], i.no, i.ref, i.no <= 21 && CAL_IMAMS[i.no] ? xl('imam', i.no) : []);
    }));
  }), 'imams');
  var hudud = branch('Hudud Kiram', groupBy(HUDUD, function (h) { return h.group || 'Hudud'; }).map(function (g) {
    return branch(g[0], g[1].map(function (h) {
      return leaf(h.name, [h.role, h.period].filter(Boolean).join(' · '), [['Rank', h.role], ['Period', h.period], ['Wafat', h.wafat], ['Resting place', h.resting], ['Note', h.note]], null, h.ref);
    }));
  }), 'hudud');
  function daiLeaf(d) {
    return leaf(d.name, [d.ah ? d.ah + ' H' : '', d.resting].filter(Boolean).join(' · '),
      [['Period of dawat', d.ah ? d.ah + ' H (' + d.ce + ' CE)' : ''], ['Duration', d.tenure], ['Father', d.father], ['Born', d.born], ['Takhtnasheeni', d.takht], ['Wafat', d.wafat], ['Urus Mubarak', d.urus],
       ['Mazoon', (d.mazoon || []).join('; ')], ['Mukasir', (d.mukasir || []).join('; ')], ['Resting place', d.resting], ['Mazaar address', d.address]], d.no, d.ref, xl('dai', d.no));
  }
  var duat = branch('Duat Mutlaqin', groupBy(DUAT, function (d) { return d.region || 'India'; }).map(function (g) {
    if (g[0] !== 'India') return branch(g[0], g[1].map(daiLeaf));
    return branch(g[0], groupBy(g[1], function (d) { return d.resting || 'Dai uz-Zaman'; }).map(function (c) { return branch(c[0], c[1].map(daiLeaf)); }));
  }), 'duat');
  var ROOT = branch('Silsila', [anbiya, panjatan, imams, hudud, duat].filter(function (b) { return b.children.length; }));
  var SECTIONS = {}; ROOT.children.forEach(function (b) { SECTIONS[b.key] = b; });
  var NUMBERED = { imams: 'Imam', duat: 'Dai' };

  function leaves(node, path, out) {
    out = out || []; path = path || [];
    if (!node.children) { out.push({ leaf: node, path: path }); return out; }
    node.children.forEach(function (c) { leaves(c, c.children ? path.concat(c.name) : path, out); });
    return out;
  }
  function count(node) { return node.children ? node.children.reduce(function (n, c) { return n + count(c); }, 0) : 1; }
  function hit(l, q) {
    if (st.no) return l.no === st.no;   /* opened from a link to one Dai or Imam */
    if (!q) return true;
    var s = (l.name + ' ' + l.sub + ' ' + (l.no || '') + ' ' + l.fields.map(function (f) { return f[1]; }).join(' ')).toLowerCase();
    return q.split(/\s+/).every(function (w) { return s.indexOf(w) >= 0; });
  }
  function prune(node, q) {
    if (!node.children) return hit(node, q) ? node : null;
    var kids = node.children.map(function (c) { return prune(c, q); }).filter(Boolean);
    return kids.length ? { name: node.name, key: node.key, children: kids } : null;
  }

  /* ------------------------------------------------------------ renderers */
  function num(l, key) { return l.no ? (NUMBERED[key] ? ord(l.no) + ' ' + NUMBERED[key] : l.no + '.') : ''; }
  function treeHtml(node, depth, key) {
    key = node.key || key;
    if (!node.children) return '';
    var kids = node.children, inner;
    if (kids[0] && kids[0].children) inner = kids.map(function (c) { return treeHtml(c, depth + 1, key); }).join('');
    else inner = '<ul>' + kids.map(function (l) {
      return '<li><b>' + (l.no ? '<span class="n">' + esc(num(l, key)) + '</span> ' : '') + esc(l.name) + '</b>' + (l.sub ? '<span>' + esc(l.sub) + '</span>' : '') + refLink(l) + '</li>';
    }).join('') + '</ul>';
    return '<details open' + (depth === 0 ? ' class="root"' : '') + '><summary><b>' + esc(node.name) + '</b><i>' + count(node) + '</i>' +
      (depth > 0 && node.key ? '<a class="open-sec" href="#/s/' + node.key + '">Open</a>' : '') + '</summary>' + inner + '</details>';
  }
  function treeLinks(out) {
    $$('.duat-tree details', out).forEach(function (dt) {
      if (!dt.querySelector('details')) return;
      var sum = dt.querySelector('summary'), top = dt.classList.contains('root'), name = sum.querySelector('b').textContent;
      sum.insertAdjacentHTML('beforeend', '<span class="tree-links">' +
        '<a href="#" data-tree="open" aria-label="Expand all under ' + esc(name) + '">Expand' + (top ? ' all' : '') + '</a>' +
        '<a href="#" data-tree="close" aria-label="Collapse all under ' + esc(name) + '">Collapse' + (top ? ' all' : '') + '</a></span>');
    });
  }
  function cards(rows, key) {
    return '<ol class="people">' + rows.map(function (r) {
      var l = r.leaf;
      return '<li class="person">' + (l.no ? '<span class="person-no">' + l.no + '</span>' : '') + '<div><h3>' + esc(l.name) + '</h3>' +
        (r.path.length ? '<p class="muted">' + esc(r.path.join(' › ')) + '</p>' : '') +
        '<dl>' + l.fields.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' + refLink(l) + '</div></li>';
    }).join('') + '</ol>';
  }
  function table(rows, key) {
    var cols = [];
    rows.forEach(function (r) { r.leaf.fields.forEach(function (f) { if (cols.indexOf(f[0]) < 0) cols.push(f[0]); }); });
    var hasRef = rows.some(function (r) { return r.leaf.ref; }), hasNo = rows.some(function (r) { return r.leaf.no; }), hasPath = rows.some(function (r) { return r.path.length; });
    return '<div class="table-wrap"><table class="duat-table"><thead><tr>' + (hasNo ? '<th>No.</th>' : '') + '<th>Name</th>' + (hasPath ? '<th>Group</th>' : '') +
      cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + (hasRef ? '<th>Reference</th>' : '') + '</tr></thead><tbody>' + rows.map(function (r) {
        var m = {}; r.leaf.fields.forEach(function (f) { m[f[0]] = f[1]; });
        return '<tr>' + (hasNo ? '<td class="num-cell">' + (r.leaf.no || '') + '</td>' : '') + '<th scope="row">' + esc(r.leaf.name) + '</th>' +
          (hasPath ? '<td>' + esc(r.path.join(' › ')) + '</td>' : '') + cols.map(function (c) { return '<td>' + esc(m[c] || '—') + '</td>'; }).join('') + (hasRef ? '<td>' + (refLink(r.leaf) || '—') + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function bullets(rows, key) {
    return '<ul class="duat-bullets">' + rows.map(function (r) {
      var l = r.leaf;
      return '<li><b>' + (l.no ? esc(num(l, key)) + ' ' : '') + esc(l.name) + '</b>' + (l.sub ? '<span>' + esc(l.sub) + '</span>' : '') + refLink(l) + '</li>';
    }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------- pages */
  var VIEWS = [['tree', 'Tree'], ['list', 'List'], ['table', 'Table'], ['bullet', 'Bullets']];
  var st = { key: null, q: '', view: 'tree', no: null };
  function page(key) {
    var node = key ? SECTIONS[key] : ROOT;
    if (!node) { location.hash = '#/'; return; }
    if (st.key !== key) { st.key = key; st.q = ''; st.view = SH.get('view.' + (key || 'home'), key ? 'list' : 'tree'); }
    app.innerHTML = '<div class="card"><h1>' + (key ? esc(node.name) : 'Hierarchy of Anbiya, Imams and Duat') + '</h1>' +
      (key ? '' : '<p class="lead">From the Anbiya to the Dai of the present day, root to leaf. Open any branch, or search a name.</p>') +
      '<label class="search"><span class="sr">Search</span><input type="search" id="q" placeholder="Search a name, number, place or year" value="' + esc(st.q) + '"></label>' +
      '<div class="view-bar"><p class="muted" id="count"></p><div class="seg views" role="group" aria-label="View">' + VIEWS.map(function (v) {
        return '<button type="button" class="opt' + (st.view === v[0] ? ' is-on' : '') + '" data-view="' + v[0] + '" aria-pressed="' + (st.view === v[0]) + '">' + v[1] + '</button>';
      }).join('') + '</div></div><div id="out"></div></div>';
    paint();
  }
  function paint() {
    var node = st.key ? SECTIONS[st.key] : ROOT, q = st.q.trim().toLowerCase(), out = $('#out');
    var pruned = prune(node, q), rows = pruned ? leaves(pruned) : [];
    $('#count').innerHTML = rows.length + (rows.length === 1 ? ' name' : ' names') + (st.no ? ' · <a href="#/s/' + st.key + '">Show all</a>' : '');
    if (!rows.length) { out.innerHTML = '<p class="note">Nothing matches. Try another spelling.</p>'; return; }
    if (st.view === 'tree') { out.innerHTML = '<div class="duat-tree">' + treeHtml(pruned, 0, st.key) + '</div>'; treeLinks(out); return; }
    out.innerHTML = (st.view === 'table' ? table : st.view === 'bullet' ? bullets : cards)(rows, st.key);
  }
  function renderRanks() {
    app.innerHTML = '<div class="card"><h1>Ranks of Dawat</h1><p class="lead">The maratib of dawat, highest first.</p><ol class="ranks">' + D.RANKS.map(function (r, i) {
      return '<li><span class="person-no">' + (i + 1) + '</span><div><h3>' + esc(r.name) + '</h3><p>' + esc(r.note) + '</p></div></li>';
    }).join('') + '</ol><p><a class="btn" href="#/">See the full hierarchy</a></p></div>';
  }

  /* ------------------------------------------ Bharmal & Tarmal lineage */
  var NASAB = window.ID_NASAB || [], nb = { q: '', duat: false };
  var PIN = '<svg class="ico" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.6 7-11a7 7 0 0 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function nbKids(id) { return NASAB.filter(function (p) { return (p.parent || '') === id; }); }
  function nbDepth(p) { var n = 1, seen = {}; while (p && p.parent && !seen[p.id]) { seen[p.id] = 1; p = NASAB.filter(function (x) { return x.id === p.parent; })[0]; n++; } return n; }
  function nbHit(p) { var q = nb.q.trim().toLowerCase(); return !!q && (p.name + ' ' + (p.resting || '') + ' ' + (p.dai || '') + ' ' + (p.spouse || '')).toLowerCase().indexOf(q) >= 0; }
  function nbCard(p, gen) {
    return '<div class="nb-card' + (p.dai ? ' is-dai' : '') + (nbHit(p) ? ' is-hit' : '') + '"><span class="nb-gen" aria-label="Generation ' + gen + '">' + gen + '</span><div>' +
      (p.dai ? '<span class="nb-dai">' + ord(p.dai) + ' Dai</span>' : '') + '<b>' + esc(p.name) + '</b>' +
      (p.resting ? '<a class="nb-rest" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.resting + ' mazar') + '">' + PIN + ' Madfoon: ' + esc(p.resting) + '</a>' : '') +
      (p.dai ? '<a class="nb-rest" href="#/dai/' + p.dai + '">Details of the ' + ord(p.dai) + ' Dai</a>' : '') +
      (p.ref ? '<a class="nb-rest" target="_blank" rel="noopener" href="' + esc(p.ref) + '">Reference ↗</a>' : '') +
      (p.spouse ? '<span class="nb-sub">' + esc(p.spouse) + '</span>' : '') + (p.note ? '<span class="nb-sub">' + esc(p.note) + '</span>' : '') + '</div></div>';
  }
  function nbBranch(p, gen, seen) {
    if (seen[p.id]) return ''; seen[p.id] = 1;
    var kids = nbKids(p.id), show = !nb.duat || p.dai || !p.parent;
    var inner = kids.map(function (k) { return nbBranch(k, gen + 1, seen); }).join('');
    if (!show) return inner;   /* "Duat only": skip this person, keep the line going */
    return '<li>' + nbCard(p, gen) + (inner ? '<ul class="' + (kids.length > 1 && !nb.duat ? 'nb-fork' : 'nb-line') + '">' + inner + '</ul>' : '') + '</li>';
  }
  function paintNasab() {
    var roots = nbKids(''), out = $('#nbOut');
    out.innerHTML = '<div class="nb-roots nb-roots-' + Math.min(roots.length, 3) + '">' + roots.map(function (r) {
      var n = 0; (function walk(id) { nbKids(id).forEach(function (k) { n++; walk(k.id); }); })(r.id);
      return '<section class="nb-col" id="nb-' + esc(r.id) + '"><h2>' + esc(r.name) + ' <span>' + (n ? n + ' in the line' : 'line not added yet') + '</span></h2><ul class="nb">' + nbBranch(r, 1, {}) + '</ul></section>';
    }).join('') + '</div>';
    var hits = $$('.is-hit', out).length;
    $('#nbCount').textContent = nb.q.trim() ? hits + (hits === 1 ? ' match' : ' matches') : NASAB.length + ' names · ' + NASAB.filter(function (p) { return p.dai; }).length + ' Duat Mutlaqin';
  }
  function renderNasab() {
    var roots = nbKids('');
    app.innerHTML = '<div class="card"><h1>Bharmal &amp; Tarmal</h1><p class="lead">The two brothers and the line that descends from them, generation by generation, down to the Dai of the present day.</p>' +
      '<label class="search"><span class="sr">Search the lineage</span><input type="search" id="nbQ" placeholder="Search a name or place" value="' + esc(nb.q) + '"></label>' +
      '<div class="view-bar"><p class="muted" id="nbCount"></p><div class="seg views" role="group" aria-label="Show">' +
      [['0', 'Everyone'], ['1', 'Duat only']].map(function (o) { var on = (nb.duat ? '1' : '0') === o[0]; return '<button type="button" class="opt' + (on ? ' is-on' : '') + '" data-nb="' + o[0] + '" aria-pressed="' + on + '">' + o[1] + '</button>'; }).join('') + '</div></div>' +
      (roots.length > 1 ? '<p class="nb-jump">' + roots.map(function (r) { return '<a class="btn" href="#/nasab" data-jump="nb-' + esc(r.id) + '">' + esc(r.name) + '</a>'; }).join('') + '</p>' : '') +
      '<div id="nbOut"></div><p class="note small">Entered as received; please verify names and resting places before relying on them.</p></div>';
    paintNasab();
  }

  app.addEventListener('click', function (e) {
    var nbEl = e.target.closest('[data-nb],[data-jump]');
    if (nbEl) {
      if (nbEl.dataset.jump) { e.preventDefault(); var t = document.getElementById(nbEl.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      nb.duat = nbEl.dataset.nb === '1';
      $$('[data-nb]', app).forEach(function (x) { var s = x === nbEl; x.classList.toggle('is-on', s); x.setAttribute('aria-pressed', s); });
      return paintNasab();
    }
    var el = e.target.closest('[data-view],[data-tree]'); if (!el) return;
    var d = el.dataset;
    if (d.tree) {
      e.preventDefault();
      var b = el.closest('details');
      if (b) { b.open = true; $$('details', b).forEach(function (x) { x.open = d.tree === 'open'; }); }
      return;
    }
    st.view = d.view; SH.set('view.' + (st.key || 'home'), st.view);
    $$('[data-view]', app).forEach(function (x) { var s = x.dataset.view === st.view; x.classList.toggle('is-on', s); x.setAttribute('aria-pressed', s); });
    paint();
  });
  app.addEventListener('input', function (e) {
    if (e.target.id === 'q') { st.q = e.target.value; st.no = null; paint(); }
    if (e.target.id === 'nbQ') { nb.q = e.target.value; paintNasab(); var h = $('.is-hit', app); if (h) h.scrollIntoView({ block: 'center' }); e.target.focus(); }
  });

  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    if ((parts[0] === 'dai' || parts[0] === 'imam') && +parts[1]) {   /* one Dai or Imam, e.g. from the calendar or the planner */
      var k = parts[0] === 'dai' ? 'duat' : 'imams';
      SH.navActive(k); st.key = k; st.q = ''; st.view = 'list'; st.no = +parts[1]; page(k); window.scrollTo(0, 0); return;
    }
    st.no = null;
    SH.navActive(parts[0] === 's' ? parts[1] : parts[0]);
    if (parts[0] === 'nasab') renderNasab(); else if (parts[0] === 'ranks') renderRanks(); else page(parts[0] === 's' ? parts[1] : null);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
