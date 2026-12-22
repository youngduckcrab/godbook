---
title: 가우스 핵
title_en: The Gauss Kernel
aliases: [가우시안 핵, 가우스 핵과의 합성곱, Gauss kernel, Gaussian kernel]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "42B08"]
level: undergrad
summary: "양수 t 마다 적분이 1 이고 t 가 작을수록 0 가까이에 몰리는 종 모양의 함수를 가우스 핵이라 한다. 알맞게 감소하는 함수와 가우스 핵의 합성곱은 t 가 0 에 가까워질 때 실수 전체에서 고르게 원래 함수에 가까워진다."
requires: [complex-field, complex-triangle-inequality, exponential-function, laws-of-exponential-function, square-root-exists, definition-of-pi, even-and-odd-functions, continuity-of-complex-operations, p-integrals, uniformly-continuous-map, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, limits-of-improper-integrals, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, fourier-transform-of-gaussian, convolution-on-the-line]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, Definition 15.1 (p.87), Example 15.2 (p.88), Example 15.6 (pp.90–91), Theorem 15.7 (p.92); 16장 Fourier transforms in L¹(ℝ^d), and Fourier inversion, Example 16.3 과 Table 16.1 (p.96)"
    checked: original
    note: "d = 1 일 때 출처의 가우스 핵은 G(x) = (2π)^{−1/2}exp(−x²/2) 로 만든 G_ω(x) = ωG(ωx) 이다. 이 항목의 핵은 t = 2π/ω² 으로 둔 것이고, ω 가 커지는 것이 t 가 0 에 가까워지는 것이다. (1)의 (ii)의 𝖥𝖪_t 는 Table 16.1 의 가우스 함수의 줄이다. (1)의 적분과 (2)는 출처가 summability kernel 이라 부르는 조건 (SR1), (SR3)이며, 출처는 (SR3)을 우세 수렴 정리로 보인다. 이 항목은 지수함수의 어림으로 상수를 밝힌다. (3)의 (ii)는 출처 Theorem 15.7 의 (b)를 가우스 핵에 쓴 것이다. 출처는 무한대에서 0 으로 가는 연속함수로 진술하고 고른 연속을 쓴다. (3)의 (i)의 부등식은 그 논법의 어림을 밝힌 것이다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/Inversion.lean, 보조정리 tendsto_integral_gaussian_smul' (110–157)"
    checked: original
    note: "출처는 가우스 함수를 곱한 적분이 f 가 연속인 점에서 f 의 값으로 수렴한다는 것을 보인다. (3)의 (ii)의 뒷부분과 같은 내용이고, 이 항목은 모든 x 에서 고른 꼴로 진술한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
실수의 지수함수 $\exp$는 [[exponential-function]], 제곱근 $\sqrt{t}$는 [[square-root-exists|제곱근의 존재]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 짝함수는 [[even-and-odd-functions|짝함수와 홀함수]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}$와 괄호 안에 식을 적는 기호는 [[fourier-transform|푸리에 변환]], 합성곱 $f * g$는 [[convolution-on-the-line|ℝ 위의 합성곱]]의 것이다.

**가우스 핵.** 양의 실수 $t$에 대하여
$$
\mathsf{K}_t(x) = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi x^2}{t}\Bigr)
$$
으로 정한 함수 $\mathsf{K}_t : \mathbb{R} \to \mathbb{R}$를 **가우스 핵**(Gauss kernel)이라 한다.

다음이 성립한다. 아래에서 $t$는 양의 실수이다.

1. (기본)
   - (i) $\mathsf{K}_t$는 짝함수이고 급감소함수이며, 모든 값이 양수이고 $\int_{-\infty}^{\infty} \mathsf{K}_t = 1$이다.
   - (ii) 모든 실수 $\xi$에서 $\mathsf{F}\bigl(\exp(-\pi t x^2)\bigr)(\xi) = \mathsf{K}_t(\xi)$이고 $\mathsf{F}\mathsf{K}_t(\xi) = \exp(-\pi t\xi^2)$이다.
2. ($0$ 가까이에 몰린다) 모든 양의 실수 $\delta$에 대하여
   $$
   0 \le 1 - \int_{-\delta}^{\delta} \mathsf{K}_t \le \frac{2\sqrt{t}}{\pi\delta}
   $$
   이다.
