---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.3절 4.3.5소절 Exercises, 연습문제 4.3.104 (p.217) — 문제 '제곱 함수 $q$를 항별로 적분해 얻는 세제곱의 교대 합'과 비슷한 발상(출처는 코사인 급수 $\\frac{1}{2} + \\sum \\frac{1}{n^3}\\cos(nt)$의 원시함수를 항별로 구하게 한다)"
  - ref: lebl-diffyqs
    loc: "4.3절 4.3.5소절 Exercises, 연습문제 4.3.7 (p.215) — 문제 '톱니 모양 함수의 부분합을 $0$에서 미분하기'와 같은 물음(출처는 $\\sum \\frac{(-1)^n}{n}\\sin(nt)$가 모든 곳에서 미분가능한지, 도함수를 항별로 구할 수 있는지 묻는다)"
added: 2026-12-03
---

:::exercise[지수함수 $E$에 파스발 정리 쓰기]
$E$를 [[fourier-coefficients-examples|푸리에 계수의 예]]의 (1)의 함수(값이 $\exp(x)$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장)라 하고, $A = \exp(\pi) + \exp(-\pi)$, $D = \exp(\pi) - \exp(-\pi)$로 두자.

1. $\|E\|_2^2 = AD/(4\pi)$임을 보여라.
2. 모든 정수 $n$에서 $|\hat{E}(n)|^2 = K^2/(1 + n^2)$임을 보여라. 여기서 $K = D/(2\pi)$이다.
3. [[parseval-theorem|파스발 정리]]의 (1)로, 자연수 $k$에서의 값이 $1/(1 + k^2)$인 실수열의 급수가 수렴하고 그 합이 $\frac{1}{2}\bigl(\frac{\pi A}{D} - 1\bigr)$임을 보여라.
:::

:::solution
**1.** 푸리에 계수의 예의 (1)에 의해 $E$는 실숫값이고 $[-\pi, \pi)$에서 $E(x) = \exp(x)$, $E(\pi) = \exp(-\pi)$이다. $E = \iota \circ u$인 실함수 $u$를 잡으면 [[integral-inner-product|적분 내적]]의 (3)에 의해 $\|E\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx$이다. $[-\pi, \pi)$의 $x$에서 [[laws-of-exponential-function|지수함수의 법칙]]의 (1)에 의해 $u(x)^2 = \exp(x)\exp(x) = \exp(2x)$이므로, $u^2$은 $[-\pi, \pi]$에서 $\pi$ 한 점만 빼고 $x$에서의 값이 $\exp(2x)$인 함수와 같다.

$F(x) = \frac{1}{2}\exp(2x)$로 두면 [[chain-rule|연쇄법칙]]의 (2)와 [[exponential-function|지수함수]]의 (3), [[derivative-rules|미분법칙]]의 (1)에 의해 $F'(x) = \exp(2x)$이다. $x$에서의 값이 $\exp(2x)$인 함수는 연속이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} \exp(2x)\,dx \\
&\quad = F(\pi) - F(-\pi) \\
&\quad = \frac{\exp(2\pi) - \exp(-2\pi)}{2}
\end{aligned}
$$
이고, [[changing-finitely-many-values|유한 개의 값 바꾸기]]의 (2)에 의해 $\int_{-\pi}^{\pi} u^2$도 같은 값이다. 지수함수의 (5)에 의해 $\exp(\pi)\exp(-\pi) = 1$이므로 $AD = \exp(\pi)^2 - \exp(-\pi)^2 = \exp(2\pi) - \exp(-2\pi)$이고(지수함수의 법칙의 (1)), 따라서 $\|E\|_2^2 = \frac{1}{2\pi}\cdot\frac{AD}{2} = \frac{AD}{4\pi}$이다.

**2.** 푸리에 계수의 예의 (1)에 의해 $1 - in \ne 0$이고 $\hat{E}(n) = (-1)^n K/(1 - in)$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1), (3), (4)에 의해 $|1 - in|^2 = 1 + n^2$, $|(-1)^n| = 1$이고 $K > 0$이므로
$$
|\hat{E}(n)|^2 = \frac{K^2}{|1 - in|^2} = \frac{K^2}{1 + n^2}
$$
이다.

