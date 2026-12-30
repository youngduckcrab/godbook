---
title: n차원 공의 부피
title_en: Volume of the n-Dimensional Ball
aliases: [공의 부피, 단위공의 부피, 고차원 공의 부피, n차원 단위공의 부피 κ_n, volume of the unit ball, volume of an n-ball]
kind: theorem
field: real-analysis
msc: ["28A75", "26B15", "52A38"]
level: undergrad
summary: "ℝⁿ 의 반지름 1 인 닫힌 공의 부피를 κ_n 이라 하면 κ_n 은 κ_{n−2} 의 2π/n 배이다. 여기에서 짝수 차원과 홀수 차원의 값을 구하고, 공이 품는 정육면체로 κ_n 의 아래쪽 어림을 얻는다. 반지름 r 인 공의 부피는 κ_n rⁿ 이다."
proof: full
requires: [set, subset, function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, factorial, finite-product-of-reals, definition-of-pi, bernoulli-inequality, real-function-space, norm-in-inner-product-space, derivative, chain-rule, derivative-of-inverse-function, continuous-function, riemann-integral, antiderivative-and-integral-of-power, euclidean-metric-on-rn, open-ball, rn-identifications-and-concatenation, closed-box-in-rn, jordan-measurable-set, integral-over-a-jordan-measurable-set, volume-under-linear-map, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, iterated-integrals-on-a-box, area-of-a-disc, polar-cylindrical-and-spherical-cubes, convex-set, bounded-convex-set-is-jordan-measurable]
sources:
  - ref: mathlib4-geometry-of-numbers
    loc: "VolumeOfBalls.lean 의 EuclideanSpace.volume_ball (304줄), EuclideanSpace.volume_closedBall (321줄), InnerProductSpace.volume_ball_of_dim_even (356줄), volume_ball_of_dim_odd (368줄), volume_ball_fin_two (391줄), volume_ball_fin_three (401줄)"
    checked: original
    note: "출처는 부피를 √π 의 n 제곱을 Γ(n/2 + 1) 로 나눈 값으로 적고, 짝수 차원 2k 와 홀수 차원 2k + 1 에서 각각 π^k/k! 과 2^{k+1}π^k/(2k + 1)!! 로 다시 적는다. 이중 계승 (2k + 1)!! 은 이 항목의 1 · 3 · … · (2k + 1) 이다. 2 차원과 3 차원의 값은 따로 적혀 있고, 예시 '작은 차원의 값'의 표에도 있다. 형식 증명은 exp(−‖x‖^p) 의 적분과 감마함수로 계산하고, 이 항목은 좌표 두 개를 떼어 내는 점화식으로 유한한 상자 위의 리만 적분만 쓴다."
  - ref: peikert-lattices-in-cryptography
    loc: "Lecture 1, Minkowski's First Theorem 의 증명, lec01 - Introduction.tex:336–341"
    checked: original
    note: "반지름 √n 인 공이 [−1, 1]ⁿ 을 품는다는 것을 쓴다. 이것을 1/√n 배로 줄이면 이 항목의 (4)이다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.1절 Lattice Packings, p.3"
    checked: original
    note: "반지름이 r₁/2 인 n 차원 공의 부피를 (r₁/2)ⁿπ^{n/2}/Γ(n/2 + 1) 로 적는다. 증명은 적지 않는다. (3)의 값을 감마함수로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\pi$는 [[definition-of-pi|원주율]], $m!$은 [[factorial|계승]]의 것이다. 공은 유계이고 [[convex-set|볼록집합]]의 (3)에 의해 볼록이므로 [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (1)에 의해 조르당 가측이다. $\mathbb{R}^n$의 반지름 $1$인 닫힌 공의 부피를
$$
\kappa_n = \operatorname{vol}(C(0, 1))
$$
로 쓴다.

1. (반지름) $p \in \mathbb{R}^n$이고 $r > 0$이면 $\operatorname{vol}(C(p, r)) = \operatorname{vol}(B(p, r)) = \kappa_n r^n$이다.
2. (점화식) $\kappa_1 = 2$, $\kappa_2 = \pi$이고, $n \ge 3$이면
   $$
   \kappa_n = \frac{2\pi}{n}\,\kappa_{n-2}
   $$
   이다.
