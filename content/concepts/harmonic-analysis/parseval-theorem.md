---
title: 파스발 정리(푸리에 급수)
title_en: Parseval's Theorem for Fourier Series
aliases: [파스발 정리, 푸리에 급수의 파스발 정리, Parseval's theorem, Parseval's theorem for Fourier series]
kind: theorem
field: harmonic-analysis
msc: ["42A16", "42A20"]
level: undergrad
summary: "적분가능한 2π-주기함수 f, g 에 대하여 ‖f‖₂² 은 |f̂(0)|² 에 n 과 −n 의 계수의 절댓값 제곱을 묶은 급수를 더한 것과 같고, 적분 내적 ⟨f, g⟩₂ 는 Σ_{n=−N}^{N} f̂(n) 과 ĝ(n) 의 켤레의 곱의 N → ∞ 극한이다. 계수가 모두 같은 두 함수는 L² 반노름으로 거리가 0 이고, 실수 꼴 계수로 쓴 식도 진술한다."
requires: [order-properties-of-reals, absolute-value, square-root-exists, sequence, limit-of-sequence, series-and-partial-sums, sum-of-a-series, linearity-of-series, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, convergence-of-complex-sequences, symmetric-finite-sum, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, cauchy-schwarz-for-integrals, best-approximation-by-fourier-partial-sums, bessel-inequality, bessel-inequality-examples, mean-square-convergence]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.6소절 Parseval's theorem, Theorem 11.8.13 과 그 증명 (pp.204–205); 11.8.2소절 Fourier series (p.194), Example 11.8.3 (p.194); 11.8.7소절 Exercises, Exercise 11.8.8 (p.206)"
    checked: original
    note: "Theorem 11.8.13 (p.204)은 [−π, π] 에서 리만 적분가능한 2π-주기함수 f, g 와 그 계수 c_n, d_n 에 대하여 lim ‖f − s_N(f)‖₂² = 0, ⟨f, g⟩ = Σ_{n=−∞}^{∞} c_n\\overline{d_n}, ‖f‖₂² = Σ_{n=−∞}^{∞} |c_n|² 을 진술한다. 이름은 각주에서 Marc-Antoine Parseval 을 든다(p.204). (1)과 (2)가 뒤의 두 주장이다. 출처는 11.8.2소절(p.194)에서 양쪽으로 무한한 푸리에 급수의 수렴을 흔히 대칭 부분합의 극한 lim_{N→∞} Σ_{n=−N}^{N} 으로 말한다고 적는다. 이 항목은 (1)을 n 과 −n 의 항을 묶은 실수열의 급수로, (2)를 대칭 부분합의 극한으로 적는다. 출처의 (2)의 증명(pp.204–205)은 ⟨s_N(f), g⟩ = Σ_{n=−N}^{N} c_n\\overline{d_n} 과 코시–슈바르츠로 |⟨f, g⟩ − ⟨s_N(f), g⟩| 를 ‖f − s_N(f)‖₂ 로 누르는 것이고 이 항목도 같은 길이다. 출처는 (1)을 g = f 로 두어 얻고, 이 항목은 부분합의 피타고라스 식으로 얻는다. (3)과 (4)는 이 항목이 더했다. Exercise 11.8.8 (p.206)은 0 < x < 2π 에서 f(x) = x 인 2π-주기함수에 파스발 정리를 써서 Σ 1/n² = π²/6 을 구하게 한다. 예시 '계단함수 h 와 홀수의 역제곱의 합'의 h 는 Example 11.8.3(p.194)의 계단함수와 π 의 홀수배에서만 다르다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 실수 꼴 (4)의 정규화(복소 a, b 에서도)와 계단함수의 π²/8 을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$, 실숫값은 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 적분 내적 $\langle f, g \rangle_2$, L² 반노름 $\|f\|_2$와 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다. 실수열의 급수와 그 수렴, 합 $\sum_{k=1}^{\infty}$는 [[series-and-partial-sums]], [[sum-of-a-series]]의 것이고, 0부터 번호가 붙은 복소수열과 그 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 것이다.

$f$, $g$를 적분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (반노름) 자연수 $k$에서의 값이 $|\hat{f}(k)|^2 + |\hat{f}(-k)|^2$인 실수열의 급수는 수렴하고
   $$
   \begin{aligned}
   \|f\|_2^2 &= |\hat{f}(0)|^2 \\
   &\quad + \sum_{k=1}^{\infty} \bigl(|\hat{f}(k)|^2 \\
   &\qquad + |\hat{f}(-k)|^2\bigr)
   \end{aligned}
   $$
   이다. 곧 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어, $N \ge N_0$인 모든 정수 $N$에서
   $$
   0 \le \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 < \varepsilon
   $$
   이다.
