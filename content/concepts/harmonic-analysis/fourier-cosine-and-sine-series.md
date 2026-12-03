---
title: 코사인 급수와 사인 급수
title_en: Fourier Cosine and Sine Series
aliases: [코사인 급수, 사인 급수, 푸리에 코사인 급수, 푸리에 사인 급수, 짝함수의 푸리에 계수, 홀함수의 푸리에 계수, cosine series, sine series, Fourier cosine series, Fourier sine series]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 를 뒤집은 함수의 푸리에 계수는 f̂(−n) 이고, f 가 짝이면 b_m(f) = 0 이고 a_n(f) 는 [0, π] 위의 적분의 2/π 배, f 가 홀이면 a_n(f) = 0 이고 b_m(f) 는 [0, π] 위의 적분의 2/π 배이다. [0, π] 위의 적분가능한 함수의 코사인 급수와 사인 급수를 짝인·홀인 주기적 연장의 푸리에 급수로 정의하고 그 계수를 [0, π] 위의 적분으로 적는다."
requires: [interval, finite-set, recursion-theorem, complex-number, complex-field, cosine-and-sine, trigonometric-polynomial, complex-finite-sum, symmetric-finite-sum, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, even-and-odd-functions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.4절 Sine and cosine series, 4.4.1소절 Odd and even periodic functions (p.218); 4.4.2소절 Sine and cosine series (p.219–220), Theorem 4.4.1 (p.220); Example 4.4.3 (p.222), Example 4.4.4 (p.223); 4.4.4소절 Exercises, Exercise 4.4.6 (p.224), Exercise 4.4.8 (p.225); 4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–203), 4.2.4소절 Exercises, Exercise 4.2.9 (p.207); 4.3절 More on the Fourier series, 4.3.1소절 2L-periodic functions, Example 4.3.1 (pp.209–210); 4.9절 Steady state temperature and the Laplacian, Example 4.9.1 (p.261); 5.3절 Steady periodic solutions, 5.3.3소절 Exercises, Exercise 5.3.101 (p.292)"
    checked: original
    note: "4.4.2소절 (p.219)은 주기가 2L 인 홀함수는 a_n(n = 0 포함)이 0 이고 b_n 이 [0, L] 위의 적분의 2/L 배이며, 짝함수는 b_n = 0 이고 a_n(a_0 포함)이 [0, L] 위의 적분의 2/L 배라고 적는다. (2)와 (3)은 이것을 L = π 로 둔 것이고, (1)의 뒤집은 함수의 계수는 이 항목이 더했다. Exercise 4.2.9 (p.207)는 오일러 공식으로 실수 꼴 급수를 Σ c_m e^{imt} 꼴로 바꾸게 한다. (2)와 (3)의 복소 계수 f̂(n) 의 식은 그 바꿈을 짝함수와 홀함수에 쓴 것이다. 이 항목의 (2)와 (3)은 f 가 실숫값이라고 가정하지 않는다. 4.4.1소절 (p.218)은 [0, L] 위의 함수의 홀인 연장 F_odd 와 짝인 연장 F_even 을 정의하고, 홀인 연장에서는 대개 f(0) = f(L) = 0 을 가정한다고 적는다. Theorem 4.4.1 (p.220)은 조각마다 매끄러운 함수의 두 연장의 푸리에 급수를 적고, 그 뒤의 문단(p.220)은 그 두 급수를 f(t) 의 'sine series' 와 'cosine series' 라 부른다. 이 항목의 (4)와 (5)의 이름은 이것을 따르고, (5)에서 끝값을 0 으로 바꾼 φ° 를 쓰는 것은 이 항목이 정했다. 예시 '상수 1 의 사인 급수' 는 Exercise 4.4.8 (p.225, 0 < t < 1 에서 f(t) = 1 인 x″ + 4x = f(t) 를 디리클레 조건과 노이만 조건으로 푸는 것)과 같은 발상이다. Example 4.9.1 (p.261)은 0 < x < π 에서 상수 π 의 사인 급수를 홀수 n 에 대한 Σ (4/n) sin(nx) 로 적고 square wave 의 급수와 같다고 적는다. 그 예시의 계수에 π 를 곱한 것과 같다. 예시 'x 의 코사인 급수' 와 확인 질문 'x 의 사인 급수에서 b_2 는 무엇인가?' 는 Exercise 4.4.6 (p.224, [0, π] 위의 t 의 두 연장의 푸리에 급수), Example 4.2.3 (pp.201–203, (−π, π] 에서 t 인 sawtooth 의 계수 b_n = 2(−1)^{n+1}/n 과 처음 세 항 2 sin(t) − sin(2t) + (2/3) sin(3t) — 그 확인 질문의 b_2 = −1 이 여기서 읽힌다), Example 4.3.1 (pp.209–210, (−1, 1] 에서 |t| 인 2-주기함수의 코사인 계수 −4/(n²π²)(n 홀수)), Exercise 5.3.101 (p.292, (−π, π) 에서 |t| − π/2 인 주기함수를 강제항으로 쓰는 것), 그리고 x″ + 2x = t 의 경계값 문제를 [0, 1] 위의 t 의 사인 급수로 푸는 Example 4.4.3 (p.222)과 코사인 급수로 푸는 Example 4.4.4 (p.223)와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Lebl II 연습 11.8.4 의 위치와 사인·코사인 급수의 계수 셋을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial|삼각다항식]]의 것이다. 복소수값 함수의 적분가능과 적분, 정의역이 더 큰 함수가 "$[a, b]$에서 적분가능"하다는 것은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_m(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 푸리에 급수와 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 짝함수, 홀함수, 뒤집은 함수 $f^{\vee}$, 짝인 주기적 연장과 홀인 주기적 연장은 [[even-and-odd-functions|짝함수와 홀함수]]의 것이다.

