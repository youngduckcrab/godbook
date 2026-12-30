---
title: 평행축 정리와 주축
title_en: Parallel Axis Theorem and Principal Axes
aliases: [평행축 정리, 슈타이너 정리, 대칭축과 주축, parallel axis theorem, Steiner's theorem, symmetry axes and principal axes]
kind: theorem
field: mechanics
msc: ["70E15", "70E17"]
level: undergrad
summary: 관성행렬을 재는 기준점을 옮기면 어떻게 바뀌는지를 질량중심에 관한 관성행렬로 적는다. 평행한 축 가운데 질량중심을 지나는 축의 관성모멘트가 가장 작다. 또 질점계를 자신으로 옮기는 회전이 있으면 그 축이 주축이 됨을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, finite-sum-of-vectors, injective-surjective-bijective, standard-basis, subspace, subspace-intersection-and-sum, linear-independence, linear-combination-and-span, basis, dimension, dimension-of-subspace, matrix, matrix-vector-product, matrix-product, transpose, eigenvalue-and-eigenvector, standard-inner-product, norm-in-inner-product-space, orthonormal-basis, orthogonal-vectors, orthogonal-complement, orthogonal-matrix, self-adjoint-map, invariant-subspaces-of-self-adjoint-map, spectral-theorem, quadratic-form, positive-definite-matrix, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, cross-product, rotation-about-an-axis, momentum-and-center-of-mass, inertia-matrix]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.2.1 소절 Kinetic Energy and Tensor of Inertia, 식 (7.16)–(7.18)과 Example 7.4, 7.5, pp.128–130"
    checked: original
    note: "출처는 밀도에 대한 적분에서 일차항이 질량중심의 정의에 의해 사라진다는 것으로 식 (7.17)을 얻고, 축에 관한 식 (7.18)을 평행축(슈타이너) 정리라 한다. 이 항목은 질점 유한 개의 합으로 같은 계산을 한다. 대칭이 주축을 정한다는 것은 출처에서 공과 원기둥의 예로 설명되어 있고, 이 항목은 (4), (5)에서 질점계를 자신으로 옮기는 회전에 대하여 진술하고 증명한다. Example 7.5는 고른 막대에 수직인 축을 가운데에서 끝으로 옮길 때의 관성모멘트를 견주고, 예시 '막대 위의 두 질점'은 막대를 양 끝의 질점 둘로 바꾼 같은 발상이다."
  - ref: rosu-classical-mechanics
    loc: "3.6절 The theorem of parallel axes, 식 (34)–(38)과 뒤의 예, pp.40–41"
    checked: original
    note: "출처는 질점의 합으로 평행축 정리를 유도하고, 꼭짓점에 대해 구해 둔 속이 찬 정육면체의 관성 텐서에서 질량중심에 대한 것을 얻는 예를 든다. 예시 '정육면체의 꼭짓점'은 여덟 꼭짓점에 놓은 질점이므로 수가 다르다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $(m_i, x_i)_{1 \le i \le r}$는 [[inertia-matrix|관성행렬]]의 질점계이고($m_i > 0$), 그 항목의 관성모멘트, 주축, 주관성모멘트를 쓴다. $\times$는 [[cross-product|외적]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\pi\mathbb{Z}$와 $2\pi\mathbb{Z}$는 $\pi$와 $2\pi$의 정수배 전체의 집합이다.

**질량중심과 기준점.** $m = \sum_{i=1}^{r} m_i$이고
$$
c = \frac{1}{m}\sum_{i=1}^{r} m_ix_i
$$
는 [[momentum-and-center-of-mass|운동량과 질량중심]]의 질량중심이다. $b \in \mathbb{R}^3$에 대하여 질점계 $(m_i, x_i - b)$의 관성행렬을 **$b$에 관한 관성행렬**이라 하고 $\mathsf{I}_b$로 쓴다. 단위벡터 $a$에 대하여 $\langle \mathsf{I}_ba, a \rangle$를 직선 $\{b + sa : s \in \mathbb{R}\}$에 관한 관성모멘트라 한다. $\mathsf{I}_b$의 주축을 $b$를 지나는 주축이라 한다.

