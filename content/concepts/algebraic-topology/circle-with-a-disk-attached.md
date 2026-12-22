---
title: 원에 원판을 n바퀴로 붙인 공간
title_en: A Disk Attached to a Circle n Times Around
aliases: [원에 원판을 붙인 공간, 유한 순환군을 기본군으로 갖는 공간, 사영평면, 사영평면의 기본군, 실사영평면, projective plane, real projective plane, fundamental group of the projective plane, pseudo-projective plane]
kind: theorem
field: algebraic-topology
msc: ["57M05", "55Q05", "54B15"]
level: undergrad
summary: 원에 원판을, 테두리가 원을 n바퀴 돌게 붙인 공간을 복소수의 순서쌍으로 만들고, 그 기본군이 원소가 n개인 순환군임을 보인다. n = 2 인 공간은 구면에서 마주 보는 두 점을 한 점으로 본 사영평면과 위상동형이고, 따라서 사영평면의 기본군은 원소가 둘인 군이다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, function-composition, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, absolute-value, equivalence-relation, operation-on-equivalence-classes, topological-space, closed-set, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, homeomorphism, hausdorff-space, hausdorff-subspace-and-product, metric-space-is-hausdorff, compact-space, continuous-image-of-compact, path-connected-space, continuous-image-of-path-connected, quotient-topology, open-or-closed-surjection-is-a-quotient-map, quotient-map-and-quotient-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, compact-subsets-of-complex-plane, continuity-of-complex-operations, circle-from-interval, real-function-space, euclidean-metric-on-rn, unit-sphere-in-rn, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, fundamental-group-of-circle, group, group-homomorphism, group-isomorphism, cyclic-subgroup, order-of-an-element, number-groups, free-group, universal-property-of-free-groups, group-presentation, presentations-of-abelian-group-examples, attaching-a-disk]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Corollary 4.11 뒤의 문단, p. 13"
    checked: original
    note: "출처는 어떤 군이 공간의 기본군으로 나타나는지 물으면서, 군과 공간을 같은 줄에 놓아 'C_m = S¹ ∪_m D²' 라고 적는다. (2)가 이 문장이다. 출처는 붙인 공간을 식으로 주지 않고, 이 문장에 증명을 붙이지 않는다. 같은 쪽의 Corollary 4.8 을 X = S¹ 에 쓰면 이 문장이 나온다. 같은 쪽 Corollary 4.10 의 π₁(N_g) = ⟨a₁, …, a_g | ∏a_i²⟩ 에서 g = 1 이면 (2)의 n = 2 인 표시이다. 이 항목은 붙인 공간을 ℂ × ℂ 의 부분집합으로 정하고 원판을 붙인 공간의 조건을 직접 확인한다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, Corollary 3.3 과 그 증명, Corollary 3.5, p. 9; 7.14 소절 Cayley tables, Cayley graphs, and Cayley complexes, Example 7.15, p. 24, Example 7.19, pp. 25–26"
    checked: original
    note: "Corollary 3.3 은 n > 1 이면 π₁(ℝPⁿ) = C₂ 라고 진술하고 피복 공간으로 증명한다. (4)의 (iii)은 n = 2 인 경우인데, 이 항목은 피복 공간 대신 (2)와 위상동형사상으로 얻는다. 출처가 두 원소를 나타내는 데 쓰는 경로 ω_j(s) = (cos(2πjs), sin(2πjs), 0, …, 0) 은 N 에서 (−1)^j N 으로 간다고 적혀 있으나, 이 식은 s = 1 에서 다시 N 이다. 끝점이 (−1)^j N 이 되려면 각이 πjs 여야 한다. (4)의 (iii)의 경로는 각을 πs 로 한 j = 1 인 경우이다. Example 7.15 는 군 C_m 의 케일리 복합체를 군으로 나눈 것이 원의 m 제곱 함수의 사상뿔이라고 적고, m = 2 이면 그것이 ℝP² 라고 적는다. (4)의 (ii)가 이 사실에 해당한다. Example 7.19 는 원에 원판을 m 개 붙인 공간이 이 사상뿔의 보편 피복 공간이고 m = 2 이면 그것이 구면이라고 적는다. Corollary 3.5 는 z 를 zⁿ 으로 보내는 함수가 원의 기본군에서 n제곱을 유도한다고 진술한다. (1)의 (ii)에서 원판의 테두리가 원을 n바퀴 도는 것과 같은 함수이다."
  - ref: chen-napkin
    loc: "Some topological constructions 장, The torus, Klein bottle, RPⁿ, CPⁿ 절의 Real projective space 소절, topology/constructions.tex:496–556, 656–665"
    checked: original
    note: "출처는 사각형의 변을 붙이는 그림에서 ℝP² 를 시작하고, 이것이 테두리의 반을 나머지 반과 같게 본 원판과 같다고 설명한다. 또 ℝP² 의 점을 원점을 지나는 직선으로 보고, 단위구면의 마주 보는 두 점이 같은 직선에 대응한다고 설명한다. 이 항목의 정의가 뒤의 것이다. (4)의 (ii)는 소절 끝의 예 ℝPⁿ as a cell complex 의 (c)와 같은 대상을 다룬다. 출처는 거기서 ℝP² 가 2차원 세포의 테두리를 ℝP¹ 에 두 번 감아 얻어진다고 적는다."
  - ref: chen-napkin
    loc: "Covering projections 장, Regular coverings 절의 예 RP² 와 Fundamental group of RP², topology/cover-project.tex:517–562"
    checked: original
    note: "출처는 원소가 둘인 군이 구면의 점을 마주 보는 점으로 보내는 작용의 궤도 전체로 ℝP² 를 다시 얻는다. 이 항목의 정의와 같은 두 점씩의 묶음이다. 출처는 적도 아래의 점을 적도 위의 점과 합치고 적도의 점은 반만 남긴 뒤 펴서, 테두리를 반만 갖는 원판을 얻는다. (4)의 (ii)와 같은 발상이다. 이어 피복 S² → ℝP² 의 올이 두 점이라는 것에서 기본군의 원소가 둘이라는 것을 얻는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "2.4.3 소절 Quotient Spaces, Figure 2.4.3 앞의 문단, p. 18; 4.3.4 소절 Projective Spaces, Definition 4.3.7 과 Theorem 4.3.7, p. 80; 12.3.4 소절 Pseudo-projective Spaces, Definition 12.3.2, p. 288"
    checked: original
    note: "출처는 직사각형의 긴 변과 짧은 변을 모두 비틀어 붙인 것과, 구면에서 마주 보는 점(antipodal)끼리 붙인 것의 두 가지로 사영평면을 설명한다. 이 항목의 정의는 뒤의 것이고, Definition 4.3.7 의 n = 2 인 경우이다. Theorem 4.3.7 은 Pⁿ 이 0 이상 n 이하의 차원마다 세포를 하나씩 갖는 CW 복합체라고 진술하고, 열린 북반구를 n차원 세포로 쓴다. (4)의 h 가 위쪽 반구를 원판으로 보는 것과 같은 발상이다. Definition 12.3.2 는 Sⁿ 에 (n + 1)차원 세포를 차수 h > 0 인 함수로 붙인 공간을 pseudo-projective space 라 한다. n = 1 이면 𝐌_h 와 같은 방식으로 붙인 공간이다."
  - ref: robins-algebraic-topology
    loc: "Homotopy Theory 절, Homotopy of paths 소절, arxiv_version.tex:117–121; Examples 소절, arxiv_version.tex:226–236"
    checked: original
    note: "출처는 사영평면을 단위원판의 테두리에서 마주 보는 점을 같게 본 것, 또는 구면에서 마주 보는 점을 같게 본 것으로 정하고 기본군이 ℤ₂ 와 동형이라고 적는다. 두 정의가 같다는 것이 (4)의 (ii)이다. 출처는 원판의 중심에서 위로 가서 (0, 1) 과 같은 점인 (0, −1) 을 거쳐 돌아오는 경로를 180° 돌려, 그 경로류가 자신의 역원과 같다는 것을 그림으로 설명한다. 예시 '사영평면에서 반 바퀴와 한 바퀴'에서 구면의 적도를 북극 쪽으로 끌어 올리는 것은 117–121줄의 예와 같은 발상이다. 출처의 호모토피는 밑점을 묶어 두지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $D = C(0, 1) = \{z \in \mathbb{C} : |z| \le 1\}$, $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$이고 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. $\mathbb{C} \times \mathbb{C}$에는 곱위상([[product-topology|두 공간의 곱위상]])을, 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. $e$와 $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, $\eta_n(s) = e(ns)$는 [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로이다. "$q$를 따라 $A$에 원판을 붙인 공간"은 [[attaching-a-disk|원판을 붙인 공간의 기본군]]의 것이고, "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $\mathbb{S}^2 \subseteq \mathbb{R}^3$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 몫공간은 [[quotient-topology|몫위상]]의 것이다.

