---
title: 차례로 넣은 탐색 나무와 퀵 정렬
title_en: Binary Search Trees Built by Insertion and Quicksort
aliases: [무작위 이진 탐색 나무, 나무 정렬, 깊이의 합, 안쪽 경로 길이, random binary search tree, tree sort, internal path length]
kind: theorem
field: computer-science
msc: ["68P05", "68P10", "68Q25"]
level: undergrad
summary: 서로 다른 값을 빈 이진 탐색 나무에 차례로 넣을 때 하는 비교의 횟수는 마디의 깊이의 합이고, 같은 배열을 퀵 정렬할 때의 비교의 횟수와 정확히 같다. 그래서 모든 차례에 대한 평균이 퀵 정렬의 평균과 같고, 값 하나를 찾을 때 살펴보는 마디의 수의 평균도 식으로 나온다.
requires: [binary-search-tree, binary-tree, size-and-height-of-a-binary-tree, sorting-problem, quicksort, quicksort-average, integer-logarithm, sum-over-a-finite-set, finite-sum-of-reals, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Random Binary Search Trees, latex/rbs.tex:7–74, 113–125; Quicksort, latex/sorting.tex:218–263; Discussion and Exercises, latex/binarytrees.tex:554–558"
    checked: original
    note: "출처는 무작위 순열의 차례로 넣어 만든 나무를 정하고 퀵 정렬과의 대응을 말로 적는다. 이 항목은 배열마다 비교의 횟수가 같다는 등식을 재귀로 증명하고, 평균은 확률의 말을 쓰지 않고 퀵 정렬의 평균에서 얻는다. (3)의 평균은 모든 꼬리표에 대한 평균이며, 출처는 값 하나마다 찾는 길의 길이의 기댓값을 적고(rbs.tex:113–125), 퀵 정렬 쪽에서는 그것을 모두 더해 비교의 횟수의 기댓값이 2n ln n + O(n) 이하임을 얻는다(sorting.tex:247–263). (4)의 개수 2^(n−1) 은 출처의 연습문제가 묻는 것이다. 반례 '정렬된 배열을 넣기'와 '차례가 달라도 나무는 같을 수 있다', 확인 질문 '꽉 찬 나무 $F_2$ 모양이 되도록 1부터 7까지를 넣는 차례를 하나 적고, 비교의 횟수를 구하시오.'는 출처의 첫머리(rbs.tex:10–47)에 있는 마디가 15개인 두 나무의 예와 같은 발상이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Binary Sort Tree Creation, src/S104.xml:89–129"
    checked: original
    note: "출처는 목록의 수를 차례로 넣어 나무를 만들고 중위 순회로 정렬된 목록을 얻는 방법을 예와 함께 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이진 탐색 나무와 찾기, 넣기, 마디를 살펴본다는 말은 [[binary-search-tree|이진 탐색 나무]]의 것, $T_0$, $T_1$, $\lambda_0$, $\lambda_1$은 [[binary-tree|이진 나무]]의 것, 높이 $\operatorname{ht}$는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 것이다. 배열과 정렬은 [[sorting-problem|배열과 정렬]]의 것, 퀵 정렬의 비교의 횟수 $Q(x)$는 [[quicksort|퀵 정렬]]의 것, 그 평균 $A_n$과 $h_n = \sum_{k=1}^{n} \frac{1}{k}$은 [[quicksort-average|퀵 정렬의 평균 비교 횟수]]의 것, $L$은 [[integer-logarithm|정수 로그]]이다.

$x$가 전순서집합의 값을 갖는 길이 $n \ge 0$인 배열이고 값이 서로 다르다고 하자. 빈 나무에 $x(1), x(2), \dots, x(n)$을 차례로 넣은 이진 탐색 나무를 $\operatorname{BST}(x)$로 쓴다. 이 나무를 만드는 동안 하는 비교의 횟수, 곧 넣을 때마다 살펴본 마디의 수를 모두 더한 것을 $C(x)$라 한다. $n \ge 1$일 때 $x(2), \dots, x(n)$ 가운데 $x(1)$보다 작은 값을 나온 차례대로 늘어놓은 배열을 $x^-$, 큰 값을 나온 차례대로 늘어놓은 배열을 $x^+$라 한다.

다음이 성립한다.

1. (모양) $n \ge 1$이면 $\operatorname{BST}(x) = (T, \lambda)$에서 $\lambda(\varepsilon) = x(1)$, $(T_0, \lambda_0) = \operatorname{BST}(x^-)$, $(T_1, \lambda_1) = \operatorname{BST}(x^+)$이다. $n \ge 0$인 모든 $x$에서 $\operatorname{BST}(x)$의 중위 순회의 꼬리표의 열은 $x$를 정렬한 배열이다.
2. (비교의 횟수) $\operatorname{BST}(x) = (T, \lambda)$라 하면
   $$
   C(x) = \sum_{u \in T} \operatorname{len}(u) = Q(x)
   $$
   이다.
3. (평균) $B$가 전순서집합의 원소 $n$개의 집합이라 하자.
   - (i) $B$의 원소를 한 번씩 늘어놓는 $n!$개의 배열 $x$에서 $C(x)$의 평균은 $A_n = 2(n + 1)h_n - 4n$이다.
   - (ii) $n \ge 1$이면, 이 배열 $x$와 $a \in B$의 $n! \cdot n$개의 쌍에서 $\operatorname{BST}(x)$에서 $a$를 찾을 때 살펴보는 마디의 수의 평균은
     $$
     1 + \frac{A_n}{n} = \frac{2(n + 1)}{n} h_n - 3
     $$
     이다.
4. (두 끝) $n \ge 1$이고 $T$가 $\operatorname{BST}(x)$의 마디 전체이면 $L(n) \le \operatorname{ht}(T) \le n - 1$이고
   $$
   \sum_{k=1}^{n} L(k) \le C(x) \le \frac{n(n - 1)}{2}
   $$
   이다. 오른쪽이 등호인 것은 정확히 $\operatorname{ht}(T) = n - 1$일 때이고, 정확히 $1 \le i \le n$인 모든 $i$에서 $x(i)$가 $x(i), x(i + 1), \dots, x(n)$ 가운데 가장 작거나 가장 클 때이다. (3)의 $n!$개의 배열 가운데 이런 것은 $2^{n-1}$개이다.
:::

:::english
Binary search trees, searching, inserting and examining a node are as in the entry on binary search trees; $T_0$, $T_1$, $\lambda_0$, $\lambda_1$ are as in the entry on binary trees; the height $\operatorname{ht}$ is as in the entry on height and number of nodes. Arrays and sorting are as in the entry on arrays and sorting, $Q(x)$ is the number of comparisons of quicksort, its average $A_n$ and $h_n = \sum_{k=1}^{n} \frac{1}{k}$ are as in the entry on the average of quicksort, and $L$ is the integer logarithm.

Let $x$ be an array of length $n \ge 0$ with distinct values in a totally ordered set. $\operatorname{BST}(x)$ is the binary search tree obtained by inserting $x(1), x(2), \dots, x(n)$ in this order into the empty tree. $C(x)$ is the number of comparisons made while building it, that is, the sum over all insertions of the number of nodes examined. For $n \ge 1$, $x^-$ is the array of those values among $x(2), \dots, x(n)$ that are less than $x(1)$, and $x^+$ the array of those that are greater, both in their original order.

1. If $n \ge 1$ and $\operatorname{BST}(x) = (T, \lambda)$, then $\lambda(\varepsilon) = x(1)$, $(T_0, \lambda_0) = \operatorname{BST}(x^-)$ and $(T_1, \lambda_1) = \operatorname{BST}(x^+)$. For every $x$ with $n \ge 0$, the label sequence of the inorder of $\operatorname{BST}(x)$ is the sorted array of $x$.
2. If $\operatorname{BST}(x) = (T, \lambda)$, then $C(x) = \sum_{u \in T} \operatorname{len}(u) = Q(x)$.
3. Let $B$ be a set of $n$ elements of a totally ordered set. (i) The average of $C(x)$ over the $n!$ arrays $x$ listing each element of $B$ once is $A_n = 2(n + 1)h_n - 4n$. (ii) If $n \ge 1$, the average, over the $n! \cdot n$ pairs of such an array $x$ and an element $a \in B$, of the number of nodes examined when searching for $a$ in $\operatorname{BST}(x)$ is $1 + \frac{A_n}{n} = \frac{2(n + 1)}{n} h_n - 3$.
4. Let $n \ge 1$ and let $T$ be the set of nodes of $\operatorname{BST}(x)$. Then $L(n) \le \operatorname{ht}(T) \le n - 1$ and $\sum_{k=1}^{n} L(k) \le C(x) \le \frac{n(n - 1)}{2}$. Equality holds on the right if and only if $\operatorname{ht}(T) = n - 1$, and if and only if for every $i$ with $1 \le i \le n$ the value $x(i)$ is the least or the greatest of $x(i), x(i + 1), \dots, x(n)$. Of the $n!$ arrays in (3), exactly $2^{n-1}$ have this property.
:::

## 직관

값을 하나씩 나무에 넣는 일과 퀵 정렬은 전혀 다른 방법처럼 보입니다. 그런데 배열 $(5, 2, 8, 1, 9, 3)$을 놓고 해 보면 같은 비교를 다른 차례로 하고 있습니다. 퀵 정렬은 $5$를 축으로 삼아 나머지 다섯 개를 한꺼번에 $5$와 견주고, 그다음 작은 것들끼리 $2$와 견줍니다. 나무에 넣을 때는 $5$가 뿌리가 되고, 나머지는 저마다 들어올 때 먼저 $5$와 견준 다음 왼쪽으로 간 것만 $2$와 견줍니다. 축이 곧 뿌리이고, 축으로 나눈 두 무리가 두 부분나무입니다.

그래서 퀵 정렬에서 증명한 것이 모두 나무로 옮겨집니다. 이미 정렬된 차례로 넣으면 외줄로 늘어진 나무가 되어 가장 나쁘고, 모든 차례를 고르게 평균하면 비교는 $2nL(n)$번을 넘지 않습니다. 찾기도 마찬가지입니다. 깊이가 $d$인 마디의 값을 찾으면 $d + 1$개를 살펴보므로, 깊이의 평균에 $1$을 더하면 찾기의 평균입니다.

값이 천 개이면 $h_{1000}$은 약 $7.485$이므로 평균은 약 $12.0$개입니다. 가장 납작한 나무에서도 어떤 값은 $L(1000) + 1 = 10$개를 살펴보아야 하니, 아무 손질을 하지 않아도 평균은 꽤 좋습니다. 다만 이것은 모든 차례를 고르게 본 평균입니다. 실제로 들어오는 값이 거의 정렬되어 있으면 이 평균은 아무것도 보장하지 않습니다. 나무의 높이의 평균은 여기서 다루지 않습니다.

:::figure{name="random-insertion-and-path-length" alt="위에는 배열 (2, 5, 1, 3, 4)를 차례로 넣은 이진 탐색 나무가 깊이를 나타내는 가로선 위에 그려져 있고, 깊이의 합은 7, 높이는 3이다. 아래에는 깊이의 합이 6, 7, 8, 9, 10인 배열이 40, 32, 24, 8, 16개라는 막대그래프와 평균 7.4를 나타내는 세로 점선이 있다."}
$1, \dots, 5$를 늘어놓는 배열 $120$개에 사전의 차례로 번호를 매기고, 고른 배열을 차례로 넣은 나무입니다. 아래의 막대는 깊이의 합 $C(x)$마다 그런 배열의 개수이고, 주황이 지금의 배열이 속한 곳입니다. 평균은 (3)의 $A_5 = 7.4$입니다. 번호를 바꾸어 보면 깊이의 합이 가장 큰 $10$일 때는 언제나 외줄로 늘어진 높이 $4$인 나무이고, 그런 배열은 (4)대로 $2^4 = 16$개입니다.
:::

## 증명

:::idea
첫 값이 뿌리가 되고, 그 뒤의 값은 저마다 한쪽 부분나무에만 들어간다. 그래서 나무도 비교의 횟수도 퀵 정렬과 같은 재귀를 따른다.
:::

:::hint
(4)의 등호: 마디를 깊이가 작은 것부터 늘어놓으면 $i$번째 마디의 깊이는 $i - 1$ 이하이다. 왜 그런가?
:::

:::proof
**(1).** 빈 나무에 $x(1)$을 넣으면 $\varepsilon$이 꼬리표 $x(1)$인 마디가 된다. 넣기는 이미 있는 마디와 꼬리표를 바꾸지 않으므로 뿌리의 꼬리표는 끝까지 $x(1)$이다. 비지 않은 이진 탐색 나무 $(S, \mu)$에 $a < \mu(\varepsilon)$인 $a$를 넣는다고 하자. 찾기는 $\varepsilon$을 살펴본 뒤 $0$으로 가고, 그 뒤로 $0v$에 있는 것은 $(S_0, \mu_0)$에서 $a$를 찾는 일이 $v$에 있는 것과 같다. 그러므로 새 나무의 왼쪽 부분나무는 $(S_0, \mu_0)$에 $a$를 넣은 것이고 오른쪽 부분나무는 그대로이다. $\mu(\varepsilon) < a$이면 왼쪽과 오른쪽을 바꾼 말이 성립한다. $x(2), \dots, x(n)$을 차례로 넣는 동안 왼쪽 부분나무에는 $x^-$의 값이, 오른쪽 부분나무에는 $x^+$의 값이 차례대로 들어간다. 중위 순회의 꼬리표의 열은 [[binary-search-tree|이진 탐색 나무]]의 (1)에 의해 $x$의 값을 커지는 차례로 늘어놓은 것이다.

**(2).** $a$를 넣을 때 살펴보는 마디의 수는 새로 생기는 마디 $v$의 길이 $\operatorname{len}(v)$이다(같은 항목의 (2)의 (ii)와 (3)). 마디는 한 번 생기면 그대로이므로 $C(x) = \sum_{u \in T} \operatorname{len}(u)$이다.

이 합을 $D(T)$로 쓰고 $D(T) = Q(x)$를 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $n \le 1$이면 둘 다 $0$이다. $n \ge 2$라 하자. $T = \{\varepsilon\} \cup 0T_0 \cup 1T_1$이고 $\operatorname{len}(bv) = 1 + \operatorname{len}(v)$이므로
$$
\begin{aligned}
D(T) &= |T_0| + D(T_0) \\
&\quad + |T_1| + D(T_1) \\
&= n - 1 + D(T_0) + D(T_1)
\end{aligned}
$$
이다. (1)과 귀납 가정에 의해 $D(T_0) = Q(x^-)$, $D(T_1) = Q(x^+)$이다. 한편 퀵 정렬은 $u = \langle 1, \dots, n \rangle$을 축 $1$과 $u^-$, $u^+$로 나누고 $Q(x) = n - 1 + Q(u^-) + Q(u^+)$이다. $x^-$의 $i$번째 값은 $x(u^-(i))$이므로 [[quicksort|퀵 정렬]]의 (4)를 $f(i) = u^-(i)$와 배열 $x^-$에 쓰면 $Q(u^-) = Q(x^-)$이다. $x$의 값이 서로 다르므로 $u^+$는 $x(1)$보다 큰 값의 자리의 열이고 $Q(u^+) = Q(x^+)$이다. 따라서 $D(T) = Q(x)$이다.

**(3).** (i) (2)와 [[quicksort-average|퀵 정렬의 평균 비교 횟수]]의 (4), (2)이다. (ii) 배열 $x$를 고정하면 $B$의 원소를 하나씩 찾을 때 살펴보는 마디의 수의 합은 $\sum_{u \in T} (\operatorname{len}(u) + 1) = C(x) + n$이다(이진 탐색 나무의 (2)의 (i)). $n!$개의 배열에서 평균하면 $A_n + n$이고, 이것을 $n$으로 나누면 된다. $A_n = 2(n + 1)h_n - 4n$을 넣으면 오른쪽 식이다.

**(4).** 높이의 부등식은 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 (2)이고, $C(x) = Q(x)$의 두 부등식은 퀵 정렬의 (3)과 (2)이다.

*등호와 높이.* 마디를 깊이가 줄지 않게 늘어놓아 깊이를 $d_1 \le d_2 \le \dots \le d_n$이라 하자. $i$번째 마디에는 자신보다 깊이가 작은 조상이 $d_i$개 있고 이들은 모두 앞에 나오므로 $d_i \le i - 1$이다. $0 + 1 + \cdots + (n - 1) = \frac{n(n - 1)}{2}$이므로, $C(x)$가 이 값이면 모든 $i$에서 $d_i = i - 1$이고 $\operatorname{ht}(T) = d_n = n - 1$이다. 거꾸로 $\operatorname{ht}(T) = n - 1$이면 깊이가 $n - 1$인 마디의 조상 $n$개가 마디 전체이고 깊이는 $0, 1, \dots, n - 1$이 하나씩이다.

*배열의 모양과 개수.* $n$에 대한 [[mathematical-induction|귀납법]]이다. $n = 1$이면 $\operatorname{ht}(T) = 0$이고 조건은 늘 성립하며 배열은 $1 = 2^0$개이다. $n \ge 2$라 하자. $\operatorname{ht}(T) = 1 + \max\{\operatorname{ht}(T_0), \operatorname{ht}(T_1)\}$이고 $\operatorname{ht}(T_b) \le |T_b| - 1$이므로, $\operatorname{ht}(T) = n - 1$인 것은 정확히 한쪽 부분나무가 비고 다른 쪽이 마디 $n - 1$개에 높이 $n - 2$일 때이다. (1)에 의해 이것은 $x(1)$이 가장 작거나 가장 크고, 나머지 배열 $(x(2), \dots, x(n))$이 만드는 나무의 높이가 $n - 2$라는 것이다. 나머지에 귀납 가정을 쓰면 조건이 나온다. $x(1)$을 고르는 방법은 두 가지이고($n \ge 2$이므로 가장 작은 값과 가장 큰 값이 다르다) 그때마다 나머지를 늘어놓는 방법은 $2^{n-2}$가지이므로 모두 $2^{n-1}$개이다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)을 차례로 넣기]
| 넣는 값 | 살펴본 값 | 새 마디 | 비교 |
|---|---|---|---|
| $5$ | 없음 | $\varepsilon$ | $0$ |
| $2$ | $5$ | $0$ | $1$ |
| $8$ | $5$ | $1$ | $1$ |
| $1$ | $5, 2$ | $00$ | $2$ |
| $9$ | $5, 8$ | $11$ | $2$ |
| $3$ | $5, 2$ | $01$ | $2$ |

