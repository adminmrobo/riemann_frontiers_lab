"""공통 부품 — 1·2부(riemann_hypothesis_lab/build/build.py)의 부품을 3부에 맞게 옮겨 온 것.
3부 규칙: 초파리는 어려운 말(hard), X1·X2·X3는 쉬운 말 풀이(x), 하루·시아·모아는 듣고 묻는다.
박사·주판봇은 대사 없이 응원줄(cheer)에만 나온다.
"""
import html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
E = html.escape
DATE = "2026-11-26"
AUTHOR = '글 · 안상선 (<a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">소개</a>) · (주)M-Robo 대표'
NAME = {"sia": "시아", "moa": "모아", "haru": "하루", "doctor": "박사", "fruitfly": "초파리 연구원", "jupanbot": "주판봇",
        "x1": "X1", "x2": "X2", "x3": "X3"}
P1 = "https://adminmrobo.github.io/riemann_hypothesis_lab/briefing.html"
P2 = "https://adminmrobo.github.io/riemann_hypothesis_lab/part2.html"
P1HOME = "https://adminmrobo.github.io/riemann_hypothesis_lab/"
SITE = "https://adminmrobo.github.io/riemann_frontiers_lab/"

SRC = {
    "ant": "https://www.anthropic.com/research/riemann-zeta",
    "lean": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
    "sa": "https://www.scientificamerican.com/article/anthropic-mathematician-claims-to-prove-riemann-hypothesis-most-famous-problem-in-all-of-math/",
}


def face(k, e="e13"):
    return f'<img src="assets/chars/{k}_{e}.webp" alt="{E(NAME[k])}" loading="lazy" width="160" height="160">'


def talk(lines):
    out = []
    for k, e, t in lines:
        cls = "line"
        if k in ("sia", "moa"):
            cls += " r"
        if k == "fruitfly":
            cls += " hard"
        if k in ("x1", "x2", "x3"):
            cls += " x"
        t = t.replace("<b>", "<strong>").replace("</b>", "</strong>")
        tag = '<i class="say">어려운 말</i>' if k == "fruitfly" else ('<i class="say">쉬운 말로</i>' if k in ("x1", "x2", "x3") else "")
        out.append(f'<div class="{cls}">{face(k, e)}<div class="bub"><b>{E(NAME[k])}{tag}</b>{t}</div></div>')
    return '<div class="talk">' + "".join(out) + '</div>'


def cheer(lines):
    """박사·주판봇의 응원줄 — 대사 없이 동작만"""
    return '<div class="cheer" aria-label="응원줄">' + "".join(
        f'<span>{face(k, e)}<b>{NAME[k]}</b> <em>{t}</em></span>' for k, e, t in lines) + '</div>'


def quiz(q, opts, ok, why, hint="위의 X1·X2·X3 풀이를 다시 볼까요?"):
    b = "".join(f'<button data-ok="{1 if i == ok else 0}">{E(o)}</button>' for i, o in enumerate(opts))
    return f'<div class="quiz" data-why="{E(why)}" data-hint="{E(hint)}"><div class="qq">확인 퀴즈 · {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div></div>'


def kpi(label, id_, val="—"):
    return f'<div class="kpi"><small>{label}</small><b id="{id_}">{val}</b></div>'


def stamp(kind, text):
    """초파리의 확인 도장: ok(확인됨) / wait(아직) / check(원문 확인 필요)"""
    lab = {"ok": "확인됨", "wait": "아직", "check": "검토 중"}[kind]
    return f'<div class="stampline"><span class="stamp {kind}">{lab}</span><span>{text}</span></div>'


def oneline(text):
    return f'<div class="sum"><b class="t">X3의 한 줄 정리</b> — {text}</div>'


def more(title, body):
    return f'<details class="abbr more"><summary>더 알고 싶은 분 — {E(title)}</summary>{body}</details>'


def labx(title, body):
    return f'<div class="labx"><h4>연구실에서 본 장면 — {title}</h4>{body}</div>'


