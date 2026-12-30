---
title: 두 질점의 문제를 하나로 줄이기
title_en: Reduction of the Two-Body Problem
aliases: [이체 문제, 두 물체 문제, 환산질량, 상대 운동, two-body problem, reduced mass, relative motion]
kind: theorem
field: mechanics
msc: ["70F05"]
level: undergrad
summary: 자리의 차에만 따라 달라지는 퍼텐셜 에너지로 서로 힘을 주고받는 두 질점의 운동은, 질량중심의 등속 운동과 질량이 환산질량인 질점 하나의 운동으로 갈라진다. 에너지와 각운동량도 두 몫으로 갈라진다. 만유인력이면 상대 운동의 방정식에서 환산질량이 지워진다.
requires: [open-set-in-metric-space, k-times-continuously-differentiable, newton-equation-of-motion, energy-conservation-in-a-potential, momentum-and-center-of-mass, angular-momentum-of-a-system, cross-product, continuous-map, rules-for-k-times-continuously-differentiable-maps, continuous-partials-imply-differentiable, chain-rule-along-a-curve, derivative-and-monotonicity, real-power]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.2 소절, 식 (1.20)–(1.24) (pp.28–29); 문제 2.2 (pp.55–56)"
    checked: original
    note: "출처는 두 질점의 라그랑지언에 질량중심과 상대 자리를 넣어 라그랑지언이 둘의 합으로 갈라짐을 보이고 환산질량을 정의한다. 출처의 상대 자리는 둘째 질점의 자리에서 첫째 질점의 자리를 뺀 것이고, 이 항목의 x 와 부호가 반대이다. 이 항목은 운동방정식을 바로 더하고 빼며, 두 방정식이 서로 같다는 것과 해의 정의역이 같다는 것까지 적는다. 문제 2.2는 고른 중력과, 세기가 질량에 비례하는 조화 퍼텐셜을 바깥에서 더해도 상대 운동이 갈라짐을 보이라는 것이다. 반례 '바깥 힘이 자리에 따라 다른 경우'는 세기가 질량에 비례하지 않는 바깥 힘이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.5절 The Kepler problem, 식 (8.82)–(8.87) (p.247), 식 (8.88) (p.248)"
    checked: original
    note: "출처는 거리에만 따라 달라지는 퍼텐셜의 라그랑지언을 질량중심과 상대 자리로 적어 둘로 가르고, 평행이동과 회전에 대한 불변에서 운동량과 상대 운동의 각운동량의 보존을 얻는다. 출처의 상대 자리는 이 항목의 x 와 같이 첫째 질점의 자리에서 둘째 질점의 자리를 뺀 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$D$는 $\mathbb{R}^3$의 [[open-set-in-metric-space|열린집합]], $U : D \to \mathbb{R}$는 두 번 연속미분가능한 함수([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]), $m_1$, $m_2$는 양수이다. 질점계의 운동방정식과 해, 최대 해, 이어 붙인 자리 $a_1 \frown a_2 \in \mathbb{R}^6$은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이고, 에너지는 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 것, 질량중심과 운동량은 [[momentum-and-center-of-mass|운동량과 질량중심]]의 것, 각운동량은 [[angular-momentum-of-a-system|질점계의 각운동량]]의 것이다. $\times$는 [[cross-product|외적]]이다.

**두 질점의 방정식.** $Q = \{a_1 \frown a_2 : a_1 - a_2 \in D\}$라 하고 $W(a_1 \frown a_2) = U(a_1 - a_2)$로 $W : Q \to \mathbb{R}$를 정한다. 질량이 $m_1$, $m_2$이고 퍼텐셜 에너지가 $W$인 질점계의 운동방정식은
$$
\begin{aligned}
m_1y_1'' &= -\operatorname{grad} U(y_1 - y_2), \\
m_2y_2'' &= \operatorname{grad} U(y_1 - y_2)
\end{aligned}
$$
이다(아래 (1)). 총질량을 $m = m_1 + m_2$라 하고
$$
\mu = \frac{m_1m_2}{m_1 + m_2}
$$
를 **환산질량**(reduced mass)이라 한다. $0 < \mu$이고 $\mu$는 $m_1$, $m_2$보다 작다. 다음이 성립한다.

