---
title: 혼합 편도함수가 다른 예
title_en: An Example with Unequal Mixed Partial Derivatives
aliases: [혼합 편도함수의 비대칭 예, 서로 다른 혼합 편도함수, mixed partials not equal, example of unequal mixed partials]
kind: proposition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: 원점이 아닌 점에서 x₁³x₂ 를 x₁² + x₂² 으로 나눈 값이고 원점에서 0 인 ℝ² 위의 함수는 모든 점에서 두 일계 편도함수를 갖지만, 원점에서 ∂₂∂₁g 는 0 이고 ∂₁∂₂g 는 1 이다. 두 혼합 편도함수는 모든 점에서 있지만 원점에서 연속이 아니다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, derivative, derivative-rules, derivative-of-power, chain-rule, real-function-space, vector-space-basic-properties, standard-basis, norm-in-inner-product-space, metric-space, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, euclidean-metric-on-rn, partial-derivative, second-partial-derivatives]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, Proposition 8.6.2 뒤 문단 (p.62); 8.6.1소절 연습문제 8.6.2 (p.62)"
    checked: original
    note: "출처 연습문제 8.6.2(p.62)는 원점 밖에서 xy(x² − y²)/(x² + y²), 원점에서 0 인 함수에 대하여 일계 편도함수가 있고 연속이라는 것, 두 혼합 편도함수가 있지만 원점에서 연속이 아니고 원점에서 서로 다르다는 것을 보이라고 한다. 이 항목의 함수 x₁³x₂/(x₁² + x₂²) 는 그 함수의 첫 항이고, (2), (3)은 그 연습문제 b) 와 같은 결론이다. 출처 연습문제 a) 의 일계 편도함수의 연속은 이 항목이 진술하지 않는다. 출처는 Proposition 8.6.2 뒤(p.62)에서 편도함수가 연속이 아니면 그 명제가 성립하지 않는다고 적고 이 연습문제를 가리킨다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Example 5.3.4, trench_real_analysis.tex:22702–22767; 연습문제 5.3.7, tex:23775–23790"
    checked: original
    note: "출처 Example 5.3.4(tex:22702)는 원점 밖에서 (x²y + xy²) sin(x − y)/(x² + y²) 인 함수의 원점에서의 이계 편도함수를 정의대로 계산해 f_{xy}(0, 0) = −1, f_{yx}(0, 0) = 1 을 얻는다. 축 위에서 일계 편도함수를 구한 뒤 그것을 다시 축을 따라 미분하는 계산은 이 항목의 (1), (2)와 같은 길이고, 출처가 같은 예에서 f_{xx}(0, 0) 도 구하는 것은 확인 질문 '이 함수 $g$의 $\\partial_1 \\partial_1 g(0)$은 무엇인가?'와 같은 발상이다. 출처 연습문제 5.3.7 a)(tex:23775)는 Lebl 연습문제 8.6.2 와 같은 함수 xy(x² − y²)/(x² + y²) 의 원점에서의 모든 이계 편도함수를 구하라고 한다(출처의 식은 분자의 괄호 하나가 닫히지 않은 채 적혀 있다)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반례의 두 혼합 편도함수 값 0, 1 을 손으로 다시 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $\mathbb{R}$에는 보통 거리를 준다. $e_1$, $e_2$는 $\mathbb{R}^2$의 [[standard-basis|표준기저]]이고, $0 = (0, 0)$은 영벡터이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell$은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $x = (x_1, x_2) \ne 0$이면 $x_1^2 + x_2^2 \ne 0$이므로(아래 증명) 함수 $g : \mathbb{R}^2 \to \mathbb{R}$를
$$
g(x) = \begin{cases} \dfrac{x_1^3 x_2}{x_1^2 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0) \end{cases}
$$
로 정한다.

1. (일계 편도함수) $\mathbb{R}^2$의 모든 점에서 $\partial_1 g$와 $\partial_2 g$가 있다. $x \ne 0$이면
   $$
   \begin{aligned}
   \partial_1 g(x) &= \frac{x_1^4 x_2 + 3x_1^2 x_2^3}{(x_1^2 + x_2^2)^2}, \\
   \partial_2 g(x) &= \frac{x_1^5 - x_1^3 x_2^2}{(x_1^2 + x_2^2)^2}
   \end{aligned}
   $$
   이고, $\partial_1 g(0) = \partial_2 g(0) = 0$이다. 특히 모든 실수 $s$에서 $\partial_1 g(se_2) = 0$이고 $\partial_2 g(se_1) = s$이다.
