---
title: 타블로에 넣기
title_en: Row insertion into a tableau
aliases: [셴스테드 넣기, 밀어낸 자리, 새 칸, RS-insertion, Schensted insertion, bumping route]
kind: theorem
field: combinatorics
msc: ["05E10", "05A05"]
level: undergrad
summary: 준표준 타블로의 첫째 행에 글자를 넣고, 밀려난 글자를 다음 행에 넣기를 되풀이한다. 넣는 자리는 아래로 갈수록 오른쪽으로 가지 않으며, 결과는 칸이 꼭 하나 늘어난 준표준 타블로이다. 새로 생긴 칸을 알면 넣기 전의 타블로와 글자를 되찾을 수 있다는 것을 증명한다.
requires: [one-row-insertion, integer-partition, young-diagram, semistandard-young-tableau, recursion-theorem, number-of-elements-is-unique, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.5. Cauchy product, Hall inner product, self-duality, RS-insertion 의 정의와 각주 112–116 (p.57), Example 2.5.3 (pp.57–58), bumping path 의 정의와 각주 117 (p.58), 각주 121 (p.60)"
    checked: original
    note: "정의는 출처의 RS-insertion 과 같다. 출처는 새 칸을 결과와 함께 돌려주는 'corner cell' 로 적고, 결과가 준표준이라는 것은 'It is straightforward to see' 라고 하고 각주 116 에 열의 부등식이 지켜지는 까닭만 적는다. (2)는 p.58 의 'bumping paths trend weakly left' 이다. 되돌리기는 각주 121 이 절차를 적고 'It is straightforward to check' 라고 한다. 이 항목은 열의 부등식을 두 방향에서 모두 견주어 증명을 적었다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "9. Schensted’s insertion algorithm, INSERT 의 정의와 Example 9.1 (p.13), DELETE 와 Theorem 9.2 (pp.13–14); 12. The plactic Pieri rules, 첫머리의 관찰 (p.16)"
    checked: original
    note: "출처는 첫째 행에 넣은 뒤 나머지 행들로 된 타블로에 밀려난 글자를 넣는 재귀로 정한다. 그것이 (6)이다. 모양에 칸 하나가 더해진다는 것을 출처는 'Clearly' 라고 적는다. 되돌리기에서 고르는 글자는 행 하나에 넣기의 출처 메모에 적은 까닭으로 출처와 다르다. 결과만으로 되돌릴 수 없다는 것은 출처도 Example 9.1 의 타블로로 보이며, 반례 '결과가 같은 두 번의 넣기'는 다른 타블로이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 빈 분할 $\emptyset$은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$, 붙일 수 있는 칸 $c$와 $\lambda + c$, 떼어 낼 수 있는 칸 $c$와 $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. 모양이 $\lambda$인 준표준 타블로 $T : [\lambda] \to \mathbb{N}$은 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 행, 넣는 자리, 밀려난 글자, 되돌리기는 [[one-row-insertion|행 하나에 넣기]]의 것이다. 원소의 개수는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다.

모양이 $\lambda$인 준표준 타블로 $T$와 자연수 $i$에 대하여 글자를 왼쪽부터 적은 $(T(i, 1), \dots, T(i, \lambda_i))$를 $T$의 **$i$행**이라 한다. 준표준의 조건에 의해 이것은 행이고, $i > \ell(\lambda)$이면 빈 행이다. 모양이 $\emptyset$인 준표준 타블로는 빈 함수 하나이고, 이것도 $\emptyset$으로 쓴다.

**타블로에 넣기.** $T$가 모양이 $\lambda$인 준표준 타블로이고 $x$가 글자라 하자. $x_1 = x$로 두고, $T$의 $1$행에 $x_1$을, $2$행에 $x_2$를, 이렇게 차례로 넣는다. $x_{i+1}$은 $T$의 $i$행에 $x_i$를 넣을 때 밀려난 글자이다. $x_i$를 넣는 자리를 $p_i$라 한다. 밀려난 글자가 없는 행에서 멈추고 그 행의 번호를 $h$라 한다. (1)에 의해 반드시 멈춘다. 칸 $c = (h, p_h)$를 **새 칸**이라 한다. $1 \le i \le h$이면 $U(i, p_i) = x_i$이고 그 밖의 칸 $(i, j)$에서는 $U(i, j) = T(i, j)$인 $[\lambda] \cup \{c\}$ 위의 함수 $U$를 $T \leftarrow x$로 쓴다. 이것을 $T$에 $x$를 **넣은** 것이라 한다.

다음이 성립한다. $T$, $\lambda$, $x$와 $h$, $x_i$, $p_i$, $c$, $U$는 위와 같다.

1. (멈춘다) $1 \le h \le \ell(\lambda) + 1$이고 $p_h = \lambda_h + 1$이며 $x_1 < x_2 < \cdots < x_h$이다. $1 \le i < h$이면 $p_i \le \lambda_i$이고 $x_{i+1} = T(i, p_i)$이다.
2. (자리는 오른쪽으로 가지 않는다) $p_1 \ge p_2 \ge \cdots \ge p_h$이다.
3. (결과)
   - (i) $c$는 $\lambda$에 붙일 수 있는 칸이고, $T \leftarrow x$는 모양이 $\lambda + c$인 준표준 타블로이다.
   - (ii) $i \le h$이면 $T \leftarrow x$의 $i$행은 $T$의 $i$행에 $x_i$를 넣은 것이고, $i > h$이면 $T$의 $i$행이다.
   - (iii) 모든 칸 $(i, j) \in [\lambda]$에서 $U(i, j) \le T(i, j)$이다.
4. (글자의 개수) 글자 $k$가 $T \leftarrow x$에 나오는 횟수는, $k$가 $T$에 나오는 횟수에 $k = x$이면 $1$을 더한 수이다.
5. (되돌리기) $\mu$가 수의 분할이고 $c$가 $\mu$에서 떼어 낼 수 있는 칸이며 $V$가 모양이 $\mu$인 준표준 타블로라 하자. 준표준 타블로 $T$와 글자 $x$의 순서쌍 가운데 $T \leftarrow x = V$이고 새 칸이 $c$인 것이 정확히 하나 있다. 그때 $T$의 모양은 $\mu - c$이다.
6. (첫째 행을 뗀 타블로) 모양이 $\nu$인 준표준 타블로 $W$에 대하여, $\nu$의 첫째 항을 뺀 분할 $(\nu_2, \nu_3, \dots)$를 모양으로 하고 $\overline{W}(i, j) = W(i + 1, j)$인 준표준 타블로를 $\overline{W}$로 쓴다($\nu = \emptyset$이면 $\overline{W} = \emptyset$이다). $h \ge 2$이면 $\overline{T \leftarrow x} = \overline{T} \leftarrow x_2$이고, 그 새 칸은 $(h - 1, p_h)$이다. $h = 1$이면 $\overline{T \leftarrow x} = \overline{T}$이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
Partitions $\lambda$, their parts $\lambda_i$ (with $\lambda_i = 0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$ and the empty partition $\emptyset$ are as in the item on partitions and weak compositions. The Young diagram $[\lambda]$, addable cells $c$ with $\lambda + c$, and removable cells $c$ with $\lambda - c$ are as in the item on Young diagrams. Semistandard tableaux $T : [\lambda] \to \mathbb{N}$ of shape $\lambda$ are as in the item on semistandard Young tableaux. Rows, positions of insertion, bumped letters and reverse bumping are as in the item on row insertion into a single row. Numbers of elements are as in the item on the uniqueness of the number of elements.

For a semistandard tableau $T$ of shape $\lambda$ and a natural number $i$, the sequence $(T(i, 1), \dots, T(i, \lambda_i))$ is called the **$i$-th row** of $T$. It is a row by the definition of a semistandard tableau, and it is empty if $i > \ell(\lambda)$. The only semistandard tableau of shape $\emptyset$ is the empty function, which we also denote by $\emptyset$.

**Insertion into a tableau.** Let $T$ be a semistandard tableau of shape $\lambda$ and $x$ a letter. Put $x_1 = x$, and insert $x_1$ into the first row of $T$, $x_2$ into the second row, and so on, where $x_{i+1}$ is the letter bumped when $x_i$ is inserted into the $i$-th row of $T$. Let $p_i$ be the position of insertion of $x_i$. We stop at the row where no letter is bumped, and let $h$ be its number. By (1) the procedure stops. The cell $c = (h, p_h)$ is called the **new cell**. The function $U$ on $[\lambda] \cup \{c\}$ with $U(i, p_i) = x_i$ for $1 \le i \le h$ and $U(i, j) = T(i, j)$ in all other cells is written $T \leftarrow x$. It is the result of **inserting** $x$ into $T$.

The following hold, with $T$, $\lambda$, $x$ and $h$, $x_i$, $p_i$, $c$, $U$ as above.

1. (Termination) $1 \le h \le \ell(\lambda) + 1$, $p_h = \lambda_h + 1$ and $x_1 < x_2 < \cdots < x_h$. If $1 \le i < h$, then $p_i \le \lambda_i$ and $x_{i+1} = T(i, p_i)$.
2. (Positions never move right) $p_1 \ge p_2 \ge \cdots \ge p_h$.
3. (Result)
   - (i) $c$ is an addable cell of $\lambda$, and $T \leftarrow x$ is a semistandard tableau of shape $\lambda + c$.
   - (ii) If $i \le h$, the $i$-th row of $T \leftarrow x$ is the result of inserting $x_i$ into the $i$-th row of $T$; if $i > h$, it is the $i$-th row of $T$.
   - (iii) $U(i, j) \le T(i, j)$ for every cell $(i, j) \in [\lambda]$.
4. (Counting letters) The number of times a letter $k$ occurs in $T \leftarrow x$ is the number of times it occurs in $T$, plus $1$ if $k = x$.
5. (Reversal) Let $\mu$ be a partition, $c$ a removable cell of $\mu$ and $V$ a semistandard tableau of shape $\mu$. There is exactly one pair of a semistandard tableau $T$ and a letter $x$ such that $T \leftarrow x = V$ with new cell $c$. The shape of this $T$ is $\mu - c$.
6. (Removing the first row) For a semistandard tableau $W$ of shape $\nu$, let $\overline{W}$ be the semistandard tableau with $\overline{W}(i, j) = W(i + 1, j)$ whose shape is the partition $(\nu_2, \nu_3, \dots)$ obtained by deleting the first part of $\nu$ (if $\nu = \emptyset$, then $\overline{W} = \emptyset$). If $h \ge 2$, then $\overline{T \leftarrow x} = \overline{T} \leftarrow x_2$, with new cell $(h - 1, p_h)$. If $h = 1$, then $\overline{T \leftarrow x} = \overline{T}$.

In the proof we use (Z1) of the item on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle for inequalities between integers.
:::

## 직관

책꽂이가 여러 칸으로 늘었다고 합시다. 맨 위 칸에 새 책을 꽂으면 책 한 권이 밀려날 수 있고, 밀려난 책은 바로 아래 칸에 같은 방법으로 꽂습니다. 거기서도 한 권이 밀려나면 다시 그 아래로 갑니다. 책이 더 밀려나지 않으면 끝납니다. 맨 아래에는 빈 칸이 있으므로 언젠가 끝나고, 그때까지 책은 한 권 늘었습니다.

세로로도 작은 것이 위에 있다는 규칙이 지켜지는지가 문제입니다. 위 행에서 밀려난 글자 $y$는 바로 아래 글자보다 작았습니다. 그래서 아래 행에서 $y$가 놓일 자리는 $y$가 있던 열이거나 그보다 왼쪽입니다. 그 자리 위에는 $y$를 밀어낸 글자나, 그 왼쪽에 있던 글자가 있습니다. 둘 다 $y$보다 작습니다.

넣은 결과만 보아서는 무엇을 넣었는지 알 수 없습니다. 그러나 마지막에 생긴 칸이 어디인지 함께 적어 두면, 그 칸의 글자를 들고 한 행씩 올라가며 되돌릴 수 있습니다.

:::figure{name="row-insertion-into-tableau" alt="왼쪽은 모양이 (4, 3, 1)인 타블로 T, 오른쪽은 T에 2를 넣은 결과. 4와 5가 차례로 밀려나 한 행씩 내려가고, 3행 2열에 새 칸이 생긴다."}
왼쪽 $T$에서 색칠한 글자가 밀려나는 글자이고, 오른쪽에서 색칠한 칸이 $x_i$가 놓인 자리입니다. 가장 굵은 테를 두른 칸이 새 칸입니다. 처음 그림은 아래 첫째 예시의 것이고, 둘째 타블로에 $2$를 넣으면 반례 "결과가 같은 두 번의 넣기"를 볼 수 있습니다.
:::

## 증명

:::idea
행마다 보면 행 하나에 넣기의 결과를 그대로 쓸 수 있다. 새로 따질 것은 열의 부등식뿐이다. 넣을 때는 글자가 놓인 자리가 위 행의 자리보다 오른쪽이 아니라는 (2)를 쓰고, 되돌릴 때는 되돌리는 자리가 아래 행의 자리보다 왼쪽이 아니라는 것을 쓴다. 유일성은 아래 행에서 위 행으로 올라가며 되돌릴 방법이 하나씩뿐이라는 데서 나온다.
:::

:::hint
$i$행에서 밀려난 $y = T(i, p_i)$와 그 바로 아래 글자 $T(i + 1, p_i)$를 견주어라. $y$를 $i + 1$행에 넣는 자리는 어디까지 갈 수 있는가?
:::

:::hint
되돌릴 때 $i$행에 $x_{i+1}$보다 작은 글자가 있다는 것을 알아야 한다. $V$에서 $x_{i+1}$이 놓인 칸의 바로 위 칸을 보라.
:::

:::proof
행 하나에 넣기의 (1)–(5)를 이 증명에서 "행 넣기의 (1)" 꼴로 줄여 적는다.

**정의의 정당화와 (1)의 증명.** $x_i$들은 [[recursion-theorem|재귀 정리]]로 정한다. 글자가 아닌 $0$을 "없음"의 표시로 쓰고, $x_1 = x$로 두며, $x_i$가 글자이고 $T$의 $i$행에 넣을 때 밀려난 글자가 있으면 그것을 $x_{i+1}$로, 나머지 경우에는 $x_{i+1} = 0$으로 둔다. $i = \ell(\lambda) + 1$인 행은 비어 있으므로 $x_i$가 글자이면 여기서 붙는다. 따라서 밀려난 글자가 없는 첫 행 $h$가 있고 $h \le \ell(\lambda) + 1$이다. $h$행에서는 붙으므로 $p_h = \lambda_h + 1$이다. $i < h$이면 밀어내는 경우이므로 $p_i \le \lambda_i$이고 $x_{i+1} = T(i, p_i)$이며, 행 넣기의 (2)의 (iii)에 의해 $x_i < x_{i+1}$이다.

**(2)의 증명.** $i < h$이고 $p_{i+1} > p_i$라 하자. 행 넣기의 (1)을 $i + 1$행에 쓰면 $p_i < p_{i+1} \le \lambda_{i+1} + 1$이므로 $(i + 1, p_i) \in [\lambda]$이고 $T(i + 1, p_i) \le x_{i+1} = T(i, p_i)$이다. 이것은 $T$의 열의 부등식에 어긋난다. 따라서 $p_{i+1} \le p_i$이다.

**(3)의 증명.** (ii)는 $U$의 정의이고, (iii)은 (ii)와 행 넣기의 (2)의 (ii)에서 나온다. (i) $h = 1$이면 $c = (1, \lambda_1 + 1)$은 붙일 수 있는 칸이다. $h \ge 2$이면 (1)과 (2)에 의해 $\lambda_h + 1 = p_h \le p_{h-1} \le \lambda_{h-1}$이므로 $\lambda_{h-1} > \lambda_h$이고, 영 그림과 켤레 분할의 (6)에 의해 $c$는 붙일 수 있는 칸이다. $U$의 행의 부등식은 (ii)와 행 넣기의 (2)의 (i)에서 나온다.

열의 부등식을 보자. $(i, j), (i + 1, j) \in [\lambda + c]$라 하자. 먼저 $i + 1 > h$이거나 $j \ne p_{i+1}$인 경우이다. 이때 $(i + 1, j)$는 새 칸이 아니고 그 글자는 바뀌지 않았다. $(i + 1, j) \in [\lambda]$이므로 $(i, j) \in [\lambda]$이고, (iii)에 의해
$$
\begin{aligned}
U(i, j) &\le T(i, j) < T(i + 1, j) \\
&= U(i + 1, j)
\end{aligned}
$$
이다. 다음으로 $i + 1 \le h$이고 $j = p_{i+1}$인 경우이다. $U(i + 1, j) = x_{i+1}$이고 (2)에 의해 $j \le p_i$이다. $j = p_i$이면 $U(i, j) = x_i < x_{i+1}$이다. $j < p_i$이면 행 넣기의 (1)에 의해 $U(i, j) = T(i, j) \le x_i < x_{i+1}$이다. 따라서 $U$는 준표준이다.

**(4)의 증명.** 글자 $k$가 $T$의 $i$행에 나오는 횟수를 $a_i$, $U$의 $i$행에 나오는 횟수를 $b_i$라 하자. $1 \le i \le h$이면 $x_i = k$일 때 $e_i = 1$, 아닐 때 $e_i = 0$으로 두고 $e_{h+1} = 0$으로 둔다. (3)의 (ii)와 행 넣기의 (3)에 의해 $1 \le i \le h$이면 $a_i + e_i = b_i + e_{i+1}$이다. $i = 1, \dots, h$에서 이 등식을 더하면 $e_2, \dots, e_h$가 양쪽에서 지워지고, $i > h$이면 $a_i = b_i$이다. 따라서 $k$가 $U$에 나오는 횟수는 $T$에 나오는 횟수에 $e_1$을 더한 수이다.

**(5)의 증명.** $c = (h, p)$라 하자. $c$는 떼어 낼 수 있는 칸이므로 영 그림과 켤레 분할의 (4)에 의해 $p = \mu_h$이고, $\nu = \mu - c$는 $\nu_h = \mu_h - 1$이고 나머지 항이 $\mu$와 같은 분할이다.

*되돌리기.* $x_h = V(c)$, $p_h = \mu_h$로 두고, $V$의 $h$행에서 끝의 글자 $x_h$를 지운 것을 $r^{(h)}$라 한다. $h > i \ge 1$인 $i$를 큰 것부터 차례로 보며, $V$의 $i$행과 글자 $x_{i+1}$에서 되돌리기로 행 $r^{(i)}$와 글자 $x_i$, 되돌리는 자리 $p_i$를 얻는다. 이것이 가능하다는 것과 $p_i \ge p_{i+1}$이라는 것을 확인한다. $x_{i+1} = V(i + 1, p_{i+1})$이다. 이것은 $i + 1 = h$이면 정한 대로이고, $i + 1 < h$이면 $x_{i+1}$이 $V$의 $i + 1$행의 $p_{i+1}$번째 글자로서 나온 것이기 때문이다. $V$의 열의 부등식에 의해 $V(i, p_{i+1}) < x_{i+1}$이다. 따라서 행 넣기의 (4)를 쓸 수 있고, $p_i$는 $V(i, j) < x_{i+1}$인 가장 큰 $j$이므로 $p_i \ge p_{i+1}$이다. $i > h$이면 $V$의 $i$행을 $r^{(i)}$라 한다. $i$행이 $r^{(i)}$인 $[\nu]$ 위의 함수를 $T$라 하고 $x = x_1$로 둔다.

*$T$는 준표준이다.* 행의 부등식은 행 넣기의 (4)에서 나온다. 열을 보기 전에, 되돌리기는 글자를 더 큰 것으로 바꾸므로 모든 칸 $(i, j) \in [\nu]$에서 $V(i, j) \le T(i, j)$임을 적어 둔다. $(i, j), (i + 1, j) \in [\nu]$라 하자. $i \ge h$이거나 $j \ne p_i$이면
$$
\begin{aligned}
T(i, j) &= V(i, j) < V(i + 1, j) \\
&\le T(i + 1, j)
\end{aligned}
$$
이다. $i < h$이고 $j = p_i$이면 $T(i, j) = x_{i+1}$이고 $j \ge p_{i+1}$이다. $i + 1 = h$이면 $j \ge p_h = \mu_h > \nu_h$이므로 $(i + 1, j) \notin [\nu]$가 되어 이런 경우는 없다. 따라서 $i + 1 < h$이다. $j = p_{i+1}$이면 $T(i + 1, j) = x_{i+2} > x_{i+1}$이다. $j > p_{i+1}$이면 행 넣기의 (4)에 의해 $T(i + 1, j) = V(i + 1, j) \ge x_{i+2} > x_{i+1}$이다. 어느 경우에나 $T(i, j) < T(i + 1, j)$이다.

*$T \leftarrow x = V$이고 새 칸은 $c$이다.* $i < h$이면 행 넣기의 (5)에 의해 $T$의 $i$행에 $x_i$를 넣은 것은 $V$의 $i$행이고 밀려난 글자는 $x_{i+1}$이다. $T$의 $h$행의 글자는 $V$의 $h$행에서 $x_h$의 왼쪽에 있던 것이므로 모두 $x_h$ 이하이고, $x_h$는 $\mu_h$번째 자리에 붙어 $V$의 $h$행이 된다.

*유일성.* 준표준 타블로 $S$와 글자 $z$에 대하여 $S \leftarrow z = V$이고 새 칸이 $c = (h, \mu_h)$라 하자. $S$에 $z$를 넣을 때 $i$행에 넣는 글자를 $z_i$라 하면, 멈추는 행은 새 칸의 행 $h$이다. $h$행에서는 붙으므로 $z_h = V(c) = x_h$이고 $S$의 $h$행은 $V$의 $h$행에서 끝의 글자를 지운 것이다. $i < h$이고 $z_{i+1} = x_{i+1}$이면, 행 넣기의 (5)에 의해 $S$의 $i$행과 $z_i$는 $V$의 $i$행과 $x_{i+1}$에서 되돌리기로 얻는 것이므로 $T$의 $i$행과 $x_i$이다. $h$행부터 위로 올라가면 $1 \le i \le h$인 모든 $i$에서 $S$와 $T$의 $i$행이 같고 $z_1 = x_1$이다. $i > h$이면 두 $i$행은 모두 $V$의 $i$행이다. 따라서 $S = T$이고 $z = x$이다.

**(6)의 증명.** $\overline{W}$가 준표준인 것은 $W$의 부등식 가운데 $2$행부터의 것만 남긴 것이기 때문이다. $\overline{T}$의 $i$행은 $T$의 $i + 1$행이다. $h \ge 2$이면 $\overline{T}$에 $x_2$를 넣을 때 $i$행에 넣는 글자는 $x_{i+1}$, 자리는 $p_{i+1}$이고 $h - 1$행에서 멈춘다. 따라서 $\overline{T} \leftarrow x_2$의 $i$행은 $T \leftarrow x$의 $i + 1$행이다. $h = 1$이면 $T \leftarrow x$의 $2$행부터는 $T$와 같다.
:::

## 예시와 반례

:::example[모양이 $(4, 3, 1)$인 타블로에 $2$를 넣기]
$$
T = \begin{array}{cccc} 1 & 2 & 2 & 4 \\ 2 & 3 & 5 \\ 4 \end{array}
$$
$1$행에서 $2$보다 큰 첫 글자는 넷째 자리의 $4$입니다. $4$가 밀려나 $2$행으로 가고, 거기서 셋째 자리의 $5$를 밀어냅니다. $5$는 $3$행의 $4$ 뒤에 붙습니다.
$$
T \leftarrow 2 = \begin{array}{cccc} 1 & 2 & 2 & 2 \\ 2 & 3 & 4 \\ 4 & 5 \end{array}
$$
넣은 글자는 $2 < 4 < 5$로 커지고, 자리는 $4, 3, 2$로 왼쪽으로 옮겨 갑니다. 새 칸은 $(3, 2)$이고 모양은 $(4, 3, 2)$가 되었습니다.
:::

:::example[한 열짜리 타블로]
글자가 위에서부터 $2, 3, 4$인 한 열에 $1$을 넣으면 $2$, $3$, $4$가 차례로 밀려나고 $4$는 비어 있던 $4$행에 붙습니다. 결과는 글자가 $1, 2, 3, 4$인 한 열입니다. 이때 $h = 4 = \ell(\lambda) + 1$이고 자리는 모두 $1$입니다. 같은 열에 $2$를 넣으면 $1$행의 끝에 붙어 $h = 1$입니다. 빈 타블로에는 어떤 글자를 넣어도 칸 하나가 생기고 $h = 1$입니다.
:::

:::counterexample[결과가 같은 두 번의 넣기]
앞의 예시에서 얻은 타블로는 다른 타블로에 같은 글자 $2$를 넣어도 나옵니다.
$$
\begin{array}{cccc} 1 & 2 & 2 & 4 \\ 2 & 3 \\ 4 & 5 \end{array} \leftarrow 2
= \begin{array}{cccc} 1 & 2 & 2 & 2 \\ 2 & 3 & 4 \\ 4 & 5 \end{array}
$$
이번에는 $2$행에 $4$가 붙어 새 칸이 $(2, 3)$입니다. 결과와 넣은 글자를 모두 알아도 새 칸을 모르면 처음 타블로를 정할 수 없습니다. (5)가 새 칸을 함께 주는 까닭입니다.
:::

## 확인 질문

:::check[첫째 예시에서 얻은 모양 $(4, 3, 2)$인 타블로를 칸 $(1, 4)$에서 되돌리면 무엇이 나오는가?]
칸 $(1, 4)$는 첫째 행에 있으므로 올라갈 행이 없습니다. 그 칸의 글자 $2$를 떼면 끝입니다. 넣은 글자는 $2$이고, 처음 타블로는 첫째 행이 $1, 2, 2$이고 나머지 행이 그대로인 것입니다. 앞의 두 넣기와 합하면, 떼어 낼 수 있는 칸 셋마다 서로 다른 타블로가 하나씩 나옵니다.
:::

:::check[글자가 놓인 자리들은 모두 새 칸의 열이거나 그보다 오른쪽 열에 있는가?]
그렇습니다. (2)에 의해 $p_1 \ge p_2 \ge \cdots \ge p_h$이고 새 칸의 열은 $p_h$입니다. 그래서 새 칸이 $1$열에 있지 않으면 $1$열의 글자는 하나도 바뀌지 않습니다.
:::
