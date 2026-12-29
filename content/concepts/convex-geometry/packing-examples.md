---
title: 격자 채우기 밀도의 예
title_en: Examples of Lattice Packing Densities
aliases: [ℤⁿ 의 채우기 밀도, 근 격자의 채우기 밀도, 면심입방 격자, 8차원까지의 밀도 표, packing density of the integer lattice, packing density of root lattices, face-centered cubic lattice]
kind: proposition
field: convex-geometry
msc: ["52C17", "11H31"]
level: undergrad
summary: "정수점의 격자와 근 격자 𝔏(Aₙ), 𝔏(Dₙ) 의 채우기 밀도를 단위공의 부피로 적고 견준다. 3차원에서는 두 근 격자의 밀도가 같고 이것이 격자 채우기의 최대 밀도이며, 4차원부터는 𝔏(Dₙ) 이 𝔏(Aₙ) 보다 조밀하다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, real-power, lattice-packing-density, volume-of-the-n-ball, root-lattices-a-and-d, gram-matrix-of-a-lattice, lattice-examples, densest-lattice-packings-in-low-dimensions, minkowski-hlawka-bound, hermite-constant-in-dimension-four-and-small-unimodular-lattices]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "3절 끝의 ℤⁿ 의 밀도, p.10, 4절의 D_n, p.11"
    checked: original
    note: "정수점에 반지름 1/2 인 공을 놓은 밀도 π^{n/2}/((n/2)! 2ⁿ) 을 적고 분모의 계승 때문에 나쁘다고 적는다. (1)의 식과 같다. 4절에는 D_n 이 n ≥ 3 에서 ℤⁿ 보다 좋다고 적혀 있고, (3)이 이것을 포함한다. n ≥ 6 이면 D_n 이 가장 조밀하지 않다는 말도 있고, 반례 '차원이 크면 좋지 않은 $\\mathfrak{L}(\\mathrm{D}_n)$'과 겹친다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.4절 Lattices over ℤ, continued, Example 6.20 a), b), pp.80–81"
    checked: original
    note: "A_n 의 행렬식이 n + 1 이고 D_n 이 ℤⁿ 에서 지표가 2 라는 것이 (2)의 분모이다. D₃ 과 A₃ 이 등거리 동치라는 말은 예시 '면심입방 격자의 두 모습'에서 쓰는 사실이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\delta(\mathfrak{L})$과 $\delta_n$은 [[lattice-packing-density|격자 채우기와 채우기 밀도]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $\mathfrak{L}(\mathrm{A}_n)$과 $\mathfrak{L}(\mathrm{D}_n)$은 [[root-lattices-a-and-d|근 격자]]의 것이다. $\mathfrak{L}(\mathrm{A}_n)$은 $\mathbb{R}^{n+1}$의 $n$차원 부분공간의 격자이므로, [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (4)의 (iv)로 얻는 등거리 동치인 $\mathbb{R}^n$의 격자의 밀도를 $\delta(\mathfrak{L}(\mathrm{A}_n))$으로 쓴다. 격자 채우기와 채우기 밀도의 (3)에 의해 이 값은 격자를 고르는 방법에 따르지 않는다.

1. (정수점) 모든 자연수 $n$에서 $\delta(\mathbb{Z}^n) = \dfrac{\kappa_n}{2^n}$이다.
2. (근 격자) $n \ge 1$이면 $\delta(\mathfrak{L}(\mathrm{A}_n)) = \dfrac{\kappa_n}{2^{n/2}\sqrt{n+1}}$이고, $n \ge 2$이면 $\delta(\mathfrak{L}(\mathrm{D}_n)) = \dfrac{\kappa_n}{2^{n/2} \cdot 2}$이다.
3. (견주기) $n \ge 3$이면 $\delta(\mathbb{Z}^n) < \delta(\mathfrak{L}(\mathrm{D}_n))$이다. $\delta(\mathfrak{L}(\mathrm{A}_n)) < \delta(\mathfrak{L}(\mathrm{D}_n))$인 것은 $n \ge 4$일 때이고, $n = 3$이면 두 값은 $\delta_3$과 같으며, $n = 2$이면 $\delta(\mathfrak{L}(\mathrm{A}_2)) = \delta_2 > \delta(\mathfrak{L}(\mathrm{D}_2))$이다.
:::