**공간 $\mathbf{M}_n$.** $z \in D$에서의 값이
$$
\mu_n(z) = \bigl(z^n,\ (1 - |z|)z\bigr)
$$
인 함수 $\mu_n : D \to \mathbb{C} \times \mathbb{C}$를 두고, 그 상을
$$
\mathbf{M}_n = \mu_n(D) \subseteq \mathbb{C} \times \mathbb{C}
$$
로 쓴다. 또 $\mathbb{T}' = \mathbb{T} \times \{0\}$으로 두고, $z \in \mathbb{T}$를 $(z, 0)$으로 보내는 함수를 $c : \mathbb{T} \to \mathbb{T}'$이라 하자.

**사영평면.** $x, x' \in \mathbb{S}^2$에 대하여 $x \sim x'$인 것을 정확히 $x' = x$이거나 $x' = -x$일 때로 정한다. $\sim$은 $\mathbb{S}^2$ 위의 동치관계이고, $x$의 동치류는 $\{x, -x\}$이다. 몫공간 $\mathbb{S}^2/{\sim}$를 **사영평면**(real projective plane)이라 한다.

다음이 성립한다.

1. (원에 원판을 붙인 공간)
   - (i) $z, w \in D$에 대하여 $\mu_n(z) = \mu_n(w)$인 것은 정확히 $z = w$이거나, $|z| = |w| = 1$이고 $z^n = w^n$일 때이다.
   - (ii) $\mathbb{T}' \subseteq \mathbf{M}_n$이고, $\mathbf{M}_n$은 $\mu_n$을 따라 $\mathbb{T}'$에 원판을 붙인 공간이다. 모든 $s \in [0, 1]$에서 $\mu_n(e_0(s)) = c(\eta_n(s))$이다.
   - (iii) $\mathbf{M}_n$은 콤팩트하고 경로연결인 하우스도르프 공간이다.
