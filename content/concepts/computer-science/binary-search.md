---
title: 이진 탐색
title_en: Binary Search
aliases: [이분 탐색, 이분 검색, 이진 검색, 정렬된 배열에서 찾기, 경계 찾기, binary search, bisection search]
kind: theorem
field: computer-science
msc: ["68P10", "68W40"]
level: undergrad
summary: 정렬된 배열에서 가운데 자리의 값을 보고 남은 구간을 반 아래로 줄이는 일을 되풀이하면, 길이가 n 인 배열에서 값을 찾거나 없다는 것을 아는 데 n 의 정수 로그보다 하나 많은 자리만 보면 된다. 답이 맞다는 것을 불변식으로, 횟수를 구간의 길이로 증명한다.
requires: [sorting-problem, algorithm-and-step-count, integer-logarithm, floor-function, partial-order, strong-induction]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "Recursive Searching - The Binary Search, src/S81.xml:93–145; An Analysis of the Binary Search Algorithm, src/S84.xml:37–118; Exercises, src/S84.xml:419–433 (연습문제 4)"
    checked: original
    note: "출처는 큰 값부터 놓인 목록에서 같은 방법을 재귀로 적고(함께 실은 Sage 코드는 커지는 차례의 목록을 쓴다), 가장 오래 걸리는 시간이 T(0) = 0, T(n) = 1 + T(⌊n/2⌋) 을 따른다고 하여 2^{r−1} ≤ n < 2^r 일 때 T(n) = r 을 얻는다. 이 r 이 이 항목의 L(n) + 1 이다. 재귀식의 풀이를 귀납법으로 증명하는 것은 연습문제 4 이다. 이 항목은 커지는 차례로 놓인 배열에서 상태와 걸음으로 적고, 답이 맞다는 것을 불변식으로 증명하며, 횟수가 그만큼 되는 경우를 따로 적는다."
  - ref: erickson-algorithms
    loc: "Preface, p.ii; 1장 Recursion 의 Exercises, 31번과 33번, p.61–62"
    checked: original
    note: "출처는 이진 탐색을 독자가 아는 것으로 둔다. 31번은 커지는 차례로 놓인 서로 다른 정수의 배열에서 A[i] = i 인 자리를, 33번은 정렬된 뒤 몇 칸 돌려 놓은 배열에서 돌린 칸 수를 찾으라고 한다. 둘 다 (3)의 경계 찾기로 풀 수 있는 문제이다."
  - ref: morin-open-data-structures
    loc: "Exponentials and Logarithms, latex/intro.tex:433–440; Searching, latex/btree.tex:247–264 (findIt)"
    checked: original
    note: "로그를 설명하며, 가능한 답이 많아야 n + 1 개이면 이진 탐색의 비교가 ⌈log₂(n + 1)⌉ 번 이하라고 적는다. n ≥ 1 이면 이 수는 이 항목의 L(n) + 1 과 같다. findIt 은 정렬된 배열에서 찾는 값이 없을 때 그 값보다 큰 첫 자리를 이진 탐색으로 얻는다. (3)의 경계 찾기로 얻는 자리이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리, 정렬되어 있다는 말은 [[sorting-problem|배열과 정렬]]의 것이고, 상태, 걸음, 비용은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. $L(n)$은 [[integer-logarithm|정수 로그]], $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이다.

$n \ge 0$은 정수, $x$는 전순서집합 $(A, \le)$의 값을 갖는 정렬된 길이 $n$인 배열이고 $v \in A$이다. $x(m) = v$인 자리 $m$을 찾거나, 그런 자리가 없다는 것을 알아내려 한다.

**이진 탐색**(binary search). 상태는 $1 \le l$, $h \le n$, $l \le h + 1$인 정수의 쌍 $(l, h)$이거나, 끝난 상태 "$m$에서 찾음"($1 \le m \le n$)이다. $(1, n)$에서 시작한다. 상태가 $(l, h)$일 때

- $l > h$이면 끝난 상태이고 답은 "없음"이다.
- $l \le h$이면 $m = \left\lfloor \dfrac{l + h}{2} \right\rfloor$로 두고 자리 $m$의 값을 본다. $x(m) = v$이면 "$m$에서 찾음"으로, $x(m) < v$이면 $(m + 1, h)$로, $v < x(m)$이면 $(l, m - 1)$로 간다.

