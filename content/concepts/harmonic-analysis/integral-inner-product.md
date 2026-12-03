---
title: 적분 내적
title_en: Integral Inner Product
aliases: [L² 반노름, 적분 내적과 L² 반노름, 주기함수의 내적, integral inner product, L2 seminorm, L2 norm of a periodic function]
kind: definition
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "적분가능한 2π-주기함수 f, g 에 대하여 ⟨f, g⟩₂ 는 f 와 g 의 켤레의 곱의 적분을 2π 로 나눈 복소수이고, ‖f‖₂ 는 |f|² 의 적분을 2π 로 나눈 것의 제곱근이다. 켤레 대칭이고 첫째 자리에 선형이지만 양의 정부호가 아니다. 유한 개의 점에서만 다른 두 함수는 같은 값을 주고, 연속함수에서는 ‖f‖₂ = 0 이 f = 0 을 뜻한다. 지수함수와의 내적이 푸리에 계수이다."
requires: [finite-set, interval, real-number-arithmetic, cosine-and-sine, order-properties-of-reals, absolute-value, square-root-exists, linearity-of-the-integral, monotonicity-of-the-integral, antiderivative-and-integral-of-power, continuous-function, continuity-of-sum-and-product, continuity-agrees-with-analysis, recursion-theorem, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, continuity-of-complex-operations, addition-law-of-complex-exponential, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, integral-of-periodic-function, complex-valued-products-and-integration-by-parts, symmetric-finite-sum, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-coefficients-examples]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.3소절 Orthonormal systems (p.197); 11.8.4소절 The Dirichlet kernel and approximate delta functions 첫 문단 (p.200)"
    checked: original
    note: "출처는 11.8.3소절(p.197)에서 [a, b] 위의 복소수값 함수에 대하여 ⟨f, g⟩ := ∫_a^b f(x)\\overline{g(x)} dx 와 제곱으로 ‖f‖₂² := ⟨f, f⟩ = ∫_a^b |f(x)|² dx 를 정의하고('by defining the square') ‖f‖₂ 를 'L2 norm' 이라 부르며, Hermitian inner product 를 본 적이 있다면 이것이 바로 그런 곱이라고 적는다. 11.8.4소절 첫 문단(p.200)은 [−π, π] 위에서 앞에 1/(2π) 를 곱해 ⟨f, g⟩ = (1/2π)∫_{−π}^{π} f(x)\\overline{g(x)} dx 로 다시 잡는다. 이 항목의 정의는 이 둘째 꼴이고, 출처가 바로 다음 문단에서 다루는 함수도 이 항목처럼 [−π, π] 에서 적분가능한 2π-주기함수 f : ℝ → ℂ 이다. 출처의 'L2 norm' 은 0 이 아닌 함수에서도 0 일 수 있고((4)의 (ii)), 그래서 이 항목은 ‖f‖₂ 를 반노름이라 부른다. (7)의 (i)의 ⟨f(x), exp(inx)⟩₂ = f̂(n) 은 출처 p.200 이 그 다음 문단에서 c_n := (1/2π)∫_{−π}^{π} f(x)e^{−inx} dx 로 적는 계수를 이 내적으로 읽은 것이다. 반례 '켤레를 빼고 정한 적분'은 출처 p.197 의 'We must include the conjugate as we are working with complex numbers' 와 같은 취지이다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series (p.200); 부록 A.5.1소절 Inner product (p.428)"
    checked: original
    note: "출처 4.2.3소절(p.200)은 함수의 내적을 ⟨f(t), g(t)⟩ = ∫_{−π}^{π} f(t)g(t) dt 로 정의하고(켤레와 1/(2π) 가 없다) 이것으로 코사인과 사인의 직교 관계를 적는다. 괄호 안에 함수를 t 에서의 값으로 적는 것이 이 항목의 '값의 식으로 적는 약속'과 같은 표기이다. 부록 A.5.1소절(p.428)은 함수의 공간에서도 ∫_a^b f(t)g(t) dt 로 내적을 정의할 수 있다고 적는다. 확인 질문 '$x$에서의 값이 $\\cos x$인 함수의 L² 반노름은?' 은 출처 p.200 이 적는 ∫_{−π}^{π} cos(nt)cos(nt) dt = π 의 n = 1 인 경우를 2π 로 나눈 계산이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장과 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists]]의 것이다. 함수 $f, g : \mathbb{R} \to \mathbb{C}$와 복소수 $c$에 대한 $f + g$, $f - g$, $cf$, $\overline{f}$, $\operatorname{Re} f$, $|f|$와 함수 $\mathbb{R} \to \mathbb{C}$의 연속은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이다. 복소수값 함수의 적분과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]]의 것이고, 삼각다항식과 그것을 나타내는 계수, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial|삼각다항식]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이다.

