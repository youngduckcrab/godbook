---
title: 파군은 군속도로 나아간다
title_en: Wave Packets Travel with the Group Velocity
aliases: [파군, 파속의 이동, 군속도와 정지 위상, 클라인–고르돈 방정식의 긴 시간, wave packet, group velocity theorem, long-time asymptotics of wave packets]
kind: theorem
field: partial-differential-equations
msc: ["35L15", "35B40", "41A60"]
level: grad
summary: 줄의 클라인–고르돈 방정식에서 주파수가 유한한 구간에 있는 물결들의 겹침을 일정한 속도로 따라가며 본다. 그 속도가 어떤 주파수의 군속도이면 크기가 시간의 제곱근에 반비례해 줄고, 그런 주파수가 없으면 시간에 반비례하는 것 이하로 준다는 것을 정지 위상 방법으로 증명한다.
requires: [dispersion-relation, complex-exponential-function, integral-of-complex-valued-function, fourier-inversion-on-rn, stationary-phase, klein-gordon-equation]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.4절, 식 (761)–(769) (pp.213–214); 11.5절, 식 (771)–(780) (pp.215–217); 11.6절, 식 (782)–(798) (pp.217–220)"
    checked: original
    note: "출처는 클라인–고르돈 방정식의 푸리에 적분에 정지 위상 방법의 어림을 넣어, 오래 뒤의 해가 군속도로 움직이는 물결들로 나뉘고 크기가 시간의 제곱근에 반비례한다는 것을 형식적으로 얻는다. 출처는 정지점이 빛원뿔 안에만 있고 밖에서는 적분이 0 에 가깝다고 적는데(pp.218–219), 이것이 (1)의 경우이다. 식 (791)의 λ 는 (2)의 ξ_v 를 2π 배 한 것이다. 오차의 크기를 적은 진술 (1)–(4)와 그 증명은 이 사이트에서 썼고, 정지 위상의 어림은 이 사이트의 항목을 쓴다. 출처의 λ 는 여기의 2πξ 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $m \ge 0$이다. 공간의 차원은 $1$이고
$$
\omega(\xi) = \sqrt{4\pi^2c^2\xi^2 + m^2}
$$
으로 둔다. 군속도는 $a = 0$, $\mu = m^2$일 때의 [[dispersion-relation|분산 관계와 위상속도와 군속도]]의 것이다. $\alpha < \beta$는 실수이고, $\mathfrak{a} : \mathbb{R} \to \mathbb{C}$는 실수부와 허수부가 무한 번 미분가능하며 $[\alpha, \beta]$ 밖에서 $0$인 함수이다.
$$
\begin{aligned}
&u(x, t) \\
&\ = \operatorname{Re}\int_\alpha^\beta \mathfrak{a}(\xi)\,e^{i(2\pi\xi x - \omega(\xi)t)}\,d\xi
\end{aligned}
$$
로 둔다([[complex-exponential-function|복소 지수함수]]와 [[integral-of-complex-valued-function|복소수값 함수의 적분]]이다). $u$는 $\mathbb{R} \times \mathbb{R}$에서 매끄럽고
$$
\partial_t\partial_tu = c^2\,\partial_1\partial_1u - m^2u
$$
의 해이다. 이런 $u$를 진폭이 $\mathfrak{a}$인 **파군**(wave packet)이라 한다.

$v$는 실수이다. (1)–(3)에서는 $m > 0$이다.

1. (**너무 빠른 관찰자**) $|v| \ge c$이면 실수 $C$가 있어 모든 $t > 0$에서
   $$
   |u(vt, t)| \le \frac{C}{t}
   $$
   이다.
2. (**군속도로 가는 관찰자**) $|v| < c$라 하자. 군속도가 $v$인 주파수는
   $$
   \xi_v = \frac{mv}{2\pi c\sqrt{c^2 - v^2}}
   $$
   하나뿐이고
   $$
   \omega''(\xi_v) = \frac{4\pi^2(c^2 - v^2)^{3/2}}{mc} > 0
   $$
   이다. $\theta_v = \frac{m}{c}\sqrt{c^2 - v^2}$으로 두면 실수 $C$가 있어 모든 $t > 0$에서
   $$
   \begin{aligned}
   &\Bigl| u(vt, t) - \sqrt{\frac{2\pi}{t\,\omega''(\xi_v)}} \\
   &\ \cdot \operatorname{Re}\bigl(\mathfrak{a}(\xi_v)e^{-i(\theta_vt + \pi/4)}\bigr) \Bigr| \le \frac{C}{t}
   \end{aligned}
   $$
   이다.
