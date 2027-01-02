---
title: 결맞은 상태
title_en: Coherent States
aliases: [결맞음 상태, 압착 상태, 움직이는 가우스 파동묶음, coherent state, squeezed state, Gaussian states]
kind: proposition
field: partial-differential-equations
msc: ["81Q05", "81R30", "35J10"]
level: grad
summary: 조화진동자에서 퍼지지 않고 고전역학의 구슬처럼 움직이는 파동묶음을 식으로 적는다. 내림 작용소의 고유벡터가 바로 이것들이고 준위의 분포가 푸아송 분포라는 것을 증명하며, 이차식인 퍼텐셜이면 시간에 따라 변하더라도 가우스 함수가 가우스 함수로 남는다는 것을 고전역학의 방정식의 해로 적는다.
requires: [quantum-harmonic-oscillator, schrodinger-equation-and-probability-current, symmetries-of-the-schrodinger-equation, uncertainty-principle-in-l2, gaussian-integral-examples, free-schrodinger-propagator]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[10.2] The classical equations of motion (p.52), 식 (10.13)–(10.15)"
    checked: original
    note: "출처는 가장 좁은 파동묶음에서는 자리와 속도의 평균이 고전역학의 방정식을 어림으로 만족하고, 전기장과 자기장이 일정하면 정확하다고 적는다. 이 항목은 퍼텐셜이 이차식일 때 정확하다는 것을 해의 식으로 보인다. (1)–(5)의 진술의 꼴과 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "5장, Time evolution of the oscillator (pp.98–99), 식 (82)–(93)"
    checked: original
    note: "하이젠베르크 표현에서 조화진동자의 자리, 운동량, 내림 작용소가 시각에 따라 바뀌는 식을 얻고, 고전역학의 식과 같다고 적는다. (1)의 q(t), p(t)와 (2)의 α(t) = e^{−it}α(0) 은 이 작용소의 식 (92), (93), (88)과 같은 모양이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$e_n = J\eta_n$, $c_n$, $\mathcal{X}$, 내림 작용소 $\mathsf{a}$, 유니터리 군 $U$는 [[quantum-harmonic-oscillator|양자 조화진동자]]의 것이고, 방정식은 $n = 1$인 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]이다. $q_0, p_0 \in \mathbb{R}$에 대하여
$$
\begin{aligned}
q(t) &= q_0\cos t + p_0\sin t, \\
p(t) &= q'(t) = -q_0\sin t + p_0\cos t
\end{aligned}
$$
로 둔다. 이것은 $q'' = -q$의 해이다. $q = q(t)$, $p = p(t)$로 줄여
$$
\begin{aligned}
u(x, t) &= \pi^{-1/4}\exp\Bigl(ipx - \frac{ipq}{2} \\
&\qquad - \frac{it}{2} - \frac{(x - q)^2}{2}\Bigr)
\end{aligned}
$$
라 하고, 각 시각의 $u(\cdot, t)$가 주는 원소를 **결맞은 상태**(coherent state)라 한다. $\mu = \frac12(q_0^2 + p_0^2)$이라 하자. $\frac12(q^2 + p^2)$은 $t$에 따라 변하지 않으므로 늘 $\mu$이다.

다음이 성립한다.

1. (**고전역학의 길을 따라 움직인다**) $w$가 $\mathbb{R}^2$에서 퍼텐셜이 $\frac12x^2$인 방정식의 해이면 $e^{i(px - pq/2)}w(x - q, t)$도 그렇다. 특히 $u$는 해이고
   $$
   |u(x, t)|^2 = \pi^{-1/2}e^{-(x - q(t))^2}
   $$
   이다. 모든 $t$에서 $Ju(\cdot, t) = U(t)Ju(\cdot, 0)$이다.
2. (**내림 작용소의 고유벡터**) $\alpha(t) = \frac{1}{\sqrt2}(q(t) + ip(t))$이면 $\alpha(t) = e^{-it}\alpha(0)$이고 $\mathsf{a}Ju(\cdot, t) = \alpha(t)Ju(\cdot, t)$이다. 거꾸로 $\alpha \in \mathbb{C}$이고 $v \in \mathcal{X}$가 $\mathsf{a}v = \alpha v$를 만족하면 $v$는 $q_0 + ip_0 = \sqrt2\alpha$인 $Ju(\cdot, 0)$의 상수배이다.
3. (**준위의 분포**) 모든 $n \ge 0$과 $t$에서
   $$
   \begin{aligned}
   &c_n(Ju(\cdot, t)) \\
   &\quad = e^{-it/2}e^{-\mu/2}\frac{\alpha(t)^n}{\sqrt{n!}}, \\
   &|c_n(Ju(\cdot, t))|^2 = e^{-\mu}\frac{\mu^n}{n!}
   \end{aligned}
   $$
   이다($0^0 = 1$). 에너지의 평균 $\sum_n(n + \frac12)|c_n|^2$은 $\mu + \frac12$이다.