def head(title, desc, thumb="frontiers"):
    ld = {"@context": "https://schema.org", "@type": "LearningResource", "name": title, "inLanguage": "ko",
          "author": {"@type": "Person", "name": "안상선", "url": "https://adminmrobo.github.io/who_am_i/who_am_i.html"},
          "educationalLevel": "입문", "dateModified": DATE,
          "about": ["리만 가설", "영점", "드 브라윈–뉴먼 상수", "무작위 행렬", "AI와 수학"]}
    og = f"{SITE}assets/img/{thumb}.webp"
    return f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:type" content="article"><meta property="og:image" content="{og}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="assets/lab.css"><link rel="stylesheet" href="assets/part3.css"><script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script></head><body><div id="prog"></div>'''


def nav(links):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="index.html">초파리의 <i>세 전선</i></a><div class="links">{a}</div></div></nav>'


def cover(cap, img, alt):
    if not (ROOT / "assets/img" / f"{img}.webp").exists():
        return f'<div class="cover"><div class="frame"><figure class="scene pending" style="margin:0"><div class="ph" style="aspect-ratio:16/9"><b>표지 그림 준비 중</b><span>{E(alt)}</span><small>{img}.webp</small></div></figure></div></div>'
    two = (ROOT / "assets/img" / f"{img}@2x.webp").exists()
    ss = f' srcset="assets/img/{img}.webp 1600w, assets/img/{img}@2x.webp 3200w" sizes="(max-width:1100px) 100vw, 1080px"' if two else ""
    return f'''<div class="cover"><div class="frame"><img class="art" src="assets/img/{img}.webp"{ss} alt="{E(alt)}" width="1600" height="900"><span class="cap">{E(cap)}</span></div></div>'''


def scene(name, alt):
    """그림이 아직 없으면 '그림 준비 중' 자리를 낸다. 파일을 assets/img에 넣고 다시 빌드하면 바로 바뀐다."""
    if not (ROOT / "assets/img" / f"{name}.webp").exists():
        return f'<figure class="scene pending"><div class="ph"><b>그림 준비 중</b><span>{E(alt)}</span><small>{name}.webp</small></div></figure>'
    two = (ROOT / "assets/img" / f"{name}@2x.webp").exists()
    src = f' srcset="assets/img/{name}.webp 1200w, assets/img/{name}@2x.webp 2400w" sizes="(max-width:1000px) 100vw, 960px"' if two else ""
    return f'<figure class="scene"><img src="assets/img/{name}.webp"{src} alt="{E(alt)}" width="1200" height="800" loading="lazy"><figcaption>{E(alt)}</figcaption></figure>'


REFS = [
    ("Anthropic, Learning more about Claude's mathematical capabilities (2026-08-10, 08-13 개정)", SRC["ant"]),
    ("Lean·Mathlib 커뮤니티 공동 성명 (2026-11-21)", SRC["lean"]),
    ("Scientific American, 알포게 발표 기사 (2026-11-20)", SRC["sa"]),
]
LIT = ("Gram(1903) · Titchmarsh(1936) · van de Lune–te Riele–Winter(1986) · Gourdon(2004) · Platt–Trudgian(2021, 높이 3·10¹²까지) · "
       "Hardy(1914) · Selberg(1942) · Levinson(1974) · Conrey(1989) · Bui–Conrey–Young(2011) · Feng(2012) · Pratt–Robles–Zaharescu–Zeindler(2020) · "
       "de Bruijn(1950) · Newman(1976) · Csordas–Norfolk–Varga(1988) · Csordas–Odlyzko–Smith–Varga(1993) · Ki–Kim–Lee(2009) · "
       "Saouter–Gourdon–Demichel(2011) · Rodgers–Tao(2018) · Polymath15(2019) · Montgomery(1973) · Odlyzko(1987)")

FOOT = f'''<footer><div class="wrap"><p>{AUTHOR}</p>
<p>기준 시점 <b>{DATE}</b>. 숫자는 모두 <code>code/check_frontiers.py</code>로 검산했습니다(mpmath). 4장 대시보드의 점 자료는 <code>code/make_data.py</code>로 직접 계산했습니다. 학계의 정식 인정 절차는 아직 남아 있습니다.</p>
<p>출처: {" · ".join(f'<a href="{u}">{E(t)}</a>' for t, u in REFS)}</p>
<p>연도별 기록 문헌: {E(LIT)}. 원문 대조 상황은 <code>docs/FACT_CHECK.md</code>에 적어 두었습니다.</p>
<p class="hint">표지·장면 그림: 16비트 픽셀아트(젠스파크 제작 예정, 캐릭터 기준 fruitfly-lab-expressions). 참고한 영어 인포그래픽(사용자 제공)은 그대로 싣지 않고 재료로만 썼으며, 원문과 다른 곳은 바로잡았습니다.</p></div></footer>'''
