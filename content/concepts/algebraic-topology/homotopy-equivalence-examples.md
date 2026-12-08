---
title: 호모토피 동치의 예
title_en: Examples of Homotopy Equivalence
aliases: [원환과 원, 원점을 뺀 평면과 원기둥, 원점을 뺀 실수, annulus deformation retracts onto the circle, punctured plane]
kind: proposition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 0 < ρ ≤ 1 ≤ R 이면 원환 {ρ ≤ |z| ≤ R} 은 원 𝕋 로 변형 수축되어, 원환, 원점을 뺀 복소평면, 𝕋 는 서로 호모토피 동치이다. 원점을 뺀 복소평면은 𝕋 × (0, ∞) 와 위상동형이다. 0 을 뺀 실수는 두 점 {−1, 1} 로 변형 수축되고 그 위상은 이산위상이다. 복소평면과 한 점은 호모토피 동치이지만 위상동형이 아니다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, recursion-theorem, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, open-and-closed-sets-of-reals, product-topology, maps-into-a-product, homeomorphism, path-connected-space, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, unit-circle-parametrization, homotopy-of-maps, straight-line-homotopy, fundamental-group, fundamental-group-of-convex-sets, simply-connected-space, retraction, deformation-retraction, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, contractible-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.9 (151); Introduction to homotopy theory 절의 Homotopy 소절, 반원의 예 (content/homotopy.tex:63–72)"
    checked: original
    note: "출처 연습문제 4.9 는 n ≥ 2 에서 ℝⁿ ∖ {0} 이 S^{n−1} × (0, ∞) 와 위상동형임을 보이고 ℝⁿ ∖ {0} 이 단일연결인지 묻는다. (2)는 그 앞 절반을 n = 2 에 해당하는 ℂ − {0} 과 𝕋 × (0, ∞) 로 진술한 것이고, 위상동형사상은 z 를 (z/|z|, |z|) 로 보내는 함수이다. 반례 '원점을 뺀 실수에서 상수함수로 가는 직선'은 출처의 반원의 예(homotopy.tex:63–72: 직선 호모토피가 F(1/2, 1/2) = (0, 0) 을 지나 원점을 뺀 평면 안의 호모토피가 되지 않는다)와 같은 발상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Example 1.9 (cc.tex:445–451, p. 3), Corollary 1.14 뒤의 문단 (cc.tex:575–576, p. 5)"
    checked: original
    note: "출처 Example 1.9 는 ℝⁿ 이 한 점 {0} 을 deformation retract 로 가진다고 하고, Corollary 1.14 뒤의 문단은 contractible 공간의 기본군이 자명하다고 적는다. (4)는 ℝ(n = 1)과 ℂ 가 한 점과 호모토피 동치라는 것을 그 항목들로 진술하고, 위상동형은 아니라는 것을 덧붙인다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
