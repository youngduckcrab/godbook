---
title: 닫힌 행렬군
title_en: Closed Matrix Groups
aliases: [행렬 리 군, 닫힌 부분군, matrix Lie group, closed linear group]
kind: definition
field: lie-groups
msc: ["22E15", "20G20"]
level: undergrad
summary: 가역행렬의 군 GLₙ(F)의 부분군 가운데 GLₙ(F) 안에서 닫힌집합인 것을 닫힌 행렬군이라 한다. 부분군의 원소로 얼마든지 가까이 갈 수 있는 가역행렬이 모두 그 부분군에 든다는 것과 같은 말이다. 교집합과 켤레는 다시 닫힌 행렬군이고, 복소 행렬의 닫힌 행렬군은 크기가 두 배인 실행렬의 닫힌 행렬군으로 옮겨진다.
requires: [matrix-space-metric, invertible-matrix-over-a-domain, subspace-topology, subgroup, matrix-over-a-ring, realification-of-complex-matrices, group-isomorphism, homeomorphism, product-topology, metric-subspace-topology, closed-set, open-set-in-metric-space, subgroup-criteria, maps-into-a-product, subspace-and-continuity, matrix-product-over-a-ring, modulus-of-complex-number, determinant-over-a-commutative-ring, determinant-over-a-field]
sources:
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Definition 1.1, p.3"
    checked: original
    note: "출처는 GL_d(ℝ) 의 닫힌 부분군을 (matrix) Lie group 이라 부른다. F = ℝ 일 때 이 항목의 정의와 같다."
  - ref: hall-groups-and-representations
    loc: "2장 1절 Definition of a Matrix Lie Group, Definition 2.1, Definition 2.2 와 그 뒤의 설명, p.9; 2장 2.1 The general linear groups, p.10; 2장 2.9 The groups R*, C*, S¹, R, and Rⁿ, p.13–14; 2장 3.2 Examples of non-compact groups, p.16; 1장 5절 연습문제 1, 5, p.6, 연습문제 9, p.7"
    checked: original
    note: "출처는 GL(n; ℂ) 의 부분군 H 가운데, H 의 행렬열이 수렴하면 그 극한이 H 에 들거나 가역이 아닌 것을 matrix Lie group 이라 하고, 이것이 GL(n; ℂ) 의 닫힌 부분군이라는 것과 같으며 모든 행렬의 공간에서 닫혀 있다는 것과는 다르다고 설명한다. 이 항목은 수열 대신 (1)의 (다)의 꼴을 쓴다. 출처는 실행렬의 군도 GL(n; ℂ) 의 부분군으로 보며, 이 항목에서 그 관계는 (6)이다. p.10 은 GL(n; ℂ) 와 GL(n; ℝ) 가 이 정의를 만족함을 보인다. 예시의 양수인 1 × 1 행렬의 군은 출처 p.14 에서 실수의 덧셈군과 동형인 군으로 나오고, 1장 연습문제 5 는 양의 실수 전체가 ℝ* 의 부분군이고 ℝ 과 동형임을 보이라고 한다. 가역행렬의 군이 행렬 전체의 공간에서 닫혀 있지 않다는 것은 출처 p.16 이 가역행렬의 극한이 가역이 아닐 수 있다는 말로 적는다. 1장 연습문제 1 과 9 는 모두 군의 중심이 부분군임을 보이라고 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. $M_{n \times n}(F)$에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 주고, $n \times n$ 가역행렬의 군 $GL_n(F)$([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]])와 그 부분집합에는 $M_{n \times n}(F)$의 [[subspace-topology|부분공간 위상]]을 준다. 부분군은 [[subgroup|부분군]]의 뜻이다. 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]], 복소 행렬을 실행렬로 옮기는 함수 $\mathsf{R}_n$은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 것이다.

$GL_n(F)$의 부분군 $G$가 $GL_n(F)$에서 닫힌집합일 때 $G$를 $F$ 위의 $n \times n$ **닫힌 행렬군**(closed matrix group)이라 한다. $M_{n \times n}(F)$에서 닫혀 있을 것은 요구하지 않는다.

