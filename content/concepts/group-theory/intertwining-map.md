---
title: 얽힘 사상과 표현의 동형
title_en: Intertwining Maps and Isomorphisms of Representations
aliases: [얽힘 사상, 표현의 동형사상, 표현의 동형, 동형인 표현, G-사상, 표현의 준동형, intertwining map, intertwining operator, intertwiner, G-map, homomorphism of representations, isomorphism of representations, isomorphic representations, equivalent representations]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 두 표현 (V, ρ), (W, ρ′) 사이의 선형사상 T 가 모든 g 에서 T∘ρ(g) = ρ′(g)∘T 를 만족하면 얽힘 사상이라 하고, 전단사인 얽힘 사상을 표현의 동형사상이라 한다. 얽힘 사상 전체는 부분공간이고 합성에 닫혀 있으며, 핵과 상은 부분표현이다. 동형은 차원을 보존하고, 기저를 옮기면 두 표현의 행렬이 같아진다. 1차원 표현은 그 준동형 λ 가 같을 때 정확히 동형이고, 순환군 ℤ_n 의 1차원 표현은 동형인 것끼리 묶으면 정확히 n 가지이다.
requires: [subset, function, injective-surjective-bijective, inverse-function, group, group-homomorphism, number-groups, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, general-linear-group-of-a-vector-space, roots-of-unity, representation-of-a-group, representation-examples, subrepresentation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Definition 2.13 과 그 뒤 문단 (p.13); 4장 Schur's Lemma, Definition 4.1, Exercise 4.2, Proposition 4.3 의 증명 (p.23–24), Corollary 4.5 의 증명, Exercise 4.6 (p.24); 6장 The Group Algebra k[G], Exercise 6.7 (p.30)"
    checked: original
    note: "출처 Definition 2.13(p.13)은 선형 동형사상 T : V → V′ 가 있어 모든 g ∈ G 에서 ρ′(g) = Tρ(g)T⁻¹ 일 때 두 표현을 G-equivalent(또는 equivalent)라 한다. (3)의 (iv)가 이 조건이 표현의 동형사상과 같다는 것이다. 그 뒤 문단(p.13)은 V 의 기저를 하나 고르면 ρ 가 준동형 G → GLₙ(k) 를 주고, 기저를 바꾸면 기저 변환 행렬에 의한 켤레만큼 다른, 서로 동치인 표현이 된다고 쓴다. (4)의 (iii)이 그것이다. 출처 Definition 4.1(p.23)은 모든 t ∈ G 에서 ρ′(t)T = Tρ(t) 인 선형사상 T 를 G-map 이라 하고 'The G-maps are also called intertwiners' 라고 쓴다. 이 항목의 얽힘 사상이 그것이다. Exercise 4.2(p.23)는 두 표현이 equivalent 인 것과 가역인 G-map 이 있는 것이 같음을 보이게 한다. 이 항목은 가역인 얽힘 사상이 있는 것을 '동형' 의 정의로 두었고, (3)의 (iv)가 출처의 equivalent 와 같다는 것을 보인다. Proposition 4.3 의 증명(p.23–24)은 G-map T 의 ker(T) 와 Im(T) 가 G-invariant 임을 보인다. (2)의 첫 문장이 그것이다. Corollary 4.5 의 증명(p.24)은 'T and scalar multiplications are G-maps so is T − λ' 라고 쓰고, Exercise 4.6(p.24)은 두 G-map T, S 에 대해 ker(T + S) 가 G-invariant 임을 보이게 한다. (1)의 부분공간과 λ i_V, (2)의 핵을 함께 쓰면 그 둘이 나온다. Exercise 6.7(p.30)의 (3)은 두 표현이 equivalent 인 것과 k[G]-가군으로서 동형인 것이 같음을 보이게 한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Definition 1.13 과 그 뒤 문단 (p.8)"
    checked: original
    note: "출처 Definition 1.13(p.8)은 대수 A 의 두 표현 사이에서 A 의 작용과 교환하는 선형사상을 homomorphism (or intertwining operator) 라 하고, 벡터공간의 동형사상인 것을 isomorphism of representations 라 하며, 그런 사상 전체의 공간을 Hom_A(V₁, V₂) 로 쓴다. 이름 '얽힘 사상' 은 intertwining operator 를 옮긴 것이다. 이 항목은 그 공간에 기호를 두지 않는다. 그 뒤 문단(p.8)은 동형사상 φ 의 역 φ⁻¹ 도 표현의 동형사상이라고 쓰고 '(check it!)' 를 붙이며, 동형사상이 있는 두 표현을 isomorphic 이라 한다. (3)의 (i)이 그 확인이다. 같은 문단은 동형사상이 있어도 하나로 정해지지 않는다고 덧붙인다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우 X = ∅, |G| = 1, 출처 검색). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다. 표현과 그 차원, 영표현은 [[representation-of-a-group|군의 표현]]의 것이고, $1$차원 표현과 그 준동형 $\lambda$, 순환군의 준동형 $\lambda_k$는 [[representation-examples|표현의 예]]의 (2), (4)의 것이다. $G$-불변 부분공간, 부분표현 $(Y, \rho_Y)$와 불변 벡터의 공간 $V^G$는 [[subrepresentation|부분표현]]의 것이다. 선형사상, 핵 $\operatorname{Ker}$과 상 $\operatorname{Ran}$, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $L(V, W)$와 그 연산, 영사상 $o$, 행렬이 정하는 사상 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 기저, 좌표 동형사상 $C_{\mathcal{B}}$, 좌표벡터 $[v]_{\mathcal{B}}$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[basis-over-a-field|체 위의 기저와 좌표]]와 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 것이다(모두 $F = \mathbb{C}$로 둔 것).

**얽힘 사상.** 선형사상 $T : V \to W$가 $(V, \rho)$에서 $(W, \rho')$으로의 **얽힘 사상**(intertwining map)인 것은 정확히 모든 $g \in G$에서
$$
T \circ \rho(g) = \rho'(g) \circ T
$$
일 때이다.

**표현의 동형.** 얽힘 사상 $T : V \to W$가 [[injective-surjective-bijective|전단사]]이면 $T$를 **표현의 동형사상**(isomorphism of representations)이라 한다. $(V, \rho)$에서 $(W, \rho')$으로의 표현의 동형사상이 있으면 두 표현이 **표현으로서 동형**(isomorphic)이라 하고 $(V, \rho) \cong (W, \rho')$으로 쓴다. 이 기호는 늘 표현의 쌍 사이에 쓰고, 벡터공간의 동형 $V \cong W$와 구별한다.

다음이 성립한다.

1. (얽힘 사상의 공간과 합성) $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합은 $L(V, W)$의 부분공간이다. 특히 영사상 $o$는 얽힘 사상이고, 얽힘 사상 $S$, $T$와 $\alpha \in \mathbb{C}$에서 $S + T$와 $\alpha T$는 얽힘 사상이다. $\lambda \in \mathbb{C}$이면 $\lambda\,i_V$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다. $(U, \rho'')$도 $G$의 표현이고 $T : V \to W$와 $S : W \to U$가 얽힘 사상이면 $S \circ T$는 $(V, \rho)$에서 $(U, \rho'')$으로의 얽힘 사상이다.
2. (핵과 상) $T : V \to W$가 얽힘 사상이라 하자. $\operatorname{Ker} T$는 $V$의 $G$-불변 부분공간이고 $\operatorname{Ran} T$는 $W$의 $G$-불변 부분공간이다. 더 일반적으로
   - (i) $Y$가 $V$의 $G$-불변 부분공간이면 $T(Y) = \{Ty : y \in Y\}$는 $W$의 $G$-불변 부분공간이고, $y \in Y$에서의 값이 $Ty$인 함수 $Y \to T(Y)$는 $(Y, \rho_Y)$에서 $(T(Y), \rho'_{T(Y)})$으로의 얽힘 사상이다. $T$가 단사이면 이 함수는 표현의 동형사상이고, 따라서 $(Y, \rho_Y) \cong (T(Y), \rho'_{T(Y)})$이다.
   - (ii) $Z$가 $W$의 $G$-불변 부분공간이면 $\{v \in V : Tv \in Z\}$는 $V$의 $G$-불변 부분공간이다.
   - (iii) $Y$가 $V$의 $G$-불변 부분공간이면, $y \in Y$를 $y$ 자신으로 보내는 함수 $Y \to V$는 $(Y, \rho_Y)$에서 $(V, \rho)$로의 얽힘 사상이다.
   - (iv) $v \in V^G$이면 $Tv \in W^G$이다.
3. (표현의 동형사상)
   - (i) $R : V \to W$가 표현의 동형사상이면 역함수 $R^{-1} : W \to V$는 $(W, \rho')$에서 $(V, \rho)$로의 표현의 동형사상이다. $i_V$는 $(V, \rho)$에서 $(V, \rho)$로의 표현의 동형사상이고, 두 표현의 동형사상의 합성은 표현의 동형사상이다.
   - (ii) 따라서 $(V, \rho) \cong (V, \rho)$이고, $(V, \rho) \cong (W, \rho')$이면 $(W, \rho') \cong (V, \rho)$이며, $(V, \rho) \cong (W, \rho')$이고 $(W, \rho') \cong (U, \rho'')$이면 $(V, \rho) \cong (U, \rho'')$이다.
   - (iii) $(V, \rho) \cong (W, \rho')$이면 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$이다. 두 영표현은 표현으로서 동형이다.
   - (iv) 동형사상(전단사인 선형사상) $R : V \to W$가 표현의 동형사상인 것은 정확히 모든 $g \in G$에서 $\rho'(g) = R \circ \rho(g) \circ R^{-1}$일 때이다. 특히 $R : V \to W$가 동형사상이면 $(V, \rho)$는 [[representation-of-a-group|군의 표현]]의 (6)으로 $R$을 따라 옮긴 표현과 $R$에 의해 표현으로서 동형이다.
4. (행렬) $n = \dim_{\mathbb{C}} V \ge 1$이라 하자.
   - (i) $R : V \to W$가 표현의 동형사상이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저이면, $\mathcal{C} = Rb_1, \dots, Rb_n$은 $W$의 기저이고 모든 $g \in G$에서 $[\rho'(g)]_{\mathcal{C}} = [\rho(g)]_{\mathcal{B}}$이다.
   - (ii) 거꾸로 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저이고 $\mathcal{C} = c_1, \dots, c_n$이 $W$의 기저이며 모든 $g \in G$에서 $[\rho'(g)]_{\mathcal{C}} = [\rho(g)]_{\mathcal{B}}$이면, $C_{\mathcal{C}} \circ C_{\mathcal{B}}^{-1} : V \to W$는 모든 $k$에서 $b_k$를 $c_k$로 보내는 표현의 동형사상이다. 따라서 $(V, \rho) \cong (W, \rho')$이다.
   - (iii) $\mathcal{B}$가 $V$의 기저이고 $(\mathbb{C}^n, \sigma)$가 $g$에서의 값이 $\sigma(g) = T_{[\rho(g)]_{\mathcal{B}}}$인 표현([[representation-of-a-group|군의 표현]]의 (3), (4))이면 $C_{\mathcal{B}}^{-1}$은 $(V, \rho)$에서 $(\mathbb{C}^n, \sigma)$로의 표현의 동형사상이다. 따라서 $V$의 두 기저에서 이렇게 만든 $\mathbb{C}^n$ 위의 두 표현은 표현으로서 동형이다.
5. ($1$차원 표현)
   - (i) $(V, \rho)$와 $(W, \rho')$이 $1$차원 표현이고 $\lambda$, $\lambda'$이 [[representation-examples|표현의 예]]의 (2)의 (ii)로 정해지는 준동형 $G \to \mathbb{C}^{\times}$이면, $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\lambda = \lambda'$일 때이다.
   - (ii) $n$이 자연수이고 $G = \mathbb{Z}_n$([[number-groups|수로 이루어진 군]]의 (4))이라 하자. $k \in \{0, 1, \dots, n - 1\}$마다 $\mathbb{C}^1$ 위의 표현으로서 모든 정수 $j$에서 $[j]$에서의 값이 $\omega_n^{jk}\,i_{\mathbb{C}^1}$인 것([[representation-examples|표현의 예]]의 (4)의 (iv))을 생각하면, 이 $n$개의 표현은 서로 다른 두 $k$에서 표현으로서 동형이 아니다. $\mathbb{Z}_n$의 모든 $1$차원 표현은 이 $n$개 가운데 정확히 하나와 표현으로서 동형이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ and $(W, \rho')$ be representations of $G$. Representations, their dimension and the zero representation are those of the entry on representations of a group; one-dimensional representations with their homomorphism $\lambda$, and the homomorphisms $\lambda_k$ of cyclic groups, are those of (2) and (4) of the entry on examples of representations. $G$-invariant subspaces, subrepresentations $(Y, \rho_Y)$ and the space $V^G$ of invariant vectors are those of the entry on subrepresentations. Linear maps, kernels $\operatorname{Ker}$, images $\operatorname{Ran}$, isomorphisms, $L(V, W)$ with its operations, the zero map $o$, the maps $T_A$, bases, coordinate isomorphisms $C_{\mathcal{B}}$, coordinate vectors $[v]_{\mathcal{B}}$ and matrices $[T]_{\mathcal{B}}$ with respect to bases are those of the entries on linear algebra over a field (all with $F = \mathbb{C}$).

**Intertwining maps.** A linear map $T : V \to W$ is an **intertwining map** from $(V, \rho)$ to $(W, \rho')$ exactly when $T \circ \rho(g) = \rho'(g) \circ T$ for all $g \in G$.

**Isomorphisms of representations.** A bijective intertwining map $T : V \to W$ is called an **isomorphism of representations**. If there is an isomorphism of representations from $(V, \rho)$ to $(W, \rho')$, the two representations are called **isomorphic** (as representations), written $(V, \rho) \cong (W, \rho')$. This symbol is always written between pairs, to distinguish it from the isomorphism $V \cong W$ of vector spaces.

The following hold.

1. (The space of intertwining maps and composition) The set of all intertwining maps from $(V, \rho)$ to $(W, \rho')$ is a subspace of $L(V, W)$. In particular the zero map $o$ is an intertwining map, and for intertwining maps $S$, $T$ and $\alpha \in \mathbb{C}$, $S + T$ and $\alpha T$ are intertwining maps. For $\lambda \in \mathbb{C}$, $\lambda\,i_V$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$. If $(U, \rho'')$ is also a representation of $G$ and $T : V \to W$ and $S : W \to U$ are intertwining maps, then $S \circ T$ is an intertwining map from $(V, \rho)$ to $(U, \rho'')$.
2. (Kernel and image) Let $T : V \to W$ be an intertwining map. Then $\operatorname{Ker} T$ is a $G$-invariant subspace of $V$ and $\operatorname{Ran} T$ is a $G$-invariant subspace of $W$. More generally:
   - (i) If $Y$ is a $G$-invariant subspace of $V$, then $T(Y) = \{Ty : y \in Y\}$ is a $G$-invariant subspace of $W$, and the function $Y \to T(Y)$ with value $Ty$ at $y \in Y$ is an intertwining map from $(Y, \rho_Y)$ to $(T(Y), \rho'_{T(Y)})$. If $T$ is injective, this function is an isomorphism of representations, so $(Y, \rho_Y) \cong (T(Y), \rho'_{T(Y)})$.
   - (ii) If $Z$ is a $G$-invariant subspace of $W$, then $\{v \in V : Tv \in Z\}$ is a $G$-invariant subspace of $V$.
   - (iii) If $Y$ is a $G$-invariant subspace of $V$, the function $Y \to V$ sending $y \in Y$ to $y$ itself is an intertwining map from $(Y, \rho_Y)$ to $(V, \rho)$.
   - (iv) If $v \in V^G$, then $Tv \in W^G$.
3. (Isomorphisms of representations)
   - (i) If $R : V \to W$ is an isomorphism of representations, then the inverse $R^{-1} : W \to V$ is an isomorphism of representations from $(W, \rho')$ to $(V, \rho)$. $i_V$ is an isomorphism of representations from $(V, \rho)$ to $(V, \rho)$, and the composite of two isomorphisms of representations is an isomorphism of representations.
   - (ii) Hence $(V, \rho) \cong (V, \rho)$; if $(V, \rho) \cong (W, \rho')$ then $(W, \rho') \cong (V, \rho)$; and if $(V, \rho) \cong (W, \rho')$ and $(W, \rho') \cong (U, \rho'')$ then $(V, \rho) \cong (U, \rho'')$.
   - (iii) If $(V, \rho) \cong (W, \rho')$, then $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W$. Any two zero representations are isomorphic as representations.
   - (iv) An isomorphism (bijective linear map) $R : V \to W$ is an isomorphism of representations exactly when $\rho'(g) = R \circ \rho(g) \circ R^{-1}$ for all $g \in G$. In particular, if $R : V \to W$ is an isomorphism, then $(V, \rho)$ is isomorphic, via $R$, to the representation transported along $R$ by (6) of the entry on representations of a group.
4. (Matrices) Let $n = \dim_{\mathbb{C}} V \ge 1$.
   - (i) If $R : V \to W$ is an isomorphism of representations and $\mathcal{B} = b_1, \dots, b_n$ is a basis of $V$, then $\mathcal{C} = Rb_1, \dots, Rb_n$ is a basis of $W$ and $[\rho'(g)]_{\mathcal{C}} = [\rho(g)]_{\mathcal{B}}$ for all $g \in G$.
   - (ii) Conversely, if $\mathcal{B} = b_1, \dots, b_n$ is a basis of $V$, $\mathcal{C} = c_1, \dots, c_n$ is a basis of $W$, and $[\rho'(g)]_{\mathcal{C}} = [\rho(g)]_{\mathcal{B}}$ for all $g \in G$, then $C_{\mathcal{C}} \circ C_{\mathcal{B}}^{-1} : V \to W$ is an isomorphism of representations sending $b_k$ to $c_k$ for all $k$. Hence $(V, \rho) \cong (W, \rho')$.
   - (iii) If $\mathcal{B}$ is a basis of $V$ and $(\mathbb{C}^n, \sigma)$ is the representation with $\sigma(g) = T_{[\rho(g)]_{\mathcal{B}}}$ ((3) and (4) of the entry on representations of a group), then $C_{\mathcal{B}}^{-1}$ is an isomorphism of representations from $(V, \rho)$ to $(\mathbb{C}^n, \sigma)$. Hence the two representations on $\mathbb{C}^n$ obtained in this way from two bases of $V$ are isomorphic as representations.
5. (One-dimensional representations)
   - (i) If $(V, \rho)$ and $(W, \rho')$ are one-dimensional representations and $\lambda$, $\lambda'$ are the homomorphisms $G \to \mathbb{C}^{\times}$ given by (2)(ii) of the entry on examples of representations, then $(V, \rho) \cong (W, \rho')$ exactly when $\lambda = \lambda'$.
   - (ii) Let $n$ be a natural number and $G = \mathbb{Z}_n$. For each $k \in \{0, 1, \dots, n - 1\}$ consider the representation on $\mathbb{C}^1$ whose value at $[j]$ is $\omega_n^{jk}\,i_{\mathbb{C}^1}$ for every integer $j$ ((4)(iv) of the entry on examples of representations). For two different $k$ these $n$ representations are not isomorphic as representations. Every one-dimensional representation of $\mathbb{Z}_n$ is isomorphic as a representation to exactly one of these $n$.
:::

## 직관

얽힘 사상은 두 표현 사이에서 "군의 작용과 순서를 바꿔도 되는" 선형사상입니다. 먼저 $g$를 작용시킨 뒤 $T$로 옮기든, 먼저 $T$로 옮긴 뒤 $g$를 작용시키든 결과가 같습니다. 그래서 $T$는 한 표현의 구조를 다른 표현의 구조로 그대로 실어 나릅니다.

비유하자면 두 나라의 지도를 잇는 번역표와 같습니다. 한쪽 지도에서 길을 따라 움직인 뒤 번역하든, 먼저 번역하고 다른 쪽 지도에서 같은 길을 따라 움직이든 도착점이 같아야 좋은 번역표입니다. 비유가 맞는 곳은 모든 $g$에 대해 두 순서가 같아야 한다는 점이고, 맞지 않는 곳은 번역표가 일대일일 필요가 없다는 점입니다. 모든 것을 $0$으로 보내는 영사상도 얽힘 사상입니다.

전단사인 얽힘 사상이 있으면 두 표현은 이름만 다를 뿐 같은 표현입니다. 실제로 기저를 동형사상으로 옮기면 모든 $g$의 행렬이 똑같아집니다((4)). 반대로 같은 공간 위의 두 표현이라도 동형이 아닐 수 있습니다. $1$차원이면 동형인지가 준동형 $\lambda$ 하나로 정해지므로, 예컨대 원소가 둘 이상인 $X$에 대한 $S_X$의 자명한 표현과 부호 표현은 공간이 같아도 동형이 아닙니다.

얽힘 사상의 핵과 상이 부분표현이라는 것((2))은 다음 단원의 슈어 보조정리가 쓰는 가장 중요한 성질입니다.

## 성질의 증명

:::proof
**1의 증명.** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)에 의해 $L(V, W)$는 벡터공간이다. 영사상 $o$는 모든 $g$에서 $o \circ \rho(g) = o$이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\rho'(g)0_W = 0_W$이므로 $\rho'(g) \circ o = o$이다. $S$, $T$가 얽힘 사상이고 $\alpha \in \mathbb{C}$이면, 행렬과 선형사상의 (2)의 (i), (ii)에 의해
$$
\begin{aligned}
(S + T) \circ \rho(g) &= S \circ \rho(g) \\
&\qquad + T \circ \rho(g) \\
&= \rho'(g) \circ S \\
&\qquad + \rho'(g) \circ T \\
&= \rho'(g) \circ (S + T)
\end{aligned}
$$
이고 $(\alpha T) \circ \rho(g) = \alpha(T \circ \rho(g)) = \alpha(\rho'(g) \circ T) = \rho'(g) \circ (\alpha T)$이다. 그래서 얽힘 사상 전체의 집합은 공집합이 아니고 덧셈과 스칼라배에 닫혀 있으므로, [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (i)에 의해 $L(V, W)$의 부분공간이다. 같은 (2)의 (ii), (iii)에 의해 $(\lambda\,i_V) \circ \rho(g) = \lambda\,\rho(g) = \rho(g) \circ (\lambda\,i_V)$이다. 합성은 같은 (2)의 (iii)의 결합법칙에 의해
$$
\begin{aligned}
(S \circ T) \circ \rho(g) &= S \circ (\rho'(g) \circ T) \\
&= (S \circ \rho'(g)) \circ T \\
&= \rho''(g) \circ (S \circ T)
\end{aligned}
$$
이고, $S \circ T$는 같은 (2)에 의해 $L(V, U)$의 원소이다.

**2의 증명.** (i) $0_W = T0_V$이고 $Y$가 $0_V$를 품으므로 $0_W \in T(Y)$이다. $y, y' \in Y$이고 $\alpha \in \mathbb{C}$이면 $Ty + Ty' = T(y + y')$, $\alpha\,Ty = T(\alpha y)$이고 $y + y'$, $\alpha y$는 $Y$에 속하므로, 생성과 일차독립의 (1)의 (i)에 의해 $T(Y)$는 $W$의 부분공간이다. $g \in G$와 $y \in Y$에서 $\rho'(g)(Ty) = T(\rho(g)y)$이고 $\rho(g)y \in Y$이므로 $\rho'(g)(Ty) \in T(Y)$이다. 곧 $T(Y)$는 $G$-불변이다. $y \in Y$에서의 값이 $Ty$인 함수 $Y \to T(Y)$를 $T_Y$라 하면 $T_Y$는 $T$가 선형이므로 선형이고, $y \in Y$에서
$$
\begin{aligned}
T_Y(\rho_Y(g)y) &= T(\rho(g)y) \\
&= \rho'(g)(Ty) \\
&= \rho'_{T(Y)}(g)(T_Y y)
\end{aligned}
$$
이므로 얽힘 사상이다. $T_Y$는 정의에 의해 전사이고, $T$가 단사이면 $T_Y$도 단사이므로 전단사이다.

$Y = V$로 두면 $T(V) = \operatorname{Ran} T$이므로 $\operatorname{Ran} T$는 $G$-불변이다. $\operatorname{Ker} T$는 (ii)를 $Z = \{0_W\}$([[subrepresentation|부분표현]]의 (3))에 쓴 것이다.

(ii) $P = \{v \in V : Tv \in Z\}$라 하자. $T0_V = 0_W \in Z$이므로 $0_V \in P$이고, $v, v' \in P$와 $\alpha \in \mathbb{C}$에서 $T(v + v') = Tv + Tv' \in Z$, $T(\alpha v) = \alpha\,Tv \in Z$이므로 생성과 일차독립의 (1)의 (i)에 의해 $P$는 부분공간이다. $v \in P$와 $g \in G$에서 $T(\rho(g)v) = \rho'(g)(Tv)$이고 $Tv \in Z$, $Z$는 $G$-불변이므로 $T(\rho(g)v) \in Z$, 곧 $\rho(g)v \in P$이다.

(iii) 이 함수를 $J$라 하면 $J$는 $Y$의 연산이 $V$의 연산을 제한한 것(생성과 일차독립의 (1)의 (ii))이므로 선형이고, $y \in Y$에서 $J(\rho_Y(g)y) = \rho(g)y = \rho(g)(Jy)$이다.

(iv) $g \in G$이면 $\rho'(g)(Tv) = T(\rho(g)v) = Tv$이다.

**3의 증명.** (i) [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)에 의해 $R^{-1}$은 선형이고 동형사상이다. $g \in G$이면 등식 $R \circ \rho(g) = \rho'(g) \circ R$의 두 변의 왼쪽과 오른쪽에 모두 $R^{-1}$을 합성하여 $\rho(g) \circ R^{-1} = R^{-1} \circ \rho'(g)$를 얻는다. $i_V$는 (1)에서 $\lambda = 1$로 둔 얽힘 사상이고 전단사이다. 두 표현의 동형사상의 합성은 (1)에 의해 얽힘 사상이고 전단사의 합성이므로 전단사이다.

(ii) (i)의 세 문장을 차례로 쓴 것이다.

(iii) 표현의 동형사상은 동형사상이므로 체 위의 선형사상과 핵의 (4)에 의해 차원이 같다. $V = \{0_V\}$, $W = \{0_W\}$이면 $0_V$를 $0_W$로 보내는 함수는 전단사이고 선형이며, [[representation-of-a-group|군의 표현]]의 (5)에 의해 $\rho(g) = i_V$, $\rho'(g) = i_W$이므로 얽힘 사상이다.

(iv) $R$이 표현의 동형사상이면 $R \circ \rho(g) = \rho'(g) \circ R$의 오른쪽에 $R^{-1}$을 합성하여 $R \circ \rho(g) \circ R^{-1} = \rho'(g)$이다. 거꾸로 이 등식이 모든 $g$에서 성립하면 오른쪽에 $R$을 합성하여 $R \circ \rho(g) = \rho'(g) \circ R$이다. 군의 표현의 (6)으로 옮긴 표현의 $g$에서의 값은 정확히 $R \circ \rho(g) \circ R^{-1}$이므로 둘째 문장이 나온다.

**4의 증명.** (i) 체 위의 선형사상과 핵의 (4)에 의해 $\mathcal{C}$는 $W$의 기저이다. $v \in V$이고 $[v]_{\mathcal{B}} = x$이면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (1)에 의해 $v = \sum_{k=1}^{n} x_k b_k$이고, 체 위의 선형사상과 핵의 (1)에 의해 $Rv = \sum_{k=1}^{n} x_k Rb_k$이므로 같은 (1)에 의해 $[Rv]_{\mathcal{C}} = x = [v]_{\mathcal{B}}$이다. $w \in W$이면 $R$이 전사이므로 $w = Rv$인 $v$가 있고, 기저에 관한 행렬의 (3)에 의해
$$
\begin{aligned}
[\rho'(g)w]_{\mathcal{C}} &= [R(\rho(g)v)]_{\mathcal{C}} \\
&= [\rho(g)v]_{\mathcal{B}} \\
&= [\rho(g)]_{\mathcal{B}}[v]_{\mathcal{B}} \\
&= [\rho(g)]_{\mathcal{B}}[w]_{\mathcal{C}}
\end{aligned}
$$
이다. 이것이 모든 $w \in W$에서 성립하므로 같은 (3)의 둘째 문장에 의해 $[\rho'(g)]_{\mathcal{C}} = [\rho(g)]_{\mathcal{B}}$이다.

(ii) $R = C_{\mathcal{C}} \circ C_{\mathcal{B}}^{-1}$이라 하자. 기저에 관한 행렬의 (1)에 의해 $C_{\mathcal{B}}$, $C_{\mathcal{C}}$는 동형사상이므로, 체 위의 선형사상과 핵의 (1), (4)에 의해 $R$은 동형사상이다. 같은 (1)에 의해 $C_{\mathcal{B}}^{-1}b_k = e_k$이므로 $Rb_k = C_{\mathcal{C}}e_k = c_k$이고, $v \in V$에서 $[Rv]_{\mathcal{C}} = C_{\mathcal{C}}^{-1}(C_{\mathcal{C}}(C_{\mathcal{B}}^{-1}v)) = [v]_{\mathcal{B}}$이다. 따라서 기저에 관한 행렬의 (3)에 의해
$$
\begin{aligned}
[R(\rho(g)v)]_{\mathcal{C}} &= [\rho(g)v]_{\mathcal{B}} \\
&= [\rho(g)]_{\mathcal{B}}[v]_{\mathcal{B}}, \\
[\rho'(g)(Rv)]_{\mathcal{C}} &= [\rho'(g)]_{\mathcal{C}}[Rv]_{\mathcal{C}} \\
&= [\rho'(g)]_{\mathcal{C}}[v]_{\mathcal{B}}
\end{aligned}
$$
이고, 가정에 의해 두 좌표벡터가 같다. $C_{\mathcal{C}}$가 전단사이므로 $R(\rho(g)v) = \rho'(g)(Rv)$이고, $R$은 표현의 동형사상이다.

(iii) [[representation-of-a-group|군의 표현]]의 (3)에 의해 $g$에서의 값이 $[\rho(g)]_{\mathcal{B}}$인 함수는 준동형 $G \to GL_n(\mathbb{C})$이고, 그 (4)에 의해 $(\mathbb{C}^n, \sigma)$는 표현이며 $[\sigma(g)] = [\rho(g)]_{\mathcal{B}}$이다. $\mathcal{E}$가 $\mathbb{C}^n$의 표준기저이면 기저에 관한 행렬의 (8)에 의해 $C_{\mathcal{E}} = i_{\mathbb{C}^n}$이고 $[\sigma(g)]_{\mathcal{E}} = [\sigma(g)] = [\rho(g)]_{\mathcal{B}}$이다. (ii)를 $W = \mathbb{C}^n$, $\mathcal{C} = \mathcal{E}$에 쓰면 $C_{\mathcal{E}} \circ C_{\mathcal{B}}^{-1} = C_{\mathcal{B}}^{-1}$이 표현의 동형사상이다. 두 기저 $\mathcal{A}$, $\mathcal{B}$에서 만든 표현을 $\sigma_{\mathcal{A}}$, $\sigma_{\mathcal{B}}$라 하면 $(\mathbb{C}^n, \sigma_{\mathcal{A}}) \cong (V, \rho) \cong (\mathbb{C}^n, \sigma_{\mathcal{B}})$이므로 (3)의 (ii)에 의해 둘은 동형이다.

**5의 증명.** (i) 모든 $g$에서 $\rho(g) = \lambda(g)\,i_V$이고 $\rho'(g) = \lambda'(g)\,i_W$이다. $R : V \to W$가 선형이면 행렬과 선형사상의 (2)의 (ii), (iii)에 의해 $R \circ \rho(g) = \lambda(g) R$이고 $\rho'(g) \circ R = \lambda'(g) R$이다.

$R$이 표현의 동형사상이라 하자. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $V \ne \{0_V\}$이므로 $v \ne 0_V$인 $v \in V$가 있고, $R$이 단사이므로 $Rv \ne 0_W$이다. $\lambda(g)Rv = \lambda'(g)Rv$이므로 $(\lambda(g) - \lambda'(g))Rv = 0_W$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 $\lambda(g) = \lambda'(g)$이다. 이것이 모든 $g$에서 성립하므로 $\lambda = \lambda'$이다.

거꾸로 $\lambda = \lambda'$이라 하자. 체 위의 차원의 (4)에 의해 $V$와 $W$에 길이 $1$인 기저 $b_1$, $c_1$이 있고, (4)의 (ii)의 증명과 같이 $R = C_{\mathcal{C}} \circ C_{\mathcal{B}}^{-1}$은 동형사상이다. 모든 $g$에서 $R \circ \rho(g) = \lambda(g)R = \lambda'(g)R = \rho'(g) \circ R$이므로 $R$은 표현의 동형사상이다.

(ii) [[representation-examples|표현의 예]]의 (4)의 (i)과 (2)의 (iii)에 의해 $k$번째 표현은 $\mathbb{Z}_n$의 $1$차원 표현이고 그 준동형은 $\lambda_k$이다. $0 \le k < k' \le n - 1$이면 $0 < k' - k < n$이므로 $n \nmid k - k'$이고, 표현의 예의 (4)의 (ii)에 의해 $\lambda_k \ne \lambda_{k'}$이다. (i)에 의해 두 표현은 동형이 아니다. $(V, \rho)$가 $\mathbb{Z}_n$의 $1$차원 표현이고 $\lambda$가 그 준동형이면, 표현의 예의 (4)의 (iii)에 의해 $\lambda = \lambda_k$인 $k \in \{0, \dots, n - 1\}$이 있고, (i)에 의해 $(V, \rho)$는 $k$번째 표현과 동형이다. 다른 $k'$번째 표현과도 동형이면 (3)의 (ii)에 의해 $k$번째와 $k'$번째 표현이 동형이 되어 앞 문장과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[자리를 바꾸는 표현의 두 얽힘 사상]
$G = \mathbb{Z}_2$의 $\mathbb{C}^2$ 위의 표현에서 $\rho([1])(x_1, x_2) = (x_2, x_1)$이라 하고, $(\mathbb{C}, \varepsilon)$를 $\mathbb{C}$ 위의 자명한 표현이라 합시다. 선형사상 $T(x_1, x_2) = x_1 + x_2$는 $T(\rho([1])(x_1, x_2)) = x_2 + x_1 = T(x_1, x_2)$이므로 $(\mathbb{C}^2, \rho)$에서 $(\mathbb{C}, \varepsilon)$로의 얽힘 사상입니다. 그 핵 $\{(x_1, x_2) : x_1 + x_2 = 0\} = \operatorname{span}_{\mathbb{C}}((1, -1))$은 (2)에 의해 부분표현입니다.

반면 $S(x_1, x_2) = x_1$은 $S(\rho([1])(1, 0)) = S(0, 1) = 0$이지만 $\varepsilon([1])(S(1, 0)) = 1$이므로 얽힘 사상이 아닙니다. 선형이라고 해서 얽힘 사상인 것은 아닙니다.
:::

:::example[같은 공간 위의 동형이 아닌 두 표현]
$X = \{1, 2\}$이면 $S_X$의 부호 표현 $(\mathbb{C}^1, \rho)$와 $\mathbb{C}^1$ 위의 자명한 표현 $(\mathbb{C}^1, \varepsilon)$는 공간이 같습니다. 부호 표현의 준동형은 호환에서 $-1$이고 자명한 표현의 준동형은 늘 $1$이므로 둘은 다른 함수이고, (5)의 (i)에 의해 두 표현은 동형이 아닙니다. 실제로 선형사상 $R : \mathbb{C}^1 \to \mathbb{C}^1$이 얽힘 사상이면 호환 $\tau$에서 $-R = R \circ \rho(\tau) = \varepsilon(\tau) \circ R = R$이므로 $2R = o$, 곧 $R = o$입니다. 이 두 표현 사이의 얽힘 사상은 영사상뿐입니다.
:::

:::counterexample[단사가 아닌 얽힘 사상의 상은 정의역과 동형이 아닐 수 있다]
첫 예시의 $T : \mathbb{C}^2 \to \mathbb{C}$, $T(x_1, x_2) = x_1 + x_2$는 얽힘 사상이고 $T(1, 0) = 1$이므로 $\operatorname{Ran} T = \mathbb{C}$입니다. 그러나 $\dim_{\mathbb{C}} \mathbb{C}^2 = 2 \ne 1 = \dim_{\mathbb{C}} \mathbb{C}$이므로 (3)의 (iii)에 의해 $(\mathbb{C}^2, \rho)$는 $(\operatorname{Ran} T, \varepsilon)$과 동형이 아닙니다. (2)의 (i)의 마지막 문장에서 $T$가 단사라는 가정은 빼면 안 됩니다. 여기서는 $\operatorname{Ker} T = \operatorname{span}_{\mathbb{C}}((1, -1)) \ne \{0\}$이 그 가정이 깨지는 곳입니다.
:::

## 확인 질문

:::check[$T : V \to W$가 얽힘 사상이고 단사이면 $\dim_{\mathbb{C}} V \le \dim_{\mathbb{C}} W$인가?]
그렇습니다. (2)의 (i)에 의해 $(V, \rho)$는 $(T(V), \rho'_{T(V)})$와 표현으로서 동형이므로 (3)의 (iii)에 의해 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} \operatorname{Ran} T$이고, [[subrepresentation|부분표현]]의 (1)에 의해 이것은 $\dim_{\mathbb{C}} W$ 이하입니다.
:::

:::check[$(V, \rho) \cong (W, \rho')$이면 $V$에서 $W$로의 모든 동형사상이 표현의 동형사상인가?]
아닙니다. $\mathbb{Z}_2$의 $\mathbb{C}^2$ 위의 표현 $\rho([1])(x_1, x_2) = (x_2, x_1)$에서 자기 자신으로 가는 동형사상 $R(x_1, x_2) = (x_1, 2x_2)$를 생각합니다. $R(\rho([1])(1, 0)) = R(0, 1) = (0, 2)$이지만 $\rho([1])(R(1, 0)) = \rho([1])(1, 0) = (0, 1)$이므로 $R$은 얽힘 사상이 아닙니다. 표현의 동형사상은 동형사상 가운데 (3)의 (iv)의 등식을 만족하는 것뿐입니다.
:::
