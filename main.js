/* ===================================================================
   SWEET AROM PERFUMERIA — Hoja de estilos principal
   Paleta: negro profundo, blanco marfil, dorado, morado elegante
=================================================================== */

:root{
  --c-black: #0b0a0d;
  --c-black-soft: #141218;
  --c-ivory: #faf8f5;
  --c-white: #ffffff;
  --c-gold: #c9a86a;
  --c-gold-light: #e6d3a3;
  --c-purple: #4a2560;
  --c-purple-deep: #2c1338;
  --c-purple-soft: #8a5ba3;
  --c-text: #201c24;
  --c-text-muted: #6b6470;

  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'Jost', sans-serif;

  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 28px;

  --shadow-soft: 0 10px 40px rgba(44, 19, 56, 0.10);
  --shadow-strong: 0 20px 60px rgba(44, 19, 56, 0.20);

  --header-h: 100px;
  --transition: 0.4s cubic-bezier(.22,.61,.36,1);
}

[data-theme="dark"]{
  --c-ivory: #100e13;
  --c-white: #17141c;
  --c-text: #f3eef7;
  --c-text-muted: #b2a9bb;
  --shadow-soft: 0 10px 40px rgba(0,0,0,0.45);
  --shadow-strong: 0 20px 60px rgba(0,0,0,0.6);
}

*{ box-sizing: border-box; }

html{ scroll-behavior: smooth; }

body{
  font-family: var(--font-body);
  color: var(--c-text);
  background: var(--c-ivory);
  overflow-x: hidden;
  transition: background var(--transition), color var(--transition);
}

h1,h2,h3,h4,.font-display{
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.01em;
}

.eyebrow{
  font-family: var(--font-body);
  text-transform: uppercase;
  letter-spacing: 0.28em;
  font-size: 0.72rem;
  color: var(--c-gold);
  font-weight: 500;
}

a{ text-decoration: none; color: inherit; }

.text-gold{ color: var(--c-gold) !important; }
.text-purple{ color: var(--c-purple) !important; }
.bg-purple{ background: var(--c-purple) !important; }

.container-xl{ max-width: 1320px; margin-inline:auto; padding-inline: 24px; }

/* ============ BUTTONS ============ */
.btn-gold, .btn-outline-gold, .btn-whatsapp{
  font-family: var(--font-body);
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.76rem;
  font-weight: 500;
  padding: 15px 34px;
  border-radius: 999px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all var(--transition);
  cursor: pointer;
}
.btn-gold{
  background: linear-gradient(135deg, var(--c-gold-light), var(--c-gold));
  color: var(--c-black);
}
.btn-gold:hover{ transform: translateY(-3px); box-shadow: var(--shadow-strong); color: var(--c-black); }

.btn-outline-gold{
  border-color: var(--c-gold);
  color: var(--c-ivory);
  background: transparent;
}
.btn-outline-gold:hover{ background: var(--c-gold); color: var(--c-black); transform: translateY(-3px); }

