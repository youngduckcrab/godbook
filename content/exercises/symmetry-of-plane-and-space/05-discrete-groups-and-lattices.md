---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[네 격자의 유형]
다음 두 벡터가 각각 정하는 격자의 유형을 [[five-plane-lattice-types|평면 격자의 다섯 유형]]의 다섯 가운데에서 찾아라.

1. $(5, 1)$과 $(2, 3)$
2. $(5, 0)$과 $(6, 2)$
3. $(3, 1)$과 $(4, 4)$
4. $(2, 0)$과 $(3, \sqrt{3})$
:::

:::solution
주어진 두 벡터를 $p$, $q$라 하고, 같은 격자를 정하는 더 알아보기 쉬운 두 벡터를 찾는다. $p$, $q$가 $p'$, $q'$의 정수 계수 일차결합이고 $p'$, $q'$도 $p$, $q$의 정수 계수 일차결합이면 두 쌍이 정하는 격자는 같다. 그다음 [[five-plane-lattice-types|평면 격자의 다섯 유형]]의 (4)를 쓴다.

**1.** $a = p - q = (3, -2)$, $b = q = (2, 3)$으로 두면 $p = a + b$이므로 $a, b$는 같은 격자를 정한다. $\langle a, b \rangle = 6 - 6 = 0$이고 $\lVert a \rVert^2 = \lVert b \rVert^2 = 13$이다. (4)의 (i)에 의해 정사각 유형이다.

**2.** $a = q - p = (1, 2)$, $b = p - a = (4, -2)$로 두면 $p = a + b$, $q = 2a + b$이다. $\langle a, b \rangle = 4 - 4 = 0$이고 $\lVert a \rVert^2 = 5$, $\lVert b \rVert^2 = 20$이다. 두 길이가 다르므로 (4)의 (i)에 의해 직사각 유형이다.

**3.** $u = p = (3, 1)$, $v = q - p = (1, 3)$으로 두면 $q = u + v$이다. $a = u + v = (4, 4)$, $b = u - v = (2, -2)$로 두면 $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$이고 $\langle a, b \rangle = 0$이다. $\lVert a \rVert^2 = 32$, $\lVert b \rVert^2 = 8$이므로 $\lVert a \rVert^2 = 4\lVert b \rVert^2$이다. 두 길이는 같지 않고, 한쪽의 제곱이 다른 쪽의 제곱의 세 배도 아니다. (4)의 (ii)에 의해 마름모 유형이다.

**4.** $u = q - p = (1, \sqrt{3})$, $v = p - u = (1, -\sqrt{3})$으로 두면 $p = u + v$, $q = 2u + v$이다. $a = u + v = (2, 0)$, $b = u - v = (0, 2\sqrt{3})$으로 두면 $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$이고 $\langle a, b \rangle = 0$이다. $\lVert a \rVert^2 = 4$, $\lVert b \rVert^2 = 12$이므로 $\lVert b \rVert^2 = 3\lVert a \rVert^2$이고, (4)의 (ii)에 의해 육각 유형이다.
:::

:::exercise[두 운동이 생성하는 군의 격자와 점군]
$R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $e_1 = (1, 0)$이라 하자. $G$는 $g = (R, e_1)$과 $t = (I, 2e_1)$이 생성하는 $\operatorname{E}(2)$의 부분군이다. $2\mathbb{Z}^2$은 두 성분이 모두 짝수인 정수점 전체이다.

1. $g$의 고정점 $p$를 구하고, $G$의 원소를 모두 적어라.
2. $L_G$와 $P_G$를 구하고 $G$가 이산이고 평행이동 계수가 $2$임을 보여라.
3. $G$에서 원점의 안정자와 $p$의 안정자를 구하라.
:::

:::solution
**1.** $Rx + e_1 = x$는 $1 - x_2 = x_1$, $x_1 = x_2$이므로 $p = (\tfrac{1}{2}, \tfrac{1}{2})$이다. 원점을 $p$로 옮겨 $G' = (I, -p)G(I, -p)^{-1}$을 보자. [[euclidean-group|유클리드 군]]의 (4)에 의해 $(A, b)$는 $(A, b - p + Ap)$로 옮겨진다. $e_1 - p + Rp = 0$이므로 $g$는 $(R, 0)$으로 가고, $t$는 $(I, 2e_1)$ 그대로이다. 켤레는 생성을 보존하므로([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)) $G'$은 $(R, 0)$과 $(I, 2e_1)$이 생성한다.

