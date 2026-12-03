---
title: 퍼텐셜의 예
title_en: Examples of Potentials
aliases: [퍼텐셜의 예, 퍼텐셜 구하기, 퍼텐셜이 없는 벡터장의 예, examples of potentials]
kind: proposition
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "ℝ² 의 벡터장 (2x + y², 2xy + 3) 과 ℝ³ 의 벡터장 (2xz, z², x² + 2yz) 는 회전이 없고 퍼텐셜 x² + xy² + 3y 와 x²z + yz² 를 갖는다. 벡터장 (−y, x) 는 모든 점에서 회전이 있어 ℝ² 의 어느 공집합 아닌 열린집합에서도 퍼텐셜이 없고 선적분이 경로 독립이 아니다. 회오리 벡터장은 회전이 없지만 퍼텐셜이 없다."
requires: [real-number-arithmetic, real-function-space, open-ball, open-set-in-metric-space, convex-set, continuity-of-maps-into-rn, partial-derivative, riemann-integral, antiderivative-and-integral-of-power, linearity-of-the-integral, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, vortex-vector-field, line-integral-examples, polygonal-connectedness-of-open-sets, path-independent-line-integrals, path-independence-and-potentials, curl-free-vector-field, zero-derivative-on-connected-open-set]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.13 (p.77); 9.3.1소절 Path independent integrals, Example 9.3.7 (p.88); 9.3.3소절 Exercises, Exercise 9.3.1, Exercise 9.3.2 (p.89); 10.6.1소절 Exercises, Exercise 10.6.4 (p.133)"
    checked: original
    note: "출처 Exercise 9.3.1 은 df = x e^{x²+y²} dx + y e^{x²+y²} dy 인 f : ℝ² → ℝ 를 찾게 하고, Exercise 9.3.2 는 df = e^{xy} dx + ω₂ dy 인 연속미분가능한 f 가 있도록 ω₂ 를 찾게 한다. (1)과 (2)는 같은 종류의 계산(성분을 한 변수씩 적분해 퍼텐셜의 후보를 찾고 미분해 확인한다)을 다른 벡터장으로 한 것이다. (4)는 출처 Example 9.3.7 과 같은 사실이다. 출처는 ℝ² ∖ {(0, 0)} 위의 −y/(x² + y²) dx + x/(x² + y²) dy 가 편도함수의 조건을 만족하지만 df = ω 인 f 가 없다는 것을 단위원 위의 적분 2π 로 보인다. (3)의 −y dx + x dy 는 출처 Example 9.2.13 이 원을 한 번과 두 번 도는 경로를 따라 적분하는 일차 미분형식이다. 확인 질문 '(3)의 $F$에 대하여 $B((5, 5), 1)$ 안의 닫힌 곡선열 가운데 선적분이 $0$이 아닌 것을 하나 찾을 수 있는가?'에서 이 벡터장을 닫힌 꺾은선을 따라 적분하는 것은 출처 Exercise 10.6.4 (c)(p.133)가 (−y/2) dx + (x/2) dy 를 원판의 경계를 따라 적분하게 하는 것과 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 퍼텐셜·값(11, 2ab)과 출처 위치(Example 9.2.13, 9.3.7, Exercise 9.3.8–9.3.9)를 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 $\mathbb{R}^3$의 원소 $(x, y)$, $(x, y, z)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, 함수의 $(x, y)$에서의 값을 $g(x, y)$처럼 줄여 쓴다. 벡터장, 그 성분, 선적분과 그 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이며, 경로 독립은 [[path-independent-line-integrals|경로 독립인 선적분]]의 것이다. 연속미분가능한 벡터장과 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이고, 회오리 벡터장과 $U_0$, $\Sigma_a$는 [[vortex-vector-field|회오리 벡터장]]의 것이며, $R_{a,b}$는 [[line-integral-examples|선적분의 예]]의 (5)의 것이다. 곡선열과 "$S$ 안의", "$x$에서 $y$로 가는" 곡선열, 닫힌 곡선열은 [[chain-of-curves|곡선열]]의 것이다.

