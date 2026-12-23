---
title: 부분집합 위의 순열 표현
title_en: Permutation representations on subsets and two-row Specht representations
aliases: [두 행 모양의 슈페히트 표현, 두 행 모양, two-row Specht modules, permutation representation on k-subsets, two-row partitions]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 2k ≤ n 일 때 n개의 점에서 k개를 고른 부분집합들 위의 순열 표현에는 두 행 모양 (n − j, j) 의 슈페히트 표현이 j = 0, 1, …, k 에서 한 번씩 들어 있고 다른 기약 표현은 없다. 그래서 두 행 모양의 지표는 고정되는 부분집합의 개수의 차이고, 차원은 이웃한 이항계수의 차이다.
requires: [integer-partition, dominance-order, semistandard-young-tableau, young-permutation-representation, specht-representation, youngs-rule, permutation-representation, character-of-a-representation, multiplicity-of-irreducible-representation, group-action, group-action-examples, symmetric-group, number-of-subsets-of-given-size, binomial-coefficient, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, complex-field, character-table-of-s5, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "4.1.3. Examples, Example 4.1.14 (p.154); 4.3. Modules over rings, and a different way of thinking, Example 4.3.10 (pp.200–201); 5.2.3. The hook length formula, Exercise 5.2.3 (c) (p.271); 5.3. Young modules, Exercise 5.3.1 (b) (p.276); 5.4. Specht modules, Example 5.4.7 (pp.293–294), Exercise 5.4.2 (pp.294–295); 5.17.2. Examples, Exercise 5.17.2 (p.511); 5.17.5. Quotients and direct sums, Example 5.17.21 (p.522)"
    checked: original
    note: "부분집합 위의 순열 표현은 Example 4.3.10 에, 두 행 모양의 타블로이드가 둘째 행의 글자로 정해진다는 대응은 Example 5.4.7 과 Exercise 5.4.2 에 있고 Exercise 5.3.1 의 (b)가 그 개수를 묻는다. (5)의 차원은 Exercise 5.2.3 의 (c)가 묻는 두 행 모양의 표준 타블로의 개수이다. Exercise 5.4.2 의 (c)는 k = 2 일 때 이 슈페히트 표현을 두 사상의 핵의 교집합으로 나타낸다. 순열 표현의 지표가 고정점의 개수라는 것은 Exercise 5.17.2 이다. (2)의 작용은 Example 4.1.14 에 있다. Example 5.17.21 은 좌표의 합이 0 인 벡터의 표현의 지표가 고정점의 개수에서 1 을 뺀 것임을 보이는데, '점 하나를 고를 때'의 k = 1 인 경우와 같다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.7. The Pieri and Assaf-McNamara skew Pieri rule, Exercise 2.7.9 (p.75); 4.4. Symmetric groups, Theorem 4.4.1 (a) (p.125)"
    checked: original
    note: "Exercise 2.7.9 는 두 행 모양의 슈어 함수가 s_{(a,b)} = h_a h_b − h_{a+1} h_{b−1} 이라는 것이다. Theorem 4.4.1 (a)의 대응에서 h_a h_b 는 영 부분군의 자명한 지표를 유도한 것, 곧 부분집합 위의 순열 표현의 지표로 옮겨지므로 (4)와 같은 등식이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "13장 Character Table of S5 (p.64)"
    checked: original
    note: "S₅ 의 4차원 지표의 대칭 제곱에서 그 지표와 자명한 지표를 빼서 얻은 5차원 지표 ψ 의 값을 적는다. '$n = 5$, $k = 2$'의 마지막 열과 같은 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $k$는 $0 \le k$, $2k \le n$인 정수이다. 분할과 합성열은 [[integer-partition|수의 분할과 합성열]], 코스트카 수 $K_{\lambda, \alpha}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]], 단어의 집합 $X_\alpha$와 표현 $M^\alpha$는 [[young-permutation-representation|영 부분군과 순열 표현]], 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 순열 표현은 [[permutation-representation|순열 표현과 정칙 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]], 작용은 [[group-action|군의 작용]]의 것이다. 원소가 $k$개인 부분집합 전체 $\mathscr{P}_k(A)$는 [[number-of-subsets-of-given-size|주어진 크기의 부분집합의 개수]], $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$0 \le j \le k$인 정수 $j$에서 $2j \le n$이므로 $n - j \ge j$이다. **두 행 모양** $(n - j, j)$는 $j \ge 1$이면 이 두 항으로 된 $n$의 분할이고, $j = 0$이면 분할 $(n)$을 뜻한다. 반면 합성열로 쓴 $(n - k, k)$는 $k = 0$일 때도 항이 두 개인 $(n, 0)$이다.

$P_k = \mathscr{P}_k(\{1, \dots, n\})$이라 하고, $\sigma \in S_n$과 $U \in P_k$에 대하여 $\sigma \cdot U = \sigma(U)$로 정한다. 또 $\sigma \in S_n$과 정수 $i$에 대하여
$$
\begin{aligned}
F_i(\sigma) = \bigl|\{&U \in \mathscr{P}_i(\{1, \dots, n\}) : \\
&\sigma(U) = U\}\bigr|
\end{aligned}
$$
로 쓴다. $i < 0$이면 $F_i(\sigma) = 0$이다. 기호 $P_k$와 $F_i$는 이 항목을 인용할 때만 쓴다.

다음이 성립한다.

1. (코스트카 수) $\lambda$가 $n$의 분할이라 하자. $\lambda = (n - j, j)$이고 $0 \le j \le k$인 정수 $j$가 있으면 $K_{\lambda, (n - k, k)} = 1$이고, 없으면 $K_{\lambda, (n - k, k)} = 0$이다.
2. (부분집합과 단어) $\sigma \cdot U = \sigma(U)$는 $S_n$의 $P_k$ 위의 작용이다. $U \in P_k$에 대하여 $U$의 자리에서 값이 $2$이고 나머지 자리에서 값이 $1$인 단어를 $w_U$라 하면, $U$에 $w_U$를 대응시키는 것은 $P_k$에서 $X_{(n - k, k)}$로의 전단사이고 $\sigma \cdot w_U = w_{\sigma(U)}$이다. 따라서 $S_n$의 $P_k$ 위의 순열 표현은 $M^{(n - k, k)}$와 동형이다.
3. (분해) $M^{(n - k, k)}$에서 $0 \le j \le k$인 $j$마다 $S^{(n - j, j)}$의 기약 성분의 개수는 $1$이고, 그 밖의 $S^\lambda$의 기약 성분의 개수는 $0$이다. 곧
   $$
   \chi_{M^{(n - k, k)}} = \sum_{j=0}^{k} \chi^{(n - j, j)}
   $$
   이다.
4. (두 행 모양의 지표) 모든 $\sigma \in S_n$에서
   $$
   \chi^{(n - k, k)}(\sigma) = F_k(\sigma) - F_{k-1}(\sigma)
   $$
   이다.
5. (차원)
   $$
   \begin{aligned}
   &\dim_{\mathbb{C}} S^{(n - k, k)} \\
   &\quad = C(n, k) - C(n, k - 1)
   \end{aligned}
   $$
   이다. 여기서 $C(n, -1) = 0$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number and $k$ an integer with $0 \le k$ and $2k \le n$. Kostka numbers $K_{\lambda, \alpha}$, the set of words $X_\alpha$, the representation $M^\alpha$, the Specht representation $S^\lambda$ with character $\chi^\lambda$, the set $\mathscr{P}_k(A)$ of $k$-element subsets and the binomial coefficient $C(n, k)$ are as in their entries.

If $0 \le j \le k$, then $2j \le n$, so $n - j \ge j$. The **two-row shape** $(n - j, j)$ is the partition of $n$ with these two parts if $j \ge 1$, and the partition $(n)$ if $j = 0$. The composition $(n - k, k)$, on the other hand, has two parts even for $k = 0$, when it is $(n, 0)$.

Put $P_k = \mathscr{P}_k(\{1, \dots, n\})$ and $\sigma \cdot U = \sigma(U)$ for $\sigma \in S_n$, $U \in P_k$. For $\sigma \in S_n$ and an integer $i$ let
$$
\begin{aligned}
F_i(\sigma) = \bigl|\{&U \in \mathscr{P}_i(\{1, \dots, n\}) : \\
&\sigma(U) = U\}\bigr| ,
\end{aligned}
$$
so $F_i(\sigma) = 0$ for $i < 0$. The symbols $P_k$ and $F_i$ are used only when this entry is cited.

The following hold.

1. (Kostka numbers) Let $\lambda$ be a partition of $n$. If $\lambda = (n - j, j)$ for some integer $j$ with $0 \le j \le k$, then $K_{\lambda, (n - k, k)} = 1$. Otherwise $K_{\lambda, (n - k, k)} = 0$.
2. (Subsets and words) $\sigma \cdot U = \sigma(U)$ is an action of $S_n$ on $P_k$. For $U \in P_k$ let $w_U$ be the word with value $2$ at the places in $U$ and $1$ elsewhere. Then $U \mapsto w_U$ is a bijection from $P_k$ to $X_{(n - k, k)}$ and $\sigma \cdot w_U = w_{\sigma(U)}$. Hence the permutation representation of $S_n$ on $P_k$ is isomorphic to $M^{(n - k, k)}$.
3. (Decomposition) In $M^{(n - k, k)}$ the number of irreducible constituents isomorphic to $S^{(n - j, j)}$ is $1$ for each $j$ with $0 \le j \le k$, and the number for every other $S^\lambda$ is $0$. That is,
   $$
   \chi_{M^{(n - k, k)}} = \sum_{j=0}^{k} \chi^{(n - j, j)} .
   $$
4. (Characters of two-row shapes) For every $\sigma \in S_n$,
   $$
   \chi^{(n - k, k)}(\sigma) = F_k(\sigma) - F_{k-1}(\sigma) .
   $$
5. (Dimension)
   $$
   \begin{aligned}
   &\dim_{\mathbb{C}} S^{(n - k, k)} \\
   &\quad = C(n, k) - C(n, k - 1) ,
   \end{aligned}
   $$
   where $C(n, -1) = 0$.

For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

$n$명에서 $k$명을 고른 모임마다 수를 하나씩 붙인 것이 $M^{(n - k, k)}$의 벡터입니다. 그런 벡터 가운데에는 더 작은 모임에서 오는 것이 있습니다. 모든 모임에 같은 수를 붙이는 것, 사람마다 점수를 정해 놓고 모임에 그 합을 붙이는 것, 두 사람마다 점수를 정해 놓고 그 합을 붙이는 것 등입니다. 이 정리는 $k$를 하나 올릴 때마다 새 기약 표현이 정확히 하나 나타난다고 말합니다. 새로 나타나는 것이 $S^{(n - k, k)}$입니다.

증명은 영의 규칙에 타블로를 세어 넣는 것뿐입니다. 글자가 $1$과 $2$뿐인 준표준 타블로는 행이 많아야 둘이고, 둘째 행은 모두 $2$이고, 첫째 행은 $1$을 먼저 다 쓰고 남은 칸을 $2$로 채웁니다. 모양을 정하면 채우는 방법이 하나로 정해집니다.

조건 $2k \le n$은 분할 $(n - k, k)$가 뜻을 갖는 데 필요하고, 첫째 행의 $1$이 둘째 행의 $2$를 모두 덮는 데에도 쓰입니다.

## 증명

:::idea
영의 규칙에 의해, 내용이 $(n - k, k)$인 준표준 타블로를 모양마다 세면 된다.
:::

:::hint
글자가 $1$과 $2$뿐이면 둘째 행의 글자는 무엇인가? 첫째 행에는 $1$과 $2$가 몇 개씩 있는가?
:::

:::hint
(3)을 $k$와 $k - 1$에 쓰고 두 식을 뺀다.
:::

:::proof
**(1)의 증명.** $\alpha = (n - k, k)$라 하고 $K_{\lambda, \alpha} \ne 0$이라 하자. [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (3)에 의해 $\ell(\lambda) \le 2$이고 $\lambda \trianglerighteq \alpha$이므로 $\lambda_1 \ge n - k$이다. $j = \lambda_2$라 하면($\ell(\lambda) = 1$이면 $j = 0$이다) $\lambda = (n - j, j)$이고 $0 \le j \le k$이다. 곧 그런 $j$가 없으면 $K_{\lambda, \alpha} = 0$이다.

거꾸로 $0 \le j \le k$이고 $\lambda = (n - j, j)$라 하자. $T$가 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로이면, 같은 항목의 (2)의 (ii)에 의해 둘째 행의 글자는 $2$ 이상이므로 모두 $2$이다. 따라서 $1$은 $n - k$개가 모두 첫째 행에 있고, 첫째 행은 왼쪽에서 오른쪽으로 작아지지 않으므로 앞의 $n - k$칸이 $1$, 나머지 $(n - j) - (n - k) = k - j$칸이 $2$이다. 곧 $T$는 하나로 정해진다. 이렇게 정한 $T$는 $2$를 $(k - j) + j = k$개 가지므로 내용이 $\alpha$이고, 행에서 작아지지 않는다. 둘째 행의 칸 $(2, c)$에서 $c \le j \le k \le n - k$이므로 그 위의 글자는 $1$이고, 열에서 커진다. 따라서 $T$는 준표준이고 $K_{\lambda, \alpha} = 1$이다.

**(2)의 증명.** $\sigma$는 단사이므로 $|\sigma(U)| = |U| = k$이고, $e(U) = U$, $(\sigma\tau)(U) = \sigma(\tau(U))$이므로 작용이다. $w_U$에는 $2$가 $k$개, $1$이 $n - k$개 있으므로 $w_U \in X_{(n - k, k)}$이다. $f \in X_{(n - k, k)}$에 $f^{-1}(\{2\})$를 대응시키는 것이 역함수이므로 전단사이다. $y \in \{1, \dots, n\}$에서 $(\sigma \cdot w_U)(y) = w_U(\sigma^{-1}(y))$가 $2$인 것은 정확히 $\sigma^{-1}(y) \in U$, 곧 $y \in \sigma(U)$일 때이므로 $\sigma \cdot w_U = w_{\sigma(U)}$이다. [[young-permutation-representation|영 부분군과 순열 표현]]의 (3)에 의해 두 순열 표현은 동형이다.

**(3)의 증명.** [[youngs-rule|영의 규칙]]의 (2)에 (1)을 넣으면 기약 성분의 개수가 나온다. $j$가 다르면 $(n - j, j)$도 다른 분할이므로, 그 항목의 합에서 $0$이 아닌 항만 남긴 것이 진술의 식이다.

**(4)의 증명.** 영 부분군과 순열 표현의 (8)에 의해 $\chi_{M^{(n - k, k)}}(\sigma)$는 $f \circ \sigma = f$, 곧 $\sigma \cdot f = f$인 $f \in X_{(n - k, k)}$의 개수이고, (2)에 의해 이것은 $\sigma(U) = U$인 $U \in P_k$의 개수 $F_k(\sigma)$이다. $k \ge 1$이면 $0 \le k - 1$이고 $2(k - 1) \le n$이므로 $k - 1$에서도 (3)이 성립하고, 두 식을 빼면
$$
\begin{aligned}
\chi^{(n - k, k)}(\sigma) &= \sum_{j=0}^{k} \chi^{(n - j, j)}(\sigma) \\
&\quad - \sum_{j=0}^{k-1} \chi^{(n - j, j)}(\sigma) \\
&= F_k(\sigma) - F_{k-1}(\sigma)
\end{aligned}
$$
이다. $k = 0$이면 (3)의 오른쪽은 항이 하나이고 $F_{-1}(\sigma) = 0$이므로 역시 성립한다.

**(5)의 증명.** (4)에 $\sigma = e$를 넣는다. 표현의 지표의 항등원에서의 값은 차원이고, $e$는 모든 부분집합을 고정하므로 [[number-of-subsets-of-given-size|주어진 크기의 부분집합의 개수]]의 (1)에 의해 $F_i(e) = C(n, i)$이다. $i < 0$이면 양쪽이 모두 $0$이다.
:::

## 예시와 반례

:::example[점 하나를 고를 때]
$k = 0$이면 부분집합은 $\emptyset$ 하나뿐이고 $M^{(n, 0)}$은 $1$차원 자명한 표현 $S^{(n)}$입니다. $n \ge 2$이고 $k = 1$이면 원소가 하나인 부분집합은 점과 같으므로 $F_1(\sigma)$는 $\sigma$의 고정점의 개수입니다. (4)는 $\chi^{(n-1, 1)}(\sigma)$가 고정점의 개수에서 $1$을 뺀 것이라고 말하고, (5)의 차원은 $n - 1$입니다.
:::

:::example[$n = 5$, $k = 2$]
$S_5$의 원소를 켤레류마다 하나씩 잡아 $F_2$, $F_1$과 그 차를 구하면 다음과 같습니다.

| $\sigma$ | $F_2$ | $F_1$ | $\chi^{(3, 2)}$ |
|---|---|---|---|
| $e$ | $10$ | $5$ | $5$ |
| $(1\ 2)$ | $4$ | $3$ | $1$ |
| $(1\ 2)(3\ 4)$ | $2$ | $1$ | $1$ |
| $(1\ 2\ 3)$ | $1$ | $2$ | $-1$ |
| $(1\ 2\ 3\ 4)$ | $0$ | $1$ | $-1$ |
| $(1\ 2\ 3)(4\ 5)$ | $1$ | $0$ | $1$ |
| $(1\ 2\ 3\ 4\ 5)$ | $0$ | $0$ | $0$ |

예를 들어 $(1\ 2)$가 고정하는 두 원소 부분집합은 $\{1, 2\}$, $\{3, 4\}$, $\{3, 5\}$, $\{4, 5\}$의 넷입니다. 마지막 열은 [[character-table-of-s5|S₅ 의 지표표]]의 $\psi$와 같습니다. 거기서는 대칭 제곱에서 두 지표를 빼서 얻었습니다.
:::

:::counterexample[$2k > n$일 때]
$n = 3$, $k = 2$이면 $(1, 2)$는 분할이 아니어서 왼쪽의 $\chi^{(1, 2)}$에 뜻이 없습니다. 오른쪽의 식만 셈하면 (5)에서 $C(3, 2) - C(3, 1) = 0$입니다. 원소가 둘인 부분집합은 빠진 점 하나로 정해지므로 점들 위의 순열 표현과 같은 표현이 나오고, 새 기약 표현이 나타나지 않습니다.
:::

:::counterexample[글자가 셋인 합성열]
기약 성분이 한 번씩만 나오는 것은 글자가 둘이기 때문입니다. $M^{(2, 1, 1)}$에서 $S^{(3, 1)}$의 기약 성분의 개수는 코스트카 수의 표에서 $K_{(3, 1), (2, 1, 1)} = 2$입니다. 모양이 $(3, 1)$일 때 글자 $1, 1, 2, 3$을 채우는 방법은 둘째 행에 $2$를 두는 것과 $3$을 두는 것의 두 가지입니다.
:::

## 확인 질문

:::check[$n < 2k \le 2n$이면 $\{1, \dots, n\}$의 원소가 $k$개인 부분집합 위의 순열 표현에는 어떤 기약 표현이 들어 있는가?]
부분집합에 그 여집합을 대응시키는 것은 작용을 지키는 전단사이므로 원소가 $n - k$개인 부분집합 위의 순열 표현과 동형입니다. $2(n - k) < n$이므로 (3)을 $n - k$에 쓸 수 있고, $0 \le j \le n - k$인 $j$마다 $S^{(n - j, j)}$가 하나씩 들어 있습니다.
:::

:::check[$n \ge 4$이고 $\sigma$에 고정점이 없으면 $\chi^{(n-2, 2)}(\sigma)$는 무엇을 세는가?]
$F_1(\sigma) = 0$이므로 값은 $F_2(\sigma)$입니다. $\sigma(U) = U$인 두 원소 부분집합 $U$의 점은 고정점이 아니므로 서로 맞바뀝니다. 곧 이 값은 $\sigma$의 원소가 둘인 궤도의 개수입니다. $n = 4$이면 $(1\ 2)(3\ 4)$에서 $2$, $(1\ 2\ 3\ 4)$에서 $0$입니다.
:::
