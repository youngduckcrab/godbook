---
title: 행 하나에 넣기
title_en: Row insertion into a single row
aliases: [행 넣기, 한 행에 넣기, 밀려난 글자, row insertion, bumping, reverse bumping]
kind: lemma
field: combinatorics
msc: ["05E10", "05A05"]
level: undergrad
summary: 작아지지 않게 놓인 글자의 행에 새 글자를 넣을 때, 새 글자보다 큰 첫 글자를 밀어내고 그 자리에 놓으며 그런 글자가 없으면 끝에 붙인다. 결과가 다시 행이라는 것, 밀려난 글자에서 거꾸로 되돌릴 수 있다는 것, 이어서 넣은 두 글자의 자리가 어떻게 견주어지는지를 증명한다.
requires: [natural-numbers-are-infinite, finite-product-in-a-group, finite-set, number-of-elements-is-unique, injective-surjective-bijective, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "9. Schensted’s insertion algorithm, 함수 ι 의 정의와 Example 9.1 (p.13), 함수 ∂ 의 정의 (p.13); 12. The plactic Pieri rules, Lemma 12.1 과 그 증명 (p.16)"
    checked: original
    note: "행 넣기의 정의는 출처의 ι 와 같다. 출처는 행의 글자와 밀려난 글자를 짝으로 적고, 넣는 자리는 따로 이름 붙이지 않는다. 되돌리기의 조건은 출처와 다르다. 출처의 ∂ 는 되돌려 넣을 글자 a 이하인 마지막 글자를 고르는데, 그러면 a 와 같은 글자가 행에 있을 때 처음 행으로 돌아가지 않는다. 이 항목은 y 보다 작은 마지막 글자를 고른다. 그 차이를 보이는 것이 반례 '같은 글자까지 고르면 되돌아가지 않는 행'이다. Lemma 12.1 은 두 글자를 이어서 넣을 때 새 칸의 자리를 견주는 것이고, 그 증명은 첫째 행에서 밀려나는 두 글자를 비교하고 귀납한다. (6)은 행 하나에서 넣는 자리를 비교한 것이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.5. Cauchy product, Hall inner product, self-duality, RS-insertion 의 정의 (p.57), row bumping lemma 와 각주 118 (p.58), 각주 121 (p.60)"
    checked: original
    note: "출처는 타블로 전체에 넣는 일을 한 번에 정하며, 첫째 행에서 하는 일은 이 항목의 행 넣기와 같다('bumping out the leftmost letter in the first row strictly larger than j'). (4)의 되돌리기는 각주 121 의 한 단계('bumping out the rightmost entry which is smaller than k')이다. (6)은 row bumping lemma 를 행 하나에서 본 것이고, 각주 118 이 증명의 뼈대로 적은 것 가운데 자리에 관한 부분이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{N}$은 양의 정수의 집합이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]), 유한한 열과 그 항, 길이, 빈 열은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 이 항목에서 $\mathbb{N}$의 원소를 **글자**라 한다.

**행.** 글자의 유한한 열 $r = (r_1, \dots, r_m)$($m \ge 0$)이 **행**(row)인 것은 정확히 $1 \le j < m$인 모든 $j$에서 $r_j \le r_{j+1}$일 때이다. $r_j$를 $j$번째 **자리**에 있는 글자라 한다. 빈 열도 행이다($m = 0$).

**행 넣기.** $r = (r_1, \dots, r_m)$이 행이고 $x$가 글자라 하자. $r$에 $x$를 **넣는다**(row insertion)는 것은 다음과 같이 열 $r \leftarrow x$와 **넣는 자리** $p$를 정하는 것이다.

- (붙는 경우) 모든 $j$에서 $r_j \le x$이면 $r \leftarrow x = (r_1, \dots, r_m, x)$이고 $p = m + 1$이다. 이때 밀려난 글자는 없다.
- (밀어내는 경우) $r_j > x$인 $j$가 있으면 그런 $j$ 가운데 가장 작은 것을 $p$라 하고, $r$의 $p$번째 글자를 $x$로 바꾼 열을 $r \leftarrow x$라 한다. $y = r_p$를 **밀려난 글자**(bumped letter)라 하고, $x$가 $y$를 밀어낸다고 한다.

다음이 성립한다. $r$는 길이가 $m$인 행, $x$는 글자, $p$는 넣는 자리이다.

1. (넣는 자리) $p$는 $r_j \le x$인 $j$의 개수에 $1$을 더한 수이다. $j < p$이면 $r_j \le x$이고, $p \le j \le m$이면 $r_j > x$이다.
2. (결과)
   - (i) $r \leftarrow x$는 행이고 그 $p$번째 글자는 $x$이다. 길이는 붙는 경우에 $m + 1$, 밀어내는 경우에 $m$이다.
   - (ii) $1 \le j \le m$이면 $r \leftarrow x$의 $j$번째 글자는 $r_j$ 이하이고, $j \ne p$이면 $r_j$와 같다.
   - (iii) 밀어내는 경우에 밀려난 글자 $y$는 $x < y$를 만족한다.
3. (글자의 개수) 글자 $k$가 $r$에 나오는 횟수에 $x = k$이면 $1$을 더한 수는, $k$가 $r \leftarrow x$에 나오는 횟수에 밀려난 글자가 있고 그것이 $k$이면 $1$을 더한 수와 같다.
4. (되돌리기) $q = (q_1, \dots, q_m)$이 행이고 $y$가 글자이며 $q_j < y$인 $j$가 있다고 하자. 그런 $j$ 가운데 가장 큰 것을 $p$라 하고 $x = q_p$라 하면, $q$의 $p$번째 글자를 $y$로 바꾼 열 $r$는 행이고 $x < y$이다. $j \le p$이면 $q_j < y$이고, $p < j \le m$이면 $q_j \ge y$이다. $(q, y)$에서 이렇게 $(r, x)$를 얻는 것을 **되돌리기**(reverse bumping)라 하고, $p$를 되돌리는 자리라 한다.
5. (서로 역) 길이가 $m$인 행 $r$와 글자 $x$의 순서쌍 가운데 밀어내는 경우인 것 전체의 집합을 $\mathcal{A}_m$, 길이가 $m$인 행 $q$와 글자 $y$의 순서쌍 가운데 $q_j < y$인 $j$가 있는 것 전체의 집합을 $\mathcal{B}_m$이라 하자. $(r, x)$에 $(r \leftarrow x, y)$($y$는 밀려난 글자)를 대응시키는 함수 $\mathcal{A}_m \to \mathcal{B}_m$은 [[injective-surjective-bijective|전단사]]이고 그 역은 되돌리기이다. 이때 넣는 자리와 되돌리는 자리는 같다.
6. (이어서 넣기) $r \leftarrow x$에 글자 $x_1$을 넣는 자리를 $p_1$이라 하자. $x \le x_1$이면 $p < p_1$이고, $x > x_1$이면 $p_1 \le p$이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
$\mathbb{N}$ is the set of positive integers, and finite sequences, their terms, their length and the empty sequence are as in the item on finite products in a group. Finite sets and numbers of elements are as in the items on finite sets and on the uniqueness of the number of elements. In this item the elements of $\mathbb{N}$ are called **letters**.

**Rows.** A finite sequence of letters $r = (r_1, \dots, r_m)$ ($m \ge 0$) is a **row** if and only if $r_j \le r_{j+1}$ for all $j$ with $1 \le j < m$. We call $r_j$ the letter in **position** $j$. The empty sequence is a row ($m = 0$).

**Row insertion.** Let $r = (r_1, \dots, r_m)$ be a row and $x$ a letter. **Row insertion** of $x$ into $r$ determines a sequence $r \leftarrow x$ and a **position of insertion** $p$ as follows.

- (Appending) If $r_j \le x$ for all $j$, then $r \leftarrow x = (r_1, \dots, r_m, x)$ and $p = m + 1$. No letter is bumped.
- (Bumping) If $r_j > x$ for some $j$, let $p$ be the smallest such $j$, and let $r \leftarrow x$ be the sequence obtained from $r$ by replacing the letter in position $p$ by $x$. We call $y = r_p$ the **bumped letter** and say that $x$ bumps $y$.

The following hold. Here $r$ is a row of length $m$, $x$ is a letter and $p$ is the position of insertion.

1. (Position) $p$ is one more than the number of $j$ with $r_j \le x$. If $j < p$ then $r_j \le x$, and if $p \le j \le m$ then $r_j > x$.
2. (Result)
   - (i) $r \leftarrow x$ is a row whose letter in position $p$ is $x$. Its length is $m + 1$ when appending and $m$ when bumping.
   - (ii) If $1 \le j \le m$, then the letter of $r \leftarrow x$ in position $j$ is at most $r_j$, and it equals $r_j$ if $j \ne p$.
   - (iii) When bumping, the bumped letter $y$ satisfies $x < y$.
3. (Counting letters) The number of times a letter $k$ occurs in $r$, plus $1$ if $x = k$, equals the number of times $k$ occurs in $r \leftarrow x$, plus $1$ if there is a bumped letter and it is $k$.
4. (Reversal) Let $q = (q_1, \dots, q_m)$ be a row and $y$ a letter such that $q_j < y$ for some $j$. Let $p$ be the largest such $j$ and $x = q_p$. Then the sequence $r$ obtained from $q$ by replacing the letter in position $p$ by $y$ is a row, and $x < y$. If $j \le p$ then $q_j < y$, and if $p < j \le m$ then $q_j \ge y$. Passing from $(q, y)$ to $(r, x)$ is called **reverse bumping**, and $p$ is the position of the reversal.
5. (Mutually inverse) Let $\mathcal{A}_m$ be the set of pairs of a row $r$ of length $m$ and a letter $x$ for which the bumping case occurs, and let $\mathcal{B}_m$ be the set of pairs of a row $q$ of length $m$ and a letter $y$ with $q_j < y$ for some $j$. The function $\mathcal{A}_m \to \mathcal{B}_m$ sending $(r, x)$ to $(r \leftarrow x, y)$, where $y$ is the bumped letter, is a bijection, and its inverse is reverse bumping. The position of insertion equals the position of the reversal.
6. (Successive insertions) Let $p_1$ be the position of insertion of a letter $x_1$ into $r \leftarrow x$. If $x \le x_1$ then $p < p_1$, and if $x > x_1$ then $p_1 \le p$.

In the proof we use (Z1) of the item on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle for inequalities between integers.
:::

## 직관

책꽂이 한 칸에 책이 키 순서로 꽂혀 있고, 새 책을 한 권 꽂으려 합니다. 새 책보다 큰 책이 없으면 오른쪽 끝에 세우면 됩니다. 큰 책이 있으면 그 가운데 가장 왼쪽 책을 뽑아내고 그 자리에 새 책을 세웁니다. 그래도 키 순서는 무너지지 않습니다. 뽑은 책의 왼쪽은 모두 새 책 이하이고, 오른쪽은 모두 뽑은 책 이상이기 때문입니다.

뽑힌 책을 손에 들고 있으면 되돌릴 수 있습니다. 새 책은 뽑힌 책보다 작고, 새 책의 오른쪽에 있는 책은 모두 뽑힌 책 이상입니다. 그래서 새 책은 뽑힌 책보다 작은 책 가운데 가장 오른쪽 것입니다. 넣을 때는 "더 큰 것 가운데 첫째", 되돌릴 때는 "더 작은 것 가운데 마지막"을 고릅니다. 키가 같은 책은 어느 쪽에서도 밀려나지 않습니다.

## 증명

:::idea
행에서 $x$ 이하인 글자는 모두 왼쪽에 모여 있으므로 넣는 자리는 그 개수로 정해진다. 바뀐 자리의 양옆만 견주면 결과가 행이라는 것이 나오고, 되돌리기에서도 같은 견줌을 한다. 이어서 넣는 두 글자의 자리도 $x_1$ 이하인 글자의 개수로 비교한다.
:::

:::hint
$r_j \le x$이고 $i \le j$이면 $r_i$는 어떤가? 그런 자리들의 집합은 어떤 꼴인가?
:::

:::hint
$x$를 넣은 뒤의 행에서 밀려난 글자 $y$보다 작은 글자는 어느 자리에 있는가?
:::

:::proof
행에서는 $i \le j$이면 $r_i \le r_j$이다(이웃한 자리의 부등식을 이어 쓴다).

**(1)의 증명.** $J = \{j : 1 \le j \le m,\ r_j \le x\}$라 하자. $j \in J$이고 $1 \le i \le j$이면 $r_i \le r_j \le x$이므로 $i \in J$이다. 따라서 $J = \{1, \dots, k\}$이고 $k = |J|$이다($J$가 공집합이면 $k = 0$이고, 아니면 $k$는 $J$의 가장 큰 원소이다). 붙는 경우는 $k = m$인 경우이고 $p = m + 1 = k + 1$이다. 밀어내는 경우에 $r_j > x$인 가장 작은 $j$는 $k + 1$이다. 어느 경우에나 $p = k + 1$이고, $j < p$인 것은 정확히 $j \in J$일 때이다.

**(2)의 증명.** (ii)와 (iii)은 정의에서 나온다. 바뀌는 자리는 $p$뿐이고, $p \le m$이면 (1)에 의해 $x < r_p = y$이다. (i) 길이와 $p$번째 글자는 정의 그대로이다. $q = r \leftarrow x$라 하자. 이웃한 두 자리가 모두 $p$가 아니면 그 부등식은 $r$의 것이다. $p \ge 2$이면 (1)에 의해 $q_{p-1} = r_{p-1} \le x = q_p$이다. $p < m$이면 $q_p = x < r_p \le r_{p+1} = q_{p+1}$이다. 따라서 $q$는 행이다.

**(3)의 증명.** 붙는 경우에는 $r$의 글자에 $x$ 하나가 더해진다. 밀어내는 경우에는 $p$번째 자리의 $y$ 하나가 $x$ 하나로 바뀐다. 어느 경우에나 등식이 성립한다.

**(4)의 증명.** $q_j < y$인 $j$ 전체의 집합은 공집합이 아니고 위로 유계이므로 가장 큰 원소 $p$가 있다. $j \le p$이면 $q_j \le q_p < y$이고, $p < j \le m$이면 $p$를 고른 방법에서 $q_j \ge y$이다. 특히 $x = q_p < y$이다. $r$에서 이웃한 두 자리 가운데 $p$가 들어 있는 것만 보면 된다. $p \ge 2$이면 $r_{p-1} = q_{p-1} < y = r_p$이고, $p < m$이면 $r_p = y \le q_{p+1} = r_{p+1}$이다. 따라서 $r$는 행이다.

**(5)의 증명.** $(r, x) \in \mathcal{A}_m$이고 $q = r \leftarrow x$, $y = r_p$라 하자. $q_p = x < y$이므로 $(q, y) \in \mathcal{B}_m$이다. $p < j \le m$이면 $q_j = r_j \ge r_p = y$이므로 $q_j < y$인 가장 큰 $j$는 $p$이다. $q$의 $p$번째 글자를 $y$로 바꾸면 $r$이고 $q_p = x$이므로, 되돌리기는 $(q, y)$를 $(r, x)$로 보낸다.

거꾸로 $(q, y) \in \mathcal{B}_m$이고 되돌리기로 얻은 것이 $(r, x)$, 되돌리는 자리가 $p$라 하자. $r_p = y > x$이므로 밀어내는 경우이고 $(r, x) \in \mathcal{A}_m$이다. $j < p$이면 $r_j = q_j \le q_p = x$이므로 $r_j > x$인 가장 작은 $j$는 $p$이다. $r$의 $p$번째 글자를 $x = q_p$로 바꾸면 $q$이고 밀려난 글자는 $r_p = y$이다. 두 함수를 어느 차례로 이어도 처음의 순서쌍으로 돌아오므로 둘은 서로 역인 전단사이고, 두 자리는 같다.

**(6)의 증명.** $q = r \leftarrow x$라 하면 $q$는 (2)에 의해 행이고 $q_p = x$이다. (1)을 $q$와 $x_1$에 쓴다. $x \le x_1$이면 $j \le p$인 모든 $j$에서 $q_j \le q_p = x \le x_1$이다. $x_1$ 이하인 글자가 $p$개 이상 있으므로 $p_1 \ge p + 1$이다. $x > x_1$이면 $q_p = x > x_1$이다. (1)에 의해 $j < p_1$인 자리의 글자는 $x_1$ 이하이므로 $p < p_1$일 수 없다. 곧 $p_1 \le p$이다.
:::

## 예시와 반례

:::example[$1, 2, 2, 4, 6$에 $2$를 넣고 이어서 $6$을 넣기]
$2$보다 큰 첫 글자는 넷째 자리의 $4$입니다. $2$를 넣으면 행은 $1, 2, 2, 2, 6$이 되고 $4$가 밀려납니다. $2$ 이하인 글자가 셋이므로 자리는 $3 + 1 = 4$이고, 같은 글자 $2$는 밀려나지 않습니다. 이어서 $6$을 넣으면 $6$보다 큰 글자가 없으므로 여섯째 자리에 붙습니다. $2 \le 6$이고 자리는 $4 < 6$이어서 (6)과 맞습니다.

되돌려 봅시다. $1, 2, 2, 2, 6$과 $4$에서 $4$보다 작은 마지막 글자는 넷째 자리의 $2$입니다. 그 자리에 $4$를 놓으면 $1, 2, 2, 4, 6$이고 $2$가 나옵니다.
:::

:::example[빈 행과 한 글자짜리 행]
빈 행에는 어떤 글자를 넣어도 첫째 자리에 붙습니다. 행 $3$에 $3$을 넣으면 $3, 3$이 되고, $2$를 넣으면 $2$가 되면서 $3$이 밀려납니다. 빈 행과 글자 $y$에는 되돌리기가 없습니다. $y$보다 작은 글자가 하나도 없기 때문입니다.
:::

:::counterexample[같은 글자까지 고르면 되돌아가지 않는 행]
행 $1, 3, 3$에 $2$를 넣으면 $1, 2, 3$이 되고 $3$이 밀려납니다. 되돌릴 때 "$3$보다 작은 마지막 글자" 대신 "$3$ 이하인 마지막 글자"를 고르면 셋째 자리의 $3$을 고르게 되어 행 $1, 2, 3$과 글자 $3$이 나옵니다. 처음의 $1, 3, 3$과 $2$가 아닙니다. (4)의 조건에서 부등호가 $<$여야 하는 까닭입니다.
:::

## 확인 질문

:::check[행 $1, 1, 3, 5, 5$에 $3$을 넣으면 어느 자리에 놓이고 무엇이 밀려나는가?]
$3$ 이하인 글자가 $1, 1, 3$ 셋이므로 넷째 자리에 놓이고, 그 자리의 $5$가 밀려납니다. 결과는 $1, 1, 3, 3, 5$입니다. 다섯째 자리의 $5$는 그대로입니다.
:::

:::check[$x > x_1$이면 $x$를 넣은 행에 $x_1$을 넣을 때 끝에 붙을 수 있는가?]
없습니다. $x$를 넣은 행에는 $x$가 있고 $x > x_1$이므로 언제나 글자 하나가 밀려납니다. 넣는 자리는 (6)에 의해 $x$의 자리와 같거나 그보다 왼쪽입니다. 예를 들어 빈 행에 $2$를 넣고 $1$을 넣으면 둘 다 첫째 자리이고 $2$가 밀려납니다.
:::
