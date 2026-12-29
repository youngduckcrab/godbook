---
title: 열세 산술류
title_en: The Thirteen Arithmetic Classes
aliases: [격자와 점군의 짝의 분류, GL₂(ℤ)의 유한 부분군, arithmetic crystal classes in the plane, finite subgroups of GL(2 Z)]
kind: theorem
field: geometry
msc: ["20H15", "20H05", "52C05"]
level: undergrad
summary: "평면의 격자와 그것을 보존하는 점군의 짝은 선형으로 옮겨 겹쳐지는 것을 같게 볼 때 정확히 열세 가지이다. 회전만 있는 것이 다섯이고 반사가 있는 것이 여덟이다. 회전의 수가 1, 2, 3 이면서 반사가 있을 때는 두 가지씩 있고, 앞의 둘은 격자가 직사각 꼴인지 마름모 꼴인지로, 뒤의 하나는 반사가 가장 짧은 격자벡터를 고정하는지로 나뉜다."
requires: [linear-map-determined-by-basis, subgroup-criteria, invertible-matrix-over-a-domain, lattice-in-rn, rotation-group, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, translation-lattice-and-point-group, crystallographic-restriction, square-and-hexagonal-lattices, lattices-with-a-reflection, wallpaper-group]
proof: full
sources:
  - ref: ishii-nolla-ueda-dimer-models
    loc: "4 Finite subgroups of GL(2, Z), Proposition 4.1 과 증명, p.11–12"
    checked: original
    note: "출처는 GL(2, ℤ)의 자명하지 않은 유한 부분군이 열두 개의 군 가운데 하나와 켤레라고 진술한다. 자명군을 더하면 여기의 열셋이다. 출처의 C2, C3, C4, C6, R1, R2 는 차례로 C2, C3, C4, C6, D1p, D1c 이고, 위수 4 인 두 이면체군은 D2p, D2c, 위수 6 인 두 이면체군은 D3b, D3a(출처의 위첨자 1, 2 의 순서), D8 과 D12 는 D4 와 D6 이다. 가장 짧은 벡터와 그것을 돌린 벡터로 기저를 잡는 길도 출처에 있다. 열셋이 서로 다르다는 증명은 여기서 적은 것이다. C1, D1p 같은 이름은 여기서 붙인 것이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, p.153"
    checked: original
    note: "표는 열일곱 벽지군마다 점군과 격자의 모양을 적는다. 점군과 격자의 모양의 짝은 열두 가지이고, 점군이 D1 이거나 D2 일 때 직사각형과 마름모로 갈리는 것이 여기의 p 와 c 의 구별이다. p3m1 과 p31m 은 표에서 한 줄에 있고, 여기서는 D3b 와 D3a 로 갈린다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], 전체 점군 $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $\operatorname{SO}(2)$는 [[rotation-group|직교군과 회전군]], $\operatorname{Rt}(\theta)$와 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], 격자와 점군의 짝과 산술류는 [[wallpaper-group|벽지군과 산술류]]의 것이다. 직사각 꼴과 마름모 꼴은 [[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]], 가장 짧은 벡터는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 것이다. $M$이 반사행렬이면 $\mathrm{Cp}_mM = \{AM : A \in \mathrm{Cp}_m\}$이다.

**기준 격자와 기준 반사.** $a_1 = e_1$, $a_2 = \operatorname{Rt}(2\pi/3)e_1$이라 하고, $a_1, a_2$가 정하는 격자를 $L_{\mathrm{hex}}$로 쓴다. 또
$$
\begin{aligned}
K &= \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
W &= \operatorname{Rf}(\pi/2) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
J &= \operatorname{Rf}(2\pi/3)
\end{aligned}
$$
로 둔다.

**열세 모형.** 표의 줄마다 격자 $L_0$과, 반사의 칸이 비어 있으면 $P_0 = \mathrm{Cp}_m$, 반사 $M_0$이 있으면 $P_0 = \mathrm{Cp}_m \cup \mathrm{Cp}_mM_0$을 정한다.

