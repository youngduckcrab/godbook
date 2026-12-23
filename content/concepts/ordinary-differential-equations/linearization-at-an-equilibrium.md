---
title: 평형점에서의 선형화
title_en: Linearization at an Equilibrium Point
aliases: [선형화, 선형화 방정식, 선형화의 나머지, linearization, linearized system, linearized equation]
kind: definition
field: ordinary-differential-equations
msc: ["34A34", "34D20"]
level: undergrad
summary: "자율 연립 방정식 x′ = f(x)의 평형점 p 에서 f 가 전미분가능할 때, 야코비 행렬 A = [Df(p)]로 만든 선형 연립 방정식 y′ = Ay 를 p 에서의 선형화라 한다. 평형점에서 잰 위치 y = x − p 의 방정식은 y′ = Ay + q(y)이고, 나머지 q(y)의 크기는 p 가까이에서 y 의 크기의 아무리 작은 배수보다도 작다는 것을 증명한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, matrix, matrix-vector-product, matrix-of-a-linear-map, matrix-exponential, real-function-space, standard-basis, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, open-set-in-metric-space, continuous-image-of-compact, euclidean-metric-on-rn, operator-norm, total-derivative, partial-derivative, jacobian-matrix, continuous-partials-imply-differentiable, derivative-in-one-variable-and-total-derivative, curves-and-mean-value-inequality, system-of-first-order-equations, constant-coefficient-linear-system, equilibrium-and-stability, stability-of-linear-systems, stability-examples]
sources:
  - ref: lebl-diffyqs
    loc: "8.1.1 소절 Autonomous systems and phase plane analysis, Example 8.1.1 (p.352); 8.1.2 소절 Linearization (pp.353–354), Example 8.1.2 (p.354); 8.1.3 소절 Exercises, Exercise 8.1.3, 8.1.4 (p.355), 8.1.5, 8.1.6, 8.1.101, 8.1.103 (p.356); 8.2.1 소절 Isolated critical points and almost linear systems (p.357)"
    checked: original
    note: "출처는 평면의 방정식 x′ = f(x, y), y′ = g(x, y)의 critical point (x₀, y₀)에서 u = x − x₀, v = y − y₀ 으로 옮기고, 그 점의 야코비 행렬로 정한 선형 방정식을 linearization 이라 정의한다(p.354). 출처의 critical point 가 이 사이트의 평형점이다. 이 항목은 같은 정의를 ℝⁿ 의 열린집합에서 적는다. 출처 Exercise 8.1.103 은 식이 셋인 방정식에서 critical point 와 선형화를 구하라고 한다. 출처는 야코비 행렬이 'the best linear approximation'을 준다고 말하고, 8.2.1 소절(p.357)에서 야코비 행렬이 가역인 critical point 가까이에서는 'the nonlinear terms are very small'이라고 말한다. 진술 (1)의 (iii)이 그 말의 정확한 꼴이고 가역이라는 가정은 필요하지 않다. 출처 Exercise 8.1.4 의 c)는 x′ = ax + by + f(x, y), y′ = cx + dy + g(x, y)이고 f, g 와 그 일계 편도함수가 원점에서 모두 0 인 방정식의 선형화를 구하라고 한다. 진술 (2)의 꼴의 방정식이다. 예시 '이차식이 섞인 평면의 방정식'은 Example 8.1.2 와 Exercise 8.1.3, 8.1.101 처럼 평형점이 둘 이상인 방정식에서 점마다 선형화를 구하는 같은 종류의 계산이다. 반례 '선형화의 해가 상수뿐인 두 방정식'은 Exercise 8.1.5 의 c)와 8.1.6 의 c)가 선형화가 도움이 되는지 묻는 방정식들과 같은 종류이다. 둘째 확인 질문의 방정식은 Example 8.1.1 의 x′ = y, y′ = −x + x² 에 −y 를 더한 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.7절 Perturbed linear first order systems, Theorem 3.26, Corollary 3.27 과 그 증명 (p.101); 9.2절 Stable and unstable manifolds, 식 (9.8) (p.255)"
    checked: original
    note: "출처 (9.8)은 C¹ 인 f 가 x₀ 에서 0 이면 f(x) = A(x − x₀) + g(x), g(x) = o(|x − x₀|)로 쓸 수 있다고 적는다. A 는 x₀ 에서의 야코비 행렬이다. 진술 (1)의 q 는 이 g 를 y = x − x₀ 의 함수로 쓴 것이고, (1)의 (iii)이 그 o 기호의 뜻이다. Corollary 3.27 의 증명(p.101)도 f 를 x₀ = 0 에서 같은 꼴로 나누고, 나머지의 야코비 행렬이 0 에서 0 이므로 상수 b₀ 을 얼마든지 작게 잡을 수 있다고 한다. 이 항목은 f 가 p 한 점에서 전미분가능하다는 것만 가정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 자율 연립 방정식 $x' = f(x)$와 그 해, 평형점은 그 항목의 것이다. 전미분가능, 전미분 $Df(p)$는 [[total-derivative|전미분]]의 것이고, 야코비 행렬 $[Df(p)]$는 [[jacobian-matrix|야코비 행렬]]의 것이다. 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. $n \times n$ 실행렬 $A$로 정한 방정식 $y' = Ay$는 [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 것을 구간 $\mathbb{R}$에서 쓴 것이다.

