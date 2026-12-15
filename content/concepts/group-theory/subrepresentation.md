---
title: 부분표현
title_en: Subrepresentation
aliases: [G-불변 부분공간, 불변 부분공간 (표현), 불변 벡터, 고정 벡터, 한 벡터가 생성하는 부분표현, subrepresentation, G-invariant subspace, G-stable subspace, invariant vectors, fixed vectors]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 표현 (V, ρ) 에서 모든 ρ(g) 가 V 의 부분공간 W 를 W 안으로 보내면 W 를 G-불변이라 하고, ρ(g) 를 W 로 제한한 것으로 W 위의 표현, 곧 부분표현을 얻는다. 부분표현의 합과 교집합, 모든 ρ(g) 가 고정하는 불변 벡터 전체 V^G (작용의 고정점과 같은 집합), 한 벡터 v 를 품는 가장 작은 부분표현을 다룬다.
requires: [set-operations, subset, function, group, group-homomorphism, group-action, orbit-of-an-action, stabilizer-and-fixed-points, number-groups, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, subspace-sum-over-a-field, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, general-linear-group-of-a-vector-space, representation-of-a-group, representation-examples]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Definition 2.2 와 그 뒤 문단 (p.11), Example 2.3 (p.11), Example 2.16, Exercise 2.18 (p.14); 12.2절 Character Table of Some Groups, Exercise 12.14 (p.61); 7장 Constructing New Representations, 7.1절 Subrepresentation of a Representation (p.31)"
    checked: original
    note: "출처 Definition 2.2(p.11)는 표현 ρ 와 부분공간 W 에서 모든 g ∈ G 와 w ∈ W 에 대하여 ρ(g)(w) ∈ W 이면 W 를 G-invariant(또는 G-stable) 부분공간이라 한다. 그 뒤 문단(p.11)은 ρ_W(g) = ρ(g)|_W 로 W 위의 표현 ρ_W 를 정의하고 W 를 subrepresentation 이라고도 부른다고 쓴다. 이 항목의 정의와 기호 ρ_W 가 그것이고, (1)은 ρ(g)|_W 가 GL(W) 에 속하고 ρ_W 가 준동형이라는, 출처가 증명하지 않는 부분이다. 출처 Example 2.3(p.11)은 자명한 표현에서 모든 부분공간이 불변이라고 쓴다. (3)의 둘째 문장이 그것이다. 출처 Exercise 2.18(p.14)은 V 가 무한차원이어도 유한차원 G-불변 부분공간이 있음을 보이게 하고, 힌트에서 영이 아닌 v 를 하나 잡아 모든 ρ(g)(v) 가 생성하는 부분공간을 보라고 한다. (8)의 W_v 가 그 부분공간이다. Example 2.16(p.14)은 S_n 의 순열 표현에서 ⟨(1, 1, …, 1)⟩ 과 좌표의 합이 0 인 벡터 전체가 S_n-불변 부분공간이라고 쓴다. 예시 '자리를 바꾸는 표현의 부분표현' 의 두 부분공간 span((1, 1)) 과 span((1, −1)) 은 n = 2 일 때의 그 둘과 같다. Exercise 12.14 의 (1)(p.61)은 유한집합 X 위의 표현 k[X] 에서 λ_X 로 고정되는 함수를 다루며 그 공간을 k[X]^G 로 쓴다. (7)의 V^G 는 같은 위첨자 기호이다. 7.1절(p.31)은 G-불변 부분공간 W 위에 ρ̃(t)(w) = ρ(t)(w) 로 부분표현 (ρ̃, W) 를 다시 정의하고, W 의 기저를 늘려 V 의 기저로 잡으면 ρ(g) 의 행렬이 왼쪽 위 블록 A(g) 를 갖는 블록 위삼각 꼴이고 ρ̃(g) = A(g) 라고 쓴다. 기호 W_v 와 이름 '불변 벡터' 는 출처에 나오지 않는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Definition 1.11 (p.8); 3.5절 Orthogonality of characters, Theorem 3.8 의 증명 (p.37)"
    checked: original
    note: "출처 Definition 1.11(p.8)은 대수의 표현 V 의 부분공간 W 가 모든 a 에 대해 ρ(a)W ⊂ W 이면 subrepresentation 이라 하고, 0 과 V 는 늘 부분표현이라고 쓴다. (3)의 첫 문장이 그것이다. 출처 Theorem 3.8 의 증명(p.37)은 표현 X 에서 'the subspace X^G of G-invariants in X' 라고 쓰고, (1/|G|)Σg 가 그 부분공간으로의 G-불변 사영이라고 쓴다. (7)의 V^G 는 이 X^G 와 같은 위첨자 기호이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$는 $G$의 표현이다. 표현과 그 차원, [[representation-of-a-group|군의 표현]]의 (2)의 작용 $g \cdot v = \rho(g)v$는 그 항목의 것이고, 자명한 표현은 [[representation-examples|표현의 예]]의 (1)의 것이다. 부분공간과 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]], 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 두 부분공간의 합 $U + W$는 [[subspace-sum-over-a-field|체 위의 부분공간의 합]]의 것이다(모두 $F = \mathbb{C}$로 둔 것). 부분공간의 열과 그 합 $W_1 + \cdots + W_n$, 교집합 $W_1 \cap \cdots \cap W_n$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것을 $\mathbb{C}$-가군으로 본 $V$([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1))에 쓴 것이다. $\mathbb{C}^G$와 한 점의 함수 $e_g$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**부분표현.** $V$의 부분공간 $W$가 **$G$-불변**($G$-invariant)인 것은 정확히 모든 $g \in G$와 모든 $w \in W$에서 $\rho(g)w \in W$일 때, 곧 $W$가 모든 $g \in G$에서 $\rho(g)$-불변일 때이다. 이때 $g$에서의 값이 $\rho(g)|_W$인 함수를 $\rho_W$로 쓰고, 아래 (1)에 의해 표현인 $(W, \rho_W)$를 $(V, \rho)$의 **부분표현**(subrepresentation)이라 한다. $W$ 자신도 $V$의 부분표현이라 부른다.

