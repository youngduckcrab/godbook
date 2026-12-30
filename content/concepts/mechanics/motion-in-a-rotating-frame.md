---
title: 회전 좌표계의 운동
title_en: Motion in a Rotating Frame
aliases: [회전하는 좌표계, 관성력, 코리올리 힘, 원심력, 오일러 힘, 회전 좌표계의 에너지, rotating frame, Coriolis force, centrifugal force, Euler force, inertial forces]
kind: theorem
field: mechanics
msc: ["70B05", "70F99"]
level: undergrad
summary: 회전하는 좌표계에서 본 자리로 뉴턴 방정식을 다시 적으면 속도에 따라 달라지는 항, 자리에 따라 달라지는 항, 회전이 변하는 빠르기에 따라 달라지는 항이 더 나타난다. 회전이 일정하면 둘째 항은 퍼텐셜 에너지에서 나오고 첫째 항은 에너지를 바꾸지 않아, 회전 좌표계의 에너지가 보존된다.
requires: [interval, rotation-group, cross-product, rotation-about-an-axis, matrix-valued-functions, open-set-in-metric-space, skew-symmetric-linear-system, chain-rule-along-a-curve, energy-conservation-in-a-potential]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.1 소절, 식 (1.17)–(1.19)와 그 아래의 설명 (pp.27–28); 연습문제 7.2 (p.138)와 풀이의 식 (A.162)–(A.164) (p.259)"
    checked: original
    note: "출처는 평면의 회전 좌표계를 극좌표로 적고 라그랑지언에 넣어 코리올리, 원심력, 오일러 힘의 항을 얻으며, 연습문제 7.2의 풀이에서 회전하는 기저를 두 번 미분해 ℝ³ 의 회전 일반에서 가속도의 관계 (A.164)를 얻는다. (2)와 (3)은 이 관계를 행렬 R 과 회전 좌표계에서 본 각속도로 적은 것이다. 회전 좌표계의 에너지가 처음 에너지에서 각운동량의 성분을 뺀 것이라는 (4)의 (iii)은 이 식으로 계산한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$I$는 [[interval|구간]]이고, $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]]의 것, $\times$는 [[cross-product|외적]], $a \in \mathbb{R}^3$에 대한 행렬 $K_a$($K_ax = a \times x$)와 회전 $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. 행렬값 함수와 그 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이고, 행렬값 함수나 곡선이 두 번 미분가능하다는 것은 그것과 그 도함수가 미분가능하다는 뜻이다. $R : I \to M_{3 \times 3}$은 두 번 미분가능하고 모든 $t \in I$에서 $R(t) \in \operatorname{SO}(3)$이다. 전치행렬 $R(t)^T$는 $R(t)$의 역행렬이다.

곡선 $y$, $X : I \to \mathbb{R}^3$이 모든 $t$에서 $y(t) = R(t)X(t)$를 만족할 때 $X$를 **회전 좌표계 $R$에서 본** $y$라 한다. $y$마다 이런 $X$는 $R^Ty$ 하나이다. 다음이 성립한다.

1. (각속도) 모든 $t \in I$에서
   $$
   R'(t) = R(t)K_{\Omega(t)}
   $$
   인 곡선 $\Omega : I \to \mathbb{R}^3$이 정확히 하나 있다. $\Omega$는 미분가능하다. $\Omega$를 $R$의 **회전 좌표계에서 본 각속도**(angular velocity seen in the rotating frame)라 한다. $u \in \mathbb{R}^3$이 단위벡터이고 실함수 $\theta : I \to \mathbb{R}$가 두 번 미분가능하며 $R(t) = \operatorname{Rot}(u, \theta(t))$이면 $\Omega(t) = \theta'(t)u$이다.
2. (속도와 가속도) $y = RX$라 하자. $y$가 두 번 미분가능한 것은 정확히 $X$가 두 번 미분가능할 때이고, 이때
   $$
   \begin{aligned}
   R^Ty' &= X' + \Omega \times X, \\
   R^Ty'' &= X'' + 2\,\Omega \times X' \\
   &\quad + \Omega \times (\Omega \times X) \\
   &\quad + \Omega' \times X
   \end{aligned}
   $$
   이다.
