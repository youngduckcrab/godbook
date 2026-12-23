---
title: 라살의 불변 원리
title_en: LaSalle's Invariance Principle
aliases: [라살 원리, 크라솝스키–라살 원리, 바르바신–크라솝스키 정리, LaSalle invariance principle, Krasovskii–LaSalle principle, invariance principle]
kind: theorem
field: ordinary-differential-equations
msc: ["34D20", "34D05", "37B25"]
level: undergrad
proof: full
summary: "콤팩트 집합에 머무는 해를 따라 함수가 커지지 않으면, 해의 ω-극한집합은 해를 따른 도함수가 0 인 곳에 든 불변집합이다. 강한 랴푸노프 함수가 없어도 점근 안정을 얻고, 모든 해가 평형점으로 수렴할 조건을 얻는다."
requires: [set, subset, set-operations, function, power-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, derivative-and-monotonicity, limit-at-infinity, limits-of-monotone-functions, family-of-sets, norm-in-inner-product-space, open-set-in-metric-space, open-ball, closed-set, continuous-map, compact-space, heine-borel-in-rn, distance-to-a-set, continuously-differentiable-map, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, limit-cycle-example, derivative-along-solutions, lyapunov-stability-theorem]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, 식 (6.38) (p.201), Theorem 6.14 (Krasovskii–LaSalle principle), Theorem 6.15 와 식 (6.39), 식 (6.41) 뒤 문단 (p.202), Problem 6.20 (p.203); 6.7절 Newton's equation in one dimension, Problem 6.26 (p.207); 7.2절 Examples from electrical engineering, Theorem 7.5 (p.216)"
    checked: original
    note: "출처 Theorem 6.14 는 x₀ 의 근방 U(x₀) 위의 연속인 Liapunov function 이 U(x₀)∖{x₀} 에 통째로 든 어느 궤도 위에서도 상수가 아니면 x₀ 이 점근 안정이고, U(x₀) 에 통째로 든 모든 궤도가 x₀ 으로 수렴한다는 것이다. (4)는 이것을 연속미분가능한 함수에 대하여, 해를 따른 도함수가 0 인 점의 집합에 든 불변집합으로 진술한다. 출처 Theorem 6.15 는 앞쪽 궤도가 U 에 들고 L 이 해를 따라 커지지 않으면 L 이 ω₊(x) ∩ U 에서 상수라는 것이고((1)의 (ii)), 그 증명은 Problem 6.20 으로 남긴다. 출처는 이어서 ω-극한집합이 리 도함수가 0 인 집합에 포함된다고 적는다((1)의 (iii)). 출처의 증명은 극한점으로 가는 시각의 수열을 잡아 L 의 값을 비교하고, 이 항목은 ω-극한집합 항목의 진술을 인용한다. 출처 Theorem 7.5 는 모든 x 에서 xf(x) ≥ 0 이고 어떤 ε 에 대하여 0 < |x| < ε 에서 xf(x) > 0 이면 ẋ = y − f(x), ẏ = −x 의 모든 해가 원점으로 수렴한다는 것을 같은 원리로 증명한다. 예 '한 직선 위에서만 줄지 않는 함수'는 이 방정식의 둘째 식을 −x³ 으로 바꾼 꼴이고 논법이 같다. Problem 6.26 은 마찰이 있는 진자의 에너지를 Liapunov function 으로 써서 점근 안정을 보이라고 한다(직관의 진동자와 같은 발상이다)."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이며, $f : U \to \mathbb{R}^n$은 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^n$과 평형점, 점근 안정, "$\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다"는 말은 그 항목의 것이다. 앞쪽 불변과 불변집합은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 랴푸노프 함수는 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 것이다. 콤팩트 부분집합은 [[compact-space]], 닫힌 공 $C(p, r)$는 [[open-ball]], $A \ne \emptyset$일 때 $\operatorname{dist}(z, A)$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. 아래에서 $O$는 $\mathbb{R}^n$의 열린집합이고 $O \subseteq U$이며, $V : O \to \mathbb{R}$는 [[continuously-differentiable-map|연속미분가능]]하다.

