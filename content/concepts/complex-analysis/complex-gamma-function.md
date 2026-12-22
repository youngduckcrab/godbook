---
title: 복소 감마함수
title_en: The Complex Gamma Function
aliases: [복소 변수의 감마함수, 오일러 적분, "complex gamma function", "Euler integral of the second kind"]
kind: definition
field: complex-analysis
msc: ["33B15", "30E20"]
level: undergrad
summary: "실수부가 양수인 복소수 s 에서 t^(s − 1) exp(−t) 를 0 부터 무한대까지 적분한 값을 감마함수로 정한다. 실수에서는 이상적분 강의의 감마함수와 같고, 오른쪽 반평면에서 정칙이며, 점화식과 계승의 값, 켤레에 관한 등식을 만족한다. exp(−λt) 를 넣은 적분은 λ^(−s) 를 곱한 감마함수의 값이다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-conjugate, complex-power-of-a-positive-real, exponential-function, natural-logarithm, right-half-plane, improper-integral-of-complex-valued-function, gamma-function, factorial-from-zero, complex-derivative, real-power, calculus-of-complex-powers, continuity-of-complex-operations, continuity-of-complex-exponential, max-metric-and-product-topology, maps-into-a-product, composition-of-continuous-maps, complex-derivative-rules, holomorphic-improper-parameter-integral, derivative-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, limits-of-exponential-logarithm-and-powers, gamma-functional-equation, gamma-of-one-half, laws-of-exponential-function, cosine-and-sine, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.1절 Meromorphic extension, p.8; 2.4절 Second proof of the functional equation, p.12; 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처는 Re s > 0 에서 같은 적분을 e^(−x) x^s dx/x 의 꼴로 써서 감마함수를 정의하고, Γ(1) = 1, 부분적분에 의한 Γ(s + 1) = sΓ(s), Γ(n) = (n − 1)! 을 적는다. 이 항목의 정의와 (4)가 그것에 대응한다. 출처는 적분의 수렴과 정칙성을 따로 증명하지 않는다. p.8 은 실수 s > 1 에서 Γ(s)n^(−s) 를 e^(−nx) x^s dx/x 의 적분으로, p.12 는 π^(−s/2) Γ(s/2) n^(−s) 를 e^(−n²πx) 이 들어간 같은 꼴의 적분으로 적는다(지수의 x 는 x² 으로 인쇄되어 있다). (6)에서 λ = n 인 경우와, λ = πn² 이고 s 자리에 s/2 를 넣은 경우이다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.GammaIntegral_convergent (Mathlib/Analysis/SpecialFunctions/Gamma/Basic.lean:82–103), GammaIntegral 의 정의 (Basic.lean:105–113), GammaIntegral_conj (Basic.lean:115–120), GammaIntegral_ofReal (Basic.lean:122–131), GammaIntegral_one (Basic.lean:134–136), GammaIntegral_add_one (Basic.lean:217–239), Gamma_nat_eq_factorial (Basic.lean:325–331), integral_cpow_mul_exp_neg_mul_Ioi (Basic.lean:370–393), hasDerivAt_GammaIntegral (Mathlib/Analysis/SpecialFunctions/Gamma/Deriv.lean:47–61)"
    checked: original
    note: "출처의 GammaIntegral 이 이 항목의 정의와 같은 적분이고, 나머지 정리가 차례로 (1), (5), (2), (2)의 Γ(1) = 1, (4)의 점화식, (4)의 계승, (6), (3)의 도함수의 식에 대응한다. (6)은 출처에서 (1/r)^a 를 곱한 꼴로 적혀 있다. 출처의 적분은 르베그 적분이다. 정칙성은 출처에서 멜린 변환의 미분가능성에 관한 정리로 얻고, 이 항목은 매개변수에 대해 정칙인 이상적분의 정리로 얻는다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2절 Riemann's Integral Representation (1859), (2.6), p.6; 2.1절 Mellin Transforms of Theta Functions, p.7; 2.3절 Hamburger's Converse Theorem (1921), (2.23), p.12"
    checked: original
    note: "출처는 두 곳에서 Re s > 0 일 때의 같은 적분을 적고, p.7 에서는 이어 π n² 을 넣은 적분을 더해 π^(−s) Γ(s) ζ(2s) 의 적분 표현을 얻는다. 그 안에서 쓰는 등식이 (6)의 λ = π n² 인 경우이다. p.12 의 (2.23)도 같은 적분 표현이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 켤레는 [[complex-conjugate]]의 것이다. 양의 실수 $t$의 복소 거듭제곱 $t^{s-1} = \exp((s - 1)\ln t)$는 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 실수의 지수함수 $\exp$는 [[exponential-function]], 자연로그 $\ln$은 [[natural-logarithm]]의 것이다. $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$은 [[right-half-plane|오른쪽 반평면]]의 것이고, $(0, \infty)$ 위의 복소수값 함수의 이상적분 $\int_0^\infty$와 그 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 실수 $x > 0$에서의 $\Gamma(x)$는 [[gamma-function|감마함수]], 계승은 [[factorial-from-zero|0부터의 계승]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이다.