3. (운동방정식) $m_0$이 양수이고 $\Phi : I \to \mathbb{R}^3$이 곡선이며 $y = RX$가 두 번 미분가능하다고 하자. $m_0y'' = \Phi$인 것은 정확히
   $$
   \begin{aligned}
   m_0X'' &= R^T\Phi - 2m_0\,\Omega \times X' \\
   &\quad - m_0\,\Omega \times (\Omega \times X) \\
   &\quad - m_0\,\Omega' \times X
   \end{aligned}
   $$
   일 때이다. 오른쪽의 둘째, 셋째, 넷째 항을 차례로 **코리올리 힘**(Coriolis force), **원심력**(centrifugal force), **오일러 힘**(Euler force)이라 한다.
4. (일정한 회전) $u \in \mathbb{R}^3$이 단위벡터, $\omega$가 실수이고 $w = \omega u$, $R(t) = \operatorname{Rot}(u, \omega t)$($t \in \mathbb{R}$)라 하자. 그러면 $\Omega$는 값이 $w$인 상수이고 $R(t)w = w$이며 오일러 힘은 $0$이다. $w = 0$이면 $R(t) = I_3$이다. 또 다음이 성립한다.
   - (i) $V_w(a) = -\tfrac{1}{2}m_0\lVert w \times a \rVert^2$로 정한 $V_w : \mathbb{R}^3 \to \mathbb{R}$에 대하여 $-\operatorname{grad} V_w(a) = -m_0\,w \times (w \times a)$이다. 곧 원심력은 $V_w$를 퍼텐셜 에너지로 하는 힘이다.
   - (ii) 모든 $b \in \mathbb{R}^3$에서 $\langle -2m_0\,w \times b, b \rangle = 0$이다.
   - (iii) $Q$가 $\mathbb{R}^3$의 [[open-set-in-metric-space|열린집합]]이고 $W : Q \to \mathbb{R}$가 두 번 연속미분가능하며, 모든 $a \in Q$와 $t \in \mathbb{R}$에서 $R(t)a \in Q$, $W(R(t)a) = W(a)$라 하자. $I'$이 구간이고 $I'$에서 $y = RX$일 때, $y$가 $m_0y'' = -\operatorname{grad} W(y)$의 해인 것은 정확히 $X$가 $Q$에서의 힘 $-\operatorname{grad}(W + V_w)(a) - 2m_0\,w \times b$의 뉴턴 방정식, 곧
     $$
     \begin{aligned}
     &m_0X'' + 2m_0\,w \times X' \\
     &\quad = -\operatorname{grad}(W + V_w)(X)
     \end{aligned}
     $$
     의 해일 때이다. 이때
     $$
     \begin{aligned}
     E_w &= \tfrac{1}{2}m_0\lVert X' \rVert^2 + W(X) \\
     &\quad - \tfrac{1}{2}m_0\lVert w \times X \rVert^2
     \end{aligned}
     $$
     은 $t$에 무관하고, $E = \tfrac{1}{2}m_0\lVert y' \rVert^2 + W(y)$, $L = m_0\,y \times y'$이라 하면 $E_w = E - \langle w, L \rangle$이다.
:::

:::english
Let $I$ be an interval, $\times$ the cross product, $K_a$ the matrix with $K_ax = a \times x$ and $\operatorname{Rot}(u, \theta)$ the rotation with axis $u$ and angle $\theta$. A matrix-valued function or a curve is twice differentiable if it and its derivative are differentiable. Let $R : I \to M_{3 \times 3}$ be twice differentiable with $R(t) \in \operatorname{SO}(3)$ for all $t \in I$; the transpose $R(t)^T$ is the inverse of $R(t)$.

If curves $y, X : I \to \mathbb{R}^3$ satisfy $y(t) = R(t)X(t)$ for all $t$, we call $X$ the curve $y$ seen in the rotating frame $R$. For each $y$ there is exactly one such $X$, namely $R^Ty$. The following hold.

