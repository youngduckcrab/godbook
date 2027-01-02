---
title: 끝 온도가 변하는 반직선
title_en: The Half-Line with Varying Boundary Temperature
aliases: [비동차 디리클레 조건의 반직선, 경계 온도가 주어진 반직선, 끝 열류가 변하는 반직선, 경계 열원의 해, nonhomogeneous boundary data on the half-line, boundary temperature problem, signaling problem for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20"]
level: grad
summary: "긴 막대의 끝 온도가 시각에 따라 변할 때의 해를 끝 온도와 고정된 핵의 합성곱으로 적는다. 끝 온도가 연속인 시각마다 경계값이 얻어지는 것, 모서리에서 자료가 어긋나도 유계인 해가 하나뿐인 것, 라플라스 변환과의 관계, 끝의 열류가 주어진 경우를 증명한다."
requires: [heat-equation-in-n-variables, heat-kernel, heat-kernel-on-rn, heat-equation-on-a-half-line, initial-value-problem-for-the-heat-equation, integral-on-an-open-set, parameter-integrals-over-open-sets, error-function-and-step-data, constant-flux-and-contact-temperature, laplace-transform, laplace-transform-of-derivatives-and-convolutions, laplace-transform-table, integration-by-parts, mean-value-theorem, smooth-map-on-a-subset, continuous-on-compact-is-uniformly-continuous, continuously-differentiable]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.2.1절 The heat equation on a semi-infinite interval, 식 (683)–(696)의 풀이 (pp.200–202), 식 (697)–(702) (p.202), 식 (703), (704) (p.203)"
    checked: original
    note: "출처는 확산계수가 c² 인 방정식을 x 에 대한 사인 변환으로 풀어, 처음 온도의 항 (695)와 끝 온도의 항 (696)을 더한 식을 얻는다. 둘째 항의 핵 −2c²∂_xG 가 (1)의 ψ 이고, 식은 (3)의 (ii)의 것과 같다. 끝 온도가 0 이고 처음 온도가 상수인 경우에는 처음 값과 끝의 값을 확인하며, 처음 온도가 유계이면 그 항이 M erf(x/(2c√t)) 이하라서 시각이 크면 끝 온도의 항만 남는다고 적는다. (2)의 경계값, (3)과 (6)의 진술과 증명은 이 사이트에서 썼다."
  - ref: lebl-diffyqs
    loc: "6.5절 Example 6.5.3 (p.324), Exercise 6.5.105 (p.326)과 그 답 (p.455)"
    checked: original
    note: "끝의 기울기가 주어진 반직선을 라플라스 변환으로 풀어 합성곱으로 적는 예와, 끝 온도 f(t) 가 주어진 반직선의 연습문제이다. 앞의 것이 (6), 뒤의 것이 (2)와 (5)의 계산이다. 쪽수는 version 6.12 의 PDF 로 확인했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
점은 $(x, t) \in \mathbb{R}^2$로 쓰고, 열방정식 $\partial_tu = \partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우의 것이다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]], $\operatorname{erf}$와 $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]], 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], $\star$는 [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (4), 매끄럽다는 말은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. 끝점 $x = 0$에서의 미분계수는 오른쪽 미분계수이다.

$x > 0$이고 $\tau$가 실수일 때
$$
\psi(x, \tau) =
\begin{cases}
\dfrac{x\,e^{-x^2/(4\tau)}}{2\sqrt{\pi}\,\tau^{3/2}} & \tau > 0 \\[2ex]
0 & \tau \le 0
\end{cases}
$$
으로 정한다. $g : (0, \infty) \to \mathbb{R}$는 상자마다 적분가능하고, 모든 $T > 0$에서 $(0, T)$ 위에서 유계이다.

1. (**핵**) $\psi$는 $\{(x, \tau) : x > 0\}$에서 매끄럽고 열방정식의 해이다. $\tau > 0$이면 $\psi(x, \tau) = -2\,\partial_x\mathsf{K}_{4\pi\tau}(x)$이고 $\tau$에 대한 $\operatorname{erfc}\bigl(x/(2\sqrt{\tau})\bigr)$의 도함수이다. $\delta > 0$이면
   $$
   \begin{aligned}
   \int_0^\delta \psi(x, \tau)\,d\tau &= \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{\delta}}\Bigr), \\
   \int_0^\infty \psi(x, \tau)\,d\tau &= 1
   \end{aligned}
   $$
   이다.
2. (**끝 온도가 $g$인 해**) $x > 0$, $t > 0$에서
   $$
   u(x, t) = \int_0^t \psi(x, t - s)\,g(s)\,ds
   $$
   로 정한다. 곧 $u(x, \cdot) = \psi(x, \cdot) \star g$이다.
   - (i) $u$는 $x > 0$, $t > 0$에서 매끄럽고 열방정식의 해이다.
   - (ii) $(0, t)$에서 $|g| \le B$이면 $|u(x, t)| \le B\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$이다. 따라서 $x_0 > 0$이면 $(x, t) \to (x_0, 0)$일 때 $u(x, t) \to 0$이다.
   - (iii) $g$가 $t_0 > 0$에서 연속이면 $(x, t) \to (0, t_0)$일 때 $u(x, t) \to g(t_0)$이다.
   - (iv) $t \to 0+$일 때 $g(t) \to 0$이면 $(x, t) \to (0, 0)$일 때 $u(x, t) \to 0$이다.
