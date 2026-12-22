---
title: 원의 피복과 회전군의 피복
title_en: Coverings of the Circle, the Torus and the Rotation Group
aliases: [원의 피복 공간, 원환면의 피복, 실사영공간의 피복, 회전군의 피복, covering spaces of the circle]
kind: proposition
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 원의 경로연결 피복은 실직선에서 오는 것과 z를 zⁿ으로 보내는 것뿐이다. 원환면의 경로연결 피복은 정수의 순서쌍으로 된 군의 부분군과 짝지어지고, 장수가 2인 것은 셋이다. 3차원 회전군과 차원이 2 이상인 실사영공간의 경로연결 피복은 항등함수와 보편 피복 둘뿐이다.
requires: [set, function, cartesian-product, inverse-function, injective-surjective-bijective, divisibility, even-and-odd, group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, left-coset, lagrange-theorem, quotient-group, first-isomorphism-theorem, number-groups, integers-modulo-n, external-direct-product, subgroups-of-cyclic-groups, group-action, orbit-of-an-action, complex-field, power-of-a-complex-number, roots-of-unity, topological-space, homeomorphism, continuous-map, hausdorff-space, maps-into-a-product, continuity-of-complex-operations, unit-circle-parametrization, circle-from-interval, torus, path-connected-space, locally-path-connected-space, open-connected-sets-are-path-connected, fundamental-group, induced-homomorphism, simply-connected-space, fundamental-group-of-circle, fundamental-group-of-torus, covering-map, exponential-covering-of-circle, su2-covers-so3, fundamental-group-of-rotation-group, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, deck-transformation, covering-from-a-group-action, orbit-space-examples, semilocally-simply-connected-space, universal-covering, classification-of-coverings, normal-covering, addition-law-of-complex-exponential]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "2절 Example 2.4, p. 6; 7절 Corollary 7.10 뒤의 Covering spaces of the circle 문단, p. 20 끝에서 p. 21 까지; Covering spaces of projective spaces, Covering spaces of lense spaces, Covering spaces of surfaces 문단, p. 21; 8절 Lemma 8.3, p. 28"
    checked: original
    note: "Example 2.4 는 zⁿ 과 ℝ → S¹, Sⁿ → RPⁿ (n ≥ 1) 을 피복 사상의 예로 든다. 원을 다룬 문단은 경로연결인 피복이 n = 0, 1, 2, … 에 대한 nℤ\\ℝ → ℤ\\ℝ 이고, nℤ\\ℝ → mℤ\\ℝ 인 사상은 m | n 일 때만 있으며 그때 m 개라고 적는다. (1)의 (i)과 (iii)이 그것이다. 출처의 그림은 그 사상을 1 의 m제곱근 ζ 에 대한 ζz^{m/n} 으로 적었는데, zⁿ = (ζz^k)^m 이려면 지수 k 가 n/m 이어야 한다. (1)의 (iii)은 그 꼴이다. 사영공간을 다룬 문단은 n ≥ 2 에서 연결 피복 공간이 항등함수와 Sⁿ → RPⁿ 둘이라고 적는다. (3)의 (iii)이 그것이다. 렌즈공간을 다룬 문단은 기본군이 C_m 인 렌즈공간의 피복 공간이 m 의 약수 r 마다 하나씩 있다고 적는다. m = 2 이면 (3)의 (i)처럼 둘이다. 곡면을 다룬 문단은 곡면 M_g 의 경로연결 피복이 π₁(M_g) 의 orbit category 로 주어지고 구체적으로 적기는 더 어렵다고 한다. (2)는 원환면에서 장수가 2 인 것을 적은 것이다. 8절 Lemma 8.3 은 Sp(1) → SO(3) 이 SO(3) 의 보편 피복이고 기본군이 {±1} 이라는 것이며, 그 증명은 이것이 S³ → RP³ 과 같은 피복이라고 덧붙인다. (3)의 (ii)는 거기서 나온다. Lemma 8.3 에는 증명이 있고, 7절의 네 문단은 분류 정리의 예로 증명 없이 적혀 있다. 예시 '$q_6$에서 $q_2$와 $q_3$으로 가는 사상들'은 원을 다룬 문단의 사상을 n = 6 에서 적은 것이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 예 Subgroups of ℤ 와 그 뒤 문단, topology/cover-project.tex:600–620; Regular coverings 절의 예 The torus, topology/cover-project.tex:507–515; Even coverings and covering projections 절의 예 Tautological covering projection, topology/cover-project.tex:65–75"
    checked: original
    note: "예는 ℤ 의 부분군 {0} 과 nℤ (n ≥ 1) 에 ℝ → S¹ 과 z → zⁿ 을 짝짓고, 뒤 문단은 이것이 경로연결 공간에서 S¹ 로 가는 피복의 전부라고 적는다. (1)의 (i)이다. 증명은 적혀 있지 않다. 원환면의 예는 보편 피복 ℝ² → S¹ × S¹ 이다. 확인 질문 '$\\operatorname{SO}(3)$으로 가는 피복 사상으로서 장수가 $3$인 것이 있는가?'의 경로연결이 아닌 피복은 예 Tautological covering projection 에서 n = 3 인 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 섬유는 [[covering-map|피복 사상]]의 것이고, $X$ 위의 사상과 "$X$ 위에서 위상동형"은 [[maps-of-coverings|피복 공간 사이의 사상]], $P_y = p_*(\pi_1(Y, y))$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]], 장수와 $q_n(z) = z^n$인 피복 사상 $q_n : \mathbb{T} \to \mathbb{T}$($n$은 자연수)는 [[number-of-sheets|피복 사상의 장수]]의 것이다. 정규 피복 사상은 [[normal-covering|정규 피복과 덮개 변환군]], 보편 피복은 [[universal-covering|보편 피복]]의 것이다. $e : \mathbb{R} \to \mathbb{T}$는 [[exponential-covering-of-circle|e 는 피복 사상이다]], $\mu_n$은 [[roots-of-unity|1 의 n제곱근]], 원환면 $\mathbb{T} \times \mathbb{T}$는 [[torus|원환면]], 동형사상 $\Lambda : \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \to \mathbb{Z} \times \mathbb{Z}$는 [[fundamental-group-of-torus|원환면의 기본군]]의 것이다. 실사영공간 $\mathbb{R}\mathrm{P}^n$과 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 것이고, $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 것이다. 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

