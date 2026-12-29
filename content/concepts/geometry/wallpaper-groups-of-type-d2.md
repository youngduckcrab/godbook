---
title: 반 바퀴 회전과 반사가 있는 벽지군
title_en: Wallpaper Groups of Type D2
aliases: [pmm, pmg, pgg, cmm, p2mm, p2mg, p2gg, c2mm, 산술류 D2p, 산술류 D2c, wallpaper groups pmm pmg pgg cmm]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "점군이 반 바퀴 회전과 서로 수직인 두 방향의 반사로 된 벽지군은 격자가 직사각 꼴이면 pmm, pmg, pgg 가운데 하나와, 마름모 꼴이면 cmm 과 아핀 켤레이다. 두 방향 가운데 실제로 반사가 있는 방향은 pmm 에서 둘, pmg 에서 하나, pgg 에서 없고, cmm 에서 둘이다."
requires: [translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, wallpaper-groups-with-rotations-only]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153"
    checked: original
    note: "pmm, pmg, pgg 의 이름과 점군, 격자의 모양이 표에 있고, cmm 은 c2mm 으로 적혀 있다. 표는 반사와 미끄럼 반사의 칸에 pmg 는 미끄럼 반사, pgg 는 둘 다라고 적는다. (3)에 의하면 pmg 에는 반사가 있고 pgg 에는 반사가 없으므로, 두 줄의 칸이 서로 바뀐 것으로 보인다. 출처는 정리를 증명 없이 진술한다. 여기의 진술은 그 가운데 점군의 원소가 넷인 부분이고, 증명과 (3), (4)의 계산은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.5 Geometrisation of orbifolds, p.164"
    checked: original
    note: "출처는 축이 서로 수직인 두 미끄럼 반사, (x, y)를 (x + 1, −y)로 보내는 것과 (−x, y + 1)로 보내는 것이 생성하는 군을 든다. 두 방향을 절반으로 줄이고 원점을 옮기면 pgg 이므로, 예시 'pgg의 두 미끄럼 반사'와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 벽지군과 아핀 켤레는 [[wallpaper-group|벽지군과 산술류]], $K$, $W$와 산술류의 이름은 [[thirteen-arithmetic-classes|열세 산술류]], $\operatorname{Wp}(L, m, M, w)$는 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 것이다. $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고 $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이다. 다음 네 군을 정한다.

