#!/usr/bin/env python3
"""Generates products/*.html, products.html and the shared header (with mega menu) for the premium site.
Run from the site root: python3 tools/build.py. Content lives in tools/products.json."""
import json, re, pathlib, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
D = json.load(open(ROOT / 'tools/products.json'))
FAM = D['families']; P = D['products']
ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
WA = '<a class="wa" href="https://wa.me/919574221355" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg></a>'
HOT = open(ROOT / 'tools/hot.js').read()

def esc(s): return html.escape(s, quote=True)

def header(b, active=''):
    """b = relative prefix to the site root ('' or '../')."""
    tabs, panes = [], []
    for i, (k, f) in enumerate(FAM.items()):
        items = [p for p in P if p['family'] == k]
        tabs.append(f'<button class="mtab{" active" if i == 0 else ""}" data-fam="{k}" role="tab" aria-selected="{"true" if i == 0 else "false"}"><span class="no">0{i+1}</span><b>{esc(f["name"])}</b><small>{len(items)} products</small></button>')
        cards = ''.join(f'<a class="mitem" href="{b}products/{p["slug"]}.html"><img src="{b}img/products/{p["slug"]}.webp" alt="" loading="lazy"><span><b>{esc(p["name"])}</b><small>{esc(p["short"])}</small></span></a>' for p in items)
        panes.append(f'<div class="mpane{" active" if i == 0 else ""}" data-fam="{k}" role="tabpanel"><div class="mgrid">{cards}</div><div class="mfeat"><img src="{b}img/render/{f["render"]}.webp" alt=""><div><p class="eyebrow">{esc(f["name"])}</p><h3>{esc(f["line"])}</h3><a class="btn btn-line" href="{b}products.html#{k}">View family {ARROW}</a></div></div></div>')
    links = [('index.html', 'Home', 'home'), ('products.html', 'Products', 'products'), ('about.html', 'About us', 'about'), ('career.html', 'Career', 'career'), ('index.html#contact', 'Contacts', '')]
    menu = ''
    for href, t, key in links:
        if key == 'products':
            menu += f'<a href="{b}products.html" class="has-mega{" is-active" if active == key else ""}" aria-haspopup="true" aria-expanded="false">{t} <i class="chev"></i></a>'
        else:
            menu += f'<a href="{b}{href}"{" class=\"is-active\"" if active == key and key else ""}>{t}</a>'
    mobile_fams = ''.join(f'<details><summary>{esc(f["name"])}</summary>' + ''.join(f'<a href="{b}products/{p["slug"]}.html">{esc(p["name"])}</a>' for p in P if p['family'] == k) + '</details>' for k, f in FAM.items())
    return f'''<header class="nav">
  <div class="wrap">
    <a class="brand" href="{b}index.html" aria-label="HV Engineering home"><img src="{b}img/logo-mark.svg" alt="" width="40" height="40"><span><b>HV Engineering</b></span></a>
    <nav class="menu" aria-label="Main">{menu}</nav>
    <div class="phone"><b>+91 95742 21355</b>info@hvengineering.in</div>
    <button class="btn btn-line open-panel" type="button">Request a quote</button>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><i></i><i></i><i></i></button>
  </div>
  <div class="mega" id="mega" aria-label="Products menu">
    <div class="wrap">
      <div class="mtabs" role="tablist">{''.join(tabs)}<a class="mall" href="{b}products.html">All 18 products {ARROW}</a></div>
      {''.join(panes)}
    </div>
  </div>
</header>
<nav class="mobile" id="mobile-menu" aria-label="Mobile"><a href="{b}index.html">Home</a><div class="mob-products"><span>Products</span>{mobile_fams}</div><a href="{b}career.html">Career</a><a href="{b}index.html#contact">Contacts</a></nav>'''

def footer(b):
    return f'''<footer>
  <div class="wrap">
    <div class="fgrid">
      <div><a class="brand" href="{b}index.html"><img src="{b}img/logo-mark.svg" alt="" width="40" height="40"><span><b>HV Engineering</b><small>MATERIAL HANDLING · STORAGE</small></span></a><p style="margin-top:16px">Material handling equipment and storage systems, designed and built in Vadodara.</p></div>
      <div><h4>Products</h4>{''.join(f'<a href="{b}products.html#{k}">{esc(f["name"])}</a>' for k, f in FAM.items())}</div>
      <div><h4>Company</h4><a href="{b}about.html">About us</a><a href="{b}index.html#manufacturing">Manufacturing</a><a href="{b}index.html#projects">Projects</a><a href="{b}index.html#process">How we work</a><a href="{b}career.html">Career</a><a href="{b}index.html#contact">Contacts</a></div>
      <div><h4>Reach us</h4><p>+91 95742 21355<br>+91 96015 08327<br>info@hvengineering.in</p></div>
    </div>
    <div class="fbot"><span>© <span id="year"></span> HV Engineering. All rights reserved.</span><span>POR GIDC, Vadodara, Gujarat, India</span></div>
  </div>
</footer>'''

