---
title: 힙
title_en: Binary Heaps
aliases: [이진 힙, 최소 힙, 우선순위 큐, 힙 만들기, 내리기, 올리기, binary heap, min-heap, priority queue, heapify, sift down, trickle down, sift up]
kind: theorem
field: computer-science
msc: ["68P05", "68P10"]
level: undergrad
summary: 배열의 자리 i 아래에 자리 2i 와 2i + 1 을 달아 이진 나무로 보고, 부모의 값이 자식의 값보다 크지 않은 배열을 힙이라 한다. 가장 작은 값은 늘 맨 앞에 있다. 가장 작은 값을 꺼내거나 새 값을 넣는 데에는 높이에 비례하는 비교면 되고, 힙을 처음 만드는 데에는 값의 개수의 두 배보다 적은 비교면 된다는 것을 증명한다.
requires: [binary-tree, size-and-height-of-a-binary-tree, sorting-problem, algorithm-and-step-count, integer-logarithm, floor-function, division-theorem, finite-sum-of-reals, sum-over-a-finite-set, partial-order, asymptotic-notation, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "BinaryHeap: An Implicit Binary Tree, latex/heaps.tex:21–142; Heap-sort, latex/sorting.tex:317–351, 358–373; Discussion and Exercises, latex/heaps.tex:300–307, 396–399, latex/sorting.tex:652–654"
    checked: original
    note: "힙의 정의와 넣기, 꺼내기, 아래에서부터 만들기는 출처의 것이다. 출처는 자리를 0 부터 세어 i 의 자식이 2i + 1 과 2i + 2 이고, 넣기와 꺼내기의 비용을 O 표기로 적는다. 꺼내기의 비교가 2log(n − i)번 이하라는 것은 힙 정렬의 증명(sorting.tex:363–365)에 있다. 이 항목은 자리를 1 부터 세고, 비교의 횟수를 상수까지 적으며, 중간 상태가 만족하는 조건을 불변식으로 적어 증명한다. 만들기의 횟수를 출처는 무한급수로 어림하고, 이 항목은 유한 합 2⌊n/2⌋ + 2⌊n/4⌋ + ... 으로 누른다. 확인 질문 '값을 하나씩 넣어서 힙을 만들면 비교가 몇 번까지 필요할 수 있는가? 값 $n, n - 1, \\dots, 1$을 차례로 넣는 경우를 세시오.'는 하나씩 넣는 것보다 아래에서부터 만드는 것이 낫다는 sorting.tex:318–334 의 비교와, '힙 $(x(1), \\dots, x(7))$의 값이 서로 다를 때, 셋째로 작은 값이 있을 수 있는 자리를 모두 찾으시오.'는 둘째로 작은 값을 찾는 연습문제(heaps.tex:396–399)와 같은 발상이다. 역사 서술은 heaps.tex:302–307 을 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열과 자리, 값, 비교는 [[sorting-problem|배열과 정렬]]의 것, 이진 나무와 조상, 자손, 앞부분은 [[binary-tree|이진 나무]]의 것, 높이 $\operatorname{ht}$는 [[size-and-height-of-a-binary-tree|이진 나무의 높이와 마디의 수]]의 것, $L$은 [[integer-logarithm|정수 로그]], 바닥 $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]의 것이다. $x$는 전순서집합 $(A, \le)$의 값을 갖는 길이 $n \ge 0$인 배열이다.

**자리를 나무로 보기.** $0$과 $1$의 열 $u$에 번호 $\nu(u)$를 $\nu(\varepsilon) = 1$, $\nu(u0) = 2\nu(u)$, $\nu(u1) = 2\nu(u) + 1$로 정한다. $H_n = \{u : \nu(u) \le n\}$으로 쓴다. 자리 $i$에 대하여 $2i$와 $2i + 1$ 가운데 $n$ 이하인 것을 $i$의 **자식**이라 하고, $i \ge 2$이면 $\lfloor i/2 \rfloor$를 $i$의 **부모**라 한다. $\nu(u) = i$, $\nu(v) = j$일 때 $u$가 $v$의 앞부분이면, 그리고 그럴 때만 자리 $j$를 자리 $i$의 **자손**, $i$를 $j$의 **조상**이라 한다.

**힙.** $x$가 **힙**(heap)인 것은 정확히 $2 \le j \le n$인 모든 자리 $j$에서 $x(\lfloor j/2 \rfloor) \le x(j)$일 때이다. $x$가 **자리 $i$ 아래에서 힙**이라는 것은 정확히 $i$의 자손이고 $i$가 아닌 모든 자리 $j$에서 $x(\lfloor j/2 \rfloor) \le x(j)$라는 것이다.

**내리기.** 자리 $i$에서 시작하는 내리기는 배열과 자리 $j$의 쌍을 상태로 하고 $j = i$에서 시작한다. $j$에 자식이 없으면 끝낸다. 자식이 하나이면 $k = 2j$로 둔다. 자식이 둘이면 두 자식의 값을 견주어 자리 $2j + 1$의 값이 자리 $2j$의 값보다 작으면 $k = 2j + 1$, 아니면 $k = 2j$로 둔다. 그리고 자리 $k$의 값이 자리 $j$의 값보다 작은지 견주어, 작으면 두 값을 맞바꾸고 $j$를 $k$로 바꾸어 되풀이하며, 아니면 끝낸다.

**네 가지 일.**
- **만들기**: $i = \lfloor n/2 \rfloor, \lfloor n/2 \rfloor - 1, \dots, 1$의 차례로 자리 $i$에서 내리기를 한다($n \le 1$이면 아무것도 하지 않는다).
- **꺼내기**($n \ge 1$): 자리 $1$의 값을 꺼낸다. 자리 $n$의 값을 자리 $1$에 적고 길이를 $n - 1$로 줄인 뒤, $n \ge 2$이면 자리 $1$에서 내리기를 한다.
- **넣기**: 길이를 $n + 1$로 늘리고 자리 $n + 1$에 새 값 $a \in A$를 적은 뒤, 자리 $j = n + 1$에서 시작하는 **올리기**를 한다. 올리기는 $j = 1$이면 끝낸다. $j \ge 2$이면 자리 $j$의 값이 부모 $\lfloor j/2 \rfloor$의 값보다 작은지 견주어, 작으면 두 값을 맞바꾸고 $j$를 $\lfloor j/2 \rfloor$로 바꾸어 되풀이하며, 아니면 끝낸다.

다음이 성립한다.

1. (자리의 나무)
   - (i) $\nu$는 $0$과 $1$의 열 전체에서 $1$ 이상인 정수 전체로의 전단사이고 $\operatorname{len}(u) = L(\nu(u))$이다. $H_n$은 마디가 $n$개인 이진 나무이고, $n \ge 1$이면 높이가 $L(n)$이다.
   - (ii) $1 \le i \le n$이고 $\nu(u) = i$이면 $\operatorname{ht}((H_n)_u) = L(\lfloor n/i \rfloor)$이다.
   - (iii) $x$가 자리 $i$ 아래에서 힙이면 $i$의 모든 자손 $j$에서 $x(i) \le x(j)$이다. 특히 $n \ge 1$이고 $x$가 힙이면 $x(1)$은 모든 값 가운데 가장 작다.
2. (내리기) $1 \le i \le n$이고 $x$가 $i$의 모든 자식 아래에서 힙이라 하자. 자리 $i$에서의 내리기는 멈추고, 끝난 배열은 자리 $i$ 아래에서 힙이다. 값은 $i$의 자손인 자리들 사이에서만 자리를 바꾸고, 비교는 $2L(\lfloor n/i \rfloor)$번 이하이다.
3. (만들기) 어떤 배열 $x$에서 시작해도 만들기가 끝난 배열은 $x$의 값의 자리를 바꾼 힙이다. $n \ge 1$이면 비교의 횟수는
   $$
   \begin{aligned}
   2\sum_{i=1}^{n} L\Bigl(\Bigl\lfloor \frac{n}{i} \Bigr\rfloor\Bigr) &= 2\sum_{k=1}^{L(n)} \Bigl\lfloor \frac{n}{2^k} \Bigr\rfloor \\
   &\le 2(n - 1)
   \end{aligned}
   $$
   이하이다($L(n) = 0$이면 오른쪽 합은 $0$이다).
4. (꺼내기) $n \ge 1$이고 $x$가 힙이면, 꺼낸 값은 가장 작은 값이고 남은 길이 $n - 1$인 배열은 나머지 값으로 된 힙이다. 비교는 $n \ge 2$이면 $2L(n - 1)$번 이하이고 $n = 1$이면 $0$번이다.
5. (넣기) $x$가 힙이고 $a \in A$이면, 넣은 뒤의 길이 $n + 1$인 배열은 $x$의 값과 $a$로 된 힙이다. 비교는 $L(n + 1)$번 이하이다.

만들기의 비교의 횟수는 $O(n)$이고, 꺼내기와 넣기의 것은 $O(L(n))$이다($n \ge 2$, [[asymptotic-notation|큰 O, Ω, Θ]]).
:::

:::english
Arrays, positions, values and comparisons are as in the entry on arrays and sorting; binary trees, ancestors, descendants and prefixes are as in the entry on binary trees; the height $\operatorname{ht}$ is as in the entry on height and number of nodes; $L$ is the integer logarithm and $\lfloor \cdot \rfloor$ the floor function. Let $x$ be an array of length $n \ge 0$ with values in a totally ordered set $(A, \le)$.

**Positions as a tree.** Give each sequence $u$ of $0$s and $1$s the number $\nu(u)$ defined by $\nu(\varepsilon) = 1$, $\nu(u0) = 2\nu(u)$, $\nu(u1) = 2\nu(u) + 1$, and put $H_n = \{u : \nu(u) \le n\}$. The **children** of a position $i$ are those of $2i$, $2i + 1$ that are at most $n$, and for $i \ge 2$ the **parent** of $i$ is $\lfloor i/2 \rfloor$. If $\nu(u) = i$ and $\nu(v) = j$, then $j$ is a **descendant** of $i$, and $i$ an **ancestor** of $j$, if and only if $u$ is a prefix of $v$.

**Heaps.** $x$ is a **heap** if and only if $x(\lfloor j/2 \rfloor) \le x(j)$ for all positions $j$ with $2 \le j \le n$. It is a **heap below position $i$** if and only if $x(\lfloor j/2 \rfloor) \le x(j)$ for every descendant $j$ of $i$ other than $i$.

**Sifting down** from position $i$ has as states pairs of an array and a position $j$, and starts with $j = i$. If $j$ has no child, stop. If $j$ has one child, let $k = 2j$. If $j$ has two children, compare their values and let $k = 2j + 1$ if the value at $2j + 1$ is less than the value at $2j$, and $k = 2j$ otherwise. Then compare the value at $k$ with the value at $j$; if it is less, exchange the two values, replace $j$ by $k$ and repeat; otherwise stop.

**Four operations.** *Building*: sift down from $i = \lfloor n/2 \rfloor, \lfloor n/2 \rfloor - 1, \dots, 1$ in this order (nothing is done if $n \le 1$). *Removing* ($n \ge 1$): take out the value at position $1$, write the value at position $n$ into position $1$, shorten the length to $n - 1$, and, if $n \ge 2$, sift down from position $1$. *Adding*: extend the length to $n + 1$, write a new value $a \in A$ into position $n + 1$, and **sift up** from $j = n + 1$: if $j = 1$, stop; if $j \ge 2$, compare the value at $j$ with the value at its parent $\lfloor j/2 \rfloor$; if it is less, exchange the two values, replace $j$ by $\lfloor j/2 \rfloor$ and repeat; otherwise stop.

1. (i) $\nu$ is a bijection from all sequences of $0$s and $1$s to the integers $\ge 1$, and $\operatorname{len}(u) = L(\nu(u))$. $H_n$ is a binary tree with $n$ nodes, of height $L(n)$ if $n \ge 1$. (ii) If $1 \le i \le n$ and $\nu(u) = i$, then $\operatorname{ht}((H_n)_u) = L(\lfloor n/i \rfloor)$. (iii) If $x$ is a heap below position $i$, then $x(i) \le x(j)$ for every descendant $j$ of $i$. In particular, if $n \ge 1$ and $x$ is a heap, $x(1)$ is the least of all values.
2. Let $1 \le i \le n$ and let $x$ be a heap below every child of $i$. Sifting down from $i$ stops, and the final array is a heap below $i$. Values are only moved among the positions that are descendants of $i$, and at most $2L(\lfloor n/i \rfloor)$ comparisons are made.
3. Starting from any array $x$, building ends with a heap that is a rearrangement of the values of $x$. If $n \ge 1$, the number of comparisons is at most $2\sum_{i=1}^{n} L(\lfloor n/i \rfloor) = 2\sum_{k=1}^{L(n)} \lfloor n/2^k \rfloor \le 2(n - 1)$ (the second sum is $0$ if $L(n) = 0$).
4. If $n \ge 1$ and $x$ is a heap, the value removed is the least value, and the remaining array of length $n - 1$ is a heap consisting of the other values. At most $2L(n - 1)$ comparisons are made if $n \ge 2$, and none if $n = 1$.
5. If $x$ is a heap and $a \in A$, the array of length $n + 1$ after adding $a$ is a heap consisting of the values of $x$ and $a$. At most $L(n + 1)$ comparisons are made.

The number of comparisons is $O(n)$ for building and $O(L(n))$ for removing and adding ($n \ge 2$).
:::

## 직관

할 일이 계속 들어오고, 그때마다 가장 급한 일부터 꺼내 처리한다고 합시다. 정렬된 목록을 들고 있으면 꺼내기는 쉽지만 새 일을 끼워 넣을 때 뒤를 모두 밀어야 합니다. 들어온 대로 쌓아 두면 넣기는 쉽지만 꺼낼 때마다 전부 훑어야 합니다. 힙은 그 사이입니다. 완전히 정렬하지 않고, "윗사람은 아랫사람보다 급하다"만 지킵니다.

나무는 머릿속에만 있고 실제로 적는 것은 배열입니다. 자리 $1$이 뿌리이고, 자리 $i$의 자식은 자리 $2i$와 $2i + 1$입니다. 자리를 위에서부터 한 줄씩, 왼쪽에서 오른쪽으로 읽은 번호입니다. 마디의 이름 앞에 $1$을 붙여 이진법으로 읽어도 같은 번호가 됩니다. $01$은 $101$이 되어 자리 $5$입니다. 그래서 나무를 그리는 데 따로 적어 둘 것이 없고, 나무는 늘 가장 납작합니다.

규칙이 한 군데에서 깨졌을 때 고치는 법은 두 가지입니다. 위에 너무 큰 값이 앉아 있으면 두 자식 가운데 작은 쪽과 바꾸며 내려보냅니다. 작은 쪽을 올려야 형제와도 차례가 맞습니다. 아래에 너무 작은 값이 들어왔으면 부모와 바꾸며 올려보냅니다. 어느 쪽이든 한 줄로만 움직이므로 높이만큼만 일합니다.

만들기가 $nL(n)$이 아니라 $2n$보다 적은 비교로 끝나는 까닭은, 내려갈 길이 긴 자리가 드물기 때문입니다. 값이 천 개이면 그 절반은 자식이 없어 할 일이 없고, 사분의 일은 한 칸, 팔분의 일은 두 칸만 내려가면 됩니다. 아홉 칸을 내려갈 수도 있는 것은 뿌리 하나뿐입니다.

:::figure{name="binary-heap" alt="위에는 자리 1부터 6까지의 나무, 아래에는 같은 값 5, 1, 3, 2, 9, 8의 배열이 있다. 방금 맞바꾼 자리 2와 4가 주황으로 칠해져 있고, 부모가 더 큰 자리 1과 2, 1과 3 사이의 변은 주황 점선이다."}
아래 첫 예시의 배열 $(5, 2, 8, 1, 9, 3)$에서 마지막 값을 바꿀 수 있게 하고 만들기를 한 것입니다. 나무와 배열은 같은 것이고, 마디 옆의 작은 수가 자리입니다. 걸음 하나는 내리기에서 자식과 견주어 맞바꾸거나 그만두는 일 한 번이고, 방금 맞바꾼 두 자리를 주황으로 칠했습니다. 주황 점선은 부모의 값이 자식의 값보다 큰 곳입니다. $i = 3, 2, 1$의 차례로 내리면 점선이 모두 사라집니다.
:::

## 증명

:::idea
내리기와 올리기의 중간 상태에서는 꼭 한 자리 $j$ 둘레에서만 규칙이 깨져 있다. 그 자리의 부모와 자식 사이의 부등식까지 함께 적어 두면 한 걸음마다 지켜지는 조건이 된다.
:::

:::hint
내리는 중에 자리 $j$를 건너뛰고 부모와 자식을 견주면 어떤가? 곧 $x(\lfloor j/2 \rfloor)$와 $j$의 자식의 값 사이에 무엇이 성립하는가?
:::

:::hint
(3)의 합은 $2^k i \le n$이고 $k \ge 1$인 쌍 $(i, k)$의 개수이다.
:::

:::proof
**(1).** (i) $2$ 이상인 정수 $j$는 $j = 2m + b$, $m \ge 1$, $b \in \{0, 1\}$로 한 가지로 적히고 $m = \lfloor j/2 \rfloor$이다([[division-theorem|나눗셈 정리]]). $\nu(u) \ge 1$이므로 $\nu(ub) = 2\nu(u) + b \ge 2$이다. 따라서 $\nu(v) = 1$인 것은 $v = \varepsilon$뿐이고, $j \ge 2$에서 $\nu(v) = j$인 것은 정확히 $v = ub$, $\nu(u) = m$일 때이다. $j$에 대한 [[strong-induction|강한 귀납법]]으로 $\nu(v) = j$인 $v$가 정확히 하나 있다. 또 $L(j) = L(\lfloor j/2 \rfloor) + 1$이므로([[integer-logarithm|정수 로그]]의 (2)) 같은 귀납법으로 $\operatorname{len}(v) = L(\nu(v))$이다. $\nu(ub) \le n$이면 $\nu(u) \le n$이므로 $H_n$은 이진 나무이고 마디는 $n$개이다. $L$은 줄지 않으므로(정수 로그의 (1)) $n \ge 1$이면 가장 긴 마디의 길이는 $L(n)$이다.

(ii) $\nu(uw)$는 $\operatorname{len}(w) = k$일 때 $2^k i$ 이상이고, $w$가 $0$만으로 되어 있으면 $2^k i$이다($k$에 대한 귀납법). 그러므로 $(H_n)_u$에 길이 $k$인 마디가 있는 것은 정확히 $2^k i \le n$일 때이고, 이것은 $2^k \le \lfloor n/i \rfloor$([[floor-function|바닥 함수]]의 (1)), 곧 $k \le L(\lfloor n/i \rfloor)$이다.

(iii) $i$에서 $j$로 부모와 자식 사이의 부등식을 이으면 된다.

**(2).** 중간 상태의 배열을 $y$, 자리를 $j$라 하자. 다음 두 조건이 늘 성립한다.

(가) $i$의 자손이고 $i$가 아닌 자리 $m$의 부모가 $j$가 아니면 $y(\lfloor m/2 \rfloor) \le y(m)$이다.

(나) $j \ne i$이면 $j$의 자식 $m$마다 $y(\lfloor j/2 \rfloor) \le y(m)$이다.

처음에는 $j = i$이고, 부모가 $i$가 아닌 자손은 $i$의 어떤 자식의 자손이고 그 자식과 다르므로 가정에 의해 (가)가 성립한다. 한 걸음에 $j$와 그 자식 $k$의 값을 맞바꾼다고 하고 새 배열을 $y'$이라 하자. $y'(j) = y(k) < y(j) = y'(k)$이고, $j$의 다른 자식 $m$이 있으면 $k$를 고른 방법에 의해 $y(k) \le y(m)$이다.

새 자리 $k$에서 (가): 부모가 $k$가 아닌 $m$을 본다. $m = k$이면 $y'(j) < y'(k)$이다. $m$이 $j$의 다른 자식이면 $y'(j) = y(k) \le y(m) = y'(m)$이다. $m = j \ne i$이면 (나)를 자식 $k$에 써서 $y'(\lfloor j/2 \rfloor) = y(\lfloor j/2 \rfloor) \le y(k) = y'(j)$이다. 나머지 $m$은 $m$도 그 부모도 $j$, $k$가 아니므로 값이 그대로이고 (가)에서 나온다. (나): $k$의 자식 $m$에서 $y'(j) = y(k) \le y(m) = y'(m)$이다. 부모 $k$가 $j$가 아니므로 (가)를 쓴 것이다.

걸음마다 $j$는 그 자식으로 바뀌므로 언젠가 멈춘다. 멈출 때 $j$에 자식이 없거나 $y(j) \le y(k)$이다. 뒤의 경우 $k$의 값은 자식들의 값 가운데 가장 작으므로 $j$의 모든 자식 $m$에서 $y(j) \le y(m)$이다. (가)와 합치면 $y$는 자리 $i$ 아래에서 힙이다. 맞바꾼 자리는 모두 $i$의 자손이다.

비교는 $j$에 자식이 있을 때만 하고 한 자리에서 많아야 두 번이다. $i$에서 $t$칸 내려온 자리 $j$에 자식이 있으면 $t + 1 \le \operatorname{ht}((H_n)_u) = L(\lfloor n/i \rfloor)$이다($\nu(u) = i$). 그런 $t$는 $0$부터 많아야 $L(\lfloor n/i \rfloor)$개이므로 비교는 $2L(\lfloor n/i \rfloor)$번 이하이다.

**(3).** 정수 $i \ge 1$에 대하여 다음 조건을 $P_i$라 하자: $\lfloor m/2 \rfloor \ge i$인 모든 자리 $m$에서 $y(\lfloor m/2 \rfloor) \le y(m)$이다. $i = \lfloor n/2 \rfloor + 1$이면 그런 자리 $m \le n$이 없으므로 $P_i$가 성립한다. $P_{i+1}$이 성립하는 배열 $y$의 자리 $i$에서 내리기를 한다고 하자. $i$의 자식의 자손 $m$이 그 자식이 아니면 $\lfloor m/2 \rfloor \ge 2i \ge i + 1$이므로, $y$는 $i$의 모든 자식 아래에서 힙이다. (2)에 의해 결과는 자리 $i$ 아래에서 힙이다. $\lfloor m/2 \rfloor \ge i$인 $m$이 $i$의 자손이면 $m \ne i$이므로 부등식이 성립한다. $i$의 자손이 아니면 그 부모도 $i$의 자손이 아니므로 두 값은 그대로이고, $\lfloor m/2 \rfloor \ne i$이므로 $P_{i+1}$에서 나온다. 그러므로 $P_i$가 성립한다. 마지막의 $P_1$은 힙이라는 뜻이다.

비교의 횟수는 (2)에 의해 $i \le \lfloor n/2 \rfloor$인 $i$에서 $2L(\lfloor n/i \rfloor)$를 더한 것 이하이고, $n/2 < i \le n$이면 $L(\lfloor n/i \rfloor) = L(1) = 0$이므로 모든 $i \le n$에서 더해도 같다. $k \ge 1$인 정수 $k$에 대하여 $k \le L(\lfloor n/i \rfloor)$인 것은 $2^k i \le n$인 것이므로, $\sum_{i=1}^{n} L(\lfloor n/i \rfloor)$은 $2^k i \le n$, $i \ge 1$, $k \ge 1$인 쌍 $(i, k)$의 개수이다. $k$를 고정하면 그런 $i$는 $\lfloor n/2^k \rfloor$개이고 $k > L(n)$이면 $0$개이다. 이로써 등식이 나온다. $r = L(n)$이라 하면
$$
\begin{aligned}
\sum_{k=1}^{r} \Bigl\lfloor \frac{n}{2^k} \Bigr\rfloor &\le n\sum_{k=1}^{r} \frac{1}{2^k} \\
&= n\Bigl(1 - \frac{1}{2^r}\Bigr) \\
&= n - \frac{n}{2^r} \le n - 1
\end{aligned}
$$
이다. 가운데 등식은 $r$에 대한 [[mathematical-induction|귀납법]]이고 마지막은 $2^r \le n$이다.

**(4).** 꺼낸 값은 (1)의 (iii)에 의해 가장 작다. $n = 1$이면 빈 배열이 남는다. $n \ge 2$이면 길이를 줄인 배열 $y$는 $y(1) = x(n)$이고 다른 자리에서는 $x$와 같다. 부모가 $1$이 아닌 자리에서는 부등식이 그대로이므로 $y$는 자리 $1$의 모든 자식 아래에서 힙이다. 길이 $n - 1$인 배열에 (2)를 $i = 1$로 쓴다.

**(5).** 올리는 중의 배열을 $y$, 자리를 $j$라 하자. 다음 두 조건이 늘 성립한다.

(다) $m \ge 2$이고 $m \ne j$인 모든 자리 $m$에서 $y(\lfloor m/2 \rfloor) \le y(m)$이다.

(라) $j \ge 2$이면 $j$의 자식 $m$마다 $y(\lfloor j/2 \rfloor) \le y(m)$이다.

처음에는 $j = n + 1$이고 자식이 없으며, $x$가 힙이므로 (다)가 성립한다. $p = \lfloor j/2 \rfloor$이고 $y(j) < y(p)$여서 맞바꾼 배열을 $y'$이라 하자.

새 자리 $p$에서 (다): $m \ne p$를 본다. $m = j$이면 $y'(p) = y(j) < y(p) = y'(j)$이다. $m$이 $p$의 다른 자식이면 $y'(p) = y(j) < y(p) \le y(m) = y'(m)$이다. $m$이 $j$의 자식이면 (라)에 의해 $y'(j) = y(p) \le y(m) = y'(m)$이다. 나머지에서는 두 값이 그대로이다. (라): $p \ge 2$라 하고 $q = \lfloor p/2 \rfloor$라 하자. $p \ne j$이므로 (다)에 의해 $y(q) \le y(p)$이다. $p$의 자식 가운데 $j$에서는 $y'(j) = y(p) \ge y(q) = y'(q)$이고, 다른 자식 $m$에서는 $y'(m) = y(m) \ge y(p) \ge y(q)$이다.

멈출 때 $j = 1$이거나 $y(p) \le y(j)$이므로 (다)와 합치면 힙이다. 자리 $j$의 나무에서의 깊이 $L(j)$는 걸음마다 $1$씩 줄고, 비교는 깊이가 $1$ 이상일 때 한 번씩이므로 $L(n + 1)$번 이하이다.

**$O$ 표기.** $2(n - 1) \le 2n$이다. $n \ge 2$이면 $L(n - 1) \le L(n)$이고 $L(n + 1) \le L(2n) = L(n) + 1 \le 2L(n)$이다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)으로 힙 만들기]
$n = 6$이므로 $i = 3, 2, 1$의 차례로 내립니다.

