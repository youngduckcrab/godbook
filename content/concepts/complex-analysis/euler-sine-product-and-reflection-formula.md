---
title: 사인의 곱과 반사 공식
title_en: The Sine Product and the Reflection Formula
aliases: [오일러의 사인 곱, 감마함수의 반사 공식, 여함수 공식, "Euler's sine product", "reflection formula for the gamma function", "complement formula"]
kind: theorem
field: complex-analysis
msc: ["33B15", "30D05"]
level: undergrad
summary: "모든 복소수 s 에서 s(1 − s²/1²)(1 − s²/2²)⋯(1 − s²/n²) 은 (exp(πis) − exp(−πis))/(2πi) 로 수렴하고, 이 값은 𝖦(s)𝖦(1 − s) 와 같다. 따라서 s 가 정수가 아니면 Γ(s)Γ(1 − s) 는 그 역수이고, 정수가 아닌 실수 x 에서는 π/sin(πx) 이다. 허수축에서 쌍곡사인의 곱으로 확인한 등식을 일치 정리로 복소평면 전체로 옮긴다."
requires: [complex-number, complex-field, complex-exponential-function, definition-of-pi, cosine-and-sine, complex-factor-theorem, finite-product-of-reals, convergence-of-complex-sequences, gamma-limit-product, extended-gamma-function, partial-fractions-of-hyperbolic-cotangent, complex-power-of-a-positive-real, limit-laws-for-complex-sequences, hyperbolic-cosine-and-sine, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, zero-derivative-on-a-region, limit-of-complex-function, identity-theorem, zeros-of-reciprocal-gamma, addition-law-of-complex-exponential, wallis-product, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "Complex.tendsto_euler_sin_prod (Mathlib/Analysis/SpecialFunctions/Trigonometric/EulerSineProd.lean:274–295), Real.tendsto_euler_sin_prod (EulerSineProd.lean:298–309)"
    checked: original
    note: "출처의 두 정리는 πz 와 1 − z²/(j + 1)² 들의 곱이 sin(πz) 로 수렴한다는 것이다. π 로 나누면 (1)과 (5)의 첫째 식이다. 출처는 cos(2zx)cos(x)^(2n) 의 적분의 점화식으로 증명하고, 이 항목은 쌍곡사인의 곱과 일치 정리로 증명한다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.GammaSeq_mul (Mathlib/Analysis/SpecialFunctions/Gamma/Beta.lean:367–388), Complex.Gamma_mul_Gamma_one_sub (Beta.lean:391–416), Real.Gamma_mul_Gamma_one_sub (Beta.lean:504–508), Complex.Gammaℝ_one_sub_mul_Gammaℝ_one_add (Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean:174–189)"
    checked: original
    note: "Gamma_mul_Gamma_one_sub 는 Γ(z)Γ(1 − z) = π/sin(πz) 이다. (3)과 같고, z 가 정수이면 약속한 값으로 양쪽이 0 이 된다. 출처는 GammaSeq z n 과 GammaSeq (1 − z) n 의 곱을 유한 곱으로 적은 GammaSeq_mul 과 사인의 곱에서 이것을 얻는다. 유한 단계의 곱을 계산해 극한으로 옮기는 것은 (6)을 쓰는 것과 같은 발상이고, 이 항목은 1 − s 대신 −s 를 넣는다. Real.Gamma_mul_Gamma_one_sub 는 (5)의 둘째 식이다. Gammaℝ_one_sub_mul_Gammaℝ_one_add 는 Gammaℝ(s) = π^(−s/2) Γ(s/2) 로 두고 Gammaℝ(1 − s)·Gammaℝ(1 + s) = 1/cos(πs/2) 를 적은 것으로, (4)의 s 자리에 s/2 를 넣은 것이다."
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world, pp.2–4, 2.3절, p.12, 6절 Appendix. Euler's Γ-function, p.52"
    checked: original
    note: "출처는 p.3 에 sin(πz)/(πz) 를 1 − z²/n² 의 무한곱으로, p.4 에 sin(πz)/(πz) = 1/(Γ(1 + z)Γ(1 − z)) 를, p.52 에 Γ(s)Γ(1 − s) = π/sin(πs) 를 적고(사인의 변수는 z 로 인쇄되어 있다) 'complement formula' 라 부른다. p.12 에는 sin(πs/2) = π/(Γ(s/2)Γ(1 − s/2)) 의 꼴도 있다. p.52 에서는 두 쪽의 인자와 차수가 같고 s → 1 에서의 모양이 같다는 것을 까닭으로 든다. 같은 곳에서 s = 1/2 을 넣어 Γ(1/2) = √π 를 읽는데, 첫째 예시가 그것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number|복소수]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 복소 지수함수 $\exp$는 [[complex-exponential-function|복소 지수함수]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 복소수의 열의 곱은 [[complex-factor-theorem|복소 인수 정리와 인수분해]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다. 함수 $\mathsf{G}_n$과 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $0$ 이하의 정수가 아닌 복소수에서의 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]]의 것이다.

복소수 $s$와 $0$ 이상인 정수 $n$에 대하여
$$
\Bigl(1 - \frac{s^2}{1^2}\Bigr)\Bigl(1 - \frac{s^2}{2^2}\Bigr)\cdots\Bigl(1 - \frac{s^2}{n^2}\Bigr)
$$
은 $k$번째 항이 $1 - \frac{s^2}{k^2}$인 길이 $n$인 열의 곱이고, $n = 0$이면 빈 곱 $1$이다. 이 항목에서는 이 곱을 $R_n(s)$로 쓴다. 다음이 성립한다.

1. (**사인의 곱**) 모든 복소수 $s$에서 $n$번째 항이 $s\,R_n(s)$인 복소수열은 수렴하고
   $$
   \begin{aligned}
   &\lim_{n \to \infty} s\,R_n(s) \\
   &\quad = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}
   \end{aligned}
   $$
   이다.
