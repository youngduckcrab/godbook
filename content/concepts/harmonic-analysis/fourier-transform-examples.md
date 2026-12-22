---
title: 푸리에 변환의 예
title_en: Examples of Fourier Transforms
aliases: [exp(−2πt|x|) 의 푸리에 변환, 양쪽 지수함수의 푸리에 변환, 변환이 알맞게 감소하지 않는 함수, Fourier transform of a two-sided exponential, moderate decrease is not preserved by the Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "양수 t 에 대하여 exp(−2πt|x|) 의 푸리에 변환은 t/(π(t²+ξ²)) 이고, 알맞게 감소하지만 급감소하지 않는다. x·exp(−πx²) 의 변환은 −iξ·exp(−πξ²) 이다. 알맞게 감소하지만 그 푸리에 변환은 알맞게 감소하지 않는 함수의 예도 만든다."
requires: [complex-number, complex-exponential-function, definition-of-pi, absolute-value, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, complex-series, limits-of-exponential-logarithm-and-powers, derivative-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, improper-integral-of-complex-valued-function, fourier-transform-and-derivatives, fourier-transform-of-gaussian, sum-of-a-series, uniform-convergence-and-complex-valued-integrals, fourier-transform-of-rapidly-decreasing-functions]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Example 14.8 의 3번 (p.82), Table 14.1 (p.82); 15장 Fourier integrals: summability in norm, Example 15.5 (p.90)"
    checked: original
    note: "출처는 exp(−|x|) 의 변환을 두 반직선 위의 적분의 합 1/(1 + iξ) + 1/(1 − iξ) 로 구한다. (1)은 t 를 넣고 정규화를 바꾼 같은 계산이다. 예시 '한쪽만 남긴 지수함수를 다루지 않는 까닭'의 반직선 위의 적분은 그 합의 첫 항 1/(1 + iξ) 에 해당한다. (1)의 오른쪽의 함수는 Example 15.5 의 푸아송 핵 P_ω 에서 d = 1, ω = 1/t 로 둔 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 실수의 절댓값은 [[absolute-value]]의 것이다. 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 급감소한다는 것은 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}$와 괄호 안에 식을 적는 기호는 [[fourier-transform|푸리에 변환]]의 것이다. 복소수열의 급수의 합 $\sum_{k=1}^{\infty}$는 [[complex-series|복소 급수]]의 것이다. 아래에서 $t$는 양의 실수이고 $\xi$는 실수이다.

1. (양쪽 지수함수) $x$에서의 값이 $\exp(-2\pi t|x|)$인 함수는 알맞게 감소하고
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-2\pi t|x|)\bigr)(\xi) \\
   &\quad = \frac{t}{\pi(t^2 + \xi^2)}
   \end{aligned}
   $$
   이다.
2. ((1)의 변환의 감소) $\xi$에서의 값이 $\frac{t}{\pi(t^2 + \xi^2)}$인 함수는 상수 $\frac{1}{\pi}\bigl(t + \frac{1}{t}\bigr)$로 알맞게 감소하지만 급감소함수는 아니다.
3. (가우스 함수에 $x$를 곱한 것) $\mathsf{F}\bigl(x\exp(-\pi x^2)\bigr)(\xi) = -i\xi\exp(-\pi\xi^2)$이다.
4. (**변환이 알맞게 감소하지 않는 함수**) 모든 실수 $x$에서
   $$
   \begin{aligned}
   f(x) &= \exp(-\pi x^2) \\
   &\qquad \cdot \sum_{k=1}^{\infty} 2^{-k}\exp(2\pi i\,4^k x)
   \end{aligned}
   $$
   의 급수는 절대수렴하고, 이렇게 정한 $f : \mathbb{R} \to \mathbb{C}$는 알맞게 감소한다. 그 푸리에 변환은
   $$
   \begin{aligned}
   &\mathsf{F}f(\xi) \\
   &\quad = \sum_{k=1}^{\infty} 2^{-k}\exp\bigl(-\pi(\xi - 4^k)^2\bigr)
   \end{aligned}
   $$
   이고, 모든 자연수 $m$에서 $\mathsf{F}f(4^m) \ge 2^{-m}$이다. $\mathsf{F}f$는 알맞게 감소하지 않는다.
:::

:::english
Complex numbers, $i$, the complex exponential function $\exp$, the number $\pi$ and absolute values of real numbers are those of their entries. Moderate decrease, rapid decrease, the Fourier transform $\mathsf{F}$ and the notation with a formula in parentheses are those of the entries on functions of moderate decrease, on rapidly decreasing functions and on the Fourier transform. The sum $\sum_{k=1}^{\infty}$ of a series of complex numbers is that of the entry on complex series. Here $t$ is a positive real number and $\xi$ is a real number.