**불변 벡터.** $V^G = \{v \in V : \text{모든 } g \in G \text{에서 } \rho(g)v = v\}$로 쓰고, $V^G$의 원소를 이 표현의 **불변 벡터**(invariant vector)라 한다. 위첨자 $V^G$는 거듭제곱이 아니다.

**한 벡터가 생성하는 부분표현.** $v \in V$이면, $\alpha \in \mathbb{C}^G$에 대하여 $\sum_{g \in G} \alpha(g)\rho(g)v$ 꼴인 $V$의 원소 전체의 집합을 $W_v$로 쓰고 $v$가 **생성하는 부분표현**이라 한다. 아래 (8)에 의해 이 이름이 맞다.

다음이 성립한다.

1. (부분표현은 표현) $W$가 $G$-불변이면 모든 $g \in G$에서 $\rho_W(g) \in GL(W)$이고, $\rho_W(g)^{-1} = \rho_W(g^{-1})$이며, $\{\rho(g)w : w \in W\} = W$이다. $\rho_W : G \to GL(W)$는 군 준동형이다. 따라서 $(W, \rho_W)$는 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V$ 이하이다.
2. (작용의 불변 부분집합) $V$의 부분공간 $W$가 $G$-불변인 것은 정확히 $W$가 [[group-action|군의 작용]]의 뜻에서 표현의 작용 $g \cdot v = \rho(g)v$에 대한 $G$-불변 부분집합일 때이다. 이때 표현 $(W, \rho_W)$의 작용은 이 작용을 $W$로 제한한 작용(그 항목의 (5))이다.
3. (예) $\{0_V\}$와 $V$는 $G$-불변이고, $\rho_V = \rho$이며 $(\{0_V\}, \rho_{\{0_V\}})$는 영표현이다. $(V, \rho)$가 자명한 표현이면 $V$의 모든 부분공간 $W$가 $G$-불변이고 $(W, \rho_W)$는 $W$ 위의 자명한 표현이다.
4. (생성하는 열로 판정) $v_1, \dots, v_n$이 부분공간 $W$를 생성하는 열이면, $W$가 $G$-불변인 것은 정확히 모든 $g \in G$와 모든 $k \in \{1, \dots, n\}$에서 $\rho(g)v_k \in W$일 때이다.
5. (합과 교집합) $U$, $W$가 $G$-불변이면 $U + W$와 $U \cap W$는 $G$-불변이다. 더 일반적으로 $W_1, \dots, W_n$이 모든 항이 $G$-불변인 부분공간의 열이면 $W_1 + \cdots + W_n$은 $G$-불변이고, $n \ge 1$이면 $W_1 \cap \cdots \cap W_n$도 $G$-불변이다.
6. (부분표현의 부분표현) $W$가 $G$-불변이고 $U \subseteq W$라 하자. $U$가 표현 $(W, \rho_W)$의 $G$-불변 부분공간인 것은 정확히 $U$가 $(V, \rho)$의 $G$-불변 부분공간일 때이고, 이때 모든 $g$에서 $(\rho_W)_U(g) = \rho_U(g)$이다.
7. (불변 벡터)
   - (i) $V^G$는 $G$-불변 부분공간이고 $(V^G, \rho_{V^G})$는 $V^G$ 위의 자명한 표현이다.
   - (ii) $V^G$는 표현의 작용 $g \cdot v = \rho(g)v$의 고정점 전체의 집합 $X^G$([[stabilizer-and-fixed-points|안정자와 고정점]], $X = V$)와 같은 집합이다. 또 $v \in V^G$인 것은 정확히 모든 $g \in G$에서 $v \in \operatorname{Ker}(\rho(g) - i_V)$일 때이다.
   - (iii) $V$의 부분공간 $W$에 대하여, $W$가 $G$-불변이고 $(W, \rho_W)$가 자명한 표현인 것은 정확히 $W \subseteq V^G$일 때이다. 특히 $V^G = V$인 것은 정확히 $(V, \rho)$가 자명한 표현일 때이다.
