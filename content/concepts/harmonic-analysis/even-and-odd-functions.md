---
title: 짝함수와 홀함수
title_en: Even and Odd Functions
aliases: [짝함수, 홀함수, 짝인 주기적 연장, 홀인 주기적 연장, even function, odd function, even periodic extension, odd periodic extension]
kind: definition
field: harmonic-analysis
msc: ["26A06", "42A99"]
level: undergrad
summary: "0 에 대해 대칭인 실수의 부분집합 S 위의 함수 f 가 모든 x 에서 f(−x) = f(x) 이면 짝함수, f(−x) = −f(x) 이면 홀함수라 한다. 합·곱·켤레와 짝홀, 짝인 부분과 홀인 부분으로의 하나뿐인 분해, 대칭 구간 위의 적분(짝이면 반쪽의 두 배, 홀이면 0), 홀인 주기함수의 0 과 반주기에서의 값, [0, π] 위의 함수의 짝인·홀인 2π-주기적 연장과 그 연속·적분을 진술한다."
requires: [recursion-theorem, continuous-implies-integrable, definition-of-pi, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, real-valued-function, interval, metric-space, riemann-integral, linearity-of-the-integral, additivity-of-the-integral, antiderivative-and-integral-of-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, continuity-of-complex-operations, integral-of-complex-valued-function, cosine-and-sine, addition-law-of-complex-exponential, trigonometric-polynomial, periodic-function, integral-of-periodic-function, integral-of-translated-and-reflected-function]
sources:
  - ref: lebl-diffyqs
    loc: "4.4절 Sine and cosine series, 4.4.1소절 Odd and even periodic functions, Exercise 4.4.1, Exercise 4.4.2 (p.218), Example 4.4.1 (pp.218–219); 4.4.2소절 Sine and cosine series (p.219); 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–202); 4.3절 More on the Fourier series, 4.3.1소절 2L-periodic functions, Example 4.3.1 (p.209); 4.4.4소절 Exercises, Exercise 4.4.6 (p.224), Exercise 4.4.11, Exercise 4.4.103 (p.225); 4.8절 D’Alembert solution of the wave equation, 4.8.2소절 D’Alembert’s formula (p.254)"
    checked: original
    note: "출처는 f(−t) = −f(t) 이면 f 가 odd, f(−t) = f(t) 이면 even 이라 하고 정의역은 말하지 않으며, cos(nt) 는 짝, sin(nt) 는 홀, t^k 는 k 가 짝수이면 짝이고 홀수이면 홀이라는 예를 든다(p.218). cos 과 sin 의 예는 (2)의 (ii)이고, t^k 의 예는 예시 'x 의 거듭제곱' 과 같은 대상이다. Exercise 4.4.1 은 두 함수의 곱의 짝홀을 묻고, 이어지는 문단은 홀함수끼리의 합은 홀, 짝함수끼리의 합은 짝이라고 적는다(p.218). (2)의 (i)이 이것들이다. 같은 문단은 어느 함수의 푸리에 급수든 홀함수(사인 항)와 짝함수(코사인 항)의 합이라고 적는다. (2)의 (iii)의 분해와 같은 발상이고, 예시 'exp(ix) 의 짝인 부분과 홀인 부분' 은 이것을 exp(ix) = cos x + i sin x 에서 보인다. 출처는 [0, L] 위의 f 에 대해 (−L, L] 위에서 F_odd(t) 를 0 ≤ t ≤ L 이면 f(t), −L < t < 0 이면 −f(−t) 로, F_even(t) 를 0 ≤ t ≤ L 이면 f(t), −L < t < 0 이면 f(−t) 로 정하고 2L-주기로 연장해 odd periodic extension, even periodic extension 이라 부르며, 'For the odd extension, we generally assume that f(0) = f(L) = 0' 이라 적고 Exercise 4.4.2 에서 F_odd 가 홀, F_even 이 짝임을 확인하게 한다(p.218). (5)와 (6)은 L = π 인 경우이다. (6)의 (i)은 f(0) = f(π) = 0 이 홀인 2π-주기함수로 연장되기 위한 필요충분조건임을 증명한다. 이 항목은 출처의 이름 F_odd, F_even 을 쓰지 않는다. Example 4.4.1 은 [0, 1] 위의 t(1 − t) 의 두 연장을 그림으로 보인다(pp.218–219). 확인 질문 'x(π − x) 의 홀인 주기적 연장은 연속인가?' 는 같은 꼴의 함수를 [0, π] 위에서 쓰고, Exercise 4.4.11 (p.225)도 [0, 2] 위의 t²(2 − t) 의 홀인 주기적 연장의 값을 F(1), F(2), F(3), F(−1) 등에서 묻는다. 그 가운데 F(2) 는 (4)의 (ii)에 의해 0 이다. 4.4.2소절은 홀함수와 짝함수의 곱이 홀이라는 것과 대칭 구간 위의 적분이 홀이면 0, 짝이면 반쪽 구간 위의 적분의 두 배라는 것으로 사인 급수와 코사인 급수의 계수를 구한다(p.219). Example 4.2.3 은 이 두 적분 사실을 'the result from calculus', 'another useful fact from calculus' 로 부르며 쓰고, 그 자리에서 홀함수와 짝함수의 정의를 다시 적고 t, sin t, t cos(nt) 가 홀이고 t sin(nt) 가 짝이라는 예를 든다(pp.201–202). (3)의 (ii)가 이 사실들이다. 확인 질문 '$\\int_{-\\pi}^{\\pi} x^2\\sin(3x)\\,dx$는 얼마인가?' 는 t cos(nt) 가 홀이라 대칭 구간 위의 적분이 0 이라는 그 예와 같은 발상이다. Exercise 4.4.6 (p.224)은 [0, π] 위의 t 의 두 연장의 푸리에 급수를 묻는다. 예시 'x 의 짝인 주기적 연장' 이 같은 함수의 짝인 연장을 다룬다. Example 4.3.1 (p.209)도 (−1, 1] 에서 |t| 인 2-주기함수, 곧 [0, 1] 위의 t 의 짝인 2-주기적 연장의 푸리에 급수를 구한다. Exercise 4.4.103 (p.225)은 [0, 1) 위의 f 의 두 연장의 평균 (F_odd + F_even)/2 의 값을 묻는데, 그 함수의 짝인 부분과 홀인 부분이 F_even/2 와 F_odd/2 이므로 (2)의 (iii)의 분해와 닿아 있다. 4.8.2소절 D’Alembert’s formula 는 홀인 2L-주기함수 F 에서 F(L − at) + F(L + at) = 0 을 이끌고 G(v + L) 이 v 의 홀함수라는 것을 쓴다(p.254). (4)의 (ii)와 같은 종류의 계산이다."
  - ref: lebl-basic-analysis
    loc: "5.3절 Fundamental theorem of calculus, 5.3.4소절 Exercises, Exercise 5.3.10 (p.206); 5.5절 Improper integrals, 5.5.2소절 Exercises, Exercise 5.5.13 (p.225)"
    checked: original
    note: "출처는 f(x) = −f(−x) 이면 odd function, f(x) = f(−x) 이면 even function 이라 하고, a > 0 이고 f 가 연속일 때 홀이면 ∫_{−a}^{a} f = 0, 짝이면 ∫_{−a}^{a} f = 2∫_0^a f 임을 보이게 한다. (3)의 (ii)는 f 의 연속 대신 [0, a] 에서 적분가능하다는 것만 가정하고, 값이 복소수인 함수에 대해서도 진술한다. Exercise 5.5.13 의 d) (p.225)도 [−1, 1] 위의 홀함수를 다루며 주요값이 0 임을 보이게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간은 [[interval]]의 것이고, 값으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $S \subseteq \mathbb{R}$이고 $f, g : S \to \mathbb{C}$일 때 $f + g$, $f - g$, $fg$, 복소수 $c$에 대한 $cf$, $\overline{f}$, $\operatorname{Re} f$, $\operatorname{Im} f$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말에서 $Z = S$로 둔 것이다. $\mathbb{R}$의 부분집합에는 보통 거리의 부분공간 거리를 준다. 실함수의 적분과 "$[a, b]$에서 적분가능"은 [[riemann-integral]]의 (4)의 것이고, 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 주기함수와 주기적 연장은 [[periodic-function]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다.

