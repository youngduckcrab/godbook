---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "1.3절 1.3.4소절 Exercises, 연습문제 1.3.1 (p.38) — 문제 '$y' = -xy^{-1}$, $y(0) = r$인 반원'과 비슷한 방정식(y′ = x/y)"
  - ref: lebl-diffyqs
    loc: "1.5절 1.5.2소절 Bernoulli equations (p.47)와 1.5.4소절 Exercises, 연습문제 1.5.1 (p.49) — 문제 '$y' = y + \\exp(-x)\\,y^2$, $y(0) = 1$의 양수인 해'와 같은 발상(베르누이 방정식을 y^{1−n} 으로 바꿔 선형 방정식으로)"
  - ref: teschl-ode-dynamical-systems
    loc: "1.4. Finding explicit solutions, Bernoulli equation (1.54)–(1.56) (p.15) — 문제 '$y' = y + \\exp(-x)\\,y^2$, $y(0) = 1$의 양수인 해'와 같은 발상"
  - ref: lebl-diffyqs
    loc: "2.1절 2.1.1소절 Exercises, 연습문제 2.1.4 (p.82) — 문제 '오른쪽 항이 둘로 나뉜 $y' = -y + 1 + \\exp(x)$'의 1과 같은 발상(2계 선형 방정식에서 오른쪽 항의 합)"
  - ref: lebl-diffyqs
    loc: "1.1절 Example 1.1.4 (p.23) — 문제 '$y' = y^2$의 두 해의 합'과 같은 방정식(해 1/(C − x))"
added: 2026-12-03
---

:::exercise[$y'' = x^{-2}$, $y(1) = 0$, $y'(1) = 0$]
$\mathbb{R}_{>0}$ 위에서 2번 미분가능하고 모든 $x$에서 $u''(x) = x^{-2}$이며(여기서 $x^{-2}$는 $x^2$의 역수 $(x^2)^{-1}$이다) $u(1) = 0$, $u'(1) = 0$인 함수 $u : \mathbb{R}_{>0} \to \mathbb{R}$를 구하라. 또 모든 $x \in \mathbb{R}_{>0}$에서 $0 \le u(x)$이고, $u(x) = 0$인 것은 정확히 $x = 1$일 때임을 보여라.
:::

:::solution
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $I = \mathbb{R}_{>0}$은 구간이고, $f(x) = (x^2)^{-1} = x^{-1}x^{-1}$로 정한 $f : I \to \mathbb{R}$는 연속함수 $x^{-1}$(자연로그의 머리말)의 곱이므로 연속함수이다([[continuity-of-sum-and-product|연속함수의 합과 곱]]).

**구하기.** [[ode-integral-solutions|적분으로 푸는 방정식]]의 (3)을 $I' = I$, $a = 1$로 쓴다. 그 (3)에 의해 2번 미분가능하고 $u'' = f$, $u(1) = 0$, $u'(1) = 0$인 함수는 정확히 하나 있고, 그것은 모든 $x \in I$에서
$$
u(x) = 0 + 0 \cdot (x - 1) + \int_1^x \Phi_1
$$
인 함수이다. 여기서 $\Phi_1(t) = \int_1^t f$이다.

$G(s) = -s^{-1}$로 정한 $G : I \to \mathbb{R}$는 [[derivative-rules|미분법]]의 (5)(역수의 법칙)와 (1), 항등함수의 도함수가 $1$이라는 것(원시함수와 거듭제곱의 적분의 (3)의 $n = 0$)에 의해 미분가능하고 $G'(s) = -\bigl(-1 \cdot (s^2)^{-1}\bigr) = (s^2)^{-1}$이므로 $f$의 원시함수이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\Phi_1(t) = G(t) - G(1) = 1 - t^{-1}
$$
이다. 상수함수 $1$은 원시함수 $t$를 가지고(같은 항목의 (3)), $t^{-1}$의 적분은 자연로그의 (5)와 (1)에 의해 $\int_1^x t^{-1}\,dt = \ln x - \ln 1 = \ln x$이다. [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해
$$
\begin{aligned}
u(x) &= \int_1^x 1\,dt - \int_1^x t^{-1}\,dt \\
&= x - 1 - \ln x
\end{aligned}
$$
이다.

**부호.** 자연로그의 (6)에 의해 모든 $x \in I$에서 $\ln x \le x - 1$이므로 $0 \le u(x)$이다. 같은 (6)에 의해 $x \ne 1$이면 $\ln x < x - 1$이어서 $0 < u(x)$이고, $x = 1$이면 $u(1) = 0$이다. 따라서 $u(x) = 0$인 것은 정확히 $x = 1$일 때이다.
:::

:::exercise[$y' = -xy^{-1}$, $y(0) = r$인 반원]
$r$이 양수라 하자. $I = \mathbb{R}$, $J = \mathbb{R}_{>0}$, $f(x) = -x$, $g(y) = y^{-1}$로 두고 [[separable-equation|변수분리형 방정식]]의 초깃값 문제
$$
y' = -x\,y^{-1}, \qquad y(0) = r
$$
를 생각한다(해의 값은 $J$에 들어야 한다).

1. 그 항목의 (1)의 $G$, $K$, $H$, $\Phi$, $I^*$를 하나씩 구하라.
2. $0$을 품는 구간 $I'$ 위에서 해가 있는 것은 정확히 $I'$의 모든 원소 $x$가 $-r < x < r$을 만족할 때이고, 그때 해는 $u(x) = \sqrt{r^2 - x^2}$뿐임을 보여라.
:::

:::solution
$\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]]의 것이고 구간이다. $f$는 연속함수이고, $g$는 자연로그의 머리말에 의해 연속함수이다. $J$의 모든 $y$에서 $g(y) \ne 0$이므로 [[separable-equation|변수분리형 방정식]]의 (1)을 쓸 수 있다.

**1.** $J$의 모든 $y$에서 $1/g(y) = (y^{-1})^{-1} = y$이다. $G(y) = y^2/2$로 정한 $G : J \to \mathbb{R}$는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)($n = 1$)에 의해 $1/g$의 원시함수이다.

