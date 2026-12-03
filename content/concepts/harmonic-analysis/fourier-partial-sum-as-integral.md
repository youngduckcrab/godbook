---
title: 부분합의 적분 표현
title_en: Integral Representation of Fourier Partial Sums
aliases: [부분합의 적분 꼴, 디리클레 핵과의 적분, partial sum as a convolution with the Dirichlet kernel]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
proof: full
summary: "적분가능한 2π-주기함수 f 의 푸리에 급수의 N번째 부분합은 x 에서 (1/2π)∫_{−π}^{π} f(x − t)D_N(t)dt 이다. 모든 복소수 c 에서 s_N(f; x) − c 를 (f(x − t) − c)D_N(t) 의 적분으로 쓰는 꼴과, [0, π] 위의 적분 (1/2π)∫_0^π (f(x − t) + f(x + t))D_N(t)dt 로 쓰는 꼴, 그리고 복소수 a, b 에 대한 s_N(f; x) − (a + b)/2 의 꼴을 함께 진술한다."
requires: [complex-number, complex-field, addition-law-of-complex-exponential, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, integral-of-periodic-function, integral-of-translated-and-reflected-function, complex-valued-products-and-integration-by-parts, symmetric-finite-sum, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, dirichlet-kernel, fourier-coefficients-of-basic-functions]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 뒤의 문단 (p.195); 11.8.4소절 The Dirichlet kernel and approximate delta functions (p.201); 11.8.5소절 Localization, Theorem 11.8.10 의 증명 (p.202); 11.8.7소절 Exercises, Exercise 11.8.12 (p.207)"
    checked: original
    note: "출처는 계수의 정의를 s_N(f; x) 에 넣고 합과 적분을 바꾸어 (1/2π)∫_{−π}^{π} f(t)D_N(x − t)dt 를 얻은 뒤, D_N 과 f 가 2π-주기라는 것으로 변수를 바꾸어 (1/2π)∫_{−π}^{π} f(x − t)D_N(t)dt 로 적는다(p.201). 이 항목의 (1)이 그 두 식이고, 변수를 바꾸는 단계는 주기함수의 적분 항목의 (3)으로 했다. (2)의 꼴은 Theorem 11.8.10 의 증명이 c = f(x) 로 쓴다: (1/2π)∫D_N = 1 을 써서 s_N(f; x) − f(x) 를 (f(x − t) − f(x))D_N(t) 의 적분으로 적는다(p.202). (3)과 (4)의 [0, π] 위의 꼴은 출처의 11.8절 본문에서 찾지 못했다('x + t) + f', 'x − t) + f', '∫ π 0', 'D_N (t) dt' 꼴로 pp.192–207 을 찾았고, 11.8.7소절의 연습문제 11.8.1–11.8.13 을 처음부터 끝까지 읽었다). Exercise 11.8.12 (b) 는 x 의 왼쪽과 오른쪽에서 각각 연속미분가능한 함수와 같은 f 의 부분합이 x 에서 두 한쪽 극한의 평균으로 수렴한다는 것을 보이라고 하며(p.207), (4)는 그런 증명에 쓸 수 있는 꼴이다. 예시 '계단함수의 0 에서' 의 결론 s_N(h; 0) = 0 은 출처가 Example 11.8.3 뒤에서 계수로 보인 것과 같다(p.195)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]], 디리클레 핵 $D_N$은 [[dirichlet-kernel|디리클레 핵]]의 것이다. 복소수와 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]]의 것이다. 그래서 $f(t)D_N(x - t)$는 복소수 $f(t)\,\iota(D_N(x - t))$를 뜻한다. 정의역이 $\mathbb{R}$인 복소수값 함수가 닫힌구간에서 적분가능하다는 것과 그 적분, 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수, $N$을 $0$ 이상인 정수, $x$를 실수라 하자. 다음이 성립한다.

1. (두 적분 꼴) $t$에서의 값이 $f(t)D_N(x - t)$인 함수와 $f(x - t)D_N(t)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하며
   $$
   \begin{aligned}
   &s_N(f; x) \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)D_N(x - t)\,dt \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)D_N(t)\,dt
   \end{aligned}
   $$
   이다. 모든 실수 $a$에서 두 적분의 $\int_{-\pi}^{\pi}$를 $\int_a^{a + 2\pi}$로 바꾸어도 같다.
