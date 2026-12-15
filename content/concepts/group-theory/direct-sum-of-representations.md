---
title: 표현의 직합
title_en: Direct Sum of Representations
aliases: [표현의 직합, 외부 직합 (표현), 부분표현의 내부 직합, direct sum of representations, external direct sum of representations, internal direct sum of subrepresentations]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 표현의 열 (V₁, ρ₁), …, (V_k, ρ_k) 에서 직합 V₁ ⊕ ⋯ ⊕ V_k 위에 성분마다 ρ_i(g) 를 작용시키면 표현이 되고, 그 차원은 차원의 합이다. 포함과 사영은 얽힘 사상이다. 한 표현이 부분표현들의 내부 직합이면 합을 취하는 사상이 외부 직합으로부터의 표현의 동형사상이다. 성분마다 동형인 두 직합은 동형이다.
requires: [function, injective-surjective-bijective, group, group-homomorphism, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, general-linear-group-of-a-vector-space, modules-vector-spaces-and-abelian-groups, span-and-independence-over-a-field, module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, free-module, finite-preimages-lemma, representation-of-a-group, representation-examples, subrepresentation, intertwining-map]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, Definition 3.1 뒤 문단과 Definition 3.2 (p.17); 2장 Representation of a Group, Example 2.16 (p.14); 7장 Constructing New Representations, 7.2절 Sum of Representations (p.31)"
    checked: original
    note: "출처 3장의 Definition 3.1 뒤 문단(p.17)은 두 표현 (ρ, V), (ρ′, V′) 의 직합 (ρ ⊕ ρ′, V ⊕ V′) 를 (ρ ⊕ ρ′)(g)(v, v′) = (ρ(g)(v), ρ′(g)(v′)) 로 정의하고, 행렬로는 적당한 기저에서 ρ(g) 와 ρ′(g) 를 대각에 놓은 블록 행렬이라고 쓴다. 이 항목의 정의는 이것을 표현 k 개의 열로 넓힌 것이고, 블록 행렬은 진술에 두지 않았다. Definition 3.2(p.17)는 V = W₁ ⊕ … ⊕ W_r 이고 각 W_i 가 G-invariant 인 기약 표현이면 completely reducible 이라 하며 이를 '기약 표현의 직합' 과 같은 말로 쓴다. 출처는 외부 직합과 부분표현의 내부 직합을 같은 기호로 쓴다. (3)이 내부 직합이 외부 직합과 표현으로서 동형임을 보인다. Example 2.16(p.14)은 S_n 의 순열 표현이 ⟨(1, …, 1)⟩ 과 좌표의 합이 0 인 부분공간의 'direct sum' 이라고 쓴다. 이것은 내부 직합의 뜻이다. 7장 7.2절(p.31)은 같은 직합 (ρ ⊕ ρ′, V ⊕ V′) 를 다시 정의하고, V = W ⊕ W′ 가 G-불변 분해이면 ρ 가 두 부분표현의 합이라고 쓰며, 이 정의가 유한 개의 합으로 넓혀진다고 적는다. 정의를 k 개로 넓힌 것과 (3)이 그 두 문장에 해당한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Definition 1.14, Definition 1.15 와 그 뒤 문단 (p.8)"
    checked: original
    note: "출처 Definition 1.14(p.8)는 대수 A 의 두 표현 V₁, V₂ 에서 V₁ ⊕ V₂ 가 a(v₁ ⊕ v₂) = av₁ ⊕ av₂ 로 표현이 된다고 쓴다. 이 항목의 정의는 이것을 군의 표현 k 개로 쓴 것이다. Definition 1.15(p.8)는 영이 아닌 표현이 영이 아닌 두 표현의 직합과 동형이 아니면 indecomposable 이라 한다. 이 항목은 그 이름을 두지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $k$는 $0$ 이상인 정수이다. 표현과 그 차원, 영표현은 [[representation-of-a-group|군의 표현]]의 것이고, $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 얽힘 사상, 표현의 동형사상과 $(V, \rho) \cong (W, \rho')$은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 것이다. $\mathbb{C}$ 위의 벡터공간은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $\mathbb{C}$-가군으로 보고, 직합 $\bigoplus$, 성분 $x_i$, 포함 $\iota_j$, 사영 $\operatorname{pr}_j$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합, 합 준동형 $s$, $W_j$-성분은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 정의역이 $\{1, \dots, k\}$이고 각 $i$에서의 값 $(V_i, \rho_i)$가 $G$의 표현인 함수를 길이 $k$인 **표현의 열**이라 하고 $(V_1, \rho_1), \dots, (V_k, \rho_k)$로 쓴다.

