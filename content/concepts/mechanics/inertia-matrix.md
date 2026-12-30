---
title: 관성행렬
title_en: Inertia Matrix
aliases: [관성 텐서, 관성모멘트, 주관성모멘트, inertia matrix, inertia tensor, moment of inertia, principal moments of inertia]
kind: definition
field: mechanics
msc: ["70E15", "70E17"]
level: undergrad
summary: 질량을 가진 유한 개의 점이 원점 둘레로 도는 데 얼마나 버티는지를 3 × 3 대칭행렬 하나로 적는다. 이 행렬의 이차형식이 축마다의 관성모멘트이고, 고윳값 셋은 어느 둘의 합도 나머지 하나 이상이며, 이 부등식을 만족하는 세 수는 모두 나타난다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, finite-sum-of-vectors, square-root-exists, standard-basis, subspace, linear-combination-and-span, matrix, matrix-vector-product, matrix-product, transpose, diagonalizable, eigenvalue-and-eigenvector, standard-inner-product, norm-in-inner-product-space, orthonormal-basis, orthogonal-matrix, self-adjoint-map, spectral-theorem, quadratic-form, positive-definite-matrix, sylvester-law-of-inertia, cross-product, rotation-about-an-axis, angular-velocity]
sources:
  - ref: brauner-analytical-mechanics
    loc: "7.2.1 소절 Kinetic Energy and Tensor of Inertia, 식 (7.13)–(7.15), Example 7.3 과 그 뒤의 문단, pp.127–128"
    checked: original
    note: "출처는 밀도에 대한 적분으로 관성 텐서를 정의하고, 준정부호라는 것과 주관성모멘트, 주축을 설명한다. 이 항목은 질점 유한 개의 합으로 정의하며, 양의 정부호가 될 조건을 직선으로 적는다. 출처는 물체가 세 방향 모두로 크기를 가지면 양의 정부호라고 적는데, 원점을 지나는 한 직선에 모두 있지만 않으면 한 평면에 있는 질점들도 양의 정부호이다."
  - ref: rosu-classical-mechanics
    loc: "3.4절, pp.36–37; 3.5절 Principal axes of inertia, pp.38–39"
    checked: original
    note: "출처는 각운동량을 관성 텐서와 각속도의 곱으로 적고, 관성 텐서를 대각화하는 좌표축을 주축이라 한다. (1)의 첫째 식의 양변이 각속도가 v 일 때의 각운동량이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. $\times$는 [[cross-product|외적]]이고, $K_a$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 $K_a x = a \times x$인 $3 \times 3$ 행렬이다.

**질점계.** $r$이 자연수이고 $1 \le i \le r$마다 실수 $m_i > 0$과 $x_i \in \mathbb{R}^3$이 정해져 있을 때, 이것을 **질점계** $(m_i, x_i)_{1 \le i \le r}$라 한다. 운동은 생각하지 않고 한 순간의 질량과 자리만 적은 것이다. $m_i$는 $i$번째 질점의 질량이고 $x_i$는 자리이다. 두 질점의 자리가 같아도 된다.

**관성행렬.** 질점계 $(m_i, x_i)$의 (원점에 관한) **관성행렬**(inertia matrix)은
$$
\mathsf{I} = -\sum_{i=1}^{r} m_i K_{x_i}K_{x_i}
$$
이다. $x_i = (\xi_i, \eta_i, \zeta_i)$로 쓰면
$$
\begin{aligned}
&\mathsf{I} = \sum_{i=1}^{r} m_i \\
&\cdot \begin{pmatrix} \eta_i^2 + \zeta_i^2 & -\xi_i\eta_i & -\xi_i\zeta_i \\ -\xi_i\eta_i & \xi_i^2 + \zeta_i^2 & -\eta_i\zeta_i \\ -\xi_i\zeta_i & -\eta_i\zeta_i & \xi_i^2 + \eta_i^2 \end{pmatrix}
\end{aligned}
$$
이다. $a$가 단위벡터일 때 $\langle \mathsf{I}a, a \rangle$를 원점을 지나고 $a$ 방향인 직선에 관한 **관성모멘트**(moment of inertia)라 한다. $\mathsf{I}$는 단위행렬과 다른 글자이고, 관성행렬은 대칭행렬의 [[sylvester-law-of-inertia|관성지수]]와 다른 말이다.

다음이 성립한다.

