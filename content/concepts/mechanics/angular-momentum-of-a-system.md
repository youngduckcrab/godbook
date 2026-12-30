---
title: 질점계의 각운동량
title_en: Angular Momentum of a System of Point Masses
aliases: [각운동량 보존, 총각운동량, 토크, 돌림힘, 궤도 각운동량과 스핀 각운동량, angular momentum, conservation of angular momentum, torque]
kind: theorem
field: mechanics
msc: ["70F10", "70H33"]
level: undergrad
summary: 각운동량은 자리와 운동량의 외적을 질점마다 더한 것이고, 그 변화율은 자리와 힘의 외적의 합이다. 내력이 두 질점을 잇는 직선 방향이면 내력은 여기에 나타나지 않는다. 각운동량은 질량중심의 몫과 질량중심에 대한 몫으로 나뉘고, 퍼텐셜 에너지가 회전에 불변이면 보존된다.
requires: [momentum-and-center-of-mass, newton-equation-of-motion, cross-product, continuously-differentiable-map, rotation-about-an-axis, finite-sums-in-a-ring, finite-double-sum-of-reals, derivative-and-monotonicity, continuous-partials-imply-differentiable, chain-rule-along-a-curve]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.2 소절, 식 (1.28)과 그 앞뒤의 설명 (p.30); 1.3절, Example 1.3에 이어지는 예와 그 아래의 설명 (p.38); 2.1절, 식 (2.5)와 2.1.1 소절, 식 (2.6) (p.43)"
    checked: original
    note: "출처는 각운동량을 질량중심의 몫과 질량중심에 대한 몫으로 나누는 식 (1.28)을 적고, 외력이 없고 내력이 거리에만 따라 달라지면 각운동량이 보존된다고 증명 없이 말한다. 이 항목은 (1.28)을 (2)로 증명하고, 두 몫이 저마다 만족하는 식 (4)와 기준점을 바꾸는 식 (3)을 더하며, 보존의 조건을 내력의 방향에 대한 것(1)과 회전 불변에 대한 것(5)으로 나누어 증명한다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, 연습문제 8.13 (p.242)"
    checked: original
    note: "거리에만 따라 달라지는 퍼텐셜에서 움직이는 질점 하나의 각운동량이 보존됨을 보이라는 문제이다. (5)의 (ii)에서 n = 1인 경우에 든다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모 두 곳과 각속도의 이름, 설명 글의 일반 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$, 질량 $m_1, \dots, m_n$, 열린집합 $Q \subseteq \mathbb{R}^{3n}$, 연속미분가능한 힘 $F : Q \frown \mathbb{R}^{3n} \to \mathbb{R}^{3n}$과 $F_i$, 총질량 $m$, 질량중심 $\mathbf{c}(a)$, 운동량 $\mathbf{P}(b)$와 해를 따른 $c(t)$, $P(t)$, 내력과 외력으로의 분해 $F_i = \sum_j f_{ij} + g_i$는 [[momentum-and-center-of-mass|운동량과 질량중심]]의 것이다. 질점계의 운동방정식과 그 해, 자리 $a_i$는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이고, $\times$는 [[cross-product|외적]]이다.

**각운동량.** $a$, $b \in \mathbb{R}^{3n}$에 대하여
$$
\mathbf{L}(a, b) = \sum_{i=1}^{n} m_i\,a_i \times b_i
$$
를 자리가 $a$, 속도가 $b$인 질점계의 (원점에 대한) **각운동량**(angular momentum)이라 한다. $y : I \to \mathbb{R}^{3n}$이 해이면 $L(t) = \mathbf{L}(y(t), y'(t))$로 쓴다. 다음이 성립한다.

1. (각운동량의 변화) $y : I \to \mathbb{R}^{3n}$이 해이면 $L$은 미분가능하고
   $$
   L' = \sum_{i=1}^{n} y_i \times F_i(y, y')
   $$
   이다. $F$가 내력과 외력으로 분해되고 상태공간의 모든 점 $a \frown b$와 모든 $i$, $j$에서
   $$
   (a_i - a_j) \times f_{ij}(a, b) = 0
   $$
   이면 $L' = \sum_{i=1}^{n} y_i \times g_i(y, y')$이다. 이에 더해 상태공간의 모든 점에서 $\sum_{i=1}^{n} a_i \times g_i(a, b) = 0$이면 해마다 $L$은 상수이다.
