---
title: 원환면과 원 위 사상의 예
title_en: Examples on the Torus and Maps of the Circle
aliases: [원환면 위의 닫힌 연속 경로의 예, 원기둥과 원환면, 켤레 사상의 감는 수, cylinder and torus, examples of maps of the circle]
kind: proposition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 원환면 위의 닫힌 연속 경로의 경로류를 두 성분의 감는 수로 읽는 예, 이어 붙이는 순서가 다른 두 닫힌 연속 경로가 함수로는 달라도 같은 경로류에 드는 예, 원기둥 𝕋 × [0, 1] 이 원환면처럼 콤팩트이고 경로연결인 하우스도르프 공간이지만 기본군이 ℤ 와 동형이어서 원환면과 위상동형이 아니라는 것, 켤레 사상과 z 를 (2z + 1)/|2z + 1| 로 보내는 사상의 감는 수를 모았다.
requires: [set, function, cartesian-product, function-composition, real-number-arithmetic, interval, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, unit-circle-parametrization, topological-space, continuous-map, composition-of-continuous-maps, homeomorphism, product-topology, closed-interval-is-compact, product-of-compact-spaces, metric-space-is-hausdorff, hausdorff-subspace-and-product, path-connected-space, product-of-path-connected-spaces, path-connected-subsets-of-reals, circle-from-interval, continuous-path, path-homotopy, homotopy-of-maps, fundamental-group, fundamental-group-of-convex-sets, induced-homomorphism, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, fundamental-group-of-a-product, fundamental-group-of-circle, winding-number, properties-of-winding-number, dog-on-a-leash, fundamental-group-of-torus, degree-of-circle-map, group-isomorphism, external-direct-product, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, Proposition product-fundamental-group (content/homotopy.tex:280–286); Covering spaces and fundamental groups of spheres 소절, Theorem fundamental-group-of-spheres 뒤의 Corollary (content/homotopy.tex:306–312); Tⁿ 이 연결이라는 Proposition (content/connectedness.tex:123–125); Tⁿ 이 콤팩트라는 Example (content/compactness.tex:116–118)"
    checked: original
    note: "출처의 Corollary 는 Sⁿ 과 Tᵐ 이 위상동형인 것이 정확히 n = m = 1 일 때라고 진술하고 기본군을 비교해 증명한다. 이 항목의 (3)은 같은 방법(곱공간의 기본군으로 기본군을 계산해 비교한다)으로 원기둥과 원환면을 가른다. 반례 '콤팩트, 경로연결, 하우스도르프로는 가르지 못한다'가 쓰는 원환면의 성질 가운데 연결성과 콤팩트성은 출처가 Tⁿ 에 대하여 connectedness.tex 의 명제(Sⁿ 과 Tⁿ 은 연결이다)와 compactness.tex 의 예(S¹ 이 콤팩트이면 티호노프 정리로 Tⁿ 도 콤팩트이다)로 적는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절, 3.4 Applications of π₁(S¹), Corollary 3.5 (cc.tex:1100–1109, p. 9); 4.1절 Fundamental groups of knot and link complements 의 첫 문단 (cc.tex:1647–1654, p. 14)"
    checked: original
    note: "출처 Corollary 3.5 는 z → zⁿ 이 [ω] → [ω]ⁿ 을 유도한다고 진술한다. 이 항목의 (4)의 끝 문장((q_{−1})_* 는 모든 a 를 a⁻¹ 로 보낸다)은 그 n = −1 경우이다. 4.1절 첫 문단은 두 여공간의 기본군 ℤ × ℤ 와 ℤ ∗ ℤ 가 달라 위상동형이 아니라고 적고, 이 항목의 (3)도 기본군이 달라 위상동형이 아니라는 것을 보인다."
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Exercise 4.5.4 (p. 112)"
    checked: original
    note: "출처 Exercise 4.5.4 (a)는 ℂ ∖ {0} 의 닫힌 경로가 그 안에서 상이 단위원에 드는 경로와 호모토픽임을 보이라고 한다. 이 항목의 (5)는 닫힌 경로 2e₀ + 1 을 원으로 옮긴 u_{2e₀+1,0} 이 원 위의 사상 n 에서 온다는 것과 그 감는 수를 계산한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
원 $\mathbb{T}$와 그 곱, 켤레 $\overline{z}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e$, $e_0$과 $\mathbb{C}$, $\mathbb{R}$, 그 부분집합의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 원환면 $\mathbb{T} \times \mathbb{T}$는 [[torus|원환면]]의 것이다. 연속 경로와 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류는 [[path-homotopy]]의 것이며, 닫힌 연속 경로와 기본군은 [[fundamental-group]]의 것이다. 호모토픽, 영호모토픽은 [[homotopy-of-maps|사상의 호모토피]]의 것이고, 호모토피 동치는 [[homotopy-equivalence]], 위상동형사상은 [[homeomorphism]], 경로연결 공간은 [[path-connected-space]]의 것이다. 닫힌 연속 경로 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의, 감는 수 $W(\gamma, a)$와 $u_{\gamma,a}$는 [[winding-number|감는 수]]의, 성분 $\gamma_1$, $\gamma_2$와 $\eta_{m,n}$과 동형사상 $\Lambda$는 [[fundamental-group-of-torus|원환면의 기본군]]의, 거듭제곱 사상 $q_n$과 원 위의 연속함수의 감는 수는 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 것이다.

다음이 성립한다.

1. (경로류를 감는 수로 읽기) $s \in [0, 1]$에서의 값이
   $$
   \gamma(s) = \bigl(e(2s^2),\ \overline{\eta_3(s)}\bigr)
   $$
   인 함수 $\gamma : [0, 1] \to \mathbb{T} \times \mathbb{T}$는 $(1, 1)$에서의 닫힌 연속 경로이고, 그 둘째 성분은 $\eta_{-3}$이며, $\Lambda([\gamma]) = (2, -3)$이다. 따라서 $\gamma$는 $\eta_{2,-3}$과 경로 호모토픽이다.
2. (이어 붙이는 순서) $\eta_{1,0} \ast \eta_{0,1}$과 $\eta_{0,1} \ast \eta_{1,0}$은 둘 다 $\eta_{1,1}$과 경로 호모토픽이다. 그러나 $s = \tfrac{1}{4}$에서의 값이 각각 $(-1, 1)$과 $(1, -1)$이어서 두 함수는 서로 다르다.
3. (원기둥) $\mathbb{T} \times [0, 1]$에 곱위상을 주면 이것은 콤팩트이고 경로연결인 하우스도르프 공간이다. 모든 $(z, r) \in \mathbb{T} \times [0, 1]$에서 $\pi_1(\mathbb{T} \times [0, 1], (z, r)) \cong \mathbb{Z}$이다. 따라서 $\mathbb{T} \times [0, 1]$은 원환면 $\mathbb{T} \times \mathbb{T}$와 호모토피 동치가 아니고, 위상동형도 아니다.
4. (켤레) 켤레 사상 $q_{-1}$, 곧 $z$를 $\overline{z}$로 보내는 함수 $\mathbb{T} \to \mathbb{T}$의 감는 수는 $-1$이다. 따라서 $q_{-1}$은 항등함수와 호모토픽이 아니고 영호모토픽도 아니다. $(q_{-1})_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$은 모든 $a$를 $a^{-1}$로 보낸다.
5. (원 위에서 조금 민 사상) 모든 $z \in \mathbb{T}$에서 $2z + 1 \ne 0$이고, $z$에서의 값이
   $$
   \nu(z) = \frac{2z + 1}{|2z + 1|}
   $$
   인 함수 $\nu : \mathbb{T} \to \mathbb{T}$가 있다. $\nu$는 연속이고 $\nu \circ e_0 = u_{2e_0 + 1, 0}$이며, $\nu$의 감는 수는 $1$이다. 따라서 $\nu$는 항등함수와 호모토픽이다.
:::

:::english
The circle $\mathbb{T}$, its multiplication and conjugation $\overline{z}$ are as in the entry on the parametrization of $\mathbb{T}$; the maps $e$, $e_0$ and the topologies on $\mathbb{C}$, $\mathbb{R}$ and their subsets as in the entry on the circle obtained from an interval. The torus $\mathbb{T} \times \mathbb{T}$ is as in the entry on the torus. Paths and the concatenation $\gamma \ast \delta$ are as in the entry on paths; "path homotopic" and path classes as in the entry on path homotopies; loops and the fundamental group as in the entry on the fundamental group. "Homotopic" and "null-homotopic" are as in the entry on homotopies of maps; homotopy equivalence, homeomorphisms and path-connected spaces as in the corresponding entries. The loops $\eta_n$ are as in the entry on the fundamental group of the circle; the winding number $W(\gamma, a)$ and $u_{\gamma,a}$ as in the entry on winding numbers; the components $\gamma_1$, $\gamma_2$, the loops $\eta_{m,n}$ and the isomorphism $\Lambda$ as in the entry on the fundamental group of the torus; the power maps $q_n$ and the winding number of a continuous map of the circle as in the entry on winding numbers of maps of the circle.

The following hold.

1. (Reading path classes from winding numbers) The function $\gamma : [0, 1] \to \mathbb{T} \times \mathbb{T}$ with value
   $$
   \gamma(s) = \bigl(e(2s^2),\ \overline{\eta_3(s)}\bigr)
   $$
   at $s \in [0, 1]$ is a loop based at $(1, 1)$, its second component is $\eta_{-3}$, and $\Lambda([\gamma]) = (2, -3)$. Hence $\gamma$ is path homotopic to $\eta_{2,-3}$.
2. (Order of concatenation) $\eta_{1,0} \ast \eta_{0,1}$ and $\eta_{0,1} \ast \eta_{1,0}$ are both path homotopic to $\eta_{1,1}$. But their values at $s = \tfrac{1}{4}$ are $(-1, 1)$ and $(1, -1)$ respectively, so the two functions are different.
3. (The cylinder) With the product topology, $\mathbb{T} \times [0, 1]$ is a compact, path-connected Hausdorff space. For every $(z, r) \in \mathbb{T} \times [0, 1]$, $\pi_1(\mathbb{T} \times [0, 1], (z, r)) \cong \mathbb{Z}$. Hence $\mathbb{T} \times [0, 1]$ is not homotopy equivalent to the torus $\mathbb{T} \times \mathbb{T}$, and not homeomorphic to it.
4. (Conjugation) The conjugation map $q_{-1}$, i.e. the function $\mathbb{T} \to \mathbb{T}$ sending $z$ to $\overline{z}$, has winding number $-1$. Hence $q_{-1}$ is neither homotopic to the identity nor null-homotopic. The map $(q_{-1})_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$ sends every $a$ to $a^{-1}$.
5. (A slightly pushed map of the circle) For all $z \in \mathbb{T}$, $2z + 1 \ne 0$, and there is a function $\nu : \mathbb{T} \to \mathbb{T}$ with value
   $$
   \nu(z) = \frac{2z + 1}{|2z + 1|}
   $$
   at $z$. The map $\nu$ is continuous, $\nu \circ e_0 = u_{2e_0 + 1, 0}$, and the winding number of $\nu$ is $1$. Hence $\nu$ is homotopic to the identity.
:::

## 직관

원환면 위의 닫힌 연속 경로는 성분마다 감는 수를 재면 어느 경로류에 드는지 바로 알 수 있습니다((1)). 기본군이 아벨군이라는 것은 "먼저 도넛을 둘러 간 뒤 굵기를 둘러 가기"와 "먼저 굵기를 둘러 간 뒤 도넛을 둘러 가기"가 함수로는 달라도 같은 경로류라는 뜻입니다((2)).

원기둥은 원환면의 한 원을 닫힌구간으로 바꾼 것입니다. 콤팩트, 경로연결, 하우스도르프만 보면 원환면과 같지만, 닫힌구간 쪽 방향으로는 줄여지지 않는 닫힌 연속 경로가 없어서 기본군이 하나의 $\mathbb{Z}$로 줄어듭니다((3)).

## 증명

:::proof
아래에서 "원환면 (2)"처럼 쓴 것은 [[fundamental-group-of-torus|원환면의 기본군]]의 번호이고, "사상 (3)"은 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의, "원 (1)"은 [[fundamental-group-of-circle|원의 기본군]]의, "곱 (3)"은 [[fundamental-group-of-a-product|곱공간의 기본군]]의, "닫힌구간 원 (1)"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이다.

**(1).** 둘째 성분: 사상 (2)에 의해 $\eta_3 = q_3 \circ e_0$이고 그 값 $\eta_3(s)$는 $\mathbb{T}$에 들고, 사상 (2)에 의해 $\overline{\eta_3(s)} = q_{-1}(q_3(e_0(s))) = q_{-3}(e_0(s)) = \eta_{-3}(s)$이다. 첫째 성분: $s$에서의 값이 $2s^2$인 함수 $\lambda : [0, 1] \to \mathbb{R}$는 연속이므로 닫힌구간 원 (1)의 (i)에 의해 $e \circ \lambda$는 $\mathbb{T}$의 연속 경로이고, 닫힌구간 원 (1)의 (ii)에 의해 $e(\lambda(0)) = e(0) = 1$, $e(\lambda(1)) = e(2) = 1$이다. 곱 (1)의 (ii)에 의해 두 성분을 짝지은 $\gamma$는 $(1, 1)$에서 $(1, 1)$로 가는 연속 경로이다.

$\lambda$는 정의에 의해 $e \circ \lambda$의 $e$를 통한 들어올림이므로 [[winding-number|감는 수]]의 (4)에 의해 $W(\gamma_1, 0) = \lambda(1) - \lambda(0) = 2$이다. 원 (1)과 감는 수 (4)에 의해 $W(\gamma_2, 0) = W(\eta_{-3}, 0) = \phi_0([\eta_{-3}]) = -3$이다. 원환면 (2)에 의해 $\Lambda([\gamma]) = (2, -3)$이고, 원환면 (3)의 (ii)에 의해 $\gamma$는 $\eta_{2,-3}$과 경로 호모토픽이다.

**(2).** 원환면 (1)의 (ii)에 의해 $\eta_{1,0}$, $\eta_{0,1}$은 $(1, 1)$에서의 닫힌 연속 경로이므로 두 이은 연속 경로가 정해진다. [[fundamental-group|기본군]]의 (2)와 원환면 (3)의 (iii)에 의해
$$
\begin{aligned}
[\eta_{1,0} \ast \eta_{0,1}] &= [\eta_{1,0}][\eta_{0,1}] = [\eta_{1,1}], \\
[\eta_{0,1} \ast \eta_{1,0}] &= [\eta_{0,1}][\eta_{1,0}] = [\eta_{1,1}]
\end{aligned}
$$
이고, 기본군 (1)에 의해 둘 다 $\eta_{1,1}$과 경로 호모토픽이다. [[continuous-path|연속 경로]]의 (3)에 의해 $(\eta_{1,0} \ast \eta_{0,1})(\tfrac{1}{4}) = \eta_{1,0}(\tfrac{1}{2}) = (e(\tfrac{1}{2}), e(0))$이고 $(\eta_{0,1} \ast \eta_{1,0})(\tfrac{1}{4}) = \eta_{0,1}(\tfrac{1}{2}) = (e(0), e(\tfrac{1}{2}))$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{2}) = \exp(i\pi) = -1$이고 $e(0) = 1$이므로 두 값은 $(-1, 1)$과 $(1, -1)$이며, $-1 \ne 1$이므로 서로 다르다.

