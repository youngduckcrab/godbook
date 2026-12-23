---
title: 세 색의 삼각형 램지 수
title_en: The Three-Color Triangle Ramsey Number
aliases: ["R₃(3) = 17", "R(3, 3, 3) = 17", 세 색으로 칠한 쌍과 같은 색 삼각형, three-color Ramsey number for triangles]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55"]
level: undergrad
summary: "원소가 17개인 집합의 원소 2개인 부분집합을 세 가지 색으로 칠하면 세 쌍의 색이 같은 세 원소가 반드시 있고, 원소가 16개이면 그렇지 않은 색칠이 있다. 곧 R₃(3) = 17 이다. 길이 4인 0과 1의 열 16개를 자리마다 더해, 합이 세 조각 가운데 어디에 드는지로 색을 정한다."
requires: [set, function, finite-set, number-of-elements-is-unique, number-of-functions, number-of-subsets-of-given-size, prime-number, well-ordering-principle, graph-homogeneous-set, ramsey-number, small-ramsey-numbers, multicolor-ramsey-theorem]
proof: full
sources:
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.2; 2.1 Complete graphs, p.6"
    checked: original
    note: "p.2 의 기호로는 r(3; 3) 이다. p.6 은 색의 개수 q 에 대하여 상수 c, c′ 로 2^{c′q} ≤ r(3; q) ≤ c·q! 이라는 어림을 적는다. 이 항목은 q = 3 인 값 하나를 정한다. 상한은 '여러 색의 램지 정리'의 (2)에서 나오고, 하한의 세 조각은 (2)의 표로 직접 확인한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Example 1.6.8 뒤 문단들, p.34"
    checked: original
    note: "출처의 정의로는 R(3, 3, 3) 이다. 같은 쪽의 마지막 문단은 두 색의 R(i, j) 에 대하여, 원하는 색의 K_i 나 K_j 가 없는 K_m 의 색칠을 보이면 R(i, j) > m 이라고 설명한다. 이 항목의 (1)은 세 색에서 m = 16 인 그런 색칠이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍의 색칠과 "색 $i$로 동질"은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이고, $\operatorname{R}_3(3)$은 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)의 것이다. $\{0, 1\}$의 원소의 길이 $4$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다.

$V$를 $\{0, 1\}$의 원소의 길이 $4$인 열 전체의 집합이라 하고, 열을 $0110$처럼 네 자리를 이어 쓴다. $x, y \in V$에 대하여 $x + y$를, $x$와 $y$의 값이 같은 자리에서는 $0$, 다른 자리에서는 $1$인 열로 정한다. $V$의 부분집합 셋을
$$
\begin{aligned}
P_1 &= \{0001, 1000, 1010, 1100, 1111\}, \\
P_2 &= \{0010, 0011, 0111, 1011, 1101\}, \\
P_3 &= \{0100, 0101, 0110, 1001, 1110\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. ($16$개의 원소의 색칠) $|V| = 16$이고, $0000$이 아닌 $V$의 원소는 $P_1$, $P_2$, $P_3$ 가운데 정확히 하나에 속한다. $x \ne y$이면 $x + y \ne 0000$이므로, $\{x, y\}$에 $x + y \in P_i$인 $i$를 주는 쌍의 색칠 $c : \mathscr{P}_2(V) \to \{1, 2, 3\}$이 정해진다. $c$에 대하여 동질이고 원소가 $3$개인 $V$의 부분집합은 없다.
2. $\operatorname{R}_3(3) = 17$이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5), (L2)를 쓴다.
:::

:::english
Colorings of pairs and "homogeneous of color $i$" are as in the entry on homogeneous sets, and $\operatorname{R}_3(3)$ is as in (1)(iv) of the entry on Ramsey's theorem for several colors. Sequences of length $4$ of elements of $\{0, 1\}$ are as in the entry on the number of functions.

Let $V$ be the set of all sequences of length $4$ of elements of $\{0, 1\}$; we write a sequence by juxtaposing its four digits, as in $0110$. For $x, y \in V$ let $x + y$ be the sequence that is $0$ in the places where $x$ and $y$ have the same value and $1$ in the places where they differ. Define three subsets of $V$ by
$$
\begin{aligned}
P_1 &= \{0001, 1000, 1010, 1100, 1111\}, \\
P_2 &= \{0010, 0011, 0111, 1011, 1101\}, \\
P_3 &= \{0100, 0101, 0110, 1001, 1110\}.
\end{aligned}
$$
The following hold.