3. (**유일성과 처음 온도가 있는 문제**) $f : [0, \infty) \to \mathbb{R}$는 연속이다.
   - (i) $T > 0$이고 $u_1$, $u_2$가 $[0, \infty) \times [0, T]$에서 연속, $x > 0$, $0 < t < T$에서 열방정식의 해이며 어떤 $B, b \ge 0$으로 $|u_1|, |u_2| \le Be^{bx^2}$이라 하자. $t = 0$인 점과 $x = 0$인 점에서 $u_1 = u_2$이면 $u_1 = u_2$이다.
   - (ii) $f$가 유계이고 $g$가 $[0, \infty)$에서 정한 연속함수라 하자. $f(0) = g(0)$은 가정하지 않는다. $[0, \infty) \times [0, \infty)$에서 $(0, 0)$을 뺀 집합 $P$에서 연속이고, 모든 $T > 0$에서 $P \cap \{t \le T\}$ 위에서 유계이며, $x > 0$, $t > 0$에서 열방정식의 해이고, $x > 0$이면 $u(x, 0) = f(x)$, $t > 0$이면 $u(0, t) = g(t)$인 함수 $u : P \to \mathbb{R}$가 정확히 하나 있다. $x > 0$, $t > 0$에서
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \int_0^t \psi(x, t - s)g(s)\,ds \\
     &\ + \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
     &\quad\ - \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy
     \end{aligned}
     $$
     이다. $f(0) = g(0)$이면 $u(0, 0) = f(0)$으로 정한 $u$는 $(0, 0)$에서도 연속이다.
4. (변화율로 적은 꼴) $g$가 $[0, \infty)$에서 [[continuously-differentiable|연속미분가능]]하면, (2)의 $u$는 $x > 0$, $t > 0$에서
   $$
   \begin{aligned}
   &u(x, t) = g(0)\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \\
   &\ + \int_0^t g'(s)\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t - s}}\Bigr)\,ds
   \end{aligned}
   $$
   이다.
5. (**변환**) $\sigma \ge 0$이고 $g$가 [[laplace-transform|σ 에서 변환된다]]고 하자. $x > 0$, $s > \sigma$이면 (2)의 $u(x, \cdot)$는 $s$에서 변환되고
   $$
   \mathscr{L}(u(x, \cdot))(s) = e^{-x\sqrt{s}}\,\mathscr{L}g(s)
   $$
   이다.
6. (**끝의 열류가 $g$인 해**) $x \ge 0$, $t > 0$에서
   $$
   v(x, t) = 2\int_0^t \mathsf{K}_{4\pi(t - s)}(x)\,g(s)\,ds
   $$
   로, $v(x, 0) = 0$으로 정한다.
   - (i) $v$는 $[0, \infty) \times [0, \infty)$에서 연속이고 $x > 0$, $t > 0$에서 매끄러우며 열방정식의 해이다. $(0, t)$에서 $|g| \le B$이면 $|v(x, t)| \le 2B\sqrt{t/\pi}$이다.
   - (ii) $x > 0$이면 $-\partial_1v(x, t)$는 (2)의 $u(x, t)$이다. $g$가 $t_0 > 0$에서 연속이면 $-\partial_1v(0, t_0) = g(t_0)$이다.
   - (iii) $g$가 $(0, \infty)$에서 연속이고 $T > 0$이라 하자. $[0, \infty) \times [0, T]$에서 연속, $x > 0$, $0 < t < T$에서 열방정식의 해이고 $t = 0$에서 $0$이며, 어떤 $B, b \ge 0$으로 크기가 $Be^{bx^2}$ 이하이고, $0 < t < T$에서 $-\partial_1\tilde{v}(0, t) = g(t)$인 함수 $\tilde{v}$는 $v$뿐이다.
:::

:::english
Points are written $(x, t) \in \mathbb{R}^2$, and solutions of the heat equation $\partial_tu = \partial_1\partial_1u$ are those of the entry on the heat equation in $n$ space variables with $n = 1$. The kernel $\mathsf{K}_{4\pi t}$ is the heat kernel, $\operatorname{erf}$ and $\operatorname{erfc}$ are the error function and its complement, "integrable on every box" is that of the entry on integrals over open sets, $\star$ is convolution on the half-line, and smoothness is as usual. Derivatives at the end point $x = 0$ are right-hand derivatives.

