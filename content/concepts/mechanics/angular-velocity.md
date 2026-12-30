---
title: 각속도
title_en: Angular Velocity
aliases: [각속도 벡터, 몸에서 본 각속도, 회전행렬의 미분, angular velocity, body angular velocity, spatial angular velocity]
kind: theorem
field: mechanics
msc: ["70B10", "70E15"]
level: undergrad
summary: 시각에 따라 미분가능하게 변하는 3 × 3 회전행렬의 미분계수를 벡터 하나로 나타낸다. 이 벡터가 각속도이고, 함께 도는 점의 속도는 각속도와 위치의 외적이다. 이어서 한 회전의 각속도를 구하고, 각속도로부터 회전을 되찾는다.
requires: [real-number-arithmetic, real-function-space, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, determinant, standard-inner-product, norm-in-inner-product-space, orthogonal-matrix, cross-product, interval, continuous-function, derivative, chain-rule, cosine-and-sine, derivatives-of-cosine-and-sine, curves-and-mean-value-inequality, continuity-of-maps-into-rn, matrix-valued-functions, matrix-exponential, derivative-of-matrix-exponential, skew-symmetric-linear-system, rotation-group, rotation-about-an-axis, motion-in-a-rotating-frame]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.1절 Kinematics of a Rigid Body, 식 (7.1)–(7.9)와 Example 7.1, 7.2, pp.124–126"
    checked: original
    note: "출처는 몸에 붙은 기저 벡터의 미분에서 행렬 Ω = R⁻¹R′ 을 정의하고, R 의 직교성을 미분하여 반대칭임을 보인 뒤 벡터 ω 로 나타낸다. 출처의 행렬 Ω 는 이 항목의 K_Ω 이고, 출처의 벡터 ω 의 몸 좌표가 이 항목의 Ω, 공간 좌표가 이 항목의 w 이다. (2)의 (i)은 식 (7.8)에 해당한다. 예시 '고정된 축 둘레의 회전'은 식 (7.9)와 같은 상황을 ℝ³ 에서 본 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$I$는 [[interval|구간]]이고, $\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]], $\operatorname{SO}(3)$은 [[rotation-group|회전군]], 곧 $Q^T Q = I_3$이고 $\det Q = 1$인 $3 \times 3$ 실행렬 $Q$ 전체의 집합이다. $a \in \mathbb{R}^3$에 대한 반대칭행렬 $K_a$($K_a x = a \times x$)와 단위벡터 $u$에 대한 회전 $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. 행렬값 함수의 연속과 미분은 [[matrix-valued-functions|행렬값 함수]], 곡선의 미분은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]]의 것이다.

$R : I \to M_{3 \times 3}$은 미분가능한 행렬값 함수이고 모든 $t \in I$에서 $R(t) \in \operatorname{SO}(3)$이라 하자. 이런 $R$을 이 항목에서 **미분가능한 회전**이라 하자.

1. (각속도) 모든 $t \in I$에서
   $$
   \begin{aligned}
   R'(t) &= K_{w(t)}R(t) \\
   &= R(t)K_{\Omega(t)}
   \end{aligned}
   $$
   인 $w(t), \Omega(t) \in \mathbb{R}^3$이 각각 정확히 하나 있고, $w(t) = R(t)\Omega(t)$이다. $w : I \to \mathbb{R}^3$을 $R$의 **각속도**(angular velocity)라 하고 $\Omega : I \to \mathbb{R}^3$을 **몸에서 본 각속도**라 한다. 두 벡터의 길이는 같다. $R$이 연속미분가능하면 $w$와 $\Omega$는 연속이다. $R$이 두 번 미분가능하면 $\Omega$는 [[motion-in-a-rotating-frame|회전 좌표계의 운동]]의 (1)의 각속도와 같다.
2. (함께 도는 점의 속도)
   - (i) $X \in \mathbb{R}^3$이고 $y(t) = R(t)X$이면 $y' = w \times y$이다. $b : I \to \mathbb{R}^3$이 미분가능하고 $y(t) = b(t) + R(t)X$이면 $y' = b' + w \times (y - b)$이다.
   - (ii) $X : I \to \mathbb{R}^3$이 미분가능한 곡선이면, 모든 $t \in I$에서 $(RX)'(t) = R(t)\bigl(X'(t) + \Omega(t) \times X(t)\bigr)$이다.