경로연결 공간에서 $X$로 가는 피복 사상을 이 항목에서 $X$의 **경로연결 피복**이라 한다. 항등함수 $i_X$는 $X$가 경로연결이면 경로연결 피복이다.

다음이 성립한다.

1. (원)
   - (i) $\mathbb{T}$의 모든 경로연결 피복은 $e$와 $q_1, q_2, q_3, \dots$ 가운데 정확히 하나와 $\mathbb{T}$ 위에서 위상동형이다. 장수가 자연수 $n$이면 $q_n$과, 장수가 유한하지 않으면 $e$와 위상동형이다. $q_1$은 항등함수이다.
   - (ii) $\mathbb{T}$의 모든 경로연결 피복은 정규 피복 사상이다.
   - (iii) $m$, $n$이 자연수라 하자. $q_n$에서 $q_m$으로 가는 $\mathbb{T}$ 위의 사상이 있는 것은 정확히 $m \mid n$일 때이다. $n = mk$이면 그런 사상은 정확히, $\zeta \in \mu_m$에 대하여 $z$에서의 값이 $\zeta z^k$인 함수 $m$개이다.
2. (원환면) $p : Y \to \mathbb{T} \times \mathbb{T}$가 원환면의 경로연결 피복이면, $p(y) = (1, 1)$인 모든 $y$에서 $\Lambda(P_y)$는 같은 부분군이다. 이것을 $\Lambda_p$로 쓴다.
   - (i) $\mathbb{T} \times \mathbb{T}$의 모든 경로연결 피복은 정규 피복 사상이다. 두 경로연결 피복 $p$, $p'$이 $\mathbb{T} \times \mathbb{T}$ 위에서 위상동형인 것은 정확히 $\Lambda_p = \Lambda_{p'}$일 때이고, $\mathbb{Z} \times \mathbb{Z}$의 모든 부분군은 어떤 경로연결 피복 $p$의 $\Lambda_p$이다. $p$의 장수가 자연수 $n$인 것은 정확히 $\Lambda_p$의 지표가 $n$일 때이다.
   - (ii) $\mathbb{Z} \times \mathbb{Z}$의 지표가 $2$인 부분군은 정확히 다음 셋이다.
     $$
     \begin{aligned}
     A_1 &= \{(m, n) : 2 \mid m\}, \\
     A_2 &= \{(m, n) : 2 \mid n\}, \\
     A_3 &= \{(m, n) : 2 \mid m + n\}
     \end{aligned}
     $$
   - (iii) $(z, w)$에서의 값이
     $$
     \begin{aligned}
     f_1(z, w) &= (z^2, w), \\
     f_2(z, w) &= (z, w^2), \\
     f_3(z, w) &= (zw, zw^{-1})
     \end{aligned}
     $$
     인 함수 $f_1, f_2, f_3 : \mathbb{T} \times \mathbb{T} \to \mathbb{T} \times \mathbb{T}$는 장수가 $2$인 피복 사상이고, $i = 1, 2, 3$에서 $\Lambda_{f_i} = A_i$이다. 장수가 $2$인 원환면의 모든 경로연결 피복은 $f_1$, $f_2$, $f_3$ 가운데 정확히 하나와 $\mathbb{T} \times \mathbb{T}$ 위에서 위상동형이다.
