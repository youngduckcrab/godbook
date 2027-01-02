---
title: 배열과 정렬
title_en: Arrays and the Sorting Problem
aliases: [배열, 정렬, 정렬 문제, 안정 정렬, 안정한 정렬, 정렬하는 순열, 자리의 순서, 순위 배열, array, sorting, stable sorting, sorting permutation]
kind: theorem
field: computer-science
msc: ["68P10", "06A05"]
level: undergrad
summary: 전순서집합의 값을 번호가 붙은 자리에 늘어놓은 것을 배열이라 하고, 값이 줄지 않게 자리를 다시 늘어놓는 일을 정렬이라 한다. 같은 값의 차례를 지키는 안정한 정렬은 꼭 하나이고, 어떻게 정렬해도 늘어놓인 값은 같다는 것을 증명한다.
requires: [function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, partial-order, symmetric-group, well-ordering-principle]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Comparison-Based Sorting, latex/sorting.tex:37–54; Counting Sort, latex/sorting.tex:587–591 (안정한 정렬); Radix-Sort, latex/sorting.tex:593–629"
    checked: original
    note: "출처는 배열의 원소를 줄지 않는 차례로 놓는 것을 정렬이라 하고, 원소에 대해 하는 일이 두 원소의 비교뿐인 알고리즘을 비교에 기초한 것이라 부른다. 같은 값의 차례를 지키는 정렬을 'stable' 이라 한다. 값 대신 자리의 번호를 옮기는 꼴로 적은 것, 자리의 순서, (1)과 (2)의 진술과 증명은 이 사이트가 적은 것이다. 낮은 자리의 비트부터 안정한 정렬을 되풀이하는 것은 Radix-Sort 절에 있고, 예시 '안정한 정렬을 두 번 하기'와 같은 생각이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Sorting, source/s_induction_recursion.ptx:315–327"
    checked: original
    note: "출처는 서로 다른 정수의 열을 커지는 차례로 다시 늘어놓는 문제로 적는다. 이 항목은 같은 값이 되풀이되는 것을 허락하고 정수 대신 아무 전순서집합의 값을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(A, \le)$는 [[partial-order|전순서집합]]이고 $<$는 그 엄격한 부분이다. $n \ge 0$은 정수이다.

**배열.** [[function|함수]] $x : \{1, \dots, n\} \to A$를 $A$의 값을 갖는 길이 $n$인 **배열**(array)이라 하고 $(x(1), \dots, x(n))$으로 적는다. $i \in \{1, \dots, n\}$을 **자리**, $x(i)$를 자리 $i$의 **값**이라 한다. $n = 0$이면 빈 배열 하나뿐이다.

**정렬.** 배열 $x$가 **정렬되어 있다**(sorted)는 것은 정확히 $i < j$인 모든 자리 $i$, $j$에서 $x(i) \le x(j)$라는 것이다. $\{1, \dots, n\}$의 [[symmetric-group|치환]]을 **순열**이라 하고 그 전체를 $S_n$으로 쓴다($S_0$의 원소는 빈 함수 하나이다). $\sigma \in S_n$이 $x$를 **정렬한다**는 것은 정확히 배열 $x \circ \sigma = (x(\sigma(1)), \dots, x(\sigma(n)))$이 정렬되어 있다는 것이다. $\sigma$가 $x$를 **안정하게**(stably) 정렬한다는 것은 정확히 $\sigma$가 $x$를 정렬하고, $i < j$이고 $x(\sigma(i)) = x(\sigma(j))$이면 늘 $\sigma(i) < \sigma(j)$라는 것이다.

**자리의 순서.** 자리 $i$, $j$에 대하여 $i \prec_x j$는 정확히 $x(i) < x(j)$이거나, $x(i) = x(j)$이고 $i < j$라는 뜻이다.

