---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, Problem 6.22 (p.206) — 문제 '에너지가 $2$인 진자의 해의 식'과 같은 상황(에너지가 $2$인 진자가 $0$에서 $\\pi$까지 가는 데 걸리는 시간을 묻는다)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.7절 Newton's equation in one dimension, Problem 6.23 (p.206), Problem 6.25 (p.207) — 문제 '퍼텐셜 $W'(s) = s(s - 1)(s - 3)$'과 같은 종류(다항식 퍼텐셜의 해를 살피기), 문제 '$y'' = 1 - \\exp(y)$의 주기해와 평균'의 1과 같은 상황(퍼텐셜이 양쪽 끝에서 한없이 커지면 해가 모두 주기적이다)"
  - ref: teschl-ode-dynamical-systems
    loc: "7.1절 Examples from ecology, Problem 7.3 (p.214) — 문제 '로트카–볼테라 방정식과 해밀턴계'와 같은 발상(로트카–볼테라 방정식을 해밀턴계로 바꾸기. 거기서는 좌표를 지수함수로 바꾼다)"
  - ref: lebl-diffyqs
    loc: "8.2.5소절 Exercises, Exercise 8.2.2, 8.2.102 (p.363) — 문제 '퍼텐셜 $W'(s) = s(s - 1)(s - 3)$'과 같은 종류(보존 방정식의 평형점을 찾고 종류를 가리기)"
  - ref: lebl-diffyqs
    loc: "8.3.3소절 Exercises, Exercise 8.3.2 (p.371) — 문제 '피식자만 스스로 제한될 때의 나선형 평형점'과 같은 종류(먹이의 식에 제곱 항을 더한 방정식의 평형점을 분류하기)"
added: 2026-12-23
---

:::exercise[삼각형 위의 해밀턴계]
$x \in \mathbb{R}^2$에서 $H(x) = x_1x_2(3 - x_1 - x_2)$라 하고 $H$의 해밀턴계 $x' = f(x)$를 생각한다.

1. 평형점을 모두 구하고 각각 안정인지 불안정인지를 정하여라.
2. $D = \{x \in \mathbb{R}^2 : 0 < x_1,\ 0 < x_2,\ x_1 + x_2 < 3\}$이 불변이고, 모든 $x \in D$에서 $I_x = \mathbb{R}$임을 보여라.
:::

:::solution
"해밀턴 (n)"은 [[hamiltonian-system-in-the-plane|평면의 해밀턴계]]의 번호이다. $H$는 다항식이므로 두 번 연속미분가능하고
$$
\begin{aligned}
\partial_1 H(x) &= x_2(3 - 2x_1 - x_2), \\
\partial_2 H(x) &= x_1(3 - x_1 - 2x_2)
\end{aligned}
$$
이다.

**1.** 해밀턴 (1)에 의해 두 편도함수가 모두 $0$인 점을 구하면 된다.

- $x_1 = 0$이면 첫째 식에서 $x_2(3 - x_2) = 0$이므로 $(0, 0)$과 $(0, 3)$이다.
- $x_1 \ne 0$이면 $x_1 + 2x_2 = 3$이다. $x_2 = 0$이면 $(3, 0)$이고, $x_2 \ne 0$이면 $2x_1 + x_2 = 3$과 함께 풀어 $(1, 1)$이다.

이계 편도함수는 $\partial_1\partial_1 H(x) = -2x_2$, $\partial_2\partial_2 H(x) = -2x_1$, $\partial_2\partial_1 H(x) = 3 - 2x_1 - 2x_2$이므로
$$
\begin{aligned}
\det \operatorname{Hess} H(x) &= 4x_1x_2 \\
&\quad - (3 - 2x_1 - 2x_2)^2
\end{aligned}
$$
이다. $(1, 1)$에서 $4 - 1 = 3 > 0$이므로 해밀턴 (4)의 (ii)에 의해 $(1, 1)$은 안정이다(해밀턴 (3)에 의해 점근 안정은 아니다). $(0, 0)$, $(0, 3)$, $(3, 0)$에서는 모두 $-9 < 0$이므로 해밀턴 (4)의 (i)에 의해 안장형이고 불안정이다.

