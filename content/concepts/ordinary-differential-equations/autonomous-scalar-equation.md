---
title: 자율 방정식의 해의 단조성과 극한
title_en: Monotonicity and Limits of Solutions of Autonomous Scalar Equations
aliases: [1계 자율 방정식의 정성적 분석, 위상선, 상선, 부호로 하는 안정성 판정, autonomous scalar equation, phase line, phase diagram, qualitative analysis of first-order autonomous equations]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34C11"]
level: undergrad
proof: full
summary: "한 변수 자율 방정식 y′ = g(y) 의 최대 해는 출발점에서 g 가 양수이면 앞쪽으로 순증가하며 출발점보다 큰 근 가운데 가장 작은 것으로 수렴하고, 그런 근이 없으면 g 가 정의된 구간의 위쪽 끝으로 수렴하거나 무한대로 발산한다. g 가 음수이면 거꾸로이다. 근은 출발점보다 큰 근 전체의 하한으로 정해 고르지 않는다. 이것으로 평형점의 왼쪽에서 g 가 양수이고 오른쪽에서 음수이면 점근 안정이고, 평형점의 한쪽에 붙은 구간에서 g 가 평형점에서 멀어지는 쪽의 부호이면 불안정이라는 것을 미분 없이 부호만으로 증명한다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, least-upper-bound-property, upper-bound-and-supremum, infimum-exists, real-valued-function, continuous-function, continuously-differentiable, exponential-function, composition-of-continuous-functions, continuity-of-sum-and-product, intermediate-value-theorem, derivative, derivative-rules, differentiable-implies-continuous, mean-value-theorem, derivative-and-monotonicity, cluster-point, limit-at-infinity, one-sided-limit, function-diverges-to-infinity, limits-of-monotone-functions, real-function-space, standard-basis, norm-in-inner-product-space, rn-identifications-and-concatenation, open-ball, compact-space, system-of-first-order-equations, lipschitz-in-the-state-variable, uniqueness-on-an-interval, maximal-solution, maximal-solution-leaves-compact-sets, initial-value-problem-and-integral-equation, equilibrium-and-stability]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.5절 Qualitative analysis of first-order equations, 식 (1.61)–(1.62)와 Example, Lemma 1.1 (pp.20–21); Problem 1.27, Problem 1.28 (p.28); 1.3절 First order autonomous equations, 식 (1.23)–(1.24) (p.9)와 f(x) = x² 의 Example (p.10); 2.6절 Extensibility of solutions, Problem 2.20 (p.54); 6.5절 Stability of fixed points, 식 (6.28)과 그 앞뒤 문단, 식 (6.30) (p.199)"
    checked: original
    note: "출처 Lemma 1.1(p.21)은 f ∈ C(ℝ) 이고 해가 하나뿐인 자율 초깃값 문제 ẋ = f(x), x(0) = x₀ 에 대해 (i) f(x₀) = 0 이면 해가 상수이고 (ii) f(x₀) ≠ 0 이면 해가 x₀ 의 왼쪽(f(x₀) < 0) 또는 오른쪽(f(x₀) > 0)의 첫 근으로 수렴하며 그런 근이 없으면 −∞ 또는 ∞ 로 수렴한다고 진술한다. 출처는 증명을 Problem 1.28(p.28)로 남긴다. 출처의 진술은 t 가 어디로 갈 때의 극한인지 적지 않는다. 이 항목의 (2), (4)는 근이 있으면 최대 구간이 위로 유계가 아니고 t 가 ∞ 로 갈 때 수렴한다고 진술하고, (3)은 근이 없을 때 최대 구간의 위쪽 끝(유계이면 β⁻, 아니면 ∞)에서의 극한으로 진술한다. 출처의 '첫 근'은 이 항목에서 x₀ 보다 큰 근 전체의 하한으로 정하고 그것이 근이라는 것을 증명한다. 출처는 f 가 ℝ 전체에서 정의된 경우를 다루고, 이 항목은 g 가 최댓값도 최솟값도 없는 구간 J 위에서 정의된 경우를 다루며, 근이 없을 때 J 가 위로 유계이면 해가 J 의 상한으로 수렴한다고 진술한다. 출처 Problem 1.27(p.28)은 해가 x₁ 로 수렴하면 ẋ 이 0 으로 수렴하고 f(x₁) = 0 이라는 것을 묻는다. 증명에서 상한 L 에서 g(L) ≤ 0 을 보이는 단계는 같은 발상이다. 출처 1.5절의 Example(pp.20–21)은 ẋ = (1 − x)x − h 의 해가 부호에 따라 두 근 x₁, x₂ 사이에서 x₂ 로, x₁ 아래에서 −∞ 로 간다고 그림과 함께 적는다. 출처 1.3절의 식 (1.23)–(1.24)(p.9)는 f(x₀) > 0 일 때 f 가 양수인 가장 큰 구간 (x₁, x₂) 를 잡고 해가 T₊ 에서 x₂ 로 간다고 적는다. 출처 1.3절의 Example(p.10)은 f(x) = x², x₀ > 0 에서 T₊ = 1/x₀ 이고 해가 t ↑ 1/x₀ 에서 ∞ 로 가서 연장할 수 없다고 적는다. 반례 '왼쪽에서만 끌려오는 평형점 $y' = y^2$'의 y₀ > 0 인 경우와 같은 방정식이다. 출처 Problem 2.20(p.54)은 f 가 립시츠이고 f(0) = f(1) = 0 인 한 변수 자율 방정식에서 [0, 1] 에서 출발한 해가 그 구간을 벗어나지 못함을 보이라고 한다. (1)의 (ii)와 같은 발상이다. 출처 6.5절의 식 (6.28)(p.199)은 n = 1 에서 평형점 x₀ 가까이의 모든 x ≠ x₀ 에서 (f(x) − f(x₀))/(x − x₀) < 0 이면 asymptotically stable 이라 적고 'not hard to see'라 한다. 이 조건은 (5)의 부호 조건과 같다. 출처는 그 부등식이 ≤ 0 이면 stable 이라고도 적는데, 이 항목은 그 경우를 진술하지 않는다. 출처 식 (6.30)(p.199)은 ẋ = μx³ 의 원점이 μ < 0 이면 asymptotically stable 이라 적는다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations (pp.51–54), 1.6.1 소절 Exercises 1.6.3, 1.6.4 (p.55), 1.6.101, 1.6.102, 1.6.104 (p.56); 1.2절 Example 1.2.3 (p.30)"
    checked: original
    note: "출처 1.6절(pp.51–53)은 위상선(phase diagram)에 화살표를 그려 x′ = f(x) 의 해가 f 의 부호에 따라 critical point 로 다가가거나 멀어진다고 설명하고, 로지스틱 방정식 x′ = kx(M − x) 와 수확이 있는 방정식 x′ = kx(M − x) − h 의 해의 극한을 그림으로 읽는다. 출처는 이것을 명제로 진술하거나 증명하지 않는다. 출처의 각주(p.53)는 한쪽에서만 화살표가 들어오는 불안정한 점을 semistable 이라 부른다. 출처 Exercise 1.6.104(p.56)는 x′ = (x − α)(x − β) (α < β)의 critical point 를 분류하고 x(0) 에 따른 극한을 구하라고 한다. 예시 'y′ = y² − 1 의 해의 움직임'은 α = −1, β = 1 인 경우이다. 출처 Exercise 1.6.3(p.55)은 x′ = x² 의 critical point 를 분류하고 x(0) = −1 인 해의 극한을 구하라고 하며, 출처 Example 1.2.3(p.30)은 y′ = y², y(0) = 1 의 해가 x = 1 에서 폭발한다고 적는다. 반례 '왼쪽에서만 끌려오는 평형점 $y' = y^2$'은 같은 방정식을 다룬다. 출처 Exercise 1.6.4(p.55)는 x′ = sin x, x(0) = 1 인 해의 극한을 구하라고 한다. (2)가 그 극한을 1 보다 큰 근 가운데 가장 작은 것 π 로 준다. 출처 Exercise 1.6.102(p.56)는 critical point 가 없는 x′ = e^{−x} 의 해의 극한을 묻고 답을 ∞ 로 적는다. (3)의 (iii)에서 J 가 위로 유계가 아닌 경우이다. 출처 Exercise 1.6.101(p.56)은 x′ = (x − 1)(x − 2)x² 의 critical point 를 분류하고 x(0) = 0.5 인 해의 극한을 구하라고 한다. 확인 질문 '$y' = y(y - 1)(y - 3)$, $y(0) = 2$의 해는 어디로 가는가?'는 세 근의 다항식에서 두 근 사이에서 출발한 해의 극한을 묻는 같은 꼴의 물음이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Teschl (6.28) 원문 대조, 점근 안정·불안정 판정의 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
