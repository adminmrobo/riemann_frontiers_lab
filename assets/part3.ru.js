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
    const units = [[1e16, ' квадриллионов'], [1e12, ' трлн'], [1e8, ' стотысяч'], [1e4, ' тыс.']];
    n = Math.round(n);
    if (n < 1e4) return n.toLocaleString('ko-KR') + ' шт.';
    let out = [], rest = n;
    for (const [u, name] of units) {
      if (rest >= u) { const q = Math.floor(rest / u); out.push(q.toLocaleString('ko-KR') + name); rest -= q * u; if (out.length === 2) break; }
      else if (out.length) break;
    }
    return out.join(' ') + ' 개';
  }

  /* ---------- 퀴즈 ---------- */
  $$('.quiz').forEach(q => {
    const fb = $('.fb', q);
    $$('button', q).forEach(b => b.addEventListener('click', () => {
      $$('button', q).forEach(x => x.classList.remove('ok', 'no'));
      const good = b.dataset.ok === '1';
      b.classList.add(good ? 'ok' : 'no');
      fb.textContent = good ? 'Верно! ' + (q.dataset.why || '') : 'Попробуем ещё раз? ' + (q.dataset.hint || '');
    }));
  });

  /* =========================================================
     1장 — 확인한 점 관측소
     ========================================================= */
  (function () {
    const svg = $('#f1-svg'); if (!svg) return;
    const R = [
      { y: 1903, n: 15, who: 'грамм', note: 'Вычислили первые 15 нулей. Высота 15-й точки около 65.' },
      { y: 1936, n: 1041, who: 'Титчмарш', note: '1 041 нуль. Тогда проверяли на калькуляторе.' },
      { y: 1986, n: 1.5e9, who: 'ван де Рюнер и др.', note: '1,5 млрд нулей. Компьютеры начали считать всерьёз.' },
      { y: 2004, n: 1e13, who: 'Гордон', note: 'Первые 10 трлн нулей вычислили быстро. Но это <b>не строгая проверка</b> с учётом каждой погрешности (пустые точки). Высота 10-трлн-й точки около 2,4 трлн.', loose: true },
      { y: 2021, n: 1.24e13, who: 'Плэтт и Трудгиан', note: '<b>До высоты 3 трлн</b>, строго проверено около 12,4 трлн нулей. Поднялись выше Гордона и учли погрешности.' },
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
      txt(svg, L + 8, 18, '↑ вверх — без конца (бесконечность)', { fill: '#c9302c' });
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
        txt(svg, W - 250, 18, '● Фантазия АбаБота: ' + kor(n), { fill: '#0f8f84', 'font-weight': 700 });
      }
      const r = R[idx];
      set('#f1-n', extra ? kor(r.n * 10 ** extra) : (r.y === 2021 ? 'около ' : '') + kor(r.n));
      set('#f1-who', r.y + ' ' + r.who);
      set('#f1-left', '100% <small>(без изменений)</small>');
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
      { y: '1942', k: 1, show: 'больше 0', who: 'Сельберг', note: 'Впервые доказали, что «доля больше нуля» лежит на прямой. Процент был очень мал. (В 1914 году Харди показал, что на прямой бесконечно много точек.)' },
      { y: '1974', k: 33.3, show: '33.3%', who: 'Левинсон', note: 'Перевалили за треть. Использованный тогда инструмент (модификатор, вспомогательная функция, «сглаживающая» точки) стал стандартным на последующие 50 лет.' },
      { y: '1989', k: 40.88, show: '40.88%', who: 'Конри', note: 'С более точным инструментом перевалили за 40%.' },
      { y: '2011', k: 41.05, show: '41.05%', who: 'Буи, Конри и Янг', note: '0,17 п.п. Это прогресс за 22 года.' },
      { y: '2012', k: 41.28, show: '41.28%', who: 'Фэн', note: 'Ещё 0,23 п.п. Однако известно, что вокруг расчётов этой записи позже велась дискуссия об исправлениях (жёлтый пунктир).', dash: true },
      { y: '2020', k: 41.67, show: '41.6%', who: 'Пратт, Роблес, Захареску и Зайндлер', note: '«больше 5 из 12» (5/12 ≈ 41,67%). С 1974 года за 46 лет выросло примерно на 8 п.п. В публикации Anthropic эта цифра записана как 41,6%.' },
      { y: '2026-08', k: 67.2, show: '67.2%', who: 'Claude для исследований до публичного выпуска · Anthropic', note: '<b>41,6% → 67,2%, сразу на 25,6 п.п.</b> Две серии работ, около 60 вспомогательных агентов, полтора дня. Результат проверили математики Конри и Голдстон, а формализация на Lean прошла проверку инструментом верификации. Тем не менее это не 100%, и в публикации написано, что авторы не считают, будто этим методом можно доказать гипотезу Римана.', ai: true },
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
      set('#f2-left', i === 0 ? 'почти все' : (100 - (r.y === '2020' ? 41.6 : r.k)).toFixed(1).replace(/\.0$/, '') + '%p');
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
      { y: 1950, lo: null, hi: 0.5, note: 'де Брейн: Λ <b>не больше 0,5</b>. Впервые появился верхний клещ. О нижнем пока ничего не известно.' },
      { y: 1976, lo: -Infinity, hi: 0.5, note: 'Ньюман: показал, что нижний край <b>где-то существует</b>, и предположил, что «Λ неотрицательна». Даже если гипотеза Римана верна, она верна на самом краю.' },
      { y: 1988, lo: -50, hi: 0.5, note: 'Чордас, Норфолк и Варга: нижний клещ впервые встал на <b>−50</b>. Использовали пару особенно близко расположенных точек (пара Лемера).' },
      { y: 1993, lo: -5.895e-9, hi: 0.5, note: 'Чордас, Одлыжко, Смит и Варга: <b>−0,000000005895</b>. Сразу почти вплотную к нулю.' },
      { y: 2009, lo: -5.895e-9, hi: 0.5, hiStrict: true, note: 'Ги, Ким и И: верхняя граница <b>определённо меньше 0,5</b>. Совсем немного, но впервые отошла от 0,5.' },
      { y: 2011, lo: -1.15e-11, hi: 0.5, hiStrict: true, note: 'Саутер, Гордон и Дмишель: <b>−0,0000000000115</b>. Почти в 4 трлн раз ближе, чем в 1988 году.' },
      { y: 2018, lo: 0, hi: 0.5, hiStrict: true, note: '<b>Роджерс и Тао: Λ ≥ 0.</b> Нижний клещ коснулся нуля. Гипотеза Ньюмана стала теоремой.' },
      { y: 2019, lo: 0, hi: 0.22, note: 'Polymath15 (совместная работа математиков через интернет): верхняя граница <b>0,22</b>.' },
      { y: 2021, lo: 0, hi: 0.2, note: 'Плэтт и Трудгиан: верхняя граница <b>0,2</b>. Сейчас клещи находятся между 0 и 0,2.' },
    ];
    const W = 640, C = 320, S = 285, AY = 150;
    const pos = x => x === -Infinity ? C - S - 8 : C + Math.sign(x) * Math.log10(1 + Math.abs(x) * 1e12) / 14 * S;
    const fmt = x => x === null ? 'неизвестно' : x === -Infinity ? 'где-то существует' : x === 0 ? '0' :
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
      txt(svg, 24, AY + 44, '← сторона, где рассеяны точки'); txt(svg, W - 150, AY + 44, '→ сторона, где уже собраны точки');
      el('line', { x1: C, x2: C, y1: 20, y2: AY + 6, stroke: '#c9302c', 'stroke-dasharray': '4 4' }, svg);
      txt(svg, C + 6, 30, 'Если гипотеза Римана верна, то здесь', { fill: '#c9302c' });
      if (lo !== null) {
        const x = pos(lo);
        el('path', { d: `M20,${AY - 60} L${x},${AY - 60} L${x},${AY - 4} L${x - 14},${AY - 4} L${x - 14},${AY - 40} L20,${AY - 40} Z`, fill: '#2458d6', opacity: .85 }, svg);
        txt(svg, 26, AY - 66, 'Нижний клещ: ' + fmt(lo), { fill: '#2458d6', 'font-weight': 700 });
      } else txt(svg, 26, AY - 66, 'Нижнего клеща пока нет', { fill: '#9aa3ad' });
      const xh = pos(hi);
      el('path', { d: `M${W - 20},${AY - 60} L${xh},${AY - 60} L${xh},${AY - 4} L${xh + 14},${AY - 4} L${xh + 14},${AY - 40} L${W - 20},${AY - 40} Z`, fill: closed ? '#e8731a' : '#c9302c', opacity: .85 }, svg);
      txt(svg, W - 200, AY - 66, 'Верхний клещ: ' + (e.hiStrict && !closed ? 'меньше 0,5' : fmt(hi)), { fill: '#c9302c', 'font-weight': 700 });
      txt(svg, 24, 214, closed ? 'Предположение: если доказательство ноябрьской работы будет признано' : e.y + ' год(а) к сегодняшнему дню', { 'font-weight': 700 });
      set('#f3-lo', fmt(lo));
      set('#f3-hi', closed ? '0' : (e.hiStrict ? 'меньше 0,5' : fmt(hi)));
      set('#f3-gap', lo === null || lo === -Infinity ? '?' : closed ? '<b>0 — закрыто</b>' : (e.hiStrict ? 'меньше 0,5' : String(+(hi - lo).toPrecision(4))));
      set('#f3-msg', closed
        ? (idx === EV.length - 1 ? 'Если доказательство ноябрьской работы будет признано научным сообществом, то <b>Λ ≤ 0</b>. Вместе с результатом Роджерса и Тао 2018 года <b>Λ ≥ 0</b> клещи смыкаются, и <b>Λ = 0</b>. Точки стоят на самой грани «перед нагревом». Пока это <b>при условии признания</b>.'
          : 'Передвиньте год до 2021 и нажмите. (Сейчас сдвинута только верхняя граница к 0.)')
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