1. (방정식) $Q$는 $\mathbb{R}^6$의 열린집합이고 $W$는 두 번 연속미분가능하며, $a_1 \frown a_2 \in Q$에서 $\operatorname{grad} W$의 첫째 자리는 $\operatorname{grad} U(a_1 - a_2)$, 둘째 자리는 $-\operatorname{grad} U(a_1 - a_2)$이다.
2. (좌표 바꾸기) 구간 $I$ 위의 곡선 $y_1$, $y_2 : I \to \mathbb{R}^3$과 $c$, $x : I \to \mathbb{R}^3$이
   $$
   \begin{aligned}
   c &= \frac{m_1y_1 + m_2y_2}{m}, \\
   x &= y_1 - y_2
   \end{aligned}
   $$
   를 만족하는 것은 정확히
   $$
   \begin{aligned}
   y_1 &= c + \frac{m_2}{m}x, \\
   y_2 &= c - \frac{m_1}{m}x
   \end{aligned}
   $$
   를 만족할 때이다. 이때 $y_1 \frown y_2$가 두 질점의 방정식의 해인 것은 정확히, $c$가 두 번 미분가능하고 $c'' = 0$이며 $x$가 질량이 $\mu$, 퍼텐셜 에너지가 $U$인 질점 하나의 운동방정식
   $$
   \mu x'' = -\operatorname{grad} U(x)
   $$
   의 해일 때이다.
3. (모든 해) $y_1 \frown y_2$가 $J$ 위의 최대 해이면 $x = y_1 - y_2$는 $J$ 위에서 $\mu x'' = -\operatorname{grad} U(x)$의 최대 해이고, $p$, $q \in \mathbb{R}^3$이 있어 모든 $t \in J$에서 $c(t) = p + tq$이다. 거꾸로 $x : J \to \mathbb{R}^3$이 $\mu x'' = -\operatorname{grad} U(x)$의 최대 해이고 $p$, $q \in \mathbb{R}^3$이면, $c(t) = p + tq$로 두고 (2)의 식으로 정한 $y_1 \frown y_2$는 $J$ 위의 최대 해이다.
4. (보존량의 분해) $y_1 \frown y_2$가 두 질점의 방정식의 해이면, 운동량은 $P = mc'$이고 에너지 $E$와 각운동량 $L$은
   $$
   \begin{aligned}
   E &= \tfrac{1}{2}m\lVert c' \rVert^2 \\
   &\quad + \tfrac{1}{2}\mu\lVert x' \rVert^2 + U(x), \\
   L &= mc \times c' + \mu\,x \times x'
   \end{aligned}
   $$
   이다. $\tfrac{1}{2}m\lVert c' \rVert^2$과 $\tfrac{1}{2}\mu\lVert x' \rVert^2 + U(x)$는 저마다 $t$에 무관하다.
5. (만유인력) $\gamma$가 양수이고 $D = \{x \in \mathbb{R}^3 : x \ne 0\}$이며 $U(x) = -\gamma m_1m_2\lVert x \rVert^{-1}$이라 하자. $U$는 두 번 연속미분가능하고 $\operatorname{grad} U(x) = \gamma m_1m_2\lVert x \rVert^{-3}x$이다. 상대 운동의 방정식은
   $$
   x'' = -\gamma(m_1 + m_2)\frac{x}{\lVert x \rVert^3}
   $$
   이다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be open, $U : D \to \mathbb{R}$ twice continuously differentiable and $m_1, m_2 > 0$. Equations of motion, solutions, maximal solutions, energy, center of mass, momentum and angular momentum are those of the preceding items.

