---
title: 퍼짐의 빠르기
title_en: Spreading Speed of Compactly Supported Data
aliases: [점근적 퍼짐 속도, 퍼짐 속도, 침입의 빠르기, 콤팩트 받침의 처음 값이 퍼지는 빠르기, spreading speed, asymptotic speed of spreading, speed of propagation, invasion speed]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B40", "35C07"]
level: grad
summary: "콤팩트 받침의 처음 값에서 출발한 해는 진행파보다 빨리 나아갈 수 없다. 해가 콤팩트 집합마다 1 로 간다면 진행파보다 느린 어떤 빠르기로 넓어지는 공 위에서도 고르게 1 로 간다. 그래서 퍼짐의 빠르기가 정해지고 가장 느린 진행파 또는 하나뿐인 진행파의 빠르기와 같다."
requires: [moving-subsolutions-from-the-phase-plane, spatially-homogeneous-solutions, types-of-scalar-reaction-terms, travelling-wave-of-reaction-diffusion, minimal-speed-of-monostable-waves, unique-speed-of-bistable-waves, comparison-on-space-time-regions, mild-solutions-of-reaction-diffusion-equations, heat-kernel-on-rn, initial-value-problem-on-rn, explicit-travelling-fronts]
proof: full
sources:
  - ref: berestycki-nadin-spreading-speeds
    loc: "1절 식 (2), (3)과 그 앞뒤 (p.2), 식 (4) (p.3)"
    checked: original
    note: "출처는 공간이 직선인 방정식 (2)에 대한 아론슨과 와인버거의 결과를 증명 없이 적는다. 콤팩트 받침의 처음 값에서 출발한 해에 대하여 퍼짐의 빠르기가 진행파의 가장 느린 빠르기와 같다는 것과 KPP 의 경우의 값을 그곳에서 가져왔다. 출처의 (4)는 x ≥ 0 인 쪽에서 아래쪽 빠르기와 위쪽 빠르기를 따로 정하고, 둘이 같을 때 퍼짐의 빠르기가 있다고 한다. 여기서는 모든 방향을 한꺼번에 보는 정의를 쓴다. (1)–(5)의 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 Proposition 2.4, Remark 2.5 (p.6)"
    checked: original
    note: "콤팩트 집합마다의 수렴에서 나아가는 빠르기를 끌어내는 (2)의 생각은 이 자리에도 있다. 출처는 n = 1 에서 무게 e^{cx} 을 준 에너지의 최소점으로 만든 아랫해를 쓰고 이 항목은 위상평면에서 만든 아랫해를 쓴다. Remark 2.5 는 처음 값이 앞쪽에서 충분히 빨리 줄면 진행파보다 빠르게 나아갈 수도 없어 진행파의 빠르기가 정확한 값이라고 적으며, (4)에서 n = 1 인 경우와 같은 결론이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$, $L = \max_{[0, 1]}|f'|$, 처음 값이 $u_0$인 **해**는 [[moving-subsolutions-from-the-phase-plane|위상평면에서 만드는 움직이는 아랫해]]의 것이다. 곧 $f$는 $[0, 1]$을 포함하는 열린구간에서 연속미분가능하고 $f(0) = f(1) = 0$이며, $u_0 : \mathbb{R}^n \to [0, 1]$은 연속이고, $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$은 $\partial_tu = \operatorname{lap} u + f(u)$의 해이다.

**퍼짐의 빠르기.** $w > 0$이라 하자. $0 \le c < w$인 모든 $c$에서
$$
\inf_{\lVert x \rVert \le ct} u(x, t) \to 1 \quad (t \to \infty)
$$
이고 $c > w$인 모든 $c$에서
$$
\sup_{\lVert x \rVert \ge ct} u(x, t) \to 0 \quad (t \to \infty)
$$
일 때 $w$를 $u$의 **퍼짐의 빠르기**(spreading speed)라 한다. 그런 $w$는 많아야 하나이다.

다음이 성립한다. (2)와 (4)에서 $f$는 [[types-of-scalar-reaction-terms|단안정형]]이거나, $F(1) = \int_0^1 f > 0$인 쌍안정형이거나, 점화형이다. $c^* > 0$은 단안정형이면 [[minimal-speed-of-monostable-waves|가장 느린 빠르기]], 나머지이면 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]]이다.