| $i$ | 한 일 | 끝난 배열 | 비교 |
|---|---|---|---|
| | 처음 | $5\ 2\ 8\ 1\ 9\ 3$ | |
| $3$ | $8$과 $3$을 바꿈 | $5\ 2\ 3\ 1\ 9\ 8$ | $1$ |
| $2$ | $2$와 $1$을 바꿈 | $5\ 1\ 3\ 2\ 9\ 8$ | $2$ |
| $1$ | $5$와 $1$, $5$와 $2$를 바꿈 | $1\ 2\ 3\ 5\ 9\ 8$ | $4$ |

자리 $3$에는 자식이 자리 $6$ 하나뿐이라 비교가 한 번입니다. 모두 $7$번이고 (3)의 한계는 $2(3 + 1) = 8$번입니다.
:::

:::example[꺼내기와 넣기]
위의 힙 $(1, 2, 3, 5, 9, 8)$에서 꺼내면 $1$이 나옵니다. 마지막 값 $8$을 자리 $1$에 적어 $(8, 2, 3, 5, 9)$로 만들고 내립니다.

| $j$ | 배열 | 자식 | 한 일 |
|---|---|---|---|
| $1$ | $8\ 2\ 3\ 5\ 9$ | $2, 3$ | $8$과 $2$를 바꿈 |
| $2$ | $2\ 8\ 3\ 5\ 9$ | $5, 9$ | $8$과 $5$를 바꿈 |
| $4$ | $2\ 5\ 3\ 8\ 9$ | 없음 | 끝냄 |