2. (복소수를 뺀 꼴) 모든 복소수 $c$에서
   $$
   \begin{aligned}
   &s_N(f; x) - c \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \bigl(f(x - t) - c\bigr) \\
   &\qquad\qquad \cdot D_N(t)\,dt
   \end{aligned}
   $$
   이다. 피적분함수는 모든 닫힌구간에서 적분가능하다.
3. (반 주기 위의 꼴) $t$에서의 값이 $f(x + t)D_N(t)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하며
   $$
   \begin{aligned}
   &s_N(f; x) \\
   &\quad = \frac{1}{2\pi}\int_{0}^{\pi} \bigl(f(x - t) \\
   &\qquad\qquad + f(x + t)\bigr)D_N(t)\,dt
   \end{aligned}
   $$
   이다.
4. (두 복소수의 평균을 뺀 꼴) 모든 복소수 $a$, $b$에서
   $$
   \begin{aligned}
   &s_N(f; x) - \frac{a + b}{2} \\
   &\quad = \frac{1}{2\pi}\int_{0}^{\pi} \psi(t)D_N(t)\,dt
   \end{aligned}
   $$
   이다. 여기서 $\psi(t) = \bigl(f(x + t) - a\bigr) + \bigl(f(x - t) - b\bigr)$이고, 피적분함수는 모든 닫힌구간에서 적분가능하다.
:::

:::english
Integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients, partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series, and the Dirichlet kernel $D_N$ is that of the entry on the Dirichlet kernel. Complex numbers, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field. Thus $f(t)D_N(x - t)$ means the complex number $f(t)\,\iota(D_N(x - t))$. Integrability of a complex-valued function with domain $\mathbb{R}$ on a closed interval, its integral, and the convention for the variable of integration are those of the entry on integrals of complex-valued functions.

Let $f$ be an integrable $2\pi$-periodic function, $N$ an integer with $N \ge 0$, and $x$ a real number. The following hold.

1. (Two integral forms) The functions $\mathbb{R} \to \mathbb{C}$ whose values at $t$ are $f(t)D_N(x - t)$ and $f(x - t)D_N(t)$ are $2\pi$-periodic and integrable on every closed interval, and
   $$
   \begin{aligned}
   &s_N(f; x) \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(t)D_N(x - t)\,dt \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)D_N(t)\,dt.
   \end{aligned}
   $$
   For every real number $a$, replacing $\int_{-\pi}^{\pi}$ by $\int_a^{a + 2\pi}$ in both integrals gives the same values.
2. (Subtracting a complex number) For every complex number $c$,
   $$
   \begin{aligned}
   &s_N(f; x) - c \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \bigl(f(x - t) - c\bigr) \\
   &\qquad\qquad \cdot D_N(t)\,dt.
   \end{aligned}
   $$
   The integrand is integrable on every closed interval.
3. (Form over half a period) The function $\mathbb{R} \to \mathbb{C}$ whose value at $t$ is $f(x + t)D_N(t)$ is $2\pi$-periodic and integrable on every closed interval, and
   $$
   \begin{aligned}
   &s_N(f; x) \\
   &\quad = \frac{1}{2\pi}\int_{0}^{\pi} \bigl(f(x - t) \\
   &\qquad\qquad + f(x + t)\bigr)D_N(t)\,dt.
   \end{aligned}
   $$
4. (Subtracting the average of two complex numbers) For all complex numbers $a$, $b$,
   $$
   \begin{aligned}
   &s_N(f; x) - \frac{a + b}{2} \\
   &\quad = \frac{1}{2\pi}\int_{0}^{\pi} \psi(t)D_N(t)\,dt,
   \end{aligned}
   $$
   where $\psi(t) = \bigl(f(x + t) - a\bigr) + \bigl(f(x - t) - b\bigr)$, and the integrand is integrable on every closed interval.
:::

## 직관

부분합 $s_N(f; x)$는 계수 $\hat{f}(n)$들의 유한 합이고, 계수는 하나하나가 $f$의 적분입니다. 유한 합과 적분은 순서를 바꿀 수 있으므로, 부분합 전체가 $f$에 어떤 무게를 곱한 적분 하나가 됩니다. 그 무게가 디리클레 핵이고, 이 항목은 그 계산을 적은 것입니다. (1)의 둘째 꼴에서 $s_N(f; x)$는 $x$를 중심으로 $t$만큼 떨어진 점의 값 $f(x - t)$에 무게 $D_N(t)/(2\pi)$를 주어 더한 것으로 읽힙니다.

