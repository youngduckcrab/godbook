---
title: 회전만 있는 벽지군
title_en: Wallpaper Groups with Rotations Only
aliases: [p1, p2, p3, p4, p6, 반사가 없는 벽지군, 회전의 중심, wallpaper groups without reflections, rotation centers]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "점군에 회전만 있는 벽지군은 원점을 회전의 중심으로 옮기면 격자와 회전의 수만으로 정해지고, 다섯 모형 p1, p2, p3, p4, p6 가운데 정확히 하나와 아핀 켤레이다. 각이 가장 작은 회전의 중심이 격자에 견주어 어디에 있는지도 계산한다. 회전의 수가 2, 3, 4, 6 이면 중심은 격자만큼의 차이를 무시하고 4, 3, 2, 1 개이다."
requires: [plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, crystallographic-restriction, square-and-hexagonal-lattices, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153, 그 아래 글, p.154"
    checked: original
    note: "p1, p2, p3, p4, p6 의 이름과 점군, 격자의 모양, 반사도 미끄럼 반사도 없다는 것이 표에 있다. 출처는 정리를 증명 없이 진술하고 p.154 에서 증명이 있는 다른 책을 가리킨다. 여기의 진술은 그 정리 가운데 점군에 반사가 없는 부분이고, 증명과 (2)의 중심의 계산은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "3.6.4 Hyperbolic, flat, and elliptic orbifolds, Example 3.6.12, Example 3.6.15, p.105"
    checked: original
    note: "Example 3.6.15 는 원환면 ℝ²/ℤ² 에서 (x, y)를 (−x, −y)로 보내는 등거리변환의 고정점이 넷이라고 적는다. (2)의 (i)에서 잉여류가 넷인 것이 이것이다. Example 3.6.12 의 몫 오비폴드에는 회전의 중심에서 오는 특이점이 셋 있다. 세 각이 π/2, π/3, π/6 이거나 π/2, π/4, π/4 이거나 모두 π/3 인 삼각형의 경우가 차례로 p6, p4, p3 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], 가장 짧은 벡터는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]], 벽지군과 아핀 켤레는 [[wallpaper-group|벽지군과 산술류]], $L_{\mathrm{hex}}$와 산술류의 이름은 [[thirteen-arithmetic-classes|열세 산술류]], $t_G$와 $\operatorname{Wp}(L, m)$은 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 것이다. 다음 다섯 벽지군을 정한다.

| 이름 | 군 | 산술류 |
|---|---|---|
| $\mathbf{p1}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1)$ | $\mathrm{C1}$ |
| $\mathbf{p2}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2)$ | $\mathrm{C2}$ |
| $\mathbf{p3}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3)$ | $\mathrm{C3}$ |
| $\mathbf{p4}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4)$ | $\mathrm{C4}$ |
| $\mathbf{p6}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6)$ | $\mathrm{C6}$ |

$G$가 벽지군이고 $L = L_G$라 하자.

1. (**회전만 있는 벽지군**) $P_G$에 행렬식이 $-1$인 원소가 없으면 $G$는 다섯 군 가운데 정확히 하나와 아핀 켤레이고, 그것은 $m = |P_G|$일 때 산술류가 C$m$인 줄의 군이다.
2. (**회전의 중심**) $m \ge 2$이고 $R = \operatorname{Rt}(2\pi/m) \in P_G$이며 $t_G(R) = L$이라 하자. $P_G$에 행렬식이 $-1$인 원소가 있어도 된다. 직교행렬 부분이 $R$인 $G$의 원소의 고정점 전체를 $Z_R$라 하면
   $$
   \begin{aligned}
   Z_R &= \{p \in \mathbb{R}^2 : p - Rp \in L\} \\
   &= (I - R)^{-1}L
   \end{aligned}
   $$
   이다. $Z_R$는 $L$을 포함하는 덧셈군 $\mathbb{R}^2$의 부분군이고, 다음과 같다.
   - (i) $m = 2$이면 $Z_R = \tfrac{1}{2}L$이고 $[Z_R : L] = 4$이다. $b_1, b_2$가 $L$의 $\mathbb{Z}$-기저이면 네 잉여류는 $0$, $\tfrac{1}{2}b_1$, $\tfrac{1}{2}b_2$, $\tfrac{1}{2}(b_1 + b_2)$의 것이다.
   - (ii) $m = 3$이면 $[Z_R : L] = 3$이다. $v$가 $L$의 가장 짧은 벡터이고 $c = \tfrac{1}{3}(v - Rv)$이면 세 잉여류는 $0$, $c$, $-c$의 것이다.
   - (iii) $m = 4$이면 $[Z_R : L] = 2$이다. $v$가 $L$의 가장 짧은 벡터이면 두 잉여류는 $0$과 $\tfrac{1}{2}(v + Rv)$의 것이다.
   - (iv) $m = 6$이면 $Z_R = L$이다.
