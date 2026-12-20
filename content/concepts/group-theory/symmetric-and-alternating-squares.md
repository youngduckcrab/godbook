---
title: 표현의 대칭 제곱과 교대 제곱
title_en: Symmetric and Alternating Squares of a Representation
aliases: [대칭 제곱 표현, 교대 제곱 표현, symmetric square of a representation, alternating square of a representation, exterior square of a representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현 (V, ρ) 에서 텐서곱 V ⊗ V 의 대칭 제곱 Sym²V 와 교대 제곱 ∧²V 는 G-불변이고, 표현 V ⊗ V 는 이 두 부분표현의 직합과 동형이다. 두 부분표현의 지표는 2χ_{Sym²V}(g) = χ_V(g)² + χ_V(g²), 2χ_{∧²V}(g) = χ_V(g)² − χ_V(g²) 이므로 χ_V 만으로 정해진다.
requires: [group, complex-field, finite-set, dimension-over-a-field, invariant-subspace-over-a-field, symmetric-and-alternating-tensors, symmetric-group, representation-of-a-group, representation-examples, intertwining-map, subrepresentation, direct-sum-of-representations, irreducible-representation, character-of-a-representation, linear-characters, character-determines-representation, irreducible-characters, irreducibility-criterion, permutation-representation, character-of-permutation-representation, character-table-of-s3, class-function, tensor-product-of-representations]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations, 절 끝 (p.35); 7.7 Decomposition of the Representation V ⊗ V, Theorem 7.14 (p.36–37), Theorem 7.15 (p.37)"
    checked: original
    note: "출처 7.7의 Theorem 7.14(p.36–37)는 C-표현 (ρ, V) 에서 'V ⊗ V = Sym2(V) ⊕ ∧2(V) where each of the subspaces Sym2(V) and ∧2(V) are G-invariant' 를 진술하고, 증명에서 θ(x) = x, θ(x) = −x 인 텐서로 두 부분공간을 정의하며 차원 n(n+1)/2, n(n−1)/2 를 적고 'V ⊗ V = Sym2(V) ⊕ ∧2(V) as G-spaces' 로 끝맺는다. 이 항목의 (1)이 이것이다. Theorem 7.15(p.37)는 두 지표를 χS(g) = ½(χ(g)² + χ(g²)), χA(g) = ½(χ(g)² − χ(g²)) 로 적고 ρ(g) 를 대각화해 고윳값으로 증명한다. 이 항목의 (2)가 그 식이고, 증명은 대각화 대신 대칭 텐서와 교대 텐서의 (7)의 대각합 공식을 P = ρ(g) 에 쓴다. 7.6절 끝(p.35)은 V ⊗ V, Sym^d V, ∧^d(V) 가 표현이 된다고 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.10절 Tensor products, Problem 1.49 (d), (e), (f) (p.18); 4.1절 Frobenius-Schur indicator, Theorem 4.4 의 증명 (p.47–48); 3.9절, Example 3.16 (p.42); 3.10절 Problems, Problem 3.17 (b) (p.43)"
    checked: original
    note: "출처 Problem 1.49 (d)(p.18)는 SⁿV, ∧ⁿV 를 V^{⊗n} 의 몫공간으로 정의하고, (e)는 표수 0 에서 이들을 T = sT, T = −sT 인 텐서의 공간과 동일시하게 하며, (f)는 SⁿA, ∧ⁿA 의 대각합을 고윳값으로 구하게 한다. 이 항목은 몫공간을 쓰지 않고 (e)의 꼴, 곧 대칭 텐서와 교대 텐서의 부분공간으로 둔다. Theorem 4.4 의 증명(p.47–48)은 Tr|S²V(A ⊗ A) = Σ_{i≤j} λ_iλ_j, Tr|Λ²V(A ⊗ A) = Σ_{i<j} λ_iλ_j 에서 둘의 차가 Tr(A²) 임을 보이고 χ_V(g²) = χ_{S²V}(g) − χ_{Λ²V}(g) 로 쓴다. 이 항목의 (2)의 마지막 식이 그것이다. 3.9절 Example 3.16(p.42)의 S₃ 표는 C² ⊗ C² = C₊ ⊕ C₋ ⊕ C² 를 적는데, 반례 'S₃의 2차원 기약 표현의 대칭 제곱은 기약이 아니다' 의 표현과 같은 대상의 텐서곱 제곱이다. 3.10절 Problem 3.17 (b)(p.43)도 정N각형의 대칭군의 2차원 표현 V 의 V ⊗ V 를 나누라고 하는데, N = 3 이면 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $1$차원 표현이 정하는 준동형 $\lambda$는 [[representation-examples|표현의 예]]의 (2)의 (ii), 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], $G$-불변 부분공간 $W$와 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 표현의 직합과 내부 직합은 [[direct-sum-of-representations|표현의 직합]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 표현의 텐서곱 $(V \otimes V, \rho \otimes \rho)$는 [[tensor-product-of-representations|표현의 텐서곱]]의 것이다. 자리 바꾸기 $s = s_{V,V}$, 대칭 제곱 $\operatorname{Sym}^2 V$, 교대 제곱 $\wedge^2 V$는 [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 것이다.

**표현의 대칭 제곱과 교대 제곱.** $(V, \rho)$가 $G$의 표현이면, 아래 (1)에 의해 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 표현 $(V \otimes V, \rho \otimes \rho)$의 $G$-불변 부분공간이다. 부분표현
$$
\begin{aligned}
&\bigl(\operatorname{Sym}^2 V, (\rho \otimes \rho)_{\operatorname{Sym}^2 V}\bigr), \\
&\bigl(\wedge^2 V, (\rho \otimes \rho)_{\wedge^2 V}\bigr)
\end{aligned}
$$
을 각각 $(V, \rho)$의 **대칭 제곱**(symmetric square), **교대 제곱**(alternating square)이라 하고, 그 지표를 $\chi_{\operatorname{Sym}^2 V}$, $\chi_{\wedge^2 V}$로 쓴다.

다음이 성립한다. $(V, \rho)$는 $G$의 표현이고 $n = \dim_{\mathbb{C}} V$이다.

1. (분해) $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 $V \otimes V$의 $G$-불변 부분공간이고, $V \otimes V$는 이 둘의 내부 직합이다. 따라서 $(V \otimes V, \rho \otimes \rho)$는 대칭 제곱과 교대 제곱의 직합과 표현으로서 동형이다. 두 부분표현의 차원은
   $$
   \begin{aligned}
   2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V &= n(n + 1), \\
   2 \dim_{\mathbb{C}} \wedge^2 V &= n(n - 1)
   \end{aligned}
   $$
   을 만족한다.
2. (지표) 모든 $g \in G$에서
   $$
   \begin{aligned}
   2\chi_{\operatorname{Sym}^2 V}(g) &= \chi_V(g)^2 + \chi_V(g^2), \\
   2\chi_{\wedge^2 V}(g) &= \chi_V(g)^2 - \chi_V(g^2)
   \end{aligned}
   $$
   이다. 따라서 $\chi_{\operatorname{Sym}^2 V} + \chi_{\wedge^2 V} = \chi_V^2$이고, 모든 $g \in G$에서 $\chi_{\operatorname{Sym}^2 V}(g) - \chi_{\wedge^2 V}(g) = \chi_V(g^2)$이다.
3. (동형을 지킨다) $(W, \rho')$도 $G$의 표현이고 $(V, \rho) \cong (W, \rho')$이면, 두 표현의 대칭 제곱끼리, 교대 제곱끼리 표현으로서 동형이다.
4. ($1$차원) $n = 1$이고 $\lambda$가 $(V, \rho)$가 정하는 준동형이면 $\wedge^2 V = \{0\}$이고 $\operatorname{Sym}^2 V = V \otimes V$이며, 모든 $g \in G$에서 $\chi_{\operatorname{Sym}^2 V}(g) = \lambda(g)^2$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, the homomorphism $\lambda$ of a one-dimensional representation, isomorphism $\cong$, $G$-invariant subspaces $W$ and subrepresentations $(W, \rho_W)$, direct sums and internal direct sums, irreducible representations, characters $\chi_V$, and the tensor product representation $(V \otimes V, \rho \otimes \rho)$ are those of the corresponding entries. The swap $s = s_{V,V}$, the symmetric square $\operatorname{Sym}^2 V$ and the alternating square $\wedge^2 V$ are those of the entry on symmetric and alternating tensors.

**Symmetric and alternating squares of a representation.** If $(V, \rho)$ is a representation of $G$, then by (1) below $\operatorname{Sym}^2 V$ and $\wedge^2 V$ are $G$-invariant subspaces of the representation $(V \otimes V, \rho \otimes \rho)$. The subrepresentations $\bigl(\operatorname{Sym}^2 V, (\rho \otimes \rho)_{\operatorname{Sym}^2 V}\bigr)$ and $\bigl(\wedge^2 V, (\rho \otimes \rho)_{\wedge^2 V}\bigr)$ are called the **symmetric square** and the **alternating square** of $(V, \rho)$, and their characters are written $\chi_{\operatorname{Sym}^2 V}$ and $\chi_{\wedge^2 V}$.

The following hold, where $(V, \rho)$ is a representation of $G$ and $n = \dim_{\mathbb{C}} V$.

1. (Decomposition) $\operatorname{Sym}^2 V$ and $\wedge^2 V$ are $G$-invariant subspaces of $V \otimes V$, and $V \otimes V$ is their internal direct sum. Hence $(V \otimes V, \rho \otimes \rho)$ is isomorphic to the direct sum of the symmetric and alternating squares. Their dimensions satisfy $2 \dim_{\mathbb{C}} \operatorname{Sym}^2 V = n(n + 1)$ and $2 \dim_{\mathbb{C}} \wedge^2 V = n(n - 1)$.
2. (Characters) For all $g \in G$,
   $$
   \begin{aligned}
   2\chi_{\operatorname{Sym}^2 V}(g) &= \chi_V(g)^2 + \chi_V(g^2), \\
   2\chi_{\wedge^2 V}(g) &= \chi_V(g)^2 - \chi_V(g^2).
   \end{aligned}
   $$
   Hence $\chi_{\operatorname{Sym}^2 V} + \chi_{\wedge^2 V} = \chi_V^2$, and $\chi_{\operatorname{Sym}^2 V}(g) - \chi_{\wedge^2 V}(g) = \chi_V(g^2)$ for all $g \in G$.
3. (Preservation of isomorphism) If $(W, \rho')$ is also a representation of $G$ and $(V, \rho) \cong (W, \rho')$, then their symmetric squares are isomorphic, and so are their alternating squares.
4. (Dimension one) If $n = 1$ and $\lambda$ is the homomorphism determined by $(V, \rho)$, then $\wedge^2 V = \{0\}$, $\operatorname{Sym}^2 V = V \otimes V$, and $\chi_{\operatorname{Sym}^2 V}(g) = \lambda(g)^2$ for all $g \in G$.
:::

## 직관

$V \otimes V$에는 자리 바꾸기 $s$가 있고, 모든 텐서는 $s$가 그대로 두는 부분과 부호를 바꾸는 부분으로 꼭 한 가지로 나뉩니다. $\rho(g) \otimes \rho(g)$는 두 자리에 같은 사상을 쓰므로 $s$와 바뀌고, 그래서 두 부분을 각각 자기 안으로 보냅니다. 이렇게 텐서곱 표현이 두 조각으로 갈라집니다.

지표 공식은 대각합에서 옵니다. 대칭 텐서와 교대 텐서의 (7)이 $P \otimes P$를 두 부분공간으로 제한한 대각합을 $(\operatorname{tr} P)^2$과 $\operatorname{tr}(P \circ P)$로 적어 주고, $P = \rho(g)$이면 $P \circ P = \rho(g^2)$이므로 $\chi_V(g)^2$과 $\chi_V(g^2)$이 나옵니다. 고윳값을 쓰는 출처의 증명과 같은 식이지만, 여기서는 $\rho(g)$를 대각화하지 않습니다.

## 증명

:::idea
(1)은 1단원의 분해와 불변성을 표현의 말로 옮긴 것입니다. (2)는 부분표현의 $\rho_W(g)$가 $\rho(g)$를 $W$로 제한한 사상이라는 것과 1단원의 (7)입니다. (3)은 지표가 $\chi_V$만으로 정해진다는 것과 "지표가 같으면 동형"입니다.
:::

:::proof
**1의 증명.** [[symmetric-and-alternating-tensors|대칭 텐서와 교대 텐서]]의 (1)의 (iii)에 의해 $\operatorname{Sym}^2 V$와 $\wedge^2 V$는 $V \otimes V$의 부분공간이다. $g \in G$이면 $(\rho \otimes \rho)(g) = \rho(g) \otimes \rho(g)$이고 $\rho(g) \in L(V, V)$이므로, 대칭 텐서와 교대 텐서의 (5)에 의해 두 부분공간은 $(\rho \otimes \rho)(g)$-불변이다. 따라서 둘은 [[subrepresentation|부분표현]]의 뜻에서 $G$-불변이다.

대칭 텐서와 교대 텐서의 (2)에 의해 $\operatorname{Sym}^2 V \cap \wedge^2 V = \{0\}$이고 모든 $B \in V \otimes V$가 $B = B_+ + B_-$로 두 부분공간의 원소의 합이므로 $\operatorname{Sym}^2 V + \wedge^2 V = V \otimes V$이다. [[direct-sum-of-representations|표현의 직합]]의 (3)의 (iii)에 의해 $V \otimes V$는 두 부분공간의 내부 직합이고
$$
\begin{aligned}
&(V \otimes V, \rho \otimes \rho) \\
&\quad \cong \bigl(\operatorname{Sym}^2 V \oplus \wedge^2 V, \\
&\qquad (\rho \otimes \rho)_{\operatorname{Sym}^2 V} \oplus (\rho \otimes \rho)_{\wedge^2 V}\bigr)
\end{aligned}
$$
이다. 차원은 대칭 텐서와 교대 텐서의 (4)의 (iii)이다.

**2의 증명.** $g \in G$이고 $P = \rho(g)$라 하자. 부분표현의 정의에 의해 $(\rho \otimes \rho)_{\operatorname{Sym}^2 V}(g)$는 $\operatorname{Sym}^2 V$의 원소 $B$를 $(P \otimes P)B$로 보내는 사상, 곧 [[invariant-subspace-over-a-field|체 위의 불변 부분공간]]의 뜻에서 $P \otimes P$를 불변 부분공간 $\operatorname{Sym}^2 V$로 제한한 사상 $(P \otimes P)|_{\operatorname{Sym}^2 V}$이다. 교대 제곱에서도 같다. [[character-of-a-representation|표현의 지표]]의 정의에 의해
$$
\begin{aligned}
\chi_{\operatorname{Sym}^2 V}(g) &= \operatorname{tr}\bigl((P \otimes P)|_{\operatorname{Sym}^2 V}\bigr), \\
\chi_{\wedge^2 V}(g) &= \operatorname{tr}\bigl((P \otimes P)|_{\wedge^2 V}\bigr)
\end{aligned}
$$
이고 $\operatorname{tr} P = \chi_V(g)$이다. $\rho$는 준동형이므로 $P \circ P = \rho(g)\rho(g) = \rho(g^2)$이고 $\operatorname{tr}(P \circ P) = \chi_V(g^2)$이다. 이것들을 대칭 텐서와 교대 텐서의 (7)에 넣으면 두 등식이 나온다. 두 등식을 더하면 $2\chi_{\operatorname{Sym}^2 V}(g) + 2\chi_{\wedge^2 V}(g) = 2\chi_V(g)^2$이고 빼면 $2\chi_{\operatorname{Sym}^2 V}(g) - 2\chi_{\wedge^2 V}(g) = 2\chi_V(g^2)$이며, 양쪽을 $2$로 나누면 나머지 두 등식이 나온다. 여기서 $\chi_V^2$은 $\mathbb{C}^G$의 원소 $\chi_V$를 점마다 제곱한 함수이다.

**3의 증명.** 표현의 지표의 (3)에 의해 $\chi_V = \chi_W$이다. (2)에 의해 두 대칭 제곱의 지표는 모든 $g$에서 $\tfrac{1}{2}\bigl(\chi_V(g)^2 + \chi_V(g^2)\bigr)$로 같고, 두 교대 제곱의 지표도 같다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 대칭 제곱끼리, 교대 제곱끼리 표현으로서 동형이다.

**4의 증명.** 대칭 텐서와 교대 텐서의 (4)의 (iii)에 의해 $n \le 1$이면 $\wedge^2 V = \{0\}$이다. (1)에 의해 $V \otimes V = \operatorname{Sym}^2 V + \wedge^2 V = \operatorname{Sym}^2 V$이다. [[linear-characters|1차원 지표]]의 (2)에 의해 $\chi_V = \lambda$이고, $\chi_{\wedge^2 V}$는 영표현의 지표라 모든 값이 $0$이다. (2)의 $\chi_{\operatorname{Sym}^2 V} + \chi_{\wedge^2 V} = \chi_V^2$에서 $\chi_{\operatorname{Sym}^2 V}(g) = \lambda(g)^2$이다.
:::

## 예시와 반례

:::example[$S_2$의 순열 표현의 두 제곱]
$X = \{1, 2\}$이고 $(\mathbb{C}^X, \rho_X)$가 [[permutation-representation|순열 표현과 정칙 표현]]의 $S_X$의 순열 표현이라 하자. $S_X$의 원소는 항등치환 $i$와 $\tau = (1\ 2)$이고, [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 고정점의 개수로 $\chi_{\mathbb{C}^X}(i) = 2$, $\chi_{\mathbb{C}^X}(\tau) = 0$이다. $i^2 = \tau^2 = i$이므로 (2)에 의해
$$
\begin{aligned}
\chi_{\operatorname{Sym}^2}(i) &= \tfrac{1}{2}(4 + 2) = 3, \\
\chi_{\operatorname{Sym}^2}(\tau) &= \tfrac{1}{2}(0 + 2) = 1, \\
\chi_{\wedge^2}(i) &= \tfrac{1}{2}(4 - 2) = 1, \\
\chi_{\wedge^2}(\tau) &= \tfrac{1}{2}(0 - 2) = -1
\end{aligned}
$$
이다(아래첨자의 $\mathbb{C}^X$를 줄였다). 교대 제곱은 $1$차원이고 지표가 부호 $\operatorname{sgn}$이므로, [[linear-characters|1차원 지표]]의 (2)와 (6)에 의해 $S_X$의 부호 표현과 동형이다. 실제로 $\wedge^2 \mathbb{C}^X$는 $e_1 \otimes e_2 - e_2 \otimes e_1$로 생성되고, $\tau$는 이것을 $e_2 \otimes e_1 - e_1 \otimes e_2$, 곧 그 $-1$배로 보낸다.
:::

:::counterexample[$S_3$의 2차원 기약 표현의 대칭 제곱은 기약이 아니다]
[[character-table-of-s3|S₃ 의 지표표]]의 (2)의 $2$차원 기약 지표 $\chi$를 지표로 갖는 표현 $(V, \rho)$를 생각하자. $\chi$는 켤레류 $\{i\}$, $T$, $C$에서 $2$, $0$, $-1$이다. $T$의 원소의 제곱은 $i$이고 $C$의 원소의 제곱은 $C$의 다른 원소이므로 세 켤레류의 원소 $g$에서 $\chi(g^2)$은 차례로 $2$, $2$, $-1$이다. (2)에 의해 $\chi_{\operatorname{Sym}^2 V}$는 차례로 $3$, $1$, $0$이고
$$
\begin{aligned}
&\langle \chi_{\operatorname{Sym}^2 V}, \chi_{\operatorname{Sym}^2 V} \rangle_G \\
&\quad = \tfrac{1}{6}(9 + 3 \cdot 1 + 2 \cdot 0) = 2
\end{aligned}
$$
이다([[class-function|류함수]]의 내적). [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 이 대칭 제곱은 기약 표현이 아니다. 실제로 $\chi_{\operatorname{Sym}^2 V} = u_{S_3} + \chi$이다. 같은 계산으로 $\chi_{\wedge^2 V}$는 차례로 $1$, $-1$, $1$, 곧 $\operatorname{sgn}$이다.
:::

## 확인 질문

:::check[(2)에 $g = e$를 넣으면 무엇이 나오는가?]
$\chi_V(e) = n$이고 $e^2 = e$이므로 $2\chi_{\operatorname{Sym}^2 V}(e) = n^2 + n$, $2\chi_{\wedge^2 V}(e) = n^2 - n$이다. 지표의 항등원에서의 값은 차원이므로 (1)의 차원 공식과 맞는다.
:::

:::check[$V = \{0\}$이면 두 제곱은 무엇인가?]
$n = 0$이므로 (1)의 차원 공식에서 두 부분공간의 차원은 $0$이고, 두 제곱은 모두 영표현이다. (2)의 오른쪽도 $0$이다.
:::

:::check[$(V, \rho)$가 자명한 표현이면 두 제곱은 어떤 표현인가?]
모든 $g$에서 $\rho(g) = i_V$이므로 $(\rho \otimes \rho)(g)$는 $V \otimes V$의 항등사상이고, 두 부분표현은 모두 자명한 표현이다. 지표로 보아도 $\chi_V(g) = \chi_V(g^2) = n$이라 (2)의 값은 $g$에 관계없이 $\tfrac{1}{2}n(n \pm 1)$이다.
:::