**선형화.** $p \in U$가 $x' = f(x)$의 평형점이고 $f$가 $p$에서 전미분가능하다고 하자. $n \times n$ 실행렬 $A = [Df(p)]$로 정한 선형 연립 방정식
$$
y' = Ay
$$
를 $x' = f(x)$의 $p$에서의 **선형화**(linearization)라 한다.

**나머지.** $V = \{y \in \mathbb{R}^n : p + y \in U\}$라 하고, $y \in V$에서의 값이
$$
q(y) = f(p + y) - Ay
$$
인 함수 $q : V \to \mathbb{R}^n$을 $p$에서의 선형화의 **나머지**(remainder)라 한다.

다음이 성립한다. 아래에서 $p$, $A$, $V$, $q$는 위와 같다.

1. (나머지의 크기)
   - (i) $V$는 $0$을 품는 $\mathbb{R}^n$의 열린집합이고, $q(0) = 0$이다.
   - (ii) $q$는 평형점과 점근 안정의 가정을 만족한다. 특히 $q$는 연속이다.
   - (iii) 모든 양수 $\eta$에 대하여 양수 $r$이 있어, $C(p, r) \subseteq U$이고 $\lVert y \rVert \le r$인 모든 $y \in \mathbb{R}^n$에서 $\lVert q(y) \rVert \le \eta\lVert y \rVert$이다.
2. (평형점에서 잰 위치) $I'$이 구간이고 $\psi : I' \to \mathbb{R}^n$이 곡선이라 하자. $\psi$가 $I'$ 위에서 $x' = f(x)$의 해인 것은 정확히, $t$에서의 값이 $\psi(t) - p$인 곡선 $\gamma$의 값이 모두 $V$에 들고 $\gamma$가 미분가능하며 모든 $t \in I'$에서
   $$
   \gamma'(t) = A\gamma(t) + q(\gamma(t))
   $$
   일 때이다.
3. ($n = 1$) $J$와 $g : J \to \mathbb{R}$가 평형점과 점근 안정의 (4)의 것이고 $c \in J$, $g(c) = 0$이라 하자. $U_J$ 위의 함수 $f_g$가 $ce_1$에서 전미분가능한 것은 정확히 $g$가 $c$에서 [[derivative|미분가능]]할 때이고, 그때 $[Df_g(ce_1)]$은 $(1, 1)$ 성분이 $g'(c)$인 $1 \times 1$ 행렬이다.
4. (선형 방정식의 선형화) $B$가 $n \times n$ 실행렬이고 모든 $x \in \mathbb{R}^n$에서 $f(x) = Bx$이면, $x' = f(x)$의 평형점 $0$에서의 선형화는 $y' = By$이고 나머지는 값이 늘 $0$인 함수이다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The autonomous system $x' = f(x)$, its solutions and its equilibrium points are those of that entry; total differentiability and $Df(p)$ are those of the entry on the total derivative, $[Df(p)]$ is the Jacobian matrix, and $C(p, r)$ is the closed ball. For a real $n \times n$ matrix $A$, the equation $y' = Ay$ is the constant coefficient linear system on the interval $\mathbb{R}$.

