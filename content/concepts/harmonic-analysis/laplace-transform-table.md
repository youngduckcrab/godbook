---
title: 열방정식에 쓰는 라플라스 변환의 표
title_en: A Table of Laplace Transforms for the Heat Equation
aliases: [라플라스 변환표, 여오차함수의 라플라스 변환, 가우스 함수의 라플라스 변환, table of Laplace transforms]
kind: theorem
field: harmonic-analysis
msc: ["44A10", "35K05"]
level: grad
summary: "거듭제곱, 지수함수, 삼각함수와, 반직선의 확산 문제에 나오는 가우스 함수와 여오차함수의 라플라스 변환을 구한다. 가우스 함수의 변환 하나를 완전제곱과 변수 바꾸기로 계산하고 나머지를 미분과 적분의 규칙으로 얻는다."
requires: [exponential-function, cosine-and-sine, real-power, square-root-exists, gaussian-integral, gamma-function, gamma-of-one-half, fundamental-theorem-of-calculus-second-form, change-of-variables-on-open-sets, error-function-and-step-data, laplace-transform, laplace-transform-of-derivatives-and-convolutions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "6.1.1 The transform, Table 6.1 (p.295); Appendix B Table of Laplace Transforms (pp.443–444)"
    checked: original
    note: "쪽수는 2026년 12월 11일 자 version 6.12 의 PDF 로 확인했다. (1)의 지수함수와 사인과 코사인은 Table 6.1 과 같고(출처의 지수는 −a 이다), Table 6.1 의 거듭제곱은 지수가 0 이상인 정수일 때이다. Appendix B 에는 p > −1 인 t^p 의 변환 Γ(p + 1)/s^{p+1} 이 있고, a > 0 에서 (2), (3), (4)와 같은 식, 그리고 (5)의 마지막 문장에서 x = 0 인 경우와 같은 식이 있다. 부록은 표만 적는다. Table 6.1 의 확인은 Exercise 6.1.1 로 맡긴다. 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (738) (p.209)"
    checked: original
    note: "출처는 (2)의 식을 양의 α 에 대해 라플라스 변환의 표에서 가져온다고 적고 증명하지 않는다. (2)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
"변환된다"와 $\mathscr{L}f(s)$는 [[laplace-transform|라플라스 변환]], $\Gamma$는 [[gamma-function|감마함수]], $t^a$는 [[real-power|양수의 실수 거듭제곱]], $\cos$과 $\sin$은 [[cosine-and-sine|코사인과 사인]], $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것이고 $e^x$는 [[exponential-function|지수함수]]의 값이다. 아래에서 함수는 모두 $t > 0$에서 정한 것이고 $x$, $h$, $\omega$는 $t$와 무관한 실수이며, $x \ge 0$이고 $h > 0$이다. 따로 적지 않으면 함수는 모든 $s > 0$에서 변환되고 식은 모든 $s > 0$에서 성립한다.

1. (기본) $a > -1$인 실수 $a$와 실수 $b$에 대하여
   $$
   \begin{aligned}
   t^a &: \ \Gamma(a + 1)\,s^{-a-1}, \\
   e^{bt} &: \ \frac{1}{s - b} \quad (s > b), \\
   \cos\omega t &: \ \frac{s}{s^2 + \omega^2}, \\
   \sin\omega t &: \ \frac{\omega}{s^2 + \omega^2}
   \end{aligned}
   $$
   이다. 왼쪽이 함수의 $t$에서의 값이고 오른쪽이 그 변환의 $s$에서의 값이다. 특히 $t^{-1/2}$의 변환은 $\sqrt{\pi/s}$이다.
2. (**가우스 함수**) $x \ge 0$이면 $\dfrac{1}{\sqrt{\pi t}}\,e^{-x^2/(4t)}$의 변환은 $\dfrac{e^{-x\sqrt{s}}}{\sqrt{s}}$이다.
3. ($x > 0$) $x > 0$이면 $\dfrac{x}{2\sqrt{\pi}\,t^{3/2}}\,e^{-x^2/(4t)}$의 변환은 $e^{-x\sqrt{s}}$이다. $x = 0$이면 왼쪽은 영함수이고 $e^{-x\sqrt{s}} = 1$이므로 성립하지 않는다.
4. (여오차함수) $x \ge 0$이면 $\operatorname{erfc}\Bigl(\dfrac{x}{2\sqrt{t}}\Bigr)$의 변환은 $\dfrac{e^{-x\sqrt{s}}}{s}$이다.
5. (매개변수 $h$) $x \ge 0$이고
   $$
   \begin{aligned}
   &E(t) \\
   &\quad = e^{hx + h^2t}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\Bigr)
   \end{aligned}
   $$
   이면 $0 < E(t) \le e^{-x^2/(4t)}$이고
   $$
   \mathscr{L}E(s) = \frac{e^{-x\sqrt{s}}}{\sqrt{s}\,(\sqrt{s} + h)}
   $$
   이다. 따라서 $\dfrac{1}{\sqrt{\pi t}}\,e^{-x^2/(4t)} - hE(t)$의 변환은 $\dfrac{e^{-x\sqrt{s}}}{\sqrt{s} + h}$이다.
