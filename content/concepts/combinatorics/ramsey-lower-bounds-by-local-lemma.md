---
title: 국소 보조정리로 얻는 램지 수와 판데르바르던 수의 하한
title_en: Lower Bounds for Ramsey and van der Waerden Numbers by the Local Lemma
aliases: [국소 보조정리와 램지 수, 대각 램지 수의 국소 보조정리 하한, 판데르바르던 수의 하한, Spencer's lower bound, local lemma lower bound for Ramsey numbers, lower bound for van der Waerden numbers]
kind: theorem
field: combinatorics
msc: ["05D10", "05D40", "11B25"]
level: undergrad
summary: 로바스 국소 보조정리로 얻은 부분집합들의 두 색칠을 꼭짓점의 쌍과 자연수에 써서, e·C(s, 2)·C(n − 2, s − 2) ≤ 2^(C(s, 2) − 1) 이면 R(s, s) > n 이고 e·k²·(n − 1) ≤ (k − 1)·2^(k − 1) 이면 W(2, k) > n 임을 보인다. 특히 k 가 2 이상이면 W(2, k) > 2^k/(12k) 이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, image-of-finite-set, number-of-elements-is-unique, well-ordering-principle, order-properties-of-reals, power-of-a-real-number, binomial-coefficient, number-of-subsets-of-given-size, double-counting, graph-homogeneous-set, ramsey-number, erdos-ramsey-lower-bound, first-moment-principle, combinatorial-line, van-der-waerden-theorem, small-van-der-waerden-numbers, real-power, two-coloring-of-set-systems]
proof: full
sources:
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "2.1 Complete graphs, p. 4–5"
    checked: original
    note: "p. 4–5 는 한 색인 부분의 개수의 기댓값으로 얻는 하한을 적고, p. 5 는 스펜서가 국소 보조정리로 그 하한을 상수 인수 2 만큼 개선했다고 적는다. 기댓값의 하한은 p. 4–5 에서 증명하고, 스펜서의 하한은 색인 부분의 크기가 커질 때의 점근 꼴만 적고 문헌을 가리킨다. p. 5 는 R(3, t) 의 (t/log t)² 의 상수배 꼴 하한도 국소 보조정리로 다시 증명되었다고 적는다. (1)은 점근 꼴로 바꾸기 전의 부등식이다. 이 항목은 두 하한의 비가 어디로 가는지를 증명하지 않는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Applying the Local Lemma, source/s_kitchensink_applying-local-lemma.ptx:3–39"
    checked: original
    note: "출처는 국소 보조정리의 비대칭 꼴로 R(3, n) 의 하한을 어림셈으로 얻는다. 꼭짓점의 집합 둘의 사건이 얽히는 것을 원소 둘 이상을 함께 갖는 것으로 보고 이웃을 세는 방법이 (1)의 셈과 같다. (1)은 두 수가 같은 R(s, s) 를 다루므로 대칭 꼴로 충분하다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, 등차수열과 판데르바르던 수 $\operatorname{W}(r, k)$($r$은 색의 개수, $k$는 길이)는 [[van-der-waerden-theorem|판데르바르던 정리]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고, 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 다음이 성립한다.

1. (대각 램지 수) $s$, $n$이 $2$ 이상인 정수이고
   $$
   \begin{aligned}
   &e\,C(s, 2)\,C(n - 2, s - 2) \\
   &\quad \le 2^{C(s, 2) - 1}
   \end{aligned}
   $$
   이면 $\operatorname{R}(s, s) > n$이다.
2. (두 색의 판데르바르던 수) $k$가 $2$ 이상인 정수이고 $n$이 자연수이며
   $$
   e\,k^2\,(n - 1) \le (k - 1)\,2^{k - 1}
   $$
   이면 $\operatorname{W}(2, k) > n$이다.
3. (지수로 자라는 하한) $k$가 $2$ 이상인 정수이면
   $$
   \begin{aligned}
   \operatorname{W}(2, k) &> 1 + \frac{(k - 1)\,2^{k - 1}}{e\,k^2} \\
   &> \frac{2^k}{12k}
   \end{aligned}
   $$
   이다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on two-color Ramsey numbers; arithmetic progressions and the van der Waerden number $\operatorname{W}(r, k)$ ($r$ is the number of colors and $k$ the length) are as in the entry on van der Waerden's theorem. The binomial coefficient $C(n, k)$ is as in its entry, and the number $e$ is as in the entry on real powers of positive numbers. The following hold.