2. (내적) 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어, $N \ge N_0$인 모든 정수 $N$에서
   $$
   \Bigl|\langle f, g \rangle_2 - \sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}\Bigr| < \varepsilon
   $$
   이다. 곧 $N$에서의 값이 $\sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}$인 0부터 번호가 붙은 복소수열은 $\langle f, g \rangle_2$로 수렴한다.
3. (계수가 같은 두 함수) 모든 정수 $n$에서 $\hat{f}(n) = \hat{g}(n)$이면 $\|f - g\|_2 = 0$이다. 이때 모든 적분가능한 $2\pi$-주기함수 $h$에서 $\langle f, h \rangle_2 = \langle g, h \rangle_2$이고, $\|f\|_2 = \|g\|_2$이다. $f$와 $g$가 연속이기도 하면 $f = g$이다.
4. (실수 꼴) 자연수 $k$에서의 값이 $|a_k(f)|^2 + |b_k(f)|^2$인 실수열의 급수는 수렴하고
   $$
   \begin{aligned}
   \|f\|_2^2 &= \frac{|a_0(f)|^2}{4} \\
   &\quad + \frac{1}{2}\sum_{k=1}^{\infty} \bigl(|a_k(f)|^2 \\
   &\qquad + |b_k(f)|^2\bigr)
   \end{aligned}
   $$
   이다. $f$가 실숫값이면 $0$ 이상인 정수 $n$마다 $a_n(f) = \iota(\alpha_n)$, 양의 정수 $n$마다 $b_n(f) = \iota(\beta_n)$인 실수 $\alpha_n$, $\beta_n$이 있고, $f = \iota \circ u$인 실함수 $u$에 대하여
   $$
   \begin{aligned}
   &\frac{1}{\pi}\int_{-\pi}^{\pi} u(x)^2\,dx \\
   &\quad = \frac{\alpha_0^2}{2} + \sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2)
   \end{aligned}
   $$
   이다.
:::

:::english
Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$, real-form coefficients $a_n(f)$, $b_n(f)$ and real-valuedness are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series. The integral inner product $\langle f, g \rangle_2$, the L² seminorm $\|f\|_2$ and the convention of writing an expression for values inside them are those of the entry on the integral inner product. Symmetric finite sums are those of the corresponding entry, and conjugates and moduli are those of the entries on complex conjugates and moduli. Series of real sequences, their convergence and sums $\sum_{k=1}^{\infty}$ are those of the entries on series and partial sums and on sums of series, and complex sequences indexed from zero and their convergence are those of (6) of the entry on convergence of complex sequences.

Let $f$ and $g$ be integrable $2\pi$-periodic functions. The following hold.

1. (Seminorm) The series of the real sequence whose value at a natural number $k$ is $|\hat{f}(k)|^2 + |\hat{f}(-k)|^2$ converges and
   $$
   \begin{aligned}
   \|f\|_2^2 &= |\hat{f}(0)|^2 \\
   &\quad + \sum_{k=1}^{\infty} \bigl(|\hat{f}(k)|^2 \\
   &\qquad + |\hat{f}(-k)|^2\bigr).
   \end{aligned}
   $$
   That is, for every positive real number $\varepsilon$ there is a nonnegative integer $N_0$ such that for every integer $N \ge N_0$,
   $$
   0 \le \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 < \varepsilon.
   $$
2. (Inner product) For every positive real number $\varepsilon$ there is a nonnegative integer $N_0$ such that for every integer $N \ge N_0$,
   $$
   \Bigl|\langle f, g \rangle_2 - \sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}\Bigr| < \varepsilon.
   $$
   That is, the complex sequence indexed from zero whose value at $N$ is $\sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}$ converges to $\langle f, g \rangle_2$.
