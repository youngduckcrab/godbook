---
title: 세타 함수의 멜린 적분
title_en: The Mellin Integral of the Theta Function
aliases: [세타 함수의 멜린 변환, 제타 함수의 적분 표시, "Mellin transform of the theta function", "integral representation of the zeta function"]
kind: theorem
field: number-theory
msc: ["11M06", "44A15"]
level: undergrad
summary: "Re s > 1 이면 (𝖳(t) − 1)/2 에 t^(s/2 − 1) 을 곱해 0 부터 무한대까지 적분한 값이 π^(−s/2) Γ(s/2) ζ(s) 와 같다. 급수의 항마다 감마함수의 적분을 계산하고 항별 적분 정리로 더한다. 이 이상적분이 절대수렴하는 것은 정확히 Re s > 1 일 때이다."
requires: [theta-function, riemann-zeta-function, complex-gamma-function, complex-power-of-a-positive-real, exponential-function, definition-of-pi, complex-number, complex-field, modulus-of-complex-number, improper-integral-of-complex-valued-function, termwise-integration-of-improper-integrals, calculus-of-complex-powers, continuity-of-complex-operations, real-power, uniform-convergence-and-complex-valued-integrals, complex-series, theta-function-estimates, p-integrals, zeta-at-even-integers]
proof: full
sources:
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, pp.6–7; 2.3절 Hamburger's Converse Theorem (1921), (2.23), p.12"
    checked: original
    note: "출처는 세타 함수를 앞에 1/2 을 붙여 정하므로 출처의 θ(it) − 1/2 이 이 항목의 (𝖳(t) − 1)/2 이다. p.7 은 Re s > 1/2 에서 π^(−s)Γ(s)ζ(2s) 를 항마다의 적분의 합으로, 다시 θ(it) − 1/2 의 적분으로 적는다. s 를 s/2 로 바꾸면 (2)의 등식이다. 합과 적분을 바꾸는 까닭은 그 자리에 적혀 있지 않고, 이 항목은 이상적분의 항별 적분 정리의 가정을 확인한다. 같은 등식이 2.3절의 (2.23)(p.12)에도 나온다."
  - ref: perez-marco-riemann-hypothesis
    loc: "2.4절 Second proof of the functional equation, pp.12–13"
    checked: original
    note: "출처는 ψ = (θ − 1)/2 로 두고, 감마함수의 적분에서 변수를 바꾼 항별 적분식(p.12 끝)과 그것을 더한 식(p.13 첫머리)을 적는다. 뒤의 식이 (2)이다. 세타 함수의 지수는 −n²πx² 으로 인쇄되어 있는데, 출처가 쓰는 변환식 θ(x) = x^(−1/2) θ(1/x) 와 항별 적분식은 지수가 −n²πx 일 때의 것이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.2절 Jacobi's theta function, pp.49–50"
    checked: original
    note: "(θ(it) − 1)/2 의 멜린 변환이 π^(−s)Γ(s)ζ(2s) 라는 식을 적고(p.49), 이 식에 필요한 합과 적분의 교환을 이 과제에 필요한 것보다 일반적으로 증명했다고 말한다(p.50)."
  - ref: mathlib4-fourier-gamma
    loc: "hasSum_mellin (Mathlib/NumberTheory/LSeries/MellinEqDirichlet.lean:24–67), hasSum_mellin_pi_mul_sq (MellinEqDirichlet.lean:118–132)"
    checked: original
    note: "지수함수를 더한 함수의 멜린 변환이 디리클레 급수에 감마함수를 곱한 것이라는 정리들이다. 가정은 s 의 실수부가 양수라는 것과 절댓값의 급수가 수렴한다는 것이고, 이 항목의 증명이 확인하는 것과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