1. (Diagonal Ramsey numbers) If $s$, $n$ are integers with $s, n \ge 2$ and
   $$
   \begin{aligned}
   &e\,C(s, 2)\,C(n - 2, s - 2) \\
   &\quad \le 2^{C(s, 2) - 1},
   \end{aligned}
   $$
   then $\operatorname{R}(s, s) > n$.
2. (Two-color van der Waerden numbers) If $k$ is an integer with $k \ge 2$, $n$ is a natural number and
   $$
   e\,k^2\,(n - 1) \le (k - 1)\,2^{k - 1},
   $$
   then $\operatorname{W}(2, k) > n$.
3. (An exponentially growing lower bound) If $k$ is an integer with $k \ge 2$, then
   $$
   \begin{aligned}
   \operatorname{W}(2, k) &> 1 + \frac{(k - 1)\,2^{k - 1}}{e\,k^2} \\
   &> \frac{2^k}{12k}.
   \end{aligned}
   $$
:::

## 직관

두 하한은 모두 "이런 부분집합은 한 색이 되지 않게 칠한다"는 문제입니다. 램지 수에서는 꼭짓점의 쌍을 칠하고, 피할 것은 꼭짓점 $s$개에서 나오는 쌍 $C(s, 2)$개가 한 색이 되는 일입니다. 판데르바르던 수에서는 $1$부터 $n$까지의 수를 칠하고, 피할 것은 길이 $k$인 등차수열이 한 색이 되는 일입니다. [[two-coloring-of-set-systems|부분집합들의 두 색칠]]에 의해, 칠하는 대상 하나가 피할 부분집합 몇 개에 드는지만 세면 됩니다.

등차수열에서는 이 방법의 이득이 큽니다. $1$부터 $n$까지에서 길이 $k$인 등차수열은 모두 $n^2/(2k)$개쯤 있지만, 수 하나를 지나는 것은 많아야 $kn/(k - 1)$개쯤입니다. 확률을 모두 더하는 방법은 $n^2$이 $k \cdot 2^k$ 정도일 때 멈추고, 국소 보조정리는 $n$이 $2^k$을 $k$로 나눈 것 정도일 때까지 갑니다.

램지 수에서는 이득이 작습니다. 꼭짓점 $s$개의 집합 둘이 쌍을 함께 갖는 일이 흔하기 때문입니다.

## 증명

:::idea
[[two-coloring-of-set-systems|부분집합들의 두 색칠]]의 (2)를 쓴다. (1)에서는 쌍 하나를 품는 원소 $s$개의 집합이 $C(n - 2, s - 2)$개이고, (2)에서는 수 하나가 몇째 항인지와 공차를 정하면 등차수열이 정해진다.
:::

:::hint
쌍 $\{x, y\}$를 품고 원소가 $s$개인 집합은 나머지 원소 $s - 2$개를 고르면 정해집니다.
:::

:::hint
$1$과 $n$ 사이에 드는 길이 $k$인 등차수열의 공차는 얼마 이하인가? $(n - 1)/(k - 1)$은 정수가 아닐 수도 있습니다.
:::

:::proof
**(1)의 증명.** $n < s$이면 두 색의 램지 수의 (3)에 의해 $\operatorname{R}(s, s) \ge \operatorname{R}(2, s) = s > n$이다. $n \ge s$라 하자.

