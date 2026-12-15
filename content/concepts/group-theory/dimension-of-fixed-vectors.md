---
title: 불변 벡터의 차원
title_en: Dimension of the Invariant Vectors
aliases: [불변 벡터의 차원 공식, 고정 벡터의 차원, 지표의 평균, 자명한 표현의 중복도, dimension of fixed vectors, dimension of invariants, average of a character]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현에서 불변 벡터의 공간 V^G 의 차원은 지표의 평균 (1/|G|) Σ χ_V(g) 이고, 이것은 지표와 상수함수 1 의 내적이다. 그래서 지표의 값을 모두 더하면 |G| · dim V^G 이고, 불변 벡터가 0 뿐인 것은 정확히 이 합이 0 일 때이다. 기약 표현이면 이 평균은 자명한 1차원 표현과 동형일 때 1, 아니면 0 이다.
requires: [group, permutation-representation, permutation-representation-splits, complex-field, complex-conjugate, complex-inner-product-space, field, dimension-over-a-field, span-and-independence-over-a-field, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, averaging-over-a-group, character-of-a-representation, class-function, orthogonality-of-irreducible-characters]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 의 증명 (p.37)"
    checked: original
    note: "출처 Theorem 3.8 의 증명(p.37)은 P = (1/|G|) Σ_{g∈G} g 가 모든 표현 X 에서 불변 벡터의 부분공간 X^G 로의 G-불변 사영이라 적고, 그 대각합이 dim X^G 라는 것을 X = V ⊗ W* 에 써서 (χ_V, χ_W) = dim Hom_G(W, V) 를 얻는다. 이 항목의 (1)은 그 가운데 아무 표현 V 에서 (1/|G|) Σ χ_V(g) = dim V^G 라는 단계를 진술로 둔 것이고, 사영의 대각합은 군에 대한 평균 항목의 (6)의 (iv)를 썼다. (3)은 Theorem 3.8 의 둘째 진술(V, W 가 기약이면 동형일 때 1, 아닐 때 0)을 W 가 자명한 1차원 표현일 때 쓴 것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, Exercise 11.24 (p.53); 10장 Orthogonality Relations, Theorem 10.4 (p.46); 12장 Examples, 12.2절, Exercise 12.14 (p.61)"
    checked: original
    note: "출처 Exercise 11.24(p.53)는 기약 지표 χ 에서 Σ_{g∈G} χ(g) = 0 임을 보이게 하고, 힌트로 자명한 지표와의 내적을 보라고 적는다. 이것은 (3)과 (2)를 합친 것이다. 다만 출처의 진술은 χ 가 자명한 지표일 때(합이 |G|)를 빼지 않고 적는다. 이 항목의 (3)은 그 경우를 나누어 진술한다. Theorem 10.4(p.46)는 V 를 기약 표현의 직합으로 나눌 때 기약 표현 W_j 와 동형인 조각의 개수가 ⟨χ, χ_j⟩ 라 진술한다. W_j 가 자명한 표현일 때 이것은 ⟨χ_V, u_G⟩_G 가 자명한 조각의 개수라는 말이고, (1)은 이 수를 직합 분해 없이 dim V^G 로 적은 것이다. Exercise 12.14 (1)(p.61)은 작용의 표현에서 불변 함수의 공간의 차원이 궤도의 개수라는 것을 보이게 한다. 예시 'S₃의 3차원 순열 표현의 불변 벡터'는 궤도가 하나인 이 경우에 같은 결론(차원 1)을 지표의 평균으로 얻은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $(V, \rho)$는 $G$의 표현이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 불변 벡터의 공간 $V^G$는 [[subrepresentation|부분표현]], 자명한 표현은 [[representation-examples|표현의 예]]의 (1), 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 지표 $\chi_V$와 모든 값이 $1$인 함수 $u_G$는 [[character-of-a-representation|표현의 지표]]의 정의와 (5)의 (ii), 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, $\frac{1}{|G|}$은 복소수 $\iota(|G|)^{-1}$이다.

다음이 성립한다.

1. (차원은 지표의 평균)
   $$
   \begin{aligned}
   \iota(\dim_{\mathbb{C}} V^G) &= \frac{1}{|G|} \sum_{g \in G} \chi_V(g) \\
   &= \langle \chi_V, u_G \rangle_G \\
   &= \langle u_G, \chi_V \rangle_G
   \end{aligned}
   $$
   이다. 곧 읽는 약속으로 $\dim_{\mathbb{C}} V^G = \langle \chi_V, u_G \rangle_G$이다.
