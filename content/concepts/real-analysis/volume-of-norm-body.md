---
title: 절댓값의 합이 정하는 볼록체의 부피
title_en: Volume of the Convex Body of a Sum of Absolute Values
aliases: [노름을 누르는 볼록체의 부피, 민코프스키 한계에 쓰는 부피, 마름모의 고차원 부피, volume of the convex body for the norm bound, volume of the cross-polytope]
kind: theorem
field: real-analysis
msc: ["28A75", "52A38", "11H06"]
level: undergrad
summary: "실수 좌표 r 개의 절댓값과 평면 좌표 s 개의 길이의 두 배를 더한 값이 t 이하인 집합의 부피는, n = r + 2s 일 때 2 의 r 제곱과 π/2 의 s 제곱과 t 의 n 제곱을 곱해 n 의 계승으로 나눈 수이다. 실수 좌표와 평면 좌표를 하나씩 더하며 푸비니 정리와 극좌표로 계산한다."
proof: full
requires: [set, subset, function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, nth-root, factorial, definition-of-pi, real-function-space, derivative, riemann-integral, oriented-integral, additivity-of-the-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, power-function-is-continuous, continuity-of-maps-into-rn, euclidean-metric-on-rn, open-ball, rn-identifications-and-concatenation, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-box, iterated-integrals-on-a-box, area-of-a-disc, polar-cylindrical-and-spherical-cubes, lattice-in-rn, minkowski-convex-body-theorem, minkowski-theorem-examples, norm-body]
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The trap box 절, alg-NT/classgrp.tex:472–500 의 그림, 520–531, Lemma [Size of the mousetrap] 과 그 뒤의 물음"
    checked: original
    note: "Lemma 의 값이 이 항목의 (1)이다. 출처는 증명을 적지 않고 'take my word for it' 이라 하며, 바로 뒤의 물음에서 (r₁, r₂) = (2, 0) 과 (0, 1) 인 경우를 확인하게 한다. 그 두 경우가 이 항목의 예시 '마름모와 원판'이다. 그림은 점 (a + b√2, a − b√2) 의 격자 위에 (2, 0) 인 경우의 집합을 그린 것이고, 이 항목의 마지막 예시가 같은 격자를 쓴다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, 집합 C 의 부피 (p.97)"
    checked: original
    note: "출처는 t = n 인 경우의 부피의 값을 적고, 나머지 세부는 다른 책을 보라고 한다. (1)에 t = n 을 넣은 값과 같다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/CanonicalEmbedding/ConvexBody.lean, convexBodySumFactor (365–367줄) 과 convexBodySum_volume (374–425줄)"
    checked: original
    note: "형식 증명은 부피를 exp(−ρ) 의 적분으로 바꾸고 좌표마다의 적분의 곱으로 나눈 뒤 감마함수로 계산한다. 이 항목은 좌표를 하나씩 더하는 귀납으로 유한한 상자 위의 리만 적분만 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 31 의 (b), (c) (p.206)"
    checked: original
    note: "t = 1 인 집합의 부피를 구하는 문제이다. (b)는 평면 좌표를 극좌표로 바꾸어 적분 D_{ℓ,m}(t) 로 쓰고, (c)는 실수 좌표 하나나 평면 좌표 하나를 떼어 내는 두 점화식을 보인 뒤 귀납으로 D_{ℓ,m}(t) 의 값을 얻으라고 한다. 이 항목의 증명도 좌표를 하나씩 더하는 귀납과 원판 위의 극좌표를 쓴다. 이 항목은 극좌표로 한꺼번에 바꾸지 않고 평면 좌표를 더할 때마다 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$r$와 $s$는 $0$ 이상이고 $r + s \ge 1$인 정수이고 $n = r + 2s$이다. 볼록체 $\mathsf{X}_{r,s}(t)$와 늘인 볼록체 $\mathsf{X}_{r,s}^{\lambda}(t)$, 수 $P_\lambda$는 [[norm-body|절댓값의 합이 정하는 볼록체]]의 것이고, 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $\pi$는 [[definition-of-pi|원주율]], $n!$은 [[factorial|계승]]의 것이다.

