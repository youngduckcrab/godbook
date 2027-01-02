---
title: 나비에–스토크스 방정식에서 방법이 통하지 않는 예
title_en: Examples Where Methods for the Navier–Stokes Equations Fail
aliases: [점성 흐름에서 방법이 무너지는 예, 대류항을 버릴 수 없는 평면의 물체, 나비에–스토크스 해의 겹침이 안 되는 예, 점성항을 버릴 수 없는 벽, failure of superposition for the Navier–Stokes equations, when methods for viscous flow fail]
kind: proposition
field: partial-differential-equations
msc: ["35Q30", "76D05", "76D07", "65M12"]
level: grad
summary: "스토크스 어림, 겹치기, 유일성 정리, 에너지, 점성항 버리기, 격자 계산, 투영법이 저마다 어떤 점성 흐름에서 무너지는지를 열 가지 예로 증명한다. 예마다 깨진 가정이 무엇이고 대신 무엇을 쓰는지 적고, 방법이 통하지 않는 것과 결론이 거짓인 것을 구별한다."
requires: [incompressible-navier-stokes-equations, stokes-paradox, vorticity-equation, parallel-flow-method, taylor-green-vortex, classical-uniqueness-for-navier-stokes, nonunique-steady-flows, uniqueness-for-small-steady-flows, energy-balance-of-viscous-flow, energy-stability-of-viscous-flow, staggered-grid-and-checkerboard-pressure, unstable-velocity-pressure-pairs, scaling-and-critical-norms, leray-hopf-weak-solution, weak-strong-uniqueness-for-navier-stokes, one-flow-problem-several-ways, skew-symmetric-time-stepping, helmholtz-leray-decomposition, choosing-a-method-for-viscous-flow, kato-criterion, chorin-projection-method, crouzeix-raviart-element-for-stokes, global-solutions-for-small-data, stokes-flow-past-a-sphere, vanishing-viscosity-without-boundary, error-function-and-step-data]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "II장 B절 1, 식 (30)–(32) (pp.26–27)"
    checked: original
    note: "출처는 원기둥을 지나는 느린 흐름에서 대류항을 버린 방정식에 조건을 맞추는 해가 없다는 것을 흐름 함수와 차원 해석으로 설명하고, 해가 없다는 것이 그런 흐름이 없다는 뜻은 아니라고 적는다. (1)이 같은 예이다. 항력의 표는 바깥 벽이 있을 때의 식을 이 사이트에서 셈한 것이다."
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 i (p.50)"
    checked: original
    note: "출처는 점성이 작아도 점성항을 버릴 수 있는 것은 아니라고 적고, 점성이 가장 높은 차수의 미분에 곱해져 있어 오일러 방정식의 특이 섭동이 된다는 것을 까닭으로 든다. (8)은 두 판 사이의 흐름에서 그 일을 부등식으로 보인 것이다."
  - ref: rosilho-de-souza-projection-methods
    loc: "2.2절 (p.15), 4.1.1절 (pp.35–36)"
    checked: original
    note: "4.1.1절은 모든 변수를 한 점에 두는 격자에서 압력이 바둑판 모양으로 갈라진다고 설명한다. (6)의 첫째 말이 이것이다. 2.2절은 중간 속도에 원래의 벽의 조건을 쓰는 투영법이 벽 가까이의 접선 성분에서 정확도를 잃는다고 적는다. (10)은 발산이 0 인 벡터장으로의 직교사영이 벽에서 미끄러지는 속도를 만드는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방정식은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]이고 $\nu > 0$이다. 다음이 성립한다.