3. (값) 모든 자연수 $m$에서 $\kappa_{2m} = \dfrac{\pi^m}{m!}$이고, $0$ 이상인 모든 정수 $m$에서
   $$
   \begin{aligned}
   &\kappa_{2m+1} \\
   &\quad = \frac{2^{m+1}\pi^m}{1 \cdot 3 \cdot 5 \cdots (2m + 1)}
   \end{aligned}
   $$
   이다. 분모는 $1$부터 $2m + 1$까지의 홀수를 모두 곱한 것이다.
4. (아래쪽 어림) $\kappa_n \ge \Bigl(\dfrac{2}{\sqrt{n}}\Bigr)^{n}$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the Euclidean metric. The open ball $B(p, r)$, the closed ball $C(p, r)$, Jordan measurability, $\operatorname{vol}$, $\pi$ and $m!$ are as in the corresponding entries. Balls are bounded and convex, hence Jordan measurable. Write
$$
\kappa_n = \operatorname{vol}(C(0, 1))
$$
for the volume of the closed ball of radius $1$ in $\mathbb{R}^n$.

1. (Radius) If $p \in \mathbb{R}^n$ and $r > 0$, then $\operatorname{vol}(C(p, r)) = \operatorname{vol}(B(p, r)) = \kappa_n r^n$.
2. (Recurrence) $\kappa_1 = 2$, $\kappa_2 = \pi$, and for $n \ge 3$
   $$
   \kappa_n = \frac{2\pi}{n}\,\kappa_{n-2}.
   $$
3. (Values) $\kappa_{2m} = \dfrac{\pi^m}{m!}$ for every natural number $m$, and for every integer $m \ge 0$
   $$
   \begin{aligned}
   &\kappa_{2m+1} \\
   &\quad = \frac{2^{m+1}\pi^m}{1 \cdot 3 \cdot 5 \cdots (2m + 1)},
   \end{aligned}
   $$
   where the denominator is the product of all odd numbers from $1$ to $2m + 1$.
4. (Lower bound) $\kappa_n \ge \Bigl(\dfrac{2}{\sqrt{n}}\Bigr)^{n}$.
:::

## 직관

공을 한 좌표씩 썰면 단면의 반지름에 제곱근이 나오고, 차원이 홀수냐 짝수냐에 따라 적분의 모양이 달라집니다. 좌표 둘을 한꺼번에 떼어 내면 사정이 좋아집니다. 떼어 낸 두 좌표는 원판을 이루고, 원판 위에서 극좌표를 쓰면 넓이 요소에서 나온 $w$가 $\sqrt{1 - w^2}$의 미분에 필요한 인자가 됩니다. 그래서 적분이 바로 풀리고 점화식의 $\frac{2\pi}{n}$이 나옵니다.

점화식의 인자는 $n > 2\pi$이면 $1$보다 작습니다. 그래서 $n \ge 7$이면 $\kappa_n$은 두 차원 앞의 값보다 작습니다. 인자 자체도 $0$으로 가므로 $\kappa_n$은 아주 빠르게 $0$으로 갑니다. 차원이 높으면 공은 자기를 담는 정육면체의 아주 작은 부분만 차지합니다. (4)는 거꾸로 공이 품는 정육면체와 견준 것입니다.

## 증명

:::idea
$\mathbb{R}^n$의 점을 $x \frown y$($y \in \mathbb{R}^2$)로 쓰면, $y$를 고정한 단면은 반지름이 $\sqrt{1 - \lVert y \rVert^2}$인 $n - 2$차원 공입니다. 그 부피를 원판 위에서 적분합니다.
:::

:::hint
$g(w) = \sqrt{1 - w^2}$라 할 때 $g^{n}$의 도함수를 구해 보십시오.
:::

:::proof
"유계 볼록 ($n$)"은 [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]], "조르당 ($n$)"은 [[jordan-measurable-set]], "집합 적분 ($n$)"은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 번호이다.

**1의 증명.** $C(p, r)$는 $C(0, 1)$을 $x$에서의 값이 $rx + p$인 사상으로 옮긴 것이다. 이 사상의 선형 부분의 행렬식은 $r^n$이므로 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $\operatorname{vol}(C(p, r)) = \kappa_n r^n$이다. $0 < c < 1$이면 $C(p, cr) \subseteq B(p, r) \subseteq C(p, r)$이므로 조르당 (6)에 의해
$$
\begin{aligned}
c^n \kappa_n r^n &\le \operatorname{vol}(B(p, r)) \\
&\le \kappa_n r^n
\end{aligned}
$$
이다. $c = 1 - \delta$로 두면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $c^n \ge 1 - n\delta$이고, $\delta$는 $1$보다 작은 양수 가운데 마음대로 잡을 수 있으므로 $\operatorname{vol}(B(p, r)) = \kappa_n r^n$이다.