**(3).** 닫힌구간 원 (4)에 의해 $\mathbb{T}$는 콤팩트이고 경로연결인 하우스도르프 공간이다. [[closed-interval-is-compact|닫힌구간은 콤팩트하다]]의 (1)에 의해 $[0, 1]$은 콤팩트이고, [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 경로연결이며, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)과 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱]]의 (1)에 의해 하우스도르프 공간이다. [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (2), [[product-of-path-connected-spaces|경로연결 공간의 곱]]의 (1), 하우스도르프 공간의 부분공간과 곱의 (2)의 (i)에 의해 $\mathbb{T} \times [0, 1]$은 콤팩트이고 경로연결인 하우스도르프 공간이다.

곱 (3)에 의해 $\pi_1(\mathbb{T} \times [0, 1], (z, r)) \cong \pi_1(\mathbb{T}, z) \times \pi_1([0, 1], r)$이다. [[fundamental-group-of-convex-sets|볼록집합의 기본군]]의 (1)과 (3)의 (ii)에 의해 $\pi_1([0, 1], r)$은 원소가 하나뿐인 군 $\{[c]\}$이므로, [[external-direct-product|두 군의 직곱]]의 (4)의 (iii)에 의해 $\pi_1(\mathbb{T}, z) \times \{[c]\} \cong \pi_1(\mathbb{T}, z)$이고, 원 (6)에 의해 이것은 $\mathbb{Z}$와 동형이다. [[group-isomorphism|군 동형사상]]의 (2)의 추이에 의해 $\pi_1(\mathbb{T} \times [0, 1], (z, r)) \cong \mathbb{Z}$이다.

$\mathbb{T} \times \mathbb{T}$와 $\mathbb{T} \times [0, 1]$이 호모토피 동치라 하자. 호모토피 동치사상 $f : \mathbb{T} \times \mathbb{T} \to \mathbb{T} \times [0, 1]$이 있고, [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1)) \cong \pi_1(\mathbb{T} \times [0, 1], f(1, 1)) \cong \mathbb{Z}$이다. 원환면 (2)와 군 동형사상의 (2)의 대칭과 추이에 의해 $\mathbb{Z} \times \mathbb{Z} \cong \mathbb{Z}$가 되어 원환면 (5)에 어긋난다. [[homotopy-equivalence|호모토피 동치]]의 (1)에 의해 위상동형인 두 공간은 호모토피 동치이므로 둘은 위상동형도 아니다.