**유한한 열.** 정수 $m \ge 0$에 대하여 $\{1, \dots, m\}$에서 정의된 함수를 길이 $m$인 **유한한 열**이라 하고, 길이가 $0$인 열을 $\varepsilon$으로 쓴다. $i$에서의 값(**$i$번째 항**)이 $a_i$인 길이 $m$인 열을 $\langle a_1, \dots, a_m \rangle$으로 쓴다. 두 열을 **이어 붙인** 열은
$$
\begin{aligned}
&\langle a_1, \dots, a_m \rangle \frown \langle b_1, \dots, b_l \rangle \\
&\quad = \langle a_1, \dots, a_m, b_1, \dots, b_l \rangle
\end{aligned}
$$
이다. 이것의 길이는 두 길이의 합이고, 셋을 이어 붙일 때 어느 쪽을 먼저 붙여도 결과가 같으므로 괄호를 쓰지 않는다.

**자리의 열.** 모든 항이 $\{1, \dots, n\}$의 원소인 유한한 열 $u = \langle u(1), \dots, u(k) \rangle$을 **자리의 열**이라 한다. $u$가 **$x$의 차례에 맞다**는 것은 정확히 $a < b$인 모든 $a, b \in \{1, \dots, k\}$에서 $u(a) \prec_x u(b)$라는 것이다.

**비교.** 두 자리 $i$, $j$의 값을 견주어 "$x(j) < x(i)$인가?"의 답을 얻는 일을 한 번의 **비교**(comparison)라 한다.

다음이 성립한다. $x$는 길이 $n$인 배열이다.

1. (안정한 정렬)
   - (i) $\prec_x$는 $\{1, \dots, n\}$ 위의 엄격한 전순서이다. $i < j$이면, $j \prec_x i$인 것은 정확히 $x(j) < x(i)$일 때이고 $i \prec_x j$인 것은 정확히 $x(i) \le x(j)$일 때이다.
   - (ii) $P \subseteq \{1, \dots, n\}$이면, $x$의 차례에 맞고 나오는 자리 전체가 $P$인 자리의 열이 정확히 하나 있다. 그 길이는 $|P|$이고, $i \in P$는 그 열의 $1 + |\{j \in P : j \prec_x i\}|$번째에 나온다.
   - (iii) $\sigma \in S_n$이 $x$를 안정하게 정렬하는 것은 정확히 자리의 열 $\langle \sigma(1), \dots, \sigma(n) \rangle$이 $x$의 차례에 맞을 때이다. 이런 $\sigma$는 정확히 하나 있고, 이것을 $\sigma_x$로 쓴다.
   - (iv) $\sigma$가 $x$를 정렬하면 $x \circ \sigma = x \circ \sigma_x$이다. 곧 정렬한 결과는 하나뿐이다.
2. (값이 서로 다른 배열) $x$가 [[injective-surjective-bijective|단사]]라 하자.
   - (i) $x$를 정렬하는 순열은 $\sigma_x$ 하나뿐이다.
   - (ii) $\rho = \sigma_x^{-1}$로 두면 $\rho(i)$는 $x(i)$가 작은 쪽에서 몇째인지를 나타내는 수 $1 + |\{j : x(j) < x(i)\}|$이다. 모든 자리 $i$, $j$에서 $x(i) < x(j)$인 것은 정확히 $\rho(i) < \rho(j)$일 때이다. $\rho$를 정수의 배열로 보면 $\sigma_\rho = \sigma_x$이다. $\rho$를 $x$의 **순위 배열**이라 한다.
   - (iii) $x$가 순열, 곧 $x \in S_n$이면 $\sigma_x = x^{-1}$이다.
:::

:::english
Let $(A, \le)$ be a totally ordered set with strict part $<$, and let $n \ge 0$ be an integer.

A function $x : \{1, \dots, n\} \to A$ is an **array** of length $n$ with values in $A$, written $(x(1), \dots, x(n))$. Elements $i$ of $\{1, \dots, n\}$ are positions and $x(i)$ is the value at position $i$. For $n = 0$ there is only the empty array.

