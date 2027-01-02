---
title: 한 흐름을 여러 방법으로 풀기
title_en: One Flow Problem Solved in Several Ways
aliases: [움직이기 시작하는 푸아죄유 흐름, 푸아죄유 흐름의 시작, 압력을 갑자기 걸 때의 흐름, 두 판 사이 흐름의 사인 급수, start-up of plane Poiseuille flow, starting plane Poiseuille flow, transient channel flow]
kind: proposition
field: partial-differential-equations
msc: ["35Q30", "76D05", "76M20", "35K05"]
level: grad
summary: "멈춰 있던 두 판 사이의 유체에 갑자기 압력 기울기를 걸 때의 흐름을 급수, 긴 시간의 어림, 벽 가까이의 층, 에너지, 차분법, 투영법, 안정성 이론으로 각각 본다. 방법마다 무엇이 증명되고 무엇이 어림인지를 나누고, 한 벌의 수로 계산한 값을 나란히 놓아 견준다."
requires: [incompressible-navier-stokes-equations, couette-and-poiseuille-flow, reynolds-number-and-scaling, error-function-and-step-data, maximum-principle-for-parabolic-equations, separation-on-boxes-discs-and-balls, dirichlet-heat-problem-on-a-domain, dirichlet-eigenvalues-of-a-bounded-open-set, termwise-differentiation-of-series, theta-scheme-for-the-heat-equation, convergence-of-the-theta-scheme, iterative-methods-examples, chorin-projection-method, energy-stability-of-viscous-flow, solenoidal-spaces, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§11, 멈춘 두 판 사이의 흐름과 갑자기 움직이는 판 (pp.46–47)"
    checked: original
    note: "출처는 멈춘 두 판 사이의 정상 흐름이 포물선임을 보이고, 이어서 멈춰 있던 유체 아래의 판이 갑자기 움직이는 문제를 확산 방정식으로 바꾸어 변수 하나의 함수로 푼다. 이 항목은 두 문제를 합친 것, 곧 두 판이 멈춰 있고 압력 기울기를 갑자기 거는 문제를 다룬다. 정상 흐름 w_s 는 앞의 것이고, (3)의 벽 가까이의 층은 뒤의 것과 같은 변수를 쓴다. 진술과 증명, 계산한 값은 이 사이트에서 썼다."
  - ref: bazant-unidirectional-flows
    loc: "V.A절, 식 (17) (p.8)"
    checked: original
    note: "출처는 두 판 사이를 압력이 미는 정상 흐름을 (k/2)(b² − y²) 으로 적는다. k = G/ν, b = a 로 두면 이 항목의 w_s 이다."
  - ref: rosilho-de-souza-projection-methods
    loc: "2.2절 (p.15)"
    checked: original
    note: "출처는 투영법을 중간 속도를 구한 뒤 푸아송 방정식을 풀어 발산이 0 인 벡터장으로 옮기는 두 단계로 소개하고, 벽의 조건 때문에 접선 성분의 정확도가 떨어진다고 적는다. (6)은 평행류에서 둘째 단계가 아무것도 바꾸지 않아 그런 오차가 생기지 않는 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a, \nu, G > 0$이고 $\Omega = \{x \in \mathbb{R}^2 : -a < x_2 < a\}$이다. 멈춰 있는 두 벽 사이의 유체가 시각 $0$까지 정지해 있다가, 그때부터 압력 기울기 $G$를 받는다. [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 힘은 $0$이고 [[couette-and-poiseuille-flow|쿠에트 흐름과 푸아죄유 흐름]]의 평행류 $u(x, t) = (w(x_2, t), 0)$, $p = -Gx_1$을 찾는다. 곧 $w$는 $[-a, a] \times [0, \infty)$에서 연속이고
$$
\begin{aligned}
&\partial_tw = G + \nu\,\partial_y^2w \\
&\qquad (-a < y < a,\ t > 0), \\
&w(\pm a, t) = 0, \quad w(y, 0) = 0
\end{aligned}
$$
이다. 그 항목의 (5)에 의해 이런 $w$는 정확히 하나 있다. 다음과 같이 쓴다.
$$
\begin{gathered}
w_s(y) = \frac{G}{2\nu}(a^2 - y^2), \quad w_m = \frac{Ga^2}{2\nu}, \\
\mu_l = \frac{(2l + 1)\pi}{2} \ (l \ge 0), \quad \tau = \frac{\nu t}{a^2}, \\
R = \frac{w_ma}{\nu} = \frac{Ga^3}{2\nu^2}
\end{gathered}
$$
$w_m$은 정상 흐름 $w_s$의 가장 빠른 속도이고 $R$는 그것으로 잰 [[reynolds-number-and-scaling|레이놀즈 수]]이다. 다음이 성립한다.

1. (**급수**) $[-a, a] \times [0, \infty)$에서
   $$
   \begin{aligned}
   &w(y, t) = w_s(y) \\
   &\quad - \frac{2Ga^2}{\nu}\sum_{l=0}^{\infty}\frac{(-1)^l}{\mu_l^3} \\
   &\qquad\quad \cdot \cos\frac{\mu_ly}{a}\,e^{-\mu_l^2\tau}
   \end{aligned}
   $$
   이다. 아래쪽 벽이 넓이 $1$마다 받는 마찰은
   $$
   \begin{aligned}
   &\nu\,\partial_yw(-a, t) \\
   &\quad = Ga\Bigl(1 - 2\sum_{l=0}^{\infty}\frac{e^{-\mu_l^2\tau}}{\mu_l^2}\Bigr)
   \end{aligned}
   $$
   이다.
2. (**긴 시간**) $0 \le w(y, t) \le w_s(y)$이고 $w$는 $t$에 대하여 단조증가이다. 또
   $$
   \begin{aligned}
   &\Bigl|w(y, t) - w_s(y) \\
   &\quad + \frac{32}{\pi^3}w_m\cos\frac{\pi y}{2a}\,e^{-\pi^2\tau/4}\Bigr| \\
   &\ \le \frac{2}{\pi^3}w_m\,e^{-9\pi^2\tau/4}
   \end{aligned}
   $$
   이다.
3. (**짧은 시간과 벽의 층**) $\operatorname{erfc}$는 [[error-function-and-step-data|여오차함수]]이고 $\xi \ge 0$에서
   $$
   \begin{aligned}
   \chi(\xi) &= (1 + 2\xi^2)\operatorname{erfc}\xi \\
   &\quad - \frac{2}{\sqrt{\pi}}\,\xi e^{-\xi^2}
   \end{aligned}
   $$
   이라 하자. $\chi(0) = 1$이고 $\chi$는 순감소하며 $0 < \chi(\xi) \le \operatorname{erfc}\xi \le e^{-\xi^2}$이다. $t > 0$에서 $\xi_\pm = \dfrac{a \pm y}{2\sqrt{\nu t}}$라 하면
   $$
   \begin{aligned}
   &Gt\bigl(1 - \chi(\xi_+) - \chi(\xi_-)\bigr) \\
   &\ \le w(y, t) \\
   &\ \le Gt\bigl(1 - \max\{\chi(\xi_+), \\
   &\qquad\qquad \chi(\xi_-)\}\bigr)
   \end{aligned}
   $$
   이고, $w$에서 왼쪽을 뺀 것은 $Gt\,\chi(a/\sqrt{\nu t})$ 이하이다.
4. (**단면의 에너지**) $\lVert g \rVert^2 = \int_{-a}^{a}g^2\,dy$로 쓰면
   $$
   \begin{gathered}
   \lVert w(\cdot, t) - w_s \rVert \le e^{-\pi^2\tau/4}\lVert w_s \rVert, \\
   \lVert w_s \rVert^2 = \frac{4G^2a^5}{15\nu^2}
   \end{gathered}
   $$
   이다.
5. (**차분법**) $J \ge 2$인 정수, $k > 0$, $0 \le \theta \le 1$이고 $h = 2a/J$, $y_j = -a + jh$, $r = \nu k/h^2$이라 하자. $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$으로 쓴다. $W_{j,0} = W_{0,m} = W_{J,m} = 0$이고 $1 \le j \le J - 1$, $m \ge 0$에서
   $$
   \begin{aligned}
   &W_{j,m+1} - W_{j,m} \\
   &\ = r\bigl(\theta\,\delta^2W_{j,m+1} \\
   &\qquad + (1 - \theta)\,\delta^2W_{j,m}\bigr) + kG
   \end{aligned}
   $$
   인 $W$가 정확히 하나 있다.
   - (i) $2r(1 - \theta) \le 1$이면 모든 $j$, $m$에서 $0 \le W_{j,m} \le W_{j,m+1} \le w_s(y_j)$이다.
   - (ii) $\theta = 1$이고 $\lambda_h = \dfrac{4}{h^2}\sin^2\dfrac{\pi}{2J}$이면 모든 $m$에서
     $$
     \begin{aligned}
     &\Bigl(\sum_{j=0}^{J}(w_s(y_j) - W_{j,m})^2\Bigr)^{1/2} \\
     &\ \le (1 + \nu k\lambda_h)^{-m} \\
     &\qquad \cdot \Bigl(\sum_{j=0}^{J}w_s(y_j)^2\Bigr)^{1/2}
     \end{aligned}
     $$
     이다.
6. (**시각만 나누기와 투영법**) $k > 0$이라 하자. $W^0 = 0$이고, $m \ge 0$마다 $W^{m+1} : [-a, a] \to \mathbb{R}$는 두 번 연속미분가능하며
   $$
   \begin{aligned}
   &\frac{W^{m+1} - W^m}{k} = \nu(W^{m+1})'' + G, \\
   &W^{m+1}(\pm a) = 0
   \end{aligned}
   $$
   인 $W^m$이 정확히 하나씩 있고, $m \ge 1$이면 $[-a, a]$에서
   $$
   |W^m(y) - w(y, mk)| \le \frac{2.2}{m}\,w_m
   $$
   이다. $u^m(x) = (W^m(x_2), 0)$이라 하고 압력 기울기를 힘 $(G, 0)$으로 옮겨 적자. 그러면 $\widetilde{u} = u^{m+1}$과 $\phi = 0$은 [[chorin-projection-method|코린의 투영법]]의 두 단계
   $$
   \begin{aligned}
   &\frac{\widetilde{u} - u^m}{k} + (u^m \cdot \nabla)\widetilde{u} \\
   &\quad = \nu\operatorname{lap}\widetilde{u} + (G, 0), \\
   &u^{m+1} = \widetilde{u} - k\operatorname{grad}\phi, \\
   &\operatorname{div}u^{m+1} = 0
   \end{aligned}
   $$
   을 벽의 조건 $\widetilde{u} = 0$, $u^{m+1}_2 = 0$과 함께 만족한다. 곧 평행류에서는 단계를 나누어도 오차가 더 생기지 않는다.
7. (**정상 흐름의 안정성**) $\Omega' \subseteq \Omega$가 공집합이 아닌 유계 열린집합이고, $x$에서의 값이 $(w_s(x_2), 0)$인 벡터장을 $\Omega'$으로 제한한 것을 $U$라 하자. [[energy-stability-of-viscous-flow|에너지로 재는 안정성]]의 에너지 한계 점성은 $\nu_E(U) \le \dfrac{4R}{\pi^2}\nu$이다. 따라서 $R < \dfrac{\pi^2}{4}$이면 $U$ 둘레의 모든 흔들림 $v$는, 처음의 크기가 얼마이든 그것이 정해진 구간의 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert v(t) \rVert \\
   &\ \le \exp\Bigl(-\frac{\nu t}{a^2}\Bigl(\frac{\pi^2}{4} - R\Bigr)\Bigr)\lVert v(0) \rVert
   \end{aligned}
   $$
   를 만족한다.
:::

:::english
Let $a, \nu, G > 0$ and $\Omega = \{x \in \mathbb{R}^2 : -a < x_2 < a\}$. The fluid between two fixed walls is at rest up to time $0$ and is then subject to the pressure gradient $G$. We look for the parallel flow $u(x, t) = (w(x_2, t), 0)$, $p = -Gx_1$ of the Navier–Stokes equations without force: $w$ is continuous on $[-a, a] \times [0, \infty)$ and
$$
\begin{aligned}
&\partial_tw = G + \nu\,\partial_y^2w \\
&\qquad (-a < y < a,\ t > 0), \\
&w(\pm a, t) = 0, \quad w(y, 0) = 0.
\end{aligned}
$$
There is exactly one such $w$. Write $w_s(y) = \frac{G}{2\nu}(a^2 - y^2)$, $w_m = \frac{Ga^2}{2\nu}$, $\mu_l = \frac{(2l+1)\pi}{2}$ for $l \ge 0$, $\tau = \nu t/a^2$, and $R = w_ma/\nu = \frac{Ga^3}{2\nu^2}$, the Reynolds number based on the largest speed of the steady flow. The following hold.

1. (Series) On $[-a, a] \times [0, \infty)$
   $$
   \begin{aligned}
   &w(y, t) = w_s(y) \\
   &\quad - \frac{2Ga^2}{\nu}\sum_{l=0}^{\infty}\frac{(-1)^l}{\mu_l^3} \\
   &\qquad\quad \cdot \cos\frac{\mu_ly}{a}\,e^{-\mu_l^2\tau},
   \end{aligned}
   $$
   and the friction on the lower wall per unit area is $\nu\,\partial_yw(-a, t) = Ga\bigl(1 - 2\sum_{l \ge 0}\mu_l^{-2}e^{-\mu_l^2\tau}\bigr)$.
2. (Large time) $0 \le w(y, t) \le w_s(y)$, $w$ is nondecreasing in $t$, and
   $$
   \begin{aligned}
   &\Bigl|w(y, t) - w_s(y) \\
   &\quad + \frac{32}{\pi^3}w_m\cos\frac{\pi y}{2a}\,e^{-\pi^2\tau/4}\Bigr| \\
   &\ \le \frac{2}{\pi^3}w_m\,e^{-9\pi^2\tau/4}.
   \end{aligned}
   $$
3. (Small time and the wall layers) For $\xi \ge 0$ let $\chi(\xi) = (1 + 2\xi^2)\operatorname{erfc}\xi - \frac{2}{\sqrt{\pi}}\xi e^{-\xi^2}$. Then $\chi(0) = 1$, $\chi$ is strictly decreasing and $0 < \chi(\xi) \le \operatorname{erfc}\xi \le e^{-\xi^2}$. With $\xi_\pm = \frac{a \pm y}{2\sqrt{\nu t}}$, for $t > 0$,
   $$
   \begin{aligned}
   &Gt\bigl(1 - \chi(\xi_+) - \chi(\xi_-)\bigr) \\
   &\ \le w(y, t) \\
   &\ \le Gt\bigl(1 - \max\{\chi(\xi_+), \\
   &\qquad\qquad \chi(\xi_-)\}\bigr),
   \end{aligned}
   $$
   and $w$ exceeds the left-hand side by at most $Gt\,\chi(a/\sqrt{\nu t})$.
4. (Energy on the cross-section) With $\lVert g \rVert^2 = \int_{-a}^{a}g^2\,dy$ we have $\lVert w(\cdot, t) - w_s \rVert \le e^{-\pi^2\tau/4}\lVert w_s \rVert$ and $\lVert w_s \rVert^2 = \frac{4G^2a^5}{15\nu^2}$.
5. (Finite differences) Let $J \ge 2$ be an integer, $k > 0$, $0 \le \theta \le 1$, $h = 2a/J$, $y_j = -a + jh$, $r = \nu k/h^2$, and $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$. There is exactly one $W$ with $W_{j,0} = W_{0,m} = W_{J,m} = 0$ and, for $1 \le j \le J - 1$, $m \ge 0$,
   $$
   \begin{aligned}
   &W_{j,m+1} - W_{j,m} \\
   &\ = r\bigl(\theta\,\delta^2W_{j,m+1} \\
   &\qquad + (1 - \theta)\,\delta^2W_{j,m}\bigr) + kG.
   \end{aligned}
   $$
   - (i) If $2r(1 - \theta) \le 1$, then $0 \le W_{j,m} \le W_{j,m+1} \le w_s(y_j)$ for all $j$, $m$.
   - (ii) If $\theta = 1$ and $\lambda_h = \frac{4}{h^2}\sin^2\frac{\pi}{2J}$, then for all $m$ the Euclidean norm of $(w_s(y_j) - W_{j,m})_j$ is at most $(1 + \nu k\lambda_h)^{-m}$ times that of $(w_s(y_j))_j$.
6. (Discretizing time only; the projection method) Let $k > 0$ and $W^0 = 0$. For each $m \ge 0$ there is exactly one twice continuously differentiable $W^{m+1}$ on $[-a, a]$ with
   $$
   \begin{aligned}
   &\frac{W^{m+1} - W^m}{k} = \nu(W^{m+1})'' + G, \\
   &W^{m+1}(\pm a) = 0,
   \end{aligned}
   $$
   and $|W^m(y) - w(y, mk)| \le \frac{2.2}{m}w_m$ for $m \ge 1$. Put $u^m(x) = (W^m(x_2), 0)$ and write the pressure gradient as the force $(G, 0)$. Then $\widetilde{u} = u^{m+1}$ and $\phi = 0$ satisfy the two steps of Chorin's projection method
   $$
   \begin{aligned}
   &\frac{\widetilde{u} - u^m}{k} + (u^m \cdot \nabla)\widetilde{u} \\
   &\quad = \nu\operatorname{lap}\widetilde{u} + (G, 0), \\
   &u^{m+1} = \widetilde{u} - k\operatorname{grad}\phi, \\
   &\operatorname{div}u^{m+1} = 0
   \end{aligned}
   $$
   together with the wall conditions $\widetilde{u} = 0$ and $u^{m+1}_2 = 0$. For parallel flows the splitting adds no error.
7. (Stability of the steady flow) Let $\Omega' \subseteq \Omega$ be a nonempty bounded open set and let $U$ be the restriction of $(w_s(x_2), 0)$ to $\Omega'$. Its energy-critical viscosity satisfies $\nu_E(U) \le \frac{4R}{\pi^2}\nu$. Hence if $R < \frac{\pi^2}{4}$, every perturbation $v$ of $U$, whatever its initial size, satisfies for all $t$ in its interval of definition
   $$
   \begin{aligned}
   &\lVert v(t) \rVert \\
   &\ \le \exp\Bigl(-\frac{\nu t}{a^2}\Bigl(\frac{\pi^2}{4} - R\Bigr)\Bigr)\lVert v(0) \rVert.
   \end{aligned}
   $$
:::

## 직관

압력을 걸면 벽에서 먼 유체는 벽이 있는 줄 모르고 $G$의 가속도로 똑같이 빨라집니다. 벽에 닿은 유체는 움직이지 못합니다. 그 소식이 벽에서 안쪽으로 퍼지는데, 퍼진 거리는 $\sqrt{\nu t}$쯤입니다. 두 벽의 소식이 가운데에서 만나는 $t \approx a^2/\nu$ 무렵부터는 마찰이 압력을 따라잡기 시작하고, 마침내 둘이 비기면 포물선이 됩니다.

같은 이야기를 일곱 가지로 적은 것이 위의 진술입니다. 저마다 잘하는 일이 다릅니다.

| 방법 | 알려 주는 것 | 알려 주지 않는 것 |
|---|---|---|
| (1) 급수 | 모든 시각과 자리의 정확한 값, 벽의 마찰 | 짧은 시각에는 항이 많이 필요하고 벽의 층이 눈에 보이지 않는다 |
| (2) 첫 항 | 정상 흐름에 다가가는 빠르기와 모양 | $\tau$가 작을 때의 값 |
| (3) 벽의 층 | 처음의 모양과 층의 두께 | $\tau$가 $1$보다 클 때의 값 |
| (4) 에너지 | 해를 구하지 않고도 얻는 줄어드는 비율 | 어느 자리의 값인지 |
| (5) 차분법 | 어느 단면, 어느 힘에도 쓸 수 있는 계산 | 계산한 값이 참값에서 얼마나 떨어졌는지 |
| (6) 투영법 | 압력과 속도를 나누어 푸는 일반의 계산이 여기서는 정확히 맞물린다는 것 | 평행하지 않은 흐름에서의 오차 |
| (7) 안정성 | 평행하지 않은 흔들림까지 사라지는 조건 | $R$가 $\pi^2/4$보다 클 때 |

앞의 여섯은 평행류만 봅니다. 평행류라는 가정을 넣는 순간 비선형항이 사라지기 때문에 모두 선형 문제의 방법입니다. 비선형 방정식의 문제는 (7)에만 남아 있습니다. 평행하지 않은 흔들림이 섞였을 때에도 이 포물선이 남는가 하는 물음이고, 답에는 레이놀즈 수가 들어갑니다.

이 강의의 일반 정리를 그대로 옮겨 쓸 수 없다는 것도 눈여겨볼 만합니다. 끝없이 긴 띠는 유계 영역이 아니고, 평행류의 에너지는 띠 전체에서 재면 무한합니다. 그래서 에너지는 단면에서 재고, 안정성은 띠에 든 유계 영역에서 말합니다. 코린의 투영법의 안정성과 오차의 정리는 주기 상자의 것이므로 (6)은 직접 확인했습니다.

## 증명

:::idea
정상 흐름을 빼면 열방정식의 디리클레 문제가 남는다. 급수에서 긴 시간의 어림과 에너지를 읽고, 짧은 시간에는 벽 하나짜리 정확한 해를 최대 원리로 견준다. 차분법과 시각만 나눈 방법도 정상 흐름을 빼면 모두 같은 고유함수로 나뉜다.
:::

:::hint[1단계: 계수]
$\int_0^{\ell_1} z(\ell_1 - z)\sin\frac{\pi nz}{\ell_1}\,dz = \frac{2\ell_1^3(1 - \cos n\pi)}{n^3\pi^3}$입니다.
:::

:::hint[2단계: 벽의 층]
$\chi'(\xi) = 4\xi\operatorname{erfc}\xi - \frac{4}{\sqrt\pi}e^{-\xi^2}$이고 $\chi'' = 4\operatorname{erfc}$입니다. $t\,\chi\bigl(\frac{z}{2\sqrt{\nu t}}\bigr)$가 어떤 방정식을 만족하는지 보세요.
:::

:::hint[3단계: 시각만 나눈 오차]
$x \ge 0$에서 $(1 + x)^{-m}$과 $e^{-mx}$의 차를 $x - \log(1 + x) \le \frac{x^2}{2}$으로 누르세요.
:::

:::proof
$q = w_s - w$로 둔다. $w_s$는 $G + \nu w_s'' = 0$을 만족하므로 $q$는 $[-a, a] \times [0, \infty)$에서 연속이고 $\partial_tq = \nu\,\partial_y^2q$, $q(\pm a, t) = 0$, $q(y, 0) = w_s(y)$이다.

**1의 증명.** $q(y, t) = g(y + a, \nu t)$로 쓰면 $g$는 구간 $(0, 2a)$에서 처음 값이 $\frac{G}{2\nu}z(2a - z)$인 열흐름이다. [[separation-on-boxes-discs-and-balls|상자, 원판, 공에서 나누어 풀기]]의 (2)를 $n = 1$로 쓴다. 부분적분을 두 번 하면 $n$번째 계수는
$$
\begin{aligned}
&\frac{2}{2a}\cdot\frac{G}{2\nu}\cdot\frac{2(2a)^3(1 - \cos n\pi)}{n^3\pi^3} \\
&\quad = \frac{8Ga^2(1 - \cos n\pi)}{\nu n^3\pi^3}
\end{aligned}
$$
이다. $n$이 짝수이면 $0$이고 $n = 2l + 1$이면 $n\pi = 2\mu_l$이므로 $\frac{2Ga^2}{\nu\mu_l^3}$이다. 또 $\sin\frac{n\pi(y + a)}{2a} = \sin\bigl(\frac{\mu_ly}{a} + \mu_l\bigr) = (-1)^l\cos\frac{\mu_ly}{a}$이고 지수는 $-\frac{n^2\pi^2\nu t}{4a^2} = -\mu_l^2\tau$이다. 그래서 $t > 0$에서
$$
\begin{aligned}
q(y, t) &= \frac{2Ga^2}{\nu}\sum_{l=0}^{\infty}\frac{(-1)^l}{\mu_l^3} \\
&\qquad \cdot \cos\frac{\mu_ly}{a}\,e^{-\mu_l^2\tau} \quad (\star)
\end{aligned}
$$
이다. 항의 크기가 $t$와 $y$에 관계없이 $\mu_l^{-3}$의 상수배 이하이므로 오른쪽은 $t \ge 0$에서 고르게 수렴하는 연속함수이고, $q$도 연속이므로 $t = 0$에서도 등식이 성립한다. $(\star)$의 각 항을 $y$로 미분한 급수도 항의 크기가 $\mu_l^{-2}$의 상수배 이하이므로 고르게 수렴하고, [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]에 의해 항마다 미분할 수 있다. $\sin(-\mu_l) = -(-1)^l$이므로
$$
\begin{aligned}
&\nu\,\partial_yq(-a, t) \\
&\ = -2Ga\sum_{l=0}^{\infty}\frac{(-1)^l}{\mu_l^2}\sin(-\mu_l)\,e^{-\mu_l^2\tau} \\
&\ = 2Ga\sum_{l=0}^{\infty}\frac{e^{-\mu_l^2\tau}}{\mu_l^2}
\end{aligned}
$$
이고 $\nu w_s'(-a) = Ga$이다. 아래쪽 벽의 마찰이 $\nu\,\partial_yw(-a, t)$라는 것은 쿠에트 흐름과 푸아죄유 흐름의 (3)의 계산과 같다.

**2의 증명.** [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)을 쓴다. $\partial_tw - \nu\,\partial_y^2w = G \ge 0$이고 처음 시각과 벽에서 $w = 0$이므로 $w \ge 0$이다. $q$는 힘이 없는 방정식을 만족하고 처음 시각과 벽에서 $0$ 이상이므로 $q \ge 0$이다. $s \ge 0$이면 $w(y, t + s) - w(y, t)$는 힘이 없는 방정식을 만족하고 벽에서 $0$, $t = 0$에서 $w(y, s) \ge 0$이므로 $0$ 이상이다.

$(\star)$의 첫 항은 $\frac{2Ga^2}{\nu}\cdot\frac{8}{\pi^3} = \frac{32}{\pi^3}w_m$을 계수로 갖는다. $l \ge 1$인 항의 합은 크기가
$$
\frac{32}{\pi^3}w_m\,e^{-9\pi^2\tau/4}\sum_{l=1}^{\infty}\frac{1}{(2l + 1)^3}
$$
이하이다. $n \ge 2$이면
$$
\begin{aligned}
&\frac{1}{4(n - 1)^2} - \frac{1}{4(n + 1)^2} \\
&\quad = \frac{n}{(n^2 - 1)^2} > \frac{1}{n^3}
\end{aligned}
$$
이고, $n = 3, 5, 7, \dots$에서 왼쪽을 더하면 차례로 지워져 $\frac{1}{16}$이 된다. 그래서 합은 $\frac{1}{16}$ 이하이다.

**3의 증명.** 여오차함수의 도함수로 계산하면 $\chi'(\xi) = 4\xi\operatorname{erfc}\xi - \frac{4}{\sqrt\pi}e^{-\xi^2}$, $\chi''(\xi) = 4\operatorname{erfc}\xi$이다. 오차함수와 계단 자료의 (2)에 의해 $\xi > 0$에서 $\xi\operatorname{erfc}\xi < \frac{1}{\sqrt\pi}e^{-\xi^2}$이므로 $\chi' < 0$이고, $2\xi^2\operatorname{erfc}\xi \le \frac{2}{\sqrt\pi}\xi e^{-\xi^2}$이므로 $\chi \le \operatorname{erfc}$이다. $\operatorname{erfc}\xi \le e^{-\xi^2}$도 같은 곳의 것이다. $\xi \to \infty$이면 $\chi(\xi) \to 0$이고 $\chi$가 순감소하므로 $\chi > 0$이다.

$z > 0$, $t > 0$에서 $V(z, t) = t\,\chi(\xi)$, $\xi = \frac{z}{2\sqrt{\nu t}}$라 하자. $\partial_t\xi = -\frac{\xi}{2t}$이므로
$$
\begin{aligned}
\partial_tV &= \chi(\xi) - \tfrac12\xi\chi'(\xi) = \operatorname{erfc}\xi, \\
\nu\,\partial_z^2V &= \tfrac14\chi''(\xi) = \operatorname{erfc}\xi
\end{aligned}
$$
이다. 곧 $V$는 $\partial_tV = \nu\,\partial_z^2V$를 만족한다. $0 \le V \le t$이므로 $t = 0$에서 $0$으로 두면 $z \ge 0$, $t \ge 0$에서 연속이고 $V(0, t) = t$이다. 따라서
$$
\begin{aligned}
B_\pm(y, t) &= Gt\bigl(1 - \chi(\xi_\pm)\bigr), \\
S(y, t) &= Gt\bigl(1 - \chi(\xi_+) - \chi(\xi_-)\bigr)
\end{aligned}
$$
는 모두 $w$와 같은 방정식 $\partial_tv = G + \nu\,\partial_y^2v$를 만족하고 $t = 0$에서 $0$이다. 벽에서 $B_\pm \ge 0 = w$이고, $y = \pm a$에서 $\chi(\xi_\mp) = \chi(0) = 1$이므로 $S = -Gt\,\chi\bigl(\frac{a}{\sqrt{\nu t}}\bigr) \le 0 = w$이다. 최대 원리의 (3)에 의해 $S \le w \le B_\pm$이다. $T > 0$이라 하자. $w - S$는 힘이 없는 방정식을 만족하고 $t = 0$에서 $0$이며, 벽에서는 $Gt\,\chi\bigl(\frac{a}{\sqrt{\nu t}}\bigr)$이다. $\chi$가 순감소하므로 이것은 $t$에 대하여 증가한다. 그러므로 $0 \le t \le T$에서 $w - S \le GT\,\chi\bigl(\frac{a}{\sqrt{\nu T}}\bigr)$이고, $t = T$로 두면 된다.

**4의 증명.** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)에 의해 $(0, 2a)$의 첫째 디리클레 고윳값은 $\frac{\pi^2}{4a^2}$이다. [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)에서 $g$는 정규직교 기저로 펼쳐지고, 시각 $t$에는 $k$번째 계수에 $e^{-\lambda_k\nu t}$이 곱해지며 이것은 $e^{-\pi^2\tau/4}$ 이하이다. 계수의 제곱의 합이 노름의 제곱이므로 첫 부등식을 얻는다. 둘째 식은
$$
\begin{aligned}
&\frac{G^2}{4\nu^2}\int_{-a}^{a}(a^2 - y^2)^2\,dy \\
&\quad = \frac{G^2}{4\nu^2}\cdot\frac{16a^5}{15}
\end{aligned}
$$
이다.