2. (질량중심에 대한 분해) $a$, $b \in \mathbb{R}^{3n}$에 대하여 $\mathbf{v}(b) = \frac{1}{m}\mathbf{P}(b)$라 하고
   $$
   \begin{aligned}
   \boldsymbol{\Lambda}(a, b) = \sum_{i=1}^{n} m_i\,&(a_i - \mathbf{c}(a)) \\
   &\times (b_i - \mathbf{v}(b))
   \end{aligned}
   $$
   라 하면
   $$
   \begin{aligned}
   \mathbf{L}(a, b) &= m\,\mathbf{c}(a) \times \mathbf{v}(b) \\
   &\quad + \boldsymbol{\Lambda}(a, b)
   \end{aligned}
   $$
   이다. 해를 따라 $\Lambda(t) = \boldsymbol{\Lambda}(y(t), y'(t))$로 쓰면 $L = mc \times c' + \Lambda$이다.
3. (기준점 바꾸기) $p \in \mathbb{R}^3$이면
   $$
   \begin{aligned}
   &\sum_{i=1}^{n} m_i\,(a_i - p) \times b_i \\
   &\quad = \mathbf{L}(a, b) - p \times \mathbf{P}(b)
   \end{aligned}
   $$
   이다. 왼쪽을 점 $p$에 대한 각운동량이라 한다. $\mathbf{P}(b) = 0$이면 이것은 $p$에 무관하다.
4. (두 몫의 변화) $y$가 해이면
   $$
   \begin{aligned}
   &(mc \times c')' \\
   &\quad = c \times \sum_{i=1}^{n} F_i(y, y'), \\
   &\Lambda' = \sum_{i=1}^{n} (y_i - c) \\
   &\qquad\qquad \times F_i(y, y')
   \end{aligned}
   $$
   이다. (1)의 둘째 문장의 가정이 성립하면 두 식에서 $F_i$를 모두 $g_i$로 바꾸어도 된다. 특히 이에 더해 외력이 모두 $0$이면 $mc \times c'$과 $\Lambda$는 저마다 상수이다.
5. (회전에 불변인 퍼텐셜 에너지) $W : Q \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하고 $\operatorname{grad}_i W(a)$는 $\operatorname{grad} W(a)$의 $i$번째 자리라 하고
   $$
   \mathbf{N}(a) = \sum_{i=1}^{n} a_i \times \operatorname{grad}_i W(a)
   $$
   로 쓴다. $3 \times 3$ 행렬 $R$와 $a \in \mathbb{R}^{3n}$에 대하여 $R \cdot a = Ra_1 \frown \cdots \frown Ra_n$으로 쓴다. $u \in \mathbb{R}^3$은 단위벡터이고 $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]이다.
   - (i) $a \in Q$, $\theta \in \mathbb{R}$, $\operatorname{Rot}(u, \theta) \cdot a \in Q$이면 언제나 $W(\operatorname{Rot}(u, \theta) \cdot a) = W(a)$라 하자. 그러면 모든 $a \in Q$에서 $\langle u, \mathbf{N}(a) \rangle = 0$이다. $W$가 두 번 연속미분가능하고 $F(a, b) = -\operatorname{grad} W(a)$이면 해마다 $\langle u, L \rangle$은 상수이다.
   - (ii) (i)의 가정이 모든 단위벡터 $u$에서 성립하면 모든 $a \in Q$에서 $\mathbf{N}(a) = 0$이고, $W$가 두 번 연속미분가능하고 $F(a, b) = -\operatorname{grad} W(a)$이면 해마다 $L$은 상수이다.
:::

:::english
The number $n$, the masses, the open set $Q \subseteq \mathbb{R}^{3n}$, the continuously differentiable force $F$ with components $F_i$, the total mass $m$, the center of mass $\mathbf{c}(a)$, the momentum $\mathbf{P}(b)$, the curves $c(t)$, $P(t)$ along a solution, and the decomposition $F_i = \sum_j f_{ij} + g_i$ into internal and external forces are those of the item on momentum and center of mass; $\times$ is the cross product in $\mathbb{R}^3$.

**Angular momentum.** For $a, b \in \mathbb{R}^{3n}$ the vector $\mathbf{L}(a, b) = \sum_i m_i\,a_i \times b_i$ is the angular momentum (about the origin) of the system with position $a$ and velocity $b$. For a solution $y : I \to \mathbb{R}^{3n}$ write $L(t) = \mathbf{L}(y(t), y'(t))$. The following hold.

1. (Change of angular momentum) If $y$ is a solution, then $L$ is differentiable and $L' = \sum_i y_i \times F_i(y, y')$. If $F$ is decomposed into internal and external forces and $(a_i - a_j) \times f_{ij}(a, b) = 0$ at every point $a \frown b$ of the phase space and for all $i, j$, then $L' = \sum_i y_i \times g_i(y, y')$. If moreover $\sum_i a_i \times g_i(a, b) = 0$ at every point of the phase space, then $L$ is constant for every solution.
2. (Decomposition about the center of mass) For $a, b \in \mathbb{R}^{3n}$ let $\mathbf{v}(b) = \frac{1}{m}\mathbf{P}(b)$ and $\boldsymbol{\Lambda}(a, b) = \sum_i m_i\,(a_i - \mathbf{c}(a)) \times (b_i - \mathbf{v}(b))$. Then $\mathbf{L}(a, b) = m\,\mathbf{c}(a) \times \mathbf{v}(b) + \boldsymbol{\Lambda}(a, b)$. Along a solution, with $\Lambda(t) = \boldsymbol{\Lambda}(y(t), y'(t))$, this reads $L = mc \times c' + \Lambda$.
3. (Change of base point) For $p \in \mathbb{R}^3$ we have $\sum_i m_i\,(a_i - p) \times b_i = \mathbf{L}(a, b) - p \times \mathbf{P}(b)$. The left-hand side is the angular momentum about the point $p$. If $\mathbf{P}(b) = 0$ it does not depend on $p$.
4. (Change of the two parts) If $y$ is a solution, then $(mc \times c')' = c \times \sum_i F_i(y, y')$ and $\Lambda' = \sum_i (y_i - c) \times F_i(y, y')$. Under the hypothesis of the second sentence of (1), every $F_i$ in these two formulas may be replaced by $g_i$. In particular, if moreover all external forces vanish, then $mc \times c'$ and $\Lambda$ are each constant.
5. (Rotation-invariant potential energy) Let $W : Q \to \mathbb{R}$ be continuously differentiable, with $\operatorname{grad}_i W(a)$ the $i$th position of $\operatorname{grad} W(a)$, and write $\mathbf{N}(a) = \sum_i a_i \times \operatorname{grad}_i W(a)$. For a $3 \times 3$ matrix $R$ and $a \in \mathbb{R}^{3n}$ write $R \cdot a = Ra_1 \frown \cdots \frown Ra_n$. Let $u \in \mathbb{R}^3$ be a unit vector and $\operatorname{Rot}(u, \theta)$ the rotation with axis $u$ and angle $\theta$. (i) Suppose $W(\operatorname{Rot}(u, \theta) \cdot a) = W(a)$ whenever $a \in Q$, $\theta \in \mathbb{R}$ and $\operatorname{Rot}(u, \theta) \cdot a \in Q$. Then $\langle u, \mathbf{N}(a) \rangle = 0$ for all $a \in Q$. If $W$ is twice continuously differentiable and $F(a, b) = -\operatorname{grad} W(a)$, then $\langle u, L \rangle$ is constant for every solution. (ii) If the hypothesis of (i) holds for every unit vector $u$, then $\mathbf{N}(a) = 0$ for all $a \in Q$, and if $W$ is twice continuously differentiable and $F(a, b) = -\operatorname{grad} W(a)$, then $L$ is constant for every solution.
:::

## 직관

운동량이 "얼마나 세게 나아가는가"를 재는 양이라면 각운동량은 "원점 둘레를 얼마나 세게 도는가"를 재는 양입니다. 외적 $a_i \times b_i$는 자리와 속도가 만드는 평면에 수직이고, 자리와 속도가 나란하면 $0$입니다. 원점을 향해 곧장 다가오는 질점의 각운동량은 $0$이라는 뜻입니다. 도는 정도는 어디를 기준으로 재느냐에 따라 다르므로, 각운동량은 운동량과 달리 기준점에 따라 값이 바뀝니다((3)).

운동량이 보존되려면 내력이 짝마다 반대이기만 하면 됩니다. 각운동량에는 조건이 하나 더 필요합니다. 크기가 같고 방향이 반대인 두 힘도, 두 질점을 잇는 직선에서 비켜난 방향이면 둘을 함께 돌리기 때문입니다. 문을 양손으로 밀고 당겨 돌리는 것과 같습니다. (1)의 조건 $(a_i - a_j) \times f_{ij} = 0$은 힘이 두 질점을 잇는 직선을 따라 작용한다는 말입니다. 힘이 $0$이어도 이 조건이 성립합니다.

(2)와 (4)는 돌면서 날아가는 물체의 운동을 둘로 나눕니다. 던진 막대의 각운동량은 질량중심이 원점 둘레를 도는 몫과 막대가 질량중심 둘레를 도는 몫의 합이고, 뒤의 몫은 힘을 질량중심에서 잰 자리와 외적한 것만으로 변합니다. 질량중심이 가속되고 있어도 그렇습니다.

(5)는 평행이동과 운동량의 관계를 회전으로 바꾼 것입니다. 계를 통째로 돌려도 퍼텐셜 에너지가 그대로이면 각운동량이 보존되고, 한 축 둘레로만 그렇다면 그 축 방향의 성분만 보존됩니다.

## 증명

:::idea
$y_i \times y_i'$을 미분하면 $y_i' \times y_i' = 0$이어서 $y_i \times y_i''$만 남는다. 내력의 이중 합에서는 $(i, j)$ 항과 $(j, i)$ 항을 짝지으면 $(y_i - y_j) \times f_{ij}$가 나온다. (5)는 $\operatorname{Rot}(u, \theta)x$의 $\theta = 0$에서의 미분계수가 $u \times x$라는 것과 삼중곱의 순환에서 나온다.
:::

:::hint
$S = \sum_i\sum_j a_i \times f_{ij}$에서 첨자의 이름을 바꾸면 $S = \sum_i\sum_j a_j \times f_{ji}$이다. 두 식을 더해 보라.
:::

:::hint
(5)에서는 $\langle g, u \times x \rangle = \langle u, x \times g \rangle$를 쓰라.
:::

:::proof
"외적 (n)", "운동량 (n)"은 [[cross-product|외적]], [[momentum-and-center-of-mass|운동량과 질량중심]]의 번호이다. 외적은 두 자리에 대해 저마다 선형이므로(외적 (1)의 (i)) [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 합의 기호와 바꿀 수 있다.

**(1)** 해의 정의와 뉴턴 방정식과 상태공간의 (5)에 의해 $m_iy_i'' = F_i(y, y')$이다. 외적 (7)의 (iii)과 (1)의 (ii)에 의해 $(m_iy_i \times y_i')' = m_iy_i' \times y_i' + m_iy_i \times y_i'' = y_i \times F_i(y, y')$이고, 이것을 더하면 첫째 식이다. 분해가 있다고 하고 상태공간의 한 점에서 $S = \sum_i\sum_j a_i \times f_{ij}$라 하자. 성분마다 [[finite-double-sum-of-reals|실수의 이중 합]]의 (1)을 쓰고 첨자의 이름을 바꾸면
$$
\begin{aligned}
S &= \sum_{i=1}^{n}\sum_{j=1}^{n} a_j \times f_{ji} \\
&= -\sum_{i=1}^{n}\sum_{j=1}^{n} a_j \times f_{ij}
\end{aligned}
$$
이다. 둘째 등호는 $f_{ji} = -f_{ij}$이다. $S$의 두 표현을 더하면 $2S = \sum_i\sum_j (a_i - a_j) \times f_{ij} = 0$이므로 $S = 0$이다. 따라서 $\sum_i a_i \times F_i = \sum_i a_i \times g_i$이고 둘째 식이 나온다. 마지막 문장의 가정이 있으면 $L' = 0$이고, 성분마다 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 쓰면 $L$은 상수이다.

**(2)** $a$, $b$를 고정하고 $\bar{a} = \mathbf{c}(a)$, $\bar{b} = \mathbf{v}(b)$라 하자. 운동량 (3)의 (i)을 $u_i = a_i$와 $u_i = b_i$에 쓰면 $\sum_i m_i(a_i - \bar{a}) = 0$, $\sum_i m_i(b_i - \bar{b}) = 0$이다. $a_i = \bar{a} + (a_i - \bar{a})$, $b_i = \bar{b} + (b_i - \bar{b})$를 넣어 펼치면
$$
\begin{aligned}
&\mathbf{L}(a, b) \\
&= m\,\bar{a} \times \bar{b} \\
&\quad + \bar{a} \times \sum_{i=1}^{n} m_i(b_i - \bar{b}) \\
&\quad + \Bigl(\sum_{i=1}^{n} m_i(a_i - \bar{a})\Bigr) \times \bar{b} \\
&\quad + \boldsymbol{\Lambda}(a, b)
\end{aligned}
$$
이고 가운데 두 항은 $0$이다. 해를 따라서는 운동량 (1)에 의해 $\mathbf{v}(y') = m^{-1}P = c'$이다.

**(3)** $\sum_i m_i(a_i - p) \times b_i = \sum_i m_ia_i \times b_i - p \times \sum_i m_ib_i$이다.

**(4)** 운동량 (1)에 의해 $(mc \times c')' = mc' \times c' + c \times mc'' = c \times \sum_i F_i(y, y')$이다. (2)에서 $\Lambda = L - mc \times c'$이므로 (1)에 의해 $\Lambda' = \sum_i y_i \times F_i - c \times \sum_i F_i = \sum_i (y_i - c) \times F_i$이다. (1)의 둘째 문장의 가정이 있으면 $\sum_i y_i \times F_i = \sum_i y_i \times g_i$이고, 운동량 (1)에 의해 $\sum_i F_i = \sum_i g_i$이므로 두 식의 $F_i$를 $g_i$로 바꿀 수 있다. 외력이 모두 $0$이면 두 도함수가 모두 $0$이다.

**(5)** (i) $a \in Q$라 하고 $\eta(\theta) = \operatorname{Rot}(u, \theta) \cdot a$라 하자. 축과 각으로 정한 회전의 (2)에 의해 $\eta$의 $i$번째 자리는
$$
\begin{aligned}
&(\cos\theta)a_i + (\sin\theta)(u \times a_i) \\
&\quad + (1 - \cos\theta)\langle u, a_i \rangle u
\end{aligned}
$$
이다. 따라서 $\eta$는 미분가능하고 $\eta(0) = a$이며, $\eta'(0)$의 $i$번째 자리는 $u \times a_i$이다. $Q$가 열린집합이고 $\eta$가 연속이므로 양수 $r$가 있어 $|\theta| < r$이면 $\eta(\theta) \in Q$이고, 가정에 의해 $W(\eta(\theta)) = W(a)$이다. [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (1)과 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 $(-r, r)$ 위의 $\eta$에 쓰면, 뉴턴 방정식과 상태공간의 (5)와 외적 (2)에 의해
$$
\begin{aligned}
0 &= \langle \operatorname{grad} W(a), \eta'(0) \rangle \\
&= \sum_{i=1}^{n} \langle \operatorname{grad}_i W(a), u \times a_i \rangle \\
&= \sum_{i=1}^{n} \langle u, a_i \times \operatorname{grad}_i W(a) \rangle \\
&= \langle u, \mathbf{N}(a) \rangle
\end{aligned}
$$
이다. $F = -\operatorname{grad} W$이면 (1)에 의해 $\langle u, L \rangle' = -\langle u, \mathbf{N}(y) \rangle = 0$이다.

(ii) $a \in Q$이고 $z = \mathbf{N}(a)$라 하자. $z \ne 0$이면 $u = \lVert z \rVert^{-1}z$에 (i)을 쓰면 $\lVert z \rVert = \langle u, z \rangle = 0$이므로 모순이다. 따라서 $z = 0$이고, $F = -\operatorname{grad} W$이면 (1)에 의해 $L' = -\mathbf{N}(y) = 0$이다.
:::

## 예시와 반례

:::example[원점을 향하거나 등지는 힘을 받는 질점 하나]
$n = 1$이고 $\rho : Q \to \mathbb{R}$가 연속미분가능하며 $F(a, b) = \rho(a)a$라 합시다. 힘 전체를 외력으로 보면 $a \times F(a, b) = 0$이므로 (1)에 의해 $L = m_1y \times y'$은 일정합니다. $\rho$가 $\lVert a \rVert$만의 함수가 아니어도 됩니다. 외적 (3)에 의해 $\langle y(t), L \rangle = 0$이므로, $L \ne 0$이면 질점은 원점을 지나고 $L$에 수직인 평면을 벗어나지 않습니다.
:::

:::example[거리에 따라 달라지는 퍼텐셜 에너지]
$Q$가 $i \ne j$일 때 $a_i \ne a_j$인 $a$ 전체의 집합이고, $i < j$인 짝마다 두 번 연속미분가능한 함수 $h_{ij} : (0, \infty) \to \mathbb{R}$가 있어 $W(a)$가 $h_{ij}(\lVert a_i - a_j \rVert)$를 모두 더한 것이라 합시다. 회전은 두 점 사이의 거리를 바꾸지 않으므로 (5)의 (ii)에 의해 $L$은 일정합니다. 평행이동도 거리를 바꾸지 않으므로 [[momentum-and-center-of-mass|운동량과 질량중심]]의 (4)에 의해 운동량도 일정합니다.
:::

:::counterexample[두 질점을 잇는 직선에서 비켜난 내력]
$n = 2$, $m_1 = m_2 = 1$, $Q = \mathbb{R}^6$이고 외력은 없으며
$$
f_{12}(a, b) = e_3 \times (a_1 - a_2)
$$
라 합시다. $f_{21} = -f_{12} = e_3 \times (a_2 - a_1)$이므로 운동량은 일정합니다. $a_1 = e_1$, $a_2 = -e_1$이면 $f_{12} = 2e_2$, $f_{21} = -2e_2$이고, 이 자리를 지나는 순간
$$
\begin{aligned}
L' &= e_1 \times 2e_2 \\
&\quad + (-e_1) \times (-2e_2) = 4e_3
\end{aligned}
$$
입니다. 바깥에서 아무 힘도 작용하지 않는데 각운동량이 변합니다. 힘이 짝마다 반대라는 것만으로는 각운동량이 보존되지 않습니다.
:::

:::counterexample[기준점에 따라 달라지는 각운동량]
질량 $1$인 질점 하나가 힘 없이 $y(t) = te_1$로 움직이면 원점에 대한 각운동량은 $te_1 \times e_1 = 0$입니다. 점 $p = e_2$에 대한 각운동량은 (3)에 의해 $-e_2 \times e_1 = e_3$입니다. 둘 다 일정하지만 값이 다릅니다. 운동량이 $0$이 아니기 때문입니다.
:::

## 확인 질문

:::check[힘을 받지 않는 질점 하나의 각운동량은 일정한가?]
일정합니다. $y(t) = a + tb$이면 $y \times y' = (a + tb) \times b = a \times b$입니다. 직선 위를 움직여도 그 직선이 원점을 지나지 않고 $b \ne 0$이면 각운동량은 $0$이 아닙니다. 각운동량이 $0$이 아니라는 것은 자취가 굽었다는 뜻이 아닙니다.
:::

:::check[고른 외력 $g_i = m_ig$를 받는 질점계에서 $\Lambda$는 어떻게 변하는가?]
내력이 (1)의 조건을 만족하면 (4)에 의해 $\Lambda' = \sum_i m_i(y_i - c) \times g$이고, $\sum_i m_i(y_i - c) = 0$이므로 $\Lambda' = 0$입니다. 고른 외력은 질량중심을 가속하지만 질량중심에 대한 각운동량을 바꾸지 못합니다.
:::