2. ($\mathsf{G}$의 등식) 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\mathsf{G}(s)\,\mathsf{G}(1 - s) \\
   &\quad = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}
   \end{aligned}
   $$
   이다.
3. (**반사 공식**) 복소수 $s$에 대하여 $\exp(\pi i s) = \exp(-\pi i s)$인 것은 정확히 $s$가 정수일 때이다. $s$가 정수가 아니면 $s$와 $1 - s$는 모두 $0$ 이하의 정수가 아니고
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma(1 - s) \\
   &\quad = \frac{2\pi i}{\exp(\pi i s) - \exp(-\pi i s)}
   \end{aligned}
   $$
   이다.
4. ($\frac{1}{2}$을 가운데 둔 꼴) 모든 복소수 $s$에서
   $$
   \begin{aligned}
   &\mathsf{G}\Bigl(\frac{1}{2} + s\Bigr)\,\mathsf{G}\Bigl(\frac{1}{2} - s\Bigr) \\
   &\quad = \frac{\exp(\pi i s) + \exp(-\pi i s)}{2\pi}
   \end{aligned}
   $$
   이다. $s + \frac{1}{2}$이 정수가 아니면 오른쪽은 $0$이 아니고
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{1}{2} + s\Bigr)\,\Gamma\Bigl(\frac{1}{2} - s\Bigr) \\
   &\quad = \frac{2\pi}{\exp(\pi i s) + \exp(-\pi i s)}
   \end{aligned}
   $$
   이다.
5. (실수에서의 꼴) $x$가 실수이면 $n$번째 항이 실수
   $$
   x\Bigl(1 - \frac{x^2}{1^2}\Bigr)\cdots\Bigl(1 - \frac{x^2}{n^2}\Bigr)
   $$
   인 수열은 $\frac{\sin(\pi x)}{\pi}$로 수렴한다. $x$가 정수가 아니면 $\sin(\pi x) \ne 0$이고
   $$
   \Gamma(x)\,\Gamma(1 - x) = \frac{\pi}{\sin(\pi x)}
   $$
   이다.