**Linearization.** Let $p \in U$ be an equilibrium point of $x' = f(x)$ at which $f$ is totally differentiable. The linear system $y' = Ay$ with $A = [Df(p)]$ is called the **linearization** of $x' = f(x)$ at $p$.

**Remainder.** Put $V = \{y \in \mathbb{R}^n : p + y \in U\}$. The function $q : V \to \mathbb{R}^n$, $q(y) = f(p + y) - Ay$, is called the **remainder** of the linearization at $p$.

1. (Size of the remainder) (i) $V$ is an open subset of $\mathbb{R}^n$ containing $0$, and $q(0) = 0$. (ii) $q$ satisfies the assumption of the entry on equilibrium points and asymptotic stability; in particular $q$ is continuous. (iii) For every $\eta > 0$ there is $r > 0$ such that $C(p, r) \subseteq U$ and $\lVert q(y) \rVert \le \eta\lVert y \rVert$ for all $y \in \mathbb{R}^n$ with $\lVert y \rVert \le r$.
2. (Position measured from the equilibrium point) Let $I'$ be an interval and $\psi : I' \to \mathbb{R}^n$ a curve. Then $\psi$ is a solution of $x' = f(x)$ on $I'$ exactly when the curve $\gamma$ with $\gamma(t) = \psi(t) - p$ takes all its values in $V$, is differentiable, and satisfies $\gamma'(t) = A\gamma(t) + q(\gamma(t))$ for all $t \in I'$.
3. ($n = 1$) Let $J$ and $g : J \to \mathbb{R}$ be as in (4) of the entry on equilibrium points and asymptotic stability, and let $c \in J$, $g(c) = 0$. The function $f_g$ on $U_J$ is totally differentiable at $ce_1$ exactly when $g$ is differentiable at $c$, and then $[Df_g(ce_1)]$ is the $1 \times 1$ matrix whose $(1, 1)$ entry is $g'(c)$.
4. (Linear systems) If $B$ is a real $n \times n$ matrix and $f(x) = Bx$ for all $x \in \mathbb{R}^n$, then the linearization of $x' = f(x)$ at the equilibrium point $0$ is $y' = By$, and the remainder is identically $0$.
:::

## 직관

평형점 $p$ 가까이에서 $f$를 일차식으로 어림합니다. $f(p) = 0$이므로 상수항이 없고, 남는 것은 $A(x - p)$입니다. 그래서 $p$에서 잰 위치 $y = x - p$의 방정식은 $y' = Ay$에 작은 나머지 $q(y)$를 더한 것이 됩니다. $y' = Ay$는 행렬 지수로 풀리는 방정식이므로, 풀 수 없는 방정식을 풀 수 있는 방정식과 견주어 볼 수 있습니다.

"작다"는 말의 정확한 뜻이 (1)의 (iii)입니다. $q(y)$ 자체가 작다는 것이 아니라, $\lVert y \rVert$에 견준 비가 $p$에 다가갈수록 $0$으로 간다는 것입니다. $Ay$도 $\lVert y \rVert$의 상수배 이하이므로 $q(y)$가 작다는 것만으로는 견줄 수 없습니다. 비가 작아야 $Ay$ 쪽이 이깁니다.

(2)에서 $=$는 어림이 아니라 등식입니다. 나머지를 버리지 않고 $q$로 들고 있기 때문입니다. 나머지를 버린 방정식 $y' = Ay$의 해는 원래 방정식의 해가 아니고, 둘이 얼마나 닮았는지는 따로 증명해야 합니다.

## 성질의 증명