$V = \mathscr{P}_2(\{1, \dots, n\})$으로 두고, $S \in \mathscr{P}_s(\{1, \dots, n\})$에 대한 $\mathscr{P}_2(S)$ 전체의 집합을 $\mathcal{E}$라 하자. $K = C(s, 2)$, $r = C(n - 2, s - 2)$로 두면 $s \ge 2$이고 $0 \le s - 2 \le n - 2$이므로 이항계수의 (2)에 의해 $K$와 $r$은 자연수이다. [[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)에 의해 $\mathcal{E}$의 원소는 모두 원소를 $K$개 갖는다.

$\{x, y\} \in V$라 하자. $\{x, y\} \in \mathscr{P}_2(S)$인 것은 정확히 $x, y \in S$일 때이다. $x, y \in S$인 $S \in \mathscr{P}_s(\{1, \dots, n\})$를 $S - \{x, y\}$로 보내는 함수는 $\mathscr{P}_{s-2}(\{1, \dots, n\} - \{x, y\})$로의 전단사이므로, 부분집합의 개수의 (1)에 의해 그런 $S$는 $r$개이다. 따라서 $\{x, y\}$를 품는 $\mathcal{E}$의 원소는 많아야 $r$개이다. $K \ge 1$이므로 $K(r - 1) + 1 \le Kr$이고, 가정에 의해
$$
\begin{aligned}
e\,\bigl(K(r - 1) + 1\bigr) &\le e\,K\,r \\
&\le 2^{K - 1}
\end{aligned}
$$
이다. [[two-coloring-of-set-systems|부분집합들의 두 색칠]]의 (2)에 의해, $\mathcal{E}$의 모든 원소에 두 색이 다 나오는 $c : V \to \{0, 1\}$이 있다. 곧 원소가 $s$개인 어느 $S$도 $c$에 대하여 [[graph-homogeneous-set|한 색으로 동질]]이 아니다. $n \ge \operatorname{R}(s, s)$이면 두 색의 램지 수의 (5)에 의해 그런 $S$가 있어야 하므로 $n < \operatorname{R}(s, s)$이다.

**(2)의 증명.** $n < k$이면 판데르바르던 정리의 (4)에 의해 $\operatorname{W}(2, k) \ge k > n$이다. $n \ge k$라 하자.

$V = \{1, \dots, n\}$으로 두고, 항이 모두 $V$에 있는 길이 $k$인 등차수열의 항의 집합 전체의 집합을 $\mathcal{E}$라 하자. 공차가 $1$ 이상이므로 $\mathcal{E}$의 원소는 모두 원소를 $k$개 갖는다. $q$를 $q(k - 1) \le n - 1$인 가장 큰 정수라 하자. $n - 1 \ge k - 1 \ge 1$이므로 그런 $q$가 있고([[well-ordering-principle|정렬 원리]]의 4) $q \ge 1$이다.

$x \in V$라 하자. 첫 항이 $a$이고 공차가 $\delta$인 길이 $k$의 등차수열의 항이 모두 $V$에 있으면 첫 항과 끝 항의 차 $(k - 1)\delta$는 $n - 1$ 이하이므로 $1 \le \delta \le q$이다. $x$가 그 $j$번째 항이면 $a = x - (j - 1)\delta$이다. 따라서 $x$를 품는 $\mathcal{E}$의 원소는 모두 $1 \le j \le k$, $1 \le \delta \le q$인 순서쌍 $(j, \delta)$ 하나로부터 정해지고, 그런 순서쌍은 $kq$개이므로([[double-counting|두 가지로 세기]]의 (4)) $x$를 품는 $\mathcal{E}$의 원소는 많아야 $kq$개이다([[image-of-finite-set|유한집합의 상]]). $r = kq$로 두면 $k(r - 1) + 1 \le kr = k^2 q$이고 $q \le (n - 1)/(k - 1)$이므로, 가정에 의해
$$
\begin{aligned}
e\,\bigl(k(r - 1) + 1\bigr) &\le \frac{e\,k^2 (n - 1)}{k - 1} \\
&\le 2^{k - 1}
\end{aligned}
$$
이다. 부분집합들의 두 색칠의 (2)에 의해, $\mathcal{E}$의 모든 원소에 두 색이 다 나오는 $c : V \to \{0, 1\}$이 있다. $c$는 $\{1, \dots, n\}$의 [[combinatorial-line|2-색칠]]이고, 한 색인 길이 $k$의 등차수열이 없다. 판데르바르던 정리의 (2)에 의해 $\operatorname{W}(2, k) > n$이다.

**(3)의 증명.** $y = (k - 1)\,2^{k - 1}/(e\,k^2)$로 두면 $y > 0$이다. $n - 1 \le y$인 자연수 $n$ 전체의 집합은 $1$을 원소로 갖고 위로 유계이므로 정렬 원리의 4에 의해 최대 원소 $n$이 있고, $y < n$이다. $n - 1 \le y$는 (2)의 가정과 같으므로 $\operatorname{W}(2, k) > n$, 곧 $\operatorname{W}(2, k) \ge n + 1 > 1 + y$이다. 또 $k \ge 2$에서 $k - 1 \ge k/2$이고, 양수의 실수 거듭제곱의 (8)에 의해 $e < 3$이므로
$$
\begin{aligned}
y &> \frac{(k/2)\,2^{k - 1}}{3k^2} \\
&= \frac{2^k}{12k}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[대각 램지 수에서 두 방법의 견줌]
(1)의 가정이 성립하는 가장 큰 $n$과, [[erdos-ramsey-lower-bound|에르되시의 하한]]의 (2)의 가정이 성립하는 가장 큰 $n$을 계산하면 다음과 같습니다.

| $s$ | (1) | 에르되시의 하한 |
|---|---|---|
| 5 | 7 | 11 |
| 10 | 98 | 100 |
| 11 | 158 | 152 |
| 15 | 947 | 792 |
| 20 | 7741 | 5817 |

$3 \le s \le 10$에서는 (1)이 주는 $n$이 더 작고, 계산해 본 $11 \le s \le 30$에서는 모두 더 큽니다. 이 표는 계산한 $s$에 대한 것일 뿐이고, 모든 $s \ge 11$에 대한 증명은 아닙니다.
:::

:::example[판데르바르던 수에서 두 방법의 견줌]
$\{1, \dots, n\}$의 길이 $k$인 등차수열이 $2^{k-1}$개보다 적으면 [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (5)에 의해서도 $\operatorname{W}(2, k) > n$입니다. 두 방법의 조건이 성립하는 가장 큰 $n$은 다음과 같습니다.

| $k$ | (2) | 확률의 합 |
|---|---|---|
| 10 | 17 | 100 |
| 17 | 1335 | 1456 |
| 18 | 2530 | 2119 |
| 20 | 9162 | 4473 |
| 30 | 6364011 | 176475 |

계산해 본 $2 \le k \le 17$에서는 확률을 더하는 쪽이 낫고 $18 \le k \le 30$에서는 (2)가 낫습니다. $k = 30$에서는 국소 보조정리가 주는 값이 서른 배를 넘습니다.
:::

:::counterexample[가정이 성립하지 않아도 결론이 참인 n]
$k = 3$이면 (2)의 가정은 $9e(n - 1) \le 8$이고, 이것을 만족하는 자연수는 $n = 1$뿐입니다. 그런데 [[small-van-der-waerden-numbers|작은 판데르바르던 수]]에 의해 $\operatorname{W}(2, 3) = 9$이므로 $n = 2, \dots, 8$에서도 $\operatorname{W}(2, 3) > n$입니다. (2)의 조건은 충분조건일 뿐이고, 작은 $k$에서는 참값과 멀리 떨어져 있습니다.
:::

## 확인 질문

:::check[s = 2 일 때 (1)은 무엇을 말하는가?]
아무것도 말하지 않습니다. $C(2, 2) = 1$이고 $C(n - 2, 0) = 1$이므로 가정은 $e \le 1$이 되어 어느 $n$에서도 성립하지 않습니다. $\operatorname{R}(2, 2) = 2$이므로 $n \ge 2$에서 결론도 거짓입니다.
:::

:::check[n = 12 이고 k = 4 일 때 수 하나를 지나는 등차수열을 몇 개 이하로 세는가?]
$(n - 1)/(k - 1) = 11/3$은 정수가 아니므로 $q = 3$이고, 많아야 $kq = 12$개로 셉니다. 공차가 $4$이면 첫 항과 끝 항의 차가 $12$라서 $1$과 $12$ 사이에 들 수 없습니다. 실제 개수는 수에 따라 더 작을 수 있습니다. 예컨대 $1$을 지나는 것은 $1$이 첫 항인 것뿐이라 공차 $1$, $2$, $3$의 세 개입니다.
:::