**The two-body equations.** Let $Q = \{a_1 \frown a_2 : a_1 - a_2 \in D\}$ and $W(a_1 \frown a_2) = U(a_1 - a_2)$. The equations of motion of the system of point masses with masses $m_1$, $m_2$ and potential energy $W$ are $m_1y_1'' = -\operatorname{grad} U(y_1 - y_2)$ and $m_2y_2'' = \operatorname{grad} U(y_1 - y_2)$ (see (1)). Let $m = m_1 + m_2$ be the total mass and $\mu = m_1m_2/(m_1 + m_2)$ the reduced mass; $0 < \mu$, and $\mu$ is smaller than $m_1$ and than $m_2$. The following hold.

1. (The equations) $Q$ is open in $\mathbb{R}^6$, $W$ is twice continuously differentiable, and at $a_1 \frown a_2 \in Q$ the first position of $\operatorname{grad} W$ is $\operatorname{grad} U(a_1 - a_2)$ and the second is $-\operatorname{grad} U(a_1 - a_2)$.
2. (Change of coordinates) For curves $y_1, y_2, c, x : I \to \mathbb{R}^3$ on an interval $I$, the equations $c = (m_1y_1 + m_2y_2)/m$, $x = y_1 - y_2$ hold precisely when $y_1 = c + (m_2/m)x$, $y_2 = c - (m_1/m)x$. In this case $y_1 \frown y_2$ solves the two-body equations precisely when $c$ is twice differentiable with $c'' = 0$ and $x$ solves the equation of motion $\mu x'' = -\operatorname{grad} U(x)$ of a single point mass with mass $\mu$ and potential energy $U$.
3. (All solutions) If $y_1 \frown y_2$ is a maximal solution on $J$, then $x = y_1 - y_2$ is a maximal solution of $\mu x'' = -\operatorname{grad} U(x)$ on $J$, and there are $p, q \in \mathbb{R}^3$ with $c(t) = p + tq$ for all $t \in J$. Conversely, if $x : J \to \mathbb{R}^3$ is a maximal solution of $\mu x'' = -\operatorname{grad} U(x)$ and $p, q \in \mathbb{R}^3$, then with $c(t) = p + tq$ the curve $y_1 \frown y_2$ given by the formulas in (2) is a maximal solution on $J$.
4. (Decomposition of the conserved quantities) If $y_1 \frown y_2$ solves the two-body equations, then the momentum is $P = mc'$, and the energy and the angular momentum are $E = \tfrac{1}{2}m\lVert c' \rVert^2 + \tfrac{1}{2}\mu\lVert x' \rVert^2 + U(x)$ and $L = mc \times c' + \mu\,x \times x'$. Each of $\tfrac{1}{2}m\lVert c' \rVert^2$ and $\tfrac{1}{2}\mu\lVert x' \rVert^2 + U(x)$ is independent of $t$.
5. (Gravitation) Let $\gamma > 0$, $D = \{x \in \mathbb{R}^3 : x \ne 0\}$ and $U(x) = -\gamma m_1m_2\lVert x \rVert^{-1}$. Then $U$ is twice continuously differentiable, $\operatorname{grad} U(x) = \gamma m_1m_2\lVert x \rVert^{-3}x$, and the equation of the relative motion is $x'' = -\gamma(m_1 + m_2)x/\lVert x \rVert^3$.
:::

## 직관

두 질점의 자리는 실수 여섯 개이고 방정식은 서로 얽혀 있습니다. 그런데 힘은 두 질점의 자리의 차에만 따라 달라지고, 두 힘을 더하면 $0$입니다. 자리의 차 $x$와 질량중심 $c$를 새 미지함수로 삼으면, $c$의 방정식에는 힘이 없고 $x$의 방정식에는 $c$가 없습니다. 얽힌 방정식 두 개가 따로 풀 수 있는 방정식 두 개로 바뀝니다. $c$의 방정식은 등속 운동이라 이미 풀렸으므로 남는 것은 질점 하나의 문제입니다.

