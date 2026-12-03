---
title: 회전이 없는 곳에서의 경계 적분
title_en: Boundary Integrals Where the Curl Vanishes
aliases: [대칭 조건과 경계 적분, 회전이 없는 벡터장의 경계 적분, boundary integral of a curl-free field, closed line integral of a curl-free field]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "연속미분가능한 P, Q 가 단순 영역 K₁, …, K_N 의 모든 점에서 ∂₁Q = ∂₂P 를 만족하면, 경계 곡선열들을 따른 P dx + Q dy 의 적분의 합은 0 이다. 회전이 없는 연속미분가능한 벡터장과, 원점을 품지 않는 단순 영역 위의 회오리 벡터장이 그 경우이다. 조건이 경계 위에서만 맞으면 결론이 성립하지 않을 수 있다."
requires: [set, subset, function, real-number-arithmetic, real-function-space, finite-sum-of-reals, partial-derivative, continuously-differentiable-map, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, properties-of-line-integrals, curve-on-a-closed-interval, simple-regions-in-the-plane, green-theorem, curl-free-vector-field, vortex-vector-field, change-of-variables, antiderivative-and-integral-of-power, linearity-of-the-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.5 (p.131)"
    checked: original
    note: "출처 Example 10.6.5 는 원점을 품는 직사각형의 둘레를 따른 회오리 벡터장의 적분을 구하려고, 직사각형과 원 사이의 영역을 넷으로 잘라 각 조각 U_j 에서 원점 밖에서는 ∂Q/∂x − ∂P/∂y = 0 이라 ∫_{∂U_j} P dx + Q dy = ∫_{U_j} 0 = 0 이라고 적는다. (1)은 이 단계를 단순 영역 유한 개에서 진술한 것이다. 같은 예의 끝 문단은 γ 가 원점을 품지 않으면 그린 정리를 γ 에 바로 써서 ∫_γ P dx + Q dy = 0 이고, 그래서 이 적분이 원점이 γ 안에 있는지를 알아낸다고 적는다. (4)와 예시 '원점에서 떨어진 정사각형과 회오리 벡터장'이 그 경우이다. 확인 질문 '회오리 벡터장과 네 직사각형 $\\{-2 \\le x \\le 2,\\ 1 \\le y \\le 2\\}$, $\\{-2 \\le x \\le 2,\\ -2 \\le y \\le -1\\}$, $\\{-2 \\le x \\le -1,\\ -1 \\le y \\le 1\\}$, $\\{1 \\le x \\le 2,\\ -1 \\le y \\le 1\\}$의 경계 곡선열을 따른 적분의 합은?'의 네 직사각형은 원점을 품는 정사각형과 그 안의 작은 정사각형 사이의 틀을 넷으로 자른 조각으로, 같은 예가 직사각형과 원 사이의 영역을 축을 따라 자른 네 조각 U_j 에서 경계 적분이 각각 0 이라고 적는 단계와 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 (p.129)"
    checked: original
    note: "출처 Theorem 10.6.4 는 경계가 조각마다 매끄러운 유계 영역 U 와 U 의 닫힘을 품는 열린집합 위의 연속미분가능한 P, Q 에 대하여 ∫_{∂U} P dx + Q dy = ∫_U (∂Q/∂x − ∂P/∂y) 라고 진술한다. 이 항목의 증명은 이 사이트의 그린 정리(단순 영역판)를 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "10.6.1소절 Exercises, Exercise 10.6.3 (p.133)"
    checked: original
    note: "출처 Exercise 10.6.3 은 type III 영역 V 와 V 의 닫힘을 품는 열린집합 U 위의 두 번 연속미분가능한 f 에 대하여 ∫_{∂V} ∂f/∂x dx + ∂f/∂y dy = 0 을 보이라고 한다. 편도함수로 만든 이 벡터장은 회전이 없으므로 (3)의 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 출처 대목 Example 9.2.13과 10.6.5 직접 검색, 선분 적분 공식 재계산). 경계 경우의 설명 문장 4건과 근거 표기 4건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, $\mathbb{R}^2$의 원소 $(x, y)$, 벡터장과 그 성분 $F_1$, $F_2$, 선적분 $\int_\Gamma F$, 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 편도함수 $\partial_1 Q$, $\partial_2 P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 사상과 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이며, 회전이 없는 벡터장은 [[curl-free-vector-field|회전이 없는 벡터장]]의 것이다. 회오리 벡터장 $F$, 그 성분 $P$, $Q$와 원점을 뺀 평면 $U_0$은 [[vortex-vector-field|회오리 벡터장]]의 것이다. 유한 합은 [[finite-sum-of-reals]]의 것이다.

아래 (1)–(3)에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $N$은 자연수이며, $1 \le i \le N$인 정수 $i$마다 $K_i \subseteq U$가 어떤 자료의 세로 단순 영역이거나 어떤 자료의 가로 단순 영역이고 $\Gamma_i$가 그 자료의 경계 곡선열이다. $K_i$끼리 겹쳐도 된다.

1. (대칭 조건이 영역 위에서 맞을 때) $P, Q : U \to \mathbb{R}$가 연속미분가능하고, 모든 $i$와 $K_i$의 모든 점 $z$에서 $\partial_1 Q(z) = \partial_2 P(z)$라 하자. 그러면 모든 $i$에서 $\int_{\Gamma_i} P\,dx + Q\,dy = 0$이고, 따라서
   $$
   \sum_{i=1}^{N} \int_{\Gamma_i} P\,dx + Q\,dy = 0
   $$
   이다.
2. (벡터장 꼴) $G : U \to \mathbb{R}^2$가 연속미분가능한 사상이고, 모든 $i$와 $K_i$의 모든 점 $z$에서 $\partial_1 G_2(z) = \partial_2 G_1(z)$라 하자. 그러면 모든 $i$에서 $\int_{\Gamma_i} G = 0$이고 $\sum_{i=1}^{N} \int_{\Gamma_i} G = 0$이다.
3. (회전이 없는 벡터장) $G$가 $U$ 위의 연속미분가능한 벡터장이고 회전이 없으면, (2)의 결론이 성립한다. 특히 $K \subseteq U$인 단순 영역 하나와 그 경계 곡선열 $\Gamma$에서 $\int_\Gamma G = 0$이다.
4. (원점을 품지 않는 영역과 회오리 벡터장) $N$이 자연수이고 $1 \le i \le N$에서 $K_i \subseteq U_0$이 어떤 자료의 세로 단순 영역이거나 가로 단순 영역이며 $\Gamma_i$가 그 자료의 경계 곡선열이면, 모든 $i$에서 $\int_{\Gamma_i} F = 0$이고 $\sum_{i=1}^{N} \int_{\Gamma_i} F = 0$이다. 곧 원점을 원소로 갖지 않는 단순 영역의 경계 곡선열을 따른 회오리 벡터장의 선적분은 $0$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open and let $K_1, \dots, K_N \subseteq U$ be vertically or horizontally simple regions with boundary chains $\Gamma_1, \dots, \Gamma_N$ (they may overlap).

1. If $P, Q : U \to \mathbb{R}$ are continuously differentiable and $\partial_1 Q = \partial_2 P$ at every point of every $K_i$, then $\int_{\Gamma_i} P\,dx + Q\,dy = 0$ for each $i$, hence the sum is $0$.
2. The same holds for a continuously differentiable map $G : U \to \mathbb{R}^2$ with $\partial_1 G_2 = \partial_2 G_1$ on every $K_i$: $\int_{\Gamma_i} G = 0$.
3. In particular this holds for every continuously differentiable curl-free vector field on $U$.
4. For the vortex field $F$ on $U_0 = \mathbb{R}^2 \setminus \{0\}$ and simple regions $K_i \subseteq U_0$, $\int_{\Gamma_i} F = 0$ for each $i$.
:::

## 직관

[[green-theorem|그린 정리]]는 경계 곡선열을 따른 적분을 영역 위의 $\partial_1 Q - \partial_2 P$의 적분으로 바꿉니다. 이 함수가 영역 위에서 $0$이면 적분도 $0$입니다. 그래서 대칭 조건 $\partial_1 Q = \partial_2 P$가 영역 전체에서 맞으면 경계를 한 바퀴 도는 적분은 $0$입니다.

조건을 묻는 곳은 영역 $K_i$의 모든 점입니다. 경계 위에서만 맞는 것으로는 부족합니다(반례 '경계에서만 대칭 조건이 맞는 다항식'). 거꾸로 $U$ 전체에서 맞을 필요는 없어서, 회오리 벡터장처럼 원점에서 정의되지 않는 벡터장도 원점을 품지 않는 영역에서는 경계 적분이 $0$입니다((4)). 원점을 중심으로 하는 정사각형에서는 그린 정리의 가정 $K \subseteq U_0$이 깨지고, 실제로 적분이 $0$이 아닙니다([[green-theorem|그린 정리]]의 반례 '원점을 품는 정사각형과 회오리 벡터장').

각 조각의 경계 적분이 저마다 $0$이므로 합도 $0$이고, 조각들이 겹치는지는 상관이 없습니다. [[area-as-line-integral|선적분으로 구하는 넓이]]에서 조각들이 부피가 $0$인 곳에서만 만나야 했던 것은 넓이를 두 번 세지 않기 위해서였습니다.

## 증명

:::idea
조각마다 그린 정리를 쓰면 오른쪽의 피적분함수가 값이 $0$인 상수함수입니다.
:::

:::proof
**1의 증명.** $i$를 고정하자. $K_i \subseteq U$이므로 [[green-theorem|그린 정리]]의 (1)에 의해 $z \in U$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $K_i$로 제한한 함수 $h_i$는 $K_i$ 위에서 리만 적분가능하고 $\int_{\Gamma_i} P\,dx + Q\,dy = \int_{K_i} h_i$이다. 가정에 의해 $h_i$는 $K_i$ 위에서 값이 $0$인 상수함수이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\int_{K_i} h_i = 0 \cdot \operatorname{vol}(K_i) = 0$이다. 항이 모두 $0$인 유한 합은 $0$이다.

**2의 증명.** [[green-theorem|그린 정리]]의 (3)에 의해 $G$는 $U$ 위의 벡터장이고 성분 $G_1$, $G_2$는 연속미분가능하며, 모든 $i$에서 $\int_{\Gamma_i} G = \int_{K_i} (\partial_1 G_2 - \partial_2 G_1)$이다. (1)의 증명과 같이 오른쪽의 피적분함수는 $K_i$ 위에서 값이 $0$인 상수함수이므로 적분은 $0$이다.

**3의 증명.** [[curl-free-vector-field|회전이 없는 벡터장]]의 (2)의 (iii)에 의해 $U$의 모든 점에서 $\partial_2 G_1 = \partial_1 G_2$이고, 특히 모든 $K_i$의 모든 점에서 그렇다. 회전이 없는 벡터장 항목의 정의에 의해 $U$ 위의 연속미분가능한 벡터장은 연속미분가능한 사상 $U \to \mathbb{R}^2$이므로 (2)가 적용된다. $N = 1$인 경우가 마지막 문장이다.

**4의 증명.** [[vortex-vector-field|회오리 벡터장]]의 (1)에 의해 $U_0$은 열린집합이고 $P$, $Q$는 $U_0$에서 연속미분가능하며, 그 (2)에 의해 $U_0$의 모든 점에서 $\partial_1 Q = \partial_2 P$이다. $F$의 성분이 $P$, $Q$이므로 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 표기에 의해 $\int_{\Gamma_i} F = \int_{\Gamma_i} P\,dx + Q\,dy$이고, $U = U_0$으로 (1)을 쓰면 된다.
:::

## 예시와 반례

:::example[원점에서 떨어진 정사각형과 회오리 벡터장]
$F$를 회오리 벡터장이라 하고, $K = \{(x, y) : 1 \le x \le 2,\ 0 \le y \le 1\}$을 자료 $(1, 2, \{1, 2\}, 0, 1)$의 세로 단순 영역([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8))이라 합시다. $K$의 점은 첫째 좌표가 $1$ 이상이라 원점이 아니므로 $K \subseteq U_0$이고, (4)에 의해 경계 곡선열 $\Gamma$를 따른 적분은 $0$입니다.

직접 계산해 봅시다. $\Gamma = (\beta, \lambda_2, \theta^-, \lambda_1^-)$이고 $\beta(x) = (x, 0)$, $\theta(x) = (x, 1)$($x \in [1, 2]$), $\lambda_2 = \sigma_{(2, 0), (2, 1)}$, $\lambda_1 = \sigma_{(1, 0), (1, 1)}$입니다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)에 의해