1. (평면에서 차례로 적분해 찾기) $\mathbb{R}^2$ 위의 사상 $F(x, y) = (2x + y^2,\ 2xy + 3)$에 대하여 다음이 성립한다.
   - (i) $F$는 $\mathbb{R}^2$ 위의 연속미분가능한 벡터장이고 회전이 없다.
   - (ii) $g(x, y) = x^2 + xy^2 + 3y$로 정한 $g$는 $F$의 퍼텐셜이다. 함수 $\mathbb{R}^2 \to \mathbb{R}$가 $F$의 퍼텐셜인 것은 정확히 어떤 실수 $c$에서 그 $(x, y)$에서의 값이 $g(x, y) + c$일 때이다.
   - (iii) $(0, 0)$에서 $(1, 2)$로 가는 모든 곡선열 $\Gamma$에서 $\int_\Gamma F = 11$이다.
2. ($\mathbb{R}^3$에서) $\mathbb{R}^3$ 위의 사상 $F(x, y, z) = (2xz,\ z^2,\ x^2 + 2yz)$에 대하여 다음이 성립한다.
   - (i) $F$는 $\mathbb{R}^3$ 위의 연속미분가능한 벡터장이고 회전이 없다.
   - (ii) $g(x, y, z) = x^2 z + yz^2$로 정한 $g$는 $F$의 퍼텐셜이고 $g(0, 0, 0) = 0$이다. 따라서 [[path-independence-and-potentials|경로 독립과 퍼텐셜]]의 (3)에서 $p = (0, 0, 0)$으로 두고 (i)로 정한 함수, 곧 $x$에서의 값이 $(0, 0, 0)$에서 $x$로 가는 곡선열을 따른 $F$의 선적분인 함수는 $g$와 같다.
3. (회전이 있는 벡터장) $\mathbb{R}^2$ 위의 사상 $F(x, y) = (-y,\ x)$는 연속미분가능한 벡터장이고, 모든 점에서 $\partial_2 F_1 = -1$, $\partial_1 F_2 = 1$이다. 따라서 공집합이 아닌 모든 열린집합 $V \subseteq \mathbb{R}^2$에서 $F|_V$는 퍼텐셜을 갖지 않고 $F|_V$의 선적분은 $V$에서 경로 독립이 아니다. 특히 모든 열린 공 $B \subseteq \mathbb{R}^2$ 안에 $F$의 선적분이 $0$이 아닌 닫힌 곡선열이 있다. $\mathbb{R}^2$에서는 $a$, $b > 0$일 때 $\int_{R_{a,b}} F = 2ab$이다.
4. (회전이 없어도 퍼텐셜이 없다) 회오리 벡터장 $F$는 $U_0$ 위의 회전이 없는 벡터장이지만, $F$에는 $U_0$에서 퍼텐셜이 없고 $F$의 선적분은 $U_0$에서 경로 독립이 아니다. 더 나아가 $V \subseteq U_0$이 열린집합이고 어떤 $a > 0$에서 $\Sigma_a$의 상이 $V$의 부분집합이면, $F|_V$에는 퍼텐셜이 없고 $F|_V$의 선적분은 $V$에서 경로 독립이 아니다.
:::

:::english
1. On $\mathbb{R}^2$, $F(x, y) = (2x + y^2, 2xy + 3)$ is a continuously differentiable curl-free vector field, $g = x^2 + xy^2 + 3y$ is a potential, the potentials are exactly $g + c$, and every chain from $(0, 0)$ to $(1, 2)$ gives $11$.
2. On $\mathbb{R}^3$, $F(x, y, z) = (2xz, z^2, x^2 + 2yz)$ is curl-free with potential $g = x^2 z + yz^2$, and $g(x)$ is the integral of $F$ along any chain from $0$ to $x$.
3. $F(x, y) = (-y, x)$ has $\partial_2 F_1 = -1 \ne 1 = \partial_1 F_2$ everywhere, so on no nonempty open $V \subseteq \mathbb{R}^2$ does $F|_V$ have a potential or path independent line integral; every open ball contains a closed chain with nonzero integral, and $\int_{R_{a,b}} F = 2ab$.
4. The vortex field is curl-free on $U_0$ but has no potential and no path independent line integral there, nor on any open $V \subseteq U_0$ containing the image of some $\Sigma_a$.
:::

