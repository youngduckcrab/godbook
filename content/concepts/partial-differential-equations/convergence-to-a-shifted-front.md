---
title: 옮긴 진행파로의 수렴
title_en: Convergence to a Shifted Travelling Wave
aliases: [쌍안정 진행파로의 지수적 수렴, 진행파의 점근 안정성, 파이프와 매클라우드의 정리, convergence to a travelling wave, asymptotic stability with shift, Fife–McLeod theorem]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "35B35", "35K57", "35C07"]
level: grad
summary: "쌍안정형에서 처음 값이 왼쪽 끝에서 문턱보다 높고 오른쪽 끝에서 문턱보다 낮으면, 해는 알맞게 옮긴 진행파 하나로 지수적으로 빠르게 고르게 수렴한다. 해를 가두는 두 진행파 사이의 간격이 일정한 시간마다 일정한 비율로 줄어든다는 것을, 상수를 정하는 순서를 밝혀 증명한다."
requires: [stability-of-bistable-fronts-up-to-shift, moving-subsolutions-from-the-phase-plane, types-of-scalar-reaction-terms, travelling-wave-of-reaction-diffusion, unique-speed-of-bistable-waves, comparison-on-space-time-regions, mild-solutions-of-reaction-diffusion-equations, heat-kernel-on-rn, explicit-travelling-fronts, extinction-and-propagation-for-bistable-reactions]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.3) 뒤의 둘째 문단 (p.2), 참고문헌 [13] (p.23)"
    checked: original
    note: "출처는 흔들림을 준 진행파를 다룬 문헌들을 가리키고 결과와 증명은 적지 않는다. 그 가운데 [13]은 제목이 해가 진행파로 다가가는 것을 다룬다고 밝힌 파이프와 매클라우드의 논문이다. 진술과 증명, 상수를 정하는 순서는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 문턱이 $a$인 [[types-of-scalar-reaction-terms|쌍안정형]]이고 $c$는 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]], $\varphi$는 그 빠르기의 [[travelling-wave-of-reaction-diffusion|진행파]] 하나이다. $F(1)$의 부호는 가정하지 않는다. $u_0 : \mathbb{R} \to [0, 1]$은 연속이고, $X > 0$, $0 < q_2 < a$, $0 < q_1 < 1 - a$가 있어
$$
\begin{aligned}
u_0(x) &\le q_2 \quad (x \ge X), \\
u_0(x) &\ge 1 - q_1 \quad (x \le -X)
\end{aligned}
$$
라 하자. $u$는 처음 값이 $u_0$인 $\partial_tu = \partial_1\partial_1u + f(u)$의 해이다([[moving-subsolutions-from-the-phase-plane|위상평면에서 만드는 움직이는 아랫해]]의 $n = 1$).

1. (**수렴**) 실수 $x_0$이 정확히 하나 있어 $t \to \infty$일 때
   $$
   \begin{aligned}
   &\sup_x |u(x, t) - \varphi(x - ct - x_0)| \\
   &\ \to 0
   \end{aligned}
   $$
   이다.
2. (**지수적으로 빠르다**) $f$만으로 정해지는 $\omega > 0$이 있고, $u_0$에 따라 정해지는 실수 $C$가 있어 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\sup_x |u(x, t) - \varphi(x - ct - x_0)| \\
   &\ \le Ce^{-\omega t}
   \end{aligned}
   $$
   이다.
3. (**옮겨 간 거리**) $s_1$, $s_2$가 모든 $x$에서 $\varphi(x - s_1) - q_1 \le u_0(x) \le \varphi(x - s_2) + q_2$를 만족하고 $K$가 $q^- = q_1$, $q^+ = q_2$일 때의 [[stability-of-bistable-fronts-up-to-shift|쌍안정 진행파 가두기]]의 (1)의 수이면
   $$
   s_1 - Kq_1 \le x_0 \le s_2 + Kq_2
   $$
   이다.
:::

