---
title: 오일러의 회전축 정리
title_en: Euler's Rotation Theorem
aliases: [회전축 정리, 오일러의 회전 정리, Euler's rotation theorem, axis of a rotation]
kind: theorem
field: linear-algebra
msc: ["15B10", "15A18"]
level: undergrad
summary: 행렬식이 1 인 3 × 3 직교행렬은 모두 어떤 축 둘레로 어떤 각만큼 도는 회전이다. 단위행렬이 아니면 축이 되는 직선은 하나뿐이고, 0 이상 π 이하인 각은 대각합으로 정해진다.
requires: [real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, trace, trace-of-product, determinant, determinant-of-product, determinant-of-transpose, determinant-and-invertibility, linear-independence, linear-combination-and-span, dimension, dimension-of-subspace, orthonormal-list, orthonormal-basis, orthogonal-matrix, cross-product, positively-oriented-orthonormal-basis, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, inverse-cosine, trigonometric-values-and-pi-estimates, square-root-exists, rotation-about-an-axis]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 연습문제 6.9, p.151; 6장 5절 Structure of orthogonal matrices, Theorem 5.1, pp.187–190"
    checked: original
    note: "연습문제 6.9 는 행렬식이 1 인 3 × 3 직교행렬 U 에 대하여 1 이 고윳값이라는 것과, U v₁ = v₁ 인 정규직교 기저 v₁, v₂, v₃ 에 관한 행렬이 각 α 의 평면 회전을 오른쪽 아래에 둔 꼴이라는 것을 증명하라고 한다. (1)과 (2)에 있는 것이다. 힌트는 v₁ 이 U 와 U* 의 고유벡터라는 것과 2 × 2 직교행렬에 관한 앞 연습문제를 쓰는 길이다. 이 항목은 외적으로 셋째 기저 벡터를 옮긴다. Theorem 5.1 은 ℝⁿ 에서 행렬식이 1 인 직교행렬이 적당한 정규직교 기저에서 평면 회전들과 단위행렬을 대각선에 늘어놓은 꼴이 된다는 정리이고, 출처는 이 정리가 그런 행렬을 rotation 이라 부르는 까닭을 설명한다고 적는다. 증명은 복소 고윳값을 쓴다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 6.1절, p.194; 6장 5절 Theorem 5.2, p.190; 5장 6.2절 Examples, p.148; 4장 1.4절 Complex vs real spaces, p.102"
    checked: original
    note: "출처는 3 × 3 직교행렬의 행렬식이 −1 이면 어떤 축 둘레의 회전과, 그 축과 직교하는 평면에 대한 반사의 합성이라고 적는다. Theorem 5.2 는 ℝⁿ 에서 행렬식이 −1 인 직교행렬의 꼴을 진술한다. 확인 질문 '행렬식이 −1인 3 × 3 직교행렬은 어떤 모양인가?' 는 같은 행렬을 회전의 −1 배로 적는다. 반례 '평면의 직각 회전' 의 행렬은 5장 6.2절의 회전행렬에서 각이 π/2 인 것이다. 4장 1.4절은 각이 π 의 정수배가 아닌 평면의 회전을 실고윳값이 없는 선형사상의 예로 든다."
  - ref: hall-groups-and-representations
    loc: "5장 10절 Exercises, 연습문제 16, p.99"
    checked: original
    note: "출처는 지수함수 so(3) → SO(3) 가 전사임을 보이라는 문제의 힌트에서 SO(3) 의 행렬의 고윳값이 될 수 있는 꼴을 늘어놓고, 1 이 늘 고윳값이며 적당한 정규직교 기저에서 평면 회전이 든 꼴이 된다는 것을 쓴다. (1)과 (2)에 있는 것이다."
  - ref: krishnaswami-sachdev-quaternions
    loc: "3절 Quaternions and rotations, p.6"
    checked: original
    note: "출처는 공간의 모든 회전이 어떤 단위벡터를 축으로 하여 각 θ 만큼 도는 것임을 오일러가 1776년에 보였다고 적고, 증명은 적지 않는다. '역사와 맥락' 의 근거이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$, [[standard-inner-product|표준내적]], [[norm-in-inner-product-space|노름]]과 단위벡터, [[cross-product|외적]] $x \times y$, [[orthogonal-matrix|직교행렬]], [[determinant|행렬식]] $\det$, [[trace|대각합]] $\operatorname{tr}$은 [[rotation-about-an-axis|축과 각으로 정한 회전]]에서와 같고, $\operatorname{Rot}(u, \theta)$는 그 항목의 축이 $u$이고 각이 $\theta$인 회전이다. $\arccos$는 [[inverse-cosine|아크코사인]], $2\pi\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다.

아래 (1), (2), (3), (5)에서 $Q$는 $Q^TQ = I_3$이고 $\det Q = 1$인 $3 \times 3$ 실행렬이다.

1. (고정되는 단위벡터) $Qu = u$인 단위벡터 $u \in \mathbb{R}^3$이 있다.
2. (회전축 정리) $u$가 $Qu = u$인 단위벡터이면 $Q = \operatorname{Rot}(u, \theta)$인 실수 $\theta$가 있다. 따라서 $3 \times 3$ 실행렬 $A$에 대하여, $A^TA = I_3$이고 $\det A = 1$인 것은 정확히 단위벡터 $u$와 실수 $\theta$가 있어 $A = \operatorname{Rot}(u, \theta)$일 때이다.
3. (축은 직선 하나이다) $Q = \operatorname{Rot}(u, \theta)$이고 $Q \ne I_3$이면
   $$
   \begin{aligned}
   &\{x \in \mathbb{R}^3 : Qx = x\} \\
   &\quad = \{\alpha u : \alpha \in \mathbb{R}\}
   \end{aligned}
   $$
   이고, 이것은 $\mathbb{R}^3$의 1차원 부분공간이다. $Q$가 고정하는 단위벡터는 $u$와 $-u$ 둘뿐이다.
4. (두 표현이 같을 때) $u$, $u'$이 단위벡터이고 $\theta$, $\theta'$이 실수라 하자. $\operatorname{Rot}(u, \theta) \ne I_3$이면, $\operatorname{Rot}(u', \theta') = \operatorname{Rot}(u, \theta)$인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) $u' = u$이고 $\theta' - \theta \in 2\pi\mathbb{Z}$이다.
   - (ii) $u' = -u$이고 $\theta' + \theta \in 2\pi\mathbb{Z}$이다.