For $x > 0$ and real $\tau$ let $\psi(x, \tau) = \frac{x}{2\sqrt{\pi}\,\tau^{3/2}}\,e^{-x^2/(4\tau)}$ if $\tau > 0$ and $\psi(x, \tau) = 0$ if $\tau \le 0$. Let $g : (0, \infty) \to \mathbb{R}$ be integrable on every box and bounded on $(0, T)$ for every $T > 0$.

1. (The kernel) $\psi$ is smooth on $\{(x, \tau) : x > 0\}$ and solves the heat equation. For $\tau > 0$ one has $\psi(x, \tau) = -2\,\partial_x\mathsf{K}_{4\pi\tau}(x)$, and $\psi(x, \tau)$ is the derivative of $\operatorname{erfc}\bigl(x/(2\sqrt{\tau})\bigr)$ with respect to $\tau$. If $\delta > 0$, then $\int_0^\delta \psi(x, \tau)\,d\tau = \operatorname{erfc}\bigl(x/(2\sqrt{\delta})\bigr)$, and $\int_0^\infty \psi(x, \tau)\,d\tau = 1$.
2. (Solution with end temperature $g$) For $x > 0$, $t > 0$ put $u(x, t) = \int_0^t \psi(x, t - s)\,g(s)\,ds$, that is, $u(x, \cdot) = \psi(x, \cdot) \star g$.
   - (i) $u$ is smooth and solves the heat equation for $x > 0$, $t > 0$.
   - (ii) If $|g| \le B$ on $(0, t)$, then $|u(x, t)| \le B\operatorname{erfc}\bigl(x/(2\sqrt{t})\bigr)$. Hence $u(x, t) \to 0$ as $(x, t) \to (x_0, 0)$ when $x_0 > 0$.
   - (iii) If $g$ is continuous at $t_0 > 0$, then $u(x, t) \to g(t_0)$ as $(x, t) \to (0, t_0)$.
   - (iv) If $g(t) \to 0$ as $t \to 0+$, then $u(x, t) \to 0$ as $(x, t) \to (0, 0)$.
3. (Uniqueness, and the problem with an initial temperature) Let $f : [0, \infty) \to \mathbb{R}$ be continuous.
   - (i) Let $T > 0$ and let $u_1$, $u_2$ be continuous on $[0, \infty) \times [0, T]$, solve the heat equation for $x > 0$, $0 < t < T$, and satisfy $|u_1|, |u_2| \le Be^{bx^2}$ for some $B, b \ge 0$. If $u_1 = u_2$ at the points with $t = 0$ and at the points with $x = 0$, then $u_1 = u_2$.
   - (ii) Let $f$ be bounded and let $g$ be a continuous function on $[0, \infty)$. It is not assumed that $f(0) = g(0)$. Let $P$ be $[0, \infty) \times [0, \infty)$ without $(0, 0)$. There is exactly one function $u : P \to \mathbb{R}$ that is continuous, bounded on $P \cap \{t \le T\}$ for every $T > 0$, a solution of the heat equation for $x > 0$, $t > 0$, and satisfies $u(x, 0) = f(x)$ for $x > 0$ and $u(0, t) = g(t)$ for $t > 0$. For $x > 0$, $t > 0$ it is $u(x, t) = \int_0^t \psi(x, t - s)g(s)\,ds + \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) - \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy$. If $f(0) = g(0)$, then $u$ with $u(0, 0) = f(0)$ is continuous at $(0, 0)$ as well.
4. (In terms of the rate of change) If $g$ is continuously differentiable on $[0, \infty)$, then for $x > 0$, $t > 0$ the function $u$ of (2) is $u(x, t) = g(0)\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr) + \int_0^t g'(s)\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t - s}}\bigr)\,ds$.
5. (Transform) Let $\sigma \ge 0$ and let $g$ be transformable at $\sigma$. For $x > 0$ and $s > \sigma$ the function $u(x, \cdot)$ of (2) is transformable at $s$ and $\mathscr{L}(u(x, \cdot))(s) = e^{-x\sqrt{s}}\,\mathscr{L}g(s)$.
6. (Solution with end flux $g$) Put $v(x, t) = 2\int_0^t \mathsf{K}_{4\pi(t - s)}(x)\,g(s)\,ds$ for $x \ge 0$, $t > 0$, and $v(x, 0) = 0$.
   - (i) $v$ is continuous on $[0, \infty) \times [0, \infty)$, and it is smooth and solves the heat equation for $x > 0$, $t > 0$. If $|g| \le B$ on $(0, t)$, then $|v(x, t)| \le 2B\sqrt{t/\pi}$.
   - (ii) For $x > 0$, $-\partial_1v(x, t)$ is the $u(x, t)$ of (2). If $g$ is continuous at $t_0 > 0$, then $-\partial_1v(0, t_0) = g(t_0)$.
   - (iii) Let $g$ be continuous on $(0, \infty)$ and $T > 0$. The only function $\tilde{v}$ that is continuous on $[0, \infty) \times [0, T]$, solves the heat equation for $x > 0$, $0 < t < T$, vanishes at $t = 0$, is bounded in size by $Be^{bx^2}$ for some $B, b \ge 0$, and satisfies $-\partial_1\tilde{v}(0, t) = g(t)$ for $0 < t < T$ is $v$.