3. (Two functions with the same coefficients) If $\hat{f}(n) = \hat{g}(n)$ for every integer $n$, then $\|f - g\|_2 = 0$. In that case $\langle f, h \rangle_2 = \langle g, h \rangle_2$ for every integrable $2\pi$-periodic function $h$, and $\|f\|_2 = \|g\|_2$. If moreover $f$ and $g$ are continuous, then $f = g$.
4. (Real form) The series of the real sequence whose value at a natural number $k$ is $|a_k(f)|^2 + |b_k(f)|^2$ converges and
   $$
   \begin{aligned}
   \|f\|_2^2 &= \frac{|a_0(f)|^2}{4} \\
   &\quad + \frac{1}{2}\sum_{k=1}^{\infty} \bigl(|a_k(f)|^2 \\
   &\qquad + |b_k(f)|^2\bigr).
   \end{aligned}
   $$
   If $f$ is real-valued, then there are real numbers $\alpha_n$ for nonnegative integers $n$ and $\beta_n$ for positive integers $n$ with $a_n(f) = \iota(\alpha_n)$ and $b_n(f) = \iota(\beta_n)$, and for the real function $u$ with $f = \iota \circ u$,
   $$
   \begin{aligned}
   &\frac{1}{\pi}\int_{-\pi}^{\pi} u(x)^2\,dx \\
   &\quad = \frac{\alpha_0^2}{2} + \sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2).
   \end{aligned}
   $$
:::

## 직관

[[bessel-inequality|베셀 부등식]]은 계수의 제곱의 합이 $\|f\|_2^2$를 넘지 않는다는 것이었습니다. 파스발 정리는 그 합이 정확히 $\|f\|_2^2$라는 것입니다. [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 피타고라스 식
$$
\begin{aligned}
&\|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 \\
&\quad = \|f(x) - s_N(f; x)\|_2^2
\end{aligned}
$$
에서 왼쪽의 모자란 양은 오른쪽의 거리의 제곱이고, [[mean-square-convergence|평균제곱 수렴]]이 그 거리가 $0$으로 간다고 말하므로 모자란 양도 $0$으로 갑니다. 함수 $\exp(inx)$들이 직교하는 좌표축처럼 움직이고, 길이의 제곱이 좌표의 제곱의 합이 되는 것과 같습니다.

내적도 같습니다. $s_N(f; x)$와 $g$의 내적은 계수의 곱의 합이고, $f$를 $s_N(f; x)$로 바꾸어 생기는 차이는 코시–슈바르츠 부등식으로 $\|f(x) - s_N(f; x)\|_2\,\|g\|_2$ 이하입니다. 다만 $\|\cdot\|_2$는 양의 정부호가 아니어서, 계수가 모두 같은 두 함수는 L² 반노름으로 거리가 $0$일 뿐 값이 같다고는 할 수 없습니다. 두 함수가 연속이면 값까지 같습니다.

## 증명

:::idea
피타고라스 식 $\|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 = \|f(x) - s_N(f; x)\|_2^2$과 평균제곱 수렴으로 (1)을 얻는다. (2)는 $\langle s_N(f; x), g \rangle_2 = \sum_{n=-N}^{N} \hat{f}(n)\overline{\hat{g}(n)}$과 코시–슈바르츠 부등식, (3)은 (1)을 $f - g$에 쓴 것, (4)는 $|a_k|^2 + |b_k|^2 = 2(|\hat{f}(k)|^2 + |\hat{f}(-k)|^2)$이다.
:::

:::proof
"계수 (n)"은 [[fourier-coefficients]], "내적 (n)"은 [[integral-inner-product]], "코시–슈바르츠 (n)"은 [[cauchy-schwarz-for-integrals]], "최선 근사 (n)"은 [[best-approximation-by-fourier-partial-sums]], "평균제곱 (n)"은 [[mean-square-convergence]], "순서 (n)"은 [[order-properties-of-reals]]의 번호이다.

**(1)** $0$ 이상인 정수 $N$에 대하여 $R_N = \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2$으로 두면, 최선 근사 (2)에 의해 $R_N = \|f(x) - s_N(f; x)\|_2^2 \ge 0$이다.

$\varepsilon > 0$이라 하자. [[square-root-exists]]의 (1)에 의해 $\sqrt{\varepsilon} > 0$이다. 평균제곱 (1)을 $\sqrt{\varepsilon}$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$에서 $0 \le \|f(x) - s_N(f; x)\|_2 < \sqrt{\varepsilon}$이고, 순서 (7)의 (i)에 의해 $R_N < \sqrt{\varepsilon}\sqrt{\varepsilon} = \varepsilon$이다. 이것이 (1)의 둘째 문장이다.

자연수 $k$에서 $t_k = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$으로 두고 $(t_k)$의 $N$번째 부분합을 $S_N$이라 하자. [[bessel-inequality|베셀 부등식]]의 (2)에 의해 $S_N + |\hat{f}(0)|^2 = \sum_{n=-N}^{N} |\hat{f}(n)|^2$이므로, $L = \|f\|_2^2 - |\hat{f}(0)|^2$으로 두면 $L - S_N = R_N$이다. $\varepsilon > 0$에 대하여 위의 $N_0$을 잡으면, $\max\{N_0, 1\}$ 이상인 모든 자연수 $N$에서 [[absolute-value]]의 (1)에 의해 $|S_N - L| = R_N < \varepsilon$이다. [[limit-of-sequence]]의 정의에 의해 $(S_N)$은 $L$로 수렴하므로, [[series-and-partial-sums]], [[sum-of-a-series]]의 정의에 의해 $(t_k)$의 급수는 수렴하고 그 합은 $L$이다. 이것이 (1)의 등식이다.

**(2)** $0$ 이상인 정수 $N$을 잡자. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 차수가 $N$ 이하인 삼각다항식이고 적분가능한 $2\pi$-주기함수이다. 내적 (7)의 (ii)의 둘째 식에 의해
$$
\langle s_N(f; x), g \rangle_2 = \sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}
$$
이고, 코시–슈바르츠 (4)에 의해
$$
\begin{aligned}
&\Bigl|\langle f, g \rangle_2 - \sum_{n=-N}^{N} \hat{f}(n)\,\overline{\hat{g}(n)}\Bigr| \\
&\quad \le \|f(x) - s_N(f; x)\|_2\,\|g\|_2
\end{aligned}
$$
이다. $\varepsilon > 0$이라 하자. $\|g\|_2 + 1 > 0$이므로 평균제곱 (1)을 양수 $\varepsilon/(\|g\|_2 + 1)$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$에서 $\|f(x) - s_N(f; x)\|_2 < \varepsilon/(\|g\|_2 + 1)$이다. 그러면 순서 (4)의 (iii)과 $\|g\|_2 < \|g\|_2 + 1$에 의해
$$
\begin{aligned}
&\|f(x) - s_N(f; x)\|_2\,\|g\|_2 \\
&\quad \le \frac{\varepsilon\,\|g\|_2}{\|g\|_2 + 1} < \varepsilon
\end{aligned}
$$
이다. 마지막 부등식은 순서 (6)의 (iv)이다. 둘째 문장은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 (ii)이다.