5. (0 이상 π 이하인 각) $-1 \le \operatorname{tr} Q \le 3$이다. $\theta_Q = \arccos\bigl(\tfrac{1}{2}(\operatorname{tr} Q - 1)\bigr)$로 두면 $0 \le \theta_Q \le \pi$이고, $Q = \operatorname{Rot}(u, \theta_Q)$인 단위벡터 $u$가 있다. $0 \le \theta \le \pi$이고 $Q = \operatorname{Rot}(u, \theta)$이면 $\theta = \theta_Q$이다. 또 다음이 성립한다.
   - (i) $\theta_Q = 0$인 것은 정확히 $Q = I_3$일 때이다. 이때 모든 단위벡터 $u$에서 $Q = \operatorname{Rot}(u, 0)$이다.
   - (ii) $0 < \theta_Q < \pi$이면 $Q = \operatorname{Rot}(u, \theta_Q)$인 단위벡터 $u$는 하나뿐이다.
   - (iii) $\theta_Q = \pi$인 것은 정확히 $Q \ne I_3$이고 $Q^T = Q$일 때이다. 이때 $Q = \operatorname{Rot}(u, \pi)$인 단위벡터 $u$는 정확히 둘이고, 그 둘은 서로 부호만 다르다.
:::

:::english
Notation is as in the entry on the rotation $\operatorname{Rot}(u, \theta)$ with axis $u$ and angle $\theta$. In (1), (2), (3), (5) let $Q$ be a real $3 \times 3$ matrix with $Q^TQ = I_3$ and $\det Q = 1$. (1) There is a unit vector $u$ with $Qu = u$. (2) If $u$ is a unit vector with $Qu = u$, then $Q = \operatorname{Rot}(u, \theta)$ for some real $\theta$. Hence a real $3 \times 3$ matrix $A$ satisfies $A^TA = I_3$ and $\det A = 1$ exactly when $A = \operatorname{Rot}(u, \theta)$ for some unit vector $u$ and real $\theta$. (3) If $Q = \operatorname{Rot}(u, \theta)$ and $Q \ne I_3$, then $\{x : Qx = x\} = \{\alpha u : \alpha \in \mathbb{R}\}$, a one-dimensional subspace, and the only unit vectors fixed by $Q$ are $u$ and $-u$. (4) Let $u$, $u'$ be unit vectors and $\theta$, $\theta'$ real with $\operatorname{Rot}(u, \theta) \ne I_3$. Then $\operatorname{Rot}(u', \theta') = \operatorname{Rot}(u, \theta)$ exactly when (i) $u' = u$ and $\theta' - \theta \in 2\pi\mathbb{Z}$, or (ii) $u' = -u$ and $\theta' + \theta \in 2\pi\mathbb{Z}$. (5) We have $-1 \le \operatorname{tr} Q \le 3$. Put $\theta_Q = \arccos(\tfrac{1}{2}(\operatorname{tr} Q - 1))$. Then $0 \le \theta_Q \le \pi$ and $Q = \operatorname{Rot}(u, \theta_Q)$ for some unit vector $u$; if $0 \le \theta \le \pi$ and $Q = \operatorname{Rot}(u, \theta)$, then $\theta = \theta_Q$. Moreover: (i) $\theta_Q = 0$ exactly when $Q = I_3$, and then $Q = \operatorname{Rot}(u, 0)$ for every unit vector $u$; (ii) if $0 < \theta_Q < \pi$, the unit vector $u$ with $Q = \operatorname{Rot}(u, \theta_Q)$ is unique; (iii) $\theta_Q = \pi$ exactly when $Q \ne I_3$ and $Q^T = Q$, and then there are exactly two unit vectors $u$ with $Q = \operatorname{Rot}(u, \pi)$, and they differ only in sign.
:::