6. (한 번 더 적분) $x \ge 0$이면
   $$
   \begin{aligned}
   &2\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)} \\
   &\quad - x\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
   \end{aligned}
   $$
   의 변환은 $\dfrac{e^{-x\sqrt{s}}}{s\sqrt{s}}$이다.
:::

:::english
"Transformable" and $\mathscr{L}f(s)$ are those of the entry on the Laplace transform, $\Gamma$ is the gamma function, $t^a$ the real power of a positive number, $\cos$ and $\sin$ those of their entry, $\operatorname{erfc}$ that of the entry on the error function and step data, and $e^x$ the value of the exponential function. Below, all functions are defined for $t > 0$, and $x$, $h$, $\omega$ are real numbers independent of $t$ with $x \ge 0$ and $h > 0$. Unless stated otherwise, the functions are transformable at every $s > 0$ and the formulas hold for every $s > 0$.

1. (Basics) For real $a > -1$ and real $b$,
   $$
   \begin{aligned}
   t^a &: \ \Gamma(a + 1)\,s^{-a-1}, \\
   e^{bt} &: \ \frac{1}{s - b} \quad (s > b), \\
   \cos\omega t &: \ \frac{s}{s^2 + \omega^2}, \\
   \sin\omega t &: \ \frac{\omega}{s^2 + \omega^2}.
   \end{aligned}
   $$
   On the left is the value of the function at $t$ and on the right the value of its transform at $s$. In particular the transform of $t^{-1/2}$ is $\sqrt{\pi/s}$.
2. (**Gaussian**) If $x \ge 0$, the transform of $\dfrac{1}{\sqrt{\pi t}}\,e^{-x^2/(4t)}$ is $\dfrac{e^{-x\sqrt{s}}}{\sqrt{s}}$.
3. ($x > 0$) If $x > 0$, the transform of $\dfrac{x}{2\sqrt{\pi}\,t^{3/2}}\,e^{-x^2/(4t)}$ is $e^{-x\sqrt{s}}$. If $x = 0$, the left side is the zero function while $e^{-x\sqrt{s}} = 1$, so this fails.
4. (Complementary error function) If $x \ge 0$, the transform of $\operatorname{erfc}\Bigl(\dfrac{x}{2\sqrt{t}}\Bigr)$ is $\dfrac{e^{-x\sqrt{s}}}{s}$.
5. (Parameter $h$) If $x \ge 0$ and
   $$
   \begin{aligned}
   &E(t) \\
   &\quad = e^{hx + h^2t}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\Bigr),
   \end{aligned}
   $$
   then $0 < E(t) \le e^{-x^2/(4t)}$ and
   $$
   \mathscr{L}E(s) = \frac{e^{-x\sqrt{s}}}{\sqrt{s}\,(\sqrt{s} + h)}.
   $$
   Hence the transform of $\dfrac{1}{\sqrt{\pi t}}\,e^{-x^2/(4t)} - hE(t)$ is $\dfrac{e^{-x\sqrt{s}}}{\sqrt{s} + h}$.
