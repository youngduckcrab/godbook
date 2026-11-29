---
title: 이상적분으로 쓴 적분 판정법
title_en: Integral Test with Improper Integrals
aliases: [이상적분과 급수의 적분 판정법, integral test for series and improper integrals]
kind: theorem
field: real-analysis
msc: ["40A05", "26A42"]
level: undergrad
summary: 자연수 k 이상에서 정의되고 0 이상이며 단조감소인 함수 f 에 대하여, n ≥ k 에서의 f(n) 의 급수가 수렴하는 것은 정확히 k 부터 무한대까지의 f 의 이상적분이 수렴할 때이고, 그때 합은 그 이상적분과 거기에 f(k) 를 더한 것 사이에 있다. 꼬리의 어림과, 1 부터의 적분값의 수열로 쓴 급수와 멱급수 강의의 적분 판정법과 같다는 것도 증명한다.
requires: [natural-numbers-are-infinite, prime-number, real-number-arithmetic, order-properties-of-reals, archimedean-property, upper-bound-and-supremum, unbounded-interval-notation, real-valued-function, sequence, limit-is-unique, sequence-diverges-to-infinity, series-and-partial-sums, finite-sum-of-reals, sum-of-a-series, derivative-and-monotonicity, oriented-integral, integral-test-for-series, improper-integral, improper-integral-of-nonnegative-function, continuously-differentiable, exponential-function, laws-of-exponential-function, real-power, fundamental-theorem-of-calculus-first-form, limit-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, p-integrals, conditionally-convergent-improper-integrals, power-of-a-real-number]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5.1 소절 Integral test for series, Proposition 5.5.13 과 그 증명의 식 (5.3), Figure 5.10 (p.222–223), Example 5.5.14 (p.223–224); 5.5.2 소절 연습문제 5.5.2 (p.224)
    checked: original
    note: "출처의 Proposition 5.5.13(p.222)은 정수 k 와 [k, ∞) 위의 감소하고 0 이상인 f 에 대하여 Σ_{n=k}^∞ f(n) 이 수렴하는 것은 정확히 ∫_k^∞ f 가 수렴할 때이고, 그때 ∫_k^∞ f ≤ Σ_{n=k}^∞ f(n) ≤ f(k) + ∫_k^∞ f 라고 진술한다. 이 항목의 (3)은 같은 진술을 k 가 자연수일 때 쓴 것이다(이 사이트의 급수의 합의 기호 Σ_{n=m}^∞ 는 첫 번호 m 이 자연수일 때만 정의되어 있다). 출처는 진술 바로 뒤에서 Proposition 5.2.11 에 의해 f 가 모든 [k, b] 에서 적분가능하므로 적분가능의 가정이 따로 필요 없다고 적고, 이 항목의 (1)의 국소 적분가능이 같은 말이다. 출처의 증명은 정수 m > ℓ ≥ k 에 대한 식 (5.3) ∫_ℓ^m f ≤ Σ_{n=ℓ}^{m−1} f(n) ≤ f(ℓ) + ∫_ℓ^{m−1} f 를 세운 뒤, 수렴 쪽은 f 가 0 으로 감소한다는 것(출처는 'why?' 라고만 묻는다)과 코시 판정으로, 발산 쪽은 Proposition 5.5.4 로 수열 (∫_k^m f) 가 무한대로 발산한다는 것과 식 (5.3)으로 보인다. 이 항목은 (2)를 급수와 멱급수 강의의 integral-test-for-series (2)에서 f 를 [1, k) 위로 값 f(k) 인 상수로 늘여 얻고, (3)을 코시 판정 없이 0 이상인 함수의 이상적분과 항이 0 이상인 급수가 상한으로 수렴한다는 것으로 보인다. (4)의 꼬리의 어림은 Example 5.5.14(p.223–224)가 1/n² 에 대해 쓰는 1/k ≤ Σ_{n=k}^∞ 1/n² ≤ 1/k² + 1/k 와 같은 꼴이다. 예시 '지수함수의 급수에서 두 끝 맞춰 보기'는 연습문제 5.5.2(p.224)의 Σ e^{an} 에서 a = −1 인 것과 같은 급수이다. 반례 '시작점 3/2 에서 적분이 합보다 큰 예'는 Example 5.5.14 와 같은 함수 1/x² 이고, 합을 처음 몇 항과 꼬리의 어림으로 누르는 것은 그 예의 방법과 같다(출처는 k = 10 에서 꼬리를 자른다)."
  - ref: trench-real-analysis
    loc: "4.3 Infinite Series of Constants, 소절 'Series of Nonnegative Terms', Theorem 4.3.10 (The Integral Test), trench_real_analysis.tex:15038–15078; 연습문제 4.3.9, 4.3.13, tex:16631–16637, 16668–16679"
    checked: original
    note: "출처의 Theorem 4.3.10(tex:15038–15078)은 [k, ∞) 위에서 양수이고 증가하지 않으며 국소 적분가능한 f 에 대하여 Σ f(n) 과 ∫_k^∞ f 가 함께 유한하다고 진술하고, 증명은 연습문제 4.3.9(tex:16631–16637, ∫_k^∞ f 가 수렴하는 것은 정확히 Σ_{n=k}^∞ ∫_n^{n+1} f 가 수렴할 때)로 바꾼 뒤 f(n + 1) ≤ ∫_n^{n+1} f ≤ f(n) 과 비교 판정법(Theorem 4.3.9)으로 마친다. 이 항목은 f 의 값이 0 이어도 되게 하고 국소 적분가능을 가정하지 않으며(단조이므로 따라 나온다), 합과 이상적분 사이의 부등식을 함께 진술한다. 확인 질문 '2 이상에서 정의된 x⁻³ 에 (3)을 쓰면 n ≥ 2 에서의 n⁻³ 의 급수의 합은 어느 범위에 있는가?'의 어림은 연습문제 4.3.13(tex:16668–16679)이 p-급수의 꼬리를 ∫ x^{−p} 로 위아래에서 누르는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 적분 판정법의 시작점을 자연수로 좁혔고, 감마함수의 정의역을 (0, ∞) 로 두어 x ≤ 0 에서의 발산을 증명했다"
