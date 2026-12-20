---
title: 쌍대 표현
title_en: Dual Representation
aliases: [쌍대표현, 쌍대공간 위의 표현, 반변 표현, dual representation, contragredient representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 의 표현 (V, ρ) 에서, g 를 ρ(g⁻¹) 의 쌍대사상으로 보내는 함수 ρ^∨ 로 쌍대공간 V^∨ 위의 표현 (V^∨, ρ^∨) 를 만든다. 역원을 넣어야 곱의 순서가 맞는다. 그 지표는 원래 지표의 켤레 χ_V(g⁻¹) = conj χ_V(g) 이고, 쌍대 표현은 기약성·동형·직합을 지키며, 이중 쌍대 사상은 V 에서 쌍대의 쌍대로 가는 표현의 동형사상이다.
requires: [group, group-homomorphism, complex-field, complex-conjugate, vector-space-over-a-field, dimension-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, matrix-product-over-a-ring, general-linear-group-of-a-vector-space, trace-of-linear-map-over-a-field, function-space-on-a-finite-set, dual-space, dual-map, representation-of-a-group, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, character-of-a-representation, class-function, character-of-inverse, character-determines-representation, irreducibility-criterion, linear-characters, permutation-representation, number-groups, roots-of-unity, power-of-a-complex-number, symmetric-group]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.4절 Duals and tensor products of representations (p.36); 4.1절 Frobenius-Schur indicator, Example 4.2 (p.47)"
    checked: original
    note: "출처 3.4절 첫머리(p.36)는 V 가 표현이면 V* 도 ρ_{V*}(g) = (ρ_V(g)*)⁻¹ = (ρ_V(g)⁻¹)* = ρ_V(g⁻¹)* 로 표현이라고 적고, 지표가 χ_{V*}(g) = χ_V(g⁻¹) 이며 복소 표현에서는 고윳값이 1 의 거듭제곱근이므로 이것이 χ_V(g) 의 켤레라고 계산한다. 이 항목의 정의와 (1), (2)가 이것이다. 이 항목의 (1)은 ρ^∨ 가 준동형이라는 것을 쌍대사상의 (2)의 (R∘T)^∨ = T^∨∘R^∨ 로 보이고, (2)는 고윳값 대신 쌍대사상의 대각합과 역원에서의 지표의 값으로 보인다. 같은 쪽의 'In particular, V ≅ V* as representations (not just as vector spaces) if and only if χ_V(g) ∈ ℝ for all g ∈ G' 의 한 방향이 예시 '지표가 실수이면 쌍대와 동형' 이다. 4.1절 Example 4.2(p.47)는 ℤ/nℤ 의 기약 표현이 자명한 표현과 (n 이 짝수일 때) 부호 표현 말고는 모두 'complex type' 이라 적는데, 예시 'ℤ₃의 1차원 표현과 그 쌍대' 는 n = 3 에서 쌍대와 동형이 아닌 표현을 직접 본 것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.3 Adjoint Representation, Exercise 7.3, Exercise 7.4 (p.32); Exercise 7.5 (p.33)"
    checked: original
    note: "출처 7.3절(p.32)은 ρ*(g) = ρ(g⁻¹)* 로 V* 위의 표현을 정의하고 'the inverse in this definition is forced to make ρ* a group homomorphism' 이라 적으며, 행렬 꼴 τ*(g) = ᵗτ(g)⁻¹ 를 준다. 출처는 이것을 'adjoint representation' 이라 부르고, 이 사이트는 그 이름을 쓰지 않는다. Exercise 7.4(p.32)는 (1) ρ* 가 같은 차원의 표현, (2) 행렬 꼴이 τ*, (3) ρ 가 기약이면 ρ* 도 기약임을 보이게 하고, Exercise 7.3(p.32)은 쌍대기저에 관한 T* 의 행렬이 전치행렬임을 보이게 한다. Exercise 7.5(p.33)는 ℂ 위에서 χ* = χ̄ 이고 χ 가 기약인 것과 χ* 가 기약인 것이 같다고 적는다. Exercise 7.4 의 (1)이 이 항목의 (1), 7.4 의 (2)와 Exercise 7.3 이 (3), 7.4 의 (3)이 (4)이고, Exercise 7.5 가 (2)와 (4)이다. (4)는 출처가 괄호 안에 적은 대로 지표의 내적으로 증명한다. 반례 '역원 없이 쌍대사상을 취하면 준동형이 아닌 예' 는 출처가 역원이 'forced' 라고 적은 까닭을 S₃ 에서 확인한 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원, 영표현, $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], $1$차원 표현이 정하는 준동형 $\lambda$는 [[representation-examples|표현의 예]]의 (2)의 (ii), 얽힘 사상과 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 열의 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $\mathbb{C}^G$의 원소의 켤레 $\overline{f}$는 [[linear-characters|1차원 지표]]의 것이다. 쌍대공간 $V^\vee$, 쌍대기저 $\mathcal{B}^\vee$, 이중 쌍대 사상 $\eta_V$는 [[dual-space|쌍대공간과 쌍대기저]], 쌍대사상 $T^\vee$와 $T^{\vee\vee}$는 [[dual-map|쌍대사상]]에서 $F = \mathbb{C}$로 둔 것이고, 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]], 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다.

**쌍대 표현.** $(V, \rho)$가 $G$의 표현이면, $g \in G$에서의 값이 $\rho(g^{-1})^\vee$인 함수 $G \to L(V^\vee, V^\vee)$를 $\rho^\vee$로 쓴다. 곧 모든 $g \in G$, $f \in V^\vee$, $v \in V$에서
$$
(\rho^\vee(g)f)(v) = f(\rho(g^{-1})v)
$$
이다. 아래 (1)에 의해 표현인 $(V^\vee, \rho^\vee)$를 $(V, \rho)$의 **쌍대 표현**(dual representation)이라 하고, 그 지표를 $\chi_{V^\vee}$로 쓴다. $\rho^\vee(g)$는 $\rho(g)^\vee$가 아니라 $\rho(g^{-1})^\vee$이다. $(V^\vee, \rho^\vee)$의 쌍대 표현은 $(V^{\vee\vee}, \rho^{\vee\vee})$로 쓴다.

다음이 성립한다. $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다.

1. (표현) 모든 $g, h \in G$에서 $\rho^\vee(gh) = \rho^\vee(g) \circ \rho^\vee(h)$이고 $\rho^\vee(e) = i_{V^\vee}$이다. 모든 $g$에서 $\rho^\vee(g) \in GL(V^\vee)$이고
   $$
   \rho^\vee(g) = (\rho(g)^\vee)^{-1} = (\rho(g)^{-1})^\vee
   $$
   이며, $\rho^\vee(g)$의 역함수는 $\rho^\vee(g^{-1}) = \rho(g)^\vee$이다. 따라서 $(V^\vee, \rho^\vee)$는 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V$이다. $V = \{0_V\}$이면 이것은 영표현이다.
2. (지표) 모든 $g \in G$에서
   $$
   \chi_{V^\vee}(g) = \chi_V(g^{-1}) = \overline{\chi_V(g)}
   $$
   이다. 곧 $\chi_{V^\vee} = \overline{\chi_V}$이다.
3. (쌍대기저에 관한 행렬) $n = \dim_{\mathbb{C}} V \ge 1$이고 $\mathcal{B}$가 $V$의 기저이면 모든 $g \in G$에서 $[\rho^\vee(g)]_{\mathcal{B}^\vee} = [\rho(g^{-1})]_{\mathcal{B}}^T$이다.
4. (기약성) $(V^\vee, \rho^\vee)$가 기약 표현인 것은 정확히 $(V, \rho)$가 기약 표현일 때이다.
5. (이중 쌍대) 모든 $g \in G$에서 $\rho^{\vee\vee}(g) = \rho(g)^{\vee\vee}$이고, $\eta_V : V \to V^{\vee\vee}$는 $(V, \rho)$에서 $(V^{\vee\vee}, \rho^{\vee\vee})$로의 표현의 동형사상이다. 따라서 $(V, \rho) \cong (V^{\vee\vee}, \rho^{\vee\vee})$이다.
6. ($1$차원 표현) $\dim_{\mathbb{C}} V = 1$이고 $\lambda$가 $(V, \rho)$가 정하는 준동형이면 $(V^\vee, \rho^\vee)$도 $1$차원 표현이고, 모든 $g \in G$에서
   $$
   \rho^\vee(g) = \lambda(g)^{-1}\,i_{V^\vee} = \overline{\lambda(g)}\,i_{V^\vee}
   $$
   이다. 곧 $(V^\vee, \rho^\vee)$가 정하는 준동형은 $\overline{\lambda}$이다.
7. (동형과 직합)
   - (i) $(V, \rho) \cong (W, \rho')$이면 $(V^\vee, \rho^\vee) \cong (W^\vee, \rho'^\vee)$이다.
   - (ii) $k$가 $0$ 이상인 정수이고 $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 표현의 열이면, 직합 $\bigl(\bigoplus_{i=1}^{k} V_i, \bigoplus_{i=1}^{k} \rho_i\bigr)$의 쌍대 표현은 쌍대 표현의 열의 직합 $\bigl(\bigoplus_{i=1}^{k} V_i^\vee, \bigoplus_{i=1}^{k} \rho_i^\vee\bigr)$과 표현으로서 동형이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, their dimension, the zero representation, $GL(V)$, $i_V$, the homomorphism $\lambda$ of a one-dimensional representation, intertwining maps, isomorphism $\cong$ of representations, direct sums of representations, irreducible representations, characters $\chi_V$, and the conjugate $\overline{f}$ of $f \in \mathbb{C}^G$ are those of the corresponding entries. The dual space $V^\vee$, the dual basis $\mathcal{B}^\vee$, the double-dual map $\eta_V$, dual maps $T^\vee$ and $T^{\vee\vee}$ are those of the entries on dual spaces and dual maps with $F = \mathbb{C}$; $[T]_{\mathcal{B}}$ is the matrix in a basis and $A^T$ the transpose.

**Dual representation.** If $(V, \rho)$ is a representation of $G$, we write $\rho^\vee$ for the function $G \to L(V^\vee, V^\vee)$ whose value at $g \in G$ is $\rho(g^{-1})^\vee$; that is, $(\rho^\vee(g)f)(v) = f(\rho(g^{-1})v)$ for all $g \in G$, $f \in V^\vee$, $v \in V$. The representation $(V^\vee, \rho^\vee)$ (a representation by (1) below) is called the **dual representation** of $(V, \rho)$, and its character is written $\chi_{V^\vee}$. Note that $\rho^\vee(g)$ is $\rho(g^{-1})^\vee$, not $\rho(g)^\vee$. The dual representation of $(V^\vee, \rho^\vee)$ is written $(V^{\vee\vee}, \rho^{\vee\vee})$.

The following hold, where $(V, \rho)$ and $(W, \rho')$ are representations of $G$.

1. (A representation) For all $g, h \in G$, $\rho^\vee(gh) = \rho^\vee(g) \circ \rho^\vee(h)$ and $\rho^\vee(e) = i_{V^\vee}$. For every $g$, $\rho^\vee(g) \in GL(V^\vee)$ and $\rho^\vee(g) = (\rho(g)^\vee)^{-1} = (\rho(g)^{-1})^\vee$, and the inverse of $\rho^\vee(g)$ is $\rho^\vee(g^{-1}) = \rho(g)^\vee$. Hence $(V^\vee, \rho^\vee)$ is a representation of $G$ of dimension $\dim_{\mathbb{C}} V$. If $V = \{0_V\}$, it is the zero representation.
2. (Character) $\chi_{V^\vee}(g) = \chi_V(g^{-1}) = \overline{\chi_V(g)}$ for all $g \in G$; that is, $\chi_{V^\vee} = \overline{\chi_V}$.
3. (Matrix in the dual basis) If $n = \dim_{\mathbb{C}} V \ge 1$ and $\mathcal{B}$ is a basis of $V$, then $[\rho^\vee(g)]_{\mathcal{B}^\vee} = [\rho(g^{-1})]_{\mathcal{B}}^T$ for all $g \in G$.
4. (Irreducibility) $(V^\vee, \rho^\vee)$ is irreducible if and only if $(V, \rho)$ is irreducible.
5. (Double dual) $\rho^{\vee\vee}(g) = \rho(g)^{\vee\vee}$ for all $g \in G$, and $\eta_V : V \to V^{\vee\vee}$ is an isomorphism of representations from $(V, \rho)$ to $(V^{\vee\vee}, \rho^{\vee\vee})$. Hence $(V, \rho) \cong (V^{\vee\vee}, \rho^{\vee\vee})$.
6. (One-dimensional representations) If $\dim_{\mathbb{C}} V = 1$ and $\lambda$ is the homomorphism determined by $(V, \rho)$, then $(V^\vee, \rho^\vee)$ is one-dimensional and $\rho^\vee(g) = \lambda(g)^{-1}\,i_{V^\vee} = \overline{\lambda(g)}\,i_{V^\vee}$ for all $g \in G$; that is, the homomorphism determined by $(V^\vee, \rho^\vee)$ is $\overline{\lambda}$.
7. (Isomorphisms and direct sums)
   - (i) If $(V, \rho) \cong (W, \rho')$, then $(V^\vee, \rho^\vee) \cong (W^\vee, \rho'^\vee)$.
   - (ii) If $k \ge 0$ and $(V_1, \rho_1), \dots, (V_k, \rho_k)$ is a sequence of representations, then the dual of their direct sum is isomorphic, as a representation, to the direct sum $\bigl(\bigoplus_{i=1}^{k} V_i^\vee, \bigoplus_{i=1}^{k} \rho_i^\vee\bigr)$ of their duals.
:::

## 직관

$G$가 $V$에 작용하면 $V$ 위의 범함수 $f$도 따라 움직여야 합니다. 자연스러운 방법은 "$g$로 옮긴 범함수는 옮긴 벡터에서 원래 값을 준다", 곧 $(g \cdot f)(g \cdot v) = f(v)$가 되게 하는 것입니다. $v$ 대신 $g^{-1} \cdot v$를 넣으면 $(g \cdot f)(v) = f(g^{-1} \cdot v)$이고, 이것이 정의의 $\rho(g^{-1})^\vee$입니다. 역원이 들어가는 까닭은 쌍대사상이 합성의 순서를 뒤집기 때문입니다. $(R \circ T)^\vee = T^\vee \circ R^\vee$이므로 $g$를 그냥 $\rho(g)^\vee$로 보내면 곱의 순서가 거꾸로 되고, 역원을 한 번 더 넣으면 두 번 뒤집혀 순서가 바로 됩니다((1)). 아래 반례가 역원을 빼면 정말 준동형이 아님을 보입니다.

쌍대사상은 대각합을 바꾸지 않으므로 지표는 $g^{-1}$에서의 값, 곧 원래 지표의 켤레입니다((2)). 쌍대기저로 적으면 행렬은 $g^{-1}$의 행렬을 전치한 것입니다((3)). 켤레는 지표의 내적 $\langle \chi_V, \chi_V \rangle_G$를 바꾸지 않으므로 기약성도 그대로입니다((4)). $V$와 $V^{\vee\vee}$는 이중 쌍대 사상으로 벡터공간으로서 이어지는데, 이 사상은 표현의 구조까지 지킵니다((5)). $1$차원 표현에서는 쌍대가 값 $\lambda(g)$를 그 역수, 곧 켤레로 바꿉니다((6)).

## 증명

:::idea
(1)은 쌍대사상의 항등과 합성의 규칙을 역원과 함께 쓰는 것입니다. (2)는 쌍대사상의 대각합과 역원에서의 지표의 값, (3)은 쌍대기저에 관한 쌍대사상의 행렬입니다. (4)와 (7)은 (2)로 지표를 계산하고 기약 판정과 "지표가 같으면 동형"을 씁니다. (5)는 이중 쌍대 사상이 쌍대사상과 맞물린다는 사실입니다.
:::

:::proof
**1의 증명.** $g, h \in G$라 하자. [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho((gh)^{-1}) = \rho(h^{-1}g^{-1}) = \rho(h^{-1}) \circ \rho(g^{-1})$이다. [[dual-map|쌍대사상]]의 (2)에 의해
$$
\begin{aligned}
\rho^\vee(gh) &= \bigl(\rho(h^{-1}) \circ \rho(g^{-1})\bigr)^\vee \\
&= \rho(g^{-1})^\vee \circ \rho(h^{-1})^\vee \\
&= \rho^\vee(g) \circ \rho^\vee(h)
\end{aligned}
$$
이다. 또 $\rho(e^{-1}) = \rho(e) = i_V$이므로 쌍대사상의 (2)에 의해 $\rho^\vee(e) = i_V^\vee = i_{V^\vee}$이다. 앞의 등식을 $(g, g^{-1})$과 $(g^{-1}, g)$에 쓰면 $\rho^\vee(g) \circ \rho^\vee(g^{-1}) = \rho^\vee(e) = i_{V^\vee}$이고 $\rho^\vee(g^{-1}) \circ \rho^\vee(g) = i_{V^\vee}$이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $\rho^\vee(g) \in GL(V^\vee)$이고 그 역함수는 $\rho^\vee(g^{-1}) = \rho(g)^\vee$이다. 따라서 $\rho^\vee$는 군 $G$에서 군 $GL(V^\vee)$로의 준동형이다. 군의 표현의 (1)에 의해 $\rho(g^{-1}) = \rho(g)^{-1}$이므로 $\rho^\vee(g) = (\rho(g)^{-1})^\vee$이고, $\rho(g)$는 동형사상이므로 쌍대사상의 (3)에 의해 이것은 $(\rho(g)^\vee)^{-1}$이다. [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $V^\vee$는 유한차원이고 $\dim_{\mathbb{C}} V^\vee = \dim_{\mathbb{C}} V$이므로 $(V^\vee, \rho^\vee)$는 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V$이다. $V = \{0_V\}$이면 쌍대공간과 쌍대기저의 (3)에 의해 $V^\vee = \{o\}$이므로 이것은 영표현이다.

**2의 증명.** $g \in G$라 하자. [[character-of-a-representation|표현의 지표]]의 정의와 쌍대사상의 (5)에 의해 $\chi_{V^\vee}(g) = \operatorname{tr} \rho(g^{-1})^\vee = \operatorname{tr} \rho(g^{-1}) = \chi_V(g^{-1})$이고, [[character-of-inverse|역원에서의 지표의 값]]의 (1)에 의해 이것은 $\overline{\chi_V(g)}$이다.

**3의 증명.** 쌍대사상의 (4)의 (ii)를 $W = V$, $\mathcal{C} = \mathcal{B}$, $T = \rho(g^{-1})$에 쓰면 $[\rho(g^{-1})^\vee]_{\mathcal{B}^\vee\mathcal{B}^\vee} = [\rho(g^{-1})]_{\mathcal{B}\mathcal{B}}^T$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 정의에 의해 양쪽은 각각 $[\rho^\vee(g)]_{\mathcal{B}^\vee}$와 $[\rho(g^{-1})]_{\mathcal{B}}^T$이다.

**4의 증명.** (2)와 [[class-function|류함수와 그 내적]]의 내적의 정의에 의해
$$
\begin{aligned}
\langle \chi_{V^\vee}, \chi_{V^\vee} \rangle_G &= \frac{1}{|G|} \sum_{g \in G} \overline{\chi_V(g)}\,\overline{\overline{\chi_V(g)}} \\
&= \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\overline{\chi_V(g)} \\
&= \langle \chi_V, \chi_V \rangle_G
\end{aligned}
$$
이다. 둘째 등호는 [[complex-conjugate|켤레복소수]]의 $\overline{\overline{z}} = z$와 곱의 교환법칙이다. [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $(V^\vee, \rho^\vee)$가 기약인 것은 정확히 왼쪽이 $1$일 때이고, $(V, \rho)$가 기약인 것은 정확히 오른쪽이 $1$일 때이다.

**5의 증명.** $g \in G$라 하자. 쌍대 표현의 정의를 $(V^\vee, \rho^\vee)$에 쓰고 (1)을 쓰면 $\rho^{\vee\vee}(g) = \rho^\vee(g^{-1})^\vee = (\rho(g)^\vee)^\vee = \rho(g)^{\vee\vee}$이다. 쌍대사상의 (6)을 $W = V$, $T = \rho(g)$에 쓰면 $\rho(g)^{\vee\vee} \circ \eta_V = \eta_V \circ \rho(g)$, 곧 $\eta_V \circ \rho(g) = \rho^{\vee\vee}(g) \circ \eta_V$이다. [[dual-space|쌍대공간과 쌍대기저]]의 (5)에 의해 $\eta_V$는 선형이고, $V$가 유한차원이므로 동형사상이다. 따라서 $\eta_V$는 전단사인 얽힘 사상, 곧 표현의 동형사상이다.

**6의 증명.** [[representation-examples|표현의 예]]의 (2)의 (ii)에 의해 모든 $g$에서 $\rho(g) = \lambda(g)\,i_V$이고 $\lambda$는 준동형이므로 $\rho(g^{-1}) = \lambda(g^{-1})\,i_V = \lambda(g)^{-1}\,i_V$이다. 쌍대사상의 (1)과 (2)에 의해 $\rho^\vee(g) = (\lambda(g)^{-1}\,i_V)^\vee = \lambda(g)^{-1}\,i_V^\vee = \lambda(g)^{-1}\,i_{V^\vee}$이다. (1)에 의해 $\dim_{\mathbb{C}} V^\vee = 1$이다. $\lambda$는 [[linear-characters|1차원 지표]]의 (2)에 의해 $G$의 1차원 지표이므로 그 (4)에 의해 $\lambda(g)^{-1} = \overline{\lambda(g)}$이다. 따라서 표현의 예의 (2)의 (ii)의 하나뿐인 수는 $\overline{\lambda(g)}$이다.

**7의 증명.** (i) [[character-of-a-representation|표현의 지표]]의 (3)에 의해 $\chi_V = \chi_W$이고, (2)에 의해 $\chi_{V^\vee} = \overline{\chi_V} = \overline{\chi_W} = \chi_{W^\vee}$이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $(V^\vee, \rho^\vee) \cong (W^\vee, \rho'^\vee)$이다.

(ii) 직합을 $(U, \sigma)$로 쓰자. 모든 $g \in G$에서 (2)와 표현의 지표의 (4)의 (ii)에 의해
$$
\begin{aligned}
\chi_{U^\vee}(g) &= \overline{\sum_{i=1}^{k} \chi_{V_i}(g)} = \sum_{i=1}^{k} \overline{\chi_{V_i}(g)} \\
&= \sum_{i=1}^{k} \chi_{V_i^\vee}(g)
\end{aligned}
$$
이고, 표현의 지표의 (4)의 (ii)에 의해 마지막 값은 쌍대 표현의 열의 직합의 지표의 $g$에서의 값이다. 둘째 등호는 켤레가 합을 지킨다는 것을 항의 개수에 대한 귀납으로 쓴 것이다($k = 0$이면 양쪽이 $0$이다). 지표가 표현을 정한다의 (1)에 의해 두 표현은 동형이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_3$의 $1$차원 표현과 그 쌍대]
[[representation-examples|표현의 예]]의 (4)의 $\lambda_1 : \mathbb{Z}_3 \to \mathbb{C}^{\times}$, 곧 $\lambda_1([j]) = \omega_3^{j}$가 정하는 $\mathbb{C}^1$ 위의 표현을 $(V, \rho)$라 하자. (6)에 의해 쌍대 표현이 정하는 준동형은 $\overline{\lambda_1}$이고, $\overline{\omega_3} = \omega_3^{-1} = \omega_3^{2}$이므로 $\overline{\lambda_1}([j]) = \omega_3^{2j}$, 곧 $\overline{\lambda_1} = \lambda_2$이다. 표현의 예의 (4)의 (ii)에 의해 $\lambda_2 \ne \lambda_1$이므로, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 $(V^\vee, \rho^\vee)$는 $(V, \rho)$와 동형이 아니다. 쌍대 표현은 원래 표현과 같은 차원이고 둘 다 기약이지만((4)) 서로 다를 수 있습니다.
:::

:::example[지표가 실수이면 쌍대와 동형]
$(V, \rho)$의 지표가 모든 $g$에서 실수인 복소수이면, 곧 $\overline{\chi_V(g)} = \chi_V(g)$이면 (2)에 의해 $\chi_{V^\vee} = \chi_V$이고, [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $(V^\vee, \rho^\vee) \cong (V, \rho)$이다. 예를 들어 $S_X$의 부호 표현은 지표의 값이 $\pm 1$이므로 쌍대와 동형이고, 실제로 (6)에서 $\overline{\lambda} = \lambda$이다. 공간 $V^\vee$와 $V$는 다른 집합이므로 "같다"가 아니라 "동형"입니다.
:::

:::counterexample[역원 없이 쌍대사상을 취하면 준동형이 아닌 예]
$X = \{1, 2, 3\}$이고 $(\mathbb{C}^3, \rho_X)$가 $S_3$의 [[permutation-representation|순열 표현]]이라 하자. 그 (6)에 의해 $\rho_X(\sigma)e_k = e_{\sigma(k)}$이다. 함수 $\psi(\sigma) = \rho_X(\sigma)^\vee$를 생각하면 [[dual-map|쌍대사상]]의 (2)에 의해 $\psi(\sigma\tau) = (\rho_X(\sigma) \circ \rho_X(\tau))^\vee = \psi(\tau) \circ \psi(\sigma)$이다. $\sigma = (1\ 2)$, $\tau = (2\ 3)$이라 하자. 만약 $\psi(\sigma\tau) = \psi(\sigma) \circ \psi(\tau)$이면 $(\rho_X(\sigma) \circ \rho_X(\tau))^\vee = (\rho_X(\tau) \circ \rho_X(\sigma))^\vee$이고, 양쪽의 쌍대사상을 한 번 더 취해 쌍대사상의 (6)의 마지막 문장을 쓰면 $\rho_X(\sigma\tau) = \rho_X(\tau\sigma)$이다. 그런데 $\sigma\tau(1) = 2$, $\tau\sigma(1) = 3$이므로 $\rho_X(\sigma\tau)e_1 = e_2 \ne e_3 = \rho_X(\tau\sigma)e_1$이다. 따라서 $\psi$는 곱을 거꾸로 보내고 준동형이 아니다. 정의에서 $g^{-1}$을 쓰는 까닭이 이것입니다.
:::

## 역사와 맥락

쌍대공간 위의 표현은 "contragredient representation"이라고도 불립니다. 출처 가운데 하나는 이것을 "adjoint representation"이라 부르지만, 그 이름은 리 군의 다른 표현에 흔히 쓰이므로 이 사이트는 쓰지 않습니다. 다음 항목 [[tensor-product-of-representations|표현의 텐서곱]]과 함께, 쌍대 표현은 이미 아는 표현에서 새 표현을 만드는 기본 도구입니다.

## 확인 질문

:::check[$\rho^\vee(g) = \rho(g)^\vee$가 성립하는 것은 언제인가?]
(1)에 의해 $\rho^\vee(g) = \rho(g^{-1})^\vee$이다. 쌍대사상을 두 번 취하면 쌍대사상의 (6)의 마지막 문장으로 원래 사상이 돌아오므로 $T^\vee = S^\vee$이면 $T = S$이다. 따라서 $\rho^\vee(g) = \rho(g)^\vee$인 것은 정확히 $\rho(g^{-1}) = \rho(g)$, 곧 $\rho(g) \circ \rho(g) = i_V$일 때이다. 예를 들어 $g^2 = e$이면 늘 성립한다.
:::

:::check[$V = \{0_V\}$이면 (2)의 지표는 무엇인가?]
$V^\vee = \{o\}$이고 쌍대 표현은 영표현이므로 지표는 모든 값이 $0$인 함수이다. 원래 지표도 모든 값이 $0$이라 그 켤레와 같으므로 (2)와 맞는다.
:::

:::check[$G$가 아벨군이 아니어도 쌍대 표현의 지표는 늘 류함수인가?]
그렇다. 쌍대 표현은 (1)에 의해 $G$의 표현이므로 그 지표는 [[class-function|류함수와 그 내적]]의 (1)에 의해 류함수이다. (2)로 보아도, 류함수의 켤레는 켤레류 위에서 상수이므로 류함수이다.
:::
