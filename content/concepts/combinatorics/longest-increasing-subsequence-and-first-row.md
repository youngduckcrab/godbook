---
title: 가장 긴 증가 부분열과 첫째 행
title_en: Longest increasing subsequences and the first row
aliases: [가장 긴 증가 부분열, 가장 긴 단조증가 부분열, 셴스테드의 정리, longest increasing subsequence, Schensted's theorem]
kind: theorem
field: combinatorics
msc: ["05A05", "05E10"]
level: undergrad
summary: 로빈슨–셴스테드 대응으로 단어에서 얻은 타블로의 첫째 행의 길이는 그 단어의 가장 긴 단조증가 부분열의 길이이다. 첫째 행의 j번째 글자는 길이 j 인 단조증가 부분열의 마지막 글자 가운데 가장 작은 것이고, 글자를 첫째 행에 넣는 자리는 그 글자로 끝나는 가장 긴 단조증가 부분열의 길이임을 증명한다.
requires: [integer-partition, one-row-insertion, row-insertion-into-tableau, robinson-schensted-correspondence, erdos-szekeres-monotone-subsequence, symmetric-group, mathematical-induction, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "1. Introduction, 식 (1.2), (1.3)과 그 아래 n = 4 의 값 (p.1); 2.3. The Schensted correspondence, Theorem 2.1 (p.5)"
    checked: original
    note: "Theorem 2.1 이 치환에 대한 (3)이다. 출처는 셴스테드의 논문을 가리키고 증명을 적지 않는다. 출처의 부분열은 순증가이고, 치환에서는 (5)에 의해 이 항목의 단조증가와 같다. 확인 질문의 답 13 은 출처가 p.1 에 적은 (1, 13, 9, 1)의 둘째 수이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "17. Greene’s Theorem, Definition 17.2, Example 17.3, Theorem 17.4 와 그 증명 (pp.26–27)"
    checked: original
    note: "Theorem 17.4 는 서로 겹치지 않는 k 개의 단조증가 부분열로 덮을 수 있는 항의 최대 개수를 모양의 처음 k 개의 항의 합으로 준다. k = 1 인 경우가 (3)이다. 출처는 커누스 관계로 증명하고, 이 항목은 글자를 하나씩 넣는 귀납법으로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단어 $w = (w_1, \dots, w_n)$($n \ge 0$, 글자는 자연수), $P_0, \dots, P_n$, 두 타블로 $P(w)$와 $Q(w)$, 단어의 모양 $\lambda$는 [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 것이다. 행 넣기와 넣는 자리는 [[one-row-insertion|행 하나에 넣기]], 타블로에 넣기는 [[row-insertion-into-tableau|타블로에 넣기]]의 것이고, $\lambda_1$은 [[integer-partition|수의 분할과 합성열]]의 약속에 따라 $\lambda = \emptyset$이면 $0$이다.

부분열, 단조증가 부분열, 순증가 부분열은 [[erdos-szekeres-monotone-subsequence|에르되시–세케레시의 단조 부분열 정리]]의 것이다. 곧 $w$의 길이 $j$($j \ge 1$)인 단조증가 부분열은 $s(1) < \cdots < s(j)$인 자리의 열로 정해지고 $w_{s(1)} \le \cdots \le w_{s(j)}$이다. $s(j) = k$이면 이 부분열이 **$k$번째 항에서 끝난다**고 하고, $w_{s(j)}$를 그 **마지막 글자**라 한다. 빈 단어에는 부분열이 없다.

다음이 성립한다. $w$는 길이가 $n$인 단어이고 $\lambda$는 그 모양이다.

1. (넣는 자리) $1 \le k \le n$일 때, $P_{k-1}$에 $w_k$를 넣으면서 $1$행에 넣는 자리는 $k$번째 항에서 끝나는 $w$의 단조증가 부분열의 길이 가운데 가장 큰 것과 같다.
2. (첫째 행의 글자)
   - (i) 자연수 $j$에 대하여, 길이 $j$인 $w$의 단조증가 부분열이 있는 것은 정확히 $j \le \lambda_1$일 때이다.
   - (ii) $1 \le j \le \lambda_1$이면 $P(w)(1, j)$는 길이 $j$인 $w$의 단조증가 부분열의 마지막 글자 가운데 가장 작은 것이다.
3. (가장 긴 길이) $n \ge 1$이면 $w$의 단조증가 부분열의 길이 가운데 가장 큰 것은 $\lambda_1$이다. $n = 0$이면 $\lambda_1 = 0$이다.
4. (둘째 타블로의 첫째 행) $1 \le j \le \lambda_1$이면 $Q(w)(1, j)$는, 길이 $j$인 단조증가 부분열이 $w$의 처음 $k$개의 항 안에 있는 가장 작은 $k$이다.
5. (글자가 서로 다를 때) $w$의 글자가 서로 다르면 (1)–(4)의 단조증가 부분열은 모두 순증가 부분열이다. 특히 $n \ge 1$이고 $\sigma$가 [[symmetric-group|대칭군]] $S_n$의 원소이면, 단어 $(\sigma(1), \dots, \sigma(n))$의 순증가 부분열의 길이 가운데 가장 큰 것은 그 단어의 모양의 첫째 항이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
Words $w = (w_1, \dots, w_n)$ ($n \ge 0$, with natural numbers as letters), the tableaux $P_0, \dots, P_n$, the two tableaux $P(w)$ and $Q(w)$, and the shape $\lambda$ of a word are as in the item on the Robinson–Schensted correspondence. Row insertion and positions of insertion are as in the item on row insertion into a single row, and insertion into a tableau is as in the item with that name. By the convention of the item on partitions and weak compositions, $\lambda_1 = 0$ if $\lambda = \emptyset$.

Subsequences, weakly increasing subsequences and strictly increasing subsequences are as in the item on the Erdős–Szekeres theorem. Thus a weakly increasing subsequence of $w$ of length $j$ ($j \ge 1$) is given by a sequence of positions $s(1) < \cdots < s(j)$ with $w_{s(1)} \le \cdots \le w_{s(j)}$. If $s(j) = k$, we say that it **ends at the $k$-th term**, and we call $w_{s(j)}$ its **last letter**. The empty word has no subsequences.

The following hold, where $w$ is a word of length $n$ and $\lambda$ is its shape.

1. (Position of insertion) For $1 \le k \le n$, the position at which $w_k$ is inserted into the first row, when $w_k$ is inserted into $P_{k-1}$, equals the greatest length of a weakly increasing subsequence of $w$ ending at the $k$-th term.
2. (Letters of the first row)
   - (i) For a natural number $j$, the word $w$ has a weakly increasing subsequence of length $j$ if and only if $j \le \lambda_1$.
   - (ii) If $1 \le j \le \lambda_1$, then $P(w)(1, j)$ is the smallest last letter of a weakly increasing subsequence of $w$ of length $j$.
3. (Greatest length) If $n \ge 1$, the greatest length of a weakly increasing subsequence of $w$ is $\lambda_1$. If $n = 0$, then $\lambda_1 = 0$.
4. (First row of the second tableau) If $1 \le j \le \lambda_1$, then $Q(w)(1, j)$ is the smallest $k$ such that a weakly increasing subsequence of length $j$ occurs among the first $k$ terms of $w$.
5. (Distinct letters) If the letters of $w$ are distinct, then all weakly increasing subsequences in (1)–(4) are strictly increasing. In particular, if $n \ge 1$ and $\sigma$ is an element of the symmetric group $S_n$, then the greatest length of a strictly increasing subsequence of the word $(\sigma(1), \dots, \sigma(n))$ is the first part of the shape of that word.

In the proof we use (Z1) of the item on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle for inequalities between integers.
:::

## 직관

수가 적힌 카드를 한 장씩 받아 더미로 쌓는 놀이를 생각합니다. 새 카드는 맨 위 수가 자기보다 큰 더미 가운데 가장 왼쪽 것 위에 놓고, 그런 더미가 없으면 오른쪽에 새 더미를 시작합니다. 각 더미의 맨 위 카드를 왼쪽부터 읽은 것이 바로 타블로의 첫째 행입니다. 새 카드가 놓이는 더미의 번호가 넣는 자리이고, 덮인 카드가 밀려난 글자입니다.

어떤 카드가 $j$번째 더미에 놓였다면, 그 순간 $j - 1$번째 더미의 맨 위 수는 새 카드 이하입니다. 그 카드에서 다시 하나 왼쪽 더미로 거슬러 가면, 새 카드로 끝나는 길이 $j$인 단조증가 부분열이 나옵니다. 더 긴 것은 없습니다. 같은 더미에서는 나중에 놓인 카드가 늘 더 작아서, 단조증가 부분열이 한 더미에서 두 장을 가져갈 수 없기 때문입니다. 그래서 더미의 개수가 가장 긴 길이입니다.

첫째 행의 글자들이 그대로 단어의 부분열인 것은 아닙니다. 행의 $j$번째 글자는 길이 $j$인 부분열이 얼마나 작은 글자로 끝날 수 있는지를 적은 기록이고, 자리마다 다른 부분열의 기록일 수 있습니다.

## 증명

:::idea
글자를 하나 더 넣을 때 "길이 $j$인 단조증가 부분열의 마지막 글자의 최솟값"이 어떻게 바뀌는지를 본다. 새 글자가 넣는 자리 $p$에서만 최솟값이 바뀌고 나머지는 그대로이다. 이것은 행 넣기가 하는 일과 같다.
:::

:::hint
단어 $u$의 첫째 행 $r$에 $x$를 넣는 자리가 $p$라면 $r_{p-1} \le x < r_p$이다. $r_{p-1}$로 끝나는 길이 $p - 1$인 부분열에 $x$를 붙이면 무엇이 되는가?
:::

:::hint
새 글자 $x$로 끝나는 길이 $j \ge 2$인 부분열에서 $x$를 떼면, 남은 것의 마지막 글자는 $r_{j-1}$과 어떤 관계인가?
:::

:::proof
**(1)과 (2)의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 $\lambda = \emptyset$이고 부분열이 없으므로 (1)과 (2)는 분명하다.

길이가 $n$인 단어에서 (1)과 (2)가 성립한다고 하고, 길이가 $n + 1$인 단어 $w$를 잡자. $u = (w_1, \dots, w_n)$, $x = w_{n+1}$이라 하고, $P(u)$의 $1$행을 $r = (r_1, \dots, r_m)$, $r$에 $x$를 넣는 자리를 $p$라 하자. 로빈슨–셴스테드 대응의 (1)의 (iii)에 의해 $P(u) = P_n$이고 $P(w) = P(u) \leftarrow x$이므로, 타블로에 넣기의 (3)의 (ii)에 의해 $P(w)$의 $1$행은 $r \leftarrow x$이다. 행 하나에 넣기의 (1)에 의해 $i < p$이면 $r_i \le x$이고 $p \le i \le m$이면 $r_i > x$이다.

$1 \le k \le n$이면 $k$번째 항에서 끝나는 $w$의 부분열은 $u$의 부분열이고, $k$번째 글자를 넣는 일도 $u$에서와 같다. 따라서 $k \le n$인 (1)은 귀납 가정이다.

*$n + 1$번째 항에서 끝나는 부분열.* 길이 $p$인 것이 있다. $p = 1$이면 $x$ 하나로 된 부분열이다. $p \ge 2$이면 귀납 가정 (2)에 의해 $u$에는 마지막 글자가 $r_{p-1}$인 길이 $p - 1$인 단조증가 부분열이 있고, $r_{p-1} \le x$이므로 뒤에 $x$를 붙일 수 있다. 거꾸로 $n + 1$번째 항에서 끝나는 길이 $j$인 단조증가 부분열이 있다고 하자. $j = 1$이면 $j \le p$이다. $j \ge 2$이면 $x$를 뗀 것은 길이가 $j - 1$인 $u$의 단조증가 부분열이고 그 마지막 글자 $z$는 $z \le x$이다. 귀납 가정에 의해 $j - 1 \le m$이고 $r_{j-1} \le z \le x$이므로 $j - 1 < p$, 곧 $j \le p$이다. 따라서 가장 긴 길이는 $p$이고, $k = n + 1$인 (1)이 증명되었다. 또 길이 $p$인 것의 앞쪽 항을 $p - j$개 버리면 길이 $j$인 것이 되므로, $n + 1$번째 항에서 끝나는 길이 $j$인 단조증가 부분열이 있는 것은 정확히 $j \le p$일 때이고 그 마지막 글자는 $x$이다.

*(2)의 확인.* 길이 $j$인 $w$의 단조증가 부분열은 $u$의 것이거나 $n + 1$번째 항에서 끝나는 것이다. $j$를 나누어 본다.

- $j < p$이면 $j \le m$이고 두 종류가 모두 있다. 마지막 글자의 최솟값은 $r_j$와 $x$ 가운데 크지 않은 것이고, $r_j \le x$이므로 $r_j$이다.
- $j = p$이면 $n + 1$번째 항에서 끝나는 것이 있다. $p \le m$이면 최솟값은 $r_p$와 $x$ 가운데 작은 $x$이고, $p = m + 1$이면 $u$에는 길이 $p$인 것이 없으므로 $x$이다.
- $j > p$이면 $u$의 것만 남는다. $j \le m$이면 있고 최솟값은 $r_j$이며, $j > m$이면 없다.

이 값들을 차례로 적은 것은 $r$의 $p$번째 자리에 $x$를 놓은 행, 곧 $r \leftarrow x$이고, 길이 $j$인 것이 있는 $j$는 정확히 이 행의 길이 이하인 것이다. $r \leftarrow x$는 $P(w)$의 $1$행이므로 $w$에서도 (2)가 성립한다.

**(3)의 증명.** $n \ge 1$이면 $\lambda_1 \ge 1$이고(수의 분할과 합성열의 (3)) (2)의 (i)에 의해 있는 길이는 $1, \dots, \lambda_1$이다. $n = 0$이면 $\lambda = \emptyset$이다.

**(4)의 증명.** $Q(w)(1, j) = k$라 하자. 칸 $(1, j)$는 $P_k$를 만들 때 생긴 새 칸이므로 $P_k$의 $1$행의 길이는 $j$이고 $P_{k-1}$의 $1$행의 길이는 $j - 1$이다. $P_k$는 처음 $k$개의 항으로 된 단어의 첫째 타블로이므로, 그 단어에 (2)의 (i)을 쓰면 길이 $j$인 단조증가 부분열이 처음 $k$개의 항 안에는 있고 처음 $k - 1$개의 항 안에는 없다. 처음 $k'$개($k' < k$)의 항 안에 있는 부분열은 처음 $k - 1$개의 항 안에도 있으므로 $k$가 가장 작다.

**(5)의 증명.** $a < b$이면 $w_{s(a)} \le w_{s(b)}$이고 두 글자가 다르므로 $w_{s(a)} < w_{s(b)}$이다. 치환의 단어는 글자가 서로 다르므로 (3)을 쓴다.
:::

## 예시와 반례

:::example[단어 $(2, 4, 1, 3, 3, 5)$]
글자를 $1$행에 넣는 자리와 그때의 $1$행은 다음과 같습니다.
$$
\begin{array}{c|c|l}
\text{글자} & \text{자리} & 1\text{행} \\ \hline
2 & 1 & 2 \\
4 & 2 & 2, 4 \\
1 & 1 & 1, 4 \\
3 & 2 & 1, 3 \\
3 & 3 & 1, 3, 3 \\
5 & 4 & 1, 3, 3, 5
\end{array}
$$
가장 긴 단조증가 부분열의 길이는 $4$이고 $2, 3, 3, 5$와 $1, 3, 3, 5$가 그런 부분열입니다. 길이가 $2$인 것에는 $2, 4$도 있지만 마지막 글자가 가장 작은 것은 $3$으로 끝나고, 이것이 $1$행의 둘째 글자입니다. $Q(w)$의 $1$행은 $1, 2, 5, 6$입니다. 길이 $3$인 것이 처음 나타나는 때가 다섯째 항이기 때문입니다.
:::

:::example[글자가 모두 같은 단어와 계속 작아지는 단어]
$(2, 2, 2)$는 그 자체가 단조증가 부분열이고 모양은 $(3)$입니다. $(3, 2, 1)$에서는 넣는 자리가 늘 $1$이고 모양은 $(1^3)$이며, 가장 긴 단조증가 부분열의 길이는 $1$입니다.
:::

:::counterexample[첫째 행이 부분열이 아닌 단어 $(2, 3, 1)$]
$2, 3$을 넣은 행 $2, 3$에서 $1$이 $2$를 밀어내므로 $P(w)$의 $1$행은 $1, 3$입니다. 그러나 단어에서 $1$은 $3$보다 뒤에 있으므로 $1, 3$은 이 단어의 부분열이 아닙니다. 길이가 $1$인 부분열의 가장 작은 마지막 글자가 $1$이고, 길이가 $2$인 부분열 $2, 3$의 마지막 글자가 $3$일 뿐입니다. (2)의 (ii)는 자리마다 따로 읽어야 합니다.
:::

:::counterexample[순증가로 바꾸면 틀리는 단어 $(1, 1)$]
$(1, 1)$의 모양은 $(2)$이지만 가장 긴 순증가 부분열의 길이는 $1$입니다. 같은 글자가 있으면 (3)의 단조증가를 순증가로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$S_4$의 치환 가운데 가장 긴 순증가 부분열의 길이가 $2$인 것은 몇 개인가?]
모양의 첫째 항이 $2$인 것을 세면 됩니다. $4$의 분할 가운데 $(2^2)$과 $(2, 1^2)$이고, $f^{(2^2)} = 2$, $f^{(2, 1^2)} = 3$입니다. 모양이 $\lambda$인 치환은 $(f^\lambda)^2$개이므로 $4 + 9 = 13$개입니다.
:::

:::check[단어의 끝에 그 단어의 모든 글자 이상인 글자를 하나 붙이면 모양은 어떻게 바뀌는가?]
첫째 행의 모든 글자가 새 글자 이하이므로 새 글자는 첫째 행의 끝에 붙습니다. $\lambda_1$이 $1$ 커지고 나머지 항은 그대로입니다. 가장 긴 단조증가 부분열도 새 글자를 뒤에 붙여 하나 길어집니다.
:::