def panel():
    opts = ''.join(f'<option>{esc(p["name"])}</option>' for p in P)
    return f'''<div class="panel" id="panel" role="dialog" aria-modal="true" aria-labelledby="p-title">
  <div class="bg"></div>
  <div class="box">
    <button class="close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <p class="eyebrow">Request a quote</p>
    <h3 id="p-title">We will prepare a quotation within two working days</h3>
    <form id="panel-form" novalidate>
      <label class="full">Your name<input id="p-name" name="name" type="text" autocomplete="name" required placeholder="Full name"></label>
      <label>Company<input id="p-company" name="company" type="text" autocomplete="organization" placeholder="Company / plant"></label>
      <label>Phone or WhatsApp<input id="p-phone" name="phone" type="tel" autocomplete="tel" required placeholder="+91"></label>
      <label class="full">Product<select id="p-product" name="product"><option value="">Not sure yet</option>{opts}</select></label>
      <label class="full">What needs to move?<textarea id="p-msg" name="message" placeholder="Part or load, weight, distance, floors."></textarea></label>
      <button class="btn btn-gold" type="submit">Send request {ARROW}</button>
      <div class="sent" id="p-sent" role="status" aria-live="polite"></div>
    </form>
  </div>
</div>'''

def shell(b, title, desc, body, active='', loader='HV'):
    word = ''.join(f'<span>{"&nbsp;" if c == " " else c}</span>' for c in loader)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="icon" href="{b}img/logo.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Manrope:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{b}styles.css">
</head>
<body>
<div id="loader" aria-hidden="true"><div><div class="word">{word}</div><div class="rule"><i></i></div></div></div>
{header(b, active)}
<main id="top">
{body}
</main>
{footer(b)}
{WA}
{panel()}
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.18/dist/lenis.min.js"></script>
<script src="{b}main.js"></script>
<script type="module">{HOT}</script>
</body>
</html>'''

def product_page(i, p):
    b = '../'; f = FAM[p['family']]; n = len(P)
    prev, nxt = P[i - 1], P[(i + 1) % n]
    related = [r for r in P if r['family'] == p['family'] and r['slug'] != p['slug']][:3]
    if len(related) < 3: related += [r for r in P if r['family'] != p['family']][:3 - len(related)]
    gal = ''.join(f'<figure class="gitem rv"><a href="{b}img/gallery/{g["file"]}" data-light data-cap="{esc(g["cap"])}"><img src="{b}img/gallery/{g["file"]}" alt="{esc(g["cap"])}" loading="lazy"></a><figcaption><i>{str(k+1).zfill(2)}</i>{esc(g["cap"])}</figcaption></figure>' for k, g in enumerate(p['gallery']))
    specs = ''.join(f'<div><b>{esc(k)}</b>{esc(v)}</div>' for k, v in p['specs'])
    uses = ''.join(f'<li>{esc(u)}</li>' for u in p['uses'])
    desc = ''.join(f'<p>{esc(x)}</p>' for x in p['desc'])
    pdf = f'<a class="btn btn-line" href="https://www.hvengineering.in/{p["pdf"]}" target="_blank" rel="noopener">Download PDF {ARROW}</a>' if p.get('pdf') else ''
    rel = ''.join(f'<a class="ccard rv" href="{b}products/{r["slug"]}.html"><img src="{b}img/products/{r["slug"]}.webp" alt="{esc(r["name"])}" loading="lazy"><span class="no">{str(P.index(r)+1).zfill(2)}</span><span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg></span><div class="t"><h3>{esc(r["name"])}</h3><p>{esc(r["short"])}</p></div></a>' for r in related)
    body = f'''<section class="hero hero-sm phero">
  <div class="bg"><img src="{b}img/products/{p['slug']}.webp" alt="{esc(p['name'])}" fetchpriority="high"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="{b}index.html">Home</a><span>/</span><a href="{b}products.html">Products</a><span>/</span><a href="{b}products.html#{p['family']}">{esc(f['name'])}</a></nav>
    <p class="eyebrow">{esc(f['name'])} · {str(i+1).zfill(2)} / {n}</p>
    <h1><span class="l"><span>{esc(p['name'])}</span></span></h1>
    <p class="lede">{esc(p['blurb'])}</p>
    <div class="cta"><button class="btn btn-gold open-panel" type="button" data-product="{esc(p['name'])}">Send enquiry {ARROW}</button>{pdf}</div>
  </div>
