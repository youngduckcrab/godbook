---
title: 도파관의 모드와 차단
title_en: Waveguide Modes and Cutoff
aliases: [도파관, 도파관의 모드, 차단 진동수, 전파하는 모드와 소멸 모드, waveguide modes, cutoff frequency, evanescent mode]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35P10", "76Q05"]
level: grad
summary: 두 평행한 벽 사이의 띠에서 헬름홀츠 방정식의 해는 모드의 합이다. 진동수가 차단 진동수보다 높은 모드만 끝없이 나아가 에너지를 나르고, 낮은 소멸 모드는 지수로 잦아든다. 차단 진동수에서는 유계인 해가 없을 수 있다.
requires: [time-harmonic-waves, energy-flux-of-time-harmonic-waves, separation-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, dispersion-relation, fourier-cosine-and-sine-series, uniqueness-of-fourier-coefficients, uniform-convergence-for-c1-periodic-functions, termwise-differentiation-of-series]
proof: full
sources:
  - ref: johnson-perfectly-matched-layers
    loc: "5절 (p.13); 6절 (pp.13–14)"
    checked: original
    note: "한 방향으로 바뀌지 않는 도파관의 밖으로 나가는 해가 단면의 함수와 나아가는 지수함수의 곱의 합으로 나뉜다는 것, 파수의 그 방향 성분이 순허수가 되면 지수로 잦아드는 해가 된다는 것을 설명으로 적는다. 정리와 증명의 꼴은 아니다. 띠에서의 진술과 증명은 모두 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[31.1]–[31.2] 식 (31.6)–(31.7) p.150, (31.11) p.151, p.152"
    checked: original
    note: "양자역학의 이차원 도선에서 파동함수를 단면의 사인함수로 펼치고 모드마다의 파수를 적으며, 파수가 허수인 모드를 닫힌 채널 또는 소멸 모드라 부르고 멀리에서 보이지 않는다고 설명한다. 부드러운 벽의 (1)과 같은 대상이고, 출처는 설명으로 적는다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "3.1절 식 (34)–(37) p.21"
    checked: original
    note: "양 벽에서 0 인 띠의 슈뢰딩거 방정식을 단면의 고유함수로 펼쳐 모드마다 일차원 방정식을 얻는다. (1)의 나누기와 같은 방법이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $2$이다. $H > 0$이고 $W = (0, H) \times \mathbb{R}$, $W_+ = (0, H) \times (0, \infty)$의 점을 $(y, x)$로 쓴다. $y$는 두 벽 사이의 위치, $x$는 관을 따라 잰 위치이다. 압력의 [[time-harmonic-waves|복소 진폭]] $u$를 생각하며 $k = \sigma/c > 0$이다. 벽 $y = 0$, $y = H$에서 $u = 0$인 것을 **부드러운 벽**, $\partial_yu = 0$인 것을 **단단한 벽**이라 한다. 단단한 벽을 말하지 않으면 벽은 부드럽다.

$0$ 이상인 정수 $m$마다 $\mu_m = \frac{m\pi}{H}$이고
$$
\beta_m =
\begin{cases}
\sqrt{k^2 - \mu_m^2} & (k \ge \mu_m), \\
i\sqrt{\mu_m^2 - k^2} & (k < \mu_m)
\end{cases}
$$
이라 한다. $k > \mu_m$이면 $m$번째 모드가 **전파한다**고 하고, $k < \mu_m$이면 **소멸 모드**(evanescent mode)라 한다. $\sigma_m = c\mu_m$을 $m$번째 모드의 **차단 진동수**(cutoff frequency)라 한다.

$u : [0, H] \times (0, \infty) \to \mathbb{C}$가 **관의 해**라는 것은 $u$가 유계이고 연속이며 두 벽에서 $0$이고, $W_+$에서 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$이라는 뜻이다.

다음이 성립한다. $m$은 (4)의 (ii)가 아니면 자연수이다.