세타 함수 $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$는 [[theta-function]], 리만 제타 함수 $\zeta$의 $1 < \operatorname{Re} s$에서의 값은 [[riemann-zeta-function]], $0 < \operatorname{Re} s$에서의 $\Gamma(s)$는 [[complex-gamma-function]], 양의 실수의 복소 거듭제곱은 [[complex-power-of-a-positive-real]], 실수의 지수함수 $\exp$는 [[exponential-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 이상적분 $\int_0^\infty$는 $(0, \infty)$ 위의 것이고, 그 수렴과 절대수렴은 [[improper-integral-of-complex-valued-function]]의 것이다.

$s$를 복소수, $\sigma = \operatorname{Re} s$라 하자. 다음이 성립한다.

1. (항마다의 적분) $0 < \sigma$이고 $n$이 자연수이면 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-\pi n^2 t)\,t^{s/2 - 1}\,dt \\
   &\quad = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,n^{-s}
   \end{aligned}
   $$
   이다.
2. (**세타 함수의 멜린 적분**) $1 < \sigma$이면 다음 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\frac{1}{2}\int_0^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t^{s/2 - 1}\,dt \\
   &\quad = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
   \end{aligned}
   $$
   이다.
3. (절댓값) $1 < \sigma$이면
   $$
   \begin{aligned}
   &\frac{1}{2}\int_0^\infty \bigl|(\mathsf{T}(t) - 1)\,t^{s/2 - 1}\bigr|\,dt \\
   &\quad = \pi^{-\sigma/2}\,\Gamma\Bigl(\frac{\sigma}{2}\Bigr)\,\zeta(\sigma)
   \end{aligned}
   $$
   이다.
4. (절대수렴하는 자리) $t$에서의 값이 $(\mathsf{T}(t) - 1)\,t^{s/2 - 1}$인 함수 $(0, \infty) \to \mathbb{C}$의 이상적분이 절대수렴하는 것은 정확히 $1 < \sigma$일 때이다.
:::

:::english
The theta function $\mathsf{T} : \mathbb{R}_{>0} \to \mathbb{R}$ is that of the entry on the theta function, the values of the Riemann zeta function $\zeta$ for $1 < \operatorname{Re} s$ those of the entry on the Riemann zeta function, $\Gamma(s)$ for $0 < \operatorname{Re} s$ that of the entry on the complex gamma function, complex powers of positive real numbers those of the entry on complex powers of a positive real, the real exponential function $\exp$ that of its own entry, and $\pi$ that of the entry on pi. $\operatorname{Re}$ is that of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, and the absolute value that of the entry on the modulus. The improper integral $\int_0^\infty$ is over $(0, \infty)$, and its convergence and absolute convergence are those of the entry on improper integrals of complex-valued functions.

Let $s$ be a complex number and $\sigma = \operatorname{Re} s$. The following hold.

1. (Term by term) If $0 < \sigma$ and $n$ is a natural number, the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-\pi n^2 t)\,t^{s/2 - 1}\,dt \\
   &\quad = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,n^{-s} .
   \end{aligned}
   $$
2. (**Mellin integral of the theta function**) If $1 < \sigma$, the following improper integral converges absolutely and
   $$
   \begin{aligned}
   &\frac{1}{2}\int_0^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t^{s/2 - 1}\,dt \\
   &\quad = \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s) .
   \end{aligned}
   $$
3. (Absolute values) If $1 < \sigma$, then
   $$
   \begin{aligned}
   &\frac{1}{2}\int_0^\infty \bigl|(\mathsf{T}(t) - 1)\,t^{s/2 - 1}\bigr|\,dt \\
   &\quad = \pi^{-\sigma/2}\,\Gamma\Bigl(\frac{\sigma}{2}\Bigr)\,\zeta(\sigma) .
   \end{aligned}
   $$
4. (Where it converges absolutely) The improper integral of the function $(0, \infty) \to \mathbb{C}$ whose value at $t$ is $(\mathsf{T}(t) - 1)\,t^{s/2 - 1}$ converges absolutely if and only if $1 < \sigma$.
:::

## 직관

제타 함수는 $n^{-s}$을 더한 것이고 세타 함수는 $\exp(-\pi n^2 t)$를 더한 것입니다. 둘을 잇는 다리는 감마함수의 적분입니다. $\exp(-\pi n^2 t)$에 $t^{s/2-1}$을 곱해 적분하면, 변수의 크기를 바꾸는 것만으로 $n$에 따르는 부분이 $(\pi n^2)^{-s/2} = \pi^{-s/2}\,n^{-s}$으로 떨어져 나옵니다. 남는 $\Gamma(s/2)$는 $n$과 상관이 없으므로, $n$에 대해 더하면 $n^{-s}$만 더해져 $\zeta(s)$가 됩니다.

$t$의 함수에 $t$의 거듭제곱을 곱해 $0$부터 무한대까지 적분하는 것을 흔히 멜린 변환이라 부릅니다. 이 글에서는 그 이름만 빌리고 일반적인 정의는 하지 않습니다.

