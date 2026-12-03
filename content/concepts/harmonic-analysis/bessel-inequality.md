---
title: 베셀 부등식(푸리에 계수)
title_en: Bessel's Inequality for Fourier Coefficients
aliases: [푸리에 계수의 베셀 부등식, 푸리에 계수의 제곱합의 어림, Bessel's inequality for Fourier coefficients, Bessel's inequality for Fourier series]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 의 푸리에 계수에 대하여 −N 부터 N 까지의 |f̂(n)|² 의 합은 ‖f‖₂² 이하이고, 자연수 k 에서 |f̂(k)|² + |f̂(−k)|² 인 항의 급수는 수렴하며 그 합에 |f̂(0)|² 을 더한 것도 ‖f‖₂² 이하이다. 따라서 |n| 이 커지면 f̂(n) 과 실수 꼴 계수 a_n(f), b_n(f) 가 0 으로 간다. 실수 꼴로는 |a₀(f)|²/4 + (1/2)Σ(|a_k(f)|² + |b_k(f)|²) ≤ ‖f‖₂² 이다."
requires: [order-properties-of-reals, absolute-value, upper-bound-and-supremum, sequence, limit-of-sequence, series-and-partial-sums, sum-of-a-series, comparison-test, linearity-of-series, terms-of-convergent-series-tend-to-zero, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, convergence-of-complex-sequences, symmetric-finite-sum, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, best-approximation-by-fourier-partial-sums]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 와 그 뒤 문단 (pp.194–195); 11.8.3소절 Orthonormal systems, Theorem 11.8.9 (p.199); 11.8.4소절 The Dirichlet kernel and approximate delta functions 첫 문단 (p.200)"
    checked: original
    note: "출처의 Theorem 11.8.9(p.199)는 [a, b] 위의 리만 적분가능한 f 와 정규직교계 {φ_n}_{n=1}^∞, f(x) ∼ Σ_{n=1}^∞ c_nφ_n(x) 에 대하여 Σ_{n=1}^∞ |c_n|² ≤ ∫_a^b |f|² = ‖f‖₂² 을 진술하고, 이어서 ∫_a^b |f|² < ∞ 이면 급수가 수렴하고 따라서 lim_{k→∞} c_k = 0 이라고 적는다. 바로 앞에서 Σ_{n=1}^{k} |c_n|² = ‖s_k‖₂² 을 적고 '극한을 잡아 베셀 부등식을 얻는다'고 하며, 이름은 각주에서 Friedrich Wilhelm Bessel 을 든다(p.199). p.200 은 x 에서의 값이 e^{inx} 인 함수들과 (1/2π)∫_{−π}^{π} 의 경우에 (1/2π)∫_{−π}^{π} |s_N(f; x)|² dx = Σ_{n=−N}^{N} |c_n|² ≤ (1/2π)∫_{−π}^{π} |f(x)|² dx 를 '베셀로 가는 부등식'이라 부른다. (1)은 p.200 의 이 부등식이다. (2)는 Theorem 11.8.9 를 정수로 번호가 붙은 계수에 맞게 n 과 −n 의 항을 묶은 급수로 진술한 것이고, (3)은 그 lim c_k = 0 을 양쪽 번호와 실수 꼴 계수에 대하여 ε 꼴로 적은 것이다. 이 항목의 증명은 극한을 잡는 대신 부분합이 위로 유계인 0 이상인 항의 급수가 수렴한다는 것을 쓴다. 리만 적분가능한 함수에서는 ∫_a^b |f|² 이 늘 실수이므로 출처의 'In particular' 문장의 가정은 늘 성립한다. (4)는 (2)를 실수 꼴 계수로 옮긴 것이다. 확인 질문 '삼각다항식이면 (1)에서 등호가 되는가?'는 출처 p.199 의 ∫_a^b |f − s_k|² = ∫_a^b |f|² − Σ_{n=1}^{k} |c_n|² 과 같은 식을 쓴다. 예시 '계단함수의 계수'의 h 는 출처 11.8.2소절의 Example 11.8.3(p.194)의 계단함수(−π < x < 0 에서 −1, 0 ≤ x ≤ π 에서 1)를 주기적으로 늘인 것과 π 의 홀수배에서만 다르고, 출처는 그 뒤 문단(p.195)에서 h 의 계수가 대략 1/n 처럼 0 으로 간다고 적는다. 같은 문단의 'integration does not notice if the value of a function changes at a single point' 는 반례 '계수가 모두 0 인 영함수가 아닌 함수'와 같은 취지이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 베셀 부등식의 예 셋(π²/8, π⁴/96, π²/6)을 다시 계산하고 11.8절 연습문제에서 부정 주장을 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$, 실숫값은 [[fourier-coefficients|푸리에 계수]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이고, L² 반노름 $\|f\|_2$는 [[integral-inner-product|적분 내적]]의 것이다. 실수열과 그 수렴, 급수의 수렴과 합 $\sum_{k=1}^{\infty}$는 [[limit-of-sequence]], [[series-and-partial-sums]], [[sum-of-a-series]]의 것이고, 복소수열과 그 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다. 절댓값은 [[modulus-of-complex-number]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (유한 합) $0$ 이상인 모든 정수 $N$에서
   $$
   \sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \|f\|_2^2
   $$
   이다.