비교는 $4$번이고 한계 $2L(5) = 4$와 같습니다. 이번에는 힙 $(2, 4, 3, 9, 5, 7)$에 $1$을 넣습니다. 자리 $7$에 적고 올리면 부모 $3$과 바꾸어 자리 $3$으로, 다시 부모 $2$와 바꾸어 자리 $1$로 갑니다. 결과는 $(1, 4, 2, 9, 5, 7, 3)$이고 비교는 $2 = L(7)$번입니다.
:::

:::counterexample[힙은 정렬된 배열이 아니다]
$(1, 3, 2)$는 힙이지만 정렬되어 있지 않습니다. 형제 사이의 차례는 정하지 않기 때문입니다. 거꾸로 정렬된 배열은 $\lfloor j/2 \rfloor < j$이므로 언제나 힙입니다.
:::

:::counterexample[큰 자식과 바꾸면 안 된다]
$(5, 2, 1)$의 자리 $1$에서 $5$를 왼쪽 자식 $2$와 바꾸면 $(2, 5, 1)$이 됩니다. $2$의 자식 $1$이 $2$보다 작아 힙이 아닙니다. 작은 자식 $1$과 바꾸면 $(1, 2, 5)$로 힙입니다.
:::

:::counterexample[힙에서 가장 큰 값 찾기]
힙의 가장 큰 값은 자식이 없는 자리 어딘가에 있다는 것만 알 수 있습니다(같은 값이 여럿이면 그 가운데 하나가 그렇습니다). $(1, 2, 3, 4)$에서는 자리 $4$에, $(1, 2, 4, 3)$에서는 자리 $3$에 있습니다. 힙은 가장 작은 값만 바로 알려 줍니다.
:::