구간 $J$, 함수 $g : J \to \mathbb{R}$, 한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$($y_0 \in J$), 평형점과 그 안정·점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이다. 곧 $J$는 최댓값도 최솟값도 갖지 않는 구간이고, $g$는 연속함수이며 $a < b$이고 $[a, b] \subseteq J$인 모든 $a$, $b$에 대하여 $[a, b]$ 위에서 립시츠이고, $u_{y_0}$은 초깃값 문제 $y' = g(y)$, $y(0) = y_0$의 최대 해이다. 집적점, 한쪽 극한, $\infty$에서의 극한, 극한의 자리와 $\infty$·$-\infty$로의 발산은 [[cluster-point]], [[one-sided-limit|한쪽 극한]], [[limit-at-infinity|무한대에서의 극한]], [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이고, 순증가·순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.

$y_0 \in J$이면 $I^+_{y_0} = \{t \in I_{y_0} : 0 \le t\}$이라 하고, $u_{y_0}$을 $I^+_{y_0}$으로 제한한 실함수를 $u^+_{y_0}$으로 쓴다. $I_{y_0}$이 위로 유계이면 $\beta = \sup I_{y_0}$에 대한 기호 $\beta^-$를, 위로 유계가 아니면 기호 $\infty$를 $\omega_{y_0}$으로 쓴다. 아래 (3)에서 보이듯 $\omega_{y_0}$은 $I^+_{y_0}$의 극한의 자리이다.

1. (기본 사실)
   - (i) (두 해의 순서) $y_0$, $y_1 \in J$이고 $y_0 < y_1$이면, $I_{y_0} \cap I_{y_1}$은 $0$을 품는 구간이고 그 모든 원소 $t$에서 $u_{y_0}(t) < u_{y_1}(t)$이다.
   - (ii) (평형점을 넘지 않는다) $c \in J$이고 $g(c) = 0$이라 하자. $y_0 \in J$이고 $y_0 < c$이면 모든 $t \in I_{y_0}$에서 $u_{y_0}(t) < c$이고, $c < y_0$이면 모든 $t \in I_{y_0}$에서 $c < u_{y_0}(t)$이다.
   - (iii) (부호 뒤집기) $-J = \{-y : y \in J\}$와, $y \in -J$에서의 값이 $-g(-y)$인 함수 $h : -J \to \mathbb{R}$는 $J$, $g$에 대한 위의 가정을 만족한다. $y_0 \in J$이면 $y' = h(y)$, $y(0) = -y_0$의 최대 해는 $I_{y_0}$ 위에서 $t$에서의 값이 $-u_{y_0}(t)$인 함수이다. $c \in J$가 $y' = g(y)$의 평형점인 것은 정확히 $-c$가 $y' = h(y)$의 평형점일 때이고, 그때 $c$가 안정(점근 안정, 불안정)인 것은 정확히 $-c$가 그럴 때이다.
   - (iv) (콤팩트 구간을 벗어난다) $y_0 \in J$이고 $I_{y_0}$이 위로 유계라 하자. $a < b$이고 $[a, b] \subseteq J$이면, $0 \le t_1$인 $t_1 \in I_{y_0}$이 있어 $t_1 < t$인 $I_{y_0}$의 모든 원소 $t$에서 $u_{y_0}(t) \notin [a, b]$이다.
2. (위쪽에 근이 있을 때) $y_0 \in J$, $0 < g(y_0)$이고 $Z = \{z \in J : y_0 < z,\ g(z) = 0\}$이 공집합이 아니라 하자. $c = \inf Z$라 하면 다음이 성립한다.
   - (i) $c \in Z$이다. 곧 $c \in J$, $y_0 < c$, $g(c) = 0$이다. 또 $y_0 \le y < c$인 모든 $y$에서 $0 < g(y)$이다.
   - (ii) $I_{y_0}$은 위로 유계가 아니다. 곧 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 든다.
   - (iii) $0 \le t$인 모든 $t$에서 $y_0 \le u_{y_0}(t) < c$이고, $u^+_{y_0}$은 순증가이다.
   - (iv) $u^+_{y_0}$은 $\infty$에서 $c$로 수렴한다. 곧 $u_{y_0}(t)$는 $t$가 $\infty$로 갈 때 $c$로 수렴한다.
3. (위쪽에 근이 없을 때) $y_0 \in J$, $0 < g(y_0)$이고 $y_0 < z$인 모든 $z \in J$에서 $g(z) \ne 0$이라 하자.
   - (i) $y_0 \le y$인 모든 $y \in J$에서 $0 < g(y)$이다.
   - (ii) $I^+_{y_0}$의 모든 원소 $t$에서 $y_0 \le u_{y_0}(t)$이고, $u^+_{y_0}$은 순증가이다.
   - (iii) $\omega_{y_0}$은 $I^+_{y_0}$의 극한의 자리이다. $J$가 위로 유계이면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $\sup J$로 수렴하고, $J$가 위로 유계가 아니면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $\infty$로 발산한다.
