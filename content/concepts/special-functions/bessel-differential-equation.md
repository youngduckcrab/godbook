---
title: 베셀 방정식
title_en: Bessel's Equation
aliases: [베셀 미분방정식, "Bessel's differential equation", "Bessel equation"]
kind: theorem
field: special-functions
msc: ["33C10", "34A30"]
level: undergrad
summary: "베셀 함수가 x²y″ + xy′ + (μx² − ν²)y = 0 의 해를 준다는 것을 보인다. 차수가 정수가 아니면 J_ν 와 J_{−ν} 가 해 공간의 기저이고, ν ≥ 0 이면 0 근처에서 유계인 해는 하나의 상수배뿐이다. √x 를 곱해 1계 항을 없앤 방정식도 얻는다."
requires: [bessel-function, gamma-limit-product, euler-sine-product-and-reflection-formula, cosine-and-sine, periodicity-of-trigonometric-functions, definition-of-pi, complex-derivative, real-power, square-root-exists, higher-derivative, derivative-rules, chain-rule, derivative-and-monotonicity, interval, linear-equation-of-order-n, solution-space-of-order-n-equation, wronskian, one-sided-limit, function-diverges-to-infinity, equation-with-a-regular-singular-point, frobenius-series-solution, second-solution-at-a-regular-singular-point]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, 베셀 방정식의 보기, 식 (4.59)–(4.77) (pp.122–125); Problem 4.10 의 (ii) (p.127); Problem 5.31 (p.175)"
    checked: original
    note: "출처는 방정식에 급수를 넣어 계수를 구하고 그 해의 상수배로 베셀 함수를 정한다. 차수가 0 이상인 정수일 때 로그가 든 둘째 해를 구하는 (4.67)–(4.77)은 반례 '정수 차수에서의 $\\operatorname{J}_n$과 $\\operatorname{J}_{-n}$'과 겹친다. (2)의 론스키안은 Problem 4.10 의 (ii)이고, 거기 적힌 도움말(상수라는 것과 0 에서의 값)을 따라 증명했다. (4)에서 √x 를 곱하는 변환은 Problem 5.31 의 도움말과 견줄 수 있다. 이 항목은 급수의 도함수에 관한 등식으로 방정식을 확인하고, x² 의 계수 μ 를 실수로 넓혔다."
  - ref: lebl-diffyqs
    loc: "5.1절, Example 5.1.1 (p.274); 7.3.3소절 Bessel functions (pp.347–349), Example 7.3.4 (pp.349–350)"
    checked: original
    note: "쪽수는 6.12판 PDF 로 확인했다. 베셀 방정식의 결정방정식과 두 급수해를 적고, 차수가 정수가 아니면 J_p 와 J_{−p} 가 일차독립이라는 것을 증명 없이 적는다. 정수 차수의 둘째 해가 0 의 오른쪽에서 ±∞ 로 간다는 문장(p.349)은 (3)의 마지막 부분에 해당한다. (1)의 (xy′)′ 꼴은 Example 5.1.1 의 것이고, 변수를 λ배 해 J_0(λx) 를 얻는 것은 Example 7.3.4 와 같은 계산이다."
  - ref: hill-bessel-zeros
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "베셀 함수를 0 으로 갈 때 유계로 남는 해로 소개한다. (3)이 그 말을 차수가 0 이상일 때 증명한 것이다."
  - ref: langowski-nowak-bessel-zeros
    loc: "2절, 식 (12) (p.4)"
    checked: original
    note: "√x 를 곱한 함수가 만족하는 미분 연산자를 적는다. (4)의 방정식의 왼쪽에서 부호를 바꾸고 μ 의 항을 뺀 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu$와 정함수 $\mathcal{C}_\nu$는 [[bessel-function|베셀 함수]]의 것이다. 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], 양수의 실수 거듭제곱은 [[real-power]], 제곱근은 [[square-root-exists]]의 것이다. 구간은 [[interval]], $2$번 미분가능과 $y''$은 [[higher-derivative|고계 도함수]], 2계 동차 선형 방정식과 그 해는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]], 해 공간은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]], 론스키안 $\operatorname{Wr}$는 [[wronskian|론스키안]]의 것이다. $0^+$에서 $\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

