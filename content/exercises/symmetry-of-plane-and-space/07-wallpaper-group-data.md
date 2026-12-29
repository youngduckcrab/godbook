---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[정수행렬로 적은 두 반사]
$$
\begin{aligned}
X &= \begin{pmatrix} 2 & 3 \\ -1 & -2 \end{pmatrix}, \\
Y &= \begin{pmatrix} 3 & 4 \\ -2 & -3 \end{pmatrix}
\end{aligned}
$$
라 하자. $\{I, X\}$와 $\{I, Y\}$는 $GL_2(\mathbb{Z})$의 유한한 부분군이다. [[wallpaper-group|벽지군과 산술류]]의 (5)로 각각에 대응하는 산술류를 [[thirteen-arithmetic-classes|열세 산술류]]의 이름으로 답하고, 두 군이 $GL_2(\mathbb{Z})$에서 켤레인지 정하여라.
:::

:::solution
$X^2 = Y^2 = I$이고 두 행렬의 성분은 정수이며 $\det X = \det Y = -1$이므로 두 집합은 $GL_2(\mathbb{Z})$의 부분군이다. $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 하자.

*$Y$.* $Yx = x$는 $2x_1 + 4x_2 = 0$이므로 고정되는 정수점은 $a = (2, -1)$의 정수배이다. $Yx = -x$는 $4x_1 + 4x_2 = 0$이므로 부호가 바뀌는 정수점은 $b = (1, -1)$의 정수배이다. 열이 $a$, $b$인 행렬 $S = \begin{pmatrix} 2 & 1 \\ -1 & -1 \end{pmatrix}$의 행렬식은 $-1$이므로 $S \in GL_2(\mathbb{Z})$이다([[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (8)). $Ya = a$, $Yb = -b$이므로 $S^{-1}YS = K$이다.

*$X$.* $Xx = x$는 $x_1 + 3x_2 = 0$이므로 고정되는 정수점은 $a = (-3, 1)$의 정수배이고, $Xx = -x$는 $3x_1 + 3x_2 = 0$이므로 부호가 바뀌는 정수점은 $b = (1, -1)$의 정수배이다. $a$, $b$를 열로 하는 행렬의 행렬식은 $2$여서 이번에는 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저가 아니다. 그 대신 $u = \tfrac{1}{2}(a + b) = (-1, 0)$, $v = \tfrac{1}{2}(a - b) = (-2, 1)$이 정수점이고, 열이 $u$, $v$인 행렬 $S' = \begin{pmatrix} -1 & -2 \\ 0 & 1 \end{pmatrix}$의 행렬식은 $-1$이다. $Xu = v$, $Xv = u$이므로 $S'^{-1}XS' = W$이다.

*산술류.* $\mathbb{Z}^2$의 표준기저로 적으면 짝 $(\mathbb{Z}^2, \{I, K\})$에는 정수행렬의 군 $\{I, K\}$가, $(\mathbb{Z}^2, \{I, W\})$에는 $\{I, W\}$가 대응한다. 두 짝은 [[thirteen-arithmetic-classes|열세 산술류]]의 모형 D1p와 D1c이다. [[wallpaper-group|벽지군과 산술류]]의 (5)의 (iii)에 의해 $\{I, X\}$와 $\{I, Y\}$는 어떤 짝에서 나오고, (ii)에 의해 $\{I, Y\}$의 산술류는 D1p, $\{I, X\}$의 산술류는 D1c이다. 두 산술류가 다르므로(열세 산술류의 (2)) 다시 (ii)에 의해 두 군은 $GL_2(\mathbb{Z})$에서 켤레가 아니다. 두 행렬은 대각합도 행렬식도 같지만 정수점을 옮기는 방식이 다르다.
:::

:::exercise[세 짝의 산술류]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 하자. 다음 $(L, P)$가 격자와 점군의 짝임을 확인하고 산술류를 구하라.

1. $L$은 $(1, 2)$와 $(3, 2)$가 정하는 격자, $P = \{I, K\}$
2. $L$은 $(3, 1)$과 $(4, 0)$이 정하는 격자, $P = \{I, -I, W, -W\}$
3. $L$은 $(0, 2)$와 $(\sqrt{3}, 1)$이 정하는 격자, $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3K$
:::

:::solution
**1.** $u = (1, 2)$, $v = (3, 2) - 2u = (1, -2)$로 두면 $(3, 2) = 2u + v$이므로 $u, v$는 $L$의 $\mathbb{Z}$-기저이다. $Ku = v$이고 $Kv = u$이므로 $KL = L$이다. $a = u + v = (2, 0)$, $b = u - v = (0, 4)$이면 $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$이고 $\langle a, b \rangle = 0$, $Ka = a$, $Kb = -b$이다. [[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (5)에 의해 $L$은 $K$에 대하여 마름모 꼴이다. $P \cap \operatorname{SO}(2) = \{I\}$이므로 [[thirteen-arithmetic-classes|열세 산술류]]의 (3)의 (iii)에 의해 산술류는 D1c이다.

**2.** $b = (4, 0) - (3, 1) = (1, -1)$, $a = (3, 1) - b = (2, 2)$로 두면 $(3, 1) = a + b$, $(4, 0) = a + 2b$이므로 $a, b$는 $L$의 $\mathbb{Z}$-기저이다. $Wa = a$, $Wb = -b$이므로 $WL = L$이고, $-I$는 모든 격자를 보존하므로 $P \subseteq \operatorname{O}_L$이다. $\langle a, b \rangle = 0$이므로 반사가 보존하는 격자의 두 꼴의 (5)에 의해 $L$은 $W$에 대하여 직사각 꼴이다. $|P \cap \operatorname{SO}(2)| = 2$이므로 열세 산술류의 (3)의 (iii)에 의해 산술류는 D2p이다. $\mathbb{Z}^2$은 $W$에 대하여 마름모 꼴인데 여기서는 직사각 꼴이다. 점군만 보고 정할 수 없다.

**3.** $R = \operatorname{Rt}(2\pi/3)$, $v = (0, 2)$라 하면 $Rv = (-\sqrt{3}, -1)$이고 $(\sqrt{3}, 1) = -Rv$이다. 따라서 $v, Rv$는 $L$의 $\mathbb{Z}$-기저이고 $L$은 육각 격자이다. [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2)에 의해 $R \in \operatorname{O}_L$이다. $Kv = -v$이고 $K(\sqrt{3}, 1) = (\sqrt{3}, 1) - (0, 2)$이므로 $K \in \operatorname{O}_L$이다. $KRK^{-1} = R^{-1}$이므로 $P$는 부분군이고, $(L, P)$는 짝이다.

$\langle v, Rv \rangle = -2$이므로 정수 $k$, $l$에서 $\lVert kv + lRv \rVert^2 = 4(k^2 - kl + l^2)$이고, $k$, $l$이 둘 다 $0$은 아니면 $k^2 - kl + l^2$은 $\tfrac{1}{4}((2k - l)^2 + 3l^2) > 0$인 정수이므로 $1$ 이상이다. 그러므로 $L$의 가장 짧은 벡터의 길이는 $2$이다. $K$가 고정하는 격자점은 $kv + lRv = (-\sqrt{3}l, 2k - l)$에서 $l = 2k$인 $(-2\sqrt{3}k, 0)$이고, $0$이 아니면 길이가 $2\sqrt{3}$ 이상이다. $K$가 고정하는 가장 짧은 벡터가 없으므로 열세 산술류의 (3)의 (iv)에 의해 산술류는 D3b이다.
:::

:::exercise[두 운동만으로 생성되는 벽지군]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고
$$
f = (K, (\tfrac{1}{2}, \tfrac{1}{3})), \quad h = (-I, (\tfrac{1}{3}, \tfrac{1}{2}))
$$
이라 하자. $G$는 $f$와 $h$가 생성하는 $\operatorname{E}(2)$의 부분군이다.

1. $f^2$과 $(fh)^2$을 계산하라.
2. $G$가 벽지군임을 보이고 $L_G$, $P_G$와 평행이동 성분 $t_G$의 값을 모두 구하라.
3. [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (6)의 표에서 $G$와 아핀 켤레인 군을 하나 찾아라.
:::

:::solution
**1.** [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (5)에 의해 $f^2 = (I, (1, 0))$이다. $fh = (-K, (\tfrac{1}{2} + \tfrac{1}{3}, \tfrac{1}{3} - \tfrac{1}{2})) = (-K, (\tfrac{5}{6}, -\tfrac{1}{6}))$이고, $-K$는 첫째 성분의 부호만 바꾸므로 $(fh)^2 = (I, (0, -\tfrac{1}{3}))$이다.

**2.** $L$을 $(1, 0)$과 $(0, \tfrac{1}{3})$이 정하는 격자라 하자. 1에 의해 모든 $x \in L$에서 $(I, x) \in G$이다. $h$의 중심은 $p = (\tfrac{1}{6}, \tfrac{1}{4})$이다. $(I, -p)$로 켤레하면 $h$는 $(-I, 0)$으로 가고, $-p + Kp = (0, -\tfrac{1}{2})$이므로 $f$는 $(K, w)$, $w = (\tfrac{1}{2}, -\tfrac{1}{6})$으로 간다. 켤레한 군을 $G'$이라 하자. 평행이동끼리는 교환하므로 $(I, x)$, $x \in L$은 $G'$에도 있다.

[[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)의 (ii)를 $m = 2$, $M = K$로 쓴다. $K \in \operatorname{O}_L$이고
$$
\begin{aligned}
w - (-I)w &= (1, -\tfrac{1}{3}) \in L, \\
w + Kw &= (1, 0) \in L
\end{aligned}
$$
이므로 $\operatorname{Wp}(L, 2, K, w)$는 격자가 $L$, 점군이 $\{I, -I, K, -K\}$인 벽지군이다. 이 군은 $(-I, 0)$과 $(K, w)$를 가지므로 $G'$을 포함한다. 거꾸로 $\operatorname{Wp}(L, 2, K, w)$의 원소는 $(\pm I, l)$과 $(\pm K, w + l)$, $l \in L$이다. $G'$에는 $(I, l)$, $(-I, 0)$, $(K, w)$가 있고, $(K, w)(-I, 0) = (-K, w)$도 있으므로 이 원소가 모두 $G'$에 있다. 따라서 $G' = \operatorname{Wp}(L, 2, K, w)$이다.

$G$는 $G'$을 평행이동으로 켤레한 군이므로 벽지군이고 $L_G = L$, $P_G = \{I, -I, K, -K\}$이다. 성분은 $h$, $f$, $fh$에서 읽는다.
$$
\begin{aligned}
t_G(I) &= L, \\
t_G(-I) &= (\tfrac{1}{3}, \tfrac{1}{2}) + L = (\tfrac{1}{3}, \tfrac{1}{6}) + L, \\
t_G(K) &= (\tfrac{1}{2}, \tfrac{1}{3}) + L = (\tfrac{1}{2}, 0) + L, \\
t_G(-K) &= (\tfrac{5}{6}, -\tfrac{1}{6}) + L = (\tfrac{5}{6}, \tfrac{1}{6}) + L
\end{aligned}
$$

**3.** $S = \begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$이면 $SL = \mathbb{Z}^2$, $SKS^{-1} = K$, $Sw = (\tfrac{1}{2}, -\tfrac{1}{2})$이다. 벽지군의 평행이동 성분의 (7)의 (v)와 (iii)에 의해 $G'$을 $\psi(x) = Sx$로 켤레한 군은
$$
\begin{aligned}
&\operatorname{Wp}(\mathbb{Z}^2, 2, K, (\tfrac{1}{2}, -\tfrac{1}{2})) \\
&\quad = \operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}(e_1 + e_2))
\end{aligned}
$$
이고, 이것은 [[wallpaper-groups-of-type-d2|반 바퀴 회전과 반사가 있는 벽지군]]의 pgg이다. 아핀 켤레는 동치관계이므로 $G$는 pgg와 아핀 켤레이다. 주어진 벡터 $(\tfrac{1}{2}, \tfrac{1}{3})$만 보면 $K$에 딸린 벡터의 둘째 성분을 없앨 수 있을 듯하지만, 원점은 이미 회전의 중심에 맞추어야 하므로 그럴 수 없다.
:::

:::exercise[회전의 중심 사이의 거리]
$G$는 벽지군이고 $\lambda$는 $L_G$의 가장 짧은 벡터의 길이라 하자. $m$은 $2$, $3$, $4$, $6$ 가운데 하나이고 $R = \operatorname{Rt}(2\pi/m) \in P_G$라 하자. 직교행렬 부분이 $R$인 $G$의 원소의 고정점 전체를 $Z_R$라 하자. 원점이 $Z_R$에 든다고는 가정하지 않는다.

1. $p \in Z_R$이고 $q \in \mathbb{R}^2$이라 하자. $q \in Z_R$인 것은 정확히 $(I - R)(q - p) \in L_G$일 때임을 보여라.
2. 모든 $x \in \mathbb{R}^2$에서 $\lVert (I - R)x \rVert^2 = (2 - 2\cos\tfrac{2\pi}{m})\lVert x \rVert^2$임을 보여라.
3. $Z_R$의 서로 다른 두 점 사이의 거리의 최솟값을 $m$마다 $\lambda$로 나타내어라.
:::

:::solution
**1.** [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (6)에 의해 $q \in Z_R$인 것은 정확히 $q - Rq \in t_G(R)$일 때이다. $p \in Z_R$이므로 $p - Rp \in t_G(R)$이고, $t_G(R)$는 $L_G$의 잉여류이므로 $t_G(R) = (p - Rp) + L_G$이다. 따라서 $q \in Z_R$인 것은 정확히
$$
\begin{aligned}
&(q - Rq) - (p - Rp) \\
&\quad = (I - R)(q - p)
\end{aligned}
$$
가 $L_G$에 들 때이다.

**2.** $\theta = \tfrac{2\pi}{m}$이고 $x = (x_1, x_2)$이면
$$
\begin{aligned}
\langle x, Rx \rangle &= x_1(x_1\cos\theta - x_2\sin\theta) \\
&\quad + x_2(x_1\sin\theta + x_2\cos\theta) \\
&= \lVert x \rVert^2\cos\theta
\end{aligned}
$$
이다. $\lVert Rx \rVert = \lVert x \rVert$이므로 $\lVert x - Rx \rVert^2 = 2\lVert x \rVert^2 - 2\langle x, Rx \rangle$이고 식이 나온다.

**3.** $\kappa_m = 2 - 2\cos\tfrac{2\pi}{m}$이라 하자. [[crystallographic-restriction|결정학적 제한]]의 (1)에 의해 $2\cos\tfrac{2\pi}{m}$는 $m = 2, 3, 4, 6$에서 차례로 $-2$, $-1$, $0$, $1$이므로 $\kappa_m$은 $4$, $3$, $2$, $1$이다.

$p$, $q \in Z_R$가 서로 다르면 $q - p \ne 0$이고 2에 의해 $(I - R)(q - p) \ne 0$이다. 1에 의해 이것은 $L_G$의 원소이므로 길이가 $\lambda$ 이상이다. 2에 의해 $\sqrt{\kappa_m}\,\lVert q - p \rVert \ge \lambda$이다.

등호가 성립하는 두 점이 있다. $R \in P_G$이므로 직교행렬 부분이 $R$인 원소가 $G$에 있고, $R \ne I$이므로 그 고정점 $p \in Z_R$가 있다. $v$가 $L_G$의 가장 짧은 벡터일 때 $q = p + (I - R)^{-1}v$로 두면 1에 의해 $q \in Z_R$이고 $\sqrt{\kappa_m}\,\lVert q - p \rVert = \lVert v \rVert = \lambda$이다. $I - R$는 2에 의해 $0$이 아닌 벡터를 $0$으로 보내지 않으므로 가역이다. 따라서 최솟값은 $\lambda/\sqrt{\kappa_m}$이고 다음과 같다.

| $m$ | $2$ | $3$ | $4$ | $6$ |
|---|---|---|---|---|
| 최솟값 | $\tfrac{\lambda}{2}$ | $\tfrac{\lambda}{\sqrt{3}}$ | $\tfrac{\lambda}{\sqrt{2}}$ | $\lambda$ |
:::

:::exercise[점군을 줄여 얻는 벽지군]
$G$가 벽지군이고 $Q$가 $P_G$의 부분군일 때
$$
G_Q = \{g \in G : \operatorname{lin}(g) \in Q\}
$$
로 두자.

1. $G_Q$는 격자가 $L_G$이고 점군이 $Q$인 벽지군이며, 모든 $A \in Q$에서 $t_{G_Q}(A) = t_G(A)$임을 보여라.
2. $G$가 p4g일 때 $Q$가 $\mathrm{Cp}_4$, $\{I, -I, K, -K\}$, $\{I, -I, W, -W\}$이면 $G_Q$는 각각 열일곱 모형 가운데 어느 것과 아핀 켤레인가?
3. p6m은 p31m과 p3m1을 둘 다 부분군으로 가짐을 보여라.
:::

:::solution
**1.** $\operatorname{lin}$은 준동형이므로 $G_Q$는 $G$의 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (5)). $I \in Q$이므로 $(I, b) \in G$인 것과 $(I, b) \in G_Q$인 것은 같은 말이고 $L_{G_Q} = L_G$이다. 이것은 격자이므로 [[wallpaper-group|벽지군과 산술류]]의 (1)에 의해 $G_Q$는 벽지군이다. $Q \subseteq P_G$이므로 $A \in Q$마다 $\operatorname{lin}(g) = A$인 $g \in G$가 있고 그것은 $G_Q$의 원소이다. 따라서 점군은 $Q$이다. $A \in Q$이고 $a \in \mathbb{R}^2$이면 $(A, a) \in G_Q$인 것은 정확히 $(A, a) \in G$일 때이므로, [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (1)에 의해 $t_{G_Q}(A) = t_G(A)$이다.

**2.** $w = (\tfrac{1}{2}, \tfrac{1}{2})$이라 하면 p4g $= \operatorname{Wp}(\mathbb{Z}^2, 4, K, w)$이다. 벽지군의 평행이동 성분의 (7)의 (ii)에 의해 $A \in \mathrm{Cp}_4$에서 $t_G(A) = \mathbb{Z}^2$이고 $t_G(AK) = w + \mathbb{Z}^2$이다. $\operatorname{Rt}(\pi/2)K = W$이므로 $W$와 $-W$도 $AK$의 꼴이다. 1과 같은 항목의 (1)에 의해 $G_Q$는 격자, $Q$, 성분으로 정해진다.

- $Q = \mathrm{Cp}_4$: $G_Q = \operatorname{Wp}(\mathbb{Z}^2, 4)$, 곧 p4 자신이다.
- $Q = \{I, -I, K, -K\}$: $G_Q = \operatorname{Wp}(\mathbb{Z}^2, 2, K, w)$, 곧 pgg 자신이다.
- $Q = \{I, -I, W, -W\}$: $G_Q = \operatorname{Wp}(\mathbb{Z}^2, 2, W, w)$이다. $s = (\tfrac{1}{2}, 0)$이면 $s - (-I)s = (1, 0) \in \mathbb{Z}^2$이고 $w + s - Ws = (\tfrac{1}{2}, \tfrac{1}{2}) + (\tfrac{1}{2}, -\tfrac{1}{2}) = (1, 0)$이다. (7)의 (iv)와 (iii)에 의해 $(I, s)$로 켤레하면 $\operatorname{Wp}(\mathbb{Z}^2, 2, W, 0)$이 되므로 cmm과 아핀 켤레이다.

p4에는 점군에 반사행렬이 없고, pgg에는 반사행렬이 있지만 반사가 없고, cmm에는 두 방향의 반사가 있다. 점군의 원소의 개수는 모두 $4$이지만 셋의 성질은 이렇게 다르다.

**3.** p6m $= \operatorname{Wp}(L_{\mathrm{hex}}, 6, J, 0)$이고, 벽지군의 평행이동 성분의 (7)의 (ii)에 의해 점군 $\mathrm{Cp}_6 \cup \mathrm{Cp}_6J$의 모든 원소에서 성분은 $L_{\mathrm{hex}}$이다. $\mathrm{Cp}_3 \subseteq \mathrm{Cp}_6$이고 $-I \in \mathrm{Cp}_6$이므로 $\mathrm{Cp}_3 \cup \mathrm{Cp}_3J$와 $\mathrm{Cp}_3 \cup \mathrm{Cp}_3(-J)$는 모두 이 점군에 포함된다. [[thirteen-arithmetic-classes|열세 산술류]]의 (1)에 의해 둘 다 군이다. 이 둘을 $Q$로 쓰면 1에 의해 $G_Q$는 각각 $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, 0)$과 $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, 0)$, 곧 [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 p31m과 p3m1이다.
:::

:::exercise[돌려 놓은 두 벽지군이 생성하는 군]
$\theta$는 실수이고 $Q = \operatorname{Rt}(\theta)$라 하자. $G_0$은 p4, 곧 $\{(A, b) : A \in \mathrm{Cp}_4,\ b \in \mathbb{Z}^2\}$이고 $G_1 = (Q, 0)G_0(Q, 0)^{-1}$이다. $G_0$과 $G_1$의 원소를 모두 모은 집합이 생성하는 군을 $H$라 하자.

1. $\Lambda = \{x + Qy : x, y \in \mathbb{Z}^2\}$이면 $H = \{(A, b) : A \in \mathrm{Cp}_4,\ b \in \Lambda\}$이고 $L_H = \Lambda$임을 보여라.
2. $\cos\theta = \tfrac{3}{5}$, $\sin\theta = \tfrac{4}{5}$이면 $H$는 벽지군임을 보이고, $\Lambda$의 $\mathbb{Z}$-기저와 $H$와 아핀 켤레인 모형을 구하라.
3. $\theta = \tfrac{\pi}{4}$이면 $H$는 벽지군이 아님을 보여라.
:::

:::solution
**1.** $\operatorname{SO}(2)$의 원소끼리는 교환하므로 $QAQ^{-1} = A$($A \in \mathrm{Cp}_4$)이고, [[euclidean-group|유클리드 군]]의 (4)에 의해 $G_1 = \{(A, b) : A \in \mathrm{Cp}_4,\ b \in Q\mathbb{Z}^2\}$이다. $A \in \mathrm{Cp}_4$이면 $A\mathbb{Z}^2 = \mathbb{Z}^2$이고 $AQ\mathbb{Z}^2 = QA\mathbb{Z}^2 = Q\mathbb{Z}^2$이므로 $A\Lambda = \Lambda$이다. $\Lambda$는 덧셈군 $\mathbb{R}^2$의 부분군이므로 $\{(A, b) : A \in \mathrm{Cp}_4,\ b \in \Lambda\}$는 부분군이고 $G_0$과 $G_1$을 포함한다. 따라서 $H$를 포함한다. 거꾸로 $x$, $y \in \mathbb{Z}^2$이면
$$
(A, x + Qy) = (I, x)(I, Qy)(A, 0)
$$
의 세 인수가 모두 $G_0$이나 $G_1$에 있으므로 $H$의 원소이다. 두 집합이 같고, $A = I$인 원소를 보면 $L_H = \Lambda$이다.

**2.** $R = \operatorname{Rt}(\pi/2)$, $v = (\tfrac{2}{5}, \tfrac{1}{5})$이라 하면 $Rv = (-\tfrac{1}{5}, \tfrac{2}{5})$이다. $Qe_1 = (\tfrac{3}{5}, \tfrac{4}{5})$이므로 $v = e_1 + e_2 - Qe_1 \in \Lambda$이고, $R\Lambda = \Lambda$이므로 $Rv \in \Lambda$이다. 또
$$
\begin{aligned}
e_1 &= 2v - Rv, \\
e_2 &= v + 2Rv, \\
Qe_1 &= 2v + Rv, \\
Qe_2 &= RQe_1 = -v + 2Rv
\end{aligned}
$$
이므로 $\Lambda$의 원소는 모두 $v$, $Rv$의 정수 계수 일차결합이다. $v$와 $Rv$는 $0$이 아니고 서로 수직이어서 일차독립이므로, $\Lambda$는 $v, Rv$를 $\mathbb{Z}$-기저로 갖는 격자이다. 1과 [[wallpaper-group|벽지군과 산술류]]의 (1)에 의해 $H$는 벽지군이다. 점군 $\mathrm{Cp}_4$에는 행렬식이 $-1$인 원소가 없으므로 [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 (1)에 의해 $H$는 p4와 아핀 켤레이다. 큰 군은 $G_0$과 종류가 같고 격자만 더 촘촘하다.

**3.** $\theta = \tfrac{\pi}{4}$이면 $Q^2 = \operatorname{Rt}(\pi/2) \in \mathrm{Cp}_4$이므로 $Q^2\mathbb{Z}^2 = \mathbb{Z}^2$이고
$$
\begin{aligned}
Q\Lambda &= \{Qx + Q^2y : x, y \in \mathbb{Z}^2\} \\
&= \Lambda
\end{aligned}
$$
이다. $H$가 벽지군이라면 벽지군과 산술류의 (1)에 의해 $L_H = \Lambda$는 격자이고, 방금 본 것에 의해 $Q \in \operatorname{O}_\Lambda$이다. 그런데 $Q = \operatorname{Rt}(2\pi/8)$의 위수는 $8$이므로([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (1)) [[crystallographic-restriction|결정학적 제한]]의 (3)에 어긋난다. 따라서 $H$는 벽지군이 아니다.
:::