6. (One more integration) If $x \ge 0$, the transform of
   $$
   \begin{aligned}
   &2\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)} \\
   &\quad - x\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
   \end{aligned}
   $$
   is $\dfrac{e^{-x\sqrt{s}}}{s\sqrt{s}}$.
:::

## 직관

시각에 대한 미분이 $s$를 곱하는 일로 바뀌면 반직선 위의 열방정식은 $sU = U''$이 되고, 먼 곳에서 줄어드는 해는 $e^{-x\sqrt{s}}$의 상수배입니다. 그래서 확산 문제에서 되돌려야 할 함수는 거의 언제나 $e^{-x\sqrt{s}}$에 $\sqrt{s}$의 식을 곱한 것입니다. 이 표는 그런 것들을 모았습니다.

표의 줄들은 서로 이어져 있습니다. (3)을 $0$부터 $t$까지 적분하면 (4)이고 (2)를 적분하면 (6)입니다. 변환 쪽에서는 $s$로 나누는 일입니다. (4)는 끝의 온도를 $1$로 묶은 반직선, (6)은 끝에 열을 일정하게 넣는 반직선, (5)는 끝에서 바깥과의 온도 차에 비례해 열이 드나드는 반직선에 나옵니다.

## 증명

:::idea
(2)는 $t = u^2$으로 바꾸고 지수를 완전제곱으로 만든다. (3)은 (2)와 같은 적분이 된다. (4)와 (6)은 $t$로 미분해 (3)과 (2)를 얻고 적분의 규칙을 쓴다. (5)는 $E$가 만족하는 상미분방정식을 변환한다.
:::

:::hint
$c > 0$, $x > 0$일 때 $cu^2 + \frac{x^2}{4u^2}$을 $\bigl(\sqrt{c}\,u - \frac{x}{2u}\bigr)^2$으로 적으면 무엇이 남는가? $u$를 $\frac{x}{2\sqrt{c}\,u}$로 바꾸면 이 제곱은 어떻게 되는가?
:::

:::hint
$E'(t)$에서 $\operatorname{erfc}$의 도함수에 붙는 지수를 $e^{hx+h^2t}$와 곱해 보아라.
:::

:::proof
치환은 모두 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (7)이다. $s > 0$을 고정한다.

**(1).** $r = st$로 바꾸면 $\int_0^\infty t^ae^{-st}\,dt = s^{-a-1}\int_0^\infty r^ae^{-r}\,dr = \Gamma(a + 1)s^{-a-1}$이다. 지수함수는 $\frac{1}{s-b}$가 직접 적분으로 나온다. $\cos\omega t$와 $\sin\omega t$는 유계이고, $e^{-st}\cos\omega t$와 $e^{-st}\sin\omega t$는 차례로
$$
\begin{gathered}
\frac{e^{-st}(\omega\sin\omega t - s\cos\omega t)}{s^2 + \omega^2}, \\
-\frac{e^{-st}(s\sin\omega t + \omega\cos\omega t)}{s^2 + \omega^2}
\end{gathered}
$$
의 도함수이다. 두 함수는 $t \to \infty$이면 $0$으로 가고 $t = 0$에서의 값은 $-\frac{s}{s^2+\omega^2}$, $-\frac{\omega}{s^2+\omega^2}$이다. 마지막 문장은 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]이다.