다음이 성립한다.

1. (판정) $G$가 $GL_n(F)$의 부분군이면 다음 셋은 서로 같은 말이다.
   - (가) $G$는 닫힌 행렬군이다.
   - (나) $G = GL_n(F) \cap T$인 $M_{n \times n}(F)$의 닫힌집합 $T$가 있다.
   - (다) $A \in GL_n(F)$이고, 모든 실수 $\varepsilon > 0$에 대하여 $\lVert B - A \rVert_F < \varepsilon$인 $B \in G$가 있으면, $A \in G$이다.

   특히 $M_{n \times n}(F)$에서 닫힌집합인 $GL_n(F)$의 부분군은 닫힌 행렬군이다.
2. (기본 예) $GL_n(F)$와 $\{I_n\}$은 닫힌 행렬군이다. $GL_n(F)$의 부분군이 유한집합이면 닫힌 행렬군이다.
3. (교집합, 부분군, 켤레)
   - (i) $\mathcal{C}$가 $F$ 위의 $n \times n$ 닫힌 행렬군들의 집합이고 공집합이 아니면 $\bigcap \mathcal{C}$는 닫힌 행렬군이다.
   - (ii) $G$가 닫힌 행렬군이고 $H$가 군 $G$의 부분군이면, $H$가 닫힌 행렬군인 것은 정확히 $H$가 $G$에서 닫힌집합일 때이다.
   - (iii) $G$가 닫힌 행렬군이고 $Q \in GL_n(F)$이면 $QGQ^{-1} = \{QAQ^{-1} : A \in G\}$는 닫힌 행렬군이다.
4. (복소에서 실수로) $G$가 $GL_n(\mathbb{C})$의 부분군이면 $\mathsf{R}_n(G) = \{\mathsf{R}_n(A) : A \in G\}$는 $GL_{2n}(\mathbb{R})$의 부분군이고, $A$에서의 값이 $\mathsf{R}_n(A)$인 함수 $G \to \mathsf{R}_n(G)$는 [[group-isomorphism|군의 동형사상]]이면서 [[homeomorphism|위상동형사상]]이다. $G$가 $\mathbb{C}$ 위의 닫힌 행렬군인 것은 정확히 $\mathsf{R}_n(G)$가 $\mathbb{R}$ 위의 닫힌 행렬군일 때이다.
5. (연산의 연속) $G$가 $GL_n(F)$의 부분군이라 하자.
   - (i) $G \times G$에 [[product-topology|곱위상]]을 주면 $(A, B)$에서의 값이 $AB$인 함수 $G \times G \to G$는 연속이다. $A$에서의 값이 $A^{-1}$인 함수 $G \to G$는 위상동형사상이다.
   - (ii) $P \in G$이면 $A$에서의 값이 $PA$, $AP$, $PAP^{-1}$인 세 함수 $G \to G$는 위상동형사상이다.
6. (실수에서 복소로) $G$가 $GL_n(\mathbb{R})$의 부분군이면 $\iota(G) = \{\iota(A) : A \in G\}$는 $GL_n(\mathbb{C})$의 부분군이고, $A$에서의 값이 $\iota(A)$인 함수 $G \to \iota(G)$는 군의 동형사상이면서 위상동형사상이다. $G$가 $\mathbb{R}$ 위의 닫힌 행렬군인 것은 정확히 $\iota(G)$가 $\mathbb{C}$ 위의 닫힌 행렬군일 때이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. $M_{n \times n}(F)$ carries the metric of spaces of matrices, and the group $GL_n(F)$ of invertible $n \times n$ matrices and its subsets carry the subspace topology of $M_{n \times n}(F)$. Subgroups are in the sense of the corresponding entry. The transferred matrix $\iota(A)$ is that of matrices over a ring, and the function $\mathsf{R}_n$ is that of the entry on writing complex matrices as real matrices.

A subgroup $G$ of $GL_n(F)$ that is closed in $GL_n(F)$ is called an $n \times n$ **closed matrix group** over $F$. It is not required to be closed in $M_{n \times n}(F)$.