1. (**평면에서 대류항을 버릴 때**) $a > 0$이고 $0 \ne U_\infty \in \mathbb{R}^2$이면, 원판 밖 $\{|x| > a\}$에서 스토크스 방정식의 해 가운데 원기둥에서 멈추고 멀리서 $U_\infty$로 가는 것은 없다([[stokes-paradox|스토크스의 역설]]의 (3)).
2. (**두 해를 더할 때**) $\mathbb{R}^2 \times \mathbb{R}$에서
   $$
   \begin{aligned}
   u(x, t) &= e^{-\nu t}(0, \sin x_1), \\
   v(x, t) &= e^{-4\nu t}(\sin 2x_2, 0)
   \end{aligned}
   $$
   은 각각 압력 $0$과 함께 힘이 없는 방정식의 고전적 해이다. $u + v$를 속도로 갖는 힘이 없는 고전적 해는 어떤 압력으로도 없다.
3. (**먼 곳의 조건 없이 유일성을 말할 때**) $\mathbb{R}^2 \times [0, \infty)$에서 $u(x, t) = (t^2, 0)$, $p(x, t) = -2tx_1$은 힘이 없고 처음 속도가 $0$인 고전적 해이다. $u = 0$, $p = 0$도 그렇다.
4. (**힘이 클 때 정상 흐름이 하나라고 할 때**) 유계 영역 $\Omega \subset \mathbb{R}^3$과, 경계 속도와 힘이 같은 서로 다른 두 정상 흐름이 있다([[nonunique-steady-flows|유일하지 않은 정상해]]의 (2)).
5. (**벽이 움직일 때의 에너지**) $\Omega$가 평면의 단위원판이고 $\gamma \ne 0$이면 $u(x) = \gamma(-x_2, x_1)$, $p(x) = \frac12\gamma^2|x|^2$은 힘이 없는 정상해이다. 운동에너지는 변하지 않지만
   $$
   \nu\int_\Omega\sum_{i,j}(\partial_ju_i)^2 = 2\pi\nu\gamma^2 > 0
   $$
   이다.
6. (**속도와 압력의 자리나 공간을 아무렇게나 고를 때**) [[staggered-grid-and-checkerboard-pressure|한 점에 모은 주기 격자]]에서 $N$이 짝수이면, $p(l) = (-1)^{l_1 + \dots + l_n}$은 상수가 아니지만 가운데 차분으로 잰 기울기가 $0$이다. 또 [[unstable-velocity-pressure-pairs|불안정한 속도–압력 쌍]]의 (2)의 삼각형 분할에서 연속이고 조각마다 일차인 속도와 조각마다 상수인 압력을 쓰면, 힘이 무엇이든 계산한 속도는 $0$이다.
7. (**3차원에서 에너지만으로 매끄러움이나 유일성을 얻으려 할 때**) 모든 양수 $\varepsilon$, $K$에 대하여 성분이 $C_c^\infty(\mathbb{R}^3)$의 원소이고 $\operatorname{div}v = 0$, $\lVert v \rVert < \varepsilon$, $\lVert Dv \rVert > K$인 $v$가 있다. 또 $0 \le t < 1$에서 $g(t) = (1 - t)^{-1/4}$이면 $\int_0^1g^2\,dt = 2$이지만 $\int_0^1g^4\,dt = \infty$이다.
8. (**벽이 있는데 점성항을 버릴 때**) $a, G > 0$이고 $w$가 [[one-flow-problem-several-ways|한 흐름을 여러 방법으로 풀기]]의 것, 곧 두 벽 $y = \pm a$ 사이에서 시각 $0$에 압력 기울기 $G$를 걸 때의 속도라 하자. $(Gt, 0)$, $-Gx_1$은 오일러 방정식의 해이고 벽을 뚫지 않으며 처음에 $0$이다. 모든 $\nu > 0$과 $t > 0$에서
   $$
   \begin{gathered}
   \max_{|y| \le a}|Gt - w(y, t)| = Gt, \\
   \int_{-a}^{a}(Gt - w(y, t))^2\,dy \\
   \le 2\sqrt{2\pi}\,G^2t^2\sqrt{\nu t}
   \end{gathered}
   $$
   이다.