6. (유한 단계의 등식) 모든 복소수 $s$와 모든 자연수 $n$에서
   $$
   \mathsf{G}_n(s)\,\mathsf{G}_n(-s) = -s^2\,R_n(s)
   $$
   이다.

이 사이트는 사인을 실수에서만 정의하므로, 복소수 $s$에서는 지수함수로 쓴 식을 쓴다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention for writing real numbers in the place of complex numbers those of the entry on the field of complex numbers, the complex exponential function $\exp$ that of the entry on it, $\pi$ that of the entry on pi, and the sine that of the entry on cosine and sine. Products of lists of complex numbers are those of the entry on the complex factor theorem, products of lists of real numbers those of the entry on finite products of real numbers, and limits of complex sequences those of the entry on convergence of complex sequences. The functions $\mathsf{G}_n$ and the entire function $\mathsf{G}$ are those of the entry on the limit giving the reciprocal of the gamma function, and $\Gamma$ at complex numbers that are not integers at most $0$ is that of the entry on the extension of the gamma function and its poles.

For a complex number $s$ and an integer $n \ge 0$,
$$
\Bigl(1 - \frac{s^2}{1^2}\Bigr)\Bigl(1 - \frac{s^2}{2^2}\Bigr)\cdots\Bigl(1 - \frac{s^2}{n^2}\Bigr)
$$
is the product of the list of length $n$ whose $k$-th term is $1 - \frac{s^2}{k^2}$; for $n = 0$ it is the empty product $1$. In this entry this product is written $R_n(s)$. The following hold.

1. (Sine product) For every complex number $s$ the complex sequence with $n$-th term $s\,R_n(s)$ converges and
   $$
   \begin{aligned}
   &\lim_{n \to \infty} s\,R_n(s) \\
   &\quad = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i} .
   \end{aligned}
   $$
2. (Identity for $\mathsf{G}$) For every complex number $s$
   $$
   \begin{aligned}
   &\mathsf{G}(s)\,\mathsf{G}(1 - s) \\
   &\quad = \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i} .
   \end{aligned}
   $$
3. (Reflection formula) For a complex number $s$, $\exp(\pi i s) = \exp(-\pi i s)$ exactly when $s$ is an integer. If $s$ is not an integer, then neither $s$ nor $1 - s$ is an integer at most $0$, and
   $$
   \begin{aligned}
   &\Gamma(s)\,\Gamma(1 - s) \\
   &\quad = \frac{2\pi i}{\exp(\pi i s) - \exp(-\pi i s)} .
   \end{aligned}
   $$
4. (The form centred at $\frac{1}{2}$) For every complex number $s$
   $$
   \begin{aligned}
   &\mathsf{G}\Bigl(\frac{1}{2} + s\Bigr)\,\mathsf{G}\Bigl(\frac{1}{2} - s\Bigr) \\
   &\quad = \frac{\exp(\pi i s) + \exp(-\pi i s)}{2\pi} .
   \end{aligned}
   $$
   If $s + \frac{1}{2}$ is not an integer, the right-hand side is not $0$ and
   $$
   \begin{aligned}
   &\Gamma\Bigl(\frac{1}{2} + s\Bigr)\,\Gamma\Bigl(\frac{1}{2} - s\Bigr) \\
   &\quad = \frac{2\pi}{\exp(\pi i s) + \exp(-\pi i s)} .
   \end{aligned}
   $$
5. (The form for real numbers) If $x$ is a real number, the sequence whose $n$-th term is the real number
   $$
   x\Bigl(1 - \frac{x^2}{1^2}\Bigr)\cdots\Bigl(1 - \frac{x^2}{n^2}\Bigr)
   $$
   converges to $\frac{\sin(\pi x)}{\pi}$. If $x$ is not an integer, then $\sin(\pi x) \ne 0$ and
   $$
   \Gamma(x)\,\Gamma(1 - x) = \frac{\pi}{\sin(\pi x)} .
   $$