The following hold.

1. (Criterion) For a subgroup $G$ of $GL_n(F)$ the following three statements are equivalent.
   - (a) $G$ is a closed matrix group.
   - (b) There is a closed set $T$ in $M_{n \times n}(F)$ with $G = GL_n(F) \cap T$.
   - (c) If $A \in GL_n(F)$ and for every real $\varepsilon > 0$ there is a $B \in G$ with $\lVert B - A \rVert_F < \varepsilon$, then $A \in G$.

   In particular a subgroup of $GL_n(F)$ that is closed in $M_{n \times n}(F)$ is a closed matrix group.
2. (Basic examples) $GL_n(F)$ and $\{I_n\}$ are closed matrix groups. A subgroup of $GL_n(F)$ that is a finite set is a closed matrix group.
3. (Intersections, subgroups, conjugates)
   - (i) If $\mathcal{C}$ is a nonempty set of $n \times n$ closed matrix groups over $F$, then $\bigcap \mathcal{C}$ is a closed matrix group.
   - (ii) If $G$ is a closed matrix group and $H$ is a subgroup of the group $G$, then $H$ is a closed matrix group exactly when $H$ is closed in $G$.
   - (iii) If $G$ is a closed matrix group and $Q \in GL_n(F)$, then $QGQ^{-1} = \{QAQ^{-1} : A \in G\}$ is a closed matrix group.
4. (From complex to real) If $G$ is a subgroup of $GL_n(\mathbb{C})$, then $\mathsf{R}_n(G) = \{\mathsf{R}_n(A) : A \in G\}$ is a subgroup of $GL_{2n}(\mathbb{R})$, and the function $G \to \mathsf{R}_n(G)$ whose value at $A$ is $\mathsf{R}_n(A)$ is both an isomorphism of groups and a homeomorphism. $G$ is a closed matrix group over $\mathbb{C}$ exactly when $\mathsf{R}_n(G)$ is a closed matrix group over $\mathbb{R}$.
5. (Continuity of the operations) Let $G$ be a subgroup of $GL_n(F)$.
   - (i) If $G \times G$ carries the product topology, the function $G \times G \to G$ whose value at $(A, B)$ is $AB$ is continuous. The function $G \to G$ whose value at $A$ is $A^{-1}$ is a homeomorphism.
   - (ii) If $P \in G$, the three functions $G \to G$ whose values at $A$ are $PA$, $AP$ and $PAP^{-1}$ are homeomorphisms.
6. (From real to complex) If $G$ is a subgroup of $GL_n(\mathbb{R})$, then $\iota(G) = \{\iota(A) : A \in G\}$ is a subgroup of $GL_n(\mathbb{C})$, and the function $G \to \iota(G)$ whose value at $A$ is $\iota(A)$ is both an isomorphism of groups and a homeomorphism. $G$ is a closed matrix group over $\mathbb{R}$ exactly when $\iota(G)$ is a closed matrix group over $\mathbb{C}$.
:::

## 직관

닫힌 행렬군은 "안에서 출발해 아무리 가까이 다가가도 밖으로 새지 않는" 행렬의 군입니다. 문틈으로 바람이 새지 않는 방과 같습니다. 부분군의 원소를 따라 가역행렬 $A$에 얼마든지 가까이 갈 수 있다면 $A$도 그 부분군의 원소여야 합니다. 이것이 (1)의 (다)이고, 이 강의에서 닫혀 있다는 것을 쓸 때는 대개 이 꼴로 씁니다.

다가가는 대상을 가역행렬로 한정한 데 주의합니다. 가역이 아닌 행렬로 새는 것은 문제 삼지 않습니다. $GL_n(F)$ 자신도 그렇습니다. 군 안에서만 일이 벌어지므로 군 밖의 행렬에 가까워지는 것은 따지지 않는 것입니다.

왜 닫혀 있기를 바랄까요? 부분군이라는 조건은 대수의 조건이고, 닫혀 있다는 조건은 거리의 조건입니다. 군의 원소에 한없이 가까이 간 결과가 다시 군에 들어야, 극한을 취하는 해석학의 방법을 군에 쓸 수 있습니다.