(1), (2)에서 $K$는 $O$에 포함된 콤팩트 집합이고 모든 $y \in K$에서 $V_f(y) \le 0$이라 하며
$$
Z = \{y \in K : V_f(y) = 0\}
$$
으로 둔다. 또 $x \in U$, $t_1 \in I_x$, $0 \le t_1$이고, $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. $K$가 앞쪽 불변이고 $x \in K$이면 $t_1 = 0$으로 이 가정이 성립한다.

1. (불변 원리)
   - (i) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, $\omega_f(x)$는 $K$에 포함된 공집합이 아닌 콤팩트 불변집합이다.
   - (ii) 실수 $\ell$이 있어, $t_1 \le t$에서의 값이 $V(\varphi_x(t))$인 실함수는 $\infty$에서 $\ell$로 수렴하고 모든 $y \in \omega_f(x)$에서 $V(y) = \ell$이다.
   - (iii) $\omega_f(x) \subseteq Z$이다.
2. (가장 큰 불변집합) $Z$에 포함된 불변집합 전체의 합집합을 $M$이라 하자. $M$은 불변이고 $M \subseteq Z$이며, $Z$에 포함된 모든 불변집합은 $M$에 포함된다. $\omega_f(x) \subseteq M$이고, 모든 양수 $\varepsilon$에 대하여 $0 \le T$인 실수 $T$가 있어 $T \le t$인 모든 실수 $t$에서 $\operatorname{dist}(\varphi_x(t), M) < \varepsilon$이다.
3. (불변집합이 $\{p\}$뿐인지 판정하기) $Z'$이 $U$의 부분집합이고 $p \in Z'$이 평형점이라 하자. 다음 둘은 서로 같은 말이다.
   - (가) $Z'$에 포함된 불변집합은 $\emptyset$과 $\{p\}$뿐이다.
   - (나) $y \ne p$인 모든 $y \in Z'$에서 $\varphi_y(t) \notin Z'$인 $t \in I_y$가 있다.
4. (점근 안정) $p \in O$가 평형점이고 $V$가 $O$에서 $p$의 랴푸노프 함수이며, $r$이 $C(p, r) \subseteq O$인 양수이고, $m$이 $\lVert x - p \rVert = r$인 점 위에서 $V$의 최솟값이라 하자. $\{y \in C(p, r) : V_f(y) = 0\}$에 포함된 불변집합이 $\emptyset$과 $\{p\}$뿐이면, $p$는 점근 안정이고, $\lVert x - p \rVert < r$이고 $V(x) < m$인 모든 $x$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다.
5. (모든 해의 수렴) $O = U = \mathbb{R}^n$이고 $V$가 $\mathbb{R}^n$에서 평형점 $p$의 랴푸노프 함수라 하자. 모든 실수 $c$에서 $\{y \in \mathbb{R}^n : V(y) \le c\}$가 유계이고, $\{y \in \mathbb{R}^n : V_f(y) = 0\}$에 포함된 불변집합이 $\emptyset$과 $\{p\}$뿐이면, $p$는 점근 안정이고 모든 $x \in \mathbb{R}^n$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다. $V$가 강한 랴푸노프 함수이면 불변집합에 관한 조건은 언제나 성립한다.
:::

:::english
$n$ is a natural number, $U$ is an open subset of $\mathbb{R}^n$, and $f : U \to \mathbb{R}^n$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^n$, equilibrium points, asymptotic stability and the phrase "$\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$" are those of that entry. Forward invariant and invariant sets are those of the entry on invariant sets of an autonomous system, $\omega_f(x)$ is that of the entry on the ω-limit set, the derivative along solutions $V_f$ is that of the entry on derivatives along solutions and first integrals, and Lyapunov functions are those of the entry on Lyapunov's stability theorem. Compact subsets are those of the entry on compact spaces, the closed ball $C(p, r)$ is that of the entry on open balls, and for $A \ne \emptyset$, $\operatorname{dist}(z, A)$ is that of the entry on the distance from a point to a set. Below, $O$ is an open subset of $\mathbb{R}^n$ with $O \subseteq U$, and $V : O \to \mathbb{R}$ is continuously differentiable.