2. (지표의 합) $\sum_{g \in G} \chi_V(g) = \iota(|G| \cdot \dim_{\mathbb{C}} V^G)$이다. 따라서 $V^G = \{0_V\}$인 것은 정확히 $\sum_{g \in G} \chi_V(g) = 0$일 때이다.
3. (기약 표현) $(V, \rho)$가 기약 표현이면, $(V, \rho)$가 $\mathbb{C}^1$ 위의 자명한 표현과 동형일 때 $\langle \chi_V, u_G \rangle_G = 1$이고 $\sum_{g \in G} \chi_V(g) = \iota(|G|)$이며, 아닐 때 $\langle \chi_V, u_G \rangle_G = 0$이고 $\sum_{g \in G} \chi_V(g) = 0$이다.
:::

:::english
Let $G$ be a finite group and $(V, \rho)$ a representation of $G$. Representations and their dimension, the space of invariant vectors $V^G$, the trivial representation, isomorphism of representations $\cong$, and irreducible representations are those of the corresponding entries. The character $\chi_V$ and the function $u_G$ all of whose values are $1$ are those of the definition and of (5)(ii) of the entry on characters of representations, the inner product $\langle \cdot, \cdot \rangle_G$ is that of the entry on class functions, and $\sum_{g \in G}$ is the sum over a finite set. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers, and $\frac{1}{|G|}$ is the complex number $\iota(|G|)^{-1}$.

The following hold.

1. (The dimension is the average of the character)
   $$
   \begin{aligned}
   \iota(\dim_{\mathbb{C}} V^G) &= \frac{1}{|G|} \sum_{g \in G} \chi_V(g) \\
   &= \langle \chi_V, u_G \rangle_G \\
   &= \langle u_G, \chi_V \rangle_G.
   \end{aligned}
   $$
   That is, by the reading convention, $\dim_{\mathbb{C}} V^G = \langle \chi_V, u_G \rangle_G$.
2. (Sum of the character) $\sum_{g \in G} \chi_V(g) = \iota(|G| \cdot \dim_{\mathbb{C}} V^G)$. Hence $V^G = \{0_V\}$ exactly when $\sum_{g \in G} \chi_V(g) = 0$.
3. (Irreducible representations) If $(V, \rho)$ is irreducible, then $\langle \chi_V, u_G \rangle_G = 1$ and $\sum_{g \in G} \chi_V(g) = \iota(|G|)$ when $(V, \rho)$ is isomorphic to the trivial representation on $\mathbb{C}^1$, and $\langle \chi_V, u_G \rangle_G = 0$ and $\sum_{g \in G} \chi_V(g) = 0$ otherwise.
:::

## 직관

$P_\rho = \frac{1}{|G|} \sum_{g} \rho(g)$는 $V$를 불변 벡터의 공간 $V^G$ 위로 보내는 사영입니다. 사영의 대각합은 상의 차원이므로 $\operatorname{tr} P_\rho = \dim V^G$이고, 대각합은 합을 지나가므로 $\operatorname{tr} P_\rho$는 지표의 평균입니다. 그래서 지표의 값만 알면, 표현을 열어 보지 않고도 불변 벡터가 몇 차원인지 알 수 있습니다.

지표의 평균은 상수함수 $u_G$와의 내적이고, $u_G$는 자명한 $1$차원 표현의 지표입니다. 그래서 기약 표현이면 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]가 그 평균을 $1$이나 $0$으로 정합니다((3)).

## 증명

:::idea
(1)은 [[averaging-over-a-group|군에 대한 평균]]의 (6)의 (iv)를 지표의 말로 읽은 것이고, 내적과의 같음은 $\overline{1} = 1$과 내적의 켤레대칭입니다. (2)는 (1)에 $\iota(|G|)$를 곱한 것이고, (3)은 기약 지표의 직교 관계를 $u_G$에 쓴 것입니다.
:::

:::proof
**1의 증명.** 군에 대한 평균의 (6)의 (iv)와 지표의 정의에 의해
$$
\begin{aligned}
\frac{1}{|G|} \sum_{g \in G} \chi_V(g) &= \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} \rho(g) \\
&= \iota(\dim_{\mathbb{C}} V^G)
\end{aligned}
$$
이다. 모든 $g$에서 $u_G(g) = 1$이고 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{1} = \overline{\iota(1)} = \iota(1) = 1$이므로, [[class-function|류함수와 그 내적]]의 내적의 정의에서 $\langle \chi_V, u_G \rangle_G = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)$이다. 류함수와 그 내적의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 복소 내적이므로 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 조건 (i)에 의해 $\langle u_G, \chi_V \rangle_G = \overline{\langle \chi_V, u_G \rangle_G} = \overline{\iota(\dim_{\mathbb{C}} V^G)}$이고, 켤레복소수의 (4)에 의해 이것은 $\iota(\dim_{\mathbb{C}} V^G)$이다.

