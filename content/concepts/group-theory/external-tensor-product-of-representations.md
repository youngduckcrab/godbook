---
title: 직곱 위의 외부 텐서곱
title_en: External Tensor Product of Representations
aliases: [외부 텐서곱, 직곱의 표현, 두 군의 표현의 텐서곱, external tensor product, outer tensor product, representation of a direct product]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 표현 (V, ρ) 와 유한군 G′ 의 표현 (V′, ρ′) 에서, (g, g′) 을 선형사상의 텐서곱 ρ(g) ⊗ ρ′(g′) 으로 보내는 함수로 직곱 G × G′ 의 V ⊗ V′ 위의 표현을 만든다. 그 지표의 (g, g′) 에서의 값은 두 지표의 값의 곱이다. 외부 텐서곱은 동형을 지키고, G′ = G 이면 대각 준동형을 따라 끌어올린 것이 같은 군의 텐서곱 표현이다.
requires: [group, group-homomorphism, homomorphism-kernel-and-image, external-direct-product, number-groups, roots-of-unity, complex-field, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, tensor-product-of-vector-spaces, tensor-product-of-linear-maps, representation-of-a-group, representation-examples, intertwining-map, character-of-a-representation, linear-characters, tensor-product-of-representations, irreducible-characters, character-table-of-s3]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.3 Characters of Direct Product, Exercise 12.16, Exercise 12.17 (p.61), Exercise 12.19 (p.62)"
    checked: original
    note: "출처 12.3절(p.61)은 G 의 표현 (ρ, V) 와 G′ 의 표현 (ρ′, V′) 에서 (ρ ⊗ ρ′)(g, g′)(Σ v ⊗ v′) = Σ ρ(g)(v) ⊗ ρ(g′)(v′) 로 G × G′ 의 V ⊗ V′ 위의 표현을 정의한다. 같은 줄의 사상 이름은 ρ × ρ′ 로, 오른쪽 둘째 인자는 ρ(g′)(v′) 로 적혀 있다(정의대로라면 ρ′(g′)(v′) 이다). Exercise 12.16 은 이것이 G × G′ 의 표현임을, Exercise 12.17 은 그 지표가 (χχ′)(g, g′) = χ(g)χ′(g′) 임을 보이게 한다. 이 항목의 정의와 (1), (2)가 이것이다. 출처는 기호 ⊗ 를 쓰고, 같은 군의 두 표현의 텐서곱(7.6절)과 같은 기호이다. 이 항목은 둘을 구별하려고 ⊠ 를 쓰고, (4)에서 두 구성의 관계를 진술한다. 예시 '두 순환군의 직곱의 1차원 지표' 는 출처가 이 절 끝(p.62)에서 아벨군을 순환군의 곱으로 쓰고 순환군의 기약 표현을 1 의 거듭제곱근으로 적어 이 구성으로 아벨군의 표현을 모두 적는 방법이라 하는 것, 그리고 Exercise 12.19(p.62)가 원소가 25 개 이하인 아벨군의 지표표를 구하게 하는 것과 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.6절 Representations of products, Theorem 4.25 (p.54); 3.9절 Computing tensor product multiplicities using character tables, Example 3.16 (p.42)"
    checked: original
    note: "출처 Theorem 4.25(p.54)는 G × H 의 기약 표현이 V_i ⊗ W_j 라고 진술하면서 V ⊗ W 를 G × H 의 표현으로 쓰고, 작용을 따로 적지 않는다. 이 항목의 정의는 그 V ⊗ W 위의 작용을 (g, h) 가 g ⊗ h 로 작용하는 것으로 적은 것이다. 예시 '같은 표현 둘의 외부 텐서곱과 텐서곱' 의 S₃ 의 2차원 기약 표현의 텐서곱은 출처 Example 3.16(p.42)의 S₃ 의 표가 C² ⊗ C² = C₊ ⊕ C₋ ⊕ C² 로 적는 것과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$와 $G'$은 유한군이고 $e$, $e'$이 각각 그 항등원이다. 직곱 $G \times G'$과 그 연산은 [[external-direct-product|외부 직곱]]의 (1)의 것이다. 표현과 그 차원, 영표현, $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], 준동형으로 끌어올린 표현은 [[representation-examples|표현의 예]]의 (5), 얽힘 사상과 표현의 동형사상, $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$와 $\chi_\rho$는 [[character-of-a-representation|표현의 지표]], 1차원 지표는 [[linear-characters|1차원 지표]], 같은 군의 두 표현의 텐서곱 $(V \otimes W, \rho \otimes \rho')$은 [[tensor-product-of-representations|표현의 텐서곱]]의 것이다. 텐서곱 $V \otimes V'$과 순수 텐서 $v \otimes v'$은 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]], 선형사상의 텐서곱 $P \otimes Q$는 [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 것이고, 모두 $F = \mathbb{C}$로 둔 것이다.