**적분 내적과 L² 반노름.** $f$, $g$를 적분가능한 $2\pi$-주기함수라 하자. 아래 (1)에 의해 $x$에서의 값이 $f(x)\overline{g(x)}$인 함수와 $|f(x)|^2$인 실함수는 $[-\pi, \pi]$에서 적분가능하고, $\int_{-\pi}^{\pi} |f(x)|^2\,dx \ge 0$이다. 복소수
$$
\langle f, g \rangle_2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x)\,\overline{g(x)}\,dx
$$
를 $f$와 $g$의 **적분 내적**이라 하고, $0$ 이상인 실수
$$
\|f\|_2 = \sqrt{\frac{1}{2\pi} \int_{-\pi}^{\pi} |f(x)|^2\,dx}
$$
를 $f$의 **L² 반노름**이라 한다. $\langle f, g \rangle_2$와 $\|f\|_2$는 적분가능한 $2\pi$-주기함수에만 정의한다.

**값의 식으로 적는 약속.** 각 실수 $x$에서 복소수의 식이 정해질 때, $\langle\ \rangle_2$와 $\|\ \|_2$ 안에 함수 대신 "$x$에 대한 식"을 쓰면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x$에서의 값이 그 식인 함수 $\mathbb{R} \to \mathbb{C}$를 뜻한다. 예를 들어 $\langle f(x), \exp(inx) \rangle_2$는 $f$와 $x$에서의 값이 $\exp(inx)$인 함수의 적분 내적이고, $\|f(x) - p(x)\|_2$는 $f - p$의 L² 반노름이다. 그 함수가 적분가능한 $2\pi$-주기함수일 때만 쓴다.

다음이 성립한다. 아래에서 $f$, $g$, $h$는 적분가능한 $2\pi$-주기함수이고 $c$는 복소수이다.

1. (정의가 된다) $x$에서의 값이 $f(x)\overline{g(x)}$인 함수 $\mathbb{R} \to \mathbb{C}$와 $|f(x)|^2$인 함수 $\mathbb{R} \to \mathbb{R}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 모든 실수 $a$에서 정의의 두 적분의 $\int_{-\pi}^{\pi}$를 $\int_a^{a + 2\pi}$로 바꾸어도 같다. $\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx \ge 0$이고, 이것을 복소수로 읽으면 $\langle f, f \rangle_2 = \|f\|_2^2$이다.
2. (켤레 대칭과 선형성) $\langle g, f \rangle_2 = \overline{\langle f, g \rangle_2}$이고
   $$
   \begin{aligned}
   \langle f + g, h \rangle_2 &= \langle f, h \rangle_2 + \langle g, h \rangle_2, \\
   \langle f - g, h \rangle_2 &= \langle f, h \rangle_2 - \langle g, h \rangle_2, \\
   \langle cf, h \rangle_2 &= c\,\langle f, h \rangle_2
   \end{aligned}
   $$
   이다. 둘째 자리에서는 $\langle h, f + g \rangle_2 = \langle h, f \rangle_2 + \langle h, g \rangle_2$, $\langle h, f - g \rangle_2 = \langle h, f \rangle_2 - \langle h, g \rangle_2$, $\langle h, cf \rangle_2 = \overline{c}\,\langle h, f \rangle_2$이다.
