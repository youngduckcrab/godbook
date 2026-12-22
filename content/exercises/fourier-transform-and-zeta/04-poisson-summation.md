---
written_by: Claude
status: reviewed
sources:
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.6 (pp.138–139) (정수만큼 옮긴 역수의 제곱의 합이 사인의 제곱의 역수로 나타나는 것)"
added: 2026-12-22
---

:::exercise[홀수의 여섯제곱의 역수의 합]
다음 두 급수의 합을 구하여라.
$$
\begin{gathered}
\sum_{k=1}^{\infty} \frac{1}{(2k - 1)^6}, \\
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^6}
\end{gathered}
$$
:::

:::solution
[[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1), (4)에 의해 $\sum_{n=1}^{\infty} \frac{1}{n^6} = \frac{\pi^6}{945}$이다. 짝수 번호의 항만 모은 급수는
$$
\begin{aligned}
\sum_{k=1}^{\infty} \frac{1}{(2k)^6} &= \frac{1}{64}\sum_{k=1}^{\infty} \frac{1}{k^6} \\
&= \frac{\pi^6}{64 \cdot 945}
\end{aligned}
$$
이다. 자연수 $K$에 대하여
$$
\sum_{n=1}^{2K} \frac{1}{n^6} = \sum_{k=1}^{K} \frac{1}{(2k - 1)^6} + \sum_{k=1}^{K} \frac{1}{(2k)^6}
$$
이므로 $K$를 크게 하면 첫째 급수는 수렴하고 그 합은
$$
\frac{63}{64}\cdot\frac{\pi^6}{945} = \frac{\pi^6}{960}
$$
이다. 둘째 급수는 절대수렴하고, 같은 식에서 짝수 번호의 항의 부호를 바꾸면
$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^6} &= \frac{\pi^6}{960} - \frac{\pi^6}{64 \cdot 945} \\
&= \frac{62}{64}\cdot\frac{\pi^6}{945} \\
&= \frac{31\pi^6}{30240}
\end{aligned}
$$
이다.
:::

:::exercise[제타 함수의 값을 4의 거듭제곱으로 나눈 급수]
1. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{k=1}^{\infty} \frac{(-1)^{k+1}\zeta(2k)}{4^k} \\
   &\quad = \frac{\pi}{4}\coth\frac{\pi}{2} - \frac{1}{2}
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \sum_{k=1}^{\infty} \frac{\zeta(2k)}{4^k} = \frac{1}{2}
   $$
:::

