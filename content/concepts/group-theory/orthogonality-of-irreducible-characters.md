---
title: 기약 지표의 직교 관계
title_en: Orthogonality of Irreducible Characters
aliases: [지표의 직교 관계, 첫째 직교 관계, 행의 직교 관계, 기약 지표는 정규직교, orthogonality of characters, first orthogonality relation, row orthogonality, irreducible characters are orthonormal]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 기약 지표는 류함수의 내적에 대하여 크기가 1 이고, 동형이 아닌 두 기약 표현의 지표는 직교한다. 그래서 두 기약 표현이 동형인 것은 정확히 지표가 같을 때이다. 서로 동형이 아닌 기약 표현의 지표들은 일차독립이므로, 그런 기약 표현의 개수는 켤레류의 개수를 넘지 않는다.
requires: [group, conjugacy-class, permutation-representation-splits, complex-field, complex-conjugate, complex-finite-sum, complex-inner-product-space, orthogonality-in-complex-inner-product-space, field, finite-sums-in-a-ring, matrix-over-a-ring, span-and-independence-over-a-field, dimension-over-a-field, matrix-in-bases-over-a-field, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, intertwining-map, irreducible-representation, averaging-over-a-group, character-of-a-representation, class-function, character-of-inverse, orthogonality-of-matrix-coefficients]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Theorem 10.1, Corollary 10.2 (p.45), Proposition 10.3 (p.46); 12장 Examples, Proposition 12.1 (p.55), 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "출처 Theorem 10.1(p.45)은 기약 지표가 ⟨,⟩ 에 대해 정규직교 집합을 이룬다고 진술하고, 지표를 행렬 성분의 대각합 Σ a_ii 로 쓴 뒤 Theorem 8.1 과 Proposition 9.6 (4)로 계산한다. (1)과 (2)가 이것이고 증명의 길도 같다. 이 항목은 합의 곱을 펴고 순서를 바꾸는 단계에 번호를 달았다. Corollary 10.2(p.45)는 기약 지표가 C[G] 에서 일차독립이고 그 개수가 유한하다(C[G] 의 차원 |G| 이하)고 진술한다. (5)는 같은 논법을 류함수 전체에 써서 개수가 켤레류의 개수 이하라고 진술한 것이다. 출처는 그 뒤(p.46)에 이 개수가 켤레류의 개수와 같다는 것을 뒤에서 증명한다고 적는다. Proposition 10.3(p.46)은 두 기약 표현이 동형인 것은 정확히 지표가 같을 때라고 진술하고 귀류법으로 증명한다. (4)가 이것이고 증명의 길도 같다. 12장 Proposition 12.1 (5)(p.55)는 이 정규직교성을 지표표의 행이 정규직교라는 말로 다시 적는다. 예시 'S₃의 세 기약 지표'는 Example 12.6(p.57)의 S₃ 지표표와 같은 대상이고 값도 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 (p.37); 2.6절 Characters of representations, Theorem 2.17 (p.27); 3.8절 Character tables, examples (p.40)"
    checked: original
    note: "출처 Theorem 3.8(p.37)은 아무 두 표현에서 (χ_V, χ_W) = dim Hom_G(W, V) 이고, V, W 가 기약이면 이 값이 V ≅ W 일 때 1, 아닐 때 0 이라고 진술한다. (1)–(3)이 뒤의 진술이다. 출처의 증명은 V ⊗ W* 위의 사영 P = (1/|G|) Σ g 의 대각합으로 한다. 이 항목은 텐서곱 없이 행렬 성분의 직교 관계로 한다. 출처는 정리의 바로 앞 문장에서 기약 지표가 류함수 공간의 정규직교 기저를 이룬다고 적는다. 이 항목은 그 가운데 정규직교라는 것만 진술한다. 2.6절 Theorem 2.17 (i)(p.27)은 대수의 서로 다른 기약 표현의 지표가 일차독립이라고 진술한다. (5)의 일차독립과 같은 결론이다. 예시 'S₃의 세 기약 지표'는 3.8절(p.40)의 S₃ 지표표와 같은 대상이고, 출처는 그 앞 문단에서 지표표의 행과 열이 Theorem 3.8 과 3.9 에 의해 정규직교라고 적는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형과 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$와 기약 지표는 [[character-of-a-representation|표현의 지표]], 류함수와 내적 $\langle \cdot, \cdot \rangle_G$, 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]]의 것이다. 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다($F = \mathbb{C}$).