2. (원점의 두 혼합 편도함수) $\partial_2 \partial_1 g(0) = 0$이고 $\partial_1 \partial_2 g(0) = 1$이다. 따라서 $\partial_2 \partial_1 g(0) \ne \partial_1 \partial_2 g(0)$이다.
3. (혼합 편도함수의 불연속) $\mathbb{R}^2$의 모든 점에서 $\partial_2 \partial_1 g$와 $\partial_1 \partial_2 g$가 있다. $0$이 아닌 모든 실수 $s$에서 $\partial_2 \partial_1 g(se_1) = 1$이고 $\partial_1 \partial_2 g(se_2) = 0$이다. 따라서 두 함수 $\partial_2 \partial_1 g, \partial_1 \partial_2 g : \mathbb{R}^2 \to \mathbb{R}$는 $0$에서 연속이 아니다.
:::

:::english
$\mathbb{R}^2$ carries the euclidean metric and $\mathbb{R}$ the standard metric. $e_1$, $e_2$ is the standard basis of $\mathbb{R}^2$, and $0 = (0, 0)$ is the zero vector. Partial derivatives $\partial_j$ are as in the entry on partial derivatives and directional derivatives, second-order partial derivatives $\partial_m \partial_\ell$ are as in the entry on second-order partial derivatives, and continuity is as in the entry on continuous maps between topological spaces. If $x = (x_1, x_2) \ne 0$ then $x_1^2 + x_2^2 \ne 0$ (see the proof), so define $g : \mathbb{R}^2 \to \mathbb{R}$ by
$$
g(x) = \begin{cases} \dfrac{x_1^3 x_2}{x_1^2 + x_2^2} & (x \ne 0), \\[1ex] 0 & (x = 0). \end{cases}
$$

1. (First-order partial derivatives) $\partial_1 g$ and $\partial_2 g$ exist at every point of $\mathbb{R}^2$. If $x \ne 0$, then
   $$
   \begin{aligned}
   \partial_1 g(x) &= \frac{x_1^4 x_2 + 3x_1^2 x_2^3}{(x_1^2 + x_2^2)^2}, \\
   \partial_2 g(x) &= \frac{x_1^5 - x_1^3 x_2^2}{(x_1^2 + x_2^2)^2},
   \end{aligned}
   $$
   and $\partial_1 g(0) = \partial_2 g(0) = 0$. In particular $\partial_1 g(se_2) = 0$ and $\partial_2 g(se_1) = s$ for every real number $s$.
2. (The two mixed partial derivatives at the origin) $\partial_2 \partial_1 g(0) = 0$ and $\partial_1 \partial_2 g(0) = 1$. Hence $\partial_2 \partial_1 g(0) \ne \partial_1 \partial_2 g(0)$.
3. (Discontinuity of the mixed partial derivatives) $\partial_2 \partial_1 g$ and $\partial_1 \partial_2 g$ exist at every point of $\mathbb{R}^2$. For every nonzero real number $s$, $\partial_2 \partial_1 g(se_1) = 1$ and $\partial_1 \partial_2 g(se_2) = 0$. Hence the two functions $\partial_2 \partial_1 g, \partial_1 \partial_2 g : \mathbb{R}^2 \to \mathbb{R}$ are not continuous at $0$.
:::

## 직관

두 번 편미분하는 순서를 바꾸면 결과가 달라질 수 있다는 것을 보이는 함수입니다. 계산의 요점은 원점의 이계 편도함수가 축 위의 값만으로 정해진다는 것입니다. $\partial_2 \partial_1 g(0)$은 세로축 위에서 $\partial_1 g$가 어떻게 변하는지를 보고, $\partial_1 \partial_2 g(0)$은 가로축 위에서 $\partial_2 g$가 어떻게 변하는지를 봅니다. 이 함수는 세로축 위에서 $\partial_1 g$가 늘 $0$이고 가로축 위에서 $\partial_2 g$가 $s$이므로 두 값이 $0$과 $1$로 갈립니다.

원점이 아닌 점에서는 $x$를 지나는 가로·세로 직선 위의 $g$가 다항식 꼴의 몫이라 몫의 법칙으로 두 번까지 편미분할 수 있고((1), (3)), 문제는 원점입니다. (3)이 보이듯 혼합 편도함수는 원점에서 연속이 아닙니다. 원점으로 다가가는 가로축 위의 점에서 $\partial_2 \partial_1 g$는 늘 $1$인데 원점에서는 $0$입니다. 혼합 편도함수 하나가 한 점에서 연속이면 그 점에서 두 혼합 편도함수가 같다는 것이 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]이고, 이 함수는 그 연속 가정이 빠질 때 결론이 깨질 수 있음을 보여 줍니다.