:::proof
**(1)의 (i)** $U$가 열린집합이고 $p \in U$이므로 $0 \in V$이다. $y \in V$이면 $B(p + y, \rho) \subseteq U$인 양수 $\rho$가 있고, $\lVert z - y \rVert < \rho$이면 $\lVert (p + z) - (p + y) \rVert < \rho$이므로 $p + z \in U$, 곧 $z \in V$이다. 따라서 $V$는 열린집합이다. $p$는 평형점이므로 $q(0) = f(p) - A0 = 0$이다.

**(1)의 (ii)** $\lVert \cdot \rVert_{\mathrm{op}}$를 [[operator-norm|선형사상의 연산자 노름]]이라 하자. $f$는 연속이고, $y$를 $p + y$로 보내는 함수는 거리를 바꾸지 않아 연속이며([[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (2)), $T_A$는 연산자 노름의 (2)에 의해 연속이다. 따라서 $q$는 연속이다. $K$가 $V$의 콤팩트 부분집합이면 $p + K = \{p + y : y \in K\}$는 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $U$의 콤팩트 부분집합이다. 가정에 의해 $0 \le L$인 $L$이 있어 $p + K$의 모든 두 점 $x$, $x'$에서 $\lVert f(x) - f(x') \rVert \le L\lVert x - x' \rVert$이다. 그러면 $K$의 모든 $y$, $z$에서 삼각부등식과 연산자 노름의 (2)에 의해
$$
\begin{aligned}
&\lVert q(y) - q(z) \rVert \\
&\quad \le (L + \lVert T_A \rVert_{\mathrm{op}})\lVert y - z \rVert
\end{aligned}
$$
이다.

**(1)의 (iii)** $\eta$가 양수라 하자. 전미분의 (2)에서 (가)와 (나)가 같으므로, $T = Df(p)$와 $\varepsilon = \eta$에 대하여 $B(p, \delta) \subseteq U$인 양수 $\delta$가 있어 $\lVert y \rVert < \delta$인 모든 $y$에서 $p + y \in U$이고 $\lVert f(p + y) - f(p) - Df(p)y \rVert \le \eta\lVert y \rVert$이다. $f(p) = 0$이고 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $Df(p)y = Ay$이므로 막대 안은 $q(y)$이다. $r = \delta/2$라 하면 $C(p, r) \subseteq B(p, \delta) \subseteq U$이고, $\lVert y \rVert \le r$이면 $\lVert y \rVert < \delta$이다.

**(2)** 모든 $t \in I'$에서 $\psi(t) = p + \gamma(t)$이므로, $\psi(t) \in U$인 것과 $\gamma(t) \in V$인 것은 같다. $p$는 상수이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3), (4)에 의해 $\psi$가 $t$에서 미분가능한 것은 정확히 $\gamma$가 그럴 때이고, 그때 $\psi'(t) = \gamma'(t)$이다. 또 $\gamma(t) \in V$이면 $q$의 정의에 의해 $f(\psi(t)) = f(p + \gamma(t)) = A\gamma(t) + q(\gamma(t))$이다. 따라서 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 해의 조건 (a), (b)를 $\psi$에 쓴 것과 (2)의 조건은 같다.

**(3)** 먼저 $J$가 $\mathbb{R}$의 열린집합임을 본다. $t \in J$이면 $J$에 최댓값도 최솟값도 없으므로 $a < t < b$인 $a$, $b \in J$가 있고, $J$가 구간이므로 $(a, b) \subseteq J$이다. 따라서 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]를 $I = J$에 쓸 수 있다. $f_g(x) = g(x_1)e_1$은 그 항목의 기호로 $\hat{g}e_1$이므로, 그 (3)에 의해 $f_g$가 $ce_1$에서 전미분가능한 것은 정확히 $g$가 $c$에서 미분가능할 때이고, 그때 $Df_g(ce_1)h = g'(c)h_1e_1$이다. $h = e_1$을 넣으면 $[Df_g(ce_1)]$의 하나뿐인 열이 $g'(c)e_1$이다.