$\nu$와 $\mu$를 실수라 하고, $J$를 $(0, \infty)$이거나 $R > 0$인 실수 $R$에 대한 $(0, R)$이라 하자. $J$ 위의 2계 동차 선형 방정식 $y'' + \frac{1}{x}y' + \bigl(\mu - \frac{\nu^2}{x^2}\bigr)y = 0$을 $x^2$을 곱한 꼴
$$
x^2y'' + xy' + (\mu x^2 - \nu^2)y = 0
$$
로 쓰고, $J$ 위의 **$(\mu, \nu)$의 베셀 방정식**이라 한다. $\mu = 1$인 것이 차수가 $\nu$인 **베셀 방정식**(Bessel's equation)이다. $x > 0$에서
$$
u_{\nu,\mu}(x) = \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathcal{C}_\nu\Bigl(-\frac{\mu x^2}{4}\Bigr)
$$
으로 둔다. $u_{\nu,1} = \operatorname{J}_\nu$이다. 다음이 성립한다.

1. (**해**) $u_{\nu,\mu}$와 $u_{-\nu,\mu}$는 $(0, \infty)$ 위에서 $(\mu, \nu)$의 베셀 방정식의 해이다. $\lambda > 0$이면 모든 $x > 0$에서
   $$
   \operatorname{J}_\nu(\lambda x) = \lambda^\nu\,u_{\nu,\lambda^2}(x)
   $$
   이고, 따라서 $x$에서의 값이 $\operatorname{J}_\nu(\lambda x)$인 함수는 $(\lambda^2, \nu)$의 베셀 방정식의 해이다. 또 $y$가 $J$ 위에서 $(\mu, \nu)$의 베셀 방정식의 해인 것은 정확히 $y$가 $2$번 미분가능하고 모든 $x \in J$에서 다음이 성립할 때이다.
   $$
   (xy')' + \Bigl(\mu x - \frac{\nu^2}{x}\Bigr)y = 0
   $$
2. (**론스키안과 기저**) 모든 $x > 0$에서
   $$
   \operatorname{Wr}(\operatorname{J}_\nu, \operatorname{J}_{-\nu})(x) = -\frac{2\sin(\pi\nu)}{\pi x}
   $$
   이다. $\operatorname{J}_\nu$와 $\operatorname{J}_{-\nu}$가 $(0, \infty)$ 위의 차수가 $\nu$인 베셀 방정식의 해 공간의 기저인 것은 정확히 $\nu$가 정수가 아닐 때이다.
3. (**$0$ 근처에서 유계인 해**) $\nu \ge 0$이고 $y$가 $J$ 위에서 $(\mu, \nu)$의 베셀 방정식의 해라 하자. 다음 둘은 서로 같은 말이다.
   - (a) 실수 $c$가 있어 모든 $x \in J$에서 $y(x) = cu_{\nu,\mu}(x)$이다.
   - (b) 양의 실수 $\delta$와 실수 $M$이 있어 $x < \delta$인 모든 $x \in J$에서 $|y(x)| \le M$이다.

   (a)가 성립하지 않으면 $|y|$는 $0^+$에서 $\infty$로 발산한다. $\mu \le 0$이면 모든 $x > 0$에서 $u_{\nu,\mu}(x) > 0$이다.
4. (**1계 항 없애기**) $2$번 미분가능한 함수 $y : J \to \mathbb{R}$에 대하여 $v(x) = \sqrt{x}\,y(x)$로 두자. $y$가 $J$ 위에서 $(\mu, \nu)$의 베셀 방정식의 해인 것은 정확히 $v$가 $J$ 위에서
   $$
   v'' + \Bigl(\mu - \frac{\nu^2 - \frac{1}{4}}{x^2}\Bigr)v = 0
   $$
   의 해일 때이다. 특히 $\lambda > 0$이면 $x$에서의 값이 $\sqrt{x}\,\operatorname{J}_\nu(\lambda x)$인 함수는 $\mu = \lambda^2$인 이 방정식의 해이다.
:::

:::english
The Bessel function $\operatorname{J}_\nu$ and the entire function $\mathcal{C}_\nu$ are those of the entry on Bessel functions. The sine, the number $\pi$, real powers of positive numbers and square roots are those of their entries. Intervals, twice differentiable functions and $y''$ are those of the entries on intervals and on higher derivatives; second order homogeneous linear equations and their solutions, solution spaces and the Wronskian $\operatorname{Wr}$ are those of the entries on linear equations of order n, on their solution spaces and on the Wronskian. Divergence to $\infty$ at $0^+$ is as in the entry on functions diverging to infinity.

Let $\nu$ and $\mu$ be real, and let $J$ be $(0, \infty)$ or $(0, R)$ for a real number $R > 0$. The second order homogeneous linear equation $y'' + \frac{1}{x}y' + \bigl(\mu - \frac{\nu^2}{x^2}\bigr)y = 0$ on $J$ is written after multiplication by $x^2$ as
$$
x^2y'' + xy' + (\mu x^2 - \nu^2)y = 0
$$
and called the Bessel equation of $(\mu, \nu)$ on $J$. The case $\mu = 1$ is Bessel's equation of order $\nu$. For $x > 0$ put
$$
u_{\nu,\mu}(x) = \Bigl(\frac{x}{2}\Bigr)^{\nu}\,\mathcal{C}_\nu\Bigl(-\frac{\mu x^2}{4}\Bigr) .
$$
Then $u_{\nu,1} = \operatorname{J}_\nu$. The following hold.

1. (Solutions) $u_{\nu,\mu}$ and $u_{-\nu,\mu}$ are solutions of the Bessel equation of $(\mu, \nu)$ on $(0, \infty)$. If $\lambda > 0$, then for all $x > 0$
   $$
   \operatorname{J}_\nu(\lambda x) = \lambda^\nu\,u_{\nu,\lambda^2}(x) ,
   $$
   so the function with value $\operatorname{J}_\nu(\lambda x)$ at $x$ is a solution of the Bessel equation of $(\lambda^2, \nu)$. Moreover, $y$ is a solution of the Bessel equation of $(\mu, \nu)$ on $J$ exactly when $y$ is twice differentiable and for all $x \in J$
   $$
   (xy')' + \Bigl(\mu x - \frac{\nu^2}{x}\Bigr)y = 0 .
   $$
2. (Wronskian and basis) For all $x > 0$
   $$
   \operatorname{Wr}(\operatorname{J}_\nu, \operatorname{J}_{-\nu})(x) = -\frac{2\sin(\pi\nu)}{\pi x} .
   $$
   The functions $\operatorname{J}_\nu$ and $\operatorname{J}_{-\nu}$ form a basis of the solution space of Bessel's equation of order $\nu$ on $(0, \infty)$ exactly when $\nu$ is not an integer.
3. (Solutions bounded near $0$) Let $\nu \ge 0$ and let $y$ be a solution of the Bessel equation of $(\mu, \nu)$ on $J$. The following two statements are equivalent.
   - (a) There is a real number $c$ with $y(x) = cu_{\nu,\mu}(x)$ for all $x \in J$.
   - (b) There are a positive real number $\delta$ and a real number $M$ with $|y(x)| \le M$ for all $x \in J$ with $x < \delta$.

   If (a) fails, $|y|$ diverges to $\infty$ at $0^+$. If $\mu \le 0$, then $u_{\nu,\mu}(x) > 0$ for all $x > 0$.
4. (Removing the first order term) For a twice differentiable function $y : J \to \mathbb{R}$ put $v(x) = \sqrt{x}\,y(x)$. Then $y$ is a solution of the Bessel equation of $(\mu, \nu)$ on $J$ exactly when $v$ is a solution on $J$ of
   $$
   v'' + \Bigl(\mu - \frac{\nu^2 - \frac{1}{4}}{x^2}\Bigr)v = 0 .
   $$
   In particular, if $\lambda > 0$, the function with value $\sqrt{x}\,\operatorname{J}_\nu(\lambda x)$ at $x$ is a solution of this equation with $\mu = \lambda^2$.
:::

## 직관

원판 모양 북의 떨림을 반지름 방향과 각 방향으로 나누면 반지름 쪽에 베셀 방정식이 남습니다. $\nu$는 각 방향의 물결 수에서, $\mu$는 떨림의 빠르기에서 옵니다.

방정식의 두 끝을 따로 보면 해의 모양이 짐작됩니다. $x$가 $0$에 가까우면 $\mu x^2$은 $\nu^2$에 견주어 작아서, $\nu \ne 0$일 때 방정식은 오일러 방정식 $x^2y'' + xy' - \nu^2y = 0$과 비슷하고 그 해는 $x^\nu$과 $x^{-\nu}$입니다. 하나는 얌전하고 하나는 터집니다. 북의 한가운데에서 값이 터지면 안 되므로 얌전한 쪽만 남는데, 이것이 (3)입니다.

$x$가 크면 (4)의 꼴이 알기 쉽습니다. $\mu = 1$일 때 $\frac{\nu^2 - 1/4}{x^2}$은 $0$에 가까워지므로 $v'' + v = 0$과 비슷해지고, $v$는 사인과 코사인처럼 움직이리라 짐작할 수 있습니다. $v = \sqrt{x}\,y$이므로 $y$는 진폭이 $\frac{1}{\sqrt{x}}$에 비례해 줄어드는 떨림이 됩니다. $\nu = \pm\frac{1}{2}$이면 없어질 항이 처음부터 없어서 짐작이 아니라 등식입니다.

## 증명

:::idea
$x\frac{d}{dx}$를 두 번 하면 $x^2y'' + xy'$이 된다. 이 연산을 $x^\nu\,\mathcal{C}_\nu(w)$에 쓰면 $\mathcal{C}_\nu$의 점화식으로 정리된다. (3)은 확정 특이점의 일반론에서 나온다.
:::

:::hint
$w = -\frac{\mu x^2}{4}$이면 $x\frac{dw}{dx} = 2w$이다.
:::

:::hint
두 해의 론스키안을 $W$라 하면 $W' = -\frac{1}{x}W$이다. $xW$의 도함수는 무엇인가?
:::

:::proof
**1단계: $\mathcal{C}_\nu$의 방정식.** [[bessel-function|베셀 함수]]의 (1)의 (ii)에서 $\nu$를 $\nu + 1$로 바꾸고 (1)의 (i)의 $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$, $\mathcal{C}_\nu'' = \mathcal{C}_{\nu+2}$를 쓰면, 모든 $w$에서
$$
w\,\mathcal{C}_\nu''(w) + (\nu + 1)\,\mathcal{C}_\nu'(w) = \mathcal{C}_\nu(w)
$$
이다.

**2단계: (1)의 해.** $x > 0$에서 $w = -\frac{\mu x^2}{4}$으로 두고, $(0, \infty)$ 위의 미분가능한 함수 $h$에 대하여 $(\theta h)(x) = xh'(x)$로 쓰자. $h$가 $2$번 미분가능하면 $\theta\theta h = x(xh')' = x^2h'' + xh'$이다. [[complex-derivative|복소 미분]]의 (6)에 의해 $\mathcal{C}_\nu$, $\mathcal{C}_\nu'$을 실수로 제한한 함수는 미분가능하고 도함수는 $\mathcal{C}_\nu'$, $\mathcal{C}_\nu''$을 제한한 것이다. $F$가 이런 함수이면 $x\frac{dw}{dx} = 2w$이므로 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)와 [[chain-rule]]의 (2), [[real-power]]의 (7)에 의해
$$
\begin{aligned}
&\theta\bigl(x^\nu F(w)\bigr) \\
&\quad = x^\nu\bigl(\nu F(w) + 2wF'(w)\bigr)
\end{aligned}
$$
이다. 괄호 안의 $\nu F(w) + 2wF'(w)$에 이 식을 한 번 더 쓰면, $F = \mathcal{C}_\nu$에서
$$
\begin{aligned}
&\theta\theta\bigl(x^\nu F(w)\bigr) - \nu^2x^\nu F(w) \\
&\quad = x^\nu\bigl(4w^2F''(w) \\
&\qquad + 4(\nu + 1)wF'(w)\bigr) \\
&\quad = 4w\,x^\nu F(w) \\
&\quad = -\mu x^2\,x^\nu F(w)
\end{aligned}
$$
이다. 둘째 등호가 1단계이다. 양변에 $2^{-\nu}$을 곱하면 $u_{\nu,\mu}$가 해라는 식이다. 방정식에는 $\nu^2$만 들어 있으므로 $\nu$ 대신 $-\nu$를 쓰면 $u_{-\nu,\mu}$도 해이다.

$\lambda > 0$이면 $\bigl(\frac{\lambda x}{2}\bigr)^\nu = \lambda^\nu\bigl(\frac{x}{2}\bigr)^\nu$이고 $-\frac{(\lambda x)^2}{4} = -\frac{\lambda^2x^2}{4}$이므로 $\operatorname{J}_\nu(\lambda x) = \lambda^\nu\,u_{\nu,\lambda^2}(x)$이다. 마지막 꼴은 $(xy')' = xy'' + y'$이므로 방정식을 $x$로 나눈 것이다.

**3단계: (2).** $W = \operatorname{Wr}(\operatorname{J}_\nu, \operatorname{J}_{-\nu})$라 하자. 두 함수는 $y'' + \frac{1}{x}y' + \bigl(1 - \frac{\nu^2}{x^2}\bigr)y = 0$의 해이므로 [[wronskian|론스키안]]의 (3)의 (ii)에 의해 $W' = -\frac{1}{x}W$이다. 따라서 $(xW)' = W + xW' = 0$이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $xW(x)$는 상수이다. 론스키안의 (5)에 의해
$$
\begin{aligned}
&xW(x) \\
&\ = \bigl(x^{-\nu}\operatorname{J}_\nu(x)\bigr)\bigl(x^{1+\nu}\operatorname{J}_{-\nu}'(x)\bigr) \\
&\quad - \bigl(x^{1-\nu}\operatorname{J}_\nu'(x)\bigr)\bigl(x^{\nu}\operatorname{J}_{-\nu}(x)\bigr)
\end{aligned}
$$
이다. [[bessel-function|베셀 함수]]의 (4)의 (i)을 차수 $\nu$와 $-\nu$에 쓰면 오른쪽은 $0$에서 오른쪽에서
$$
\begin{aligned}
&-\nu\,\mathsf{G}(\nu + 1)\,\mathsf{G}(1 - \nu) \\
&\quad - \nu\,\mathsf{G}(\nu + 1)\,\mathsf{G}(1 - \nu)
\end{aligned}
$$
로 수렴한다([[one-sided-limit|한쪽 극한]]의 (5)와 (8)). [[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (4)의 (i)에 의해 $\nu\,\mathsf{G}(\nu + 1) = \mathsf{G}(\nu)$이므로 이 값은 $-2\,\mathsf{G}(\nu)\,\mathsf{G}(1 - \nu)$이다. [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해
$$
\begin{aligned}
&\mathsf{G}(\nu)\,\mathsf{G}(1 - \nu) \\
&\quad = \frac{\exp(\pi i\nu) - \exp(-\pi i\nu)}{2\pi i} \\
&\quad = \frac{\sin(\pi\nu)}{\pi}
\end{aligned}
$$
이다. $xW(x)$는 상수이므로 모든 $x > 0$에서 이 극한과 같다.

론스키안의 (4)에 의해 두 함수가 기저인 것은 정확히 $W(x) \ne 0$인 $x$가 있을 때, 곧 $\sin(\pi\nu) \ne 0$일 때이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 이것은 $\nu$가 정수가 아니라는 것이다.

**4단계: (3).** $p$를 값이 $1$인 상수함수, $q(x) = \mu x^2 - \nu^2$이라 하면 $(\mu, \nu)$의 베셀 방정식은 [[equation-with-a-regular-singular-point|확정 특이점을 갖는 방정식]]의 뜻으로 $J$ 위의 $(p, q)$의 방정식이다. $p_0 = 1$, $q_0 = -\nu^2$이므로 결정다항식은 $\rho(\rho - 1) + \rho - \nu^2 = \rho^2 - \nu^2$이고 실근은 $r = \nu$와 $s = -\nu$이다. $\nu > 0$이면 $r > 0 > s$이고 $\nu = 0$이면 $r = s = 0$이므로 [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (5)의 가정이 성립한다.

$r = \nu$의 프로베니우스 급수해 $y_1$이 $u_{\nu,\mu}$의 상수배라는 것만 보이면 된다. $c_0 = 2^{-\nu}\,\mathsf{G}(\nu + 1)$은 [[bessel-function|베셀 함수]]의 (1)의 (iv)에 의해 양수이고,
$$
\begin{aligned}
&c_0^{-1}u_{\nu,\mu}(x) \\
&\ = x^\nu\sum_{k=0}^{\infty} \frac{(-\mu)^k\,\mathsf{G}(\nu + k + 1)}{4^k\,k!\,\mathsf{G}(\nu + 1)}\,x^{2k}
\end{aligned}
$$
이다. 이것은 $x^\nu$과, 홀수 번째 계수가 $0$이고 $0$번째 계수가 $1$이며 모든 실수에서 수렴하는 멱급수의 곱이고, 2단계에 의해 해이다. [[frobenius-series-solution|프로베니우스 급수해]]의 (4)의 유일성에 의해 $J$에서 $y_1 = c_0^{-1}u_{\nu,\mu}$이다. 따라서 둘째 해 항목의 (5)가 (a)와 (b)가 같다는 것과 그 뒤의 문장을 준다. $\mu \le 0$이면 $-\frac{\mu x^2}{4} \ge 0$이므로 베셀 함수 항목의 (1)의 (iv)에 의해 $\mathcal{C}_\nu\bigl(-\frac{\mu x^2}{4}\bigr) > 0$이다.

**5단계: (4).** $v = x^{1/2}y$이므로 $v$도 $2$번 미분가능하고
$$
\begin{aligned}
v' &= x^{1/2}y' + \frac{1}{2}x^{-1/2}y, \\
v'' &= x^{1/2}y'' + x^{-1/2}y' - \frac{1}{4}x^{-3/2}y
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&v'' + \Bigl(\mu - \frac{\nu^2 - \frac{1}{4}}{x^2}\Bigr)v \\
&\ = x^{1/2}\Bigl(y'' + \frac{1}{x}y' + \Bigl(\mu - \frac{\nu^2}{x^2}\Bigr)y\Bigr)
\end{aligned}
$$
이다. $x^{1/2} \ne 0$이므로 한쪽이 모든 $x \in J$에서 $0$인 것은 다른 쪽이 그런 것과 같다. 마지막 문장은 (1)과 함께 쓴 것이다.
:::

## 예시와 반례

:::example[$\nu = \pm\frac{1}{2}$에서 기저를 모두 구하기]
$\nu = \frac{1}{2}$, $\mu = 1$이면 (4)의 방정식은 $v'' + v = 0$이고, $v = \sin x$와 $v = \cos x$가 해입니다. 따라서
$$
\frac{\sin x}{\sqrt{x}}, \quad \frac{\cos x}{\sqrt{x}}
$$
는 차수가 $\frac{1}{2}$인 베셀 방정식의 해입니다. $0$ 근처에서 앞의 것은 $|\sin x| \le x$이므로 유계이고, 뒤의 것은 $\infty$로 발산합니다. (3)에 의해 $\operatorname{J}_{1/2}$은 앞의 것의 상수배입니다.
:::

:::example[$\mu = 0$인 경우]
$\mu = 0$이면 방정식은 오일러 방정식 $x^2y'' + xy' - \nu^2y = 0$입니다. $\mathcal{C}_\nu(0) = \mathsf{G}(\nu + 1)$이므로 $u_{\nu,0}(x) = \mathsf{G}(\nu + 1)\bigl(\frac{x}{2}\bigr)^\nu$입니다. $\nu > 0$이면 해 전체는 $ax^\nu + bx^{-\nu}$이고, $0$ 근처에서 유계인 것은 $b = 0$인 것뿐입니다. (3)이 말하는 것이 이 경우에는 그대로 보입니다.
:::

:::counterexample[정수 차수에서의 $\operatorname{J}_n$과 $\operatorname{J}_{-n}$]
$\nu = n$이 정수이면 $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$이므로 두 해는 일차종속이고, (2)의 론스키안도 $0$입니다. 이때 $\operatorname{J}_n$과 함께 기저를 이루는 해는 (3)에 의해 $0^+$에서 절댓값이 $\infty$로 발산합니다. $n = 0$이면 [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]의 (2)에 의해 $\operatorname{J}_0(x)\ln x$에 멱급수를 더한 꼴의 해가 있습니다.
:::

:::counterexample[음의 차수로 본 (3)]
(3)에서 $\nu \ge 0$을 빼고 $u_{\nu,\mu}$를 그대로 쓰면 거짓이 됩니다. $\nu = -\frac{1}{2}$, $\mu = 1$이면 $u_{\nu,\mu} = \operatorname{J}_{-1/2}$은 (a)를 $c = 1$로 만족하지만 $0$ 근처에서 유계가 아닙니다. 방정식에는 $\nu^2$만 나오므로, 차수가 음수이면 $|\nu|$로 바꾸어 (3)을 씁니다.
:::

## 확인 질문

:::check[$\operatorname{J}_0$으로 푸는 초깃값 문제]
$(0, 1)$ 위에서 $x^2y'' + xy' + 9x^2y = 0$의 해 $y$가 $0$에서 오른쪽에서 $5$로 수렴합니다. $y$를 구하십시오.

**답.** $(\mu, \nu) = (9, 0)$의 베셀 방정식입니다. $y$는 $0$에서 오른쪽에서 수렴하므로 $0$ 근처에서 유계이고, (3)에 의해 $u_{0,9}$의 상수배입니다. (1)에 의해 $u_{0,9}(x) = \operatorname{J}_0(3x)$이고 이 함수는 $0$에서 오른쪽에서 $1$로 수렴하므로 $y(x) = 5\operatorname{J}_0(3x)$입니다.
:::

:::check[론스키안의 부호]
$0 < \nu < 1$이고 $x_0 > 0$에서 $\operatorname{J}_\nu(x_0) = 0$이라 합시다. $\operatorname{J}_\nu'(x_0)$과 $\operatorname{J}_{-\nu}(x_0)$의 부호는 어떤 관계입니까?

**답.** $x_0$에서 론스키안은 $-\operatorname{J}_\nu'(x_0)\operatorname{J}_{-\nu}(x_0)$이고 (2)에 의해 $-\frac{2\sin(\pi\nu)}{\pi x_0}$입니다. $0 < \pi\nu < \pi$이므로 $\sin(\pi\nu) > 0$이고, 따라서 $\operatorname{J}_\nu'(x_0)\operatorname{J}_{-\nu}(x_0) = \frac{2\sin(\pi\nu)}{\pi x_0} > 0$입니다. 두 수는 모두 $0$이 아니고 부호가 같습니다.
:::