:::english
Let $f$ be bistable with threshold $a$, let $c$ be the unique speed and $\varphi$ a travelling wave with that speed; no sign of $F(1)$ is assumed. Let $u_0 : \mathbb{R} \to [0, 1]$ be continuous, and suppose there are $X > 0$, $0 < q_2 < a$ and $0 < q_1 < 1 - a$ with $u_0(x) \le q_2$ for $x \ge X$ and $u_0(x) \ge 1 - q_1$ for $x \le -X$. Let $u$ be the solution of $\partial_tu = \partial_1\partial_1u + f(u)$ with initial value $u_0$ (the item on moving subsolutions with $n = 1$).

1. (**Convergence**) There is exactly one real $x_0$ with $\sup_x |u(x, t) - \varphi(x - ct - x_0)| \to 0$ as $t \to \infty$.
2. (**Exponentially fast**) There are $\omega > 0$, determined by $f$ alone, and a real $C$ depending on $u_0$, such that $\sup_x |u(x, t) - \varphi(x - ct - x_0)| \le Ce^{-\omega t}$ for all $t \ge 0$.
3. (**How far it is shifted**) If $s_1$, $s_2$ satisfy $\varphi(x - s_1) - q_1 \le u_0(x) \le \varphi(x - s_2) + q_2$ for all $x$, and $K$ is the number in (1) of the item on trapping between shifted waves for $q^- = q_1$, $q^+ = q_2$, then $s_1 - Kq_1 \le x_0 \le s_2 + Kq_2$.
:::

## 직관

해는 두 진행파 사이에 갇혀 있습니다. 뒤에 있는 진행파와 앞에 있는 진행파의 간격을 $\ell$이라 합시다. 앞의 항목은 이 간격이 커지지 않는다는 것까지만 말합니다. 여기서는 간격이 줄어든다는 것을 봅니다.

가운데 높이에서 두 진행파 사이에는 높이 $\ell$에 비례하는 틈이 있습니다. 해가 이 틈을 지나가므로, 해는 위쪽 진행파에서 떨어져 있거나 아래쪽 진행파에서 떨어져 있습니다. 둘 다에 붙어 있을 수는 없습니다. 위쪽에서 떨어져 있다고 합시다. 확산은 한곳의 틈을 금세 넓은 곳의 틈으로 퍼뜨립니다. 시각 $1$이 지나면 넓은 범위에서 해는 위쪽 진행파보다 $\ell$에 비례하는 만큼 낮습니다. 그러면 위쪽 진행파를 그만큼 뒤로 물릴 수 있습니다.

먼 곳에는 틈이 거의 없습니다. 그래도 그곳에서는 진행파가 거의 평평하므로 조금 물려도 오차가 아주 작고, 그 오차는 반응이 지수적으로 줄여 줍니다. 이렇게 한 번에 간격이 일정한 비율로 줄고, 같은 일을 되풀이하면 두 진행파가 한 진행파로 모입니다. 그 자리가 $x_0$입니다.

## 증명

:::idea
간격이 $\ell$이고 오차가 $\kappa_1\ell$인 상태에서 시간 $T$가 지나면 간격이 $(1 - \theta)\ell$이고 오차가 $\kappa_1(1 - \theta)\ell$인 상태가 된다. $\kappa_1$, $\theta$, $T$는 $\ell$에 따르지 않는다.
:::

:::hint
두 틈 $D^+$와 $D^-$의 합은 $\varphi(x - \ell) - \varphi(x)$ 이상입니다. 구간 $[-1, 1]$에서 적분하면 둘 가운데 하나는 그 절반 이상입니다.
:::

:::hint
$V - u \ge 0$은 $\partial_tD \ge \partial_1\partial_1D - LD$를 만족하므로 $e^{-Lt}\mathsf{H}_t$로 아래에서 어림됩니다.
:::

:::proof
앞 항목은 쌍안정 진행파 가두기를 가리키고, $L$, $B$, $\tilde f$, $V^\pm$은 그 항목의 것이다. $q^+ = \frac a2$, $q^- = \frac{1 - a}{2}$에 대한 그 항목의 (1)의 수를 $\eta$, $K$라 하고 $q_* = \min\{q^+, q^-\}$라 하자. 이 상수들은 $f$와 $\varphi$로 정해진다. $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 열핵 적분이고, 그 핵은 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 $n = 1$인 것이다.

