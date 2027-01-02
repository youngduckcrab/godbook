---
title: 갑자기 움직이는 판과 흔들리는 판
title_en: Stokes' First and Second Problems
aliases: [스토크스의 첫째 문제, 스토크스의 둘째 문제, 레일리 문제, 스토크스 층, 진동하는 평판, Stokes first problem, Stokes second problem, Rayleigh problem, Stokes layer, oscillating plate]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35K05", "35Q30"]
level: grad
summary: 평평한 판 위의 멈춘 유체를 판이 끌 때 속도는 반직선의 열방정식을 따른다. 갑자기 움직이기 시작한 판에서는 끌려 오는 층이 시간의 제곱근으로 두꺼워지고, 좌우로 흔들리는 판에서는 층의 두께가 진동수로 정해진 채 머문다. 판이 받는 마찰도 구한다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, parallel-flow-method, heat-equation-in-n-variables, error-function-and-step-data, boundary-temperature-on-a-half-line, periodic-boundary-temperature, continuously-differentiable]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§11, 갑자기 움직이는 평면 (pp.47–48)과 면이 받는 힘 (pp.48–49); §12 (p.49), 멈춘 판 위의 흐름과 층의 두께 (pp.51–52)"
    checked: original
    note: "출처는 갑자기 일정한 속도로 움직이는 평면 위의 흐름을 닮음 변수로 풀어 이 항목의 (2)의 식을 얻고, 평면에서의 거리를 고정하면 속도가 평면의 속도로 간다고 적는다. 면이 받는 힘의 식과, 속도가 시간 T 동안 √(νT) 정도의 거리까지 퍼진다는 말도 있다. 점성을 0 으로 보낸 극한이 처음부터 점성이 없는 경우와 다르다는 설명(p.48)은 반례 '점성을 0으로 보내도 사라지지 않는 마찰의 자리'와 같은 내용이다. §12 는 멈춘 판 위를 지나는 흐름을 오차함수로 적고 층의 두께를 √(νt) 로 잰다. 유일성, 일반의 판 속도인 (1), 마찰의 (3)과 흔들리는 판의 (4), (5)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega = \{x \in \mathbb{R}^2 : x_2 > 0\}$는 평평한 판 $\{x_2 = 0\}$ 위의 공간이다. 나비에–스토크스 방정식, 고전적 해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 힘은 $0$이다. 밀도는 양의 상수 $\rho$이고 점성계수는 $\mu = \rho\nu$이다. $\operatorname{erf}$와 $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것이다. 판은 제자리에서 $x_1$의 방향으로만 움직이고 점착 조건을 준다.

시각의 구간 $I$와 함수 $w : [0, \infty) \times I \to \mathbb{R}$에 대하여
$$
\begin{aligned}
u(x, t) &= (w(x_2, t), 0), \\
p(x, t) &= 0
\end{aligned}
$$
이 $\Omega \times I$에서 고전적 해일 때 $w$가 **판 위의 평행류를 준다**고 하자.

다음이 성립한다. $y \ge 0$은 판에서의 높이이다.

1. (**판의 속도가 주어진 문제**) $V : [0, \infty) \to \mathbb{R}$가 연속이라 하자. $y, t \ge 0$인 점 가운데 $(0, 0)$을 뺀 곳에서 연속이고, 모든 $T > 0$에서 $t \le T$인 부분에서 유계이며, $I = (0, \infty)$에서 판 위의 평행류를 주고, $y > 0$이면 $w(y, 0) = 0$, $t > 0$이면 $w(0, t) = V(t)$인 $w$가 정확히 하나 있다. $V$가 [[continuously-differentiable|연속미분가능]]하면 $t > 0$에서
   $$
   \begin{aligned}
   &w(y, t) = V(0)\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu t}}\Bigr) \\
   &\ + \int_0^t V'(s) \\
   &\qquad \cdot \operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu(t - s)}}\Bigr)ds
   \end{aligned}
   $$
   이다.