1. (값과 이차형식) 모든 $v \in \mathbb{R}^3$에서
   $$
   \begin{aligned}
   \mathsf{I}v &= \sum_{i=1}^{r} m_i\, x_i \times (v \times x_i) \\
   &= \sum_{i=1}^{r} m_i\bigl(\lVert x_i \rVert^2 v \\
   &\qquad\qquad - \langle x_i, v \rangle x_i\bigr), \\
   \langle \mathsf{I}v, v \rangle &= \sum_{i=1}^{r} m_i\lVert v \times x_i \rVert^2
   \end{aligned}
   $$
   이다. $a$가 단위벡터이면 $\langle \mathsf{I}a, a \rangle = \sum_i m_i h_i^2$이고, $h_i = \lVert x_i - \langle x_i, a \rangle a \rVert$는 $x_i$에서 원점을 지나고 $a$ 방향인 직선까지의 거리이다.
2. (부호) $\mathsf{I}$는 [[self-adjoint-map|대칭행렬]]이고 [[positive-definite-matrix|양의 준정부호]]이다. $\mathsf{I}$가 양의 정부호가 아닌 것은 정확히 모든 $x_i$를 포함하는 원점을 지나는 직선이 있을 때이다.
3. (주축과 주관성모멘트) $\mathbb{R}^3$의 [[orthonormal-basis|정규직교 기저]] $a_1, a_2, a_3$과 실수 $I_1, I_2, I_3$이 있어 $\mathsf{I}a_j = I_ja_j$ ($j = 1, 2, 3$)이다. 이런 기저의 방향을 **주축**(principal axis), 수 $I_1$, $I_2$, $I_3$을 **주관성모멘트**(principal moment of inertia)라 한다. $\{j, k, l\} = \{1, 2, 3\}$이면
   $$
   \begin{aligned}
   &I_j + I_k - I_l \\
   &\quad = 2\sum_{i=1}^{r} m_i\langle x_i, a_l \rangle^2 \ge 0
   \end{aligned}
   $$
   이다. $I_j + I_k = I_l$인 것은 정확히 모든 $x_i$가 원점을 지나고 $a_l$과 직교하는 평면에 있을 때이다.
4. (거꾸로) $I_1$, $I_2$, $I_3$이 $0$ 이상인 실수이고 $I_1 + I_2 \ge I_3$, $I_2 + I_3 \ge I_1$, $I_3 + I_1 \ge I_2$이면, 관성행렬이 $\operatorname{diag}(I_1, I_2, I_3)$이고 $\sum_i m_ix_i = 0$인 질점계 $(m_i, x_i)$가 있다.
5. (돌려 놓은 질점계) $Q$가 $3 \times 3$ [[orthogonal-matrix|직교행렬]]이면 질점계 $(m_i, Qx_i)$의 관성행렬은 $Q\,\mathsf{I}\,Q^T$이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product and let $K_a$ be the matrix with $K_ax = a \times x$. A **system of point masses** $(m_i, x_i)$, $1 \le i \le r$, consists of real numbers $m_i > 0$ and points $x_i \in \mathbb{R}^3$ (masses and positions at one instant, without motion), where $r$ is a natural number; positions may coincide. Its **inertia matrix** (about the origin) is $\mathsf{I} = -\sum_i m_iK_{x_i}K_{x_i}$, with the entries displayed above. For a unit vector $a$ the number $\langle \mathsf{I}a, a\rangle$ is the **moment of inertia** about the line through the origin in the direction $a$. The letter $\mathsf{I}$ does not denote the identity matrix, and the inertia matrix is unrelated to the indices of inertia of a symmetric matrix. (1) For all $v$ one has $\mathsf{I}v = \sum_i m_i\,x_i \times (v \times x_i) = \sum_i m_i(\lVert x_i\rVert^2v - \langle x_i, v\rangle x_i)$ and $\langle \mathsf{I}v, v\rangle = \sum_i m_i\lVert v \times x_i\rVert^2$. For a unit vector $a$, $\langle \mathsf{I}a, a\rangle = \sum_i m_ih_i^2$, where $h_i = \lVert x_i - \langle x_i, a\rangle a\rVert$ is the distance from $x_i$ to that line. (2) $\mathsf{I}$ is symmetric and positive semidefinite; it fails to be positive definite exactly when some line through the origin contains all $x_i$. (3) There are an orthonormal basis $a_1, a_2, a_3$ and real numbers $I_1, I_2, I_3$ with $\mathsf{I}a_j = I_ja_j$. The directions of such a basis are **principal axes** and the numbers are the **principal moments of inertia**. If $\{j, k, l\} = \{1, 2, 3\}$, then $I_j + I_k - I_l = 2\sum_i m_i\langle x_i, a_l\rangle^2 \ge 0$, and $I_j + I_k = I_l$ exactly when all $x_i$ lie in the plane through the origin orthogonal to $a_l$. (4) Conversely, if $I_1, I_2, I_3$ are nonnegative and each of them is at most the sum of the other two, then some system of point masses with $\sum_i m_ix_i = 0$ has inertia matrix $\operatorname{diag}(I_1, I_2, I_3)$. (5) If $Q$ is an orthogonal $3 \times 3$ matrix, then the system $(m_i, Qx_i)$ has inertia matrix $Q\,\mathsf{I}\,Q^T$.
:::

