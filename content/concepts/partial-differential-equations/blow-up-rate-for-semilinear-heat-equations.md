---
title: 폭발의 빠르기
title_en: The Blow-up Rate for a Semilinear Heat Equation
aliases: [거듭제곱 반응항의 폭발의 빠르기, 폭발 시각 가까이의 크기, 시각과 함께 늘어나는 해, 벽에서의 일차 아래 어림, blow-up rate, type I blow-up, Friedman–McLeod argument]
kind: theorem
field: partial-differential-equations
msc: ["35B44", "35K58", "35B50"]
level: grad
summary: "구간의 양 끝이 0 이고 반응항이 거듭제곱일 때, 유한한 시각에 폭발하는 해의 최댓값이 얼마나 빨리 커지는지를 다룬다. 상미분방정식보다 느리게 커질 수는 없다. 처음 값이 정상 아랫해이면 해가 시각과 함께 늘어나고, 그때 상미분방정식의 빠르기의 상수배보다 빠르지도 않다는 것을 비교 원리로 증명한다."
requires: [reaction-diffusion-equation, reaction-diffusion-on-bounded-domains, maximal-solutions-of-reaction-diffusion-equations, extreme-value-theorem-for-compact-spaces, comparison-on-space-time-regions, reflection-method-for-reaction-diffusion, real-power, regularity-and-limits-of-reaction-diffusion-solutions, mean-value-theorem, time-map-for-steady-states, convexity-by-derivatives]
proof: full
sources:
  - ref: meglioli-punzo-semigroup-criteria
    loc: "3절 Theorem 3.3, Remark 3.4, p.14"
    checked: original
    note: "반응항이 거듭제곱일 때 Theorem 3.3 의 판정에 나오는 수는 ((q − 1)T)^(−1/(q−1)) 이고(Remark 3.4), (1)의 아래쪽 한계와 같은 꼴이다. 출처의 정리는 폭발하는지를 판정하는 것이고, 이 항목과 겹치는 것은 확산을 뺀 상미분방정식과 견준다는 점이다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "13장 Theorem 13.1 과 그 뒤의 보기 (p.71), p.75 의 첫 그림"
    checked: original
    note: "f(y) = y³ 이면 디리클레 구간의 상수가 아닌 정상해가 선형화한 뜻에서 불안정하다고 적고, U″ + U³ = 0 의 길이 함수를 그린다. 예시 '정상해의 두 배에서 출발하기'의 정상해가 이 방정식의 것이다. 출처에서 본 것은 정상해 가까이의 불안정성이고, 폭발의 빠르기는 이 항목에서 잰다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$L > 0$, $p > 1$은 실수이고 $f(s) = |s|^{p-1}s$($f(0) = 0$)이다. $u_0 : [0, L] \to \mathbb{R}$는 연속이고 $u_0 \ge 0$이며 $u_0(0) = u_0(L) = 0$이다. $u$와 $T^*$는 [[reaction-diffusion-equation|반응확산 방정식]]의 디리클레 문제
$$
\begin{gathered}
\partial_tu = \partial_x^2u + f(u) \quad (0 < x < L), \\
u(0, t) = u(L, t) = 0
\end{gathered}
$$
의 처음 값이 $u_0$인 [[reaction-diffusion-on-bounded-domains|최대 해와 최대 존재 시각]]이다. $u \ge 0$이므로 $f(u) = u^p$이다. 다음이 성립한다.

1. (**이보다 느릴 수 없다**) $T^* < \infty$이면 $0 \le t < T^*$에서
   $$
   \begin{aligned}
   &\max_{[0, L]} u(\cdot, t) \\
   &\quad \ge \bigl( (p - 1)(T^* - t) \bigr)^{-\frac{1}{p-1}}
   \end{aligned}
   $$
   이다.