2. (기본군) $\pi_1(\mathbf{M}_n, (1, 0))$은 $a$에서의 값이 $[c \circ \eta_1]$인 함수로 표시 $\langle a \mid a^n = 1 \rangle$을 갖는다. 따라서 이 군은 $\mathbb{Z}_n$과 동형이고 원소가 정확히 $n$개이며, $[c \circ \eta_1]$의 위수는 $n$이다.
3. ($n = 1$) $\mu_1 : D \to \mathbf{M}_1$은 위상동형사상이다.
4. (사영평면) $x \in \mathbb{S}^2$에 대하여 $w = x_1 + x_2i$로 두고
   $$
   h(x) = \Bigl(w^2,\ \frac{x_3|x_3|}{1 + |w|}\,w\Bigr)
   $$
   라 하자.
   - (i) $x_3 \ge 0$이면 $h(x) = \mu_2(w)$이고 $x_3 \le 0$이면 $h(x) = \mu_2(-w)$이다. $x, x' \in \mathbb{S}^2$에 대하여 $h(x) = h(x')$인 것은 정확히 $x \sim x'$일 때이다.
   - (ii) $x$의 동치류를 $h(x)$로 보내는 함수 $\mathbb{S}^2/{\sim} \to \mathbf{M}_2$는 위상동형사상이다. 따라서 사영평면은 콤팩트하고 경로연결인 하우스도르프 공간이다.
   - (iii) 사영평면의 기본군은 어느 점을 밑점으로 해도 $\mathbb{Z}_2$와 동형이다. 밑점이 $(1, 0, 0)$의 동치류일 때, $s \in [0, 1]$에서의 값이 $(\cos \pi s, \sin \pi s, 0)$의 동치류인 닫힌 연속 경로의 경로류가 항등원이 아닌 하나뿐인 원소이다.