## 성질의 증명

:::proof
"노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]], "$\mathsf{R}$의 ($n$)"은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 번호이다. $M = M_{n \times n}(F)$로 쓴다. $GL_n(F)$의 부분공간 위상은 [[metric-subspace-topology|거리 부분공간의 위상]]의 (1)에 의해 $M$의 거리를 제한한 거리의 거리위상이고, 거리공간의 닫힌집합과 거리위상의 닫힌집합은 같다([[closed-set]]의 (6)).

**(1)의 증명.** (가)와 (나)가 같다는 것은 [[subspace-topology]]의 (2)이다. [[open-set-in-metric-space]]의 (3)에 의해 $G$가 $GL_n(F)$에서 닫힌집합인 것은 정확히, $A \in GL_n(F)$이고 $A \notin G$이면 $\lVert B - A \rVert_F < \varepsilon$인 $B \in G$가 하나도 없는 실수 $\varepsilon > 0$이 있을 때이다. 이것의 대우가 (다)이다. $G$가 $M$에서 닫혀 있으면 (나)에서 $T = G$로 둔다.

**(2)의 증명.** $GL_n(F)$는 자기 자신에서 닫힌집합이다. 거리공간의 한 점 집합은 닫힌집합이고([[open-set-in-metric-space]]의 (5)), 유한 개의 닫힌집합의 합집합은 닫힌집합이므로([[closed-set]]의 (4)) $M$의 유한 부분집합은 닫힌집합이다. (1)의 마지막 문장을 쓴다.

**(3)의 증명.** (i) $I_n$은 $\mathcal{C}$의 모든 원소에 들고, $A$, $B$가 $\mathcal{C}$의 모든 원소에 들면 $AB^{-1}$도 그러므로, [[subgroup-criteria|부분군 판정법]]의 (2)에 의해 $\bigcap \mathcal{C}$는 부분군이다. 닫힌집합들의 교집합은 닫힌집합이다([[closed-set]]의 (2)).

(ii) [[subgroup|부분군]]의 (6)에 의해 $H$는 $GL_n(F)$의 부분군이다. $G$가 $GL_n(F)$에서 닫혀 있으므로 [[subspace-topology]]의 (3)의 (iii)과 (4)에 의해, $H$가 $G$에서 닫혀 있는 것은 정확히 $GL_n(F)$에서 닫혀 있을 때이다.

(iii) (5)의 (ii)를 $GL_n(F)$와 $Q$에 쓰면(그 증명은 (3)을 쓰지 않는다) $c(A) = QAQ^{-1}$인 함수 $c : GL_n(F) \to GL_n(F)$는 위상동형사상이므로 닫힌집합 $G$를 닫힌집합 $QGQ^{-1}$로 보낸다([[homeomorphism|위상동형사상]]의 (2)의 (i)). $(QAQ^{-1})(QBQ^{-1})^{-1} = Q(AB^{-1})Q^{-1}$이므로 $QGQ^{-1}$은 부분군이다.

**(5)의 증명.** (i) $G \times G$의 두 사영은 연속이고([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)) 포함함수와 합성하여 $M$으로 가는 연속함수로 볼 수 있으므로, 노름의 (4)의 (i)에 의해 $(A, B)$에서의 값이 $AB$인 함수 $G \times G \to M$은 연속이다. 값이 $G$에 들므로 공역을 $G$로 줄여도 연속이다([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)). 역행렬을 취하는 함수 $GL_n(F) \to GL_n(F)$는 노름의 (4)의 (iv)에 의해 연속이므로 $G$로 제한하고 공역을 $G$로 줄인 것도 연속이고, 두 번 합성하면 항등함수이므로 위상동형사상이다([[homeomorphism|위상동형사상]]의 (5)).

