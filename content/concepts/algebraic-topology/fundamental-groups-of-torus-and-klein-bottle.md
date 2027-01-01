---
title: 원환면과 클라인 병의 기본군의 표시
title_en: Presentations of the Fundamental Groups of the Torus and the Klein Bottle
aliases: [클라인 병, 클라인 병의 기본군, 원환면의 기본군의 표시, 사각형을 붙인 공간, Klein bottle, fundamental group of the Klein bottle, gluing a square]
kind: theorem
field: algebraic-topology
msc: ["57M05", "55Q05", "54B15"]
level: undergrad
summary: 닫힌 사각형을 네 변을 따라 붙인 공간의 기본군을, 네 변이 그리는 경로류를 차례로 곱한 관계 하나로 구한다. 원환면에서는 두 생성원이 교환된다는 관계가 나와 앞에서 구한 ℤ × ℤ 와 일치하고, 복소수의 순서쌍으로 만든 클라인 병에서는 a b a⁻¹ b = 1 이라는 관계가 나온다. 클라인 병의 기본군은 아벨군이 아니므로 두 공간은 호모토피 동치가 아니다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, function-composition, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, interval, topological-space, closed-set, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, homeomorphism, hausdorff-space, hausdorff-subspace-and-product, compact-space, continuous-image-of-compact, product-of-compact-spaces, closed-interval-is-compact, quotient-map, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, continuous-path, path-connected-space, continuous-image-of-path-connected, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, cosine-and-sine, unit-circle-parametrization, circle-from-interval, torus, path-homotopy, groupoid-laws-for-paths, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, deformation-retraction, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, fundamental-group-of-circle, fundamental-group-of-torus, group, group-homomorphism, group-isomorphism, order-of-an-element, power-in-a-group, external-direct-product, commutator-subgroup, normal-closure, free-group, universal-property-of-free-groups, free-basis-of-a-group, group-presentation, changing-a-presentation, presentations-of-abelian-group-examples, infinite-dihedral-group, abelianization-of-a-presentation, wedge-of-spaces, fundamental-group-of-a-wedge-of-circles, attaching-a-disk]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.6 뒤의 문장, p. 12, Corollary 4.10 과 그 뒤의 문단, p. 13"
    checked: original
    note: "출처는 종수 g 인 콤팩트 곡면의 기본군을 π₁(M_g) = ⟨a₁, b₁, …, a_g, b_g | ∏[a_i, b_i]⟩, π₁(N_g) = ⟨a₁, …, a_g | ∏a_i²⟩ 로 적고 증명을 적지 않는다. (2)가 앞의 식의 g = 1 인 경우이다. 클라인 병은 g = 2 인 뒤의 경우이고, 관계는 a₁²a₂² 이다. (3)의 관계 aba⁻¹b 와는 생성원이 다르며, a₁ = a, a₂ = a⁻¹b 로 두면 관계 aba⁻¹b 는 a₁(a₁a₂)a₁⁻¹(a₁a₂) = a₁²a₂² 이 된다. 뒤의 문단은 아벨화로 곡면들을 구별한다. (5)와 같은 발상이다. 거기에는 π₁(N_g) 의 아벨화가 ℤ^g × ℤ/2 라고 적혀 있으나, 위의 표시에서 계산하면 ℤ^{g−1} × ℤ/2 이고 g = 2 이면 (4)의 (ii)의 ℤ × ℤ₂ 이다. 예시 '한 점을 뺀 원환면과 클라인 병'은 Corollary 4.6 뒤의 문장 'punctured compact surfaces have free fundamental groups' 의 두 경우이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 Fundamental groups of knot and link complements, Corollary 4.13 앞뒤의 문단, p. 14; 7절 The classification theorem, Example 7.13, p. 23"
    checked: original
    note: "출처는 두 뫼비우스 띠의 합집합이 클라인 병이고 ℝ³ 에 넣을 수 없다고 증명 없이 적는다. 이 항목은 클라인 병을 ℂ × ℂ 안에 만들고, ℝ³ 에 관한 것은 다루지 않는다. 출처의 X_{mn} 의 기본군은 ⟨a, b | a^m = b^n⟩ 이고 클라인 병은 m = n = 2 인 경우이다. 출처는 m 과 n 이 서로소인 경우를 다루는 자리에서 a^m = b^n 이 중심에 든다고 적는다. 확인 질문 '$\\pi_1(\\mathbf{K}, x_0)$에서 $[\\alpha]^2$은 $[\\beta]$와 교환되는가?'와 같은 발상이다. Example 7.13 은 이 군의 아벨화가 ℤ × ℤ/d(d 는 m 과 n 의 최대공약수)라고 적고, m = n = 2 이면 (4)의 (ii)이다."
  - ref: chen-napkin
    loc: "Some topological constructions 장, The torus, Klein bottle, RPⁿ, CPⁿ 절의 The torus 와 The Klein bottle 소절, topology/constructions.tex:378–494"
    checked: original
    note: "출처는 사각형의 변을 짝지어 붙이는 그림으로 두 공간을 만들고, 2차원 세포가 붙는 차례를 원환면에서는 aba⁻¹b⁻¹, 클라인 병에서는 abab⁻¹ 로 적는다. (1)의 네 경로류의 곱이 출처의 attaching word 에 해당한다. 클라인 병의 글자는 a 와 b 의 구실이 이 항목과 반대이다. 출처의 abab⁻¹ 에서 a 와 b 를 맞바꾸면 baba⁻¹ 이고, 이것은 aba⁻¹b 의 켤레이다. 출처도 클라인 병을 3차원에서는 자기 자신과 만나지 않게 만들 수 없다고 적고, 자기 자신과 만나는 그림을 싣는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "2.4.3 소절 Quotient Spaces, Figure 2.4.1 과 그 설명, p. 17; 4.3.2 소절 CW Complexes, Example 4.3.1, p. 76; 4.3.3 소절 Homology of CW Complexes, Example 4.3.4, pp. 79–80"
    checked: original
    note: "출처는 직사각형의 마주 보는 변을 그대로 붙이면 원환면이고, 짧은 두 변을 비틀어 붙이고 긴 두 변을 그대로 붙이면 클라인 병이라고 설명한다. Example 4.3.1 은 원환면을 2차원 세포 하나, 1차원 세포 둘, 0차원 세포 하나로 나눈다. Example 4.3.4 는 두 공간을 직사각형을 접어 만든 것으로 보고 호몰로지를 구한다. 클라인 병의 H₁ 은 ℤ ⊕ ℤ₂ 이고, (4)의 (ii)의 아벨화와 같은 군이다. (3)의 함수 κ 는 변 s = 0 과 s = 1 을 비틀어 붙이고 t = 0 과 t = 1 을 그대로 붙이는 함수이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-22