**대칭인 집합.** $S \subseteq \mathbb{R}$가 **$0$에 대해 대칭**이라는 것은 모든 $x \in S$에서 $-x \in S$일 때이다. $\mathbb{R}$와 양수 $a$에 대한 $[-a, a]$가 그렇다.

**짝함수와 홀함수.** $S$가 $0$에 대해 대칭이고 $f : S \to \mathbb{C}$가 함수라 하자. $f$가 **짝함수**(even function)라는 것은 정확히 모든 $x \in S$에서 $f(-x) = f(x)$일 때이고, **홀함수**(odd function)라는 것은 정확히 모든 $x \in S$에서 $f(-x) = -f(x)$일 때이다. 이때 $f$가 짝이다, 홀이다라고도 한다. 실함수 $u : S \to \mathbb{R}$에 대해서도 같은 조건으로 같은 말을 쓴다. $x \in S$에서의 값이 $f(-x)$인 함수 $S \to \mathbb{C}$를 $f$를 **뒤집은 함수**라 하고 $f^{\vee}$로 쓴다. 실함수 $u$에 대해서도 같은 식으로 $u^{\vee} : S \to \mathbb{R}$를 정한다.

다음이 성립한다. 아래에서 $S$는 $0$에 대해 대칭인 $\mathbb{R}$의 부분집합이고 $f, g : S \to \mathbb{C}$, $u : S \to \mathbb{R}$는 함수이다.

1. (기본)
   - (i) $f$가 짝인 것은 정확히 $f^{\vee} = f$일 때이고, 홀인 것은 정확히 $f^{\vee} = -f$일 때이다. $(f^{\vee})^{\vee} = f$이다.
   - (ii) $u$가 짝(홀)인 것은 정확히 $\iota \circ u$가 짝(홀)일 때이다. $f$가 짝(홀)인 것은 정확히 $\operatorname{Re} f$와 $\operatorname{Im} f$가 둘 다 짝(홀)일 때이다.
   - (iii) $0 \in S$이고 $f$가 홀이면 $f(0) = 0$이다. $f$가 짝이면서 홀인 것은 정확히 $f$의 모든 값이 $0$일 때이다.
