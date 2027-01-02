---
title: 파동방정식의 푸리에 변환법
title_en: The Fourier Transform Method for the Wave Equation
aliases: [푸리에 변환으로 푸는 파동방정식, 전체 공간의 파동과 푸리에 변환, Fourier transform method for the wave equation, Fourier transform method for hyperbolic equations]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L15", "35A22", "42B10"]
level: grad
summary: 공간 변수에 대해 푸리에 변환하면 계수가 상수인 파동방정식은 주파수마다 떨어진 진동의 방정식이 된다. 풀고 되돌린 식이 언제 정말 해인지를 변환의 크기에 대한 조건으로 적는다. 종 모양의 초깃값을 끝까지 풀고, 경계가 있거나 자료가 커지면 어디서 막히는지를 본다.
requires: [wave-equation-in-several-dimensions, fourier-transform-on-rn, complex-valued-integrals-over-open-sets, finite-propagation-speed-of-waves, trigonometric-addition-formulas, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, rapidly-decreasing-functions-on-rn, fourier-inversion-on-rn, fourier-representation-of-waves, radial-waves]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.3절, 식 (618)–(624) (pp.190–191); 11.4절, 식 (744)–(752) (pp.210–211)"
    checked: original
    note: "변환하고, 상미분방정식을 풀고, 되돌리는 차례는 출처의 n = 1 의 계산과 같다. 출처의 변환은 지수에 2π 가 없다. 11.4절은 질량 항이 있는 방정식을 같은 차례로 형식적으로 푼다. 외력이 있는 (1)의 답, 미분과 적분을 바꿀 조건을 적은 (2), (3)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수, $\mu$는 $0$ 이상인 실수이다. $\mathbb{R}^n \times \mathbb{R}$에서의 해, 초깃값, 외력은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 적분은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이다. 복소수값 함수가 해라는 것은 실수부와 허수부가 모두 해라는 뜻이다.

초깃값이 $u(x, 0) = f(x)$, $\partial_tu(x, 0) = g(x)$이고
$$
\partial_t\partial_tu = c^2\operatorname{lap} u - \mu u + h
$$
인 $u$를 찾는다. $\mu = 0$, $h = 0$이면 파동방정식이다.

**쓸 수 있는 때.** 공간이 $\mathbb{R}^n$ 전체이고, 방정식이 선형이며 계수가 상수이고, 자료가 멀리서 작아져 푸리에 변환이 있을 때이다. 에너지, 시간이 지난 뒤의 평균, 파장마다 다른 속력을 물을 때 특히 잘 맞는다.

**절차.**

- 첫째, $t$를 고정하고 $x$에 대해 푸리에 변환한다. $\operatorname{lap}$은 $-4\pi^2\lVert \xi \rVert^2$을 곱하는 것이 된다.
- 둘째, $\xi$마다 $t$의 상미분방정식
  $$
  \begin{gathered}
  \partial_t^2\hat{u} + \omega(\xi)^2\hat{u} = \hat{h}, \\
  \omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}
  \end{gathered}
  $$
  을 푼다. 답은 아래 (1)이다.
- 셋째, 두 상수를 $\hat{u}(\xi, 0) = \mathsf{F}f(\xi)$, $\partial_t\hat{u}(\xi, 0) = \mathsf{F}g(\xi)$로 정한다.
- 넷째, 반전 공식의 적분으로 되돌린다.
- 다섯째, 적분 안에서 두 번 미분해도 되는지 본다. $\lVert \xi \rVert^2|\mathsf{F}f|$와 $\lVert \xi \rVert\,|\mathsf{F}g|$가 $(1 + \lVert \xi \rVert)^{-n-1}$의 상수배 이하이면 된다.
- 여섯째, 얻은 식이 해이고 초깃값이 맞는다는 것을 확인한다. 아래 (2)가 다섯째와 여섯째를 한꺼번에 해 준다.

**안 되는 때.** 공간에 경계가 있으면 미분이 곱하기가 되지 않는다. 계수가 $x$에 따르면 변환한 방정식이 $\xi$마다 나뉘지 않는다. 자료가 멀리서 작아지지 않으면 적분으로 정한 변환이 없다. 평면파가 그렇다. 파동이 퍼지는 속력이 $c$ 이하라는 것은 되돌린 식에서 바로 읽히지 않으므로, 그것이 필요하면 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도]]를 따로 쓴다.

