---
title: 에르미트 함수와 푸리에 변환
title_en: Hermite Functions and the Fourier Transform
aliases: ["에르미트 함수", "Hermite functions", "에르미트 함수의 푸리에 변환", "Fourier transform of Hermite functions", "조화진동자의 고유함수"]
kind: theorem
field: special-functions
msc: ["33C45", "42A38", "42C05"]
level: undergrad
summary: "에르미트 다항식에 가우스 함수의 제곱근을 곱하고 크기를 맞춘 에르미트 함수가 직선 전체에서 정규직교이고 조화진동자의 미분방정식을 만족한다는 것을 증명한다. 변수의 눈금을 바꾼 에르미트 함수는 푸리에 변환에서 −i 의 n 제곱이 곱해질 뿐이며, 제곱의 적분이 수렴하는 연속함수는 에르미트 함수로 평균제곱 전개된다."
requires: [continuous-function, continuity-of-sum-and-product, exponential-function, factorial-from-zero, square-root-exists, series-indexed-from-zero, mathematical-induction, higher-derivative, derivative-rules, chain-rule, inner-product-space, norm-in-inner-product-space, orthonormal-list, improper-integral-on-open-interval, gaussian-integral, complex-number, power-of-a-complex-number, derivative-of-complex-valued-function, rapidly-decreasing-function, fourier-transform, fourier-transform-and-derivatives, fourier-transform-of-gaussian, laguerre-polynomials, hermite-polynomials, completeness-of-laguerre-and-hermite-polynomials]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "3장 Schrödinger — computable spectra, Harmonic oscillator in 1 dimension, p.22–24"
    checked: original
    note: "출처는 조화진동자의 고유함수가 에르미트 다항식과 exp(−x²/2) 의 곱이고 고유값이 2k + 1 이라는 것을 적고, 미분방정식을 에르미트 방정식으로 바꾸는 방법과 올림·내림 연산자의 방법을 설명한다. (3)의 방정식이 이것이다. (2)의 두 식을 더하고 빼면 출처의 올림·내림 연산자가 번호를 하나 바꾸는 식이 된다. 이 항목은 (1), (2), (5)를 에르미트 다항식의 성질과 완비성으로, (4)를 미분과 곱셈을 맞바꾸는 푸리에 변환의 성질로 증명한다."
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.4절 Hermite polynomials, p.10"
    checked: original
    note: "출처는 에르미트 다항식의 직교와 도함수의 두 식을 적는다. 이 항목의 증명은 그 식들에 exp(−x²/2) 를 곱한 꼴을 쓴다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-02
added: 2027-01-01
---

:::statement
에르미트 다항식 $\operatorname{Hr}_n$은 [[hermite-polynomials|에르미트 다항식]], 가중 내적의 공간 $C_w(\mathbb{R})$은 [[laguerre-polynomials|라게르 다항식]]의 것이다. $\exp$는 [[exponential-function|지수함수]], 계승은 [[factorial-from-zero|0부터의 계승]], $0$부터의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 정규직교는 [[orthonormal-list|직교하는 열과 정규직교 열]]의 것이다. 복소수의 거듭제곱 $(-i)^n$은 [[power-of-a-complex-number|복소수의 거듭제곱]], 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}$는 [[fourier-transform|푸리에 변환]]의 것이다. $n$은 $0$ 이상인 정수이다.

**에르미트 함수.** 모든 실수 $x$에서 값이
$$
\begin{aligned}
&\eta_n(x) \\
&\quad = \frac{1}{\sqrt{2^n\,n!\,\sqrt{\pi}}}\,\operatorname{Hr}_n(x) \exp\Bigl(-\frac{x^2}{2}\Bigr)
\end{aligned}
$$
인 함수 $\eta_n : \mathbb{R} \to \mathbb{R}$를 $n$번째 **에르미트 함수**(Hermite function)라 한다. 값이 모두 $1$인 가중치를 $\mathbf{1}$로 쓴다. 곧 $C_{\mathbf{1}}(\mathbb{R})$은 연속함수 $f : \mathbb{R} \to \mathbb{R}$ 가운데 $\int_{-\infty}^{\infty} f(x)^2\,dx$가 수렴하는 것 전체의 공간이고, 그 내적과 노름은
$$
\begin{aligned}
\langle f, g \rangle_{\mathbf{1}} &= \int_{-\infty}^{\infty} f(x)\,g(x)\,dx, \\
\lVert f \rVert_{\mathbf{1}} &= \Bigl(\int_{-\infty}^{\infty} f(x)^2\,dx\Bigr)^{1/2}
\end{aligned}
$$
이다.