added: 2026-11-29
---

:::statement
유계가 아닌 구간의 기호 $[k, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분과 그 기호 $\int_k^\infty f$, 이상적분이 $\infty$로 발산한다는 것은 [[improper-integral|이상적분]]의 것이다. 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고, 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral]]의 것이다. 수열과 위로 유계는 [[sequence]]의 것이고, 급수의 수렴과 발산은 [[series-and-partial-sums]]의 것이며, "$n \ge k$에서 정해진 항 $t_n$의 급수"와 그 합 $\sum_{n=k}^{\infty} t_n$은 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 유한 합 $\sum_{n=k}^{m}$은 [[finite-sum-of-reals]]의 것이다.

$k$를 자연수, $J = [k, \infty)$라 하고, $f : J \to \mathbb{R}$가 단조감소이며 $J$의 모든 원소 $x$에서 $0 \le f(x)$라 하자. $k$ 이상인 정수 $n$은 $J$의 원소이므로 $f(n)$이 정해진다. 아래에서 "$f(n)$의 급수"는 $n \ge k$에서 정해진 항 $f(n)$의 급수를 뜻한다.

1. (적분값) $f$는 $J$에서 국소 적분가능하고, $F(x) = \int_k^x f$로 정한 $F : J \to \mathbb{R}$는 단조증가이며 모든 값이 $0$ 이상이다. $f$의 이상적분은 수렴하거나 $\infty$로 발산하고, 둘 다는 아니다. $j$번째 항이 $\int_k^{j+k-1} f$인 수열을 $(I_j)$라 하면($I_1 = 0$), $\int_k^\infty f$가 수렴하는 것은 정확히 $(I_j)$가 위로 유계일 때이고, 이때 $(I_j)$는 $\int_k^\infty f$로 수렴한다.
2. (부분합과 적분) $k \le m$인 모든 정수 $m$에서
   $$
   \begin{aligned}
   \int_k^{m+1} f &\le \sum_{n=k}^{m} f(n) \\
   &\le f(k) + \int_k^m f
   \end{aligned}
   $$
   이다.