## 역사와 맥락

모린의 책에 따르면 나무를 배열로 적는 방법은 아이칭거(Eytzinger)가 귀족 집안의 족보를 담은 책에서 처음 쓴 것으로 보입니다. 힙은 윌리엄스(Williams)가 소개했습니다.

## 확인 질문

:::check[힙 $(x(1), \dots, x(7))$의 값이 서로 다를 때, 셋째로 작은 값이 있을 수 있는 자리를 모두 찾으시오.]
자리 $j$의 조상은 모두 더 작은 값이므로 $j$가 아닌 조상이 둘 이하여야 합니다. 자리 $2$부터 $7$까지가 그렇고 자리 $1$은 가장 작은 값입니다. 실제로 자리 $2$에는 $(1, 3, 2, 4, 5, 6, 7)$에서, 자리 $4$에는 $(1, 2, 4, 3, 5, 6, 7)$에서 셋째로 작은 값이 있고, 나머지 자리도 비슷하게 만들 수 있으므로 답은 $2$부터 $7$까지입니다.
:::

:::check[값을 하나씩 넣어서 힙을 만들면 비교가 몇 번까지 필요할 수 있는가? 값 $n, n - 1, \dots, 1$을 차례로 넣는 경우를 세시오.]
새로 넣는 값이 늘 가장 작으므로 자리 $1$까지 올라갑니다. 자리 $k$에 넣은 값은 비교를 $L(k)$번 합니다. 모두 $\sum_{k=1}^{n} L(k)$번이고, $n = 1000$이면 $1001 \cdot 9 - 1024 + 2 = 7987$번입니다. 만들기는 어떤 배열에서도 $1998$번 이하입니다.
:::
