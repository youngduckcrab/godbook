---
title: 램–오센 소용돌이
title_en: The Lamb–Oseen Vortex
aliases: [퍼지는 점 소용돌이, 오센 소용돌이, 점성으로 퍼지는 소용돌이, 방사대칭 소용돌이도, Lamb–Oseen vortex, Oseen vortex, diffusing point vortex]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "76D17", "35Q30", "35K05"]
level: grad
summary: 한 점에 모여 있던 소용돌이도가 점성으로 퍼지는 평면의 흐름을 구한다. 소용돌이도는 열핵이고 속도는 원을 그린다. 방사대칭이고 유한한 범위에 모인 소용돌이도에서 시작한 흐름도 열방정식으로 풀리며, 오래 지나면 같은 순환을 갖는 램–오센 소용돌이에 가까워진다.
requires: [incompressible-navier-stokes-equations, vorticity-equation, parallel-flow-method, continuous-map, smooth-map-on-a-subset, integral-on-an-open-set, parameter-integrals-over-open-sets, polar-coordinates-in-rn, orthogonal-matrix, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, long-time-behaviour-on-rn, curl-as-circulation-density]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§10, 소용돌이도의 방정식 (p.45)과 2차원의 경우 (p.46)"
    checked: original
    note: "출처는 2차원에서 소용돌이도가 유체에 실려 가며 확산한다는 것을 방정식 dω/dt = νΔω 로 적는다. 이 항목은 실려 가는 효과가 사라지는 방사대칭의 경우를 푼 것이다. 증명은 이 사이트에서 썼다."
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "2절, 식 (2.6) (p.9), 식 (2.10) (p.10); 3.2절 (p.17)"
    checked: original
    note: "출처는 처음 소용돌이도가 원점의 디랙 측도의 α 배일 때의 하나뿐인 해로 램–오센 소용돌이의 속도와 소용돌이도를 적는다. 식 (2.10)에서 α = Γ 로 둔 것이 이 항목의 해이다. 유일성은 다른 문헌을 가리킨다. 비오–사바르 법칙의 속도는 소용돌이도의 적분이 0 이 아니면 𝐋² 에 들지 않는다는 말(p.17)은 (2)의 마지막 말에 해당한다. 소용돌이 여럿이 서로를 움직이는 점 소용돌이의 방정식 (2.6)은 반례 '중심이 둘인 소용돌이도'의 마지막 설명과 이어진다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
나비에–스토크스 방정식, 고전적 해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 $n = 2$, 힘은 $0$이다. $r = |x|$로 쓴다. 소용돌이도는 [[vorticity-equation|소용돌이도 방정식]], $\mathsf{K}^2_{4\pi s}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], 열핵 적분은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 것이다. 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], 매끄럽다는 말은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $\Gamma \ne 0$은 실수이다. $t > 0$일 때
$$
\begin{aligned}
&u^\Gamma(x, t) \\
&\ = \frac{\Gamma}{2\pi r^2}\Bigl(1 - e^{-r^2/(4\nu t)}\Bigr) \\
&\qquad \cdot (-x_2, x_1)
\end{aligned}
$$
로, $u^\Gamma(0, t) = 0$으로 정하고 **램–오센 소용돌이**라 한다. 다음이 성립한다.

1. (**해**) $u^\Gamma$는 $\mathbb{R}^2 \times (0, \infty)$에서 매끄럽고,
   $$
   p^\Gamma(x, t) = -\int_r^\infty \frac{|u^\Gamma|^2}{s}\,ds
   $$
   와 함께 고전적 해이다. 피적분함수의 $|u^\Gamma|$는 원점에서 거리 $s$인 점에서의 값이다. 소용돌이도는
   $$
   \begin{aligned}
   \omega^\Gamma(x, t) &= \frac{\Gamma}{4\pi\nu t}e^{-r^2/(4\nu t)} \\
   &= \Gamma\,\mathsf{K}^2_{4\pi\nu t}(x)
   \end{aligned}
   $$
   이다. $\delta > 0$이면 $t \to 0+$일 때 $|x| \ge \delta$에서 고르게 $u^\Gamma(x, t) \to \dfrac{\Gamma}{2\pi r^2}(-x_2, x_1)$이다.