**(2).** $x = 0$이면 (1)이다. $x > 0$이라 하고
$$
Q = \int_0^\infty \exp\Bigl(-su^2 - \frac{x^2}{4u^2}\Bigr)\,du
$$
로 둔다. $t = u^2$으로 바꾸면 구하는 변환은 $\frac{2}{\sqrt{\pi}}Q$이다. $y(u) = \sqrt{s}\,u - \frac{x}{2u}$라 하면 $su^2 + \frac{x^2}{4u^2} = y(u)^2 + x\sqrt{s}$이므로
$$
\begin{gathered}
Q = e^{-x\sqrt{s}}P, \\
P = \int_0^\infty e^{-y(u)^2}\,du
\end{gathered}
$$
이다. $u$를 $\frac{x}{2\sqrt{s}\,u}$로 바꾸면 $y$는 $-y$가 되므로 $P = \int_0^\infty e^{-y(u)^2}\frac{x}{2\sqrt{s}\,u^2}\,du$이기도 하다. 두 식을 더하면
$$
\begin{aligned}
2\sqrt{s}\,P &= \int_0^\infty e^{-y(u)^2} \\
&\qquad \cdot \Bigl(\sqrt{s} + \frac{x}{2u^2}\Bigr)du
\end{aligned}
$$
이다. 괄호 안은 $y'(u)$이고 양수이며 $y$의 치역은 $\mathbb{R}$이므로 오른쪽은 $\int_{-\infty}^{\infty} e^{-y^2}\,dy = \sqrt{\pi}$이다([[gaussian-integral|가우스 적분]]). 따라서 $P = \frac{\sqrt{\pi}}{2\sqrt{s}}$이고 결론이 나온다.

**(3).** $t = u^2$으로 바꾸면 구하는 변환은
$$
\frac{x}{\sqrt{\pi}}\int_0^\infty \frac{1}{u^2}\exp\Bigl(-su^2 - \frac{x^2}{4u^2}\Bigr)\,du
$$
이다. $u$를 $\frac{x}{2\sqrt{s}\,u}$로 바꾸면 지수는 그대로이고 $\frac{du}{u^2}$는 $\frac{2\sqrt{s}}{x}\,du$가 되므로, 이 값은 $\frac{2\sqrt{s}}{\sqrt{\pi}}Q = e^{-x\sqrt{s}}$이다.

**(4).** $x = 0$이면 $\operatorname{erfc} 0 = 1$이다. $x > 0$이라 하자. $\operatorname{erfc}'(z) = -\frac{2}{\sqrt{\pi}}e^{-z^2}$이므로([[error-function-and-step-data|오차함수와 계단 자료]]의 (1)) $\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$의 도함수는 (3)의 함수이고, $t \to 0$이면 이 함수는 $0$으로 간다. 따라서 이 함수는 (3)의 함수를 $0$부터 $t$까지 적분한 것이고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]), [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (3)에 의해 변환은 (3)의 변환을 $s$로 나눈 것이다.

**(6).** 진술의 함수의 도함수는
$$
\begin{aligned}
&\frac{e^{-x^2/(4t)}}{\sqrt{\pi t}} + \frac{x^2e^{-x^2/(4t)}}{2\sqrt{\pi}\,t^{3/2}} \\
&\quad - x \cdot \frac{xe^{-x^2/(4t)}}{2\sqrt{\pi}\,t^{3/2}} \\
&= \frac{e^{-x^2/(4t)}}{\sqrt{\pi t}}
\end{aligned}
$$
이고 $t \to 0$이면 진술의 함수는 $0$으로 간다. (4)와 같은 이유로 변환은 (2)의 변환을 $s$로 나눈 것이다.

