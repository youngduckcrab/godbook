---
title: 완전 적분가능계
title_en: Completely Integrable Systems
aliases: [적분가능 해밀턴계, 리우빌 적분가능, completely integrable system, Liouville integrability, involutive first integrals]
kind: definition
field: mechanics
msc: ["70H06", "37J35"]
level: undergrad
summary: 자유도가 n 인 해밀턴계가 서로 푸아송 괄호가 0 이고 기울기가 조밀한 집합에서 일차독립인 보존량 n개를 가지면 완전 적분가능하다고 한다. 괄호가 0 인 독립인 함수는 n개를 넘을 수 없고, 기울기가 독립인 점의 준위집합은 n차원 다양체이며 그 접공간은 해밀턴 벡터장들이 생성한다.
requires: [commuting-hamiltonian-flows, hamiltonian-system-in-phase-space, poisson-bracket, first-integrals-and-hamiltonian-symmetry, symplectic-matrix, hamiltonian-flow-is-canonical, derivative-along-solutions, invariant-set-of-an-autonomous-system, preimage-of-a-regular-value, regular-value-of-a-smooth-map, smooth-manifold-in-rn, tangent-space-of-a-manifold, smooth-map-on-a-subset, open-set-in-metric-space, linear-independence, dense-subset, orthogonal-complement, dimension-of-subspace, linear-combination-and-span, basis, rank-and-nullity, standard-inner-product, angular-momentum-brackets, zero-derivative-on-connected-open-set, invertible-matrix, open-ball]
sources:
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Definition 5.13 과 그 앞뒤의 문단, p.70; Theorem 5.14 의 앞 문단, p.71"
    checked: original
    note: "출처는 f₁ = H 인 경우를 정의로 삼는다. 여기서는 H 와 모든 f_i 의 괄호가 0 이면 되도록 하고, f₁ = H 는 그 한 경우이다. 독립은 출처와 같이 조밀한 부분집합의 모든 점에서의 일차독립이다. 독립인 교환하는 보존량이 차원의 절반을 넘지 못한다는 것((1)), 2차원의 경우((5)), 자유도가 2 일 때 교환성이 저절로 성립한다는 것(확인 질문 '자유도가 2 인 문제에서 H 와 다른 보존량 G 를 하나 찾았다. 더 확인할 것은 무엇인가?')은 p.70 에, 준위집합의 접공간에서 형식이 0 이라는 것((2))은 p.71 에 있다."
  - ref: dunajski-integrable-systems
    loc: "1.2절, Definition 1.2.1, p.8; 진동자와 케플러 문제의 예, pp.13–14"
    checked: original
    note: "출처는 기울기가 모든 점에서 일차독립일 것을 요구한다. 이 요구로는 원점을 품은 조화 진동자가 빠진다. 출처는 p.13 에서 자유도가 1 이고 시각에 의존하지 않는 해밀턴계는 모두 적분가능하다고 적는다. (5)는 여기에 조건을 붙인 것이다. p.14 의 케플러 문제는 예시 '평면의 중심력'에서 퍼텐셜을 하나 정한 경우이다."
  - ref: brauner-analytical-mechanics
    loc: "6.2.4 소절, Example 6.12, pp.120–121; 문제 6.4, p.122"
    checked: original
    note: "출처는 중심력에서 각운동량의 세 성분이 보존된다는 것을 괄호로 보이고, 문제 6.4 에서 성분끼리의 괄호를 묻는다. 반례 '보존량이 둘 있어도 괄호가 0 이 아니면'의 사실이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, pp.245–246; 8.5절, 식 (8.89), Theorem 8.12, p.248"
    checked: original
    note: "출처는 함수로서 독립이고 서로 괄호가 0 인 보존량이 n 개 있는 계를 완전 적분가능계라 하고, 진동자 n 개를 예로 든다(예시 '진동자 n개'). Theorem 8.12 는 각운동량의 성분끼리는 괄호가 0 이 아니어서 그 크기의 제곱과 한 성분을 고르는데, 반례 '보존량이 둘 있어도 괄호가 0 이 아니면'의 선택과 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{D}$는 $\mathbb{R}^{2n}$의 [[open-set-in-metric-space|열린집합]]이다. $X_F$와 $\mathbb{J}$, 해밀턴 방정식은 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]], $\{F, G\}$는 [[poisson-bracket|푸아송 괄호]], $\omega_0$은 [[symplectic-matrix|심플렉틱 행렬]]의 것이고, 매끄럽다는 말은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 다양체와 접공간은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 것이다. $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$은 매끄럽고 $c \in \mathbb{R}^n$에 대하여