**(4)** 전미분의 (3)을 $T = T_B$, $b = 0$에 쓰면 $Df(0) = T_B$이고, 선형사상의 행렬의 (2)에 의해 $[T_B] = B$이다. 나머지는 $q(y) = By - By = 0$이다. $f$가 가정을 만족하고 $0$이 평형점이라는 것은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)이다.
:::

## 예시와 반례

:::example[이차식이 섞인 평면의 방정식]
$n = 2$, $U = \mathbb{R}^2$이고 $f(x) = (x_1 - x_2^2,\ x_1 - x_2)$라 합시다. 성분이 다항식이어서 편도함수가 모두 연속이므로 $f$는 연속미분가능하고 가정을 만족합니다. $f(x) = 0$이면 $x_1 = x_2$이고 $x_2 = x_2^2$이므로 평형점은 $(0, 0)$과 $(1, 1)$입니다. 야코비 행렬은
$$
[Df(x)] = \begin{pmatrix} 1 & -2x_2 \\ 1 & -1 \end{pmatrix}
$$
입니다. $(0, 0)$에서의 선형화는 $y_1' = y_1$, $y_2' = y_1 - y_2$이고, $(1, 1)$에서의 선형화는 $y_1' = y_1 - 2y_2$, $y_2' = y_1 - y_2$입니다. $p = (1, 1)$에서는
$$
\begin{aligned}
&f(p + y) \\
&\quad = (y_1 - 2y_2 - y_2^2,\ y_1 - y_2)
\end{aligned}
$$
이므로 나머지는 $q(y) = (-y_2^2, 0)$입니다. $\lVert q(y) \rVert = y_2^2 \le \lVert y \rVert^2$이어서 $\eta$에 대한 $r$로 $\eta$ 자신을 잡으면 됩니다. 선형화는 방정식마다 하나가 아니라 평형점마다 하나입니다.
:::

:::counterexample[선형화의 해가 상수뿐인 두 방정식]
$n = 1$에서 $g(y) = y^3$과 $g(y) = -y^3$은 모두 $g'(0) = 0$이므로 (3)에 의해 $0$에서의 선형화가 같은 방정식 $y' = 0$입니다. 그런데 $0$은 $y' = -y^3$의 점근 안정인 평형점이고 $y' = y^3$의 불안정인 평형점입니다([[stability-examples|안정성의 예]]의 (2)). 선형화 $y' = 0$에서는 모든 해가 상수여서 $0$이 안정이지만 점근 안정은 아닙니다. 세 방정식에서 $0$의 성질이 모두 다릅니다. 선형화만 보고 늘 답을 얻을 수 있는 것은 아닙니다.
:::

## 확인 질문

:::check[$f(p) \ne 0$인 점 $p$에서도 $q(y) = f(p + y) - [Df(p)]y$로 두면 (1)의 (iii)이 성립하는가?]
성립하지 않습니다. 이때 $q(0) = f(p) \ne 0$인데 (1)의 (iii)에 $y = 0$을 넣으면 $\lVert q(0) \rVert \le 0$이어야 하기 때문입니다. $p$ 가까이에서 $f(p + y)$의 가장 큰 부분은 일차식 $[Df(p)]y$가 아니라 상수 $f(p)$입니다. 선형화를 평형점에서만 정의한 까닭입니다.
:::

:::check[$f(x) = (x_2,\ -x_1 - x_2 + x_1^2)$의 평형점 $(1, 0)$에서 선형화와 나머지는 무엇인가?]
$[Df(x)]$의 성분은 차례로($(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$) $0$, $1$, $-1 + 2x_1$, $-1$이므로 $(1, 0)$에서는 $0$, $1$, $1$, $-1$입니다. 선형화는 $y_1' = y_2$, $y_2' = y_1 - y_2$입니다. 둘째 성분은 $-(1 + y_1) - y_2 + (1 + y_1)^2 = y_1 - y_2 + y_1^2$이므로 나머지는 $q(y) = (0, y_1^2)$입니다.
:::
