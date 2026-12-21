/**
 * Base compartilhada de demonstração — Stephanie Piva de Carvalho (CRECI-SP 338552)
 * Dados institucionais oficiais da corretora; valores e alguns detalhes de imóveis
 * seguem sinalizados como ilustrativos até o cadastro definitivo no /admin.
 */
(function () {
  "use strict";

  window.STEPHANIE_CONFIG = {
    nome: "Stephanie Piva de Carvalho",
    nomeCurto: "Stephanie Piva",
    marca: "Stephanie Piva de Carvalho",
    creci: "CRECI-SP 338552",
    creciCurto: "CRECI-SP 338552",
    cidade: "Araçatuba e região — SP",
    whatsappNumero: "5518997413110",
    whatsappExibicao: "(18) 99741-3110",
    instagram: "@stephaniepiva",
    email: "stephaniepiva@hotmail.com",
    dominio: "a confirmar",
    horario: "Segunda a sexta das 8h às 18h · Sábado das 8h às 12h (sob agendamento)",
    bio: "Sou corretora com mais de 10 anos de experiência em Araçatuba e região. Faço curadoria de imóveis para a melhor escolha de quem vai morar ou investir, com foco total na satisfação de cada cliente.",
    retrato: "assets/stephanie-portrait.jpg",
    heroBg: "assets/hero-bg.jpg",
  };

  /**
   * Monograma vetorial original "SP" minimalista.
   */
  window.STEPHANIE_LOGO_SVG = function (opts) {
    opts = opts || {};
    var primary = opts.primary || "#26342B";
    var accent = opts.accent || "#C0A870";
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
    apartamento: "Apartamento",
    casa_bairro: "Casa de bairro",
    casa_condominio: "Casa em condomínio",
    sobrado: "Sobrado",
    terreno_condominio: "Terreno em condomínio",
    terreno_bairro: "Terreno de bairro",
    comercial: "Comercial / sala / galpão",
    chacara_sitio: "Chácara / sítio",
    rancho: "Ranchos",
    praia: "Praia",
  };

  window.STEPHANIE_TIPOS_PRINCIPAIS = ["apartamento", "casa_bairro", "casa_condominio"];

  window.STEPHANIE_FAIXAS_PRECO = [
    { id: "ate250", label: "Até R$ 250 mil", min: 0, max: 250000, principal: false },
    { id: "250a400", label: "R$ 250k – 400k", min: 250000, max: 400000, principal: true },
    { id: "400a600", label: "R$ 400k – 600k", min: 400000, max: 600000, principal: true },
    { id: "600a900", label: "R$ 600k – 900k", min: 600000, max: 900000, principal: true },
    { id: "900a1500", label: "R$ 900k – 1,5 mi", min: 900000, max: 1500000, principal: false },
    { id: "acima1500", label: "Acima de R$ 1,5 mi", min: 1500000, max: 999999999, principal: false },
  ];

  window.STEPHANIE_DIFERENCIAIS = [
    "Elevador",
    "Vaga coberta",
    "Portaria 24h",
    "Área gourmet",
    "Churrasqueira",
    "Aceita permuta",
    "Financiamento",
    "Consórcio",
    "Quintal",
    "Energia solar",
    "Sacada e varanda",
    "Piscina",
    "Armários planejados",
  ];

  window.STEPHANIE_IMOVEIS = [
    {
      id: "ref-101",
      ref: "101",
      prioridade: 1,
      slug: "apartamento-edificio-santorini-aracatuba",
      titulo: "Apartamento no Edifício Santorini",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Alto padrão",
      bairro: "Centro",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 890000,
      precoLabel: "R$ 890.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 3,
      vagas: 2,
      metragemNum: 142,
      area: "142 m²",
      areaConstruida: "142 m²",
      areaTerreno: "—",
      destaque: true,
      videoTour: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      aceitaConsorcio: true,
      diferenciais: ["Elevador", "Vaga coberta", "Portaria 24h", "Sacada e varanda", "Armários planejados", "Financiamento", "Aceita permuta", "Consórcio"],
      piso: "Porcelanato claro polido e laminado amadeirado",
      descricao:
        "Apartamento amplo com living integrado e climatizado, acabamento refinado e excelente iluminação natural. Ideal para quem busca conforto, segurança e ótima localização em Araçatuba.",
      bullets: [
        "3 dormitórios planejados (sendo 1 suíte master com closet)",
        "Living integrado e climatizado para dois ambientes",
        "Porcelanato claro polido e laminado amadeirado",
        "2 vagas de garagem cobertas",
        "Sacada espaçosa com vista livre",
      ],
      fotos: [
        { src: "assets/santorini-sala.jpg", legenda: "Living integrado com excelente iluminação natural" },
        { src: "assets/santorini-varanda.jpg", legenda: "Sacada / varanda arejada no Edifício Santorini" },
      ],
    },
    {
      id: "ref-102",
      ref: "102",
      prioridade: 2,
      slug: "apartamento-edificio-major-mendonca-aracatuba",
      titulo: "Apartamento no Edifício Major Mendonça",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Médio-alto",
      bairro: "Jardim Nova Yorque",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 620000,
      precoLabel: "R$ 620.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 2,
      vagas: 2,
      metragemNum: 118,
      area: "118 m²",
      areaConstruida: "118 m²",
      areaTerreno: "—",
      destaque: true,
      videoTour: false,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      aceitaConsorcio: true,
      diferenciais: ["Elevador", "Vaga coberta", "Portaria 24h", "Piscina", "Sacada e varanda", "Financiamento", "Consórcio"],
      piso: "Taco de madeira restaurado e cerâmica",
      descricao:
        "Ótima planta com ambientes amplos, varanda agradável e área de lazer completa com piscina. Pronto para morar com praticidade e ótima valorização no Jardim Nova Yorque.",
      bullets: [
        "3 dormitórios (sendo 1 suíte confortável)",
        "Varanda ampla com ótima ventilação cruzada",
        "Área de lazer com piscina no condomínio",
        "Sala em dois ambientes com piso clássico em madeira",
        "2 vagas de garagem cobertas",
      ],
      fotos: [
        { src: "assets/major-mendonca-sala.jpg", legenda: "Sala ampla e acolhedora no Edifício Major Mendonça" },
        { src: "assets/major-mendonca-varanda.jpg", legenda: "Varanda espaçosa com ventilação e luz natural" },
        { src: "assets/major-mendonca-piscina.jpg", legenda: "Área de lazer com piscina no condomínio" },
      ],
    },
    {
      id: "ref-103",
      ref: "103",
      prioridade: 3,
      slug: "casa-no-morumbi-aracatuba",
      titulo: "Casa espaçosa no Morumbi",
      tipo: "casa_bairro",
      tipoLabel: "Casa de bairro",
      padrao: "Médio padrão",
      bairro: "Morumbi",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 480000,
      precoLabel: "R$ 480.000",
      precoNota: "valor ilustrativo",
      condominio: "Sem condomínio",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 1,
      banheiros: 2,
      vagas: 2,
      metragemNum: 165,
      area: "165 m²",
      areaConstruida: "165 m²",
      areaTerreno: "250 m²",
      destaque: true,
      videoTour: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      aceitaConsorcio: false,
      diferenciais: ["Quintal", "Área gourmet", "Churrasqueira", "Vaga coberta", "Financiamento", "Aceita permuta"],
      piso: "Porcelanato e cerâmica",
      descricao:
        "Casa térrea bem distribuída em bairro tranquilo de Araçatuba. Destaque para a sala arejada e o quintal espaçoso — perfeito para famílias ou área gourmet completa.",
      bullets: [
        "3 dormitórios (sendo 1 suíte)",
        "Sala ampla e bem iluminada",
        "Quintal espaçoso com área de churrasqueira",
        "2 vagas de garagem cobertas",
        "Bairro residencial consolidado e tranquilo",
      ],
      fotos: [
        { src: "assets/casa-morumbi-sala.jpg", legenda: "Sala integrada e bem arejada — Casa no Morumbi" },
        { src: "assets/casa-morumbi-quintal.jpg", legenda: "Quintal amplo nos fundos com ótimo aproveitamento" },
      ],
    },
    {
      id: "ref-104",
      ref: "104",
      prioridade: 4,
      slug: "residencia-jardim-umuarama-aracatuba",
      titulo: "Residência no Jardim Umuarama",
      tipo: "casa_condominio",
      tipoLabel: "Casa em condomínio",
      padrao: "Alto padrão",
      bairro: "Jardim Umuarama",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 950000,
      precoLabel: "R$ 950.000",
      precoNota: "valor ilustrativo",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 3,
      banheiros: 4,
      vagas: 2,
      metragemNum: 210,
      area: "210 m²",
      areaConstruida: "210 m²",
      areaTerreno: "300 m²",
      destaque: true,
      videoTour: true,
      aceitaFinanciamento: true,
      aceitaPermuta: true,
      aceitaConsorcio: true,
      diferenciais: ["Portaria 24h", "Área gourmet", "Churrasqueira", "Piscina", "Energia solar", "Vaga coberta", "Armários planejados", "Financiamento", "Aceita permuta", "Consórcio"],
      piso: "Porcelanato de grande formato",
      descricao:
        "Projeto contemporâneo com fachada marcante, 3 suítes plenas e integração pensada para receber bem. Conforto, privacidade e padrão construtivo elevado em Araçatuba.",
      bullets: [
        "3 suítes amplas com excelente acabamento",
        "Fachada contemporânea em condomínio seguro",
        "Área gourmet completa integrada ao lazer",
        "Energia solar instalada",
        "2 vagas de garagem cobertas",
      ],
      fotos: [
        { src: "assets/imovel-umuarama.jpg", legenda: "Vista principal da residência no Jardim Umuarama" },
        { src: "assets/hero-bg.jpg", legenda: "Arquitetura contemporânea e integração dos ambientes" },
      ],
    },
    {
      id: "ref-105",
      ref: "105",
      prioridade: 5,
      slug: "apartamento-edificio-maranello-vila-santo-antonio",
      titulo: "Apartamento no Edifício Maranello",
      tipo: "apartamento",
      tipoLabel: "Apartamento",
      padrao: "Médio padrão",
      bairro: "Vila Santo Antônio",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 350000,
      precoLabel: "R$ 350.000",
      precoNota: "valor real",
      condominio: "R$ 600/mês",
      iptu: "Sob consulta",
      quartos: 1,
      suites: 1,
      banheiros: 1,
      vagas: 1,
      metragemNum: 54,
      area: "54 m²",
      areaConstruida: "54 m²",
      areaTerreno: "—",
      destaque: false,
      videoTour: false,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      aceitaConsorcio: true,
      diferenciais: ["Elevador", "Vaga coberta", "Sacada e varanda", "Financiamento", "Consórcio"],
      piso: "Porcelanato e cerâmica",
      descricao:
        "Excelente opção para morar com praticidade ou investir com ótima liquidez na Vila Santo Antônio. Planta inteligente, baixo custo de manutenção e condomínio em conta.",
      bullets: [
        "1 suíte confortável com ótima ventilação",
        "Piso em porcelanato e cerâmica de fácil manutenção",
        "Condomínio acessível: R$ 600/mês",
        "1 vaga de garagem coberta",
        "Localização estratégica na Vila Santo Antônio",
      ],
      fotos: [
        { src: "assets/santorini-varanda.jpg", legenda: "Ambiente iluminado (foto ilustrativa do acervo)" },
        { src: "assets/major-mendonca-sala.jpg", legenda: "Área social bem aproveitada (foto ilustrativa do acervo)" },
      ],
    },
    {
      id: "ref-106",
      ref: "106",
      prioridade: null,
      slug: "casa-padrao-jardim-brasilia-aracatuba",
      titulo: "Casa padrão no Jardim Brasília",
      tipo: "casa_bairro",
      tipoLabel: "Casa de bairro",
      padrao: "Médio padrão",
      bairro: "Jardim Brasília",
      cidade: "Araçatuba",
      uf: "SP",
      preco: 320000,
      precoLabel: "R$ 320.000",
      precoNota: "valor ilustrativo",
      condominio: "Sem condomínio",
      iptu: "Sob consulta",
      quartos: 2,
      suites: 0,
      banheiros: 1,
      vagas: 2,
      metragemNum: 110,
      area: "110 m²",
      areaConstruida: "110 m²",
      areaTerreno: "200 m²",
      destaque: false,
      videoTour: false,
      aceitaFinanciamento: true,
      aceitaPermuta: false,
      aceitaConsorcio: true,
      diferenciais: ["Quintal", "Vaga coberta", "Financiamento", "Consórcio"],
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
        { src: "assets/casa-morumbi-quintal.jpg", legenda: "Área externa e quintal espaçoso (foto ilustrativa)" },
        { src: "assets/casa-morumbi-sala.jpg", legenda: "Ambiente interno claro e arejado (foto ilustrativa)" },
      ],
    },
    {
      id: "ref-107",
      ref: "107",
      prioridade: null,
      slug: "rancho-beira-rio-regiao-birigui",
      titulo: "Rancho com lazer na região de Birigui",
      tipo: "rancho",
      tipoLabel: "Ranchos",
      padrao: "Lazer / Investimento",
      bairro: "Área de Ranchos",
      cidade: "Birigui",
      uf: "SP",
      preco: 720000,
      precoLabel: "R$ 720.000",
      precoNota: "exemplo fictício p/ filtro Cidade e Ranchos",
      condominio: "Sob consulta",
      iptu: "Sob consulta",
      quartos: 3,
      suites: 2,
      banheiros: 3,
      vagas: 4,
      metragemNum: 190,
      area: "190 m²",
      areaConstruida: "190 m²",
      areaTerreno: "800 m²",
      destaque: false,
      videoTour: true,
      aceitaFinanciamento: false,
      aceitaPermuta: true,
      aceitaConsorcio: false,
      diferenciais: ["Área gourmet", "Churrasqueira", "Piscina", "Quintal", "Energia solar", "Aceita permuta"],
      piso: "Porcelanato rústico e deck externo",
      descricao:
        "Exemplo ilustrativo para demonstrar o filtro por Cidade (Birigui) e o novo tipo Ranchos. Área gourmet completa com piscina, amplo quintal e ótima estrutura para fins de semana.",
      bullets: [
        "3 dormitórios (sendo 2 suítes)",
        "Piscina e área gourmet com churrasqueira",
        "Terreno amplo de 800 m²",
        "Energia solar instalada",
        "Estuda permuta em Araçatuba",
      ],
      fotos: [
        { src: "assets/major-mendonca-piscina.jpg", legenda: "Área de piscina e lazer (imagem ilustrativa)" },
        { src: "assets/casa-morumbi-quintal.jpg", legenda: "Ampla área externa (imagem ilustrativa)" },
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
          imovelOuTexto.cidade +
          " · " +
          imovelOuTexto.precoLabel +
          "). Pode me enviar mais detalhes e horários para visita?\n\n[Origem: " +
          origem +
          "]";
      } else {
        mensagem =
          "Olá, Stephanie! Vim pelo seu site e gostaria de conversar sobre imóveis em Araçatuba e região.\n\n[Origem: " +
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
        "background:#222422;color:#F2F1ED;padding:10px 16px;border-radius:999px;" +
        "font:500 12px/1.35 'Plus Jakarta Sans',system-ui,sans-serif;" +
        "box-shadow:0 10px 28px rgba(0,0,0,.3);z-index:9999;opacity:0;" +
        "pointer-events:none;transition:opacity .22s ease,transform .22s ease;" +
        "max-width:92vw;text-align:center;border:1px solid rgba(192,168,112,.35);";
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
      } catch (e) {}

      if (typeof window.console !== "undefined" && window.console.info) {
        window.console.info("[Rastreamento Demo]", payload);
      }

      var rotulos = {
        whatsapp_click: "WhatsApp rastreado (Pixel Contact + GA4 + CRM)",
        lead_comprar: "Lead 'Procuro imóvel' enviado ao CRM (Pixel Lead + GA4)",
        lead_vender: "Lead 'Quero vender' enviado ao CRM (Pixel Lead + GA4)",
        view_imovel: "Visualização registrada (Pixel ViewContent + GA4)",
        top5_update: "Top 5 atualizado na simulação do /admin",
      };

      if (tipo !== "view_imovel") {
        this.mostrarToast((rotulos[tipo] || tipo) + (tipo === "top5_update" ? "" : " • " + origem));
      }

      return payload;
    },
  };
})();