1. (부피) $0$ 이상인 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\operatorname{vol}\bigl(\mathsf{X}_{r,s}(t)\bigr) \\
   &\quad = 2^r \Bigl(\frac{\pi}{2}\Bigr)^{s} \frac{t^n}{n!}
   \end{aligned}
   $$
   이다.
2. (늘인 볼록체) $\lambda$가 길이 $r + s$인 양수의 열이고 $P_\lambda = 1$이면 $0$ 이상인 모든 실수 $t$에서 $\operatorname{vol}(\mathsf{X}_{r,s}^{\lambda}(t))$도 (1)의 오른쪽과 같다.
3. (부피를 정해 놓고 고르기) 모든 양수 $v$에 대하여 $\operatorname{vol}(\mathsf{X}_{r,s}(t)) = v$인 양수 $t$가 정확히 하나 있고, 그 $t$는
   $$
   t^n = \frac{n!\,v}{2^r}\Bigl(\frac{2}{\pi}\Bigr)^{s}
   $$
   을 만족한다.
:::

:::english
$r$ and $s$ are integers with $r, s \ge 0$ and $r + s \ge 1$, and $n = r + 2s$. The convex body $\mathsf{X}_{r,s}(t)$, the stretched convex body $\mathsf{X}_{r,s}^{\lambda}(t)$ and the number $P_\lambda$ are as in the entry on the convex body of a sum of absolute values; $\operatorname{vol}$, $\pi$ and $n!$ are as in the corresponding entries.

1. (Volume) For every real number $t \ge 0$,
   $$
   \begin{aligned}
   &\operatorname{vol}\bigl(\mathsf{X}_{r,s}(t)\bigr) \\
   &\quad = 2^r \Bigl(\frac{\pi}{2}\Bigr)^{s} \frac{t^n}{n!}.
   \end{aligned}
   $$
2. (Stretched convex bodies) If $\lambda$ is a sequence of positive numbers of length $r + s$ with $P_\lambda = 1$, then $\operatorname{vol}(\mathsf{X}_{r,s}^{\lambda}(t))$ also equals the right-hand side of (1) for every real number $t \ge 0$.
3. (Prescribing the volume) For every positive number $v$ there is exactly one positive $t$ with $\operatorname{vol}(\mathsf{X}_{r,s}(t)) = v$, and this $t$ satisfies
   $$
   t^n = \frac{n!\,v}{2^r}\Bigl(\frac{2}{\pi}\Bigr)^{s}.
   $$
:::

## 직관

$t^n$이 나오는 것은 놀랍지 않습니다. 도형을 $t$배 하면 $n$차원 부피는 $t^n$배가 됩니다. 볼 것은 상수입니다.

좌표가 모두 실수이면 $2^r / r!$입니다. $r!$은 $0$ 이상인 좌표의 합이 $1$ 이하인 점들의 부피가 $1/r!$이라는 데서 오고, $2^r$은 부호를 고르는 방법의 수입니다. 평면 좌표 하나는 실수 좌표 둘의 자리를 차지합니다. 실수 좌표 둘이 $2^2 = 4$를 내는 자리에서 평면 좌표는 $\pi/2$를 냅니다. 원판이 마름모보다 작기 때문입니다.

(3)은 이 부피를 쓰는 방식입니다. 민코프스키 볼록체 정리를 쓰려면 부피가 격자의 여부피의 $2^n$배인 도형이 필요하고, $t$를 알맞게 잡으면 꼭 그 부피가 됩니다.

## 증명

:::idea
마지막에 더한 좌표를 고정한 단면은 같은 꼴의 작은 도형입니다. 단면의 부피를 그 좌표에 대해 적분하면 다음 부피가 나옵니다. 평면 좌표를 더할 때는 원판 위의 적분이 되어 극좌표로 계산합니다.
:::

:::hint
$x \in \mathbb{R}^n$에 평면 좌표 $y \in \mathbb{R}^2$를 이어 붙인 점이 $\mathsf{X}_{r,s+1}(t)$에 드는 것은 $x$가 어떤 도형에 들 때입니까?
:::