9. (**어림한 속도에 대류항을 그대로 쓸 때**) [[skew-symmetric-time-stepping|에너지를 지키는 이산화]]의 (4)의 어림 공간에서 $\nu = 0.01$, $c_0 = 1$이면, 힘이 없는데도 고치지 않은 대류항으로 푼 답은 시각 $t^* \approx 2.11$에 한없이 커진다. 반대칭으로 고친 대류항으로 푼 답은 지수적으로 준다.
10. (**투영이 벽의 조건을 지킨다고 여길 때**) 단위원판에서 벡터장 $(2(1 - |x|^2), 0)$은 경계에서 $0$이지만, 그 르레 사영은 연속인 벡터장이 주는 원소이고 경계의 점 $x$에서 그 벡터장의 크기는 $|x_2|$이다.
:::

:::english
The equations are the incompressible Navier–Stokes equations with $\nu > 0$. The following hold.

1. (Dropping the convective term in the plane) If $a > 0$ and $0 \ne U_\infty \in \mathbb{R}^2$, no solution of the Stokes equations in $\{|x| > a\} \subset \mathbb{R}^2$ vanishes at the cylinder and tends to $U_\infty$ at infinity.
2. (Adding two solutions) On $\mathbb{R}^2 \times \mathbb{R}$ the flows $u = e^{-\nu t}(0, \sin x_1)$ and $v = e^{-4\nu t}(\sin 2x_2, 0)$ are classical solutions without force, each with pressure $0$. With no pressure is $u + v$ the velocity of a classical solution without force.
3. (Uniqueness without a condition at infinity) On $\mathbb{R}^2 \times [0, \infty)$, $u = (t^2, 0)$ with $p = -2tx_1$ is a classical solution without force and with zero initial velocity; so is $u = 0$, $p = 0$.
4. (Assuming one steady flow for large forces) There are a bounded domain $\Omega \subset \mathbb{R}^3$ and two different steady flows in it with the same boundary velocity and the same force.
5. (Energy with moving walls) In the unit disc, for $\gamma \ne 0$, $u = \gamma(-x_2, x_1)$ with $p = \frac12\gamma^2|x|^2$ is a steady solution without force. Its kinetic energy is constant although $\nu\int_\Omega\sum_{i,j}(\partial_ju_i)^2 = 2\pi\nu\gamma^2 > 0$.
6. (Careless placement of velocity and pressure) On the collocated periodic grid with $N$ even, $p(l) = (-1)^{l_1 + \dots + l_n}$ is not constant but has zero central-difference gradient. On the triangulation of part (2) of the entry on unstable pairs, with continuous piecewise linear velocities and piecewise constant pressures, the computed velocity is $0$ whatever the force.
7. (Smoothness or uniqueness in three dimensions from energy alone) For all positive $\varepsilon$, $K$ there is $v$ with components in $C_c^\infty(\mathbb{R}^3)$, $\operatorname{div}v = 0$, $\lVert v \rVert < \varepsilon$ and $\lVert Dv \rVert > K$. Also, for $g(t) = (1 - t)^{-1/4}$ on $0 \le t < 1$, $\int_0^1g^2\,dt = 2$ but $\int_0^1g^4\,dt = \infty$.
8. (Dropping the viscous term near a wall) Let $a, G > 0$ and let $w$ be the velocity between the walls $y = \pm a$ when the pressure gradient $G$ is applied at time $0$. Then $(Gt, 0)$ with pressure $-Gx_1$ solves the Euler equations, does not cross the walls and vanishes at time $0$. For all $\nu > 0$ and $t > 0$
   $$
   \begin{gathered}
   \max_{|y| \le a}|Gt - w(y, t)| = Gt, \\
   \int_{-a}^{a}(Gt - w(y, t))^2\,dy \\
   \le 2\sqrt{2\pi}\,G^2t^2\sqrt{\nu t}.
   \end{gathered}
   $$
9. (Using the convective term unchanged for a discrete velocity) In the discrete spaces of part (4) of the entry on energy-preserving discretization, with $\nu = 0.01$ and $c_0 = 1$, the solution computed with the unmodified convective term becomes unbounded at a time $t^* \approx 2.11$ although there is no force; with the skew-symmetric form it decays exponentially.
10. (Assuming that the projection keeps the wall condition) In the unit disc the vector field $(2(1 - |x|^2), 0)$ vanishes on the boundary, but its Leray projection is given by a continuous vector field whose length at a boundary point $x$ is $|x_2|$.
:::

