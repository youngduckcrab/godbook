---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "2.1절 Second-order linear ODEs, 2.1.1소절 Exercises, 연습문제 2.1.9, 2.1.10 (p.83) — 문제 '해 $1 + t$에서 시작하는 차수 낮추기'와 같은 종류(주어진 해 하나에서 차수 낮추기로 둘째 해와 해 전체를 구하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "3.5 Linear equations of order n, Problem 3.32 (i) (p.89) — 문제 '해 $1 + t$에서 시작하는 차수 낮추기'와 같은 종류(해 하나에서 차수 낮추기로 해 전체를 구하기. Problem 3.32 (i)의 방정식은 다르고 주어진 해가 $e^t$이다)"
  - ref: lebl-diffyqs
    loc: "2.5절 Nonhomogeneous equations, 2.5.4소절 Exercises, 연습문제 2.5.7 a) (p.110) — 문제 '$y'' - t^{-1}y' = t$의 핵과 특수해'와 같은 종류(매개변수 변환으로 특수해 구하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "5.5 Oscillation theory, Problem 5.26 (p.174) — 문제 '영점이 없는 해가 하나 있는 2계 방정식'과 같은 결론(영이 아닌 해는 영점을 많아야 하나 갖는다. Problem 5.26 의 가정은 $-u'' + qu = 0$, $q > 0$이다)"
  - ref: lebl-diffyqs
    loc: "4.1절 Boundary value problems, 4.1.1소절 (p.189) — 문제 '$y'' + y = 0$의 두 시각의 값'의 1과 같은 문제($x'' + x = 0$, $x(0) = 0$, $x(\\pi) = 0$의 해가 $B\\sin t$로 무수히 많다)"
added: 2026-12-03
---

:::exercise[$y'' + t^{-1}y' + y = 0$의 론스키안]
$I = \mathbb{R}_{>0}$ 위의 2계 동차 선형 방정식
$$
y'' + t^{-1}y' + y = 0
$$
을 생각한다.

1. $I$ 위의 해 $f_1$, $f_2$ 가운데 $f_1(1) = 1$, $f_1'(1) = 0$이고 $f_2(1) = 0$, $f_2'(1) = 1$인 것이 하나씩 있음을 보여라.
2. 방정식을 풀지 않고 모든 $t \in I$에서 $\operatorname{Wr}(f_1, f_2)(t)$를 구하고, $f_1$, $f_2$가 해 공간의 기저임을 보여라.
3. $g_1$, $g_2$가 $I$ 위의 아무 두 해이면, $t$에서의 값이 $t\operatorname{Wr}(g_1, g_2)(t)$인 함수가 상수함수임을 보여라.
:::

:::solution
"선형 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 번호, "론스키안 (n)"은 [[wronskian|론스키안]]의 번호, "로그 (n)"은 [[natural-logarithm|자연로그]]의 번호이다.

이 방정식은 $a_0$이 값이 $1$인 상수함수이고 $a_1(t) = t^{-1}$이며 오른쪽이 값이 $0$인 상수함수인 $I$ 위의 2계 선형 방정식이다. 로그의 머리말에 의해 $\mathbb{R}_{>0}$은 구간이고 $t$에서의 값이 $t^{-1}$인 함수는 그 위의 연속함수이며, 상수함수도 연속이므로 계수와 오른쪽은 연속이다.

**1.** $1 \in I$이다. 선형 (3)의 (i)을 $t_0 = 1$, $c = (1, 0)$에 쓰면 $I$ 위에서 $y(1) = 1$, $y'(1) = 0$인 해 $f_1$이 정확히 하나 있고, $c = (0, 1)$에 쓰면 $y(1) = 0$, $y'(1) = 1$인 해 $f_2$가 정확히 하나 있다.

**2.** $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$로 쓴다. 론스키안 (5)에 의해
$$
\begin{aligned}
\operatorname{Wr}(1) &= f_1(1)f_2'(1) - f_1'(1)f_2(1) \\
&= 1 \cdot 1 - 0 \cdot 0 = 1
\end{aligned}
$$
이다. 론스키안 (3)의 (iii)을 $s = 1$에 쓰고 로그 (5)와 (1)을 쓰면, 모든 $t \in I$에서
$$
\begin{aligned}
\operatorname{Wr}(t) &= \exp\Bigl(-\int_1^t r^{-1}\,dr\Bigr) \\
&= \exp\bigl(-(\ln t - \ln 1)\bigr) \\
&= \exp(-\ln t)
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)와 [[exponential-function|지수함수]]의 (1)에 의해 $\exp(-\ln t) = \exp(\ln t)^{-1} = t^{-1}$이다. 따라서 모든 $t \in I$에서 $\operatorname{Wr}(t) = t^{-1}$이다. 특히 $\operatorname{Wr}(1) \ne 0$이므로 론스키안 (4)의 (c)에서 (a)로 가는 방향에 의해 $f_1$, $f_2$는 해 공간의 기저이다.