다음이 성립한다.

1. (**정규직교**) 모든 $\eta_n$은 $C_{\mathbf{1}}(\mathbb{R})$에 들고, $m \ne n$이면 $\langle \eta_m, \eta_n \rangle_{\mathbf{1}} = 0$이며 $\lVert \eta_n \rVert_{\mathbf{1}} = 1$이다.
2. (이웃한 에르미트 함수) 모든 실수 $x$에서
   $$
   \begin{aligned}
   \sqrt{2}\,x\,\eta_n(x) &= \sqrt{n + 1}\,\eta_{n+1}(x) \\
   &\quad + \sqrt{n}\,\eta_{n-1}(x), \\
   \sqrt{2}\,\eta_n'(x) &= \sqrt{n}\,\eta_{n-1}(x) \\
   &\quad - \sqrt{n + 1}\,\eta_{n+1}(x)
   \end{aligned}
   $$
   이다. $n = 0$이면 $\sqrt{n}\,\eta_{n-1}(x)$는 $0$으로 읽는다.
3. (**조화진동자의 방정식**) 모든 실수 $x$에서
   $$
   -\eta_n''(x) + x^2\,\eta_n(x) = (2n + 1)\,\eta_n(x)
   $$
   이다.
4. (**푸리에 변환**) $x$에서의 값이
   $$
   g_n(x) = \operatorname{Hr}_n\bigl(\sqrt{2\pi}\,x\bigr) \exp(-\pi x^2)
   $$
   인 함수 $g_n : \mathbb{R} \to \mathbb{R}$는 급감소함수이고, 모든 실수 $\xi$에서
   $$
   \mathsf{F}g_n(\xi) = (-i)^n\,g_n(\xi)
   $$
   이다. $g_n(x)$는 $\eta_n\bigl(\sqrt{2\pi}\,x\bigr)$에 $n$에만 달린 양수를 곱한 것이다.
5. (**에르미트 함수 전개**) $f \in C_{\mathbf{1}}(\mathbb{R})$이면 $N$이 커질 때
   $$
   \Bigl\lVert f - \sum_{n=0}^{N} \langle f, \eta_n \rangle_{\mathbf{1}}\,\eta_n \Bigr\rVert_{\mathbf{1}}
   $$
   은 $0$으로 수렴하고
   $$
   \int_{-\infty}^{\infty} f(x)^2\,dx = \sum_{n=0}^{\infty} \langle f, \eta_n \rangle_{\mathbf{1}}^2
   $$
   이다. 특히 모든 $n$에서 $\langle f, \eta_n \rangle_{\mathbf{1}} = 0$이면 $f$는 영함수이다.
:::

:::english
The Hermite polynomials $\operatorname{Hr}_n$ are those of the entry on Hermite polynomials, and the space $C_w(\mathbb{R})$ of a weighted inner product is that of the entry on Laguerre polynomials. The function $\exp$ is the exponential function, factorials are those of the entry on factorials from zero, series from $0$ those of the entry on series indexed from zero, and orthonormality that of the entry on orthogonal and orthonormal lists. The powers $(-i)^n$ of a complex number are those of the entry on powers of a complex number, rapidly decreasing functions those of the entry with that name, and $\mathsf{F}$ is the Fourier transform of the entry with that name. Here $n$ is an integer at least $0$.

**Hermite functions.** The function $\eta_n : \mathbb{R} \to \mathbb{R}$ whose value at every real $x$ is
$$
\begin{aligned}
&\eta_n(x) \\
&\quad = \frac{1}{\sqrt{2^n\,n!\,\sqrt{\pi}}}\,\operatorname{Hr}_n(x) \exp\Bigl(-\frac{x^2}{2}\Bigr)
\end{aligned}
$$
is called the $n$th **Hermite function**. We write $\mathbf{1}$ for the weight all of whose values are $1$. That is, $C_{\mathbf{1}}(\mathbb{R})$ is the space of all continuous functions $f : \mathbb{R} \to \mathbb{R}$ for which $\int_{-\infty}^{\infty} f(x)^2\,dx$ converges, and its inner product and norm are
$$
\begin{aligned}
\langle f, g \rangle_{\mathbf{1}} &= \int_{-\infty}^{\infty} f(x)\,g(x)\,dx, \\
\lVert f \rVert_{\mathbf{1}} &= \Bigl(\int_{-\infty}^{\infty} f(x)^2\,dx\Bigr)^{1/2} .
\end{aligned}
$$

