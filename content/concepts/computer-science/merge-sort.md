---
title: 병합 정렬
title_en: Merge Sort
aliases: [합병 정렬, 병합, 두 정렬된 열 합치기, 병합 정렬의 비교 횟수, merge sort, mergesort, merging]
kind: theorem
field: computer-science
msc: ["68P10", "68W40"]
level: undergrad
summary: 배열을 반으로 나누어 각각 정렬하고 맨 앞끼리 견주며 하나로 합치는 정렬이 안정하게 정렬한다는 것을 귀납법으로 증명한다. 비교가 가장 많을 때의 횟수가 만족하는 점화식을 정확히 풀어, 길이 n 과 n 의 정수 로그의 곱과 같은 크기임을 보인다.
requires: [sorting-problem, algorithm-and-step-count, integer-logarithm, asymptotic-notation, finite-sum-of-reals, strong-induction, mathematical-induction, power-of-a-real-number]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.4절 Mergesort, Lemma 1.1, Theorem 1.2 와 Analysis, p.26–28 (역사는 p.26 과 각주 5); 1.7절의 Figure 1.10, p.33"
    checked: original
    note: "정당성을 병합과 정렬에 차례로 귀납법을 써서 보이는 길이 같다. 출처는 앞쪽에 ⌊n/2⌋ 개를 두고, A[i] < A[j] 일 때만 앞쪽 것을 꺼내므로 값이 같으면 뒤쪽 것이 먼저 나온다. 이 항목은 앞쪽에 ⌈n/2⌉ 개를 두고 값이 같으면 앞쪽 것을 꺼내어 안정하게 만든다. 출처는 실행 시간의 점화식 T(n) = T(⌈n/2⌉) + T(⌊n/2⌋) + O(n) 을 적고 O(n log n) 이라고 푼다. Figure 1.10 은 나눈 모습을 층마다 그린 나무이고, 직관에서 층마다 세는 것과 같은 그림이다. 역사 서술은 p.26 과 각주 5 를 따랐다."
  - ref: morin-open-data-structures
    loc: "Merge-Sort, latex/sorting.tex:56–169"
    checked: original
    note: "출처는 병합의 비교가 n − 1 번 이하라고 적고, 비교가 모두 n log n 번 이하라는 것을 n 에 대한 귀납법으로 증명한다. 그 앞에서는 나눈 층마다 드는 시간을 더해 O(n log n) 을 설명한다(91–118줄). (3)의 (ii)의 정확한 합과 그 횟수가 이루어지는 입력은 이 사이트가 적은 것이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "Analysis of Bubble Sort and Merge Sort, src/S84.xml:246–303; Exercises, src/S84.xml:470–493 (연습문제 8)"
    checked: original
    note: "출처는 병합에 n 만큼 든다고 보아 T(n) = n + T(⌊n/2⌋) + T(⌈n/2⌉), T(1) = 0 을 세우고 n = 2^r 에서 T(n) = r·2^r 을 얻는다. 이 항목은 병합의 비교를 많아야 n − 1 번으로 세므로 식의 n 자리에 n − 1 이 온다. 출처도 연습문제 8 의 답에서는 병합의 비교가 n − 1 번이면 된다고 보고 n − 1 을 쓰며, 나누는 데 드는 0.1 을 더한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Sorting, source/s_induction_recursion.ptx:315–381"
    checked: original
    note: "출처는 앞쪽에 ⌈n/2⌉ 개, 뒤쪽에 ⌊n/2⌋ 개를 두고 나누며 이 항목도 그렇게 나눈다. 출처는 길이가 9 인 예를 들고 S(2n) ≤ 2S(n) + 2n 을 적고, 여기서 S(n) < Cn log n 을 얻는다고 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
배열, 자리의 순서 $\prec_x$, 자리의 열, $x$의 차례에 맞다는 말, 비교, $\sigma_x$, $S_n$, 길이가 $0$인 열 $\varepsilon$, 이어 붙이기 $\frown$는 [[sorting-problem|배열과 정렬]]의 것이다. $L$은 [[integer-logarithm|정수 로그]], $\lceil \cdot \rceil$은 같은 항목의 천장이다. $x$는 전순서집합의 값을 갖는 길이 $n \ge 0$인 배열이다. 아래의 재귀는 길이에 대한 것이고 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (4)로 정당화된다.

