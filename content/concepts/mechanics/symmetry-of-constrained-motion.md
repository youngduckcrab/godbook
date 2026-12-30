---
title: 매인 운동의 대칭과 보존량
title_en: Symmetries and Conserved Quantities of Constrained Motion
aliases: [매인 운동의 뇌터 정리, 대칭과 보존량, 구면 진자의 각운동량, 제약이 있는 운동의 보존량, Noether's theorem for constrained motion, symmetry and conservation laws, angular momentum of the spherical pendulum]
kind: theorem
field: mechanics
msc: ["70H33", "70F20"]
level: undergrad
summary: 다양체와 퍼텐셜 에너지와 운동에너지를 모두 그대로 두는 아핀 변환의 족이 있으면, 그 족의 속도 방향으로 잰 운동량이 매인 운동을 따라 일정하다. 평행이동에서는 그 방향의 운동량이, 한 축 둘레의 회전에서는 그 축 방향의 각운동량이 보존된다. 구속력이 접공간에 수직이므로 구속력을 몰라도 된다.
requires: [constrained-motion, smooth-manifold-in-rn, open-set-in-metric-space, positive-definite-matrix, k-times-continuously-differentiable, matrix-valued-functions, matrix-exponential, newton-equation-of-motion, angular-momentum-of-a-system, rotation-about-an-axis, noether-theorem, vector-fields-and-forms, chain-rule-along-a-curve, curves-and-mean-value-inequality, derivative-and-monotonicity, derivative-of-matrix-exponential, cross-product, clairaut-relation]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "6.2.4 소절 (pp.119–121); 1.3절, 식 (1.44)와 그 뒤의 문단 (pp.37–38); 연습문제 3.1 (p.71)"
    checked: original
    note: "출처의 6.2.4 소절은 해밀턴 꼴에서 대칭을 만드는 함수와 보존량의 관계를 푸아송 괄호로 다루고, 1.3절은 순환 좌표의 운동량이 보존됨을 보인다. 이 항목은 좌표나 해밀턴 꼴을 쓰지 않고, 바깥 공간의 아핀 변환이 다양체를 보존할 때의 보존량을 매인 운동의 정의에서 바로 미분해 얻는다. 연습문제 3.1은 구면에 매인 자유로운 질점의 해밀턴 방정식을 세우고 축 둘레의 각이 순환 좌표임을 써서 변수가 하나인 문제로 줄이는 것이다. 이때 보존되는 운동량은 (5)에서 질점이 하나일 때의 양이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.3절 Hamiltonian mechanics, Theorem 8.9와 증명, 그 아래의 예 (pp.240–241), 연습문제 8.13 (p.242)"
    checked: original
    note: "출처는 벡터장의 흐름이 라그랑지언을 보존하면 운동량과 벡터장의 곱이 보존됨을 증명한다. 이 항목의 (2)는 벡터장이 Ax + b₀ 이고 운동이 다양체에 매인 경우이다. 출처의 아래 예는 좌표 하나가 라그랑지언에 나타나지 않는 경우로 (4)의 평행이동에 해당하고, 연습문제 8.13은 회전 불변인 퍼텐셜에서 각운동량의 보존을 보이는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처의 절 이름과 쪽수, 경계 경우에서 거짓이던 직관과 예의 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매인 운동은 [[constrained-motion|매인 운동]]의 것이다. $N$은 자연수, $M \subseteq \mathbb{R}^N$은 [[smooth-manifold-in-rn|매끄러운 다양체]], $O$는 $M \subseteq O$인 [[open-set-in-metric-space|열린집합]], $\mathsf{M}$은 $N \times N$ [[positive-definite-matrix|양의 정부호]] 대칭행렬이고, $W : O \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하며 $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$은 연속미분가능하다. 힘은 $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$이다.

**아핀 변환의 족.** $s_0$이 양수이고, $R$는 $(-s_0, s_0)$에서 $N \times N$ 행렬로의 미분가능한 [[matrix-valued-functions|행렬값 함수]], $d : (-s_0, s_0) \to \mathbb{R}^N$은 미분가능한 곡선이며 $R(0) = I_N$, $d(0) = 0$이라 하자. $x \in \mathbb{R}^N$에 대하여
$$
\begin{aligned}
T_s(x) &= R(s)x + d(s), \\
A &= R'(0), \quad b_0 = d'(0)
\end{aligned}
$$
으로 쓴다. 다음 세 조건을 생각한다.

- (가) 모든 $|s| < s_0$과 $x \in M$에서 $T_s(x) \in M$이다.
- (나) 모든 $|s| < s_0$과 $x \in M$에서 $W(T_s(x)) = W(x)$이다.
- (다) 모든 $|s| < s_0$에서 $R(s)^T\,\mathsf{M}\,R(s) = \mathsf{M}$이다.

(나)는 (가)가 성립할 때만 말한다. 다음이 성립한다.

1. (무한소 조건) (다)이면 $\mathsf{M}A + A^T\mathsf{M} = O$이고, 모든 $b \in \mathbb{R}^N$에서 $\langle \mathsf{M}b, Ab \rangle = 0$이다. (가)이면 모든 $x \in M$에서 $Ax + b_0 \in T_xM$이다. (가)와 (나)이면 모든 $x \in M$에서 $\langle \operatorname{grad} W(x), Ax + b_0 \rangle = 0$이다.
2. (보존량) (가), (나), (다)가 성립하고 $y : I \to \mathbb{R}^N$이 $M$에 매인 운동이라 하자. $t$에서의 값이 $\langle \mathsf{M}y'(t), Ay(t) + b_0 \rangle$인 함수는 미분가능하고 그 도함수의 $t$에서의 값은
   $$
   \langle G(y(t), y'(t)),\ Ay(t) + b_0 \rangle
   $$
   이다. 특히 $G = 0$이면 $\langle \mathsf{M}y', Ay + b_0 \rangle$은 $t$에 무관하다.
3. (행렬 지수) $A$가 $N \times N$ 행렬이고 $s_0$이 양수이면, $(-s_0, s_0)$에서 $R(s) = \exp(sA)$, $d = 0$은 $R'(0) = A$인 위와 같은 족이고, (다)가 성립하는 것은 정확히 $\mathsf{M}A + A^T\mathsf{M} = O$일 때이다. 여기서 $\exp$는 [[matrix-exponential|행렬 지수]]이다.
4. (평행이동) $b_0 \in \mathbb{R}^N$이고, $|s| < s_0$인 모든 $s$와 모든 $x \in M$에서 $x + sb_0 \in M$, $W(x + sb_0) = W(x)$라 하자. $G = 0$이면 매인 운동마다 $\langle \mathsf{M}y', b_0 \rangle$은 $t$에 무관하다.
5. (질점계의 회전) $N = 3n$이고 $\mathsf{M} = \mathsf{M}_m$이 질량이 $m_1, \dots, m_n$인 [[newton-equation-of-motion|질점계]]의 질량 행렬이며, $u \in \mathbb{R}^3$이 단위벡터라 하자. $\operatorname{Rot}(u, s) \cdot x$는 [[angular-momentum-of-a-system|질점계의 각운동량]]의 (5)의 것, 곧 $x$의 각 자리를 [[rotation-about-an-axis|축과 각으로 정한 회전]] $\operatorname{Rot}(u, s)$로 옮긴 것이다. $|s| < s_0$인 모든 $s$와 모든 $x \in M$에서 $\operatorname{Rot}(u, s) \cdot x \in M$, $W(\operatorname{Rot}(u, s) \cdot x) = W(x)$이고 $G = 0$이면, 매인 운동마다 $\langle u, \mathbf{L}(y, y') \rangle$은 $t$에 무관하다. 여기서
   $$
   \mathbf{L}(y, y') = \sum_{i=1}^{n} m_i\,y_i \times y_i'
   $$
   이다.
6. (열린집합이면 뇌터 정리) $M$이 공집합이 아닌 열린집합이고 $G = 0$이며, $R$의 성분과 $d$가 두 번 연속미분가능하고 (가), (나), (다)가 성립한다고 하자. $X(s, t, y) = t$, $Y(s, t, y) = T_s(y)$로 정한 변환족은 $\mathcal{L}(q, v) = \tfrac{1}{2}\langle \mathsf{M}v, v \rangle - W(q)$의 [[noether-theorem|뇌터 정리]]의 뜻의 무한소 대칭이고, 그 보존량은 (2)의 $\langle \mathsf{M}y', Ay + b_0 \rangle$이다.
:::

:::english
Constrained motions are those of the item on constrained motion. Let $M \subseteq \mathbb{R}^N$ be a smooth manifold, $O \supseteq M$ open, $\mathsf{M}$ a positive definite symmetric $N \times N$ matrix, $W : O \to \mathbb{R}$ twice and $G : O \frown \mathbb{R}^N \to \mathbb{R}^N$ once continuously differentiable. The force is $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$.

Family of affine maps. Let $s_0 > 0$, let $R$ be a differentiable function from $(-s_0, s_0)$ to the $N \times N$ matrices and $d : (-s_0, s_0) \to \mathbb{R}^N$ a differentiable curve with $R(0) = I_N$ and $d(0) = 0$. Write $T_s(x) = R(s)x + d(s)$, $A = R'(0)$ and $b_0 = d'(0)$. Consider the conditions

- (A) $T_s(x) \in M$ for all $|s| < s_0$ and $x \in M$;
- (B) $W(T_s(x)) = W(x)$ for all $|s| < s_0$ and $x \in M$ (stated only when (A) holds);
- (C) $R(s)^T\mathsf{M}R(s) = \mathsf{M}$ for all $|s| < s_0$.

The following hold.

1. (Infinitesimal conditions) (C) implies $\mathsf{M}A + A^T\mathsf{M} = O$ and $\langle \mathsf{M}b, Ab \rangle = 0$ for all $b \in \mathbb{R}^N$. (A) implies $Ax + b_0 \in T_xM$ for all $x \in M$. (A) and (B) imply $\langle \operatorname{grad} W(x), Ax + b_0 \rangle = 0$ for all $x \in M$.
2. (Conserved quantity) Assume (A), (B), (C) and let $y : I \to \mathbb{R}^N$ be a motion constrained to $M$. The function $\langle \mathsf{M}y'(t), Ay(t) + b_0 \rangle$ is differentiable with derivative $\langle G(y(t), y'(t)), Ay(t) + b_0 \rangle$. In particular, if $G = 0$, then $\langle \mathsf{M}y', Ay + b_0 \rangle$ is independent of $t$.
3. (Matrix exponential) If $A$ is an $N \times N$ matrix and $s_0 > 0$, then $R(s) = \exp(sA)$, $d = 0$ on $(-s_0, s_0)$ is a family as above with $R'(0) = A$, and (C) holds if and only if $\mathsf{M}A + A^T\mathsf{M} = O$.
4. (Translations) Let $b_0 \in \mathbb{R}^N$ with $x + sb_0 \in M$ and $W(x + sb_0) = W(x)$ for all $|s| < s_0$ and $x \in M$. If $G = 0$, then $\langle \mathsf{M}y', b_0 \rangle$ is independent of $t$ for every constrained motion.
5. (Rotations of a system of point masses) Let $N = 3n$, let $\mathsf{M} = \mathsf{M}_m$ be the mass matrix of a system of point masses $m_1, \dots, m_n$, and let $u \in \mathbb{R}^3$ be a unit vector. Let $\operatorname{Rot}(u, s) \cdot x$ be obtained from $x$ by applying $\operatorname{Rot}(u, s)$ to each position. If $\operatorname{Rot}(u, s) \cdot x \in M$ and $W(\operatorname{Rot}(u, s) \cdot x) = W(x)$ for all $|s| < s_0$ and $x \in M$, and $G = 0$, then $\langle u, \mathbf{L}(y, y') \rangle$ is independent of $t$ for every constrained motion, where $\mathbf{L}(y, y') = \sum_{i=1}^{n} m_i\,y_i \times y_i'$.
6. (Noether's theorem on open sets) Let $M$ be a nonempty open set, $G = 0$, let the entries of $R$ and $d$ be twice continuously differentiable, and assume (A), (B), (C). Then the family $X(s, t, y) = t$, $Y(s, t, y) = T_s(y)$ is an infinitesimal symmetry, in the sense of Noether's theorem, of $\mathcal{L}(q, v) = \tfrac{1}{2}\langle \mathsf{M}v, v \rangle - W(q)$, and its conserved quantity is the $\langle \mathsf{M}y', Ay + b_0 \rangle$ of (2).
:::

## 직관

구면에 매인 추를 연직축 둘레로 돌려도 구면은 그대로이고 추의 높이도 그대로입니다. 이런 상황에서는 축 둘레로 도는 정도, 곧 연직축 방향의 각운동량이 변하지 않습니다. 추에 작용하는 힘 가운데 구속력은 크기도 모르고 시시각각 변하는데도 이런 말을 할 수 있는 까닭이 이 항목의 내용입니다.

$T_s$를 $s$로 미분하면 점 $x$가 움직이기 시작하는 방향 $Ax + b_0$이 나옵니다. $T_s$가 $M$을 보존하므로 이 방향은 $M$에 접합니다. 구속력은 접하는 방향에 수직이므로 이 방향으로는 아무 일도 하지 않습니다. $W$도 이 방향으로 변하지 않으므로 퍼텐셜 에너지의 힘도 이 방향의 몫이 없습니다. 남는 것은 방향 $Ay + b_0$ 자체가 운동하면서 변하는 데서 오는 항인데, 그것은 (다)가 지웁니다. 세 조건이 저마다 한 항을 맡습니다.

$M$이 열린집합이면 이것은 변분법의 뇌터 정리에서 시각을 바꾸지 않고 자리를 아핀 변환으로 옮기는 경우입니다((6)). 여기서 새로운 것은 $M$이 곡면처럼 얇아도 되고, 매개화를 고르지 않아도 된다는 점입니다. 거꾸로 이 항목은 바깥 공간의 아핀 변환만 다루므로, $M$ 안에서만 뜻이 있는 대칭은 좌표를 써서 찾아야 합니다.

## 증명

:::idea
$\langle \mathsf{M}y', Ay + b_0 \rangle$을 미분하면 $\langle \mathsf{M}y'', Ay + b_0 \rangle + \langle \mathsf{M}y', Ay' \rangle$이다. 둘째 항은 (다)에 의해 $0$이다. 첫째 항에서는 $Ay + b_0$이 접벡터이므로 $\mathsf{M}y''$을 $F$로 바꿀 수 있고, $W$의 몫은 (나)에 의해 $0$이다.
:::

:::hint
$R(s)^T\mathsf{M}R(s) = \mathsf{M}$을 $s = 0$에서 미분하라. $R(0) = I_N$이다.
:::

:::hint
$x \in M$을 고정하면 $T_s(x)$는 $s$의 곡선이고 값이 $M$에 있다. 그 $0$에서의 속도는 무엇인가?
:::

:::proof
아래에서 "매인 운동 (n)"은 [[constrained-motion|매인 운동]]의 번호이다. $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

**(1)** $R$가 미분가능하므로 [[matrix-valued-functions|행렬값 함수]]의 곱의 미분 규칙으로 $R(s)^T\mathsf{M}R(s)$를 $0$에서 미분하면 $A^T\mathsf{M} + \mathsf{M}A$이다. (다)이면 이것은 상수함수의 도함수이므로 $O$이다. $\mathsf{M}$이 대칭이므로 $b \in \mathbb{R}^N$에서
$$
\begin{aligned}
&2\langle \mathsf{M}b, Ab \rangle \\
&= \langle b, \mathsf{M}Ab \rangle + \langle A^T\mathsf{M}b, b \rangle \\
&= \langle (\mathsf{M}A + A^T\mathsf{M})b, b \rangle = 0
\end{aligned}
$$
이다. $x \in M$을 고정하고 $\eta(s) = T_s(x)$라 하자. $\eta$는 미분가능한 곡선이고 $\eta(0) = x$, $\eta'(0) = Ax + b_0$이다. (가)이면 $\eta$의 값이 $M$에 있으므로 매인 운동 (1)에 의해 $\eta'(0) \in T_xM$이다. (나)이면 $W(\eta(s))$는 상수이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $0 = \langle \operatorname{grad} W(x), \eta'(0) \rangle$이다.

**(2)** [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 적힌 함수는 미분가능하고 도함수는 $\langle \mathsf{M}y'', Ay + b_0 \rangle + \langle \mathsf{M}y', Ay' \rangle$이다. (1)에 의해 둘째 항은 $0$이고 $Ay(t) + b_0 \in T_{y(t)}M$이므로, 매인 운동의 정의에 의해 첫째 항은
$$
\begin{aligned}
&\langle F(y, y'), Ay + b_0 \rangle \\
&= -\langle \operatorname{grad} W(y), Ay + b_0 \rangle \\
&\quad + \langle G(y, y'), Ay + b_0 \rangle
\end{aligned}
$$
이다. (1)에 의해 오른쪽 첫째 항은 $0$이다. $G = 0$이면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수이다.

**(3)** [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $R(s) = \exp(sA)$는 미분가능하고 $R(0) = I_N$, $R'(0) = A$, $R'(s) = A\exp(sA)$이다. (다)이면 (1)에 의해 $\mathsf{M}A + A^T\mathsf{M} = O$이다. 거꾸로 이 식이 성립하면 $P(s) = \exp(sA)^T\mathsf{M}\exp(sA)$에 대하여
$$
\begin{aligned}
P'(s) = \exp(sA)^T&(A^T\mathsf{M} \\
&+ \mathsf{M}A)\exp(sA) \\
= O&
\end{aligned}
$$
이므로 성분마다 상수이고 $P(s) = P(0) = \mathsf{M}$이다.

**(4)** $R(s) = I_N$, $d(s) = sb_0$으로 두면 $A = O$이고 (다)가 성립한다. (2)를 쓴다.

**(5)** $R(s)$를 $R(s)x = \operatorname{Rot}(u, s) \cdot x$인 $3n \times 3n$ 행렬, $d = 0$이라 하자. 축과 각으로 정한 회전의 (2)에 의해 $R$의 성분은 $1$, $\cos s$, $\sin s$의 일차결합이므로 미분가능하고 $R(0) = I_{3n}$이며, 그 식을 $s = 0$에서 미분하면 $Ax$의 $i$번째 자리는 $u \times x_i$이다. 같은 항목의 (4)에 의해 $\operatorname{Rot}(u, s)$는 직교행렬이므로 뉴턴 방정식과 상태공간의 (5)에 의해
$$
\begin{aligned}
&\langle \mathsf{M}_mR(s)x, R(s)x' \rangle \\
&= \sum_{i=1}^{n} m_i\langle \operatorname{Rot}(u, s)x_i, \\
&\qquad\qquad\quad \operatorname{Rot}(u, s)x_i' \rangle \\
&= \langle \mathsf{M}_mx, x' \rangle
\end{aligned}
$$
이고 (다)가 성립한다. (2)의 보존량은 [[cross-product|외적]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{i=1}^{n} m_i\langle y_i', u \times y_i \rangle \\
&= \sum_{i=1}^{n} m_i\langle u, y_i \times y_i' \rangle
\end{aligned}
$$
이고 이것이 $\langle u, \mathbf{L}(y, y') \rangle$이다.

**(6)** 뇌터 정리에서 $L(t, y, p) = \mathcal{L}(y, p)$, $\Omega = \{(t, y, p) : y \in M\}$이라 하고, 변환족의 정의역은 $\{(t, y) : t \in \mathbb{R},\ y \in M\}$으로 둔다. $X$와 $Y$는 두 번 연속미분가능하고 $s = 0$에서 $t$와 $y$이며, 그 항목의 $\xi$는 $0$, $\phi(t, y) = Ay + b_0$, $\dot{\phi}(t, y, p) = Ap$이다. $L_y = -\operatorname{grad} W(y)$, $L_p = \mathsf{M}p$이므로 뇌터 정리의 (2)의 왼쪽은
$$
\begin{aligned}
&-\langle \operatorname{grad} W(y), Ay + b_0 \rangle \\
&\quad + \langle \mathsf{M}p, Ap \rangle
\end{aligned}
$$
이고, 이것은 (1)에 의해 $0$이다. 따라서 무한소 대칭이고, 뇌터 정리의 (3)의 보존량은 $\langle \mathsf{M}y', Ay + b_0 \rangle$이다.
:::

## 예시와 반례

:::example[구면 진자의 높이]
질량이 $1$인 질점이 반지름 $a$인 구면에 매여 있고 $W(x) = \gamma x_3$($\gamma > 0$)이라 합시다. $e_3$ 둘레의 회전은 구면과 $W$를 보존하므로 (5)에 의해 $\ell = y_1y_2' - y_2y_1'$이 일정하고, 에너지 $E = \tfrac{1}{2}\lVert y' \rVert^2 + \gamma y_3$도 일정합니다. $y_1^2 + y_2^2 = a^2 - y_3^2$을 미분하면 $y_1y_1' + y_2y_2' = -y_3y_3'$이므로
$$
\begin{aligned}
&(a^2 - y_3^2)\bigl((y_1')^2 + (y_2')^2\bigr) \\
&= (y_1y_1' + y_2y_2')^2 \\
&\quad + (y_1y_2' - y_2y_1')^2 \\
&= y_3^2(y_3')^2 + \ell^2
\end{aligned}
$$
입니다. 여기에 $(y_1')^2 + (y_2')^2 = 2(E - \gamma y_3) - (y_3')^2$을 넣고 정리하면
$$
\begin{aligned}
a^2(y_3')^2 &= 2(E - \gamma y_3) \\
&\qquad \cdot (a^2 - y_3^2) - \ell^2
\end{aligned}
$$
입니다. 높이 $y_3$만의 1계 방정식입니다. 왼쪽이 $0$ 이상이므로 $\ell \ne 0$이면 $y_3 = \pm a$일 수 없습니다. 연직축 둘레로 조금이라도 도는 추는 맨 위와 맨 아래를 지나지 않습니다.
:::

:::example[회전면 위의 측지선]
$M$이 $e_3$ 둘레의 회전으로 보존되는 $\mathbb{R}^3$ 안의 $2$차원 다양체이고 $\mathsf{M} = I_3$, $W = 0$이면 (5)에 의해 $\langle e_3, y \times y' \rangle = y_1y_2' - y_2y_1'$이 일정합니다. $M$에서 축과 떨어진 곳을 [[surface-of-revolution|회전면]]으로 매개화해 측지선 $c$로 적으면 이 양은 축까지의 거리의 제곱에 $c_2'$을 곱한 것이고, 그것이 일정하다는 것이 [[clairaut-relation|클레로 관계]]의 (2)입니다.
:::

:::counterexample[운동에너지를 보존하지 않는 변환]
$M = \mathbb{R}^2$, $\mathsf{M} = \operatorname{diag}(1, 2)$, $W = 0$이라 합시다. 원점 둘레의 회전은 $M$과 $W$를 보존하지만 (다)를 만족하지 않습니다. $A(x_1, x_2) = (-x_2, x_1)$이고 $y(t) = (t, t)$는 $\mathsf{M}y'' = 0$의 해인데
$$
\langle \mathsf{M}y', Ay \rangle = -t + 2t = t
$$
로 일정하지 않습니다. 퍼텐셜 에너지의 대칭만으로는 부족합니다.
:::

## 확인 질문

:::check[구면에 매인 자유로운 질점($W = 0$)에는 어떤 보존량이 있는가?]
모든 축 둘레의 회전이 구면을 보존하므로 (5)를 모든 단위벡터 $u$에 쓰면 각운동량 벡터 $m_0\,y \times y'$ 전체가 일정합니다. 이 벡터가 $0$이 아니면 $y$는 그것에 수직이고 원점을 지나는 평면 안에 머무르므로 큰 원 위를 움직입니다.
:::

:::check[$W$가 $M$ 위에서만 $T_s$로 불변이고 $O$의 다른 점에서는 그렇지 않아도 되는가?]
됩니다. (나)는 $M$의 점에서만 요구합니다. 증명에서 쓰인 것은 $\operatorname{grad} W(x)$와 접벡터 $Ax + b_0$의 내적뿐이고, 이것은 $M$ 위의 곡선을 따른 $W$의 변화로 정해집니다.
:::