---

:::statement
$\mathbb{T}$, $e$, $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, $\eta_1$과 $\eta_{m,n}$, $\Lambda$는 [[fundamental-group-of-circle|원의 기본군]]과 [[fundamental-group-of-torus|원환면의 기본군]]의 것이다. $D = C(0, 1) \subseteq \mathbb{C}$이고, "$q$를 따라 $A$에 원판을 붙인 공간"은 [[attaching-a-disk|원판을 붙인 공간의 기본군]]의 것이다. 표시와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, 연속 경로를 잇는 것과 거꾸로 가는 것은 [[continuous-path|연속 경로]]의 것이다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다.

**닫힌 사각형.** [[torus|원환면]]과 같이 $Q = [0, 1] \times [0, 1]$이고, $Q$의 **테두리**를
$$
\begin{aligned}
\partial Q = \{&(s, t) \in Q : \\
&s \in \{0, 1\} \text{이거나 } t \in \{0, 1\}\}
\end{aligned}
$$
로 쓴다. $\partial Q$의 네 변을 차례로 지나는 연속 경로를, $t \in [0, 1]$에서
$$
\begin{aligned}
\ell_1(t) &= (t, 0), \\
\ell_2(t) &= (1, t), \\
\ell_3(t) &= (1 - t, 1), \\
\ell_4(t) &= (0, 1 - t)
\end{aligned}
$$
로 정하고 $\rho = (\ell_1 \ast \ell_2) \ast (\ell_3 \ast \ell_4)$라 하자. $\rho$는 $(0, 0)$에서의 $\partial Q$의 닫힌 연속 경로이다.

**클라인 병.** $(s, t) \in Q$에서의 값이
$$
\begin{aligned}
\kappa(s, t) = \bigl(&(2 + \cos 2\pi t)\,e(s), \\
&(\sin 2\pi t)\,e(\tfrac{s}{2})\bigr)
\end{aligned}
$$
인 함수 $\kappa : Q \to \mathbb{C} \times \mathbb{C}$의 상 $\mathbf{K} = \kappa(Q)$에 부분공간 위상을 준 것을 **클라인 병**(Klein bottle)이라 한다. $t \in [0, 1]$에서
$$
\begin{aligned}
\alpha(t) &= (3e(t),\ 0), \\
\beta(t) &= (2 + \cos 2\pi t,\ \sin 2\pi t)
\end{aligned}
$$
로 두면 $\alpha$와 $\beta$는 $x_0 = (3, 0)$에서의 $\mathbf{K}$의 닫힌 연속 경로이다.

다음이 성립한다.

1. (사각형을 붙인 공간)
   - (i) $\Omega \circ e_0 = \rho$이고 $\Omega(\mathbb{T}) = \partial Q$인 위상동형사상 $\Omega : D \to Q$가 있다.
   - (ii) $\Omega$를 (i)과 같이 잡자. $Y$가 하우스도르프 공간이고 $A$가 $Y$의 닫힌집합이며 경로연결이고, $f : Q \to Y$가 연속이며 $f(\partial Q) \subseteq A$이고, $f$를 $Q - \partial Q$로 제한한 것이 $Y - A$로의 전단사라 하자. 그러면 $Y$는 $f \circ \Omega$를 따라 $A$에 원판을 붙인 공간이고, $f \circ \Omega \circ e_0 = f \circ \rho$이다. $A$에서의 경로류로
     $$
     \begin{aligned}
     &[f \circ \Omega \circ e_0] \\
     &\ = [f \circ \ell_1][f \circ \ell_2] \\
     &\quad\ [f \circ \ell_3][f \circ \ell_4]
     \end{aligned}
     $$
     이다.