:::

## 직관

끝의 온도를 시각 $0$부터 줄곧 $1$로 두면 답은 $\operatorname{erfc}(x/(2\sqrt{t}))$입니다. 끝의 온도를 시각 $s$에서 $s + ds$까지만 $1$로 두었다가 다시 $0$으로 내리면, 답은 시각 $s$에서 켠 것에서 시각 $s + ds$에서 켠 것을 뺀 것입니다. 이것은 $\psi(x, t - s)\,ds$입니다. 끝의 온도 $g$는 이런 짧은 펄스를 높이 $g(s)$로 이어 붙인 것이고, 방정식이 선형이므로 답도 이어 붙이면 됩니다.

$\psi(x, \tau)$는 $\tau$에 대하여 적분이 $1$입니다. 그래서 깊이 $x$의 온도는 끝의 온도를 지난 시각들에 걸쳐 평균한 것입니다. 깊이가 얕으면 무게가 거의 지금에 몰려 있고, 깊으면 오래전까지 넓게 퍼집니다. 무게가 가장 큰 것은 $\tau = x^2/6$만큼 전의 온도입니다.

모서리 $(0, 0)$에서 처음 온도와 끝의 온도가 어긋나면 그 점에서는 어떤 함수도 연속일 수 없습니다. 그래도 어긋난 것이 한 점뿐이어서, 유계인 해만 찾으면 답이 여럿이 되지는 않습니다. 유계라는 조건은 뺄 수 없습니다. $\psi$ 자신이 다른 모든 조건을 자료 $0$으로 만족하기 때문입니다.

## 증명

:::idea
핵 $\psi$가 시각 $0$을 지나 매끄럽게 $0$으로 이어지므로, 적분의 끝이 $t$라는 것을 잊고 매개변수 적분으로 미분할 수 있다. 경계값은 $\psi$의 무게가 $x \to 0$일 때 $\tau = 0$ 가까이에 몰리는 것에서 나온다. 모서리가 어긋난 경우의 유일성은 조금 지난 시각 $\tau$에서 다시 시작하여, 그때의 값이 큰 곳이 모서리 가까이와 먼 곳뿐이라는 것을 써서 최대 원리로 누른다.
:::

:::hint[1단계: 핵]
$n = 1$인 열핵을 $t \le 0$에서 $0$으로 늘인 함수 $H$는 원점을 빼고 매끄러운 해이다. $-2\,\partial_1H$를 계산하라.
:::

:::hint[2단계: 경계값]
$u(x, t) - g(t_0)$을 $\int_0^t \psi(x, t - s)(g(s) - g(t_0))\,ds$와 나머지로 나누고, 앞의 것을 $t - s < \delta$인 부분과 아닌 부분으로 다시 나누어라. 뒷부분에서 $\psi$의 적분은 얼마 이하인가?
:::

:::hint[3단계: 모서리가 어긋난 두 해의 차]
두 해의 차 $w$는 $(0, 0)$만 빼고 연속이고 유계이며 자료가 $0$이다. 작은 $\tau > 0$에서 $|w(x, \tau)|$는 $\delta \le x \le R$에서 작고 나머지에서는 상수 이하이다. 이것을 처음 값으로 보고 전체 직선의 열핵 적분과 견주어라.
:::

:::proof
$H : \mathbb{R}^2 - \{0\} \to \mathbb{R}$를 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 $n = 1$인 함수라 하자. $t > 0$이면 $H(x, t) = \mathsf{K}_{4\pi t}(x)$, $t \le 0$이면 $0$이다. "반직선 ($m$)"은 [[heat-equation-on-a-half-line|반직선 위의 열방정식]], "매개변수 ($m$)"은 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]], "오차함수 ($m$)"은 오차함수와 계단 자료의 번호이다.

**1의 증명.** ℝⁿ 의 열핵의 (1)에 의해 $\tau > 0$에서
$$
-2\,\partial_1H(x, \tau) = \frac{x}{\tau}H(x, \tau) = \psi(x, \tau)
$$
이고, 그 항목의 (6)에 의해 $H$는 $\mathbb{R}^2 - \{0\}$에서 매끄럽고 $\tau \le 0$에서 모든 편도함수가 $0$이다. 따라서 $x > 0$에서 $\psi = -2\,\partial_1H$는 매끄럽다. $H$가 $\tau \ne 0$에서 해이고 편도함수가 연속이므로 $\{x > 0\}$ 전체에서 $\partial_\tau H = \partial_1\partial_1H$이고, 이것을 $x$로 미분하면 $\psi$도 해이다.