**2의 증명.** $d = \dim_{\mathbb{C}} V^G$라 하자. (1)의 첫 등식의 양변에 $\iota(|G|)$를 곱하면, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로
$$
\sum_{g \in G} \chi_V(g) = \iota(|G|)\,\iota(d) = \iota(|G| \cdot d)
$$
이다. [[subrepresentation|부분표현]]의 (7)의 (i)에 의해 $V^G$는 $V$의 부분공간이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $V^G = \{0_V\}$인 것은 정확히 $d = 0$일 때이다. $|G| \ge 1$이므로 $d = 0$인 것은 정확히 $|G| \cdot d = 0$일 때이고, $\iota$는 단사이며 $\iota(0) = 0$이므로(복소수체의 (2)) 이것은 정확히 $\iota(|G| \cdot d) = 0$일 때이다.

**3의 증명.** $\mathbb{C}^1$ 위의 자명한 표현을 $(\mathbb{C}^1, \tau)$로 쓰자. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^1 = 1$이므로 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약 표현이고, [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 그 지표는 $u_G$이다. 기약 지표의 직교 관계의 (3)을 두 기약 표현 $(V, \rho)$, $(\mathbb{C}^1, \tau)$에 쓰면, $\langle \chi_V, u_G \rangle_G$는 $(V, \rho) \cong (\mathbb{C}^1, \tau)$이면 $1$이고 아니면 $0$이다. 합의 값은 (1)의 첫 등식의 양변에 $\iota(|G|)$를 곱해 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 3차원 순열 표현의 불변 벡터]
$S_3$이 $\{1, 2, 3\}$에 작용하는 순열 표현 $\mathbb{C}^3$의 지표는 [[permutation-representation|순열 표현과 정칙 표현]]의 (2)에 의해 고정점의 개수이므로, 항등치환에서 $3$, 호환 셋에서 $1$, $3$-순환치환 둘에서 $0$입니다. (1)에 의해
$$
\begin{aligned}
\dim_{\mathbb{C}} (\mathbb{C}^3)^{S_3} &= \tfrac{1}{6}(3 + 3 \cdot 1 + 2 \cdot 0) \\
&= 1
\end{aligned}
$$
이고, 실제로 불변 벡터는 $(1, 1, 1)$의 배수뿐입니다([[permutation-representation-splits|순열 표현의 분해]]의 (5)의 (iii)).
:::

:::example[부호 표현에는 불변 벡터가 없다]
$S_3$의 부호 표현의 지표는 $1$, $-1$, $1$(켤레류의 크기 $1$, $3$, $2$)이므로 $\sum_{g} \chi(g) = 1 - 3 + 2 = 0$이고, (2)에 의해 불변 벡터는 $0$뿐입니다. 실제로 호환 $\sigma$에서 $\rho(\sigma)v = -v$이므로 불변 벡터 $v$는 $v = -v$, 곧 $v = 0$이어야 합니다.
:::

:::counterexample[기약이 아니면 평균이 1보다 클 수 있다]
(3)에서 기약이라는 가정은 빼면 안 됩니다. $\mathbb{C}^2$ 위의 자명한 표현은 지표가 모든 값이 $2$인 함수이므로 평균이 $2$이고, 불변 벡터의 공간은 $\mathbb{C}^2$ 전체입니다.
:::

## 확인 질문

:::check[$(V, \rho)$가 기약이고 자명한 표현과 동형이 아니면 $V^G$는 무엇인가?]
(3)에 의해 $\langle \chi_V, u_G \rangle_G = 0$이므로 (1)에 의해 $\iota(\dim_{\mathbb{C}} V^G) = 0$이고, $\iota$가 단사이므로 $\dim_{\mathbb{C}} V^G = 0$, 곧 $V^G = \{0_V\}$입니다. 이것은 [[irreducible-representation|기약 표현]]의 (4)와도 맞습니다.
:::

:::check[영표현에 (1)을 쓰면 무엇이 되는가?]
영표현은 $V = \{0_V\}$이므로 $V^G = \{0_V\}$이고 차원이 $0$입니다. 지표는 영함수이므로([[character-of-a-representation|표현의 지표]]의 (5)의 (i)) 평균도 $0$이어서 맞습니다.
:::
