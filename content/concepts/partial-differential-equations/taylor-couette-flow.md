---
title: 도는 두 원기둥 사이의 흐름
title_en: Flow between Rotating Cylinders
aliases: [테일러–쿠에트 흐름, 원형 쿠에트 흐름, 회전 점도계, 동심 원기둥 사이의 흐름, Taylor–Couette flow, circular Couette flow, rotating cylinders, rotational viscometer]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35Q30", "76U05"]
level: grad
summary: 같은 축을 둘러싼 두 원기둥이 저마다 일정한 빠르기로 돌 때 그 사이에서 원을 그리며 도는 정상 흐름을 구한다. 속도는 반지름에 비례하는 항과 반비례하는 항의 합이고 점성계수에 따르지 않는다. 원기둥에 걸리는 돌림힘은 점성계수에 비례하여 점성을 재는 데 쓰인다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, vorticity-equation, parallel-flow-method, couette-and-poiseuille-flow, natural-logarithm]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§11, 두 평면 사이의 흐름 (pp.46–47)과 면이 받는 힘 (pp.48–49)"
    checked: original
    note: "출처는 나란한 두 평면 사이의 흐름을 풀고, 물체의 겉면이 단위 넓이마다 받는 힘을 압력과 속도의 미분으로 적는다. 이 항목의 (4)의 (iii)은 앞의 것과 이어지고 (3)의 계산은 뒤의 식에서 시작한다. 두 원기둥 사이의 식과 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "3절 (p.11), 3.2절 (p.19)"
    checked: original
    note: "출처는 벽이 제자리에서 자신을 따라 움직이는 흐름의 보기로 테일러–쿠에트 흐름의 이름을 든다. 식은 적지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$0 < a < b$이고 $K = \{x \in \mathbb{R}^2 : a < |x| < b\}$는 축이 같은 두 원기둥 사이를 축에 수직으로 자른 단면이다. $r = |x|$이고 $e_\theta(x) = (-x_2, x_1)/r$이다. 나비에–스토크스 방정식, 정상해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 힘은 $0$이다. 밀도는 양의 상수 $\rho$, 점성계수는 $\mu = \rho\nu$이다. 안쪽 원기둥과 바깥쪽 원기둥은 각속도 $\Omega_1$, $\Omega_2$로 돈다. 두 수는 실수이고 시계 반대 방향이 양수이다. $\log$는 [[natural-logarithm|자연로그]]이다.
$$
\begin{aligned}
A &= \frac{b^2\Omega_2 - a^2\Omega_1}{b^2 - a^2}, \\
B &= \frac{a^2b^2(\Omega_1 - \Omega_2)}{b^2 - a^2}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**흐름**) $[a, b]$에서 연속이고 $(a, b)$에서 두 번 연속미분가능한 $v$ 가운데, $v(a) = a\Omega_1$, $v(b) = b\Omega_2$이고 $u = v(r)e_\theta$가 어떤 $p$와 함께 $K$에서 정상해인 것은
   $$
   v(r) = Ar + \frac{B}{r}
   $$
   하나뿐이다. 이때 상수 $c$가 있어
   $$
   \begin{aligned}
   p &= \frac{A^2r^2}{2} + 2AB\log r \\
   &\quad - \frac{B^2}{2r^2} + c
   \end{aligned}
   $$
   이다. $v$에는 $\nu$가 들어가지 않는다.
2. (**각속도와 소용돌이도**) 각속도는
   $$
   \begin{aligned}
   \frac{v(r)}{r} &= \Omega_1 + (\Omega_2 - \Omega_1) \\
   &\quad \cdot \frac{b^2(r^2 - a^2)}{r^2(b^2 - a^2)}
   \end{aligned}
   $$
   이고 $r$가 $a$에서 $b$로 갈 때 $\Omega_1$에서 $\Omega_2$로 단조롭게 간다. [[vorticity-equation|소용돌이도]]는 $K$ 전체에서 상수 $2A$이다.