**3.** $g_1$, $g_2$가 $I$ 위의 해이면 2와 같은 계산으로, 론스키안 (3)의 (iii)을 $s = 1$에 쓰면 모든 $t \in I$에서 $\operatorname{Wr}(g_1, g_2)(t) = \operatorname{Wr}(g_1, g_2)(1)\,t^{-1}$이다. 양변에 $t$를 곱하면 $t\operatorname{Wr}(g_1, g_2)(t) = \operatorname{Wr}(g_1, g_2)(1)$이고, 오른쪽은 $t$에 기대지 않는다.
:::

:::exercise[기저를 이루는 두 해의 영점]
$I$가 구간이고 $a_0$, $a_1 : I \to \mathbb{R}$가 연속함수이며, $\mathcal{N}$이 $I$ 위의 동차 방정식 $y'' + a_1(t)y' + a_0(t)y = 0$의 해 공간이라 하자.

1. $f_1$, $f_2$가 $\mathcal{N}$의 기저이면, $f_1(t) = f_2(t) = 0$인 $t \in I$도, $f_1'(t) = f_2'(t) = 0$인 $t \in I$도 없음을 보여라.
2. $f \in \mathcal{N}$이 값이 $0$인 상수함수가 아니고 $f(t) = 0$인 $t \in I$가 있으면 $f'(t) \ne 0$임을 보여라.
:::

:::solution
**1.** $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$로 쓴다. [[wronskian|론스키안]]의 (4)의 (a)에서 (d)로 가는 방향에 의해 모든 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이고, 같은 항목의 (5)에 의해
$$
\operatorname{Wr}(t) = f_1(t)f_2'(t) - f_1'(t)f_2(t)
$$
이다. $f_1(t) = f_2(t) = 0$인 $t$가 있으면 이 식의 두 항이 모두 $0$이어서 $\operatorname{Wr}(t) = 0$이고, $f_1'(t) = f_2'(t) = 0$인 $t$가 있어도 마찬가지로 $\operatorname{Wr}(t) = 0$이다. 둘 다 모순이다.

