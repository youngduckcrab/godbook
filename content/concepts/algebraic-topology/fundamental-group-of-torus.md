---
title: 원환면의 기본군
title_en: The Fundamental Group of the Torus
aliases: [π₁(𝕋 × 𝕋) ≅ ℤ × ℤ, 원환면의 기본군은 ℤ × ℤ, 원환면과 원은 위상동형이 아니다, ℤ × ℤ 는 순환군이 아니다, fundamental group of the torus, pi_1 of the torus is Z x Z]
kind: theorem
field: algebraic-topology
msc: ["55Q05"]
level: undergrad
summary: 원환면 𝕋 × 𝕋 의 (1, 1) 에서의 닫힌 연속 경로의 경로류에 두 성분의 0 둘레의 감는 수의 짝을 대응시키는 함수는 기본군에서 ℤ × ℤ 로 가는 동형사상이고, 그 역은 (m, n) 을 η_m 과 η_n 을 짝지은 닫힌 연속 경로의 경로류로 보낸다. ℤ × ℤ 는 순환군이 아니므로 원환면은 원과도, 원점을 뺀 복소평면과도 호모토피 동치가 아니고, 따라서 위상동형도 아니다.
requires: [set, function, cartesian-product, function-composition, injective-surjective-bijective, inverse-function, real-number-arithmetic, interval, complex-number, complex-field, unit-circle-parametrization, topological-space, continuous-map, homeomorphism, product-topology, circle-from-interval, torus, continuous-path, path-homotopy, homotopy-is-an-equivalence-relation, fundamental-group, induced-homomorphism, simply-connected-space, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, fundamental-group-of-a-product, fundamental-group-of-circle, winding-number, punctured-plane-not-simply-connected, group, group-homomorphism, group-isomorphism, number-groups, power-in-a-group, cyclic-subgroup, external-direct-product, direct-product-of-cyclic-groups]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, Proposition product-fundamental-group (content/homotopy.tex:280–286); Covering spaces and fundamental groups of spheres 소절, Theorem fundamental-group-of-spheres 뒤의 Corollary (content/homotopy.tex:306–312); exercises.tex 의 Set #4, 연습문제 4.8 (150); n-torus 의 정의, content/homeomorphisms.tex:238"
    checked: original
    note: "출처는 n-torus Tⁿ 을 S¹ 을 n 번 곱한 곱공간으로 정의하고(homeomorphisms.tex:238), Theorem fundamental-group-of-spheres 뒤의 Corollary(306–312)에서 Sⁿ ≃ Tᵐ 인 것이 정확히 n = m = 1 일 때라고 진술한다. 그 증명은 Proposition product-fundamental-group 으로 π₁(Tᵐ) 이 ℤ 를 m 번 곱한 것이라 하고, m > 1 이면 ℤᵐ 이 ℤ 와 동형이 아니라는 것을 증명 없이 쓴다. 이 항목은 m = 2 만 다루고, 그 동형이 아니라는 것을 (5)에서 ℤ × ℤ 가 순환군이 아니라는 것으로 증명한다. 이 항목의 (2)는 출처가 동형사상을 적지 않는 Proposition product-fundamental-group(증명은 연습문제 4.8)을 원의 기본군과 합쳐 동형사상을 감는 수로 적은 것이다. 출처의 원 S¹ 은 이 사이트의 𝕋 이고, 원환면은 위상수학 2 의 torus 항목처럼 𝕋 × 𝕋 이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절, Corollary 1.8 과 증명 (cc.tex:424–441, p. 3); 3절 The fundamental group of the circle, spheres, and lense spaces, Theorem 3.1 (p. 8); 4.1절 Fundamental groups of knot and link complements 의 첫 문단 (cc.tex:1647–1653, p. 14)"
    checked: original
    note: "출처 Corollary 1.8 은 사영 p_X, p_Y 가 유도한 (p_X)_* × (p_Y)_* 가 π₁(X × Y) 에서 π₁(X) × π₁(Y) 로의 동형사상이라고 진술하고, Theorem 3.1 은 n 을 [ω_n] 으로 보내는 함수가 ℤ 에서 π₁(S¹, 1) 로의 동형사상이라고 진술한다. 이 항목의 (2)는 이 둘을 X = Y = 𝕋 에서 합친 것이다(출처의 ω_n 이 이 사이트의 η_n 이다). 4.1절 첫 문단은 서로 얽힌 두 원의 여공간이 (S¹ × S¹) ∨ S² 로 변형 수축되고 그 기본군이 ℤ × ℤ 이며, 얽히지 않은 두 원의 여공간의 기본군 ℤ ∗ ℤ 와 달라 두 여공간이 위상동형이 아니라고 적는다. 기본군이 다르다는 것으로 위상동형이 아님을 보이는 점이 이 항목의 (6)과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
