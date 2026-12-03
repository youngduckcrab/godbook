---
title: 선적분으로 구하는 넓이
title_en: Area as a Line Integral
aliases: [넓이 공식, 경계 적분으로 구하는 넓이, area via Green's theorem, area formula]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "평면의 세로 단순 영역 또는 가로 단순 영역 유한 개 K₁, …, K_N 이 서로 부피가 0 인 곳에서만 만나면, 합집합 K 의 넓이 vol(K) 는 경계 곡선열들을 따른 x dy 의 적분의 합, y dx 의 적분의 합에 −1 을 곱한 것, (−y dx + x dy)/2 의 적분의 합과 같다. 더 일반적으로 K 위에서 ∂₁Q − ∂₂P = 1 인 연속미분가능한 P, Q 의 경계 적분의 합이 넓이이다."
requires: [set, subset, function, real-number-arithmetic, real-function-space, finite-sum-of-reals, linearity-and-order-of-finite-sums, open-set-in-metric-space, partial-derivative, continuously-differentiable-map, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, properties-of-line-integrals, simple-regions-in-the-plane, green-theorem, green-theorem-for-finitely-many-regions, continuously-differentiable, antiderivative-and-integral-of-power, linearity-of-the-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.4 와 Exercise 10.6.5 (p.133)"
    checked: original
    note: "출처 Exercise 10.6.4 는 원판 B(p, r) 의 경계를 양의 방향으로 두고 a) −y dx, b) x dy, c) −y/2 dx + x/2 dy 의 적분을 계산하게 하고, Exercise 10.6.5 는 그린 정리로 삼각형의 넓이를 구하라며 'See previous exercise' 를 힌트로 든다. 이 항목의 (2)는 그 세 미분형식의 경계 적분이 넓이라는 것을 원판 대신 단순 영역과 그 유한 개의 합집합에서 진술하고, (1)은 ∂₁Q − ∂₂P 가 K 위에서 1 인 모든 P, Q 로 넓힌 것이다. 출처는 그린 정리를 경계가 조각마다 매끄러운 유계 영역에서 진술하므로 넓이도 그런 영역에서 다루게 되고, 이 항목은 경계 곡선열이 정해진 단순 영역과 그 합집합에서 진술한다."
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.13 (p.77)"
    checked: original
    note: "출처 Example 9.2.13 은 단위원을 한 번 도는 γ(t) = (cos t, sin t) 를 따른 −y dx + x dy 의 적분이 2π 라고 계산한다. 반지름 1 인 원판의 넓이의 두 배이고, 이 미분형식은 (2)의 셋째 꼴에서 1/2 을 곱하기 전의 −y dx + x dy 와 같다. 이 항목은 원과 사인·코사인을 쓰지 않는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 출처 대목 Example 9.2.13과 10.6.5 직접 검색, 선분 적분 공식 재계산). 경계 경우의 설명 문장 4건과 근거 표기 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\mathbb{R}^2$의 원소 $(x, y)$, 함수 $P$의 값 $P(x, y)$, 표기 $\int_\Gamma P\,dx + Q\,dy$, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 것이다. 편도함수 $\partial_1 Q$, $\partial_2 P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 유한 개의 합집합 $K_1 \cup \dots \cup K_N$은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

아래에서 $\int_\Gamma x\,dy$는 $Q(x, y) = x$로 정한 함수 $Q : \mathbb{R}^2 \to \mathbb{R}$의 $\int_\Gamma Q\,dy$이고, $\int_\Gamma y\,dx$는 $P(x, y) = y$로 정한 함수 $P : \mathbb{R}^2 \to \mathbb{R}$의 $\int_\Gamma P\,dx$이며, $\int_\Gamma -y\,dx + x\,dy$는 $P(x, y) = -y$, $Q(x, y) = x$로 정한 함수 $P, Q : \mathbb{R}^2 \to \mathbb{R}$의 $\int_\Gamma P\,dx + Q\,dy$이다.

$N$이 자연수이고, $1 \le i \le N$인 정수 $i$마다 $K_i$가 어떤 자료의 세로 단순 영역이거나 어떤 자료의 가로 단순 영역이며 $\Gamma_i$가 그 자료의 경계 곡선열이라 하자. $i \ne j$인 $\{1, \dots, N\}$의 모든 원소 $i$, $j$에서 $K_i \cap K_j$가 부피가 $0$이라 하고 $K = K_1 \cup \dots \cup K_N$이라 하자. 그러면 $K$는 조르당 가측이고 다음이 성립한다.

1. (넓이를 주는 두 함수) $U$가 $K \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $P, Q : U \to \mathbb{R}$가 연속미분가능하며, $K$의 모든 점 $z$에서 $\partial_1 Q(z) - \partial_2 P(z) = 1$이라 하자. 그러면
   $$
   \sum_{i=1}^{N} \int_{\Gamma_i} P\,dx + Q\,dy = \operatorname{vol}(K)
   $$
   이다.
2. (세 가지 꼴)
   $$
   \begin{aligned}
   &\operatorname{vol}(K) = \sum_{i=1}^{N} \int_{\Gamma_i} x\,dy \\
   &\quad = -\sum_{i=1}^{N} \int_{\Gamma_i} y\,dx \\
   &\quad = \frac{1}{2} \sum_{i=1}^{N} \int_{\Gamma_i} -y\,dx + x\,dy
   \end{aligned}
   $$
   이다.
3. (단순 영역 하나) $N = 1$이면 교집합에 대한 가정은 저절로 성립한다. 따라서 세로 단순 영역이거나 가로 단순 영역인 $K$와 그 자료의 경계 곡선열 $\Gamma$에서
   $$
   \begin{aligned}
   \operatorname{vol}(K) &= \int_\Gamma x\,dy = -\int_\Gamma y\,dx \\
   &= \frac{1}{2} \int_\Gamma -y\,dx + x\,dy
   \end{aligned}
   $$
   이고, (1)의 $P$, $Q$에 대하여 $\int_\Gamma P\,dx + Q\,dy = \operatorname{vol}(K)$이다.
:::

:::english
Let $K_1, \dots, K_N$ be vertically or horizontally simple regions with boundary chains $\Gamma_1, \dots, \Gamma_N$ such that $K_i \cap K_j$ has content zero whenever $i \ne j$, and let $K = K_1 \cup \dots \cup K_N$. Then $K$ is Jordan measurable, and:

1. If $U \supseteq K$ is open and $P, Q : U \to \mathbb{R}$ are continuously differentiable with $\partial_1 Q - \partial_2 P = 1$ at every point of $K$, then $\sum_i \int_{\Gamma_i} P\,dx + Q\,dy = \operatorname{vol}(K)$.
2. $\operatorname{vol}(K) = \sum_i \int_{\Gamma_i} x\,dy = -\sum_i \int_{\Gamma_i} y\,dx = \frac{1}{2} \sum_i \int_{\Gamma_i} -y\,dx + x\,dy$.
3. For $N = 1$ the hypothesis on intersections holds automatically, so for a single simple region $K$ with boundary chain $\Gamma$ we have $\operatorname{vol}(K) = \int_\Gamma x\,dy = -\int_\Gamma y\,dx = \frac{1}{2} \int_\Gamma -y\,dx + x\,dy$, and $\int_\Gamma P\,dx + Q\,dy = \operatorname{vol}(K)$ for $P$, $Q$ as in (1).
:::

## 직관

[[green-theorem|그린 정리]]는 경계를 도는 선적분을 영역 위의 적분 $\int_K (\partial_1 Q - \partial_2 P)$로 바꿉니다. $\partial_1 Q - \partial_2 P$가 $K$ 위에서 늘 $1$이면 오른쪽은 $1$을 적분한 것, 곧 넓이입니다. 그래서 경계 곡선열만 따라가며 적분해도 넓이를 구할 수 있습니다. 땅의 둘레만 따라 걸으며 잰 양으로 그 땅의 넓이를 아는 셈이고, 둘레를 걷는 것이 경계 곡선열을 따른 적분에, 넓이가 $\int_K 1$에 해당합니다.

$\partial_1 Q - \partial_2 P = 1$인 함수는 많습니다. $Q(x, y) = x$와 $P = 0$, $P(x, y) = -y$와 $Q = 0$, 그리고 두 쌍의 평균 $P(x, y) = -y/2$, $Q(x, y) = x/2$가 가장 흔히 쓰는 셋이고, (2)가 이 셋입니다. 셋 가운데 어느 것을 쓸지는 경계의 모양에 따라 계산이 쉬운 쪽을 고르면 됩니다. 예를 들어 가로 변에서는 $y$가 변하지 않으므로 $\int x\,dy$가 $0$이고, 세로 변에서는 $\int y\,dx$가 $0$입니다.

조각이 여럿이면 각 조각의 경계 적분을 더합니다. 조각들이 부피가 $0$인 곳에서만 만나야 넓이가 두 번 세어지지 않습니다. 이웃한 조각이 공유하는 자른 선 위의 적분이 지워지는지는 이 항목이 말하지 않으며, 쓰는 자리에서 따로 밝힙니다.

## 증명

:::idea
$\partial_1 Q - \partial_2 P$가 $K$ 위에서 값이 $1$인 상수함수이므로 [[green-theorem-for-finitely-many-regions|유한 개의 단순 영역과 그린 정리]]의 오른쪽은 $\operatorname{vol}(K)$입니다. (2)는 세 쌍 $(P, Q)$에서 $\partial_1 Q - \partial_2 P = 1$을 확인하는 것입니다.
:::

:::proof
[[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해 모든 $K_i$는 조르당 가측이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $K$는 조르당 가측이다.

**1의 증명.** 모든 $i$에서 $K_i \subseteq K \subseteq U$이다. [[green-theorem-for-finitely-many-regions|유한 개의 단순 영역과 그린 정리]]의 (2)에 의해, $z \in U$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K$로 제한한 함수는 $K$ 위에서 리만 적분가능하고
$$
\begin{aligned}
&\sum_{i=1}^{N} \int_{\Gamma_i} P\,dx + Q\,dy \\
&\quad = \int_K (\partial_1 Q - \partial_2 P)
\end{aligned}
$$
이다. 가정에 의해 이 제한은 $K$ 위의 값이 $1$인 상수함수이므로, [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 오른쪽은 $1 \cdot \operatorname{vol}(K) = \operatorname{vol}(K)$이다.

**2의 증명.** $U = \mathbb{R}^2$로 둔다. [[open-set-in-metric-space]]의 (1)에 의해 $\mathbb{R}^2$는 열린집합이고 $K \subseteq \mathbb{R}^2$이다. $\mathbb{R}^2$ 위의 함수 $\xi$, $\eta$를 $\xi(x, y) = x$, $\eta(x, y) = y$로 정하면, 이것은 첫째, 둘째 좌표 함수이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 모든 점에서
$$
\begin{aligned}
\partial_1 \xi &= 1, & \partial_2 \xi &= 0, \\
\partial_1 \eta &= 0, & \partial_2 \eta &= 1
\end{aligned}
$$
이다. 같은 항목의 (6)의 (i)에 의해 값이 $0$인 상수함수의 편도함수는 모두 $0$이고, (5)에 의해 실수 $c$에 대하여 $\partial_j (c\xi) = c\,\partial_j \xi$, $\partial_j (c\eta) = c\,\partial_j \eta$이다. 따라서 아래의 세 쌍의 함수는 모든 편도함수가 상수함수라 연속이고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 마지막 문장에 의해 연속미분가능하다.

- $P = 0$, $Q = \xi$: $\partial_1 Q - \partial_2 P = 1 - 0 = 1$이다. (1)에 의해 $\sum_i \int_{\Gamma_i} 0\,dx + x\,dy = \operatorname{vol}(K)$이고, 왼쪽은 정의([[vector-field-and-line-integral|벡터장의 선적분]]의 (3))에 의해 $\sum_i \int_{\Gamma_i} x\,dy$이다.
- $P = -\eta$, $Q = 0$: $\partial_1 Q - \partial_2 P = 0 - (-1) = 1$이다. (1)에 의해 $\sum_i \int_{\Gamma_i} (-y)\,dx = \operatorname{vol}(K)$이다. $P = -\eta$로 만든 벡터장은 $P = \eta$로 만든 벡터장의 $-1$배이므로 [[properties-of-line-integrals|선적분의 성질]]의 (1)에 의해 모든 $i$에서 $\int_{\Gamma_i} (-y)\,dx = -\int_{\Gamma_i} y\,dx$이고, [[linearity-and-order-of-finite-sums]]에 의해 $\operatorname{vol}(K) = -\sum_i \int_{\Gamma_i} y\,dx$이다.
- $P = -\tfrac{1}{2}\eta$, $Q = \tfrac{1}{2}\xi$: $\partial_1 Q - \partial_2 P = \tfrac{1}{2} + \tfrac{1}{2} = 1$이다. 이 쌍으로 만든 벡터장은 $P = -\eta$, $Q = \xi$로 만든 벡터장의 $\tfrac{1}{2}$배이므로, 선적분의 성질의 (1)과 유한 합의 선형성에 의해 (1)의 왼쪽은 $\tfrac{1}{2} \sum_i \int_{\Gamma_i} -y\,dx + x\,dy$이고, 이것이 $\operatorname{vol}(K)$이다.

**3의 증명.** $N = 1$이면 $i \ne j$인 $\{1\}$의 원소 $i$, $j$가 없으므로 교집합에 대한 가정은 저절로 성립하고, $K = K_1$이며 합은 항 하나이다. (1)과 (2)에서 바로 나온다.
:::

## 예시와 반례

:::example[$x^3$과 $x$의 그래프 사이]
$f, g : [0, 1] \to \mathbb{R}$를 $f(x) = x^3$, $g(x) = x$로 정합시다. 두 함수는 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 연속미분가능하고 $f'(x) = 3x^2$, $g'(x) = 1$입니다. $0 \le x \le 1$이면 $0 \le x$이고 $x^2 \le 1$이므로 $x^3 = x \cdot x^2 \le x$입니다. 따라서 $(0, 1, \{0, 1\}, f, g)$는 세로 단순 영역의 자료이고, 그 영역을 $K$, 경계 곡선열을 $\Gamma$라 합시다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &= \int_0^1 (x - x^3)\,dx \\
&= \frac{1}{2} - \frac{1}{4} = \frac{1}{4}
\end{aligned}
$$
입니다([[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]과 [[linearity-of-the-integral|적분의 선형성]]).

이제 경계를 따라 직접 계산해 봅시다. $f(0) = g(0) = 0$, $f(1) = g(1) = 1$이므로 두 세로 변 위의 $g(x) - f(x)$는 $0$이고, 같은 항목의 (5)의 (ii)에 의해 두 세로 변을 따른 $x\,dy$의 적분은 $0$입니다. (5)의 (iii)에 의해
$$
\begin{aligned}
\int_\Gamma x\,dy &= \int_0^1 x \cdot 3x^2\,dx \\
&\quad - \int_0^1 x \cdot 1\,dx \\
&= \frac{3}{4} - \frac{1}{2} = \frac{1}{4}
\end{aligned}
$$
이고, (5)의 (i)에 의해
$$
\begin{aligned}
\int_\Gamma y\,dx &= \int_0^1 x^3\,dx - \int_0^1 x\,dx \\
&= \frac{1}{4} - \frac{1}{2} = -\frac{1}{4}
\end{aligned}
$$
입니다. 둘 다 (3)과 맞습니다. 여기서는 $\int_\Gamma y\,dx$ 쪽이 미분을 쓰지 않아 조금 더 간단합니다.
:::

## 확인 질문

:::check[$Q(x, y) = x + y^2$이고 $P = 0$이면 단순 영역의 경계 곡선열을 따른 $\int_\Gamma Q\,dy$는?]
$\partial_1 Q(x, y) = 1$, $\partial_2 P = 0$이므로 $\partial_1 Q - \partial_2 P$는 모든 점에서 $1$이고, $Q$는 $\mathbb{R}^2$에서 연속미분가능합니다. (3)의 마지막 문장에 의해 $\int_\Gamma Q\,dy = \operatorname{vol}(K)$입니다. $y^2$ 항은 $\partial_1$로 미분하면 없어지므로 값에 끼어들지 않습니다.
:::

:::check[실수 $c$에 대하여 $Q(x, y) = x - c$로 바꾸어도 $\int_\Gamma Q\,dy$는 넓이인가?]
그렇습니다. $\partial_1 Q = 1$이므로 (3)의 마지막 문장이 그대로 적용됩니다. 곧 $\int_\Gamma c\,dy = 0$이고, 이것은 [[green-theorem|그린 정리]]의 (1)에서 상수함수 $c$의 편도함수가 $0$이라는 것과 맞습니다. 영역을 좌표축에 대해 어디에 두어도 넓이를 구하는 식은 같습니다.
:::