1. (A coloring for $16$ elements) $|V| = 16$, and every element of $V$ other than $0000$ belongs to exactly one of $P_1$, $P_2$, $P_3$. If $x \ne y$ then $x + y \ne 0000$, so giving to $\{x, y\}$ the number $i$ with $x + y \in P_i$ defines a coloring of the pairs $c : \mathscr{P}_2(V) \to \{1, 2, 3\}$. No subset of $V$ with $3$ elements is homogeneous for $c$.
2. $\operatorname{R}_3(3) = 17$.

In the proofs we use, for the order of integers, (Z1) of the entry on prime numbers and (Z5) and (L2) of the well-ordering principle.
:::

## 직관

원소가 $17$개이면 한 원소에서 나머지 $16$개로 가는 쌍이 있습니다. 세 색으로 나누면 어떤 색은 $6$개 이상이고, 그 여섯 상대 사이를 그 색 없이 칠하려면 두 색만 써야 합니다. 여섯 원소를 두 색으로 칠하면 같은 색의 세 쌍이 생기므로 피할 길이 없습니다. $16$개이면 한 원소에서 나가는 쌍이 $15$개이고, 색마다 꼭 $5$개씩이면 아직 막히지 않습니다. 그래서 색마다 다섯씩 공평하게 나누는 색칠을 찾아야 합니다.

이 항목의 색칠은 두 열이 "어느 자리에서 다른가"만 보고 색을 정합니다. $x + y$가 바로 다른 자리에 $1$을 적은 열입니다. $x$에서 $y$로, $y$에서 $z$로 가며 바뀐 자리를 더하면 $x$에서 $z$로 갈 때 바뀐 자리가 됩니다. 그러므로 세 쌍의 색이 모두 $i$라면 $P_i$의 서로 다른 두 원소의 합이 다시 $P_i$에 있어야 합니다. 세 조각은 그런 일이 없도록 고른 것입니다.

## 증명

:::idea
세 원소 $x$, $y$, $z$에서 $(x + y) + (y + z) = x + z$이다. 조각마다 서로 다른 두 원소의 합 $10$개를 모두 적어 그 조각에 없음을 확인하면 같은 색의 세 쌍이 없다. 상한은 여러 색의 램지 정리의 부등식이다.
:::

:::hint
한 자리만 보면 $x$와 $z$의 값이 다른 것은, $x$와 $y$가 다르거나 $y$와 $z$가 다르되 둘 다는 아닐 때입니다.
:::

:::proof
**합의 성질.** 정의에서 $x + y = y + x$이고, $x + y = 0000$인 것은 정확히 $x = y$일 때이다. 또 모든 $x, y, z \in V$에서

(가) $(x + y) + (y + z) = x + z$

이다. 한 자리를 보자. 값은 $0$과 $1$뿐이므로 그 자리에서 $x$와 $z$의 값이 다른 것은 정확히 "$x$와 $y$의 값이 다르다"와 "$y$와 $z$의 값이 다르다" 가운데 하나만 성립할 때이다. 이것은 $x + y$와 $y + z$의 그 자리의 값이 다르다는 것과 같다.

**조각 안의 합.** 다음 세 표는 각 조각의 원소를 위에 적힌 차례로 읽으며, 각 원소와 그 뒤에 적힌 원소들의 합을 차례로 적은 것이다. $x + y = y + x$이므로 서로 다른 두 원소의 합이 모두 한 번씩 나온다.

$P_1$의 경우:

| 원소 | 그 뒤에 적힌 원소들과의 합 |
|---|---|
| $0001$ | $1001$, $1011$, $1101$, $1110$ |
| $1000$ | $0010$, $0100$, $0111$ |
| $1010$ | $0110$, $0101$ |
| $1100$ | $0011$ |

$P_2$의 경우:

| 원소 | 그 뒤에 적힌 원소들과의 합 |
|---|---|
| $0010$ | $0001$, $0101$, $1001$, $1111$ |
| $0011$ | $0100$, $1000$, $1110$ |
| $0111$ | $1100$, $1010$ |
| $1011$ | $0110$ |

$P_3$의 경우:

| 원소 | 그 뒤에 적힌 원소들과의 합 |
|---|---|
| $0100$ | $0001$, $0010$, $1101$, $1010$ |
| $0101$ | $0011$, $1100$, $1011$ |
| $0110$ | $1111$, $1000$ |
| $1001$ | $0111$ |

