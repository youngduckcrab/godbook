---
title: 쿠에트 흐름과 푸아죄유 흐름
title_en: Couette Flow and Plane Poiseuille Flow
aliases: [쿠에트 흐름, 평면 푸아죄유 흐름, 나란한 두 판 사이의 흐름, 역류, Couette flow, plane Poiseuille flow, flow between parallel plates, flow reversal]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35Q30", "35K05"]
level: grad
summary: 나란한 두 판 사이의 정상 평행류를 모두 구한다. 압력이 미는 흐름은 포물선, 벽이 끄는 흐름은 직선이고 일반의 흐름은 둘의 합이다. 유량, 벽의 마찰, 거꾸로 흐르는 부분이 생기는 조건을 구하고, 압력의 기울기가 같은 평행류는 모두 이 정상류로 지수적으로 다가감을 보인다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, parallel-flow-method, dirichlet-heat-problem-on-a-domain, dirichlet-eigenvalues-of-a-bounded-open-set, bounds-for-dirichlet-eigenfunctions, classical-solvability-of-the-poisson-problem, cauchy-schwarz-inequality, exponential-function]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§11, 멈춘 두 판 사이의 흐름 (pp.46–47)"
    checked: original
    note: "출처는 y = 0 과 y = 1 에 있는 멈춘 두 판 사이의 정상 흐름을 압력 기울기가 상수라는 데서 풀어 속도가 포물선임을 말한다. 움직이는 벽, 유량, 벽의 마찰, 역류의 조건, 긴 시간의 수렴은 이 사이트에서 썼다."
  - ref: bazant-unidirectional-flows
    loc: "II.A절 (p.3), 식 (9) (p.6), V.A절, 식 (17) (p.8)"
    checked: original
    note: "출처의 (k/2)(b² − y²)은 이 항목의 (1)에서 U = 0 이고 k = G/ν, b = a 로 둔 것이다. 출처는 벽이 움직이는 경우를 쿠에트 흐름이라 부르고, 일반의 단면에서 압력이 만드는 흐름과 벽이 만드는 흐름의 합으로 해를 적는다. (1)의 두 항이 그렇게 나뉜다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$이고 $\Omega = \{x \in \mathbb{R}^2 : -a < x_2 < a\}$는 나란한 두 벽 사이의 공간이다. 나비에–스토크스 방정식, 정상해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이다. 밀도는 $1$이고 힘은 $0$이다. 아래쪽 벽은 멈춰 있고 위쪽 벽은 실수 $U$의 속도로 $x_1$의 방향으로 움직인다. 두 벽에서 점착 조건을 준다.

**평행류**는 $w : [-a, a] \times I \to \mathbb{R}$가 있어 $u(x, t) = (w(x_2, t), 0)$인 고전적 해 $(u, p)$이다. [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)에 의해 이때 $p(x, t) = -G(t)x_1 + c(t)$이다. $G$를 **압력 기울기**라 하자. $G > 0$이면 압력이 오른쪽으로 민다.

1. (**정상 평행류**) 실수 $G$마다, $[-a, a]$에서 연속이고 두 벽의 점착 조건을 만족하며 압력 기울기가 $G$인 정상 평행류의 $w$는
   $$
   \begin{aligned}
   w_s(y) &= \frac{G}{2\nu}(a^2 - y^2) \\
   &\quad + \frac{U}{2a}(y + a)
   \end{aligned}
   $$
   하나뿐이다. $U = 0$인 것을 **푸아죄유 흐름**, $G = 0$인 것을 **쿠에트 흐름**이라 한다. 일반의 정상 평행류는 둘의 합이다.
2. (**유량**) 폭 $1$마다의 유량은
   $$
   \int_{-a}^{a} w_s(y)\,dy = \frac{2Ga^3}{3\nu} + Ua
   $$
   이다. 따라서 $U$와 유량을 주면 $G$가 하나로 정해진다.