.btn-whatsapp{
  background: #25D366;
  color: #fff;
}
.btn-whatsapp:hover{ background:#1ebc59; color:#fff; transform: translateY(-3px); box-shadow: var(--shadow-strong);}

.btn-sm-pill{
  font-size: 0.68rem;
  padding: 9px 18px;
  letter-spacing: 0.12em;
}

/* ============ TOP BANNER ============ */
.top-banner{
  background: var(--c-purple-deep);
  color: var(--c-gold-light);
  font-size: 0.76rem;
  letter-spacing: 0.05em;
  padding: 8px 0;
}
.top-banner .swiper-slide{
  text-align: center;
  display:flex; align-items:center; justify-content:center; gap:8px;
}

/* ============ HEADER ============ */
header.site-header{
  position: fixed;
  top: 0; left:0; right:0;
  z-index: 1000;
  background: rgba(11,10,13,0.72);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  border-bottom: 1px solid rgba(201,168,106,0.15);
  transition: all var(--transition);
}
header.site-header.scrolled{
  background: rgba(11,10,13,0.92);
  box-shadow: 0 8px 30px rgba(0,0,0,0.3);
}
.navbar-inner{
  display:flex; align-items:center; justify-content:space-between;
  height: 88px;
}
.brand-logo{
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: var(--c-ivory);
  display:flex; flex-direction:column; line-height:1;
}
.brand-logo b{ color: var(--c-gold); font-weight:600; letter-spacing:0.03em;}
.brand-logo span{ font-size:0.6rem; letter-spacing:0.4em; text-transform:uppercase; color: var(--c-purple-soft); margin-top:4px;}

.main-nav{ display:flex; gap: 2.2rem; }
.main-nav a{
  color: var(--c-ivory);
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  position:relative;
  padding: 6px 0;
}
.main-nav a::after{
  content:'';
  position:absolute; left:0; bottom:0; width:0; height:1px;
  background: var(--c-gold);
  transition: width var(--transition);
}
.main-nav a:hover::after, .main-nav a.active::after{ width:100%; }
.main-nav a.active{ color: var(--c-gold); }

.header-icons{ display:flex; align-items:center; gap: 1.3rem; color: var(--c-ivory); }
.header-icons button{
  background:none; border:none; color: var(--c-ivory); font-size: 1.05rem; cursor:pointer;
  transition: color var(--transition), transform var(--transition);
  position: relative;
}
.header-icons button:hover{ color: var(--c-gold); transform: translateY(-2px); }
.cart-count{
  position:absolute; top:-8px; right:-10px;
  background: var(--c-gold); color:var(--c-black);
  font-size: 0.6rem; font-weight:700;
  width:16px; height:16px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
}
.burger{ display:none; }

/* ============ HERO ============ */
.hero{
  position: relative;
  min-height: 100vh;
  display:flex; align-items:center;
  background: radial-gradient(circle at 20% 20%, #3a1c4a 0%, transparent 45%),
              radial-gradient(circle at 80% 80%, #2c1338 0%, transparent 50%),
              linear-gradient(160deg, #0b0a0d 0%, #1c1220 60%, #2c1338 100%);
  overflow: hidden;
}
.hero::before{
  content:'';
  position:absolute; inset:0;
  background-image:
    radial-gradient(1px 1px at 20% 30%, rgba(201,168,106,0.5) 0, transparent 100%),
    radial-gradient(1px 1px at 70% 60%, rgba(201,168,106,0.4) 0, transparent 100%),
    radial-gradient(1.5px 1.5px at 40% 80%, rgba(201,168,106,0.5) 0, transparent 100%),
    radial-gradient(1px 1px at 90% 20%, rgba(201,168,106,0.4) 0, transparent 100%);
  opacity:0.8;
}
.hero-bottle-glow{
  position:absolute;
  right: 6%;
  top: 50%;
  transform: translateY(-50%);
  width: min(38vw, 480px);
  opacity: 0.95;
  filter: drop-shadow(0 30px 60px rgba(201,168,106,0.25));
}
.hero-content{ position:relative; z-index:2; padding-top: var(--header-h); }
.hero .eyebrow{ color: var(--c-gold-light); }
.hero h1{
  font-size: clamp(2.6rem, 6vw, 5.2rem);
  color: var(--c-ivory);
  line-height: 1.05;
  margin: 18px 0 22px;
}
.hero h1 em{ font-style: italic; color: var(--c-gold); }
.hero p.lead{
  color: #cfc4d6;
  font-size: 1.15rem;
  max-width: 480px;
  margin-bottom: 40px;
  font-weight: 300;
}
.hero-actions{ display:flex; gap:18px; flex-wrap:wrap; }
.scroll-cue{
  position:absolute; bottom: 34px; left:50%; transform:translateX(-50%);
  color: var(--c-gold-light); font-size:0.7rem; letter-spacing:0.2em; text-transform:uppercase;
  display:flex; flex-direction:column; align-items:center; gap:8px; z-index: 2;
}
.scroll-cue .line{ width:1px; height:36px; background: linear-gradient(var(--c-gold), transparent); animation: scrollLine 2s infinite; }
@keyframes scrollLine{ 0%{transform:scaleY(0); transform-origin:top;} 50%{transform:scaleY(1); transform-origin:top;} 51%{transform-origin:bottom;} 100%{transform:scaleY(0); transform-origin:bottom;} }

/* ============ SECTION GENERICS ============ */
section{ padding: 110px 0; position:relative; }
.section-head{ max-width: 640px; margin-bottom: 56px; }
.section-head.center{ margin-inline:auto; text-align:center; }
.section-head h2{ font-size: clamp(2rem, 3.4vw, 3rem); margin-top:10px; color: var(--c-text); }
.section-head p{ color: var(--c-text-muted); font-size:1.02rem; margin-top:14px; }

.section-dark{ background: var(--c-black); color: var(--c-ivory); }
.section-dark .section-head h2{ color: var(--c-ivory); }
.section-dark .section-head p{ color: #b6acbf; }

/* ============ CATEGORY CARDS ============ */
.cat-card{
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  height: 420px;
  display:flex; align-items:flex-end;
  cursor:pointer;
  isolation:isolate;
}
.cat-card .cat-bg{
  position:absolute; inset:0;
  transition: transform 1.1s cubic-bezier(.22,.61,.36,1);
  z-index:-2;
}
.cat-card .cat-overlay{
  position:absolute; inset:0;
  background: linear-gradient(180deg, rgba(11,10,13,0.05) 0%, rgba(11,10,13,0.85) 100%);
  z-index:-1;
}
.cat-card:hover .cat-bg{ transform: scale(1.12) rotate(-1deg); }
.cat-card-body{ padding: 32px; color:#fff; width:100%; }
.cat-card-body .eyebrow{ color: var(--c-gold-light); }
.cat-card-body h3{ font-size:1.9rem; margin: 6px 0 10px; }
.cat-card-body .cat-link{
  display:inline-flex; align-items:center; gap:8px;
  font-size: 0.76rem; text-transform:uppercase; letter-spacing:0.14em;
  color: var(--c-gold);
  border-bottom: 1px solid transparent;
  transition: gap var(--transition);
}
.cat-card:hover .cat-link{ gap:14px; }

/* ============ PRODUCT CARD ============ */
.product-card{
  background: var(--c-white);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
  height:100%;
  display:flex; flex-direction:column;
  transition: transform var(--transition), box-shadow var(--transition);
  border: 1px solid rgba(201,168,106,0.12);
}
.product-card:hover{ transform: translateY(-8px); box-shadow: var(--shadow-strong); }
.product-media{
  position:relative;
  aspect-ratio: 4/5;
  background: linear-gradient(150deg, #f3edf6, #ece2f0);
  display:flex; align-items:center; justify-content:center;
  overflow:hidden;
}
[data-theme="dark"] .product-media{ background: linear-gradient(150deg, #201a26, #171220); }
.product-media svg{ width: 46%; height:auto; transition: transform var(--transition); filter: drop-shadow(0 16px 20px rgba(44,19,56,0.18)); }
.product-card:hover .product-media svg{ transform: translateY(-6px) scale(1.05); }
.product-badges{ position:absolute; top:14px; left:14px; display:flex; flex-direction:column; gap:6px; }
.badge-pill{
  font-size:0.62rem; text-transform:uppercase; letter-spacing:0.1em; font-weight:600;
  padding: 5px 11px; border-radius:999px; color:#fff;
}
.badge-new{ background: var(--c-purple); }
.badge-best{ background: var(--c-gold); color: var(--c-black); }
.product-quickview{
  position:absolute; bottom:14px; right:14px;
  width:40px; height:40px; border-radius:50%;
  background: var(--c-white); color: var(--c-purple);
  display:flex; align-items:center; justify-content:center;
  opacity:0; transform: translateY(8px);
  transition: all var(--transition);
  box-shadow: var(--shadow-soft);
}
.product-card:hover .product-quickview{ opacity:1; transform:none; }

.product-info{ padding: 20px 22px 24px; display:flex; flex-direction:column; gap:6px; flex:1; }
.product-info .brand{ font-size:0.7rem; text-transform:uppercase; letter-spacing:0.14em; color: var(--c-gold); }
.product-info h4{ font-family: var(--font-display); font-size:1.24rem; margin:0; }
.product-info .familia{ font-size:0.82rem; color: var(--c-text-muted); font-style:italic; }
.product-info .price{ font-family: var(--font-display); font-size:1.3rem; color: var(--c-purple); margin-top:8px; }
[data-theme="dark"] .product-info .price{ color: var(--c-gold-light); }
.product-actions{ margin-top:14px; display:flex; gap:10px; }
.product-actions .btn-gold, .product-actions .btn-outline-gold{ flex:1; justify-content:center; padding: 11px 12px; font-size:0.66rem;}
.product-actions .btn-outline-gold{ border-color: var(--c-purple); color: var(--c-purple); }
[data-theme="dark"] .product-actions .btn-outline-gold{ border-color: var(--c-gold); color: var(--c-gold-light); }
.product-actions .btn-outline-gold:hover{ background: var(--c-purple); color:#fff; }

/* ============ STATS ============ */
.stat-box{ text-align:center; }
.stat-num{ font-family: var(--font-display); font-size: clamp(2.4rem,4vw,3.6rem); color: var(--c-gold); }
.stat-label{ text-transform:uppercase; letter-spacing:0.14em; font-size:0.72rem; color:#cfc4d6; margin-top:8px; }

/* ============ TESTIMONIALS ============ */
.testi-card{
  background: var(--c-white);
  border-radius: var(--radius-md);
  padding: 34px;
  box-shadow: var(--shadow-soft);
  height:100%;
}
.testi-stars{ color: var(--c-gold); letter-spacing:3px; margin-bottom:14px; }
.testi-avatar{ width:46px; height:46px; border-radius:50%; background: linear-gradient(135deg, var(--c-purple), var(--c-gold)); display:flex; align-items:center; justify-content:center; color:#fff; font-family:var(--font-display); font-weight:600; }

/* ============ BRANDS MARQUEE ============ */
.brands-track{ display:flex; align-items:center; gap: 70px; }
.brands-track span{
  font-family: var(--font-display); font-size: 1.5rem; white-space:nowrap;
  color: var(--c-text-muted); opacity:0.7; letter-spacing:0.04em;
}

/* ============ FAQ ============ */
.accordion-item{ background:transparent; border:none; border-bottom: 1px solid rgba(74,37,96,0.15); }
.accordion-button{
  font-family: var(--font-display); font-size:1.15rem; background:transparent !important; color: var(--c-text);
  box-shadow:none !important; padding: 22px 0;
}
.accordion-button:not(.collapsed){ color: var(--c-purple); }
.accordion-button::after{ filter: hue-rotate(220deg); }
.accordion-body{ color: var(--c-text-muted); padding: 0 0 24px; }

/* ============ FOOTER ============ */
footer.site-footer{
  background: var(--c-black);
  color: #cfc4d6;
  padding-top: 80px;
}
footer .footer-logo{ font-family: var(--font-display); font-size:1.6rem; color:#fff; }
footer .footer-logo b{ color: var(--c-gold); }
footer h6{ text-transform:uppercase; letter-spacing:0.14em; font-size:0.76rem; color: var(--c-gold-light); margin-bottom: 20px;}
footer ul{ list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:12px; }
footer a:hover{ color: var(--c-gold); }
.footer-social{ display:flex; gap:14px; margin-top:18px;}
.footer-social a{
  width:38px; height:38px; border-radius:50%; border:1px solid rgba(201,168,106,0.35);
  display:flex; align-items:center; justify-content:center; transition: all var(--transition);
}
.footer-social a:hover{ background: var(--c-gold); color:#000; transform: translateY(-3px);}
.footer-bottom{ border-top:1px solid rgba(255,255,255,0.08); margin-top:60px; padding: 22px 0; font-size:0.78rem; text-align:center; color:#8b8394; }

/* ============ FLOATING BUTTONS ============ */
.floating-btns{ position:fixed; right: 26px; bottom: 26px; z-index: 900; display:flex; flex-direction:column; gap:14px; align-items:flex-end;}
.fab{
  width:56px; height:56px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  color:#fff; font-size:1.4rem; box-shadow: var(--shadow-strong);
  transition: transform var(--transition);
}
.fab:hover{ transform: translateY(-4px) scale(1.05); }
.fab-whats{ background:#25D366; }
.fab-top{ background: var(--c-purple); opacity:0; pointer-events:none; transform: translateY(10px); width:44px; height:44px; font-size:1rem;}
.fab-top.show{ opacity:1; pointer-events:auto; transform:none; }

/* ============ THEME TOGGLE ============ */
.theme-toggle{ width:38px; height:38px; border-radius:50%; border:1px solid rgba(201,168,106,0.4); display:flex; align-items:center; justify-content:center; }

/* ============ SEARCH OVERLAY ============ */
.search-overlay{
  position:fixed; inset:0; z-index:1100; background: rgba(11,10,13,0.96);
  display:flex; align-items:flex-start; justify-content:center;
  opacity:0; pointer-events:none; transition: opacity var(--transition);
  padding-top: 14vh;
}
.search-overlay.open{ opacity:1; pointer-events:auto; }
.search-overlay input{
  width: min(700px, 88vw);
  background:transparent; border:none; border-bottom:1px solid var(--c-gold);
  font-family: var(--font-display); font-size:2rem; color:#fff; padding: 14px 6px; outline:none;
}
.search-overlay input::placeholder{ color:#77708a; }
.search-close{ position:absolute; top:36px; right:36px; color:#fff; font-size:1.6rem; cursor:pointer; }
.search-results{ width:min(700px,88vw); margin-top:26px; max-height:50vh; overflow:auto; }
.search-results a{ display:flex; justify-content:space-between; padding:12px 6px; color:#e8e2ee; border-bottom:1px solid rgba(255,255,255,0.06); }
.search-results a:hover{ color: var(--c-gold); }

/* ============ PAGE HERO (interior pages) ============ */
.page-hero{
  background: linear-gradient(160deg, #0b0a0d 0%, #2c1338 100%);
  padding: calc(var(--header-h) + 70px) 0 70px;
  color:#fff;
  position:relative;
  overflow:hidden;
}
.page-hero h1{ font-size: clamp(2.2rem,4vw,3.4rem); color:#fff; }
.breadcrumb-custom{ font-size:0.8rem; color:#cfc4d6; letter-spacing:0.06em; }
.breadcrumb-custom a:hover{ color: var(--c-gold); }

/* ============ FILTER SIDEBAR / TOOLBAR ============ */
.filter-card{ background: var(--c-white); border-radius: var(--radius-md); padding: 26px; box-shadow: var(--shadow-soft); }
.filter-card h6{ text-transform:uppercase; letter-spacing:0.12em; font-size:0.75rem; color: var(--c-purple); margin: 18px 0 10px; }
.filter-card h6:first-child{ margin-top:0; }
[data-theme="dark"] .filter-card h6{ color: var(--c-gold-light); }
.form-check-label{ font-size:0.9rem; color: var(--c-text-muted); }
.toolbar{ display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-bottom: 30px; }
.results-count{ color: var(--c-text-muted); font-size:0.9rem; }
.form-select-elegant{
  border-radius: 999px; border:1px solid rgba(74,37,96,0.2); padding: 10px 20px; font-size:0.85rem;
}

/* ============ PRODUCT DETAIL ============ */
.pd-gallery-main{
  aspect-ratio: 1/1; border-radius: var(--radius-lg);
  background: linear-gradient(150deg, #f3edf6, #ece2f0);
  display:flex; align-items:center; justify-content:center; box-shadow: var(--shadow-soft);
}
[data-theme="dark"] .pd-gallery-main{ background: linear-gradient(150deg, #201a26, #171220); }
.pd-gallery-main svg{ width:56%; filter: drop-shadow(0 30px 30px rgba(44,19,56,0.2)); }
.pd-thumbs{ display:flex; gap:12px; margin-top:16px; }
.pd-thumb{ width:70px; height:70px; border-radius:12px; background: linear-gradient(150deg,#f3edf6,#ece2f0); display:flex; align-items:center; justify-content:center; cursor:pointer; border:2px solid transparent;}
.pd-thumb.active{ border-color: var(--c-gold); }
.pd-thumb svg{ width:60%; }
.pd-notes{ display:flex; flex-direction:column; gap:16px; margin-top:10px; }
.pd-note-row .label{ font-size:0.72rem; text-transform:uppercase; letter-spacing:0.1em; color: var(--c-gold); margin-bottom:4px; }
.pd-meta-grid{ display:grid; grid-template-columns: repeat(2,1fr); gap:18px; margin-top:26px; }
.pd-meta-item{ background: var(--c-white); border-radius: var(--radius-sm); padding: 16px 18px; box-shadow: var(--shadow-soft); }
.pd-meta-item .k{ font-size:0.68rem; text-transform:uppercase; letter-spacing:0.1em; color: var(--c-text-muted); }
.pd-meta-item .v{ font-family: var(--font-display); font-size:1.1rem; margin-top:2px; }
.pd-price{ font-family: var(--font-display); font-size:2.2rem; color: var(--c-purple); }
[data-theme="dark"] .pd-price{ color: var(--c-gold-light); }
.pd-tabs .nav-link{ color: var(--c-text-muted); border:none; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.08em; padding: 12px 0; margin-right: 30px; border-bottom:2px solid transparent; }
.pd-tabs .nav-link.active{ background:transparent; color: var(--c-purple); border-color: var(--c-gold); }
[data-theme="dark"] .pd-tabs .nav-link.active{ color: var(--c-gold-light); }

/* ============ CONTACT ============ */
.contact-form .form-control, .contact-form .form-select{
  background: var(--c-white); border: 1px solid rgba(74,37,96,0.18);
  border-radius: var(--radius-sm); padding: 14px 18px; font-size:0.92rem;
}
.contact-form .form-control:focus, .contact-form .form-select:focus{
  border-color: var(--c-gold); box-shadow: 0 0 0 3px rgba(201,168,106,0.18);
}
.contact-info-item{ display:flex; gap:16px; align-items:flex-start; margin-bottom:26px; }
.contact-info-item .ic{ width:46px; height:46px; border-radius:50%; background: var(--c-purple); color:#fff; display:flex; align-items:center; justify-content:center; flex-shrink:0; }

/* ============ ABOUT ============ */
.value-card{ background: var(--c-white); border-radius: var(--radius-md); padding: 30px; box-shadow: var(--shadow-soft); height:100%; }
.value-card .ic{ width:52px; height:52px; border-radius:14px; background: linear-gradient(135deg, var(--c-purple), var(--c-purple-deep)); color: var(--c-gold-light); display:flex; align-items:center; justify-content:center; font-size:1.3rem; margin-bottom:18px;}

/* ============ MISC ============ */
.divider-gold{ width:70px; height:2px; background: linear-gradient(90deg, var(--c-gold), transparent); }
.back-link{ display:inline-flex; align-items:center; gap:8px; font-size:0.8rem; text-transform:uppercase; letter-spacing:0.1em; color: var(--c-purple); }
[data-theme="dark"] .back-link{ color: var(--c-gold-light); }

/* ============ RESPONSIVE ============ */
@media (max-width: 991px){
  .main-nav{
    position:fixed; top: 88px; left:0; right:0; bottom:0;
    background: rgba(11,10,13,0.98);
    flex-direction:column; padding: 40px 32px; gap: 1.6rem;
    transform: translateX(100%); transition: transform var(--transition);
  }
  .main-nav.open{ transform: translateX(0); }
  .main-nav a{ font-size:1rem; }
  .burger{ display:flex; background:none; border:none; color:#fff; font-size:1.4rem; }
  .hero-bottle-glow{ opacity:0.35; width: 60vw; }
  section{ padding: 80px 0; }
  .pd-meta-grid{ grid-template-columns: 1fr 1fr; }
}
@media (max-width: 575px){
  .hero h1{ font-size: 2.4rem; }
  .hero-actions{ flex-direction:column; }
  .hero-actions a{ width:100%; justify-content:center; }
}

@media (prefers-reduced-motion: reduce){
  *{ animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