The array $x$ is **sorted** if $x(i) \le x(j)$ whenever $i < j$. Let $S_n$ be the set of permutations of $\{1, \dots, n\}$ ($S_0$ consists of the empty function). A permutation $\sigma \in S_n$ sorts $x$ if $x \circ \sigma$ is sorted. It sorts $x$ **stably** if moreover $\sigma(i) < \sigma(j)$ whenever $i < j$ and $x(\sigma(i)) = x(\sigma(j))$.

For positions $i$, $j$ write $i \prec_x j$ if $x(i) < x(j)$, or $x(i) = x(j)$ and $i < j$. For an integer $m \ge 0$, a function defined on $\{1, \dots, m\}$ is called a **finite sequence** of length $m$, and the sequence of length $0$ is written $\varepsilon$. The sequence with entries $a_1, \dots, a_m$ is written $\langle a_1, \dots, a_m \rangle$, and $\langle a_1, \dots, a_m \rangle \frown \langle b_1, \dots, b_l \rangle = \langle a_1, \dots, a_m, b_1, \dots, b_l \rangle$ is the **concatenation** of two sequences; lengths add, and no parentheses are needed for three sequences. A sequence of positions is a finite sequence $u = \langle u(1), \dots, u(k) \rangle$ whose entries are all in $\{1, \dots, n\}$; it is in order for $x$ if $u(a) \prec_x u(b)$ whenever $a < b$. A **comparison** of two positions $i$, $j$ is one answer to the question "is $x(j) < x(i)$?".

Let $x$ be an array of length $n$.

1. (i) $\prec_x$ is a strict total order on $\{1, \dots, n\}$. If $i < j$, then $j \prec_x i$ if and only if $x(j) < x(i)$, and $i \prec_x j$ if and only if $x(i) \le x(j)$. (ii) For every $P \subseteq \{1, \dots, n\}$ there is exactly one sequence of positions that is in order for $x$ and whose set of entries is $P$. Its length is $|P|$, and $i \in P$ is its entry number $1 + |\{j \in P : j \prec_x i\}|$. (iii) $\sigma \in S_n$ sorts $x$ stably if and only if $\langle \sigma(1), \dots, \sigma(n) \rangle$ is in order for $x$. There is exactly one such $\sigma$, denoted $\sigma_x$. (iv) If $\sigma$ sorts $x$, then $x \circ \sigma = x \circ \sigma_x$; the sorted result is unique.
2. Let $x$ be injective. (i) $\sigma_x$ is the only permutation that sorts $x$. (ii) Put $\rho = \sigma_x^{-1}$. Then $\rho(i) = 1 + |\{j : x(j) < x(i)\}|$ is the rank of $x(i)$, and $x(i) < x(j)$ if and only if $\rho(i) < \rho(j)$ for all positions $i$, $j$. As an array of integers, $\rho$ satisfies $\sigma_\rho = \sigma_x$. We call $\rho$ the rank array of $x$. (iii) If $x$ is a permutation, $x \in S_n$, then $\sigma_x = x^{-1}$.
:::

## 직관

시험지 여섯 장이 책상에 한 줄로 놓여 있고 점수가 $5, 2, 8, 2, 9, 5$입니다. 점수가 낮은 것부터 다시 놓으면 $2, 2, 5, 5, 8, 9$입니다. 점수만 보면 답이 이것 하나이지만, 시험지를 보면 답이 여럿입니다. $2$점이 두 장이고 $5$점이 두 장이기 때문입니다. 그래서 이 항목은 값이 아니라 **자리의 번호**를 늘어놓습니다. 원래 $2$번 자리와 $4$번 자리에 있던 $2$점짜리 두 장을 원래 차례대로 $2, 4$로 놓고, $5$점짜리도 $1, 6$으로 놓으면 순열 $(2, 4, 1, 6, 3, 5)$가 나옵니다. 이렇게 같은 값끼리 원래 차례를 지키는 것이 안정한 정렬입니다.

안정하다는 조건은 까다로워 보이지만 오히려 문제를 쉽게 만듭니다. "값이 더 작거나, 값이 같으면 앞에 있던 것"이라는 규칙으로 자리끼리 견주면 비기는 일이 없습니다. 이것이 $\prec_x$이고, 안정한 정렬은 자리들을 이 순서대로 한 줄로 세우는 것입니다. 그래서 답이 꼭 하나입니다.