</section>
<section class="sec pdesc">
  <div class="wrap">
    <div class="pcols">
      <div class="rv"><p class="eyebrow">Description</p><h2>{esc(p['headline'])}</h2><div class="copy">{desc}</div></div>
      <div class="rv"><p class="eyebrow">Typical specification</p><div class="specs">{specs}</div><p class="eyebrow" style="margin-top:30px">Typical applications</p><ul class="uses">{uses}</ul><p class="note">Typical ranges. Final specification is engineered per project after a site visit.</p></div>
    </div>
  </div>
</section>
{f'<section class="sec pgal" id="variants"><div class="wrap"><div class="head rv"><div><p class="eyebrow">Variants</p><h2>{len(p["gallery"])} versions we have built</h2></div><p class="lede">From the works and from customer sites. Click a photo to enlarge.</p></div><div class="ggrid">{gal}</div></div></section>' if p['gallery'] else ''}
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="head rv"><div><p class="eyebrow">Related</p><h2>Often specified together</h2></div></div>
    <div class="cat">{rel}</div>
    <div class="pager rv"><a href="{b}products/{prev['slug']}.html"><small>Previous</small><b>{esc(prev['name'])}</b></a><a class="next" href="{b}products/{nxt['slug']}.html"><small>Next</small><b>{esc(nxt['name'])}</b></a></div>
  </div>
</section>
<section class="band"><div class="wrap rv"><p class="eyebrow" style="justify-content:center">Start a project</p><h2>Need this on your floor?</h2><button class="btn btn-gold open-panel" type="button" data-product="{esc(p['name'])}">Request a quote {ARROW}</button></div></section>
<div class="light" id="light" role="dialog" aria-modal="true" aria-label="Photo"><div class="bg"></div><figure><img src="" alt=""><figcaption></figcaption></figure><button class="close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'''
    return shell(b, f"{p['name']} | HV Engineering", p['blurb'], body, 'products', p['loader'])

def about_page():
    b = ''; A = D['about']
    story = ''.join(f'<p>{esc(x)}</p>' for x in A['story'])
    team = ''.join(f'<div class="tcard rv"><div class="tpic"><img src="img/team/{m["img"]}.webp" alt="{esc(m["name"])}" loading="lazy"></div><div><p class="eyebrow">{esc(m["role"])}</p><h3>{esc(m["name"])}</h3><p>{esc(m["bio"])}</p></div></div>' for m in A['team'])
    body = f'''<section class="hero hero-sm">
  <div class="bg"><img src="img/photo/banner3.webp" alt="Industrial racking installed by HV Engineering" fetchpriority="high"></div>
  <div class="wrap">
    <p class="eyebrow">About us · Our company</p>
    <h1><span class="l"><span>About us</span></span></h1>
    <p class="lede">{esc(A['lede'])}</p>
    <div class="cta"><a class="btn btn-gold" href="#team">Meet the team {ARROW}</a><a class="btn btn-line" href="products.html">Browse products</a></div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="pcols">
      <div class="rv"><p class="eyebrow">Our company</p><h2>{esc(A['headline'])}</h2><div class="copy">{story}</div></div>
      <div class="rv"><div class="facts">{''.join(f'<div><b>{esc(k)}</b><span>{esc(v)}</span></div>' for k, v in A['facts'])}</div></div>
    </div>
  </div>
</section>
<section class="motto">
  <div class="wrap">
    <div class="rv"><p class="eyebrow">Our motto</p><h2>Quality with integrity</h2></div>
    <div class="vm">
      <div class="vcard rv"><span class="no">01</span><h3>Our vision</h3><p>{esc(A['vision'])}</p></div>
      <div class="vcard rv"><span class="no">02</span><h3>Our mission</h3><p>{esc(A['mission'])}</p></div>
    </div>
  </div>
</section>
<section class="sec desk" id="director">
  <div class="wrap">
    <div class="dpic rv"><img src="img/team/director.webp" alt="{esc(A['director']['name'])}, proprietor of HV Engineering" style="object-position:72% 50%"><div class="tag"><b>{esc(A['director']['name'])}</b><span>{esc(A['director']['role'])}</span></div></div>
    <div class="rv">
      <p class="eyebrow">Director's desk</p>
      <h2>{esc(A['director']['headline'])}</h2>
      <blockquote>{esc(A['director']['quote'])}</blockquote>
      <div class="copy">{''.join(f'<p>{esc(x)}</p>' for x in A['director']['bio'])}</div>
    </div>
  </div>
</section>
<section class="sec" id="team">
  <div class="wrap">
    <div class="head rv"><div><p class="eyebrow">Our team</p><h2>As strong as our workforce</h2></div><p class="lede">{esc(A['team_intro'])}</p></div>
    <div class="team-grid">{team}</div>
  </div>
</section>
<section class="band"><div class="wrap rv"><p class="eyebrow" style="justify-content:center">Work with us</p><h2>Tell us what needs to move</h2><button class="btn btn-gold open-panel" type="button">Request a quote {ARROW}</button></div></section>'''
    return shell(b, 'About us | HV Engineering', A['lede'], body, 'about', 'ABOUT')