1. (**진행파보다 빠를 수 없다**) $\varphi$가 $f$의 빠르기 $c_0$의 [[travelling-wave-of-reaction-diffusion|진행파]]이고($c_0$은 아무 실수), 양수 $A$, $\Lambda$가 있어 $z \ge 0$에서 $\varphi(z) \ge Ae^{-\Lambda z}$라 하자. $u_0$의 받침이 콤팩트이면 실수 $s$가 있어 모든 $x$와 모든 $t \ge 1$에서
   $$
   u(x, t) \le \varphi(\lVert x \rVert - c_0t - s)
   $$
   이다. 따라서 $c > c_0$이고 $c \ge 0$이면 $\sup_{\lVert x \rVert \ge ct} u(x, t) \to 0$이다. $f$가 단안정형이거나, 점화형이거나, $F(1) \ne 0$인 쌍안정형이면 모든 진행파에 그런 $A$, $\Lambda$가 있다.
2. (**한 번 충분히 넓고 높으면 퍼진다**) $0 \le c < c^*$라 하자. $n$, $f$, $c$만으로 정해지는 $m \in (0, 1)$과 $\rho > 0$이 있어 다음이 성립한다. 어떤 $t_0 \ge 0$과 $y \in \mathbb{R}^n$에 대하여 $\lVert x - y \rVert \le \rho$인 모든 $x$에서 $u(x, t_0) \ge m$이면
   $$
   \inf_{\lVert x \rVert \le ct} u(x, t) \to 1 \quad (t \to \infty)
   $$
   이다. 특히 $u(\cdot, t)$가 콤팩트 집합마다 고르게 $1$로 가면 $0 \le c < c^*$인 모든 $c$에서 이 극한이 성립한다.
3. (**멀리 있는 것의 영향**) $0 < m \le 1$, $\delta > 0$, $\tau \ge 0$, $x_0 \in \mathbb{R}^n$이고 $\lVert x - x_0 \rVert \le \delta$인 모든 $x$에서 $u(x, \tau) \ge m$이라 하자. $y_m$이 $y' = f(y)$, $y(0) = m$의 해이면 $s > 0$에서
   $$
   \begin{aligned}
   &u(x_0, \tau + s) \\
   &\ \ge y_m(s) - 2^{n/2}e^{Ls - \delta^2/(8s)}
   \end{aligned}
   $$
   이다.
