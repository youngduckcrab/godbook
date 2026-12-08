---
title: 변형 수축
title_en: Deformation Retraction
aliases: [변형 수축사상, 강한 변형 수축, deformation retract, strong deformation retraction]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 공간 X 의 점들을 시각에 따라 연속으로 움직여 부분공간 A 위로 모으되 A 의 점은 내내 움직이지 않게 하는 호모토피를 X 에서 A 로의 변형 수축이라 한다. 그 끝은 수축사상이고, A 의 점에서 포함함수와 수축사상이 유도하는 준동형은 서로의 역인 동형사상이다. 경로연결과 단일연결은 X 와 A 에서 함께 성립하거나 함께 성립하지 않는다. 원점을 뺀 복소평면은 원 𝕋 로 변형 수축된다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, recursion-theorem, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, standard-topology-on-reals, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, path-connected-space, group, group-homomorphism, group-isomorphism, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, unit-circle-parametrization, continuous-path, homotopy-of-maps, homotopy-is-an-equivalence-relation, straight-line-homotopy, fundamental-group, induced-homomorphism, homotopic-maps-and-induced-homomorphisms, fundamental-group-of-convex-sets, simply-connected-space, retraction]
sources:
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.3 (145), 4.9 (151), 4.11 (b) (153, 156)"
    checked: original
    note: "출처 연습문제 4.11 (b)는 수축사상 r : X → A 와 함께, A 의 모든 점 x 에서 F(x, t) = x 인 id_X 에서 r 로의 호모토피 F : X × [0, 1] → X 를 deformation retraction 이라 부르고, 그때 r_* 가 동형사상임을 보이라고 한다. 이 항목의 정의는 F 자신을 정의하고 끝의 수축사상을 (1)에서 얻는 꼴이며, (1)이 두 꼴이 같다는 것이다. 출처는 공역이 A 인 r 을 X 로 가는 호모토피의 끝으로 쓰는데, 이 항목은 그것을 포함함수와의 합성 j ∘ r 로 적는다. (2)가 출처 (b)의 결론이다. 출처 연습문제 4.3 은 star-shaped 인 ℝⁿ 의 부분공간이 단일연결임을 보이라고 하는데, 그 조건은 (4)의 (ii)의 조건과 같은 꼴이고 (4)의 (ii)와 (3)의 (iii)을 함께 쓰면 ℂ 와 ℝ 의 부분집합에서 그 결론이 나온다. 출처 연습문제 4.9 는 n ≥ 2 에서 ℝⁿ ∖ {0} 이 단일연결인지 묻는다. (4)의 (iii)은 ℂ − {0} 의 기본군을 원 𝕋 의 기본군으로 옮긴다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Corollary 1.7 과 증명 (cc.tex:402–421, p. 3), Example 1.9 (cc.tex:445–451, p. 3); 3절 The fundamental group of the circle, spheres, and lense spaces, Theorem 3.7 의 증명 (cc.tex:1163–1168, p. 9)"
    checked: original
    note: "출처 Corollary 1.7 의 (2)는 A 가 X 의 deformation retract 이면 i_* 가 동형사상이라 하고, 증명에서 그것을 ri = 1_A 이고 ir 가 A 에 대해 상대적으로(rel A) 1_X 와 호모토픽인 r 이 있다는 것으로 쓴다. 증명은 r_*i_* 와 i_*r_* 가 항등이라는 것이고, 이 항목의 (2)의 증명도 같은 길이다. 출처는 i_*r_* 가 항등인 까닭을 적지 않고, 이 항목은 그것을 밑점을 움직이지 않는 호모토피의 유도 준동형에 관한 진술로 보인다. 출처는 호모토피를 ir ≃ 1_X rel A 로 적고, 이 항목은 i_X 에서 j ∘ r 로의 호모토피로 적는다. 출처 Example 1.9 는 ℝⁿ 이 한 점 부분공간 {0} 을 deformation retract 로 가지므로 π₁(ℝⁿ, 0) 이 원소 하나인 군이라고 하고, 한 점으로 deformation retract 하는 공간은 모두 기본군이 자명하다고 적는다. (3)과 (4)의 (ii)를 함께 쓰면 그 결론이 나온다. 출처 Theorem 3.7 의 증명이 합성에 쓰는 z → z/|z| : ℂ − {0} → S¹ 은 (4)의 (iii)의 H 가 주는 수축사상과 같은 함수이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간과 연속은 [[topological-space]], [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 부분공간 위상은 [[subspace-topology]]의, 곱위상은 [[product-topology|두 공간의 곱위상]]의 것이다. 호모토피와 호모토픽은 [[homotopy-of-maps]]의 것이고, 직선 호모토피는 [[straight-line-homotopy]]의 것이다. 수축사상, 수축, 포함함수 $j$는 [[retraction]]의 것이다. 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의, 유도 준동형 $f_*$는 [[induced-homomorphism]]의 것이고, 동형사상과 $\cong$은 [[group-isomorphism|군 동형사상]]의 것이며, 경로연결 공간과 단일연결 공간은 [[path-connected-space|경로연결 공간]]과 [[simply-connected-space]]의 것이다. 닫힌구간 $[0, 1]$([[interval]])에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을, $X \times [0, 1]$에는 곱위상을 준다. 아래에서 $X$는 위상공간이고, $A \subseteq X$에는 부분공간 위상을 주며, $j : A \to X$는 포함함수이다.