- $\beta$ 위에서는 $P(x, 0) = 0$이고 둘째 성분이 상수라 $\int_\beta F = 0$입니다.
- $\theta$ 위에서는 둘째 성분이 상수라 $\int_\theta F = \int_1^2 P(x, 1)\,dx = -\int_1^2 (1 + x^2)^{-1}\,dx$이고, [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\theta^-} F = \int_1^2 (1 + x^2)^{-1}\,dx$입니다.
- $\lambda_2(s) = (2, s)$이고 첫째 성분이 상수라 $\int_{\lambda_2} F = \int_0^1 Q(2, s)\,ds = \int_0^1 2(4 + s^2)^{-1}\,ds$입니다.
- 같은 식으로 $\int_{\lambda_1} F = \int_0^1 (1 + s^2)^{-1}\,ds$이고 $\int_{\lambda_1^-} F = -\int_0^1 (1 + s^2)^{-1}\,ds$입니다.

[[change-of-variables|치환적분]]의 (3)($m = 2$, $k = 0$)에 의해 $\int_0^1 2(4 + s^2)^{-1}\,ds = \int_0^{1/2} 2 \cdot 2(4 + 4u^2)^{-1}\,du = \int_0^{1/2} (1 + u^2)^{-1}\,du$입니다. 그래서 (4)는
$$
\begin{aligned}
&\int_0^{1/2} \frac{du}{1 + u^2} + \int_1^2 \frac{dt}{1 + t^2} \\
&\quad = \int_0^1 \frac{ds}{1 + s^2}
\end{aligned}
$$
라는 등식을 줍니다. 세 적분은 각각 약 $0.4636$, $0.3218$, $0.7854$이고 실제로 $0.4636 + 0.3218 = 0.7854$입니다.
:::