## 직관

방법마다 값을 치르고 산 가정이 있습니다. 가정을 잊고 쓰면 대개 계산은 아무 탈 없이 끝나고, 틀린 것은 답뿐입니다.

| 예 | 깨진 가정 | 대신 볼 것 |
|---|---|---|
| (1) | 먼 곳에서도 대류항이 작다는 것 | 바깥 벽을 둔 문제([[stokes-paradox\|스토크스의 역설]]의 (4)), 3차원이면 [[stokes-flow-past-a-sphere\|구를 지나는 느린 흐름]]의 (1) |
| (2) | 방정식이 선형이라는 것 | 고윳값이 같은 흐름끼리 더하기([[taylor-green-vortex\|테일러–그린 소용돌이]]의 (3)), 아니면 [[choosing-a-method-for-viscous-flow\|점성 흐름의 방법 고르기]]의 (1)로 오차를 재기 |
| (3) | 영역이 유계이거나 해가 주기적이라는 것 | 먼 곳의 조건을 자료에 넣기, 주기 상자이면 [[classical-uniqueness-for-navier-stokes\|고전적 해의 유일성]]의 (4) |
| (4) | 힘이 점성에 견주어 작다는 것 | [[uniqueness-for-small-steady-flows\|작은 자료의 정상해]]의 (2), 해 하나가 안정한지는 [[energy-stability-of-viscous-flow\|에너지로 재는 안정성]]의 (3) |
| (5) | 벽에서 속도가 $0$이라는 것 | [[energy-balance-of-viscous-flow\|점성 흐름의 에너지 등식]]의 (5) |
| (6) | 하한-상한 조건 | 엇갈린 격자의 (1), [[crouzeix-raviart-element-for-stokes\|크루제–라비아르 요소]]의 (4), (5) |
| (7) | 에너지가 기울기를 누른다는 것 | 처음 속도가 작으면 [[global-solutions-for-small-data\|작은 자료의 매끄러운 해]]의 (1), 좋은 해를 알면 [[weak-strong-uniqueness-for-navier-stokes\|약한 해와 좋은 해의 일치]]의 (2) |
| (8) | 벽이 없다는 것([[vanishing-viscosity-without-boundary\|벽이 없을 때 점성을 0 으로 보내기]]의 가정) | 벽의 층을 따로 풀기, 극한은 [[kato-criterion\|카토의 판정]]의 (2) |
| (9) | 어림한 속도의 발산이 정확히 $0$이라는 것 | 에너지를 지키는 이산화의 (2), (3) |
| (10) | 사영이 접선 성분을 건드리지 않는다는 것 | 걸음마다 속도와 압력을 함께 풀기, 벽이 없으면 [[chorin-projection-method\|코린의 투영법]]의 (2) |

열 가지를 두 무리로 나누어 읽을 수 있습니다. (1)–(6)과 (8)–(10)에서는 잘못 쓴 방법이 내놓는 결론이 그 예에서 거짓입니다. (7)은 다릅니다. 에너지만으로는 매끄러움을 얻을 수 없다는 것이지, 3차원의 해가 매끄럽지 않다는 것이 아닙니다. 증명의 길 하나가 막힌 것이고 결론은 열려 있습니다.

(8)은 무엇으로 재느냐가 답을 바꾸는 예이기도 합니다. 점성이 작아지면 벽의 층이 얇아집니다. 가장 큰 차이는 벽에서 그대로 남지만, 제곱의 적분으로 재면 층이 얇아지는 만큼 사라집니다.

## 증명

:::idea
절반은 앞에서 증명한 진술을 한 경우에 넣는 것이다. (2)는 압력이 사라진 소용돌이도 방정식에 넣어 보고, (8)은 한 흐름을 여러 방법으로 풀기의 부등식을 단면에서 적분한다.
:::