1. (기준점 옮기기) $d = c - b$라 하면 모든 $v \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   \mathsf{I}_bv &= \mathsf{I}_cv \\
   &\quad + m\bigl(\lVert d \rVert^2v - \langle d, v \rangle d\bigr)
   \end{aligned}
   $$
   이다.
2. (**평행축 정리**, parallel axis theorem) $a$가 단위벡터이면
   $$
   \begin{aligned}
   \langle \mathsf{I}_ba, a \rangle &= \langle \mathsf{I}_ca, a \rangle + mh^2, \\
   h &= \lVert a \times (c - b) \rVert
   \end{aligned}
   $$
   이고, $h$는 $c$에서 직선 $\{b + sa : s \in \mathbb{R}\}$까지의 거리이다. 따라서 방향이 $a$인 직선들 가운데 관성모멘트가 가장 작은 것은 $c$를 지나는 직선 하나뿐이다.
3. (주축 위의 기준점) $a_1, a_2, a_3$이 $\mathsf{I}_ca_j = I_ja_j$인 [[orthonormal-basis|정규직교 기저]]이고 어떤 실수 $h$에 대하여 $b = c + ha_3$이면
   $$
   \begin{aligned}
   \mathsf{I}_ba_1 &= (I_1 + mh^2)a_1, \\
   \mathsf{I}_ba_2 &= (I_2 + mh^2)a_2, \\
   \mathsf{I}_ba_3 &= I_3a_3
   \end{aligned}
   $$
   이다.

$3 \times 3$ [[orthogonal-matrix|직교행렬]] $Q$가 이 질점계의 **대칭**이라는 것은, 모든 $i$에서 $m_{\sigma(i)} = m_i$이고 $x_{\sigma(i)} = Qx_i$인 [[injective-surjective-bijective|전단사]] $\sigma : \{1, \dots, r\} \to \{1, \dots, r\}$이 있다는 뜻이다. $\mathsf{I} = \mathsf{I}_0$은 원점에 관한 관성행렬이다.

4. (대칭과 주축) $Q$가 질점계의 대칭이면 $Qc = c$이고 $Q\,\mathsf{I} = \mathsf{I}\,Q$이다. $u$가 단위벡터이고 $Q = \operatorname{Rot}(u, \theta)$가 대칭이라 하자.
   - (i) $\theta \notin 2\pi\mathbb{Z}$이면 $\mathsf{I}u = I'u$인 실수 $I'$이 있다. 곧 $u$ 방향은 주축이다.
   - (ii) $\theta \notin \pi\mathbb{Z}$이면 $\langle v, u \rangle = 0$인 모든 $v$에서 $\mathsf{I}v = I''v$인 실수 $I''$이 있다. 곧 $u$와 직교하는 두 주관성모멘트는 같다.
5. (두 축의 대칭) $u$, $u'$이 일차독립인 단위벡터이고 $\theta, \theta' \notin \pi\mathbb{Z}$이며 $\operatorname{Rot}(u, \theta)$와 $\operatorname{Rot}(u', \theta')$이 모두 질점계의 대칭이면, 모든 $v \in \mathbb{R}^3$에서 $\mathsf{I}v = \kappa v$인 실수 $\kappa \ge 0$이 있다. 곧 모든 방향이 주축이다.
:::