남은 문제의 질량은 $m_1$도 $m_2$도 아니고 환산질량 $\mu$입니다. $\mu^{-1} = m_1^{-1} + m_2^{-1}$이므로, 한쪽이 아주 무거우면 $\mu$는 가벼운 쪽의 질량에 가깝습니다. $m_1$이 $m_2$보다 아주 크면, $x$의 길이에 견주어 볼 때 $y_1$은 $c$ 가까이에 있고 $y_2$는 $c - x$ 가까이에 있습니다. 무거운 쪽이 멈춰 있다고 보는 흔한 근사가 여기에서 나옵니다. (2)는 근사가 아니라 정확한 등식이라는 점이 다릅니다.

$c = 0$이면 $y_1 = (m_2/m)x$이고 $y_2 = -(m_1/m)x$입니다. 두 질점은 질량중심을 사이에 두고 늘 반대쪽에 있으며, 두 자취는 $x$의 자취를 일정한 비율로 줄인 것과, 다른 비율로 줄여 원점에 대해 뒤집은 것입니다. $x$가 닫힌 곡선을 그리면 둘 다 그렇습니다.

(5)에서 $\mu$가 지워지는 것은 만유인력의 크기가 두 질량의 곱에 비례하기 때문입니다. 다른 힘에서는 일반적으로 그렇지 않습니다.

## 증명

:::idea
두 방정식을 더하면 $mc'' = 0$이고, 첫째를 $m_1$로, 둘째를 $m_2$로 나누어 빼면 $x'' = -(m_1^{-1} + m_2^{-1})\operatorname{grad} U(x)$이다. 거꾸로는 역변환의 식을 두 번 미분한다.
:::

:::hint
$\dfrac{1}{m_1} + \dfrac{1}{m_2} = \dfrac{1}{\mu}$이다.
:::

:::proof
"뉴턴 (n)"은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 번호이다. $\mu = m_1 \cdot (m_2/m)$이고 $0 < m_2/m < 1$이므로 $0 < \mu < m_1$이고, 같은 까닭으로 $\mu < m_2$이다.

**(1)** $T(a_1 \frown a_2) = a_1 - a_2$로 정한 $T : \mathbb{R}^6 \to \mathbb{R}^3$은 선형이고 연속이다. $Q$는 열린집합 $D$의 $T$에 의한 역상이므로 [[continuous-map|위상공간 사이의 연속함수]]의 정의에 의해 열린집합이고, $W = U \circ T|_Q$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (5)에 의해 두 번 연속미분가능하다. $a = a_1 \frown a_2 \in Q$, $h = h_1 \frown h_2 \in \mathbb{R}^6$이고 $\tau$가 $0$에 가까우면 $W(a + \tau h) = U(a_1 - a_2 + \tau(h_1 - h_2))$이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)과 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)의 (ii)에 의해 양쪽의 $\tau = 0$에서의 미분계수를 견주면
$$
\begin{aligned}
&\langle \operatorname{grad} W(a), h \rangle \\
&= \langle \operatorname{grad} U(a_1 - a_2), h_1 - h_2 \rangle
\end{aligned}
$$
이다. 뉴턴 (5)에 의해 왼쪽은 $\operatorname{grad} W(a)$의 두 자리와 $h_1$, $h_2$의 내적의 합이다. $h_2 = 0$으로 두고 $h_1$을 모두 돌리면 첫째 자리를, $h_1 = 0$으로 두면 둘째 자리를 얻는다.

**(2)** 첫 두 식에서 $c + \frac{m_2}{m}x = \frac{m_1y_1 + m_2y_2 + m_2y_1 - m_2y_2}{m} = y_1$이고 $c - \frac{m_1}{m}x = y_2$이다. 거꾸로 뒤의 두 식을 빼면 $y_1 - y_2 = x$이고, $m_1$, $m_2$를 곱해 더하면 $m_1y_1 + m_2y_2 = mc$이다. 어느 쪽 식이든 한 짝이 두 번 미분가능하면 다른 짝도 그렇고, $y_1 \frown y_2$의 값이 $Q$에 드는 것은 정확히 $x$의 값이 $D$에 들 때이다. $y_1 \frown y_2$가 해라 하자. 두 방정식을 더하면 $mc'' = 0$이고,
$$
\begin{aligned}
x'' &= y_1'' - y_2'' \\
&= -\Bigl(\frac{1}{m_1} + \frac{1}{m_2}\Bigr)\operatorname{grad} U(x) \\
&= -\frac{1}{\mu}\operatorname{grad} U(x)
\end{aligned}
$$
이다. 거꾸로 $c'' = 0$이고 $\mu x'' = -\operatorname{grad} U(x)$이면 $m_1y_1'' = \frac{m_1m_2}{m}x'' = \mu x'' = -\operatorname{grad} U(y_1 - y_2)$이고 $m_2y_2'' = -\mu x'' = \operatorname{grad} U(y_1 - y_2)$이다.