| 이름 | $L_0$ | $m$ | $M_0$ |
|---|---|---|---|
| C1 | $\mathbb{Z}^2$ | $1$ | |
| C2 | $\mathbb{Z}^2$ | $2$ | |
| C3 | $L_{\mathrm{hex}}$ | $3$ | |
| C4 | $\mathbb{Z}^2$ | $4$ | |
| C6 | $L_{\mathrm{hex}}$ | $6$ | |
| D1p | $\mathbb{Z}^2$ | $1$ | $K$ |
| D1c | $\mathbb{Z}^2$ | $1$ | $W$ |
| D2p | $\mathbb{Z}^2$ | $2$ | $K$ |
| D2c | $\mathbb{Z}^2$ | $2$ | $W$ |
| D3a | $L_{\mathrm{hex}}$ | $3$ | $J$ |
| D3b | $L_{\mathrm{hex}}$ | $3$ | $-J$ |
| D4 | $\mathbb{Z}^2$ | $4$ | $K$ |
| D6 | $L_{\mathrm{hex}}$ | $6$ | $J$ |

다음이 성립한다.

1. (**모형은 짝이다**) 열세 줄의 $(L_0, P_0)$은 모두 격자와 점군의 짝이고 $P_0 \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다. $J$는 $a_1$과 $a_2$를 맞바꾼다. $L_{\mathrm{hex}}$의 $\mathbb{Z}$-기저 $a_1, a_2$로 적은 행렬은 다음과 같고, $a_1$은 $L_{\mathrm{hex}}$의 가장 짧은 벡터이다.

   | $\operatorname{Rt}(2\pi/3)$ | $\operatorname{Rt}(\pi/3)$ | $J$ |
   |---|---|---|
   | $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ | $\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ |

2. (**빠짐없고 겹치지 않는다**) 격자와 점군의 짝은 모두 열세 모형 가운데 정확히 하나와 같은 산술류에 든다. 곧 산술류는 정확히 열셋이다. 열세 산술류를 표의 이름으로 부른다.
3. (**판정**) $(L, P)$가 격자와 점군의 짝이고 $m = |P \cap \operatorname{SO}(2)|$라 하자. $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다.
   - (i) $P$에 행렬식이 $-1$인 원소가 없으면 산술류는 C$m$이다.
   - (ii) $P$에 행렬식이 $-1$인 원소가 있고 $m$이 $4$나 $6$이면 산술류는 D$m$이다.
   - (iii) $M \in P$, $\det M = -1$이고 $m$이 $1$이나 $2$라 하자. $L$이 $M$에 대하여 직사각 꼴이면 산술류는 D$m$p이고, 마름모 꼴이면 D$m$c이다.
   - (iv) $M \in P$, $\det M = -1$이고 $m = 3$이라 하자. $M$이 고정하는 $L$의 가장 짧은 벡터가 있으면 산술류는 D3a이고, 없으면 D3b이다.
4. (**위수 3 인 회전이 있을 때의 둘째 판정**) $(L, P)$의 산술류가 D3a나 D3b이고 $R \in P$의 위수가 $3$이며 $M \in P$, $\det M = -1$이라 하자. D3a이면 모든 $x \in L$에서 $Mx - x \in (I - R)L$이고, D3b이면 모든 $x \in L$에서 $Mx + x \in (I - R)L$이다. 이 두 조건은 함께 성립하지 않는다.
5. (**정수행렬의 군**) $GL_2(\mathbb{Z})$의 유한한 부분군은 [[invertible-matrix-over-a-domain|GL₂(ℤ)]]에서 켤레인 것을 같게 보면 정확히 열셋이다.
:::

:::english
Lattices, $\mathbb{Z}$-bases, the full point group $\operatorname{O}_L$, $\operatorname{SO}(2)$, $\operatorname{Rt}(\theta)$, $\operatorname{Rf}(\varphi)$ and $\mathrm{Cp}_m$ are as in the earlier entries, and pairs of a lattice and a point group and arithmetic classes are as in "Wallpaper Groups and Arithmetic Classes". The rectangular and rhombic forms are those of "Lattices with a Reflection", and shortest vectors are those of "Square and Hexagonal Lattices". If $M$ is a reflection matrix, $\mathrm{Cp}_mM = \{AM : A \in \mathrm{Cp}_m\}$.