:::english
Let $(m_i, x_i)$, $1 \le i \le r$, be a system of point masses in $\mathbb{R}^3$ with total mass $m = \sum_i m_i$, and let $c = \frac{1}{m}\sum_i m_ix_i$ be its center of mass. For $b \in \mathbb{R}^3$ let $\mathsf{I}_b$, the inertia matrix **about $b$**, be the inertia matrix of $(m_i, x_i - b)$; for a unit vector $a$ call $\langle \mathsf{I}_ba, a\rangle$ the moment of inertia about the line $\{b + sa : s \in \mathbb{R}\}$, and call the principal axes of $\mathsf{I}_b$ the principal axes through $b$. (1) With $d = c - b$ one has $\mathsf{I}_bv = \mathsf{I}_cv + m(\lVert d\rVert^2v - \langle d, v\rangle d)$ for all $v$. (2) (**Parallel axis theorem**) For a unit vector $a$, $\langle \mathsf{I}_ba, a\rangle = \langle \mathsf{I}_ca, a\rangle + mh^2$ with $h = \lVert a \times (c - b)\rVert$, the distance from $c$ to the line. Hence among the lines with direction $a$ the one through $c$, and only that one, has the smallest moment of inertia. (3) If $a_1, a_2, a_3$ is an orthonormal basis with $\mathsf{I}_ca_j = I_ja_j$ and $b = c + ha_3$ for a real $h$, then $\mathsf{I}_ba_j = (I_j + mh^2)a_j$ for $j = 1, 2$ and $\mathsf{I}_ba_3 = I_3a_3$. An orthogonal matrix $Q$ is a **symmetry** of the system if there is a bijection $\sigma$ of $\{1, \dots, r\}$ with $m_{\sigma(i)} = m_i$ and $x_{\sigma(i)} = Qx_i$ for all $i$. Let $\mathsf{I} = \mathsf{I}_0$. (4) If $Q$ is a symmetry, then $Qc = c$ and $Q\,\mathsf{I} = \mathsf{I}\,Q$. Suppose that $u$ is a unit vector and $Q = \operatorname{Rot}(u, \theta)$ is a symmetry. (i) If $\theta \notin 2\pi\mathbb{Z}$, then $\mathsf{I}u = I'u$ for some real $I'$, so the direction of $u$ is a principal axis. (ii) If $\theta \notin \pi\mathbb{Z}$, then there is a real $I''$ with $\mathsf{I}v = I''v$ for all $v$ orthogonal to $u$, so the two principal moments orthogonal to $u$ are equal. (5) If $u, u'$ are linearly independent unit vectors, $\theta, \theta' \notin \pi\mathbb{Z}$, and both $\operatorname{Rot}(u, \theta)$ and $\operatorname{Rot}(u', \theta')$ are symmetries, then there is a real $\kappa \ge 0$ with $\mathsf{I}v = \kappa v$ for all $v$, so every direction is a principal axis.
:::

## 직관

막대의 한끝을 잡고 휘두르는 것은 가운데를 잡고 돌리는 것보다 힘듭니다. 끝을 축으로 돌리면 막대는 두 가지 일을 함께 합니다. 질량중심이 축 둘레로 원을 그리고, 막대는 질량중심 둘레로 돕니다. (2)는 이 두 몫이 그대로 더해진다고 말합니다. $\langle \mathsf{I}_ca, a \rangle$가 질량중심 둘레로 도는 몫이고, $mh^2$은 질량 전부가 질량중심에 모였다고 보았을 때의 몫입니다. 뒤의 몫은 $0$ 이상이므로 방향을 그대로 두고 축을 질량중심에 가까이 옮길수록 돌리기 쉽습니다.

(3)은 팽이처럼 대칭축 위의 한 점을 고정하고 도는 물체에 쓸모가 있습니다. 기준점을 질량중심에서 시작해 한 주축을 따라 옮기면 세 주축의 방향은 바뀌지 않고, 옮긴 방향과 직교하는 두 주관성모멘트만 똑같이 커집니다.

주축을 찾으려고 늘 고윳값을 계산할 필요는 없습니다. 한 바퀴의 배수가 아닌 각만큼 돌렸을 때 물체가 자신과 겹치는 축이 있으면 그 축이 주축입니다. 직각이나 $120°$처럼 반 바퀴의 배수가 아닌 각에서 겹치면, 그 축과 직교하는 방향은 모두 같은 자격을 갖습니다.

