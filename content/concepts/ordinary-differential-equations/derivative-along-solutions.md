---
title: 해를 따른 도함수와 제일적분
title_en: Derivatives Along Solutions and First Integrals
aliases: [리 도함수, 운동 상수, 보존량, Lie derivative along a vector field, orbital derivative, first integral, constant of motion, conserved quantity]
kind: definition
field: ordinary-differential-equations
msc: ["34A34", "37C10", "34D20"]
level: undergrad
summary: "함수의 그래디언트와 방정식의 오른쪽 변을 내적한 것이 해를 따른 도함수이다. 해의 식을 몰라도 해를 따라 함수가 커지는지 작아지는지 알 수 있고, 값이 모두 0 인 함수를 제일적분이라 한다. 해를 따라 커지지 않는 함수의 준위로 앞쪽 불변인 집합을 만든다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative-and-monotonicity, limit-at-infinity, real-function-space, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, continuous-map, continuity-of-maps-into-rn, continuity-in-metric-spaces, curves-and-mean-value-inequality, partial-derivative, total-derivative, continuous-partials-imply-differentiable, continuously-differentiable, continuously-differentiable-map, chain-rule-along-a-curve, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, system-of-first-order-equations, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, invariant-set-of-an-autonomous-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, 식 (6.40), (6.41)과 그 뒤 문단, 식 ẋ = y, ẏ = −x 의 예 (p.202), Problem 6.21 (p.203); 6.7절 Newton's equation in one dimension, Theorem 6.16 뒤 문장 (p.204); 8.3절 Hamiltonian mechanics, 식 (8.50)과 그 앞의 문장 (p.240)"
    checked: original
    note: "출처는 grad(L)(x)·f(x) 를 'the Lie derivative of L along the vector field f' 라 하고, 이것이 0 인 함수를 'a constant of motion' 이라 한다. 이 항목의 g_f 와 제일적분이다. 출처는 L 이 해를 따라 감소하는 것과 이 도함수가 0 이하인 것이 같다고 적는다((3)). 예 '원 위를 도는 해'의 함수는 출처 p.202 의 예와 같은 함수이고, 방정식은 도는 방향이 반대이다. 출처 Problem 6.21 은 준위집합 L(x) = c 가 불변인 것과 그 준위집합 위에서 리 도함수가 0 인 것이 같음을 보이라고 한다. 반례 '도함수가 준위집합 위에서만 0 인 함수'에서는 뒤의 조건이 성립하지만 준위집합이 불변이 아니다. (4)의 (ii)는 집합 A 전체에서 도함수가 0 이라고 가정한다. 출처 p.204 는 에너지가 변하지 않는 방정식에서 고정점이 점근 안정일 수 없다고 하고 까닭을 독자에게 묻는다('why?'). (5)는 그 까닭을 일반적으로 적은 것이다. 출처 p.240 은 해밀턴 방정식의 궤적을 따라 상수인 함수를 first integral 이라 부른다. 이 항목의 제일적분과 같은 낱말이다."
  - ref: lebl-diffyqs
    loc: "8.2.4소절 Conservative equations (p.361), 8.3.1소절 Pendulum (p.365), 8.3.2소절 Predator-prey or Lotka–Volterra systems (p.370)"
    checked: original
    note: "출처 p.370 은 해를 따라 변하지 않는 양을 'the constant of motion' 이라 부르고, 시각에 대하여 미분한 식에 방정식을 넣어 0 이 되는 것을 확인한다. (1)과 (2)의 방법이다. p.361 은 방정식 x″ + f(x) = 0 의 해를 따라 변하지 않는 식을 'the Hamiltonian or the energy of the system' 이라 부르고, p.365 는 진자의 방정식에서 그런 식을 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, 점근 안정은 그 항목의 것이고, 앞쪽 불변과 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, 그래디언트 $\operatorname{grad} g$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이며, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $B(p, \delta)$는 [[open-ball|열린 공]]이다. 단조감소와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 아래에서 $O$는 $\mathbb{R}^n$의 열린집합이고 $O \subseteq U$이며, $g : O \to \mathbb{R}$는 연속미분가능하다.

**해를 따른 도함수.** $x \in O$에서의 값이
$$
\begin{aligned}
g_f(x) &= \langle \operatorname{grad} g(x), f(x) \rangle \\
&= \partial_1 g(x)\,f_1(x) + \cdots \\
&\quad + \partial_n g(x)\,f_n(x)
\end{aligned}
$$
인 함수 $g_f : O \to \mathbb{R}$를 $x' = f(x)$의 **해를 따른 $g$의 도함수**(derivative of $g$ along solutions)라 한다. 여기서 $f_k$는 $f$의 $k$번째 성분 함수이다.

