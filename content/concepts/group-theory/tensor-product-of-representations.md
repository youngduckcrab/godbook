---
title: 표현의 텐서곱
title_en: Tensor Product of Representations
aliases: [텐서곱 표현, 두 표현의 텐서곱, tensor product of representations, tensor product representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 두 표현 (V, ρ), (W, ρ′) 에서, g 를 선형사상의 텐서곱 ρ(g) ⊗ ρ′(g) 로 보내는 함수로 V ⊗ W 위의 표현을 만든다. 그 지표는 두 지표의 점마다의 곱이다. 텐서곱은 동형을 지키고, 두 자리를 바꾸어도, 묶는 순서를 바꾸어도 동형이며, 직합에 분배되고, 1차원 표현과의 텐서곱은 그 1차원 지표를 곱한 표현과 동형이고, 쌍대를 취하는 것과 바뀐다.
requires: [group, group-homomorphism, complex-field, complex-conjugate, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, trace-of-linear-map-over-a-field, function-space-on-a-finite-set, tensor-product-of-vector-spaces, universal-property-of-tensor-product, tensor-product-of-linear-maps, tensor-product-and-linear-maps, representation-of-a-group, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, character-of-a-representation, class-function, character-determines-representation, irreducibility-criterion, linear-characters, twisting-by-a-linear-character, dual-representation, irreducible-characters, character-table-of-s3, number-groups, roots-of-unity, power-of-a-complex-number]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.4절 Duals and tensor products of representations (p.37); 3.8절 Character tables, examples, S₄ 의 C₃₋ 를 말하는 문단 (p.42)"
    checked: original
    note: "출처 3.4절(p.37)은 V, W 가 표현이면 V ⊗ W 도 ρ_{V⊗W}(g) = ρ_V(g) ⊗ ρ_W(g) 로 표현이고 따라서 χ_{V⊗W}(g) = χ_V(g)χ_W(g) 라고 적는다. 이 항목의 정의와 (1), (2)가 이것이다. 이 항목의 (1)은 준동형임을 선형사상의 텐서곱의 (2)의 (P₂⊗Q₂)∘(P⊗Q) = (P₂∘P)⊗(Q₂∘Q) 로 보이고, (2)는 그 (6)의 tr(P ⊗ Q) = tr P · tr Q 로 보인다. 같은 쪽은 기약 표현 V, W 의 V ⊗ W 를 기약 표현의 직합으로 나누는 것을 'An interesting problem' 이라 부른다. 3.8절(p.42)은 S₄ 의 C₃₋ 의 지표를 C₃₊ 의 지표에 부호 표현의 지표를 곱해 얻는데, 이 항목의 (6)과 같은 발상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations, Exercise 7.9, Exercise 7.10 (p.34), 절 끝 (p.35); 7.7 Decomposition of the Representation V ⊗ V (p.35–36); 9장, Proposition 9.9 (p.44); 12장 Examples, Example 12.10 (p.59–60); 13장 Character Table of S5 (p.63)"
    checked: original
    note: "출처 7.6절(p.34)은 (ρ ⊗ ρ′)(t)(Σ v ⊗ v′) = Σ ρ(t)(v) ⊗ ρ′(t)(v′) 로 V ⊗ V′ 위의 표현을 정의하고, Exercise 7.9 는 그 행렬을, Exercise 7.10 은 지표가 χχ′ 임을 보이게 한다. 이 항목의 정의와 (1), (2)가 이것이다. 7.6절 끝(p.35)은 기약 표현에서 시작해도 'the above-constructed representations need not be irreducible (for example V ⊗ V given above)' 라고 적는다. 7.7절 첫머리(p.35–36)는 같은 정의를 다시 적고 'even if ρ and ρ′ are irreducible ρ ⊗ ρ′ need not be irreducible' 라고 적으며 V ⊗ V 를 예로 든다. 반례 '기약 표현 둘의 텐서곱이 기약이 아닌 예' 가 이것을 S₃ 의 2차원 기약 표현에서 지표로 확인한 것이다. Proposition 9.9 (2)(p.44)는 텐서곱 표현의 지표가 두 지표의 곱이라고 다시 진술하고 증명을 'a simple exercise involving matrices' 라고만 한다. Example 12.10(p.59–60)은 S₄ 의 χ₄ = χ₃·χ₂ 를 'Perm ⊗ sgn' 의 지표로 얻고, 13장(p.63)은 S₅ 의 sgn⊗V 의 지표 χ₂χ₃ 의 내적이 1 이라서 기약이라고 적는다. 이 둘은 이 항목의 (6)과 확인 질문 '(V, ρ)가 기약이고 (W, ρ′)이 1차원이면 V ⊗ W는 기약인가?'와 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원, 영표현, $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], 자명한 표현과 $1$차원 표현이 정하는 준동형 $\lambda$는 [[representation-examples|표현의 예]]의 (1), (2)의 (ii), 얽힘 사상과 표현의 동형사상, $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 열의 직합은 [[direct-sum-of-representations|표현의 직합]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $\mathbb{C}^G$의 원소의 점마다의 곱 $f_1 f_2$와 켤레 $\overline{f}$, 1차원 지표, $u_G$는 [[linear-characters|1차원 지표]], 1차원 지표를 곱한 표현 $(V, \lambda\rho)$는 [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]], 쌍대 표현 $(V^\vee, \rho^\vee)$는 [[dual-representation|쌍대 표현]]의 것이다. 텐서곱 $V \otimes W$와 순수 텐서 $v \otimes w$는 [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]], 선형사상의 텐서곱 $P \otimes Q$는 [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]], 자리 바꾸기 $s_{V,W}$는 [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)의 것이고, 모두 $F = \mathbb{C}$로 둔 것이다.

**표현의 텐서곱.** $(V, \rho)$와 $(W, \rho')$이 $G$의 표현이면, $g \in G$에서의 값이 선형사상의 텐서곱 $\rho(g) \otimes \rho'(g)$인 함수 $G \to L(V \otimes W, V \otimes W)$를 $\rho \otimes \rho'$으로 쓴다. 곧 모든 $g \in G$, $v \in V$, $w \in W$에서
$$
\begin{aligned}
&(\rho \otimes \rho')(g)(v \otimes w) \\
&\quad = \rho(g)v \otimes \rho'(g)w
\end{aligned}
$$
이다. 아래 (1)에 의해 표현인 $(V \otimes W, \rho \otimes \rho')$을 두 표현의 **텐서곱**(tensor product)이라 하고, 그 지표를 $\chi_{V \otimes W}$로 쓴다. $\rho$와 $\rho'$은 $G$ 위의 함수이므로, 여기서 $\rho \otimes \rho'$은 이 함수를 뜻하고 선형사상의 텐서곱이나 순수 텐서를 뜻하지 않는다.

다음이 성립한다. $(U, \rho'')$, $(V, \rho)$, $(W, \rho')$은 $G$의 표현이다.

1. (표현) 모든 $g, h \in G$에서 $(\rho \otimes \rho')(gh) = (\rho \otimes \rho')(g) \circ (\rho \otimes \rho')(h)$이고 $(\rho \otimes \rho')(e) = i_{V \otimes W}$이다. 모든 $g$에서 $(\rho \otimes \rho')(g) \in GL(V \otimes W)$이고 그 역함수는 $(\rho \otimes \rho')(g^{-1})$이다. 따라서 $(V \otimes W, \rho \otimes \rho')$은 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$이다. $V = \{0_V\}$이거나 $W = \{0_W\}$이면 이것은 영표현이다.
2. (지표) $\chi_{V \otimes W} = \chi_V \chi_W$이다. 곧 모든 $g \in G$에서 $\chi_{V \otimes W}(g) = \chi_V(g)\chi_W(g)$이다.
3. (동형을 지킨다) $(V', \sigma)$와 $(W', \sigma')$도 $G$의 표현이고 $R : V \to V'$과 $S : W \to W'$이 표현의 동형사상이면, $R \otimes S$는 $(V \otimes W, \rho \otimes \rho')$에서 $(V' \otimes W', \sigma \otimes \sigma')$으로의 표현의 동형사상이다. 따라서 $(V, \rho) \cong (V', \sigma)$이고 $(W, \rho') \cong (W', \sigma')$이면 두 텐서곱은 표현으로서 동형이다.
4. (자리 바꾸기와 묶기)
   - (i) $s_{V,W} : V \otimes W \to W \otimes V$는 $(V \otimes W, \rho \otimes \rho')$에서 $(W \otimes V, \rho' \otimes \rho)$로의 표현의 동형사상이다.
   - (ii) $((U \otimes V) \otimes W, (\rho'' \otimes \rho) \otimes \rho')$과 $(U \otimes (V \otimes W), \rho'' \otimes (\rho \otimes \rho'))$은 표현으로서 동형이다.
5. (직합에 분배된다) $k$가 $0$ 이상인 정수이고 $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 표현의 열이면, 직합과 $(W, \rho')$의 텐서곱
   $$
   \begin{aligned}
   \Bigl(&\Bigl(\bigoplus_{i=1}^{k} V_i\Bigr) \otimes W, \\
   &\Bigl(\bigoplus_{i=1}^{k} \rho_i\Bigr) \otimes \rho'\Bigr)
   \end{aligned}
   $$
   은 텐서곱의 열의 직합 $\bigl(\bigoplus_{i=1}^{k} (V_i \otimes W), \bigoplus_{i=1}^{k} (\rho_i \otimes \rho')\bigr)$과 표현으로서 동형이다. $(W, \rho')$을 왼쪽에 둔 텐서곱에서도 같다.
6. ($1$차원 표현과의 텐서곱) $\dim_{\mathbb{C}} W = 1$이고 $\lambda$가 $(W, \rho')$이 정하는 준동형이면 $(V \otimes W, \rho \otimes \rho')$과 $(W \otimes V, \rho' \otimes \rho)$은 모두 $(V, \lambda\rho)$와 표현으로서 동형이다. 특히 $(W, \rho')$이 자명한 표현이면 두 텐서곱은 $(V, \rho)$와 표현으로서 동형이다.
7. (쌍대와 바뀐다) 텐서곱의 쌍대 표현 $((V \otimes W)^\vee, (\rho \otimes \rho')^\vee)$은 쌍대 표현의 텐서곱 $(V^\vee \otimes W^\vee, \rho^\vee \otimes \rho'^\vee)$과 표현으로서 동형이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations and their dimension, the zero representation, $GL(V)$, $i_V$, trivial representations, the homomorphism $\lambda$ of a one-dimensional representation, isomorphisms of representations and $\cong$, direct sums, characters $\chi_V$, pointwise products $f_1 f_2$ and conjugates $\overline{f}$, one-dimensional characters, $u_G$, the twisted representation $(V, \lambda\rho)$, and dual representations $(V^\vee, \rho^\vee)$ are those of the corresponding entries. The tensor product $V \otimes W$, pure tensors $v \otimes w$, tensor products $P \otimes Q$ of linear maps, and the swap $s_{V,W}$ are those of the entries on tensor products with $F = \mathbb{C}$.

**Tensor product of representations.** If $(V, \rho)$ and $(W, \rho')$ are representations of $G$, we write $\rho \otimes \rho'$ for the function $G \to L(V \otimes W, V \otimes W)$ whose value at $g \in G$ is the tensor product $\rho(g) \otimes \rho'(g)$ of linear maps; that is, $(\rho \otimes \rho')(g)(v \otimes w) = \rho(g)v \otimes \rho'(g)w$. The representation $(V \otimes W, \rho \otimes \rho')$ (a representation by (1) below) is called the **tensor product** of the two representations, and its character is written $\chi_{V \otimes W}$. Here $\rho \otimes \rho'$ means this function, not a tensor product of linear maps or a pure tensor.

The following hold, where $(U, \rho'')$, $(V, \rho)$, $(W, \rho')$ are representations of $G$.

1. (A representation) For all $g, h \in G$, $(\rho \otimes \rho')(gh) = (\rho \otimes \rho')(g) \circ (\rho \otimes \rho')(h)$ and $(\rho \otimes \rho')(e) = i_{V \otimes W}$. For every $g$, $(\rho \otimes \rho')(g) \in GL(V \otimes W)$ with inverse $(\rho \otimes \rho')(g^{-1})$. Hence $(V \otimes W, \rho \otimes \rho')$ is a representation of $G$ of dimension $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$. If $V = \{0_V\}$ or $W = \{0_W\}$, it is the zero representation.
2. (Character) $\chi_{V \otimes W} = \chi_V \chi_W$; that is, $\chi_{V \otimes W}(g) = \chi_V(g)\chi_W(g)$ for all $g \in G$.
3. (Preserves isomorphism) If $(V', \sigma)$ and $(W', \sigma')$ are also representations and $R : V \to V'$, $S : W \to W'$ are isomorphisms of representations, then $R \otimes S$ is an isomorphism of representations from $(V \otimes W, \rho \otimes \rho')$ to $(V' \otimes W', \sigma \otimes \sigma')$. Hence if $(V, \rho) \cong (V', \sigma)$ and $(W, \rho') \cong (W', \sigma')$, the two tensor products are isomorphic.
4. (Swapping and regrouping)
   - (i) $s_{V,W} : V \otimes W \to W \otimes V$ is an isomorphism of representations from $(V \otimes W, \rho \otimes \rho')$ to $(W \otimes V, \rho' \otimes \rho)$.
   - (ii) $((U \otimes V) \otimes W, (\rho'' \otimes \rho) \otimes \rho')$ and $(U \otimes (V \otimes W), \rho'' \otimes (\rho \otimes \rho'))$ are isomorphic as representations.
5. (Distributes over direct sums) If $k \ge 0$ and $(V_1, \rho_1), \dots, (V_k, \rho_k)$ is a sequence of representations, then the tensor product of their direct sum with $(W, \rho')$ is isomorphic, as a representation, to the direct sum $\bigl(\bigoplus_{i=1}^{k} (V_i \otimes W), \bigoplus_{i=1}^{k} (\rho_i \otimes \rho')\bigr)$. The same holds with $(W, \rho')$ on the left.
6. (Tensoring with a one-dimensional representation) If $\dim_{\mathbb{C}} W = 1$ and $\lambda$ is the homomorphism determined by $(W, \rho')$, then $(V \otimes W, \rho \otimes \rho')$ and $(W \otimes V, \rho' \otimes \rho)$ are both isomorphic to $(V, \lambda\rho)$. In particular, if $(W, \rho')$ is trivial, both are isomorphic to $(V, \rho)$.
7. (Commutes with duals) The dual $((V \otimes W)^\vee, (\rho \otimes \rho')^\vee)$ of the tensor product is isomorphic, as a representation, to the tensor product $(V^\vee \otimes W^\vee, \rho^\vee \otimes \rho'^\vee)$ of the duals.
:::

## 직관

$G$가 $V$와 $W$에 함께 작용하면 짝 $(v, w)$에도 $(g \cdot v, g \cdot w)$로 작용합니다. 이 작용을 선형으로 펼친 것이 텐서곱 표현입니다. 순수 텐서 $v \otimes w$를 $\rho(g)v \otimes \rho'(g)w$로 보내고, 선형사상의 텐서곱이 이것을 $V \otimes W$ 전체로 늘립니다. 선형사상의 텐서곱은 합성을 성분마다 하므로 곱이 지켜지고((1)), 대각합은 두 대각합의 곱이므로 지표는 두 지표의 곱입니다((2)).

지표가 표현을 정하므로, 지표의 곱에 성립하는 법칙(교환법칙, 결합법칙, 덧셈에 대한 분배법칙, 켤레가 곱을 지킨다는 것)이 모두 표현의 동형으로 옮겨집니다((4)–(7)). 차원이 $1$인 $W$는 모든 $g$가 수 $\lambda(g)$를 곱하는 것으로 작용하므로, $V \otimes W$는 $V$의 작용에 그 수를 곱한 것과 같습니다((6)). 차원이 곱해져 커지므로 기약 표현 둘의 텐서곱이 기약이 아닐 수 있습니다. 아래 반례가 그런 예입니다.

## 증명

:::idea
(1)과 (3)은 선형사상의 텐서곱의 합성 규칙과 역함수 규칙이고, (2)는 그 대각합 공식입니다. (4)의 (i)은 두 선형사상이 순수 텐서에서 같으면 같다는 것으로 확인합니다. 나머지는 모두 (2)로 양쪽의 지표를 계산해 같음을 보이고, 지표가 같으면 동형이라는 정리를 씁니다.
:::

:::proof
**1의 증명.** $g, h \in G$라 하자. [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (2)와 [[representation-of-a-group|군의 표현]]의 (1)에 의해
$$
\begin{aligned}
&(\rho(g) \otimes \rho'(g)) \circ (\rho(h) \otimes \rho'(h)) \\
&\quad = (\rho(g) \circ \rho(h)) \otimes (\rho'(g) \circ \rho'(h)) \\
&\quad = \rho(gh) \otimes \rho'(gh)
\end{aligned}
$$
이다. 또 $\rho(e) \otimes \rho'(e) = i_V \otimes i_W = i_{V \otimes W}$이다(그 (2)). 앞의 등식을 $(g, g^{-1})$과 $(g^{-1}, g)$에 쓰면 두 합성이 모두 $i_{V \otimes W}$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $(\rho \otimes \rho')(g) \in GL(V \otimes W)$이고 그 역함수는 $(\rho \otimes \rho')(g^{-1})$이다. 따라서 $\rho \otimes \rho'$은 군 준동형 $G \to GL(V \otimes W)$이다. [[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)의 (iv)에 의해 $V \otimes W$는 유한차원이고 그 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$이며, $V = \{0_V\}$이거나 $W = \{0_W\}$이면 $V \otimes W = \{0\}$이므로 이것은 영표현이다. 정의의 등식은 선형사상의 텐서곱의 정의이다.

**2의 증명.** 선형사상의 텐서곱의 (6)에 의해 $\chi_{V \otimes W}(g) = \operatorname{tr}(\rho(g) \otimes \rho'(g)) = \operatorname{tr} \rho(g) \cdot \operatorname{tr} \rho'(g) = \chi_V(g)\chi_W(g)$이다.

**3의 증명.** $g \in G$라 하자. $R$과 $S$는 얽힘 사상이므로 $R \circ \rho(g) = \sigma(g) \circ R$이고 $S \circ \rho'(g) = \sigma'(g) \circ S$이다. 선형사상의 텐서곱의 (2)를 두 번 쓰면
$$
\begin{aligned}
&(R \otimes S) \circ (\rho(g) \otimes \rho'(g)) \\
&\quad = (R \circ \rho(g)) \otimes (S \circ \rho'(g)) \\
&\quad = (\sigma(g) \circ R) \otimes (\sigma'(g) \circ S) \\
&\quad = (\sigma(g) \otimes \sigma'(g)) \circ (R \otimes S)
\end{aligned}
$$
이므로 $R \otimes S$는 얽힘 사상이다. $R$과 $S$는 동형사상이므로 선형사상의 텐서곱의 (4)에 의해 $R \otimes S$도 동형사상이고, 따라서 표현의 동형사상이다.

**4의 증명.** (i) [[tensor-product-and-linear-maps|텐서곱과 선형사상의 공간]]의 (2)에 의해 $s_{V,W}$는 선형인 동형사상이다. $g \in G$이고 $P = \rho(g)$, $Q = \rho'(g)$라 하자. 모든 $v \in V$, $w \in W$에서 그 (2)와 선형사상의 텐서곱의 정의에 의해
$$
\begin{aligned}
&s_{V,W}((P \otimes Q)(v \otimes w)) \\
&\quad = s_{V,W}(Pv \otimes Qw) \\
&\quad = Qw \otimes Pv \\
&\quad = (Q \otimes P)(w \otimes v) \\
&\quad = (Q \otimes P)(s_{V,W}(v \otimes w))
\end{aligned}
$$
이다. 두 선형사상 $s_{V,W} \circ (P \otimes Q)$와 $(Q \otimes P) \circ s_{V,W}$가 모든 순수 텐서에서 같으므로, [[universal-property-of-tensor-product|텐서곱의 보편 성질]]의 (4)에 의해 둘은 같다. 따라서 $s_{V,W}$는 얽힘 사상이고 표현의 동형사상이다.

(ii) (2)를 두 번 쓰면 모든 $g$에서 왼쪽 표현의 지표의 값은 $(\chi_U(g)\chi_V(g))\chi_W(g)$이고 오른쪽 표현의 지표의 값은 $\chi_U(g)(\chi_V(g)\chi_W(g))$이다. 곱의 결합법칙에 의해 두 지표는 같고, [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

**5의 증명.** $g \in G$라 하자. (2)와 [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)에 의해 왼쪽 표현의 지표의 $g$에서의 값은 $\bigl(\sum_{i=1}^{k} \chi_{V_i}(g)\bigr)\chi_W(g)$이고, 오른쪽 표현의 지표의 $g$에서의 값은 $\sum_{i=1}^{k} \chi_{V_i}(g)\chi_W(g)$이다. 분배법칙(항의 개수에 대한 귀납, $k = 0$이면 양쪽이 $0$)에 의해 둘은 같고, 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다. $(W, \rho')$을 왼쪽에 둘 때도 곱의 교환법칙으로 같은 계산이 된다.

**6의 증명.** 표현의 지표의 (5)의 (iii)에 의해 $\chi_W = \lambda$이다. (2)에 의해 $\chi_{V \otimes W} = \chi_V\lambda$이고 $\chi_{W \otimes V} = \lambda\chi_V$이며, [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (2)에 의해 $(V, \lambda\rho)$의 지표는 $\lambda\chi_\rho = \lambda\chi_V$이다. 세 지표가 같으므로 지표가 표현을 정한다의 (1)에 의해 세 표현은 동형이다. $(W, \rho')$이 자명한 표현이면 모든 $g$에서 $\rho'(g) = i_W = 1 \cdot i_W$이므로 $\lambda(g) = 1$이고, 모든 $g$에서 $(\lambda\rho)(g) = 1 \cdot \rho(g) = \rho(g)$이므로 $(V, \lambda\rho) = (V, \rho)$이다.

**7의 증명.** $g \in G$라 하자. [[dual-representation|쌍대 표현]]의 (2)와 (2)에 의해 왼쪽 표현의 지표의 $g$에서의 값은 $\overline{\chi_V(g)\chi_W(g)}$이고, 오른쪽 표현의 지표의 $g$에서의 값은 $\overline{\chi_V(g)}\,\overline{\chi_W(g)}$이다. [[complex-conjugate|켤레복소수]]의 곱의 켤레에 의해 둘은 같고, 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_n$의 $1$차원 표현 둘의 텐서곱]
$n$이 자연수이고 $j$, $k$가 정수라 하자. [[representation-examples|표현의 예]]의 (4)의 $\lambda_j$, $\lambda_k$가 정하는 $\mathbb{C}^1$ 위의 표현을 $(V, \rho)$, $(W, \rho')$이라 하면, (1)에 의해 텐서곱은 $1 \cdot 1 = 1$차원이고 (6)에 의해 $(V, \lambda_k\rho)$와 동형이다. 그 지표는 (2)에 의해 $\lambda_j\lambda_k$이고, 모든 정수 $m$에서 $\lambda_j([m])\lambda_k([m]) = \omega_n^{mj}\omega_n^{mk} = \omega_n^{m(j+k)} = \lambda_{j+k}([m])$이다. 따라서 $1$차원 표현의 텐서곱은 $\lambda_{j+k}$가 정하는 $1$차원 표현과 동형이다. 첨자가 더해집니다.
:::

:::counterexample[기약 표현 둘의 텐서곱이 기약이 아닌 예]
[[character-table-of-s3|S₃ 의 지표표]]의 2차원 기약 지표 $\chi$를 지표로 갖는 $S_3$의 기약 표현을 $(V, \rho)$라 하자([[irreducible-characters|기약 지표 전체]]의 정의). $\chi$의 값은 켤레류 $\{i\}$, $T$, $C$에서 차례로 $2$, $0$, $-1$이므로 (2)에 의해 $(V \otimes V, \rho \otimes \rho)$의 지표 $\chi^2$의 값은 $4$, $0$, $1$이다. 켤레류의 원소의 개수는 $1$, $3$, $2$이므로 [[class-function|류함수와 그 내적]]의 (5)에 의해
$$
\begin{aligned}
&\langle \chi^2, \chi^2 \rangle_{S_3} \\
&\quad = \frac{1}{6}(1 \cdot 16 + 3 \cdot 0 + 2 \cdot 1) = 3
\end{aligned}
$$
이다. 이것은 $1$이 아니므로 [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $V \otimes V$는 기약이 아니다. 기약 표현 둘의 텐서곱이 늘 기약인 것은 아닙니다. 한쪽이 $1$차원이면 (6)과 1차원 지표를 곱한 표현의 (3), 기약 표현의 (2)에 의해 기약입니다.
:::

## 확인 질문

:::check[$W = \{0_W\}$이면 텐서곱은 무엇인가?]
(1)에 의해 $V \otimes W = \{0\}$이고 텐서곱은 영표현이다. (2)로 보아도 $\chi_W$는 모든 값이 $0$이므로 $\chi_V\chi_W$도 모든 값이 $0$이다.
:::

:::check[$(V, \rho)$가 기약이고 $(W, \rho')$이 $1$차원이면 $V \otimes W$는 기약인가?]
그렇다. (6)에 의해 텐서곱은 $(V, \lambda\rho)$와 동형이고, [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (3)에 의해 $(V, \lambda\rho)$는 기약이다. [[irreducible-representation|기약 표현]]의 (2)에 의해 기약 표현과 동형인 표현은 기약이므로 텐서곱도 기약이다.
:::

:::check[텐서곱의 차원이 두 차원의 합이 아니라 곱인 까닭은?]
[[tensor-product-of-vector-spaces|벡터공간의 텐서곱]]의 (2)에서 $V$의 기저 $b_1, \dots, b_n$과 $W$의 기저 $c_1, \dots, c_m$에서 만든 $b_i \otimes c_j$ 전체, 곧 $nm$개가 $V \otimes W$의 기저이기 때문이다. 합 $n + m$은 직합의 차원이다.
:::