The following hold.

1. (Orthonormality) Every $\eta_n$ belongs to $C_{\mathbf{1}}(\mathbb{R})$, and $\langle \eta_m, \eta_n \rangle_{\mathbf{1}} = 0$ if $m \ne n$, while $\lVert \eta_n \rVert_{\mathbf{1}} = 1$.
2. (Neighbouring Hermite functions) For every real $x$
   $$
   \begin{aligned}
   \sqrt{2}\,x\,\eta_n(x) &= \sqrt{n + 1}\,\eta_{n+1}(x) \\
   &\quad + \sqrt{n}\,\eta_{n-1}(x), \\
   \sqrt{2}\,\eta_n'(x) &= \sqrt{n}\,\eta_{n-1}(x) \\
   &\quad - \sqrt{n + 1}\,\eta_{n+1}(x) .
   \end{aligned}
   $$
   If $n = 0$, then $\sqrt{n}\,\eta_{n-1}(x)$ is read as $0$.
3. (Equation of the harmonic oscillator) For every real $x$
   $$
   -\eta_n''(x) + x^2\,\eta_n(x) = (2n + 1)\,\eta_n(x) .
   $$
4. (Fourier transform) The function $g_n : \mathbb{R} \to \mathbb{R}$ whose value at $x$ is
   $$
   g_n(x) = \operatorname{Hr}_n\bigl(\sqrt{2\pi}\,x\bigr) \exp(-\pi x^2)
   $$
   is rapidly decreasing, and for every real $\xi$
   $$
   \mathsf{F}g_n(\xi) = (-i)^n\,g_n(\xi) .
   $$
   The value $g_n(x)$ is $\eta_n\bigl(\sqrt{2\pi}\,x\bigr)$ times a positive number depending only on $n$.
5. (Expansion in Hermite functions) If $f \in C_{\mathbf{1}}(\mathbb{R})$, then as $N$ grows
   $$
   \Bigl\lVert f - \sum_{n=0}^{N} \langle f, \eta_n \rangle_{\mathbf{1}}\,\eta_n \Bigr\rVert_{\mathbf{1}}
   $$
   converges to $0$, and
   $$
   \int_{-\infty}^{\infty} f(x)^2\,dx = \sum_{n=0}^{\infty} \langle f, \eta_n \rangle_{\mathbf{1}}^2 .
   $$
   In particular, if $\langle f, \eta_n \rangle_{\mathbf{1}} = 0$ for every $n$, then $f$ is the zero function.
:::

## 직관

에르미트 다항식은 가중치 $\exp(-x^2)$으로 직교합니다. 가중치를 둘로 똑같이 나누어 다항식마다 $\exp(-x^2/2)$을 하나씩 곱해 두면, 적분에서 가중치가 사라집니다. 이렇게 만든 함수가 에르미트 함수입니다. 다항식은 멀리서 커지지만 에르미트 함수는 빠르게 $0$으로 가므로, 직선 전체에서 정의된 함수를 다룰 때 그대로 재료로 쓸 수 있습니다.

(2)는 $x$를 곱하는 일과 미분하는 일이 모두 번호가 하나 크거나 작은 두 에르미트 함수로 끝난다는 뜻입니다. 두 식을 더하면 번호를 하나 내리고, 빼면 하나 올립니다. 양자역학에서 (3)은 용수철에 매인 입자, 곧 [[quantum-harmonic-oscillator|양자 조화진동자]]의 에너지를 정하는 방정식이고, $2n + 1$이 간격이 고른 에너지의 값에 해당합니다.