**2.** 해밀턴 (1)에 의해 $H$는 제일적분이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 $t \in I_x$에서 $H(\varphi_x(t)) = H(x)$이다. $x \in D$이면 $H(x) > 0$이므로, 세 연속함수 $u_1(t) = \varphi_x(t)_1$, $u_2(t) = \varphi_x(t)_2$, $u_3(t) = 3 - u_1(t) - u_2(t)$는 곱이 늘 $H(x) > 0$이고 따라서 어느 것도 $0$이 되지 않는다. 셋은 $t = 0$에서 양수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $I_x$에서 늘 양수이다. 곧 $\varphi_x(t) \in D$이고, $D$는 불변이다.

$K = \{x \in \mathbb{R}^2 : 0 \le x_1,\ 0 \le x_2,\ x_1 + x_2 \le 3\}$은 닫힌 유계집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고 $D \subseteq K$이다. 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (iii)에 의해 $I_x = \mathbb{R}$이다. $D$ 자신은 콤팩트가 아니므로 $K$를 거쳐야 한다.
:::

:::exercise[에너지가 $2$인 진자의 해의 식]
$(0, 2)$에서 출발한 진자의 방정식 $x' = (x_2, -\sin x_1)$의 최대 해를 $(u, v)$라 하자.

1. 모든 실수 $t$에서
   $$
   \begin{aligned}
   \sin\frac{u(t)}{2} &= \frac{\exp(t) - \exp(-t)}{\exp(t) + \exp(-t)}, \\
   v(t) &= \frac{4}{\exp(t) + \exp(-t)}
   \end{aligned}
   $$
   임을 보여라.
2. $u(t) = \pi/2$인 시각 $t$를 구하여라.
:::

:::solution
"진자 (n)"은 [[pendulum-equation|진자의 방정식]]의 번호이다.

**1.** 에너지는 $E(0, 2) = 2$이고 $-\pi < 0 < \pi$, $0 < 2$이므로 진자 (4)를 쓸 수 있다. 진자 (1)에 의해 최대 구간은 $\mathbb{R}$이고, 모든 $t$에서 $-\pi < u(t) < \pi$이며 $u'(t) = v(t) = 2\cos(u(t)/2) > 0$이다. $w(t) = \sin(u(t)/2)$라 하면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
w'(t) &= \tfrac{1}{2}\cos\frac{u(t)}{2} \cdot u'(t) \\
&= \Bigl(\cos\frac{u(t)}{2}\Bigr)^2 \\
&= 1 - w(t)^2
\end{aligned}
$$
이다. $\cos(u(t)/2) \ne 0$이므로 $|w(t)| < 1$이다. $k(t) = (1 + w(t))/(1 - w(t))$라 하면
$$
\begin{aligned}
k'(t) &= \frac{2w'(t)}{(1 - w(t))^2} \\
&= \frac{2(1 + w(t))}{1 - w(t)} = 2k(t)
\end{aligned}
$$
이므로 $\exp(-2t)k(t)$의 도함수는 $0$이다. $w(0) = 0$이므로 $k(0) = 1$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $k(t) = \exp(2t)$이다. 따라서
$$
\begin{aligned}
w(t) &= \frac{k(t) - 1}{k(t) + 1} = \frac{\exp(2t) - 1}{\exp(2t) + 1} \\
&= \frac{\exp(t) - \exp(-t)}{\exp(t) + \exp(-t)}
\end{aligned}
$$
이다. 마지막 등호는 분자와 분모에 $\exp(-t)$를 곱한 것이다. 또
$$
\begin{aligned}
\Bigl(\cos\frac{u(t)}{2}\Bigr)^2 &= 1 - w(t)^2 \\
&= \frac{4}{(\exp(t) + \exp(-t))^2}
\end{aligned}
$$
이고 $\cos(u(t)/2)$는 양수이므로 $v(t) = 2\cos(u(t)/2) = 4/(\exp(t) + \exp(-t))$이다.