$K = G(J) = \mathbb{R}_{>0}$이다. $y \in J$이면 $0 < y$이므로 $0 < y^2/2$이다. 거꾸로 $z \in \mathbb{R}_{>0}$이면 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 < \sqrt{2z}$이고 $G(\sqrt{2z}) = \sqrt{2z}\sqrt{2z}/2 = z$이다. 따라서 $G$의 역함수 $H : K \to J$는 $H(z) = \sqrt{2z}$이다.

$x_0 = 0$, $y_0 = r$이므로 같은 항목의 (1)의 (iii)의 $\Phi$는 원시함수와 거듭제곱의 적분의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해
$$
\begin{aligned}
\Phi(x) &= G(r) + \int_0^x (-t)\,dt \\
&= \frac{r^2}{2} - \frac{x^2}{2}
\end{aligned}
$$
이다. $I^* = \{x \in \mathbb{R} : -r < x < r\}$임을 보인다. $-r < x < r$이고 $t$가 $0$과 $x$ 사이에 있으면 $|t| \le |x| < r$이므로 $t^2 < r^2$이고 $\Phi(t) > 0$, 곧 $\Phi(t) \in K$이다. 거꾸로 $x \le -r$이거나 $r \le x$이면 $|x| \ge r$이므로 $x^2 \ge r^2$이고, $0$과 $x$ 사이에 있는 $t = x$에서 $\Phi(x) \le 0$이어서 $\Phi(x) \notin K$이다. 따라서 $x \notin I^*$이다.

**2.** 변수분리형 방정식의 (1)의 (iii)에 의해 $0$을 품는 구간 $I' \subseteq \mathbb{R}$ 위의 해가 있는 것은 정확히 $I' \subseteq I^*$일 때이고, 그때 해는 하나뿐이며 모든 $x \in I'$에서
$$
u(x) = H(\Phi(x)) = \sqrt{r^2 - x^2}
$$
이다. 1에서 $I^* = \{x : -r < x < r\}$이므로 결론을 얻는다. 특히 $r$이나 $-r$을 품는 구간 위에서는 해가 없다. 해의 그래프는 원 $x^2 + y^2 = r^2$의 위쪽 절반에서 끝의 두 점을 뺀 것이다.
:::