$\tau > 0$에서
$$
\begin{aligned}
&\frac{d}{d\tau}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{\tau}}\Bigr) \\
&\quad = -\frac{2}{\sqrt{\pi}}e^{-x^2/(4\tau)} \cdot \Bigl(-\frac{x}{4\tau^{3/2}}\Bigr) \\
&\quad = \psi(x, \tau)
\end{aligned}
$$
이다. $\tau \to 0+$이면 $\operatorname{erfc}(x/(2\sqrt{\tau})) \to 0$이고 $\tau \to \infty$이면 $\operatorname{erfc}(0) = 1$로 가므로 두 적분의 값을 얻는다.

**2의 증명.** (i) $T > 0$을 고정하고 $G = \{(x, t) : x > 0,\ t < T\}$, $U = (0, T)$라 하자. $k((x, t), s) = \psi(x, t - s)$는 $G \times U$에서 매끄럽고, $s \ge t$이면 $0$이다. $G$에 포함되는 콤팩트 집합 $C$와 번호 열 $\alpha$에 대하여, $(x, t) \in C$, $s \in U$이면 $(x, t - s)$는 $\{x > 0\}$의 어떤 콤팩트 집합에 들므로 $|(\partial_\alpha\psi)(x, t - s)|$는 $C \times U$에서 어떤 상수 이하이다. $g$는 $U$에서 유계이고 $U$는 유계이므로, $k$의 모든 편도함수에 $g$를 곱한 것은 국소적으로 지배된다. 매개변수 (3)에 의해, $(x, t)$에서의 값이
$$
\int_0^T \psi(x, t - s)g(s)\,ds
$$
인 함수는 $G$에서 매끄럽고 열방정식의 해이다. $0 < t < T$이면 이 값은 $u(x, t)$이다. $T$는 아무 양수이다.

(ii) (1)에 의해 $|u(x, t)| \le B\int_0^t \psi(x, \tau)\,d\tau = B\operatorname{erfc}(x/(2\sqrt{t}))$이다. $0 < t \le 1$이면 $B$를 $(0, 1)$에서의 상한으로 잡을 수 있고, $(x, t) \to (x_0, 0)$이면 $x/(2\sqrt{t}) \to \infty$이므로 오른쪽은 $0$으로 간다.

(iii) $\varepsilon > 0$이라 하자. $2\delta < t_0$이고 $|s - t_0| < 2\delta$이면 $|g(s) - g(t_0)| \le \varepsilon$인 $\delta > 0$을 잡고, $(0, 2t_0)$에서의 $|g|$의 상한을 $B$라 하자. $|t - t_0| < \delta$이면 $t < 2t_0$이고
$$
\begin{aligned}
&u(x, t) - g(t_0) \\
&\ = \int_0^t \psi(x, t - s)\bigl(g(s) - g(t_0)\bigr)\,ds \\
&\quad - g(t_0)\operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. $t - \delta < s < t$인 $s$는 $|s - t_0| < 2\delta$이므로 그 부분의 적분은 크기가 $\varepsilon$ 이하이다. 나머지에서는 $|g(s) - g(t_0)| \le 2B$이고 $\int_\delta^\infty \psi(x, \tau)\,d\tau = \operatorname{erf}(x/(2\sqrt{\delta}))$이므로
$$
\begin{aligned}
&|u(x, t) - g(t_0)| \le \varepsilon \\
&\quad + 2B\operatorname{erf}\Bigl(\frac{x}{2\sqrt{\delta}}\Bigr) + B\operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. $x \to 0$, $t \to t_0$이면 뒤의 두 항은 $0$으로 가므로 $(0, t_0)$에 가까운 점에서 왼쪽은 $2\varepsilon$ 이하이다.

(iv) $(0, t)$에서의 $|g|$의 상한을 $B_t$라 하면 $B_t \to 0$이고 (ii)에 의해 $|u(x, t)| \le B_t$이다.

**3의 증명.** (i) $z = u_1 - u_2$는 $|z| \le 2Be^{bx^2}$이고 $t = 0$과 $x = 0$에서 $0$이다. $z$와 $-z$에 반직선 (1)의 (i)을 $M = 0$으로 쓰면 $z = 0$이다.

(ii) *존재.* $f_0 = f - f(0)$은 연속이고 유계이며 $f_0(0) = 0$이다. 반직선 (4)의 (iv)와 (2)에 의해
$$
\begin{aligned}
&u_0(x, t) = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
&\qquad\quad - \mathsf{K}_{4\pi t}(x + y)\bigr)f_0(y)\,dy
\end{aligned}
$$
는 $[0, \infty) \times [0, \infty)$에서 연속이고 유계인 해로서 $u_0(x, 0) = f_0(x)$, $u_0(0, t) = 0$이다. $f_0$을 상수 $1$로 바꾼 적분은
$$
\begin{aligned}
&\int_{-x}^\infty \mathsf{K}_{4\pi t} - \int_x^\infty \mathsf{K}_{4\pi t} \\
&\quad = \int_{-x}^x \mathsf{K}_{4\pi t} = \operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. 이 함수는 $P$에서 연속이 되게 늘일 수 있고, 그 값은 $x > 0$, $t = 0$에서 $1$, $x = 0$, $t > 0$에서 $0$이다. (2)의 적분을 $u_g$로 쓰면, $x > 0$, $t = 0$에서 $0$, $x = 0$, $t > 0$에서 $g(t)$로 늘인 $u_g$는 (2)에 의해 $P$에서 연속이고 $P \cap \{t \le T\}$에서 유계이다. 따라서
$$
\begin{aligned}
u(x, t) &= u_g(x, t) + u_0(x, t) \\
&\quad + f(0)\operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
가 바라는 함수이고 적은 식과 같다.