3. (**합성곱은 원래 함수에 가깝다**) $f : \mathbb{R} \to \mathbb{C}$가 상수 $A$로 알맞게 감소한다고 하자.
   - (i) (오차) $\delta > 0$과 $\omega \ge 0$이 실수이고, $|u - v| \le \delta$인 모든 실수 $u$, $v$에서 $|f(u) - f(v)| \le \omega$이면, 모든 실수 $x$에서
     $$
     \begin{aligned}
     &|(f * \mathsf{K}_t)(x) - f(x)| \\
     &\quad \le \omega + \frac{4A\sqrt{t}}{\pi\delta}
     \end{aligned}
     $$
     이다.
   - (ii) (고른 근사) 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $t_0$이 있어, $0 < t \le t_0$인 모든 $t$와 모든 실수 $x$에서 $|(f * \mathsf{K}_t)(x) - f(x)| < \varepsilon$이다. 특히 모든 실수 $x$에서 $\lim_{n \to \infty} (f * \mathsf{K}_{1/n})(x) = f(x)$이다.
:::

:::english
The exponential function $\exp$ of a real variable, the square root $\sqrt{t}$, the number $\pi$, even functions, and the convention of writing a real number where a complex number is expected are those of their entries. The improper integral $\int_{-\infty}^{\infty}$, moderate decrease and its constant, rapidly decreasing functions, the Fourier transform $\mathsf{F}$ with the notation of a formula in parentheses, and the convolution $f * g$ are those of the corresponding entries.

**Gauss kernel.** For a positive real number $t$, the function $\mathsf{K}_t : \mathbb{R} \to \mathbb{R}$ defined by
$$
\mathsf{K}_t(x) = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi x^2}{t}\Bigr)
$$
is called the **Gauss kernel**.

The following hold. Here $t$ is a positive real number.

1. (Basics)
   - (i) $\mathsf{K}_t$ is even and rapidly decreasing, all its values are positive, and $\int_{-\infty}^{\infty} \mathsf{K}_t = 1$.
   - (ii) For every real $\xi$, $\mathsf{F}\bigl(\exp(-\pi t x^2)\bigr)(\xi) = \mathsf{K}_t(\xi)$ and $\mathsf{F}\mathsf{K}_t(\xi) = \exp(-\pi t\xi^2)$.
2. (Concentration near $0$) For every positive real number $\delta$,
   $$
   0 \le 1 - \int_{-\delta}^{\delta} \mathsf{K}_t \le \frac{2\sqrt{t}}{\pi\delta}.
   $$
3. (**The convolution is close to the function**) Let $f : \mathbb{R} \to \mathbb{C}$ be of moderate decrease with constant $A$.
   - (i) (Error) If $\delta > 0$ and $\omega \ge 0$ are real numbers such that $|f(u) - f(v)| \le \omega$ for all real $u$, $v$ with $|u - v| \le \delta$, then for every real $x$
     $$
     \begin{aligned}
     &|(f * \mathsf{K}_t)(x) - f(x)| \\
     &\quad \le \omega + \frac{4A\sqrt{t}}{\pi\delta}.
     \end{aligned}
     $$
   - (ii) (Uniform approximation) For every positive real number $\varepsilon$ there is a positive real number $t_0$ such that $|(f * \mathsf{K}_t)(x) - f(x)| < \varepsilon$ for all $t$ with $0 < t \le t_0$ and all real $x$. In particular $\lim_{n \to \infty} (f * \mathsf{K}_{1/n})(x) = f(x)$ for every real $x$.
:::

## 직관

$\mathsf{K}_t$의 그래프는 종 모양입니다. $t$를 줄이면 폭은 $\sqrt{t}$에 비례해 좁아지고 높이는 $\frac{1}{\sqrt{t}}$로 커지며, 넓이는 늘 $1$입니다. 그래서 $(f * \mathsf{K}_t)(x)$는 $x$ 둘레의 $f$의 값을 종 모양의 무게로 평균한 것이고, $t$가 작으면 $x$에 아주 가까운 값만 평균에 들어갑니다.

평균과 $f(x)$의 차이는 두 곳에서 생깁니다. 가까운 곳, 곧 $|y| \le \delta$에서는 $f(x - y)$와 $f(x)$가 비슷합니다. 먼 곳에서는 $f$의 값이 다를 수 있지만 무게의 합이 (2)에 의해 작습니다. (3)의 (i)의 두 항이 이 둘입니다. $f$는 고르게 연속이므로 가까운 곳의 차이를 모든 $x$에서 한꺼번에 줄일 수 있고, 그래서 근사도 모든 $x$에서 고릅니다.

