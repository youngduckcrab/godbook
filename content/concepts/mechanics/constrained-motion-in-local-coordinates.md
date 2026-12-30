---
title: 매인 운동의 국소 좌표와 라그랑주 방정식
title_en: Constrained Motion in Local Coordinates
aliases: [국소 좌표의 라그랑주 방정식, 매인 운동의 라그랑지언, 일반화 좌표로 제약 풀기, 이중 진자, 회전하는 원 위의 구슬, Lagrange's equations for constrained motion, double pendulum, bead on a rotating circle]
kind: theorem
field: mechanics
msc: ["70H03", "70F20"]
level: undergrad
summary: 다양체를 매개화해서 운동에너지와 퍼텐셜 에너지를 매개변수로 적으면, 그 자연 라그랑지언의 라그랑주 방정식의 해가 바로 매인 운동이다. 모르는 구속력은 식에 나타나지 않는다. 퍼텐셜 에너지에서 나오지 않는 힘은 매개화의 야코비 행렬의 전치를 곱한 항으로만 들어온다.
requires: [constrained-motion, natural-lagrangian, smooth-manifold-in-rn, open-set-in-metric-space, positive-definite-matrix, k-times-continuously-differentiable, local-parametrization-of-a-manifold, homeomorphism, coordinate-invariance-of-lagrange-equations, tangent-space-of-a-manifold, kernel-and-range-of-adjoint, smooth-map-on-a-subset, chain-rule-along-a-curve, rules-for-k-times-continuously-differentiable-maps, motion-in-a-rotating-frame, newtonian-equation-and-energy]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "1.2.4 소절, 식 (1.40)–(1.43)과 앞뒤의 문단 (p.36); 6.1절, 식 (6.7) (p.109); 연습문제 4.6 (p.88)"
    checked: original
    note: "출처는 제약을 푸는 일반화 좌표를 골라 라그랑지언을 적는 방법을 진자로 설명하고, 6.1절에서 구면 위의 질점의 라그랑지언을 두 각으로 적는다. 이 항목은 좌표로 적은 방정식과 구속력이 접공간에 수직이라는 정의가 같다는 것을 좌표 불변성의 항등식으로 증명하고, 퍼텐셜 에너지에서 나오지 않는 힘도 넣는다. 이중 진자는 출처의 연습문제 4.6이 다루는 계이고, 이 항목에서는 질량 행렬까지만 계산한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매인 운동과 처음 상태는 [[constrained-motion|매인 운동]]의 것이고, 자연 라그랑지언과 라그랑주 방정식의 해는 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]의 것이다. $N$과 $m$은 $1 \le m \le N$인 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $O$는 $M \subseteq O$인 [[open-set-in-metric-space|열린집합]], $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이다. $W : O \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고 $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$은 연속미분가능하며, 힘은
$$
\begin{aligned}
F(a, b) &= -\operatorname{grad} W(a) \\
&\quad + G(a, b)
\end{aligned}
$$
이다. $\varphi : \Omega \to \mathbb{R}^N$은 $M$의 $m$차원 [[local-parametrization-of-a-manifold|국소 매개화]]이다. $u \in \Omega$에서의 전미분 $D\varphi(u)$의 $N \times m$ 행렬도 $D\varphi(u)$로, 그 전치행렬을 $D\varphi(u)^T$로 쓰고, $u \in \Omega$, $w \in \mathbb{R}^m$에 대하여
$$
\begin{aligned}
\mathsf{G}(u) &= D\varphi(u)^T\,\mathsf{M}\,D\varphi(u), \\
\mathcal{L}(u, w) &= \tfrac{1}{2}\langle \mathsf{G}(u)w, w \rangle \\
&\quad - W(\varphi(u))
\end{aligned}
$$
로 정한다. 다음이 성립한다.

1. (라그랑지언) $\mathsf{G}(u)$는 양의 정부호 대칭행렬이고 그 성분은 $\Omega$에서 매끄러우며, $\mathcal{L}$은 $\Omega$에서 질량 행렬이 $\mathsf{G}$, 퍼텐셜 에너지가 $W \circ \varphi$인 자연 라그랑지언이다. $k \ge 2$이고 $W$가 $k$번 연속미분가능하면 $W \circ \varphi$도 그렇다. $\mathcal{L}$의 에너지의 $u \frown w$에서의 값은
   $$
   \begin{aligned}
   &\tfrac{1}{2}\langle \mathsf{M}D\varphi(u)w, D\varphi(u)w \rangle \\
   &\quad + W(\varphi(u))
   \end{aligned}
   $$
   이다.
2. (방정식) $u : I \to \mathbb{R}^m$이 값이 모두 $\Omega$에 있는 두 번 연속미분가능한 곡선이고 $y = \varphi \circ u$라 하자. $y$가 $M$에 매인 운동인 것은 정확히 $I$에서
   $$
   \begin{aligned}
   &\bigl(\mathcal{L}_w(u, u')\bigr)' - \mathcal{L}_u(u, u') \\
   &\quad = D\varphi(u)^TG(y, y')
   \end{aligned}
   $$
   일 때이다. 모든 $a \in \varphi(\Omega)$, $b$, $h \in T_aM$에서 $\langle G(a, b), h \rangle = 0$이면, 특히 $G = 0$이면, $y$가 매인 운동인 것은 정확히 $u$가 $\mathcal{L}$의 라그랑주 방정식의 해일 때이다.
3. (좌표로 옮기기) $y : I \to \mathbb{R}^N$이 $M$에 매인 운동이고 값이 모두 $\varphi(\Omega)$에 있으면, $y = \varphi \circ u$이고 값이 모두 $\Omega$에 있는 곡선 $u : I \to \mathbb{R}^m$이 하나 있고 $u$는 두 번 연속미분가능하다. 또 $u \frown w$를 $\varphi(u) \frown D\varphi(u)w$로 보내는 사상은 $\Omega \frown \mathbb{R}^m$에서
   $$
   \begin{aligned}
   \{a \frown b :\ &a \in \varphi(\Omega), \\
   &b \in T_aM\}
   \end{aligned}
   $$
   으로의 [[homeomorphism|위상동형사상]]이다. 이 사상은 $u$의 상태 $u(t) \frown u'(t)$를 $y = \varphi \circ u$의 상태 $y(t) \frown y'(t)$로 보낸다.
4. (정지한 해) $G = 0$이고 $u_0 \in \Omega$, $a = \varphi(u_0)$이라 하자. 다음 셋은 서로 같다.
   - (i) 값이 $a$인 상수 곡선이 $M$에 매인 운동이다.
   - (ii) $\operatorname{grad}(W \circ \varphi)(u_0) = 0$이다.
   - (iii) 모든 $h \in T_aM$에서 $\langle \operatorname{grad} W(a), h \rangle = 0$이다.
:::

:::english
Constrained motions and initial states are those of the item on constrained motion; natural Lagrangians and solutions of Lagrange's equation are those of the item on natural Lagrangians. Let $1 \le m \le N$ be natural numbers, $M \subseteq \mathbb{R}^N$ a smooth manifold of dimension $m$, $O \supseteq M$ open and $\mathsf{M}$ a positive definite symmetric $N \times N$ matrix. Let $W : O \to \mathbb{R}$ be twice and $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$ once continuously differentiable, and let the force be $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$. Let $\varphi : \Omega \to \mathbb{R}^N$ be an $m$-dimensional local parametrization of $M$, write $D\varphi(u)$ also for the $N \times m$ matrix of the total derivative, and for $u \in \Omega$, $w \in \mathbb{R}^m$ put $\mathsf{G}(u) = D\varphi(u)^T\mathsf{M}D\varphi(u)$ and $\mathcal{L}(u, w) = \tfrac{1}{2}\langle \mathsf{G}(u)w, w \rangle - W(\varphi(u))$. The following hold.

1. (Lagrangian) $\mathsf{G}(u)$ is a positive definite symmetric matrix with entries smooth on $\Omega$, and $\mathcal{L}$ is the natural Lagrangian on $\Omega$ with mass matrix $\mathsf{G}$ and potential energy $W \circ \varphi$. If $k \ge 2$ and $W$ is $k$ times continuously differentiable, so is $W \circ \varphi$. The energy of $\mathcal{L}$ at $u \frown w$ is $\tfrac{1}{2}\langle \mathsf{M}D\varphi(u)w, D\varphi(u)w \rangle + W(\varphi(u))$.
2. (Equation) Let $u : I \to \mathbb{R}^m$ be a twice continuously differentiable curve with values in $\Omega$ and $y = \varphi \circ u$. Then $y$ is a motion constrained to $M$ if and only if $(\mathcal{L}_w(u, u'))' - \mathcal{L}_u(u, u') = D\varphi(u)^TG(y, y')$ on $I$. If $\langle G(a, b), h \rangle = 0$ for all $a \in \varphi(\Omega)$ and $b, h \in T_aM$, in particular if $G = 0$, then $y$ is a constrained motion if and only if $u$ solves Lagrange's equation of $\mathcal{L}$.
3. (Passing to coordinates) If $y : I \to \mathbb{R}^N$ is a motion constrained to $M$ with all values in $\varphi(\Omega)$, there is exactly one curve $u : I \to \mathbb{R}^m$ with values in $\Omega$ and $y = \varphi \circ u$, and $u$ is twice continuously differentiable. Moreover the map sending $u \frown w$ to $\varphi(u) \frown D\varphi(u)w$ is a homeomorphism from $\Omega \frown \mathbb{R}^m$ onto $\{a \frown b : a \in \varphi(\Omega),\ b \in T_aM\}$; it sends the state $u(t) \frown u'(t)$ of $u$ to the state $y(t) \frown y'(t)$ of $y = \varphi \circ u$.
4. (Solutions at rest) Let $G = 0$, $u_0 \in \Omega$ and $a = \varphi(u_0)$. The following are equivalent: (i) the constant curve with value $a$ is a motion constrained to $M$; (ii) $\operatorname{grad}(W \circ \varphi)(u_0) = 0$; (iii) $\langle \operatorname{grad} W(a), h \rangle = 0$ for all $h \in T_aM$.
:::

## 직관

진자의 추는 평면의 두 좌표로 적을 수 있지만, 막대가 이루는 각 하나면 충분합니다. 각으로 적으면 원 위에 있다는 조건은 저절로 지켜지므로 신경 쓸 것이 없습니다. 남는 물음은 각이 따르는 방정식이 무엇인가입니다. 답은 "에너지를 각으로 적고 라그랑주 방정식을 세운다"입니다. 구속력이 얼마인지 몰라도 되고, 구해서 지울 필요도 없습니다.

구속력이 사라지는 까닭은 그것이 $M$에 수직이라는 데 있습니다. 좌표 불변성의 항등식에 따르면 좌표로 적은 방정식은 처음 방정식에 $D\varphi(u)^T$를 곱한 것입니다. $D\varphi(u)$의 열은 $M$의 접벡터이므로, $D\varphi(u)^T$를 곱하는 것은 접벡터들과 내적하는 것이고, 수직인 벡터는 이때 $0$이 됩니다. 매인 운동의 정의가 요구하는 것도 접벡터와의 내적이 $0$이라는 것이므로 둘은 정확히 같은 조건입니다.

국소 매개화 하나가 $M$ 전체를 덮지 못하는 경우가 많습니다. 구면을 두 각으로 적으면 두 극이 빠집니다. 운동이 극을 지나면 그 시각 앞뒤에서는 다른 매개화를 써야 합니다. (3)의 가정 "값이 모두 $\varphi(\Omega)$에 있으면"이 이 제한을 적은 것입니다.

## 증명

:::idea
바깥 공간의 라그랑지언 $\tfrac{1}{2}\langle \mathsf{M}v, v \rangle - W(q)$를 $\varphi$로 바꾼 것이 $\mathcal{L}$이다. 좌표 불변성의 항등식에 의해 $\mathcal{L}$의 방정식의 양변의 차는 $D\varphi(u)^T(\mathsf{M}y'' + \operatorname{grad} W(y))$이고, 매인 운동의 조건은 $D\varphi(u)^T(\mathsf{M}y'' - F(y, y')) = 0$이다.
:::

:::hint
$T_{\varphi(u)}M$은 $D\varphi(u)$의 상이다. 벡터 $z$가 이 상과 직교하는 것을 $D\varphi(u)^T$로 적으라.
:::

:::hint
(3)에서 $\varphi$의 역함수는 $M$의 각 점의 근방에서 $\mathbb{R}^N$의 열린집합 위의 매끄러운 사상으로 연장된다.
:::

:::proof
아래에서 "불변성 (n)"은 [[coordinate-invariance-of-lagrange-equations|라그랑주 방정식의 좌표 불변성]]의 번호이다. $O \frown \mathbb{R}^N$에서 $\mathcal{L}_0(q, v) = \tfrac{1}{2}\langle \mathsf{M}v, v \rangle - W(q)$라 하자. 이것은 질량 행렬이 상수 $\mathsf{M}$인 자연 라그랑지언이다.

**(1)** 국소 매개화의 정의에 의해 $\varphi$는 매끄럽고 $D\varphi(u)$는 단사이다. 따라서 불변성 (5)를 $\psi = \varphi$, $\mathcal{L}_0$에 쓰면 나온다. $\mathsf{G}$의 성분은 상수와 $\varphi$의 편도함수의 곱의 합이므로 매끄럽다.

**(2)** $\mathcal{L}$은 $\mathcal{L}_0$을 $\varphi$로 바꾼 라그랑지언이므로 불변성 (2)에 의해 $y$는 두 번 연속미분가능하고, 자연 라그랑지언의 (2)에 의해 $(\mathcal{L}_0)_v(y, y') = \mathsf{M}y'$, $(\mathcal{L}_0)_q(y, y') = -\operatorname{grad} W(y)$이므로
$$
\begin{aligned}
&\bigl(\mathcal{L}_w(u, u')\bigr)' - \mathcal{L}_u(u, u') \\
&= D\varphi(u)^T\bigl(\mathsf{M}y'' \\
&\qquad\qquad + \operatorname{grad} W(y)\bigr) \\
&= D\varphi(u)^T\bigl(\mathsf{M}y'' - F(y, y')\bigr) \\
&\quad + D\varphi(u)^TG(y, y')
\end{aligned}
$$
이다. $y$의 값은 $M$에 있다. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (2)에 의해 $T_{y(t)}M$은 $D\varphi(u(t))$의 상이므로, $y$가 매인 운동인 것은 모든 $t$에서 $\mathsf{M}y'' - F(y, y')$이 이 상과 직교하는 것이고, [[kernel-and-range-of-adjoint|상과 핵의 직교 관계]]의 (7)에 의해 $D\varphi(u)^T(\mathsf{M}y'' - F(y, y')) = 0$인 것과 같다. 위의 식에 의해 이것은 적힌 방정식과 같다. 마지막 문장의 가정 아래에서는 $y'(t) \in T_{y(t)}M$이므로(매인 운동의 (1)) $G(y, y')$이 $D\varphi(u)$의 상과 직교하고 $D\varphi(u)^TG(y, y') = 0$이다.

**(3)** $\varphi : \Omega \to \varphi(\Omega)$는 국소 매개화, 그래프, 방정식의 (3)에 의해 매끄러운 미분동형이므로 $u = \varphi^{-1} \circ y$가 하나뿐인 곡선이다. $t \in I$이면 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 정의에 의해 $y(t)$를 품는 열린집합 $W_1$과 매끄러운 사상 $\Theta : W_1 \to \mathbb{R}^m$이 있어 $W_1 \cap \varphi(\Omega)$에서 $\Theta = \varphi^{-1}$이다. $y$는 연속이므로 $I$에서 $t$에 가까운 모든 $s$에서 $u(s) = \Theta(y(s))$이다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 그곳에서 $u' = \sum_{j=1}^{N} y_j'\,\partial_j\Theta(y)$이고, $y_j'$과 $\partial_j\Theta(y)$는 연속미분가능하므로 $u'$도 연속미분가능하다. 따라서 $u$는 두 번 연속미분가능하다.

적힌 사상은 $\varphi$와 $D\varphi$의 성분이 연속이므로 연속이다. 다양체의 접공간의 (2)와 $D\varphi(u)$가 단사라는 것에 의해 적힌 집합으로의 전단사이다. $b = D\varphi(u)w$이면 $\mathsf{G}(u)w = D\varphi(u)^T\mathsf{M}b$이므로 역함수는 $a \frown b$를
$$
\begin{aligned}
&u = \varphi^{-1}(a), \\
&w = \mathsf{G}(u)^{-1}D\varphi(u)^T\mathsf{M}b
\end{aligned}
$$
인 $u \frown w$로 보낸다. $\varphi^{-1}$은 연속이고 $\mathsf{G}^{-1}$의 성분은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)에 의해 연속이므로 역함수도 연속이다. $y = \varphi \circ u$이면 $y' = D\varphi(u)u'$이므로 마지막 문장이 나온다.

**(4)** 상수 곡선은 $y'' = 0$이므로 (i)은 매인 운동의 정의에 의해 (iii)과 같다. 곡선을 따른 연쇄법칙의 (2)를 좌표축 방향의 직선에 쓰면 $\operatorname{grad}(W \circ \varphi)(u_0) = D\varphi(u_0)^T\operatorname{grad} W(a)$이고, 이것이 $0$인 것은 $\operatorname{grad} W(a)$가 $D\varphi(u_0)$의 상 $T_aM$과 직교하는 것과 같다. 따라서 (ii)와 (iii)은 같다.
:::

## 예시와 반례

:::example[평면 진자]
$M$이 $\mathbb{R}^2$에서 중심이 원점이고 반지름이 $a$인 원이고 $\mathsf{M} = m_0I_2$, $W(x) = m_0\gamma x_2$($\gamma > 0$)라 합시다. $\varphi(\theta) = a(\sin\theta, -\cos\theta)$는 $(-\pi, \pi)$에서 $M$의 국소 매개화이고 맨 위의 점만 빠집니다. $\lVert \varphi'(\theta) \rVert = a$이므로
$$
\begin{aligned}
\mathcal{L}(\theta, w) &= \tfrac{1}{2}m_0a^2w^2 \\
&\quad + m_0\gamma a\cos\theta
\end{aligned}
$$
이고, 라그랑주 방정식은 $m_0a^2\theta'' = -m_0\gamma a\sin\theta$, 곧 $\theta'' = -(\gamma/a)\sin\theta$입니다. 막대의 힘은 한 번도 나오지 않았고 질량은 약분되었습니다.
:::

:::example[이중 진자]
평면에서 질량 $m_1$인 질점이 원점에 길이 $a_1$인 막대로, 질량 $m_2$인 질점이 첫째 질점에 길이 $a_2$인 막대로 매달려 있다고 합시다. $\mathbb{R}^4 = \mathbb{R}^2 \frown \mathbb{R}^2$에서 $\mathsf{M} = \operatorname{diag}(m_1, m_1, m_2, m_2)$이고, 두 막대가 맨 아래에서 벌어진 각 $\theta_1$, $\theta_2$로
$$
\begin{aligned}
\varphi(\theta_1, \theta_2) = (&a_1\sin\theta_1, \\
&-a_1\cos\theta_1, \\
&a_1\sin\theta_1 + a_2\sin\theta_2, \\
&-a_1\cos\theta_1 - a_2\cos\theta_2)
\end{aligned}
$$
입니다. $\mathsf{G} = D\varphi^T\mathsf{M}D\varphi$를 계산하면 대각성분은 $(m_1 + m_2)a_1^2$과 $m_2a_2^2$이고, 나머지 성분은 $m_2a_1a_2\cos(\theta_1 - \theta_2)$입니다. 행렬식은
$$
\begin{aligned}
&m_2a_1^2a_2^2\bigl(m_1 \\
&\quad + m_2\sin^2(\theta_1 - \theta_2)\bigr)
\end{aligned}
$$
으로 늘 양수입니다. 직교좌표에서는 상수이던 질량 행렬이 두 각의 차에 따라 달라집니다. 중력의 퍼텐셜 에너지는 $-(m_1 + m_2)\gamma a_1\cos\theta_1 - m_2\gamma a_2\cos\theta_2$입니다.
:::

:::example[회전하는 원 위의 구슬]
반지름 $a$인 원을 연직으로 세우고 연직인 지름을 축으로 일정한 각속도 $\omega$로 돌립니다. 원에 꿰인 질량 $m_0$인 구슬을 원과 함께 도는 좌표계에서 보면, 구슬은 멈춰 있는 원 $M = \{x \in \mathbb{R}^3 : x_2 = 0,\ \lVert x \rVert = a\}$ 위에 있습니다. [[motion-in-a-rotating-frame|회전 좌표계의 운동]]의 (3)과 (4)에 따라 $W(x) = m_0\gamma x_3$의 힘에 원심력과 코리올리 힘을 더해, 힘이
$$
\begin{aligned}
F(a', b) &= -\operatorname{grad}(W + V_w)(a') \\
&\quad - 2m_0\,w \times b, \\
w &= \omega e_3, \\
V_w(x) &= -\tfrac{1}{2}m_0\omega^2(x_1^2 + x_2^2)
\end{aligned}
$$
인 $M$에 매인 운동을 구슬의 운동이라고 정합시다. $b$가 접벡터이면 $b_2 = 0$이고 $w \times b = \omega(-b_2, b_1, 0)$은 $e_2$의 방향이므로 코리올리 힘은 $M$의 모든 접벡터와 직교합니다. (2)에 의해 코리올리 힘은 방정식에 나타나지 않습니다. $\varphi(\theta) = a(\sin\theta, 0, -\cos\theta)$로 두면
$$
\begin{aligned}
\theta'' &= -P'(\theta), \\
P(\theta) &= -\tfrac{1}{2}\omega^2\sin^2\theta \\
&\quad - (\gamma/a)\cos\theta, \\
P'(\theta) &= \sin\theta\,\bigl(\gamma/a - \omega^2\cos\theta\bigr)
\end{aligned}
$$
입니다. $(-\pi, \pi)$에서 [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 (2)를 씁시다.

$\omega^2 \le \gamma/a$이면 $0 < |\theta| < \pi$에서 괄호 안이 양수이므로 $P'(\theta)$의 부호가 $\theta$의 부호와 같고, $P$는 $0$에서 엄격한 극소입니다. 따라서 맨 아래에 있는 상태는 안정입니다. 같음이 성립하는 $\omega^2 = \gamma/a$도 여기에 듭니다. $\omega^2 > \gamma/a$이면 $P''(0) = \gamma/a - \omega^2 < 0$이므로 맨 아래는 불안정입니다. 이때 $\cos\theta_0 = \gamma/(a\omega^2)$인 $\theta_0 \in (0, \pi/2)$가 있고, $P'(\theta) = \omega^2\sin\theta(\cos\theta_0 - \cos\theta)$이므로 $P$는 $\theta_0$과 $-\theta_0$에서 엄격한 극소입니다. 원을 빨리 돌리면 구슬이 머물 수 있는 안정인 자리가 맨 아래에서 양옆의 두 곳으로 바뀝니다.
:::

:::counterexample[극을 지나는 운동]
$M$이 반지름 $a$인 구면이고 $\theta \in (0, \pi)$, $\phi \in (0, 2\pi)$에서 $\varphi(\theta, \phi) = a(\sin\theta\cos\phi, \sin\theta\sin\phi, -\cos\theta)$라 합시다. $\mathsf{G} = m_0a^2\operatorname{diag}(1, \sin^2\theta)$이고 $\theta$가 $0$이나 $\pi$에 다가가면 행렬식이 $0$으로 갑니다. 맨 아래의 점을 지나 흔들리는 운동은 이 매개화의 상에 들어 있지 않으므로 이 두 각의 라그랑주 방정식만으로는 적을 수 없습니다. 운동이 끝나는 것이 아니라 좌표가 끝나는 것입니다.
:::

## 확인 질문

:::check[구속력을 알고 싶으면 어떻게 하는가?]
$u$를 구한 다음 $y = \varphi \circ u$를 두 번 미분해서 $\mathsf{M}y'' - F(y, y')$을 계산하면 됩니다. 좌표로 적은 방정식은 구속력을 지운 식이므로 그것만 보고는 읽을 수 없습니다.
:::

:::check[$M$이 열린집합이고 $m = N$이면 이 정리는 무엇이 되는가?]
$\varphi$는 열린집합 사이의 미분동형이고 매인 운동은 뉴턴 방정식의 해이므로, (2)는 뉴턴 방정식을 새 좌표의 라그랑주 방정식으로 적을 수 있다는 것이 됩니다. 이때 구속력은 $0$입니다.
:::