3. (기본군의 원소가 둘인 공간)
   - (i) $X$가 국소 경로연결 공간이고 $\hat p : \hat Y \to X$가 보편 피복이며 어떤 점 $x \in X$에서 $\pi_1(X, x)$의 원소가 정확히 둘이라 하자. 그러면 $X$의 모든 경로연결 피복은 $i_X$와 $\hat p$ 가운데 정확히 하나와 $X$ 위에서 위상동형이다. $i_X$의 장수는 $1$이고 $\hat p$의 장수는 $2$이다.
   - (ii) $\operatorname{SO}(3)$의 모든 경로연결 피복은 항등함수와 $\Phi_{\mathrm{rot}}$ 가운데 정확히 하나와 $\operatorname{SO}(3)$ 위에서 위상동형이다.
   - (iii) $n \ge 2$이면 $\mathbb{R}\mathrm{P}^n$의 모든 경로연결 피복은 항등함수와 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$ 가운데 정확히 하나와 $\mathbb{R}\mathrm{P}^n$ 위에서 위상동형이다.
   - (iv) $\mathbb{R}\mathrm{P}^1$은 (iii)과 다르다. 모든 자연수 $m$에 대하여 $\mathbb{R}\mathrm{P}^1$의 장수가 $m$인 경로연결 피복이 있고, 그런 둘은 $\mathbb{R}\mathrm{P}^1$ 위에서 위상동형이다. 표준 몫사상 $\mathbb{S}^1 \to \mathbb{R}\mathrm{P}^1$은 $m = 2$일 때의 것이다.
:::

:::english
Covering maps, maps over $X$ and homeomorphism over $X$, the subgroups $P_y = p_*(\pi_1(Y, y))$, the number of sheets, the covering maps $q_n : \mathbb{T} \to \mathbb{T}$, $q_n(z) = z^n$ ($n$ a positive integer), normal covering maps, universal coverings, $e : \mathbb{R} \to \mathbb{T}$, the set $\mu_n$ of $n$th roots of unity, the torus and the isomorphism $\Lambda : \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \to \mathbb{Z} \times \mathbb{Z}$, the real projective spaces and $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ are as in the corresponding entries. In this entry, a covering map from a path-connected space to $X$ is called a path-connected covering of $X$. If $X$ is path-connected, the identity map $i_X$ is one.

The following hold.

1. (The circle) (i) Every path-connected covering of $\mathbb{T}$ is homeomorphic over $\mathbb{T}$ to exactly one of $e$ and $q_1, q_2, q_3, \dots$: to $q_n$ if the number of sheets is the positive integer $n$, and to $e$ if the number of sheets is not finite. $q_1$ is the identity map. (ii) Every path-connected covering of $\mathbb{T}$ is a normal covering map. (iii) Let $m$, $n$ be positive integers. There is a map over $\mathbb{T}$ from $q_n$ to $q_m$ exactly when $m \mid n$. If $n = mk$, these maps are exactly the $m$ functions with value $\zeta z^k$ at $z$, for $\zeta \in \mu_m$.
2. (The torus) If $p : Y \to \mathbb{T} \times \mathbb{T}$ is a path-connected covering of the torus, then $\Lambda(P_y)$ is the same subgroup for all $y$ with $p(y) = (1, 1)$. Write $\Lambda_p$ for it. (i) Every path-connected covering of $\mathbb{T} \times \mathbb{T}$ is a normal covering map. Two path-connected coverings $p$, $p'$ are homeomorphic over $\mathbb{T} \times \mathbb{T}$ exactly when $\Lambda_p = \Lambda_{p'}$, and every subgroup of $\mathbb{Z} \times \mathbb{Z}$ is $\Lambda_p$ for some path-connected covering $p$. The number of sheets of $p$ is the positive integer $n$ exactly when $\Lambda_p$ has index $n$. (ii) The subgroups of $\mathbb{Z} \times \mathbb{Z}$ of index $2$ are exactly the three subgroups $A_1$ ($m$ even), $A_2$ ($n$ even) and $A_3$ ($m + n$ even), where $(m, n)$ is the general element. (iii) The functions $f_1(z, w) = (z^2, w)$, $f_2(z, w) = (z, w^2)$ and $f_3(z, w) = (zw, zw^{-1})$ from $\mathbb{T} \times \mathbb{T}$ to itself are covering maps with $2$ sheets, and $\Lambda_{f_i} = A_i$ for $i = 1, 2, 3$. Every path-connected covering of the torus with $2$ sheets is homeomorphic over $\mathbb{T} \times \mathbb{T}$ to exactly one of $f_1$, $f_2$, $f_3$.
3. (Spaces whose fundamental group has two elements) (i) Let $X$ be a locally path-connected space, $\hat p : \hat Y \to X$ a universal covering, and suppose that $\pi_1(X, x)$ has exactly two elements for some point $x \in X$. Then every path-connected covering of $X$ is homeomorphic over $X$ to exactly one of $i_X$ and $\hat p$. The number of sheets of $i_X$ is $1$ and that of $\hat p$ is $2$. (ii) Every path-connected covering of $\operatorname{SO}(3)$ is homeomorphic over $\operatorname{SO}(3)$ to exactly one of the identity map and $\Phi_{\mathrm{rot}}$. (iii) If $n \ge 2$, every path-connected covering of $\mathbb{R}\mathrm{P}^n$ is homeomorphic over $\mathbb{R}\mathrm{P}^n$ to exactly one of the identity map and the canonical quotient map $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$. (iv) $\mathbb{R}\mathrm{P}^1$ differs from (iii). For every positive integer $m$ there is a path-connected covering of $\mathbb{R}\mathrm{P}^1$ with $m$ sheets, and any two such coverings are homeomorphic over $\mathbb{R}\mathrm{P}^1$. The canonical quotient map $\mathbb{S}^1 \to \mathbb{R}\mathrm{P}^1$ is the one with $m = 2$.
:::

