"""4장 대시보드용 자료 만들기 → assets/data.js
실행: python3 code/make_data.py   (필요: mpmath, numpy)

- 실제 리만 영점: 처음 N_ZERO개의 높이(γ)를 mpmath로 계산하고, 평균 간격이 1이 되게 펼친다(unfold).
- 무작위 행렬(GUE): 복소 에르미트 행렬의 고윳값을 반원 법칙으로 펼친다. 가운데 부분만 쓴다.
- 아무렇게나 뿌린 점(포아송)은 브라우저에서 그때그때 만든다.
"""
import json, pathlib
import mpmath as mp
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
N_ZERO = 400
mp.mp.dps = 20


def smooth_count(t):
    """높이 t까지 영점 개수의 매끈한 부분: θ(t)/π + 1"""
    return float(mp.siegeltheta(t) / mp.pi + 1)


gam = [float(mp.zetazero(n).imag) for n in range(1, N_ZERO + 1)]
u = [smooth_count(g) for g in gam]
zero_sp = [round(u[i + 1] - u[i], 4) for i in range(len(u) - 1)]

rng = np.random.default_rng(20261126)
gue_sp = []
for _ in range(6):
    n = 200
    a = rng.normal(size=(n, n)) + 1j * rng.normal(size=(n, n))
    h = (a + a.conj().T) / 2
    ev = np.sort(np.linalg.eigvalsh(h)) / np.sqrt(n)        # 반원 [-2, 2]
    # 반원 법칙의 누적 분포로 펼치기
    def F(x):
        x = np.clip(x / 2, -1, 1)
        return n * (0.5 + (x * np.sqrt(1 - x * x) + np.arcsin(x)) / np.pi)
    w = F(ev * 1.0)
    mid = w[n // 4: 3 * n // 4]
    gue_sp += [round(float(v), 4) for v in np.diff(mid)]

data = {"zeroGamma": [round(g, 6) for g in gam[:60]], "zeroSp": zero_sp, "gueSp": gue_sp,
        "note": f"zeros 1..{N_ZERO} (mpmath), GUE 200x200 x6 bulk, seed 20261126"}
(ROOT / "assets/data.js").write_text("window.RF_DATA = " + json.dumps(data) + ";\n", encoding="utf-8")
print("zeros", len(zero_sp), "mean", round(sum(zero_sp) / len(zero_sp), 3),
      "gue", len(gue_sp), "mean", round(sum(gue_sp) / len(gue_sp), 3))
print("first zero", gam[0], "15th", gam[14])
