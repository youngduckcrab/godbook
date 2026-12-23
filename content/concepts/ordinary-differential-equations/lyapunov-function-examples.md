---
title: 랴푸노프 함수의 예
title_en: Examples of Lyapunov Functions
aliases: [감쇠 진동자의 안정성, 준위 집합이 유계가 아닌 랴푸노프 함수, damped oscillator, Lyapunov function with unbounded level sets, radially unbounded Lyapunov function]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34D05"]
level: undergrad
proof: full
summary: "평면의 네 방정식에서 노름의 제곱을 랴푸노프 함수로 써서 안정성을 판정한다. 감쇠 진동자는 라살의 불변 원리로 다루고, 강한 랴푸노프 함수가 있어도 준위 집합이 유계가 아니면 수렴하지 않는 해가 있을 수 있음을 예로 보인다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, derivative, derivative-and-monotonicity, real-function-space, norm-in-inner-product-space, open-set-in-metric-space, continuous-map, continuity-of-maps-into-rn, curves-and-mean-value-inequality, partial-derivative, continuously-differentiable-map, continuously-differentiable-maps-are-locally-lipschitz, rules-for-k-times-continuously-differentiable-maps, equilibrium-and-stability, stability-examples, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, 식 (6.30)의 예 (p.199); 6.6절 Stability via Liapunov's method, 식 ẋ = y, ẏ = −x 의 예와 Problem 6.18 (pp.202–203); 6.7절 Newton's equation in one dimension, Problem 6.27 (p.207)"
    checked: original
    note: "출처 p.202 의 예는 (4)이고 같은 함수 L(x, y) = x² + y² 을 쓴다. Problem 6.18 은 ẋ = y, ẏ = −ηy − x, η ≥ 0 에서 같은 함수가 Liapunov function 임을 보이고 원점의 안정성을 조사하라고 한다. (1)과 (4)이다. Problem 6.27 은 ẍ = −η(x)ẋ − U′(x), η(x) > 0 에서 U 의 극소가 점근 안정임을 보이라고 하고, U(x) = x²/2 이고 η 가 상수이면 (1)의 방정식이다. 출처 p.199 는 한 변수 방정식 ẋ = μx³ 이 μ < 0 일 때 점근 안정이고 선형화한 방정식으로는 이것을 알 수 없다고 적는다. (2)는 이 방정식을 좌표마다 놓은 것이다. 출처의 Theorem 6.14 는 근방에 통째로 든 궤도의 수렴을 말하고, (5)는 전체 공간에서 강한 랴푸노프 함수가 있을 때 모든 해가 수렴하는지를 따로 묻는다."
  - ref: lebl-diffyqs
    loc: "3.5.1소절 Exercises, Exercise 3.5.1 (p.151)"
    checked: original
    note: "출처는 mx″ + cx′ + kx = 0(m, k > 0, c ≥ 0)을 일계 연립 방정식으로 고치고 c 의 값에 따라 원점이 어떤 종류인지 정하라고 한다. m = k = 1 이면 c > 0 인 경우가 (1)의 방정식이고 c = 0 인 경우가 (4)이다. 예시 '감쇠 진동자의 두 판정'의 방정식은 m = 1, c = 2, k = 5 인 경우이다. 출처는 고윳값으로 답하게 하고, 이 항목은 랴푸노프 함수로 답한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 안정, 점근 안정, "$t$가 $\infty$로 갈 때 $0$으로 수렴한다"는 말은 [[equilibrium-and-stability|평형점과 점근 안정]]의 것이고, 해를 따른 도함수 $V_f$와 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 랴푸노프 함수와 강한 랴푸노프 함수는 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]], 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. 아래에서 $U = \mathbb{R}^2$이고, (1)–(4)에서 $V(x) = x_1^2 + x_2^2$이다. 다섯 방정식의 $f$는 모두 연속미분가능하고 평형점은 $0$뿐이며, $0$ 이상인 모든 실수 $t$가 모든 $I_x$에 든다.