(2)는 무게의 합이 $1$이라는 것, 곧 $\frac{1}{2\pi}\int_{-\pi}^{\pi} D_N = 1$에서 나옵니다. $c$를 빼도 적분 안에서 같은 $c$를 빼면 되므로, $s_N(f; x)$가 $c$에 가까운지 묻는 문제가 $f(x - t) - c$에 $D_N$을 곱한 적분이 작은지 묻는 문제로 바뀝니다. $c = f(x)$로 두면 $s_N(f; x)$가 $f(x)$에 가까운지를, (4)에서 $a$, $b$를 $x$의 오른쪽과 왼쪽에서 $f$가 다가가는 값으로 두면 $s_N(f; x)$가 그 평균에 가까운지를 적분의 크기로 물을 수 있습니다.

(3)은 $D_N$이 짝이라는 것을 씁니다. $[-\pi, 0]$ 쪽의 적분을 $t$를 $-t$로 바꾸어 뒤집으면 $[0, \pi]$ 위에서 $f(x + t)$의 적분이 되므로, 한 주기의 적분이 $x$의 오른쪽 값과 왼쪽 값을 함께 쓰는 반 주기의 적분이 됩니다.

## 증명

:::idea
$\hat{f}(n)\exp(inx)$를 $f(t)\exp(in(x - t))$의 적분으로 쓰고, $n$에 대한 유한 합을 적분 안으로 넣으면 디리클레 핵이 나온다. 둘째 꼴은 주기함수의 적분에서의 변수 바꾸기, (3)은 $[-\pi, 0]$ 쪽을 뒤집는 것이다.
:::

:::hint
$\hat{f}(n)$에 $\exp(inx)$를 곱하는 것은 적분 앞의 상수를 곱하는 것이므로 적분 안으로 넣을 수 있습니다. 그다음 $\exp(-int)\exp(inx) = \exp(in(x - t))$이고, $D_N$은 $\exp(ins)$를 $|n| \le N$에서 더한 것입니다.
:::

:::proof
"D (n)"은 [[dirichlet-kernel]]의 번호, "주기 적분 (n)"은 [[integral-of-periodic-function]]의 번호, "복소 적분 (n)"은 [[integral-of-complex-valued-function]]의 번호, "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]]의 번호이다.

**준비.** D (3)과 복소 적분 (2)에 의해 $\iota \circ D_N$은 모든 닫힌구간에서 적분가능하고, D (2)의 (i)과 [[periodic-function|주기함수]]의 (1)에 의해 $2\pi$-주기이다. 주기 적분 (3)을 $\iota \circ D_N$과 실수 $x$에 쓰면, $t$에서의 값이 $\iota(D_N(x - t))$인 함수는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 주기 적분 (3)을 $f$와 $x$, 그리고 $f$와 $-x$에 쓰면, $t$에서의 값이 $f(x - t)$인 함수와 $f(t - (-x)) = f(x + t)$인 함수도 그렇다.

**1의 증명.** $u(t) = f(t)D_N(x - t)$로 두자. $u$는 $f$와 $t$에서의 값이 $\iota(D_N(x - t))$인 함수의 곱이므로, 준비와 [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (4)의 (ii)에 의해 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 같은 이유로 $t$에서의 값이 $f(x - t)D_N(t)$인 함수와 $t$에서의 값이 $f(x + t)D_N(t)$인 함수도 그렇다. 후자는 (3)의 첫 주장이다.

$|n| \le N$인 정수 $n$을 하나 잡자. [[fourier-coefficients]]의 (1)에 의해 $t$에서의 값이 $f(t)\exp(-int)$인 함수는 $[-\pi, \pi]$에서 적분가능하다. 실수 $t$에서 $inx + (-int) = in(x - t)$이므로([[complex-field]]의 (1), (2)), [[addition-law-of-complex-exponential|덧셈 법칙]]의 (1)에 의해 $\exp(-int)\exp(inx) = \exp(in(x - t))$이다. 그래서 적분 성질 (1)의 복소수배에 의해 $g_n(t) = f(t)\exp(in(x - t))$로 둔 함수 $g_n$은 $[-\pi, \pi]$에서 적분가능하고
$$
\begin{aligned}
&\hat{f}(n)\exp(inx) \\
&\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} g_n(t)\,dt
\end{aligned}
$$
이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (11)의 (ii)를 $S = \mathbb{R}$, $[a, b] = [-\pi, \pi]$에 쓰면, $t$에서의 값이 $G(t) = \sum_{n=-N}^{N} g_n(t)$인 함수 $G$는 $[-\pi, \pi]$에서 적분가능하고 $\int_{-\pi}^{\pi} G = \sum_{n=-N}^{N}\int_{-\pi}^{\pi} g_n$이다. 양쪽 유한 합의 (3)의 복소수배와 D (1)에 의해
$$
\begin{aligned}
G(t) &= f(t)\sum_{n=-N}^{N}\exp(in(x - t)) \\
&= f(t)\,\iota(D_N(x - t)) = u(t)
\end{aligned}
$$
이다. 따라서 부분합의 정의와 양쪽 유한 합의 (3)에 의해
$$
\begin{aligned}
s_N(f; x) &= \frac{1}{2\pi}\sum_{n=-N}^{N}\int_{-\pi}^{\pi} g_n \\
&= \frac{1}{2\pi}\int_{-\pi}^{\pi} u
\end{aligned}
$$
이고, 이것이 첫 등식이다.

