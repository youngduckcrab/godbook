---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[행렬식이 6인 세 그람 행렬]
$i = 1, 2, 3$에 대하여 $\mathfrak{L}_i$는 다음 $A_i$를 [[gram-matrix-of-a-lattice|그람 행렬]]로 갖는 $\mathbb{R}^2$의 격자이다.
$$
\begin{gathered}
A_1 = \begin{pmatrix} 7 & 1 \\ 1 & 1 \end{pmatrix}, \quad
A_2 = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}, \\
A_3 = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}
\end{gathered}
$$

1. 세 격자 가운데 서로 등거리 동치인 것은 어느 것인가?
2. $\mathfrak{L}_1$과 $\mathfrak{L}_2$에는 서로 직교하는 두 벡터로 된 $\mathbb{Z}$-기저가 있음을 보여라.
3. $\lVert x \rVert^2 = 5$인 $x \in \mathfrak{L}_2$는 몇 개인가?
:::

:::solution
**1.** 이차형식 $q_{A_2}$를 다시 쓰면
$$
\begin{aligned}
q_{A_2}(x) &= 5x_1^2 + 4x_1x_2 + 2x_2^2 \\
&= 2(x_1 + x_2)^2 + 3x_1^2
\end{aligned}
$$
이다. $Q = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$으로 두면 $\det Q = -1$이므로 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (8)에 의해 $Q \in GL_2(\mathbb{Z})$이고, 곱해 보면 $Q^T A_3 Q = A_2$이다. 따라서 $A_2$와 $A_3$은 정수 동치이고, 격자의 그람 행렬의 (4)의 (ii)에 의해 $\mathfrak{L}_2$와 $\mathfrak{L}_3$은 등거리 동치이다.

$q_{A_1}(0, 1) = 1$이다. 한편 정수 $x_1$, $x_2$에서 $q_{A_3}(x) = 2x_1^2 + 3x_2^2$은 $x_2 \ne 0$이면 $3$ 이상이고, $x_2 = 0$이고 $x_1 \ne 0$이면 $2$ 이상이며, $x = 0$이면 $0$이다. 어느 경우에도 $1$이 아니다. 격자의 그람 행렬의 (2)에 의해 정수 동치인 두 행렬의 이차형식은 정수점에서 갖는 값 전체의 집합이 같으므로 $A_1$은 $A_3$과 정수 동치가 아니다. 따라서 $\mathfrak{L}_1$은 $\mathfrak{L}_3$과 등거리 동치가 아니고, 등거리 동치는 동치관계이므로 $\mathfrak{L}_2$와도 등거리 동치가 아니다. 등거리 동치인 것은 $\mathfrak{L}_2$와 $\mathfrak{L}_3$뿐이다.

**2.** $\mathfrak{L}_2$는 1에 의해 $A_3$과 정수 동치인 그람 행렬을 가진다. 격자의 그람 행렬의 (2)에 의해 $A_3$ 자신이 $\mathfrak{L}_2$의 어떤 $\mathbb{Z}$-기저에 관한 그람 행렬이다. 대각성분이 아닌 성분이 $0$이므로 그 $\mathbb{Z}$-기저의 두 벡터는 직교한다.

$q_{A_1}(x) = 7x_1^2 + 2x_1x_2 + x_2^2 = (x_1 + x_2)^2 + 6x_1^2$이고, 같은 $Q$로 $Q^T \begin{pmatrix} 1 & 0 \\ 0 & 6 \end{pmatrix} Q = A_1$이다. 따라서 $\begin{pmatrix} 1 & 0 \\ 0 & 6 \end{pmatrix}$이 $\mathfrak{L}_1$의 어떤 $\mathbb{Z}$-기저에 관한 그람 행렬이고, 그 두 벡터는 직교한다.