**복소 감마함수.** $s \in \mathbb{H}_0$이면 아래 (1)에 의해 다음 이상적분이 절대수렴한다. 그 값을
$$
\Gamma(s) = \int_0^\infty t^{s-1}\exp(-t)\,dt
$$
로 쓰고, $s$에서의 값이 $\Gamma(s)$인 함수 $\Gamma : \mathbb{H}_0 \to \mathbb{C}$를 **복소 감마함수**(complex gamma function)라 한다. 실수의 감마함수와 같은 글자를 쓰는 것은 아래 (2)에 의해 두 값이 $\iota$로 옮겨 맞기 때문이다. $\Gamma$는 늘 $\Gamma(s)$처럼 인수와 함께 쓴다.

다음이 성립한다. 아래에서 $s \in \mathbb{H}_0$이다.

1. (수렴) $t$에서의 값이 $t^{s-1}\exp(-t)$인 함수 $(0, \infty) \to \mathbb{C}$는 연속이고 그 이상적분은 절대수렴하며, $|\Gamma(s)| \le \Gamma(\operatorname{Re} s)$이다. 오른쪽은 실수의 감마함수의 값이다.
2. (실수의 감마함수와의 일치) $x$가 양의 실수이면 $\Gamma(\iota(x)) = \iota(\Gamma(x))$이다. 특히 $\Gamma(1) = 1$이고 $\Gamma(1/2) = \sqrt{\pi}$이다.
3. (**정칙**) $\Gamma : \mathbb{H}_0 \to \mathbb{C}$는 정칙함수이고
   $$
   \Gamma'(s) = \int_0^\infty (\ln t)\,t^{s-1}\exp(-t)\,dt
   $$
   이다. 오른쪽의 이상적분은 절대수렴한다.
4. (**점화식과 계승**) $\Gamma(s + 1) = s\,\Gamma(s)$이다. $0$ 이상인 모든 정수 $n$에서 $\Gamma(n + 1) = n!$이다.
5. (켤레) $\overline{\Gamma(s)} = \Gamma(\overline{s})$이다.
6. (크기 바꾸기) $\lambda$가 양의 실수이면 다음 이상적분은 절대수렴하고
   $$
   \int_0^\infty t^{s-1}\exp(-\lambda t)\,dt = \lambda^{-s}\,\Gamma(s)
   $$
   이다. 또 $\sigma = \operatorname{Re} s$로 두면
   $$
   \begin{aligned}
   &\int_0^\infty |t^{s-1}\exp(-\lambda t)|\,dt \\
   &\quad = \lambda^{-\sigma}\,\Gamma(\sigma)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the absolute value that of the entry on the modulus, and conjugates those of the entry on the complex conjugate. The complex power $t^{s-1} = \exp((s - 1)\ln t)$ of a positive real number $t$ is that of the entry on complex powers of a positive real, the real exponential function $\exp$ that of the entry on the exponential function, and the natural logarithm $\ln$ that of the entry on it. $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$ is that of the entry on right half-planes, and the improper integral $\int_0^\infty$ of a complex-valued function on $(0, \infty)$ and its absolute convergence are those of the entry on improper integrals of complex-valued functions. $\Gamma(x)$ for a real number $x > 0$ is that of the entry on the gamma function, factorials are those of the entry on factorials from zero, and holomorphic functions and derivatives those of the entry on the complex derivative.

