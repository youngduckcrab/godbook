---
title: 작은 슈어 수
title_en: Small Schur Numbers
aliases: [슈어 수의 값, small Schur numbers, Sch(2) = 4]
kind: theorem
field: combinatorics
msc: ["05D10", "11B75"]
level: undergrad
summary: 색이 하나와 둘일 때 슈어 수가 1 과 4 임을 손으로 증명하고, 색을 하나 늘리면 슈어 수가 세 배보다 커짐을 보여 색이 셋일 때 13 이상 15 이하임을 얻는다. 아래쪽 한계는 구간을 세 토막으로 나누는 색칠이, 위쪽 한계는 세 색의 램지 수 17 이 준다.
requires: [function, mathematical-induction, prime-number, well-ordering-principle, prime-power-divisors, finite-set, factorial, multicolor-ramsey-theorem, small-ramsey-numbers, three-color-triangle-ramsey-number, schur-theorem]
proof: full
sources:
  - ref: gasarch-schur-and-primes
    loc: "2. Preliminaries, Lemma 2.1, p. 3"
    checked: original
    note: "슈어 정리의 진술만 이 출처의 것이다. 이 항목은 여러 색의 램지 수에서 얻은 위쪽 한계와, 직접 적은 색칠로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"색이 같은 합"과 슈어 수 $\operatorname{Sch}(r)$은 [[schur-theorem|합에 관한 슈어 정리]]의 것이다. $0$ 이상인 정수를 지수로 하는 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 다음이 성립한다.

1. (한 색과 두 색) $\operatorname{Sch}(1) = 1$이고 $\operatorname{Sch}(2) = 4$이다.
2. (색을 하나 늘리기) $r$과 $s$가 자연수이고 $c : \{1, \dots, s\} \to \{1, \dots, r\}$이 색이 같은 합이 없는 함수라 하자. 함수 $c^+ : \{1, \dots, 3s + 1\} \to \{1, \dots, r + 1\}$을 $1 \le i \le s$이면 $c^+(i) = c(i)$이고 $c^+(2s + 1 + i) = c(i)$로, $s < i \le 2s + 1$이면 $c^+(i) = r + 1$로 정하면 $c^+$에도 색이 같은 합이 없다. 따라서 $\operatorname{Sch}(r + 1) \ge 3\operatorname{Sch}(r) + 1$이다.
3. (아래쪽 한계) 모든 자연수 $r$에 대하여 $2\operatorname{Sch}(r) + 1 \ge 3^r$이다.
4. (세 색) $13 \le \operatorname{Sch}(3) \le 15$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
"Monochromatic sum" and the Schur number $\operatorname{Sch}(r)$ are as in the entry on Schur's theorem on sums. Powers whose exponent is an integer at least $0$ are as in the entry on powers of a prime and their divisors. The following hold.

1. (One color and two colors) $\operatorname{Sch}(1) = 1$ and $\operatorname{Sch}(2) = 4$.
2. (Adding one color) Let $r$ and $s$ be natural numbers and let $c : \{1, \dots, s\} \to \{1, \dots, r\}$ be a function with no monochromatic sum. If the function $c^+ : \{1, \dots, 3s + 1\} \to \{1, \dots, r + 1\}$ is defined by $c^+(i) = c(i)$ and $c^+(2s + 1 + i) = c(i)$ for $1 \le i \le s$, and $c^+(i) = r + 1$ for $s < i \le 2s + 1$, then $c^+$ has no monochromatic sum either. Hence $\operatorname{Sch}(r + 1) \ge 3\operatorname{Sch}(r) + 1$.
3. (Lower bound) For every natural number $r$, $2\operatorname{Sch}(r) + 1 \ge 3^r$.
4. (Three colors) $13 \le \operatorname{Sch}(3) \le 15$.

For computation and order in the integers, the proof uses (Z1) of the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

슈어 수를 정하려면 두 가지를 해야 합니다. 색이 같은 합이 없는 색칠을 하나 내놓으면 아래쪽 한계가 나오고, 그보다 긴 구간에서는 어떻게 칠해도 실패한다는 것을 보이면 위쪽 한계가 나옵니다.

