---
title: 움직이는 강체의 방정식
title_en: Equations of Motion of a Rigid Body
aliases: [강체의 운동방정식, 강체의 각운동량, 강체의 운동에너지, 돌림힘, 달랑베르의 원리, 가상 일의 원리, 고정점이 있는 강체, rigid body motion, torque, "d'Alembert's principle"]
kind: theorem
field: mechanics
msc: ["70E15", "70E17"]
level: undergrad
summary: 질점 사이의 거리가 변하지 않는 물체의 배치를 질량중심의 자리와 회전행렬로 적고, 힘을 받는 강체의 운동을 정의한다. 이 정의는 질량중심의 방정식과 각운동량의 방정식 둘과 같고, 각운동량과 운동에너지는 관성행렬과 각속도로 적힌다. 한 점이 고정된 물체와 고른 중력을 받는 물체도 다룬다.
requires: [interval, standard-inner-product, norm-in-inner-product-space, cross-product, rotation-group, angular-velocity, inertia-matrix, angular-momentum-of-a-system, curves-and-mean-value-inequality, orthogonal-matrix, momentum-and-center-of-mass]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.2.1 소절 Kinetic Energy and Tensor of Inertia, 식 (7.10)–(7.13), p.127; 7.2.2 소절 Lagrangian of a Rigid Body, 식 (7.20)–(7.24), pp.130–131; 7.2.3 소절의 식 (7.32), (7.33), pp.132–133"
    checked: original
    note: "출처는 회전행렬의 성분을 좌표로 삼고 직교성을 라그랑주 승수로 넣은 라그랑지언에서 행렬 꼴의 운동방정식 (7.24)를 얻는다. 이 항목은 라그랑지언을 쓰지 않는다. 물체의 거리를 바꾸지 않는 속도 모두에 대하여 남는 힘이 하는 일이 0 이라는 조건을 정의로 삼고, 그것이 질량중심의 방정식과 각운동량의 방정식 둘과 같음을 보인다. 운동에너지를 각속도의 이차형식으로 적는 것은 식 (7.13)이고, 각운동량이 관성행렬과 각속도의 곱이라는 것은 출처에서는 정의 (7.32)이다. 출처의 물체는 밀도로 주어지고 이 항목의 물체는 유한 개의 질점이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 두 주관성모멘트가 같은 경우와 질점이 하나인 경우에 거짓이던 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$I$는 [[interval|구간]]이고, $\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]], $\operatorname{SO}(3)$은 [[rotation-group|회전군]]의 것이다. 미분가능한 회전 $R : I \to M_{3 \times 3}$과 그 각속도 $w$, 몸에서 본 각속도 $\Omega$는 [[angular-velocity|각속도]]의 것이고, $w = R\Omega$이다. 행렬값 함수나 곡선이 두 번 미분가능하다는 것은 그것과 그 도함수가 미분가능하다는 뜻이다. $(m_i, X_i)_{1 \le i \le r}$는 [[inertia-matrix|관성행렬]]의 질점계이고($m_i > 0$), $\mathsf{I}$는 그 관성행렬, $m = \sum_{i=1}^{r} m_i$이다.

**물체와 배치.** $\sum_{i=1}^{r} m_iX_i = 0$이라 하자. $X_i$는 물체에 붙인 좌표로 적은 $i$번째 질점의 자리이고, 이 조건은 그 좌표의 원점이 질량중심이라는 뜻이다. $c : I \to \mathbb{R}^3$이 두 번 미분가능한 곡선이고 $R : I \to M_{3 \times 3}$이 두 번 미분가능한 회전일 때
$$
y_i(t) = c(t) + R(t)X_i
$$
를 $i$번째 질점의 자리로 하는 $(c, R)$를 $I$ 위의 **강체의 움직임**이라 한다.

**힘을 받아 움직이는 강체.** 곡선 $F_1, \dots, F_r : I \to \mathbb{R}^3$이 주어져 있다. $F_i(t)$는 시각 $t$에 $i$번째 질점에 작용하는 힘이다. 강체의 움직임 $(c, R)$가 **힘 $F_1, \dots, F_r$ 아래 움직이는 강체**라는 것은 정확히, 모든 $t \in I$와 모든 $u$, $a \in \mathbb{R}^3$에서
$$
\begin{aligned}
\sum_{i=1}^{r} \bigl\langle &m_iy_i'' - F_i, \\
&u + a \times (y_i - c) \bigr\rangle = 0
\end{aligned}
$$
일 때이다. 힘이 자리와 속도의 함수로 주어져 있으면, 그 함수에 $y_i(t)$와 $y_i'(t)$를 넣은 것을 $F_i(t)$로 한다. 다음이 성립한다.