**Reference lattices and reflections.** Let $a_1 = e_1$ and $a_2 = \operatorname{Rt}(2\pi/3)e_1$, and let $L_{\mathrm{hex}}$ be the lattice determined by $a_1, a_2$. Put
$$
\begin{aligned}
K &= \operatorname{Rf}(0) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \\
W &= \operatorname{Rf}(\pi/2) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
J &= \operatorname{Rf}(2\pi/3).
\end{aligned}
$$

**The thirteen models.** Each row of the table gives a lattice $L_0$ and a group $P_0$, where $P_0 = \mathrm{Cp}_m$ if the reflection cell is empty and $P_0 = \mathrm{Cp}_m \cup \mathrm{Cp}_mM_0$ if a reflection $M_0$ is given.

| Name | $L_0$ | $m$ | $M_0$ |
|---|---|---|---|
| C1 | $\mathbb{Z}^2$ | $1$ | |
| C2 | $\mathbb{Z}^2$ | $2$ | |
| C3 | $L_{\mathrm{hex}}$ | $3$ | |
| C4 | $\mathbb{Z}^2$ | $4$ | |
| C6 | $L_{\mathrm{hex}}$ | $6$ | |
| D1p | $\mathbb{Z}^2$ | $1$ | $K$ |
| D1c | $\mathbb{Z}^2$ | $1$ | $W$ |
| D2p | $\mathbb{Z}^2$ | $2$ | $K$ |
| D2c | $\mathbb{Z}^2$ | $2$ | $W$ |
| D3a | $L_{\mathrm{hex}}$ | $3$ | $J$ |
| D3b | $L_{\mathrm{hex}}$ | $3$ | $-J$ |
| D4 | $\mathbb{Z}^2$ | $4$ | $K$ |
| D6 | $L_{\mathrm{hex}}$ | $6$ | $J$ |

The following hold.

1. (**The models are pairs**) In all thirteen rows $(L_0, P_0)$ is a pair of a lattice and a point group, and $P_0 \cap \operatorname{SO}(2) = \mathrm{Cp}_m$. The reflection $J$ interchanges $a_1$ and $a_2$. In the $\mathbb{Z}$-basis $a_1, a_2$ of $L_{\mathrm{hex}}$ the matrices are as follows, and $a_1$ is a shortest vector of $L_{\mathrm{hex}}$.

   | $\operatorname{Rt}(2\pi/3)$ | $\operatorname{Rt}(\pi/3)$ | $J$ |
   |---|---|---|
   | $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ | $\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ |

2. (**Complete and without repetition**) Every pair of a lattice and a point group belongs to the same arithmetic class as exactly one of the thirteen models. Thus there are exactly thirteen arithmetic classes, and we call them by the names in the table.
3. (**Recognition**) Let $(L, P)$ be a pair of a lattice and a point group and $m = |P \cap \operatorname{SO}(2)|$. Then $m$ is one of $1$, $2$, $3$, $4$, $6$.
   - (i) If $P$ has no element of determinant $-1$, the arithmetic class is C$m$.
   - (ii) If $P$ has an element of determinant $-1$ and $m$ is $4$ or $6$, the arithmetic class is D$m$.
   - (iii) Let $M \in P$, $\det M = -1$, and let $m$ be $1$ or $2$. The arithmetic class is D$m$p if $L$ is of rectangular form for $M$ and D$m$c if it is of rhombic form.
   - (iv) Let $M \in P$, $\det M = -1$ and $m = 3$. The arithmetic class is D3a if $M$ fixes some shortest vector of $L$, and D3b if it fixes none.