:::english
$\delta(\mathfrak{L})$ and $\delta_n$, $\kappa_n$, and the root lattices $\mathfrak{L}(\mathrm{A}_n)$ and $\mathfrak{L}(\mathrm{D}_n)$ are as in the corresponding entries. Since $\mathfrak{L}(\mathrm{A}_n)$ is a lattice in an $n$-dimensional subspace of $\mathbb{R}^{n+1}$, we write $\delta(\mathfrak{L}(\mathrm{A}_n))$ for the density of a lattice in $\mathbb{R}^n$ isometric to it; the value does not depend on the choice of that lattice.

1. (Integer points) $\delta(\mathbb{Z}^n) = \dfrac{\kappa_n}{2^n}$ for every natural number $n$.
2. (Root lattices) $\delta(\mathfrak{L}(\mathrm{A}_n)) = \dfrac{\kappa_n}{2^{n/2}\sqrt{n+1}}$ for $n \ge 1$, and $\delta(\mathfrak{L}(\mathrm{D}_n)) = \dfrac{\kappa_n}{2^{n/2} \cdot 2}$ for $n \ge 2$.
3. (Comparison) If $n \ge 3$, then $\delta(\mathbb{Z}^n) < \delta(\mathfrak{L}(\mathrm{D}_n))$. We have $\delta(\mathfrak{L}(\mathrm{A}_n)) < \delta(\mathfrak{L}(\mathrm{D}_n))$ when $n \ge 4$; for $n = 3$ both values equal $\delta_3$; and for $n = 2$, $\delta(\mathfrak{L}(\mathrm{A}_2)) = \delta_2 > \delta(\mathfrak{L}(\mathrm{D}_2))$.
:::

## 직관

세 격자의 밀도는 모두 $\kappa_n$에 간단한 수를 곱한 것이므로, 견줄 때는 $\kappa_n$을 지우고 봅니다. $\mathbb{Z}^n$에서 성분의 합이 짝수인 점만 남기면 점의 수가 절반으로 줄지만 가장 가까운 점 사이의 거리는 $1$에서 $\sqrt{2}$로 늘어납니다. 거리가 $\sqrt{2}$배이면 공의 부피는 $2^{n/2}$배입니다. $n \ge 3$이면 얻는 것이 잃는 것보다 큽니다.

모든 값은 차원이 커지면 빠르게 작아집니다. 공이 스스로 작아지는 탓이 큽니다. 변의 길이가 $2$인 정육면체에 꼭 맞게 든 단위공의 부피의 몫이 $\frac{\kappa_n}{2^n}$이고, 차원이 높아지면 정육면체의 부피는 대부분 모서리 쪽에 있습니다.

## 증명

:::idea
각 격자의 $\lambda_1$과 여부피를 정의의 식에 넣습니다.
:::

:::hint
근 격자에서는 $\bigl(\frac{1}{2}\lambda_1\bigr)^n = \bigl(\frac{\sqrt{2}}{2}\bigr)^n = 2^{-n/2}$입니다.
:::

:::proof
**1의 증명.** [[lattice-examples|격자의 예]]의 (1)에 의해 $\lambda_1(\mathbb{Z}^n) = 1$이고 $\operatorname{covol}(\mathbb{Z}^n) = 1$이다.

**2의 증명.** 근 격자의 (3)에 의해 두 격자의 가장 짧은 벡터의 노름은 $\sqrt{2}$이고, 여부피는 그 (2)에 의해 $\sqrt{n+1}$과 $2$이다. 격자의 그람 행렬의 (4)의 (v)에 의해 등거리 동치인 격자로 바꾸어도 여부피와 가장 짧은 벡터의 노름은 그대로이다. $\bigl(\frac{\sqrt{2}}{2}\bigr)^n = 2^{-n/2}$을 넣으면 적은 식이다.

**3의 증명.** $\dfrac{\delta(\mathfrak{L}(\mathrm{D}_n))}{\delta(\mathbb{Z}^n)} = 2^{n/2 - 1}$이고 $n \ge 3$이면 $1$보다 크다. $\dfrac{\delta(\mathfrak{L}(\mathrm{D}_n))}{\delta(\mathfrak{L}(\mathrm{A}_n))} = \dfrac{\sqrt{n+1}}{2}$은 $n \ge 4$이면 $1$보다 크고, $n = 3$이면 $1$이며, $n = 2$이면 $1$보다 작다. [[densest-lattice-packings-in-low-dimensions|낮은 차원에서 가장 조밀한 격자 채우기]]의 (3)에 의해 $\delta(\mathfrak{L}(\mathrm{D}_3)) = \delta_3$이다. $\delta(\mathfrak{L}(\mathrm{A}_2)) = \frac{\pi}{2\sqrt{3}} = \frac{\pi}{\sqrt{12}}$이고 이것은 같은 항목의 (2)의 $\delta_2$이다.
:::