In (1) and (2), $K$ is a compact set contained in $O$ with $V_f(y) \le 0$ for all $y \in K$, and we put
$$
Z = \{y \in K : V_f(y) = 0\}.
$$
Also let $x \in U$, $t_1 \in I_x$ and $0 \le t_1$, and suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$. If $K$ is forward invariant and $x \in K$, this assumption holds with $t_1 = 0$.

1. (Invariance principle)
   - (i) Every real $t$ with $0 \le t$ belongs to $I_x$, and $\omega_f(x)$ is a nonempty compact invariant set contained in $K$.
   - (ii) There is a real number $\ell$ such that the real function whose value at $t$, $t_1 \le t$, is $V(\varphi_x(t))$ converges to $\ell$ at $\infty$, and $V(y) = \ell$ for all $y \in \omega_f(x)$.
   - (iii) $\omega_f(x) \subseteq Z$.
2. (The largest invariant set) Let $M$ be the union of all invariant sets contained in $Z$. Then $M$ is invariant, $M \subseteq Z$, and every invariant set contained in $Z$ is contained in $M$. We have $\omega_f(x) \subseteq M$, and for every positive $\varepsilon$ there is a real $T$ with $0 \le T$ such that $\operatorname{dist}(\varphi_x(t), M) < \varepsilon$ for all real $t$ with $T \le t$.
3. (Deciding whether $\{p\}$ is the only invariant set) Let $Z'$ be a subset of $U$ and let $p \in Z'$ be an equilibrium point. The following two are equivalent.
   - (A) The only invariant sets contained in $Z'$ are $\emptyset$ and $\{p\}$.
   - (B) For every $y \in Z'$ with $y \ne p$ there is $t \in I_y$ with $\varphi_y(t) \notin Z'$.
4. (Asymptotic stability) Let $p \in O$ be an equilibrium point, let $V$ be a Lyapunov function of $p$ on $O$, let $r$ be a positive number with $C(p, r) \subseteq O$, and let $m$ be the minimum value of $V$ on the points with $\lVert x - p \rVert = r$. If the only invariant sets contained in $\{y \in C(p, r) : V_f(y) = 0\}$ are $\emptyset$ and $\{p\}$, then $p$ is asymptotically stable, and for every $x$ with $\lVert x - p \rVert < r$ and $V(x) < m$, $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$.
5. (Convergence of all solutions) Let $O = U = \mathbb{R}^n$ and let $V$ be a Lyapunov function of the equilibrium point $p$ on $\mathbb{R}^n$. If $\{y \in \mathbb{R}^n : V(y) \le c\}$ is bounded for every real $c$, and the only invariant sets contained in $\{y \in \mathbb{R}^n : V_f(y) = 0\}$ are $\emptyset$ and $\{p\}$, then $p$ is asymptotically stable and for every $x \in \mathbb{R}^n$, $\varphi_x(t)$ converges to $p$ as $t$ tends to $\infty$. If $V$ is a strict Lyapunov function, the condition on invariant sets always holds.
:::

## 직관

랴푸노프의 안정 정리로 점근 안정을 얻으려면 $p$가 아닌 모든 점에서 $V$가 줄고 있어야 합니다. 그런데 자연스럽게 떠오르는 $V$는 그렇지 않을 때가 많습니다. 마찰이 있는 진동자의 에너지는 물체가 멈칫하는 순간, 곧 속도가 $0$인 순간에는 줄지 않습니다. 그래도 평형점이 아닌 곳에서 물체는 속도가 $0$인 채로 머물지 못하고 곧 다시 움직이므로 에너지는 다시 줍니다. 이 정리는 이 생각을 증명으로 바꿉니다.

$V_f$가 $0$인 점의 집합 $Z$에 해가 잠깐 들르는 것은 문제가 되지 않습니다. 문제가 되는 것은 $Z$ 안에 영원히 머무는 해입니다. 불변집합이 $\{p\}$뿐이라는 조건은 $p$에 가만히 있는 해 말고는 그런 해가 없다는 말이고, (3)은 그것을 점마다 확인하는 방법입니다. $Z$의 점 $y$에서 출발해 $Z$ 안에만 머문다고 하고, 방정식에 넣어 $y = p$를 이끌어 내면 됩니다.