:::counterexample[경계에서만 대칭 조건이 맞는 다항식]
$P = 0$과 $Q(x, y) = \bigl(\tfrac{1}{2}x^2 - \tfrac{1}{3}x^3\bigr)(y - y^2)$로 정한 $P, Q : \mathbb{R}^2 \to \mathbb{R}$를 생각합시다. 편도함수는
$$
\begin{aligned}
\partial_1 Q(x, y) &= (x - x^2)(y - y^2), \\
\partial_2 Q(x, y) &= \bigl(\tfrac{1}{2}x^2 - \tfrac{1}{3}x^3\bigr)(1 - 2y)
\end{aligned}
$$
이고 모두 연속이라 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 마지막 문장에 의해 $Q$는 연속미분가능합니다. $K = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$을 자료 $(0, 1, \{0, 1\}, 0, 1)$의 세로 단순 영역이라 하면, $K$의 둘레, 곧 $x$나 $y$가 $0$ 또는 $1$인 점에서는 $\partial_1 Q = 0 = \partial_2 P$입니다. 그런데 경계 곡선열 $\Gamma$를 따른 적분은 $0$이 아닙니다. 아래와 위의 가로 변에서는 둘째 성분이 상수라 $\int Q\,dy = 0$이고, 왼쪽 세로 변에서는 $Q(0, s) = 0$이며, 오른쪽 세로 변 $\lambda_1(s) = (1, s)$에서는 $Q(1, s) = \tfrac{1}{6}(s - s^2)$이므로
$$
\begin{aligned}
\int_\Gamma Q\,dy &= \int_0^1 \tfrac{1}{6}(s - s^2)\,ds \\
&= \tfrac{1}{6}\bigl(\tfrac{1}{2} - \tfrac{1}{3}\bigr) = \tfrac{1}{36}
\end{aligned}
$$
입니다([[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]과 [[linearity-of-the-integral|적분의 선형성]]). 그린 정리 쪽으로도 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (3)의 반복 적분으로 $\int_K (x - x^2)(y - y^2) = \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{1}{36}$이 됩니다. (1)의 가정은 $K$의 안쪽 점에서도 등식을 요구합니다.
:::

## 확인 질문

:::check[$P = 0$, $Q(x, y) = x^2$이고 $K$가 자료 $(-1, 1, \{-1, 1\}, 0, 1)$의 세로 단순 영역이면 경계 적분은? 그 값으로 $K$ 위에서 $\partial_1 Q = \partial_2 P$임을 알 수 있는가?]
그린 정리에 의해 경계 적분은 $\int_K 2x$이고, 반복 적분으로 $\int_{-1}^{1} 2x\,dx = 1 - 1 = 0$입니다. 그러나 $\partial_1 Q(x, y) = 2x$는 $x \ne 0$인 점에서 $0$이 아닙니다. 경계 적분이 $0$이라는 것에서 대칭 조건이 나오지는 않습니다. (1)은 한 방향만 말합니다.
:::

:::check[회오리 벡터장과 네 직사각형 $\{-2 \le x \le 2,\ 1 \le y \le 2\}$, $\{-2 \le x \le 2,\ -2 \le y \le -1\}$, $\{-2 \le x \le -1,\ -1 \le y \le 1\}$, $\{1 \le x \le 2,\ -1 \le y \le 1\}$의 경계 곡선열을 따른 적분의 합은?]
네 직사각형은 모두 원점을 원소로 갖지 않으므로 $U_0$에 들어 있고, (4)에 의해 각 적분이 $0$이라 합도 $0$입니다. 네 직사각형의 합집합은 원점을 둘러싼 틀 모양이지만, (4)는 조각마다 쓰는 것이라 합집합의 모양과 상관없습니다.
:::