다음이 성립한다. 아래에서 $f$는 적분가능한 $2\pi$-주기함수, $n$은 정수, $m$은 양의 정수, $N$은 $0$ 이상인 정수, $x$는 실수이다.

1. (뒤집은 함수의 계수) $f^{\vee}$는 적분가능한 $2\pi$-주기함수이고 $\widehat{f^{\vee}}(n) = \hat{f}(-n)$이다. $n \ge 0$이면 $a_n(f^{\vee}) = a_n(f)$이고, $b_m(f^{\vee}) = -b_m(f)$이며, $s_N(f^{\vee}; x) = s_N(f; -x)$이다.
2. (짝함수) $f$가 짝이면 $\hat{f}(-n) = \hat{f}(n)$이고 $b_m(f) = 0$이며, $n \ge 0$이면 $x$에서의 값이 $f(x)\cos(nx)$인 함수는 $[0, \pi]$에서 적분가능하고
   $$
   \begin{gathered}
   a_n(f) = \tfrac{2}{\pi}\int_0^{\pi} f(x)\cos(nx)\,dx, \\
   \hat{f}(n) = \tfrac{1}{2}\,a_n(f)
   \end{gathered}
   $$
   이다. 또
   $$
   \begin{aligned}
   s_N(f; x) &= \frac{a_0(f)}{2} \\
   &+ \sum_{n=1}^{N} a_n(f)\cos(nx)
   \end{aligned}
   $$
   이다.
3. (홀함수) $f$가 홀이면 $\hat{f}(-n) = -\hat{f}(n)$이고 $\hat{f}(0) = 0$이며, $n \ge 0$이면 $a_n(f) = 0$이다. $x$에서의 값이 $f(x)\sin(mx)$인 함수는 $[0, \pi]$에서 적분가능하고
   $$
   \begin{gathered}
   b_m(f) = \tfrac{2}{\pi}\int_0^{\pi} f(x)\sin(mx)\,dx \\
   \hat{f}(m) = -\tfrac{i}{2}\,b_m(f)
   \end{gathered}
   $$
   이다. 또 $s_N(f; x) = \sum_{n=1}^{N} b_n(f)\sin(nx)$이다.

**코사인 급수와 사인 급수.** $\varphi : [0, \pi] \to \mathbb{C}$가 적분가능하다고 하자.