**(3)** 계수 (2)에 의해 $f - g$는 적분가능한 $2\pi$-주기함수이고 모든 정수 $n$에서 $\widehat{f - g}(n) = \hat{f}(n) - \hat{g}(n) = 0$이다. (1)을 $f - g$에 쓰면, 그 실수열의 모든 항이 $0$이므로 부분합이 모두 $0$이고 급수의 합은 $0$이다. 따라서 $\|f - g\|_2^2 = |0|^2 + 0 = 0$이고, $\|f - g\|_2 \ge 0$이므로 [[square-root-exists]]의 (1)의 유일성에 의해 $\|f - g\|_2 = 0$이다. 코시–슈바르츠 (4)에 의해 $|\langle f, h \rangle_2 - \langle g, h \rangle_2| \le 0 \cdot \|h\|_2 = 0$이므로 $\langle f, h \rangle_2 = \langle g, h \rangle_2$이고, 코시–슈바르츠 (2)의 마지막 부등식에 의해 $\bigl|\,\|f\|_2 - \|g\|_2\,\bigr| \le 0$이므로 $\|f\|_2 = \|g\|_2$이다. $f$와 $g$가 연속이면 내적 (4)의 (iii)에 의해 $f = g$이다.

**(4)** 자연수 $k$에서 $A = \hat{f}(k)$, $B = \hat{f}(-k)$로 쓰자. 계수 (4)의 (i)에 의해 $a_k(f) = A + B$, $b_k(f) = i(A - B)$이고, [[modulus-of-complex-number]]의 (3)과 (5)에 의해 $|i| = 1$이므로 $|b_k(f)| = |A - B|$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)의 두 식을 더하면
$$
\begin{aligned}
&|a_k(f)|^2 + |b_k(f)|^2 \\
&\quad = |A + B|^2 + |A - B|^2 \\
&\quad = 2|A|^2 + 2|B|^2 = 2t_k
\end{aligned}
$$
이다. (1)과 [[linearity-of-series]]의 (2)에 의해 자연수 $k$에서의 값이 $|a_k(f)|^2 + |b_k(f)|^2$인 실수열의 급수는 수렴하고 그 합은 $2L$이다. 계수 (4)의 (i)에 의해 $a_0(f) = 2\hat{f}(0)$이므로 $|a_0(f)|^2/4 = |\hat{f}(0)|^2$이고, 진술의 오른쪽은 $|\hat{f}(0)|^2 + L = \|f\|_2^2$이다.