1. (Two-sided exponential) The function with value $\exp(-2\pi t|x|)$ at $x$ is of moderate decrease, and
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-2\pi t|x|)\bigr)(\xi) \\
   &\quad = \frac{t}{\pi(t^2 + \xi^2)}.
   \end{aligned}
   $$
2. (Decrease of the transform in (1)) The function with value $\frac{t}{\pi(t^2 + \xi^2)}$ at $\xi$ is of moderate decrease with constant $\frac{1}{\pi}\bigl(t + \frac{1}{t}\bigr)$, but it is not rapidly decreasing.
3. (A Gaussian multiplied by $x$) $\mathsf{F}\bigl(x\exp(-\pi x^2)\bigr)(\xi) = -i\xi\exp(-\pi\xi^2)$.
4. (**A function whose transform is not of moderate decrease**) For every real $x$ the series in
   $$
   \begin{aligned}
   f(x) &= \exp(-\pi x^2) \\
   &\qquad \cdot \sum_{k=1}^{\infty} 2^{-k}\exp(2\pi i\,4^k x)
   \end{aligned}
   $$
   converges absolutely, and the function $f : \mathbb{R} \to \mathbb{C}$ so defined is of moderate decrease. Its Fourier transform is
   $$
   \begin{aligned}
   &\mathsf{F}f(\xi) \\
   &\quad = \sum_{k=1}^{\infty} 2^{-k}\exp\bigl(-\pi(\xi - 4^k)^2\bigr),
   \end{aligned}
   $$
   and $\mathsf{F}f(4^m) \ge 2^{-m}$ for every natural number $m$. The function $\mathsf{F}f$ is not of moderate decrease.
:::

## 직관

(1)의 함수는 멀리서 지수함수로 작아지지만 $0$에 뾰족한 점이 있습니다. 변환은 한 식으로 깔끔하게 나오고, $\xi$가 크면 $1/\xi^2$ 정도로만 작아집니다. 함수가 한 점에서만 매끄럽지 않아도 변환이 작아지는 빠르기에 자국이 남습니다. $t = 1$이면 변환이 $\frac{1}{1 + \xi^2}$의 상수배이므로, 거꾸로 $\frac{1}{1 + x^2}$의 변환이 무엇일지도 짐작하게 합니다. 그 짐작을 증명하려면 변환에서 함수를 되찾는 반전 공식이 필요합니다.

(4)는 푸리에 변환을 다시 적분할 때 조심해야 하는 까닭을 보여 줍니다. 가우스 함수에 진동수 $4, 16, 64, \dots$의 진동을 점점 작은 계수 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$로 섞으면, 변환에는 $4, 16, 64, \dots$에 높이 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$인 봉우리가 서게 됩니다. 봉우리가 멀어지는 속도가 낮아지는 속도보다 훨씬 빨라서 $\frac{A}{1 + \xi^2}$으로는 누를 수 없습니다. 알맞게 감소하는 함수의 변환이 늘 알맞게 감소하는 것은 아니고, 그래서 $\mathsf{F}f$를 다시 적분하려면 $\mathsf{F}f$가 알맞게 감소하는지를 따로 확인해야 합니다.

## 증명

:::idea
(1)은 $0$에서 나누어 두 지수함수를 적분한다. (3)은 가우스 함수의 변환을 미분한 것이다. (4)는 부분합의 변환을 식으로 구하고, 부분합과의 차이가 $2^{-N}\exp(-\pi x^2)$으로 눌린다는 것으로 극한을 넘긴다.
:::

:::hint
(4)에서 $\mathsf{F}f$가 상수 $A$로 알맞게 감소한다고 하고 $\xi = 4^m$을 넣어 봅니다.
:::