8. (한 벡터가 생성하는 부분표현) $v \in V$라 하자.
   - (i) $\alpha \in \mathbb{C}^G$에서의 값이 $\sum_{g \in G} \alpha(g)\rho(g)v$인 함수 $\mathbb{C}^G \to V$는 모든 $g$에서 $e_g$를 $\rho(g)v$로 보내는 하나뿐인 선형사상이고, $W_v$는 그 상이다. $n = |G|$이고 $h : \{1, \dots, n\} \to G$가 전단사이면 $W_v = \operatorname{span}_{\mathbb{C}}(\rho(h(1))v, \dots, \rho(h(n))v)$이다.
   - (ii) $W_v$는 $G$-불변 부분공간이고, 표현의 작용에서 $v$의 [[orbit-of-an-action|궤도]] $G \cdot v = \{\rho(g)v : g \in G\}$는 $W_v$에 포함된다. 특히 $v \in W_v$이다.
   - (iii) $W$가 $G$-불변 부분공간이고 $v \in W$이면 $W_v \subseteq W$이다. 곧 $W_v$는 $v$를 원소로 갖는 $G$-불변 부분공간 가운데 가장 작다.
   - (iv) $\dim_{\mathbb{C}} W_v \le |G|$이다. $W_{0_V} = \{0_V\}$이고, $v \in V^G$이면 $W_v = \operatorname{span}_{\mathbb{C}}(v)$이다.
9. ($1$차원 부분표현) $v \ne 0_V$이면, $\operatorname{span}_{\mathbb{C}}(v)$가 $G$-불변인 것은 정확히 $v$가 모든 $g \in G$에서 $\rho(g)$의 고유벡터일 때이다. 이때 $(\operatorname{span}_{\mathbb{C}}(v), \rho_{\operatorname{span}_{\mathbb{C}}(v)})$는 $1$차원 표현이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ be a representation of $G$. Representations, their dimension and the action $g \cdot v = \rho(g)v$ of (2) are those of the entry on representations of a group, and trivial representations are those of (1) of the entry on examples of representations. Subspaces and spans $\operatorname{span}_{\mathbb{C}}$, $T$-invariant subspaces and restrictions $T|_E$, eigenvectors, and the sum $U + W$ of two subspaces are those of the entries on linear algebra over a field (all with $F = \mathbb{C}$). Sequences of subspaces, their sums $W_1 + \cdots + W_n$ and intersections $W_1 \cap \cdots \cap W_n$ are those of the entry on sums and intersections of submodules, applied to $V$ viewed as a $\mathbb{C}$-module. $\mathbb{C}^G$ and the point functions $e_g$ are those of the entry on function spaces on a finite set, and $\sum_{g \in G}$ is that of the entry on sums over a finite set.