(ii) $A$에서의 값이 $PA$인 함수와 $AP$인 함수는, 값이 $P$인 상수함수와 포함함수 $G \to M$에 노름의 (4)의 (i)을 쓰고 공역을 $G$로 줄이면 연속이다. $P^{-1} \in G$를 곱하는 함수가 각각의 역함수이고 같은 까닭으로 연속이므로 두 함수는 위상동형사상이다. $PAP^{-1}$은 왼쪽에 $P$를 곱하는 함수와 오른쪽에 $P^{-1}$을 곱하는 함수의 합성이다.

**(4)의 증명.** $\mathsf{R}$의 (4)에 의해 $A \in G$이면 $\mathsf{R}_n(A) \in GL_{2n}(\mathbb{R})$이고, $\mathsf{R}$의 (1)에 의해 $\mathsf{R}_n(AB) = \mathsf{R}_n(A)\mathsf{R}_n(B)$이며 $\mathsf{R}_n$은 단사이므로, $\mathsf{R}_n$을 $G$로 제한한 것은 단사인 준동형이고 $\mathsf{R}_n(G)$로의 동형사상이다([[group-isomorphism|군의 동형]]의 (4)). $\mathsf{R}$의 (3)과 [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)에 의해 이것은 위상동형사상이다.

$G$가 닫힌 행렬군이라 하고, $X \in GL_{2n}(\mathbb{R})$에 대하여 모든 $\varepsilon > 0$에 $\lVert \mathsf{R}_n(B) - X \rVert_F < \varepsilon$인 $B \in G$가 있다고 하자. $\mathsf{R}_n$의 상은 $M_{2n \times 2n}(\mathbb{R})$에서 닫혀 있으므로($\mathsf{R}$의 (3)) [[open-set-in-metric-space]]의 (3)에 의해 $X = \mathsf{R}_n(A)$인 $A \in M_{n \times n}(\mathbb{C})$가 있고, $\mathsf{R}$의 (4)에 의해 $A$는 가역이다. $\sqrt{2}\,\lVert B - A \rVert_F = \lVert \mathsf{R}_n(B) - X \rVert_F$이므로 $A$는 (1)의 (다)의 가정을 만족하고 $A \in G$, 곧 $X \in \mathsf{R}_n(G)$이다. (1)에 의해 $\mathsf{R}_n(G)$는 닫힌 행렬군이다.

거꾸로 $\mathsf{R}_n(G)$가 닫힌 행렬군이라 하고, $A \in GL_n(\mathbb{C})$에 대하여 모든 $\varepsilon > 0$에 $\lVert B - A \rVert_F < \varepsilon$인 $B \in G$가 있다고 하자. $\varepsilon / \sqrt{2}$에 이것을 쓰면 $\lVert \mathsf{R}_n(B) - \mathsf{R}_n(A) \rVert_F < \varepsilon$인 $B \in G$가 있으므로 $\mathsf{R}_n(A) \in \mathsf{R}_n(G)$이고, $\mathsf{R}_n$이 단사이므로 $A \in G$이다.

