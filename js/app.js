/* Imam & Duat Hierarchy — UI. Vanilla JS, hash routes, no build step. */
(function () {
  'use strict';
  var SH = window.SH, $ = SH.$, $$ = SH.$$, esc = SH.esc;
  var D = window.ID_DATA, DUAT = window.ID_DUAT || [], HUDUD = window.ID_HUDUD || [];
  var app = document.getElementById('app');
  function ord(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function leaf(name, sub, fields, no, ref) { return { name: name, sub: sub || '', no: no || null, ref: ref || '', fields: (fields || []).filter(function (f) { return f[1]; }) }; }
  function refLink(l) { return l.ref ? '<a class="ref-link" target="_blank" rel="noopener" href="' + esc(l.ref) + '">Reference ↗</a>' : ''; }
  function branch(name, children, key) { return { name: name, children: children, key: key || null }; }
  function groupBy(rows, fn) {
    var keys = [], map = {};
    rows.forEach(function (r) { var k = fn(r); if (!map[k]) { map[k] = []; keys.push(k); } map[k].push(r); });
    return keys.map(function (k) { return [k, map[k]]; });
  }

  /* ------------------------------------------------- the whole hierarchy */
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
         ['Resting place', i.resting], ['Note', i.note]], i.no, i.ref);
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
       ['Mazoon', (d.mazoon || []).join('; ')], ['Mukasir', (d.mukasir || []).join('; ')], ['Resting place', d.resting], ['Mazaar address', d.address]], d.no, d.ref);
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
  var st = { key: null, q: '', view: 'tree' };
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
    $('#count').textContent = rows.length + (rows.length === 1 ? ' name' : ' names');
    if (!rows.length) { out.innerHTML = '<p class="note">Nothing matches. Try another spelling.</p>'; return; }
    if (st.view === 'tree') { out.innerHTML = '<div class="duat-tree">' + treeHtml(pruned, 0, st.key) + '</div>'; treeLinks(out); return; }
    out.innerHTML = (st.view === 'table' ? table : st.view === 'bullet' ? bullets : cards)(rows, st.key);
  }
  function renderRanks() {
    app.innerHTML = '<div class="card"><h1>Ranks of Dawat</h1><p class="lead">The maratib of dawat, highest first.</p><ol class="ranks">' + D.RANKS.map(function (r, i) {
      return '<li><span class="person-no">' + (i + 1) + '</span><div><h3>' + esc(r.name) + '</h3><p>' + esc(r.note) + '</p></div></li>';
    }).join('') + '</ol><p><a class="btn" href="#/">See the full hierarchy</a></p></div>';
  }

  app.addEventListener('click', function (e) {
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
  app.addEventListener('input', function (e) { if (e.target.id === 'q') { st.q = e.target.value; paint(); } });

  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    SH.navActive(parts[0] === 's' ? parts[1] : parts[0]);
    if (parts[0] === 'ranks') renderRanks(); else page(parts[0] === 's' ? parts[1] : null);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