1. (감쇠 진동자) $k$가 양수이고 $f(x) = (x_2,\ -x_1 - kx_2)$라 하자. $V_f(x) = -2kx_2^2$이고, $V$는 $\mathbb{R}^2$에서 $0$의 랴푸노프 함수이지만 강한 랴푸노프 함수는 아니다. $0$은 점근 안정이고, 모든 $x \in \mathbb{R}^2$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
2. (편도함수가 모두 $0$인 평형점) $f(x) = (-x_1^3,\ -x_2^3)$이라 하자. $f$의 두 성분 함수의 편도함수는 $0$에서 모두 $0$이다. $V_f(x) = -2(x_1^4 + x_2^4)$이고 $V$는 강한 랴푸노프 함수이며, $0$은 점근 안정이고 모든 해가 $0$으로 수렴한다.
3. (도는 항과 줄이는 항) $f(x) = (x_2 - x_1^3,\ -x_1 - x_2^3)$이라 하자. $V_f(x) = -2(x_1^4 + x_2^4)$이고 $V$는 강한 랴푸노프 함수이며, $0$은 점근 안정이고 모든 해가 $0$으로 수렴한다.
4. (안정이지만 점근 안정이 아닌 평형점) $f(x) = (x_2,\ -x_1)$이라 하자. $V_f = 0$이고 $V$는 $0$의 랴푸노프 함수이면서 제일적분이다. $0$은 안정이지만 점근 안정이 아니다.
5. (준위 집합이 유계가 아닐 때) $x \in \mathbb{R}^2$에 대하여 $u = 1 + x_1^2$으로 쓰고
   $$
   \begin{aligned}
   f(x) &= \Bigl(x_2 - \frac{x_1}{u^2},\ -\frac{x_1 + x_2}{u^2}\Bigr), \\
   W(x) &= \frac{x_1^2}{u} + x_2^2
   \end{aligned}
   $$
   이라 하자.
   - (i) $W_f(x) = -2(x_1^2/u^4 + x_2^2/u^2)$이고, $W$는 $\mathbb{R}^2$에서 $0$의 강한 랴푸노프 함수이다. 따라서 $0$은 점근 안정이다.
   - (ii) $\{x \in \mathbb{R}^2 : W(x) \le 1\}$은 유계가 아니다.
   - (iii) $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 2 < x_1x_2\}$는 앞쪽 불변이고, $x \in D$이면 $0 \le t$인 모든 $t$에서 $\lVert \varphi_x(t) \rVert > 2$이다. 따라서 $x \in D$이면 $\varphi_x(t)$는 $0$으로 수렴하지 않는다.
:::

:::english
The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, stability, asymptotic stability and the phrase "converges to $0$ as $t$ tends to $\infty$" are those of the entry on equilibrium points and asymptotic stability. The derivative along solutions $V_f$ and first integrals are those of the entry on derivatives along solutions and first integrals, Lyapunov functions and strict Lyapunov functions are those of the entry on Lyapunov's stability theorem, and forward invariant sets are those of the entry on invariant sets of an autonomous system. Below, $U = \mathbb{R}^2$, and in (1)–(4) $V(x) = x_1^2 + x_2^2$. In all five equations $f$ is continuously differentiable, $0$ is the only equilibrium point, and every real $t \ge 0$ belongs to every $I_x$.