4. (**퍼짐의 빠르기**) $u_0$의 받침이 콤팩트이고 $u(\cdot, t)$가 콤팩트 집합마다 고르게 $1$로 가면, $u$의 퍼짐의 빠르기가 있고 그것은 $c^*$이다. 차원 $n$과 처음 값에 따르지 않는다. $f$가 KPP형이면 $2\sqrt{f'(0)}$이다.
5. (**선형 방정식에서 오는 어림**) $r > 0$이고 $[0, 1]$에서 $f(s) \le rs$이며, $\rho_0 \ge 0$이고 $\lVert x \rVert > \rho_0$이면 $u_0(x) = 0$이라 하자. 모든 $x$와 $t \ge 0$에서
   $$
   u(x, t) \le e^{\sqrt r\,\rho_0}\,e^{-\sqrt r\,(\lVert x \rVert - 2\sqrt r\,t)}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, and let $f$, $L = \max_{[0,1]}|f'|$ and the **solution** with initial value $u_0$ be as in the item on moving subsolutions from the phase plane: $f$ is continuously differentiable on an open interval containing $[0, 1]$ with $f(0) = f(1) = 0$, $u_0 : \mathbb{R}^n \to [0, 1]$ is continuous, and $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$ solves $\partial_tu = \operatorname{lap} u + f(u)$.

**Spreading speed.** Let $w > 0$. If $\inf_{\lVert x \rVert \le ct} u(x, t) \to 1$ as $t \to \infty$ for every $c$ with $0 \le c < w$, and $\sup_{\lVert x \rVert \ge ct} u(x, t) \to 0$ for every $c > w$, then $w$ is called the **spreading speed** of $u$. There is at most one such $w$.

The following hold. In (2) and (4), $f$ is monostable, or bistable with $F(1) = \int_0^1 f > 0$, or of ignition type; $c^* > 0$ is the minimal speed in the monostable case and the unique speed otherwise.

1. (**No faster than a wave**) Let $\varphi$ be a travelling wave of $f$ with speed $c_0$ (any real number), and suppose there are positive $A$, $\Lambda$ with $\varphi(z) \ge Ae^{-\Lambda z}$ for $z \ge 0$. If $u_0$ has compact support, there is a real $s$ with $u(x, t) \le \varphi(\lVert x \rVert - c_0t - s)$ for all $x$ and all $t \ge 1$. Hence $\sup_{\lVert x \rVert \ge ct} u(x, t) \to 0$ if $c > c_0$ and $c \ge 0$. If $f$ is monostable, or of ignition type, or bistable with $F(1) \ne 0$, every travelling wave has such $A$ and $\Lambda$.
2. (**Once wide and high enough, it spreads**) Let $0 \le c < c^*$. There are $m \in (0, 1)$ and $\rho > 0$, depending only on $n$, $f$ and $c$, such that the following holds. If for some $t_0 \ge 0$ and $y \in \mathbb{R}^n$ we have $u(x, t_0) \ge m$ whenever $\lVert x - y \rVert \le \rho$, then $\inf_{\lVert x \rVert \le ct} u(x, t) \to 1$ as $t \to \infty$. In particular, if $u(\cdot, t) \to 1$ uniformly on compact sets, this limit holds for every $c$ with $0 \le c < c^*$.
3. (**Influence of what is far away**) Let $0 < m \le 1$, $\delta > 0$, $\tau \ge 0$, $x_0 \in \mathbb{R}^n$, and $u(x, \tau) \ge m$ whenever $\lVert x - x_0 \rVert \le \delta$. If $y_m$ solves $y' = f(y)$, $y(0) = m$, then for $s > 0$ we have $u(x_0, \tau + s) \ge y_m(s) - 2^{n/2}e^{Ls - \delta^2/(8s)}$.
4. (**The spreading speed**) If $u_0$ has compact support and $u(\cdot, t) \to 1$ uniformly on compact sets, then $u$ has a spreading speed and it equals $c^*$. It depends neither on the dimension $n$ nor on the initial value. If $f$ is of KPP type it is $2\sqrt{f'(0)}$.
5. (**An estimate from the linear equation**) Let $r > 0$ and $f(s) \le rs$ on $[0, 1]$, and let $\rho_0 \ge 0$ with $u_0(x) = 0$ for $\lVert x \rVert > \rho_0$. For all $x$ and $t \ge 0$ we have $u(x, t) \le e^{\sqrt r\,\rho_0}e^{-\sqrt r(\lVert x \rVert - 2\sqrt r\,t)}$.
:::

## 직관

풀밭 한가운데에 어떤 식물을 조금 심었다고 합시다. 몇 해 뒤 식물이 자리 잡은 땅은 대략 둥근 모양이고, 그 반지름은 해마다 거의 같은 길이씩 늘어납니다. 그 길이가 퍼짐의 빠르기입니다. 처음에 얼마나 심었는지, 밭이 1차원인지 2차원인지는 이 빠르기를 바꾸지 않습니다.

위에서 막는 것은 진행파입니다. 처음에 한정된 곳에만 있던 것은 시각 $1$에 아주 얇은 꼬리를 갖습니다. 이 꼬리는 진행파의 꼬리보다 얇으므로 진행파 하나를 충분히 멀리 옮겨 놓으면 그 밑에 완전히 들어갑니다. 그 뒤로는 어느 방향에서나 진행파를 앞지르지 못합니다.

아래에서 받치는 것은 넓어지는 언덕입니다. 가운데가 높이 $m$인 언덕이 $c^*$보다 조금 느린 빠르기로 넓어지고, 언덕 안쪽은 시간이 지나며 $m$에서 $1$로 올라갑니다. 한 점의 값이 얼마나 올라가는지는 가까운 둘레의 값이 거의 정합니다. (3)은 거리 $\delta$ 밖의 일이 시간 $s$ 안에 미치는 영향이 $e^{-\delta^2/(8s)}$만큼 작다는 말입니다.

두 쪽이 같은 $c^*$에서 만나는 것이 이 정리의 내용입니다. 단안정형에는 빠르기가 $c^*$ 이상인 진행파가 모두 있지만, 콤팩트 받침의 처음 값은 그 가운데 가장 느린 것을 고릅니다.

:::figure{name="spreading-speed-of-compactly-supported-data" alt="원점까지의 거리에 따른 해의 그래프이다. 시각 20의 해는 1에 가까운 평평한 부분에서 거리 34쯤에서 0으로 떨어진다. 시각 10, 20, 30, 40의 경계는 거의 같은 간격으로 놓여 있다. 거리 30과 40에 세로선이 있다."}
$f(s) = s(1 - s)$이고 처음 값이 $\max(1 - \lVert x \rVert, 0)$인 해를 수치로 푼 것입니다. $c^* = 2$입니다. $c < 2$로 두고 $t$를 키우면 칠한 곳 $\lVert x \rVert \le ct$에서 해의 가장 작은 값이 $1$로 가고, $c > 2$이면 칠한 곳 $\lVert x \rVert \ge ct$에서 가장 큰 값이 $0$으로 갑니다. 차원 $n$을 바꾸면 경계가 조금 뒤처지지만 퍼짐의 빠르기는 같습니다.
:::

## 증명

:::idea
시각 $1$의 얇은 꼬리를 진행파 밑에 넣고 방향마다 비교한다. 아래쪽은 움직이는 아랫해로 넓어지는 공 위의 하한 $m$을 얻은 뒤, 짧은 시간 동안 둘레만 보고 $m$을 $1$로 끌어올린다.
:::

:::hint
$\lVert y \rVert \le \rho_0$이면 $\lVert x \rVert^2 \le 2\lVert x - y \rVert^2 + 2\rho_0^2$입니다.
:::

:::hint
$\lVert x \rVert \ge x \cdot e$이고 $\varphi$는 감소하므로 $\varphi(\lVert x \rVert - s) \le \varphi(x \cdot e - s)$입니다. 마지막에 $e = x/\lVert x \rVert$로 잡으면 등호가 됩니다.
:::

:::hint
(3)에서는 $u(\cdot, \tau)$를 $\min(u(\cdot, \tau), m)$으로 낮춘 해와 $y_m$의 차를 선형 방정식으로 어림합니다.
:::

:::proof
앞 항목의 (가), (나), (다)를 그 이름으로 부른다. $\hat f$는 $[0, 1]$에서 $f$이고 밖에서 $0$인 함수이다. $\hat f$의 립시츠 상수로 $L$을 쓸 수 있다. $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 열핵 적분이다.

**많아야 하나이다.** $w < w'$이 모두 퍼짐의 빠르기라면 $w < c < w'$인 $c$를 잡는다. $\lVert x \rVert = ct$인 점에서 $u(x, t)$는 $0$으로도 $1$로도 가야 하므로 모순이다.

**(1).** $u_0 = 0$이면 $u = 0$이므로 $s = 0$으로 충분하다. $u_0 \ne 0$이라 하고 $\lVert y \rVert > \rho_0$이면 $u_0(y) = 0$이라 하자.

*시각 $1$의 꼬리.* $z(x, t) = e^{Lt}(\mathsf{H}_tu_0)(x)$는 $0$ 이상이고 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제]]의 (1), (2)에 의해 $t \ge 0$에서 연속이며 $\partial_tz = \operatorname{lap} z + Lz \ge \operatorname{lap} z + \hat f(z)$이다. 곧 윗해이므로 (다)에 의해 $u \le z$이다. $\lVert y \rVert \le \rho_0$이면 $\lVert x - y \rVert^2 \ge \frac12\lVert x \rVert^2 - \rho_0^2$이므로, $C = e^L(4\pi)^{-n/2}e^{\rho_0^2/4}\int u_0$으로 두면
$$
u(x, 1) \le Ce^{-\lVert x \rVert^2/8}
$$
이다. 또 상수 $1$은 해이고 $u_0$은 $1$보다 작은 값을 가지므로 [[comparison-on-space-time-regions|비교 원리]]의 (6)에 의해 $u(x, 1) < 1$이다. 꼬리가 $0$으로 가므로 $M = \sup_x u(x, 1)$은 어떤 점에서의 값이거나 $0$이고, $M < 1$이다.