**상태.** $\tau \ge 0$, $s \in \mathbb{R}$, $\ell, \delta > 0$이라 하자. 모든 $x$에서
$$
\begin{aligned}
&\varphi(x - c\tau - s) - \delta \le u(x, \tau) \\
&\ \le \varphi(x - c\tau - s - \ell) + \delta
\end{aligned}
$$
일 때 시각 $\tau$에 상태 $\mathsf{S}(s, \ell, \delta)$라고 하자.

**상수를 정하는 순서.** $\ell_0 > 0$이 주어졌다고 하자. 다음 차례로 정한다. 뒤의 것은 앞의 것만으로 정해진다.
- $c_0 = \min\{|\varphi'(y)| : -1 - \ell_0 \le y \le 1\} > 0$.
- $Z \ge \ell_0$을 $\sigma = \sup\{|\varphi'(y)| : |y| \ge Z - \ell_0\}$가 $K\sigma \le \frac14$을 만족하게 잡는다. $z \to \pm\infty$일 때 $\varphi'(z) \to 0$이므로([[travelling-wave-of-reaction-diffusion|진행파]]의 (1)) 잡을 수 있다.
- $c_1 = e^{-L}(4\pi)^{-1/2}e^{-(Z + |c| + 1)^2/4}\,c_0$.
- $\theta_1 = \min\bigl\{1,\ \dfrac{c_1}{B},\ \dfrac{q_*}{2B\ell_0}\bigr\}$이고 $\theta = \dfrac{\theta_1}{2}$.
- $\kappa_1 > 0$을 $K(BK + 2)\kappa_1 \le \dfrac{\theta_1}{4}$, $(BK + 1)\kappa_1\ell_0 \le \dfrac{q_*}{2}$이게 잡는다.
- $t_* > 0$을 $e^{-\eta t_*}\bigl((BK + 1)\kappa_1 + B\bigr) \le \dfrac{\kappa_1}{2}$이게 잡고 $T = 1 + t_*$로 둔다.

**한 걸음.** $0 < \ell \le \ell_0$이고 시각 $\tau$에 상태 $\mathsf{S}(s, \ell, \kappa_1\ell)$이면, $|s' - s| \le \ell$인 $s'$이 있어 시각 $\tau + T$에 상태 $\mathsf{S}(s', (1 - \theta)\ell, \kappa_1(1 - \theta)\ell)$임을 보인다.

시각 $\tau$에서 다시 시작하고 $x$를 $c\tau + s$만큼 옮겨 $\tau = 0$, $s = 0$으로 둔다. $\delta = \kappa_1\ell$이라 하면 $\delta \le q_*/2$이다. $z = x - ct$로 쓴다. 가정은 $\varphi(x) - \delta \le u(x, 0) \le \varphi(x - \ell) + \delta$이다. 앞 항목의 $V^-$와 $V^+$를 $s_1 = 0$, $s_2 = \ell$, $q_1 = q_2 = \delta$로 잡으면 $V^- \le u \le V^+$이고
$$
\begin{aligned}
&\varphi(z + K\delta) - \delta e^{-\eta t} \le u(x, t) \\
&\ \le \varphi(z - \ell - K\delta) + \delta e^{-\eta t}
\end{aligned} \quad (\mathrm{A})
$$
이다. 시각 $0$의 두 틈을
$$
\begin{aligned}
D^+(x) &= \varphi(x - \ell) + \delta - u(x, 0), \\
D^-(x) &= u(x, 0) - \varphi(x) + \delta
\end{aligned}
$$
라 하자. 둘 다 $0$ 이상이고, $|x| \le 1$이면 평균값 정리에 의해 $D^+ + D^- \ge \varphi(x - \ell) - \varphi(x) \ge c_0\ell$이다. 따라서 $\int_{-1}^1D^+ \ge c_0\ell$이거나 $\int_{-1}^1D^- \ge c_0\ell$이다. 앞의 것이 성립하면 경우 1, 아니면 경우 2라 한다.

*틈이 퍼진다.* 경우 1이면 $D = V^+ - u$, 경우 2이면 $D = u - V^-$라 하자. $D \ge 0$이고 $|\tilde f'| \le L$이므로 $\partial_tD \ge \partial_1\partial_1D - LD$이다. 곧 $D$는 $\partial_tw = \partial_1\partial_1w - Lw$의 유계인 고전적 윗해이고 $e^{-Lt}\mathsf{H}_tD(\cdot, 0)$은 이 방정식의 해이므로, [[comparison-on-space-time-regions|비교 원리]]의 (5)에 의해 $D(\cdot, t) \ge e^{-Lt}\mathsf{H}_tD(\cdot, 0)$이다. $D(\cdot, 0)$은 경우에 따라 $D^+$ 또는 $D^-$이다. $t = 1$이고 $|z| = |x - c| \le Z$이면 $|y| \le 1$에서 $|x - y| \le Z + |c| + 1$이므로
$$
\begin{aligned}
&D(x, 1) \\
&\ \ge \frac{e^{-L}}{\sqrt{4\pi}}\int_{-1}^{1} e^{-(x - y)^2/4}D(y, 0)\,dy \\
&\ \ge c_1\ell \qquad (\mathrm{B})
\end{aligned}
$$
이다.

*경우 1.* $\delta_1 = (BK + 1)\delta + \sigma\theta_1\ell$이라 하고, 시각 $1$에 모든 $x$에서
$$
\begin{aligned}
&u(x, 1) \\
&\ \le \varphi\bigl(z - (1 - \theta_1)\ell\bigr) + \delta_1 \quad (\mathrm{C})
\end{aligned}
$$
임을 보이자. $|z| \le Z$이면 $(\mathrm{A})$의 바탕인 $V^+(x, 1) \le \varphi(z - \ell - K\delta) + \delta$와 $(\mathrm{B})$에 의해
$$
\begin{aligned}
&u(x, 1) \\
&\ \le \varphi(z - \ell - K\delta) + \delta - c_1\ell \\
&\ \le \varphi(z - \ell) + (BK + 1)\delta - B\theta_1\ell \\
&\ \le \varphi\bigl(z - (1 - \theta_1)\ell\bigr) + (BK + 1)\delta
\end{aligned}
$$
이다. 둘째 줄에서 $c_1 \ge B\theta_1$을, 마지막 줄에서 평균값 정리를 썼다. $|z| > Z$이면 $z - \ell$과 $z - (1 - \theta_1)\ell$ 사이의 수는 모두 절댓값이 $Z - \ell_0$ 이상이므로
$$
\begin{aligned}
&u(x, 1) \\
&\ \le \varphi(z - \ell) + (BK + 1)\delta \\
&\ \le \varphi\bigl(z - (1 - \theta_1)\ell\bigr) + \sigma\theta_1\ell \\
&\qquad + (BK + 1)\delta
\end{aligned}
$$
이다.

$\sigma \le B$이므로 $\delta_1 \le (BK + 1)\kappa_1\ell_0 + B\theta_1\ell_0 \le \frac{q_*}{2} + \frac{q_*}{2} = q_*$이다. 시각 $1$에서 앞 항목의 (1)의 위쪽 부등식을 다시 쓰면 시각 $T = 1 + t_*$에
$$
\begin{aligned}
u &\le \varphi\bigl(z - (1 - \theta_1)\ell - K\delta_1\bigr) \\
&\qquad + \delta_1e^{-\eta t_*}
\end{aligned}
$$
이다. $s' = -K\delta$로 두자. 아래쪽은 $(\mathrm{A})$에 의해 $u \ge \varphi(z - s') - \delta e^{-\eta t_*}$이다. 또
$$
\begin{aligned}
&K(\delta + \delta_1) \\
&\ = K(BK + 2)\kappa_1\ell + K\sigma\theta_1\ell \\
&\ \le \frac{\theta_1\ell}{4} + \frac{\theta_1\ell}{4} = \theta\ell \quad (\mathrm{D})
\end{aligned}
$$
이므로 $(1 - \theta_1)\ell + K\delta_1 \le (1 - \theta_1)\ell + \theta\ell - K\delta = s' + (1 - \theta)\ell$이다. $\varphi$가 감소하므로 $u \le \varphi(z - s' - (1 - \theta)\ell) + \delta_1e^{-\eta t_*}$이다.

*경우 2.* 시각 $1$에 모든 $x$에서
$$
u(x, 1) \ge \varphi(z - \theta_1\ell) - \delta_1 \quad (\mathrm{E})
$$
이다. $|z| \le Z$이면 $V^-(x, 1) \ge \varphi(z + K\delta) - \delta$와 $(\mathrm{B})$에 의해
$$
\begin{aligned}
&u(x, 1) \\
&\ \ge \varphi(z + K\delta) - \delta + c_1\ell \\
&\ \ge \varphi(z) - (BK + 1)\delta + B\theta_1\ell \\
&\ \ge \varphi(z - \theta_1\ell) - (BK + 1)\delta
\end{aligned}
$$
이고, $|z| > Z$이면 $\varphi(z) \ge \varphi(z - \theta_1\ell) - \sigma\theta_1\ell$이기 때문이다. 앞 항목의 (1)의 아래쪽 부등식을 시각 $1$에서 다시 쓰면 시각 $T$에 $u \ge \varphi(z - \theta_1\ell + K\delta_1) - \delta_1e^{-\eta t_*}$이다. $s' = \theta\ell + K\delta$로 두자. 위쪽은 $(\mathrm{A})$에 의해
$$
\begin{aligned}
u &\le \varphi(z - \ell - K\delta) + \delta e^{-\eta t_*} \\
&= \varphi\bigl(z - s' - (1 - \theta)\ell\bigr) + \delta e^{-\eta t_*}
\end{aligned}
$$
이다. $(\mathrm{D})$에 의해 $s' \le \theta\ell + \theta\ell - K\delta_1 = \theta_1\ell - K\delta_1$이므로 아래쪽은 $u \ge \varphi(z - s') - \delta_1e^{-\eta t_*}$이다.

*오차와 옮긴 거리.* 두 경우 모두 오차는 $\delta_1e^{-\eta t_*}$ 이하이고, $\sigma\theta_1 \le B$이므로
$$
\begin{aligned}
\delta_1e^{-\eta t_*} &\le \bigl((BK + 1)\kappa_1 + B\bigr)\ell e^{-\eta t_*} \\
&\le \frac{\kappa_1\ell}{2} \le \kappa_1(1 - \theta)\ell
\end{aligned}
$$
이다. $\theta \le \frac12$을 썼다. $(\mathrm{D})$에 의해 $K\delta \le \theta\ell$이므로 $|s'| \le 2\theta\ell \le \ell$이다. 한 걸음이 증명되었다.

**되풀이하기.** 시각 $\tau_0$에 상태 $\mathsf{S}(s_0, \ell_0, \kappa_1\ell_0)$이라 하자. $\ell_k = (1 - \theta)^k\ell_0$, $\tau_k = \tau_0 + kT$로 두고 위의 $s'$을 차례로 잡으면(경우가 정해져 있으므로 $s'$은 하나로 정해진다) 시각 $\tau_k$에 상태 $\mathsf{S}(s_k, \ell_k, \kappa_1\ell_k)$이고 $|s_{k+1} - s_k| \le \ell_k$이다. $\sum_k\ell_k = \ell_0/\theta$는 수렴하므로 $s_k$는 어떤 $x_0$으로 수렴하고 $|s_k - x_0| \le \ell_k/\theta$이다. 상태의 정의와 평균값 정리에 의해
$$
\begin{aligned}
&\sup_x |u(x, \tau_k) - \varphi(x - c\tau_k - x_0)| \\
&\ \le \Bigl(\kappa_1 + B + \frac B\theta\Bigr)\ell_k
\end{aligned}
$$
이다. 시각 $\tau_k$에서 다시 시작하여 옮긴 진행파 $\varphi(\cdot - x_0)$에 앞 항목의 (4)를 쓰면, 그 항목의 $C$를 곱한 어림이 $\tau_k \le t \le \tau_{k+1}$에서 성립한다. 따라서 $\omega = -\frac1T\ln(1 - \theta) > 0$으로 두면 실수 $C'$이 있어 $t \ge \tau_0$에서
$$
\begin{aligned}
&\sup_x |u(x, t) - \varphi(x - ct - x_0)| \\
&\ \le C'e^{-\omega(t - \tau_0)}
\end{aligned} \quad (\mathrm{F})
$$
이다. $C'$과 $\omega$는 $f$, $\varphi$, $\ell_0$으로 정해진다.

