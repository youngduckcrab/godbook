---
title: 삼각형의 외접원과 격자의 덮기
title_en: Circumscribed Circles and Covering by a Plane Lattice
aliases: [외접원의 반지름과 격자, 격자점까지의 거리, 2차원 격자의 덮기, circumradius and covering by a plane lattice, covering radius bound in the plane]
kind: lemma
field: convex-geometry
msc: ["52C15", "11H31", "51M04"]
level: undergrad
summary: "2차원 부분공간의 일차독립인 두 벡터와 원점을 꼭짓점으로 하는 삼각형의 외접원의 반지름을 변의 길이로 적고, 그 부분공간의 모든 점에서 이 반지름 이하의 거리에 두 벡터가 정하는 격자의 점이 있음을 보인다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, floor-function, basis, norm-in-inner-product-space, subspace, standard-inner-product, cauchy-schwarz-inequality]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절, covering radius 의 정의와 그 뒤의 문단과 Example, chapter04-dual-fourier.tex:144–183"
    checked: original
    note: "공간의 점에서 격자까지의 거리의 최댓값을 covering radius 로 정한다. 이 항목의 (2)는 평면 격자의 covering radius 가 삼각형의 외접원의 반지름 이하라는 것이다. Example 은 대각선 성분이 1 과 3 인 격자의 covering radius 가 √10/2 라고 적고, 격자에서 가장 먼 점 p 를 중심으로 하는 원을 그린다. v₁ = (1, 0), v₂ = (0, 3) 에서 (1)의 식이 주는 ρ 와 같은 값이고, 확인 질문 '$v_1$과 $v_2$가 수직이면 $o$는 어디에 있는가?'의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $\mathbb{R}^n$의 $2$차원 [[subspace|부분공간]]이며 $v_1, v_2$는 $W$의 [[basis|기저]]이다. 내적은 [[standard-inner-product|표준내적]]이고 [[norm-in-inner-product-space|노름]]은 그 노름이다.
$$
\begin{aligned}
a &= \lVert v_1 \rVert^2, \quad b = \lVert v_2 \rVert^2, \\
e &= \lVert v_1 - v_2 \rVert^2, \\
\Delta &= ab - \langle v_1, v_2 \rangle^2
\end{aligned}
$$
으로 둔다. $v_1, v_2$가 일차독립이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 (3)에 의해 $\Delta > 0$이다.

1. (외접원) $\lVert o \rVert = \lVert o - v_1 \rVert = \lVert o - v_2 \rVert$인 $o \in W$가 정확히 하나 있다. $\rho = \lVert o \rVert$로 두면
   $$
   \rho^2 = \frac{abe}{4\Delta}
   $$
   이다.
2. (덮기) 모든 $x \in W$에 대하여 $\lVert x - (kv_1 + lv_2) \rVert \le \rho$인 정수 $k$, $l$이 있다.
:::

:::english
$n$ is a natural number, $W$ is a two-dimensional subspace of $\mathbb{R}^n$ and $v_1, v_2$ is a basis of $W$. The inner product is the standard one, with its norm. Put
$$
\begin{aligned}
a &= \lVert v_1 \rVert^2, \quad b = \lVert v_2 \rVert^2, \\
e &= \lVert v_1 - v_2 \rVert^2, \\
\Delta &= ab - \langle v_1, v_2 \rangle^2.
\end{aligned}
$$
Since $v_1, v_2$ are linearly independent, $\Delta > 0$ by the Cauchy–Schwarz inequality.

1. (Circumscribed circle) There is exactly one $o \in W$ with $\lVert o \rVert = \lVert o - v_1 \rVert = \lVert o - v_2 \rVert$. With $\rho = \lVert o \rVert$,
   $$
   \rho^2 = \frac{abe}{4\Delta}.
   $$
2. (Covering) For every $x \in W$ there are integers $k$, $l$ with $\lVert x - (kv_1 + lv_2) \rVert \le \rho$.
:::

## 직관