1. (Angular velocity) There is exactly one curve $\Omega : I \to \mathbb{R}^3$ with $R'(t) = R(t)K_{\Omega(t)}$ for all $t \in I$. It is differentiable and is called the angular velocity of $R$ seen in the rotating frame. If $u$ is a unit vector, $\theta : I \to \mathbb{R}$ is twice differentiable and $R(t) = \operatorname{Rot}(u, \theta(t))$, then $\Omega(t) = \theta'(t)u$.
2. (Velocity and acceleration) Let $y = RX$. Then $y$ is twice differentiable precisely when $X$ is, and in this case $R^Ty' = X' + \Omega \times X$ and $R^Ty'' = X'' + 2\,\Omega \times X' + \Omega \times (\Omega \times X) + \Omega' \times X$.
3. (Equation of motion) Let $m_0 > 0$, let $\Phi : I \to \mathbb{R}^3$ be a curve and let $y = RX$ be twice differentiable. Then $m_0y'' = \Phi$ precisely when $m_0X'' = R^T\Phi - 2m_0\,\Omega \times X' - m_0\,\Omega \times (\Omega \times X) - m_0\,\Omega' \times X$. The second, third and fourth terms on the right are called the Coriolis force, the centrifugal force and the Euler force.
4. (Uniform rotation) Let $u$ be a unit vector, $\omega$ real, $w = \omega u$ and $R(t) = \operatorname{Rot}(u, \omega t)$ for $t \in \mathbb{R}$. Then $\Omega$ is constant with value $w$, $R(t)w = w$, and the Euler force is $0$. If $w = 0$ then $R(t) = I_3$. Moreover: (i) For $V_w(a) = -\tfrac{1}{2}m_0\lVert w \times a \rVert^2$ we have $-\operatorname{grad} V_w(a) = -m_0\,w \times (w \times a)$; that is, the centrifugal force has potential energy $V_w$. (ii) $\langle -2m_0\,w \times b, b \rangle = 0$ for all $b \in \mathbb{R}^3$. (iii) Let $Q \subseteq \mathbb{R}^3$ be open and $W : Q \to \mathbb{R}$ twice continuously differentiable, with $R(t)a \in Q$ and $W(R(t)a) = W(a)$ for all $a \in Q$ and $t \in \mathbb{R}$. If $y = RX$ on an interval $I'$, then $y$ solves $m_0y'' = -\operatorname{grad} W(y)$ precisely when $X$ solves Newton's equation in $Q$ with force $-\operatorname{grad}(W + V_w)(a) - 2m_0\,w \times b$, that is, $m_0X'' + 2m_0\,w \times X' = -\operatorname{grad}(W + V_w)(X)$. In this case $E_w = \tfrac{1}{2}m_0\lVert X' \rVert^2 + W(X) - \tfrac{1}{2}m_0\lVert w \times X \rVert^2$ is independent of $t$, and with $E = \tfrac{1}{2}m_0\lVert y' \rVert^2 + W(y)$ and $L = m_0\,y \times y'$ we have $E_w = E - \langle w, L \rangle$.
:::

## 직관

회전목마 위에 앉아 바깥에 서 있는 사람을 보면 그 사람이 내 둘레를 도는 것처럼 보입니다. 그 사람은 아무 힘도 받지 않고 서 있는데, 내가 보는 자리 $X$는 원을 그리므로 $X''$은 $0$이 아닙니다. 회전목마 위에서도 "질량 곱하기 가속도는 힘"이라고 쓰고 싶으면, 좌표를 바꾸어서 생긴 항을 힘의 자리에 옮겨 적어야 합니다. (3)의 세 항이 그것입니다. 새로운 물리적 원인이 생긴 것이 아니라 $y = RX$를 두 번 미분할 때 나온 항입니다.

세 항이 어디에서 오는지는 (2)의 계산에서 보입니다. $y = RX$를 한 번 미분하면 $X$의 변화 $X'$에 좌표계가 도는 몫 $\Omega \times X$가 더해집니다. 곧 "미분하고 $R^T$를 곱하는 일"은 $X$에 대해 "미분하고 $\Omega \times$를 더하는 일"이 됩니다. 이것을 두 번 하면 $\Omega \times X'$이 두 번 나타나므로 코리올리 항에 $2$가 붙습니다.