두 색이면 위쪽 한계는 막다른 길을 따라가는 것으로 충분합니다. $1$의 색을 정하면 $1 + 1 = 2$ 때문에 $2$의 색이 정해지고, $2 + 2 = 4$ 때문에 $4$의 색이, $1 + 3 = 4$ 때문에 $3$의 색이 차례로 정해집니다. 그러면 $5$에는 쓸 색이 없습니다.

색을 하나 늘릴 때에는 이미 되는 구간을 두 번 씁니다. 길이 $s$인 구간의 색칠을 앞에 두고, 가운데에 새 색으로 칠한 토막을 놓고, 그 뒤에 같은 색칠을 한 번 더 놓습니다. 가운데 토막의 수는 모두 $s$보다 크므로 둘을 더하면 토막을 벗어납니다. 앞 토막의 수와 뒤 토막의 수를 더하는 것은, 뒤 토막의 자리만 보면 앞 토막 안에서 더하는 것과 같습니다. 그래서 새로운 합이 생기지 않습니다.

## 증명

:::idea
아래쪽 한계는 색칠을 적어서, 위쪽 한계는 두 색이면 색이 차례로 정해지는 것을 따라가서, 세 색이면 $\operatorname{R}_3(3) = 17$에서 얻는다.
:::

:::hint
(2)에서 색 $r + 1$인 두 수의 합은 $2s + 2$ 이상입니다.
:::

:::hint
(2)에서 색이 $r$ 이하인 $x \le y$의 합을 볼 때, $x$와 $y$가 앞 토막에 있는지 뒤 토막에 있는지로 세 경우를 나누세요.
:::

:::hint
(3)은 (1)과 (2)에서 $r$에 대한 귀납으로 나옵니다.
:::

:::proof
**(1).** [[schur-theorem|합에 관한 슈어 정리]]의 (2)의 (ii)에 의해 $1 \le \operatorname{Sch}(1) \le 3 \cdot 1! - 2 = 1$이므로 $\operatorname{Sch}(1) = 1$이다.

$1$과 $4$의 값이 $1$이고 $2$와 $3$의 값이 $2$인 함수 $\{1, 2, 3, 4\} \to \{1, 2\}$를 보자. 값이 $1$인 두 수의 합은 $1 + 1 = 2$, $1 + 4 = 5$, $4 + 4 = 8$이고, 어느 것도 $1$이나 $4$가 아니다. 값이 $2$인 두 수의 합은 $2 + 2 = 4$, $2 + 3 = 5$, $3 + 3 = 6$이고, 어느 것도 $2$나 $3$이 아니다. 따라서 색이 같은 합이 없고 $\operatorname{Sch}(2) \ge 4$이다.

$\operatorname{Sch}(2) \ge 5$라 하자. 같은 항목의 (2)의 (i)에 의해 색이 같은 합이 없는 $c : \{1, \dots, 5\} \to \{1, 2\}$가 있다. $c(1) = a$라 하고 다른 색을 $b$라 하자.

- $1 + 1 = 2$이므로 $c(2) \ne a$, 곧 $c(2) = b$이다.
- $2 + 2 = 4$이므로 $c(4) \ne b$, 곧 $c(4) = a$이다.
- $1 + 3 = 4$이고 $c(1) = c(4) = a$이므로 $c(3) \ne a$, 곧 $c(3) = b$이다.
- $1 + 4 = 5$이고 $c(1) = c(4) = a$이므로 $c(5) \ne a$이다. $2 + 3 = 5$이고 $c(2) = c(3) = b$이므로 $c(5) \ne b$이다.

$c(5)$가 $a$도 $b$도 아니므로 모순이다. 따라서 $\operatorname{Sch}(2) = 4$이다.