**2.** 값이 $0$인 상수함수 $I \to \mathbb{R}$를 $o$라 하자. [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (1)에 의해 $o \in \mathcal{N}$이다. $f(t) = 0$이고 $f'(t) = 0$이라고 하면 $\Phi_f(t) = (0, 0) = \Phi_o(t)$이다. $f$와 $o$는 $I$ 위의 두 해이므로 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (ii)에 의해 $f = o$이고, 가정에 어긋난다. 따라서 $f'(t) \ne 0$이다.
:::

:::exercise[해 $1 + t$에서 시작하는 차수 낮추기]
$I = \mathbb{R}_{>0}$ 위의 2계 동차 선형 방정식
$$
y'' - (1 + t^{-1})y' + t^{-1}y = 0
$$
의 해 공간을 $\mathcal{N}$이라 하자.

1. $t$에서의 값이 $1 + t$인 함수 $f_1 : I \to \mathbb{R}$가 $\mathcal{N}$의 원소이고 영점이 없음을 보여라.
2. [[reduction-of-order|차수 낮추기]]의 (2)를 $t_0 = 1$로 써서 $f_2$를 구하고, 모든 $t \in I$에서 $f_2(t) = \exp(t - 1) - (1 + t)/2$임을 보여라.
3. $\exp$를 $I$로 제한한 함수 $\exp|_I$가 $\mathcal{N}$의 원소이고, $I$ 위의 해가 정확히 실수 $d$, $c$에 대한 $df_1 + c\exp|_I$임을 보여라.
:::

:::solution
"차수 (n)"은 [[reduction-of-order|차수 낮추기]]의 번호이다. 계수는 $a_1(t) = -(1 + t^{-1})$, $a_0(t) = t^{-1}$이고, [[natural-logarithm|자연로그]]의 머리말에 의해 $t$에서의 값이 $t^{-1}$인 함수는 $I$ 위의 연속함수이므로 둘 다 연속함수이다.

**1.** $f_1$은 [[derivative-rules|미분 법칙]]의 (6)에 의해 두 번 미분가능하고 $f_1'(t) = 1$, $f_1''(t) = 0$이다. 모든 $t \in I$에서
$$
\begin{aligned}
&0 - (1 + t^{-1}) \cdot 1 + t^{-1}(1 + t) \\
&\quad = -1 - t^{-1} + t^{-1} + 1 = 0
\end{aligned}
$$
이므로 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 $f_1 \in \mathcal{N}$이다. $0 < t$이면 $1 < 1 + t$이므로 $f_1(t) \ne 0$이다.

**2.** 차수의 머리말의 $\alpha$, $\mu$를 $t_0 = 1$로 구한다. [[linearity-of-the-integral|적분의 선형성]]의 (6), [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3), 자연로그의 (5)와 (1)에 의해
$$
\begin{aligned}
\alpha(t) &= -\int_1^t (1 + s^{-1})\,ds \\
&= -\bigl((t - 1) + \ln t\bigr)
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)과 [[exponential-function|지수함수]]의 (1)에 의해
$$
\begin{aligned}
\mu(t) &= \exp\bigl((t - 1) + \ln t\bigr) \\
&= \exp(t - 1)\exp(\ln t) \\
&= t\exp(t - 1)
\end{aligned}
$$
이다. 따라서 차수 (2)의 $q$는 $q(t) = t\exp(t - 1)(1 + t)^{-2}$이다.

$G(t) = \exp(t - 1)(1 + t)^{-1}$로 정한 $G : I \to \mathbb{R}$를 생각한다. 지수함수의 (3)과 [[chain-rule|연쇄법칙]]에 의해 $t$에서의 값이 $\exp(t - 1)$인 함수의 도함수는 자기 자신이고, 미분 법칙의 (5)의 몫의 법칙과 (2), (4)에 의해
$$
\begin{aligned}
&G'(t) \\
&\quad = \frac{\exp(t - 1)(1 + t) - \exp(t - 1)}{(1 + t)^2} \\
&\quad = q(t)
\end{aligned}
$$
이다. $q$는 연속함수이므로 원시함수와 거듭제곱의 적분의 (2)에 의해
$$
\begin{aligned}
v(t) &= \int_1^t q = G(t) - G(1) \\
&= \exp(t - 1)(1 + t)^{-1} - 2^{-1}
\end{aligned}
$$
이다. 차수 (2)의 $f_2 = f_1v$는 $t$에서
$$
\begin{aligned}
f_2(t) &= (1 + t)v(t) \\
&= \exp(t - 1) - (1 + t)/2
\end{aligned}
$$
이다. 차수 (2)에 의해 $f_2 \in \mathcal{N}$이고 $f_1$, $f_2$는 $\mathcal{N}$의 기저이다.