## 직관

퍼텐셜 $g$를 찾을 때는 $\partial_1 g = F_1$에서 시작합니다. (1)에서 $F_1 = 2x + y^2$을 $x$에 대해 적분하면 $x^2 + xy^2$이고, 여기에 $y$에만 기대는 함수 $\varphi(y)$를 더한 것이 후보입니다. 그 $y$에 대한 편도함수 $2xy + \varphi'(y)$가 $F_2 = 2xy + 3$이 되어야 하므로 $\varphi'(y) = 3$이고, $\varphi(y) = 3y$로 잡습니다. 이렇게 얻은 후보는 미분해서 정말 퍼텐셜인지 확인합니다. 증명에는 그 확인만 씁니다.

이 계산은 회전이 있으면 막힙니다. $\varphi'(y)$로 남아야 할 것이 $x$에 기대게 되기 때문입니다(아래 반례). 그래서 먼저 회전이 없는지 보는 것이 순서입니다. 그러나 (4)가 보이듯, 회전이 없다는 것만으로 퍼텐셜이 있다고 할 수는 없습니다. 회전이 없다는 것은 점마다의 조건이고, 회오리 벡터장은 원점이 가운데인 정사각형의 둘레 $\Sigma_a$를 따라 적분하면 $0$이 아닙니다.

(3)의 벡터장은 거꾸로 모든 점에서 회전이 있으므로, 아무리 작은 공으로 좁혀도 퍼텐셜이 없습니다. 퍼텐셜이 없다는 것과 경로 독립이 아니라는 것이 연결 열린집합인 공에서는 같은 말이므로, 아무리 작은 공 안에도 선적분이 $0$이 아닌 닫힌 곡선열이 있습니다.

## 증명

:::idea
(1), (2)는 편도함수를 계산해 퍼텐셜의 정의와 회전이 없다는 조건을 확인합니다. (3)은 점마다의 부등식에서 퍼텐셜이 없다는 것을 얻고, 공이 연결 열린집합이라는 것으로 경로 독립이 아니라는 것으로 옮깁니다. (4)는 회오리 벡터장의 진술을 모읍니다.
:::

:::proof
"편도 ($n$)", "회전 ($n$)", "경로 독립 ($n$)", "정리 ($n$)"은 차례로 [[partial-derivative|편도함수와 방향 미분계수]], [[curl-free-vector-field|회전이 없는 벡터장]], [[path-independent-line-integrals|경로 독립인 선적분]], [[path-independence-and-potentials|경로 독립과 퍼텐셜]]의 번호이다. 아래의 함수들은 좌표 함수와 상수함수의 합과 곱으로 쓰이므로, 그 편도함수는 편도 (5)와 (6)의 (i), (ii)로 계산되고, 그것들과 그 편도함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이다.

**1의 증명.** (i) 성분 $F_1 = 2x + y^2$, $F_2 = 2xy + 3$의 편도함수는
$$
\begin{aligned}
&\partial_1 F_1 = 2, \quad \partial_2 F_1 = 2y, \\
&\partial_1 F_2 = 2y, \quad \partial_2 F_2 = 2x
\end{aligned}
$$
이고 모두 연속이므로, 회전 (1)의 (다)에서 (가)로 가는 방향에 의해 $F$는 연속미분가능한 벡터장이다. $\partial_2 F_1 = \partial_1 F_2$이므로 회전 (2)의 (iii)에 의해 $F$는 회전이 없다.

(ii) $\partial_1 g(x, y) = 2x + y^2$, $\partial_2 g(x, y) = 2xy + 3$이므로 [[potential-of-a-vector-field|퍼텐셜]]의 (1)에 의해 $g$는 $F$의 퍼텐셜이다. $\mathbb{R}^2$는 열린집합이고 [[convex-set|볼록집합]]의 (2)의 (i)과 (5)에 의해 연결 부분집합이므로 연결 열린집합이다. 퍼텐셜의 (2)의 (i), (ii)에 의해 퍼텐셜은 정확히 $g$에 상수를 더한 함수들이다.