코리올리 힘은 회전 좌표계에서 본 속도에 수직이므로 방향만 바꾸고 에너지를 바꾸지 않습니다. 원심력은 축에서 멀어지는 쪽을 향하고, 축에서의 거리의 제곱에 비례해 낮아지는 퍼텐셜 에너지에서 나옵니다. 그래서 일정하게 도는 좌표계에서도 에너지가 보존됩니다. 다만 그 값 $E_w$는 처음 좌표계의 에너지 $E$와 다르고, 둘의 차이는 축 방향의 각운동량입니다.

각속도를 $R' = RK_\Omega$로 정했으므로 $\Omega$는 회전 좌표계에서 본 벡터입니다. $R' = K_{R\Omega}R$이기도 하므로, 처음 좌표계에서 본 각속도는 $R\Omega$입니다. 축이 고정된 회전에서는 둘이 같습니다.

## 증명

:::idea
$R^TR = I_3$을 미분하면 $R^TR'$이 반대칭행렬이므로 외적의 행렬 $K_\Omega$로 적힌다. 그러면 $(RX)' = R(X' + \Omega \times X)$이고, 이 식을 $X$ 대신 $X' + \Omega \times X$에 한 번 더 쓰면 가속도의 식이 나온다.
:::

:::hint
$Z = X' + \Omega \times X$로 두면 $y' = RZ$이고 $R^Ty'' = Z' + \Omega \times Z$이다.
:::

:::hint
(4)의 (iii)에서는 $\lVert y' \rVert = \lVert X' + w \times X \rVert$이고 $\langle w, y \times y' \rangle = \langle w \times X, X' + w \times X \rangle$이다.
:::

:::proof
"회전 (n)", "외적 (n)", "행렬값 (n)"은 [[rotation-about-an-axis|축과 각으로 정한 회전]], [[cross-product|외적]], [[matrix-valued-functions|행렬값 함수]]의 번호이다. $R(t) \in \operatorname{SO}(3)$이므로 [[rotation-group|직교군과 회전군]]의 (1)에 의해 $R^TR = RR^T = I_3$이고, 외적 (6)에 의해 $R(a \times b) = Ra \times Rb$이다.

**(1)** $R' = RK_\Omega$인 것은 $R^TR' = K_\Omega$인 것과 같다. $A = R^TR'$이라 하자. [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 (1)과 행렬값 (3)에 의해 $R^TR = I_3$을 미분하면 $(R')^TR + R^TR' = 0$, 곧 $A^T = -A$이다. 회전 (1)의 (ii)에 의해 $t$마다 $A(t) = K_{\Omega(t)}$인 $\Omega(t)$가 정확히 하나 있다. $R^T$와 $R'$이 미분가능하므로 $A$도 미분가능하고, $\Omega$의 성분은 $A$의 성분이므로($K_a$의 정의) $\Omega$는 미분가능하다.