3. (반노름의 기본 성질) $\|cf\|_2 = |c|\,\|f\|_2$이고 $\|\overline{f}\|_2 = \|f\|_2$이다. $x$에서의 값이 $|f(x)|$인 함수 $\mathbb{R} \to \mathbb{C}$(실수 $|f(x)|$를 복소수로 읽은 것)는 적분가능한 $2\pi$-주기함수이고 그 L² 반노름은 $\|f\|_2$이다. 값이 $c$인 상수함수의 L² 반노름은 $|c|$이고, 특히 영함수의 L² 반노름은 $0$이다. $u : \mathbb{R} \to \mathbb{R}$이고 $f = \iota \circ u$이면 $\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx$이다.
4. (양의 정부호가 아니다)
   - (i) $S$가 유한집합이고 $[-\pi, \pi] - S$의 모든 $x$에서 $f(x) = g(x)$이면 $\langle f, h \rangle_2 = \langle g, h \rangle_2$, $\langle h, f \rangle_2 = \langle h, g \rangle_2$, $\|f\|_2 = \|g\|_2$이고 $\|f - g\|_2 = 0$이다.
   - (ii) $z : \mathbb{R} \to \mathbb{C}$를 $x \in 2\pi\mathbb{Z}$이면 $z(x) = 1$, 그렇지 않으면 $z(x) = 0$으로 정하자([[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)의 함수). $z$는 적분가능한 $2\pi$-주기함수이고 영함수가 아니지만 $\|z\|_2 = 0$이며, 모든 $h$에서 $\langle z, h \rangle_2 = 0$이다. 이름 $z$는 이 번호 안에서만 쓴다.
   - (iii) $f$가 연속이고 $\|f\|_2 = 0$이면 $f$는 영함수이다. 따라서 $f$, $g$가 연속이고 $\|f - g\|_2 = 0$이면 $f = g$이다.
5. (전개와 피타고라스 식)
   $$
   \begin{aligned}
   \|f + g\|_2^2 &= \|f\|_2^2 + \|g\|_2^2 \\
   &\quad + 2\operatorname{Re}\langle f, g \rangle_2, \\
   \|f - g\|_2^2 &= \|f\|_2^2 + \|g\|_2^2 \\
   &\quad - 2\operatorname{Re}\langle f, g \rangle_2
   \end{aligned}
   $$
   이다. 특히 $\langle f, g \rangle_2 = 0$이면 $\|f + g\|_2^2 = \|f\|_2^2 + \|g\|_2^2$이다.
6. (값의 어림)
   - (i) $B$가 실수이고 $[-\pi, \pi]$의 모든 $x$에서 $|f(x)| \le B$이면 $\|f\|_2 \le B$이다.
   - (ii) 그때 $\|f\|_2^2 \le B \cdot \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|\,dx$이다.
7. (지수함수와 삼각다항식과의 내적)
   - (i) 정수 $m$, $n$에 대하여 $\langle f(x), \exp(inx) \rangle_2 = \hat{f}(n)$이고, $\langle \exp(imx), \exp(inx) \rangle_2$는 $m = n$이면 $1$, $m \ne n$이면 $0$이다. 특히 $\|\exp(inx)\|_2 = 1$이다.
   - (ii) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이면
     $$
     \begin{aligned}
     \langle f, p \rangle_2 &= \sum_{n=-N}^{N} \overline{c_n}\,\hat{f}(n), \\
     \langle p, f \rangle_2 &= \sum_{n=-N}^{N} c_n\,\overline{\hat{f}(n)}
     \end{aligned}
     $$
     이다.
   - (iii) $p$, $q$가 각각 $c_{-N}, \dots, c_N$과 $d_{-N}, \dots, d_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이면 $\langle p, q \rangle_2 = \sum_{n=-N}^{N} c_n\overline{d_n}$이고 $\|p\|_2^2 = \sum_{n=-N}^{N} |c_n|^2$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; conjugates and moduli are those of the corresponding entries. The square root $\sqrt{a}$ is that of the entry on the existence of square roots. For functions $f, g : \mathbb{R} \to \mathbb{C}$ and a complex number $c$, $f + g$, $f - g$, $cf$, $\overline{f}$, $\operatorname{Re} f$, $|f|$, and continuity of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on continuity of complex operations. Integrals of complex-valued functions and the convention on the variable of integration are those of the entry on the integral of a complex-valued function. Integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients; trigonometric polynomials, the coefficients representing them, and $inx$ for an integer $n$ and a real number $x$ are those of the entry on trigonometric polynomials. Symmetric finite sums are those of the corresponding entry.

**Integral inner product and L² seminorm.** Let $f$, $g$ be integrable $2\pi$-periodic functions. By (1) below, the function whose value at $x$ is $f(x)\overline{g(x)}$ and the real-valued function whose value at $x$ is $|f(x)|^2$ are integrable on $[-\pi, \pi]$, and $\int_{-\pi}^{\pi} |f(x)|^2\,dx \ge 0$. The complex number
$$
\langle f, g \rangle_2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x)\,\overline{g(x)}\,dx
$$
is called the **integral inner product** of $f$ and $g$, and the real number $\ge 0$
$$
\|f\|_2 = \sqrt{\frac{1}{2\pi} \int_{-\pi}^{\pi} |f(x)|^2\,dx}
$$
is called the **L² seminorm** of $f$. $\langle f, g \rangle_2$ and $\|f\|_2$ are defined only for integrable $2\pi$-periodic functions.

**Convention of writing value expressions.** When a complex expression is given at each real number $x$, writing an "expression in $x$" in place of a function inside $\langle\ \rangle_2$ or $\|\ \|_2$ means the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is that expression, which exists by item (1) of the recursion theorem. For example, $\langle f(x), \exp(inx) \rangle_2$ is the integral inner product of $f$ and the function whose value at $x$ is $\exp(inx)$, and $\|f(x) - p(x)\|_2$ is the L² seminorm of $f - p$. This is used only when that function is an integrable $2\pi$-periodic function.

The following hold. Below, $f$, $g$, $h$ are integrable $2\pi$-periodic functions and $c$ is a complex number.

