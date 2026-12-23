---
title: 증가에 한계가 있는 로트카–볼테라 방정식
title_en: The Lotka–Volterra System with Limited Growth
aliases: [로지스틱 항이 있는 포식자–피식자 모형, 자기 제한이 있는 로트카-볼테라 방정식, predator-prey system with limited growth, logistic predator-prey model]
kind: theorem
field: ordinary-differential-equations
msc: ["34D23", "34D20", "92D25"]
level: undergrad
proof: full
summary: "로트카–볼테라 방정식의 두 식에 자기 수의 제곱에 비례해 줄이는 항을 넣으면 주기해가 모두 사라지고, 두 좌표가 양수인 모든 해가 한 평형점으로 수렴한다. 로그가 든 랴푸노프 함수와 라살의 불변 원리로, 수렴하는 평형점이 어느 것인지까지 매개변수로 정한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, oriented-integral, fundamental-theorem-of-calculus-second-form, natural-logarithm, exponential-function, real-function-space, open-set-in-metric-space, open-ball, continuous-map, continuity-of-maps-into-rn, compact-space, heine-borel-in-rn, partial-derivative, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, equilibrium-and-stability, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, lotka-volterra-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 Examples from ecology, 식 (7.7)–(7.12), Theorem 7.3 (pp.210–213), Problem 7.1, 7.3, 7.4 (p.214)"
    checked: original
    note: "방정식 (7.7)과 두 결론이 Theorem 7.3 의 것이다. 출처는 α, λ, µ > 0 을 가정하고, 이 항목은 λ 와 μ 가운데 하나가 0 인 경우까지 넣었다. 0 < λ < 1 인 경우의 함수는 (7.10)에서 γ₁ = y₀, γ₂ = x₀ 으로 고른 것과 같고 (7.12)가 그 해를 따른 도함수이다. λ ≥ 1 인 경우에 출처는 제1사분면을 두 직선 L₁, L₂ 로 나누어 좌표의 단조성(Lemma 7.2, 그 증명은 Problem 7.1)으로 증명한다. 이 항목은 그 대신 랴푸노프 함수와 라살의 불변 원리를 쓰며, 이 증명은 이 사이트가 썼다. Problem 7.3 은 로그 좌표와 Bendixson 의 판정으로, Problem 7.4 는 λ < 1 이고 µλ ≥ 1 일 때 다른 방법으로 주기 궤도가 없음을 보이라고 한다. (4)와 결론이 겹친다."
  - ref: lebl-diffyqs
    loc: "8.3.3 소절 Exercises, Exercise 8.3.2 (p.371)"
    checked: original
    note: "먹이의 식에만 −γx² 을 더한 방정식에서 γ = 0.001 과 γ = 0.01 일 때 평형점을 찾아 분류하고 먼 뒤의 모습을 말하라는 문제이다. 축척을 바꾸면 이 항목의 μ = 0 인 경우이고, 두 값은 각각 λ = 0.25 와 λ = 2.5 에 해당해 (2)와 (3)의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\alpha$는 양수이고 $\lambda$, $\mu$는 $0$ 이상인 실수이며, $\lambda$와 $\mu$ 가운데 적어도 하나는 $0$이 아니라 하자. $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
f_1(x) &= (1 - x_2 - \lambda x_1)x_1, \\
f_2(x) &= \alpha(x_1 - 1 - \mu x_2)x_2
\end{aligned}
$$
이고 $f(x) = (f_1(x), f_2(x))$라 하자. $\lambda = \mu = 0$이면 [[lotka-volterra-system|로트카–볼테라 방정식]]이 되는 식이다. 제1사분면 $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$와, 양수 $a$, $s$에 대한 값
$$
h_a(s) = s - a - a\ln\frac{s}{a}
$$
는 그 항목의 것이다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 점근 안정, "$t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이다. 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 것이다. 다음이 성립한다.

1. (불변집합) $D$와 두 축 $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$, 그리고 $A = \{x : 0 < x_1,\ 0 \le x_2\}$는 모두 불변이다. $x \in D$이면 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.
2. ($\lambda < 1$일 때)
   $$
   p = \Bigl(\frac{1 + \mu}{1 + \lambda\mu},\ \frac{1 - \lambda}{1 + \lambda\mu}\Bigr)
   $$
   는 $D$에 든 하나뿐인 평형점이다. $x \in D$에서 $V(x) = \alpha h_{p_1}(x_1) + h_{p_2}(x_2)$라 하면
   $$
   \begin{aligned}
   V_f(x) = &-\alpha\lambda(x_1 - p_1)^2 \\
   &- \alpha\mu(x_2 - p_2)^2
   \end{aligned}
   $$
   이다. $p$는 점근 안정이고, 모든 $x \in D$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