원 $\mathbb{T}$와 그 곱은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 원환면 $\mathbb{T} \times \mathbb{T}$와 그 위상은 [[torus|원환면]]의 것이다. 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 짝지은 연속 경로는 [[fundamental-group-of-a-product|곱공간의 기본군]]의 것이고, 닫힌 연속 경로 $\eta_n$과 들어올림 대응 $\phi_0$은 [[fundamental-group-of-circle|원의 기본군]]의 것이며, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 단일연결 공간은 [[simply-connected-space]], 호모토피 동치는 [[homotopy-equivalence]], 위상동형사상은 [[homeomorphism]]의 것이다. 군의 직곱 $\mathbb{Z} \times \mathbb{Z}$는 [[external-direct-product|두 군의 직곱]]으로 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]])를 두 번 곱한 군이고 덧셈 표기로 쓴다. 순환군은 [[cyclic-subgroup|순환 부분군]]의 것이고, 동형사상과 $\cong$은 [[group-isomorphism|군 동형사상]]의 것이다.

**성분.** $\mathbb{T} \times \mathbb{T}$의 연속 경로 $\gamma$에 대하여, $s \in [0, 1]$에서의 값 $\gamma(s)$의 첫째 성분과 둘째 성분을 각각 $\gamma_1(s)$, $\gamma_2(s)$로 쓴다. 곧 $\gamma(s) = (\gamma_1(s), \gamma_2(s))$이다. 함수 $\gamma_1, \gamma_2 : [0, 1] \to \mathbb{T}$를 $\gamma$의 **성분**이라 한다.

**닫힌 연속 경로 $\eta_{m,n}$.** 정수 $m$, $n$마다 $\eta_m$과 $\eta_n$을 짝지은 연속 경로, 곧 $s \in [0, 1]$에서의 값이
$$
\eta_{m,n}(s) = (\eta_m(s), \eta_n(s))
$$
인 함수 $\eta_{m,n} : [0, 1] \to \mathbb{T} \times \mathbb{T}$를 둔다. 기호 $\eta_{m,n}$은 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다.

1. (성분과 $\eta_{m,n}$)
   - (i) $\gamma$가 $(1, 1)$에서의 $\mathbb{T} \times \mathbb{T}$의 닫힌 연속 경로이면 $\gamma_1$과 $\gamma_2$는 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\gamma$는 $\gamma_1$과 $\gamma_2$를 짝지은 연속 경로이다. $\gamma_1$, $\gamma_2$를 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 보면 $W(\gamma_1, 0)$과 $W(\gamma_2, 0)$이 정해지고, $W(\gamma_1, 0) = \phi_0([\gamma_1])$, $W(\gamma_2, 0) = \phi_0([\gamma_2])$이다.
   - (ii) 모든 정수 $m$, $n$에서 $\eta_{m,n}$은 $(1, 1)$에서의 $\mathbb{T} \times \mathbb{T}$의 닫힌 연속 경로이고, 그 성분은 $\eta_m$과 $\eta_n$이다.
2. (동형사상) $(1, 1)$에서의 닫힌 연속 경로 $\gamma$에 대하여
   $$
   \Lambda([\gamma]) = \bigl(W(\gamma_1, 0),\ W(\gamma_2, 0)\bigr)
   $$
   로 정한 함수 $\Lambda : \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \to \mathbb{Z} \times \mathbb{Z}$가 있다. 곧 오른쪽은 $\gamma$를 경로류 $[\gamma]$ 안에서 어떻게 골라도 같다. $\Lambda$는 군 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$에서 군 $\mathbb{Z} \times \mathbb{Z}$로의 동형사상이고, 그 역함수는 $(m, n)$을 $[\eta_{m,n}]$으로 보낸다. 따라서 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \cong \mathbb{Z} \times \mathbb{Z}$이다. 기호 $\Lambda$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.