:::

:::english
$L_G$, $P_G$, $\operatorname{Rt}(\theta)$, $\mathrm{Cp}_m$, shortest vectors, wallpaper groups and affine conjugacy are as in the earlier entries. $L_{\mathrm{hex}}$ and the names of the arithmetic classes are those of "The Thirteen Arithmetic Classes", and $t_G$ and $\operatorname{Wp}(L, m)$ are those of "The Translation Part of a Wallpaper Group". We define the following five wallpaper groups.

| Name | Group | Arithmetic class |
|---|---|---|
| $\mathbf{p1}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1)$ | $\mathrm{C1}$ |
| $\mathbf{p2}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2)$ | $\mathrm{C2}$ |
| $\mathbf{p3}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3)$ | $\mathrm{C3}$ |
| $\mathbf{p4}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4)$ | $\mathrm{C4}$ |
| $\mathbf{p6}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6)$ | $\mathrm{C6}$ |

Let $G$ be a wallpaper group and $L = L_G$.

1. (**Wallpaper groups with rotations only**) If $P_G$ has no element of determinant $-1$, then $G$ is affinely conjugate to exactly one of the five groups, namely the one in the row of class C$m$ with $m = |P_G|$.
2. (**Centers of rotation**) Let $m \ge 2$, $R = \operatorname{Rt}(2\pi/m) \in P_G$ and $t_G(R) = L$. The point group $P_G$ may contain elements of determinant $-1$. If $Z_R$ is the set of fixed points of the elements of $G$ with orthogonal part $R$, then
   $$
   \begin{aligned}
   Z_R &= \{p \in \mathbb{R}^2 : p - Rp \in L\} \\
   &= (I - R)^{-1}L.
   \end{aligned}
   $$
   $Z_R$ is a subgroup of the additive group $\mathbb{R}^2$ containing $L$, and it is as follows.
   - (i) If $m = 2$, then $Z_R = \tfrac{1}{2}L$ and $[Z_R : L] = 4$. If $b_1, b_2$ is a $\mathbb{Z}$-basis of $L$, the four cosets are those of $0$, $\tfrac{1}{2}b_1$, $\tfrac{1}{2}b_2$, $\tfrac{1}{2}(b_1 + b_2)$.
   - (ii) If $m = 3$, then $[Z_R : L] = 3$. If $v$ is a shortest vector of $L$ and $c = \tfrac{1}{3}(v - Rv)$, the three cosets are those of $0$, $c$, $-c$.
   - (iii) If $m = 4$, then $[Z_R : L] = 2$. If $v$ is a shortest vector of $L$, the two cosets are those of $0$ and $\tfrac{1}{2}(v + Rv)$.
   - (iv) If $m = 6$, then $Z_R = L$.
:::

## 직관

바람개비 무늬를 되풀이한 벽지를 떠올려 봅시다. 바람개비는 한 방향으로만 휘어 있어서 거울에 비추면 다른 무늬가 됩니다. 돌리고 밀 수는 있지만 뒤집을 수는 없는 벽지입니다. 이런 벽지의 군에는 숨은 자료가 없습니다. 바람개비의 축 하나에 원점을 두면, 그 축에서의 회전과 격자만큼의 평행이동을 조합한 것이 군의 전부입니다. (1)은 이 말입니다.