첫째 표의 합 가운데 $P_1$에 속하는 것은 없고, 둘째 표의 합 가운데 $P_2$에 속하는 것은 없으며, 셋째 표의 합 가운데 $P_3$에 속하는 것은 없다. 곧

(나) $i \in \{1, 2, 3\}$이고 $a, b \in P_i$, $a \ne b$이면 $a + b \notin P_i$이다.

**(1)의 증명.** [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $|V| = 2^4 = 16$이다. 세 조각에 적힌 열 $15$개는 서로 다르고 $0000$이 아니므로, $0000$이 아닌 $V$의 원소 $15$개가 하나씩 모두 적혀 있다. $x \ne y$이면 $x + y \ne 0000$이고 $x + y = y + x$이므로 $c(\{x, y\})$가 하나로 정해진다.

원소가 $3$개이고 색 $i$로 동질인 부분집합 $\{x, y, z\}$가 있다고 가정하자. $a = x + y$, $b = y + z$로 두면 $a, b \in P_i$이고, (가)에 의해 $a + b = x + z \in P_i$이다. $x \ne z$이므로 $a + b = x + z \ne 0000$이고 따라서 $a \ne b$이다. 이것은 (나)에 어긋난다.

**(2)의 증명.** [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (ii)와 [[small-ramsey-numbers|작은 램지 수]]의 (3)에 의해 $\operatorname{R}_2(3) = \operatorname{R}(3, 3) = 6$이고, 여러 색의 램지 정리의 (2)에 의해
$$
\operatorname{R}_3(3) \le 3 \cdot (6 - 1) + 2 = 17
$$
이다. $\operatorname{R}_3(3) \le 16$이라면 $|V| = 16$이므로 여러 색의 램지 정리의 (1)의 (iv)에 의해 $c$에 대하여 동질이고 원소가 $3$개인 $V$의 부분집합이 있는데, 이것은 (1)에 어긋난다. (Z5)와 (Z1)에 의해 $\operatorname{R}_3(3) \ge 17$이고, (L2)에 의해 $\operatorname{R}_3(3) = 17$이다.
:::

## 예시와 반례

:::example[세 원소의 색을 읽기]
$x = 0011$, $y = 0110$, $z = 1100$이라 합시다. $x + y = 0101 \in P_3$, $y + z = 1010 \in P_1$, $x + z = 1111 \in P_1$이므로 세 쌍의 색은 차례로 $3$, $1$, $1$입니다. (가)의 등식 $0101 + 1010 = 1111$도 확인할 수 있습니다. 한 원소 $0000$에서 나가는 쌍 $\{0000, y\}$의 색은 $y$가 든 조각의 번호이므로 색마다 정확히 $5$개입니다.
:::

:::counterexample[조각을 다르게 나눈 경우]
원소가 다섯인 조각 셋이면 아무렇게나 나누어도 되는 것은 아닙니다. $P_1$의 $1111$과 $P_2$의 $0010$을 맞바꾸면 첫째 조각이 $\{0001, 1000, 1010, 1100, 0010\}$이 되고, $1000 + 0010 = 1010$이므로 $0000$, $1000$, $1010$의 세 쌍이 모두 색 $1$입니다.
:::

## 확인 질문

:::check[원소가 17개인 집합의 쌍을 세 색으로 칠하면 색마다 같은 색의 세 쌍이 있는가?]
그렇지 않을 수 있습니다. $\operatorname{R}_3(3) = 17$은 세 색 가운데 적어도 한 색에서 그런 세 원소가 있다는 말입니다. 모든 쌍을 색 $1$로 칠하면 색 $2$와 색 $3$에는 하나도 없습니다.
:::

:::check[이 색칠에서 한 원소와 색 1 로 이어진 다섯 원소 사이의 쌍 가운데 색 1 인 것이 있는가?]
없습니다. $v$와 색 $1$로 이어진 서로 다른 두 원소 $x$, $y$ 사이의 색이 $1$이면 $\{v, x, y\}$가 색 $1$로 동질이 되어 (1)에 어긋납니다. 그래서 그 다섯 원소의 쌍은 두 색으로만 칠해져 있고, $\operatorname{R}(3, 3) = 6 > 5$이므로 이것은 모순이 아닙니다.
:::
