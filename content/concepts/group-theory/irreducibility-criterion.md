---
title: 지표로 하는 기약 판정
title_en: Irreducibility Criterion
aliases: [기약 판정법, 지표의 크기로 하는 기약 판정, 지표의 노름과 기약성, irreducibility criterion, character norm criterion]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현의 지표의 자기 자신과의 내적은 0 이상인 정수이고, 그것이 0 인 것은 영표현일 때뿐이다. 표현이 기약인 것은 정확히 이 내적이 1 일 때이다. 내적이 2 인 것은 정확히 표현이 서로 동형이 아닌 두 기약 부분표현으로 나뉠 때이다. 그래서 지표 하나만 계산하면 기약인지 알 수 있다.
requires: [group, complex-field, finite-set, subset-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, modules-vector-spaces-and-abelian-groups, internal-direct-sum-of-submodules, representation-of-a-group, subrepresentation, intertwining-map, irreducible-representation, complete-reducibility, symmetric-group, order-of-symmetric-group, permutation-representation, permutation-representation-splits, character-of-a-representation, class-function, character-of-permutation-representation, multiplicity-of-irreducible-representation, representation-examples, number-groups, integers-modulo-n]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, Theorem 10.6, Exercise 10.8 (p.47); 12장 Examples, Proposition 12.1 (p.55), 12.2절 Character Table of Some Groups, Example 12.10 (p.59–60), Exercise 12.15 (p.61); 13장 Character Table of S5 (p.63–64); 2장, Example 2.16 (p.14)"
    checked: original
    note: "출처 Theorem 10.6(Irreducibility Criteria, p.47)은 ⟨χ, χ⟩ 가 양의 정수이고, 1 인 것은 정확히 V 가 기약일 때라고 진술한다. 영표현에서는 ⟨χ, χ⟩ = 0 이므로 '양의 정수'는 V 가 영이 아닐 때의 말이다. (1)과 (2)는 0 이상인 정수라 하고 0 인 경우를 따로 진술한다. 출처의 증명은 V 를 W₁^{n₁} ⊕ ⋯ ⊕ W_h^{n_h} 로 쓰고 ⟨χ, χ⟩ = Σ n_i² 로 계산한다. 이 항목은 동형류로 모으지 않고, 기약 분해에서 서로 동형인 조각의 쌍을 센다. Exercise 10.8(p.47)은 이 판정으로 순열 표현과 정칙 표현이 |G| > 1 이면 기약이 아님을 보이라는 문제이고, 확인 질문 '$|G| \\ge 2$이면 정칙 표현의 지표 $\\chi_{\\mathrm{reg}}$에 대하여 $\\langle \\chi_{\\mathrm{reg}}, \\chi_{\\mathrm{reg}} \\rangle_G$는 얼마이고, 정칙 표현은 기약인가?'는 그 정칙 표현 쪽과 같은 발상이다. 12장 Exercise 12.15(p.61)는 G 가 X 에 이중 추이적으로 작용하면 순열 표현의 지표가 ⟨χ, χ⟩ = 2 를 만족하고 합이 0 인 부분 W₀ 은 지표의 노름이 1 이라 기약임을 보이라는 문제이다. 예 'S₄의 ℂ⁴에서 합이 0인 부분은 기약 표현이다'는 같은 발상을 S₄ 에서 고정점의 개수로 직접 계산한 것이다. 같은 예시는 Example 12.10(p.59–60)과 같은 대상이다. 출처는 2장 Example 2.16(p.14)에서 S_n 의 합이 0 인 부분이 기약이라 적고, Example 12.10 에서 기저 e₁ − e₂, e₂ − e₃, e₃ − e₄ 의 행렬로 그 지표 χ₃ 을 계산하며, ⟨χ₄, χ₄⟩ = 1 로 χ₄ = χ₃χ₂ 가 기약이라 적는다. 12장 Proposition 12.1 (3)(p.55)은 (3)을 요약에 다시 적는다. 확인 질문 '$\\langle \\chi_V, \\chi_V \\rangle_G = 3$이면 $V$의 기약 분해의 조각은 몇 개이고 서로 어떤 관계인가?'는 13장(p.64)이 ⟨χ_S, χ_S⟩ = 3 과 Σ m_i² = 3 에서 χ_S 를 서로 다른 세 기약 지표의 합으로 쓰는 것과 같은 발상이다. 13장(p.63–64)은 S₅ 의 지표 χ₂χ₃, χ_A 가 기약이라는 것도 자기 자신과의 내적이 1 인 것으로 본다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.8 (p.37)과 그 뒤 문단 (p.38); 3.3절 Examples, 넷째 예 (p.36); 3.8절, Example 3.15 (p.41); 4.7절 Virtual representations, Lemma 4.27 (p.54)"
    checked: original
    note: "출처는 Theorem 3.8(p.37) 바로 뒤 문단(p.38)에서, 이 정리가 복소 표현 V 가 기약인지 가리는 방법을 주며 V 가 기약인 것은 정확히 (χ_V, χ_V) = 1 일 때라고 적는다. (3)이 이것이다. 예시 'S₄의 ℂ⁴에서 합이 0인 부분은 기약 표현이다'의 부분표현은 3.3절의 넷째 예(p.36)가 C₃₋ 의 또 다른 실현으로 드는 '네 원소 위의 값의 합이 0 인 함수의 공간' 과 같은 대상이고, 3.8절 Example 3.15(p.41)의 S₄ 지표표의 C₃₋ 행과 지표의 값이 같다. 4.7절 Lemma 4.27(p.54)은 가상 표현의 지표에서 (χ_V, χ_V) = 1 이고 χ_V(1) > 0 이면 기약 표현의 지표라고 진술한다. 반례 '크기가 1인 류함수가 모두 지표는 아니다'는 크기가 1 이라는 것만으로는 모자란다는 같은 문제를 류함수에서 본 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $(V, \rho)$는 $G$의 표현이다. 표현과 영표현은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간과 부분표현은 [[subrepresentation|부분표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]]의 것이다. 내부 직합과 "$G$-불변 부분공간 $W$는 기약이다"는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (정수) $\langle \chi_V, \chi_V \rangle_G = \iota(N)$인 $0$ 이상인 정수 $N$이 정확히 하나 있다. $V$가 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$($k \ge 0$)의 내부 직합이면
   $$
   \begin{aligned}
   N = \bigl|\{&(i, j) \in \{1, \dots, k\} \\
   &\quad \times \{1, \dots, k\} : \\
   &\quad (W_i, \rho_{W_i}) \\
   &\qquad \cong (W_j, \rho_{W_j})\}\bigr|
   \end{aligned}
   $$
   이고 $N \ge k$이다.