3. (**적분 판정법**) $f(n)$의 급수가 수렴하는 것은 정확히 $\int_k^\infty f$가 수렴할 때이고, 이때
   $$
   \begin{aligned}
   \int_k^\infty f &\le \sum_{n=k}^{\infty} f(n) \\
   &\le f(k) + \int_k^\infty f
   \end{aligned}
   $$
   이다. 둘이 수렴하지 않을 때는 $f(n)$의 급수가 발산하고 $f$의 이상적분은 $\infty$로 발산한다.
4. (꼬리의 어림) (3)의 급수가 수렴하면, $k \le K$인 모든 정수 $K$에서 $\int_K^\infty f$가 수렴하고 $\int_K^\infty f = \int_k^\infty f - \int_k^K f$이며
   $$
   \begin{aligned}
   \int_K^\infty f &\le \sum_{n=K}^{\infty} f(n) \\
   &\le f(K) + \int_K^\infty f
   \end{aligned}
   $$
   이다.
5. (급수와 멱급수 강의의 적분 판정법과의 일치) $k = 1$이면 $J = [1, \infty)$는 [[integral-test-for-series|급수의 적분 판정법]]의 집합 $D = \{x \in \mathbb{R} : 1 \le x\}$와 같은 집합이고, 그 항목의 가정은 이 항목의 $k = 1$인 경우의 가정과 같으며, 그 항목의 $I_m = \int_1^m f$는 (1)의 $I_m$과 같다. 그 항목의 $(I_m)$이 위로 유계인 것은 정확히 $\int_1^\infty f$가 수렴할 때이고, 이때 그 항목의 $L = \lim_{m \to \infty} I_m$은 $\int_1^\infty f$이며, 모든 자연수 $K$에서 $L - I_K = \int_K^\infty f$이다. 따라서 그 항목의 (3)과 (4)의 부등식은 이 항목의 (3)을 $k = 1$에, (4)를 $k = 1$과 그 $K$에 쓴 것과 같다.
:::

:::english
The notation $[k, \infty)$ for an unbounded interval is that of the corresponding entry; local integrability, the improper integral and its notation $\int_k^\infty f$, and an improper integral diverging to $\infty$ are those of the entry on improper integrals. Monotone increasing and decreasing are those of the entry on derivatives and monotonicity, and the oriented integral $\int_\alpha^\beta f$ is that of the corresponding entry. Sequences and bounded above are those of the entry on sequences, convergence and divergence of a series are those of the entry on series and partial sums, "the series of the terms $t_n$ defined for $n \ge k$" and its sum $\sum_{n=k}^{\infty} t_n$ are those of the entry on the notation for the sum of a series, and the finite sum $\sum_{n=k}^{m}$ is that of the entry on finite sums of real numbers.

Let $k$ be a natural number, let $J = [k, \infty)$, and let $f : J \to \mathbb{R}$ be monotone decreasing with $0 \le f(x)$ for every $x \in J$. Every integer $n \ge k$ is an element of $J$, so $f(n)$ is defined. Below, "the series of $f(n)$" means the series of the terms $f(n)$ defined for $n \ge k$.

1. (The integrals) $f$ is locally integrable on $J$, and $F : J \to \mathbb{R}$ defined by $F(x) = \int_k^x f$ is monotone increasing with all values $\ge 0$. The improper integral of $f$ converges or diverges to $\infty$, and not both. Let $(I_j)$ be the sequence whose $j$th term is $\int_k^{j+k-1} f$ (so $I_1 = 0$). Then $\int_k^\infty f$ converges exactly when $(I_j)$ is bounded above, and in that case $(I_j)$ converges to $\int_k^\infty f$.
2. (Partial sums and integrals) For every integer $m$ with $k \le m$,
   $$
   \begin{aligned}
   \int_k^{m+1} f &\le \sum_{n=k}^{m} f(n) \\
   &\le f(k) + \int_k^m f .
   \end{aligned}
   $$