**(6)의 증명.** $\iota$는 곱을 보존하고([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)) 단사이며([[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (iv)) 가역행렬을 가역행렬로 보내므로([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (3)), $G$로 제한한 것은 $\iota(G)$로의 동형사상이고 $\iota(G)$는 부분군이다. $\iota(A) - \iota(B) = \iota(A - B)$이고 노름의 (1)의 (iii)에 의해 $\iota$는 거리를 보존하므로 이것과 그 역함수는 연속이다.

$G$가 닫힌 행렬군이라 하고, $A \in GL_n(\mathbb{C})$에 대하여 모든 $\varepsilon > 0$에 $\lVert \iota(B) - A \rVert_F < \varepsilon$인 $B \in G$가 있다고 하자. $\iota(B) - A$의 허수부는 $-\operatorname{Im} A$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)과 노름의 (3)의 (i)에 의해 $\operatorname{Im} A$의 모든 성분의 절댓값은 모든 양수 $\varepsilon$보다 작다. 따라서 $\operatorname{Im} A = O$이고 $A = \iota(A_0)$인 실행렬 $A_0$이 있다. $\iota(\det A_0) = \det A \ne 0$이므로([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4), [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)) $A_0 \in GL_n(\mathbb{R})$이고, $\lVert B - A_0 \rVert_F = \lVert \iota(B) - A \rVert_F$이므로 (1)에 의해 $A_0 \in G$이다. 따라서 $A \in \iota(G)$이다.

거꾸로 $\iota(G)$가 닫힌 행렬군이고 $A_0 \in GL_n(\mathbb{R})$에 $G$의 원소로 얼마든지 가까이 갈 수 있으면, $\iota(A_0)$에 $\iota(G)$의 원소로 얼마든지 가까이 갈 수 있으므로 $\iota(A_0) \in \iota(G)$이고 $A_0 \in G$이다. $\blacksquare$
:::

## 예시와 반례

:::example[양수인 1 × 1 행렬의 군]
$G = \{(a) : a \in \mathbb{R},\ a > 0\}$은 $GL_1(\mathbb{R})$의 부분군입니다. $(b) \in GL_1(\mathbb{R})$이고 $b < 0$이면 모든 $a > 0$에서 $|a - b| > |b|$이므로 $G$의 원소로 $(b)$에 $|b|$보다 가까이 갈 수 없습니다. 따라서 (1)의 (다)가 성립하고 $G$는 닫힌 행렬군입니다. 그러나 $a > 0$을 작게 잡으면 $(a)$는 $(0)$에 얼마든지 가까워지므로 $G$는 $M_{1 \times 1}(\mathbb{R})$에서는 닫혀 있지 않습니다. $(0)$은 가역이 아니어서 (다)에서 따지지 않습니다.
:::

:::counterexample[행렬 전체의 공간에서 닫혀 있지 않은 닫힌 행렬군]
$GL_n(F)$는 (2)에 의해 닫힌 행렬군이지만 $M_{n \times n}(F)$에서 닫힌집합이 아닙니다. 자연수 $m$마다 $\frac{1}{m}I_n \in GL_n(F)$이고 $\bigl\lVert \frac{1}{m}I_n - O \bigr\rVert_F = \frac{\sqrt{n}}{m}$은 얼마든지 작아지는데 $O \notin GL_n(F)$이기 때문입니다.
:::

:::counterexample[닫힌집합이지만 부분군이 아닌 것]
$\{I_n, 2I_n\}$은 $GL_n(F)$에서 닫힌집합이지만 $(2I_n)(2I_n) = 4I_n$을 품지 않으므로 부분군이 아니고, 닫힌 행렬군도 아닙니다. 닫혀 있다는 조건과 부분군이라는 조건은 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$GL_n(F)$의 부분군 $G$가 $GL_n(F)$에서 열린집합이면 $G$는 닫힌 행렬군인가?]
그렇습니다. $P \in GL_n(F)$이고 $P \notin G$이면, $P$를 왼쪽에 곱하는 함수가 위상동형사상이므로((5)의 (ii)) $PG$는 열린집합이고 $P \in PG$입니다. $PG$와 $G$는 서로 다른 잉여류라 만나지 않습니다. 따라서 $G$의 여집합은 그 점마다 그 점을 품고 여집합에 포함되는 열린집합이 있으므로 열린집합이고, $G$는 닫힌집합입니다.
:::

:::check[$G$가 닫힌 행렬군이고 $S \subseteq G$이면, $S$의 모든 원소와 교환하는 $G$의 원소 전체 $H$는 닫힌 행렬군인가?]
그렇습니다. $S = \emptyset$이면 $H = G$입니다. $B \in S$이면 $\{X \in M_{n \times n}(F) : XB = BX\}$는 $\mathbb{R}$ 위의 부분공간이므로 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (6)에 의해 닫혀 있고, $H$는 $G$와 이런 집합들의 교집합이므로 $GL_n(F)$에서 닫혀 있습니다. $X$와 $Y$가 $B$와 교환하면 $XY$와 $X^{-1}$도 그러하므로 $H$는 부분군입니다. $S = G$로 두면 $G$의 중심도 닫힌 행렬군입니다.
:::