$\omega \ge 0$과 실수 $t$에 대하여 $\omega > 0$이면 $s_\omega(t) = \frac{\sin \omega t}{\omega}$, $\omega = 0$이면 $s_0(t) = t$로 두자. 다음이 성립한다.

1. (**둘째 걸음의 답**) $I$가 $0$을 품는 열린구간이고 $\eta : I \to \mathbb{C}$가 연속이며 $y_0$, $y_1$이 복소수라 하자. 두 번 연속미분가능하고 $y'' + \omega^2y = \eta$, $y(0) = y_0$, $y'(0) = y_1$인 $y : I \to \mathbb{C}$는 정확히 하나이고, 그것은
   $$
   \begin{aligned}
   y(t) &= y_0\cos \omega t + y_1s_\omega(t) \\
   &\quad + \int_0^t s_\omega(t - s)\,\eta(s)\,ds
   \end{aligned}
   $$
   이다.
2. (**되돌린 식은 해이다**) $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}$라 하자. $w_0, w_1 : \mathbb{R}^n \to \mathbb{C}$가 연속이고 실수 $C$가 있어 모든 $\xi$에서
   $$
   \begin{aligned}
   |w_0(\xi)| &\le C(1 + \lVert \xi \rVert)^{-n-3}, \\
   |w_1(\xi)| &\le C(1 + \lVert \xi \rVert)^{-n-2}
   \end{aligned}
   $$
   이면
   $$
   \begin{aligned}
   &u(x, t) = \int_{\mathbb{R}^n} \bigl(w_0(\xi)\cos(\omega(\xi)t) \\
   &\quad + w_1(\xi)\,s_{\omega(\xi)}(t)\bigr)e^{2\pi i\langle x, \xi \rangle}\,d\xi
   \end{aligned}
   $$
   는 $\mathbb{R}^n \times \mathbb{R}$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u - \mu u$의 해이고, 그 초깃값은 $\int w_0(\xi)e^{2\pi i\langle x, \xi \rangle}\,d\xi$와 $\int w_1(\xi)e^{2\pi i\langle x, \xi \rangle}\,d\xi$이다. 특히 $f$, $g$가 연속이고 절대적분가능하며 $w_0 = \mathsf{F}f$, $w_1 = \mathsf{F}g$가 위의 조건을 만족하면 초깃값은 $f$, $g$이다.
3. (**푼 예**) $n = 3$, $\mu = 0$, $h = 0$, $f(x) = e^{-\pi\lVert x \rVert^2}$, $g = 0$이면 $r = \lVert x \rVert > 0$에서
   $$
   \begin{aligned}
   &u(x, t) = \frac{1}{2r}\Bigl((r + ct)e^{-\pi(r + ct)^2} \\
   &\qquad\qquad + (r - ct)e^{-\pi(r - ct)^2}\Bigr)
   \end{aligned}
   $$
   이고 $u(0, t) = (1 - 2\pi c^2t^2)e^{-\pi c^2t^2}$이다.
:::

:::english
Let $n$ be a natural number, $c > 0$ and $\mu \ge 0$. A complex valued function is a solution when its real and imaginary parts are. We look for $u$ with initial data $f$, $g$ and $\partial_t\partial_tu = c^2\operatorname{lap} u - \mu u + h$. For $\mu = 0$, $h = 0$ this is the wave equation.

**When it applies.** The space is all of $\mathbb{R}^n$, the equation is linear with constant coefficients, and the data become small far away so that they have Fourier transforms. The method suits questions about energy, averages after a long time, and speeds that depend on the wavelength.