## 증명

:::idea
원점이 아닌 점 $x$에서는 $x$를 지나는 가로·세로 직선 위의 $g$가 다항식의 몫이므로 몫의 법칙으로 미분한다. 원점의 이계 편도함수는 (1)의 "특히"에서 축 위의 일계 편도함수를 구한 뒤 그것을 그 축을 따라 미분한다.
:::

:::hint
$x \ne 0$이고 $|t| < \lVert x \rVert$이면 $x + te_j \ne 0$입니다. 그래서 $(-\lVert x \rVert, \lVert x \rVert)$ 위에서는 $g(x + te_j)$에 위의 식을 그대로 쓸 수 있습니다.
:::

:::hint
$\partial_2 g(se_1)$은 $s \ne 0$일 때 $s^5 / (s^2)^2 = s$이고 $s = 0$일 때도 $0 = s$입니다. 그래서 $t$에서 $\partial_2 g(0 + te_1)$로 가는 함수는 항등함수입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "유클리드 (n)"은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 번호, "편미분 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "이계 (n)"은 [[second-partial-derivatives|이계 편도함수]]의 번호, "미분 규칙 (n)"은 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 번호, "거듭제곱 (n)"은 [[power-of-a-real-number]]의 번호이다. 실수의 계산은 [[real-number-arithmetic]]의 (K…)와 거듭제곱 (1), (2)로 한다. $\mathbb{R}^2$의 덧셈과 스칼라배는 성분마다 하고([[real-function-space|실숫값 함수의 공간]]), $\mathbb{R}^2$는 열린집합이다([[open-set-in-metric-space]]의 (1)).

**준비 (가): 분모와 직선.** $y \in \mathbb{R}^2$이고 $y \ne 0$이면 $y_1 \ne 0$이거나 $y_2 \ne 0$이다(두 원소는 모든 자리의 값이 같을 때 같다). 순서 (5)의 (i), (iii)에 의해 $0 \ne y_k$인 $k$에서 $0 < y_k^2$이고 다른 자리에서 $0 \le y_k^2$이므로(거듭제곱 (1)), 순서 (2)의 (iv)에 의해 $y_1^2 + y_2^2 > 0$이다. 이제 $x \ne 0$이고 $j \in \{1, 2\}$, $|t| < \lVert x \rVert$라 하자. 유클리드 (2)와 노름 (3), (8)에 의해 $d(x + te_j, x) = |t|\lVert e_j \rVert = |t| < \lVert x \rVert = d(x, 0)$이므로 $x + te_j \ne 0$이다. 따라서 $(-\lVert x \rVert, \lVert x \rVert)$의 모든 $t$에서 $g(x + te_j)$는 위의 식으로 주어지고, 그 분모는 $0$보다 크다. 이 열린구간은 [[interval]]의 (1)에 의해 구간이고 $0$을 품으며, 편미분 (1)의 (i), (ii)에 의해 그 위의 실함수로 편도함수를 계산해도 된다.

**준비 (나): 다항식 꼴의 실함수.** $a$가 실수이고 $k \ge 1$인 정수일 때 $t$에서 $(a + t)^k$로 가는 실함수는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)과 [[chain-rule|연쇄법칙]]의 (1)(안쪽 함수 $t$에서 $a + t$로 가는 함수의 미분계수는 [[derivative|미분계수와 도함수]]의 (1)에 의해 $1$)에 의해 모든 점에서 미분가능하고 $0$에서의 미분계수는 $k a^{k-1}$이다. 상수함수의 미분계수는 $0$이다([[derivative|미분계수와 도함수]]의 (1)). 이런 함수들의 합, 상수배, 곱은 미분 규칙 (1), (2), (4)에 의해 미분가능하고, 구간 위에서 $0$이 되지 않는 함수로 나눈 몫은 미분 규칙 (5)에 의해 미분가능하다. 아래에서 "다항식 꼴의 실함수"는 이렇게 만든 함수를 말한다.