**외부 텐서곱.** $(V, \rho)$가 $G$의 표현이고 $(V', \rho')$이 $G'$의 표현이면, $(g, g') \in G \times G'$에서의 값이 선형사상의 텐서곱 $\rho(g) \otimes \rho'(g')$인 함수 $G \times G' \to L(V \otimes V', V \otimes V')$을 $\rho \boxtimes \rho'$으로 쓴다. 곧 모든 $(g, g') \in G \times G'$, $v \in V$, $v' \in V'$에서
$$
\begin{aligned}
&(\rho \boxtimes \rho')(g, g')(v \otimes v') \\
&\quad = \rho(g)v \otimes \rho'(g')v'
\end{aligned}
$$
이다. 아래 (1)에 의해 $G \times G'$의 표현인 $(V \otimes V', \rho \boxtimes \rho')$을 두 표현의 **외부 텐서곱**(external tensor product)이라 하고, 그 지표를 $\chi_{\rho \boxtimes \rho'}$으로 쓴다. 공간은 같은 군의 텐서곱과 같은 $V \otimes V'$이지만 군이 $G \times G'$이므로 함수 이름에 $\boxtimes$를 쓴다.

**함수의 외부 곱.** $f \in \mathbb{C}^G$이고 $f' \in \mathbb{C}^{G'}$이면, $(g, g')$에서의 값이 $f(g)f'(g')$인 함수 $G \times G' \to \mathbb{C}$를 $f \boxtimes f' \in \mathbb{C}^{G \times G'}$으로 쓴다.

다음이 성립한다. $(V, \rho)$는 $G$의 표현이고 $(V', \rho')$은 $G'$의 표현이다.

1. (표현) 모든 $(g_1, g_1'), (g_2, g_2') \in G \times G'$에서
   $$
   \begin{aligned}
   &(\rho \boxtimes \rho')(g_1g_2, g_1'g_2') \\
   &\quad = (\rho \boxtimes \rho')(g_1, g_1') \\
   &\qquad \circ (\rho \boxtimes \rho')(g_2, g_2')
   \end{aligned}
   $$
   이고 $(\rho \boxtimes \rho')(e, e') = i_{V \otimes V'}$이다. 모든 $(g, g')$에서 $(\rho \boxtimes \rho')(g, g') \in GL(V \otimes V')$이고 그 역함수는 $(\rho \boxtimes \rho')(g^{-1}, g'^{-1})$이다. 따라서 $(V \otimes V', \rho \boxtimes \rho')$은 $G \times G'$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} V'$이다. $V = \{0_V\}$이거나 $V' = \{0_{V'}\}$이면 이것은 영표현이다.
2. (지표) $\chi_{\rho \boxtimes \rho'} = \chi_V \boxtimes \chi_{V'}$이다. 곧 모든 $(g, g') \in G \times G'$에서 $\chi_{\rho \boxtimes \rho'}(g, g') = \chi_V(g)\chi_{V'}(g')$이다.
3. (동형을 지킨다) $(W, \sigma)$가 $G$의 표현이고 $(W', \sigma')$이 $G'$의 표현이며 $R : V \to W$와 $S : V' \to W'$이 표현의 동형사상이면, $R \otimes S$는 $(V \otimes V', \rho \boxtimes \rho')$에서 $(W \otimes W', \sigma \boxtimes \sigma')$으로의 표현의 동형사상이다. 따라서 $(V, \rho) \cong (W, \sigma)$이고 $(V', \rho') \cong (W', \sigma')$이면 두 외부 텐서곱은 $G \times G'$의 표현으로서 동형이다.
4. (같은 군의 텐서곱) $G' = G$라 하자. $g$에서의 값이 $(g, g)$인 함수를 $\Delta : G \to G \times G$로 쓴다(이 항목 안에서만 쓰는 기호이다). $\Delta$는 단사인 군 준동형이고, 모든 $g \in G$에서
   $$
   (\rho \boxtimes \rho')(\Delta(g)) = (\rho \otimes \rho')(g)
   $$
   이다. 곧 표현의 예의 (5)로 $(V \otimes V', \rho \boxtimes \rho')$을 $\Delta$를 따라 끌어올린 $G$의 표현은 텐서곱 $(V \otimes V', \rho \otimes \rho')$이다.
5. ($1$차원 지표) $\lambda$가 $G$의 1차원 지표이고 $\lambda'$이 $G'$의 1차원 지표이면 $\lambda \boxtimes \lambda'$은 $G \times G'$의 1차원 지표이다.
:::

:::english
Let $G$ and $G'$ be finite groups with identities $e$ and $e'$, and let $G \times G'$ be their direct product. Representations, their dimension, the zero representation, $GL(V)$, $i_V$, representations pulled back along homomorphisms, isomorphisms of representations and $\cong$, characters $\chi_V$ and $\chi_\rho$, one-dimensional characters, and the tensor product $(V \otimes W, \rho \otimes \rho')$ of two representations of the same group are those of the corresponding entries. The tensor product $V \otimes V'$, pure tensors $v \otimes v'$ and tensor products $P \otimes Q$ of linear maps are those of the entries on tensor products with $F = \mathbb{C}$.

**External tensor product.** If $(V, \rho)$ is a representation of $G$ and $(V', \rho')$ a representation of $G'$, we write $\rho \boxtimes \rho'$ for the function $G \times G' \to L(V \otimes V', V \otimes V')$ whose value at $(g, g')$ is the tensor product $\rho(g) \otimes \rho'(g')$ of linear maps; that is, $(\rho \boxtimes \rho')(g, g')(v \otimes v') = \rho(g)v \otimes \rho'(g')v'$. The representation $(V \otimes V', \rho \boxtimes \rho')$ of $G \times G'$ (a representation by (1) below) is called the **external tensor product** of the two representations, and its character is written $\chi_{\rho \boxtimes \rho'}$.

**External product of functions.** For $f \in \mathbb{C}^G$ and $f' \in \mathbb{C}^{G'}$, $f \boxtimes f' \in \mathbb{C}^{G \times G'}$ is the function whose value at $(g, g')$ is $f(g)f'(g')$.

The following hold, where $(V, \rho)$ is a representation of $G$ and $(V', \rho')$ a representation of $G'$.

1. (A representation) $\rho \boxtimes \rho'$ is a group homomorphism $G \times G' \to GL(V \otimes V')$: it takes products to composites, $(e, e')$ to $i_{V \otimes V'}$, and $(g^{-1}, g'^{-1})$ to the inverse of the value at $(g, g')$. Hence $(V \otimes V', \rho \boxtimes \rho')$ is a representation of $G \times G'$ of dimension $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} V'$; it is the zero representation if $V = \{0_V\}$ or $V' = \{0_{V'}\}$.
2. (Character) $\chi_{\rho \boxtimes \rho'} = \chi_V \boxtimes \chi_{V'}$; that is, $\chi_{\rho \boxtimes \rho'}(g, g') = \chi_V(g)\chi_{V'}(g')$.
3. (Preserves isomorphism) If $(W, \sigma)$ and $(W', \sigma')$ are representations of $G$ and $G'$ and $R : V \to W$, $S : V' \to W'$ are isomorphisms of representations, then $R \otimes S$ is an isomorphism of representations from $(V \otimes V', \rho \boxtimes \rho')$ to $(W \otimes W', \sigma \boxtimes \sigma')$.
4. (Tensor product over the same group) If $G' = G$, the function $\Delta : G \to G \times G$ sending $g$ to $(g, g)$ (a symbol used only in this entry) is an injective group homomorphism and $(\rho \boxtimes \rho')(\Delta(g)) = (\rho \otimes \rho')(g)$ for all $g \in G$; that is, pulling $(V \otimes V', \rho \boxtimes \rho')$ back along $\Delta$ gives the tensor product $(V \otimes V', \rho \otimes \rho')$.
5. (One-dimensional characters) If $\lambda$ and $\lambda'$ are one-dimensional characters of $G$ and $G'$, then $\lambda \boxtimes \lambda'$ is a one-dimensional character of $G \times G'$.
:::

## 직관

$G$는 $V$에, $G'$은 $V'$에 따로 작용합니다. 순서쌍 $(g, g')$은 두 작용을 한꺼번에 하는 것으로 볼 수 있고, 순수 텐서 $v \otimes v'$의 앞자리는 $g$가, 뒷자리는 $g'$이 움직이게 하는 것이 외부 텐서곱입니다. 직곱의 곱셈은 성분마다 하고 선형사상의 텐서곱의 합성도 자리마다 하므로 곱이 지켜지고((1)), 대각합은 두 대각합의 곱이므로 지표의 $(g, g')$에서의 값은 $\chi_V(g)\chi_{V'}(g')$입니다((2)).

같은 군의 텐서곱 $\rho \otimes \rho'$은 하나의 $g$가 두 자리를 함께 움직입니다. 외부 텐서곱에서 두 자리에 같은 원소 $(g, g)$만 넣으면 그것이 됩니다((4)). 그래서 외부 텐서곱이 더 많은 원소의 작용을 담고 있고, 같은 군의 텐서곱은 그 일부를 본 것입니다.

## 증명

:::idea
(1), (2), (3)은 [[tensor-product-of-representations|표현의 텐서곱]]의 (1), (2), (3)의 증명과 같은 계산입니다. 다른 점은 두 자리에 서로 다른 군의 원소가 들어간다는 것뿐이고, 직곱의 곱이 성분마다 하는 곱이라는 것을 씁니다. (4)는 두 함수의 값을 비교하면 되고, (5)는 1차원 지표의 함수 판정입니다.
:::

:::proof
**1의 증명.** $(g_1, g_1'), (g_2, g_2') \in G \times G'$이라 하자. [[external-direct-product|외부 직곱]]의 (1)에 의해 두 원소의 곱은 $(g_1g_2, g_1'g_2')$이다. [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (2)와 [[representation-of-a-group|군의 표현]]의 (1)을 $(V, \rho)$와 $(V', \rho')$에 쓰면
$$
\begin{aligned}
&(\rho(g_1) \otimes \rho'(g_1')) \\
&\qquad \circ (\rho(g_2) \otimes \rho'(g_2')) \\
&\quad = (\rho(g_1) \circ \rho(g_2)) \\
&\qquad \otimes (\rho'(g_1') \circ \rho'(g_2')) \\
&\quad = \rho(g_1g_2) \otimes \rho'(g_1'g_2')
\end{aligned}
$$
이다. 또 $\rho(e) \otimes \rho'(e') = i_V \otimes i_{V'} = i_{V \otimes V'}$이다(선형사상의 텐서곱의 (2)). 앞의 등식을 $(g_1, g_1') = (g, g')$, $(g_2, g_2') = (g^{-1}, g'^{-1})$과 그 순서를 바꾼 쌍에 쓰면 두 합성이 모두 $\rho(e) \otimes \rho'(e') = i_{V \otimes V'}$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $(\rho \boxtimes \rho')(g, g') \in GL(V \otimes V')$이고 그 역함수는 $(\rho \boxtimes \rho')(g^{-1}, g'^{-1})$이다. 따라서 $\rho \boxtimes \rho'$은 군 준동형 $G \times G' \to GL(V \otimes V')$이고, 외부 직곱의 (3)에 의해 $G \times G'$은 유한군이다. [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $V \otimes V'$은 유한차원이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} V'$이며, $V = \{0_V\}$이거나 $V' = \{0_{V'}\}$이면 $V \otimes V' = \{0\}$이므로 이것은 영표현이다. 정의의 등식은 선형사상의 텐서곱의 정의이다.

