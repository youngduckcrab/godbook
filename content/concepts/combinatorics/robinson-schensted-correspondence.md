---
title: 로빈슨–셴스테드 대응
title_en: The Robinson–Schensted correspondence
aliases: [로빈슨-셴스테드 대응, 셴스테드 대응, RS 대응, 단어와 타블로의 쌍, Robinson–Schensted correspondence, Schensted correspondence]
kind: theorem
field: combinatorics
msc: ["05A05", "05E10"]
level: undergrad
summary: 단어의 글자를 차례로 빈 타블로에 넣고 칸이 생긴 차례를 따로 적으면, 단어와 모양이 같은 타블로의 쌍(준표준 하나와 표준 하나)이 일대일로 맞는다. 이 대응으로 코스트카 수와 표준 타블로의 개수를 곱해 더하면 내용이 정해진 단어의 개수이고, 표준 타블로의 개수의 제곱의 합이 n! 임을 증명한다.
requires: [natural-numbers-are-infinite, integer-partition, young-diagram, standard-young-tableau, semistandard-young-tableau, row-insertion-into-tableau, words-with-prescribed-letter-counts, binomial-coefficient, factorial-from-zero, finite-product, symmetric-group, recursion-theorem, mathematical-induction, injective-surjective-bijective, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.5. Cauchy product, Hall inner product, self-duality, 각주 109 (p.56), RSK algorithm 의 정의와 Example 2.5.4 (p.59), 전단사의 증명과 각주 120–122 (pp.59–60)"
    checked: original
    note: "출처는 글자의 쌍(biletter)을 사전식으로 늘어놓은 것과 준표준 타블로의 쌍 사이의 대응(RSK)을 다룬다. 이 항목의 (2)는 위 줄이 1, 2, …, n 인 경우이고, 그때 둘째 타블로는 표준이다. 각주 109 는 두 타블로가 모두 표준인 경우를 'the famous Robinson-Schensted correspondence' 라 부른다. 역이 되돌리기라는 증명의 길은 출처와 같다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "10. Tableaux and Words, P(w) 의 정의와 Example 10.1 (p.14); 18. The Robinson-Schensted-Knuth Correspondences, Definition 18.1 (p.27), Theorem 18.3 (p.28)"
    checked: original
    note: "P(w) 의 정의는 이 항목과 같다. 출처는 0 이상인 정수의 행렬과 준표준 타블로의 쌍 사이의 대응을 다루고, 둘째 타블로도 다른 단어의 P 로 정한다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.12.5. A combinatorial consequence: the sum of all f^λ, Corollary 5.12.18, Example 5.12.19 (p.426), 증명 뒤의 언급 (p.427)"
    checked: original
    note: "(4)는 Corollary 5.12.18 과 같은 등식이다. 출처의 증명은 군환의 원소로 하며, 대수를 쓰지 않는 증명이 있다고 적고 문헌을 든다. 확인 질문의 셈에 쓰는 n = 4 의 값 1, 3, 2, 3, 1 은 Example 5.12.19 에도 있다."
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "2.3. The Schensted correspondence, 식 (2.8) (pp.4–5)"
    checked: original
    note: "출처는 (5)의 대응을 진술하고 넣기로 정의하는 것이 보통이라고 적으며, 그 정의는 다른 문헌에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할 $\lambda$와 $n$의 합성열은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$는 [[young-diagram|영 그림과 켤레 분할]], 표준 타블로와 그 개수 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 준표준 타블로와 그 내용, 코스트카 수 $K_{\lambda, \alpha}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. $T \leftarrow x$와 새 칸은 [[row-insertion-into-tableau|타블로에 넣기]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]) 그 원소를 글자라 한다. $n$은 $0$ 이상인 정수이고, 계승 $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다($0! = 1$). 합 $\sum$은 정수의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

**단어와 그 내용.** 이 항목에서 길이 $n$인 **단어**는 글자의 길이 $n$인 열 $w = (w_1, \dots, w_n)$, 곧 함수 $\{1, \dots, n\} \to \mathbb{N}$이다. 글자를 $1, \dots, r$에서만 쓰면 [[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]]의 단어와 같다. $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열일 때, $w$의 글자가 모두 $\{1, \dots, r\}$에 속하고 모든 $k \in \{1, \dots, r\}$에서 $w_i = k$인 $i$가 $\alpha_k$개이면 $w$의 **내용**이 $\alpha$라 한다.

**단어가 정하는 두 타블로.** $w = (w_1, \dots, w_n)$이 단어라 하자. $P_0 = \emptyset$(빈 타블로)으로 두고, $1 \le k \le n$이면 $P_k = P_{k-1} \leftarrow w_k$로 두며 그 새 칸을 $c_k$라 한다. $P(w) = P_n$으로 정한다. $P(w)$의 칸은 서로 다른 $c_1, \dots, c_n$이고, $Q(w)$는 칸 $c_k$에 $k$를 적은 타블로, 곧 $Q(w)(c_k) = k$인 함수이다.

다음이 성립한다. $w$는 길이가 $n$인 단어이다.

1. (두 타블로)
   - (i) 어떤 $n$의 분할 $\lambda$가 있어 $P(w)$는 모양이 $\lambda$인 준표준 타블로이고 $Q(w)$는 표준 $\lambda$-타블로이다. 이 $\lambda$를 $w$의 **모양**이라 한다.
   - (ii) 모든 글자 $k$에서 $k$가 $P(w)$에 나오는 횟수와 $w$에 나오는 횟수는 같다. 특히 $w$의 내용이 $\alpha$인 것은 정확히 $P(w)$의 내용이 $\alpha$일 때이다.
   - (iii) $0 \le k \le n$이고 $u = (w_1, \dots, w_k)$이면 $P(u) = P_k$이고, $Q(u)$는 글자가 $k$ 이하인 칸으로 $Q(w)$를 제한한 것이다.
2. (로빈슨–셴스테드 대응) $w$에 $(P(w), Q(w))$를 대응시키는 함수는, 길이가 $n$인 단어 전체에서, $n$의 분할 $\lambda$와 모양이 $\lambda$인 준표준 타블로 $P$, 표준 $\lambda$-타블로 $Q$로 된 순서쌍 $(P, Q)$ 전체로 가는 [[injective-surjective-bijective|전단사]]이다. 이 전단사를 **로빈슨–셴스테드 대응**(Robinson–Schensted correspondence)이라 한다.
3. (내용이 정해진 단어) $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열이면, 내용이 $\alpha$인 단어는 유한 개이고 그 개수를 $N_\alpha$라 하면
   $$
   \begin{gathered}
   N_\alpha = \sum_{\lambda} K_{\lambda, \alpha}\, f^\lambda, \\
   N_\alpha \cdot \alpha_1! \, \alpha_2! \cdots \alpha_r! = n!
   \end{gathered}
   $$
   이다. 합은 $n$의 분할 $\lambda$ 전체에 걸친다. $N_\alpha$는 이 항목에서 쓰는 이름이다.
4. (제곱의 합) $n$의 분할 $\lambda$ 전체에 걸친 합에 대하여
   $$
   \sum_{\lambda} (f^\lambda)^2 = n!
   $$
   이다.
5. (글자가 서로 다른 단어) $A \subseteq \mathbb{N}$이고 $|A| = n$이라 하자. (2)의 대응은 전단사 $w : \{1, \dots, n\} \to A$ 전체에서, 모양이 같은 표준 타블로 $P$, $Q$의 순서쌍 가운데 글자의 집합이 각각 $A$, $\{1, \dots, n\}$인 것 전체로 가는 전단사를 준다. 특히 $n \ge 1$이면 [[symmetric-group|대칭군]] $S_n$의 원소 $\sigma$를 단어 $(\sigma(1), \dots, \sigma(n))$으로 읽어, $S_n$에서 모양이 같은 $n$칸짜리 표준 타블로의 순서쌍 전체로 가는 전단사를 얻는다.
:::

:::english
Partitions $\lambda$ and weak compositions of $n$, Young diagrams $[\lambda]$, standard tableaux and their number $f^\lambda$, semistandard tableaux with their content and the Kostka numbers $K_{\lambda, \alpha}$ are as in the items on these notions. The tableau $T \leftarrow x$ and the new cell are as in the item on row insertion into a tableau. $\mathbb{N}$ is the set of positive integers, and its elements are called letters. $n$ is an integer with $n \ge 0$, and $n!$ is the factorial from zero ($0! = 1$). Sums $\sum$ are sums of integers over finite sets.

**Words and their content.** In this item a **word** of length $n$ is a sequence $w = (w_1, \dots, w_n)$ of $n$ letters, that is, a function $\{1, \dots, n\} \to \mathbb{N}$. If only the letters $1, \dots, r$ are used, this agrees with the words of the item on words with prescribed letter counts. Let $\alpha = (\alpha_1, \dots, \alpha_r)$ be a weak composition of $n$. The word $w$ has **content** $\alpha$ if all its letters belong to $\{1, \dots, r\}$ and $w_i = k$ for exactly $\alpha_k$ indices $i$, for every $k \in \{1, \dots, r\}$.

**The two tableaux of a word.** Let $w = (w_1, \dots, w_n)$ be a word. Put $P_0 = \emptyset$ (the empty tableau), and for $1 \le k \le n$ let $P_k = P_{k-1} \leftarrow w_k$ and let $c_k$ be the new cell. Define $P(w) = P_n$. The cells of $P(w)$ are the distinct cells $c_1, \dots, c_n$, and $Q(w)$ is the tableau with $k$ written in the cell $c_k$, that is, the function with $Q(w)(c_k) = k$.

The following hold, where $w$ is a word of length $n$.

1. (The two tableaux)
   - (i) There is a partition $\lambda$ of $n$ such that $P(w)$ is a semistandard tableau of shape $\lambda$ and $Q(w)$ is a standard $\lambda$-tableau. We call $\lambda$ the **shape** of $w$.
   - (ii) Every letter $k$ occurs in $P(w)$ as many times as in $w$. In particular, $w$ has content $\alpha$ if and only if $P(w)$ has content $\alpha$.
   - (iii) If $0 \le k \le n$ and $u = (w_1, \dots, w_k)$, then $P(u) = P_k$, and $Q(u)$ is the restriction of $Q(w)$ to the cells whose letter is at most $k$.
2. (Robinson–Schensted correspondence) Sending $w$ to $(P(w), Q(w))$ is a bijection from the set of all words of length $n$ to the set of all pairs $(P, Q)$ in which, for some partition $\lambda$ of $n$, $P$ is a semistandard tableau of shape $\lambda$ and $Q$ is a standard $\lambda$-tableau. This bijection is called the **Robinson–Schensted correspondence**.
3. (Words with prescribed content) If $\alpha = (\alpha_1, \dots, \alpha_r)$ is a weak composition of $n$, then there are finitely many words with content $\alpha$, and their number $N_\alpha$ satisfies
   $$
   \begin{gathered}
   N_\alpha = \sum_{\lambda} K_{\lambda, \alpha}\, f^\lambda, \\
   N_\alpha \cdot \alpha_1! \, \alpha_2! \cdots \alpha_r! = n!.
   \end{gathered}
   $$
   The sum is over all partitions $\lambda$ of $n$. The name $N_\alpha$ is used only in this item.
4. (Sum of squares) With the sum over all partitions $\lambda$ of $n$,
   $$
   \sum_{\lambda} (f^\lambda)^2 = n!.
   $$
5. (Words with distinct letters) Let $A \subseteq \mathbb{N}$ with $|A| = n$. The correspondence of (2) gives a bijection from the set of all bijections $w : \{1, \dots, n\} \to A$ to the set of all pairs of standard tableaux $P$, $Q$ of the same shape whose sets of letters are $A$ and $\{1, \dots, n\}$, respectively. In particular, if $n \ge 1$, reading an element $\sigma$ of the symmetric group $S_n$ as the word $(\sigma(1), \dots, \sigma(n))$ gives a bijection from $S_n$ to the set of all pairs of standard tableaux of the same shape with $n$ cells.
:::

## 직관

글자를 하나씩 넣다 보면 타블로가 한 칸씩 자랍니다. 다 넣은 뒤의 타블로 $P(w)$는 어떤 글자가 몇 번 있었는지 알려 줍니다. 그러나 어떤 차례로 들어왔는지는 그것만으로 알 수 없습니다. 그래서 일지를 하나 씁니다. $k$번째 글자를 넣을 때 생긴 칸에 $k$를 적어 두는 것입니다. 이 일지가 $Q(w)$입니다.

일지가 있으면 필름을 거꾸로 돌릴 수 있습니다. $n$이 적힌 칸이 마지막에 생긴 칸이므로, 거기서 한 번 되돌리면 마지막 글자가 나오고 그 앞의 타블로가 남습니다. 다시 $n - 1$이 적힌 칸에서 되돌립니다. 끝까지 가면 단어를 처음부터 되찾습니다. 거꾸로 모양이 같은 두 타블로를 아무렇게나 주어도 이 되감기가 막히지 않습니다. 떼어 낼 수 있는 칸이면 어디서든 되돌릴 수 있다는 것이 타블로에 넣기의 (5)이기 때문입니다.

이렇게 단어와 타블로의 쌍이 하나씩 맞으므로 양쪽의 개수가 같습니다. 단어를 세는 것은 쉽고, 그 답이 타블로의 개수에 관한 등식을 줍니다. 순열을 세면 표준 타블로의 개수의 제곱을 모두 더한 값이 $n!$이라는 등식이 나옵니다.

## 증명

:::idea
길이에 대한 귀납법을 쓴다. 단어의 마지막 글자를 떼는 일이 $P$ 쪽에서는 되돌리기, $Q$ 쪽에서는 가장 큰 글자 $n$을 떼는 일에 맞는다. 두 일은 모두 전단사이므로 이어 붙인 것도 전단사이다. (3)과 (4)는 대응의 양쪽을 모양마다 나누어 센 것이다.
:::

:::hint
길이가 $n$인 단어를 처음 $n - 1$개의 글자와 마지막 글자의 쌍으로 보라.
:::

:::hint
쌍 $(P, Q)$에서 $Q$의 $n$이 있는 칸은 떼어 낼 수 있는 칸이다. 그 칸에서 $P$를 되돌리면 무엇이 나오는가?
:::

:::hint
(4)는 (3)에서 내용이 $(1^n)$인 경우이다. 그런 단어는 어떤 단어인가?
:::

:::proof
**정의의 정당화와 (1)의 증명.** $P_k$와 $c_k$는 [[recursion-theorem|재귀 정리]]로 차례로 정해진다. 타블로에 넣기의 (3)에 의해 $P_{k-1}$의 모양이 $\lambda^{(k-1)}$이면 $P_k$는 모양이 $\lambda^{(k)} = \lambda^{(k-1)} + c_k$인 준표준 타블로이다. 따라서 $\lambda^{(k)}$는 $k$의 분할이고, $c_k \notin [\lambda^{(k-1)}]$이므로 $c_1, \dots, c_n$은 서로 다르며 $[\lambda^{(n)}] = \{c_1, \dots, c_n\}$이다. 그러므로 $Q(w)$가 정해지고, $\lambda = \lambda^{(n)}$으로 둔다. (iii) $u$에서 정한 처음 $k$단계는 $w$에서 정한 처음 $k$단계와 같으므로 $P(u) = P_k$이고 $Q(u)$는 $c_1, \dots, c_k$로 제한한 것이다.

$Q(w)$가 표준이라는 것은 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 빈 함수이다. $n \ge 1$이고 $u = (w_1, \dots, w_{n-1})$이면 $Q(u)$는 표준이고, 영 그림과 켤레 분할의 (6)의 (ii)에 의해 $c_n$은 $\lambda$에서 떼어 낼 수 있는 칸이며 $\lambda - c_n$은 $u$의 모양이다. $Q(w)$는 $Q(u)$에 칸 $c_n$의 글자 $n$을 더한 것이므로, 표준 영 타블로와 그 개수의 (2)의 (ii)에 의해 표준이다. 이로써 (i)이 증명되었다. (ii)는 타블로에 넣기의 (4)를 $k = 1, \dots, n$에서 되풀이해 쓴 것이다.

**(2)의 증명.** 길이가 $n$인 단어 전체의 집합을 $\mathcal{W}_n$, (2)에서 말한 쌍 $(P, Q)$ 전체의 집합을 $\mathcal{T}_n$이라 하고 $\Phi_n(w) = (P(w), Q(w))$라 하자. (1)에 의해 $\Phi_n$은 $\mathcal{W}_n$에서 $\mathcal{T}_n$으로 가는 함수이다. $\Phi_n$이 전단사임을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 집합은 원소가 하나씩이다.

$n \ge 1$이고 $\Phi_{n-1}$이 전단사라 하자. $(P, Q) \in \mathcal{T}_n$을 잡고 그 모양을 $\lambda$, $Q$에서 $n$이 있는 칸을 $c$라 한다. $c$는 떼어 낼 수 있는 칸이고, $Q$를 $[\lambda - c]$로 제한한 $R$는 표준 $(\lambda - c)$-타블로이다(표준 영 타블로와 그 개수의 (2)의 (i)). $\Phi_n(w) = (P, Q)$이고 $u = (w_1, \dots, w_{n-1})$, $x = w_n$이라 하면, (1)의 (iii)에 의해 $\Phi_{n-1}(u) = (P(u), R)$이고 $P(u) \leftarrow x = P$의 새 칸은 $c$이다. 거꾸로 $u \in \mathcal{W}_{n-1}$과 글자 $x$가 이 두 조건을 만족하면, $u$ 뒤에 $x$를 붙인 단어 $w$는 $P(w) = P$이고, $Q(w)$는 $R$에 칸 $c$의 글자 $n$을 더한 것, 곧 $Q$이다.

타블로에 넣기의 (5)에 의해 $S \leftarrow x = P$이고 새 칸이 $c$인 준표준 타블로 $S$와 글자 $x$의 쌍은 정확히 하나 있고, $S$의 모양은 $\lambda - c$이다. 따라서 $(S, R) \in \mathcal{T}_{n-1}$이고, 귀납 가정에 의해 $\Phi_{n-1}(u) = (S, R)$인 $u$가 정확히 하나 있다. 그러므로 $\Phi_n(w) = (P, Q)$인 $w$는 정확히 하나이다.

**(3)의 증명.** 내용이 $\alpha$인 단어는 $\{1, \dots, r\}$에 값을 갖는 길이 $n$인 열이므로 유한 개이다. 그 전체의 집합을 $X$라 하자. $n$의 분할 $\lambda$마다 모양이 $\lambda$인 $X$의 원소 전체의 집합을 $X_\lambda$라 한다. (2)와 (1)의 (ii)에 의해 $X_\lambda$는, 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로 전체와 표준 $\lambda$-타블로 전체의 곱집합과 일대일로 대응한다. 유한집합 위의 합의 (9)에 의해 $|X_\lambda| = K_{\lambda, \alpha} f^\lambda$이다. $n$의 분할 전체는 유한집합이므로(수의 분할과 합성열의 (3)), 유한집합 위의 합의 (8)과 (4)의 (iii)을 모든 값이 $1$인 함수에 쓰면 $|X| = \sum_\lambda |X_\lambda|$이다. 이것이 첫째 등식이다.

둘째 등식은 $r$에 대한 귀납법으로 보인다. $\alpha_1! \cdots \alpha_r!$은 정수의 [[finite-product|유한 곱]]이고 $r = 0$이면 $1$이다. $r = 0$이면 $n = 0$이고 빈 단어 하나뿐이므로 $1 \cdot 1 = 0!$이다. $r = 1$이면 $\alpha_1 = n$이고 단어는 글자가 모두 $1$인 것 하나이므로 $1 \cdot n! = n!$이다. $r \ge 2$라 하고 $k = \alpha_r$, $\beta = (\alpha_1, \dots, \alpha_{r-1})$로 둔다. $\beta$는 $n - k$의 합성열이고, 글자의 개수가 정해진 단어의 (2)에 의해 $N_\alpha = C(n, k) N_\beta$이다. 귀납 가정에 의해 $N_\beta\, \alpha_1! \cdots \alpha_{r-1}! = (n - k)!$이므로
$$
\begin{aligned}
&N_\alpha\, \alpha_1! \cdots \alpha_r! \\
&\quad = C(n, k)\, (n - k)!\, k!
\end{aligned}
$$
이다. $1 \le k \le n - 1$이면 [[binomial-coefficient|이항계수]]의 (6)에 의해 오른쪽은 $n!$이다. $k = 0$이거나 $k = n$이면 이항계수의 (2)에 의해 $C(n, k) = 1$이고 $0! = 1$이므로 역시 $n!$이다.

**(4)의 증명.** (3)을 $\alpha = (1^n)$에 쓴다. 준표준 영 타블로와 코스트카 수의 (1)에 의해 $K_{\lambda, (1^n)} = f^\lambda$이고, $1! = 1$이므로 $N_\alpha = n!$이다.

**(5)의 증명.** 단어 $w$가 $A$로 가는 전단사인 것은 정확히 $A$의 글자가 한 번씩 나오고 다른 글자는 나오지 않을 때이다. (1)의 (ii)에 의해 이것은 $P(w)$에서 $A$의 글자가 한 번씩 나오고 다른 글자는 나오지 않는 것, 곧 $P(w)$가 단사이고 글자의 집합이 $A$인 것과 같다. 준표준 영 타블로와 코스트카 수의 (1)에 의해 그런 준표준 타블로는 글자의 집합이 $A$인 표준 타블로이고, 거꾸로 글자의 집합이 $A$인 표준 타블로는 단사인 준표준 타블로이다. 따라서 (2)의 전단사는 이런 단어 전체와 이런 쌍 전체 사이의 전단사로 제한된다. $A = \{1, \dots, n\}$이면 전단사 $w$는 $S_n$의 원소이다.
:::

## 예시와 반례

:::example[단어 $(3, 3, 1, 2)$의 두 타블로]
글자를 차례로 넣으면 타블로는 다음과 같이 자랍니다.
$$
\begin{array}{c} 3 \end{array}
\quad
\begin{array}{cc} 3 & 3 \end{array}
\quad
\begin{array}{cc} 1 & 3 \\ 3 \end{array}
\quad
\begin{array}{cc} 1 & 2 \\ 3 & 3 \end{array}
$$
$1$은 첫째 자리의 $3$을 밀어내고, $2$는 둘째 자리의 $3$을 밀어냅니다. 새 칸은 차례로 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$이므로
$$
P(w) = \begin{array}{cc} 1 & 2 \\ 3 & 3 \end{array}
\qquad
Q(w) = \begin{array}{cc} 1 & 2 \\ 3 & 4 \end{array}
$$
입니다. $w$와 $P(w)$의 내용은 모두 $(1, 1, 2)$입니다.
:::

:::example[$S_3$의 여섯 치환]
단어 $(\sigma(1), \sigma(2), \sigma(3))$마다 $P$와 $Q$를 적습니다. 모양이 $(3)$과 $(1^3)$인 것은 하나씩입니다.
$$
\begin{array}{c|c|c}
\sigma & P & Q \\ \hline
1, 2, 3 & \begin{array}{ccc} 1 & 2 & 3 \end{array} & \begin{array}{ccc} 1 & 2 & 3 \end{array} \\ \hline
3, 2, 1 & \begin{array}{c} 1 \\ 2 \\ 3 \end{array} & \begin{array}{c} 1 \\ 2 \\ 3 \end{array}
\end{array}
$$
모양이 $(2, 1)$인 것은 넷입니다.
$$
\begin{array}{c|c|c}
\sigma & P & Q \\ \hline
1, 3, 2 & \begin{array}{cc} 1 & 2 \\ 3 \end{array} & \begin{array}{cc} 1 & 2 \\ 3 \end{array} \\ \hline
2, 1, 3 & \begin{array}{cc} 1 & 3 \\ 2 \end{array} & \begin{array}{cc} 1 & 3 \\ 2 \end{array} \\ \hline
2, 3, 1 & \begin{array}{cc} 1 & 3 \\ 2 \end{array} & \begin{array}{cc} 1 & 2 \\ 3 \end{array} \\ \hline
3, 1, 2 & \begin{array}{cc} 1 & 2 \\ 3 \end{array} & \begin{array}{cc} 1 & 3 \\ 2 \end{array}
\end{array}
$$
모양이 $(2, 1)$인 표준 타블로가 둘이므로 쌍은 $2 \cdot 2 = 4$개이고, 네 쌍이 한 번씩 나왔습니다. 모두 세면 $1^2 + 2^2 + 1^2 = 6 = 3!$입니다.
:::

:::counterexample[$P$가 같은 두 단어 $(2, 1, 2)$와 $(2, 2, 1)$]
두 단어의 $P$는 모두 첫째 행이 $1, 2$이고 둘째 행이 $2$인 타블로입니다. 그러나 $(2, 1, 2)$에서는 둘째 행의 칸이 두 번째로 생기고, $(2, 2, 1)$에서는 세 번째로 생깁니다. $Q$는 차례로 다음과 같습니다.
$$
\begin{array}{cc} 1 & 3 \\ 2 \end{array}
\qquad
\begin{array}{cc} 1 & 2 \\ 3 \end{array}
$$
$P(w)$만으로는 단어를 되찾을 수 없고, 생긴 차례를 적은 $Q(w)$가 필요합니다.
:::

## 역사와 맥락

Grinberg 와 Reiner 의 책은 글자를 넣는 절차가 셴스테드(Schensted)로 거슬러 올라가고, 글자의 쌍을 늘어놓은 것에까지 넓힌 대응은 커누스(Knuth)가 도입했다고 적습니다. 넓힌 대응은 세 사람의 이름을 따서 로빈슨–셴스테드–커누스 대응이라 부릅니다. 이 항목은 그 가운데 둘째 타블로가 표준인 경우만 다룹니다.

## 확인 질문

:::check[$1$이 두 번, $2$가 두 번 나오는 단어 여섯 개는 모양마다 몇 개씩인가?]
$K_{\lambda, (2, 2)}$는 $\lambda = (4), (3, 1), (2, 2)$에서 $1$이고 나머지에서 $0$입니다. $f^\lambda$가 차례로 $1, 3, 2$이므로 모양이 $(4)$인 단어가 하나, $(3, 1)$인 단어가 셋, $(2, 2)$인 단어가 둘입니다. 합은 $6$이고 $6 \cdot 2! \cdot 2! = 24 = 4!$입니다.
:::

:::check[$P$의 첫째 행이 $1, 1$, 둘째 행이 $2$이고 $Q$의 첫째 행이 $1, 3$, 둘째 행이 $2$인 단어는 무엇인가?]
$Q$에서 $3$은 칸 $(1, 2)$에 있으므로 $P$에서 그 칸의 $1$을 떼면 마지막 글자 $1$이 나옵니다. 남은 $P$는 한 열 $1, 2$이고 $2$가 있는 칸은 $(2, 1)$입니다. 거기서 $2$를 떼어 첫째 행으로 되돌리면 $1$이 나오고 $2$가 남습니다. 따라서 둘째 글자는 $1$, 첫째 글자는 $2$이고 단어는 $(2, 1, 1)$입니다.
:::