**(1).** 앞 항목의 (2)에 의해 $s_1$, $s_2$가 있어 $\varphi(x - s_1) - q_1 \le u_0(x) \le \varphi(x - s_2) + q_2$이다. $q^- = q_1$, $q^+ = q_2$일 때의 그 항목의 (1)의 수를 $\eta'$, $K'$이라 하고 $q = \max\{q_1, q_2\}$라 하면 모든 $t \ge 0$에서
$$
\begin{aligned}
&\varphi(z - s_1 + K'q_1) - qe^{-\eta't} \\
&\ \le u(x, t) \qquad (\mathrm{G}) \\
&\ \le \varphi(z - s_2 - K'q_2) + qe^{-\eta't}
\end{aligned}
$$
이다. $s_0 = s_1 - K'q_1$, $\ell_0 = \max\{1,\ s_2 + K'q_2 - s_0\}$으로 두고 이 $\ell_0$으로 위의 상수들을 정한다. $qe^{-\eta'\tau_0} \le \kappa_1\ell_0$인 $\tau_0$을 잡으면, $\varphi$가 감소하므로 시각 $\tau_0$에 상태 $\mathsf{S}(s_0, \ell_0, \kappa_1\ell_0)$이다. $(\mathrm{F})$에서 수렴이 나온다.

$x_0$과 $x_0'$이 모두 그런 수이면 $\sup_y |\varphi(y - x_0) - \varphi(y - x_0')|$은 $t$에 따르지 않으면서 $0$으로 가므로 $0$이고, $\varphi$가 순감소하므로 $x_0 = x_0'$이다.

