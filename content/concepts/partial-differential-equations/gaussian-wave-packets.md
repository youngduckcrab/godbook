---
title: 가우스 파동묶음의 퍼짐
title_en: The Spreading of Gaussian Wave Packets
aliases: [가우스 파동묶음, 파동묶음의 퍼짐, 자유 가우스 파동묶음, Gaussian wave packet, spreading of a wave packet, free Gaussian packet]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q05"]
level: grad
summary: 가우스 함수에 평면파를 곱한 처음 상태에서 출발한 자유 입자를 끝까지 계산한다. 확률밀도는 계속 가우스 함수이고 가운데는 운동량의 속도로 가며 폭은 시간에 거의 비례해 늘어난다. 운동량의 분포는 변하지 않고, 해의 최댓값은 분산 어림의 지수와 상수가 가장 좋다는 것을 보여 준다.
requires: [schrodinger-equation-and-probability-current, symmetries-of-the-schrodinger-equation, free-schrodinger-equation, free-schrodinger-propagator, complex-l2-and-sobolev-spaces, complex-valued-integrals-over-open-sets, fourier-transform-on-rn, principal-logarithm, group-velocity]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[52.5] 절, 식 (52.28)–(52.30), p. 266; [25.2] 절, pp. 118–119"
    checked: original
    note: "출처의 52.5 절은 평균 운동량이 있는 가우스 파동묶음과 그 위치와 운동량의 폭을 한 시각에서 적고, 25.2 절은 자유 입자의 핵을 적는다. 이 항목의 u 에서 t = 0 일 때가 앞의 것이다. 증명은 이 사이트에서 썼다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "2.2 Wave packets, Simulations, 식 (25) (p. 14)"
    checked: original
    note: "시간에 따라 퍼지는 가우스 파동묶음의 정확한 식을 수치 계산의 기준으로 적는다. 플랑크 상수와 질량을 1 로 두고 출처의 σ² 을 s²/2 로 두면 출처의 τ 가 s² 이 되고, 식은 정규화 상수를 빼고 이 항목의 u 와 같다. (1)에 해당한다."
  - ref: laugesen-harmonic-analysis
    loc: "24장 Uncertainty principles, Remark 24.6 의 1번 (p.145)"
    checked: original
    note: "불확정성 부등식의 등호가 가우스 함수에 진동을 곱한 것에서만 성립한다고 적는다. 반례 '퍼진 묶음은 최소 불확정성 상태가 아니다'는 이것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 1$이다. 슈뢰딩거 방정식과 확률흐름 $\mathfrak{j}_u$는 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]], $U_0$과 $J$는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]], $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 것이다. $s > 0$과 $p \in \mathbb{R}$를 고정하고 $z = 1 + it/s^2$으로 쓴다. $\operatorname{Re} z = 1$이므로 $z^{-1/2} = \exp(-\frac12\operatorname{Log} z)$가 정해진다($\operatorname{Log}$는 [[principal-logarithm|주 로그]]이다).
$$
\begin{aligned}
&u(x, t) = (\pi s^2)^{-1/4}\,z^{-1/2} \\
&\quad \cdot \exp\Bigl(-\frac{(x - pt)^2}{2s^2z} + ipx - \frac{ip^2t}{2}\Bigr)
\end{aligned}
$$
로 둔다. $f(x) = u(x, 0) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2) + ipx}$이다. 이 $u$를 **가우스 파동묶음**(Gaussian wave packet)이라 한다. 또
$$
\begin{aligned}
\sigma(t)^2 &= \frac{s^2}{2}\Bigl(1 + \frac{t^2}{s^4}\Bigr), \\
\widehat{\rho}(k) &= \frac{1}{2\pi}\Bigl|\mathsf{F}u(\cdot, t)\Bigl(\frac{k}{2\pi}\Bigr)\Bigr|^2
\end{aligned}
$$
으로 둔다. 다음이 성립한다.

1. (**해**) $u$는 $\mathbb{R}^2$에서 $V = 0$인 슈뢰딩거 방정식의 해이고, 모든 $t$에서 $U_0(t)Jf = Ju(\cdot, t)$이며 $\int_{\mathbb{R}}|u(x, t)|^2\,dx = 1$이다.
2. (**위치의 분포**)
   $$
   \begin{aligned}
   &|u(x, t)|^2 = \frac{1}{\sqrt{2\pi}\,\sigma(t)} \\
   &\quad \cdot \exp\Bigl(-\frac{(x - pt)^2}{2\sigma(t)^2}\Bigr)
   \end{aligned}
   $$
   이다. 따라서 $\int x|u|^2dx = pt$이고 $\int(x - pt)^2|u|^2dx = \sigma(t)^2$이다.