:::hint[1단계: (2)]
압력을 모르므로 압력이 없는 방정식에 넣으세요. $u + v$의 소용돌이도는 $e^{-\nu t}\cos x_1 - 2e^{-4\nu t}\cos 2x_2$입니다.
:::

:::hint[2단계: (8)의 적분]
$0 \le Gt - w \le Gt\bigl(\chi(\xi_+) + \chi(\xi_-)\bigr)$이고 $\chi(\xi) \le e^{-\xi^2}$입니다.
:::

:::proof
**1의 증명.** 적은 항목의 (3)이다.

**2의 증명.** $u$는 $x_1$에만 따르는 둘째 방향의 평행류이고 $v$는 $x_2$에만 따르는 첫째 방향의 평행류이다. 둘 다 열방정식을 만족하므로 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)에서 $G = 0$인 경우이다. $z = u + v$의 소용돌이도는 $\omega = e^{-\nu t}\cos x_1 - 2e^{-4\nu t}\cos 2x_2$이고 $\partial_t\omega = \nu\operatorname{lap}\omega$이다. $z$가 어떤 압력과 함께 힘이 없는 고전적 해라면 [[vorticity-equation|소용돌이도 방정식]]의 (1)에 의해 $z \cdot \nabla\omega = 0$이어야 한다. 그런데
$$
\begin{aligned}
&z \cdot \nabla\omega \\
&\ = -e^{-4\nu t}\sin 2x_2 \cdot e^{-\nu t}\sin x_1 \\
&\qquad + e^{-\nu t}\sin x_1 \cdot 4e^{-4\nu t}\sin 2x_2 \\
&\ = 3e^{-5\nu t}\sin x_1\sin 2x_2
\end{aligned}
$$
이고 이것은 $x = (\frac{\pi}{2}, \frac{\pi}{4})$에서 $0$이 아니다.

**3의 증명.** 고전적 해의 유일성의 (5)에서 $n = 2$, $a(t) = (t^2, 0)$으로 둔 것이다. $a(0) = 0$이고 $a'(t) = (2t, 0)$이다.

**4의 증명.** 적은 항목의 (2)이다.

**5의 증명.** $\operatorname{lap}u = 0$, $\operatorname{div}u = 0$이고 $(u \cdot \nabla)u = \gamma^2(-x_1, -x_2) = -\operatorname{grad}p$이다. $\partial_1u_2 = \gamma$, $\partial_2u_1 = -\gamma$이고 나머지 편도함수는 $0$이므로 적분은 넓이 $\pi$에 $2\gamma^2$을 곱한 것이다.

**6의 증명.** $p(l)$은 좌표의 홀짝만으로 정해지므로 엇갈린 격자와 바둑판 압력의 (1)의 (iii)에 의해 가운데 차분의 기울기가 $0$이고, 이웃한 두 점에서 부호가 다르므로 상수가 아니다. 뒤의 말은 불안정한 속도–압력 쌍의 (2)이다.

**7의 증명.** 앞의 말은 [[scaling-and-critical-norms|크기 바꾸기와 임계 노름]]의 (3)이다. $0 < s < 1$에서 $\int_0^s(1 - t)^{-1/2}\,dt = 2 - 2(1 - s)^{1/2}$은 $s \to 1$일 때 $2$로 가고, $\int_0^s(1 - t)^{-1}\,dt = -\log(1 - s)$는 한없이 커진다.