**The complex gamma function.** If $s \in \mathbb{H}_0$, the following improper integral converges absolutely by (1) below. We write its value as
$$
\Gamma(s) = \int_0^\infty t^{s-1}\exp(-t)\,dt
$$
and call the function $\Gamma : \mathbb{H}_0 \to \mathbb{C}$ whose value at $s$ is $\Gamma(s)$ the **complex gamma function**. The same letter is used as for the real gamma function because, by (2) below, the two values agree when carried over by $\iota$. $\Gamma$ is always written with its argument, as in $\Gamma(s)$.

The following hold. Below, $s \in \mathbb{H}_0$.

1. (Convergence) The function $(0, \infty) \to \mathbb{C}$ whose value at $t$ is $t^{s-1}\exp(-t)$ is continuous, its improper integral converges absolutely, and $|\Gamma(s)| \le \Gamma(\operatorname{Re} s)$. The right side is a value of the real gamma function.
2. (Agreement with the real gamma function) If $x$ is a positive real number, $\Gamma(\iota(x)) = \iota(\Gamma(x))$. In particular $\Gamma(1) = 1$ and $\Gamma(1/2) = \sqrt{\pi}$.
3. (Holomorphy) $\Gamma : \mathbb{H}_0 \to \mathbb{C}$ is holomorphic, and
   $$
   \Gamma'(s) = \int_0^\infty (\ln t)\,t^{s-1}\exp(-t)\,dt .
   $$
   The improper integral on the right converges absolutely.
4. (Recurrence and factorials) $\Gamma(s + 1) = s\,\Gamma(s)$. For every integer $n$ at least $0$, $\Gamma(n + 1) = n!$.
5. (Conjugates) $\overline{\Gamma(s)} = \Gamma(\overline{s})$.
6. (Scaling) If $\lambda$ is a positive real number, the following improper integral converges absolutely and
   $$
   \int_0^\infty t^{s-1}\exp(-\lambda t)\,dt = \lambda^{-s}\,\Gamma(s) .
   $$
   Moreover, with $\sigma = \operatorname{Re} s$,
   $$
   \begin{aligned}
   &\int_0^\infty |t^{s-1}\exp(-\lambda t)|\,dt \\
   &\quad = \lambda^{-\sigma}\,\Gamma(\sigma) .
   \end{aligned}
   $$
:::

## 직관

실수의 감마함수 $\Gamma(x) = \int_0^\infty t^{x-1}\exp(-t)\,dt$에서 $x$를 복소수 $s$로 바꾸어도 피적분함수는 뜻이 있습니다. $t$가 양의 실수이므로 $t^{s-1}$은 $\exp((s - 1)\ln t)$입니다. $s = \sigma + i\tau$($\sigma$, $\tau$는 실수)로 쓰면 $t^{s-1} = t^{\sigma - 1}\exp(i\tau\ln t)$이고 뒤의 인수는 절댓값이 $1$입니다. 허수부는 피적분함수를 돌릴 뿐 크기를 바꾸지 않습니다. 그래서 수렴하는지는 실수부 $\sigma$만 보고 알 수 있고, 조건은 실수의 경우와 같은 $\sigma > 0$입니다.

수렴 다음으로 필요한 것은 정칙성입니다. $s$에 대한 미분을 적분 안으로 넣고 싶은데, 그러려면 한 점의 둘레에서 피적분함수를 함께 누르는 함수가 있으면 됩니다. $\alpha < \operatorname{Re} s < \beta$이면 $t^{\operatorname{Re} s - 1}$은 $t \le 1$에서 $t^{\alpha - 1}$로, $t \ge 1$에서 $t^{\beta - 1}$로 눌리므로 둘을 더한 것이 그런 함수입니다.

