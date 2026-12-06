/** Shared HTML renderer for Altaimobi science sites. */
export function escapeHtml(s = '') {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function themeCss(theme) {
  const c = theme.colors;
  const f = theme.fonts;
  const l = theme.layout;
  return `:root{
  --bg:${c.bg};--surface:${c.surface};--ink:${c.ink};--muted:${c.muted};
  --accent:${c.accent};--accent2:${c.accent2};--line:${c.line};--chip:${c.chip};
  --radius:${l.radius};--shadow:${l.cardShadow};--max:${l.maxWidth};--lh:${l.spacing};
  --font-display:${f.display};--font-body:${f.body};--font-mono:${f.mono};
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font-body);line-height:var(--lh);}
a{color:var(--accent);text-decoration-thickness:1px;text-underline-offset:3px}
a:hover{color:var(--accent2)}
.wrap{width:min(var(--max),calc(100% - 2rem));margin:0 auto}
.site-header{border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(8px);position:sticky;top:0;z-index:20}
.site-header .inner{display:flex;gap:1rem;align-items:center;justify-content:space-between;padding:.9rem 0}
.brand{font-family:var(--font-display);font-weight:700;color:var(--ink);text-decoration:none;letter-spacing:.02em}
.brand small{display:block;font-family:var(--font-mono);font-size:.72rem;color:var(--muted);font-weight:500;margin-top:.15rem}
.nav{display:flex;gap:.75rem;flex-wrap:wrap;font-size:.92rem}
.nav a{color:var(--muted);text-decoration:none;padding:.25rem .55rem;border-radius:999px}
.nav a:hover,.nav a[aria-current="page"]{color:var(--accent);background:var(--chip)}
.hero{padding:2.2rem 0 1.2rem}
.hero .kicker{font-family:var(--font-mono);font-size:.78rem;color:var(--accent);text-transform:uppercase;letter-spacing:.08em}
.hero h1{font-family:var(--font-display);font-size:clamp(1.6rem,4vw,2.6rem);line-height:1.15;margin:.4rem 0 .8rem}
.hero p{color:var(--muted);max-width:42rem}
.grid{display:grid;gap:1rem;padding:0 0 2.5rem}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);overflow:hidden;display:flex;flex-direction:column}
.card img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;background:var(--chip)}
.card .body{padding:1rem 1.1rem 1.2rem}
.card h2{font-family:var(--font-display);font-size:1.15rem;margin:0 0 .45rem;line-height:1.3}
.card h2 a{color:inherit;text-decoration:none}
.card .meta{font-family:var(--font-mono);font-size:.75rem;color:var(--muted);margin-bottom:.5rem}
.card p{margin:0;color:var(--muted);font-size:.95rem}
.chip{display:inline-block;background:var(--chip);color:var(--accent2);border-radius:999px;padding:.1rem .55rem;font-size:.75rem;margin-right:.35rem}
.article-hero{padding:1.6rem 0 1rem}
.article-hero h1{font-family:var(--font-display);font-size:clamp(1.5rem,3.6vw,2.4rem);line-height:1.2;margin:.5rem 0}
.lede{color:var(--muted);font-size:1.05rem}
.figure{margin:1rem 0 1.4rem;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
.figure img{width:100%;display:block;max-height:520px;object-fit:cover}
.figure figcaption{padding:.75rem 1rem;color:var(--muted);font-size:.85rem;border-top:1px solid var(--line)}
.prose{padding-bottom:2.5rem}
.prose p{font-size:1.02rem;margin:0 0 1.05rem}
.prose p:first-of-type::first-letter{font-family:var(--font-display);font-size:2.6rem;line-height:1;float:left;padding-right:.4rem;color:var(--accent)}
.sources{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:1rem 1.1rem;margin:1.5rem 0}
.sources h2{font-size:1rem;margin:0 0 .6rem;font-family:var(--font-display)}
.sources ol{margin:0;padding-left:1.2rem}
.sources li{margin:.35rem 0}
.site-footer{border-top:1px solid var(--line);padding:1.4rem 0 2rem;color:var(--muted);font-size:.88rem}
.site-footer strong{color:var(--ink)}
.imprint{margin-top:.5rem}
.layout-card-grid-2 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.layout-sticky-notes .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.layout-terminal-list .card{flex-direction:row}
.layout-terminal-list .card img{width:220px;aspect-ratio:1;flex:0 0 auto}
.layout-poster-timeline .card{border-left:4px solid var(--accent);border-radius:0}
.layout-stacked-feature .card:first-child{grid-column:1/-1}
.layout-stacked-feature .card:first-child{display:grid;grid-template-columns:1.2fr 1fr}
.layout-stacked-feature .card:first-child img{aspect-ratio:4/3;height:100%}
@media (max-width:800px){
  .layout-card-grid-2 .grid,.layout-sticky-notes .grid,.layout-stacked-feature .card:first-child{grid-template-columns:1fr}
  .layout-terminal-list .card{flex-direction:column}
  .layout-terminal-list .card img{width:100%;aspect-ratio:16/10}
}
body.theme-dark-shell{color-scheme:dark}
`.trim();
}

function shell({ theme, title, description, path = '/', content, siteHost }) {
  const layoutHome = theme.layout.home || '';
  const isDark = theme.colors.bg.toLowerCase().startsWith('#0') || theme.colors.bg.toLowerCase().startsWith('#1');
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}"/>
<meta name="theme-color" content="${escapeHtml(theme.colors.accent)}"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<style>${themeCss(theme)}</style>
</head>
<body class="layout-${escapeHtml(layoutHome)}${isDark ? ' theme-dark-shell' : ''}">
<header class="site-header"><div class="wrap inner">
  <a class="brand" href="/">Altaimobi 科技科普<small>${escapeHtml(theme.name)} · ${escapeHtml(siteHost)}</small></a>
  <nav class="nav" aria-label="主导航">
    <a href="/"${path === '/' ? ' aria-current="page"' : ''}>首页</a>
    <a href="/about.html"${path === '/about.html' ? ' aria-current="page"' : ''}>关于</a>
  </nav>
</div></header>
${content}
<footer class="site-footer"><div class="wrap">
  <strong>Altaimobi 科技科普</strong>是 Altaimobi / Altaimobile 旗下科普栏目网络的一部分，与早报站 ai.altaimobile.com 分开运营。
  <div class="imprint">站点：${escapeHtml(siteHost)} · 版式：${escapeHtml(theme.name)}（ai${theme.id}）· 内容共享、排版各异 · 不含广告伪装与虚假热度。</div>
</div></footer>
</body></html>`;
}

export function renderHome({ theme, articles, siteHost }) {
  const cards = articles.map((a) => `
  <article class="card">
    <a href="/posts/${escapeHtml(a.slug)}.html"><img src="/${escapeHtml(a.image.file)}" alt="${escapeHtml(a.image.alt)}" loading="lazy"/></a>
    <div class="body">
      <div class="meta">${escapeHtml(a.date)} · ${(a.tags || []).slice(0, 2).map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('')}</div>
      <h2><a href="/posts/${escapeHtml(a.slug)}.html">${escapeHtml(a.title)}</a></h2>
      <p>${escapeHtml(a.summary)}</p>
    </div>
  </article>`).join('\n');

  const content = `
<main>
  <section class="hero wrap">
    <div class="kicker">Altaimobi Science · 每日科普</div>
    <h1>${escapeHtml(theme.name)}：同一套科技科普，不同排版</h1>
    <p>本站是 ai1–ai100 科普网络中的第 ${theme.id} 站。各站共享稿件与配图，仅版式与字体不同。今日 ${articles.length} 篇。</p>
  </section>
  <section class="wrap grid">${cards}</section>
</main>`;
  return shell({
    theme,
    title: `${theme.name} · Altaimobi 科技科普`,
    description: theme.one_liner,
    path: '/',
    content,
    siteHost,
  });
}

export function renderArticle({ theme, article, siteHost }) {
  const paras = article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
  const sources = (article.sources || [])
    .map((s, i) => `<li><a href="${escapeHtml(s.url)}" rel="noopener noreferrer">${escapeHtml(s.label)}</a></li>`)
    .join('\n');
  const content = `
<main class="wrap">
  <header class="article-hero">
    <div class="meta" style="font-family:var(--font-mono);font-size:.78rem;color:var(--muted)">${escapeHtml(article.date)}</div>
    <h1>${escapeHtml(article.title)}</h1>
    <p class="lede">${escapeHtml(article.summary)}</p>
  </header>
  <figure class="figure">
    <img src="/${escapeHtml(article.image.file)}" alt="${escapeHtml(article.image.alt)}"/>
    <figcaption>${escapeHtml(article.image.caption)} · <a href="${escapeHtml(article.image.source_page)}" rel="noopener noreferrer">原图页面</a>（${escapeHtml(article.image.license)}）</figcaption>
  </figure>
  <article class="prose">${paras}
    <section class="sources"><h2>来源与延伸阅读</h2><ol>${sources}</ol></section>
  </article>
</main>`;
  return shell({
    theme,
    title: `${article.title} · ${theme.name}`,
    description: article.summary,
    path: `/posts/${article.slug}.html`,
    content,
    siteHost,
  });
}

export function renderAbout({ theme, siteHost }) {
  const content = `
<main class="wrap" style="padding:2rem 0 3rem">
  <h1 style="font-family:var(--font-display)">关于本站</h1>
  <p>Altaimobi 科技科普网络计划覆盖 <strong>ai1.altaimobile.com</strong> 至 <strong>ai100.altaimobile.com</strong>。同一天的站点共享同一批科普文，各自使用不同排版。</p>
  <p>当前站点：<strong>${escapeHtml(siteHost)}</strong>，版式代号 <strong>${escapeHtml(theme.name)}</strong>（ai${theme.id}）。</p>
  <p>运营方：Altaimobi / Altaimobile。本网络不与早报站混用域名，不实施审核伪装或跳转劫持。</p>
</main>`;
  return shell({
    theme,
    title: `关于 · ${theme.name}`,
    description: 'About Altaimobi science sites',
    path: '/about.html',
    content,
    siteHost,
  });
}