3. (경로류의 판정과 대표)
   - (i) $(1, 1)$에서의 두 닫힌 연속 경로 $\gamma$, $\delta$가 $\mathbb{T} \times \mathbb{T}$에서 경로 호모토픽인 것은 정확히 $W(\gamma_1, 0) = W(\delta_1, 0)$이고 $W(\gamma_2, 0) = W(\delta_2, 0)$일 때이다.
   - (ii) $(1, 1)$에서의 닫힌 연속 경로 $\gamma$는 $(m, n) = \Lambda([\gamma])$에 대한 $\eta_{m,n}$과 경로 호모토픽이고, 정수의 쌍 $(m', n')$이 이것과 다르면 $\eta_{m',n'}$과는 경로 호모토픽이 아니다.
   - (iii) 모든 정수 $m$, $n$, $m'$, $n'$에서 $[\eta_{m,n}][\eta_{m',n'}] = [\eta_{m+m',\,n+n'}]$이다. $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$은 아벨군이다.
4. (다른 밑점) 모든 $(z, w) \in \mathbb{T} \times \mathbb{T}$에서 $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w)) \cong \mathbb{Z} \times \mathbb{Z}$이다.
5. ($\mathbb{Z} \times \mathbb{Z}$는 순환군이 아니다) 군 $\mathbb{Z} \times \mathbb{Z}$는 순환군이 아니다. 따라서 $\mathbb{Z} \times \mathbb{Z}$와 $(\mathbb{Z}, +)$는 동형이 아니다.
6. (원, 원점을 뺀 평면과의 구별)
   - (i) 모든 $(z, w) \in \mathbb{T} \times \mathbb{T}$와 모든 $u \in \mathbb{T}$, $v \in \mathbb{C} - \{0\}$에서 $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w))$는 $\pi_1(\mathbb{T}, u)$와도, $\pi_1(\mathbb{C} - \{0\}, v)$와도 동형이 아니다. 여기서 $\mathbb{C} - \{0\}$에는 $\mathbb{C}$의 거리위상의 부분공간 위상을 준다.
   - (ii) $\mathbb{T} \times \mathbb{T}$는 $\mathbb{T}$와도, $\mathbb{C} - \{0\}$과도 호모토피 동치가 아니다. 따라서 $\mathbb{T} \times \mathbb{T}$는 $\mathbb{T}$와도, $\mathbb{C} - \{0\}$과도 위상동형이 아니다.
   - (iii) $\mathbb{T} \times \mathbb{T}$는 단일연결 공간이 아니다.
:::

:::english
The circle $\mathbb{T}$ and its multiplication are as in the entry on the parametrization of $\mathbb{T}$, and the torus $\mathbb{T} \times \mathbb{T}$ with its topology is as in the entry on the torus. Paths are as in the entry on paths; "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies; loops and the fundamental group $\pi_1(X, x_0)$ as in the entry on the fundamental group. Paired paths are as in the entry on the fundamental group of a product; the loops $\eta_n$ and the lifting correspondence $\phi_0$ as in the entry on the fundamental group of the circle; the winding number $W(\gamma, a)$ as in the entry on winding numbers. Simply connected spaces, homotopy equivalence and homeomorphisms are as in the corresponding entries. The direct product $\mathbb{Z} \times \mathbb{Z}$ is the direct product of two copies of the group $(\mathbb{Z}, +)$, written additively. Cyclic groups are as in the entry on cyclic subgroups, and isomorphisms and $\cong$ as in the entry on group isomorphisms.

**Components.** For a path $\gamma$ in $\mathbb{T} \times \mathbb{T}$, write $\gamma_1(s)$ and $\gamma_2(s)$ for the first and second coordinates of $\gamma(s)$, $s \in [0, 1]$; that is, $\gamma(s) = (\gamma_1(s), \gamma_2(s))$. The functions $\gamma_1, \gamma_2 : [0, 1] \to \mathbb{T}$ are called the **components** of $\gamma$.