**(3)** $c'' = 0$이면 $c'$의 성분은 모두 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), $c' = q$라 하면 $c(t) - tq$도 상수이다. 따라서 $c'' = 0$인 곡선은 정확히 $p + tq$ 꼴이고, 이 꼴의 곡선은 $\mathbb{R}$ 전체로 늘어난다.

최대 해는 뉴턴 (2)의 성질, 곧 처음 상태가 같은 모든 해를 제한으로 갖는다는 것으로 확인한다. $y_1 \frown y_2$가 $J$ 위의 최대 해라 하고 $t_0 \in J$를 잡자. (2)에 의해 $x$는 $J$ 위의 해이고 $c(t) = p + tq$이다. $z : I' \to \mathbb{R}^3$이 $\mu z'' = -\operatorname{grad} U(z)$의 해이고 $t_0 \in I'$, $z(t_0) = x(t_0)$, $z'(t_0) = x'(t_0)$이라 하자. $I'$ 위에서 $c(t) = p + tq$와 $z$로 (2)의 식에 따라 정한 곡선은 두 질점의 방정식의 해이고 $t_0$에서의 처음 상태가 $y_1 \frown y_2$와 같다. 따라서 $I' \subseteq J$이고 $z$는 $x$의 제한이다. 곧 $x$는 최대 해이다. 거꾸로도 같은 방식이다. $x : J \to \mathbb{R}^3$이 최대 해이고 $y_1 \frown y_2$가 진술처럼 정한 곡선이면 (2)에 의해 해이다. 처음 상태가 같은 $I'$ 위의 해가 있으면 그 자리의 차는 $x$와 처음 상태가 같은 해이므로 $I' \subseteq J$이고 $x$의 제한이며, 그 질량중심은 $c$와 $t_0$에서의 자리와 속도가 같고 두 번 미분하면 $0$이므로 $c$의 제한이다. 따라서 $y_1 \frown y_2$는 최대 해이다.

**(4)** 운동량과 질량중심의 (1)에 의해 $P = mc'$이다. $y_1' - c' = \frac{m_2}{m}x'$, $y_2' - c' = -\frac{m_1}{m}x'$이므로
$$
\begin{aligned}
&m_1\lVert y_1' - c' \rVert^2 + m_2\lVert y_2' - c' \rVert^2 \\
&= \frac{m_1m_2^2 + m_2m_1^2}{m^2}\lVert x' \rVert^2 \\
&= \mu\lVert x' \rVert^2
\end{aligned}
$$
이고, 운동량과 질량중심의 (3)의 (iii)에 의해 $E$의 식이 나온다. 같은 식을 $y_1 - c = \frac{m_2}{m}x$, $y_2 - c = -\frac{m_1}{m}x$와 함께 질점계의 각운동량의 (2)에 넣으면 $L$의 둘째 항은 $\frac{m_1m_2^2 + m_2m_1^2}{m^2}\,x \times x' = \mu\,x \times x'$이다. $c'$은 상수이고, $\tfrac{1}{2}\mu\lVert x' \rVert^2 + U(x)$는 질점 하나의 운동 $x$의 에너지이므로 퍼텐셜 에너지와 에너지 보존의 (1)의 (i)에 의해 상수이다.