2. (급수) 자연수 $k$에서의 값이 $|\hat{f}(k)|^2 + |\hat{f}(-k)|^2$인 실수열의 급수는 수렴하고, 그 $N$번째 부분합에 $|\hat{f}(0)|^2$을 더한 것은 $\sum_{n=-N}^{N} |\hat{f}(n)|^2$이다. 또
   $$
   \begin{aligned}
   &|\hat{f}(0)|^2 \\
   &\quad + \sum_{k=1}^{\infty} \bigl(|\hat{f}(k)|^2 + |\hat{f}(-k)|^2\bigr) \\
   &\le \|f\|_2^2
   \end{aligned}
   $$
   이다.
3. (계수는 $0$으로 간다) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $K$가 있어, $|n| \ge K$인 모든 정수 $n$에서 $|\hat{f}(n)| < \varepsilon$이고, $K$ 이상인 모든 자연수 $n$에서 $|a_n(f)| < \varepsilon$, $|b_n(f)| < \varepsilon$이다. 곧 자연수 $n$에서의 값이 각각 $\hat{f}(n)$, $\hat{f}(-n)$, $a_n(f)$, $b_n(f)$인 네 복소수열은 모두 $0$으로 수렴한다.
4. (실수 꼴) 자연수 $k$에서의 값이 $|a_k(f)|^2 + |b_k(f)|^2$인 실수열의 급수는 수렴하고
   $$
   \begin{aligned}
   &\frac{|a_0(f)|^2}{4} \\
   &\quad + \frac{1}{2}\sum_{k=1}^{\infty} \bigl(|a_k(f)|^2 + |b_k(f)|^2\bigr) \\
   &\le \|f\|_2^2
   \end{aligned}
   $$
   이다. $f$가 실숫값이면 $0$ 이상인 정수 $n$마다 $a_n(f) = \iota(\alpha_n)$, 양의 정수 $n$마다 $b_n(f) = \iota(\beta_n)$인 실수 $\alpha_n$, $\beta_n$이 있고, $f = \iota \circ u$인 실함수 $u$에 대하여
   $$
   \begin{aligned}
   &\frac{\alpha_0^2}{4} + \frac{1}{2}\sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2) \\
   &\quad \le \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$, real-form coefficients $a_n(f)$, $b_n(f)$, and real-valuedness are those of the entry on Fourier coefficients. Symmetric finite sums are those of the corresponding entry, and the L² seminorm $\|f\|_2$ is that of the entry on the integral inner product. Real sequences and their convergence, convergence of series and the sum $\sum_{k=1}^{\infty}$ are those of the entries on limits of sequences, series and partial sums, and sums of series; sequences of complex numbers and their convergence are those of the corresponding entry. The modulus is that of the entry on the modulus of a complex number.

Let $f$ be an integrable $2\pi$-periodic function. The following hold.

1. (Finite sums) For every integer $N \ge 0$,
   $$
   \sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \|f\|_2^2.
   $$
2. (Series) The series of the real sequence whose value at a natural number $k$ is $|\hat{f}(k)|^2 + |\hat{f}(-k)|^2$ converges, and its $N$th partial sum plus $|\hat{f}(0)|^2$ equals $\sum_{n=-N}^{N} |\hat{f}(n)|^2$. Moreover
   $$
   \begin{aligned}
   &|\hat{f}(0)|^2 \\
   &\quad + \sum_{k=1}^{\infty} \bigl(|\hat{f}(k)|^2 + |\hat{f}(-k)|^2\bigr) \\
   &\le \|f\|_2^2.
   \end{aligned}
   $$
