"""3부 「초파리의 세 전선」 — 페이지에 나오는 숫자 검산.
실행: python3 code/check_frontiers.py   (필요: mpmath)
모든 항목이 OK면 끝에 ALL OK를 찍는다.
"""
import math, json, pathlib
import mpmath as mp

mp.mp.dps = 30
ROOT = pathlib.Path(__file__).resolve().parent.parent
bad = []


def ok(name, got, want, tol=0):
    good = abs(got - want) <= tol if isinstance(want, (int, float)) else got == want
    print(("OK  " if good else "FAIL"), name, "->", got, "(기대", want, ")")
    if not good:
        bad.append(name)


def N(T):
    """높이 T까지 영점 개수 어림(리만–폰 망골트): T/2π·ln(T/2πe) + 7/8"""
    return T / (2 * math.pi) * math.log(T / (2 * math.pi * math.e)) + 7 / 8


# ---- 1장: 확인한 점의 개수
ok("어림 공식이 정확한 개수와 맞나: N(100) 정확값 29", int(mp.nzeros(100)), 29)
ok("어림 공식 N(100) ≈ 29", round(N(100)), 29, 1)
ok("1903 그램 — 15번째 점의 높이 ≈ 65.1", round(float(mp.zetazero(15).imag), 1), 65.1)
ok("2021 플랫–트루지안: 높이 3조까지의 점 ≈ 12.4조 개", round(N(3e12) / 1e12, 1), 12.4)
# 2004 고르동: 처음 10조 개 → 그 높이는?
lo, hi = 1e11, 1e13
for _ in range(200):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if N(mid) < 1e13 else (lo, mid)
ok("2004 고르동: 10조 번째 점의 높이 ≈ 2.4조 (3조보다 낮다)", round(lo / 1e12, 1), 2.4, 0.05)
ok("1903 → 2021 몇 배: 12.4조 ÷ 15 ≈ 8,000억 배", round(N(3e12) / 15 / 1e11), 8, 0.5)

# ---- 2장: κ (줄 위에 있다고 보장된 점의 최소 비율)
ok("5/12 = 41.67%", round(5 / 12 * 100, 2), 41.67)
ok("레빈슨 1/3 = 33.3%", round(100 / 3, 1), 33.3)
ok("1974 → 2020: 33.3% → 41.6%, 약 8%p", round(41.6 - 33.3, 1), 8.3)
ok("2020 → 2026: 41.6% → 67.2%, 25.6%p", round(67.2 - 41.6, 1), 25.6)
ok("67.2%는 세 개 중 두 개(66.7%)보다 많다", 67.2 > 200 / 3, True)
ok("1974~2020 한 해 평균 상승 ≈ 0.18%p", round((41.6 - 33.3) / (2020 - 1974), 2), 0.18)

# ---- 3장: Λ (드 브라윈–뉴먼 상수) 집게
lower = [(1988, -50), (1993, -5.895e-9), (2011, -1.15e-11), (2018, 0)]
upper = [(1950, 0.5), (2019, 0.22), (2021, 0.2)]
ok("아래쪽 집게는 해마다 커진다", all(a[1] < b[1] for a, b in zip(lower, lower[1:])), True)
ok("위쪽 집게는 해마다 작아진다", all(a[1] > b[1] for a, b in zip(upper, upper[1:])), True)
ok("2021년 집게 사이 거리 = 0.2", 0.2 - 0, 0.2)
ok("1988년 −50에서 2011년 −0.0000000000115까지: 약 4조 배 가까워짐", round(50 / 1.15e-11 / 1e12, 1), 4.3)
ok("−1.15×10⁻¹¹ = −0.0000000000115", f"{-1.15e-11:.13f}", "-0.0000000000115")

# ---- 4장: 간격 무늬
pc = lambda u: 1 - (math.sin(math.pi * u) / (math.pi * u)) ** 2
ok("짝 상관 1−(sin πu/πu)²: 아주 가까우면(0.1) 거의 0", round(pc(0.1), 3), 0.032)
ok("짝 상관: 멀리 떨어지면(3.5) 거의 1", round(pc(3.5), 2), 0.99)
d = json.loads((ROOT / "assets/data.js").read_text(encoding="utf-8").split("=", 1)[1].rstrip(";\n"))
close = lambda xs: sum(x < 0.25 for x in xs) / len(xs)
print("     가까이 붙은 쌍(간격<0.25) 비율 — 영점", round(close(d["zeroSp"]), 3), "GUE", round(close(d["gueSp"]), 3),
      "포아송 기대", round(1 - math.exp(-0.25), 3))
ok("영점은 포아송보다 가까운 쌍이 훨씬 적다", close(d["zeroSp"]) < 0.4 * (1 - math.exp(-0.25)), True)
ok("GUE도 포아송보다 가까운 쌍이 훨씬 적다", close(d["gueSp"]) < 0.4 * (1 - math.exp(-0.25)), True)
ok("자료의 첫 점 높이 14.1347", round(d["zeroGamma"][0], 4), 14.1347)

print("\nALL OK" if not bad else f"\nFAIL: {bad}")
