---
title: 선형사상 공간 위의 표현
title_en: Representation on a Space of Linear Maps
aliases: [Hom 표현, 선형사상의 공간 위의 표현, 양쪽에서 곱하는 표현, Hom representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 두 표현 (V, ρ), (W, ρ′) 에서, g 가 선형사상 T 를 ρ′(g)∘T∘ρ(g⁻¹) 로 보내게 하면 L(V, W) 위의 표현이 된다. 그 불변 벡터는 정확히 V 에서 W 로의 얽힘 사상이고, 지표는 χ_W 와 χ_V 의 켤레의 곱이며, V^∨ ⊗ W 에서 L(V, W) 로의 표준 동형사상은 쌍대 표현과의 텐서곱에서 이 표현으로의 표현의 동형사상이다.
requires: [group, group-homomorphism, complex-field, complex-conjugate, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, trace-of-linear-map-over-a-field, function-space-on-a-finite-set, dual-space, dual-map, tensor-product-of-vector-spaces, tensor-product-of-linear-maps, tensor-product-and-linear-maps, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, schur-lemma, character-of-a-representation, class-function, character-of-inverse, dimension-of-fixed-vectors, linear-characters, dual-representation, tensor-product-of-representations]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Problem 1.49 (c) (p.18), 절 끝의 Exercise (b) (p.19); 2.9절 Problems, Problem 2.21 (b) (p.30); 3.5절 Orthogonality of characters, Theorem 3.8 의 증명 (p.37), Theorem 3.9 의 증명 (p.38); 3.7절 Orthogonality of matrix elements, Proposition 3.14 의 증명 (p.39–40)"
    checked: original
    note: "출처 Problem 1.49 (c)(p.18)는 V 가 유한차원일 때 기저를 고르지 않고 정한 동형사상 V* ⊗ W → Hom(V, W) 를 만들게 한다. 텐서곱과 선형사상의 공간의 κ_{V,W} 가 그것이고, 이 항목의 (4)는 그것이 표현의 동형사상이라는 것이다. Theorem 3.8 의 증명(p.37)은 χ_V(g) 와 χ_W(g) 의 켤레의 곱을 V ⊗ W* 의 지표로 보고, 평균 사상의 대각합을 dim (V ⊗ W*)^G 로 바꾼 뒤 이것을 dim Hom_G(W, V) 라고 적는다. 마지막 등호에 쓰인 사실, 곧 V ⊗ W* 위의 표현이 Hom(W, V) 위의 표현과 동형이고 그 불변 벡터가 얽힘 사상이라는 것이 이 항목의 (4)와 (2)이다(출처의 V 와 W 가 이 항목의 W 와 V 자리에 온다). Theorem 3.8 의 증명은 Hom(W, V) 위의 작용을 식으로 적지 않는다. 이 항목은 그것을 T 를 ρ′(g)∘T∘ρ(g⁻¹) 로 보내는 것으로 정의하고, 지표 (3)을 텐서곱을 거치지 않고 양쪽에서 곱하는 사상의 대각합으로 얻는다. 1.10절 끝의 Exercise (b)(p.19)는 대수 위의 쌍가군 V, W 에서 Hom_A(V, W) 에 (bf)(v) = f(vb), (fc)(v) = f(v)c 로 쌍가군 구조를 준다. Problem 2.21 (b)(p.30)는 선형사상 X : W → V 에서 dX(a) = ρ_V(a)X − Xρ_W(a) 로 두고 dX 가 0 인 것이 정확히 X 가 표현의 준동형일 때임을 보이게 하는데, 이것은 대수의 표현에서 (2)와 같은 꼴의 판정이다. Theorem 3.9 의 증명(p.38)은 V ⊗ V* 위의 g ⊗ (h*)⁻¹ 의 대각합을 End V 위의 x ↦ gxh⁻¹ 의 대각합으로 옮기는데, h = g 이면 이 항목의 (4)를 W = V 에 쓴 대응과 같은 것이다. Proposition 3.14 의 증명(p.39–40)은 G-불변 분해 V ⊗ V* = C ⊕ L 에서 C 를 Σ v_k ⊗ v_k* 가 생성하는 직선으로 두고 평균 P 가 C 로의 사영이라 하는데, 예시 'W = V일 때'의 '항등사상 i_V 는 늘 불변 벡터이고 V 가 기약이면 불변 벡터는 그 스칼라배뿐이다'와 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다. 표현과 그 차원, 영표현, $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], 자명한 표현은 [[representation-examples|표현의 예]]의 (1), 불변 벡터의 공간 $V^G$는 [[subrepresentation|부분표현]], 얽힘 사상과 표현의 동형사상은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $\mathbb{C}^G$의 원소의 점마다의 곱 $f_1 f_2$와 켤레 $\overline{f}$는 [[linear-characters|1차원 지표]]의 것이다. $L(V, W)$와 그 연산, 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 쌍대공간 $V^\vee = L(V, \mathbb{C})$는 [[dual-space|쌍대공간과 쌍대기저]], 동형사상 $\kappa_{V,W} : V^\vee \otimes W \to L(V, W)$는 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (1)의 것이고, 모두 $F = \mathbb{C}$로 둔 것이다. 쌍대 표현 $(V^\vee, \rho^\vee)$는 [[dual-representation|쌍대 표현]], 표현의 텐서곱은 [[tensor-product-of-representations|표현의 텐서곱]]의 것이다.

**선형사상 공간 위의 표현.** $g \in G$에 대하여, $T \in L(V, W)$에서의 값이 $\rho'(g) \circ T \circ \rho(g^{-1})$인 함수 $L(V, W) \to L(V, W)$를 $L(\rho, \rho')(g)$로 쓴다. 곧
$$
\begin{aligned}
&L(\rho, \rho')(g)(T) \\
&\quad = \rho'(g) \circ T \circ \rho(g^{-1})
\end{aligned}
$$
이다. 아래 (1)에 의해 표현인 $(L(V, W), L(\rho, \rho'))$을 $(V, \rho)$에서 $(W, \rho')$으로의 **선형사상 공간 위의 표현**이라 한다. 기호 $L(\rho, \rho')$은 $G$ 위의 함수의 이름이고, 공간 $L(V, W)$ 자체나 얽힘 사상 전체의 집합을 뜻하지 않는다.

다음이 성립한다.

1. (표현) 모든 $g \in G$에서 $L(\rho, \rho')(g)$는 선형사상이다. 모든 $g, h \in G$에서
   $$
   \begin{aligned}
   &L(\rho, \rho')(gh) \\
   &\quad = L(\rho, \rho')(g) \\
   &\qquad \circ L(\rho, \rho')(h)
   \end{aligned}
   $$
   이고 $L(\rho, \rho')(e) = i_{L(V, W)}$이다. 모든 $g$에서 $L(\rho, \rho')(g) \in GL(L(V, W))$이고 그 역함수는 $L(\rho, \rho')(g^{-1})$이다. 따라서 $(L(V, W), L(\rho, \rho'))$은 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$이다.
2. (불변 벡터는 얽힘 사상이다) $T \in L(V, W)$가 이 표현의 불변 벡터인 것은 정확히 $T$가 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상일 때이다. 곧 이 표현의 불변 벡터의 공간 $L(V, W)^G$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합이다.
3. (지표) 이 표현의 지표를 $\chi$라 하면 모든 $g \in G$에서
   $$
   \begin{aligned}
   \chi(g) &= \chi_W(g)\,\chi_V(g^{-1}) \\
   &= \chi_W(g)\,\overline{\chi_V(g)}
   \end{aligned}
   $$
   이다. 곧 $\chi = \chi_W\overline{\chi_V}$이다.
4. (쌍대 표현과의 텐서곱) $\kappa_{V,W}$는 $(V^\vee \otimes W, \rho^\vee \otimes \rho')$에서 $(L(V, W), L(\rho, \rho'))$으로의 표현의 동형사상이다.
5. (값이 $\mathbb{C}$인 경우) $\mathbb{C}$를 $\mathbb{C}$ 위의 $1$차원 벡터공간으로 보고 $(\mathbb{C}, \tau)$가 그 위의 자명한 표현이라 하면 $L(V, \mathbb{C}) = V^\vee$이고, 모든 $g \in G$에서 $L(\rho, \tau)(g) = \rho^\vee(g)$이다. 곧 $(V, \rho)$에서 $(\mathbb{C}, \tau)$로의 선형사상 공간 위의 표현은 $(V, \rho)$의 쌍대 표현이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$, $(W, \rho')$ be representations of $G$. Representations, dimension, the zero representation, $GL(V)$, $i_V$, trivial representations, invariant vectors $V^G$, intertwining maps and isomorphisms of representations, characters $\chi_V$, pointwise products $f_1 f_2$ and conjugates $\overline{f}$, $L(V, W)$ and its operations, the zero map $o$, the dual space $V^\vee = L(V, \mathbb{C})$, the isomorphism $\kappa_{V,W} : V^\vee \otimes W \to L(V, W)$, dual representations, and tensor products of representations are those of the corresponding entries (with $F = \mathbb{C}$).

**Representation on a space of linear maps.** For $g \in G$, let $L(\rho, \rho')(g) : L(V, W) \to L(V, W)$ send $T$ to $\rho'(g) \circ T \circ \rho(g^{-1})$. The representation $(L(V, W), L(\rho, \rho'))$ (a representation by (1) below) is called the **representation on the space of linear maps** from $(V, \rho)$ to $(W, \rho')$. The symbol $L(\rho, \rho')$ names a function on $G$; it denotes neither the space $L(V, W)$ itself nor the set of intertwining maps.

The following hold.

1. (A representation) Each $L(\rho, \rho')(g)$ is linear. For all $g, h \in G$, $L(\rho, \rho')(gh) = L(\rho, \rho')(g) \circ L(\rho, \rho')(h)$ and $L(\rho, \rho')(e) = i_{L(V, W)}$. Each $L(\rho, \rho')(g)$ lies in $GL(L(V, W))$ with inverse $L(\rho, \rho')(g^{-1})$. Hence $(L(V, W), L(\rho, \rho'))$ is a representation of $G$ of dimension $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$.
2. (Invariant vectors are intertwining maps) $T \in L(V, W)$ is an invariant vector of this representation if and only if $T$ is an intertwining map from $(V, \rho)$ to $(W, \rho')$. That is, $L(V, W)^G$ is the set of intertwining maps from $(V, \rho)$ to $(W, \rho')$.
3. (Character) The character $\chi$ of this representation satisfies $\chi(g) = \chi_W(g)\,\chi_V(g^{-1}) = \chi_W(g)\,\overline{\chi_V(g)}$ for all $g \in G$; that is, $\chi = \chi_W\overline{\chi_V}$.
4. (Tensor product with the dual) $\kappa_{V,W}$ is an isomorphism of representations from $(V^\vee \otimes W, \rho^\vee \otimes \rho')$ to $(L(V, W), L(\rho, \rho'))$.
5. (Values in $\mathbb{C}$) Regard $\mathbb{C}$ as a one-dimensional vector space over $\mathbb{C}$ and let $(\mathbb{C}, \tau)$ be the trivial representation on it. Then $L(V, \mathbb{C}) = V^\vee$ and $L(\rho, \tau)(g) = \rho^\vee(g)$ for all $g \in G$; that is, the representation on the space of linear maps from $(V, \rho)$ to $(\mathbb{C}, \tau)$ is the dual representation of $(V, \rho)$.
:::

## 직관

$G$가 $V$와 $W$에 작용하면 선형사상 $T : V \to W$도 움직일 수 있습니다. 옮긴 사상 $g \cdot T$는 "옮긴 벡터를 옮긴 상으로 보내는" 사상, 곧 $(g \cdot T)(\rho(g)v) = \rho'(g)(Tv)$여야 합니다. $v$ 자리에 $\rho(g^{-1})v$를 넣으면 정의의 $\rho'(g) \circ T \circ \rho(g^{-1})$이 나옵니다. 오른쪽에 역원이 붙는 것은 쌍대 표현에서와 같은 까닭입니다.

$T$가 모든 $g$로 움직이지 않는다는 것은 $\rho'(g) \circ T = T \circ \rho(g)$, 곧 $T$가 얽힘 사상이라는 것입니다((2)). 그래서 얽힘 사상의 공간은 한 표현의 불변 벡터의 공간이 되고, 불변 벡터의 공간의 차원을 지표의 평균으로 주는 정리를 쓸 수 있습니다. 이 표현의 지표는 $\chi_W$와 $\chi_V$의 켤레의 곱이고((3)), 다음 항목 [[dimension-of-intertwining-maps|얽힘 사상의 공간의 차원]]이 이것을 평균 내어 얽힘 사상의 공간의 차원을 지표의 내적으로 적습니다.

## 증명

:::idea
(1)은 군의 표현의 곱의 성질을 양쪽에 쓰는 것이고, 선형성과 (3)의 대각합은 양쪽에서 곱하는 사상의 대각합 공식에서 나옵니다. (2)는 정의를 풀어 오른쪽에 $\rho(g)$를 합성하는 것입니다. (4)는 $\kappa_{V,W}$가 선형사상의 텐서곱과 맞물린다는 등식을 $P = \rho(g^{-1})$, $Q = \rho'(g)$에 쓰는 것입니다.
:::

:::proof
**1의 증명.** $g \in G$라 하자. [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (5)를 $P = \rho(g^{-1})$, $Q = \rho'(g)$에 쓰면 $L(\rho, \rho')(g)$는 선형사상이다. $g, h \in G$이면 [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho'(gh) = \rho'(g) \circ \rho'(h)$이고 $\rho((gh)^{-1}) = \rho(h^{-1}g^{-1}) = \rho(h^{-1}) \circ \rho(g^{-1})$이므로, 모든 $T \in L(V, W)$에서 합성의 결합법칙에 의해
$$
\begin{aligned}
&L(\rho, \rho')(gh)(T) \\
&\quad = \rho'(g) \circ \bigl(\rho'(h) \circ T \circ \rho(h^{-1})\bigr) \\
&\qquad \circ \rho(g^{-1}) \\
&\quad = L(\rho, \rho')(g)\bigl( \\
&\qquad\quad L(\rho, \rho')(h)(T)\bigr)
\end{aligned}
$$
이다. 또 $\rho'(e) = i_W$, $\rho(e) = i_V$이므로 $L(\rho, \rho')(e)(T) = T$이다. 앞의 등식을 $(g, g^{-1})$과 $(g^{-1}, g)$에 쓰면 두 합성이 모두 $i_{L(V, W)}$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $L(\rho, \rho')(g) \in GL(L(V, W))$이고 그 역함수는 $L(\rho, \rho')(g^{-1})$이다. 따라서 $L(\rho, \rho')$은 군 준동형 $G \to GL(L(V, W))$이다. [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 $L(V, W)$는 유한차원이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$이다.

**2의 증명.** $T \in L(V, W)$라 하자. $T$가 불변 벡터라는 것은 모든 $g \in G$에서 $\rho'(g) \circ T \circ \rho(g^{-1}) = T$라는 것이다. 이 등식의 양쪽 오른쪽에 $\rho(g)$를 합성하면 $\rho(g^{-1}) \circ \rho(g) = \rho(e) = i_V$이므로 $\rho'(g) \circ T = T \circ \rho(g)$를 얻는다. 거꾸로 $\rho'(g) \circ T = T \circ \rho(g)$의 양쪽 오른쪽에 $\rho(g^{-1})$을 합성하면 $\rho'(g) \circ T \circ \rho(g^{-1}) = T$를 얻는다. 따라서 $T$가 불변 벡터인 것은 정확히 모든 $g$에서 $T \circ \rho(g) = \rho'(g) \circ T$일 때, 곧 [[intertwining-map|얽힘 사상과 표현의 동형]]의 정의에 의해 $T$가 얽힘 사상일 때이다.

**3의 증명.** $g \in G$라 하자. 텐서곱과 선형사상의 공간의 (5)를 $P = \rho(g^{-1})$, $Q = \rho'(g)$에 쓰면 $\chi(g) = \operatorname{tr} \rho(g^{-1}) \cdot \operatorname{tr} \rho'(g) = \chi_V(g^{-1})\chi_W(g)$이다. [[character-of-inverse|역원에서의 지표의 값]]의 (1)에 의해 $\chi_V(g^{-1}) = \overline{\chi_V(g)}$이다.

**4의 증명.** 텐서곱과 선형사상의 공간의 (1)의 (iii)에 의해 $\kappa_{V,W}$는 동형사상이다. $g \in G$라 하자. [[dual-representation|쌍대 표현]]의 정의에 의해 $\rho^\vee(g) = \rho(g^{-1})^\vee$이므로 [[tensor-product-of-representations|표현의 텐서곱]]의 정의에 의해 $(\rho^\vee \otimes \rho')(g) = \rho(g^{-1})^\vee \otimes \rho'(g)$이다. 텐서곱과 선형사상의 공간의 (4)를 $V_1 = V$, $W_1 = W$, $P = \rho(g^{-1})$, $Q = \rho'(g)$에 쓰면 모든 $B \in V^\vee \otimes W$에서
$$
\begin{aligned}
&\kappa_{V,W}\bigl((\rho^\vee \otimes \rho')(g)(B)\bigr) \\
&\quad = \rho'(g) \circ \kappa_{V,W}(B) \circ \rho(g^{-1}) \\
&\quad = L(\rho, \rho')(g)\bigl(\kappa_{V,W}(B)\bigr)
\end{aligned}
$$
이다. 곧 $\kappa_{V,W} \circ (\rho^\vee \otimes \rho')(g) = L(\rho, \rho')(g) \circ \kappa_{V,W}$이므로 $\kappa_{V,W}$는 얽힘 사상이고, 전단사이므로 표현의 동형사상이다.

**5의 증명.** 쌍대공간과 쌍대기저의 정의에 의해 $V^\vee = L(V, \mathbb{C})$이다. 자명한 표현이므로 $\tau(g) = i_{\mathbb{C}}$이고, 모든 $f \in V^\vee$에서 $L(\rho, \tau)(g)(f) = i_{\mathbb{C}} \circ f \circ \rho(g^{-1}) = f \circ \rho(g^{-1})$이다. [[dual-map|쌍대사상]]의 정의에 의해 이것은 $\rho(g^{-1})^\vee(f) = \rho^\vee(g)(f)$이다.
:::

## 예시와 반례

:::example[$W = V$일 때]
$(W, \rho') = (V, \rho)$이면 $L(\rho, \rho)(g)$는 $T$를 $\rho(g) \circ T \circ \rho(g)^{-1}$로 보낸다. $i_V$는 늘 불변 벡터이다. (3)에 의해 지표는 모든 $g$에서 $\chi_V(g)\overline{\chi_V(g)}$이다. $(V, \rho)$가 기약이면 (2)와 [[schur-lemma|슈어 보조정리]]의 (3)에 의해 불변 벡터의 공간은 $\{\lambda\,i_V : \lambda \in \mathbb{C}\}$이고 $1$차원이다. 실제로 [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]의 (1)에 의해 그 차원은 $\frac{1}{|G|}\sum_{g \in G} \chi_V(g)\overline{\chi_V(g)} = \langle \chi_V, \chi_V \rangle_G$이고, 기약이면 이것이 $1$입니다.
:::

:::example[두 $1$차원 표현 사이]
$\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W = 1$이고 두 표현이 정하는 준동형이 $\lambda$, $\lambda'$이라 하자([[representation-examples|표현의 예]]의 (2)의 (ii)). 모든 $T \in L(V, W)$에서 $L(\rho, \rho')(g)(T) = \lambda'(g)T\lambda(g)^{-1} = \lambda'(g)\overline{\lambda(g)}\,T$이다(마지막은 [[linear-characters|1차원 지표]]의 (4)). 따라서 $L(V, W)$는 $1$차원 지표 $\lambda'\overline{\lambda}$가 정하는 $1$차원 표현이다. $\lambda = \lambda'$이면 [[linear-characters|1차원 지표]]의 (5)에 의해 $\lambda\overline{\lambda} = u_G$이므로 자명한 표현이고, (2)에 의해 모든 $T$가 얽힘 사상이다. $\lambda \ne \lambda'$이면 $\lambda(g) \ne \lambda'(g)$인 $g$에서 $\lambda'(g)\overline{\lambda(g)} \ne \lambda(g)\overline{\lambda(g)} = 1$이므로 불변 벡터는 $o$뿐이고, 얽힘 사상도 $o$뿐이다.
:::

## 확인 질문

:::check[$V = \{0_V\}$이면 이 표현은 무엇인가?]
$L(V, W)$의 원소는 영사상 $o$ 하나뿐이므로 (1)에 의해 차원이 $0 \cdot \dim_{\mathbb{C}} W = 0$인 영표현이다. 그 유일한 원소 $o$는 얽힘 사상이고 불변 벡터이므로 (2)와 맞는다.
:::

:::check[정의에서 $\rho(g^{-1})$ 대신 $\rho(g)$를 오른쪽에 두면 무엇이 깨지는가?]
$g$에서의 값을 "$T$를 $\rho'(g) \circ T \circ \rho(g)$로 보내는 사상"으로 두면, $gh$에서의 값은 $T$를 $\rho'(g) \circ \rho'(h) \circ T \circ \rho(g) \circ \rho(h)$로 보내는데, $g$에서의 값과 $h$에서의 값을 합성한 사상은 $T$를 $\rho'(g) \circ \rho'(h) \circ T \circ \rho(h) \circ \rho(g)$로 보낸다. 오른쪽에서 곱의 순서가 뒤집힌다. 예를 들어 $W = \mathbb{C}$ 위의 자명한 표현이면 이 함수는 $g$를 $\rho(g)^\vee$로 보내는 함수이고, [[dual-representation|쌍대 표현]]의 반례 '역원 없이 쌍대사상을 취하면 준동형이 아닌 예'에서 $S_3$의 순열 표현에 대해 이것이 준동형이 아님을 보았다.
:::