변형 수축과 그것이 주는 수축사상은 [[deformation-retraction]]의 것이고, 호모토피 동치는 [[homotopy-equivalence]]의 것이며, 축약가능한 공간은 [[contractible-space]]의 것이다. 위상동형사상과 기호 $\simeq$는 [[homeomorphism]]의 것이다. 복소수 전체 $\mathbb{C}$와 그 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number]]의, 원 $\mathbb{T}$는 [[unit-circle-parametrization]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, $\mathbb{R}$에는 보통 위상을, 그 부분집합에는 부분공간 위상을, 두 공간의 곱집합에는 [[product-topology|두 공간의 곱위상]]을 준다. 구간 $(0, \infty)$는 [[interval]]의 것이다.

1. (원환) $\rho$, $R$가 $0 < \rho \le 1 \le R$인 실수이고
   $$
   K = \{z \in \mathbb{C} : \rho \le |z| \le R\}
   $$
   이라 하자. 그러면 $\mathbb{T} \subseteq K \subseteq \mathbb{C} - \{0\}$이고, [[deformation-retraction]]의 (4)의 (iii)의 변형 수축 $H$를 $K \times [0, 1]$로 제한한 함수는 값이 모두 $K$에 들며, 그것을 $K \times [0, 1]$에서 $K$로의 함수로 본 것은 $K$에서 $\mathbb{T}$로의 변형 수축이다. 따라서 $K$는 $\mathbb{T}$로 변형 수축되고, $K$, $\mathbb{T}$, $\mathbb{C} - \{0\}$의 어느 둘도 호모토피 동치이며, 모든 $w \in \mathbb{T}$에서 $\pi_1(K, w) \cong \pi_1(\mathbb{T}, w)$이다.
2. (원점을 뺀 평면과 원기둥) $z \in \mathbb{C} - \{0\}$에서의 값이 $\bigl(z/|z|,\ |z|\bigr)$인 함수
   $$
   \Phi : \mathbb{C} - \{0\} \to \mathbb{T} \times (0, \infty)
   $$
   는 위상동형사상이고, 그 역함수는 $(w, s)$에서의 값이 $sw$인 함수이다. 따라서 $\mathbb{C} - \{0\} \simeq \mathbb{T} \times (0, \infty)$이고, $\mathbb{T} \times (0, \infty)$와 $\mathbb{T}$는 호모토피 동치이다.
3. (0을 뺀 실수) $S = \mathbb{R} - \{0\}$이고 $E = \{-1, 1\}$이라 하자.
   - (i) $E$의 부분공간 위상은 이산위상 $\mathscr{P}(E)$이다.
   - (ii) $x > 0$이면 $\sigma(x) = 1$, $x < 0$이면 $\sigma(x) = -1$로 정한 함수 $\sigma : S \to E$는 수축사상이다.
   - (iii) $(x, t)$에서의 값이 $(1 - t)x + t\,\sigma(x)$인 함수 $S \times [0, 1] \to S$는 $S$에서 $E$로의 변형 수축이다.
   - (iv) 따라서 $S$는 이산위상을 준 두 점 공간 $E$와 호모토피 동치이고, 축약가능하지 않다.
4. (한 점과 호모토피 동치이지만 위상동형이 아닌 공간) $P$가 한 점 공간이면 $\mathbb{C}$와 $P$, $\mathbb{R}$과 $P$는 호모토피 동치이지만 위상동형이 아니다. $\mathbb{C}$와 $\mathbb{R}$도 호모토피 동치이다.
:::

:::english
Deformation retractions and the retractions they give are as in the entry on deformation retractions, homotopy equivalence as in the corresponding entry, and contractible spaces as in the corresponding entry. Homeomorphisms and the symbol $\simeq$ are as in the entry on homeomorphisms. The complex numbers $\mathbb{C}$ and their operations, the map $\iota$ and the convention of reading real numbers as complex numbers are as in the entry on the complex field, the modulus as in the corresponding entry, and the circle $\mathbb{T}$ as in the entry on the parametrization of the circle. $\mathbb{C}$ carries the metric topology of the complex plane, $\mathbb{R}$ the usual topology, their subsets the subspace topology, and products of two spaces the product topology. The interval $(0, \infty)$ is as in the entry on intervals.

1. (Annuli) Let $\rho$, $R$ be real numbers with $0 < \rho \le 1 \le R$, and let
   $$
   K = \{z \in \mathbb{C} : \rho \le |z| \le R\}.
   $$
   Then $\mathbb{T} \subseteq K \subseteq \mathbb{C} - \{0\}$, the restriction to $K \times [0, 1]$ of the deformation retraction $H$ of (4)(iii) in the entry on deformation retractions takes all its values in $K$, and, regarded as a function from $K \times [0, 1]$ to $K$, it is a deformation retraction of $K$ onto $\mathbb{T}$. Hence $K$ deformation retracts onto $\mathbb{T}$, any two of $K$, $\mathbb{T}$, $\mathbb{C} - \{0\}$ are homotopy equivalent, and $\pi_1(K, w) \cong \pi_1(\mathbb{T}, w)$ for every $w \in \mathbb{T}$.
2. (The punctured plane and the cylinder) The function
   $$
   \Phi : \mathbb{C} - \{0\} \to \mathbb{T} \times (0, \infty)
   $$
   with value $\bigl(z/|z|,\ |z|\bigr)$ at $z \in \mathbb{C} - \{0\}$ is a homeomorphism, and its inverse is the function with value $sw$ at $(w, s)$. Hence $\mathbb{C} - \{0\} \simeq \mathbb{T} \times (0, \infty)$, and $\mathbb{T} \times (0, \infty)$ and $\mathbb{T}$ are homotopy equivalent.
3. (The reals without 0) Let $S = \mathbb{R} - \{0\}$ and $E = \{-1, 1\}$.
   - (i) The subspace topology of $E$ is the discrete topology $\mathscr{P}(E)$.
   - (ii) The function $\sigma : S \to E$ with $\sigma(x) = 1$ for $x > 0$ and $\sigma(x) = -1$ for $x < 0$ is a retraction.
   - (iii) The function $S \times [0, 1] \to S$ with value $(1 - t)x + t\,\sigma(x)$ at $(x, t)$ is a deformation retraction of $S$ onto $E$.
   - (iv) Hence $S$ is homotopy equivalent to the two-point discrete space $E$ and is not contractible.
4. (Spaces homotopy equivalent to a point but not homeomorphic to it) If $P$ is a one-point space, then $\mathbb{C}$ and $P$, and $\mathbb{R}$ and $P$, are homotopy equivalent but not homeomorphic. $\mathbb{C}$ and $\mathbb{R}$ are also homotopy equivalent.
:::

## 직관

원점을 뺀 평면의 점 $z$는 방향 $z/|z|$와 크기 $|z|$로 나뉩니다. (2)는 이 나눔이 위상까지 지킨다는 것이고, 그래서 원점을 뺀 평면은 원 $\mathbb{T}$를 반직선 $(0, \infty)$만큼 늘인 원기둥과 같은 공간입니다. 크기 쪽 $(0, \infty)$는 한 점으로 줄일 수 있으므로, 호모토피로 보면 남는 것은 방향의 원 $\mathbb{T}$뿐입니다. 원환 (1)은 크기를 $[\rho, R]$로 잘라 낸 것이고, 크기를 $1$ 쪽으로 곧게 옮기는 같은 변형 수축이 원환 안에 머뭅니다. 크기가 $1$보다 크면 $1$과 $|z|$ 사이에서, 작으면 $|z|$와 $1$ 사이에서 움직이기 때문입니다.

실수에서 $0$을 빼면 방향이 $1$과 $-1$ 둘뿐이므로, 같은 방법으로 두 점 $\{-1, 1\}$로 줄어듭니다((3)). 두 점 사이에는 연속 경로가 없으므로 이 공간은 경로연결이 아닙니다.

(4)는 호모토피 동치가 위상동형보다 훨씬 거칠다는 것을 보여 줍니다. 원소의 개수조차 다른 $\mathbb{C}$와 한 점이 호모토피 동치입니다.

## 증명

:::proof
아래에서 "변형 (4)의 (iii)"처럼 쓴 것은 [[deformation-retraction]]의 번호이고, "동치 (2)"는 [[homotopy-equivalence]]의, "축약 (6)"은 [[contractible-space]]의 번호이다. $Z = \mathbb{C} - \{0\}$이라 쓴다.

**(1).** $w \in \mathbb{T}$이면 $|w| = 1$이므로 $\rho \le |w| \le R$이고 $w \in K$이다. $z \in K$이면 $|z| \ge \rho > 0$이므로 [[modulus-of-complex-number]]의 (1)에 의해 $z \ne 0$이다.

$z \in K$, $t \in [0, 1]$이라 하고 실수 $s = (1 - t) + t|z|^{-1}$을 보자. $1 - t \ge 0$, $t|z|^{-1} \ge 0$이고 둘이 함께 $0$일 수는 없으므로 $s > 0$이다. [[complex-field]]의 (2)의 (i)에 의해 $\iota(|z|^{-1}) = \iota(|z|)^{-1}$이고, 체 $\mathbb{C}$의 분배법칙에 의해 $H(z, t) = \iota(1 - t)z + \iota(t)\iota(|z|)^{-1}z = \iota(s)z$이다. [[modulus-of-complex-number]]의 (3), (5)와 $s > 0$에서
$$
|H(z, t)| = s|z| = (1 - t)|z| + t
$$
이다. $|z| \ge 1$이면 $1 - t \ge 0$, $t \ge 0$이므로 $1 = (1 - t) + t \le (1 - t)|z| + t \le (1 - t)|z| + t|z| = |z|$이고, 따라서 $\rho \le 1 \le |H(z, t)| \le |z| \le R$이다. $|z| < 1$이면 같은 방법으로 $\rho \le |z| \le |H(z, t)| \le 1 \le R$이다. 어느 경우든 $H(z, t) \in K$이다.

[[subspace-topology]]의 (4)에 의해 $K$가 $\mathbb{C}$에서 받는 부분공간 위상과 $Z$에서 받는 부분공간 위상은 같고, [[product-topology|두 공간의 곱위상]]의 (7)에 의해 $K \times [0, 1]$의 곱위상은 $Z \times [0, 1]$의 부분공간 위상이다. [[subspace-and-continuity]]의 (2)에 의해 $H$의 제한 $H_K$는 $Z$로의 함수로 연속이고, 값이 $K$에 드므로 같은 항목의 (3)의 (i)에 의해 $H_K : K \times [0, 1] \to K$도 연속이다. $H$는 변형 수축이므로 $H_K(z, 0) = z$, $H_K(z, 1) \in \mathbb{T}$, $w \in \mathbb{T}$이면 $H_K(w, t) = w$이다. 따라서 $H_K$는 $K$에서 $\mathbb{T}$로의 변형 수축이다.

동치 (4)에 의해 $K$와 $\mathbb{T}$, $Z$와 $\mathbb{T}$(변형 (4)의 (iii))는 호모토피 동치이고, 동치 (2)의 (ii)와 (iii)에 의해 어느 둘도 호모토피 동치이다. 마지막 동형은 변형 (2)이다.

**(2).** $r : Z \to \mathbb{T}$를 [[retraction]]의 (5)의 (iv)의 수축사상 $r(z) = z/|z|$라 하자. $r$은 연속이다. [[continuity-of-complex-operations]]의 (2)에 의해 $z$를 $|z|$로 보내는 함수 $\mathbb{C} \to \mathbb{R}$은 연속이고, [[subspace-and-continuity]]의 (2)에 의해 그 제한 $Z \to \mathbb{R}$도 연속이다. $z \in Z$이면 $|z| > 0$이므로 그 값은 $(0, \infty)$에 들고, 같은 항목의 (3)의 (i)에 의해 $\lambda : Z \to (0, \infty)$, $\lambda(z) = |z|$는 연속이다. [[maps-into-a-product]]의 (4)의 (i)에 의해 $\Phi(z) = (r(z), \lambda(z))$인 $\Phi$는 연속이다.

$\Psi : \mathbb{T} \times (0, \infty) \to Z$를 $\Psi(w, s) = \iota(s)w$로 정하자. 값이 $Z$에 드는 것: $s > 0$이므로 $\iota(s) \ne 0$이고([[complex-field]]의 (2)의 (i)), $|w| = 1$이므로 $w \ne 0$이며, 체에서 $\iota(s)w \ne 0$이다. 연속: [[maps-into-a-product]]의 (1)의 (i)에 의해 두 사영은 연속이고, 포함함수 $\mathbb{T} \to \mathbb{C}$, $(0, \infty) \to \mathbb{R}$은 [[subspace-and-continuity]]의 (1)의 (i)에 의해, $\iota$는 [[continuity-of-complex-operations]]의 (2)에 의해 연속이므로, $(w, s)$를 $w$로 보내는 함수와 $\iota(s)$로 보내는 함수 $\mathbb{T} \times (0, \infty) \to \mathbb{C}$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. [[continuity-of-complex-operations]]의 (3)에 의해 그 곱 $\Psi$는 $\mathbb{C}$로의 함수로 연속이고, 값이 $Z$에 드므로 [[subspace-and-continuity]]의 (3)의 (i)에 의해 $Z$로의 함수로도 연속이다.

서로 거꾸로인 것: $z \in Z$이면 $\Psi(\Phi(z)) = \iota(|z|) \cdot z\,\iota(|z|)^{-1} = z$이다. $(w, s) \in \mathbb{T} \times (0, \infty)$이면 [[modulus-of-complex-number]]의 (3), (5)와 $s > 0$에 의해 $|\iota(s)w| = s|w| = s$이므로 $\lambda(\Psi(w, s)) = s$이고, $r(\Psi(w, s)) = \iota(s)w\,\iota(s)^{-1} = w$이다. 따라서 $\Phi(\Psi(w, s)) = (w, s)$이다. [[homeomorphism]]의 (5)에 의해 $\Phi$는 위상동형사상이고 $\Psi$는 그 역함수이다.

[[homotopy-equivalence]]의 (1)에 의해 $\mathbb{T} \times (0, \infty)$와 $Z$는 호모토피 동치이고, $Z$와 $\mathbb{T}$가 호모토피 동치이므로 동치 (2)의 (ii)와 (iii)에 의해 $\mathbb{T} \times (0, \infty)$와 $\mathbb{T}$는 호모토피 동치이다.

**(3).** (i) $U_+ = \{x \in \mathbb{R} : 0 < x\}$, $U_- = \{x \in \mathbb{R} : x < 0\}$은 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (1)에 의해 열린집합이고, [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서 열려 있다. $E \cap U_+ = \{1\}$, $E \cap U_- = \{-1\}$이므로 $\{1\}$과 $\{-1\}$은 $E$에서 열려 있다. $E$의 부분집합은 $\emptyset$, $\{-1\}$, $\{1\}$, $E$뿐이고, $\emptyset$과 $E$는 $E$에서 열려 있으며 $\{-1\}$과 $\{1\}$도 그러하므로 $E$의 부분공간 위상은 $\mathscr{P}(E)$이다.

(ii) $\sigma$는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이다. $V \subseteq E$이면 $\sigma^{-1}(V)$는 $\emptyset$, $S \cap U_+ = U_+$, $S \cap U_- = U_-$, $S$ 가운데 하나이고, 이것은 모두 $S$에서 열려 있다([[subspace-topology]]의 정의: $U_\pm = S \cap U_\pm$이고 $S = S \cap \mathbb{R}$). 따라서 $\sigma$는 연속이다. $\sigma(1) = 1$, $\sigma(-1) = -1$이므로 $\sigma$는 수축사상이다.

(iii) $j : E \to S$를 포함함수라 하면 $j \circ \sigma : S \to S$는 연속이다. $x \in S$, $t \in [0, 1]$이라 하자. $x > 0$이면 $t < 1$일 때 $(1 - t)x > 0$, $t \cdot 1 \ge 0$이므로 $(1 - t)x + t\,\sigma(x) > 0$이고, $t = 1$일 때 그 값은 $1$이다. $x < 0$이면 같은 방법으로 그 값은 음수이다([[order-properties-of-reals]]). 따라서 모든 $x$, $t$에서 $(1 - t)x + t\,\sigma(x) \in S$이고, [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 이 함수 $G$는 $i_S$에서 $j \circ \sigma$로의 호모토피이다. $\pm 1$에서 $i_S$와 $j \circ \sigma$의 값이 같으므로 같은 항목의 (3)에 의해 $G(\pm 1, t) = \pm 1$이다. 변형 (1)의 (b)에 의해 $G$는 $S$에서 $E$로의 변형 수축이다.

(iv) 동치 (4)에 의해 $S$와 $E$는 호모토피 동치이다. (i)에 의해 $E$는 이산위상을 준 서로 다른 두 점의 공간이므로 [[path-connected-space|경로연결 공간]]의 (4)의 (iii)에 의해 경로연결 공간이 아니고, 동치 (6)에 의해 $S$도 경로연결 공간이 아니다. [[contractible-space]]의 (2)에 의해 $S$는 축약가능하지 않다.

**(4).** 축약 (6)의 (ii)와 (i)에 의해 $\mathbb{C}$, $\mathbb{R}$, $P$는 축약가능하고, [[contractible-space]]의 (3)에 의해 어느 둘도 호모토피 동치이다. $P = \{p\}$에서 $\mathbb{C}$로의 함수 $f$는 값이 하나뿐이므로, $0 \ne 1$인 두 복소수 가운데 적어도 하나는 $f$의 값이 아니다. 따라서 $f$는 전사가 아니고, $P$에서 $\mathbb{C}$로의 위상동형사상은 없다. $\mathbb{R}$에서도 $0 \ne 1$이므로 같다.
:::

## 예시와 반례

:::example[원환 안의 두 점의 움직임]
$\rho = \tfrac{1}{2}$, $R = 2$인 원환 $K = \{z : \tfrac{1}{2} \le |z| \le 2\}$에서 (1)의 변형 수축은 점 $2$를 $2 - t$로, 점 $\tfrac{1}{2}i$를 $\bigl(\tfrac{1}{2} + \tfrac{t}{2}\bigr)i$로 옮긴다. 둘 다 시각 $1$에 $\mathbb{T}$의 점 $1$, $i$에 이르고, 그 사이에 절댓값이 각각 $[1, 2]$와 $[\tfrac{1}{2}, 1]$에 머문다.

반면 $\rho = \tfrac{3}{2}$, $R = 2$이면 $K$는 $\mathbb{T}$를 품지 않는다. 변형 수축은 부분공간으로 가는 것이므로 이 $K$는 $\mathbb{T}$로 변형 수축되지 않고, (1)은 이 경우를 말하지 않는다. (1)이 $\rho \le 1 \le R$을 요구하는 까닭이다.
:::

:::counterexample[원점을 뺀 실수에서 상수함수로 가는 직선]
$S = \mathbb{R} - \{0\}$에서 $i_S$와 값이 $1$인 상수함수 사이의 직선 $(1 - t)x + t$는 $x = -1$, $t = \tfrac{1}{2}$에서 $0$이 되어 $S$를 벗어난다. 그래서 [[straight-line-homotopy|직선 호모토피]]의 (2)를 쓸 수 없고, 실제로 (3)의 (iv)에 의해 $S$는 축약가능하지 않다. (3)의 변형 수축이 $S$ 안에 머무는 것은, 점마다 자기와 같은 쪽의 $\pm 1$로만 가기 때문이다.
:::

## 확인 질문

:::check[(1)에서 $\rho = R = 1$이면 무엇을 말하는가?]
그러면 $K = \{z : |z| = 1\} = \mathbb{T}$이고, $H_K$는 $\mathbb{T}$에서 $\mathbb{T}$로의 변형 수축이다. $z \in \mathbb{T}$이면 $z/|z| = z$이므로 $H(z, t) = z$이고, 이것은 [[deformation-retraction|변형 수축]]의 (4)의 (i)의 변형 수축과 같다.
:::

:::check[(2)의 $\Phi$로 $\mathbb{C} - \{0\}$의 점 $-3i$는 어디로 가는가?]
$|-3i| = 3$이므로 $\Phi(-3i) = (-i, 3)$이다. 거꾸로 $\Psi(-i, 3) = 3 \cdot (-i) = -3i$이다.
:::