## 직관

공을 손에 들고 이리저리 돌리다가 처음 자리에 내려놓았다고 합시다. 중심은 제자리에 있습니다. 손목을 어떤 순서로 몇 번 돌렸든, 마지막 모습은 처음 모습에서 축 하나 둘레로 한 번만 돌려서도 얻을 수 있습니다. 특히 처음 자리로 정확히 돌아온 점이 공의 겉면에 있습니다. 이것이 회전축 정리의 내용입니다.

행렬의 말로는 두 걸음입니다. 먼저 움직이지 않는 방향 $u$를 찾습니다. 이것은 $Q - I_3$의 행렬식이 $0$이라는 계산에서 나오고, 여기에 $\det Q = 1$과 크기가 홀수 $3$이라는 것이 쓰입니다. $u$를 찾고 나면 $u$와 직교하는 평면은 그 평면으로 옮겨지므로, 남은 것은 평면 안에서 길이를 지키는 움직임입니다. 그것이 뒤집기가 아니라 회전이라는 데에 다시 $\det Q = 1$이 쓰입니다.

$Q$가 단위행렬이 아니면 축은 직선으로는 하나이지만 단위벡터로는 둘입니다. 어느 쪽 끝에서 보느냐에 따라 도는 방향이 달라 보이므로 각의 부호가 바뀝니다. 각을 $0$과 $\pi$ 사이로 잡으면 이 모호함이 없어지는데, 반 바퀴 회전은 어느 쪽에서 보아도 반 바퀴라서 둘이 그대로 남습니다.

## 증명

:::idea
$\det(Q - I_3)$을 두 방법으로 계산해 자기 자신의 $-1$배임을 보인다. 그러면 고정되는 단위벡터 $u$가 있다. $u$와 직교하는 단위벡터 $v$ 하나가 어디로 가는지를 각 $\theta$로 적으면, $w = u \times v$가 가는 곳은 외적이 정해 준다.
:::

:::hint
$I_3 = QQ^T$를 써서 $Q - I_3 = Q(I_3 - Q^T)$로 묶는다.
:::

:::hint
$\det Q = 1$이면 $Q(x \times y) = Qx \times Qy$이다.
:::

