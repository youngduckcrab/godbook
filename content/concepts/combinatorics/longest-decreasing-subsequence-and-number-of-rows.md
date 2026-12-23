---
title: 가장 긴 감소 부분열과 행의 개수
title_en: Longest decreasing subsequences and the number of rows
aliases: [가장 긴 감소 부분열, 가장 긴 순감소 부분열, 거꾸로 적은 단어, longest decreasing subsequence, reversed word]
kind: theorem
field: combinatorics
msc: ["05A05", "05E10"]
level: undergrad
summary: 로빈슨–셴스테드 대응으로 단어에서 얻은 타블로의 행의 개수는 그 단어의 가장 긴 순감소 부분열의 길이이다. 첫째 행에서 밀려난 글자를 차례로 적은 단어가 나머지 행을 정한다는 것과, 밀려난 글자의 단어로 옮기면 가장 긴 순감소 부분열이 꼭 하나 짧아진다는 것으로 증명한다.
requires: [integer-partition, one-row-insertion, row-insertion-into-tableau, robinson-schensted-correspondence, longest-increasing-subsequence-and-first-row, erdos-szekeres-monotone-subsequence, mathematical-induction, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "17. Greene’s Theorem, Definition 17.2, Example 17.3, Theorem 17.4 와 그 증명 (pp.26–27)"
    checked: original
    note: "Theorem 17.4 의 뒷부분은 서로 겹치지 않는 k 개의 순감소 부분열로 덮을 수 있는 항의 최대 개수를 켤레 분할의 처음 k 개의 항의 합으로 준다. k = 1 인 경우가 (3)이다. 출처는 커누스 관계로 증명한다. 이 항목은 첫째 행에서 밀려난 글자의 단어로 옮기는 귀납법으로 증명한다."
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "3.2. Shadow sets (pp.6–8), Lemma 3.5 (p.8)"
    checked: original
    note: "출처는 치환을 점으로 그리고, 첫째 행을 정하는 선들의 모퉁이에 있는 점을 모아 같은 일을 되풀이하면 둘째 행이 나온다고 적는다. 모퉁이의 점은 글자가 밀려난 때와 밀려난 글자의 순서쌍이고, 이 항목의 (1)은 그 되풀이를 아무 단어에서 밀려난 글자의 단어로 적은 것이다. Lemma 3.5 는 그렇게 모은 점의 개수가 n 에서 가장 긴 순증가 부분열의 길이를 뺀 수라는 것으로, (1)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
단어 $w = (w_1, \dots, w_n)$($n \ge 0$, 글자는 자연수), 두 타블로 $P(w)$와 $Q(w)$, 단어의 모양 $\lambda$는 [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 것이다. 밀려난 글자는 [[one-row-insertion|행 하나에 넣기]], 첫째 행을 뗀 타블로 $\overline{W}$는 [[row-insertion-into-tableau|타블로에 넣기]]의 (6)의 것이고, 길이 $\ell(\lambda)$와 항 $\lambda_i$는 [[integer-partition|수의 분할과 합성열]]의 것이다. 단조증가, 순증가, 단조감소, 순감소 부분열은 [[erdos-szekeres-monotone-subsequence|에르되시–세케레시의 단조 부분열 정리]]의 것이고, 부분열의 길이는 $1$ 이상이다.

**밀려난 글자의 단어.** $w$의 글자를 차례로 넣을 때, $k$번째 글자를 넣으면서 $1$행에서 밀려난 글자가 있는 $k$ 전체를 $t_1 < t_2 < \cdots < t_q$라 하고, $t_s$번째 글자를 넣을 때 $1$행에서 밀려난 글자를 $y_s$라 하자. 단어 $w' = (y_1, \dots, y_q)$를 $w$의 $1$행에서 **밀려난 글자의 단어**라 한다($q = 0$이면 빈 단어이다).

$n \ge 1$이면 $w$의 순감소 부분열의 길이 가운데 가장 큰 것을 $d(w)$라 하고, 빈 단어에서는 $d(w) = 0$으로 둔다. $w'$과 $d$는 이 항목에서 정한 표기이다.

다음이 성립한다. $w$는 길이가 $n$인 단어이고 $\lambda$는 그 모양이다. 같은 글자가 여러 번 나와도 된다.

1. (나머지 행)
   - (i) $w'$의 길이는 $q = n - \lambda_1$이다. 따라서 $n \ge 1$이면 $w'$은 $w$보다 짧다.
   - (ii) $\overline{P(w)} = P(w')$이다.
   - (iii) $w'$의 모양의 칸 $(i, j)$마다 $Q(w)(i + 1, j) = t_s$이다. 여기서 $s = Q(w')(i, j)$이다.
2. (하나 짧아진다) $n \ge 1$이면 $d(w) = d(w') + 1$이다.
3. (행의 개수) $\ell(\lambda) = d(w)$이다.
4. (거꾸로 적은 단어) $n \ge 1$이고, $w$를 거꾸로 적은 단어 $\widetilde{w} = (w_n, \dots, w_1)$의 모양을 $\mu$라 하자.
   - (i) $\mu_1$은 $w$의 단조감소 부분열의 최대 길이이고, $\ell(\mu)$는 $w$의 순증가 부분열의 최대 길이이다. 따라서 $\ell(\lambda) \le \mu_1$이고 $\ell(\mu) \le \lambda_1$이다.
   - (ii) $w$의 글자가 서로 다르면 $\mu_1 = \ell(\lambda)$이고 $\ell(\mu) = \lambda_1$이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
Words $w = (w_1, \dots, w_n)$ ($n \ge 0$, with natural numbers as letters), the two tableaux $P(w)$ and $Q(w)$, and the shape $\lambda$ of a word are as in the item on the Robinson–Schensted correspondence. Bumped letters are as in the item on row insertion into a single row, the tableau $\overline{W}$ with the first row removed is as in (6) of the item on row insertion into a tableau, and the length $\ell(\lambda)$ and the parts $\lambda_i$ are as in the item on partitions and weak compositions. Weakly increasing, strictly increasing, weakly decreasing and strictly decreasing subsequences are as in the item on the Erdős–Szekeres theorem, and subsequences have length at least $1$.

**The word of bumped letters.** When the letters of $w$ are inserted in order, let $t_1 < t_2 < \cdots < t_q$ be all the $k$ for which inserting the $k$-th letter bumps a letter from the first row, and let $y_s$ be the letter bumped from the first row when the $t_s$-th letter is inserted. The word $w' = (y_1, \dots, y_q)$ is called the **word of letters bumped** from the first row of $w$ (it is empty if $q = 0$).

For $n \ge 1$ let $d(w)$ be the greatest length of a strictly decreasing subsequence of $w$, and put $d(w) = 0$ for the empty word. The notations $w'$ and $d$ are introduced in this item.

The following hold, where $w$ is a word of length $n$ and $\lambda$ is its shape. Letters may be repeated.

1. (The remaining rows)
   - (i) The length of $w'$ is $q = n - \lambda_1$. Hence $w'$ is shorter than $w$ if $n \ge 1$.
   - (ii) $\overline{P(w)} = P(w')$.
   - (iii) For every cell $(i, j)$ of the shape of $w'$ we have $Q(w)(i + 1, j) = t_s$, where $s = Q(w')(i, j)$.
2. (Shorter by one) If $n \ge 1$, then $d(w) = d(w') + 1$.
3. (Number of rows) $\ell(\lambda) = d(w)$.
4. (The reversed word) Let $n \ge 1$, and let $\mu$ be the shape of the reversed word $\widetilde{w} = (w_n, \dots, w_1)$.
   - (i) $\mu_1$ is the greatest length of a weakly decreasing subsequence of $w$, and $\ell(\mu)$ is the greatest length of a strictly increasing subsequence of $w$. Hence $\ell(\lambda) \le \mu_1$ and $\ell(\mu) \le \lambda_1$.
   - (ii) If the letters of $w$ are distinct, then $\mu_1 = \ell(\lambda)$ and $\ell(\mu) = \lambda_1$.

In the proof we use (Z1) of the item on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle for inequalities between integers.
:::

## 직관

글자를 넣는 일을 층이 있는 건물에 비유해 봅시다. 단어의 글자는 모두 맨 위층으로 들어오고, 밀려난 글자는 계단을 내려갑니다. 아래층에서 보면 위층의 사정은 알 수 없고, 계단으로 글자가 하나씩 내려올 뿐입니다. 아래층부터의 타블로는 내려온 글자의 단어로 만든 타블로와 같습니다. 그러니 한 층을 지날 때 무엇이 바뀌는지만 알면 층수를 셀 수 있습니다.

바뀌는 것은 가장 긴 순감소 부분열의 길이이고, 한 층을 지날 때마다 꼭 하나씩 줄어듭니다. 글자가 밀려난다는 것은 자기보다 작은 글자가 나중에 왔다는 뜻입니다. 그래서 내려온 글자 가운데 순감소하는 것들이 있으면, 마지막에 밀어낸 글자를 하나 더 붙여 원래 단어에서 더 긴 것을 찾을 수 있습니다. 거꾸로 단어에 순감소 부분열이 있으면 이웃한 두 글자 사이마다 적어도 한 글자가 밀려나 내려갑니다.

단조증가 부분열은 첫째 행이, 순감소 부분열은 행의 개수가 잽니다. 한쪽은 같은 글자를 허락하고 다른 쪽은 허락하지 않습니다. 준표준 타블로에서 같은 글자가 한 행에는 나란히 놓여도 한 열에는 함께 놓이지 않는 것과 맞습니다.

## 증명

:::idea
(1)은 타블로에 넣기의 (6)을 글자마다 쓴 것이다. (2)는 두 방향으로 보인다. $w'$의 순감소 부분열에서는 밀려난 때를 따라가며 $w$의 순감소 부분열을 만들고, $w$의 순감소 부분열에서는 이웃한 두 글자가 들어온 때 사이에 그 두 값 사이의 글자가 밀려난다는 것을 찾는다. (3)은 (1)과 (2)를 단어의 길이에 대한 귀납법으로 합친 것이다.
:::

:::hint
$1$행에서 $x$가 $y$를 밀어내는 순간, $1$행에 있던 $y$보다 작은 글자는 모두 $x$ 이하이다. 왜 그런가?
:::

:::hint
$w$에서 $v > v'$이 차례로 나온다고 하자. $v$가 놓인 자리의 글자를 시간에 따라 지켜보라. 그 글자는 커지지 않는다. $v'$이 들어올 때까지 그 자리의 글자가 $v'$ 이하로 바뀌었거나, 아직 $v'$보다 크다.
:::

:::proof
$0 \le k \le n$일 때 $w$의 처음 $k$개의 항으로 된 단어의 첫째 타블로를 $P_k$라 하고, $w_k$를 넣은 뒤의 $1$행을 "때 $k$의 $1$행"이라 한다.

**(1)의 증명.** $k$번째 글자를 넣을 때 $1$행에서 밀려난 글자가 없으면 $1$행의 길이가 $1$ 늘고, 있으면 그대로이다(행 하나에 넣기의 (2)의 (i)). $1$행의 마지막 길이가 $\lambda_1$이므로 밀려난 글자가 없는 $k$는 $\lambda_1$개이고 $q = n - \lambda_1$이다. $n \ge 1$이면 $\lambda_1 \ge 1$이다. 이것이 (i)이다.

$\overline{P_0} = \emptyset$이다. 타블로에 넣기의 (6)에 의해, $k = t_s$이면 $\overline{P_k} = \overline{P_{k-1}} \leftarrow y_s$이고, $k$가 $t_1, \dots, t_q$ 가운데 하나가 아니면 $\overline{P_k} = \overline{P_{k-1}}$이다. 따라서 $\overline{P_n}$은 빈 타블로에 $y_1, \dots, y_q$를 차례로 넣은 것, 곧 $P(w')$이다. 또 같은 (6)에 의해 $y_s$를 넣을 때의 새 칸이 $(i, j)$이면 때 $t_s$의 새 칸은 $(i + 1, j)$이다. $Q(w')(i, j) = s$이고 $Q(w)(i + 1, j) = t_s$이므로 (iii)이 성립한다.

**(2)의 증명: $d(w) \ge d(w') + 1$.** $d(w') = 0$이면 $n \ge 1$이므로 분명하다. $d = d(w') \ge 1$이라 하고 $w'$의 순감소 부분열 $z_1 > z_2 > \cdots > z_d$를 잡는다. $z_i$가 밀려난 때를 $g_i$, 그때 밀려난 바로 그 글자가 단어에서 들어온 때를 $s_i$라 하자. 그러면 $w_{s_i} = z_i$이고 $s_i < g_i$이며 $g_1 < g_2 < \cdots < g_d$이다. $x_i = w_{g_i}$라 하면 $x_i$가 $z_i$를 밀어냈으므로 $x_i < z_i$이다.

$w$의 자리 $e_1 < e_2 < \cdots < e_d$를
$$
z_i \le w_{e_i}, \qquad e_i < g_i
$$
이고 $w_{e_1} > w_{e_2} > \cdots > w_{e_d}$가 되게 차례로 정한다. $e_1 = s_1$로 둔다. $i < d$이고 $e_i$까지 정했다고 하자.

- $s_{i+1} > e_i$이면 $e_{i+1} = s_{i+1}$로 둔다. $w_{e_{i+1}} = z_{i+1} < z_i \le w_{e_i}$이고 $e_{i+1} < g_{i+1}$이다.
- $s_{i+1} \le e_i$이면 $e_{i+1} = g_i$로 둔다. $s_{i+1} \le e_i < g_i < g_{i+1}$이므로 글자 $z_{i+1}$은 때 $g_i$ 직전에 $1$행에 있다. $x_i$는 $z_i$가 있는 자리에 들어가고, 그 자리부터 오른쪽의 글자는 모두 $z_i$ 이상이다. $z_{i+1} < z_i$이므로 $z_{i+1}$은 그 자리의 왼쪽에 있고, 행 하나에 넣기의 (1)에 의해 $z_{i+1} \le x_i$이다. 따라서 $z_{i+1} \le w_{e_{i+1}} = x_i < z_i \le w_{e_i}$이고 $e_i < e_{i+1} = g_i < g_{i+1}$이다.

두 경우 모두 조건이 이어진다. 끝으로 $e_d < g_d$이고 $w_{g_d} = x_d < z_d \le w_{e_d}$이므로, $w_{e_1}, \dots, w_{e_d}, w_{g_d}$는 길이가 $d + 1$인 $w$의 순감소 부분열이다.

**(2)의 증명: $d(w) \le d(w') + 1$.** $w$의 순감소 부분열 $v_0 > v_1 > \cdots > v_k$를 길이 $k + 1 = d(w)$로 잡고, $v_i$가 들어온 때를 $u_i$라 하자. $k = 0$이면 분명하므로 $k \ge 1$이라 한다. $1 \le i \le k$인 $i$마다, $u_{i-1} < g \le u_i$인 어느 때 $g$에 $v_i < b_i \le v_{i-1}$인 글자 $b_i$가 $1$행에서 밀려난다는 것을 보인다. 그러면 이 때들은 $i$에 따라 커지고 $b_{i+1} \le v_i < b_i$이므로, $b_1, \dots, b_k$는 $w'$의 순감소 부분열이고 $k \le d(w')$이다.

$v_{i-1}$이 때 $u_{i-1}$에 놓인 $1$행의 자리를 $j$라 하고, $u_{i-1} \le g \le n$일 때 때 $g$의 $1$행의 $j$번째 글자를 $a_g$라 하자. $a_{u_{i-1}} = v_{i-1}$이고, 행 하나에 넣기의 (2)의 (ii)에 의해 $a_g$는 $g$가 커질 때 커지지 않는다.

- $a_{u_i - 1} \le v_i$인 경우: $a_{u_{i-1}} = v_{i-1} > v_i$이므로 $a_g \le v_i$인 가장 작은 $g$가 있고 $u_{i-1} < g < u_i$이다. 때 $g$에 $j$번째 글자가 바뀌었으므로 $b_i = a_{g-1}$이 밀려났고, $v_i < a_{g-1} \le v_{i-1}$이다.
- $a_{u_i - 1} > v_i$인 경우: 때 $u_i$에 $v_i$를 넣을 때 $1$행의 $j$번째 글자가 $v_i$보다 크므로 $v_i$는 $j$번째이거나 그보다 왼쪽인 자리의 글자 $b_i$를 밀어낸다. $v_i < b_i \le a_{u_i - 1} \le v_{i-1}$이고 $g = u_i$이다.

**(3)의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 $\ell(\emptyset) = 0 = d(w)$이다. $n \ge 1$이고 $n$보다 짧은 단어에서 성립한다고 하자. $\ell(\lambda) \ge 1$이고, (1)의 (ii)에 의해 $w'$의 모양은 $\lambda$에서 첫째 항을 뺀 것이므로 그 길이는 $\ell(\lambda) - 1$이다. (1)의 (i)에 의해 $w'$은 $w$보다 짧으므로 귀납 가정에 의해 $\ell(\lambda) - 1 = d(w')$이고, (2)에 의해 $\ell(\lambda) = d(w)$이다.

**(4)의 증명.** (i) 자리의 차례를 거꾸로 읽으면 $\widetilde{w}$의 단조증가 부분열은 $w$의 단조감소 부분열과, $\widetilde{w}$의 순감소 부분열은 $w$의 순증가 부분열과 길이를 지키며 일대일로 맞는다. 따라서 [[longest-increasing-subsequence-and-first-row|가장 긴 증가 부분열과 첫째 행]]의 (3)과 이 항목의 (3)을 $\widetilde{w}$에 쓰면 앞의 두 말이 나온다. 순감소 부분열은 단조감소 부분열이고 순증가 부분열은 단조증가 부분열이므로 두 부등식이 성립한다. (ii) 글자가 서로 다르면 단조감소 부분열은 순감소 부분열이고 단조증가 부분열은 순증가 부분열이므로 두 부등식이 등식이 된다.
:::

## 예시와 반례

:::example[단어 $(3, 1, 4, 2, 2, 1)$]
$1$행에서 둘째, 넷째, 여섯째 글자를 넣을 때 차례로 $3$, $4$, $2$가 밀려납니다. 곧 $w' = (3, 4, 2)$이고 두 단어의 타블로는 다음과 같습니다.
$$
P(w) = \begin{array}{ccc} 1 & 1 & 2 \\ 2 & 4 \\ 3 \end{array}
$$
$$
P(w') = \begin{array}{cc} 2 & 4 \\ 3 \end{array}
$$
$P(w)$에서 첫째 행을 떼면 $P(w')$입니다. $w'$의 순감소 부분열 $4, 2$는 $w$의 $4, 2, 1$로 길어지고, $d(w) = 3$은 행의 개수와 같습니다. $Q(w')$에서 $1, 2$가 첫째 행, $3$이 둘째 행에 있으므로, $Q(w)$의 둘째 행은 $2, 4$이고 셋째 행은 $6$입니다.
:::

:::example[계속 작아지는 단어와 작아지지 않는 단어]
$(3, 2, 1)$에서는 $w' = (3, 2)$, 그다음은 $(3)$, 그다음은 빈 단어입니다. 길이가 한 층마다 하나씩 줄어 행은 셋입니다. $(1, 2, 2)$에서는 아무 글자도 밀려나지 않으므로 $w'$은 빈 단어이고 행은 하나입니다. 항이 하나인 단어도 그렇습니다.
:::

:::counterexample[거꾸로 적어도 그대로인 단어 $(1, 1)$]
$w = (1, 1)$이면 $\widetilde{w} = w$이고 두 모양은 모두 $(2)$입니다. $\mu_1 = 2$이지만 $\ell(\lambda) = 1$이므로 (4)의 (ii)의 등식은 성립하지 않습니다. $1, 1$은 단조감소 부분열이지만 순감소 부분열은 아닙니다. (ii)에서 글자가 서로 다르다는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[글자를 $1, 2, 3$에서만 쓰는 단어의 타블로는 행이 몇 개까지 될 수 있는가?]
셋까지입니다. 순감소 부분열에는 같은 글자가 두 번 나올 수 없으므로 그 길이는 $3$ 이하입니다. $(3, 2, 1)$이 셋인 예입니다.
:::

:::check[$S_5$의 단어 $(4, 2, 5, 1, 3)$과 이것을 거꾸로 적은 $(3, 1, 5, 2, 4)$의 모양의 첫째 항과 행의 개수는 얼마인가?]
첫째 단어에서 가장 긴 순증가 부분열은 $4, 5$처럼 길이가 $2$이고 가장 긴 순감소 부분열은 $4, 2, 1$로 길이가 $3$입니다. 따라서 첫째 항은 $2$, 행은 셋입니다. 글자가 서로 다르므로 거꾸로 적은 단어에서는 첫째 항이 $3$, 행이 둘입니다. 실제로 모양은 $(2, 2, 1)$과 $(3, 2)$입니다.
:::