**2의 증명.** $\mathbb{R}^1$에서 $C(0, 1) = \{ue_1 : -1 \le u \le 1\}$이므로 $\kappa_1 = 2$이다. $\kappa_2 = \pi$는 [[area-of-a-disc|원판의 넓이]]의 (1)이다.

$n \ge 3$이라 하고 $k = n - 2 \ge 1$로 두자. $\mathbb{R}^n$의 점을 $x \frown y$($x \in \mathbb{R}^k$, $y \in \mathbb{R}^2$)로 쓰면 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (iii)에 의해 $\lVert x \frown y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다. $S = C(0, 1) \subseteq \mathbb{R}^n$이라 하고 $y$를 고정한 단면을 $S_y$라 하자. $\lVert y \rVert \le 1$이면
$$
\begin{aligned}
&S_y = \{x \in \mathbb{R}^k : \\
&\qquad \lVert x \rVert \le \sqrt{1 - \lVert y \rVert^2}\}
\end{aligned}
$$
이고 $\lVert y \rVert > 1$이면 $S_y = \emptyset$이다. $\lVert y \rVert < 1$이면 (1)에 의해, $\lVert y \rVert = 1$이면 $S_y = \{0\}$이고 $k \ge 1$이므로, $\lVert y \rVert \le 1$인 모든 $y$에서 $\operatorname{vol}(S_y) = \kappa_k\bigl(\sqrt{1 - \lVert y \rVert^2}\bigr)^k$이다.

$a, b \ge 0$이면 $|\sqrt{a} - \sqrt{b}| \le \sqrt{|a - b|}$이므로, $0$ 이상인 연속함수의 제곱근은 연속이다. 모든 성분의 절댓값이 $1$ 이하인 $\mathbb{R}^k$의 점 전체와 $\mathbb{R}^2$의 점 전체의 닫힌 상자를 $R$, $J$라 하면 $S \subseteq R \frown J$이다. $D = C(0, 1) \subseteq \mathbb{R}^2$라 하면 $D \subseteq J$이고, $J$ 위에서 $\operatorname{vol}(S_y)$는 $D$ 위의 연속함수 $\kappa_k(\sqrt{1 - \lVert y \rVert^2})^k$를 $0$으로 늘인 것이다. 유계 볼록 (4)의 (ii)와 집합 적분 (1), (5)에 의해
$$
\kappa_n = \int_D \kappa_k\bigl(\sqrt{1 - \lVert y \rVert^2}\bigr)^k\,dy
$$
이다. [[polar-cylindrical-and-spherical-cubes|극좌표 입방체]]의 (1)과 (5)를 중심이 $0$이고 반지름이 $1$인 원판에 쓴다. 그 원판 입방체의 점의 노름은 첫째 좌표 $w$이고 행렬식도 $w$이다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)로 각에 대한 적분을 먼저 하면 $2\pi$가 나오므로, [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)와 함께
$$
\kappa_n = 2\pi\kappa_k \int_0^1 g(w)^k\,w\,dw
$$
이다. 여기서 $g(w) = \sqrt{1 - w^2}$이다.

$G(w) = -\frac{1}{n}g(w)^n$이 $[0, 1]$에서 $g(w)^k w$의 원시함수임을 보이자. $0 \le w < 1$이면 $g(w) > 0$이고, 양수에서 제곱의 역함수인 제곱근은 $u > 0$에서 미분계수가 $\frac{1}{2\sqrt{u}}$이다([[derivative-of-inverse-function|역함수의 미분]]의 (1)). [[chain-rule|연쇄법칙]]에 의해 $g'(w) = -\frac{w}{g(w)}$이고
$$
\begin{aligned}
G'(w) &= -g(w)^{n-1} \cdot \Bigl(-\frac{w}{g(w)}\Bigr) \\
&= g(w)^{k} w
\end{aligned}
$$
이다. $w = 1$에서는 $G(1) = 0$이고, $0 \le w < 1$이면 $g(w)^2 = (1 - w)(1 + w)$이므로
$$
\begin{aligned}
&\frac{G(w) - G(1)}{w - 1} \\
&\quad = \frac{g(w)^{k}(1 + w)}{n}
\end{aligned}
$$
이다. $k \ge 1$이고 $g$는 연속이며 $g(1) = 0$이므로 이 값은 $w$가 $1$로 갈 때 $0$으로 간다. 곧 $G'(1) = 0 = g(1)^k \cdot 1$이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해 적분은 $G(1) - G(0) = \frac{1}{n}$이고, $\kappa_n = \frac{2\pi}{n}\kappa_{n-2}$이다.

