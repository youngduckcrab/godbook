---
title: 퀵 정렬의 평균 비교 횟수
title_en: The Average Number of Comparisons in Quicksort
aliases: [퀵 정렬의 평균, 평균 경우 분석, 조화수와 퀵 정렬, average-case analysis of quicksort, expected number of comparisons]
kind: theorem
field: computer-science
msc: ["68W40", "68P10", "05A15"]
level: undergrad
summary: 길이가 n 인 모든 순열에 대한 퀵 정렬의 비교 횟수의 평균을 구한다. 첫 값으로 순열을 나누어 점화식을 세우고, 1 부터 n 까지의 역수의 합으로 정확히 푼다. 가장 많을 때는 n 의 제곱과 같은 크기이지만 평균은 n 과 n 의 정수 로그의 곱과 같은 크기이다.
requires: [sorting-problem, quicksort, merge-sort, integer-logarithm, asymptotic-notation, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, factorial-from-zero, sum-over-a-finite-set, finite-sum-of-reals, mathematical-induction, injective-surjective-bijective]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Quicksort, Lemma (latex/sorting.tex:238–242)와 두 Theorem (latex/sorting.tex:247–277); Discussion and Exercises, latex/sorting.tex:739–743"
    checked: original
    note: "출처는 축을 무작위로 고를 때의 비교 횟수의 기댓값이 2n ln n + O(n) 이하라는 것을, 값마다 축과 비교되는 횟수의 기댓값을 조화수로 어림하여 증명한다. 이 항목은 확률을 쓰지 않고 첫 원소를 축으로 할 때의 모든 순열에 대한 평균을 점화식으로 구한다. 출처의 연습문제는 기댓값이 2nH_n − n + H_n 임을 보이라고 하는데(H_n 은 조화수), 이 식은 n = 1 에서 2 이고 축과 나머지의 비교만 세는 이 항목의 값은 0 이므로 같은 수를 세는 식이 아니다."
  - ref: erickson-algorithms
    loc: "1.5절 Quicksort, Analysis 의 끝과 각주 7, p.31"
    checked: original
    note: "출처는 모든 순열이 똑같이 나온다고 보는 평균은 현실의 자료에 맞지 않는 가정이라고 지적하고 평균을 구하지 않는다. 축을 무작위로 고르면 어느 입력에서든 높은 확률로 O(n log n) 이라는 것을 각주에 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
퀵 정렬과 비교의 횟수 $Q$는 [[quicksort|퀵 정렬]]의 것이고, $S_n$은 [[sorting-problem|배열과 정렬]]의 것이며, $L$은 [[integer-logarithm|정수 로그]]이다. 계승 $n!$은 $0! = 1$인 [[factorial-from-zero|0부터의 계승]]의 것이다.

$0$ 이상인 정수 $n$에 대하여, 순열 $\sigma \in S_n$을 정수의 배열로 보아 구한 비교의 횟수의 평균을
$$
A_n = \frac{1}{n!} \sum_{\sigma \in S_n} Q(\sigma)
$$
로 쓴다. $A_0 = A_1 = 0$이다. 이 항목 안에서 $h_n = \sum_{k=1}^{n} \dfrac{1}{k}$로 줄여 쓴다($h_0 = 0$).

다음이 성립한다.

1. (점화식) $n \ge 1$이면
   $$
   n A_n = n(n - 1) + 2 \sum_{k=1}^{n} A_{k-1}
   $$
   이다.
2. (정확한 값) 모든 $n \ge 0$에서
   $$
   A_n = 2(n + 1) h_n - 4n
   $$
   이다.
3. (크기) $n \ge 1$이면 $1 + \frac{1}{2} L(n) \le h_n \le 1 + L(n)$이다. 따라서
   $$
   \begin{aligned}
   A_n &\ge (n + 1) L(n) - 2n + 2, \\
   A_n &\le 2(n + 1) L(n) - 2n + 2
   \end{aligned}
   $$
   이고, $n$에서의 값이 $A_n$인 함수는 $\Theta(n L(n))$에 속한다([[asymptotic-notation|큰 O, Ω, Θ]]).
4. (값이 서로 다른 배열) $B$가 전순서집합의 원소 $n$개의 집합이면, $B$의 원소를 한 번씩 늘어놓는 배열은 $n!$개이고 이들에서 $Q$의 평균은 $A_n$이다.
:::

:::english
Quicksort and its number of comparisons $Q$ are as in the entry on quicksort, $S_n$ is the set of permutations of $\{1, \dots, n\}$, $L$ is the integer logarithm, and $0! = 1$.

