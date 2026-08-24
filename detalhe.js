/* =============================================================
   VIAGENS INTENSAS — Hidratação da página de detalhe
   ============================================================= */

(function () {
  'use strict';

  // ---------- HEADER SCROLL ----------
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- MOBILE MENU ----------
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  // ---------- READ ?id= ----------
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const main = document.getElementById('main');
  const errorState = document.getElementById('errorState');

  const data = (window.OFERTAS && id) ? window.OFERTAS[id] : null;

  if (!data) {
    main.classList.add('loaded');
    document.querySelector('.loader-state').style.display = 'none';
    errorState.hidden = false;
    return;
  }

  // ---------- POPULATE ----------
  document.title = `${data.titulo} — Viagens Intensas`;
  const desc = document.getElementById('pageDesc');
  if (desc) desc.setAttribute('content', `${data.titulo} desde €${data.preco} · ${data.duracao} · ${data.regime}`);

  // breadcrumb
  document.getElementById('bcCategory').textContent = data.categoria || 'Verão';
  document.getElementById('bcTitle').textContent = data.titulo;

  // hero
  document.getElementById('heroImg').src = data.hero;
  document.getElementById('heroImg').alt = data.titulo;
  document.getElementById('heroCat').textContent = data.categoria;
  document.getElementById('heroTitle').textContent = data.titulo;
  document.getElementById('heroLoc').textContent = data.pais;
  document.getElementById('heroDur').textContent = data.duracao;
  document.getElementById('heroPart').textContent = `Saída de ${data.partida}`;
  document.getElementById('heroReg').textContent = data.regime;

  // gallery
  const gallery = document.getElementById('gallery');
  const imgs = data.galeria || [data.hero];
  if (imgs.length < 3) gallery.classList.add('few-imgs');
  imgs.slice(0, 5).forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${data.titulo} — imagem ${i + 1}`;
    img.loading = 'lazy';
    img.dataset.index = i;
    gallery.appendChild(img);
  });

  // descrição
  document.getElementById('descricao').textContent = data.descricao;

  // highlights
  const hl = document.getElementById('highlights');
  (data.highlights || []).forEach(h => {
    const li = document.createElement('li');
    li.textContent = h;
    hl.appendChild(li);
  });

  // inclui / não inclui
  const fillList = (target, items) => {
    const ul = document.getElementById(target);
    (items || []).forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
  };
  fillList('inclui', data.inclui);
  fillList('naoInclui', data.naoInclui);

  // itinerário
  const itin = document.getElementById('itinerario');
  (data.itinerario || []).forEach(d => {
    const wrap = document.createElement('div');
    wrap.className = 'dh-day';
    wrap.innerHTML = `
      <div class="dh-day-num">${d.dia}</div>
      <div class="dh-day-content">
        <h4>${d.titulo}</h4>
        <p>${d.texto}</p>
      </div>
    `;
    itin.appendChild(wrap);
  });

  // datas
  const datasEl = document.getElementById('datas');
  const select = document.getElementById('bkData');
  const priceEl = document.getElementById('bkPrice');

  (data.datas || []).forEach((d, i) => {
    // card
    const div = document.createElement('div');
    div.className = 'dh-date' + (i === 0 ? ' selected' : '');
    div.dataset.idx = i;
    div.innerHTML = `
      <span class="dh-date-day">${d.data}</span>
      <span class="dh-date-price">€${d.preco}</span>
    `;
    div.addEventListener('click', () => {
      datasEl.querySelectorAll('.dh-date').forEach(x => x.classList.remove('selected'));
      div.classList.add('selected');
      select.value = d.data;
      priceEl.textContent = `€${d.preco}`;
    });
    datasEl.appendChild(div);

    // option
    const opt = document.createElement('option');
    opt.value = d.data;
    opt.textContent = `${d.data} · €${d.preco}`;
    if (i === 0) opt.selected = true;
    select.appendChild(opt);
  });

  // sidebar price (default)
  if (data.datas && data.datas.length) {
    priceEl.textContent = `€${data.datas[0].preco}`;
  } else {
    priceEl.textContent = `€${data.preco}`;
  }

  // sync select → cards
  select.addEventListener('change', () => {
    const idx = [...select.options].findIndex(o => o.value === select.value);
    datasEl.querySelectorAll('.dh-date').forEach((c, i) => {
      c.classList.toggle('selected', i === idx);
    });
    if (data.datas && data.datas[idx]) {
      priceEl.textContent = `€${data.datas[idx].preco}`;
    }
  });

  // relacionados
  const rel = document.getElementById('related');
  (data.relacionados || []).forEach(slug => {
    const r = window.OFERTAS[slug];
    if (!r) return;
    const a = document.createElement('a');
    a.href = `detalhe.html?id=${slug}`;
    a.className = 'dh-related-card';
    a.innerHTML = `
      <div class="dh-related-card-img"><img src="${(r.galeria && r.galeria[0]) || r.hero}" alt="${r.titulo}" loading="lazy"></div>
      <div class="dh-related-card-info">
        <div class="country">${r.pais}</div>
        <h4>${r.titulo}</h4>
        <div class="price">desde <strong>€${r.preco}</strong></div>
      </div>
    `;
    rel.appendChild(a);
  });

  // ---------- SHOW SECTIONS ----------
  document.querySelectorAll('main > [hidden]').forEach(el => el.hidden = false);
  main.classList.add('loaded');

  // ---------- LIGHTBOX ----------
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCounter = document.getElementById('lbCounter');
  let lbIndex = 0;
  const showLB = (i) => {
    lbIndex = (i + imgs.length) % imgs.length;
    lbImg.src = imgs[lbIndex];
    lbCounter.textContent = `${lbIndex + 1} / ${imgs.length}`;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  gallery.querySelectorAll('img').forEach((img, i) => {
    img.addEventListener('click', () => showLB(i));
  });
  document.getElementById('lbClose').addEventListener('click', () => {
    lb.hidden = true;
    document.body.style.overflow = '';
  });
  document.getElementById('lbPrev').addEventListener('click', () => showLB(lbIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => showLB(lbIndex + 1));
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') { lb.hidden = true; document.body.style.overflow = ''; }
    if (e.key === 'ArrowLeft') showLB(lbIndex - 1);
    if (e.key === 'ArrowRight') showLB(lbIndex + 1);
  });
  lb.addEventListener('click', (e) => {
    if (e.target === lb) { lb.hidden = true; document.body.style.overflow = ''; }
  });

})();

// ---------- BOOKING SUBMIT ----------
function detalheBookHandler(form) {
  const fd = new FormData(form);
  const nome = fd.get('nome');
  const email = fd.get('email');
  alert(
    'Pedido recebido!\n\n' +
    'Olá ' + nome + ',\n\n' +
    'Recebemos o seu pedido para ' + document.getElementById('heroTitle').textContent + '.\n' +
    'Data preferida: ' + fd.get('data') + '\n' +
    'Adultos: ' + fd.get('adultos') + ' · Crianças: ' + fd.get('criancas') + '\n\n' +
    'Vamos enviar o orçamento detalhado para ' + email + ' em até 24h úteis.\n\n' +
    '(Em produção, isto liga ao backend / CRM.)'
  );
  form.reset();
}
