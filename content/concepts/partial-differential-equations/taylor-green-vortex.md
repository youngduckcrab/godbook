---
title: 테일러–그린 소용돌이
title_en: The Taylor–Green Vortex
aliases: [그린–테일러 소용돌이, 격자 무늬의 소용돌이, 줄어드는 소용돌이, 2차원 주기 정확해, Taylor–Green vortex, Green–Taylor vortex, decaying vortices]
kind: theorem
field: partial-differential-equations
msc: ["76D05", "35Q30", "76D17"]
level: grad
summary: 바둑판처럼 놓인 소용돌이들이 모양을 바꾸지 않고 잦아드는 2차원의 정확해를 다룬다. 대류항이 모두 압력으로 들어가므로 속도는 열방정식의 해처럼 지수적으로 줄고 에너지의 감소를 정확히 적을 수 있다. 공식이 간단하여 수치 방법을 시험하는 기준이 된다.
requires: [incompressible-navier-stokes-equations, vorticity-equation, energy-balance-of-viscous-flow, classical-uniqueness-for-navier-stokes, parallel-flow-method]
proof: full
sources:
  - ref: rosilho-de-souza-projection-methods
    loc: "5.3절, 식 (5.3) (p.58)"
    checked: original
    note: "출처는 이 흐름을 'The Green-Taylor vortex' 라 부르고 한 변이 1 인 정사각형에서 속도와 압력을 적은 뒤 수치 방법의 수렴을 재는 데 쓴다. 예시 '수치 계산의 오차 재기'의 쓰임과 같다. 이 항목의 (1)에서 V = −1, k = π, ν = 1/Re 로 둔 것이다. 해임을 확인하는 계산, 유일성, 일반의 고유함수, 에너지의 식은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
나비에–스토크스 방정식, 고전적 해, 주기해, $\nu > 0$은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이고 $n = 2$, 힘은 $0$이다. $Q = [0, 2\pi]^2$으로 쓴다. 소용돌이도는 [[vorticity-equation|소용돌이도 방정식]], 흐름 함수는 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (3)의 것이다.

다음이 성립한다.

1. (**테일러–그린 소용돌이**) $V$가 실수, $k > 0$이라 하자.
   $$
   \begin{aligned}
   u(x, t) &= Ve^{-2\nu k^2t} \\
   &\quad \cdot \begin{pmatrix} \sin kx_1\cos kx_2 \\ -\cos kx_1\sin kx_2 \end{pmatrix}, \\
   p(x, t) &= \frac{V^2}{4}e^{-4\nu k^2t} \\
   &\quad \cdot (\cos 2kx_1 + \cos 2kx_2)
   \end{aligned}
   $$
   는 $\mathbb{R}^2 \times \mathbb{R}$에서 고전적 해이다. 흐름 함수는 $\dfrac{V}{k}e^{-2\nu k^2t}\sin kx_1\sin kx_2$이고 소용돌이도는 $2Vke^{-2\nu k^2t}\sin kx_1\sin kx_2$이다.
2. (**칸을 넘지 않는다**) 정수 $i$마다 $x_1 = \frac{i\pi}{k}$에서 $u_1 = 0$이고 $x_2 = \frac{i\pi}{k}$에서 $u_2 = 0$이다.
3. (**고유함수 하나로 적힌 흐름**) $\kappa > 0$이고 $S$가 $m_1^2 + m_2^2 = \kappa$인 정수의 짝 $m = (m_1, m_2)$의 공집합이 아닌 유한집합이라 하자. 실수 $a_m$, $b_m$으로
   $$
   \begin{aligned}
   \psi(x) &= \sum_{m \in S} \bigl(a_m\cos\langle m, x \rangle \\
   &\qquad\quad + b_m\sin\langle m, x \rangle\bigr)
   \end{aligned}
   $$
   를 만들고 $u_0 = (\partial_2\psi, -\partial_1\psi)$로 두자. $[0, \infty)$에서 처음 속도가 $u_0$인 주기해의 속도는
   $$
   u(x, t) = e^{-\nu\kappa t}u_0(x)
   $$
   하나뿐이다. 압력은 $-\frac12e^{-2\nu\kappa t}(|u_0|^2 + \kappa\psi^2)$에 시각만의 함수를 더한 것이다.