1. (**모드로 나누기**) 관의 해 $u$마다 복소수 $\alpha_m$($m \ge 1$)과, $k > \mu_m$인 $m$마다 복소수 $\alpha_m'$이 꼭 하나씩 있어
   $$
   \begin{aligned}
   &u(y, x) = \sum_{m=1}^\infty \sin(\mu_my)\,\alpha_me^{i\beta_mx} \\
   &\quad + \sum_{\mu_m < k}\sin(\mu_my)\,\alpha_m'e^{-i\beta_mx}
   \end{aligned}
   $$
   이다. 둘째 합은 유한합이다. $k \le \mu_m$이면 $|\alpha_m| \le 2\sup|u|$이고, 첫째 급수는 모든 $\delta > 0$에서 $x \ge \delta$인 점들에서 고르게 수렴한다.
2. (**내보내는 해**) (1)에서 모든 $\alpha_m' = 0$인 관의 해를 **내보내는 해**라 한다. $g : [0, H] \to \mathbb{C}$가 두 번 연속미분가능하고 $g(0) = g(H) = 0$이면, $[0, H] \times [0, \infty)$까지 연속으로 늘어나고 $u(y, 0) = g(y)$인 내보내는 해는 정확히 하나이고, $g_m = \frac2H\int_0^H g(s)\sin(\mu_ms)\,ds$로 쓸 때
   $$
   u(y, x) = \sum_{m=1}^\infty g_m\sin(\mu_my)e^{i\beta_mx}
   $$
   이다.