2. (**늘어나는 해는 이보다 빠를 수 없다**) $T^* < \infty$이고, $u_0$이 $(0, L)$에서 두 번 미분가능하며 그곳에서
   $$
   u_0'' + u_0^p \ge 0
   $$
   이라 하자. 그러면 $0 < t < T^*$이고 $0 < x < L$인 모든 점에서 $\partial_tu > 0$이다. 또 $0 < \tau < T^*$이면 $\delta > 0$이 있어 $0 \le x \le L$, $\tau \le t < T^*$에서
   $$
   \begin{gathered}
   \partial_tu \ge \delta u^p, \\
   u(x, t) \le \bigl( \delta(p - 1)(T^* - t) \bigr)^{-\frac{1}{p-1}}
   \end{gathered}
   $$
   이다.
3. (**폭발의 빠르기**) (2)의 가정 아래, $0 < \tau < T^*$이면 실수 $C \ge 1$이 있어 $\tau \le t < T^*$에서
   $$
   \begin{aligned}
   1 &\le \bigl( (p - 1)(T^* - t) \bigr)^{\frac{1}{p-1}} \\
   &\qquad \cdot \max_{[0, L]} u(\cdot, t) \le C
   \end{aligned}
   $$
   이다.
4. (**벽에서의 일차 아래 어림**) $a < b$이고, 연속함수 $w : [0, L] \times [a, b] \to \mathbb{R}$가 $w \ge 0$이며 $(0, L) \times (a, b]$에서 $C^{2,1}$이고 $\partial_tw \ge \partial_x^2w$라 하자. $a \le t \le b$인 모든 $t$에서 $w(\frac{L}{2}, t) > 0$이면, $c > 0$이 있어 $0 \le x \le L$에서
   $$
   w(x, b) \ge c\min(x, L - x)
   $$
   이다.
:::

:::english
Let $L > 0$ and $p > 1$ be real numbers and $f(s) = |s|^{p-1}s$ with $f(0) = 0$. Let $u_0 : [0, L] \to \mathbb{R}$ be continuous with $u_0 \ge 0$ and $u_0(0) = u_0(L) = 0$. Let $u$ and $T^*$ be the maximal solution with initial value $u_0$ and its maximal existence time for the Dirichlet problem of the reaction-diffusion equation $\partial_tu = \partial_x^2u + f(u)$ for $0 < x < L$, $u(0, t) = u(L, t) = 0$. Since $u \ge 0$, $f(u) = u^p$. The following hold.

1. (**It cannot be slower**) If $T^* < \infty$, then for $0 \le t < T^*$
   $$
   \begin{aligned}
   &\max_{[0, L]} u(\cdot, t) \\
   &\quad \ge \bigl( (p - 1)(T^* - t) \bigr)^{-\frac{1}{p-1}}.
   \end{aligned}
   $$
2. (**Increasing solutions cannot be faster**) Let $T^* < \infty$ and let $u_0$ be twice differentiable on $(0, L)$ with $u_0'' + u_0^p \ge 0$ there. Then $\partial_tu > 0$ for $0 < t < T^*$ and $0 < x < L$. Moreover, for $0 < \tau < T^*$ there is $\delta > 0$ such that for $0 \le x \le L$ and $\tau \le t < T^*$
   $$
   \begin{gathered}
   \partial_tu \ge \delta u^p, \\
   u(x, t) \le \bigl( \delta(p - 1)(T^* - t) \bigr)^{-\frac{1}{p-1}}.
   \end{gathered}
   $$
3. (**The blow-up rate**) Under the assumptions of (2), for $0 < \tau < T^*$ there is a real number $C \ge 1$ such that for $\tau \le t < T^*$
   $$
   \begin{aligned}
   1 &\le \bigl( (p - 1)(T^* - t) \bigr)^{\frac{1}{p-1}} \\
   &\qquad \cdot \max_{[0, L]} u(\cdot, t) \le C.
   \end{aligned}
   $$
