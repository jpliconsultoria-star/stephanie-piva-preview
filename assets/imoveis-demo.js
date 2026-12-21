/**
 * Base compartilhada de demonstração — Stephanie Piva Imóveis
 * Todos os dados de contato e alguns preços estão marcados como ilustrativos
 * até a confirmação oficial da corretora no questionário.
 */
(function () {
  "use strict";

  window.STEPHANIE_CONFIG = {
    nome: "Stephanie Piva",
    marca: "Stephanie Piva Imóveis",
    creci: "CRECI-SP 000000-F (a confirmar)",
    creciCurto: "CRECI-SP 000000-F",
    cidade: "Araçatuba e região — SP",
    whatsappNumero: "5518999999999",
    whatsappExibicao: "(18) 99999-9999",
    instagram: "@stephaniepivaimoveis",
    email: "contato@stephaniepivaimoveis.com.br",
    dominio: "stephaniepivaimoveis.com.br",
    horario: "Segunda a sábado, das 8h às 19h",
    retrato: "assets/stephanie-portrait.jpg",
    heroBg: "assets/hero-bg.jpg",
  };

  /**
   * Monograma vetorial original "SP" minimalista.
   * Aceita cor principal e cor de destaque para adaptação nas 3 paletas.
   */
  window.STEPHANIE_LOGO_SVG = function (opts) {
    opts = opts || {};
    var primary = opts.primary || "#0D1B2A";
    var accent = opts.accent || "#A07040";
    var size = opts.size || 40;
    var radius = opts.radius !== undefined ? opts.radius : 10;
    var bg = opts.bg || "transparent";
    var strokeW = opts.bg ? 0 : 1.5;

    return (
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      (bg !== "transparent"
        ? '<rect width="64" height="64" rx="' + radius + '" fill="' + bg + '"/>'
        : '<rect x="2" y="2" width="60" height="60" rx="' + radius + '" stroke="' + accent + '" stroke-width="' + strokeW + '"/>') +
      '<path d="M18 19L32 10L46 19" stroke="' + accent + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="32" y="45" text-anchor="middle" fill="' + primary + '" font-family="\'Plus Jakarta Sans\', \'Outfit\', sans-serif" font-size="25" font-weight="700" letter-spacing="-1">SP</text>' +
      '<line x1="20" y1="51" x2="44" y2="51" stroke="' + accent + '" stroke-width="2" stroke-linecap="round"/>' +
      "</svg>"
    );
  };

  window.STEPHANIE_TIPOS = {
    todos: "Todos",
    apartamento: "Apartamento",
    casa_bairro: "Casa de bairro",
    casa_condominio: "Casa em condomínio",
  };

  window.STEPHANIE_IMOVEIS = [
    {
      id: "ref-101",
      ref: "101",
      slug: "apartamento-edificio-santorini-aracatuba",
      titulo: "Apartamento no Edifício Santorini",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Alto padrão",
      bairro: "Centro / Região Nobre",
      cidade: "Araçatuba/SP",
      preco: 890000,
      precoLabel: "R$ 890.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 3,
      vagas: 2,
      area: "142 m²",
      destaque: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      piso: "Porcelanato claro polido e laminado amadeirado",
      descricao:
        "Apartamento amplo com living integrado e climatizado, acabamento refinado e excelente iluminação natural. Ideal para quem busca conforto, segurança e ótima localização em Araçatuba.",
      bullets: [
        "3 dormitórios planejados (sendo 1 suíte master com closet)",
        "Living integrado e climatizado para dois ambientes",
        "Porcelanato claro polido e laminado amadeirado nos dormitórios",
        "2 vagas de garagem cobertas",
        "Varanda espaçosa com vista livre",
      ],
      fotos: [
        {
          src: "assets/santorini-sala.jpg",
          legenda: "Living integrado com excelente iluminação natural e acabamento claro",
        },
        {
          src: "assets/santorini-varanda.jpg",
          legenda: "Varanda integrada e arejada no Edifício Santorini",
        },
      ],
    },
    {
      id: "ref-102",
      ref: "102",
      slug: "apartamento-edificio-major-mendonca-aracatuba",
      titulo: "Apartamento no Edifício Major Mendonça",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Médio-alto",
      bairro: "Jardim Nova Yorque",
      cidade: "Araçatuba/SP",
      preco: 620000,
      precoLabel: "R$ 620.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 2,
      vagas: 2,
      area: "118 m²",
      destaque: true,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      piso: "Taco de madeira restaurado e cerâmica",
      descricao:
        "Ótima planta com ambientes amplos, varanda agradável e área de lazer completa com piscina. Pronto para morar com praticidade e ótima valorização na região.",
      bullets: [
        "3 dormitórios (sendo 1 suíte confortável)",
        "Varanda ampla com ótima ventilação cruzada",
        "Área de lazer com piscina no condomínio",
        "Sala em dois ambientes com piso clássico em madeira",
        "2 vagas de garagem",
      ],
      fotos: [
        {
          src: "assets/major-mendonca-sala.jpg",
          legenda: "Sala ampla e acolhedora no Edifício Major Mendonça",
        },
        {
          src: "assets/major-mendonca-varanda.jpg",
          legenda: "Varanda espaçosa com ventilação e luz natural",
        },
        {
          src: "assets/major-mendonca-piscina.jpg",
          legenda: "Área de lazer com piscina disponível no condomínio",
        },
      ],
    },
    {
      id: "ref-103",
      ref: "103",
      slug: "casa-no-morumbi-aracatuba",
      titulo: "Casa espaçosa no Morumbi",
      tipo: "casa_bairro",
      tipoLabel: "Casa de bairro",
      padrao: "Médio padrão",
      bairro: "Morumbi",
      cidade: "Araçatuba/SP",
      preco: 480000,
      precoLabel: "R$ 480.000",
      precoNota: "valor ilustrativo",
      condominio: "Sem condomínio",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 2,
      vagas: 2,
      area: "165 m²",
      destaque: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      piso: "Porcelanato e cerâmica",
      descricao:
        "Casa térrea bem distribuída em bairro tranquilo de Araçatuba. Destaque para a sala arejada e o quintal espaçoso — perfeito para famílias com crianças, pets ou futura área gourmet.",
      bullets: [
        "3 dormitórios (sendo 1 suíte)",
        "Sala ampla e bem iluminada",
        "Quintal espaçoso com potencial para área gourmet",
        "2 vagas de garagem",
        "Bairro residencial consolidado e tranquilo",
      ],
      fotos: [
        {
          src: "assets/casa-morumbi-sala.jpg",
          legenda: "Sala integrada e bem arejada — Casa no Morumbi",
        },
        {
          src: "assets/casa-morumbi-quintal.jpg",
          legenda: "Quintal amplo nos fundos com ótimo aproveitamento",
        },
      ],
    },
    {
      id: "ref-104",
      ref: "104",
      slug: "residencia-jardim-umuarama-aracatuba",
      titulo: "Residência no Jardim Umuarama",
      tipo: "casa_condominio",
      tipoLabel: "Casa em condomínio",
      padrao: "Alto padrão",
      bairro: "Jardim Umuarama",
      cidade: "Araçatuba/SP",
      preco: 950000,
      precoLabel: "R$ 950.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 3,
      banheiros: 4,
      vagas: 2,
      area: "210 m²",
      destaque: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      piso: "Porcelanato de grande formato",
      descricao:
        "Projeto contemporâneo com fachada marcante, 3 suítes plenas e integração pensada para receber bem. Conforto, privacidade e padrão construtivo elevado em Araçatuba.",
      bullets: [
        "3 suítes amplas com excelente acabamento",
        "Fachada contemporânea em condomínio seguro",
        "Integração total entre área social e lazer",
        "2 vagas de garagem cobertas",
        "Acabamento premium e documentação pronta para visita",
      ],
      fotos: [
        {
          src: "assets/imovel-umuarama.jpg",
          legenda: "Vista principal da residência no Jardim Umuarama",
        },
        {
          src: "assets/hero-bg.jpg",
          legenda: "Arquitetura contemporânea e integração dos ambientes",
        },
      ],
    },
    {
      id: "ref-105",
      ref: "105",
      slug: "apartamento-edificio-maranello-vila-santo-antonio",
      titulo: "Apartamento no Edifício Maranello",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Médio padrão",
      bairro: "Vila Santo Antônio",
      cidade: "Araçatuba/SP",
      preco: 350000,
      precoLabel: "R$ 350.000",
      precoNota: "valor real",
      condominio: "R$ 600/mês",
      iptu: "Sob consulta",
      quartos: 1,
      suites: 1,
      banheiros: 1,
      vagas: 1,
      area: "54 m²",
      destaque: false,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      piso: "Porcelanato e cerâmica",
      descricao:
        "Excelente opção para morar com praticidade ou investir com ótima liquidez na Vila Santo Antônio. Planta inteligente, baixo custo de manutenção e condomínio em conta.",
      bullets: [
        "1 suíte confortável com ótima ventilação",
        "Piso em porcelanato e cerâmica de fácil manutenção",
        "Condomínio acessível: R$ 600/mês",
        "1 vaga de garagem",
        "Localização estratégica na Vila Santo Antônio",
      ],
      fotos: [
        {
          src: "assets/santorini-varanda.jpg",
          legenda: "Ambiente iluminado com acabamento neutro (foto ilustrativa do acervo)",
        },
        {
          src: "assets/major-mendonca-sala.jpg",
          legenda: "Área social bem aproveitada (foto ilustrativa do acervo)",
        },
      ],
    },
    {
      id: "ref-106",
      ref: "106",
      slug: "casa-padrao-jardim-brasilia-aracatuba",
      titulo: "Casa padrão no Jardim Brasília",
      tipo: "casa_bairro",
      tipoLabel: "Casa de bairro",
      padrao: "Médio padrão",
      bairro: "Jardim Brasília",
      cidade: "Araçatuba/SP",
      preco: 320000,
      precoLabel: "R$ 320.000",
      precoNota: "valor ilustrativo",
      condominio: "Sem condomínio",
      iptu: "Sob consulta",
      quartos: 2,
      suites: 0,
      banheiros: 1,
      vagas: 2,
      area: "110 m²",
      destaque: false,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      piso: "Porcelanato",
      descricao:
        "Excelente custo-benefício para quem quer sair do aluguel ou adquirir o primeiro imóvel em bairro tradicional de Araçatuba. Piso em porcelanato e quintal amplo.",
      bullets: [
        "2 dormitórios bem iluminados",
        "Piso em porcelanato em toda a casa",
        "Quintal com bom espaço lateral e nos fundos",
        "2 vagas de garagem",
        "Ótima oportunidade para financiamento",
      ],
      fotos: [
        {
          src: "assets/casa-morumbi-quintal.jpg",
          legenda: "Área externa e quintal espaçoso (foto ilustrativa do acervo)",
        },
        {
          src: "assets/casa-morumbi-sala.jpg",
          legenda: "Ambiente interno claro e arejado (foto ilustrativa do acervo)",
        },
      ],
    },
  ];

  var STORAGE_ORIGEM_KEY = "sp_imoveis_origem_v1";
  var STORAGE_LOG_KEY = "sp_imoveis_eventos_v1";

  window.STEPHANIE_TRACK = {
    getOrigem: function () {
      try {
        var params = new URLSearchParams(window.location.search);
        var src = params.get("utm_source");
        var med = params.get("utm_medium");
        var camp = params.get("utm_campaign");

        if (src || med || camp) {
          var parts = [];
          if (src) parts.push(src);
          if (med) parts.push(med);
          if (camp) parts.push(camp);
          var label = parts.join(" / ");
          sessionStorage.setItem(STORAGE_ORIGEM_KEY, label);
          return label;
        }
        return sessionStorage.getItem(STORAGE_ORIGEM_KEY) || "site_direto";
      } catch (e) {
        return "site_direto";
      }
    },

    buildWhatsAppUrl: function (imovelOuTexto, origemExtra) {
      var num = window.STEPHANIE_CONFIG.whatsappNumero;
      var origem = origemExtra || this.getOrigem();
      var mensagem;

      if (typeof imovelOuTexto === "string") {
        mensagem = imovelOuTexto + "\n\n[Origem: " + origem + "]";
      } else if (imovelOuTexto && imovelOuTexto.ref) {
        mensagem =
          "Olá, Stephanie! Tenho interesse no imóvel Ref. " +
          imovelOuTexto.ref +
          " — " +
          imovelOuTexto.titulo +
          " (" +
          imovelOuTexto.bairro +
          ", " +
          imovelOuTexto.precoLabel +
          "). Pode me enviar mais detalhes e disponibilidade para visita?\n\n[Origem: " +
          origem +
          "]";
      } else {
        mensagem =
          "Olá, Stephanie! Vim pelo seu site e gostaria de conversar sobre imóveis em Araçatuba.\n\n[Origem: " +
          origem +
          "]";
      }

      return "https://wa.me/" + num + "?text=" + encodeURIComponent(mensagem);
    },

    ensureToastContainer: function () {
      var el = document.getElementById("sp-track-toast");
      if (el) return el;
      el = document.createElement("div");
      el.id = "sp-track-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.style.cssText =
        "position:fixed;left:50%;bottom:84px;transform:translateX(-50%) translateY(16px);" +
        "background:#111827;color:#F9FAFB;padding:10px 16px;border-radius:999px;" +
        "font:500 12px/1.35 'Plus Jakarta Sans',system-ui,sans-serif;" +
        "box-shadow:0 10px 28px rgba(0,0,0,.28);z-index:9999;opacity:0;" +
        "pointer-events:none;transition:opacity .22s ease,transform .22s ease;" +
        "max-width:92vw;text-align:center;";
      document.body.appendChild(el);
      return el;
    },

    mostrarToast: function (texto) {
      var el = this.ensureToastContainer();
      el.textContent = texto;
      el.style.opacity = "1";
      el.style.transform = "translateX(-50%) translateY(0)";
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(function () {
        el.style.opacity = "0";
        el.style.transform = "translateX(-50%) translateY(16px)";
      }, 2800);
    },

    registrarEvento: function (tipo, detalhes) {
      var origem = this.getOrigem();
      var payload = {
        tipo: tipo,
        origem: origem,
        detalhes: detalhes || {},
        em: new Date().toISOString(),
      };

      try {
        var lista = JSON.parse(localStorage.getItem(STORAGE_LOG_KEY) || "[]");
        lista.unshift(payload);
        localStorage.setItem(STORAGE_LOG_KEY, JSON.stringify(lista.slice(0, 50)));
      } catch (e) {
        /* silencia se storage estiver indisponível */
      }

      if (typeof window.console !== "undefined" && window.console.info) {
        window.console.info("[Rastreamento Demo]", payload);
      }

      var rotulos = {
        whatsapp_click: "WhatsApp rastreado (Pixel Contact + GA4 + CRM)",
        lead_comprar: "Lead 'Procuro imóvel' enviado ao CRM (Pixel Lead + GA4)",
        lead_vender: "Lead 'Quero vender' enviado ao CRM (Pixel Lead + GA4)",
        view_imovel: "Visualização registrada (Pixel ViewContent + GA4)",
      };

      if (tipo !== "view_imovel") {
        this.mostrarToast((rotulos[tipo] || tipo) + " • " + origem);
      }

      return payload;
    },
  };
})();