2. (연산)
   - (i) $f$와 $g$가 짝이면 $f + g$, $f - g$, $cf$, $\overline{f}$, $fg$는 짝이다. $f$와 $g$가 홀이면 $f + g$, $f - g$, $cf$, $\overline{f}$는 홀이고 $fg$는 짝이다. $f$가 짝이고 $g$가 홀이면 $fg$는 홀이다. 여기서 $c$는 복소수이다. 실함수에 대해서도 같다.
   - (ii) 정수 $n$에 대하여 $x$에서의 값이 $\cos(nx)$인 함수 $\mathbb{R} \to \mathbb{R}$는 짝이고, $\sin(nx)$인 함수는 홀이다. 상수함수는 짝이다.
   - (iii) (짝인 부분과 홀인 부분) $x \in S$에서의 값이 $\frac{1}{2}(f(x) + f(-x))$인 함수는 짝이고, $\frac{1}{2}(f(x) - f(-x))$인 함수는 홀이며, 둘의 합은 $f$이다. 거꾸로 짝인 $g_1$과 홀인 $g_2$가 $f = g_1 + g_2$를 만족하면 $g_1$과 $g_2$는 각각 앞의 두 함수이다.
3. (적분) $a$를 양수라 하고 $[-a, a] \subseteq S$라 하자.
   - (i) $f$가 $[-a, a]$에서 적분가능하면 $f^{\vee}$도 $[-a, a]$에서 적분가능하고 $\int_{-a}^{a} f^{\vee} = \int_{-a}^{a} f$이다.
   - (ii) $f$가 짝이거나 홀이고 $[0, a]$에서 적분가능하면, $f$는 $[-a, 0]$과 $[-a, a]$에서 적분가능하다. $f$가 짝이면
     $$
     \begin{gathered}
     \int_{-a}^{0} f = \int_{0}^{a} f, \\
     \int_{-a}^{a} f = 2\int_{0}^{a} f
     \end{gathered}
     $$
     이고, $f$가 홀이면 $\int_{-a}^{0} f = -\int_{0}^{a} f$이고 $\int_{-a}^{a} f = 0$이다.
   - (iii) (i)과 (ii)는 실함수 $u$에 대해서도 [[riemann-integral]]의 (4)의 뜻으로 성립한다.
4. (주기함수) $p$를 양수라 하고 $f : \mathbb{R} \to \mathbb{C}$가 $p$-주기라 하자.
   - (i) $f^{\vee}$는 $p$-주기이다.
   - (ii) $f$가 홀이면 $f(0) = 0$이고 $f(p/2) = f(-p/2) = 0$이다. 특히 홀인 $2\pi$-주기함수는 $0$, $\pi$, $-\pi$에서 값이 $0$이다.
5. (짝인 주기적 연장) $g : [0, \pi] \to \mathbb{C}$를 함수라 하자.
   - (i) $[0, \pi]$의 모든 $x$에서 $F(x) = g(x)$인 짝인 $2\pi$-주기함수 $F : \mathbb{R} \to \mathbb{C}$가 정확히 하나 있다. 이 $F$를 $g$의 **짝인 주기적 연장**이라 한다. $F$는 $[-\pi, \pi]$의 모든 $x$에서 $F(x) = g(|x|)$이고, $x$에서의 값이 $g(|x|)$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장이다.
   - (ii) $g$가 연속이면 $F$는 연속이다.
   - (iii) $g$가 적분가능하면 $F$는 모든 닫힌구간에서 적분가능하고 $\int_{-\pi}^{\pi} F = 2\int_0^\pi g$이다.
6. (홀인 주기적 연장) $g : [0, \pi] \to \mathbb{C}$를 함수라 하자.
   - (i) $[0, \pi]$의 모든 $x$에서 $F(x) = g(x)$인 홀인 $2\pi$-주기함수 $F : \mathbb{R} \to \mathbb{C}$가 있는 것은 정확히 $g(0) = g(\pi) = 0$일 때이다. 그때 그런 $F$는 정확히 하나이고, 이것을 $g$의 **홀인 주기적 연장**이라 한다. $F$는 $[0, \pi]$에서 $g$와 같고 $-\pi \le x < 0$에서 $F(x) = -g(-x)$이다.
   - (ii) $g(0) = g(\pi) = 0$이고 $g$가 연속이면 $F$는 연속이다.
   - (iii) $g(0) = g(\pi) = 0$이고 $g$가 적분가능하면 $F$는 모든 닫힌구간에서 적분가능하고 $\int_{-\pi}^{\pi} F = 0$이다.
:::

:::english
Closed intervals are those of the entry on intervals, and functions defined by their values are those of item (1) of the recursion theorem. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; conjugates are those of the entry on the complex conjugate, and moduli are those of the entry on the modulus of a complex number. For $S \subseteq \mathbb{R}$ and $f, g : S \to \mathbb{C}$, the functions $f + g$, $f - g$, $fg$, $cf$ for a complex number $c$, $\overline{f}$, $\operatorname{Re} f$, $\operatorname{Im} f$ are those of the preamble of the entry on continuity of complex operations with $Z = S$. Subsets of $\mathbb{R}$ carry the subspace metric of the usual metric. Integrals of real functions and "integrable on $[a, b]$" are those of item (4) of the entry on the Riemann integral, integrals of complex-valued functions are those of the entry on integrals of complex-valued functions, and periodic functions and periodic extensions are those of the entry on periodic functions. Cosine and sine are those of the entry on cosine and sine.