증명의 줄기는 랴푸노프의 안정 정리의 (3)의 (iv)와 같습니다. 해는 먼 뒤에 ω-극한집합에 다가가고, 그 집합 위에서 $V$는 상수이며, 그 집합은 불변입니다. 그래서 그 집합의 점에서는 $V$가 줄 수 없습니다. 달라진 것은 마지막 한 걸음뿐입니다. "줄지 않는 점은 $p$뿐이다"를 "줄지 않는 점들 안에 머무는 해는 $p$뿐이다"로 바꾸었습니다.

(5)의 유계 조건은 해가 멀리 달아나지 못하게 막습니다. $V$의 값이 $V(x)$ 이하인 곳이 유계이면 해는 그 안에 갇힙니다. 유계가 아니면 해는 $V$를 줄이면서도 끝없이 멀어질 수 있습니다.

## 증명

:::idea
단조감소이고 아래로 유계인 $V(\varphi_x(t))$는 수렴하므로 $V$는 ω-극한집합에서 상수이다. ω-극한집합은 불변이므로 그 점에서 출발한 해를 따라 $V$를 미분하면 $0$이다. 나머지는 이것을 알맞은 콤팩트 집합에 쓴 것이다.
:::

:::hint
(1)의 (iii)에서 $y \in \omega_f(x)$에서 출발한 해 위의 $V$의 값을 시각 $0$에서 미분하라.
:::

:::hint
(4)에서는 $K = C(p, r)$로, (5)에서는 $K = \{y : V(y) \le V(x)\}$로 두고 (1)을 쓴다.
:::

:::proof
"도함수 (n)"은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 번호이다.

**(1)의 (i)** [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1), (2)와 [[omega-limit-set|ω-극한집합]]의 (3)이다.

**(1)의 (ii)** $t_1 \le t$인 모든 실수 $t$에서 $\varphi_x(t) \in K$이므로 $V_f(\varphi_x(t)) \le 0$이고, 도함수 (3)에 의해 이 시각들에서 $V(\varphi_x(t))$는 단조감소이다. $K$는 $\varphi_x(t_1)$을 원소로 가지므로 공집합이 아닌 콤팩트 집합이고 $V$는 $K$에서 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $K$에서 $V$의 값은 아래로 유계이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $V(\varphi_x(t))$는 $\infty$에서 어떤 실수 $\ell$로 수렴한다. $\omega_f(x) \subseteq K \subseteq O$이므로 ω-극한집합의 (7)에 의해 $\omega_f(x)$의 모든 점에서 $V$의 값은 $\ell$이다.

**(1)의 (iii)** $y \in \omega_f(x)$라 하자. (i)에 의해 $y \in K$이고 $\omega_f(x)$는 불변이므로, 모든 $t \in I_y$에서 $\varphi_y(t) \in \omega_f(x) \subseteq O$이고 (ii)에 의해 $V(\varphi_y(t)) = \ell$이다. 상수함수의 도함수는 $0$이므로 도함수 (1)에서 $t = 0$으로 두면 $V_f(y) = V_f(\varphi_y(0)) = 0$이다. 따라서 $y \in Z$이다.