3. (이어서 하는 회전) $R_1$, $R_2$가 $I$ 위의 미분가능한 회전이고 각속도가 $w_1$, $w_2$, 몸에서 본 각속도가 $\Omega_1$, $\Omega_2$이면, 값이 $R_1(t)R_2(t)$인 $R_1R_2$도 미분가능한 회전이고 그 각속도와 몸에서 본 각속도는
   $$
   \begin{aligned}
   &w_1 + R_1 w_2, \\
   &R_2^T\Omega_1 + \Omega_2
   \end{aligned}
   $$
   이다. $R^T$도 미분가능한 회전이고 그 각속도는 $-\Omega$, 몸에서 본 각속도는 $-w$이다.
4. (각속도로 회전을 되찾기) $f : I \to \mathbb{R}^3$이 연속이고 $s \in I$이며 $R_0 \in \operatorname{SO}(3)$이라 하자. $R(s) = R_0$이고 각속도가 $f$인 미분가능한 회전 $R : I \to M_{3 \times 3}$이 정확히 하나 있고, $R(s) = R_0$이고 몸에서 본 각속도가 $f$인 것도 정확히 하나 있다. 둘 다 연속미분가능하다.
5. (축이 고정된 회전)
   - (i) $u$가 단위벡터이고 $\theta : I \to \mathbb{R}$가 미분가능하면, $R(t) = \operatorname{Rot}(u, \theta(t))$는 미분가능한 회전이고 $w = \Omega = \theta'u$이다.
   - (ii) $R$의 각속도가 상수 벡터 $w$이고 $s \in I$이면, 모든 $t \in I$에서 $R(t) = \exp((t - s)K_w)R(s)$이다. $w \ne 0$이면 $\nu = \lVert w \rVert$, $u = w/\nu$에 대하여 $\exp((t - s)K_w) = \operatorname{Rot}(u, \nu(t - s))$이다. 몸에서 본 각속도가 상수 벡터 $\Omega$이면 모든 $t \in I$에서 $R(t) = R(s)\exp((t - s)K_\Omega)$이다.
:::

:::english
Let $I$ be an interval, let $K_a$ be the skew-symmetric matrix with $K_ax = a \times x$, and let $\operatorname{Rot}(u, \theta)$ be the rotation with axis $u$ and angle $\theta$. Let $R : I \to M_{3 \times 3}$ be differentiable with $R(t) \in \operatorname{SO}(3)$ for all $t$; call such an $R$ a **differentiable rotation**. (1) For each $t \in I$ there are unique vectors $w(t)$ and $\Omega(t)$ with $R'(t) = K_{w(t)}R(t) = R(t)K_{\Omega(t)}$, and $w(t) = R(t)\Omega(t)$. The function $w$ is the **angular velocity** of $R$ and $\Omega$ is the **angular velocity seen from the body**. The two vectors have the same length. If $R$ is continuously differentiable, then $w$ and $\Omega$ are continuous. If $R$ is twice differentiable, then $\Omega$ is the angular velocity seen in the rotating frame $R$. (2) (i) If $X \in \mathbb{R}^3$ and $y = RX$, then $y' = w \times y$; if $b$ is differentiable and $y = b + RX$, then $y' = b' + w \times (y - b)$. (ii) If $X : I \to \mathbb{R}^3$ is differentiable, then $(RX)' = R(X' + \Omega \times X)$. (3) If $R_1$ and $R_2$ are differentiable rotations on $I$ with angular velocities $w_1, w_2$ and $\Omega_1, \Omega_2$ seen from the body, then so is $R_1R_2$, with angular velocity $w_1 + R_1w_2$ and with $R_2^T\Omega_1 + \Omega_2$ seen from the body. Also $R^T$ is a differentiable rotation, with angular velocity $-\Omega$ and with $-w$ seen from the body. (4) Let $f : I \to \mathbb{R}^3$ be continuous, $s \in I$ and $R_0 \in \operatorname{SO}(3)$. There is exactly one differentiable rotation on $I$ with $R(s) = R_0$ and angular velocity $f$, and exactly one with $R(s) = R_0$ and angular velocity $f$ seen from the body; both are continuously differentiable. (5) (i) If $u$ is a unit vector and $\theta : I \to \mathbb{R}$ is differentiable, then $R(t) = \operatorname{Rot}(u, \theta(t))$ has $w = \Omega = \theta'u$. (ii) If $R$ has constant angular velocity $w$ and $s \in I$, then $R(t) = \exp((t - s)K_w)R(s)$ for all $t \in I$; if $w \ne 0$, $\nu = \lVert w \rVert$ and $u = w/\nu$, then $\exp((t - s)K_w) = \operatorname{Rot}(u, \nu(t - s))$. If the angular velocity seen from the body is a constant vector $\Omega$, then $R(t) = R(s)\exp((t - s)K_\Omega)$ for all $t \in I$.
:::