2. (**순환과 에너지**) 모든 $t > 0$에서 $\int_{\mathbb{R}^2}\omega^\Gamma(x, t)\,dx = \Gamma$이고, 반지름 $r$인 원을 따른 [[curl-as-circulation-density|순환]]은 $\Gamma(1 - e^{-r^2/(4\nu t)})$이다. $\int_{\mathbb{R}^2}|u^\Gamma(x, t)|^2\,dx = \infty$이다.
3. (**가장 빠른 곳**) $s > 0$에서 $1 + 2s^2 = e^{s^2}$인 $s$는 하나뿐이다. 그것을 $s_0$이라 하면 $1.120 < s_0 < 1.121$이고, 시각 $t$에 $|u^\Gamma|$가 가장 큰 것은 정확히 $r = 2s_0\sqrt{\nu t}$일 때이다. 그 최댓값은
   $$
   \frac{|\Gamma|}{4\pi\sqrt{\nu t}}\cdot\frac{1 - e^{-s_0^2}}{s_0}
   $$
   이다.
4. (**방사대칭인 소용돌이도**) $\omega_0 : \mathbb{R}^2 \to \mathbb{R}$가 연속이고 값이 $|x|$만으로 정해지며 어떤 공 밖에서 $0$이라 하자. $f = \omega_0$의 열핵 적분을 $W$라 하고 $\omega(x, t) = W(x, \nu t)$, $\omega(x, 0) = \omega_0(x)$로 둔다. $t \ge 0$에서
   $$
   \begin{aligned}
   u(x, t) &= g(x, t)\,(-x_2, x_1), \\
   g(x, t) &= \int_0^1 \tau\,\omega(\tau x, t)\,d\tau
   \end{aligned}
   $$
   로 정하면 $u$는 $\mathbb{R}^2 \times [0, \infty)$에서 연속이고 $t > 0$에서 매끄러우며, 어떤 $p$와 함께 $\mathbb{R}^2 \times (0, \infty)$에서 고전적 해이고, $t > 0$에서 소용돌이도가 $\omega$이다.
5. (**오래 지난 뒤**) (4)에서 $\Gamma = \int_{\mathbb{R}^2}\omega_0$, $D = \int_{\mathbb{R}^2}|y|\,|\omega_0(y)|\,dy$라 하자. $\Gamma = 0$이면 $u^\Gamma = 0$으로 읽는다. 모든 $x$와 $t > 0$에서
   $$
   \begin{aligned}
   &|u(x, t) - u^\Gamma(x, t)| \\
   &\quad \le \frac{D}{4\pi(2\pi e)^{1/4}\,\nu t}
   \end{aligned}
   $$
   이다. $e = \exp(1)$이다.
:::

:::english
The Navier–Stokes equations, classical solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations, with $n = 2$ and no force. We write $r = |x|$. Vorticity is that of the entry on the vorticity equation, $\mathsf{K}^2_{4\pi s}$ is the heat kernel on $\mathbb{R}^n$, and heat kernel integrals are those of the entry on the initial value problem on $\mathbb{R}^n$. Integrals are integrals over open sets, and smoothness is that of smooth maps on a subset. Let $\Gamma \ne 0$ be a real number. For $t > 0$ we put $u^\Gamma(x, t) = \frac{\Gamma}{2\pi r^2}\bigl(1 - e^{-r^2/(4\nu t)}\bigr)(-x_2, x_1)$ and $u^\Gamma(0, t) = 0$, and call this the **Lamb–Oseen vortex**. The following hold.

