---
title: 부분합의 최선 근사
title_en: Best Approximation by Fourier Partial Sums
aliases: [푸리에 부분합의 최선 근사, 평균제곱 최선 근사, 부분합의 피타고라스 식, best approximation by Fourier partial sums, least squares property of Fourier partial sums]
kind: theorem
field: harmonic-analysis
msc: ["42A10"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 와 차수가 N 이하인 삼각다항식 p 에 대하여 ‖f − p‖₂² 은 ‖f‖₂² 에서 |f̂(n)|² 의 합을 빼고 p 의 계수와 f̂(n) 의 차의 제곱의 합을 더한 것이다. 그래서 차수가 N 이하인 삼각다항식 가운데 L² 반노름으로 f 에 가장 가까운 것은 N번째 부분합 하나뿐이고, ‖f‖₂² 은 f 와 N번째 부분합의 차의 반노름의 제곱과 부분합의 반노름의 제곱의 합이며, 그 차의 반노름은 N 이 커져도 커지지 않는다."
requires: [order-properties-of-reals, square-root-exists, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, symmetric-finite-sum, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, cosine-and-sine, definition-of-pi, integral-inner-product]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.3소절 Orthonormal systems, Theorem 11.8.8 (pp.198–199); 11.8.4소절 The Dirichlet kernel and approximate delta functions 첫 문단 (p.200)"
    checked: original
    note: "출처의 Theorem 11.8.8(p.198)은 [a, b] 위의 정규직교계 {φ_n}_{n=1}^∞ 와 c_n = ⟨f, φ_n⟩, s_k(x) = Σ_{n=1}^{k} c_nφ_n(x) 에 대하여, p_k(x) = Σ_{n=1}^{k} d_nφ_n(x) 꼴의 함수 가운데 s_k 가 ∫_a^b |f − p_k|² 을 가장 작게 하고 등호는 d_n = c_n 일 때뿐이라고 진술하며, 증명에서 ∫_a^b |f − p_k|² = ∫_a^b |f|² − Σ_{n=1}^{k} |c_n|² + Σ_{n=1}^{k} |d_n − c_n|² 을 얻고, 그 뒤(p.199)에서 d_n = c_n 을 넣어 ∫_a^b |f − s_k|² = ∫_a^b |f|² − Σ_{n=1}^{k} |c_n|² 과 Σ_{n=1}^{k} |c_n|² = ‖s_k‖₂² 를 적는다(pp.198–199). (1)과 (3)은 이것을 φ_n 이 x 에서의 값이 exp(inx) 인 함수이고 첨자가 −N 부터 N 까지인 경우로, 1/(2π) 를 곱한 꼴로 진술한 것이다. 출처 p.200 은 이 경우의 (1/2π)∫_{−π}^{π} |s_N(f; x)|² dx = Σ_{n=−N}^{N} |c_n|² ≤ (1/2π)∫_{−π}^{π} |f(x)|² dx 를 적는다. (2)의 식들과 그 따름의 부등식이 p.199 와 p.200 의 이 식들이다. 출처는 Theorem 11.8.8 의 진술 바로 뒤(p.198)에서 이것을 부분합이 L² norm 에 대한 best approximation 이라는 말로 다시 적고, 앞에서 s_k 의 식이 선형대수의 정사영의 식과 닮았다고 적는다(p.198). 증명은 출처와 같은 길로 ‖f − p‖₂² 을 펼친다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series, Example 4.2.4 (pp.203–204); 부록 A.5.2소절 Orthogonal projection (pp.429–431)"
    checked: original
    note: "출처의 Example 4.2.4(pp.203–204)는 −π < t ≤ 0 에서 0, 0 < t ≤ π 에서 π 인 함수를 주기적으로 늘인 square wave 의 푸리에 급수 π/2 + Σ_{k≥1} (2/(2k − 1)) sin((2k − 1)t) 를 구하고 처음 세 harmonics 의 합을 그린다(Figure 4.7). 예시 '계단함수의 첫째 부분합과 사인'의 h 는 π 의 정수배를 빼면 이 함수에서 π/2 를 빼고 2/π 를 곱한 것이고, s_1(h; x) = (4/π)sin x 는 그 급수의 첫째 사인 항을 같은 방법으로 옮긴 것이다. 부록 A.5.2소절은 벡터의 정사영의 끝이 그 직선 위에서 원래 벡터의 끝에 가장 가까운 점이라고 적고(p.430), 부분공간 위로의 정사영이 그 부분공간에서 원래 벡터에 가장 가까운 벡터라고 적는다(p.431). (3)은 차수가 N 이하인 삼각다항식 전체를 부분공간으로 본 같은 꼴의 사실이고, (5)가 f − s_N(f; x) 가 그 부분공간에 직교한다는 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장과 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]]의 것이고, $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 삼각다항식과 그것을 나타내는 계수는 [[trigonometric-polynomial|삼각다항식]]의 것이고, 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이다. 적분 내적 $\langle f, g \rangle_2$, L² 반노름 $\|f\|_2$와 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수, $N$을 $0$ 이상인 정수라 하고, $p$를 복소수 $d_{-N}, \dots, d_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이라 하자. 곧 모든 실수 $x$에서 $p(x) = \sum_{n=-N}^{N} d_n\exp(inx)$이다. 다음이 성립한다.

1. (거리의 전개)
   $$
   \begin{aligned}
   &\|f(x) - p(x)\|_2^2 \\
   &\quad = \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 \\
   &\qquad + \sum_{n=-N}^{N} |d_n - \hat{f}(n)|^2
   \end{aligned}
   $$
   이다.
2. (피타고라스 식)
   $$
   \begin{aligned}
   &\|f(x) - s_N(f; x)\|_2^2 \\
   &\quad = \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2, \\
   &\|s_N(f; x)\|_2^2 = \sum_{n=-N}^{N} |\hat{f}(n)|^2
   \end{aligned}
   $$
   이고, 따라서 $\|f\|_2^2 = \|f(x) - s_N(f; x)\|_2^2 + \|s_N(f; x)\|_2^2$이다. 특히 $\sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \|f\|_2^2$이고, $\|s_N(f; x)\|_2 \le \|f\|_2$, $\|f(x) - s_N(f; x)\|_2 \le \|f\|_2$이다.
3. (최선 근사) $\|f(x) - s_N(f; x)\|_2 \le \|f(x) - p(x)\|_2$이다. 등호는 정확히 $-N \le n \le N$인 모든 $n$에서 $d_n = \hat{f}(n)$일 때 성립한다.
4. (감소) $0 \le N \le M$인 정수 $M$에 대하여 $\|f(x) - s_M(f; x)\|_2 \le \|f(x) - s_N(f; x)\|_2$이다.
5. (직교) $\langle f(x) - s_N(f; x), p(x) \rangle_2 = 0$이다.
:::

:::english
Integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients, and $s_N(f; x)$ is that of the entry on Fourier series and partial sums. Trigonometric polynomials and the coefficients representing them are those of the entry on trigonometric polynomials, and symmetric finite sums are those of the corresponding entry. The integral inner product $\langle f, g \rangle_2$, the L² seminorm $\|f\|_2$, and the convention of writing value expressions inside them are those of the entry on the integral inner product.

Let $f$ be an integrable $2\pi$-periodic function, $N$ an integer $\ge 0$, and $p$ the trigonometric polynomial of degree at most $N$ represented by complex numbers $d_{-N}, \dots, d_N$; that is, $p(x) = \sum_{n=-N}^{N} d_n\exp(inx)$ for every real number $x$. The following hold.

1. (Expansion of the distance)
   $$
   \begin{aligned}
   &\|f(x) - p(x)\|_2^2 \\
   &\quad = \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 \\
   &\qquad + \sum_{n=-N}^{N} |d_n - \hat{f}(n)|^2.
   \end{aligned}
   $$
2. (Pythagorean identity)
   $$
   \begin{aligned}
   &\|f(x) - s_N(f; x)\|_2^2 \\
   &\quad = \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2, \\
   &\|s_N(f; x)\|_2^2 = \sum_{n=-N}^{N} |\hat{f}(n)|^2,
   \end{aligned}
   $$
   and hence $\|f\|_2^2 = \|f(x) - s_N(f; x)\|_2^2 + \|s_N(f; x)\|_2^2$. In particular $\sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \|f\|_2^2$, $\|s_N(f; x)\|_2 \le \|f\|_2$, and $\|f(x) - s_N(f; x)\|_2 \le \|f\|_2$.
3. (Best approximation) $\|f(x) - s_N(f; x)\|_2 \le \|f(x) - p(x)\|_2$. Equality holds exactly when $d_n = \hat{f}(n)$ for every $n$ with $-N \le n \le N$.
4. (Monotonicity) For an integer $M$ with $0 \le N \le M$, $\|f(x) - s_M(f; x)\|_2 \le \|f(x) - s_N(f; x)\|_2$.
5. (Orthogonality) $\langle f(x) - s_N(f; x), p(x) \rangle_2 = 0$.
:::

## 직관

평면에서 점 $v$에 가장 가까운 직선 위의 점은 $v$에서 그 직선에 내린 수선의 발입니다. 피타고라스 정리에 의해, 직선 위의 다른 점까지의 거리의 제곱은 수선의 길이의 제곱에 수선의 발까지의 거리의 제곱을 더한 것이기 때문입니다. 이 항목은 같은 그림을 함수에 옮긴 것입니다. "직선" 자리에 차수가 $N$ 이하인 삼각다항식 전체가 오고, "수선의 발" 자리에 부분합 $s_N(f; x)$가 옵니다. (5)가 "$f(x) - s_N(f; x)$의 함수가 그 전체에 수직"이라는 말이고, (1)의 마지막 합이 "수선의 발에서 $p$까지의 거리의 제곱"입니다. 이 합은 $0$ 이상이므로 (3)이 나오고, $0$이 되는 것은 계수가 모두 $\hat{f}(n)$일 때뿐입니다.

$N = 0$이면 $p$는 상수함수이고, (3)은 "$f$에 L² 반노름으로 가장 가까운 상수는 평균 $\hat{f}(0) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\,dx$"라는 말이 됩니다. $N$을 늘리면 고를 수 있는 삼각다항식이 늘어나므로 가장 가까운 거리는 줄어들거나 그대로입니다. 이것이 (4)입니다.

(3)이 말하는 "가깝다"는 L² 반노름의 뜻입니다. 한 점에서의 값은 부분합보다 다른 삼각다항식이 더 가까울 수 있습니다(아래 반례).

## 증명

:::idea
[[integral-inner-product|적분 내적]]의 (5)로 $\|f - p\|_2^2 = \|f\|_2^2 - 2\operatorname{Re}\langle f, p \rangle_2 + \|p\|_2^2$로 펼치고, 같은 항목의 (7)로 $\langle f, p \rangle_2$와 $\|p\|_2^2$을 계수의 합으로 바꾼다. 복소수의 $|d - a|^2$의 전개를 항마다 더하면 (1)이다. 나머지는 (1)에서 $d_n = \hat{f}(n)$으로 두거나, $0$ 이상인 항의 합을 비교한다.
:::

:::hint
$|d_n - \hat{f}(n)|^2 = |d_n|^2 + |\hat{f}(n)|^2 - 2\operatorname{Re}\bigl(\overline{d_n}\,\hat{f}(n)\bigr)$입니다. 복소수 $w$와 그 켤레의 실수부는 같습니다.
:::

:::proof
"내적 (n)"은 [[integral-inner-product]], "양쪽 합 (n)"은 [[symmetric-finite-sum]], "순서 (n)"은 [[order-properties-of-reals]]의 번호이다.

**1의 증명.** [[fourier-coefficients|푸리에 계수]]의 (6)과 (2)에 의해 $p$와 $f - p$는 적분가능한 $2\pi$-주기함수이다. 내적 (5)의 둘째 식에 의해
$$
\begin{aligned}
\|f - p\|_2^2 &= \|f\|_2^2 - 2\operatorname{Re}\langle f, p \rangle_2 \\
&\quad + \|p\|_2^2
\end{aligned}
$$
이다. 내적 (7)의 (ii)에 의해 $\langle f, p \rangle_2 = \sum_{n=-N}^{N} \overline{d_n}\,\hat{f}(n)$이고, 내적 (7)의 (iii)에 의해 $\|p\|_2^2 = \sum_{n=-N}^{N} |d_n|^2$이다.

$n$마다 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)의 둘째 식을 $z = d_n$, $w = \hat{f}(n)$에 쓰면
$$
\begin{aligned}
|d_n - \hat{f}(n)|^2 &= |d_n|^2 + |\hat{f}(n)|^2 \\
&\quad - 2\operatorname{Re}\bigl(d_n\overline{\hat{f}(n)}\bigr)
\end{aligned}
$$
이다. [[complex-conjugate]]의 (2)와 (1)에 의해 $d_n\overline{\hat{f}(n)}$은 $\overline{d_n}\,\hat{f}(n)$의 켤레이고, 같은 항목의 (1)에 의해 켤레의 실수부는 원래 수의 실수부와 같으므로 마지막 항은 $-2\operatorname{Re}\bigl(\overline{d_n}\,\hat{f}(n)\bigr)$이다. 양쪽 합 (3)과 (2)로 $n$에 대해 더하면
$$
\begin{aligned}
&\sum_{n=-N}^{N} |d_n - \hat{f}(n)|^2 \\
&\quad = \sum_{n=-N}^{N} |d_n|^2 + \sum_{n=-N}^{N} |\hat{f}(n)|^2 \\
&\qquad - 2\operatorname{Re}\langle f, p \rangle_2
\end{aligned}
$$
이다. 이것을 앞의 식에 넣어 $-2\operatorname{Re}\langle f, p \rangle_2 + \|p\|_2^2$을 바꾸면 진술의 식이다.