**Procedure.** First, fix $t$ and transform in $x$; $\operatorname{lap}$ becomes multiplication by $-4\pi^2\lVert \xi \rVert^2$. Second, for each $\xi$ solve $\partial_t^2\hat{u} + \omega(\xi)^2\hat{u} = \hat{h}$ with $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}$; the answer is (1). Third, fix the two constants by $\hat{u}(\xi, 0) = \mathsf{F}f(\xi)$ and $\partial_t\hat{u}(\xi, 0) = \mathsf{F}g(\xi)$. Fourth, transform back by the inversion integral. Fifth, check that one may differentiate twice under the integral; it suffices that $\lVert \xi \rVert^2|\mathsf{F}f|$ and $\lVert \xi \rVert|\mathsf{F}g|$ are at most a constant times $(1 + \lVert \xi \rVert)^{-n-1}$. Sixth, verify that the result is a solution with the right data; (2) does the fifth and sixth steps together.

**When it fails.** If the space has a boundary, differentiation does not become multiplication. If the coefficients depend on $x$, the transformed equation does not separate in $\xi$. If the data do not become small far away, there is no transform defined by an integral; plane waves are an example. That waves spread with speed at most $c$ cannot be read off directly from the inverted formula; when needed, use the entry on finite propagation speed.

For $\omega \ge 0$ put $s_\omega(t) = \sin(\omega t)/\omega$ if $\omega > 0$ and $s_0(t) = t$.

1. (**Answer to the second step**) Let $I$ be an open interval containing $0$, $\eta : I \to \mathbb{C}$ continuous and $y_0, y_1 \in \mathbb{C}$. There is exactly one twice continuously differentiable $y : I \to \mathbb{C}$ with $y'' + \omega^2y = \eta$, $y(0) = y_0$, $y'(0) = y_1$, namely $y(t) = y_0\cos\omega t + y_1s_\omega(t) + \int_0^t s_\omega(t - s)\eta(s)\,ds$.
2. (**The inverted formula is a solution**) Let $\omega(\xi) = \sqrt{4\pi^2c^2\lVert \xi \rVert^2 + \mu}$. If $w_0, w_1 : \mathbb{R}^n \to \mathbb{C}$ are continuous and $|w_0(\xi)| \le C(1 + \lVert \xi \rVert)^{-n-3}$, $|w_1(\xi)| \le C(1 + \lVert \xi \rVert)^{-n-2}$, then $u(x, t) = \int (w_0(\xi)\cos(\omega(\xi)t) + w_1(\xi)s_{\omega(\xi)}(t))e^{2\pi i\langle x, \xi \rangle}\,d\xi$ solves $\partial_t\partial_tu = c^2\operatorname{lap} u - \mu u$ on $\mathbb{R}^n \times \mathbb{R}$, and its initial data are the inversion integrals of $w_0$ and $w_1$. In particular, if $f$, $g$ are continuous and absolutely integrable and $w_0 = \mathsf{F}f$, $w_1 = \mathsf{F}g$ satisfy these bounds, the initial data are $f$, $g$.
3. (**Worked example**) For $n = 3$, $\mu = 0$, $h = 0$, $f(x) = e^{-\pi\lVert x \rVert^2}$ and $g = 0$ we have, for $r = \lVert x \rVert > 0$, $u(x, t) = \frac{1}{2r}((r + ct)e^{-\pi(r + ct)^2} + (r - ct)e^{-\pi(r - ct)^2})$, and $u(0, t) = (1 - 2\pi c^2t^2)e^{-\pi c^2t^2}$.
:::

## 직관

계수가 상수인 방정식에서 물결 $e^{2\pi i\langle x, \xi \rangle}$들은 서로 섞이지 않습니다. 물결 하나의 크기만 따로 보면 용수철에 매달린 추의 방정식 $y'' + \omega^2y = 0$이 됩니다. 추마다 떨리는 빠르기 $\omega(\xi)$가 다르고, 처음 위치와 처음 속도가 $\mathsf{F}f(\xi)$와 $\mathsf{F}g(\xi)$입니다. 외력은 추를 미는 힘이 됩니다.

열방정식에서 쓴 방법과 차례가 같지만 두 가지가 다릅니다. 시각에 대해 두 번 미분하므로 처음 자료가 둘 필요합니다. 그리고 곱해지는 함수가 높은 주파수를 줄여 주지 않으므로, 되돌리는 적분이 모이는 것을 자료의 매끄러움에서만 얻습니다. 열방정식에서는 $t > 0$이면 저절로 모였습니다.