푸리에 변환 쪽에서 보면 합성곱은 곱이 되므로, $f$를 $\mathsf{K}_t$로 평균하는 일은 $\mathsf{F}f(\xi)$에 $\exp(-\pi t\xi^2)$을 곱하는 일입니다. $\xi$가 큰 곳, 곧 빠른 진동일수록 많이 줄어듭니다.

푸리에 급수에서 [[fejer-kernel|페예르 핵]]이 하던 일을 실수 전체에서 하는 것이 이 핵입니다. 다만 페예르 핵은 주기함수이고 한 주기에서 적분합니다.

## 증명

:::idea
(1)은 가우스 함수의 변환 공식이다. (2)는 $\exp(-s) \le \frac{1}{s}$로 꼬리를 $\frac{1}{x^2}$의 상수배로 누른다. (3)은 $\mathsf{K}_t$의 적분이 $1$이라는 것으로 차를 하나의 적분으로 쓰고 $|y| \le \delta$와 그 밖으로 나눈다.
:::

:::proof
**(1).** (i) 지수함수의 값은 양수이고 $(-x)^2 = x^2$이므로 $\mathsf{K}_t$의 값은 양수이고 $\mathsf{K}_t$는 짝함수이다. [[rapidly-decreasing-function|급감소함수]]의 (4)에서 $t$ 자리에 $1/t$를 넣고 (2)로 상수배하면 $\mathsf{K}_t$는 급감소한다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)의 둘째 식에 $1/t$를 넣으면 $\int_{-\infty}^{\infty} \exp(-\pi x^2/t)\,dx = \sqrt{t}$이므로 $\int_{-\infty}^{\infty} \mathsf{K}_t = 1$이다.

(ii) 첫 식은 같은 항목의 (1) 그대로이다. 그 식에 $1/t$를 넣으면 $\exp(-\pi x^2/t)$의 변환은 $\sqrt{t}\exp(-\pi t\xi^2)$이고, $\frac{1}{\sqrt{t}}$을 곱하면([[fourier-transform|푸리에 변환]]의 (3)) 둘째 식이다.

**(2).** [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (2)에 의해 $s > 0$이면 $\exp(-s) \le \frac{1}{1 + s} \le \frac{1}{s}$이다. $x \ne 0$일 때 $s = \pi x^2/t$로 두면
$$
\mathsf{K}_t(x) \le \frac{1}{\sqrt{t}} \cdot \frac{t}{\pi x^2} = \frac{\sqrt{t}}{\pi x^2}
$$
이다. [[p-integrals|p-적분]]의 (1)에 의해 $\int_\delta^\infty x^{-2}\,dx = \frac{1}{\delta}$이므로 $\int_\delta^\infty \mathsf{K}_t \le \frac{\sqrt{t}}{\pi\delta}$이고, $\mathsf{K}_t$는 짝함수이므로 $\int_{-\infty}^{-\delta} \mathsf{K}_t$도 같은 값이다([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (ii)). [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)을 두 번 쓰면 $1 - \int_{-\delta}^{\delta} \mathsf{K}_t$는 이 두 적분의 합이다.

**(3).** (i) $x$를 고정하자. $\int_{-\infty}^{\infty} \mathsf{K}_t = 1$이므로
$$
\begin{aligned}
&(f * \mathsf{K}_t)(x) - f(x) \\
&\quad = \int_{-\infty}^{\infty} \bigl(f(x - y) - f(x)\bigr) \\
&\qquad\qquad \cdot \mathsf{K}_t(y)\,dy
\end{aligned}
$$
이다. 피적분함수의 절댓값을 $h(y)$라 하자. $h$는 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)), $|f| \le A$이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)) [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $h \le 2A\,\mathsf{K}_t$이다. $|y| \le \delta$이면 $h(y) \le \omega\,\mathsf{K}_t(y)$이므로
$$
\int_{-\delta}^{\delta} h \le \omega\int_{-\delta}^{\delta} \mathsf{K}_t \le \omega
$$
이다. 또 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (8)의 (i)과 위의 (2)에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} h - \int_{-\delta}^{\delta} h \\
&\quad \le 2A\Bigl(1 - \int_{-\delta}^{\delta} \mathsf{K}_t\Bigr) \\
&\quad \le \frac{4A\sqrt{t}}{\pi\delta}
\end{aligned}
$$
이다. 두 식을 더하면 $\int_{-\infty}^{\infty} h$의 어림이 나오고, 왼쪽 차의 절댓값은 $\int_{-\infty}^{\infty} h$ 이하이다.