비교는 모두 $8$번입니다. 퀵 정렬을 하면 축 $5$로 $5$번, $(2, 1, 3)$에서 축 $2$로 $2$번, $(8, 9)$에서 축 $8$로 $1$번, 역시 $8$번입니다. 중위 순회를 읽으면 $1, 2, 3, 5, 8, 9$입니다.
:::

:::example[세 값을 넣는 여섯 가지 차례]
| 배열 | 마디 | 깊이의 합 |
|---|---|---|
| $(1, 2, 3)$ | $\varepsilon, 1, 11$ | $3$ |
| $(1, 3, 2)$ | $\varepsilon, 1, 10$ | $3$ |
| $(2, 1, 3)$ | $\varepsilon, 0, 1$ | $2$ |
| $(2, 3, 1)$ | $\varepsilon, 0, 1$ | $2$ |
| $(3, 1, 2)$ | $\varepsilon, 0, 01$ | $3$ |
| $(3, 2, 1)$ | $\varepsilon, 0, 00$ | $3$ |

평균은 $\frac{16}{6} = \frac{8}{3}$이고, 식으로는 $2 \cdot 4 \cdot \frac{11}{6} - 12 = \frac{8}{3}$입니다. 깊이의 합이 가장 큰 $3$인 배열은 $2^2 = 4$개입니다.
:::