1. (거리와 속도) $(c, R)$가 강체의 움직임이면 $\lVert y_i - y_j \rVert$는 상수 $\lVert X_i - X_j \rVert$이고, $c = \frac{1}{m}\sum_{i=1}^{r} m_iy_i$이며
   $$
   y_i' = c' + w \times (y_i - c)
   $$
   이다.
2. (각운동량과 운동에너지) $\Lambda = \sum_{i=1}^{r} m_i(y_i - c) \times (y_i' - c')$이라 하면
   $$
   \begin{aligned}
   \Lambda &= R\,\mathsf{I}\,\Omega, \\
   \frac{1}{2}\sum_{i=1}^{r} m_i\lVert y_i' \rVert^2 &= \tfrac{1}{2}m\lVert c' \rVert^2 \\
   &\quad + \tfrac{1}{2}\langle \mathsf{I}\,\Omega, \Omega \rangle
   \end{aligned}
   $$
   이다. $\Lambda$는 [[angular-momentum-of-a-system|질점계의 각운동량]]의 (2)의 질량중심에 대한 각운동량이다.
3. (운동방정식) $N = \sum_{i=1}^{r} (y_i - c) \times F_i$를 질량중심에 대한 **돌림힘**(torque)이라 한다. 강체의 움직임 $(c, R)$가 힘 $F_1, \dots, F_r$ 아래 움직이는 강체인 것은 정확히 모든 $t \in I$에서
   $$
   \begin{aligned}
   mc'' &= \sum_{i=1}^{r} F_i, \\
   \Lambda' &= N
   \end{aligned}
   $$
   일 때이다. 이때 (2)의 운동에너지는 미분가능하고 그 도함수는 $\sum_{i=1}^{r} \langle F_i, y_i' \rangle$이다.
4. (질점 사이의 힘) $1 \le i, j \le r$마다 곡선 $f_{ij} : I \to \mathbb{R}^3$이 있어 $f_{ij} = -f_{ji}$이고 $(y_i - y_j) \times f_{ij} = 0$이라 하자. 강체의 움직임 $(c, R)$가 힘 $F_1, \dots, F_r$ 아래 움직이는 강체인 것은 정확히 힘 $F_1 + \sum_j f_{1j}, \dots, F_r + \sum_j f_{rj}$ 아래 움직이는 강체일 때이다. 특히 모든 $i$에서 $m_iy_i'' = F_i + \sum_{j=1}^{r} f_{ij}$이면 $(c, R)$는 힘 $F_1, \dots, F_r$ 아래 움직이는 강체이다.
5. (고정점이 있는 물체) $\sum_i m_iX_i = 0$이라는 가정을 버리고 $R : I \to M_{3 \times 3}$이 두 번 미분가능한 회전이며 $y_i = RX_i$라 하자. 모든 $t \in I$와 모든 $a \in \mathbb{R}^3$에서
   $$
   \sum_{i=1}^{r} \langle m_iy_i'' - F_i,\ a \times y_i \rangle = 0
   $$
   일 때 $R$를 **힘 $F_1, \dots, F_r$ 아래 원점을 고정하고 움직이는 강체**라 한다. $\Lambda = \sum_i m_iy_i \times y_i'$, $N = \sum_i y_i \times F_i$라 하면 $\Lambda = R\,\mathsf{I}\,\Omega$이고 운동에너지 $\frac{1}{2}\sum_i m_i\lVert y_i' \rVert^2$은 $\tfrac{1}{2}\langle \mathsf{I}\,\Omega, \Omega \rangle$이며, 위의 조건은 정확히 모든 $t$에서 $\Lambda' = N$이라는 것이다. 이때 운동에너지의 도함수는 $\langle N, w \rangle$이다. (4)는 이 경우에도 성립한다.