:::proof
"볼록체 ($n$)"은 [[norm-body]], "조르당 ($n$)"은 [[jordan-measurable-set]], "푸비니 ($n$)"은 [[fubini-theorem-on-a-box]], "집합 적분 ($n$)"은 [[integral-over-a-jordan-measurable-set]], "낮은 차원 ($n$)"은 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]], "원시함수 ($n$)"은 [[antiderivative-and-integral-of-power]]의 번호이다. $\kappa_{r,s} = 2^r(\pi/2)^s/n!$로 쓴다.

**1의 증명.** $t = 0$이면 $\mathsf{X}_{r,s}(0) = \{0\}$이고 $n \ge 1$이므로 양변이 모두 $0$이다. 아래에서 $t > 0$이고, 앞 단계의 등식은 $0$ 이상인 모든 실수에서 성립하는 것으로 쓴다.

**첫 경우.** $\mathsf{X}_{1,0}(t) = \{ue_1 : -t \le u \le t\}$의 부피는 $2t$이고 $\kappa_{1,0} = 2$이다. $\mathsf{X}_{0,1}(t)$는 $\mathbb{R}^2$에서 반지름이 $\frac{t}{2}$인 닫힌 원판이므로 [[area-of-a-disc|원판의 넓이]]의 (1)에 의해 부피가 $\frac{\pi t^2}{4}$이고 $\kappa_{0,1} = \frac{\pi}{4}$이다.

**실수 좌표 하나 더하기.** $r \ge 1$이고 $(r, 0)$에서 등식이 성립한다고 하자. $B$를 모든 좌표의 절댓값이 $t$ 이하인 $\mathbb{R}^r$의 점 전체의 닫힌 상자, $J = \{ue_1 : -t \le u \le t\} \subseteq \mathbb{R}^1$이라 하자. 볼록체 (3)에 의해 $\mathsf{X}_{r+1,0}(t) \subseteq B \frown J$이다. 볼록체 (4)와 조르당 (1)의 (i)에 의해, $\mathsf{X}_{r+1,0}(t)$의 지시함수를 $B \frown J$로 제한한 함수는 리만 적분가능하고 그 적분은 $\operatorname{vol}(\mathsf{X}_{r+1,0}(t))$이다. $x \in B$와 $ue_1 \in J$에 대하여 $x \frown ue_1 \in \mathsf{X}_{r+1,0}(t)$인 것은 정확히 $\rho_{r,0}(x) \le t - |u|$일 때, 곧 $x \in \mathsf{X}_{r,0}(t - |u|)$일 때이다. $0 \le t - |u| \le t$이므로 $\mathsf{X}_{r,0}(t - |u|) \subseteq B$이다. 따라서 $ue_1$을 고정한 단면은 조르당 가측 집합 $\mathsf{X}_{r,0}(t - |u|)$의 지시함수를 $B$로 제한한 것이고, 조르당 (1)의 (i)과 귀납 가정에 의해 리만 적분가능하며 적분은 $\kappa_{r,0}(t - |u|)^r$이다. 푸비니 (4)의 (iii)과 낮은 차원 (1)의 (iv)에 의해
$$
\begin{aligned}
&\operatorname{vol}(\mathsf{X}_{r+1,0}(t)) \\
&\quad = \int_{-t}^{t} \kappa_{r,0}(t - |u|)^r\,du
\end{aligned}
$$
이다. $[0, t]$에서 $-\frac{1}{r+1}(t - u)^{r+1}$은 $(t - u)^r$의 원시함수이고, $[-t, 0]$에서 $\frac{1}{r+1}(t + u)^{r+1}$은 $(t + u)^r$의 원시함수이다. [[additivity-of-the-integral|구간에 대한 적분의 덧셈]]으로 적분을 $0$에서 나누고 원시함수 (2)를 두 구간에 쓰면, 두 적분은 모두 $\frac{1}{r+1}t^{r+1}$이다. 그러므로 부피는 $\frac{2\kappa_{r,0}}{r+1}t^{r+1}$이고, $\frac{2\kappa_{r,0}}{r+1} = \frac{2^{r+1}}{(r+1)!} = \kappa_{r+1,0}$이다.

첫 경우 $(1, 0)$에서 시작해 귀납하면 모든 자연수 $r$에서 $(r, 0)$의 등식이 성립한다.