:::solution
[[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1)에 의해 $\zeta(2k) = \sum_{n=1}^{\infty} \frac{1}{n^{2k}}$이다.

**1.** [[power-series-of-x-coth-x|x coth x 의 멱급수]]의 (2)를 $t = \frac{1}{2}$로 쓴다. $|t| < 1$이고 $t^{2k} = \frac{1}{4^k}$이므로 그 급수는 절대수렴하고
$$
\begin{aligned}
&\frac{\pi}{2}\coth\frac{\pi}{2} \\
&\quad = 1 + 2\sum_{k=1}^{\infty} \frac{(-1)^{k+1}\zeta(2k)}{4^k}
\end{aligned}
$$
이다. $1$을 빼고 $2$로 나누면 된다.

**2.** 자연수 $n$에 대하여 등비급수([[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii))에 의해
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \Bigl(\frac{1}{4n^2}\Bigr)^k = \frac{1}{4n^2 - 1} \\
&\quad = \frac{1}{2}\Bigl(\frac{1}{2n - 1} - \frac{1}{2n + 1}\Bigr)
\end{aligned}
$$
이다. $n = 1$부터 $N$까지 더하면 $\frac{1}{2}\bigl(1 - \frac{1}{2N + 1}\bigr)$이므로 $n$에 대한 급수의 합은 $\frac{1}{2}$이다. $\bigl(\frac{1}{4n^2}\bigr)^k$는 모두 $0$ 이상이고 $n$마다 더한 반복합이 유한하므로 [[nonnegative-double-series|0 이상인 이중급수의 합의 순서 바꾸기]]의 (2)와 (4)의 (i)에 의해 순서를 바꿀 수 있고
$$
\begin{aligned}
\frac{1}{2} &= \sum_{k=1}^{\infty} \sum_{n=1}^{\infty} \Bigl(\frac{1}{4n^2}\Bigr)^k \\
&= \sum_{k=1}^{\infty} \frac{\zeta(2k)}{4^k}
\end{aligned}
$$
이다.
:::

:::exercise[부호를 번갈아 붙인 가우스 합]
양의 실수 $t$에 대하여
$$
\begin{aligned}
a(t) &= 1 \\
&\quad + 2\sum_{n=1}^{\infty} (-1)^n\exp\Bigl(-\frac{\pi n^2}{t}\Bigr)
\end{aligned}
$$
로 두자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &a(t) \\
   &\ = 2\sqrt{t}\sum_{m=0}^{\infty} \exp\bigl(-\pi t(m + \tfrac{1}{2})^2\bigr)
   \end{aligned}
   $$
2. 모든 양의 실수 $t$에서
   $$
   0 < a(t) \le \frac{2\sqrt{t}\,\exp(-\pi t/4)}{1 - \exp(-\pi t)}
   $$
   임을 보여라.
:::

:::solution
**1.** [[poisson-summation-examples|푸아송 합 공식의 예]]의 (1)에 $x = \frac{1}{2}$을 넣으면 $\cos(\pi n) = (-1)^n$이므로 오른쪽은 $a(t)$이고
$$
\begin{gathered}
a(t) = \sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} z_n, \\
z_n = \exp\bigl(-\pi t(n + \tfrac{1}{2})^2\bigr)
\end{gathered}
$$
이다. 이 양쪽 합은 양쪽으로 절대수렴하므로 [[periodization|함수의 주기화]]의 (1)의 (i)에 의해 극한은 $\sum_{n=0}^{\infty} z_n + \sum_{n=1}^{\infty} z_{-n}$이다. $n \ge 1$이면 $\bigl(-n + \frac{1}{2}\bigr)^2 = \bigl((n - 1) + \frac{1}{2}\bigr)^2$이므로 $z_{-n} = z_{n-1}$이고, 둘째 급수의 합은 첫째 급수의 합과 같다. 따라서 $a(t) = 2\sqrt{t}\sum_{m=0}^{\infty} z_m$이다.

**2.** 1의 급수의 항은 모두 양수이므로 $a(t) > 0$이다. $0$ 이상인 정수 $m$에서 $m^2 \ge 0$이므로
$$
\Bigl(m + \frac{1}{2}\Bigr)^2 = m^2 + m + \frac{1}{4} \ge m + \frac{1}{4}
$$
이고 $z_m \le \exp\bigl(-\frac{\pi t}{4}\bigr)\exp(-\pi t)^m$이다. $0 < \exp(-\pi t) < 1$이므로 등비급수의 합([[sum-of-a-series|급수의 합의 기호]]의 (6)의 (i))으로 비교하면
$$
\sum_{m=0}^{\infty} z_m \le \frac{\exp(-\pi t/4)}{1 - \exp(-\pi t)}
$$
이고, $2\sqrt{t}$를 곱하면 된다. 이를테면 $t = 4$이면 $a(4)$는 $4\exp(-\pi)$, 곧 약 $0.1729$에 아주 가깝다. 원래의 급수에서는 부호가 번갈아 나오므로 $a(t)$가 양수라는 것도 곧바로 보이지 않는다.
:::

:::exercise[홀수의 제곱에 t² 을 더한 수의 역수의 합]
양의 실수 $t$에 대하여
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \frac{1}{(2k - 1)^2 + t^2} \\
&\quad = \frac{\pi}{4t}\cdot\frac{\sinh(\pi t/2)}{\cosh(\pi t/2)}
\end{aligned}
$$
임을 보여라.
:::

:::solution
[[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]의 (2)를 $2t$로 나누면, 모든 양의 실수 $t$에서
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{1}{n^2 + t^2} = B(t), \\
B(t) = \frac{\pi\coth(\pi t)}{2t} - \frac{1}{2t^2}
\end{gathered}
$$
이다. 짝수 번호의 항만 모으면
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \frac{1}{(2k)^2 + t^2} \\
&\quad = \frac{1}{4}\sum_{k=1}^{\infty} \frac{1}{k^2 + (t/2)^2} \\
&\quad = \frac{1}{4}B\Bigl(\frac{t}{2}\Bigr) \\
&\quad = \frac{\pi\coth(\pi t/2)}{4t} - \frac{1}{2t^2}
\end{aligned}
$$
이다. $2K$번째까지의 부분합을 홀수 번호와 짝수 번호로 나누고 $K$를 크게 하면, 구하는 급수는 수렴하고 그 합은
$$
\begin{aligned}
&B(t) - \frac{1}{4}B\Bigl(\frac{t}{2}\Bigr) \\
&\quad = \frac{\pi}{4t}\Bigl(2\coth(\pi t) - \coth\frac{\pi t}{2}\Bigr)
\end{aligned}
$$
이다. $y = \frac{\pi t}{2}$로 두고 $c = \cosh y$, $s = \sinh y$로 쓰면 $s > 0$이고, 덧셈 공식([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5))에 의해 $\cosh(2y) = c^2 + s^2$, $\sinh(2y) = 2sc$이다. 그래서
$$
\begin{aligned}
2\coth(2y) - \coth y &= \frac{c^2 + s^2}{sc} - \frac{c}{s} \\
&= \frac{s}{c}
\end{aligned}
$$
이고, 이것을 넣으면 구하는 식이다.
:::

:::exercise[n² + 1 의 제곱의 역수의 합]
1. 모든 양의 실수 $t$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} \frac{1}{(t^2 + n^2)^2} \\
   &\quad = \frac{\pi^2}{4t^2(\sinh(\pi t))^2} \\
   &\qquad + \frac{\pi\coth(\pi t)}{4t^3} - \frac{1}{2t^4}
   \end{aligned}
   $$
   임을 보여라.
2. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(n^2 + 1)^2}$의 값을 식으로 쓰고 소수점 아래 넷째 자리까지 어림하여라.
:::