**(2).** $1 \le i \le s$이면 $2s + 2 \le 2s + 1 + i \le 3s + 1$이므로 $\{1, \dots, 3s + 1\}$의 모든 수에 값이 하나씩 정해진다. $1$부터 $s$까지를 앞 토막, $s + 1$부터 $2s + 1$까지를 가운데 토막, $2s + 2$부터 $3s + 1$까지를 뒤 토막이라 하자. 가운데 토막의 값은 $r + 1$이고, 앞 토막과 뒤 토막의 값은 $r$ 이하이다.

$c^+$에 색이 같은 합 $x$, $y$, $z$가 있다고 하자. $x + y = y + x$이므로 $x \le y$라 해도 된다.

*공통의 값이 $r + 1$일 때.* 셋은 모두 가운데 토막에 있다. 그런데 $z = x + y \ge 2(s + 1) > 2s + 1$이므로 모순이다.

*공통의 값이 $r$ 이하일 때.* 셋은 모두 앞 토막이나 뒤 토막에 있다.

- $x$와 $y$가 모두 앞 토막에 있으면 $z = x + y \le 2s$이므로 $z$는 뒤 토막에 있지 않고, 따라서 앞 토막에 있다. 그러면 $x$, $y$, $z$는 $c$의 색이 같은 합이 되어 $c$의 가정과 어긋난다.
- $x$가 앞 토막에 있고 $y$가 뒤 토막에 있으면 $1 \le i \le s$인 정수 $i$로 $y = 2s + 1 + i$이다. $z = x + y > y$이므로 $z$도 뒤 토막에 있고, $1 \le k \le s$인 정수 $k$로 $z = 2s + 1 + k$이다. 그러면 $x + i = k$이고
  $$
  \begin{gathered}
  c(x) = c^+(x) = c^+(y) = c(i), \\
  c(x) = c^+(z) = c(k)
  \end{gathered}
  $$
  이므로 $x$, $i$, $k$는 $c$의 색이 같은 합이다. 이것도 $c$의 가정과 어긋난다.
- $x$와 $y$가 모두 뒤 토막에 있으면 $z = x + y \ge 4s + 4 > 3s + 1$이므로 모순이다.

$x \le y$이므로 이 세 경우가 전부이다. 따라서 $c^+$에 색이 같은 합이 없다. $s = \operatorname{Sch}(r)$로 두고 색이 같은 합이 없는 $c$를 잡으면 $\operatorname{Sch}(r + 1) \ge 3s + 1$을 얻는다.

**(3).** $r$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $r = 1$이면 $2 \cdot 1 + 1 = 3 = 3^1$이다. $r$에서 성립하면 (2)에 의해
$$
\begin{aligned}
&2\operatorname{Sch}(r + 1) + 1 \\
&\quad \ge 2(3\operatorname{Sch}(r) + 1) + 1 \\
&\quad = 3(2\operatorname{Sch}(r) + 1) \\
&\quad \ge 3 \cdot 3^r = 3^{r+1}
\end{aligned}
$$
이다.

**(4).** (1)과 (2)에 의해 $\operatorname{Sch}(3) \ge 3 \cdot 4 + 1 = 13$이다. [[three-color-triangle-ramsey-number|세 색의 삼각형 램지 수]]의 2에 의해 $\operatorname{R}_3(3) = 17$이므로, [[schur-theorem|합에 관한 슈어 정리]]의 (2)의 (ii)에 의해 $\operatorname{Sch}(3) \le 17 - 2 = 15$이다.
:::

## 예시와 반례

:::example[13까지의 세 색 색칠]
(1)의 색칠 $\{1, 4\}$, $\{2, 3\}$에 (2)를 $s = 4$로 쓰면 가운데 토막은 $5$부터 $9$까지이고 뒤 토막의 $9 + i$는 $i$의 색을 받습니다. 세 색의 수는
$$
\begin{gathered}
\{1, 4, 10, 13\}, \quad \{2, 3, 11, 12\}, \\
\{5, 6, 7, 8, 9\}
\end{gathered}
$$
입니다. 첫째 집합에서 $13$ 이하인 합은 $1 + 1 = 2$, $1 + 4 = 5$, $4 + 4 = 8$, $1 + 10 = 11$이고 모두 집합 밖입니다. 둘째 집합에서는 $2 + 2 = 4$, $2 + 3 = 5$, $3 + 3 = 6$, $2 + 11 = 13$이고 역시 모두 집합 밖입니다. 셋째 집합의 두 수의 합은 $10$ 이상입니다.
:::

