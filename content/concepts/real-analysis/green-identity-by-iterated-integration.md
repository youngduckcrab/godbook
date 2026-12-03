---
title: 반복 적분으로 보이는 그린 정리의 한 성분
title_en: One Component of Green's Theorem by Iterated Integration
aliases: [세로 단순 영역의 P dx 등식, 가로 단순 영역의 Q dy 등식]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "평면의 열린집합 U 위의 연속미분가능한 함수 P, Q 와 U 에 들어 있는 단순 영역 K 에 대하여, K 가 세로 단순 영역이면 그 경계 곡선열을 따른 P dx 의 적분은 −∂₂P 의 K 위의 적분과 같고, 가로 단순 영역이면 Q dy 의 적분은 ∂₁Q 의 K 위의 적분과 같다. 영역의 적분을 단면을 따라 먼저 적분하는 반복 적분으로 쓰고, 단면마다 미적분의 기본정리를 쓴다."
requires: [real-number-arithmetic, real-function-space, absolute-value, standard-inner-product, open-set-in-metric-space, continuous-map, subspace-and-continuity, composition-of-continuous-maps, continuity-agrees-with-analysis, curves-and-mean-value-inequality, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, chain-rule-along-a-curve, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, simple-regions-in-the-plane]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 (p.129), type III 영역에 대한 Theorem 10.6.4 의 증명 (pp.129–130); 10.5절, Proposition 10.5.8 (p.126); 10.6.1소절 Exercises, Exercise 10.6.4 (p.133)"
    checked: original
    note: "출처의 증명은 type I 영역 U 에서 Proposition 10.5.8 로 ∫_U −∂P/∂y = ∫_a^b ∫_{f(x)}^{g(x)} −∂P/∂y(x, y) dy dx = ∫_a^b P(x, f(x)) dx − ∫_a^b P(x, g(x)) dx 를 얻고, P dx 가 세로 변에서 0 이며 위 그래프의 방향을 바꾸어 ∫_{∂U} P dx = ∫_U −∂P/∂y 를 얻는다. 이어서 U 가 type II 이기도 하므로 같은 방법으로 ∫_U ∂Q/∂x = ∫_c^d (Q(k(y), y) − Q(h(y), y)) dy = ∫_{∂U} Q dy 를 얻는다. 이 항목의 (1)과 (2)가 그 두 계산이고, 출처가 쓰지 않고 넘어간 단계(안쪽 적분에 미적분의 기본정리를 쓰는 것, f(x) = g(x) 인 점)를 적었다. 출처의 type I 은 열린집합 {f(x) < y < g(x)} 로 주어지고 증명이 쓰는 Proposition 10.5.8 은 (a, b) 의 모든 x 에서 f(x) < g(x) 를 가정하며, 이 항목은 닫힌 단순 영역 K 에서 f(x) = g(x) 인 점을 허락한다. 예시 '닫힌 상자 위의 $-y\\,dx$'의 −y dx 는 출처 Exercise 10.6.4 a) (p.133)가 원판의 경계에서 계산하게 하는 −y dx 와 같은 미분형식이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Example 7.2.6, trench_real_analysis.tex:33665–33712"
    checked: original
    note: "예시 '꼭짓점에서 만나는 두 그래프'의 집합은 Trench Example 7.2.6 의 S = {(x, y) : y² ≤ x ≤ y, 0 ≤ y ≤ 1} 의 두 좌표를 맞바꾼 집합이다. Trench 는 그 위에서 xy 의 적분을 두 꼴의 반복 적분으로 계산해 1/24 를 얻고, 이 예시는 P(x, y) = xy 로 두고 −∂₂P 의 적분을 반복 적분으로 계산한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$와 $P(x, y)$의 표기는 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 것이다. 편도함수 $\partial_1 P$, $\partial_2 P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $K \subseteq U$일 때 $\int_K \partial_2 P$는 $\partial_2 P$를 $K$로 제한한 함수의 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]이고, $\int_K \partial_1 Q$도 같다.

$U$를 $\mathbb{R}^2$의 열린집합, $P, Q : U \to \mathbb{R}$를 연속미분가능한 함수라 하자.

1. (세로 단순 영역과 $P\,dx$) $K \subseteq U$가 세로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면, $\partial_2 P$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
   $$
   \int_\Gamma P\,dx = -\int_K \partial_2 P
   $$
   이다.
2. (가로 단순 영역과 $Q\,dy$) $K \subseteq U$가 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면, $\partial_1 Q$를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
   $$
   \int_\Gamma Q\,dy = \int_K \partial_1 Q
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and $P, Q : U \to \mathbb{R}$ continuously differentiable.

1. If $K \subseteq U$ is a vertically simple region with boundary chain $\Gamma$, then $\int_\Gamma P\,dx = -\int_K \partial_2 P$.
2. If $K \subseteq U$ is a horizontally simple region with boundary chain $\Gamma$, then $\int_\Gamma Q\,dy = \int_K \partial_1 Q$.
:::