3. (**Integral test**) The series of $f(n)$ converges exactly when $\int_k^\infty f$ converges, and in that case
   $$
   \begin{aligned}
   \int_k^\infty f &\le \sum_{n=k}^{\infty} f(n) \\
   &\le f(k) + \int_k^\infty f .
   \end{aligned}
   $$
   When they do not converge, the series of $f(n)$ diverges and the improper integral of $f$ diverges to $\infty$.
4. (Estimate of tails) If the series in (3) converges, then for every integer $K$ with $k \le K$ the integral $\int_K^\infty f$ converges, $\int_K^\infty f = \int_k^\infty f - \int_k^K f$, and
   $$
   \begin{aligned}
   \int_K^\infty f &\le \sum_{n=K}^{\infty} f(n) \\
   &\le f(K) + \int_K^\infty f .
   \end{aligned}
   $$
5. (Agreement with the integral test of the course on series and power series) If $k = 1$, then $J = [1, \infty)$ is the same set as the set $D = \{x \in \mathbb{R} : 1 \le x\}$ of the entry on the integral test for series, the hypotheses of that entry are the hypotheses of this entry with $k = 1$, and the $I_m = \int_1^m f$ of that entry are the $I_m$ of (1). The sequence $(I_m)$ of that entry is bounded above exactly when $\int_1^\infty f$ converges; in that case the $L = \lim_{m \to \infty} I_m$ of that entry equals $\int_1^\infty f$, and $L - I_K = \int_K^\infty f$ for every natural number $K$. Hence the inequalities in (3) and (4) of that entry are the same as (3) of this entry with $k = 1$ and (4) with $k = 1$ and that $K$.
:::

## 직관

시간이 지날수록 요금이 줄어드는 주차장을 생각해 봅시다. 시각 $x$에서의 분당 요금이 $f(x)$이면, 분 단위로 정확히 받은 요금의 합은 적분 $\int_k^m f$입니다. 한 시간마다 그 시간이 시작될 때의 요금 $f(n)$으로 한꺼번에 받으면, 요금이 줄어들기 때문에 정확히 받은 것보다 많거나 같고, 그 시간이 끝날 때의 요금으로 받으면 적거나 같습니다. 그래서 시간 단위 요금의 합(급수의 부분합)과 분 단위 요금의 합(적분)은 첫 시간 하나의 요금 $f(k)$만큼의 차이 안에서 함께 움직입니다((2)). 비유의 "시작할 때의 요금"이 $[n, n + 1]$ 위에 높이 $f(n)$을 둔 것에, "끝날 때의 요금"이 높이 $f(n + 1)$을 둔 것에 해당합니다.

급수와 멱급수 강의의 [[integral-test-for-series|급수의 적분 판정법]]은 이상적분 없이 "$\int_1^m f$들이 위로 유계"라고 진술했습니다. 이 강의에서는 이상적분이 있으므로, 같은 조건이 "$\int_1^\infty f$가 수렴한다"이고 그 항목의 $L$이 이 이상적분이라는 것을 (5)에서 밝힙니다. 또 시작점을 자연수 $k$로 넓혔습니다. $x^{-1}(\ln x)^{-2}$처럼 $\ln 1 = 0$ 때문에 $1$에서 정해지지 않는 함수에도 쓰기 위해서입니다. 단조감소라는 가정은 $f$의 국소 적분가능과 (2)의 두 부등식에 쓰입니다.

## 증명

:::idea
$f$를 $[1, k)$ 위로 값 $f(k)$인 상수로 늘이면 급수와 멱급수 강의의 적분 판정법이 쓰는 함수가 되고, 그 (2)가 이 항목의 (2)이다. 그 뒤는 $0$ 이상인 함수의 이상적분과 항이 $0$ 이상인 급수가 모두 상한으로 수렴한다는 것을 (2)로 잇는다.
:::

:::hint
(3)에서 $\int_k^x f \le \int_k^{m+1} f$가 되는 정수 $m$을 [[archimedean-property|아르키메데스 성질]]로 잡으면, (2)에 의해 $F$의 값은 모두 어떤 부분합 이하입니다.
:::