$R(t) = \operatorname{Rot}(u, \theta(t))$라 하고 $K = K_u$라 하자. $R = I_3 + (\sin\theta)K + (1 - \cos\theta)KK$이므로 $R' = \theta'\bigl((\cos\theta)K + (\sin\theta)KK\bigr)$이다. 회전 (1)의 (iii)에 의해 $KKK = -K$이므로
$$
\begin{aligned}
RK &= K + (\sin\theta)KK \\
&\quad - (1 - \cos\theta)K \\
&= (\cos\theta)K + (\sin\theta)KK
\end{aligned}
$$
이다. 따라서 $R' = \theta'RK = RK_{\theta'u}$이고, $\Omega$가 하나뿐이므로 $\Omega = \theta'u$이다.

**(2)** 행렬값 (3)에 의해 $R$와 $X$가 미분가능하면 $RX$도 그렇고, $X = R^Ty$이므로 거꾸로도 그렇다. 이때
$$
\begin{aligned}
(RX)' &= R'X + RX' \\
&= R(X' + \Omega \times X)
\end{aligned}
$$
이다. $y$나 $X$ 가운데 하나가 두 번 미분가능하다고 하자. $X = R^Ty$, $y = RX$를 미분한 식의 오른쪽은 다시 미분가능한 함수들의 곱과 합이므로 다른 하나도 두 번 미분가능하다. $Z = X' + \Omega \times X$라 하면 $y' = RZ$이고 $R^Ty' = Z$이다. 위의 식을 $Z$에 쓰면 외적 (7)의 (iii)에 의해
$$
\begin{aligned}
R^Ty'' &= Z' + \Omega \times Z \\
&= X'' + \Omega' \times X + \Omega \times X' \\
&\quad + \Omega \times X' + \Omega \times (\Omega \times X)
\end{aligned}
$$
이다.

**(3)** $R^T(t)$는 가역이므로 $m_0y'' = \Phi$인 것은 $m_0R^Ty'' = R^T\Phi$인 것과 같다. (2)의 식을 넣고 $m_0X''$ 밖의 항을 오른쪽으로 옮기면 된다.

**(4)** $\theta(t) = \omega t$로 (1)을 쓰면 $\Omega = \omega u = w$이다. 회전 (2)에 의해 $R(t)u = u$이므로 $R(t)w = w$이다. $\Omega' = 0$이므로 오일러 힘은 $0$이다. $w = 0$이면 $\omega = 0$이고 $R(t) = \operatorname{Rot}(u, 0) = I_3$이다.

(i) 외적 (4)에 의해 $\lVert w \times a \rVert^2 = \lVert w \rVert^2\lVert a \rVert^2 - \langle w, a \rangle^2$이다. $a$의 $j$번째 성분으로 편미분하면 $2\lVert w \rVert^2a_j - 2\langle w, a \rangle w_j$이므로 $-\operatorname{grad} V_w(a) = m_0(\lVert w \rVert^2a - \langle w, a \rangle w)$이다. 회전 (1)의 (i), (iii)에 의해 $w \times (w \times a) = \langle w, a \rangle w - \lVert w \rVert^2a$이므로 이것은 $-m_0\,w \times (w \times a)$이다.

(ii) 외적 (3)이다.

(iii) $t$를 고정하고 $A = R(t)$라 하자. $Q$에서 $W(Aa) = W(a)$이다. $a \in Q$, $h \in \mathbb{R}^3$일 때 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)의 (ii)로 $\tau = 0$에서 $W(Aa + \tau Ah) = W(a + \tau h)$의 양쪽을 미분하면 $\langle \operatorname{grad} W(Aa), Ah \rangle = \langle \operatorname{grad} W(a), h \rangle$이고, 모든 $h$에서 그러하므로 $A^T\operatorname{grad} W(Aa) = \operatorname{grad} W(a)$이다. $X(t) \in Q$인 것은 정확히 $y(t) \in Q$일 때이다($R(t)^{-1} = R(-t)$이고 회전 (5)). $\Phi = -\operatorname{grad} W(y)$로 (3)을 쓰면 $R^T\Phi = -\operatorname{grad} W(X)$이고 원심력은 (i)에 의해 $-\operatorname{grad} V_w(X)$이므로 같은 조건의 방정식이 나온다. $G(a, b) = -2m_0\,w \times b$는 (ii)에 의해 속도에 수직이므로 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 (1)의 (i)을 퍼텐셜 에너지 $W + V_w$에 쓰면 $E_w$는 $t$에 무관하다.

$R(t)$는 내적을 보존하므로 (2)에 의해 $\lVert y' \rVert = \lVert X' + w \times X \rVert$이고, $W(y) = W(X)$이다. 또 $R^Tw = w$이고 $R^T(y \times y') = X \times (X' + w \times X)$이므로, 외적 (2)에 의해
$$
\begin{aligned}
\langle w, L \rangle &= m_0\langle w, X \times (X' + w \times X) \rangle \\
&= m_0\langle w \times X, X' + w \times X \rangle \\
&= m_0\langle w \times X, X' \rangle \\
&\quad + m_0\lVert w \times X \rVert^2
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
E &= \tfrac{1}{2}m_0\lVert X' \rVert^2 + m_0\langle w \times X, X' \rangle \\
&\quad + \tfrac{1}{2}m_0\lVert w \times X \rVert^2 + W(X)
\end{aligned}
$$
이므로 빼면 $E - \langle w, L \rangle = E_w$이다.
:::

## 예시와 반례

:::example[멈춰 있는 질점을 회전 좌표계에서 보기]
$w = e_3$, 곧 $R(t) = \operatorname{Rot}(e_3, t)$이고 $y(t) = e_1$로 멈춰 있는 질점을 봅시다. $m_0 = 1$이고 힘은 없습니다. $X(t) = R(t)^Te_1 = (\cos t, -\sin t, 0)$이므로 회전 좌표계에서는 반지름 $1$인 원을 거꾸로 돕니다. $X' = -e_3 \times X$이므로 코리올리 힘은 $-2\,e_3 \times X' = 2\,e_3 \times (e_3 \times X) = -2X$이고 원심력은 $-e_3 \times (e_3 \times X) = X$입니다. 둘의 합 $-X$가 $X''$과 같습니다. 원심력만 있다고 하면 질점이 바깥으로 밀려나야 하는데, 두 배 큰 코리올리 힘이 안쪽을 향합니다. $E_w = \tfrac{1}{2} - \tfrac{1}{2} = 0$이고 $E = 0$, $L = 0$이므로 $E_w = E - \langle w, L \rangle$도 맞습니다.
:::

:::example[힘이 없는 질점의 곧은 길]
힘이 없는 질점 $y(t) = te_1$을 같은 좌표계에서 보면 $X(t) = (t\cos t, -t\sin t, 0)$입니다. 원점에서 출발해 나선을 그리며 멀어집니다. 처음 좌표계에서는 직선이지만 회전 좌표계에서는 굽은 길입니다.
:::

:::counterexample[회전이 변할 때 오일러 힘을 빼면]
$R(t) = \operatorname{Rot}(e_3, t^2/2)$이고 $m_0 = 1$, $y(t) = e_1$이라 합시다. (1)에 의해 $\Omega(t) = te_3$입니다. $X(t) = (\cos(t^2/2), -\sin(t^2/2), 0)$이고 $X''(0) = -e_2$입니다. $t = 0$에서는 $\Omega = 0$이므로 코리올리 힘과 원심력이 모두 $0$입니다. $X''(0)$은 오일러 힘 $-\Omega'(0) \times X(0) = -e_3 \times e_1 = -e_2$에서만 나옵니다. 일정한 회전에서만 이 항을 뺄 수 있습니다.
:::

:::counterexample[회전에 불변이 아닌 퍼텐셜 에너지]
$w = e_3$, $m_0 = 1$이고 $W(a) = -a_1$, 곧 처음 좌표계에서 고른 힘 $e_1$이 작용한다고 합시다. (3)의 $R^T\Phi$는 $R(t)^Te_1 = (\cos t, -\sin t, 0)$이어서 $X$가 같아도 $t$에 따라 달라집니다. 회전 좌표계의 방정식은 (4)의 (iii)의 꼴이 아닙니다. $0$에서 원점에 멈춰 있던 질점은 $y(t) = \tfrac{1}{2}t^2e_1$로 움직여 $E = 0$, $L = 0$입니다. 같은 식으로 $L$이 변하는 운동을 보려면 $0$에서의 자리를 $e_2$, 속도를 $0$으로 두면 됩니다. $y(t) = e_2 + \tfrac{1}{2}t^2e_1$이고 $L = y \times y' = -te_3$이므로 $E$가 일정해도 $E - \langle w, L \rangle$은 $t$만큼 변합니다.
:::

## 확인 질문

:::check[회전 좌표계에서 멈춰 있는 질점에는 어떤 관성력이 나타나는가?]
$X$가 상수이면 $X' = 0$이므로 코리올리 힘은 $0$입니다. 원심력 $-m_0\,\Omega \times (\Omega \times X)$와 오일러 힘 $-m_0\,\Omega' \times X$는 나타날 수 있습니다. $X$가 $\Omega$와 나란하면 원심력도 $0$입니다.
:::

:::check[코리올리 힘이 $0$인 채로 움직일 수 있는가?]
있습니다. $\Omega \times X' = 0$이면 되므로, 회전 좌표계에서 본 속도가 $\Omega$와 나란하면 그렇습니다. 축을 따라 곧장 오르내리는 질점이 그런 예입니다.
:::