**5의 증명.** [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]은 구간 $[0, \pi]$의 것이다. 거기의 간격을 $\pi/J$, 시각의 간격을 $r\pi^2/J^2$으로 잡으면 격자비가 $r$이고, 열원을 $kGJ^2/(r\pi^2)$인 상수로, 처음 값을 $0$으로 두면 적은 식이 된다. 그 항목의 (1)에 의해 값은 정확히 하나 있다. $w_s$는 이차식이므로 $\delta^2w_s(y_j) = h^2w_s''= -\frac{Gh^2}{\nu}$이고 $r\,\delta^2w_s(y_j) = -kG$이다. 따라서 $D_{j,m} = w_s(y_j) - W_{j,m}$은 열원이 없는 θ-방법의 값이고, $W_{j,m+1} - W_{j,m}$도 그렇다.

(i) $m = 0$에서 $1$로 가는 걸음에서 $W_{j,1} = r\theta\,\delta^2W_{j,1} + kG$이다. $W_{\cdot,1}$의 최솟값을 안쪽의 $j$에서 얻으면 $\delta^2W_{j,1} \ge 0$이므로 $W_{j,1} \ge kG > 0$이고, 끝에서 얻으면 $0$이다. 그래서 $W_{\cdot,1} \ge 0$이다. $2r(1 - \theta) \le 1$이므로 θ-방법의 (2)의 (ii)에 의해 열원이 없는 값은 처음 시각과 끝에서 $0$ 이상이면 언제나 $0$ 이상이다. 이것을 $D$와 $W_{j,m+1} - W_{j,m}$에 쓴다.