3. (The coefficients tend to $0$) For every positive real number $\varepsilon$ there is a natural number $K$ such that $|\hat{f}(n)| < \varepsilon$ for every integer $n$ with $|n| \ge K$, and $|a_n(f)| < \varepsilon$, $|b_n(f)| < \varepsilon$ for every natural number $n \ge K$. That is, the four sequences of complex numbers whose values at a natural number $n$ are $\hat{f}(n)$, $\hat{f}(-n)$, $a_n(f)$, $b_n(f)$ all converge to $0$.
4. (Real form) The series of the real sequence whose value at a natural number $k$ is $|a_k(f)|^2 + |b_k(f)|^2$ converges, and
   $$
   \begin{aligned}
   &\frac{|a_0(f)|^2}{4} \\
   &\quad + \frac{1}{2}\sum_{k=1}^{\infty} \bigl(|a_k(f)|^2 + |b_k(f)|^2\bigr) \\
   &\le \|f\|_2^2.
   \end{aligned}
   $$
   If $f$ is real-valued, there are real numbers $\alpha_n$ (for integers $n \ge 0$) and $\beta_n$ (for positive integers $n$) with $a_n(f) = \iota(\alpha_n)$ and $b_n(f) = \iota(\beta_n)$, and for the real function $u$ with $f = \iota \circ u$,
   $$
   \begin{aligned}
   &\frac{\alpha_0^2}{4} + \frac{1}{2}\sum_{k=1}^{\infty} (\alpha_k^2 + \beta_k^2) \\
   &\quad \le \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx.
   \end{aligned}
   $$
:::

## 직관

