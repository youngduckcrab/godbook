---
title: 표준정규 누적함수의 멱급수
title_en: Power Series of the Standard Normal Cumulative Distribution Function
aliases: [Φ 의 멱급수, 표준정규 누적함수의 급수 전개, "Φ(x) = 1/2 + (1/√(2π)) Σ (−1)ᵏ x²ᵏ⁺¹/(2ᵏ k!(2k + 1))", power series of the standard normal distribution function, series expansion of Φ]
kind: theorem
field: probability
msc: ["60E05", "40A30"]
level: undergrad
summary: "exp(−t²/2) 는 모든 실수에서 수렴하는 멱급수 Σ (−1)ʲ t²ʲ/(2ʲ j!) 의 합이고, 이것을 항별 적분하면 모든 실수 x 에서 Φ(x) = 1/2 + (1/√(2π)) Σ_{k=0}^∞ (−1)ᵏ x²ᵏ⁺¹/(2ᵏ k!(2k + 1)) 이다. 0 ≤ x ≤ √6 이면 항의 크기가 줄어들어, Φ(x) 는 이웃한 두 부분합 사이에 있고 오차는 다음 항의 크기를 넘지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, alternating-series-test, subsequence, terms-of-convergent-series-tend-to-zero, linearity-of-series, sum-of-a-series, series-indexed-from-zero, factorial-from-zero, exponential-function, exponential-power-series, power-series, radius-of-convergence, termwise-integration-of-power-series, oriented-integral, linearity-of-the-integral, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds]
proof: full
sources:
  - ref: duembgen-gaussian-tail-bounds
    loc: "1 Introduction, 첫 문단의 급수 전개 p.1 (1012.2063.txt 18–26줄)"
    checked: original
    note: "출처는 1절 첫머리에서 모든 실수 x 에 대하여 Φ(x) = 1/2 + (1/√(2π)) Σ_{k=0}^∞ (−1)ᵏ x^{2k+1}/(2ᵏ k!(2k + 1)) 을 증명 없이 적고 Abramowitz–Stegun 7장을 가리킨다(p.1). 이 항목의 (2)는 같은 식이고, 증명은 지수함수의 멱급수를 항별 적분한 것이다. (3)의 부분합의 어림은 출처의 이 문단에 없는 진술이다."
  - ref: trench-real-analysis
    loc: "4.4 Sequences and Series of Functions, 연습문제 Exercise 4.4.27 (a) (trench_real_analysis.tex:18452–18463)와 답 부록의 4.4.27 (tex:40001–40003); 4.5 Power Series, 연습문제 Exercise 4.5.12 (tex:19714–19719)와 답 부록의 4.5.12 (tex:40026)"
    checked: original
    note: "출처 Exercise 4.4.27 은 e^{−x²} = Σ (−1)ⁿ x^{2n}/n! 가 모든 x 에서 성립하고 유계 구간에서 고르게 수렴한다는 것을 4.5절에서 보게 된다고 적은 뒤, (a)에서 F(x) = ∫_0^x e^{−t²} dt 로 수렴하는 급수를 구하라고 하며, 답 부록의 답은 Σ (−1)ⁿ x^{2n+1}/(n!(2n + 1)) 이다. 이 항목의 (1)과 (2)는 지수가 x²/2 인 같은 계산이고, 항별 적분의 근거로 고른 수렴 대신 멱급수의 항별 적분을 쓴다. 출처 Exercise 4.5.12 는 f′(x) = −2x f(x), f(0) = 1 을 만족하는 멱급수의 계수를 구하고 f 를 알아보라고 하며, 답은 e^{−x²} 이다. (1)은 그 계수를 지수함수의 멱급수에서 바로 읽은 것과 같은 꼴이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림과 Phi(1) 의 분수 끼우기를 수치로 확인"
---