:::exercise[오른쪽 항이 둘로 나뉜 $y' = -y + 1 + \exp(x)$]
$I$가 구간이고 $a$, $b_1$, $b_2 : I \to \mathbb{R}$가 연속함수이며, $I' \subseteq I$가 구간이라 하자.

1. $u_1$이 $I'$ 위에서 $y' = a(x)\,y + b_1(x)$의 해이고 $u_2$가 $I'$ 위에서 $y' = a(x)\,y + b_2(x)$의 해이면, $u_1 + u_2$는 $I'$ 위에서 $y' = a(x)\,y + b_1(x) + b_2(x)$의 해이고, 실수 $c$에 대하여 $cu_1$은 $I'$ 위에서 $y' = a(x)\,y + cb_1(x)$의 해임을 보여라.
2. $I = \mathbb{R}$에서 값이 $1$인 상수함수와 $\tfrac{1}{2}\exp(x)$가 각각 $y' = -y + 1$, $y' = -y + \exp(x)$의 해임을 확인하고, 1과 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 진술을 써서 초깃값 문제 $y' = -y + 1 + \exp(x)$, $y(0) = y_0$의 $\mathbb{R}$ 위의 해를 구하라.
:::

:::solution
1계 선형 방정식과 그 해는 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 것이고, 구간 위의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이다. $F(x, y) = a(x)y + b(x)$ 꼴의 함수는 $b$가 연속이면 $I \times \mathbb{R}$ 위에서 연속이므로 해의 정의가 쓰인다(1계 선형 방정식의 머리말).

**1.** $u_1$, $u_2$는 미분가능한 함수이므로 [[derivative-rules|미분법]]의 (6)에 의해 $u_1 + u_2$와 $cu_1$도 미분가능한 함수이고, 모든 $x \in I'$에서
$$
\begin{aligned}
(u_1 + u_2)'(x) &= a(x)u_1(x) + b_1(x) \\
&\quad + a(x)u_2(x) + b_2(x) \\
&= a(x)\bigl(u_1(x) + u_2(x)\bigr) \\
&\quad + b_1(x) + b_2(x)
\end{aligned}
$$
이고 $(cu_1)'(x) = c\bigl(a(x)u_1(x) + b_1(x)\bigr) = a(x)\bigl(cu_1(x)\bigr) + cb_1(x)$이다. $b_1 + b_2$와 $cb_1$은 연속함수이므로 두 곡선은 각각 말한 방정식의 해이다.

**2.** 상수함수 $1$의 도함수는 $0$이고 $-1 + 1 = 0$이므로 $1$은 $y' = -y + 1$의 해이다. $v(x) = \tfrac{1}{2}\exp(x)$는 미분법의 (1)과 [[exponential-function|지수함수]]의 (3)에 의해 $v'(x) = \tfrac{1}{2}\exp(x)$이고, $-v(x) + \exp(x) = \tfrac{1}{2}\exp(x)$이므로 $v$는 $y' = -y + \exp(x)$의 해이다. 1에 의해 $u_1(x) = 1 + \tfrac{1}{2}\exp(x)$는 $\mathbb{R}$ 위에서 $y' = -y + 1 + \exp(x)$의 해이다.

1계 선형 방정식의 (6)에 의해 $\mathbb{R}$ 위의 해 $u$는 정확히 $u - u_1$이 $y' = -y$의 해인 함수이고, 같은 항목의 (5)($k = -1$)에 의해 그런 $u - u_1$은 실수 $C$에 대하여 $C\exp(-x)$이다. $u(0) = y_0$이려면 지수함수의 (1)에 의해 $1 + \tfrac{1}{2} + C = y_0$, 곧 $C = y_0 - \tfrac{3}{2}$이어야 한다. 1계 선형 방정식의 (3)에 의해 이 초깃값 문제의 $\mathbb{R}$ 위의 해는 하나뿐이므로, 그 해는
$$
u(x) = 1 + \frac{1}{2}\exp(x) + \Bigl(y_0 - \frac{3}{2}\Bigr)\exp(-x)
$$
이다.
:::

:::exercise[$0 \le b$, $0 \le y_0$인 1계 선형 방정식의 해의 부호]
$I$가 구간이고 $a$, $b : I \to \mathbb{R}$가 연속함수이며 $I$의 모든 $x$에서 $0 \le b(x)$라 하자. $x_0 \in I$이고 $0 \le y_0$일 때, $u$를 $I$ 위의 초깃값 문제 $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$의 해라 하자.

1. $x_0 \le x$인 $I$의 모든 $x$에서 $0 \le u(x)$임을 보여라.
2. $x < x_0$인 $x$에서는 $u(x) < 0$일 수 있음을 예로 보여라.
:::

:::solution
1계 선형 방정식, $\alpha$와 해의 공식은 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 것이다.

**1.** 그 항목의 (3)에 의해 모든 $x \in I$에서
$$
\begin{aligned}
u(x) &= \exp(\alpha(x))\Bigl(y_0 \\
&\quad + \int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt\Bigr)
\end{aligned}
$$
이다. 적분 안의 함수 $h(t) = \exp(-\alpha(t))b(t)$는 [[exponential-function|지수함수]]의 (1)에 의해 $0 < \exp(-\alpha(t))$이고 $0 \le b(t)$이므로 $I$에서 $0 \le h(t)$이다. $h$는 연속함수의 합성과 곱이므로 연속이고(같은 항목의 (1)에서 $\alpha$는 미분가능하므로 연속, 지수함수의 (2), [[composition-of-continuous-functions]], [[continuity-of-sum-and-product|연속함수의 합과 곱]]), 따라서 $I$의 어느 두 점 사이에서도 적분가능하다([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)). $x_0 \le x$이면 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)을 값이 $0$인 상수함수와 $h$에 쓰고 [[oriented-integral]]의 (4)를 쓰면
$$
0 = \int_{x_0}^{x} 0\,dt \le \int_{x_0}^{x} h
$$
이다. 따라서 괄호 안은 $0 \le y_0$ 이상이고, $0 < \exp(\alpha(x))$이므로 $0 \le u(x)$이다.

