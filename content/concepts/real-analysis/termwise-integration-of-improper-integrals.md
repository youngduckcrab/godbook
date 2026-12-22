---
title: 이상적분의 항별 적분
title_en: Termwise Integration of Improper Integrals
aliases: [이상적분과 급수의 순서 바꾸기, 함수항 급수의 이상적분, 절댓값의 이상적분의 합, term-by-term improper integration, interchange of sum and improper integral]
kind: theorem
field: real-analysis
msc: ["26A42", "40A05", "40A30"]
level: undergrad
summary: "연속인 복소수값 함수의 함수항 급수가 모든 닫힌 부분구간 위에서 고르게 수렴하고 절댓값의 이상적분들의 급수가 수렴하면, 합함수의 이상적분은 절대수렴하고 항마다 적분해 더한 것과 같다. 부분합까지의 오차를 남은 항의 절댓값의 이상적분으로 어림한다."
requires: [improper-integral-of-complex-valued-function, uniform-convergence-and-complex-valued-integrals, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, sum-of-a-series, series-indexed-from-zero, modulus-of-complex-number, continuous-map, continuity-of-complex-operations, complex-triangle-inequality, limits-preserve-inequalities, gamma-and-exponential-integrals-examples, p-series, p-integrals]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/NumberTheory/LSeries/MellinEqDirichlet.lean, 보조정리 hasSum_mellin 의 진술과 증명 첫머리 (24–34)"
    checked: original
    note: "출처는 exp(−p_i t) 꼴 항의 급수의 멜린 변환을 항마다 구할 때, 절댓값의 적분의 합이 유한하면 항별 적분이 된다는 라이브러리 정리 hasSum_integral_of_summable_integral_norm 을 쓴다. 이 항목이 이상적분에 대해 증명하는 것이 그 가정과 결론의 꼴이다. 출처의 적분은 르베그 적분이고 고른 수렴을 요구하지 않는다. 이 항목은 연속과 닫힌 부분구간 위의 고른 수렴을 더 가정한다. 예시 't/(exp t − 1) 의 적분을 급수로 쓰기'는 출처의 hasSum_mellin 에서 계수가 모두 1 이고 p_n = n, s = 2 인 경우와 같은 계산이다."
  - ref: lebl-basic-analysis
    loc: "6.2.5소절 Exercises, Exercise 6.2.22 (p.245); 5.5.1소절 Integral test for series, Example 5.5.14 (pp.223–224)"
    checked: original
    note: "출처의 연습문제는 0 으로 고르게 수렴하는데 ℝ 위의 이상적분이 모두 1 인 함수열을 찾게 한다. 반례 '부분합이 0 으로 고르게 수렴하는데 항별로 적분하면 합이 1 인 급수'의 부분합이 그 물음의 [0, ∞) 꼴이다. Example 5.5.14 는 1/n² 의 급수를 유한 합으로 어림할 때의 오차를 적분으로 누르며, 확인 질문 '위의 예에서 합을 100 번째 항까지만 더하면 적분값과의 차는 얼마 이하인가?'가 같은 급수의 꼬리를 어림한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이상적분의 구간, 국소 적분가능, 이상적분 $\int_J$와 그 수렴, 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $\mathbb{C}$로의 사상의 열, 0부터 번호가 붙은 사상의 열, 부분합 사상 $F_m(x) = \sum_{n=1}^{m} f_n(x)$, 함수항 급수가 "$[c, d]$ 위에서" 고르게 수렴한다는 것은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 것이다. 복소수의 유한 합은 [[complex-finite-sum]], 복소 급수와 합의 기호는 [[complex-series|복소 급수]], 그 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 실수 항의 급수의 합의 기호는 [[sum-of-a-series]]와 [[series-indexed-from-zero]]의 것이다. 복소수의 절댓값은 [[modulus-of-complex-number]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, $\mathbb{R}$의 부분집합과 $\mathbb{C}$에는 보통의 거리를 준다.

$J$가 이상적분의 구간, $(f_n)$이 연속함수 $f_n : J \to \mathbb{C}$의 열, $f : J \to \mathbb{C}$가 함수라 하고 다음을 가정하자.

- (가) $c < d$인 $J$의 모든 원소 $c$, $d$에서 $(f_n)$의 함수항 급수는 $[c, d]$ 위에서 $f|_{[c, d]}$로 고르게 수렴한다.
- (나) 모든 자연수 $n$에서 $f_n$의 이상적분은 절대수렴하고, $A_n = \int_J |f_n|$으로 두면 $(A_n)$의 급수는 수렴한다.

그러면 다음이 성립한다.

