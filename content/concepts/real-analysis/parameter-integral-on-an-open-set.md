---
title: 열린집합의 매개변수를 갖는 적분
title_en: Integrals Depending on a Parameter in an Open Set of ℝⁿ
aliases: [여러 변수의 매개변수 적분, 적분 기호 아래의 편미분, 선분을 따른 적분의 미분, differentiation under the integral sign in several variables, parameter integral]
kind: theorem
field: real-analysis
msc: ["26B05", "26A42"]
level: undergrad
summary: "U 가 ℝⁿ 의 열린집합이고 H 가 U × [a, b] 위의 연속함수이면 G(x) = ∫_a^b H(x, t) dt 는 U 에서 연속이다. x 에 대한 편도함수 ∂_jH 가 U × [a, b] 에서 있고 연속이면 G 는 연속미분가능하고 ∂_jG(x) = ∫_a^b ∂_jH(x, t) dt 이다. 별 모양 열린집합에서 기준점까지의 선분을 따른 적분이 그 예이다."
requires: [set, subset, function, cartesian-product, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, square-root-exists, real-valued-function, continuous-function, derivative, riemann-integral, continuous-implies-integrable, real-function-space, standard-basis, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, open-ball, interior-and-closure, subspace-topology, continuous-map, continuity-in-metric-spaces, lipschitz-map, composition-of-continuous-maps, subspace-and-continuity, continuity-agrees-with-analysis, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, continuous-function-on-a-rectangle, leibniz-integral-rule, partial-derivative, continuously-differentiable-map, closed-box-in-rn, fubini-theorem-on-a-box, iterated-integrals-on-a-box, star-shaped-open-set-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, Theorem 9.1.1 과 그 증명 (p.65–66), Exercise 9.1.5 (p.68), Exercise 9.1.6, 9.1.7 (p.69); 9.3절, Theorem 9.3.6 의 증명 (p.87)"
    checked: original
    note: "Theorem 9.1.1 은 직사각형 [a, b] × [c, d] 위에서 매개변수가 하나인 경우이고, 이 항목의 (2)는 좌표 방향마다 이 규칙을 쓴다. 매개변수가 하나일 때의 (1)은 p.65 가 I권의 Proposition 7.5.12 를 인용해 적는다. Exercise 9.1.5 는 매개변수가 ℝⁿ 의 열린집합 U 의 점이고 적분 구간이 [0, 1] 일 때 (3)에 해당하는 사실을 보이라는 문제이고 증명은 적지 않는다. 이 항목은 구간을 [a, b] 로 하고 (1), (2)를 나누어 적는다. (4)는 Theorem 9.3.6(푸앵카레 보조정리)의 증명이 적분 기호 아래에서 x_j 로 미분하는 곳에 쓰는 꼴이다. 출처는 그 자리에서 편도함수를 포함해 모든 것이 연속이라 허용된다고 적는다. Exercise 9.1.6 은 (0, 0) 에서만 연속이 깨지는 분수식의 매개변수 적분을 다루고, 반례 '한 변수씩은 연속인 함수' 와 같은 종류이다. 두 변수의 이름을 바꾸면 그 함수 xy³/(x² + y²)² 은 반례의 H 에 매개변수의 절반을 곱한 것이다. Exercise 9.1.7 은 연속인 함수의 편도함수가 (0, 0) 에서 연속이 아니어서 편도함수의 적분이 없는 예이고, (2)에서 ∂_jH 의 연속이 필요함을 보인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 구간 위의 실함수가 연속함수라는 것은 [[continuous-function|연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]], 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]], 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이며, 리만 적분가능과 $\int_a^b$는 [[riemann-integral|리만 적분]]의 것이다.

$U$가 $\mathbb{R}^n$의 열린집합이고 $a < b$인 실수 $a$, $b$에 대하여 $X = U \times [a, b]$라 하자. $X$에는 두 부분공간 거리로 만든 최대 거리([[metric-space-examples]]의 (4))를 준다. 곧 $(x, t)$와 $(x', t')$의 거리는 $\lVert x - x' \rVert$와 $|t - t'|$ 가운데 큰 것이다. 함수 $H : X \to \mathbb{R}$와 $t \in [a, b]$에 대하여, $x$에서의 값이 $H(x, t)$인 함수를 $H_t : U \to \mathbb{R}$라 한다. $j \in \{1, \dots, n\}$이고 $\partial_j H_t(x)$가 있으면 $\partial_j H(x, t) = \partial_j H_t(x)$로 쓴다. 곧 $t$를 고정하고 $x$의 $j$번째 좌표로 미분한 것이다.

다음이 성립한다. (1)–(3)에서 $H : X \to \mathbb{R}$는 연속이다.

1. (연속) $U$의 모든 점 $x$에서 $t$에서의 값이 $H(x, t)$인 함수 $[a, b] \to \mathbb{R}$는 연속함수이고, 따라서 리만 적분가능하다.
   $$
   G(x) = \int_a^b H(x, t)\,dt
   $$
   로 정한 함수 $G : U \to \mathbb{R}$는 연속이다.
2. (한 좌표에 대한 편미분) $j \in \{1, \dots, n\}$이고, $X$의 모든 점 $(x, t)$에서 $\partial_j H(x, t)$가 있으며, $(x, t)$에서의 값이 $\partial_j H(x, t)$인 함수 $\partial_j H : X \to \mathbb{R}$가 연속이라 하자. 그러면 $U$의 모든 점 $x$에서 $\partial_j G(x)$가 있고
   $$
   \partial_j G(x) = \int_a^b \partial_j H(x, t)\,dt
   $$
   이며, $\partial_j G : U \to \mathbb{R}$는 연속이다.
3. (연속미분가능) 모든 $j \in \{1, \dots, n\}$에서 (2)의 가정이 성립하면 $G$는 연속미분가능하다.
4. (기준점까지의 선분을 따른 적분) $U$가 점 $p \in U$에 대해 별 모양([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]])이고 $\theta : [0, 1] \to \mathbb{R}$가 연속함수라 하자. $f : U \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   &G(x) \\
   &\quad = \int_0^1 \theta(t)\,f((1 - t)p + tx)\,dt
   \end{aligned}
   $$
   로 정한 함수 $G : U \to \mathbb{R}$는 연속이다. $f$가 연속미분가능하면 $G$도 연속미분가능하고, 모든 $j$와 $U$의 모든 점 $x$에서
   $$
   \begin{aligned}
   &\partial_j G(x) = \int_0^1 \theta(t)\,t \\
   &\quad \cdot \partial_j f((1 - t)p + tx)\,dt
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number, and all notions are those of the corresponding entries. Let $U$ be an open set of $\mathbb{R}^n$, let $a < b$ be real numbers, and let $X = U \times [a, b]$ with the max metric of the two subspace metrics. For $H : X \to \mathbb{R}$ and $t \in [a, b]$, let $H_t : U \to \mathbb{R}$ be the function with value $H(x, t)$ at $x$; if $\partial_j H_t(x)$ exists, we write $\partial_j H(x, t) = \partial_j H_t(x)$. In (1)–(3), $H : X \to \mathbb{R}$ is continuous.