:::statement
표준정규 밀도함수와 표준정규 누적함수 $\Phi$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 멱급수, 그 계수와 $x$에서의 수렴과 합은 [[power-series]]의 것이고, 모든 실수에서 수렴하는 멱급수와 멱급수가 나타내는 함수는 [[radius-of-convergence]]의 것이다. 0부터 번호가 붙은 수열과 그 유한 합 $\sum_{k=0}^{N}$, 급수의 합 $\sum_{k=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이고, 계승 $k!$($0! = 1$)은 [[factorial-from-zero]]의 것이다.

**계수.** $0$ 이상인 모든 정수 $n$은 $0$ 이상인 정수 $j$에 대하여 $n = 2j$이거나 $n = 2j + 1$이고, 두 꼴 가운데 정확히 하나이며 $j$는 하나로 정해진다. 그래서
$$
a_{2j} = \frac{(-1)^j}{2^j\,j!}, \qquad a_{2j+1} = 0
$$
으로 0부터 번호가 붙은 수열 $(a_n)_{n \ge 0}$을 정할 수 있다. 실수 $x$와 $0$ 이상인 정수 $k$에서
$$
w_k(x) = \frac{x^{2k+1}}{2^k\,k!\,(2k + 1)}
$$
으로 두고, $0$ 이상인 정수 $N$에서 **부분합**을
$$
A_N(x) = \frac{1}{2} + \frac{1}{\sqrt{2\pi}}\sum_{k=0}^{N}(-1)^k w_k(x)
$$
로 둔다. $a_n$, $w_k(x)$, $A_N(x)$는 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다.

다음이 성립한다.

1. ($\exp(-t^2/2)$의 멱급수) 중심이 $0$이고 계수가 $(a_n)_{n \ge 0}$인 멱급수는 모든 실수에서 수렴하는 멱급수이고, 모든 실수 $t$에서
   $$
   \begin{aligned}
   \exp(-t^2/2) &= \sum_{n=0}^{\infty} a_n t^n \\
   &= \sum_{j=0}^{\infty}\frac{(-1)^j\,t^{2j}}{2^j\,j!}
   \end{aligned}
   $$
   이다. 둘째 급수도 수렴한다.
2. ($\Phi$의 급수) 모든 실수 $x$에서 $k$에서의 값이 $(-1)^k w_k(x)$인 0부터 번호가 붙은 수열의 급수는 수렴하고
   $$
   \begin{aligned}
   \Phi(x) &= \frac{1}{2} \\
   &\quad + \frac{1}{\sqrt{2\pi}}\sum_{k=0}^{\infty}(-1)^k w_k(x)
   \end{aligned}
   $$
   이다. 곧
   $$
   \begin{aligned}
   \Phi(x) &= 1/2 \\
   &\quad + (1/\sqrt{2\pi})\sum_{k=0}^{\infty}(-1)^k \\
   &\qquad x^{2k+1}/\bigl(2^k k!(2k + 1)\bigr)
   \end{aligned}
   $$
   이다.
3. (부분합의 어림) $0 \le x$이고 $x^2 \le 6$이라 하자. 그러면 $0$ 이상인 모든 정수 $k$에서 $0 \le w_{k+1}(x) \le w_k(x)$이고, $0$ 이상인 모든 정수 $N$에서 $\Phi(x)$는 $A_N(x)$와 $A_{N+1}(x)$ 사이에 있다. 곧 $N$이 짝수이면 $A_{N+1}(x) \le \Phi(x) \le A_N(x)$이고, $N$이 홀수이면 $A_N(x) \le \Phi(x) \le A_{N+1}(x)$이다. 따라서
   $$
   |\Phi(x) - A_N(x)| \le \frac{w_{N+1}(x)}{\sqrt{2\pi}}
   $$
   이다.
:::

:::english
The standard normal density function and the standard normal cumulative distribution function $\Phi$ are those of the entries on them. Power series, their coefficients, and convergence and sums at $x$ are those of the entry on power series, and power series converging at every real number and the functions represented by power series are those of the entry on the radius of convergence. Sequences indexed from zero, their finite sums $\sum_{k=0}^{N}$, and sums of series $\sum_{k=0}^{\infty}$ are those of the entry on series indexed from zero, and the factorial $k!$ ($0! = 1$) is that of the entry on factorials from zero.

**Coefficients.** Every integer $n \ge 0$ is $n = 2j$ or $n = 2j + 1$ for an integer $j \ge 0$, exactly one of the two forms holds, and $j$ is determined. So we can define the sequence indexed from zero $(a_n)_{n \ge 0}$ by
$$
a_{2j} = \frac{(-1)^j}{2^j\,j!}, \qquad a_{2j+1} = 0.
$$
For a real number $x$ and an integer $k \ge 0$ let
$$
w_k(x) = \frac{x^{2k+1}}{2^k\,k!\,(2k + 1)},
$$
and for an integer $N \ge 0$ define the **partial sum**
$$
A_N(x) = \frac{1}{2} + \frac{1}{\sqrt{2\pi}}\sum_{k=0}^{N}(-1)^k w_k(x).
$$
The names $a_n$, $w_k(x)$, $A_N(x)$ are used in this entry and where it is cited.

The following hold.

1. (Power series of $\exp(-t^2/2)$) The power series with center $0$ and coefficients $(a_n)_{n \ge 0}$ converges at every real number, and for every real number $t$
   $$
   \begin{aligned}
   \exp(-t^2/2) &= \sum_{n=0}^{\infty} a_n t^n \\
   &= \sum_{j=0}^{\infty}\frac{(-1)^j\,t^{2j}}{2^j\,j!}.
   \end{aligned}
   $$
   The second series also converges.
2. (Series for $\Phi$) For every real number $x$ the series of the sequence indexed from zero whose value at $k$ is $(-1)^k w_k(x)$ converges and
   $$
   \Phi(x) = \frac{1}{2} + \frac{1}{\sqrt{2\pi}}\sum_{k=0}^{\infty}(-1)^k w_k(x).
   $$
   That is, $\Phi(x) = 1/2 + (1/\sqrt{2\pi})\sum_{k=0}^{\infty}(-1)^k x^{2k+1}/\bigl(2^k k!(2k + 1)\bigr)$.
3. (Bounds by partial sums) Let $0 \le x$ and $x^2 \le 6$. Then $0 \le w_{k+1}(x) \le w_k(x)$ for every integer $k \ge 0$, and for every integer $N \ge 0$, $\Phi(x)$ lies between $A_N(x)$ and $A_{N+1}(x)$: if $N$ is even then $A_{N+1}(x) \le \Phi(x) \le A_N(x)$, and if $N$ is odd then $A_N(x) \le \Phi(x) \le A_{N+1}(x)$. Hence
   $$
   |\Phi(x) - A_N(x)| \le \frac{w_{N+1}(x)}{\sqrt{2\pi}}.
   $$
:::

## 직관

$\exp(y) = 1 + y + y^2/2! + \cdots$에 $y = -t^2/2$를 넣으면 $\exp(-t^2/2) = 1 - t^2/2 + t^4/8 - \cdots$입니다. 이것은 $t$의 짝수 거듭제곱만 있는 멱급수이고, 홀수 자리의 계수를 $0$으로 채우면 보통의 멱급수가 됩니다((1)). 멱급수는 항마다 적분해도 되므로 $\int_0^x \exp(-t^2/2)\,dt = x - x^3/6 + x^5/40 - \cdots$이고, 앞에 $1/\sqrt{2\pi}$를 곱해 $\Phi(0) = 1/2$에 더하면 $\Phi(x)$입니다((2)). $\varphi$의 원시함수를 익숙한 함수로 쓸 수는 없지만, 거듭제곱의 무한 합으로는 쓸 수 있는 것입니다.

부호가 번갈아 바뀌고 크기가 줄어들며 $0$으로 가는 급수의 부분합은 극한의 위아래를 번갈아 지나갑니다. $x$가 $0$과 $\sqrt{6}$ 사이이면 항의 크기 $w_k(x)$가 처음부터 늘지 않아서, 이웃한 두 부분합이 $\Phi(x)$를 위아래에서 끼웁니다((3)). $x$가 크면 항이 한동안 커지다가 줄어들어, 앞의 몇 부분합은 $\Phi(x)$에서 멀리 떨어질 수 있습니다.

## 증명

:::idea
지수함수의 멱급수에 $y = -t^2/2$를 넣은 급수와, 홀수 자리에 $0$을 끼운 멱급수의 부분합을 견주어 (1)을 얻고, 멱급수의 항별 적분으로 (2)를 얻는다. (3)은 교대급수 판정법을 꼬리에 쓴 것이다.
:::

:::hint
홀수 번째 항이 모두 $0$인 급수에서 $0$번째부터 $2J$번째까지의 합과 $2J + 1$번째까지의 합은 같고, 짝수 번째 항만 모은 급수의 $J$번째까지의 합과 같습니다.
:::

:::proof
"교대 (3)"처럼 쓴 것은 [[alternating-series-test|교대급수 판정법]]의 번호이고, "0부터 (2)"는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 번호이며, "거듭제곱 (2)"는 [[power-of-a-real-number]]의 번호이다. $\kappa = 1/\sqrt{2\pi}$로 둔다(이 증명 안에서만 쓰는 이름이다).

**계수의 정의.** $n$이 $0$ 이상인 정수이면 $n + 1$은 자연수이므로, 교대 (2)에 의해 자연수 $m$이 있어 $n + 1 = 2m$이거나 $n + 1 = 2m - 1$이고 두 꼴 가운데 정확히 하나이다. $j = m - 1$로 두면 $j$는 $0$ 이상인 정수이고 각각 $n = 2j + 1$, $n = 2j$이다. $n = 2j = 2j'$이면 $j = j'$이고 $2j + 1$ 꼴도 같으므로 $j$는 하나로 정해진다. 따라서 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 진술에 의해 $(a_n)_{n \ge 0}$이 정해진다.

**보조 사실.** $(u_n)_{n \ge 0}$이 0부터 번호가 붙은 수열이고 $0$ 이상인 모든 정수 $j$에서 $u_{2j+1} = 0$이라 하고, $v_j = u_{2j}$로 0부터 번호가 붙은 수열 $(v_j)_{j \ge 0}$을 정하자. 그러면 (가) $0$ 이상인 모든 정수 $J$에서
$$
\sum_{n=0}^{2J} u_n = \sum_{n=0}^{2J+1} u_n = \sum_{j=0}^{J} v_j
$$
이고, (나) 실수 $S$에 대하여 $(u_n)_{n \ge 0}$의 급수가 $S$로 수렴하는 것은 정확히 $(v_j)_{j \ge 0}$의 급수가 $S$로 수렴할 때이다.

(가)는 $J$에 대한 귀납이다. $J = 0$이면 0부터 (1), (2)에 의해 $\sum_{n=0}^{0} u_n = u_0 = v_0 = \sum_{j=0}^{0} v_j$이고 $\sum_{n=0}^{1} u_n = u_0 + u_1 = u_0 + 0$이다. $J$에서 성립하면 0부터 (2)에 의해 $\sum_{n=0}^{2J+2} u_n = \sum_{n=0}^{2J+1} u_n + u_{2J+2} = \sum_{j=0}^{J} v_j + v_{J+1} = \sum_{j=0}^{J+1} v_j$이고, 여기에 $u_{2J+3} = 0$을 더한 것이 $\sum_{n=0}^{2J+3} u_n$이다.

(나) 0부터 번호가 붙은 수열의 급수는 한 칸 옮긴 수열의 급수이므로, 자연수 $m$에서 $P_m = \sum_{n=0}^{m-1} u_n$, $Q_m = \sum_{j=0}^{m-1} v_j$가 두 부분합 수열의 $m$번째 항이다. 자연수 $k$에서 $2k - 1 = 2(k - 1) + 1$이고 $2k - 2 = 2(k - 1)$이므로 (가)를 $J = k - 1$에 쓰면 $P_{2k} = Q_k$이고 $P_{2k-1} = Q_k$이다. $(Q_m)$이 $S$로 수렴하면, $k$번째 항이 $P_{2k}$인 수열과 $P_{2k-1}$인 수열이 모두 $(Q_k)$이므로 교대 (3)에 의해 $(P_m)$이 $S$로 수렴한다. 거꾸로 $(P_m)$이 $S$로 수렴하면, $k$에서의 값이 $2k$인 함수는 [[subsequence]]의 (2)에 의해 첨자열이므로 그 (3)에 의해 부분수열 $(P_{2k})_k = (Q_k)_k$가 $S$로 수렴한다.

**1의 증명.** 실수 $t$를 고정하고 $u_n = a_n t^n$으로 두자. $u_{2j+1} = 0 \cdot t^{2j+1} = 0$이고, 거듭제곱 (2)의 (ii), (iii)과 (3)에 의해
$$
\begin{aligned}
v_j = a_{2j}\,t^{2j} &= \frac{(-1)^j\,(t^2)^j}{2^j\,j!} \\
&= \frac{(-t^2/2)^j}{j!}
\end{aligned}
$$
이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)을 $y = -t^2/2$에 쓰면, $(v_j)_{j \ge 0}$의 급수는 수렴하고 합은 $\exp(-t^2/2)$이다. 보조 사실의 (나)에 의해 $(u_n)_{n \ge 0}$의 급수도 수렴하고 합은 $\exp(-t^2/2)$이다. 곧 멱급수는 $t$에서 수렴하고 그 합은 $\exp(-t^2/2)$이다. $t$는 아무 실수였으므로 [[radius-of-convergence]]의 (4)에 의해 이 멱급수는 모든 실수에서 수렴하는 멱급수이다.