3. (**에너지를 나르는 것은 전파하는 모드뿐이다**) 매질의 밀도를 $\rho_0$이라 하고 $\operatorname{Flx}_u = (2\sigma\rho_0)^{-1}\operatorname{Im}(\overline{u}\operatorname{grad} u)$를 [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]의 평균 에너지 흐름이라 하자. (1)의 $u$와 모든 $x > 0$에서, 단면을 $x$가 커지는 쪽으로 지나는 흐름은
   $$
   \begin{aligned}
   &\int_0^H F_x(y, x)\,dy \\
   &= \frac{H}{4\sigma\rho_0}\sum_{\mu_m < k}\beta_m\bigl(|\alpha_m|^2 - |\alpha_m'|^2\bigr)
   \end{aligned}
   $$
   이다. $F_x$는 $\operatorname{Flx}_u$의 $x$-성분이다.
4. (**차단과 속도**)
   - (i) $m$번째 모드가 전파하는 것은 정확히 $\sigma > \sigma_m$일 때이다. 그때 $\sin(\mu_my)e^{i(\beta_mx - \sigma t)}$의 $x$방향의 [[dispersion-relation|위상속도와 군속도]]는
     $$
     \frac{\sigma}{\beta_m} > c, \quad \frac{d\sigma}{d\beta_m} = \frac{c^2\beta_m}{\sigma} < c
     $$
     이고 둘의 곱은 $c^2$이다. $\sigma \le \sigma_1$이면 전파하는 모드가 없다.
   - (ii) (단단한 벽) $0$ 이상인 모든 정수 $m$에서 $\cos(\mu_my)e^{\pm i\beta_mx}$는 $W$에서 방정식의 해이고 벽에서 $\partial_yu = 0$이다. $m = 0$이면 $e^{\pm ikx}$이고 모든 진동수에서 전파한다.
5. (**차단 진동수의 원천**) $\rho : \mathbb{R} \to \mathbb{R}$가 연속이고 어떤 유계 구간 밖에서 $0$이며 $\rho \ge 0$, $\rho \ne 0$이라 하자. 자연수 $m$을 고정하고, $W$에서 $-\operatorname{lap} u - k^2u = \sin(\mu_my)\rho(x)$인 $u$ 가운데 $[0, H] \times \mathbb{R}$에서 연속이고 $W$에서 두 번 연속미분가능하며 벽에서 $0$인 것을 찾는다.
   - (i) $k \ne \mu_m$이면 유계인 해
     $$
     \begin{aligned}
     &\frac{i}{2\beta_m}\sin(\mu_my) \\
     &\quad \cdot \int_{-\infty}^\infty e^{i\beta_m|x - s|}\rho(s)\,ds
     \end{aligned}
     $$
     가 있다.
   - (ii) $k = \mu_m$이면 유계인 해가 없다.
:::

:::english
The space dimension is $2$. Let $H > 0$, write points of $W = (0, H) \times \mathbb{R}$ and $W_+ = (0, H) \times (0, \infty)$ as $(y, x)$, and let $u$ be the complex amplitude of the pressure, $k = \sigma/c > 0$. Walls $y = 0$, $y = H$ are **soft** if $u = 0$ and **hard** if $\partial_yu = 0$ there. Walls are soft unless stated otherwise. For integers $m \ge 0$ let $\mu_m = m\pi/H$, and let $\beta_m = \sqrt{k^2 - \mu_m^2}$ for $k \ge \mu_m$ and $\beta_m = i\sqrt{\mu_m^2 - k^2}$ for $k < \mu_m$. The $m$-th mode **propagates** if $k > \mu_m$ and is **evanescent** if $k < \mu_m$. Its **cutoff frequency** is $\sigma_m = c\mu_m$. A **solution in the duct** is a bounded continuous $u : [0, H] \times (0, \infty) \to \mathbb{C}$, zero on the walls, twice continuously differentiable in $W_+$ with $\operatorname{lap} u + k^2u = 0$.

Here $m$ is a natural number, except in (4)(ii).

1. (**Modes**) For every solution in the duct there are unique complex $\alpha_m$ ($m \ge 1$) and $\alpha_m'$ (for $\mu_m < k$) with $u(y, x) = \sum_{m \ge 1}\sin(\mu_my)\alpha_me^{i\beta_mx} + \sum_{\mu_m < k}\sin(\mu_my)\alpha_m'e^{-i\beta_mx}$. If $k \le \mu_m$, then $|\alpha_m| \le 2\sup|u|$. The first series converges uniformly for $x \ge \delta$, for every $\delta > 0$.
2. (**Outgoing solutions**) Call a solution in the duct **outgoing** if all $\alpha_m' = 0$. If $g : [0, H] \to \mathbb{C}$ is twice continuously differentiable with $g(0) = g(H) = 0$, there is exactly one outgoing solution that extends continuously to $[0, H] \times [0, \infty)$ with $u(y, 0) = g(y)$, namely $u(y, x) = \sum_m g_m\sin(\mu_my)e^{i\beta_mx}$, $g_m = \frac2H\int_0^H g(s)\sin(\mu_ms)\,ds$.
3. (**Only propagating modes carry energy**) Let $\rho_0$ be the density of the medium and $\operatorname{Flx}_u = (2\sigma\rho_0)^{-1}\operatorname{Im}(\overline{u}\operatorname{grad} u)$ the mean energy flux. For $u$ as in (1) and every $x > 0$, the flux through the cross-section towards larger $x$ is with $F_x$ its $x$-component, $\int_0^HF_x\,dy = \frac{H}{4\sigma\rho_0}\sum_{\mu_m < k}\beta_m(|\alpha_m|^2 - |\alpha_m'|^2)$.
4. (**Cutoff and velocities**) (i) The $m$-th mode propagates exactly when $\sigma > \sigma_m$. Then the phase and group velocities of $\sin(\mu_my)e^{i(\beta_mx - \sigma t)}$ in the direction $x$ are $\sigma/\beta_m > c$ and $d\sigma/d\beta_m = c^2\beta_m/\sigma < c$, and their product is $c^2$. For $\sigma \le \sigma_1$ no mode propagates. (ii) (Hard walls) For every integer $m \ge 0$ the functions $\cos(\mu_my)e^{\pm i\beta_mx}$ solve the equation in $W$ with $\partial_yu = 0$ on the walls. For $m = 0$ they are $e^{\pm ikx}$ and propagate at every frequency.
5. (**A source at cutoff**) Let $\rho : \mathbb{R} \to \mathbb{R}$ be continuous, $0$ outside a bounded interval, $\rho \ge 0$ and $\rho \ne 0$. Fix a natural number $m$ and consider $u$ continuous on $[0, H] \times \mathbb{R}$, twice continuously differentiable in $W$, zero on the walls, with $-\operatorname{lap} u - k^2u = \sin(\mu_my)\rho(x)$ in $W$. (i) If $k \ne \mu_m$, then $\sin(\mu_my)\frac{i}{2\beta_m}\int_{-\infty}^\infty e^{i\beta_m|x - s|}\rho(s)\,ds$ is a bounded solution. (ii) If $k = \mu_m$, there is no bounded solution.
:::

## 직관

좁은 관에 낮은 소리를 넣으면 어떻게 될까요? 벽에서 압력이 $0$인 관에서는 단면의 압력이 적어도 반 물결 모양이어야 합니다. 이 모양을 유지하는 데 파수의 제곱 가운데 $\mu_m^2$이 쓰이고, 관을 따라 나아가는 데에는 $k^2 - \mu_m^2$이 남습니다. 남는 것이 없으면 소리는 나아가지 못하고 입구에서 잦아듭니다. 그래서 관마다 그보다 낮은 소리는 지나가지 못하는 진동수가 있습니다.

벽이 단단하면 단면 전체가 똑같이 눌리는 모양이 허락되고, 이 모양은 파수를 하나도 쓰지 않습니다. 그래서 아무리 낮은 소리도 지나갑니다. 환기구를 타고 낮은 소리가 잘 전해지는 까닭입니다.

전파하는 모드는 두 벽 사이를 비스듬히 튕기며 나아가는 평면파 둘을 겹친 것으로 볼 수 있습니다. 비스듬할수록 관을 따라서는 느리게 나아갑니다. 이것이 군속도 $c^2\beta_m/\sigma$입니다. 차단 진동수에 다가가면 물결은 벽과 벽 사이만 오가고 관을 따라서는 거의 나아가지 않습니다. 그때 원천이 계속 힘을 주면 떨림이 그 자리에 쌓입니다. (5)가 그것입니다.

:::figure{name="waveguide-modes-and-cutoff" alt="위에는 첫 네 모드의 단면 모양과 관을 따라간 모습이 있다. 처음 두 모드는 끝까지 물결치고 나머지 둘은 입구에서 곧 잦아든다. 아래는 파수에 따른 관 방향의 파수의 곡선으로, 모드마다 자신의 차단 파수에서 0이 되고 그 오른쪽에서는 실수, 왼쪽에서는 순허수이다."}
부드러운 벽의 처음 네 모드입니다. 왼쪽의 작은 곡선은 $\sin(\mu_my)$, 오른쪽은 $e^{i\beta_mx}$의 실수부입니다. $\frac{kH}{\pi}$가 $m$을 넘는 순간 $m$번째 모드가 소멸에서 전파로 바뀝니다. 아래 그래프의 위쪽은 실수인 $\beta_m$, 아래쪽은 순허수인 $\beta_m$의 크기입니다. 단단한 벽의 $m = 0$은 모든 진동수에서 전파하므로 원점에서 시작하는 직선입니다.
:::

## 증명

:::idea
단면에서 사인 계수를 잡으면 $x$의 상미분방정식이 된다. 유계라는 조건이 자라는 지수함수와 일차함수를 지운다. 흐름은 단면에서 사인의 직교성으로 모드마다 나뉘고, 지수함수가 실수이면 흐름이 $0$이다.
:::

:::hint[1]
$U_m'' + \beta_m^2U_m = 0$의 해 가운데 $x > 0$에서 유계인 것은 무엇인가? $\beta_m = 0$일 때도 보라.
:::

:::hint[2]
(5)의 (ii)에서 먼저 $P'' = -\rho$인 함수 $P$로 원천을 없애 보라. $\rho \ge 0$이면 $P'$의 양쪽 극한은 같을 수 있는가?
:::

:::proof
**1의 증명.** $U_m(x) = \frac2H\int_0^H u(s, x)\sin(\mu_ms)\,ds$라 하자. [[separation-for-the-helmholtz-equation|헬름홀츠 방정식의 변수분리]]의 (4)의 (i)에 의해 $(0, \infty)$에서 $U_m'' + \beta_m^2U_m = 0$이다. $M = \sup|u|$라 하면
$$
\begin{aligned}
|U_m(x)| &\le \frac{2M}{H}\int_0^H|\sin(\mu_ms)|\,ds \\
&= \frac{4M}{\pi}
\end{aligned}
$$
이므로 $U_m$은 유계이다. $k > \mu_m$이면 해는 $\alpha_me^{i\beta_mx} + \alpha_m'e^{-i\beta_mx}$이다. $k = \mu_m$이면 해는 일차함수이고 유계인 것은 상수 $\alpha_m$이다. $k < \mu_m$이면 $\kappa_m = \sqrt{\mu_m^2 - k^2}$에 대하여 $e^{\kappa_mx}$의 계수가 $0$이어야 하므로 $U_m = \alpha_me^{-\kappa_mx} = \alpha_me^{i\beta_mx}$이다. 뒤의 두 경우에 $x \to 0+$로 보내면 $|\alpha_m| \le \frac{4M}{\pi} \le 2M$이다.

$\mu_m \ge 2k$이면 $\kappa_m \ge \frac{\mu_m}{2}$이므로 $x \ge \delta$에서 첫째 급수의 항은 $2Me^{-m\pi\delta/(2H)}$ 이하이다. 이 수의 급수는 수렴하므로 첫째 급수는 $x \ge \delta$에서 고르게 수렴한다. $x$를 고정하면 오른쪽의 합은 $y$의 연속함수이고, 고른 수렴에 의해 항마다 적분하여 사인 계수가 $U_m(x)$이다. $u(\cdot, x)$도 연속이고 사인 계수가 같으며 두 함수 모두 $y = 0$, $y = H$에서 $0$이다. 길이를 $\pi$로 바꾸고 홀함수로 넓혀 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (5)와 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)을 쓰면 둘은 같다. 이런 식이 있으면 계수는 $U_m$에서 정해지므로 꼭 하나씩이다.

**2의 증명.** 변수분리의 (2)의 증명에서처럼 두 번 부분적분하면 $|g_m| \le \frac{2H}{\pi^2m^2}\int_0^H|g''|$이므로 $\sum|g_m| < \infty$이다. $x \ge 0$에서 $|e^{i\beta_mx}| \le 1$이므로 적은 급수는 $[0, H] \times [0, \infty)$에서 고르게 수렴하고 합은 연속이며 유계이다. 항은 모두 해이므로 [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (3)에 의해 합은 $W_+$에서 해이고, 벽에서 $0$이며, 내보내는 해이다. $g$를 홀함수로, 다시 주기 $2H$로 넓힌 함수는 $g(0) = g(H) = 0$이므로 연속미분가능하고, [[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]의 (1)에 의해 $u(y, 0) = g(y)$이다.

다른 내보내는 해가 같은 조건을 만족하면 (1)에서 $U_m(x) = \alpha_me^{i\beta_mx}$이고, $x \to 0+$일 때 $[0, H]$에서 $u(\cdot, x)$가 $g$로 고르게 수렴하므로 $\alpha_m = g_m$이다.

**3의 증명.** $x \ge \delta$에서 (1)의 급수를 $x$로 항마다 미분한 급수의 항은 $2M|\beta_m|e^{-\kappa_m\delta}$ 이하이고 $|\beta_m| \le \mu_m$이므로 역시 고르게 수렴하고, 그 합은 $\partial_xu$이다([[termwise-differentiation-of-series|급수의 항별 미분]]). 그러므로 $u(\cdot, x)$와 $\partial_xu(\cdot, x)$는 사인 계수가 $U_m(x)$, $U_m'(x)$이고 고르게 수렴하는 급수의 합이며, $\int_0^H\sin(\mu_my)\sin(\mu_qy)\,dy$는 $m = q$이면 $\frac H2$, 아니면 $0$이므로
$$
\int_0^H \overline{u}\,\partial_xu\,dy = \frac H2\sum_{m=1}^\infty\overline{U_m(x)}\,U_m'(x)
$$
이다. $k \le \mu_m$이면 $U_m' = -\kappa_mU_m$이고 $\overline{U_m}U_m' = -\kappa_m|U_m|^2$은 실수이다($k = \mu_m$이면 $\kappa_m = 0$). $k > \mu_m$이면
$$
\begin{aligned}
&\overline{U_m}\,U_m' \\
&= i\beta_m\bigl(\overline{\alpha_m}e^{-i\beta_mx} + \overline{\alpha_m'}e^{i\beta_mx}\bigr) \\
&\quad \cdot \bigl(\alpha_me^{i\beta_mx} - \alpha_m'e^{-i\beta_mx}\bigr) \\
&= i\beta_m\bigl(|\alpha_m|^2 - |\alpha_m'|^2 + z - \overline{z}\bigr)
\end{aligned}
$$
이고 $z = \alpha_m\overline{\alpha_m'}e^{2i\beta_mx}$이다. $z - \overline{z}$는 순허수이므로 허수부는 $\beta_m(|\alpha_m|^2 - |\alpha_m'|^2)$이다. 여기에 $(2\sigma\rho_0)^{-1}\frac H2$를 곱한다.

**4의 증명.** (i) $k > \mu_m$은 $\sigma = ck > c\mu_m = \sigma_m$과 같은 말이다. $\sigma^2 = c^2\beta_m^2 + c^2\mu_m^2$이므로 $\sigma$는 질량 항이 $c^2\mu_m^2 > 0$인 1차원 방정식의 분산 관계이고 $2\pi\xi = \beta_m$이다. [[dispersion-relation|분산 관계와 위상속도와 군속도]]의 (2)를 $\mu = c^2\mu_m^2$으로 쓰면 적은 식을 얻는다. $\sigma_m$은 $m$이 커질 때 증가하므로 $\sigma \le \sigma_1$이면 전파하는 모드가 없다.

(ii) $\partial_y\partial_y$는 $-\mu_m^2$배, $\partial_x\partial_x$는 $-\beta_m^2$배를 주고 $\mu_m^2 + \beta_m^2 = k^2$이다. $\partial_y\cos(\mu_my) = -\mu_m\sin(\mu_my)$는 두 벽에서 $0$이다.

**5의 증명.** (i) 적분을
$$
\begin{aligned}
V(x) &= \frac{i}{2\beta_m}\Bigl(e^{i\beta_mx}A(x) \\
&\qquad + e^{-i\beta_mx}B(x)\Bigr)
\end{aligned}
$$
로 쓴다. $A(x) = \int_{-\infty}^x e^{-i\beta_ms}\rho(s)\,ds$, $B(x) = \int_x^\infty e^{i\beta_ms}\rho(s)\,ds$이다. 두 번 미분하면 $V' = -\frac12(e^{i\beta_mx}A - e^{-i\beta_mx}B)$, $V'' = -\beta_m^2V - \rho$이다. 그러므로 $u = \sin(\mu_my)V(x)$는 $-\operatorname{lap} u - k^2u = \sin(\mu_my)(\mu_m^2V + \beta_m^2V + \rho - k^2V) = \sin(\mu_my)\rho$이다. $\operatorname{Im}\beta_m \ge 0$이므로 $|e^{i\beta_m|x - s|}| \le 1$이고 $|V| \le \frac{1}{2|\beta_m|}\int\rho$이다.

(ii) $k = \mu_m$이고 $u$가 유계인 해라 하자. $P(x) = -\int_0^x(x - s)\rho(s)\,ds$는 $P'' = -\rho$이다. $z = u - \sin(\mu_my)P(x)$는 $W$에서 $\operatorname{lap} z + k^2z = 0$이고 벽에서 $0$이므로, 변수분리의 (4)의 (i)에 의해 그 $m$번째 사인 계수 $Z_m$은 $Z_m'' = 0$을 만족한다. 그러므로 $u$의 $m$번째 사인 계수 $U_m = Z_m + P$는 유계이고 $U_m'' = -\rho$이다. $\operatorname{Re}U_m$을 $V$라 하자. $\rho$가 $0$인 먼 곳에서 $V$는 양쪽 모두 일차함수이고 유계이므로 상수이다. 그러면 $V'$은 양쪽 먼 곳에서 $0$인데 그 차는 $-\int\rho < 0$이어서 모순이다.
:::

## 예시와 반례

:::example[높이가 10cm 인 관]
$H = 0.1\,\mathrm{m}$, $c = 340\,\mathrm{m/s}$이면 첫 차단 진동수는 $\frac{\sigma_1}{2\pi} = \frac{c}{2H} = 1700\,\mathrm{Hz}$입니다.

$1000\,\mathrm{Hz}$의 소리는 $k \approx 18.48\,/\mathrm{m}$이고 $\mu_1 \approx 31.42\,/\mathrm{m}$이므로 첫 모드도 소멸 모드입니다. $\sqrt{\mu_1^2 - k^2} \approx 25.41\,/\mathrm{m}$이어서 $10\,\mathrm{cm}$를 가면 진폭이 $e^{-2.54} \approx 0.079$배가 됩니다.

$2000\,\mathrm{Hz}$의 소리는 $k \approx 36.96\,/\mathrm{m}$이고 첫 모드만 전파합니다. $\beta_1 \approx 19.47\,/\mathrm{m}$, 위상속도는 약 $645\,\mathrm{m/s}$, 군속도는 약 $179\,\mathrm{m/s}$입니다. 곱은 $340^2$입니다. 벽이 단단하면 두 진동수 모두에서 평면파가 그대로 지나갑니다.
:::

:::example[입구의 모양이 관 속에서 바뀐다]
$\pi < kH < 2\pi$라 하고 (2)에서 $g(y) = \sin(\mu_1y) + \sin(\mu_2y)$라 합니다. 입구에서는 두 모양이 같은 크기로 섞여 있습니다. 관을 따라가면 첫 항은 크기를 지키고 둘째 항은 $e^{-\sqrt{\mu_2^2 - k^2}\,x}$으로 줄어듭니다. 멀리서는 첫 모드만 남습니다. 그러므로 관의 끝에서 소리를 들어서는 입구에 둘째 모양이 있었는지 알기 어렵습니다. 에너지의 흐름도 첫 모드의 몫 $\frac{H\beta_1}{4\sigma\rho_0}$뿐입니다.
:::

:::counterexample[길이가 유한한 관에서는 소멸 모드도 에너지를 나른다]
(3)은 끝없이 긴 관에서 유계인 해의 것입니다. 길이가 유한한 부분에서는 $\mu_m > k$인 모드에도 자라는 지수함수가 함께 있을 수 있습니다. $U(x) = \alpha e^{-\kappa x} + \alpha'e^{\kappa x}$이면 $\operatorname{Im}(\overline{U}U') = 2\kappa\operatorname{Im}(\overline{\alpha}\alpha')$입니다. $\alpha = 1$, $\alpha' = i$이면 이 값은 $2\kappa$이고 $0$이 아닙니다. 차단 진동수보다 낮은 소리도 관이 짧으면 조금은 새어 나가는 까닭입니다.
:::

:::example[차단 진동수의 원천이 만드는 해]
$k = \mu_1$이고 $\rho$가 $|x| \le 1$에서 $1 - |x|$, 밖에서 $0$이라 합니다. $\sin(\mu_1y)V(x)$ 꼴의 해는 $V'' = -\rho$이므로 이를테면 $|x| \ge 1$에서 $V(x) = -\frac{|x|}{2}$입니다. 원천에서 멀어질수록 크기가 한없이 커집니다. 여기에 일차함수를 더해도 한쪽의 기울기만 없앨 수 있습니다. $\int\rho = 0$인 원천이면 유계인 해가 있을 수 있으므로 (5)에서 $\rho \ge 0$이라는 가정이 일을 합니다.
:::

## 확인 질문

:::check[위상속도가 c 보다 크면 신호가 음속보다 빨리 가는가?]
아닙니다. 위상속도는 같은 박자의 점이 관을 따라 미끄러지는 빠르기입니다. 비스듬한 평면파의 마루가 벽과 만나는 점은 마루보다 빨리 움직입니다. 에너지와 신호는 군속도와 관계가 있고 (4)의 (i)에 의해 그것은 $c$보다 작습니다. 차단 진동수로 내려가면 위상속도는 한없이 커지고 군속도는 $0$으로 갑니다.
:::

:::check[높이를 두 배로 하면 2000Hz 에서 전파하는 모드는 몇 개가 되는가?]
$H = 0.2\,\mathrm{m}$이면 $\frac{kH}{\pi} \approx 2.353$이므로 $m = 1, 2$의 두 개입니다. 벽이 단단하면 $m = 0$을 더해 세 개입니다. 관이 넓을수록, 진동수가 높을수록 전파하는 모드가 많아집니다.
:::