| 이름 | 군 | 산술류 |
|---|---|---|
| $\mathbf{pmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, 0)$ | $\mathrm{D2p}$ |
| $\mathbf{pmg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$ | $\mathrm{D2p}$ |
| $\mathbf{pgg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D2p}$ |
| $\mathbf{cmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, W, 0)$ | $\mathrm{D2c}$ |

네 군은 모두 벽지군이고 다음이 성립한다.

1. (**D2p**) 산술류가 D2p인 벽지군은 pmm, pmg, pgg 가운데 적어도 하나와 아핀 켤레이다.
2. (**D2c**) 산술류가 D2c인 벽지군은 cmm과 아핀 켤레이다.
3. (**반사가 있는 방향**) 네 군의 점군의 반사행렬 $A$마다, 직교행렬 부분이 $A$이고 위수가 $2$인 원소가 그 군에 있는지는 다음과 같다.

   | | $K$ | $-K$ |
   |---|---|---|
   | pmm | 있다 | 있다 |
   | pmg | 없다 | 있다 |
   | pgg | 없다 | 없다 |

   cmm에는 $W$와 $-W$ 모두에 대하여 있다.
4. (**반 바퀴 회전의 중심과 거울**) 네 군에서 직교행렬 부분이 $-I$인 원소의 고정점 전체는 $\tfrac{1}{2}\mathbb{Z}^2$이다. $p \in \tfrac{1}{2}\mathbb{Z}^2$을 지나는 직선에 대한 반사가 그 군에 있는 것은, pmm에서는 모든 $p$에서이고, pmg와 pgg에서는 어느 $p$에서도 아니며, cmm에서는 정확히 $p_1 - p_2$가 정수인 $p = (p_1, p_2)$에서이다.
:::

:::english
$L_G$, $P_G$, wallpaper groups and affine conjugacy are as in the earlier entries. $K$, $W$ and the names of the arithmetic classes are those of "The Thirteen Arithmetic Classes", and $\operatorname{Wp}(L, m, M, w)$ is that of "The Translation Part of a Wallpaper Group". Here $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ and $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. We define the following four groups.

| Name | Group | Arithmetic class |
|---|---|---|
| $\mathbf{pmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, 0)$ | $\mathrm{D2p}$ |
| $\mathbf{pmg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$ | $\mathrm{D2p}$ |
| $\mathbf{pgg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D2p}$ |
| $\mathbf{cmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, W, 0)$ | $\mathrm{D2c}$ |

All four are wallpaper groups, and the following hold.

1. (**D2p**) A wallpaper group of arithmetic class D2p is affinely conjugate to at least one of pmm, pmg and pgg.
2. (**D2c**) A wallpaper group of arithmetic class D2c is affinely conjugate to cmm.
3. (**Directions with reflections**) For each reflection matrix $A$ in the point groups, whether the group has an element of order $2$ with orthogonal part $A$ is as follows.

   | | $K$ | $-K$ |
   |---|---|---|
   | pmm | yes | yes |
   | pmg | no | yes |
   | pgg | no | no |

   In cmm there is one for both $W$ and $-W$.
4. (**Centers of half-turns and mirrors**) In all four groups the set of fixed points of the elements with orthogonal part $-I$ is $\tfrac{1}{2}\mathbb{Z}^2$. The group contains the reflection in some line through $p \in \tfrac{1}{2}\mathbb{Z}^2$ for every $p$ in pmm, for no $p$ in pmg and pgg, and in cmm exactly for those $p = (p_1, p_2)$ for which $p_1 - p_2$ is an integer.
:::

## 직관

점군에 가로 거울과 세로 거울이 모두 있는 벽지입니다. 점군에 거울이 있다는 것은 방향만 말할 뿐이고, 벽지에 진짜 거울이 있는지 미끄럼 반사만 있는지는 방향마다 따로 물어야 합니다. 그래서 답은 둘 다 진짜 거울(pmm), 하나만 진짜 거울(pmg), 둘 다 미끄럼 반사(pgg)의 세 가지입니다. 이름의 m은 거울(mirror), g는 미끄럼(glide)이라고 외우면 (3)의 표와 맞습니다.

원점을 반 바퀴 회전의 중심에 두면 반사의 벡터 $w$는 두 배가 격자에 들어야 합니다. 격자만큼의 차이를 무시하면 $0$, $\tfrac{1}{2}e_1$, $\tfrac{1}{2}e_2$, $\tfrac{1}{2}(e_1 + e_2)$의 네 가지입니다. 가운데 둘은 가로와 세로를 바꾸면 서로 겹치므로 세 가지가 남습니다.

격자가 마름모 꼴이면 네 가지 가운데 두 거울의 조건에 맞는 것이 둘뿐이고, 그 둘도 원점을 다른 회전 중심으로 옮기면 겹칩니다. 반 바퀴 회전의 중심이 거울 위에 있는 것과 아닌 것 두 종류여서, 어느 쪽에 원점을 두었느냐에 따라 $w$가 달라 보였던 것입니다. (4)가 이것을 말합니다.

## 증명

:::idea
$R = -I$이므로 $w - Rw = 2w$가 격자에 들어야 한다. 네 후보 가운데 $\tfrac{1}{2}e_2$는 두 좌표를 맞바꾸는 행렬로 $\tfrac{1}{2}e_1$이 된다. 마름모 꼴에서는 원점을 $\tfrac{1}{2}e_1$만큼 옮긴다.
:::

:::hint[(1)]
$S = W$로 켤레하면 $\mathbb{Z}^2$은 그대로이고 $K$는 무엇이 되는가?
:::

:::hint[(2)]
원점을 $s$만큼 옮길 때 회전의 성분이 $0$으로 남으려면 $2s \in \mathbb{Z}^2$이어야 한다.
:::

:::proof
[[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (6), (7), (8)을 쓴다. $m = 2$이면 $R = -I$이므로 $\operatorname{Wp}(\mathbb{Z}^2, 2, M, w)$가 벽지군인 것은 정확히 $2w \in \mathbb{Z}^2$이고 $w + Mw \in \mathbb{Z}^2$일 때이다. $M = K$이면 $w + Kw = (2w_1, 0)$이므로 둘째 조건은 첫째에서 나온다. pmm, pmg, pgg에서 $2w$는 $0$, $e_1$, $e_1 + e_2$이고 cmm에서는 $w = 0$이므로 네 군은 벽지군이다.

**1의 증명.** 산술류가 D2p인 벽지군은 $2w \in \mathbb{Z}^2$인 어떤 $w$에서 $\operatorname{Wp}(\mathbb{Z}^2, 2, K, w)$와 아핀 켤레이다. (7)의 (iii)에 의해 $w$를 $\mathbb{Z}^2$만큼 바꿀 수 있으므로 $w$는 $0$, $\tfrac{1}{2}e_1$, $\tfrac{1}{2}e_2$, $\tfrac{1}{2}(e_1 + e_2)$ 가운데 하나이다. $w = \tfrac{1}{2}e_2$라 하자. $W\mathbb{Z}^2 = \mathbb{Z}^2$이고 $WKW^{-1} = -K$이며 $W\{I, -I, K, -K\}W^{-1} = \{I, -I, K, -K\} \subseteq \operatorname{O}(2)$이므로, (7)의 (v)에 의해 $\psi(x) = Wx$로 켤레한 군은 $\operatorname{Wp}(\mathbb{Z}^2, 2, -K, \tfrac{1}{2}e_1)$이다. $-I \in \mathrm{Cp}_2$이므로 (7)의 (iii)에 의해 이것은 $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$, 곧 pmg이다. 나머지 세 경우는 차례로 pmm, pmg, pgg이다.

**2의 증명.** 산술류가 D2c인 벽지군은 $2w \in \mathbb{Z}^2$이고 $w + Ww = (w_1 + w_2)(1, 1) \in \mathbb{Z}^2$인 어떤 $w$에서 $\operatorname{Wp}(\mathbb{Z}^2, 2, W, w)$와 아핀 켤레이다. $2w_1$, $2w_2$, $w_1 + w_2$가 정수이므로 $w_1$과 $w_2$는 모두 정수이거나 모두 정수에 $\tfrac{1}{2}$을 더한 수이다. 곧 $w$는 $0$이나 $\tfrac{1}{2}(e_1 + e_2)$로 바꿀 수 있다. 뒤의 경우에 $s = \tfrac{1}{2}e_1$로 두면 $s - Rs = 2s = e_1 \in \mathbb{Z}^2$이므로 (7)의 (iv)를 쓸 수 있고, 회전의 성분은 $0$으로 남는다. 새 벡터는
$$
\begin{aligned}
w + s - Ws &= (\tfrac{1}{2}, \tfrac{1}{2}) + (\tfrac{1}{2}, -\tfrac{1}{2}) \\
&= (1, 0) \in \mathbb{Z}^2
\end{aligned}
$$
이므로 이 군은 cmm이다.

**3의 증명.** (7)의 (ii)에 의해 네 군의 점군의 반사행렬에서 평행이동 성분은 모두 $w + \mathbb{Z}^2$이다. (6)에 의해, 물음은 $Aa = -a$인 $a \in w + \mathbb{Z}^2$이 있는지이다. $Ka = -a$인 것은 $a_1 = 0$일 때이고 $-Ka = -a$인 것은 $a_2 = 0$일 때이다. 따라서 $K$에 대해서는 $w_1$이 정수일 때, $-K$에 대해서는 $w_2$가 정수일 때 그런 $a$가 있다. pmm, pmg, pgg의 $w$를 넣으면 표가 된다. cmm에서는 $a = 0$이 두 조건을 만족한다.

**4의 증명.** 첫 주장은 [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 (2)의 (i)이다. (6)에 의해, $p$를 지나는 직선에 대한 반사가 있는 것은 점군의 어떤 반사행렬 $A$에서 $p - Ap \in w + \mathbb{Z}^2$일 때이다. $p \in \tfrac{1}{2}\mathbb{Z}^2$이면 $p - Kp = (0, 2p_2)$와 $p + Kp = (2p_1, 0)$은 $\mathbb{Z}^2$에 든다. 따라서 pmm에서는 언제나 있고, $w \notin \mathbb{Z}^2$인 pmg와 pgg에서는 없다. cmm에서 $p - Wp = (p_1 - p_2)(1, -1)$이고 $p + Wp = (p_1 + p_2)(1, 1)$이다. $2p_2$가 정수이므로 $p_1 - p_2$와 $p_1 + p_2$는 함께 정수이거나 함께 정수가 아니다. 그러므로 $p_1 - p_2$가 정수일 때만 반사가 있다.
:::

## 예시와 반례

:::example[pgg의 두 미끄럼 반사]
$w = (\tfrac{1}{2}, \tfrac{1}{2})$이면 $f = (K, w)$의 미끄럼 벡터는 $\tfrac{1}{2}(w + Kw) = (\tfrac{1}{2}, 0)$이고 축은 $x_2 = \tfrac{1}{4}$인 직선입니다. $g = (-K, w)$의 미끄럼 벡터는 $(0, \tfrac{1}{2})$이고 축은 $x_1 = \tfrac{1}{4}$인 직선입니다. $fg = (-I, w + Kw) = (-I, (1, 0))$은 $(\tfrac{1}{2}, 0)$을 중심으로 하는 반 바퀴 회전입니다. 두 운동을 이어서 하면 반 바퀴 회전이 되는데, 여기서 그 중심은 두 축 어디에도 있지 않습니다.
:::

:::example[pmg의 거울과 회전 중심]
$w = (\tfrac{1}{2}, 0)$일 때 $(-K, w)$는 $x$를 $(\tfrac{1}{2} - x_1, x_2)$로 보내므로 $x_1 = \tfrac{1}{4}$인 직선에 대한 반사입니다. $(K, w)$는 첫째 축을 따라 반 칸 미끄러지는 미끄럼 반사입니다. 반 바퀴 회전의 중심인 원점은 미끄럼 반사의 축 위에 있고 가장 가까운 거울에서 $\tfrac{1}{4}$만큼 떨어져 있습니다.
:::

:::counterexample[벡터가 다르면 다른 종류라는 생각]
$\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$과 $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_2)$는 집합으로 다른 군입니다. 앞의 것에는 $(K, \tfrac{1}{2}e_1)$이 있고 뒤의 것에는 없습니다. 그래도 두 좌표를 맞바꾸면 겹치는 아핀 켤레입니다. 원점을 옮기는 것만으로는 둘을 겹칠 수 없습니다. $2s \in \mathbb{Z}^2$이면 $s - Ks = (0, 2s_2) \in \mathbb{Z}^2$이어서 $w + \mathbb{Z}^2$이 바뀌지 않기 때문입니다.
:::

## 확인 질문

:::check[$L_G$가 $(4, 0)$과 $(0, 1)$이 정하는 격자이고 $P_G = \{I, -I, K, -K\}$이며 $(-I, 0)$과 $(K, (2, \tfrac{1}{2}))$이 $G$에 있다. $G$는 어느 군과 아핀 켤레인가?]
pgg입니다. $S = \begin{pmatrix} \tfrac{1}{4} & 0 \\ 0 & 1 \end{pmatrix}$로 옮기면 격자는 $\mathbb{Z}^2$, $SKS^{-1} = K$이고 벡터는 $(\tfrac{1}{2}, \tfrac{1}{2})$이 됩니다. 회전의 성분은 $0$ 그대로입니다.
:::

:::check[$\operatorname{Wp}(\mathbb{Z}^2, 2, K, (\tfrac{1}{4}, 0))$은 벽지군인가?]
아닙니다. $2w = (\tfrac{1}{2}, 0) \notin \mathbb{Z}^2$입니다. $(-I, 0)$과 $(K, w)$로 만든 $(-I, 0)(K, w)(-I, 0)^{-1} = (K, -w)$와 $(K, w)$는 직교행렬 부분이 같으므로, 군이 되려면 그 차이 $2w$가 격자에 들어야 합니다.
:::