3. (**파군이 있는 곳**) $|v| < c$라 하자. $\mathfrak{a}(\xi_v) = 0$이면, 특히 $v$가 $[\alpha, \beta]$의 어느 주파수의 군속도도 아니면, 실수 $C$가 있어 모든 $t > 0$에서 $|u(vt, t)| \le \frac{C}{t}$이다. $\mathfrak{a}(\xi_v) \ne 0$이면 이런 $C$는 없다. 그때
   $$
   t_j = \frac{1}{\theta_v}\Bigl(2\pi j + \delta - \frac{\pi}{4}\Bigr)
   $$
   로 두면 $j$가 커질 때
   $$
   \begin{aligned}
   &\sqrt{t_j}\,u(vt_j, t_j) \\
   &\quad \to |\mathfrak{a}(\xi_v)|\sqrt{\frac{2\pi}{\omega''(\xi_v)}}
   \end{aligned}
   $$
   이다. 여기서 $\delta$는 $\mathfrak{a}(\xi_v) = |\mathfrak{a}(\xi_v)|e^{i\delta}$인 실수이고 $j$는 $t_j > 0$인 자연수이다.
4. (**분산이 없을 때와의 비교**) $m = 0$이고 $\alpha \ge 0$이라 하자.
   $$
   A(s) = \operatorname{Re}\int_\alpha^\beta \mathfrak{a}(\xi)\,e^{2\pi i\xi s}\,d\xi
   $$
   로 두면 모든 $(x, t)$에서
   $$
   u(x, t) = A(x - ct)
   $$
   이다. 따라서 $u(vt, t) = A((v - c)t)$이고, $v = c$이면 이 값은 상수 $A(0)$이다.

(1)–(3)의 $C$는 $\mathfrak{a}$, $c$, $m$, $v$로 정해지고 $t$와 상관없다. $v$와 상관없는 $C$가 있다고는 말하지 않는다.
:::

:::english
Let $c > 0$, $m \ge 0$, let the space dimension be $1$, and put $\omega(\xi) = \sqrt{4\pi^2c^2\xi^2 + m^2}$. Group velocities are those of the entry on the dispersion relation with $a = 0$, $\mu = m^2$. Let $\alpha < \beta$ be real and let $\mathfrak{a} : \mathbb{R} \to \mathbb{C}$ have infinitely differentiable real and imaginary parts and vanish outside $[\alpha, \beta]$. Put $u(x, t) = \operatorname{Re}\int_\alpha^\beta \mathfrak{a}(\xi)e^{i(2\pi\xi x - \omega(\xi)t)}\,d\xi$. Then $u$ is smooth and solves
$$
\partial_t\partial_tu = c^2\partial_1\partial_1u - m^2u
$$
on $\mathbb{R} \times \mathbb{R}$. Such a $u$ is called the wave packet with amplitude $\mathfrak{a}$. Let $v$ be real. In (1)–(3) we assume $m > 0$.

1. (**An observer who is too fast**) If $|v| \ge c$, there is $C$ with $|u(vt, t)| \le C/t$ for all $t > 0$.
2. (**An observer moving with a group velocity**) Let $|v| < c$. The only frequency with group velocity $v$ is $\xi_v = mv/(2\pi c\sqrt{c^2 - v^2})$, and $\omega''(\xi_v) = 4\pi^2(c^2 - v^2)^{3/2}/(mc) > 0$. With $\theta_v = \frac{m}{c}\sqrt{c^2 - v^2}$ there is $C$ such that for all $t > 0$
   $$
   \begin{aligned}
   &\Bigl| u(vt, t) - \sqrt{\frac{2\pi}{t\,\omega''(\xi_v)}} \\
   &\ \cdot \operatorname{Re}\bigl(\mathfrak{a}(\xi_v)e^{-i(\theta_vt + \pi/4)}\bigr) \Bigr| \le \frac{C}{t}.
   \end{aligned}
   $$