## 직관

물체가 원점을 고정한 채 돈다고 합시다. 물체에 붙여 둔 좌표로 $X$에 있는 점은 시각 $t$에 $R(t)X$에 있습니다. 물체의 점은 무수히 많고 저마다 속도가 다르지만, 어느 순간의 속도는 모두 벡터 하나 $w$로 적힙니다. 점 $y$의 속도가 $w \times y$이기 때문입니다. $w \ne 0$이면, 원점을 지나는 $w$ 방향의 직선 위에 있는 점은 그 순간 멈추어 있고, 그 직선에서 멀수록 빠릅니다. $w$의 방향이 그 순간의 회전축이고 길이가 도는 빠르기입니다.

두 벡터 $w$와 $\Omega$는 같은 화살표를 다른 좌표로 읽은 것입니다. $w$는 바닥에 서 있는 사람이 읽은 값이고 $\Omega$는 물체에 올라탄 사람이 자기 좌표로 읽은 값입니다. 그래서 $w = R\Omega$입니다. 물체의 질량 분포는 올라탄 사람에게는 변하지 않으므로, 물체의 성질과 함께 계산할 때는 $\Omega$가 편합니다.

(2)의 (ii)는 올라탄 사람이 본 변화 $X'$에 좌표축이 도는 효과 $\Omega \times X$를 더하면 바닥에서 본 변화가 된다는 말입니다.

회전 둘을 이어 할 때 (3)에서 $w_2$가 아니라 $R_1w_2$를 더하는 것도 같은 까닭입니다. 둘째 회전의 축은 첫째 회전에 실려 함께 돌아가 있습니다.

## 증명

:::idea
$R^T R = I_3$을 미분하면 $R^T R'$이 반대칭행렬임을 알 수 있다. $3 \times 3$ 반대칭행렬은 모두 $K_a$ 꼴이다. 나머지는 $QK_vQ^T = K_{Qv}$라는 식과 반대칭 계수의 선형계에 대한 정리에서 나온다.
:::

:::hint
$Q \in \operatorname{SO}(3)$이면 $Q(v \times x) = Qv \times Qx$이다.
:::

:::proof
**준비.** $Q \in \operatorname{SO}(3)$이고 $v \in \mathbb{R}^3$이면 모든 $x$에서
$$
\begin{aligned}
QK_vQ^Tx &= Q(v \times Q^Tx) \\
&= Qv \times QQ^Tx \\
&= K_{Qv}x
\end{aligned}
$$
이다([[cross-product|외적]]의 (6)). 따라서 $QK_vQ^T = K_{Qv}$이고, $QK_v = K_{Qv}Q$이다.

**(1)** $R^T R = I_3$이다. [[skew-symmetric-linear-system|반대칭 계수의 선형계]]의 (1)과 [[matrix-valued-functions|행렬값 함수]]의 (3)에 의해 $R'(t)^T R(t) + R(t)^T R'(t) = O$이므로 $B = R(t)^T R'(t)$는 $B^T = -B$이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (ii)에 의해 $B = K_{\Omega(t)}$인 $\Omega(t)$가 정확히 하나 있고, $R(t)R(t)^T = I_3$이므로 $R'(t) = R(t)K_{\Omega(t)}$는 $B = K_{\Omega(t)}$와 같은 말이다. 준비의 식에 의해 $R(t)K_{\Omega(t)} = K_{R(t)\Omega(t)}R(t)$이므로 $w(t) = R(t)\Omega(t)$가 $R'(t) = K_{w(t)}R(t)$를 만족한다. $K_{w(t)} = R'(t)R(t)^T$이고 $K_a$는 $a$를 정하므로 $w(t)$는 하나뿐이다. $R(t)$가 [[orthogonal-matrix|직교행렬]]이므로 $\lVert w(t) \rVert = \lVert \Omega(t) \rVert$이다. $R'$이 연속이면 $R^T R'$과 $R'R^T$는 연속이고, $\Omega$와 $w$의 성분은 이 행렬들의 성분이므로 연속이다. $R$이 두 번 미분가능할 때 회전 좌표계의 운동의 (1)이 정하는 벡터도 $R' = RK_\Omega$로 정해지므로 $\Omega$와 같다.