**표현의 직합.** $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 표현의 열이고 $V = \bigoplus_{i=1}^{k} V_i$라 하자. $g \in G$에 대하여, 각 $x \in V$를 모든 $i$에서 $i$번째 성분이 $\rho_i(g)x_i$인 원소로 보내는 함수 $V \to V$([[direct-sum-of-modules|가군의 유한 직합]]의 (6)의 성분마다의 준동형)를 $(\rho_1 \oplus \cdots \oplus \rho_k)(g)$로 쓴다. 아래 (1)에 의해 표현인
$$
\Bigl(\bigoplus_{i=1}^{k} V_i,\ \rho_1 \oplus \cdots \oplus \rho_k\Bigr)
$$
를 이 표현의 열의 **직합**(direct sum)이라 한다. $\rho_1 \oplus \cdots \oplus \rho_k$를 $\bigoplus_{i=1}^{k} \rho_i$로도 쓰고, 두 표현의 직합은 $(V \oplus V', \rho \oplus \rho')$으로 쓴다. 곧 $(\rho \oplus \rho')(g)(v, v') = (\rho(g)v, \rho'(g)v')$이다.

다음이 성립한다. $(V_1, \rho_1), \dots, (V_k, \rho_k)$는 표현의 열이고 $\sigma = \bigoplus_{i=1}^{k} \rho_i$이다.

1. (직합은 표현) 모든 $g \in G$에서 $\sigma(g)$는 $\bigoplus_{i=1}^{k} V_i$의 가역 선형사상이고, $\sigma : G \to GL\bigl(\bigoplus_{i=1}^{k} V_i\bigr)$는 군 준동형이다. $\bigoplus_{i=1}^{k} V_i$는 유한차원이고
   $$
   \dim_{\mathbb{C}} \bigoplus_{i=1}^{k} V_i = \sum_{i=1}^{k} \dim_{\mathbb{C}} V_i
   $$
   이다(오른쪽은 정수의 합). 따라서 직합은 $G$의 표현이다. $k = 0$이면 직합은 영표현이고, $k = 1$이면 $\operatorname{pr}_1$은 직합에서 $(V_1, \rho_1)$로의 표현의 동형사상이다.