1. (Well-definedness) The function $\mathbb{R} \to \mathbb{C}$ with value $f(x)\overline{g(x)}$ at $x$ and the function $\mathbb{R} \to \mathbb{R}$ with value $|f(x)|^2$ at $x$ are $2\pi$-periodic and integrable on every closed interval. For every real number $a$, the two integrals of the definition stay the same when $\int_{-\pi}^{\pi}$ is replaced by $\int_a^{a + 2\pi}$. $\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx \ge 0$, and read as a complex number it satisfies $\langle f, f \rangle_2 = \|f\|_2^2$.
2. (Conjugate symmetry and linearity) $\langle g, f \rangle_2 = \overline{\langle f, g \rangle_2}$ and
   $$
   \begin{aligned}
   \langle f + g, h \rangle_2 &= \langle f, h \rangle_2 + \langle g, h \rangle_2, \\
   \langle f - g, h \rangle_2 &= \langle f, h \rangle_2 - \langle g, h \rangle_2, \\
   \langle cf, h \rangle_2 &= c\,\langle f, h \rangle_2.
   \end{aligned}
   $$
   In the second slot, $\langle h, f + g \rangle_2 = \langle h, f \rangle_2 + \langle h, g \rangle_2$, $\langle h, f - g \rangle_2 = \langle h, f \rangle_2 - \langle h, g \rangle_2$, and $\langle h, cf \rangle_2 = \overline{c}\,\langle h, f \rangle_2$.
3. (Basic properties of the seminorm) $\|cf\|_2 = |c|\,\|f\|_2$ and $\|\overline{f}\|_2 = \|f\|_2$. The function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $|f(x)|$ (the real number $|f(x)|$ read as a complex number) is an integrable $2\pi$-periodic function whose L² seminorm is $\|f\|_2$. The L² seminorm of the constant function with value $c$ is $|c|$; in particular that of the zero function is $0$. If $u : \mathbb{R} \to \mathbb{R}$ and $f = \iota \circ u$, then $\|f\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi} u(x)^2\,dx$.
4. (Not positive definite)
   - (i) If $S$ is a finite set and $f(x) = g(x)$ for every $x$ in $[-\pi, \pi] - S$, then $\langle f, h \rangle_2 = \langle g, h \rangle_2$, $\langle h, f \rangle_2 = \langle h, g \rangle_2$, $\|f\|_2 = \|g\|_2$, and $\|f - g\|_2 = 0$.
   - (ii) Define $z : \mathbb{R} \to \mathbb{C}$ by $z(x) = 1$ if $x \in 2\pi\mathbb{Z}$ and $z(x) = 0$ otherwise (the function of item (4) of the entry on examples of Fourier coefficients). Then $z$ is an integrable $2\pi$-periodic function that is not the zero function, but $\|z\|_2 = 0$ and $\langle z, h \rangle_2 = 0$ for every $h$. The name $z$ is used only within this item.
   - (iii) If $f$ is continuous and $\|f\|_2 = 0$, then $f$ is the zero function. Hence if $f$, $g$ are continuous and $\|f - g\|_2 = 0$, then $f = g$.
5. (Expansion and the Pythagorean identity)
   $$
   \begin{aligned}
   \|f + g\|_2^2 &= \|f\|_2^2 + \|g\|_2^2 \\
   &\quad + 2\operatorname{Re}\langle f, g \rangle_2, \\
   \|f - g\|_2^2 &= \|f\|_2^2 + \|g\|_2^2 \\
   &\quad - 2\operatorname{Re}\langle f, g \rangle_2.
   \end{aligned}
   $$
   In particular, if $\langle f, g \rangle_2 = 0$, then $\|f + g\|_2^2 = \|f\|_2^2 + \|g\|_2^2$.
6. (Bounds)
   - (i) If $B$ is a real number and $|f(x)| \le B$ for every $x$ in $[-\pi, \pi]$, then $\|f\|_2 \le B$.
   - (ii) In that case $\|f\|_2^2 \le B \cdot \frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|\,dx$.
7. (Inner products with exponentials and trigonometric polynomials)
   - (i) For integers $m$, $n$, $\langle f(x), \exp(inx) \rangle_2 = \hat{f}(n)$, and $\langle \exp(imx), \exp(inx) \rangle_2$ is $1$ if $m = n$ and $0$ if $m \ne n$. In particular $\|\exp(inx)\|_2 = 1$.
   - (ii) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$, then
     $$
     \begin{aligned}
     \langle f, p \rangle_2 &= \sum_{n=-N}^{N} \overline{c_n}\,\hat{f}(n), \\
     \langle p, f \rangle_2 &= \sum_{n=-N}^{N} c_n\,\overline{\hat{f}(n)}.
     \end{aligned}
     $$
   - (iii) If $p$, $q$ are the trigonometric polynomials of degree at most $N$ represented by $c_{-N}, \dots, c_N$ and $d_{-N}, \dots, d_N$ respectively, then $\langle p, q \rangle_2 = \sum_{n=-N}^{N} c_n\overline{d_n}$ and $\|p\|_2^2 = \sum_{n=-N}^{N} |c_n|^2$.
:::

## 직관

$\mathbb{C}^n$에서 두 벡터의 내적은 성분마다 $z_k\overline{w_k}$를 곱해 더한 것입니다. 함수를 "실수 $x$마다 성분이 하나씩 있는 벡터"로 보면, 더하기를 적분으로, 성분의 개수로 나누는 평균을 $2\pi$로 나누는 평균으로 바꾼 것이 $\langle f, g \rangle_2$입니다. 그래서 켤레 대칭 (2), 전개 (5)처럼 내적공간에서 익숙한 계산이 그대로 됩니다. 선형대수 강의들의 내적공간 항목과 같은 꼴의 계산입니다.