- $\varphi$의 짝인 주기적 연장을 $F_c$라 할 때, $F_c$의 푸리에 급수를 $\varphi$의 **코사인 급수**(cosine series)라 한다.
- $0 < x < \pi$에서 $\varphi^{\circ}(x) = \varphi(x)$이고 $\varphi^{\circ}(0) = \varphi^{\circ}(\pi) = 0$인 함수 $\varphi^{\circ} : [0, \pi] \to \mathbb{C}$의 홀인 주기적 연장을 $F_s$라 할 때, $F_s$의 푸리에 급수를 $\varphi$의 **사인 급수**(sine series)라 한다. $\varphi(0) = \varphi(\pi) = 0$이면 $\varphi^{\circ} = \varphi$이고, $F_s$는 $\varphi$의 홀인 주기적 연장이다.

4. (코사인 급수의 계수) $F_c$는 짝인 적분가능한 $2\pi$-주기함수이다. $n \ge 0$이면 $x$에서의 값이 $\varphi(x)\cos(nx)$인 함수 $[0, \pi] \to \mathbb{C}$는 적분가능하고
   $$
   a_n(F_c) = \tfrac{2}{\pi}\int_0^{\pi} \varphi(x)\cos(nx)\,dx
   $$
   이며, $b_m(F_c) = 0$이고
   $$
   \begin{aligned}
   s_N(F_c; x) &= \frac{a_0(F_c)}{2} \\
   &+ \sum_{n=1}^{N} a_n(F_c)\cos(nx)
   \end{aligned}
   $$
   이다.
5. (사인 급수의 계수) $\varphi^{\circ}$는 적분가능하고, $F_s$는 홀인 적분가능한 $2\pi$-주기함수이다. $x$에서의 값이 $\varphi(x)\sin(mx)$인 함수 $[0, \pi] \to \mathbb{C}$는 적분가능하고
   $$
   b_m(F_s) = \tfrac{2}{\pi}\int_0^{\pi} \varphi(x)\sin(mx)\,dx
   $$
   이며, $n \ge 0$이면 $a_n(F_s) = 0$이고 $s_N(F_s; x) = \sum_{n=1}^{N} b_n(F_s)\sin(nx)$이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the field operations of $\mathbb{C}$, the map $\iota$ and the convention of writing real numbers in place of complex numbers are those of the entry on the complex field; cosine and sine are those of the corresponding entry; and $inx$ for an integer $n$ and a real number $x$ is that of the entry on trigonometric polynomials. Integrability and integrals of complex-valued functions, and what it means for a function on a larger domain to be "integrable on $[a, b]$", are those of the entry on integrals of complex-valued functions. Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$ and the real-form coefficients $a_n(f)$, $b_m(f)$ are those of the entry on Fourier coefficients, and Fourier series and partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series. Even and odd functions, the reflected function $f^{\vee}$, and the even and odd periodic extensions are those of the entry on even and odd functions.

The following hold. Below, $f$ is an integrable $2\pi$-periodic function, $n$ is an integer, $m$ is a positive integer, $N$ is a nonnegative integer and $x$ is a real number.

1. (Coefficients of the reflected function) $f^{\vee}$ is an integrable $2\pi$-periodic function and $\widehat{f^{\vee}}(n) = \hat{f}(-n)$. If $n \ge 0$, then $a_n(f^{\vee}) = a_n(f)$; moreover $b_m(f^{\vee}) = -b_m(f)$ and $s_N(f^{\vee}; x) = s_N(f; -x)$.
2. (Even functions) If $f$ is even, then $\hat{f}(-n) = \hat{f}(n)$ and $b_m(f) = 0$, and if $n \ge 0$, the function whose value at $x$ is $f(x)\cos(nx)$ is integrable on $[0, \pi]$ and
   $$
   \begin{gathered}
   a_n(f) = \tfrac{2}{\pi}\int_0^{\pi} f(x)\cos(nx)\,dx, \\
   \hat{f}(n) = \tfrac{1}{2}\,a_n(f).
   \end{gathered}
   $$
   Moreover
   $$
   \begin{aligned}
   s_N(f; x) &= \frac{a_0(f)}{2} \\
   &+ \sum_{n=1}^{N} a_n(f)\cos(nx).
   \end{aligned}
   $$