**(4).** 사상 (2)에 의해 $q_{-1}$은 연속이고 감는 수는 $-1$이며, $q_1$은 항등함수이고 그 감는 수는 $1$이다. $-1 \ne 1$이고 $-1 \ne 0$이므로 사상 (3)의 (i), (iii)에 의해 $q_{-1}$은 항등함수와 호모토픽이 아니고 영호모토픽도 아니다. $q_{-1}(1) = \overline{1} = 1$이므로 사상 (5)에 의해 $(q_{-1})_*(a) = a^{-1}$이다.

**(5).** $2z + 1 = 0$이면 $z = -\tfrac{1}{2}$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|-\tfrac{1}{2}| = \tfrac{1}{2} \ne 1$이므로 $z \notin \mathbb{T}$이다. 따라서 $z \in \mathbb{T}$이면 $2z + 1 \ne 0$이다. $\delta = 2e_0 + 1$, 곧 $s$에서의 값이 $2e_0(s) + 1$인 함수는 [[properties-of-winding-number|감는 수의 성질]]의 (1)에 의해 $\delta(0) = \delta(1)$인 $\mathbb{C}$의 연속 경로이고, 앞의 계산에 의해 $0$은 그 상에 들지 않는다. 감는 수의 정의에 의해 모든 $s$에서
$$
\nu(e_0(s)) = \frac{\delta(s)}{|\delta(s)|} = u_{\delta, 0}(s)
$$
이므로 $\nu$의 값은 감는 수 (1)의 (i)에 의해 $\mathbb{T}$에 들고, $\nu \circ e_0 = u_{\delta,0}$은 $\mathbb{T}$의 닫힌 연속 경로이다. 사상 (1)의 (ii)에 의해 $\nu$는 연속이다.