(ii) $f$는 [[uniformly-continuous-map|고르게 연속]]이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)) $\delta' > 0$이 있어 $|u - v| < \delta'$이면 $|f(u) - f(v)| < \frac{\varepsilon}{2}$이다. $\delta = \delta'/2$, $\omega = \varepsilon/2$로 두면 (i)의 가정이 성립한다. $\sqrt{t_0} = \frac{\pi\delta\varepsilon}{8A + 8}$이 되도록 $t_0 > 0$을 정하면, $0 < t \le t_0$일 때
$$
\frac{4A\sqrt{t}}{\pi\delta} \le \frac{4A\varepsilon}{8A + 8} < \frac{\varepsilon}{2}
$$
이므로 (i)이 결론을 준다. $n \ge 1/t_0$이면 $1/n \le t_0$이므로 마지막 주장도 성립한다.
:::

## 예시와 반례

:::example[가우스 함수를 평균하면 다시 가우스 함수]
$f(x) = \exp(-\pi x^2)$이라 합시다.
$$
\begin{aligned}
&(x - y)^2 + \frac{y^2}{t} \\
&\quad = \frac{x^2}{1 + t} + \frac{1 + t}{t}\Bigl(y - \frac{tx}{1 + t}\Bigr)^2
\end{aligned}
$$
이므로 $y$에 대해 적분하면
$$
\begin{aligned}
&(f * \mathsf{K}_t)(x) \\
&\quad = \frac{1}{\sqrt{1 + t}}\exp\Bigl(-\frac{\pi x^2}{1 + t}\Bigr)
\end{aligned}
$$
입니다. $t$가 $0$에 가까워지면 $f(x)$에 가까워지고, $t$가 크면 낮고 넓어집니다. $x = 0$에서의 차이는 $1 - \frac{1}{\sqrt{1 + t}}$이고 $\frac{t}{2}$ 이하입니다.
:::

:::example[뾰족한 점에서의 근사]
$f(x) = \exp(-2\pi|x|)$이고 $x = 0$이라 합시다. $0 \le 1 - \exp(-2\pi|y|) \le 2\pi|y|$이므로
$$
\begin{aligned}
0 &\le 1 - (f * \mathsf{K}_t)(0) \\
&\le 2\pi\int_{-\infty}^{\infty} |y|\,\mathsf{K}_t(y)\,dy \\
&= 2\pi \cdot \frac{\sqrt{t}}{\pi} = 2\sqrt{t}
\end{aligned}
$$
입니다. $y \ge 0$에서 $y\exp(-\pi y^2/t)$는 $-\frac{t}{2\pi}\exp(-\pi y^2/t)$의 도함수이므로 적분의 값이 이렇게 나옵니다. 평균은 봉우리의 값 $1$보다 작지만 $t$가 $0$에 가까워지면 $1$에 가까워집니다.
:::

:::counterexample[핵 자체에서는 극한과 이상적분의 순서를 바꿀 수 없다]
$(0, \infty)$ 위에서 $\mathsf{K}_{1/n}$을 봅시다. (2)의 증명의 어림에 의해 $\mathsf{K}_{1/n}(x) \le \frac{1}{\pi\sqrt{n}\,x^2}$이므로, $(0, \infty)$에 들어 있는 모든 닫힌구간 위에서 $\mathsf{K}_{1/n}$은 $0$으로 고르게 수렴합니다. 그러나 $\int_0^\infty \mathsf{K}_{1/n} = \frac{1}{2}$이므로 적분은 $0$으로 가지 않습니다. 따라서 [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 (나)처럼 모든 $\mathsf{K}_{1/n}$을 한꺼번에 누르면서 이상적분이 수렴하는 함수는 없습니다.
:::

## 확인 질문

:::check[f 가 영함수이면 (3)의 (i)은 무엇을 말하는가?]
$A = 0$, $\omega = 0$으로 둘 수 있고 오른쪽은 $0$입니다. 실제로 $f * \mathsf{K}_t$는 영함수이므로 양쪽이 모두 $0$입니다. (ii)의 증명에서 분모를 $8A$가 아니라 $8A + 8$로 둔 것은 $A = 0$일 때에도 $t_0$을 정하기 위해서입니다.
:::

:::check[(2)의 어림은 δ 에 비해 t 가 클 때도 쓸모가 있는가?]
없습니다. $2\sqrt{t} \ge \pi\delta$이면 오른쪽이 $1$ 이상이고, $1 - \int_{-\delta}^{\delta} \mathsf{K}_t$는 늘 $1$보다 작으므로 새로 알려 주는 것이 없습니다. (2)는 $\delta$를 먼저 정하고 $t$를 그에 맞추어 작게 할 때 쓰는 어림입니다.
:::