:::hint
(4)는 (3)을 $f$를 $[K, \infty)$로 제한한 함수에 쓴 것이고, (5)는 (1)을 $k = 1$에 쓴 것입니다.
:::

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "합의 기호 (4)"는 [[sum-of-a-series|급수의 합의 기호]]의 번호, "0 이상인 함수 (1)"은 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 번호, "순서 성질 (10)"은 [[order-properties-of-reals]]의 번호이다. 정수의 순서에 관한 (Z1)은 [[prime-number]]의 진술에서 받아들인 것이다. 자연수는 양의 정수이고([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]), $k \le m$인 정수 $m$은 $1 \le k \le m$이므로 양의 정수, 곧 자연수이다.

**1의 증명.** $f$는 단조감소이므로 단조함수이고, 이상적분 (1)의 (iii)에 의해 $J$에서 국소 적분가능하다. $J$의 모든 원소에서 $0 \le f(x)$이므로 0 이상인 함수 (1)에 의해 $F$는 단조증가이고, $f$의 이상적분은 수렴하거나 $\infty$로 발산하며 둘 다는 아니다. $F(k) = \int_k^k f = 0$([[oriented-integral]]의 정의)이고 $k \le x$이면 $F(k) \le F(x)$이므로($x = k$이면 같다) $F$의 모든 값은 $0$ 이상이다.

$x_j = j + k - 1$로 두면 $k \ge 1$이므로 $j \le x_j$이고, [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)와 (8)에 의해 $(x_j)$는 $\infty$로 발산한다. $x_j \ge k$이므로 모든 항이 $J$에 속하고, $I_j = \int_k^{x_j} f$이다. 0 이상인 함수 (3)을 $a = k$, $b = \infty$, 그리고 (2)의 $c = k$에 쓰면, $\int_k^\infty f$가 수렴하는 것, $(I_j)$가 수렴하는 것, $(I_j)$가 위로 유계인 것은 서로 같고, 이때 $(I_j)$는 $\int_k^\infty f$로 수렴한다. $I_1 = \int_k^k f = 0$이다.

**2의 증명.** [[integral-test-for-series|급수의 적분 판정법]]의 집합 $D = \{x \in \mathbb{R} : 1 \le x\}$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 정의에 의해 $[1, \infty)$이고, $1 \le k$이므로 $J \subseteq D$이다. $D$의 원소 $x$에 대하여 $x < k$이면 $g(x) = f(k)$, $k \le x$이면 $g(x) = f(x)$로 정한 $g : D \to \mathbb{R}$를 생각하자([[real-valued-function]]의 (1)). $g(k) = f(k)$이다.

$g$는 단조감소이다. $x < y$인 $D$의 원소 $x$, $y$를 잡자. $y < k$이면 $g(x) = g(y) = f(k)$이다. $x < k \le y$이면 $f$가 단조감소이므로 $g(y) = f(y) \le f(k) = g(x)$이다($y = k$이면 같다). $k \le x$이면 $g(y) = f(y) \le f(x) = g(x)$이다. 순서 성질 (1)의 (iii)에 의해 세 경우가 모든 경우를 덮는다. 또 $g$의 모든 값은 $f$의 값이므로 $0$ 이상이다.

$k \le m$인 정수 $m$을 잡자. $m$과 $k$는 자연수이므로 급수의 적분 판정법의 (2)를 $g$와 이 $k$, $m$에 쓰면
$$
\begin{aligned}
\int_k^{m+1} g &\le \sum_{n=k}^{m} g(n) \\
&\le g(k) + \int_k^m g
\end{aligned}
$$
이다. $k$와 $m + 1$ 사이에 있는 모든 $t$는 $k \le t$이므로 $g(t) = f(t)$이고, $k$와 $m$ 사이에서도 그렇다. [[oriented-integral]]의 (5)를 구간 $D$, $J$에 쓰면 $f$는 $k$와 $m + 1$ 사이, $k$와 $m$ 사이에서 적분가능하고 $\int_k^{m+1} g = \int_k^{m+1} f$, $\int_k^m g = \int_k^m f$이다. $k \le n \le m$인 모든 정수 $n$에서 $g(n) = f(n)$이므로 [[finite-sum-of-reals]]의 범위에서만 정해진 항의 합의 약속과 (4)에 의해 $\sum_{n=k}^{m} g(n) = \sum_{n=k}^{m} f(n)$이다. 이것들을 위 부등식에 넣으면 (2)이다.