:::proof
**(1).** $u(x) = \exp(-2\pi t|x|)$는 연속함수의 합성이므로 연속이고 $|u(x)| \le 1$이다. $y = |x|$로 두면 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $M > 0$이 있어 $y \ge M$이면 $y^2\exp(-2\pi t y) \le 1$이고, $y < M$이면 $y^2\exp(-2\pi t y) \le M^2$이다. 따라서 $x^2|u(x)| \le 1 + M^2$이고, [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (5)에 의해 $u$는 알맞게 감소한다.

$c = 2\pi(t + i\xi)$로 두면 $\operatorname{Re} c = 2\pi t > 0$이고, $x \ge 0$에서 $u(x)\exp(-2\pi i x\xi) = \exp(-cx)$이다. $P(x) = -\exp(-cx)/c$는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $P'(x) = \exp(-cx)$이고, $|P(x)| = \exp(-2\pi t x)/|c|$이므로 $[0, \infty)$에서 오른쪽 끝값이 $0$이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해
$$
\int_0^\infty \exp(-cx)\,dx = 0 - P(0) = \frac{1}{c}
$$
이다. $x \le 0$에서는 그 항목의 (2)의 (ii)로 뒤집으면 피적분함수가 $u(x)\exp(2\pi i x\xi)$, $x \ge 0$이 되므로, 위의 식에서 $\xi$를 $-\xi$로 바꾼 값 $\frac{1}{2\pi(t - i\xi)}$이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)에서 $p = 0$으로 두고 더하면
$$
\begin{aligned}
&\frac{1}{2\pi}\Bigl(\frac{1}{t + i\xi} + \frac{1}{t - i\xi}\Bigr) \\
&\quad = \frac{1}{2\pi} \cdot \frac{2t}{t^2 + \xi^2} = \frac{t}{\pi(t^2 + \xi^2)}
\end{aligned}
$$
이다.

**(2).** $v(\xi) = \frac{t}{\pi(t^2 + \xi^2)}$은 연속이다.
$$
\begin{aligned}
&\Bigl(1 + \frac{1}{t^2}\Bigr)(t^2 + \xi^2) \\
&\quad = 1 + \xi^2 + t^2 + \frac{\xi^2}{t^2} \ge 1 + \xi^2
\end{aligned}
$$
이므로 $v(\xi) \le \frac{t}{\pi}\bigl(1 + \frac{1}{t^2}\bigr)\frac{1}{1 + \xi^2}$이고 $t\bigl(1 + \frac{1}{t^2}\bigr) = t + \frac{1}{t}$이다. $\xi \ge t$이면 $t^2 + \xi^2 \le 2\xi^2$이므로 $\xi^3 v(\xi) \ge \frac{t\xi}{2\pi}$이고, 이것은 유계가 아니다. 따라서 $v$는 급감소하지 않는다.

**(3).** $G(x) = \exp(-\pi x^2)$은 급감소하므로 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (2)를 쓸 수 있다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)에 의해 $\mathsf{F}G(\xi) = \exp(-\pi\xi^2)$이므로
$$
\begin{aligned}
&-2\pi i\,\mathsf{F}\bigl(xG(x)\bigr)(\xi) = (\mathsf{F}G)'(\xi) \\
&\quad = -2\pi\xi\exp(-\pi\xi^2)
\end{aligned}
$$
이다. $-2\pi i$로 나누면 $\frac{1}{i} = -i$이므로 결론이 나온다.

**(4).** $f_k(x) = 2^{-k}\exp(2\pi i\,4^k x)\exp(-\pi x^2)$으로 두면 $|f_k(x)| = 2^{-k}\exp(-\pi x^2) \le 2^{-k}$이다. 급수 $\sum_{k=1}^{\infty} 2^{-k}$은 합이 $1$인 등비급수이고, 모든 자연수 $N$에서 $\sum_{k=N+1}^{\infty} 2^{-k} = 2^{-N}$이다([[sum-of-a-series]]의 (6)). [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)에 의해 $(f_k)$의 급수는 모든 $x$에서 절대수렴하고 그 합 $f$로 고르게 수렴하며, (2)에 의해 $f$는 연속이다. $\exp(-\pi x^2) \ne 0$이므로 진술의 급수도 절대수렴한다. $x$를 고정하고 그 항목의 (3)의 (i)과 같은 어림을 $M_k = 2^{-k}\exp(-\pi x^2)$으로 쓰면(정의역을 $\{x\}$로 둔다) $|f(x)| \le \exp(-\pi x^2)$이고, $F_N = f_1 + \dots + f_N$에 대하여 (3)의 (iii)에 의해
$$
|f(x) - F_N(x)| \le 2^{-N}\exp(-\pi x^2)
$$
이다. $\exp(-\pi x^2)$이 알맞게 감소하므로 $f$도 알맞게 감소한다.