둘째 등식: 주기 적분 (3)을 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능한 $u$와 실수 $x$에 쓰면 $\int_{-\pi}^{\pi} u(x - t)\,dt = \int_{-\pi}^{\pi} u$이다. 실수 $t$에서 $x - (x - t) = t$이므로 $u(x - t) = f(x - t)D_N(t)$이다. 마지막 주장은 두 함수에 주기 적분 (1)을 쓴 것이다.

**2의 증명.** D (3)에 의해 $\int_{-\pi}^{\pi} D_N = 2\pi$이므로 복소 적분 (2)에 의해 $\int_{-\pi}^{\pi}\iota(D_N(t))\,dt = 2\pi$이다. 적분 성질 (1)에 의해 $t$에서의 값이 $c\,\iota(D_N(t))$인 함수는 $[-\pi, \pi]$에서 적분가능하고 그 적분을 $2\pi$로 나눈 것은 $c$이다. 같은 번호의 차에 의해
$$
\begin{aligned}
&s_N(f; x) - c \\
&\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi}\bigl(f(x - t)D_N(t) \\
&\qquad\qquad - c\,D_N(t)\bigr)\,dt
\end{aligned}
$$
이고, 피적분함수는 $(f(x - t) - c)D_N(t)$이다. 모든 닫힌구간에서 적분가능하다는 것도 같은 번호를 그 구간에서 쓴 것이다.

**3의 증명.** $v(t) = f(x - t)D_N(t)$, $w(t) = f(x + t)D_N(t)$로 두자. 둘 다 모든 닫힌구간에서 적분가능하다(1의 증명). D (2)의 (i)에 의해 실수 $t$에서 $w(-t) = f(x - t)D_N(-t) = f(x - t)D_N(t) = v(t)$이다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (4)의 둘째 등식을 $h = w$, $a = 0$, $b = \pi$에 쓰면 $t$에서의 값이 $w(-t)$인 함수, 곧 $v$는 $[-\pi, 0]$에서 적분가능하고
$$
\int_{-\pi}^{0} v = \int_{0}^{\pi} w
$$
이다. 복소 적분 (4)의 (iii)을 $[a, b] = [-\pi, \pi]$, $\alpha = -\pi$, $\beta = 0$, $\mu = \pi$에 쓰고 (4)의 (i)로 방향 있는 적분을 닫힌구간 위의 적분으로 읽으면 $\int_{-\pi}^{\pi} v = \int_{-\pi}^{0} v + \int_0^\pi v$이다. 적분 성질 (1)을 $v$, $w$의 $[0, \pi]$로의 제한에 쓰면
$$
\begin{aligned}
\int_{-\pi}^{\pi} v &= \int_0^\pi w + \int_0^\pi v \\
&= \int_0^\pi (v + w)
\end{aligned}
$$
이다. $(v + w)(t) = (f(x - t) + f(x + t))D_N(t)$이므로, (1)의 둘째 등식과 함께 (3)의 식이 나온다.