**제일적분.** $g$가 $O$에서 $x' = f(x)$의 **제일적분**(first integral)이라는 것은 정확히 모든 $x \in O$에서 $g_f(x) = 0$일 때이다. 상수함수는 언제나 제일적분이다.

다음이 성립한다.

1. (해를 따라 미분하기) $g_f$는 연속이다. $x \in U$이고 $I'$이 $I' \subseteq I_x$인 구간이며 모든 $t \in I'$에서 $\varphi_x(t) \in O$라 하자. 그러면 $t \in I'$에서의 값이 $g(\varphi_x(t))$인 실함수는 연속미분가능하고, 그 도함수의 $t$에서의 값은 $g_f(\varphi_x(t))$이다.
2. (제일적분) $g$가 $O$에서 제일적분인 것은 정확히, (1)과 같은 모든 $x$와 $I'$에 대하여 $t \in I'$에서의 값이 $g(\varphi_x(t))$인 함수가 상수함수일 때이다.
3. (해를 따라 커지지 않는 함수) (1)의 $x$와 $I'$에 대하여, 모든 $t \in I'$에서 $g_f(\varphi_x(t)) \le 0$이면 $t \in I'$에서의 값이 $g(\varphi_x(t))$인 함수는 단조감소이고, 모든 $t \in I'$에서 $g_f(\varphi_x(t)) < 0$이면 순감소이다. 특히 $A \subseteq O$가 앞쪽 불변이고 모든 $y \in A$에서 $g_f(y) \le 0$이면, 모든 $x \in A$에서 $0 \le t$인 $t \in I_x$에서의 값이 $g(\varphi_x(t))$인 함수는 단조감소이다.
4. (준위로 가두기) $A \subseteq O$이고 $c$가 실수라 하자. $A = O = U$이어도 된다.
   - (i) $A$가 앞쪽 불변이고 모든 $y \in A$에서 $g_f(y) \le 0$이면, $\{y \in A : g(y) \le c\}$와 $\{y \in A : g(y) < c\}$는 앞쪽 불변이다.
   - (ii) $A$가 불변이고 모든 $y \in A$에서 $g_f(y) = 0$이면, $\{y \in A : g(y) = c\}$와 (i)의 두 집합은 불변이다.
5. (제일적분과 점근 안정) $p \in O$가 점근 안정인 평형점이고 $g$가 $O$에서 제일적분이면, $B(p, \delta) \subseteq O$이고 모든 $x \in B(p, \delta)$에서 $g(x) = g(p)$인 양수 $\delta$가 있다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points and asymptotic stability are those of that entry, and forward invariant and invariant sets are those of the entry on invariant sets of an autonomous system. Continuous differentiability of real-valued functions is that of the entry on continuously differentiable maps, the gradient $\operatorname{grad} g$ is that of the entry on vector fields and forms, $\langle \cdot, \cdot \rangle$ is the standard inner product and $B(p, \delta)$ is the open ball. Decreasing and strictly decreasing functions are those of the entry on derivatives and monotonicity. Below, $O$ is an open subset of $\mathbb{R}^n$ with $O \subseteq U$, and $g : O \to \mathbb{R}$ is continuously differentiable.

**Derivative along solutions.** The function $g_f : O \to \mathbb{R}$ whose value at $x \in O$ is
$$
\begin{aligned}
g_f(x) &= \langle \operatorname{grad} g(x), f(x) \rangle \\
&= \partial_1 g(x)\,f_1(x) + \cdots \\
&\quad + \partial_n g(x)\,f_n(x)
\end{aligned}
$$
is called the **derivative of $g$ along solutions** of $x' = f(x)$. Here $f_k$ is the $k$th component function of $f$.

**First integral.** $g$ is a **first integral** of $x' = f(x)$ on $O$ exactly when $g_f(x) = 0$ for all $x \in O$. A constant function is always a first integral.

The following hold.