5. ($n$은 호모토피 동치로 정해진다) $m$이 자연수이고 $m \ne n$이면 $\mathbf{M}_m$과 $\mathbf{M}_n$은 호모토피 동치가 아니고, 따라서 위상동형이 아니다. 사영평면은 단일연결이 아니다.
:::

:::english
Let $n$ be a positive integer, $D = \{z \in \mathbb{C} : |z| \le 1\}$ and $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$. Let $e(t) = \exp(2\pi i t)$, let $e_0$ be its restriction to $[0, 1]$, and let $\eta_n(s) = e(ns)$ for $s \in [0, 1]$.

**The space $\mathbf{M}_n$.** Define $\mu_n : D \to \mathbb{C} \times \mathbb{C}$ by $\mu_n(z) = (z^n, (1 - |z|)z)$ and let $\mathbf{M}_n = \mu_n(D)$. Let $\mathbb{T}' = \mathbb{T} \times \{0\}$ and $c : \mathbb{T} \to \mathbb{T}'$, $c(z) = (z, 0)$.

**The projective plane.** For $x, x' \in \mathbb{S}^2$ let $x \sim x'$ mean $x' = x$ or $x' = -x$. This is an equivalence relation on $\mathbb{S}^2$, and the class of $x$ is $\{x, -x\}$. The quotient space $\mathbb{S}^2/{\sim}$ is called the **real projective plane**.

The following hold.

1. (A disk attached to a circle)
   - (i) For $z, w \in D$, $\mu_n(z) = \mu_n(w)$ if and only if $z = w$, or $|z| = |w| = 1$ and $z^n = w^n$.
   - (ii) $\mathbb{T}' \subseteq \mathbf{M}_n$, and $\mathbf{M}_n$ is the space obtained by attaching a disk to $\mathbb{T}'$ along $\mu_n$. For all $s \in [0, 1]$, $\mu_n(e_0(s)) = c(\eta_n(s))$.
   - (iii) $\mathbf{M}_n$ is a compact path-connected Hausdorff space.
2. (Fundamental group) $\pi_1(\mathbf{M}_n, (1, 0))$ has the presentation $\langle a \mid a^n = 1 \rangle$ via the map sending $a$ to $[c \circ \eta_1]$. Hence it is isomorphic to $\mathbb{Z}_n$ and has exactly $n$ elements, and $[c \circ \eta_1]$ has order $n$.
3. ($n = 1$) $\mu_1 : D \to \mathbf{M}_1$ is a homeomorphism.
4. (The projective plane) For $x \in \mathbb{S}^2$ let $w = x_1 + x_2i$ and $h(x) = \bigl(w^2, \frac{x_3|x_3|}{1 + |w|}\,w\bigr)$.
   - (i) If $x_3 \ge 0$ then $h(x) = \mu_2(w)$, and if $x_3 \le 0$ then $h(x) = \mu_2(-w)$. For $x, x' \in \mathbb{S}^2$, $h(x) = h(x')$ if and only if $x \sim x'$.
   - (ii) The map $\mathbb{S}^2/{\sim} \to \mathbf{M}_2$ sending the class of $x$ to $h(x)$ is a homeomorphism. Hence the projective plane is a compact path-connected Hausdorff space.
   - (iii) The fundamental group of the projective plane is isomorphic to $\mathbb{Z}_2$ for every base point. If the base point is the class of $(1, 0, 0)$, the only element other than the identity is the path class of the closed continuous path whose value at $s \in [0, 1]$ is the class of $(\cos \pi s, \sin \pi s, 0)$.
