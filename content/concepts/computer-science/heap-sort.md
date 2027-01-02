---
title: 힙 정렬
title_en: Heapsort
aliases: [힙 소트, 히프 정렬, heap sort, heapsort]
kind: theorem
field: computer-science
msc: ["68P10", "68W40"]
level: undergrad
summary: 배열을 힙으로 만든 뒤 가장 작은 값을 차례로 꺼내면 정렬된다. 길이가 n 인 배열에서 비교는 어떤 경우에도 n 과 n 의 정수 로그의 곱의 두 배를 넘지 않는다. 이 방법도 비교 절차이므로 하한이 적용되고, 가장 많을 때의 크기가 정확히 정해진다. 안정한 정렬은 아니다.
requires: [binary-heap, sorting-problem, comparison-procedure, comparison-sorting-lower-bound, integer-logarithm, asymptotic-notation, finite-sum-of-reals, number-of-functions]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Heap-sort, latex/sorting.tex:279–373; A Lower-Bound for Comparison-Based Sorting, latex/sorting.tex:456–461; Discussion and Exercises, latex/sorting.tex:652–654, 702–706, 745–748"
    checked: original
    note: "출처의 정리는 비교가 많아야 2n log n + O(n) 번이라는 것이고, (2)는 그것을 정수 로그로 적은 부등식이다. 출처는 꺼낸 값을 배열의 뒤쪽에 채운 뒤 마지막에 뒤집는다. 이 항목은 꺼낸 자리를 따로 적는 것으로 하였다. 비교의 횟수는 같다. 예시 '배열 (5, 2, 8, 1, 9, 3)의 힙 정렬'은 배열 하나에서 힙 정렬을 따라가게 하는 연습문제(702–706행)와 같은 발상이다. 비교를 2n log n − O(n)번 이상 하게 만드는 배열을 묻는 연습문제(745–748행)도 있다. (3)은 비교 정렬의 하한에서 얻은 더 약한 아래쪽 한계를 적는다. 역사 서술은 652–654행을 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리의 열, 비교, $S_n$, 정렬한다와 안정하게 정렬한다는 말은 [[sorting-problem|배열과 정렬]]의 것이고, 힙과 만들기, 꺼내기는 [[binary-heap|힙]]의 것이다. 비교 절차는 [[comparison-procedure|비교 절차]]의 것, $L$은 [[integer-logarithm|정수 로그]]이다. $x$는 전순서집합의 값을 갖는 길이 $n \ge 0$인 배열이다.

**힙 정렬**(heapsort). 자리의 열 $w = \langle w(1), \dots, w(m) \rangle$에 대하여 $i$번째 값이 $x(w(i))$인 길이 $m$인 배열을 $x \circ w$로 쓴다. $w = \langle 1, \dots, n \rangle$에서 시작하여 다음과 같이 한다. 힙의 일은 $x \circ w$의 값을 견주어 하고, 값을 옮기거나 맞바꿀 때마다 $w$의 항을 똑같이 옮기거나 맞바꾼다.

- 먼저 $x \circ w$에 만들기를 한다.
- 그다음 $w$의 길이가 $0$이 될 때까지 꺼내기를 되풀이한다. $k$번째 꺼내기에서 빠지는 항 $w(1)$을 $\sigma(k)$라 한다($1 \le k \le n$).

끝나면 $\sigma$를 답한다. 하는 비교의 횟수를 모두 더한 것을 $H(x)$로 쓴다.

다음이 성립한다.

1. (정렬한다) $\sigma \in S_n$이고 $\sigma$는 $x$를 정렬한다.
2. (비교의 횟수) $n = 0$이면 $H(x) = 0$이고, $n \ge 1$이면
   $$
   \begin{aligned}
   H(x) &\le 2(n - 1) + 2\sum_{k=1}^{n-1} L(k) \\
   &\le 2nL(n)
   \end{aligned}
   $$
   이다.
3. (비교 절차) $n \ge 0$마다, 전순서집합의 값을 갖는 길이 $n$인 모든 배열 $x$에서 답이 위의 $\sigma$이고 비교의 횟수가 $H(x)$인 비교 절차가 있다. 따라서 $n \ge 1$이면 $S_n$의 순열을 정수의 배열로 보았을 때 $H$의 가장 큰 값 $T_n$은
   $$
   nL(n) - 2n \le T_n \le 2nL(n)
   $$
   을 만족하고, $S_n$에서 $H$의 평균은 $L(n!)$ 이상이다. $n$에서의 값이 $T_n$인 함수는 $\Theta(nL(n))$에 속한다([[asymptotic-notation|큰 O, Ω, Θ]]).