6. (고른 중력) $g$가 실수이고 모든 $i$에서 $F_i = -m_ige_3$이라 하자.
   - (i) (3)에서 $N = 0$이고, 운동방정식은 $c'' = -ge_3$과 $\Lambda' = 0$이다.
   - (ii) (5)에서 $\bar{X} = \frac{1}{m}\sum_{i=1}^{r} m_iX_i$라 하면 $N = mg\,e_3 \times R\bar{X}$이다.
:::

:::english
Let $I$ be an interval and let $(m_i, X_i)_{1 \le i \le r}$ be a system of point masses in $\mathbb{R}^3$ with inertia matrix $\mathsf{I}$ and total mass $m$. A differentiable rotation $R$ has angular velocity $w$ and angular velocity $\Omega$ seen from the body, with $w = R\Omega$. Suppose $\sum_i m_iX_i = 0$. If $c : I \to \mathbb{R}^3$ is a twice differentiable curve and $R : I \to M_{3 \times 3}$ a twice differentiable rotation, the pair $(c, R)$, with $y_i = c + RX_i$ as position of the $i$-th point, is called a **movement of the rigid body**. Given curves $F_1, \dots, F_r : I \to \mathbb{R}^3$, the pair $(c, R)$ is a **rigid body moving under the forces** $F_1, \dots, F_r$ if $\sum_i \langle m_iy_i'' - F_i, u + a \times (y_i - c)\rangle = 0$ for all $t \in I$ and all $u, a \in \mathbb{R}^3$; if the forces are given as functions of positions and velocities, $F_i(t)$ is their value at $y_i(t)$, $y_i'(t)$. (1) For a movement, $\lVert y_i - y_j\rVert$ is the constant $\lVert X_i - X_j\rVert$, $c = \frac{1}{m}\sum_i m_iy_i$ and $y_i' = c' + w \times (y_i - c)$. (2) With $\Lambda = \sum_i m_i(y_i - c) \times (y_i' - c')$ one has $\Lambda = R\,\mathsf{I}\,\Omega$, and the kinetic energy $\frac{1}{2}\sum_i m_i\lVert y_i'\rVert^2$ equals $\frac{1}{2}m\lVert c'\rVert^2 + \frac{1}{2}\langle \mathsf{I}\,\Omega, \Omega\rangle$. Here $\Lambda$ is the angular momentum about the center of mass. (3) Let $N = \sum_i (y_i - c) \times F_i$ be the **torque** about the center of mass. A movement $(c, R)$ is a rigid body moving under $F_1, \dots, F_r$ if and only if $mc'' = \sum_i F_i$ and $\Lambda' = N$ for all $t$. The kinetic energy is then differentiable with derivative $\sum_i \langle F_i, y_i'\rangle$. (4) Let $f_{ij} : I \to \mathbb{R}^3$ be curves with $f_{ij} = -f_{ji}$ and $(y_i - y_j) \times f_{ij} = 0$. A movement is a rigid body moving under the $F_i$ if and only if it is one moving under the $F_i + \sum_j f_{ij}$. In particular, if $m_iy_i'' = F_i + \sum_j f_{ij}$ for all $i$, then $(c, R)$ is a rigid body moving under the $F_i$. (5) Drop the assumption $\sum_i m_iX_i = 0$, let $R$ be a twice differentiable rotation and $y_i = RX_i$. If $\sum_i \langle m_iy_i'' - F_i, a \times y_i\rangle = 0$ for all $t \in I$ and $a \in \mathbb{R}^3$, call $R$ a **rigid body moving under the forces $F_1, \dots, F_r$ with the origin fixed**. With $\Lambda = \sum_i m_iy_i \times y_i'$ and $N = \sum_i y_i \times F_i$ one has $\Lambda = R\,\mathsf{I}\,\Omega$, the kinetic energy $\frac{1}{2}\sum_i m_i\lVert y_i'\rVert^2$ is $\frac{1}{2}\langle \mathsf{I}\,\Omega, \Omega\rangle$, and the condition holds if and only if $\Lambda' = N$ for all $t$. The derivative of the kinetic energy is then $\langle N, w\rangle$. Statement (4) holds in this case too. (6) (Uniform gravity) Let $g$ be real and $F_i = -m_ige_3$ for all $i$. (i) In (3) one has $N = 0$, and the equations of motion are $c'' = -ge_3$ and $\Lambda' = 0$. (ii) In (5), with $\bar{X} = \frac{1}{m}\sum_i m_iX_i$, one has $N = mg\,e_3 \times R\bar{X}$.
:::