def products_index():
    b = ''
    secs = ''
    for k, f in FAM.items():
        items = [p for p in P if p['family'] == k]
        cards = ''.join(f'<a class="ccard rv" href="products/{p["slug"]}.html"><img src="img/products/{p["slug"]}.webp" alt="{esc(p["name"])}" loading="lazy"><span class="no">{str(P.index(p)+1).zfill(2)}</span><span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg></span><div class="t"><h3>{esc(p["name"])}</h3><p>{esc(p["short"])}</p></div></a>' for p in items)
        secs += f'<section class="sec famsec" id="{k}"><div class="wrap"><div class="head rv"><div><p class="eyebrow">{esc(f["name"])} · {len(items)} products</p><h2>{esc(f["line"])}</h2></div><p class="lede">{esc(f["desc"])}</p></div><div class="cat">{cards}</div></div></section>'
    body = f'''<section class="hero hero-sm">
  <div class="bg"><img src="img/render/hero.webp" alt="" fetchpriority="high"></div>
  <div class="wrap">
    <p class="eyebrow">Products · {len(P)} lines in four families</p>
    <h1><span class="l"><span>Products</span></span></h1>
    <p class="lede">Everything that moves, lifts or stores on a plant floor, designed and fabricated at our works in Vadodara. Pick a family or jump to a product.</p>
    <div class="cta">{''.join(f'<a class="btn btn-line" href="#{k}">{esc(f["name"])}</a>' for k, f in FAM.items())}</div>
  </div>
</section>
{secs}
<section class="band"><div class="wrap rv"><p class="eyebrow" style="justify-content:center">Not listed?</p><h2>We build to your drawing</h2><button class="btn btn-gold open-panel" type="button">Submit a request {ARROW}</button></div></section>'''
    return shell(b, 'Products | HV Engineering', 'All 18 HV Engineering product lines: conveyors, goods lifts, racks and storage, workstations and trolleys.', body, 'products', 'PRODUCTS')

def patch_existing(name, active):
    """Replace the header and footer of an existing hand-written page with the shared ones."""
    path = ROOT / name; s = path.read_text()
    s = re.sub(r'<header class="nav[\s\S]*?</header>\s*<nav class="mobile"[\s\S]*?</nav>', lambda m: header('', active), s, count=1)
    s = re.sub(r'<footer>[\s\S]*?</footer>', lambda m: footer(''), s, count=1)
    s = re.sub(r'<div class="panel" id="panel"[\s\S]*?</form>\s*</div>\s*</div>', lambda m: panel(), s, count=1)
    path.write_text(s)

def stamp_assets():
    """Version the stylesheet and script URLs so browsers never keep a stale copy after a deploy."""
    import hashlib
    v = hashlib.sha1((ROOT / 'styles.css').read_bytes() + (ROOT / 'main.js').read_bytes()).hexdigest()[:8]
    for f in list(ROOT.glob('*.html')) + list(ROOT.glob('products/*.html')):
        t = f.read_text()
        t = re.sub(r'(href=")((?:\.\./)?styles\.css)(?:\?v=[0-9a-f]+)?(")', lambda m: f'{m.group(1)}{m.group(2)}?v={v}{m.group(3)}', t)
        t = re.sub(r'(src=")((?:\.\./)?main\.js)(?:\?v=[0-9a-f]+)?(")', lambda m: f'{m.group(1)}{m.group(2)}?v={v}{m.group(3)}', t)
        f.write_text(t)
    return v

if __name__ == '__main__':
    for i, p in enumerate(P):
        (ROOT / 'products' / f"{p['slug']}.html").write_text(product_page(i, p))
    (ROOT / 'products.html').write_text(products_index())
    (ROOT / 'about.html').write_text(about_page())
    patch_existing('index.html', 'home'); patch_existing('career.html', 'career')
    v = stamp_assets()
    print('built', len(P), 'product pages + products.html; patched index.html and career.html; asset version', v)