3. (**운동량의 분포**) $\widehat{\rho}$는 $t$에 따라 변하지 않고
   $$
   \widehat{\rho}(k) = \frac{s}{\sqrt{\pi}}\,e^{-s^2(k - p)^2}
   $$
   이다. 따라서 $\int_{\mathbb{R}}\widehat{\rho} = 1$, $\int k\widehat{\rho}(k)\,dk = p$이고 $\int(k - p)^2\widehat{\rho}(k)\,dk = \frac{1}{2s^2}$이다. 위치의 분산과 운동량의 분산의 곱은 $\frac14\bigl(1 + \frac{t^2}{s^4}\bigr)$이고 $t = 0$에서만 $\frac14$이다.
4. (**흐름**)
   $$
   \begin{aligned}
   &\mathfrak{j}_u(x, t) = |u(x, t)|^2 \\
   &\quad \cdot \Bigl(p + \frac{t\,(x - pt)}{s^4 + t^2}\Bigr)
   \end{aligned}
   $$
   이다.
5. (**최댓값**) $\max_x|u(x, t)| = |u(pt, t)| = \bigl(\pi s^2(1 + t^2/s^4)\bigr)^{-1/4}$이고, $t \ne 0$이면
   $$
   \begin{aligned}
   &\frac{\max_x|u(x, t)|}{(2\pi|t|)^{-1/2}\int_{\mathbb{R}}|f|} \\
   &\quad = \Bigl(1 + \frac{s^4}{t^2}\Bigr)^{-1/4}
   \end{aligned}
   $$
   이다.
6. (**퍼지는 시간**) $\lambda \ge 1$일 때 $\sigma(t) = \lambda\sigma(0)$인 것은 정확히 $|t| = s^2\sqrt{\lambda^2 - 1}$일 때이다. $T > 0$을 고정하고 $s$를 바꾸면 $\sigma(T)^2 \ge T$이고, 등호는 $s^2 = T$일 때만 성립한다.
:::

:::english
Let $n = 1$. The Schrödinger equation and the probability current $\mathfrak{j}_u$, the group $U_0$ and the map $J$, and the transform $\mathsf{F}$ are those of their entries. Fix $s > 0$ and $p \in \mathbb{R}$ and write $z = 1 + it/s^2$. Since $\operatorname{Re} z = 1$, the number $z^{-1/2} = \exp(-\frac12\operatorname{Log} z)$ is defined, with $\operatorname{Log}$ the principal logarithm. Put
$$
\begin{aligned}
&u(x, t) = (\pi s^2)^{-1/4}\,z^{-1/2} \\
&\quad \cdot \exp\Bigl(-\frac{(x - pt)^2}{2s^2z} + ipx - \frac{ip^2t}{2}\Bigr) .
\end{aligned}
$$
Then $f(x) = u(x, 0) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2) + ipx}$. We call $u$ a **Gaussian wave packet**. Put also
$$
\begin{aligned}
\sigma(t)^2 &= \frac{s^2}{2}\Bigl(1 + \frac{t^2}{s^4}\Bigr), \\
\widehat{\rho}(k) &= \frac{1}{2\pi}\Bigl|\mathsf{F}u(\cdot, t)\Bigl(\frac{k}{2\pi}\Bigr)\Bigr|^2 .
\end{aligned}
$$
The following hold.

1. (Solution) $u$ is a solution on $\mathbb{R}^2$ of the Schrödinger equation with $V = 0$, and for all $t$ we have $U_0(t)Jf = Ju(\cdot, t)$ and $\int_{\mathbb{R}}|u(x, t)|^2\,dx = 1$.
2. (Distribution of the position)
   $$
   \begin{aligned}
   &|u(x, t)|^2 = \frac{1}{\sqrt{2\pi}\,\sigma(t)} \\
   &\quad \cdot \exp\Bigl(-\frac{(x - pt)^2}{2\sigma(t)^2}\Bigr) .
   \end{aligned}
   $$
   Hence $\int x|u|^2dx = pt$ and $\int(x - pt)^2|u|^2dx = \sigma(t)^2$.