**변형 수축.** 함수 $H : X \times [0, 1] \to X$가 **$X$에서 $A$로의 변형 수축**(deformation retraction)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $H$는 연속이다.
- (ii) $X$의 모든 점 $x$에서 $H(x, 0) = x$이고 $H(x, 1) \in A$이다.
- (iii) $A$의 모든 점 $a$와 모든 $t \in [0, 1]$에서 $H(a, t) = a$이다.

$X$에서 $A$로의 변형 수축이 있을 때 "$X$는 $A$로 **변형 수축된다**(deformation retracts onto $A$)"라 한다.

다음이 성립한다.

1. (수축사상과 호모토피)
   - (a) $H$가 $X$에서 $A$로의 변형 수축이면, $x$에서의 값이 $H(x, 1)$인 함수 $r : X \to A$는 수축사상이고, $H$는 항등함수 $i_X$에서 $j \circ r$로의 호모토피이다. 이 $r$을 $H$가 **주는 수축사상**이라 한다. 따라서 $A$는 $X$의 수축이고, $j \circ r$은 $i_X$와 호모토픽이다.
   - (b) 거꾸로 $r : X \to A$가 수축사상이고, $H$가 $i_X$에서 $j \circ r$로의 호모토피이며, $A$의 모든 점 $a$와 모든 $t \in [0, 1]$에서 $H(a, t) = a$이면, $H$는 $X$에서 $A$로의 변형 수축이고 $H$가 주는 수축사상은 $r$이다.
2. (기본군) $H$가 $X$에서 $A$로의 변형 수축이고 $r$이 $H$가 주는 수축사상이며 $a \in A$라 하자. $a$에서의 $j_* : \pi_1(A, a) \to \pi_1(X, a)$와 $a$에서의 $r_* : \pi_1(X, a) \to \pi_1(A, a)$는 동형사상이고, 서로의 역함수이다. 따라서 $\pi_1(A, a) \cong \pi_1(X, a)$이다.
3. (함께 성립하는 성질) $X$가 $A$로 변형 수축된다고 하자.
   - (i) $X = \emptyset$인 것은 정확히 $A = \emptyset$일 때이다.
   - (ii) $X$가 경로연결 공간인 것은 정확히 $A$가 경로연결 공간일 때이다.
   - (iii) $X$가 단일연결 공간인 것은 정확히 $A$가 단일연결 공간일 때이다.