1. (Differentiating along a solution) $g_f$ is continuous. Let $x \in U$, let $I'$ be an interval with $I' \subseteq I_x$, and suppose that $\varphi_x(t) \in O$ for all $t \in I'$. Then the real function whose value at $t \in I'$ is $g(\varphi_x(t))$ is continuously differentiable, and the value of its derivative at $t$ is $g_f(\varphi_x(t))$.
2. (First integrals) $g$ is a first integral on $O$ exactly when, for all $x$ and $I'$ as in (1), the function whose value at $t \in I'$ is $g(\varphi_x(t))$ is constant.
3. (Functions that do not increase along solutions) For $x$ and $I'$ as in (1), if $g_f(\varphi_x(t)) \le 0$ for all $t \in I'$, then the function whose value at $t \in I'$ is $g(\varphi_x(t))$ is decreasing, and if $g_f(\varphi_x(t)) < 0$ for all $t \in I'$, it is strictly decreasing. In particular, if $A \subseteq O$ is forward invariant and $g_f(y) \le 0$ for all $y \in A$, then for every $x \in A$ the function whose value at $t \in I_x$, $0 \le t$, is $g(\varphi_x(t))$ is decreasing.
4. (Confinement by levels) Let $A \subseteq O$ and let $c$ be a real number. The case $A = O = U$ is allowed.
   - (i) If $A$ is forward invariant and $g_f(y) \le 0$ for all $y \in A$, then $\{y \in A : g(y) \le c\}$ and $\{y \in A : g(y) < c\}$ are forward invariant.
   - (ii) If $A$ is invariant and $g_f(y) = 0$ for all $y \in A$, then $\{y \in A : g(y) = c\}$ and the two sets in (i) are invariant.
5. (First integrals and asymptotic stability) If $p \in O$ is an asymptotically stable equilibrium point and $g$ is a first integral on $O$, then there is a positive $\delta$ such that $B(p, \delta) \subseteq O$ and $g(x) = g(p)$ for all $x \in B(p, \delta)$.
:::

## 직관

해 $\varphi_x$의 식을 모르면 $g(\varphi_x(t))$의 식도 모릅니다. 그런데 이 함수의 도함수는 알 수 있습니다. 합성함수를 미분하면 $\langle \operatorname{grad} g(\varphi_x(t)), \varphi_x'(t) \rangle$이고, $\varphi_x'(t)$는 방정식이 $f(\varphi_x(t))$라고 알려 주기 때문입니다. 그래서 $g_f$는 해를 하나도 풀지 않고 $g$와 $f$만으로 계산됩니다.

$g(x)$를 점 $x$의 높이라고 생각해 봅시다. $g_f(x)$는 $x$를 지나는 해가 그 순간에 올라가는 빠르기입니다. 어디서나 $0$ 이하이면 어느 해도 올라가지 못하므로, 높이가 $c$ 이하인 곳에서 출발한 해는 높이가 $c$ 이하인 곳에 머뭅니다. 이것이 (4)이고, 이 강의에서 해가 떠나지 못하는 집합을 만들 때 거듭 쓰는 방법입니다. 어디서나 $0$이면 해는 등고선을 따라서만 움직입니다.

(5)는 두 성질이 함께 있기 어렵다는 말입니다. 평형점 $p$ 가까이의 해가 모두 $p$로 다가간다면, 해를 따라 변하지 않는 높이는 출발한 곳에서나 $p$에서나 같아야 합니다. 그러니 $p$ 가까이에서 높이는 하나뿐입니다. 거꾸로 $p$의 어느 근방에서도 상수가 아닌 제일적분을 하나 찾으면 $p$가 점근 안정이 아니라는 것을 알게 됩니다.

## 성질의 증명

:::idea
(1)은 곡선과 함수의 합성을 미분하고 방정식을 넣은 것이다. (2)–(4)는 (1)로 얻은 도함수의 부호를 읽은 것이고, (5)는 상수인 함수의 극한이 그 상수라는 것이다.
:::

:::hint
(2)의 역방향에서는 점 $x \in O$를 하나 잡고, $\varphi_x$가 $O$에 머무는 짧은 구간을 $0$ 둘레에서 찾는다.
:::

:::hint
(5)에서는 안정의 정의로 해가 $O$ 안에 머물게 한 뒤, $g(\varphi_x(t))$의 $t$가 커질 때의 극한을 두 가지로 읽는다.
:::

:::proof
"흐름 (n)"은 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 번호이다. $\operatorname{grad} g = (\partial_1 g, \dots, \partial_n g)$이고, $g$가 상수함수이면 [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (i)에 의해 $\operatorname{grad} g$의 값은 모두 $0$이므로 $g_f = 0$이다.

**(1)** 연속미분가능한 사상의 (1)에 의해 모든 $\partial_j g : O \to \mathbb{R}$가 연속이고, $f$는 가정에 의해 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)과 (3)에 의해 $\operatorname{grad} g$와 $g_f = \langle \operatorname{grad} g, f|_O \rangle$은 연속이다.

