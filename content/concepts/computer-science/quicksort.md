---
title: 퀵 정렬
title_en: Quicksort
aliases: [빠른 정렬, 퀵정렬, 축, 피벗, 퀵 정렬의 최악의 경우, quicksort, pivot, partition]
kind: theorem
field: computer-science
msc: ["68P10", "68W40"]
level: undergrad
summary: 첫 값을 축으로 삼아 나머지를 축보다 작은 것과 그렇지 않은 것으로 나누고 양쪽을 각각 정렬하는 방법이 안정하게 정렬한다는 것을 증명한다. 비교의 횟수가 가장 많을 때와 가장 적을 때를 정확히 구한다. 가장 많을 때는 이미 정렬된 배열에서 나온다.
requires: [sorting-problem, algorithm-and-step-count, integer-logarithm, finite-sum-of-reals, strong-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.5절 Quicksort, Correctness 와 Analysis, p.29–31; 1장 Recursion 의 Exercises, 10번 (a), p.50"
    checked: original
    note: "출처는 축을 어느 원소로든 고를 수 있게 두고, 축을 마지막 자리로 보낸 뒤 배열 안에서 자리를 맞바꾸며 나눈다. 정당성은 나누기와 정렬에 귀납법을 차례로 쓰면 된다고 하고 나누기의 불변식만 적어 자세한 것을 독자에게 맡긴다. 점화식 T(n) = T(r − 1) + T(n − r) + O(n) 에서 가장 나쁜 경우가 O(n^2) 이고, 가장 적을 때는 다루지 않는다고 적는다. 이 항목은 축을 첫 원소로 정하고, 차례를 지키며 새 열 둘로 나누어 안정하게 만든다. 자리를 맞바꾸는 일은 다루지 않는다. 차례를 지키는 나누기는 10번 (a)에서 가정으로 나온다. 축을 첫 원소나 마지막 원소로 고르는 사람이 많다는 것은 p.30 에, 역사는 p.29 에 있다."
  - ref: morin-open-data-structures
    loc: "Quicksort, latex/sorting.tex:171–236, 265–270; Discussion and Exercises, latex/sorting.tex:713–730"
    checked: original
    note: "출처는 축을 무작위로 고르고, 축보다 작은 것, 같은 것, 큰 것 셋으로 나눈다. 첫 원소를 축으로 쓰는 구현에서 비교가 n(n − 1)/2 번인 입력을 찾는 것, 값을 보지 않고 축을 고르는 모든 구현에 그런 입력이 있다는 것은 연습문제이다. 앞의 것이 이 항목의 (2)에서 등호가 성립하는 경우와 같다. 축과 같은 값은 한데 모여 작은 문제에 들어가지 않는다는 설명(265–270줄)은 반례 '값이 모두 같은 배열'의 세 갈래 나누기와 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리의 순서 $\prec_x$, 자리의 열, $x$의 차례에 맞다는 말, 비교, $\sigma_x$, $S_n$, 길이가 $0$인 열 $\varepsilon$, 이어 붙이기 $\frown$는 [[sorting-problem|배열과 정렬]]의 것이다. $L$은 [[integer-logarithm|정수 로그]]이다. $x$는 전순서집합의 값을 갖는 길이 $n \ge 0$인 배열이다.

**퀵 정렬**(quicksort). 길이 $k$인 자리의 열 $u$에 자리의 열 $\operatorname{QS}(u)$와 비교의 횟수 $Q(u)$를 길이에 대한 재귀([[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4))로 정한다.

- $k \le 1$이면 $\operatorname{QS}(u) = u$이고 $Q(u) = 0$이다.
- $k \ge 2$이면 $u$의 첫 항 $a = u(1)$을 **축**(pivot)이라 한다. $u(2), \dots, u(k)$를 차례로 $a$와 비교하여, $x(u(j)) < x(a)$인 항을 나온 차례대로 늘어놓은 열을 $u^-$, 나머지 항을 나온 차례대로 늘어놓은 열을 $u^+$라 한다. 비교는 $k - 1$번이고
  $$
  \begin{aligned}
  &\operatorname{QS}(u) = \operatorname{QS}(u^-) \\
  &\quad \frown \langle a \rangle \frown \operatorname{QS}(u^+), \\
  &Q(u) = k - 1 \\
  &\quad + Q(u^-) + Q(u^+)
  \end{aligned}
  $$
  이다.

$Q(x) = Q(\langle 1, \dots, n \rangle)$으로 쓴다.

다음이 성립한다.

1. (정렬한다) $\operatorname{QS}(\langle 1, \dots, n \rangle) = \langle \sigma_x(1), \dots, \sigma_x(n) \rangle$이다. 곧 퀵 정렬은 $x$를 안정하게 정렬한다.
2. (가장 많을 때) $Q(x) \le \dfrac{n(n - 1)}{2}$이다. $x$가 정렬되어 있거나, $i < j$인 모든 자리에서 $x(j) < x(i)$이면 등호가 성립한다.
3. (가장 적을 때) $n \ge 1$이면
   $$
   \begin{aligned}
   Q(x) &\ge \sum_{k=1}^{n} L(k) \\
   &= (n + 1)L(n) \\
   &\quad - 2^{L(n)+1} + 2
   \end{aligned}
   $$
   이고, 등호가 성립하는 순열 $x \in S_n$이 있다.
4. (답만 쓴다) $y$가 전순서집합의 값을 갖는 길이 $k$인 배열이고, 함수 $f : \{1, \dots, k\} \to \{1, \dots, n\}$이 모든 $i, j \in \{1, \dots, k\}$에서 "$x(f(i)) < x(f(j))$인 것은 정확히 $y(i) < y(j)$일 때"를 만족한다고 하자. 그러면 $x$에서 구한 $Q(\langle f(1), \dots, f(k) \rangle)$는 $Q(y)$와 같다. 특히 $x$가 단사이면 $Q(x)$는 $x$의 순위 배열의 것과 같다.
:::

:::english
Arrays, the order $\prec_x$, sequences of positions, "in order for $x$", comparisons, $\sigma_x$, $S_n$, the sequence $\varepsilon$ of length $0$ and concatenation $\frown$ are as in the entry on arrays and sorting; $L$ is the integer logarithm. Let $x$ be an array of length $n \ge 0$ with values in a totally ordered set.

**Quicksort.** For a sequence of positions $u$ of length $k$ define a sequence of positions $\operatorname{QS}(u)$ and the number of comparisons $Q(u)$ by recursion on length. If $k \le 1$, then $\operatorname{QS}(u) = u$ and $Q(u) = 0$. If $k \ge 2$, the first entry $a = u(1)$ is the **pivot**. Compare $u(2), \dots, u(k)$ with $a$ in turn; let $u^-$ be the sequence, in the same order, of those entries with $x(u(j)) < x(a)$, and $u^+$ the sequence, in the same order, of the others. This takes $k - 1$ comparisons, and $\operatorname{QS}(u) = \operatorname{QS}(u^-) \frown \langle a \rangle \frown \operatorname{QS}(u^+)$ and $Q(u) = k - 1 + Q(u^-) + Q(u^+)$. Write $Q(x) = Q(\langle 1, \dots, n \rangle)$.

1. $\operatorname{QS}(\langle 1, \dots, n \rangle) = \langle \sigma_x(1), \dots, \sigma_x(n) \rangle$; quicksort sorts $x$ stably.
2. $Q(x) \le n(n - 1)/2$. Equality holds if $x$ is sorted, or if $x(j) < x(i)$ for all positions $i < j$.
3. If $n \ge 1$, then $Q(x) \ge \sum_{k=1}^{n} L(k) = (n + 1)L(n) - 2^{L(n)+1} + 2$, and equality holds for some permutation $x \in S_n$.
4. Let $y$ be an array of length $k$ with values in a totally ordered set, and let $f : \{1, \dots, k\} \to \{1, \dots, n\}$ be a function such that, for all $i, j \in \{1, \dots, k\}$, $x(f(i)) < x(f(j))$ if and only if $y(i) < y(j)$. Then $Q(\langle f(1), \dots, f(k) \rangle)$, computed in $x$, equals $Q(y)$. In particular, if $x$ is injective, $Q(x)$ equals the number for the rank array of $x$.
:::

## 직관

키 순서로 줄을 세우는 다른 방법이 있습니다. 맨 앞 사람을 기준으로 정하고, 그보다 작은 사람은 왼쪽으로, 나머지는 오른쪽으로 보냅니다. 기준이 된 사람은 이미 자기 자리에 섰습니다. 왼쪽 무리와 오른쪽 무리에서 같은 일을 되풀이합니다.

배열 $(4, 6, 1, 3, 5)$에서 축은 $4$입니다. 작은 것은 $1, 3$, 나머지는 $6, 5$입니다. $1, 3$에서 축 $1$을 쓰면 $1, 3$이 되고, $6, 5$에서 축 $6$을 쓰면 $5, 6$이 됩니다. 이어 붙이면 $1, 3, 4, 5, 6$입니다. 병합 정렬은 나누기가 쉽고 합치기에 비교를 쓰지만, 퀵 정렬은 나누기에 비교를 모두 쓰고 합치기는 붙이기만 하면 됩니다.

비교의 횟수는 축이 얼마나 가운데에 떨어지는지에 달렸습니다. 늘 반씩 나뉘면 단계의 수가 $L(n)$쯤이어서 적게 듭니다. 축이 늘 끝값이면 한쪽 무리가 비고 다른 쪽은 하나만 줄어서 $(n - 1) + (n - 2) + \cdots + 1$번이 됩니다. 첫 값을 축으로 쓰면 **이미 정렬된 배열**이 바로 그런 경우입니다. 할 일이 없는 배열에서 가장 오래 걸리는 것은 [[insertion-sort|삽입 정렬]]과 정반대입니다.

가장 적을 때의 값 $\sum_{k=1}^{n} L(k)$는 다음처럼 읽을 수 있습니다. 첫 축은 비교를 당하지 않고, 둘째 단계의 축 두 개는 한 번씩, 셋째 단계의 축 네 개는 두 번씩 비교를 당합니다. 값마다 축이 되기 전에 비교당한 횟수를 더하면 $0 + 1 + 1 + 2 + 2 + 2 + 2 + 3 + \cdots$이 됩니다.

## 증명

:::idea
정당성과 횟수 모두 길이에 대한 귀납이다. 가장 적을 때는 두 무리의 길이를 고르게 할수록 합이 커지지 않는다는 것을 쓴다.
:::

:::hint
(3)에서 $g(n) = \sum_{k=1}^{n} L(k)$로 두면 $g(p) - g(p - 1) = L(p)$이다. $p \ge q + 2$일 때 $(p, q)$를 $(p - 1, q + 1)$로 바꾸면 $g(p) + g(q)$는 어떻게 변하는가?
:::

:::proof
$u^-$와 $u^+$의 길이의 합은 $k - 1$이므로 재귀에서 나오는 길이는 모두 $k$보다 작다.

**(1).** 자리의 열 $u$의 항이 앞에서 뒤로 커지는 수이면 $\operatorname{QS}(u)$는 $x$의 차례에 맞고 나오는 자리 전체가 $u$의 것과 같다는 것을 길이 $k$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $k \le 1$이면 분명하다. $k \ge 2$라 하자. $j \ge 2$이면 $a = u(1) < u(j)$이므로, [[sorting-problem|배열과 정렬]]의 (1)의 (i)에 의해 $x(u(j)) < x(a)$인 것은 정확히 $u(j) \prec_x a$일 때이다. 그러므로 $u^-$의 항은 모두 $a$보다 먼저이고 $u^+$의 항은 모두 $a$보다 뒤이다. $u^-$와 $u^+$는 $u$의 항을 나온 차례대로 늘어놓은 것이므로 항이 커지는 수이고, 귀납 가정에 의해 $\operatorname{QS}(u^-)$와 $\operatorname{QS}(u^+)$는 차례에 맞고 같은 자리들이 나온다. 추이성에 의해 $u^-$의 항은 $u^+$의 항보다 먼저이다. 따라서 이어 붙인 열도 차례에 맞고, 나오는 자리 전체는 $u$의 것이다. $u = \langle 1, \dots, n \rangle$에 쓰면 배열과 정렬의 (1)의 (iii)에 의해 (1)이 나온다.

**(2).** 길이 $k$인 모든 $u$에서 $Q(u) \le k(k - 1)/2$임을 강한 귀납법으로 보인다. $k \le 1$이면 둘 다 $0$이다. $k \ge 2$이고 $u^-$, $u^+$의 길이를 $p$, $q$라 하면 $p + q = k - 1$이고
$$
\begin{aligned}
&\frac{k(k - 1)}{2} - (p + q) \\
&\quad - \frac{p(p - 1)}{2} - \frac{q(q - 1)}{2} \\
&= pq \ge 0
\end{aligned}
$$
이다. 왼쪽의 $k$에 $p + q + 1$을 넣어 전개하면 $pq$가 된다. 귀납 가정과 합치면 부등식이 나온다.

$x$가 정렬되어 있으면 $\langle i, i + 1, \dots, n \rangle$ 꼴의 열에서 축 $i$보다 작은 값이 없으므로 $u^- = \varepsilon$, $u^+ = \langle i + 1, \dots, n \rangle$이다. 그러므로 $Q(x) = (n - 1) + (n - 2) + \cdots + 1$이다. 모든 $i < j$에서 $x(j) < x(i)$이면 $u^- = \langle i + 1, \dots, n \rangle$, $u^+ = \varepsilon$이므로 같은 값이다. $n \le 1$이면 둘 다 $0$이다.

**(4).** $f$를 항마다 적용하는 것을 $f \circ v$로 쓰고, $\{1, \dots, k\}$의 모든 자리의 열 $v$에서 $x$의 $Q(f \circ v)$와 $y$의 $Q(v)$가 같다는 것을 $v$의 길이에 대한 강한 귀납법으로 보인다. 길이가 $1$ 이하이면 둘 다 $0$이다. 길이가 $2$ 이상이면 비교마다 두 배열에서 답이 같으므로 $(f \circ v)^- = f \circ v^-$이고 $(f \circ v)^+ = f \circ v^+$이며, 귀납 가정에 의해 $Q$의 값도 같다. $v = \langle 1, \dots, k \rangle$로 두면 (4)이다. $x$가 단사이면 배열과 정렬의 (2)의 (ii)에 의해 순위 배열과 항등함수가 가정을 만족한다.

**(3).** $g(0) = 0$, $g(n) = \sum_{k=1}^{n} L(k)$로 둔다. 등식은 [[integer-logarithm|정수 로그]]의 (6)이다. 두 가지를 보인다.

(가) $n \ge 1$이고 $p, q \ge 0$이 $p + q = n - 1$인 정수이면 $g(p) + g(q) \ge g(\lfloor n/2 \rfloor) + g(\lfloor (n - 1)/2 \rfloor)$이다. $p \ge q$라 해도 된다. $p \ge q + 2$이면 $L$이 줄지 않으므로(정수 로그의 (1))
$$
\begin{aligned}
g(p) - g(p - 1) &= L(p) \\
&\ge L(q + 1) \\
&= g(q + 1) - g(q)
\end{aligned}
$$
이고, 따라서 $(p, q)$를 $(p - 1, q + 1)$로 바꾸어도 $g(p) + g(q)$는 커지지 않는다. 이 일을 되풀이하면 $p - q$가 $2$씩 줄어 $0$이나 $1$이 되고, 그때 $p = \lfloor n/2 \rfloor$, $q = \lfloor (n - 1)/2 \rfloor$이다.

(나) $n \ge 1$이면
$$
g(n) = n - 1 + g\bigl(\lfloor \tfrac{n}{2} \rfloor\bigr) + g\bigl(\lfloor \tfrac{n - 1}{2} \rfloor\bigr)
$$
이다. $L(1) = 0$이고 $k \ge 2$이면 정수 로그의 (2)에 의해 $L(k) = 1 + L(\lfloor k/2 \rfloor)$이므로 $g(n) = (n - 1) + \sum_{k=2}^{n} L(\lfloor k/2 \rfloor)$이다. $2 \le k \le n$인 짝수 $k = 2j$는 $1 \le j \le \lfloor n/2 \rfloor$에, 홀수 $k = 2j + 1$은 $1 \le j \le \lfloor (n - 1)/2 \rfloor$에 하나씩 대응하고 두 경우 모두 $\lfloor k/2 \rfloor = j$이므로 (나)가 나온다.

이제 길이 $k$인 모든 $u$에서 $Q(u) \ge g(k)$임을 강한 귀납법으로 보인다. $k \le 1$이면 둘 다 $0$이다. $k \ge 2$이면 귀납 가정과 (가), (나)에 의해 $Q(u) \ge k - 1 + g(p) + g(q) \ge g(k)$이다.

등호가 성립하는 순열 $x_n \in S_n$을 재귀로 만든다. $x_0$, $x_1$은 하나뿐인 순열이다. $n \ge 2$이면 $p = \lfloor (n - 1)/2 \rfloor$, $q = \lfloor n/2 \rfloor$으로 두고($p + q = n - 1$)
$$
\begin{aligned}
x_n(1) &= p + 1, \\
x_n(1 + i) &= x_p(i) \quad (1 \le i \le p), \\
x_n(1 + p + i) &= p + 1 + x_q(i) \\
&\qquad (1 \le i \le q)
\end{aligned}
$$
로 정한다. 값이 차례로 $p + 1$, $1, \dots, p$의 순열, $p + 2, \dots, n$의 순열이므로 $x_n \in S_n$이다. $u = \langle 1, \dots, n \rangle$에서 $u^- = \langle 2, \dots, p + 1 \rangle$이고 $u^+ = \langle p + 2, \dots, n \rangle$이며, (4)에 의해 $Q(u^-) = Q(x_p)$, $Q(u^+) = Q(x_q)$이다. 귀납 가정과 (나)에 의해 $Q(x_n) = n - 1 + g(p) + g(q) = g(n)$이다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)의 퀵 정렬]
값으로 적습니다.