6. (Identity at a finite stage) For every complex number $s$ and every natural number $n$
   $$
   \mathsf{G}_n(s)\,\mathsf{G}_n(-s) = -s^2\,R_n(s) .
   $$

This site defines the sine only for real numbers, so for a complex number $s$ the expressions in exponentials are used.
:::

## 직관

$\mathsf{G}(s)$는 $0, -1, -2, \dots$에서 $0$이 되고, $\mathsf{G}(1 - s)$는 $1, 2, 3, \dots$에서 $0$이 됩니다. 둘을 곱하면 모든 정수에서 $0$이 되는 정함수입니다. 실수에서 보면 $\sin(\pi x)$도 정확히 정수에서 $0$이 됩니다. (2)는 두 함수가 상수배만큼만 다르다고 말합니다.

영점이 같다는 것만으로는 두 정함수가 상수배라고 할 수 없습니다. $\exp(s)$처럼 $0$이 되지 않는 함수를 곱해도 영점은 그대로이기 때문입니다. 그래서 다른 확인이 필요합니다. 유한 단계의 곱 $\mathsf{G}_n(s)\,\mathsf{G}_n(-s)$를 계산하면 $n^{-s}$과 $n^{s}$이 지워지고, $s + k$와 $-s + k$가 짝을 지어 $k^2 - s^2$이 됩니다. 남는 것은 $1 - \frac{s^2}{k^2}$들의 곱입니다. $s = it$를 넣으면 $1 + \frac{t^2}{k^2}$들의 곱이고, 이 곱의 극한은 쌍곡코탄젠트의 부분분수 급수에서 이미 쌍곡사인으로 구해 두었습니다.

허수축의 위쪽 절반에서 두 정함수가 같다는 것을 알면 충분합니다. 일치 정리가 그 등식을 복소평면 전체로 옮깁니다. 이때 두 쪽이 모두 정함수라는 것을 먼저 알아야 합니다. 왼쪽은 $\mathsf{G}$로 만든 함수이고 오른쪽은 지수함수로 만든 함수여서 그것이 바로 보입니다.

## 증명

:::idea
(6)을 귀납으로 보이고 극한을 취해 $s\,R_n(s)$의 극한이 $\mathsf{G}(s)\,\mathsf{G}(1 - s)$임을 얻는다. $s = it$($t > 0$)에서는 그 극한이 [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]의 곱의 극한으로 계산된다. 일치 정리로 (2)를 얻고, 나머지는 (2)에서 읽는다.
:::

:::hint
$(s + k)(-s + k) = k^2\bigl(1 - \frac{s^2}{k^2}\bigr)$입니다.
:::

:::hint
$\mathsf{G}(-s)$를 $\mathsf{G}(1 - s)$로 쓰려면 $\mathsf{G}(w) = w\,\mathsf{G}(w + 1)$에 $w = -s$를 넣습니다.
:::

:::hint
$s = it$이면 $\exp(\pi i s) = \exp(-\pi t)$입니다.
:::