**8의 증명.** 속도 $(Gt, 0)$은 자리에 따르지 않으므로 대류항이 $0$이고 $\partial_t(Gt, 0) = (G, 0) = -\operatorname{grad}(-Gx_1)$이다. 둘째 성분이 $0$이므로 벽을 뚫지 않는다. 한 흐름을 여러 방법으로 풀기의 (2)와 (3)에 의해 $0 \le w \le Gt$이고
$$
0 \le Gt - w \le Gt\bigl(\chi(\xi_+) + \chi(\xi_-)\bigr)
$$
이다. 벽에서 $w = 0$이므로 차의 최댓값은 $Gt$이다. $(\alpha + \beta)^2 \le 2\alpha^2 + 2\beta^2$이고 $\chi(\xi) \le e^{-\xi^2}$이다. $\xi_\pm = \frac{a \pm y}{2\sqrt{\nu t}}$로 변수를 바꾸면
$$
\begin{aligned}
\int_{-a}^{a}\chi(\xi_\pm)^2\,dy &\le 2\sqrt{\nu t}\int_0^\infty e^{-2\xi^2}\,d\xi \\
&= \sqrt{\nu t}\,\sqrt{\frac{\pi}{2}}
\end{aligned}
$$
이다. 마지막 적분은 [[error-function-and-step-data|오차함수와 계단 자료]]의 (1)에서 $\int_0^\infty e^{-s^2}ds = \frac{\sqrt\pi}{2}$인 것을 쓴 것이다. 따라서 차의 제곱의 적분은 $G^2t^2 \cdot 4\sqrt{\nu t}\sqrt{\pi/2} = 2\sqrt{2\pi}\,G^2t^2\sqrt{\nu t}$ 이하이다.

**9의 증명.** 그 항목의 (4)의 (i)에서 $c_* = \frac{21\pi^2}{400} \approx 0.5182$이고 $c_0 = 1 > c_*$이다. $r = \frac{7\pi^2}{200} \approx 0.3454$이므로
$$
t^* = \frac1r\ln\frac{1}{1 - c_*} \approx 2.114
$$
이다. 뒤의 말은 같은 곳의 (ii)이다.