| 나누는 열 | 작은 쪽 | 나머지 | 비교 |
|---|---|---|---|
| $5, 2, 8, 1, 9, 3$ | $2, 1, 3$ | $8, 9$ | $5$ |
| $2, 1, 3$ | $1$ | $3$ | $2$ |
| $8, 9$ | 없음 | $9$ | $1$ |

모두 $8$번입니다. 이어 붙이면 $1, 2, 3$, $5$, $8, 9$입니다. 길이가 $6$일 때 (3)의 가장 작은 값은 $L(1) + \cdots + L(6) = 0 + 1 + 1 + 2 + 2 + 2 = 8$이므로 이 배열에서는 가장 적은 횟수가 나왔습니다. 여섯 값에서 축을 뺀 다섯 값이 셋과 둘로, 그 셋이 하나와 하나로 가장 고르게 나뉘었기 때문입니다.
:::

:::example[비교가 가장 적은 순열: n = 7]
증명의 방법으로 만들면 $p = q = 3$이고 $x_3 = (2, 1, 3)$이므로 $x_7 = (4, 2, 1, 3, 6, 5, 7)$입니다. 첫 단계에 $6$번, 둘째 단계에 $2 + 2$번, 합쳐 $10$번입니다. 정렬된 배열 $(1, 2, \dots, 7)$에서는 $21$번입니다.
:::