**3.** 파스발 정리의 (1)에 의해 자연수 $k$에서의 값이 $|\hat{E}(k)|^2 + |\hat{E}(-k)|^2 = 2K^2/(1 + k^2)$인 실수열의 급수는 수렴하고
$$
\frac{AD}{4\pi} = K^2 + \sum_{k=1}^{\infty} \frac{2K^2}{1 + k^2}
$$
이다. $K \ne 0$이므로 [[sum-of-a-series|급수의 합]]의 (3)에 의해 $1/(1 + k^2)$의 급수도 수렴하고
$$
\begin{aligned}
\sum_{k=1}^{\infty} \frac{1}{1 + k^2} &= \frac{1}{2K^2}\Bigl(\frac{AD}{4\pi} - K^2\Bigr) \\
&= \frac{1}{2}\Bigl(\frac{AD}{4\pi} \cdot \frac{4\pi^2}{D^2} - 1\Bigr) \\
&= \frac{1}{2}\Bigl(\frac{\pi A}{D} - 1\Bigr)
\end{aligned}
$$
이다. 이 값은 [[pointwise-convergence-examples|점별 수렴의 예]]의 (4)에서 점별 수렴으로 얻은 값과 같다($\approx 1.0767$).
:::

:::exercise[부분합과의 L² 거리가 $0$이 되는 때]
$f$를 적분가능한 $2\pi$-주기함수, $N$을 $0$ 이상인 정수라 하자.

1. $\|f(x) - s_N(f; x)\|_2 = 0$인 것은 정확히 $|n| > N$인 모든 정수 $n$에서 $\hat{f}(n) = 0$일 때임을 보여라.
2. $f$가 연속이고 $|n| > N$인 모든 정수 $n$에서 $\hat{f}(n) = 0$이면, 모든 실수 $x$에서 $f(x) = s_N(f; x)$임을 보여라.
:::

:::solution
아래에서 "최선 근사"는 [[best-approximation-by-fourier-partial-sums|푸리에 부분합의 최선 근사]]의 번호이고, $0$ 이상인 정수 $M$에 대하여 $R_M = \|f\|_2^2 - \sum_{n=-M}^{M} |\hat{f}(n)|^2$으로 두자. 최선 근사의 (2)에 의해 $R_M = \|f(x) - s_M(f; x)\|_2^2 \ge 0$이다.

**1.** *$\Rightarrow$.* $\|f(x) - s_N(f; x)\|_2 = 0$이라 하자. $M \ge N$이면 최선 근사의 (4)에 의해 $0 \le \|f(x) - s_M(f; x)\|_2 \le 0$이므로 $R_M = 0$이다. $|n_0| > N$인 정수 $n_0$을 잡고 $M = |n_0|$로 두면 $M - 1 \ge N$이므로 $R_{M-1} = R_M = 0$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (1)에 의해
$$
\begin{aligned}
0 &= R_{M-1} - R_M \\
&= |\hat{f}(M)|^2 + |\hat{f}(-M)|^2
\end{aligned}
$$
이고, 두 항은 $0$ 이상이므로 둘 다 $0$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $\hat{f}(M) = \hat{f}(-M) = 0$이고, $n_0$은 $M$이나 $-M$이므로 $\hat{f}(n_0) = 0$이다.

*$\Leftarrow$.* $|n| > N$이면 $\hat{f}(n) = 0$이라 하자. $M \ge N$이면 양쪽 유한 합의 (6)에 의해 $\sum_{n=-M}^{M} |\hat{f}(n)|^2 = \sum_{n=-N}^{N} |\hat{f}(n)|^2$이므로 $R_M = R_N$이다. 양의 실수 $\varepsilon$마다 [[parseval-theorem|파스발 정리]]의 (1)이 주는 $N_0$에 대하여 $M = \max\{N, N_0\}$로 두면 $0 \le R_N = R_M < \varepsilon$이다. 모든 양의 실수 $\varepsilon$에서 $0 \le R_N < \varepsilon$이므로 $R_N = 0$이고, $\|f(x) - s_N(f; x)\|_2 = \sqrt{R_N} = 0$이다.