$H = \{(R^k, b) : 0 \le k \le 3,\ b \in 2\mathbb{Z}^2\}$라 하자. $R^4 = I$이고 $R$은 $2\mathbb{Z}^2$을 자기 자신으로 보내므로, 유클리드 군의 (1)의 곱과 역원의 식에 의해 $H$는 부분군이다. $H$는 두 생성원을 가지므로 $G' \subseteq H$이다. 거꾸로 유클리드 군의 (3)에 의해 $(R, 0)(I, 2e_1)(R, 0)^{-1} = (I, 2e_2)$이므로 $G'$은 모든 $b \in 2\mathbb{Z}^2$에 대한 $(I, b)$를 갖고, $(I, b)(R, 0)^k = (R^k, b)$도 갖는다. 그러므로 $G' = H$이다. $G = (I, p)H(I, p)^{-1}$이므로
$$
\begin{aligned}
G = \{&(R^k,\ b + p - R^kp) : \\
&0 \le k \le 3,\ b \in 2\mathbb{Z}^2\}
\end{aligned}
$$
이다. $p - R^kp$는 $k = 0, 1, 2, 3$에서 차례로 $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$이다.

**2.** 1에서 직교행렬 부분이 $I$인 것은 $k = 0$일 때이므로 $L_G = 2\mathbb{Z}^2$이고, $P_G = \{I, R, R^2, R^3\} = \mathrm{Cp}_4$이다. $L_G$는 $2e_1, 2e_2$가 정하는 격자이고 $P_G$는 유한군이므로 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (7)에 의해 $G$는 이산이다. $L_G$에 일차독립인 두 벡터가 있으므로 [[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (4)에 의해 평행이동 계수는 $2$이다.

**3.** $(A, a)$가 원점을 고정하는 것은 정확히 $a = 0$일 때이다. $b + p - R^kp = 0$이면 $p - R^kp \in 2\mathbb{Z}^2$인데, 1의 네 벡터 가운데 $2\mathbb{Z}^2$에 드는 것은 $k = 0$일 때의 $(0, 0)$뿐이다. 이때 $b = 0$이므로 원점의 안정자는 $\{(I, 0)\}$이다.

$(R^k, b + p - R^kp)$는 $p$를 $p + b$로 보내므로 $p$를 고정하는 것은 정확히 $b = 0$일 때이다. $p$의 안정자는 $k = 0, 1, 2, 3$에 대한 $(R^k, p - R^kp)$의 네 원소이고, 이것은 $g$의 거듭제곱 $g^k$이다. 점군이 $\mathrm{Cp}_4$라고 해서 원점을 고정하는 회전이 $G$에 있는 것은 아니다. 그런 회전은 중심이 $p$나 다른 점에 있다.
:::

:::exercise[지표가 유한한 부분군]
$n$은 자연수이고 $G$는 $\operatorname{E}(n)$의 이산인 부분군이며 평행이동 계수가 $r$이라 하자. $H$는 $G$의 부분군이다.

1. $H$의 지표 $[G : H]$가 유한하면 $H$도 이산이고 평행이동 계수가 $r$임을 보여라.
2. $n = 2$라 하자. $H$의 평행이동 계수가 $r$이면 $[G : H]$가 유한함을 보여라.
:::

:::solution
$H$는 이산이다([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (3)). $L_H \subseteq L_G$이므로 $L_H$의 생성은 $L_G$의 생성에 포함된다. [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (1)에 의해 두 생성의 차원이 각각 $H$와 $G$의 평행이동 계수이므로, $H$의 평행이동 계수는 $r$ 이하이다.

**1.** $N = [G : H]$라 하자. $r = 0$이면 $H$의 평행이동 계수도 $0$이다. $r \ge 1$이라 하고 $b_1, \dots, b_r$이 $L_G$의 $\mathbb{Z}$-기저라 하자. 앞의 (1)에 의해 이것은 일차독립이다. $1 \le i \le r$인 $i$마다 $N + 1$개의 왼쪽 잉여류
$$
(I, kb_i)H, \quad k = 0, 1, \dots, N
$$
을 생각하자. 서로 다른 왼쪽 잉여류는 $N$개뿐이므로 $0 \le k < l \le N$이고 $(I, kb_i)H = (I, lb_i)H$인 $k$, $l$이 있다. [[left-coset|잉여류]]의 (3)에 의해 $(I, kb_i)^{-1}(I, lb_i) = (I, (l - k)b_i) \in H$이다. $m_i = l - k$로 두면 $m_i \ge 1$이고 $m_ib_i \in L_H$이다.

$m_1b_1, \dots, m_rb_r$은 일차독립인 벡터에 $0$이 아닌 수를 곱한 것이므로 일차독립이다. 따라서 $L_H$의 생성의 차원은 $r$ 이상이고, 위에서 본 것과 합치면 $H$의 평행이동 계수는 $r$이다.

**2.** 먼저 $L_G$에서 $L_H$의 지표가 유한함을 보인다. $r = 0$이면 둘 다 $\{0\}$이다. $r \ge 1$이면 $L_H$의 $\mathbb{Z}$-기저 $v_1, \dots, v_r$은 일차독립이고, $L_G$의 생성은 차원이 $r$이므로 $v_1, \dots, v_r$은 그 생성의 기저이다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)). [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (2)의 (i)에 의해, $v_1, \dots, v_r$의 정수 계수 일차결합 전체인 $L_H$는 $L_G$에서 지표가 유한하다. $c_1, \dots, c_q$가 $L_G$에서 $L_H$의 잉여류의 대표라 하자.

$n = 2$이므로 [[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (5)에 의해 $[G : T_G]$는 유한하다. $g_1, \dots, g_s$가 $G$에서 $T_G$의 왼쪽 잉여류의 대표라 하자. $g \in G$이면 $g = g_i(I, b)$인 $i$와 $b \in L_G$가 있고, $b = c_j + x$인 $j$와 $x \in L_H$가 있다. $(I, x) \in H$이므로
$$
\begin{aligned}
g &= g_i(I, c_j)(I, x) \\
&\in g_i(I, c_j)H
\end{aligned}
$$
이다. 따라서 $H$의 왼쪽 잉여류는 많아야 $sq$개이고 $[G : H]$는 유한하다.
:::

:::exercise[위수가 3 인 회전과 위수가 4 인 회전]
$G$는 $\operatorname{E}(2)$의 이산인 부분군이고, 위수가 $3$인 회전 $g$와 위수가 $4$인 회전 $h$를 갖는다고 하자.

1. $G$는 유한군이고 $|P_G \cap \operatorname{SO}(2)|$는 $12$의 배수임을 보여라.
2. $g$와 $h$의 고정점이 같음을 보여라.
3. 서로 다른 두 점을 중심으로 하는 위수가 $3$인 회전과 위수가 $4$인 회전을 잡으면, 둘이 생성하는 군은 이산이 아님을 보여라. 또 위의 가정을 만족하는 $G$를 하나 들어라.
:::

:::solution
**1.** $A = \operatorname{lin}(g)$, $B = \operatorname{lin}(h)$라 하자. 회전에는 고정점이 있으므로 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 (4)와 (6)에 의해 $A$의 위수는 $3$, $B$의 위수는 $4$이다. 둘 다 $\operatorname{SO}(2)$의 원소이다.

[[plane-discrete-groups-by-rank|평면의 이산군과 평행이동 계수]]의 (5)에 의해 $P_G$는 유한군이다. $m = |P_G \cap \operatorname{SO}(2)|$라 하면 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에 의해 $P_G \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다. 같은 까닭으로 $A$가 생성하는 군은 $\mathrm{Cp}_3$, $B$가 생성하는 군은 $\mathrm{Cp}_4$이고, 둘 다 $\mathrm{Cp}_m$에 포함된다. 같은 항목의 (3)에 의해 $3 \mid m$이고 $4 \mid m$이다. $3$과 $4$는 서로소이므로 $12 \mid m$이다.

$G$의 평행이동 계수가 $2$이면 [[crystallographic-restriction|결정학적 제한]]의 (6)과 (5)에 의해 $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이고, 계수가 $1$이면 평면의 이산군과 평행이동 계수의 (3)에 의해 $|P_G| \le 4$이다. 둘 다 $m \ge 12$에 어긋난다. 따라서 계수는 $0$이고, 같은 항목의 (2)에 의해 $G$는 유한군이다.

**2.** 계수가 $0$이므로 $L_G = \{0\}$이고, 평면의 이산군과 평행이동 계수의 (1)에 의해 $G$의 모든 원소가 고정하는 점 $p$가 있다. 회전의 고정점은 하나뿐이므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)) $g$의 고정점도 $h$의 고정점도 $p$이다.

**3.** 두 회전이 생성하는 군이 이산이면 1, 2의 가정을 만족하므로 두 중심이 같아야 한다. 중심이 다르다고 했으므로 그 군은 이산이 아니다.

$G = \{(A, 0) : A \in \mathrm{Cp}_{12}\}$는 유한군이므로 이산이다([[discrete-group-of-isometries-of-rn|강체 운동의 이산군]]의 (6)). $\mathrm{Cp}_3$과 $\mathrm{Cp}_4$가 $\mathrm{Cp}_{12}$에 포함되므로 $(\operatorname{Rt}(2\pi/3), 0)$과 $(\operatorname{Rt}(\pi/2), 0)$이 $G$에 있고, 위수는 각각 $3$과 $4$이다.
:::

:::exercise[옆으로 밀어 가는 격자]
실수 $t$마다 $(1, 0)$과 $(t, 1)$이 정하는 격자를 $L_t$라 하자. 다음을 보여라.

1. $t$가 정수이면 $L_t$는 정사각 유형이다.
2. $t - \tfrac{1}{2}$이 정수이면 $L_t$는 마름모 유형이다.
3. $2t$가 정수가 아니면 $L_t$는 빗꼴이다.
:::

:::solution
**1.** $(0, 1) = (t, 1) - t(1, 0)$이고 $t$가 정수이므로 $L_t = \mathbb{Z}^2$이다. $e_1$과 $e_2$는 서로 수직이고 길이가 같으므로 [[five-plane-lattice-types|평면 격자의 다섯 유형]]의 (4)의 (i)에 의해 정사각 유형이다.

**2.** $j = t - \tfrac{1}{2}$이 정수이므로 $u = (\tfrac{1}{2}, 1) = (t, 1) - j(1, 0)$이고, $(1, 0)$과 $u$도 $L_t$를 정한다. $v = (1, 0) - u = (\tfrac{1}{2}, -1)$로 두면 $(1, 0) = u + v$이므로 $u, v$가 $L_t$를 정한다. $a = (1, 0)$, $b = (0, 2)$에서 $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$이고 $\lVert a \rVert^2 = 1$, $\lVert b \rVert^2 = 4$이다. 같은 항목의 (4)의 (ii)에 의해 마름모 유형이다.

**3.** $L_t$의 원소는 정수 $k$, $l$에 대한 $(k + lt, l)$이다. 먼저 길이가 $1$인 것을 찾는다. $(k + lt)^2 + l^2 = 1$이면 $l = 0$이고 $k = \pm 1$이거나, $l = \pm 1$이고 $k + lt = 0$이다. 뒤의 경우에는 $t = \pm k$가 정수여서 $2t$도 정수이므로 가정에 어긋난다. 따라서 길이가 $1$인 격자점은 $\pm e_1$뿐이다.

$A \in \operatorname{O}_{L_t}$라 하자. $Ae_1$은 길이가 $1$인 격자점이므로 $\pm e_1$이다. $Ae_2$는 $Ae_1$과 수직인 단위벡터이므로 $\pm e_2$이다. 그러므로 $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$로 둘 때 $A$는 $I$, $-I$, $K$, $-K$ 가운데 하나이다.

$K \in \operatorname{O}_{L_t}$라 하면 $K(t, 1) = (t, -1) \in L_t$이고
$$
(t, 1) + (t, -1) = (2t, 0) \in L_t
$$
이다. $L_t$의 원소 가운데 둘째 성분이 $0$인 것은 $l = 0$인 $(k, 0)$뿐이므로 $2t$가 정수가 되어 가정에 어긋난다. $-I \in \operatorname{O}_{L_t}$이므로 $-K \in \operatorname{O}_{L_t}$이면 $K \in \operatorname{O}_{L_t}$이고, 역시 불가능하다. 따라서 $\operatorname{O}_{L_t} = \{I, -I\}$이고, 평면 격자의 다섯 유형의 (2)의 표에 의해 $L_t$는 빗꼴이다.
:::

:::exercise[육각 격자 속의 육각 격자]
$L$은 육각 격자, $v$는 $L$의 가장 짧은 벡터이고 $R = \operatorname{Rt}(2\pi/3)$이라 하자. 둘 다 $0$은 아닌 정수 $k$, $l$에 대하여 $w = kv + lRv$로 두고, $w, Rw$가 정하는 격자를 $L_{k,l}$이라 하자.

1. $w, Rw$가 일차독립이고 $L_{k,l} \subseteq L$이며 $[L : L_{k,l}] = k^2 - kl + l^2$임을 보여라.
2. $L$에 포함되는 육각 격자는 모두 어떤 $L_{k,l}$임을 보여라.
3. $L$에서 지표가 $3$인 육각 격자와 지표가 $7$인 육각 격자를 하나씩 찾고, 지표가 $2$인 것은 없음을 보여라.
:::

:::solution
**1.** [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)의 (i)과 (6)의 표에 의해 $v, Rv$는 $L$의 $\mathbb{Z}$-기저이고 $R(Rv) = -v - Rv$이다. 따라서
$$
\begin{aligned}
Rw &= kRv + l(-v - Rv) \\
&= -lv + (k - l)Rv
\end{aligned}
$$
이다. 열이 $v$, $Rv$인 행렬을 $B$, 열이 $w$, $Rw$인 행렬을 $C$라 하면 $C = BQ$이고
$$
\begin{aligned}
Q &= \begin{pmatrix} k & -l \\ l & k - l \end{pmatrix}, \\
\det Q &= k^2 - kl + l^2
\end{aligned}
$$
이다. $4(k^2 - kl + l^2) = (2k - l)^2 + 3l^2$이고 $k$, $l$이 둘 다 $0$은 아니므로 $\det Q > 0$이다. $\det C = \det B \det Q \ne 0$이므로 $w, Rw$는 일차독립이다. $w$와 $Rw$가 $L$의 원소이므로 $L_{k,l} \subseteq L$이다. [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 여부피는 $|\det C| = (k^2 - kl + l^2)|\det B|$이고, 같은 항목의 (2)의 (i)에 의해 이것은 $[L : L_{k,l}]\,|\det B|$와 같다. $|\det B| > 0$으로 나누면 지표의 식을 얻는다. $L_{k,l}$은 $w, Rw$를 $\mathbb{Z}$-기저로 가지므로 육각 격자이다.

**2.** $L' \subseteq L$이 육각 격자라 하자. 정의에 의해 $w \ne 0$이 있어 $w, Rw$가 $L'$의 $\mathbb{Z}$-기저이다. $w \in L$이므로 $w = kv + lRv$인 정수 $k$, $l$이 있고, $w \ne 0$이므로 둘 다 $0$은 아니다. 따라서 $L' = L_{k,l}$이다.

**3.** $(k, l) = (1, -1)$이면 $1 + 1 + 1 = 3$이고 $(k, l) = (3, 1)$이면 $9 - 3 + 1 = 7$이다. 1에 의해 $L_{1,-1}$의 지표는 $3$, $L_{3,1}$의 지표는 $7$이다.

지표가 $2$인 육각 격자가 있다면 1과 2에 의해 $k^2 - kl + l^2 = 2$, 곧 $(2k - l)^2 + 3l^2 = 8$인 정수 $k$, $l$이 있다. $3l^2 \le 8$이므로 $l^2$은 $0$이나 $1$이고, $(2k - l)^2$은 $8$이나 $5$이다. $4 < 5 < 8 < 9$이므로 둘 다 정수의 제곱이 아니다. 따라서 그런 육각 격자는 없다.
:::

:::exercise[−1 을 곱한 회전이 생성하는 군]
$m$은 자연수이고 $r_m = \operatorname{Rot}(e_3, 2\pi/m)$이라 하자. $-r_m$이 생성하는 $\operatorname{O}(3)$의 부분군을 $H_m$이라 하자.

1. $m$이 홀수이면 $H_m = \mathrm{Cs}_m^{\pm}$이고, $m = 2n$이 짝수이면 $H_m = \operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)$임을 보여라. $-r_m$의 위수는 얼마인가?
2. $H_m$이 결정학적 점군인 $m$을 모두 구하고, 그때의 $H_m$을 [[crystallographic-point-groups-in-space|공간의 결정학적 점군은 서른둘이다]]의 (4)의 목록에서 찾아라.
:::

:::solution
**1.** $r_m$은 $\mathrm{Cs}_m$을 생성하고 위수가 $m$이다([[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]]의 (2)와 그 정의). 정수 $j$에서 $(-r_m)^j = (-1)^jr_m^j$이다.

*$m$이 홀수일 때.* $(-r_m)^m = -I$이므로 $-I \in H_m$이고, $r_m = (-I)(-r_m) \in H_m$이다. 따라서 $\mathrm{Cs}_m \subseteq H_m$이고 $-\mathrm{Cs}_m \subseteq H_m$이므로 $\mathrm{Cs}_m^{\pm} \subseteq H_m$이다. $\mathrm{Cs}_m^{\pm}$은 $-r_m$을 갖는 부분군이므로([[finite-subgroups-of-o3|O(3)의 유한 부분군의 분류]]의 (1)) $H_m \subseteq \mathrm{Cs}_m^{\pm}$이고, 둘은 같다. 행렬식이 $1$인 $\mathrm{Cs}_m$과 행렬식이 $-1$인 $-\mathrm{Cs}_m$은 겹치지 않으므로 원소는 $2m$개이다. 곧 $-r_m$의 위수는 $2m$이다.

*$m = 2n$이 짝수일 때.* $(-r_m)^{2n} = r_m^{2n} = I$이므로 $H_m$의 원소는 $0 \le j \le 2n - 1$인 $(-r_m)^j$이다. $j = 2i$가 짝수이면 $(-r_m)^j = r_m^{2i} = \operatorname{Rot}(e_3, 2\pi i/n)$이고, $0 \le i \le n - 1$에서 이것은 $\mathrm{Cs}_n$의 원소 전체이다. $\mathrm{Cs}_{2n}$의 원소 $r_m^j$($0 \le j \le 2n - 1$)는 모두 다르므로, $j$가 홀수인 $r_m^j$ 전체는 $\mathrm{Cs}_{2n} - \mathrm{Cs}_n$이다. 따라서
$$
\begin{aligned}
H_m &= \mathrm{Cs}_n \cup -(\mathrm{Cs}_{2n} - \mathrm{Cs}_n) \\
&= \operatorname{Mx}(\mathrm{Cs}_{2n}, \mathrm{Cs}_n)
\end{aligned}
$$
이다. 원소는 $2n = m$개이므로 $-r_m$의 위수는 $m$이다.

**2.** 두 경우 모두 $H_m$에 딸린 회전군은 $\mathrm{Cs}_m$이다. [[crystallographic-point-groups-in-space|공간의 결정학적 점군은 서른둘이다]]의 (2)에 의해 $H_m$이 결정학적 점군인 것은 정확히 $\mathrm{Cs}_m$이 결정학적 점군일 때이다. $\mathrm{Cs}_m$이 어떤 격자를 보존하면 위수가 $m$인 $r_m$도 그 격자를 보존하므로 [[crystallographic-restriction|결정학적 제한]]의 (4)에 의해 $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다. 거꾸로 이 다섯 $m$에서는 공간의 결정학적 점군은 서른둘이다의 (3)에 의해 $\mathrm{Cs}_m$이 결정학적 점군이다. 따라서 답은 $m = 1, 2, 3, 4, 6$이고 1에 의해 $H_m$은 다음과 같다.

| $m$ | $H_m$ | 목록 | 원소의 수 |
|---|---|---|---|
| $1$ | $\mathrm{Cs}_1^{\pm}$ | (나) | $2$ |
| $2$ | $\operatorname{Mx}(\mathrm{Cs}_2, \mathrm{Cs}_1)$ | (다) | $2$ |
| $3$ | $\mathrm{Cs}_3^{\pm}$ | (나) | $6$ |
| $4$ | $\operatorname{Mx}(\mathrm{Cs}_4, \mathrm{Cs}_2)$ | (다) | $4$ |
| $6$ | $\operatorname{Mx}(\mathrm{Cs}_6, \mathrm{Cs}_3)$ | (다) | $6$ |

마지막 칸은 $-r_m$의 위수이기도 하고, 결정학적 제한의 (4)가 말하는 $2$, $2$, $6$, $4$, $6$과 맞는다.
:::