감는 수 (4)에 의해 $u_{u_{\delta,0}, 0} = u_{\delta,0}$이므로, 감는 수의 정의에 의해 $W(\nu \circ e_0, 0)$과 $W(\delta, 0)$은 같은 함수 $u_{\delta,0}$의 들어올림으로 재는 같은 수이다. 모든 $s$에서 $|1| = 1 < 2 = |2e_0(s)|$이므로 [[dog-on-a-leash|줄에 묶인 개]]의 (3)에 의해 $W(\delta, 0) = W(2e_0, 0)$이고, 감는 수의 성질의 (1)($c = 2$, $b = 0$, $a = 0$)과 (5)의 (ii)에 의해 $W(2e_0, 0) = W(e_0, 0) = W(\eta_1, 0) = 1$이다. 따라서 $\nu$의 감는 수는 $1$이고, 사상 (3)의 (ii)에 의해 $\nu$는 $q_1$, 곧 항등함수와 호모토픽이다.
:::

## 예시와 반례

:::example[두 원을 따로 도는 닫힌 연속 경로]
$(1)$의 $\gamma$의 첫째 성분 $e(2s^2)$는 $s$가 $0$에서 $1$까지 가는 동안 일정한 빠르기로 돌지 않지만, 들어올림 $2s^2$가 $0$에서 $2$까지 가므로 두 바퀴를 돕니다. 경로류는 도는 빠르기가 아니라 바퀴 수만 기억합니다. 둘째 성분은 켤레를 취했으므로 $\eta_3$과 거꾸로 세 바퀴를 돕니다.
:::