**4의 증명.** D (3)에 의해 $\int_0^\pi D_N = \pi$이므로, 복소 적분 (2)와 적분 성질 (1)에 의해 $t$에서의 값이 $(a + b)\iota(D_N(t))$인 함수는 $[0, \pi]$에서 적분가능하고 그 적분을 $2\pi$로 나눈 것은 $(a + b)/2$이다. (3)의 식에서 이것을 빼면 적분 성질 (1)의 차에 의해
$$
\begin{aligned}
&s_N(f; x) - \frac{a + b}{2} \\
&\quad = \frac{1}{2\pi}\int_0^\pi \bigl((v + w)(t) \\
&\qquad\qquad - (a + b)D_N(t)\bigr)dt
\end{aligned}
$$
이다. $(v + w)(t) - (a + b)D_N(t) = \psi(t)D_N(t)$이므로 (4)의 식이다. 피적분함수 $t$에서의 값이 $\psi(t)D_N(t)$인 함수는 $v + w$에서 $t$에서의 값이 $(a + b)\iota(D_N(t))$인 함수를 뺀 함수이므로, 적분 성질 (1)을 아무 닫힌구간에서 쓰면 그 구간에서 적분가능하다.
:::

## 예시와 반례

:::example[N = 0 일 때]
$D_0$은 값이 $1$인 상수함수이므로 (1)의 둘째 꼴은 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)\,dt$이고, [[integral-of-periodic-function|주기함수의 적분]]의 (3)에 의해 이것은 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f$입니다. 부분합의 정의로는 $s_0(f; x) = \hat{f}(0)\exp(0) = \hat{f}(0)$이고, $\hat{f}(0)$은 정의에 의해 바로 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f$입니다. 두 계산이 맞습니다. $N = 0$에서 부분합은 $x$에 관계없이 $f$의 한 주기 평균입니다.
:::

:::example[계단함수의 0 에서]
$h$를 [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)의 계단함수라 하고 $x = 0$에서 (3)을 봅시다. $0 < t < \pi$이면 $-t \in (-\pi, 0)$이므로 $h(-t) + h(t) = -1 + 1 = 0$입니다. $t = 0$에서는 $h(0) + h(0) = 2$, $t = \pi$에서는 $h(-\pi) + h(\pi) = -2$입니다. 피적분함수 $(h(-t) + h(t))D_N(t)$는 $[0, \pi]$에서 두 점을 빼면 $0$이므로, [[fourier-coefficients|푸리에 계수]]의 (7)의 (i)에 의해 그 적분은 $0$이고 $s_N(h; 0) = 0$입니다. 같은 항목의 (2)가 계수로 계산한 $s_N(h; k\pi) = 0$과 맞습니다.

(4)를 $a = 1$, $b = -1$로 쓰면 왼쪽은 $s_N(h; 0) - 0$이고, 오른쪽의 $\psi(t) = (h(t) - 1) + (h(-t) + 1)$은 $0 < t < \pi$에서 $0$입니다. $1$과 $-1$은 $0$의 오른쪽과 왼쪽에서 $h$가 갖는 값이고, 그 평균이 $0$입니다.
:::

## 확인 질문

:::check[(2)에서 $c$를 아무 복소수로 잡아도 되는 까닭은?]
(2)는 (1)의 둘째 꼴에서 $c = \frac{1}{2\pi}\int_{-\pi}^{\pi} c\,D_N(t)\,dt$를 뺀 것입니다. 이 등식은 $\frac{1}{2\pi}\int_{-\pi}^{\pi} D_N = 1$만 쓰고 $f$와 $x$에 관계없으므로 모든 복소수 $c$에서 성립합니다. $c$를 어떻게 고르느냐는 이 식을 쓰는 쪽의 몫입니다. 예를 들어 $c = f(x)$로 두면 $s_N(f; x) - f(x)$를 $f(x - t) - f(x)$의 적분으로 다룰 수 있습니다.
:::

:::check[(3)에서 $D_N$이 짝이 아니었다면 무엇이 달라지는가?]
증명에서 $w(-t) = f(x - t)D_N(-t)$를 $f(x - t)D_N(t)$로 바꾼 곳이 짝을 쓴 유일한 곳입니다. 짝이 아니라면 $[-\pi, 0]$ 쪽을 뒤집은 적분은 $\int_0^\pi f(x + t)D_N(-t)\,dt$로 남고, 두 조각을 하나의 피적분함수 $(f(x - t) + f(x + t))D_N(t)$로 묶을 수 없습니다.
:::