**Subrepresentations.** A subspace $W$ of $V$ is **$G$-invariant** exactly when $\rho(g)w \in W$ for all $g \in G$ and all $w \in W$, that is, when $W$ is $\rho(g)$-invariant for every $g \in G$. In that case write $\rho_W$ for the function with value $\rho(g)|_W$ at $g$; the pair $(W, \rho_W)$, a representation by (1) below, is called a **subrepresentation** of $(V, \rho)$. $W$ itself is also called a subrepresentation of $V$.

**Invariant vectors.** Write $V^G = \{v \in V : \rho(g)v = v \text{ for all } g \in G\}$; the elements of $V^G$ are called the **invariant vectors** of the representation. The superscript in $V^G$ is not a power.

**The subrepresentation generated by a vector.** For $v \in V$, write $W_v$ for the set of elements of $V$ of the form $\sum_{g \in G} \alpha(g)\rho(g)v$ with $\alpha \in \mathbb{C}^G$; it is called the **subrepresentation generated** by $v$. By (8) below the name is justified.

The following hold.

1. (Subrepresentations are representations) If $W$ is $G$-invariant, then $\rho_W(g) \in GL(W)$ for all $g \in G$, $\rho_W(g)^{-1} = \rho_W(g^{-1})$, and $\{\rho(g)w : w \in W\} = W$. The map $\rho_W : G \to GL(W)$ is a group homomorphism. Hence $(W, \rho_W)$ is a representation of $G$, of dimension at most $\dim_{\mathbb{C}} V$.
2. (Invariant subsets of the action) A subspace $W$ of $V$ is $G$-invariant exactly when $W$ is a $G$-invariant subset, in the sense of group actions, for the action $g \cdot v = \rho(g)v$ of the representation. In that case the action of the representation $(W, \rho_W)$ is the restriction of this action to $W$.
3. (Examples) $\{0_V\}$ and $V$ are $G$-invariant, $\rho_V = \rho$, and $(\{0_V\}, \rho_{\{0_V\}})$ is the zero representation. If $(V, \rho)$ is a trivial representation, then every subspace $W$ of $V$ is $G$-invariant and $(W, \rho_W)$ is the trivial representation on $W$.
4. (Criterion by a spanning sequence) If $v_1, \dots, v_n$ is a sequence spanning a subspace $W$, then $W$ is $G$-invariant exactly when $\rho(g)v_k \in W$ for all $g \in G$ and all $k \in \{1, \dots, n\}$.
5. (Sums and intersections) If $U$ and $W$ are $G$-invariant, then so are $U + W$ and $U \cap W$. More generally, if $W_1, \dots, W_n$ is a sequence of subspaces all of which are $G$-invariant, then $W_1 + \cdots + W_n$ is $G$-invariant, and if $n \ge 1$ so is $W_1 \cap \cdots \cap W_n$.
6. (Subrepresentations of subrepresentations) Let $W$ be $G$-invariant and $U \subseteq W$. Then $U$ is a $G$-invariant subspace of the representation $(W, \rho_W)$ exactly when $U$ is a $G$-invariant subspace of $(V, \rho)$, and in that case $(\rho_W)_U(g) = \rho_U(g)$ for all $g$.
7. (Invariant vectors)
   - (i) $V^G$ is a $G$-invariant subspace, and $(V^G, \rho_{V^G})$ is the trivial representation on $V^G$.
   - (ii) $V^G$ is the same set as the set $X^G$ of fixed points (with $X = V$) of the action $g \cdot v = \rho(g)v$ of the representation. Also, $v \in V^G$ exactly when $v \in \operatorname{Ker}(\rho(g) - i_V)$ for all $g \in G$.
   - (iii) For a subspace $W$ of $V$, $W$ is $G$-invariant with $(W, \rho_W)$ trivial exactly when $W \subseteq V^G$. In particular, $V^G = V$ exactly when $(V, \rho)$ is a trivial representation.