**평면 좌표 하나 더하기.** $(r, s)$에서 등식이 성립한다고 하고 $n = r + 2s \ge 1$이라 하자. $\mathbb{R}^{n+2}$의 점을 $x \frown y$($x \in \mathbb{R}^n$, $y \in \mathbb{R}^2$)로 쓰면, $y$는 $(r, s + 1)$에서의 마지막 평면 좌표이고
$$
\rho_{r,s+1}(x \frown y) = \rho_{r,s}(x) + 2\lVert y \rVert
$$
이다. $B$를 모든 좌표의 절댓값이 $t$ 이하인 $\mathbb{R}^n$의 점 전체의 닫힌 상자, $J$를 그런 $\mathbb{R}^2$의 점 전체의 닫힌 상자라 하자. 볼록체 (3)에 의해 $\mathsf{X}_{r,s+1}(t) \subseteq B \frown J$이다. $y \in J$를 고정하자. $2\lVert y \rVert \le t$이면 $x \frown y \in \mathsf{X}_{r,s+1}(t)$인 것은 정확히 $x \in \mathsf{X}_{r,s}(t - 2\lVert y \rVert)$일 때이고, 이 집합은 $B$에 포함된다. $2\lVert y \rVert > t$이면 그런 $x$는 없다. 따라서 단면은 언제나 조르당 가측 집합의 지시함수를 $B$로 제한한 것이고 리만 적분가능하며, 그 적분은 $2\lVert y \rVert \le t$이면 $\kappa_{r,s}(t - 2\lVert y \rVert)^n$, 아니면 $0$이다. $2\lVert y \rVert = t$이면 단면은 $\{0\}$이고 $n \ge 1$이므로 두 식의 값이 모두 $0$이다.

$C = C(0, \frac{t}{2}) \subseteq \mathbb{R}^2$이라 하자. $C \subseteq J$이고, 방금 구한 $y$의 함수는 연속함수 $\kappa_{r,s}(t - 2\lVert y \rVert)^n$을 $C$로 제한한 뒤 $0$으로 늘인 것이다. 앞 단계와 같이 볼록체 (4)와 푸비니 (4)의 (iii)을 쓰고 집합 적분 (1), (5)를 쓰면
$$
\begin{aligned}
&\operatorname{vol}(\mathsf{X}_{r,s+1}(t)) \\
&\quad = \int_{C} \kappa_{r,s}(t - 2\lVert y \rVert)^n\,dy
\end{aligned}
$$
이다. [[polar-cylindrical-and-spherical-cubes|극좌표 입방체]]의 (1)과 (5)를 중심이 $0$이고 반지름이 $\frac{t}{2}$인 원판에 쓴다. 그 원판 입방체의 점의 노름은 첫째 좌표 $w$이고 행렬식도 $w$이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)로 각에 대한 적분을 먼저 하면 $2\pi$가 나오므로, 낮은 차원 (1)의 (iv)와 함께
$$
\begin{aligned}
&\operatorname{vol}(\mathsf{X}_{r,s+1}(t)) \\
&\quad = 2\pi\kappa_{r,s} \int_0^{t/2} (t - 2w)^n w\,dw
\end{aligned}
$$
이다. $w = \frac{1}{2}\bigl(t - (t - 2w)\bigr)$이므로 피적분함수는 $\frac{1}{2}t(t - 2w)^n - \frac{1}{2}(t - 2w)^{n+1}$이고,
$$
-\frac{t(t - 2w)^{n+1}}{4(n + 1)} + \frac{(t - 2w)^{n+2}}{4(n + 2)}
$$
가 그 원시함수이다. 원시함수 (2)에 의해 적분은
$$
\begin{aligned}
&\frac{t^{n+2}}{4(n + 1)} - \frac{t^{n+2}}{4(n + 2)} \\
&\quad = \frac{t^{n+2}}{4(n + 1)(n + 2)}
\end{aligned}
$$
이다. 그러므로 부피는 $\frac{\pi}{2} \cdot \frac{\kappa_{r,s}}{(n+1)(n+2)}t^{n+2}$이고, $(n + 2)! = n!\,(n + 1)(n + 2)$이므로 $t^{n+2}$의 계수는 $\kappa_{r,s+1}$이다.