**The loops $\eta_{m,n}$.** For integers $m$, $n$, let $\eta_{m,n} : [0, 1] \to \mathbb{T} \times \mathbb{T}$ be the paired path of $\eta_m$ and $\eta_n$, that is, the function with value
$$
\eta_{m,n}(s) = (\eta_m(s), \eta_n(s))
$$
at $s \in [0, 1]$. The symbol $\eta_{m,n}$ has this meaning in this entry and wherever it is cited.

The following hold.

1. (Components and $\eta_{m,n}$)
   - (i) If $\gamma$ is a loop in $\mathbb{T} \times \mathbb{T}$ based at $(1, 1)$, then $\gamma_1$ and $\gamma_2$ are loops in $\mathbb{T}$ based at $1$, and $\gamma$ is the paired path of $\gamma_1$ and $\gamma_2$. Regarding $\gamma_1$, $\gamma_2$ as paths in $\mathbb{C}$ with values in $\mathbb{T} \subseteq \mathbb{C}$, the numbers $W(\gamma_1, 0)$ and $W(\gamma_2, 0)$ are defined, and $W(\gamma_1, 0) = \phi_0([\gamma_1])$, $W(\gamma_2, 0) = \phi_0([\gamma_2])$.
   - (ii) For all integers $m$, $n$, $\eta_{m,n}$ is a loop in $\mathbb{T} \times \mathbb{T}$ based at $(1, 1)$ whose components are $\eta_m$ and $\eta_n$.
2. (Isomorphism) There is a function $\Lambda : \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \to \mathbb{Z} \times \mathbb{Z}$ given, for loops $\gamma$ based at $(1, 1)$, by
   $$
   \Lambda([\gamma]) = \bigl(W(\gamma_1, 0),\ W(\gamma_2, 0)\bigr);
   $$
   that is, the right-hand side does not depend on the choice of $\gamma$ in the path class $[\gamma]$. $\Lambda$ is an isomorphism from the group $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$ to the group $\mathbb{Z} \times \mathbb{Z}$, and its inverse sends $(m, n)$ to $[\eta_{m,n}]$. Hence $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \cong \mathbb{Z} \times \mathbb{Z}$. The symbol $\Lambda$ has this meaning in this entry and wherever it is cited.
3. (Deciding path classes; representatives)
   - (i) Two loops $\gamma$, $\delta$ based at $(1, 1)$ are path homotopic in $\mathbb{T} \times \mathbb{T}$ exactly when $W(\gamma_1, 0) = W(\delta_1, 0)$ and $W(\gamma_2, 0) = W(\delta_2, 0)$.
   - (ii) A loop $\gamma$ based at $(1, 1)$ is path homotopic to $\eta_{m,n}$ for $(m, n) = \Lambda([\gamma])$, and it is not path homotopic to $\eta_{m',n'}$ for any pair of integers $(m', n')$ different from this one.
   - (iii) For all integers $m$, $n$, $m'$, $n'$, $[\eta_{m,n}][\eta_{m',n'}] = [\eta_{m+m',\,n+n'}]$. The group $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$ is abelian.
4. (Other base points) For every $(z, w) \in \mathbb{T} \times \mathbb{T}$, $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w)) \cong \mathbb{Z} \times \mathbb{Z}$.
5. ($\mathbb{Z} \times \mathbb{Z}$ is not cyclic) The group $\mathbb{Z} \times \mathbb{Z}$ is not cyclic. Hence $\mathbb{Z} \times \mathbb{Z}$ is not isomorphic to $(\mathbb{Z}, +)$.
6. (Distinguishing from the circle and the punctured plane)
   - (i) For all $(z, w) \in \mathbb{T} \times \mathbb{T}$, all $u \in \mathbb{T}$ and all $v \in \mathbb{C} - \{0\}$, the group $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w))$ is isomorphic neither to $\pi_1(\mathbb{T}, u)$ nor to $\pi_1(\mathbb{C} - \{0\}, v)$. Here $\mathbb{C} - \{0\}$ carries the subspace topology of the metric topology of $\mathbb{C}$.
   - (ii) $\mathbb{T} \times \mathbb{T}$ is homotopy equivalent neither to $\mathbb{T}$ nor to $\mathbb{C} - \{0\}$. Hence $\mathbb{T} \times \mathbb{T}$ is homeomorphic neither to $\mathbb{T}$ nor to $\mathbb{C} - \{0\}$.
   - (iii) $\mathbb{T} \times \mathbb{T}$ is not simply connected.