:::solution
**1.** $t_0$을 양의 실수라 하고 $a = \frac{t_0}{2}$, $b = 2t_0$으로 두자. $[a, b]$ 위에서 $f_n(t) = \frac{1}{t^2 + n^2}$은 연속미분가능하고
$$
\begin{gathered}
f_n'(t) = -\frac{2t}{(t^2 + n^2)^2}, \\
|f_n'(t)| \le \frac{2b}{n^4}
\end{gathered}
$$
이다. 오른쪽의 급수는 수렴하므로([[comparison-test|비교 판정법]]의 (6)) [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 $(f_n')$의 함수항 급수는 $[a, b]$ 위에서 고르게 수렴한다. 또 [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]의 (2)를 $2t$로 나누면 $[a, b]$의 모든 $t$에서 $(f_n(t))$의 급수는 수렴하고
$$
\sum_{n=1}^{\infty} \frac{1}{t^2 + n^2} = \frac{\pi\coth(\pi t)}{2t} - \frac{1}{2t^2}
$$
이다. [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]의 (1)에 의해 양쪽을 $t = t_0$에서 미분할 수 있다. $\cosh' = \sinh$, $\sinh' = \cosh$와 $(\cosh x)^2 - (\sinh x)^2 = 1$([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4), (2))에서 $x \ne 0$일 때 $\coth'(x) = -\frac{1}{(\sinh x)^2}$이므로, $t_0$을 $t$로 쓰면
$$
\begin{aligned}
&-2t\sum_{n=1}^{\infty} \frac{1}{(t^2 + n^2)^2} \\
&\quad = -\frac{\pi^2}{2t(\sinh(\pi t))^2} \\
&\qquad - \frac{\pi\coth(\pi t)}{2t^2} + \frac{1}{t^3}
\end{aligned}
$$
이다. $-2t$로 나누면 구하는 식이고, $t_0$은 아무 양의 실수여도 된다.

**2.** 1에 $t = 1$을 넣으면
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \frac{1}{(n^2 + 1)^2} \\
&\quad = \frac{\pi^2}{4(\sinh\pi)^2} + \frac{\pi\coth\pi}{4} - \frac{1}{2}
\end{aligned}
$$
이다. $\sinh\pi = 11.5487\ldots$, $\coth\pi = 1.00374\ldots$이므로 세 항은 차례로 $0.0185$, $0.7883$, $-0.5$에 가깝고 합은 약 $0.3068$이다. 처음 두 항의 합 $\frac{1}{4} + \frac{1}{25} = 0.29$보다 조금 크다.
:::

:::exercise[정수만큼 옮긴 역수의 제곱의 합]
$S(0) = 1$이고 $x \ne 0$이면 $S(x) = \bigl(\frac{\sin(\pi x)}{\pi x}\bigr)^2$인 함수 $S : \mathbb{R} \to \mathbb{R}$를 생각한다. 3단원 연습문제 '사인 몫의 제곱과 네제곱의 이상적분'에서 $S$가 알맞게 감소하고, 모든 실수 $\xi$에서 $\mathsf{F}S(\xi) = \max\{1 - |\xi|,\ 0\}$임을 보았다.

1. $f$와 $\mathsf{F}f$가 모두 알맞게 감소하고 $0$이 아닌 모든 정수 $n$에서 $\mathsf{F}f(n) = 0$이면, 모든 실수 $x$에서 $\displaystyle\lim_{N \to \infty} \sum_{n=-N}^{N} f(x + n) = \int_{-\infty}^{\infty} f$임을 보여라.
2. $x$가 정수가 아닌 실수이면
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{(x + n)^2} \\
   &\quad = \frac{\pi^2}{(\sin(\pi x))^2}
   \end{aligned}
   $$
   임을 보여라.
3. $x = \frac{1}{4}$을 넣어 $\displaystyle\lim_{N \to \infty} \sum_{n=-N}^{N} \frac{1}{(4n + 1)^2}$을 구하여라.
:::

:::solution
**1.** $\mathsf{F}f$가 알맞게 감소하므로 [[poisson-summation-formula|푸아송 합 공식]]의 (4)의 (ii)에 의해 가정 (가)가 성립하고, (1)에 의해 왼쪽의 극한은
$$
\lim_{N \to \infty} \sum_{n=-N}^{N} \mathsf{F}f(n)\exp(2\pi i n x)
$$
이다. $n = 0$인 항만 남으므로 이 극한은 $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f$이다([[fourier-transform|푸리에 변환]]의 (4)).

**2.** $\mathsf{F}S$의 값은 $|\xi| \ge 1$에서 $0$이고 $\mathsf{F}S$는 연속이므로 알맞게 감소한다([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (5)를 $B_0 = B_2 = 1$로 쓴다). $0$이 아닌 정수 $n$에서 $\mathsf{F}S(n) = 0$이고 $\mathsf{F}S(0) = 1$이므로, 1에 의해 모든 실수 $x$에서
$$
\lim_{N \to \infty} \sum_{n=-N}^{N} S(x + n) = 1
$$
이다. $x$가 정수가 아니면 $x + n \ne 0$이고, 정수 $n$에 대하여 $\sin(\pi x + \pi n)$은 $\sin(\pi x)$이거나 $-\sin(\pi x)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2))
$$
S(x + n) = \frac{(\sin(\pi x))^2}{\pi^2(x + n)^2}
$$
이다. $\sin(\pi x) \ne 0$이므로(그 항목의 (5)) 양쪽을 $\frac{(\sin(\pi x))^2}{\pi^2}$으로 나누면 구하는 식이다.

**3.** $\bigl(\sin\frac{\pi}{4}\bigr)^2 = \frac{1}{2}\bigl(1 - \cos\frac{\pi}{2}\bigr) = \frac{1}{2}$이므로([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)) 2의 오른쪽은 $2\pi^2$이다. $\frac{1}{(\frac{1}{4} + n)^2} = \frac{16}{(4n + 1)^2}$이므로 구하는 극한은 $\frac{2\pi^2}{16} = \frac{\pi^2}{8}$이다. 정수 $n$에 대한 $|4n + 1|$의 값은 $1, 5, 9, \ldots$와 $3, 7, 11, \ldots$이므로 이것은 홀수의 제곱의 역수의 합이고, [[pointwise-convergence-examples|점별 수렴의 예]]의 (2)의 값과 맞는다.
:::

:::exercise[점을 등간격으로 찍은 합과 적분의 차]
$0 < t \le 1$인 실수 $t$와 알맞게 감소하는 함수 $f$에 대하여
$$
\begin{aligned}
e_f(t) &= t\,\lim_{N \to \infty} \sum_{n=-N}^{N} f(tn) \\
&\quad - \int_{-\infty}^{\infty} f
\end{aligned}
$$
로 두자. 간격이 $t$인 점에서 찍은 값으로 적분을 어림할 때의 오차이다.

1. $f(x) = \exp(-\pi x^2)$이면
   $$
   0 < e_f(t) \le \frac{2\exp(-\pi/t^2)}{1 - \exp(-\pi/t^2)}
   $$
   임을 보이고, $t = \frac{1}{2}$일 때 $e_f(t) < 2 \cdot 10^{-5}$임을 보여라.
2. $f(x) = \exp(-2\pi|x|)$이면
   $$
   \frac{t^2}{\pi} \le e_f(t) \le \frac{\pi t^2}{3}
   $$
   임을 보여라.
:::

:::solution
두 함수 모두 $\mathsf{F}f$가 알맞게 감소하므로([[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2), [[fourier-transform-examples|푸리에 변환의 예]]의 (2)) [[poisson-summation-formula|푸아송 합 공식]]의 (4)의 (ii)에 의해 (3)을 쓸 수 있다. $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f$이고 두 함수의 $\mathsf{F}f$는 짝함수이므로, [[periodization|함수의 주기화]]의 (1)의 (i)에 의해
$$
e_f(t) = 2\sum_{n=1}^{\infty} \mathsf{F}f\Bigl(\frac{n}{t}\Bigr)
$$
이다.

**1.** $\mathsf{F}f(\xi) = \exp(-\pi\xi^2)$이므로 항은 모두 양수이고 $e_f(t) > 0$이다. 자연수 $n$에서 $n^2 \ge n$이므로 $c = \exp\bigl(-\frac{\pi}{t^2}\bigr)$로 두면 $0 < c < 1$이고
$$
\begin{aligned}
e_f(t) &= 2\sum_{n=1}^{\infty} \exp\Bigl(-\frac{\pi n^2}{t^2}\Bigr) \\
&\le 2\sum_{n=1}^{\infty} c^n = \frac{2c}{1 - c}
\end{aligned}
$$
이다([[sum-of-a-series|급수의 합의 기호]]의 (4)의 (iii), (6)의 (iii)). $t = \frac{1}{2}$이면 $c = \exp(-4\pi)$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이고 $\exp(-12) < 6.2 \cdot 10^{-6}$이므로
$$
\frac{2c}{1 - c} < 1.3 \cdot 10^{-5} < 2 \cdot 10^{-5}
$$
이다. 실제 값은 약 $7.0 \cdot 10^{-6}$이다.

**2.** $\mathsf{F}f(\xi) = \frac{1}{\pi(1 + \xi^2)}$이므로
$$
\begin{aligned}
e_f(t) &= \frac{2}{\pi}\sum_{n=1}^{\infty} \frac{1}{1 + n^2/t^2} \\
&= \frac{2t^2}{\pi}\sum_{n=1}^{\infty} \frac{1}{t^2 + n^2}
\end{aligned}
$$
이다. 급수의 항은 모두 양수이므로 합은 첫 항 $\frac{1}{t^2 + 1}$ 이상이고, $t \le 1$이므로 첫 항은 $\frac{1}{2}$ 이상이다. 따라서 $e_f(t) \ge \frac{t^2}{\pi}$이다. 또 $\frac{1}{t^2 + n^2} \le \frac{1}{n^2}$이므로 합은 $\frac{\pi^2}{6}$ 이하이고([[pointwise-convergence-examples|점별 수렴의 예]]의 (3)) $e_f(t) \le \frac{2t^2}{\pi}\cdot\frac{\pi^2}{6} = \frac{\pi t^2}{3}$이다.

간격을 반으로 줄일 때 1의 위쪽 어림에서 $\exp(-\pi/t^2)$은 네제곱이 되지만, 2의 오차는 $t^2$에 비례하는 두 수 사이에 있다. $0$에서 꺾인 함수의 오차는 가우스 함수의 오차처럼 빨리 줄지 않는다.
:::