**(2)** $\mathcal{A} = \{A \in \mathscr{P}(Z) : A \text{는 불변}\}$은 $U$의 [[family-of-sets|집합족]]이고 $M = \bigcup \mathcal{A}$이다. [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (2)의 (i)에 의해 $M$은 불변이고, 집합족의 (2)와 (1)에 의해 $M \subseteq Z$이며 $\mathcal{A}$의 원소는 모두 $M$에 포함된다. (1)에 의해 $\omega_f(x) \in \mathcal{A}$이므로 $\omega_f(x) \subseteq M$이다. $\varepsilon$이 양수이면 콤팩트 집합에 머무는 해의 ω-극한집합의 (3)의 (ii)에 의해 $T \ge 0$이 있어 $T \le t$인 모든 $t$에서 $\operatorname{dist}(\varphi_x(t), \omega_f(x)) < \varepsilon$이다. 이런 $t$마다 [[distance-to-a-set|점과 집합 사이의 거리]]의 (2)에 의해 $\lVert \varphi_x(t) - a \rVert < \varepsilon$인 $a \in \omega_f(x)$가 있고, $a \in M$이므로 같은 항목의 (1)에 의해 $\operatorname{dist}(\varphi_x(t), M) \le \lVert \varphi_x(t) - a \rVert < \varepsilon$이다.

**(3)** (가)가 성립하고 $y \in Z'$, $y \ne p$라 하자. $y$의 궤도 $\{\varphi_y(t) : t \in I_y\}$는 불변집합의 (5)의 (i)에 의해 불변이고 $y$를 원소로 가지므로 $\emptyset$도 $\{p\}$도 아니다. (가)에 의해 이 궤도는 $Z'$에 포함되지 않으므로 (나)가 성립한다. 거꾸로 (나)가 성립하고 $A \subseteq Z'$이 불변이라 하자. $y \in A$이면 모든 $t \in I_y$에서 $\varphi_y(t) \in A \subseteq Z'$이므로 (나)에 의해 $y = p$이다. 따라서 $A \subseteq \{p\}$이고 $A$는 $\emptyset$이거나 $\{p\}$이다.

**(4)** $\lVert x - p \rVert < r$이고 $V(x) < m$이라 하자. [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (3)의 (ii)에 의해 $0 \le t$인 모든 실수 $t$에서 $\varphi_x(t) \in C(p, r)$이다. $C(p, r)$는 하이네–보렐 정리의 (3)에 의해 콤팩트이므로 $K = C(p, r)$, $t_1 = 0$으로 (1)을 쓸 수 있고, $\omega_f(x)$는 $\{y \in C(p, r) : V_f(y) = 0\}$에 포함된 공집합이 아닌 불변집합이다. 가정에 의해 $\omega_f(x) = \{p\}$이고, 콤팩트 집합에 머무는 해의 ω-극한집합의 (5)에 의해 $\varphi_x(t)$는 $p$로 수렴한다.

랴푸노프의 안정 정리의 (1)에 의해 $p$는 안정이다. 같은 항목의 (3)의 (i)에 의해 $0 < m$이므로 그 (3)의 (iii)을 $c = m/2$에 쓰면, 양수 $\delta$가 있어 $\lVert x - p \rVert < \delta$인 모든 $x$에서 $x \in C(p, r)$이고 $V(x) \le m/2 < m$이다. $\delta$와 $r$ 가운데 크지 않은 것을 $\eta$라 하면 $\lVert x - p \rVert < \eta$인 모든 $x$에서 $\varphi_x(t)$는 $p$로 수렴한다. 따라서 $p$는 점근 안정이다.

**(5)** $x \in \mathbb{R}^n$이고 $K = \{y \in \mathbb{R}^n : V(y) \le V(x)\}$라 하자. $V$가 연속이므로 $K$는 닫힌집합이고 가정에 의해 유계이므로 하이네–보렐 정리의 (3)에 의해 콤팩트이다. 도함수 (4)의 (i)을 $A = \mathbb{R}^n$에 쓰면 $K$는 앞쪽 불변이고 $x \in K$이다. $t_1 = 0$으로 (1)을 쓰면 $\omega_f(x)$는 $\{y \in \mathbb{R}^n : V_f(y) = 0\}$에 포함된 공집합이 아닌 불변집합이므로 $\{p\}$이고, (4)에서처럼 $\varphi_x(t)$는 $p$로 수렴한다. 랴푸노프의 안정 정리의 (1)에 의해 $p$는 안정이므로 점근 안정이다. $V$가 강한 랴푸노프 함수이면 $\{y : V_f(y) = 0\} = \{p\}$이므로 그 부분집합은 $\emptyset$과 $\{p\}$뿐이다.
:::

## 예시와 반례

:::example[한 직선 위에서만 줄지 않는 함수]
$n = 2$, $U = \mathbb{R}^2$이고 $f(x) = (-x_1^3 + x_2,\ -x_1^3)$이라 합시다. 평형점은 $0$뿐입니다. $V(x) = x_1^4 + 2x_2^2$으로 두면
$$
\begin{aligned}
V_f(x) &= 4x_1^3(-x_1^3 + x_2) \\
&\quad + 4x_2(-x_1^3) \\
&= -4x_1^6
\end{aligned}
$$
입니다. $V$는 $0$의 랴푸노프 함수이지만, $x_2 \ne 0$인 점 $(0, x_2)$에서 $V_f$의 값이 $0$이므로 강한 랴푸노프 함수가 아닙니다. $Z' = \{y : y_1 = 0\}$에 머무는 해는 첫째 좌표가 늘 $0$이므로 그 도함수도 $0$이고, 방정식에서 둘째 좌표도 $0$입니다. 곧 $Z'$에 머무는 해는 $0$에서 출발한 것뿐이고, (3)에 의해 $Z'$에 포함된 불변집합은 $\emptyset$과 $\{0\}$뿐입니다. $V(x) \le c$이면 $x_1^4 \le c$이고 $2x_2^2 \le c$이므로 준위 집합은 모두 유계입니다. (5)에 의해 모든 해가 $0$으로 수렴합니다.
:::

:::example[한 점으로 수렴하지 않는 해에 쓰기]
[[limit-cycle-example|단위원으로 다가가는 해]]의 방정식에서 $s = x_1^2 + x_2^2$으로 쓰면
$$
\begin{aligned}
f(x) = (&x_1(1 - s) - x_2, \\
&x_1 + x_2(1 - s))
\end{aligned}
$$
입니다. $V(x) = (s - 1)^2$이면 $\operatorname{grad} V(x) = 4(s - 1)x$이고 $\langle x, f(x) \rangle = s(1 - s)$이므로 $V_f(x) = -4s(1 - s)^2 \le 0$입니다. $0 < s < 2$인 점 $x$에서 $V(x) < 1$이고, $K = \{y : V(y) \le V(x)\}$는 콤팩트이고 앞쪽 불변이며 $V(0) = 1$이므로 $0$을 품지 않습니다. $K$에서 $V_f$가 $0$인 점은 단위원의 점뿐이므로, (1)에 의해 $\omega_f(x)$는 단위원에 포함됩니다. 이 정리는 $V_f$의 부호만으로 해가 단위원에 다가간다는 것까지 알려 주고, 원 위에서 어떻게 움직이는지는 말하지 않습니다.
:::

:::counterexample[줄지 않는 곳에 평형점이 더 있는 방정식]
$n = 2$, $f(x) = (-x_1, 0)$이고 $V(x) = x_1^2 + x_2^2$이면 $V_f(x) = -2x_1^2 \le 0$이므로 $V$는 $0$의 랴푸노프 함수입니다. $V_f$가 $0$인 점은 $x_1 = 0$인 점이고, 이 점들은 모두 평형점이어서 이 직선 전체가 불변집합입니다. $x = (1, 1)$에서 출발한 해는 $(\exp(-t), 1)$이고 $(0, 1)$로 수렴하므로 $0$으로 가지 않습니다. (4)와 (5)에서 불변집합에 관한 조건을 뺄 수 없습니다. (2)는 이 해에도 쓸 수 있고, 해가 그 직선에 다가간다는 것을 줍니다.
:::

## 확인 질문

:::check[(1)의 (iii)에서 $\omega_f(x) = Z$라고 할 수 있는가?]
그렇게 말할 수 없습니다. 예시 '한 직선 위에서만 줄지 않는 함수'에서 $x \ne 0$을 잡고 $K = \{y : V(y) \le V(x)\}$로 두면 $Z$는 $y_1 = 0$이고 $2y_2^2 \le V(x)$인 점 전체, 곧 선분입니다. 그러나 $\omega_f(x) = \{0\}$입니다. $Z$는 ω-극한집합이 있을 수 있는 곳이고, (2)는 그 범위를 $Z$에 포함된 가장 큰 불변집합으로 좁힙니다.
:::

:::check[$V$가 아래로 유계인지를 (1)에서 따로 가정하지 않은 까닭은 무엇인가?]
$K$가 콤팩트이고 $V$가 $K$에서 연속이므로 $K$에서 $V$는 최솟값을 갖기 때문입니다. 해가 $t_1$부터 $K$에 머물므로 $V(\varphi_x(t))$는 그 최솟값보다 작아지지 않습니다. $V$가 $K$ 밖에서 얼마나 작아지는지는 상관이 없습니다.
:::