**(5).** $z = \frac{x}{2\sqrt{t}} + h\sqrt{t}$이면 $z^2 = \frac{x^2}{4t} + hx + h^2t$이다. $z \ge 0$이므로 $0 < \operatorname{erfc} z \le e^{-z^2}$이고([[error-function-and-step-data|오차함수와 계단 자료]]의 (1), (2)) $0 < E(t) \le e^{-x^2/(4t)}$이다. 미분하면 지수가 상쇄되어
$$
\begin{aligned}
E'(t) &= h^2E(t) + \frac{x\,e^{-x^2/(4t)}}{2\sqrt{\pi}\,t^{3/2}} \\
&\quad - \frac{h\,e^{-x^2/(4t)}}{\sqrt{\pi t}}
\end{aligned}
$$
이다. 오른쪽의 세 함수는 모두 모든 $s > 0$에서 변환되므로 $E'$도 그렇다. $E(0)$을 $x > 0$이면 $0$, $x = 0$이면 $1$로 두면 $E$는 $[0, \infty)$에서 연속이다. [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (1)을 쓰면 $x > 0$일 때
$$
\begin{aligned}
&s\,\mathscr{L}E(s) \\
&\quad = h^2\mathscr{L}E(s) + e^{-x\sqrt{s}} - \frac{h\,e^{-x\sqrt{s}}}{\sqrt{s}}
\end{aligned}
$$
이다. $x = 0$일 때는 둘째 항의 함수가 영함수인 대신 왼쪽에 $-E(0) = -1$이 있어 같은 식이 된다. 정리하면
$$
\begin{aligned}
&(\sqrt{s} - h)(\sqrt{s} + h)\,\mathscr{L}E(s) \\
&\quad = (\sqrt{s} - h)\frac{e^{-x\sqrt{s}}}{\sqrt{s}}
\end{aligned}
$$
이므로 $s \ne h^2$이면 결론이다. $\mathscr{L}E$는 $(0, \infty)$에서 연속이므로([[laplace-transform|라플라스 변환]]의 (2)) $s = h^2$에서도 성립한다. 마지막 주장은 $\frac{1}{\sqrt{s}} - \frac{h}{\sqrt{s}(\sqrt{s} + h)} = \frac{1}{\sqrt{s} + h}$이다.
:::

## 예시와 반례

:::example[처음에 차가운 반직선의 끝을 데우기]
$w_t = w_{xx}$($x > 0$, $t > 0$), $w(x, 0) = 0$, $w(0, t) = 1$을 형식적으로 변환하면 $sW = W''$이고 $W(0, s) = \frac{1}{s}$이므로, 먼 곳에서 유계인 해는 $W(x, s) = \frac{e^{-x\sqrt{s}}}{s}$입니다. (4)에 의해 후보는 $w(x, t) = \operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$입니다. 이것이 실제로 해라는 것은 넣어서 확인합니다.
:::

:::example[합성곱으로 표의 두 줄을 맞추어 보기]
(3)에서 $x$와 $x'$이 양수이면 $e^{-x\sqrt{s}}e^{-x'\sqrt{s}} = e^{-(x+x')\sqrt{s}}$입니다. 따라서 $x$의 함수와 $x'$의 함수를 반직선에서 합성하면 $x + x'$의 함수가 됩니다. 변환이 같은 두 연속함수는 같기 때문입니다. (3)의 함수는 $0$ 이상이고, $s \to 0$일 때 변환이 $1$로 가므로 단조수렴에 의해 적분은 $1$입니다. 적분이 $1$인 두 함수를 합성해 다시 적분이 $1$인 함수를 얻은 것입니다.
:::

:::counterexample[h 가 음수이면 (5)의 범위가 달라진다]
$x = 0$, $h = -1$이면 $E(t) = e^t\operatorname{erfc}(-\sqrt{t})$이고 $t$가 크면 $2e^t$에 가깝게 자랍니다. 그래서 $0 < s \le 1$에서는 변환되지 않습니다. 식의 오른쪽 $\frac{1}{\sqrt{s}(\sqrt{s} - 1)}$도 $s = 1$에서 정해지지 않습니다.
:::

## 확인 질문

:::check[(2)를 x 로 두 번 미분한 함수의 변환은 무엇이고, 열방정식과 어떻게 맞는가?]
$x > 0$에서 오른쪽을 두 번 미분하면 $\sqrt{s}\,e^{-x\sqrt{s}}$이고, 이것은 (2)의 변환에 $s$를 곱한 것입니다. $x > 0$이면 (2)의 함수는 $t \to 0$에서 $0$으로 가므로 $s$를 곱하는 일은 $t$로 미분하는 일입니다. 곧 (2)의 함수가 $x > 0$에서 $\partial_tu = \partial_x\partial_xu$를 만족한다는 것과 맞습니다.
:::

:::check[1/(s√s) 은 어떤 연속함수의 변환인가?]
(6)에서 $x = 0$으로 두면 $2\sqrt{t/\pi}$입니다. (1)에서 $a = \frac{1}{2}$로 두어도 $\Gamma(\frac{3}{2}) = \frac{\sqrt{\pi}}{2}$이므로 같은 답이 나옵니다.
:::
