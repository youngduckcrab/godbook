---
title: 흐름의 예
title_en: Examples of Flows
aliases: [유한한 시각에 끊어지는 해의 흐름, 선형 연립 방정식의 흐름, 회전의 흐름, examples of flows, flow of x' = x^2, linear flow, rotation flow]
kind: theorem
field: dynamical-systems
msc: ["37C10", "34A05"]
level: undergrad
proof: full
summary: "자율 연립 방정식의 흐름을 식으로 적을 수 있는 다섯 가지 방정식을 다룬다. y′ = y² 과 y′ = −y³ 에서는 해가 유한한 시각까지만 있을 수 있어 흐름의 정의역이 전체가 아니고, 선형 연립 방정식의 흐름은 행렬 지수의 곱이며, 좌표마다 지수함수가 곱해지는 흐름과 평면을 돌리는 흐름을 함께 적는다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, power-of-a-real-number, square-root-exists, continuous-function, continuity-of-sum-and-product, differentiable-implies-continuous, derivative, derivative-rules, chain-rule, continuously-differentiable, real-power, exponential-function, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, real-function-space, norm-in-inner-product-space, linear-map, matrix-exponential, curves-and-mean-value-inequality, maximal-solution, equilibrium-and-stability, stability-of-linear-systems, flow-of-an-autonomous-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절 First order autonomous equations 의 예 f(x) = x², x₀ > 0 (p.10), Problem 1.9 의 (i) (p.11); 6.2절 The flow of an autonomous equation 의 예 f(x) = x³ (p.190), Problem 6.2 (p.191), Problem 6.4 (p.191); 3.1절 The matrix exponential, 식 (3.6) (p.60); 3.2절 Linear autonomous first-order systems 의 순허수 고윳값 문단 (p.69)"
    checked: original
    note: "출처 p.10 의 예는 f(x) = x² 이고 x₀ > 0 일 때 해가 있는 구간의 끝을 T₊ = 1/x₀, T₋ = −∞ 로 적고, Problem 6.2 는 ℝ 위의 f(x) = x² 의 흐름을 계산하라고 한다. 진술 (1)이 그 답에 해당한다. 출처 p.190 의 예는 f(x) = x³ 의 흐름을 W = {(t, x) | 2tx² < 1} 과 x/√(1 − 2x²t) 로 적는다. 진술 (2)는 부호를 바꾼 f(x) = −x³ 이고, 출처의 예와 시각을 뒤집은 관계이다. 출처 Problem 1.9 의 (i)도 ẋ = x³ 을 풀라고 한다. 출처 Problem 6.4 는 Φ(t, x) = eᵗ(1 + x) − 1 이 흐름임을 보이고 그것을 주는 방정식을 찾으라고 한다. 3.1절은 ẋ = Ax 의 해를 x(t) = exp(tA)x₀ 으로 적는다((3)). 확인 질문 '평행 이동과 늘이기를 섞은 흐름은 어떤 방정식에서 나오는가?'가 이것과 같은 발상이다. 출처 p.69 는 고윳값이 둘 다 순허수이면 해가 주기적이고 원점을 돈다고 말한다. 진술 (5)는 그 가운데 한 방정식이다."
  - ref: lebl-diffyqs
    loc: "1.2.2 소절 Existence and uniqueness, Example 1.2.3 (p.30); 1.6.1 소절 Exercises, Exercise 1.6.3 (p.55)"
    checked: original
    note: "출처 Example 1.2.3 은 y′ = y², y(0) = A 를 풀어 A ≠ 0 이면 1/(1/A − x), A = 0 이면 0 을 얻고, A = 1 일 때 해가 1 보다 작은 x 에서만 있다고 적는다. 진술 (1)과 같은 방정식이다. Exercise 1.6.3 은 x′ = x² 의 평형점과 x(0) = −1 인 해의 극한을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
자율 연립 방정식과 그 최대 해 $\varphi_x$, 최대 구간 $I_x$, 평형점, 그리고 $n = 1$일 때의 방정식 $y' = g(y)$와 $f_g$, $u_{y_0}$, $I_{y_0}$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이다. 흐름과 그 정의역 $\mathscr{W}_f$는 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 것이다. $x \in \mathbb{R}^n$의 $k$에서의 값은 $x_k$이고, 제곱근은 [[square-root-exists|제곱근의 존재]], 행렬 지수 $\exp(tA)$는 [[matrix-exponential|행렬 지수]], 실수의 $\exp$와 $\cos$, $\sin$, $\pi$는 [[exponential-function|지수함수]], [[cosine-and-sine|코사인과 사인]], [[definition-of-pi|원주율]]의 것이다. $2\pi\mathbb{Z}$는 정수 $m$에 대한 $2\pi m$ 전체의 집합이다.

1. ($y' = y^2$) 모든 실수 $y$에서 $g(y) = y^2$이라 하자. 모든 실수 $y_0$에서 $I_{y_0} = \{t \in \mathbb{R} : ty_0 < 1\}$이고, 모든 $t \in I_{y_0}$에서
   $$
   u_{y_0}(t) = \frac{y_0}{1 - ty_0}
   $$
   이다. 따라서 $\mathscr{W}_{f_g} = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : tx_1 < 1\}$이다.
2. ($y' = -y^3$) 모든 실수 $y$에서 $g(y) = -y^3$이라 하자. 모든 실수 $y_0$에서 $I_{y_0} = \{t \in \mathbb{R} : 0 < 1 + 2ty_0^2\}$이고, 모든 $t \in I_{y_0}$에서
   $$
   u_{y_0}(t) = \frac{y_0}{\sqrt{1 + 2ty_0^2}}
   $$
   이다. 따라서 $\mathscr{W}_{f_g} = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : 0 < 1 + 2tx_1^2\}$이고, $0 \le t$인 모든 실수 $t$는 모든 $I_{y_0}$에 든다.
3. (선형 연립 방정식) $A$가 $n \times n$ 실행렬이고 모든 $x \in \mathbb{R}^n$에서 $f(x) = Ax$라 하자. 그러면 $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^n$이고, 모든 실수 $t$와 모든 $x$에서 $\varphi_x(t) = \exp(tA)x$이다.
4. (좌표마다 다른 지수) $\lambda_1, \dots, \lambda_n$이 실수이고 $f : \mathbb{R}^n \to \mathbb{R}^n$이 모든 $x$와 $k \in \{1, \dots, n\}$에서 $f(x)_k = \lambda_kx_k$인 함수라 하자. 그러면 $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^n$이고, 모든 실수 $t$와 $x$, $k$에서 $\varphi_x(t)_k = \exp(\lambda_kt)\,x_k$이다.
5. (회전) $n = 2$이고 모든 $x \in \mathbb{R}^2$에서 $f(x) = (-x_2, x_1)$이라 하자. 그러면 $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^2$이고, 모든 실수 $t$와 모든 $x$에서 $\varphi_x(t)$의 첫째 값은 $x_1\cos t - x_2\sin t$, 둘째 값은 $x_1\sin t + x_2\cos t$이다. 또
   $$
   \begin{aligned}
   \lVert \varphi_x(t) \rVert &= \lVert x \rVert, \\
   \lVert \varphi_x(t) - x \rVert^2 &= 2(1 - \cos t)\lVert x \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $x \ne 0$이면, $\varphi_x(t) = x$인 것은 정확히 $t \in 2\pi\mathbb{Z}$일 때이다.
:::

:::english
The autonomous system with its maximal solutions $\varphi_x$ and maximal intervals $I_x$, equilibrium points, and, for $n = 1$, the equation $y' = g(y)$ with $f_g$, $u_{y_0}$ and $I_{y_0}$ are those of the entry on equilibrium points and asymptotic stability. The flow and its domain $\mathscr{W}_f$ are those of the entry on the flow of an autonomous system. The value of $x \in \mathbb{R}^n$ at $k$ is $x_k$; square roots are those of the entry on the existence of square roots, the matrix exponential $\exp(tA)$ is that of the entry on the matrix exponential, and the real $\exp$, $\cos$, $\sin$ and $\pi$ are those of the entries on the exponential function, cosine and sine, and the definition of $\pi$. $2\pi\mathbb{Z}$ is the set of all $2\pi m$ for integers $m$.

1. ($y' = y^2$) Let $g(y) = y^2$ for all real $y$. For every real number $y_0$, $I_{y_0} = \{t \in \mathbb{R} : ty_0 < 1\}$, and for all $t \in I_{y_0}$
   $$
   u_{y_0}(t) = \frac{y_0}{1 - ty_0} .
   $$
   Hence $\mathscr{W}_{f_g} = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : tx_1 < 1\}$.
2. ($y' = -y^3$) Let $g(y) = -y^3$ for all real $y$. For every real number $y_0$, $I_{y_0} = \{t \in \mathbb{R} : 0 < 1 + 2ty_0^2\}$, and for all $t \in I_{y_0}$
   $$
   u_{y_0}(t) = \frac{y_0}{\sqrt{1 + 2ty_0^2}} .
   $$
   Hence $\mathscr{W}_{f_g} = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : 0 < 1 + 2tx_1^2\}$, and every real number $t$ with $0 \le t$ belongs to every $I_{y_0}$.
3. (Linear systems) Let $A$ be a real $n \times n$ matrix and $f(x) = Ax$ for all $x \in \mathbb{R}^n$. Then $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^n$, and $\varphi_x(t) = \exp(tA)x$ for all real $t$ and all $x$.
4. (A different exponent in each coordinate) Let $\lambda_1, \dots, \lambda_n$ be real numbers and let $f : \mathbb{R}^n \to \mathbb{R}^n$ be the function with $f(x)_k = \lambda_kx_k$ for all $x$ and $k \in \{1, \dots, n\}$. Then $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^n$, and $\varphi_x(t)_k = \exp(\lambda_kt)\,x_k$ for all real $t$ and all $x$, $k$.
5. (Rotation) Let $n = 2$ and $f(x) = (-x_2, x_1)$ for all $x \in \mathbb{R}^2$. Then $\mathscr{W}_f = \mathbb{R} \times \mathbb{R}^2$, and for all real $t$ and all $x$ the first value of $\varphi_x(t)$ is $x_1\cos t - x_2\sin t$ and the second is $x_1\sin t + x_2\cos t$. Moreover
   $$
   \begin{aligned}
   \lVert \varphi_x(t) \rVert &= \lVert x \rVert, \\
   \lVert \varphi_x(t) - x \rVert^2 &= 2(1 - \cos t)\lVert x \rVert^2 .
   \end{aligned}
   $$
   Hence, if $x \ne 0$, then $\varphi_x(t) = x$ exactly when $t \in 2\pi\mathbb{Z}$.
:::

## 직관

(1)에서 속도는 값의 제곱입니다. 양수에서 출발하면 값이 커질수록 더 빨리 커지고, 그 빨라지는 정도가 심해서 유한한 시각 $1/y_0$에 이르기 전에 값이 얼마든지 커집니다. 그래서 해를 그 시각까지 이을 수 없습니다. 음수에서 출발하면 $0$ 쪽으로 다가가면서 느려지므로 앞으로는 끝없이 있고, 시각을 거꾸로 돌릴 때만 끊어집니다. 모든 시각에서 있는 해는 $0$에서 출발한 것 하나뿐입니다.

(2)에서는 $0$이 아닌 곳의 속도가 언제나 $0$ 쪽을 향합니다. 앞으로 갈수록 $0$에 다가가므로 모든 해가 앞쪽으로는 끝없이 있고, $0$이 아닌 점에서 출발해 뒤로 거슬러 가면 (1)과 같은 까닭으로 유한한 시각에 끊어집니다. 앞쪽과 뒤쪽이 이렇게 다를 수 있으므로, "앞으로의 모든 시각에서 있다"와 "모든 시각에서 있다"를 나누어 말해야 합니다.

(3), (4), (5)의 방정식은 선형이고, 선형 연립 방정식의 해는 모두 $\mathbb{R}$ 전체에서 있습니다. (4)의 흐름은 좌표마다 따로 늘이거나 줄입니다. $\lambda_k$가 양수이면 그 좌표의 크기는 $0$이 아닌 한 커지고, 음수이면 작아지고, $0$이면 그대로입니다. (5)에서 속도 $(-x_2, x_1)$은 자리 $(x_1, x_2)$와 직각이고 길이가 같습니다. 그래서 해는 원점에서의 거리를 바꾸지 않고 원점 둘레를 돌며, 어느 원 위에서나 한 바퀴에 걸리는 시간이 $2\pi$로 같습니다.

## 증명

:::idea
식으로 적은 함수가 해라는 것은 미분해서 확인한다. 남는 것은 그 구간이 최대라는 것이다. (1)과 (2)에서는 해가 구간의 끝점까지 이어진다고 가정하고, 분모를 곱해 얻은 등식 $u(t)(1 - ty_0) = y_0$을 연속으로 끝점까지 옮기면 $0 = y_0$이 되어 어긋난다.
:::

:::hint
(1)에서 $ty_0 \ge 1$인 $t$가 $I_{y_0}$에 있다고 하자. $I_{y_0}$은 $0$을 품는 구간이므로 $1/y_0$도 $I_{y_0}$에 든다.
:::

:::hint
(2)의 $1 + 2ty_0^2$을 $q(t)$로 두고, 해의 식을 $y_0\,q(t)^{-1/2}$로 적어 미분하라.
:::

:::hint
(5)의 마지막 식은 $\varphi_x(t) - x$의 두 값을 적고 제곱의 합을 셈하면 나온다. $x_1x_2$가 든 항이 지워진다.
:::

:::proof
"평형 (n)"은 [[equilibrium-and-stability|평형점과 점근 안정]]의 번호이다. (1)과 (2)의 $g$는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $\mathbb{R}$에서 [[continuously-differentiable|연속미분가능]]하므로, 평형 (4)를 $J = \mathbb{R}$에 쓸 수 있다($J = \mathbb{R}$은 최댓값도 최솟값도 갖지 않고, 립시츠 조건은 평형 (4)의 (v)에 의해 성립한다). 이때 $U_J = \mathbb{R}^1$이고, 평형 (4)의 (ii)에 의해 $I_{y_0e_1} = I_{y_0}$이다. $\mathbb{R}^1$의 원소는 모두 $x = x_1e_1$ 꼴이므로 $(t, x) \in \mathscr{W}_{f_g}$인 것은 정확히 $t \in I_{x_1}$일 때이다. 또 [[maximal-solution|최대 해]]의 (5)에 의해, $0$을 품는 구간 위에서 초깃값 문제 $y' = g(y)$, $y(0) = y_0$의 해인 함수는 모두 $u_{y_0}$의 제한이고 그 구간은 $I_{y_0}$에 포함된다.

**(1)** $P = \{t \in \mathbb{R} : ty_0 < 1\}$이라 하자. $y_0 = 0$이면 $P = \mathbb{R}$이고, $y_0 > 0$이면 $P = \{t : t < 1/y_0\}$, $y_0 < 0$이면 $P = \{t : 1/y_0 < t\}$이므로 $P$는 $0$을 품는 구간이다([[interval|구간]]의 (2)). $P$에서 $u(t) = y_0(1 - ty_0)^{-1}$이라 하면 미분의 선형성과 곱·몫의 법칙의 (5)에 의해
$$
\begin{aligned}
u'(t) &= y_0 \cdot y_0(1 - ty_0)^{-2} \\
&= u(t)^2
\end{aligned}
$$
이고 $u(0) = y_0$이다. 따라서 $P \subseteq I_{y_0}$이고 $P$에서 $u_{y_0} = u$이다.

$I_{y_0} \subseteq P$를 보인다. $t \in I_{y_0}$이고 $1 \le ty_0$이라 하자. 그러면 $y_0 \ne 0$이고 $c = 1/y_0$이라 하면 $c$는 $t$와 부호가 같으며 $|c| \le |t|$이다. $I_{y_0}$은 $0$과 $t$를 품는 구간이므로 $c \in I_{y_0}$이다. $I_{y_0}$에서 $w(s) = u_{y_0}(s)(1 - sy_0)$이라 하자. $u_{y_0}$은 미분가능하므로 연속이고([[differentiable-implies-continuous|미분가능하면 연속]]) $w$는 연속이다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]). $0 \le \theta < 1$이면 $\theta c \cdot y_0 = \theta < 1$이므로 $\theta c \in P$이고 $w(\theta c) = y_0$이다. 한편 $w(c) = 0$이다. $w$가 $c$에서 연속이므로 양수 $\delta$가 있어 $s \in I_{y_0}$, $|s - c| < \delta$이면 $|w(s)| < |y_0|$인데, $1$에 충분히 가까운 $\theta < 1$에서 $|\theta c - c| = (1 - \theta)|c| < \delta$이고 $|w(\theta c)| = |y_0|$이므로 모순이다. 따라서 $I_{y_0} = P$이다.

