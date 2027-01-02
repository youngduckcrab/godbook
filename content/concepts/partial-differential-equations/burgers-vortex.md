---
title: 늘어나는 소용돌이
title_en: The Burgers Vortex
aliases: [버거스 소용돌이, 버거스–로트 소용돌이, 잡아당겨지는 소용돌이, 정상 소용돌이 줄기, Burgers vortex, Burgers–Rott vortex, stretched vortex]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "76D17", "35Q30"]
level: grad
summary: 축을 따라 잡아당기는 흐름 속에서 소용돌이가 퍼지지도 가늘어지지도 않고 머무는 3차원의 정상해를 구한다. 안쪽으로 모으고 늘이는 효과와 점성으로 퍼지는 효과가 비기는 굵기가 정해진다. 점성이 작으면 소용돌이는 가늘어지지만 마찰로 잃는 에너지의 양은 변하지 않는다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, vorticity-equation, parallel-flow-method, lamb-oseen-vortex, parameter-integrals-over-open-sets, smooth-map-on-a-subset]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§8의 소용돌이도의 늘어남 (pp.31–32)과 §10의 점성이 있는 경우 (pp.45–46)"
    checked: original
    note: "출처는 소용돌이선이 늘어나는 방향으로 소용돌이도가 커진다는 것과, 점성이 있을 때의 방정식에 실려 가는 항, 늘어나는 항, 퍼지는 항이 함께 있다는 것을 적는다. 이 항목은 세 항이 비기는 정확해이다. 해의 식, 유일성, 에너지 소모의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
나비에–스토크스 방정식, 정상해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 $n = 3$, 힘은 $0$이다. 밀도는 양의 상수 $\rho$, 점성계수는 $\mu = \rho\nu$이다. $\alpha > 0$이고 $\Gamma$는 실수이다. $x \in \mathbb{R}^3$에서 $r = \sqrt{x_1^2 + x_2^2}$으로 쓰고, $r > 0$이면 $e_\theta(x) = (-x_2, x_1, 0)/r$이다.
$$
S(x) = \Bigl(-\frac{\alpha}{2}x_1,\ -\frac{\alpha}{2}x_2,\ \alpha x_3\Bigr)
$$
는 축으로 모여들어 축을 따라 빠져나가는 흐름이다. $\Omega = \{x \in \mathbb{R}^3 : r > 0\}$이라 하자. 소용돌이도는 [[vorticity-equation|소용돌이도 방정식]], 변형률 속도 $e(u)$는 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]], 매끄럽다는 말은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다.

다음이 성립한다.

1. (**도는 부분의 모양**) 두 번 연속미분가능한 $v : (0, \infty) \to \mathbb{R}$ 가운데, $u = S + v(r)e_\theta$가 어떤 $p$와 함께 $\Omega$에서 정상해이고 $v$가 $0$ 가까이에서 유계이며 $r \to \infty$일 때 $2\pi rv(r) \to \Gamma$인 것은
   $$
   v(r) = \frac{\Gamma}{2\pi r}\Bigl(1 - e^{-\alpha r^2/(4\nu)}\Bigr)
   $$
   하나뿐이다.
2. (**늘어나는 소용돌이**) (1)의 $v$로 만든 $u$는 $r = 0$에서 $u = S$로 정하면 $\mathbb{R}^3$에서 매끄럽고,
   $$
   \begin{aligned}
   p(x) &= -\frac{\alpha^2}{8}(r^2 + 4x_3^2) \\
   &\quad + \int_0^r \frac{v(s)^2}{s}\,ds
   \end{aligned}
   $$
   와 함께 $\mathbb{R}^3$에서 정상해이다. 소용돌이도는
   $$
   \begin{aligned}
   \omega(x) &= (0, 0, \omega_3(r)), \\
   \omega_3(r) &= \frac{\alpha\Gamma}{4\pi\nu}e^{-\alpha r^2/(4\nu)}
   \end{aligned}
   $$
   이다.