For an integer $n \ge 0$ let $A_n = \frac{1}{n!} \sum_{\sigma \in S_n} Q(\sigma)$ be the average of the number of comparisons over all permutations $\sigma \in S_n$, regarded as arrays of integers. We have $A_0 = A_1 = 0$. In this entry $h_n = \sum_{k=1}^{n} 1/k$, with $h_0 = 0$.

1. If $n \ge 1$, then $n A_n = n(n - 1) + 2 \sum_{k=1}^{n} A_{k-1}$.
2. $A_n = 2(n + 1) h_n - 4n$ for all $n \ge 0$.
3. If $n \ge 1$, then $1 + \frac{1}{2} L(n) \le h_n \le 1 + L(n)$. Hence $(n + 1) L(n) - 2n + 2 \le A_n \le 2(n + 1) L(n) - 2n + 2$, and the function with value $A_n$ at $n$ belongs to $\Theta(n L(n))$.
4. If $B$ is a set of $n$ elements of a totally ordered set, there are $n!$ arrays listing each element of $B$ once, and the average of $Q$ over them is $A_n$.
:::

## 직관

길이가 $3$인 순열 여섯 개를 모두 해 봅시다. 첫 값이 $2$인 두 개는 비교가 두 번이고, 첫 값이 $1$이나 $3$인 네 개는 세 번입니다. 평균은 $(2 + 2 + 3 + 3 + 3 + 3)/6 = 8/3$입니다. 가장 많을 때가 $3$, 가장 적을 때가 $2$이니 아직은 차이가 작습니다. 길이가 커지면 사정이 달라집니다. $n = 1000$이면 가장 많을 때가 $499500$번인데 평균은 $11000$번이 되지 않습니다.

점화식은 첫 값 $k$로 순열을 나누어 얻습니다. 첫 값이 $k$이면 작은 쪽에 $k - 1$개, 큰 쪽에 $n - k$개가 갑니다. 중요한 것은 작은 쪽에 놓이는 차례가 어느 것이든 똑같은 횟수로 나온다는 점입니다. $n = 4$, $k = 3$이면 작은 쪽은 $1, 2$이거나 $2, 1$이고, 첫 값이 $3$인 순열 여섯 개 가운데 셋씩입니다. 그래서 작은 쪽을 정렬하는 평균이 그대로 $A_{k-1}$입니다.

점화식에는 앞의 값이 모두 들어 있어 번거로워 보이지만, 답을 먼저 알고 귀납법으로 확인하는 것은 짧습니다. 답에 나오는 $1 + \frac{1}{2} + \cdots + \frac{1}{n}$은 조화수이고, 그 크기가 로그와 같다는 것은 항을 $2$의 거듭제곱 사이로 묶으면 보입니다. 로그와의 차이까지 정밀하게 어림하는 것은 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]에 있습니다.

이 평균은 "모든 순열을 한 번씩 넣어 본 평균"입니다. 실제로 들어오는 자료가 고르게 섞여 있다는 뜻은 아닙니다. 거의 정렬된 자료가 자주 들어온다면 첫 값을 축으로 쓰는 퀵 정렬은 평균보다 훨씬 느립니다.

## 증명

:::idea
첫 값이 $k$인 순열은 작은 값들이 놓인 자리, 작은 값들의 차례, 큰 값들의 차례 세 가지로 정해진다. 셋은 서로 상관없이 고를 수 있다.
:::

:::hint
첫 값이 $k$인 순열은 $(n - 1)!$개이다. 그 가운데 작은 값들의 차례가 정해진 $\tau \in S_{k-1}$인 것은 몇 개인가?
:::

:::hint
(2)는 $nA_n - (n - 1)A_{n-1}$을 (1)에서 계산하면 바로 앞의 값만 남는다.
:::

:::proof
**(1).** $n \ge 1$, $1 \le k \le n$이라 하고 $\sigma(1) = k$인 $\sigma \in S_n$ 전체의 집합을 $T_k$라 하자. $\sigma \in T_k$에 대하여 $P = \{i : \sigma(i) < k\}$는 $\{2, \dots, n\}$의 부분집합이고, $\sigma$가 전단사이므로 원소가 $k - 1$개이다. $P$의 원소를 커지는 차례로 $i_1, \dots, i_{k-1}$, $\{2, \dots, n\} - P$의 원소를 커지는 차례로 $j_1, \dots, j_{n-k}$라 하고
$$
\begin{aligned}
\tau(a) &= \sigma(i_a) & &(1 \le a \le k - 1), \\
\rho(b) &= \sigma(j_b) - k & &(1 \le b \le n - k)
\end{aligned}
$$
로 둔다. $\sigma$는 $P$를 $\{1, \dots, k - 1\}$로, 나머지를 $\{k + 1, \dots, n\}$으로 하나씩 옮기므로 $\tau \in S_{k-1}$, $\rho \in S_{n-k}$이다. 거꾸로 $\{2, \dots, n\}$의 원소가 $k - 1$개인 부분집합 $P$와 $\tau \in S_{k-1}$, $\rho \in S_{n-k}$를 아무렇게나 주면 위의 두 식과 $\sigma(1) = k$가 $\sigma \in T_k$를 하나로 정한다. 그러므로 $\sigma$에 $(P, \tau, \rho)$를 대응시키는 것은 전단사이다.

