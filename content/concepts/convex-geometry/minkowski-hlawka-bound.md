---
title: 격자 채우기 밀도의 아래쪽 한계
title_en: A Lower Bound for Lattice Packing Density
aliases: [민코프스키–흘라프카 정리, 에르미트 상수의 아래쪽 한계, 조밀한 격자가 있다, Minkowski–Hlawka theorem, lower bound for lattice packing density, lower bound for Hermite's constant]
kind: theorem
field: convex-geometry
msc: ["11H31", "52C17", "11H50"]
level: undergrad
summary: "부피가 2 보다 작고 원점이 중심인 공에 대하여, 여부피가 1 이면서 그 공 안에 0 이 아닌 점을 갖지 않는 격자가 있다. 이로부터 격자 채우기의 최대 밀도가 2 의 1 − n 제곱 이상임을 얻는다. 격자를 직접 만들지 않고, 유한개의 격자에 걸친 평균으로 증명한다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, floor-function, power-of-a-real-number, real-power, even-and-odd, archimedean-property, prime-number, lattice-in-rn, successive-minima, volume-of-the-n-ball, hermite-constant, lattice-packing-density, lattices-from-lines-modulo-p, counting-and-volume, limit-of-sum-and-product, set-of-primes-is-infinite, densest-lattice-packings-in-low-dimensions]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "6절, Proposition 6.1 과 그 앞의 문단, p.14, 3절, Proposition 3.1, p.9"
    checked: original
    note: "ℝⁿ 의 공 채우기의 밀도가 2·2⁻ⁿ 이상이라는 명제이다. 부피가 2 인 공과 지겔의 평균값 정리를 쓰고, 0 이 아닌 격자점의 개수가 짝수라는 것으로 인수 2 를 얻는다. 짝수라는 생각은 이 항목도 같다. 이 항목은 지겔의 평균값 정리 대신 소수를 법으로 한 유한 개의 격자에 걸친 평균을 쓰고, 부피가 2 보다 작은 공만 다루어 최대 밀도인 상한의 한계를 얻는다. Proposition 3.1 은 공을 더 넣을 수 없는 채우기의 밀도가 2⁻ⁿ 이상이라는 것이다. 확인 질문 '증명에서 개수가 짝수라는 것을 쓰지 않으면 어떤 결론을 얻는가?'의 한계와 수가 같지만, 격자 채우기로 좁히지 않은 말이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 격자와 여부피는 [[lattice-in-rn|ℝⁿ 의 격자]], $\lambda_1$은 [[successive-minima|연속 최소]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $\gamma_n$은 [[hermite-constant|에르미트 상수]], 격자 채우기의 최대 밀도 $\delta_n$은 [[lattice-packing-density|격자 채우기와 채우기 밀도]]의 것이다.

1. (짧은 벡터가 없는 격자) $r > 0$이고 $\kappa_n r^n < 2$이면, $\operatorname{covol}(\mathfrak{L}) = 1$이고 $\lambda_1(\mathfrak{L}) \ge r$인 $\mathbb{R}^n$의 격자 $\mathfrak{L}$이 있다.
2. (아래쪽 한계) 다음이 성립한다.
   $$
   \gamma_n \ge \Bigl(\frac{2}{\kappa_n}\Bigr)^{2/n}, \qquad \delta_n \ge \frac{2}{2^n}
   $$
:::

:::english
$n$ is a natural number. Lattices and covolumes, $\lambda_1$, $\kappa_n$, Hermite's constant $\gamma_n$ and the maximal density $\delta_n$ of lattice packings are as in the corresponding entries.

1. (Lattices without short vectors) If $r > 0$ and $\kappa_n r^n < 2$, then there is a lattice $\mathfrak{L}$ in $\mathbb{R}^n$ with $\operatorname{covol}(\mathfrak{L}) = 1$ and $\lambda_1(\mathfrak{L}) \ge r$.
2. (Lower bounds)
   $$
   \gamma_n \ge \Bigl(\frac{2}{\kappa_n}\Bigr)^{2/n}, \qquad \delta_n \ge \frac{2}{2^n}.
   $$
:::

## 직관

여부피가 $1$인 격자는 부피가 $1$인 칸마다 점이 하나씩 있는 셈이니, 부피가 $V$인 공에는 "평균해서" $V$개쯤의 격자점이 있으리라고 기대할 수 있습니다. 이 말을 정확하게 만드는 방법은 한 격자가 아니라 여러 격자에 걸쳐 평균을 내는 것입니다. 평균이 $2$보다 작으면 $2$개보다 적게 갖는 격자가 있습니다.

그런데 $0$이 아닌 격자점은 $x$와 $-x$가 짝을 이루어 나타납니다. 개수가 짝수이고 $2$보다 작으면 $0$입니다. 공 안에 $0$이 아닌 점이 하나도 없는 격자를 얻은 것입니다.

이 증명은 격자가 있다고만 할 뿐 어떤 격자인지 말해 주지 않습니다. 제비를 뽑아 평균 당첨 금액이 $2$원보다 적다면 $2$원보다 적게 받는 제비가 있다는 것은 알지만, 어느 제비인지는 모르는 것과 같습니다.

## 증명

:::idea
큰 소수 $p$에 대하여 [[lattices-from-lines-modulo-p|소수를 법으로 하는 직선이 정하는 격자]]들을 $p^{-(n-1)/n}$배로 줄이면 여부피가 $1$이 됩니다. 이 유한 개의 격자에 걸쳐 평균을 냅니다.
:::

:::hint
$s = p^{(n-1)/n}$이면 $s^n = p^{n-1}$입니다. 반지름이 $sr$인 공 안의 $0$이 아닌 정수점의 개수를 $s^n$으로 나눈 것은 $p$가 클 때 어떤 수에 가깝습니까?
:::

:::proof
**1의 증명.** $n = 1$이면 $\kappa_1 = 2$이므로 $r < 1$이고, $\mathbb{Z}$가 조건을 만족한다. $n \ge 2$라 하자.

(소수 고르기) $E = B(0, r)$이라 하면 $\operatorname{vol}(E) = \kappa_n r^n < 2$이다. 자연수 $m$마다 $A_m = |\mathbb{Z}^n \cap mE|$로 두면 [[counting-and-volume|격자점의 개수와 부피]]의 (1)에 의해 $\frac{A_m}{m^n}$은 $\kappa_n r^n$으로 수렴한다. $\bigl(\frac{m+1}{m}\bigr)^n$은 $1$로 수렴하므로
$$
\begin{aligned}
&\frac{A_{m+1}}{m^n} \\
&\quad = \frac{A_{m+1}}{(m+1)^n}\Bigl(\frac{m+1}{m}\Bigr)^n
\end{aligned}
$$
도 $\kappa_n r^n$으로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]). 따라서 자연수 $K$가 있어 $m \ge K$이면 $\frac{A_{m+1}}{m^n} < 2$이다. [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $p > r^n$이고 $p > K^2$인 소수 $p$가 있다. $s = p^{(n-1)/n}$으로 둔다. $\frac{n-1}{n} \ge \frac{1}{2}$이므로 $s \ge \sqrt{p} > K$이고, $m = \lfloor s \rfloor$이면 $m \ge K$이다.

(평균) $D = \{x \in \mathbb{Z}^n : 0 < \lVert x \rVert < sr\}$로 두자. 유한집합이다. $r < p^{1/n}$이므로 $sr < p$이고, $x \in D$의 성분은 모두 절댓값이 $p$보다 작다. $x \ne 0$이므로 $x \not\equiv 0 \pmod p$이다. $s < m + 1$이므로 $D \subseteq (m+1)E$이고 $|D| \le A_{m+1}$이다. $p^{n-1}(p - 1) = p^n - p^{n-1} \le p^n - 1$이므로 소수를 법으로 하는 직선이 정하는 격자의 (3)에 의해
$$
\begin{aligned}
|D \cap M| &\le \frac{p-1}{p^n-1}|D| \le \frac{|D|}{p^{n-1}} \\
&= \frac{|D|}{s^n} \le \frac{A_{m+1}}{m^n} < 2
\end{aligned}
$$
인 $M \in \mathcal{M}_p$가 있다.

(짝수) $x \in D \cap M$이면 $-x \in D \cap M$이고 $x \ne -x$이다. 따라서 $|D \cap M|$은 짝수이고, $2$보다 작으므로 $0$이다. 곧 $0$이 아닌 모든 $x \in M$에서 $\lVert x \rVert \ge sr$이다. $\mathfrak{L} = s^{-1}M$으로 두면 $\operatorname{covol}(\mathfrak{L}) = s^{-n}p^{n-1} = 1$이고 $\lambda_1(\mathfrak{L}) \ge r$이다.

**2의 증명.** $\gamma_n < (2/\kappa_n)^{2/n}$이라고 가정하면 $\sqrt{\gamma_n} < r < (2/\kappa_n)^{1/n}$인 실수 $r$이 있다. $\kappa_n r^n < 2$이므로 (1)의 격자 $\mathfrak{L}$에서 $\gamma(\mathfrak{L}) = \lambda_1(\mathfrak{L})^2 \ge r^2 > \gamma_n$이 되어 모순이다. 격자 채우기와 채우기 밀도의 (4)에 의해
$$
\delta_n = \frac{\kappa_n \gamma_n^{n/2}}{4^{n/2}} \ge \frac{\kappa_n}{2^n} \cdot \frac{2}{\kappa_n} = \frac{2}{2^n}
$$
이다.
:::

## 예시와 반례

:::example[낮은 차원에서 견주어 보기]
(2)의 한계는 $n = 1, 2, 3, 4$에서 $1$, $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$입니다. [[densest-lattice-packings-in-low-dimensions|낮은 차원에서 가장 조밀한 격자 채우기]]의 값 $1$, $0.907$, $0.740$, $0.617$보다 $n \ge 2$에서는 많이 작습니다. 이 한계가 힘을 내는 것은 차원이 클 때입니다. $\mathbb{Z}^n$의 밀도는 $n = 11$부터, $\mathfrak{L}(\mathrm{D}_n)$의 밀도는 $n = 26$에서 이미 $2^{1-n}$보다 작습니다.
:::

:::counterexample[짧은 벡터가 있는 여부피 1 의 격자]
(1)이 모든 격자에 대한 말은 아닙니다. $n = 2$이고 $r = 0.79$이면 $\pi r^2 \approx 1.96 < 2$이므로 (1)의 격자가 있습니다. 그러나 여부피가 $1$이고 $(\frac{1}{2}, 0)$과 $(0, 2)$가 정하는 격자에는 노름이 $\frac{1}{2}$인 벡터가 있습니다. (1)은 어떤 격자가 있다는 말입니다.
:::

## 확인 질문

:::check[증명에서 개수가 짝수라는 것을 쓰지 않으면 어떤 결론을 얻는가?]
평균이 $1$보다 작아야 개수가 $0$인 격자를 얻으므로 $\kappa_n r^n < 1$을 가정해야 합니다. 그러면 $\delta_n \ge 2^{-n}$이 됩니다. $x$와 $-x$의 짝이 인수 $2$를 줍니다.
:::

:::check[$n \ge 2$라는 것은 (1)의 증명 어디에 쓰이는가?]
$s = p^{(n-1)/n}$이 $p$와 함께 커진다는 데에 쓰입니다. $n = 1$이면 $s = 1$이라 소수를 키워도 공이 커지지 않고, 격자점의 개수를 부피로 어림할 수 없습니다. 그래서 $n = 1$은 $\mathbb{Z}$로 따로 보았습니다.
:::