4. (아래쪽) $y_0 \in J$이고 $g(y_0) < 0$이라 하자.
   - (i) $Z' = \{z \in J : z < y_0,\ g(z) = 0\}$이 공집합이 아니면, $c = \sup Z'$에 대하여 $c \in Z'$이고 $c < y < y_0$인 모든 $y$에서 $g(y) < 0$이며, $I_{y_0}$은 위로 유계가 아니고, $0 \le t$인 모든 $t$에서 $c < u_{y_0}(t) \le y_0$이며, $u^+_{y_0}$은 순감소이고 $\infty$에서 $c$로 수렴한다.
   - (ii) $Z'$이 공집합이면, $y \le y_0$인 모든 $y \in J$에서 $g(y) < 0$이고, $I^+_{y_0}$의 모든 원소 $t$에서 $u_{y_0}(t) \le y_0$이며, $u^+_{y_0}$은 순감소이다. $J$가 아래로 유계이면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $\inf J$로 수렴하고, $J$가 아래로 유계가 아니면 $\omega_{y_0}$에서 $-\infty$로 발산한다.
5. (부호로 하는 점근 안정 판정) $c \in J$, $g(c) = 0$이고, 양수 $r$가 있어 $(c - r, c + r) \subseteq J$이며 $c - r < y < c$인 모든 $y$에서 $0 < g(y)$이고 $c < y < c + r$인 모든 $y$에서 $g(y) < 0$이라 하자. 그러면 $c$는 $y' = g(y)$의 점근 안정인 평형점이다. 더 자세히, $|y_0 - c| < r$인 모든 $y_0$에서 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 들고, 그 모든 $t$에서 $|u_{y_0}(t) - c| \le |y_0 - c|$이며, $u_{y_0}(t)$는 $t$가 $\infty$로 갈 때 $c$로 수렴한다.
6. (부호로 하는 불안정 판정) $c \in J$이고 $g(c) = 0$이라 하자.
   - (i) 양수 $r$가 있어 $(c, c + r) \subseteq J$이고 $c < y < c + r$인 모든 $y$에서 $0 < g(y)$이면 $c$는 불안정이다.
   - (ii) 양수 $r$가 있어 $(c - r, c) \subseteq J$이고 $c - r < y < c$인 모든 $y$에서 $g(y) < 0$이면 $c$는 불안정이다.
:::

:::english
The interval $J$, the function $g : J \to \mathbb{R}$, the scalar autonomous equation $y' = g(y)$ and its maximal solutions $u_{y_0} : I_{y_0} \to \mathbb{R}$ ($y_0 \in J$), and equilibrium points with their stability, asymptotic stability and instability are those of item (4) of the entry on equilibrium points and asymptotic stability. That is, $J$ is an interval with neither a maximum nor a minimum, $g$ is a continuous function that is Lipschitz on $[a, b]$ for all $a$, $b$ with $a < b$ and $[a, b] \subseteq J$, and $u_{y_0}$ is the maximal solution of the initial value problem $y' = g(y)$, $y(0) = y_0$. Cluster points, one-sided limits, limits at $\infty$, places of limits and divergence to $\infty$ and $-\infty$ are those of the respective entries, and strictly increasing and strictly decreasing are those of the entry on derivatives and monotonicity.

For $y_0 \in J$ let $I^+_{y_0} = \{t \in I_{y_0} : 0 \le t\}$, and write $u^+_{y_0}$ for the restriction of $u_{y_0}$ to $I^+_{y_0}$. If $I_{y_0}$ is bounded above, let $\omega_{y_0}$ be the symbol $\beta^-$ for $\beta = \sup I_{y_0}$; otherwise let $\omega_{y_0}$ be the symbol $\infty$. As shown in (3) below, $\omega_{y_0}$ is a place of a limit of $I^+_{y_0}$.

1. (Basic facts)
   - (i) (Order of two solutions) If $y_0$, $y_1 \in J$ and $y_0 < y_1$, then $I_{y_0} \cap I_{y_1}$ is an interval containing $0$ and $u_{y_0}(t) < u_{y_1}(t)$ for all its elements $t$.
   - (ii) (No crossing of equilibria) Let $c \in J$ with $g(c) = 0$. If $y_0 \in J$ and $y_0 < c$, then $u_{y_0}(t) < c$ for all $t \in I_{y_0}$; if $c < y_0$, then $c < u_{y_0}(t)$ for all $t \in I_{y_0}$.
   - (iii) (Reversing signs) $-J = \{-y : y \in J\}$ and the function $h : -J \to \mathbb{R}$ whose value at $y \in -J$ is $-g(-y)$ satisfy the hypotheses above on $J$, $g$. If $y_0 \in J$, the maximal solution of $y' = h(y)$, $y(0) = -y_0$ is the function on $I_{y_0}$ whose value at $t$ is $-u_{y_0}(t)$. A point $c \in J$ is an equilibrium point of $y' = g(y)$ exactly when $-c$ is an equilibrium point of $y' = h(y)$, and then $c$ is stable (asymptotically stable, unstable) exactly when $-c$ is.
   - (iv) (Leaving compact intervals) Let $y_0 \in J$ and let $I_{y_0}$ be bounded above. If $a < b$ and $[a, b] \subseteq J$, then there is $t_1 \in I_{y_0}$ with $0 \le t_1$ such that $u_{y_0}(t) \notin [a, b]$ for every element $t$ of $I_{y_0}$ with $t_1 < t$.
2. (A zero above) Let $y_0 \in J$, $0 < g(y_0)$, and suppose $Z = \{z \in J : y_0 < z,\ g(z) = 0\}$ is nonempty. With $c = \inf Z$:
   - (i) $c \in Z$; that is, $c \in J$, $y_0 < c$ and $g(c) = 0$. Also $0 < g(y)$ for all $y$ with $y_0 \le y < c$.
   - (ii) $I_{y_0}$ is not bounded above; that is, every real number $t$ with $0 \le t$ lies in $I_{y_0}$.
   - (iii) $y_0 \le u_{y_0}(t) < c$ for every $t$ with $0 \le t$, and $u^+_{y_0}$ is strictly increasing.
   - (iv) $u^+_{y_0}$ converges to $c$ at $\infty$; that is, $u_{y_0}(t)$ converges to $c$ as $t$ goes to $\infty$.
3. (No zero above) Let $y_0 \in J$, $0 < g(y_0)$, and $g(z) \ne 0$ for every $z \in J$ with $y_0 < z$.
   - (i) $0 < g(y)$ for every $y \in J$ with $y_0 \le y$.
   - (ii) $y_0 \le u_{y_0}(t)$ for every element $t$ of $I^+_{y_0}$, and $u^+_{y_0}$ is strictly increasing.
   - (iii) $\omega_{y_0}$ is a place of a limit of $I^+_{y_0}$. If $J$ is bounded above, $u^+_{y_0}$ converges to $\sup J$ at $\omega_{y_0}$; if $J$ is not bounded above, $u^+_{y_0}$ diverges to $\infty$ at $\omega_{y_0}$.