1. $f$는 연속이고 $f$의 이상적분은 절대수렴하며 $\int_J |f| \le \sum_{n=1}^{\infty} A_n$이다.
2. $n$번째 항이 $\int_J f_n$인 복소수열의 급수는 절대수렴하고
   $$
   \int_J f = \sum_{n=1}^{\infty} \int_J f_n
   $$
   이다.
3. (오차의 어림) $0$ 이상인 모든 정수 $m$에서
   $$
   \begin{aligned}
   \Bigl|\int_J f - \sum_{n=1}^{m} \int_J f_n\Bigr| &\le \int_J |f - F_m| \\
   &\le \sum_{n=m+1}^{\infty} A_n
   \end{aligned}
   $$
   이다.
4. (0부터 번호가 붙은 열) $(f_n)_{n \ge 0}$이 0부터 번호가 붙은 연속함수 $f_n : J \to \mathbb{C}$의 열이고, $c < d$인 $J$의 모든 원소에서 그 함수항 급수가 $[c, d]$ 위에서 $f|_{[c, d]}$로 고르게 수렴하며, 모든 $n \ge 0$에서 $A_n = \int_J |f_n|$이 수렴하고 $(A_n)_{n \ge 0}$의 급수가 수렴하면, $f$는 연속이고 $f$의 이상적분은 절대수렴하며 $\int_J |f| \le \sum_{n=0}^{\infty} A_n$이고 $\int_J f = \sum_{n=0}^{\infty} \int_J f_n$이다. 오른쪽 급수는 절대수렴한다.
:::

:::english
Intervals of improper integration, local integrability, improper integrals $\int_J$, their convergence and absolute convergence are those of the entry on the improper integral of a complex-valued function. Sequences of maps into $\mathbb{C}$, sequences of maps indexed from 0, the partial sum maps $F_m(x) = \sum_{n=1}^{m} f_n(x)$, and uniform convergence of a series of functions "on $[c, d]$" are those of the entry on uniform convergence and integrals of complex-valued functions. Finite sums of complex numbers, complex series and the notation for their sums, their absolute convergence, and the notation for sums of real series are those of their entries. The modulus is that of its entry, continuity is that of the entry on continuous maps between topological spaces, and subsets of $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics.

Let $J$ be an interval of improper integration, $(f_n)$ a sequence of continuous functions $f_n : J \to \mathbb{C}$, and $f : J \to \mathbb{C}$ a function, and assume the following.

- (a) For all elements $c < d$ of $J$, the series of functions of $(f_n)$ converges uniformly to $f|_{[c, d]}$ on $[c, d]$.
- (b) For every natural number $n$ the improper integral of $f_n$ converges absolutely, and with $A_n = \int_J |f_n|$ the series of $(A_n)$ converges.

Then the following hold.

1. $f$ is continuous, the improper integral of $f$ converges absolutely, and $\int_J |f| \le \sum_{n=1}^{\infty} A_n$.
2. The series of the complex sequence with $n$th term $\int_J f_n$ converges absolutely, and
   $$
   \int_J f = \sum_{n=1}^{\infty} \int_J f_n.
   $$
3. (Error estimate) For every integer $m \ge 0$,
   $$
   \begin{aligned}
   \Bigl|\int_J f - \sum_{n=1}^{m} \int_J f_n\Bigr| &\le \int_J |f - F_m| \\
   &\le \sum_{n=m+1}^{\infty} A_n.
   \end{aligned}
   $$
4. (Sequences indexed from 0) Let $(f_n)_{n \ge 0}$ be a sequence, indexed from 0, of continuous functions $f_n : J \to \mathbb{C}$ whose series of functions converges uniformly to $f|_{[c, d]}$ on $[c, d]$ for all elements $c < d$ of $J$, and suppose that $A_n = \int_J |f_n|$ converges for every $n \ge 0$ and that the series of $(A_n)_{n \ge 0}$ converges. Then $f$ is continuous, the improper integral of $f$ converges absolutely, $\int_J |f| \le \sum_{n=0}^{\infty} A_n$, and $\int_J f = \sum_{n=0}^{\infty} \int_J f_n$. The series on the right converges absolutely.
:::

## 직관

가게 여러 곳의 매출을 합칠 때, 날마다 모든 가게의 매출을 더한 다음 날짜로 더해도 되고 가게마다 기간 전체의 매출을 구한 다음 가게로 더해도 됩니다. 이 정리는 가게도 끝없이 많고 기간도 끝없이 길 때 두 셈이 같을 조건을 말합니다. 조건은 "들어오고 나간 돈을 모두 양수로 세어도 총합이 유한하다"입니다. (나)의 $\sum A_n$이 그 총합입니다.