[[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 피타고라스 식은 $\|f\|_2^2$을 "$f$와 부분합의 차의 반노름의 제곱"과 "$|\hat{f}(n)|^2$의 합"으로 나눕니다. 앞의 것은 $0$ 이상이므로 뒤의 것은 $\|f\|_2^2$을 넘을 수 없고, 이것이 (1)입니다. $N$을 늘려도 이 상한은 그대로이므로 $|\hat{f}(n)|^2$을 모두 더한 급수도 $\|f\|_2^2$을 넘지 않습니다((2)). 선형대수 3 강의의 정사영 항목에서 정규직교 열 $u_1, \dots, u_r$에 대하여 $\langle v, u_1 \rangle^2 + \cdots + \langle v, u_r \rangle^2 \le \lVert v \rVert^2$을 베셀 부등식이라 부른 것과 같은 꼴입니다. 여기서는 정규직교 열 자리에 $x$에서의 값이 $\exp(inx)$인 함수들이 무한히 많이 오고, 그래서 유한 합 대신 급수가 나옵니다.

수렴하는 급수의 항은 $0$으로 가므로 $|\hat{f}(n)|$은 $|n|$이 커지면 $0$으로 갑니다((3)). 적분가능한 함수이기만 하면 계수가 $0$으로 간다는 것이고, 얼마나 빨리 가는지는 말하지 않습니다. 예를 들어 계단함수의 계수는 홀수 $n$에서 $|n|$에 반비례하는 정도로만 작아집니다(아래 예시).

(1)과 (2)는 부등식일 뿐입니다. 삼각다항식이면 $N$이 차수 이상일 때 (1)이 등호가 되지만(아래 확인 질문), $2\pi$의 정수배에서만 $0$이 아닌 함수처럼 $\|f\|_2 = 0$인 함수에서는 양쪽이 모두 $0$이어서 등호이고, 일반적인 $f$에서 (2)가 등호인지는 이 항목이 말하지 않습니다.

## 증명

:::idea
(1)은 [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (2)에 있습니다. (2)는 $0$ 이상인 항의 급수의 부분합이 (1)에 의해 위로 유계라는 것에서, (3)은 수렴하는 급수의 항이 $0$으로 간다는 것에서 나옵니다. (4)는 $|a_k|^2 + |b_k|^2 = 2\bigl(|\hat{f}(k)|^2 + |\hat{f}(-k)|^2\bigr)$이라는 계산입니다.
:::

:::hint
$|z + w|^2 + |z - w|^2 = 2|z|^2 + 2|w|^2$입니다([[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)의 두 식을 더합니다).
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]], "계수 (n)"은 [[fourier-coefficients]]의 번호이다. 정수 $k$마다 $t_k = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$으로 쓴다. [[modulus-of-complex-number]]의 (1)과 순서 (5)의 (iii), (2)의 (iii)에 의해 모든 $k$에서 $t_k \ge 0$이다.

**1의 증명.** [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (2)의 "특히" 부분이다.

**2의 증명.** 자연수 $k$에서의 값이 $t_k$인 실수열을 $(t_k)$라 하자. 자연수 $N$에서 $(t_k)$의 $N$번째 부분합은 [[sum-of-a-series]]의 (1)에 의해 실수의 유한 합 $\sum_{k=1}^{N} t_k$이고, [[symmetric-finite-sum|양쪽 유한 합]]의 정의(항이 실수인 경우)에 의해
$$
\sum_{n=-N}^{N} |\hat{f}(n)|^2 = |\hat{f}(0)|^2 + \sum_{k=1}^{N} t_k
$$
이다. 이것이 둘째 문장이다. (1)과 순서 (2)의 (ii)에 의해 모든 자연수 $N$에서 $\sum_{k=1}^{N} t_k \le \|f\|_2^2 - |\hat{f}(0)|^2$이다. 곧 $(t_k)$의 부분합 수열은 위로 유계이고, 항이 $0$ 이상이므로 [[comparison-test|비교 판정법]]의 (1)에 의해 $(t_k)$의 급수는 수렴하며 그 합 $S$는 부분합 전체의 집합의 상한이다. $\|f\|_2^2 - |\hat{f}(0)|^2$은 그 집합의 상계이므로 [[upper-bound-and-supremum]]의 상한의 정의에 의해 $S \le \|f\|_2^2 - |\hat{f}(0)|^2$이고, 순서 (2)의 (ii)에 의해 진술의 부등식이다.

**3의 증명.** $\varepsilon > 0$이라 하자. (2)와 [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항]]의 (1)에 의해 $(t_k)$는 $0$으로 수렴하므로, $(\varepsilon/2)(\varepsilon/2) > 0$(순서 (5)의 (i))에 [[limit-of-sequence]]의 정의를 쓰면 자연수 $K$가 있어 $K$ 이상인 모든 자연수 $k$에서 $t_k = |t_k - 0| < (\varepsilon/2)(\varepsilon/2)$이다([[absolute-value]]의 (1)). 그런 $k$에서 $|\hat{f}(-k)|^2 \ge 0$이므로 $|\hat{f}(k)|^2 \le t_k$이고(순서 (2)의 (i)), 따라서 $|\hat{f}(k)|\,|\hat{f}(k)| < (\varepsilon/2)(\varepsilon/2)$이다. 두 수가 $0$ 이상이므로 순서 (7)의 (iii)에 의해 $|\hat{f}(k)| < \varepsilon/2$이다. 같은 방법으로 $|\hat{f}(-k)| < \varepsilon/2$이다.

$n$이 $|n| \ge K$인 정수이면 $k = |n|$은 $K$ 이상인 자연수이고 $n = k$ 또는 $n = -k$이므로 $|\hat{f}(n)| < \varepsilon/2 < \varepsilon$이다(순서 (8)). $n$이 $K$ 이상인 자연수이면 계수 (4)의 (i)과 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해
$$
\begin{aligned}
|a_n(f)| &= |\hat{f}(n) + \hat{f}(-n)| \\
&\le |\hat{f}(n)| + |\hat{f}(-n)| < \varepsilon
\end{aligned}
$$
이고(순서 (2)의 (iv)), [[modulus-of-complex-number]]의 (3)과 (5)에 의해 $|i| = 1$이므로 같은 방법으로 $|b_n(f)| = |\hat{f}(n) - \hat{f}(-n)| < \varepsilon$이다. 마지막 문장은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)의 ε–M 꼴이다.

**4의 증명.** $k$를 자연수라 하고 $A = \hat{f}(k)$, $B = \hat{f}(-k)$로 쓰자. 계수 (4)의 (i)에 의해 $a_k(f) = A + B$, $b_k(f) = i(A - B)$이고, [[modulus-of-complex-number]]의 (3)과 $|i| = 1$에 의해 $|b_k(f)| = |A - B|$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)의 두 식을 더하면
$$
\begin{aligned}
&|a_k(f)|^2 + |b_k(f)|^2 \\
&\quad = |A + B|^2 + |A - B|^2 \\
&\quad = 2|A|^2 + 2|B|^2 = 2t_k
\end{aligned}
$$
이다. 따라서 [[linearity-of-series]]의 (2)에 의해 자연수 $k$에서의 값이 $|a_k(f)|^2 + |b_k(f)|^2$인 실수열의 급수는 수렴하고 그 합은 $2S$이다. 계수 (4)의 (i)에 의해 $a_0(f) = 2\hat{f}(0)$이므로 $|a_0(f)|^2/4 = |\hat{f}(0)|^2$이고([[modulus-of-complex-number]]의 (3)과 (5)), 진술의 왼쪽은 $|\hat{f}(0)|^2 + S$이다. 이것은 (2)에 의해 $\|f\|_2^2$ 이하이다.