4. (**Linear lower bound at the walls**) Let $a < b$ and let the continuous function $w : [0, L] \times [a, b] \to \mathbb{R}$ satisfy $w \ge 0$, be $C^{2,1}$ on $(0, L) \times (a, b]$ and satisfy $\partial_tw \ge \partial_x^2w$ there. If $w(\frac{L}{2}, t) > 0$ for all $t$ with $a \le t \le b$, then there is $c > 0$ with $w(x, b) \ge c\min(x, L - x)$ for $0 \le x \le L$.
:::

## 직관

확산이 없으면 $y' = y^p$이고, 시각 $T$에서 폭발하는 해는 $\bigl( (p - 1)(T - t) \bigr)^{-1/(p-1)}$입니다. 확산이 있어도 가장 큰 값은 이 상미분방정식보다 빨리 자라지 못합니다. 그래서 남은 시간 안에 폭발하려면 지금 이미 충분히 커야 합니다. 이것이 (1)이고, 아래쪽 어림입니다.

위쪽 어림은 다른 이야기입니다. 해가 지금 아주 높은데도 확산에 깎여 오래 버티다가 나중에 폭발하는 일이 없다는 말이기 때문입니다. (2)는 해가 모든 자리에서 늘어나는 경우에 그것을 보입니다. 늘어나는 빠르기 $\partial_tu$는 선형방정식을 만족하고, $\delta u^p$은 그 방정식의 아랫해입니다. 한 시각에 $\partial_tu \ge \delta u^p$이면 그 뒤로도 그렇습니다. 그러면 자리마다 $u' \ge \delta u^p$이라는 상미분방정식의 부등식이 생기고, 남은 시간에 견주어 너무 높으면 $T^*$보다 먼저 폭발해야 하므로 높이가 눌립니다.

한 시각에 $\partial_tu \ge \delta u^p$인 $\delta$를 찾을 때는 벽이 문제입니다. 벽에서는 양쪽이 모두 $0$이므로 얼마나 빨리 $0$으로 가는지를 견주어야 합니다. (4)가 $\partial_tu$는 벽까지의 거리에 비례하는 만큼은 된다고 말해 주고, $u^p$은 그보다 작습니다.

## 증명

:::idea
$w = \partial_tu$가 양수임을 보인 뒤, $J = w - \delta u^p$이 만족하는 선형방정식에 비교 원리를 쓴다. 시작하는 시각의 $J \ge 0$은 (4)에서 얻는다.
:::

:::hint
$\partial_t(u^p) - \partial_x^2(u^p)$을 계산해 보라. $(\partial_xu)^2$이 붙은 항의 부호가 도움이 된다.
:::

:::hint
(4)에서는 $e^{Kx - K^2(b - t)} - 1$이 열방정식의 해라는 것을 쓴다. $t = a$에서 이 함수가 $0 \le x \le \frac{L}{2}$에서 $0$ 이하가 되도록 $K$를 크게 잡는다.
:::

:::proof
**(1).** 디리클레 문제의 (3)에 의해 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (5)를 쓸 수 있고, $|f(s)| = |s|^p$이다. $u$는 (2)의 (iii)에 의해 $[0, L] \times [0, T^*)$에서 연속이므로 상한은 최댓값이다.