## 예시와 반례

:::example[$8$차원까지의 표]
소수점 아래 넷째 자리까지 반올림한 값입니다. 마지막 칸은 [[minkowski-hlawka-bound|격자 채우기 밀도의 아래쪽 한계]]의 $2^{1-n}$입니다.

| $n$ | $\mathbb{Z}^n$ | $\mathfrak{L}(\mathrm{A}_n)$ | $\mathfrak{L}(\mathrm{D}_n)$ | $2^{1-n}$ |
|---|---|---|---|---|
| $1$ | $1$ | $1$ | | $1$ |
| $2$ | $0.7854$ | $0.9069$ | $0.7854$ | $0.5$ |
| $3$ | $0.5236$ | $0.7405$ | $0.7405$ | $0.25$ |
| $4$ | $0.3084$ | $0.5517$ | $0.6169$ | $0.125$ |
| $5$ | $0.1645$ | $0.3799$ | $0.4653$ | $0.0625$ |
| $6$ | $0.0807$ | $0.2442$ | $0.3230$ | $0.0313$ |
| $7$ | $0.0369$ | $0.1476$ | $0.2088$ | $0.0156$ |
| $8$ | $0.0159$ | $0.0846$ | $0.1268$ | $0.0078$ |

$2$차원에서 $\mathbb{Z}^2$과 $\mathfrak{L}(\mathrm{D}_2)$의 값이 같은 것은 $\mathfrak{L}(\mathrm{D}_2)$가 $(1, 1)$, $(1, -1)$이 정하는 정사각 격자이기 때문입니다.
:::

:::example[면심입방 격자의 두 모습]
$\mathfrak{L}(\mathrm{D}_3)$은 정육면체의 꼭짓점과 면의 가운데에 점을 놓은 배치이고, 결정학에서 면심입방 격자라고 부르는 것입니다. 정육면체를 변의 길이가 $2$인 $[0, 2]^3$으로 잡으면 면의 가운데는 $(1, 1, 0)$ 같은 점입니다. $\mathfrak{L}(\mathrm{A}_3)$은 [[root-lattices-a-and-d|근 격자]]의 (5)에 의해 이것과 등거리 동치입니다. $\mathfrak{L}(\mathrm{A}_3)$에서 $\alpha_1$, $\alpha_2$가 정하는 $\mathfrak{L}(\mathrm{A}_2)$는 육각 격자와 등거리 동치이므로, 같은 배치를 육각 격자의 층을 쌓은 것으로도 볼 수 있습니다.
:::

:::counterexample[차원이 크면 좋지 않은 $\mathfrak{L}(\mathrm{D}_n)$]
$\mathfrak{L}(\mathrm{D}_n)$이 모든 차원에서 가장 조밀한 것은 아닙니다. $n = 26$이면 $\delta(\mathfrak{L}(\mathrm{D}_{26})) < 2^{-25} \le \delta_{26}$이므로 더 조밀한 격자가 있습니다. [[minkowski-hlawka-bound|아래쪽 한계]]의 증명처럼 그 격자가 무엇인지는 이 계산으로 알 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$에서 $\mathfrak{L}(\mathrm{A}_1)$의 밀도는 얼마이고 왜 그런가?]
$\frac{\kappa_1}{\sqrt{2}\sqrt{2}} = 1$입니다. $\mathfrak{L}(\mathrm{A}_1)$은 $(1, -1)$의 정수배 전체이고 $1$차원 격자이므로, 밀도는 다른 $1$차원 격자와 같은 $1$입니다.
:::

:::check[$\delta_5$는 어느 두 수 사이에 있는가?]
표에 의해 $\delta_5 \ge \delta(\mathfrak{L}(\mathrm{D}_5)) \approx 0.465$입니다. [[hermite-constant-in-dimension-four-and-small-unimodular-lattices|4차원의 에르미트 상수와 낮은 차원의 유니모듈러 격자]]의 (2)의 $\gamma_5 \le 2^{2/3}$을 넣으면 $\delta_5 \le \kappa_5 \cdot 2^{-10/3} \approx 0.522$입니다.
:::