**2.** $\cos(\pi/4)$와 $\sin(\pi/4)$은 양수이고($0 < \pi/4 < \pi/2$이고, $\cos$은 $0$에서 양수이며 $-\pi/2$와 $\pi/2$ 사이에 근이 없다. $\sin(\pi/4)$의 부호는 $2\sin(\pi/4)\cos(\pi/4) = \sin(\pi/2) = 1$에서 나온다) $2(\sin(\pi/4))^2 = 1 - \cos(\pi/2) = 1$이므로 $\sin(\pi/4) = 1/\sqrt{2}$이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)). $u(t) = \pi/2$이면 $w(t) = 1/\sqrt{2}$이고
$$
\begin{aligned}
\exp(2t) &= \frac{1 + 1/\sqrt{2}}{1 - 1/\sqrt{2}} \\
&= \frac{\sqrt{2} + 1}{\sqrt{2} - 1} = (\sqrt{2} + 1)^2
\end{aligned}
$$
이므로 $t = \ln(1 + \sqrt{2})$이다. 거꾸로 진자 (4)에 의해 $u$는 $0$에서 출발해 $\pi$로 수렴하는 연속함수이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $u(t) = \pi/2$인 $t$가 있고, 위에서 본 것처럼 그것은 $\ln(1 + \sqrt{2})$이다. $\pi/2$까지는 유한한 시각에 가지만, 같은 식에서 $|w(t)| < 1$이므로 $u(t) = \pi$인 시각은 없다.
:::