1. (Damped oscillator) Let $k$ be positive and $f(x) = (x_2,\ -x_1 - kx_2)$. Then $V_f(x) = -2kx_2^2$, and $V$ is a Lyapunov function of $0$ on $\mathbb{R}^2$ but not a strict one. $0$ is asymptotically stable, and for every $x \in \mathbb{R}^2$, $\varphi_x(t)$ converges to $0$ as $t$ tends to $\infty$.
2. (An equilibrium point where all partial derivatives vanish) Let $f(x) = (-x_1^3,\ -x_2^3)$. All partial derivatives of the two component functions of $f$ are $0$ at $0$. We have $V_f(x) = -2(x_1^4 + x_2^4)$, $V$ is a strict Lyapunov function, $0$ is asymptotically stable, and all solutions converge to $0$.
3. (A rotating term and a decreasing term) Let $f(x) = (x_2 - x_1^3,\ -x_1 - x_2^3)$. Then $V_f(x) = -2(x_1^4 + x_2^4)$, $V$ is a strict Lyapunov function, $0$ is asymptotically stable, and all solutions converge to $0$.
4. (A stable equilibrium point that is not asymptotically stable) Let $f(x) = (x_2,\ -x_1)$. Then $V_f = 0$, and $V$ is a Lyapunov function of $0$ and also a first integral. $0$ is stable but not asymptotically stable.
5. (When level sets are unbounded) For $x \in \mathbb{R}^2$ write $u = 1 + x_1^2$ and let
   $$
   \begin{aligned}
   f(x) &= \Bigl(x_2 - \frac{x_1}{u^2},\ -\frac{x_1 + x_2}{u^2}\Bigr), \\
   W(x) &= \frac{x_1^2}{u} + x_2^2.
   \end{aligned}
   $$
   - (i) $W_f(x) = -2(x_1^2/u^4 + x_2^2/u^2)$, and $W$ is a strict Lyapunov function of $0$ on $\mathbb{R}^2$. Hence $0$ is asymptotically stable.
   - (ii) $\{x \in \mathbb{R}^2 : W(x) \le 1\}$ is not bounded.
   - (iii) $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 2 < x_1x_2\}$ is forward invariant, and if $x \in D$, then $\lVert \varphi_x(t) \rVert > 2$ for all $t$ with $0 \le t$. Hence if $x \in D$, $\varphi_x(t)$ does not converge to $0$.
:::

## 직관

(1)–(4)의 $V$는 모두 원점에서의 거리의 제곱이고, $V_f$는 거리의 제곱이 변하는 빠르기입니다. (4)의 방정식은 해를 원 위로 돌리기만 하므로 거리가 변하지 않습니다. (3)은 거기에 두 좌표를 줄이는 항을 더한 것입니다. 도는 항은 $V_f$에서 지워지고 줄이는 항만 남습니다.

(1)은 $y'' + ky' + y = 0$을 $x_1 = y$, $x_2 = y'$으로 고쳐 쓴 방정식입니다. $x_1$을 용수철에 매단 물체의 자리, $x_2$를 속도라고 생각하면 $V$는 에너지의 두 배이고 $-kx_2$는 속도에 비례하는 마찰입니다. 속도가 $0$인 순간에는 에너지가 줄지 않지만, 원점이 아닌 곳에서는 속도가 $0$인 채로 머물지 못합니다. 라살의 불변 원리가 필요한 까닭이 이것입니다.

(5)는 강한 랴푸노프 함수가 평면 전체에 있어도 모든 해가 평형점으로 오지는 않는다는 예입니다. $W$의 첫째 항 $x_1^2/(1 + x_1^2)$은 $x_1$이 아무리 커도 $1$을 넘지 못합니다. 그래서 $x_1$축 방향으로 멀리 나가도 $W$는 거의 높아지지 않고, 해는 $W$의 값을 줄이면서도 원점에서 멀리 떨어져 있을 수 있습니다. $D$는 그런 해가 갇히는 곳입니다.

## 증명

:::idea
$V_f$를 계산해 부호를 읽는다. (1)은 $V_f$가 $0$인 직선에 머무는 해가 원점의 상수해뿐임을 확인하고 라살의 불변 원리를 쓴다. (5)의 (iii)은 $D$의 경계에서 $x_1x_2$가 해를 따라 커진다는 것을 보인다.
:::

:::hint
(1)에서 $x_2$가 늘 $0$인 해의 둘째 식을 보라.
:::

:::hint
(5)의 (iii)에서 $g(x) = x_1x_2$의 해를 따른 도함수를 $x_1x_2 = 2$, $x_1 > 0$인 점에서 계산하고 $x_1^2$을 곱해 보라.
:::