**3의 증명.** $m$에 대한 귀납법을 쓴다. $\kappa_2 = \pi = \frac{\pi^1}{1!}$이고, $\kappa_{2m} = \frac{\pi^m}{m!}$이면 (2)에 의해
$$
\begin{aligned}
\kappa_{2m+2} &= \frac{2\pi}{2m + 2} \cdot \frac{\pi^m}{m!} \\
&= \frac{\pi^{m+1}}{(m + 1)!}
\end{aligned}
$$
이다. 홀수 차원에서는 $m = 0$일 때 $\kappa_1 = 2$로 맞고, $\kappa_{2m+1}$의 식에 $\frac{2\pi}{2m + 3}$을 곱하면 분자에 $2\pi$가, 분모에 다음 홀수 $2m + 3$이 곱해져 $\kappa_{2m+3}$의 식이 된다.

**4의 증명.** 모든 성분의 절댓값이 $\frac{1}{\sqrt{n}}$ 이하인 점 전체의 닫힌 상자를 $Q$라 하자. $x \in Q$이면 $\lVert x \rVert^2 = x_1^2 + \cdots + x_n^2 \le n \cdot \frac{1}{n} = 1$이므로 $Q \subseteq C(0, 1)$이다. $Q$의 모든 변의 길이는 $\frac{2}{\sqrt{n}}$이므로 조르당 (4)와 (6)에 의해 $\kappa_n \ge \bigl(\frac{2}{\sqrt{n}}\bigr)^n$이다.
:::

## 예시와 반례

:::example[작은 차원의 값]
(3)에 넣으면 다음과 같습니다. 셋째 줄은 공이 $[-1, 1]^n$ 꼴의 정육면체에서 차지하는 비율 $\frac{\kappa_n}{2^n}$의 어림값입니다.

| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $\kappa_n$ | $2$ | $\pi$ | $\frac{4}{3}\pi$ | $\frac{\pi^2}{2}$ | $\frac{8\pi^2}{15}$ | $\frac{\pi^3}{6}$ |
| 비율 | $1$ | $0.785$ | $0.524$ | $0.308$ | $0.164$ | $0.081$ |

$n = 3$의 값은 [[polar-cylindrical-and-spherical-cubes|구면좌표로 구한 공의 부피]]와 같습니다.
:::

:::example[부피가 가장 큰 단위공]
$\kappa_5 = \frac{8\pi^2}{15} \approx 5.264$이고 $\kappa_6 \approx 5.168$, $\kappa_7 = \frac{16\pi^3}{105} \approx 4.725$입니다. 홀수 차원에서는 $\frac{2\pi}{5} > 1 > \frac{2\pi}{7}$이므로 $\kappa_5$가 가장 크고, 짝수 차원에서는 $\frac{2\pi}{6} > 1 > \frac{2\pi}{8}$이므로 $\kappa_6$이 가장 큽니다. 따라서 모든 차원에서 $\kappa_5$가 가장 큽니다.
:::

## 확인 질문

:::check[$\kappa_n$의 값 하나만으로 반지름 $2$인 $8$차원 공의 부피를 구하시오.]
(1)과 (3)에 의해 $2^8 \kappa_8 = 256 \cdot \frac{\pi^4}{4!} = \frac{32}{3}\pi^4$입니다.
:::

:::check[증명에서 $n \ge 3$은 어디에 쓰이는가?]
좌표 둘을 떼어 낸 뒤에도 $x$의 자리에 $\mathbb{R}^k$, $k \ge 1$이 남아야 합니다. $\lVert y \rVert = 1$일 때 단면 $\{0\}$의 부피가 $0$이라는 것과 $G'(1) = 0$도 $k \ge 1$에서 나옵니다. $\kappa_0 = 1$로 약속하면 점화식은 $n = 2$에서도 $\kappa_2 = \pi$로 맞지만, 이 사이트의 $\mathbb{R}^n$은 $n \ge 1$일 때만 정의했습니다.
:::