3. (Odd functions) If $f$ is odd, then $\hat{f}(-n) = -\hat{f}(n)$ and $\hat{f}(0) = 0$, and $a_n(f) = 0$ for $n \ge 0$. The function whose value at $x$ is $f(x)\sin(mx)$ is integrable on $[0, \pi]$ and
   $$
   \begin{gathered}
   b_m(f) = \tfrac{2}{\pi}\int_0^{\pi} f(x)\sin(mx)\,dx \\
   \hat{f}(m) = -\tfrac{i}{2}\,b_m(f).
   \end{gathered}
   $$
   Moreover $s_N(f; x) = \sum_{n=1}^{N} b_n(f)\sin(nx)$.

**Cosine series and sine series.** Let $\varphi : [0, \pi] \to \mathbb{C}$ be integrable.

- If $F_c$ is the even periodic extension of $\varphi$, the Fourier series of $F_c$ is called the **cosine series** of $\varphi$.
- Let $\varphi^{\circ} : [0, \pi] \to \mathbb{C}$ be the function with $\varphi^{\circ}(x) = \varphi(x)$ for $0 < x < \pi$ and $\varphi^{\circ}(0) = \varphi^{\circ}(\pi) = 0$. If $F_s$ is the odd periodic extension of $\varphi^{\circ}$, the Fourier series of $F_s$ is called the **sine series** of $\varphi$. If $\varphi(0) = \varphi(\pi) = 0$, then $\varphi^{\circ} = \varphi$ and $F_s$ is the odd periodic extension of $\varphi$.

4. (Coefficients of the cosine series) $F_c$ is an even integrable $2\pi$-periodic function. If $n \ge 0$, the function $[0, \pi] \to \mathbb{C}$ whose value at $x$ is $\varphi(x)\cos(nx)$ is integrable and
   $$
   a_n(F_c) = \tfrac{2}{\pi}\int_0^{\pi} \varphi(x)\cos(nx)\,dx,
   $$
   while $b_m(F_c) = 0$ and
   $$
   \begin{aligned}
   s_N(F_c; x) &= \frac{a_0(F_c)}{2} \\
   &+ \sum_{n=1}^{N} a_n(F_c)\cos(nx).
   \end{aligned}
   $$
5. (Coefficients of the sine series) $\varphi^{\circ}$ is integrable and $F_s$ is an odd integrable $2\pi$-periodic function. The function $[0, \pi] \to \mathbb{C}$ whose value at $x$ is $\varphi(x)\sin(mx)$ is integrable and
   $$
   b_m(F_s) = \tfrac{2}{\pi}\int_0^{\pi} \varphi(x)\sin(mx)\,dx
   $$
   while $a_n(F_s) = 0$ for $n \ge 0$ and $s_N(F_s; x) = \sum_{n=1}^{N} b_n(F_s)\sin(nx)$.
:::

## 직관

$\cos(nx)$는 짝이고 $\sin(mx)$는 홀입니다. 짝함수 $f$에 $\sin(mx)$를 곱하면 홀함수가 되고, 홀함수를 $[-\pi, \pi]$에서 적분하면 왼쪽 반과 오른쪽 반이 서로 지워져 $0$이 됩니다. 그래서 짝함수의 푸리에 급수에는 코사인만, 홀함수의 푸리에 급수에는 사인만 남습니다. 남는 쪽의 곱은 짝함수이므로 $[-\pi, \pi]$ 위의 적분이 $[0, \pi]$ 위의 적분의 두 배가 되고, 계수의 $\frac{1}{\pi}$가 $\frac{2}{\pi}$로 바뀝니다.