$f$가 실숫값이면 계수 (4)의 (ii)에 의해 $a_n(f)$, $b_n(f)$는 실수인 복소수이므로 그런 실수 $\alpha_n$, $\beta_n$이 있다. [[modulus-of-complex-number]]의 (5)와 [[absolute-value]]의 (5)에 의해 $|a_n(f)|^2 = |\alpha_n|\,|\alpha_n| = \alpha_n^2$이고 $|b_n(f)|^2 = \beta_n^2$이다. [[integral-inner-product|적분 내적]]의 (3)의 마지막 문장에 의해 $\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx$이므로 마지막 부등식은 앞의 부등식과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[계단함수의 계수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$($[-\pi, 0)$에서 $-1$, $[0, \pi)$에서 $1$)는 모든 $x$에서 $|h(x)| = 1$이므로 $\|h\|_2 = 1$입니다([[integral-inner-product|적분 내적]]의 (3)). 같은 항목의 (6)에 의해 $n$이 홀수이면 $|\hat{h}(n)| = 2/(\pi|n|)$이고, $\hat{h}(0) = 0$이며 $0$이 아닌 짝수 $n$에서 $\hat{h}(n) = 0$입니다. $N = 3$에서 (1)은
$$
\begin{aligned}
\sum_{n=-3}^{3} |\hat{h}(n)|^2 &= \frac{8}{\pi^2}\Bigl(1 + \frac{1}{9}\Bigr) \\
&\approx 0.9006 \le 1
\end{aligned}
$$
입니다. $|\hat{h}(n)|$은 (3)대로 $0$으로 가지만, 홀수 $n$에서는 $|n|$에 반비례하는 정도로만 작아집니다.
:::

:::counterexample[계수가 모두 0 인 영함수가 아닌 함수]
[[integral-inner-product|적분 내적]]의 (4)의 (ii)의 함수, 곧 $2\pi$의 정수배에서 $1$이고 그 밖에서 $0$인 함수는 영함수가 아니지만 L² 반노름이 $0$입니다. 그러면 (1)에 의해 모든 $N$에서 $\sum_{n=-N}^{N} |\hat{f}(n)|^2 \le 0$이어서 계수가 모두 $0$입니다. 계수의 제곱의 합은 $\|f\|_2^2$만 어림하므로, 계수가 모두 $0$이어도 $f$가 영함수라는 것은 이 항목에서 나오지 않습니다.
:::

## 확인 질문

:::check[삼각다항식이면 (1)에서 등호가 되는가?]
$p$가 차수가 $M$ 이하인 삼각다항식이고 $N \ge M$이면 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 모든 $x$에서 $s_N(p; x) = p(x)$이므로 $\|p(x) - s_N(p; x)\|_2 = 0$입니다. [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (2)의 첫째 식에 의해 $\sum_{n=-N}^{N} |\hat{p}(n)|^2 = \|p\|_2^2$, 곧 등호입니다.
:::

:::check[$\|f\|_2 \le 1$이면 $|\hat{f}(5)|$는 얼마 이하인가?]
(1)을 $N = 5$에 쓰면 $|\hat{f}(5)|^2$은 $\sum_{n=-5}^{5} |\hat{f}(n)|^2$의 한 항이어서 그 합 이하이고, 그 합은 $\|f\|_2^2 \le 1$ 이하입니다. 따라서 $|\hat{f}(5)| \le 1$입니다.
:::