$\gamma : I' \to \mathbb{R}^n$을 $\varphi_x$의 $I'$으로의 제한이라 하자. [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (3)에 의해 $\gamma$는 $I'$ 위의 해이므로 모든 $t \in I'$에서 $\gamma'(t) = f(\gamma(t))$이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)에 의해 $g$는 $\gamma(t)$에서 미분가능하고 그 벡터는 $\operatorname{grad} g(\gamma(t))$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $g \circ \gamma$는 $t$에서 미분가능하고
$$
\begin{aligned}
(g \circ \gamma)'(t) &= \langle \operatorname{grad} g(\gamma(t)), \gamma'(t) \rangle \\
&= \langle \operatorname{grad} g(\gamma(t)), f(\gamma(t)) \rangle \\
&= g_f(\gamma(t))
\end{aligned}
$$
이다. $\gamma$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)에 의해 연속이고 $g_f$도 연속이므로 이 도함수는 연속이다. 곧 $g \circ \gamma$는 연속미분가능하다.

**(2)** $g_f = 0$이면 (1)의 도함수가 모든 $t \in I'$에서 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수함수이다. 거꾸로 이 함수들이 모두 상수함수라 하고 $x \in O$를 잡자. $\varphi_x(0) = x \in O$이고 $\varphi_x$는 연속이며 $O$는 열린집합이고, 흐름 (1)에 의해 $I_x$는 $0$을 품고 최댓값도 최솟값도 갖지 않는 구간이다. 따라서 양수 $\tau$가 있어 열린구간 $I' = (-\tau, \tau)$는 $I_x$에 포함되고 모든 $t \in I'$에서 $\varphi_x(t) \in O$이다. $I'$에서 $g(\varphi_x(t))$가 상수이므로 (1)에 의해 $0 = g_f(\varphi_x(0)) = g_f(x)$이다.

**(3)** 앞 문장은 (1)과 도함수와 증가·감소의 (3), (4)이다. 뒤 문장에서 $I' = \{t \in I_x : 0 \le t\}$로 둔다. $I_x$는 $0$을 품고 최댓값을 갖지 않는 구간이므로 $I'$도 구간이다. $A$가 앞쪽 불변이므로 모든 $t \in I'$에서 $\varphi_x(t) \in A \subseteq O$이고 $g_f(\varphi_x(t)) \le 0$이다.

**(4)의 (i)** $x \in A$이고 $g(x) \le c$라 하자. $0 \le t$인 $t \in I_x$에서 $\varphi_x(t) \in A$이고, (3)에 의해 $g(\varphi_x(t)) \le g(\varphi_x(0)) = g(x) \le c$이다. $g(x) < c$이면 같은 식에서 $g(\varphi_x(t)) < c$이다.

**(4)의 (ii)** $x \in A$라 하자. $A$가 불변이므로 모든 $t \in I_x$에서 $\varphi_x(t) \in A$이고 $g_f(\varphi_x(t)) = 0$이다. (1)과 도함수와 증가·감소의 (1)에 의해 모든 $t \in I_x$에서 $g(\varphi_x(t)) = g(\varphi_x(0)) = g(x)$이다. 따라서 $g(x) = c$, $g(x) \le c$, $g(x) < c$ 가운데 $x$에서 성립하는 것은 $\varphi_x(t)$에서도 성립한다.

**(5)** $O$가 열린집합이므로 $B(p, \varepsilon) \subseteq O$인 양수 $\varepsilon$이 있다. $p$가 안정이므로 양수 $\delta_1$이 있어, $\lVert x - p \rVert < \delta_1$인 모든 $x \in U$에서 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 $\lVert \varphi_x(t) - p \rVert < \varepsilon$이다. 또 양수 $\eta$가 있어 $\lVert x - p \rVert < \eta$인 모든 $x \in U$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다. $\varepsilon$, $\delta_1$, $\eta$ 가운데 가장 작은 것을 $\delta$라 하면 $B(p, \delta) \subseteq O$이다.

$x \in B(p, \delta)$라 하자. $0 \le t$인 모든 $t$에서 $\varphi_x(t) \in O$이므로 (2)에 의해 $g(\varphi_x(t)) = g(x)$이다. $\varepsilon'$이 양수이면 $g$가 $p$에서 연속이므로(연속미분가능한 사상의 (3)) [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 양수 $\delta'$이 있어 $\lVert y - p \rVert < \delta'$인 $y \in O$에서 $|g(y) - g(p)| < \varepsilon'$이다. $\varphi_x(t)$가 $p$로 수렴하므로 $\lVert \varphi_x(t) - p \rVert < \delta'$인 $t \ge 0$이 있고, $|g(x) - g(p)| = |g(\varphi_x(t)) - g(p)| < \varepsilon'$이다. $\varepsilon'$은 아무 양수이므로 $g(x) = g(p)$이다.
:::