(iii) [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해 $\int_\Gamma F = g(1, 2) - g(0, 0) = (1 + 4 + 6) - 0 = 11$이다.

**2의 증명.** (i) 성분 $F_1 = 2xz$, $F_2 = z^2$, $F_3 = x^2 + 2yz$의 편도함수는 모두 연속이고
$$
\begin{aligned}
&\partial_2 F_1 = 0 = \partial_1 F_2, \\
&\partial_3 F_1 = 2x = \partial_1 F_3, \\
&\partial_3 F_2 = 2z = \partial_2 F_3
\end{aligned}
$$
이다. 회전 (1)과 (2)의 (iv)에 의해 $F$는 연속미분가능한 벡터장이고 회전이 없다.

(ii) $\partial_1 g = 2xz$, $\partial_2 g = z^2$, $\partial_3 g = x^2 + 2yz$이므로 $g$는 퍼텐셜이고, $g(0, 0, 0) = 0$이다. (1)의 (ii)의 증명과 같이 $\mathbb{R}^3$은 공집합이 아닌 연결 열린집합이고, $F$에 퍼텐셜이 있으므로 정리 (1)에 의해 정리 (3)의 가정이 $p = (0, 0, 0)$에서 맞는다. 정리 (3)의 (iii)에 의해 모든 점 $q$에서 $g(q)$는 그 함수의 $q$에서의 값에 $g(p) = 0$을 더한 것이다.

**3의 증명.** 편도함수는 $\partial_1 F_1 = 0$, $\partial_2 F_1 = -1$, $\partial_1 F_2 = 1$, $\partial_2 F_2 = 0$이고 모두 연속이므로 회전 (1)에 의해 $F$는 연속미분가능한 벡터장이다. $V$가 공집합이 아닌 열린집합이고 $q \in V$이면 $\partial_2 F_1(q) \ne \partial_1 F_2(q)$이므로 회전 (5)에 의해 $F|_V$는 퍼텐셜을 갖지 않는다.

$V$의 점 $q$와 $B(q, r) \subseteq V$인 $r > 0$을 잡자. [[open-ball]]과 볼록집합의 (3), (5)에 의해 $B(q, r)$는 연결 열린집합이고, 앞 문단을 $B(q, r)$에 쓰면 $F|_{B(q, r)}$는 퍼텐셜을 갖지 않으므로 정리 (2)에 의해 그 선적분은 $B(q, r)$에서 경로 독립이 아니다. $F|_V$의 선적분이 $V$에서 경로 독립이라면 경로 독립 (4)에 의해 $(F|_V)|_{B(q, r)} = F|_{B(q, r)}$의 선적분도 경로 독립이어야 하므로, $F|_V$의 선적분은 $V$에서 경로 독립이 아니다. $V = B$로 두면 경로 독립 (1)에 의해 $B$ 안의 닫힌 곡선열 $\Gamma$로 $\int_\Gamma F|_B \ne 0$인 것이 있고, [[properties-of-line-integrals|선적분의 성질]]의 (2)의 (iii)에 의해 $\int_\Gamma F = \int_\Gamma F|_B \ne 0$이다.

마지막으로 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)에 의해 $\int_{R_{a,b}} F$는 $\int_{R_{a,b}} -y\,dx + x\,dy$로 쓰이고, [[line-integral-examples|선적분의 예]]의 (5)에 의해 그 값은 $2ab$이다.