**2의 증명.** [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. (1)을 $d_n = \hat{f}(n)$에 쓰면 마지막 합의 항이 모두 $0$이므로(양쪽 합 (3)) 첫째 식이다. 둘째 식은 내적 (7)의 (iii)이다. 두 식을 더하면 셋째 식이다.

$\|f(x) - s_N(f; x)\|_2^2 \ge 0$이고 $\|s_N(f; x)\|_2^2 \ge 0$이므로(내적 (1)과 순서 (5)의 (iii)) 셋째 식에서 $\|s_N(f; x)\|_2^2 \le \|f\|_2^2$이고 $\|f(x) - s_N(f; x)\|_2^2 \le \|f\|_2^2$이다. 앞의 것은 $\sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \|f\|_2^2$이다. 반노름은 $0$ 이상이므로 순서 (7)의 (iii)에 의해 제곱하지 않은 부등식도 나온다.

**3의 증명.** (1)과 (2)의 첫째 식에 의해
$$
\begin{aligned}
\|f - p\|_2^2 &= \|f(x) - s_N(f; x)\|_2^2 \\
&\quad + \sum_{n=-N}^{N} |d_n - \hat{f}(n)|^2
\end{aligned}
$$
이다. 이 식의 마지막 합을 $D$로 쓰자. 항이 모두 $0$ 이상이므로 양쪽 합 (4)의 (i)에 의해 $D \ge 0$이고, $\|f(x) - s_N(f; x)\|_2^2 \le \|f - p\|_2^2$이다. 반노름은 $0$ 이상이므로 순서 (7)의 (iii)에 의해 진술의 부등식이다.

등호: 모든 $n$에서 $d_n = \hat{f}(n)$이면 $D = 0$이므로 두 반노름의 제곱이 같고, 순서 (7)의 (iv)에 의해 두 반노름이 같다. 거꾸로 두 반노름이 같으면 $D = 0$이다. 어떤 $k$에서 $d_k \ne \hat{f}(k)$라 하자. $n = k$에서 $|d_k - \hat{f}(k)|^2$이고 그 밖에서 $0$인 항의 합은 [[trigonometric-polynomial|삼각다항식]]의 (1)의 (i)에 의해 $|d_k - \hat{f}(k)|^2$이다. 이 항들은 $D$의 항보다 크지 않으므로 양쪽 합 (4)의 (i)에 의해 $|d_k - \hat{f}(k)|^2 \le D = 0$이다. 그런데 [[modulus-of-complex-number]]의 (1)에 의해 $|d_k - \hat{f}(k)| > 0$이고 순서 (5)의 (i)에 의해 그 제곱은 양수이므로 모순이다. 따라서 모든 $n$에서 $d_n = \hat{f}(n)$이다.

**4의 증명.** 모든 $n$에서 $|\hat{f}(n)|^2 \ge 0$이므로 양쪽 합 (4)의 (ii)에 의해 $\sum_{n=-N}^{N} |\hat{f}(n)|^2 \le \sum_{n=-M}^{M} |\hat{f}(n)|^2$이다. (2)의 첫째 식을 $N$과 $M$에 쓰면
$$
\begin{aligned}
&\|f(x) - s_M(f; x)\|_2^2 \\
&\quad = \|f\|_2^2 - \sum_{n=-M}^{M} |\hat{f}(n)|^2 \\
&\quad \le \|f\|_2^2 - \sum_{n=-N}^{N} |\hat{f}(n)|^2 \\
&\quad = \|f(x) - s_N(f; x)\|_2^2
\end{aligned}
$$
이고(순서 (3)의 (iii)과 (2)의 (i)), 순서 (7)의 (iii)에 의해 진술의 부등식이다.

**5의 증명.** 내적 (2)에 의해 $\langle f(x) - s_N(f; x), p(x) \rangle_2 = \langle f, p \rangle_2 - \langle s_N(f; x), p(x) \rangle_2$이다. 내적 (7)의 (ii)에 의해 첫째 항은 $\sum_{n=-N}^{N} \overline{d_n}\,\hat{f}(n)$이고, 내적 (7)의 (iii)을 $x$에서의 값이 $s_N(f; x)$인 삼각다항식과 $p$에 쓰면 둘째 항은 $\sum_{n=-N}^{N} \hat{f}(n)\,\overline{d_n}$이다. 두 합은 같으므로 차는 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[계단함수의 첫째 부분합과 사인]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$($[-\pi, 0)$에서 $-1$, $[0, \pi)$에서 $1$)는 $\hat{h}(0) = 0$, $\hat{h}(1) = -2i/\pi$, $\hat{h}(-1) = 2i/\pi$입니다. $\sin x$의 함수는 $1$번째가 $-i/2$, $-1$번째가 $i/2$인 계수가 나타내므로([[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)) $s_1(h; x) = (4/\pi)\sin x$입니다. 모든 $x$에서 $|h(x)| = 1$이므로 $\|h\|_2 = 1$이고, (2)에 의해
$$
\begin{aligned}
\|h(x) - s_1(h; x)\|_2^2 &= 1 - \frac{8}{\pi^2} \\
&\approx 0.1894
\end{aligned}
$$
입니다. $p(x) = \sin x$로 두면 (1)의 마지막 합은 $2(2/\pi - 1/2)^2$이므로
$$
\begin{aligned}
\|h(x) - \sin x\|_2^2 &= \frac{3}{2} - \frac{4}{\pi} \\
&\approx 0.2268
\end{aligned}
$$
이고, (3)대로 부분합 쪽이 더 가깝습니다.
:::

:::counterexample[한 점에서는 부분합보다 가까운 삼각다항식]
앞의 예에서 $x = \pi/2$를 보면 $h(\pi/2) = 1$이고 $\sin(\pi/2) = 1$([[definition-of-pi|원주율]]의 (3)의 (ii))이어서 $\sin x$의 값은 $h$와 정확히 같습니다. 그런데 $s_1(h; \pi/2) = 4/\pi \approx 1.273$이어서 $h(\pi/2)$와 $0.27$쯤 차이가 납니다. (3)의 "가장 가깝다"는 L² 반노름으로 잰 것이고, 점마다의 값에 대해서는 이런 비교가 성립하지 않습니다.
:::

## 확인 질문

:::check[$f(x) = 5 + \exp(ix)$이면, 값이 $d$인 상수함수 가운데 $\|f(x) - d\|_2$가 가장 작은 것과 그때의 값은?]
$N = 0$인 (1)에서 $\|f\|_2^2 = 26$, $\hat{f}(0) = 5$이므로 $\|f(x) - d\|_2^2 = 26 - 25 + |d - 5|^2 = 1 + |d - 5|^2$입니다. 가장 작은 것은 $d = 5$일 때이고 그 값은 $1$입니다. (3)대로 $d = \hat{f}(0)$입니다.
:::

:::check[$f$가 차수가 $2$ 이하인 삼각다항식이면 $\|f(x) - s_3(f; x)\|_2$는?]
[[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)의 마지막 문장에 의해 모든 $x$에서 $s_3(f; x) = f(x)$이므로 $x$에서의 값이 $f(x) - s_3(f; x)$인 함수는 영함수이고, [[integral-inner-product|적분 내적]]의 (3)에 의해 그 L² 반노름은 $0$입니다.
:::