**3.** 2의 $\mathbb{Z}$-기저로 쓰면 격자의 그람 행렬의 (1)에 의해 $2m_1^2 + 3m_2^2 = 5$인 정수의 순서쌍 $(m_1, m_2)$의 개수를 세면 된다. $3m_2^2 \le 5$이므로 $m_2^2$은 $0$이나 $1$이다. $m_2 = 0$이면 $2m_1^2 = 5$인 정수가 없고, $m_2^2 = 1$이면 $m_1^2 = 1$이다. 따라서 $(\pm 1, \pm 1)$의 $4$개이다.
:::

:::exercise[ℝ⁴의 평면 위에 놓인 정수점]
$v_1 = (1, 2, 0, 1)$, $v_2 = (3, 0, 2, 1)$이고 $W = \operatorname{span}(v_1, v_2) \subseteq \mathbb{R}^4$이며 $M = \mathbb{Z}^4 \cap W$라 하자.

1. $M$이 $W$의 격자임을 보이고, $M$의 $\mathbb{Z}$-기저와 $\operatorname{covol}_W(M)$을 구하라.
2. $M$에서 $\operatorname{span}_{\mathbb{Z}}(v_1, v_2)$의 지표를 구하라.
3. 1의 $\mathbb{Z}$-기저를 앞부분으로 하는 $\mathbb{Z}^4$의 $\mathbb{Z}$-기저를 하나 구하라.
:::

:::solution
**1.** $v_1$과 $v_2$는 한쪽이 다른 쪽의 실수배가 아니므로 $W$의 기저이고, $\mathbb{Z}^4$의 원소이다. [[lattice-in-a-subspace|부분공간의 격자]]의 (5)에 의해 $M$은 $W$의 격자이다.

$x = sv_1 + tv_2$($s, t \in \mathbb{R}$)라 하면
$$
x = (s + 3t,\ 2s,\ 2t,\ s + t)
$$
이다. $x \in \mathbb{Z}^4$이면 $2t$와 $s + t$가 정수이고 $s - t = (s + t) - 2t$도 정수이다. $g_1 = v_1$, $g_2 = \frac{1}{2}(v_1 + v_2) = (2, 1, 1, 1)$로 두면
$$
x = (s - t)g_1 + 2t\,g_2
$$
이므로 $x$는 $g_1$, $g_2$의 정수 계수 일차결합이다. $g_1$과 $g_2$는 $M$의 원소이고 일차독립이므로 $M$의 $\mathbb{Z}$-기저이다. $\lVert g_1 \rVert^2 = 6$, $\langle g_1, g_2 \rangle = 5$, $\lVert g_2 \rVert^2 = 7$이므로
$$
\operatorname{covol}_W(M) = \sqrt{6 \cdot 7 - 5^2} = \sqrt{17}
$$
이다.

**2.** $H = \operatorname{span}_{\mathbb{Z}}(v_1, v_2)$는 부분공간의 격자의 (1)의 (ii)에 의해 $W$의 격자이고 $v_1, v_2$는 그 $\mathbb{Z}$-기저이다. $\lVert v_1 \rVert^2 = 6$, $\langle v_1, v_2 \rangle = 4$, $\lVert v_2 \rVert^2 = 14$이므로 $\operatorname{covol}_W(H) = \sqrt{84 - 16} = 2\sqrt{17}$이다. 부분공간의 격자의 (4)에 의해 지표는 $2$이다.