## 직관

질점들이 서로의 거리를 지킨 채 원점 둘레로 돌고 있고 [[angular-velocity|각속도]]가 $v$라 합시다. $i$번째 질점의 속도는 $v \times x_i$이므로 운동에너지는 $\tfrac{1}{2}\sum m_i\lVert v \times x_i \rVert^2 = \tfrac{1}{2}\langle \mathsf{I}v, v \rangle$입니다. 질점이 아무리 많아도 에너지를 구하는 데 필요한 것은 행렬 하나뿐입니다. 직선 운동에서 질량이 하던 일을 회전에서는 관성행렬이 합니다.

질량은 수 하나이지만 회전에서는 방향마다 버티는 정도가 다릅니다. 긴 막대를 가운데를 잡고 막대를 축으로 돌리기는 쉽고 막대와 직교하는 축으로 돌리기는 어렵습니다. $\langle \mathsf{I}a, a \rangle$가 축 $a$에 대해 버티는 정도이고, 축에서 먼 질점일수록 거리의 제곱만큼 크게 기여합니다.

$\mathsf{I}v$는 일반적으로 $v$와 방향이 다릅니다. 둘이 나란한 방향이 주축입니다. 대칭행렬이므로 서로 직교하는 주축 셋을 늘 찾을 수 있습니다. 세 주관성모멘트는 아무 수나 될 수 없습니다. 각 주관성모멘트는 나머지 두 축 방향의 좌표의 제곱을 더한 것이라, 둘을 더하면 나머지 하나보다 작아질 수 없습니다.

## 증명

:::idea
(1)은 $K_xK_xv$의 식이다. (3)은 주축 방향의 좌표로 써서 세 수를 $s_2 + s_3$, $s_3 + s_1$, $s_1 + s_2$ 꼴로 나타내는 것이다. $s_l$은 $l$번째 좌표의 제곱을 질량으로 무게를 주어 더한 것이다. (4)는 이 식을 거꾸로 풀어 $s_1$, $s_2$, $s_3$을 정하고 좌표축 위에 질점을 놓는다.
:::

:::hint
$\langle x \times (v \times x), v \rangle = \langle v \times x, v \times x \rangle$이다.
:::

:::proof
**성분과 (1)** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (i), (iii)에 의해
$$
\begin{aligned}
-K_xK_xv &= -x \times (x \times v) \\
&= x \times (v \times x), \\
-K_xK_xv &= \lVert x \rVert^2v - \langle x, v \rangle x
\end{aligned}
$$
이다. $m_i$를 곱해 더하면 $\mathsf{I}v$의 두 식이고, 둘째 식에 $v = e_1, e_2, e_3$을 넣으면 정의에 적은 성분이 나온다. [[cross-product|외적]]의 (2)에 의해 $\langle x \times y, z \rangle = \langle z \times x, y \rangle$이므로 $y = v \times x$, $z = v$로 두면
$$
\langle x \times (v \times x), v \rangle = \lVert v \times x \rVert^2
$$
이고, 이차형식의 식이 나온다. $a$가 단위벡터이면 외적의 (4)에 의해 $\lVert a \times x_i \rVert^2 = \lVert x_i \rVert^2 - \langle x_i, a \rangle^2$이고, 이것은 $\lVert x_i - \langle x_i, a \rangle a \rVert^2$을 전개한 것과 같다. 실수 $s$에 대하여 $\lVert x_i - sa \rVert^2 = h_i^2 + (s - \langle x_i, a \rangle)^2$이므로 $h_i$는 그 직선까지의 거리이다.

**(2)** 성분을 보면 대칭이고, (1)에 의해 $\langle \mathsf{I}v, v \rangle \ge 0$이다. 양의 정부호가 아니라는 것은 $v \ne 0$이고 $\langle \mathsf{I}v, v \rangle = 0$인 $v$가 있다는 말이다. $m_i > 0$이므로 이것은 어떤 $v \ne 0$에 대하여 모든 $i$에서 $v \times x_i = 0$이라는 것과 같고, 외적의 (5)에 의해 모든 $x_i$가 $v$의 실수배라는 것과 같다.