**4의 증명.** 회오리 벡터장의 (1)에 의해 성분 $P$, $Q$가 연속미분가능하므로 회전 (1)에 의해 $F$는 $U_0$ 위의 연속미분가능한 벡터장이고, 회오리 벡터장의 (2)와 회전 (2)의 (iii)에 의해 회전이 없다. 퍼텐셜이 없다는 것은 회오리 벡터장의 (4)이다. 경로 독립이 아니라는 것은 이렇다. $\Sigma_a$의 상이 $V$의 부분집합이면 $\Sigma_a$는 $V$ 안의 닫힌 곡선열이고, 선적분의 성질의 (2)의 (iii)과 회오리 벡터장의 (3)에 의해 $\int_{\Sigma_a} F|_V = \int_{\Sigma_a} F \ne 0$이므로, 경로 독립 (1)에 의해 $F|_V$의 선적분은 $V$에서 경로 독립이 아니다. $V = U_0$이고 $a = 1$이면 앞의 문장이 된다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 의 꺾은선을 따라 직접 적분하기]
(2)의 $F$를 $(0, 0, 0)$, $(1, 0, 0)$, $(1, 1, 0)$, $(1, 1, 1)$을 차례로 잇는 꺾은선을 따라 적분합시다. 첫 선분 위의 점은 $(t, 0, 0)$이고 도함수는 $(1, 0, 0)$이므로 피적분함수는 $F_1(t, 0, 0) = 2t \cdot 0 = 0$입니다. 둘째 선분 위의 점은 $(1, t, 0)$이고 도함수는 $(0, 1, 0)$이므로 피적분함수는 $F_2(1, t, 0) = 0$입니다. 셋째 선분 위의 점은 $(1, 1, t)$이고 도함수는 $(0, 0, 1)$이므로 피적분함수는 $F_3(1, 1, t) = 1 + 2t$이고, 그 적분은 $1 + 1 = 2$입니다([[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)). 합은 $0 + 0 + 2 = 2$이고, 퍼텐셜로 구한 $g(1, 1, 1) - g(0, 0, 0) = 1 + 1 = 2$와 같습니다.
:::

:::counterexample[첫째 성분만 맞는 함수]
$\mathbb{R}^2$ 위의 $F(x, y) = (y,\ 2x)$에 직관의 방법을 써 봅시다. $F_1 = y$를 $x$에 대해 적분하면 $xy$이므로 $h(x, y) = xy$는 $\partial_1 h = F_1$을 만족합니다. 그러나 $\partial_2 h(x, y) = x$이고 $F_2(x, y) = 2x$이므로 $x \ne 0$인 점에서 맞지 않습니다. $h$에 $y$에만 기대는 함수 $\varphi(y)$를 더해 고치려면 $\varphi'(y) = x$여야 하는데, 이것은 $x$에 기댑니다. 실제로 $\partial_2 F_1 = 1$, $\partial_1 F_2 = 2$이어서 모든 점에서 다르므로, [[curl-free-vector-field|회전이 없는 벡터장]]의 (5)에 의해 $F$에는 어느 공집합 아닌 열린집합에서도 퍼텐셜이 없습니다.
:::

## 확인 질문

:::check[(2)의 $F$의 퍼텐셜 가운데 $(1, 1, 1)$에서의 값이 $0$인 것은 무엇인가?]
$g(1, 1, 1) = 1 + 1 = 2$이므로 $(x, y, z)$에서의 값이 $x^2 z + yz^2 - 2$인 함수입니다. 퍼텐셜은 $g$에 상수를 더한 것뿐이므로([[path-independence-and-potentials|경로 독립과 퍼텐셜]]의 (3)의 (iii)) 이것 하나뿐입니다.
:::

:::check[(3)의 $F$에 대하여 $B((5, 5), 1)$ 안의 닫힌 곡선열 가운데 선적분이 $0$이 아닌 것을 하나 찾을 수 있는가?]
$(5, 5)$, $(5.5, 5)$, $(5.5, 5.5)$, $(5, 5.5)$, $(5, 5)$를 차례로 잇는 꺾은선을 봅시다. 네 꼭짓점은 $(5, 5)$에서 거리가 $1$보다 작고 공은 볼록이므로 이 꺾은선은 공 안에 있습니다. 네 선분을 따른 피적분함수는 차례로 $(-5)(0.5)$, $5.5 \cdot 0.5$, $(-5.5)(-0.5)$, $5 \cdot (-0.5)$인 상수이므로 선적분은 $-2.5 + 2.75 + 2.75 - 2.5 = 0.5$입니다. 이 값은 이 정사각형의 넓이 $0.25$의 두 배입니다.
:::