다른 점이 하나 있습니다. 내적공간의 내적은 $\langle x, x \rangle = 0$이면 $x = 0$이어야 하는데(양의 정부호), 적분은 한 점에서의 값을 느끼지 못합니다. (4)의 (ii)의 함수 $z$는 $2\pi$의 정수배에서만 $1$이고 나머지에서 $0$이어서, $[-\pi, \pi]$에서는 $0$ 한 점에서만 $0$이 아닙니다. 그래서 $\|z\|_2 = 0$인데 $z$는 영함수가 아닙니다. 이 때문에 $\|\ \|_2$를 "노름"이 아니라 "반노름"이라 부르고, 이 항목의 $\langle\ ,\ \rangle_2$는 내적공간의 내적이 아닙니다. 그래서 이 내적으로 코시–슈바르츠 부등식을 증명할 때도 양의 정부호를 쓰지 않아야 합니다. 연속함수만 보면 이런 일이 없다는 것이 (4)의 (iii)입니다. 연속함수는 한 점에서 $0$이 아니면 그 근처의 작은 구간에서도 $0$이 아니어서 적분이 양수가 되기 때문입니다.

(7)의 (i)은 푸리에 계수가 $x$에서의 값이 $\exp(inx)$인 함수와의 내적이라는 것입니다. 이 함수들은 서로 직교하고 반노름이 $1$이므로, $\mathbb{C}^n$의 정규직교기저에 대한 좌표처럼 $\hat{f}(n)$은 "$f$의 $n$번째 좌표"로 읽을 수 있습니다. 다만 무한히 많은 좌표로 $f$를 되찾을 수 있는지는 이 항목이 말하지 않습니다.

## 증명

:::idea
정의를 펼친다. 곱과 켤레의 적분가능성은 1단원의 곱의 항목이, 켤레와 선형성은 복소수값 적분의 성질이, 전개는 복소수의 $|z + w|^2$의 식을 점마다 쓰고 적분한 것이다. (4)의 (i)은 유한 개의 점에서 값을 바꾸어도 적분이 같다는 것이고, (iii)은 $0$ 이상인 연속함수의 적분이 $0$이면 그 함수가 $0$이라는 것이다.
:::

:::hint
(3)의 상수함수에서는 상수함수 $|c|^2$의 적분이 $2\pi|c|^2$이라는 것과 $\sqrt{aa} = a$($a \ge 0$)를 씁니다. (4)의 (ii)에서는 $[-\pi, \pi]$에 들어가는 $2\pi$의 정수배가 $0$뿐이라는 것을 먼저 보입니다.
:::

:::proof
"곱 (n)"은 [[complex-valued-products-and-integration-by-parts]], "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "계수 (n)"은 [[fourier-coefficients]], "주기 적분 (n)"은 [[integral-of-periodic-function]], "제곱근 (n)"은 [[square-root-exists]], "순서 (n)"은 [[order-properties-of-reals]], "절댓값 (n)"은 [[modulus-of-complex-number]]의 번호이다.

**1의 증명.** $f$, $g$는 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하므로, 곱 (4)의 (ii)에 의해 $f\overline{g}$와 $x$에서의 값이 $|f(x)|^2$인 함수 $\mathbb{R} \to \mathbb{R}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 그러므로 주기 적분 (1)과 (5)에 의해 모든 실수 $a$에서 $\int_a^{a + 2\pi}$로 바꾸어도 두 적분이 같다. $[-\pi, \pi]$의 모든 $x$에서 $0 \le |f(x)|^2$(순서 (5)의 (iii))이므로 [[monotonicity-of-the-integral]]의 (4)에 의해 $0 \le \int_{-\pi}^{\pi} |f(x)|^2\,dx$이고, $\frac{1}{2\pi} > 0$을 곱해도 $0$ 이상이다. 따라서 제곱근 (1)에 의해 $\|f\|_2$가 정해지고 $\|f\|_2\|f\|_2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx$이다. 곱 (4)의 (i)과 (2)에 의해 $\int_{-\pi}^{\pi} f\overline{f} = \int_{-\pi}^{\pi} |f(x)|^2\,dx$(오른쪽을 복소수로 읽은 것)이므로 $\langle f, f \rangle_2 = \|f\|_2^2$이다.

**2의 증명.** 곱 (4)의 (i)에 의해 $\int_{-\pi}^{\pi} g\overline{f} = \int_{-\pi}^{\pi} \overline{f}g = \overline{\int_{-\pi}^{\pi} f\overline{g}}$이다. $\frac{1}{2\pi}$은 실수이므로 [[complex-conjugate]]의 (2)와 (4)에 의해 켤레와 바꿀 수 있고, $\langle g, f \rangle_2 = \overline{\langle f, g \rangle_2}$이다.