**(2)** (i) $y' = R'X = K_wRX = w \times y$이다. 둘째 경우는 $y - b = RX$에 이것을 쓰고 $b'$을 더한 것이다. (ii) 행렬값 함수의 (3)에 의해 $(RX)' = R'X + RX' = RK_\Omega X + RX' = R(\Omega \times X + X')$이다.

**(3)** $R_1(t)R_2(t)$는 군 $\operatorname{SO}(3)$의 원소이고, 준비의 식에 의해
$$
\begin{aligned}
(R_1R_2)' &= K_{w_1}R_1R_2 + R_1K_{w_2}R_2 \\
&= (K_{w_1} + K_{R_1w_2})R_1R_2
\end{aligned}
$$
이다. $K_{w_1} + K_{R_1w_2} = K_{w_1 + R_1w_2}$이므로 각속도는 $w_1 + R_1w_2$이다. (1)에 의해 몸에서 본 각속도는 $(R_1R_2)^T(w_1 + R_1w_2) = R_2^TR_1^Tw_1 + R_2^Tw_2 = R_2^T\Omega_1 + \Omega_2$이다. 또 $(R^T)' = (RK_\Omega)^T = K_\Omega^TR^T = -K_\Omega R^T = K_{-\Omega}R^T$이므로 $R^T$의 각속도는 $-\Omega$이고, 몸에서 본 각속도는 $(R^T)^T(-\Omega) = -R\Omega = -w$이다.

**(4)** $K_a$의 성분은 $a$의 성분이거나 그 부호를 바꾼 것이거나 $0$이므로, 값이 $K_{f(t)}$인 행렬값 함수는 연속이고 그 값은 반대칭행렬이다. $R$이 각속도가 $f$인 미분가능한 회전이라는 것은 $R$의 값이 $\operatorname{SO}(3)$에 들고 $R' = K_fR$이라는 말이다. $R' = K_fR$이고 $R(s) = R_0$인 $R$은 반대칭 계수의 선형계의 (4)의 (ii)에 의해 정확히 하나 있고, 그 값은 모두 행렬식이 $\det R_0 = 1$인 직교행렬이다. 몸에서 본 각속도가 $f$이면 방정식이 $R' = RK_f$이고, 같은 항목의 (5)의 (iii)에 의해 $R(s) = R_0$인 해가 정확히 하나 있으며 (5)의 (ii)에 의해 그 값은 행렬식이 $1$인 직교행렬이다. 두 경우 모두 $R'$은 연속인 행렬값 함수의 곱이므로 연속이다.

**(5)** (i) [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (4)에 의해 $R(t) \in \operatorname{SO}(3)$이다. $\varphi = \theta(t)$라 하면 정의의 식을 미분하여
$$
\begin{aligned}
R'(t) &= \theta'(t)\bigl((\cos\varphi)K_u \\
&\qquad + (\sin\varphi)K_uK_u\bigr)
\end{aligned}
$$
이다. 한편 축과 각으로 정한 회전의 (1)의 (iii)에 의해 $K_uK_uK_u = -K_u$이므로
$$
\begin{aligned}
&K_u\operatorname{Rot}(u, \varphi) \\
&= K_u + (\sin\varphi)K_uK_u \\
&\quad - (1 - \cos\varphi)K_u \\
&= (\cos\varphi)K_u + (\sin\varphi)K_uK_u
\end{aligned}
$$
이다. 따라서 $R'(t) = K_{\theta'(t)u}R(t)$이고 $w = \theta'u$이다. $\operatorname{Rot}(u, \varphi)^Tu = \operatorname{Rot}(u, -\varphi)u = u$이므로 $\Omega = R^Tw = \theta'u$이다.