3. (**세 효과의 균형과 굵기**) $r > 0$에서
   $$
   \begin{aligned}
   -\frac{\alpha r}{2}\omega_3' &= \alpha\omega_3 \\
   &\quad + \nu\Bigl(\omega_3'' + \frac{1}{r}\omega_3'\Bigr)
   \end{aligned}
   $$
   이다. $\Gamma \ne 0$이면 $|v|$가 가장 큰 것은 정확히 $r = 2s_0\sqrt{\nu/\alpha}$일 때이다. $s_0$은 [[lamb-oseen-vortex|램–오센 소용돌이]]의 (3)의 수이고 $1.120 < s_0 < 1.121$이다.
4. (**마찰로 잃는 에너지**) 단위 부피마다 마찰로 잃는 에너지 $2\mu|e(u)|^2$은
   $$
   3\mu\alpha^2 + \mu\Bigl(r\,\Bigl(\frac{v}{r}\Bigr)'\Bigr)^2
   $$
   이다. $|e(u)|^2$은 행렬 $e(u)$의 성분의 제곱의 합이다. 소용돌이 때문에 더해진 둘째 항을 단면 전체에서 더하면 축의 길이 $1$마다
   $$
   \begin{aligned}
   &2\pi\mu\int_0^\infty \Bigl(r\,\Bigl(\frac{v}{r}\Bigr)'\Bigr)^2r\,dr \\
   &\quad = \frac{\rho\Gamma^2\alpha}{8\pi}
   \end{aligned}
   $$
   이고 $\nu$에 따르지 않는다.
:::

:::english
The Navier–Stokes equations, steady solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations, with $n = 3$ and no force. The density is a positive constant $\rho$ and the dynamic viscosity is $\mu = \rho\nu$. Let $\alpha > 0$ and let $\Gamma$ be a real number. For $x \in \mathbb{R}^3$ we write $r = \sqrt{x_1^2 + x_2^2}$, and $e_\theta(x) = (-x_2, x_1, 0)/r$ if $r > 0$. The field $S(x) = \bigl(-\frac{\alpha}{2}x_1, -\frac{\alpha}{2}x_2, \alpha x_3\bigr)$ is a flow that gathers towards the axis and leaves along it. Let $\Omega = \{x \in \mathbb{R}^3 : r > 0\}$. Vorticity is that of the entry on the vorticity equation, the rate of strain $e(u)$ is that of the entry on the Newtonian fluid model, and smoothness is that of smooth maps on a subset.

The following hold.

1. (Shape of the rotating part) Among the twice continuously differentiable $v : (0, \infty) \to \mathbb{R}$, the only one for which $u = S + v(r)e_\theta$ together with some $p$ is a steady solution on $\Omega$, $v$ is bounded near $0$, and $2\pi rv(r) \to \Gamma$ as $r \to \infty$, is $v(r) = \frac{\Gamma}{2\pi r}\bigl(1 - e^{-\alpha r^2/(4\nu)}\bigr)$.
2. (The stretched vortex) The field $u$ made from the $v$ of (1), with $u = S$ at $r = 0$, is smooth on $\mathbb{R}^3$ and is a steady solution on $\mathbb{R}^3$ together with $p(x) = -\frac{\alpha^2}{8}(r^2 + 4x_3^2) + \int_0^r \frac{v(s)^2}{s}\,ds$. Its vorticity is $\omega(x) = (0, 0, \omega_3(r))$ with $\omega_3(r) = \frac{\alpha\Gamma}{4\pi\nu}e^{-\alpha r^2/(4\nu)}$.
3. (Balance of three effects, and the thickness) For $r > 0$ we have $-\frac{\alpha r}{2}\omega_3' = \alpha\omega_3 + \nu\bigl(\omega_3'' + \frac{1}{r}\omega_3'\bigr)$. If $\Gamma \ne 0$, then $|v|$ is largest exactly when $r = 2s_0\sqrt{\nu/\alpha}$. Here $s_0$ is the number in (3) of the entry on the Lamb–Oseen vortex, and $1.120 < s_0 < 1.121$.
4. (Energy lost to friction) The energy $2\mu|e(u)|^2$ lost to friction per unit volume is $3\mu\alpha^2 + \mu\bigl(r(v/r)'\bigr)^2$. Here $|e(u)|^2$ is the sum of the squares of the entries of the matrix $e(u)$. The second term, which the vortex adds, summed over the whole cross section gives $2\pi\mu\int_0^\infty\bigl(r(v/r)'\bigr)^2r\,dr = \frac{\rho\Gamma^2\alpha}{8\pi}$ per unit length of the axis, which does not depend on $\nu$.
:::

## 직관

소용돌이를 그대로 두면 점성 때문에 퍼집니다([[lamb-oseen-vortex|램–오센 소용돌이]]). 여기에 유체를 축으로 모아 축을 따라 빼내는 흐름을 더합니다. 팔을 오므린 피겨 선수처럼, 축으로 모여든 유체는 더 빨리 돕니다. 소용돌이를 길게 늘이면 가늘어지면서 세진다고 말해도 같습니다. 소용돌이가 굵으면 퍼지는 것보다 모이는 것이 빠르고, 가늘면 모이는 것보다 퍼지는 것이 빠릅니다. 둘이 비기는 굵기가 $\sqrt{\nu/\alpha}$ 정도입니다.

(3)의 식에서 세 효과를 하나씩 볼 수 있습니다. 왼쪽은 안쪽으로 실려 가는 효과, 오른쪽의 첫 항은 늘어나서 세지는 효과, 둘째 항은 퍼지는 효과입니다. 평면의 흐름에는 늘어나는 효과가 없으므로 이런 정상 소용돌이는 3차원에서만 나타납니다.

(4)는 뜻밖입니다. 점성을 줄이면 마찰도 줄 것 같지만, 소용돌이가 그만큼 가늘어지고 속도의 기울기가 커져 두 효과가 꼭 지워집니다. 난류에서 점성이 아주 작아도 에너지가 일정한 빠르기로 사라진다는 관찰을 설명할 때 이 해를 떠올리는 까닭입니다. 다만 이것은 한 가지 해에 대한 계산이지 난류에 대한 증명이 아닙니다.

:::figure{name="burgers-vortex" alt="위에는 가운데 축을 향해 모여들어 위아래로 빠져나가는 화살표가, 가운데에는 축의 양쪽에서 부호가 반대인 도는 속도의 그래프가, 아래에는 축에서 가장 높은 종 모양의 소용돌이도 그래프가 있다. 속도가 가장 큰 두 곳에 세로 점선이 있다."}
$\Gamma = 2\pi$일 때 평면 $x_2 = 0$에서 본 흐름입니다. 위의 화살표는 $S$만 그린 것이고, 도는 속도는 이 평면에 수직입니다. $\nu$를 줄이거나 $\alpha$를 키우면 소용돌이가 가늘어지고 세집니다. 그래도 소용돌이가 더한 마찰의 합은 $\nu$를 바꾸어도 그대로입니다.
:::

## 증명

:::idea
$u$를 방정식에 넣으면 $e_\theta$의 방향에 남는 항이 기울기일 수 없으므로 $0$이어야 한다. 그 식은 소용돌이도에 대한 일계 방정식이다.
:::

:::hint
$rv' + v = (rv)'$이고 $v'' + \frac{v'}{r} - \frac{v}{r^2} = \bigl(\frac{1}{r}(rv)'\bigr)'$이다.
:::

:::hint
(4)의 적분은 $z = \alpha r^2/(4\nu)$로 바꾸고 부분적분한다.
:::

:::proof
**1의 증명.** $w = v(r)e_\theta$로 쓴다. $S$는 선형이고 $\operatorname{div} S = 0$이며 $\operatorname{lap} S = 0$이다. 대류항은
$$
\begin{aligned}
&(u \cdot \nabla)u = (S \cdot \nabla)S \\
&\quad + (S \cdot \nabla)w + (w \cdot \nabla)S \\
&\quad + (w \cdot \nabla)w
\end{aligned}
$$
이다. 첫 항은 $(\frac{\alpha^2}{4}x_1, \frac{\alpha^2}{4}x_2, \alpha^2x_3) = \operatorname{grad}\frac{\alpha^2}{8}(r^2 + 4x_3^2)$이다. $e_\theta$는 $x_3$과 $r$가 변해도 바뀌지 않으므로 $(S \cdot \nabla)w = -\frac{\alpha r}{2}v'e_\theta$이고, $w$의 셋째 성분이 $0$이므로 $(w \cdot \nabla)S = -\frac{\alpha}{2}ve_\theta$이다. $w$의 앞의 두 성분은 $x_3$에 따르지 않는 평면의 원형 흐름이므로 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (2)에 의해 $\operatorname{div} w = 0$이고 $(w \cdot \nabla)w = -\frac{v^2}{r}\operatorname{grad} r$이다. 또 $(-x_2, x_1)/r$에 대한 계산으로 $\operatorname{lap} w = \bigl(v'' + \frac{v'}{r} - \frac{v}{r^2}\bigr)e_\theta$이다. $(v, 0)$을 $r^{-1}v(r)\cdot(-x_2, x_1)$로 쓰고 $\operatorname{lap}(gx_j) = x_j\operatorname{lap} g + 2\partial_jg$를 쓰면 된다. 따라서 $V$를 $(0, \infty)$에서 $\frac{v^2}{r}$의 원시함수라 하면
$$
\begin{aligned}
&(u \cdot \nabla)u - \nu\operatorname{lap} u \\
&\ = \operatorname{grad}\Bigl(\frac{\alpha^2}{8}(r^2 + 4x_3^2) - V(r)\Bigr) \\
&\quad + q(r)e_\theta
\end{aligned}
$$
이고
$$
\begin{aligned}
q &= -\frac{\alpha}{2}(rv)' \\
&\quad - \nu\Bigl(\frac{1}{r}(rv)'\Bigr)'
\end{aligned}
$$
이다.

$u$가 어떤 $p$와 정상해이면 $q(r)e_\theta$는 $\Omega$에서 연속미분가능한 함수의 기울기이다. 반지름 $r$인 원을 한 바퀴 돌며 그 함수의 변화를 적분하면 $0$이고, 그 적분은 $2\pi rq(r)$이므로 $q = 0$이다. 거꾸로 $q = 0$이면 $p = V(r) - \frac{\alpha^2}{8}(r^2 + 4x_3^2)$으로 정상해이다.

$\zeta = \frac{1}{r}(rv)'$로 두면 $q = 0$은 $\nu\zeta' = -\frac{\alpha r}{2}\zeta$이고, $\bigl(\zeta e^{\alpha r^2/(4\nu)}\bigr)' = 0$과 같다. 곧 상수 $C$가 있어 $\zeta = Ce^{-\alpha r^2/(4\nu)}$이고, $(rv)' = r\zeta$를 적분하면 상수 $C'$으로
$$
rv = C' + \frac{2\nu C}{\alpha}\Bigl(1 - e^{-\alpha r^2/(4\nu)}\Bigr)
$$
이다. $v$가 $0$ 가까이에서 유계이면 $r \to 0$에서 $rv \to 0$이므로 $C' = 0$이고, $r \to \infty$에서 $2\pi rv \to \Gamma$이면 $\frac{2\nu C}{\alpha} = \frac{\Gamma}{2\pi}$이다. 이렇게 정한 $v$는 $0 \le 1 - e^{-z} \le z$에 의해 실제로 유계이므로 모든 조건을 만족한다.

**2의 증명.** $k = \frac{\alpha}{4\nu}$이고 $G(z) = \int_0^1 e^{-z\tau}d\tau$라 하면 $z \ne 0$에서 $G(z) = (1 - e^{-z})/z$이고, $G$는 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 $\mathbb{R}$에서 매끄럽다. $g(x) = \frac{\Gamma k}{2\pi}G(kr^2)$은 $\mathbb{R}^3$에서 매끄럽고 $u = S + g\cdot(-x_2, x_1, 0)$이므로 $u$도 매끄럽다. $\frac{v^2}{s} = sg^2$이므로 적분 $\int_0^r\frac{v^2}{s}ds$는 정해지고 $r^2$의 매끄러운 함수이다. 따라서 $p$도 매끄럽다. $\Omega$에서 성립하는 방정식의 모든 항이 $\mathbb{R}^3$에서 연속이므로 방정식은 $r = 0$에서도 성립한다. $S$의 컬은 $0$이고 $w$의 컬은 $(0, 0, \zeta)$이며, $C = \frac{\alpha\Gamma}{4\pi\nu}$이다.

**3의 증명.** $\omega_3 = \zeta$는 $\nu\omega_3' = -\frac{\alpha r}{2}\omega_3$을 만족한다. 양변에 $r$를 곱해 미분하고 $r$로 나누면
$$
\begin{aligned}
\nu\Bigl(\omega_3'' + \frac{1}{r}\omega_3'\Bigr) &= -\frac{\alpha}{2r}(r^2\omega_3)' \\
&= -\alpha\omega_3 - \frac{\alpha r}{2}\omega_3'
\end{aligned}
$$
이다. 둘째 말은 (1)의 $v$가 $t = 1/\alpha$일 때의 램–오센 소용돌이의 속도의 크기에 부호를 붙인 것이므로 그 항목의 (3)에서 나온다.

**4의 증명.** $w = g\cdot(-x_2, x_1, 0)$이고 $g'$을 $r$에 대한 도함수라 하자. $b = (-x_2, x_1, 0)$, $a = (x_1, x_2, 0)$으로 쓰면 $\partial_jw_i$에서 $g\,\partial_jb_i$는 반대칭이므로 $e(w)_{ij} = \frac{g'}{2r}(b_ia_j + a_ib_j)$이다. $|a| = |b| = r$이고 $\langle a, b \rangle = 0$이므로 $|e(w)|^2 = \frac{g'^2}{4r^2}\cdot 2r^4 = \frac12r^2g'^2$이다. $e(S)$는 대각성분이 $-\frac{\alpha}{2}$, $-\frac{\alpha}{2}$, $\alpha$인 대각행렬이고 $|e(S)|^2 = \frac32\alpha^2$이다. 두 행렬의 성분의 곱의 합은 $-\frac{\alpha}{2}(e(w)_{11} + e(w)_{22}) = -\frac{\alpha g'}{2r}\langle a, b \rangle = 0$이다. 그러므로 $2\mu|e(u)|^2 = 3\mu\alpha^2 + \mu r^2g'^2$이고 $g = v/r$이다.

$z = kr^2$으로 두면 $g = \frac{\Gamma}{2\pi r^2}(1 - e^{-z})$이므로
$$
\begin{aligned}
rg' &= -\frac{\Gamma}{\pi r^2}F(z), \\
F(z) &= 1 - (1 + z)e^{-z}
\end{aligned}
$$
이다. $r\,dr = \frac{dz}{2k}$이므로
$$
\begin{aligned}
&2\pi\mu\int_0^\infty (rg')^2r\,dr \\
&\quad = \frac{\mu\Gamma^2k}{\pi}\int_0^\infty \frac{F(z)^2}{z^2}\,dz
\end{aligned}
$$
이다. $F'(z) = ze^{-z}$이고 $0 \le F(z) \le \min(1, z^2)$이므로 부분적분의 끝값 $-F^2/z$는 $0$과 $\infty$에서 $0$으로 가고
$$
\begin{aligned}
&\int_0^\infty \frac{F^2}{z^2}\,dz = \int_0^\infty 2F(z)e^{-z}\,dz \\
&\ = 2\int_0^\infty \bigl(e^{-z} - (1 + z)e^{-2z}\bigr)dz \\
&\ = 2\Bigl(1 - \frac12 - \frac14\Bigr) = \frac12
\end{aligned}
$$
이다. 따라서 적분은 $\frac{\mu\Gamma^2}{2\pi}\cdot\frac{\alpha}{4\nu} = \frac{\rho\Gamma^2\alpha}{8\pi}$이다.
:::

## 예시와 반례

:::example[물이 빠지는 소용돌이의 굵기]
물($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 $\alpha = 0.1\ \mathrm{s^{-1}}$의 세기로 축을 따라 늘어나면 가장 빠른 곳의 반지름은 $2s_0\sqrt{\nu/\alpha} \approx 7.1\ \mathrm{mm}$입니다. $\alpha$가 네 배이면 굵기는 반이 되고 가장 빠른 속도는 두 배가 됩니다. 실제의 통에서 물이 빠질 때는 바닥의 벽과 물의 겉면이 흐름을 바꾸므로 이 해는 굵기를 어림하는 데에만 씁니다.
:::

:::example[회전이 없는 경우]
$\Gamma = 0$이면 $u = S$이고 소용돌이도가 $0$입니다. 이때도 마찰로 단위 부피마다 $3\mu\alpha^2$을 잃습니다. 소용돌이도가 없는 흐름에서도 유체 조각은 일그러지기 때문입니다. 이 부분은 점성을 줄이면 함께 줄어듭니다.
:::

:::counterexample[축을 따라 눌리는 경우]
$\alpha < 0$이면 유체가 축을 따라 들어와 옆으로 퍼집니다. (1)의 계산은 그대로여서 $0$ 가까이에서 유계인 해는 $rv = \frac{2\nu C}{\alpha}\bigl(1 - e^{|\alpha|r^2/(4\nu)}\bigr)$이고, $C \ne 0$이면 $r \to \infty$에서 순환 $2\pi rv$가 끝없이 커집니다. 순환이 유한한 극한을 갖는 것은 $v = 0$뿐입니다. 퍼지는 효과와 밖으로 실려 가는 효과가 같은 쪽이라 비길 수 없습니다.
:::

:::counterexample[유계가 아닌 소용돌이를 허락할 때]
$v$가 $0$ 가까이에서 유계라는 조건을 빼면 모든 실수 $C'$에서
$$
v = \frac{C'}{r} + \frac{\Gamma - 2\pi C'}{2\pi r}\Bigl(1 - e^{-\alpha r^2/(4\nu)}\Bigr)
$$
가 $\Omega$에서 정상해를 주고 $2\pi rv \to \Gamma$입니다. 축 위의 한 줄에 순환 $2\pi C'$이 모여 있는 흐름입니다. 그래서 (1)에서 이 조건이 해를 하나로 정합니다.
:::

## 확인 질문

:::check[점성을 백분의 일로 줄이면 소용돌이의 굵기, 축에서의 소용돌이도, (4)의 마찰은 어떻게 변하는가?]
$\alpha$와 $\Gamma$가 그대로이면 굵기는 $\sqrt{\nu/\alpha}$에 비례하므로 $\frac{1}{10}$이 되고, 축에서의 소용돌이도 $\frac{\alpha\Gamma}{4\pi\nu}$는 $100$배가 됩니다. 소용돌이가 더한 마찰의 합은 변하지 않습니다.
:::

:::check[이 해는 전체 에너지가 유한한가?]
아닙니다. $|S|$가 축에서 멀어질수록 커지므로 $\int_{\mathbb{R}^3}|u|^2$은 무한대입니다. 실제의 흐름에서는 큰 소용돌이들이 만드는 잡아당김을 작은 소용돌이 가까이에서만 $S$로 어림한다고 생각해야 합니다.
:::