계수 (2)에 의해 $f + g$, $f - g$, $cf$는 적분가능한 $2\pi$-주기함수이므로 왼쪽의 내적이 정해진다. 모든 $x$에서 $(f(x) + g(x))\overline{h(x)} = f(x)\overline{h(x)} + g(x)\overline{h(x)}$이고 차와 상수배도 같은 꼴이다. 적분 성질 (1)의 선형성에 의해
$$
\int_{-\pi}^{\pi} (f + g)\overline{h} = \int_{-\pi}^{\pi} f\overline{h} + \int_{-\pi}^{\pi} g\overline{h}
$$
이고, 차와 $cf$에서도 같은 꼴이다. $\frac{1}{2\pi}$을 곱하면 첫째 자리의 세 식이다. 둘째 자리의 식은 켤레 대칭과 첫째 자리의 식에서 나온다. 예를 들어 $\langle h, cf \rangle_2 = \overline{\langle cf, h \rangle_2} = \overline{c\,\langle f, h \rangle_2} = \overline{c}\;\overline{\langle f, h \rangle_2} = \overline{c}\,\langle h, f \rangle_2$이다([[complex-conjugate]]의 (2)).

**3의 증명.** 모든 $x$에서 절댓값 (3)에 의해 $|cf(x)| = |c|\,|f(x)|$이므로 $|cf(x)|^2 = |c|^2|f(x)|^2$이다. [[linearity-of-the-integral]]의 (4)에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi} |cf(x)|^2\,dx = |c|^2\|f\|_2^2$이고, 제곱근 (2)에 의해 $\|cf\|_2 = \sqrt{|c|^2}\sqrt{\|f\|_2^2} = |c|\,\|f\|_2$이다. $\overline{f}$는 계수 (3)에 의해 적분가능한 $2\pi$-주기함수이고, 절댓값 (2)에 의해 $|\overline{f(x)}| = |f(x)|$이므로 $\|\overline{f}\|_2 = \|f\|_2$이다.

$x$에서의 값이 $|f(x)|$인 함수 $\mathbb{R} \to \mathbb{C}$를 $F$라 하자. [[periodic-function]]의 (3)에 의해 실함수 $|f|$는 $2\pi$-주기이므로 $F = \iota \circ |f|$도 $2\pi$-주기이다(같은 항목의 (1)). 적분 성질 (2)에 의해 $|f|$는 $[-\pi, \pi]$에서 적분가능하고, 복소 적분 (2)에 의해 $F$도 그렇다. 절댓값 (5)와 [[absolute-value]]의 (1)에 의해 $|F(x)| = |\,|f(x)|\,| = |f(x)|$이므로 $\|F\|_2 = \|f\|_2$이다.

값이 $c$인 상수함수는 계수 (6)에 의해 적분가능한 $2\pi$-주기함수이다. $|c|^2$은 상수이므로 [[antiderivative-and-integral-of-power]]의 (3)과 [[linearity-of-the-integral]]의 (4)에 의해 $\int_{-\pi}^{\pi} |c|^2\,dx = 2\pi|c|^2$이고, $\frac{1}{2\pi}$을 곱하면 $|c|\,|c|$이다. $|c| \ge 0$이므로 제곱근 (2)에 의해 그 제곱근은 $|c|$이다. 영함수는 $c = 0$인 경우이다.

$f = \iota \circ u$이면 절댓값 (5)에 의해 $|f(x)| = |u(x)|$이고, [[absolute-value]]의 (5)에 의해 $|u(x)|\,|u(x)| = u(x)u(x)$이므로 $|f(x)|^2 = u(x)^2$이다.

**4의 증명.** (i) 모든 $x \in [-\pi, \pi] - S$에서 $f(x)\overline{h(x)} = g(x)\overline{h(x)}$, $h(x)\overline{f(x)} = h(x)\overline{g(x)}$, $\iota(|f(x)|^2) = \iota(|g(x)|^2)$이다. 이 세 쌍의 함수에 계수 (7)의 (i)을 $[a, b] = [-\pi, \pi]$로 쓰면 적분이 각각 같다. 셋째 쌍에서는 복소 적분 (2)에 의해 $\iota$로 옮긴 함수의 적분이 실함수의 적분을 옮긴 것이고 $\iota$는 단사이므로([[complex-field]]의 (2)) $\int_{-\pi}^{\pi}|f(x)|^2\,dx = \int_{-\pi}^{\pi}|g(x)|^2\,dx$이다. 따라서 앞의 세 등식이 나온다. 또 $[-\pi, \pi] - S$에서 $f - g$의 값은 $0$이므로, 방금 보인 것을 $f - g$와 영함수에 쓰면 (3)에 의해 $\|f - g\|_2 = \|0\|_2 = 0$이다.