*진행파 밑에 넣기.* 큰 $s > 0$에서 모든 $x$에 대하여 $u(x, 1) \le \varphi(\lVert x \rVert - s)$임을 보이자. $r_1 > 0$을 $r \ge r_1$에서 $Ce^{-r^2/8} \le \varphi(0)$이게 잡는다. $s \ge r_1$이라 하고 $r = \lVert x \rVert$라 하자.
- $r \le r_1$이면 $\varphi(r - s) \ge \varphi(r_1 - s)$이고, $s$가 크면 이것은 $M$ 이상이다.
- $r_1 \le r \le s$이면 $\varphi(r - s) \ge \varphi(0) \ge u(x, 1)$이다.
- $r \ge s$이면 $\varphi(r - s) \ge Ae^{-\Lambda(r - s)}$이다. $B = \sup_{r \ge 0} Ce^{-r^2/8 + \Lambda r}$은 실수이므로 $u(x, 1) \le Be^{-\Lambda r}$이고, $B \le Ae^{\Lambda s}$이도록 $s$를 크게 잡으면 된다.

*방향마다 비교하기.* 이런 $s$를 하나 정한다. $\lVert e \rVert = 1$이면 $\varphi(\lVert x \rVert - s) \le \varphi(x \cdot e - s)$이므로, 시각 $1$에서 시작하여((나)) 앞 항목의 (4)의 (i)을 쓰면 $t \ge 1$에서 $u(x, t) \le \varphi(x \cdot e - c_0(t - 1) - s)$이다. $x \ne 0$이면 $e = x/\lVert x \rVert$로, $x = 0$이면 아무 $e$로 잡는다. $s - c_0$을 새로 $s$라 하면 구하는 부등식이다.

