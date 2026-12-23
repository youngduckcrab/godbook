---
title: 뒤아멜 적분의 미분
title_en: Differentiation of Duhamel Integrals
aliases: [뒤아멜 적분, 뒤아멜 원리, 위끝과 피적분함수에 함께 나오는 변수의 미분, Duhamel integral, "Duhamel's principle", variable upper limit in a parameter integral]
kind: theorem
field: real-analysis
msc: ["26A24", "26A42", "35A09"]
level: undergrad
summary: "u(x, t) = ∫₀ᵗ P(x, t − s, s)ds 는 P 가 연속이면 연속이고, P 의 둘째 변수에 대한 도함수 D 가 있고 연속이면 t 에 대하여 미분할 수 있으며 그 미분계수는 P(x, 0, t) + ∫₀ᵗ D(x, t − s, s)ds 이다. t = 0 과 구간의 끝점에서도 성립한다. 여기서 동차 방정식의 해를 시작 시각 s 마다 모아 비동차 방정식의 해를 만드는 뒤아멜 원리를 얻는다."
requires: [absolute-value, order-properties-of-reals, real-number-arithmetic, chain-rule, continuous-implies-integrable, square-root-exists, interval, metric-space, metric-space-examples, continuous-map, derivative, oriented-integral, rn-identifications-and-concatenation, partial-differential-equation, change-of-variables, max-metric-and-product-topology, maps-into-a-product, partial-derivatives-of-improper-parameter-integrals, continuity-of-parameter-integral, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, one-sided-derivative, leibniz-integral-rule, linearity-of-the-integral, fundamental-theorem-of-calculus-second-form]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in ℝⁿ 장, Nonhomogeneous Wave Equations 절, Theorem (Duhamel's Principle)과 증명, wave_equ_Rn.tex:1168–1224; Heat Equation 장, Non-homogeneous Heat Equation, Diffusion with a Source 소절, heat.tex:264–313"
    checked: original
    note: "출처의 정리는 파동방정식에 대한 것이다. 시작 시각 s 마다 v(x, 0, s) = 0 이고 시간에 대한 편도함수의 처음 값이 w(x, s) 인 동차 방정식의 해 v 를 잡아 u(x, t) = ∫₀ᵗ v(x, t−s, s)ds 로 두면 오른쪽이 w 인 비동차 방정식의 해가 된다. 증명은 t 로 미분하는 식을 근거 없이 바로 쓰고, x 로 미분하는 것은 v 가 'at least of class C²' 라는 것으로 정당화한다. 열방정식의 자리는 같은 꼴의 식을 s 가 t 로 갈 때의 극한으로 계산한다. 이 항목은 그 미분의 식을 (1)–(3)으로 따로 떼어 가정과 함께 진술하고 증명하며, (5)는 시간에 대하여 1계인 방정식의 경우이다."
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, Exercise 9.1.9 (p.70)"
    checked: original
    note: "연습문제는 F(x, y) = g(x) + ∫₀^y h(x, s)ds 가 연속미분가능하고 ∂F/∂y = h, F(x, 0) = g(x) 의 해임을 보이라는 것이다. g = 0 인 경우가 이 항목에서 P(x, τ, s) = h(x, s) 로 둔 뒤아멜 적분이고, h 가 x 에 따르지 않으면 확인 질문 'P 가 τ 에 따르지 않으면 (2) 는 어떤 정리가 되는가?'의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$I$는 점을 둘 이상 갖고 $0$을 원소로 갖는 [[interval|구간]]이다. 예를 들어 $\mathbb{R}$, $[0, \infty)$, $[0, T]$($T > 0$)이다. $(X, d_X)$는 [[metric-space|거리공간]]이고, $\mathbb{R}$과 그 부분집합에는 보통 거리를 준다. 곱집합에는 최대 거리([[metric-space-examples]]의 (4))를 준다. 곧 $X \times I \times I$의 두 점 $(x, \tau, s)$, $(x', \tau', s')$의 거리는 $d_X(x, x')$, $|\tau - \tau'|$, $|s - s'|$ 가운데 가장 큰 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 미분가능과 미분계수는 [[derivative]]의 것이고, 구간의 원소인 끝점에서도 그 뜻으로 쓴다. $\int_0^t$는 [[oriented-integral|방향 있는 적분]]의 것이므로 $t < 0$이어도 된다.

**뒤아멜 적분.** $P : X \times I \times I \to \mathbb{R}$가 연속이라 하자. $t \in I$이고 $s$가 $0$과 $t$ 사이에 있으면 $s$와 $t - s$는 모두 $I$의 원소이다. $x \in X$, $t \in I$에 대하여
$$
u(x, t) = \int_0^t P(x, t - s, s)\,ds
$$
로 정한 함수 $u : X \times I \to \mathbb{R}$를 $P$의 **뒤아멜 적분**(Duhamel integral)이라 한다. $P$의 둘째 변수를 $\tau$, 셋째 변수를 $s$로 쓴다.

다음이 성립한다.

1. (연속) $u : X \times I \to \mathbb{R}$는 연속이고, $X$의 모든 $x$에서 $u(x, 0) = 0$이다.
2. ($t$에 대한 미분) 모든 $x \in X$, $s \in I$에서 $\tau$에서의 값이 $P(x, \tau, s)$인 함수 $I \to \mathbb{R}$가 미분가능하고, 그 $\tau$에서의 미분계수를 $D(x, \tau, s)$라 할 때 $D : X \times I \times I \to \mathbb{R}$가 연속이라 하자. 그러면 모든 $x \in X$에서 $t$에서의 값이 $u(x, t)$인 함수 $I \to \mathbb{R}$는 미분가능하고, $I$의 모든 $t$에서(끝점에서도) 그 미분계수는
   $$
   \begin{aligned}
   w(x, t) &= P(x, 0, t) \\
   &\quad + \int_0^t D(x, t - s, s)\,ds
   \end{aligned}
   $$
   이다. $w : X \times I \to \mathbb{R}$는 연속이고 $w(x, 0) = P(x, 0, 0)$이다.
3. ($x$에 대한 미분) $X$가 점을 둘 이상 갖는 구간이라 하자. 모든 $\tau, s \in I$에서 $x$에서의 값이 $P(x, \tau, s)$인 함수 $X \to \mathbb{R}$가 미분가능하고, 그 $x$에서의 미분계수를 $Q(x, \tau, s)$라 할 때 $Q : X \times I \times I \to \mathbb{R}$가 연속이라 하자. 그러면 모든 $t \in I$에서 $x$에서의 값이 $u(x, t)$인 함수 $X \to \mathbb{R}$는 미분가능하고, $X$의 모든 $x$에서(끝점에서도) 그 미분계수는 $Q$의 뒤아멜 적분
   $$
   \int_0^t Q(x, t - s, s)\,ds
   $$
   이다. 이것은 $X \times I$에서 연속이다.
4. (편도함수) $U$가 공집합이 아닌 열린구간이고 $X = U$라 하자. $I$의 안쪽 점, 곧 $a < t < b$인 $a, b \in I$가 있는 $t$ 전체의 집합을 $I^\circ$라 하고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 순서쌍 표기로
   $$
   \begin{aligned}
   E &= \{(x, t) \in \mathbb{R}^2 : \\
   &\qquad x \in U,\ t \in I\}, \\
   G &= \{(x, t) \in \mathbb{R}^2 : \\
   &\qquad x \in U,\ t \in I^\circ\}
   \end{aligned}
   $$
   라 하자. $G$는 $\mathbb{R}^2$의 열린집합이다. $u$를 $(x, t)$에서의 값이 $u(x, t)$인 함수 $E \to \mathbb{R}$로도 본다.
   - (i) $u : E \to \mathbb{R}$는 연속이다.
   - (ii) (2)의 가정이 성립하면 $G$의 모든 점에서 $\partial_2 u$가 있고 $\partial_2 u(x, t) = w(x, t)$이다.
   - (iii) (3)의 가정이 성립하면 $G$의 모든 점에서 $\partial_1 u$가 있고 $\partial_1 u(x, t) = \int_0^t Q(x, t - s, s)\,ds$이다. $Q$도 (3)의 가정을 만족하고 그 $x$에 대한 미분계수가 $R$이면 $G$의 모든 점에서 $\partial_1\partial_1 u$가 있고 $\partial_1\partial_1 u(x, t) = \int_0^t R(x, t - s, s)\,ds$이다.
   - (iv) (ii)와 (iii)의 오른쪽 식은 모두 $E$에서 연속인 함수를 정한다. 곧 있다고 한 편도함수는 $G$에서 연속이고, $E$까지 연속으로 넓혀진다.
5. (**뒤아멜 원리**, 시간에 대하여 1계인 경우) (4)의 상황에서 $a_0$, $a_1$, $a_2$가 실수이고 $g : U \times I \to \mathbb{R}$가 함수라 하자. $P$가 (2)의 가정을 만족하고, $a_1 \ne 0$이거나 $a_2 \ne 0$이면 $P$가 (3)의 가정도 만족하며, $a_2 \ne 0$이면 $Q$도 (3)의 가정을 만족한다고 하자. $U$의 모든 $x$와 $I$의 모든 $\tau$, $s$에서
   $$
   \begin{aligned}
   D(x, \tau, s) &= a_0P(x, \tau, s) \\
   &\quad + a_1Q(x, \tau, s) \\
   &\quad + a_2R(x, \tau, s), \\
   P(x, 0, s) &= g(x, s)
   \end{aligned}
   $$
   이면(계수가 $0$인 항은 없는 것으로 본다), $u$는 $E$에서 연속이고, 모든 $x \in U$에서 $u(x, 0) = 0$이며, $G$에서
   $$
   \begin{aligned}
   \partial_2 u &= a_0u + a_1\,\partial_1 u \\
   &\quad + a_2\,\partial_1\partial_1 u + g
   \end{aligned}
   $$
   의 [[partial-differential-equation|고전적 해]]이다.
:::

:::english
$I$ is an interval with at least two points that contains $0$, for example $\mathbb{R}$, $[0, \infty)$ or $[0, T]$ with $T > 0$. $(X, d_X)$ is a metric space and products carry the maximum metric. Differentiability is also meant at endpoints belonging to the interval, and $\int_0^t$ is the oriented integral, so $t < 0$ is allowed.

**Duhamel integral.** Let $P : X \times I \times I \to \mathbb{R}$ be continuous. If $t \in I$ and $s$ lies between $0$ and $t$, then $s$ and $t - s$ both belong to $I$. The function $u : X \times I \to \mathbb{R}$, $u(x, t) = \int_0^t P(x, t - s, s)\,ds$, is the **Duhamel integral** of $P$. The second variable of $P$ is written $\tau$ and the third $s$.

1. (Continuity) $u$ is continuous, and $u(x, 0) = 0$ for all $x \in X$.
2. (Derivative in $t$) Suppose that for all $x \in X$ and $s \in I$ the function of $\tau$ with value $P(x, \tau, s)$ is differentiable on $I$, with derivative $D(x, \tau, s)$, and that $D : X \times I \times I \to \mathbb{R}$ is continuous. Then for every $x \in X$ the function of $t$ with value $u(x, t)$ is differentiable on $I$, endpoints included, with derivative $w(x, t) = P(x, 0, t) + \int_0^t D(x, t - s, s)\,ds$. The function $w : X \times I \to \mathbb{R}$ is continuous and $w(x, 0) = P(x, 0, 0)$.
3. (Derivative in $x$) Let $X$ be an interval with at least two points. Suppose that for all $\tau, s \in I$ the function of $x$ with value $P(x, \tau, s)$ is differentiable on $X$, with derivative $Q(x, \tau, s)$, and that $Q : X \times I \times I \to \mathbb{R}$ is continuous. Then for every $t \in I$ the function of $x$ with value $u(x, t)$ is differentiable on $X$, endpoints included, and its derivative is the Duhamel integral $\int_0^t Q(x, t - s, s)\,ds$ of $Q$, which is continuous on $X \times I$.
4. (Partial derivatives) Let $U$ be a nonempty open interval and $X = U$. Let $I^\circ$ be the set of interior points of $I$, that is, of those $t$ for which there are $a, b \in I$ with $a < t < b$, and let $E = \{(x, t) \in \mathbb{R}^2 : x \in U, t \in I\}$ and $G = \{(x, t) \in \mathbb{R}^2 : x \in U, t \in I^\circ\}$. $G$ is an open set of $\mathbb{R}^2$. We also regard $u$ as a function $E \to \mathbb{R}$. (i) $u : E \to \mathbb{R}$ is continuous. (ii) Under the hypothesis of (2), $\partial_2 u$ exists at every point of $G$ and $\partial_2 u(x, t) = w(x, t)$. (iii) Under the hypothesis of (3), $\partial_1 u$ exists at every point of $G$ and $\partial_1 u(x, t) = \int_0^t Q(x, t - s, s)\,ds$. If $Q$ also satisfies the hypothesis of (3), with derivative $R$ in $x$, then $\partial_1\partial_1 u$ exists at every point of $G$ and $\partial_1\partial_1 u(x, t) = \int_0^t R(x, t - s, s)\,ds$. (iv) The right-hand sides in (ii) and (iii) all define continuous functions on $E$; thus the partial derivatives asserted to exist are continuous on $G$ and extend continuously to $E$.
5. (**Duhamel's principle**, first order in time) In the situation of (4), let $a_0, a_1, a_2$ be real numbers and $g : U \times I \to \mathbb{R}$ a function. Suppose that $P$ satisfies the hypothesis of (2), that $P$ also satisfies the hypothesis of (3) if $a_1 \ne 0$ or $a_2 \ne 0$, and that $Q$ satisfies the hypothesis of (3) if $a_2 \ne 0$. If $D = a_0P + a_1Q + a_2R$ on $U \times I \times I$ (terms with coefficient $0$ being omitted) and $P(x, 0, s) = g(x, s)$ for all $x \in U$, $s \in I$, then $u$ is continuous on $E$, $u(x, 0) = 0$ for all $x \in U$, and $u$ is a classical solution of $\partial_2 u = a_0u + a_1\,\partial_1 u + a_2\,\partial_1\partial_1 u + g$ on $G$.
:::

## 직관

막대에 열을 계속 넣는다고 합시다. 시각 $s$ 무렵의 짧은 시간 $ds$ 동안 들어온 열은 그때 새로 생긴 작은 초기 온도 $g(x, s)\,ds$와 같고, 그 뒤로는 열원이 없는 것처럼 퍼집니다. 시각 $t$까지 $t - s$만큼의 시간이 지났으므로 이 몫은 $P(x, t - s, s)\,ds$입니다. 모든 $s$에 대하여 더한 것이 뒤아멜 적분이고, 이것이 비동차 방정식의 해라는 말이 (5)입니다. 상미분방정식의 비동차 방정식을 적분으로 푸는 것과 같은 생각입니다.

$u$를 $t$로 미분할 때 $t$는 두 곳에 있습니다. 적분의 위끝을 움직이면 맨 끝의 값 $P(x, 0, t)$가 새로 들어오고, 적분 안의 $t - s$를 움직이면 이미 들어온 몫들이 바뀝니다. (2)의 두 항이 바로 이 둘입니다. 앞의 항이 $g(x, t)$가 되고 뒤의 항이 동차 방정식의 오른쪽이 됩니다.

시각 $0$에서 시작하는 문제에서는 $I = [0, \infty)$이고 $\tau = 0$도 끝점입니다. 그래서 (2)는 끝점에서도 성립하도록 진술했습니다. $D$가 $\tau = 0$까지 연속이라는 가정은 이미 들어온 몫이 들어온 직후에도 얌전히 바뀐다는 뜻입니다.

## 증명

:::idea
$t \ne 0$이면 $s = \sigma t$로 치환해 적분 구간을 $[0, 1]$로 고정합니다. 그러면 연속과 $x$에 대한 미분은 매개변수가 있는 적분의 일반적인 정리로 얻습니다. $t$에 대한 미분은 원래의 꼴에서 차이 $u(x, t') - u(x, t)$를 새로 들어온 구간과 이미 있던 구간으로 나누어 어림합니다.
:::

:::hint
$0 \le t < t'$이면
$$
\begin{aligned}
&u(x, t') - u(x, t) \\
&= \int_t^{t'} P(x, t' - s, s)\,ds \\
&\quad + \int_0^t \bigl(P(x, t' - s, s) \\
&\qquad\qquad - P(x, t - s, s)\bigr)\,ds
\end{aligned}
$$
입니다. 첫째 적분의 값은 $(t' - t)P(x, 0, t)$에 가깝고, 둘째에는 $s$마다 평균값 정리를 쓰세요.
:::

:::proof
$t \in I$이고 $s$가 $0$과 $t$ 사이에 있으면 $t - s$도 $0$과 $t$ 사이에 있으므로 둘 다 구간 $I$의 원소이다. $s$에서의 값이 $P(x, t - s, s)$인 함수는 연속이므로 적분이 정해진다.

**1의 증명.** $u(x, 0) = 0$은 방향 있는 적분의 정의이다. $X \times I$의 모든 $(x, t)$에서
$$
\begin{aligned}
&(\ast) \quad u(x, t) \\
&\quad = t\int_0^1 P(x, (1 - \sigma)t, \sigma t)\,d\sigma
\end{aligned}
$$
이다. $t = 0$이면 양쪽이 $0$이고, $t \ne 0$이면 $0$과 $t$를 끝점으로 하는 닫힌구간 위에서 $s$에서의 값이 $P(x, t - s, s)$인 함수에 [[change-of-variables|치환적분]]의 (3)을 $a = 0$, $b = 1$, $m = t$, $k = 0$으로 쓴 것이다. $((x, t), \sigma)$를 $(x, (1 - \sigma)t, \sigma t)$로 보내는 함수 $(X \times I) \times [0, 1] \to X \times I \times I$는 세 성분이 모두 연속이므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)) 연속이다([[maps-into-a-product]]). 따라서 $(\ast)$의 피적분함수는 $(X \times I) \times [0, 1]$에서 연속이고, [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (2)를 거리공간 $X \times I$에 쓰면 $(\ast)$의 적분은 $(x, t)$의 연속함수이다. $u$는 이것과 $t$의 곱이므로 연속이다.

**2의 증명.** $w$의 연속은 $D$의 뒤아멜 적분에 (1)을 쓴 것과 $P$의 연속에서 나오고, $w(x, 0) = P(x, 0, 0)$은 정의이다. $x \in X$를 고정하고 $p(\tau, s) = P(x, \tau, s)$, $q(\tau, s) = D(x, \tau, s)$, $h(t) = u(x, t)$, $w(t) = w(x, t)$로 쓴다.

*1단계: $0$ 이상인 쪽.* $T \in I$이고 $T > 0$이라 하자. $h|_{[0, T]}$가 미분가능하고 도함수가 $w|_{[0, T]}$임을 보인다. $\varepsilon > 0$이라 하자. $p$와 $q$는 $[0, T] \times [0, T]$에서, $w$는 $[0, T]$에서 고르게 연속이므로([[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (1), [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (3)) 양수 $\delta$가 있어, 두 점의 좌표가 각각 $\delta$보다 작게 다르면 $p$, $q$, $w$의 값의 차의 절댓값이 $\varepsilon$보다 작다. $0 \le t < t' \le T$이고 $\eta = t' - t < \delta$라 하자. $s \in [0, t]$이면 $t - s$와 $t' - s$가 모두 $[0, T]$의 원소이므로, 적분 구간을 $t$에서 나누면([[oriented-integral|방향 있는 적분]]의 (2)) $h(t') - h(t) = A_1 + A_2$이다. 여기서
$$
\begin{aligned}
A_1 &= \int_t^{t'} p(t' - s, s)\,ds, \\
A_2 &= \int_0^t \bigl(p(t' - s, s) \\
&\qquad\quad - p(t - s, s)\bigr)\,ds
\end{aligned}
$$
이다.

$s \in [t, t']$이면 $0 \le t' - s \le \eta < \delta$이고 $|s - t| \le \eta < \delta$이므로 $|p(t' - s, s) - p(0, t)| < \varepsilon$이다. 따라서 $|A_1 - \eta\,p(0, t)| \le \varepsilon\eta$이다([[oriented-integral|방향 있는 적분]]의 (3)).

$s \in [0, t]$이면 [[mean-value-theorem|평균값 정리]]에 의해 $p(t' - s, s) - p(t - s, s) = \eta\,q(\xi, s)$이고 $t - s < \xi < t' - s$인 $\xi$가 있다. $|\xi - (t - s)| < \delta$이므로
$$
\begin{aligned}
&|p(t' - s, s) - p(t - s, s) \\
&\quad - \eta\,q(t - s, s)| \le \varepsilon\eta
\end{aligned}
$$
이다. 이 부등식에는 $\xi$가 나오지 않고, 왼쪽의 절댓값 안은 $s$의 연속함수이다. $[0, t]$에서 적분하면 $\bigl|A_2 - \eta\int_0^t q(t - s, s)\,ds\bigr| \le \varepsilon\eta t \le \varepsilon\eta T$이다. 두 어림을 더하면
$$
|h(t') - h(t) - \eta\,w(t)| \le (1 + T)\varepsilon\eta
$$
이다. $|w(t') - w(t)| < \varepsilon$이므로 왼쪽의 $w(t)$를 $w(t')$으로 바꾼 것은 $(2 + T)\varepsilon\eta$ 이하이다. 그러므로 $c, r \in [0, T]$이고 $0 < |r - c| < \delta$이면, $c < r$이든 $r < c$이든
$$
\left|\frac{h(r) - h(c)}{r - c} - w(c)\right| \le (2 + T)\varepsilon
$$
이다. $\varepsilon$은 아무 양수이므로 원하는 것을 얻는다.

*2단계: $0$ 이하인 쪽.* $T \in I$이고 $T < 0$이라 하자. $I^- = \{-t : t \in I\}$도 $0$을 원소로 갖는 구간이고, $P^-(x, \tau, s) = -P(x, -\tau, -s)$로 정한 $P^- : X \times I^- \times I^- \to \mathbb{R}$는 연속이며 $\tau$에 대한 미분계수는 $D^-(x, \tau, s) = D(x, -\tau, -s)$이다. $r \in I^-$일 때 $s$를 $-s$로 치환하면([[change-of-variables|치환적분]]의 (3), $m = -1$)
$$
\begin{aligned}
&\int_0^r P^-(x, r - s, s)\,ds \\
&\quad = \int_0^{-r} P(x, -r - s, s)\,ds \\
&\quad = h(-r)
\end{aligned}
$$
이다. $P^-$와 $-T > 0$에 1단계를 쓰면, $r$에서의 값이 $h(-r)$인 함수는 $[0, -T]$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&P^-(x, 0, r) \\
&\quad + \int_0^r D^-(x, r - s, s)\,ds \\
&= -P(x, 0, -r) \\
&\quad - \int_0^{-r} D(x, -r - s, s)\,ds \\
&= -w(-r)
\end{aligned}
$$
이다. 연쇄법칙에 의해 $h$는 $[T, 0]$에서 미분가능하고 도함수는 $w$이다.

*3단계: $I$ 전체.* $c \in I$라 하자. $c > 0$이면, $c$가 $I$의 최댓값일 때는 $T = c$로, 아닐 때는 $c < T$인 $T \in I$로 1단계를 쓴다. $c$ 가까이의 $I$의 점은 모두 $[0, T]$의 원소이므로 $h$는 $c$에서 미분가능하고 $h'(c) = w(c)$이다([[derivative]]의 (2)). $c < 0$이면 같은 방법으로 2단계를 쓴다. $c = 0$이라 하자. $I$의 최솟값이 $0$이면 1단계를, 최댓값이 $0$이면 2단계를 쓴다. 둘 다 아니면 1단계와 2단계에 의해 $h$는 $0$에서 오른쪽 미분가능하고 왼쪽 미분가능하며 두 한쪽 미분계수는 모두 $w(0)$이다([[one-sided-derivative|한쪽 미분계수]]의 (5)와 (4)). 같은 항목의 (2)에 의해 $h'(0) = w(0)$이다.

**3의 증명.** $t \in I$를 고정하고 $x_0 \in X$라 하자. $c < d$이고 $x_0 \in [c, d] \subseteq X$이며, $x_0$ 가까이의 $X$의 점을 모두 원소로 갖는 $[c, d]$를 잡는다. $(\sigma, x)$에서의 값이 $P(x, (1 - \sigma)t, \sigma t)$와 $Q(x, (1 - \sigma)t, \sigma t)$인 두 함수 $[0, 1] \times [c, d] \to \mathbb{R}$는 연속이고 둘째는 첫째의 $x$에 대한 미분계수이다. [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $x$에서의 값이 $\int_0^1 P(x, (1 - \sigma)t, \sigma t)\,d\sigma$인 함수는 $[c, d]$에서 미분가능하고 미분계수는 $\int_0^1 Q(x, (1 - \sigma)t, \sigma t)\,d\sigma$이다. $t$를 곱하고 $P$와 $Q$에 대한 $(\ast)$을 쓰면 $x_0$에서의 결론을 얻는다. 연속은 (1)을 $Q$에 쓴 것이다.

**4의 증명.** $I^\circ$는 $\mathbb{R}$의 열린집합이다. $a < t < b$인 $a, b \in I$가 있으면 $(a, b) \subseteq I^\circ$이기 때문이다. $\mathbb{R} \times \mathbb{R}$의 순서쌍을 $\mathbb{R}^2$의 원소로 보내는 전단사는 위상동형사상이므로([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)) $G$는 열린집합이고, $U \times I$에서 연속인 함수를 $E$의 함수로 본 것은 연속이다. 이것과 (1)–(3)에서 (i)과 (iv)를 얻는다. $(x, t) \in G$이면 $\partial_2 u(x, t)$는 $r$에서의 값이 $u(x, t + r)$인 함수의 $0$에서의 미분계수이므로 (2)에 의해 $w(x, t)$이고, $\partial_1 u(x, t)$는 (3)이 준다. $\partial_1 u$는 $Q$의 뒤아멜 적분이므로 $Q$에 (3)을 다시 쓰면 $\partial_1\partial_1 u$의 식을 얻는다.

**5의 증명.** $u$의 연속과 $u(x, 0) = 0$은 (4)의 (i)과 (1)이다. $(x, t) \in G$이면 (4)와 적분의 선형성([[linearity-of-the-integral]])에 의해
$$
\begin{aligned}
&\partial_2 u(x, t) \\
&= g(x, t) + \int_0^t D(x, t - s, s)\,ds \\
&= g(x, t) + a_0u(x, t) \\
&\quad + a_1\,\partial_1 u(x, t) \\
&\quad + a_2\,\partial_1\partial_1 u(x, t)
\end{aligned}
$$
이다. $t < 0$이어도 방향 있는 적분은 닫힌구간 위의 적분에 $-1$을 곱한 것이므로 선형성은 그대로이다. 방정식에 나오는 편도함수와 그 꼬리 $\partial_1 u$는 (4)에 의해 $G$에서 있고 연속이다.
:::

## 예시와 반례

:::example[일정한 속도로 옮겨지며 쌓이는 양]
$c$가 실수이고 $U = I = \mathbb{R}$, $g(x, s) = xs$라 합시다. $P(x, \tau, s) = g(x - c\tau, s) = (x - c\tau)s$이면 $Q = s$, $D = -cs = -cQ$이고 $P(x, 0, s) = g(x, s)$입니다. (5)를 $a_0 = 0$, $a_1 = -c$, $a_2 = 0$으로 쓰면 뒤아멜 적분
$$
\begin{aligned}
u(x, t) &= \int_0^t \bigl(x - c(t - s)\bigr)s\,ds \\
&= \frac{xt^2}{2} - \frac{ct^3}{6}
\end{aligned}
$$
은 $\mathbb{R}^2$에서 $\partial_2 u + c\,\partial_1 u = xt$의 해이고 $u(x, 0) = 0$입니다. 직접 계산해도 $\partial_2 u = xt - ct^2/2$이고 $c\,\partial_1 u = ct^2/2$입니다.
:::

:::counterexample[P 가 연속이지만 뒤아멜 적분이 미분가능하지 않은 경우]
$I = [0, \infty)$이고 $P(x, \tau, s) = |\tau + s - 1|$이라 합시다. $P$는 연속이고, 적분 안에서 $\tau + s = t$이므로 $u(x, t) = t\,|t - 1|$입니다. 이 함수는 $t = 1$에서 왼쪽 미분계수가 $-1$, 오른쪽 미분계수가 $1$이라 미분가능하지 않습니다. $s = 0$일 때 $\tau$에서의 값이 $|\tau - 1|$인 함수가 $\tau = 1$에서 미분가능하지 않으므로 (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[P 가 τ 에 따르지 않으면 (2) 는 어떤 정리가 되는가?]
$P(x, \tau, s) = f(s)$이면 $D = 0$이고 $u(x, t) = \int_0^t f(s)\,ds$입니다. (2)는 연속함수 $f$에 대하여 이 함수의 미분계수가 $f(t)$라는 것이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에서 밑점이 $0$인 경우입니다. 위끝을 움직이는 몫만 남은 것입니다.
:::

:::check[τ 에서의 값이 √τ 인 P 에 (2) 를 쓸 수 있는가?]
$I = [0, \infty)$이고 $P(x, \tau, s) = \sqrt{\tau}$이면 $\tau = 0$에서 미분가능하지 않으므로 (2)를 쓸 수 없습니다. 그러나 $u(x, t) = \int_0^t \sqrt{t - s}\,ds = \frac{2}{3}t\sqrt{t}$는 $[0, \infty)$에서 미분가능하고 도함수는 $\sqrt{t}$입니다. (2)의 가정은 미분가능하기 위한 충분조건일 뿐입니다.
:::