2. (포함과 사영) $1 \le j \le k$이면 $\iota_j$는 $(V_j, \rho_j)$에서 직합으로의 얽힘 사상이고 $\operatorname{pr}_j$는 직합에서 $(V_j, \rho_j)$로의 얽힘 사상이다. $\operatorname{Ran} \iota_j$는 직합의 $G$-불변 부분공간이고, $\iota_j$는 $(V_j, \rho_j)$에서 부분표현 $(\operatorname{Ran} \iota_j, \sigma_{\operatorname{Ran} \iota_j})$로의 표현의 동형사상이다. 직합 $\bigoplus_{i=1}^{k} V_i$는 이 $G$-불변 부분공간 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_k$의 내부 직합이다.
3. (내부 직합) $(V, \rho)$가 $G$의 표현이고 $W_1, \dots, W_k$가 $V$의 $G$-불변 부분공간의 열이며 $V$가 $W_1, \dots, W_k$의 내부 직합이라 하자.
   - (i) 합 준동형 $s : \bigoplus_{i=1}^{k} W_i \to V$는 $\bigl(\bigoplus_{i=1}^{k} W_i, \bigoplus_{i=1}^{k} \rho_{W_i}\bigr)$에서 $(V, \rho)$로의 표현의 동형사상이다. 따라서 $(V, \rho)$는 부분표현 $(W_1, \rho_{W_1}), \dots, (W_k, \rho_{W_k})$의 직합과 표현으로서 동형이고, $\dim_{\mathbb{C}} V = \sum_{i=1}^{k} \dim_{\mathbb{C}} W_i$이다.
   - (ii) $1 \le j \le k$이면 $v \in V$를 그 $W_j$-성분으로 보내는 함수 $\operatorname{pr}_j \circ s^{-1} : V \to W_j$는 $(V, \rho)$에서 $(W_j, \rho_{W_j})$로의 얽힘 사상이다.
   - (iii) ($k = 2$) $W$, $W'$이 $V$의 $G$-불변 부분공간이면, $V$가 $W$, $W'$의 내부 직합인 것은 정확히 $W + W' = V$이고 $W \cap W' = \{0_V\}$일 때이고, 이때 $(V, \rho) \cong (W \oplus W', \rho_W \oplus \rho_{W'})$이다.