**2의 증명.** (1)에 의해 이 멱급수가 [[radius-of-convergence]]의 (7)의 $I = \mathbb{R}$ 위에 나타내는 함수 $g$는 $g(t) = \exp(-t^2/2)$이다. [[termwise-integration-of-power-series|멱급수의 항별 적분]]의 (4)의 (iii)을 중심 $a = 0$에 쓰면, 모든 실수 $x$에서
$$
\int_0^x g = \sum_{n=0}^{\infty}\frac{a_n\,x^{n+1}}{n + 1}
$$
이고, 오른쪽 급수는 수렴한다. $u_n = a_n x^{n+1}/(n + 1)$로 두면 $u_{2j+1} = 0$이고 $v_j = u_{2j} = a_{2j}\,x^{2j+1}/(2j + 1) = (-1)^j w_j(x)$이다(거듭제곱 (2)의 (i)). 보조 사실의 (나)에 의해 $k$에서의 값이 $(-1)^k w_k(x)$인 0부터 번호가 붙은 수열의 급수는 수렴하고 그 합은 $\int_0^x g$이다.

[[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $\Phi(x) = 1/2 + \int_0^x\varphi(t)\,dt$이고, $\varphi = \kappa g$이므로 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\int_0^x\varphi(t)\,dt = \kappa\int_0^x g$이다. 따라서 $\Phi(x) = 1/2 + \kappa\sum_{k=0}^{\infty}(-1)^k w_k(x)$이다.

**3의 증명.** $0 \le x$이고 $x^2 \le 6$이라 하자. 거듭제곱 (6)의 (i)에 의해 $0 \le w_k(x)$이다. $x = 0$이면 거듭제곱 (2)의 (iv)에 의해 모든 $w_k(x)$가 $0$이므로 $w_{k+1}(x) \le w_k(x)$이다. $0 < x$이면 계승과 거듭제곱의 정의에 의해
$$
\begin{aligned}
w_{k+1}(x) &= w_k(x)\cdot\frac{x^2\,(2k + 1)}{2(k + 1)(2k + 3)}
\end{aligned}
$$
이다. $2(k + 1)(2k + 3) - 6(2k + 1) = 4k^2 - 2k = 2k(2k - 1)$은 $k = 0$이면 $0$이고 $k \ge 1$이면 양수이므로, $x^2(2k + 1) \le 6(2k + 1) \le 2(k + 1)(2k + 3)$이고 곱한 분수는 $1$ 이하이다. 따라서 $w_{k+1}(x) \le w_k(x)$이다.

(2)의 급수가 수렴하므로 [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0으로 간다]]의 (1)을 한 칸 옮긴 수열에 쓰면 그 항 $(-1)^k w_k(x)$는 $0$으로 수렴하고, 절댓값을 취한 $w_k(x)$도 $0$으로 수렴한다. $N$을 $0$ 이상인 정수라 하자. 0부터 (8)을 $K = N$에 쓰면 $n \ge N + 1$에서 정해진 항 $(-1)^k w_k(x)$의 급수가 수렴하고
$$
\begin{aligned}
&\sum_{k=0}^{\infty}(-1)^k w_k(x) \\
&\quad = \sum_{k=0}^{N}(-1)^k w_k(x) \\
&\qquad + \sum_{k=N+1}^{\infty}(-1)^k w_k(x)
\end{aligned}
$$
이다. [[sum-of-a-series|급수의 합]]의 첫 번호가 $N + 1$인 급수의 정의에 의해 마지막 합은 $i$번째 항이 $(-1)^{N+i}w_{N+i}(x)$인 수열의 급수의 합이다. $i$번째 항이 $x_i = w_{N+i}(x)$인 수열 $(x_i)$는 위에서 보인 것에 의해 단조감소이고 $0$으로 수렴하므로, 교대 (1)에 의해 $i$번째 항이 $(-1)^i x_i$인 수열의 급수는 수렴하고 그 합 $T$는 $-x_1 \le T \le -x_1 + x_2 \le 0$을 만족한다. 거듭제곱 (2)의 (i)에 의해 $(-1)^{N+i} = (-1)^N(-1)^i$이므로 [[linearity-of-series|급수의 선형성]]의 (2)에 의해 꼬리의 합은 $(-1)^N T$이다. 따라서
$$
\Phi(x) - A_N(x) = \kappa\,(-1)^N\,T
$$
이고, $x_1 = w_{N+1}(x)$이며 $A_{N+1}(x) = A_N(x) + \kappa(-1)^{N+1}w_{N+1}(x)$이다.

$N$이 짝수이면 거듭제곱 (5)에 의해 $(-1)^N = 1$이므로 $-\kappa\,w_{N+1}(x) \le \Phi(x) - A_N(x) \le 0$이고, $A_{N+1}(x) = A_N(x) - \kappa\,w_{N+1}(x)$이므로 $A_{N+1}(x) \le \Phi(x) \le A_N(x)$이다. $N$이 홀수이면 $(-1)^N = -1$이므로 $0 \le \Phi(x) - A_N(x) \le \kappa\,w_{N+1}(x)$이고, $A_{N+1}(x) = A_N(x) + \kappa\,w_{N+1}(x)$이므로 $A_N(x) \le \Phi(x) \le A_{N+1}(x)$이다. 두 경우 모두 $|\Phi(x) - A_N(x)| \le \kappa\,w_{N+1}(x)$이다.
:::

## 예시와 반례

:::example[x = 1 에서의 부분합]
$x = 1$이면 $w_k(1) = 1/\bigl(2^k k!(2k + 1)\bigr)$이어서 $w_0(1), \dots, w_6(1)$은 $1$, $1/6$, $1/40$, $1/336$, $1/3456$, $1/42240$, $1/599040$입니다. 부분합은 $A_0(1) \approx 0.89894$, $A_1(1) \approx 0.83245$, $A_2(1) \approx 0.84243$, $A_3(1) \approx 0.84124$, $A_4(1) \approx 0.841354$, $A_5(1) \approx 0.8413441$로, 수치 적분으로 구한 $\Phi(1) \approx 0.8413447$의 위아래를 번갈아 지납니다. (3)에 의해 $|\Phi(1) - A_5(1)| \le w_6(1)/\sqrt{2\pi} \approx 6.7 \times 10^{-7}$입니다.
:::

:::counterexample[x = 3 에서 앞의 부분합은 0 과 1 사이에 들지 않는다]
$x = 3$이면 $x^2 = 9 > 6$이고, 항의 크기는 $w_0(3) = 3$, $w_1(3) = 9/2$, $w_2(3) = 243/40 = 6.075$, $w_3(3) \approx 6.509$로 처음에는 커지다가 $w_4(3) \approx 5.695$부터 줄어듭니다. 그래서 $A_0(3) = 1/2 + 3/\sqrt{2\pi} \approx 1.697$은 $1$보다 크고 $A_1(3) = 1/2 - (3/2)/\sqrt{2\pi} \approx -0.098$은 $0$보다 작아서, 둘 다 표준정규 누적함수의 값이 될 수 없는 수입니다($0 < \Phi(3) < 1$). 부분합이 $\Phi(3) \approx 0.99865$에 소수 셋째 자리까지 가까워지려면 열 개가 넘는 항이 필요합니다. 큰 $x$에서는 [[gaussian-tail-bounds|가우스 꼬리의 어림]]이 더 쓸모가 있습니다.
:::

## 역사와 맥락

이 급수는 Dümbgen 의 조사 논문 첫머리에 표준정규 누적함수의 알려진 전개로 적혀 있고, Trench 의 해석학 교과서에는 $\int_0^x e^{-t^2}\,dt$의 급수를 구하라는 연습문제로 나옵니다. 계산은 지수함수의 멱급수를 항마다 적분하는 것뿐이지만, 항마다 적분해도 된다는 것이 멱급수의 성질이라는 점이 핵심입니다.

## 확인 질문

:::check[A_2(1/2) 는 Φ(1/2) 보다 큰가 작은가? 차이는 얼마 이하인가?]
$N = 2$는 짝수이고 $(1/2)^2 = 1/4 \le 6$이므로 (3)에 의해 $A_3(1/2) \le \Phi(1/2) \le A_2(1/2)$, 곧 $A_2(1/2)$가 더 크거나 같습니다. 차이는 $w_3(1/2)/\sqrt{2\pi}$ 이하이고, $w_3(1/2) = (1/2)^7/(8 \cdot 6 \cdot 7) = 1/43008$이므로 약 $9.3 \times 10^{-6}$ 이하입니다.
:::

:::check[(2)의 급수에서 x 를 −x 로 바꾸면 Φ(−x) 와 Φ(x) 의 어떤 관계가 나오는가?]
$w_k(-x) = -w_k(x)$이므로(지수 $2k + 1$이 홀수) $\Phi(-x) - 1/2 = -(\Phi(x) - 1/2)$, 곧 $\Phi(-x) = 1 - \Phi(x)$가 나옵니다. 이것은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)과 같습니다.
:::