3. (Distribution of the momentum) $\widehat{\rho}$ does not depend on $t$, and
   $$
   \widehat{\rho}(k) = \frac{s}{\sqrt{\pi}}\,e^{-s^2(k - p)^2}.
   $$
   Hence $\int_{\mathbb{R}}\widehat{\rho} = 1$, $\int k\widehat{\rho}(k)\,dk = p$ and $\int(k - p)^2\widehat{\rho}(k)\,dk = \frac{1}{2s^2}$. The product of the variances of position and momentum is $\frac14\bigl(1 + \frac{t^2}{s^4}\bigr)$, which equals $\frac14$ only at $t = 0$.
4. (Current)
   $$
   \begin{aligned}
   &\mathfrak{j}_u(x, t) = |u(x, t)|^2 \\
   &\quad \cdot \Bigl(p + \frac{t\,(x - pt)}{s^4 + t^2}\Bigr) .
   \end{aligned}
   $$
5. (Maximum) $\max_x|u(x, t)| = |u(pt, t)| = \bigl(\pi s^2(1 + t^2/s^4)\bigr)^{-1/4}$, and for $t \ne 0$
   $$
   \begin{aligned}
   &\frac{\max_x|u(x, t)|}{(2\pi|t|)^{-1/2}\int_{\mathbb{R}}|f|} \\
   &\quad = \Bigl(1 + \frac{s^4}{t^2}\Bigr)^{-1/4}.
   \end{aligned}
   $$
6. (Spreading time) For $\lambda \ge 1$ we have $\sigma(t) = \lambda\sigma(0)$ exactly when $|t| = s^2\sqrt{\lambda^2 - 1}$. If $T > 0$ is fixed and $s$ varies, then $\sigma(T)^2 \ge T$, with equality only for $s^2 = T$.
:::

## 직관

처음 상태의 폭은 $s$이고 운동량은 $p$를 중심으로 $1/s$쯤 흩어져 있습니다. 운동량은 곧 속도이므로 시간 $t$가 지나면 속도의 차이 때문에 위치가 $t/s$쯤 더 흩어집니다. 처음의 흩어짐과 속도에서 온 흩어짐을 제곱해서 더한 것이 $\sigma(t)^2 = \frac{s^2}{2} + \frac{t^2}{2s^2}$입니다. 두 항의 크기가 같아지는 시각 $s^2$부터 퍼짐이 눈에 띕니다.

처음에 좁게 모을수록 운동량이 넓게 흩어져 더 빨리 퍼집니다. 그래서 정해진 시각 $T$에 가장 좁은 상태를 얻으려면 처음에 무턱대고 좁게 잡지 말고 $s = \sqrt T$로 잡아야 합니다((6)).

(4)의 괄호 안은 그 자리에서 확률이 흐르는 속도입니다. 가운데에서는 $p$이고 앞쪽에서는 그보다 빠르며 뒤쪽에서는 느립니다. 빠른 몫이 앞으로 나가고 느린 몫이 뒤에 처진 것입니다. 한편 평면파 $e^{ipx - ip^2t/2}$의 마루는 속도 $p/2$로 가므로, 마루는 묶음 안에서 뒤로 밀려나는 것처럼 보입니다. 묶음이 가는 속도는 [[group-velocity|파군의 군속도]]에서처럼 군속도입니다.

:::figure{name="gaussian-wave-packets" alt="위 그림은 시각 2의 확률밀도이다. 처음의 좁은 봉우리보다 오른쪽으로 옮겨 가고 낮고 넓어졌으며, 가운데에서 양쪽으로 표준편차만큼의 자리가 표시되어 있다. 아래 그림은 같은 시각의 u의 실수부로, 절댓값의 그래프 사이에서 물결친다."}
시각 $t$를 키우면 $|u|^2$의 가운데가 $pt$로 가면서 폭 $\sigma(t)$가 커집니다. 운동량 $p$는 가운데의 자리와 아래 물결의 촘촘함만 바꾸고 $\sigma(t)$는 바꾸지 않습니다. $t = 4$에서 처음 폭 $s$를 $1$, $2$, $4$로 바꾸면 $s = 2$일 때 가장 좁습니다.
:::

## 증명

:::idea
$p = 0$인 경우가 해임을 직접 미분해 보이고 갈릴레이 변환으로 $p$를 넣는다. 나머지는 지수의 실수부와 허수부를 나누는 계산이다.
:::

:::hint
$\dfrac1z = \dfrac{1 - it/s^2}{1 + t^2/s^4}$의 실수부는 크기를, 허수부는 위상을 정한다.
:::

:::proof
$\tau = t/s^2$으로 쓴다. $|z|^2 = 1 + \tau^2$이고 $\operatorname{Re}\frac1z = \frac{1}{1 + \tau^2}$, $\operatorname{Im}\frac1z = -\frac{\tau}{1 + \tau^2}$이다.