**3.** 지수함수의 덧셈 법칙의 (1)에 의해 모든 $t \in I$에서 $\exp(t) = \exp(1)\exp(t - 1)$이므로
$$
\exp|_I = \exp(1)f_2 + 2^{-1}\exp(1)f_1
$$
이다. [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (1)에 의해 $\mathcal{N}$은 부분공간이므로 $\exp|_I \in \mathcal{N}$이다.

[[wronskian|론스키안]]의 (5)에 의해 $t \in I$에서
$$
\begin{aligned}
&\operatorname{Wr}(f_1, \exp|_I)(t) \\
&\quad = (1 + t)\exp(t) - 1 \cdot \exp(t) \\
&\quad = t\exp(t)
\end{aligned}
$$
이고, $0 < t$, $0 < \exp(t)$이므로 $0$이 아니다. 론스키안의 (4)에 의해 $f_1$, $\exp|_I$는 $\mathcal{N}$의 기저이고, 해 공간의 (4)의 (iii)의 마지막 문장에 의해 $I$ 위의 해는 정확히 실수 $d$, $c$에 대한 $df_1 + c\exp|_I$이다.
:::

:::exercise[$y'' - t^{-1}y' = t$의 핵과 특수해]
$I = \mathbb{R}_{>0}$ 위의 방정식
$$
y'' - t^{-1}y' = t
$$
를 생각한다. [[variation-of-parameters|매개변수 변환법]]의 $K(t, s)$와 $y_p$는 이 방정식과 $t_0 = 1$에 대한 것이다.

1. 값이 $1$인 상수함수 $p_0|_I$와 $p_2|_I$($t$에서의 값이 $t^2$)가 딸린 동차 방정식의 해 공간의 기저임을 보여라.
2. 모든 $t$, $s \in I$에서 $K(t, s)$를 구하라.
3. $y_p(t) = t^3/3 - t^2/2 + 1/6$임을 보여라.
4. $I$ 위에서 $y(1) = 1$, $y'(1) = 0$인 해를 구하라.
:::

:::solution
"변환 (n)"은 [[variation-of-parameters|매개변수 변환법]]의 번호이다. 계수 $a_1(t) = -t^{-1}$, $a_0 = 0$과 오른쪽 $g(t) = t$는 $I$ 위의 연속함수이다([[natural-logarithm|자연로그]]의 머리말).

**1.** $f_1 = p_0|_I$, $f_2 = p_2|_I$로 쓴다. [[derivative-rules|미분 법칙]]의 (6)과 [[derivative-of-power|거듭제곱 함수의 미분]]에 의해 $f_1' = 0$, $f_1'' = 0$이고 $f_2'(t) = 2t$, $f_2''(t) = 2$이다. 모든 $t \in I$에서 $0 - t^{-1} \cdot 0 = 0$이고 $2 - t^{-1} \cdot 2t = 0$이므로, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 둘 다 딸린 동차 방정식의 해이다. [[wronskian|론스키안]]의 (5)에 의해
$$
\operatorname{Wr}(f_1, f_2)(t) = 1 \cdot 2t - 0 \cdot t^2 = 2t
$$
이고 이것은 $0$이 아니므로, 론스키안의 (4)에 의해 $f_1$, $f_2$는 기저이다.

**2.** 변환 (3)에 의해 모든 $t$, $s \in I$에서
$$
\begin{aligned}
K(t, s) &= \bigl(1 \cdot t^2 - 1 \cdot s^2\bigr)(2s)^{-1} \\
&= (t^2 - s^2)(2s)^{-1}
\end{aligned}
$$
이다.

**3.** $t \in I$를 고정한다. 변환 (1)의 (ii)에 의해
$$
\begin{aligned}
y_p(t) &= \int_1^t K(t, s)\,s\,ds \\
&= \int_1^t 2^{-1}(t^2 - s^2)\,ds
\end{aligned}
$$
이다. 적분하는 함수는 $s$의 다항식이고, $s$에서의 값이 $2^{-1}t^2s - 6^{-1}s^3$인 함수가 그 원시함수이다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)). 같은 항목의 (2)에 의해
$$
\begin{aligned}
y_p(t) &= \Bigl(\frac{t^3}{2} - \frac{t^3}{6}\Bigr) - \Bigl(\frac{t^2}{2} - \frac{1}{6}\Bigr) \\
&= \frac{t^3}{3} - \frac{t^2}{2} + \frac{1}{6}
\end{aligned}
$$
이다. 변환 (1)의 (ii)에 의해 $y_p$는 해이고 $y_p(1) = y_p'(1) = 0$이다. 실제로 $y_p'(t) = t^2 - t$, $y_p''(t) = 2t - 1$이고 $2t - 1 - t^{-1}(t^2 - t) = t$이며, $y_p(1) = 1/3 - 1/2 + 1/6 = 0$, $y_p'(1) = 0$이다.