## 직관

경로연결인 공간으로 원을 덮는 방법은 감는 방법입니다. 끝없이 감거나, $n$번 감고 이어 붙이거나 둘 중 하나입니다. 정수의 덧셈군의 부분군이 $\{0\}$과 $n\mathbb{Z}$뿐이라는 군론의 사실이 그대로 그림이 된 것입니다. $q_n$에서 $q_m$으로 가는 사상이 $m \mid n$일 때만 있다는 것은 $n\mathbb{Z} \subseteq m\mathbb{Z}$가 그때만 성립한다는 것입니다.

원환면에는 감는 방향이 둘 있어서 고를 것이 많아집니다. 장수가 $2$인 세 피복은 "어떤 닫힌 연속 경로가 두 바퀴를 돌아야 닫히는가"로 구별됩니다. $f_1$에서는 첫째 방향이, $f_2$에서는 둘째 방향이 그렇습니다. $f_3$에서는 두 방향 모두 한 바퀴로는 닫히지 않지만, 두 방향을 한 바퀴씩 함께 돌면 닫힙니다. 위에 놓인 공간은 셋 다 원환면입니다. 같은 공간이 아래의 원환면을 서로 다르게 덮는 것입니다.

기본군의 원소가 둘이면 부분군도 둘뿐이라 고를 것이 없습니다. 3차원 회전군의 경로연결 피복이 자기 자신과 $\operatorname{SU}(2)$뿐이라는 것은, 회전을 두 겹으로 푸는 방법이 하나뿐이고 세 겹으로 푸는 방법은 없다는 말입니다.

## 증명

:::idea
원과 (3)에서는 기본군의 부분군이 무엇인지 알고 있으므로, 이미 아는 피복이 그 부분군을 모두 준다는 것만 확인하고 "부분군이 같으면 위상동형"을 쓴다. 원환면에서는 모든 부분군에 피복이 있다는 것을 분류 정리에서 가져온다. $f_i$가 피복 사상이라는 것은 $\mathbb{R} \times \mathbb{R}$의 선형사상으로 올려 열린 사상임을 보고, 원소가 둘인 군의 궤도공간으로 알아본다.
:::

:::hint
(1)의 (i)에서 $\phi_0(P_y)$는 $(\mathbb{Z}, +)$의 부분군이므로 $n\mathbb{Z}$의 꼴이다. $n = 0$과 $n \ge 1$로 나눈다.
:::

:::hint
(2)의 (ii)에서 $A$의 지표가 $2$이면 $A$에 들지 않는 두 원소의 합은 $A$에 든다. $(1, 0)$과 $(0, 1)$이 드는지로 나눈다.
:::

:::hint
(2)의 (iii)에서 $E_2(s, t) = (e(s), e(t))$라 하면 $f_3(E_2(s, t)) = E_2(s + t, s - t)$이다.
:::