## 직관

망치를 공중에 던지면 망치의 점들은 저마다 복잡하게 움직입니다. 그러나 망치의 모양은 변하지 않으므로 모든 점의 자리는 두 가지로 정해집니다. 질량중심이 어디에 있는가 하는 $c$와, 망치가 어느 쪽을 향하는가 하는 $R$입니다. 미지수가 이만큼이면 방정식도 이만큼이면 됩니다. (3)의 두 식이 그것입니다. 첫째 식은 질량이 모두 질량중심에 모인 질점의 뉴턴 방정식과 같고, 둘째 식은 돌림힘이 각운동량을 바꾼다고 말합니다.

질점이 둘 이상이면 질점마다 뉴턴 방정식 $m_iy_i'' = F_i$를 그대로 쓸 수는 없습니다. 물체의 모양을 지키느라 질점끼리 밀고 당기는 힘이 빠져 있기 때문입니다. 그 힘은 미리 알 수 없습니다. 정의의 식은 그 힘을 묻지 않고 지나가는 방법입니다. $u + a \times (y_i - c)$는 물체의 모양을 바꾸지 않는 속도이고, (1)에 의해 실제 속도도 이 꼴입니다. 남는 힘 $m_iy_i'' - F_i$가 이런 속도에 대해서는 일을 하지 않는다는 것이 정의이고, (4)는 질점 사이의 힘이 실제로 그런 힘이라는 것을 보입니다.

한 점을 고정한 물체에서는 고정점을 받치는 힘도 미리 알 수 없습니다. 그 힘은 자리가 $0$인 점에 작용하므로 $a \times 0 = 0$에 의해 (5)의 식에 나타나지 않습니다.

각운동량 $\Lambda$는 바닥에서 읽은 벡터입니다. 물체에 올라탄 사람이 읽으면 $\mathsf{I}\,\Omega$이고, 관성행렬 $\mathsf{I}$는 그 사람에게 변하지 않습니다. $\mathsf{I}\,\Omega$와 $\Omega$의 방향은 일반적으로 다릅니다. 팽이의 움직임이 간단하지 않은 까닭이 여기에 있습니다.

## 증명

:::idea
$\langle v, a \times z \rangle = \langle a, z \times v \rangle$이므로 정의의 식은 $u$와의 내적과 $a$와의 내적의 합이다. $u$와 $a$를 마음대로 잡을 수 있으므로 두 벡터의 식이 된다. 둘째 벡터의 식이 $\Lambda' = N$이라는 것은 $\Lambda$를 미분하면 나온다.
:::

:::hint
$z_i = y_i - c$라 하면 $\sum_i m_iz_i = R\sum_i m_iX_i = 0$이고 $z_i' = w \times z_i$이다.
:::

:::proof
"외적 (n)", "각속도 (n)", "관성행렬 (n)"은 [[cross-product|외적]], [[angular-velocity|각속도]], [[inertia-matrix|관성행렬]]의 번호이다. 곡선의 미분에는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)과 외적 (7)의 (iii)을 쓴다. $z_i = y_i - c = RX_i$라 하자.

**(1)** $R(t)$는 [[orthogonal-matrix|직교행렬]]이므로 $\lVert y_i - y_j \rVert = \lVert R(X_i - X_j) \rVert = \lVert X_i - X_j \rVert$이다. $\sum_i m_iz_i = R\sum_i m_iX_i = 0$이므로 $\sum_i m_iy_i = mc$이다. 마지막 식은 각속도 (2)의 (i)이다.