(2)는 회전의 중심이 어디에 더 있는지를 말합니다. 축을 하나 정하면 격자만큼 민 곳은 모두 축입니다. 그런데 그 사이에도 축이 있습니다. 반 바퀴 돌리기에서는 두 축의 한가운데가 다시 축이 됩니다. 한쪽 축에서 반 바퀴 돌리고 격자만큼 밀면, 그 가운데 점에서 반 바퀴 돌린 것과 같기 때문입니다. 삼분의 일 바퀴에서는 정삼각형 칸의 무게중심이, 사분의 일 바퀴에서는 정사각형 칸의 한가운데가 그런 점입니다. 육분의 일 바퀴에서는 새 축이 생기지 않습니다.

중심들의 자리는 반사가 있는 벽지군에서도 쓰입니다. 그래서 (2)에서는 반사가 있어도 되게 해 두었습니다.

## 증명

:::idea
(1)은 회전의 중심으로 원점을 옮기면 평행이동 성분이 모두 $0$이 된다는 사실에서 나온다. (2)는 $I - R$의 역행렬을 격자의 기저로 적는 계산이다.
:::

:::hint[(2)의 (iv)]
$\operatorname{Rt}(\pi/3)^2 = \operatorname{Rt}(\pi/3) - I$이다. $I - R$을 $R$로 나타내 보자.
:::

:::proof
**1의 증명.** $P_G$에 행렬식이 $-1$인 원소가 없으면 $P_G = \mathrm{Cp}_m$이고 $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이며 $G$의 산술류는 C$m$이다([[thirteen-arithmetic-classes|열세 산술류]]의 (3)의 (i)). 따라서 $G$는 표에서 산술류가 C$m$인 줄의 군과 아핀 켤레이다([[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (8)의 (ii)). 다섯 군의 산술류는 서로 다르고 아핀 켤레인 벽지군의 산술류는 같으므로([[wallpaper-group|벽지군과 산술류]]의 (3)) 다섯 가운데 하나뿐이다.

**2의 증명.** $Z_R$의 첫째 식은 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (6)이다. $m \ge 2$이므로 $I - R$은 가역이고 둘째 식이 성립한다. 실제로 아래에서 각 $m$마다 역행렬을 적는다. $(I - R)^{-1}$은 덧셈을 보존하므로 $Z_R$는 부분군이고, $p \in L$이면 $p - Rp \in L$이므로 $L \subseteq Z_R$이다. $R^2 = 2\cos(2\pi/m)R - I$를 쓴다([[crystallographic-restriction|결정학적 제한]]의 (1)).

(i) $R = -I$이므로 $(I - R)^{-1} = \tfrac{1}{2}I$이고 $Z_R = \tfrac{1}{2}L$이다. $\tfrac{1}{2}(kb_1 + lb_2)$의 잉여류는 $k$와 $l$이 짝수인지 홀수인지로 정해지고, 네 경우는 서로 다른 잉여류이다.

(ii) $R^2 = -R - I$이므로 $(I - R)(2I + R) = 2I - R - R^2 = 3I$이고 $(I - R)^{-1} = \tfrac{1}{3}(2I + R)$이다. $R \in \operatorname{O}_L$이므로 $L$은 육각 격자이고 $v, Rv$는 $L$의 $\mathbb{Z}$-기저이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2), (4)). $x = kv + lRv$이면
$$
\begin{aligned}
&3(I - R)^{-1}x \\
&\ = 2kv + 2lRv + kRv + lR^2v \\
&\ = (2k - l)v + (k + l)Rv \\
&\ = 3kv - (k + l)(v - Rv)
\end{aligned}
$$
이므로 $(I - R)^{-1}x = kv - (k + l)c$이다. 따라서 $Z_R$의 원소는 모두 $L$의 원소에 $c$의 정수배를 더한 것이다. 거꾸로 $L \subseteq Z_R$이고 $k = 0$, $l = -1$일 때 $c \in Z_R$이다. $3c = v - Rv \in L$이고 $c$와 $2c$는 $L$에 들지 않으므로 잉여류는 $0$, $c$, $-c$의 셋이다.

