---
title: 계승의 로그의 스털링 어림
title_en: Stirling's Estimate for the Logarithm of a Factorial
aliases: [ln n! 의 스털링 어림, 스털링 공식의 로그 꼴, log-factorial asymptotics, Stirling's formula for ln n!]
kind: corollary
field: real-analysis
msc: ["41A60", "26D15"]
level: undergrad
summary: 모든 자연수 n 에서 ln n! = (n + 1/2) ln n − n + ln √(2π) + θₙ 이고 1/(12n+1) < θₙ < 1/(12n) 이다. 그래서 ln n! − (n ln n − n) 은 (1/2) ln n + ln √(2π) 보다 조금 크고, n ≥ 2 이면 이 어림은 계승의 로그의 어림 1 ≤ ln n! − (n ln n − n) ≤ 1 + ln n 의 두 끝 안쪽에 있다. n = 1 에서는 그렇지 않다.
requires: [natural-numbers-are-infinite, factorial, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, comparison-with-null-sequence, definition-of-pi, trigonometric-values-and-pi-estimates, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, bounds-for-log-factorial, stirling-sequence, stirling-constant, stirling-formula]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: "3.2 Euler-Maclurin and Stirling, 첫머리 p.8, Theorem 8 (Stirling's Formula), (3.2.2), (3.2.4), p.9"
    checked: original
    note: "출처 Theorem 8 의 (3.2.4)는 n ⩾ 5 인 모든 정수에서 ln(n!) = n ln n − n + (1/2) ln n + ln √(2π) + λ/(12n), |λ| < 1 이다(p.9). 출처는 이것을 메르텐스의 증명에 쓰려고 인용하며, 3.2절 첫머리에 그 증명은 참고문헌 [10] 에서 찾을 수 있다고 적는다(p.8). 이 항목의 (1)은 같은 꼴을 모든 자연수 n 에서 진술하고, λ = 12nθₙ 은 12n/(12n + 1) 보다 크고 1 보다 작다. 같은 Theorem 8 의 (3.2.2)는 x ⩾ 4 인 실수 x 에서 ln Γ(x + 1) 꼴의 위 어림을 적는데, 정수 x = n 에서는 (1)의 위 어림 θₙ < 1/(12n) 과 같은 내용이다."
  - ref: bshouty-stirling-bounds
    loc: "1. Introduction, p.1 (1802.07046.txt 줄 32–36)"
    checked: original
    note: "출처가 Robbins(1955)의 것으로 인용하는 어림 √(2πn)(n/e)ⁿ e^{1/(12n)} ≥ n! ≥ √(2πn)(n/e)ⁿ e^{1/(12n+1)} 의 로그를 취하면 이 항목의 (1)의 θₙ 의 양쪽 어림이 된다(등호가 있는 꼴로)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스털링 상수 증명 통독, 계산 예의 수치와 분수 재계산"
updated: 2026-12-17
---

:::statement
계승 $n!$은 [[factorial|계승]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. $\theta_n$은 [[stirling-formula|스털링 공식]]의 것, 곧 $\theta_n = \ln s_n - \ln\sqrt{2\pi}$이다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (로그 꼴)
   $$
   \begin{aligned}
   \ln n! &= \Bigl(n + \frac{1}{2}\Bigr)\ln n - n \\
   &\qquad + \ln\sqrt{2\pi} + \theta_n
   \end{aligned}
   $$
   이고 $0 < 1/(12n + 1) < \theta_n < 1/(12n)$이다. 또 $\ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$이다.
2. (계승의 로그의 어림과의 비교) $D_n = \ln n! - (n\ln n - n)$으로 두면 $D_n = \frac{1}{2}\ln n + \ln\sqrt{2\pi} + \theta_n$이다. [[bounds-for-log-factorial|계승의 로그의 어림]]의 (2)는 $1 \le D_n \le 1 + \ln n$이라는 것이다.
   - (i) $n \ge 2$이면
     $$
     \begin{aligned}
     1 &< \frac{1}{2}\ln n + \ln\sqrt{2\pi} \\
     &< D_n \\
     &< \frac{1}{2}\ln n + \ln\sqrt{2\pi} + \frac{1}{12n} \\
     &< 1 + \ln n
     \end{aligned}
     $$
     이다. 곧 (1)이 주는 $D_n$의 범위는 $1$과 $1 + \ln n$ 사이에 있다.
   - (ii) $n = 1$이면 $D_1 = 1$이고 $\theta_1 = 1 - \ln\sqrt{2\pi}$이며
     $$
     \begin{gathered}
     \ln\sqrt{2\pi} < 1, \\
     1 < \ln\sqrt{2\pi} + \frac{1}{12}
     \end{gathered}
     $$
     이다. 곧 $n = 1$에서는 $\frac{1}{2}\ln n + \ln\sqrt{2\pi}$가 $1$보다 작고 $\frac{1}{2}\ln n + \ln\sqrt{2\pi} + \frac{1}{12n}$이 $1 + \ln n = 1$보다 크다.
3. (극한) $n$번째 항이 $\theta_n$인 수열은 $0$으로 수렴한다. 따라서
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \Bigl(\ln n! - \Bigl(n + \frac{1}{2}\Bigr)\ln n + n\Bigr) \\
   &\quad = \ln\sqrt{2\pi}
   \end{aligned}
   $$
   이다.
:::

:::english
The factorial $n!$ is that of the entry on the factorial, and the natural logarithm $\ln$ is that of the entry on the natural logarithm. $\theta_n$ is that of the entry on Stirling's formula, namely $\theta_n = \ln s_n - \ln\sqrt{2\pi}$.

The following hold, where $n$ is a natural number.

1. (Logarithmic form)
   $$
   \begin{aligned}
   \ln n! &= \Bigl(n + \frac{1}{2}\Bigr)\ln n - n \\
   &\qquad + \ln\sqrt{2\pi} + \theta_n,
   \end{aligned}
   $$
   and $0 < 1/(12n + 1) < \theta_n < 1/(12n)$. Moreover $\ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$.
2. (Comparison with the bounds for the logarithm of a factorial) Put $D_n = \ln n! - (n\ln n - n)$. Then $D_n = \frac{1}{2}\ln n + \ln\sqrt{2\pi} + \theta_n$. Statement (2) of the entry on bounds for the logarithm of a factorial says $1 \le D_n \le 1 + \ln n$.
   - (i) If $n \ge 2$, then
     $$
     \begin{aligned}
     1 &< \frac{1}{2}\ln n + \ln\sqrt{2\pi} \\
     &< D_n \\
     &< \frac{1}{2}\ln n + \ln\sqrt{2\pi} + \frac{1}{12n} \\
     &< 1 + \ln n.
     \end{aligned}
     $$
     That is, the range for $D_n$ given by (1) lies between $1$ and $1 + \ln n$.
   - (ii) If $n = 1$, then $D_1 = 1$, $\theta_1 = 1 - \ln\sqrt{2\pi}$, and
     $$
     \begin{gathered}
     \ln\sqrt{2\pi} < 1, \\
     1 < \ln\sqrt{2\pi} + \frac{1}{12}.
     \end{gathered}
     $$
     That is, for $n = 1$ the number $\frac{1}{2}\ln n + \ln\sqrt{2\pi}$ is less than $1$, and $\frac{1}{2}\ln n + \ln\sqrt{2\pi} + \frac{1}{12n}$ is greater than $1 + \ln n = 1$.
3. (Limit) The sequence whose $n$th term is $\theta_n$ converges to $0$. Hence
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \Bigl(\ln n! - \Bigl(n + \frac{1}{2}\Bigr)\ln n + n\Bigr) \\
   &\quad = \ln\sqrt{2\pi}.
   \end{aligned}
   $$
:::

## 직관

$\ln n! = \ln 1 + \ln 2 + \cdots + \ln n$은 $\ln t$를 $1$부터 $n$까지 적분한 $n\ln n - n + 1$과 비슷한 크기입니다. 해석적 정수론 입문의 [[bounds-for-log-factorial|계승의 로그의 어림]]은 이웃한 두 $n$의 차를 끼우는 귀납으로 그 차를 $1$과 $1 + \ln n$ 사이에 끼웠습니다. 스털링 공식의 로그를 취하면 같은 차 $D_n$이 $\frac{1}{2}\ln n + \ln\sqrt{2\pi}$에 $1/(12n)$보다 작은 양수를 더한 것이라는 훨씬 좁은 답이 나옵니다. 두 어림의 폭을 견주면, 앞의 것은 폭이 $\ln n$이라 $n$과 함께 커지고, 이 항목의 것은 폭이 $1/(12n) - 1/(12n + 1)$이라 $n$과 함께 작아집니다.

그런데 좁은 어림이 늘 넓은 어림 안에 들어 있는 것은 아닙니다. $n = 1$이면 $D_1 = 1$이어서 넓은 어림의 두 끝이 모두 $1$이고, 폭이 $0$입니다. 이 항목의 어림은 폭이 $1/12 - 1/13$인 열린 구간이므로 $1$보다 큰 수와 작은 수를 모두 품습니다. 그래서 (2)는 $n \ge 2$와 $n = 1$을 나눕니다.

## 증명

:::proof
아래에서 $n$은 자연수이고, 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다.

**(1)의 증명.** [[stirling-sequence|스털링 수열]]의 (1)에 의해 $\ln s_n = \ln n! + n - (n + \frac{1}{2})\ln n$이고, $\theta_n = \ln s_n - \ln\sqrt{2\pi}$이므로 옮겨 쓰면 (1)의 등식이다. $\theta_n$의 어림은 [[stirling-formula|스털링 공식]]의 (1)이다. [[definition-of-pi|원주율]]의 (4)에 의해 $0 < 2\pi$이고, [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln\sqrt{2\pi} = \frac{1}{2}\ln(2\pi)$이다.

**(2)의 증명.** $D_n$의 식은 (1)에서 $n\ln n - n$을 빼면 된다.

준비로 두 부등식을 보인다. 하나는 $e^2 < 4\pi$이다. [[real-power]]의 (8)에 의해 $0 < e < 3$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $e^2 < 9$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π의 어림]]의 (3)에 의해 $3 < \pi$이므로 $9 < 12 < 4\pi$이다. 다른 하나는 $\pi < \exp(23/12)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)과 (4)에 의해 $\exp(23/12) = \exp(1)\exp(11/12) \ge e\,(1 + 11/12)$이고, [[real-power]]의 (8)의 $9/4 < e$에 의해 이것은 $\frac{9}{4} \cdot \frac{23}{12} = \frac{69}{16} > 4$보다 크다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi < 4$이므로 $\pi < \exp(23/12)$이다.