**10의 증명.** [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 (4)에서 사영을 주는 벡터장은 $\bigl(\frac{1 - |x|^2}{2} - x_2^2,\ x_1x_2\bigr)$이다. $|x| = 1$이면 이것은 $x_2(-x_2, x_1)$이고 크기는 $|x_2|$이다.
:::

## 예시와 반례

:::example[바깥 벽을 멀리 보내면 항력은 어떻게 되는가]
반지름이 $a$인 원기둥을 반지름 $L$인 원통 가운데에 두고, 바깥 벽에서 속도가 $(U, 0)$이라 합시다. 스토크스의 역설의 (4)가 주는 해에서 유체가 원기둥을 미는 힘은 축의 길이 $1$마다 $4\pi\mu U/\lambda(L)$, $\lambda(L) = \log\frac{L}{a} - \frac{L^2 - a^2}{L^2 + a^2}$입니다.

| $L/a$ | $\lambda(L)$ | 힘 $/(\mu U)$ |
|---|---|---|
| $10$ | $1.322$ | $9.503$ |
| $100$ | $3.605$ | $3.485$ |
| $10^4$ | $8.210$ | $1.531$ |
| $10^8$ | $17.42$ | $0.721$ |

벽을 아무리 멀리 보내도 힘이 어떤 양수에 자리를 잡지 않고 $0$으로 갑니다. 먼 벽의 위치를 모르면 항력을 말할 수 없다는 뜻입니다. 구에서는 벽이 없어도 $6\pi\mu aU$라는 답이 있었습니다. 평면에서 느린 흐름의 항력을 물으려면 먼 곳의 대류항을 되살리거나 벽의 자리를 함께 적어야 합니다.
:::

:::example[벽의 층은 얇아질 뿐 사라지지 않는다]
(8)에서 $a = G = t = 1$로 두고 급수로 셈하면 다음과 같습니다.

| $\nu$ | 가장 큰 차 | 제곱의 적분의 제곱근 | (8)의 상한의 제곱근 |
|---|---|---|---|
| $0.1$ | $1$ | $0.506$ | $1.259$ |
| $0.01$ | $1$ | $0.284$ | $0.708$ |
| $0.001$ | $1$ | $0.160$ | $0.398$ |

둘째 열은 증명된 값이고 셋째 열은 계산한 값입니다. $\nu$가 $10$분의 $1$이 될 때마다 셋째 열은 $10^{-1/4} \approx 0.56$배쯤이 됩니다. 점성이 없는 해는 벽에서 먼 곳의 답으로는 쓸 수 있고, 벽의 속도나 마찰을 묻는 데는 쓸 수 없습니다.
:::

:::counterexample[더해도 되는 해가 있다]
비선형 방정식이라고 해서 모든 합이 실패하는 것은 아닙니다. $e^{-\nu t}(0, \sin x_1)$과 $e^{-\nu t}(\sin x_2, 0)$의 합은 힘이 없는 해의 속도입니다. 두 흐름이 $-\operatorname{lap}$의 같은 고윳값 $1$을 갖기 때문입니다(테일러–그린 소용돌이의 (3)). 그래도 압력은 더해지지 않습니다. 두 해의 압력은 각각 $0$으로 둘 수 있지만, 합의 대류항은 $e^{-2\nu t}(\sin x_1\cos x_2, \sin x_2\cos x_1)$이므로 합의 압력은 $e^{-2\nu t}\cos x_1\cos x_2$에 시각만의 함수를 더한 것입니다.
:::

:::counterexample[방법이 통하지 않아도 결론은 맞을 수 있다]
(5)의 도는 원판에서 에너지 등식의 (2)는 쓸 수 없습니다. 벽에서 속도가 $0$이 아니기 때문입니다. 그러나 이 흐름이 흔들림을 잊는다는 결론은 참입니다. 굳은 물체의 회전에서는 $e(U) = 0$이므로 에너지로 재는 안정성의 (2)의 (i)에 의해 $\nu_E(U) = 0$이고, 그 항목의 (3)의 (ii)에 의해 점성이 얼마이든 모든 흔들림이 지수적으로 줄어듭니다. 흐름 자체가 아니라 흔들림의 에너지를 재면 벽에서 $0$이라는 가정이 되살아납니다.
:::

:::counterexample[적분이 터지는 함수는 해가 아니다]
(7)의 $g$는 숫자 하나의 함수일 뿐입니다. [[leray-hopf-weak-solution|르레–호프 약한 해]] $v$의 $\lVert \mathsf{D}v(t) \rVert$가 정말로 이렇게 커지는 예를 든 것이 아닙니다. 에너지 부등식이 주는 것은 $\int\lVert \mathsf{D}v \rVert^2dt < \infty$이고, 좋은 해의 조건은 $\int\lVert \mathsf{D}v \rVert^4dt < \infty$입니다. 앞의 것만으로 뒤의 것을 끌어내는 논법은 $g$에서 실패하므로, 증명을 하려면 방정식을 더 써야 한다는 것만 알 수 있습니다.
:::

## 확인 질문

:::check[(2)의 v 를 e^(−4νt)(0, sin 2x₁) 로 바꾸면 u + v 는 해입니까? 고윳값이 다른데도 그렇습니까?]
해입니다. $u + v$는 $x_1$에만 따르는 둘째 방향의 평행류이므로 대류항이 $0$이고, 남은 열방정식은 선형입니다. 고윳값이 같다는 것은 더해도 되는 까닭의 하나일 뿐이고, 여기서는 두 흐름이 서로를 실어 나르지 않는다는 다른 까닭이 있습니다. 어느 경우이든 합의 소용돌이도를 방정식에 넣어 보면 됩니다.
:::

:::check[(8)에서 점성이 없는 해로 벽의 마찰을 어림하면 얼마입니까? ν 가 0 으로 갈 때 그 어림은 맞습니까, 틀립니까?]
$(Gt, 0)$은 자리에 따르지 않으므로 마찰의 어림은 모든 $\nu$에서 $0$입니다. 참값은 한 흐름을 여러 방법으로 풀기의 (1)의 식이고, 모든 $t > 0$에서 양수입니다. 시각을 고정하고 $\nu \to 0$으로 보내면 참값도 $0$으로 가므로 크기로는 맞아 갑니다. 그러나 $\nu$가 얼마이든 비로 견주면 전부 놓친 것입니다. 벽의 층을 풀면 짧은 시각의 어림 $2G\sqrt{\nu t/\pi}$를 얻습니다.
:::