**Symmetric sets.** A set $S \subseteq \mathbb{R}$ is **symmetric about $0$** if $-x \in S$ for every $x \in S$. Examples are $\mathbb{R}$ and $[-a, a]$ for a positive number $a$.

**Even and odd functions.** Let $S$ be symmetric about $0$ and let $f : S \to \mathbb{C}$ be a function. $f$ is an **even function** exactly when $f(-x) = f(x)$ for every $x \in S$, and an **odd function** exactly when $f(-x) = -f(x)$ for every $x \in S$. We then also say that $f$ is even or odd. The same words are used for a real function $u : S \to \mathbb{R}$ under the same conditions. The function $S \to \mathbb{C}$ whose value at $x \in S$ is $f(-x)$ is called the **reflection** of $f$ and written $f^{\vee}$. For a real function $u$, $u^{\vee} : S \to \mathbb{R}$ is defined in the same way.

The following hold. Below, $S$ is a subset of $\mathbb{R}$ symmetric about $0$, and $f, g : S \to \mathbb{C}$ and $u : S \to \mathbb{R}$ are functions.

1. (Basics)
   - (i) $f$ is even exactly when $f^{\vee} = f$, and odd exactly when $f^{\vee} = -f$. Also $(f^{\vee})^{\vee} = f$.
   - (ii) $u$ is even (odd) exactly when $\iota \circ u$ is even (odd). $f$ is even (odd) exactly when $\operatorname{Re} f$ and $\operatorname{Im} f$ are both even (odd).
   - (iii) If $0 \in S$ and $f$ is odd, then $f(0) = 0$. $f$ is both even and odd exactly when all values of $f$ are $0$.
2. (Operations)
   - (i) If $f$ and $g$ are even, then $f + g$, $f - g$, $cf$, $\overline{f}$, $fg$ are even. If $f$ and $g$ are odd, then $f + g$, $f - g$, $cf$, $\overline{f}$ are odd and $fg$ is even. If $f$ is even and $g$ is odd, then $fg$ is odd. Here $c$ is a complex number. The same holds for real functions.
   - (ii) For an integer $n$, the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\cos(nx)$ is even, and the one whose value is $\sin(nx)$ is odd. Constant functions are even.
   - (iii) (Even part and odd part) The function whose value at $x \in S$ is $\frac{1}{2}(f(x) + f(-x))$ is even, the function whose value is $\frac{1}{2}(f(x) - f(-x))$ is odd, and their sum is $f$. Conversely, if an even $g_1$ and an odd $g_2$ satisfy $f = g_1 + g_2$, then $g_1$ and $g_2$ are these two functions, respectively.
3. (Integrals) Let $a$ be a positive number with $[-a, a] \subseteq S$.
   - (i) If $f$ is integrable on $[-a, a]$, then $f^{\vee}$ is integrable on $[-a, a]$ and $\int_{-a}^{a} f^{\vee} = \int_{-a}^{a} f$.
   - (ii) If $f$ is even or odd and integrable on $[0, a]$, then $f$ is integrable on $[-a, 0]$ and on $[-a, a]$. If $f$ is even, then
     $$
     \begin{gathered}
     \int_{-a}^{0} f = \int_{0}^{a} f, \\
     \int_{-a}^{a} f = 2\int_{0}^{a} f,
     \end{gathered}
     $$
     and if $f$ is odd, then $\int_{-a}^{0} f = -\int_{0}^{a} f$ and $\int_{-a}^{a} f = 0$.
   - (iii) (i) and (ii) also hold for a real function $u$, in the sense of item (4) of the entry on the Riemann integral.
4. (Periodic functions) Let $p$ be a positive number and let $f : \mathbb{R} \to \mathbb{C}$ be $p$-periodic.
   - (i) $f^{\vee}$ is $p$-periodic.
   - (ii) If $f$ is odd, then $f(0) = 0$ and $f(p/2) = f(-p/2) = 0$. In particular, an odd $2\pi$-periodic function has value $0$ at $0$, $\pi$, and $-\pi$.
5. (Even periodic extension) Let $g : [0, \pi] \to \mathbb{C}$ be a function.
   - (i) There is exactly one even $2\pi$-periodic function $F : \mathbb{R} \to \mathbb{C}$ with $F(x) = g(x)$ for every $x$ in $[0, \pi]$. This $F$ is called the **even periodic extension** of $g$. It satisfies $F(x) = g(|x|)$ for every $x$ in $[-\pi, \pi]$, and it is the $2\pi$-periodic extension of the function $[-\pi, \pi] \to \mathbb{C}$ whose value at $x$ is $g(|x|)$.
   - (ii) If $g$ is continuous, then $F$ is continuous.
   - (iii) If $g$ is integrable, then $F$ is integrable on every closed interval and $\int_{-\pi}^{\pi} F = 2\int_0^\pi g$.
6. (Odd periodic extension) Let $g : [0, \pi] \to \mathbb{C}$ be a function.
   - (i) There is an odd $2\pi$-periodic function $F : \mathbb{R} \to \mathbb{C}$ with $F(x) = g(x)$ for every $x$ in $[0, \pi]$ exactly when $g(0) = g(\pi) = 0$. In that case there is exactly one such $F$, called the **odd periodic extension** of $g$. It agrees with $g$ on $[0, \pi]$ and satisfies $F(x) = -g(-x)$ for $-\pi \le x < 0$.
   - (ii) If $g(0) = g(\pi) = 0$ and $g$ is continuous, then $F$ is continuous.
   - (iii) If $g(0) = g(\pi) = 0$ and $g$ is integrable, then $F$ is integrable on every closed interval and $\int_{-\pi}^{\pi} F = 0$.