3. (**벽의 마찰**) 유체가 아래쪽 벽과 위쪽 벽을 넓이 $1$마다 $x_1$의 방향으로 끄는 힘은 차례로
   $$
   \begin{aligned}
   \nu w_s'(-a) &= Ga + \frac{\nu U}{2a}, \\
   -\nu w_s'(a) &= Ga - \frac{\nu U}{2a}
   \end{aligned}
   $$
   이고 그 합은 $2aG$이다.
4. (**거꾸로 흐르는 부분**) $U > 0$이라 하자. $w_s(y) < 0$인 $y \in (-a, a)$가 있는 것은 정확히 $G < -\dfrac{\nu U}{2a^2}$일 때이다. 이때 그런 $y$의 전체는 아래쪽 벽에 붙은 구간 $-a < y < a + \dfrac{\nu U}{Ga}$이다.
5. (**정상류로 다가가기**) $G$가 상수이고 $w_0 : [-a, a] \to \mathbb{R}$가 연속이며 $w_0(-a) = 0$, $w_0(a) = U$라 하자. $[-a, a] \times [0, \infty)$에서 연속이고 두 벽의 점착 조건과 $w(y, 0) = w_0(y)$를 만족하며, $t > 0$에서 압력 기울기가 $G$인 평행류를 주는 $w$가 정확히 하나 있다. $a$만으로 정해지는 실수 $C_a$가 있어, 모든 $y \in [-a, a]$와 $t \ge 0$에서
   $$
   \begin{aligned}
   &|w(y, t) - w_s(y)| \\
   &\ \le C_a\exp\Bigl(-\frac{\nu\pi^2t}{4a^2}\Bigr) \\
   &\qquad \cdot \max|w_0 - w_s|
   \end{aligned}
   $$
   이다.
:::

:::english
Let $a > 0$ and let $\Omega = \{x \in \mathbb{R}^2 : -a < x_2 < a\}$ be the space between two parallel walls. The Navier–Stokes equations, steady solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations. The density is $1$ and there is no force. The lower wall is at rest and the upper wall moves in the direction of $x_1$ with velocity a real number $U$. The no-slip condition is imposed on both walls.

A **parallel flow** is a classical solution $(u, p)$ with $u(x, t) = (w(x_2, t), 0)$ for some $w : [-a, a] \times I \to \mathbb{R}$. By (1) of the entry on flows whose nonlinear term disappears, $p(x, t) = -G(t)x_1 + c(t)$. We call $G$ the **pressure gradient**. If $G > 0$, the pressure pushes to the right.

1. (Steady parallel flows) For each real $G$ there is exactly one $w$, continuous on $[-a, a]$ and satisfying the no-slip condition on both walls, that gives a steady parallel flow with pressure gradient $G$, namely $w_s(y) = \frac{G}{2\nu}(a^2 - y^2) + \frac{U}{2a}(y + a)$. For $U = 0$ it is called **Poiseuille flow**, and for $G = 0$ **Couette flow**. The general steady parallel flow is the sum of the two.
2. (Flow rate) The flow rate per unit width is $\int_{-a}^{a} w_s(y)\,dy = \frac{2Ga^3}{3\nu} + Ua$. So $U$ and the flow rate determine $G$.
3. (Friction at the walls) The forces per unit area with which the fluid drags the lower and the upper wall in the direction of $x_1$ are $\nu w_s'(-a) = Ga + \frac{\nu U}{2a}$ and $-\nu w_s'(a) = Ga - \frac{\nu U}{2a}$, and their sum is $2aG$.
4. (Flow reversal) Let $U > 0$. There is a $y \in (-a, a)$ with $w_s(y) < 0$ exactly when $G < -\frac{\nu U}{2a^2}$. In that case the set of such $y$ is the interval $-a < y < a + \frac{\nu U}{Ga}$ next to the lower wall.
5. (Approach to the steady flow) Let $G$ be constant and let $w_0 : [-a, a] \to \mathbb{R}$ be continuous with $w_0(-a) = 0$ and $w_0(a) = U$. There is exactly one $w$, continuous on $[-a, a] \times [0, \infty)$, that satisfies the no-slip condition on both walls and $w(y, 0) = w_0(y)$ and gives for $t > 0$ a parallel flow with pressure gradient $G$. There is a real number $C_a$ depending only on $a$ such that $|w(y, t) - w_s(y)| \le C_a\exp\bigl(-\frac{\nu\pi^2t}{4a^2}\bigr)\max|w_0 - w_s|$ for all $y \in [-a, a]$ and $t \ge 0$.
:::