:::counterexample[콤팩트, 경로연결, 하우스도르프로는 가르지 못한다]
(3)의 원기둥 $\mathbb{T} \times [0, 1]$과 원환면 $\mathbb{T} \times \mathbb{T}$는 [[torus|원환면]]의 (4)가 말하는 성질(콤팩트, 경로연결, 하우스도르프)을 모두 공유하지만 위상동형이 아닙니다. 이 두 공간을 가른 것은 기본군입니다.
:::

## 확인 질문

:::check[$s$에서의 값이 $(e(s^2), e(-s))$인 $\mathbb{T} \times \mathbb{T}$의 닫힌 연속 경로를 $\Lambda$로 보내면?]
$(1, -1)$이다. 첫째 성분은 들어올림 $s^2$로 $1 - 0 = 1$, 둘째 성분은 $\eta_{-1}$이고 그 감는 수는 [[fundamental-group-of-circle|원의 기본군]]의 (1)과 [[winding-number|감는 수]]의 (4)에 의해 $-1$이다.
:::

:::check[$\nu$를 두 번 합성한 $\nu \circ \nu$는 항등함수와 호모토픽인가?]
그렇다. [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 (6)에 의해 감는 수는 $1 \cdot 1 = 1$이고, 같은 항목의 (3)의 (ii)에 의해 $q_1$, 곧 항등함수와 호모토픽이다.
:::