3. ($1 \le \lambda$일 때) $D$에는 평형점이 없다. $a = 1/\lambda$라 하면 $(a, 0)$은 평형점이고, 모든 $x \in D$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $(a, 0)$으로 수렴한다. $0 < x_1$인 $x$에서 $W(x) = \alpha h_a(x_1) + x_2$라 하면
   $$
   \begin{aligned}
   W_f(x) = &-\alpha\lambda(x_1 - a)^2 \\
   &- \alpha(1 - a)x_2 - \alpha\mu x_2^2
   \end{aligned}
   $$
   이다.
4. (주기해가 없다) $x \in D$이면 $\varphi_x$는 주기해가 아니다.
:::

:::english
Let $\alpha$ be positive, let $\lambda$, $\mu$ be real numbers that are at least $0$, and suppose that at least one of $\lambda$ and $\mu$ is not $0$. For $x \in \mathbb{R}^2$ put
$$
\begin{aligned}
f_1(x) &= (1 - x_2 - \lambda x_1)x_1, \\
f_2(x) &= \alpha(x_1 - 1 - \mu x_2)x_2
\end{aligned}
$$
and $f(x) = (f_1(x), f_2(x))$. For $\lambda = \mu = 0$ these formulas give the Lotka–Volterra system. The open first quadrant $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2\}$ and, for positive $a$, $s$, the value
$$
h_a(s) = s - a - a\ln\frac{s}{a}
$$
are those of that entry. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, asymptotic stability and the phrase "converges to $p$ as $t$ tends to $\infty$" are those of that entry. Invariant sets are those of the entry on invariant sets of an autonomous system, the derivative along solutions $V_f$ is that of the entry on derivatives along solutions and first integrals, and periodic solutions are those of the entry on orbits and periodic solutions. Then the following hold.

1. (Invariant sets) $D$, the two axes $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$, and $A = \{x : 0 < x_1,\ 0 \le x_2\}$ are all invariant. If $x \in D$, then every real $t$ with $0 \le t$ belongs to $I_x$.
2. (When $\lambda < 1$) The point
   $$
   p = \Bigl(\frac{1 + \mu}{1 + \lambda\mu},\ \frac{1 - \lambda}{1 + \lambda\mu}\Bigr)
   $$
   is the only equilibrium point in $D$. If $V(x) = \alpha h_{p_1}(x_1) + h_{p_2}(x_2)$ for $x \in D$, then
   $$
   \begin{aligned}
   V_f(x) = &-\alpha\lambda(x_1 - p_1)^2 \\
   &- \alpha\mu(x_2 - p_2)^2.
   \end{aligned}
   $$
   $p$ is asymptotically stable, and for every $x \in D$, $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
3. (When $1 \le \lambda$) There is no equilibrium point in $D$. If $a = 1/\lambda$, then $(a, 0)$ is an equilibrium point, and for every $x \in D$, $\varphi_x(t)$ converges to $(a, 0)$ as $t$ tends to $\infty$. If $W(x) = \alpha h_a(x_1) + x_2$ for $x$ with $0 < x_1$, then
   $$
   \begin{aligned}
   W_f(x) = &-\alpha\lambda(x_1 - a)^2 \\
   &- \alpha(1 - a)x_2 - \alpha\mu x_2^2.
   \end{aligned}
   $$
4. (No periodic solutions) If $x \in D$, then $\varphi_x$ is not a periodic solution.
:::

## 직관

로트카–볼테라 방정식에서는 포식자가 없으면 먹이가 끝없이 늘어납니다. $-\lambda x_1^2$은 먹이가 많아지면 먹이끼리 자리를 다투어 덜 늘어난다는 뜻의 항이고, $-\alpha\mu x_2^2$은 포식자끼리의 같은 효과입니다. 포식자가 없을 때 첫째 식은 $x_1' = (1 - \lambda x_1)x_1$이므로 먹이의 수는 $1/\lambda$로 갑니다.