**(2)** $q(t) = 1 + 2ty_0^2$이고 $P = \{t \in \mathbb{R} : 0 < q(t)\}$라 하자. $y_0 = 0$이면 $P = \mathbb{R}$이고, $y_0 \ne 0$이면 $P = \{t : -1/(2y_0^2) < t\}$이므로 $P$는 $0$ 이상인 모든 실수를 품는 구간이다. $P$에서 $u(t) = y_0\,q(t)^{-1/2}$이라 하자. [[real-power|양수의 실수 거듭제곱]]의 (3)과 (4)의 (ii)에 의해 $q(t)^{-1/2}$은 $\sqrt{q(t)}$의 역수이다. 같은 항목의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
u'(t) &= -\tfrac{1}{2}\,y_0\,q(t)^{-3/2} \cdot 2y_0^2 \\
&= -\bigl(y_0\,q(t)^{-1/2}\bigr)^3 \\
&= -u(t)^3
\end{aligned}
$$
이다. 둘째 등호는 같은 항목의 (4)의 (iii)과 (1)에 의해 $(q(t)^{-1/2})^3 = q(t)^{-3/2}$이라는 것이다. $q(0) = 1$이므로 $u(0) = y_0$이고, 따라서 $P \subseteq I_{y_0}$이며 $P$에서 $u_{y_0} = u$이다.