:::proof
아래에서 "사상 (6)"은 [[maps-of-coverings|피복 공간 사이의 사상]]의 번호, "장수 (2)"는 [[number-of-sheets|피복 사상의 장수]]의 번호, "분류 (1)"은 [[classification-of-coverings|피복의 분류]]의 번호, "작용 (6)"은 [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 번호이다. 피복 사상은 전사이므로, 공집합이 아닌 공간의 점 위의 섬유는 공집합이 아니다.

**(1)의 증명.** (i) $\mathbb{R}$은 국소 경로연결이므로([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)) $e$에 사상 (2)를 쓰면 $\mathbb{T}$도 국소 경로연결이다. $p : Y \to \mathbb{T}$가 경로연결 피복이라 하고 $p(y) = 1$인 $y$를 잡는다. [[fundamental-group-of-circle|원의 기본군]]의 (3)의 동형사상 $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$로 옮긴 $\phi_0(P_y)$는 $(\mathbb{Z}, +)$의 부분군이므로, [[subgroups-of-cyclic-groups|순환군의 부분군]]의 (2)에 의해 $\phi_0(P_y) = n\mathbb{Z}$인 $0$ 이상의 정수 $n$이 있다.

$n \ge 1$이라 하자. 장수 (4)의 (i)에 의해 $1$에서의 $(q_n)_*$의 상은 $\{[\eta_{nk}] : k \in \mathbb{Z}\}$이고, 원의 기본군의 (1)에 의해 $\phi_0([\eta_{nk}]) = nk$이므로 $\phi_0$으로 옮기면 $n\mathbb{Z}$이다. $\phi_0$은 단사이므로 이 상은 $P_y$와 같다. $\mathbb{T}$는 경로연결이고 $q_n(1) = 1$이므로 사상 (6)에 의해 $p$와 $q_n$은 $\mathbb{T}$ 위에서 위상동형이다. $n = 0$이라 하자. $P_y$는 항등원 하나로 이루어진다. $\mathbb{R}$은 단일연결이므로 $0$에서의 $e_*$의 상도 항등원 하나로 이루어지고, $e(0) = 1$이므로 사상 (6)에 의해 $p$와 $e$는 $\mathbb{T}$ 위에서 위상동형이다.

$\mathbb{T}$ 위의 위상동형사상은 섬유를 섬유로 옮기는 전단사이므로 위상동형인 두 피복은 장수가 같거나 둘 다 유한하지 않다. $q_n$의 장수는 $n$이고 $e$의 장수는 유한하지 않으므로(장수 (4)의 (i), (ii)) 나머지가 모두 나온다. (ii) $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$는 아벨군이므로 [[normal-covering|정규 피복과 덮개 변환군]]의 (6)의 (ii)이다.

(iii) $n = mk$이고 $\zeta \in \mu_m$이면 $h(z) = \zeta z^k$는 연속이고 $q_m(h(z)) = \zeta^m z^{mk} = z^n$이므로 $\mathbb{T}$ 위의 사상이다. $h(1) = \zeta$이므로 $\zeta$가 다르면 다른 사상이다. $\mu_m$은 $q_m$의 $1$ 위의 섬유이고 원소가 $m$개이다. 거꾸로 $h$가 $q_n$에서 $q_m$으로 가는 $\mathbb{T}$ 위의 사상이고 $\zeta = h(1)$이라 하자. $q_m(\zeta) = q_n(1) = 1$이므로 $\zeta \in \mu_m$이다. 사상 (4)에 의해 $1$에서의 $(q_n)_*$의 상은 $\zeta$에서의 $(q_m)_*$의 상에 포함된다. 기본군이 아벨군이므로 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 (3)의 (ii)와 (4)에 의해 뒤의 것은 $1$에서의 $(q_m)_*$의 상과 같다. $\phi_0$으로 옮기면 $n\mathbb{Z} \subseteq m\mathbb{Z}$이고 순환군의 부분군의 (3)에 의해 $m \mid n$이다. $n = mk$라 하면 $\zeta z^k$도 $1$에서의 값이 $\zeta$인 $\mathbb{T}$ 위의 사상이므로 사상 (4)의 유일성에 의해 $h(z) = \zeta z^k$이다.

**(2)의 증명.** $T = \mathbb{T} \times \mathbb{T}$로 쓴다. $T$는 경로연결이고([[torus|원환면]]의 (4)), 국소 경로연결이며([[orbit-space-examples|작용으로 얻는 피복의 예]]의 (1)의 (ii)), 보편 피복 $E_2$가 있으므로 [[universal-covering|보편 피복]]의 (2)에 의해 반국소 단일연결이다. 따라서 분류의 가정을 만족한다. 그 항목의 $G$는 $\pi_1(T, (1, 1))$이고 아벨군이다([[fundamental-group-of-torus|원환면의 기본군]]의 (3)의 (iii)). $a^{-1}P_ya = P_y$이므로 분류 (2)의 (i)에 의해 $(1, 1)$ 위의 모든 점 $y$에서 $P_y$는 같다.

(i) 정규라는 것은 (1)의 (ii)와 같은 까닭이다. $P_y$가 $p$만으로 정해지므로 분류 (2)의 (ii)에 의해 $p$와 $p'$이 위상동형인 것은 정확히 그 부분군이 같을 때이고, $\Lambda$는 전단사이므로 정확히 $\Lambda_p = \Lambda_{p'}$일 때이다. $A$가 $\mathbb{Z} \times \mathbb{Z}$의 부분군이면 $H = \{a \in G : \Lambda(a) \in A\}$는 $\Lambda(H) = A$인 부분군이고, 분류 (1)의 (i)에 의해 $H$를 주는 경로연결 피복이 있다. 동형사상은 부분군의 왼쪽 잉여류를 왼쪽 잉여류로 옮기므로 $P_y$와 $\Lambda_p$의 지표는 같다. 장수에 관한 것은 분류 (4)의 (i)이다.