5. ($n$ is determined by homotopy equivalence) If $m$ is a positive integer and $m \ne n$, then $\mathbf{M}_m$ and $\mathbf{M}_n$ are not homotopy equivalent, and hence not homeomorphic. The projective plane is not simply connected.
:::

## 직관

원 하나만 있으면 원을 도는 경로는 몇 바퀴를 돌아도 줄어들지 않습니다. 원의 기본군이 $\mathbb{Z}$와 동형이라는 말입니다. 이제 원판 하나를, 그 테두리가 원을 $n$바퀴 돌게 붙입니다. 원판의 테두리를 $n$등분한 호 하나하나가 원 전체를 한 번씩 덮습니다. 원을 $n$바퀴 도는 경로는 이제 원판의 테두리이므로 원판 위로 밀어 한 점으로 모을 수 있습니다. 한 바퀴를 $a$라 하면 $a^n = 1$이라는 관계가 생기고, [[attaching-a-disk|원판을 붙인 공간의 기본군]]에 의해 그 밖의 관계는 여기서 따라 나오는 것뿐입니다. 그래서 바퀴 수를 $n$으로 나눈 나머지만 남습니다.

$\mu_n$의 첫 성분 $z^n$은 테두리를 원에 $n$바퀴 감습니다. 이것만으로는 원판의 안쪽도 $n$겹으로 겹치므로, 둘째 성분 $(1 - |z|)z$로 안쪽의 점들을 떼어 놓습니다. 이 성분은 테두리에서 $0$이 되어 감기는 것을 방해하지 않습니다.

사영평면은 구면에서 마주 보는 두 점을 한 점으로 본 공간입니다. 적도의 위쪽 점과 아래쪽 점은 짝을 이루므로 위쪽 반구만 남겨도 됩니다. 위쪽 반구는 위에서 내려다보면 원판이고, 그 테두리인 적도에서는 마주 보는 점끼리 아직 한 점입니다. 테두리에서 $z$와 $-z$를 같게 보는 것은 $z^2$의 값으로 보는 것과 같으므로 $\mathbf{M}_2$가 나옵니다.

구면에서 어떤 점에서 마주 보는 점까지 반 바퀴를 가면 사영평면에서는 제자리로 돌아온 것입니다. 이 경로는 줄어들지 않지만 두 번 이어 가면 줄어듭니다.

## 증명

:::idea
$\mu_n$이 안쪽에서 단사라는 것은 $|z|$를 첫 성분의 절댓값에서 되찾아 둘째 성분을 $1 - |z|$로 나누어 얻는다. 그러면 원판을 붙인 공간의 표시를 바로 쓸 수 있다. 사영평면은 $\mathbb{S}^2$에서 $\mathbf{M}_2$로 가는 연속인 전사의 섬유가 $\{x, -x\}$라는 것으로 얻는다.
:::

:::hint
$|z| < 1$일 때 $\mu_n(z)$에서 $z$를 어떻게 되찾는가? $z = 0$도 되는가?
:::

:::hint
$\mu_n(e_0(s))$를 계산하면 $\mathbb{T}'$의 어떤 경로인가? 그 경로류는 $[c \circ \eta_1]$의 몇 제곱인가?
:::

:::hint
$x \in \mathbb{S}^2$이면 $|w|^2 + x_3^2 = 1$이다. $1 - |w|$를 $x_3$으로 나타내라.
:::

:::proof
**(1)의 증명.** (i) $\mu_n(z)$의 첫 성분의 절댓값은 $|z|^n$이다. $\mu_n(z) = \mu_n(w)$이면 $|z|^n = |w|^n$이고 $|z|, |w| \ge 0$이므로 $|z| = |w|$이다. 이 수가 $1$보다 작으면 둘째 성분의 등식 $(1 - |z|)z = (1 - |z|)w$를 $0$이 아닌 $1 - |z|$로 나누어 $z = w$를 얻는다($z = 0$인 경우도 같다). 이 수가 $1$이면 첫 성분의 등식이 $z^n = w^n$이다. 거꾸로 $|z| = |w| = 1$이고 $z^n = w^n$이면 두 값은 모두 $(z^n, 0)$이다.