## 직관

벽이 끌면 속도는 벽과 벽 사이를 직선으로 잇습니다. 층마다 위에서 끌리는 힘과 아래에서 붙잡히는 힘이 같아야 하므로 속도의 기울기가 일정합니다. 압력이 밀면 층마다 밀리는 힘만큼 마찰의 차이가 나야 하므로 기울기가 고르게 변하고, 속도는 포물선이 됩니다. 방정식이 여기서는 선형이라서 두 흐름을 더하면 둘이 함께 있는 흐름이 됩니다.

(2)에서 푸아죄유 흐름의 유량은 틈의 세제곱에 비례합니다. 틈이 반으로 줄면 여덟째로 줄어듭니다. 틈이 넓으면 지나갈 자리도 많고, 가운데의 유체가 벽에서 멀어 더 빠르기도 합니다.

(3)의 합 $2aG$는 힘의 균형입니다. 길이 $1$인 토막의 왼쪽과 오른쪽 압력의 차가 $G$이고 단면의 크기가 $2a$이므로, 압력이 미는 힘이 그대로 두 벽에 전해집니다. 벽의 속도는 이 합에 들어가지 않습니다.

(5)의 시간 $4a^2/(\nu\pi^2)$은 벽의 영향이 가운데까지 퍼지는 시간입니다. 이 수렴은 평행류끼리의 이야기입니다. 평행하지 않은 작은 흔들림을 더해도 정상류로 돌아오는지는 (5)가 말하지 않습니다. 흐름이 빠르면 실제로는 돌아오지 않고 어지러워지는 일이 있습니다.

:::figure{name="couette-and-poiseuille-flow" alt="위아래의 두 벽 사이에 속도의 화살표와 그 끝을 잇는 굵은 파랑 곡선이 있다. 위쪽 벽은 오른쪽으로 움직이고, 아래쪽 벽에 붙은 주황 띠에서는 화살표가 왼쪽을 향한다. 초록 점선의 직선과 초록 실선의 포물선이 함께 그려져 있다."}
$a = \nu = 1$일 때의 $w_s$(굵은 파랑)입니다. 벽이 끄는 직선(초록 점선)과 압력이 미는 포물선(초록 실선)의 합입니다. $U > 0$일 때 $G$를 $-\frac{U}{2}$보다 작게 하면 아래쪽 벽부터 거꾸로 흐르는 부분(주황 띠)이 생깁니다. 처음의 값은 유량이 $0$인 경우입니다.
:::

## 증명

:::idea
평행류의 방정식은 $\partial_tw = G + \nu\,\partial_y\partial_yw$이다. 정상이면 두 번 적분한다. 시각에 따르면 정상류를 뺀 나머지가 두 끝에서 $0$인 열방정식의 해이다.
:::

:::hint
$w_s$를 $(y + a)$로 묶으면 (4)의 부호가 일차식의 부호가 된다.
:::

:::proof
**1의 증명.** 비선형항이 사라지는 흐름 찾기의 (1)을 $D = (-a, a)$에 쓰면, $(u, p)$가 압력 기울기 $G$인 정상 평행류인 것은 정확히 $(-a, a)$에서 $\nu w'' = -G$일 때이다. 적힌 $w_s$는 이 식과 $w_s(-a) = 0$, $w_s(a) = U$를 만족한다. $w$가 또 하나의 것이면 $w - w_s$는 이계도함수가 $0$이므로 일차식이고, 두 끝에서 $0$이며 연속이므로 $0$이다.