**(2).** $\varphi$를 하나 정하고 $\ell_0 = 1$일 때의 $\kappa_1$과 $\omega$를 쓴다. 다른 진행파는 $\varphi$를 옮긴 것이므로 $\omega$는 $f$만으로 정해진다고 해도 된다. (1)에 의해 어떤 $\tau_0$에서 $\sup_x |u(x, \tau_0) - \varphi(x - c\tau_0 - x_0)| \le \kappa_1$이다. $\varphi(y - x_0 + \frac12) \le \varphi(y - x_0) \le \varphi(y - x_0 - \frac12)$이므로 시각 $\tau_0$에 상태 $\mathsf{S}(x_0 - \frac12, 1, \kappa_1)$이고, $(\mathrm{F})$가 $\ell_0 = 1$의 $\omega$로 성립한다. 그 극한의 자리는 (1)의 유일성에 의해 $x_0$이다. $0 \le t \le \tau_0$에서는 왼쪽이 $1$ 이하이므로 $C = \max\{C', 1\}e^{\omega\tau_0}$으로 둔다.

**(3).** $(\mathrm{G})$에서 $x = ct + z$로 두고 $z$를 정한 채 $t \to \infty$로 보내면, 모든 $z$에서 $\varphi(z - s_1 + Kq_1) \le \varphi(z - x_0) \le \varphi(z - s_2 - Kq_2)$이다. $\varphi$가 순감소하므로 $s_1 - Kq_1 \le x_0 \le s_2 + Kq_2$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 여러 처음 값의 자리]
$f(s) = s(1 - s)(s - \frac14)$이고 $\varphi(z) = \dfrac{1}{1 + e^{z/\sqrt2}}$, $c = \frac{1}{2\sqrt2}$이라 합시다([[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)). $\varphi(0) = \frac12$이므로 $x_0$은 큰 $t$에서 $u = \frac12$인 자리가 $ct$보다 얼마나 앞서 있는지를 나타냅니다. 다음 처음 값은 모두 정리의 가정을 만족합니다. 수치로 풀어 얻은 $x_0$은 다음과 같습니다.

| 처음 값 | $x_0$ |
|---|---|
| $0$과 $1$ 사이를 내려오는 직선 | $-0.11$ |
| $0$과 $10$ 사이를 내려오는 직선 | $5.35$ |
| 첫째 것과 $0.9e^{-(x - 6)^2}$ 가운데 큰 것 | $2.55$ |
| $x \ge 1$에서 $\frac15$로 남는 직선 | $2.90$ |

직선으로 내려오는 것은 왼쪽에서 $1$, 오른쪽에서 $0$입니다. 셋째 것에서 앞쪽에 따로 놓은 언덕은 혼자 두면 수치로 보아 사라지는 크기이지만, 진행파를 앞으로 당겨 놓습니다. 네 경우 모두 $t = 60$쯤이면 $10^{-4}$보다 작은 차이로 옮긴 진행파와 같아집니다.
:::

:::example[대칭에서 자리가 정해지는 경우]
모든 $s$에서 $f(1 - s) = -f(s)$이면 $a = \frac12$이고 $c = 0$입니다. $\varphi(0) = \frac12$이게 진행파를 잡으면 $1 - \varphi(-z)$도 $0$에서 $\frac12$인 진행파이므로 $\varphi$와 같습니다. 처음 값이 $u_0(-x) = 1 - u_0(x)$를 만족하면 $1 - u(-x, t)$도 처음 값이 $u_0$인 해이므로 $u(-x, t) = 1 - u(x, t)$입니다. 따라서 $u(0, t) = \frac12$이고 극한에서 $\varphi(-x_0) = \frac12$, 곧 $x_0 = 0$입니다. 방정식을 풀지 않고 자리를 알 수 있습니다.
:::

:::counterexample[자리는 되돌아오지 않는다]
$u_0(x) = \varphi(x - 1)$이면 $x_0 = 1$입니다. 처음 값이 $\varphi$와 아주 가까워도 $x_0 = 0$이라고 할 수 없습니다. 정리에서 진행파를 옮기는 것을 허용하지 않으면 결론은 틀립니다.
:::

:::counterexample[왼쪽 끝이 문턱보다 낮으면]
$F(1) > 0$이고 $u_0$의 받침이 콤팩트이며 해가 [[extinction-and-propagation-for-bistable-reactions|퍼진다]]고 합시다. 모든 $t$에서 $x \to -\infty$일 때 $u(x, t) \to 0$이지만 $\varphi(x - ct - x_0) \to 1$이므로, 두 함수의 차의 상한은 언제나 $1$입니다. 해는 오른쪽과 왼쪽으로 함께 나아가므로 진행파 하나로 수렴할 수 없습니다. 왼쪽 끝에 대한 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[한 걸음의 증명에서 먼 곳, 곧 |z| > Z인 곳에는 틈이 있다는 것을 보이지 않았다. 그런데도 위쪽 진행파를 뒤로 물릴 수 있는 까닭은 무엇인가?]
먼 곳에서는 $|\varphi'| \le \sigma$가 아주 작아서 $\theta_1\ell$만큼 물려도 값이 $\sigma\theta_1\ell$밖에 바뀌지 않습니다. 이 값을 오차에 더해 두면 반응이 지수적으로 줄여 주고, 그 대가로 진행파가 앞으로 가는 거리 $K\sigma\theta_1\ell$은 물린 거리의 $\frac14$을 넘지 않습니다.
:::

:::check[증명에서 Z를 정한 뒤에 θ₁을 정한다. 순서를 바꾸면 무엇이 잘못되는가?]
$\theta_1$은 $c_1/B$ 이하여야 하고 $c_1$은 $Z$에 따라 작아집니다. $\theta_1$을 먼저 정하면 그것에 맞는 $Z$가 있다고 할 수 없습니다. $Z$의 조건 $K\sigma \le \frac14$에는 $\theta_1$이 나오지 않으므로 $Z$를 먼저 정할 수 있고, 그래서 순환이 없습니다.
:::