4. (Below) Let $y_0 \in J$ and $g(y_0) < 0$.
   - (i) If $Z' = \{z \in J : z < y_0,\ g(z) = 0\}$ is nonempty, then for $c = \sup Z'$ we have $c \in Z'$, $g(y) < 0$ for all $y$ with $c < y < y_0$, $I_{y_0}$ is not bounded above, $c < u_{y_0}(t) \le y_0$ for every $t$ with $0 \le t$, and $u^+_{y_0}$ is strictly decreasing and converges to $c$ at $\infty$.
   - (ii) If $Z'$ is empty, then $g(y) < 0$ for every $y \in J$ with $y \le y_0$, $u_{y_0}(t) \le y_0$ for every element $t$ of $I^+_{y_0}$, and $u^+_{y_0}$ is strictly decreasing. If $J$ is bounded below, $u^+_{y_0}$ converges to $\inf J$ at $\omega_{y_0}$; if $J$ is not bounded below, it diverges to $-\infty$ at $\omega_{y_0}$.
5. (Sign test for asymptotic stability) Let $c \in J$ with $g(c) = 0$, and suppose there is a positive number $r$ with $(c - r, c + r) \subseteq J$, $0 < g(y)$ for all $y$ with $c - r < y < c$, and $g(y) < 0$ for all $y$ with $c < y < c + r$. Then $c$ is an asymptotically stable equilibrium point of $y' = g(y)$. More precisely, for every $y_0$ with $|y_0 - c| < r$, every real number $t$ with $0 \le t$ lies in $I_{y_0}$, $|u_{y_0}(t) - c| \le |y_0 - c|$ for all those $t$, and $u_{y_0}(t)$ converges to $c$ as $t$ goes to $\infty$.
6. (Sign tests for instability) Let $c \in J$ with $g(c) = 0$.
   - (i) If there is a positive number $r$ with $(c, c + r) \subseteq J$ and $0 < g(y)$ for all $y$ with $c < y < c + r$, then $c$ is unstable.
   - (ii) If there is a positive number $r$ with $(c - r, c) \subseteq J$ and $g(y) < 0$ for all $y$ with $c - r < y < c$, then $c$ is unstable.
:::

## 직관

한 변수 방정식 $y' = g(y)$에서는 $g$의 부호가 곧 해가 움직이는 방향입니다. $g(y_0) > 0$이면 해는 위로 올라가기 시작합니다. 올라가다가 $g$의 근 $c$에 닿을 수 있을까요? 닿는다면 그 시각에 해는 상수 해 $c$와 같은 값을 가지는데, 해는 하나뿐이므로 처음부터 상수였어야 합니다. 그래서 해는 근을 넘기는커녕 닿지도 못하고((1)의 (ii)), $y_0$과 첫 근 사이에서는 $g > 0$이므로 계속 올라갑니다. 올라가며 위로 막혀 있으니 어딘가로 수렴하고, 수렴하는 값 $L$에서 $g(L) > 0$이면 해는 거기서도 일정한 빠르기로 올라가 $L$을 넘었을 것이므로, $L$은 근입니다. 근 가운데 $y_0$보다 크고 가장 작은 것이 $c$이므로 $L = c$입니다.

위쪽에 근이 없으면 해를 막는 것이 없습니다. $g$가 정의된 구간 $J$가 위로 유계이면 해는 $J$의 위쪽 끝으로 가고, 아니면 한없이 커집니다. 이때는 최대 구간이 위로 유계일 수도 있으므로(해가 유한한 시각에 한없이 커지거나 $J$의 끝으로 다가갈 수 있으므로), 극한을 $\infty$ 대신 최대 구간의 위쪽 끝 $\omega_{y_0}$에서 진술합니다.

이 그림에서 안정성 판정이 바로 나옵니다. 평형점 $c$의 왼쪽에서 $g > 0$이면 왼쪽에서 출발한 해는 오른쪽으로, 곧 $c$ 쪽으로 움직이고, 오른쪽에서 $g < 0$이면 오른쪽에서 출발한 해는 $c$ 쪽으로 움직입니다. 두 쪽 모두 $c$로 끌려오면 점근 안정입니다((5)). $c$의 한쪽에 붙은 구간 전체에서 해가 $c$에서 멀어지는 쪽으로 움직이면, 그 구간에서 아무리 가까이 출발한 해도 $c$를 떠나므로 불안정입니다((6)). 근이 $c$의 양쪽에서 $c$로 끝없이 몰려들면 $c$에 붙은 어느 구간에서도 $g$의 부호가 하나로 정해지지 않으므로, (5)도 (6)도 쓸 수 없습니다. 아래 반례 '왼쪽에서만 끌려오는 평형점 $y' = y^2$'은 한쪽만 끌려오는 평형점이 불안정이라는 것을 보여 줍니다.

증명에서 "$y_0$보다 큰 첫 근"은 근 전체의 하한으로 정합니다. 근의 집합 하나의 하한이므로 근을 하나씩 고르는 일이 없고, 그 하한이 근이라는 것은 $g$의 연속과 사잇값 정리로 보입니다.

## 증명

:::idea
해가 평형점을 지나지 못한다는 것은 유일성에서 나오고, 해가 움직이는 방향은 $g$의 부호가 정한다. 해가 올라가며 위로 막혀 있으면 상한 $L$로 수렴하고, $g(L) > 0$이면 해가 $L$ 근처에서 $g(L)/2$보다 빠르게 올라가 $L$을 넘으므로 $g(L) \le 0$이다. 막혀 있지 않은데 최대 구간이 위로 유계이면 해는 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]에 의해 $J$의 모든 닫힌구간을 결국 벗어난다. 아래쪽은 $g$를 $-g(-y)$로 바꿔 위쪽으로 옮긴다.
:::

:::hint
$y_0 \le u(t)$를 보이려면, $u(t_1) < y_0$인 시각 $t_1 > 0$이 있다고 하고 $\{s \in [0, t_1] : y_0 \le u(s)\}$의 상한 $\tau$를 보세요. $u(\tau) \ge y_0$이면 $u'(\tau) = g(u(\tau)) > 0$이고 $u'$은 연속이므로 $\tau$ 바로 뒤에서도 $u \ge y_0$입니다.
:::

:::hint
$L = \sup u(I^+)$에서 $g(L) > 0$이라 하면, $u(t_1) > L - \delta$인 $t_1$ 뒤로는 $u' > g(L)/2$이므로 평균값 정리로 $t_2 = t_1 + 2\delta/g(L)$에서 $u(t_2) > L$입니다.
:::