3. (**Where the packet is**) Let $|v| < c$. If $\mathfrak{a}(\xi_v) = 0$, in particular if $v$ is not the group velocity of any frequency in $[\alpha, \beta]$, there is $C$ with $|u(vt, t)| \le C/t$ for all $t > 0$. If $\mathfrak{a}(\xi_v) \ne 0$, there is no such $C$. In that case let $\delta$ be real with $\mathfrak{a}(\xi_v) = |\mathfrak{a}(\xi_v)|e^{i\delta}$ and put $t_j = \frac{1}{\theta_v}(2\pi j + \delta - \frac{\pi}{4})$ for natural numbers $j$ with $t_j > 0$; then $\sqrt{t_j}\,u(vt_j, t_j) \to |\mathfrak{a}(\xi_v)|\sqrt{2\pi/\omega''(\xi_v)}$ as $j$ grows.
4. (**Comparison with the case without dispersion**) Let $m = 0$ and $\alpha \ge 0$, and put $A(s) = \operatorname{Re}\int_\alpha^\beta \mathfrak{a}(\xi)e^{2\pi i\xi s}\,d\xi$. Then $u(x, t) = A(x - ct)$ for all $(x, t)$. Hence $u(vt, t) = A((v - c)t)$, and for $v = c$ this is the constant $A(0)$.

The constants $C$ in (1)–(3) are determined by $\mathfrak{a}$, $c$, $m$, $v$ and do not depend on $t$. We do not claim that there is a $C$ independent of $v$.
:::

## 직관

여러 주파수의 물결이 처음에 한곳에 모여 있다가 저마다 다른 속도로 움직입니다. 속도 $v$로 나란히 달리며 본다고 합시다. 곁에 있는 물결들의 위상이 서로 빠르게 어긋나면 더한 값은 거의 $0$입니다. 위상이 어긋나지 않고 한동안 나란한 것은 군속도가 꼭 $v$인 주파수의 둘레뿐입니다. 그래서 오래 지나면 공간이 주파수를 늘어놓은 자가 됩니다. 시각 $t$에 자리 $x$에 있는 것은 군속도가 $x/t$인 물결입니다. 처음에 섞여 있던 물결들이 경주를 하듯 저절로 갈라집니다.

크기가 $t^{-1/2}$으로 줄어드는 것은 에너지가 사라져서가 아닙니다. 빠른 물결과 느린 물결의 사이가 $t$에 비례해 벌어지므로 파군의 길이가 $t$에 비례해 늘어나고, 전체 에너지가 그대로이려면 높이는 $t^{-1/2}$쯤으로 낮아져야 합니다.

(1)은 $c$보다 빠르거나 $c$로 달리는 관찰자는 파군을 만나지 못한다는 것입니다. 위상속도는 $c$보다 크지만 그 속도로 달리면 오래 뒤에는 거의 아무것도 볼 수 없습니다. 이 정리가 군속도라는 이름의 근거입니다.

파동방정식에는 군속도의 크기가 $c$ 하나뿐이어서 이런 일이 일어나지 않습니다. 오른쪽으로 가는 물결만 모으면 (4)처럼 모양이 그대로 나아가고 높이도 줄지 않습니다.

:::figure{name="group-velocity" alt="시각 25의 파군의 그래프. 원점 둘레에는 긴 물결이, 오른쪽 끝에는 짧은 물결이 늘어서 있고, 어림한 크기의 곡선이 위아래를 감싼다. 속도 0.5로 가는 관찰자의 자리가 세로선으로 표시되어 있다."}
예시의 $\mathfrak{a}$와 $c = m = 1$일 때의 $u(\cdot, t)$를 수치 적분으로 그린 것입니다. 옅은 띠는 $[\alpha, \beta]$의 주파수의 군속도에 $t$를 곱한 자리이고, 주황 파선은 (2)의 어림의 크기 $\pm|\mathfrak{a}(\xi_v)|\sqrt{2\pi/(t\,\omega''(\xi_v))}$를 $v = x/t$에서 그린 것입니다($t \ge 10$에서만 그립니다). $v$를 바꾸면 그 속도로 가는 관찰자가 만나는 물결의 주파수가 달라집니다.
:::

## 증명

:::idea
$x = vt$를 넣으면 지수의 $t$가 밖으로 나와, 위상 함수가 $\varphi(\xi) = 2\pi v\xi - \omega(\xi)$이고 큰 수가 $t$인 진동 적분이 됩니다. $\varphi'(\xi) = 0$은 군속도가 $v$라는 것과 같은 말입니다.
:::