둘째 식에서 포식자가 늘어나려면 $x_1$이 $1$보다 커야 합니다. 그래서 먹이 혼자 있을 때 이르는 수 $1/\lambda$가 $1$보다 큰지가 갈림길입니다. $\lambda < 1$이면 두 좌표가 모두 양수인 평형점이 생기고 해는 그리로 갑니다. $1 \le \lambda$이면 $x_1$이 끝내 $1$보다 큰 곳에 머물지 못해 $x_2$가 $0$으로 갑니다.

증명에 쓰는 함수는 로트카–볼테라 방정식의 제일적분을 새 평형점에 맞추어 옮긴 것입니다. 앞의 방정식에서 해는 그 함수의 준위집합을 따라 끝없이 돌았습니다. 덧붙인 두 항은 그 값을 깎기만 하므로, 해는 안쪽 준위집합으로 넘어가며 평형점까지 내려갑니다. $\lambda$나 $\mu$가 $0$이면 값이 깎이지 않는 직선이 생기지만, 해가 그 직선에 머물 수 있는 곳은 평형점뿐이라서 결론은 같습니다.

## 증명

:::idea
해를 따른 도함수를 평형점에서 잰 좌표로 써서 $0$ 이하임을 보인다. 준위로 정한 집합이 제1사분면이나 $A$ 안의 콤팩트 집합임을 확인하고, 라살의 불변 원리로 ω-극한집합이 한 점임을 보인다.
:::

:::hint
(2)에서 $1 = p_2 + \lambda p_1$이고 $1 = p_1 - \mu p_2$이다. $1 - x_2 - \lambda x_1$을 $x_1 - p_1$과 $x_2 - p_2$로 써 보라.
:::

:::hint
(3)에서 $1 - \lambda x_1 = -\lambda(x_1 - a)$이다. $x_1$이 늘 $a$인 해의 둘째 좌표는 무엇인가?
:::

:::proof
**(공통)** $f$의 성분은 좌표 함수의 다항식이므로 $f$는 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. $V$와 $W$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 열린집합 $D$와 $\{x : 0 < x_1\}$에서 연속미분가능하다.

**불변.** $\varphi_x = (u, v)$라 하자. $u' = (1 - v - \lambda u)u$이므로 $w(t) = \exp\bigl(-\int_0^t (1 - v - \lambda u)\bigr)$에 대하여 $(uw)' = 0$이고
$$
u(t) = x_1\exp\Bigl(\int_0^t (1 - v - \lambda u)\Bigr)
$$
이다. 같은 방법으로 $v(t)$는 $x_2$에 양수를 곱한 것이다. 따라서 $u(t)$와 $v(t)$의 부호는 $x_1$과 $x_2$의 부호와 같고, (1)의 네 집합은 불변이다. (1)의 둘째 문장은 아래 (2)와 (3)의 증명에서 함께 얻는다.

**(2)** $\lambda < 1$이라 하자. $x \in D$가 평형점인 것은 정확히 $1 = x_2 + \lambda x_1$이고 $x_1 = 1 + \mu x_2$일 때이다. 둘째 식을 첫 식에 넣으면 $(1 + \lambda\mu)x_2 = 1 - \lambda$이고 $x_1 = 1 + \mu x_2 = (1 + \mu)/(1 + \lambda\mu)$이다. 곧 $x = p$이고, $p_1$과 $p_2$는 양수이므로 $p \in D$이다.

$1 - x_2 - \lambda x_1 = -(x_2 - p_2) - \lambda(x_1 - p_1)$이고 $x_1 - 1 - \mu x_2 = (x_1 - p_1) - \mu(x_2 - p_2)$이다. $\partial_1 V(x) = \alpha(x_1 - p_1)/x_1$, $\partial_2 V(x) = (x_2 - p_2)/x_2$이므로, $\xi = x_1 - p_1$, $\eta = x_2 - p_2$로 쓰면
$$
\begin{aligned}
V_f(x) &= \alpha\xi(-\eta - \lambda\xi) \\
&\quad + \alpha\eta(\xi - \mu\eta) \\
&= -\alpha\lambda\xi^2 - \alpha\mu\eta^2 \le 0
\end{aligned}
$$
이다. 로트카–볼테라 방정식의 (1)의 (i)에 의해 $V(p) = 0$이고 $x \ne p$이면 $0 < V(x)$이므로, $V$는 $D$에서 $p$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이고 $p$는 안정이다.