3. (**돌림힘**) 유체가 안쪽 원기둥과 바깥쪽 원기둥에 주는, 축에 대한 돌림힘은 축의 길이 $1$마다 차례로 $-M$, $M$이고
   $$
   \begin{aligned}
   M &= 4\pi\mu B \\
   &= \frac{4\pi\mu a^2b^2(\Omega_1 - \Omega_2)}{b^2 - a^2}
   \end{aligned}
   $$
   이다.
4. (특별한 경우)
   - (i) $\Omega_1 = \Omega_2$이면 $v = \Omega_1r$이다. 유체가 굳은 물체처럼 돌고 $M = 0$이다.
   - (ii) $b^2\Omega_2 = a^2\Omega_1$이면 $v = a^2\Omega_1/r$이고 소용돌이도가 $0$이다. $\Omega_2 = 0$일 때 $r$를 고정하고 $b \to \infty$로 보내도 $v(r)$는 $a^2\Omega_1/r$로 간다.
   - (iii) $b = a + h$이고 $0 \le s \le 1$이면, $h \to 0$일 때 $v(a + sh) \to (1 - s)a\Omega_1 + sa\Omega_2$이다.
:::

:::english
Let $0 < a < b$, and let $K = \{x \in \mathbb{R}^2 : a < |x| < b\}$ be the cross section, perpendicular to the axis, of the space between two cylinders with a common axis. We write $r = |x|$ and $e_\theta(x) = (-x_2, x_1)/r$. The Navier–Stokes equations, steady solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations, and there is no force. The density is a positive constant $\rho$ and the dynamic viscosity is $\mu = \rho\nu$. The inner and the outer cylinder rotate with angular velocities $\Omega_1$ and $\Omega_2$. These are real numbers, and counterclockwise is positive. The function $\log$ is the natural logarithm. Put $A = \frac{b^2\Omega_2 - a^2\Omega_1}{b^2 - a^2}$ and $B = \frac{a^2b^2(\Omega_1 - \Omega_2)}{b^2 - a^2}$. The following hold.

1. (The flow) Among the functions $v$ that are continuous on $[a, b]$ and twice continuously differentiable on $(a, b)$, the only one with $v(a) = a\Omega_1$, $v(b) = b\Omega_2$ for which $u = v(r)e_\theta$ together with some $p$ is a steady solution on $K$ is $v(r) = Ar + \frac{B}{r}$. Then there is a constant $c$ with $p = \frac{A^2r^2}{2} + 2AB\log r - \frac{B^2}{2r^2} + c$. The viscosity $\nu$ does not enter $v$.
2. (Angular velocity and vorticity) The angular velocity is $\frac{v(r)}{r} = \Omega_1 + (\Omega_2 - \Omega_1)\frac{b^2(r^2 - a^2)}{r^2(b^2 - a^2)}$, and it goes monotonically from $\Omega_1$ to $\Omega_2$ as $r$ goes from $a$ to $b$. The vorticity is the constant $2A$ on all of $K$.
3. (Torque) The torques about the axis exerted by the fluid on the inner and the outer cylinder are, per unit length of the axis, $-M$ and $M$, where $M = 4\pi\mu B = \frac{4\pi\mu a^2b^2(\Omega_1 - \Omega_2)}{b^2 - a^2}$.
4. (Special cases)
   - (i) If $\Omega_1 = \Omega_2$, then $v = \Omega_1r$. The fluid rotates like a rigid body and $M = 0$.
   - (ii) If $b^2\Omega_2 = a^2\Omega_1$, then $v = a^2\Omega_1/r$ and the vorticity is $0$. If $\Omega_2 = 0$, then $v(r)$ also tends to $a^2\Omega_1/r$ when $r$ is fixed and $b \to \infty$.
   - (iii) If $b = a + h$ and $0 \le s \le 1$, then $v(a + sh) \to (1 - s)a\Omega_1 + sa\Omega_2$ as $h \to 0$.