1. (Solution) The field $u^\Gamma$ is smooth on $\mathbb{R}^2 \times (0, \infty)$ and is a classical solution together with $p^\Gamma(x, t) = -\int_r^\infty \frac{|u^\Gamma|^2}{s}\,ds$. Here $|u^\Gamma|$ in the integrand is the value at a point at distance $s$ from the origin. The vorticity is $\omega^\Gamma(x, t) = \frac{\Gamma}{4\pi\nu t}e^{-r^2/(4\nu t)} = \Gamma\,\mathsf{K}^2_{4\pi\nu t}(x)$. If $\delta > 0$, then $u^\Gamma(x, t) \to \frac{\Gamma}{2\pi r^2}(-x_2, x_1)$ uniformly on $|x| \ge \delta$ as $t \to 0+$.
2. (Circulation and energy) For every $t > 0$ we have $\int_{\mathbb{R}^2}\omega^\Gamma(x, t)\,dx = \Gamma$, and the circulation along the circle of radius $r$ is $\Gamma(1 - e^{-r^2/(4\nu t)})$. Moreover $\int_{\mathbb{R}^2}|u^\Gamma(x, t)|^2\,dx = \infty$.
3. (Where it is fastest) There is exactly one $s > 0$ with $1 + 2s^2 = e^{s^2}$. Call it $s_0$. Then $1.120 < s_0 < 1.121$, and at time $t$ the speed $|u^\Gamma|$ is largest exactly when $r = 2s_0\sqrt{\nu t}$. The maximum is $\frac{|\Gamma|}{4\pi\sqrt{\nu t}}\cdot\frac{1 - e^{-s_0^2}}{s_0}$.
4. (Radial vorticity) Let $\omega_0 : \mathbb{R}^2 \to \mathbb{R}$ be continuous, with values depending only on $|x|$, and $0$ outside some ball. Let $W$ be the heat kernel integral of $f = \omega_0$ and put $\omega(x, t) = W(x, \nu t)$, $\omega(x, 0) = \omega_0(x)$. For $t \ge 0$ define $u(x, t) = g(x, t)(-x_2, x_1)$ with $g(x, t) = \int_0^1 \tau\,\omega(\tau x, t)\,d\tau$. Then $u$ is continuous on $\mathbb{R}^2 \times [0, \infty)$ and smooth for $t > 0$, it is together with some $p$ a classical solution on $\mathbb{R}^2 \times (0, \infty)$, and its vorticity for $t > 0$ is $\omega$.
5. (After a long time) In (4) let $\Gamma = \int_{\mathbb{R}^2}\omega_0$ and $D = \int_{\mathbb{R}^2}|y|\,|\omega_0(y)|\,dy$. If $\Gamma = 0$, read $u^\Gamma = 0$. For all $x$ and $t > 0$ we have $|u(x, t) - u^\Gamma(x, t)| \le \frac{D}{4\pi(2\pi e)^{1/4}\,\nu t}$. Here $e = \exp(1)$.
:::

## 직관

평면의 흐름에서 소용돌이도는 유체에 실려 다니면서 열처럼 퍼집니다. 소용돌이도가 중심에서의 거리에만 따르면 유체는 원을 그리며 돌 뿐이므로, 실려 다녀도 소용돌이도의 분포가 바뀌지 않습니다. 그러면 퍼지는 것만 남습니다. 한 점에 모여 있던 열이 퍼지는 모양이 열핵이므로, 한 점에 모여 있던 소용돌이도는 열핵의 모양으로 퍼집니다.

속도는 안쪽에 들어 있는 소용돌이도의 양으로 정해집니다. 반지름 $r$인 원을 한 바퀴 도는 순환은 원 안의 소용돌이도의 합이기 때문입니다. 중심 가까이에서는 소용돌이도가 거의 일정해서 굳은 물체처럼 돌고, 멀리서는 모든 소용돌이도를 안에 품으므로 속도가 $\Gamma/(2\pi r)$입니다. 둘이 만나는 곳이 가장 빠른 곳이고, 그 자리는 $\sqrt{\nu t}$에 비례하여 밖으로 나갑니다.

(5)는 처음 분포의 자세한 모양이 잊힌다는 뜻입니다. 차이는 $1/t$의 빠르기로, 램–오센 소용돌이 자신의 가장 빠른 속도는 $1/\sqrt{t}$의 빠르기로 줄어듭니다.

:::figure{name="lamb-oseen-vortex" alt="왼쪽은 원점 둘레를 시계 반대 방향으로 도는 화살표와 가운데가 진한 원판이다. 오른쪽은 0에서 커졌다가 작아지는 빠르기의 그래프로, 멀리서 점선과 겹친다. 아래는 0에서 1로 커지는 순환의 그래프이다."}
왼쪽의 겹친 원판에는 안쪽부터 전체 순환의 $20$, $40$, $60$, $80\%$가 들어 있습니다. 시각이 지나면 소용돌이도가 퍼지고 가장 빠른 곳(주황 점선)이 $\sqrt{\nu t}$에 비례해 밖으로 나갑니다. 그보다 훨씬 먼 곳의 속도는 거의 $\frac{\Gamma}{2\pi r}$입니다. $t$를 네 배로 하는 것과 $\nu$를 네 배로 하는 것은 같은 그림을 줍니다.
:::

## 증명

:::idea
원형 흐름의 방정식으로 $r > 0$에서 확인하고 원점은 연속으로 잇는다. 방사대칭인 소용돌이도에서는 $rv(r)$가 원 안의 소용돌이도의 적분이라는 것을 쓴다.
:::