**1의 증명.** $v = z^{-1/2}e^{-x^2/(2s^2z)}$이라 하자. $\partial_tz = i/s^2$이고 $z^{-1/2}$의 $t$에 대한 도함수는 $-\frac{1}{2z}\cdot\frac{i}{s^2}z^{-1/2}$이므로
$$
\begin{aligned}
i\partial_tv &= \frac{i\cdot i}{s^2}\Bigl(-\frac{1}{2z} + \frac{x^2}{2s^2z^2}\Bigr)v \\
&= \Bigl(\frac{1}{2s^2z} - \frac{x^2}{2s^4z^2}\Bigr)v, \\
\partial_1\partial_1v &= \Bigl(\frac{x^2}{s^4z^2} - \frac{1}{s^2z}\Bigr)v
\end{aligned}
$$
이다. 곧 $i\partial_tv = -\frac12\partial_1\partial_1v$이다. [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (2)를 속도 $p$로 쓰고 $(\pi s^2)^{-1/4}$을 곱하면 $u$이므로 $u$도 해이다.

$t$가 유계인 구간에 있으면 $u$와 그 이계까지의 $x$-편도함수, $\partial_tu$의 절댓값은 모두 상수 $C$와 $c > 0$이 있어 $Ce^{-cx^2}$ 이하이다. [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iv)에 의해 $\lVert Ju(\cdot, t) - Ju(\cdot, t') \rVert$는 $t$가 $t'$으로 갈 때 $0$으로 가고, $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$마다
$$
\begin{aligned}
&i\frac{d}{dt}\int_{\mathbb{R}}u\,\overline{\varphi}\,dx \\
&\ = -\frac12\int_{\mathbb{R}}(\partial_1\partial_1u)\overline{\varphi}\,dx \\
&\ = -\frac12\int_{\mathbb{R}}u\,\overline{\partial_1\partial_1\varphi}\,dx
\end{aligned}
$$
이다. [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (3)에서 $F = 0$으로 두면 $Ju(\cdot, t) = U_0(t)Jf$이다. 적분의 값은 (2)에서 나온다.

**2의 증명.** $|z^{-1/2}|^2 = |z|^{-1} = (1 + \tau^2)^{-1/2}$이고 지수의 실수부의 두 배는 $-\frac{(x - pt)^2}{s^2(1 + \tau^2)} = -\frac{(x - pt)^2}{2\sigma(t)^2}$이다. 앞의 상수는 $(\pi s^2(1 + \tau^2))^{-1/2} = (2\pi\sigma(t)^2)^{-1/2}$이다. [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (5)에서 나오는 $\int e^{-y^2/2}dy = \sqrt{2\pi}$와, 부분적분으로 얻는 $\int y^2e^{-y^2/2}dy = \sqrt{2\pi}$에서 전체 적분이 $1$이고 평균이 $pt$, 분산이 $\sigma(t)^2$이다.

**3의 증명.** [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (2)의 (i)에 의해 $\mathsf{F}u(\cdot, t) = e^{-2\pi^2it\xi^2}\mathsf{F}f$이므로 $|\mathsf{F}u(\cdot, t)| = |\mathsf{F}f|$이다. [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (1)을 $z$의 자리에 $\frac{1}{2\pi s^2}$을 넣어 쓰고 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (2)를 쓰면
$$
\begin{aligned}
&\mathsf{F}f(\xi) = (\pi s^2)^{-1/4}\sqrt{2\pi}\,s \\
&\quad \cdot e^{-s^2(2\pi\xi - p)^2/2}
\end{aligned}
$$
이다. $\xi = k/(2\pi)$로 두고 제곱하면 $\widehat{\rho}(k) = \frac{1}{2\pi}\cdot\frac{2\pi s^2}{\sqrt\pi s}e^{-s^2(k - p)^2}$이다. 이것은 평균이 $p$이고 분산이 $\frac{1}{2s^2}$인 가우스 함수이므로 적분의 값은 (2)와 같은 계산에서 나온다. 곱은 $\frac{s^2}{2}(1 + \tau^2)\cdot\frac{1}{2s^2}$이다.

**4의 증명.** $\partial_1u = \bigl(-\frac{x - pt}{s^2z} + ip\bigr)u$이므로 $\overline{u}\,\partial_1u$의 허수부는
$$
\begin{aligned}
&|u|^2\Bigl(p - \frac{x - pt}{s^2}\operatorname{Im}\frac1z\Bigr) \\
&\ = |u|^2\Bigl(p + \frac{(x - pt)\tau}{s^2(1 + \tau^2)}\Bigr)
\end{aligned}
$$
이고, $\frac{\tau}{s^2(1 + \tau^2)} = \frac{t}{s^4 + t^2}$이다.

**5의 증명.** 첫 주장은 (2)에서 나온다. $\int|f| = (\pi s^2)^{-1/4}\sqrt{2\pi}\,s$이므로 분모는 $(\pi s^2)^{-1/4}s|t|^{-1/2}$이고, 나눈 값은 $(1 + \tau^2)^{-1/4}|\tau|^{1/2} = (1 + \tau^{-2})^{-1/4}$이다.

**6의 증명.** $1 + t^2/s^4 = \lambda^2$을 푼다. 또 $\sigma(T)^2 - T = \frac12\bigl(s - \frac Ts\bigr)^2$이다.
:::

## 예시와 반례

:::example[전자는 순식간에 퍼진다]
[[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 (1)에서 길이의 단위를 $\ell$로 잡으면 시간의 단위는 $m\ell^2/\hbar$입니다. 전자에서 $\ell = 10^{-10}$ m, $s = 1$이면 시간의 단위는 $8.64 \times 10^{-17}$초이고, 폭이 두 배가 되는 시각은 (6)에서 $\sqrt3$, 곧 약 $1.50 \times 10^{-16}$초입니다. 원자 크기로 모아 놓은 자유 전자는 그보다 오래 그 크기로 있지 못합니다.

질량이 $10^{-9}$ kg인 먼지를 $\ell = 10^{-6}$ m의 폭으로 놓으면 시간의 단위는 약 $9.5 \times 10^{12}$초입니다. 폭이 두 배가 되려면 약 $1.6 \times 10^{13}$초, 곧 $50$만 년쯤 걸립니다. 같은 방정식인데 일상의 물체가 퍼지는 것을 보지 못하는 까닭입니다.
:::

:::example[목표 시각에 가장 좁은 묶음]
시각 $T = 4$에 검출기에 닿을 때 위치의 분산을 가장 작게 하고 싶다고 합시다. $s = 1$이면 $\sigma(4)^2 = \frac12(1 + 16) = 8.5$입니다. $s = 4$이면 $\sigma(4)^2 = 8\bigl(1 + \frac{1}{16}\bigr) = 8.5$로 같습니다. $s = 2$이면 $\sigma(4)^2 = 2 \cdot 2 = 4$로 가장 작습니다. 처음 분산 $s^2/2 = 2$의 두 배입니다.
:::

:::counterexample[폭은 처음에는 시간에 비례해 늘지 않는다]
$s = 10$이면 $\sigma(t)^2 = 50 + t^2/200$입니다. $t = 10$까지 분산은 $50$에서 $50.5$로 늘 뿐입니다. $\sigma(t)$가 시간에 비례한다고 말할 수 있는 것은 $|t|$가 $s^2$보다 훨씬 클 때이고, 그때 $\sigma(t)$는 $|t|/(\sqrt2s)$에 가깝습니다.
:::

:::counterexample[퍼진 묶음은 최소 불확정성 상태가 아니다]
시각 $t \ne 0$의 확률밀도도 가우스 함수이지만 위치와 운동량의 분산의 곱은 $\frac14$보다 큽니다((3)). 확률밀도만 보고 불확정성이 가장 작은 상태인지 알 수 없습니다. 차이는 위상에 있습니다. $t \ne 0$의 $u$에는 $x$의 이차식인 위상 $\frac{t(x - pt)^2}{2(s^4 + t^2)}$이 곱해져 있습니다.
:::

## 확인 질문

:::check[$p = 0$인 가우스 파동묶음에서 시각 $t > 0$에 확률이 흐르는 방향은?]
가운데에서 바깥쪽입니다. (4)에서 $\mathfrak{j}_u = |u|^2\,tx/(s^4 + t^2)$이므로 $x > 0$에서는 양수, $x < 0$에서는 음수입니다. $t < 0$이면 반대로 안쪽으로 흐릅니다. 시각 $0$까지 모였다가 그 뒤에 퍼지는 해입니다.
:::

:::check[파동묶음을 두 배 빠르게($p$를 두 배로) 쏘면 같은 시각에 더 퍼져 있는가?]
아닙니다. $\sigma(t)$는 $p$에 상관없습니다. 갈릴레이 변환은 확률밀도를 밀기만 합니다. 퍼지는 빠르기는 운동량의 평균이 아니라 운동량의 흩어짐이 정합니다.
:::