질량 항 $-\mu u$가 있어도 차례는 그대로이고 $\omega(\xi)$만 바뀝니다. 그런데 이 작은 변화가 파동의 성격을 바꿉니다. $\mu = 0$일 때만 $\omega$가 $\lVert \xi \rVert$에 비례하고, 그때만 모든 물결이 같은 속력으로 움직입니다.

## 왜 올바른가

:::idea
(1)은 사인의 덧셈정리로 적분을 둘로 나누면 미분할 수 있고, 유일성은 $|y'|^2 + \omega^2|y|^2$을 미분해 얻습니다. (2)는 미분할 때마다 늘어나는 $\lVert \xi \rVert$의 거듭제곱을 $w_0$과 $w_1$의 감소로 누르는 일입니다. (3)은 해를 알고 있을 때 유일성으로 확인합니다.
:::

:::hint
$\omega(\xi)$는 $\xi = 0$에서 미분할 수 없을 수도 있습니다. (2)의 적분을 $x$와 $t$로 미분할 때 $\omega$를 $\xi$로 미분하는 일은 없으므로 문제가 되지 않습니다.
:::

:::hint
(3)에서 $\varphi(s) = se^{-\pi s^2}$으로 두고 거리를 곱해 줄의 파동으로 바꾸는 공식을 쓰세요.
:::

:::proof
**(1).** $\omega > 0$이라 하자. 사인의 [[trigonometric-addition-formulas|덧셈정리]]로
$$
\begin{aligned}
&\int_0^t s_\omega(t - s)\eta(s)\,ds \\
&\ = \frac{\sin \omega t}{\omega}\int_0^t \cos(\omega s)\eta(s)\,ds \\
&\quad - \frac{\cos \omega t}{\omega}\int_0^t \sin(\omega s)\eta(s)\,ds
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리]]를 실수부와 허수부에 써서 미분하면 $\eta$가 든 항이 지워져 $\int_0^t \cos(\omega(t - s))\eta(s)\,ds$가 되고(덧셈정리를 다시 썼다), 한 번 더 미분하면 같은 방법으로 $\eta(t) - \omega^2\int_0^t s_\omega(t - s)\eta(s)\,ds$가 된다. $\omega = 0$이면 적분은 $t\int_0^t \eta - \int_0^t s\eta(s)\,ds$이고 두 도함수는 $\int_0^t \eta$와 $\eta(t)$이다. 그러므로 진술의 $y$는 방정식과 처음 조건을 만족하고 $y''$은 연속이다.

둘이 있으면 그 차 $z$는 $z'' = -\omega^2z$, $z(0) = z'(0) = 0$을 만족한다. 실수부와 허수부도 그러므로 $z$가 실수값이라고 해도 된다. $(z'^2 + \omega^2z^2)' = 2z'(z'' + \omega^2z) = 0$이므로 $z'^2 + \omega^2z^2 = 0$이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)) $z' = 0$이다. 따라서 $z$는 상수이고 $z(0) = 0$이므로 $z = 0$이다.