4. (예)
   - (i) $(x, t)$에서의 값이 $x$인 함수 $X \times [0, 1] \to X$는 $X$에서 $X$로의 변형 수축이다.
   - (ii) $S$가 $\mathbb{C}$의 부분집합이거나 $\mathbb{R}$의 부분집합이고, $S$의 점 $p$가 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)의 조건(모든 $z \in S$와 $t \in [0, 1]$에서 $(1 - t)z + tp \in S$)을 만족하면, 그 (2)의 직선 호모토피 $F(z, t) = (1 - t)z + tp$는 $S$에서 $\{p\}$로의 변형 수축이다. 따라서 $S$는 $\{p\}$로 변형 수축된다. ($S \subseteq \mathbb{C}$이면 실수 $1 - t$, $t$는 $\iota(1 - t)$, $\iota(t)$로 읽는다. $\mathbb{C}$와 $\mathbb{R}$, 그 부분집합의 위상은 그 항목의 것이다.)
   - (iii) 복소수 전체 $\mathbb{C}$와 그 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number]]의, 원 $\mathbb{T}$는 [[unit-circle-parametrization]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. $z \in \mathbb{C} - \{0\}$이고 $t \in [0, 1]$이면
     $$
     H(z, t) = (1 - t)z + t\,\frac{z}{|z|}
     $$
     는 $\mathbb{C} - \{0\}$의 원소이고, 이렇게 정한 함수 $H : (\mathbb{C} - \{0\}) \times [0, 1] \to \mathbb{C} - \{0\}$은 $\mathbb{C} - \{0\}$에서 $\mathbb{T}$로의 변형 수축이다. $H$가 주는 수축사상은 [[retraction]]의 (5)의 (iv)의 $r(z) = z/|z|$이다. 따라서 $\mathbb{C} - \{0\}$은 $\mathbb{T}$로 변형 수축되고, 모든 $w \in \mathbb{T}$에서 $\pi_1(\mathbb{T}, w) \cong \pi_1(\mathbb{C} - \{0\}, w)$이다.
:::

:::english
Topological spaces and continuity are as in the corresponding entries, the subspace topology as in the entry on subspaces, and the product topology as in the entry on the product topology of two spaces. Homotopies and homotopic maps are as in the entry on homotopies of maps, and straight-line homotopies as in the corresponding entry. Retractions, retracts and the inclusion map $j$ are as in the entry on retractions. The fundamental group $\pi_1(X, x_0)$ and induced homomorphisms $f_*$ are as in the corresponding entries, isomorphisms and $\cong$ as in the entry on group isomorphisms, and path-connected and simply connected spaces as in the corresponding entries. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$, and $X \times [0, 1]$ the product topology. Below, $X$ is a topological space, $A \subseteq X$ carries the subspace topology, and $j : A \to X$ is the inclusion map.

**Deformation retraction.** A function $H : X \times [0, 1] \to X$ is a **deformation retraction of $X$ onto $A$** exactly when all three of the following hold.

- (i) $H$ is continuous.
- (ii) $H(x, 0) = x$ and $H(x, 1) \in A$ for every point $x$ of $X$.
- (iii) $H(a, t) = a$ for every point $a$ of $A$ and every $t \in [0, 1]$.

When there is a deformation retraction of $X$ onto $A$, we say that $X$ **deformation retracts onto** $A$.

The following hold.

1. (Retractions and homotopies)
   - (a) If $H$ is a deformation retraction of $X$ onto $A$, then the function $r : X \to A$ with value $H(x, 1)$ at $x$ is a retraction, and $H$ is a homotopy from the identity map $i_X$ to $j \circ r$. This $r$ is called the **retraction given by** $H$. Hence $A$ is a retract of $X$, and $j \circ r$ is homotopic to $i_X$.
   - (b) Conversely, if $r : X \to A$ is a retraction, $H$ is a homotopy from $i_X$ to $j \circ r$, and $H(a, t) = a$ for every point $a$ of $A$ and every $t \in [0, 1]$, then $H$ is a deformation retraction of $X$ onto $A$ and the retraction given by $H$ is $r$.
2. (Fundamental groups) Let $H$ be a deformation retraction of $X$ onto $A$, let $r$ be the retraction given by $H$, and let $a \in A$. Then $j_* : \pi_1(A, a) \to \pi_1(X, a)$ at $a$ and $r_* : \pi_1(X, a) \to \pi_1(A, a)$ at $a$ are isomorphisms and are inverse to each other. Hence $\pi_1(A, a) \cong \pi_1(X, a)$.
3. (Properties holding together) Suppose $X$ deformation retracts onto $A$.
   - (i) $X = \emptyset$ exactly when $A = \emptyset$.
   - (ii) $X$ is path-connected exactly when $A$ is path-connected.
   - (iii) $X$ is simply connected exactly when $A$ is simply connected.
4. (Examples)
   - (i) The function $X \times [0, 1] \to X$ with value $x$ at $(x, t)$ is a deformation retraction of $X$ onto $X$.
   - (ii) If $S$ is a subset of $\mathbb{C}$ or of $\mathbb{R}$ and a point $p$ of $S$ satisfies the condition of (2) in the entry on fundamental groups of convex sets ($(1 - t)z + tp \in S$ for all $z \in S$ and $t \in [0, 1]$), then the straight-line homotopy $F(z, t) = (1 - t)z + tp$ of that (2) is a deformation retraction of $S$ onto $\{p\}$. Hence $S$ deformation retracts onto $\{p\}$. (When $S \subseteq \mathbb{C}$, the real numbers $1 - t$, $t$ are read as $\iota(1 - t)$, $\iota(t)$; the topologies of $\mathbb{C}$, $\mathbb{R}$ and their subsets are those of that entry.)
   - (iii) The complex numbers $\mathbb{C}$ and their operations, the map $\iota$ and the convention of reading real numbers as complex numbers are as in the entry on the complex field, the modulus as in the corresponding entry, and the circle $\mathbb{T}$ as in the entry on the parametrization of the circle. Give $\mathbb{C}$ the metric topology of the complex plane and its subsets the subspace topology. If $z \in \mathbb{C} - \{0\}$ and $t \in [0, 1]$, then
     $$
     H(z, t) = (1 - t)z + t\,\frac{z}{|z|}
     $$
     is an element of $\mathbb{C} - \{0\}$, and the function $H : (\mathbb{C} - \{0\}) \times [0, 1] \to \mathbb{C} - \{0\}$ so defined is a deformation retraction of $\mathbb{C} - \{0\}$ onto $\mathbb{T}$. The retraction given by $H$ is $r(z) = z/|z|$ of (5)(iv) in the entry on retractions. Hence $\mathbb{C} - \{0\}$ deformation retracts onto $\mathbb{T}$, and $\pi_1(\mathbb{T}, w) \cong \pi_1(\mathbb{C} - \{0\}, w)$ for every $w \in \mathbb{T}$.
:::

## 직관

변형 수축은 [[retraction|수축사상]]이 하는 일을 한 번에 하지 않고 시각 $0$부터 $1$까지 연속으로 해 나가는 것입니다. 시각 $0$에는 모든 점이 제자리에 있고, 시각이 흐르면서 점들이 움직여 시각 $1$에는 모두 $A$ 위에 모입니다. 그동안 $A$의 점은 한순간도 움직이지 않습니다. 점마다 그리는 자취가 연속 경로이므로, 마치 사진 여러 장이 아니라 끊기지 않은 영상으로 $X$를 $A$로 줄여 가는 것과 같습니다. 정의의 (i)이 "끊기지 않은", (ii)가 "처음은 제자리, 끝은 $A$ 위", (iii)이 "$A$의 점은 내내 제자리"입니다.

이 영상이 있으면 $A$와 $X$는 기본군으로 구별되지 않습니다. 수축사상만 있을 때는 [[retraction|수축사상]]의 (2)에 의해 $r_* \circ j_*$만 항등함수였습니다. 변형 수축이 있으면 $j \circ r$이 $i_X$와 호모토픽이고, 그 호모토피가 $A$의 점, 특히 밑점 $a$를 움직이지 않으므로 [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (3)에 의해 $j_* \circ r_*$도 항등함수가 됩니다. 밑점을 움직이지 않는다는 조건 (iii)이 여기서 쓰입니다. 이것이 (2)입니다.

원점을 뺀 평면에서는 각 점을 원점에서 나가는 반직선을 따라 원 $\mathbb{T}$까지 곧게 옮깁니다. 절댓값이 $1$보다 큰 점은 안쪽으로, $1$보다 작은 점은 바깥쪽으로 움직이고, $\mathbb{T}$ 위의 점은 움직이지 않습니다. 옮기는 동안 점은 같은 반직선 위에 머물러 원점을 지나지 않습니다. 이것이 (4)의 (iii)입니다.

## 성질의 증명

:::proof
아래에서 "수축 (2)"처럼 쓴 것은 [[retraction]]의 번호이고, "호모토피 (1)의 (ii)"는 [[homotopy-of-maps]]의, "유도 (3)"은 [[induced-homomorphism]]의, "호모토픽 (3)"은 [[homotopic-maps-and-induced-homomorphisms]]의, "경로 (3)"은 [[continuous-path]]의, "직선 (1)"은 [[straight-line-homotopy]]의 번호이다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 보인다. [[subspace-and-continuity]]의 (1)의 (i)에 의해 $j$는 연속이다.

**(1).** (a) $H$가 변형 수축이라 하자. (ii)에 의해 모든 $x \in X$에서 $H(x, 1) \in A$이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $r : X \to A$는 함수이다. $x$에서의 값이 $H(x, 1)$인 함수 $X \to X$, 곧 $j \circ r$은 [[maps-into-a-product]]의 (4)의 (iv)를 $X_1 = X$, $X_2 = [0, 1]$, $y_0 = 1$로 써서 연속이고, 그 값이 모두 $A$에 속하므로 [[subspace-and-continuity]]의 (3)의 (i)에 의해 $r : X \to A$도 연속이다. $a \in A$이면 (iii)에 의해 $r(a) = H(a, 1) = a$이다. 따라서 $r$은 수축사상이다. [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 $i_X$는 연속이고, $j \circ r$은 연속함수의 합성이다. (i)에 의해 $H$는 연속이고, (ii)에 의해 모든 $x$에서 $H(x, 0) = x = i_X(x)$, $H(x, 1) = r(x) = (j \circ r)(x)$이므로 $H$는 [[homotopy-of-maps]]의 정의에 따라 $i_X$에서 $j \circ r$로의 호모토피이다.

(b) $H$는 호모토피이므로 연속이고, 모든 $x$에서 $H(x, 0) = i_X(x) = x$, $H(x, 1) = j(r(x)) = r(x) \in A$이다. (iii)은 가정이다. 따라서 $H$는 변형 수축이고, $H$가 주는 수축사상의 $x$에서의 값은 $H(x, 1) = r(x)$이다.

**(2).** 수축 (2)에 의해 $r_* \circ j_*$는 $\pi_1(A, a)$ 위의 항등함수이다. (1)의 (a)에 의해 $H$는 $i_X$에서 $j \circ r$로의 호모토피이고, (iii)에 의해 모든 $t$에서 $H(a, t) = a = i_X(a)$이다. 호모토픽 (3)을 $f = i_X$, $g = j \circ r$, $F = H$, $x_0 = a$로 쓰면 $a$에서의 $(i_X)_*$와 $(j \circ r)_*$는 같은 함수 $\pi_1(X, a) \to \pi_1(X, a)$이다. 유도 (3)에 의해 $(i_X)_*$는 $\pi_1(X, a)$ 위의 항등함수이고, $r(a) = a$이므로 $(j \circ r)_* = j_* \circ r_*$이다. 따라서 $j_* \circ r_*$는 $\pi_1(X, a)$ 위의 항등함수이다.

$r_* \circ j_*$가 항등함수이므로 수축 (2)에 의해 $j_*$는 단사이고, $j_* \circ r_*$가 항등함수이므로 $b \in \pi_1(X, a)$이면 $b = j_*(r_*(b))$로 $j_*$는 전사이다. 유도 (2)에 의해 $j_*$는 준동형이므로 [[group-isomorphism|군 동형사상]]의 정의에 의해 동형사상이다. 같은 까닭으로 $j_* \circ r_*$가 항등함수이므로 $r_*$는 단사이고, $r_* \circ j_*$가 항등함수이므로 $r_*$는 전사이며, $r_*$도 준동형이므로 동형사상이다.

서로의 역함수인 것: $c \in \pi_1(A, a)$, $b \in \pi_1(X, a)$에 대하여 $j_*(c) = b$이면 $r_*(b) = r_*(j_*(c)) = c$이고, 거꾸로 $r_*(b) = c$이면 $j_*(c) = j_*(r_*(b)) = b$이다. 따라서 [[inverse-function|역관계와 역함수]]의 뜻으로 $j_*$의 역관계 $\{(b, c) : j_*(c) = b\}$는 $r_*$와 같은 집합이고, $r_*$의 역관계는 $j_*$와 같은 집합이다.

**(3).** $H$를 $X$에서 $A$로의 변형 수축이라 하고, $r$을 $H$가 주는 수축사상이라 하자.

(i) $A \subseteq X$이므로 $X = \emptyset$이면 $A = \emptyset$이다. $X \ne \emptyset$이면 $X$의 점 $x$에서 (ii)에 의해 $H(x, 1) \in A$이므로 $A \ne \emptyset$이다.

(ii) $X$가 경로연결 공간이면 (1)에 의해 $A$는 $X$의 수축이므로 수축 (3)에 의해 $A$는 경로연결 공간이다. 거꾸로 $A$가 경로연결 공간이라 하자. $A = \emptyset$이면 (i)에 의해 $X = \emptyset$이고 [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 경로연결 공간이다. $A \ne \emptyset$이면 $A$의 점 $a$가 있다. $x \in X$라 하자. (1)의 (a)와 호모토피 (1)의 (ii)에 의해 $t$를 $H(x, t)$로 보내는 함수 $\alpha$는 $x$에서 $r(x)$로 가는 $X$의 연속 경로이다. $r(x) \in A$이므로 $A$의 연속 경로 $\delta$가 $r(x)$에서 $a$로 간다. 경로 (4)에 의해 $j \circ \delta$는 $r(x)$에서 $a$로 가는 $X$의 연속 경로이고, 경로 (3)에 의해 $\alpha \ast (j \circ \delta)$는 $x$에서 $a$로 가는 $X$의 연속 경로이며, 경로 (2)에 의해 그것을 거꾸로 가는 연속 경로는 $a$에서 $x$로 간다. $x$는 $X$의 아무 점이었으므로 [[path-connected-space|경로연결 공간]]의 (2)에 의해 $X$는 경로연결 공간이다.

(iii) $X$가 단일연결 공간이면 수축 (4)의 (ii)에 의해 $A$도 단일연결 공간이다. 거꾸로 $A$가 단일연결 공간이라 하자. $A = \emptyset$이면 (i)에 의해 $X = \emptyset$이고 [[simply-connected-space]]의 (4)의 (i)에 의해 단일연결 공간이다. $A \ne \emptyset$이면 $A$의 점 $a$가 있다. (ii)에 의해 $X$는 경로연결 공간이고, (2)에 의해 $\pi_1(X, a)$는 원소가 하나뿐인 $\pi_1(A, a)$와 전단사로 이어지므로 원소가 하나뿐이다. [[simply-connected-space]]의 (1)에 의해 $X$는 단일연결 공간이다.

**(4).** (i) [[subspace-topology]]의 (7)의 (i)에 의해 $X$의 부분공간 위상은 $X$의 위상이다. 호모토피 (2)에 의해 이 함수는 $i_X$에서 $i_X$로의 호모토피이므로 연속이고, 모든 $x$에서 값이 $x$이므로 (ii), (iii)이 성립한다.

(ii) [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (2)에 의해 $F$는 $i_S$에서 값이 $p$인 상수함수 $S \to S$로의 직선 호모토피이고, 특히 연속이며 모든 $z$에서 $F(z, 0) = z$, $F(z, 1) = p \in \{p\}$이다. $i_S(p) = p$이고 상수함수의 $p$에서의 값도 $p$이므로, $S \subseteq \mathbb{C}$이면 직선 (3)에 의해(직선 (1)의 호모토피로), $S \subseteq \mathbb{R}$이면 같은 직선 (3)에 의해(직선 (2)의 호모토피로) 모든 $t$에서 $F(p, t) = p$이다. 따라서 $F$는 $S$에서 $\{p\}$로의 변형 수축이다.

(iii) $Z = \mathbb{C} - \{0\}$이라 하자. 수축 (5)의 (iv)에 의해 $\mathbb{T} \subseteq Z$이고 $r(z) = z/\iota(|z|)$로 정한 $r : Z \to \mathbb{T}$는 수축사상이다. [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 $i_Z$는 연속이고, $j \circ r : Z \to Z$는 연속함수의 합성이다.

$H(z, t) \in Z$인 것: $z \in Z$와 $t \in [0, 1]$에서 [[modulus-of-complex-number]]의 (1)에 의해 $|z| > 0$이다. 실수 $s = (1 - t) + t|z|^{-1}$을 보자. $t = 0$이면 $s = 1 > 0$이다. $0 < t$이면 $t|z|^{-1} > 0$이고 $1 - t \ge 0$이므로 $s > 0$이다([[order-properties-of-reals]]). [[complex-field]]의 (2)에 의해 $\iota$는 환 준동형이고 같은 (2)의 (i)에 의해 $\iota(|z|^{-1}) = \iota(|z|)^{-1}$이므로, 체 $\mathbb{C}$의 분배법칙에 의해
$$
\begin{aligned}
H(z, t) &= \iota(1 - t)\,z \\
&\quad + \iota(t)\,\iota(|z|)^{-1} z \\
&= \iota\bigl((1 - t) + t|z|^{-1}\bigr)\, z \\
&= \iota(s)\, z
\end{aligned}
$$
이다. $s \ne 0$이고 $\iota$가 단사이므로 $\iota(s) \ne 0$이고, $z \ne 0$이므로 체에서 $\iota(s)z \ne 0$이다.

그러면 모든 $z \in Z$, $t \in [0, 1]$에서 $(1 - t)\,i_Z(z) + t\,(j \circ r)(z) = H(z, t) \in Z$이므로, 직선 (1)을 $X = Z$, $S = Z$, $f = i_Z$, $g = j \circ r$로 쓰면 $H$는 $i_Z$에서 $j \circ r$로의 직선 호모토피이다. $w \in \mathbb{T}$이면 $r(w) = w$이므로 $i_Z(w) = (j \circ r)(w)$이고, 직선 (3)에 의해 모든 $t$에서 $H(w, t) = w$이다. (1)의 (b)에 의해 $H$는 $Z$에서 $\mathbb{T}$로의 변형 수축이고 $H$가 주는 수축사상은 $r$이다. 마지막 동형은 (2)이다.
:::

## 예시와 반례

:::example[원환을 원으로 줄이기]
$\mathbb{C}$의 부분집합 $K = \{z \in \mathbb{C} : 1 \le |z| \le 2\}$를 보자. (4)의 (iii)의 $H$를 $K \times [0, 1]$로 제한한 함수 $H_K$는 $K$에서 $\mathbb{T}$로의 변형 수축이다.

$z \in K$이고 $t \in [0, 1]$이면 (4)의 (iii)의 증명에서처럼 $H(z, t) = \iota(s)z$이고 $s = (1 - t) + t|z|^{-1} > 0$이므로, [[modulus-of-complex-number]]의 (3)과 (5)에 의해
$$
|H(z, t)| = s\,|z| = (1 - t)|z| + t
$$
이다. 이 값은 $|z|$와 $1$을 $1 - t$와 $t$의 비율로 섞은 것이므로 $1 \le |z|$이면 $1 \le (1 - t)|z| + t \le |z| \le 2$이다. 그래서 $H_K$의 값은 $K$에 든다. $\mathbb{T} \subseteq K$이다. [[subspace-topology]]의 (4)에 의해 $K$가 $\mathbb{C}$에서 받는 부분공간 위상과 $\mathbb{C} - \{0\}$에서 받는 부분공간 위상은 같고, [[product-topology|두 공간의 곱위상]]의 (7)에 의해 $K \times [0, 1]$의 곱위상은 $(\mathbb{C} - \{0\}) \times [0, 1]$의 부분공간 위상과 같다. 그래서 [[subspace-and-continuity]]의 (2)에 의해 제한 $H_K$는 $\mathbb{C} - \{0\}$으로의 함수로 연속이고, 값이 $K$에 드므로 같은 항목의 (3)의 (i)에 의해 $H_K : K \times [0, 1] \to K$도 연속이다. 조건 (ii), (iii)은 $H$에서 그대로 온다.

예컨대 $z = 2$이면 $H(2, t) = \iota(2 - t)$로, 점 $2$는 실수축을 따라 $1$까지 곧게 움직인다. $z = \tfrac{3}{2}i$이면 $|H(z, t)| = \tfrac{3}{2} - \tfrac{t}{2}$이고 $H(z, 1) = i$이다.
:::

:::counterexample[두 점 이산공간의 한 점]
$X = \{0, 1\}$에 이산위상을 주고 $A = \{0\}$이라 하자. [[retraction|수축사상]]의 (5)의 (ii)에 의해 $A$는 $X$의 수축이다. 그러나 $X$는 $A$로 변형 수축되지 않는다. $A$는 [[path-connected-space|경로연결 공간]]의 (4)의 (i)에 의해 경로연결 공간이지만 $X$는 같은 (4)의 (iii)에 의해 경로연결 공간이 아니므로, (3)의 (ii)에 어긋난다.

직접 보면, 변형 수축 $H$가 있다면 호모토피 (1)의 (ii)에 의해 $t$를 $H(1, t)$로 보내는 함수가 $1$에서 $H(1, 1) = 0$으로 가는 연속 경로여야 하는데, 이산위상을 준 두 점 공간에는 그런 연속 경로가 없다. 수축사상은 끝만 맞추면 되지만, 변형 수축은 그 사이를 연속으로 이어야 한다.
:::

## 확인 질문

:::check[$X$가 $A$로 변형 수축되고 $A$가 $B$로 변형 수축되면 $X$는 $B$로 변형 수축되는가?]
그렇다. $H$를 $X$에서 $A$로의, $G$를 $A$에서 $B$로의 변형 수축이라 하고, $r : X \to A$와 $r' : A \to B$를 각각 $H$와 $G$가 주는 수축사상, $j : A \to X$, $j' : B \to A$를 포함함수라 하자. (1)의 (a)에 의해 $H$는 $i_X$에서 $j \circ r$로의, $G$는 $i_A$에서 $j' \circ r'$로의 호모토피이다. [[homotopy-of-maps]]의 (4)를 $k = r$로, 이어서 (3)을 $h = j$로 쓰면, $(x, t)$에서의 값이 $G(r(x), t)$인 함수 $X \times [0, 1] \to X$는 $j \circ r$에서 $j \circ j' \circ r' \circ r$로의 호모토피이다. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (iii)에 의해, $0 \le t \le \tfrac{1}{2}$이면 $K(x, t) = H(x, 2t)$, $\tfrac{1}{2} \le t \le 1$이면 $K(x, t) = G(r(x), 2t - 1)$로 정한 $K$는 $i_X$에서 $j \circ j' \circ r' \circ r$로의 호모토피이다. $j \circ j'$은 $B$에서 $X$로의 포함함수이고, [[retraction|수축사상]]의 확인 질문에서처럼 $r' \circ r : X \to B$는 수축사상이다. $b \in B$이면 $b \in A$이므로 모든 $s$에서 $H(b, s) = b$, $r(b) = b$, $G(b, s) = b$이고, 따라서 모든 $t$에서 $K(b, t) = b$이다. (1)의 (b)에 의해 $K$는 $X$에서 $B$로의 변형 수축이다.
:::

:::check[$\mathbb{C}$는 실수축 $R = \{z \in \mathbb{C} : \operatorname{Im} z = 0\}$으로 변형 수축되는가?]
그렇다. [[retraction|수축사상]]의 예시 '실수축으로의 두 수축사상'의 $r_1(z) = \iota(\operatorname{Re} z)$는 수축사상이고, $j \circ r_1 : \mathbb{C} \to \mathbb{C}$는 연속이다. 모든 $z$와 $t$에서 $(1 - t)z + t\,\iota(\operatorname{Re} z) \in \mathbb{C}$이므로 [[straight-line-homotopy|직선 호모토피]]의 (1)에 의해 $H(z, t) = (1 - t)z + t\,\iota(\operatorname{Re} z)$는 $i_{\mathbb{C}}$에서 $j \circ r_1$로의 호모토피이다. $a \in R$이면 $r_1(a) = a$이므로 같은 항목의 (3)에 의해 모든 $t$에서 $H(a, t) = a$이다. (1)의 (b)에 의해 $H$는 $\mathbb{C}$에서 $R$로의 변형 수축이다. 같은 방법으로 $r_2$에서도 변형 수축을 얻으므로, 변형 수축도 하나로 정해지지 않는다.
:::