$0$, $v_1$, $v_2$를 꼭짓점으로 하는 삼각형과 그것을 반 바퀴 돌린 삼각형을 이어 붙이면 평행사변형이 되고, 평행사변형을 격자를 따라 늘어놓으면 평면이 덮입니다. 그래서 평면의 어느 점도 격자점을 꼭짓점으로 하는 삼각형 하나에 들어 있습니다. 삼각형 안의 점은 세 꼭짓점 모두에서 멀 수 없습니다. 적어도 한 꼭짓점까지는 외접원의 반지름보다 멀지 않다는 것이 (2)입니다.

(1)의 식은 넓이 $S$로 외접원의 반지름을 적는 식 $\rho = \dfrac{(\text{세 변의 길이의 곱})}{4S}$을 제곱한 것입니다. 여기서 $\Delta = 4S^2$입니다. 부분공간 안의 삼각형에 쓰려고 내적만으로 다시 적었습니다.

## 증명

:::idea
(1)은 $o = sv_1 + tv_2$로 놓고 연립일차방정식을 푸는 것입니다. (2)는 삼각형 안의 점 $p$에서 세 꼭짓점까지의 거리의 제곱을, $p$를 나타내는 계수로 평균 내는 것입니다.
:::

:::hint
$p = t_0 w_0 + t_1 w_1 + t_2 w_2$이고 계수가 $0$ 이상이며 합이 $1$일 때, $t_0\lVert p - w_0 \rVert^2 + t_1\lVert p - w_1 \rVert^2 + t_2\lVert p - w_2 \rVert^2$을 $o$를 써서 전개해 보십시오.
:::

:::proof
$u = \langle v_1, v_2 \rangle$로 쓰자. $e = a + b - 2u$이다.

**1의 증명.** $o \in W$에서 $\lVert o - v_1 \rVert^2 = \lVert o \rVert^2 - 2\langle o, v_1 \rangle + a$이므로 $\lVert o \rVert = \lVert o - v_1 \rVert$인 것은 정확히 $2\langle o, v_1 \rangle = a$일 때이다. 마찬가지로 $\lVert o \rVert = \lVert o - v_2 \rVert$인 것은 정확히 $2\langle o, v_2 \rangle = b$일 때이다. $o = sv_1 + tv_2$로 쓰면 두 조건은
$$
\begin{aligned}
as + ut &= \tfrac{1}{2}a, \\
us + bt &= \tfrac{1}{2}b
\end{aligned}
$$
이다. 계수의 행렬의 행렬식은 $\Delta \ne 0$이므로 해는 하나뿐이고
$$
s = \frac{b(a - u)}{2\Delta}, \qquad t = \frac{a(b - u)}{2\Delta}
$$
이다. 이 해에서
$$
\begin{aligned}
\lVert o \rVert^2 &= s\langle o, v_1 \rangle + t\langle o, v_2 \rangle \\
&= \tfrac{1}{2}(as + bt) \\
&= \frac{ab\,(a + b - 2u)}{4\Delta} \\
&= \frac{abe}{4\Delta}
\end{aligned}
$$
이다.

**2의 증명.** $w_0 = 0$, $w_1 = v_1$, $w_2 = v_2$로 쓰자. 먼저 $p = t_0w_0 + t_1w_1 + t_2w_2$이고 $t_0$, $t_1$, $t_2$가 $0$ 이상이며 합이 $1$이라 하자. (1)에 의해 $\lVert w_i - o \rVert = \rho$이므로
$$
\begin{aligned}
&\lVert p - w_i \rVert^2 \\
&\quad = \lVert p - o \rVert^2 + \rho^2 \\
&\qquad - 2\langle p - o, w_i - o \rangle
\end{aligned}
$$
이다. 양변에 $t_i$를 곱해 $i = 0, 1, 2$에 걸쳐 더한다. $t_0(w_0 - o) + t_1(w_1 - o) + t_2(w_2 - o) = p - o$이므로
$$
\begin{aligned}
&t_0\lVert p - w_0 \rVert^2 + t_1\lVert p - w_1 \rVert^2 \\
&\qquad + t_2\lVert p - w_2 \rVert^2 \\
&\quad = \rho^2 - \lVert p - o \rVert^2 \le \rho^2
\end{aligned}
$$
이다. 세 거리가 모두 $\rho$보다 크면 왼쪽이 $\rho^2$보다 크므로, 어떤 $i$에서 $\lVert p - w_i \rVert \le \rho$이다.

