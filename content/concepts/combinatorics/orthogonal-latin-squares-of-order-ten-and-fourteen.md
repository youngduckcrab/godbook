---
title: 위수 10과 14의 직교하는 라틴 방진
title_en: Orthogonal Latin Squares of Orders 10 and 14
aliases: [위수 10의 직교하는 라틴 방진, 오일러의 추측의 반례, 차로 만드는 직교 배열, Euler spoiler, orthogonal Latin squares of order 10, quasi-difference matrix]
kind: theorem
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 법 m의 정수에 새 기호 몇 개를 더한 집합 위에서, 처음 열 몇 개를 법 m의 덧셈으로 옮겨 직교 배열을 만드는 방법을 증명한다. 이 방법으로 위수 10과 위수 14인 직교하는 라틴 방진 두 개를 얻는다.
requires: [set, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, sum-over-a-finite-set, integers-modulo-n, number-groups, orthogonal-latin-squares, latin-squares-from-finite-fields]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Theorem 17.2 의 진술과 증명 p.181"
    checked: original
    note: "출처의 정리는 위수 10 과 14 를 빼고 진술하고, 이 두 위수에서는 컴퓨터로 직교하는 두 방진을 만들었다고 적는다. 이 항목은 처음 열을 적고 차를 세어 확인한다."
  - ref: ward-thirty-six-officers
    loc: "Introduction p.1"
    checked: original
    note: "파커가 1959년에 10 을 포함한 무한히 많은 위수에서 직교하는 두 방진이 있음을 보였다고 적는다. (2)의 위수 10 에 관한 역사이고 구성은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
직교 배열과 그 좌표, 기호의 집합, 직교하는 라틴 방진은 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. $\mathbb{Z}_m$은 [[integers-modulo-n|법 n의 정수]]의 것이고, 그 덧셈과 뺄셈은 [[number-groups|수로 이루어진 군]]의 것이다.

**옮기기.** $m$이 자연수이고 $U$가 $\mathbb{Z}_m \cap U = \emptyset$인 유한집합이며 $u = |U| \ge 1$이라 하자. $Z = \mathbb{Z}_m \cup U$로 둔다. $g \in \mathbb{Z}_m$, $z \in Z$에 대하여, $z \in \mathbb{Z}_m$이면 $z + g$는 $\mathbb{Z}_m$의 합이고 $z \in U$이면 $z + g = z$로 정한다. $v = (v_1, v_2, v_3, v_4)$가 $Z$의 원소의 길이 $4$인 열이면
$$
\begin{aligned}
v + g = (&v_1 + g, v_2 + g, \\
&v_3 + g, v_4 + g)
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (차로 하는 판정) $V$가 $Z$의 원소의 길이 $4$인 열의 유한집합이고 $|V| \le m + 2u$이며, $1 \le i < j \le 4$인 모든 $i$, $j$에서 다음 두 조건이 성립한다고 하자.
   - (i) 모든 $d \in \mathbb{Z}_m$에 대하여 $v_i, v_j \in \mathbb{Z}_m$이고 $v_j - v_i = d$인 $v \in V$가 있다.
   - (ii) 모든 $w \in U$에 대하여, $v_i = w$이고 $v_j \in \mathbb{Z}_m$인 $v \in V$가 있고 $v_i \in \mathbb{Z}_m$이고 $v_j = w$인 $v \in V$가 있다.

   $\mathcal{T}$가 $U$ 위의 좌표가 $4$개인 직교 배열이면
   $$
   \begin{aligned}
   \mathcal{A} = {}&\{v + g : v \in V,\ g \in \mathbb{Z}_m\} \\
   &\cup \mathcal{T}
   \end{aligned}
   $$
   는 $Z$ 위의 좌표가 $4$개이고 위수가 $m + u$인 직교 배열이다.