$P$의 개수는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 이항계수 $C(n - 1, k - 1)$이다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (3)과 [[number-of-injections|단사의 개수와 순열의 수]]의 (5)의 (i)에 의해
$$
\begin{aligned}
&C(n - 1, k - 1) \\
&\quad \cdot (k - 1)! \, (n - k)! = (n - 1)!
\end{aligned}
$$
이고, 같은 항목의 (8)과 (5)에 의해 $|S_m| = m!$이다.

배열 $\sigma \in T_k$에서 축은 자리 $1$이고 그 값은 $k$이므로 $u^- = \langle i_1, \dots, i_{k-1} \rangle$, $u^+ = \langle j_1, \dots, j_{n-k} \rangle$이다. [[quicksort|퀵 정렬]]의 (4)를 $f(a) = i_a$, $y = \tau$와 $f(b) = j_b$, $y = \rho$에 쓰면
$$
Q(\sigma) = n - 1 + Q(\tau) + Q(\rho)
$$
이다. $n = 1$일 때도 세 항이 모두 $0$이어서 맞다. 이것을 모든 $(P, \tau, \rho)$에서 더한다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (3), (4), (7)에 의해
$$
\begin{aligned}
&\sum_{\sigma \in T_k} Q(\sigma) \\
&\quad = (n - 1)! \\
&\qquad \cdot (n - 1 + A_{k-1} + A_{n-k})
\end{aligned}
$$
이다. 예컨대 $Q(\tau)$의 합은 $C(n - 1, k - 1)\,(n - k)! \sum_{\tau} Q(\tau)$이고 $\sum_\tau Q(\tau) = (k - 1)! \, A_{k-1}$이기 때문이다.

$S_n$은 서로소인 $T_1, \dots, T_n$의 합집합이므로(같은 합 항목의 (6)) $k$에서 더하고 $(n - 1)!$로 나누면
$$
\begin{aligned}
n A_n &= n(n - 1) + \sum_{k=1}^{n} A_{k-1} \\
&\quad + \sum_{k=1}^{n} A_{n-k}
\end{aligned}
$$
이다. 뒤의 두 합은 모두 $A_0 + A_1 + \cdots + A_{n-1}$이므로 (1)이 나온다.

**(2).** $n$에 대한 귀납법이다. $n = 0$이면 $0 = 2h_0$이다. $n \ge 1$이고 $n - 1$에서 참이라 하자. 먼저
$$
n A_n = (n + 1) A_{n-1} + 2(n - 1)
$$
을 보인다. $n = 1$이면 $A_1 = A_0 = 0$이므로 맞다. $n \ge 2$이면 $n$과 $n - 1$의 (1)을 빼어
$$
\begin{aligned}
&nA_n - (n - 1)A_{n-1} \\
&\quad = n(n - 1) - (n - 1)(n - 2) \\
&\qquad + 2A_{n-1} \\
&\quad = 2(n - 1) + 2A_{n-1}
\end{aligned}
$$
을 얻고, 옮기면 된다. 귀납 가정 $A_{n-1} = 2n h_{n-1} - 4(n - 1)$과 $h_{n-1} = h_n - 1/n$을 넣으면
$$
\begin{aligned}
nA_n &= 2n(n + 1)h_n - 2(n + 1) \\
&\quad - 4(n^2 - 1) + 2(n - 1) \\
&= 2n(n + 1)h_n - 4n^2
\end{aligned}
$$
이다. $n$으로 나누면 (2)이다.

**(3).** $r = L(n)$으로 두면 $2^r \le n < 2^{r+1}$이다. $1$부터 $n$까지의 $k$를 $2^j \le k < 2^{j+1}$인 것끼리 묶으면($0 \le j \le r$) 묶음마다 $k$는 $2^j$개 이하이고 $1/k \le 2^{-j}$이므로 묶음의 합은 $1$ 이하이다. 따라서 $h_n \le r + 1$이다. 또 $1$부터 $2^r$까지의 $k$를 $k = 1$과 $2^{j-1} < k \le 2^j$인 것($1 \le j \le r$)으로 묶으면, 뒤의 묶음마다 $k$는 $2^{j-1}$개이고 $1/k \ge 2^{-j}$이므로 묶음의 합은 $1/2$ 이상이다. 따라서 $h_n \ge 1 + r/2$이다.

