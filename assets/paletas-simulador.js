/**
 * Simulador compartilhado de paletas — Stephanie Piva de Carvalho (CRECI-SP 338552)
 * Prioriza as 3 variações da Paleta Exclusiva (Forest + Verde Musgo + Carvão +
 * detalhes Borgonha + toque Ouro sobre fundos NEUTROS que não são branco nem creme).
 */
(function () {
  "use strict";

  var STORE_KEY = "sp_paleta_sim_v2";

  window.STEPHANIE_PALETAS = [
    {
      id: "sp-pedra-neutra",
      nome: "Exclusiva — Pedra Neutra (Padrão)",
      nomeCurto: "Pedra Neutra",
      desc: "Forest + Musgo + Carvão com detalhes Borgonha e toque Ouro sobre fundo pedra neutro (sem branco nem creme).",
      swatches: ["#E1E0DC", "#26342B", "#4E0F23", "#C0A870"],
      cores: [
        { nome: "Pedra Neutra (fundo)", hex: "#E1E0DC" },
        { nome: "Superfície Card", hex: "#ECEBE7" },
        { nome: "Forest", hex: "#26342B" },
        { nome: "Verde Musgo", hex: "#4D5D44" },
        { nome: "Borgonha (detalhes)", hex: "#4E0F23" },
        { nome: "Ouro Suave", hex: "#C0A870" },
        { nome: "Carvão (texto)", hex: "#222422" },
      ],
      vars: {
        "--bg": "#E1E0DC",
        "--surface": "#ECEBE7",
        "--petrol": "#26342B",
        "--petrol-dk": "#1A241E",
        "--musgo": "#4D5D44",
        "--terra": "#4E0F23",
        "--soft-accent": "#C0A870",
        "--ink": "#222422",
        "--muted": "#525550",
        "--border": "#C5C4BC",
        "--soft-bg": "#D8D7D1",
        "--on-primary": "#F2F1ED",
        "--on-primary-muted": "#D2D3CE",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        /* compatibilidade Opções 1 e 2 */
        "--navy": "#26342B",
        "--gold": "#C0A870",
        "--gold-lt": "#D5C192",
        "--gold-dk": "#4E0F23",
        "--cream": "#E1E0DC",
        "--cream-dk": "#D8D7D1",
        "--text": "#222422",
        "--olive": "#26342B",
        "--olive-dk": "#1A241E",
        "--linen": "#E1E0DC",
        "--linen-dk": "#D8D7D1",
        "--brass": "#C0A870",
      },
      logo: { primary: "#26342B", accent: "#C0A870" },
    },
    {
      id: "sp-cinza-arq",
      nome: "Exclusiva — Cinza Arquitetônico",
      nomeCurto: "Cinza Arq.",
      desc: "Tom mineral levemente frio que descansa a visão, destacando o Forest, o Borgonha e as fotos dos imóveis.",
      swatches: ["#DFE3E2", "#26342B", "#390517", "#C6AF7A"],
      cores: [
        { nome: "Cinza Arquitetônico (fundo)", hex: "#DFE3E2" },
        { nome: "Superfície Card", hex: "#EAECEB" },
        { nome: "Forest", hex: "#26342B" },
        { nome: "Verde Musgo", hex: "#4D5D44" },
        { nome: "Borgonha", hex: "#390517" },
        { nome: "Ouro Champagne", hex: "#C6AF7A" },
      ],
      vars: {
        "--bg": "#DFE3E2",
        "--surface": "#EAECEB",
        "--petrol": "#26342B",
        "--petrol-dk": "#18221C",
        "--musgo": "#4D5D44",
        "--terra": "#390517",
        "--soft-accent": "#C6AF7A",
        "--ink": "#222422",
        "--muted": "#4E5553",
        "--border": "#BFC7C4",
        "--soft-bg": "#D2D8D6",
        "--on-primary": "#F0F2F1",
        "--on-primary-muted": "#CDD3D1",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#26342B",
        "--gold": "#C6AF7A",
        "--gold-lt": "#D9C79B",
        "--gold-dk": "#390517",
        "--cream": "#DFE3E2",
        "--cream-dk": "#D2D8D6",
        "--text": "#222422",
        "--olive": "#26342B",
        "--olive-dk": "#18221C",
        "--linen": "#DFE3E2",
        "--linen-dk": "#D2D8D6",
        "--brass": "#C6AF7A",
      },
      logo: { primary: "#26342B", accent: "#C6AF7A" },
    },
    {
      id: "sp-mineral",
      nome: "Exclusiva — Mineral Fechado",
      nomeCurto: "Mineral",
      desc: "Fundo neutro um passo mais fechado, com cabeçalho Carvão, acento Verde Musgo, Borgonha e Ouro.",
      swatches: ["#D6D7D2", "#222422", "#521024", "#C6AF7A"],
      cores: [
        { nome: "Mineral (fundo)", hex: "#D6D7D2" },
        { nome: "Superfície Card", hex: "#E3E4DF" },
        { nome: "Carvão", hex: "#222422" },
        { nome: "Verde Musgo", hex: "#4D5D44" },
        { nome: "Borgonha", hex: "#521024" },
        { nome: "Ouro Champagne", hex: "#C6AF7A" },
      ],
      vars: {
        "--bg": "#D6D7D2",
        "--surface": "#E3E4DF",
        "--petrol": "#222422",
        "--petrol-dk": "#151715",
        "--musgo": "#4D5D44",
        "--terra": "#521024",
        "--soft-accent": "#C6AF7A",
        "--ink": "#1B1D1B",
        "--muted": "#494D47",
        "--border": "#B5B8B0",
        "--soft-bg": "#C9CBC4",
        "--on-primary": "#ECECE8",
        "--on-primary-muted": "#C9CBC4",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#222422",
        "--gold": "#C6AF7A",
        "--gold-lt": "#D9C79B",
        "--gold-dk": "#521024",
        "--cream": "#D6D7D2",
        "--cream-dk": "#C9CBC4",
        "--text": "#1B1D1B",
        "--olive": "#4D5D44",
        "--olive-dk": "#222422",
        "--linen": "#D6D7D2",
        "--linen-dk": "#C9CBC4",
        "--brass": "#C6AF7A",
      },
      logo: { primary: "#222422", accent: "#C6AF7A" },
    },
    {
      id: "forest-sand",
      nome: "Referência — Forest, Sand & Merlot",
      nomeCurto: "Forest & Sand",
      desc: "Paleta de referência original com tom areia.",
      swatches: ["#26342B", "#E5D9C6", "#3F0B0D", "#A58A7B"],
      cores: [
        { nome: "Forest", hex: "#26342B" },
        { nome: "Sand", hex: "#E5D9C6" },
        { nome: "Merlot", hex: "#3F0B0D" },
        { nome: "Mink", hex: "#A58A7B" },
      ],
      vars: {
        "--bg": "#DED5C5",
        "--surface": "#EAE2D4",
        "--petrol": "#26342B",
        "--petrol-dk": "#19241D",
        "--musgo": "#4D5D44",
        "--terra": "#3F0B0D",
        "--soft-accent": "#A58A7B",
        "--ink": "#050605",
        "--muted": "#534D45",
        "--border": "#C9BDA9",
        "--soft-bg": "#D5CABA",
        "--on-primary": "#F2EDE3",
        "--on-primary-muted": "#D8CEBE",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#26342B",
        "--gold": "#A58A7B",
        "--gold-lt": "#E5D9C6",
        "--gold-dk": "#3F0B0D",
        "--cream": "#DED5C5",
        "--cream-dk": "#D5CABA",
        "--text": "#050605",
        "--olive": "#26342B",
        "--olive-dk": "#19241D",
        "--linen": "#DED5C5",
        "--linen-dk": "#D5CABA",
        "--brass": "#A58A7B",
      },
      logo: { primary: "#26342B", accent: "#A58A7B" },
    },
    {
      id: "musgo-ouro",
      nome: "Referência — Musgo, Carvão & Ouro",
      nomeCurto: "Musgo & Ouro",
      desc: "Paleta de referência original em musgo fechado e champanhe.",
      swatches: ["#4D5D44", "#222422", "#C6AF7A", "#D8DBD4"],
      cores: [
        { nome: "Verde Musgo", hex: "#4D5D44" },
        { nome: "Carvão", hex: "#222422" },
        { nome: "Ouro Champagne", hex: "#C6AF7A" },
        { nome: "Cinza Musgo", hex: "#D8DBD4" },
      ],
      vars: {
        "--bg": "#D8DBD4",
        "--surface": "#E5E7E2",
        "--petrol": "#4D5D44",
        "--petrol-dk": "#222422",
        "--musgo": "#4D5D44",
        "--terra": "#4E0F23",
        "--soft-accent": "#C6AF7A",
        "--ink": "#222422",
        "--muted": "#4F564A",
        "--border": "#BDC2B7",
        "--soft-bg": "#CBD0C6",
        "--on-primary": "#F2F3F0",
        "--on-primary-muted": "#D8DBD4",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#222422",
        "--gold": "#4D5D44",
        "--gold-lt": "#C6AF7A",
        "--gold-dk": "#3A4733",
        "--cream": "#D8DBD4",
        "--cream-dk": "#CBD0C6",
        "--text": "#222422",
        "--olive": "#4D5D44",
        "--olive-dk": "#222422",
        "--linen": "#D8DBD4",
        "--linen-dk": "#CBD0C6",
        "--brass": "#C6AF7A",
      },
      logo: { primary: "#4D5D44", accent: "#C6AF7A" },
    },
    {
      id: "modern-luxury",
      nome: "Referência — Modern Luxury",
      nomeCurto: "Modern Luxury",
      desc: "Esmeralda escuro, ouro quente e borgonha sobre cinza suave.",
      swatches: ["#16302B", "#A38560", "#390517", "#E0E0E0"],
      cores: [
        { nome: "Esmeralda", hex: "#16302B" },
        { nome: "Ouro Quente", hex: "#A38560" },
        { nome: "Borgonha", hex: "#390517" },
        { nome: "Cinza Suave", hex: "#E0E0E0" },
      ],
      vars: {
        "--bg": "#DADBD9",
        "--surface": "#E6E7E5",
        "--petrol": "#16302B",
        "--petrol-dk": "#0E211D",
        "--musgo": "#4D5D44",
        "--terra": "#390517",
        "--soft-accent": "#A38560",
        "--ink": "#161B19",
        "--muted": "#4F5552",
        "--border": "#C1C4C1",
        "--soft-bg": "#CECFCD",
        "--on-primary": "#F2F2EF",
        "--on-primary-muted": "#D8CBB8",
        "--wa": "#15803D",
        "--wa-h": "#166534",
        "--navy": "#16302B",
        "--gold": "#A38560",
        "--gold-lt": "#C9AF8C",
        "--gold-dk": "#390517",
        "--cream": "#DADBD9",
        "--cream-dk": "#CECFCD",
        "--text": "#161B19",
        "--olive": "#16302B",
        "--olive-dk": "#0E211D",
        "--linen": "#DADBD9",
        "--linen-dk": "#CECFCD",
        "--brass": "#A38560",
      },
      logo: { primary: "#16302B", accent: "#A38560" },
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
      ".sp-pal-bar{background:#181B18;color:#ECEBE7;border-bottom:1px solid rgba(192,168,112,.25);padding:7px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
      ".sp-pal-inner{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:none;}" +
      ".sp-pal-inner::-webkit-scrollbar{display:none;}" +
      ".sp-pal-label{flex:0 0 auto;font-size:11px;font-weight:700;color:#C9CBC4;white-space:nowrap;padding-right:4px;}" +
      ".sp-pal-btn{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#ECEBE7;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s;}" +
      ".sp-pal-btn:hover{background:rgba(255,255,255,.14);}" +
      ".sp-pal-btn.active{background:#ECEBE7;color:#181B18;border-color:#ECEBE7;}" +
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
    bar.setAttribute("aria-label", "Testar tons de fundo neutro");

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
      '<span class="sp-pal-label">Tons neutros:</span>' +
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

    var paleta = acharPaleta(escolhida || defaultId || "sp-pedra-neutra");
    injetarBarra(logoContainerId, logoSize);
    aplicarPaleta(paleta, logoContainerId, logoSize);
    return paleta;
  };
})();