:::proof
아래에서 "평형점 (4)"처럼 쓴 것은 [[equilibrium-and-stability|평형점과 점근 안정]]의 번호, "탈출 (1)"은 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 번호, "단조 극한 (3)"은 [[limits-of-monotone-functions|단조함수의 극한]]의 번호이다. 평형점 (4)의 (ii)에 의해 $u_{y_0}$은 미분가능하고 값이 $J$에 있으며 $u_{y_0}' = g \circ u_{y_0}$이고 $u_{y_0}(0) = y_0$이다. [[differentiable-implies-continuous|미분가능하면 연속]]과 [[composition-of-continuous-functions|연속함수의 합성]]에 의해 $u_{y_0}$과 $u_{y_0}' = g \circ u_{y_0}$은 연속이다. 평형점 (4)의 (i)과 (1)에 의해 $F_{f_g}$는 연속이고 상태 변수에 대하여 국소 립시츠이며, $I_{y_0} = I_{y_0e_1}$은 최댓값도 최솟값도 갖지 않고 $0$을 품는다. 같은 $y_0$을 쓰는 동안 $u = u_{y_0}$, $I = I_{y_0}$, $I^+ = I^+_{y_0}$, $u^+ = u^+_{y_0}$으로 줄여 쓴다. $I$에 최댓값이 없으므로 $0 < t$인 $t \in I$가 있고, [[interval|구간]]의 (4)에 의해 $0 \le s < t$인 $s$, $t \in I$이면 $[s, t] \subseteq I$이다. 따라서 $I^+$는 구간이다.

**(1)의 (i)** $I_{y_0}$과 $I_{y_1}$은 최댓값도 최솟값도 없고 $0$을 품으므로 $a_0 < 0 < b_0$인 $a_0$, $b_0 \in I_{y_0}$과 $a_1 < 0 < b_1$인 $a_1$, $b_1 \in I_{y_1}$이 있다. $\max\{a_0, a_1\}$과 $\min\{b_0, b_1\}$은 서로 다르고 둘 다 $I_{y_0} \cap I_{y_1}$에 들며, 두 구간 모두에서 사이의 수가 그 구간에 드므로 $I_{y_0} \cap I_{y_1}$은 $0$을 품는 구간이다. 평형점 (4)의 (ii)에 의해 $\varphi_{y_0e_1}(t) = u_{y_0}(t)e_1$이고 $\varphi_{y_1e_1}(t) = u_{y_1}(t)e_1$이며 두 곡선은 $0$에서 값이 다르다. [[uniqueness-on-an-interval|구간 위의 유일성]]의 (3)에 의해 $I_{y_0} \cap I_{y_1}$의 모든 $t$에서 $u_{y_0}(t) \ne u_{y_1}(t)$이다. $w = u_{y_1} - u_{y_0}$은 $I_{y_0} \cap I_{y_1}$ 위에서 연속이고 $w(0) > 0$이며 $0$이 되지 않는다. 어떤 $t$에서 $w(t) < 0$이면 $0$과 $t$ 사이의 닫힌구간은 $I_{y_0} \cap I_{y_1}$에 들고, [[intermediate-value-theorem|사잇값 정리]]의 (1), (3)에 의해 그 사이에서 $w = 0$인 점이 있어 어긋난다. 따라서 모든 $t$에서 $w(t) > 0$이다.

**(1)의 (ii)** 평형점 (4)의 (iii)에 의해 $I_c = \mathbb{R}$이고 $u_c$는 값이 $c$인 상수이다. $y_0 < c$이면 (i)을 $y_1 = c$에 쓰면 $I_{y_0} \cap \mathbb{R} = I_{y_0}$의 모든 $t$에서 $u_{y_0}(t) < c$이다. $c < y_0$이면 (i)을 $c$와 $y_0$에 쓴다.

**(1)의 (iii)** $-J$의 서로 다른 두 원소의 부호를 바꾸면 $J$의 서로 다른 두 원소이고, $-y < z < -y'$이면 $y' < -z < y$이므로 $-J$는 구간이다. $-J$가 최댓값 $m$을 가지면 $-m$은 $J$의 최솟값이고, $-J$가 최솟값 $m$을 가지면 $-m$은 $J$의 최댓값이므로, $-J$는 최댓값도 최솟값도 갖지 않는다. $h$는 $y$를 $-y$로 보내는 함수, $g$, $-1$배의 합성이므로 연속이다(연속함수의 합성, [[continuity-of-sum-and-product|연속함수의 합과 곱]]). $a < b$이고 $[a, b] \subseteq -J$이면 $[-b, -a] \subseteq J$이고, 그 위의 $g$의 립시츠 상수 $L$로 $|h(y) - h(z)| = |g(-y) - g(-z)| \le L|y - z|$이다. $v(t) = -u(t)$라 하면 $v$는 $I$ 위에서 미분가능하고([[derivative-rules|미분법칙]]) $v'(t) = -g(u(t)) = -g(-v(t)) = h(v(t))$, $v(t) \in -J$, $v(0) = -y_0$이므로 $y' = h(y)$, $y(0) = -y_0$의 해이다. 그 최대 해를 $\tilde v : \tilde I \to \mathbb{R}$라 하면 [[maximal-solution|최대 해]]의 (5)에 의해 $I \subseteq \tilde I$이다. 같은 계산으로 $-\tilde v$는 $y' = g(y)$, $y(0) = y_0$의 해이므로 $\tilde I \subseteq I$이다. 따라서 $\tilde I = I$이고 $\tilde v = v$이다. $h(-c) = -g(c)$이므로 평형점은 서로 맞는다. $|(-y_0) - (-c)| = |y_0 - c|$이고 $|v(t) - (-c)| = |u(t) - c|$이므로, 평형점 (4)의 (iv)의 두 문장에 넣으면 $c$와 $-c$의 안정, 점근 안정은 같은 말이 되고, 불안정은 안정이 아닌 것이므로 그것도 같다.