(ii) $\theta = 1$이면 $J - 1$차원 벡터로 $D_{(m+1)} = (I + rA)^{-1}D_{(m)}$이고 $A$는 [[iterative-methods-examples|이산 라플라스 행렬]]이다. $A$는 대칭이고 고윳값은 $4\sin^2\frac{\pi i}{2J}$($1 \le i \le J - 1$)이므로 가장 작은 것은 $4\sin^2\frac{\pi}{2J} = h^2\lambda_h$이다. 대칭행렬 $(I + rA)^{-1}$의 고윳값은 모두 양수이고 $(1 + rh^2\lambda_h)^{-1} = (1 + \nu k\lambda_h)^{-1}$ 이하이므로 걸음마다 노름이 이 비로 준다. 끝의 두 값은 $0$이다.

**6의 증명.** 하나뿐인 것을 먼저 본다. 두 답의 차 $z$는 $z = \nu kz''$, $z(\pm a) = 0$을 만족한다. $z$가 안쪽에서 양수인 최댓값을 가지면 거기서 $z'' \le 0$이므로 $z \le 0$이 되어 어긋난다. $-z$도 같으므로 $z = 0$이다. 이제
$$
\begin{aligned}
&D^m(y) = \frac{2Ga^2}{\nu}\sum_{l=0}^{\infty}\frac{(-1)^l}{\mu_l^3} \\
&\qquad \cdot \cos\frac{\mu_ly}{a}\Bigl(1 + \frac{\nu k\mu_l^2}{a^2}\Bigr)^{-m}
\end{aligned}
$$
으로 둔다. $(\star)$에 의해 $D^0 = w_s$이다. $m \ge 1$이면 두 번 미분한 급수의 항의 크기가 $\mu_l^{-3}$의 상수배 이하이므로 $D^m$은 두 번 연속미분가능하고 항마다 미분할 수 있으며, $D^{m+1} - \nu k(D^{m+1})'' = D^m$이고 $D^m(\pm a) = 0$이다. $W^m = w_s - D^m$으로 두면 $w_s'' = -G/\nu$이므로 적은 방정식이 성립한다.