:::proof
"극한 (4)"처럼 쓴 것은 [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 번호이다. 복소수 $s$에 대하여
$$
\begin{aligned}
F(s) &= \mathsf{G}(s)\,\mathsf{G}(1 - s), \\
S(s) &= \frac{\exp(\pi i s) - \exp(-\pi i s)}{2\pi i}
\end{aligned}
$$
로 두자.

**(6).** $0$ 이상인 정수 $n$에 대하여 $P_n(s)$를 $k$번째 항이 $s + k - 1$인 길이 $n + 1$인 열의 곱, 곧 $s(s + 1)\cdots(s + n)$이라 하자. 모든 $n \ge 0$에서
$$
P_n(s)\,P_n(-s) = -s^2\,(n!)^2\,R_n(s)
$$
임을 $n$에 대한 귀납으로 보인다. $n = 0$이면 왼쪽은 $s \cdot (-s) = -s^2$이고 오른쪽도 $-s^2$이다. $n$에서 성립하면 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&P_{n+1}(s)\,P_{n+1}(-s) \\
&\ = P_n(s)\,P_n(-s) \\
&\qquad \cdot (s + n + 1)(-s + n + 1) \\
&\ = -s^2\,(n!)^2\,R_n(s) \\
&\qquad \cdot (n + 1)^2\Bigl(1 - \frac{s^2}{(n + 1)^2}\Bigr) \\
&\ = -s^2\,\bigl((n + 1)!\bigr)^2\,R_{n+1}(s)
\end{aligned}
$$
이다. $n$이 자연수이면 $\mathsf{G}_n(s) = P_n(s)\,n^{-s}/n!$이고 $\mathsf{G}_n(-s) = P_n(-s)\,n^{s}/n!$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)에 의해 $n^{-s}\,n^{s} = 1$이므로 (6)이 나온다.

**$s\,R_n(s)$의 극한은 $F(s)$이다.** $s = 0$이면 모든 항이 $0$이고, 극한 (6)의 (i)에 의해 $\mathsf{G}(0) = 0$이므로 $F(0) = 0$이다. $s \ne 0$이라 하자. 극한 (3)과 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)에 의해 $\mathsf{G}_n(s)\,\mathsf{G}_n(-s)$는 $\mathsf{G}(s)\,\mathsf{G}(-s)$로 수렴한다. 극한 (4)의 (i)에 $-s$를 넣으면 $\mathsf{G}(-s) = -s\,\mathsf{G}(1 - s)$이므로 이 극한은 $-s\,F(s)$이다. (6)에 의해 $s\,R_n(s) = \frac{1}{-s}\,\mathsf{G}_n(s)\,\mathsf{G}_n(-s)$이므로, $n$번째 항이 $s\,R_n(s)$인 복소수열은 $F(s)$로 수렴한다.

**허수축의 위쪽 절반에서 $F = S$이다.** $t$를 양의 실수라 하고 $s = it$로 두자. $s^2 = -t^2$이므로 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (1)의 (v)에 의해 $R_n(it)$는 실수
$$
\Bigl(1 + \frac{t^2}{1^2}\Bigr)\cdots\Bigl(1 + \frac{t^2}{n^2}\Bigr)
$$
을 $\iota$로 옮긴 것이다. [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]의 (4)에 의해 이 실수의 수열은 $\frac{\sinh(\pi t)}{\pi t}$로 수렴한다. [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (6)의 (i)과 (2)에 의해
$$
F(it) = it \cdot \frac{\sinh(\pi t)}{\pi t} = \frac{i\sinh(\pi t)}{\pi}
$$
이다. 한편 $\pi i \cdot it = -\pi t$이고, [[complex-exponential-function|복소 지수함수]]의 (2)와 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 정의에 의해
$$
\begin{aligned}
S(it) &= \frac{\exp(-\pi t) - \exp(\pi t)}{2\pi i} \\
&= -\frac{\sinh(\pi t)}{\pi i} = \frac{i\sinh(\pi t)}{\pi}
\end{aligned}
$$
이다. 따라서 $F(it) = S(it)$이다.

**(2)와 (1).** $\mathsf{G}$는 정함수이고(극한 (3)의 (ii)) $s$에서의 값이 $1 - s$인 함수는 정함수이므로([[complex-derivative|복소 미분]]의 (5)), [[complex-derivative-rules|복소 미분의 법칙]]의 (5)와 (2)에 의해 $F$는 정함수이다. $S$는 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 정함수이다. $\mathbb{C}$는 영역이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)). $E = \{s \in \mathbb{C} : F(s) = S(s)\}$라 하면 모든 양의 실수 $t$에서 $it \in E$이다. $r$이 양의 실수이면 $\frac{ir}{2}$는 $E$의 원소이고 $0$이 아니며 절댓값이 $r$보다 작으므로, [[limit-of-complex-function|복소함수의 극한]]의 (1)의 (i)에 의해 $0$은 $E$의 집적점이다. [[identity-theorem|일치 정리]]의 (2)에 의해 모든 복소수 $s$에서 $F(s) = S(s)$이다. 이것이 (2)이고, $s\,R_n(s)$의 극한이 $F(s)$이므로 (1)도 나온다.