$t \in I_{y_0}$이고 $q(t) \le 0$이라 하자. 그러면 $y_0 \ne 0$이고 $c = -1/(2y_0^2)$이라 하면 $t \le c < 0$이므로 $c \in I_{y_0}$이다. $I_{y_0}$에서 $w(s) = u_{y_0}(s)^2q(s)$라 하면 $w$는 연속이고, $c < s \le 0$이면 $s \in P$이므로 $w(s) = y_0^2$이며, $q(c) = 0$이므로 $w(c) = 0$이다. $w$가 $c$에서 연속이므로 $c$에 충분히 가까운 $s \in I_{y_0}$에서 $|w(s)| < y_0^2$이어야 하는데, 그런 $s$ 가운데 $c < s \le 0$인 것이 있어 모순이다. 따라서 $I_{y_0} = P$이다.

**(3)** [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)이다.

**(4)** $f$는 [[linear-map|선형사상]]이므로 평형 (5)에 의해 가정을 만족하고 모든 $x$에서 $I_x = \mathbb{R}$이다. $k$에서의 값이 $\exp(\lambda_kt)x_k$인 $\mathbb{R}^n$의 원소를 $\gamma(t)$라 하자. [[exponential-function|지수함수]]의 (3)과 연쇄 법칙에 의해 모든 $k$에서 $\gamma_k'(t) = \lambda_k\exp(\lambda_kt)x_k = \lambda_k\gamma_k(t)$이므로 $\gamma'(t) = f(\gamma(t))$이고, $\exp(0) = 1$이므로 $\gamma(0) = x$이다. 최대 해의 (2)에 의해 $\gamma = \varphi_x$이다.