**2의 증명.** $(g, g') \in G \times G'$이라 하자. 선형사상의 텐서곱의 (6)에 의해
$$
\begin{aligned}
&\chi_{\rho \boxtimes \rho'}(g, g') \\
&\quad = \operatorname{tr}(\rho(g) \otimes \rho'(g')) \\
&\quad = \operatorname{tr} \rho(g) \cdot \operatorname{tr} \rho'(g') \\
&\quad = \chi_V(g)\chi_{V'}(g')
\end{aligned}
$$
이다.

**3의 증명.** $(g, g') \in G \times G'$이라 하자. $R$과 $S$는 얽힘 사상이므로 $R \circ \rho(g) = \sigma(g) \circ R$이고 $S \circ \rho'(g') = \sigma'(g') \circ S$이다. 선형사상의 텐서곱의 (2)를 두 번 쓰면
$$
\begin{aligned}
&(R \otimes S) \circ (\rho(g) \otimes \rho'(g')) \\
&\quad = (R \circ \rho(g)) \otimes (S \circ \rho'(g')) \\
&\quad = (\sigma(g) \circ R) \otimes (\sigma'(g') \circ S) \\
&\quad = (\sigma(g) \otimes \sigma'(g')) \circ (R \otimes S)
\end{aligned}
$$
이므로 $R \otimes S$는 $(V \otimes V', \rho \boxtimes \rho')$에서 $(W \otimes W', \sigma \boxtimes \sigma')$으로의 얽힘 사상이다. $R$과 $S$는 동형사상이므로 선형사상의 텐서곱의 (4)에 의해 $R \otimes S$도 동형사상이고, 따라서 표현의 동형사상이다.