$x \ge 0$이라 하자. $0 \le x - \log(1 + x) \le \frac{x^2}{2}$이고 $1 - e^{-s} \le s$이므로
$$
\begin{aligned}
0 &\le (1 + x)^{-m} - e^{-mx} \\
&= (1 + x)^{-m}\bigl(1 - e^{-m(x - \log(1 + x))}\bigr) \\
&\le \frac{mx^2}{2(1 + x)^m}
\end{aligned}
$$
이다. $m \ge 2$이면 $(1 + x)^m \ge \frac{m(m - 1)}{2}x^2$이므로 오른쪽은 $\frac{1}{m - 1} \le \frac{2}{m}$ 이하이다. $m = 1$이면 가운데 식이 $1$ 이하이다. 어느 경우에나 차는 $\frac{2}{m}$ 이하이다. $x = \nu k\mu_l^2/a^2$으로 두면 $mx = \mu_l^2\tau$($t = mk$)이므로
$$
\begin{aligned}
&|W^m(y) - w(y, mk)| \\
&\ \le 4w_m\cdot\frac{2}{m}\sum_{l=0}^{\infty}\frac{1}{\mu_l^3} \\
&\ \le \frac{8w_m}{m}\cdot\frac{8}{\pi^3}\cdot\frac{17}{16} = \frac{68}{\pi^3}\cdot\frac{w_m}{m}
\end{aligned}
$$
이다. 2의 증명의 합을 썼다. $\pi^3 > 31$이므로 $\frac{68}{\pi^3} < 2.2$이다.

