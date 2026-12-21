/**
 * Simulador compartilhado de paletas — Stephanie Piva Imóveis
 * Inclui as 5 paletas de referência enviadas + paleta original Petróleo da Opção 3.
 */
(function () {
  "use strict";

  var STORE_KEY = "sp_paleta_sim_v1";

  window.STEPHANIE_PALETAS = [
    {
      id: "forest-sand",
      nome: "Forest, Sand & Merlot",
      nomeCurto: "Forest & Sand",
      desc: "Verde-floresta profundo, areia quente e detalhe merlot sofisticado.",
      swatches: ["#26342B", "#E5D9C6", "#3F0B0D", "#FEF9EE"],
      cores: [
        { nome: "Forest", hex: "#26342B" },
        { nome: "Sand", hex: "#E5D9C6" },
        { nome: "Merlot", hex: "#3F0B0D" },
        { nome: "Mink", hex: "#A58A7B" },
        { nome: "Calm", hex: "#FEF9EE" },
        { nome: "Noir", hex: "#050605" },
      ],
      vars: {
        "--bg": "#F6F1E7",
        "--surface": "#FEF9EE",
        "--petrol": "#26342B",
        "--petrol-dk": "#19241D",
        "--terra": "#3F0B0D",
        "--soft-accent": "#A58A7B",
        "--ink": "#050605",
        "--muted": "#5C574F",
        "--border": "#E5D9C6",
        "--soft-bg": "#EFE6D8",
        "--on-primary": "#FEF9EE",
        "--on-primary-muted": "#DFD4C2",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        /* compatibilidade Opção 1 e 2 */
        "--navy": "#26342B",
        "--gold": "#A58A7B",
        "--gold-lt": "#E5D9C6",
        "--gold-dk": "#3F0B0D",
        "--cream": "#FEF9EE",
        "--cream-dk": "#E5D9C6",
        "--text": "#050605",
        "--olive": "#26342B",
        "--olive-dk": "#19241D",
        "--linen": "#FEF9EE",
        "--linen-dk": "#E5D9C6",
        "--brass": "#A58A7B",
      },
      logo: { primary: "#26342B", accent: "#A58A7B" },
    },
    {
      id: "modern-luxury",
      nome: "Modern Luxury (Esmeralda, Ouro & Borgonha)",
      nomeCurto: "Modern Luxury",
      desc: "Verde-esmeralda escuro, ouro quente e acento borgonha de alto padrão.",
      swatches: ["#16302B", "#A38560", "#390517", "#E0E0E0"],
      cores: [
        { nome: "Esmeralda", hex: "#16302B" },
        { nome: "Ouro Quente", hex: "#A38560" },
        { nome: "Borgonha", hex: "#390517" },
        { nome: "Cinza Suave", hex: "#E0E0E0" },
      ],
      vars: {
        "--bg": "#F4F3F1",
        "--surface": "#FFFFFF",
        "--petrol": "#16302B",
        "--petrol-dk": "#0E211D",
        "--terra": "#390517",
        "--soft-accent": "#A38560",
        "--ink": "#161B19",
        "--muted": "#585E5B",
        "--border": "#E0E0E0",
        "--soft-bg": "#ECEAE5",
        "--on-primary": "#F7F5F0",
        "--on-primary-muted": "#D8CBB8",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#16302B",
        "--gold": "#A38560",
        "--gold-lt": "#C9AF8C",
        "--gold-dk": "#390517",
        "--cream": "#F4F3F1",
        "--cream-dk": "#E0E0E0",
        "--text": "#161B19",
        "--olive": "#16302B",
        "--olive-dk": "#0E211D",
        "--linen": "#F4F3F1",
        "--linen-dk": "#E0E0E0",
        "--brass": "#A38560",
      },
      logo: { primary: "#16302B", accent: "#A38560" },
    },
    {
      id: "smoky-bone",
      nome: "Smoky Black, Olive Drab & Bone",
      nomeCurto: "Smoky & Bone",
      desc: "Minimalista urbano em preto esfumaçado, oliva fechado e off-white quente.",
      swatches: ["#11120D", "#565449", "#D8CFBC", "#FFFBF4"],
      cores: [
        { nome: "Smoky Black", hex: "#11120D" },
        { nome: "Olive Drab", hex: "#565449" },
        { nome: "Bone", hex: "#D8CFBC" },
        { nome: "Floral White", hex: "#FFFBF4" },
      ],
      vars: {
        "--bg": "#F4EFE5",
        "--surface": "#FFFBF4",
        "--petrol": "#11120D",
        "--petrol-dk": "#090A07",
        "--terra": "#565449",
        "--soft-accent": "#8A8372",
        "--ink": "#11120D",
        "--muted": "#565449",
        "--border": "#D8CFBC",
        "--soft-bg": "#ECE4D5",
        "--on-primary": "#FFFBF4",
        "--on-primary-muted": "#D8CFBC",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#11120D",
        "--gold": "#565449",
        "--gold-lt": "#D8CFBC",
        "--gold-dk": "#3B3931",
        "--cream": "#FFFBF4",
        "--cream-dk": "#D8CFBC",
        "--text": "#11120D",
        "--olive": "#11120D",
        "--olive-dk": "#090A07",
        "--linen": "#FFFBF4",
        "--linen-dk": "#D8CFBC",
        "--brass": "#8A8372",
      },
      logo: { primary: "#11120D", accent: "#565449" },
    },
    {
      id: "anthracite-umber",
      nome: "Anthracite, Raw Umber & Gold",
      nomeCurto: "Umber & Gold",
      desc: "Grafite elegante, marrom arquitetônico e toque dourado suave.",
      swatches: ["#2D302F", "#7A5938", "#D7D0C7", "#C59B5F"],
      cores: [
        { nome: "Anthracite", hex: "#2D302F" },
        { nome: "Raw Umber", hex: "#7A5938" },
        { nome: "Timberwolf", hex: "#D7D0C7" },
        { nome: "Gold", hex: "#C59B5F" },
      ],
      vars: {
        "--bg": "#F1EEE9",
        "--surface": "#FFFFFF",
        "--petrol": "#2D302F",
        "--petrol-dk": "#1D201F",
        "--terra": "#7A5938",
        "--soft-accent": "#C59B5F",
        "--ink": "#2D302F",
        "--muted": "#5E5C57",
        "--border": "#D7D0C7",
        "--soft-bg": "#E9E3DA",
        "--on-primary": "#F6F4F0",
        "--on-primary-muted": "#D7D0C7",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#2D302F",
        "--gold": "#7A5938",
        "--gold-lt": "#C59B5F",
        "--gold-dk": "#5E442A",
        "--cream": "#F6F4F0",
        "--cream-dk": "#D7D0C7",
        "--text": "#2D302F",
        "--olive": "#2D302F",
        "--olive-dk": "#1D201F",
        "--linen": "#F6F4F0",
        "--linen-dk": "#D7D0C7",
        "--brass": "#C59B5F",
      },
      logo: { primary: "#2D302F", accent: "#7A5938" },
    },
    {
      id: "musgo-ouro",
      nome: "Verde Musgo, Carvão & Ouro",
      nomeCurto: "Musgo & Ouro",
      desc: "Atmosfera serena e contemporânea em musgo fechado, carvão e champanhe.",
      swatches: ["#4D5D44", "#222422", "#C6AF7A", "#F8F8F7"],
      cores: [
        { nome: "Verde Musgo", hex: "#4D5D44" },
        { nome: "Carvão", hex: "#222422" },
        { nome: "Ouro Champagne", hex: "#C6AF7A" },
        { nome: "Off-White", hex: "#F8F8F7" },
      ],
      vars: {
        "--bg": "#F2F3F0",
        "--surface": "#FFFFFF",
        "--petrol": "#4D5D44",
        "--petrol-dk": "#222422",
        "--terra": "#222422",
        "--soft-accent": "#C6AF7A",
        "--ink": "#222422",
        "--muted": "#596154",
        "--border": "#DCE0D8",
        "--soft-bg": "#E9ECE6",
        "--on-primary": "#F8F8F7",
        "--on-primary-muted": "#DCE0D8",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#222422",
        "--gold": "#4D5D44",
        "--gold-lt": "#C6AF7A",
        "--gold-dk": "#3A4733",
        "--cream": "#F8F8F7",
        "--cream-dk": "#E2E3DF",
        "--text": "#222422",
        "--olive": "#4D5D44",
        "--olive-dk": "#222422",
        "--linen": "#F8F8F7",
        "--linen-dk": "#E2E3DF",
        "--brass": "#C6AF7A",
      },
      logo: { primary: "#4D5D44", accent: "#C6AF7A" },
    },
    {
      id: "petroleo-original",
      nome: "Petróleo & Terracota (Original Opção 3)",
      nomeCurto: "Petróleo",
      desc: "A paleta original clara da Opção 3 com ótimo contraste sob sol no celular.",
      swatches: ["#0D4C63", "#C2664B", "#DCE4E8", "#FFFFFF"],
      cores: [
        { nome: "Azul-petróleo", hex: "#0D4C63" },
        { nome: "Terracota", hex: "#C2664B" },
        { nome: "Cinza-névoa", hex: "#F2F5F7" },
        { nome: "Branco", hex: "#FFFFFF" },
      ],
      vars: {
        "--bg": "#F2F5F7",
        "--surface": "#FFFFFF",
        "--petrol": "#0D4C63",
        "--petrol-dk": "#093849",
        "--terra": "#C2664B",
        "--soft-accent": "#C2664B",
        "--ink": "#14222B",
        "--muted": "#586A75",
        "--border": "#DCE4E8",
        "--soft-bg": "#E6EFF3",
        "--on-primary": "#FFFFFF",
        "--on-primary-muted": "#D5E8EF",
        "--wa": "#16A34A",
        "--wa-h": "#12873D",
        "--navy": "#0D4C63",
        "--gold": "#C2664B",
        "--gold-lt": "#E19A83",
        "--gold-dk": "#9B4E38",
        "--cream": "#F2F5F7",
        "--cream-dk": "#DCE4E8",
        "--text": "#14222B",
        "--olive": "#0D4C63",
        "--olive-dk": "#093849",
        "--linen": "#F2F5F7",
        "--linen-dk": "#DCE4E8",
        "--brass": "#C2664B",
      },
      logo: { primary: "#0D4C63", accent: "#C2664B" },
    },
  ];

  function acharPaleta(id) {
    var lista = window.STEPHANIE_PALETAS;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) return lista[i];
    }
    return lista[0];
  }

  function aplicarPaleta(paleta, logoContainerId, logoSize) {
    var root = document.documentElement.style;
    Object.keys(paleta.vars).forEach(function (k) {
      root.setProperty(k, paleta.vars[k]);
    });

    if (logoContainerId && window.STEPHANIE_LOGO_SVG) {
      var el = document.getElementById(logoContainerId);
      if (el) {
        el.innerHTML = window.STEPHANIE_LOGO_SVG({
          primary: paleta.logo.primary,
          accent: paleta.logo.accent,
          size: logoSize || 36,
          radius: 10,
        });
      }
    }

    var btns = document.querySelectorAll(".sp-pal-btn");
    for (var j = 0; j < btns.length; j++) {
      var ativo = btns[j].getAttribute("data-paleta") === paleta.id;
      btns[j].classList.toggle("active", ativo);
      btns[j].setAttribute("aria-pressed", ativo ? "true" : "false");
    }

    var lbl = document.getElementById("spPalNome");
    if (lbl) lbl.textContent = paleta.nomeCurto;

    try {
      window.dispatchEvent(new CustomEvent("sp-paleta-change", { detail: paleta }));
    } catch (e) {}
  }

  function injetarEstilos() {
    if (document.getElementById("sp-pal-style")) return;
    var css =
      ".sp-pal-bar{background:#11161A;color:#F8FAFC;border-bottom:1px solid rgba(255,255,255,.12);padding:7px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
      ".sp-pal-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:none;}" +
      ".sp-pal-inner::-webkit-scrollbar{display:none;}" +
      ".sp-pal-label{flex:0 0 auto;font-size:11px;font-weight:700;color:#CBD5E1;white-space:nowrap;padding-right:4px;}" +
      ".sp-pal-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#F1F5F9;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s;}" +
      ".sp-pal-btn:hover{background:rgba(255,255,255,.14);}" +
      ".sp-pal-btn.active{background:#FFFFFF;color:#11161A;border-color:#FFFFFF;}" +
      ".sp-pal-dots{display:inline-flex;gap:2px;align-items:center;}" +
      ".sp-pal-dots i{width:10px;height:10px;border-radius:50%;border:1px solid rgba(0,0,0,.22);display:inline-block;}";
    var st = document.createElement("style");
    st.id = "sp-pal-style";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function injetarBarra(logoContainerId, logoSize) {
    if (document.getElementById("spPalBar")) return;
    injetarEstilos();

    var bar = document.createElement("div");
    bar.id = "spPalBar";
    bar.className = "sp-pal-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Simulador de cores");

    var btnsHtml = window.STEPHANIE_PALETAS.map(function (p) {
      var dots = p.swatches
        .slice(0, 3)
        .map(function (hex) {
          return '<i style="background:' + hex + '"></i>';
        })
        .join("");
      return (
        '<button type="button" class="sp-pal-btn" data-paleta="' +
        p.id +
        '" title="' +
        p.nome +
        '">' +
        '<span class="sp-pal-dots">' +
        dots +
        "</span>" +
        "<span>" +
        p.nomeCurto +
        "</span></button>"
      );
    }).join("");

    bar.innerHTML =
      '<div class="sp-pal-inner">' +
      '<span class="sp-pal-label">Simular cores:</span>' +
      btnsHtml +
      "</div>";

    var backBar = document.getElementById("spBackBar");
    if (backBar && backBar.parentNode) {
      backBar.parentNode.insertBefore(bar, backBar.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    bar.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".sp-pal-btn");
      if (!btn) return;
      var id = btn.getAttribute("data-paleta");
      var paleta = acharPaleta(id);
      try {
        localStorage.setItem(STORE_KEY, paleta.id);
      } catch (e) {}
      aplicarPaleta(paleta, logoContainerId, logoSize);
    });
  }

  window.STEPHANIE_INIT_PALETA = function (defaultId, logoContainerId, logoSize) {
    var escolhida = null;
    try {
      var params = new URLSearchParams(window.location.search);
      var qp = params.get("paleta");
      if (qp) escolhida = qp;
    } catch (e) {}

    if (!escolhida) {
      try {
        escolhida = localStorage.getItem(STORE_KEY);
      } catch (e) {}
    }

    var paleta = acharPaleta(escolhida || defaultId || "forest-sand");
    injetarBarra(logoContainerId, logoSize);
    aplicarPaleta(paleta, logoContainerId, logoSize);
    return paleta;
  };
})();
