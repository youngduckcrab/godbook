---
title: 수축사상
title_en: Retraction
aliases: [수축, 레트랙트, retract, retraction]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 위상공간 X 에서 부분공간 A 로 가는 연속함수 가운데 A 의 점을 모두 제자리에 두는 것을 수축사상이라 하고, 수축사상이 있으면 A 를 X 의 수축이라 한다. 포함함수가 유도하는 준동형은 단사이고 수축사상이 유도하는 준동형은 전사이며, X 가 경로연결이거나 단일연결이면 그 수축도 그렇다. 한 점 집합과, 원점을 뺀 복소평면 안의 원 𝕋 가 그 예이다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, recursion-theorem, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, topological-space, topology-examples, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, group, group-homomorphism, fundamental-group, induced-homomorphism, simply-connected-space, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, unit-circle-parametrization]
sources:
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.11 의 첫머리와 (a) (153–155)"
    checked: original
    note: "정의는 출처 연습문제 4.11 의 첫머리가 괄호 안에서 붙인 정의, 곧 부분공간 A ⊆ X 와 r|_A = id_A 인 연속함수 r : X → A 를 retraction 이라 부르는 것과 같다. 출처는 그 r 에 대해 A 의 점 a 에서 r_* : π₁(X, a) → π₁(A, a) 가 전사임을 보이라고 하고((a)), 이 항목의 (2)의 뒤 절반이 그것이다. 출처는 A 자신에 붙이는 이름(retract)을 그 연습문제에서 쓰지 않는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절 Homotopy theory of paths and loops, Corollary 1.7 과 증명 (cc.tex:402–421, p. 3); 3절 The fundamental group of the circle, spheres, and lense spaces, Theorem 3.7 의 증명 (cc.tex:1163–1168, p. 9)"
    checked: original
    note: "출처 Corollary 1.7 의 (1)은 A 가 X 의 retract 이면 포함함수 i 가 유도하는 i_* 가 왼쪽 역을 가져 단사라고 하고, 증명은 ri = 1_A 인 r 에 대해 r_*i_* 가 항등이라는 한 줄이다. 이 항목의 (2)가 같은 내용이고 증명도 같은 길이며, 출처는 함자성(Proposition 1.6)에 기대고 이 항목은 유도 준동형의 합성 법칙에 기댄다. 출처는 retract 를 따로 정의하지 않고 그 증명에서 ri = 1_A 인 사상 r 로 쓴다. 이 항목은 포함함수를 출처의 i 대신 j 로 쓴다. 출처 Theorem 3.7(대수학의 기본정리)의 증명(cc.tex:1163–1168, p. 9)은 ℂ − {0} 에서 S¹ 로 가는 함수 z → z/|z| 를 합성에 쓰는데, (5)의 (iv)의 수축사상이 같은 함수이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 부분공간 위상은 [[subspace-topology]]의 것이다. 항등함수 $i_A$는 [[inverse-function|역관계와 역함수]]의 것이고, 전사와 단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이고, 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의, 유도 준동형 $f_*$는 [[induced-homomorphism]]의, 단일연결 공간은 [[simply-connected-space]]의 것이다. 아래에서 $X$는 위상공간이고, $A \subseteq X$에는 부분공간 위상을 준다. [[subspace-and-continuity]]의 (1)의 포함함수를 이 항목에서는 $j : A \to X$로 쓴다. 곧 $A$의 모든 점 $a$에서 $j(a) = a$이다. (그 항목은 포함함수를 $\iota$로 쓰지만, 이 강의에서 $\iota$는 실수를 복소수로 옮기는 함수이다.)

**수축사상.** 함수 $r : X \to A$가 $X$에서 $A$로의 **수축사상**(retraction)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $r : X \to A$는 연속이다.
- (ii) $A$의 모든 점 $a$에서 $r(a) = a$이다.

$X$에서 $A$로의 수축사상이 있을 때 $A$를 $X$의 **수축**(retract)이라 한다.

