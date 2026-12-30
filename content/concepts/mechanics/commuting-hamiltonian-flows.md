---
title: 교환하는 해밀턴 흐름
title_en: Commuting Hamiltonian Flows
aliases: [해밀턴 흐름의 교환, 푸아송 괄호와 흐름의 교환, commuting Hamiltonian flows, involution and commuting flows]
kind: theorem
field: mechanics
msc: ["70H06", "37J06"]
level: undergrad
summary: 푸아송 괄호가 0 인 두 함수의 해밀턴 흐름은, 해가 있는 시각의 범위 안에서 어느 것을 먼저 따라가도 같은 점에 이른다. 두 흐름에 불변인 콤팩트 집합 위에서는 모든 시각에서 교환하고, 그런 함수가 r개이면 ℝʳ 의 작용이 생긴다.
requires: [hamiltonian-flow-is-canonical, first-integrals-and-hamiltonian-symmetry, poisson-bracket, hamiltonian-system-in-phase-space, conservation-of-phase-volume, flow-of-an-autonomous-system, invariant-set-of-an-autonomous-system, derivative-along-solutions, differentiable-dependence-on-initial-values, equilibrium-and-stability, open-set-in-metric-space, smooth-map-on-a-subset, interval, connected-space, compact-space, heine-borel-in-rn, distance-to-a-set, group-action, partial-derivative, chain-rule-along-a-curve, total-derivative, rules-for-k-times-continuously-differentiable-maps, open-ball, continuous-map]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "4.2절, p.63; 부록 A, pp.86–87"
    checked: original
    note: "출처는 해밀턴 벡터장의 교환자가 0 이라는 것에서 흐름의 교환을 얻는다. 여기서는 한 흐름이 다른 해밀턴 벡터장을 그 자신으로 옮긴다는 것에서 얻고, 해가 있는 시각의 범위를 진술에 적는다. p.63 은 두 흐름을 두 차례로 합성한 값의 차를 두 시각으로 미분하면 벡터장의 교환자가 된다고 적는다. 흐름의 교환에서 교환자로 가는 (4)의 방향이다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Proposition 5.12, p.70; Theorem 5.14 와 그 앞의 문단, p.71"
    checked: original
    note: "출처는 흐름들이 완비라는 가정 아래 준위집합의 성분을 ℝⁿ 이 추이적으로 작용하는 공간으로 본다. (5)는 콤팩트 불변집합에서 그 작용을 만든다. (1)은 Proposition 5.12 이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이다. 이 항목의 함수 $\mathcal{D} \to \mathbb{R}$는 모두 [[smooth-map-on-a-subset|매끄럽다]]. $X_F$는 [[hamiltonian-system-in-phase-space|해밀턴 벡터장]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]], 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 것이다. $x' = X_F(x)$의 $x$에서 출발한 [[equilibrium-and-stability|최대 해]]의 시각 $s$에서의 값을 $\varphi^F_s(x)$로 쓴다. 최대 해가 시각 $s$에서 정의될 때에만 "$\varphi^F_s(x)$가 정의된다"고 한다. 다음이 성립한다.

1. (괄호와 제일적분) 다음 셋은 서로 같은 말이다: $\{F, G\} = 0$이다; $F$는 $x' = X_G(x)$의 제일적분이다; $G$는 $x' = X_F(x)$의 제일적분이다.
2. (흐름의 교환) $\{F, G\} = 0$이고 $s$가 실수이며 $J$는 $0$을 품는 [[interval|구간]]이고 $x \in \mathcal{D}$라 하자. 모든 $t \in J$에서 $\varphi^G_t(x)$와 $\varphi^F_s(\varphi^G_t(x))$가 정의되면, 모든 $t \in J$에서 $\varphi^G_t(\varphi^F_s(x))$도 정의되고
   $$
   \varphi^G_t(\varphi^F_s(x)) = \varphi^F_s(\varphi^G_t(x))
   $$
   이다.