(6)은 제타 함수와 만나는 곳입니다. $\lambda$ 자리에 자연수 $n$을 넣으면 $n^{-s}\,\Gamma(s)$가 나옵니다. $n^{-s}$가 지수함수 $\exp(-nt)$의 적분으로 바뀌는 것입니다.

## 증명

:::idea
$|t^{s-1}\exp(-t)|$가 실수의 감마함수의 피적분함수이므로 비교로 수렴을 얻는다. 정칙성은 원판 위에서 $t^{\alpha-1}\exp(-t) + t^{\beta-1}\exp(-t)$로 눌러 매개변수에 대해 정칙인 이상적분의 정리를 쓴다. 점화식은 부분적분, (6)은 일차 치환이다.
:::

:::hint
$|t^{s-1}| = t^{\operatorname{Re} s - 1}$이다. 이것이면 (1)은 실수의 감마함수의 수렴으로 돌아간다.
:::

:::hint
$0 < \alpha \le \operatorname{Re} s \le \beta$이면 모든 $t > 0$에서 $t^{\operatorname{Re} s - 1} \le t^{\alpha - 1} + t^{\beta - 1}$이다. $t \le 1$과 $t \ge 1$로 나누어 확인하자.
:::

:::hint
점화식은 $\exp(-t)$를 $-\exp(-t)$의 도함수로 보고 $t^s$와 함께 부분적분한다.
:::

:::proof
$J = (0, \infty)$로 두고, 실수 $x$에 대하여 $t$에서의 값이 $t^{x-1}\exp(-t)$인 함수를 $g_x : J \to \mathbb{R}$라 하자. [[gamma-function|감마함수]]에서 쓰는 이름이고, $0 < x$이면 $\int_J g_x = \Gamma(x)$이다.

**1단계: (1)과 (2).** [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)에 의해 $t^{s-1}$은 $t$의 연속함수이고, $\exp(-t)$도 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 그 곱은 연속이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (2)에 의해 $J$의 모든 $t$에서
$$
\begin{aligned}
|t^{s-1}\exp(-t)| &= t^{\operatorname{Re} s - 1}\exp(-t) \\
&= g_{\operatorname{Re} s}(t)
\end{aligned}
$$
이다. $0 < \operatorname{Re} s$이므로 $\int_J g_{\operatorname{Re} s} = \Gamma(\operatorname{Re} s)$는 수렴하고, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)에 의해 (1)이 성립한다.

$x$가 양의 실수이면 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (1)에 의해 $t^{\iota(x) - 1}\exp(-t) = \iota(g_x(t))$이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (2)에 의해 $\Gamma(\iota(x)) = \iota(\Gamma(x))$이다. [[gamma-function|감마함수]]의 (4)와 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)이 뒤의 두 값을 준다.