**(5)** $D$에서 $\lVert x \rVert^2 = x_1^2 + x_2^2 + x_3^2$은 모든 차수로 연속미분가능하고 값이 양수이다. $\theta(s) = s^{-1/2}$은 $(0, \infty)$에서 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 몇 번이든 미분가능하고 $\theta'(s) = -\tfrac{1}{2}s^{-3/2}$이다. $\lVert x \rVert^{-1} = \theta(\lVert x \rVert^2)$이므로 k번 연속미분가능한 사상의 규칙의 (6)에 의해 $U$는 두 번 연속미분가능하고 $\lVert x \rVert^{-1}$의 $j$번째 편도함수는 $-\tfrac{1}{2}\lVert x \rVert^{-3} \cdot 2x_j = -\lVert x \rVert^{-3}x_j$이다. $-\gamma m_1m_2$를 곱하면 $\operatorname{grad} U$의 식이다. 이것을 (2)의 방정식에 넣고 $\mu$로 나누면 $m_1m_2/\mu = m_1 + m_2$이다.
:::

## 예시와 반례

:::example[늘어난 만큼 당기는 힘으로 이어진 두 질점]
$m_1 = 1$, $m_2 = 3$이고 $D = \mathbb{R}^3$, $U(x) = \tfrac{3}{2}\lVert x \rVert^2$이라 합시다. $m = 4$, $\mu = \tfrac{3}{4}$이고 상대 운동의 방정식은 $\tfrac{3}{4}x'' = -3x$, 곧 $x'' = -4x$입니다. $x(t) = (\cos 2t)e_1$과 $c(t) = 0$을 (2)에 넣으면
$$
\begin{aligned}
y_1(t) &= \tfrac{3}{4}(\cos 2t)e_1, \\
y_2(t) &= -\tfrac{1}{4}(\cos 2t)e_1
\end{aligned}
$$
입니다. $y_1'' = -3(\cos 2t)e_1 = -3x$이고 $3y_2'' = 3(\cos 2t)e_1 = 3x$이므로 처음의 두 방정식을 만족합니다. 무거운 쪽이 세 배 적게 움직입니다.
:::

:::example[힘을 주고받지 않는 두 질점]
$U$가 상수함수이면 $x'' = 0$이고 $c'' = 0$입니다. 두 질점은 저마다 일정한 속도로 움직이고, 자리의 차와 질량중심도 그렇습니다. (4)는 두 운동에너지의 합을 질량중심의 몫과 상대 운동의 몫으로 다시 적은 것입니다.
:::

:::counterexample[바깥 힘이 자리에 따라 다른 경우]
$m_1 = 1$, $m_2 = 3$이고, 서로 힘을 주고받지 않지만 저마다 원점 쪽으로 당기는 외력을 받아 $m_1y_1'' = -y_1$, $m_2y_2'' = -y_2$라 합시다. 자리의 차는 $x'' = -y_1 + \tfrac{1}{3}y_2$를 만족합니다. $y_1 = y_2 = a$인 순간 $x = 0$이지만 $x'' = -\tfrac{2}{3}a$이고, 이것은 $a$에 따라 다릅니다. 따라서 $x''$은 $x$만의 함수가 아니고 상대 운동의 방정식을 따로 풀 수 없습니다. 힘이 자리의 차에만 따라 달라진다는 가정이 쓰인 자리입니다.
:::

## 확인 질문

:::check[두 질점의 질량이 같으면 환산질량은 얼마인가?]
$m_1 = m_2 = m_0$이면 $\mu = m_0^2/(2m_0) = m_0/2$입니다. 이때 $y_1 = c + \tfrac{1}{2}x$, $y_2 = c - \tfrac{1}{2}x$이고 질량중심은 두 질점의 가운데 점입니다.
:::

:::check[두 질점의 문제에서 처음 상태의 실수 열두 개는 어떻게 나뉘는가?]
질량중심의 자리와 속도가 여섯 개, 상대 자리와 상대 속도가 여섯 개입니다. 앞의 여섯 개는 (3)의 $p$와 $q$를 정하고, 뒤의 여섯 개는 질점 하나의 문제의 처음 상태입니다.
:::