(ii) $z^n$, $|z|$는 $z$에 대하여 연속이므로 $\mu_n$은 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]], [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (2)). $e(ns)$의 정의에 의해 $\mu_n(e_0(s)) = (e(s)^n, 0) = (e(ns), 0) = c(\eta_n(s))$이다. $z \in \mathbb{T}$이면 $z = e(t)$인 실수 $t \in [0, 1]$이 있고, $u = e(t/n) \in \mathbb{T}$에서 $\mu_n(u) = (z, 0)$이다. 따라서 $\mathbb{T}' = \mu_n(\mathbb{T}) \subseteq \mathbf{M}_n$이다. 원판을 붙인 공간의 조건을 확인하자.

$\mathbb{C} \times \mathbb{C}$는 하우스도르프 공간이므로 $\mathbf{M}_n$도 그렇다([[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)과 (2)). $c$는 연속이고 전단사이며 역함수가 사영의 제한이므로 위상동형사상이다. $\mathbb{T}$가 콤팩트하고 경로연결이므로(닫힌구간의 두 끝을 붙인 원의 (4)) $\mathbb{T}'$도 그렇고, $\mathbb{T}'$은 하우스도르프 공간 $\mathbf{M}_n$의 닫힌집합이다. $\mu_n(\mathbb{T}) \subseteq \mathbb{T}'$이다. $|z| < 1$이면 $\mu_n(z)$의 첫 성분의 절댓값은 $|z|^n < 1$이므로 $\mu_n(z) \notin \mathbb{T}'$이다. 따라서 $\mathbf{M}_n - \mathbb{T}' = \mu_n(B(0, 1))$이고, (i)에 의해 $\mu_n$은 $B(0, 1)$에서 $\mathbf{M}_n - \mathbb{T}'$으로의 전단사이다.

(iii) 하우스도르프라는 것은 (ii)에서 보였다. 원판을 붙인 공간의 (1)의 (iv)와 (2)의 (i)에 의해 $\mathbf{M}_n$은 콤팩트하고 경로연결이다.

**(2)의 증명.** $c$는 위상동형사상이므로 $c_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}', (1, 0))$은 동형사상이다. 원의 기본군에 의해 $\pi_1(\mathbb{T}, 1)$은 $[\eta_1]$이 생성하는 무한 순환군이므로, $\pi_1(\mathbb{T}', (1, 0))$은 $\alpha = [c \circ \eta_1]$이 생성하는 무한 순환군이다. [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (iii)에 의해 이 군은 $a$에서의 값이 $\alpha$인 함수 $\varphi$로 표시 $\langle a \mid \ \rangle$을 갖는다. $\mu_n(1) = (1, 0)$이고, (1)의 (ii)와 원의 기본군의 (4)에 의해
$$
\begin{aligned}
[\mu_n \circ e_0] &= c_*([\eta_n]) \\
&= c_*([\eta_1]^n) \\
&= \alpha^n = \widehat{\varphi}(a^n)
\end{aligned}
$$
이다. 원판을 붙인 공간의 (4)에 의해 $\pi_1(\mathbf{M}_n, (1, 0))$은 $a$에서의 값이 $\mathbf{M}_n$에서의 경로류 $[c \circ \eta_1]$인 함수로 표시 $\langle a \mid a^n = 1 \rangle$을 갖는다. 나머지는 순환군과 ℤ × ℤ 의 표시의 (1)의 (i)이다.

**(3)의 증명.** $n = 1$이면 (1)의 (i)에서 $z^1 = w^1$은 $z = w$이므로 $\mu_1$은 단사이다. $\mu_1 : D \to \mathbf{M}_1$은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)에 의해 위상동형사상이다.