3. (콤팩트 불변집합) $\{F, G\} = 0$이고 $K \subseteq \mathcal{D}$가 [[compact-space|콤팩트]]이며 $x' = X_F(x)$와 $x' = X_G(x)$에 대하여 불변이면, 모든 $x \in K$와 모든 실수 $s$, $t$에서 (2)의 두 값이 정의되고 $K$에 들며 서로 같다.
4. (거꾸로) $\mathcal{D}$가 [[connected-space|연결]]이고, $x \in \mathcal{D}$마다 $\delta > 0$이 있어 $|s| < \delta$, $|t| < \delta$이면 $\varphi^G_t(\varphi^F_s(x))$와 $\varphi^F_s(\varphi^G_t(x))$가 정의되고 같다고 하자. 그러면 $\{F, G\}$는 상수함수이다. 이 상수는 $0$이 아닐 수도 있다.

(5)와 (6)에서 $r$은 자연수이고 $f_1, \dots, f_r : \mathcal{D} \to \mathbb{R}$는 모든 $i$, $j$에서 $\{f_i, f_j\} = 0$을 만족하며, $K \subseteq \mathcal{D}$는 콤팩트이고 모든 $x' = X_{f_i}(x)$에 대하여 불변이다. $\varphi^i_s = \varphi^{f_i}_s$로 쓰고, $a \in \mathbb{R}^r$에 대하여
$$
g^a(x) = \varphi^1_{a_1}(\varphi^2_{a_2}(\cdots\varphi^r_{a_r}(x)\cdots))
$$
라 한다. 오른쪽의 값들이 안쪽부터 차례로 모두 정의될 때 $g^a(x)$가 정의된다고 한다.

5. ($\mathbb{R}^r$의 작용)
   - (i) $x \in K$이면 모든 $a \in \mathbb{R}^r$에서 $g^a(x)$가 정의되고, $a \cdot x = g^a(x)$는 덧셈군 $\mathbb{R}^r$의 $K$ 위의 [[group-action|작용]]이다. $g^a(x)$는 흐름을 합성하는 차례에 의존하지 않는다.
   - (ii) $x \in K$이면 $a$에서의 값이 $g^a(x)$인 사상 $\mathbb{R}^r \to \mathbb{R}^{2n}$은 매끄럽고
     $$
     \frac{\partial}{\partial a_i}g^a(x) = X_{f_i}(g^a(x))
     $$
     이다.
   - (iii) $H : \mathcal{D} \to \mathbb{R}$가 매끄럽고 모든 $i$에서 $\{H, f_i\} = 0$이면, $a \in \mathbb{R}^r$와 $x \in K$에 대하여 $g^a$는 $x$를 품는 어떤 열린집합에서 정의되고 매끄러우며, $x$에서의 전미분은 $Dg^a(x)X_H(x) = X_H(g^a(x))$를 만족한다. 특히 $H = f_i$이어도 된다.
6. (둘레의 점에서는 유계인 시각까지) $R > 0$이고 $W$가 $K$를 품는 $\mathcal{D}$의 열린 부분집합이라 하자. 그러면 $K \subseteq \mathcal{O} \subseteq W$인 열린집합 $\mathcal{O}$가 있어 다음을 만족한다.
   - (i) $x \in \mathcal{O}$이고 모든 $i$에서 $|a_i| \le R$이면 $g^a(x)$가 정의되고 $W$에 든다. $g^a(x)$는 $x \in \mathcal{O}$이고 모든 $i$에서 $|a_i| < R$인 $(a, x)$의 함수로 매끄럽고, (5)의 (ii)의 등식을 만족한다.
   - (ii) $x \in \mathcal{O}$이고 $a$, $b$, $a + b$의 성분이 모두 절댓값이 $R$ 이하이면 $g^a(g^b(x))$가 정의되고 $g^{a + b}(x)$와 같다.
:::

:::english
Let $n$ be a natural number and $\mathcal{D}$ an open subset of $\mathbb{R}^{2n}$. All functions $\mathcal{D} \to \mathbb{R}$ here are smooth. The Hamiltonian vector field $X_F$, the Poisson bracket $\{F, G\}$, first integrals and invariant sets are as defined earlier. We write $\varphi^F_s(x)$ for the value at time $s$ of the maximal solution of $x' = X_F(x)$ starting at $x$, and say that $\varphi^F_s(x)$ is defined only when that solution is defined at time $s$. The following hold.