2. (위수 $10$) $m = 7$이고 $U = \{\infty_1, \infty_2, \infty_3\}$이라 하자. 네 열
   $$
   \begin{gathered}
   ([0], [0], [0], [0]), \\
   (\infty_1, [0], [1], [4]), \\
   (\infty_2, [0], [2], [1]), \\
   (\infty_3, [0], [4], [2])
   \end{gathered}
   $$
   과, 이것들의 항을 차례로 돌려 $(v_1, v_2, v_3, v_4)$에서 얻는 $(v_2, v_3, v_4, v_1)$, $(v_3, v_4, v_1, v_2)$, $(v_4, v_1, v_2, v_3)$ 전체의 집합 $V$는 (1)의 조건을 만족한다. 따라서 위수 $10$인 직교하는 라틴 방진 두 개가 있다.
3. (위수 $14$) $m = 11$이고 $U = \{\infty_1, \infty_2, \infty_3\}$이라 하자. 다섯 열
   $$
   \begin{gathered}
   ([0], [0], [0], [0]), \\
   ([0], [1], [4], [6]), \\
   (\infty_1, [0], [4], [1]), \\
   (\infty_2, [0], [6], [2]), \\
   (\infty_3, [0], [9], [8])
   \end{gathered}
   $$
   과, 이것들의 항을 (2)에서처럼 차례로 돌린 것 전체의 집합 $V$는 (1)의 조건을 만족한다. 따라서 위수 $14$인 직교하는 라틴 방진 두 개가 있다.
:::

:::english
Orthogonal arrays, their coordinates and symbol sets, and orthogonal Latin squares are as in the entry on orthogonal Latin squares and orthogonal arrays; $\mathbb{Z}_m$ carries its usual addition and subtraction.

**Translation.** Let $m$ be a positive integer, let $U$ be a finite set with $\mathbb{Z}_m \cap U = \emptyset$ and $u = |U| \ge 1$, and put $Z = \mathbb{Z}_m \cup U$. For $g \in \mathbb{Z}_m$ and $z \in Z$, let $z + g$ be the sum in $\mathbb{Z}_m$ if $z \in \mathbb{Z}_m$, and let $z + g = z$ if $z \in U$. For a sequence $v = (v_1, v_2, v_3, v_4)$ of elements of $Z$ put
$$
\begin{aligned}
v + g = (&v_1 + g, v_2 + g, \\
&v_3 + g, v_4 + g).
\end{aligned}
$$

1. (A test by differences) Let $V$ be a finite set of sequences of length $4$ of elements of $Z$ with $|V| \le m + 2u$, and suppose that the following two conditions hold for all $1 \le i < j \le 4$.
   - (i) For every $d \in \mathbb{Z}_m$ there is $v \in V$ with $v_i, v_j \in \mathbb{Z}_m$ and $v_j - v_i = d$.
   - (ii) For every $w \in U$ there is $v \in V$ with $v_i = w$ and $v_j \in \mathbb{Z}_m$, and there is $v \in V$ with $v_i \in \mathbb{Z}_m$ and $v_j = w$.

   If $\mathcal{T}$ is an orthogonal array on $U$ with $4$ coordinates, then
   $$
   \begin{aligned}
   \mathcal{A} = {}&\{v + g : v \in V,\ g \in \mathbb{Z}_m\} \\
   &\cup \mathcal{T}
   \end{aligned}
   $$
   is an orthogonal array on $Z$ with $4$ coordinates and order $m + u$.
2. (Order $10$) Let $m = 7$ and $U = \{\infty_1, \infty_2, \infty_3\}$. The set $V$ of the four sequences
   $$
   \begin{gathered}
   ([0], [0], [0], [0]), \\
   (\infty_1, [0], [1], [4]), \\
   (\infty_2, [0], [2], [1]), \\
   (\infty_3, [0], [4], [2])
   \end{gathered}
   $$
   and all their cyclic shifts, that is, $(v_2, v_3, v_4, v_1)$, $(v_3, v_4, v_1, v_2)$, $(v_4, v_1, v_2, v_3)$ for each $(v_1, v_2, v_3, v_4)$, satisfies the conditions in (1). Hence there are two orthogonal Latin squares of order $10$.