:::

## 직관

원환면은 도넛의 겉면입니다. 그 위의 점은 "도넛을 둘러 가는 방향의 각"과 "도넛의 굵기를 둘러 가는 방향의 각"의 짝이고, 닫힌 연속 경로는 두 방향으로 각각 몇 바퀴를 도는지로 가려집니다. [[fundamental-group-of-a-product|곱공간의 기본군]]이 말하듯 곱공간에서 경로를 줄이는 일은 두 성분에서 따로 줄이는 일이므로, 두 바퀴 수의 짝 $(m, n)$이 경로류를 정하고 어떤 짝이든 나타납니다. 바퀴 수는 성분마다 감는 수로 읽습니다.

이 짝은 원 하나의 바퀴 수 하나로 줄일 수 없습니다. 정수의 짝 $(1, 0)$과 $(0, 1)$을 한 원소의 정수배로 함께 나타낼 수 없다는 것((5))이 그 까닭이고, 그래서 원환면은 원과 기본군이 달라 위상동형이 아닙니다. 원과 원환면은 둘 다 연결이고 경로연결이며 콤팩트여서, 이 세 성질만 보아서는 둘을 가를 수 없습니다.

## 증명

:::idea
곱공간의 기본군의 동형사상 다음에 원의 기본군의 동형사상 $\phi_0$을 성분마다 쓰면 $\Lambda$가 된다. $\mathbb{Z} \times \mathbb{Z}$가 순환군이 아니라는 것은 $(1, 0)$과 $(0, 1)$을 같은 원소의 배수로 쓰면 $1 = 0$이 나온다는 것으로 보인다.
:::

:::hint
$X = Y = \mathbb{T}$인 곱공간의 기본군의 (3)의 $\Phi$에서 $(p_X)_*([\gamma])$와 $(p_Y)_*([\gamma])$가 무엇인지 적어 보세요.
:::

:::hint
$(1, 0) = k \cdot (a, b)$이고 $(0, 1) = l \cdot (a, b)$이면 $ka = 1$, $kb = 0$, $la = 0$, $lb = 1$입니다. $(ka)(lb)$와 $(kb)(la)$를 비교해 보세요.
:::

:::proof
아래에서 "곱 (3)"처럼 쓴 것은 [[fundamental-group-of-a-product|곱공간의 기본군]]의 번호이고, "원 (4)"는 [[fundamental-group-of-circle|원의 기본군]]의, "감는 수 (4)"는 [[winding-number|감는 수]]의, "직곱 (6)"은 [[external-direct-product|두 군의 직곱]]의, "동형 (2)"는 [[group-isomorphism|군 동형사상]]의 번호이다. 곱공간의 기본군의 $X$, $Y$를 둘 다 $\mathbb{T}$로 두면 그 사영 $p_X$, $p_Y$는 각각 첫째 성분과 둘째 성분으로 가는 사영이므로, $\mathbb{T} \times \mathbb{T}$의 연속 경로 $\gamma$에 대하여 $p_X \circ \gamma = \gamma_1$이고 $p_Y \circ \gamma = \gamma_2$이다.

**(1).** (i) 곱 (1)의 (i)에 의해 $\gamma_1 = p_X \circ \gamma$와 $\gamma_2 = p_Y \circ \gamma$는 $\mathbb{T}$의 연속 경로이고 $\gamma$는 둘을 짝지은 연속 경로이다. $\gamma(0) = \gamma(1) = (1, 1)$이므로 [[cartesian-product|순서쌍과 곱집합]]에 의해 $\gamma_1(0) = \gamma_1(1) = 1$이고 $\gamma_2(0) = \gamma_2(1) = 1$이다. 따라서 둘은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이다. 감는 수 (4)에 의해, 값이 모두 $\mathbb{T}$에 들고 $\gamma_j(0) = 1$인 $\gamma_j$($j = 1, 2$)에서 $0$은 그 상에 들지 않고 $W(\gamma_j, 0) = \phi_0([\gamma_j])$이다.