$f(0) = g(0)$이면 (2)를 $g - g(0)$에 쓰고 상수 $g(0)$의 몫 $g(0)\operatorname{erfc}(x/(2\sqrt{t}))$을 따로 적어
$$
u = f(0) + u_0 + u_{g - g(0)}
$$
를 얻는다. $(0, 0)$에서 $u_0 \to 0$이고 (2)의 (iv)에 의해 $u_{g - g(0)} \to 0$이므로 $u \to f(0)$이다.

*유일성.* 두 함수의 차를 $w$라 하자. $w$는 $P$에서 연속이고 $t > 0$, $x = 0$인 점과 $t = 0$, $x > 0$인 점에서 $0$이며 $x > 0$, $t > 0$에서 해이다. $T > 0$을 고정하고 $P \cap \{t \le T\}$에서 $|w| \le B$라 하자. $\varepsilon > 0$, $0 < 2\delta < \frac{R}{2}$라 하자. $w$는 콤팩트 집합 $[\delta, R] \times [0, T]$에서 고르게 연속이고([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]) $t = 0$에서 $0$이므로, $\tau_0 > 0$이 있어 $0 < \tau < \tau_0$, $\delta \le x \le R$이면 $|w(x, \tau)| \le \varepsilon$이다.

$\varphi : \mathbb{R} \to [0, 1]$을 연속이고 $|y| \le \delta$와 $y \ge R$에서 $1$, $2\delta \le |y|$이며 $y \le \frac{R}{2}$인 곳에서 $0$이고 그 사이에서는 일차함수인 것으로 정하고, 그 열핵 적분을 $V$라 하자. [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1), (2), (4)에 의해 $V$는 $t \ge 0$에서 연속이고 $0 \le V \le 1$이며 $t > 0$에서 해이다. 그러면 모든 $x \ge 0$에서
$$
|w(x, \tau)| \le \varepsilon + B\varphi(x)
$$
이다. $0 \le t \le T - \tau$에서 $z(x, t) = w(x, \tau + t) - \varepsilon - BV(x, t)$로 두면 $z$는 연속이고 유계이며 $x > 0$, $t > 0$에서 해이다. $z(x, 0) \le 0$이고 $z(0, t) = -\varepsilon - BV(0, t) \le 0$이므로 반직선 (1)의 (i)에 의해 $z \le 0$이다. $-w$에도 같은 말을 하면
$$
|w(x, \tau + t)| \le \varepsilon + BV(x, t)
$$
이다. $x$와 $0 < t < T$를 고정하고 $\tau \to 0$으로 보내면 $|w(x, t)| \le \varepsilon + BV(x, t)$이다. 한편 $\mathsf{K}_{4\pi t} \le \frac{1}{\sqrt{4\pi t}}$이므로 $R > 2x$일 때
$$
\begin{aligned}
V(x, t) &\le \int_{-2\delta}^{2\delta} \mathsf{K}_{4\pi t}(x - y)\,dy \\
&\quad + \int_{R/2}^\infty \mathsf{K}_{4\pi t}(x - y)\,dy \\
&\le \frac{4\delta}{\sqrt{4\pi t}} + \operatorname{erfc}\Bigl(\frac{R/2 - x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. $V$는 $\delta$와 $R$에 따라 정해지지만 왼쪽의 $w(x, t)$는 그렇지 않다. $\delta \to 0$, $R \to \infty$, $\varepsilon \to 0$으로 보내면 $w(x, t) = 0$이다. $T$는 아무 양수이다.

**4의 증명.** $x > 0$, $t > 0$을 고정하고 $0 \le s < t$에서 $q(s) = \operatorname{erfc}\bigl(x/(2\sqrt{t - s})\bigr)$, $q(t) = 0$으로 두자. (1)에 의해 $s < t$에서 $q'(s) = -\psi(x, t - s)$이고, $s \to t$이면 $q$와 $q'$이 모두 $0$으로 가므로 $q$는 $[0, t]$에서 연속미분가능하다([[mean-value-theorem|평균값 정리]]). [[integration-by-parts|부분적분]]에 의해
$$
\begin{aligned}
&\int_0^t \psi(x, t - s)g(s)\,ds = -\int_0^t q'g \\
&\quad = q(0)g(0) - q(t)g(t) + \int_0^t qg'
\end{aligned}
$$
이고 $q(t) = 0$이다.

**5의 증명.** $\psi(x, \cdot)$는 연속이고 $0 \le \psi$, $\int_0^\infty \psi(x, \tau)\,d\tau = 1$이므로 $0$에서, 따라서 $\sigma$에서 변환된다. 도함수와 합성곱의 라플라스 변환의 (5)에 의해 $\mathscr{L}(\psi(x, \cdot) \star g)(s) = \mathscr{L}(\psi(x, \cdot))(s)\,\mathscr{L}g(s)$이고, [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (3)에 의해 $\mathscr{L}(\psi(x, \cdot))(s) = e^{-x\sqrt{s}}$이다.

**6의 증명.** $x > 0$에서 $2H(x, t - s)$에 (2)의 (i)의 논법을 그대로 쓰면 $v$는 매끄러운 해이고, 적분 안에서 미분하면 (1)에 의해
$$
\begin{aligned}
&-\partial_1v(x, t) \\
&\ = \int_0^t (-2\,\partial_1H)(x, t - s)g(s)\,ds \\
&\ = u(x, t)
\end{aligned}
$$
이다. $(0, t)$에서 $|g| \le B$이면 $x \ge 0$에서
$$
\begin{aligned}
|v(x, t)| &\le 2B\int_0^t \frac{d\tau}{\sqrt{4\pi\tau}} = 2B\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
이다.

*연속.* 위의 어림에 의해 $v$는 $t = 0$인 점에서 연속이다. $t > 0$을 고정하면 $|2\mathsf{K}_{4\pi\tau}(x)g(t - \tau)| \le B(\pi\tau)^{-1/2}$이고 $\mathsf{K}_{4\pi\tau}(x)$는 $x$와 $\tau > 0$에 대하여 연속이므로, 매개변수 (1)에 의해 $v(\cdot, t)$는 $[0, \infty)$에서 연속이다. $(0, t)$에서 $|g| \le B$이면 (2)의 (ii)에 의해 $x > 0$에서 $|\partial_1v(x, t)| \le B$이므로, 평균값 정리에 의해
$$
|v(x, t) - v(0, t)| \le Bx
$$
이다. $T > 0$, $0 < t, t_0 < T$라 하고 $(0, T)$에서 $|g| \le B$라 하자. $x \ge 0$, $y > 0$이면
$$
\begin{aligned}
&|v(x, t) - v(0, t_0)| \le Bx + 2By \\
&\qquad + |v(y, t) - v(y, t_0)|
\end{aligned}
$$
이다. $y$를 작게 잡은 다음 $t$를 $t_0$에 가깝게 잡으면 오른쪽이 작아지므로 $v$는 $(0, t_0)$에서 연속이다. $x > 0$인 점에서는 매끄럽다.

*끝의 열류.* $g$가 $t_0$에서 연속이라 하자. $x > 0$이면 평균값 정리에 의해 $0 < \xi < x$가 있어
$$
\begin{aligned}
\frac{v(x, t_0) - v(0, t_0)}{x} &= \partial_1v(\xi, t_0) \\
&= -u(\xi, t_0)
\end{aligned}
$$
이고, $x \to 0$이면 (2)의 (iii)에 의해 오른쪽은 $-g(t_0)$으로 간다.

*유일성.* $v$는 (i)에 의해 조건을 만족한다. $\tilde{v}$도 그렇다고 하고 $z = \tilde{v} - v$로 두자. $z$의 크기는 어떤 $B', b' \ge 0$으로 $B'e^{b'x^2}$ 이하이고 $z(x, 0) = 0$이며 $0 < t < T$에서 $\partial_1z(0, t) = 0$이다. $z$와 $-z$에 반직선 (1)의 (ii)를 $M = 0$으로 쓰면 $z = 0$이다.
:::

## 예시와 반례

:::example[끝을 한 동안만 데운 막대]
$0 < s < 1$에서 $g(s) = 1$, $s \ge 1$에서 $g(s) = 0$이라 합시다. $g$는 $1$에서 끊겨 있지만 (2)의 가정을 만족합니다. (1)에 의해 $t > 1$에서
$$
\begin{aligned}
u(x, t) &= \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \\
&\quad - \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t - 1}}\Bigr)
\end{aligned}
$$
입니다. 끝은 시각 $1$이 지나자마자 $0$으로 돌아가지만, $x = 1$의 온도는 시각 $1$에서 $0.47950$이고 그 뒤에도 잠시 더 올라 시각 $1.05$쯤에 $0.48864$까지 갔다가 내려갑니다. 소식이 거리 $x$를 가는 데 $x^2$ 정도의 시간이 들기 때문입니다.
:::

