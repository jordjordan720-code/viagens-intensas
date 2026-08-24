/* =============================================================
   VIAGENS INTENSAS — Catálogo (filtros, ordenação, render)
   ============================================================= */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat') || '';
  const search = params.get('q') || '';

  // Header config baseado na categoria
  const HERO_BY_CAT = {
    "Praias mais desejadas":   { img: "1507525428034-b723cf961d3e", title: "Praias mais desejadas", lead: "Cabo Verde, Caraíbas, Brasil e ilhas espanholas — os destinos com maior procura para o Verão de 2026." },
    "Pacotes ao melhor preço": { img: "1559827260-dc66d52bef19", title: "Pacotes ao melhor preço", lead: "Voos directos, transferes e estadia já dentro do valor. Quartos duplos, partidas garantidas." },
    "Ilhas Gregas":            { img: "1570077188670-e3a8d69ac5ff", title: "Ilhas Gregas", lead: "Mykonos, Santorini, Rodes e Creta — os clássicos do Egeu, com voos via Atenas." },
    "Praias de África":        { img: "1532153259564-a5f24f261f51", title: "Praias de África", lead: "Tunísia, São Tomé, Egito Mediterrânico e Senegal — destinos vibrantes e ainda pouco massificados." },
    "Mais Ofertas":            { img: "1543731068-7e0f5beff43a", title: "Mais ofertas", lead: "Sicília, Miami, Krabi, Seychelles e outros destinos fora do circuito habitual." },
    "Praias de sonho":         { img: "1514282401047-d79a71a590e8", title: "Praias de sonho", lead: "Resorts a pé de areia, voos com transferes privados, Maldivas, Maurícia, Zanzibar e Bali." },
    "Cruzeiros":               { img: "1493558103817-58b2924bce98", title: "Cruzeiros", lead: "Mediterrâneo, Báltico, Fjords e Ilhas Gregas. Cabines com varanda e voos incluídos." },
    "Circuitos":               { img: "1572252009286-268acec5ca0a", title: "Circuitos culturais", lead: "Egito, Marrocos, Tailândia, Japão e Islândia. Guias em português e tudo organizado." }
  };

  const heroCfg = HERO_BY_CAT[cat] || { img: "1507525428034-b723cf961d3e", title: "Catálogo", lead: "Todas as ofertas curadas pela Viagens Intensas." };

  document.getElementById('catHeroImg').src = `https://images.unsplash.com/photo-${heroCfg.img}?w=2400&q=80`;
  document.getElementById('catTitle').textContent = heroCfg.title;
  document.getElementById('catLead').textContent = heroCfg.lead;
  document.getElementById('catBreadcrumb').textContent = heroCfg.title;
  document.title = `${heroCfg.title} — Viagens Intensas`;

  // Pre-fill search if param
  if (search) {
    document.getElementById('searchBox').value = search;
  }

  // ---------- Dataset ----------
  const all = window.OFERTAS_BY_CAT[cat]
    || (cat ? [] : Object.entries(window.OFERTAS).map(([slug, o]) => ({ slug, ...o })));

  const grid = document.getElementById('catGrid');
  const empty = document.getElementById('catEmpty');
  const countEl = document.getElementById('resultsCount');

  // ---------- Filtros ----------
  const filterPrice = document.getElementById('filterPrice');
  const filterRegime = document.getElementById('filterRegime');
  const filterPartida = document.getElementById('filterPartida');
  const orderBy = document.getElementById('orderBy');
  const searchBox = document.getElementById('searchBox');

  function durationDays(s) {
    const m = (s || '').match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function applyFilters() {
    const maxPrice = parseInt(filterPrice.value) || Infinity;
    const regime = filterRegime.value;
    const partida = filterPartida.value;
    const q = searchBox.value.trim().toLowerCase();

    let list = all.filter(o => {
      if (o.preco > maxPrice) return false;
      if (regime && !o.regime.toLowerCase().includes(regime.toLowerCase())) return false;
      if (partida && !o.partida.toLowerCase().includes(partida.toLowerCase())) return false;
      if (q) {
        const haystack = (o.titulo + ' ' + o.pais + ' ' + (o.descricao || '')).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    // Ordenação
    switch (orderBy.value) {
      case 'price-asc':  list.sort((a, b) => a.preco - b.preco); break;
      case 'price-desc': list.sort((a, b) => b.preco - a.preco); break;
      case 'dur-asc':    list.sort((a, b) => durationDays(a.duracao) - durationDays(b.duracao)); break;
      case 'dur-desc':   list.sort((a, b) => durationDays(b.duracao) - durationDays(a.duracao)); break;
      case 'alpha':      list.sort((a, b) => a.titulo.localeCompare(b.titulo)); break;
    }

    render(list);
  }

  function render(list) {
    grid.innerHTML = '';
    countEl.textContent = list.length === 1 ? '1 resultado' : `${list.length} resultados`;
    if (list.length === 0) {
      empty.hidden = false;
      grid.style.display = 'none';
      return;
    }
    empty.hidden = true;
    grid.style.display = '';

    const frag = document.createDocumentFragment();
    list.forEach(o => {
      const a = document.createElement('a');
      a.href = `detalhe.html?id=${o.slug}`;
      a.className = 'cat-card';
      const badge = o.badge ? `<span class="cat-card-badge">${o.badge}</span>` : '';
      a.innerHTML = `
        <div class="cat-card-img">
          <img src="${(o.galeria && o.galeria[0]) || o.hero}" alt="${o.titulo}" loading="lazy">
          ${badge}
        </div>
        <div class="cat-card-body">
          <div class="cat-card-cat">${o.categoria}</div>
          <h3>${o.titulo}</h3>
          <p class="cat-card-pais">${o.pais}</p>
          <div class="cat-card-meta">
            <span>${o.duracao}</span>
            <span>${o.regime}</span>
            <span>Saída ${o.partida}</span>
          </div>
          <div class="cat-card-price-row">
            <div class="cat-card-price">
              <small>desde</small>
              <strong>€${o.preco}</strong>
            </div>
            <span class="cat-card-cta">Ver detalhes</span>
          </div>
        </div>
      `;
      frag.appendChild(a);
    });
    grid.appendChild(frag);
  }

  [filterPrice, filterRegime, filterPartida, orderBy].forEach(el => {
    el.addEventListener('change', applyFilters);
  });
  searchBox.addEventListener('input', () => {
    clearTimeout(searchBox._t);
    searchBox._t = setTimeout(applyFilters, 200);
  });

  applyFilters();

  // ---------- Header / mobile menu ----------
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
  }
})();