**2.** 1에 의해 $\|f(x) - s_N(f; x)\|_2 = 0$이다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 연속인 적분가능한 $2\pi$-주기함수이고, $f$도 연속이므로 [[integral-inner-product|적분 내적]]의 (4)의 (iii)에 의해 둘은 같은 함수이다.
:::

:::exercise[고르게 수렴하는 푸리에 급수의 극한]
$f$를 적분가능한 $2\pi$-주기함수라 하고, $f$의 푸리에 급수가 $\mathbb{R}$ 위에서 함수 $G : \mathbb{R} \to \mathbb{C}$로 고르게 수렴한다고 하자.

1. $G$가 연속인 $2\pi$-주기함수임을 보여라.
2. $\|f - G\|_2 = 0$이고, 모든 정수 $n$에서 $\hat{G}(n) = \hat{f}(n)$임을 보여라.
3. $f$가 실수 $x$에서 연속이면 $f(x) = G(x)$임을 보여라.
:::

:::solution
아래에서 "부분합"은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 번호이다.

**1.** 부분합의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 모두 연속이고, 가정은 자연수 $j$에서의 값이 $(j - 1)$번째 부분합인 사상의 열이 $G$로 고르게 수렴한다는 것이다(부분합의 정의). [[uniform-limit-of-continuous-maps|고른 극한의 연속]]의 (2)에 의해 $G$는 연속이다. 부분합의 (5)에 의해 모든 실수 $x$에서 $f$의 푸리에 급수는 $x$에서 $G(x)$로 수렴한다. $s_N(f; x + 2\pi) = s_N(f; x)$(부분합의 (1)에 의해 이 함수는 $2\pi$-주기)이므로 $x + 2\pi$에서의 부분합의 열과 $x$에서의 부분합의 열은 같은 열이고, 부분합의 (5)의 마지막 문장에 의해 $G(x + 2\pi) = G(x)$이다.