투영법의 두 단계를 본다. $\widetilde{u} = (W^{m+1}(x_2), 0)$은 $x_1$에 따르지 않고 $u^m$의 둘째 성분이 $0$이므로 $(u^m \cdot \nabla)\widetilde{u} = W^m\,\partial_1\widetilde{u} = 0$이다. 첫째 식의 첫 성분은 $W^{m+1}$의 방정식이고 둘째 성분은 $0 = 0$이다. $\operatorname{div}\widetilde{u} = 0$이고 벽에서 둘째 성분이 $0$이므로 $\phi = 0$으로 둘째 단계가 성립한다.

**7의 증명.** $U$는 $\Omega'$에서 연속미분가능하고 발산이 $0$이며 $U$와 그 편도함수가 유계이므로 안정성 항목의 가정을 만족한다. $e(U)$의 대각이 아닌 성분은 $\frac12w_s'(x_2)$, 대각 성분은 $0$이고 $|w_s'| \le \frac{Ga}{\nu}$이므로 모든 $\xi \in \mathbb{R}^2$에서
$$
-\langle e(U)\xi, \xi \rangle = -w_s'\xi_1\xi_2 \le \frac{Ga}{2\nu}|\xi|^2
$$
이다. 그 항목의 (2)의 (i)에서 $\Lambda \le \frac{Ga}{2\nu}$이고 $\Omega'$이 너비 $2a$인 띠에 드므로
$$
\begin{aligned}
\nu_E(U) &\le \frac{Ga}{2\nu}\cdot\frac{4a^2}{\pi^2} \\
&= \frac{2Ga^3}{\pi^2\nu} = \frac{4R}{\pi^2}\nu
\end{aligned}
$$
이다. $R < \frac{\pi^2}{4}$이면 $\nu > \nu_E(U)$이고, 그 항목의 (3)의 (ii)에 의해 모든 흔들림이 $e^{-(\nu - \nu_E(U))\lambda_1t}$의 비율로 준다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)을 성분마다 쓰면 $V(\Omega')$의 $\lambda_1$([[solenoidal-spaces|발산이 없는 벡터장의 공간]]의 (2))은 $\frac{\pi^2}{4a^2}$ 이상이므로 $(\nu - \nu_E(U))\lambda_1 \ge \frac{\nu}{a^2}\bigl(\frac{\pi^2}{4} - R\bigr)$이다.
:::

## 예시와 반례

:::example[한 벌의 수로 견주기]
$a = 1$, $\nu = \frac12$, $G = 1$로 둡시다. $w_s = 1 - y^2$, $w_m = 1$, $R = 2$, $\tau = \frac{t}{2}$입니다. 가운데 $y = 0$과 벽 가까이 $y = -0.8$의 속도를 적습니다. 급수는 (1)을 $20000$항까지 더한 것, 첫 항은 (2)의 어림, 벽의 층은 (3)의 아래쪽 한계입니다. 차분법은 $J = 20$, $k = 0.05$로 $r = 2.5$이고, 투영법은 (6)의 $W^m$을 같은 $k$로 급수로 셈한 것입니다.

| $y$, $t$ | 급수 | 첫 항 | 벽의 층 | 차분 $\theta = 1$ | 차분 $\theta = \frac12$ | 투영법 |
|---|---|---|---|---|---|---|
| $0$, $0.1$ | $0.09996$ | $0.08773$ | $0.09996$ | $0.09901$ | $0.09983$ | $0.09908$ |
| $-0.8$, $0.1$ | $0.06752$ | $0.07809$ | $0.06752$ | $0.06251$ | $0.06793$ | $0.06284$ |
| $0$, $0.5$ | $0.44321$ | $0.44306$ | $0.44321$ | $0.43261$ | $0.44261$ | $0.43325$ |
| $-0.8$, $0.5$ | $0.18778$ | $0.18790$ | $0.18764$ | $0.18411$ | $0.18760$ | $0.18435$ |
| $0$, $2$ | $0.91248$ | $0.91248$ | $0.88056$ | $0.90539$ | $0.91210$ | $0.90584$ |
| $-0.8$, $2$ | $0.33295$ | $0.33295$ | $0.25220$ | $0.33076$ | $0.33284$ | $0.33090$ |

첫 항과 벽의 층은 서로의 빈 곳을 메웁니다. $t = 0.1$에서는 벽의 층이 다섯 자리까지 맞고, $t = 2$에서는 첫 항이 그렇습니다. $t = 0.5$에서는 둘 다 세 자리까지 맞습니다. 이것은 우연이 아니라 (2)와 (3)의 오차의 한계가 말해 주는 일입니다. $t = 0.5$에서 두 한계는 차례로 $0.00026$과 $0.00039$보다 작습니다.

$\theta = 1$인 차분법과 투영법의 값은 둘째 자리나 셋째 자리에서 어긋나고, $\theta = \frac12$의 값은 여섯 줄 모두에서 더 가깝습니다. $\theta = 1$과 투영법의 차이는 자리를 나눈 오차이고, 투영법과 급수의 차이는 시각을 나눈 오차입니다. 여기서는 뒤의 것이 훨씬 큽니다. $t = 0.5$에서 $y$에 대한 투영법의 가장 큰 오차는 $k = 0.05, 0.025, 0.0125$에서 $0.0100$, $0.0051$, $0.0026$으로, $k$를 반으로 줄이면 거의 반이 됩니다. (6)이 증명하는 상한은 $2.2k/t$이므로 이 셋에서 $0.22$, $0.11$, $0.055$입니다. 비례한다는 것은 맞게 말하지만 크기는 스무 배쯤 넉넉합니다.
:::

:::example[벽의 마찰과 걸리는 시간]
같은 수에서 (1)의 마찰을 셈하면 $t = 0.1, 0.5, 2$에서 $0.2523$, $0.5622$, $0.9313$이고 정상 흐름의 값은 $1$입니다. (3)의 아래쪽 한계에서 아래쪽 벽의 층만 남겨 미분하면 $2G\sqrt{\nu t/\pi}$를 얻는데, 그 값은 차례로 $0.2523$, $0.5642$, $1.1284$입니다. 짧은 시각에는 잘 맞고 $t = 2$에서는 정상 흐름의 값보다도 큽니다. 이 식은 어림이고 (3)의 부등식이 그 오차를 재어 주지는 않습니다. 속도의 차가 작아도 미분의 차가 작다는 법은 없기 때문입니다.

가운데의 속도가 정상 흐름의 $99\%$가 되는 때는 (2)의 첫 항에서 $\frac{32}{\pi^3}e^{-\pi^2\tau/4} = 0.01$, 곧 $\tau = \frac{4}{\pi^2}\ln\frac{3200}{\pi^3} \approx 1.879$입니다. 이 시각에 버린 항은 $10^{-19}$보다 작습니다. $a = 1$ mm, $\nu = 10^{-6}$ m²/s인 물이면 약 $1.9$초입니다.
:::

:::counterexample[양함수로 큰 걸음을 내디디면]
같은 수에서 $\theta = 0$, $J = 20$이면 (5)의 (i)의 조건은 $k \le \frac{h^2}{2\nu} = 0.01$입니다. $k = 0.01$이면 $t = 2$에서 가운데의 값은 $0.9134$로 얌전합니다. $k = 0.0125$로 조금만 늘리면 같은 시각에 계산한 값이 $10^{23}$을 넘습니다. 참해는 $1$을 넘지 않습니다. $\theta = \frac12$과 $k = 0.05$에서는 $2r(1 - \theta) = 2.5$이므로 (i)의 조건이 깨지지만 표의 값은 좋습니다. 조건은 충분조건이고, 이 경우 값이 순서를 지킨다는 보장이 없을 뿐입니다.
:::

:::counterexample[처음 순간의 모서리]
[[convergence-of-the-theta-scheme|θ-방법의 수렴]]의 오차 정리는 이 문제에 처음 시각부터 쓸 수 없습니다. 그 가정이 성립하여 $\partial_t^2w$의 크기가 $M_2$ 이하라고 해 봅시다. (3)에 의해 안쪽의 $y$마다 $t \to 0$일 때 $w(y, t)/t \to G$이므로 $\partial_tw(y, 0) = G$이고, $|\partial_tw(y, t) - G| \le M_2t$입니다. $t > 0$을 정하고 $y \to -a$로 보내면 (1)의 급수에서 $\partial_tw(y, t) \to 0$이므로 $G \le M_2t$입니다. $t$가 작으면 거짓입니다. 벽의 유체는 멈춰 있고 바로 옆의 유체는 $G$로 빨라지기 시작한다는 것이 모서리에서 어긋납니다. 그래도 (5)와 (6)은 이런 매끄러움을 쓰지 않으므로 그대로 성립합니다.
:::

:::counterexample[압력을 말하지 않으면 문제가 아니다]
처음에 멈춰 있고 벽에 달라붙는다는 조건만으로는 흐름이 정해지지 않습니다. 상수인 압력 기울기를 아무것이나 걸면 그때마다 평행류가 하나씩 나옵니다. $G = 0$이면 유체는 계속 멈춰 있습니다. 끝없이 긴 띠에서는 압력 기울기나 유량을 자료로 주어야 합니다. 유계 영역에서 벽의 속도만으로 흐름이 정해지는 것과 다른 점입니다.
:::

## 확인 질문

:::check[ν 를 반으로 줄이고 a 와 G 는 그대로 두면 정상 흐름의 속도, 레이놀즈 수, 정상 흐름에 이르는 시간은 어떻게 됩니까? 본문의 수에서 시작하면 안정성의 보장은 남습니까?]
$w_m = \frac{Ga^2}{2\nu}$은 두 배, $R = \frac{Ga^3}{2\nu^2}$은 네 배가 되고, $\tau = \nu t/a^2$이므로 걸리는 시간은 두 배입니다. 본문의 수에서는 $R$가 $2$에서 $8$이 되어 $\frac{\pi^2}{4} \approx 2.467$을 넘습니다. (7)의 보장은 없어집니다. 그렇다고 이 흐름이 불안정하다는 말은 아닙니다.
:::

:::check[처음에 정상 흐름 w_s 로 흐르던 유체의 압력 기울기를 시각 0 에 없애면 그 뒤의 속도는 무엇입니까?]
$\partial_tv = \nu\,\partial_y^2v$이고 벽에서 $0$, 처음 값이 $w_s$인 $v$입니다. 증명의 $q$가 바로 이것이므로 $v = w_s - w$입니다. 멈추는 과정은 움직이기 시작하는 과정을 뒤집은 것이고, (4)는 이 흐름의 크기가 $e^{-\pi^2\tau/4}$의 비율로 준다는 말입니다.
:::