**(3)** 기저와 수가 있다는 것은 [[spectral-theorem|실스펙트럼 정리]]의 (3)이다. $s_l = \sum_i m_i\langle x_i, a_l \rangle^2$이라 하자. (1)과 $\lVert x_i \rVert^2 = \sum_{l=1}^{3} \langle x_i, a_l \rangle^2$에 의해, $\{j, k, l\} = \{1, 2, 3\}$이면
$$
\begin{aligned}
I_j &= \langle \mathsf{I}a_j, a_j \rangle \\
&= \sum_{i=1}^{r} m_i\bigl(\lVert x_i \rVert^2 - \langle x_i, a_j \rangle^2\bigr) \\
&= s_k + s_l
\end{aligned}
$$
이다. 따라서 $I_j + I_k - I_l = (s_k + s_l) + (s_j + s_l) - (s_j + s_k) = 2s_l \ge 0$이다. $m_i > 0$이므로 $s_l = 0$인 것은 정확히 모든 $i$에서 $\langle x_i, a_l \rangle = 0$일 때이다.

**(4)** $\{j, k, l\} = \{1, 2, 3\}$일 때 $s_l = \tfrac{1}{2}(I_j + I_k - I_l)$로 두면 가정에 의해 $s_l \ge 0$이고 $s_k + s_l = \tfrac{1}{2}(I_j + I_l - I_k) + \tfrac{1}{2}(I_j + I_k - I_l) = I_j$이다. $l = 1, 2, 3$마다 두 점 $\sqrt{s_l}\,e_l$과 $-\sqrt{s_l}\,e_l$에 질량이 $\tfrac{1}{2}$인 질점을 하나씩 놓아 질점 여섯 개를 만든다. 질량과 자리의 곱의 합은 $0$이다. 각 질점의 자리는 $0$이 아닌 좌표가 많아야 하나이므로 $\mathsf{I}$의 대각선 밖의 성분은 $0$이고, $(j, j)$ 성분은 나머지 두 좌표의 제곱에 질량을 곱한 것의 합 $s_k + s_l = I_j$이다.

**(5)** $\mathsf{I}'$을 $(m_i, Qx_i)$의 관성행렬이라 하자. $Q$는 내적과 노름을 보존하고 $\langle Qx_i, v \rangle = \langle x_i, Q^Tv \rangle$이므로 (1)에 의해
$$
\begin{aligned}
\mathsf{I}'v &= \sum_{i=1}^{r} m_i\bigl(\lVert x_i \rVert^2v \\
&\qquad\qquad - \langle x_i, Q^Tv \rangle Qx_i\bigr) \\
&= Q\sum_{i=1}^{r} m_i\bigl(\lVert x_i \rVert^2Q^Tv \\
&\qquad\qquad - \langle x_i, Q^Tv \rangle x_i\bigr) \\
&= Q\,\mathsf{I}\,Q^Tv
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[아령]
질량이 $m$인 질점 둘을 $\ell e_3$과 $-\ell e_3$에 놓으면($\ell > 0$)
$$
\mathsf{I} = 2m\ell^2\operatorname{diag}(1, 1, 0)
$$
입니다. $e_3$ 축에 관한 관성모멘트는 $0$이고, 양의 정부호가 아닙니다. 두 질점이 원점을 지나는 한 직선에 있기 때문입니다. $I_1$과 $I_2$가 같으므로 $e_3$과 직교하는 방향은 모두 주축입니다.
:::

:::example[평면에 놓인 네 질점]
질량이 $1$인 질점을 $e_1$, $-e_1$, $2e_2$, $-2e_2$에 놓으면 $s_1 = 2$, $s_2 = 8$, $s_3 = 0$이고 $\mathsf{I} = \operatorname{diag}(8, 2, 10)$입니다. 모두 $e_3$과 직교하는 평면에 있으므로 $I_1 + I_2 = I_3$입니다.
:::

:::counterexample[관성행렬이 될 수 없는 양의 정부호 행렬]
$\operatorname{diag}(1, 1, 3)$은 양의 정부호 대칭행렬이지만 $1 + 1 < 3$이므로 (3)에 의해 어떤 질점계의 관성행렬도 아닙니다. 양의 정부호라는 것만으로는 부족합니다.
:::

## 확인 질문

:::check[질점이 하나뿐인 질점계의 주관성모멘트는 무엇인가?]
질량이 $m$이고 자리가 $x \ne 0$이면 $x$ 방향의 주관성모멘트는 $0$이고 $x$와 직교하는 방향에서는 $m\lVert x \rVert^2$입니다. 따라서 $0$, $m\lVert x \rVert^2$, $m\lVert x \rVert^2$입니다. $x = 0$이면 셋 다 $0$입니다.
:::

:::check[세 주관성모멘트가 모두 같으면 $\mathsf{I}$는 어떤 행렬인가?]
세 수가 모두 $\kappa$이면 $\mathsf{I}a_j = \kappa a_j$가 기저의 모든 벡터에서 성립하므로 모든 $v$에서 $\mathsf{I}v = \kappa v$입니다. 곧 $\mathsf{I} = \operatorname{diag}(\kappa, \kappa, \kappa)$입니다. 이때는 모든 방향이 주축입니다.
:::