**(4)의 증명.** $-(-x) = x$이므로 $\sim$은 동치관계이고 $x$의 동치류는 $\{x, -x\}$이다.

(i) $x \in \mathbb{S}^2$이면 $|w|^2 + x_3^2 = 1$이므로 $|w| \le 1$이고
$$
1 - |w| = \frac{1 - |w|^2}{1 + |w|} = \frac{x_3^2}{1 + |w|}
$$
이다. $x_3 \ge 0$이면 $x_3|x_3| = x_3^2$이므로 $h(x) = (w^2, (1 - |w|)w) = \mu_2(w)$이다. $x_3 \le 0$이면 $x_3|x_3| = -x_3^2$이므로 $h(x) = (w^2, -(1 - |w|)w) = \mu_2(-w)$이다. $-x$의 $w$는 $-w$이고 셋째 성분은 $-x_3$이므로 $h(-x) = h(x)$이다.

$h(x) = h(x')$이라 하자. $x$와 $x'$을 필요하면 $-x$, $-x'$으로 바꾸어 $x_3, x_3' \ge 0$이라 해도 된다. $x'$의 $w$를 $w'$이라 하면 $\mu_2(w) = \mu_2(w')$이다. (1)의 (i)에 의해 $w = w'$이거나, $|w| = |w'| = 1$이고 $w^2 = w'^2$이다. 앞의 경우에는 $x_3^2 = 1 - |w|^2 = x_3'^2$이고 둘 다 $0$ 이상이므로 $x = x'$이다. 뒤의 경우에는 $x_3 = x_3' = 0$이고 $w' = w$이거나 $w' = -w$이므로 $x' = x$이거나 $x' = -x$이다.

(ii) $x$의 성분은 $x$에 대하여 연속이고 $1 + |w| > 0$이므로 $h : \mathbb{S}^2 \to \mathbb{C} \times \mathbb{C}$는 연속이다. (i)에 의해 $h$의 값은 $\mathbf{M}_2$에 든다. $z \in D$이면 $x = (\operatorname{Re} z, \operatorname{Im} z, \sqrt{1 - |z|^2}) \in \mathbb{S}^2$에서 $h(x) = \mu_2(z)$이므로 $h : \mathbb{S}^2 \to \mathbf{M}_2$는 전사이다. $\mathbb{S}^2$은 콤팩트하고 $\mathbf{M}_2$는 하우스도르프 공간이므로 $h$는 몫사상이다([[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)). (i)에 의해 $h(x) = h(x')$인 것은 정확히 $x \sim x'$일 때이므로 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 진술의 함수는 위상동형사상이다. 나머지는 (1)의 (iii)이다.

(iii) (ii)의 위상동형사상을 $\overline{h}$라 하자. 진술의 경로를 $\gamma$라 하면 $s$에서 $w = e(\tfrac{s}{2})$, $x_3 = 0$이므로 $\overline{h}(\gamma(s)) = (e(s), 0) = c(\eta_1(s))$이다. $\gamma = \overline{h}^{-1} \circ c \circ \eta_1$이므로 $\gamma$는 연속이고, $\gamma(0) = \gamma(1)$은 $(1, 0, 0)$의 동치류이다. $\overline{h}_*$는 동형사상이고 $[\gamma]$를 $[c \circ \eta_1]$로 보낸다. (2)에 의해 이 밑점에서 기본군은 원소가 둘이고 $[\gamma]$의 위수는 $2$이므로 $[\gamma]$가 항등원이 아닌 하나뿐인 원소이다. 사영평면은 경로연결이므로 다른 밑점에서도 기본군은 $\mathbb{Z}_2$와 동형이다([[change-of-base-point|밑점 바꾸기]]의 (7)).

**(5)의 증명.** $\mathbf{M}_m$과 $\mathbf{M}_n$이 호모토피 동치이면 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)과 밑점 바꾸기의 (7)에 의해 $(1, 0)$에서의 두 기본군이 동형이고 원소의 개수가 같다. (2)에 의해 $m = n$이다. 위상동형인 두 공간은 호모토피 동치이다([[homotopy-equivalence|호모토피 동치]]의 (1)). (4)의 (iii)에 의해 사영평면의 기본군은 자명군이 아니므로 사영평면은 단일연결이 아니다.
:::

## 예시와 반례

:::example[$\mathbf{M}_3$에서 다섯 바퀴 도는 경로]
$\mathbf{M}_3$의 원 $\mathbb{T}'$을 다섯 바퀴 도는 $c \circ \eta_5$의 경로류는 $a = [c \circ \eta_1]$의 다섯제곱이고, $a^3$이 항등원이므로 $a^5 = a^2 = a^{-1}$입니다. 곧 다섯 바퀴를 바로 도는 것과 한 바퀴를 거꾸로 도는 것이 $\mathbf{M}_3$에서는 같은 경로류입니다. $\mathbb{T}'$ 안에서만 움직이면 두 경로는 경로 호모토픽하지 않습니다.

테두리에서 $\mu_3$의 값이 $(1, 0)$인 점은 $1$, $e(\tfrac{1}{3})$, $e(\tfrac{2}{3})$의 셋입니다. $\mathbb{T}'$의 점마다 원판의 테두리가 세 번 지나갑니다.
:::

:::example[사영평면에서 반 바퀴와 한 바퀴]
$\mathbb{S}^2$의 $(1, 0, 0)$에서 적도를 따라 한 바퀴 도는 경로는 사영평면에서 (4)의 (iii)의 경로 $\gamma$를 두 번 이어 간 것입니다. 앞의 반 바퀴와 뒤의 반 바퀴가 마주 보는 점들을 지나기 때문입니다. 그 경로류는 $[\gamma]^2$, 곧 항등원입니다.

구면에서는 이것을 바로 볼 수 있습니다. 적도를 $(1, 0, 0)$에 묶어 둔 채 북극 쪽으로 끌어 올리면 한 점으로 줄어듭니다. 반 바퀴만 가는 경로에는 이 방법을 쓸 수 없습니다. 그 경로는 구면에서 닫혀 있지 않고, 두 끝은 늘 마주 보는 두 점이어야 하기 때문입니다.
:::

:::counterexample[$n = 0$을 넣은 식]
$n = 0$을 식에 그대로 넣으면 $(1, (1 - |z|)z)$가 됩니다. 이때는 $z = \tfrac{1}{3}$과 $z = \tfrac{2}{3}$의 값이 둘 다 $(1, \tfrac{2}{9})$이고, $z = 0$의 값도 테두리의 값 $(1, 0)$과 같습니다. 그래서 원판을 붙인 공간의 조건 (나)가 성립하지 않습니다. (1)의 (i)의 증명에서는 $|z|^n$에서 $|z|$를 되찾는 데 $n \ge 1$을 씁니다.
:::

## 확인 질문

:::check[둘째 성분을 빼고 $z$를 $z^n$으로 보내는 함수 $D \to D$를 쓰면 무엇이 달라지는가?]
상은 $D$ 전체이고, $n \ge 2$이면 안쪽에서도 $z$와 $e(\tfrac{1}{n})z$가 같은 점으로 갑니다. 그래서 $D$는 이 함수를 따라 $\mathbb{T}$에 원판을 붙인 공간이 아닙니다. 실제로 $D$의 기본군은 자명군이고, $n \ge 2$이면 $\mathbb{Z}_n$과 동형이 아닙니다.
:::

:::check[사영평면에서 $\mathbb{T}$로 가는 연속함수가 유도하는 준동형은 어떤 것인가?]
사영평면의 기본군의 원소는 모두 제곱하면 항등원입니다. 준동형의 값도 그러해야 하는데, $\pi_1(\mathbb{T}, 1)$은 $\mathbb{Z}$와 동형이고 $2k = 0$인 정수 $k$는 $0$뿐입니다. 다른 밑점에서도 마찬가지이므로 유도되는 준동형은 모든 원소를 항등원으로 보냅니다.
:::