2. (**갑자기 움직이는 판**) $V$가 상수 $U$이면
   $$
   w(y, t) = U\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu t}}\Bigr)
   $$
   이다. $0 < c < 1$이고 $\operatorname{erfc} z_c = c$이면, 시각 $t$에 속도가 $cU$인 높이는 $2z_c\sqrt{\nu t}$이다($U \ne 0$). 높이 $y$를 고정하면 $|U - w(y, t)| \le \dfrac{|U|y}{\sqrt{\pi\nu t}}$이다.
3. (**판이 받는 마찰**) (2)에서 유체가 시각 $t > 0$에 판을 넓이 $1$마다 $x_1$의 방향으로 끄는 힘은
   $$
   -\frac{\mu U}{\sqrt{\pi\nu t}}
   $$
   이다. 시각 $0$부터 $t$까지 판이 유체에 준 충격량 $2\mu U\sqrt{t/(\pi\nu)}$는 그때 유체가 가진 운동량 $\rho\displaystyle\int_0^\infty w(y, t)\,dy$와 같다.
4. (**흔들리는 판**) $\sigma > 0$이고 $\delta = \sqrt{2\nu/\sigma}$라 하자. $[0, \infty) \times \mathbb{R}$에서 연속이고 유계이며 $I = \mathbb{R}$에서 판 위의 평행류를 주고 모든 실수 $t$에서 $w(0, t) = U\cos\sigma t$인 $w$는
   $$
   W(y, t) = Ue^{-y/\delta}\cos\Bigl(\sigma t - \frac{y}{\delta}\Bigr)
   $$
   하나뿐이다. 유체가 판을 넓이 $1$마다 끄는 힘은
   $$
   -\frac{\sqrt{2}\,\mu U}{\delta}\cos\Bigl(\sigma t + \frac{\pi}{4}\Bigr)
   $$
   이고, 판이 이 힘을 이기며 하는 일률의 한 주기 평균은 넓이 $1$마다 $\dfrac{\mu U^2}{2\delta}$이다.
5. (**처음을 잊는다**) $w$가 $[0, \infty) \times [0, \infty)$에서 연속이고 유계이며 $I = (0, \infty)$에서 판 위의 평행류를 주고 $w(0, t) = U\cos\sigma t$, $|w(y, 0)| \le M$이면, $t > 0$에서
   $$
   \begin{aligned}
   &|w(y, t) - W(y, t)| \\
   &\quad \le \frac{(M + |U|)\,y}{\sqrt{\pi\nu t}}
   \end{aligned}
   $$
   이다.
:::

:::english
The set $\Omega = \{x \in \mathbb{R}^2 : x_2 > 0\}$ is the space above the flat plate $\{x_2 = 0\}$. The Navier–Stokes equations, classical solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations, and there is no force. The density is a positive constant $\rho$ and the dynamic viscosity is $\mu = \rho\nu$. The functions $\operatorname{erf}$ and $\operatorname{erfc}$ are those of the entry on the error function. The plate moves only within itself in the direction of $x_1$, and the no-slip condition is imposed.

For a time interval $I$ and a function $w : [0, \infty) \times I \to \mathbb{R}$ we say that $w$ **gives a parallel flow above the plate** if $u(x, t) = (w(x_2, t), 0)$, $p(x, t) = 0$ is a classical solution on $\Omega \times I$.

The following hold. Here $y \ge 0$ is the height above the plate.