:::

## 직관

짝함수의 그래프는 세로축에 대해 좌우가 같고, 홀함수의 그래프는 원점에 대해 점대칭입니다. 정의역이 $0$에 대해 대칭이어야 $f(-x)$를 말할 수 있으므로 그런 집합 $S$ 위에서만 정의했습니다. 짝홀의 곱셈 규칙 (2)의 (i)은 부호 $+1$, $-1$의 곱과 같습니다. 짝을 $+1$, 홀을 $-1$로 보면 홀과 홀의 곱은 $(-1)(-1) = +1$이라 짝입니다. 다만 합에는 이런 규칙이 없습니다. 짝함수와 홀함수의 합은 (2)의 (iii)대로 아무 함수나 될 수 있습니다.

(3)의 적분은 그림으로 보면 분명합니다. 짝함수는 $[-a, 0]$ 쪽 넓이가 $[0, a]$ 쪽과 같고, 홀함수는 부호만 반대라 합이 $0$입니다. 증명은 $[-a, 0]$ 위의 함수를 $[0, a]$ 위의 함수를 뒤집은 것으로 보는 것입니다. 연속을 가정하지 않고 $[0, a]$에서의 적분가능성만으로 충분합니다.

(5)와 (6)은 $[0, \pi]$에서만 주어진 함수를 짝이나 홀이 되게 $[-\pi, \pi]$로 넓히고 다시 $2\pi$-주기로 넓히는 것입니다. 짝인 쪽은 늘 됩니다. 홀인 쪽은 (4)의 (ii)에 의해 홀인 $2\pi$-주기함수가 $0$과 $\pi$에서 $0$이어야 하므로, $g(0) = g(\pi) = 0$이 아니면 어떻게 해도 안 됩니다. 이 조건이 있으면 연장이 하나뿐이고, $g$가 연속이면 연장도 연속입니다.

## 증명

:::idea
(1)–(2)는 정의를 점마다 확인하는 것이다. (3)은 $[-a, 0]$ 위의 $f$를 $[0, a]$ 위의 $f$를 뒤집은 함수(또는 그것의 $-1$배)로 보고 뒤집기의 적분과 구간 덧셈을 쓴다. (5)와 (6)은 $[-\pi, \pi]$ 위의 함수를 먼저 만들고 그 주기적 연장이 짝이나 홀임을, 아무 실수를 한 주기 안으로 옮겨 확인한다.
:::

:::hint
(5)와 (6)에서 실수 $x$를 $y = x - 2\pi k \in [-\pi, \pi)$로 옮기면 $-y \in (-\pi, \pi]$도 $[-\pi, \pi]$ 안에 있습니다. 그러면 $F(x)$와 $F(-x)$가 모두 $[-\pi, \pi]$ 위의 값 $F(y)$, $F(-y)$로 바뀌므로, 그 위에서만 짝홀을 확인하면 됩니다.
:::

:::proof
"주기 (n)"은 [[periodic-function]]의 번호이다.

**1의 증명.** (i) 두 함수의 같음은 모든 점에서 값이 같다는 것이므로 처음 두 문장은 정의 그대로이다. $(f^{\vee})^{\vee}(x) = f^{\vee}(-x) = f(-(-x)) = f(x)$이다.

(ii) [[complex-field]]의 (2)에 의해 $\iota$는 단사이고 $\iota(-y) = -\iota(y)$이므로, $u(-x) = \pm u(x)$인 것은 정확히 $\iota(u(-x)) = \pm\iota(u(x))$일 때이다. [[complex-field]]의 (4)에 의해 두 복소수가 같은 것은 정확히 실수부와 허수부가 각각 같을 때이고, [[complex-field]]의 (1)에 의해 $\operatorname{Re}(-z) = -\operatorname{Re} z$, $\operatorname{Im}(-z) = -\operatorname{Im} z$이므로 $f(-x) = \pm f(x)$인 것은 정확히 $\operatorname{Re} f(-x) = \pm\operatorname{Re} f(x)$이고 $\operatorname{Im} f(-x) = \pm\operatorname{Im} f(x)$일 때이다.

(iii) $f$가 홀이면 $f(0) = f(-0) = -f(0)$이므로 $2f(0) = 0$이고 $f(0) = 0$이다. $f$가 짝이면서 홀이면 모든 $x$에서 $f(x) = f(-x) = -f(x)$이므로 같은 이유로 $f(x) = 0$이다. 모든 값이 $0$인 함수는 $0 = -0$이므로 짝이면서 홀이다.

**2의 증명.** (i) $x \in S$에서 $(f + g)(-x) = f(-x) + g(-x)$이고, 곱과 상수배도 같다. 켤레는 [[complex-conjugate]]의 (2)의 $\overline{-z} = -\overline{z}$에 의해 $\overline{f(-x)} = \pm\overline{f(x)}$이다. 곱은 $f(-x)g(-x) = (\varepsilon_1 f(x))(\varepsilon_2 g(x)) = \varepsilon_1\varepsilon_2\,f(x)g(x)$에서 나온다. 여기서 $\varepsilon_1$, $\varepsilon_2$는 각각 $1$이거나 $-1$이고, $(-1)(-1) = 1$이다. 실함수는 실수의 계산으로 같다.