$$
M_c = \{x \in \mathcal{D} : f(x) = c\}
$$
로 쓴다. $f_1, \dots, f_n$의 그래디언트가 $x$에서 [[linear-independence|일차독립]]이면 $x$를 $f$의 정칙점이라 한다. 이것은 $f$를 사상으로 본 [[regular-value-of-a-smooth-map|정칙점]]의 뜻과 같다.

**완전 적분가능계.** $H : \mathcal{D} \to \mathbb{R}$가 매끄럽다고 하자. 다음 세 조건을 만족하는 $f$가 있을 때, 정확히 그때 $H$의 해밀턴 방정식을 **완전 적분가능계**(completely integrable system)라 하고 $f$를 그 **보존량의 조**라 한다.

- (a) 모든 $i$, $j$에서 $\{f_i, f_j\} = 0$이다.
- (b) 모든 $i$에서 $\{H, f_i\} = 0$이다.
- (c) $f$의 정칙점 전체의 집합은 $\mathcal{D}$에서 [[dense-subset|조밀]]하다.

$f_1 = H$이면 (b)는 (a)에서 나온다. 리만 적분이나 르베그 적분의 "적분가능"과는 다른 말이므로 "완전"을 늘 붙인다. 다음이 성립한다. (2)–(4)에서 $f$는 (a)를 만족한다. (c)는 (1)–(4)에서 가정하지 않는다.

1. ($n$개를 넘을 수 없다) $r$이 자연수이고 $F_1, \dots, F_r : \mathcal{D} \to \mathbb{R}$가 매끄러우며, 한 점 $x \in \mathcal{D}$에서 모든 괄호 $\{F_i, F_j\}$가 $0$이고 $\operatorname{grad} F_1(x), \dots, \operatorname{grad} F_r(x)$가 일차독립이면 $r \le n$이다.
2. (준위집합) $M_c$에 드는 $f$의 정칙점 전체의 집합을 $M_c^{\circ}$라 하자. $M_c^{\circ}$는 $M_c$에서 열린집합이고 $n$차원 다양체이다. $x \in M_c^{\circ}$이면 $X_{f_1}(x), \dots, X_{f_n}(x)$는 접공간 $T_xM_c^{\circ}$의 [[basis|기저]]이고, 모든 $v, w \in T_xM_c^{\circ}$에서 $\omega_0(v, w) = 0$이다.
3. (해밀턴 벡터장) $H$가 (b)를 만족하고 $x \in \mathcal{D}$가 $f$의 정칙점이면
   $$
   \begin{aligned}
   X_H(x) &= b_1X_{f_1}(x) + \cdots \\
   &\quad + b_nX_{f_n}(x)
   \end{aligned}
   $$
   인 $b \in \mathbb{R}^n$이 정확히 하나 있다.
4. (불변성) $M_c$와 $M_c^{\circ}$는 모든 $x' = X_{f_i}(x)$에 대하여 [[invariant-set-of-an-autonomous-system|불변]]이다. $H$가 (b)를 만족하면 $x' = X_H(x)$에 대해서도 불변이다.
5. ($n = 1$) $n = 1$이고 $H$가 $\mathcal{D}$에 포함된 어느 열린 공에서도 상수함수가 아니면, $H$의 해밀턴 방정식은 $f = H$를 보존량의 조로 하는 완전 적분가능계이다.
:::

:::english
Let $n$ be a natural number and $\mathcal{D}$ an open subset of $\mathbb{R}^{2n}$. The vector field $X_F$, the matrix $\mathbb{J}$, Hamilton's equations, the Poisson bracket $\{F, G\}$, the form $\omega_0$, smooth maps, manifolds and tangent spaces are as defined earlier. Let $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$ be smooth, and for $c \in \mathbb{R}^n$ write
$$
M_c = \{x \in \mathcal{D} : f(x) = c\}.
$$
If the gradients of $f_1, \dots, f_n$ are linearly independent at $x$, we call $x$ a regular point of $f$. This agrees with the notion of a regular point of $f$ as a map.