1. (Bracket and first integrals) The following three are equivalent: $\{F, G\} = 0$; $F$ is a first integral of $x' = X_G(x)$; $G$ is a first integral of $x' = X_F(x)$.
2. (Commuting flows) Let $\{F, G\} = 0$, let $s$ be real, let $J$ be an interval containing $0$ and let $x \in \mathcal{D}$. If $\varphi^G_t(x)$ and $\varphi^F_s(\varphi^G_t(x))$ are defined for all $t \in J$, then $\varphi^G_t(\varphi^F_s(x))$ is also defined for all $t \in J$, and
   $$
   \varphi^G_t(\varphi^F_s(x)) = \varphi^F_s(\varphi^G_t(x)).
   $$
3. (Compact invariant sets) If $\{F, G\} = 0$ and $K \subseteq \mathcal{D}$ is compact and invariant for $x' = X_F(x)$ and $x' = X_G(x)$, then for all $x \in K$ and all real $s$, $t$ the two values in (2) are defined, lie in $K$ and are equal.
4. (Converse) Let $\mathcal{D}$ be connected, and suppose that for every $x \in \mathcal{D}$ there is $\delta > 0$ such that $\varphi^G_t(\varphi^F_s(x))$ and $\varphi^F_s(\varphi^G_t(x))$ are defined and equal whenever $|s| < \delta$ and $|t| < \delta$. Then $\{F, G\}$ is a constant function. The constant may be nonzero.

In (5) and (6), $r$ is a natural number, $f_1, \dots, f_r : \mathcal{D} \to \mathbb{R}$ satisfy $\{f_i, f_j\} = 0$ for all $i$, $j$, and $K \subseteq \mathcal{D}$ is compact and invariant for every $x' = X_{f_i}(x)$. We write $\varphi^i_s = \varphi^{f_i}_s$ and, for $a \in \mathbb{R}^r$,
$$
g^a(x) = \varphi^1_{a_1}(\varphi^2_{a_2}(\cdots\varphi^r_{a_r}(x)\cdots)).
$$
We say that $g^a(x)$ is defined when all the values on the right are defined, successively from the inside.

5. (An action of $\mathbb{R}^r$)
   - (i) If $x \in K$, then $g^a(x)$ is defined for every $a \in \mathbb{R}^r$, and $a \cdot x = g^a(x)$ is an action of the additive group $\mathbb{R}^r$ on $K$. The value $g^a(x)$ does not depend on the order in which the flows are composed.
   - (ii) If $x \in K$, then the map $\mathbb{R}^r \to \mathbb{R}^{2n}$ with value $g^a(x)$ at $a$ is smooth and
     $$
     \frac{\partial}{\partial a_i}g^a(x) = X_{f_i}(g^a(x)).
     $$
   - (iii) If $H : \mathcal{D} \to \mathbb{R}$ is smooth and $\{H, f_i\} = 0$ for every $i$, then for $a \in \mathbb{R}^r$ and $x \in K$ the map $g^a$ is defined and smooth on some open set containing $x$, and its derivative at $x$ satisfies $Dg^a(x)X_H(x) = X_H(g^a(x))$. In particular $H = f_i$ is allowed.
6. (Bounded times near $K$) Let $R > 0$ and let $W$ be an open subset of $\mathcal{D}$ containing $K$. Then there is an open set $\mathcal{O}$ with $K \subseteq \mathcal{O} \subseteq W$ such that the following hold.
   - (i) If $x \in \mathcal{O}$ and $|a_i| \le R$ for every $i$, then $g^a(x)$ is defined and lies in $W$. As a function of $(a, x)$ with $x \in \mathcal{O}$ and $|a_i| < R$ for every $i$, $g^a(x)$ is smooth and satisfies the equation in (5)(ii).
   - (ii) If $x \in \mathcal{O}$ and all components of $a$, $b$ and $a + b$ have absolute value at most $R$, then $g^a(g^b(x))$ is defined and equals $g^{a + b}(x)$.