:::example[끝의 온도가 일정하게 오르는 막대]
$g(t) = t$이면 (4)에서 $u(x, t) = \int_0^t \operatorname{erfc}\bigl(x/(2\sqrt{\tau})\bigr)\,d\tau$이고, 적분하면
$$
\begin{aligned}
u(x, t) &= \Bigl(t + \frac{x^2}{2}\Bigr)\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \\
&\quad - x\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)}
\end{aligned}
$$
입니다. $x = 0$을 넣으면 $t$입니다. 미분하면 $\partial_1u = x\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr) - 2\sqrt{\frac{t}{\pi}}\,e^{-x^2/(4t)}$이므로, 끝에서 안으로 드는 열류는 $2\sqrt{t/\pi}$입니다.
:::

:::example[열류에서 온도로, 온도에서 열류로]
$g$가 상수 $1$이면 (6)의 $v$는 [[constant-flux-and-contact-temperature|정해진 열류와 접촉 온도]]의 (1)의 $w$입니다. 두 함수가 같은 조건을 만족하고 (iii)에 의해 그런 함수가 하나이기 때문입니다. 끝의 온도는 $2\sqrt{t/\pi}$입니다.

일반의 열류 $g$에서는 끝의 온도가
$$
v(0, t) = \frac{1}{\sqrt{\pi}}\int_0^t \frac{g(s)}{\sqrt{t - s}}\,ds
$$
입니다. 표면에서 열류를 재면 막대의 안을 들여다보지 않고도 표면의 온도를 알 수 있다는 식입니다. 지금의 온도에 모든 지난 열류가 들어 있고, 오래된 것일수록 작게 셉니다.
:::