**(1)의 (iv)** $\beta = \sup I$라 하면 $0 < t$인 $t \in I$가 있으므로 $0 < \beta$이다. $m = (a + b)/2$, $\rho = (b - a)/2$라 하자. [[rn-identifications-and-concatenation|ℝⁿ 의 동일시와 이어 붙이기]]의 (2)에 의해 $\mathbb{R}^1$의 닫힌 공 $C(me_1, \rho)$는 $|y - m| \le \rho$인 $ye_1$ 전체, 곧 $\{ye_1 : y \in [a, b]\}$이고 $U_J$에 든다. [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (5)를 $t_0 = \beta/2$, $a = \beta/2$, $x_0 = me_1$, $b = \rho$로 쓰면 $R = [0, \beta] \times C(me_1, \rho)$는 $\mathbb{R} \times U_J$의 콤팩트 부분집합이다. 탈출 (1)에 의해 $t_1' \in I$가 있어 $t_1' < t$인 $t \in I$에서 $(t, u(t)e_1) \notin R$이다. $t_1 = \max\{t_1', 0\}$은 $I$의 원소이다. $t \in I$이고 $t_1 < t$이면 $0 \le t \le \beta$이므로 $u(t)e_1 \notin C(me_1, \rho)$, 곧 $u(t) \notin [a, b]$이다.

두 보조 사실을 먼저 보인다.

**보조 사실 A.** $y_0 \in J$이고, $t \in I^+$이며 $y_0 \le u(t)$일 때마다 $0 < g(u(t))$라 하자. 그러면 $I^+$의 모든 $t$에서 $y_0 \le u(t)$이고 $u^+$는 순증가이다.

$t_1 \in I^+$에서 $u(t_1) < y_0$이라 하자. $u(0) = y_0$이므로 $0 < t_1$이다. $A = \{s \in [0, t_1] : y_0 \le u(s)\}$는 $0$을 품고 $t_1$이 상계이므로 상한 $\tau \in [0, t_1]$이 있다([[least-upper-bound-property|최소상계 성질]]). $u(\tau) < y_0$이라 하면 $\tau \ne 0$이고, $u$의 연속에 의해 양수 $\delta$가 있어 $s \in [0, t_1]$, $|s - \tau| < \delta$이면 $u(s) < y_0$이다. $A$의 원소 $s$는 $s \le \tau$이고 $|s - \tau| < \delta$일 수 없으므로 $s \le \tau - \delta$이다. 그러면 $\tau - \delta/2$가 $A$의 상계가 되어 $\tau$가 상한이라는 것과 어긋난다. 따라서 $y_0 \le u(\tau)$이고 $\tau \ne t_1$, 곧 $\tau < t_1$이다. 가정에서 $u'(\tau) = g(u(\tau)) > 0$이고 $u'$은 연속이므로 양수 $\delta'$이 있어 $\tau + \delta' \le t_1$이고 $[\tau, \tau + \delta']$에서 $u' > 0$이다. [[mean-value-theorem|평균값 정리]]에 의해 $u(\tau + \delta') - u(\tau) = u'(\xi)\delta' > 0$인 $\xi \in (\tau, \tau + \delta')$가 있으므로 $y_0 \le u(\tau) < u(\tau + \delta')$, 곧 $\tau + \delta' \in A$이어서 어긋난다. 따라서 $I^+$에서 $y_0 \le u$이고, 가정에서 $I^+$의 모든 $t$에서 $u'(t) = g(u(t)) > 0$이다. $0 \le s < t$인 $s$, $t \in I$에서 평균값 정리에 의해 $u(t) - u(s) = u'(\xi)(t - s) > 0$이므로 $u^+$는 순증가이다.

**보조 사실 B.** 보조 사실 A의 결론이 성립하고, $b \in J$가 있어 $I^+$의 모든 $t$에서 $u(t) \le b$라 하자. 그러면 $I$는 위로 유계가 아니고, $L = \sup u(I^+)$에 대하여 $y_0 < L \le b$, $L \in J$, $g(L) \le 0$이며, $u^+$는 $\infty$에서 $L$로 수렴한다.

$0 < t$인 $t \in I$에서 $y_0 = u(0) < u(t) \le b$이므로 $y_0 < b$이고 $[y_0, b] \subseteq J$이다. $I$가 위로 유계이면 (1)의 (iv)에 의해 $0 \le t_1$인 $t_1 \in I$가 있어 $t_1 < t$인 $t \in I$에서 $u(t) \notin [y_0, b]$이다. $I$에는 최댓값이 없으므로 $t_1 < t$인 $t \in I$가 있고, 그 $t$에서 $y_0 \le u(t) \le b$이므로 어긋난다. 따라서 $I$는 위로 유계가 아니다. $u(I^+)$는 $b$를 상계로 가지므로 상한 $L$이 있고 $y_0 < u(t) \le L \le b$이므로 $L \in J$이다. 단조 극한 (3)의 (i)에 의해 $u^+$는 $\infty$에서 $L$로 수렴한다. $0 < g(L)$이라 하자. $g$가 $L$에서 연속이므로 양수 $\delta$가 있어 $y \in J$, $|y - L| < \delta$이면 $g(L)/2 < g(y)$이다. $L$이 상한이므로 $L - \delta < u(t_1)$인 $t_1 \in I^+$가 있고, $t_1 \le t$인 모든 $t \in I$에서 $L - \delta < u(t_1) \le u(t) \le L$이므로 $u'(t) = g(u(t)) > g(L)/2$이다. $t_2 = t_1 + 2\delta/g(L)$이라 하면 평균값 정리에 의해
$$
\begin{aligned}
u(t_2) &> u(t_1) + \frac{g(L)}{2}(t_2 - t_1) \\
&= u(t_1) + \delta > L
\end{aligned}
$$
이어서 $L$이 상한이라는 것과 어긋난다. 따라서 $g(L) \le 0$이다.

**(2)** (i) $Z$는 $y_0$을 하계로 가지므로 하한 $c$가 있고([[infimum-exists|하한의 존재]]) $y_0 \le c$이다. $z \in Z$를 하나 보면 $y_0 \le c \le z$이므로 $c \in J$이다. $g(c) < 0$이면 $c \ne y_0$, 곧 $y_0 < c$이고, 사잇값 정리에 의해 $y_0 < z' < c$이고 $g(z') = 0$인 $z'$이 있어 $z' \in Z$, $z' < c$이므로 어긋난다. $0 < g(c)$이면 양수 $\delta$가 있어 $y \in J$, $|y - c| < \delta$이면 $0 < g(y)$이고, 하한의 성질로 $c \le z < c + \delta$인 $z \in Z$가 있어 $g(z) = 0$과 어긋난다. 따라서 $g(c) = 0$이고, $g(y_0) > 0$이므로 $c \ne y_0$, $y_0 < c$, $c \in Z$이다. $y_0 < y < c$에서 $g(y) \le 0$이면, $g(y) = 0$이면 $y \in Z$이고 $g(y) < 0$이면 사잇값 정리로 $y_0$과 $y$ 사이에 $Z$의 원소가 있어, 어느 쪽이든 $c$가 하한이라는 것과 어긋난다.

(ii)–(iv) (1)의 (ii)에 의해 $I$의 모든 $t$에서 $u(t) < c$이다. 따라서 $t \in I^+$이고 $y_0 \le u(t)$이면 $y_0 \le u(t) < c$이므로 (i)에 의해 $0 < g(u(t))$이다. 보조 사실 A에 의해 $I^+$에서 $y_0 \le u < c$이고 $u^+$는 순증가이다. 보조 사실 B를 $b = c$에 쓰면 $I$는 위로 유계가 아니고, [[maximal-solution|최대 해]]의 (3)의 (i)에 의해 $0 \le t$인 모든 $t$가 $I$에 들며, $L = \sup u(I^+)$은 $y_0 < L \le c$, $g(L) \le 0$을 만족하고 $u^+$는 $\infty$에서 $L$로 수렴한다. $L < c$이면 (i)에 의해 $0 < g(L)$이므로 $L = c$이다.

**(3)** (i) $y_0 < y$인 $y \in J$에서 $g(y) \le 0$이라 하자. 가정에서 $g(y) \ne 0$이므로 $g(y) < 0$이고, 사잇값 정리에 의해 $y_0 < z < y$이고 $g(z) = 0$인 $z \in J$가 있어 가정과 어긋난다. $y = y_0$에서는 $0 < g(y_0)$이다.

(ii) $t \in I^+$이고 $y_0 \le u(t)$이면 (i)에 의해 $0 < g(u(t))$이므로 보조 사실 A가 결론을 준다.

(iii) $I$가 위로 유계가 아니면 $I^+$도 위로 유계가 아니므로 $\infty$는 $I^+$의 자리이다. $I$가 위로 유계이고 $\beta = \sup I$이면 최대 해 (3)의 (i)에 의해 $\beta \notin I$이고 $0 \le t < \beta$인 모든 $t$가 $I$에 들므로 $I^+ = \{t : 0 \le t < \beta\}$이고 $I^+_{<\beta} = I^+$이다. 양수 $\delta$에 대하여 $t = \max\{0, \beta - \delta/2\}$는 $I^+$의 원소이고 $0 < \beta - t < \delta$이므로 $\beta$는 $I^+_{<\beta}$의 집적점이고 $\beta^-$는 $I^+$의 자리이다. 이제 $u^+$는 순증가이므로 단조증가이고, $\omega = \omega_{y_0}$이 $\beta^-$이면 단조 극한 (1)의 (i)을, $\infty$이면 단조 극한 (3)의 (i)을 $E = u(I^+)$에 쓴다. 두 경우 모두 $E$가 위로 유계이면 $u^+$는 $\omega$에서 $\sup E$로 수렴하고, 아니면 $\omega$에서 $\infty$로 발산한다.

$J$가 위로 유계라 하자. $E \subseteq J$이므로 $E$는 위로 유계이고 $L = \sup E \le \sup J$이다. $L < \sup J$이면 $L < z$인 $z \in J$가 있고 $y_0 \le L$이므로 $L \in J$이다. 그러면 보조 사실 B를 $b = L$에 쓸 수 있어 $g(L) \le 0$인데, $y_0 \le L$이므로 (i)에 의해 $0 < g(L)$이어서 어긋난다. 따라서 $\sup E = \sup J$이다.

$J$가 위로 유계가 아니라 하자. $E$에 상계 $M$이 있으면 $\max\{M, y_0\} \le b$인 $b \in J$가 있고, 보조 사실 B에 의해 $L = \sup E$는 $y_0 < L$, $g(L) \le 0$을 만족해 (i)과 어긋난다. 따라서 $E$는 위로 유계가 아니고 $u^+$는 $\omega$에서 $\infty$로 발산한다.

**(4)** (1)의 (iii)의 $h$와 $v = -u$를 쓴다. $h(-y_0) = -g(y_0) > 0$이고, $v$는 $y' = h(y)$, $y(0) = -y_0$의 최대 해로서 정의역이 $I$이다. $Z_h = \{z \in -J : -y_0 < z,\ h(z) = 0\}$이라 하면 $z \in Z_h$인 것은 정확히 $-z \in Z'$일 때이므로 $Z_h = -Z'$이다.

(i) $Z' \ne \emptyset$이면 $Z_h \ne \emptyset$이고 [[infimum-exists|하한의 존재]]의 (4)에 의해 $\inf Z_h = -\sup Z' = -c$이다. (2)를 $h$, $-y_0$에 쓰면 $-c \in Z_h$, 곧 $c \in Z'$이고, $-y_0 \le y < -c$에서 $0 < h(y)$, 곧 $c < y \le y_0$에서 $g(y) < 0$이며, $I$는 위로 유계가 아니고, $0 \le t$에서 $-y_0 \le v(t) < -c$, 곧 $c < u(t) \le y_0$이다. $v^+$가 순증가이므로 $u^+ = -v^+$는 순감소이고, $|u(t) - c| = |v(t) - (-c)|$이므로 $v^+$가 $\infty$에서 $-c$로 수렴하는 것과 $u^+$가 $\infty$에서 $c$로 수렴하는 것은 같은 말이다.

(ii) $Z' = \emptyset$이면 $Z_h = \emptyset$이고 (3)을 $h$, $-y_0$에 쓴다. $-y_0 \le y$인 $y \in -J$에서 $0 < h(y)$, 곧 $y \le y_0$인 $y \in J$에서 $g(y) < 0$이다. $I^+$에서 $-y_0 \le v$, 곧 $u \le y_0$이고 $u^+$는 순감소이다. $-J$가 위로 유계인 것은 정확히 $J$가 아래로 유계일 때이고 그때 $\sup(-J) = -\inf J$이다(하한의 존재의 (4)). $|u(t) - \inf J| = |v(t) - \sup(-J)|$이고 $M < v(t)$인 것은 정확히 $u(t) < -M$일 때이므로, (3)의 (iii)의 결론을 $u^+$에 대한 말로 바꾸면 (ii)의 마지막 문장이 된다. $\omega_{y_0}$은 $I$로만 정해지므로 $v$와 $u$에 같다.

**(5)** $y_0 \in J$이고 $|y_0 - c| < r$이라 하자. $y_0 = c$이면 평형점 (4)의 (iii)에 의해 $u$는 값이 $c$인 상수이고 $I = \mathbb{R}$이다. $c - r < y_0 < c$이면 $0 < g(y_0)$이고 $c$는 $Z = \{z \in J : y_0 < z,\ g(z) = 0\}$의 원소이다. (2)의 (i)에 의해 $c' = \inf Z$는 $Z$의 원소이고 $y_0 < c' \le c$이다. $c' < c$이면 $c - r < c' < c$이므로 $0 < g(c')$이어서 $g(c') = 0$과 어긋난다. 따라서 $c' = c$이고, (2)에 의해 $0 \le t$인 모든 $t$가 $I$에 들고 $y_0 \le u(t) < c$, 곧 $|u(t) - c| \le c - y_0 = |y_0 - c|$이며 $u(t)$는 $c$로 수렴한다. $c < y_0 < c + r$이면 같은 논법으로 (4)의 (i)을 쓴다. $Z'$의 상한은 $c$이고, $0 \le t$에서 $c < u(t) \le y_0$이며 $u(t)$는 $c$로 수렴한다. 이제 양수 $\varepsilon$에 대하여 $\delta = \min\{\varepsilon, r\}$이라 하면 $|y_0 - c| < \delta$인 모든 $y_0 \in J$에서 $0 \le t$이면 $|u_{y_0}(t) - c| \le |y_0 - c| < \varepsilon$이므로, 평형점 (4)의 (iv)에 의해 $c$는 안정이다. $\eta = r$로 두면 수렴도 위에서 보였으므로 $c$는 점근 안정이다.

**(6)** (i) $c$가 안정이라 하자. 평형점 (4)의 (iv)를 $\varepsilon = r/2$에 쓴 $\delta$를 잡고 $y_0 = c + \min\{\delta, r\}/2$라 하자. $c < y_0 < c + r$이므로 $y_0 \in J$, $0 < g(y_0)$이고, $|y_0 - c| < \delta$이므로 $0 \le t$인 모든 $t$가 $I$에 들고 그 $t$에서 $|u(t) - c| < r/2$이다. 따라서 $I$는 위로 유계가 아니고 $\omega_{y_0} = \infty$이다. $Z = \{z \in J : y_0 < z,\ g(z) = 0\}$이 공집합이 아니면, (2)에 의해 $c_1 = \inf Z$는 근이고 $u^+$는 $\infty$에서 $c_1$로 수렴한다. $c < y_0 < c_1$이고 $(c, c + r)$에서 $0 < g$이므로 $c + r \le c_1$이다. 수렴의 정의를 $r/2$에 쓰면 충분히 큰 $t$에서 $c_1 - r/2 < u(t)$이고, 그런 $t$에서 $c + r/2 < u(t)$이어서 $|u(t) - c| < r/2$와 어긋난다. $Z$가 공집합이면 (3)의 (iii)을 쓴다. $J$가 위로 유계이면 $(c, c + r) \subseteq J$이므로 $c + r \le \sup J$이고, $u^+$가 $\infty$에서 $\sup J$로 수렴하므로 충분히 큰 $t$에서 $c + r/2 \le \sup J - r/2 < u(t)$이어서 어긋난다. $J$가 위로 유계가 아니면 $u^+$가 $\infty$에서 $\infty$로 발산하므로 충분히 큰 $t$에서 $c + r/2 < u(t)$이어서 어긋난다. 따라서 $c$는 안정이 아니다.

(ii) (1)의 (iii)의 $h$에 대하여 $-c$는 $y' = h(y)$의 평형점이고, $(-c, -c + r) \subseteq -J$이며, $-c < y < -c + r$이면 $c - r < -y < c$이므로 $0 < -g(-y) = h(y)$이다. (i)에 의해 $-c$는 $y' = h(y)$의 불안정한 평형점이고, (1)의 (iii)에 의해 $c$도 불안정이다.
:::

## 예시와 반례

:::example[y′ = y² − 1 의 해의 움직임]
$J = \mathbb{R}$, $g(y) = y^2 - 1 = (y - 1)(y + 1)$이라 합시다. $g$는 연속미분가능하므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 (v)에 의해 이 정리의 가정을 만족하고, 평형점은 $-1$과 $1$입니다. 부호는 $y < -1$에서 양수, $-1 < y < 1$에서 음수, $1 < y$에서 양수입니다.

- $r = 2$로 두면 $(-3, -1)$에서 $0 < g$, $(-1, 1)$에서 $g < 0$이므로 (5)에 의해 $-1$은 점근 안정입니다.
- $(1, 2)$에서 $0 < g$이므로 (6)의 (i)에 의해 $1$은 불안정입니다. $(0, 1)$에서 $g < 0$이므로 (6)의 (ii)로도 같은 결론이 나옵니다.
- $y_0 = 0$이면 $g(0) = -1 < 0$이고 $Z' = \{z < 0 : z^2 = 1\} = \{-1\}$이므로, (4)의 (i)에 의해 최대 구간은 위로 유계가 아니고, $0 \le t$에서 $-1 < u_0(t) \le 0$이며, $u_0$은 순감소하며 $-1$로 수렴합니다. 실제로 $u_0(t) = (1 - \exp(2t))/(1 + \exp(2t))$이고, 직접 미분하면 $u_0'(t) = -4\exp(2t)/(1 + \exp(2t))^2 = u_0(t)^2 - 1$입니다.
- $y_0 = 2$이면 $g(2) = 3 > 0$이고 $2$보다 큰 근이 없으며 $J = \mathbb{R}$은 위로 유계가 아니므로, (3)의 (iii)에 의해 $u_2^+$는 $\omega_2$에서 $\infty$로 발산합니다.
:::

:::counterexample[왼쪽에서만 끌려오는 평형점 $y' = y^2$]
$J = \mathbb{R}$, $g(y) = y^2$이라 합시다. 평형점은 $0$ 하나입니다. $y_0 < 0$이면 $g(y_0) > 0$이고 $y_0$보다 큰 근은 $0$뿐이므로, (2)에 의해 해는 모든 $t \ge 0$에서 있고 순증가하며 $0$으로 수렴합니다. 그러나 $0 < y$이면 $0 < g(y)$이므로 (6)의 (i)($r$은 아무 양수)에 의해 $0$은 불안정입니다. $y_0 > 0$이면 위쪽에 근이 없고 $J$는 위로 유계가 아니므로 (3)의 (iii)에 의해 해는 $\omega_{y_0}$에서 $\infty$로 발산합니다. 실제로 $y_0 = 1$이면 $\{t \in \mathbb{R} : t < 1\}$ 위의 $u_1(t) = (1 - t)^{-1}$은 $u_1'(t) = (1 - t)^{-2} = u_1(t)^2$, $u_1(0) = 1$을 만족합니다. $1$을 품는 구간 위의 해가 있다면 [[uniqueness-on-an-interval|구간 위의 유일성]]에 의해 $1$의 왼쪽에서 $u_1$과 같아야 하는데, $u_1$은 $1$ 가까이에서 얼마든지 크므로 그 해는 $1$에서 연속일 수 없습니다. 따라서 최대 구간은 $\{t \in \mathbb{R} : t < 1\}$이고 $\omega_1 = 1^-$입니다. 한쪽에서 끌려오는 것만으로는 점근 안정이 아니고, (5)는 양쪽의 부호 조건을 모두 요구합니다.
:::

## 확인 질문

:::check[$y' = y(y - 1)(y - 3)$, $y(0) = 2$의 해는 어디로 가는가?]
$g(y) = y(y - 1)(y - 3)$이면 $g(2) = 2 \cdot 1 \cdot (-1) = -2 < 0$이고, $2$보다 작은 근은 $0$, $1$이므로 $Z' = \{0, 1\}$, $\sup Z' = 1$입니다. (4)의 (i)에 의해 해는 모든 $t \ge 0$에서 있고, $1 < u_2(t) \le 2$이며, 순감소하며 $t$가 $\infty$로 갈 때 $1$로 수렴합니다. $(0, 1)$에서 $0 < g$이고 $(1, 2)$에서 $g < 0$이므로 (5)에 의해 $1$은 점근 안정인 평형점이기도 합니다.
:::

:::check[$J = (-1, 1)$, $g(y) = 1$일 때 $y(0) = 0$의 최대 해와 (3)의 (iii)의 극한은 무엇인가?]
$u(t) = t$는 $y' = 1$, $y(0) = 0$을 만족하고 $-1 < t < 1$에서 값이 $J$에 있습니다. 같은 초깃값 문제의 해는 모두 $t$에서의 값이 $t$이고 값이 $J$에 있어야 하므로, 최대 구간은 $(-1, 1)$이고 $\omega_0 = 1^-$입니다. 위쪽에 근이 없고 $J$는 위로 유계이므로 (3)의 (iii)에 의해 $u_0^+$는 $1^-$에서 $\sup J = 1$로 수렴합니다. 해가 유계인 채로 유한한 시각에 멈추는 것은, $g$가 정의된 구간 $J$가 거기서 끝나기 때문입니다.
:::