**(4).** $m = \min_{a \le t \le b} w(\frac{L}{2}, t)$라 하면 [[extreme-value-theorem-for-compact-spaces|최솟값이 있으므로]] $m > 0$이다. $K = \frac{L}{2(b - a)}$, $\varepsilon = me^{-KL/2}$으로 두고 $0 \le x \le \frac{L}{2}$, $a \le t \le b$에서
$$
\zeta(x, t) = \varepsilon\bigl( e^{Kx - K^2(b - t)} - 1 \bigr)
$$
이라 하자. $\partial_t\zeta = \partial_x^2\zeta$이다. $x = 0$에서 $\zeta \le 0 \le w$이고, $x = \frac{L}{2}$에서 $\zeta \le \varepsilon e^{KL/2} = m \le w$이다. $t = a$에서는 지수가 $Kx - K \cdot \frac{L}{2} \le 0$이므로 $\zeta \le 0 \le w$이다. [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (4)에 의해 $\zeta \le w$이고, $t = b$에서
$$
w(x, b) \ge \varepsilon(e^{Kx} - 1) \ge \varepsilon Kx
$$
이다. $w(L - x, t)$도 같은 가정을 만족하고 $m$이 같으므로 $\frac{L}{2} \le x \le L$에서 $w(x, b) \ge \varepsilon K(L - x)$이다. $c = \varepsilon K$로 둔다.

**(2)의 첫째 주장.** $u_0 = 0$이면 $T^* = \infty$이므로 $u_0$은 $0$이 아니다. 비교 원리의 (1)에 의해 $u_0$은 정상 아랫해이므로 디리클레 문제의 (5)에 의해 $u(\cdot, h) \ge u_0$이다($0 < h < T^*$). $u(x, t + h)$는 처음 값이 $u(\cdot, h)$인 해이므로 그 (4)에 의해 $u(x, t + h) \ge u(x, t)$이다. 따라서 $w = \partial_tu$는 $0$ 이상이다.

$f(0) = 0$이므로 [[reflection-method-for-reaction-diffusion|반사법]]의 (2)에 의해 $u$는 $0 < T < T^*$마다 $C^{2,1}([0, L] \times (0, T])$에 든다. 그래서 $w$는 $[0, L] \times (0, T^*)$에서 연속이고, 두 끝에서 $u = 0$이므로 $w = 0$이다(안쪽의 $u(x, t) - u(x, t') = \int_{t'}^tw(x, \cdot)$에서 $x$를 끝으로 보낸다). 비교 원리의 (6)을 $0$과 $u$에 쓰면 $0 < t < T^*$일 때 $(0, L)$에서 $u > 0$이다. $f$는 $(0, \infty)$에서 [[real-power|매끄러우므로]], [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (5)에 의해 $u$는 $(0, L) \times (0, T^*)$에서 매끄럽다. 방정식을 $t$로 미분하면 그곳에서
$$
\partial_tw = \partial_x^2w + pu^{p-1}w \quad (\ast)
$$
이다.

어떤 $0 < x_1 < L$과 $0 < t_1 < T^*$에서 $w(x_1, t_1) = 0$이라 하자. $0 < t_0 < t_1$인 $t_0$마다, $[t_0, t_1]$에서 $0$과 $w$는 반응항이 $pu^{p-1}s$인 방정식의 해이고 $0 \le w$이다. $w(\cdot, t_0)$이 어디선가 양수이면 비교 원리의 (6)에 의해 $w(x_1, t_1) > 0$이 되어 어긋난다. 따라서 $0 < t_0 < t_1$인 모든 $t_0$에서 $w(\cdot, t_0) = 0$이고, $u$는 $0 < t < t_1$에서 $t$에 따르지 않는 함수 $\Phi$이다. $\Phi$는 정상해이고, $\Phi$에서 출발한 해는 모든 시각에서 $\Phi$이다. 그러면 $T^* = \infty$가 되어 가정에 어긋난다.

**(2)의 둘째 주장.** $0 < \tau < T^*$라 하자. $[0, L] \times [\frac{\tau}{2}, \tau]$에서 $w$는 연속이고 $0$ 이상이며, $(\ast)$에 의해 안쪽에서 $\partial_tw \ge \partial_x^2w$이고, 방금 보인 것에 의해 $w(\frac{L}{2}, t) > 0$이다. (4)에 의해 $c > 0$이 있어
$$
w(x, \tau) \ge c\min(x, L - x)
$$
이다. 한편 $\partial_xu(\cdot, \tau)$는 $[0, L]$에서 유계이고 $u$는 두 끝에서 $0$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $C_0 > 0$이 있어 $u(x, \tau) \le C_0\min(x, L - x)$이다. $M = \max u(\cdot, \tau) > 0$이라 하면 $u(x, \tau)^p \le M^{p-1}C_0\min(x, L - x)$이므로
$$
\delta = \frac{c}{M^{p-1}C_0}
$$
로 두면 $w(\cdot, \tau) \ge \delta u(\cdot, \tau)^p$이다.

$J = w - \delta u^p$이라 하자. 안쪽에서
$$
\begin{aligned}
&\partial_t(u^p) - \partial_x^2(u^p) \\
&\ = pu^{p-1}(\partial_tu - \partial_x^2u) \\
&\quad - p(p - 1)u^{p-2}(\partial_xu)^2 \\
&\ = pu^{p-1} \cdot u^p \\
&\quad - p(p - 1)u^{p-2}(\partial_xu)^2
\end{aligned}
$$
이므로 $(\ast)$와 합치면
$$
\begin{aligned}
&\partial_tJ - \partial_x^2J - pu^{p-1}J \\
&\quad = \delta p(p - 1)u^{p-2}(\partial_xu)^2 \ge 0
\end{aligned}
$$
이다. $\tau < T' < T^*$라 하자. $J$는 $[0, L] \times [\tau, T']$에서 연속이고 두 끝에서 $0$이며 $t = \tau$에서 $0$ 이상이다. $0$과 $J$에 반응항이 $pu^{p-1}s$인 방정식의 비교 원리의 (4)를 쓰면($u$가 유계이므로 $s$에 대하여 립시츠이다) $J \ge 0$이다. $T'$은 임의이므로 $\tau \le t < T^*$에서 $\partial_tu \ge \delta u^p$이다.

$0 < x < L$을 고정하자. $\tau \le t < T^*$에서
$$
\begin{aligned}
&\partial_t\bigl( u^{1-p} \bigr) = -(p - 1)u^{-p}\,\partial_tu \\
&\quad \le -\delta(p - 1)
\end{aligned}
$$
이므로 $t < t' < T^*$이면
$$
\begin{aligned}
u(x, t)^{1-p} &\ge u(x, t')^{1-p} \\
&\quad + \delta(p - 1)(t' - t) \\
&\ge \delta(p - 1)(t' - t)
\end{aligned}
$$
이다. $t' \to T^*$로 보내고 정리하면 둘째 부등식이다. 두 끝에서는 왼쪽이 $0$이다.

**(3).** 왼쪽 부등식은 (1)이고, 오른쪽은 (2)에서 $C = \delta^{-1/(p-1)}$로 둔 것이다. 왼쪽 부등식이 있으므로 $C \ge 1$이다.
:::

## 예시와 반례

:::example[정상해의 두 배에서 출발하기]
$p = 3$, $L = \pi$이고 $U$는 $-U'' = U^3$의 양의 정상해라 합시다. [[time-map-for-steady-states|길이 함수]]의 (6)의 (ii)에 의해 하나뿐이고 최댓값은 약 $1.1803$입니다. $u_0 = 2U$이면
$$
u_0'' + u_0^3 = -2U^3 + 8U^3 \ge 0
$$
이므로 (2)의 미분 부등식이 성립합니다.

폭발하는 것도 확인합시다. $2U$가 정상 아랫해이므로 해가 있는 동안 $u \ge 2U$입니다. $y(t) = \int_0^L uU$를 미분하고 부분적분하면 $y' = \int_0^L uU(u^2 - U^2) \ge \frac{3}{4}\int_0^L u^3U$입니다. [[convexity-by-derivatives|세제곱의 접선]]으로 얻는 부등식 $\int_0^L u^3U \ge y^3\bigl( \int_0^L U \bigr)^{-2}$을 넣으면 $y' \ge \gamma y^3$인 $\gamma > 0$이 있습니다. $y(0) > 0$이므로 $T^* < \infty$입니다.

계산하면 $T^*$는 약 $0.1131$입니다. (1)이 처음 시각에 주는 아래쪽 한계는 $\frac{1}{2(2.3607)^2} \approx 0.0897$입니다. $\max u$에 $\sqrt{2(T^* - t)}$를 곱한 값은 다음과 같습니다.

| $t/T^*$ | $0$ | $0.25$ | $0.5$ | $0.75$ | $0.9$ | $0.99$ |
|---|---|---|---|---|---|---|
| 곱 | $1.12$ | $1.11$ | $1.10$ | $1.08$ | $1.06$ | $1.04$ |

(3)대로 $1$ 이상이고 유계입니다. 계산에서는 $1$로 다가가는 듯 보이지만, (3)이 말하는 것은 두 상수 사이에 있다는 것까지입니다.
:::

:::example[벽이 없으면 곱이 꼭 1 일 수 있다]
온 공간이나 노이만 조건에서 처음 값이 양의 상수이면 해는 $\bigl( (p - 1)(T^* - t) \bigr)^{-1/(p-1)}$이고 (3)의 곱은 늘 $1$입니다. 디리클레 조건에서는 그런 해가 없습니다. 벽에 가까운 자리의 값은 $0$에 가까우므로, 같은 시각에 모든 자리가 같은 빠르기로 커질 수 없습니다. (3)은 가장 큰 값에 대한 말이고, 자리마다 그렇다는 말이 아닙니다.
:::

:::counterexample[미분 부등식이 없으면 해가 늘어나지 않을 수 있다]
$p = 2$, $L = \pi$, $u_0 = A\sin x$라 합시다. $u_0'' + u_0^2 = A\sin x\,(A\sin x - 1)$은 벽 가까이에서 음수이므로, $A > 0$이 아무리 커도 (2)의 가정은 성립하지 않습니다. $A$가 크면 해는 폭발하지만 처음에는 벽 가까이의 값이 줄어듭니다. 이런 처음 값에 대해 (1)은 그대로 쓸 수 있고, (2)와 (3)은 아무 말도 하지 않습니다. 위쪽 어림이 거짓이라는 뜻은 아닙니다. 이 항목의 증명이 닿지 않을 뿐입니다.
:::

## 확인 질문

:::check[(2)에서 $T^* < \infty$라는 가정을 빼고, $u_0$이 양의 정상해 $U$이면 결론 가운데 무엇이 깨지는가?]
$u_0'' + u_0^p = 0$이므로 미분 부등식은 성립하지만 해는 늘 $U$이고 $\partial_tu = 0$입니다. 그래서 $\partial_tu > 0$도, $\partial_tu \ge \delta u^p$인 $\delta > 0$도 없습니다. 증명에서는 $\partial_tu$가 한 점에서 $0$이면 해가 정상해라는 데까지 가고, 거기서 $T^* < \infty$에 어긋난다는 것을 썼습니다.
:::

:::check[(4)에서 $w$가 양수라는 가정을 가운데 한 자리에서만 두었다. 시각 $b$에서만 $w(\frac{L}{2}, b) > 0$이라고 가정하면 증명의 어디가 막히는가?]
$m$이 $0$일 수 있습니다. 비교에 쓰는 함수 $\zeta$는 $x = \frac{L}{2}$인 변에서 시각 $a$부터 $b$까지 줄곧 $w$ 이하여야 하는데, 어느 시각에 $w(\frac{L}{2}, t) = 0$이면 그런 $\varepsilon > 0$을 잡을 수 없습니다. 이때는 $w(\frac{L}{2}, \cdot)$이 양수인 더 짧은 구간 $[a', b]$를 잡으면 됩니다. 연속이므로 그런 $a' < b$가 있습니다.
:::