(ii) 원 (1)에 의해 $\eta_m$, $\eta_n$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이다. 곱 (1)의 (ii)에 의해 둘을 짝지은 $\eta_{m,n}$은 $(1, 1)$에서 $(1, 1)$로 가는 연속 경로이고 $p_X \circ \eta_{m,n} = \eta_m$, $p_Y \circ \eta_{m,n} = \eta_n$이다.

**(2).** 곱 (3)을 $X = Y = \mathbb{T}$, $x_0 = y_0 = 1$에 쓰면
$$
\begin{aligned}
\Phi : {} &\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \\
&\to \pi_1(\mathbb{T}, 1) \times \pi_1(\mathbb{T}, 1)
\end{aligned}
$$
는 동형사상이다. 원 (3)에 의해 $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$는 동형사상이므로, 직곱 (6)에 의해 $(a, b)$를 $(\phi_0(a), \phi_0(b))$로 보내는 함수 $\psi : \pi_1(\mathbb{T}, 1) \times \pi_1(\mathbb{T}, 1) \to \mathbb{Z} \times \mathbb{Z}$는 동형사상이다. 동형 (2)에 의해 합성 $\psi \circ \Phi$는 동형사상이다.

$\gamma$가 $(1, 1)$에서의 닫힌 연속 경로이면 [[induced-homomorphism|유도 준동형]]의 정의에 의해 $(p_X)_*([\gamma]) = [p_X \circ \gamma] = [\gamma_1]$이고 $(p_Y)_*([\gamma]) = [\gamma_2]$이므로, (1)의 (i)에 의해
$$
\begin{aligned}
(\psi \circ \Phi)([\gamma]) &= \bigl(\phi_0([\gamma_1]), \phi_0([\gamma_2])\bigr) \\
&= \bigl(W(\gamma_1, 0), W(\gamma_2, 0)\bigr)
\end{aligned}
$$
이다. $\psi \circ \Phi$는 함수이므로 이 값은 $[\gamma]$에만 따르고, $\Lambda = \psi \circ \Phi$이다. 따라서 $\Lambda$는 동형사상이다.

역함수: 정수 $m$, $n$에 대하여 원 (4)에 의해 $\phi_0^{-1}(m) = [\eta_m]$, $\phi_0^{-1}(n) = [\eta_n]$이므로 $\psi^{-1}(m, n) = ([\eta_m], [\eta_n])$이다. 곱 (3)에 의해 $\Phi^{-1}([\eta_m], [\eta_n])$은 $\eta_m$과 $\eta_n$을 짝지은 연속 경로의 경로류, 곧 $[\eta_{m,n}]$이다. 따라서 $\Lambda^{-1}(m, n) = \Phi^{-1}(\psi^{-1}(m, n)) = [\eta_{m,n}]$이다.

**(3).** (i) [[fundamental-group|기본군]]의 (1)에 의해 $\gamma$가 $\delta$와 경로 호모토픽인 것은 정확히 $[\gamma] = [\delta]$일 때이고, $\Lambda$가 단사이므로 이것은 정확히 $\Lambda([\gamma]) = \Lambda([\delta])$일 때, 곧 [[cartesian-product|순서쌍과 곱집합]]에 의해 두 성분의 감는 수가 각각 같을 때이다.

(ii) $(m, n) = \Lambda([\gamma])$이면 (2)에 의해 $[\gamma] = \Lambda^{-1}(m, n) = [\eta_{m,n}]$이므로 기본군 (1)에 의해 $\gamma$는 $\eta_{m,n}$과 경로 호모토픽이다. $\gamma$가 $\eta_{m',n'}$과도 경로 호모토픽이면 $[\gamma] = [\eta_{m',n'}]$이므로 $(m, n) = \Lambda([\gamma]) = \Lambda([\eta_{m',n'}]) = (m', n')$이다.