1. (Continuity) For every $x \in U$ the function $[a, b] \to \mathbb{R}$ with value $H(x, t)$ at $t$ is continuous, hence Riemann integrable, and the function $G : U \to \mathbb{R}$ given by $G(x) = \int_a^b H(x, t)\,dt$ is continuous.
2. (Partial derivative in one coordinate) Let $1 \le j \le n$, suppose $\partial_j H(x, t)$ exists at every point $(x, t)$ of $X$, and suppose the function $\partial_j H : X \to \mathbb{R}$ is continuous. Then $\partial_j G(x)$ exists and $\partial_j G(x) = \int_a^b \partial_j H(x, t)\,dt$ for every $x \in U$, and $\partial_j G : U \to \mathbb{R}$ is continuous.
3. (Continuous differentiability) If the assumption of (2) holds for every $1 \le j \le n$, then $G$ is continuously differentiable.
4. (Integrals along segments from the base point) Let $U$ be star-shaped with respect to $p \in U$ and let $\theta : [0, 1] \to \mathbb{R}$ be continuous. If $f : U \to \mathbb{R}$ is continuous, then the function $G : U \to \mathbb{R}$ given by $G(x) = \int_0^1 \theta(t)\,f((1 - t)p + tx)\,dt$ is continuous. If $f$ is continuously differentiable, then so is $G$, and $\partial_j G(x) = \int_0^1 \theta(t)\,t\,\partial_j f((1 - t)p + tx)\,dt$ for all $j$ and all $x \in U$.
:::