**(1).** $x \ne 0$이라 하자. (가)에 의해 $(-\lVert x \rVert, \lVert x \rVert)$ 위에서 $g(x + te_1) = P(t) / Q(t)$이고, 여기서 $P(t) = (x_1 + t)^3 x_2$, $Q(t) = (x_1 + t)^2 + x_2^2 > 0$이다. (나)에 의해 $P$와 $Q$는 미분가능하고 $P'(0) = 3x_1^2 x_2$, $Q'(0) = 2x_1$, $P(0) = x_1^3 x_2$, $Q(0) = x_1^2 + x_2^2$이다. 미분 규칙 (5)에 의해 $P/Q$는 $0$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&\frac{3x_1^2 x_2 (x_1^2 + x_2^2) - x_1^3 x_2 \cdot 2x_1}{(x_1^2 + x_2^2)^2} \\
&\quad = \frac{x_1^4 x_2 + 3x_1^2 x_2^3}{(x_1^2 + x_2^2)^2}
\end{aligned}
$$
이다. 마찬가지로 $g(x + te_2) = \tilde{P}(t) / \tilde{Q}(t)$, $\tilde{P}(t) = x_1^3 (x_2 + t)$, $\tilde{Q}(t) = x_1^2 + (x_2 + t)^2$이고 $\tilde{P}'(0) = x_1^3$, $\tilde{Q}'(0) = 2x_2$이므로 그 미분계수는
$$
\begin{aligned}
&\frac{x_1^3 (x_1^2 + x_2^2) - x_1^3 x_2 \cdot 2x_2}{(x_1^2 + x_2^2)^2} \\
&\quad = \frac{x_1^5 - x_1^3 x_2^2}{(x_1^2 + x_2^2)^2}
\end{aligned}
$$
이다. 편도함수의 정의에 의해 두 식이 $\partial_1 g(x)$와 $\partial_2 g(x)$이다.

원점에서는, 모든 실수 $t$에서 $g(te_1) = 0$이다. $t \ne 0$이면 $te_1 = (t, 0)$이고 분자가 $t^3 \cdot 0 = 0$이며(K9), $t = 0$이면 정의에 의해 $0$이기 때문이다. 같은 까닭으로 $g(te_2) = 0$이다(분자 $0^3 \cdot t = 0$, 거듭제곱 (2)의 (iv)). $t$에서 $g(0 + te_j)$로 가는 함수가 상수함수이므로 $\partial_1 g(0) = \partial_2 g(0) = 0$이다.

"특히": $s \ne 0$이면 $se_2 = (0, s)$에서 $\partial_1 g$의 식의 분자는 $0$이므로 $\partial_1 g(se_2) = 0$이고, $se_1 = (s, 0)$에서 $\partial_2 g$의 식은 $s^5 / (s^2)^2 = s^5 / s^4 = s$이다(거듭제곱 (2)의 (i), (ii)). $s = 0$이면 두 값은 $\partial_1 g(0) = 0$, $\partial_2 g(0) = 0 = s$이다.

**(2).** (1)에 의해 열린집합 $\mathbb{R}^2$의 모든 점에서 $\partial_1 g$와 $\partial_2 g$가 있으므로, 이계 편도함수의 정의에서 $V = \mathbb{R}^2$로 둘 수 있다. (1)의 "특히"에 의해 $t$에서 $\partial_1 g(0 + te_2)$로 가는 실함수는 값이 $0$인 상수함수이므로 $0$에서의 미분계수가 $0$이고([[derivative|미분계수와 도함수]]의 (1)), 따라서 $\partial_2 \partial_1 g(0) = \partial_2 (\partial_1 g)(0) = 0$이다. 또 $t$에서 $\partial_2 g(0 + te_1)$로 가는 실함수는 $t$에서 $t$로 가는 항등함수이므로 $0$에서의 미분계수가 $1$이고, 따라서 $\partial_1 \partial_2 g(0) = 1$이다. $0 \ne 1$(K4)이다.

**(3).** 원점에서는 (2)에 의해 두 이계 편도함수가 있다. $x \ne 0$이라 하자. (가)와 (1)에 의해 $(-\lVert x \rVert, \lVert x \rVert)$의 모든 $t$에서 $x + te_2 \ne 0$이고
$$
\partial_1 g(x + te_2) = \frac{N(t)}{D(t)}
$$
이다. 여기서 $N(t) = x_1^4 (x_2 + t) + 3x_1^2 (x_2 + t)^3$이고 $D(t) = \bigl(x_1^2 + (x_2 + t)^2\bigr)^2 > 0$이다(순서 (5)의 (i)). (나)에 의해 $N$과 $D$는 다항식 꼴의 실함수이므로 미분 규칙 (5)에 의해 $N/D$는 $0$에서 미분가능하다. 따라서 $\partial_2 \partial_1 g(x)$가 있다. 같은 방법으로 $\partial_2 g(x + te_1) = M(t) / \tilde{D}(t)$, $M(t) = (x_1 + t)^5 - (x_1 + t)^3 x_2^2$, $\tilde{D}(t) = \bigl((x_1 + t)^2 + x_2^2\bigr)^2 > 0$이므로 $\partial_1 \partial_2 g(x)$가 있다.

