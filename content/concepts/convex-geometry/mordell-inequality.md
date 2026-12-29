---
title: 모델 부등식
title_en: Mordell's Inequality
aliases: [이웃한 차원의 에르미트 상수, 에르미트 상수의 귀납적 한계, 에르미트의 부등식, Mordell inequality, Hermite's inequality]
kind: theorem
field: convex-geometry
msc: ["11H50", "11H31"]
level: undergrad
summary: "쌍대 격자의 가장 짧은 벡터에 수직인 초평면으로 격자를 잘라, n 차원의 에르미트 상수를 n − 1 차원의 에르미트 상수로 위에서 누른다. 되풀이하면 n 차원의 에르미트 상수가 4/3 의 (n − 1)/2 제곱 이하임을 얻는다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, square-root-exists, norm-in-inner-product-space, hermite-constant, real-power, lattice-in-rn, dual-lattice, basis-adapted-to-sublattice-flag, sections-and-projections-of-a-lattice, gauss-reduced-basis-in-the-plane, hermite-constant-in-dimension-three]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Theorem 3.9, pp.36–38"
    checked: original
    note: "(2)의 한계 (4/3)^{(n−1)/2} 을 에르미트 상수의 한 값으로 얻는다. 출처는 가장 짧은 벡터에 수직인 방향으로 격자를 사영해 귀납하고, 이 항목은 쌍대 격자의 가장 짧은 벡터에 수직인 초평면으로 격자를 자른다. 출처의 귀납이 앞뒤 차원의 상수를 잇는 부등식은 μ₁ⁿ ≤ ((4/3)γ_{n−1})^{n−1}·(행렬식) 이고, (1)은 쌍대 격자를 써서 얻는 다른 꼴의 부등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\gamma_n$은 [[hermite-constant|에르미트 상수]]이다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. (모델 부등식) $n \ge 2$이면
   $$
   \gamma_n^{\,n-2} \le \gamma_{n-1}^{\,n-1}
   $$
   이다.
2. (에르미트의 한계) 모든 자연수 $n$에서
   $$
   \gamma_n \le \gamma_2^{\,n-1} = \Bigl(\frac{4}{3}\Bigr)^{(n-1)/2}
   $$
   이다.
:::

:::english
$n$ is a natural number and $\gamma_n$ is Hermite's constant. Real powers of positive numbers are as in the corresponding entry.

1. (Mordell's inequality) If $n \ge 2$, then
   $$
   \gamma_n^{\,n-2} \le \gamma_{n-1}^{\,n-1}.
   $$
2. (Hermite's bound) For every natural number $n$,
   $$
   \gamma_n \le \gamma_2^{\,n-1} = \Bigl(\frac{4}{3}\Bigr)^{(n-1)/2}.
   $$
:::

## 직관

여부피가 $1$인 $n$차원 격자에서 짧은 벡터를 찾고 싶습니다. 차원을 하나 낮추어, 격자를 초평면으로 자른 단면에서 찾아보려 합니다. 단면의 점들이 빽빽할수록 짧은 벡터가 있으니, 여부피가 작은 단면이 좋습니다.

어떤 단면의 여부피가 작을까요? 초평면이 쌍대 격자의 원시 벡터 $w$에 수직이면 단면의 여부피는 바로 $\lVert w \rVert$입니다. 그러니 $w$를 쌍대 격자에서 가장 짧은 것으로 잡습니다. 쌍대 격자도 여부피가 $1$인 $n$차원 격자이므로 $\lVert w \rVert$는 $\sqrt{\gamma_n}$ 이하입니다. $n$차원의 한계를 $w$에 한 번 쓰고 $n - 1$차원의 한계를 단면에 한 번 써서, 두 상수를 잇는 부등식이 나옵니다.

$\gamma_n$이 부등식의 양쪽에 나타나는 것이 묘한 점입니다. $\gamma_n$을 $\gamma_n$의 더 작은 거듭제곱으로 누르므로 정리하면 $\gamma_n$만의 한계가 됩니다.

## 증명

:::idea
$\mathfrak{L}^{*}$의 가장 짧은 벡터 $w$를 잡고 $M = \mathfrak{L} \cap w^\perp$에 $n - 1$차원의 한계를 씁니다.
:::

:::hint
$\operatorname{covol}(\mathfrak{L}^{*}) = \operatorname{covol}(\mathfrak{L})^{-1}$이고, $M$의 여부피는 $\lVert w \rVert\operatorname{covol}(\mathfrak{L})$입니다.
:::

:::proof
**1의 증명.** $\mathfrak{L}$이 [[lattice-in-rn|ℝⁿ 의 격자]]이고 $d = \operatorname{covol}(\mathfrak{L})$이라 하자. [[dual-lattice|쌍대 격자]]의 (2)에 의해 $\operatorname{covol}(\mathfrak{L}^{*}) = d^{-1}$이다. $w$를 $\mathfrak{L}^{*}$의 가장 짧은 벡터라 하면 에르미트 상수의 (1)에 의해
$$
\lVert w \rVert^2 \le \gamma_n d^{-2/n}
$$
이다. [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (3)의 (iii)에 의해 $w$는 $\mathfrak{L}^{*}$의 원시 벡터이다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영의 여부피]]의 (3)의 (i)과 (ii)에 의해 $w^\perp = \{x \in \mathbb{R}^n : \langle x, w \rangle = 0\}$은 $\mathfrak{L}$의 원소로 생성되는 $n - 1$차원 부분공간이고, $M = \mathfrak{L} \cap w^\perp$는 $w^\perp$의 격자이며 그 여부피는 $\lVert w \rVert d$이다. $n - 1 \ge 1$이므로 $M$의 가장 짧은 벡터 $v$가 있고, 에르미트 상수의 (3)에 의해
$$
\lVert v \rVert^2 \le \gamma_{n-1}(\lVert w \rVert d)^{2/(n-1)}
$$
이다. $\lVert w \rVert d \le \gamma_n^{1/2} d^{1 - 1/n} = \gamma_n^{1/2} d^{(n-1)/n}$이고 $v$는 $0$이 아닌 $\mathfrak{L}$의 원소이므로
$$
\begin{aligned}
\lambda_1(\mathfrak{L})^2 &\le \lVert v \rVert^2 \\
&\le \gamma_{n-1}\,\gamma_n^{1/(n-1)}\, d^{2/n}
\end{aligned}
$$
이다. $\mathfrak{L}$은 임의의 격자이므로 에르미트 상수의 (1)의 마지막 문장에 의해 $\gamma_n \le \gamma_{n-1}\gamma_n^{1/(n-1)}$이다. 양변은 양수이므로 $n - 1$제곱하고 $\gamma_n$으로 나누면 $\gamma_n^{n-2} \le \gamma_{n-1}^{n-1}$이다.

**2의 증명.** [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]]의 (4)에 의해 $\gamma_2 = \frac{2}{\sqrt{3}} = \bigl(\frac{4}{3}\bigr)^{1/2}$이므로 등호는 맞다. 부등식을 $n$에 대한 귀납법으로 보인다. 에르미트 상수의 (5)에 의해 $\gamma_1 = 1 = \gamma_2^0$이고, $n = 2$이면 두 변이 같다. $n \ge 3$이고 $\gamma_{n-1} \le \gamma_2^{n-2}$이라 하자. (1)에 의해
$$
\begin{aligned}
\gamma_n^{\,n-2} &\le \gamma_{n-1}^{\,n-1} \\
&\le \gamma_2^{(n-2)(n-1)}
\end{aligned}
$$
이고, 양수의 $\frac{1}{n-2}$제곱을 잡으면 $\gamma_n \le \gamma_2^{n-1}$이다.
:::

## 예시와 반례

:::example[$n = 3$과 $n = 4$에서 두 한계]
$n = 3$이면 (1)은 $\gamma_3 \le \gamma_2^2 = \frac{4}{3} \approx 1.333$입니다. [[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]는 $2^{1/3} \approx 1.260$이므로 등호가 아닙니다. $n = 4$이면 (1)은 $\gamma_4^2 \le \gamma_3^3 = 2$, 곧 $\gamma_4 \le \sqrt{2} \approx 1.414$이고, (2)는 $\gamma_4 \le \bigl(\frac{4}{3}\bigr)^{3/2} \approx 1.540$입니다. 앞 차원의 값을 정확히 알면 (1)이 (2)보다 좋은 한계를 줍니다.
:::

:::counterexample[차원이 큰 곳에서 에르미트의 한계]
(2)의 오른쪽은 $n$이 커지면 거듭제곱으로 커집니다. [[hermite-constant|에르미트 상수]]의 (1)의 $\gamma_n \le n$과 견주면 $n = 10$에서는 $\bigl(\frac{4}{3}\bigr)^{9/2} \approx 3.65$로 (2)가 낫지만, $n = 30$에서는 $\bigl(\frac{4}{3}\bigr)^{29/2} \approx 64.8$로 $30$보다 나쁩니다. (2)가 언제나 더 좋은 한계인 것은 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $n = 2$이면 무엇을 말하는가?]
$\gamma_2^0 \le \gamma_1^1$, 곧 $1 \le 1$입니다. 맞지만 $\gamma_2$에 대해 알려 주는 것이 없습니다. 증명의 마지막 부등식 $\gamma_2 \le \gamma_1\gamma_2$에서도 $\gamma_2$가 지워집니다. 그래서 $\gamma_2$는 따로 구해야 합니다.
:::

:::check[$\mathfrak{L}^{*}$의 가장 짧은 벡터 대신 아무 원시 벡터 $w$를 쓰면 무엇이 달라지는가?]
단면의 여부피가 $\lVert w \rVert\operatorname{covol}(\mathfrak{L})$인 것은 그대로이고 $\lambda_1(\mathfrak{L})^2 \le \gamma_{n-1}(\lVert w \rVert\operatorname{covol}(\mathfrak{L}))^{2/(n-1)}$도 성립합니다. 다만 $\lVert w \rVert$를 $\gamma_n$으로 누를 수 없습니다. 짧은 $w$일수록 좋은 한계를 줍니다.
:::