(iii) $\Lambda^{-1}$은 [[group-isomorphism|군 동형사상]]의 (1)에 의해 준동형이므로
$$
\begin{aligned}
&[\eta_{m,n}][\eta_{m',n'}] \\
&\quad = \Lambda^{-1}(m, n)\,\Lambda^{-1}(m', n') \\
&\quad = \Lambda^{-1}(m + m', n + n') \\
&\quad = [\eta_{m+m',\,n+n'}]
\end{aligned}
$$
이다. 둘째 등호의 $(m, n) + (m', n') = (m + m', n + n')$은 직곱 (1)의 덧셈 표기이다. [[number-groups|수로 이루어진 군]]의 (1)에 의해 $(\mathbb{Z}, +)$는 아벨군이므로 직곱 (7)에 의해 $\mathbb{Z} \times \mathbb{Z}$는 아벨군이고, 동형 (3)의 (i)에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$도 아벨군이다.

**(4).** 곱 (3)에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w)) \cong \pi_1(\mathbb{T}, z) \times \pi_1(\mathbb{T}, w)$이다. 원 (6)에 의해 $\pi_1(\mathbb{T}, z) \cong \mathbb{Z}$, $\pi_1(\mathbb{T}, w) \cong \mathbb{Z}$이므로 직곱 (6)에 의해 $\pi_1(\mathbb{T}, z) \times \pi_1(\mathbb{T}, w) \cong \mathbb{Z} \times \mathbb{Z}$이다. 동형 (2)의 추이에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w)) \cong \mathbb{Z} \times \mathbb{Z}$이다.