(2)에 넣으면 $A_n \le 2(n + 1)(1 + L(n)) - 4n = 2(n + 1)L(n) - 2n + 2$이고, $A_n \ge (n + 1)(2 + L(n)) - 4n = (n + 1)L(n) - 2n + 2$이다. $n \ge 16$이면 $L(n) \ge 4$이므로 $A_n \ge nL(n) - 2n \ge \frac{1}{2} nL(n)$이고, $A_n \le 2(n + 1)L(n) \le 4nL(n)$이다. [[asymptotic-notation|큰 O, Ω, Θ]]의 (7)에 의해 $\Theta(nL(n))$에 속한다.

**(4).** $B$의 원소를 작은 것부터 $b_1, \dots, b_n$이라 하자([[sorting-problem|배열과 정렬]]의 (2)의 (ii)의 순위로 정해진다). $\sigma \in S_n$에 $i$에서의 값이 $b_{\sigma(i)}$인 배열을 대응시키는 함수는 $S_n$에서 $B$의 원소를 한 번씩 늘어놓는 배열 전체의 집합으로의 전단사이다. 이 배열에서 두 값의 대소는 $\sigma$에서와 같으므로, [[quicksort|퀵 정렬]]의 (4)를 항등함수에 쓰면 비교의 횟수가 $Q(\sigma)$와 같다.
:::

## 예시와 반례

:::example[작은 n에서의 값]
(1)로 하나씩 구합니다. $3A_3 = 6 + 2(0 + 0 + 1) = 8$이므로 $A_3 = 8/3$이고, $4A_4 = 12 + 2(0 + 0 + 1 + \frac{8}{3}) = \frac{58}{3}$이므로 $A_4 = 29/6$입니다.

| $n$ | 가장 적음 | 평균 $A_n$ | 가장 많음 |
|---|---|---|---|
| $2$ | $1$ | $1$ | $1$ |
| $3$ | $2$ | $8/3$ | $3$ |
| $4$ | $4$ | $29/6$ | $6$ |
| $5$ | $6$ | $37/5$ | $10$ |
| $6$ | $8$ | $103/10$ | $15$ |
| $7$ | $10$ | $472/35$ | $21$ |

(2)로 확인하면 $A_4 = 10\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4}\right) - 16 = \frac{125}{6} - 16 = \frac{29}{6}$입니다.
:::

:::example[첫 값이 3인 길이 4인 순열 여섯 개]
작은 쪽은 $1, 2$의 순열이고 큰 쪽은 $4$ 하나입니다.

| 순열 | 작은 쪽 | $Q$ |
|---|---|---|
| $(3, 1, 2, 4)$ | $1, 2$ | $4$ |
| $(3, 1, 4, 2)$ | $1, 2$ | $4$ |
| $(3, 4, 1, 2)$ | $1, 2$ | $4$ |
| $(3, 2, 1, 4)$ | $2, 1$ | $4$ |
| $(3, 2, 4, 1)$ | $2, 1$ | $4$ |
| $(3, 4, 2, 1)$ | $2, 1$ | $4$ |

작은 쪽의 두 차례가 세 번씩 나옵니다. 세 번은 $1, 2$가 놓일 두 자리를 세 자리에서 고르는 방법의 수 $C(3, 2)$입니다. 평균은 $3 + A_2 + A_1 = 4$로 표와 맞습니다.
:::

:::counterexample[평균이 작다고 모든 입력에서 빠르지는 않다: 정렬된 배열]
$n = 7$에서 평균은 $14$보다 작지만 정렬된 배열 $(1, 2, \dots, 7)$에서는 $21$번입니다. $n$이 커지면 정렬된 배열에서의 횟수 $n(n - 1)/2$를 평균으로 나눈 값은 얼마든지 커집니다. 분자는 $\Theta(n^2)$에, 분모는 $\Theta(nL(n))$에 속하고 $n/L(n)$은 얼마든지 커지기 때문입니다.
:::

## 확인 질문

:::check[$A_5$를 (1)로 구하시오.]
$5A_5 = 20 + 2\left(0 + 0 + 1 + \frac{8}{3} + \frac{29}{6}\right) = 20 + 2 \cdot \frac{17}{2} = 37$이므로 $A_5 = 37/5$입니다.
:::

:::check[병합 정렬의 가장 많을 때의 횟수 $W(5) = 8$은 $A_5$보다 크다. 그러면 길이 5에서 퀵 정렬이 늘 더 적게 비교하는가?]
아닙니다. $A_5 = 7.4$는 평균이고, 길이 $5$에서 퀵 정렬은 $10$번까지 비교합니다. 정렬된 배열 $(1, 2, 3, 4, 5)$에서 퀵 정렬은 $10$번이고 [[merge-sort|병합 정렬]]은 $W(5) = 8$번 이하입니다.
:::