**3.** 네 벡터 $g_1$, $g_2$, $e_1$, $e_2$를 열로 하는 행렬은
$$
\begin{pmatrix} 1 & 2 & 1 & 0 \\ 2 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \end{pmatrix}
$$
이고 행렬식은 $-1$이다. [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (iii)에 의해 이 열들은 여부피가 $1$인 격자의 $\mathbb{Z}$-기저이다. 이 격자는 $\mathbb{Z}^4$의 부분군이고 $\mathbb{Z}^4$의 여부피도 $1$이므로, 같은 항목의 (2)의 (ii)에 의해 $\mathbb{Z}^4$과 같다. 따라서 $g_1, g_2, e_1, e_2$는 $\mathbb{Z}^4$의 $\mathbb{Z}$-기저이다.
:::

:::exercise[평면 격자의 쌍대 격자와 직각 회전]
$\mathfrak{L}$은 $\mathbb{R}^2$의 격자이고 $V = \operatorname{covol}(\mathfrak{L})$이다. $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$으로 둔다.

1. $\mathfrak{L}^{*} = V^{-1}\,T_J(\mathfrak{L})$임을 보여라.
2. $\mathfrak{L}^{*}$와 $\mathfrak{L}$이 등거리 동치인 것은 정확히 $V = 1$일 때임을 보여라.
3. 여부피가 $1$이지만 자신의 쌍대 격자와 등거리 동치가 아닌 $\mathbb{R}^3$의 격자를 찾아라.
:::

:::solution
**1.** $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1 = (p, q)$, $b_2 = (r, s)$를 잡는다. $b_2$를 $-b_2$로 바꾸어도 $\mathbb{Z}$-기저이므로 $ps - qr = V > 0$이라 해도 된다. $T_J$는 $(x_1, x_2)$를 $(-x_2, x_1)$로 보내므로
$$
\begin{aligned}
c_1 &= -V^{-1}T_J(b_2) = V^{-1}(s, -r), \\
c_2 &= V^{-1}T_J(b_1) = V^{-1}(-q, p)
\end{aligned}
$$
로 두고 내적을 계산하면
$$
\begin{aligned}
\langle b_1, c_1 \rangle &= V^{-1}(ps - qr) = 1, \\
\langle b_2, c_1 \rangle &= V^{-1}(rs - sr) = 0, \\
\langle b_1, c_2 \rangle &= V^{-1}(-pq + qp) = 0, \\
\langle b_2, c_2 \rangle &= V^{-1}(-rq + sp) = 1
\end{aligned}
$$
이다. [[dual-lattice|쌍대 격자]]의 (1)의 (i)과 (ii)에 의해 $c_1, c_2$는 $b_1, b_2$의 내적에 관한 쌍대 기저이고 $\mathfrak{L}^{*}$의 $\mathbb{Z}$-기저이다. 한편 [[lattice-in-rn|ℝⁿ 의 격자]]의 (4)에 의해 $V^{-1}T_J(b_1)$, $V^{-1}T_J(b_2)$는 $V^{-1}T_J(\mathfrak{L})$의 $\mathbb{Z}$-기저이다. 이 두 벡터는 $c_2$와 $-c_1$이므로 정수 계수 일차결합 전체의 집합은 $c_1, c_2$의 것과 같다. 따라서 $\mathfrak{L}^{*} = V^{-1}T_J(\mathfrak{L})$이다.

**2.** $J^T J = I_2$이므로 $J$는 직교행렬이다. $V = 1$이면 1에 의해 $\mathfrak{L}^{*} = T_J(\mathfrak{L})$이고, [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (4)의 (iii)에 의해 두 격자는 등거리 동치이다. 거꾸로 두 격자가 등거리 동치이면 같은 항목의 (4)의 (v)에 의해 여부피가 같다. 쌍대 격자의 (2)에 의해 $\operatorname{covol}(\mathfrak{L}^{*}) = V^{-1}$이므로 $V^{-1} = V$이고, $V > 0$이므로 $V = 1$이다.

**3.** $\frac{1}{4}e_1, 2e_2, 2e_3$이 정하는 격자를 $\mathfrak{L}$이라 하자. [[lattice-examples|격자의 예]]의 (2)의 (i)에 의해 여부피는 $\frac{1}{4} \cdot 2 \cdot 2 = 1$이고, $0$이 아닌 원소의 노름의 최솟값은 $\frac{1}{4}$이다. $\mathfrak{L}^{*}$는 $4e_1, \frac{1}{2}e_2, \frac{1}{2}e_3$이 정하고 $0$이 아닌 원소의 노름의 최솟값은 $\frac{1}{2}$이다. 격자의 그람 행렬의 (4)의 (v)에 의해 등거리 동치인 두 격자에서는 노름의 제곱이 $\frac{1}{16}$인 원소의 개수가 같아야 하는데, $\mathfrak{L}$에는 있고 $\mathfrak{L}^{*}$에는 없다. 따라서 둘은 등거리 동치가 아니다.
:::

:::exercise[근 격자를 초평면으로 썰기]
$n \ge 2$이고 $a$는 $\mathbb{Z}^n$의 원시 벡터이다. $a^\perp = \{x \in \mathbb{R}^n : \langle x, a \rangle = 0\}$으로 두고, [[root-lattices-a-and-d|근 격자]] $\mathfrak{L}(\mathrm{D}_n)$을 $a^\perp$로 자른다.

1. $a$의 성분이 모두 홀수이면 $\frac{1}{2}a$가, 그렇지 않으면 $a$가 $\mathfrak{L}(\mathrm{D}_n)^{*}$의 원시 벡터임을 보여라.
2. $a^\perp$에서의 $\mathfrak{L}(\mathrm{D}_n) \cap a^\perp$의 여부피와, $a^\perp$에 들지 않는 $\mathfrak{L}(\mathrm{D}_n)$의 원소와 $a^\perp$의 거리의 최솟값을 구하라.
3. $n = 3$일 때 $a = (1, 1, 1)$과 $a = (1, 1, 2)$에서 2의 두 값을 구하라. $a = (1, 1, 1)$일 때 단면은 어떤 격자인가?
:::

:::solution
**1.** 근 격자의 (4)에 의해 $s = \frac{1}{2}(e_1 + \cdots + e_n)$으로 두면 $\mathfrak{L}(\mathrm{D}_n)^{*} = \mathbb{Z}^n \cup (s + \mathbb{Z}^n)$이다. $w \in s + \mathbb{Z}^n$인 것은 정확히 $2w$의 성분이 모두 홀수일 때이다.

*성분이 모두 홀수일 때.* $\frac{1}{2}a \in s + \mathbb{Z}^n$이다. $\frac{1}{2}a = mw$인 자연수 $m$과 $w \in \mathfrak{L}(\mathrm{D}_n)^{*}$가 있다고 하자. $w \in \mathbb{Z}^n$이면 $a = 2mw$의 성분이 모두 짝수가 되어 모순이다. $w \in s + \mathbb{Z}^n$이면 $a = m(2w)$이고 $2w \in \mathbb{Z}^n$이므로, $a$가 $\mathbb{Z}^n$의 원시 벡터라는 가정에서 $m = 1$이다.

*짝수인 성분이 있을 때.* $a \in \mathbb{Z}^n \subseteq \mathfrak{L}(\mathrm{D}_n)^{*}$이다. $a = mw$인 자연수 $m$과 $w \in \mathfrak{L}(\mathrm{D}_n)^{*}$가 있다고 하자. $w \in \mathbb{Z}^n$이면 가정에서 $m = 1$이다. $w \in s + \mathbb{Z}^n$이라 하자. $2a = m(2w)$이고 $2w$의 성분은 모두 홀수이므로 $m$은 짝수이다. $m = 2m'$으로 쓰면 $a = m'(2w)$이고 $2w \in \mathbb{Z}^n$이므로 $m' = 1$이다. 그러면 $a = 2w$의 성분이 모두 홀수가 되어 모순이다. 따라서 이 경우는 없고 $m = 1$이다.

**2.** 1의 원시 벡터를 $w$라 하면 $w^\perp = a^\perp$이다. 근 격자의 (2)에 의해 $\operatorname{covol}(\mathfrak{L}(\mathrm{D}_n)) = 2$이다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (3)의 (ii)에 의해 단면의 여부피는 $2\lVert w \rVert$이고, (3)의 (iii)과 (2)의 (ii)에 의해 거리의 최솟값은 $\frac{1}{\lVert w \rVert}$이다.

| $a$의 성분 | 단면의 여부피 | 거리의 최솟값 |
|---|---|---|
| 모두 홀수 | $\lVert a \rVert$ | $2/\lVert a \rVert$ |
| 짝수가 있다 | $2\lVert a \rVert$ | $1/\lVert a \rVert$ |

**3.** $a = (1, 1, 1)$이면 여부피는 $\sqrt{3}$, 거리는 $\frac{2}{\sqrt{3}}$이다. $a = (1, 1, 2)$이면 $\lVert a \rVert = \sqrt{6}$이고 짝수인 성분이 있으므로 여부피는 $2\sqrt{6}$, 거리는 $\frac{1}{\sqrt{6}}$이다.

$a = (1, 1, 1)$일 때 단면은 성분의 합이 $0$인 $\mathfrak{L}(\mathrm{D}_3)$의 원소 전체이다. 합이 $0$이면 짝수이므로 이것은 합이 $0$인 $\mathbb{Z}^3$의 원소 전체, 곧 $\mathfrak{L}(\mathrm{A}_2)$이다. 근 격자의 (2)가 주는 여부피 $\sqrt{3}$과 맞는다.
:::

:::exercise[정수점을 대각선 방향으로 내려다보기]
$n$은 자연수이고 $H_n = \{x \in \mathbb{R}^{n+1} : x_1 + \cdots + x_{n+1} = 0\}$이며, $P$는 $\mathbb{R}^{n+1}$에서 $H_n$으로의 직교사영이다. $M = P(\mathbb{Z}^{n+1})$로 두자.

1. $M$이 $H_n$의 격자이고 $\operatorname{covol}_{H_n}(M) = \frac{1}{\sqrt{n + 1}}$임을 보여라.
2. $\mathfrak{L}(\mathrm{A}_n) \subseteq M$이고 $[M : \mathfrak{L}(\mathrm{A}_n)] = n + 1$임을 보여라.
3. $0$이 아닌 $y \in M$의 $\lVert y \rVert^2$의 최솟값과, 그 값을 갖는 원소의 개수를 구하라.
:::

:::solution
$u = e_1 + \cdots + e_{n+1}$로 두면 $H_n = \operatorname{span}(u)^\perp$이다. $\lVert u \rVert^2 = n + 1$이므로 [[orthogonal-projection|직교사영]]의 (3)과 [[orthogonal-complement|직교 여공간]]의 (6)에 의해, $x \in \mathbb{R}^{n+1}$의 성분의 합을 $\sigma$라 할 때
$$
P(x) = x - \frac{\sigma}{n + 1}u
$$
이다.

**1.** $u$는 성분이 모두 $1$이므로 $\mathbb{Z}^{n+1}$의 원시 벡터이다. [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (3)의 (i)에 의해 $\mathbb{Z}^{n+1} \cap \operatorname{span}(u) = \{mu : m \in \mathbb{Z}\}$이고, 이 격자의 여부피는 $\lVert u \rVert = \sqrt{n + 1}$이다. $\mathbb{Z}^{n+1}$의 여부피가 $1$이므로 [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (1)에 의해 $M$은 $H_n$의 격자이고 여부피는 $\frac{1}{\sqrt{n + 1}}$이다.

**2.** $x \in \mathfrak{L}(\mathrm{A}_n)$이면 $x \in \mathbb{Z}^{n+1} \cap H_n$이므로 $x = P(x) \in M$이다. [[root-lattices-a-and-d|근 격자]]의 (1)과 (2)에 의해 $\mathfrak{L}(\mathrm{A}_n)$은 여부피가 $\sqrt{n + 1}$인 $H_n$의 격자이다. [[lattice-in-a-subspace|부분공간의 격자]]의 (4)에 의해 지표는 $\sqrt{n + 1}$을 $\frac{1}{\sqrt{n + 1}}$로 나눈 $n + 1$이다.

**3.** $x \in \mathbb{Z}^{n+1}$이고 성분의 합이 $\sigma$이면 직교사영의 (5)에 의해
$$
\lVert P(x) \rVert^2 = \lVert x \rVert^2 - \frac{\sigma^2}{n + 1}
$$
이다. $P(u) = 0$이므로 $x$에 $u$의 정수배를 더해도 $P(x)$는 그대로이고 $\sigma$는 $n + 1$의 배수만큼 바뀐다. 따라서 $M$의 모든 원소는 $0 \le \sigma \le n$인 $x \in \mathbb{Z}^{n+1}$의 $P(x)$이다. 이런 $x$는 하나뿐이다. $P(x) = P(x')$이면 $x - x'$은 $\operatorname{span}(u)$의 정수점이므로 $u$의 정수배이고, 두 합이 모두 $0$ 이상 $n$ 이하이면 $x = x'$이기 때문이다.

- $\sigma = 0$이면 $P(x) = x \in \mathfrak{L}(\mathrm{A}_n)$이고, $x \ne 0$이면 근 격자의 (3)에 의해 $\lVert P(x) \rVert^2 \ge 2$이다.
- $1 \le \sigma \le n$이라 하자. 정수 $t$에서 $t^2 \ge t$이고 등호는 $t$가 $0$이나 $1$일 때만 성립하므로 $\lVert x \rVert^2 \ge \sigma$이다. 따라서
  $$
  \begin{aligned}
  \lVert P(x) \rVert^2 &\ge \sigma - \frac{\sigma^2}{n + 1} \\
  &= \frac{\sigma(n + 1 - \sigma)}{n + 1} \\
  &\ge \frac{n}{n + 1}
  \end{aligned}
  $$
  이다. 마지막 부등식은 $\sigma(n + 1 - \sigma) - n = (\sigma - 1)(n - \sigma) \ge 0$에서 나온다.

$\frac{n}{n + 1} < 2$이므로 최솟값은 $\frac{n}{n + 1}$이다. 등호가 성립하는 것은 정확히 $\sigma$가 $1$이나 $n$이고 $x$의 성분이 모두 $0$이나 $1$일 때이다. $\sigma = 1$이면 $x = e_i$이고, $\sigma = n$이면 $x = u - e_i$이며 $P(u - e_i) = -P(e_i)$이다. $n \ge 2$이면 $1 \ne n$이므로 이 $2(n + 1)$개의 $x$는 서로 다르고, 최솟값을 갖는 원소는 $2(n + 1)$개이다. $n = 1$이면 두 경우가 겹쳐 $x$는 $e_1$, $e_2$뿐이고 원소는 $2$개이다.
:::

:::exercise[벡터 하나와 그 직교 여공간]
$\mathfrak{L}$은 $\mathbb{R}^n$의 정수 격자이고 $v \in \mathfrak{L}$은 $0$이 아니다. $d = \lVert v \rVert^2$으로 두고, $v^\perp = \{x \in \mathbb{R}^n : \langle x, v \rangle = 0\}$으로 쓴다. $\{\langle x, v \rangle : x \in \mathfrak{L}\}$은 $d$를 원소로 갖는 $\mathbb{Z}$의 부분군이므로, 자연수 $g$가 있어 이 집합은 $g$의 배수 전체의 집합이다.

1. $\mathfrak{L} \cap v^\perp$는 $v^\perp$의 격자이고,
   $$
   \begin{aligned}
   N = \{mv + y :\ &m \in \mathbb{Z}, \\
   &y \in \mathfrak{L} \cap v^\perp\}
   \end{aligned}
   $$
   는 $\mathfrak{L}$에서 지표가 $\frac{d}{g}$인 부분군임을 보여라.
2. $\mathfrak{L}$이 유니모듈러 격자이고 $v$가 원시 벡터이면 그 지표는 $d$임을 보여라.
3. $\mathfrak{L} = \mathfrak{L}(\mathrm{D}_4)$, $v = (1, 1, 1, 1)$일 때 지표와 $\mathfrak{L} \cap v^\perp$의 여부피를 구하라.
:::

:::solution
**1.** $x \in \mathfrak{L}$이면 $x' = dx - \langle x, v \rangle v$는 정수 계수로 쓴 $\mathfrak{L}$의 원소이고, $\langle x', v \rangle = d\langle x, v \rangle - \langle x, v \rangle d = 0$이다. $x$를 $dx - \langle x, v \rangle v$로 보내는 선형사상은 [[orthogonal-projection|직교사영]]의 (3)과 [[orthogonal-complement|직교 여공간]]의 (6)에 의해 $v^\perp$로의 직교사영의 $d$배이고 그 상은 $v^\perp$이다. $\mathfrak{L}$의 $\mathbb{Z}$-기저는 $\mathbb{R}^n$의 기저이므로 그 상은 $v^\perp$를 생성하고, 그 가운데에서 $v^\perp$의 기저를 고를 수 있다. 따라서 $v^\perp$는 $\mathfrak{L}$의 원소로 생성되고, [[lattice-in-a-subspace|부분공간의 격자]]의 (5)에 의해 $\mathfrak{L} \cap v^\perp$는 $v^\perp$의 격자이다.

$d = \langle v, v \rangle$이므로 $g$는 $d$를 나눈다. $e = \frac{d}{g}$로 두고, $x \in \mathfrak{L}$을 정수 $\frac{1}{g}\langle x, v \rangle$의 $e$를 법으로 하는 동치류로 보내는 함수를 $\varphi : \mathfrak{L} \to \mathbb{Z}_e$라 하자. $\varphi$는 덧셈군의 준동형이고, $\frac{1}{g}\langle x, v \rangle$가 모든 정수를 값으로 가지므로 전사이다.

$\varphi$의 핵이 $N$임을 보인다. $x = mv + y \in N$이면 $\langle x, v \rangle = md$이고 $\frac{1}{g}\langle x, v \rangle = me$이므로 $x$는 핵에 든다. 거꾸로 $x$가 핵에 들면 $\langle x, v \rangle = gme = md$인 정수 $m$이 있다. 그러면 $\langle x - mv, v \rangle = 0$이므로 $y = x - mv \in \mathfrak{L} \cap v^\perp$이고 $x = mv + y \in N$이다.

[[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\mathfrak{L}/N$은 $\mathbb{Z}_e$와 동형이고 원소가 $e$개이다. 곧 $[\mathfrak{L} : N] = \frac{d}{g}$이다.

**2.** [[integral-and-unimodular-lattices|정수 격자와 유니모듈러 격자]]의 (2)의 (ii)에 의해 $\mathfrak{L}^{*} = \mathfrak{L}$이므로 $v$는 $\mathfrak{L}^{*}$의 원시 벡터이다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (3)의 (iii)에 의해 $\{\langle x, v \rangle : x \in \mathfrak{L}\} = \mathbb{Z}$이므로 $g = 1$이고 지표는 $d$이다.

**3.** $\langle x, v \rangle = x_1 + x_2 + x_3 + x_4$는 $\mathfrak{L}(\mathrm{D}_4)$에서 언제나 짝수이고 $e_1 + e_2$에서 $2$이므로 $g = 2$이다. $d = 4$이므로 지표는 $2$이다.

[[root-lattices-a-and-d|근 격자]]의 (2)에 의해 $\operatorname{covol}(\mathfrak{L}(\mathrm{D}_4)) = 2$이므로 $\operatorname{covol}(N) = 4$이다. $N$은 $\{mv : m \in \mathbb{Z}\}$와 $\mathfrak{L} \cap v^\perp$의 직교합이므로 정수 격자와 유니모듈러 격자의 (4)의 (i)에 의해 $4 = \lVert v \rVert \cdot \operatorname{covol}_{v^\perp}(\mathfrak{L} \cap v^\perp)$이고, $\lVert v \rVert = 2$이므로 구하는 여부피는 $2$이다.
:::

:::exercise[더 키울 수 없는 정수 격자]
$\mathfrak{L}$은 $\mathbb{R}^n$의 정수 격자이다.

1. $\mathfrak{M}$이 $\mathfrak{L}$을 포함하는 $\mathbb{R}^n$의 정수 격자이면 $[\mathfrak{M} : \mathfrak{L}]^2$은 $\operatorname{covol}(\mathfrak{L})^2$을 나누고 $\mathfrak{M} \subseteq \mathfrak{L}^{*}$임을 보여라.
2. $\operatorname{covol}(\mathfrak{L})^2$이 $1$보다 큰 어떤 정수의 제곱으로도 나누어떨어지지 않으면, $\mathfrak{L}$을 포함하는 정수 격자는 $\mathfrak{L}$뿐임을 보여라.
3. 2의 역이 거짓임을 $\mathfrak{L} = \sqrt{3}\,\mathbb{Z}^2$으로 보여라.
:::

:::solution
**1.** [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)에 의해 $j = [\mathfrak{M} : \mathfrak{L}]$은 유한하고 $\operatorname{covol}(\mathfrak{L}) = j\operatorname{covol}(\mathfrak{M})$이다. 제곱하면 $\operatorname{covol}(\mathfrak{L})^2 = j^2\operatorname{covol}(\mathfrak{M})^2$이고, [[integral-and-unimodular-lattices|정수 격자와 유니모듈러 격자]]의 (1)의 (i)에 의해 두 여부피의 제곱은 자연수이다. 따라서 $j^2$은 $\operatorname{covol}(\mathfrak{L})^2$을 나눈다.

$y \in \mathfrak{M}$이면 모든 $x \in \mathfrak{L} \subseteq \mathfrak{M}$에서 $\langle x, y \rangle \in \mathbb{Z}$이므로 $y \in \mathfrak{L}^{*}$이다.

**2.** 1에서 $j^2$이 $\operatorname{covol}(\mathfrak{L})^2$을 나누므로 $j = 1$이고 $\mathfrak{M} = \mathfrak{L}$이다.

**3.** $\mathfrak{L}$에서 $\langle \sqrt{3}x, \sqrt{3}y \rangle = 3\langle x, y \rangle$이므로 $\mathfrak{L}$은 정수 격자이다. 여부피는 $3$이고 그 제곱 $9$는 $3^2$으로 나누어떨어진다. 그래도 $\mathfrak{L}$을 포함하는 정수 격자가 $\mathfrak{L}$뿐임을 보인다.

$\mathfrak{M}$이 그런 정수 격자라 하자. 1과 [[dual-lattice|쌍대 격자]]의 (4)의 (iii)에 의해 $\mathfrak{M} \subseteq \mathfrak{L}^{*} = \frac{1}{\sqrt{3}}\mathbb{Z}^2$이다. $y \in \mathfrak{M}$을 $y = \frac{1}{\sqrt{3}}(a, b)$($a, b \in \mathbb{Z}$)로 쓰면 $\lVert y \rVert^2 = \frac{a^2 + b^2}{3}$이 정수이므로 $3$은 $a^2 + b^2$을 나눈다. 정수의 제곱을 $3$으로 나눈 나머지는 $3$의 배수이면 $0$, 아니면 $1$이다. $a^2 + b^2$의 나머지가 $0$이려면 $a$와 $b$가 모두 $3$의 배수여야 한다. $a = 3a'$, $b = 3b'$이면 $y = \sqrt{3}(a', b') \in \mathfrak{L}$이다. 따라서 $\mathfrak{M} = \mathfrak{L}$이다.
:::