(ii) [[cosine-and-sine|코사인과 사인]]의 (3)에 의해 $\cos(n(-x)) = \cos(-(nx)) = \cos(nx)$이고 $\sin(n(-x)) = -\sin(nx)$이다. 상수함수는 모든 점에서 값이 같다.

(iii) 앞의 두 함수를 $h_1$, $h_2$라 하면 $h_1(-x) = \frac{1}{2}(f(-x) + f(x)) = h_1(x)$이고 $h_2(-x) = \frac{1}{2}(f(-x) - f(x)) = -h_2(x)$이며 $h_1(x) + h_2(x) = f(x)$이다. $f = g_1 + g_2$이면 $f(-x) = g_1(x) - g_2(x)$이므로, $f(x)$와 더하고 빼서 $2$로 나누면 $g_1(x) = h_1(x)$, $g_2(x) = h_2(x)$이다.

**3의 증명.** (i) $[-a, a]$로의 제한 $f|_{[-a, a]}$는 적분가능하다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (3)을 그 항목의 $a$, $b$를 $-a$, $a$로 두고 쓰면, 이 제한을 뒤집은 함수 $[-a, a] \to \mathbb{C}$는 적분가능하고 적분이 같다. 그 함수는 $f^{\vee}|_{[-a, a]}$이다. 실함수는 같은 항목의 (2)로 같다.

(ii) 먼저 실함수 $u$가 짝이거나 홀이고 $[0, a]$에서 적분가능하다고 하자. $v = u|_{[0, a]}$로 두면, 같은 항목의 (2)에 의해 $x \in [-a, 0]$에서의 값이 $v(-x)$인 함수 $w : [-a, 0] \to \mathbb{R}$는 적분가능하고 $\int_{-a}^{0} w = \int_0^a u$이다. $x \in [-a, 0]$이면 $-x \in [0, a]$이므로 $w(x) = u(-x)$이고, 이것은 $u$가 짝이면 $u(x)$, 홀이면 $-u(x)$이다. 따라서 $u|_{[-a, 0]}$은 $w$이거나 $(-1)w$이고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 적분가능하며 $\int_{-a}^{0} u$는 $\int_0^a u$이거나 $-\int_0^a u$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)에 의해 $u$는 $[-a, a]$에서 적분가능하고 $\int_{-a}^{a} u = \int_{-a}^{0} u + \int_0^a u$이므로, 짝이면 $2\int_0^a u$, 홀이면 $0$이다.

복소수값 $f$이면, (1)의 (ii)에 의해 $\operatorname{Re} f$와 $\operatorname{Im} f$는 $f$와 같은 쪽(짝 또는 홀)이고, [[integral-of-complex-valued-function]]의 "더 큰 정의역"에 의해 둘 다 $[0, a]$에서 적분가능하다. 앞의 결과를 둘에 쓰면 둘 다 $[-a, 0]$과 $[-a, a]$에서 적분가능하므로 $f$도 그렇고, 적분은 $\int f = \int \operatorname{Re} f + (\int \operatorname{Im} f) i$에 앞의 등식을 넣으면 진술의 꼴이 된다.

(iii)은 위의 증명에 들어 있다.

**4의 증명.** (i)은 주기 (3)이다. (ii) $f(0) = 0$은 (1)의 (iii)이다. 주기의 정의에 의해 $f(p/2) = f(-p/2 + p) = f(-p/2)$이고, $f$가 홀이므로 $f(-p/2) = -f(p/2)$이다. 따라서 $f(p/2) = -f(p/2)$이고 $f(p/2) = 0$, $f(-p/2) = 0$이다. $p = 2\pi$이면 $p/2 = \pi$이다.

**5의 증명.** (i) $x \in [-\pi, \pi]$이면 [[absolute-value]]의 (1)에 의해 $|x| \in [0, \pi]$이므로 $E(x) = g(|x|)$로 정한 함수 $E : [-\pi, \pi] \to \mathbb{C}$가 있다. $E(-\pi) = g(\pi) = E(\pi)$이므로, 주기 (4)의 (iii)을 $a = -\pi$, $p = 2\pi$에 쓰면 $E$의 $2\pi$-주기적 연장 $F$는 $[-\pi, \pi]$의 모든 점에서 $E$와 같다. 특히 $[0, \pi]$에서 $F(x) = g(x)$이다.

$F$가 짝인 것을 보이자. 실수 $x$에 대하여 주기 (4)의 (i)로 $-\pi + 2\pi k \le x < \pi + 2\pi k$인 정수 $k$를 잡고 $y = x - 2\pi k$로 두면 $-\pi \le y < \pi$이고 $-\pi < -y \le \pi$이다. 주기 (2)에 의해 $F(x) = F(y)$이고 $F(-x) = F(-y - 2\pi k) = F(-y)$이다. [[absolute-value]]의 (3)에 의해 $|-y| = |y|$이므로 $F(-y) = E(-y) = g(|y|) = E(y) = F(y)$이고, 따라서 $F(-x) = F(x)$이다.