:::

## 직관

북쪽으로 $1$만큼 간 뒤 동쪽으로 $1$만큼 가나, 동쪽으로 먼저 간 뒤 북쪽으로 가나 같은 자리에 이릅니다. 평평한 땅에서는 그렇지만 방향의 뜻이 자리마다 달라지면 그렇지 않습니다. 두 벡터장을 따라가는 일도 보통은 차례를 바꾸면 결과가 달라집니다.

$\{F, G\} = 0$이면 $F$는 $G$의 흐름을 따라 일정하고 $G$는 $F$의 흐름을 따라 일정합니다. 이때 $F$의 흐름은 $X_G$라는 화살표들의 그림을 자기 자신 위로 옮깁니다. 그래서 $G$의 흐름을 따라가는 곡선 전체를 $F$의 흐름으로 옮기면 다시 $G$의 흐름을 따라가는 곡선이 됩니다. 출발점만 $\varphi^F_s(x)$로 바뀝니다. 이것이 (2)의 내용입니다.

조심할 것은 해가 끝나는 경우입니다. 한 차례로는 갈 수 있는데 다른 차례로는 도중에 $\mathcal{D}$ 밖으로 나갈 수 있습니다. 둘 다 끝까지 갈 수 있어도 도착점이 다를 수 있습니다. (2)는 "곡선 전체를 옮길 수 있다"는 조건을 두어 이것을 막습니다. 콤팩트 집합 안에서만 움직이면 해가 끝나지 않으므로 그런 걱정이 없습니다. 뒤에서 쓰는 것은 이 경우입니다.

## 증명

:::idea
$t$에서의 값이 $\varphi^F_s(\varphi^G_t(x))$인 곡선을 미분한다. $\varphi^F_s$의 전미분은 $X_G$를 $X_G$로 옮기므로 이 곡선은 $X_G$의 해이다.
:::

:::hint
[[hamiltonian-flow-is-canonical|해밀턴 흐름은 정준변환]]의 (3)의 (ii)에서 어느 함수의 흐름이 어느 벡터장을 지키는지 확인한다.
:::

:::hint
(4)에서는 등식을 $t = 0$에서 $t$로 미분하고, 얻은 식을 $s = 0$에서 $s$로 미분한다.
:::

:::hint
(6)에서는 "시각 $R$까지 어느 흐름을 따라가도 앞 단계의 집합에 남는 점"의 집합을 여러 번 만든다.
:::

:::proof
$\mathcal{D}^F_s$로 $\varphi^F_s(x)$가 정의되는 $x$ 전체의 집합을 나타낸다. [[conservation-of-phase-volume|자리–운동량 부피의 보존]]의 (1)에 의해 열린집합이고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (3)의 (ii)에 의해 $\varphi^F_s(x)$가 정의되는 $(s, x)$ 전체의 집합도 열린집합이다. $X_F$가 매끄러우므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (5)에 의해 $\varphi^F_s(x)$는 그 집합에서 $(s, x)$의 함수로 매끄럽다.