**Completely integrable systems.** Let $H : \mathcal{D} \to \mathbb{R}$ be smooth. Hamilton's equations for $H$ are called a **completely integrable system** exactly when there is an $f$ satisfying the following three conditions, and $f$ is then called a **complete set of commuting integrals** of the system.

- (a) $\{f_i, f_j\} = 0$ for all $i$, $j$.
- (b) $\{H, f_i\} = 0$ for all $i$.
- (c) The set of all regular points of $f$ is dense in $\mathcal{D}$.

If $f_1 = H$, then (b) follows from (a). The word is unrelated to integrability in the sense of Riemann or Lebesgue, so we always keep the word "completely". The following hold. In (2)–(4), $f$ satisfies (a). Condition (c) is not assumed in (1)–(4).

1. (No more than $n$) Let $r$ be a natural number and $F_1, \dots, F_r : \mathcal{D} \to \mathbb{R}$ smooth. If at one point $x \in \mathcal{D}$ all brackets $\{F_i, F_j\}$ vanish and $\operatorname{grad} F_1(x), \dots, \operatorname{grad} F_r(x)$ are linearly independent, then $r \le n$.
2. (Level sets) Let $M_c^{\circ}$ be the set of all regular points of $f$ in $M_c$. Then $M_c^{\circ}$ is open in $M_c$ and is an $n$-dimensional manifold. If $x \in M_c^{\circ}$, then $X_{f_1}(x), \dots, X_{f_n}(x)$ is a basis of the tangent space $T_xM_c^{\circ}$, and $\omega_0(v, w) = 0$ for all $v, w \in T_xM_c^{\circ}$.
3. (The Hamiltonian vector field) If $H$ satisfies (b) and $x \in \mathcal{D}$ is a regular point of $f$, then there is exactly one $b \in \mathbb{R}^n$ with
   $$
   \begin{aligned}
   X_H(x) &= b_1X_{f_1}(x) + \cdots \\
   &\quad + b_nX_{f_n}(x).
   \end{aligned}
   $$
4. (Invariance) $M_c$ and $M_c^{\circ}$ are invariant for every $x' = X_{f_i}(x)$. If $H$ satisfies (b), they are also invariant for $x' = X_H(x)$.
5. (The case $n = 1$) If $n = 1$ and $H$ is not constant on any open ball contained in $\mathcal{D}$, then Hamilton's equations for $H$ are a completely integrable system with $f = H$ as a complete set of commuting integrals.
:::

## 직관

자유도가 $n$이면 상태는 $2n$개의 수로 정해집니다. 보존량을 하나 알 때마다 해가 움직일 수 있는 차원이 하나 줄어듭니다. 그렇다면 $2n - 1$개를 알아야 해의 자취가 곡선으로 정해질 것 같습니다. 해밀턴계에서는 $n$개면 충분합니다. 보존량 하나가 대칭 하나를 함께 가져오기 때문입니다.

$f_i$가 보존량이면 $X_{f_i}$의 흐름은 해를 해로 옮깁니다. 보존량끼리의 괄호가 $0$이면 이 흐름들은 서로 교환하고, 모두 $M_c$ 안에 머뭅니다. $n$차원인 $M_c$ 위에 서로 교환하는 $n$개의 방향이 생기는 셈입니다. (2)는 이 방향들이 접공간을 꽉 채운다는 것을, (3)은 $X_H$도 그 방향들의 일차결합이라는 것을 말합니다.

(1)은 $n$이 우연한 수가 아님을 보여 줍니다. 괄호가 $0$이라는 것은 $X_{F_i}$들이 $\omega_0$에 관해 서로 수직이라는 뜻인데, $2n$차원에서 이런 벡터가 생성하는 부분공간의 차원은 $n$이 가장 큽니다. 그 최대를 채운 것이 완전 적분가능계입니다.

조건 (c)가 "모든 점에서"가 아닌 까닭은 평형점 때문입니다. $H$의 평형점에서는 $\operatorname{grad} H = 0$이므로 모든 점에서 독립이기를 요구하면 진동자조차 빠집니다.

## 성질의 증명

:::remark[성질의 증명]
$V$가 $\mathbb{R}^{2n}$의 [[dimension-of-subspace|부분공간]]일 때 $\mathbb{J}V = \{\mathbb{J}v : v \in V\}$로 쓴다. $\mathbb{J}$는 가역이므로 $\dim \mathbb{J}V = \dim V$이다. 푸아송 괄호의 (1)에 의해 $\{F, G\} = \langle X_F, \mathbb{J}X_G \rangle = \omega_0(X_F, X_G)$이고, $X_F = \mathbb{J}\operatorname{grad} F$이므로 그래디언트들이 일차독립인 것과 해밀턴 벡터장들이 일차독립인 것은 같은 말이다.