:::

## 직관

원을 그리며 도는 유체를 얇은 원통 껍질로 나누어 봅시다. 껍질마다 안쪽 이웃이 한 방향으로 돌리고 바깥쪽 이웃이 반대 방향으로 붙잡습니다. 정상 흐름이면 두 돌림힘이 같아야 하므로, 어느 껍질을 지나든 전해지는 돌림힘은 같은 수 $M$입니다. 마찰은 미끄러지는 빠르기, 곧 각속도의 기울기에서 나옵니다. 힘이 걸리는 넓이와 팔의 길이가 모두 $r$에 비례하므로 각속도의 기울기는 $1/r^3$에 비례하고, 적분하면 각속도가 $A + B/r^2$ 꼴이 됩니다.

$Ar$는 통째로 도는 회전이라 마찰이 없고, $B/r$는 소용돌이도가 없는 회전입니다. 마찰은 모두 $B$에서 옵니다. 점성계수는 두 껍질에 똑같이 곱해지므로 속도의 모양에는 나타나지 않고 돌림힘의 크기에만 나타납니다. 그래서 돌림힘을 재면 점성을 알 수 있습니다.

압력은 바깥으로 갈수록 커집니다. 유체가 원을 따라 돌게 안쪽으로 미는 힘이 압력의 차이밖에 없기 때문입니다.

:::figure{name="taylor-couette-flow" alt="왼쪽은 두 원 사이의 고리로, 안쪽 원 가까이의 화살표는 시계 반대 방향, 바깥쪽 원 가까이의 화살표는 시계 방향이다. 오른쪽은 반지름에 대한 속도와 각속도의 그래프이고, 두 그래프가 같은 반지름에서 0을 지난다."}
$v(r) = Ar + \frac{B}{r}$(파랑)과 각속도 $\frac{v(r)}{r}$(주황 점선)입니다. 두 각속도의 부호가 다르면 그 사이에 유체가 멈춘 원(초록 점선)이 생깁니다. $\Omega_1 = \Omega_2$인 경우와 $4\Omega_2 = \Omega_1$인 경우를 만들어 (4)와 견주어 보세요.
:::

## 증명