8. (The subrepresentation generated by a vector) Let $v \in V$.
   - (i) The function $\mathbb{C}^G \to V$ with value $\sum_{g \in G} \alpha(g)\rho(g)v$ at $\alpha \in \mathbb{C}^G$ is the unique linear map sending $e_g$ to $\rho(g)v$ for all $g$, and $W_v$ is its image. If $n = |G|$ and $h : \{1, \dots, n\} \to G$ is a bijection, then $W_v = \operatorname{span}_{\mathbb{C}}(\rho(h(1))v, \dots, \rho(h(n))v)$.
   - (ii) $W_v$ is a $G$-invariant subspace, and the orbit $G \cdot v = \{\rho(g)v : g \in G\}$ of $v$ under the action of the representation is contained in $W_v$. In particular $v \in W_v$.
   - (iii) If $W$ is a $G$-invariant subspace with $v \in W$, then $W_v \subseteq W$. That is, $W_v$ is the smallest $G$-invariant subspace containing $v$.
   - (iv) $\dim_{\mathbb{C}} W_v \le |G|$. $W_{0_V} = \{0_V\}$, and if $v \in V^G$ then $W_v = \operatorname{span}_{\mathbb{C}}(v)$.
9. (One-dimensional subrepresentations) If $v \ne 0_V$, then $\operatorname{span}_{\mathbb{C}}(v)$ is $G$-invariant exactly when $v$ is an eigenvector of $\rho(g)$ for every $g \in G$. In that case $(\operatorname{span}_{\mathbb{C}}(v), \rho_{\operatorname{span}_{\mathbb{C}}(v)})$ is a one-dimensional representation.
:::

## 직관

부분표현은 군의 어떤 원소가 작용해도 빠져나갈 수 없는 부분공간입니다. 그런 부분공간 위에서는 원래 표현을 그대로 제한해 더 작은 표현을 얻습니다. 표현을 이해하는 기본 방법은 이렇게 작은 조각을 찾아 전체를 조각들로 나누는 것이고, 그 첫걸음이 불변인 조각을 찾는 일입니다.

비유하자면 큰 건물에서 어느 엘리베이터를 타도 그 층들 밖으로는 나가지 못하는 구역 같은 것입니다. 구역 안의 사람에게는 건물 전체의 규칙이 그대로 통하므로 구역만 따로 떼어 볼 수 있습니다. 비유가 맞는 곳은 "모든 $g$에 대해" 갇혀 있어야 한다는 점입니다. 한 원소에 대해서만 갇힌 부분공간은 부분표현이 아닐 수 있습니다. 예를 들어 $S_3$의 $\mathbb{C}^3$ 위의 순열 표현에서 $\operatorname{span}_{\mathbb{C}}(e_3)$은 $(1\ 2)$에 대해서는 갇혀 있지만 $(1\ 3)$은 $e_3$을 $e_1$로 보냅니다.

두 극단의 부분표현 $\{0_V\}$와 $V$는 늘 있습니다. 불변 벡터 전체 $V^G$는 군이 아무것도 하지 않는 부분이고, 군의 작용 강의의 고정점과 같은 것입니다. 한 벡터 $v$에 군의 원소를 모두 작용시켜 얻은 벡터들의 일차결합 전체 $W_v$는 $v$를 품는 가장 작은 부분표현입니다. 군이 유한하므로 이 공간은 늘 유한차원입니다.

## 성질의 증명

:::proof
**1의 증명.** $g \in G$이면 $W$는 $\rho(g)$-불변이므로 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 (3)의 (i)에 의해 $\rho_W(g) = \rho(g)|_W \in L(W, W)$이다. $w \in W$이면 [[representation-of-a-group|군의 표현]]의 (1)에 의해
$$
\begin{aligned}
\rho_W(g^{-1})(\rho_W(g)w) &= \rho(g^{-1})(\rho(g)w) \\
&= \rho(g^{-1}g)w = w
\end{aligned}
$$
이고, $g$와 $g^{-1}$을 바꾸어 같은 계산을 하면 $\rho_W(g)(\rho_W(g^{-1})w) = w$이다. 그래서 $\rho_W(g^{-1}) \circ \rho_W(g) = \rho_W(g) \circ \rho_W(g^{-1}) = i_W$이고, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $\rho_W(g) \in GL(W)$이며 $\rho_W(g)^{-1} = \rho_W(g^{-1})$이다. 불변성에 의해 $\{\rho(g)w : w \in W\} \subseteq W$이고, $w \in W$이면 $w = \rho(g)(\rho(g^{-1})w)$이며 $\rho(g^{-1})w \in W$이므로 반대 포함도 성립한다. $g, h \in G$와 $w \in W$에서 $\rho_W(gh)w = \rho(g)(\rho(h)w) = \rho_W(g)(\rho_W(h)w)$이므로 $\rho_W(gh) = \rho_W(g) \circ \rho_W(h)$이고, 일반선형군의 (1)에 의해 $GL(W)$의 곱은 합성이므로 $\rho_W$는 준동형이다. [[basis-extension-over-a-field|체 위의 기저의 확장]]의 (5)에 의해 $W$는 유한차원이고 $\dim_{\mathbb{C}} W \le \dim_{\mathbb{C}} V$이다.