**(3).** $\exp(\pi i s) = \exp(-\pi i s)$인 것은 정확히 $S(s) = 0$일 때이고, (2)에 의해 정확히 $\mathsf{G}(s) = 0$이거나 $\mathsf{G}(1 - s) = 0$일 때이다. [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]의 (1)의 (i)에 의해 앞의 것은 $s$가 $0$ 이하의 정수일 때이고, 뒤의 것은 $1 - s$가 $0$ 이하의 정수일 때, 곧 $s$가 $1$ 이상인 정수일 때이다. 둘을 합하면 $s$가 정수일 때이다. $s$가 정수가 아니면 $1 - s$도 정수가 아니므로 $\Gamma(s) = \frac{1}{\mathsf{G}(s)}$, $\Gamma(1 - s) = \frac{1}{\mathsf{G}(1 - s)}$이고, (2)의 양변의 역수를 취한다.

**(4).** (2)에 $\frac{1}{2} + s$를 넣는다. $1 - \bigl(\frac{1}{2} + s\bigr) = \frac{1}{2} - s$이다. [[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $\exp\bigl(\frac{\pi i}{2}\bigr) = i$이고 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp\bigl(-\frac{\pi i}{2}\bigr) = \frac{1}{i} = -i$이다. 같은 항목의 (1)에 의해
$$
\begin{aligned}
&S\Bigl(\frac{1}{2} + s\Bigr) \\
&\quad = \frac{i\exp(\pi i s) + i\exp(-\pi i s)}{2\pi i} \\
&\quad = \frac{\exp(\pi i s) + \exp(-\pi i s)}{2\pi}
\end{aligned}
$$
이다. $\frac{1}{2} + s$가 정수가 아니면 (3)에 의해 이 값은 $0$이 아니고, (3)의 등식에 $\frac{1}{2} + s$를 넣으면 둘째 식이다.

**(5).** 실수 $x$에서 [[cosine-and-sine|코사인과 사인]]의 (1)과 (3)에 의해 $\exp(\pi i x) - \exp(-\pi i x) = 2i\sin(\pi x)$이므로 $S(\iota(x))$는 실수 $\frac{\sin(\pi x)}{\pi}$를 $\iota$로 옮긴 것이다. $\iota(x)\,R_n(\iota(x))$도 진술의 실수를 $\iota$로 옮긴 것이므로, [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (6)의 (i)에 의해 (1)에서 첫째 문장이 나온다. $x$가 정수가 아니면 (3)에 의해 $\sin(\pi x) \ne 0$이고, (3)의 오른쪽은 $\frac{2\pi i}{2i\sin(\pi x)} = \frac{\pi}{\sin(\pi x)}$이다.
:::

## 예시와 반례

:::example[s = 1/2 에서 읽는 월리스 곱]
(5)에 $x = \frac{1}{2}$을 넣으면 $\Gamma\bigl(\frac{1}{2}\bigr)^2 = \pi$입니다. $\Gamma\bigl(\frac{1}{2}\bigr)$은 양수이므로 $\sqrt{\pi}$입니다. 가우스 적분으로 얻은 값과 같습니다.

첫째 식은 $\frac{1}{2}\bigl(1 - \frac{1}{4}\bigr)\bigl(1 - \frac{1}{16}\bigr)\cdots\bigl(1 - \frac{1}{4n^2}\bigr)$이 $\frac{1}{\pi}$로 수렴한다는 것이 됩니다. $1 - \frac{1}{4k^2} = \frac{(2k - 1)(2k + 1)}{(2k)^2}$이므로 $\frac{1}{2}$을 뺀 곱은 [[wallis-product|월리스 곱]]의 $w_n$의 역수이고, $w_n$이 $\frac{\pi}{2}$로 수렴한다는 그 항목의 (4)와 맞습니다.
:::

:::example[s = 1/3 에서의 값]
$\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) (5)에 의해
$$
\Gamma\Bigl(\frac{1}{3}\Bigr)\,\Gamma\Bigl(\frac{2}{3}\Bigr) = \frac{2\pi}{\sqrt{3}}
$$
이고 약 $3.6276$입니다. 반사 공식은 두 값의 곱을 알려 주지만 $\Gamma\bigl(\frac{1}{3}\bigr)$ 하나의 값을 알려 주지는 않습니다.
:::

:::counterexample[복소평면 전체에서의 고른 수렴]
(1)의 수렴은 복소평면 전체에서 고르지는 않습니다. $s = n + 1$을 넣으면 극한은 $0$이지만 $n$번째 항은
$$
\begin{aligned}
&(n + 1)\,R_n(n + 1) \\
&\quad = (-1)^n\,\frac{(2n + 1)!}{(n!)^2}
\end{aligned}
$$
입니다. $n = 1$이면 $-6$, $n = 2$이면 $30$이고, 절댓값은 언제나 $1$ 이상이며 빠르게 커집니다. 곱에 인수가 $n$개뿐이면 $n + 1$에서 $0$이 될 까닭이 없기 때문입니다.
:::

## 확인 질문

:::check[직선 Re s = 1/2 위의 절댓값]
실수 $y$에 대하여 $\bigl|\Gamma\bigl(\frac{1}{2} + iy\bigr)\bigr|^2$을 쌍곡코사인으로 나타내십시오.

**답.** (4)에 $s = iy$를 넣습니다. $\frac{1}{2} + iy$는 어떤 $y$에서도 정수가 아닙니다. [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (iii)에 의해 $\Gamma\bigl(\frac{1}{2} - iy\bigr)$는 $\Gamma\bigl(\frac{1}{2} + iy\bigr)$의 켤레이므로
$$
\begin{aligned}
&\Bigl|\Gamma\Bigl(\frac{1}{2} + iy\Bigr)\Bigr|^2 \\
&\quad = \frac{2\pi}{\exp(-\pi y) + \exp(\pi y)} \\
&\quad = \frac{\pi}{\cosh(\pi y)}
\end{aligned}
$$
입니다. $y = 0$이면 $\pi$이고, $|y|$가 커지면 빠르게 작아집니다.
:::

:::check[음의 반정수에서 반사 공식 쓰기]
(5)로 $\Gamma\bigl(-\frac{1}{2}\bigr)\,\Gamma\bigl(\frac{3}{2}\bigr)$을 구하고, 두 값을 따로 구한 것과 견주십시오.

**답.** $x = -\frac{1}{2}$이면 $1 - x = \frac{3}{2}$이고 $\sin\bigl(-\frac{\pi}{2}\bigr) = -1$이므로 곱은 $-\pi$입니다. 따로 구하면 [[extended-gamma-function|감마함수의 연장과 극]]의 (2)의 (i)에 의해 $\Gamma\bigl(\frac{3}{2}\bigr) = \frac{1}{2}\,\Gamma\bigl(\frac{1}{2}\bigr) = \frac{\sqrt{\pi}}{2}$이고 $\Gamma\bigl(\frac{1}{2}\bigr) = -\frac{1}{2}\,\Gamma\bigl(-\frac{1}{2}\bigr)$에서 $\Gamma\bigl(-\frac{1}{2}\bigr) = -2\sqrt{\pi}$이므로 곱은 $-\pi$입니다.
:::