$s \ne 0$이고 $x = se_1 = (s, 0)$이면 $N(t) = s^4 t + 3s^2 t^3$이므로 $N(0) = 0$, $N'(0) = s^4$((나))이고 $D(0) = (s^2)^2 = s^4$이다. 미분 규칙 (5)에 의해
$$
\partial_2 \partial_1 g(se_1) = \frac{s^4 \cdot s^4 - 0 \cdot D'(0)}{(s^4)^2} = 1
$$
이다. $x = se_2 = (0, s)$이면 $M(t) = t^5 - t^3 s^2$이므로 $M(0) = 0$이고 (나)에 의해 $M'(0) = 5 \cdot 0^4 - 3 \cdot 0^2 s^2 = 0$이다. 미분 규칙 (5)에 의해 $\partial_1 \partial_2 g(se_2) = (0 \cdot \tilde{D}(0) - 0 \cdot \tilde{D}'(0)) / \tilde{D}(0)^2 = 0$이다.

불연속: $\varepsilon = 2^{-1}$로 두자. 어떤 양수 $\delta$에 대해서도 $s = 2^{-1}\delta$로 두면 $s \ne 0$이고 노름 (3), (8)과 유클리드 (2)에 의해 $d(se_1, 0) = |s| < \delta$이지만(순서 (8)), (2)와 위의 것에 의해 $|\partial_2 \partial_1 g(se_1) - \partial_2 \partial_1 g(0)| = |1 - 0| = 1 > 2^{-1}$이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)가 성립하지 않으므로 $\partial_2 \partial_1 g$는 $0$에서 연속이 아니다. $\partial_1 \partial_2 g$도 $se_2$에서의 값 $0$과 $0$에서의 값 $1$로 같은 방법으로 연속이 아니다.
:::

## 예시와 반례

:::example[원점에서 연속인 g]
이 함수 $g$ 자신은 원점에서 연속입니다. $x \ne 0$이면 $0 \le x_1^2 \le x_1^2 + x_2^2$이므로
$$
|g(x)| = \frac{x_1^2}{x_1^2 + x_2^2}\,|x_1|\,|x_2| \le |x_1|\,|x_2|
$$
이고([[absolute-value]]의 (4), (5)와 [[order-properties-of-reals]]의 (4)의 (iii), (6)의 (iv)), [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (i)에 의해 $|x_1| \le \lVert x \rVert$, $|x_2| \le \lVert x \rVert$이므로 $|g(x)| \le \lVert x \rVert^2$입니다. 양수 $\varepsilon$에 $\delta = \min\{1, \varepsilon\}$로 두면 $\lVert x \rVert < \delta$일 때 $\lVert x \rVert < 1$이라 $\lVert x \rVert^2 \le \lVert x \rVert < \varepsilon$이므로([[order-properties-of-reals]]의 (4)의 (iii)) $|g(x) - g(0)| < \varepsilon$입니다. 그래서 이 예에서 깨지는 것은 $g$의 연속이 아니라 이계 편도함수의 연속입니다.
:::

## 확인 질문

:::check[이 함수 $g$의 $\partial_1 \partial_1 g(0)$은 무엇인가?]
$0$입니다. $s \ne 0$이면 $se_1 = (s, 0)$에서 (1)의 $\partial_1 g$의 식의 분자는 $s^4 \cdot 0 + 3s^2 \cdot 0 = 0$이므로 $\partial_1 g(se_1) = 0$이고, $\partial_1 g(0) = 0$입니다. $t$에서 $\partial_1 g(0 + te_1)$로 가는 함수가 상수함수이므로 그 $0$에서의 미분계수는 $0$입니다.
:::

:::check[원점이 아닌 점 $(2, 0)$에서 $\partial_2 \partial_1 g$와 $\partial_1 \partial_2 g$는 같은가?]
같고 둘 다 $1$입니다. (3)에 의해 $\partial_2 \partial_1 g(2, 0) = 1$입니다. 또 $\partial_2 g(2 + t, 0) = (2 + t)^5 / ((2 + t)^2)^2 = 2 + t$($|t| < 2$)이므로 $\partial_1 \partial_2 g(2, 0) = 1$입니다.
:::