:::hint
정지 위상 방법은 정류점이 적분 구간의 안쪽에 있을 것을 요구합니다. $\mathfrak{a}$는 $[\alpha, \beta]$ 밖에서 $0$이므로 구간을 늘려도 적분은 그대로입니다.
:::

:::proof
**해라는 것.** [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (ii)를 차원 $1$에서 $a(\xi, t) = e^{-i\omega(\xi)t}$과 $w = \mathfrak{a}$에 쓴다. $\omega$는 연속이고 $\mathfrak{a}$는 유계인 구간 밖에서 $0$이므로 모든 차수에서 조건이 성립한다. 따라서 $\operatorname{Re}$를 잡기 전의 적분은 매끄럽고 적분 안에서 미분할 수 있으며, $-\omega^2 = -4\pi^2c^2\xi^2 - m^2$이므로 방정식을 만족한다. 계수가 실수이므로 실수부도 해이다.

**(1).** $m > 0$이므로 $\varphi(\xi) = 2\pi v\xi - \omega(\xi)$는 무한 번 미분가능하고
$$
\begin{aligned}
&u(vt, t) \\
&\ = \operatorname{Re}\int_\alpha^\beta \mathfrak{a}(\xi)\,e^{it\varphi(\xi)}\,d\xi
\end{aligned}
$$
이다. 분산 관계의 (2)에 의해 $|\omega'(\xi)| < 2\pi c \le 2\pi|v|$이므로 $\varphi'(\xi) \ne 0$이다. [[stationary-phase|정지 위상 방법]]의 (1)에서 큰 수 $x$를 $t$로 두면 된다.

**(2).** 분산 관계의 (2)에 의해 $\omega'(\xi) = 2\pi v$인 $\xi$는 $\xi_v$ 하나뿐이다. $\omega(\xi_v)^2 = \frac{m^2v^2}{c^2 - v^2} + m^2$이므로 $\omega(\xi_v) = \frac{mc}{\sqrt{c^2 - v^2}}$이고, 분산 관계의 (5)에 의해
$$
\begin{aligned}
\omega''(\xi_v) &= \frac{4\pi^2c^2m^2}{\omega(\xi_v)^3} \\
&= \frac{4\pi^2(c^2 - v^2)^{3/2}}{mc}
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
\varphi(\xi_v) &= \frac{mv^2}{c\sqrt{c^2 - v^2}} - \frac{mc}{\sqrt{c^2 - v^2}} \\
&= -\theta_v
\end{aligned}
$$
이다. $\alpha' < \min(\alpha, \xi_v)$와 $\beta' > \max(\beta, \xi_v)$를 잡으면 $\mathfrak{a}$가 $[\alpha, \beta]$ 밖에서 $0$이므로 적분 구간을 $[\alpha', \beta']$로 늘려도 값이 같다. 그 안쪽의 점 $\xi_v$에서만 $\varphi' = 0$이고 $\varphi''(\xi_v) = -\omega''(\xi_v) < 0$이다. 정지 위상 방법의 (2)를 $\sigma = -1$로 쓰면
$$
\begin{aligned}
&\int_{\alpha'}^{\beta'} \mathfrak{a}(\xi)e^{it\varphi(\xi)}\,d\xi \\
&\quad - \mathfrak{a}(\xi_v)\sqrt{\frac{2\pi}{t\,\omega''(\xi_v)}}\,e^{-i\theta_vt - i\pi/4}
\end{aligned}
$$
의 절댓값이 모든 $t > 0$에서 $\frac{C}{t}$ 이하이다. 실수부를 잡는다.

**(3).** $\mathfrak{a}(\xi_v) = 0$이면 (2)에서 빼는 항이 $0$이다. $v$가 $[\alpha, \beta]$의 주파수의 군속도가 아니면 $\xi_v \notin [\alpha, \beta]$이므로 $\mathfrak{a}(\xi_v) = 0$이다. $\mathfrak{a}(\xi_v) \ne 0$이면 $t = t_j$에서 $\theta_vt_j + \frac{\pi}{4} = 2\pi j + \delta$이므로 $\operatorname{Re}(\mathfrak{a}(\xi_v)e^{-i(\theta_vt_j + \pi/4)}) = |\mathfrak{a}(\xi_v)|$이다. (2)에 $\sqrt{t_j}$를 곱하면 오차는 $Ct_j^{-1/2}$ 이하이고 $0$으로 간다. 극한이 양수이므로 $|u(vt, t)| \le \frac{C'}{t}$인 $C'$은 없다.

**(4).** $m = 0$이고 $\xi \ge 0$이면 $\omega(\xi) = 2\pi c\xi$이므로 $2\pi\xi x - \omega(\xi)t = 2\pi\xi(x - ct)$이다.
:::

## 예시와 반례

:::example[어림값과 적분을 견준다]
$c = m = 1$이고 $|\xi - 0.1| < 0.3$에서
$$
\mathfrak{a}(\xi) = \exp\Bigl(-\frac{1}{1 - (\xi - 0.1)^2/0.09}\Bigr)
$$
이며 밖에서 $0$이라 합시다. $v = -\frac{1}{2}$이면 $\xi_v = -0.0919$입니다. 적분을 수치로 계산한 값과 (2)의 어림값은 다음과 같습니다.

| $t$ | $u(-t/2, t)$ | 어림값 | 차에 $t$를 곱한 값 |
|---|---|---|---|
| $50$ | $0.012828$ | $0.012816$ | $0.0006$ |
| $200$ | $-0.002416$ | $-0.002317$ | $-0.020$ |
| $800$ | $-0.002484$ | $-0.002492$ | $0.007$ |
| $3200$ | $0.000612$ | $0.000611$ | $0.005$ |

값은 $t^{-1/2}$으로 줄며 떨리고, 마지막 열은 커지지 않습니다.
:::

:::example[물결이 갈라져 늘어서는 모습]
위의 예에서 $\mathfrak{a}$가 $0$이 아닌 주파수는 $-0.2 < \xi < 0.4$이고, 그 군속도 $2\pi\xi/\sqrt{4\pi^2\xi^2 + 1}$은 $-0.78$과 $0.93$ 사이를 움직입니다. 시각 $t$에 파군은 대략 $-0.78t$에서 $0.93t$까지 늘어서 있습니다. 오른쪽 끝에 짧은 물결이 있고, 원점 가까이에는 아주 긴 물결이 빠르기 $m = 1$로 떨고 있습니다.
:::

:::counterexample[어림은 속도마다 따로이다]
(2)의 계수에는 $(c^2 - v^2)^{-3/4}$이 곱해져 있어, $\mathfrak{a}(\xi_v)$를 무시하면 $v$가 $c$로 갈 때 한없이 커집니다. 실제로는 $\xi_v$가 커져 $[\alpha, \beta]$를 벗어나므로 계수는 $0$이 되지만, (2)의 어림은 $v$를 먼저 고정하고 얻은 것입니다. $C$를 $v$에 무관하게 잡을 수 있는지는 이 정리에서 알 수 없습니다.
:::

:::counterexample[파동방정식에서 양쪽 주파수를 섞으면 (4)의 식이 맞지 않는다]
$m = 0$이고 $\mathfrak{a}$가 음의 주파수에서도 $0$이 아니면, 그 몫에서는 $\omega(\xi) = -2\pi c\xi$이므로 $x + ct$의 함수가 나옵니다. 그래서 $u$는 오른쪽으로 가는 모양과 왼쪽으로 가는 모양의 합입니다. 두 모양 모두 퍼지지 않습니다.
:::

## 확인 질문

:::check[$v = 0$이면 (2)는 무엇을 말합니까?]
$\xi_0 = 0$, $\theta_0 = m$, $\omega''(0) = 4\pi^2c^2/m$입니다. 한 자리에 서서 보면 $u(0, t)$는 빠르기 $m$으로 떨면서 $t^{-1/2}$으로 줄어듭니다. [[klein-gordon-equation|클라인–고르돈 방정식]]의 (4)에서 본 꼬리의 빠르기와 같습니다.
:::

:::check[마루와 함께 달리는 관찰자는 오래 뒤에 무엇을 봅니까? $m > 0$입니다.]
주파수 $\xi \ne 0$의 마루의 속력은 위상속도이고 $c$보다 큽니다. 그 속도로 달리면 (1)에 의해 본 값은 $C/t$ 이하입니다. 파군의 앞쪽으로 벗어나 버립니다.
:::