(1)의 (i)은 이 순서를 알아내는 데 비교 한 번이면 된다는 말입니다. 두 자리 가운데 **뒤에 있던 것의 값이 더 작은지**만 물으면 됩니다. 더 작으면 뒤의 것이 먼저이고, 아니면(같을 때도) 앞의 것이 먼저입니다. 이 단원의 정렬은 모두 이 모양의 질문만 하므로, 같은 값이 있는지 따로 살피지 않아도 안정하게 정렬합니다.

값이 서로 다르면 값 자체는 중요하지 않고 몇째로 작은지만 중요합니다. $(40, 7, 15)$와 $(3, 1, 2)$는 어느 두 자리를 견주어도 답이 같습니다. (2)가 말하는 것이 이것이고, 그래서 비교의 횟수를 따질 때에는 순열 $n!$개만 보면 될 때가 많습니다.

"정렬"이라는 말은 집합론의 정렬집합이나 정렬 원리의 "정렬"과 다릅니다. 그쪽은 공집합이 아닌 모든 부분집합에 가장 작은 원소가 있다는 순서의 성질이고, 이 항목의 정렬은 유한한 배열을 차례로 늘어놓는 일입니다.

## 증명

:::idea
자리마다 "나보다 먼저인 자리의 수"를 세면 그것이 곧 그 자리가 설 곳이다.
:::

:::hint
$i \prec_x i'$이면 $i$보다 먼저인 자리는 모두 $i'$보다도 먼저이다. 게다가 $i$ 자신은 어떤가?
:::

:::hint
(iv)에서는 값 $v$를 하나 정하고 $v$ 이하인 값이 몇 개인지 두 결과에서 세어 본다.
:::

:::proof
**(1)의 (i).** $x(i) < x(i)$도 $i < i$도 성립하지 않으므로 $i \prec_x i$가 아니다. $i \prec_x j$이고 $j \prec_x k$라 하자. 그러면 $x(i) \le x(j) \le x(k)$이다. 둘 가운데 하나라도 $<$이면 [[partial-order|부분순서와 전순서]]의 (1)의 (iv)에 의해 $x(i) < x(k)$이다. 둘 다 등호이면 $i < j$이고 $j < k$이므로 $x(i) = x(k)$이고 $i < k$이다. 어느 쪽이든 $i \prec_x k$이다. $i \ne j$이면 같은 항목의 (3)에 의해 $x(i) < x(j)$, $x(j) < x(i)$, $x(i) = x(j)$ 가운데 하나가 성립하고, 마지막 경우에는 $i < j$이거나 $j < i$이므로, $i \prec_x j$이거나 $j \prec_x i$이다. 따라서 $\prec_x$는 엄격한 전순서이다.

$i < j$라 하자. $j < i$가 아니므로 $j \prec_x i$는 $x(j) < x(i)$와 같은 말이다. $i < j$이므로 $i \prec_x j$는 "$x(i) < x(j)$이거나 $x(i) = x(j)$", 곧 $x(i) \le x(j)$와 같은 말이다.