**4.** 변환 (1)의 (iii)을 $c = (1, 0)$에 쓰면 해는 $\Theta_1^{-1}(1, 0) + y_p$이다. 1에서 $f_1 = p_0|_I$는 딸린 동차 방정식의 해이고 $f_1(1) = 1$, $f_1'(1) = 0$이므로 $\Theta_1(f_1) = (1, 0)$, 곧 $\Theta_1^{-1}(1, 0) = f_1$이다. 따라서 구하는 해는
$$
y(t) = \frac{t^3}{3} - \frac{t^2}{2} + \frac{7}{6}
$$
이다.
:::

:::exercise[영점이 없는 해가 하나 있는 2계 방정식]
$I$가 구간이고 $a_0$, $a_1 : I \to \mathbb{R}$가 연속함수이며, $\mathcal{N}$이 $I$ 위의 동차 방정식 $y'' + a_1(t)y' + a_0(t)y = 0$의 해 공간이라 하자.

1. 영점이 없는 $f_1 \in \mathcal{N}$이 있으면, 값이 $0$인 상수함수가 아닌 모든 $f \in \mathcal{N}$은 $I$에서 영점을 많아야 하나 가짐을 보여라. 곧 $f(t_1) = f(t_2) = 0$인 $t_1$, $t_2 \in I$가 있으면 $t_1 = t_2$이다.
2. $\mathbb{R}$ 위의 방정식 $y'' + y = 0$의 해는 모두 영점을 가짐을 보여라.
:::

:::solution
**1.** $f \in \mathcal{N}$이 값이 $0$인 상수함수가 아니라 하고, $t_0 \in I$를 하나 잡아 [[reduction-of-order|차수 낮추기]]의 머리말처럼 $\mu$를 둔다. $u = f/f_1$이라 하면 차수 낮추기의 (1)에 의해 $u$는 두 번 미분가능하고 $f = f_1u$이며, 어떤 실수 $c$가 있어 모든 $t \in I$에서 $f_1(t)^2u'(t) = c\,\mu(t)$이다. $\mu(t) = \exp(-\alpha(t))$는 [[exponential-function|지수함수]]의 (1)에 의해 양수이고, $f_1(t)^2$도 양수이다.

$c = 0$이면 모든 $t$에서 $u'(t) = 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $u$는 어떤 실수 $k$를 값으로 갖는 상수함수이고 $f = kf_1$이다. $f$는 값이 $0$인 상수함수가 아니므로 $k \ne 0$이고, $f_1$에 영점이 없으므로 $f$에도 영점이 없다.

$c \ne 0$이면 모든 $t \in I$에서 $u'(t) = c\,\mu(t)\bigl(f_1(t)^2\bigr)^{-1} \ne 0$이다. $f(t_1) = f(t_2) = 0$이고 $t_1 < t_2$라고 하자. $f_1(t_j) \ne 0$이므로 $u(t_1) = u(t_2) = 0$이다. $u$는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]에 의해 $[t_1, t_2]$ 위에서 연속이고 $(t_1, t_2)$에서 미분가능하다. [[mean-value-theorem|평균값 정리]]에 의해 $0 = u(t_2) - u(t_1) = u'(\xi)(t_2 - t_1)$인 $\xi \in (t_1, t_2)$가 있고, $t_2 - t_1 \ne 0$이므로 $u'(\xi) = 0$이다. 이것은 모순이다. 따라서 영점이 둘이면 두 영점은 같다.