**(1)** $V = \operatorname{span}(X_{F_1}(x), \dots, X_{F_r}(x))$라 하자. $\dim V = r$이다. 모든 $i$, $j$에서 $\langle X_{F_i}(x), \mathbb{J}X_{F_j}(x) \rangle = 0$이므로 $\mathbb{J}V \subseteq V^\perp$이다. [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $r = \dim \mathbb{J}V \le 2n - r$이고 $r \le n$이다.

**(2)** $\mathcal{D}$는 $2n$차원 다양체이고 $f$의 정칙점은 $f : \mathcal{D} \to \mathbb{R}^n$의 전미분이 전사인 점, 곧 그래디언트를 행으로 하는 행렬의 [[rank-and-nullity|계수]]가 $n$인 점이다. [[preimage-of-a-regular-value|정칙값의 역상]]의 (4)에 의해 $M_c^{\circ}$는 $M_c$에서 열린집합이고 $n$차원 다양체이며, $T_xM_c^{\circ}$는 모든 $i$에서 $\langle \operatorname{grad} f_i(x), v \rangle = 0$인 $v$ 전체이다. 푸아송 괄호의 (1)에 의해 $\langle \operatorname{grad} f_i, X_{f_j} \rangle = \{f_i, f_j\} = 0$이므로 $X_{f_j}(x) \in T_xM_c^{\circ}$이다. 이 $n$개는 일차독립이고 $\dim T_xM_c^{\circ} = n$이므로 기저이다. $\omega_0(X_{f_i}(x), X_{f_j}(x)) = 0$이므로 접공간 위에서 $\omega_0$은 $0$이다.

**(3)** $V = \operatorname{span}(X_{f_1}(x), \dots, X_{f_n}(x))$라 하자. (1)의 증명에서 $\mathbb{J}V \subseteq V^\perp$이고 두 차원이 모두 $n$이므로 $\mathbb{J}V = V^\perp$이다. (b)에 의해 모든 $i$에서
$$
\begin{aligned}
\langle X_H(x), \mathbb{J}X_{f_i}(x) \rangle &= \{H, f_i\}(x) \\
&= 0
\end{aligned}
$$
이므로 $X_H(x) \in (\mathbb{J}V)^\perp = (V^\perp)^\perp = V$이다. 마지막 등식은 직교 여공간의 (5)이다. 기저에 관한 표현은 하나뿐이다.

**(4)** $F$가 $f_1, \dots, f_n$이나 (b)를 만족하는 $H$ 가운데 하나라 하자. 모든 $i$에서 $\{f_i, F\} = 0$이므로 $f_i$는 $x' = X_F(x)$의 제일적분이고([[first-integrals-and-hamiltonian-symmetry|제일적분과 해밀토니안의 대칭]]의 (1)), 해를 따라 $f$의 값이 일정하다. 따라서 $M_c$는 불변이다. $\varphi_t$가 $x' = X_F(x)$의 시각 $t$의 사상이고 $x$에서 정의되면 [[hamiltonian-flow-is-canonical|해밀턴 흐름은 정준변환]]의 (3)의 (ii)에 의해 $D\varphi_t(x)X_{f_i}(x) = X_{f_i}(\varphi_t(x))$이다. $[D\varphi_t(x)]$는 심플렉틱 행렬이므로 가역이다. $x$가 정칙점이면 $X_{f_i}(x)$들이 일차독립이고 그 상도 일차독립이므로 $\varphi_t(x)$는 정칙점이다. 곧 $M_c^{\circ}$도 불변이다.

**(5)** $f = H$이면 (a)와 (b)는 $\{H, H\} = 0$이다. $n = 1$이면 정칙점은 $\operatorname{grad} H(x) \ne 0$인 점이다. 정칙점의 집합이 조밀하지 않으면 $\operatorname{grad} H$가 모든 점에서 $0$인 열린 공이 $\mathcal{D}$에 포함되고, [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]에 의해 $H$는 그 공에서 상수함수이다. 이것은 가정에 어긋난다.
:::

## 예시와 반례

:::example[진동자 n개]
$\nu_1, \dots, \nu_n$이 양수이고 $f_i = \tfrac{1}{2}(p_i^2 + \nu_i^2q_i^2)$, $H = f_1 + \cdots + f_n$이라 합시다. (a)와 (b)가 성립하고, 정칙점은 모든 $i$에서 $(q_i, p_i) \ne (0, 0)$인 점입니다. 이런 점은 조밀하므로 완전 적분가능계입니다. $c_i > 0$이면 $M_c$는 타원 $n$개의 곱이고 모든 점이 정칙점입니다. 어떤 $c_i$가 $0$이면 $M_c$의 점은 모두 정칙점이 아닙니다.
:::

:::example[평면의 중심력]
$n = 2$이고 $\mathcal{D}$가 $q \ne 0$인 $(q, p)$ 전체이며, $U$가 양수에서 매끄러운 함수라 합시다. $H = \tfrac{1}{2}\lVert p \rVert^2 + U(\lVert q \rVert)$와 $\ell = q_1p_2 - q_2p_1$을 $f$의 두 성분으로 둡니다. $H$는 회전으로 바뀌지 않으므로 $\{H, \ell\} = 0$입니다. $X_\ell = (-q_2, q_1, -p_2, p_1)$은 $q \ne 0$이므로 $0$이 아닙니다. $X_H$가 $X_\ell$의 실수배이면 앞의 두 성분에서 $p$는 $(-q_2, q_1)$의 실수배이고 $\langle q, p \rangle = 0$입니다. 따라서 $\langle q, p \rangle \ne 0$인 점은 모두 정칙점이고, 이런 점은 조밀합니다. 평면의 중심력은 퍼텐셜이 무엇이든 완전 적분가능계입니다.
:::

:::counterexample[보존량이 둘 있어도 괄호가 0 이 아니면]
$\mathbb{R}^6$에서 $H = \tfrac{1}{2}\lVert p \rVert^2 + U(\lVert q \rVert)$이고 $\mathbf{L} = q \times p$이면 $L_1$, $L_2$, $L_3$은 모두 보존량이지만 $\{L_1, L_2\} = L_3$입니다([[angular-momentum-brackets|각운동량과 케플러 보존량의 괄호]]의 (1)). 그래서 $(L_1, L_2, L_3)$은 자유도 $3$인 이 문제의 보존량의 조가 아닙니다. 조건 (a)를 맞추려면 $(H, \lVert \mathbf{L} \rVert^2, L_3)$처럼 고릅니다. 같은 항목의 (3)에 의해 이 셋의 괄호는 모두 $0$입니다.
:::

:::counterexample[같은 함수를 두 번 세면]
$n = 2$이고 $H = \tfrac{1}{2}\lVert p \rVert^2$, $f_1 = H$, $f_2 = H^2$이면 (a)와 (b)가 성립합니다. 그러나 $\operatorname{grad} f_2 = 2H\operatorname{grad} H$이므로 정칙점이 하나도 없습니다. (c)는 이런 헛된 셈을 막습니다. $f_2$를 $p_2$로 바꾸면 $\operatorname{grad} H = (0, 0, p_1, p_2)$와 $\operatorname{grad} p_2 = (0, 0, 0, 1)$은 $p_1 \ne 0$일 때 독립이므로 완전 적분가능계입니다.
:::

## 확인 질문

:::check[n = 1 이고 H 가 상수함수이면 완전 적분가능계인가?]
그렇습니다. $\mathcal{D}$ 전체에서 $f_1 = p_1$로 두면 (a)와 (b)가 성립하고 모든 점이 정칙점입니다. (5)는 $f = H$로 둘 수 있는 충분조건을 말할 뿐이고, $H$가 상수인 공이 있으면 완전 적분가능계가 아니라고 말하지 않습니다.
:::

:::check[자유도가 2 인 문제에서 H 와 다른 보존량 G 를 하나 찾았다. 더 확인할 것은 무엇인가?]
$G$가 보존량이므로 $\{G, H\} = 0$은 이미 압니다. 남은 것은 (c), 곧 $\operatorname{grad} H$와 $\operatorname{grad} G$가 일차독립인 점이 조밀한지입니다. 자유도가 $3$이면 보존량이 하나 더 있어야 하고 새 보존량과 $G$의 괄호가 $0$인지도 따로 확인해야 합니다.
:::