**(1)의 (ii).** $k = |P|$라 하고([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) $i \in P$에서 $r(i) = 1 + |\{j \in P : j \prec_x i\}|$로 둔다. $i \not\prec_x i$이므로 세는 집합은 $P - \{i\}$의 부분집합이고 $1 \le r(i) \le k$이다. $i, i' \in P$이고 $i \prec_x i'$이면 추이성에 의해 $\{j \in P : j \prec_x i\}$는 $\{j \in P : j \prec_x i'\}$의 부분집합이고, $i$는 뒤의 집합에만 속한다. 그러므로 같은 항목의 (2)에 의해 $r(i) < r(i')$이다. $P$의 서로 다른 두 원소는 어느 한쪽이 먼저이므로 $r : P \to \{1, \dots, k\}$는 단사이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $r$의 치역은 원소를 $k$개 갖고, 따라서 $\{1, \dots, k\}$ 전체이다. 곧 $r$은 전단사이다. $u = r^{-1}$은 길이 $k$인 자리의 열이고 나오는 자리 전체가 $P$이다. $a < b$라 하자. $u(a) \ne u(b)$이고, $u(b) \prec_x u(a)$이면 $b = r(u(b)) < r(u(a)) = a$가 되어 모순이므로 $u(a) \prec_x u(b)$이다. 곧 $u$는 차례에 맞다.

$v$도 차례에 맞고 나오는 자리 전체가 $P$라 하자. $v$의 길이를 $l$이라 하고 $1 \le a \le l$이라 하자. $b < a$이면 $v(b) \prec_x v(a)$이고, $b > a$이면 $v(a) \prec_x v(b)$이므로 $v(b) \prec_x v(a)$가 아니며, $b = a$일 때도 아니다. 그러므로 $\{j \in P : j \prec_x v(a)\} = \{v(1), \dots, v(a - 1)\}$이다. 차례에 맞는 열의 항은 서로 다르므로 이 집합은 원소가 $a - 1$개이고 $r(v(a)) = a$, 곧 $v(a) = u(a)$이다. 또 $v$의 항이 서로 다르고 전체가 $P$이므로 $l = k$이다. 따라서 $v = u$이다.

**(1)의 (iii).** $\sigma$가 $x$를 안정하게 정렬하고 $a < b$라 하자. $x(\sigma(a)) \le x(\sigma(b))$이고, 등호이면 $\sigma(a) < \sigma(b)$이므로 $\sigma(a) \prec_x \sigma(b)$이다. 거꾸로 $\langle \sigma(1), \dots, \sigma(n) \rangle$이 차례에 맞고 $a < b$이면 $\sigma(a) \prec_x \sigma(b)$이므로 $x(\sigma(a)) \le x(\sigma(b))$이고, 두 값이 같으면 $\sigma(a) < \sigma(b)$이다. 곧 $\sigma$는 안정하게 정렬한다. $P = \{1, \dots, n\}$에 (ii)를 쓰면 차례에 맞고 모든 자리가 나오는 열이 정확히 하나 있고, 그 길이는 $n$이며 항이 서로 다르므로 그 열은 순열이다.

**(1)의 (iv).** $y = x \circ \sigma$, $z = x \circ \sigma_x$로 두면 둘 다 정렬되어 있다. $v \in A$마다 $\sigma$는 $\{k : y(k) \le v\}$에서 $\{i : x(i) \le v\}$로의 전단사이고 $\sigma_x$는 $\{k : z(k) \le v\}$에서 같은 집합으로의 전단사이므로, [[number-of-elements-is-unique|원소의 개수]]의 (2)에 의해
$$
|\{k : y(k) \le v\}| = |\{k : z(k) \le v\}|
$$
이다. $y \ne z$라 하고 $y(k) \ne z(k)$인 $k$를 잡는다. $y(k) < z(k)$라 하자. $v = y(k)$로 두면, $j \le k$에서 $y(j) \le v$이므로 왼쪽은 $k$ 이상이다. $j \ge k$에서는 $v < z(k) \le z(j)$이므로 오른쪽은 $k - 1$ 이하이다. 이것은 모순이다. $z(k) < y(k)$일 때는 $v = z(k)$로 두고 $y$와 $z$의 구실을 바꾸면 같은 모순이 나온다. 따라서 $y = z$이다.

**(2).** (i) $\sigma$가 $x$를 정렬하면 (1)의 (iv)에 의해 모든 $k$에서 $x(\sigma(k)) = x(\sigma_x(k))$이고, $x$가 단사이므로 $\sigma = \sigma_x$이다. (ii) $x$가 단사이면 $j \prec_x i$는 $x(j) < x(i)$와 같은 말이다. (1)의 (ii)와 (iii)에 의해 $\rho(i)$, 곧 $\sigma_x(k) = i$인 $k$는 $1 + |\{j : x(j) < x(i)\}|$이다. $\langle \sigma_x(1), \dots, \sigma_x(n) \rangle$이 차례에 맞으므로, $\rho(i) < \rho(j)$이면 $i \prec_x j$, 곧 $x(i) < x(j)$이다. $\rho(i) < \rho(j)$가 아니면 $i = j$이거나 $\rho(j) < \rho(i)$이고, 그러면 $x(i) = x(j)$이거나 $x(j) < x(i)$이므로 $x(i) < x(j)$가 아니다. $\rho$도 단사이고 $\prec_\rho$와 $\prec_x$가 같은 관계이므로 (1)의 (iii)에 의해 $\sigma_\rho = \sigma_x$이다. (iii) $x \in S_n$이면 $x \circ x^{-1}$은 배열 $(1, 2, \dots, n)$이고 정렬되어 있다. (i)에 의해 $\sigma_x = x^{-1}$이다.
:::

## 예시와 반례

:::example[값이 되풀이되는 배열 5, 2, 8, 2, 9, 5]
자리마다 자기보다 먼저인 자리를 셉니다.

| 자리 $i$ | 값 | 먼저인 자리 | 설 곳 |
|---|---|---|---|
| $1$ | $5$ | $2, 4$ | $3$ |
| $2$ | $2$ | 없음 | $1$ |
| $3$ | $8$ | $1, 2, 4, 6$ | $5$ |
| $4$ | $2$ | $2$ | $2$ |
| $5$ | $9$ | $1, 2, 3, 4, 6$ | $6$ |
| $6$ | $5$ | $1, 2, 4$ | $4$ |

첫째에 설 자리가 $2$, 둘째가 $4$, 셋째가 $1$이므로 $\sigma_x = (2, 4, 1, 6, 3, 5)$이고, 값은 $2, 2, 5, 5, 8, 9$입니다. 순열 $(4, 2, 1, 6, 3, 5)$도 이 배열을 정렬하지만 $2$점짜리 두 장의 차례가 바뀌었으므로 안정하지 않습니다. 늘어놓인 값은 똑같습니다.
:::

:::example[안정한 정렬을 두 번 하기]
학생 넷의 (반, 점수)가 차례로 $(2, 7)$, $(1, 9)$, $(2, 4)$, $(1, 7)$입니다. 먼저 점수로 안정하게 정렬하면 $(2, 4)$, $(2, 7)$, $(1, 7)$, $(1, 9)$입니다. 이것을 다시 반으로 안정하게 정렬하면 $(1, 7)$, $(1, 9)$, $(2, 4)$, $(2, 7)$입니다. 반별로 모였고, 반 안에서는 첫 번째 정렬이 만든 점수의 차례가 그대로 남았습니다.
:::

:::counterexample[안정하지 않은 정렬로 두 번째 정렬을 하면]
위의 예에서 반으로 정렬할 때 안정하다는 조건을 지키지 않으면 $(1, 9)$, $(1, 7)$, $(2, 7)$, $(2, 4)$가 나와도 반으로는 정렬된 것입니다. 그러나 반 안의 점수의 차례는 사라졌습니다.
:::

## 확인 질문

:::check[값이 모두 같은 배열의 안정한 정렬은 무엇이고, 정렬하는 순열은 몇 개인가?]
값이 모두 같으면 $i \prec_x j$는 $i < j$와 같으므로 $\sigma_x$는 항등순열입니다. 어떤 순열로 늘어놓아도 값은 줄지 않으므로 $S_n$의 모든 순열이 정렬합니다. 정렬한 결과는 (1)의 (iv)대로 하나입니다.
:::

:::check[배열 (40, 7, 15, 22)의 순위 배열과 정렬하는 순열은?]
작은 쪽에서 세면 $40$은 넷째, $7$은 첫째, $15$는 둘째, $22$는 셋째이므로 순위 배열은 $\rho = (4, 1, 2, 3)$입니다. 정렬하는 순열은 그 역인 $(2, 3, 4, 1)$입니다. 실제로 $2, 3, 4, 1$번 자리의 값을 차례로 읽으면 $7, 15, 22, 40$입니다. 두 순열은 서로 다릅니다.
:::