1. (Prescribed plate velocity) Let $V : [0, \infty) \to \mathbb{R}$ be continuous. There is exactly one $w$ that is continuous at the points with $y, t \ge 0$ other than $(0, 0)$, is bounded on the part $t \le T$ for every $T > 0$, gives a parallel flow above the plate for $I = (0, \infty)$, and satisfies $w(y, 0) = 0$ for $y > 0$ and $w(0, t) = V(t)$ for $t > 0$. If $V$ is continuously differentiable, then for $t > 0$ we have $w(y, t) = V(0)\operatorname{erfc}\bigl(\frac{y}{2\sqrt{\nu t}}\bigr) + \int_0^t V'(s)\operatorname{erfc}\bigl(\frac{y}{2\sqrt{\nu(t - s)}}\bigr)ds$.
2. (The plate set in motion suddenly) If $V$ is a constant $U$, then $w(y, t) = U\operatorname{erfc}\bigl(\frac{y}{2\sqrt{\nu t}}\bigr)$. If $0 < c < 1$ and $\operatorname{erfc} z_c = c$, the height at which the velocity is $cU$ at time $t$ is $2z_c\sqrt{\nu t}$ (for $U \ne 0$). At a fixed height $y$ we have $|U - w(y, t)| \le \frac{|U|y}{\sqrt{\pi\nu t}}$.
3. (Friction on the plate) In (2), the force per unit area with which the fluid drags the plate in the direction of $x_1$ at time $t > 0$ is $-\frac{\mu U}{\sqrt{\pi\nu t}}$. The impulse $2\mu U\sqrt{t/(\pi\nu)}$ given by the plate to the fluid from time $0$ to $t$ equals the momentum $\rho\int_0^\infty w(y, t)\,dy$ of the fluid at that time.
4. (The oscillating plate) Let $\sigma > 0$ and $\delta = \sqrt{2\nu/\sigma}$. The only $w$ that is continuous and bounded on $[0, \infty) \times \mathbb{R}$, gives a parallel flow above the plate for $I = \mathbb{R}$ and satisfies $w(0, t) = U\cos\sigma t$ for all real $t$ is $W(y, t) = Ue^{-y/\delta}\cos\bigl(\sigma t - \frac{y}{\delta}\bigr)$. The force per unit area with which the fluid drags the plate is $-\frac{\sqrt{2}\,\mu U}{\delta}\cos\bigl(\sigma t + \frac{\pi}{4}\bigr)$, and the mean over a period of the power per unit area spent by the plate against this force is $\frac{\mu U^2}{2\delta}$.
5. (The initial state is forgotten) If $w$ is continuous and bounded on $[0, \infty) \times [0, \infty)$, gives a parallel flow above the plate for $I = (0, \infty)$, and satisfies $w(0, t) = U\cos\sigma t$ and $|w(y, 0)| \le M$, then $|w(y, t) - W(y, t)| \le \frac{(M + |U|)\,y}{\sqrt{\pi\nu t}}$ for $t > 0$.
:::

## 직관

판이 움직이면 판에 붙은 유체가 함께 움직이고, 그 위층은 아래층에 끌립니다. 층에서 층으로 전해지는 것은 운동량이고, 전해지는 방식은 막대를 따라 열이 퍼지는 것과 같습니다. 판의 속도가 막대 끝의 온도이고 유체의 속도가 막대 안의 온도입니다. 그래서 이 문제는 강의 "열방정식"에서 푼 두 문제가 이름만 바꾸고 나타난 것입니다.

갑자기 움직인 판에서는 눈금이 될 길이가 없습니다. $\nu$와 $t$로 만들 수 있는 길이는 $\sqrt{\nu t}$뿐이므로 속도의 모양은 늘 같고 높이만 $\sqrt{\nu t}$에 비례해 늘어납니다. 두 배 두꺼워지는 데 네 배의 시간이 듭니다.

흔들리는 판에서는 진동수가 시간의 눈금을 줍니다. 한 번 흔들리는 동안 퍼질 수 있는 거리가 $\delta$ 정도이고, 그보다 먼 곳에는 앞으로 끄는 것과 뒤로 끄는 것이 지워져 거의 아무것도 닿지 않습니다. 위층은 아래층보다 늦게 따라 움직입니다. 이 얇은 층을 **스토크스 층**이라 부릅니다.

(3)과 (4)의 마찰은 층이 얇을수록 큽니다. 속도가 짧은 거리에서 $U$만큼 바뀌어야 하기 때문입니다. 갑자기 움직인 순간의 힘은 끝없이 크지만, 짧은 시간만 그래서 충격량은 유한합니다.