**병합.** 자리의 열 $s$, $t$에 자리의 열 $\operatorname{merge}(s, t)$와 비교의 횟수 $\kappa(s, t)$를 다음과 같이 정한다.

- $s = \varepsilon$이면 $\operatorname{merge}(s, t) = t$, $t = \varepsilon$이면 $\operatorname{merge}(s, t) = s$이고, 두 경우 모두 $\kappa(s, t) = 0$이다.
- $s = \langle a \rangle \frown s'$, $t = \langle b \rangle \frown t'$이면 $x(b) < x(a)$인지 비교한다. 그러면
  $$
  \begin{aligned}
  &\operatorname{merge}(s, t) \\
  &\quad = \langle b \rangle \frown \operatorname{merge}(s, t'), \\
  &\kappa(s, t) = 1 + \kappa(s, t')
  \end{aligned}
  $$
  이고, 아니면
  $$
  \begin{aligned}
  &\operatorname{merge}(s, t) \\
  &\quad = \langle a \rangle \frown \operatorname{merge}(s', t), \\
  &\kappa(s, t) = 1 + \kappa(s', t)
  \end{aligned}
  $$
  이다.

**병합 정렬**(merge sort). 길이 $k$인 자리의 열 $u$에 자리의 열 $\operatorname{MS}(u)$와 비교의 횟수 $M(u)$를 정한다. $k \le 1$이면 $\operatorname{MS}(u) = u$, $M(u) = 0$이다. $k \ge 2$이면 $u = u' \frown u''$으로 나누되 $u'$의 길이는 $\lceil k/2 \rceil$, $u''$의 길이는 $\lfloor k/2 \rfloor$이고
$$
\begin{aligned}
\operatorname{MS}(u) &= \operatorname{merge}(s, t), \\
M(u) &= M(u') + M(u'') + \kappa(s, t)
\end{aligned}
$$
이다. 여기서 $s = \operatorname{MS}(u')$, $t = \operatorname{MS}(u'')$이다. $M(x) = M(\langle 1, \dots, n \rangle)$으로 쓴다.

**횟수의 점화식.** $W(0) = W(1) = 0$이고 $n \ge 2$에서
$$
W(n) = W\bigl(\lceil \tfrac{n}{2} \rceil\bigr) + W\bigl(\lfloor \tfrac{n}{2} \rfloor\bigr) + n - 1
$$
로 함수 $W$를 정한다.

다음이 성립한다.

1. (병합) $s$, $t$가 $x$의 차례에 맞고, $s$에 나오는 모든 자리가 $t$에 나오는 모든 자리보다 작은 수라 하자. 그러면 $\operatorname{merge}(s, t)$는 $x$의 차례에 맞고, 나오는 자리 전체는 $s$의 것과 $t$의 것을 합친 것이다. $s$, $t$의 길이가 $p, q \ge 1$이면
   $$
   \min\{p, q\} \le \kappa(s, t) \le p + q - 1
   $$
   이다.
2. (정렬한다) $\operatorname{MS}(\langle 1, \dots, n \rangle) = \langle \sigma_x(1), \dots, \sigma_x(n) \rangle$이다. 곧 병합 정렬은 $x$를 안정하게 정렬한다.
3. (비교의 횟수)
   - (i) $M(x) \le W(n)$이다. 또 $M(\sigma) = W(n)$인 순열 $\sigma \in S_n$이 있다. 곧 $W(n)$은 길이 $n$인 배열에서 비교의 횟수의 가장 큰 값이다.
   - (ii) $n \ge 1$이면 $W(n) = \sum_{k=1}^{n-1} (L(k) + 1)$이다. $n \ge 2$이고 $c = L(n - 1) + 1$이면 $W(n) = nc - 2^c + 1$이다.
   - (iii) $n \ge 1$이고 $c \ge 0$이 $n \le 2^c$인 정수이면 $W(n) \le nc$이다. 또 $n \ge 1$이면
     $$
     \begin{aligned}
     nL(n) - 2n &\le W(n) \\
     &\le nL(n) + n
     \end{aligned}
     $$
     이고, 따라서 $W \in \Theta(n L(n))$이다([[asymptotic-notation|큰 O, Ω, Θ]]).
:::

:::english
Arrays, the order $\prec_x$, sequences of positions, "in order for $x$", comparisons, $\sigma_x$, $S_n$, the sequence $\varepsilon$ of length $0$ and concatenation $\frown$ are as in the entry on arrays and sorting. $L$ is the integer logarithm. Let $x$ be an array of length $n \ge 0$ with values in a totally ordered set. The recursions below are on length.

**Merging.** For sequences of positions $s$, $t$ define $\operatorname{merge}(s, t)$ and the number of comparisons $\kappa(s, t)$. If $s = \varepsilon$, then $\operatorname{merge}(s, t) = t$; if $t = \varepsilon$, then $\operatorname{merge}(s, t) = s$; in both cases $\kappa(s, t) = 0$. If $s = \langle a \rangle \frown s'$ and $t = \langle b \rangle \frown t'$, compare whether $x(b) < x(a)$. If so, $\operatorname{merge}(s, t) = \langle b \rangle \frown \operatorname{merge}(s, t')$ and $\kappa(s, t) = 1 + \kappa(s, t')$; otherwise $\operatorname{merge}(s, t) = \langle a \rangle \frown \operatorname{merge}(s', t)$ and $\kappa(s, t) = 1 + \kappa(s', t)$.

**Merge sort.** For a sequence of positions $u$ of length $k$ define $\operatorname{MS}(u)$ and the number of comparisons $M(u)$. If $k \le 1$, then $\operatorname{MS}(u) = u$ and $M(u) = 0$. If $k \ge 2$, write $u = u' \frown u''$ with $u'$ of length $\lceil k/2 \rceil$ and $u''$ of length $\lfloor k/2 \rfloor$, put $s = \operatorname{MS}(u')$ and $t = \operatorname{MS}(u'')$, and let $\operatorname{MS}(u) = \operatorname{merge}(s, t)$ and $M(u) = M(u') + M(u'') + \kappa(s, t)$. Write $M(x) = M(\langle 1, \dots, n \rangle)$.

Define $W$ by $W(0) = W(1) = 0$ and $W(n) = W(\lceil n/2 \rceil) + W(\lfloor n/2 \rfloor) + n - 1$ for $n \ge 2$.

1. Let $s$, $t$ be in order for $x$, and let every position in $s$ be a smaller number than every position in $t$. Then $\operatorname{merge}(s, t)$ is in order for $x$, and its entries are those of $s$ together with those of $t$. If $s$, $t$ have lengths $p, q \ge 1$, then $\min\{p, q\} \le \kappa(s, t) \le p + q - 1$.
2. $\operatorname{MS}(\langle 1, \dots, n \rangle) = \langle \sigma_x(1), \dots, \sigma_x(n) \rangle$; merge sort sorts $x$ stably.
3. (i) $M(x) \le W(n)$, and some permutation $\sigma \in S_n$ has $M(\sigma) = W(n)$. Thus $W(n)$ is the largest number of comparisons for arrays of length $n$. (ii) If $n \ge 1$, then $W(n) = \sum_{k=1}^{n-1} (L(k) + 1)$. If $n \ge 2$ and $c = L(n - 1) + 1$, then $W(n) = nc - 2^c + 1$. (iii) If $n \ge 1$ and $c \ge 0$ is an integer with $n \le 2^c$, then $W(n) \le nc$. Moreover $nL(n) - 2n \le W(n) \le nL(n) + n$ for $n \ge 1$, and hence $W \in \Theta(n L(n))$.
:::

## 직관

이미 정렬된 두 줄 $2, 5, 8$과 $1, 3, 9$를 하나로 합치는 것은 쉽습니다. 가장 작은 값은 두 줄의 맨 앞 가운데 하나이므로 맨 앞끼리만 견주면 됩니다. $2$와 $1$을 견주어 $1$을 꺼내고, $2$와 $3$을 견주어 $2$를 꺼내고, 이렇게 계속합니다. 비교 한 번에 값 하나가 나오고, 마지막에 남은 값은 견줄 상대가 없으므로 그냥 붙입니다. 그래서 여섯 개를 합치는 데 비교는 많아야 다섯 번입니다.

그러면 정렬된 두 줄은 어디서 얻을까요? 배열을 반으로 나누어 각각을 같은 방법으로 정렬합니다. 나누다 보면 길이가 $1$이 되고, 값 하나는 이미 정렬되어 있습니다.

횟수를 어림해 봅시다. 길이가 $8$이면 길이 $4$인 두 줄을 합치는 데 $7$번 이하, 그 앞 단계에서 길이 $2$인 줄들을 합치는 데 $3 + 3$번 이하, 맨 처음에 $1 + 1 + 1 + 1$번입니다. 단계마다 $n$번에 조금 못 미치고 단계의 수는 반으로 나누는 횟수이므로 모두 $n L(n)$쯤입니다. $7 + 6 + 4 = 17 = W(8)$이고, 같은 길이에서 삽입 정렬이 가장 많이 비교할 때는 $28$번입니다. 길이가 $1000$이면 $W(1000) = 8977$이고 삽입 정렬은 $499500$번입니다.

값이 같을 때 $s$ 쪽, 곧 원래 앞에 있던 쪽을 꺼내는 것이 안정성을 지킵니다. 병합할 때 견주는 두 자리는 언제나 앞쪽 절반의 것과 뒤쪽 절반의 것이므로, "뒤의 것이 더 작은가?"라는 질문 하나로 자리의 순서를 알 수 있습니다.

횟수는 배열이 어떻게 놓여 있는지에 따라 달라지지만 그 폭이 넓지 않습니다. 길이가 $8$이면 언제나 $12$번에서 $17$번 사이입니다.

(3)의 점화식은 나누어 푸는 알고리즘에서 늘 나오는 꼴입니다. 여기서는 $W(n + 1) - W(n)$을 보면 정확히 풀립니다. 값이 하나 늘 때 비교는 $L(n) + 1$번 늡니다.

## 증명

:::idea
병합이 맞다는 것은 두 열의 길이의 합에 대한 귀납, 정렬이 맞다는 것은 길이에 대한 귀납이다. 횟수는 $W(n + 1) - W(n) = L(n) + 1$을 보여 구한다.
:::

:::hint
병합에서 $s$의 맨 앞 $a$와 $t$의 맨 앞 $b$를 견주어 나온 쪽은 남은 모든 자리보다 먼저인가?
:::

:::hint
비교가 가장 많으려면 마지막 비교까지 두 줄이 모두 남아 있어야 한다. 가장 큰 두 값을 서로 다른 절반에 두어 보라.
:::

:::proof
**(1).** $p + q$에 대한 귀납법이다($p$, $q$는 $s$, $t$의 길이). $p = 0$이거나 $q = 0$이면 첫 문장은 분명하다. $s = \langle a \rangle \frown s'$, $t = \langle b \rangle \frown t'$이라 하자. $a < b$이므로 [[sorting-problem|배열과 정렬]]의 (1)의 (i)에 의해 $x(b) < x(a)$인 것은 정확히 $b \prec_x a$일 때이다.

$b \prec_x a$이면, $a$는 $s'$의 모든 항보다 먼저이고 $b$는 $t'$의 모든 항보다 먼저이므로, 추이성에 의해 $b$는 $s$와 $t'$의 모든 항보다 먼저이다. $s$, $t'$도 (1)의 가정을 만족하므로 귀납 가정에 의해 $\operatorname{merge}(s, t')$은 차례에 맞고 $s$와 $t'$의 자리가 나온다. 그 앞에 $b$를 붙여도 차례에 맞다. $b \prec_x a$가 아니면 $a \ne b$이므로 $a \prec_x b$이고, 같은 까닭으로 $a$는 $s'$과 $t$의 모든 항보다 먼저이며, $\operatorname{merge}(s', t)$에 귀납 가정을 쓰면 된다.

$p, q \ge 1$이라 하자. 비교를 한 번 하면 두 길이 가운데 하나가 $1$ 줄어든다. 줄어든 길이가 $0$이면 $\kappa(s, t) = 1$이고 그 길이는 $1$이었으므로 $\min\{p, q\} = 1 \le p + q - 1$이다. 줄어든 뒤에도 두 길이 $p'$, $q'$이 $1$ 이상이면 $p' + q' = p + q - 1$이고 $\min\{p', q'\} \ge \min\{p, q\} - 1$이므로, 귀납 가정에 의해
$$
\begin{aligned}
\min\{p, q\} &\le 1 + \kappa' \\
&\le 1 + (p + q - 2)
\end{aligned}
$$
이다. 여기서 $\kappa'$은 나머지 병합의 비교의 횟수이고 $\kappa(s, t) = 1 + \kappa'$이다.

**(2).** 자리의 열 $u$의 항이 앞에서 뒤로 커지는 수이면 $\operatorname{MS}(u)$는 $x$의 차례에 맞고 나오는 자리 전체가 $u$의 것과 같다는 것을 $u$의 길이 $k$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $k \le 1$이면 분명하다. $k \ge 2$이면 [[integer-logarithm|정수 로그]]의 (7)에 의해 $u'$과 $u''$의 길이는 $1$ 이상이고 $k$보다 작으며 합이 $k$이다. 귀납 가정에 의해 $s$와 $t$는 차례에 맞고, 나오는 자리는 $u'$과 $u''$의 것이므로 $s$의 자리는 모두 $t$의 자리보다 작은 수이다. (1)을 쓰면 된다. $u = \langle 1, \dots, n \rangle$에 이것을 쓰면 배열과 정렬의 (1)의 (iii)에 의해 결과는 $\langle \sigma_x(1), \dots, \sigma_x(n) \rangle$이다.

**(3)의 (ii).** $n \ge 1$에서 $D(n) = W(n + 1) - W(n)$으로 두고 $D(n) = L(n) + 1$을 강한 귀납법으로 보인다. $W(2) = 1$이므로 $D(1) = 1 = L(1) + 1$이다. $n \ge 2$라 하고 $h = \lfloor n/2 \rfloor \ge 1$로 둔다. $n = 2h$이면 $n + 1 = 2h + 1$은 $h + 1$과 $h$로, $n$은 $h$와 $h$로 나뉘므로
$$
\begin{aligned}
D(n) &= W(h + 1) + W(h) + 2h \\
&\quad - \bigl(2W(h) + 2h - 1\bigr) \\
&= D(h) + 1
\end{aligned}
$$
이다. $n = 2h + 1$이면 $n + 1$은 $h + 1$과 $h + 1$로 나뉘므로
$$
\begin{aligned}
D(n) &= 2W(h + 1) + 2h + 1 \\
&\quad - \bigl(W(h + 1) + W(h) + 2h\bigr) \\
&= D(h) + 1
\end{aligned}
$$
이다. 어느 쪽이든 귀납 가정과 정수 로그의 (2)에 의해 $D(n) = L(h) + 2 = L(n) + 1$이다. $W(1) = 0$에서 시작해 $D(1), \dots, D(n - 1)$을 더하면 첫째 식이 나온다.

$n \ge 2$이면 정수 로그의 (6)에 의해
$$
\begin{aligned}
W(n) &= \sum_{k=1}^{n-1} L(k) + (n - 1) \\
&= nL(n - 1) - 2^{L(n-1)+1} \\
&\quad + 2 + (n - 1) \\
&= nc - 2^c + 1
\end{aligned}
$$
이다.

**(3)의 (i)의 부등식.** 길이가 $k$인 모든 자리의 열 $u$에서 $M(u) \le W(k)$임을 강한 귀납법으로 보인다. $k \le 1$이면 둘 다 $0$이다. $k \ge 2$이면 $\operatorname{MS}(u')$, $\operatorname{MS}(u'')$의 길이는 $u'$, $u''$의 길이와 같으므로(병합한 열의 길이는 두 길이의 합이다) (1)의 증명의 마지막 문단에 의해 $\kappa(s, t) \le k - 1$이다. 그 문단은 $s$, $t$가 차례에 맞는지를 쓰지 않았다. 귀납 가정과 합치면 $M(u) \le W(k)$이다.

**(3)의 (i)의 등호.** 먼저 병합 정렬이 비교의 답만 쓴다는 것을 적어 둔다. $y$가 길이 $k$인 배열이고, 함수 $f : \{1, \dots, k\} \to \{1, \dots, n\}$이 모든 $i$, $j$에서 "$x(f(i)) < x(f(j))$인 것은 정확히 $y(i) < y(j)$일 때"를 만족한다고 하자. 그러면 $\{1, \dots, k\}$의 자리의 열 $v$의 항마다 $f$를 적용한 열 $f \circ v$에 대해, $x$에서의 $M(f \circ v)$는 $y$에서의 $M(v)$와 같고, $x$에서의 $\operatorname{MS}(f \circ v)$는 $y$에서의 $\operatorname{MS}(v)$에 $f$를 적용한 것이다. 병합에서도 정렬에서도 걸음마다 같은 답을 얻어 같은 쪽으로 가므로 길이에 대한 귀납으로 따라 나온다.

$n$에 대한 강한 귀납법으로 $M(\sigma) = W(n)$인 $\sigma \in S_n$을 만든다. $n \le 1$이면 하나뿐인 순열이다. $n \ge 2$라 하고 $p = \lceil n/2 \rceil$, $q = \lfloor n/2 \rfloor$로 둔다. 귀납 가정의 순열 $\tau \in S_p$, $\tau' \in S_q$로 $\sigma$를 다음과 같이 정한다. $1 \le i \le p$이면 $\tau(i) < p$일 때 $\sigma(i) = \tau(i)$, $\tau(i) = p$일 때 $\sigma(i) = n$이다. $1 \le i \le q$이면 $\sigma(p + i) = p - 1 + \tau'(i)$이다. 앞쪽 절반의 값은 $1, \dots, p - 1$과 $n$이고 뒤쪽 절반의 값은 $p, \dots, n - 1$이므로 $\sigma \in S_n$이다. 앞쪽 절반에서 두 값의 대소는 $\tau$에서와 같고 뒤쪽 절반에서는 $\tau'$에서와 같으므로, 위에 적어 둔 것을 $f(i) = i$와 $f(i) = p + i$에 쓰면 두 절반을 정렬하는 비교는 $W(p) + W(q)$번이다.

이제 두 절반을 병합한다. 값 $n$은 앞쪽 절반에, 값 $n - 1$은 뒤쪽 절반에 있다($q \ge 1$). (2)에 의해 병합은 값을 $1, 2, \dots, n$의 차례로 꺼낸다. 값 $n - 1$을 꺼낼 때까지 $s$에는 $n$이, $t$에는 $n - 1$이 남아 있으므로, 처음 $n - 1$개를 꺼낼 때마다 비교를 한 번 한다. 그러므로 $\kappa(s, t) = n - 1$이고 $M(\sigma) = W(n)$이다.

**(3)의 (iii).** $n = 1$이면 $W(1) = 0$이므로 첫 부등식이 성립한다. $n \ge 2$이고 $n \le 2^c$이면 정수 로그의 (4)에 의해 $c_0 = L(n - 1) + 1 \le c$이고, (ii)와 $2^{c_0} \ge 1$에 의해 $W(n) \le nc_0 \le nc$이다. $n < 2^{L(n)+1}$이므로 $c = L(n) + 1$로 두면 $W(n) \le nL(n) + n$이다. 아래쪽은 $n = 1$이면 $-2 \le 0$이다. $n \ge 2$이면 정수 로그의 (4)에 의해 $L(n) \le c_0$이고 $2^{c_0} = 2 \cdot 2^{L(n-1)} \le 2(n - 1)$이므로 $W(n) = nc_0 - 2^{c_0} + 1 \ge nL(n) - 2n$이다.

$n \ge 16$이면 $L(n) \ge 4$이므로 $2n \le nL(n)/2$이고 $n \le nL(n)$이다. 따라서 $\frac{1}{2} nL(n) \le W(n) \le 2nL(n)$이고, [[asymptotic-notation|큰 O, Ω, Θ]]의 (7)에 의해 $W \in \Theta(nL(n))$이다.
:::

## 예시와 반례

:::example[배열 (5, 2, 8, 1, 9, 3)의 병합 정렬]
앞 세 값과 뒤 세 값으로 나눕니다. 값으로 적습니다.

| 병합하는 두 줄 | 결과 | 비교 |
|---|---|---|
| $5$와 $2$ | $2, 5$ | $1$ |
| $2, 5$와 $8$ | $2, 5, 8$ | $2$ |
| $1$과 $9$ | $1, 9$ | $1$ |
| $1, 9$와 $3$ | $1, 3, 9$ | $2$ |
| $2, 5, 8$과 $1, 3, 9$ | $1, 2, 3, 5, 8, 9$ | $5$ |

모두 $11$번입니다. 길이가 $3$인 줄은 $2$개와 $1$개로 나누었습니다. $W(6) = 2W(3) + 5 = 2 \cdot 3 + 5 = 11$이므로 이 배열에서는 가장 많을 때의 횟수가 나왔습니다.
:::

:::example[가장 많이 비교하는 순열 만들기: n = 4]
길이 $2$에서는 $(1, 2)$가 비교 한 번으로 $W(2) = 1$을 이룹니다. 증명의 방법대로 $p = q = 2$에서 앞쪽은 $1$을 그대로 두고 $2$를 $4$로 바꾸어 $(1, 4)$, 뒤쪽은 $1$을 더해 $(2, 3)$입니다. 배열 $(1, 4, 2, 3)$에서 두 줄 $1, 4$와 $2, 3$을 합치려면 $1$과 $2$, $4$와 $2$, $4$와 $3$을 견주어 세 번 비교합니다. 합쳐 $1 + 1 + 3 = 5 = W(4)$입니다.

정렬된 배열 $(1, 2, 3, 4)$에서는 $1, 2$와 $3, 4$를 합칠 때 $1$과 $3$, $2$와 $3$만 견주면 앞쪽이 비므로 모두 $4$번입니다.
:::

:::counterexample[같은 값일 때 뒤쪽을 먼저 꺼내면: 배열 (2, 2)]
"$x(b) \le x(a)$인가?"라고 묻고 그러면 $b$를 꺼내기로 하면 배열 $(2, 2)$의 결과는 자리의 열 $\langle 2, 1 \rangle$입니다. 값은 정렬되었지만 안정하지 않습니다.
:::

:::counterexample[정렬되지 않은 줄을 병합하면: (3, 1)과 (2)]
맨 앞끼리 견주면 $3$과 $2$에서 $2$가 나오고 $3, 1$이 그대로 붙어 $2, 3, 1$이 됩니다. 맨 앞이 그 줄에서 가장 작다는 것이 병합의 추론에 꼭 필요합니다.
:::

## 역사와 맥락

Erickson 의 책(p.26)에 따르면 병합 정렬은 폰 노이만(John von Neumann)이 1945년에 만들었고, 1947년에 골드스타인(Herman Goldstine)과 함께 쓴 글에서 자세히 설명했습니다. 프로그램을 기억 장치에 담는 초기의 컴퓨터 EDVAC을 위해, 수치 계산이 아닌 일을 하는 프로그램으로는 가장 일찍 쓰인 것 가운데 하나였습니다.

## 확인 질문

:::check[$W(11)$은 얼마인가?]
$c = L(10) + 1 = 4$이므로 $W(11) = 11 \cdot 4 - 16 + 1 = 29$입니다. 점화식으로도 $W(6) + W(5) + 10 = 11 + 8 + 10 = 29$입니다.
:::

:::check[길이가 $p$인 줄의 값이 모두 길이가 $q$인 줄의 값보다 작으면 병합은 비교를 몇 번 하는가?]
앞의 줄이 $s$라 합시다. 비교할 때마다 $s$의 값이 나오고, $p$번 뒤에 $s$가 비면 $t$를 그대로 붙입니다. 그러므로 $p$번입니다. 길이가 $1$인 줄과 길이가 $100$인 줄을 이렇게 합치면 비교는 한 번입니다.
:::
