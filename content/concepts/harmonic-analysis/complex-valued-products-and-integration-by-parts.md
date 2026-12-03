---
title: 복소수값 함수의 곱과 부분적분
title_en: Products of Complex-Valued Functions and Integration by Parts
aliases: [복소숫값 함수의 곱과 부분적분, 복소수값 함수의 곱의 적분가능성, 복소수값 함수의 부분적분, product of complex-valued integrable functions, integration by parts for complex-valued functions]
kind: theorem
field: harmonic-analysis
msc: ["26A42", "42A99"]
level: undergrad
summary: "적분가능한 복소수값 함수 둘의 곱과, 한쪽에 켤레를 취한 곱, 절댓값의 제곱은 적분가능하다. 한 주기에서 적분가능한 주기함수끼리의 곱도 모든 닫힌구간에서 적분가능하다. 연속미분가능한 복소수값 함수 둘에 대하여 부분적분 공식이 성립한다."
requires: [interval, derivative, cosine-and-sine, periodicity-of-trigonometric-functions, antiderivative-and-integral-of-power, real-number-arithmetic, real-valued-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, continuity-of-complex-operations, product-is-integrable, linearity-of-the-integral, riemann-integral, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, periodic-function, integral-of-periodic-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.1.3소절 Complex-valued functions (p.142); 11.8.3소절 Orthonormal systems (p.197); 10.5.2소절 Integration over Jordan measurable sets (p.125)"
    checked: original
    note: "11.1.3소절(p.142)은 f = u + iv 로 쓰고 u, v 가 리만 적분가능할 때 f 가 리만 적분가능하다고 정의한다. 11.8.3소절(p.197)은 [a, b] 위의 리만 적분가능한 복소수값 함수 f, g 에 대하여 ⟨f, g⟩ := ∫_a^b f(x)g(x)‾ dx(g(x)‾ 는 g(x) 의 켤레) 와 ‖f‖₂² := ⟨f, f⟩ = ∫_a^b |f(x)|² dx 를 정의한다. 10.5.2소절(p.125)은 다변수 적분의 맥락에서 'the product of Riemann integrable functions is Riemann integrable' 이라고 적는다. 이 항목의 (1)과 (2)는 이것을 [a, b] 위의 복소수값 함수에 대해 실수부와 허수부로 증명한다."
  - ref: lebl-basic-analysis
    loc: "5.3.4소절 Exercises, Exercise 5.3.5 (p.205)"
    checked: original
    note: "Exercise 5.3.5 는 [a, b] 위의 연속미분가능한 실함수 F, G 에 대하여 부분적분 ∫_a^b F(x)G′(x)dx = F(b)G(b) − F(a)G(a) − ∫_a^b F′(x)G(x)dx 를 증명하게 한다. (5)는 같은 식을 연속미분가능한 복소수값 함수에 대해 진술하고 증명한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 함수 $g, h : S \to \mathbb{C}$($S \subseteq \mathbb{R}$)에 대한 $\operatorname{Re} g$, $\operatorname{Im} g$, $|g|$, $gh$, $\overline{g}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. 복소수값 함수의 적분가능, 적분, 더 큰 정의역의 함수의 적분과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, 미분가능, 도함수 $g'$, 연속미분가능은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 주기와 주기함수는 [[periodic-function]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이다.

1. (곱) $g, h : [a, b] \to \mathbb{C}$가 적분가능하면 $gh$는 적분가능하다. 모든 $x \in [a, b]$에서
   $$
   \begin{aligned}
   \operatorname{Re}(gh)(x) &= \operatorname{Re} g(x) \operatorname{Re} h(x) \\
   &\quad - \operatorname{Im} g(x) \operatorname{Im} h(x), \\
   \operatorname{Im}(gh)(x) &= \operatorname{Re} g(x) \operatorname{Im} h(x) \\
   &\quad + \operatorname{Im} g(x) \operatorname{Re} h(x)
   \end{aligned}
   $$
   이다.
2. (켤레와 절댓값의 제곱) $g, h : [a, b] \to \mathbb{C}$가 적분가능하면 $\overline{g}$, $g\overline{h}$, $\overline{g}h$는 적분가능하고
   $$
   \int_a^b \overline{g}h = \overline{\int_a^b g\overline{h}}
   $$
   이다. 또 $x$에서의 값이 $|g(x)|^2$인 실함수 $[a, b] \to \mathbb{R}$는 적분가능하고, 모든 $x$에서 $g(x)\overline{g(x)} = |g(x)|^2$이므로
   $$
   \int_a^b g\overline{g} = \int_a^b |g(x)|^2\,dx
   $$
   이다. 오른쪽은 실함수의 적분을 [[complex-field]]의 (3)의 약속대로 복소수로 읽은 것이다.
3. (실함수와의 곱) $u : [a, b] \to \mathbb{R}$와 $g : [a, b] \to \mathbb{C}$가 적분가능하면, $x$에서의 값이 $u(x)g(x)$인 함수 $[a, b] \to \mathbb{C}$, 곧 $(\iota \circ u)g$는 적분가능하다.
4. (더 큰 정의역과 주기함수)
   - (i) $[a, b] \subseteq S \subseteq \mathbb{R}$이고 $g, h : S \to \mathbb{C}$가 $[a, b]$에서 적분가능하면 $gh$, $\overline{g}$, $g\overline{h}$, $\overline{g}h$는 $[a, b]$에서 적분가능하고, (2)의 두 등식이 $g$, $h$를 $[a, b]$로 제한한 것에 대하여 성립한다.
   - (ii) $p$가 양의 실수이고 $f, g : \mathbb{R} \to \mathbb{C}$가 $p$-주기이며, 실수 $a_0$에 대하여 $[a_0, a_0 + p]$에서 적분가능하면, $fg$, $\overline{f}$, $f\overline{g}$와 $x$에서의 값이 $|f(x)|^2$인 함수 $\mathbb{R} \to \mathbb{R}$는 $p$-주기이고 모든 닫힌구간에서 적분가능하다.
5. (부분적분) $G, H : [a, b] \to \mathbb{C}$가 연속미분가능하면 $GH'$과 $G'H$는 연속이고 적분가능하며
   $$
   \begin{aligned}
   &\int_a^b G H' \\
   &\quad = G(b)H(b) - G(a)H(a) \\
   &\qquad - \int_a^b G' H
   \end{aligned}
   $$
   이다. $I$가 구간이고 $G, H : I \to \mathbb{C}$가 연속미분가능하며 $a, b \in I$이면, 같은 식이 $G$, $H$를 $[a, b]$로 제한한 것에 대하여 성립한다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; the conjugate and the modulus are those of the corresponding entries. For functions $g, h : S \to \mathbb{C}$ ($S \subseteq \mathbb{R}$), $\operatorname{Re} g$, $\operatorname{Im} g$, $|g|$, $gh$, $\overline{g}$ are those of the preamble of the entry on continuity of complex operations. Integrability and integrals of complex-valued functions, integrals of functions with larger domains, and the convention on the variable of integration are those of the entry on the integral of a complex-valued function; differentiability, the derivative $g'$, and continuous differentiability are those of the entry on derivatives of complex-valued functions of a real variable. Periods and periodic functions are those of the entry on periodic functions. Below, $a$, $b$ are real numbers with $a < b$.

1. (Products) If $g, h : [a, b] \to \mathbb{C}$ are integrable, then $gh$ is integrable. For every $x \in [a, b]$,
   $$
   \begin{aligned}
   \operatorname{Re}(gh)(x) &= \operatorname{Re} g(x) \operatorname{Re} h(x) \\
   &\quad - \operatorname{Im} g(x) \operatorname{Im} h(x), \\
   \operatorname{Im}(gh)(x) &= \operatorname{Re} g(x) \operatorname{Im} h(x) \\
   &\quad + \operatorname{Im} g(x) \operatorname{Re} h(x).
   \end{aligned}
   $$
2. (Conjugates and squared modulus) If $g, h : [a, b] \to \mathbb{C}$ are integrable, then $\overline{g}$, $g\overline{h}$, $\overline{g}h$ are integrable and
   $$
   \int_a^b \overline{g}h = \overline{\int_a^b g\overline{h}}.
   $$
   Moreover, the real-valued function $[a, b] \to \mathbb{R}$ whose value at $x$ is $|g(x)|^2$ is integrable, and since $g(x)\overline{g(x)} = |g(x)|^2$ for every $x$,
   $$
   \int_a^b g\overline{g} = \int_a^b |g(x)|^2\,dx.
   $$
   The right-hand side is the integral of a real-valued function read as a complex number by the convention of item (3) of the entry on the complex field.
3. (Products with real-valued functions) If $u : [a, b] \to \mathbb{R}$ and $g : [a, b] \to \mathbb{C}$ are integrable, then the function $[a, b] \to \mathbb{C}$ whose value at $x$ is $u(x)g(x)$, that is $(\iota \circ u)g$, is integrable.
4. (Larger domains and periodic functions)
   - (i) If $[a, b] \subseteq S \subseteq \mathbb{R}$ and $g, h : S \to \mathbb{C}$ are integrable on $[a, b]$, then $gh$, $\overline{g}$, $g\overline{h}$, $\overline{g}h$ are integrable on $[a, b]$, and the two equalities of (2) hold for the restrictions of $g$, $h$ to $[a, b]$.
   - (ii) If $p$ is a positive real number and $f, g : \mathbb{R} \to \mathbb{C}$ are $p$-periodic and integrable on $[a_0, a_0 + p]$ for a real number $a_0$, then $fg$, $\overline{f}$, $f\overline{g}$, and the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $|f(x)|^2$ are $p$-periodic and integrable on every closed interval.
5. (Integration by parts) If $G, H : [a, b] \to \mathbb{C}$ are continuously differentiable, then $GH'$ and $G'H$ are continuous and integrable, and
   $$
   \begin{aligned}
   &\int_a^b G H' \\
   &\quad = G(b)H(b) - G(a)H(a) \\
   &\qquad - \int_a^b G' H.
   \end{aligned}
   $$
   If $I$ is an interval, $G, H : I \to \mathbb{C}$ are continuously differentiable, and $a, b \in I$, then the same formula holds for the restrictions of $G$, $H$ to $[a, b]$.
:::

## 직관

복소수값 함수의 적분은 실수부와 허수부의 적분 두 개로 정했으므로, 복소수값 함수에 대한 사실은 대개 실함수의 사실 두세 개로 돌아갑니다. 곱 $gh$의 실수부는 $\operatorname{Re} g \operatorname{Re} h - \operatorname{Im} g \operatorname{Im} h$이므로 실함수의 곱 두 개의 차이고, 실함수의 곱은 적분가능하다는 것을 이미 알고 있습니다. 이것이 (1)입니다.

푸리에 급수에서 가장 자주 적분하는 것은 $f(x)$와 $\overline{\exp(inx)}$의 곱, 그리고 $|f(x)|^2$입니다. (2)는 이런 곱이 언제나 적분가능하다는 것과, 켤레를 어느 쪽에 붙이는지에 따라 적분이 켤레만큼 달라진다는 것을 말합니다. $g = h$이면 $\int g\overline{g}$는 $0$ 이상인 실수의 적분이므로 실수입니다.

부분적분 (5)는 곱의 법칙 $(GH)' = G'H + GH'$을 적분한 것입니다. 실함수의 부분적분과 모양이 같지만, 증명에서 평균값 정리를 쓰지 않고 기본정리의 복소수값판을 바로 쓰므로 복소수값 함수에서도 그대로 됩니다.

## 증명

:::idea
(1)–(4)는 실수부와 허수부로 나누어 실함수의 곱의 적분가능성과 선형성을 쓴다. (5)는 곱의 법칙을 적분하고 미적분학의 기본정리를 쓴다.
:::

:::hint
(2)에서 $\overline{g}h$는 $g\overline{h}$의 켤레입니다. 켤레를 취하는 것은 적분과 바꿀 수 있습니다.
:::

:::proof
"적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "미분 (n)"은 [[derivative-of-complex-valued-function]]의 번호이다.

**1의 증명.** 모든 $x \in [a, b]$에서 $(gh)(x) = g(x)h(x)$이므로 [[complex-number]]의 (2)의 곱의 실수부와 허수부의 식에서 진술의 두 등식이 나온다. 따라서 [[real-valued-function]]의 (2)와 (4)에 의해
$$
\begin{aligned}
\operatorname{Re}(gh) &= (\operatorname{Re} g)(\operatorname{Re} h) \\
&\quad - (\operatorname{Im} g)(\operatorname{Im} h), \\
\operatorname{Im}(gh) &= (\operatorname{Re} g)(\operatorname{Im} h) \\
&\quad + (\operatorname{Im} g)(\operatorname{Re} h)
\end{aligned}
$$
이다. $g$, $h$가 적분가능하므로 복소 적분의 정의에 의해 $\operatorname{Re} g$, $\operatorname{Im} g$, $\operatorname{Re} h$, $\operatorname{Im} h$는 적분가능하다. [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 오른쪽의 네 곱은 적분가능하고, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 그 합과 차가 적분가능하다. 따라서 $\operatorname{Re}(gh)$와 $\operatorname{Im}(gh)$가 적분가능하므로 $gh$는 적분가능하다.

**2의 증명.** 적분 성질 (1)에 의해 $\overline{g}$와 $\overline{h}$는 적분가능하고, (1)에 의해 $g\overline{h}$와 $\overline{g}h$는 적분가능하다. 모든 $x$에서 [[complex-conjugate]]의 (1), (2)에 의해 $\overline{g(x)\overline{h(x)}} = \overline{g(x)}\,h(x)$이므로 $\overline{g}h$는 $g\overline{h}$의 켤레 $\overline{g\overline{h}}$와 같은 함수이고, 적분 성질 (1)의 켤레의 등식에 의해 $\int_a^b \overline{g}h = \overline{\int_a^b g\overline{h}}$이다.

적분 성질 (2)에 의해 $|g|$는 적분가능하고, [[product-is-integrable|곱의 적분가능성]]의 (2)에 의해 $x$에서의 값이 $|g(x)|^2$인 함수 $v$는 적분가능하다. [[modulus-of-complex-number]]의 (2)에 의해 모든 $x$에서 $g(x)\overline{g(x)} = \iota(|g(x)|^2)$이므로 $g\overline{g} = \iota \circ v$이다. 복소 적분 (2)에 의해 $\int_a^b g\overline{g} = \iota\bigl(\int_a^b v\bigr)$이고, 이것이 오른쪽을 복소수로 읽은 것이다.

**3의 증명.** 복소 적분 (2)에 의해 $\iota \circ u$는 적분가능하고, $x$에서 $(\iota \circ u)(x)\,g(x) = u(x)g(x)$이므로(실수를 복소수 자리에 쓰는 약속) (1)에 의해 이 함수는 적분가능하다.

**4의 증명.** (i) $g$, $h$를 $[a, b]$로 제한한 것을 $g_1$, $h_1$이라 하면 $(gh)|_{[a, b]} = g_1 h_1$, $\overline{g}|_{[a, b]} = \overline{g_1}$이고 나머지도 같다(값이 점마다 같다). 따라서 (1), (2)를 $g_1$, $h_1$에 쓰면 된다.

(ii) [[periodic-function]]의 (3)에 의해 $fg$, $\overline{f}$, $f\overline{g}$와 $|f|$는 $p$-주기이고, $x$에서의 값이 $|f(x)|^2$인 함수도 $|f(x + p)|^2 = |f(x)|^2$이므로 $p$-주기이다. (i)과 (2)에 의해 이 함수들은 $[a_0, a_0 + p]$에서 적분가능하다. [[integral-of-periodic-function|주기함수의 적분]]의 (1)과 (5)에 의해 모든 닫힌구간에서 적분가능하다.

**5의 증명.** 미분 (1)에 의해 $G$, $G'$, $H$, $H'$은 연속이고, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 $GH'$과 $G'H$는 연속이며, 복소 적분 (3)에 의해 적분가능하다. 미분 (5)에 의해 $GH$는 연속미분가능하고 모든 $x \in [a, b]$에서 $(GH)'(x) = G'(x)H(x) + G(x)H'(x)$이므로 $(GH)' = G'H + GH'$이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (1)과 적분 성질 (1)에 의해
$$
\begin{aligned}
&G(b)H(b) - G(a)H(a) = \int_a^b (GH)' \\
&\quad = \int_a^b G'H + \int_a^b GH'
\end{aligned}
$$
이고, 이 식을 옮기면 진술의 식이 된다. $I$ 위의 함수에 대해서는 미분 (2)에 의해 제한 $G|_{[a, b]}$, $H|_{[a, b]}$가 연속미분가능하고 $(G|_{[a, b]})' = G'|_{[a, b]}$이므로 앞의 경우를 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[x 와 exp(ix) 의 부분적분]
$G(x) = x$, $H(x) = \exp(ix)$로 정한 $G, H : [0, \pi] \to \mathbb{C}$를 생각합니다($G$는 실함수 $x$를 $\iota$로 옮긴 것입니다). [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3)과 (8)에 의해 $G' = 1$, $H'(x) = i\exp(ix)$이고 둘 다 연속미분가능합니다. (5)에 의해
$$
\begin{aligned}
&\int_0^\pi x \cdot i\exp(ix)\,dx \\
&\quad = \pi \exp(i\pi) - 0 \\
&\qquad - \int_0^\pi \exp(ix)\,dx \\
&\quad = -\pi - \frac{\exp(i\pi) - 1}{i} \\
&\quad = -\pi + \frac{2}{i}
\end{aligned}
$$
입니다. 여기서 $\exp(i\pi) = -1$은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)이고, 둘째 적분은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (4)의 (i)입니다. $2/i = -2i$이고, [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해 왼쪽은 $i\int_0^\pi x\exp(ix)\,dx$이므로 $\int_0^\pi x\exp(ix)\,dx = (-\pi - 2i)/i = -2 + \pi i$입니다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1)과 [[cosine-and-sine]]의 (1)로 실수부와 허수부를 보면 $\int_0^\pi x\cos x\,dx = -2$이고 $\int_0^\pi x\sin x\,dx = \pi$입니다.
:::

:::counterexample[켤레를 붙이는 자리]
$g(x) = i$, $h(x) = 1$인 상수함수 $[0, 1] \to \mathbb{C}$를 봅니다. $\int_0^1 g\overline{h} = \int_0^1 i\,dx = i$이고 $\int_0^1 \overline{g}h = \int_0^1 (-i)\,dx = -i$입니다. 두 적분은 서로의 켤레이지만 같지 않습니다. (2)의 등식에서 켤레를 빼고 $\int \overline{g}h = \int g\overline{h}$라 쓰면 거짓입니다.
:::

## 확인 질문

:::check[$g(x) = 1 + ix$인 $g : [0, 1] \to \mathbb{C}$에 대하여 $\int_0^1 g\overline{g}$는?]
$g(x)\overline{g(x)} = |g(x)|^2 = 1 + x^2$이므로 (2)에 의해 $\int_0^1 (1 + x^2)\,dx = 1 + 1/3 = 4/3$입니다.
:::

:::check[$f$와 $g$가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하면 $\int_0^{2\pi} f\overline{g}$와 $\int_{-\pi}^{\pi} f\overline{g}$는 같은가?]
같습니다. (4)의 (ii)에 의해 $f\overline{g}$는 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하므로, [[integral-of-periodic-function|주기함수의 적분]]의 (1)을 $a = 0$으로 쓰면 됩니다.
:::