4. (**에너지와 소용돌이도의 감소**) (3)의 해와 그 소용돌이도 $\omega$에서
   $$
   \begin{aligned}
   &\int_Q |u(x, t)|^2dx \\
   &\quad = e^{-2\nu\kappa t}\int_Q |u_0|^2, \\
   &\int_Q \omega(x, t)^2dx \\
   &\quad = \kappa\int_Q |u(x, t)|^2dx
   \end{aligned}
   $$
   이다. $k = 1$인 (1)은 $\kappa = 2$인 경우이고, $\int_Q |u|^2 = 2\pi^2V^2e^{-4\nu t}$이다.
:::

:::english
The Navier–Stokes equations, classical solutions, periodic solutions and $\nu > 0$ are those of the entry on the incompressible Navier–Stokes equations, with $n = 2$ and no force. We write $Q = [0, 2\pi]^2$. Vorticity is that of the entry on the vorticity equation, and stream functions are those of (3) of the entry on flows whose nonlinear term disappears.

The following hold.

1. (Taylor–Green vortex) Let $V$ be a real number and $k > 0$. Then the pair of $u(x, t) = Ve^{-2\nu k^2t}\,v(x)$, where $v(x) = (\sin kx_1\cos kx_2, -\cos kx_1\sin kx_2)$, and $p(x, t) = \frac{V^2}{4}e^{-4\nu k^2t}(\cos 2kx_1 + \cos 2kx_2)$ is a classical solution on $\mathbb{R}^2 \times \mathbb{R}$. Its stream function is $\frac{V}{k}e^{-2\nu k^2t}\sin kx_1\sin kx_2$ and its vorticity is $2Vke^{-2\nu k^2t}\sin kx_1\sin kx_2$.
2. (The cells are not left) For every integer $i$ we have $u_1 = 0$ on $x_1 = \frac{i\pi}{k}$ and $u_2 = 0$ on $x_2 = \frac{i\pi}{k}$.
3. (Flows given by one eigenfunction) Let $\kappa > 0$ and let $S$ be a nonempty finite set of pairs $m = (m_1, m_2)$ of integers with $m_1^2 + m_2^2 = \kappa$. With real numbers $a_m$, $b_m$ form $\psi(x) = \sum_{m \in S}\bigl(a_m\cos\langle m, x \rangle + b_m\sin\langle m, x \rangle\bigr)$ and put $u_0 = (\partial_2\psi, -\partial_1\psi)$. The velocity of a periodic solution on $[0, \infty)$ with initial velocity $u_0$ is $u(x, t) = e^{-\nu\kappa t}u_0(x)$ and no other. The pressure is $-\frac12e^{-2\nu\kappa t}(|u_0|^2 + \kappa\psi^2)$ plus a function of time alone.
4. (Decay of energy and vorticity) For the solution in (3) and its vorticity $\omega$ we have $\int_Q |u(x, t)|^2dx = e^{-2\nu\kappa t}\int_Q |u_0|^2$ and $\int_Q \omega(x, t)^2dx = \kappa\int_Q |u(x, t)|^2dx$. The case $k = 1$ of (1) has $\kappa = 2$, and there $\int_Q |u|^2 = 2\pi^2V^2e^{-4\nu t}$.
:::

## 직관

소용돌이를 바둑판의 칸마다 하나씩 놓고 이웃한 칸끼리 반대로 돌게 합니다. 경계선에서 이웃한 두 소용돌이가 같은 방향으로 흐르므로 서로 걸리지 않습니다. 소용돌이마다 유체가 밖으로 밀리려 하지만 칸의 모서리 쪽 압력이 높아 붙잡아 줍니다. 대류항이 하는 일은 이 압력을 만드는 것이 전부이고, 속도에는 점성의 감소만 남습니다.

왜 모양이 그대로일까요. 평면에서 소용돌이도는 유체를 따라 실려 가며 퍼집니다. 이 흐름에서는 소용돌이도가 흐름 함수의 상수배라서 유선마다 소용돌이도가 일정합니다. 유선을 따라 실려 가도 바뀌는 것이 없습니다. 그래서 퍼지는 효과만 남고, 라플라시안의 고유함수이므로 퍼져도 모양은 같고 크기만 줍니다.

칸의 크기가 $\pi/k$일 때 사라지는 데 걸리는 시간은 $1/(\nu k^2)$에 비례합니다. 칸이 반으로 작아지면 네 배 빨리 사라집니다.

수치 계산을 하는 사람에게 이 흐름이 반가운 까닭은, 비선형항이 $0$이 아닌데도 답을 정확히 알기 때문입니다. 계산 결과와 빼서 오차를 잴 수 있습니다.

## 증명

:::idea
흐름 함수가 라플라시안의 고유함수이면 비선형항은 기울기이다. 압력을 간단히 하고, 주기해의 유일성을 쓴다.
:::