## 증명

:::idea
(1)과 (2)는 $x_i - b = (x_i - c) + d$로 나누어 전개하는 것이다. $\sum_i m_i(x_i - c) = 0$이므로 섞인 항이 사라진다. (4)는 대칭인 회전 $Q$가 관성행렬과 교환한다는 것에서 나온다. $\mathsf{I}u$도 $Q$로 움직이지 않으므로 $u$의 실수배이다.
:::

:::hint
$\theta \notin \pi\mathbb{Z}$이면 $u$와 직교하는 단위벡터 $v$에 대하여 $v$와 $\operatorname{Rot}(u, \theta)v$는 일차독립이다.
:::

:::proof
**(1)** $z_i = x_i - c$라 하면 [[momentum-and-center-of-mass|운동량과 질량중심]]의 (3)의 (i)에 의해 $\sum_i m_iz_i = 0$이고 $x_i - b = z_i + d$이다. [[inertia-matrix|관성행렬]]의 (1)에 의해
$$
\begin{aligned}
\mathsf{I}_bv &= \sum_{i=1}^{r} m_i\bigl(\lVert z_i + d \rVert^2v \\
&\qquad - \langle z_i + d, v \rangle(z_i + d)\bigr)
\end{aligned}
$$
이다. 전개하면 $z_i$에 대해 일차인 항은
$$
\begin{aligned}
&\sum_{i=1}^{r} m_i\bigl(2\langle z_i, d \rangle v - \langle z_i, v \rangle d \\
&\qquad - \langle d, v \rangle z_i\bigr)
\end{aligned}
$$
이고, 각 항은 $\sum_i m_iz_i = 0$과의 내적이나 그 실수배이므로 합은 $0$이다. $z_i$에 대해 이차인 항의 합은 $\mathsf{I}_cv$이고, $z_i$가 없는 항의 합은 $m(\lVert d \rVert^2v - \langle d, v \rangle d)$이다.

**(2)** (1)에 $v = a$를 넣고 $a$와의 내적을 구하면 더해지는 항은 $m(\lVert d \rVert^2 - \langle d, a \rangle^2)$이고, [[cross-product|외적]]의 (4)에 의해 $m\lVert a \times d \rVert^2$이다. 실수 $s$에 대하여
$$
\begin{aligned}
\lVert c - (b + sa) \rVert^2 &= \lVert d - sa \rVert^2 \\
&= h^2 + (s - \langle d, a \rangle)^2
\end{aligned}
$$
이므로 $h$는 $c$에서 그 직선까지의 거리이다. $h = 0$인 것은 정확히 직선이 $c$를 지날 때이고, $m > 0$이므로 그때만 관성모멘트가 가장 작은 값 $\langle \mathsf{I}_ca, a \rangle$가 된다. 방향이 $a$이고 $c$를 지나는 직선은 하나뿐이다.

**(3)** $d = c - b = -ha_3$이므로 $\lVert d \rVert^2v - \langle d, v \rangle d = h^2(v - \langle a_3, v \rangle a_3)$이다. 이것은 $v = a_1$, $a_2$이면 $h^2v$이고 $v = a_3$이면 $0$이다.

**(4)** $\sigma$가 전단사이므로 번호를 바꾸어 더하면
$$
\begin{aligned}
Q\sum_{i=1}^{r} m_ix_i &= \sum_{i=1}^{r} m_{\sigma(i)}x_{\sigma(i)} \\
&= \sum_{i=1}^{r} m_ix_i
\end{aligned}
$$
이고 $m$으로 나누면 $Qc = c$이다. 같은 까닭으로 질점계 $(m_i, Qx_i)$의 관성행렬은 $\mathsf{I}$이고, 관성행렬의 (5)에 의해 그것은 $Q\,\mathsf{I}\,Q^T$이다. 따라서 $Q\,\mathsf{I}\,Q^T = \mathsf{I}$이고 오른쪽에 $Q$를 곱하면 $Q\,\mathsf{I} = \mathsf{I}\,Q$이다.