**3의 증명.** $k - 1$ 이상인 정수 $j$에 대하여 $S_j = \sum_{n=k}^{j} f(n)$으로 두자. $S_{k-1} = 0$은 빈 합이다. 먼저 다음을 (가)라 부르고 보인다: $J$의 모든 원소 $x$에 대하여 $k \le j$인 정수 $j$가 있어 $F(x) \le S_j$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $x < N$인 자연수 $N$이 있다. $k \le x < N$이므로 순서 성질 (1)의 (v)에 의해 $k < N$이고, (Z1)과 순서 성질 (10)에 의해 $k + 1 \le N$이다. $j = N - 1$로 두면 $k \le j$이고, $x < j + 1$이며 $F$가 단조증가이므로 $F(x) \le F(j + 1) = \int_k^{j+1} f$이다. (2)에 의해 이것은 $S_j$ 이하이다.

급수가 수렴한다고 하고 $S = \sum_{n=k}^{\infty} f(n)$이라 하자. 모든 항 $f(n)$이 $0$ 이상이므로 합의 기호 (4)의 (ii)에 의해 $k - 1$ 이상인 모든 정수 $j$에서 $S_j \le S$이다. (가)에 의해 $J$의 모든 원소 $x$에서 $F(x) \le S$이므로 $F(J)$는 위로 유계이고 $S$는 그 상계이다. 0 이상인 함수 (1)에 의해 $\int_k^\infty f$는 수렴하고 $\int_k^\infty f = \sup F(J) \le S$이다([[upper-bound-and-supremum]]의 상한의 정의).

거꾸로 $\int_k^\infty f$가 수렴하고 값이 $I$라 하자. 0 이상인 함수 (1)에 의해 $J$의 모든 원소 $x$에서 $F(x) \le I$이고, 특히 $0 = F(k) \le I$이다. $k \le j$이면 (2)와 [[order-properties-of-reals]]의 (2)의 (i)에 의해 $S_j \le f(k) + F(j) \le f(k) + I$이고, $j = k - 1$이면 $S_j = 0 \le f(k) + I$이다($0 \le f(k)$와 $0 \le I$, 순서 성질 (2)의 (iii)). 합의 기호 (4)의 (ii)를 $B = f(k) + I$로 쓰면 급수는 수렴하고, 그 합 $S$는 집합 $\{S_j : j \in \mathbb{Z},\ k \le j\}$의 상한이다. $f(k) + I$는 이 집합의 상계이므로 상한의 정의에 의해 $S \le f(k) + I$이다. 앞 문단에 의해 $I \le S$이기도 하다.

따라서 급수가 수렴하는 것은 정확히 $\int_k^\infty f$가 수렴할 때이고, 그때 두 부등식이 성립한다. 둘이 수렴하지 않으면 급수는 수렴하지 않으므로 [[series-and-partial-sums]]의 정의에 의해 발산하고, (1)에 의해 $f$의 이상적분은 $\infty$로 발산한다.

**4의 증명.** $k \le K$인 정수 $K$를 잡자. $K$는 자연수이다. 이상적분 (5)를 $c = K$에 쓰면 $J' = \{x \in J : K \le x\} = [K, \infty)$이고, $\int_k^\infty f$가 수렴하므로 $f|_{J'}$의 이상적분 $\int_K^\infty f$도 수렴하며 $\int_k^\infty f = \int_k^K f + \int_K^\infty f$이다. 이것을 옮기면 $\int_K^\infty f = \int_k^\infty f - \int_k^K f$이다. $f|_{J'}$은 단조감소이고(단조감소의 정의는 $J'$의 두 원소에서 $J$의 두 원소로서 성립한다) 값이 $0$ 이상이며, $K$ 이상인 정수 $n$에서 $f|_{J'}(n) = f(n)$이다. 합의 기호 (2)를 첫 번호 $k$와 $K - 1$($k - 1 \le K - 1$)에 쓰면 $f(n)$의 급수가 수렴하므로 $n \ge K$에서 정해진 항 $f(n)$의 급수도 수렴한다. 이제 (3)을 자연수 $K$와 $f|_{J'}$에 쓰면 꼬리의 부등식이 나온다.