이제 $x \in W$라 하자. $x = sv_1 + tv_2$로 쓰고 $k_0 = \lfloor s \rfloor$, $l_0 = \lfloor t \rfloor$, $p = x - k_0v_1 - l_0v_2 = s'v_1 + t'v_2$로 두면 $0 \le s' < 1$, $0 \le t' < 1$이다. $s' + t' \le 1$이면 $p = (1 - s' - t')w_0 + s'w_1 + t'w_2$이므로 앞의 결과에 의해 $\lVert p - w_i \rVert \le \rho$인 $i$가 있고, $x$는 $k_0v_1 + l_0v_2 + w_i$에서 거리가 $\rho$ 이하이다. $s' + t' > 1$이면 $p' = v_1 + v_2 - p = (1 - s')v_1 + (1 - t')v_2$의 두 계수는 $0$ 이상이고 합이 $1$보다 작다. 따라서 $\lVert p' - w_i \rVert \le \rho$인 $i$가 있고, $p$와 $v_1 + v_2 - w_i$의 거리는 $\lVert w_i - p' \rVert \le \rho$이다. $v_1 + v_2 - w_i$도 $v_1, v_2$의 정수 계수 일차결합이다.
:::

## 예시와 반례

:::example[정사각형과 정삼각형]
$v_1 = (1, 0)$, $v_2 = (0, 1)$이면 $a = b = 1$, $e = 2$, $\Delta = 1$이므로 $\rho^2 = \frac{1}{2}$입니다. $(\frac{1}{2}, \frac{1}{2})$은 모든 정수점에서 거리가 $\frac{1}{\sqrt{2}}$ 이상이므로 (2)의 $\rho$를 더 줄일 수 없습니다. $v_2 = (\frac{1}{2}, \frac{\sqrt{3}}{2})$이면 $a = b = e = 1$이고 $\Delta = \frac{3}{4}$이므로 $\rho^2 = \frac{1}{3}$입니다.
:::

:::counterexample[둔각삼각형의 외접원]
(2)의 $\rho$가 늘 가장 좋은 한계인 것은 아닙니다. $v_1 = (1, 0)$, $v_2 = (3, 1)$이면 $a = 1$, $b = 10$, $e = 5$, $\Delta = 1$이므로 $\rho^2 = \frac{25}{2}$입니다. 그런데 이 두 벡터가 정하는 격자는 $\mathbb{Z}^2$이고, 평면의 모든 점은 어떤 정수점에서 거리가 $\frac{1}{\sqrt{2}}$ 이하입니다. 길쭉한 삼각형을 쓰면 한계가 나빠집니다.
:::

## 확인 질문

:::check[$v_1$과 $v_2$가 수직이면 $o$는 어디에 있는가?]
$u = 0$이면 $\Delta = ab$이므로 $s = t = \frac{1}{2}$이고 $o = \frac{1}{2}(v_1 + v_2)$입니다. $v_1$과 $v_2$를 잇는 변의 가운데 점입니다. $\rho^2 = \frac{e}{4}$이므로 $\rho$는 그 변의 길이의 절반입니다.
:::

:::check[(2)의 증명에서 삼각형이 둔각삼각형이면 고쳐야 하는 곳이 있는가?]
없습니다. 증명은 $p$의 계수가 $0$ 이상이라는 것만 쓰고, $o$가 삼각형 안에 있는지는 쓰지 않습니다. 둔각삼각형에서는 $o$가 삼각형 밖에 있어 $\lVert p - o \rVert$가 $0$이 될 수 없으므로 부등식에 여유가 남습니다.
:::
