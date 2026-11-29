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
    const units = [[1e16, '京'], [1e12, '兆'], [1e8, '億'], [1e4, '万']];
    n = Math.round(n);
    if (n < 1e4) return n.toLocaleString('ko-KR') + '個';
    let out = [], rest = n;
    for (const [u, name] of units) {
      if (rest >= u) { const q = Math.floor(rest / u); out.push(q.toLocaleString('ko-KR') + name); rest -= q * u; if (out.length === 2) break; }
      else if (out.length) break;
    }
    return out.join(' ') + ' 個';
  }

  /* ---------- 퀴즈 ---------- */
  $$('.quiz').forEach(q => {
    const fb = $('.fb', q);
    $$('button', q).forEach(b => b.addEventListener('click', () => {
      $$('button', q).forEach(x => x.classList.remove('ok', 'no'));
      const good = b.dataset.ok === '1';
      b.classList.add(good ? 'ok' : 'no');
      fb.textContent = good ? '正解です! ' + (q.dataset.why || '') : 'もう一度考えてみましょうか? ' + (q.dataset.hint || '');
    }));
  });

  /* =========================================================
     1장 — 확인한 점 관측소
     ========================================================= */
  (function () {
    const svg = $('#f1-svg'); if (!svg) return;
    const R = [
      { y: 1903, n: 15, who: 'グラム', note: '最初の15個を計算しました。15番目の点の高さは約65。' },
      { y: 1936, n: 1041, who: 'Titchmarsh', note: '1,041個。電卓で確認していた時代です。' },
      { y: 1986, n: 1.5e9, who: 'van de Lune et al.', note: '15億個。コンピュータが本格的に数え始めました。' },
      { y: 2004, n: 1e13, who: 'Gourdon', note: '最初の10兆個を素早く計算しました。ただし誤差まで一つずつ検討した<b>厳密な確認ではありませんでした</b>(中空の点)。10兆番目の点の高さは約2兆4千億。', loose: true },
      { y: 2021, n: 1.24e13, who: 'Platt・Trudgian', note: '<b>高さ3兆まで</b>、約12兆4千億個を厳密に確認。Gourdonよりも高く上がり、誤差まで検討しました。' },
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
      txt(svg, L + 8, 18, '↑ 上へは果てしなく(無限)', { fill: '#c9302c' });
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
        txt(svg, W - 250, 18, '● AbaBotの想像: ' + kor(n), { fill: '#0f8f84', 'font-weight': 700 });
      }
      const r = R[idx];
      set('#f1-n', extra ? kor(r.n * 10 ** extra) : (r.y === 2021 ? '約 ' : '') + kor(r.n));
      set('#f1-who', r.y + ' ' + r.who);
      set('#f1-left', '100% <small>(そのまま)</small>');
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
      { y: '1942', k: 1, show: '0より大きい', who: 'Selberg', note: '初めて「0より大きい割合」が直線上にあることを証明しました。何%かはごくわずかでした。(1914年、Hardyは直線上に点が無限に多く存在することまで示しました。)' },
      { y: '1974', k: 33.3, show: '33.3%', who: 'Levinson', note: '3分の1を超えました。このとき使われた道具(モリファイア、点を「整える」補助関数)が、その後50年間の標準的な道具になります。' },
      { y: '1989', k: 40.88, show: '40.88%', who: 'Conrey', note: 'より精巧な道具で40%を超えました。' },
      { y: '2011', k: 41.05, show: '41.05%', who: 'Bui・Conrey・Young', note: '0.17%p。22年ぶりの進展です。' },
      { y: '2012', k: 41.28, show: '41.28%', who: 'Feng', note: 'さらに0.23%p。ただし、この記録の計算には後に訂正をめぐる議論があったとされています(黄色の点線)。', dash: true },
      { y: '2020', k: 41.67, show: '41.6%', who: 'Pratt・Robles・Zaharescu・Zeindler', note: '「12個中5個より多い」(5/12 ≈ 41.67%)。1974年から46年間で約8%p上昇しました。Anthropicの発表ではこの記録を41.6%と記しています。' },
      { y: '2026-08', k: 67.2, show: '67.2%', who: '公開前の研究用Claude · Anthropic', note: '<b>41.6% → 67.2%、一度に25.6%p。</b> 2回の作業、約60個の補助エージェント、1日半。数学者のConrey・Goldstonが検討し、Lean形式化が検証ツールを通過しました。それでも100%ではなく、この方法でリーマン予想を解けるとは考えていないと発表に記されています。', ai: true },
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
      set('#f2-left', i === 0 ? 'ほぼすべて' : (100 - (r.y === '2020' ? 41.6 : r.k)).toFixed(1).replace(/\.0$/, '') + '%p');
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
      { y: 1950, lo: null, hi: 0.5, note: 'de Bruijn: Λは <b>0.5以下</b>。上側のはさみが初めてできました。下側はまだ何も分かっていません。' },
      { y: 1976, lo: -Infinity, hi: 0.5, note: 'Newman: 下側の端が <b>どこかに存在する</b>ことを示し、「Λは0以上であろう」と予想しました。リーマン予想が真であっても、ぎりぎりで真だという意味です。' },
      { y: 1988, lo: -50, hi: 0.5, note: 'Chowla・Norfolk・Varga: 下側のはさみが初めて <b>−50</b> に立ちました。特別に近接した一組の点(Lehmer対)を利用しています。' },
      { y: 1993, lo: -5.895e-9, hi: 0.5, note: 'Chowla・Odlyzko・Smith・Varga: <b>−0.000000005895</b>。一度で0のすぐ隣まで。' },
      { y: 2009, lo: -5.895e-9, hi: 0.5, hiStrict: true, note: 'Ki・Kim・Lee: 上側は <b>0.5より確実に小さい</b>。ごくわずかですが、初めて0.5から離れました。' },
      { y: 2011, lo: -1.15e-11, hi: 0.5, hiStrict: true, note: 'Sautoy・Gourdon・Demichel: <b>−0.0000000000115</b>。1988年より約4兆倍近づきました。' },
      { y: 2018, lo: 0, hi: 0.5, hiStrict: true, note: '<b>Rogers・Tao: Λ ≥ 0.</b> 下側のはさみが0に届きました。Newmanの予想が定理になりました。' },
      { y: 2019, lo: 0, hi: 0.22, note: 'Polymath15(多くの数学者がインターネットで共同で行った研究):上側 <b>0.22</b>。' },
      { y: 2021, lo: 0, hi: 0.2, note: 'Platt・Trudgian: 上側 <b>0.2</b>。今、はさみは0と0.2の間にあります。' },
    ];
    const W = 640, C = 320, S = 285, AY = 150;
    const pos = x => x === -Infinity ? C - S - 8 : C + Math.sign(x) * Math.log10(1 + Math.abs(x) * 1e12) / 14 * S;
    const fmt = x => x === null ? '不明' : x === -Infinity ? 'どこかに存在' : x === 0 ? '0' :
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
      txt(svg, 24, AY + 44, '← 点が散らばっている側'); txt(svg, W - 150, AY + 44, 'すでに集まっている側 →');
      el('line', { x1: C, x2: C, y1: 20, y2: AY + 6, stroke: '#c9302c', 'stroke-dasharray': '4 4' }, svg);
      txt(svg, C + 6, 30, 'リーマン予想が真ならここ', { fill: '#c9302c' });
      if (lo !== null) {
        const x = pos(lo);
        el('path', { d: `M20,${AY - 60} L${x},${AY - 60} L${x},${AY - 4} L${x - 14},${AY - 4} L${x - 14},${AY - 40} L20,${AY - 40} Z`, fill: '#2458d6', opacity: .85 }, svg);
        txt(svg, 26, AY - 66, '下側のはさみ: ' + fmt(lo), { fill: '#2458d6', 'font-weight': 700 });
      } else txt(svg, 26, AY - 66, '下側のはさみ: まだない', { fill: '#9aa3ad' });
      const xh = pos(hi);
      el('path', { d: `M${W - 20},${AY - 60} L${xh},${AY - 60} L${xh},${AY - 4} L${xh + 14},${AY - 4} L${xh + 14},${AY - 40} L${W - 20},${AY - 40} Z`, fill: closed ? '#e8731a' : '#c9302c', opacity: .85 }, svg);
      txt(svg, W - 200, AY - 66, '上側のはさみ: ' + (e.hiStrict && !closed ? '0.5より小さい' : fmt(hi)), { fill: '#c9302c', 'font-weight': 700 });
      txt(svg, 24, 214, closed ? '仮定: 11月の証明が認められるなら' : e.y + '年基準', { 'font-weight': 700 });
      set('#f3-lo', fmt(lo));
      set('#f3-hi', closed ? '0' : (e.hiStrict ? '0.5未満' : fmt(hi)));
      set('#f3-gap', lo === null || lo === -Infinity ? '?' : closed ? '<b>0 — 閉じた</b>' : (e.hiStrict ? '0.5未満' : String(+(hi - lo).toPrecision(4))));
      set('#f3-msg', closed
        ? (idx === EV.length - 1 ? '11月の証明が学界で認められれば <b>Λ ≤ 0</b>。2018年のRogers・Taoの <b>Λ ≥ 0</b> と合わせて <b>Λ = 0</b> となり、はさみが閉じます。点々は「温める直前」というぎりぎりの位置にあるという意味です。まだ <b>認められれば</b> の段階です。'
          : '年を2021まで動かしてから押してみてください。(今は上側だけ0に動かしてみました。)')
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