**4의 증명.** $G' = G$이면 [[external-direct-product|외부 직곱]]의 (5)를 $\alpha = \beta = i_G$에 쓰면 $\Delta$는 군 준동형이고 그 핵은 $\{e\}$이다. 따라서 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\Delta$는 단사이다. $g \in G$이면 정의에 의해 $(\rho \boxtimes \rho')(\Delta(g)) = (\rho \boxtimes \rho')(g, g) = \rho(g) \otimes \rho'(g)$이고, 이것은 [[tensor-product-of-representations|표현의 텐서곱]]의 정의에 의해 $(\rho \otimes \rho')(g)$이다. 곧 두 함수 $(\rho \boxtimes \rho') \circ \Delta$와 $\rho \otimes \rho'$은 같고, [[representation-examples|표현의 예]]의 (5)로 끌어올린 표현 $(V \otimes V', (\rho \boxtimes \rho') \circ \Delta)$는 $(V \otimes V', \rho \otimes \rho')$이다.

**5의 증명.** [[linear-characters|1차원 지표]]의 (1)에 의해 $\lambda(e) = 1$, $\lambda'(e') = 1$이고 $\lambda$, $\lambda'$은 곱을 지킨다. 따라서 $(\lambda \boxtimes \lambda')(e, e') = 1 \cdot 1 = 1$이고, 모든 $(g_1, g_1'), (g_2, g_2')$에서
$$
\begin{aligned}
&(\lambda \boxtimes \lambda')(g_1g_2, g_1'g_2') \\
&\quad = \lambda(g_1)\lambda(g_2)\lambda'(g_1')\lambda'(g_2') \\
&\quad = (\lambda \boxtimes \lambda')(g_1, g_1') \\
&\qquad \cdot (\lambda \boxtimes \lambda')(g_2, g_2')
\end{aligned}
$$
이다(복소수의 곱은 교환법칙과 결합법칙을 만족한다). 직곱의 곱은 성분마다의 곱이므로 1차원 지표의 (1)에 의해 $\lambda \boxtimes \lambda'$은 $G \times G'$의 1차원 지표이다.
:::

