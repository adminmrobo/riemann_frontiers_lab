/* 3부 「초파리의 세 전선」 — 대시보드 (외부 라이브러리 없음) */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const txt = (parent, x, y, s, attrs = {}) => {
    const a = Object.assign({ x, y, class: 'svgnote' }, attrs), st = [];
    if (a.fill) { st.push('fill:' + a.fill); delete a.fill; }
    if (a['font-weight']) { st.push('font-weight:' + a['font-weight']); delete a['font-weight']; }
    if (st.length) a.style = st.join(';');
    const t = el('text', a, parent); t.textContent = s; return t;
  };
  const set = (id, v) => { const e = $(id); if (e) e.innerHTML = v; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 큰 수를 한국어 단위로: 15 → 15개, 1.24e13 → 12조 4,000억 개 */
  function kor(n) {
    const units = [[1e16, ' kvadrillion'], [1e12, ' trillion'], [1e8, ' yuz million'], [1e4, ' ming']];
    n = Math.round(n);
    if (n < 1e4) return n.toLocaleString('ko-KR') + ' ta';
    let out = [], rest = n;
    for (const [u, name] of units) {
      if (rest >= u) { const q = Math.floor(rest / u); out.push(q.toLocaleString('ko-KR') + name); rest -= q * u; if (out.length === 2) break; }
      else if (out.length) break;
    }
    return out.join(' ') + ' ta';
  }

  /* ---------- 퀴즈 ---------- */
  $$('.quiz').forEach(q => {
    const fb = $('.fb', q);
    $$('button', q).forEach(b => b.addEventListener('click', () => {
      $$('button', q).forEach(x => x.classList.remove('ok', 'no'));
      const good = b.dataset.ok === '1';
      b.classList.add(good ? 'ok' : 'no');
      fb.textContent = good ? 'To\'g\'ri! ' + (q.dataset.why || '') : 'Yana o\'ylab ko\'ramizmi? ' + (q.dataset.hint || '');
    }));
  });

  /* =========================================================
     1장 — 확인한 점 관측소
     ========================================================= */
  (function () {
    const svg = $('#f1-svg'); if (!svg) return;
    const R = [
      { y: 1903, n: 15, who: 'gramm', note: 'Dastlabki 15 tasi hisoblandi. 15-nuqtaning balandligi taxminan 65.' },
      { y: 1936, n: 1041, who: 'Titchmarsh', note: '1,041 ta. Kalkulyator yordamida tekshirilgan davr.' },
      { y: 1986, n: 1.5e9, who: 'Van de Lune va boshqalar', note: '1,5 milliard ta. Kompyuter jiddiy hisoblashni boshlagan.' },
      { y: 2004, n: 1e13, who: 'Gordon', note: 'Dastlabki 10 trillion ta nuqta tez hisoblandi. Biroq xatoliklarni birma-bir hisobga olgan <b>qat\'iy tekshiruv emas edi</b> (ichi bo\'sh nuqta). 10 trillioninchi nuqtaning balandligi taxminan 2 trillion 400 milliard.', loose: true },
      { y: 2021, n: 1.24e13, who: 'Platt·Truesdale', note: '<b>3 trillion balandlikkacha</b>, taxminan 12 trillion 400 milliard ta nuqta qat\'iy tekshirildi. Gordondan ham balandroq chiqildi va xatoliklar ham hisobga olindi.' },
    ];
    const W = 640, H = 300, L = 56, Rm = 20, T = 44, B = 34;
    const X = y => L + (y - 1900) / (2030 - 1900) * (W - L - Rm);
    const Y = n => H - B - Math.log10(n) / 14 * (H - T - B);
    let idx = 0, extra = 0;
    function draw() {
      svg.innerHTML = '';
      for (let p = 0; p <= 14; p += 2) {
        el('line', { x1: L, x2: W - Rm, y1: Y(10 ** p), y2: Y(10 ** p), stroke: '#eef2f6' }, svg);
        txt(svg, 6, Y(10 ** p) + 4, p === 0 ? '1' : '10^' + p);
      }
      [1900, 1950, 2000].forEach(y => txt(svg, X(y) - 14, H - 10, String(y)));
      el('line', { x1: L, x2: W - Rm, y1: H - B, y2: H - B, stroke: '#9aa3ad' }, svg);
      txt(svg, L + 8, 18, '↑ yuqoriga cheksiz (cheksizlik)', { fill: '#c9302c' });
      let pts = R.slice(0, idx + 1).filter(r => !r.loose || idx >= 3);
      const solid = R.slice(0, idx + 1).filter(r => !r.loose);
      if (solid.length > 1) el('polyline', { points: solid.map(r => X(r.y) + ',' + Y(r.n)).join(' '), fill: 'none', stroke: '#1e2f6e', 'stroke-width': 2.5 }, svg);
      pts.forEach((r, i) => {
        const on = r === R[idx];
        el('circle', { cx: X(r.y), cy: Y(r.n), r: on ? 8 : 6, fill: r.loose ? '#fff' : (on ? '#e8731a' : '#1e2f6e'), stroke: r.loose ? '#e8731a' : 'none', 'stroke-width': 2.5 }, svg);
        const lx = r.loose ? X(r.y) - 120 : r.y > 2000 ? X(r.y) - 118 : X(r.y) + 10, ly = r.loose ? Y(r.n) - 12 : r.y > 2000 ? Y(r.n) + 36 : Y(r.n) - 10;
        txt(svg, lx, ly, r.y + ' ' + r.who, { 'font-weight': on ? 700 : 400 });
      });
      if (extra > 0) {
        const n = R[idx].n * 10 ** extra, yy = Math.max(T + 10, Y(Math.min(n, 1e14)));
        el('circle', { cx: X(2026), cy: yy, r: 7, fill: '#0f8f84', opacity: .8 }, svg);
        txt(svg, W - 250, 18, '● AbaBot tasavvuri: ' + kor(n), { fill: '#0f8f84', 'font-weight': 700 });
      }
      const r = R[idx];
      set('#f1-n', extra ? kor(r.n * 10 ** extra) : (r.y === 2021 ? 'taxminan ' : '') + kor(r.n));
      set('#f1-who', r.y + ' ' + r.who);
      set('#f1-left', '100% <small>(o\'zgarishsiz)</small>');
      set('#f1-msg', extra
        ? `주판봇이 ${extra}번 더 10배씩 세었습니다. 그래도 끝없는 점에 비하면 확인한 비율은 여전히 0%, 남은 비율은 <b>100%</b>예요. 끝이 없는 것은 아무리 큰 수로 나눠도 줄지 않습니다.`
        : r.note);
    }
    $('#f1-yr').addEventListener('input', e => { idx = +e.target.value; extra = 0; draw(); });
    $('#f1-more').addEventListener('click', () => { extra = Math.min(extra + 1, 9); draw(); });
    $('#f1-reset').addEventListener('click', () => { idx = 0; extra = 0; $('#f1-yr').value = 0; draw(); });
    draw();
  })();

  /* =========================================================
     2장 — 비율 진행 막대
     ========================================================= */
  (function () {
    const bar = $('#f2-bar'); if (!bar) return;
    const R = [
      { y: '1942', k: 1, show: '0 dan katta', who: 'Selberg', note: 'Birinchi marta "0 dan katta ulush" chiziq ustida ekanini isbotlandi. Foizi juda kichik edi. (1914-yilda Xardi chiziq ustida nuqtalar cheksiz ko\'p ekanini ham ko\'rsatgan.)' },
      { y: '1974', k: 33.3, show: '33.3%', who: 'Levinson', note: 'Uchdan bir qismdan oshdi. Bu paytda ishlatilgan vosita (molifayer — nuqtalarni "silliqlovchi" yordamchi funksiya) keyingi 50 yil davomida standart vositaga aylanadi.' },
      { y: '1989', k: 40.88, show: '40.88%', who: 'Konri', note: 'Yanada nozik vosita yordamida 40% dan oshildi.' },
      { y: '2011', k: 41.05, show: '41.05%', who: 'Bui·Konri·Yang', note: '0.17%p. 22 yildan keyingi yutuq.' },
      { y: '2012', k: 41.28, show: '41.28%', who: 'Feng', note: 'Yana 0.23%p. Biroq bu natijaning hisobida keyinroq tuzatish muhokamalari bo\'lgani ma\'lum (sariq nuqtali chiziq).', dash: true },
      { y: '2020', k: 41.67, show: '41.6%', who: 'Pratt·Robles·Zaharescu·Zeindler', note: '"5 dan ko\'p, 12 tadan" (5/12 ≈ 41.67%). 1974-yildan 46 yil davomida taxminan 8%p ko\'tarildi. Antropik e\'loni bu natijani 41.6% deb yozgan.' },
      { y: '2026-08', k: 67.2, show: '67.2%', who: 'E\'lon qilinmagan tadqiqot uchun Klod · Antropik', note: '<b>41.6% → 67.2%, bir zumda 25.6%p.</b> Ikki bosqichli ish, taxminan 60 ta yordamchi agent, bir kun yarim. Matematiklar Konri va Goldston tekshirgan, Lean formallashtirishi tekshiruv vositasidan o\'tgan. Shunga qaramay 100% emas, va e\'londa bu usul bilan Riman gipotezasini yechish mumkin deb hisoblanmasligi yozilgan.', ai: true },
    ];
    const fill = $('#f2-fill');
    let timer = null;
    function show(i) {
      const r = R[i];
      $$('.pm', bar).forEach(s => s.remove());
      R.slice(1, i).forEach(p => { const s = document.createElement('div'); s.className = 'pm' + (p.dash ? ' pmd' : ''); s.style.left = p.k + '%'; s.title = p.y + ' ' + p.show; bar.appendChild(s); });
      fill.style.width = r.k + '%';
      fill.classList.toggle('ai', !!r.ai);
      set('#f2-k', r.show);
      set('#f2-who', r.who + ' · ' + r.y);
      set('#f2-left', i === 0 ? 'deyarli hammasi' : (100 - (r.y === '2020' ? 41.6 : r.k)).toFixed(1).replace(/\.0$/, '') + '%p');
      set('#f2-msg', r.note);
    }
    const sl = $('#f2-yr');
    sl.addEventListener('input', e => { clearInterval(timer); show(+e.target.value); });
    $('#f2-play').addEventListener('click', () => {
      clearInterval(timer); let i = 0; sl.value = 0; show(0);
      if (reduce) { sl.value = 6; show(6); return; }
      timer = setInterval(() => { i++; if (i >= R.length) { clearInterval(timer); return; } sl.value = i; show(i); }, 1100);
    });
    show(0);
  })();

  /* =========================================================
     3장 — 집게(캘리퍼스)
     ========================================================= */
  (function () {
    const svg = $('#f3-svg'); if (!svg) return;
    const EV = [
      { y: 1950, lo: null, hi: 0.5, note: 'De Bruyn: Λ <b>0.5 dan kichik yoki teng</b>. Yuqori qisqich birinchi marta paydo bo\'ldi. Pastki tomon haqida hali hech narsa ma\'lum emas.' },
      { y: 1976, lo: -Infinity, hi: 0.5, note: 'Nyuman: pastki chegara <b>qayerdadir mavjud</b>ligini ko\'rsatdi va "Λ 0 dan kichik bo\'lmaydi" deb taxmin qildi. Riman gipotezasi to\'g\'ri bo\'lsa ham, juda ozgina farq bilan to\'g\'ri bo\'lishini anglatadi.' },
      { y: 1988, lo: -50, hi: 0.5, note: 'Chordas·Norfolk·Varga: pastki qisqich birinchi marta <b>−50</b> da turdi. Juda yaqin joylashgan nuqtalar juftligidan (Lemer juftligi) foydalanildi.' },
      { y: 1993, lo: -5.895e-9, hi: 0.5, note: 'Chordas·Odlizko·Smit·Varga: <b>−0.000000005895</b>. Bir zumda 0 ga juda yaqin.' },
      { y: 2009, lo: -5.895e-9, hi: 0.5, hiStrict: true, note: 'Ki·Kim·Li: yuqori chegara <b>0.5 dan aniq kichik</b>. Juda oz bo\'lsa-da, birinchi marta 0.5 dan pastga tushdi.' },
      { y: 2011, lo: -1.15e-11, hi: 0.5, hiStrict: true, note: 'Sautter·Gordon·Demichel: <b>−0.0000000000115</b>. 1988-yildagiga nisbatan taxminan 4 trillion marta yaqinlashildi.' },
      { y: 2018, lo: 0, hi: 0.5, hiStrict: true, note: '<b>Rojers·Tao: Λ ≥ 0.</b> Pastki qisqich 0 ga yetdi. Nyumanning gipotezasi teoremaga aylandi.' },
      { y: 2019, lo: 0, hi: 0.22, note: 'Polymath15 (internet orqali birgalikda ishlagan bir necha matematiklarning hamkorlik loyihasi): yuqori <b>0.22</b>.' },
      { y: 2021, lo: 0, hi: 0.2, note: 'Platt·Truesdale: yuqori <b>0.2</b>. Hozir qisqich 0 bilan 0.2 orasida turibdi.' },
    ];
    const W = 640, C = 320, S = 285, AY = 150;
    const pos = x => x === -Infinity ? C - S - 8 : C + Math.sign(x) * Math.log10(1 + Math.abs(x) * 1e12) / 14 * S;
    const fmt = x => x === null ? 'noma\'lum' : x === -Infinity ? 'qayerdadir mavjud' : x === 0 ? '0' :
      Math.abs(x) < 1e-6 ? (x < 0 ? '−' : '') + Math.abs(x).toExponential(x === -1.15e-11 ? 2 : 3).replace('e-', '×10^-') : (x < 0 ? '−' : '') + Math.abs(x);
    let idx = 0, closed = false;
    function draw() {
      const e = EV[idx], lo = e.lo, hi = closed ? 0 : e.hi;
      svg.innerHTML = '';
      el('line', { x1: 20, x2: W - 20, y1: AY, y2: AY, stroke: '#9aa3ad', 'stroke-width': 2 }, svg);
      [[-50, '−50', -12], [-1e-9, '−10⁻⁹', -14], [0, '0', -4], [0.2, '0.2', -26], [0.5, '0.5', 4]].forEach(([v, l, dx]) => {
        el('line', { x1: pos(v), x2: pos(v), y1: AY - 6, y2: AY + 6, stroke: v === 0 ? '#c9302c' : '#9aa3ad', 'stroke-width': v === 0 ? 3 : 1.5 }, svg);
        txt(svg, pos(v) + dx, AY + 24, l, v === 0 ? { fill: '#c9302c', 'font-weight': 700 } : {});
      });
      txt(svg, 24, AY + 44, '← nuqtalar tarqalgan tomon'); txt(svg, W - 150, AY + 44, 'allaqachon to\'plangan tomon →');
      el('line', { x1: C, x2: C, y1: 20, y2: AY + 6, stroke: '#c9302c', 'stroke-dasharray': '4 4' }, svg);
      txt(svg, C + 6, 30, 'Riman gipotezasi to\'g\'ri bo\'lsa, bu yerda', { fill: '#c9302c' });
      if (lo !== null) {
        const x = pos(lo);
        el('path', { d: `M20,${AY - 60} L${x},${AY - 60} L${x},${AY - 4} L${x - 14},${AY - 4} L${x - 14},${AY - 40} L20,${AY - 40} Z`, fill: '#2458d6', opacity: .85 }, svg);
        txt(svg, 26, AY - 66, 'Pastki qisqich: ' + fmt(lo), { fill: '#2458d6', 'font-weight': 700 });
      } else txt(svg, 26, AY - 66, 'Pastki qisqich: hali yo\'q', { fill: '#9aa3ad' });
      const xh = pos(hi);
      el('path', { d: `M${W - 20},${AY - 60} L${xh},${AY - 60} L${xh},${AY - 4} L${xh + 14},${AY - 4} L${xh + 14},${AY - 40} L${W - 20},${AY - 40} Z`, fill: closed ? '#e8731a' : '#c9302c', opacity: .85 }, svg);
      txt(svg, W - 200, AY - 66, 'Yuqori qisqich: ' + (e.hiStrict && !closed ? '0.5 dan kichik' : fmt(hi)), { fill: '#c9302c', 'font-weight': 700 });
      txt(svg, 24, 214, closed ? 'Faraz: noyabr isboti tan olinsa' : e.y + ' yil hisobida', { 'font-weight': 700 });
      set('#f3-lo', fmt(lo));
      set('#f3-hi', closed ? '0' : (e.hiStrict ? '0.5 dan kam' : fmt(hi)));
      set('#f3-gap', lo === null || lo === -Infinity ? '?' : closed ? '<b>0 — yopiq</b>' : (e.hiStrict ? '0.5 dan kam' : String(+(hi - lo).toPrecision(4))));
      set('#f3-msg', closed
        ? (idx === EV.length - 1 ? 'Noyabr isboti ilmiy hamjamiyatda tan olinsa <b>Λ ≤ 0</b>. 2018-yilgi Rojers·Tao natijasi <b>Λ ≥ 0</b> bilan birlashib, <b>Λ = 0</b> bo\'ladi va qisqichlar yopiladi. Nuqtalar "isinish"dan oldingi xavfli holatda turganini anglatadi. Hozircha bu <b>tan olinsa</b> shartli.'
          : 'Yilni 2021 gacha surib bosing. (Hozir faqat yuqorini 0 ga ko\'chirib ko\'rdik.)')
        : e.note);
    }
    $('#f3-yr').addEventListener('input', ev => { idx = +ev.target.value; closed = false; draw(); });
    $('#f3-close').addEventListener('click', () => { closed = true; draw(); });
    $('#f3-reset').addEventListener('click', () => { idx = 0; closed = false; $('#f3-yr').value = 0; draw(); });
    draw();
  })();

  /* =========================================================
     4장 — 간격 바코드
     ========================================================= */
  (function () {
    const D = window.RF_DATA; if (!D || !$('#f4-z')) return;
    const K = 36, CLOSE = 0.25;
    const expo = () => -Math.log(1 - Math.random());
    const rate = a => a.filter(x => x < CLOSE).length / a.length;
    const pct = a => (rate(a) * 100).toFixed(1) + '%';
    let off = 0, pois = [];
    function strip(id, sp) {
      const svg = $(id); svg.innerHTML = '';
      const tot = sp.reduce((a, b) => a + b, 0), sc = 580 / tot;
      let x = 10; const xs = [x];
      sp.forEach(s => { x += s * sc; xs.push(x); });
      el('line', { x1: 6, x2: 594, y1: 22, y2: 22, stroke: '#d5dbe2' }, svg);
      xs.forEach((p, i) => {
        const near = (i > 0 && sp[i - 1] < CLOSE) || (i < sp.length && sp[i] < CLOSE);
        el('line', { x1: p, x2: p, y1: 6, y2: 38, stroke: near ? '#c9302c' : '#1e2f6e', 'stroke-width': near ? 3.5 : 2.5 }, svg);
      });
      return sp.filter(s => s < CLOSE).length;
    }
    function draw(newPois) {
      if (newPois || !pois.length) pois = Array.from({ length: 3000 }, expo);
      const a = strip('#f4-p', pois.slice(0, K));
      const z0 = off % (D.zeroSp.length - K), g0 = off % (D.gueSp.length - K);
      const b = strip('#f4-z', D.zeroSp.slice(z0, z0 + K));
      const c = strip('#f4-g', D.gueSp.slice(g0, g0 + K));
      set('#f4-kp', pct(pois)); set('#f4-kz', pct(D.zeroSp)); set('#f4-kg', pct(D.gueSp));
      set('#f4-msg', `지금 보이는 ${K}개 간격 가운데 바짝 붙은 쌍 — 아무렇게나 <b>${a}</b>쌍, 특별한 점 <b>${b}</b>쌍, 무작위 행렬 <b>${c}</b>쌍. 전체로 보면 아무렇게나 뿌린 점은 약 22%, 나머지 둘은 1~2%뿐입니다. 서로 "거리를 두는" 무늬가 닮았어요.`);
    }
    $('#f4-again').addEventListener('click', () => draw(true));
    $('#f4-next').addEventListener('click', () => { off += K; draw(false); });
    draw(true);
  })();

  /* =========================================================
     에필로그 — 현황판 도장
     ========================================================= */
  (function () {
    const go = $('#bd-go'); if (!go) return;
    go.addEventListener('click', () => {
      const t = $$('.tile'); t.forEach(x => x.classList.remove('on'));
      t.forEach((x, i) => setTimeout(() => x.classList.add('on'), reduce ? 0 : 350 * (i + 1)));
    });
  })();

  /* ---------- 진행 막대 · 색인 검색 ---------- */
  const prog = $('#prog');
  if (prog) addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
  const ks = $('#kg-q');
  if (ks) ks.addEventListener('input', () => { const v = ks.value.trim(); $$('.kg-item').forEach(k => k.hidden = v && !k.textContent.includes(v)); });
})();