$x \in D$라 하고 $c = V(x)$, $K = \{y \in D : V(y) \le c\}$라 하자. $y \in K$이면 $h_{p_1}(y_1) \le c/\alpha$이고 $h_{p_2}(y_2) \le c$이므로, 로트카–볼테라 방정식의 (1)의 (ii)에 의해 양수 $s_- < s_+$와 $r_- < r_+$가 있어 $K$는
$$
\begin{aligned}
B = \{&y \in \mathbb{R}^2 : s_- \le y_1 \le s_+, \\
&r_- \le y_2 \le r_+\} \subseteq D
\end{aligned}
$$
에 포함된다. $V$는 닫힌 유계집합 $B$에서 연속이므로 $K = \{y \in B : V(y) \le c\}$는 닫힌 유계집합이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. $D$가 불변이고 $D$에서 $V_f \le 0$이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (4)의 (i)에 의해 $K$는 앞쪽 불변이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (1)을 $O = D$, $t_1 = 0$으로 쓰면, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, $\omega_f(x)$는 $K$에 포함된 공집합이 아닌 불변집합이며 그 위에서 $V_f = 0$이다.

$y \in \omega_f(x)$라 하고 $\varphi_y = (u, v)$라 하자. $\omega_f(x)$는 불변이므로 모든 $t \in I_y$에서 $V_f(\varphi_y(t)) = 0$이다. $\lambda \ne 0$이면 $u$는 상수 $p_1$이고 $u' = 0$이다. $p_1 \ne 0$이므로 첫 식에서 $1 - v - \lambda p_1 = 0$이고 $v = p_2$이다. $\lambda = 0$이면 $\mu \ne 0$이므로 $v$는 상수 $p_2$이고, $v' = 0$, $p_2 \ne 0$이므로 $u = 1 + \mu p_2 = p_1$이다. 어느 경우이든 $y = p$이다. 따라서 $\omega_f(x) = \{p\}$이고, [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (5)에 의해 $\varphi_x(t)$는 $p$로 수렴한다. $D$는 $p$를 품는 열린집합이고 $p$는 안정이므로 $p$는 점근 안정이다.

**(3)** $1 \le \lambda$라 하자. 위의 계산에서 $x \in D$가 평형점이면 $(1 + \lambda\mu)x_2 = 1 - \lambda \le 0$이어야 하는데 $0 < x_2$이므로 모순이다. $f(a, 0) = ((1 - \lambda a)a, 0) = 0$이므로 $(a, 0)$은 평형점이다. $1 - \lambda x_1 = -\lambda(x_1 - a)$이고 $\partial_1 W(x) = \alpha(x_1 - a)/x_1$, $\partial_2 W(x) = 1$이므로
$$
\begin{aligned}
W_f(x) &= \alpha(x_1 - a) \\
&\qquad \cdot (-x_2 - \lambda(x_1 - a)) \\
&\quad + \alpha(x_1 - 1 - \mu x_2)x_2 \\
&= -\alpha\lambda(x_1 - a)^2 \\
&\quad - \alpha(1 - a)x_2 - \alpha\mu x_2^2
\end{aligned}
$$
이다. $a \le 1$이므로 $0 \le x_2$이면 $W_f(x) \le 0$이다.

$x \in D$, $c = W(x)$라 하고 $K = \{y \in A : W(y) \le c\}$라 하자. $y \in K$이면 $h_a(y_1) \ge 0$이고 $y_2 \ge 0$이므로 $h_a(y_1) \le c/\alpha$이고 $y_2 \le c$이다. 따라서 양수 $s_- < s_+$가 있어 $K$는 $\{y : s_- \le y_1 \le s_+,\ 0 \le y_2 \le c\} \subseteq A$에 포함되고, (2)에서와 같이 $K$는 콤팩트이다. $A$는 불변이고 $A$에서 $W_f \le 0$이므로 $K$는 앞쪽 불변이다. 라살의 불변 원리의 (1)을 $O = \{y : 0 < y_1\}$로 쓰면, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 $\omega_f(x)$는 $K$에 포함된 공집합이 아닌 불변집합이며 그 위에서 $W_f = 0$이다.

$y \in \omega_f(x)$, $\varphi_y = (u, v)$라 하자. 모든 $t \in I_y$에서 $W_f(\varphi_y(t)) = 0$이고, $W_f$의 세 항은 $A$에서 모두 $0$ 이하이므로 $u$는 상수 $a$이다. $u' = 0$에서 $0 = (1 - v - \lambda a)a = -va$이므로 $v = 0$이다. 따라서 $y = (a, 0)$이고 $\omega_f(x) = \{(a, 0)\}$이며, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $(a, 0)$으로 수렴한다.

**(4)** $x \in D$이고 $\varphi_x$가 주기해라 하자. [[omega-limit-set|ω-극한집합]]의 (6)에 의해 $\omega_f(x)$는 $x$의 궤도이고 $x$를 품는다. (2)와 (3)에 의해 $\omega_f(x)$는 평형점 하나로 이루어진 집합이므로 $x$가 평형점이고, 이것은 주기해의 정의와 어긋난다.
:::

## 예시와 반례

:::example[$\lambda = \mu = 1/2$인 방정식과 $\lambda = 2$, $\mu = 1$인 방정식]
$\lambda = \mu = 1/2$이면 $1 + \lambda\mu = 5/4$이므로 $p = (6/5,\ 2/5)$입니다. 제1사분면에서 출발한 해는 $\alpha$와 상관없이 모두 이 점으로 갑니다. $\lambda = 2$, $\mu = 1$이면 (3)에 의해 모두 $(1/2, 0)$으로 갑니다. $\alpha$는 얼마나 빨리, 어떤 길로 가는지에는 영향을 주지만 어디로 가는지에는 영향을 주지 않습니다.
:::

:::example[경계인 $\lambda = 1$, $\mu = 0$]
$\lambda = 1$, $\mu = 0$이면 $a = 1$이고 $W_f(x) = -\alpha(x_1 - 1)^2$입니다. $x_1 = 1$인 점에서는 $x_2$가 얼마이든 $W_f$의 값이 $0$이므로 $W$가 해를 따라 커지지 않는다는 것만으로는 어디로 가는지 알 수 없습니다. 직선 $x_1 = 1$ 위에 머무는 해를 따로 살펴 $x_2 = 0$을 얻는 것이 라살의 불변 원리의 몫입니다. 이때 수렴하는 점 $(1, 0)$은 (2)의 $p$의 식에 $\lambda = 1$을 넣은 것과 같습니다.
:::

:::counterexample[둘 다 $0$인 $\lambda$와 $\mu$]
$\lambda = \mu = 0$이면 $V_f = 0$이 되어 (2)의 결론이 성립하지 않습니다. 이때는 $p = (1, 1)$이고, [[lotka-volterra-system|로트카–볼테라 방정식]]의 (5)에 의해 제1사분면에서 $(1, 1)$이 아닌 점에서 출발한 해는 모두 주기해입니다. 아무리 작아도 $\lambda$나 $\mu$가 양수이면 제1사분면에 주기해가 하나도 남지 않습니다.
:::

:::counterexample[축 위에서 출발한 해]
$0 < \lambda < 1$이어도 $x_2 = 0$인 점에서 출발한 해는 (2)의 $p$로 가지 않습니다. 축 $\{x : x_2 = 0\}$이 불변이고 $p_2 \ne 0$이기 때문입니다. 따라서 (2)에서 $D$를 $A$로 바꿀 수 없습니다. $(1/\lambda, 0)$은 이때도 평형점이지만 제1사분면의 해는 그리로 가지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $V$는 언제 $D$에서 $p$의 강한 랴푸노프 함수인가?]
$\lambda$와 $\mu$가 모두 양수일 때입니다. 그때는 $V_f(x) = 0$이면 $x = p$입니다. $\lambda = 0$이면 $x_2 = p_2$인 모든 점에서, $\mu = 0$이면 $x_1 = p_1$인 모든 점에서 $V_f$의 값이 $0$이므로 강한 랴푸노프 함수가 아닙니다. 증명은 세 경우를 한꺼번에 다루려고 라살의 불변 원리를 썼습니다.
:::

:::check[(3)의 증명에서 $K$를 $D$가 아니라 $A$ 안에서 잡은 까닭은 무엇인가?]
$\{y \in D : W(y) \le c\}$는 콤팩트가 아니기 때문입니다. $W$에는 $x_2$가 $0$에 가까워질 때 커지는 항이 없어서, 이 집합의 점이 축 $x_2 = 0$에 얼마든지 가까울 수 있는데 축의 점은 $D$에 들지 않습니다. 실제로 해가 수렴하는 $(a, 0)$도 축 위에 있습니다. 축까지 넣은 $A$가 불변이므로 $K$는 앞쪽 불변이면서 콤팩트입니다.
:::