4. (안정하지 않다) 길이 $n \ge 2$인 배열 $x$의 값이 모두 같으면 $\sigma = \langle 1, n, n - 1, \dots, 2 \rangle$이다. 따라서 $n \ge 3$이면 힙 정렬이 안정하게 정렬하지 않는 길이 $n$인 배열이 있다. $n \le 2$이면 힙 정렬은 길이 $n$인 모든 배열을 안정하게 정렬한다.
:::

:::english
Arrays, sequences of positions, comparisons, $S_n$, sorting and stable sorting are as in the entry on arrays and sorting; heaps, building and removing are as in the entry on heaps; comparison procedures are as in that entry; $L$ is the integer logarithm. Let $x$ be an array of length $n \ge 0$ with values in a totally ordered set.

**Heapsort.** For a sequence of positions $w = \langle w(1), \dots, w(m) \rangle$, let $x \circ w$ be the array of length $m$ whose $i$-th value is $x(w(i))$. Start from $w = \langle 1, \dots, n \rangle$. The heap operations compare values of $x \circ w$, and whenever values are moved or exchanged, the terms of $w$ are moved or exchanged in the same way. First, build a heap from $x \circ w$. Then remove repeatedly until $w$ has length $0$; let $\sigma(k)$ be the term $w(1)$ taken out at the $k$-th removal ($1 \le k \le n$). At the end, answer $\sigma$. Let $H(x)$ be the total number of comparisons.

1. $\sigma \in S_n$, and $\sigma$ sorts $x$.
2. If $n = 0$, then $H(x) = 0$. If $n \ge 1$, then $H(x) \le 2(n - 1) + 2\sum_{k=1}^{n-1} L(k) \le 2nL(n)$.
3. For every $n \ge 0$ there is a comparison procedure which, for every array $x$ of length $n$ with values in a totally ordered set, gives the answer $\sigma$ above and makes $H(x)$ comparisons. Hence, for $n \ge 1$, the largest value $T_n$ of $H$ over the permutations in $S_n$, regarded as arrays of integers, satisfies $nL(n) - 2n \le T_n \le 2nL(n)$, and the average of $H$ over $S_n$ is at least $L(n!)$. The function with value $T_n$ at $n$ is in $\Theta(nL(n))$.
4. If all values of an array $x$ of length $n \ge 2$ are equal, then $\sigma = \langle 1, n, n - 1, \dots, 2 \rangle$. Hence for $n \ge 3$ there is an array of length $n$ that heapsort does not sort stably. For $n \le 2$ heapsort sorts every array of length $n$ stably.
:::

## 직관

가장 작은 것을 골라 빼내는 일을 되풀이하면 정렬이 됩니다. 문제는 고르는 값입니다. 남은 것을 매번 처음부터 훑으면 비교가 모두 $\frac{n(n-1)}{2}$번입니다. 힙은 앞에서 견준 결과를 버리지 않고 나무 모양으로 간직합니다. 그래서 다음으로 작은 것을 찾는 데 나무의 높이에 비례하는 비교만 하면 됩니다.

값이 천 개이면 (2)의 첫째 한계는 $2 \cdot 999 + 2 \cdot 7978 = 17954$번, 둘째는 $18000$번입니다. 훑는 방법의 $499500$번과 견주어 보십시오. 퀵 정렬도 평균은 좋지만 나쁜 배열을 만나면 $499500$번을 합니다. 힙 정렬에는 그런 배열이 없습니다. 병합 정렬은 비교가 더 적은 대신 합칠 때 쓸 다른 배열이 필요합니다. 힙 정렬은 꺼낸 값을 줄어든 배열의 빈 뒷자리에 적을 수 있어서, 배열 하나 안에서 끝낼 수 있습니다.

대신 잃는 것이 있습니다. 마지막 자리의 값을 맨 앞으로 옮기는 일이 같은 값끼리의 원래 차례를 흩뜨립니다. 값이 모두 같은 배열에서는 아무것도 바꾸지 않아도 될 것 같지만, (4)처럼 둘째부터가 거꾸로 나옵니다.

## 증명

:::idea
꺼낼 때마다 남은 것 가운데 가장 작은 값이 나온다. 비교의 횟수는 만들기와 꺼내기의 한계를 더하면 되고, 어떤 답을 들어도 이 한계를 넘지 않으므로 전체가 유한한 비교 절차가 된다.
:::

:::hint
(2)의 둘째 부등식: $\sum_{k=1}^{n-1} L(k) = nL(n) - 2^{L(n)+1} + 2$를 확인하고 $n < 2^{L(n)+1}$을 쓴다.
:::