푸리에 변환은 미분을 $2\pi i\xi$를 곱하는 일로, $x$를 곱하는 일을 미분으로 바꿉니다. (3)의 왼쪽은 두 번 미분하기와 $x^2$을 곱하기를 같은 무게로 더한 것이므로, 눈금만 맞추면 푸리에 변환을 해도 모양이 바뀌지 않습니다. 눈금을 맞추는 것이 (4)의 $\sqrt{2\pi}$입니다. 지수에 $2\pi$를 두지 않고 $1/\sqrt{2\pi}$을 앞에 곱하는 방식의 푸리에 변환을 쓰는 책에서는 $\eta_n$이 눈금을 바꾸지 않고도 같은 성질을 가집니다.

$(-i)^n$은 $1, -i, -1, i$를 되풀이하므로, 푸리에 변환을 네 번 하면 $g_n$은 모두 제자리로 돌아옵니다.

## 증명

:::idea
$f$에 $\exp(x^2/2)$을 곱하면 가중치가 $1$인 공간의 내적이 가중치가 $\exp(-x^2)$인 공간의 내적으로 바뀐다. 그러므로 (1)과 (5)는 에르미트 다항식의 직교와 완비성을 옮긴 것이다. (4)는 $g_{n+1}$을 $g_n$과 $g_n'$으로 적는 식이 푸리에 변환을 해도 $-i$배만 되는 것을 보고 귀납법을 쓴다.
:::

:::hint
(2)와 (3)은 $\operatorname{Hr}_n(x)\exp(-x^2/2)$을 미분하고 에르미트 다항식의 점화식과 미분방정식을 넣으면 나온다.
:::

:::hint
$\operatorname{Hr}_{n+1}(u) = 2u \operatorname{Hr}_n(u) - \operatorname{Hr}_n'(u)$에 $u = \sqrt{2\pi}\,x$를 넣어 $g_{n+1}$을 $x\,g_n$과 $g_n'$으로 적어 보라. 그 식의 양쪽을 푸리에 변환하면 무엇이 되는가?
:::

:::proof
$\nu_n = \sqrt{2^n\,n!\,\sqrt{\pi}}$로 두면 $\nu_n > 0$이고 $\eta_n(x) = \nu_n^{-1} \operatorname{Hr}_n(x) \exp(-x^2/2)$이다. 이 증명에서 $w(x) = \exp(-x^2)$이다. [[hermite-polynomials|에르미트 다항식]]의 (5)에 의해 $\nu_n = \lVert \operatorname{Hr}_n \rVert_w$이다.

**1단계: 두 공간의 대응.** 연속함수 $f : \mathbb{R} \to \mathbb{R}$에 대하여 $x$에서의 값이 $f(x)\exp(x^2/2)$인 함수를 $\tilde{f}$로 쓴다. $\tilde{f}$도 연속이고
$$
\tilde{f}(x)\,\tilde{g}(x)\,w(x) = f(x)\,g(x)
$$
이다. 따라서 $f \in C_{\mathbf{1}}(\mathbb{R})$인 것은 정확히 $\tilde{f} \in C_w(\mathbb{R})$일 때이고, $f, g \in C_{\mathbf{1}}(\mathbb{R})$이면 $\langle f, g \rangle_{\mathbf{1}} = \langle \tilde{f}, \tilde{g} \rangle_w$이다. 또 $f$에서 $\tilde{f}$로의 대응은 합과 상수배를 합과 상수배로 옮긴다.

**2단계: (1)과 (5).** $\tilde{\eta}_n = \nu_n^{-1} \operatorname{Hr}_n$이므로 (1)은 에르미트 다항식의 (4)와 (5)에서 나온다. $f \in C_{\mathbf{1}}(\mathbb{R})$이라 하고, [[completeness-of-laguerre-and-hermite-polynomials|라게르 다항식과 에르미트 다항식의 완비성]]의 에르미트의 경우를 $\tilde{f}$에 쓴다.
$$
\begin{aligned}
c_n(\tilde{f})\operatorname{Hr}_n &= \frac{\langle \tilde{f}, \operatorname{Hr}_n \rangle_w}{\nu_n^2} \operatorname{Hr}_n \\
&= \langle f, \eta_n \rangle_{\mathbf{1}}\,\tilde{\eta}_n
\end{aligned}
$$
이므로 1단계에 의해
$$
\begin{aligned}
&\Bigl\lVert f - \sum_{n=0}^{N} \langle f, \eta_n \rangle_{\mathbf{1}}\,\eta_n \Bigr\rVert_{\mathbf{1}} \\
&\quad = \lVert \tilde{f} - S_N \tilde{f} \rVert_w
\end{aligned}
$$
이고, 그 항목의 (3)에 의해 이것은 $0$으로 수렴한다. $c_n(\tilde{f})^2\,\nu_n^2 = \langle f, \eta_n \rangle_{\mathbf{1}}^2$이므로 파스발 등식은 그 항목의 (4)이다. 모든 $n$에서 $\langle f, \eta_n \rangle_{\mathbf{1}} = 0$이면 파스발 등식에 의해 $\lVert f \rVert_{\mathbf{1}} = 0$이고 $f$는 영함수이다.