(iii) $R^2 = -I$이므로 $(I - R)(I + R) = 2I$이고 $(I - R)^{-1} = \tfrac{1}{2}(I + R)$이다. $L$은 정사각 격자이고 $v, Rv$는 $\mathbb{Z}$-기저이다([[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (2), (3)). $x = kv + lRv$이면
$$
\begin{aligned}
&2(I - R)^{-1}x \\
&\ = (k - l)v + (k + l)Rv \\
&\ = -2lv + (k + l)(v + Rv)
\end{aligned}
$$
이므로 $(I - R)^{-1}x = -lv + (k + l)\tfrac{1}{2}(v + Rv)$이다. $L \subseteq Z_R$이고 $k = 0$, $l = 1$일 때를 보면 $\tfrac{1}{2}(v + Rv) \in Z_R$이다. $\tfrac{1}{2}(v + Rv)$는 $L$에 들지 않고 그 두 배는 $L$에 드므로 잉여류는 둘이다.

(iv) $R^2 = R - I$이므로 $I - R = -R^2$이다. $R^2L = L$이므로 $(I - R)L = L$이고 $Z_R = L$이다.
:::

## 예시와 반례

:::example[육각 격자의 정삼각형과 그 무게중심]
$L = L_{\mathrm{hex}}$, $v = a_1 = (1, 0)$, $R = \operatorname{Rt}(2\pi/3)$이면 $Rv = (-\tfrac{1}{2}, \tfrac{\sqrt{3}}{2})$이고 $c = \tfrac{1}{3}(v - Rv) = (\tfrac{1}{2}, -\tfrac{\sqrt{3}}{6})$입니다. $0$, $(1, 0)$, $-Rv = (\tfrac{1}{2}, -\tfrac{\sqrt{3}}{2})$는 한 변의 길이가 $1$인 정삼각형의 꼭짓점이고 $c$는 세 점의 평균, 곧 무게중심입니다. p3의 회전 중심은 격자점과, 두 방향의 정삼각형들의 무게중심입니다.
:::

:::example[p4에 있는 반 바퀴의 중심]
p4에서 직교행렬 부분이 $-I = \operatorname{Rt}(\pi/2)^2$인 원소의 고정점은 $2p \in \mathbb{Z}^2$인 점 $p$입니다. $(\tfrac{1}{2}, 0)$은 그런 점이지만, $\operatorname{Rt}(\pi/2)$를 갖는 원소의 고정점은 아닙니다. $m = 4$일 때 중심은 $\mathbb{Z}^2$의 점과 거기에 $(\tfrac{1}{2}, \tfrac{1}{2})$을 더한 점뿐이기 때문입니다. p4에는 사분의 일 바퀴의 중심과, 반 바퀴만 돌릴 수 있는 중심이 섞여 있습니다.
:::

:::counterexample[점군이 순환군인 것과 회전만 있는 것]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이면 $\{I, K\}$는 원소가 둘인 순환군입니다. 그러나 점군이 $\{I, K\}$인 벽지군은 p2와 아핀 켤레가 아닙니다. $\det K = -1$이어서 산술류가 C2가 아니기 때문입니다. (1)의 조건을 "점군이 순환군이다"로 바꾸면 거짓입니다.
:::

## 확인 질문

:::check[$G$는 점군이 $\{I, -I\}$이고 $L_G = \mathbb{Z}^2$인 벽지군이며 $(-I, (\tfrac{1}{3}, 0)) \in G$이다. 회전의 중심을 모두 구하라.]
$(-I, a)$의 고정점은 $\tfrac{1}{2}a$이고 $a$는 $(\tfrac{1}{3}, 0) + \mathbb{Z}^2$의 모든 원소입니다. 따라서 중심은 $(\tfrac{1}{6} + \tfrac{k}{2}, \tfrac{l}{2})$($k, l \in \mathbb{Z}$)입니다. 원점을 $(\tfrac{1}{6}, 0)$으로 옮기면 (2)의 (i)의 $\tfrac{1}{2}\mathbb{Z}^2$이 됩니다.
:::

:::check[p6에서 직교행렬 부분이 $\operatorname{Rt}(2\pi/3)$인 원소의 고정점은 모두 $\operatorname{Rt}(\pi/3)$을 갖는 원소의 고정점인가?]
아닙니다. $t(\operatorname{Rt}(2\pi/3)) = L_{\mathrm{hex}}$이므로 (2)를 $m = 3$으로 쓸 수 있고 $c = \tfrac{1}{3}(a_1 - a_2)$가 고정점입니다. $m = 6$으로 쓰면 중심은 격자점뿐이므로 $c$는 들지 않습니다.
:::