:::figure{name="stokes-first-and-second-problems" alt="판 위의 속도를 높이에 대해 그린 두 그림이다. 왼쪽은 갑자기 움직인 판으로, 속도가 판에서 가장 크고 위로 갈수록 0에 가까워진다. 오른쪽은 흔들리는 판으로, 속도가 좌우로 물결치며 위로 갈수록 작아진다."}
왼쪽의 층은 시각이 네 배가 될 때마다 두 배로 두꺼워집니다. 오른쪽의 층은 시각이 지나도 두께 $\delta$가 그대로이고, $\sigma$를 키우면 얇아집니다. 흐린 점선은 높이마다 흔들림의 크기 $Ue^{-y/\delta}$입니다. $z$는 $\operatorname{erfc} z = 0.01$인 수로 약 $1.821$입니다.
:::

## 증명

:::idea
평행류의 방법으로 $\partial_tw = \nu\,\partial_y\partial_yw$를 얻고 시각의 눈금을 바꾸어 $\nu = 1$인 열방정식의 결과를 옮긴다.
:::

:::hint
$v(y, s) = w(y, s/\nu)$로 두면 확산계수가 $1$이 된다.
:::

:::hint
$\int_0^\infty \operatorname{erfc}$는 부분적분으로 구한다.
:::

:::proof
**방정식.** [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)을 $n = 2$, $k = 1$, $D = (0, \infty)$로 쓴다. $w$가 판 위의 평행류를 주는 것은 정확히 $y > 0$, $t \in I$에서 $w$가 확산계수가 $\nu$인 열방정식 $\partial_tw = \nu\,\partial_y\partial_yw$의 해일 때이다($p = 0$이므로 그 번호의 $G$는 $0$이다). [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (3)에 의해 이것은 $v(y, s) = w(y, s/\nu)$가 $\partial_sv = \partial_y\partial_yv$의 해라는 것과 같다.

**1의 증명.** $w$에 대한 조건을 $v$로 옮기면, $v$는 $(0, 0)$을 뺀 $[0, \infty)^2$에서 연속이고 $s \le T$인 부분에서 유계이며 안에서 열방정식의 해이고, $v(y, 0) = 0$, $v(0, s) = V(s/\nu)$이다. [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (3)의 (ii)를 $f = 0$, $g(s) = V(s/\nu)$로 쓰면 이런 $v$는 정확히 하나 있다. 그 식에서 $f$의 적분은 $0$이므로 $v$는 그 항목의 (2)의 적분이고, $V$가 연속미분가능하면 그 항목의 (4)에 의해
$$
\begin{aligned}
&v(y, s) = V(0)\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{s}}\Bigr) \\
&\ + \int_0^{s} \frac{1}{\nu}V'\Bigl(\frac{r}{\nu}\Bigr)\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{s - r}}\Bigr)dr
\end{aligned}
$$
이다. $s = \nu t$로 두고 적분의 변수를 $r = \nu s'$으로 바꾸면 적힌 식이다.

**2의 증명.** $V' = 0$인 경우이다. $\operatorname{erfc}$는 순감소이므로 $w(y, t) = cU$인 것은 정확히 $y/(2\sqrt{\nu t}) = z_c$일 때이다. 또 $U - w = U\operatorname{erf}\bigl(y/(2\sqrt{\nu t})\bigr)$이고 오차함수 항목의 (2)에 의해 $0 \le \operatorname{erf} z \le 2z/\sqrt{\pi}$이다.

**3의 증명.** $P = \rho p = 0$이므로 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]]의 응력텐서는 $T = 2\mu\,e(u)$이고, $e(u)$의 성분은 $e_{12} = e_{21} = \frac12\partial_yw$ 말고는 $0$이다. 유체는 $e_2$가 가리키는 쪽에 있으므로 유체가 판에 주는 힘은 넓이 $1$마다 $Te_2$이고 그 첫째 성분은 $\mu\,\partial_yw(0, t)$이다. 오차함수 항목의 (5)에서 $\partial_y\operatorname{erfc}\bigl(y/(2\sqrt{s})\bigr)$의 $y = 0$에서의 값은 $-1/\sqrt{\pi s}$이므로, $s = \nu t$로 두면 첫째 식이다. 판이 유체에 주는 힘은 부호가 반대이고, 시각에 대해 적분하면 $\int_0^t \mu U(\pi\nu s)^{-1/2}ds = 2\mu U\sqrt{t/(\pi\nu)}$이다.