## 직관

$U$의 점 $x$마다 $[a, b]$ 위의 그래프가 하나씩 있고, $H$가 $0$ 이상이면 $G(x)$는 그 그래프 아래의 넓이입니다. $x$를 조금 움직이면 그래프가 조금 움직이고 넓이도 조금 바뀝니다((1)). 그래프의 각 점이 $x_j$ 방향으로 움직이는 빠르기가 $\partial_j H(x, t)$이면, 넓이가 바뀌는 빠르기는 그 빠르기를 $t$에 대하여 모두 더한 것입니다((2)). 적분과 편미분의 순서를 바꾸어도 된다는 말입니다.

매개변수가 실수 하나이고 닫힌구간을 움직이는 경우가 [[leibniz-integral-rule|라이프니츠 적분 규칙]]입니다. 편도함수는 한 좌표만 움직여 정하는 것이므로, 그 좌표 방향의 짧은 닫힌구간 위에서 라이프니츠 규칙을 쓰면 (2)의 등식이 나옵니다. 그러나 편도함수가 있다는 것만으로는 $G$가 미분가능한지 알 수 없고, 편도함수가 여러 변수의 함수로서 연속이어야 합니다. 그래서 매개변수를 $\mathbb{R}^n$의 점으로 본 (1)이 따로 필요합니다. (1)을 $H$ 대신 $\partial_j H$에 쓰면 편도함수의 연속이 나옵니다.

(4)는 별 모양 열린집합에서 기준점 $p$부터 $x$까지 곧게 걸어가며 $f$의 값을 가중치 $\theta(t)$로 더한 것입니다. 끝점 $x$를 $j$번째 방향으로 움직이면 시각 $t$에 지나는 점은 그 $t$배만큼 움직이므로 미분에 $t$가 곱해집니다.

## 증명

:::idea
연속은 한 점 $x_0$의 둘레에서만 보면 됩니다. $x_0$을 내부에 갖는 닫힌 상자 $Q \subseteq U$를 잡으면 $Q$와 $[a, b]$를 이어 붙인 것은 $\mathbb{R}^{n+1}$의 닫힌 상자이고, 마지막 좌표로 적분한 함수가 연속이라는 것은 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)에 있습니다. 편미분은 한 좌표만 움직여 라이프니츠 규칙을 씁니다.
:::

:::hint
$x$와 $j$를 고정하고 $x + \tau e_j$가 $U$에 머무는 닫힌구간 $J = [-\delta, \delta]$를 잡으세요. $[a, b] \times J$에서 $(t, \tau)$에서의 값이 $H(x + \tau e_j, t)$인 함수에 라이프니츠 규칙을 쓰고 $\tau = 0$에서 읽습니다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], "대응 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "편도 ($n$)"은 [[partial-derivative|편도함수와 방향 미분계수]], "연속 ($n$)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호이다.