:::proof
**(1).** 만들기와 꺼내기는 $w$의 항의 자리를 바꾸거나 하나를 뺄 뿐이므로, $\sigma(1), \dots, \sigma(n)$은 $1, \dots, n$을 한 번씩 늘어놓는다. 곧 $\sigma \in S_n$이다. 만들기 뒤의 $x \circ w$는 힙이고([[binary-heap|힙]]의 (3)) 꺼낸 뒤에도 힙이다(같은 항목의 (4)). $k < l$이면 $k$번째로 꺼낼 때 $\sigma(l)$은 $w$의 항이고, 꺼낸 값은 남은 값 가운데 가장 작으므로 $x(\sigma(k)) \le x(\sigma(l))$이다.

**(2).** $n = 0$이면 하는 일이 없다. $n \ge 1$이면 만들기는 $2(n - 1)$번 이하이다. 길이가 $m$일 때의 꺼내기는 $m \ge 2$이면 $2L(m - 1)$번 이하, $m = 1$이면 $0$번이다. $m = n, n - 1, \dots, 2$에서 더하면 첫째 부등식이다. $r = L(n)$이라 하자. [[integer-logarithm|정수 로그]]의 (6)에서 $L(n) = r$을 빼면
$$
\begin{aligned}
\sum_{k=1}^{n-1} L(k) &= (n + 1)r - 2^{r+1} + 2 - r \\
&= nr - 2^{r+1} + 2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&2(n - 1) + 2\sum_{k=1}^{n-1} L(k) \\
&\quad = 2nr + 2(n + 1 - 2^{r+1})
\end{aligned}
$$
이고, $n < 2^{r+1}$이므로 괄호 안은 $0$ 이하이다.

**(3).** 힙 정렬이 다음에 할 일은 지금까지 들은 답만으로 정해진다. $0$과 $1$의 열 $u$가 주어졌다고 하고, 비교를 할 때마다 배열을 보는 대신 $u$의 다음 항을 답으로 쓴다. "$x(j) < x(i)$인가?"에서 항이 $1$이면 그렇다, $0$이면 아니다로 읽는다. 처음의 $w$는 $n$만으로 정해지고, 다음에 견줄 두 자리와 다음의 $w$는 지금의 상태와 답으로 정해진다. 그러므로 $u$의 항을 모두 답으로 쓴 뒤의 상태가 정해지거나, 그 전에 힙 정렬이 끝난다.

$u$의 항이 모두 답으로 쓰이는 $u$ 전체의 집합을 $U$라 하자. 만들기와 꺼내기의 비교의 횟수의 한계는 답이 실제 배열에서 온 것이 아니어도 성립한다. 자리 $i$에서의 내리기는 비교를 두 번 이하로 할 때마다 자식으로 내려가거나 끝내므로, 길이 $m$에서 $2L(\lfloor m/i \rfloor)$번 이하라는 것이 값과 상관없기 때문이다. 그러므로 $n \ge 1$이면 $U$의 원소의 길이는 $2nL(n)$ 이하이고($n = 0$이면 $U = \{\varepsilon\}$), 그런 열은 유한 개이므로([[number-of-functions|함수의 개수]]의 (3)) $U$는 유한집합이다.

$\varepsilon \in U$이다. $u0$이나 $u1$이 $U$에 속하면 $u$의 항을 모두 쓴 뒤에 비교를 한 번 더 하는 것이므로 $u$, $u0$, $u1$이 모두 $U$에 속한다. $u \in U$의 항을 모두 쓴 뒤 다음 비교가 있으면 그 두 자리를 $u$의 물음으로 하고, 비교 없이 끝나면 $u$는 끝이며 그때의 $\sigma$를 답으로 한다. 이것은 비교 절차이다. 배열 $x$에서의 진행은 $x$를 힙 정렬하는 일과 비교마다 같은 답을 들으므로, 답은 $\sigma$이고 비교의 횟수는 $H(x)$이다.

(1)에 의해 이 절차는 길이 $n$을 정렬한다. $n \ge 1$이면 [[comparison-sorting-lower-bound|비교 정렬의 하한]]의 (1)에 의해 $T_n \ge nL(n) - 2n$이고, 그 (2)에 의해 평균은 $L(n!)$ 이상이다. 위쪽은 (2)이다. $n \ge 16$이면 $L(n) \ge 4$이므로 $2n \le \frac{1}{2} nL(n)$이고 $T_n \ge \frac{1}{2} nL(n)$이다. 큰 $O$, $\Omega$, $\Theta$의 (7)에 의해 $\Theta(nL(n))$에 속한다.