함수 $z\operatorname{erfc} z - e^{-z^2}/\sqrt{\pi}$의 도함수는 $\operatorname{erfc} z$이고, $0 \le \operatorname{erfc} z \le e^{-z^2}$이므로 $z \to \infty$에서 이 함수는 $0$으로 간다. 따라서 $\int_0^\infty \operatorname{erfc} z\,dz = 1/\sqrt{\pi}$이고
$$
\begin{aligned}
\rho\int_0^\infty w\,dy &= 2\rho U\sqrt{\nu t}\cdot\frac{1}{\sqrt{\pi}} \\
&= 2\mu U\sqrt{\frac{t}{\pi\nu}}
\end{aligned}
$$
이다. 마지막 등호에는 $\rho = \mu/\nu$를 썼다.

**4의 증명.** $v(y, s) = w(y, s/\nu)$는 $[0, \infty) \times \mathbb{R}$에서 연속이고 유계인 열방정식의 해이며 $v(0, s) = U\cos(\sigma s/\nu)$이다. [[periodic-boundary-temperature|온도파]]의 (4)의 (ii)를 $N = 1$, $\omega = \sigma/\nu$, $b_0 = c_1 = 0$, $b_1 = U$로 쓰면 그런 $v$는 $Ue^{-a_1y}\cos(\omega s - a_1y)$뿐이고 $a_1 = \sqrt{\sigma/(2\nu)} = 1/\delta$이다. $s = \nu t$로 두면 $W$이다.

(3)에서처럼 판이 받는 힘은 $\mu\,\partial_yW(0, t)$이고
$$
\begin{aligned}
\partial_yW(0, t) &= \frac{U}{\delta}(-\cos\sigma t + \sin\sigma t) \\
&= -\frac{\sqrt{2}\,U}{\delta}\cos\Bigl(\sigma t + \frac{\pi}{4}\Bigr)
\end{aligned}
$$
이다. 판이 하는 일률은 이 힘의 부호를 바꾼 것에 판의 속도를 곱한 $\frac{\mu U^2}{\delta}(\cos^2\sigma t - \sin\sigma t\cos\sigma t)$이다. 한 주기의 평균은 $\cos^2$에서 $\frac12$, $\sin\cos$에서 $0$이다.

**5의 증명.** $z(y, s) = w(y, s/\nu) - W(y, s/\nu)$는 $[0, \infty)^2$에서 연속이고 유계이며 안에서 열방정식의 해이고 $z(0, s) = 0$, $|z(y, 0)| \le M + |U|$이다. 온도파 항목의 (2)의 (i)에 의해 $|z(y, s)| \le (M + |U|)y/\sqrt{\pi s}$이고, $s = \nu t$로 둔다.
:::

## 예시와 반례

:::example[물과 공기와 꿀]
속도가 판의 $1\%$인 높이를 층의 두께로 잡으면 $\operatorname{erfc} z = 0.01$인 $z$가 약 $1.821$이므로 두께는 약 $3.64\sqrt{\nu t}$입니다. 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)에서는 $1$초 뒤에 $3.6\ \mathrm{mm}$, $1$분 뒤에 $2.8\ \mathrm{cm}$, 한 시간 뒤에도 $22\ \mathrm{cm}$입니다. 공기($\nu = 1.5 \times 10^{-5}$)에서는 $1$초 뒤에 $1.4\ \mathrm{cm}$입니다. 공기는 점성계수 $\mu$가 물보다 훨씬 작지만 동점성계수 $\nu$는 더 커서 운동이 더 빨리 퍼집니다. $\nu = 7 \times 10^{-3}$쯤 되는 꿀에서는 $1$초 만에 $30\ \mathrm{cm}$까지 퍼집니다.
:::

