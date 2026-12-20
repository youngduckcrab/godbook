---
title: 얽힘 사상의 공간의 차원
title_en: Dimension of the Space of Intertwining Maps
aliases: [얽힘 사상의 개수, 지표의 내적과 얽힘 사상, intertwining number]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 두 표현 V, W 에서 V 에서 W 로의 얽힘 사상 전체는 유한차원 벡터공간이고, 그 차원은 지표의 내적 ⟨χ_W, χ_V⟩_G 이며 이것은 ⟨χ_V, χ_W⟩_G 와도 같다. 얽힘 사상 공간이 선형사상 공간 위의 표현의 불변 벡터의 공간이라는 것과, 불변 벡터의 공간의 차원이 지표의 평균이라는 것을 합쳐 증명한다. 방향을 바꾸어도 차원이 같고, 한쪽이 기약이면 그 차원은 기약 성분의 개수이다.
requires: [complex-field, complex-conjugate, complex-inner-product-space, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dual-space, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, character-of-a-representation, class-function, character-of-inverse, dimension-of-fixed-vectors, multiplicity-of-irreducible-representation, orthogonality-of-irreducible-characters, hom-representation, permutation-representation, character-table-of-s3, function-space-on-a-finite-set, general-linear-group-of-a-vector-space, span-and-independence-over-a-field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 과 그 증명 (p.37)"
    checked: original
    note: "출처 Theorem 3.8(p.37)은 아무 두 표현 V, W 에서 (χ_V, χ_W) = dim Hom_G(W, V) 이고, V, W 가 기약이면 이 값이 V ≅ W 일 때 1, 아닐 때 0 이라고 진술한다. 출처의 (f₁, f₂) 는 둘째 자리에 켤레를 붙이므로 이 사이트의 ⟨f₁, f₂⟩_G 와 같은 식이다. 출처의 V 와 W 를 바꾸어 적으면 이 항목의 (1)의 첫 등식 ι(d) = ⟨χ_W, χ_V⟩_G 이고, (4)가 둘째 문장이다. 출처의 증명은 χ_V(g) 와 χ_W(g) 의 켤레의 곱을 V ⊗ W* 의 지표로 보고, 평균 P = (1/|G|)Σ g 가 불변 벡터로의 사영이라 그 대각합이 dim (V ⊗ W*)^G = dim Hom_G(W, V) 라고 한다. 이 항목은 같은 길을 선형사상 공간 위의 표현의 (2), (3)과 불변 벡터의 공간의 차원의 (1)로 간다. 같은 증명의 dim Hom_G(C, V ⊗ W*) = dim (V ⊗ W*)^G 는 자명한 표현에서 나가는 얽힘 사상의 공간을 불변 벡터의 공간으로 읽는 것이고, 예시 '자명한 1차원 표현에서 나가는 얽힘 사상'과 같은 발상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.16 (p.14); 19장 Fröbenius Reciprocity, Exercise 19.3 (1) (p.88)"
    checked: original
    note: "출처(p.88)는 ⟨V₁, V₂⟩_G := dim_ℂ Hom_G(V₁, V₂) 로 두고, Exercise 19.3 (1)에서 χ₁, χ₂ 가 V₁, V₂ 의 지표이면 ⟨χ₁, χ₂⟩ = ⟨V₁, V₂⟩ 를 보이게 한다. 이 항목의 (1)의 둘째 등식 ι(d) = ⟨χ_V, χ_W⟩_G 가 이것이다. Example 2.16(p.14)은 순열 표현에서 W = ⟨(1, 1, …, 1)⟩ 이 불변 부분공간이라 적는데, 예시 'S₃의 순열 표현에서 자신으로' 의 N 은 모든 e_x 를 이 직선의 벡터 e_1 + e_2 + e_3 로 보내는 얽힘 사상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 얽힘 사상과 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)의 것이다. $L(V, W)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]에서 $F = \mathbb{C}$로 둔 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

[[intertwining-map|얽힘 사상과 표현의 동형]]의 (1)에 의해 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합은 $L(V, W)$의 부분공간이다. 이 사이트는 이 공간에 기호를 두지 않는다. 다음이 성립한다.

1. (차원은 지표의 내적이다) $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합은 유한차원이다. 그 차원을 $d$라 하면
   $$
   \begin{aligned}
   \iota(d) &= \langle \chi_W, \chi_V \rangle_G \\
   &= \langle \chi_V, \chi_W \rangle_G \\
   &= \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1})
   \end{aligned}
   $$
   이다. 곧 읽는 약속으로 $d = \langle \chi_V, \chi_W \rangle_G$이다.