## 예시와 반례

:::example[두 순환군의 직곱의 1차원 지표]
$m$, $n$이 자연수이고 $j$, $k$가 정수라 하자. [[representation-examples|표현의 예]]의 (4)의 $\lambda_j : \mathbb{Z}_m \to \mathbb{C}^{\times}$와 $\lambda_k : \mathbb{Z}_n \to \mathbb{C}^{\times}$는 1차원 지표이다([[linear-characters|1차원 지표]]의 정의). (5)에 의해 $\lambda_j \boxtimes \lambda_k$는 $\mathbb{Z}_m \times \mathbb{Z}_n$의 1차원 지표이고, 모든 정수 $a$, $b$에서
$$
\begin{aligned}
&(\lambda_j \boxtimes \lambda_k)([a], [b]) \\
&\quad = \omega_m^{aj}\,\omega_n^{bk}
\end{aligned}
$$
이다. 예를 들어 $m = n = 2$, $j = k = 1$이라 하자. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\operatorname{ord}(\omega_2) = 2$이므로 $\omega_2 \ne 1$이고, 그 (5)에 의해 $\omega_2 \in \mu_2 = \{1, -1\}$이므로 $\omega_2 = -1$이다. 따라서 값은 $([0], [0])$, $([1], [0])$, $([0], [1])$, $([1], [1])$에서 차례로 $1$, $-1$, $-1$, $1$이다.
:::