(ii) $\exp(O) = I_3$이고, [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (3)에 의해 $E(t) = \exp((t - s)K_w)$는 $E' = K_wE$이고 $E(s) = I_3$이다. 그러므로 $E(t)R(s)$는 $R' = K_wR$의 해이고 $s$에서의 값이 $R(s)$이다. 이런 해는 하나뿐이므로(반대칭 계수의 선형계의 (4)의 (ii)) $R(t) = E(t)R(s)$이다. $w \ne 0$이면 (i)에 의해 $t$에서의 값이 $\operatorname{Rot}(u, \nu(t - s))$인 함수의 각속도는 $\nu u = w$이고 $s$에서의 값은 $I_3$이므로, 같은 유일성에 의해 $E$와 같다. 몸에서 본 각속도가 상수이면 $R(s)\exp((t - s)K_\Omega)$가 $R' = RK_\Omega$의 해이고 $s$에서의 값이 $R(s)$이므로, 같은 항목의 (5)의 (iii)에 의해 $R$과 같다.
:::

## 예시와 반례

:::example[고정된 축 둘레의 회전]
$R(t) = \operatorname{Rot}(e_3, \theta(t))$이면 $w = \Omega = (0, 0, \theta')$입니다. 점 $y = (y_1, y_2, y_3)$의 속도는 $w \times y = (-\theta'y_2, \theta'y_1, 0)$이고 그 길이는 $|\theta'|$와 $e_3$ 축까지의 거리의 곱입니다.
:::

:::example[도는 축에 실린 회전]
$\alpha$, $\beta$가 실수이고 $R(t) = \operatorname{Rot}(e_3, \alpha t)\operatorname{Rot}(e_1, \beta t)$라 합시다. (3)과 (5)에 의해
$$
\begin{aligned}
w(t) &= \alpha e_3 + \beta\operatorname{Rot}(e_3, \alpha t)e_1 \\
&= (\beta\cos(\alpha t), \beta\sin(\alpha t), \alpha)
\end{aligned}
$$
입니다. 두 회전의 빠르기는 일정하지만 $\alpha$와 $\beta$가 모두 $0$이 아니면 각속도의 방향은 계속 바뀝니다. 길이는 $\sqrt{\alpha^2 + \beta^2}$로 일정합니다.
:::

:::counterexample[길이를 바꾸는 움직임]
$R(t) = \exp(t)I_3$이면 $R'(t)R(t)^{-1} = I_3$이고 이것은 반대칭행렬이 아닙니다. 이 움직임에서 점 $y$의 속도는 $y$ 자신이고, 모든 $y$에서 $w \times y = y$인 $w$는 없습니다. $w \times y$는 늘 $y$와 직교하기 때문입니다. 각속도 하나로 모든 점의 속도가 정해지는 것은 회전이 길이를 보존하기 때문입니다.
:::

## 확인 질문

:::check[$R_0 \in \operatorname{SO}(3)$이 상수일 때 $R_0R$과 $RR_0$의 각속도는 무엇인가?]
상수인 회전의 각속도는 $0$이므로 (3)에 의해 $R_0R$의 각속도는 $R_0w$이고 $RR_0$의 각속도는 $w$입니다. 바닥의 좌표축을 바꾸면 $w$의 좌표가 바뀌고, 물체에 붙인 좌표축을 바꾸면 $w$는 그대로입니다.
:::

:::check[각속도의 세 성분을 각각 적분해 얻은 세 각으로 회전을 정할 수 있는가?]
일반적으로는 안 됩니다. 축이 고정되어 있으면 (5)의 (i)에 의해 $\theta'$을 적분한 각으로 충분합니다. 축이 바뀌면 회전의 순서가 결과에 영향을 주므로 (4)의 미분방정식을 풀어야 합니다. 먼저 $e_1$ 둘레로 돌고 나서 $e_2$ 둘레로 도는 회전과 그 순서를 바꾼 회전은, 세 적분값이 같아도 서로 다를 수 있습니다.
:::