**(5)** $f$는 선형사상이므로 (4)에서처럼 가정을 만족하고 모든 $x$에서 $I_x = \mathbb{R}$이다. $\gamma(t) = (x_1\cos t - x_2\sin t,\ x_1\sin t + x_2\cos t)$라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해
$$
\begin{aligned}
\gamma_1'(t) &= -x_1\sin t - x_2\cos t \\
&= -\gamma_2(t), \\
\gamma_2'(t) &= x_1\cos t - x_2\sin t \\
&= \gamma_1(t)
\end{aligned}
$$
이므로 $\gamma'(t) = f(\gamma(t))$이다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\gamma(0) = x$이므로 $\gamma = \varphi_x$이다. $a$, $b$가 실수일 때
$$
\begin{aligned}
&(ax_1 - bx_2)^2 + (bx_1 + ax_2)^2 \\
&\quad = (a^2 + b^2)(x_1^2 + x_2^2)
\end{aligned}
$$
이다. $a = \cos t$, $b = \sin t$로 두면 코사인과 사인의 (4)에 의해 $\lVert \varphi_x(t) \rVert^2 = \lVert x \rVert^2$이고, 노름은 $0$ 이상이므로 $\lVert \varphi_x(t) \rVert = \lVert x \rVert$이다. $a = \cos t - 1$, $b = \sin t$로 두면
$$
\begin{aligned}
a^2 + b^2 &= (\cos t)^2 + (\sin t)^2 \\
&\quad - 2\cos t + 1 \\
&= 2(1 - \cos t)
\end{aligned}
$$
이므로 둘째 등식을 얻는다. $x \ne 0$이면 $\varphi_x(t) = x$인 것은 정확히 $\cos t = 1$일 때이고, 이것은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 정확히 $t \in 2\pi\mathbb{Z}$일 때이다.
:::