하나뿐인 것을 보이자. $H$가 짝인 $2\pi$-주기함수이고 $[0, \pi]$에서 $g$와 같으면, $-\pi \le x < 0$에서 $H(x) = H(-x) = g(-x) = g(|x|) = E(x)$이다. 따라서 $H$와 $F$는 둘 다 $[-\pi, \pi)$에서 $E$와 같은 $2\pi$-주기함수이고, 주기 (4)의 (ii)의 "정확히 하나"에 의해 $H = F$이다.

(ii) $E$가 연속임을 보이면 주기 (5)에 의해 $F$가 연속이다. $x_0 \in [-\pi, \pi]$와 양수 $\varepsilon$을 잡는다. $g$가 $|x_0|$에서 연속이므로 [[continuity-of-complex-operations]]의 (6)의 (i)에 의해 양수 $\delta$가 있어 $s \in [0, \pi]$이고 $|s - |x_0|| < \delta$이면 $|g(s) - g(|x_0|)| < \varepsilon$이다. $x \in [-\pi, \pi]$이고 $|x - x_0| < \delta$이면 [[triangle-inequality|삼각부등식]]의 (2)에 의해 $\bigl||x| - |x_0|\bigr| \le |x - x_0| < \delta$이므로 $|E(x) - E(x_0)| < \varepsilon$이다. 같은 번호에 의해 $E$는 $x_0$에서 연속이다.

(iii) $F|_{[0, \pi]} = g$가 적분가능하므로 $F$는 $[0, \pi]$에서 적분가능하다. $F$는 짝이고 $\mathbb{R}$는 $0$에 대해 대칭이므로 (3)의 (ii)를 $a = \pi$에 쓰면 $F$는 $[-\pi, \pi]$에서 적분가능하고 $\int_{-\pi}^{\pi} F = 2\int_0^\pi g$이다. [[integral-of-periodic-function|주기함수의 적분]]의 (1)에 의해 $F$는 모든 닫힌구간에서 적분가능하다.

**6의 증명.** (i) 그런 $F$가 있으면 (4)의 (ii)에 의해 $g(0) = F(0) = 0$이고 $g(\pi) = F(\pi) = 0$이다. 거꾸로 $g(0) = g(\pi) = 0$이라 하자. $0 \le x \le \pi$이면 $O(x) = g(x)$, $-\pi \le x < 0$이면 $O(x) = -g(-x)$로 정한 함수 $O : [-\pi, \pi] \to \mathbb{C}$가 있다. $O(-\pi) = -g(\pi) = 0 = g(\pi) = O(\pi)$이므로, 주기 (4)의 (iii)에 의해 $O$의 $2\pi$-주기적 연장 $F$는 $[-\pi, \pi]$의 모든 점에서 $O$와 같다.

$[-\pi, \pi]$의 모든 $y$에서 $O(-y) = -O(y)$이다. $0 < y \le \pi$이면 $O(-y) = -g(y) = -O(y)$이고, $-\pi \le y < 0$이면 $O(-y) = g(-y)$, $O(y) = -g(-y)$이며, $y = 0$이면 $O(0) = g(0) = 0 = -O(0)$이다. 이제 실수 $x$에 대하여 5의 증명과 같이 $y = x - 2\pi k \in [-\pi, \pi)$를 잡으면 $-y \in (-\pi, \pi]$이고, 주기 (2)에 의해 $F(-x) = F(-y) = O(-y) = -O(y) = -F(y) = -F(x)$이다. 따라서 $F$는 홀이다.

$H$가 홀인 $2\pi$-주기함수이고 $[0, \pi]$에서 $g$와 같으면, $-\pi \le x < 0$에서 $H(x) = -H(-x) = -g(-x) = O(x)$이다. 따라서 $H$와 $F$는 둘 다 $[-\pi, \pi)$에서 $O$와 같고, 주기 (4)의 (ii)에 의해 $H = F$이다.

(ii) $O$가 연속임을 보이면 주기 (5)에 의해 $F$가 연속이다. $x_0 \in [-\pi, \pi]$와 양수 $\varepsilon$을 잡고 [[continuity-of-complex-operations]]의 (6)의 (i)을 쓴다. $x_0 > 0$이면 $g$의 $x_0$에서의 연속으로 얻은 $\delta$를 $x_0$ 이하로 줄여 두면, $|x - x_0| < \delta$인 $x \in [-\pi, \pi]$는 $x > 0$이라 $O(x) = g(x)$이므로 $|O(x) - O(x_0)| < \varepsilon$이다. $x_0 < 0$이면 $g$의 $-x_0$에서의 연속으로 얻은 $\delta$를 $-x_0$ 이하로 줄여 두면, $|x - x_0| < \delta$인 $x$는 $x < 0$이고 $|(-x) - (-x_0)| = |x - x_0| < \delta$이므로 $|O(x) - O(x_0)| = |g(-x_0) - g(-x)| < \varepsilon$이다. $x_0 = 0$이면 $g(0) = 0$과 $g$의 $0$에서의 연속에서 양수 $\delta$가 있어 $s \in [0, \pi]$이고 $s < \delta$이면 $|g(s)| < \varepsilon$이다. $|x| < \delta$인 $x \in [-\pi, \pi]$에서는 $x \ge 0$이면 $|O(x)| = |g(x)|$이고 $x < 0$이면 $|O(x)| = |-g(-x)| = |g(-x)|$이므로([[modulus-of-complex-number]]의 (2)) $|O(x) - O(0)| = |g(|x|)| < \varepsilon$이다.