:::proof
**(공통)** 다섯 $f$의 성분은 좌표 함수의 합, 곱, $0$이 되지 않는 $u^2$으로 나눈 몫이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)–(3)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. $V$와 $W$도 연속미분가능하다.

평형점은 $f(x) = 0$을 풀어 얻는다. (1)과 (4)에서는 $x_2 = 0$이고 따라서 $x_1 = 0$이다. (2)에서는 분명하다. (3)에서 $x_2 = x_1^3$, $x_1 = -x_2^3$이면 $x_1x_2 = x_1^4 \ge 0$이고 $x_1x_2 = -x_2^4 \le 0$이므로 $x_1 = x_2 = 0$이다. (5)에서는 $x_2 = -x_1$이고 $x_2u^2 = x_1$이므로 $x_1(1 + u^2) = 0$이고 $x_1 = x_2 = 0$이다.

(1)–(4)에서 $V_f \le 0$임을 아래에서 보인다. $x \in \mathbb{R}^2$이면 해를 따른 도함수와 제일적분의 (4)의 (i)에 의해 닫힌 유계집합 $\{y : V(y) \le V(x)\}$는 앞쪽 불변이고, 이것은 콤팩트이므로 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 $0$ 이상인 모든 실수가 $I_x$에 든다. (5)에서는 $1 \le u$이므로 $|f_1(x)|$와 $|f_2(x)|$가 모두 $|x_1| + |x_2|$ 이하이고, $\lVert f(x) \rVert \le 2(|x_1| + |x_2|) \le 4\lVert x \rVert$이다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (5)의 (iii)에 의해 $I_x = \mathbb{R}$이다.

$V(0) = 0$이고 $x \ne 0$이면 $0 < V(x)$이며, $\{y : V(y) \le c\}$는 모든 실수 $c$에서 유계이다. 또 $\operatorname{grad} V(x) = (2x_1, 2x_2)$이다.

**(1)**
$$
\begin{aligned}
V_f(x) &= 2x_1x_2 + 2x_2(-x_1 - kx_2) \\
&= -2kx_2^2 \le 0
\end{aligned}
$$
이므로 $V$는 랴푸노프 함수이다. $V_f(1, 0) = 0$이므로 강한 랴푸노프 함수는 아니다. $Z' = \{y : V_f(y) = 0\} = \{y : y_2 = 0\}$이다. $y \in Z'$이고 모든 $t \in I_y$에서 $\varphi_y(t) \in Z'$이라 하자. $\varphi_y$의 둘째 성분은 $I_y$에서 $0$이므로 그 도함수도 $0$이고, 방정식의 둘째 식을 $t = 0$에서 쓰면 $0 = -y_1 - k \cdot 0$이다. 따라서 $y = 0$이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (3)에 의해 $Z'$에 포함된 불변집합은 $\emptyset$과 $\{0\}$뿐이고, 같은 항목의 (5)에 의해 결론을 얻는다.

**(2)** $\partial_1 f_1(x) = -3x_1^2$, $\partial_2 f_2(x) = -3x_2^2$이고 나머지 두 편도함수는 $0$이므로 $0$에서 모두 $0$이다.
$$
\begin{aligned}
V_f(x) &= 2x_1(-x_1^3) + 2x_2(-x_2^3) \\
&= -2(x_1^4 + x_2^4)
\end{aligned}
$$
은 $x \ne 0$이면 음수이므로 $V$는 강한 랴푸노프 함수이고, 라살의 불변 원리의 (5)에 의해 결론을 얻는다.

**(3)**
$$
\begin{aligned}
V_f(x) &= 2x_1(x_2 - x_1^3) \\
&\quad + 2x_2(-x_1 - x_2^3) \\
&= -2(x_1^4 + x_2^4)
\end{aligned}
$$
이므로 (2)와 같다.