## 예시와 반례

:::example[시각 옮기기를 식으로 확인하기]
(1)에서 $y_0 = 1$이라 합시다. $u_1(t) = (1 - t)^{-1}$이고 $I_1 = \{t : t < 1\}$입니다. 시각 $\tfrac{1}{2}$에서의 값은 $u_1(\tfrac{1}{2}) = 2$이고, $2$에서 다시 출발한 해는 $I_2 = \{t : t < \tfrac{1}{2}\}$에서 $u_2(t) = 2(1 - 2t)^{-1}$입니다. $t < \tfrac{1}{2}$에서
$$
u_1\bigl(\tfrac{1}{2} + t\bigr) = \frac{1}{\tfrac{1}{2} - t} = \frac{2}{1 - 2t} = u_2(t)
$$
이므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)가 말하는 대로입니다. 남은 시간도 $1$에서 $\tfrac{1}{2}$로, 이미 지나간 만큼 줄었습니다.
:::

:::example[원점에서 멀어지는 방향과 다가가는 방향]
(4)에서 $n = 2$, $\lambda_1 = 1$, $\lambda_2 = -1$이라 합시다. 방정식은 $x_1' = x_1$, $x_2' = -x_2$이고 흐름은 $\varphi_x(t) = (\exp(t)x_1, \exp(-t)x_2)$입니다. 두 값의 곱은 $\exp(t)\exp(-t)x_1x_2 = x_1x_2$로 시각에 따라 바뀌지 않습니다. $x_1x_2 \ne 0$이면 해는 쌍곡선 $\{z \in \mathbb{R}^2 : z_1z_2 = x_1x_2\}$ 위를 움직입니다. $x_1 = 0$이면 원점으로 다가가고, $x_2 = 0$이고 $x_1 \ne 0$이면 원점에서 멀어집니다.
:::