## 예시와 반례

:::example[원 위를 도는 해]
$n = 2$, $U = \mathbb{R}^2$, $f(x) = (-x_2, x_1)$이고 $g(x) = x_1^2 + x_2^2$이면 $\operatorname{grad} g(x) = (2x_1, 2x_2)$이므로
$$
\begin{aligned}
g_f(x) &= 2x_1 \cdot (-x_2) + 2x_2 \cdot x_1 \\
&= 0
\end{aligned}
$$
입니다. $g$는 제일적분이고, (4)의 (ii)에 의해 원점을 중심으로 하는 원은 모두 불변입니다. 해의 식 없이 얻은 이 사실은 [[flow-examples|흐름의 예]]의 (5)에서 노름이 변하지 않는다는 것과 같습니다. $g$는 원점의 어느 근방에서도 상수가 아니므로 (5)에 의해 원점은 점근 안정이 아닙니다.
:::

:::example[직접 풀지 않고 해를 가두기]
$n = 2$, $U = \mathbb{R}^2$, $f(x) = (x_2^2 - x_1,\ -x_1x_2 - x_2)$이고 $g(x) = x_1^2 + x_2^2$이라 합시다. $f$는 성분이 다항식이므로 연속미분가능하고 가정을 만족합니다.
$$
\begin{aligned}
g_f(x) &= 2x_1(x_2^2 - x_1) \\
&\quad + 2x_2(-x_1x_2 - x_2) \\
&= -2(x_1^2 + x_2^2)
\end{aligned}
$$
이므로 (4)의 (i)에 의해 원점을 중심으로 하는 닫힌 공은 모두 앞쪽 불변입니다. 닫힌 공은 콤팩트이므로 어느 점에서 출발한 해든 $0$ 이상인 모든 시각에서 있습니다([[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)).
:::

:::counterexample[도함수가 준위집합 위에서만 0 인 함수]
$n = 1$, $U = \mathbb{R}^1$이고 $f$의 값이 언제나 $e_1$이라 합시다. $0$에서 출발한 해는 $\varphi_0(t) = te_1$입니다. $g(x) = x_1^2$이면 $g_f(x) = 2x_1$이고, 준위집합 $\{x : g(x) = 0\} = \{0\}$ 위에서 $g_f$의 값은 $0$입니다. 그러나 $\{0\}$은 불변이 아닙니다. (4)의 (ii)를 $A = U$에 쓸 수 없는 까닭은 $g_f$가 $\{0\}$ 밖에서 $0$이 아니기 때문이고, $A = \{0\}$에 쓸 수 없는 까닭은 $\{0\}$이 불변이라는 가정이 성립하지 않기 때문입니다.
:::

## 확인 질문

:::check[$g$와 $h$가 $O$에서 제일적분이고 $a$, $b$가 실수이면 $ag + bh$와 $gh$도 제일적분인가?]
그렇습니다. (1)과 같은 $x$, $I'$에서 $g(\varphi_x(t))$와 $h(\varphi_x(t))$가 상수이므로 $ag + bh$와 $gh$의 값도 상수이고, 두 함수는 연속미분가능합니다. (2)에 의해 둘 다 제일적분입니다. 그래서 제일적분은 하나 있으면 많이 있습니다. 상수함수만으로는 해에 대하여 아무것도 알 수 없으므로, 쓸모 있는 것은 준위집합이 작은 제일적분입니다.
:::

:::check[$O = U$이고 모든 $y \in U$에서 $g_f(y) \le 0$이며 $\varphi_x$가 주기해이면 $\varphi_x$ 위에서 $g_f$의 값은 무엇인가?]
$0$입니다. $T$가 주기이면 $g(\varphi_x(T)) = g(\varphi_x(0))$인데 (3)에 의해 이 함수는 단조감소이므로 $0 \le t \le T$에서 상수입니다. (1)에 의해 그 도함수 $g_f(\varphi_x(t))$는 $0$입니다. 주기해의 다른 시각의 값은 이 시각들의 값과 같으므로 어디서나 $0$입니다. 따라서 $g_f$가 평형점이 아닌 모든 점에서 음수인 함수 $g$가 있으면 주기해는 없습니다.
:::