**2단계: (3).** $h(t, s) = t^{s-1}\exp(-t)$로 정한 함수를 $h : J \times \mathbb{H}_0 \to \mathbb{C}$라 하고 [[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]의 세 가정을 확인하자.

- $h(t, s) = \exp\bigl((s - 1)\ln t - t\bigr)$이다. 최대 거리의 위상은 곱위상이므로([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)) $(t, s)$에서의 값이 $t$, $s$인 함수는 연속이고([[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)), $\ln$은 연속이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1), [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)에 의해 $h$는 연속이다.
- $t \in J$이면 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (1)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $h_t$는 정칙함수이고 $h_t'(s) = (\ln t)\,t^{s-1}\exp(-t)$이다.
- $p \in \mathbb{H}_0$이라 하고 $r = (\operatorname{Re} p)/2$, $\beta = |p| + r$로 두자. [[right-half-plane|오른쪽 반평면]]의 (3)에 의해 $B(p, r) \subseteq \mathbb{H}_0$이고, $B(p, r)$의 모든 $s$에서 $r < \operatorname{Re} s \le |s| < \beta$이다. $\sigma = \operatorname{Re} s$라 하자. $t \ge 1$이면 [[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)에 의해 $t^{\sigma - 1} \le t^{\beta - 1}$이고, $t \le 1$이면 같은 번호에 의해 $t^{\sigma - 1} \le t^{r - 1}$이다. 따라서 $J$의 모든 $t$에서
  $$
  |h(t, s)| = g_\sigma(t) \le g_r(t) + g_\beta(t)
  $$
  이다. $0 < r$이고 $0 < \beta$이므로 $\int_J (g_r + g_\beta)$는 수렴한다.

그 정리의 (1)과 (3)이 (3)을 준다.

**3단계: (4).** $u(t) = t^s$, $v(t) = -\exp(-t)$로 정한 함수를 $u, v : J \to \mathbb{C}$라 하자. [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의 (2)에 의해 $u$는 연속미분가능하고 $u'(t) = s\,t^{s-1}$이다. $v$도 연속미분가능하고 $v'(t) = \exp(-t)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)). $|u(t)v(t)| = t^\sigma\exp(-t)$이고 $\sigma = \operatorname{Re} s > 0$이다. 이 값은 $\infty$에서 $0$으로 수렴하고, $t^\sigma$ 이하이므로 $0^+$에서도 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)과 (3)). [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (9)의 (ii)에 의해 $uv$의 왼쪽 끝값과 오른쪽 끝값은 $0$이다. $u'v$의 이상적분은 (1)에 의해 수렴하므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5)에 의해
$$
\begin{aligned}
\Gamma(s + 1) &= \int_J u\,v' \\
&= 0 - 0 - \int_J u'\,v \\
&= s \int_J t^{s-1}\exp(-t)\,dt \\
&= s\,\Gamma(s)
\end{aligned}
$$
이다. $0$ 이상인 정수 $n$에서는 (2)와 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)에 의해 $\Gamma(n + 1) = n!$이다.

**4단계: (5).** $\operatorname{Re} \overline{s} = \operatorname{Re} s$이므로 $\overline{s} \in \mathbb{H}_0$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (5)에 의해 $\overline{t^{s-1}\exp(-t)} = t^{\overline{s} - 1}\exp(-t)$이고, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)에 의해 켤레를 적분 밖으로 꺼낼 수 있다.

**5단계: (6).** $f(x) = x^{s-1}\exp(-x)$로 정한 함수를 $f : J \to \mathbb{C}$라 하자. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
f(\lambda t) &= \lambda^{s-1}\,t^{s-1}\exp(-\lambda t)
\end{aligned}
$$
이다. $f$의 이상적분은 수렴하고 값이 $\Gamma(s)$이므로, [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)에 의해 $f(\lambda t)$의 이상적분도 수렴하고 값은 $\lambda^{-1}\Gamma(s)$이다. 양변에 $\lambda^{1-s}$을 곱하면 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)에 의해
$$
\begin{aligned}
&\int_J t^{s-1}\exp(-\lambda t)\,dt \\
&\quad = \lambda^{1-s}\,\lambda^{-1}\,\Gamma(s) \\
&\quad = \lambda^{-s}\,\Gamma(s)
\end{aligned}
$$
이다. 이 등식은 $\mathbb{H}_0$의 모든 점에서 성립하므로 $s$ 자리에 $\iota(\sigma)$를 넣을 수 있다. $|t^{s-1}\exp(-\lambda t)| = t^{\sigma-1}\exp(-\lambda t)$이므로 (2)와 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (2)에 의해 이 절댓값의 이상적분은 수렴하고 그 값은 $\lambda^{-\sigma}\,\Gamma(\sigma)$이다. 따라서 처음의 이상적분은 절대수렴한다.
:::

## 예시와 반례

