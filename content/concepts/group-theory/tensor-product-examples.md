---
title: 텐서곱 표현의 분해 예
title_en: Examples of Decomposing Tensor Products
aliases: [텐서곱 분해의 예, S₃와 A₄와 S₄의 텐서곱, tensor product multiplicities, decomposing tensor products]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: S₃, A₄, S₄ 의 지표표로 텐서곱 표현과 그 대칭 제곱·교대 제곱의 지표를 기약 지표의 합으로 적는다. S₃ 의 2차원 기약 표현의 텐서곱 제곱은 자명한 표현, 부호 표현, 그 자신의 직합과 동형이고, A₄ 와 S₄ 의 3차원 기약 표현의 교대 제곱은 각각 그 자신, 부호를 곱한 표현과 동형이다.
requires: [group, complex-field, symmetric-group, cycle-permutation, alternating-group, conjugacy-class, representation-of-a-group, representation-examples, intertwining-map, direct-sum-of-representations, irreducible-representation, character-of-a-representation, linear-characters, character-determines-representation, irreducible-characters, character-table-of-s3, character-table-of-a4, character-table-of-s4, tensor-product-of-representations, symmetric-and-alternating-squares, roots-of-unity, class-function]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.9절 Computing tensor product multiplicities using character tables, Example 3.16 (p.42–43); 3.10절 Problems, Problem 3.17 (b) (p.43)"
    checked: original
    note: "출처 3.9절(p.42)은 N_{ij}^k = (χ_iχ_j, χ_k) 로 텐서곱의 기약 성분의 개수를 지표표로 구한다고 적고, Example 3.16(p.42–43)은 S₃, S₄, A₅ 의 기약 표현의 텐서곱을 표로 적는다. 이 항목의 (1)의 (i)은 그 S₃ 표의 C² ⊗ C² = C₊ ⊕ C₋ ⊕ C² 와, (1)의 (iii)은 같은 표의 C₋ ⊗ C² = C² 와 같은 결론이다. 3.10절 Problem 3.17 (b)(p.43)는 정N각형의 대칭군의 2차원 표현 V 의 V ⊗ V 를 기약 표현의 직합으로 나누라고 하는데, N = 3 이면 (1)의 (i)과 같은 물음이다. 출처의 S₄ 표기에서 C₃₊ 는 호환에서 값이 −1 인 3차원 표현(p.41 의 지표표)이므로 이 사이트의 sgn χ 에, C₃₋ 는 χ 에 해당한다. (3)의 (i)은 출처 표의 C₃₋ ⊗ C₃₋ = C₊ ⊕ C₂ ⊕ C₃₊ ⊕ C₃₋ 와, (3)의 (iii)은 C₂ ⊗ C₂ = C₊ ⊕ C₋ ⊕ C₂ 와 같은 결론이다. 출처의 A₅ 표(p.43)는 C₃₋ ⊗ C₃₋ 의 칸에 C ⊕ C₅ ⊕ C₃₊ 를 적는데, 출처 p.41 의 A₅ 지표표로 내적을 계산하면 이 텐서곱은 C₃₊ 를 품지 않고 C₃₋ 를 하나 품으므로 C ⊕ C₅ ⊕ C₃₋ 이다(C₃₊ ⊗ C₃₊ 의 칸 C ⊕ C₅ ⊕ C₃₊ 와 짝을 이룬다). 이 항목은 A₅ 를 다루지 않는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.6 Tensor Product of two Representations, Exercise 7.11, Exercise 7.12 (p.35); 7.7 Decomposition of the Representation V ⊗ V, Theorem 7.15 (p.37); 13장 Character Table of S5 (p.63–64)"
    checked: original
    note: "출처 Exercise 7.11(p.35)은 ρ^{⊗m} 의 지표가 χ^m 임을 보이게 하고, Exercise 7.12 는 V^{⊗n} 을 Sym^i(V) 와 ∧^j(V) 로 분해할 수 있는지 묻는다. 이 항목의 계산은 n = 2 에서 표현의 텐서곱의 지표 공식과 Theorem 7.15(p.37)의 대칭 제곱·교대 제곱의 지표 공식을 S₃, A₄, S₄ 에 쓴 것이다. 예시 'S₃의 2차원 기약 표현의 세제곱'은 Exercise 7.11 의 m = 3 인 경우를 S₃ 에서 본 것이다. 13장(p.63–64)은 S₅ 의 4차원 기약 지표 χ₃ 의 χ_A, χ_S 를 계산해 χ_A 가 기약이고 χ_S = χ₁ + χ₃ + ψ 라고 적는데, 이 항목처럼 대칭 제곱·교대 제곱의 지표를 지표표로 나누는 같은 발상이다(군은 다르다)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