다음이 성립한다. (1)–(4)에서 $(V, \rho)$와 $(W, \rho')$은 $G$의 기약 표현이다.

1. (크기) $\langle \chi_V, \chi_V \rangle_G = 1$이다.
2. (동형이 아닌 두 기약 표현) $(V, \rho) \cong (W, \rho')$이 아니면 $\langle \chi_V, \chi_W \rangle_G = 0$이다.
3. (동형인 두 기약 표현) $(V, \rho) \cong (W, \rho')$이면 $\langle \chi_V, \chi_W \rangle_G = 1$이다. 따라서 $\langle \chi_V, \chi_W \rangle_G$는 $1$이나 $0$이고, $1$인 것은 정확히 $(V, \rho) \cong (W, \rho')$일 때이다.
4. (지표가 기약 표현을 정한다) $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\chi_V = \chi_W$일 때이다.
5. (일차독립과 개수) $k$가 $0$ 이상인 정수이고 $(V_1, \rho_1), \dots, (V_k, \rho_k)$가 $G$의 기약 표현의 열이며, $i \ne j$이면 $(V_i, \rho_i) \cong (V_j, \rho_j)$이 아니라고 하자. 그러면 류함수의 열 $\chi_{V_1}, \dots, \chi_{V_k}$는 내적 $\langle \cdot, \cdot \rangle_G$에 대한 정규직교 열이고, $\mathbb{C}^G$에서 일차독립이며, $k \le |\mathcal{K}|$이다.
:::

:::english
Let $G$ be a finite group. Representations and their dimension, irreducible representations, isomorphism of representations and $\cong$, the character $\chi_V$ and irreducible characters, class functions with the inner product $\langle \cdot, \cdot \rangle_G$ and the set $\mathcal{K}$ of conjugacy classes are those of the corresponding entries. Orthonormal lists and linear independence are those of the corresponding entries (with $F = \mathbb{C}$).

The following hold. In (1)–(4), $(V, \rho)$ and $(W, \rho')$ are irreducible representations of $G$.

1. (Norm) $\langle \chi_V, \chi_V \rangle_G = 1$.
2. (Two non-isomorphic irreducible representations) If $(V, \rho) \cong (W, \rho')$ fails, then $\langle \chi_V, \chi_W \rangle_G = 0$.
3. (Two isomorphic irreducible representations) If $(V, \rho) \cong (W, \rho')$, then $\langle \chi_V, \chi_W \rangle_G = 1$. Hence $\langle \chi_V, \chi_W \rangle_G$ is $1$ or $0$, and it is $1$ exactly when $(V, \rho) \cong (W, \rho')$.
4. (The character determines an irreducible representation) $(V, \rho) \cong (W, \rho')$ exactly when $\chi_V = \chi_W$.
5. (Independence and number) Let $k$ be an integer with $k \ge 0$, and let $(V_1, \rho_1), \dots, (V_k, \rho_k)$ be a list of irreducible representations of $G$ such that $(V_i, \rho_i) \cong (V_j, \rho_j)$ fails whenever $i \ne j$. Then the list of class functions $\chi_{V_1}, \dots, \chi_{V_k}$ is an orthonormal list for $\langle \cdot, \cdot \rangle_G$, it is linearly independent in $\mathbb{C}^G$, and $k \le |\mathcal{K}|$.
:::

## 직관

지표는 행렬의 대각성분의 합이므로, 두 지표의 내적은 대각성분끼리의 내적을 모두 더한 것입니다. [[orthogonality-of-matrix-coefficients|행렬 성분의 직교 관계]]에 의해 동형이 아닌 두 기약 표현 사이에서는 그 내적이 모두 $0$이고, 같은 기약 표현에서는 $i$번째 대각성분과 자기 자신의 내적만 $\frac{1}{n}$으로 남습니다. 그런 쌍이 $n$개이므로 합은 $1$입니다.

이 계산 덕분에 기약 표현은 지표 하나로 구별됩니다. 동형이 아닌데 지표가 같으면, 같은 함수의 내적이 $1$이면서 $0$이어야 하기 때문입니다. 또 지표들이 정규직교이므로 일차독립이고, 지표는 모두 류함수이므로 그 개수는 류함수의 공간의 차원, 곧 켤레류의 개수를 넘을 수 없습니다.

## 증명

:::idea
[[character-of-inverse|역원에서의 지표]]의 (3)으로 켤레를 $g^{-1}$에서의 값으로 바꾸고, 두 지표를 [[character-of-a-representation|표현의 지표]]의 (6)으로 대각성분의 합으로 씁니다. 두 합의 곱을 쌍 $(i, j)$ 위의 합으로 펴고 $g$에 대한 합과 순서를 바꾸면, 항마다 행렬 성분의 직교 관계의 (1)이나 (2)를 쓸 수 있습니다.
:::

:::hint
- 두 합의 곱을 쌍 위의 합으로 펴는 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (10), 순서를 바꾸는 것은 그 (9)입니다.
- 정규직교 열이 일차독립이라는 것은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (8)입니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리키고, 열의 합 $\sum_{i=1}^{n}$은 합의 (2)의 (i)에 의해 $\{1, \dots, n\}$ 위의 합과 같으므로 바꾸어 쓴다.

**공통 계산.** $n = \dim_{\mathbb{C}} V$, $n' = \dim_{\mathbb{C}} W$라 하자. 기약 표현이므로 $n, n' \ge 1$이다. $V$의 기저 $\mathcal{B}$와 $W$의 기저 $\mathcal{C}$를 하나씩 잡고, 행렬 성분 $a_{i,j}$, $b_{i,j}$를 행렬 성분의 직교 관계에서처럼 쓰자. 표현의 지표의 (6)에 의해 모든 $g$에서 $\chi_V(g) = \sum_{i=1}^{n} a_{i,i}(g)$이고 $\chi_W(g^{-1}) = \sum_{j=1}^{n'} b_{j,j}(g^{-1})$이다. $P = \{1, \dots, n\} \times \{1, \dots, n'\}$으로 두면 합의 (10)에 의해
$$
\begin{aligned}
&\chi_V(g)\,\chi_W(g^{-1}) \\
&\quad = \sum_{(i, j) \in P} a_{i,i}(g)\, b_{j,j}(g^{-1})
\end{aligned}
$$
이다. 역원에서의 지표의 (3), 합의 (9)와 (6)의 (i)에 의해
$$
\begin{aligned}
&\langle \chi_V, \chi_W \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1}) \\
&\quad = \sum_{(i, j) \in P} t_{i,j}
\end{aligned}
$$
이다. 여기서 각 $(i, j) \in P$에 대해
$$
t_{i,j} = \frac{1}{|G|} \sum_{g \in G} a_{i,i}(g)\, b_{j,j}(g^{-1})
$$
이다.

**2의 증명.** 행렬 성분의 직교 관계의 (1)을 첨자 $(i, i, j, j)$에 쓰면 모든 $(i, j) \in P$에서 $\sum_{g \in G} a_{i,i}(g)\, b_{j,j}(g^{-1}) = 0$이므로 $t_{i,j} = 0$이고, 합의 (4)의 (iii)에 의해 $\langle \chi_V, \chi_W \rangle_G = 0$이다.

**1의 증명.** 공통 계산에서 $(W, \rho') = (V, \rho)$, $\mathcal{C} = \mathcal{B}$로 두면 $n' = n$이고 $b_{i,j} = a_{i,j}$이다. 행렬 성분의 직교 관계의 (2)를 첨자 $(i, i, j, j)$에 쓰면, $t_{i,j}$는 $i = j$이면 $\frac{1}{n}$이고 $i \ne j$이면 $0$이다. $D = \{(i, i) : 1 \le i \le n\}$으로 두면 합의 (7)의 (iii)에 의해 $\sum_{(i, j) \in P} t_{i,j} = \sum_{(i, j) \in D} t_{i,j}$이다. $i$를 $(i, i)$로 보내는 함수 $\{1, \dots, n\} \to D$는 전단사이므로 합의 (3)에 의해 $|D| = n$이고, 합의 (4)의 (iii)에 의해 이 합은 $n \cdot \frac{1}{n}$이다. [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $n \cdot \frac{1}{n} = \iota(n)\,\iota(n)^{-1} = 1$이다.

**3의 증명.** $(V, \rho) \cong (W, \rho')$이면 표현의 지표의 (3)에 의해 $\chi_W = \chi_V$이므로 (1)에 의해 $\langle \chi_V, \chi_W \rangle_G = \langle \chi_V, \chi_V \rangle_G = 1$이다. 동형이면 $1$이고 동형이 아니면 (2)에 의해 $0$이며, $1 \ne 0$이므로 나머지 문장이 따른다.

**4의 증명.** 동형이면 지표가 같다는 것은 표현의 지표의 (3)이다. 거꾸로 $\chi_V = \chi_W$이고 $(V, \rho) \cong (W, \rho')$이 아니라고 하자. (2)에 의해 $\langle \chi_V, \chi_W \rangle_G = 0$이지만, $\chi_W = \chi_V$이므로 (1)에 의해 이 값은 $1$이다. $0 \ne 1$이므로 모순이다. 따라서 $(V, \rho) \cong (W, \rho')$이다.

**5의 증명.** (1)과 (2)에 의해 $\langle \chi_{V_i}, \chi_{V_j} \rangle_G$는 $i = j$이면 $1$, $i \ne j$이면 $0$이다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$ 위의 복소 내적이므로, 이 열은 그 내적에 대한 정규직교 열이고, 복소 내적공간의 직교와 직교하는 열의 (8)에 의해 $\mathbb{C}^G$에서 일차독립이다($k = 0$이면 빈 열이다). 표현의 지표의 (2)와 류함수와 그 내적의 (1)에 의해 각 $\chi_{V_i}$는 류함수 전체의 부분공간 $U$에 들고, $U$는 $\mathbb{C}^G$의 부분공간이므로 벡터공간이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)), 같은 항목의 (5)에 의해 이 열은 벡터공간 $U$에서도 일차독립이다. 류함수와 그 내적의 (2)에 의해 $\dim_{\mathbb{C}} U = |\mathcal{K}|$이므로, [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $k \le |\mathcal{K}|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 세 기약 지표]
[[character-of-a-representation|표현의 지표]]의 예 'S₃의 세 표현의 지표'의 세 지표를 켤레류(크기 $1$, $3$, $2$)마다 적으면 $u_G = (1, 1, 1)$, 부호 $(1, -1, 1)$, $2$차원 $(2, 0, -1)$입니다. 세 표현은 모두 기약입니다($1$차원 표현은 [[irreducible-representation|기약 표현]]의 (1)에 의해, $2$차원 표현은 [[permutation-representation-splits|순열 표현의 분해]]의 예 'S₃의 합이 0인 부분은 기약 표현이다'에 의해). [[class-function|류함수와 그 내적]]의 (5)로 계산하면
$$
\begin{aligned}
\langle u_G, \chi_{\mathrm{sgn}} \rangle_G &= \tfrac{1}{6}(1 - 3 + 2) = 0, \\
\langle u_G, \chi \rangle_G &= \tfrac{1}{6}(2 + 0 - 2) = 0, \\
\langle \chi, \chi \rangle_G &= \tfrac{1}{6}(4 + 0 + 2) = 1
\end{aligned}
$$
이고, (2)와 (1)이 말하는 값과 같습니다. 여기서 $\chi_{\mathrm{sgn}}$은 부호 표현의 지표, $\chi$는 $2$차원 표현의 지표입니다. 지표가 서로 다르므로 (4)에 의해 세 표현은 서로 동형이 아니고, (5)에 의해 $S_3$의 서로 동형이 아닌 기약 표현의 열은 길이가 $|\mathcal{K}| = 3$ 이하입니다.
:::

:::counterexample[기약이 아니면 크기가 1이 아닐 수 있다]
(1)에서 기약이라는 가정은 빼면 안 됩니다. $\mathbb{C}^2$ 위의 자명한 표현에서는 $\operatorname{span}_{\mathbb{C}}(e_1)$이 $\{0\}$도 전체도 아닌 $G$-불변 부분공간이므로 기약이 아니고, 그 지표는 모든 값이 $2$인 함수이므로
$$
\langle \chi, \chi \rangle_G = \frac{1}{|G|} \sum_{g \in G} 4 = 4
$$
입니다([[averaging-over-a-group|군에 대한 평균]]의 (1)). 영표현도 기약이 아니고, 그 지표는 영함수여서 자기 내적이 $0$입니다.
:::

## 확인 질문

:::check[(4)는 기약이 아닌 표현에서도 성립하는가? 이 항목만으로 답할 수 있는 것은 무엇인가?]
이 항목의 증명은 두 표현이 모두 기약이라는 것을 (1), (2)에서 씁니다. 동형이면 지표가 같다는 한 방향은 기약이 아니어도 [[character-of-a-representation|표현의 지표]]의 (3)에 의해 성립합니다. 다른 방향은 이 항목만으로는 나오지 않습니다. 표현을 기약 표현의 직합으로 나누고 (5)의 일차독립을 써야 합니다.
:::

:::check[$G$가 아벨군이면 (5)는 서로 동형이 아닌 기약 표현의 개수에 대하여 무엇을 말하는가?]
아벨군의 켤레류는 모두 원소가 하나이므로 $|\mathcal{K}| = |G|$입니다([[conjugacy-class|켤레류]]의 (3)). 그래서 서로 동형이 아닌 기약 표현의 열은 길이가 $|G|$ 이하입니다.
:::