**5의 증명.** 첫 문장은 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 정의 $[1, \infty) = \{x \in \mathbb{R} : 1 \le x\}$와 두 항목의 가정을 나란히 놓은 것이다. $k = 1$이면 (1)의 $I_j = \int_1^{j} f$는 급수의 적분 판정법의 $I_j$와 같은 수이다. (1)에 의해 $(I_m)$이 위로 유계인 것은 정확히 $\int_1^\infty f$가 수렴할 때이고, 이때 $(I_m)$은 $\int_1^\infty f$로 수렴하므로 [[limit-is-unique]]에 의해 $L = \int_1^\infty f$이다. 자연수 $K$에 대하여 이상적분 (5)를 $c = K$에 쓰면 $\int_K^\infty f$가 수렴하고 $\int_1^\infty f = \int_1^K f + \int_K^\infty f$이므로 $L - I_K = \int_K^\infty f$이다. 이것을 그 항목의 (3), (4)의 부등식에 넣으면 이 항목의 (3)을 $k = 1$에, (4)를 $k = 1$과 $K$에 쓴 부등식이 된다. $\blacksquare$
:::

## 예시와 반례

:::example[지수함수의 급수에서 두 끝 맞춰 보기]
$f(x) = \exp(-x)$로 정한 $f : [1, \infty) \to \mathbb{R}$를 봅니다. $1 \le x < y$이면 [[order-properties-of-reals]]의 (3)의 (iii)에 의해 $-y < -x$이고 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(-y) < \exp(-x)$이므로 $f$는 단조감소이고, 같은 항목의 (1)에 의해 값은 양수입니다.

이상적분: $[1, \infty)$ 위의 $v(t) = -\exp(-t)$로 두면 [[continuously-differentiable|연속미분가능]]의 (4), (5), (3)과 지수함수의 (3)에 의해 $v$는 연속미분가능하고 $v'(t) = -\exp(-t) \cdot (-1) = \exp(-t)$입니다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_1^x \exp(-t)\,dt = v(x) - v(1) = \exp(-1) - \exp(-x)$입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)을 $a = 1$로 쓰면 $\exp(-x)$는 $\infty$에서 $0$으로 수렴하고, [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)로 $[1, \infty)$에 제한한 뒤 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (12)의 (i), (ii)를 쓰면 $\int_1^x \exp(-t)\,dt$는 $\infty$에서 $\exp(-1)$로 수렴합니다. [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $\int_1^\infty f = \exp(-1)$입니다.

급수: $r = \exp(-1)$로 두고 $r^n$을 [[power-of-a-real-number]]의 거듭제곱이라 하면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 (2)에 의해 $\exp(-n) = (\exp(1)^{-1})^n = r^n$이고, $0 < r < \exp(0) = 1$입니다. [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)에 의해 $\sum_{n=1}^{\infty} \exp(-n) = r/(1 - r)$입니다. (3)을 $k = 1$에 쓰면
$$
r \le \frac{r}{1 - r} \le r + r
$$
입니다. 오른쪽 부등식은 $r > 0$, $1 - r > 0$이므로 $1 \le 2(1 - r)$, 곧 $r \le 1/2$과 같고, $e = \exp(1)$([[real-power]]의 수 $e$)에 대하여 $r = e^{-1}$이므로 그 항목의 (8)의 $2 < e$와 맞습니다.
:::