:::counterexample[값이 모두 같은 배열]
모든 값이 같아도 정렬된 배열이므로 (2)에 의해 비교는 $n(n - 1)/2$번입니다. 축보다 작은 값이 없어서 나머지가 모두 한쪽으로 갑니다. 축과 같은 값을 따로 모으는 세 갈래 나누기를 쓰면 이 배열에서는 한 번의 나누기로 끝나지만, 같은지 가리는 비교를 따로 해야 합니다.
:::

## 역사와 맥락

Erickson 의 책(p.29)에 따르면 퀵 정렬은 호어(Tony Hoare)가 1959년에 발견해 1961년에 발표했습니다.

## 확인 질문

:::check[$n = 3$일 때 비교가 두 번인 순열을 모두 찾으시오.]
처음에 두 번 비교하고, 그 뒤에 비교가 없으려면 두 무리의 길이가 모두 $1$이어야 합니다. 축이 가운데 값이어야 하므로 $(2, 1, 3)$과 $(2, 3, 1)$ 둘입니다. 나머지 네 순열에서는 한 무리의 길이가 $2$이므로 세 번입니다.
:::

:::check[축을 첫 항 대신 마지막 항으로 정하고 "작은 것"과 "나머지"로 나누는 규칙을 그대로 쓰면 안정한가?]
그렇지 않습니다. 배열 $(2, 2)$에서 축은 자리 $2$이고, 자리 $1$의 값은 축보다 작지 않으므로 축 뒤로 갑니다. 결과는 $\langle 2, 1 \rangle$입니다. 축이 첫 항이면 같은 값은 모두 축보다 뒤의 자리이므로 뒤로 보내는 것이 맞습니다.
:::