4. (**불확정성**) $u(\cdot, t)$의 자리와 운동량의 평균은 $q(t)$와 $p(t)$이고, 두 분산은 모든 $t$에서 $\frac12$이다. 곧 [[uncertainty-principle-in-l2|불확정성 부등식]]의 등호가 늘 성립한다.
5. (**이차식인 퍼텐셜**) $I$가 열린구간이고 $\kappa, g : I \to \mathbb{R}$가 연속이며, $q : I \to \mathbb{R}$와 $z : I \to \mathbb{C}$가 두 번 연속미분가능하고 $I$에서
   $$
   \begin{aligned}
   q'' &= -\kappa q + g, \quad z'' = -\kappa z
   \end{aligned}
   $$
   라 하자. $\varpi = \operatorname{Im}(z'\overline z)$는 상수이다. $\varpi > 0$이면 $z$는 $0$이 되지 않는다. $z^{-1/2}$을 $I$에서 연속인 제곱근으로 하나 잡고, $\theta : I \to \mathbb{R}$가 $\theta' = \frac12\bigl((q')^2 - \kappa q^2\bigr)$을 만족하게 잡으면
   $$
   \begin{aligned}
   &u(x, t) = z(t)^{-1/2}e^{i(q'(t)x - \theta(t))} \\
   &\ \cdot \exp\Bigl(\frac{iz'(t)}{2z(t)}(x - q(t))^2\Bigr)
   \end{aligned}
   $$
   는 $\mathbb{R} \times I$에서 퍼텐셜이 $\frac12\kappa(t)x^2 - g(t)x$인 방정식의 해이고
   $$
   \begin{aligned}
   &|u(x, t)|^2 \\
   &\ = \frac{1}{|z(t)|}\exp\Bigl(-\frac{\varpi(x - q(t))^2}{|z(t)|^2}\Bigr)
   \end{aligned}
   $$
   이다. 이 확률밀도를 적분이 $1$이 되게 상수로 나누면 평균이 $q(t)$이고 분산이 $\frac{|z(t)|^2}{2\varpi}$인 가우스 분포이다.
:::

:::english
For $q_0, p_0 \in \mathbb{R}$ let $q(t) = q_0\cos t + p_0\sin t$, $p = q'$, $\mu = \frac12(q_0^2 + p_0^2)$. The **coherent state** is given by $u(x, t) = \pi^{-1/4}\exp\bigl(ipx - \frac{ipq}2 - \frac{it}2 - \frac{(x - q)^2}2\bigr)$.

1. (**It follows the classical path**) If $w$ solves the oscillator equation, so does $e^{i(px - pq/2)}w(x - q, t)$. In particular $u$ is a solution, $|u|^2 = \pi^{-1/2}e^{-(x - q(t))^2}$, and $Ju(\cdot, t) = U(t)Ju(\cdot, 0)$.
2. (**Eigenvectors of the lowering operator**) With $\alpha = (q + ip)/\sqrt2$ one has $\alpha(t) = e^{-it}\alpha(0)$ and $\mathsf{a}u = \alpha u$. Conversely every solution in $\mathcal{X}$ of $\mathsf{a}v = \alpha v$ is a multiple of the coherent state with $q_0 + ip_0 = \sqrt2\alpha$.
3. (**Distribution over the levels**) $c_n = e^{-it/2}e^{-\mu/2}\alpha(t)^n/\sqrt{n!}$, so $|c_n|^2 = e^{-\mu}\mu^n/n!$; the mean energy is $\mu + \frac12$.
4. (**Uncertainty**) Position and momentum have means $q(t)$, $p(t)$ and variance $\frac12$ each, at all times.
5. (**Quadratic potentials**) Let $q'' = -\kappa q + g$ and $z'' = -\kappa z$ with $z$ complex valued. Then $\varpi = \operatorname{Im}(z'\overline z)$ is constant. If $\varpi > 0$ and $\theta' = \frac12((q')^2 - \kappa q^2)$, then $z^{-1/2}e^{i(q'x - \theta)}\exp\bigl(\frac{iz'}{2z}(x - q)^2\bigr)$ solves the equation with potential $\frac12\kappa(t)x^2 - g(t)x$, and its density is Gaussian with mean $q$ and variance $|z|^2/(2\varpi)$.
:::

## 직관

준위 하나의 상태는 시간이 지나도 확률밀도가 꼼짝하지 않습니다. 그렇다면 흔들리는 구슬은 어디에 있습니까? 답은 여러 준위를 알맞게 겹친 상태입니다. 바닥 상태의 봉우리를 그대로 들어 옆으로 옮겨 놓으면, 봉우리는 모양을 바꾸지 않고 고전역학의 구슬과 똑같이 오갑니다.

자유 공간에서는 봉우리가 저절로 퍼집니다. 여기서 퍼지지 않는 까닭은 용수철이 가장자리를 가운데로 당겨 퍼지려는 경향을 꼭 맞게 막기 때문입니다. 봉우리의 너비가 꼭 맞지 않으면 너비도 숨을 쉬듯 늘었다 줄었다 합니다. (5)는 그 너비까지도 고전역학의 방정식 $z'' = -\kappa z$가 정한다는 것을 보여 줍니다.

내림 작용소는 에너지를 한 칸 떼어 냅니다. 그런데 결맞은 상태는 한 칸을 떼어 내도 그대로입니다. 레이저의 빛이 이런 상태여서, 빛알 하나를 재어 없애도 남은 빛의 모양이 바뀌지 않습니다.

:::figure{name="coherent-states" alt="위 그림에는 포물선 모양의 퍼텐셜과 오른쪽에 있는 확률밀도의 봉우리가 있고, 포물선 위의 구슬이 봉우리의 가운데와 같은 자리에 있다. 아래 그림은 시각이 아래로 흐르는 그림으로, 너비가 일정한 띠가 좌우로 한 번 오간다."}
$p_0 = 0$이고 처음 상태가 $e^{-(x - q_0)^2/(2s^2)}$의 상수배일 때 (5)의 식을 그렸습니다. 아래 그림의 띠는 평균 $q(t)$에서 양쪽으로 표준편차만큼입니다. 시각 $t$를 바꾸면 봉우리가 구슬과 함께 오갑니다. $s = 1$이면 결맞은 상태여서 너비가 그대로이고, $s$를 바꾸면 너비가 숨 쉬듯 변합니다. 퍼텐셜의 세로 눈금은 확률밀도와 다릅니다.
:::

## 증명

:::idea
가속하는 좌표계로 옮기면 이차식인 퍼텐셜은 이차식으로 남는다. 계수는 내림 작용소의 고유벡터라는 것에서 나오는 점화식으로 구한다.
:::

:::hint
(3)에서 $\langle \mathsf{a}v, e_n \rangle = \sqrt{n + 1}\,c_{n+1}(v)$를 쓴다.
:::

:::hint
(5)에서는 $q = 0$, $g = 0$인 경우를 먼저 본다. $C(t)e^{-m(t)x^2/2}$을 넣으면 $m$의 방정식이 나오고 $m = -iz'/z$로 놓으면 선형이 된다.
:::

:::proof
**1의 증명.** [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (6)에서 $\theta = \frac12pq$로 놓는다. $\theta' = \frac12(p'q + pq') = \frac12(p^2 - q^2)$이므로 새 퍼텐셜은
$$
\begin{aligned}
&\tfrac12(x - q)^2 - q''x + \theta' - \tfrac12p^2 \\
&\quad = \tfrac12x^2 - qx + \tfrac12q^2 + qx - \tfrac12q^2 \\
&\quad = \tfrac12x^2
\end{aligned}
$$
이다. $w = e^{-it/2}\eta_0(x)$가 해이고([[quantum-harmonic-oscillator|양자 조화진동자]]의 (2)와 슈뢰딩거 방정식과 확률흐름의 (4)), $u$는 이것을 옮긴 것이다. 마지막 식은 (3)에서 보인다.

**2의 증명.** $(q_0 + ip_0)e^{-it} = q(t) + ip(t)$이다. $\partial_xu = (ip - (x - q))u$이므로 $\frac{1}{\sqrt2}(xu + \partial_xu) = \frac{1}{\sqrt2}(q + ip)u$이다. $u(\cdot, t)$는 급감소함수이므로 $\mathcal{X}$의 원소를 준다.

거꾸로 $v \in \mathcal{X}$이고 $\mathsf{a}v = \alpha v$라 하자. 양자 조화진동자의 (1)과 부분적분에 의해 $\langle \mathsf{a}v, e_n \rangle = \langle v, \mathsf{a}^*e_n \rangle = \sqrt{n + 1}\,c_{n+1}(v)$이므로
$$
c_{n+1}(v) = \frac{\alpha}{\sqrt{n + 1}}c_n(v)
$$
이다. 따라서 $c_n(v) = \frac{\alpha^n}{\sqrt{n!}}c_0(v)$이고, $v$는 $c_0(v)$로 정해진다. 적은 결맞은 상태도 같은 점화식을 만족하고 $0$이 아니므로 그 $c_0$은 $0$이 아니다. 그러므로 $v$는 그것의 상수배이다.

**3의 증명.** $v = Ju(\cdot, t)$라 하자. (2)에서 $c_n(v) = \frac{\alpha(t)^n}{\sqrt{n!}}c_0(v)$이다. $c_0(v)$를 계산하자.
$$
\begin{aligned}
&-\frac{(x - q)^2}{2} - \frac{x^2}{2} + ipx - \frac{ipq}{2} \\
&\quad = -\Bigl(x - \frac q2\Bigr)^2 - \frac{q^2}{4} \\
&\qquad + ip\Bigl(x - \frac q2\Bigr)
\end{aligned}
$$
이고, $\pi^{-1/2}\int e^{-s^2 + ips}ds = e^{-p^2/4}$이다([[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (1)에서 $n = 1$, $z = \frac1\pi$로 놓고 $\xi = -\frac{p}{2\pi}$에서 읽는다). 따라서 $c_0(v) = e^{-it/2}e^{-(q^2 + p^2)/4} = e^{-it/2}e^{-\mu/2}$이다. $|\alpha(t)|^2 = \mu$이므로 둘째 식이 나오고
$$
\begin{aligned}
&\sum_{n=0}^{\infty}\Bigl(n + \frac12\Bigr)e^{-\mu}\frac{\mu^n}{n!} = \mu + \frac12
\end{aligned}
$$
이다. 또 $\alpha(t)^n = e^{-int}\alpha(0)^n$이므로 $c_n(Ju(\cdot, t)) = e^{-i(n + \frac12)t}c_n(Ju(\cdot, 0))$이고, 이것은 $U(t)Ju(\cdot, 0)$의 계수이다. (1)의 마지막 식이 증명되었다.

**4의 증명.** 자리의 분포는 (1)의 가우스 분포이고 평균은 $q$, 분산은 $\frac12$이다([[gaussian-integral-examples|가우스 적분으로 구하는 적분]]의 (3)). $-i\partial_xu - pu = i(x - q)u$이므로 운동량의 평균은 $p + i\int(x - q)|u|^2dx = p$이고 분산은 $\int(x - q)^2|u|^2dx = \frac12$이다.

**5의 증명.** $(z'\overline z)' = -\kappa|z|^2 + |z'|^2$은 실수이므로 $\varpi$는 상수이다. $z(t) = 0$인 $t$가 있으면 $\varpi = 0$이므로, $\varpi > 0$이면 $z$는 $0$이 되지 않는다.

$m = -\frac{iz'}{z}$라 하자. $m' = -\frac{iz''}{z} + \frac{i(z')^2}{z^2} = i\kappa - im^2$이다. $w(x, t) = z^{-1/2}e^{-mx^2/2}$이라 하면 $(z^{-1/2})' = -\frac{z'}{2z}z^{-1/2} = -\frac{im}{2}z^{-1/2}$이므로
$$
\begin{aligned}
\frac{i\partial_tw}{w} &= \frac m2 - \frac i2m'x^2 \\
&= \frac m2 + \frac12(\kappa - m^2)x^2, \\
-\frac{\partial_x^2w}{2w} &= \frac m2 - \frac12m^2x^2
\end{aligned}
$$
이다. 곧 $w$는 퍼텐셜이 $\frac12\kappa x^2$인 방정식의 해이다. 여기에 다시 대칭의 (6)을 쓰면 $u(x, t) = e^{i(q'x - \theta)}w(x - q, t)$의 퍼텐셜은
$$
\begin{aligned}
&\tfrac12\kappa(x - q)^2 - q''x + \theta' - \tfrac12(q')^2 \\
&\quad = \tfrac12\kappa x^2 - (\kappa q + q'')x \\
&\qquad + \tfrac12\kappa q^2 + \theta' - \tfrac12(q')^2 \\
&\quad = \tfrac12\kappa x^2 - gx
\end{aligned}
$$
이다. $\operatorname{Re}m = \operatorname{Im}\frac{z'}{z} = \frac{\varpi}{|z|^2}$이므로 확률밀도의 식이 나온다.
:::

:::remark[(5)를 쓰는 순서]
퍼텐셜이 $\frac12\kappa(t)x^2 - g(t)x$이고 처음 상태가 가우스 함수이면 편미분방정식을 풀 필요가 없습니다. 처음의 평균 자리와 평균 운동량으로 $q$를, 처음의 너비로 $z$를 정하여 상미분방정식 둘만 풉니다. 처음 상태가 $e^{-x^2/(2s^2)}$의 상수배이면 $z(0) = s$, $z'(0) = \frac is$로 잡습니다. 그러면 $\varpi = 1$입니다. 퍼텐셜에 삼차 이상의 항이 있으면 가우스 함수는 가우스 함수로 남지 않고, 이 방법은 봉우리가 좁은 동안만 쓸 수 있는 어림이 됩니다.
:::

## 예시와 반례

:::example[높이 들어 올린 봉우리]
$q_0 = 5$, $p_0 = 0$이면 $\mu = 12.5$입니다. 바닥 상태에서 발견할 확률은 $e^{-12.5}$, 곧 약 $3.7 \times 10^{-6}$이고, 가장 잘 나오는 준위는 $n = 12$로 그 확률은 약 $0.113$입니다. $9 \le n \le 16$인 준위에 들어 있을 확률이 약 $0.744$입니다. 평균 에너지 $13$은 고전역학의 에너지 $12.5$에 바닥의 $\frac12$을 더한 것입니다.
:::

:::example[너비가 숨 쉬는 상태]
$\kappa = 1$, $g = 0$, $q = 0$이고 $z(t) = s\cos t + \frac is\sin t$이면 $\varpi = 1$이고 분산은
$$
\frac12\bigl(s^2\cos^2t + s^{-2}\sin^2t\bigr)
$$
입니다. $s = 2$이면 분산은 $2$에서 시작하여 $t = \frac\pi2$에서 $\frac18$까지 줄었다가 $t = \pi$에서 다시 $2$가 됩니다. 이런 것을 **압착 상태**(squeezed state)라 합니다. $s = 1$일 때만 너비가 변하지 않습니다.
:::

:::example[용수철이 없으면 자유 입자입니다]
$\kappa = g = 0$이면 $q = q_0 + p_0t$이고 $z = s + \frac{it}{s}$입니다. 분산은 $\frac12\bigl(s^2 + \frac{t^2}{s^2}\bigr)$이고, 퍼지는 가우스 파동묶음이 됩니다. 하나의 식이 퍼지는 경우와 퍼지지 않는 경우를 모두 담고 있습니다.
:::

:::counterexample[올림 작용소에는 고유벡터가 없습니다]
$v \in \mathcal{X}$이고 $\mathsf{a}^*v = \alpha v$이면 $\langle \mathsf{a}^*v, e_0 \rangle = 0$이므로 $\alpha c_0(v) = 0$이고, $n \ge 1$에서 $\sqrt n\,c_{n-1}(v) = \alpha c_n(v)$입니다. $\alpha \ne 0$이면 $c_0 = 0$에서 차례로 모든 $c_n$이 $0$이고, $\alpha = 0$이어도 모든 $c_{n-1}$이 $0$입니다. 따라서 $v = 0$입니다.
:::

## 확인 질문

:::check[$q_0 = p_0 = 0$이면 결맞은 상태는 무엇입니까?]
바닥 상태 $e^{-it/2}\eta_0$입니다. $\mu = 0$이고 (3)의 분포는 $n = 0$에 모두 모입니다. 내림 작용소의 고윳값은 $0$입니다.
:::

:::check[서로 다른 두 결맞은 상태는 직교합니까?]
아닙니다. 계수로 계산하면 내적의 절댓값은 $e^{-|\alpha - \beta|^2/2}$이어서 결코 $0$이 아닙니다. $\alpha$와 $\beta$는 두 상태의 고윳값입니다. 내림 작용소는 자기수반이 아니므로 고윳값이 달라도 고유벡터가 직교할 까닭이 없습니다. 다만 멀리 떨어진 두 봉우리의 내적은 아주 작습니다.
:::