:::exercise[퍼텐셜 $W'(s) = s(s - 1)(s - 3)$]
실수 $s$에서
$$
W(s) = \frac{s^4}{4} - \frac{4s^3}{3} + \frac{3s^2}{2}
$$
라 하고, $\mathbb{R}^2$에서 $f(x) = (x_2, -W'(x_1))$이라 하자. $y'' = -W'(y)$를 옮긴 방정식이다.

1. $W'(s) = s(s - 1)(s - 3)$임을 확인하고, $x' = f(x)$의 평형점을 모두 구해 안정인지 불안정인지를 정하여라.
2. $0 < b < \sqrt{5/6}$이면 $(0, b)$에서 출발한 해가 주기해이고 그 첫째 성분이 늘 $1$보다 작음을 보여라.
3. $b = \sqrt{5/6}$이면 $(0, b)$에서 출발한 해가 $t$가 $\infty$로 갈 때 $(1, 0)$으로 수렴함을 보여라.
:::

:::solution
"뉴턴 (n)"은 [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 번호이고 $P = \mathbb{R}$이다. $E(x) = x_2^2/2 + W(x_1)$이다.

**1.** $W'(s) = s^3 - 4s^2 + 3s = s(s - 1)(s - 3)$이다. 뉴턴 (1)에 의해 평형점은 $(0, 0)$, $(1, 0)$, $(3, 0)$이다. $W''(s) = 3s^2 - 8s + 3$이므로 $W''(0) = 3$, $W''(1) = -2$, $W''(3) = 6$이다. [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $W$는 $0$과 $3$에서 엄격한 극소이므로 뉴턴 (2)의 (i)에 의해 $(0, 0)$과 $(3, 0)$은 안정이고((ii)에 의해 점근 안정은 아니다), (iii)에 의해 $(1, 0)$은 불안정이다.

**2.** 뉴턴 (3)을 $p_- = -1$, $p = 0$, $p_+ = 1$에 쓴다. $-1 < s < 1$이고 $s \ne 0$이면 $sW'(s) = s^2(s - 1)(s - 3) > 0$이다. $W(0) = 0$이고
$$
\begin{aligned}
W(1) &= \frac{1}{4} - \frac{4}{3} + \frac{3}{2} = \frac{5}{12}, \\
W(-1) &= \frac{1}{4} + \frac{4}{3} + \frac{3}{2} = \frac{37}{12}
\end{aligned}
$$
이다. $c = E(0, b) = b^2/2$이면 $0 < c < 5/12$이므로 조건이 모두 성립한다. 따라서 해는 주기해이고 궤도의 모든 점의 첫째 성분은 $-1$보다 크고 $1$보다 작다.

**3.** $x = (0, b)$, $\varphi_x = (u, v)$라 하면 $E(x) = 5/12$이고 뉴턴 (1)에 의해 모든 $t \in I_x$에서
$$
v(t)^2 = 2\Bigl(\frac{5}{12} - W(u(t))\Bigr)
$$
이다. $0 < s < 1$에서 $W'(s) > 0$이므로 $W$는 $0 \le s \le 1$에서 순증가이고, $0 \le s < 1$이면 $W(s) < 5/12$이다.

*$0 \le t$인 모든 $t \in I_x$에서 $0 \le u(t) < 1$이고 $0 < v(t)$이다.* $(1, 0)$은 평형점이고 $x$는 평형점이 아니므로 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 $\varphi_x(t) \ne (1, 0)$이다. $u(t) = 1$이면 위의 식에서 $v(t) = 0$이 되므로 $u(t) \ne 1$이고, $u(0) = 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 늘 $u(t) < 1$이다. $v(t) = 0$인 $t > 0$이 있다고 하고 그런 $t$ 전체의 하한을 $t_1$이라 하자. $v$는 연속이고 $v(0) = b > 0$이므로 $0 < t_1$, $v(t_1) = 0$이고 $0 \le t < t_1$에서 $0 < v(t)$이다. 그러면 $u$는 $0 \le t \le t_1$에서 단조증가이므로 $0 \le u(t_1) < 1$이고, 위의 식에서 $v(t_1)^2 > 0$이 되어 모순이다. 따라서 $v$는 늘 양수이고 $u$는 순증가이며 $0 \le u(t)$이다.

$0 \le t$에서 $W(u(t)) \ge 0$이므로 $0 < v(t) \le b$이다. 해가 콤팩트 집합 $\{z : 0 \le z_1 \le 1,\ 0 \le z_2 \le b\}$에 머물므로 [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 $t$가 $I_x$에 든다. $u$는 순증가이고 유계이므로 [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $\infty$에서 어떤 $\ell$로 수렴하고 $0 < \ell \le 1$이다. $v(t) = \sqrt{2(5/12 - W(u(t)))}$이므로 $v$도 수렴한다. 따라서 $\varphi_x(t)$는 수렴하고, [[omega-limit-set|ω-극한집합]]의 (5)에 의해 그 극한은 평형점이다. 첫째 성분이 $0 < \ell \le 1$인 평형점은 $(1, 0)$뿐이다.
:::

:::exercise[$y'' = 1 - \exp(y)$의 주기해와 평균]
뉴턴 방정식 $y'' = 1 - \exp(y)$를 $\mathbb{R}^2$ 위의 $x' = f(x)$, $f(x) = (x_2, 1 - \exp(x_1))$로 옮긴다.

1. $x \ne 0$이면 $x$에서 출발한 해가 주기해임을 보여라.
2. $x \ne 0$이고 $\varphi_x = (y, y')$이며 $T$가 $\varphi_x$의 주기이면
   $$
   \begin{aligned}
   \frac{1}{T}\int_0^T \exp(y(t))\,dt &= 1, \\
   \frac{1}{T}\int_0^T y(t)\,dt &< 0
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** 퍼텐셜은 $W(s) = \exp(s) - s$이다. $W'(s) = \exp(s) - 1$이고 이계도함수 $\exp$는 연속이다. $s \ne 0$이면 $\exp(s) - 1$의 부호가 $s$의 부호와 같으므로 $0 < sW'(s)$이다. $W(0) = 1$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $W(s) \ge 1$이며 등호는 $s = 0$일 때만 성립한다.

$x \ne 0$이고 $c = E(x) = x_2^2/2 + W(x_1)$이라 하면 $1 < c$이다. $p_- < x_1 < p_+$이고 $W(p_-)$와 $W(p_+)$가 모두 $c$보다 큰 $p_- < 0 < p_+$를 찾는다. $s \le 0$이면 $W(s) > -s$이다. $0 \le s$이면 $\exp(s) = \exp(s/2)^2 \ge (1 + s/2)^2$이므로 $W(s) \ge 1 + s^2/4$이다. $p_- = -(c + |x_1|)$, $p_+ = 2(c + |x_1|)$로 두면 $1 < c$이므로 $W(p_-) > c$이고 $W(p_+) \ge 1 + (c + |x_1|)^2 > c$이며 $p_- < x_1 < p_+$이다. [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 (3)을 $p = 0$에 쓰면 $I_x = \mathbb{R}$이고 $\varphi_x$는 주기해이다.

**2.** $z = y'$이라 하면 $z' = 1 - \exp(y)$이고 $z(T) = z(0)$이므로, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해
$$
\begin{aligned}
0 &= z(T) - z(0) \\
&= \int_0^T \bigl(1 - \exp(y(t))\bigr)\,dt \\
&= T - \int_0^T \exp(y(t))\,dt
\end{aligned}
$$
이다. 첫 식을 얻는다.

$h(t) = \exp(y(t)) - 1 - y(t)$라 하면 $h$는 연속이고, 지수함수의 덧셈 법칙의 (4)에 의해 $0 \le h(t)$이며 $h(t) = 0$인 것은 정확히 $y(t) = 0$일 때이다. $\Psi(t) = \int_0^t h$라 하면 $\Psi' = h \ge 0$이므로 $\Psi$는 단조증가이고 $\Psi(0) = 0$이다. $\Psi(T) = 0$이면 $\Psi$는 $0 \le t \le T$에서 상수이므로 $h$와 $y$가 거기에서 모두 $0$이고, 그러면 $y'(0) = 0$이어서 $x = 0$이 되어 가정과 어긋난다. 따라서 $0 < \Psi(T)$이다. 그런데
$$
\begin{aligned}
\Psi(T) &= \int_0^T \exp(y(t))\,dt - T \\
&\quad - \int_0^T y(t)\,dt \\
&= -\int_0^T y(t)\,dt
\end{aligned}
$$
이므로 $y$의 한 주기 평균은 음수이다. 퍼텐셜이 $0$의 왼쪽에서는 일차식처럼 완만하게, 오른쪽에서는 지수함수처럼 가파르게 커지는 것이 평균에 나타난 것이다.
:::

:::exercise[로트카–볼테라 방정식과 해밀턴계]
$\alpha$는 양수이고 $f(x) = \bigl((1 - x_2)x_1,\ \alpha(x_1 - 1)x_2\bigr)$, $D$는 제1사분면, $L$은 [[lotka-volterra-system|로트카–볼테라 방정식]]의 제일적분이다.

1. $D$에서 $\partial_2 H = f_1$이고 $-\partial_1 H = f_2$인 두 번 연속미분가능한 함수 $H : D \to \mathbb{R}$는 없음을 보여라.
2. $x \in D$에서 $k(x) = (x_1x_2)^{-1}f(x)$라 하자. $x' = k(x)$가 $D$ 위의 해밀턴계임을 보이고 해밀토니안을 하나 구하여라.
3. $x' = k(x)$의 평형점을 모두 구하고 안정성을 정하여라.
:::

:::solution
**1.** 그런 $H$가 있으면 $\partial_1 f_1 + \partial_2 f_2 = \partial_1\partial_2 H - \partial_2\partial_1 H$이고, [[hessian-matrix|헤세 행렬]]의 (2)에 의해 이 값은 $D$에서 늘 $0$이다. 그런데 $\partial_1 f_1(x) + \partial_2 f_2(x) = (1 - x_2) + \alpha(x_1 - 1)$이고, $(2, 1) \in D$에서 이 값은 $\alpha \ne 0$이다.

**2.** $x \in D$에서
$$
\begin{aligned}
k_1(x) &= \frac{1 - x_2}{x_2} = \frac{1}{x_2} - 1, \\
k_2(x) &= \frac{\alpha(x_1 - 1)}{x_1} = \alpha\Bigl(1 - \frac{1}{x_1}\Bigr)
\end{aligned}
$$
이다. 로트카–볼테라 방정식의 $L(x) = \alpha(x_1 - 1 - \ln x_1) + (x_2 - 1 - \ln x_2)$에 대하여 $H = -L$이라 하자. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $H$는 $D$에서 두 번 연속미분가능하고
$$
\begin{aligned}
\partial_2 H(x) &= -\Bigl(1 - \frac{1}{x_2}\Bigr) = k_1(x), \\
-\partial_1 H(x) &= \alpha\Bigl(1 - \frac{1}{x_1}\Bigr) = k_2(x)
\end{aligned}
$$
이다. $D$는 열린집합이므로 $x' = k(x)$는 $H$의 [[hamiltonian-system-in-the-plane|해밀턴계]]이다.

**3.** $k(x) = 0$이면 $x_2 = 1$이고 $x_1 = 1$이므로 평형점은 $(1, 1)$뿐이다. 로트카–볼테라 방정식의 (3)에 의해 $L$은 $(1, 1)$에서만 $0$이고 $D$의 다른 점에서는 양수이므로 $H = -L$은 $(1, 1)$에서 엄격한 극대이다. 평면의 해밀턴계의 (2)와 (3)에 의해 $(1, 1)$은 안정이지만 점근 안정이 아니다. $(x_1x_2)^{-1}$을 곱하면 점마다 화살표의 길이만 바뀌고 방향은 그대로이다. 로트카–볼테라 방정식은 1에 의해 해밀턴계가 아니지만, 이렇게 길이를 바꾸면 해밀턴계가 된다.
:::

:::exercise[$\alpha = 1$인 로트카–볼테라 방정식의 대칭]
$\alpha = 1$인 [[lotka-volterra-system|로트카–볼테라 방정식]] $x' = f(x)$를 생각한다.

1. $(u, v)$가 $\mathbb{R}$ 위에서 해이면 $t$에서의 값이 $(v(-t), u(-t))$인 곡선도 해임을 보여라.
2. $0 < a$, $a \ne 1$이고 $(a, a)$에서 출발한 해를 $(u, v)$, 그 가장 작은 주기를 $T$라 하자. $h_1(s) = s - 1 - \ln s$에 대하여 $h_1(b) = h_1(a)$이고 $b \ne a$인 양수 $b$가 정확히 하나 있음을 보이고, $u(T/2) = v(T/2) = b$임을 보여라.
:::

:::solution
"볼테라 (n)"은 [[lotka-volterra-system|로트카–볼테라 방정식]]의 번호이다.

**1.** $w(t) = v(-t)$, $z(t) = u(-t)$라 하자. $u' = (1 - v)u$, $v' = (u - 1)v$이므로 [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
w'(t) &= -v'(-t) \\
&= (1 - u(-t))v(-t) \\
&= (1 - z(t))w(t), \\
z'(t) &= -u'(-t) \\
&= (v(-t) - 1)u(-t) \\
&= (w(t) - 1)z(t)
\end{aligned}
$$
이다.

**2.** 볼테라 (5)에 의해 $(u, v)$는 $\mathbb{R}$에서 정의된 주기해이고 그 궤도는 $\{y \in D : h_1(y_1) + h_1(y_2) = 2h_1(a)\}$이다.

*$b$가 하나 있다.* 볼테라 (1)의 (i)에 의해 $h_1$은 $0 < s \le 1$에서 순감소, $1 \le s$에서 순증가이므로, $1$의 양쪽에서 각각 $h_1(a)$를 많아야 한 번 값으로 갖는다. $0 < h_1(a)$이고 $h_1(1) = 0$이며, 같은 (1)의 (ii)를 $M = h_1(a)$에 쓰면 $s_- < 1 < s_+$이고 $h_1(s_-)$와 $h_1(s_+)$가 $h_1(a)$보다 큰 $s_-$, $s_+$가 있다. $h_1$은 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $1$의 양쪽에서 각각 정확히 한 번 $h_1(a)$를 값으로 갖는다. 하나는 $a$이고 다른 하나가 $b$이다.

*$t = T/2$에서의 값.* 1의 곡선 $(v(-t), u(-t))$는 $t = 0$에서 $(a, a)$이므로 [[maximal-solution|최대 해]]의 (2)에 의해 $(u, v)$와 같다. 곧 모든 $t$에서 $u(t) = v(-t)$이다. $T$가 주기이므로 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (2)의 (i)에 의해
$$
\begin{aligned}
u(T/2) &= v(-T/2) \\
&= v(-T/2 + T) = v(T/2)
\end{aligned}
$$
이다. 이 값을 $d$라 하면 $(d, d)$는 궤도의 점이므로 $h_1(d) = h_1(a)$이고 $d = a$이거나 $d = b$이다. $d = a$이면 $T/2$가 주기가 되어 $T$가 가장 작은 주기라는 것과 어긋난다. 따라서 $d = b$이다.
:::

:::exercise[피식자만 스스로 제한될 때의 나선형 평형점]
$\alpha$는 양수이고 $0 < \lambda < 1$이라 하자. [[lotka-volterra-with-limited-growth|증가에 한계가 있는 로트카–볼테라 방정식]]에서 $\mu = 0$으로 둔
$$
\begin{aligned}
f(x) = \bigl(&(1 - x_2 - \lambda x_1)x_1, \\
&\alpha(x_1 - 1)x_2\bigr)
\end{aligned}
$$
를 생각한다.

1. $D$에 든 평형점 $p$를 구하고, $p$에서의 야코비 행렬을 구하여라.
2. $p$가 나선형인 것은 정확히 $\lambda^2 < 4\alpha(1 - \lambda)$일 때이고, 그렇지 않으면 마디형임을 보여라. $\alpha = 1$일 때 나선형인 $\lambda$의 범위를 구하여라.
3. 나선형인지 마디형인지와 상관없이 $D$의 모든 점에서 출발한 해가 $p$로 수렴하는 까닭을 말하고, $\lambda = 0$으로 두면 이 결론이 어떻게 달라지는지 말하여라.
:::

:::solution
"제한 (n)"은 [[lotka-volterra-with-limited-growth|증가에 한계가 있는 로트카–볼테라 방정식]]의 번호이다.

**1.** 제한 (2)에 $\mu = 0$을 넣으면 $p = (1, 1 - \lambda)$이다. 직접 확인하면 $x \in D$에서 $f(x) = 0$인 것은 정확히 $x_1 = 1$이고 $x_2 = 1 - \lambda$일 때이다. $\partial_1 f_1(x) = 1 - x_2 - 2\lambda x_1$, $\partial_2 f_1(x) = -x_1$, $\partial_1 f_2(x) = \alpha x_2$, $\partial_2 f_2(x) = \alpha(x_1 - 1)$이므로
$$
[Df(p)] = \begin{pmatrix} -\lambda & -1 \\ \alpha(1 - \lambda) & 0 \end{pmatrix}
$$
이다.

**2.** 대각합은 $-\lambda < 0$이고 행렬식은 $\alpha(1 - \lambda) > 0$이다. [[planar-equilibrium-types|평면의 평형점의 종류]]의 정의에 의해 $\lambda^2 < 4\alpha(1 - \lambda)$이면 나선형이고, $4\alpha(1 - \lambda) \le \lambda^2$이면 마디형이다.

$\alpha = 1$이면 조건은 $\lambda^2 + 4\lambda - 4 < 0$, 곧 $(\lambda + 2)^2 < 8$이다. $0 < \lambda$이므로 이것은 $\lambda < 2\sqrt{2} - 2$와 같다. $2\sqrt{2} - 2 < 1$이므로 나선형인 것은 $0 < \lambda < 2\sqrt{2} - 2$일 때이고, $2\sqrt{2} - 2 \le \lambda < 1$이면 마디형이다.

**3.** 제한 (2)는 $\lambda < 1$이기만 하면 모든 $x \in D$에서 $\varphi_x(t)$가 $p$로 수렴한다고 말한다. 종류는 $p$ 가까이에서의 선형화의 근이 실수인지에 관한 말이고, 수렴에는 영향을 주지 않는다. $\lambda = 0$이면 $\lambda$와 $\mu$가 모두 $0$이므로 제한의 가정이 성립하지 않고, 방정식은 [[lotka-volterra-system|로트카–볼테라 방정식]]이 된다. 그 항목의 (5)에 의해 $D$에서 $(1, 1)$이 아닌 점에서 출발한 해는 모두 주기해이고, 평형점으로 수렴하지 않는다. $\lambda$가 아무리 작은 양수여도 해는 $p$로 수렴하지만 $\lambda = 0$에서는 그렇지 않다.
:::