2. (영표현) $N = 0$인 것은 정확히 $V = \{0_V\}$일 때이다.
3. (기약 판정) $(V, \rho)$가 기약 표현인 것은 정확히 $\langle \chi_V, \chi_V \rangle_G = 1$일 때이다. 따라서 $V \ne \{0_V\}$이고 $(V, \rho)$가 기약 표현이 아니면 $N \ge 2$이다.
4. (내적이 $2$인 표현) $N = 2$인 것은 정확히 $V$가 기약인 두 $G$-불변 부분공간 $W$, $W'$의 내부 직합이고 $(W, \rho_W) \cong (W', \rho_{W'})$이 아닐 때이다.
:::

:::english
Let $G$ be a finite group and let $(V, \rho)$ be a representation of $G$. Representations and the zero representation, $G$-invariant subspaces and subrepresentations, isomorphism $\cong$ of representations, irreducible representations, the character $\chi_V$ and the inner product $\langle \cdot, \cdot \rangle_G$ are those of the corresponding entries. Internal direct sums and "the $G$-invariant subspace $W$ is irreducible" are as in the entry on multiplicities. Real numbers written in place of complex numbers follow the reading convention (3) of the entry on the complex field.

The following hold.

1. (An integer) There is exactly one integer $N \ge 0$ with $\langle \chi_V, \chi_V \rangle_G = \iota(N)$. If $V$ is the internal direct sum of irreducible $G$-invariant subspaces $W_1, \dots, W_k$ ($k \ge 0$), then
   $$
   \begin{aligned}
   N = \bigl|\{&(i, j) \in \{1, \dots, k\} \\
   &\quad \times \{1, \dots, k\} : \\
   &\quad (W_i, \rho_{W_i}) \\
   &\qquad \cong (W_j, \rho_{W_j})\}\bigr|
   \end{aligned}
   $$
   and $N \ge k$.
2. (The zero representation) $N = 0$ exactly when $V = \{0_V\}$.
3. (Irreducibility criterion) $(V, \rho)$ is irreducible exactly when $\langle \chi_V, \chi_V \rangle_G = 1$. Hence if $V \ne \{0_V\}$ and $(V, \rho)$ is not irreducible, then $N \ge 2$.
4. (Representations with inner product $2$) $N = 2$ exactly when $V$ is the internal direct sum of two irreducible $G$-invariant subspaces $W$, $W'$ such that $(W, \rho_W) \cong (W', \rho_{W'})$ fails.
:::

## 직관

[[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (4)를 같은 표현에 두 번 쓰면, $\langle \chi_V, \chi_V \rangle_G$는 기약 분해의 조각 가운데 서로 동형인 순서쌍의 개수입니다. 조각마다 자기 자신과의 쌍이 하나씩 있으므로 이 수는 조각의 개수 $k$ 이상이고, 다른 조각과 동형이면 쌍이 더 생깁니다.

그래서 이 수가 $1$이라는 것은 조각이 정확히 하나라는 뜻, 곧 기약이라는 뜻입니다. 체중계에 올라선 사람이 몇 명인지 무게 하나로 알 수 있는 것과 비슷합니다. 다만 체중계와 달리 여기서 각 조각은 정확히 $1$씩 더하고, 서로 동형인 조각끼리는 쌍이 늘어 더 크게 셉니다.

## 증명

:::idea
기약 분해 $W_1, \dots, W_k$를 잡고 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (4)를 $W = V$에 쓰면 $\langle \chi_V, \chi_V \rangle_G$는 동형인 쌍의 개수 $N$입니다. 대각선의 쌍 $(i, i)$가 $k$개이므로 $N \ge k$이고, $k \ge 2$이면 $N \ge 2$입니다.
:::

:::hint
- $k = 0$, $k = 1$이 무엇을 뜻하는지는 [[complete-reducibility|기약 표현으로의 분해]]의 (2)의 (iii), (iv)에 있습니다.
- (4)에서 $k = 2$이고 두 조각이 동형이면 쌍 $(1, 2)$, $(2, 1)$이 더해집니다.
:::

:::proof
[[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 $V$는 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$($k \ge 0$)의 내부 직합이다. 그런 분해 하나에 대하여 $P = \{(i, j) \in \{1, \dots, k\}^2 : (W_i, \rho_{W_i}) \cong (W_j, \rho_{W_j})\}$로 두고, $D = \{(i, i) : 1 \le i \le k\}$로 둔다.

**1의 증명.** [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (4)를 $(W, \rho') = (V, \rho)$, $Y_j = W_j$로 두고 쓰면 $\langle \chi_V, \chi_V \rangle_G = \iota(|P|)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $\iota(N) = \langle \chi_V, \chi_V \rangle_G$인 정수 $N$은 $|P|$ 하나뿐이고, 어느 분해를 잡아도 $N = |P|$이다. [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (ii)에 의해 모든 $i$에서 $(W_i, \rho_{W_i}) \cong (W_i, \rho_{W_i})$이므로 $D \subseteq P$이다. $i$를 $(i, i)$로 보내는 함수 $\{1, \dots, k\} \to D$는 전단사이므로 $|D| = k$이고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)), [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $k \le N$이다.

**2의 증명.** 기약 표현으로의 분해의 (2)의 (iii)에 의해 $V = \{0_V\}$이면 $k = 0$이고, $\{1, \dots, 0\}$은 공집합이므로([[finite-set|유한집합과 원소의 개수]]의 (F1)) $P = \emptyset$, $N = 0$이다. 거꾸로 $N = 0$이면 (1)에 의해 $k \le 0$, 곧 $k = 0$이고, 같은 항목의 (2)의 (iii)에 의해 $V = \{0_V\}$이다.

**3의 증명.** $(V, \rho)$가 기약 표현이면 기약 표현으로의 분해의 (2)의 (iv)에 의해 $k = 1$인 분해가 있고, 그 분해에서 $P = \{(1, 1)\}$이므로 $N = 1$이다. 거꾸로 $N = 1$이라 하자. (1)에 의해 $k \le 1$이다. $k = 0$이면 $P = \emptyset$이어서 $N = 0$이므로 $k = 1$이고, 같은 항목의 (2)의 (iv)에 의해 $(V, \rho)$는 기약 표현이다. 마지막 문장: $V \ne \{0_V\}$이면 (2)에 의해 $N \ne 0$이고, 기약이 아니면 방금 보인 것에 의해 $N \ne 1$이므로 $N \ge 2$이다.

**4의 증명.** $V$가 기약인 $W$, $W'$의 내부 직합이고 두 부분표현이 동형이 아니라 하자. 이 분해($k = 2$, $W_1 = W$, $W_2 = W'$)에서 $(1, 2) \notin P$이고, 얽힘 사상과 표현의 동형의 (3)의 (ii)에 의해 동형은 대칭이므로 $(2, 1) \notin P$이다. 따라서 $P = D$이고 $N = |D| = 2$이다.

거꾸로 $N = 2$라 하자. 분해 $W_1, \dots, W_k$에서 (1)에 의해 $k \le 2$이다. $k = 0$이면 $N = 0$이고, $k = 1$이면 $P = \{(1, 1)\}$이어서 $N = 1$이므로 $k = 2$이다. 이때 $(W_1, \rho_{W_1}) \cong (W_2, \rho_{W_2})$라면, 대칭성에 의해 $P = \{(1, 1), (1, 2), (2, 1), (2, 2)\}$가 되어 $N = 4$이다. 따라서 두 조각은 동형이 아니고, $W = W_1$, $W' = W_2$가 원하는 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₄의 ℂ⁴에서 합이 0인 부분은 기약 표현이다]
$G = S_4$가 $X = \{1, 2, 3, 4\}$에 $\sigma \cdot x = \sigma(x)$로 작용하는 순열 표현 $(\mathbb{C}^4, \rho)$([[permutation-representation|순열 표현과 정칙 표현]]의 (6))를 봅시다. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi(\sigma)$는 $\sigma$의 고정점의 개수 $\operatorname{fix}(\sigma)$입니다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_4| = 24$이고, 원소를 고정점의 개수로 나누면 다음과 같습니다.
- 고정점이 $4$개: 항등치환 하나.
- 고정점이 $3$개: 없음. 세 점을 고정하는 전단사는 남은 한 점도 고정합니다.
- 고정점이 $2$개: 고정하지 않는 두 점을 서로 바꾸는 것뿐이므로, 두 점을 고르는 방법의 수인 $6$개.
- 고정점이 $1$개: 고정점 $x$를 고르는 $4$가지마다, 남은 세 점을 하나도 고정하지 않고 옮기는 전단사가 $2$개(세 점을 한 방향으로 돌리는 두 가지)이므로 $8$개.
- 고정점이 $0$개: 나머지 $24 - 1 - 6 - 8 = 9$개.

값이 실수이므로
$$
\begin{aligned}
&\langle \chi, \chi \rangle_G \\
&\quad = \tfrac{1}{24}(16 \cdot 1 + 4 \cdot 6 + 1 \cdot 8 + 0 \cdot 9) \\
&\quad = 2
\end{aligned}
$$
이고, (4)에 의해 $\mathbb{C}^4$는 서로 동형이 아닌 두 기약 부분표현으로 나뉩니다.

[[permutation-representation-splits|순열 표현의 분해]]의 (3)에 의해 $\mathbb{C}^4$는 $\operatorname{span}_{\mathbb{C}}(u_X)$와 $(\mathbb{C}^4)_0$의 내부 직합이고, 앞의 것 위의 부분표현은 $1$차원 자명한 표현이므로 지표가 $u_G$입니다. [[character-of-a-representation|표현의 지표]]의 (4)의 (i)에 의해 $(\mathbb{C}^4)_0$의 지표는 $\chi - u_G$, 곧 $\operatorname{fix}(\sigma) - 1$이고
$$
\begin{aligned}
&\langle \chi - u_G, \chi - u_G \rangle_G \\
&\quad = \tfrac{1}{24}(9 \cdot 1 + 1 \cdot 6 + 0 \cdot 8 + 1 \cdot 9) \\
&\quad = 1
\end{aligned}
$$
이므로 (3)에 의해 $3$차원 부분표현 $(\mathbb{C}^4)_0$은 기약 표현입니다.
:::

:::counterexample[크기가 1인 류함수가 모두 지표는 아니다]
(3)은 $\chi_V$가 표현의 지표일 때의 판정입니다. 크기가 $1$인 류함수라고 해서 기약 표현의 지표인 것은 아닙니다. $G = \mathbb{Z}_2$에서 $u_G$와, [[representation-examples|표현의 예]]의 (4)의 $\lambda_1$($[0]$에서 $1$, $[1]$에서 $-1$)로
$$
f = \tfrac{3}{5}\,u_G + \tfrac{4}{5}\,\lambda_1
$$
로 두면 $f([0]) = \tfrac{7}{5}$, $f([1]) = -\tfrac{1}{5}$이고
$$
\langle f, f \rangle_G = \tfrac{1}{2}\Bigl(\tfrac{49}{25} + \tfrac{1}{25}\Bigr) = 1
$$
입니다. 아벨군 위의 함수이므로 $f$는 류함수입니다. 그러나 어떤 표현의 지표도 항등원에서 차원, 곧 $0$ 이상인 정수를 값으로 가지므로([[character-of-a-representation|표현의 지표]]의 (1)) $1 < \tfrac{7}{5} < 2$이므로 $\tfrac{7}{5}$을 값으로 갖는 $f$는 어떤 표현의 지표도 아닙니다. 아무 유한군에서도 $i\,u_G$가 크기 $1$인 류함수이면서 지표가 아닌 예가 됩니다.
:::

## 확인 질문

:::check[$|G| \ge 2$이면 정칙 표현의 지표 $\chi_{\mathrm{reg}}$에 대하여 $\langle \chi_{\mathrm{reg}}, \chi_{\mathrm{reg}} \rangle_G$는 얼마이고, 정칙 표현은 기약인가?]
[[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (ii)에 $f = \chi_{\mathrm{reg}}$를 넣으면 $\langle \chi_{\mathrm{reg}}, \chi_{\mathrm{reg}} \rangle_G = \chi_{\mathrm{reg}}(e) = |G|$입니다. $|G| \ge 2$이므로 이 값은 $1$이 아니고, (3)에 의해 정칙 표현은 기약이 아닙니다.
:::

:::check[$\langle \chi_V, \chi_V \rangle_G = 3$이면 $V$의 기약 분해의 조각은 몇 개이고 서로 어떤 관계인가?]
(1)의 $N = 3$이므로 조각의 개수 $k$는 $3$ 이하입니다. $P$에서 대각선 밖의 쌍 $(i, j)$($i \ne j$)는 동형의 대칭성에 의해 $(j, i)$와 짝을 이루므로 그 개수는 짝수이고, $N = k + (\text{대각선 밖의 쌍의 개수})$입니다. $k \le 2$이면 대각선 밖의 쌍은 $k(k - 1) \le 2$개 이하이므로 $N$은 $0$, $1$, $2$, $4$ 가운데 하나입니다. 따라서 $k = 3$이고 대각선 밖의 쌍은 없습니다. 곧 조각은 셋이고 서로 동형이 아닙니다.
:::