4. (**A second test when there is a rotation of order 3**) Let the arithmetic class of $(L, P)$ be D3a or D3b, let $R \in P$ have order $3$, and let $M \in P$, $\det M = -1$. In class D3a we have $Mx - x \in (I - R)L$ for all $x \in L$, and in class D3b we have $Mx + x \in (I - R)L$ for all $x \in L$. These two conditions do not hold together.
5. (**Groups of integer matrices**) Up to conjugacy in $GL_2(\mathbb{Z})$ there are exactly thirteen finite subgroups of $GL_2(\mathbb{Z})$.
:::

## 직관

점군의 후보는 열 개입니다. 회전만 있는 $\mathrm{Cp}_m$ 다섯과 반사가 섞인 $\mathrm{Dp}_m$ 다섯입니다. 산술류는 점군이 격자 위에 어떻게 놓였는지까지 봅니다. 같은 모양의 도장이라도 모눈종이의 어느 방향에 맞추어 찍느냐에 따라 다른 무늬가 되는 것과 같습니다. 점군이 도장이고 격자가 모눈종이입니다.

회전만 있으면 놓는 방법이 하나뿐입니다. 회전이 넷이나 여섯이고 반사가 있을 때도 하나입니다. 이때는 격자를 보존하는 모든 직교행렬이 이미 점군에 들어 있어서 고를 여지가 없습니다. 남은 세 경우에는 두 가지씩 있습니다. 회전이 하나나 둘이면 거울이 격자의 칸의 변을 따라 놓이는지(p), 칸의 한가운데 점이 있는 격자에 놓이는지(c)가 다릅니다.

회전이 셋이면 육각 격자에서 거울 셋을 고릅니다. 육각 격자의 거울은 모두 여섯이고, 그 가운데 셋은 가장 짧은 격자벡터의 방향이며 나머지 셋은 그것과 수직입니다. 점군이 앞의 셋을 가지면 D3a, 뒤의 셋을 가지면 D3b입니다. 두 이름은 그림만 보고는 바꾸어 부르기 쉬우니 (3)의 (iv)로 확인하는 것이 안전합니다.

## 증명

:::idea
회전이 셋 이상이면 가장 짧은 벡터 $v$와 그것을 돌린 벡터가 $\mathbb{Z}$-기저이므로, 이 기저를 기준 격자의 기저로 보내는 $S$를 쓴다. 회전이 하나나 둘이고 반사가 있으면 반사가 보존하는 격자의 두 꼴에서 기저를 얻는다. 겹치지 않는다는 것은 $S$로 옮겨도 바뀌지 않는 성질로 보인다.
:::

:::hint[(2)에서 회전이 셋이고 반사가 있을 때]
$P$는 원소가 $12$개인 $\operatorname{O}_L$의 부분군이고 $\mathrm{Cp}_3$을 포함한다. $\operatorname{O}_L$의 반사행렬 여섯은 $\mathrm{Cp}_3$을 곱하는 것으로 몇 무리로 나뉘는가?
:::

:::hint[(4)]
$x = ka_1 + la_2$가 $(I - R)L_{\mathrm{hex}}$에 드는지는 $k + l$을 $3$으로 나눈 나머지로 알 수 있다.
:::

:::proof
**1의 증명.** $\langle a_1, a_2 \rangle = \cos(2\pi/3) = -\tfrac{1}{2}$이므로([[crystallographic-restriction|결정학적 제한]]의 (1)) 정수 $k$, $l$에서
$$
\lVert ka_1 + la_2 \rVert^2 = k^2 - kl + l^2
$$
이고, 이것은 $(k, l) \ne (0, 0)$이면 양의 정수이므로 $1$ 이상이다. $\lVert a_1 \rVert = 1$이므로 $a_1$은 $L_{\mathrm{hex}}$의 가장 짧은 벡터이다. $L_{\mathrm{hex}}$는 육각 격자이므로 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (6)에서 $v = a_1$로 두면 표의 처음 두 행렬을 얻고, $a_1$과 $a_2$를 맞바꾸는 반사행렬이 $\operatorname{O}_{L_{\mathrm{hex}}}$에 있다. 그 반사는 $a_1 + a_2 = \operatorname{Rt}(\pi/3)a_1 = (\cos\tfrac{\pi}{3}, \sin\tfrac{\pi}{3})$을 고정하므로 $\operatorname{Rf}(2\pi/3) = J$이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1), (3)).