:::counterexample[차례가 달라도 나무는 같을 수 있다]
$(2, 1, 3)$과 $(2, 3, 1)$은 같은 나무를 만듭니다. 그래서 차례를 고르게 평균하는 것과 나무의 모양을 고르게 평균하는 것은 다릅니다. 마디가 셋인 나무 다섯 개의 깊이의 합은 $3, 3, 2, 3, 3$이어서 모양으로 평균하면 $\frac{14}{5}$이고, $\frac{8}{3}$보다 큽니다.
:::

:::counterexample[정렬된 배열을 넣기]
$(1, 2, \dots, n)$을 차례로 넣으면 오른쪽 자식만 있는 높이 $n - 1$인 나무가 됩니다. 값이 천 개이면 비교를 $499500$번 하고, $1000$을 찾으려면 천 개를 모두 살펴봅니다. 평균이 좋다는 (3)은 이 배열에 대해 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[꽉 찬 나무 $F_2$ 모양이 되도록 1부터 7까지를 넣는 차례를 하나 적고, 비교의 횟수를 구하시오.]
뿌리가 가운데 값 $4$, 그 자식이 $2$와 $6$이면 되므로 $(4, 2, 6, 1, 3, 5, 7)$이 한 예입니다. 비교는 깊이의 합 $0 + 1 \cdot 2 + 2 \cdot 4 = 10$번이고, (4)의 왼쪽 값 $\sum_{k=1}^{7} L(k) = 0 + 1 + 1 + 2 + 2 + 2 + 2 = 10$과 같습니다.
:::

:::check[$B = \{1, 2\}$일 때 (3)의 (ii)를 직접 세어 확인하시오.]
배열은 $(1, 2)$와 $(2, 1)$이고, 어느 쪽이든 첫 값을 찾으면 $1$개, 둘째 값을 찾으면 $2$개를 살펴봅니다. 평균은 $\frac{3}{2}$입니다. 식은 $\frac{2 \cdot 3}{2} \cdot \frac{3}{2} - 3 = \frac{3}{2}$입니다.
:::