(i) $n \ge 2$라 하자. 아래 끝: [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\frac{1}{2}\ln n + \frac{1}{2}\ln(2\pi) = \frac{1}{2}\ln(2\pi n)$이고, $4\pi \le 2\pi n$이므로 [[natural-logarithm]]의 (3)에 의해 $\ln(4\pi) \le \ln(2\pi n)$이다. 또 $e^2 < 4\pi$이므로 같은 (3)과 로그의 성질의 (3), [[real-power]]의 (5)의 $\ln e = 1$에 의해 $2 = 2\ln e = \ln(e^2) < \ln(4\pi)$이다. 따라서 $1 < \frac{1}{2}\ln(2\pi n) = \frac{1}{2}\ln n + \ln\sqrt{2\pi}$이고, $0 < \theta_n$이므로 이것은 $D_n$보다 작다.

위 끝: $\theta_n < 1/(12n)$이므로 $D_n < \frac{1}{2}\ln n + \ln\sqrt{2\pi} + \frac{1}{12n}$이다. 남은 것은 이 수가 $1 + \ln n$보다 작다는 것, 곧
$$
\frac{1}{2}\ln(2\pi) + \frac{1}{12n} < 1 + \frac{1}{2}\ln n
$$
이다. $n \ge 2$이므로 $\frac{1}{12n} \le \frac{1}{24}$이고 $\ln 2 \le \ln n$이다. 그러므로
$$
\frac{1}{2}\ln(2\pi) - \frac{1}{2}\ln 2 < 1 - \frac{1}{24}
$$
을 보이면 충분하다. 로그의 성질의 (2)에 의해 왼쪽은 $\frac{1}{2}\ln\pi$이고, 오른쪽은 $\frac{23}{24}$이다. $\pi < \exp(23/12)$이므로 [[natural-logarithm]]의 (3)과 [[exponential-function]]의 (1)에 의해 $\ln\pi < 23/12$이고, 이것이 보일 부등식이다.

(ii) $n = 1$이면 $1! = 1$, $\ln 1 = 0$이므로 $D_1 = 0 - (0 - 1) = 1$이고, (1)에서 $0 = -1 + \ln\sqrt{2\pi} + \theta_1$, 곧 $\theta_1 = 1 - \ln\sqrt{2\pi}$이다. (1)의 $1/13 < \theta_1 < 1/12$에 넣으면 $\ln\sqrt{2\pi} < 12/13 < 1$이고 $1 - \ln\sqrt{2\pi} < 1/12$, 곧 $1 < \ln\sqrt{2\pi} + 1/12$이다.

**(3)의 증명.** (1)에 의해 $|\theta_n - 0| = \theta_n < 1/(12n) \le 1/n$이다. [[basic-limits]]의 (2)에 의해 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하므로, [[comparison-with-null-sequence]]의 (3)에 의해 $(\theta_n)$은 $0$으로 수렴한다. (1)에 의해 극한 안의 식은 $\ln\sqrt{2\pi} + \theta_n$이므로, [[limit-of-sum-and-product]]의 (5)에 의해 그 수열은 $\ln\sqrt{2\pi} + 0$으로 수렴한다.
:::

## 예시와 반례

:::example[$n = 10$에서 두 어림]
$\ln 10! = \ln 3628800 = 15.10441\ldots$이고 $10\ln 10 - 10 = 13.02585\ldots$이므로 $D_{10} = 2.078561\ldots$입니다. [[bounds-for-log-factorial|계승의 로그의 어림]]의 (2)는 $1 \le D_{10} \le 1 + \ln 10 = 3.30258\ldots$을 주고, (1)은
$$
\begin{aligned}
&\tfrac{1}{2}\ln 10 + \ln\sqrt{2\pi} + \tfrac{1}{121} \\
&\quad = 2.078495\ldots < D_{10} \\
&\quad < \tfrac{1}{2}\ln 10 + \ln\sqrt{2\pi} + \tfrac{1}{120} \\
&\quad = 2.078564\ldots
\end{aligned}
$$
를 줍니다. 앞의 어림은 폭이 $2.3$ 남짓이고, 이 항목의 어림은 폭이 $1/14520 = 0.0000688\ldots$입니다.
:::

:::counterexample[$n = 1$에서 (1)의 위 끝]
$n = 1$이면 (1)의 위 끝은 $\ln\sqrt{2\pi} + 1/12 = 1.00227\ldots$이고, [[bounds-for-log-factorial|계승의 로그의 어림]]의 (2)의 위 끝 $1 + \ln 1 = 1$보다 큽니다. 아래 끝 $\ln\sqrt{2\pi} + 1/13 = 0.99586\ldots$도 그 항목의 아래 끝 $1$보다 작습니다. 그래서 "(1)의 범위는 언제나 앞 항목의 범위 안에 있다"고 말할 수는 없고, (2)의 (i)은 $n \ge 2$를 가정합니다. $n = 1$에서 정확한 값은 $D_1 = 1$입니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $\ln\sqrt{2\pi}$에 대해 어떤 범위를 얻는가?]
$\theta_1 = 1 - \ln\sqrt{2\pi}$가 $1/13$과 $1/12$ 사이에 있으므로 $11/12 < \ln\sqrt{2\pi} < 12/13$, 곧 $0.9166\ldots < \ln\sqrt{2\pi} < 0.9230\ldots$입니다. 실제 값은 $0.91893\ldots$입니다.
:::

:::check[$n = 2$에서 (2)의 (i)의 다섯 수는 무엇인가?]
$\frac{1}{2}\ln 2 + \ln\sqrt{2\pi} = \frac{1}{2}\ln(4\pi) = 1.26551\ldots$이고 $D_2 = \ln 2 + 2 - 2\ln 2 = 2 - \ln 2 = 1.30685\ldots$이며, 위 끝은 $1.26551\ldots + 1/24 = 1.30718\ldots$, $1 + \ln 2 = 1.69314\ldots$입니다. 곧 $1 < 1.26551\ldots < 1.30685\ldots < 1.30718\ldots < 1.69314\ldots$입니다.
:::