**(5).** $\mathbb{Z} \times \mathbb{Z}$가 순환군이라 하자. [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $\mathbb{Z} \times \mathbb{Z} = \langle (a, b) \rangle$인 원소 $(a, b)$가 있고, 같은 항목의 (5)에 의해 $\mathbb{Z} \times \mathbb{Z}$의 모든 원소는 어떤 정수 $k$에 대한 $k \cdot (a, b)$이다. 직곱 (2)를 덧셈 표기로 읽으면 $k \cdot (a, b) = (k \cdot a, k \cdot b)$이고, [[power-in-a-group|군의 거듭제곱]]의 (6)에 의해 $k \cdot a = ka$, $k \cdot b = kb$는 정수의 곱이다. 따라서 $(1, 0) = (ka, kb)$, $(0, 1) = (la, lb)$인 정수 $k$, $l$이 있고, 순서쌍의 같음에 의해
$$
ka = 1, \quad kb = 0, \quad la = 0, \quad lb = 1
$$
이다. [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 이 정수들의 곱은 실수의 곱으로 계산해도 같다. (K1)과 (K2)에 의해
$$
(ka)(lb) = k\,l\,a\,b = (kb)(la)
$$
이다(곱하는 순서와 묶는 방식을 바꾼 것이다). 왼쪽은 $1 \cdot 1 = 1$((K4))이고 오른쪽은 $0 \cdot 0 = 0$((K9))이므로 $1 = 0$이 되어 (K4)의 $0 \ne 1$에 어긋난다. 따라서 $\mathbb{Z} \times \mathbb{Z}$는 순환군이 아니다.

순환 부분군 (6)에 의해 $(\mathbb{Z}, +)$는 순환군이므로, 동형 (3)의 (ii)에 의해 $\mathbb{Z} \times \mathbb{Z}$는 $(\mathbb{Z}, +)$와 동형이 아니다.

**(6).** (i) $\pi_1(\mathbb{T} \times \mathbb{T}, (z, w)) \cong \pi_1(\mathbb{T}, u)$라 하자. (4)와 원 (6), 동형 (2)의 대칭과 추이에 의해 $\mathbb{Z} \times \mathbb{Z} \cong \mathbb{Z}$가 되어 (5)에 어긋난다. [[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (2)에 의해 $\pi_1(\mathbb{C} - \{0\}, v) \cong \mathbb{Z}$이므로 $\pi_1(\mathbb{C} - \{0\}, v)$에 대해서도 같다.

(ii) $\mathbb{T} \times \mathbb{T}$와 $\mathbb{T}$가 호모토피 동치라 하자. 그러면 호모토피 동치사상 $f : \mathbb{T} \times \mathbb{T} \to \mathbb{T}$가 있고, [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \cong \pi_1(\mathbb{T}, f(1, 1))$이 되어 (i)에 어긋난다. $\mathbb{C} - \{0\}$도 같다. [[homotopy-equivalence|호모토피 동치]]의 (1)에 의해 위상동형인 두 공간은 호모토피 동치이므로, $\mathbb{T} \times \mathbb{T}$는 $\mathbb{T}$와도 $\mathbb{C} - \{0\}$과도 위상동형이 아니다.

(iii) $\mathbb{Z} \times \mathbb{Z}$의 두 원소 $(0, 0)$과 $(1, 0)$은 순서쌍의 같음에 의해 서로 다르고 $\Lambda$는 전단사이므로, $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$에는 서로 다른 두 원소 $\Lambda^{-1}(0, 0)$, $\Lambda^{-1}(1, 0)$이 있다. [[simply-connected-space|단일연결 공간]]의 정의의 (ii)가 점 $(1, 1)$에서 성립하지 않으므로 $\mathbb{T} \times \mathbb{T}$는 단일연결 공간이 아니다.
:::

## 예시와 반례

:::example[한 성분이 상수인 닫힌 연속 경로들]
정수 $m$마다 $\eta_{m,0}$은 둘째 성분이 $\eta_0$, 곧 $1$의 상수 연속 경로([[fundamental-group-of-circle|원의 기본군]]의 (1))인 닫힌 연속 경로입니다. (2)에 의해 $\Lambda([\eta_{m,0}]) = (m, 0)$이고, (3)의 (iii)에 의해 $[\eta_{m,0}][\eta_{m',0}] = [\eta_{m+m',0}]$입니다. 그래서 $m$을 $[\eta_{m,0}]$으로 보내는 함수는 $(\mathbb{Z}, +)$에서 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$로의 단사인 준동형이지만, $\Lambda$의 값의 둘째 성분이 늘 $0$이므로 $[\eta_{0,1}]$은 그 상에 들지 않습니다. 원환면의 "도넛을 둘러 가는" 바퀴 수만으로는 모든 경로류를 얻지 못합니다.
:::

:::counterexample[순환군 둘의 직곱이 순환군인 예]
(5)는 "순환군 둘의 직곱은 순환군이 아니다"라는 일반 문장이 아닙니다. [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\gcd(2, 3) = 1$이므로 $\mathbb{Z}_2 \times \mathbb{Z}_3$은 순환군입니다. (5)의 증명은 $(1, 0)$과 $(0, 1)$이 같은 원소의 정수배이면 정수의 곱에서 $1 = 0$이 나온다는 것을 썼고, $\mathbb{Z}_2 \times \mathbb{Z}_3$에서는 $([1], [1])$의 배수로 두 원소를 모두 얻습니다($3 \cdot ([1], [1]) = ([1], [0])$, $4 \cdot ([1], [1]) = ([0], [1])$).
:::

## 확인 질문

:::check[$\Lambda([\eta_{2,-1}][\eta_{-2,3}])$은 무엇인가?]
$(0, 2)$이다. (3)의 (iii)에 의해 $[\eta_{2,-1}][\eta_{-2,3}] = [\eta_{0,2}]$이고, (2)에 의해 $\Lambda([\eta_{0,2}]) = (0, 2)$이다.
:::

:::check[$(1, 1)$에서의 닫힌 연속 경로 $\gamma$의 성분이 $\gamma_1 = \eta_3$, $\gamma_2 = \eta_{-3}$이면, $\gamma \ast \gamma$는 어느 $\eta_{m,n}$과 경로 호모토픽인가?]
$\eta_{6,-6}$이다. [[winding-number|감는 수]]의 (4)와 [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $W(\eta_3, 0) = \phi_0([\eta_3]) = 3$, $W(\eta_{-3}, 0) = -3$이므로 $\Lambda([\gamma]) = (3, -3)$이다. [[fundamental-group|기본군]]의 (2)에 의해 $[\gamma \ast \gamma] = [\gamma][\gamma]$이고 $\Lambda$는 준동형이므로 $\Lambda([\gamma \ast \gamma]) = (6, -6)$이며, (3)의 (ii)에 의해 $\gamma \ast \gamma$는 $\eta_{6,-6}$과 경로 호모토픽이다.
:::