:::hint
$\bigl(\frac{1}{r}(rv)'\bigr)' = v'' + \frac{v'}{r} - \frac{v}{r^2}$이다.
:::

:::hint
(5)에서는 차이를 두 가지로 어림한다. 하나는 소용돌이도의 최댓값으로, 하나는 적분으로 한다.
:::

:::proof
**준비: 방사대칭인 경우의 계산.** 열린구간 $I$와 매끄러운 $\omega : \mathbb{R}^2 \times I \to \mathbb{R}$가 있어, $\omega$의 값은 $|x|$와 $t$만으로 정해지고 $\partial_t\omega = \nu\operatorname{lap}\omega$이며, $t$마다 $\int_{\mathbb{R}^2}|\omega(x, t)|\,dx < \infty$라 하자. $g(x, t) = \int_0^1 \tau\omega(\tau x, t)\,d\tau$, $u = g\cdot(-x_2, x_1)$로 둔다. $(0, 1)$ 위의 적분이고 $x$, $t$가 콤팩트 집합에서 움직일 때 피적분함수의 모든 편도함수가 유계이므로, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 $g$와 $u$는 매끄럽다.

$|x| = r > 0$인 점에서 $\omega$의 값을 $\eta(r, t)$로 쓰면 $s = \tau r$로 바꾸어 $g = \frac{1}{r^2}\int_0^r s\eta(s, t)\,ds$이므로 $u = v(r, t)(-x_2, x_1)/r$이고
$$
rv(r, t) = \int_0^r s\,\eta(s, t)\,ds
$$
이다. $\frac{1}{r}\partial_r(rv) = \eta$이므로 소용돌이도는 $2g + r\partial_rg = \eta$, 곧 $\omega$이다(원점에서는 연속으로). 또 $\operatorname{lap}\omega = \frac{1}{s}\partial_s(s\,\partial_s\eta)$이므로
$$
\begin{aligned}
\partial_t(rv) &= \nu\int_0^r \partial_s(s\,\partial_s\eta)\,ds \\
&= \nu r\,\partial_r\eta
\end{aligned}
$$
이다. 적분 안의 미분은 위와 같은 까닭으로 할 수 있고, $\partial_s\eta$는 원점 가까이에서 유계이므로 아래 끝의 값은 $0$이다. $\partial_r\eta = \partial_r\bigl(\frac{1}{r}\partial_r(rv)\bigr)$이므로 $v$는 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (2)의 방정식 $\partial_tv = \nu(\partial_r\partial_rv + \frac{1}{r}\partial_rv - \frac{v}{r^2})$를 만족한다.

[[polar-coordinates-in-rn|극좌표 적분]]에 의해 $|rv| \le \frac{1}{2\pi}\int_{\mathbb{R}^2}|\omega(x, t)|\,dx$이므로
$$
p(x, t) = -\int_r^\infty \frac{v(s, t)^2}{s}\,ds
$$
는 정해진다. 이것은 그 번호의 압력에 시각만의 함수를 더한 것이므로, $(u, p)$는 $\{r > 0\} \times I$에서 고전적 해이다. $v^2/s = sg^2$이므로 $r > 0$에서 $\operatorname{grad} p = g^2x$이고, $p(x, t) - p(0, t) = \int_0^r sg^2\,ds$는 $r^2$의 상수배 이하이므로 원점에서도 $\operatorname{grad} p = 0 = g^2x$이다. 따라서 $\operatorname{grad} p$는 $\mathbb{R}^2 \times I$에서 연속이다. 방정식의 모든 항이 연속이므로 방정식은 원점에서도 성립하고, $(u, p)$는 $\mathbb{R}^2 \times I$에서 고전적 해이다.

**1의 증명.** $\omega^\Gamma(x, t) = \Gamma\mathsf{K}^2_{4\pi\nu t}(x)$는 ℝⁿ 의 열핵의 (1)과 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (3)에 의해 매끄럽고 $\partial_t\omega = \nu\operatorname{lap}\omega$이며, 방사대칭이고 그 적분은 $\Gamma$이다(열핵의 (3)). 준비의 $v$는
$$
\begin{aligned}
v &= \frac{1}{r}\int_0^r \frac{\Gamma s}{4\pi\nu t}e^{-s^2/(4\nu t)}\,ds \\
&= \frac{\Gamma}{2\pi r}\Bigl(1 - e^{-r^2/(4\nu t)}\Bigr)
\end{aligned}
$$
이므로 준비의 $u$가 $u^\Gamma$이다. 마지막 말은 $r \ge \delta$에서 차이의 크기가 $\frac{|\Gamma|}{2\pi r}e^{-r^2/(4\nu t)} \le \frac{|\Gamma|}{2\pi\delta}e^{-\delta^2/(4\nu t)}$이기 때문이다.

**2의 증명.** 첫째 식은 위에서 말했다. 원 위에서 속도는 원의 접선 방향이고 크기가 일정하므로 순환은 $2\pi rv$이다. $r \ge \sqrt{4\nu t}$이면 $|u^\Gamma| \ge \frac{|\Gamma|}{2\pi r}(1 - e^{-1})$이고, 극좌표 적분 항목의 (3)의 (ii)에 의해 $|x|^{-2}$은 평면의 무한히 먼 쪽에서 적분이 유한하지 않다.

**3의 증명.** $r = 2s\sqrt{\nu t}$로 쓰면 $|u^\Gamma| = \frac{|\Gamma|}{4\pi\sqrt{\nu t}}h(s)$이고 $h(s) = (1 - e^{-s^2})/s$이다. $h'(s) = s^{-2}e^{-s^2}\bigl(1 + 2s^2 - e^{s^2}\bigr)$이다. $k(q) = 1 + 2q - e^q$는 $k(0) = 0$, $k'(0) = 1$이고 $k'(q) = 2 - e^q$이므로, $q = \log 2$까지 순증가하고 그 뒤로 순감소하며 $-\infty$로 간다. 따라서 $q > 0$에서 $k$의 영점은 하나이고 그 앞에서 양수, 그 뒤에서 음수이다. 이 영점이 $s_0^2$이고 $h$는 $s_0$에서만 최댓값을 갖는다. $k(1.120^2) = k(1.2544) > 0.003$이고 $k(1.121^2) = k(1.256641) < -0.0003$이므로 $s_0$의 범위가 나온다.

**4의 증명.** 초깃값 문제 항목의 (1)에 의해 $W$는 $s > 0$에서 매끄러운 열방정식의 해이고, (2)에 의해 $s = 0$까지 연속이며, (8)에 의해 시각마다 절대적분가능하다. $O$가 $2 \times 2$ [[orthogonal-matrix|직교행렬]]이면 적분의 변수를 $y = Oz$로 바꾸어
$$
\begin{aligned}
&W(Ox, s) \\
&\ = \int_{\mathbb{R}^2}\mathsf{K}^2_{4\pi s}(Ox - Oz)\,\omega_0(Oz)\,dz \\
&\ = W(x, s)
\end{aligned}
$$
이므로 $W$의 값은 $|x|$와 $s$만으로 정해진다. $\omega(x, t) = W(x, \nu t)$에 준비를 $I = (0, \infty)$로 쓰면 $t > 0$에 대한 말이 모두 나온다. $t = 0$까지의 연속은, $\omega$가 $\mathbb{R}^2 \times [0, \infty)$에서 [[continuous-map|연속]]이고 콤팩트 집합에서 유계이므로 열린집합 위의 매개변수 적분의 (1)에서 나온다.

**5의 증명.** $\zeta = \omega - \omega^\Gamma$로 두면 $u - u^\Gamma$의 크기는 $\frac{1}{r}\bigl|\int_0^r s\zeta\,ds\bigr|$이다. 여기서 $\zeta$는 거리 $s$에서의 값이다. [[long-time-behaviour-on-rn|긴 시간의 점근]]의 (1)을 $n = 2$, 시각 $\nu t$로 쓰면 $|\zeta| \le \alpha$, $\int_{\mathbb{R}^2}|\zeta| \le \beta$이고
$$
\alpha = \frac{D}{4\pi\nu t\sqrt{2e\nu t}}, \quad \beta = \frac{D}{\sqrt{\pi\nu t}}
$$
이다. 따라서 차이의 크기는 $\frac{\alpha r}{2}$ 이하이면서 $\frac{\beta}{2\pi r}$ 이하이다. 둘 가운데 작은 것은 두 수의 곱의 제곱근 이하이므로
$$
\begin{aligned}
|u - u^\Gamma| &\le \sqrt{\frac{\alpha\beta}{4\pi}} \\
&= \frac{D}{4\pi\nu t\,(2\pi e)^{1/4}}
\end{aligned}
$$
이다. $r = 0$이면 두 속도가 모두 $0$이다.
:::

## 예시와 반례

:::example[물속의 작은 소용돌이]
$\nu = 10^{-6}\ \mathrm{m^2/s}$인 물에서 한 점에 모여 있던 소용돌이는 $100$초 뒤에 가장 빠른 곳의 반지름이 $2s_0\sqrt{\nu t} \approx 2.24\ \mathrm{cm}$입니다. 순환이 $\Gamma = 10^{-3}\ \mathrm{m^2/s}$이면 그곳의 속도는 $0.0508\,\Gamma/\sqrt{\nu t} \approx 5.1\ \mathrm{mm/s}$입니다. 여기서 $0.0508$은 $\frac{1 - e^{-s_0^2}}{4\pi s_0}$의 값입니다.
:::

:::example[비행기가 남긴 소용돌이]
비행기 날개 끝에서는 순환이 수백 $\mathrm{m^2/s}$인 소용돌이가 떨어져 나옵니다. 공기의 $\nu = 1.5 \times 10^{-5}\ \mathrm{m^2/s}$을 쓰면 $1$분 뒤에도 가장 빠른 곳의 반지름은 $6.7\ \mathrm{cm}$뿐입니다. 점성만으로는 몇 분이 지나도 소용돌이가 사라지지 않습니다. 실제의 소용돌이는 공기가 뒤섞이거나 두 가닥이 서로 얽혀 이보다 빨리 흩어지지만, 뒤따르는 비행기가 거리를 두어야 하는 까닭은 이 셈으로도 짐작할 수 있습니다.
:::

:::example[순환이 0 인 소용돌이]
$\omega_0$의 가운데가 양수이고 그 둘레가 음수여서 $\int\omega_0 = 0$이면 (5)에 의해 $|u|$는 $1/t$의 빠르기로 줄어듭니다. $\omega_0$이 어떤 공 밖에서 $0$이므로 그 공의 밖에서는 처음 속도도 $0$입니다. 순환이 $0$이 아닌 소용돌이의 가장 빠른 속도가 $1/\sqrt{t}$로 줄어드는 것보다 빨리 사라집니다.
:::

:::counterexample[중심이 둘인 소용돌이도]
$u^\Gamma$와 그것을 옆으로 옮긴 $u^\Gamma(x - h, t)$를 더한 것($h \ne 0$)은 해의 속도가 아닙니다. 소용돌이도 $\omega^\Gamma(x, t) + \omega^\Gamma(x - h, t)$는 $\partial_t\omega = \nu\operatorname{lap}\omega$를 만족하지만, 한 소용돌이의 속도가 다른 소용돌이의 소용돌이도를 실어 나르는 항이 남습니다. 계산하면 이 항은 두 중심을 잇는 직선과 두 중심의 수직이등분선을 뺀 모든 점에서 $0$이 아닙니다. 실제로는 두 소용돌이가 서로의 둘레를 돕니다. (4)의 방사대칭이라는 조건은 이 항을 없애는 조건입니다.
:::

:::counterexample[처음 순간까지 이어지지 않는 해]
$u^\Gamma$는 $t > 0$에서 매끄럽지만 $t \to 0+$에서 가장 빠른 속도가 $1/\sqrt{t}$로 커집니다. 극한인 $\frac{\Gamma}{2\pi r^2}(-x_2, x_1)$은 원점에서 연속이 아니고, 원점 둘레의 어떤 원판에서도 에너지가 유한하지 않습니다. 그러므로 에너지가 유한한 처음 속도를 가정하는 이론에는 이 흐름이 들어가지 않습니다.
:::

## 확인 질문

:::check[램–오센 소용돌이에서 $|u^\Gamma|$가 가장 큰 원의 안에는 전체 순환의 몇 퍼센트가 들어 있는가?]
$1 - e^{-s_0^2}$이고 $s_0^2 \approx 1.256$이므로 약 $71.5\%$입니다. 시각과 점성에 따르지 않습니다.
:::

:::check[$r$를 고정하고 $t \to \infty$로 보내면 속도는 어떻게 되는가?]
$1 - e^{-z} \le z$이므로 $|u^\Gamma| \le \dfrac{|\Gamma|r}{8\pi\nu t}$이고 $0$으로 갑니다. 순환 $\Gamma$는 그대로 있지만 점점 먼 곳으로 흩어져 가까운 원 안에는 거의 남지 않습니다.
:::