이것을 거꾸로 쓰면 $[0, \pi]$에만 주어진 함수 $\varphi$를 코사인만으로, 또는 사인만으로 나타내 볼 수 있습니다. 왼쪽 반 $[-\pi, 0)$을 짝이 되게 채우면 코사인 급수, 홀이 되게 채우면 사인 급수입니다. 홀이 되게 채우려면 $0$과 $\pm\pi$에서 값이 $0$이어야 하므로([[even-and-odd-functions|짝함수와 홀함수]]의 (6)의 (i)), 사인 급수에서는 두 끝값을 먼저 $0$으로 바꿉니다. 두 점의 값은 적분에 영향을 주지 않으므로 계수는 $\varphi$ 그대로의 적분으로 적힙니다. 이 항목의 짝·홀 판정에는 $f$가 실숫값이라는 가정이 쓰이지 않습니다.

## 증명

:::idea
뒤집은 함수의 적분이 원래 함수의 적분과 같다는 것을 $x$에서의 값이 $f(x)\exp(inx)$, $f(x)\cos(nx)$, $f(x)\sin(mx)$인 함수에 쓰면 (1)이 나온다. 짝이면 $f^{\vee} = f$, 홀이면 $f^{\vee} = -f$를 (1)에 넣으면 사라지는 계수가 보이고, 남는 계수는 짝인 곱의 적분을 반쪽의 두 배로 바꾸어 얻는다. (4)와 (5)는 (2)와 (3)을 연장에 쓴 것이다.
:::

:::hint
$x$에서의 값이 $f(x)\exp(inx)$인 함수를 뒤집으면 $x$에서의 값은 $f(-x)\exp(-inx)$입니다. 이것을 $[-\pi, \pi]$에서 적분해 $2\pi$로 나누면 $\widehat{f^{\vee}}(n)$입니다.
:::

:::proof
"짝홀 (n)"은 [[even-and-odd-functions]], "계수 (n)"은 [[fourier-coefficients]], "적분 (n)"은 [[properties-of-integral-of-complex-valued-function]]의 번호이다.

**(1)** 짝홀 (4)의 (i)에 의해 $f^{\vee}$는 $2\pi$-주기이고, 짝홀 (3)의 (i)을 $a = \pi$로 쓰면 $f^{\vee}$는 $[-\pi, \pi]$에서 적분가능하다. 따라서 $f^{\vee}$는 적분가능한 $2\pi$-주기함수이다.

$\psi$를 $x$에서의 값이 $f(x)\exp(-i(-n)x) = f(x)\exp(inx)$인 함수 $\mathbb{R} \to \mathbb{C}$라 하자. 계수 (1)을 정수 $-n$에 쓰면 $\psi$는 $[-\pi, \pi]$에서 적분가능하고, 정의에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi}\psi = \hat{f}(-n)$이다. $\psi^{\vee}$의 $x$에서의 값은 $f(-x)\exp(in(-x)) = f^{\vee}(x)\exp(-inx)$이므로, 짝홀 (3)의 (i)에 의해
$$
\begin{aligned}
\widehat{f^{\vee}}(n) &= \frac{1}{2\pi}\int_{-\pi}^{\pi}\psi^{\vee} \\
&= \frac{1}{2\pi}\int_{-\pi}^{\pi}\psi = \hat{f}(-n)
\end{aligned}
$$
이다.