2. (원환면) $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$은 $a$에서 $[\eta_{1,0}]$, $b$에서 $[\eta_{0,1}]$을 값으로 하는 함수로 표시 $\langle a, b \mid ab = ba \rangle$를 갖는다. 이것은 원환면의 기본군의 동형사상 $\Lambda$와 일치한다. 곧 $\Lambda$는 이 두 경로류를 $(1, 0)$과 $(0, 1)$로 보내고, $\mathbb{Z} \times \mathbb{Z}$는 이 두 원소로 같은 표시를 갖는다.
3. (클라인 병)
   - (i) $(s, t), (s', t') \in Q$에 대하여 $\kappa(s, t) = \kappa(s', t')$인 것은 정확히, $s = s'$이고 $t - t' \in \mathbb{Z}$이거나, $\{s, s'\} = \{0, 1\}$이고 $t + t' \in \mathbb{Z}$일 때이다. $\kappa : Q \to \mathbf{K}$는 몫사상이다.
   - (ii) $\mathbf{K}$는 콤팩트하고 경로연결인 하우스도르프 공간이다.
   - (iii) $\pi_1(\mathbf{K}, x_0)$은 $a$에서 $[\alpha]$, $b$에서 $[\beta]$를 값으로 하는 함수로 표시 $\langle a, b \mid aba^{-1}b = 1 \rangle$을 갖는다. 특히 $[\alpha][\beta][\alpha]^{-1} = [\beta]^{-1}$이다.
4. (클라인 병의 기본군)
   - (i) $[\alpha]$를 $\sigma$로, $[\beta]$를 $\tau$로 보내는 전사 준동형 $\pi_1(\mathbf{K}, x_0) \to \operatorname{D}_\infty$가 정확히 하나 있다. 여기서 $\operatorname{D}_\infty$, $\sigma$, $\tau$는 [[infinite-dihedral-group|무한 이면체군]]의 것이다. 따라서 $\pi_1(\mathbf{K}, x_0)$은 무한군이고 아벨군이 아니다.
   - (ii) $\pi_1(\mathbf{K}, x_0)$의 아벨화는 $\mathbb{Z} \times \mathbb{Z}_2$와 동형이다.
5. (두 공간의 구별) $\mathbf{K}$와 $\mathbb{T} \times \mathbb{T}$는 호모토피 동치가 아니고, 따라서 위상동형이 아니다. $\mathbf{K}$는 단일연결이 아니다.
:::

:::english
Let $\mathbb{T}$ be the unit circle in $\mathbb{C}$, $e(t) = \exp(2\pi i t)$, $e_0$ its restriction to $[0, 1]$, $D$ the closed unit disk, and $\eta_{m,n}(s) = (e(ms), e(ns))$. Let $\Lambda$ be the isomorphism $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \to \mathbb{Z} \times \mathbb{Z}$ sending $[\eta_{m,n}]$ to $(m, n)$.

**The closed square.** Let $Q = [0, 1] \times [0, 1]$ and let $\partial Q$ be the set of $(s, t) \in Q$ with $s \in \{0, 1\}$ or $t \in \{0, 1\}$. For $t \in [0, 1]$ let $\ell_1(t) = (t, 0)$, $\ell_2(t) = (1, t)$, $\ell_3(t) = (1 - t, 1)$, $\ell_4(t) = (0, 1 - t)$, and let $\rho = (\ell_1 \ast \ell_2) \ast (\ell_3 \ast \ell_4)$, a closed continuous path in $\partial Q$ at $(0, 0)$.

**The Klein bottle.** Define $\kappa : Q \to \mathbb{C} \times \mathbb{C}$ by $\kappa(s, t) = \bigl((2 + \cos 2\pi t)\,e(s), (\sin 2\pi t)\,e(\tfrac{s}{2})\bigr)$. The image $\mathbf{K} = \kappa(Q)$ with the subspace topology is called the **Klein bottle**. Let $\alpha(t) = (3e(t), 0)$ and $\beta(t) = (2 + \cos 2\pi t, \sin 2\pi t)$ for $t \in [0, 1]$. These are closed continuous paths in $\mathbf{K}$ at $x_0 = (3, 0)$.

The following hold.

1. (Gluing a square)
   - (i) There is a homeomorphism $\Omega : D \to Q$ with $\Omega \circ e_0 = \rho$ and $\Omega(\mathbb{T}) = \partial Q$.
   - (ii) Let $\Omega$ be as in (i). Let $Y$ be a Hausdorff space, $A$ a closed path-connected subset of $Y$, and $f : Q \to Y$ a continuous map with $f(\partial Q) \subseteq A$ which restricts to a bijection from $Q - \partial Q$ to $Y - A$. Then $Y$ is obtained by attaching a disk to $A$ along $f \circ \Omega$, and $f \circ \Omega \circ e_0 = f \circ \rho$. As path classes in $A$, $[f \circ \Omega \circ e_0] = [f \circ \ell_1][f \circ \ell_2][f \circ \ell_3][f \circ \ell_4]$.
2. (Torus) $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$ has the presentation $\langle a, b \mid ab = ba \rangle$ via the map sending $a$ to $[\eta_{1,0}]$ and $b$ to $[\eta_{0,1}]$. This agrees with $\Lambda$: it sends these two classes to $(1, 0)$ and $(0, 1)$, and $\mathbb{Z} \times \mathbb{Z}$ has the same presentation via these two elements.
3. (Klein bottle)
   - (i) For $(s, t), (s', t') \in Q$, $\kappa(s, t) = \kappa(s', t')$ if and only if $s = s'$ and $t - t' \in \mathbb{Z}$, or $\{s, s'\} = \{0, 1\}$ and $t + t' \in \mathbb{Z}$. The map $\kappa : Q \to \mathbf{K}$ is a quotient map.
   - (ii) $\mathbf{K}$ is a compact path-connected Hausdorff space.
   - (iii) $\pi_1(\mathbf{K}, x_0)$ has the presentation $\langle a, b \mid aba^{-1}b = 1 \rangle$ via the map sending $a$ to $[\alpha]$ and $b$ to $[\beta]$. In particular $[\alpha][\beta][\alpha]^{-1} = [\beta]^{-1}$.
4. (The fundamental group of the Klein bottle)
   - (i) There is exactly one surjective homomorphism $\pi_1(\mathbf{K}, x_0) \to \operatorname{D}_\infty$ sending $[\alpha]$ to $\sigma$ and $[\beta]$ to $\tau$, where $\operatorname{D}_\infty$ is the infinite dihedral group of the maps $\sigma(x) = -x$, $\tau(x) = x + 1$ of $\mathbb{Z}$ and their products. Hence $\pi_1(\mathbf{K}, x_0)$ is infinite and not abelian.
   - (ii) The abelianization of $\pi_1(\mathbf{K}, x_0)$ is isomorphic to $\mathbb{Z} \times \mathbb{Z}_2$.
5. (The two spaces differ) $\mathbf{K}$ and $\mathbb{T} \times \mathbb{T}$ are not homotopy equivalent, and hence not homeomorphic. $\mathbf{K}$ is not simply connected.
:::

## 직관

네모난 천의 마주 보는 변을 그대로 붙이면 원통을 거쳐 원환면이 됩니다. 한 쌍은 그대로 붙이고 다른 한 쌍은 방향을 뒤집어 붙이면 클라인 병이 됩니다. 두 경우 모두 천의 안쪽은 겹치지 않고, 네 변만 서로 붙어 한 점에서 만나는 두 원이 됩니다. 그러므로 두 공간은 두 원의 쐐기공간에 원판을 하나 붙인 것입니다.

두 원을 도는 경로류를 $a$, $b$라 하면, 붙이기 전에는 $a$와 $b$ 사이에 아무 관계가 없습니다. 천을 붙이면 관계가 하나 생기고, 그것은 천의 테두리를 한 바퀴 돌며 어느 원을 어느 방향으로 지나는지 읽은 것입니다. 원환면에서는 아래 변, 오른쪽 변, 위 변, 왼쪽 변이 $a$, $b$, $a^{-1}$, $b^{-1}$입니다. 이 곱이 항등원이라는 것은 $ab = ba$라는 말입니다. 클라인 병에서는 왼쪽 변과 오른쪽 변이 뒤집혀 붙으므로 $b$가 두 번 다 같은 방향으로 나타나고, 다듬으면 $aba^{-1} = b^{-1}$이 됩니다. $a$를 따라 한 바퀴 돌고 오면 $b$의 방향이 뒤집힌다는 뜻입니다.

식 $\kappa$도 이 그림대로 만든 것입니다. $s$를 고정하고 $t$를 움직이면 원 하나가 그려집니다. $s$가 $0$에서 $1$로 가는 동안 이 원은 첫 성분의 평면에서 원점 둘레를 한 바퀴 돌고, 둘째 성분에서는 $e(\tfrac{s}{2})$ 때문에 반 바퀴만 돕니다. 그래서 돌아왔을 때 $\sin 2\pi t$의 부호가 바뀌고, 원은 거꾸로 붙습니다. 클라인 병을 우리가 사는 공간에 그린 그림에서는 곡면이 스스로를 뚫고 지나가지만, $\mathbb{C} \times \mathbb{C}$에 놓인 $\mathbf{K}$는 (3)의 (i)에서 보듯 붙이기로 한 변에서만 겹칩니다.

강의 '단체 호몰로지 입문'의 [[klein-bottle-complex|클라인 병 모양 복합체]]는 유한집합들로 이루어진 복합체로, 여기의 $\mathbf{K}$와 다른 대상입니다. 이 항목은 그 복합체의 실현과 $\mathbf{K}$의 관계를 말하지 않습니다.

:::figure{name="fundamental-groups-of-torus-and-klein-bottle" alt="원환면과 클라인 병을 만드는 두 정사각형. 위와 아래 변은 둘 다 a이고 방향이 같다. 왼쪽과 오른쪽 변은 b인데 원환면에서는 방향이 같고 클라인 병에서는 반대이다. 테두리를 도는 점이 오른쪽 변 위에 있다."}
$Q$의 네 변이 가는 경로류와 그 방향입니다. 테두리의 점 $\rho(t)$를 옮기면 그 점과 한 점으로 붙는 곳이 동그라미로 나타납니다. 클라인 병에서 읽은 낱말 $ab^{-1}a^{-1}b^{-1}$이 항등원이라는 것은 (3)의 (iii)의 관계 $aba^{-1}b = 1$과 같은 말입니다.
:::

## 증명

:::idea
원판을 사각형으로 펴는 위상동형사상을, 원을 한 바퀴 도는 $e_0$이 정확히 네 변을 도는 $\rho$로 가도록 만든다. 그러면 두 공간 모두 두 원의 쐐기공간에 원판을 붙인 공간이 되고, 원판을 붙인 공간의 표시에 네 변의 경로류를 넣는다.
:::

:::hint
$c = (\tfrac{1}{2}, \tfrac{1}{2})$를 가운데로 하여, $D$의 반지름마다 $c$에서 $\partial Q$의 점으로 가는 선분을 대응시켜라.
:::

:::hint
$\kappa(1, t)$와 $\kappa(0, 1 - t)$를 견주어라.
:::

:::hint
$\alpha\beta^{-1}\alpha^{-1}\beta^{-1}$ 꼴의 관계의 역원을 켤레로 바꾸면 $aba^{-1}b$를 얻을 수 있는가?
:::

:::proof
$Q$는 콤팩트하고([[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)) 하우스도르프 공간이며, 복소수의 순서쌍의 집합 $\mathbb{C} \times \mathbb{C}$는 곱위상으로 하우스도르프 공간이다.

**(1)의 증명.** (i) $\rho$는 $[0, \tfrac{1}{4}]$, $[\tfrac{1}{4}, \tfrac{1}{2}]$, $[\tfrac{1}{2}, \tfrac{3}{4}]$, $[\tfrac{3}{4}, 1]$에서 각각 $\ell_1$, $\ell_2$, $\ell_3$, $\ell_4$를 네 배의 빠르기로 지난다. 네 경로는 각각 단사이고, 네 변은 이웃한 것끼리 꼭짓점 하나에서만 만나며 마주 보는 변은 만나지 않는다. 따라서 $\rho([0, 1]) = \partial Q$이고, $\rho(s) = \rho(s')$인 것은 정확히 $s = s'$이거나 $\{s, s'\} = \{0, 1\}$일 때, 곧 $e_0(s) = e_0(s')$일 때이다. $e_0$은 몫사상이므로 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $\overline{\rho} \circ e_0 = \rho$인 연속함수 $\overline{\rho} : \mathbb{T} \to \partial Q$가 있고, $\overline{\rho}$는 전단사이다.

$c = (\tfrac{1}{2}, \tfrac{1}{2})$로 두고, $\mathbb{R} \times \mathbb{R} = \mathbb{C}$의 덧셈과 실수를 곱하는 것을 성분마다 쓴다. $v = (v_1, v_2)$에 대하여 $N(v) = 2\max\{|v_1|, |v_2|\}$라 하면, 실수 $r \ge 0$에서 $N(rv) = rN(v)$이고, $N(v) = 0$인 것은 $v = 0$일 때뿐이며
$$
\begin{aligned}
Q &= \{p : N(p - c) \le 1\}, \\
\partial Q &= \{p : N(p - c) = 1\}
\end{aligned}
$$
이다. $\Omega(0) = c$로, $z \in D - \{0\}$이면
$$
\Omega(z) = c + |z|\Bigl(\overline{\rho}\Bigl(\frac{z}{|z|}\Bigr) - c\Bigr)
$$
로 정한다. 그러면 모든 $z \in D$에서 $N(\Omega(z) - c) = |z|$이므로 $\Omega(z) \in Q$이다. $z \in \mathbb{T}$이면 $\Omega(z) = \overline{\rho}(z)$이므로 $\Omega \circ e_0 = \rho$이고 $\Omega(\mathbb{T}) = \partial Q$이다.

$\Omega$는 $D - \{0\}$에서 연속함수들의 합성과 곱이므로 그 점들에서 연속이다. $\mathbb{C}$의 거리로 $|\Omega(z) - c| \le |\operatorname{Re}(\Omega(z) - c)| + |\operatorname{Im}(\Omega(z) - c)| \le N(\Omega(z) - c) = |z|$이므로 $0$에서도 연속이다. $\Omega(z) = \Omega(z')$이면 $|z| = |z'|$이다. 이 수가 $0$이면 $z = z' = 0$이고, 아니면 $\overline{\rho}(z/|z|) = \overline{\rho}(z'/|z'|)$에서 $z = z'$이다. $p \in Q$, $p \ne c$이면 $r = N(p - c) \in (0, 1]$에서 $c + r^{-1}(p - c) \in \partial Q$이므로 이것은 어떤 $u \in \mathbb{T}$에서의 $\overline{\rho}(u)$이고 $\Omega(ru) = p$이다. 따라서 $\Omega$는 연속인 전단사이고, $D$가 콤팩트하고 $Q$가 하우스도르프이므로 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)).

(ii) $\Omega$는 $B(0, 1)$에서 $Q - \partial Q$로의 전단사이고 $\Omega(\mathbb{T}) = \partial Q$이므로, $f \circ \Omega$는 원판을 붙인 공간의 조건 (가), (나)를 만족한다. $f \circ \rho = \bigl((f \circ \ell_1) \ast (f \circ \ell_2)\bigr) \ast \bigl((f \circ \ell_3) \ast (f \circ \ell_4)\bigr)$이므로(연속 경로의 (4)) 경로류의 등식이 나온다.

**(2)의 증명.** $Y = \mathbb{T} \times \mathbb{T}$, $A = (\mathbb{T} \times \{1\}) \cup (\{1\} \times \mathbb{T})$, $f = E$라 하자. 여기서 $E(s, t) = (e_0(s), e_0(t))$는 원환면 항목의 함수이다. $A$는 $1$과 $1$에서 붙인 쐐기공간 $\mathbb{T} \vee \mathbb{T}$([[wedge-of-spaces|쐐기공간과 그 기본군]])이고, 경로연결이며 $Y$의 닫힌집합이다. $e_0(s) = 1$인 것은 $s \in \{0, 1\}$일 때뿐이므로 $E(s, t) \in A$인 것은 정확히 $(s, t) \in \partial Q$일 때이다. $E$는 전사이고 $Q - \partial Q$에서 단사이다(원환면의 (2)와 (1)). 따라서 (1)의 (ii)를 쓸 수 있다. $t \in [0, 1]$에서
$$
\begin{aligned}
E(\ell_1(t)) &= (e(t), 1) = \eta_{1,0}(t), \\
E(\ell_2(t)) &= (1, e(t)) = \eta_{0,1}(t), \\
E(\ell_3(t)) &= \eta_{1,0}(1 - t), \\
E(\ell_4(t)) &= \eta_{0,1}(1 - t)
\end{aligned}
$$
이므로, $A$에서의 경로류 $a' = [\eta_{1,0}]$, $b' = [\eta_{0,1}]$에 대하여 $[E \circ \Omega \circ e_0] = a'b'a'^{-1}b'^{-1}$이다. [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 (6)의 (ii)에 의해 $a' \ne b'$이고 $\{a', b'\}$은 $\pi_1(A, (1, 1))$의 자유 기저이다. 따라서 $\pi_1(A, (1, 1))$은 $a$를 $a'$으로, $b$를 $b'$으로 보내는 함수로 표시 $\langle a, b \mid \ \rangle$을 갖는다. 원판을 붙인 공간의 (4)를 $w = aba^{-1}b^{-1}$에 쓰면 주장한 표시를 얻는다. "$ab = ba$"는 원소 $ab(ba)^{-1} = aba^{-1}b^{-1}$이다. 원환면의 기본군의 (2)에 의해 $\Lambda([\eta_{1,0}]) = (1, 0)$, $\Lambda([\eta_{0,1}]) = (0, 1)$이고, 끝의 말은 [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (3)이다.

**(3)의 증명.** (i) $\kappa(s, t) = \kappa(s', t')$이라 하자. 첫 성분의 절댓값은 $2 + \cos 2\pi t \ge 1$이므로 $\cos 2\pi t = \cos 2\pi t'$이고 $e(s) = e(s')$이다. 따라서 $s = s'$이거나 $\{s, s'\} = \{0, 1\}$이다. 앞의 경우에는 둘째 성분을 $0$이 아닌 $e(\tfrac{s}{2})$로 나누어 $\sin 2\pi t = \sin 2\pi t'$을 얻는다. 그러면 $e(t) = e(t')$이고 $t - t' \in \mathbb{Z}$이다. 뒤의 경우에는 $e(0) = 1$이고 $e(\tfrac{1}{2}) = -1$이므로 $\sin 2\pi t = -\sin 2\pi t'$이다. 그러면 $e(t) = \overline{e(t')} = e(-t')$이고 $t + t' \in \mathbb{Z}$이다. 거꾸로 두 조건 가운데 하나가 성립하면 같은 계산으로 두 값이 같다.

$\kappa$는 연속이고 $Q$는 콤팩트하며 $\mathbf{K}$는 하우스도르프 공간 $\mathbb{C} \times \mathbb{C}$의 부분공간이므로, $\kappa : Q \to \mathbf{K}$는 몫사상이다([[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)).

(ii) $\mathbf{K}$는 콤팩트하고 경로연결인 $Q$의 연속 상이다. $Q$의 두 점은 선분으로 이어지므로 $Q$는 경로연결이다.

(iii) $A = \kappa(\partial Q)$라 하자. $t \in [0, 1]$에서
$$
\begin{aligned}
\kappa(\ell_1(t)) &= (3e(t), 0) = \alpha(t), \\
\kappa(\ell_2(t)) &= (2 + \cos 2\pi t, -\sin 2\pi t) \\
&= \beta(1 - t), \\
\kappa(\ell_3(t)) &= (3e(1 - t), 0) = \alpha(1 - t), \\
\kappa(\ell_4(t)) &= \beta(1 - t)
\end{aligned}
$$
이므로 $A$는 $\alpha$의 상과 $\beta$의 상의 합집합이다.

*$A$는 두 원의 쐐기공간이다.* $g_1(z) = (3z, 0)$과 $g_2(z) = (2 + \operatorname{Re} z, \operatorname{Im} z)$는 $\mathbb{T}$에서 $A$로 가는 연속함수이고 $g_1(1) = g_2(1) = x_0$이다. $e(t) = \cos 2\pi t + i\sin 2\pi t$이므로 $g_1 \circ \eta_1 = \alpha$, $g_2 \circ \eta_1 = \beta$이다. 쐐기공간과 그 기본군의 (2)에 의해, $(z, 1)$을 $g_1(z)$로, $(1, z)$를 $g_2(z)$로 보내는 연속함수 $\psi : \mathbb{T} \vee \mathbb{T} \to A$가 있다. $\psi$는 전사이다. $g_1$과 $g_2$는 단사이고, $g_1(z) = g_2(z')$이면 $\operatorname{Im} z' = 0$이므로 $z' \in \{1, -1\}$이고, $3z$의 절댓값은 $3$인데 $2 + \operatorname{Re} z'$은 $3$이거나 $1$이므로 $z' = 1$이고 $z = 1$이다. 따라서 $\psi$는 단사이다. $\mathbb{T} \vee \mathbb{T}$는 콤팩트하므로 $\psi$는 위상동형사상이다. 원 n개의 쐐기공간의 기본군의 (6)의 (ii)를 $\psi_*$로 옮기면, $A$에서의 경로류 $a' = [\alpha]$와 $b' = [\beta]$는 서로 다르고 $\{a', b'\}$은 $\pi_1(A, x_0)$의 자유 기저이다.

*원판을 붙인다.* $A$는 콤팩트하므로 $\mathbf{K}$의 닫힌집합이고 경로연결이다. $(s, t) \in Q - \partial Q$이고 $(s', t') \in Q$이며 $\kappa(s, t) = \kappa(s', t')$이면, (i)에서 $s \notin \{0, 1\}$이므로 $s = s'$이고 $t - t' \in \mathbb{Z}$이며, $0 < t < 1$이고 $0 \le t' \le 1$이므로 $t = t'$이다. 따라서 $\kappa$는 $Q - \partial Q$에서 $\mathbf{K} - A$로의 전단사이다. (1)의 (ii)에 의해 $\mathbf{K}$는 $\kappa \circ \Omega$를 따라 $A$에 원판을 붙인 공간이고
$$
[\kappa \circ \Omega \circ e_0] = a'b'^{-1}a'^{-1}b'^{-1}
$$
이다. 원판을 붙인 공간의 (4)에 의해 $\pi_1(\mathbf{K}, x_0)$은 $a$에서 $[\alpha]$, $b$에서 $[\beta]$를 값으로 하는 함수로 표시 $\langle a, b \mid w \rangle$, $w = ab^{-1}a^{-1}b^{-1}$을 갖는다. $w^{-1} = baba^{-1}$이고
$$
b^{-1}w^{-1}b = aba^{-1}b
$$
이므로 [[normal-closure|정규닫힘]]의 (5)의 (iii)에 의해 $w$와 $aba^{-1}b$의 정규닫힘은 같다. 따라서 같은 함수로 표시 $\langle a, b \mid aba^{-1}b = 1 \rangle$을 갖는다. 이 관계에서 $[\alpha][\beta][\alpha]^{-1}[\beta]$는 항등원이다.

**(4)의 증명.** (i) 무한 이면체군의 (2)에 의해 $\sigma\tau\sigma^{-1} = \tau^{-1}$이므로 $\sigma\tau\sigma^{-1}\tau$는 항등원이다. 생성원과 관계로 정한 군의 (3)과 (6)에 의해 $[\alpha]$를 $\sigma$로, $[\beta]$를 $\tau$로 보내는 준동형이 정확히 하나 있고, $\{\sigma, \tau\}$가 $\operatorname{D}_\infty$를 생성하므로 전사이다. $\operatorname{D}_\infty$는 무한군이고 아벨군이 아니므로 $\pi_1(\mathbf{K}, x_0)$도 그렇다.

(ii) (3)의 (iii)과 [[abelianization-of-a-presentation|표시의 아벨화]]의 (6), (7)이다.

**(5)의 증명.** $\mathbf{K}$와 $\mathbb{T} \times \mathbb{T}$가 호모토피 동치이면 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)과 [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 $\pi_1(\mathbf{K}, x_0) \cong \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$이다. 왼쪽은 아벨군이 아니고 오른쪽은 아벨군이므로 그럴 수 없다. 위상동형인 두 공간은 호모토피 동치이다([[homotopy-equivalence|호모토피 동치]]의 (1)). $\pi_1(\mathbf{K}, x_0)$은 자명군이 아니므로 $\mathbf{K}$는 단일연결이 아니다.
:::

## 예시와 반례

:::example[클라인 병에서 경로류를 줄이기]
$a = [\alpha]$, $b = [\beta]$로 쓰면 $ab = b^{-1}a$이고, 역원을 취해 정리하면 $ab^{-1} = ba$입니다. 이 두 식으로 $a$를 오른쪽으로 옮길 수 있습니다. 예를 들어
$$
\begin{aligned}
abab &= (ab)(ab) = (b^{-1}a)(ab) \\
&= b^{-1}a(b^{-1}a) = b^{-1}(ab^{-1})a \\
&= b^{-1}(ba)a = a^2
\end{aligned}
$$
입니다. $(ab)^2 = a^2$이지만 $ab \ne a$입니다. $b$가 항등원이 아니기 때문입니다.
:::

:::example[한 점을 뺀 원환면과 클라인 병]
원판을 붙인 공간의 (2)의 (ii)에 의해 원환면에서 $E(\tfrac{1}{2}, \tfrac{1}{2}) = (-1, -1)$을 뺀 공간은 $\mathbb{T} \vee \mathbb{T}$로 변형 수축되고, 클라인 병에서 $\kappa(\tfrac{1}{2}, \tfrac{1}{2}) = (-1, 0)$을 뺀 공간도 두 원의 쐐기공간과 위상동형인 부분집합으로 변형 수축됩니다. 그러므로 이렇게 한 점을 뺀 두 공간은 호모토피 동치이고, 그 기본군은 둘 다 원소가 둘인 자유 기저를 갖습니다. 원환면과 클라인 병의 차이는 마지막에 붙이는 원판의 테두리가 두 원을 지나는 차례에만 있습니다.
:::

:::counterexample[사각형을 두 겹으로 덮은 원환면]
$f(s, t) = (e(2s), e(t))$는 $Q$에서 $\mathbb{T} \times \mathbb{T}$로 가는 연속인 전사이고 $\partial Q$를 $\mathbb{T} \vee \mathbb{T}$ 안으로 보냅니다. 네 변의 경로류를 곱하면 $a^2ba^{-2}b^{-1}$이지만, 표시 $\langle a, b \mid a^2b = ba^2 \rangle$은 원환면의 기본군의 표시가 아닙니다. $a$를 $\sigma$로, $b$를 $\tau$로 보내면 $\sigma^2$이 항등원이어서 관계가 지켜지고, $\sigma\tau \ne \tau\sigma$이므로 이 표시로 정한 군은 아벨군이 아닙니다. $f$는 $Q - \partial Q$에서 단사가 아니고, $f(\tfrac{1}{2}, t) = (1, e(t))$는 안쪽의 점인데도 $\mathbb{T} \vee \mathbb{T}$에 듭니다. (1)의 (ii)의 가정이 깨진 것입니다.
:::

## 확인 질문

:::check[$\pi_1(\mathbf{K}, x_0)$에서 $[\alpha]^2$은 $[\beta]$와 교환되는가?]
교환됩니다. $a = [\alpha]$, $b = [\beta]$로 쓰면 $aba^{-1} = b^{-1}$이므로 $a^2ba^{-2} = ab^{-1}a^{-1} = (aba^{-1})^{-1} = b$입니다. $a^2$은 $a$와도 교환되므로 군 전체의 원소와 교환됩니다.
:::

:::check[$[\beta]$의 위수는 유한한가? 아벨화에서 $[\beta]$의 상의 위수는 얼마인가?]
$[\beta]$의 위수는 무한합니다. (4)의 (i)의 준동형이 $[\beta]$를 위수가 무한한 $\tau$로 보내기 때문입니다. 아벨화에서는 관계 $aba^{-1}b = 1$이 $b^2 = 1$이 되므로 $[\beta]$의 상은 $\mathbb{Z} \times \mathbb{Z}_2$의 $(0, [1])$에 대응하고 위수는 $2$입니다.
:::