[[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (3)에서 $t = 1$, $a = 4^k$로 두고 [[fourier-transform|푸리에 변환]]의 (3)을 쓰면
$$
\begin{aligned}
&\mathsf{F}F_N(\xi) \\
&\quad = \sum_{k=1}^{N} 2^{-k}\exp\bigl(-\pi(\xi - 4^k)^2\bigr)
\end{aligned}
$$
이다. 같은 (3)의 부등식과 $\int_{-\infty}^{\infty}\exp(-\pi x^2)\,dx = 1$에 의해 $|\mathsf{F}f(\xi) - \mathsf{F}F_N(\xi)| \le 2^{-N}$이므로, $N$을 크게 하면 $\mathsf{F}f(\xi)$는 진술의 급수의 합이다.

급수의 항은 모두 $0$ 이상이므로([[sum-of-a-series]]의 (4)의 (ii)) $\xi = 4^m$에서 $k = m$인 항만 남기면 $\mathsf{F}f(4^m) \ge 2^{-m}\exp(0) = 2^{-m}$이다. $\mathsf{F}f$가 상수 $A$로 알맞게 감소한다면 모든 자연수 $m$에서
$$
\begin{aligned}
A &\ge (1 + 16^m)\,\mathsf{F}f(4^m) \\
&\ge 16^m \cdot 2^{-m} = 8^m
\end{aligned}
$$
이어야 하는데 $8^m$은 유계가 아니다. 따라서 $\mathsf{F}f$는 알맞게 감소하지 않는다.
:::

## 예시와 반례

:::example[(1)의 양쪽을 한 점에서 견주어 보기]
$t = 1$, $\xi = 0$이면 왼쪽은 $\int_{-\infty}^{\infty}\exp(-2\pi|x|)\,dx = 2 \cdot \frac{1}{2\pi} = \frac{1}{\pi}$이고 오른쪽도 $\frac{1}{\pi}$입니다. $t = 1$, $\xi = 1$이면 오른쪽은 $\frac{1}{2\pi}$로 절반이 됩니다. 일반으로 $\xi = t$에서 변환의 값은 $0$에서의 값의 절반입니다. $t$가 클수록, 곧 함수가 좁을수록 변환이 넓어집니다.
:::

:::example[한쪽만 남긴 지수함수를 다루지 않는 까닭]
$x \ge 0$에서 $\exp(-2\pi x)$이고 $x < 0$에서 $0$인 함수는 $0$에서 연속이 아니므로 알맞게 감소하는 함수가 아닙니다. (1)의 증명에 나오는 반직선 위의 적분 $\frac{1}{2\pi(1 + i\xi)}$이 이 함수에서 얻는 값이고, 그 절댓값 $\frac{1}{2\pi\sqrt{1 + \xi^2}}$은 $\xi \ge 1$에서 $\frac{1}{2\pi\sqrt{2}\,\xi}$ 이상이어서 절댓값의 이상적분이 발산합니다. 두 반직선의 값을 더하면 큰 부분이 지워져 $\frac{1}{\xi^2}$ 정도로 작아집니다.
:::

:::counterexample[값이 모두 양수이지만 변환에 음수인 값이 있는 함수]
$h(x) = \bigl(x^2 + \frac{1}{100}\bigr)\exp(-\pi x^2)$은 값이 모두 양수입니다. [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (2)를 $x\exp(-\pi x^2)$과 (3)에 쓰면 $x^2\exp(-\pi x^2)$의 변환이 $\bigl(\frac{1}{2\pi} - \xi^2\bigr)\exp(-\pi\xi^2)$이므로, $\xi = 1$에서 변환의 값은 $\bigl(\frac{1}{2\pi} - 1 + \frac{1}{100}\bigr)\exp(-\pi) < 0$입니다.
:::

## 확인 질문

:::check[(4)의 f 는 급감소함수인가?]
아닙니다. 급감소함수라면 [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]의 (3)에 의해 $\mathsf{F}f$가 알맞게 감소해야 하는데 (4)와 어긋납니다. $x^n f(x)$는 $\exp(-\pi x^2)$ 덕분에 모든 $n$에서 유계이므로, 깨지는 것은 미분과 관련된 조건입니다.
:::

:::check[(1)에서 t 를 0 에 가깝게 하면 변환은 어떻게 되는가?]
$\xi \ne 0$이면 $\frac{t}{\pi(t^2 + \xi^2)} \le \frac{t}{\pi\xi^2}$이므로 $0$에 가까워지고, $\xi = 0$에서는 $\frac{1}{\pi t}$이므로 한없이 커집니다. 함수 $\exp(-2\pi t|x|)$은 $t$가 $0$에 가까워지면 모든 $x$에서 $1$에 가까워지고, 변환은 $0$ 근처로 몰립니다.
:::