$n \ge 0$이라 하고 $x$에서의 값이 $f(x)\cos(nx)$인 함수를 $\psi_c$라 하자. 계수 (1)에 의해 $\psi_c$는 $[-\pi, \pi]$에서 적분가능하다. [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos(n(-x)) = \cos(nx)$이므로 $\psi_c^{\vee}$의 $x$에서의 값은 $f^{\vee}(x)\cos(nx)$이고, 짝홀 (3)의 (i)에 의해 $a_n(f^{\vee}) = \frac{1}{\pi}\int_{-\pi}^{\pi}\psi_c^{\vee} = \frac{1}{\pi}\int_{-\pi}^{\pi}\psi_c = a_n(f)$이다. 같은 방법으로 $x$에서의 값이 $f(x)\sin(mx)$인 함수를 $\psi_s$라 하면, $\sin(m(-x)) = -\sin(mx)$이므로 $\psi_s^{\vee}$의 $x$에서의 값은 $-f^{\vee}(x)\sin(mx)$이다. 적분 (1)과 짝홀 (3)의 (i)에 의해
$$
\begin{aligned}
b_m(f^{\vee}) &= -\frac{1}{\pi}\int_{-\pi}^{\pi}\psi_s^{\vee} \\
&= -\frac{1}{\pi}\int_{-\pi}^{\pi}\psi_s = -b_m(f)
\end{aligned}
$$
이다.

끝으로 $-N \le n \le N$에서 $z_n = \hat{f}(n)\exp(-inx)$로 두면 $z_{-n} = \hat{f}(-n)\exp(inx) = \widehat{f^{\vee}}(n)\exp(inx)$이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (1)과 (5)에 의해
$$
\begin{aligned}
s_N(f^{\vee}; x) &= \sum_{n=-N}^{N} z_{-n} \\
&= \sum_{n=-N}^{N} z_n = s_N(f; -x)
\end{aligned}
$$
이다.

**(2)** $f$가 짝이면 짝홀 (1)의 (i)에 의해 $f^{\vee} = f$이므로, (1)에 의해 $\hat{f}(-n) = \widehat{f^{\vee}}(n) = \hat{f}(n)$이고 $b_m(f) = b_m(f^{\vee}) = -b_m(f)$이다. 따라서 $2b_m(f) = 0$이고 $b_m(f) = 0$이다.

$n \ge 0$이라 하자. 짝홀 (2)의 (ii)와 (1)의 (ii)에 의해 $x$에서의 값이 $\cos(nx)$인 함수 $\mathbb{R} \to \mathbb{C}$는 짝이고, 짝홀 (2)의 (i)에 의해 $\psi_c$는 짝이다. 계수 (1)에 의해 $\psi_c$는 모든 닫힌구간에서 적분가능하므로 $[0, \pi]$에서 적분가능하다. 짝홀 (3)의 (ii)를 $a = \pi$로 쓰면 $\int_{-\pi}^{\pi}\psi_c = 2\int_0^{\pi}\psi_c$이므로
$$
\begin{aligned}
a_n(f) &= \frac{1}{\pi}\int_{-\pi}^{\pi}\psi_c \\
&= \frac{2}{\pi}\int_0^{\pi} f(x)\cos(nx)\,dx
\end{aligned}
$$
이다. 계수 (4)의 (i)에 의해 $\hat{f}(0) = a_0(f)/2$이고, $n \ge 1$이면 $b_n(f) = 0$이므로 $\hat{f}(n) = (a_n(f) - i\,b_n(f))/2 = a_n(f)/2$이다. 끝으로 $1 \le n \le N$에서 $b_n(f)\sin(nx) = 0$이므로, [[fourier-partial-sums|푸리에 급수의 부분합]]의 (3)과 [[complex-finite-sum]]의 (1)에 의해 $s_N(f; x) = a_0(f)/2 + \sum_{n=1}^{N} a_n(f)\cos(nx)$이다.

**(3)** $f$가 홀이면 짝홀 (1)의 (i)에 의해 $f^{\vee} = -f$이다. (1)과 계수 (2)에 의해 $\hat{f}(-n) = \widehat{-f}(n) = -\hat{f}(n)$이고, $n = 0$으로 두면 $2\hat{f}(0) = 0$이므로 $\hat{f}(0) = 0$이다. $n \ge 0$이면 같은 방법으로 $a_n(f) = a_n(-f) = -a_n(f)$이므로 $a_n(f) = 0$이다.

짝홀 (2)의 (ii)와 (1)의 (ii)에 의해 $x$에서의 값이 $\sin(mx)$인 함수 $\mathbb{R} \to \mathbb{C}$는 홀이고, 짝홀 (2)의 (i)에 의해 홀인 두 함수의 곱 $\psi_s$는 짝이다. (2)에서와 같이 계수 (1)과 짝홀 (3)의 (ii)에 의해 $\psi_s$는 $[0, \pi]$에서 적분가능하고 $b_m(f) = \frac{2}{\pi}\int_0^{\pi} f(x)\sin(mx)\,dx$이다. 계수 (4)의 (i)에 의해 $\hat{f}(m) = (a_m(f) - i\,b_m(f))/2 = -\frac{i}{2}\,b_m(f)$이다. 끝으로 $a_0(f) = 0$이고 $1 \le n \le N$에서 $a_n(f)\cos(nx) = 0$이므로, 푸리에 급수의 부분합의 (3)과 [[complex-finite-sum]]의 (1)에 의해 $s_N(f; x) = \sum_{n=1}^{N} b_n(f)\sin(nx)$이다.

**(4)** 짝홀 (5)의 (i)에 의해 $F_c$는 짝인 $2\pi$-주기함수이고, (5)의 (iii)에 의해 모든 닫힌구간에서 적분가능하다. 따라서 $F_c$는 짝인 적분가능한 $2\pi$-주기함수이고, (2)를 $f = F_c$에 쓸 수 있다. $n \ge 0$이면 (2)에 의해 $x$에서의 값이 $F_c(x)\cos(nx)$인 함수는 $[0, \pi]$에서 적분가능하다. $[0, \pi]$에서 $F_c = \varphi$이므로 이 함수를 $[0, \pi]$로 제한한 것은 $x$에서의 값이 $\varphi(x)\cos(nx)$인 함수이다. 따라서 이 함수는 적분가능하고 그 적분은 $\int_0^{\pi} F_c(x)\cos(nx)\,dx$이며, (2)에 의해 $a_n(F_c)$는 그것의 $\frac{2}{\pi}$배이다. $b_m(F_c) = 0$과 $s_N(F_c; x)$의 식도 (2)이다.

**(5)** $S = \{0, \pi\}$는 유한집합이고 $[0, \pi] - S$의 모든 $x$에서 $\varphi^{\circ}(x) = \varphi(x)$이므로, 계수 (7)의 (i)에 의해 $\varphi^{\circ}$는 적분가능하다. $\varphi^{\circ}(0) = \varphi^{\circ}(\pi) = 0$이므로 짝홀 (6)의 (i)에 의해 $\varphi^{\circ}$의 홀인 주기적 연장 $F_s$가 있고, 그것은 홀인 $2\pi$-주기함수이며, (6)의 (iii)에 의해 모든 닫힌구간에서 적분가능하다. 따라서 $F_s$는 홀인 적분가능한 $2\pi$-주기함수이고 (3)을 $f = F_s$에 쓸 수 있다. (3)에 의해 $x$에서의 값이 $F_s(x)\sin(mx)$인 함수는 $[0, \pi]$에서 적분가능하고 $b_m(F_s)$는 그 적분의 $\frac{2}{\pi}$배이다. 이 함수와, $x$에서의 값이 $\varphi(x)\sin(mx)$인 함수 $[0, \pi] \to \mathbb{C}$는 $[0, \pi] - S$에서 같으므로($F_s = \varphi^{\circ}$가 그곳에서 $\varphi$이다), 계수 (7)의 (i)에 의해 뒤의 함수도 적분가능하고 두 적분이 같다. 이것이 $b_m(F_s)$의 식이다. $a_n(F_s) = 0$과 $s_N(F_s; x)$의 식은 (3)이다.

$\varphi(0) = \varphi(\pi) = 0$이면 $[0, \pi]$의 모든 점에서 $\varphi^{\circ}$와 $\varphi$의 값이 같으므로 $\varphi^{\circ} = \varphi$이다.
:::

## 예시와 반례

:::example[상수 1 의 사인 급수]
$[0, \pi]$에서 값이 $1$인 상수함수 $\varphi$를 봅시다. $\varphi(0) = 1 \ne 0$이므로 $\varphi$ 자신은 홀인 주기적 연장을 갖지 않고([[even-and-odd-functions|짝함수와 홀함수]]의 (6)의 (i)), 사인 급수는 $\varphi^{\circ}$로 만듭니다. $\varphi^{\circ}$의 홀인 주기적 연장 $F_s$는 $-\pi < x < 0$에서 $-1$, $0 < x < \pi$에서 $1$, $x = -\pi, 0, \pi$에서 $0$입니다.

[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $-\pi \le x < 0$에서 $-1$, $0 \le x < \pi$에서 $1$, $h(\pi) = -1$이므로, $F_s$와 $h$는 $[-\pi, \pi]$에서 세 점 $-\pi$, $0$, $\pi$에서만 다릅니다. [[fourier-coefficients|푸리에 계수]]의 (7)의 (ii)에 의해 $b_m(F_s) = b_m(h)$이고, (5)와 함께 쓰면
$$
\frac{2}{\pi}\int_0^{\pi}\sin(mx)\,dx = \frac{2\bigl(1 - (-1)^m\bigr)}{\pi m}
$$
입니다. 곧 홀수 $m$에서 $\frac{4}{\pi m}$, 짝수 $m$에서 $0$이고, 사인 급수의 $N$번째 부분합은 $\sum_{n=1}^{N} b_n(h)\sin(nx)$입니다.
:::

:::example[x 의 코사인 급수]
$[0, \pi]$에서 값이 $x$인 함수 $\varphi$의 짝인 주기적 연장 $F_c$는 짝함수와 홀함수의 (5)의 (i)에 의해 $[-\pi, \pi]$에서 $F_c(x) = |x|$입니다. 기본 함수의 푸리에 계수의 (3)의 함수 $g$도 $[-\pi, \pi]$에서 $|x|$인 $2\pi$-주기함수이므로, 두 함수가 $[-\pi, \pi)$에서 같다는 것과 [[periodic-function|주기함수]]의 (4)의 (ii)의 하나뿐임에 의해 $F_c = g$입니다. 따라서 (4)에 의해 $a_0(g) = \pi$이고 양의 정수 $n$에서
$$
\frac{2}{\pi}\int_0^{\pi} x\cos(nx)\,dx = \frac{2\bigl((-1)^n - 1\bigr)}{\pi n^2}
$$
입니다. 홀수 $n$에서 $-\frac{4}{\pi n^2}$, 짝수 $n$에서 $0$입니다. $\varphi(0) = 0$이지만 $\varphi(\pi) = \pi \ne 0$이므로, 이 $\varphi$의 사인 급수에서는 $\varphi^{\circ}$가 $\varphi$와 다릅니다(아래 확인 질문).
:::

## 확인 질문

:::check[x 의 사인 급수에서 b_2 는 무엇인가?]
$\varphi(x) = x$이면 $\varphi^{\circ}$는 $0 \le x < \pi$에서 $x$이고 $\varphi^{\circ}(\pi) = 0$입니다. 그 홀인 주기적 연장 $F_s$는 $-\pi < x < \pi$에서 $x$이고 $F_s(\pm\pi) = 0$이므로, 두 함수가 모두 $2\pi$-주기이고 $[-\pi, \pi)$에서 같으므로 [[periodic-function|주기함수]]의 (4)의 (ii)에 의해 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 톱니 모양 함수 $r$과 같습니다. 따라서 $b_m(F_s) = b_m(r) = \frac{2(-1)^{m+1}}{m}$이고 $b_2(F_s) = -1$입니다. (5)에 의해 이것은 $\frac{2}{\pi}\int_0^{\pi} x\sin(2x)\,dx$와 같습니다.
:::

:::check[f 가 실숫값인 홀함수이면 f̂(n) 의 실수부는 무엇인가?]
$0$입니다. $n = 0$이면 (3)에 의해 $\hat{f}(0) = 0$입니다. $n \ge 1$이면 (3)에 의해 $\hat{f}(n) = -\frac{i}{2}b_n(f)$이고, [[fourier-coefficients|푸리에 계수]]의 (4)의 (ii)에 의해 $b_n(f)$는 실수인 복소수이므로 실수부가 $0$입니다. $n \le -1$이면 $\hat{f}(n) = -\hat{f}(-n)$이므로 같습니다. 짝함수이면 (2)에 의해 $\hat{f}(n) = \hat{f}(-n)$이고 계수 (4)의 (ii)의 $\hat{f}(-n) = \overline{\hat{f}(n)}$과 함께 $\hat{f}(n)$은 실수인 복소수입니다.
:::