(i) $u$와 직교하는 단위벡터 $v$를 하나 잡고 $w = u \times v$라 하면 $u, v, w$는 정규직교 기저이고 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (3)의 식이 성립한다. $\theta \notin 2\pi\mathbb{Z}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $\cos\theta \ne 1$이다. $z = \alpha u + \beta v + \gamma w$이고 $Qz = z$이면
$$
\begin{aligned}
(\cos\theta - 1)\beta - (\sin\theta)\gamma &= 0, \\
(\sin\theta)\beta + (\cos\theta - 1)\gamma &= 0
\end{aligned}
$$
이다. 첫째 식에 $\cos\theta - 1$을, 둘째 식에 $\sin\theta$를 곱해 더하면 $\bigl((\cos\theta - 1)^2 + (\sin\theta)^2\bigr)\beta = 0$이므로 $\beta = 0$이고, 비슷하게 $\gamma = 0$이다. 곧 $Qz = z$인 $z$는 $u$의 실수배이다. $Q\,\mathsf{I}u = \mathsf{I}\,Qu = \mathsf{I}u$이므로 $\mathsf{I}u$는 $u$의 실수배이다.

(ii) $\theta \notin \pi\mathbb{Z}$이면 $\theta \notin 2\pi\mathbb{Z}$이므로 (i)에 의해 $u$는 $\mathsf{I}$의 고유벡터이다. $E = \{v \in \mathbb{R}^3 : \langle v, u \rangle = 0\}$이라 하자. $\mathsf{I}$가 대칭행렬이므로 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (5)에 의해 $v \in E$이면 $\mathsf{I}v \in E$이고, $\mathsf{I}$를 $E$로 제한한 사상은 차원이 $2$인 내적공간 $E$의 자기수반사상이다. [[spectral-theorem|실스펙트럼 정리]]의 (1)에 의해 $\mathsf{I}v = I''v$인 단위벡터 $v \in E$와 실수 $I''$이 있다. 축과 각으로 정한 회전의 (3)에 의해 $Qv = (\cos\theta)v + (\sin\theta)(u \times v) \in E$이고 $\mathsf{I}\,Qv = Q\,\mathsf{I}v = I''Qv$이다. $\theta \notin \pi\mathbb{Z}$이면 삼각함수의 주기성의 (5)에 의해 $\sin\theta \ne 0$이므로 $v$와 $Qv$는 일차독립이고 $E$의 기저이다. 따라서 $E$의 모든 벡터에서 $\mathsf{I}$는 $I''$배이다.

**(5)** (4)의 (ii)에 의해 $u$와 직교하는 모든 벡터에서 $\mathsf{I}$가 $\kappa$배이고 $u'$과 직교하는 모든 벡터에서 $\kappa'$배인 실수 $\kappa$, $\kappa'$이 있다. $u, u'$이 일차독립이므로 $n = u \times u' \ne 0$이고 $n$은 둘 모두와 직교한다. $\mathsf{I}n = \kappa n = \kappa'n$이므로 $\kappa = \kappa'$이다. $\{x \in \mathbb{R}^3 : \mathsf{I}x = \kappa x\}$는 부분공간이고 두 평면 $\{v : \langle v, u \rangle = 0\}$과 $\{v : \langle v, u' \rangle = 0\}$을 포함한다. 두 평면은 서로 다르므로 이 부분공간의 차원은 $2$보다 크고, 따라서 $\mathbb{R}^3$ 전체이다([[dimension-of-subspace|부분공간의 차원]]의 (3)). $\mathsf{I}$가 양의 준정부호이므로 $\kappa \ge 0$이다.
:::