:::example[같은 표현 둘의 외부 텐서곱과 텐서곱]
[[character-table-of-s3|S₃ 의 지표표]]의 2차원 기약 지표 $\chi$를 지표로 갖는 $S_3$의 기약 표현을 $(V, \rho)$라 하자([[irreducible-characters|기약 지표 전체]]의 정의). $\chi$의 값은 켤레류 $\{i\}$, $T$, $C$에서 차례로 $2$, $0$, $-1$이다. (2)에 의해 $S_3 \times S_3$의 표현 $(V \otimes V, \rho \boxtimes \rho)$의 지표는 $(g, g')$에서 $\chi(g)\chi(g')$이고, 예를 들어 $g \in T$, $g' \in C$이면 $0 \cdot (-1) = 0$, $g, g' \in C$이면 $(-1)(-1) = 1$이다. (4)에 의해 이 표현을 대각 $\Delta$를 따라 끌어올린 것은 $S_3$의 텐서곱 $(V \otimes V, \rho \otimes \rho)$이고, 그 지표는 $g \in S_3$에서 $\chi(g)^2$, 곧 $\{i\}$, $T$, $C$에서 $4$, $0$, $1$이다.
:::

## 확인 질문

:::check[$G'$이 원소가 하나인 군이면 외부 텐서곱은 무엇인가?]
$G' = \{e'\}$이면 $(V', \rho')$의 $\rho'(e') = i_{V'}$이므로 $(\rho \boxtimes \rho')(g, e') = \rho(g) \otimes i_{V'}$이다. (2)에 의해 그 지표는 $(g, e')$에서 $\chi_V(g) \cdot \dim_{\mathbb{C}} V'$이다. 예를 들어 $V'$이 $1$차원이면 지표는 $(g, e')$에서 $\chi_V(g)$이다.
:::

:::check[$(\rho \boxtimes \rho')(g, g')$과 $(\rho \boxtimes \rho')(g', g)$는 무엇이 다른가?]
$(\rho \boxtimes \rho')(g, g')$은 첫째 성분이 $G$의 원소, 둘째 성분이 $G'$의 원소인 쌍에서만 정의된다. $G \ne G'$이면 $g' \in G$이고 $g \in G'$이라는 보장이 없으므로 $(g', g)$가 $G \times G'$의 원소라는 보장도 없고, 두 번째 식은 그럴 때 뜻이 없다. $G' = G$일 때에도 (2)에 의해 두 값의 대각합은 $\chi_V(g)\chi_{V'}(g')$과 $\chi_V(g')\chi_{V'}(g)$이고, 이 둘은 일반적으로 다르다.
:::

:::check[외부 텐서곱의 차원이 두 차원의 곱인 까닭은?]
(1)에 의해 공간이 $V \otimes V'$이고, [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $\dim_{\mathbb{C}}(V \otimes V') = \dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} V'$이기 때문이다. 공간은 같은 군의 텐서곱과 같고 작용하는 군만 다르다.
:::