한 걸음에 자리 하나를 본다. 본 자리의 수를 비용으로 센다.

1. (답이 맞다) 이진 탐색은 멈춘다. 답이 "$m$에서 찾음"이면 $x(m) = v$이고, 답이 "없음"이면 $x(i) = v$인 자리 $i$가 없다.
2. (횟수) $n = 0$이면 아무 자리도 보지 않는다. $n \ge 1$이면 보는 자리는 $L(n) + 1$개 이하이고, $x$의 모든 값이 $v$보다 작으면 정확히 $L(n) + 1$개이다.
3. (경계 찾기) $S \subseteq \{1, \dots, n\}$이 "$i \in S$이고 $i < j \le n$이면 $j \in S$"를 만족한다고 하자. $S \ne \emptyset$이면 $k$를 $S$의 가장 작은 원소, $S = \emptyset$이면 $k = n + 1$이라 하자. 상태 $(1, n + 1)$에서 시작해, $(l, h)$에서 $l < h$인 동안 $m = \left\lfloor \dfrac{l + h}{2} \right\rfloor$으로 두고 $m \in S$이면 $(l, m)$으로, 아니면 $(m + 1, h)$로 가면, $l = h = k$에서 멈춘다. $n \ge 1$이면 "$m \in S$인가?"를 묻는 횟수는 $L(n) + 1$ 이하이다.

   특히 $S = \{i : v \le x(i)\}$로 두면 값이 $v$ 이상인 첫 자리를 찾는다.
:::

:::english
Arrays, positions and sortedness are as in the entry on arrays and sorting; states, steps and cost are as in the entry on algorithms. $L(n)$ is the integer logarithm.

Let $n \ge 0$, let $x$ be a sorted array of length $n$ with values in a totally ordered set $(A, \le)$, and let $v \in A$. We look for a position $m$ with $x(m) = v$ or want to learn that there is none.

**Binary search.** A state is a pair of integers $(l, h)$ with $1 \le l$, $h \le n$, $l \le h + 1$, or a final state "found at $m$" with $1 \le m \le n$. Start at $(1, n)$. In state $(l, h)$: if $l > h$, the state is final and the answer is "absent". If $l \le h$, put $m = \lfloor (l + h)/2 \rfloor$ and inspect $x(m)$; go to "found at $m$" if $x(m) = v$, to $(m + 1, h)$ if $x(m) < v$, and to $(l, m - 1)$ if $v < x(m)$. Each step inspects one position, and the cost is the number of inspected positions.

1. Binary search halts. If the answer is "found at $m$", then $x(m) = v$. If the answer is "absent", then no position $i$ has $x(i) = v$.
2. If $n = 0$, no position is inspected. If $n \ge 1$, at most $L(n) + 1$ positions are inspected, and exactly $L(n) + 1$ if every value of $x$ is less than $v$.
3. Let $S \subseteq \{1, \dots, n\}$ be such that $i \in S$ and $i < j \le n$ imply $j \in S$. Let $k$ be the least element of $S$ if $S \ne \emptyset$, and $k = n + 1$ if $S = \emptyset$. Start at $(1, n + 1)$; while $l < h$, put $m = \lfloor (l + h)/2 \rfloor$ and go to $(l, m)$ if $m \in S$ and to $(m + 1, h)$ otherwise. This halts with $l = h = k$, and for $n \ge 1$ it asks whether $m \in S$ at most $L(n) + 1$ times. In particular, $S = \{i : v \le x(i)\}$ gives the first position whose value is at least $v$.
:::

## 직관

$1$부터 $100$까지의 수 하나를 맞히는 놀이를 생각해 봅시다. 틀릴 때마다 "더 크다", "더 작다"를 알려 준다면 $50$부터 부르는 것이 좋습니다. 어느 답이 와도 남는 수가 $50$개 이하이기 때문입니다. 다음에는 $25$개 이하, 그다음에는 $12$개 이하가 남고, 일곱 번 안에 끝납니다. $L(100) = 6$이므로 (2)의 $L(n) + 1$이 바로 $7$입니다.