$r \ge 1$이면 $(r, 0)$에서, $r = 0$이면 첫 경우 $(0, 1)$에서 시작해 $s$에 대하여 귀납하면 모든 $(r, s)$에서 등식이 성립한다.

**2의 증명.** 볼록체 (5)의 (ii)와 (1)이다.

**3의 증명.** $\kappa_{r,s} > 0$이므로 (1)에 의해 조건은 $t^n = v/\kappa_{r,s}$이다. 양수 $v/\kappa_{r,s}$의 양의 $n$제곱근은 정확히 하나 있다([[nth-root|n제곱근]]).
:::

## 예시와 반례

:::example[마름모와 원판]
$(2, 0)$이면 (1)의 값은 $2^2 \cdot \frac{t^2}{2} = 2t^2$입니다. 두 대각선의 길이가 $2t$인 마름모의 넓이와 같습니다. $(0, 1)$이면 $\frac{\pi}{2} \cdot \frac{t^2}{2} = \frac{\pi t^2}{4}$이고, 반지름이 $\frac{t}{2}$인 원판의 넓이입니다.
:::

:::example[두 원뿔로 확인하기]
$\mathsf{X}_{1,1}(1)$은 반지름이 $\frac{1}{2}$이고 높이가 $1$인 원뿔 두 개를 밑면끼리 붙인 도형입니다. 실수 좌표 $u$를 고정한 단면은 넓이가 $\frac{\pi}{4}(1 - |u|)^2$인 원판이므로, 증명과 다른 순서로 적분하면 $2 \cdot \frac{\pi}{4} \cdot \frac{1}{3} = \frac{\pi}{6}$입니다. (1)의 값도 $2 \cdot \frac{\pi}{2} \cdot \frac{1}{3!} = \frac{\pi}{6}$입니다.
:::

:::example[$|x_1^2 - 2x_2^2|$이 작은 점]
$b_1 = (1, 1)$, $b_2 = (\sqrt{2}, -\sqrt{2})$가 정하는 $\mathbb{R}^2$의 격자는 점 $(a + b\sqrt{2}, a - b\sqrt{2})$($a, b \in \mathbb{Z}$)로 이루어지고 여부피는 $2\sqrt{2}$입니다. $\operatorname{vol}(\mathsf{X}_{2,0}(t)) = 2t^2$이 $2^2 \cdot 2\sqrt{2}$가 되게 하면 $t^2 = 4\sqrt{2}$입니다. [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (2)에 의해 이 볼록체에 $0$이 아닌 격자의 점이 있고, 볼록체의 (3)에 의해 그 점에서 $|a^2 - 2b^2| \le \frac{t^2}{4} = \sqrt{2}$입니다. [[minkowski-theorem-examples|민코프스키 정리로 얻는 정수해]]의 예시에서 상자로 얻은 어림 $2\sqrt{2}$의 절반입니다.
:::

## 확인 질문

:::check[$n$이 커지면 $\mathsf{X}_{n,0}(1)$이 그것을 담는 상자에서 차지하는 비율은 어떻게 되는가?]
상자 $\{x : \text{모든 } k \text{에서 } |x_k| \le 1\}$의 부피는 $2^n$이고 $\mathsf{X}_{n,0}(1)$의 부피는 $\frac{2^n}{n!}$이므로 비율은 $\frac{1}{n!}$입니다. $n = 2$이면 절반이지만 $n = 5$이면 $\frac{1}{120}$입니다.
:::

:::check[증명에서 실수 좌표를 먼저 다 더하고 평면 좌표를 나중에 더하는 까닭은 무엇인가?]
$\mathbb{R}^n$의 좌표를 실수 좌표, 평면 좌표의 순서로 늘어놓았기 때문입니다. 새 좌표가 맨 뒤에 붙어야 이어 붙인 벡터 $x \frown y$의 꼴로 쓰고 푸비니 정리를 바로 쓸 수 있습니다. 평면 좌표 뒤에 실수 좌표를 붙이려면 좌표를 맞바꾸는 단계가 더 필요합니다.
:::