$f$가 실숫값이면 계수 (4)의 (ii)에 의해 $a_n(f)$, $b_n(f)$는 실수인 복소수이므로 그런 실수 $\alpha_n$, $\beta_n$이 있다. [[modulus-of-complex-number]]의 (5)와 [[absolute-value]]의 (5)에 의해 $|a_n(f)|^2 = \alpha_n^2$이고 $|b_n(f)|^2 = \beta_n^2$이다. 내적 (3)의 마지막 문장에 의해 $\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx$이므로, 앞의 등식의 양변에 $2$를 곱하고 linearity-of-series 의 (2)로 $\frac{1}{2}$배를 옮기면 마지막 등식이 된다.
:::

## 예시와 반례

:::example[계단함수 h 와 홀수의 역제곱의 합]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 모든 점에서 $|h(x)| = 1$이므로 $\|h\|_2 = 1$입니다([[integral-inner-product|적분 내적]]의 (3)). 같은 번호에 의해 $a_n(h) = 0$이고 $b_k(h) = 2(1 - (-1)^k)/(\pi k)$이므로, 홀수 $k$에서 $|b_k(h)|^2 = 16/(\pi^2 k^2)$, 짝수 $k$에서 $0$입니다. (4)의 첫 식은
$$
1 = \frac{1}{2}\sum_{k=1}^{\infty} |b_k(h)|^2
$$
입니다. $k$번째 항이 $|b_k(h)|^2$인 수열의 $2j$번째 부분합은, 짝수 번째 항이 $0$이므로 $j$번째 항이 $16/(\pi^2(2j - 1)^2)$인 수열의 $j$번째 부분합과 같습니다($j$에 대한 귀납). 앞의 부분합 수열이 $2$로 수렴하므로 $2j$번째 항만 모은 것도 $2$로 수렴하고, 양변에 $\pi^2/16$을 곱하면
$$
\sum_{j=1}^{\infty} \frac{1}{(2j - 1)^2} = \frac{\pi^2}{8}
$$
입니다. [[bessel-inequality-examples|베셀 부등식의 예]]의 (1)의 부등식이 등식이 됩니다.
:::

:::counterexample[계수가 모두 0 인 영함수가 아닌 함수]
[[integral-inner-product|적분 내적]]의 (4)의 (ii)의 함수($2\pi$의 정수배에서 $1$, 그 밖에서 $0$)는 모든 $h$에서 그 함수와 $h$의 내적이 $0$이므로, 내적 (7)의 (i)에 의해 계수가 모두 $0$이고 영함수와 계수가 같습니다. (3)은 그 함수와 영함수의 L² 반노름으로 잰 거리가 $0$이라는 것만 말합니다. 그 함수는 $0$에서 값이 $1$이므로 영함수가 아니고, (3)의 마지막 문장의 연속 가정은 빼면 안 됩니다.
:::

## 확인 질문

:::check[f 가 차수가 N 이하인 삼각다항식이면 (1)의 급수는 어떻게 되는가?]
$|n| > N$이면 $\hat{f}(n) = 0$이므로([[fourier-coefficients|푸리에 계수]]의 (6)) 급수의 $N$번째 이후의 항이 모두 $0$이고, (1)은 유한 합 $\|f\|_2^2 = \sum_{n=-N}^{N} |\hat{f}(n)|^2$이 됩니다. 이것은 [[integral-inner-product|적분 내적]]의 (7)의 (iii)과 같은 식입니다.
:::

:::check[g = f 로 두면 (2)는 무엇이 되는가?]
$\hat{f}(n)\,\overline{\hat{f}(n)} = |\hat{f}(n)|^2$이고([[modulus-of-complex-number]]의 (2)) $\langle f, f \rangle_2 = \|f\|_2^2$이므로([[integral-inner-product|적분 내적]]의 (1)), (2)는 $\sum_{n=-N}^{N} |\hat{f}(n)|^2$이 $\|f\|_2^2$로 간다는 것, 곧 (1)의 둘째 문장이 됩니다.
:::