2. (방향을 바꾸어도 같다) $(W, \rho')$에서 $(V, \rho)$로의 얽힘 사상 전체의 집합의 차원도 $d$이다.
3. (한쪽이 기약) $(W, \rho')$이 기약 표현이면 $d$는 $(V, \rho)$에서 $(W, \rho')$의 기약 성분의 개수이다. $(V, \rho)$가 기약 표현이면 $d$는 $(W, \rho')$에서 $(V, \rho)$의 기약 성분의 개수이다.
4. (두 기약 표현) $(V, \rho)$와 $(W, \rho')$이 모두 기약 표현이면, $(V, \rho) \cong (W, \rho')$일 때 $d = 1$이고 아닐 때 $d = 0$이다.
:::

:::english
Let $G$ be a finite group and $(V, \rho)$, $(W, \rho')$ representations of $G$. Representations, intertwining maps, isomorphism $\cong$, irreducible representations, characters $\chi_V$, the inner product $\langle \cdot, \cdot \rangle_G$, multiplicities, and $L(V, W)$ (with $F = \mathbb{C}$) are those of the corresponding entries; real numbers in complex positions follow the reading convention of the entry on the complex field.

The set of intertwining maps from $(V, \rho)$ to $(W, \rho')$ is a subspace of $L(V, W)$; this site gives it no symbol. The following hold.

1. (The dimension is an inner product of characters) The set of intertwining maps from $(V, \rho)$ to $(W, \rho')$ is finite-dimensional. If $d$ is its dimension, then
   $$
   \begin{aligned}
   \iota(d) &= \langle \chi_W, \chi_V \rangle_G \\
   &= \langle \chi_V, \chi_W \rangle_G \\
   &= \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1}).
   \end{aligned}
   $$
   With the reading convention, $d = \langle \chi_V, \chi_W \rangle_G$.
2. (Reversing the direction) The set of intertwining maps from $(W, \rho')$ to $(V, \rho)$ also has dimension $d$.
3. (One side irreducible) If $(W, \rho')$ is irreducible, then $d$ is the multiplicity of $(W, \rho')$ in $(V, \rho)$. If $(V, \rho)$ is irreducible, then $d$ is the multiplicity of $(V, \rho)$ in $(W, \rho')$.
4. (Two irreducible representations) If $(V, \rho)$ and $(W, \rho')$ are both irreducible, then $d = 1$ if $(V, \rho) \cong (W, \rho')$ and $d = 0$ otherwise.
:::

## 직관

얽힘 사상은 "$G$가 움직여도 변하지 않는 선형사상"입니다. [[hom-representation|선형사상 공간 위의 표현]]에서 $G$가 $L(V, W)$에 작용하게 하면, 얽힘 사상의 공간은 정확히 그 작용의 불변 벡터의 공간입니다. 그리고 [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]은 지표의 평균으로 계산됩니다. 이 표현의 지표는 $\chi_W\overline{\chi_V}$이므로 그 평균이 곧 내적 $\langle \chi_W, \chi_V \rangle_G$입니다.

내적은 켤레대칭이라 순서를 바꾸면 켤레가 되지만, 차원은 실수이므로 켤레를 해도 그대로입니다. 그래서 두 순서의 내적이 같고, $V$에서 $W$로의 얽힘 사상과 $W$에서 $V$로의 얽힘 사상의 공간도 차원이 같습니다((2)). 앞 강의는 지표의 직교 관계를 행렬 성분으로 증명하고 기약 성분의 개수를 그것으로 셌는데, 이 정리는 그 두 사실을 얽힘 사상의 공간이라는 하나의 대상으로 다시 읽게 해 줍니다((3), (4)).

## 증명

:::idea
선형사상 공간 위의 표현의 (2)로 얽힘 사상의 공간을 불변 벡터의 공간으로 바꾸고, 불변 벡터의 공간의 차원의 (1)과 선형사상 공간 위의 표현의 (3)으로 그 차원을 지표의 평균으로 적습니다. 두 순서의 내적이 같다는 것은 내적의 켤레대칭과 $\iota(d)$가 실수라는 것입니다. (3)과 (4)는 이미 아는 정리에 (1)을 대입합니다.
:::

:::proof
**1의 증명.** [[hom-representation|선형사상 공간 위의 표현]]의 (1)에 의해 $(L(V, W), L(\rho, \rho'))$은 $G$의 표현이고, 그 (2)에 의해 이 표현의 불변 벡터의 공간 $L(V, W)^G$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합이다. 이 표현의 지표를 $\chi$라 하자. [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]의 (1)을 이 표현에 쓰고 선형사상 공간 위의 표현의 (3)을 쓰면
$$
\begin{aligned}
\iota(d) &= \frac{1}{|G|} \sum_{g \in G} \chi(g) \\
&= \frac{1}{|G|} \sum_{g \in G} \chi_W(g)\,\overline{\chi_V(g)} \\
&= \langle \chi_W, \chi_V \rangle_G
\end{aligned}
$$
이다. 마지막 등호는 [[class-function|류함수와 그 내적]]의 내적의 정의이다. 특히 $L(V, W)^G$는 표현의 공간 $L(V, W)$의 부분공간이고 그 차원 $d$가 위에서 쓰였으므로 유한차원이다. 류함수와 그 내적의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$ 위의 복소 내적이므로 [[complex-inner-product-space|복소 내적공간]]의 조건 (i)에 의해 $\langle \chi_V, \chi_W \rangle_G = \overline{\langle \chi_W, \chi_V \rangle_G} = \overline{\iota(d)}$이고, $\iota(d)$는 실수인 복소수이므로 [[complex-conjugate|켤레복소수]]에 의해 이것은 $\iota(d)$이다. 마지막 식은 [[character-of-inverse|역원에서의 지표의 값]]의 (3)이다.

**2의 증명.** (1)을 $(V, \rho)$와 $(W, \rho')$의 자리를 바꾸어 쓰면, $(W, \rho')$에서 $(V, \rho)$로의 얽힘 사상 전체의 집합의 차원 $d'$은 $\iota(d') = \langle \chi_V, \chi_W \rangle_G$를 만족한다. (1)에 의해 이것은 $\iota(d)$이고, $\iota$는 단사이므로 $d' = d$이다.

**3의 증명.** $(W, \rho')$이 기약이고 $m$이 $(V, \rho)$에서 $(W, \rho')$의 기약 성분의 개수라 하자. [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)를 $(U, \sigma) = (W, \rho')$에 쓰면 $\langle \chi_V, \chi_W \rangle_G = \iota(m)$이고, (1)에 의해 이것은 $\iota(d)$이므로 $d = m$이다. $(V, \rho)$가 기약이면 같은 정리를 $(W, \rho')$과 $(U, \sigma) = (V, \rho)$에 써서 $\langle \chi_W, \chi_V \rangle_G = \iota(m')$을 얻고, (1)에 의해 $m' = d$이다.

**4의 증명.** [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (2)와 (3)에 의해 $\langle \chi_V, \chi_W \rangle_G$는 $(V, \rho) \cong (W, \rho')$일 때 $1$이고 아닐 때 $0$이다. (1)에 의해 이것이 $\iota(d)$이다.
:::

## 예시와 반례

:::example[자명한 $1$차원 표현에서 나가는 얽힘 사상]
$(V, \rho)$가 $\mathbb{C}^1$ 위의 자명한 표현이면 그 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 $u_G$이다. (1)에 의해 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상의 공간의 차원은 $\langle \chi_W, u_G \rangle_G$이고, [[dimension-of-fixed-vectors|불변 벡터의 공간의 차원]]의 (1)에 의해 이것은 $\dim_{\mathbb{C}} W^G$이다. 실제로 $T : \mathbb{C}^1 \to W$가 얽힘 사상이라는 것은 모든 $g$에서 $\rho'(g)T = T\rho(g) = T$라는 것이고, $\mathbb{C}^1$의 원소는 $c e_1$ 꼴이므로 이것은 $\rho'(g)(Te_1) = Te_1$, 곧 $Te_1 \in W^G$와 같습니다.
:::

:::example[$S_3$의 순열 표현에서 자신으로]
$X = \{1, 2, 3\}$이고 $(\mathbb{C}^X, \rho_X)$가 $S_3$의 [[permutation-representation|순열 표현]]이라 하자. 그 (2)에 의해 지표의 값은 고정점의 개수이므로 [[character-table-of-s3|S₃ 의 지표표]]의 켤레류 $\{i\}$, $T$, $C$에서 차례로 $3$, $1$, $0$이다. 원소의 개수가 $1$, $3$, $2$이므로 (1)과 류함수와 그 내적의 (5)에 의해 $\rho_X$에서 $\rho_X$로의 얽힘 사상의 공간의 차원은
$$
\frac{1}{6}(1 \cdot 9 + 3 \cdot 1 + 2 \cdot 0) = 2
$$
이다. $i_{\mathbb{C}^X}$는 얽힘 사상이다. 모든 $x$에서 $e_x$를 $e_1 + e_2 + e_3$로 보내는 선형사상 $N$([[dual-space|쌍대공간과 쌍대기저]]의 (1))도 얽힘 사상이다. 순열 표현의 (6)에 의해 $\rho_X(\sigma)e_x = e_{\sigma(x)}$이고 $\sigma$는 전단사이므로 $\rho_X(\sigma)(e_1 + e_2 + e_3) = e_1 + e_2 + e_3$이고, 따라서 $N \circ \rho_X(\sigma)$와 $\rho_X(\sigma) \circ N$은 모든 $e_x$를 $e_1 + e_2 + e_3$로 보내 같은 사상이다. $N e_1 = e_1 + e_2 + e_3$는 $e_1$의 스칼라배가 아니므로 $N$은 $i_{\mathbb{C}^X}$의 스칼라배가 아니고, 두 사상은 모두 $o$가 아니므로 일차독립이다. 차원이 $2$이므로 이 둘이 얽힘 사상의 공간의 기저이다.
:::

## 확인 질문

:::check[$V = \{0_V\}$이면 $d$는 무엇인가?]
$L(V, W)$의 원소는 영사상 $o$뿐이고 그것은 얽힘 사상이므로 얽힘 사상의 공간은 $\{o\}$이고 $d = 0$이다. $\chi_V$의 모든 값이 $0$이므로 $\langle \chi_V, \chi_W \rangle_G = 0$이고 (1)과 맞는다.
:::

:::check[$d$가 $V$나 $W$를 동형인 표현으로 바꾸어도 그대로인 까닭을 (1)로 말하면?]
[[character-of-a-representation|표현의 지표]]의 (3)에 의해 동형인 표현의 지표는 같으므로 (1)의 오른쪽이 그대로이고, 따라서 $d$도 그대로이다.
:::

:::check[(2)가 말하는 두 공간은 서로 같은 집합인가?]
꼭 그렇지는 않다. 하나는 $L(V, W)$의 부분공간이고 다른 하나는 $L(W, V)$의 부분공간이다. $(W, \rho') = (V, \rho)$이면 두 공간은 같은 집합이다. (2)는 두 공간의 차원이 같다는 것만 말하고, 두 공간 사이의 특정한 대응을 주지 않는다.
:::
