---
title: 평균제곱 수렴
title_en: Mean-Square Convergence of Fourier Series
aliases: [푸리에 급수의 평균제곱 수렴, L² 수렴, 푸리에 급수의 L² 수렴, mean-square convergence, L2 convergence of Fourier series]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 에 대하여 모든 ε > 0 에 N₀ 이 있어 N ≥ N₀ 이면 L² 반노름 ‖f(x) − s_N(f; x)‖₂ 와 |f(x) − s_N(f; x)| 의 평균이 ε 보다 작다. 연속 주기함수로의 평균제곱 근사, 삼각다항식으로의 고른 근사, 부분합의 최선 근사를 잇는다."
requires: [order-properties-of-reals, absolute-value, modulus-of-complex-number, sequence, limit-of-sequence, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, cauchy-schwarz-for-integrals, best-approximation-by-fourier-partial-sums, density-of-trigonometric-polynomials, approximation-by-continuous-periodic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.6소절 Parseval's theorem, Theorem 11.8.13 과 그 증명 (pp.203–204); 11.8.2소절 Fourier series, Example 11.8.3 뒤 문단 (p.195)"
    checked: original
    note: "Theorem 11.8.13 (p.204)의 첫 주장 lim_{N→∞} ‖f − s_N(f)‖₂² = lim_{N→∞} (1/2π)∫_{−π}^{π} |f(x) − s_N(f; x)|² dx = 0 이 (1)과 같은 내용이다(출처의 증명은 ‖f − s_N(f)‖₂ ≤ 3ε 을 보인다). 이 항목은 극한 대신 ε 과 N₀ 의 꼴로 적고, (2)는 이 항목이 더했다. 11.8.6소절 첫 문장(p.203)은 이것을 'convergence always happens in the L² sense' 라고 적는다. 출처의 증명(p.204)은 Exercise 11.8.4 로 ‖f − h‖₂ < ε 인 연속인 h 를 잡고, Exercise 11.7.8 (p.190, Stone–Weierstrass 의 절)로 |h − P| < ε 인 삼각다항식 P 를 잡은 뒤, Theorem 11.8.8 로 ‖h − s_N(h)‖₂ ≤ ‖h − P‖₂ 를, 베셀로 가는 부등식으로 ‖s_N(h) − s_N(f)‖₂ ≤ ‖h − f‖₂ 를 얻어 세 항의 삼각부등식으로 3ε 을 얻는다. 이 항목의 증명은 최선 근사를 f 에 바로 써서 ‖f − s_N(f)‖₂ ≤ ‖f − P‖₂ 로 두 항만 어림하며, h 의 부분합을 거치지 않는다. 삼각다항식 P 는 Stone–Weierstrass 대신 페예르 정리에서 얻는다. 반례 '계단함수 h 의 0 에서의 부분합'의 s_N(h; 0) = 0 은 Example 11.8.3 뒤 문단(p.195)이 적는 것과 같고, 그 h 는 Example 11.8.3 의 계단함수와 π 의 홀수배에서만 다르다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 실수 꼴 (4)의 정규화(복소 a, b 에서도)와 계단함수의 π²/8 을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. L² 반노름 $\|f\|_2$와 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다. 복소수의 절댓값은 [[modulus-of-complex-number]]의 것이고, 실수열과 그 수렴은 [[sequence]], [[limit-of-sequence]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (평균제곱 수렴) 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어, $N \ge N_0$인 모든 정수 $N$에서
   $$
   \|f(x) - s_N(f; x)\|_2 < \varepsilon
   $$
   이다. 곧 자연수 $j$에서의 값이 $\|f(x) - s_{j-1}(f; x)\|_2$인 실수열은 $0$으로 수렴한다.
2. (평균 거리) (1)의 $\varepsilon$과 $N_0$에 대하여, $N \ge N_0$인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - s_N(f; x)|\,dx \\
   &\quad < \varepsilon
   \end{aligned}
   $$
   이다.
:::

:::english
Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series. The L² seminorm $\|f\|_2$ and the convention of writing an expression for values inside it are those of the entry on the integral inner product. The modulus of a complex number is that of the corresponding entry, and real sequences and their convergence are those of the entries on sequences and limits of sequences.

Let $f$ be an integrable $2\pi$-periodic function. The following hold.

1. (Mean-square convergence) For every positive real number $\varepsilon$ there is a nonnegative integer $N_0$ such that for every integer $N \ge N_0$,
   $$
   \|f(x) - s_N(f; x)\|_2 < \varepsilon.
   $$
   That is, the real sequence whose value at a natural number $j$ is $\|f(x) - s_{j-1}(f; x)\|_2$ converges to $0$.
2. (Mean distance) For the $\varepsilon$ and $N_0$ of (1), for every integer $N \ge N_0$,
   $$
   \begin{aligned}
   &\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - s_N(f; x)|\,dx \\
   &\quad < \varepsilon.
   \end{aligned}
   $$
:::

## 직관

부분합 $s_N(f; x)$가 $f$에 가까워지는지를 재는 방법은 여럿입니다. 이 정리는 적분으로 잰 거리 $\|f(x) - s_N(f; x)\|_2$로는 적분가능한 모든 주기함수에서 가까워진다는 것입니다. 점마다의 수렴과 달리 $f$에 연속성이나 매끄러움을 요구하지 않습니다. 그 대신 이 정리로는 어느 한 점에서 $s_N(f; x)$가 $f(x)$로 가는지 알 수 없습니다(아래 반례).

증명은 세 단계를 잇습니다. 먼저 $f$를 연속인 주기함수 $g$로 L² 반노름에서 가깝게 바꾸고([[approximation-by-continuous-periodic-functions|연속 주기함수로 평균제곱 근사]]), 연속인 $g$를 삼각다항식 $P$로 모든 점에서 가깝게 바꿉니다([[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]). 그러면 $f$와 $P$가 L² 반노름에서 가깝습니다. 마지막으로 [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]에 의해, $P$의 차수 이상인 $N$에서는 $s_N(f; x)$가 차수가 $N$ 이하인 삼각다항식 가운데 $f$에 가장 가까우므로 $P$보다 멀 수 없습니다. 한 번 $\varepsilon$ 안에 들어오면 그 뒤로는 거리가 커지지 않습니다.

## 증명

:::idea
$\|f - g\|_2 < \varepsilon/2$인 연속인 주기함수 $g$와, 모든 점에서 $|g - P| < \varepsilon/4$인 삼각다항식 $P$를 잡는다. $P$의 차수 $M$ 이상인 $N$에서 최선 근사에 의해 $\|f(x) - s_N(f; x)\|_2 \le \|f - P\|_2 \le \|f - g\|_2 + \|g - P\|_2 < \varepsilon$이다.
:::

:::proof
**(1)** $\varepsilon > 0$이라 하자. [[approximation-by-continuous-periodic-functions|연속 주기함수로 평균제곱 근사]]의 (1), (2)를 $\varepsilon/2$에 쓰면, 연속인 $2\pi$-주기함수이고 적분가능한 $2\pi$-주기함수인 $g$가 있어 $\|f - g\|_2 < \varepsilon/2$이다. [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)의 마지막 문장을 $g$와 $\varepsilon/4$에 쓰면, 모든 실수 $x$에서 $|g(x) - P(x)| < \varepsilon/4$인 삼각다항식 $P$가 있다. [[trigonometric-polynomial|삼각다항식]]의 정의에 의해 $P$는 어떤 $0$ 이상인 정수 $M$에 대하여 차수가 $M$ 이하인 삼각다항식이다. [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $P$는 적분가능한 $2\pi$-주기함수이고, 같은 항목의 (2)에 의해 $g - P$와 $f - P$도 그렇다. [[integral-inner-product|적분 내적]]의 (6)의 (i)을 $g - P$와 $B = \varepsilon/4$에 쓰면 $\|g - P\|_2 \le \varepsilon/4 < \varepsilon/2$이다.

$N_0 = M$으로 두고 $N \ge N_0$인 정수 $N$을 잡자. 삼각다항식의 (1)의 (ii)에 의해 $P$는 차수가 $N$ 이하인 삼각다항식이다. [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (3)과 [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]]의 (2)의 셋째 부등식에 의해
$$
\begin{aligned}
&\|f(x) - s_N(f; x)\|_2 \\
&\quad \le \|f - P\|_2 \\
&\quad \le \|f - g\|_2 + \|g - P\|_2 \\
&\quad < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다.

수열의 꼴: $\varepsilon > 0$에 대하여 위의 $N_0$을 잡고 자연수 $N_0 + 1$을 생각하자. $j \ge N_0 + 1$인 자연수 $j$에서 $j - 1 \ge N_0$이므로 $\|f(x) - s_{j-1}(f; x)\|_2 < \varepsilon$이다. 이 수는 $0$ 이상이므로 [[absolute-value]]의 (1)에 의해 그 절댓값과 같고, [[limit-of-sequence]]의 정의에 의해 그 실수열은 $0$으로 수렴한다.

**(2)** [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 적분가능한 $2\pi$-주기함수이고, 푸리에 계수의 (2)에 의해 $x$에서의 값이 $f(x) - s_N(f; x)$인 함수도 그렇다. 적분의 코시–슈바르츠 부등식의 (3)을 그 함수에 쓰면, $N \ge N_0$에서
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - s_N(f; x)|\,dx \\
&\quad \le \|f(x) - s_N(f; x)\|_2 < \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[삼각다항식의 부분합]
$p$가 차수가 $M$ 이하인 삼각다항식이면 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $N \ge M$인 모든 $N$과 모든 $x$에서 $s_N(p; x) = p(x)$이므로, $\|p(x) - s_N(p; x)\|_2 = 0$입니다([[integral-inner-product|적분 내적]]의 (3)). 그래서 모든 $\varepsilon$에 $N_0 = M$으로 둘 수 있습니다. 증명에서 $f = p$이면 $g$와 $P$를 거치지 않아도 되는 경우입니다.
:::

:::counterexample[계단함수 h 의 0 에서의 부분합]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $h(0) = 1$이고, 같은 번호에 의해 모든 $N$에서 $s_N(h; 0) = 0$입니다. 그래서 $|h(0) - s_N(h; 0)| = 1$이 $N$이 커져도 줄지 않습니다. 그래도 (1)에 의해 $\|h(x) - s_N(h; x)\|_2$는 $0$으로 갑니다. 평균제곱 수렴은 한 점에서의 값이 수렴한다는 것을 주지 않습니다.
:::

## 확인 질문

:::check[N₀ 을 찾은 뒤 N 이 더 커지면 거리가 다시 커질 수 있는가?]
아닙니다. [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (4)에 의해 $N \le M$이면 $\|f(x) - s_M(f; x)\|_2 \le \|f(x) - s_N(f; x)\|_2$입니다. 거리는 $N$에 대하여 커지지 않으므로, (1)처럼 $N_0$ 하나 이상의 모든 $N$에서 $\varepsilon$보다 작다는 것은 $N_0$ 한 곳에서 작다는 것과 같습니다.
:::