$c > c_0$, $c \ge 0$이면 $\lVert x \rVert \ge ct$에서 $u(x, t) \le \varphi((c - c_0)t - s) \to 0$이다.

*꼬리의 가정.* 단안정형이면 가장 느린 빠르기의 (6)의 (i)이고, 점화형과 $F(1) > 0$인 쌍안정형이면 하나뿐인 빠르기의 (3)이다. $F(1) < 0$인 쌍안정형이면 $\tilde f(s) = -f(1 - s)$가 $\int_0^1\tilde f > 0$인 쌍안정형이고([[types-of-scalar-reaction-terms|반응항의 종류]]의 (4)), $\tilde\varphi(z) = 1 - \varphi(-z)$가 그 진행파이다([[travelling-wave-of-reaction-diffusion|진행파]]의 (3)). 하나뿐인 빠르기의 (3)에 의해 양수 $C_1$, $\Lambda$가 있어 $z \le 0$에서 $1 - \tilde\varphi(z) \ge C_1^{-1}e^{\Lambda z}$이므로, $z \ge 0$에서 $\varphi(z) \ge C_1^{-1}e^{-\Lambda z}$이다.

**(3).** (나)에 의해 $\tau = 0$으로 둔다. $v_0 = \min(u_0, m)$이라 하고 $v$를 처음 값이 $v_0$인 해라 하자. (다)에 의해 $v \le u$이다. $y_m$은 처음 값이 $m$인 해이므로 $d(x, t) = y_m(t) - v(x, t) \ge 0$이고
$$
\begin{aligned}
\partial_td &= \operatorname{lap} d + \hat f(y_m) - \hat f(v) \\
&\le \operatorname{lap} d + L|d|
\end{aligned}
$$
이다. 곧 $d$는 $\partial_tw = \operatorname{lap} w + L|w|$의 고전적인 아랫해이고, $e^{Lt}\mathsf{H}_td_0$은 이 방정식의 $0$ 이상인 해이다. 여기서 $d_0 = m - v_0$이다. 처음 값이 같으므로 비교 원리의 항목의 (5)에 의해 $0 \le t \leq T$인 모든 시각에서, 따라서 모든 $t \ge 0$에서 $d \le e^{Lt}\mathsf{H}_td_0$이다. $0 \le d_0 \le 1$이고 $\lVert x - x_0 \rVert \le \delta$에서 $d_0 = 0$이므로 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)에 의해
$$
\begin{aligned}
(\mathsf{H}_sd_0)(x_0) &\le \int_{\lVert x \rVert > \delta} \mathsf{K}^n_{4\pi s}(x)\,dx \\
&\le 2^{n/2}e^{-\delta^2/(8s)}
\end{aligned}
$$
이다. $u(x_0, s) \ge v(x_0, s) = y_m(s) - d(x_0, s)$이므로 끝난다.