**이름에 관하여.** 항목 '축소 사상과 고정점'의 축소 사상(contraction)과 항목 '전이행렬의 수축 보조정리'의 수축은 이것과 다른 것이다.

다음이 성립한다.

1. (포함함수와의 합성) 함수 $r : X \to A$가 (ii)를 만족하는 것은 정확히 $r \circ j = i_A$일 때이다. 이때 $r : X \to A$는 전사이다.
2. (기본군) $r : X \to A$가 수축사상이고 $a \in A$라 하자. $r(a) = a$이므로 $a$에서의 $j_* : \pi_1(A, a) \to \pi_1(X, a)$와 $a$에서의 $r_* : \pi_1(X, a) \to \pi_1(A, a)$가 있고, $r_* \circ j_*$는 $\pi_1(A, a)$ 위의 항등함수이다. 따라서 $j_*$는 단사이고 $r_* : \pi_1(X, a) \to \pi_1(A, a)$는 전사이다.
3. (경로연결) $A$가 $X$의 수축이고 $X$가 경로연결 공간이면 $A$도 경로연결 공간이다.
4. (단일연결) $A$가 $X$의 수축이라 하자.
   - (i) $a \in A$이고 $\pi_1(X, a)$의 원소가 하나뿐이면 $\pi_1(A, a)$의 원소도 하나뿐이다.
   - (ii) $X$가 단일연결 공간이면 $A$도 단일연결 공간이다.