**(2)** (1)에 의해 $y_i' - c' = z_i' = w \times z_i$이므로 $\Lambda = \sum_i m_iz_i \times (w \times z_i)$이다. 관성행렬 (1)에 의해 이것은 질점계 $(m_i, z_i) = (m_i, RX_i)$의 관성행렬을 $w$에 곱한 것이고, 관성행렬 (5)에 의해 그 관성행렬은 $R\,\mathsf{I}\,R^T$이다. $R^Tw = \Omega$이므로 $\Lambda = R\,\mathsf{I}\,\Omega$이다. 또 관성행렬 (1)에 의해
$$
\begin{aligned}
\sum_{i=1}^{r} m_i\lVert w \times z_i \rVert^2 &= \langle R\,\mathsf{I}\,R^Tw, w \rangle \\
&= \langle \mathsf{I}\,\Omega, \Omega \rangle
\end{aligned}
$$
이다. $\sum_i m_iy_i' = mc'$이므로 [[momentum-and-center-of-mass|운동량과 질량중심]]의 (3)의 (ii)를 $u_i = y_i'$, $p = 0$으로 쓰면
$$
\begin{aligned}
&\sum_{i=1}^{r} m_i\lVert y_i' \rVert^2 = m\lVert c' \rVert^2 \\
&\quad + \sum_{i=1}^{r} m_i\lVert y_i' - c' \rVert^2
\end{aligned}
$$
이고, 둘째 합은 위의 $\langle \mathsf{I}\,\Omega, \Omega \rangle$이다. 질점계의 각운동량의 (2)의 식에 $b_i = y_i'$을 넣으면 $\frac{1}{m}\sum_i m_ib_i = c'$이므로 $\Lambda$는 그 항목의 것과 같다.

**(3)** 외적 (2)에 의해 $v$, $a$, $z \in \mathbb{R}^3$이면 $\langle a \times z, v \rangle = \langle z \times v, a \rangle$이다. 따라서 $v_i = m_iy_i'' - F_i$, $S_0 = \sum_i v_i$, $S_1 = \sum_i z_i \times v_i$라 하면
$$
\begin{aligned}
&\sum_{i=1}^{r} \langle v_i, u + a \times z_i \rangle \\
&\quad = \langle S_0, u \rangle + \langle S_1, a \rangle
\end{aligned}
$$
이다. 이것이 모든 $u$, $a$에서 $0$인 것은 정확히 $S_0 = 0$이고 $S_1 = 0$일 때이다($u = S_0$, $a = 0$과 $u = 0$, $a = S_1$을 넣는다). $mc = \sum_i m_iy_i$를 두 번 미분하면 $S_0 = mc'' - \sum_i F_i$이다. $\Lambda = \sum_i m_iz_i \times z_i'$을 미분하면 $z_i' \times z_i' = 0$이고 $\sum_i m_iz_i = 0$이므로
$$
\begin{aligned}
\Lambda' &= \sum_{i=1}^{r} m_iz_i \times z_i'' \\
&= \sum_{i=1}^{r} m_iz_i \times (y_i'' - c'') \\
&= \sum_{i=1}^{r} z_i \times m_iy_i''
\end{aligned}
$$
이고, $S_1 = \Lambda' - N$이다. 이로써 앞의 문장이 증명되었다.

$(c, R)$가 이 힘 아래 움직이는 강체라 하자. 운동에너지의 도함수는 $\sum_i \langle m_iy_i'', y_i' \rangle$이다. (1)에 의해 $y_i' = c' + w \times z_i$이므로 정의의 식에 $u = c'$, $a = w$를 넣으면 이것은 $\sum_i \langle F_i, y_i' \rangle$과 같다.

**(4)** $h_i = \sum_j f_{ij}$라 하자. $\sum_i h_i$는 모든 $i$, $j$에 걸친 $f_{ij}$의 합이고, $i$와 $j$를 바꾸어 더하면 부호가 바뀌므로 $0$이다. $\sum_i z_i \times h_i$는 $z_i \times f_{ij}$의 합이고, $i$와 $j$를 바꾸어 더한 것과의 평균을 내면
$$
\begin{aligned}
&\sum_{i=1}^{r} z_i \times h_i \\
&= \frac{1}{2}\sum_{i=1}^{r}\sum_{j=1}^{r} (z_i - z_j) \times f_{ij}
\end{aligned}
$$
이다. $z_i - z_j = y_i - y_j$이므로 이것도 $0$이다. 그러므로 $F_i$를 $F_i + h_i$로 바꾸어도 (3)의 증명의 $S_0$과 $S_1$이 바뀌지 않는다. 모든 $i$에서 $m_iy_i'' = F_i + h_i$이면 힘 $F_i + h_i$에 대한 정의의 식은 모든 항이 $0$이다.