4. (동형의 직합)
   - (i) $(V'_1, \rho'_1), \dots, (V'_k, \rho'_k)$도 표현의 열이고, 정의역이 $\{1, \dots, k\}$이고 각 $i$에서의 값 $R_i$가 $(V_i, \rho_i)$에서 $(V'_i, \rho'_i)$으로의 얽힘 사상인 함수 $R_1, \dots, R_k$가 주어졌다고 하자. 각 $x$를 모든 $i$에서 $i$번째 성분이 $R_i x_i$인 원소로 보내는 함수 $R : \bigoplus_{i=1}^{k} V_i \to \bigoplus_{i=1}^{k} V'_i$는 두 직합 사이의 얽힘 사상이다. $R$이 표현의 동형사상인 것은 정확히 모든 $R_i$가 표현의 동형사상일 때이다.
   - (ii) $(V, \rho)$와 $(W, \rho')$이 $G$의 표현이고, $V$가 $G$-불변 부분공간 $U_1, \dots, U_k$의 내부 직합이며 $W$가 $G$-불변 부분공간 $Y_1, \dots, Y_k$의 내부 직합이라 하자. 모든 $i \in \{1, \dots, k\}$에서 $(U_i, \rho_{U_i}) \cong (Y_i, \rho'_{Y_i})$이면 $(V, \rho) \cong (W, \rho')$이다. 특히 $V$가 $G$-불변 부분공간 $U$, $U'$의 내부 직합이고 $W$가 $G$-불변 부분공간 $Y$, $Y'$의 내부 직합이며 $(U, \rho_U) \cong (Y, \rho'_Y)$, $(U', \rho_{U'}) \cong (Y', \rho'_{Y'})$이면 $(V, \rho) \cong (W, \rho')$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $k$ be an integer $\ge 0$. Representations, their dimension and the zero representation are those of the entry on representations of a group; $G$-invariant subspaces and subrepresentations $(W, \rho_W)$ are those of the entry on subrepresentations; intertwining maps, isomorphisms of representations and $(V, \rho) \cong (W, \rho')$ are those of the entry on intertwining maps. Vector spaces over $\mathbb{C}$ are viewed as $\mathbb{C}$-modules, and direct sums $\bigoplus$, components $x_i$, inclusions $\iota_j$ and projections $\operatorname{pr}_j$ are those of the entry on finite direct sums of modules; internal direct sums, the sum homomorphism $s$ and $W_j$-components are those of the entry on internal direct sums of submodules. A function with domain $\{1, \dots, k\}$ whose value $(V_i, \rho_i)$ at each $i$ is a representation of $G$ is called a **sequence of representations** of length $k$, written $(V_1, \rho_1), \dots, (V_k, \rho_k)$.

**Direct sum of representations.** Let $(V_1, \rho_1), \dots, (V_k, \rho_k)$ be a sequence of representations and $V = \bigoplus_{i=1}^{k} V_i$. For $g \in G$, write $(\rho_1 \oplus \cdots \oplus \rho_k)(g)$ for the function $V \to V$ sending each $x \in V$ to the element whose $i$-th component is $\rho_i(g)x_i$ for every $i$ (the componentwise homomorphism of (6) of the entry on finite direct sums of modules). The pair
$$
\Bigl(\bigoplus_{i=1}^{k} V_i,\ \rho_1 \oplus \cdots \oplus \rho_k\Bigr),
$$
a representation by (1) below, is called the **direct sum** of this sequence of representations. We also write $\bigoplus_{i=1}^{k} \rho_i$ for $\rho_1 \oplus \cdots \oplus \rho_k$, and write the direct sum of two representations as $(V \oplus V', \rho \oplus \rho')$; that is, $(\rho \oplus \rho')(g)(v, v') = (\rho(g)v, \rho'(g)v')$.

The following hold, where $(V_1, \rho_1), \dots, (V_k, \rho_k)$ is a sequence of representations and $\sigma = \bigoplus_{i=1}^{k} \rho_i$.

1. (The direct sum is a representation) For every $g \in G$, $\sigma(g)$ is an invertible linear map of $\bigoplus_{i=1}^{k} V_i$, and $\sigma : G \to GL\bigl(\bigoplus_{i=1}^{k} V_i\bigr)$ is a group homomorphism. $\bigoplus_{i=1}^{k} V_i$ is finite-dimensional and
   $$
   \dim_{\mathbb{C}} \bigoplus_{i=1}^{k} V_i = \sum_{i=1}^{k} \dim_{\mathbb{C}} V_i
   $$
   (a sum of integers). Hence the direct sum is a representation of $G$. If $k = 0$ the direct sum is the zero representation, and if $k = 1$ then $\operatorname{pr}_1$ is an isomorphism of representations from the direct sum to $(V_1, \rho_1)$.
2. (Inclusions and projections) If $1 \le j \le k$, then $\iota_j$ is an intertwining map from $(V_j, \rho_j)$ to the direct sum and $\operatorname{pr}_j$ is an intertwining map from the direct sum to $(V_j, \rho_j)$. $\operatorname{Ran} \iota_j$ is a $G$-invariant subspace of the direct sum, and $\iota_j$ is an isomorphism of representations from $(V_j, \rho_j)$ to the subrepresentation $(\operatorname{Ran} \iota_j, \sigma_{\operatorname{Ran} \iota_j})$. The direct sum $\bigoplus_{i=1}^{k} V_i$ is the internal direct sum of these $G$-invariant subspaces $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_k$.
3. (Internal direct sums) Let $(V, \rho)$ be a representation of $G$, let $W_1, \dots, W_k$ be a sequence of $G$-invariant subspaces of $V$, and suppose $V$ is the internal direct sum of $W_1, \dots, W_k$.
   - (i) The sum homomorphism $s : \bigoplus_{i=1}^{k} W_i \to V$ is an isomorphism of representations from $\bigl(\bigoplus_{i=1}^{k} W_i, \bigoplus_{i=1}^{k} \rho_{W_i}\bigr)$ to $(V, \rho)$. Hence $(V, \rho)$ is isomorphic as a representation to the direct sum of the subrepresentations $(W_1, \rho_{W_1}), \dots, (W_k, \rho_{W_k})$, and $\dim_{\mathbb{C}} V = \sum_{i=1}^{k} \dim_{\mathbb{C}} W_i$.
   - (ii) If $1 \le j \le k$, the function $\operatorname{pr}_j \circ s^{-1} : V \to W_j$ sending $v \in V$ to its $W_j$-component is an intertwining map from $(V, \rho)$ to $(W_j, \rho_{W_j})$.
   - (iii) ($k = 2$) If $W$, $W'$ are $G$-invariant subspaces of $V$, then $V$ is the internal direct sum of $W$, $W'$ exactly when $W + W' = V$ and $W \cap W' = \{0_V\}$, and in that case $(V, \rho) \cong (W \oplus W', \rho_W \oplus \rho_{W'})$.
4. (Direct sums of isomorphisms)
   - (i) Let $(V'_1, \rho'_1), \dots, (V'_k, \rho'_k)$ also be a sequence of representations, and suppose we are given a function $R_1, \dots, R_k$ with domain $\{1, \dots, k\}$ whose value $R_i$ at each $i$ is an intertwining map from $(V_i, \rho_i)$ to $(V'_i, \rho'_i)$. The function $R : \bigoplus_{i=1}^{k} V_i \to \bigoplus_{i=1}^{k} V'_i$ sending each $x$ to the element whose $i$-th component is $R_i x_i$ for every $i$ is an intertwining map between the two direct sums. $R$ is an isomorphism of representations exactly when every $R_i$ is.
   - (ii) Let $(V, \rho)$ and $(W, \rho')$ be representations of $G$, let $V$ be the internal direct sum of $G$-invariant subspaces $U_1, \dots, U_k$, and let $W$ be the internal direct sum of $G$-invariant subspaces $Y_1, \dots, Y_k$. If $(U_i, \rho_{U_i}) \cong (Y_i, \rho'_{Y_i})$ for all $i \in \{1, \dots, k\}$, then $(V, \rho) \cong (W, \rho')$. In particular, if $V$ is the internal direct sum of $G$-invariant subspaces $U$, $U'$, $W$ is the internal direct sum of $G$-invariant subspaces $Y$, $Y'$, and $(U, \rho_U) \cong (Y, \rho'_Y)$ and $(U', \rho_{U'}) \cong (Y', \rho'_{Y'})$, then $(V, \rho) \cong (W, \rho')$.
:::

## 직관

두 표현을 나란히 놓고 각자 따로 움직이게 한 것이 직합입니다. 직합의 원소는 성분의 묶음이고, 군의 원소 $g$는 첫째 성분에는 $\rho_1(g)$로, 둘째 성분에는 $\rho_2(g)$로 작용하며 성분끼리 섞이지 않습니다. 각 표현의 기저를 이어 붙여 직합의 기저로 쓰면, 행렬은 대각선에 각 표현의 행렬이 놓이고 나머지가 $0$인 모양이 됩니다.

비유하자면 두 오케스트라가 한 무대에서 각자의 악보를 연주하는 것과 같습니다. 두 오케스트라는 같은 박자($g$)에 맞추지만 각자 자기 악보대로 연주하고 서로의 소리를 바꾸지 않습니다. 비유가 맞는 곳은 성분 사이에 섞임이 없다는 점이고, 맞지 않는 곳은 하나의 표현이 여러 방식으로 부분표현들로 나뉠 수 있다는 점입니다. 무대 위의 두 오케스트라는 처음부터 구별되지만, 표현을 내부 직합으로 쪼개는 방법은 하나가 아닐 수 있습니다.

표현론의 큰 목표는 모든 표현을 더 쪼갤 수 없는 조각들의 직합으로 나타내는 것입니다. 이 항목은 그 말의 뜻을 정합니다. 한 공간을 부분표현들의 내부 직합으로 쪼갠 것((3))과 조각들을 밖에서 모은 외부 직합은 표현으로서 동형이므로, 둘을 오가며 써도 됩니다. 또 조각마다 동형이면 전체도 동형입니다((4)).

## 성질의 증명

:::proof
**1의 증명.** [[module-homomorphism|가군 준동형]]의 (6)에 의해 $\mathbb{C}$-준동형과 선형사상은 같은 것이다. 각 $g$에서 $\rho_i(g)$는 선형이므로 [[direct-sum-of-modules|가군의 유한 직합]]의 (6)에 의해 $\sigma(g)$는 선형이다. $g, h \in G$이고 $x \in \bigoplus_{i=1}^{k} V_i$이면 [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\sigma(gh)x$의 $i$번째 성분은 $\rho_i(gh)x_i = \rho_i(g)(\rho_i(h)x_i)$이고, 이것은 $\sigma(g)(\sigma(h)x)$의 $i$번째 성분이다. 직합의 (1)에 의해 성분이 모두 같은 두 원소는 같으므로 $\sigma(gh) = \sigma(g) \circ \sigma(h)$이다. 같은 방법으로 $\rho_i(e) = i_{V_i}$에서 $\sigma(e)$는 항등함수이다. 그래서 $\sigma(g) \circ \sigma(g^{-1}) = \sigma(e) = \sigma(g^{-1}) \circ \sigma(g)$는 항등함수이고, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $\sigma(g)$는 $GL$의 원소이며, 그 곱이 합성이므로 $\sigma$는 준동형이다.

차원: $d_i = \dim_{\mathbb{C}} V_i$라 하자. [[free-module|자유 가군]]의 (6)에 의해 유한차원인 $V_i$는 자유 가군이고 그 기저의 길이는 모두 $d_i$이므로, $V_i$에는 길이 $d_i$인 기저가 있다. 자유 가군의 (4)를 정수의 열 $d_1, \dots, d_k$에 쓰면 직합에 길이 $d_1 + \cdots + d_k$인 기저가 있고, 다시 (6)에 의해 직합은 유한차원이며 그 차원은 $d_1 + \cdots + d_k$이다.

$k = 0$이면 직합의 (2)에 의해 직합은 영가군이므로 군의 표현의 (5)에 의해 영표현이다. $k = 1$이면 직합의 (2)에 의해 $\operatorname{pr}_1$은 동형사상이고, $\operatorname{pr}_1(\sigma(g)x) = \rho_1(g)x_1 = \rho_1(g)(\operatorname{pr}_1 x)$이므로 얽힘 사상이다.

**2의 증명.** 직합의 (4)와 가군 준동형의 (6)에 의해 $\iota_j$, $\operatorname{pr}_j$는 선형이다. $x$에서 $\operatorname{pr}_j(\sigma(g)x) = \rho_j(g)x_j = \rho_j(g)(\operatorname{pr}_j x)$이다. $y \in V_j$이면 $\sigma(g)(\iota_j(y))$의 $j$번째 성분은 $\rho_j(g)y$이고, $i \ne j$인 성분은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\rho_i(g)0 = 0$이므로, $\sigma(g)(\iota_j(y)) = \iota_j(\rho_j(g)y)$이다. 직합의 (4)에 의해 $\iota_j$는 단사이므로, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (i)을 $Y = V_j$에 쓰면 $\operatorname{Ran} \iota_j$는 $G$-불변이고 $\iota_j$는 $(V_j, \rho_j)$에서 $(\operatorname{Ran} \iota_j, \sigma_{\operatorname{Ran} \iota_j})$로의 표현의 동형사상이다. 마지막 문장은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (6)이다.

**3의 증명.** (i) [[subrepresentation|부분표현]]의 (1)에 의해 $(W_i, \rho_{W_i})$는 표현이므로 직합 $\bigl(\bigoplus W_i, \bigoplus \rho_{W_i}\bigr)$은 (1)에 의해 표현이다. 내부 직합의 (1), (2)의 (iii)에 의해 $s$는 동형사상인 $\mathbb{C}$-준동형, 곧 전단사인 선형사상이다. $y \in \bigoplus W_i$이면 선형사상과 핵의 (1)에 의해
$$
\begin{aligned}
&s\Bigl(\bigl(\textstyle\bigoplus \rho_{W_i}\bigr)(g)\,y\Bigr) \\
&\quad = \sum_{i=1}^{k} \rho(g)y_i \\
&\quad = \rho(g)\sum_{i=1}^{k} y_i = \rho(g)(s(y))
\end{aligned}
$$
이므로 $s$는 얽힘 사상이고, 표현의 동형사상이다. 얽힘 사상과 표현의 동형의 (3)의 (iii)과 (1)에 의해 $\dim_{\mathbb{C}} V = \sum_{i=1}^{k} \dim_{\mathbb{C}} W_i$이다.

(ii) 얽힘 사상과 표현의 동형의 (3)의 (i)에 의해 $s^{-1}$은 표현의 동형사상이고, (2)에 의해 $\operatorname{pr}_j$는 얽힘 사상이므로, 그 (1)에 의해 합성 $\operatorname{pr}_j \circ s^{-1}$은 얽힘 사상이다. 내부 직합의 (2)에 의해 이것은 $v$를 그 $W_j$-성분으로 보낸다.

(iii) 첫 문장은 내부 직합의 (3)이고, 둘째 문장은 (i)을 $k = 2$, $W_1 = W$, $W_2 = W'$에 쓰고 얽힘 사상과 표현의 동형의 (3)의 (ii)로 방향을 바꾼 것이다.

**4의 증명.** (i) 직합의 (6)과 가군 준동형의 (6)에 의해 $R$은 선형이다. $x$와 $g$에서 $R(\sigma(g)x)$의 $i$번째 성분은 $R_i(\rho_i(g)x_i) = \rho'_i(g)(R_i x_i)$이고, 이것은 $\bigl(\bigoplus \rho'_i\bigr)(g)(Rx)$의 $i$번째 성분이므로 $R$은 얽힘 사상이다. 직합의 (6)에 의해 $R$이 동형사상인 것은 정확히 모든 $R_i$가 동형사상일 때이고, 동형사상은 전단사인 선형사상이므로 $R$이 표현의 동형사상인 것은 정확히 모든 $R_i$가 표현의 동형사상일 때이다.

(ii) $A$를 $V$에서 $W$로의 함수 전체의 집합이라 하고, $i \in \{1, \dots, k\}$와 $T \in A$에 대한 열린 문장 $P(i, T)$를 "모든 $u \in U_i$에서 $Tu \in Y_i$이고, $u \in U_i$에서의 값이 $Tu$인 함수 $U_i \to Y_i$는 $(U_i, \rho_{U_i})$에서 $(Y_i, \rho'_{Y_i})$으로의 표현의 동형사상이다"로 둔다. 각 $i$에서 가정에 의해 표현의 동형사상 $Q : U_i \to Y_i$가 있고, $u \in U_i$에서 $Qu$, 그 밖의 $v$에서 $0_W$를 값으로 하는 함수 $T$는 $P(i, T)$를 만족한다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $i$에서 $P(i, T_i)$인 열 $T_1, \dots, T_k$가 있다. $R_i$를 $T_i$가 정하는 함수 $U_i \to Y_i$로 두면, (i)에 의해 성분마다의 함수 $R : \bigoplus U_i \to \bigoplus Y_i$는 $\bigl(\bigoplus U_i, \bigoplus \rho_{U_i}\bigr)$에서 $\bigl(\bigoplus Y_i, \bigoplus \rho'_{Y_i}\bigr)$으로의 표현의 동형사상이다. $s_U$, $s_Y$를 두 열의 합 준동형이라 하면 (3)의 (i)에 의해 둘 다 표현의 동형사상이므로, 얽힘 사상과 표현의 동형의 (3)의 (i)에 의해 $s_Y \circ R \circ s_U^{-1}$은 $(V, \rho)$에서 $(W, \rho')$으로의 표현의 동형사상이다. 마지막 문장은 $k = 2$인 경우이다. $\blacksquare$
:::

## 예시와 반례

:::example[자명한 표현과 부호 표현의 직합]
$X = \{1, 2\}$이고 $G = S_X$라 합시다. $\mathbb{C}^1$ 위의 자명한 표현 $(\mathbb{C}^1, \varepsilon)$과 부호 표현 $(\mathbb{C}^1, \rho)$([[representation-examples|표현의 예]]의 (1), (3))의 직합 $(\mathbb{C}^1 \oplus \mathbb{C}^1, \varepsilon \oplus \rho)$을 생각합니다. $\mathbb{C}^1$의 원소를 그 하나뿐인 성분으로 적으면, 직합의 원소는 $(a, b)$ 꼴이고 호환 $\tau$는 $(a, b)$를 $(a, -b)$로 보냅니다. (1)에 의해 이 표현의 차원은 $1 + 1 = 2$입니다.

한편 $\mathbb{C}^2$ 위의 표현 $\rho'(\tau)(x_1, x_2) = (x_2, x_1)$에서 $Y = \operatorname{span}_{\mathbb{C}}((1, 1))$과 $Y' = \operatorname{span}_{\mathbb{C}}((1, -1))$은 $G$-불변이고, $Y + Y' = \mathbb{C}^2$, $Y \cap Y' = \{0\}$입니다. $\tau$는 $Y$에서 항등이고 $Y'$에서 $-1$배이므로 $(Y, \rho'_Y)$는 자명한 표현과, $(Y', \rho'_{Y'})$은 부호 표현과 동형입니다([[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)). (2)에 의해 직합은 $\operatorname{Ran} \iota_1$, $\operatorname{Ran} \iota_2$의 내부 직합이고 두 부분표현은 각각 자명한 표현, 부호 표현과 동형이므로, 이 두 내부 직합에 (4)의 (ii)를 쓰면 $(\mathbb{C}^1 \oplus \mathbb{C}^1, \varepsilon \oplus \rho) \cong (\mathbb{C}^2, \rho')$입니다. 실제로 $(a, b)$를 $(a + b, a - b)$로 보내는 사상이 표현의 동형사상입니다.
:::

:::example[영표현을 더해도 바뀌지 않는다]
$(V, \rho)$가 표현이고 $(\{0\}, \zeta)$가 영표현이면, $V \oplus \{0\}$의 원소는 $(v, 0)$ 꼴이고 $\operatorname{pr}_1$은 전단사이며 (2)에 의해 얽힘 사상입니다. 그래서 $(V \oplus \{0\}, \rho \oplus \zeta) \cong (V, \rho)$입니다. 차원도 (1)에 의해 $\dim_{\mathbb{C}} V + 0$입니다.
:::

:::counterexample[불변이 아닌 여공간으로는 내부 직합의 동형을 얻지 못한다]
위 첫 예시의 $(\mathbb{C}^2, \rho')$에서 $Y = \operatorname{span}_{\mathbb{C}}((1, 1))$과 $Z = \operatorname{span}_{\mathbb{C}}((1, 0))$은 $Y + Z = \mathbb{C}^2$, $Y \cap Z = \{0\}$이므로 벡터공간으로서는 $\mathbb{C}^2$가 $Y$, $Z$의 내부 직합입니다. 그러나 $\rho'(\tau)(1, 0) = (0, 1) \notin Z$이므로 $Z$는 $G$-불변이 아니고, $\rho'_Z$가 정의되지 않습니다. (3)은 모든 $W_i$가 $G$-불변일 때만 쓸 수 있습니다.
:::

## 확인 질문

:::check[$(V, \rho) \cong (V', \rho')$이면 $(V \oplus U, \rho \oplus \rho'') \cong (V' \oplus U, \rho' \oplus \rho'')$인가?]
그렇습니다. $R : V \to V'$이 표현의 동형사상이면, (4)의 (i)을 $R_1 = R$, $R_2 = i_U$에 쓴 성분마다의 함수가 표현의 동형사상입니다. $i_U$는 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (i)에 의해 표현의 동형사상입니다.
:::

:::check[$V$가 $G$-불변 부분공간 $W_1, W_2, W_3$의 내부 직합이면 $\dim_{\mathbb{C}} V$는 무엇인가?]
(3)의 (i)에 의해 $\dim_{\mathbb{C}} W_1 + \dim_{\mathbb{C}} W_2 + \dim_{\mathbb{C}} W_3$입니다. 차원이 같은 것은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iii)과 (1)의 차원 공식에서 나옵니다.
:::