**3단계: (2).** $n \ge 1$이면 에르미트 다항식의 (2)의 점화식에서
$$
x \operatorname{Hr}_n(x) = \tfrac{1}{2} \operatorname{Hr}_{n+1}(x) + n \operatorname{Hr}_{n-1}(x)
$$
이다. $\nu_{n+1} = \sqrt{2(n + 1)}\,\nu_n$이고 $\nu_n = \sqrt{2n}\,\nu_{n-1}$이므로, 양쪽에 $\nu_n^{-1}\exp(-x^2/2)$을 곱하면
$$
\begin{aligned}
x\,\eta_n(x) &= \frac{\sqrt{2(n + 1)}}{2}\,\eta_{n+1}(x) \\
&\quad + \frac{n}{\sqrt{2n}}\,\eta_{n-1}(x)
\end{aligned}
$$
이다. $\sqrt{2}$를 곱하면 (2)의 첫 식이다. $n = 0$이면 $x \operatorname{Hr}_0(x) = \frac{1}{2} \operatorname{Hr}_1(x)$이므로 둘째 항 없이 같은 계산이 된다.

$\eta_n$을 미분하면
$$
\begin{aligned}
\eta_n'(x) &= \nu_n^{-1} \operatorname{Hr}_n'(x) \exp\Bigl(-\frac{x^2}{2}\Bigr) \\
&\quad - x\,\eta_n(x)
\end{aligned}
$$
이다. $n \ge 1$이면 $\operatorname{Hr}_n' = 2n \operatorname{Hr}_{n-1}$이므로 오른쪽의 첫 항은 $\frac{2n}{\sqrt{2n}}\,\eta_{n-1}(x) = \sqrt{2n}\,\eta_{n-1}(x)$이고, $n = 0$이면 $0$이다. $\sqrt{2}$를 곱하고 첫 식을 빼면
$$
\begin{aligned}
\sqrt{2}\,\eta_n'(x) &= 2\sqrt{n}\,\eta_{n-1}(x) \\
&\quad - \sqrt{n + 1}\,\eta_{n+1}(x) \\
&\quad - \sqrt{n}\,\eta_{n-1}(x)
\end{aligned}
$$
이고, 이것이 둘째 식이다.

**4단계: (3).** $H = \operatorname{Hr}_n$, $y(x) = H(x)\exp(-x^2/2)$으로 두면
$$
\begin{aligned}
y'(x) &= \bigl(H'(x) - x H(x)\bigr) \exp\Bigl(-\frac{x^2}{2}\Bigr), \\
y''(x) &= \bigl(H''(x) - 2x H'(x) - H(x) \\
&\qquad + x^2 H(x)\bigr) \exp\Bigl(-\frac{x^2}{2}\Bigr)
\end{aligned}
$$
이다. 에르미트 다항식의 (2)에 의해 $H'' - 2xH' = -2nH$이므로 $y''(x) = (x^2 - 2n - 1)\,y(x)$이다. $\nu_n^{-1}$을 곱하면 (3)이다.

**5단계: (4).** $b = \sqrt{2\pi}$로 둔다. $g_0(x) = \exp(-\pi x^2)$은 [[rapidly-decreasing-function|급감소함수]]의 (4)에 의해 급감소하고, $g_n$은 $g_0$에 $x$의 거듭제곱을 곱한 것의 일차결합이므로 급감소함수의 (2)와 (3)에 의해 급감소한다. $\exp(-\pi x^2) = \exp\bigl(-\frac{(bx)^2}{2}\bigr)$이므로 $g_n(x) = \nu_n\,\eta_n(bx)$이다.