**(2).** $\omega(\xi)$는 연속이고 $2\pi c\lVert \xi \rVert \le \omega(\xi) \le K_0(1 + \lVert \xi \rVert)$이다. 여기서 $K_0 = 2\pi c + \sqrt{\mu}$이다. $\sigma(0) = 1$, $z \ne 0$에서 $\sigma(z) = \frac{\sin z}{z}$로 정한 연속함수를 쓰면 $s_{\omega(\xi)}(t) = t\,\sigma(\omega(\xi)t)$이므로 이것은 $(\xi, t)$의 연속함수이고, 그 절댓값은 $|t|$ 이하이며 $\xi \ne 0$이면 $(2\pi c\lVert \xi \rVert)^{-1}$ 이하이다. $t$로 미분한 것은 $\cos(\omega t)$, $-\omega\sin(\omega t)$이고 모두 연속이다. $\lVert \xi \rVert \le 1$인 경우와 아닌 경우를 나누면
$$
(1 + \lVert \xi \rVert)|s_{\omega(\xi)}(t)| \le 2|t| + \frac{1}{\pi c}
$$
이다. 따라서 실수 $t_0$마다, $|t - t_0| < 1$과 $r = 0, 1, 2$에서
$$
\begin{aligned}
&(1 + \lVert \xi \rVert)^{2-r}|\partial_t^r\cos(\omega t)| \\
&\quad \le K(1 + \lVert \xi \rVert)^2, \\
&(1 + \lVert \xi \rVert)^{2-r}|\partial_t^rs_\omega(t)| \\
&\quad \le K(1 + \lVert \xi \rVert)
\end{aligned}
$$
인 실수 $K$가 있다. 여기에 차례로 $|w_0|$, $|w_1|$을 곱하면 모두 $KC(1 + \lVert \xi \rVert)^{-n-1}$ 이하이고 이 함수의 적분은 유한하다([[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (1)). [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (ii)에 의해 $u$는 두 번 연속미분가능하고 적분 안에서 미분할 수 있다. 괄호 안의 함수를 $\hat{u}$라 하면 $\partial_t^2\hat{u} = -\omega^2\hat{u} = (-4\pi^2c^2\lVert \xi \rVert^2 - \mu)\hat{u}$이므로 방정식이 성립한다. $t = 0$을 넣으면 $\hat{u} = w_0$, $\partial_t\hat{u} = w_1$이어서 초깃값이 나온다. 마지막 문장은 반전 공식의 (3)이다.

**(3).** $f$는 급감소하므로 [[fourier-representation-of-waves|파동방정식의 해의 푸리에 표현]]의 조건 (D)의 (나)를 만족하고, 그 (1)에 의해 방법이 주는 $u$는 초깃값이 $f$, $0$인 하나뿐인 해이다. $\varphi(s) = se^{-\pi s^2}$은 매끄러운 홀함수이고 $f(x) = \varphi(\lVert x \rVert)/\lVert x \rVert$이므로, [[radial-waves|구면파]]의 (2)가 이 해를 $r > 0$에서 $\frac{1}{2r}(\varphi(r + ct) + \varphi(r - ct))$로, $x = 0$에서 $\varphi'(ct)$로 준다. $\varphi'(s) = (1 - 2\pi s^2)e^{-\pi s^2}$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 종 모양으로 눌린 공기]
$n = 3$, $f(x) = e^{-\pi\lVert x \rVert^2}$, $g = 0$인 경우를 절차대로 풀어 봅시다.

첫째, 변환합니다. $\mathsf{F}f(\xi) = e^{-\pi\lVert \xi \rVert^2}$입니다. 둘째와 셋째, 처음 속도가 $0$이므로
$$
\hat{u}(\xi, t) = e^{-\pi\lVert \xi \rVert^2}\cos(2\pi c\lVert \xi \rVert t)
$$
입니다. 넷째, 되돌립니다. 원점에서는 $e^{2\pi i\langle x, \xi \rangle} = 1$이고 적분 안의 함수가 $\rho = \lVert \xi \rVert$만의 함수이므로
$$
\begin{aligned}
&u(0, t) \\
&\ = 4\pi\int_0^\infty \rho^2e^{-\pi\rho^2}\cos(2\pi c\rho t)\,d\rho
\end{aligned}
$$
입니다. $\int_0^\infty e^{-\pi\rho^2}\cos(2\pi\rho s)\,d\rho = \frac{1}{2}e^{-\pi s^2}$을 $s$로 두 번 미분하면
$$
\begin{aligned}
&-4\pi^2\int_0^\infty \rho^2e^{-\pi\rho^2}\cos(2\pi\rho s)\,d\rho \\
&\quad = \tfrac{1}{2}(4\pi^2s^2 - 2\pi)e^{-\pi s^2}
\end{aligned}
$$
이고, $s = ct$를 넣어 정리하면 $u(0, t) = (1 - 2\pi c^2t^2)e^{-\pi c^2t^2}$입니다. (3)의 값과 같습니다.

다섯째, $\mathsf{F}f$는 어떤 거듭제곱보다도 빨리 작아지므로 적분 안에서 미분해도 됩니다. 여섯째는 (2)입니다.

처음에 가운데가 눌려 있었는데, $ct > \frac{1}{\sqrt{2\pi}}$이면 가운데의 값은 음수가 됩니다. 눌린 공기가 퍼져 나간 자리가 잠깐 성겨졌다가 곧 잠잠해집니다.
:::

:::example[주기적으로 미는 힘과 공명]
$n = 1$, $\mu > 0$, $f = g = 0$이고 $h(x, t) = \chi(x)\sin(\sqrt{\mu}\,t)$라 합시다. $\chi$는 급감소하는 함수입니다. (1)에서 $\eta(t) = \mathsf{F}\chi(\xi)\sin(\sqrt{\mu}\,t)$입니다. $\xi = 0$이면 $\omega = \sqrt{\mu}$이고
$$
\begin{aligned}
&\hat{u}(0, t) \\
&\ = \mathsf{F}\chi(0) \cdot \frac{\sin\sqrt{\mu}\,t - \sqrt{\mu}\,t\cos\sqrt{\mu}\,t}{2\mu}
\end{aligned}
$$
입니다. 힘의 빠르기와 추의 빠르기가 같은 주파수에서 떨림이 시간에 비례해 커집니다. 다른 $\xi$에서는 $\omega(\xi) \ne \sqrt{\mu}$여서 $t$에 대해 유계입니다.
:::

:::counterexample[벽이 하나만 있어도 미분이 곱하기가 되지 않는다]
$x > 0$에서만 파동을 생각하고 $x \le 0$에서 $0$으로 늘여 변환해 봅시다. $y$가 $[0, \infty)$에서 두 번 연속미분가능하고 $y$, $y'$, $y''$이 빠르게 작아지면, 부분적분에서
$$
\begin{aligned}
&\int_0^\infty y''(x)e^{-2\pi ix\xi}\,dx \\
&\ = -y'(0) - 2\pi i\xi\,y(0) \\
&\quad - 4\pi^2\xi^2\int_0^\infty y(x)e^{-2\pi ix\xi}\,dx
\end{aligned}
$$
입니다. 벽에서 $y(0) = 0$이라는 것을 알아도 $y'(0)$은 모르는 값이므로 둘째 걸음의 방정식을 적을 수 없습니다.
:::

:::counterexample[다섯째 걸음을 건너뛰면 해가 아닌 것을 얻는다]
$n = 1$, $\mu = 0$, $g = 0$이고 $f(x) = e^{-|x|}$이라 합시다. $\mathsf{F}f(\xi) = \frac{2}{1 + 4\pi^2\xi^2}$이고 이것에 $\cos(2\pi c\xi t)$를 곱한 것은 절대적분가능하므로 되돌리는 적분은 있습니다. 그 값은 $\frac{1}{2}(e^{-|x + ct|} + e^{-|x - ct|})$입니다. 그러나 이 함수는 $x = \pm ct$에서 미분가능하지 않아 이 강의의 뜻의 해가 아닙니다. $\lVert \xi \rVert^2|\mathsf{F}f|$가 $(1 + |\xi|)^{-2}$의 상수배 이하가 아니어서 다섯째 걸음의 조건이 깨져 있습니다.
:::

## 확인 질문

:::check[$n = 1$, $\mu = 0$, $h = 0$, $f = 0$이고 $g(x) = e^{-\pi x^2}$이면 둘째 걸음의 답은 무엇입니까? $\xi = 0$에서의 값은 얼마입니까?]
$\hat{u}(\xi, t) = e^{-\pi\xi^2}\,\dfrac{\sin(2\pi c\xi t)}{2\pi c\xi}$이고 $\xi = 0$에서의 값은 $t$입니다. $c|\xi|$가 분모에 있어도 부호가 사인의 부호와 지워지므로 절댓값을 떼어도 됩니다.
:::

:::check[방정식에 $-2a\,\partial_tu$가 더해지면 어느 걸음이 바뀝니까? $a$는 상수입니다.]
둘째 걸음만 바뀝니다. 상미분방정식이 $\partial_t^2\hat{u} + 2a\,\partial_t\hat{u} + \omega^2\hat{u} = \hat{h}$가 되고 여전히 $\xi$마다 나뉩니다. $a^2$과 $\omega(\xi)^2$의 크기에 따라 떨면서 줄어드는 주파수와 떨지 않는 주파수가 갈립니다.
:::