**(4)** $V_f(x) = 2x_1x_2 + 2x_2(-x_1) = 0$이므로 $V$는 랴푸노프 함수이고 제일적분이다. [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $0$은 안정이다. $\delta$가 양수이면 $V(\delta/2, 0) = \delta^2/4 \ne V(0)$이므로 $V$는 $B(0, \delta)$에서 상수가 아니다. 해를 따른 도함수와 제일적분의 (5)에 의해 $0$은 점근 안정이 아니다.

**(5)의 (i)** $x_1^2/u = 1 - 1/u$이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)에 의해 $\partial_1 W(x) = 2x_1/u^2$이고 $\partial_2 W(x) = 2x_2$이다. 따라서
$$
\begin{aligned}
W_f(x) &= \frac{2x_1}{u^2}\Bigl(x_2 - \frac{x_1}{u^2}\Bigr) \\
&\quad - 2x_2 \cdot \frac{x_1 + x_2}{u^2} \\
&= -\frac{2x_1^2}{u^4} - \frac{2x_2^2}{u^2}
\end{aligned}
$$
이고 $x \ne 0$이면 음수이다. $W(0) = 0$이고 $x \ne 0$이면 $0 < W(x)$이므로 $W$는 강한 랴푸노프 함수이고, 랴푸노프의 안정 정리의 (2)에 의해 $0$은 점근 안정이다.

**(5)의 (ii)** 모든 실수 $a$에서 $W(a, 0) = a^2/(1 + a^2) < 1$이고 $\lVert (a, 0) \rVert = |a|$이다.

**(5)의 (iii)** $g(x) = x_1x_2$라 하자. $\operatorname{grad} g(x) = (x_2, x_1)$이므로
$$
\begin{aligned}
g_f(x) &= x_2\Bigl(x_2 - \frac{x_1}{u^2}\Bigr) \\
&\quad - x_1 \cdot \frac{x_1 + x_2}{u^2} \\
&= x_2^2 - \frac{2x_1x_2 + x_1^2}{u^2}
\end{aligned}
$$
이다.

*$0 < y_1$이고 $y_1y_2 = 2$이면 $0 < g_f(y)$이다.* $u = 1 + y_1^2$이라 하자. $2y_1 \le u$이므로 $y_1^2/u^2 \le 1/4$이고, $y_1^2 < u$이므로 $y_1^4/u^2 < 1$이다. 따라서
$$
\begin{aligned}
y_1^2\,g_f(y) &= (y_1y_2)^2 - 4 \cdot \frac{y_1^2}{u^2} - \frac{y_1^4}{u^2} \\
&> 4 - 1 - 1 = 2
\end{aligned}
$$
이다.

*$D$는 앞쪽 불변이다.* $x \in D$이고 $\varphi_x(t_1) \notin D$인 $t_1 > 0$이 있다고 하자. $\{s \in [0, t_1] : \varphi_x(s) \notin D\}$의 하한을 $s_0$, $y = \varphi_x(s_0)$이라 하자. $D$는 연속함수로 정한 두 순부등식의 집합이므로 열린집합이고 $\varphi_x$는 연속이다. $y \in D$이면 $s_0 < t_1$이고 $s_0$ 뒤의 어느 시각까지 해가 $D$ 안에 있어 $s_0$이 하한이라는 것과 어긋나므로 $y \notin D$이다. $x \in D$이므로 $0 < s_0$이고, $0 \le s < s_0$이면 $\varphi_x(s) \in D$이다. 연속이므로 $0 \le y_1$이고 $2 \le y_1y_2$이며, 둘째 식에서 $y_1 \ne 0$이므로 $0 < y_1$이다. $y \notin D$이므로 $y_1y_2 = 2$이다. $w(s) = g(\varphi_x(s))$로 두면 $0 \le s < s_0$에서 $w(s) > 2 = w(s_0)$이므로 차분몫 $(w(s) - w(s_0))/(s - s_0)$은 음수이고 $w'(s_0) \le 0$이다. 그런데 해를 따른 도함수와 제일적분의 (1)에 의해 $w'(s_0) = g_f(y) > 0$이므로 모순이다.

$x \in D$이고 $0 \le t$이면 $z = \varphi_x(t) \in D$이고 $\lVert z \rVert^2 = z_1^2 + z_2^2 \ge 2z_1z_2 > 4$이므로 $\lVert z \rVert > 2$이다.
:::