## 직관

세로 단순 영역을 세로선으로 자르면 단면은 $(x, f(x))$에서 $(x, g(x))$까지의 선분입니다. 그 선분 위에서 $\partial_2 P$를 적분하면, 미적분의 기본정리에 의해 위 끝과 아래 끝의 $P$의 차 $P(x, g(x)) - P(x, f(x))$가 남습니다. 이것을 $x$로 적분한 것이 영역 위의 적분이고, 한편 경계 곡선열 위의 $P\,dx$는 아래 그래프에서 $P(x, f(x))$를, 위 그래프를 거꾸로 가며 $P(x, g(x))$를 빼서 정확히 같은 두 적분의 부호를 바꾼 것입니다([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5)의 (i)). 세로 변에서는 $x$가 변하지 않아 $P\,dx$가 아무것도 보태지 않습니다.

이 증명은 $f$, $g$를 미분하지 않습니다. 단면의 양 끝값만 쓰기 때문입니다. 단면이 한 점이 되는 $x$($f(x) = g(x)$)에서는 양쪽이 모두 $0$이라 따로 문제가 없습니다.

세로 단순 영역에서 $Q\,dy$를 같은 식으로 다루려면 가로선으로 잘라야 하는데, 세로 단순 영역의 가로 단면은 선분 하나가 아닐 수 있습니다. 예를 들어 $0 \le x \le 2$에서 $f(x) = 1 - |x - 1|$, $g(x) = 2$이면 높이 $y = 1/2$의 가로 단면은 $0 \le x \le 1/2$인 선분과 $3/2 \le x \le 2$인 선분 둘입니다. 그래서 이 항목은 영역의 꼴에 맞는 쪽 하나씩만 진술합니다.

## 증명

:::idea
영역의 적분을 반복 적분으로 바꾸고, 단면마다 미적분의 기본정리로 안쪽 적분을 끝값의 차로 바꾼 뒤, 경계 곡선열 위의 적분 공식과 맞춰 봅니다.
:::

:::proof
"단순 ($n$)"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 번호이다.