앞의 극한 정리에서는 모든 항을 한꺼번에 누르는 함수 $g$를 찾아야 했습니다. 여기서는 그런 함수를 찾지 않아도 됩니다. 각 항의 크기를 적분한 수 $A_n$만 알면 되고, $m$번째 뒤의 항들이 만드는 오차는 어느 구간에서 적분해도 $\sum_{n > m} A_n$을 넘지 못합니다. 이 어림은 구간에 따르지 않으므로 구간을 $J$ 전체로 넓혀도 그대로 남습니다.

(가)는 $f$가 연속이 되고 닫힌구간 위에서 극한과 적분을 바꿀 수 있게 하는 데에만 쓰입니다.

## 증명

:::idea
$c < d$인 $J$의 모든 원소에서 $\int_c^d |f - F_m| \le \sum_{n > m} A_n$임을 보인다. 오른쪽이 $c$, $d$에 따르지 않으므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)로 $J$ 위의 어림이 된다.
:::

:::hint
먼저 $M \ge m$에서 $\int_c^d |F_M - F_m|$을 어림하고, $c$, $d$를 정해 둔 채 $M$을 크게 합니다.
:::

:::hint
$m = 0$이면 $F_0 = 0$이므로 (1)이 나옵니다.
:::

:::proof
"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이다. $0$ 이상인 정수 $m$에 대하여 $T_m = \sum_{n=m+1}^{\infty} A_n$으로 둔다. $A_n \ge 0$이고 [[sum-of-a-series]]의 (2)에 의해 $T_m = T_0 - \sum_{n=1}^{m} A_n$이므로 $(T_m)$은 $0$으로 수렴한다.

**연속.** $c < d$가 $J$의 원소이면 $F_m|_{[c, d]}$는 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)와 귀납) $f|_{[c, d]}$로 고르게 수렴하므로 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (2)에 의해 $f|_{[c, d]}$는 연속이다. 이상적분 (1)의 (iii)에 의해 $f$는 연속이다.

**닫힌구간 위의 어림.** $m$이 $0$ 이상인 정수이고 $c < d$가 $J$의 원소라 하자. $m$ 이상인 모든 정수 $M$에서
$$
\int_c^d |F_M - F_m| \le \sum_{n=m+1}^{M} A_n \le T_m
$$
임을 $M$에 대한 귀납으로 보인다. $M = m$이면 왼쪽과 가운데는 $0$이다. $M$에서 성립하면 $|F_{M+1} - F_m| \le |F_M - F_m| + |f_{M+1}|$이고 이상적분 (6)의 (ii)에 의해 $\int_c^d |f_{M+1}| \le A_{M+1}$이므로 $M + 1$에서도 첫째 부등식이 성립한다. 둘째 부등식은 [[sum-of-a-series]]의 (4)의 (ii)이다.

$[c, d]$의 모든 $x$에서 [[complex-triangle-inequality]]의 (4)에 의해
$$
\begin{aligned}
&\bigl|\,|F_M(x) - F_m(x)| \\
&\qquad - |f(x) - F_m(x)|\,\bigr| \\
&\quad \le |F_M(x) - f(x)|
\end{aligned}
$$
이므로, $M \to \infty$일 때 $|F_M - F_m|$은 $[c, d]$ 위에서 $|f - F_m|$으로 고르게 수렴한다. 이 함수들은 연속이므로 적분가능하고, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (4)와 [[limits-preserve-inequalities]]의 (2)에 의해
$$
\int_c^d |f - F_m| \le T_m
$$
이다.

**1과 3의 증명.** $f - F_m$은 연속이고 위의 $T_m$은 $c$, $d$에 따르지 않으므로, 이상적분 (6)의 (ii)에 의해 $f - F_m$의 이상적분은 절대수렴하고 $\int_J |f - F_m| \le T_m$이다. $m = 0$이면 $F_0 = 0$이므로 (1)이다. 이상적분 (5)와 귀납에 의해 $F_m$의 이상적분은 수렴하고 $\int_J F_m = \sum_{n=1}^{m} \int_J f_n$이다. 이상적분 (5)와 (6)의 (i)에 의해
$$
\begin{aligned}
&\Bigl|\int_J f - \sum_{n=1}^{m} \int_J f_n\Bigr| \\
&\quad = \Bigl|\int_J (f - F_m)\Bigr| \\
&\quad \le \int_J |f - F_m| \le T_m
\end{aligned}
$$
이고, 이것이 (3)이다.

**2의 증명.** 이상적분 (6)의 (i)에 의해 $|\int_J f_n| \le A_n$이므로 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해 급수는 절대수렴한다. $(T_m)$이 $0$으로 수렴하므로 (3)에 의해 부분합 $\sum_{n=1}^{m} \int_J f_n$은 $\int_J f$로 수렴한다.