**2의 증명.** [[group-action|군의 작용]]에서 $W$가 $G$-불변 부분집합인 것은 모든 $g$와 $w \in W$에서 $g \cdot w = \rho(g)w \in W$일 때이고, 이것은 이 항목의 $G$-불변의 정의와 같은 조건이다. 군의 표현의 (2)에 의해 표현 $(W, \rho_W)$의 작용의 값은 $\rho_W(g)w = \rho(g)w = g \cdot w$이므로, 군의 작용의 (5)의 제한한 작용과 같다.

**3의 증명.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (iii)에 의해 $\{0_V\}$와 $V$는 부분공간이고, 불변 부분공간의 (1)의 (i)에 의해 모든 $\rho(g)$에 대해 불변이다. $\rho(g)|_V = \rho(g)$이므로 $\rho_V = \rho$이다. $\{0_V\}$ 위의 표현은 군의 표현의 (5)에 의해 영표현 하나뿐이다. $(V, \rho)$가 자명한 표현이면 모든 $g$에서 $\rho(g)w = w$이므로 모든 부분공간이 불변이고, $\rho_W(g) = i_V|_W = i_W$이다.

**4의 증명.** $W$가 $G$-불변이면 $v_k \in W$이므로 $\rho(g)v_k \in W$이다. 거꾸로 모든 $g$, $k$에서 $\rho(g)v_k \in W$이면, $g$마다 불변 부분공간의 (1)의 (vi)에 의해 $W$는 $\rho(g)$-불변이다.