**연속과 미분.** [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 마지막 문장에 의해 $\partial_1 P$, $\partial_2 P$, $\partial_1 Q$, $\partial_2 Q$는 $U$에서 연속이고, 연속미분가능의 정의와 [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $P$와 $Q$는 $U$의 모든 점에서 미분가능하며, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $P$의 $p \in U$에서의 벡터는 $(\partial_1 P(p), \partial_2 P(p))$이다. $\partial_2 P$를 $K$로 제한한 함수는 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 연속이므로 단순 (3)에 의해 $K$ 위에서 리만 적분가능하다. $\partial_1 Q$도 같다.

**1의 증명.** $(a, b, T, f, g)$를 $K$의 자료라 하자. 단순 (3)의 (i)에 의해 $\int_K \partial_2 P = \int_a^b G_0$이고, $G_0(x)$는 $f(x) < g(x)$이면 $\int_{f(x)}^{g(x)} \partial_2 P(x, y)\,dy$, $f(x) = g(x)$이면 $0$이다.

$x \in [a, b]$에서 $G_0(x) = P(x, g(x)) - P(x, f(x))$임을 보이자. $f(x) = g(x)$이면 양쪽이 $0$이다. $f(x) < g(x)$라 하고 $I = [f(x), g(x)]$ 위의 곡선 $\kappa(y) = (x, 0) + y(0, 1) = (x, y)$를 생각하자. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 $\kappa$는 연속미분가능하고 모든 $y \in I$에서 $\kappa'(y) = (0, 1)$이다. $y \in I$이면 $(x, y) \in K \subseteq U$이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $y$에서의 값이 $P(x, y)$인 실함수 $\ell : I \to \mathbb{R}$는 $I$의 모든 점(끝점 포함)에서 미분가능하고
$$
\begin{aligned}
\ell'(y) &= \bigl\langle (\partial_1 P(x, y), \partial_2 P(x, y)), \\
&\qquad (0, 1) \bigr\rangle \\
&= \partial_2 P(x, y)
\end{aligned}
$$
이다([[standard-inner-product|표준내적]]). $\kappa$는 연속이고 값이 $U$에 있으며 $P$와 $\partial_2 P$는 $U$에서 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 (3)), [[subspace-and-continuity|부분공간 위상과 연속]]의 (3), [[composition-of-continuous-maps|연속함수의 합성]]의 (1), [[continuity-agrees-with-analysis|두 연속의 일치]]의 (3)에 의해 $\ell$과 $y$에서의 값이 $\partial_2 P(x, y)$인 함수는 $I$ 위의 연속함수이다. 뒤의 것은 [[continuous-implies-integrable|연속함수는 적분가능하다]]의 (1)에 의해 리만 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
G_0(x) &= \int_{f(x)}^{g(x)} \partial_2 P(x, y)\,dy \\
&= P(x, g(x)) - P(x, f(x))
\end{aligned}
$$
이다.

단순 (5)에 의해 $x$에서의 값이 $P(x, f(x))$, $P(x, g(x))$인 함수는 리만 적분가능하므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 단순 (5)의 (i)에 의해
$$
\begin{aligned}
\int_K \partial_2 P &= \int_a^b P(x, g(x))\,dx \\
&\quad - \int_a^b P(x, f(x))\,dx \\
&= -\int_\Gamma P\,dx
\end{aligned}
$$
이다.

**2의 증명.** $(c, d, T, f, g)$를 $K$의 자료라 하자. 단순 (3)의 (ii)에 의해 $\int_K \partial_1 Q = \int_c^d H_0$이고, $H_0(y)$는 $f(y) < g(y)$이면 $\int_{f(y)}^{g(y)} \partial_1 Q(x, y)\,dx$, $f(y) = g(y)$이면 $0$이다. $f(y) < g(y)$이면 $[f(y), g(y)]$ 위의 곡선 $x$에서의 값이 $(0, y) + x(1, 0) = (x, y)$인 곡선에 1의 증명과 같이 연쇄법칙을 쓰면, $x$에서의 값이 $Q(x, y)$인 함수의 도함수는 $\langle (\partial_1 Q(x, y), \partial_2 Q(x, y)), (1, 0) \rangle = \partial_1 Q(x, y)$이므로 $H_0(y) = Q(g(y), y) - Q(f(y), y)$이다. $f(y) = g(y)$이면 양쪽이 $0$이다. 단순 (6)의 (i)에 의해
$$
\begin{aligned}
\int_K \partial_1 Q &= \int_c^d Q(g(y), y)\,dy \\
&\quad - \int_c^d Q(f(y), y)\,dy \\
&= \int_\Gamma Q\,dy
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[닫힌 상자 위의 $-y\,dx$]
$a < b$, $c < d$이고 $E$가 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 닫힌 상자, $\Gamma$가 세로 자료 $(a, b, \{a, b\}, c, d)$의 경계 곡선열이라 하자. $U = \mathbb{R}^2$, $P(x, y) = -y$로 두면 $\partial_2 P$는 값이 $-1$인 상수함수이므로 (1)에 의해
$$
\begin{aligned}
\int_\Gamma P\,dx &= -\int_E (-1) = \operatorname{vol}(E) \\
&= (b - a)(d - c)
\end{aligned}
$$
입니다. 직접 계산하면 같은 항목의 (5)의 (i)에 의해 $\int_\Gamma P\,dx = \int_a^b (-c)\,dx - \int_a^b (-d)\,dx = (d - c)(b - a)$로 같습니다.
:::

:::example[꼭짓점에서 만나는 두 그래프]
$K = \{(x, y) : 0 \le x \le 1,\ x^2 \le y \le x\}$, $P(x, y) = xy$라 하자. 세로 자료 $(0, 1, \{0, 1\}, f, g)$($f(x) = x^2$, $g(x) = x$)의 경계 곡선열 $\Gamma$에서 $\partial_2 P(x, y) = x$이므로 오른쪽은
$$
\begin{aligned}
-\int_K \partial_2 P &= -\int_0^1 \int_{x^2}^{x} x\,dy\,dx \\
&= -\int_0^1 (x^2 - x^3)\,dx \\
&= -\tfrac{1}{12}
\end{aligned}
$$
입니다. 왼쪽은 $\int_0^1 x \cdot x^2\,dx - \int_0^1 x \cdot x\,dx = \tfrac{1}{4} - \tfrac{1}{3} = -\tfrac{1}{12}$입니다. 두 세로 변은 $f(0) = g(0)$, $f(1) = g(1)$이라 상수 곡선이고, 이 계산에 아무것도 보태지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $f$와 $g$가 미분가능하다는 것은 어디에 쓰였는가?]
쓰이지 않았습니다. 안쪽 적분은 단면의 두 끝값 $P(x, g(x))$, $P(x, f(x))$만 남기고, 경계 쪽의 공식([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5)의 (i))도 $f$, $g$의 값만 씁니다. 조각마다 연속미분가능하다는 가정은 경계 곡선열이 곡선열이 되게 하는 데에만 들어 있습니다.
:::

:::check[$P$가 $y$에 기대지 않으면 (1)의 양쪽은 각각 무엇인가?]
모든 점에서 $\partial_2 P = 0$이므로 오른쪽은 $0$입니다. 왼쪽은 같은 항목의 (5)의 (i)에서 $P(x, f(x)) = P(x, g(x))$이므로 두 적분이 같아 $0$입니다. 예를 들어 $P(x, y) = x$이면 양쪽 모두 $0$입니다.
:::