**4의 증명.** $h_j = f_{j-1}$로 정한 열 $(h_j)$의 $m$번째 부분합 사상은 $(f_n)_{n \ge 0}$의 0부터의 $m - 1$번째 부분합 사상이므로 $(h_j)$는 (가)를 만족하고, $\int_J |h_j| = A_{j-1}$이므로 (나)도 만족한다. (1)과 (2)를 $(h_j)$에 쓰고 [[complex-series|복소 급수]]와 [[series-indexed-from-zero]]의 0부터 번호가 붙은 급수의 정의로 읽으면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[t/(exp t − 1) 의 적분을 급수로 쓰기]
$J = (0, \infty)$에서 $f_n(t) = t\exp(-nt)$로 둡시다. $t > 0$이면 $0 < \exp(-t) < 1$이므로 [[sum-of-a-series]]의 (6)의 (iii)에 의해
$$
\begin{aligned}
\sum_{n=1}^{\infty} t\exp(-nt) &= \frac{t\exp(-t)}{1 - \exp(-t)} \\
&= \frac{t}{\exp(t) - 1}
\end{aligned}
$$
입니다. $0 < c \le t \le d$이면 $|f_n(t)| \le d\exp(-nc)$이고 $\exp(-c) < 1$이므로 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)에 의해 $[c, d]$ 위의 수렴은 고릅니다. [[gamma-and-exponential-integrals-examples|감마함수로 구하는 적분]]의 (1)과 (2)에 의해 $A_n = \int_0^\infty t\exp(-nt)\,dt = \Gamma(2)\,n^{-2} = n^{-2}$이고, [[p-series]]에 의해 $(n^{-2})$의 급수는 수렴합니다. 따라서
$$
\int_0^\infty \frac{t}{\exp(t) - 1}\,dt = \sum_{n=1}^{\infty} \frac{1}{n^2}
$$
입니다. $0$ 가까이에서는 $f_n$의 급수가 고르게 수렴하는지 따지지 않아도 됩니다. $J$가 $0$을 품지 않기 때문입니다.
:::

:::counterexample[부분합이 0 으로 고르게 수렴하는데 항별로 적분하면 합이 1 인 급수]
$[0, \infty)$에서 $g_n(t) = \frac{1}{n}\exp(-t/n)$이라 하고 $f_1 = g_1$, $n \ge 2$이면 $f_n = g_n - g_{n-1}$로 둡시다. $m$번째 부분합 사상은 $g_m$이고 $0 \le g_m \le \frac{1}{m}$이므로 함수항 급수는 $[0, \infty)$ 전체에서 $0$으로 고르게 수렴합니다. [[p-integrals]]의 (4)에 의해 $\int_0^\infty g_n = 1$이므로 $\int_0^\infty f_1 = 1$이고 $n \ge 2$이면 $\int_0^\infty f_n = 0$입니다. 항별로 적분해 더하면 $1$이지만 합함수의 이상적분은 $0$입니다. (가)가 성립하고 (2)의 결론이 거짓이므로 이 열에서는 (나)가 깨져 있습니다. 곧 $\int_0^\infty |f_n|$의 급수가 발산합니다.
:::

## 확인 질문

:::check[1 이상인 실수 t 에서 값이 iⁿ exp(−nt) 인 함수들의 급수는 항별로 적분할 수 있는가?]
그렇습니다. $J = [1, \infty)$에서 $|f_n(t)| = \exp(-nt) \le \exp(-n)$이므로 M 판정법에 의해 $J$ 전체에서 고르게 수렴하고, $A_n = \int_1^\infty \exp(-nt)\,dt = \exp(-n)/n \le \exp(-n)$이므로 $(A_n)$의 급수도 수렴합니다. 합함수는 $i\exp(-t)/(1 - i\exp(-t))$이고
$$
\begin{aligned}
&\int_1^\infty \frac{i\exp(-t)}{1 - i\exp(-t)}\,dt \\
&\quad = \sum_{n=1}^{\infty} \frac{i^n\exp(-n)}{n}
\end{aligned}
$$
입니다.
:::

:::check[위의 예에서 합을 100 번째 항까지만 더하면 적분값과의 차는 얼마 이하인가?]
$0.01$ 이하입니다. (3)에 의해 차는 $\sum_{n=101}^{\infty} \frac{1}{n^2}$ 이하입니다. $n \ge 2$이면 $\frac{1}{n^2} \le \frac{1}{n - 1} - \frac{1}{n}$이므로, $101$번째부터 $M$번째까지 더하면 $\frac{1}{100} - \frac{1}{M}$ 이하이고 $M$을 크게 하면 $\frac{1}{100}$ 이하입니다.
:::
