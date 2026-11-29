---
title: 조건수렴하는 이상적분의 예
title_en: Examples of Conditionally Convergent Improper Integrals
aliases: [계단 모양 함수와 급수, 물결 함수의 이상적분, conditionally convergent improper integral examples]
kind: proposition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 자연수 n 마다 n 부터 n + 1 까지 적분가능한 함수의 1 부터 m + 1 까지의 적분은 조각 적분의 급수의 부분합이다. 이것으로 n 이상 n + 1 미만에서 a_n 인 계단 모양 함수의 이상적분이 a_n 의 급수와 함께 수렴하고 같은 값을 갖는다는 것을 보이고, 교대 조화급수의 계단 모양 함수가 ln 2 로 조건수렴한다는 것과, 부호가 번갈아 바뀌는 연속인 물결 함수를 x 로 나눈 것이 조건수렴한다는 것을 증명한다.
requires: [even-and-odd, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, interval, unbounded-interval-notation, real-valued-function, sequence, sequence-diverges-to-infinity, series-and-partial-sums, terms-of-convergent-series-tend-to-zero, absolute-convergence, harmonic-series-diverges, logarithm-power-series, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, derivative-and-monotonicity, continuously-differentiable, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, changing-finitely-many-values, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity, improper-integral, improper-integral-of-nonnegative-function, absolute-convergence-of-improper-integrals, dirichlet-test-for-improper-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절, Example 5.5.12 (p.220–222); 5.5.1 소절 Proposition 5.5.13 의 증명 (p.222); 5.5.2 소절 연습문제 5.5.4, 5.5.11 (p.224–225); 5.4.3 소절 연습문제 5.4.4 (p.212)
    checked: original
    note: "출처의 Example 5.5.12(p.220–222)는 sinc 의 이상적분이 수렴하고 그 절댓값의 이상적분이 ∞ 라고 적으며, 앞의 것을 교대 조화급수의 연속판, 절댓값의 것을 조화급수에 견준다. 이 항목은 sin 을 쓰지 않고 그 견줌을 진술로 만든다: (3)은 교대 조화급수 그 자체를 계단 모양 함수로 옮긴 것이고, (4)의 (iv)는 [n, n + 1] 마다 적분의 부호가 번갈아 바뀌는 연속함수를 x 로 나눈 것이며 절대수렴하지 않음을 조화급수와의 비교로 보이는 것은 연습문제 5.5.4(p.224, |sinc| 의 이상적분이 ∞)와 같은 발상이다. 연습문제 5.5.11(p.225)은 자연수 n 까지의 적분의 수열은 수렴하지만 이상적분은 수렴하지 않는 함수를 [n, n + 1] 을 반씩 양과 음으로 나누어 만들라고 하고, (4)의 (iii)과 반례 '홀수까지의 적분만 보면 0 인 물결 함수'는 같은 발상이다(여기서는 조각마다 부호를 번갈아 바꾸고 홀수까지의 적분을 본다). 출처의 Proposition 5.5.13(적분 판정)의 증명(p.222)은 정수 ℓ < m 에서 ∫_ℓ^m f 를 [n, n + 1] 위의 적분들의 합으로 쓰고, (1)의 (i)은 그것을 칸마다 적분가능한 일반 함수에 대해 진술로 둔 것이다. (3)의 값 ln 2 는 연습문제 5.4.4(p.212)가 ln(1 + x) 의 급수 전개 끝에 구하라고 하는 교대 조화급수의 합이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Example 3.4.13, trench_real_analysis.tex:11645–11704; 소절 'Conditional Convergence' 와 Example 3.4.14, tex:11731–11781; 4.5 Power Series, Example 4.5.16, tex:19550–19564"
    checked: original
    note: "출처의 Example 3.4.13(tex:11645–11704)은 |sin x|/x 의 [1, kπ] 위의 적분을 조각 [jπ, (j + 1)π] 마다 1/((j + 1)π) 와 ∫|sin x| = 2 로 아래에서 어림해 조화급수의 부분합으로 누르고 ∞ 로 발산한다고 보인다. (4)의 (iv)에서 |w|/x 의 이상적분이 발산함을 보이는 것은 같은 방법이다. Example 3.4.14(tex:11749–11781)는 0 < p ≤ 1 에서 sin x/x^p 의 이상적분이 조건수렴한다는 것을 부분적분으로 보이고, (4)의 (iv)는 같은 결론을 물결 함수와 디리클레 판정법으로 얻는다. 'Conditional Convergence' 소절(tex:11731–11747)은 끝 가까이의 어떤 부분구간에서 부호가 바뀌지 않는(nonoscillatory) 함수에서는 수렴과 절대수렴이 같다고 적고, 수렴하지만 절대수렴하지 않는 예로 끝 가까이의 모든 부분구간에서 부호가 바뀌는(oscillatory) 함수를 든다. (3)과 (4)의 함수는 모두 끝 가까이의 모든 부분구간에서 부호가 바뀐다. Example 4.5.16(tex:19550–19564)은 log(1 + x) 의 멱급수와 아벨 정리로 교대 조화급수의 합이 log 2 라는 것을 얻고, (3)의 값이 그 합이다. 그 예의 마지막 식은 log 2 = Σ_{n=0}^∞ (−1)^{n+1}/(n + 1) 로 적혀 있는데, 바로 앞의 log(1 + x) 의 전개(계수 (−1)^n)에 x = 1 을 넣으면 지수는 n 이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
유계가 아닌 구간의 기호 $[1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능과 이상적분, 구간의 끝에서 수렴한다는 것은 [[improper-integral|이상적분]]의 것이며, 이상적분의 절대수렴과 조건수렴은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 것이다. 부분합 수열과 급수의 수렴·합은 [[series-and-partial-sums]]의 것이고, 급수의 절대수렴과 조건수렴은 [[absolute-convergence|절대수렴]]의 것이다. 아래에서 $J = [1, \infty)$이다.

**정수 부분.** $J$의 원소 $x$마다 [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $k - 1 \le x < k$인 정수 $k$가 정확히 하나 있고, $1 \le x$이므로 $n = k - 1$은 자연수이다. 이 $n$을 $\nu(x)$로 쓴다. 곧 $\nu(x)$는 $\nu(x) \le x < \nu(x) + 1$인 하나뿐인 자연수이다.

1. (조각마다 적분가능한 함수) $f : J \to \mathbb{R}$가 모든 자연수 $n$에서 $[n, n + 1]$ 위에서 적분가능하다고 하자. $c_n = \int_n^{n+1} f$로 정한 수열 $(c_n)$의 부분합 수열을 $(s_n)$이라 하자.
   - (i) $f$는 $J$에서 국소 적분가능하고, 모든 자연수 $m$에서 $\int_1^{m+1} f = s_m$이다.
   - (ii) $\int_1^\infty f$가 수렴하면 $(c_n)$의 급수가 수렴하고, 그 합은 $\int_1^\infty f$이다.
2. (계단 모양 함수와 급수) 수열 $(a_n)$에 대하여 $f(x) = a_{\nu(x)}$로 정한 $f : J \to \mathbb{R}$를 이 항목에서 $(a_n)$의 계단 모양 함수라 부른다(이 항목 안의 이름이고, 르베그 적분과 측도론 강의의 '계단함수'와 다른 말이다). $(a_n)$의 부분합 수열을 $(s_n)$이라 하고 $s_0 = 0$으로 둔다.
   - (i) 모든 자연수 $n$에서 $f$는 $[n, n + 1]$ 위에서 적분가능하고 $\int_n^{n+1} f = a_n$이다. 자연수 $m$과 $m \le x \le m + 1$인 실수 $x$에서 $\int_1^x f = s_{m-1} + (x - m)\,a_m$이다.
   - (ii) $\int_1^\infty f$가 수렴하는 것은 정확히 $(a_n)$의 급수가 수렴할 때이고, 그때 $\int_1^\infty f$는 그 급수의 합과 같다.
   - (iii) $|f|$는 $(|a_n|)$의 계단 모양 함수이다. 따라서 $f$의 이상적분이 절대수렴하는 것은 정확히 $(a_n)$의 급수가 절대수렴할 때이고, 조건수렴하는 것은 정확히 $(a_n)$의 급수가 조건수렴할 때이다.
3. (교대 조화급수의 계단 모양 함수) $a_n = (-1)^{n+1} n^{-1}$의 계단 모양 함수 $f$에 대하여 $\int_1^\infty f = \ln 2$이고, 이 이상적분은 조건수렴한다.
4. (물결 함수) $x \in J$에서 $n = \nu(x)$로 두고 $w(x) = (-1)^n (x - n)(n + 1 - x)$로 정한 $w : J \to \mathbb{R}$를 생각하자.
   - (i) $w$는 연속함수이다. 모든 자연수 $n$과 $[n, n + 1]$의 모든 원소 $x$에서 $w(x) = (-1)^n (x - n)(n + 1 - x)$이고, $\int_n^{n+1} w = (-1)^n/6$이다.
   - (ii) $W(x) = \int_1^x w$로 두면, 자연수 $m$이 홀수이면 $W(m) = 0$, 짝수이면 $W(m) = -1/6$이고, $J$의 모든 원소 $x$에서 $-1/6 \le W(x) \le 0$이다.
   - (iii) $\int_1^\infty w$는 수렴하지 않는다. 그러나 $x_k = 2k - 1$로 둔 수열 $(x_k)$는 $\infty$로 발산하고 모든 자연수 $k$에서 $\int_1^{x_k} w = 0$이다.
   - (iv) $\int_1^\infty w(x)\,x^{-1}\,dx$는 조건수렴한다.
:::

:::english
The unbounded-interval notation $[1, \infty)$ is as in [[unbounded-interval-notation]]; local integrability, improper integrals and converging at an end of an interval are as in [[improper-integral]]; absolute and conditional convergence of improper integrals are as in [[absolute-convergence-of-improper-integrals]]. Sequences of partial sums and convergence and sums of series are as in [[series-and-partial-sums]], and absolute and conditional convergence of series are as in [[absolute-convergence]]. Below, $J = [1, \infty)$.

**Integer part.** For each element $x$ of $J$, by (4) of [[archimedean-property]] there is exactly one integer $k$ with $k - 1 \le x < k$, and since $1 \le x$, $n = k - 1$ is a natural number. We write $\nu(x)$ for this $n$; that is, $\nu(x)$ is the unique natural number with $\nu(x) \le x < \nu(x) + 1$.

1. (Functions integrable on each piece) Let $f : J \to \mathbb{R}$ be integrable on $[n, n + 1]$ for every natural number $n$. Let $(s_n)$ be the sequence of partial sums of the sequence $(c_n)$ defined by $c_n = \int_n^{n+1} f$.
   - (i) $f$ is locally integrable on $J$, and $\int_1^{m+1} f = s_m$ for every natural number $m$.
   - (ii) If $\int_1^\infty f$ converges, then the series of $(c_n)$ converges and its sum is $\int_1^\infty f$.
2. (Staircase functions and series) For a sequence $(a_n)$, we call $f : J \to \mathbb{R}$ defined by $f(x) = a_{\nu(x)}$ the staircase function of $(a_n)$ in this entry (a local name, different from the step functions of the Lebesgue integration course). Let $(s_n)$ be the sequence of partial sums of $(a_n)$ and put $s_0 = 0$.
   - (i) For every natural number $n$, $f$ is integrable on $[n, n + 1]$ and $\int_n^{n+1} f = a_n$. For a natural number $m$ and a real $x$ with $m \le x \le m + 1$, $\int_1^x f = s_{m-1} + (x - m)\,a_m$.
   - (ii) $\int_1^\infty f$ converges exactly when the series of $(a_n)$ converges, and then $\int_1^\infty f$ equals the sum of that series.
   - (iii) $|f|$ is the staircase function of $(|a_n|)$. Hence the improper integral of $f$ converges absolutely exactly when the series of $(a_n)$ converges absolutely, and converges conditionally exactly when the series of $(a_n)$ converges conditionally.
3. (The staircase function of the alternating harmonic series) For the staircase function $f$ of $a_n = (-1)^{n+1} n^{-1}$, $\int_1^\infty f = \ln 2$, and this improper integral converges conditionally.
4. (A wave function) For $x \in J$ put $n = \nu(x)$ and consider $w : J \to \mathbb{R}$ defined by $w(x) = (-1)^n (x - n)(n + 1 - x)$.
   - (i) $w$ is continuous. For every natural number $n$ and every element $x$ of $[n, n + 1]$, $w(x) = (-1)^n (x - n)(n + 1 - x)$, and $\int_n^{n+1} w = (-1)^n/6$.
   - (ii) With $W(x) = \int_1^x w$, we have $W(m) = 0$ for odd natural $m$ and $W(m) = -1/6$ for even natural $m$, and $-1/6 \le W(x) \le 0$ for every element $x$ of $J$.
   - (iii) $\int_1^\infty w$ does not converge. However, the sequence $(x_k)$ with $x_k = 2k - 1$ diverges to $\infty$ and $\int_1^{x_k} w = 0$ for every natural number $k$.
   - (iv) $\int_1^\infty w(x)\,x^{-1}\,dx$ converges conditionally.
:::

## 직관

조건수렴하는 급수의 대표는 교대 조화급수 $1 - \tfrac12 + \tfrac13 - \cdots$입니다. 그 항을 길이 $1$인 칸마다 높이로 세우면 계단 모양 함수가 되고, 칸 하나의 넓이가 항 하나이므로 $1$부터 $m + 1$까지의 적분은 부분합입니다. 그래서 급수가 조건수렴하면 계단 모양 함수의 이상적분도 조건수렴합니다((2), (3)). 비유가 맞지 않는 곳은, 이상적분은 칸의 경계에서만이 아니라 칸 안의 모든 $x$에서 $\int_1^x f$를 봐야 한다는 것입니다. 칸 안에서는 $\int_1^x f$가 두 부분합 사이를 곧게 지나가므로, 항이 $0$으로 가면 이것이 문제가 되지 않습니다.

물결 함수 $w$는 칸마다 위아래로 볼록한 포물선 조각이고, 칸의 넓이가 번갈아 $-1/6$, $1/6$입니다. 그래서 $\int_1^x w$는 $-1/6$과 $0$ 사이를 오가며 수렴하지 않지만 유계이고, 줄어드는 $x^{-1}$을 곱하면 디리클레 판정법에 의해 수렴합니다. 절댓값을 취하면 칸마다 넓이가 대략 $1/(6n)$이 되어 조화급수처럼 커집니다.

## 증명

:::idea
조각 $[n, n + 1]$마다의 적분을 급수의 항으로 보면, 자연수까지의 적분은 부분합이다. 계단 모양 함수에서는 조각 안의 적분이 직선이므로 그 사이의 $x$도 다룰 수 있고, 물결 함수에서는 조각마다 부호가 일정해 $W$가 두 값 사이에 갇힌다.
:::

:::hint
(1)의 (i)은 $m$에 대한 귀납법과 적분의 구간 덧셈으로, (ii)는 $m + 1$이 $\infty$로 발산하는 수열이라는 것과 함수의 극한을 수열로 보는 정리로 보입니다.
:::

:::hint
(4)의 (iii)에서 $\int_1^\infty w$가 수렴한다면 (1)의 (ii)에 의해 항이 $\pm 1/6$인 급수가 수렴해야 합니다.
:::

:::proof
"이상적분 (2)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "구간 덧셈 (1)"은 [[additivity-of-the-integral|적분의 구간 덧셈]]의 번호, "부분합 (5)"는 [[series-and-partial-sums]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호이다. 자연수의 순서에 관한 (Z1)은 [[prime-number]]의 진술에서 받아들인 것이다.

**1의 증명.** (i) 자연수 $m$에 대하여 "$f$는 $[1, m + 1]$에서 적분가능하고 $\int_1^{m+1} f = s_m$"을 귀납법으로 보인다. $m = 1$이면 가정과 $s_1 = c_1$에서 성립한다. $m$에서 성립하면 $f$는 $[1, m + 1]$과 $[m + 1, m + 2]$에서 적분가능하므로 구간 덧셈 (1)과 (5)에 의해 $[1, m + 2]$에서 적분가능하고 $\int_1^{m+2} f = s_m + c_{m+1} = s_{m+1}$이다. 이제 $c < d$인 $J$의 원소 $c$, $d$를 잡자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $d < N$인 자연수 $N$이 있고, $1 \le c < d < N$이므로 (Z1)에 의해 $2 \le N$이며 $N - 1$은 자연수이다. $[c, d] \subseteq [1, N]$이고 $f$는 $[1, N] = [1, (N - 1) + 1]$에서 적분가능하므로 구간 덧셈 (2)와 (5)에 의해 $[c, d]$에서 적분가능하다. 곧 $f$는 국소 적분가능하다.

(ii) $F(x) = \int_1^x f$로 두고 $I = \int_1^\infty f$라 하자. 이상적분 (2)의 (ii)에 의해 $F$는 $\infty$에서 $I$로 수렴한다. $y_m = m + 1$로 둔 수열은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)와 (8)에 의해 $\infty$로 발산하고 항이 $J$에 속하므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 뜻으로 자리 $\infty$로 간다. 같은 항목의 (7)에 의해 $(F(m + 1)) = (s_m)$은 $I$로 수렴한다.

**2의 증명.** (i) 자연수 $n$과 $n \le x < n + 1$인 $x$에서 $\nu(x) = n$이므로(유일성) $f(x) = a_n$이다. $[n, n + 1]$로 제한한 $f$는 값이 $a_n$인 상수함수와 $n + 1$ 한 점에서만 다를 수 있으므로, [[oriented-integral]]의 (4)와 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)에 의해 적분가능하고 $\int_n^{n+1} f = a_n$이다. 같은 이유로 $m < x \le m + 1$이면 $[m, x]$ 위에서 $f$는 $a_m$과 $x$ 한 점에서만 다를 수 있으므로 $\int_m^x f = a_m(x - m)$이고, $x = m$이면 두 쪽이 모두 $0$이다. (1)의 (i)에 의해 $\int_1^m f = s_{m-1}$이고($m = 1$이면 [[oriented-integral]]의 정의에 의해 $0 = s_0$), [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $\int_1^x f = \int_1^m f + \int_m^x f = s_{m-1} + (x - m)a_m$이다.

(ii) 수렴하면 (1)의 (ii)를 $c_n = a_n$에 쓴다. 거꾸로 $(a_n)$의 급수가 $S$로 수렴한다고 하자. [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)에 의해 $(a_n)$은 $0$으로 수렴한다. 양수 $\varepsilon$에 대하여 자연수 $N$이 있어 $N$ 이상인 모든 $k$에서 $|s_k - S| < \varepsilon/2$이고 $|a_k| < \varepsilon/2$이다(두 수렴의 번호 가운데 큰 것). $r = N + 1$로 두고 $r \le x$인 $x \in J$를 잡아 $m = \nu(x)$라 하면 $N + 1 \le x < m + 1$이므로 순서 성질 (10)과 (Z1)에 의해 $N + 1 \le m$, 곧 $N \le m - 1$이다. (i)과 [[triangle-inequality|삼각부등식]]의 (1), $0 \le x - m < 1$에 의해
$$
\begin{aligned}
\Bigl|\int_1^x f - S\Bigr| &\le |s_{m-1} - S| \\
&\quad + (x - m)\,|a_m| \\
&< \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. 곧 $\int_1^x f$는 $J$의 오른쪽 끝에서 $S$로 수렴하고 $\int_1^\infty f = S$이다.

(iii) 모든 $x \in J$에서 $|f|(x) = |a_{\nu(x)}|$이므로 $|f|$는 $(|a_n|)$의 계단 모양 함수이다. (ii)를 $(|a_n|)$에 쓰면 $|f|$의 이상적분이 수렴하는 것은 정확히 $(|a_n|)$의 급수가 수렴할 때, 곧 [[absolute-convergence|절대수렴]]의 뜻으로 $(a_n)$의 급수가 절대수렴할 때이다. 이것과 (ii)를 함께 쓰면 조건수렴의 경우도 나온다.

**3의 증명.** [[logarithm-power-series|로그함수의 멱급수]]의 (2)에 의해 $(a_n)$의 급수는 $\ln 2$로 수렴한다. $|a_n| = n^{-1}$이므로 $(|a_n|)$의 급수는 [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 의해 발산한다. 따라서 $(a_n)$의 급수는 조건수렴하고, (2)의 (ii), (iii)에 의해 $\int_1^\infty f = \ln 2$이며 이 이상적분은 조건수렴한다.

**4의 증명.** (i) 자연수 $n$에 대하여 $\varphi_n(x) = (-1)^n (x - n)(n + 1 - x)$로 정한 $\varphi_n : \mathbb{R} \to \mathbb{R}$는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이다. $n \le x < n + 1$이면 $\nu(x) = n$이어서 $w(x) = \varphi_n(x)$이고, $x = n + 1$이면 $\nu(x) = n + 1$이어서 $w(n + 1) = (-1)^{n+1} \cdot 0 \cdot 1 = 0 = \varphi_n(n + 1)$이다. 곧 $[n, n + 1]$ 위에서 $w = \varphi_n$이다.

연속: $n < x_0 < n + 1$이면 $\delta_0 = \min\{x_0 - n, n + 1 - x_0\}$에 대하여 $|x - x_0| < \delta_0$인 $x$는 $(n, n + 1)$에 들고 거기서 $w = \varphi_n$이므로, [[continuous-function]]의 (5), (6)에 의해 $w$는 $x_0$에서 연속이다. 자연수 $n$에서는 $w(n) = 0$이다. $x \in J$이고 $|x - n| < 1$이면, $n \le x$일 때 $x \in [n, n + 1)$이고 $0 < n + 1 - x \le 1$이므로 $|w(x)| = (x - n)(n + 1 - x) \le x - n$이며, $x < n$일 때 $n - 1 < x < n$(그래서 $2 \le n$)이고 $w(x) = \varphi_{n-1}(x)$에서 $0 < x - n + 1 < 1$이므로 $|w(x)| \le n - x$이다. 어느 경우든 $|w(x) - w(n)| \le |x - n|$이므로, 양수 $\varepsilon$에 $\delta = \min\{\varepsilon, 1\}$을 잡으면 $|x - n| < \delta$인 $x \in J$에서 $|w(x) - w(n)| < \varepsilon$이다. 따라서 $w$는 연속함수이다.

적분: $H_n(x) = (-1)^n\bigl(2^{-1}(x - n)^2 - 3^{-1}(x - n)^3\bigr)$은 [[derivative]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $H_n'(x) = (-1)^n\bigl((x - n) - (x - n)^2\bigr) = \varphi_n(x)$이다. [[oriented-integral]]의 (5)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_n^{n+1} w = H_n(n + 1) - H_n(n) = (-1)^n(2^{-1} - 3^{-1}) = (-1)^n/6$이다.

(ii) (1)의 (i)을 $c_n = (-1)^n/6$에 쓰면 $W(m + 1) = s_m$이다. $s_1 = -1/6$이고 $s_{m+1} = s_m + (-1)^{m+1}/6$이므로, 귀납법으로 $m$이 홀수이면 $s_m = -1/6$, 짝수이면 $s_m = 0$이다([[even-and-odd]]). 따라서 $m \ge 2$에서 $W(m) = s_{m-1}$은 $m$이 짝수이면 $-1/6$, 홀수이면 $0$이고, $W(1) = 0$이다. 이제 $x \in J$를 잡고 $m = \nu(x)$라 하자. $m$이 홀수이면 $[m, m + 1]$ 위에서 $w = \varphi_m \le 0$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해 $\int_m^x w \le 0$이고 $\int_x^{m+1} w \le 0$이며, 미적분의 기본정리 (둘째 꼴)의 (1)에 의해 $-1/6 = W(m + 1) \le W(x) \le W(m) = 0$이다. $m$이 짝수이면 $0 \le w$이고 같은 꼴로 $-1/6 = W(m) \le W(x) \le W(m + 1) = 0$이다.

(iii) $\int_1^\infty w$가 수렴한다면 (1)의 (ii)에 의해 항이 $(-1)^n/6$인 급수가 수렴하고, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)에 의해 항은 $0$으로 수렴해야 한다. 그런데 모든 $n$에서 $|(-1)^n/6 - 0| = 1/6$이므로 $\varepsilon = 1/6$에서 수렴의 정의가 깨진다. 따라서 $\int_1^\infty w$는 수렴하지 않는다. $x_k = 2k - 1$은 홀수인 자연수이므로 (ii)에 의해 $\int_1^{x_k} w = 0$이다. $k \le 2k - 1$이므로 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)와 (8)에 의해 $(x_k)$는 $\infty$로 발산한다.

(iv) 수렴: $w$는 연속이고 (ii)에 의해 $|W(x)| \le 1/6$이다. $g(x) = x^{-1}$로 정한 $g : J \to \mathbb{R}$는 [[continuously-differentiable]]의 (4), (6)에 의해 연속미분가능하고 $g'(x) = -x^{-2} < 0$이므로 단조감소이며([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)), [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)와 이상적분 (2)의 (ii)에 의해 $J$의 오른쪽 끝에서 $0$으로 수렴한다. [[dirichlet-test-for-improper-integrals|이상적분의 디리클레 판정법]]의 (2)에 의해 $\int_1^\infty w(x)\,x^{-1}\,dx$는 수렴한다.

절대수렴하지 않음: $h(x) = |w(x)|\,x^{-1}$은 연속이므로 모든 $[n, n + 1]$에서 적분가능하다. $d_n = \int_n^{n+1} h$로 두자. $[n, n + 1]$ 위에서 $w$의 부호는 $(-1)^n$으로 일정하므로 $|w| = (-1)^n w$이고, [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\int_n^{n+1} |w| = (-1)^n (-1)^n/6 = 1/6$이다. $n \le x \le n + 1$이면 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $(n + 1)^{-1} \le x^{-1}$이므로 $(n + 1)^{-1}|w(x)| \le h(x)$이고, 적분의 단조성 (6)의 (i)과 선형성 (6)에 의해 $e_n = 6^{-1}(n + 1)^{-1} \le d_n$이다. $(t_n)$을 조화급수의 부분합 수열이라 하면 $v_m = 6^{-1}(t_{m+1} - 1)$은 $v_1 = 6^{-1} \cdot 2^{-1} = e_1$이고 $v_{m+1} - v_m = 6^{-1}(m + 2)^{-1} = e_{m+1}$이므로 부분합 (1)에 의해 $(e_n)$의 부분합 수열이다. 부분합 (5)와 (1)의 (i)에 의해 $\int_1^{m+1} h \ge v_m$이다. [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 $(t_m)$은 위로 유계가 아니므로 $(v_m)$도 그렇고, $\{\int_1^x h : x \in J\}$는 위로 유계가 아니다. $0 \le h$이므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $h$의 이상적분은 $\infty$로 발산한다. 곧 $\int_1^\infty w(x)\,x^{-1}\,dx$는 절대수렴하지 않고, 조건수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[물결 함수의 둘째 칸의 가운데까지]
(4)의 $W$를 $x = 5/2$에서 구합니다. $\nu(5/2) = 2$이고 (4)의 (ii)에 의해 $W(2) = -1/6$입니다. 증명의 $H_2$로 $\int_2^{5/2} w = H_2(5/2) - H_2(2) = 2^{-1} \cdot 4^{-1} - 3^{-1} \cdot 8^{-1} = 1/8 - 1/24 = 1/12$이므로
$$
W(5/2) = -\frac{1}{6} + \frac{1}{12} = -\frac{1}{12}
$$
입니다. $-1/6$과 $0$ 사이에 있다는 (ii)와 맞습니다. $w$는 $[2, 3]$ 위에서 $0$ 이상이므로 $W$는 이 칸에서 $-1/6$에서 $0$으로 올라가고, 칸의 가운데에서 그 절반만큼 올라와 있습니다.
:::

:::counterexample[홀수까지의 적분만 보면 0 인 물결 함수]
[[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (3)은 끝 가까이에서 $0$ 이상인 함수에 대하여, 끝으로 가는 수열 하나에서 $\int_a^{x_n} f$가 수렴하면 이상적분도 수렴한다고 말합니다. 물결 함수 $w$는 $[n, n + 1]$마다 부호가 바뀌므로 $J$의 어느 점 이후에서도 $0$ 이상이 아니고, (4)의 (iii)에 의해 $\infty$로 발산하는 수열 $x_k = 2k - 1$에서 $\int_1^{x_k} w = 0$은 $0$으로 수렴하지만 $\int_1^\infty w$는 수렴하지 않습니다. "$0$ 이상"이라는 가정을 빼면 그 (3)이 성립하지 않습니다.
:::

## 확인 질문

:::check[n 이상 n + 1 미만에서 값이 (−1)^(n+1)/n² 인 계단 모양 함수의 1 부터 무한대까지의 이상적분은 조건수렴하는가?]
조건수렴하지 않고 절대수렴합니다. 절댓값의 수열 $(n^{-2})$의 급수는 [[comparison-test|비교 판정법]]의 (6)에 의해 수렴하므로 $(a_n)$의 급수는 절대수렴하고, (2)의 (iii)에 의해 이 이상적분도 절대수렴합니다.
:::

:::check[n 이상 n + 1 미만에서 값이 1/n 인 계단 모양 함수의 1 부터 무한대까지의 이상적분은 어떻게 되는가?]
$\infty$로 발산합니다. 조화급수는 발산하므로([[harmonic-series-diverges|조화급수의 발산]]의 (2)) (2)의 (ii)에 의해 이상적분은 수렴하지 않고, 이 계단 모양 함수는 $0$ 이상이므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\infty$로 발산합니다.
:::