:::idea
원형 흐름의 정상 방정식은 $\bigl((rv)'/r\bigr)' = 0$이다. 두 번 적분하고 벽의 조건을 맞춘다.
:::

:::hint
$e(u)$를 계산할 때 $u = g(r)(-x_2, x_1)$로 쓰면 굳은 회전의 부분이 저절로 지워진다.
:::

:::proof
**1의 증명.** [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (2)에 의해 $u = v(r)e_\theta$가 어떤 $p$와 함께 정상해인 것은 정확히 $(a, b)$에서 $v'' + v'/r - v/r^2 = 0$일 때이다. 왼쪽은 $\bigl(\frac{1}{r}(rv)'\bigr)'$이다. 따라서 이 방정식은 상수 $A_0$이 있어 $(rv)' = 2A_0r$라는 것, 곧 상수 $A_0$, $B_0$이 있어 $v = A_0r + B_0/r$라는 것과 같다. 두 벽의 조건은
$$
\begin{aligned}
a^2A_0 + B_0 &= a^2\Omega_1, \\
b^2A_0 + B_0 &= b^2\Omega_2
\end{aligned}
$$
이고, 빼서 풀면 $A_0 = A$, $B_0 = a^2(\Omega_1 - A) = B$ 하나뿐이다. 같은 번호에 의해 $p$는 $\frac{v^2}{r} = A^2r + \frac{2AB}{r} + \frac{B^2}{r^3}$의 원시함수에 상수를 더한 것이다.

**2의 증명.** $\frac{v}{r} = A + \frac{B}{r^2}$이고 $r = a$에서 $\Omega_1$이므로
$$
\begin{aligned}
\frac{v}{r} - \Omega_1 &= B\Bigl(\frac{1}{r^2} - \frac{1}{a^2}\Bigr) \\
&= (\Omega_2 - \Omega_1)\frac{b^2(r^2 - a^2)}{r^2(b^2 - a^2)}
\end{aligned}
$$
이다. 마지막 분수는 $\frac{b^2}{b^2 - a^2}\bigl(1 - \frac{a^2}{r^2}\bigr)$이므로 $0$에서 $1$까지 순증가한다. $g = v/r$로 쓰면 $u = g(r)(-x_2, x_1)$이고 소용돌이도는 $\partial_1(gx_1) + \partial_2(gx_2) = 2g + rg' = \frac{1}{r}(rv)' = 2A$이다.

**3의 증명.** $u = g(r)(-x_2, x_1)$에서 $\partial_ju_i = g\,\partial_j(-x_2, x_1)_i + \frac{g'}{r}x_j(-x_2, x_1)_i$이다. 첫 항은 $i$, $j$에 대해 반대칭이므로 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]]의 변형률 속도는
$$
e_{ij}(u) = \frac{g'}{2}\bigl((e_\theta)_ix_j + x_i(e_\theta)_j\bigr)
$$
이다. $e_r = x/r$로 쓰면 $e(u)e_r = \frac{1}{2}rg'e_\theta$이고, $P = \rho p$일 때
$$
\begin{aligned}
Te_r &= -Pe_r + \mu rg'e_\theta, \\
\mu rg' &= -\frac{2\mu B}{r^2}
\end{aligned}
$$
이다. 이 식은 $r \to a$, $r \to b$에서도 극한으로 성립한다. 안쪽 원기둥에서는 $e_r$가 유체 쪽을 가리키므로 유체가 원기둥에 주는 힘은 넓이 $1$마다 $Te_r$이다. $e_r$ 방향의 부분은 축을 향하므로 돌림힘이 $0$이다. $e_\theta$ 방향의 부분에 팔의 길이 $a$와, 길이 $1$인 토막의 넓이 $2\pi a$를 곱하면 $-\frac{2\mu B}{a^2}\cdot 2\pi a^2 = -4\pi\mu B$이다. 바깥쪽 원기둥에서는 $-e_r$가 유체 쪽을 가리키므로 힘이 $-Te_r$이고 돌림힘은 $\frac{2\mu B}{b^2}\cdot 2\pi b^2 = 4\pi\mu B$이다.

**4의 증명.** (i)에서는 $B = 0$, $A = \Omega_1$이다. (ii)의 첫째 말에서는 $A = 0$이고 $B = a^2(\Omega_1 - A) = a^2\Omega_1$이다. $\Omega_2 = 0$이면 $b \to \infty$일 때 $A = -\frac{a^2\Omega_1}{b^2 - a^2} \to 0$, $B = \frac{a^2b^2\Omega_1}{b^2 - a^2} \to a^2\Omega_1$이다. (iii)에서는 (2)의 분수에 $r = a + sh$, $b = a + h$를 넣으면
$$
\begin{aligned}
&\frac{b^2(r^2 - a^2)}{r^2(b^2 - a^2)} \\
&\quad = \frac{b^2}{r^2}\cdot\frac{sh(2a + sh)}{h(2a + h)} \to s
\end{aligned}
$$
이고 $r \to a$이다.
:::

## 예시와 반례

:::example[돌림힘으로 점성 재기]
안쪽 반지름이 $2\ \mathrm{cm}$, 바깥쪽 반지름이 $2.1\ \mathrm{cm}$, 높이가 $5\ \mathrm{cm}$인 틈에 액체를 채우고 바깥쪽을 $10\ \mathrm{rad/s}$로 돌립니다. 양쪽 끝의 영향을 잊으면 안쪽 원기둥이 받는 돌림힘의 크기는 (3)에서
$$
\frac{4\pi\mu a^2b^2\Omega_2}{b^2 - a^2}\cdot 0.05\ \mathrm{m}
$$
입니다. 물($\mu = 10^{-3}\ \mathrm{Pa\cdot s}$)이면 약 $2.7 \times 10^{-5}\ \mathrm{N\cdot m}$입니다. 잰 돌림힘을 이 값으로 나누면 액체의 점성계수가 물의 몇 배인지 알 수 있습니다.
:::

:::example[좁은 틈]
틈이 좁으면 (4)의 (iii)에 의해 속도는 [[couette-and-poiseuille-flow|쿠에트 흐름]]처럼 직선에 가깝습니다. 위의 기구에서 틈을 펴서 쿠에트 흐름으로 셈하면 길이 $1$마다 $2\pi a^2 \cdot \mu a\Omega_2/h \approx 5.03 \times 10^{-4}\ \mathrm{N}$이고, 정확한 값은 $5.41 \times 10^{-4}\ \mathrm{N}$입니다. 틈이 반지름의 $5\%$인데 차이는 약 $7\%$입니다.
:::

:::example[멈춘 통 속에서 도는 축]
$a = 1$, $b = 2$, $\Omega_1 = 1$, $\Omega_2 = 0$이면 $A = -\frac13$, $B = \frac43$입니다. $r = 1.5$에서 속도는 $-\frac12 + \frac89 = \frac{7}{18} \approx 0.389$입니다. 두 벽의 속도 $1$과 $0$의 가운데인 $0.5$보다 작습니다.
:::

:::counterexample[아주 가는 축으로 유체 돌리기]
$\Omega_1$, $\Omega_2$, $b$를 고정하고 $a$를 $0$으로 보내면 $B \to 0$이고 $A \to \Omega_2$입니다. $r > 0$인 곳의 속도는 바깥 통이 혼자 도는 굳은 회전 $\Omega_2r$로 가고 돌림힘 $M$도 $0$으로 갑니다. 가는 축을 빠르게 돌려도, 각속도가 정해져 있으면 유체는 거의 따라 돌지 않습니다.
:::

:::counterexample[구한 해와 실제로 보이는 흐름]
(1)은 원을 그리는 모양의 정상해가 하나뿐이라고 말할 뿐, 다른 모양의 해가 없다거나 이 흐름이 실제로 나타난다고 말하지 않습니다. 바깥쪽을 세우고 안쪽을 돌리면 $A < 0 < B$이고, 축에서 멀수록 각운동량의 크기 $|rv| = |Ar^2 + B|$가 작아집니다. 안쪽의 유체가 바깥쪽의 유체보다 세게 밖으로 밀리는 상태입니다. 안쪽을 충분히 빠르게 돌리면 이 흐름이 깨지고 축을 따라 도넛 모양의 소용돌이가 층층이 쌓인다는 것이 실험으로 알려져 있습니다. 이 항목은 안정성을 증명하지 않습니다.
:::

## 확인 질문

:::check[두 원기둥을 돌리는 데 드는 일률은 길이 $1$마다 얼마인가?]
두 원기둥을 일정하게 돌리려면 유체가 주는 돌림힘을 지워야 하므로 안쪽에 $M$, 바깥쪽에 $-M$의 돌림힘을 주어야 합니다. 일률은 $M\Omega_1 - M\Omega_2 = \dfrac{4\pi\mu a^2b^2(\Omega_1 - \Omega_2)^2}{b^2 - a^2}$입니다. 음수가 아니고, 두 각속도가 같을 때에만 $0$입니다. 이 일은 모두 마찰로 열이 됩니다.
:::

:::check[$K$에서 소용돌이도가 $0$인 $v = B/r$에도 마찰이 있는가?]
있습니다. 돌림힘 $4\pi\mu B$가 $0$이 아닙니다. 소용돌이도는 작은 조각이 도는 빠르기이고 마찰은 조각이 일그러지는 빠르기에서 나옵니다. $B/r$의 흐름에서 작은 조각은 돌지 않으면서 일그러집니다. 반대로 $Ar$의 흐름에서는 돌면서 일그러지지 않습니다.
:::