**(5)** 각속도 (2)의 (i)에 의해 $y_i' = w \times y_i$이고, (2)의 증명의 $z_i$를 $y_i$로 바꾸면 $\Lambda = R\,\mathsf{I}\,\Omega$와 $\sum_i m_i\lVert y_i' \rVert^2 = \langle \mathsf{I}\,\Omega, \Omega \rangle$을 얻는다. $\Lambda' = \sum_i m_iy_i \times y_i''$이고
$$
\begin{aligned}
&\sum_{i=1}^{r} \langle m_iy_i'' - F_i,\ a \times y_i \rangle \\
&\quad = \langle \Lambda' - N, a \rangle
\end{aligned}
$$
이므로, 모든 $a$에서 이것이 $0$인 것은 정확히 $\Lambda' = N$일 때이다. 이때 $a = w$를 넣으면 운동에너지의 도함수 $\sum_i \langle m_iy_i'', y_i' \rangle$은 $\sum_i \langle F_i, w \times y_i \rangle = \langle N, w \rangle$이다. (4)의 증명에서 $\sum_i y_i \times h_i = 0$이라는 부분을 그대로 쓰면 이 경우에도 $N$이 바뀌지 않는다.

**(6)** (i) $N = -g\bigl(\sum_i m_iz_i\bigr) \times e_3 = 0$이고 $\sum_i F_i = -mge_3$이다. (ii) $\sum_i m_iy_i = mR\bar{X}$이므로 $N = -g\,mR\bar{X} \times e_3 = mg\,e_3 \times R\bar{X}$이다.
:::

## 예시와 반례

:::example[던진 물체]
고른 중력만 받는 물체의 질량중심은 (6)의 (i)에 의해 $c(t) = c(0) + tc'(0) - \tfrac{1}{2}gt^2e_3$을 따라 움직이고, $\Lambda$는 상수입니다. 질량중심의 움직임과 도는 움직임이 서로 영향을 주지 않습니다. 도는 쪽의 방정식 $(R\,\mathsf{I}\,\Omega)' = 0$에는 중력이 나타나지 않습니다.
:::

:::example[비스듬한 아령을 고정된 축으로 돌리기]
질량이 $1$인 두 질점을 $X_1 = (1, 0, 1)$과 $X_2 = (-1, 0, -1)$에 놓고 $R(t) = \operatorname{Rot}(e_3, t)$라 합시다. $\Omega = e_3$이고 $\mathsf{I}e_3 = 2\bigl(2e_3 - (1, 0, 1)\bigr) = (-2, 0, 2)$이므로
$$
\begin{aligned}
\Lambda(t) &= R(t)(-2, 0, 2) \\
&= (-2\cos t, -2\sin t, 2)
\end{aligned}
$$
입니다. 각속도는 상수인데 각운동량의 방향은 계속 바뀝니다. 이렇게 돌게 하려면 돌림힘 $N = \Lambda' = (2\sin t, -2\cos t, 0)$이 필요합니다.
:::

:::counterexample[두 질점을 잇는 직선에서 벗어난 힘]
$X_1 = e_1$, $X_2 = -e_1$이고 $f_{12} = e_2$, $f_{21} = -e_2$라 합시다. $R = I_3$, $c = 0$인 시각에 $f_{12} = -f_{21}$이지만 $(y_1 - y_2) \times f_{12} = 2e_3 \ne 0$입니다. 이 두 힘이 더하는 돌림힘은 $e_1 \times e_2 + (-e_1) \times (-e_2) = 2e_3$입니다. 크기가 같고 방향이 반대라는 것만으로는 (4)의 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[관성행렬이 양의 정부호인 물체를 돌지 않게 가만히 놓아 고른 중력으로 떨어뜨리면 떨어지는 동안 방향이 바뀌는가?]
바뀌지 않습니다. 처음에 $\Omega = 0$이므로 $\Lambda = 0$이고, (6)의 (i)에 의해 $\Lambda$는 계속 $0$입니다. $R\,\mathsf{I}\,\Omega = 0$이고 $\mathsf{I}$가 가역이므로 $\Omega = 0$이고, $R' = RK_\Omega = O$이므로 $R$은 상수입니다.
:::

:::check[1번 질점에 힘 $f$, 2번 질점에 힘 $-f$만 작용하면 물체는 어떻게 움직이기 시작하는가?]
$mc'' = f - f = 0$이므로 질량중심의 속도는 변하지 않습니다. 돌림힘은 $(y_1 - y_2) \times f$이므로, $f$가 두 질점을 잇는 직선 방향이 아니면 각운동량이 변합니다.
:::