**2.** $I = \mathbb{R}$, $a = 0$, $b = 1$(상수함수), $x_0 = 0$, $y_0 = 0$이라 하자. 그러면 $\alpha = 0$이고 (3)의 식은 $u(x) = \int_0^x 1\,dt = x$이다([[oriented-integral]]의 (4)). $b$와 $y_0$은 가정을 만족하지만 $x = -1$에서 $u(-1) = -1 < 0$이다. 1의 증명에서 $x < x_0$이면 $\int_{x_0}^{x} h = -\int_x^{x_0} h \le 0$이어서 괄호 안의 부호가 정해지지 않는다.
:::

:::exercise[$y' = y + \exp(-x)\,y^2$, $y(0) = 1$의 양수인 해]
$F(x, y) = y + \exp(-x)\,y^2$로 정한 $F : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$는 연속이다. $I'$이 $0$을 품는 구간일 때, $I'$ 위에서 초깃값 문제
$$
y' = y + \exp(-x)\,y^2, \qquad y(0) = 1
$$
의 해 가운데 값이 모두 양수인 것이 있는 것은 정확히 $I'$의 모든 원소가 $1$보다 작을 때임을 보이고, 그때 그런 해는 하나뿐이며
$$
u(x) = \exp(x)(1 - x)^{-1}
$$
임을 보여라. ($z = u^{-1}$로 바꾸어 생각한다.)
:::

:::solution
구간 위의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이고, 1계 선형 방정식은 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 것이다. 1계 선형 방정식 $y' = -y - \exp(-x)$를 $I = \mathbb{R}$, $a = -1$, $b(x) = -\exp(-x)$, $x_0 = 0$으로 본다. $a$, $b$는 연속함수이다([[exponential-function|지수함수]]의 (2), [[composition-of-continuous-functions]]).

**$z$의 방정식.** $u$가 $I'$ 위에서 이 초깃값 문제의 해이고 값이 모두 양수라 하자. [[derivative-rules|미분법]]의 (5)에 의해 $z = 1/u$는 미분가능한 함수이고, 모든 $x \in I'$에서
$$
\begin{aligned}
z'(x) &= -u'(x)\bigl(u(x)^2\bigr)^{-1} \\
&= -\bigl(u(x) + \exp(-x)u(x)^2\bigr)\bigl(u(x)^2\bigr)^{-1} \\
&= -z(x) - \exp(-x)
\end{aligned}
$$
이며 $z(0) = 1$이다. 곧 $z$는 $I'$ 위에서 초깃값 문제 $y' = -y - \exp(-x)$, $y(0) = 1$의 해이다.

**$z$를 구하기.** 1계 선형 방정식의 $\alpha$는 $\alpha(x) = \int_0^x (-1) = -x$이다([[oriented-integral]]의 (4)). 그 항목의 (3)에 의해 이 초깃값 문제의 $I'$ 위의 해는 하나뿐이고, 지수함수의 (5)에 의해 $\exp(t)\exp(-t) = 1$이므로
$$
\begin{aligned}
z(x) &= \exp(-x)\Bigl(1 \\
&\qquad + \int_0^x \exp(t)\bigl(-\exp(-t)\bigr)\,dt\Bigr) \\
&= \exp(-x)\Bigl(1 + \int_0^x (-1)\,dt\Bigr) \\
&= \exp(-x)(1 - x)
\end{aligned}
$$
이다. 이 식은 $\mathbb{R}$ 위의 해의 $I'$로의 제한이다.

**필요.** 위의 $u$에 대하여 $0 < u(x)$이므로 $0 < z(x) = \exp(-x)(1 - x)$이고, $0 < \exp(-x)$이므로 $0 < 1 - x$, 곧 $x < 1$이다. 따라서 $I'$의 모든 원소는 $1$보다 작다. 또 $u = 1/z$이고 [[laws-of-exponential-function|지수함수의 성질]]의 (2)에 의해 $\exp(-x)^{-1} = \exp(x)$이므로 $u(x) = \exp(x)(1 - x)^{-1}$이다. 그러므로 값이 양수인 해는 많아야 하나이다.

**충분.** $I'$의 모든 원소가 $1$보다 작다고 하자. $z(x) = \exp(-x)(1 - x)$로 정한 $z : I' \to \mathbb{R}$는 위에서 본 대로 $I'$ 위에서 $y' = -y - \exp(-x)$, $y(0) = 1$의 해이고, $I'$에서 $0 < z(x)$이다. $u = 1/z$로 두면 $u$는 미분가능하고 값이 양수이며, 미분법의 (5)에 의해
$$
\begin{aligned}
u'(x) &= -z'(x)\bigl(z(x)^2\bigr)^{-1} \\
&= \bigl(z(x) + \exp(-x)\bigr)\bigl(z(x)^2\bigr)^{-1} \\
&= u(x) + \exp(-x)u(x)^2
\end{aligned}
$$
이고 $u(0) = 1/z(0) = 1$이다. 따라서 $u$는 값이 모두 양수인 해이고, 위에서처럼 $u(x) = \exp(x)(1 - x)^{-1}$이다.
:::

:::exercise[$y' = y^2$의 두 해의 합]
$F(x, y) = y^2$로 정한 $F : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$와 구간 $I' = \{x \in \mathbb{R} : x < 1\}$을 생각한다. $u_1(x) = (1 - x)^{-1}$, $u_2(x) = (2 - x)^{-1}$로 정한 $u_1$, $u_2 : I' \to \mathbb{R}$가 $I'$ 위에서 $y' = y^2$의 해임을 보이고, $u_1 + u_2$와 $2u_1$은 어느 것도 $I'$ 위에서 $y' = y^2$의 해가 아님을 보여라. 문제 3의 1과 견주어 보라.
:::

:::solution
[[interval]]의 (2)에 의해 $I'$은 구간이다. 구간 위의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이다. $x \in I'$이면 $0 < 1 - x$이고 $0 < 1 < 2 - x$이므로 $u_1$, $u_2$가 정해지고 값이 양수이다.

**해임.** $c$가 실수이고 $x < c$인 $x$에서 $w(x) = c - x$로 두면 $w'(x) = -1$이므로 [[derivative-rules|미분법]]의 (5)에 의해 $(1/w)'(x) = 1 \cdot \bigl(w(x)^2\bigr)^{-1} = \bigl((1/w)(x)\bigr)^2$이다. $c = 1$, $c = 2$로 두면 $u_1' = u_1^2$, $u_2' = u_2^2$이다. 따라서 둘 다 $I'$ 위의 해이다.

**합.** 미분법의 (6)에 의해 $(u_1 + u_2)' = u_1^2 + u_2^2$이다. 그런데
$$
(u_1 + u_2)^2 = u_1^2 + u_2^2 + 2u_1u_2
$$
이고 $I'$에서 $0 < 2u_1(x)u_2(x)$이므로, 모든 $x \in I'$에서 $(u_1 + u_2)'(x) < (u_1 + u_2)(x)^2$이다. 예를 들어 $x = 0$에서 왼쪽은 $1 + \tfrac{1}{4} = \tfrac{5}{4}$이고 오른쪽은 $\bigl(\tfrac{3}{2}\bigr)^2 = \tfrac{9}{4}$이다. 따라서 $u_1 + u_2$는 해가 아니다.

**두 배.** $(2u_1)' = 2u_1^2$이고 $(2u_1)^2 = 4u_1^2$이며, $0 < u_1(x)$이므로 $2u_1(x)^2 < 4u_1(x)^2$이다. 따라서 $2u_1$도 해가 아니다.

문제 3의 1에서는 같은 $a$를 가진 선형 방정식의 해를 더하거나 실수배해도 (오른쪽 항을 맞추면) 해가 되었다. $y' = y^2$은 $y$에 대하여 선형이 아니어서 $F(x, u_1 + u_2) \ne F(x, u_1) + F(x, u_2)$이고, 그 차이 $2u_1u_2$가 위의 어긋남이다.
:::