$K$, $W$, $\operatorname{Rt}(\pi/2)$는 성분이 정수인 직교행렬이므로 $\mathbb{Z}^2$을 $\mathbb{Z}^2$ 안으로 보내고 $\operatorname{O}_{\mathbb{Z}^2}$에 든다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)). 같은 항목의 (4)의 (i)에 의해 $-I$는 두 전체 점군에 모두 든다. 따라서 표의 모든 줄에서 $\mathrm{Cp}_m$과 $M_0$은 $\operatorname{O}_{L_0}$에 포함된다. $A$, $B \in \mathrm{Cp}_m$이면 $M_0B = B^{-1}M_0$이므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (2))
$$
\begin{aligned}
A(BM_0) &= ABM_0, \\
(AM_0)B &= AB^{-1}M_0, \\
(AM_0)(BM_0) &= AB^{-1}
\end{aligned}
$$
이다. 곧 $\mathrm{Cp}_m \cup \mathrm{Cp}_mM_0$은 곱에 닫혀 있고, 유한군 $\operatorname{O}_{L_0}$의 공집합이 아닌 부분집합이므로 부분군이다([[subgroup-criteria|부분군 판정법]]의 (4)). $\det(AM_0) = -1$이므로 $P_0 \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다.

**2의 증명: 빠짐없다.** $(L, P)$가 짝이고 $m = |P \cap \operatorname{SO}(2)|$라 하자. $P$는 유한하고 $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이며([[crystallographic-restriction|결정학적 제한]]의 (5)) $P \cap \operatorname{SO}(2) = \mathrm{Cp}_m$이다([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)). $P$에 행렬식이 $-1$인 $M$이 있으면, $P$의 행렬식 $-1$인 원소 $N$마다 $NM^{-1} \in \mathrm{Cp}_m$이므로 $P = \mathrm{Cp}_m \cup \mathrm{Cp}_mM$이다. 아래에서 $S$는 모두 $L$의 $\mathbb{Z}$-기저를 $L_0$의 $\mathbb{Z}$-기저로 보내는 가역행렬이고, 그러면 $SL = L_0$이다. 이런 $S$는 하나로 정해진다([[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)).

*(가) $m \le 2$이고 반사가 없을 때.* $P$는 $\{I\}$이거나 $\{I, -I\}$이다. $L$의 $\mathbb{Z}$-기저를 $e_1, e_2$로 보내는 $S$에서 $SPS^{-1} = P$이므로 C1이거나 C2이다.

*(나) $m \le 2$이고 반사 $M$이 있을 때.* $L$의 어떤 $\mathbb{Z}$-기저로 적은 $M$의 행렬은 직사각 꼴이면 $K$, 마름모 꼴이면 $W$이다([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (7)). 그 기저를 $e_1, e_2$로 보내는 $S$에서 $SMS^{-1}$은 차례로 $K$, $W$이고 $S(-I)S^{-1} = -I$이다. 따라서 직사각 꼴이면 D$m$p, 마름모 꼴이면 D$m$c이다.

*(다) $m = 4$일 때.* $R = \operatorname{Rt}(\pi/2) \in \operatorname{O}_L$이므로 $L$은 정사각 격자이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2)). $v$를 $L$의 가장 짧은 벡터라 하면 $v, Rv$는 $\mathbb{Z}$-기저이다(같은 항목의 (1), (3)). $Sv = e_1$, $SRv = e_2$인 $S$를 잡는다. 같은 항목의 (6)에 의해 $R$과 $v$를 고정하는 반사행렬 $N \in \operatorname{O}_L$을 기저 $v, Rv$로 적은 행렬은 $R$ 자신과 $K$이므로 $SRS^{-1} = R$, $SNS^{-1} = K$이다. 반사가 없으면 $SPS^{-1} = \mathrm{Cp}_4$이고 C4이다. 반사가 있으면 $P$의 원소는 $8$개이고 $\operatorname{O}_L$의 원소도 $8$개이므로 $P = \operatorname{O}_L = \mathrm{Cp}_4 \cup \mathrm{Cp}_4N$이고 $SPS^{-1} = \mathrm{Cp}_4 \cup \mathrm{Cp}_4K$이다. 곧 D4이다.

