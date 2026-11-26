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
    const units = [[1e16, '경'], [1e12, '조'], [1e8, '억'], [1e4, '만']];
    n = Math.round(n);
    if (n < 1e4) return n.toLocaleString('ko-KR') + '개';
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
      fb.textContent = good ? '맞았어요! ' + (q.dataset.why || '') : '다시 생각해 볼까요? ' + (q.dataset.hint || '');
    }));
  });

  /* =========================================================
     1장 — 확인한 점 관측소
     ========================================================= */
  (function () {
    const svg = $('#f1-svg'); if (!svg) return;
    const R = [
      { y: 1903, n: 15, who: '그램', note: '처음 15개를 계산했습니다. 15번째 점의 높이는 약 65.' },
      { y: 1936, n: 1041, who: '티치마시', note: '1,041개. 계산기로 확인하던 시절입니다.' },
      { y: 1986, n: 1.5e9, who: '판 더 뤼너 외', note: '15억 개. 컴퓨터가 본격적으로 세기 시작했습니다.' },
      { y: 2004, n: 1e13, who: '고르동', note: '처음 10조 개를 빠르게 계산했습니다. 다만 오차까지 하나하나 따진 <b>엄밀한 확인은 아니었어요</b>(속이 빈 점). 10조 번째 점의 높이는 약 2조 4천억.', loose: true },
      { y: 2021, n: 1.24e13, who: '플랫·트루지안', note: '<b>높이 3조까지</b>, 약 12조 4천억 개를 엄밀히 확인. 고르동보다 더 높이 올라갔고, 오차까지 따졌습니다.' },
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
      txt(svg, L + 8, 18, '↑ 위로는 끝없이 (무한)', { fill: '#c9302c' });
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
        txt(svg, W - 250, 18, '● 주판봇 상상: ' + kor(n), { fill: '#0f8f84', 'font-weight': 700 });
      }
      const r = R[idx];
      set('#f1-n', extra ? kor(r.n * 10 ** extra) : (r.y === 2021 ? '약 ' : '') + kor(r.n));
      set('#f1-who', r.y + ' ' + r.who);
      set('#f1-left', '100% <small>(그대로)</small>');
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
      { y: '1942', k: 1, show: '0보다 큼', who: '셀베르그', note: '처음으로 "0보다 큰 비율"이 줄 위에 있다고 증명했습니다. 몇 %인지는 아주 작았어요. (1914년 하디는 줄 위에 점이 끝없이 많다는 것까지 보였습니다.)' },
      { y: '1974', k: 33.3, show: '33.3%', who: '레빈슨', note: '3분의 1을 넘겼습니다. 이때 쓴 도구(몰리파이어, 점들을 "다듬는" 보조 함수)가 이후 50년 동안의 표준 도구가 됩니다.' },
      { y: '1989', k: 40.88, show: '40.88%', who: '콘리', note: '더 정교한 도구로 40%를 넘겼습니다.' },
      { y: '2011', k: 41.05, show: '41.05%', who: '부이·콘리·영', note: '0.17%p. 22년 만의 진전입니다.' },
      { y: '2012', k: 41.28, show: '41.28%', who: '펑', note: '0.23%p 더. 다만 이 기록의 계산에는 뒤에 정정 논의가 있었던 것으로 알려져 있습니다(노란 점선).', dash: true },
      { y: '2020', k: 41.67, show: '41.6%', who: '프랫·로블레스·자하레스쿠·자인들러', note: '"12개 중 5개보다 많다"(5/12 ≈ 41.67%). 1974년부터 46년 동안 약 8%p 올랐습니다. 앤트로픽 발표는 이 기록을 41.6%로 적었어요.' },
      { y: '2026-08', k: 67.2, show: '67.2%', who: '공개 전 연구용 클로드 · 앤트로픽', note: '<b>41.6% → 67.2%, 한 번에 25.6%p.</b> 두 차례 작업, 약 60개 보조 에이전트, 하루 반. 수학자 콘리·골드스턴이 검토했고 Lean 형식화가 검증 도구를 통과했습니다. 그래도 100%는 아니고, 이 방법으로 리만 가설을 풀 수 있으리라 보지 않는다고 발표에 적혀 있습니다.', ai: true },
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
      set('#f2-left', i === 0 ? '거의 전부' : (100 - (r.y === '2020' ? 41.6 : r.k)).toFixed(1).replace(/\.0$/, '') + '%p');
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
      { y: 1950, lo: null, hi: 0.5, note: '드 브라윈: Λ는 <b>0.5 이하</b>. 위쪽 집게가 처음 생겼습니다. 아래쪽은 아직 아무것도 몰라요.' },
      { y: 1976, lo: -Infinity, hi: 0.5, note: '뉴먼: 아래쪽 끝이 <b>어딘가 있다</b>는 것을 보이고, "Λ는 0 이상일 것"이라고 추측했습니다. 리만 가설이 참이라도 아슬아슬하게 참이라는 뜻이에요.' },
      { y: 1988, lo: -50, hi: 0.5, note: '초르다스·노퍽·바르가: 아래쪽 집게가 <b>−50</b>에 처음 섰습니다. 유난히 바짝 붙은 점 한 쌍(레머 쌍)을 이용했어요.' },
      { y: 1993, lo: -5.895e-9, hi: 0.5, note: '초르다스·오들리즈코·스미스·바르가: <b>−0.000000005895</b>. 한 번에 0 바로 옆까지.' },
      { y: 2009, lo: -5.895e-9, hi: 0.5, hiStrict: true, note: '기·김·이: 위쪽은 <b>0.5보다 확실히 작다</b>. 아주 조금이지만 처음으로 0.5에서 떨어졌습니다.' },
      { y: 2011, lo: -1.15e-11, hi: 0.5, hiStrict: true, note: '사우테르·고르동·드미셸: <b>−0.0000000000115</b>. 1988년보다 약 4조 배 가까워졌습니다.' },
      { y: 2018, lo: 0, hi: 0.5, hiStrict: true, note: '<b>로저스·타오: Λ ≥ 0.</b> 아래쪽 집게가 0에 닿았습니다. 뉴먼의 추측이 정리가 되었어요.' },
      { y: 2019, lo: 0, hi: 0.22, note: 'Polymath15(여러 수학자가 인터넷으로 함께 한 공동 연구): 위쪽 <b>0.22</b>.' },
      { y: 2021, lo: 0, hi: 0.2, note: '플랫·트루지안: 위쪽 <b>0.2</b>. 지금 집게는 0과 0.2 사이에 있습니다.' },
    ];
    const W = 640, C = 320, S = 285, AY = 150;
    const pos = x => x === -Infinity ? C - S - 8 : C + Math.sign(x) * Math.log10(1 + Math.abs(x) * 1e12) / 14 * S;
    const fmt = x => x === null ? '모름' : x === -Infinity ? '어딘가 있음' : x === 0 ? '0' :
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
      txt(svg, 24, AY + 44, '← 점들이 흩어진 쪽'); txt(svg, W - 150, AY + 44, '이미 모인 쪽 →');
      el('line', { x1: C, x2: C, y1: 20, y2: AY + 6, stroke: '#c9302c', 'stroke-dasharray': '4 4' }, svg);
      txt(svg, C + 6, 30, '리만 가설이 참이면 여기', { fill: '#c9302c' });
      if (lo !== null) {
        const x = pos(lo);
        el('path', { d: `M20,${AY - 60} L${x},${AY - 60} L${x},${AY - 4} L${x - 14},${AY - 4} L${x - 14},${AY - 40} L20,${AY - 40} Z`, fill: '#2458d6', opacity: .85 }, svg);
        txt(svg, 26, AY - 66, '아래쪽 집게: ' + fmt(lo), { fill: '#2458d6', 'font-weight': 700 });
      } else txt(svg, 26, AY - 66, '아래쪽 집게: 아직 없음', { fill: '#9aa3ad' });
      const xh = pos(hi);
      el('path', { d: `M${W - 20},${AY - 60} L${xh},${AY - 60} L${xh},${AY - 4} L${xh + 14},${AY - 4} L${xh + 14},${AY - 40} L${W - 20},${AY - 40} Z`, fill: closed ? '#e8731a' : '#c9302c', opacity: .85 }, svg);
      txt(svg, W - 200, AY - 66, '위쪽 집게: ' + (e.hiStrict && !closed ? '0.5보다 작다' : fmt(hi)), { fill: '#c9302c', 'font-weight': 700 });
      txt(svg, 24, 214, closed ? '가정: 11월 증명이 인정된다면' : e.y + '년 기준', { 'font-weight': 700 });
      set('#f3-lo', fmt(lo));
      set('#f3-hi', closed ? '0' : (e.hiStrict ? '0.5 미만' : fmt(hi)));
      set('#f3-gap', lo === null || lo === -Infinity ? '?' : closed ? '<b>0 — 닫힘</b>' : (e.hiStrict ? '0.5 미만' : String(+(hi - lo).toPrecision(4))));
      set('#f3-msg', closed
        ? (idx === EV.length - 1 ? '11월 증명이 학계에서 인정되면 <b>Λ ≤ 0</b>. 2018년 로저스·타오의 <b>Λ ≥ 0</b>과 합쳐 <b>Λ = 0</b>으로 집게가 닫힙니다. 점들은 "데우기 직전"의 아슬아슬한 자리에 서 있다는 뜻이에요. 아직은 <b>인정되면</b>입니다.'
          : '연도를 2021까지 옮긴 뒤 눌러 보세요. (지금은 위쪽만 0으로 옮겨 보았어요.)')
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