**5의 증명.** $V$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 보면 [[submodule|부분가군]]의 (7)에 의해 부분가군은 부분공간과 같고, [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (2)의 (i), (iii)에 의해 열의 합과 교집합은 부분공간이다. $x \in W_1 + \cdots + W_n$이면 정의에 의해 $x = x_1 + \cdots + x_n$이고 모든 $k$에서 $x_k \in W_k$인 열이 있다. $g \in G$이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\rho(g)x = \rho(g)x_1 + \cdots + \rho(g)x_n$이고, 불변성에 의해 $\rho(g)x_k \in W_k$이므로 $\rho(g)x \in W_1 + \cdots + W_n$이다. $x \in W_1 \cap \cdots \cap W_n$이면 모든 $k$에서 $x \in W_k$이므로 $\rho(g)x \in W_k$이고, $\rho(g)x$는 교집합에 속한다. 부분가군의 합과 교집합의 (2)의 (i), (iii)에 의해 $n = 2$인 합과 교집합은 $U + W$와 $U \cap W$이고, 부분가군의 합과 교집합의 (1)의 (ii)의 합 $U + W$는 [[subspace-sum-over-a-field|체 위의 부분공간의 합]]의 $U + W$와 같은 식으로 정한 같은 집합이다.

**6의 증명.** 불변 부분공간의 (3)의 (v)를 $T = \rho(g)$, $E = W$, $E' = U$에 쓰면 $U$가 벡터공간 $W$의 $\rho_W(g)$-불변 부분공간인 것은 정확히 $U$가 $V$의 $\rho(g)$-불변 부분공간일 때이고, 이때 $(\rho(g)|_W)|_U = \rho(g)|_U$이다. 이것이 모든 $g$에서 성립하므로 문장이 나온다.

**7의 증명.** (ii) [[stabilizer-and-fixed-points|안정자와 고정점]]의 정의에 의해 $X^G$는 모든 $g$에서 $g \cdot v = \rho(g)v = v$인 $v$ 전체이므로 $V^G$와 같다. $(\rho(g) - i_V)v = \rho(g)v - v$이므로 $\rho(g)v = v$인 것은 정확히 $v \in \operatorname{Ker}(\rho(g) - i_V)$일 때이다.

(i) 군의 표현의 (1)에 의해 $\rho(g)0_V = 0_V$이므로 $0_V \in V^G$이다. $u, v \in V^G$이고 $\alpha \in \mathbb{C}$이면 $\rho(g)(u + v) = \rho(g)u + \rho(g)v = u + v$이고 $\rho(g)(\alpha v) = \alpha\,\rho(g)v = \alpha v$이므로 생성과 일차독립의 (1)에 의해 $V^G$는 부분공간이다. $v \in V^G$이면 $\rho(g)v = v \in V^G$이므로 $G$-불변이고, $\rho_{V^G}(g)$는 모든 $v \in V^G$를 $v$로 보내므로 $i_{V^G}$이다.

(iii) $W$가 $G$-불변이고 $\rho_W$가 자명하면 모든 $w \in W$, $g \in G$에서 $\rho(g)w = \rho_W(g)w = w$이므로 $W \subseteq V^G$이다. 거꾸로 $W \subseteq V^G$이면 $w \in W$에서 $\rho(g)w = w \in W$이므로 $W$는 $G$-불변이고 $\rho_W(g) = i_W$이다. $W = V$로 두면 $V^G = V$인 것은 정확히 $\rho = \rho_V$가 자명할 때이다.

**8의 증명.** (i) [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)을 $W = V$와 $g$에서의 값이 $\rho(g)v$인 함수에 쓰면, $e_g$를 $\rho(g)v$로 보내는 선형사상이 정확히 하나 있고 그것이 문장의 함수이다. 이 선형사상을 $T_v$라 하면 $W_v$는 정의에 의해 $T_v$의 상 $\operatorname{Ran} T_v$이다. 그 (4)에 의해 $e_{h(1)}, \dots, e_{h(n)}$은 $\mathbb{C}^G$의 기저이므로 $\mathbb{C}^G$를 생성하고, 체 위의 선형사상과 핵의 (2)에 의해 $\operatorname{Ran} T_v = \operatorname{span}_{\mathbb{C}}(T_v e_{h(1)}, \dots, T_v e_{h(n)})$이다. $T_v e_{h(j)} = \rho(h(j))v$이다.

(ii) 체 위의 선형사상과 핵의 (2)에 의해 $W_v = \operatorname{Ran} T_v$는 부분공간이다. $g \in G$이면 $\rho(g)v = T_v e_g \in W_v$이므로 $G \cdot v \subseteq W_v$이고, $v = \rho(e)v$이므로 $v \in W_v$이다. $k \in G$이고 $j \in \{1, \dots, n\}$이면 군의 표현의 (1)에 의해 $\rho(k)(\rho(h(j))v) = \rho(kh(j))v \in G \cdot v \subseteq W_v$이므로, (i)의 생성하는 열과 (4)에 의해 $W_v$는 $G$-불변이다.

(iii) 모든 $g$에서 $\rho(g)v \in W$이므로 생성과 일차독립의 (2)의 (ii)와 (i)의 등식에 의해 $W_v \subseteq W$이다.

(iv) (i)에 의해 $W_v$는 길이 $|G|$인 열로 생성되므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해 $\dim_{\mathbb{C}} W_v \le |G|$이다. $v = 0_V$이면 모든 $\rho(g)0_V = 0_V$이므로 $W_{0_V} = \operatorname{span}_{\mathbb{C}}(0_V, \dots, 0_V) = \{0_V\}$이다. $v \in V^G$이면 $\sum_{g \in G} \alpha(g)\rho(g)v = \sum_{g \in G} \alpha(g)v = \bigl(\sum_{g \in G} \alpha(g)\bigr)v$이므로([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (ii)) $W_v \subseteq \operatorname{span}_{\mathbb{C}}(v)$이다. 거꾸로 $v \in W_v$이고 $W_v$는 부분공간이므로 생성과 일차독립의 (2)의 (ii)에 의해 $\operatorname{span}_{\mathbb{C}}(v) \subseteq W_v$이다.

**9의 증명.** $\operatorname{span}_{\mathbb{C}}(v)$가 $G$-불변인 것은 모든 $g$에서 $\rho(g)$-불변인 것이고, 불변 부분공간의 (1)의 (iv)에 의해 $g$마다 이것은 $v$가 $\rho(g)$의 고유벡터인 것과 같다. 이때 생성과 일차독립의 (3)의 (iii)에 의해 길이 $1$인 열 $v$는 일차독립이고 $\operatorname{span}_{\mathbb{C}}(v)$를 생성하므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\operatorname{span}_{\mathbb{C}}(v)$는 $1$차원이며, (1)에 의해 $1$차원 표현이다. $\blacksquare$
:::

## 예시와 반례

:::example[자리를 바꾸는 표현의 부분표현]
$G = \mathbb{Z}_2$([[number-groups|수로 이루어진 군]]의 (4))의 $\mathbb{C}^2$ 위의 표현에서 $\rho([1])(x_1, x_2) = (x_2, x_1)$이라 합시다($\rho([0])$은 항등사상). $\rho([0])u = u$이므로, (4)에 의해 한 벡터로 생성되는 부분공간 $\operatorname{span}_{\mathbb{C}}(u)$는 정확히 $\rho([1])u \in \operatorname{span}_{\mathbb{C}}(u)$일 때 $G$-불변입니다.

- $u = (1, 1)$이면 $\rho([1])u = u$이므로 불변이고, $\rho([0])u = u$이기도 하므로 $u \in V^G$입니다. 실제로 $(x_1, x_2) \in V^G$인 것은 $x_1 = x_2$일 때뿐이라 $V^G = \operatorname{span}_{\mathbb{C}}((1, 1))$입니다.
- $u = (1, -1)$이면 $\rho([1])u = -u$이므로 불변이지만 $u \notin V^G$입니다.
- $u = (1, 0)$이면 $\rho([1])u = (0, 1)$은 $u$의 배수가 아니므로 불변이 아닙니다. 이 $u$가 생성하는 부분표현은 $W_u = \operatorname{span}_{\mathbb{C}}((1, 0), (0, 1)) = \mathbb{C}^2$입니다.
:::

:::example[부호 표현과 자명한 표현의 불변 벡터]
$X$에 서로 다른 두 원소가 있으면 $S_X$의 부호 표현 $(\mathbb{C}^1, \rho)$에서 어떤 $\sigma$는 $\rho(\sigma) = -i_{\mathbb{C}^1}$입니다([[representation-examples|표현의 예]]의 (3)). $v \in V^G$이면 $v = -v$, 곧 $2v = 0$이므로 $v = 0$이고 $V^G = \{0\}$입니다. 반면 자명한 표현에서는 (7)의 (iii)에 의해 $V^G = V$입니다. 두 표현은 공간도 차원도 같지만 불변 벡터의 공간이 다릅니다.
:::

:::counterexample[두 부분표현의 합집합은 부분표현이 아닐 수 있다]
첫 예시의 $\operatorname{span}_{\mathbb{C}}((1, 1))$과 $\operatorname{span}_{\mathbb{C}}((1, -1))$은 둘 다 부분표현이지만, 그 합집합은 $(1, 1)$과 $(1, -1)$을 품으면서 그 합 $(2, 0)$을 품지 않습니다. $(2, 0)$은 어느 쪽의 배수도 아니기 때문입니다. 그래서 합집합은 부분공간이 아니고 부분표현도 아닙니다. (5)의 합 $U + W$는 이 경우 $\mathbb{C}^2$ 전체입니다.
:::

## 확인 질문

:::check[$V^G = \{0_V\}$이면 $V$의 $G$-불변 부분공간은 $\{0_V\}$와 $V$뿐인가?]
아닙니다. $\mathbb{Z}_2$의 $\mathbb{C}^2$ 위의 표현으로 $\rho([1]) = -i_{\mathbb{C}^2}$를 생각합니다. $\rho([1])v = v$이면 $2v = 0$이므로 $V^G = \{0\}$입니다. 그러나 모든 부분공간 $W$에서 $\rho([1])w = -w \in W$이므로 모든 부분공간이 $G$-불변이고, 예를 들어 $\operatorname{span}_{\mathbb{C}}((1, 0))$도 부분표현입니다.
:::

:::check[$\dim_{\mathbb{C}} V \ge 2$이면 $W_v = V$인 $v \in V$가 늘 있는가?]
아닙니다. $V$ 위의 자명한 표현에서는 모든 $v$가 불변 벡터이므로 (8)의 (iv)에 의해 $W_v = \operatorname{span}_{\mathbb{C}}(v)$이고, 그 차원은 $1$ 이하입니다. $\dim_{\mathbb{C}} V \ge 2$이면 이것은 $V$가 될 수 없습니다.
:::