:::example[물속에서 흔들리는 판]
판이 $1$초에 한 번 흔들리면 $\sigma = 2\pi$이고 물에서 $\delta = \sqrt{2\nu/\sigma} \approx 0.56\ \mathrm{mm}$입니다. 높이 $2\pi\delta \approx 3.5\ \mathrm{mm}$에서 흔들림의 크기는 판의 $e^{-2\pi} \approx 0.0019$배입니다. 속도의 최댓값이 $U = 0.1\ \mathrm{m/s}$일 때 (4)의 평균 일률은 $\mu = 10^{-3}\ \mathrm{Pa\cdot s}$에서 $1\ \mathrm{m^2}$마다 약 $8.9\ \mathrm{mW}$입니다.
:::

:::example[고르게 빨라지는 판]
$V(t) = ct$이면 (1)에서
$$
w(y, t) = c\int_0^t \operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu s}}\Bigr)ds
$$
입니다. 판이 받는 마찰은 (3)의 마찰을 시작 시각마다 더한 $-\int_0^t \mu c\,(\pi\nu s)^{-1/2}ds = -2\mu c\sqrt{t/(\pi\nu)}$입니다. 처음 순간에는 $0$이고 그 뒤로 천천히 커집니다. (3)의 끝없이 큰 힘은 속도를 단번에 $U$로 바꾼 데에서 온 것이지 점성의 성질이 아닙니다.
:::

:::counterexample[유계라는 조건을 뺀 문제]
$y \ge 0$, $t > 0$에서
$$
w(y, t) = \frac{y}{t^{3/2}}\exp\Bigl(-\frac{y^2}{4\nu t}\Bigr)
$$
이고 $y > 0$에서 $w(y, 0) = 0$으로 정합시다. 이것은 확산계수가 $\nu$인 열핵을 $y$로 미분한 것의 상수배이므로 판 위의 평행류를 주고, $(0, 0)$을 뺀 곳에서 연속이며, 판의 속도도 처음 속도도 $0$입니다. 그런데도 $w$는 $0$이 아닙니다. $y = \sqrt{t}$에서 값이 $t^{-1}e^{-1/(4\nu)}$이어서 모서리 $(0, 0)$ 가까이에서 유계가 아닙니다. (1)의 유일성은 유계라는 조건이 있어야 성립합니다.
:::

:::counterexample[점성을 0으로 보내도 사라지지 않는 마찰의 자리]
$t$를 고정하고 $\nu$를 $0$으로 보내면 $y > 0$인 곳마다 속도는 $0$으로 갑니다. 점성이 없는 유체라면 판이 미끄러질 뿐이므로 겉보기에는 그럴듯합니다. 그러나 판에서는 언제나 속도가 $U$입니다. 속도의 차이 $U$ 전체가 두께 $\sqrt{\nu t}$ 정도의 층에 몰리고, 층 안에서 기울기는 $1/\sqrt{\nu}$만큼 커집니다. 점성이 작다고 방정식에서 점성 항을 빼면 이 층을 놓칩니다.
:::

## 확인 질문

:::check[물속에서 갑자기 움직인 판의 영향(판 속도의 $1\%$)이 1 m 높이에 닿는 데 얼마나 걸리는가?]
$3.64\sqrt{\nu t} = 1\ \mathrm{m}$이면 $t = (1/3.64)^2/10^{-6} \approx 7.5 \times 10^4$초로 약 $21$시간입니다. 실제의 물통에서 운동이 이보다 훨씬 빨리 섞이는 것은 점성으로 퍼져서가 아니라 물이 뒤섞이며 운동량을 실어 나르기 때문입니다.
:::

:::check[판의 속도의 크기 $U$는 그대로 두고 진동수를 네 배로 하면 층의 두께와 평균 일률은 어떻게 되는가?]
$\delta = \sqrt{2\nu/\sigma}$는 반이 되고, 평균 일률 $\mu U^2/(2\delta)$는 두 배가 됩니다. 얇은 층에서 같은 속도 차이를 견뎌야 하므로 마찰이 커집니다.
:::