**(4).** 값이 모두 같으면 "작은가?"의 답이 늘 아니므로 맞바꾸는 일이 없다. 만들기 뒤에 $w = \langle 1, \dots, n \rangle$이고, 첫째로 꺼내면 $\sigma(1) = 1$, $w = \langle n, 2, \dots, n - 1 \rangle$이다. 길이가 $m$이고 $w = \langle m + 1, 2, \dots, m \rangle$인 상태에서 꺼내면 $m + 1$이 빠지고, $m \ge 2$이면 $w = \langle m, 2, \dots, m - 1 \rangle$이 된다. $m = n - 1$에서 시작해 $m$이 $1$씩 줄므로 $\sigma(2), \sigma(3), \dots, \sigma(n)$은 차례로 $n, n - 1, \dots, 2$이다. $n \ge 3$이면 $\sigma(2) = n > 2 = \sigma(n)$인데 값이 같으므로 안정하지 않다.

$n \le 1$이면 분명하다. $n = 2$이면 만들기는 $x(2) < x(1)$일 때만 두 자리를 맞바꾸고 그 뒤로는 비교가 없다. 그러므로 $x(2) < x(1)$이면 $\sigma = \langle 2, 1 \rangle$, 아니면 $\sigma = \langle 1, 2 \rangle$이고 안정하게 정렬한다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)의 힙 정렬]
만들기가 끝나면 비교 $7$번에 $x \circ w = (1, 2, 3, 5, 9, 8)$이고 $w = \langle 4, 2, 6, 1, 5, 3 \rangle$입니다. 그 뒤의 꺼내기는 다음과 같습니다.

| $k$ | 꺼낸 값 | 남은 힙 | 비교 |
|---|---|---|---|
| $1$ | $1$ | $2\ 5\ 3\ 8\ 9$ | $4$ |
| $2$ | $2$ | $3\ 5\ 9\ 8$ | $2$ |
| $3$ | $3$ | $5\ 8\ 9$ | $2$ |
| $4$ | $5$ | $8\ 9$ | $1$ |
| $5$ | $8$ | $9$ | $0$ |
| $6$ | $9$ | 없음 | $0$ |

비교는 모두 $7 + 9 = 16$번입니다. (2)의 첫째 한계는 $10 + 2(0 + 1 + 1 + 2 + 2) = 22$번, 둘째는 $24$번입니다. 꺼낸 값의 원래 자리를 적으면 $\sigma = \langle 4, 2, 6, 1, 3, 5 \rangle$입니다.
:::

:::example[길이가 3일 때]
만들기에서 두 번, 꺼내기에서 한 번(길이 $2$가 남아 내릴 때) 견주므로 길이가 $3$인 배열에서는 언제나 $3$번입니다. (3)의 평균의 하한은 $L(6) = 2$이고 가장 많을 때의 위쪽 한계는 $2 \cdot 3 \cdot 1 = 6$입니다.
:::

:::counterexample[같은 값의 차례가 바뀌는 배열]
값이 모두 같은 $(7, 7, 7)$을 힙 정렬하면 $\sigma = \langle 1, 3, 2 \rangle$입니다. 값만 보면 달라진 것이 없지만, 성적이 같은 세 사람을 이름순으로 적어 두었다면 둘째와 셋째 사람의 차례가 뒤바뀝니다. 안정하게 정렬하는 순열은 $\langle 1, 2, 3 \rangle$ 하나뿐입니다.
:::

## 역사와 맥락

모린의 책에 따르면 힙 정렬은 윌리엄스(Williams)의 것이고, 힙을 아래에서부터 만들어 $n$에 비례하는 비교로 끝내는 방법은 플로이드(Floyd)의 것입니다.

## 확인 질문

:::check[배열 $(3, 1, 2)$를 힙 정렬하면서 $w$를 끝까지 적으시오.]
$w = \langle 1, 2, 3 \rangle$에서 만들기를 합니다. $2$는 $1$보다 작지 않으므로 왼쪽 자식을 골라 $1$과 $3$을 맞바꾸고 $w = \langle 2, 1, 3 \rangle$, 값은 $(1, 3, 2)$입니다. 자리 $2$를 꺼내고 마지막 항 $3$을 앞으로 옮기면 $\langle 3, 1 \rangle$, 값은 $(2, 3)$입니다. 맞바꿀 것이 없습니다. 자리 $3$, 자리 $1$을 차례로 꺼내므로 $\sigma = \langle 2, 3, 1 \rangle$이고 비교는 $3$번입니다.
:::

:::check[값이 천 개인 배열에서 가장 작은 값 열 개만 차례로 알고 싶다. 힙을 쓰면 비교가 많아야 몇 번인가?]
만들기에 $1998$번, 꺼내기 열 번에 많아야 $2(L(999) + \cdots + L(990)) = 2 \cdot 10 \cdot 9 = 180$번이므로 $2178$번 이하입니다. 열째 값은 꺼내는 순간 알게 되므로 마지막 꺼내기의 내리기는 하지 않아도 되고, 그러면 $2160$번입니다.
:::
