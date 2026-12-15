---
title: 기약 성분의 개수
title_en: Multiplicity of an Irreducible Representation
aliases: [기약 성분의 수, 기약 표현의 개수 세기, 지표로 세는 기약 성분, multiplicity, multiplicity of an irreducible constituent, number of irreducible components]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현을 기약 부분표현들의 내부 직합으로 나누었을 때, 주어진 기약 표현과 동형인 조각의 개수는 두 지표의 내적과 같다. 그래서 이 개수는 분해를 어떻게 잡든 같고, 이것을 기약 성분의 개수라 부른다. 두 표현을 모두 기약 조각으로 나누면, 두 지표의 내적은 서로 동형인 조각의 쌍의 개수이다.
requires: [group, complex-field, complex-conjugate, complex-finite-sum, complex-inner-product-space, sum-over-a-finite-set-in-an-abelian-group, modules-vector-spaces-and-abelian-groups, internal-direct-sum-of-submodules, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, direct-sum-of-representations, irreducible-representation, complete-reducibility, symmetric-group, sign-of-a-permutation, order-of-symmetric-group, permutation-representation, character-of-a-representation, class-function, orthogonality-of-irreducible-characters, character-of-permutation-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Theorem 10.4, Corollary 10.5 (p.46); 11장, Theorem 11.2 (p.49); 2장 Representation of a Group, Example 2.8 (p.12), Example 2.16 (p.14)"
    checked: original
    note: "출처 Theorem 10.4(p.46)는 V 가 기약 표현의 직합 V₁ ⊕ ⋯ ⊕ V_m 으로 나뉠 때, 고정한 기약 표현 W_j 와 동형인 V_i 의 개수가 ⟨χ, χ_j⟩ 와 같다고 진술하고, χ = φ₁ + ⋯ + φ_m 을 펴서 증명한다. (1)이 이것이고 증명의 길도 같다. Corollary 10.5 의 (1)(p.46)은 이 개수가 분해에 따라 달라지지 않는다는 것이다. (2)가 이것이다. 10장은 이 개수에 이름을 붙이지 않고, 11장 Theorem 11.2(p.49)는 정칙 표현에 기약 표현 W_i 가 들어 있는 개수를 multiplicity 라 부른다. '기약 성분의 개수'는 이 낱말을 옮긴 이름이다. (4)의 쌍의 개수는 출처 Theorem 10.6 의 증명(p.47)이 ⟨χ, χ⟩ = Σ n_i² 로 계산하는 것을 두 표현으로 넓혀 쌍의 집합으로 센 것이다. 예시 'S₃의 ℂ³에는 부호 표현이 들어 있지 않다'의 순열 표현은 2장 Example 2.8(p.12)의 S_n 순열 표현에서 n = 3 인 것이고, Example 2.16(p.14)은 이 표현이 (1, …, 1) 이 생성하는 부분공간과 합이 0 인 부분이라는 두 기약 부분공간의 직합이라고 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 (p.37); 2.7절 The Jordan-Hölder theorem, Theorem 2.18 의 첫째 증명 (p.28)"
    checked: original
    note: "출처 Theorem 3.8(p.37)은 아무 두 유한차원 표현에서 (χ_V, χ_W) = dim Hom_G(W, V) 라고 진술한다. 이 항목은 얽힘 사상의 공간의 차원을 쓰지 않고, V 를 기약 조각으로 나누어 동형인 조각을 세는 말로 진술한다. 2.7절 Theorem 2.18 의 첫째 증명(p.28)은 잇단 몫이 기약인 두 필터레이션에서 지표의 합이 같고 기약 지표가 일차독립(Theorem 2.17)이므로 각 기약 표현의 multiplicity 가 두 쪽에서 같다고 적는다. (2)와 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]]의 것이다. 내부 직합은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이고, 길이 $0$인 열의 내부 직합도 허락한다. $G$-불변 부분공간 $W$에 대하여 "$W$는 기약이다"는 부분표현 $(W, \rho_W)$가 기약 표현이라는 뜻이고, 그 지표를 $\chi_W$로 쓴다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다. $(V, \rho)$는 $G$의 표현이고 $(U, \sigma)$는 $G$의 기약 표현이다.

1. (동형인 조각의 개수는 내적이다) $k$가 $0$ 이상인 정수이고 $W_1, \dots, W_k$가 $V$의 $G$-불변 부분공간의 열이며, 모든 $i$에서 $W_i$가 기약이고 $V$가 $W_1, \dots, W_k$의 내부 직합이라 하자. $E = \{i \in \{1, \dots, k\} : (W_i, \rho_{W_i}) \cong (U, \sigma)\}$로 두면
   $$
   \langle \chi_V, \chi_U \rangle_G = \iota(|E|)
   $$
   이다.
2. (분해에 무관하다) (1)과 같은 열 $W_1, \dots, W_k$는 늘 있고([[complete-reducibility|기약 표현으로의 분해]]의 (2)), (1)의 수 $|E|$는 그런 열을 어떻게 잡든 같다. 이 수를 $(V, \rho)$에서 $(U, \sigma)$의 **기약 성분의 개수**(multiplicity)라 한다. 그것을 $m$이라 하면 $m$은 $0$ 이상인 정수이고
   $$
   \langle \chi_V, \chi_U \rangle_G = \langle \chi_U, \chi_V \rangle_G = \iota(m)
   $$
   이다.
3. (동형인 표현) $(V, \rho) \cong (V', \rho')$이고 $(U, \sigma) \cong (U', \sigma')$이면, $(V, \rho)$에서 $(U, \sigma)$의 기약 성분의 개수와 $(V', \rho')$에서 $(U', \sigma')$의 기약 성분의 개수는 같다.
4. (두 분해에서 동형인 쌍의 개수) $(W, \rho')$도 $G$의 표현이라 하자. $V$가 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$의 내부 직합이고 $W$가 기약인 $G$-불변 부분공간 $Y_1, \dots, Y_l$의 내부 직합이면($k, l \ge 0$),
   $$
   \begin{aligned}
   P = \bigl\{&(i, j) \in \{1, \dots, k\} \\
   &\quad \times \{1, \dots, l\} : \\
   &\quad (W_i, \rho_{W_i}) \cong (Y_j, \rho'_{Y_j})\bigr\}
   \end{aligned}
   $$
   에 대하여 $\langle \chi_V, \chi_W \rangle_G = \iota(|P|)$이다.
:::

:::english
Let $G$ be a finite group. Representations and their dimension, $G$-invariant subspaces and subrepresentations $(W, \rho_W)$, isomorphism $\cong$ of representations, irreducible representations, the character $\chi_V$ and the inner product $\langle \cdot, \cdot \rangle_G$ are those of the corresponding entries. Internal direct sums are those of submodules, viewing vector spaces over $\mathbb{C}$ as $\mathbb{C}$-modules, and the internal direct sum of a list of length $0$ is allowed. For a $G$-invariant subspace $W$, "$W$ is irreducible" means that the subrepresentation $(W, \rho_W)$ is irreducible, and its character is written $\chi_W$. Real numbers written in place of complex numbers follow the reading convention (3) of the entry on the complex field.

The following hold. $(V, \rho)$ is a representation of $G$ and $(U, \sigma)$ is an irreducible representation of $G$.

1. (The number of isomorphic pieces is an inner product) Let $k$ be an integer with $k \ge 0$, and let $W_1, \dots, W_k$ be a list of $G$-invariant subspaces of $V$ such that every $W_i$ is irreducible and $V$ is the internal direct sum of $W_1, \dots, W_k$. With $E = \{i \in \{1, \dots, k\} : (W_i, \rho_{W_i}) \cong (U, \sigma)\}$,
   $$
   \langle \chi_V, \chi_U \rangle_G = \iota(|E|).
   $$
2. (Independence of the decomposition) A list $W_1, \dots, W_k$ as in (1) always exists, and the number $|E|$ in (1) is the same however such a list is chosen. This number is called the **multiplicity** of $(U, \sigma)$ in $(V, \rho)$. If $m$ denotes it, then $m$ is an integer with $m \ge 0$ and
   $$
   \langle \chi_V, \chi_U \rangle_G = \langle \chi_U, \chi_V \rangle_G = \iota(m).
   $$
3. (Isomorphic representations) If $(V, \rho) \cong (V', \rho')$ and $(U, \sigma) \cong (U', \sigma')$, then the multiplicity of $(U, \sigma)$ in $(V, \rho)$ equals the multiplicity of $(U', \sigma')$ in $(V', \rho')$.
4. (Number of isomorphic pairs in two decompositions) Let $(W, \rho')$ also be a representation of $G$. If $V$ is the internal direct sum of irreducible $G$-invariant subspaces $W_1, \dots, W_k$ and $W$ is the internal direct sum of irreducible $G$-invariant subspaces $Y_1, \dots, Y_l$ ($k, l \ge 0$), then with
   $$
   \begin{aligned}
   P = \bigl\{&(i, j) \in \{1, \dots, k\} \\
   &\quad \times \{1, \dots, l\} : \\
   &\quad (W_i, \rho_{W_i}) \cong (Y_j, \rho'_{Y_j})\bigr\}
   \end{aligned}
   $$
   we have $\langle \chi_V, \chi_W \rangle_G = \iota(|P|)$.
:::

## 직관

표현을 기약 조각으로 나누는 방법은 여러 가지일 수 있습니다. 같은 기약 표현과 동형인 조각이 둘 이상이면 그 조각들이 놓이는 자리는 하나로 정해지지 않기 때문입니다. 그래도 "주어진 기약 표현과 동형인 조각이 몇 개인가"는 바뀌지 않습니다. 동전 더미를 어떤 순서로 쌓든 100원짜리의 개수는 같은 것과 비슷합니다. 다만 동전과 달리 여기서는 쌓인 자리 자체가 달라질 수 있고, 같은 것은 개수뿐입니다.

이것을 보는 방법은 지표입니다. 직합의 지표는 조각의 지표의 합이고, [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]에 의해 기약 지표끼리의 내적은 동형이면 $1$, 아니면 $0$입니다. 그래서 $\chi_V$와 $\chi_U$의 내적을 펴면 $U$와 동형인 조각마다 $1$이 하나씩 더해지고, 그 합은 개수입니다. 내적은 분해를 보지 않고 $V$만으로 정해지므로 개수도 분해와 상관이 없습니다.

## 증명

:::idea
[[character-of-a-representation|표현의 지표]]의 (4)의 (i)로 $\chi_V = \sum_{i} \chi_{W_i}$라 쓰고, 내적을 첫째 자리에서 펴서 항마다 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (3)을 씁니다. $1$인 항만 남기면 그 개수입니다.
:::

:::hint
- 내적을 합에서 펴는 것은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (3)의 (i)이고, $\langle \cdot, \cdot \rangle_G$가 복소 내적이라는 것은 [[class-function|류함수와 그 내적]]의 (4)입니다.
- (4)는 $\chi_W = \sum_j \chi_{Y_j}$를 둘째 자리에서 펴고, 항마다 (1)을 쓴 뒤 쌍의 집합 $P$를 둘째 좌표로 나누어 셉니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리키고, 열의 합 $\sum_{i=1}^{k}$은 합의 (2)의 (i)에 의해 $\{1, \dots, k\}$ 위의 합과 같으므로 바꾸어 쓴다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$ 위의 복소 내적이다.

**1의 증명.** [[character-of-a-representation|표현의 지표]]의 (4)의 (i)에 의해 $\chi_V = \sum_{i=1}^{k} \chi_{W_i}$이다. [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (3)의 (i)을 모든 계수가 $1$인 일차결합에 쓰면
$$
\langle \chi_V, \chi_U \rangle_G = \sum_{i=1}^{k} \langle \chi_{W_i}, \chi_U \rangle_G
$$
이다. 각 $i$에서 $(W_i, \rho_{W_i})$와 $(U, \sigma)$는 기약 표현이므로, [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (3)에 의해 $\langle \chi_{W_i}, \chi_U \rangle_G$는 $i \in E$이면 $1$이고 $i \notin E$이면 $0$이다. 합의 (7)의 (iii)에 의해 위의 합은 $\sum_{i \in E} \langle \chi_{W_i}, \chi_U \rangle_G$와 같고, 이 합의 항은 모두 $1$이므로 합의 (4)의 (iii)에 의해 $|E| \cdot 1$이다. [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $|E| \cdot 1 = \iota(|E|)$이다.

**2의 증명.** 분해가 있다는 것은 [[complete-reducibility|기약 표현으로의 분해]]의 (2)이다. $W_1, \dots, W_k$와 $W'_1, \dots, W'_{k'}$이 둘 다 (1)의 조건을 만족하고 $E$, $E'$이 각각에서 (1)처럼 정한 집합이면, (1)에 의해 $\iota(|E|) = \langle \chi_V, \chi_U \rangle_G = \iota(|E'|)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $|E| = |E'|$이다. 그 수 $m$은 원소의 개수이므로 $0$ 이상인 정수이고, (1)에 의해 $\langle \chi_V, \chi_U \rangle_G = \iota(m)$이다. 복소 내적의 조건 (i)에 의해 $\langle \chi_U, \chi_V \rangle_G = \overline{\iota(m)}$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 이것은 $\iota(m)$이다.

**3의 증명.** 표현의 지표의 (3)에 의해 $\chi_V = \chi_{V'}$이고 $\chi_U = \chi_{U'}$이다. [[irreducible-representation|기약 표현]]의 (2)에 의해 $(U', \sigma')$도 기약 표현이므로 두 기약 성분의 개수가 정해진다. 그것을 $m$, $m'$이라 하면 (2)에 의해 $\iota(m) = \langle \chi_V, \chi_U \rangle_G = \langle \chi_{V'}, \chi_{U'} \rangle_G = \iota(m')$이고, $\iota$가 단사이므로 $m = m'$이다.

**4의 증명.** 각 $j \in \{1, \dots, l\}$에 대하여 $E_j = \{i \in \{1, \dots, k\} : (W_i, \rho_{W_i}) \cong (Y_j, \rho'_{Y_j})\}$로 두자. $(Y_j, \rho'_{Y_j})$는 기약 표현이므로 (1)을 $(U, \sigma) = (Y_j, \rho'_{Y_j})$로 두고 쓰면 $\langle \chi_V, \chi_{Y_j} \rangle_G = \iota(|E_j|)$이다. 표현의 지표의 (4)의 (i)에 의해 $\chi_W = \sum_{j=1}^{l} \chi_{Y_j}$이고, 복소 내적과 복소 내적공간의 (3)의 (i)의 둘째 등식을 모든 계수가 $1$인 일차결합에 쓰면($\overline{1} = 1$)
$$
\begin{aligned}
\langle \chi_V, \chi_W \rangle_G &= \sum_{j=1}^{l} \langle \chi_V, \chi_{Y_j} \rangle_G \\
&= \sum_{j=1}^{l} \iota(|E_j|)
\end{aligned}
$$
이다. 한편 합의 (4)의 (iii)과 복소수의 유한 합의 (10)에 의해 $\iota(|P|) = \sum_{(i, j) \in P} 1$이다. $(i, j) \in P$를 $j$로 보내는 함수 $P \to \{1, \dots, l\}$로 합의 (8)을 쓰면, $j$의 조각은 $P_j = \{(i, j) : i \in E_j\}$이고
$$
\sum_{(i, j) \in P} 1 = \sum_{j=1}^{l} \sum_{x \in P_j} 1
$$
이다. $i$를 $(i, j)$로 보내는 함수 $E_j \to P_j$는 전단사이므로 합의 (3)에 의해 $|P_j| = |E_j|$이고, 합의 (4)의 (iii)과 복소수의 유한 합의 (10)에 의해 $\sum_{x \in P_j} 1 = \iota(|E_j|)$이다. 두 식을 맞추면 $\langle \chi_V, \chi_W \rangle_G = \iota(|P|)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 ℂ³에는 부호 표현이 들어 있지 않다]
$G = S_3$이 $\{1, 2, 3\}$에 $\sigma \cdot x = \sigma(x)$로 작용하는 순열 표현 $(\mathbb{C}^3, \rho)$([[permutation-representation|순열 표현과 정칙 표현]]의 (6))를 봅시다. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi(\sigma)$는 $\sigma$의 고정점의 개수입니다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6$이므로, $S_3$의 원소는 항등치환(고정점 $3$개), 호환 $(1\ 2)$, $(1\ 3)$, $(2\ 3)$(고정점 $1$개씩), 길이 $3$인 순환치환 둘(고정점 $0$개)의 여섯이 전부입니다.

$\mathbb{C}^1$ 위의 자명한 표현의 지표는 $u_G$이고(표현의 지표의 (5)의 (ii)), 부호 표현([[representation-examples|표현의 예]]의 (3))의 지표는 $\sigma$에서 $\operatorname{sgn} \sigma$입니다(표현의 지표의 (5)의 (iii)). [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 부호는 항등치환에서 $1$, 호환에서 $-1$, 길이 $3$인 순환치환에서 $1$입니다. 값이 모두 실수이므로 켤레는 값을 바꾸지 않고
$$
\begin{aligned}
&\langle \chi, u_G \rangle_G \\
&\quad = \tfrac{1}{6}(3 + 1 + 1 + 1 + 0 + 0) = 1, \\
&\langle \chi, \chi_{\mathrm{sgn}} \rangle_G \\
&\quad = \tfrac{1}{6}(3 - 1 - 1 - 1 + 0 + 0) = 0
\end{aligned}
$$
입니다. 두 $1$차원 표현은 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약이므로 (2)에 의해, $\mathbb{C}^3$를 기약인 $G$-불변 부분공간으로 어떻게 나누든 자명한 표현과 동형인 조각은 정확히 하나이고 부호 표현과 동형인 조각은 없습니다.
:::

:::counterexample[2차원 자명한 표현을 U로 두면 내적은 개수가 아니다]
(1)에서 $U$가 기약이라는 가정은 빼면 안 됩니다. 아무 유한군 $G$에서 $V = U = \mathbb{C}^2$ 위의 자명한 표현을 생각합시다. 그 지표는 모든 값이 $2$인 함수이므로(표현의 지표의 (5)의 (ii))
$$
\langle \chi_V, \chi_U \rangle_G = \frac{1}{|G|} \sum_{g \in G} 2 \cdot 2 = 4
$$
입니다. 한편 $V$는 $G$-불변 부분공간 $\operatorname{span}_{\mathbb{C}}(e_1)$, $\operatorname{span}_{\mathbb{C}}(e_2)$의 내부 직합이고 두 조각은 $1$차원이라 기약입니다. 조각의 차원 $1$과 $U$의 차원 $2$가 다르므로 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iii)에 의해 어느 조각도 $U$와 동형이 아닙니다. 동형인 조각의 개수는 $0$인데 내적은 $4$입니다.
:::

## 확인 질문

:::check[$(V, \rho)$ 자신이 기약 표현이면 $(V, \rho)$에서 $(U, \sigma)$의 기약 성분의 개수는 얼마인가?]
[[complete-reducibility|기약 표현으로의 분해]]의 (2)의 (iv)에 의해 $k = 1$, $W_1 = V$인 분해를 쓸 수 있으므로, 개수는 $(V, \rho) \cong (U, \sigma)$이면 $1$, 아니면 $0$입니다. 이것은 [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (3)과 같은 말입니다.
:::

:::check[두 표현의 직합에서 $(U, \sigma)$의 기약 성분의 개수는 각 표현에서의 개수와 어떤 관계인가?]
두 개수의 합입니다. [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)에 의해 직합의 지표는 $\chi_V + \chi_W$이므로, 내적의 첫째 자리의 선형성과 (2)에 의해 $\iota(\text{직합에서의 개수}) = \iota(m) + \iota(m') = \iota(m + m')$이고, $\iota$가 단사이므로 직합에서의 개수는 $m + m'$입니다. 여기서 $m$, $m'$은 $(V, \rho)$, $(W, \rho')$에서의 개수입니다.
:::