:::hint
$s = \sin kx_1$, $s' = \sin kx_2$로 쓰고 $|u|^2 + 2k^2\psi^2$을 정리한다.
:::

:::proof
**1의 증명.** $\psi = \frac{V}{k}\sin kx_1\sin kx_2$로 두면 $(\partial_2\psi, -\partial_1\psi) = V(\sin kx_1\cos kx_2, -\cos kx_1\sin kx_2) = v$이고 $\operatorname{lap}\psi = -2k^2\psi$이다. [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (3)의 (ii)를 $\kappa = 2k^2$으로 쓰면 $e^{-2\nu k^2t}v$와 압력 $-\frac12e^{-4\nu k^2t}(|v|^2 + 2k^2\psi^2)$이 $\mathbb{R}^2 \times \mathbb{R}$에서 고전적 해이다. $s = \sin kx_1$, $s' = \sin kx_2$로 쓰면
$$
\begin{aligned}
&\frac{|v|^2 + 2k^2\psi^2}{V^2} \\
&\ = s^2(1 - s'^2) + (1 - s^2)s'^2 \\
&\quad + 2s^2s'^2 \\
&\ = s^2 + s'^2 \\
&\ = 1 - \tfrac12(\cos 2kx_1 + \cos 2kx_2)
\end{aligned}
$$
이다($V = 0$이면 처음부터 모두 $0$이다). 그러므로 이 압력은 적힌 $p$에서 $\frac{V^2}{2}e^{-4\nu k^2t}$을 뺀 것이고, 시각만의 함수를 더해도 해이다(비압축 나비에–스토크스 방정식의 (1)). 같은 (3)에 의해 소용돌이도는 흐름 함수의 라플라시안의 부호를 바꾼 것이다.

**2의 증명.** $\sin(i\pi) = 0$이다.

**3의 증명.** $\partial_j\partial_j\cos\langle m, x \rangle = -m_j^2\cos\langle m, x \rangle$이고 사인도 같으므로 $\operatorname{lap}\psi = -\kappa\psi$이다. 비선형항이 사라지는 흐름 찾기의 (3)의 (ii)에 의해 적힌 속도와 압력은 해이고, $m$이 정수의 짝이므로 주기가 $2\pi$인 주기해이다. $T > 0$마다 $[0, T]$에서 [[classical-uniqueness-for-navier-stokes|나비에–스토크스 방정식의 고전적 해의 유일성]]의 (4)를 쓰면 처음 속도가 같은 주기해의 속도는 이것뿐이다. 압력에 대한 말은 비압축 나비에–스토크스 방정식의 (1)이다.

**4의 증명.** 첫째 식은 $u = e^{-\nu\kappa t}u_0$에서 바로 나온다. $[0, \infty)$의 시각 $t$를 고정하면 $\omega = \kappa e^{-\nu\kappa t}\psi$이므로, 둘째 식을 보이려면 $\int_Q |\operatorname{grad}\psi|^2 = \kappa\int_Q \psi^2$이면 된다. $|u_0| = |\operatorname{grad}\psi|$이기 때문이다. $\psi$는 주기적이므로 $j = 1, 2$에서 $x_j$에 대한 부분적분의 끝값이 지워져 $\int_Q (\partial_j\psi)^2 = -\int_Q \psi\,\partial_j\partial_j\psi$이고, 더하면 $-\int_Q \psi\operatorname{lap}\psi = \kappa\int_Q \psi^2$이다.

$k = 1$이면 $\int_0^{2\pi}\sin^2 = \int_0^{2\pi}\cos^2 = \pi$이므로 $\int_Q |v|^2 = V^2(\pi^2 + \pi^2) = 2\pi^2V^2$이다.
:::

## 예시와 반례

:::example[에너지 등식과 맞추기]
$k = 1$, $V = 1$이면 (4)에서 $\frac12\int_Q |u|^2 = \pi^2e^{-4\nu t}$이므로 이것의 시각에 대한 도함수는 $-4\nu\pi^2e^{-4\nu t}$입니다. 한편 $\int_Q \omega^2 = 2\int_Q |u|^2 = 4\pi^2e^{-4\nu t}$이고, 소용돌이도 방정식의 (3)에 의해 이것은 $Du$의 성분의 제곱의 합을 $Q$에서 적분한 것과 같습니다. [[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)이 말하는 $-\nu\lVert Du \rVert^2$과 꼭 맞습니다.
:::

:::example[세 방향으로 얽힌 무늬]
$25 = 5^2 + 0^2 = 3^2 + 4^2$이므로 $S$에 $(5, 0)$, $(3, 4)$, $(4, -3)$을 함께 넣을 수 있습니다. 예를 들어
$$
\begin{aligned}
\psi(x) &= \sin 5x_1 + \cos(3x_1 + 4x_2) \\
&\quad + \sin(4x_1 - 3x_2)
\end{aligned}
$$
가 주는 흐름은 눈으로 보아 규칙을 알기 어렵지만, (3)에 의해 모양을 그대로 지킨 채 $e^{-25\nu t}$으로 줄어듭니다.
:::

:::example[수치 계산의 오차 재기]
$\nu = 0.01$, $V = k = 1$이면 $t = 10$에서 속도의 최댓값은 $e^{-0.2} \approx 0.819$입니다. 계산한 최댓값이 $0.80$이라면 쓴 방법이 물리적인 점성 말고도 스스로 흐름을 줄이고 있다는 뜻입니다. 최댓값이 $e^{-2(\nu + \nu')t}$이라 보면 $\nu' \approx 0.0012$만큼의 점성이 더해진 셈입니다.
:::

:::counterexample[고윳값이 다른 두 흐름의 합]
$\psi_1 = \sin x_1\sin x_2$($\kappa = 2$)와 $\psi_2 = \sin 3x_1$($\kappa = 9$)은 저마다 (3)의 흐름을 줍니다. 그러나 $u = e^{-2\nu t}v_1 + e^{-9\nu t}v_2$는 해의 속도가 아닙니다. 소용돌이도 $\omega = 2e^{-2\nu t}\psi_1 + 9e^{-9\nu t}\psi_2$는 $\partial_t\omega = \nu\operatorname{lap}\omega$를 만족하므로, 소용돌이도 방정식이 성립하려면 $u \cdot \nabla\omega = 0$이어야 합니다. 그런데 $t = 0$에서
$$
\begin{aligned}
&u \cdot \nabla\omega \\
&\ = (9 - 2)\,\partial_2\psi_1\,\partial_1\psi_2 \\
&\ = 21\sin x_1\cos x_2\cos 3x_1
\end{aligned}
$$
이고 이것은 $0$이 아닙니다. 두 흐름이 서로의 소용돌이도를 실어 나르며 새로운 무늬를 만듭니다.
:::

:::counterexample[3차원의 비슷한 처음 속도]
$\mathbb{R}^3$에서 처음 속도를
$$
u_0 = \begin{pmatrix} \sin x_1\cos x_2\cos x_3 \\ -\cos x_1\sin x_2\cos x_3 \\ 0 \end{pmatrix}
$$
으로 바꾸어 봅시다. $\operatorname{div} u_0 = 0$이고 $\operatorname{lap} u_0 = -3u_0$입니다. 그런데 $e^{-3\nu t}u_0$은 주기해의 속도가 아닙니다. 해라면 셋째 성분의 방정식에서 $\partial_3p = 0$이어야 하지만, 압력의 방정식 $-\operatorname{lap} p = \sum_{i,j}\partial_iu_j\,\partial_ju_i$의 주기적인 해는 $t = 0$에서 상수를 빼면 $\frac{1}{16}(\cos 2x_1 + \cos 2x_2)(\cos 2x_3 + 2)$이어서 $x_3$에 따라 변합니다. 압력이 곧바로 $x_3$ 방향의 속도를 만듭니다. 이 처음 속도에서 시작한 흐름은 점점 작은 소용돌이로 부서지며, 수치 계산의 어려운 시험 문제로 쓰입니다.
:::

## 확인 질문

:::check[(1)에서 유체 알갱이는 가만히 있는가, 움직이는가?]
움직입니다. 칸의 모서리와 한가운데처럼 속도가 $0$인 점을 빼면 알갱이는 흐름 함수의 값이 같은 곡선을 따라 돕니다. 시간이 갈수록 느려집니다. 속도가 $e^{-2\nu k^2t}$으로 줄어서 앞으로 움직일 거리의 합은 $|V|/(2\nu k^2)$을 넘지 않으므로, 언젠가부터는 거의 나아가지 않습니다.
:::

:::check[(2)의 칸 하나만 떼어 네 변을 벽으로 삼으면 점착 조건을 만족하는 흐름인가?]
아닙니다. 벽을 뚫는 성분은 $0$이지만 벽을 따라 미끄러지는 성분은 $0$이 아닙니다. 예를 들어 $x_1 = 0$에서 $u_2 = -V e^{-2\nu k^2t}\sin kx_2$입니다. 벽에 붙는 흐름이 되려면 벽 가까이의 모양이 달라져야 합니다.
:::