표현, 표현의 동형 $\cong$, 표현의 직합, 기약 표현, 지표 $\chi_V$와 $u_G$, $\mathbb{C}^G$의 원소의 점마다의 합과 곱, $\operatorname{Irr}(G)$는 [[representation-of-a-group|군의 표현]], [[intertwining-map|얽힘 사상과 표현의 동형]], [[direct-sum-of-representations|표현의 직합]], [[irreducible-representation|기약 표현]], [[character-of-a-representation|표현의 지표]], [[linear-characters|1차원 지표]], [[irreducible-characters|기약 지표 전체]]의 것이다. 표현의 텐서곱 $(V \otimes V, \rho \otimes \rho)$와 그 지표 $\chi_{V \otimes V}$는 [[tensor-product-of-representations|표현의 텐서곱]], 대칭 제곱과 교대 제곱과 그 지표 $\chi_{\operatorname{Sym}^2 V}$, $\chi_{\wedge^2 V}$는 [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 것이다. $S_3$의 켤레류 $T$, $C$와 기약 지표 $\chi$, $\operatorname{sgn}$은 [[character-table-of-s3|S₃ 의 지표표]], $A_4$의 켤레류 $D$와 기약 지표 $\lambda_0$, $\lambda_1$, $\lambda_2$, $\chi$는 [[character-table-of-a4|A₄ 의 지표표]], $S_4$의 켤레류 $T$, $D$, $C$, $F$와 기약 지표 $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$는 [[character-table-of-s4|S₄ 의 지표표]]의 것이다. 세 지표표에서 같은 글자 $\chi$가 서로 다른 군의 지표를 가리키므로, 아래에서는 번호마다 군을 밝힌다.

다음이 성립한다.

1. ($S_3$) $(V, \rho)$가 $S_3$의 표현이고 $\chi_V = \chi$라 하자($\chi$는 $S_3$의 $2$차원 기약 지표).
   - (i) $\chi_{V \otimes V} = u_{S_3} + \operatorname{sgn} + \chi$이다. 따라서 $(V \otimes V, \rho \otimes \rho)$는 $\mathbb{C}^1$ 위의 자명한 표현, 부호 표현, $(V, \rho)$의 직합과 동형이다.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = u_{S_3} + \chi$이고 $\chi_{\wedge^2 V} = \operatorname{sgn}$이다. 따라서 교대 제곱은 부호 표현과 동형이다.
   - (iii) 부호 표현과 $(V, \rho)$의 텐서곱은 $(V, \rho)$와 동형이다.
2. ($A_4$) $(V, \rho)$가 $A_4$의 표현이고 $\chi_V = \chi$라 하자($\chi$는 $A_4$의 $3$차원 기약 지표).
   - (i) $\chi_{V \otimes V} = \lambda_0 + \lambda_1 + \lambda_2 + 2\chi$이다.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = \lambda_0 + \lambda_1 + \lambda_2 + \chi$이고 $\chi_{\wedge^2 V} = \chi$이다. 따라서 교대 제곱은 $(V, \rho)$와 동형이다.
3. ($S_4$) $(V, \rho)$가 $S_4$의 표현이고 $\chi_V = \chi$라 하자($\chi$는 $S_4$의 기약 지표로서 호환에서 값이 $1$인 것).
   - (i) $\chi_{V \otimes V} = u_{S_4} + \xi + \chi + \operatorname{sgn}\chi$이다.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = u_{S_4} + \xi + \chi$이고 $\chi_{\wedge^2 V} = \operatorname{sgn}\chi$이다. 따라서 교대 제곱은 기약 표현이고, 지표가 $\operatorname{sgn}\chi$인 모든 표현과 동형이다.
   - (iii) $(W, \rho')$이 $S_4$의 표현이고 $\chi_W = \xi$이면 $\chi_{W \otimes W} = u_{S_4} + \operatorname{sgn} + \xi$이다.
:::

:::english
Representations, isomorphism $\cong$, direct sums, irreducible representations, characters $\chi_V$ and $u_G$, pointwise sums and products in $\mathbb{C}^G$, and $\operatorname{Irr}(G)$ are those of the corresponding entries. The tensor product $(V \otimes V, \rho \otimes \rho)$ with character $\chi_{V \otimes V}$, and the symmetric and alternating squares with characters $\chi_{\operatorname{Sym}^2 V}$, $\chi_{\wedge^2 V}$, are those of the corresponding entries. The classes $T$, $C$ and characters $\chi$, $\operatorname{sgn}$ of $S_3$, the class $D$ and characters $\lambda_0, \lambda_1, \lambda_2, \chi$ of $A_4$, and the classes $T, D, C, F$ and characters $\operatorname{sgn}, \chi, \operatorname{sgn}\chi, \xi$ of $S_4$ are those of the character tables of these groups. The same letter $\chi$ denotes characters of different groups in the three tables, so each item below names its group.

The following hold.

1. ($S_3$) Let $(V, \rho)$ be a representation of $S_3$ with $\chi_V = \chi$, the two-dimensional irreducible character of $S_3$.
   - (i) $\chi_{V \otimes V} = u_{S_3} + \operatorname{sgn} + \chi$. Hence $(V \otimes V, \rho \otimes \rho)$ is isomorphic to the direct sum of the trivial representation on $\mathbb{C}^1$, the sign representation and $(V, \rho)$.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = u_{S_3} + \chi$ and $\chi_{\wedge^2 V} = \operatorname{sgn}$. Hence the alternating square is isomorphic to the sign representation.
   - (iii) The tensor product of the sign representation with $(V, \rho)$ is isomorphic to $(V, \rho)$.
2. ($A_4$) Let $(V, \rho)$ be a representation of $A_4$ with $\chi_V = \chi$, the three-dimensional irreducible character of $A_4$.
   - (i) $\chi_{V \otimes V} = \lambda_0 + \lambda_1 + \lambda_2 + 2\chi$.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = \lambda_0 + \lambda_1 + \lambda_2 + \chi$ and $\chi_{\wedge^2 V} = \chi$. Hence the alternating square is isomorphic to $(V, \rho)$.
3. ($S_4$) Let $(V, \rho)$ be a representation of $S_4$ with $\chi_V = \chi$, the irreducible character of $S_4$ taking the value $1$ at transpositions.
   - (i) $\chi_{V \otimes V} = u_{S_4} + \xi + \chi + \operatorname{sgn}\chi$.
   - (ii) $\chi_{\operatorname{Sym}^2 V} = u_{S_4} + \xi + \chi$ and $\chi_{\wedge^2 V} = \operatorname{sgn}\chi$. Hence the alternating square is irreducible and isomorphic to every representation with character $\operatorname{sgn}\chi$.
   - (iii) If $(W, \rho')$ is a representation of $S_4$ with $\chi_W = \xi$, then $\chi_{W \otimes W} = u_{S_4} + \operatorname{sgn} + \xi$.
:::

## 직관

텐서곱의 지표는 지표의 곱이고, 대칭 제곱과 교대 제곱의 지표는 $\chi_V(g)^2$과 $\chi_V(g^2)$으로 정해집니다. 그래서 지표표 한 장과 "각 켤레류의 원소를 제곱하면 어느 켤레류로 가는가"만 알면 계산이 끝납니다. 얻은 함수를 기약 지표의 합으로 적는 것은 켤레류마다 값을 맞춰 보는 일이고, 지표가 같으면 표현이 동형이므로 그 합이 곧 기약 성분의 목록입니다.

## 증명

:::idea
모든 지표는 켤레류 위에서 상수이므로, 함수의 등식은 켤레류마다 대표 원소 하나에서 값을 맞춰 보면 됩니다. 대표의 제곱이 어느 켤레류에 드는지는 위수와 직접 계산으로 압니다.
:::

:::proof
**공통.** 이 증명의 등식의 양쪽은 모두 지표들의 합이거나 곱이다. [[character-of-a-representation|표현의 지표]]의 (2)에 의해 지표는 켤레류 위에서 상수이므로 그 합과 곱도 그렇다. 따라서 두 쪽이 같다는 것은 각 켤레류의 원소 하나에서 값이 같다는 것으로 충분하다. 또 [[tensor-product-of-representations|표현의 텐서곱]]의 (2)에 의해 $\chi_{V \otimes V} = \chi_V^2$이고, [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 (2)에 의해
$$
\begin{aligned}
2\chi_{\operatorname{Sym}^2 V}(g) &= \chi_V(g)^2 + \chi_V(g^2), \\
2\chi_{\wedge^2 V}(g) &= \chi_V(g)^2 - \chi_V(g^2)
\end{aligned}
$$
이다. 지표의 합이 기약 지표 $\psi_1, \dots, \psi_k$의 합이고 $\psi_j = \chi_{U_j}$인 표현 $(U_j, \sigma_j)$가 있으면, 표현의 지표의 (4)의 (ii)에 의해 그 직합의 지표도 $\psi_1 + \cdots + \psi_k$이므로 [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 둘은 동형이다. 아래의 "따라서"는 모두 이것이다.

**1의 증명.** [[character-table-of-s3|S₃ 의 지표표]]의 (1)의 켤레류 $\{i\}$, $T$, $C$의 대표로 $i$, $(1\ 2)$, $(1\ 2\ 3)$을 잡는다. $(1\ 2)^2 = i$이고 $(1\ 2\ 3)^2 = (1\ 3\ 2) \in C$이다. 지표표의 (2)에 의해 $\chi$의 세 대표에서의 값은 $2$, $0$, $-1$이므로 $\chi(g^2)$은 $2$, $2$, $-1$이고 $\chi(g)^2$은 $4$, $0$, $1$이다.

(i) $u_{S_3} + \operatorname{sgn} + \chi$의 값은 $1 + 1 + 2 = 4$, $1 - 1 + 0 = 0$, $1 + 1 - 1 = 1$이므로 $\chi_V^2$과 같다. $u_{S_3}$은 [[representation-examples|표현의 예]]의 (1)의 $\mathbb{C}^1$ 위의 자명한 표현의 지표이고 $\operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 (6)에 의해 부호 표현의 지표이므로, 공통의 문단에 의해 동형이 따른다.

(ii) $\chi_{\operatorname{Sym}^2 V}$의 값은 $\tfrac{1}{2}(4 + 2) = 3$, $\tfrac{1}{2}(0 + 2) = 1$, $\tfrac{1}{2}(1 - 1) = 0$이고, $u_{S_3} + \chi$의 값도 $3$, $1$, $0$이다. $\chi_{\wedge^2 V}$의 값은 $\tfrac{1}{2}(4 - 2) = 1$, $\tfrac{1}{2}(0 - 2) = -1$, $\tfrac{1}{2}(1 + 1) = 1$이고 $\operatorname{sgn}$의 값과 같다. 동형은 공통의 문단에 의해 따른다.

(iii) 부호 표현을 $(W, \rho')$이라 하면 $\chi_W = \operatorname{sgn}$이므로, 표현의 텐서곱의 (2)에 의해 $\chi_{W \otimes V} = \operatorname{sgn}\chi$이다. 값은 $2$, $0$, $-1$이라 $\chi$와 같으므로 지표가 표현을 정한다의 (1)에 의해 $(V, \rho)$와 동형이다.

**2의 증명.** [[character-table-of-a4|A₄ 의 지표표]]의 (1)의 켤레류 $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$의 대표로 $i$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 3\ 2)$를 잡는다. [[alternating-group|교대군]]의 (5)에 의해 $D$의 원소의 위수는 $2$이므로 $((1\ 2)(3\ 4))^2 = i$이고, $(1\ 2\ 3)^2 = (1\ 3\ 2)$, $(1\ 3\ 2)^2 = (1\ 2\ 3)$이다. 지표표의 (2)에 의해 $\chi$의 값은 $3$, $-1$, $0$, $0$이므로 $\chi(g^2)$은 $3$, $3$, $0$, $0$이고 $\chi(g)^2$은 $9$, $1$, $0$, $0$이다. 지표표에서 $\lambda_k$의 값은 $1$, $1$, $\omega^k$, $\omega^{2k}$이고 $1 + \omega + \omega^2 = 0$이다(지표표의 $\omega = \omega_3$에 대한 [[roots-of-unity|1 의 거듭제곱근]]의 (6)).

(i) $\lambda_0 + \lambda_1 + \lambda_2 + 2\chi$의 값은 $3 + 6 = 9$, $3 - 2 = 1$, $0 + 0 = 0$, $0 + 0 = 0$이다. 셋째와 넷째 값에서 $\lambda_0 + \lambda_1 + \lambda_2$의 값은 $1 + \omega + \omega^2$과 $1 + \omega^2 + \omega^4 = 1 + \omega^2 + \omega$이다.

(ii) $\chi_{\operatorname{Sym}^2 V}$의 값은 $\tfrac{1}{2}(9 + 3) = 6$, $\tfrac{1}{2}(1 + 3) = 2$, $0$, $0$이고 $\lambda_0 + \lambda_1 + \lambda_2 + \chi$의 값은 $3 + 3 = 6$, $3 - 1 = 2$, $0$, $0$이다. $\chi_{\wedge^2 V}$의 값은 $\tfrac{1}{2}(9 - 3) = 3$, $\tfrac{1}{2}(1 - 3) = -1$, $0$, $0$이라 $\chi$의 값과 같고, 지표가 표현을 정한다의 (1)에 의해 교대 제곱은 $(V, \rho)$와 동형이다.

**3의 증명.** [[character-table-of-s4|S₄ 의 지표표]]의 (1)의 켤레류 $\{i\}$, $T$, $D$, $C$, $F$의 대표로 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$를 잡는다. $(1\ 2)^2 = i$, $((1\ 2)(3\ 4))^2 = i$, $(1\ 2\ 3)^2 = (1\ 3\ 2) \in C$이고, $(1\ 2\ 3\ 4)^2$은 $1$을 $3$으로, $3$을 $1$로, $2$를 $4$로, $4$를 $2$로 보내므로 $(1\ 3)(2\ 4) \in D$이다. 지표표의 (3)에 의해 다섯 대표에서
$$
\begin{aligned}
\operatorname{sgn} &: 1, -1, 1, 1, -1, \\
\chi &: 3, 1, -1, 0, -1, \\
\operatorname{sgn}\chi &: 3, -1, -1, 0, 1, \\
\xi &: 2, 0, 2, -1, 0
\end{aligned}
$$
이다. 따라서 $\chi(g^2)$은 $3$, $3$, $3$, $0$, $-1$이고 $\chi(g)^2$은 $9$, $1$, $1$, $0$, $1$이다.

(i) $u_{S_4} + \xi + \chi + \operatorname{sgn}\chi$의 값은 $1 + 2 + 3 + 3 = 9$, $1 + 0 + 1 - 1 = 1$, $1 + 2 - 1 - 1 = 1$, $1 - 1 + 0 + 0 = 0$, $1 + 0 - 1 + 1 = 1$이다.

(ii) $\chi_{\operatorname{Sym}^2 V}$의 값은 $\tfrac{1}{2}(9 + 3) = 6$, $\tfrac{1}{2}(1 + 3) = 2$, $\tfrac{1}{2}(1 + 3) = 2$, $0$, $\tfrac{1}{2}(1 - 1) = 0$이고, $u_{S_4} + \xi + \chi$의 값은 $6$, $2$, $2$, $0$, $0$이다. $\chi_{\wedge^2 V}$의 값은 $\tfrac{1}{2}(9 - 3) = 3$, $\tfrac{1}{2}(1 - 3) = -1$, $\tfrac{1}{2}(1 - 3) = -1$, $0$, $\tfrac{1}{2}(1 + 1) = 1$이라 $\operatorname{sgn}\chi$의 값과 같다. $\operatorname{sgn}\chi \in \operatorname{Irr}(S_4)$이므로 [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 교대 제곱은 기약 표현이고, 지표가 표현을 정한다의 (1)에 의해 지표가 $\operatorname{sgn}\chi$인 모든 표현과 동형이다.

(iii) $\chi_{W \otimes W} = \xi^2$의 값은 $4$, $0$, $4$, $1$, $0$이고 $u_{S_4} + \operatorname{sgn} + \xi$의 값은 $1 + 1 + 2 = 4$, $1 - 1 + 0 = 0$, $1 + 1 + 2 = 4$, $1 + 1 - 1 = 1$, $1 - 1 + 0 = 0$이다.
:::

## 예시와 반례

:::example[$S_3$의 $2$차원 기약 표현의 세제곱]
(1)의 $(V, \rho)$에서 $(V \otimes V) \otimes V$의 지표는 [[tensor-product-of-representations|표현의 텐서곱]]의 (2)를 두 번 써서 $\chi^3$이고, 값은 $8$, $0$, $-1$이다. 이것은 $u_{S_3} + \operatorname{sgn} + 3\chi$의 값 $1 + 1 + 6$, $1 - 1 + 0$, $1 + 1 - 3$과 같다. 텐서곱 제곱의 분해 $u_{S_3} + \operatorname{sgn} + \chi$에 $\chi$를 곱해 $\chi + \operatorname{sgn}\chi + \chi^2 = \chi + \chi + (u_{S_3} + \operatorname{sgn} + \chi)$로 얻어도 같다.
:::

:::counterexample[$S_4$의 $3$차원 기약 표현의 교대 제곱]
교대 제곱의 차원은 [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 (1)에 의해 $\tfrac{1}{2}n(n - 1)$이므로, 이것이 $n$과 같은 것은 $n = 0$이거나 $n = 3$일 때뿐이다. (2)의 (ii)는 $n = 3$에서 실제로 교대 제곱이 원래 표현과 동형인 예이다. 한편 $n = 3$이라도 동형이 아닐 수 있다. (3)의 (ii)에서 $S_4$의 $\chi$의 교대 제곱의 지표는 $\operatorname{sgn}\chi$이고, 호환에서 $\operatorname{sgn}\chi$는 $-1$, $\chi$는 $1$이라 둘은 다른 함수이므로 지표가 표현을 정한다의 (1)에 의해 교대 제곱은 $(V, \rho)$와 동형이 아니다.
:::

## 확인 질문

:::check[(1)의 (i)에서 차원은 맞는가?]
$\dim(V \otimes V) = 4$이고, 자명한 표현과 부호 표현은 $1$차원, $(V, \rho)$는 $2$차원이라 합이 $4$이다. 값의 등식의 $i$에서의 값 $4 = 1 + 1 + 2$가 바로 이 셈이다.
:::

:::check[(2)의 (i)에서 $\chi$는 몇 번 나타나는가?]
두 번이다. [[irreducible-characters|기약 지표 전체]]의 (1)의 정규직교성에 의해 $\langle \chi_{V \otimes V}, \chi \rangle_{A_4}$는 (2)의 (i)의 $\chi$의 계수 $2$이다. [[class-function|류함수]]의 내적을 켤레류별로 직접 계산해도 $\tfrac{1}{12}(1 \cdot 9 \cdot 3 + 3 \cdot 1 \cdot (-1) + 4 \cdot 0 + 4 \cdot 0) = 2$이다.
:::