:::counterexample[시작점 3/2 에서 적분이 합보다 큰 예]
(3)의 왼쪽 부등식은 적분의 시작점과 급수의 첫 번호가 같은 정수 $k$일 때의 것입니다. $f(x) = x^{-2}$로 정한 $f : [1, \infty) \to \mathbb{R}$([[real-power]]의 실수 거듭제곱)는 그 (6)의 (ii)에 의해 순감소이고 (4)의 (i)에 의해 값이 양수입니다. [[p-integrals|p-적분]]의 (1)을 $a = 3/2$, $p = 2$에 쓰면
$$
\int_{3/2}^\infty x^{-2}\,dx = \frac{(3/2)^{-1}}{2 - 1} = \frac{2}{3}
$$
이고, $a = 1$에 쓰면 $\int_1^\infty f = 1$로 수렴하므로 (3)에 의해 $n^{-2}$의 급수는 수렴합니다. (4)를 $k = 1$, $K = 5$에 쓰면 $\int_5^\infty f = 5^{-1}$이므로 $\sum_{n=5}^{\infty} n^{-2} \le 25^{-1} + 5^{-1} = 6/25$이고([[p-integrals|p-적분]]의 (1)을 $a = 5$에 쓴 것), [[sum-of-a-series|급수의 합의 기호]]의 (2)를 첫 번호 $1$과 $K = 1$에 쓰면 $n \ge 2$에서의 급수도 수렴하며, 다시 그 (2)를 첫 번호 $2$와 $K = 4$에 쓰고 [[real-power]]의 (2)로 $n^{-2} = (n^2)^{-1}$이라 하면
$$
\begin{aligned}
\sum_{n=2}^{\infty} n^{-2} &\le \frac14 + \frac19 + \frac1{16} + \frac{6}{25} \\
&= \frac{2389}{3600} < \frac{2400}{3600} = \frac23
\end{aligned}
$$
입니다. 곧 적분을 $3/2$에서 시작하면 $\int_{3/2}^\infty f \le \sum_{n=2}^{\infty} f(n)$은 성립하지 않습니다.
:::

## 확인 질문

:::check[2 이상에서 정의된 x⁻³ 에 (3)을 쓰면 n ≥ 2 에서의 n⁻³ 의 급수의 합은 어느 범위에 있는가?]
$f(x) = x^{-3}$은 $[2, \infty)$에서 순감소이고 양수입니다([[real-power]]의 (6)의 (ii), (4)의 (i)). [[p-integrals|p-적분]]의 (1)을 $a = 2$, $p = 3$에 쓰면 $\int_2^\infty x^{-3}\,dx = 2^{-2}/2 = 1/8$이고 $f(2) = 1/8$이므로, (3)에 의해 $\tfrac18 \le \sum_{n=2}^{\infty} n^{-3} \le \tfrac18 + \tfrac18 = \tfrac14$입니다.
:::

:::check[n 이상 n + 1 미만에서 값이 2⁻ⁿ 인 1 이상의 실수 위의 함수에서 (3)의 왼쪽 부등식은 등호인가?]
등호입니다. 이 함수 $f$는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (2)에서 $a_n = 2^{-n}$인 계단 모양 함수입니다. $x < y$이면 $\nu(x) \le \nu(y)$입니다. 그렇지 않으면 [[order-properties-of-reals]]의 (1)의 (iii)과 (10)에 의해 정수로서 $\nu(y) < \nu(x)$이고, [[prime-number]]의 (Z1)에 의해 $\nu(y) + 1 \le \nu(x) \le x < y$가 되어 $y < \nu(y) + 1$과 어긋납니다. 따라서 [[real-power]]의 (6)의 (i)에 의해 $2^{-\nu(y)} \le 2^{-\nu(x)}$이므로 $f$는 단조감소이고 값이 양수입니다. 그 (2)의 (ii)와 [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)($r = 1/2$, [[real-power]]의 (2)로 $2^{-n} = (1/2)^n$)에 의해 $\int_1^\infty f = \sum_{n=1}^{\infty} 2^{-n} = 1$이므로 왼쪽 부등식은 $1 \le 1$입니다. 오른쪽은 $1 \le \tfrac12 + 1$입니다.
:::