:::counterexample[모든 시각의 함수가 있지는 않은 흐름]
(1)의 방정식에서 "시각 $1$에 어디에 있는가"를 $\mathbb{R}^1$ 전체에서 묻는 것은 뜻이 없습니다. $1 \in I_{y_0}$인 것은 정확히 $y_0 < 1$일 때이고, 그때 값은 $y_0/(1 - y_0)$입니다. 곧 시각 $1$의 함수는 $\{ye_1 : y < 1\}$에서만 정의됩니다. 그 값은 $-1$보다 큽니다. 실제로 $y_0/(1 - y_0) + 1 = 1/(1 - y_0) > 0$입니다. 따라서 정의되는 곳에서도 $\mathbb{R}^1$ 전체를 값으로 갖지 않습니다. (3), (4), (5)처럼 모든 해가 모든 시각에서 있는 경우와 다릅니다.
:::

## 확인 질문

:::check[(2)에서 $0 \le t$이고 $y_0 \ne 0$일 때 $|u_{y_0}(t)| \le |y_0|$인가? $t$가 커지면 값은 어떻게 되는가?]
$0 \le t$이면 $1 \le 1 + 2ty_0^2$이므로 $1 \le \sqrt{1 + 2ty_0^2}$이고 $|u_{y_0}(t)| \le |y_0|$입니다. 또 $0 < t$이면 $u_{y_0}(t)^2 = y_0^2/(1 + 2ty_0^2) < 1/(2t)$이므로 $t$가 한없이 커질 때 값은 $0$으로 갑니다. 오른쪽 변 $1/(2t)$에는 $y_0$이 없습니다. 아무리 멀리서 출발해도 시각 $t$에는 절댓값이 $1/\sqrt{2t}$보다 작아져 있습니다.
:::

:::check[평행 이동과 늘이기를 섞은 흐름은 어떤 방정식에서 나오는가?]
실수 $c$에 대하여 $y' = y + c$를 봅시다. 해는 $u_{y_0}(t) = \exp(t)(y_0 + c) - c$입니다. 미분하면 $\exp(t)(y_0 + c) = u_{y_0}(t) + c$이고 시각 $0$에서 $y_0$이기 때문입니다. 식이 $\mathbb{R}$ 전체에서 뜻이 있으므로 $I_{y_0} = \mathbb{R}$입니다. $z = y + c$로 자리를 옮겨 적으면 $z' = z$가 되어 (4)의 $n = 1$, $\lambda_1 = 1$인 경우입니다. $-c$가 평형점이고, 다른 점은 모두 거기에서 멀어집니다.
:::