*(라) $m$이 $3$이나 $6$일 때.* $R = \operatorname{Rt}(2\pi/3) \in \operatorname{O}_L$이므로 $L$은 육각 격자이고, 가장 짧은 벡터 $v$에서 $v, Rv$는 $\mathbb{Z}$-기저이다(같은 항목의 (1), (2), (4)). $Sv = a_1$, $SRv = a_2$인 $S$를 잡는다. $v$와 $Rv$를 맞바꾸는 반사행렬 $N$이 $\operatorname{O}_L$에 있다(같은 항목의 (6)). 두 격자에서 기저로 적은 $R$, $\operatorname{Rt}(\pi/3)$, 맞바꾸는 반사의 행렬이 각각 같으므로
$$
\begin{aligned}
SRS^{-1} &= R, \\
S\operatorname{Rt}(\pi/3)S^{-1} &= \operatorname{Rt}(\pi/3), \\
SNS^{-1} &= J
\end{aligned}
$$
이다. 반사가 없으면 $SPS^{-1} = \mathrm{Cp}_m$이고 C3이거나 C6이다. 반사가 있다고 하자. $\operatorname{O}_L$의 원소는 $12$개이고 $\operatorname{O}_L = \mathrm{Cp}_6 \cup \mathrm{Cp}_6N$이다. $m = 6$이면 $P$의 원소도 $12$개이므로 $P = \operatorname{O}_L$이고 $SPS^{-1} = \mathrm{Cp}_6 \cup \mathrm{Cp}_6J$, 곧 D6이다. $m = 3$이면 $\mathrm{Cp}_6 = \mathrm{Cp}_3 \cup \{-A : A \in \mathrm{Cp}_3\}$이므로($\mathrm{Cp}_3$에는 $-I$가 없다) $\operatorname{O}_L$의 반사행렬 전체는 $\mathrm{Cp}_3N \cup \mathrm{Cp}_3(-N)$이다. $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3M$은 이 가운데 $M$이 드는 쪽을 포함하므로 $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3N$이거나 $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3(-N)$이다. $SPS^{-1}$은 차례로 D3a와 D3b의 $P_0$이다.

**4의 증명.** $R^{-1}$도 위수가 $3$이고 $P$의 위수 $3$인 원소는 이 둘뿐이다. $I - R^{-1} = -R^{-1}(I - R)$이고 $R^{-1}L = L$이므로 $(I - R^{-1})L = R^{-1}(I - R)L = (I - R)R^{-1}L = (I - R)L$이다. 따라서 $R$을 어느 것으로 하여도 $(I - R)L$은 같다. $SL = L'$, $SPS^{-1} = P'$이면 $S(I - R)L = (I - SRS^{-1})L'$이고 $SRS^{-1}$은 $P'$의 위수 $3$인 원소이므로, (4)의 두 조건은 각각 같은 산술류의 짝으로 옮겨도 그대로이다. 그러므로 모형에서 보이면 된다.

$L = L_{\mathrm{hex}}$, $R = \operatorname{Rt}(2\pi/3)$이라 하자. $(I - R)a_1 = a_1 - a_2$이고 $(I - R)a_2 = a_1 + 2a_2$이므로, $(I - R)L$의 원소 $ka_1 + la_2$에서 $k + l$은 $3$의 배수이다. 특히 $a_1 + a_2$는 $(I - R)L$에 들지 않는다. $x = ka_1 + la_2$이면 $Jx - x = (l - k)(a_1 - a_2) \in (I - R)L$이다. $y \in L$이면 $R^jy - y$는 $(I - R)L$에 든다($j = 1, 2$일 때 $R^2y - y = (R^2y - Ry) + (Ry - y)$). 그러므로 $R^jJx - x = (R^jJx - Jx) + (Jx - x)$도 $(I - R)L$에 든다. 이것이 D3a의 주장이다. D3b의 반사행렬은 $-R^jJ$이고 $-R^jJx + x = -(R^jJx - x)$이므로 역시 $(I - R)L$에 든다.