:::example[램지 수가 주는 위쪽 한계와 견주기]
두 색이면 [[small-ramsey-numbers|작은 램지 수]]의 (3)에 의해 $\operatorname{R}_2(3) = \operatorname{R}(3, 3) = 6$이므로 위쪽 한계는 $6 - 2 = 4$이고, 이것이 $\operatorname{Sch}(2)$와 같습니다. 한 색에서도 $3 - 2 = 1$로 같습니다. 세 색이면 위쪽 한계는 $15$입니다. 프로그램으로 색이 같은 합이 없는 세 색 색칠을 한 칸씩 늘려 가며 빠짐없이 찾아보면 $13$까지의 색칠은 있고 $14$까지의 색칠은 없습니다. 손으로 따라갈 수 있는 증명은 아니므로 이 항목의 진술에는 $13$ 이상 $15$ 이하라고만 적었습니다.
:::

:::counterexample[다섯까지의 두 색 색칠]
$\{1, \dots, 5\}$를 홀수와 짝수로 칠하면 홀수끼리의 합은 늘 짝수이므로 홀수 쪽에는 색이 같은 합이 없습니다. 그러나 짝수 쪽에 $2 + 2 = 4$가 있습니다. $\operatorname{Sch}(2) = 4$이므로 다른 방법으로 칠해도 실패합니다.
:::

:::counterexample[가운데 토막을 한 칸 늘리기]
(2)의 가운데 토막은 $s + 1$부터 $2s + 1$까지입니다. $2s + 2$까지 늘리면 $(s + 1) + (s + 1) = 2s + 2$가 새 색의 합이 됩니다. $s = 4$이면 $5 + 5 = 10$입니다.
:::

:::counterexample[서로 다른 두 수의 합만 막기]
$x \ne y$인 색이 같은 합만 피하면 되는 것으로 바꾸면 $4$보다 멀리 갈 수 있습니다. $\{1, 2, 4, 8\}$과 $\{3, 5, 6, 7\}$은 $\{1, \dots, 8\}$을 두 색으로 나눕니다. 첫째 집합의 서로 다른 두 수의 합은 $3$, $5$, $6$, $9$, $10$, $12$이고 둘째 집합에서는 $8$, $9$, $10$, $11$, $12$, $13$이어서, 어느 것도 같은 집합에 들지 않습니다. 물론 $1 + 1 = 2$처럼 같은 수를 더한 합은 있습니다. 슈어 수의 정의에서 $x = y$를 허락한다는 것이 값에 영향을 줍니다.
:::

## 확인 질문

:::check[(2)를 $r = 1$, $s = 1$에 쓰면 어떤 색칠이 나옵니까?]
$c(1) = 1$에서 시작하면 앞 토막은 $1$, 가운데 토막은 $2$와 $3$, 뒤 토막은 $4$입니다. $c^+$는 $1$과 $4$에 색 $1$을, $2$와 $3$에 색 $2$를 줍니다. (1)에서 $\operatorname{Sch}(2) \ge 4$를 보일 때 쓴 바로 그 색칠입니다.
:::

:::check[(3)과 슈어 정리의 상한은 $\operatorname{Sch}(4)$에 대하여 무엇을 줍니까?]
(3)은 $2\operatorname{Sch}(4) + 1 \ge 81$, 곧 $\operatorname{Sch}(4) \ge 40$을 줍니다. (2)에 $\operatorname{Sch}(3) \ge 13$을 넣어도 $3 \cdot 13 + 1 = 40$입니다. 위로는 $3 \cdot 4! - 2 = 70$입니다. $\operatorname{R}_4(3) \le 4(17 - 1) + 2 = 66$을 쓰면 $64$까지 줄어듭니다.
:::