## 예시와 반례

:::example[정육면체의 꼭짓점]
질량이 $1$인 질점을 여덟 점 $(\pm 1, \pm 1, \pm 1)$에 하나씩 놓읍시다. 질량중심은 원점입니다. $\operatorname{Rot}(e_3, \pi/2)$와 $\operatorname{Rot}(e_1, \pi/2)$는 이 질점계의 대칭이므로 (5)에 의해 $\mathsf{I}_cv = \kappa v$이고, $(1, 1)$ 성분을 구하면 $\kappa = 8(1 + 1) = 16$입니다. 어느 방향의 축을 잡아도 관성모멘트가 같습니다.

기준점을 꼭짓점 $b = (1, 1, 1)$로 옮깁시다. $d = -(1, 1, 1)$이고 $m = 8$이므로 (1)에 의해
$$
\begin{aligned}
\mathsf{I}_bv &= 16v + 8(3v - \langle d, v \rangle d) \\
&= 40v - 8\langle d, v \rangle d
\end{aligned}
$$
입니다. $b$를 지나는 대각선 방향에서는 $40 - 24 = 16$이고 그와 직교하는 방향에서는 $40$입니다. (3)에서 $a_3 = \tfrac{1}{\sqrt{3}}(1, 1, 1)$, $h = \sqrt{3}$으로 두어도 $16 + 8 \cdot 3 = 40$을 얻습니다.
:::

:::example[막대 위의 두 질점]
질량이 $m_0$인 질점 둘을 $0$과 $\ell e_1$에 놓으면($\ell > 0$) $c = \tfrac{\ell}{2}e_1$이고 전체 질량은 $2m_0$입니다. $e_3$ 방향의 축에 관한 관성모멘트는 $c$를 지날 때 $2m_0(\ell/2)^2 = m_0\ell^2/2$이고 원점을 지날 때 $m_0\ell^2$입니다. 차이는 $2m_0(\ell/2)^2 = m_0\ell^2/2$이고 (2)와 맞습니다.
:::

:::counterexample[반 바퀴 돌려 겹치는 것만으로는 부족하다]
질량이 $1$인 질점을 $e_1$, $-e_1$, $2e_2$, $-2e_2$에 놓으면 $\operatorname{Rot}(e_3, \pi)$는 대칭입니다. (4)의 (i)에 의해 $e_3$ 방향은 주축입니다. 하지만 $\mathsf{I} = \operatorname{diag}(8, 2, 10)$이어서 $e_3$과 직교하는 두 주관성모멘트는 $8$과 $2$로 다릅니다. (ii)에는 $\theta \notin \pi\mathbb{Z}$라는 가정이 필요합니다.
:::

## 확인 질문

:::check[질점계가 원점을 지나는 평면에 대한 거울 대칭을 가지면 무엇을 알 수 있는가?]
그 평면과 직교하는 단위벡터를 $u$라 하면 $Q$는 $Qu = -u$이고 평면의 벡터를 고정하는 직교행렬입니다. (4)의 앞부분에 의해 $Q\,\mathsf{I}u = \mathsf{I}\,Qu = -\mathsf{I}u$이고, $Qz = -z$인 $z$는 $u$의 실수배뿐이므로 $u$ 방향은 주축입니다.
:::

:::check[기준점 $b$와 $b'$이 $a$ 방향의 한 직선 위에 있으면 $\langle \mathsf{I}_ba, a \rangle$와 $\langle \mathsf{I}_{b'}a, a \rangle$는 같은가?]
같습니다. (2)의 $h$는 $c$에서 그 직선까지의 거리이므로 직선 위에서 기준점을 어떻게 잡아도 같습니다. 그래서 직선에 관한 관성모멘트라는 말을 쓸 수 있습니다. $\mathsf{I}_b$와 $\mathsf{I}_{b'}$은 서로 다른 행렬일 수 있습니다.
:::