$n \ge 0$이라 하자. $g_n$을 미분하면
$$
\begin{aligned}
g_n'(x) &= b \operatorname{Hr}_n'(bx) \exp(-\pi x^2) \\
&\quad - 2\pi x\,g_n(x)
\end{aligned}
$$
이다. $\operatorname{Hr}_{n+1}(bx) = 2bx \operatorname{Hr}_n(bx) - \operatorname{Hr}_n'(bx)$에 $\exp(-\pi x^2)$을 곱하고 이 식과 $\frac{2\pi}{b} = b$를 쓰면
$$
\begin{aligned}
g_{n+1}(x) &= 2bx\,g_n(x) \\
&\quad - \frac{1}{b}\bigl(g_n'(x) + 2\pi x\,g_n(x)\bigr) \\
&= bx\,g_n(x) - \frac{1}{b}\,g_n'(x) \qquad (\ast)
\end{aligned}
$$
이다.

이제 $n$에 대한 귀납법으로 $\mathsf{F}g_n = (-i)^n g_n$을 보인다. $n = 0$이면 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)이다. $n$에서 성립한다고 하자. $g_n$, $g_n'$과 $x$에서의 값이 $x\,g_n(x)$인 함수는 급감소함수의 (1)과 (3)에 의해 급감소하므로 알맞게 감소한다. 따라서 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)과 (2), 그리고 푸리에 변환의 선형성에 의해
$$
\begin{aligned}
\mathsf{F}(g_n')(\xi) &= 2\pi i\xi\,\mathsf{F}g_n(\xi), \\
\mathsf{F}\bigl(x\,g_n(x)\bigr)(\xi) &= \frac{i}{2\pi}\,(\mathsf{F}g_n)'(\xi)
\end{aligned}
$$
이다. 둘째 식에서는 $\frac{1}{-2\pi i} = \frac{i}{2\pi}$를 썼다. $(\ast)$의 양쪽을 변환하고 $\frac{b}{2\pi} = \frac{1}{b}$과 $\frac{2\pi}{b} = b$를 쓰면
$$
\begin{aligned}
&\mathsf{F}g_{n+1}(\xi) \\
&\quad = \frac{i}{b}\,(\mathsf{F}g_n)'(\xi) - ib\xi\,\mathsf{F}g_n(\xi) \\
&\quad = -i\Bigl(b\xi\,\mathsf{F}g_n(\xi) - \frac{1}{b}\,(\mathsf{F}g_n)'(\xi)\Bigr)
\end{aligned}
$$
이다. 귀납 가정의 $\mathsf{F}g_n = (-i)^n g_n$을 넣고 $(\ast)$를 쓰면 오른쪽은
$$
\begin{aligned}
&(-i)^{n+1}\Bigl(b\xi\,g_n(\xi) - \frac{1}{b}\,g_n'(\xi)\Bigr) \\
&\quad = (-i)^{n+1} g_{n+1}(\xi)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[처음 세 함수의 푸리에 변환을 직접 계산하기]
$\mathsf{F}g_0(\xi) = \exp(-\pi\xi^2)$을 $\gamma(\xi)$로 씁니다. 미분과 곱셈의 맞바꿈의 (2)에 의해
$$
\begin{aligned}
\mathsf{F}\bigl(x\,g_0(x)\bigr)(\xi) &= \frac{i}{2\pi}\,\gamma'(\xi) \\
&= -i\xi\,\gamma(\xi), \\
\mathsf{F}\bigl(x^2 g_0(x)\bigr)(\xi) &= \frac{i}{2\pi}\,\bigl(-i\xi\,\gamma(\xi)\bigr)' \\
&= \Bigl(\frac{1}{2\pi} - \xi^2\Bigr)\gamma(\xi)
\end{aligned}
$$
입니다. $g_1(x) = 2\sqrt{2\pi}\,x\,g_0(x)$이므로
$$
\mathsf{F}g_1(\xi) = -i \cdot 2\sqrt{2\pi}\,\xi\,\gamma(\xi) = -i\,g_1(\xi)
$$
이고, $g_2(x) = (8\pi x^2 - 2)\,g_0(x)$이므로
$$
\begin{aligned}
\mathsf{F}g_2(\xi) &= (4 - 8\pi\xi^2 - 2)\,\gamma(\xi) \\
&= -(8\pi\xi^2 - 2)\,\gamma(\xi) = -g_2(\xi)
\end{aligned}
$$
입니다. $(-i)^0 = 1$, $(-i)^1 = -i$, $(-i)^2 = -1$과 맞습니다.
:::

:::example[가우스 함수의 에르미트 함수 전개]
$f(x) = \exp(-x^2)$이라 합시다. [[gaussian-integral|가우스 적분]]의 (5)에 의해
$$
\begin{aligned}
\lVert f \rVert_{\mathbf{1}}^2 &= \int_{-\infty}^{\infty} \exp(-2x^2)\,dx \\
&= \sqrt{\frac{\pi}{2}} = 1.2533\ldots
\end{aligned}
$$
입니다. 처음 세 계수의 제곱은
$$
\begin{aligned}
\langle f, \eta_0 \rangle_{\mathbf{1}}^2 &= \frac{2\sqrt{\pi}}{3} = 1.1816\ldots, \\
\langle f, \eta_1 \rangle_{\mathbf{1}}^2 &= 0, \\
\langle f, \eta_2 \rangle_{\mathbf{1}}^2 &= \frac{\sqrt{\pi}}{27} = 0.0656\ldots
\end{aligned}
$$
입니다. 세 항의 합은 $1.2472\ldots$이므로, (5)와 정규직교에 의해 $S = \langle f, \eta_0 \rangle_{\mathbf{1}}\,\eta_0 + \langle f, \eta_2 \rangle_{\mathbf{1}}\,\eta_2$로 두면 $\lVert f - S \rVert_{\mathbf{1}}^2$은 $0.007$보다 작습니다.
:::

:::counterexample[눈금을 바꾸지 않은 에르미트 함수의 푸리에 변환]
(4)에서 $\sqrt{2\pi}$를 빼면 등식이 깨집니다. $\eta_0$은 $\exp(-x^2/2)$의 상수배이고, 가우스 함수의 푸리에 변환의 (1)을 $t = \frac{1}{2\pi}$로 쓰면
$$
\begin{aligned}
&\mathsf{F}\Bigl(\exp\Bigl(-\frac{x^2}{2}\Bigr)\Bigr)(\xi) \\
&\quad = \sqrt{2\pi}\,\exp(-2\pi^2\xi^2)
\end{aligned}
$$
입니다. 이것을 $\exp(-\xi^2/2)$으로 나눈 몫은 상수가 아니므로, $\mathsf{F}\eta_0$은 $\eta_0$의 상수배가 아닙니다.
:::

## 확인 질문

:::check[제곱의 평균]
$\int_{-\infty}^{\infty} x^2\,\eta_n(x)^2\,dx$를 구하십시오.

**답.** $n + \frac{1}{2}$입니다. (2)의 첫 식에서 $x\,\eta_n$은 $\eta_{n+1}$과 $\eta_{n-1}$에 각각 $\sqrt{\frac{n + 1}{2}}$과 $\sqrt{\frac{n}{2}}$을 곱해 더한 것입니다. 정규직교이므로 적분은 두 계수의 제곱의 합 $\frac{n + 1}{2} + \frac{n}{2}$입니다. $n = 0$일 때에도 맞습니다.
:::

:::check[두 번 변환하기]
$g_n$을 푸리에 변환하고 그 결과를 다시 푸리에 변환하면 무엇이 됩니까?

**답.** $(-i)^{2n} g_n = (-1)^n g_n$입니다. 에르미트 다항식의 (1)에 의해 $(-1)^n g_n(x) = g_n(-x)$이므로, 두 번 변환한 값은 $x$를 $-x$로 바꾼 것과 같습니다.
:::

:::check[오른쪽의 수가 4 인 방정식]
모든 실수 $x$에서 $-f''(x) + x^2 f(x) = 4f(x)$인 함수 $f$ 가운데 에르미트 함수의 $0$이 아닌 상수배가 있습니까?

**답.** 없습니다. (3)에 의해 $c\,\eta_n$은 오른쪽의 수가 $2n + 1$인 방정식을 만족합니다. $4$인 방정식도 만족한다면 모든 $x$에서 $(4 - (2n + 1))\,c\,\eta_n(x) = 0$인데, $2n + 1$은 홀수라 $4$가 아니고 $\eta_n$은 영함수가 아니므로 $c = 0$입니다.
:::