**2의 증명.** $\int_{-a}^{a}(a^2 - y^2)\,dy = \tfrac43a^3$이고 $\int_{-a}^{a}(y + a)\,dy = 2a^2$이다. 유량은 $G$의 일차식이고 $G$의 계수가 $0$이 아니므로 마지막 말이 나온다.

**3의 증명.** [[newtonian-fluid-model|뉴턴 유체의 모형]]에서 밀도가 $1$이면 응력텐서는 $T = -p\,I_2 + 2\nu e(u)$이고, 유체의 쪽을 가리키는 단위법벡터가 $\hat{m}$인 벽을 유체가 넓이 $1$마다 당기는 힘은 $T\hat{m}$이다. $2e(u)$의 대각이 아닌 성분은 $w_s'$, 대각 성분은 $0$이다. 아래쪽 벽에서 $\hat{m} = (0, 1)$이므로 $T\hat{m}$의 첫째 성분은 $\nu w_s'(-a)$이고, 위쪽 벽에서 $\hat{m} = (0, -1)$이므로 $-\nu w_s'(a)$이다. $w_s'(y) = -Gy/\nu + U/(2a)$를 넣는다.

**4의 증명.** $-a < y < a$에서
$$
\begin{aligned}
\frac{w_s(y)}{y + a} &= \frac{G}{2\nu}(a - y) + \frac{U}{2a}
\end{aligned}
$$
이고 $y + a > 0$이다. $G \ge 0$이면 오른쪽은 양수이다. $G < 0$이면 오른쪽이 음수인 것은 정확히 $a - y > -\nu U/(Ga)$, 곧 $y < a + \nu U/(Ga)$일 때이다. 이런 $y > -a$가 있는 것은 정확히 $a + \nu U/(Ga) > -a$, 곧 $-\nu U/(Ga) < 2a$일 때이고, $-G > 0$을 곱해 정리하면 $G < -\nu U/(2a^2)$이다.

**5의 증명.** $g = w_0 - w_s$는 연속이고 $\pm a$에서 $0$이다. $w = w_s + v$로 쓰면, $w$가 (5)의 조건을 만족하는 것은 정확히 $v$가 $[-a, a] \times [0, \infty)$에서 연속이고 $v(\pm a, t) = 0$, $v(y, 0) = g(y)$이며 $t > 0$에서 $\partial_tv = \nu\,\partial_y\partial_yv$이고 이 편도함수들이 연속일 때이다. $v(y, t) = h(y + a, \nu t)$로 쓰면 이 조건은 $h$가 구간 $(0, 2a)$에서 처음 값이 $g(z - a)$인 열흐름이라는 것과 같다. 구간은 볼록하므로 바깥 공 조건을 만족하고([[classical-solvability-of-the-poisson-problem|푸아송 문제의 고전적 해]]의 (1)의 (i)), [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 열문제]]의 (1)에 의해 $h$는 정확히 하나 있다.