(ii) $\mathbb{Z} \times \mathbb{Z}$에서 $(\mathbb{Z}_2, +)$로 가는 세 함수를, $(m, n)$에서의 값이 각각 $[m]$, $[n]$, $[m + n]$인 것으로 정한다. 셋은 전사인 준동형이고 핵은 각각 $A_1$, $A_2$, $A_3$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 핵으로 나눈 몫군은 $\mathbb{Z}_2$와 동형이므로 원소가 $2$개이고, 따라서 세 부분군의 지표는 $2$이다. $(1, 0)$은 $A_2$에만, $(0, 1)$은 $A_1$에만 들므로 셋은 서로 다르다.

거꾸로 $A$의 지표가 $2$라 하고 $u = (1, 0)$, $v = (0, 1)$이라 하자. $A$에 들지 않는 원소는 모두 $A$가 아닌 하나의 잉여류에 든다. $x, y \notin A$이면 $-y \notin A$이므로 $x$와 $-y$는 같은 잉여류에 들고, $x - (-y) = x + y \in A$이다. 특히 모든 $x$에서 $2x \in A$이다. 따라서 $m$, $n$에서 짝수를 빼도 $mu + nv = (m, n)$이 $A$에 드는지는 바뀌지 않고, $m$, $n$이 $0$이나 $1$일 때만 보면 된다. $u$, $v$가 모두 $A$에 들면 $A = \mathbb{Z} \times \mathbb{Z}$이고 지표가 $1$이므로 어긋난다. $u \notin A$, $v \in A$이면 $u + v \notin A$이므로 $A = A_1$이다. $u \in A$, $v \notin A$이면 마찬가지로 $A = A_2$이다. $u, v \notin A$이면 $u + v \in A$이므로 $A = A_3$이다.

(iii) *연속이고 열린 전사이다.* 복소수의 곱과 역수는 연속이고 $\mathbb{T}$는 곱과 역수에 대하여 닫혀 있으므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), (4)와 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)에 의해 $f_i$는 연속이다. $\mathbb{R} \times \mathbb{R}$에서 자신으로 가는 함수
$$
\begin{aligned}
L_1(s, t) &= (2s, t), \\
L_2(s, t) &= (s, 2t), \\
L_3(s, t) &= (s + t, s - t)
\end{aligned}
$$
를 둔다. 역함수는 $(u, v)$를 각각 $(\tfrac{u}{2}, v)$, $(u, \tfrac{v}{2})$, $(\tfrac{u + v}{2}, \tfrac{u - v}{2})$로 보내고 모두 연속이므로 $L_i$는 위상동형사상이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $e(s + t) = e(s)e(t)$이므로 $f_i \circ E_2 = E_2 \circ L_i$이다. $E_2$는 피복 사상이므로 연속이고 전사이며 열린 사상이다(장수 (3)의 (i)). 따라서 $f_i \circ E_2 = E_2 \circ L_i$는 전사이고 $f_i$도 전사이다. $U$가 $T$의 열린집합이면 $U = E_2(E_2^{-1}(U))$이므로 $f_i(U) = E_2(L_i(E_2^{-1}(U)))$는 열린집합이다.