:::proof
**(1)** [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $QQ^T = I_3$이므로 $Q - I_3 = Q - QQ^T = Q(I_3 - Q^T)$이다. [[transpose|전치행렬]]의 (1), (3)에 의해 $I_3 - Q^T = (I_3 - Q)^T$이다. [[determinant-of-product|곱의 행렬식]]의 (1), (4)와 [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
&\det(Q - I_3) \\
&= \det Q \cdot \det\bigl((I_3 - Q)^T\bigr) \\
&= \det(I_3 - Q) \\
&= (-1)^3 \det(Q - I_3) \\
&= -\det(Q - I_3)
\end{aligned}
$$
이다. 따라서 $\det(Q - I_3) = 0$이고, [[determinant-and-invertibility|행렬식과 가역성]]의 (3)의 (b)에 의해 $(Q - I_3)x = 0$이고 $x \ne 0$인 $x \in \mathbb{R}^3$이 있다. 곧 $Qx = x$이다. $u = \lVert x \rVert^{-1}x$는 단위벡터이고([[norm-in-inner-product-space|내적공간의 노름]]의 (4)) $Qu = u$이다.

**(2)** $u$가 $Qu = u$인 단위벡터라 하자. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (3)에 의해 $\langle u, v \rangle = 0$인 단위벡터 $v$가 있고, $w = u \times v$로 두면 $u, v, w$는 양의 방향 정규직교 기저이다. $Q^TQ = I_3$이므로 [[standard-inner-product|표준내적]]의 (4)에 의해 $Q$는 내적을 보존한다. 따라서 $\lVert Qv \rVert = 1$이고 $\langle Qv, u \rangle = \langle Qv, Qu \rangle = \langle v, u \rangle = 0$이다. $a = \langle Qv, v \rangle$, $b = \langle Qv, w \rangle$로 두면 [[orthonormal-basis|정규직교 기저]]의 (2), (3)에 의해
$$
Qv = av + bw, \qquad a^2 + b^2 = 1
$$
이다. [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\cos\theta = a$, $\sin\theta = b$인 실수 $\theta$가 있다. $\det Q = 1$이므로 [[cross-product|외적]]의 (6)과 (1)에 의해
$$
\begin{aligned}
Qw &= Qu \times Qv \\
&= a(u \times v) + b(u \times w)
\end{aligned}
$$
이고, [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (4)에 의해 $u \times w = -v$이므로 $Qw = -bv + aw$이다. 곧 $Q$는 $u, v, w$를 축과 각으로 정한 회전의 (3)의 세 벡터로 보내고, 그 (3)의 거꾸로인 부분에 의해 $Q = \operatorname{Rot}(u, \theta)$이다.

(1)과 이것을 합하면 뒤의 말의 한쪽이 나오고, 다른 쪽은 그 항목의 (4)이다.

**(3)** $x \in \mathbb{R}^3$이라 하고 $\alpha = \langle u, x \rangle$, $y = x - \alpha u$로 두면 $\langle u, y \rangle = 0$이다. 그 항목의 (2)에 의해 $Qx = \alpha u + (\cos\theta)y + (\sin\theta)(u \times y)$이므로
$$
\begin{aligned}
Qx - x &= (\cos\theta - 1)y \\
&\quad + (\sin\theta)(u \times y)
\end{aligned}
$$
이다. 외적의 (3), (4)에 의해 $\langle y, u \times y \rangle = 0$이고 $\lVert u \times y \rVert = \lVert y \rVert$이므로 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해
$$
\begin{aligned}
&\lVert Qx - x \rVert^2 \\
&= \bigl((\cos\theta - 1)^2 + (\sin\theta)^2\bigr)\lVert y \rVert^2 \\
&= 2(1 - \cos\theta)\lVert y \rVert^2
\end{aligned}
$$
이다. $Q \ne I_3$이므로 그 항목의 (5)의 (iii)에 의해 $\theta \notin 2\pi\mathbb{Z}$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\cos\theta \ne 1$이다. 따라서 $Qx = x$인 것은 정확히 $y = 0$, 곧 $x = \alpha u$일 때이다. $u \ne 0$이므로 이 집합은 $u$ 하나가 생성하는 1차원 부분공간이다([[linear-independence|일차독립과 일차종속]]의 (I4)와 [[dimension-of-subspace|부분공간의 차원]]의 (4)). $\lVert \alpha u \rVert = |\alpha|$이므로 그 가운데 단위벡터는 $u$와 $-u$이다.

**(4)** (i)이나 (ii)가 성립하면 두 회전이 같다는 것은 축과 각으로 정한 회전의 (5)의 (iii)과 (ii)이다. (ii)의 경우를 적으면 $\operatorname{Rot}(-u, \theta') = \operatorname{Rot}(u, -\theta')$이고 $-\theta' - \theta \in 2\pi\mathbb{Z}$이다.

거꾸로 두 회전이 같다고 하고 그것을 $Q$라 하자. $Q$는 $u'$을 고정하므로 (3)에 의해 $u' = u$이거나 $u' = -u$이다. $u' = u$이면 그 항목의 (5)의 (iii)에 의해 $\theta' - \theta \in 2\pi\mathbb{Z}$이다. $u' = -u$이면 $\operatorname{Rot}(u, -\theta') = \operatorname{Rot}(-u, \theta') = \operatorname{Rot}(u, \theta)$이므로 $-\theta' - \theta \in 2\pi\mathbb{Z}$이고, 부호를 바꾸어 $\theta' + \theta \in 2\pi\mathbb{Z}$이다.

**(5)** (1), (2)에 의해 $Q = \operatorname{Rot}(u_0, \theta_0)$인 단위벡터 $u_0$과 실수 $\theta_0$이 있고, 축과 각으로 정한 회전의 (4)에 의해 $\operatorname{tr} Q = 1 + 2\cos\theta_0$이다. $-1 \le \cos\theta_0 \le 1$이므로 $-1 \le \operatorname{tr} Q \le 3$이고, $\theta_Q = \arccos(\cos\theta_0)$이 정해진다. [[inverse-cosine|아크코사인]]의 (2)에 의해 $0 \le \theta_Q \le \pi$이고 $\cos\theta_Q = \cos\theta_0$이다. 같은 항목의 (4)의 (ii)를 $a = \cos\theta_0$, $b = \sin\theta_0$에 쓴다. $0 \le b$이면 $\sin\theta_Q = \sin\theta_0$이므로 $Q = \operatorname{Rot}(u_0, \theta_Q)$이다. $b < 0$이면 $\cos(-\theta_Q) = \cos\theta_0$이고 $\sin(-\theta_Q) = \sin\theta_0$이므로 $Q = \operatorname{Rot}(u_0, -\theta_Q) = \operatorname{Rot}(-u_0, \theta_Q)$이다.

$0 \le \theta \le \pi$이고 $Q = \operatorname{Rot}(u, \theta)$이면 $\cos\theta = \tfrac{1}{2}(\operatorname{tr} Q - 1)$이고 $\theta = \arccos(\cos\theta) = \theta_Q$이다.

(i) $\theta_Q = 0$이면 $Q = \operatorname{Rot}(u, 0) = I_3$이다. $Q = I_3$이면 $\operatorname{tr} Q = 3$이고 $\theta_Q = \arccos 1 = 0$이다. 모든 $u$에서 $\operatorname{Rot}(u, 0) = I_3$이다.

(ii) $\operatorname{Rot}(u, \theta_Q) = \operatorname{Rot}(u', \theta_Q) = Q$라 하자. (i)에 의해 $Q \ne I_3$이므로 (4)를 쓸 수 있다. $u' = -u$이면 $2\theta_Q \in 2\pi\mathbb{Z}$여야 하는데 $0 < 2\theta_Q < 2\pi$이므로 그럴 수 없다. 따라서 $u' = u$이다.

(iii) $\theta_Q = \pi$이면 (i)에 의해 $Q \ne I_3$이고, 축과 각으로 정한 회전의 (5)의 (ii)에 의해 $Q - Q^T = 2(\sin\pi)K_u$는 영행렬이다. 거꾸로 $Q \ne I_3$이고 $Q^T = Q$라 하고 $Q = \operatorname{Rot}(u, \theta_Q)$라 하면 $2(\sin\theta_Q)K_u$가 영행렬이다. $K_u v = u \times v = w \ne 0$이므로 $K_u$는 영행렬이 아니고 $\sin\theta_Q = 0$이다. 아크코사인의 (1)의 (ii)에 의해 $\theta_Q$는 $0$이거나 $\pi$인데 (i)에 의해 $0$이 아니다. $\theta_Q = \pi$일 때 $Q = \operatorname{Rot}(u, \pi)$인 $u$가 하나 있고, (4)에 의해 $u' = -u$도 $\pi + \pi \in 2\pi\mathbb{Z}$라 그런 단위벡터이며 다른 것은 없다.
:::

## 예시와 반례

:::example[두 직각 회전의 합성의 축과 각]
$Q = \operatorname{Rot}(e_1, \pi/2)\operatorname{Rot}(e_3, \pi/2)$라 하자. 축과 각으로 정한 회전의 (7)에 의해
$$
\begin{aligned}
Q &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix} \\
&\quad \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & -1 \\ 1 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
이다. $\operatorname{tr} Q = 0$이므로 [[inverse-cosine|아크코사인]]의 (3)과 $\cos(\pi/3) = \tfrac{1}{2}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2))에 의해 $\theta_Q = \arccos(-\tfrac{1}{2}) = \pi - \pi/3 = 2\pi/3$이다. $Qx = x$는 $-x_2 = x_1$, $-x_3 = x_2$, $x_1 = x_3$이므로 고정되는 단위벡터는 $c = (\sqrt{3})^{-1}$에 대하여 $(c, -c, c)$와 $(-c, c, -c)$이다. 둘 가운데 어느 쪽이 축인지는 $Q - Q^T = 2(\sin\theta_Q)K_u$로 정한다. $(3, 2)$ 성분을 비교하면 $0 - (-1) = \sqrt{3}\,u_1$이고($\sin(2\pi/3) = \sin(\pi/3) = \tfrac{\sqrt{3}}{2}$), 따라서 $u_1 = c$이고 $u = (c, -c, c)$이다. 곧 서로 직교하는 두 축 둘레의 직각 회전을 이어 하면 정육면체의 대각선 방향을 축으로 하는 $2\pi/3$ 회전이다.
:::

:::counterexample[평면의 직각 회전]
$n = 2$일 때
$$
R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
은 $R^TR = I_2$이고 $\det R = 1$이다. $Rx = x$이면 $-x_2 = x_1$이고 $x_1 = x_2$이므로 $x = 0$이다. 곧 $R$이 고정하는 단위벡터는 없다. (1)의 증명을 $2 \times 2$ 행렬에 쓰면 $(-1)^3$ 자리에 $(-1)^2 = 1$이 놓여 $\det(R - I_2) = \det(R - I_2)$라는 말만 남는다.
:::

:::counterexample[행렬식이 $-1$인 $-I_3$]
$-I_3$은 직교행렬이고 $\det(-I_3) = (-1)^3 = -1$이다. $-x = x$이면 $x = 0$이므로 $-I_3$이 고정하는 단위벡터는 없고, 행렬식이 $1$이 아니므로 어떤 $\operatorname{Rot}(u, \theta)$와도 같지 않다. (1)에서 가정 $\det Q = 1$을 뺄 수 없다.
:::

## 역사와 맥락

공간의 모든 회전이 어떤 축 둘레의 회전이라는 것은 오일러가 1776년에 보인 것입니다(출처 Krishnaswami–Sachdev 의 3절).

## 확인 질문

:::check[두 회전 $Q$, $Q'$의 대각합이 같으면 $Q' = PQP^{-1}$인 회전 $P$가 있는가?]
있다. (5)에 의해 $\theta_Q = \theta_{Q'}$이고, 이 각을 $\theta$라 하면 $Q = \operatorname{Rot}(u, \theta)$, $Q' = \operatorname{Rot}(u', \theta)$인 단위벡터 $u$, $u'$이 있다. 축과 각으로 정한 회전의 (3)으로 $u$와 $u'$에서 각각 시작하는 양의 방향 정규직교 기저를 하나씩 잡으면, [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (7)에 의해 앞의 것을 뒤의 것으로 보내는 직교행렬 $P$가 있고 $\det P = 1$, $Pu = u'$이다. 축과 각으로 정한 회전의 (6)에 의해 $PQP^{-1} = \operatorname{Rot}(Pu, \theta) = Q'$이다. 거꾸로 $Q' = PQP^{-1}$이면 [[trace-of-product|곱의 대각합]]의 (3)에 의해 대각합이 같다.
:::

:::check[행렬식이 $-1$인 $3 \times 3$ 직교행렬은 어떤 모양인가?]
$-\operatorname{Rot}(u, \theta)$ 꼴이다. $S$가 직교행렬이고 $\det S = -1$이면 $-S$는 직교행렬이고 $\det(-S) = (-1)^3 \det S = 1$이므로 (2)에 의해 $-S = \operatorname{Rot}(u, \theta)$이다. 따라서 $S = -\operatorname{Rot}(u, \theta)$이고 $Su = -u$이다. 곧 이런 행렬은 어떤 단위벡터를 반대쪽으로 뒤집는다. $u$와 직교하는 $x$는 $-(\cos\theta)x - (\sin\theta)(u \times x)$로 가는데, 이것은 $\operatorname{Rot}(u, \theta + \pi)x$와 같다. 그래서 $S$는 축 $u$ 둘레의 회전 다음에 $u$ 방향만 뒤집은 것이다.
:::