$\lambda_k$를 $(0, 2a)$의 디리클레 고윳값, $U_1$을 첫째 고유함수라 하자. [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]의 (5)의 (iii)에 의해 $\lambda_k = \pi^2k^2/(4a^2)$이다. $\mathsf{g} = \max|g|$로 쓰자. 시간 $\tau \ge 1$에서는 디리클레 열문제의 (4)에 의해
$$
\begin{aligned}
&|h(z, \tau)| \\
&\ \le e^{-\lambda_1\tau}|c_1U_1(z)| \\
&\quad + C\sqrt{2a}\,\mathsf{g}\,e^{-\lambda_2\tau}
\end{aligned}
$$
이고, $|c_1| \le \sqrt{2a}\,\mathsf{g}$이며([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]) $|U_1|$은 $a$만으로 정해지는 수를 넘지 않는다([[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (1)). $C$는 구간만으로 정해진다. $e^{-\lambda_2\tau} \le e^{-\lambda_1\tau}$이므로 오른쪽은 $a$만으로 정해지는 수에 $e^{-\lambda_1\tau}\mathsf{g}$를 곱한 것 이하이다. $0 \le \tau \le 1$에서는 그 항목의 (3)에 의해 $|h| \le \mathsf{g} \le e^{\lambda_1}e^{-\lambda_1\tau}\mathsf{g}$이다. $\tau = \nu t$를 넣는다.
:::

## 예시와 반례

:::example[문틈으로 새는 바람]
폭 $1\ \mathrm{m}$, 길이 $4\ \mathrm{cm}$, 높이 $2a = 1\ \mathrm{mm}$인 틈의 두 끝에 $10\ \mathrm{Pa}$의 압력 차가 있습니다. 공기의 밀도를 $1.2\ \mathrm{kg/m^3}$, 동점성계수를 $1.5 \times 10^{-5}\ \mathrm{m^2/s}$라 합시다. 밀도로 나눈 압력 기울기는 $G = 10/(1.2 \times 0.04) \approx 208\ \mathrm{m/s^2}$이고, 유량은 $2Ga^3/(3\nu) \approx 1.16 \times 10^{-3}\ \mathrm{m^3/s}$, 곧 초마다 $1.2$리터쯤입니다. 평균 속도는 $1.16\ \mathrm{m/s}$이고 가운데의 속도는 그 $1.5$배입니다. 틈의 높이가 $0.5\ \mathrm{mm}$이면 유량은 $0.14$리터쯤입니다.
:::

:::example[유량이 0 인 그릇 속의 흐름]
길고 얕은 그릇의 뚜껑이 속도 $U$로 움직이고 양 끝이 막혀 있으면 유량은 $0$입니다. (2)에 의해 $G = -3\nu U/(2a^2)$이고, $G < -\nu U/(2a^2)$이므로 (4)에 의해 거꾸로 흐르는 부분이 생깁니다. 그 부분은 $-a < y < a/3$, 곧 깊이의 아래쪽 $2/3$입니다. 끝에서 먼 가운데 부분에 쓰는 어림입니다. 두 끝의 가까이에서는 흐름이 평행하지 않습니다.
:::

:::counterexample[벽의 속도만으로는 흐름이 정해지지 않는다]
두 벽이 모두 멈춰 있어도 $G$마다 다른 푸아죄유 흐름이 있습니다. 끝없이 긴 통로에서는 벽의 조건에 더해 압력 기울기나 유량을 주어야 합니다. 유계 영역의 유일성 정리를 여기에 쓸 수 없는 까닭은 $\Omega$가 유계가 아니기 때문입니다.
:::

:::counterexample[역류의 경계가 되는 압력 기울기]
$G = -\nu U/(2a^2)$이면 $w_s(y) = \dfrac{U}{4a^2}(y + a)^2$입니다. 아래쪽 벽의 마찰은 $0$이지만 거꾸로 흐르는 곳은 없습니다. (4)의 부등호에 등호를 넣을 수 없습니다.
:::

## 확인 질문

:::check[푸아죄유 흐름의 가장 빠른 속도는 평균 속도의 몇 배인가?]
가장 빠른 속도는 $Ga^2/(2\nu)$이고 평균은 유량을 $2a$로 나눈 $Ga^2/(3\nu)$이므로 $1.5$배입니다.
:::

:::check[쿠에트 흐름에서 유체가 두 벽을 끄는 힘의 합은 얼마인가?]
(3)에서 $G = 0$이면 $0$입니다. 아래쪽 벽은 앞으로 끌리고 위쪽 벽은 같은 크기로 뒤로 끌립니다. 위쪽 벽을 같은 속도로 움직이려면 바깥에서 그만큼 밀어야 합니다.
:::