:::counterexample[유계라는 조건이 없으면 해가 여럿이다]
$\psi$를 $t$의 함수로 보고 $x > 0$에서 $\psi(x, 0) = 0$, $t > 0$에서 $\psi(0, t) = 0$으로 늘입시다. $\psi$는 $P$에서 연속이고, 열방정식의 해이며, 처음 온도와 끝의 온도가 모두 $0$입니다. 그러나 영함수가 아닙니다. (3)의 (ii)에 어긋나지 않는 것은
$$
\psi(\sqrt{t}, t) = \frac{e^{-1/4}}{2\sqrt{\pi}\,t}
$$
이 $t \to 0+$일 때 한없이 커지기 때문입니다. 시각 $0$에 모서리에서 열을 한 번 넣고 곧바로 끝을 식힌 막대라고 읽을 수 있습니다.
:::

:::counterexample[모서리에서 어긋난 자료]
$f = 0$이고 $g = 1$이면 $u = \operatorname{erfc}(x/(2\sqrt{t}))$입니다. $c > 0$이고 $x = c\sqrt{t}$를 따라 $(0, 0)$으로 가면 값은 늘 $\operatorname{erfc}(c/2)$입니다. $c$마다 다르므로 $(0, 0)$에서의 값을 어떻게 정해도 연속이 되지 않습니다. (3)의 (ii)에서 $(0, 0)$을 뺀 까닭입니다.
:::

## 확인 질문

:::check[끝의 온도 g 가 양수이면 막대 안의 온도가 g 의 최댓값을 넘을 수 있는가? 처음 온도는 0 이다.]
없습니다. $0 \le g \le B$이면 $\psi \ge 0$이므로 $0 \le u(x, t) \le B\operatorname{erfc}(x/(2\sqrt{t})) < B$입니다($x > 0$). 깊이 들어갈수록 상한이 작아집니다.
:::

:::check[어느 시각 뒤에 끝의 온도가 늘 0 이면, 그 뒤 막대 안의 온도는 얼마나 빨리 줄어드는가?]
$s > 1$에서 $g(s) = 0$이고 $|g| \le B$라 합시다. $t > 1$이면 $u(x, t) = \int_0^1 \psi(x, t - s)g(s)\,ds$이고 $\psi(x, \tau) \le \frac{x}{2\sqrt{\pi}\,\tau^{3/2}}$이므로 $|u(x, t)| \le \frac{Bx}{2\sqrt{\pi}\,(t - 1)^{3/2}}$입니다. $x$를 고정하면 $t^{-3/2}$의 크기로 줄어듭니다. 막대의 끝이 단열되어 있을 때의 $t^{-1/2}$보다 빠른데, 열이 차가운 끝으로 빠져나가기 때문입니다.
:::

:::check[식 (2)에 x 로 0 을 그대로 넣으면 0 이 나온다. 경계값이 g 라는 것과 모순인가?]
모순이 아닙니다. $x = 0$에서 $\psi$는 $\tau > 0$인 모든 곳에서 $0$이지만, $x \to 0$일 때 $\psi(x, \tau)$의 적분은 늘 $1$이고 무게가 $\tau = 0$으로 몰립니다. 극한과 적분을 바꿀 수 없는 경우입니다. 그래서 (2)의 식은 $x > 0$에서만 쓰고 $x = 0$의 값은 극한으로 정합니다.
:::
