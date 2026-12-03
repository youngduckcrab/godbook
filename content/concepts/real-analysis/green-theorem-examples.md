---
title: 그린 정리의 예
title_en: Examples of Green's Theorem
aliases: [그린 정리의 계산 예, examples of Green's theorem]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "그린 정리의 양변을 따로 계산해 맞춰 보는 예. 위 그래프가 x = 1 에서 꺾이는 세로 단순 영역에서 ∫ xy dy 는 양쪽 모두 7/3 이고, 세로 단순 영역이 아닌 가로 단순 영역 {0 ≤ y ≤ 1, 0 ≤ x ≤ y²} 에서 ∫ −y dx + x dy 는 양쪽 모두 2/3 이다. 두 번 연속미분가능한 g 의 편도함수로 만든 ∂₁g dx + ∂₂g dy 는 모든 단순 영역의 경계 곡선열에서 양쪽 모두 0 이고, 직사각형 [0, a] × [0, b] 에서 ∫ −y dx + x dy = 2ab 는 둘레의 꺾은선을 따른 계산과 같다."
requires: [real-number-arithmetic, real-function-space, interval, partition-of-an-interval, derivative, continuously-differentiable, riemann-integral, linearity-of-the-integral, additivity-of-the-integral, antiderivative-and-integral-of-power, partial-derivative, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, integral-over-a-jordan-measurable-set, vector-field-and-line-integral, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, line-integral-examples, simple-regions-in-the-plane, green-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Theorem 10.6.4 뒤 type I·II 의 정의 (p.129); 10.6.1소절 Exercises, Exercise 10.6.3 과 Exercise 10.6.4 (p.133)"
    checked: original
    note: "(3)은 출처 Exercise 10.6.3 과 같은 주장이다: 출처는 type III 영역 V 와 V 의 닫힘을 품는 열린집합 U 위의 두 번 연속미분가능한 f 에 대하여 ∫_{∂V} ∂f/∂x dx + ∂f/∂y dy = 0 을 증명하라고 한다. 이 항목은 세로 단순 영역 또는 가로 단순 영역에서 양변이 각각 0 임을 보인다. (4)의 −y dx + x dy 는 출처 Exercise 10.6.4 가 원판의 경계에서 a) −y dx, b) x dy 로 나누어 계산하게 하는 미분형식들의 합이고, 이 항목은 직사각형에서 계산한다. (2)의 집합은 출처 Theorem 10.6.4 뒤의 type II 의 꼴 {c < y < d, h(y) < x < k(y)} 에 경계를 넣은 것이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Example 7.2.6, trench_real_analysis.tex:33665–33712; Example 7.2.7, trench_real_analysis.tex:33716–33765"
    checked: original
    note: "(2)의 집합 {0 ≤ y ≤ 1, 0 ≤ x ≤ y²} 는 Trench Example 7.2.6 이 x = y² 과 x = y 로 둘러싸인 S = {y² ≤ x ≤ y, 0 ≤ y ≤ 1} 를 가로 꼴 (7.2.17)로 쓰는 것과 같은 꼴(왼쪽과 오른쪽 경계가 y 의 함수)로 쓴 집합이고, 경계의 한쪽이 같은 포물선 x = y² 이다. (1)의 영역 {0 ≤ x ≤ 2, 0 ≤ y ≤ 1 + |x − 1|} 은 Trench Example 7.2.7 의 S = {(x, y) : −1 ≤ x ≤ 1, 0 ≤ y ≤ 1 + |x|} 를 가로로 1 만큼 옮긴 집합이고, Trench 는 S 를 꺾이는 점 x = 0 에서 S₁, S₂ 로 나누어 반복 적분한다. (1)의 분할 {0, 1, 2} 도 꺾이는 점에서 나눈다. (1)의 값 7/3 은 Trench 가 같은 예에서 얻는 ∫_S (x + y) d(x, y) = 7/3 과 같은 수이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 값(꺾인 그래프의 7/3, 가로 영역의 1/3, 2/3)과 출처 위치(Trench Example 7.2.6)를 표본 확인했고, 이름 '그린 등식'을 쓰지 않게 한 고침을 word-diff 로 읽었다."
added: 2026-12-03
---

:::statement
세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 표기 $\int_\Gamma P\,dx + Q\,dy$, $\int_\Gamma P\,dx$, $\int_\Gamma Q\,dy$와 $P(x, y)$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이며, $\int_K (\partial_1 Q - \partial_2 P)$는 [[green-theorem|그린 정리]]의 것이다. 편도함수와 이계 편도함수 $\partial_m \partial_\ell g$, "두 번 연속미분가능"은 [[second-partial-derivatives|이계 편도함수]]의 것이다. 아래에서 $\int_\Gamma xy\,dy$는 $Q(x, y) = xy$로 둔 $\int_\Gamma Q\,dy$이고, 다른 식도 같다.

1. (**꺾인 위 그래프**) $g : [0, 2] \to \mathbb{R}$를 $g(x) = 1 + |x - 1|$로 정하고, 값이 $0$인 상수함수를 $f$라 하자. $(0, 2, \{0, 1, 2\}, f, g)$는 세로 단순 영역의 자료이고, 그 영역 $K$와 경계 곡선열 $\Gamma$에 대하여
   $$
   \int_\Gamma xy\,dy = \int_K y = \frac{7}{3}
   $$
   이다. 여기서 $\int_K y$는 $(x, y)$에서의 값이 $y$인 함수의 $K$ 위의 적분이다.
2. (**가로 단순 영역 하나**) $u : [0, 1] \to \mathbb{R}$를 $u(y) = y^2$으로 정하고 값이 $0$인 상수함수를 $f$라 하자. $(0, 1, \{0, 1\}, f, u)$는 가로 단순 영역의 자료이고, 그 영역 $K = \{(x, y) : 0 \le y \le 1,\ 0 \le x \le y^2\}$와 경계 곡선열 $\Gamma$에 대하여
   $$
   \begin{gathered}
   \int_\Gamma -y\,dx = \int_\Gamma x\,dy = \frac{1}{3}, \\
   \int_\Gamma -y\,dx + x\,dy = 2 \operatorname{vol}(K) = \frac{2}{3}
   \end{gathered}
   $$
   이다.
3. (**편도함수로 만든 벡터장**) $U \subseteq \mathbb{R}^2$가 열린집합이고 $g : U \to \mathbb{R}$가 두 번 연속미분가능하며 $P = \partial_1 g$, $Q = \partial_2 g$라 하자. $K \subseteq U$가 어떤 자료의 세로 단순 영역이거나 가로 단순 영역이고 $\Gamma$가 그 자료의 경계 곡선열이면 $P$, $Q$는 연속미분가능하고
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx + Q\,dy = 0 \\
   &\quad = \int_K (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이며, $K$의 모든 점에서 $\partial_1 Q - \partial_2 P$의 값은 $0$이다. 예를 들어 $g(x, y) = x^2 y$이면 모든 단순 영역의 경계 곡선열에서 $\int_\Gamma 2xy\,dx + x^2\,dy = 0$이다.
4. (**직사각형의 넓이**) $a > 0$, $b > 0$이고 $E = \{(x, y) : 0 \le x \le a,\ 0 \le y \le b\}$를 자료 $(0, a, \{0, a\}, 0, b)$의 세로 단순 영역, $\Gamma$를 그 경계 곡선열이라 하자. 그러면
   $$
   \int_\Gamma -y\,dx + x\,dy = \int_E 2 = 2ab
   $$
   이고, 이 값은 [[line-integral-examples|선적분의 예]]의 (5)에서 꺾은선 $R_{a,b}$를 따라 직접 계산한 값과 같다.
:::

:::english
1. For the vertically simple region under $g(x) = 1 + |x - 1|$ on $[0, 2]$, $\int_\Gamma xy\,dy = \int_K y = 7/3$.
2. For the horizontally simple region $\{0 \le y \le 1,\ 0 \le x \le y^2\}$, $\int_\Gamma -y\,dx = \int_\Gamma x\,dy = 1/3$ and the sum is $2\operatorname{vol}(K) = 2/3$.
3. If $g$ is twice continuously differentiable, both sides of Green's theorem for $\partial_1 g\,dx + \partial_2 g\,dy$ are $0$.
4. For the rectangle $[0, a] \times [0, b]$, $\int_\Gamma -y\,dx + x\,dy = 2ab$, agreeing with the direct computation along the polygon.
:::

## 직관

그린 정리는 경계 위의 적분과 영역 위의 적분이 같다고 말할 뿐이라, 실제로 맞는지는 양쪽을 따로 계산해 보는 것이 가장 확실합니다. (1)에서는 위 그래프가 $x = 1$에서 꺾이므로 경계 쪽은 꺾인 두 조각을 따로 적분하고, 오른쪽 세로 변의 몫이 더해집니다. (2)는 세로로는 단순 영역으로 쓸 수 없는 집합에서도 가로 자료 하나로 그린 정리가 성립하는 것을 보입니다.

(3)은 퍼텐셜이 있는 벡터장의 경우입니다. 왼쪽은 닫힌 곡선열을 따른 적분이라 선적분의 기본정리로 $0$이고, 오른쪽은 혼합 편도함수의 대칭으로 피적분함수가 $0$입니다. 두 가지 다른 이유로 양쪽이 $0$이 됩니다.

(4)는 $-y\,dx + x\,dy$의 경계 적분이 넓이의 두 배라는 것을 직사각형에서 봅니다.

## 증명

:::idea
양쪽을 따로 계산합니다. 경계 쪽은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5), (6)의 공식으로, 영역 쪽은 같은 항목의 (2), (3)의 반복 적분으로 구합니다.
:::

:::proof
"단순 ($n$)"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 번호이다. 아래의 $P$, $Q$는 모두 $U = \mathbb{R}^2$ 위의 함수이고, 편도함수가 모두 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 마지막 문장에 의해 연속미분가능하다. 다항식의 적분은 [[antiderivative-and-integral-of-power|거듭제곱의 원시함수와 적분]]과 [[linearity-of-the-integral|적분의 선형성]]으로 구한다.

**1의 증명.** [[partition-of-an-interval|구간의 분할]]에 의해 $\{0, 1, 2\}$는 점이 $0, 1, 2$인 분할이다. $g$를 $[0, 1]$, $[1, 2]$로 제한한 함수는 값이 $2 - x$, $x$인 일차함수이므로 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 연속미분가능하고 그 도함수는 값이 $-1$, $1$인 상수함수이다. $f$도 같은 (4)에 의해 모든 조각에서 연속미분가능하고 도함수가 $0$이다. 모든 $x$에서 $f(x) = 0 < 1 \le g(x)$이므로 이것은 세로 단순 영역의 자료이다.

$P = 0$, $Q(x, y) = xy$로 두면 $\partial_1 Q(x, y) = y$이다. [[green-theorem|그린 정리]]의 (1)에 의해 $\int_\Gamma xy\,dy = \int_K y$이다. 단순 (3)의 (i)에서 모든 $x$에서 $f(x) < g(x)$이므로 $G_0(x) = \int_0^{g(x)} y\,dy = g(x)^2/2$이고, [[additivity-of-the-integral|적분의 구간 덧셈]]에 의해
$$
\begin{aligned}
\int_K y &= \int_0^1 \frac{(2 - x)^2}{2}\,dx + \int_1^2 \frac{x^2}{2}\,dx \\
&= \frac{7}{6} + \frac{7}{6} = \frac{7}{3}
\end{aligned}
$$
이다. $\int_0^1 (2 - x)^2\,dx = \int_0^1 (4 - 4x + x^2)\,dx = 4 - 2 + 1/3 = 7/3$이고 $\int_1^2 x^2\,dx = 8/3 - 1/3 = 7/3$이다.

경계 쪽을 단순 (5)의 (iii)으로 따로 계산하면, $f$의 항은 $f_i' = 0$이라 $0$이고, $g$의 항은
$$
\begin{aligned}
&-\int_0^1 x(2 - x) \cdot (-1)\,dx \\
&\quad - \int_1^2 x \cdot x \cdot 1\,dx \\
&= \frac{2}{3} - \frac{7}{3} = -\frac{5}{3}
\end{aligned}
$$
이다. 단순 (5)의 (ii)에 의해 오른쪽 변은 $\int_0^1 Q(2, 2s) \cdot 2\,ds = \int_0^1 8s\,ds = 4$, 왼쪽 변은 $\int_0^1 Q(0, s) \cdot 1\,ds = 0$이다. 합은 $-5/3 + 4 - 0 = 7/3$으로 같다.

**2의 증명.** $u$와 $f$는 [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 연속미분가능하고 $u'(y) = 2y$이며, 모든 $y \in [0, 1]$에서 $0 \le y^2$이므로 이것은 가로 단순 영역의 자료이다. $P(x, y) = -y$, $Q(x, y) = x$로 두면 $\partial_2 P$는 값이 $-1$, $\partial_1 Q$는 값이 $1$인 상수함수이다. 단순 (2)에 의해 $\operatorname{vol}(K) = \int_0^1 y^2\,dy = 1/3$이므로 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)와 그린 정리의 (1)에 의해 $\int_\Gamma -y\,dx = -\int_K (-1) = 1/3$, $\int_\Gamma x\,dy = \int_K 1 = 1/3$이고 합은 $2/3 = 2\operatorname{vol}(K)$이다.

경계 쪽을 따로 계산하면, 단순 (6)의 (i)에 의해 $\int_\Gamma x\,dy = \int_0^1 (y^2 - 0)\,dy = 1/3$이다. 단순 (6)의 (iii)에서 $u$의 항은 $\int_0^1 (-y)(2y)\,dy = -2/3$, $f$의 항은 $f' = 0$이라 $0$이다. 단순 (6)의 (ii)에 의해 아래 변은 $u(0) - f(0) = 0$이라 $\int_{\mu_0} P\,dx = 0$이고, 위 변은 $\int_{\mu_1} P\,dx = \int_0^1 P(s, 1) \cdot 1\,ds = -1$이다. 따라서 $\int_\Gamma -y\,dx = -2/3 - 0 + 0 - (-1) = 1/3$으로 같다.

**3의 증명.** 두 번 연속미분가능의 정의에 의해 $U$의 모든 점에서 $\partial_\ell g$와 $\partial_m \partial_\ell g$가 있고 연속이므로, 연속미분가능한 사상의 (1)의 마지막 문장에 의해 $P = \partial_1 g$, $Q = \partial_2 g$는 연속미분가능하다. $\partial_1 Q = \partial_1 \partial_2 g$이고 $\partial_2 P = \partial_2 \partial_1 g$이므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $U$의 모든 점에서 $\partial_1 Q - \partial_2 P = 0$이고, 조르당 가측 집합 위의 적분의 (4)에 의해 오른쪽은 $0$이다.

왼쪽: [[potential-of-a-vector-field|퍼텐셜]]의 (4)에 의해 $z$에서의 값이 $(\partial_1 g(z), \partial_2 g(z))$인 사상은 $U$ 위의 벡터장이고 $g$는 그 퍼텐셜이며, 이 벡터장은 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 $P$, $Q$로 만든 벡터장이다. 단순 (4)에 의해 $\Gamma$는 $U$ 안의 닫힌 곡선열이므로 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)에 의해 왼쪽은 $0$이다.

$g(x, y) = x^2 y$이면 $\partial_1 g(x, y) = 2xy$, $\partial_2 g(x, y) = x^2$이고 이계 편도함수의 값은 $2y$, $2x$, $2x$, $0$이라 모두 연속이므로 $g$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능하다.

**4의 증명.** 단순 (8)에 의해 $(0, a, \{0, a\}, 0, b)$는 세로 단순 영역의 자료이고 그 영역은 $E$이다. $P(x, y) = -y$, $Q(x, y) = x$이면 $\partial_1 Q - \partial_2 P$는 값이 $2$인 상수함수이고, 단순 (2)에 의해 $\operatorname{vol}(E) = \int_0^a b\,dx = ab$이므로 그린 정리의 (1)과 조르당 가측 집합 위의 적분의 (4)에 의해 $\int_\Gamma -y\,dx + x\,dy = 2ab$이다. 단순 (8)에 의해 이것은 $(0, 0)$, $(a, 0)$, $(a, b)$, $(0, b)$, $(0, 0)$을 차례로 잇는 꺾은선, 곧 [[line-integral-examples|선적분의 예]]의 (5)의 $R_{a,b}$를 따른 적분과 같고, 그 (5)의 값 $2ab$와 맞는다.
:::

## 예시와 반례

:::example[$x^2 y$로 만든 벡터장을 정사각형에서 직접]
(3)에서 $g(x, y) = x^2 y$, $K = \{(x, y) : 0 \le x \le 1,\ 0 \le y \le 1\}$(자료 $(0, 1, \{0, 1\}, 0, 1)$)이라 합시다. [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (5)의 (i)에 의해 $\int_\Gamma 2xy\,dx = \int_0^1 0\,dx - \int_0^1 2x\,dx = -1$입니다. (5)의 (iii)에서 두 그래프가 상수함수라 그래프의 항은 $0$이고, (5)의 (ii)에 의해 오른쪽 변은 $\int_0^1 1^2 \cdot 1\,ds = 1$, 왼쪽 변은 $\int_0^1 0^2 \cdot 1\,ds = 0$이므로 $\int_\Gamma x^2\,dy = 1$입니다. 두 몫은 각각 $-1$, $1$로 $0$이 아니지만, 합은 $0$입니다.
:::

## 확인 질문

:::check[$P$, $Q$가 상수함수이면 단순 영역의 경계 곡선열을 따른 $P\,dx + Q\,dy$의 적분은?]
$0$입니다. 상수함수의 편도함수는 모두 $0$이므로 [[green-theorem|그린 정리]]의 (1)의 오른쪽은 $0$입니다. 값이 $p$, $q$인 상수함수는 $g(x, y) = px + qy$의 편도함수이므로 (3)으로도 볼 수 있습니다.
:::

:::check[(1)에서 분할 $\{0, 1, 2\}$ 대신 $\{0, \tfrac{1}{2}, 1, 2\}$를 쓰면 무엇이 달라지는가?]
경계 곡선열은 아래 그래프와 위 그래프가 세 조각으로 나뉘어 곡선의 개수가 달라지지만, [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (7)의 (ii)에 의해 그 적분은 같습니다. 영역 $K$도 같으므로 양쪽 모두 $7/3$입니다.
:::