(iii) 5의 (iii)과 같이 $F$는 $[0, \pi]$에서 적분가능하고 홀이므로, (3)의 (ii)에 의해 $\int_{-\pi}^{\pi} F = 0$이고, [[integral-of-periodic-function]]의 (1)에 의해 모든 닫힌구간에서 적분가능하다.
:::

## 예시와 반례

:::example[x 의 거듭제곱]
$x$에서의 값이 $x$인 함수 $\mathbb{R} \to \mathbb{R}$는 홀입니다. (2)의 (i)에 의해 $x^2 = x \cdot x$는 홀과 홀의 곱이라 짝이고, $x^3 = x^2 \cdot x$는 짝과 홀의 곱이라 홀입니다. 같은 식으로 $x^k$는 $k$가 짝수이면 짝, 홀수이면 홀입니다.

(3)의 (ii)에 의해 $\int_{-1}^{1} x^3\,dx = 0$이고, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 $\int_0^1 x^2\,dx = 1/3$이므로 $\int_{-1}^{1} x^2\,dx = 2/3$입니다.
:::

:::example[exp(ix) 의 짝인 부분과 홀인 부분]
$f(x) = \exp(ix)$인 $f : \mathbb{R} \to \mathbb{C}$는 짝도 홀도 아닙니다. $f(0) = 1 \ne 0$이므로 (1)의 (iii)에 의해 홀이 아니고, [[definition-of-pi|원주율]]의 (3)의 (ii)에 의해 $f(\pi/2) = i$이며 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $f(-\pi/2) = \overline{i} = -i \ne i$이므로 짝도 아닙니다. (2)의 (iii)의 두 부분은
$$
\begin{aligned}
\tfrac{1}{2}(\exp(ix) + \exp(-ix)) &= \cos x, \\
\tfrac{1}{2}(\exp(ix) - \exp(-ix)) &= i\sin x
\end{aligned}
$$
입니다([[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)). 곧 오일러 공식 $\exp(ix) = \cos x + i\sin x$가 $\exp(ix)$를 짝인 부분과 홀인 부분으로 나눈 것이고, (2)의 (iii)에 의해 이렇게 나누는 방법은 하나뿐입니다.
:::

:::example[x 의 짝인 주기적 연장]
$g(x) = x$인 $g : [0, \pi] \to \mathbb{C}$(실수 $x$를 $\iota$로 옮긴 값)의 짝인 주기적 연장 $F$는 $[-\pi, \pi]$에서 $F(x) = |x|$입니다. $g$가 연속이므로 (5)의 (ii)에 의해 $F$는 연속이고, (5)의 (iii)과 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $\int_{-\pi}^{\pi} F = 2\int_0^\pi x\,dx = 2 \cdot \pi^2/2 = \pi^2$입니다(복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)로 실함수의 적분과 같습니다). 반면 $g(\pi) = \pi \ne 0$이므로 (6)의 (i)에 의해 $g$에는 홀인 주기적 연장이 없습니다.
:::

:::counterexample[끝값이 0 이 아닌 함수를 홀이 되게 넓히기]
$g$를 $[0, \pi]$ 위의 값이 $1$인 상수함수라 합시다. $[-\pi, \pi]$에서 $x \ge 0$이면 $1$, $x < 0$이면 $-1$로 넓힌 함수는 $x \ne 0$에서는 $f(-x) = -f(x)$를 만족하지만 $x = 0$에서 $f(0) = 1 \ne -1 = -f(0)$이라 홀이 아닙니다. $0$에서의 값을 바꾸면 $[0, \pi]$에서 $g$와 달라집니다. 게다가 이 함수는 $\pi$에서 $1$, $-\pi$에서 $-1$이라, $[-\pi, \pi]$에서 이 함수와 같은 $2\pi$-주기함수도 없습니다. (6)의 (i)이 말하듯 $g(0) \ne 0$이거나 $g(\pi) \ne 0$이면 $[0, \pi]$에서 $g$와 같은 홀인 $2\pi$-주기함수는 없습니다.
:::

## 확인 질문

:::check[$\int_{-\pi}^{\pi} x^2\sin(3x)\,dx$는 얼마인가?]
$x$는 홀이므로 (2)의 (i)에 의해 $x^2 = x \cdot x$는 짝이고, $\sin(3x)$는 (2)의 (ii)에 의해 홀이므로 같은 번호에 의해 곱은 홀입니다. 곱은 $[0, \pi]$에서 연속이라 적분가능하므로([[continuous-implies-integrable|연속함수는 적분가능하다]]) (3)의 (ii)와 (iii)에 의해 적분은 $0$입니다.
:::

:::check[x(π − x) 의 홀인 주기적 연장은 연속인가?]
$g(x) = x(\pi - x)$는 $g(0) = 0$, $g(\pi) = 0$이고 연속이므로, (6)의 (i)에 의해 홀인 주기적 연장 $F$가 있고 (6)의 (ii)에 의해 연속입니다. 값을 보면 $F(-\pi/2) = -g(\pi/2) = -\pi^2/4$이고, 주기에 의해 $F(3\pi/2) = F(-\pi/2) = -\pi^2/4$입니다.
:::