5. (예)
   - (i) $i_X$는 $X$에서 $X$로의 수축사상이다. 곧 $X$는 $X$ 자신의 수축이다.
   - (ii) $x_0 \in X$이면 모든 값이 $x_0$인 함수 $X \to \{x_0\}$는 $X$에서 $\{x_0\}$로의 수축사상이다. 곧 $X$의 한 점 집합은 모두 $X$의 수축이다.
   - (iii) $\emptyset$이 $X$의 수축인 것은 정확히 $X = \emptyset$일 때이다.
   - (iv) 복소수 전체 $\mathbb{C}$와 그 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, 절댓값은 [[modulus-of-complex-number]]의 것이며, 원 $\mathbb{T}$는 [[unit-circle-parametrization]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을 주고, 그 부분집합에는 부분공간 위상을 준다. 그러면 $\mathbb{T} \subseteq \mathbb{C} - \{0\}$이고, $z$에서의 값이 $z/|z|$인 함수 $r : \mathbb{C} - \{0\} \to \mathbb{T}$는 수축사상이다. 여기서 실수 $|z|$는 복소수 $\iota(|z|)$로 읽는다. 곧 $\mathbb{T}$는 $\mathbb{C} - \{0\}$의 수축이다.
:::

:::english
Topological spaces, continuity and the subspace topology are as in the corresponding entries. The identity map $i_A$ is as in the entry on inverse relations and inverse functions, and injective and surjective maps as in the entry on injections, surjections and bijections. Path-connected spaces, the fundamental group $\pi_1(X, x_0)$, induced homomorphisms $f_*$ and simply connected spaces are as in the corresponding entries. Below, $X$ is a topological space and $A \subseteq X$ carries the subspace topology. In this entry the inclusion map of (1) in the entry on subspaces and continuity is written $j : A \to X$; that is, $j(a) = a$ for every point $a$ of $A$. (That entry writes the inclusion as $\iota$, but in this course $\iota$ is the map carrying real numbers to complex numbers.)

**Retraction.** A function $r : X \to A$ is a **retraction** of $X$ onto $A$ exactly when both of the following hold.

- (i) $r : X \to A$ is continuous.
- (ii) $r(a) = a$ for every point $a$ of $A$.

When there is a retraction of $X$ onto $A$, $A$ is called a **retract** of $X$.

**On the name.** This is different from the contraction in the entry on contractions and fixed points and from the contraction in the entry on the contraction lemma for transition matrices.

The following hold.

1. (Composition with the inclusion) A function $r : X \to A$ satisfies (ii) exactly when $r \circ j = i_A$. In that case $r : X \to A$ is surjective.
2. (Fundamental groups) Let $r : X \to A$ be a retraction and $a \in A$. Since $r(a) = a$, there are $j_* : \pi_1(A, a) \to \pi_1(X, a)$ at $a$ and $r_* : \pi_1(X, a) \to \pi_1(A, a)$ at $a$, and $r_* \circ j_*$ is the identity map of $\pi_1(A, a)$. Hence $j_*$ is injective and $r_* : \pi_1(X, a) \to \pi_1(A, a)$ is surjective.
3. (Path-connectedness) If $A$ is a retract of $X$ and $X$ is path-connected, then $A$ is path-connected.
4. (Simple connectedness) Let $A$ be a retract of $X$.
   - (i) If $a \in A$ and $\pi_1(X, a)$ has exactly one element, then $\pi_1(A, a)$ has exactly one element.
   - (ii) If $X$ is simply connected, then $A$ is simply connected.
5. (Examples)
   - (i) $i_X$ is a retraction of $X$ onto $X$; that is, $X$ is a retract of itself.
   - (ii) If $x_0 \in X$, the function $X \to \{x_0\}$ all of whose values are $x_0$ is a retraction of $X$ onto $\{x_0\}$; that is, every one-point subset of $X$ is a retract of $X$.
   - (iii) $\emptyset$ is a retract of $X$ exactly when $X = \emptyset$.
   - (iv) The complex numbers $\mathbb{C}$ and their operations, the map $\iota$ and the convention of reading real numbers as complex numbers are as in the entry on the complex field, the modulus as in the corresponding entry, and the circle $\mathbb{T}$ as in the entry on the parametrization of the circle. Give $\mathbb{C}$ the metric topology of the complex plane and its subsets the subspace topology. Then $\mathbb{T} \subseteq \mathbb{C} - \{0\}$, and the function $r : \mathbb{C} - \{0\} \to \mathbb{T}$ with value $z/|z|$ at $z$ is a retraction; here the real number $|z|$ is read as the complex number $\iota(|z|)$. That is, $\mathbb{T}$ is a retract of $\mathbb{C} - \{0\}$.
:::

## 직관

부분공간 $A$를 품은 공간 $X$ 전체를 $A$ 위로 연속으로 내려놓되, 처음부터 $A$에 있던 점은 움직이지 않는 함수가 수축사상입니다. 젖은 천을 짜서 그 천 안의 한 조각 위로 모으는데, 그 조각의 실은 제자리에 두는 모습을 떠올리면 됩니다. "연속으로"가 정의의 (i)이고, "조각의 실은 제자리"가 (ii)입니다. 비유와 다른 점은, 수축사상은 시간에 따라 움직이는 과정이 아니라 처음과 끝만 잇는 함수 하나라는 것입니다.

(ii)는 "$A$에 넣었다가 $r$로 내려놓으면 아무 일도 없다", 곧 $r \circ j = i_A$와 같은 말입니다. 유도 준동형은 합성을 합성으로, 항등함수를 항등함수로 옮기므로 $r_* \circ j_*$는 항등함수이고, 그래서 $A$의 기본군은 $X$의 기본군 안에 그대로 들어가 있습니다. 그래서 $X$의 한 점 $a \in A$에서 기본군의 원소가 하나뿐인데 $\pi_1(A, a)$의 원소가 둘 이상이면 $A$는 $X$의 수축일 수 없습니다. 이것이 (2)와 (4)입니다.

수축은 많이 있을 수도, 없을 수도 있습니다. 한 점 집합은 언제나 수축이고(모든 점을 그 점으로 보내면 됩니다), 원점을 뺀 평면은 각 점을 원점에서 나가는 반직선을 따라 원 $\mathbb{T}$ 위로 옮겨 $\mathbb{T}$로 내려놓을 수 있습니다. 반면 경로연결 공간의 수축은 경로연결이어야 하므로, 실수 전체에서 두 점 집합 $\{0, 1\}$은 수축이 아닙니다(아래 반례).

## 성질의 증명

:::proof
아래에서 "부분공간 연속 (3)의 (i)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호이고, "유도 (3)"은 [[induced-homomorphism]]의, "기본군 (3)"은 [[fundamental-group]]의 번호이다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 정의역이 같고 모든 점에서 값이 같다는 것으로 보인다. 부분공간 연속 (1)의 (i)에 의해 $j : A \to X$는 연속이다.

**(1).** $r \circ j$와 $i_A$는 둘 다 정의역이 $A$인 함수이고, $a \in A$에서 $(r \circ j)(a) = r(j(a)) = r(a)$이며 $i_A(a) = a$이다. 따라서 $r \circ j = i_A$인 것은 정확히 모든 $a \in A$에서 $r(a) = a$일 때이다. 이때 $A$의 점 $a$는 $a = r(a)$로 $r$의 값이므로 $r : X \to A$는 전사이다.

**(2).** $r$이 연속이므로 유도 (1)–(3)에 의해 $a$에서의 $r_* : \pi_1(X, a) \to \pi_1(A, r(a)) = \pi_1(A, a)$가 준동형이고, $j$가 연속이므로 $a$에서의 $j_* : \pi_1(A, a) \to \pi_1(X, j(a)) = \pi_1(X, a)$도 준동형이다. 유도 (3)을 $f = j$, $g = r$로 쓰면 $(r \circ j)_* = r_* \circ j_*$이고, (1)에 의해 $r \circ j = i_A$이므로 같은 유도 (3)에 의해 $(r \circ j)_* = (i_A)_*$는 $\pi_1(A, a)$ 위의 항등함수이다.

$j_*$가 단사인 것: $b, b' \in \pi_1(A, a)$이고 $j_*(b) = j_*(b')$이면 $b = r_*(j_*(b)) = r_*(j_*(b')) = b'$이다. $r_*$가 전사인 것: $b \in \pi_1(A, a)$이면 $j_*(b) \in \pi_1(X, a)$이고 $r_*(j_*(b)) = b$이다.

**(3).** $r : X \to A$를 수축사상이라 하자. $r$은 연속이고 (1)에 의해 전사이므로, [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $A$는 경로연결 공간이다.

**(4).** $r : X \to A$를 수축사상이라 하자.

(i) $b, b' \in \pi_1(A, a)$이면 $j_*(b)$, $j_*(b')$은 $\pi_1(X, a)$의 원소이므로 같고, (2)에 의해 $j_*$가 단사이므로 $b = b'$이다. 기본군 (3)에 의해 $\pi_1(A, a)$는 $a$의 상수 연속 경로의 경로류를 원소로 가지므로 공집합이 아니다. 따라서 $\pi_1(A, a)$의 원소는 하나뿐이다.

(ii) $X$는 경로연결 공간이므로 (3)에 의해 $A$도 경로연결 공간이다. $a \in A$이면 $a \in X$이고 [[simply-connected-space]]의 정의의 (ii)에 의해 $\pi_1(X, a)$의 원소는 하나뿐이므로, (i)에 의해 $\pi_1(A, a)$의 원소도 하나뿐이다. 따라서 $A$는 단일연결 공간의 정의의 (i), (ii)를 만족한다.

**(5).** (i) [[subspace-topology]]의 (7)의 (i)에 의해 $X$의 부분공간 위상은 $X$의 위상 그 자체이고, [[continuous-map|위상공간 사이의 연속함수]]의 (1)에 의해 $i_X$는 연속이다. 모든 $x \in X$에서 $i_X(x) = x$이다.

(ii) [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 상수함수 $X \to \{x_0\}$는 연속이고, $\{x_0\}$의 유일한 점 $x_0$에서 값은 $x_0$이다.

(iii) $X = \emptyset$이면 [[continuous-map|위상공간 사이의 연속함수]]의 (7)에 의해 $\emptyset$에서 $\emptyset$으로의 함수 $\emptyset$은 연속이고, $A = \emptyset$에는 점이 없으므로 (ii)는 따질 점이 없다. 따라서 $\emptyset$은 $X$의 수축이다. $X \ne \emptyset$이면 $X$의 점 $x$가 있고, [[function|함수]]의 정의에 의해 $X$에서 $\emptyset$으로의 함수는 $x$에서 $\emptyset$의 원소인 값을 가져야 하는데 그런 원소가 없다. 따라서 $X$에서 $\emptyset$으로의 함수는 없고, $\emptyset$은 $X$의 수축이 아니다.

(iv) 아래에서 "연산 (4)의 (i)"처럼 쓴 것은 [[continuity-of-complex-operations]]의 번호이고, "절댓값 (5)"는 [[modulus-of-complex-number]]의 번호이다. [[unit-circle-parametrization]]의 정의에 의해 $z \in \mathbb{T}$이면 $|z| = 1 \ne 0$이므로 [[modulus-of-complex-number]]의 (1)에 의해 $z \ne 0$이고, $\mathbb{T} \subseteq \mathbb{C} - \{0\}$이다. [[subspace-topology]]의 (4)에 의해 $\mathbb{T}$에 $\mathbb{C} - \{0\}$의 부분공간 위상을 주어도 $\mathbb{C}$의 부분공간 위상을 주어도 같다.

$Z = \mathbb{C} - \{0\}$이라 하자. $z \in Z$이면 절댓값 (1)에 의해 $|z|$는 $0$보다 큰 실수이고, [[complex-field]]의 (2)에 의해 $\iota$는 단사인 환 준동형이므로 $\iota(|z|) \ne \iota(0) = 0$이다. 따라서 $z/\iota(|z|)$는 정의된다. 절댓값 (4)와 (5)에 의해
$$
\left|\frac{z}{\iota(|z|)}\right| = \frac{|z|}{|\iota(|z|)|} = \frac{|z|}{|z|} = 1
$$
이다. 여기서 $|z| \ge 0$이므로 [[absolute-value|실수의 절댓값]]의 정의에 의해 실수 $|z|$의 절댓값은 $|z|$이다. 그래서 $r(z) \in \mathbb{T}$이고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $r : Z \to \mathbb{T}$는 함수이다.

연속: $f, g : Z \to \mathbb{C}$를 $f(z) = z$, $g(z) = \iota(|z|)$로 정하자. 연산 (2)에 의해 $i_{\mathbb{C}}$, $z$를 $|z|$로 보내는 함수 $\mathbb{C} \to \mathbb{R}$, $\iota : \mathbb{R} \to \mathbb{C}$는 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)과 부분공간 연속 (2)에 의해 그 제한 $f$와 $g$는 연속이다. $g$의 값은 모두 $0$이 아니므로 연산 (4)의 (i)에 의해 $f/g : Z \to \mathbb{C}$는 연속이다. $f/g$의 값 $r(z)$는 모두 $\mathbb{T}$에 속하므로 부분공간 연속 (3)의 (i)에 의해 $r : Z \to \mathbb{T}$는 연속이다.

$z \in \mathbb{T}$이면 $|z| = 1$이고 $\iota(1) = 1$이므로 $r(z) = z/1 = z$이다. 따라서 $r$은 수축사상이다.
:::

## 예시와 반례

:::example[실수축으로의 두 수축사상]
$\mathbb{C}$의 부분집합 $R = \{z \in \mathbb{C} : \operatorname{Im} z = 0\}$을 보자. [[complex-field]]의 (2)의 (iii)에 의해 $R = \iota(\mathbb{R})$이다. 두 함수 $r_1, r_2 : \mathbb{C} \to R$를
$$
\begin{gathered}
r_1(z) = \iota(\operatorname{Re} z), \\
r_2(z) = \iota\bigl(\operatorname{Re} z + (\operatorname{Im} z)^2\bigr)
\end{gathered}
$$
로 정하면 둘 다 $\mathbb{C}$에서 $R$로의 수축사상이다.

값이 $R$에 드는 것은 [[complex-field]]의 (2)의 (ii)에 의해 $\operatorname{Im} \iota(x) = 0$이기 때문이다. 연속: [[continuity-of-complex-operations]]의 (2)에 의해 $\operatorname{Re}$, $\operatorname{Im} : \mathbb{C} \to \mathbb{R}$와 $\iota$는 연속이므로 $z$를 $\iota(\operatorname{Re} z)$, $\iota(\operatorname{Im} z)$로 보내는 함수는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. [[complex-field]]의 (2)에 의해 $\iota$는 환 준동형이므로 $r_2(z) = \iota(\operatorname{Re} z) + \iota(\operatorname{Im} z)\,\iota(\operatorname{Im} z)$이고, [[continuity-of-complex-operations]]의 (3)에 의해 이것은 연속이다. 공역을 $R$로 줄여도 [[subspace-and-continuity]]의 (3)의 (i)에 의해 연속이다. $a \in R$이면 $\operatorname{Im} a = 0$이고 [[complex-number]]의 (1)에 의해 $a = (\operatorname{Re} a, 0) = \iota(\operatorname{Re} a)$이므로 $r_1(a) = r_2(a) = a$이다.

두 수축사상은 다르다. $r_1(i) = \iota(0) = 0$이고 $r_2(i) = \iota(0 + 1) = 1$이다. 수축사상은 하나로 정해지지 않을 수 있고, $r_2$처럼 점을 수직으로 내려놓지 않는 것도 수축사상이다.
:::

:::counterexample[실수 전체에서 두 점 집합]
$\mathbb{R}$에 보통 위상([[standard-topology-on-reals]]의 (5))을 주고 $A = \{0, 1\}$이라 하자. $A$는 $\mathbb{R}$의 수축이 아니다.

[[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$은 경로연결 공간이다. 그런데 $0 < \tfrac{1}{2} < 1$이고 $\tfrac{1}{2} \notin A$이므로 $A$는 사이의 점을 모두 갖지 않고, 같은 항목의 (1)에 의해 $A$는 $\mathbb{R}$의 경로연결 부분집합이 아니다. [[path-connected-space|경로연결 공간]]의 (1)에 의해 부분공간 $A$는 경로연결 공간이 아니다. $A$가 $\mathbb{R}$의 수축이라면 (3)에 의해 $A$가 경로연결 공간이어야 하므로 모순이다.

함수 $r : \mathbb{R} \to A$로 (ii)만 맞추는 것은 쉽다. $x < \tfrac{1}{2}$이면 $0$, 그 밖에는 $1$로 보내면 $r(0) = 0$, $r(1) = 1$이다. 깨지는 것은 (i), 곧 연속이다.
:::

## 확인 질문

:::check[$X$에 밀착위상을 주고 $A$가 $X$의 공집합이 아닌 부분집합이면 $A$는 $X$의 수축인가?]
그렇다. $A \ne \emptyset$이므로 $A$의 점 $a_0$이 있다. $x \in A$이면 $x$로, $x \notin A$이면 $a_0$으로 보내는 함수 $r : X \to A$는 (ii)를 만족한다. [[subspace-topology]]의 (7)의 (v)에 의해 $A$의 부분공간 위상은 밀착위상이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (4)에 의해 $r$은 연속이다.
:::

:::check[$A$가 $X$의 수축이고 $B$가 $A$의 수축이면 $B$는 $X$의 수축인가?]
그렇다. $r : X \to A$와 $s : A \to B$가 수축사상이면 $s \circ r : X \to B$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. [[subspace-topology]]의 (4)에 의해 $B$에 $A$의 부분공간 위상을 주어도 $X$의 부분공간 위상을 주어도 같다. $b \in B$이면 $b \in A$이므로 $r(b) = b$이고 $s(r(b)) = s(b) = b$이다.
:::