$\mathsf{T}(t)$에서 $1$을 빼는 것은 $n = 0$에 해당하는 항을 빼는 것입니다. 그 항은 무한대에서 작아지지 않습니다. 한편 $t$가 $0$에 가까우면 $\mathsf{T}(t)$는 $t^{-1/2}$만큼 큽니다. $t^{-1/2}$에 $t^{s/2-1}$을 곱한 것이 $0$ 가까이에서 적분되려면 $\operatorname{Re} s > 1$이어야 하고, 이것이 제타 함수의 급수가 수렴하는 자리와 똑같습니다.

## 증명

:::idea
항마다의 적분은 [[complex-gamma-function]]의 (6)에 $\lambda = \pi n^2$을 넣은 것이다. 더하는 것은 [[termwise-integration-of-improper-integrals]]이 해 준다. 가정 두 가지는 닫힌구간 위의 고른 수렴과, 절댓값의 적분의 급수가 수렴한다는 것이다. 뒤의 것은 $\sum n^{-\sigma}$의 수렴이다.
:::

:::hint
$(\pi n^2)^{-s/2}$을 $\pi$의 거듭제곱과 $n$의 거듭제곱의 곱으로 써 보라.
:::

:::hint
$[c, d]$ 위에서 $\exp(-\pi n^2 t)$는 $\exp(-\pi n^2 c)$ 이하이다. $t^{s/2-1}$은 $n$과 상관없는 수로 누를 수 있다.
:::

:::hint
(4)에서는 $0 < t \le \frac{1}{4}$일 때 $\mathsf{T}(t) - 1$이 $\frac{1}{2}t^{-1/2}$보다 크다는 것을 쓴다.
:::

:::proof
$J = (0, \infty)$로 둔다. 자연수 $n$에 대하여
$$
f_n(t) = \exp(-\pi n^2 t)\,t^{s/2 - 1}
$$
으로 정한 함수를 $f_n : J \to \mathbb{C}$라 하자. $t^{s/2-1}$은 [[calculus-of-complex-powers]]의 (2)에 의해 $t$의 연속함수이므로 [[continuity-of-complex-operations]]의 (3)에 의해 $f_n$은 연속이다. [[complex-power-of-a-positive-real]]의 (2)에 의해 $|t^{s/2-1}| = t^{\sigma/2-1}$이다.

**1단계: (1).** $0 < \sigma$이면 $s/2 \in \mathbb{H}_0$이다. [[complex-gamma-function]]의 (6)에 $s$ 대신 $s/2$를, $\lambda$에 $\pi n^2$을 넣으면 $f_n$의 이상적분은 절대수렴하고 그 값은 $(\pi n^2)^{-s/2}\,\Gamma(s/2)$이다. [[complex-power-of-a-positive-real]]의 (3)의 (ii)와 (iii)에 의해
$$
\begin{aligned}
(\pi n^2)^{-s/2} &= \pi^{-s/2}\,(n^2)^{-s/2} \\
&= \pi^{-s/2}\,n^{-s}
\end{aligned}
$$
이다. 이것이 (1)이다. 같은 번호의 절댓값에 대한 등식은
$$
\begin{aligned}
A_n &= \int_J |f_n| \\
&= \pi^{-\sigma/2}\,\Gamma\Bigl(\frac{\sigma}{2}\Bigr)\,n^{-\sigma}
\end{aligned}
$$
을 준다.

**2단계: (2).** $1 < \sigma$라 하자. $f(t) = \frac{1}{2}(\mathsf{T}(t) - 1)\,t^{s/2-1}$로 정한 함수를 $f : J \to \mathbb{C}$라 하고 [[termwise-integration-of-improper-integrals]]의 두 가정을 확인한다.

(가) $c < d$인 $J$의 원소 $c$, $d$를 잡자. $M = c^{\sigma/2-1} + d^{\sigma/2-1}$로 두면, [[real-power]]의 (6)의 (ii)에 의해 $t^{\sigma/2-1}$은 $t$에 대해 순증가이거나 순감소이거나 상수이므로 $[c, d]$의 모든 $t$에서 $t^{\sigma/2-1} \le M$이다. 따라서 $[c, d]$에서
$$
|f_n(t)| \le M\exp(-\pi n^2 c)
$$
이다. [[theta-function]]의 (1)에 의해 $n$번째 항이 $\exp(-\pi n^2 c)$인 급수는 수렴하므로, [[uniform-convergence-and-complex-valued-integrals]]의 (3)의 (ii)에 의해 $(f_n)$의 함수항 급수는 $[c, d]$ 위에서 합 사상으로 고르게 수렴한다. 세타 함수의 정의와 [[complex-series]]의 (3), (5)에 의해 $t$에서의 합은
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \exp(-\pi n^2 t)\,t^{s/2-1} \\
&\quad = \frac{\mathsf{T}(t) - 1}{2}\,t^{s/2-1} = f(t)
\end{aligned}
$$
이다.