*피복 사상이다.* 군 $\{1, -1\}$이 $T$에 $\varepsilon \cdot (z, w)$를 $i = 1, 2, 3$에서 각각
$$
(\varepsilon z, w), \quad (z, \varepsilon w), \quad (\varepsilon z, \varepsilon w)
$$
로 두어 작용하게 한다. 위상동형사상으로 작용하고, $\mathbb{T}$의 원소 $z$에서 $-z \ne z$이므로 $-1$은 어느 점도 제자리에 두지 않는다. $T$는 하우스도르프 공간이므로(원환면의 (4)) 작용 (5)에 의해 판을 가르는 작용이다. $f_i$의 두 값이 같은 것은 정확히 두 점이 한 궤도에 들 때이다. $z^2 = z'^2$인 것은 $(z - z')(z + z') = 0$, 곧 $z' = \pm z$인 것이므로 $i = 1, 2$에서는 바로 나온다. $i = 3$에서 $zw = z'w'$이고 $zw^{-1} = z'w'^{-1}$이면 두 식을 곱하여 $z^2 = z'^2$이고, $z' = \varepsilon z$이면 첫 식에서 $w' = \varepsilon w$이다. 거꾸로 $(\varepsilon z)(\varepsilon w) = zw$이고 $(\varepsilon z)(\varepsilon w)^{-1} = zw^{-1}$이다. 작용 (6)에 의해 $f_i$는 피복 사상이고, 그 섬유는 궤도이므로 장수는 $2$이다.

*부분군.* $f_i(1, 1) = (1, 1)$이다. $e(s + t) = e(s)e(t)$이므로 $f_i \circ \eta_{m,n}$은 $i = 1, 2, 3$에서 각각 $\eta_{2m,n}$, $\eta_{m,2n}$, $\eta_{m+n,\,m-n}$이다. $\pi_1(T, (1, 1))$의 원소는 $[\eta_{m,n}]$ 전체이고 $\Lambda([\eta_{m,n}]) = (m, n)$이므로(원환면의 기본군의 (2)) $\Lambda_{f_i}$는 각각 $(2m, n)$, $(m, 2n)$, $(m + n, m - n)$ 전체이다. 앞의 둘은 $A_1$, $A_2$이다. $(m + n) + (m - n) = 2m$이므로 셋째는 $A_3$에 포함되고, $\Lambda_{f_3}$의 지표는 장수 $2$와 같으므로 (ii)에 의해 $A_1$, $A_2$, $A_3$ 가운데 하나이다. $(1, 1) \notin A_1$이고 $(1, 1) \notin A_2$인데 $m = 1$, $n = 0$에서 $(1, 1) \in \Lambda_{f_3}$이므로 $\Lambda_{f_3} = A_3$이다. 마지막 문장은 (i)과 (ii)를 합친 것이다.

**(3)의 증명.** (i) 보편 피복이 있으므로 $X$는 경로연결이다(보편 피복의 (2)). $p : Y \to X$가 경로연결 피복이라 하고 $p(y) = x$인 $y$를 잡는다. $\pi_1(X, x)$의 부분군은 항등원 $e'$을 원소로 가지므로 $\{e'\}$과 전체 둘뿐이다. $P_y$가 전체이면 $x$에서의 $(i_X)_*$의 상과 같으므로 사상 (6)에 의해 $p$와 $i_X$는 위상동형이다. $P_y = \{e'\}$이면 $\hat p(\hat y) = x$인 $\hat y$에서의 $\hat p_*$의 상과 같으므로 $p$와 $\hat p$는 위상동형이다. $i_X$의 장수는 $1$이고 $\hat p$의 장수는 장수 (2)의 (ii)에 의해 $2$이므로 둘은 $X$ 위에서 위상동형이 아니다.

(ii) $\operatorname{SO}(3)$은 국소 경로연결이고(작용으로 얻는 피복의 예의 (3)의 (v)), $\Phi_{\mathrm{rot}}$은 보편 피복이며(보편 피복의 (7)의 (iii)), 기본군의 원소는 둘이다([[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 (1)). (i)을 쓴다. (iii) $\mathbb{R}\mathrm{P}^n$은 국소 경로연결이고 기본군의 원소는 둘이며(작용으로 얻는 피복의 예의 (3)의 (ii), (iii)) 표준 몫사상은 보편 피복이다(보편 피복의 (7)의 (iv)). (i)을 쓴다.

(iv) 작용으로 얻는 피복의 예의 (3)의 (iv)에 의해 위상동형사상 $g : \mathbb{R}\mathrm{P}^1 \to \mathbb{T}$가 있다. $p : Y \to \mathbb{R}\mathrm{P}^1$이 피복 사상이면 $g \circ p$는 $\mathbb{T}$의 피복 사상이다. $\mathcal{V}$가 $U$ 위의 $p$에 대한 판의 족이면, $g(U)$는 열린집합이고 $(g \circ p)^{-1}(g(U)) = p^{-1}(U)$이며 판에서 $g(U)$로 가는 제한은 위상동형사상의 합성이므로, $\mathcal{V}$가 $g(U)$ 위의 $g \circ p$에 대한 판의 족이기 때문이다. $g^{-1}$에 대해서도 같으므로, $p$를 $g \circ p$로 보내면 $\mathbb{R}\mathrm{P}^1$의 피복과 $\mathbb{T}$의 피복이 장수를 지키며 짝지어진다. $p_2 \circ h = p_1$인 것과 $(g \circ p_2) \circ h = g \circ p_1$인 것은 같으므로 이 짝은 위상동형인 피복을 위상동형인 피복으로 옮긴다. 따라서 (1)의 (i)에서 결론이 나온다. $\mathbb{S}^1 \to \mathbb{R}\mathrm{P}^1$의 장수는 $2$이고(같은 항목의 (3)의 (i)) $\mathbb{S}^1$은 $\mathbb{T}$와 위상동형이므로 경로연결이다.
:::

## 예시와 반례

:::example[$q_6$에서 $q_2$와 $q_3$으로 가는 사상들]
(1)의 (iii)을 $n = 6$에 써 봅시다. $m = 2$이면 $k = 3$이고 $\mu_2 = \{1, -1\}$이므로 $q_6$에서 $q_2$로 가는 $\mathbb{T}$ 위의 사상은 $z^3$과 $-z^3$의 둘입니다. $m = 3$이면 $k = 2$이고 사상은 $\zeta \in \mu_3$에 대한 $\zeta z^2$의 셋입니다. $m = 4$이면 $4 \nmid 6$이므로 사상이 없습니다. $m = n = 6$이면 $\zeta z$의 여섯이고, 이것이 $q_6$의 덮개 변환 전체입니다.
:::

:::example[장수가 4인 원환면의 피복]
$(z, w)$를 $(z^2, w^2)$으로 보내는 함수를 $f$라 합시다. (2)의 (iii)의 증명에서 $L_i$ 대신 $L(s, t) = (2s, 2t)$를, 두 원소의 군 대신 성분마다 곱하는 $\{1, -1\} \times \{1, -1\}$을 쓰면 $f$가 장수가 $4$인 피복 사상이라는 것이 같은 방법으로 나옵니다. $f \circ \eta_{m,n} = \eta_{2m,2n}$이므로 $\Lambda_f$는 두 성분이 모두 짝수인 쌍 전체입니다. 이 부분군은 $A_1$에도, $A_2$에도, $A_3$에도 포함되므로 [[classification-of-coverings|피복의 분류]]의 (3)에 의해 $f$에서 $f_1$, $f_2$, $f_3$ 어느 것으로나 원환면 위의 사상이 갑니다. $f_1$로 가는 사상은 $(z, w)$를 $(z, w^2)$으로 보내는 것이고, $f_3$으로 가는 사상은 $(z, w)$를 $(zw, zw^{-1})$으로 보내는 것입니다. 실제로 $f_3(zw, zw^{-1}) = (z^2, w^2)$입니다.
:::

:::counterexample[피복 공간이 위상동형이지만 피복은 위상동형이 아닌 경우]
$f_1$과 $f_2$는 둘 다 원환면에서 원환면으로 가고 장수도 $2$로 같습니다. 두 인자를 맞바꾸는 함수 $\sigma(z, w) = (w, z)$는 원환면의 위상동형사상이고 $f_2 \circ \sigma = \sigma \circ f_1$입니다. 그러나 (2)의 (iii)에 의해 $f_1$과 $f_2$는 $\mathbb{T} \times \mathbb{T}$ 위에서 위상동형이 아닙니다. "$X$ 위에서"는 아래 공간의 점을 움직이지 말라는 조건이고, $\sigma \circ f_1$은 $f_1$과 다른 함수입니다. 공간만 보거나 장수만 보아서는 피복을 가릴 수 없습니다.
:::

:::counterexample[(3)의 (iii)을 $n = 1$에 쓸 수 없다]
$\mathbb{S}^1 \to \mathbb{R}\mathrm{P}^1$도 장수가 $2$인 피복이지만 $\mathbb{S}^1$은 단일연결이 아니고 $\mathbb{R}\mathrm{P}^1$의 기본군은 $\mathbb{Z}$와 동형입니다. (3)의 (iv)에 의해 장수가 $3$인 경로연결 피복도 있습니다. $n \ge 2$에서는 그런 것이 없습니다.
:::

## 확인 질문

:::check[$\operatorname{SO}(3)$으로 가는 피복 사상으로서 장수가 $3$인 것이 있는가?]
경로연결인 공간에서 오는 것은 없습니다. (3)의 (ii)에 의해 장수가 $1$이나 $2$이기 때문입니다. 경로연결을 요구하지 않으면 있습니다. $\{1, 2, 3\}$에 이산위상을 주고 $\operatorname{SO}(3) \times \{1, 2, 3\}$에서 사영하면 [[covering-map|피복 사상]]의 (4)에 의해 피복 사상이고 섬유는 점이 셋입니다.
:::

:::check[$(z, w)$를 $(z, zw^2)$으로 보내는 원환면의 피복 사상 $p$는 $f_1$, $f_2$, $f_3$ 가운데 어느 것과 원환면 위에서 위상동형인가? $p$가 장수가 $2$인 피복 사상이라는 것은 받아들인다.]
$p \circ \eta_{m,n} = \eta_{m,\,m + 2n}$이므로 $\Lambda_p$는 $(m, m + 2n)$ 전체입니다. 두 성분의 합 $2m + 2n$이 짝수이므로 $\Lambda_p \subseteq A_3$이고, 지표가 $2$이므로 (2)의 (ii)에 의해 $A_1$, $A_2$, $A_3$ 가운데 하나입니다. $m = 1$, $n = 0$에서 $(1, 1) \in \Lambda_p$이므로 $\Lambda_p = A_3$이고, (2)의 (iii)에 의해 $p$는 $f_3$과 위상동형입니다. 식은 달라 보여도 같은 피복입니다.
:::