배열에서 "더 크다"라는 대답에 해당하는 것이 정렬되어 있다는 조건입니다. 자리 $m$의 값이 $v$보다 작으면 그 앞의 값은 모두 $x(m)$ 이하이므로 $v$일 수 없습니다. 자리 하나를 보고 그 앞의 자리를 통째로 버리는 것입니다. 정렬되어 있지 않으면 이 추론이 성립하지 않습니다.

상태 $(l, h)$는 "찾는 값이 있다면 $l$번부터 $h$번 사이에 있다"는 뜻입니다. 이 문장이 처음부터 끝까지 참이라는 것이 불변식입니다. 구간이 비었을 때 이 문장을 읽으면 "찾는 값은 없다"가 됩니다.

여기서는 본 자리의 수를 셉니다. 자리 하나를 볼 때 같은지, 작은지, 큰지를 가리므로, 예와 아니요로만 답하는 비교로 세면 한 자리에 두 번까지 듭니다.

(3)은 값 대신 "예/아니요"가 바뀌는 곳을 찾는 꼴입니다. 아니요, 아니요, 예, 예, 예처럼 한 번만 바뀌는 대답의 열에서 처음 "예"인 자리를 찾습니다. 같은 값이 여럿일 때 맨 앞의 것을 찾거나, 새 값을 끼워 넣을 자리를 찾을 때에는 이 꼴이 편합니다.

배열이 천 배 길어져도 많아야 몇 자리를 보는지는 열 자리까지만 늡니다. 값이 백만 개여도 $L(1000000) + 1 = 20$개만 보면 됩니다. 대신 배열을 먼저 정렬해 두어야 하고, 그 값을 치르는 법이 이 단원의 나머지입니다.

:::figure{name="binary-search" alt="길이 11인 정렬된 배열에서 50을 찾는 과정. 첫 줄은 1번부터 11번까지, 둘째 줄은 7번부터 11번까지, 셋째 줄은 10번과 11번이 남은 구간이고, 줄마다 가운데 자리 6, 9, 10을 굵은 네모로 둘렀다. 넷째 줄에서 구간이 비었다."}
한 줄이 상태 $(l, h)$ 하나입니다. 값이 적힌 파랑 칸이 남은 구간이고, 굵은 네모가 그 걸음에 보는 자리 $m$입니다. 네모 아래에는 $x(m)$을 $v$와 견준 결과를 적었습니다. $v$를 찾으면 네모가 초록이 되고, 없으면 구간이 빕니다. 배열은 아래 예시의 열한 값 뒤에 다섯 값을 이은 것의 앞 $n$개입니다. $v$를 $95$로 두면 모든 값이 $v$보다 작아서 꼭 $L(n) + 1$개를 봅니다($n \ge 1$).
:::

## 증명

:::idea
구간의 길이가 $s$일 때 한 걸음 뒤의 길이는 $\lfloor s/2 \rfloor$ 이하이다. $s$의 정수 로그는 그때마다 적어도 하나씩 줄어든다.
:::

:::hint
$l + h = 2l + (s - 1)$로 적고 $m$의 왼쪽과 오른쪽에 자리가 몇 개씩 남는지 센다. 어느 쪽이 더 많은가?
:::

:::proof
**구간의 길이.** $l \le h$인 상태 $(l, h)$에서 $s = h - l + 1 \ge 1$로 둔다. $l + h = 2l + (s - 1)$이므로 [[floor-function|바닥 함수]]의 (2)에 의해 $m = l + \lfloor (s - 1)/2 \rfloor$이고 $l \le m \le h$이다. 그러므로 다음 상태도 조건 $1 \le l$, $h \le n$, $l \le h + 1$을 만족한다. 다음 구간 $(l, m - 1)$의 길이는 $\lfloor (s - 1)/2 \rfloor$이고, $(m + 1, h)$의 길이는
$$
\begin{aligned}
h - m &= (s - 1) - \left\lfloor \tfrac{s - 1}{2} \right\rfloor \\
&= \left\lfloor \tfrac{s}{2} \right\rfloor
\end{aligned}
$$
이다. 마지막 등호는 $s$가 짝수 $2t$이면 $(2t - 1) - (t - 1) = t$, 홀수 $2t + 1$이면 $2t - t = t$로 확인된다. 따라서 두 구간의 길이는 모두 $\lfloor s/2 \rfloor$ 이하이다. 이것은 $s$보다 작다.