(나) 1단계에 의해 모든 $n$에서 $f_n$의 이상적분은 절대수렴한다. $1 < \sigma$이므로 [[riemann-zeta-function]]의 (1)에 의해 $\sum n^{-\sigma}$은 수렴하고, 따라서 $(A_n)$의 급수도 수렴한다.

그러므로 [[termwise-integration-of-improper-integrals]]의 (1)에 의해 $f$의 이상적분은 절대수렴한다. 같은 정리의 (2)와 (1), [[complex-series]]의 (5)에 의해
$$
\begin{aligned}
\int_J f &= \sum_{n=1}^{\infty} \int_J f_n \\
&= \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\sum_{n=1}^{\infty} n^{-s} \\
&= \pi^{-s/2}\,\Gamma\Bigl(\frac{s}{2}\Bigr)\,\zeta(s)
\end{aligned}
$$
이다. [[improper-integral-of-complex-valued-function]]의 (5)에 의해 $\frac{1}{2}$을 적분 밖으로 꺼내면 (2)이다.

**3단계: (3).** [[theta-function]]의 (1)에 의해 $\mathsf{T}(t) - 1 > 0$이므로 $|(\mathsf{T}(t) - 1)\,t^{s/2-1}| = (\mathsf{T}(t) - 1)\,t^{\sigma/2-1}$이다. $\operatorname{Re} \iota(\sigma) = \sigma > 1$이므로 (2)의 $s$ 자리에 $\iota(\sigma)$를 넣으면 (3)이다. 실함수의 이상적분과 이것을 복소수값으로 본 이상적분은 [[improper-integral-of-complex-valued-function]]의 (2)에 의해 $\iota$로 옮겨 같다.

**4단계: (4).** $1 < \sigma$이면 (2)에 의해 절대수렴한다. 거꾸로 $\sigma \le 1$인데 절대수렴한다고 하자. $0 < t \le \frac{1}{4}$이면 [[real-power]]의 (6)의 (ii)에 의해 $t^{-1/2} \ge (1/4)^{-1/2} = 2$이다. [[theta-function-estimates]]의 (3)에 의해
$$
\begin{aligned}
\mathsf{T}(t) - 1 &> t^{-1/2} - 1 \\
&\ge \frac{1}{2}\,t^{-1/2}
\end{aligned}
$$
이다. $p = \frac{3 - \sigma}{2}$로 두면 $(0, \frac{1}{4}]$에서
$$
\begin{aligned}
&\bigl|(\mathsf{T}(t) - 1)\,t^{s/2-1}\bigr| \\
&\quad \ge \frac{1}{2}\,t^{-1/2}\,t^{\sigma/2-1} \\
&\quad = \frac{1}{2}\,t^{-p}
\end{aligned}
$$
이다. 왼쪽의 $J$ 위의 이상적분이 수렴하므로 [[improper-integral-of-complex-valued-function]]의 (7)에 의해 $(0, \frac{1}{4}]$ 위의 이상적분도 수렴하고, 같은 항목의 (6)의 (i)에 의해 $(0, \frac{1}{4}]$ 위의 $t^{-p}$의 이상적분도 수렴한다. 그런데 $\sigma \le 1$이면 $p \ge 1$이므로 [[p-integrals]]의 (2)에 의해 이 이상적분은 수렴하지 않는다. 모순이다.
:::

## 예시와 반례

:::example[s = 2 를 넣기]
$s = 2$이면 $t^{s/2-1} = 1$이고 $\Gamma(1) = 1$입니다([[complex-gamma-function]]의 (2)). $\zeta(2) = \pi^2/6$이므로([[zeta-at-even-integers]]의 (4)) (2)는
$$
\int_0^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,dt = 2 \cdot \frac{1}{\pi} \cdot \frac{\pi^2}{6} = \frac{\pi}{3}
$$
를 줍니다. (1)로 항마다 보면 $\int_0^\infty \exp(-\pi n^2 t)\,dt = \frac{1}{\pi n^2}$이고, 이것을 두 배 해서 더한 것이 $\frac{2}{\pi}\,\zeta(2)$입니다.
:::