**(1)** [[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (3)이다.

**(2)** 모든 $t \in J$에서 $c(t) = \varphi^F_s(\varphi^G_t(x))$라 하자. $J$가 한 점이면 $J = \{0\}$이고 등식은 $\varphi^F_s(x) = \varphi^F_s(x)$이다. $J$가 한 점이 아니라 하자. $\{G, F\} = 0$이므로 [[hamiltonian-flow-is-canonical|해밀턴 흐름은 정준변환]]의 (3)의 (ii)를 $F$의 흐름과 제일적분 $G$에 쓰면, $y \in \mathcal{D}^F_s$에서 $D\varphi^F_s(y)X_G(y) = X_G(\varphi^F_s(y))$이다. 따라서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]에 의해
$$
\begin{aligned}
c'(t) &= D\varphi^F_s(\varphi^G_t(x))\,X_G(\varphi^G_t(x)) \\
&= X_G(c(t))
\end{aligned}
$$
이고 $c(0) = \varphi^F_s(x)$이다. $c$는 구간 $J$ 위의 $x' = X_G(x)$의 해이므로, 자율 연립 방정식의 흐름의 (8)의 (i)에 의해 $\varphi^F_s(x)$에서 출발한 최대 해가 모든 $t \in J$에서 정의되고 그 값은 $c(t)$이다.

**(3)** $K$가 콤팩트이고 불변이므로 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 $K$의 점에서 출발한 두 방정식의 최대 해는 모든 시각에서 있고, 불변이므로 $K$에 든다. 따라서 $J = \mathbb{R}$로 (2)를 쓸 수 있다.

**(4)** $x \in \mathcal{D}$이고 $\delta$가 가정의 것이라 하자. $|s| < \delta$인 $s$를 고정하고 $\varphi^F_s(\varphi^G_t(x)) = \varphi^G_t(\varphi^F_s(x))$를 $t = 0$에서 $t$로 미분하면
$$
D\varphi^F_s(x)X_G(x) = X_G(\varphi^F_s(x))
$$
이다. 이것을 $s = 0$에서 $s$로 미분한다. 왼쪽의 도함수는 초깃값에 대한 미분가능성의 (3)에 의해 $DX_F(x)X_G(x)$이고, 오른쪽의 도함수는 $DX_G(x)X_F(x)$이다. [[poisson-bracket|푸아송 괄호]]의 (6)에 의해 $X_{\{F, G\}}(x) = 0$이다. $x$는 임의의 점이므로 $C = \{F, G\}$의 편도함수는 모두 $0$이고, 푸아송 괄호의 (3)에 의해 $C$와 모든 좌표 함수의 괄호가 $0$이다. $\mathcal{D}$가 연결이므로 푸아송 괄호의 (8)에 의해 $C$는 상수함수이다. 상수가 $0$이 아닌 예는 $F = q_1$, $G = p_1$이다. $\mathcal{D} = \mathbb{R}^{2n}$에서 $X_{q_1}$과 $X_{p_1}$은 상수 벡터장이므로 두 흐름은 평행이동이고 교환하지만 $\{q_1, p_1\} = 1$이다.

**(5)** (3)을 $f_i$, $f_j$에 쓰면 $K$ 위에서 모든 $\varphi^i_s$가 정의되고 값이 $K$에 들며 서로 교환한다. 그래서 $g^a(x)$는 $x \in K$에서 늘 정의되고 합성하는 차례에 의존하지 않는다. 자율 연립 방정식의 흐름의 (2)에 의해 $\varphi^i_s(\varphi^i_t(x)) = \varphi^i_{s + t}(x)$이므로, $g^a(g^b(x))$에서 같은 번호의 흐름끼리 모으면 $g^{a + b}(x)$이다. $g^0(x) = x$이므로 작용이다. 이것이 (i)이다.

$\varphi^i_s(x)$는 $(s, x)$의 함수로 열린 정의역에서 매끄럽고, $x \in K$이면 $g^a(x)$를 만드는 도중의 점이 모두 $K$에 있으므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $g^a(x)$는 $a$의 함수로 매끄럽다. (i)에 의해 $\varphi^i_{a_i}$를 맨 바깥에 놓을 수 있고, $a_i$로 미분하면 $X_{f_i}(g^a(x))$이다. 이것이 (ii)이다.

(iii)을 보이자. $x \in K$이면 정의역들이 열려 있고 흐름이 연속이므로 $g^a$는 $x$를 품는 열린집합에서 정의되고 매끄럽다. $\{H, f_i\} = 0$이므로 해밀턴 흐름은 정준변환의 (3)의 (ii)에 의해 $\varphi^i_s$가 정의되는 모든 $y$에서 $D\varphi^i_s(y)X_H(y) = X_H(\varphi^i_s(y))$이다. 이것을 안쪽부터 $r$번 쓰고 [[total-derivative|전미분]]의 연쇄법칙을 쓰면 된다.

**(6)** $\mathcal{O}_0 = W$라 하고, $m \ge 0$에 대하여
$$
\begin{aligned}
&\mathcal{O}_{m+1} = \{x \in \mathcal{O}_m : \\
&\quad \text{모든 } i \text{와 } |s| \le R \text{에서} \\
&\quad \varphi^i_s(x) \text{가 정의되고} \\
&\quad \mathcal{O}_m \text{에 든다}\}
\end{aligned}
$$
라 하자. $K$가 불변이므로 귀납법으로 $K \subseteq \mathcal{O}_m$이다. $\mathcal{O}_m$이 열린집합이면 $\mathcal{O}_{m+1}$도 그렇다. $x_0 \in \mathcal{O}_{m+1}$이라 하자. $\varphi^i_s(x)$가 정의되고 $\mathcal{O}_m$에 드는 $(s, x)$ 전체의 집합 $\mathcal{V}_i$는 흐름이 열린 정의역에서 [[continuous-map|연속]]이므로 $\mathbb{R}^{1+2n}$의 열린집합이고, 콤팩트 집합 $L = \{(s, x_0) : |s| \le R\}$을 품는다. $\mathcal{V}_i = \mathbb{R}^{1+2n}$이면 $\rho_i = 1$이라 하고, 아니면 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 $\mathcal{V}_i$의 여집합까지의 거리는 $L$에서 양수인 연속함수이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값 $\rho_i$를 갖는다. $\lVert x - x_0 \rVert < \rho_i$이고 $|s| \le R$이면 $(s, x)$와 $(s, x_0)$의 거리가 $\rho_i$보다 작으므로 $(s, x) \in \mathcal{V}_i$이다. $\rho_1, \dots, \rho_r$ 가운데 가장 작은 수를 반지름으로 하고 $\mathcal{O}_m$에 포함되는 $x_0$ 둘레의 [[open-ball|열린 공]]을 잡으면 $\mathcal{O}_{m+1}$에 포함된다.

$\mathcal{O} = \mathcal{O}_{2r+2}$라 하자. $x \in \mathcal{O}$에서 시작해 절댓값이 $R$ 이하인 시각으로 $\varphi^1, \dots, \varphi^r$을 어떤 차례로든 모두 $j$번($j \le 2r$) 따라가면 값이 늘 정의되고 $\mathcal{O}_{2r+2-j}$에 든다. 또 $z \in \mathcal{O}_2$이고 $|s| \le R$, $|t| \le R$이면
$$
\varphi^i_t(\varphi^k_s(z)) = \varphi^k_s(\varphi^i_t(z)) \qquad (1)
$$
이다. $J = [-R, R]$의 모든 $u$에서 $\varphi^i_u(z) \in \mathcal{O}_1$이므로 $\varphi^k_s(\varphi^i_u(z))$가 정의되고, (2)를 쓸 수 있기 때문이다. $\varphi$를 모두 $2r$번 이하로 합성한 식에서 이웃한 두 흐름의 자리를 바꿀 때, 그 둘을 쓰기 전의 점은 많아야 $2r - 2$번 옮긴 점이므로 $\mathcal{O}_4$에, 따라서 $\mathcal{O}_2$에 든다. 그래서 식 (1)로 합성의 차례를 마음대로 바꿀 수 있다.

(i)의 앞부분은 $j = r$인 경우이다. 매끄러움은 매끄러운 사상의 합성이라는 것에서, 등식은 $\varphi^i_{a_i}$를 맨 바깥으로 옮기고 미분하면 나온다. (ii)를 보이자. $g^a(g^b(x))$는 $2r$번의 합성이다. 차례를 바꾸어 같은 번호끼리 이웃하게 하면 $\varphi^i_{a_i}(\varphi^i_{b_i}(z)) = \varphi^i_{a_i + b_i}(z)$이므로(자율 연립 방정식의 흐름의 (2)) 값은 $g^{a + b}(x)$이다. $|a_i + b_i| \le R$이므로 오른쪽은 (i)의 뜻으로 정의된다.
:::

## 예시와 반례

:::example[평면의 회전과 거리]
$n = 2$이고 $F = q_1p_2 - q_2p_1$, $G = \tfrac{1}{2}(p_1^2 + p_2^2)$이라 합시다. $G$는 회전으로 바뀌지 않으므로 $\{F, G\} = 0$입니다. $F$의 흐름은 $q$와 $p$를 같은 각만큼 돌리고, $G$의 흐름은 $q$를 $q + tp$로 옮깁니다. $R_s$가 각이 $s$인 회전이면 $R_s(q + tp) = R_sq + tR_sp$이므로 두 흐름은 모든 시각에서 교환합니다.
:::

:::example[따로 노는 진동자들]
$\nu_1, \dots, \nu_n$이 양수이고 $f_i = \tfrac{1}{2}(p_i^2 + \nu_i^2q_i^2)$이라 합시다. $f_i$와 $f_j$는 $i \ne j$이면 공통의 변수를 쓰지 않으므로 $\{f_i, f_j\} = 0$입니다. $\varphi^i_s$는 $(q_i, p_i)$만 움직이고, $g^a$는 $i$번째 진동자를 시각 $a_i$만큼 나아가게 합니다. 진동자마다 시계를 따로 돌리는 셈입니다.
:::

:::counterexample[한 차례로만 갈 수 있을 때]
$n = 2$이고 $\mathcal{D}$가 $q \ne (\tfrac{1}{2}, 0)$인 $(q, p)$ 전체라 합시다. $F = p_1$과 $G = p_2$의 흐름은 $q$를 첫째 축과 둘째 축 방향으로 옮깁니다. $q = 0$인 점 $x$에서 $\varphi^F_1(\varphi^G_1(x))$는 정의되고 자리는 $(1, 1)$입니다. 그러나 $\varphi^F_1(x)$는 가는 길에 빠진 점이 있어 정의되지 않습니다. $J = [0, 1]$로 (2)를 쓸 수 없는 까닭은 $t = 0$에서 $\varphi^F_1(\varphi^G_t(x))$가 정의되지 않기 때문입니다.
:::

:::counterexample[두 차례의 도착점이 다를 때]
$n = 2$이고 $\mathcal{D}$가 $q \ne 0$인 $(q, p)$ 전체라 합시다.
$$
\begin{aligned}
F &= \frac{q_1p_1 - q_2p_2}{2\lVert q \rVert^2}, \\
G &= \frac{q_2p_1 + q_1p_2}{2\lVert q \rVert^2}
\end{aligned}
$$
로 두면 $\{F, G\} = 0$입니다. $q$를 복소수 $z = q_1 + iq_2$로 쓰고 $w = z^2$이라 하면, $F$의 흐름을 따라 $w' = 1$이고 $G$의 흐름을 따라 $w' = i$입니다. $w = -1 - i$에서 출발해 오른쪽으로 $2$, 위로 $2$를 가면 원점의 아래와 오른쪽을 지나 $w = 1 + i$에 이르고, 위로 먼저 간 뒤 오른쪽으로 가면 왼쪽과 위를 지나 같은 $w$에 이릅니다. 그런데 $w$의 제곱근 $z$를 길을 따라 이어 가면 두 결과의 부호가 반대입니다. $\varphi^G_2(\varphi^F_2(x))$와 $\varphi^F_2(\varphi^G_2(x))$는 둘 다 정의되지만 서로 다릅니다. $F$로 $2$만큼 가는 길을 $G$로 조금씩 옮기다 보면 $w = 0$을 지나게 되어 (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 J 의 모든 시각이 아니라 끝의 시각 t 하나에서만 두 값이 정의된다고 가정하면 어떻게 되는가?]
결론이 거짓이 될 수 있습니다. 반례 "두 차례의 도착점이 다를 때"에서는 $s = t = 2$에서 두 차례가 모두 정의되지만 값이 다릅니다. 증명에서 $c$가 $J$ 전체에서 정의된 곡선이어야 해의 유일성을 쓸 수 있습니다.
:::

:::check[두 해밀턴 흐름이 모든 시각에서 교환하면 푸아송 괄호가 0 인가?]
아닙니다. (4)에 의해 $\mathcal{D}$가 연결일 때 상수라는 것까지만 알 수 있습니다. $F = q_1$, $G = p_1$의 흐름은 운동량과 자리의 평행이동이라 교환하지만 괄호는 $1$입니다.
:::