**2.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin$은 두 번 미분가능하고 $\sin'' = -\sin$이므로, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 $\sin$은 $\mathbb{R}$ 위의 해이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\sin(\pi/2) = 1$이므로 $\sin$은 값이 $0$인 상수함수가 아니고, $\sin 0 = 0$([[cosine-and-sine|코사인과 사인]]의 (2)), $\sin \pi = 0$이다. [[definition-of-pi|원주율]]의 (4)에 의해 $0 < \pi$이므로 $\sin$은 서로 다른 두 영점 $0$, $\pi$를 갖는다.

어떤 해에 영점이 없다고 하면, 1에 의해 $\sin$의 영점은 많아야 하나여야 하므로 모순이다. 따라서 모든 해는 영점을 갖는다.
:::

:::exercise[$y'' + y = 0$의 두 시각의 값]
$\mathbb{R}$ 위의 방정식 $y'' + y = 0$을 생각한다.

1. $y(0) = 0$, $y(\pi) = 0$인 $\mathbb{R}$ 위의 해를 모두 구하고, 그런 해가 하나보다 많음을 보여라.
2. $y(0) = 0$, $y(\pi) = 1$인 $\mathbb{R}$ 위의 해는 없음을 보여라.
3. [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)과 비교하여, 두 시각에서 하나씩 준 값이 해를 정하지 못하는 까닭을 말하라.
:::

:::solution
[[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos'' = -\cos$, $\sin'' = -\sin$이므로 $\cos$, $\sin$은 $\mathbb{R}$ 위의 해이다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이므로 [[wronskian|론스키안]]의 (5)에 의해
$$
\begin{aligned}
&\operatorname{Wr}(\cos, \sin)(0) \\
&\quad = \cos 0 \cos 0 - (-\sin 0)\sin 0 = 1
\end{aligned}
$$
이고, 론스키안의 (4)에 의해 $\cos$, $\sin$은 해 공간의 기저이다. [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (4)의 (iii)에 의해 해는 정확히 실수 $c_1$, $c_2$에 대한 $c_1\cos + c_2\sin$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos \pi = -1$, $\sin \pi = 0$이다.

**1.** $y = c_1\cos + c_2\sin$이면 $y(0) = c_1$, $y(\pi) = -c_1$이다. 두 값이 $0$인 것은 정확히 $c_1 = 0$일 때이므로, 구하는 해는 정확히 실수 $c$에 대한 $c\sin$이다. 값이 $0$인 상수함수($c = 0$)와 $\sin$($c = 1$)은 $\pi/2$에서 값이 $0$과 $1$이어서(삼각함수의 주기성의 (1)) 서로 다르므로, 해는 하나보다 많다.

**2.** $y(0) = 0$이면 위와 같이 $c_1 = 0$이고 $y(\pi) = -c_1 = 0 \ne 1$이다. 따라서 그런 해는 없다.

**3.** n계 선형 방정식의 존재와 유일성의 (3)의 (i)은 한 시각 $t_0$에서 $y(t_0)$와 $y'(t_0)$를 함께 줄 때 해가 하나로 정해진다는 정리이다. 해 공간의 (3)에 의해 그것은 $\Theta_{t_0}$가 동형사상이라는 것과 같다. 두 시각에서 값을 주는 것은 해 $y$를 $(y(0), y(\pi))$로 보내는 선형사상의 값을 정하는 것이고, 1과 2가 보이듯 이 방정식에서는 그 사상이 $\sin$을 $(0, 0)$으로 보내므로 단사도 전사도 아니다.
:::