:::example[s = 4 를 넣기]
$s = 4$이면 $t^{s/2-1} = t$이고 $\Gamma(2) = 1$입니다([[complex-gamma-function]]의 (4)). $\zeta(4) = \pi^4/90$이므로([[zeta-at-even-integers]]의 (4))
$$
\begin{aligned}
\int_0^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,t\,dt &= 2 \cdot \frac{1}{\pi^2} \cdot \frac{\pi^4}{90} \\
&= \frac{\pi^2}{45}
\end{aligned}
$$
입니다.
:::

:::counterexample[1 을 빼지 않은 세타 함수]
$s = 2$에서 $\mathsf{T}(t) - 1$ 대신 $\mathsf{T}(t)$를 쓰면 적분이 수렴하지 않습니다. 모든 양의 실수 $t$에서 $\mathsf{T}(t) > 1$이고([[theta-function]]의 (1)), $[1, \infty)$ 위의 상수함수 $1 = t^0$의 이상적분은 $\infty$로 발산하기 때문입니다([[p-integrals]]의 (1), $p = 0$). $1$을 빼면 무한대 쪽은 $4\exp(-\pi t)$보다 작아집니다([[theta-function-estimates]]의 (2)).
:::

:::counterexample[s = 1 에서의 적분]
$s = 1$이면 (1)은 성립합니다. 항마다의 적분은 $\pi^{-1/2}\,\Gamma(1/2)\,n^{-1} = \frac{1}{n}$입니다. 그러나 (4)에 의해 $\mathsf{T}(t) - 1$에 $t^{-1/2}$을 곱한 함수의 이상적분은 절대수렴하지 않습니다. 이 함수는 양수이므로 수렴하지도 않습니다. 항마다의 적분을 더한 $\sum \frac{1}{n}$이 발산하는 것과 맞습니다. (2)의 가정 $1 < \sigma$에서 등호를 허락할 수 없습니다.
:::

## 확인 질문

:::check[s = 3 을 넣으면 무엇이 되나요?]
$\int_0^\infty (\mathsf{T}(t) - 1)\,\sqrt{t}\,dt$를 $\zeta(3)$으로 나타내 보세요.

**답.** $s = 3$이면 $t^{s/2-1} = t^{1/2} = \sqrt{t}$입니다. $\Gamma(3/2) = \frac{1}{2}\Gamma(1/2) = \frac{\sqrt{\pi}}{2}$이므로 (2)에서
$$
\begin{aligned}
&\int_0^\infty \bigl(\mathsf{T}(t) - 1\bigr)\,\sqrt{t}\,dt \\
&\quad = 2\,\pi^{-3/2} \cdot \frac{\sqrt{\pi}}{2} \cdot \zeta(3) \\
&\quad = \frac{\zeta(3)}{\pi}
\end{aligned}
$$
입니다.
:::

:::check[허수부는 어디로 갔나요?]
$s = 2 + 6i$일 때 (3)의 오른쪽은 얼마인가요? $s = 2$일 때와 비교해 보세요.

**답.** $\sigma = 2$이므로 $\pi^{-1}\,\Gamma(1)\,\zeta(2) = \frac{\pi}{6}$이고, $s = 2$일 때와 같습니다. 양의 실수 $t$에서 $|t^{s/2-1}|$은 $s$의 실수부로만 정해지기 때문입니다. (2)의 왼쪽 값은 $s$의 허수부에 따라 달라지지만 그 절댓값은 $\frac{\pi}{6}$ 이하입니다.
:::

:::check[가정 (나)는 어디서 1 보다 큰 실수부를 쓰나요?]
1단계의 $A_n$은 $0 < \sigma$이기만 하면 정해집니다. 그런데도 (2)에서 $1 < \sigma$가 필요한 까닭은 무엇인가요?

**답.** 항별 적분 정리는 $A_n$ 하나하나가 아니라 $(A_n)$의 급수가 수렴할 것을 요구합니다. $A_n$은 $n^{-\sigma}$에 양의 상수를 곱한 것이라 그 급수는 $1 < \sigma$일 때에만 수렴합니다. 가정 (가)는 $\sigma$와 상관없이 성립합니다.
:::