**1의 증명.** *(단면.)* $x \in U$를 고정한다. $t$에서의 값이 $(x, t)$인 함수 $[a, b] \to X$는 두 점의 거리를 지키므로($(x, t)$와 $(x, t')$의 거리는 $|t - t'|$이다) 연속이고([[continuity-in-metric-spaces]]의 (1)에서 $\delta = \varepsilon$), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $t$에서의 값이 $H(x, t)$인 함수 $[a, b] \to \mathbb{R}$는 연속이다. [[continuity-agrees-with-analysis]]의 (3)에 의해 이것은 연속함수이고, [[continuous-implies-integrable|연속함수의 적분가능성]]에 의해 리만 적분가능하다. 그래서 $G : U \to \mathbb{R}$가 정해진다.

*(상자.)* $x_0 \in U$라 하자. $B(x_0, \rho) \subseteq U$인 양수 $\rho$가 있다. $s = \rho\,(4\sqrt{n})^{-1}$로 두고, 모든 $k$에서의 값이 $(x_0)_k - s$인 점과 $(x_0)_k + s$인 점이 정하는 닫힌 상자를 $Q$라 하자. $0 < s$이므로 $Q$는 비퇴화이고, 모든 변의 길이가 $2s$이며 $x_0 \in Q$이므로 상자 (4)에 의해 $Q$의 모든 점 $x$에서 $\lVert x - x_0 \rVert \le 2s\sqrt{n} = \rho/2 < \rho$이다. 그래서 $Q \subseteq U$이다. 상자 (5)에 의해 $\operatorname{Int} Q$는 $\mathbb{R}^n$의 열린집합이고 $x_0$을 원소로 갖는다.

*(이어 붙이기.)* $R = \{te_1 : a \le t \le b\} \subseteq \mathbb{R}^1$은 상자 (7)의 (i)에 의해 비퇴화 닫힌 상자이고, 상자 (8)에 의해 $Q \frown R = \{x \frown te_1 : x \in Q,\ a \le t \le b\}$는 $\mathbb{R}^{n+1}$의 비퇴화 닫힌 상자이다. 대응 (4)의 (i)과 (2)에 의해 $Q \frown R$의 점 $z$는 $x \in Q$, $t \in [a, b]$인 $x \frown te_1$으로 꼭 한 가지로 적히므로, $x \frown te_1$에서의 값이 $H(x, t)$인 함수 $F : Q \frown R \to \mathbb{R}$가 있다. 두 점 $z = x \frown te_1$, $z' = x' \frown t'e_1$에 대하여 대응 (4)의 (v)와 (2)에 의해 $\lVert x - x' \rVert \le \lVert z - z' \rVert$이고 $|t - t'| = \lVert te_1 - t'e_1 \rVert \le \lVert z - z' \rVert$이다. 그래서 $z$를 $(x, t)$로 보내는 함수 $Q \frown R \to X$는 $1$-립시츠이고 [[lipschitz-map|립시츠 사상]]의 (3)에 의해 연속이며, $F$는 이것과 $H$의 합성이므로 연속이다.

*(연속.)* [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)를 $N = n + 1$과 $Q \frown R$, $F$에 쓴다. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (7)에 의해 $Q \frown R$를 $\mathbb{R}^n$의 상자와 $\mathbb{R}^1$의 상자로 나누는 방법은 하나뿐이므로 그 두 상자는 $Q$와 $R$이다. 따라서 $x$에서의 값이 $\int_a^b F(x \frown te_1)\,dt = G(x)$인 함수 $G|_Q : Q \to \mathbb{R}$는 연속이고, 그 제한 $G|_{\operatorname{Int} Q}$도 연속이다([[subspace-and-continuity]]의 (2)). $\operatorname{Int} Q$는 $\mathbb{R}^n$의 열린집합이고 $U$에 포함되므로 $U$에서도 열린집합이다([[subspace-topology|부분공간 위상]]의 (3)의 (i)). [[subspace-and-continuity]]의 (4)에 의해 $G$는 $x_0$에서 연속이다. $x_0$은 $U$의 아무 점이므로 $G$는 연속이다.

**2의 증명.** *(직사각형.)* $x \in U$를 고정한다. 편도 (1)의 (i)에 의해 $B(x, \rho) \subseteq U$인 양수 $\rho$가 있고, $-\rho < \tau < \rho$인 모든 $\tau$에서 $x + \tau e_j \in U$이다. $\delta = \rho/2$, $J = [-\delta, \delta]$로 두고 $(t, \tau) \in [a, b] \times J$에서
$$
\begin{aligned}
F(t, \tau) &= H(x + \tau e_j, t), \\
E(t, \tau) &= \partial_j H(x + \tau e_j, t)
\end{aligned}
$$
로 정한다. $F$는 (1)의 증명의 $F$와 다른 이름이다. $\lVert (x + \tau e_j) - (x + \tau' e_j) \rVert = |\tau - \tau'|$이므로(연속 (4)의 (ii)와 $\lVert e_j \rVert = 1$) $(t, \tau)$를 $(x + \tau e_j, t)$로 보내는 함수 $[a, b] \times J \to X$는 두 최대 거리를 지키고, [[continuous-function-on-a-rectangle]]의 (1)에 의해 $[a, b] \times J$의 위상은 최대 거리의 거리위상이므로 이 함수는 연속이다. $H$와 $\partial_j H$가 연속이므로 $F$와 $E$는 $[a, b] \times J$ 위의 연속함수이다.

*(라이프니츠 규칙.)* $t \in [a, b]$를 고정하면, 편도 (2)를 $H_t$와 직선 $x + \tau e_j$에 써서 $\tau$에서의 값이 $F(t, \tau)$인 함수 $J \to \mathbb{R}$는 미분가능하고 그 도함수의 $\tau$에서의 값은 $E(t, \tau)$이다. 그래서 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 가정이 맞고, 그 (1)에 의해 $\tau$에서의 값이 $\int_a^b F(t, \tau)\,dt = G(x + \tau e_j)$인 함수 $J \to \mathbb{R}$는 $0$에서 미분가능하며 그 미분계수는 $\int_a^b E(t, 0)\,dt = \int_a^b \partial_j H(x, t)\,dt$이다. [[derivative|미분계수와 도함수]]의 (2)에 의해 이 함수를 열린구간 $(-\delta, \delta)$로 제한해도 $0$에서의 미분계수는 같다. 편도함수의 정의에 의해 $\partial_j G(x)$가 있고 그 값은 $\int_a^b \partial_j H(x, t)\,dt$이다.

*(연속.)* $\partial_j H : X \to \mathbb{R}$는 연속이므로 (1)을 $H$ 대신 $\partial_j H$에 쓰면, $x$에서의 값이 $\int_a^b \partial_j H(x, t)\,dt = \partial_j G(x)$인 함수는 연속이다.

**3의 증명.** (2)에 의해 모든 $j$에서 $U$의 모든 점에서 $\partial_j G$가 있고 $\partial_j G : U \to \mathbb{R}$가 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 마지막 문장에 의해 $G$는 연속미분가능하다.

**4의 증명.** $a = 0$, $b = 1$로 두고 $X = U \times [0, 1]$이라 하자. $(x, t) \in X$이면 별 모양의 정의에 의해 $q(x, t) = (1 - t)p + tx$는 $U$의 점이다. $(x, t)$에서의 값이 $x$, $t$인 두 함수는 [[lipschitz-map|립시츠 사상]]의 (6)의 (iv)에 의해 연속이므로, 연속 (2)와 (3)에 의해 $q : X \to \mathbb{R}^n$은 연속이고, 값이 모두 $U$에 들므로 $U$로의 함수로 보아도 연속이다([[subspace-and-continuity]]의 (3)의 (i)). $f$가 연속이면 합성과 곱의 연속(연속 (2))에 의해
$$
H(x, t) = \theta(t)\,f(q(x, t))
$$
로 정한 $H : X \to \mathbb{R}$는 연속이고($\theta$는 [[continuity-agrees-with-analysis]]의 (3)에 의해 거리공간의 뜻으로도 연속이다), (1)에 의해 $G$는 연속이다.

$f$가 연속미분가능하다고 하자. $f$는 연속이다([[continuously-differentiable-map|연속미분가능한 사상]]의 (3)). $(x, t) \in X$와 $j$를 고정하고 $y = q(x, t)$라 하자. $x + \tau e_j \in U$이면
$$
q(x + \tau e_j, t) = y + \tau(te_j)
$$
이다. $\partial_j f(y)$가 있으므로 편도 (4)의 (ii)에 의해 $f$는 $y$에서 $te_j$ 방향으로 미분가능하고 그 미분계수는 $t\,\partial_j f(y)$이다($t = 0$이면 $0$이다). 그래서 $0$ 둘레의 열린구간에서 $\tau$에서의 값이 $f(q(x + \tau e_j, t))$인 함수의 $0$에서의 미분계수는 $t\,\partial_j f(y)$이고, 편도함수의 정의와 편도 (5)의 상수배에 의해
$$
\partial_j H(x, t) = \theta(t)\,t\,\partial_j f(q(x, t))
$$
이다. $\partial_j f : U \to \mathbb{R}$는 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 (1)) $\partial_j H : X \to \mathbb{R}$도 연속이다. 모든 $j$에서 그러하므로 (3)에 의해 $G$는 연속미분가능하고, (2)가 $\partial_j G$의 식이다.
:::

## 예시와 반례

:::example[원점까지의 선분을 따른 제곱의 적분]
$n = 2$, $U = \mathbb{R}^2$, $[a, b] = [0, 1]$이고 $H(x, t) = (x_1 + tx_2)^2$이라 합시다. $H$와
$$
\begin{gathered}
\partial_1 H(x, t) = 2(x_1 + tx_2), \\
\partial_2 H(x, t) = 2t(x_1 + tx_2)
\end{gathered}
$$
는 좌표와 $t$의 합과 곱이므로 연속입니다. (2)로 구한 편도함수는
$$
\begin{aligned}
\partial_1 G(x) &= \int_0^1 2(x_1 + tx_2)\,dt \\
&= 2x_1 + x_2, \\
\partial_2 G(x) &= \int_0^1 2t(x_1 + tx_2)\,dt \\
&= x_1 + \tfrac{2}{3}x_2
\end{aligned}
$$
입니다. 적분을 먼저 하면 $G(x) = x_1^2 + x_1x_2 + \tfrac{1}{3}x_2^2$이고, 이것을 편미분한 것과 같습니다.
:::

:::counterexample[한 변수씩은 연속인 함수]
$n = 1$, $U = \mathbb{R}^1$, $[a, b] = [0, 1]$이고, $(x, t) \ne (0_{\mathbb{R}^1}, 0)$이면
$$
H(x, t) = \frac{2x_1^2t}{(x_1^2 + t^2)^2}
$$
이고 $H(0_{\mathbb{R}^1}, 0) = 0$인 함수를 봅시다. $x$를 고정하면 $t$의 연속함수이고, $t$를 고정하면 $x$의 연속함수입니다. $x = 0_{\mathbb{R}^1}$이거나 $t = 0$이면 값이 모두 $0$이고, 그 밖에서는 분모가 $0$이 되지 않기 때문입니다. 그러나 $0 < s \le 1$일 때 $H(se_1, s) = (2s)^{-1}$이 끝없이 커지므로 $H$는 $(0_{\mathbb{R}^1}, 0)$에서 연속이 아닙니다.

$x_1 \ne 0$이면 $t$에서의 값이 $-x_1^2(x_1^2 + t^2)^{-1}$인 함수의 도함수가 $H(x, t)$이므로
$$
G(x) = 1 - \frac{x_1^2}{x_1^2 + 1} = \frac{1}{1 + x_1^2}
$$
이고, $G(0_{\mathbb{R}^1}) = 0$입니다. $x$가 $0_{\mathbb{R}^1}$에 가까워지면 $G(x)$는 $1$에 가까워지므로 $G$는 $0_{\mathbb{R}^1}$에서 연속이 아닙니다. (1)의 가정은 두 변수에 대해 한꺼번에 연속이라는 것이고, 한 변수씩의 연속으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[한 좌표에서만 (2) 의 가정이 성립하면 G 는 연속미분가능한가?]
그렇지 않을 수 있습니다. $n = 2$, $U = \mathbb{R}^2$, $H(x, t) = x_1 + |x_2|$이면 $H$는 연속이고 $\partial_1 H(x, t) = 1$도 연속이므로 $j = 1$에서 (2)를 쓸 수 있습니다. $[a, b] = [0, 1]$이면 $G(x) = x_1 + |x_2|$이고 $\partial_1 G(x) = 1$이지만, $x_2 = 0$인 점에서 $\partial_2 G(x)$가 없습니다. (3)은 모든 $j$에서의 가정을 씁니다.
:::

:::check[(4) 에서 θ(t) = 1 이고 f 가 상수함수이면 G 와 그 편도함수는 무엇인가?]
$f$의 값이 $c$이면 $G(x) = \int_0^1 c\,dt = c$이고, $\partial_j f = 0$이므로 (4)의 식은 $\partial_j G(x) = \int_0^1 t \cdot 0\,dt = 0$입니다. 상수함수의 편도함수가 $0$이라는 것과 맞습니다. $f$가 $k$번째 좌표 함수이고 $p = 0_{\mathbb{R}^n}$이면 $G(x) = \int_0^1 tx_k\,dt = \tfrac{1}{2}x_k$이고, (4)의 식도 $\partial_k G(x) = \int_0^1 t\,dt = \tfrac{1}{2}$입니다.
:::

:::check[증명의 (1) 에서 U 전체 대신 닫힌 상자 Q 를 쓴 까닭은?]
[[iterated-integrals-on-a-box|상자 위의 반복 적분]]은 닫힌 상자 위의 연속함수에 관한 것이고, 그 증명은 콤팩트한 집합 위의 연속함수가 고르게 연속이라는 데 기댑니다. $U$는 닫힌 상자도 콤팩트 집합도 아닐 수 있습니다. 연속은 점마다의 성질이고 점 둘레에서만 보면 되므로, 점마다 $U$ 안의 작은 상자 하나를 잡으면 충분합니다.
:::