:::example[$\Gamma(1 + i)$를 두 실수 적분으로 쓰기]
$t^{i} = \exp(i\ln t)$이므로 [[cosine-and-sine|코사인과 사인]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{Re} \Gamma(1 + i) \\
&\quad = \int_0^\infty \cos(\ln t)\exp(-t)\,dt, \\
&\operatorname{Im} \Gamma(1 + i) \\
&\quad = \int_0^\infty \sin(\ln t)\exp(-t)\,dt
\end{aligned}
$$
입니다. $t$가 $0$에 가까워지면 $\ln t$가 $-\infty$로 가므로 두 피적분함수는 $0$ 가까이에서 끝없이 진동하지만, 크기가 $\exp(-t)$ 이하이므로 적분은 절대수렴합니다. (1)에 의해 $|\Gamma(1 + i)| \le \Gamma(1) = 1$입니다. 수치로는 $\Gamma(1 + i)$가 대략 $0.498 - 0.155i$입니다.

(4)와 (5)를 쓰면 다른 점의 값도 나옵니다. $\Gamma(2 + i) = (1 + i)\,\Gamma(1 + i)$이고 $\Gamma(1 - i) = \overline{\Gamma(1 + i)}$입니다.
:::

:::counterexample[$s = i$에서의 적분]
$\operatorname{Re} s > 0$이라는 조건을 $\operatorname{Re} s \ge 0$으로 늦출 수는 없습니다. $s = i$를 봅시다. $(0, 1]$에서 $t^{i-1}\exp(-t)$의 이상적분이 수렴한다고 가정합시다. $0 < t \le 1$이면 $0 \le 1 - \exp(-t) \le t$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4))
$$
|t^{i-1}(1 - \exp(-t))| \le t^{-1} \cdot t = 1
$$
이고, 이 함수의 $(0, 1]$ 위의 이상적분은 비교에 의해 수렴합니다. 둘을 더하면 $t^{i-1}$의 이상적분이 수렴합니다. 그런데 $t^{i-1}$은 $t^i/i$의 도함수이므로, [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 $t^i/i$는 왼쪽 끝값을 가져야 합니다. $t^i = \exp(i\ln t)$는 $t = \exp(-k\pi)$($k$는 자연수)에서 $(-1)^k$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) 왼쪽 끝값이 없습니다. 따라서 수렴하지 않습니다.
:::

## 확인 질문

:::check[$t^{2s-1}\exp(-t^2)$의 이상적분]
$s \in \mathbb{H}_0$일 때 $\int_0^\infty t^{2s-1}\exp(-t^2)\,dt$를 $\Gamma(s)$로 나타내십시오. $s = 1/2$이면 어떤 적분의 값이 됩니까?

**답.** $f(x) = x^{s-1}\exp(-x)$에 치환 $x = t^2$을 씁니다. $t^2$은 $(0, \infty)$에서 순증가하고 값 전체의 집합이 $(0, \infty)$이므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1)에 의해
$$
\begin{aligned}
\Gamma(s) &= \int_0^\infty (t^2)^{s-1}\exp(-t^2)\,2t\,dt \\
&= 2\int_0^\infty t^{2s-1}\exp(-t^2)\,dt
\end{aligned}
$$
입니다. 구하는 값은 $\Gamma(s)/2$입니다. $s = 1/2$이면 $\int_0^\infty \exp(-t^2)\,dt = \sqrt{\pi}/2$입니다.
:::

:::check[직선 $\operatorname{Re} s = 2$ 위에서 $|\Gamma(s)|$의 최댓값]
$\operatorname{Re} s = 2$인 복소수 $s$ 가운데 $|\Gamma(s)|$가 가장 큰 것이 있습니까? 있다면 그 값은 얼마입니까?

**답.** 있습니다. (1)에 의해 이 직선 위에서 $|\Gamma(s)| \le \Gamma(2) = 1! = 1$이고, $s = 2$에서 $\Gamma(2) = 1$이므로 최댓값은 $1$입니다. 부등식의 오른쪽에는 $s$의 허수부가 들어 있지 않으므로, $\mathbb{H}_0$에 든 세로 직선 위에서 $|\Gamma(s)|$는 늘 실수축 위의 점에서 가장 큽니다.
:::