3. (Order $14$) Let $m = 11$ and $U = \{\infty_1, \infty_2, \infty_3\}$. The set $V$ of the five sequences
   $$
   \begin{gathered}
   ([0], [0], [0], [0]), \\
   ([0], [1], [4], [6]), \\
   (\infty_1, [0], [4], [1]), \\
   (\infty_2, [0], [6], [2]), \\
   (\infty_3, [0], [9], [8])
   \end{gathered}
   $$
   and all their cyclic shifts as in (2) satisfies the conditions in (1). Hence there are two orthogonal Latin squares of order $14$.
:::

## 직관

위수 $10$인 직교 배열에는 원소가 $100$개 있습니다. 백 개를 하나씩 찾는 대신, 몇 개만 정하고 나머지는 규칙으로 만들고 싶습니다. $7$시간짜리 시계에 바늘과 상관없는 표지 셋 $\infty_1$, $\infty_2$, $\infty_3$을 더해 기호 열 개를 만듭시다. 열 하나를 정하고 시계의 수만 함께 한 칸씩 돌리면 열 일곱 개를 얻습니다. 표지는 그대로 둡니다.

이렇게 돌려도 변하지 않는 것이 두 항의 차입니다. 두 좌표에 $x$와 $y$가 나오는 열을 찾으려면, 차가 $y - x$인 처음 열을 하나 찾아 알맞게 돌리면 됩니다. 그래서 백 가지 짝을 확인하는 일이 일곱 개의 차를 확인하는 일로 줄어듭니다.

항을 자리에서 돌린 것까지 넣는 것도 확인을 줄이기 위해서입니다. 네 자리를 둥글게 놓으면 두 자리는 이웃하거나 마주 보거나 둘 중 하나이므로, 두 경우만 보면 됩니다.

## 증명

:::idea
원소의 개수가 $(m + u)^2$ 이하이고 두 좌표마다 모든 짝이 나오면 직교 배열이다. $\mathbb{Z}_m$의 두 원소의 짝은 차로, $\mathbb{Z}_m$과 $U$의 짝은 (ii)로, $U$의 두 원소의 짝은 $\mathcal{T}$로 나온다.
:::

:::hint
$(m + 2u)m + u^2$은 무엇의 제곱인가?
:::

:::hint
(2)에서 이웃한 두 항이 모두 $\mathbb{Z}_7$의 원소인 것을 처음 세 열에서 모두 찾아 차를 적어 보라. 차 여섯 개가 모두 다르다.
:::