두 조건이 함께 성립하면 모든 $x \in L$에서 $2x = (Mx + x) - (Mx - x) \in (I - R)L$이다. $x = a_1$이면 $k + l = 2$이므로 어긋난다.

**2의 증명: 겹치지 않는다.** 두 모형이 같은 산술류에 든다고 하자. $|P|$와 $|P \cap \operatorname{SO}(2)|$가 같으므로([[wallpaper-group|벽지군과 산술류]]의 (3)) $m$이 같고, 반사가 있는지도 같다. 따라서 서로 다른 두 모형이라면 D1p와 D1c, D2p와 D2c, D3a와 D3b 가운데 한 짝이다. $\mathbb{Z}^2$은 $K$에 대하여 직사각 꼴이고 $W$에 대하여 마름모 꼴이다. 실제로 $K$가 고정하는 정수점과 부호를 바꾸는 정수점은 $e_1$과 $e_2$가 생성하고, $W$의 것은 $(1, 1)$과 $(1, -1)$이 생성하며 $\tfrac{1}{2}((1, 1) + (1, -1)) = e_1 \in \mathbb{Z}^2$이다. $S\mathbb{Z}^2 = \mathbb{Z}^2$이고 $S$가 D1p의 $P_0$을 D1c의 $P_0$으로, 또는 D2p의 것을 D2c의 것으로 옮기면 $SKS^{-1}$은 $W$이거나 $-W$이다. $-W$에 대한 꼴은 $W$에 대한 꼴과 같으므로([[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 (4)) 같은 항목의 (6)에 어긋난다. D3a와 D3b가 같은 산술류이면 (4)의 두 조건이 함께 성립하므로 역시 어긋난다.

**3의 증명.** (i)–(iii)은 위의 (가)–(라)에서 이미 얻었다. (iv) (라)의 기호를 쓰자. $L$의 가장 짧은 벡터는 $\pm v$, $\pm Rv$, $\pm(v + Rv)$이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)). $N$은 $v + Rv$를 고정한다. $N$이 고정하는 격자점은 $k(v + Rv)$이고, $-N$이 고정하는 격자점은 $k(v - Rv)$이며 $\lVert k(v - Rv) \rVert^2 = 3k^2\lVert v \rVert^2$이므로 $-N$은 가장 짧은 벡터를 고정하지 않는다. $B \in \mathrm{Cp}_3$이면 $BNB^{-1} = B^2N$이고, $B$가 $\mathrm{Cp}_3$을 움직일 때 $B^2$도 $\mathrm{Cp}_3$의 모든 원소를 지난다. 따라서 $\mathrm{Cp}_3N$의 원소는 모두 $BNB^{-1}$의 꼴이고, 이것은 가장 짧은 벡터 $B(v + Rv)$를 고정한다. $\mathrm{Cp}_3(-N)$의 원소 $-BNB^{-1}$이 가장 짧은 벡터 $y$를 고정하면 $-N$이 가장 짧은 벡터 $B^{-1}y$를 고정하게 되어 어긋난다. (라)에 의해 $M \in \mathrm{Cp}_3N$이면 D3a이고 $M \in \mathrm{Cp}_3(-N)$이면 D3b이다.

**5의 증명.** [[wallpaper-group|벽지군과 산술류]]의 (5)에 의해 산술류마다 $GL_2(\mathbb{Z})$의 유한한 부분군의 켤레류가 하나씩 대응하고, 이 대응은 일대일이며 모든 켤레류가 나온다. (2)에 의해 그 수는 $13$이다.
:::

## 예시와 반례