(ii) $z$가 실숫값인 적분가능한 $2\pi$-주기함수이고 $z(0) = 1$이라 영함수가 아니라는 것은 [[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)이다. 정수 $k$에 대하여 $2\pi k \in [-\pi, \pi]$라 하자. $k \ge 1$이면 $2\pi k \ge 2\pi > \pi$이고 $k \le -1$이면 $2\pi k \le -2\pi < -\pi$이므로 $k = 0$이다. 따라서 $[-\pi, \pi] - \{0\}$의 모든 $x$에서 $z(x) = 0$이다. (i)을 $f = z$, $g = 0$(영함수), $S = \{0\}$에 쓰면 $\|z\|_2 = \|0\|_2 = 0$이고 $\langle z, h \rangle_2 = \langle 0, h \rangle_2$이다. 영함수와 $\overline{h}$의 곱은 영함수이므로 적분 성질 (1)을 $w = 0$에 쓰면 그 적분이 $0$이고, $\langle 0, h \rangle_2 = 0$이다.

(iii) 실함수 $|f| : \mathbb{R} \to \mathbb{R}$는 [[continuity-of-complex-operations]]의 (3)에 의해 연속이고, [[continuity-agrees-with-analysis]]의 (3)에 의해 해석학 입문의 뜻으로도 연속이다. [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 $x$에서의 값이 $|f(x)|^2$인 실함수가 연속이고, [[continuous-function]]의 (5)에 의해 그 $[-\pi, \pi]$로의 제한도 연속이다. 이 함수는 $0$ 이상이고 $\|f\|_2 = 0$이므로 $\int_{-\pi}^{\pi}|f(x)|^2\,dx = 2\pi \cdot 0 = 0$이다. 적분 성질 (5)에 의해 $[-\pi, \pi]$의 모든 $x$에서 $|f(x)|\,|f(x)| = 0 = 0 \cdot 0$이고, $|f(x)| \ge 0$이므로 순서 (7)의 (iv)에 의해 $|f(x)| = 0$, 절댓값 (1)에 의해 $f(x) = 0$이다. 실수 $x$가 아무것이든 [[periodic-function]]의 (4)의 (i)을 $a = -\pi$, $p = 2\pi$로 쓰면 $-\pi \le x - 2\pi k < \pi$인 정수 $k$가 있고, 같은 항목의 (2)에 의해 $f(x) = f(x - 2\pi k) = 0$이다. 마지막 문장은 $f - g$가 연속이므로([[continuity-of-complex-operations]]의 (3)) 앞 문장을 $f - g$에 쓴 것이다.

**5의 증명.** 계수 (2)에 의해 $f + g$와 $f - g$는 적분가능한 $2\pi$-주기함수이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해 모든 $x$에서
$$
\begin{aligned}
|f(x) + g(x)|^2 &= |f(x)|^2 + |g(x)|^2 \\
&\quad + 2\operatorname{Re}\bigl(f(x)\overline{g(x)}\bigr)
\end{aligned}
$$
이다. $f\overline{g}$는 $[-\pi, \pi]$에서 적분가능하므로 정의에 의해 실함수 $\operatorname{Re}(f\overline{g})$가 적분가능하고, 복소 적분 (1)에 의해 $\int_{-\pi}^{\pi} \operatorname{Re}(f\overline{g}) = \operatorname{Re}\int_{-\pi}^{\pi} f\overline{g}$이다. [[linearity-of-the-integral]]의 (4)로 세 항을 따로 적분하고 $\frac{1}{2\pi}$을 곱하면, $\frac{1}{2\pi}$이 실수이므로 $\frac{1}{2\pi}\operatorname{Re}\int_{-\pi}^{\pi} f\overline{g} = \operatorname{Re}\langle f, g \rangle_2$이고 첫째 식이 나온다. 둘째 식은 같은 항목의 $|z - w|^2$의 식으로 같은 방법으로 얻는다. $\langle f, g \rangle_2 = 0$이면 $\operatorname{Re}\langle f, g \rangle_2 = 0$이다.

**6의 증명.** (i) $[-\pi, \pi]$의 모든 $x$에서 $0 \le |f(x)| \le B$이므로 순서 (7)의 (ii)에 의해 $|f(x)|^2 \le B^2$이다. [[monotonicity-of-the-integral]]의 (3)과 (3)의 증명의 상수함수의 적분에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx \le B^2$이다. $0 \le |f(0)| \le B$이므로 $0 \le B$이고, 순서 (7)의 (iii)에 의해 $\|f\|_2 \le B$이다.

(ii) 적분 성질 (2)에 의해 $|f|$는 $[-\pi, \pi]$에서 적분가능하다. 모든 $x \in [-\pi, \pi]$에서 $0 \le |f(x)|$이고 $|f(x)| \le B$이므로 순서 (4)의 (iii)에 의해 $|f(x)|\,|f(x)| \le B\,|f(x)|$이다. [[monotonicity-of-the-integral]]의 (3)과 [[linearity-of-the-integral]]의 (4)에 의해 $\int_{-\pi}^{\pi}|f(x)|^2\,dx \le B\int_{-\pi}^{\pi}|f(x)|\,dx$이고, $\frac{1}{2\pi}$을 곱하면 진술의 부등식이다.

**7의 증명.** (i) $x$에서의 값이 $\exp(inx)$인 함수는 [[trigonometric-polynomial|삼각다항식]]의 (2)의 (i)에 의해 삼각다항식이므로 계수 (6)에 의해 적분가능한 $2\pi$-주기함수이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\overline{\exp(inx)} = \exp(-inx)$이므로 $\langle f(x), \exp(inx) \rangle_2$는 $\hat{f}(n)$의 정의의 식이다. 둘째 문장은 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (1)이다. $m = n$이면 (1)에 의해 $\|\exp(inx)\|_2^2 = 1$이고, 제곱근 (1)의 유일성에 의해 $\|\exp(inx)\|_2 = 1$이다.

(ii) $p$는 계수 (6)에 의해 적분가능한 $2\pi$-주기함수이다. [[trigonometric-polynomial|삼각다항식]]의 (3)에 의해 모든 $x$에서 $\overline{p(x)} = \sum_{n=-N}^{N} \overline{c_n}\exp(-inx)$이므로, [[symmetric-finite-sum|양쪽 유한 합]]의 (3)에 의해
$$
f(x)\,\overline{p(x)} = \sum_{n=-N}^{N} \overline{c_n}\,f(x)\exp(-inx)
$$
이다. 계수 (1)과 적분 성질 (1)에 의해 $x$에서의 값이 $\overline{c_n}\,f(x)\exp(-inx)$인 함수는 $[-\pi, \pi]$에서 적분가능하고 그 적분은 $2\pi\,\overline{c_n}\,\hat{f}(n)$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (11)의 (ii)와 (3)에 의해 $\int_{-\pi}^{\pi} f\overline{p} = 2\pi\sum_{n=-N}^{N}\overline{c_n}\,\hat{f}(n)$이고, $\frac{1}{2\pi}$을 곱하면 첫째 식이다. 둘째 식은 (2)의 켤레 대칭과 [[symmetric-finite-sum|양쪽 유한 합]]의 (2), [[complex-conjugate]]의 (1), (2)로 첫째 식의 켤레를 취한 것이다.

(iii) [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (3)의 두 식이다. 둘째 식의 왼쪽은 그 항목에서 실수이고, (1)에 의해 $\|p\|_2^2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[상수와 지수함수 하나의 합]
$f(x) = 3 + 2i\exp(ix)$인 삼각다항식은 $c_0 = 3$, $c_1 = 2i$, $c_{-1} = 0$인 계수가 나타냅니다. (7)의 (iii)에 의해 $\|f\|_2^2 = 9 + 4 = 13$이고 $\|f\|_2 = \sqrt{13}$입니다. (7)의 (i)과 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\langle f(x), \exp(ix) \rangle_2 = \hat{f}(1) = 2i$이고, (2)의 켤레 대칭에 의해 $\langle \exp(ix), f(x) \rangle_2 = -2i$입니다. 둘째 자리에 $i$를 곱하면 (2)에 의해 $\langle f(x), i\exp(ix) \rangle_2 = \overline{i} \cdot 2i = -i \cdot 2i = 2$입니다.
:::

:::counterexample[켤레를 빼고 정한 적분]
정의에서 $g(x)$의 켤레를 빼고 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)g(x)\,dx$로 정하면 (1)의 $\langle f, f \rangle_2 = \|f\|_2^2$이 깨집니다. $f(x) = \exp(ix)$이면 $f(x)f(x) = \exp(2ix)$이므로 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (1)에 의해 그 적분은 $0$입니다. 그런데 (7)의 (i)에 의해 $\|f\|_2 = 1$입니다. 켤레를 붙여야 자기 자신과의 곱이 $|f(x)|^2$, 곧 $0$ 이상인 실수가 됩니다.
:::

## 확인 질문

:::check[$x$에서의 값이 $\cos x$인 함수의 L² 반노름은?]
$\cos x$를 복소수로 읽은 함수는 실숫값이므로 (3)의 마지막 문장에 의해 $\|\cos x\|_2^2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}(\cos x)^2\,dx$입니다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)에 의해 이 적분은 $\pi$이므로 $\|\cos x\|_2^2 = \frac{1}{2}$이고 $\|\cos x\|_2 = 1/\sqrt{2}$입니다.
:::

:::check[$\langle \exp(2ix), \cos(2x) \rangle_2$는?]
$\cos(2x)$의 함수는 [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 의해 $\pm 2$번째가 $1/2$이고 나머지가 $0$인 계수가 나타냅니다. (7)의 (ii)의 첫째 식을 $f(x) = \exp(2ix)$에 쓰면 $\hat{f}(2) = 1$이고 그 밖의 $\hat{f}(n)$은 $0$이므로([[fourier-coefficients|푸리에 계수]]의 (6)) 값은 $\overline{1/2} \cdot 1 = 1/2$입니다.
:::