**2.** [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)에 의해 $G$는 적분가능한 $2\pi$-주기함수이다. 양의 실수 $\varepsilon$을 정하자. 부분합의 (4)의 (ii)에 의해 $N \ge N_1$인 모든 $N$과 모든 실수 $x$에서 $|s_N(f; x) - G(x)| < \varepsilon$인 $N_1$이 있고, [[integral-inner-product|적분 내적]]의 (6)의 (i)에 의해 그런 $N$에서 $\|s_N(f; x) - G(x)\|_2 \le \varepsilon$이다. [[mean-square-convergence|평균제곱 수렴]]의 (1)에 의해 $N \ge N_2$이면 $\|f(x) - s_N(f; x)\|_2 < \varepsilon$인 $N_2$가 있다. $N = \max\{N_1, N_2\}$에서 [[cauchy-schwarz-for-integrals|적분의 코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\|f - G\|_2 &\le \|f(x) - s_N(f; x)\|_2 \\
&\quad + \|s_N(f; x) - G(x)\|_2 \\
&< 2\varepsilon
\end{aligned}
$$
이다. 모든 양의 실수 $\varepsilon$에서 $0 \le \|f - G\|_2 < 2\varepsilon$이므로 $\|f - G\|_2 = 0$이다.

정수 $n$에서 [[fourier-coefficients|푸리에 계수]]의 (2), (5)와 코시–슈바르츠 부등식의 (3)에 의해
$$
\begin{aligned}
&|\hat{f}(n) - \hat{G}(n)| = |\widehat{f - G}(n)| \\
&\quad \le \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x) - G(x)|\,dx \\
&\quad \le \|f - G\|_2 = 0
\end{aligned}
$$
이므로 $\hat{G}(n) = \hat{f}(n)$이다.

**3.** 1에 의해 $G$는 $x$에서 연속이고 2에 의해 $f$와 $G$의 계수는 모두 같으므로, [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (2)의 (i)에 의해 $f(x) = G(x)$이다.
:::

:::exercise[제곱 함수 $q$를 항별로 적분해 얻는 세제곱의 교대 합]
$q$를 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 함수(값이 $x^2$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장)라 하자.

1. $0$ 이상인 모든 정수 $j$에서 $\sin(j\pi + \pi/2) = (-1)^j$임을 보여라.
2. [[termwise-integration-of-fourier-series|푸리에 급수의 항별 적분]]을 $f = q$, $a = 0$, $b = \pi/2$에 써서, 자연수 $j$에서의 값이 $(-1)^{j-1}/(2j - 1)^3$인 실수열의 급수가 수렴하고
   $$
   \sum_{j=1}^{\infty} \frac{(-1)^{j-1}}{(2j - 1)^3} = \frac{\pi^3}{32}
   $$
   임을 보여라.
:::

:::solution
아래에서 "주기성"은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 번호이다.

**1.** $j$에 대한 귀납법이다. 주기성의 (1)에 의해 $\sin(\pi/2) = 1$이고, $\sin(j\pi + \pi/2) = (-1)^j$이면 주기성의 (2)의 $\sin(x + \pi) = -\sin x$에 의해 $\sin((j + 1)\pi + \pi/2) = -(-1)^j = (-1)^{j+1}$이다.

**2.** 기본 함수의 푸리에 계수의 (5)에 의해 $a_0(q) = 2\pi^2/3$이고 양의 정수 $k$에서 $a_k(q) = 4(-1)^k/k^2$, $b_k(q) = 0$이다. 항별 적분의 (4)에서 $\sin 0 = 0$이므로 $0$ 이상인 정수 $N$마다
$$
\begin{aligned}
\sum_{n=-N}^{N} \hat{q}(n)E_n &= \frac{2\pi^2}{3}\cdot\frac{1}{2}\cdot\frac{\pi}{2} + T_N, \\
T_N &= \sum_{k=1}^{N} \frac{4(-1)^k}{k^3} \\
&\qquad \cdot \sin(k\pi/2)
\end{aligned}
$$
이다($T_0 = 0$). 첫째 항은 $\pi^3/6$이다.

한편 $[0, \pi/2] \subseteq [-\pi, \pi]$에서 $q(x) = x^2$이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_0^{\pi/2} q = (\pi/2)^3/3 = \pi^3/24$이다. 항별 적분의 (3)에 의해 $N$에서의 값이 $\pi^3/6 + T_N$인 수열은 $\pi^3/24$로 수렴하고, [[convergence-of-complex-sequences|복소수열의 수렴]]의 (3)에서 실수부를 보면 실수열 $(T_N)_{N \ge 1}$은 $\pi^3/24 - \pi^3/6 = -\pi^3/8$로 수렴한다.

이제 $T_N$의 항을 본다. $k = 2j$가 짝수이면 $k\pi/2 = j\pi$이므로 주기성의 (5)에 의해 $\sin(k\pi/2) = 0$이다. $k = 2j - 1$이 홀수이면($j \ge 1$) $(-1)^k = -1$이고 $k\pi/2 = (j - 1)\pi + \pi/2$이므로 1에 의해 $\sin(k\pi/2) = (-1)^{j-1}$이다. 따라서 자연수 $m$에서 $T_{2m}$은 $k = 2j - 1$($1 \le j \le m$)인 항만의 합이고
$$
T_{2m} = -4\sum_{j=1}^{m} \frac{(-1)^{j-1}}{(2j - 1)^3}
$$
이다. $m$에서의 값이 $2m$인 함수는 순증가하므로([[subsequence|부분수열]]의 (2)) $(T_{2m})_m$은 $(T_N)$의 부분수열이고, 부분수열의 (3)에 의해 $-\pi^3/8$로 수렴한다. 따라서 $m$번째 부분합이 $-T_{2m}/4$인 위의 급수는 $(-\pi^3/8)\cdot(-1/4) = \pi^3/32$로 수렴한다($\approx 0.96895$).
:::

:::exercise[비르팅거 부등식]
$f : \mathbb{R} \to \mathbb{C}$를 연속미분가능한 $2\pi$-주기함수라 하고 $\int_{-\pi}^{\pi} f(x)\,dx = 0$이라 하자.

1. $\|f\|_2 \le \|f'\|_2$임을 보여라.
2. 등호가 성립하는 것은 정확히 어떤 복소수 $c_1$, $c_{-1}$이 있어 모든 실수 $x$에서 $f(x) = c_1\exp(ix) + c_{-1}\exp(-ix)$일 때임을 보여라.
3. $\int_{-\pi}^{\pi} f(x)\,dx = 0$이라는 가정을 빼면 1이 성립하지 않는 예를 들어라.
:::

:::solution
[[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (1)에 의해 $f$와 $f'$은 연속인 적분가능한 $2\pi$-주기함수이다. $\hat{f}(0) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\exp(0)\,dx = 0$이고, 같은 항목의 (2)에 의해 $\widehat{f'}(n) = in\hat{f}(n)$이다. 자연수 $k$에서 $t_k = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2 \ge 0$으로 두면 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|\widehat{f'}(k)|^2 + |\widehat{f'}(-k)|^2 = k^2 t_k$이고 $\widehat{f'}(0) = 0$이다. [[parseval-theorem|파스발 정리]]의 (1)을 $f$와 $f'$에 쓰면 $t_k$의 급수와 $k^2 t_k$의 급수가 수렴하고
$$
\|f\|_2^2 = \sum_{k=1}^{\infty} t_k, \qquad \|f'\|_2^2 = \sum_{k=1}^{\infty} k^2 t_k
$$
이다. [[sum-of-a-series|급수의 합]]의 (3)에 의해 $w_k = (k^2 - 1)t_k$의 급수도 수렴하고
$$
\sum_{k=1}^{\infty} w_k = \|f'\|_2^2 - \|f\|_2^2
$$
이다. $k \ge 1$이면 $k^2 - 1 \ge 0$이므로 $w_k \ge 0$이다.

**1.** 급수의 합의 (4)의 (ii)에 의해 $\sum_{k=1}^{\infty} w_k \ge 0$이므로 $\|f\|_2^2 \le \|f'\|_2^2$이다. 두 반노름은 $0$ 이상이므로 $\|f\|_2 \le \|f'\|_2$이다($\|f\|_2 > \|f'\|_2 \ge 0$이면 제곱도 $\|f\|_2^2 > \|f'\|_2^2$가 된다).

**2.** *등호이면.* $\|f\|_2 = \|f'\|_2$이면 $\sum_{k=1}^{\infty} w_k = 0$이다. 자연수 $k_0 \ge 2$를 잡으면 급수의 합의 (4)의 (ii)에 의해 $\sum_{k=1}^{k_0} w_k \le 0$이고, 이 유한 합의 항은 모두 $0$ 이상이므로 $0 \le w_{k_0} \le \sum_{k=1}^{k_0} w_k \le 0$, 곧 $(k_0^2 - 1)t_{k_0} = 0$이다. $k_0^2 - 1 \ge 3$이므로 $t_{k_0} = 0$이고, 복소수의 절댓값의 (1)에 의해 $\hat{f}(k_0) = \hat{f}(-k_0) = 0$이다. 따라서 $|n| \ge 2$와 $n = 0$에서 $\hat{f}(n) = 0$이다. $p(x) = \hat{f}(1)\exp(ix) + \hat{f}(-1)\exp(-ix)$로 두면 $p$는 $c_0 = 0$인 차수가 $1$ 이하인 삼각다항식이고 [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 연속이며, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 모든 정수 $n$에서 $\hat{p}(n) = \hat{f}(n)$이다. [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $f = p$이다.

*거꾸로.* $f(x) = c_1\exp(ix) + c_{-1}\exp(-ix)$이면 삼각다항식의 (5)에 의해 $f$는 연속미분가능한 $2\pi$-주기함수이고, 푸리에 계수의 (6)에 의해 $\hat{f}(0) = 0$(곧 $\int_{-\pi}^{\pi} f = 0$)이며 $|n| \ge 2$에서 $\hat{f}(n) = 0$이다. 그러면 $k \ge 2$에서 $t_k = 0$이고 $w_1 = 0 \cdot t_1 = 0$이므로 모든 $w_k$가 $0$이고 $\|f'\|_2^2 - \|f\|_2^2 = 0$이다.

**3.** 값이 $1$인 상수함수 $f$는 연속미분가능한 $2\pi$-주기함수이고 $f' = 0$이다. [[integral-inner-product|적분 내적]]의 (3)에 의해 $\|f\|_2 = 1$이고 $\|f'\|_2 = 0$이므로 $\|f\|_2 > \|f'\|_2$이다. 이 $f$는 $\int_{-\pi}^{\pi} f = 2\pi \ne 0$이다.
:::

:::exercise[톱니 모양 함수의 부분합을 $0$에서 미분하기]
$r$을 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 톱니 모양 함수라 하자.

1. $0$ 이상인 정수 $N$마다 $x$에서의 값이 $s_N(r; x)$인 함수는 미분가능함을 보이고, 그 $0$에서의 미분계수 $e_N$을 구하라.
2. $(e_N)$은 발산하지만 $r$은 $0$에서 미분가능하고 $r'(0) = 1$임을 보여라. 곧 이 $r$에서는 부분합의 도함수가 $r'$으로 수렴하지 않는다.
3. 자연수 $k$에서의 값이 $k\bigl(|\hat{r}(k)| + |\hat{r}(-k)|\bigr)$인 실수열의 급수가 발산함을 보여라. 곧 $(\hat{r}(n))$은 [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]의 가정을 만족하지 않는다.
:::

:::solution
기본 함수의 푸리에 계수의 (4)에 의해 $\hat{r}(0) = 0$이고 $n \ne 0$이면 $\hat{r}(n) = (-1)^n i/n$이다.

**1.** [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(r; x)$인 함수는 $\hat{r}(-N), \dots, \hat{r}(N)$이 나타내는 삼각다항식이므로, [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 미분가능하고 $0$에서의 미분계수는
$$
\begin{aligned}
e_N &= \sum_{n=-N}^{N} in\,\hat{r}(n)\exp(0) \\
&= \sum_{n=-N}^{N} in\,\hat{r}(n)
\end{aligned}
$$
이다. $n = 0$인 항은 $0$이고, $n \ne 0$이면 $in\hat{r}(n) = in \cdot (-1)^n i/n = -(-1)^n$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 정의대로 $n$과 $-n$의 항을 묶으면($(-1)^{-n} = (-1)^n$)
$$
e_N = \sum_{k=1}^{N} 2(-1)^{k+1}
$$
이다. $N$에 대한 귀납법으로 $N$이 홀수이면 $e_N = 2$, 짝수이면 $e_N = 0$이다($e_0 = 0$이고, 한 단계마다 $2(-1)^{N+2}$를 더한다).

**2.** 실수열 $(e_N)_{N \ge 1}$이 어떤 실수 $L$로 수렴한다면, $m$에서의 값이 $2m - 1$인 함수와 $2m$인 함수(둘 다 순증가)로 얻은 두 부분수열은 [[subsequence|부분수열]]의 (3)에 의해 둘 다 $L$로 수렴한다. 그런데 앞의 것은 값이 $2$인 상수열, 뒤의 것은 값이 $0$인 상수열이므로 $L = 2$이고 $L = 0$이 되어 [[limit-is-unique|극한의 유일성]]에 어긋난다. 따라서 $(e_N)$은 발산한다.

한편 기본 함수의 푸리에 계수의 (4)에 의해 $-\pi < t < \pi$에서 $r(t) = t$이므로 $\operatorname{Re} r$의 $0$에서의 차분몫은 $0 < |t| < \pi$에서 $(t - 0)/t = 1$이고, $\operatorname{Im} r$은 $0$이다. 따라서 [[derivative|미분계수]]의 정의에 의해 $\operatorname{Re} r$은 $0$에서 미분가능하고 미분계수가 $1$이며 $\operatorname{Im} r$의 미분계수는 $0$이다. [[derivative-of-complex-valued-function|복소수값 함수의 미분]]의 정의에 의해 $r$은 $0$에서 미분가능하고 $r'(0) = 1$이다. $(e_N)$은 $1$로 수렴하지 않는다.

**3.** 자연수 $k$에서 $|\hat{r}(\pm k)| = 1/k$이므로 $k\bigl(|\hat{r}(k)| + |\hat{r}(-k)|\bigr) = 2$이다. 이 실수열의 $K$번째 부분합은 $2K$이고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 어떤 실수 $B$로도 위로 누를 수 없다. 항이 $0$ 이상이므로 [[sum-of-a-series|급수의 합]]의 (4)의 (ii)에 의해 이 급수는 발산한다.
:::