:::example[같은 격자에 거울을 놓는 두 방법]
$(2, 0)$과 $(1, \sqrt{3})$이 정하는 격자 $L$에서 $\operatorname{Rt}(2\pi/3)(2, 0) = (-1, \sqrt{3}) = (1, \sqrt{3}) - (2, 0)$이므로 $(2, 0)$과 $(-1, \sqrt{3})$은 $L$의 $\mathbb{Z}$-기저이고 $L$은 육각 격자입니다. $k(2, 0) + l(-1, \sqrt{3})$의 길이의 제곱은 $4(k^2 - kl + l^2)$이므로 $(2, 0)$은 가장 짧은 벡터입니다. $K$는 $(2, 0)$을 고정하므로 $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3K$의 산술류는 D3a입니다. $-K$가 고정하는 격자점은 둘째 축 위의 $(0, 2k\sqrt{3})$이고 가장 짧은 벡터가 아니므로 $P = \mathrm{Cp}_3 \cup \mathrm{Cp}_3(-K)$의 산술류는 D3b입니다. 두 점군은 $\operatorname{Rt}(\pi/2)$로 켤레이지만 $\operatorname{Rt}(\pi/2)L \ne L$입니다.
:::

:::example[세로 거울과 가로 거울]
$L$을 $(1, 0)$, $(0, 2)$가 정하는 격자라 하고 $P = \{I, -K\}$라 합시다. $-K$는 $(0, 2)$를 고정하고 $(1, 0)$의 부호를 바꾸므로 $L$은 $-K$에 대하여 직사각 꼴이고 산술류는 D1p입니다. 직접 옮겨 보면 $S = \begin{pmatrix} 0 & \tfrac{1}{2} \\ 1 & 0 \end{pmatrix}$가 $(0, 2)$를 $e_1$로, $(1, 0)$을 $e_2$로 보내므로 $SL = \mathbb{Z}^2$이고 $S(-K)S^{-1} = K$입니다.
:::

:::counterexample[격자가 같고 점군이 켤레인데 산술류가 다른 짝]
$(\mathbb{Z}^2, \{I, K\})$와 $(\mathbb{Z}^2, \{I, W\})$는 격자가 같고, 점군은 $\operatorname{Rt}(\pi/4)K\operatorname{Rt}(\pi/4)^{-1} = \operatorname{Rf}(\pi/2) = W$로 켤레입니다. 그러나 산술류는 D1p와 D1c로 다릅니다. $\operatorname{Rt}(\pi/4)$는 $\mathbb{Z}^2$을 보존하지 않습니다. 격자와 점군을 한 행렬로 동시에 옮겨야 한다는 조건을 빼면 (2)는 성립하지 않습니다.
:::

## 확인 질문

:::check[$L$이 $(1, 1)$과 $(1, -1)$이 정하는 격자이고 $P = \{I, -I, K, -K\}$이다. 산술류는 무엇인가?]
D2c입니다. $K$는 $(1, 1)$과 $(1, -1)$을 맞바꿉니다. $K$가 고정하는 격자점은 $(2, 0)$이, 부호를 바꾸는 격자점은 $(0, 2)$가 생성하고 $\tfrac{1}{2}((2, 0) + (0, 2)) = (1, 1) \in L$이므로 마름모 꼴입니다. $m = 2$이므로 (3)의 (iii)을 씁니다.
:::

:::check[$P \cap \operatorname{SO}(2) = \mathrm{Cp}_4$인데 $P \ne \mathrm{Cp}_4$이면 $P = \operatorname{O}_L$인가?]
그렇습니다. $P$에 반사가 있으므로 원소가 $8$개이고, $\operatorname{Rt}(\pi/2) \in \operatorname{O}_L$이면 $L$은 정사각 격자여서 $\operatorname{O}_L$의 원소도 $8$개입니다. $\mathrm{Cp}_3$에서는 같은 말이 거짓입니다. 반사가 있는 $P$의 원소는 $6$개이고 $\operatorname{O}_L$의 원소는 $12$개입니다.
:::