## 예시와 반례

:::example[감쇠 진동자의 두 판정]
[[stability-examples|안정성의 예]]의 (3)은 $y'' + 2y' + 5y = 0$의 모든 해가 $0$으로 수렴한다는 것을 특성다항식의 근으로 보입니다. $x_1 = y$, $x_2 = y'$으로 쓰면 $f(x) = (x_2, -5x_1 - 2x_2)$이고, $V(x) = 5x_1^2 + x_2^2$에 대하여
$$
\begin{aligned}
V_f(x) &= 10x_1x_2 \\
&\quad + 2x_2(-5x_1 - 2x_2) \\
&= -4x_2^2
\end{aligned}
$$
입니다. 여기서도 $x_2$가 늘 $0$인 해는 $0$뿐이므로 라살의 불변 원리의 (5)로 같은 결론을 얻습니다. 특성다항식의 근은 얼마나 빨리 줄어드는지까지 알려 주고, 랴푸노프 함수는 선형이 아닌 방정식에도 쓸 수 있습니다.
:::

:::example[출발점에 따라 달라지는 (5)의 해]
(5)에서 $D$의 점 $(3, 1)$에서 출발한 해는 $0$으로 수렴하지 않습니다. 한편 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (3)을 $r = 1$로 쓰면 $\lVert x \rVert = 1$인 점에서
$$
\begin{aligned}
W(x) &= \frac{x_1^2}{1 + x_1^2} + 1 - x_1^2 \\
&= 1 - \frac{x_1^4}{1 + x_1^2}
\end{aligned}
$$
이고, $0 \le x_1^2 \le 1$에서 $x_1^4/(1 + x_1^2)$의 최댓값은 $x_1^2 = 1$일 때 $1/2$이므로 $m = 1/2$입니다. 따라서 $\lVert x \rVert < 1$이고 $W(x) < 1/2$인 점에서 출발한 해는 모두 $0$으로 수렴합니다.
:::

:::counterexample[감쇠 진동자에서 마찰을 거꾸로 준 방정식]
$f(x) = (x_2,\ -x_1 + x_2)$, 곧 (1)의 식에서 $k = -1$이면 $V_f(x) = 2x_2^2$입니다. $V$는 해를 따라 줄지 않으므로, $0$이 아닌 점에서 출발한 해는 처음 자리보다 원점에 가까워지지 않습니다. 따라서 어느 해도 $0$이 아닌 점에서 $0$으로 가지 않고 $0$은 점근 안정이 아닙니다. (1)에서 $k$가 양수라는 가정은 $V_f$의 부호에 쓰입니다.
:::

## 확인 질문

:::check[(1)의 해는 $V(\varphi_x(t))$가 순감소인가? $x \ne 0$이라 하자.]
그렇습니다. $V(\varphi_x(t))$는 단조감소입니다. 순감소가 아니면 $V(\varphi_x(s)) = V(\varphi_x(t))$인 $s < t$가 있고, $[s, t]$에서 이 함수는 상수이므로 그 구간에서 $V_f$의 값이 $0$, 곧 둘째 좌표가 $0$입니다. (1)의 증명과 같은 계산으로 그 구간에서 첫째 좌표도 $0$이 되어 해가 평형점 $0$에 닿습니다. $x \ne 0$이면 그런 일은 없습니다. 도함수가 $0$이 되는 시각이 있어도 순감소일 수 있습니다.
:::

:::check[(5)의 $W$를 써서 라살의 불변 원리의 (5)를 적용할 수 없는 까닭은 무엇인가?]
(ii)에 의해 $\{x : W(x) \le 1\}$이 유계가 아니기 때문입니다. $W$가 강한 랴푸노프 함수이므로 불변집합에 관한 조건은 성립하고, 빠진 것은 유계 조건 하나뿐입니다. 결론은 (iii)에 의해 거짓이므로, 그 정리에서 유계 조건을 뺄 수 없습니다.
:::