:::proof
**(1)의 증명.** $|Z| = m + u$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1). $V \times \mathbb{Z}_m$은 원소가 많아야 $(m + 2u)m$개이고([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)), $\{v + g : v \in V, g \in \mathbb{Z}_m\}$은 $V \times \mathbb{Z}_m$의 상이므로 원소가 많아야 그만큼이다([[image-of-finite-set|유한집합의 상]]의 1). $\mathcal{T}$는 원소를 $u^2$개 갖는다([[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (3)의 (i)). 따라서 $\mathcal{A}$는 유한집합이고
$$
\begin{aligned}
|\mathcal{A}| &\le (m + 2u)m + u^2 \\
&= (m + u)^2
\end{aligned}
$$
이다. 같은 (3)의 (ii)에 의해, $1 \le i < j \le 4$인 모든 $i$, $j$와 모든 $x, y \in Z$에 대하여 $i$번째 항이 $x$이고 $j$번째 항이 $y$인 $\mathcal{A}$의 원소가 있음을 보이면 된다.

- $x, y \in \mathbb{Z}_m$일 때: (i)에 의해 $v_i, v_j \in \mathbb{Z}_m$이고 $v_j - v_i = y - x$인 $v \in V$가 있다. $g = x - v_i$로 두면 $v_i + g = x$이고 $v_j + g = v_j - v_i + x = y$이다.
- $x \in U$, $y \in \mathbb{Z}_m$일 때: (ii)에 의해 $v_i = x$이고 $v_j \in \mathbb{Z}_m$인 $v \in V$가 있다. $g = y - v_j$로 두면 $v_i + g = x$이고 $v_j + g = y$이다.
- $x \in \mathbb{Z}_m$, $y \in U$일 때: (ii)의 둘째 부분에서 같은 방법으로 얻는다.
- $x, y \in U$일 때: $\mathcal{T}$가 직교 배열이므로 그런 $\mathcal{T}$의 원소가 있다.

**(2)와 (3)의 증명.** 두 경우 모두 $u = 3$이다. $3$은 소수이므로 [[latin-squares-from-finite-fields|유한체에서 얻는 직교하는 라틴 방진]]의 (3)에 의해 위수 $3$인 직교하는 라틴 방진 두 개가 있고, 직교하는 라틴 방진과 직교 배열의 (4)에 의해 $U$ 위의 좌표가 $4$개인 직교 배열 $\mathcal{T}$가 있다. (1)의 조건이 확인되면 $Z$ 위의 좌표가 $4$개인 직교 배열이 있고, 같은 항목의 (2)의 (ii)에 의해 위수 $m + 3$인 직교하는 라틴 방진 두 개가 있다. 이제 (1)의 조건을 확인한다.

$([0], [0], [0], [0])$은 돌려도 그대로이고 다른 열은 돌린 것까지 많아야 네 개씩이다. 그러므로 $|V|$는 (2)에서 $1 + 3 \cdot 4 = 13 = 7 + 2 \cdot 3$ 이하이고 (3)에서 $1 + 4 \cdot 4 = 17 = 11 + 2 \cdot 3$ 이하이다.

(ii): $w = \infty_k$라 하자. $w$가 나오는 처음 열은 하나이고 거기서 $w$는 한 번 나오며 나머지 세 항은 $\mathbb{Z}_m$의 원소이다. 이 열을 돌리면 $w$를 네 자리 가운데 어디로든 보낼 수 있으므로 (ii)의 두 부분이 모두 성립한다.

(i): $d = [0]$이면 $([0], [0], [0], [0])$을 쓴다. $d \ne [0]$이라 하자. $V$는 돌리기에 대하여 닫혀 있으므로, 짝 $(i, j)$가 $(1, 2)$, $(2, 3)$, $(3, 4)$이면 처음 열의 이웃한 두 항 $v_k$, $v_{k+1}$($v_4$ 다음은 $v_1$로 본다)의 차 $v_{k+1} - v_k$에 $d$가 나오면 된다. 짝 $(1, 4)$에서는 $v_4$ 다음이 $v_1$이므로 이웃한 두 항의 차에 $-d$가 나오면 된다. 짝 $(1, 3)$, $(2, 4)$에서는 마주 보는 두 항 $v_1$과 $v_3$, $v_2$와 $v_4$의 차를 두 방향으로 구한 것에 $d$가 나오면 된다. 그러므로 이웃한 두 항의 차에 $\mathbb{Z}_m$의 $[0]$ 아닌 원소가 모두 나오고, 마주 보는 두 항의 차에도 모두 나옴을 보이면 충분하다. 대괄호를 빼고 적으면 다음과 같다.

(2)에서 $m = 7$이다. $\infty_1$, $\infty_2$, $\infty_3$이 있는 열의 이웃한 두 항의 차는 차례로
$$
\begin{gathered}
1 - 0 = 1, \quad 4 - 1 = 3, \\
2 - 0 = 2, \quad 1 - 2 = 6, \\
4 - 0 = 4, \quad 2 - 4 = 5
\end{gathered}
$$
이고, 마주 보는 두 항의 차는 두 방향으로 $4$와 $3$, $1$과 $6$, $2$와 $5$이다. 둘 다 $1, \dots, 6$이 모두 나온다.

(3)에서 $m = 11$이다. $\infty_1$, $\infty_2$, $\infty_3$이 있는 열과 $(0, 1, 4, 6)$의 이웃한 두 항의 차는 차례로
$$
\begin{gathered}
4 - 0 = 4, \quad 1 - 4 = 8, \\
6 - 0 = 6, \quad 2 - 6 = 7, \\
9 - 0 = 9, \quad 8 - 9 = 10, \\
1 - 0 = 1, \quad 4 - 1 = 3, \\
6 - 4 = 2, \quad 0 - 6 = 5
\end{gathered}
$$
이고, 마주 보는 두 항의 차는 두 방향으로 $1$과 $10$, $2$와 $9$, $8$과 $3$, 그리고 $(0, 1, 4, 6)$에서 $4 - 0 = 4$와 $7$, $6 - 1 = 5$와 $6$이다. 둘 다 $1, \dots, 10$이 모두 나온다.
:::

## 예시와 반례

:::example[위수 10의 표]
$\infty_1$, $\infty_2$, $\infty_3$을 $7$, $8$, $9$로 적고, $\mathcal{T}$를 $\mathbb{Z}_3$ 위의 배열 $(x, y, x + y, [2]x + y)$에서 $[0]$, $[1]$, $[2]$를 $7$, $8$, $9$로 바꾼 것으로 잡습니다. 행 $a$와 열 $b$의 칸에 두 방진의 기호를 나란히 적으면 다음 표가 됩니다. 행과 열은 $0$부터 $9$까지 차례로 놓았습니다.
$$
\begin{gathered}
00\ 47\ 18\ 76\ 29\ 93\ 85\ 34\ 61\ 52 \\
86\ 11\ 57\ 28\ 70\ 39\ 94\ 45\ 02\ 63 \\
95\ 80\ 22\ 67\ 38\ 71\ 49\ 56\ 13\ 04 \\
59\ 96\ 81\ 33\ 07\ 48\ 72\ 60\ 24\ 15 \\
73\ 69\ 90\ 82\ 44\ 17\ 58\ 01\ 35\ 26 \\
68\ 74\ 09\ 91\ 83\ 55\ 27\ 12\ 46\ 30 \\
37\ 08\ 75\ 19\ 92\ 84\ 66\ 23\ 50\ 41 \\
14\ 25\ 36\ 40\ 51\ 62\ 03\ 77\ 88\ 99 \\
21\ 32\ 43\ 54\ 65\ 06\ 10\ 89\ 97\ 78 \\
42\ 53\ 64\ 05\ 16\ 20\ 31\ 98\ 79\ 87
\end{gathered}
$$
$00$부터 $99$까지 백 가지가 한 번씩 나옵니다. 행 $7$, 열 $0$의 $14$가 처음 열 $(\infty_1, [0], [1], [4])$이고, 그 행을 오른쪽으로 따라가면 두 자리에 $1$씩 더한 $25$, $36$, $40$이 이어집니다.
:::

:::counterexample[차가 겹치는 처음 열]
$m = 7$에서 셋째 열을 $(\infty_3, [0], [1], [2])$로 바꾸면 이웃한 두 항의 차가 $1$과 $1$입니다. 첫 열의 이웃한 차 $1$, $3$과 둘째 열의 $2$, $6$을 합쳐도 $4$와 $5$가 나오지 않습니다. 그래서 (1)의 (i)이 깨지고, 차가 $4$인 두 항을 첫째와 둘째 자리에 갖는 원소가 없습니다.
:::

## 확인 질문

:::check[위수 $10$의 배열에서 첫째 항이 $[3]$이고 둘째 항이 $[5]$인 원소를 찾아 보세요.]
차가 $5 - 3 = 2$이고, 이웃한 두 항의 차가 $2$인 것은 $(\infty_2, [0], [2], [1])$의 둘째와 셋째 항입니다. 한 번 돌리면 $([0], [2], [1], \infty_2)$이고 $[3]$을 더하면 $([3], [5], [4], \infty_2)$입니다. 표의 행 $3$, 열 $5$에 적힌 $48$이 이것입니다.
:::

:::check[(1)의 $|V| \le m + 2u$에서 등호가 아니고 $|V| < m + 2u$일 수 있을까요?]
없습니다. $|V| < m + 2u$이면 $|\mathcal{A}| < (m + u)^2$입니다. 그런데 (1)에 의해 $\mathcal{A}$는 위수 $m + u$인 직교 배열이므로 원소가 정확히 $(m + u)^2$개여야 합니다. 그래서 (i), (ii)를 만족하고 $U$ 위의 $\mathcal{T}$가 있으면 언제나 등호입니다.
:::