**(2).** $c < c' < c_1 < c^*$를 $c' = c + \frac{c^* - c}{3}$, $c_1 = c + \frac{2(c^* - c)}{3}$으로 둔다. $m_{c_1}$을 앞 항목의 (1)의 수라 하고 $m = \frac{1 + m_{c_1}}{2}$로 둔다. 그 (1)의 $q$와 $\ell$을 잡고 $R_0 = \dfrac{n - 1}{c_1 - c'}$, $\rho = R_0 + \ell$로 둔다. 모두 $n$, $f$, $c$만으로 정해진다.

$\lVert x - y \rVert \le \rho$에서 $u(x, t_0) \ge m$이라 하자. 앞 항목의 (2)의 함수 $v$는 $m$ 이하이고 $\lVert x \rVert \ge \rho$에서 처음 값이 $0$이므로 $u(x, t_0) \ge v(x - y, 0)$이다. 따라서 $t \ge 0$이고 $\lVert x - y \rVert \le R_0 + c't$이면
$$
u(x, t_0 + t) \ge m \quad (\ast)
$$
이다.

$\varepsilon > 0$이라 하자. $[m, 1)$에서 $f > 0$이므로 [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (4)에 의해 $y_m(s) \to 1$이다. $y_m(s) \ge 1 - \varepsilon/2$인 $s > 0$을 정하고, $2^{n/2}e^{Ls - \delta^2/(8s)} \le \varepsilon/2$인 $\delta > 0$을 정한다. $c < c'$이므로 $t_1$이 있어 $t \ge t_1$이면 $t \ge t_0 + s$이고
$$
ct + \lVert y \rVert + \delta \le c'(t - s - t_0)
$$
이다. $t \ge t_1$, $\lVert x_0 \rVert \le ct$이면 $(\ast)$에 의해 $\lVert x - x_0 \rVert \le \delta$에서 $u(x, t - s) \ge m$이고, (3)에 의해 $u(x_0, t) \ge 1 - \varepsilon$이다.

$u$가 콤팩트 집합마다 고르게 $1$로 가면, $c$마다 정해지는 $m$, $\rho$에 대하여 큰 $t_0$에서 $\lVert x \rVert \le \rho$일 때 $u(x, t_0) \ge m$이다.

**(4).** $0 \le c < c^*$이면 (2)이다. $c > c^*$이면 빠르기 $c^*$의 진행파에 (1)을 쓴다. KPP형의 값은 가장 느린 빠르기의 (3)이다.

**(5).** $\lVert e \rVert = 1$이라 하자. $\lVert x \rVert \le \rho_0$이면 $x \cdot e \le \rho_0$이므로 모든 $x$에서 $u_0(x) \le e^{\sqrt r\rho_0}e^{-\sqrt r\,x \cdot e}$이다. 앞 항목의 (4)의 (ii)를 $\lambda = \sqrt r$, $K = e^{\sqrt r\rho_0}$으로 쓰면 $\lambda + r/\lambda = 2\sqrt r$이고
$$
u(x, t) \le e^{\sqrt r\rho_0}e^{-\sqrt r(x \cdot e - 2\sqrt r\,t)}
$$
이다. $x \ne 0$이면 $e = x/\lVert x \rVert$로 잡는다. $x = 0$이면 오른쪽은 $e$에 따르지 않는다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 로지스틱형의 숫자]
$n = 1$, $f(s) = s(1 - s)$이고 $|x| \le 1$에서 $u_0(x) = 1 - |x|$, 밖에서 $u_0(x) = 0$이라 합시다. (5)를 $r = 1$, $\rho_0 = 1$로 쓰면 $u(x, t) \le e^{1 - (|x| - 2t)}$입니다. 그래서 $u = 0.01$인 점은 언제나 $|x| \le 2t + 1 + \ln 100 \approx 2t + 5.6$에 있습니다.

방정식을 수치로 풀어 $u = \frac12$과 $u = 0.01$이 되는 $x > 0$의 자리를 재면 다음과 같습니다.

| $t$ | $2t$ | $u = \frac12$ | $u = 0.01$ |
|---|---|---|---|
| $10$ | $20$ | $14.9$ | $21.4$ |
| $20$ | $40$ | $33.8$ | $40.7$ |
| $40$ | $80$ | $72.7$ | $79.8$ |
| $60$ | $120$ | $112.2$ | $119.3$ |

$t = 40$에서 $60$까지 $u = \frac12$인 자리의 평균 빠르기는 약 $1.97$입니다. 자리 자체는 $2t$보다 뒤에 있고 그 차이는 조금씩 커집니다. 정리가 말하는 것은 자리를 $t$로 나눈 값의 극한이 $2$라는 것이며, 이 차이가 어떻게 커지는지는 이 사이트에서는 증명하지 않습니다.
:::

:::example[문턱이 있는 반응항의 빠르기]
$f(s) = s(1 - s)(s - a)$, $0 < a < \frac12$이면 [[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)에 의해 진행파의 빠르기는 $\frac{1 - 2a}{\sqrt2}$입니다. 따라서 콤팩트 받침의 처음 값에서 출발한 해가 콤팩트 집합마다 $1$로 간다면 퍼짐의 빠르기는 $\frac{1 - 2a}{\sqrt2}$입니다. $a = \frac14$이면 약 $0.354$입니다. 처음 값이 작으면 해가 $1$로 가지 않을 수도 있으므로 가정을 확인해야 합니다.
:::

:::counterexample[받침이 콤팩트가 아니면 더 빠를 수 있다]
$f(s) = s(1 - s)$이고 $c > 2$라 합시다. 빠르기 $c$의 진행파 $\varphi$가 있고, 처음 값 $u_0(x) = \varphi(x)$에서 출발한 해는 $\varphi(x - ct)$입니다. 오른쪽으로 $c$의 빠르기로 나아가므로 $2 < c' < c$인 $c'$에서 $u(c't, t) = \varphi((c' - c)t) \to 1$입니다. 처음 값의 받침이 콤팩트라는 가정이 없으면 (1)의 결론은 가장 느린 진행파에 대하여 틀립니다. 처음 꼬리가 두꺼우면 멀리 있던 것이 제자리에서 자라나 나아가는 것처럼 보입니다.
:::

:::counterexample[콤팩트 집합마다 1로 간다는 가정]
$f(s) = s(1 - s)(s - \frac14)$이고 $u_0$의 최댓값이 $\frac15$이면 [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (3)에 의해 $u(x, t) \le y_{1/5}(t)$이고 오른쪽은 $0$으로 갑니다. 진행파의 빠르기는 양수이지만 이 해는 퍼지지 않습니다. (4)의 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[3차원에서 f(s) = 4s(1 − s)이고 처음 값의 받침이 콤팩트인 해가 콤팩트 집합마다 1로 간다. 시각 100에 해가 1에 가까운 곳은 대략 어떤 모양이고 반지름은 얼마인가?]
KPP형이고 $f'(0) = 4$이므로 퍼짐의 빠르기는 $2\sqrt4 = 4$입니다. 대략 반지름 $400$의 공입니다. 반지름과 $400$의 비가 $1$로 간다는 뜻이고, 차이가 작다는 뜻은 아닙니다.
:::

:::check[증명의 (2)에서 넓어지는 공 위의 하한 m을 1로 끌어올릴 때, 공의 반지름이 커지지 않아도 되는가?]
안 됩니다. (3)의 오차 $2^{n/2}e^{Ls - \delta^2/(8s)}$를 작게 하려면 점 둘레로 반지름 $\delta$만큼의 여유가 있어야 하고, $s$를 크게 할수록 $\delta$도 커야 합니다. 공이 $c' > c$의 빠르기로 커지므로 $\lVert x \rVert \le ct$인 점 둘레의 여유가 끝없이 늘어납니다.
:::