**(1).** $\lfloor s/2 \rfloor < s$이므로, 상태 $(l, h)$에 $h - l + 2$를, "찾음"에 $0$을 대응시키면 이 수는 $0$ 이상의 정수이고 한 걸음마다 줄어든다($l \le h$이면 $h - l + 2 \ge 2$이고, 구간으로 가면 길이가 준다). [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (1)에 의해 이진 탐색은 멈춘다.

"찾음"으로 가는 것은 $x(m) = v$일 때뿐이므로 첫째 답은 맞다. 상태 $(l, h)$에 관한 다음 문장을 생각하자: $x(i) = v$인 모든 자리 $i$는 $l \le i \le h$를 만족한다. $(1, n)$에서 참이다. $(l, h)$에서 참이고 $x(m) < v$라 하자. $i \le m$이면 $x$가 정렬되어 있으므로 $x(i) \le x(m) < v$이고 $x(i) \ne v$이다. 그러므로 $x(i) = v$인 자리는 $m + 1 \le i \le h$를 만족한다. $v < x(m)$이면 $i \ge m$에서 $v < x(m) \le x(i)$이므로 $x(i) = v$인 자리는 $l \le i \le m - 1$을 만족한다. 따라서 같은 항목의 (2)(불변식)에 의해 이 문장은 지나는 모든 구간에서 참이다. $l > h$인 상태에서 멈추면 $l \le i \le h$인 $i$가 없으므로 $x(i) = v$인 자리가 없다.

**(2).** $n = 0$이면 처음 상태 $(1, 0)$이 끝난 상태이다. 길이가 $s \ge 1$인 구간에서 시작해 보는 자리가 $L(s) + 1$개 이하라는 것을 $s$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $s = 1$이면 한 자리를 본 뒤 찾았거나 구간의 길이가 $\lfloor 1/2 \rfloor = 0$이므로 본 자리는 $1 = L(1) + 1$개이다. $s \ge 2$라 하자. 한 자리를 본 뒤 찾았거나 구간이 비었으면 본 자리는 $1$개이다. 아니면 남은 길이 $s'$은 $1 \le s' \le \lfloor s/2 \rfloor$이고, 귀납 가정과 [[integer-logarithm|정수 로그]]의 (1), (2)에 의해 나머지에서 보는 자리는
$$
\begin{aligned}
L(s') + 1 &\le L(\lfloor s/2 \rfloor) + 1 \\
&= L(s)
\end{aligned}
$$
개 이하이다. 합치면 $L(s) + 1$개 이하이다.

모든 값이 $v$보다 작으면 언제나 $(m + 1, h)$로 가므로 구간의 길이는 $s$에서 정확히 $\lfloor s/2 \rfloor$이 된다. 같은 귀납에서 $s = 1$이면 정확히 한 자리를 보고, $s \ge 2$이면 $\lfloor s/2 \rfloor \ge 1$이므로 정확히 $1 + (L(\lfloor s/2 \rfloor) + 1) = L(s) + 1$자리를 본다.

**(3).** $l < h$일 때 $t = h - l \ge 1$로 두면 $m = l + \lfloor t/2 \rfloor$이고 $l \le m < h$이다. 특히 $1 \le m \le n$이므로 물음에 뜻이 있다. $(l, m)$으로 가면 $h - l$은 $\lfloor t/2 \rfloor$이 되고, $(m + 1, h)$로 가면 $t - 1 - \lfloor t/2 \rfloor$이 된다. 뒤의 것은 $t = 2r$이면 $r - 1$, $t = 2r + 1$이면 $r$이므로 둘 다 $\lfloor t/2 \rfloor$ 이하이다. 따라서 $h - l$은 걸음마다 줄고, 멈추면 $l = h$이다. $l \le k \le h$가 불변식이라는 것을 보인다. 처음에 $1 \le k \le n + 1$이다. $m \in S$이면 $k$가 $S$의 가장 작은 원소이므로 $k \le m$이다. $m \notin S$라 하자. $k \le m$이면 $k \le n$이므로 $k \in S$이고, $S$에 관한 가정에 의해 $m \in S$가 되어 모순이다. 그러므로 $m + 1 \le k$이다. 멈추었을 때 $l = h = k$이다.

처음에 $t = n$이고, $t = 1$이면 한 번 물은 뒤 $t = 0$이 된다. 그러므로 묻는 횟수는 (2)와 똑같은 귀납으로 $L(n) + 1$ 이하이다. $S = \{i : v \le x(i)\}$이면 $i \in S$이고 $i < j$일 때 $v \le x(i) \le x(j)$이므로 $S$는 가정을 만족한다.
:::

## 예시와 반례

:::example[열한 개의 값에서 찾기]
배열 $(3, 8, 12, 15, 21, 26, 34, 40, 47, 55, 61)$에서 $61$과 $50$을 찾습니다.

| $v$ | 구간 $(l, h)$ | $m$ | $x(m)$ |
|---|---|---|---|
| $61$ | $(1, 11)$ | $6$ | $26$ |
| | $(7, 11)$ | $9$ | $47$ |
| | $(10, 11)$ | $10$ | $55$ |
| | $(11, 11)$ | $11$ | $61$ |
| $50$ | $(1, 11)$ | $6$ | $26$ |
| | $(7, 11)$ | $9$ | $47$ |
| | $(10, 11)$ | $10$ | $55$ |
| | $(10, 9)$ | | |

$61$은 네 번째로 본 자리에서 찾았습니다. $50$은 세 자리를 본 뒤 구간이 비었으므로 없습니다. $L(11) + 1 = 4$이므로 네 자리를 넘지 않습니다.
:::

:::example[값이 3 이상인 첫 자리]
배열 $(1, 3, 3, 3, 6, 8, 8)$에서 (3)을 $S = \{i : 3 \le x(i)\}$로 씁니다. 상태는 $(1, 8)$에서 시작합니다.

| $(l, h)$ | $m$ | $x(m)$ | $m \in S$? |
|---|---|---|---|
| $(1, 8)$ | $4$ | $3$ | 예 |
| $(1, 4)$ | $2$ | $3$ | 예 |
| $(1, 2)$ | $1$ | $1$ | 아니요 |
| $(2, 2)$ | | | |

답은 자리 $2$입니다. 같은 배열에서 $3$을 (1)의 방법으로 찾으면 처음 본 자리 $4$에서 멈춥니다. 그것도 맞는 답이지만 $3$이 나오는 첫 자리는 아닙니다.
:::

:::counterexample[정렬되지 않은 배열 (9, 4, 7)에서 9 찾기]
$m = 2$에서 $x(2) = 4 < 9$이므로 $(3, 3)$으로 갑니다. $x(3) = 7 < 9$이므로 $(4, 3)$이 되어 "없음"이라고 답합니다. 그런데 $9$는 자리 $1$에 있습니다. $4$보다 앞에 있는 값은 모두 $4$ 이하라는 추론이 이 배열에서는 틀렸습니다.
:::

## 확인 질문

:::check[값이 1000개인 정렬된 배열에서 이진 탐색이 보는 자리는 많아야 몇 개인가? 2000개이면?]
$2^9 = 512 \le 1000 < 1024 = 2^{10}$이므로 $L(1000) = 9$이고 많아야 $10$개입니다. $2000 = 2 \cdot 1000$이므로 $L(2000) = 10$이고 많아야 $11$개입니다. 길이가 두 배가 되어도 하나만 늡니다.
:::

:::check[$x(m) < v$일 때 $(m + 1, h)$ 대신 $(m, h)$로 가면 무엇이 잘못되는가?]
찾는 값이 구간 안에 있다는 문장은 여전히 참이지만 멈추지 않을 수 있습니다. 구간이 $(l, l + 1)$이면 $m = l$이므로 $x(l) < v$일 때 상태가 그대로 $(l, l + 1)$입니다. 불변식만으로는 답이 나온다는 것이 보장되지 않고, 줄어드는 수가 따로 있어야 합니다.
:::
