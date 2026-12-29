---
title: 반사가 한 방향뿐이고 회전이 없는 벽지군
title_en: Wallpaper Groups of Type D1
aliases: [pm, pg, cm, 산술류 D1p, 산술류 D1c, wallpaper groups pm pg cm]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "점군이 항등행렬과 반사행렬 하나로 된 벽지군은 격자가 직사각 꼴이면 pm 이나 pg 와, 마름모 꼴이면 cm 과 아핀 켤레이다. pm 에는 반사가 있고, pg 에는 반사가 없이 미끄럼 반사만 있으며, cm 에는 반사와, 축이 거울이 아닌 미끄럼 반사가 함께 있다."
requires: [euclidean-group, plane-isometries-in-matrix-form, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153"
    checked: original
    note: "pm, pg, cm 의 이름과 점군, 격자의 모양이 표에 있다. 표는 반사와 미끄럼 반사의 칸에 pm 은 반사, pg 는 미끄럼 반사, cm 은 둘 다라고 적는다. 여기의 정의로는 pm 에도 미끄럼 반사가 있지만 그 미끄럼 벡터는 모두 격자에 든다((3)의 (i)). 출처는 정리를 증명 없이 진술한다. 여기의 진술은 그 가운데 점군의 원소가 둘이고 반사가 있는 부분이고, 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "3.4.8 Flat tori, p.96"
    checked: original
    note: "출처는 (x, y)를 (x + 1, y)로 보내는 τ 와 (1 − x, y + 1)로 보내는 η 가 생성하는 군으로 클라인 병을 만들고, τ 와 η² 이 생성하는 평행이동의 군의 지표가 2 라고 적는다. η 는 평행이동의 벡터가 아닌 (0, 1)만큼 나아가는 미끄럼 반사이므로 이 군은 pg 와 아핀 켤레이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(A, b)$는 [[euclidean-group|유클리드 군]], $L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 반사, 미끄럼 반사, 미끄럼 벡터는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], 벽지군과 아핀 켤레는 [[wallpaper-group|벽지군과 산술류]], $K$, $W$와 산술류의 이름은 [[thirteen-arithmetic-classes|열세 산술류]], $t_G$와 $\operatorname{Wp}(L, m, M, w)$는 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 것이다. $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고 $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이다. 다음 세 군을 정한다.

| 이름 | 군 | 산술류 |
|---|---|---|
| $\mathbf{pm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, 0)$ | $\mathrm{D1p}$ |
| $\mathbf{pg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, \tfrac{1}{2}e_1)$ | $\mathrm{D1p}$ |
| $\mathbf{cm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, W, 0)$ | $\mathrm{D1c}$ |

세 군은 모두 벽지군이고 다음이 성립한다.

1. (**D1p**) 산술류가 D1p인 벽지군은 pm과 pg 가운데 적어도 하나와 아핀 켤레이다.
2. (**D1c**) 산술류가 D1c인 벽지군은 cm과 아핀 켤레이다.
3. (**반사와 미끄럼 반사**) 세 군의 원소 가운데 평행이동이 아닌 것은 다음과 같다. $k$, $l$은 정수이다.
   - (i) pm: $(K, (k, l))$이다. $k = 0$이면 직선 $\{x : x_2 = \tfrac{l}{2}\}$에 대한 반사이고, $k \ne 0$이면 미끄럼 벡터가 $(k, 0) \in \mathbb{Z}^2$인 미끄럼 반사이다.
   - (ii) pg: $(K, (k + \tfrac{1}{2}, l))$이다. 모두 미끄럼 벡터가 $(k + \tfrac{1}{2}, 0)$인 미끄럼 반사이고, pg에는 위수가 $2$인 원소가 없다.
   - (iii) cm: $(W, (k, l))$이다. $k + l = 0$이면 직선 $\{x : x_1 - x_2 = k\}$에 대한 반사이고, $k + l \ne 0$이면 미끄럼 벡터가 $\tfrac{k + l}{2}(1, 1)$인 미끄럼 반사이다. $k + l$이 홀수이면 이 벡터는 $\mathbb{Z}^2$에 들지 않는다.
:::

:::english
$(A, b)$, $L_G$, $P_G$, reflections, glide reflections and glide vectors, wallpaper groups and affine conjugacy are as in the earlier entries. $K$, $W$ and the names of the arithmetic classes are those of "The Thirteen Arithmetic Classes", and $t_G$ and $\operatorname{Wp}(L, m, M, w)$ are those of "The Translation Part of a Wallpaper Group". Here $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ and $W = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. We define the following three groups.

| Name | Group | Arithmetic class |
|---|---|---|
| $\mathbf{pm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, 0)$ | $\mathrm{D1p}$ |
| $\mathbf{pg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, \tfrac{1}{2}e_1)$ | $\mathrm{D1p}$ |
| $\mathbf{cm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, W, 0)$ | $\mathrm{D1c}$ |

All three are wallpaper groups, and the following hold.

1. (**D1p**) A wallpaper group of arithmetic class D1p is affinely conjugate to at least one of pm and pg.
2. (**D1c**) A wallpaper group of arithmetic class D1c is affinely conjugate to cm.
3. (**Reflections and glide reflections**) The elements of the three groups that are not translations are as follows, where $k$ and $l$ are integers.
   - (i) pm: $(K, (k, l))$. If $k = 0$ it is the reflection in the line $\{x : x_2 = \tfrac{l}{2}\}$, and if $k \ne 0$ it is a glide reflection with glide vector $(k, 0) \in \mathbb{Z}^2$.
   - (ii) pg: $(K, (k + \tfrac{1}{2}, l))$. All of these are glide reflections with glide vector $(k + \tfrac{1}{2}, 0)$, and pg has no element of order $2$.
   - (iii) cm: $(W, (k, l))$. If $k + l = 0$ it is the reflection in the line $\{x : x_1 - x_2 = k\}$, and if $k + l \ne 0$ it is a glide reflection with glide vector $\tfrac{k + l}{2}(1, 1)$. If $k + l$ is odd, this vector does not lie in $\mathbb{Z}^2$.
:::

## 직관

눈 위의 발자국을 생각해 봅시다. 두 발을 모아 뛰면 왼발과 오른발의 자국이 나란히 찍힙니다. 가운데 선이 거울입니다. 걸으면 왼발과 오른발이 반걸음씩 어긋나서, 가운데 선에 비추기만 해서는 포개지지 않고 반걸음 나아가야 포개집니다. 이런 발자국의 줄을 옆으로 나란히 되풀이한 것이 pm과 pg의 무늬입니다. 반걸음이 $w = \tfrac{1}{2}e_1$입니다.

왜 반걸음뿐일까요? 비추고 나아가기를 두 번 하면 비추기는 사라지고 나아간 거리의 두 배만 남습니다. 이것이 격자의 벡터여야 하므로 거울 방향으로 나아간 거리는 한 걸음의 정수배의 절반입니다. 한 걸음만큼의 차이를 무시하면 $0$과 반걸음만 남습니다. 거울과 수직인 방향의 어긋남은 원점을 거울이나 미끄럼 반사의 축 위로 옮기면 사라집니다.

격자가 마름모 꼴이면 반걸음을 따로 고를 수 없습니다. 거울에 비추고 격자의 벡터 하나만큼 밀면 이미 반걸음 어긋난 미끄럼 반사가 되기 때문입니다. 그래서 cm 하나로 모이고, cm에는 두 가지 운동이 함께 있습니다.

(1)은 "적어도 하나"까지만 말합니다. (3)은 세 군의 원소를 모두 적어 둔 것이어서, 어떤 운동이 있고 없는지를 바로 읽을 수 있습니다.

## 증명

:::idea
회전이 없으므로 평행이동 성분은 반사 하나의 벡터 $w$로 정해진다. $w + Mw$가 격자에 든다는 조건으로 $w$의 후보를 줄이고, 원점을 옮겨 나머지 성분을 없앤다.
:::

:::hint[(2)]
$Ws$는 $s$의 두 성분을 바꾼 것이다. $w + s - Ws$가 정수점이 되는 $s$를 $w$의 첫째 성분으로 만들어 보자.
:::

:::proof
[[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)과 (8)을 쓴다. $m = 1$이면 $R = \operatorname{Rt}(2\pi) = I$이므로 $w - Rw \in L$과 $s - Rs \in L$은 언제나 성립한다. 따라서 $\operatorname{Wp}(\mathbb{Z}^2, 1, M, w)$가 벽지군인 것은 정확히 $w + Mw \in \mathbb{Z}^2$일 때이고, 그때 모든 $s$에서 $w$를 $w + s - Ms$로 바꾼 군과 아핀 켤레이다. pm과 cm에서는 $w = 0$이고, pg에서는 $\tfrac{1}{2}e_1 + K\tfrac{1}{2}e_1 = e_1 \in \mathbb{Z}^2$이므로 셋은 벽지군이다.

**1의 증명.** 산술류가 D1p인 벽지군은 어떤 $w = (w_1, w_2)$에서 $\operatorname{Wp}(\mathbb{Z}^2, 1, K, w)$와 아핀 켤레이다. $w + Kw = (2w_1, 0) \in \mathbb{Z}^2$이므로 $2w_1$은 정수이다. $s = (0, -\tfrac{1}{2}w_2)$로 두면 $s - Ks = (0, -w_2)$이므로 $w$를 $(w_1, 0)$으로 바꿀 수 있다. $w_1$이 정수이면 $(w_1, 0) \in \mathbb{Z}^2$이고, 아니면 $(w_1, 0) - \tfrac{1}{2}e_1 \in \mathbb{Z}^2$이다. (7)의 (iii)에 의해 차례로 pm과 pg이다.

**2의 증명.** 산술류가 D1c인 벽지군은 어떤 $w = (w_1, w_2)$에서 $\operatorname{Wp}(\mathbb{Z}^2, 1, W, w)$와 아핀 켤레이다. $w + Ww = (w_1 + w_2)(1, 1) \in \mathbb{Z}^2$이므로 $w_1 + w_2$는 정수이다. $s = (-w_1, 0)$으로 두면 $s - Ws = (-w_1, w_1)$이므로 $w$를 $(0, w_1 + w_2) \in \mathbb{Z}^2$으로 바꿀 수 있고, 이 군은 cm이다.

**3의 증명.** $m = 1$이므로 평행이동이 아닌 원소는 $(M, w + l)$, $l \in \mathbb{Z}^2$의 꼴이다. $\det M = -1$이고 $f = (M, a)$이면 $f$의 고정 방향 성분은 $\tfrac{1}{2}(a + Ma)$이고, 이것이 $0$이면 $f$는 직선에 대한 반사로 위수가 $2$이며, $0$이 아니면 $f$는 이 벡터를 미끄럼 벡터로 하는 미끄럼 반사이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4), (5), (6)). 미끄럼 반사와 $0$이 아닌 벡터만큼의 평행이동의 위수는 $2$가 아니다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (6)).

(i), (ii) $a = (a_1, a_2)$이면 $\tfrac{1}{2}(a + Ka) = (a_1, 0)$이다. pm에서 $a_1 = k$이고, $k = 0$일 때 $(K, (0, l))$은 $x$를 $(x_1, l - x_2)$로 보내므로 고정점 전체는 $x_2 = \tfrac{l}{2}$인 직선이다. pg에서 $a_1 = k + \tfrac{1}{2} \ne 0$이다.

(iii) $\tfrac{1}{2}(a + Wa) = \tfrac{1}{2}(a_1 + a_2)(1, 1)$이다. $a = (k, -k)$이면 $(W, a)$는 $x$를 $(x_2 + k, x_1 - k)$로 보내므로 고정점 전체는 $x_1 - x_2 = k$인 직선이다. $k + l$이 홀수이면 $\tfrac{k + l}{2}$은 정수가 아니다.
:::

## 예시와 반례

:::example[두 걸음으로 줄이기]
$L_G$가 $(3, 0)$, $(0, 2)$가 정하는 격자이고 $P_G = \{I, K\}$이며 $(K, (\tfrac{3}{2}, 1)) \in G$인 벽지군 $G$를 생각합시다. 원점을 $s = (0, -\tfrac{1}{2})$만큼 옮기면 $s - Ks = (0, -1)$이 더해져 벡터가 $(\tfrac{3}{2}, 0)$이 됩니다. 이어서 $S = \begin{pmatrix} \tfrac{1}{3} & 0 \\ 0 & \tfrac{1}{2} \end{pmatrix}$로 옮기면 격자는 $\mathbb{Z}^2$, 반사는 $SKS^{-1} = K$, 벡터는 $\tfrac{1}{2}e_1$이 됩니다. $G$는 pg와 아핀 켤레입니다.
:::

:::example[마름모 꼴 격자에서 세로 성분 없애기]
$L$을 $(1, 1)$, $(1, -1)$이 정하는 격자라 합시다. 곧 두 성분의 합이 짝수인 정수점 전체입니다. $K$는 두 벡터를 맞바꾸므로 $(L, \{I, K\})$의 산술류는 D1c입니다. $w = (1, \tfrac{2}{5})$이면 $w + Kw = (2, 0) \in L$이므로 $\operatorname{Wp}(L, 1, K, w)$는 벽지군입니다. $s = (0, \tfrac{3}{10})$이면 $s - Ks = (0, \tfrac{3}{5})$이고 $w + s - Ks = (1, 1) \in L$이므로, 원점을 $s$만큼 옮긴 군은 $\operatorname{Wp}(L, 1, K, 0)$입니다. 이것은 cm과 아핀 켤레입니다.
:::

:::counterexample[반 칸 어긋난 미끄럼 반사가 있지만 pg 가 아닌 군]
cm의 원소 $(W, (1, 0))$은 미끄럼 벡터가 $(\tfrac{1}{2}, \tfrac{1}{2})$인 미끄럼 반사입니다. 이 벡터는 격자 $\mathbb{Z}^2$에 들지 않습니다. 그래서 이 미끄럼 반사만 보면 반걸음 어긋난 pg의 것과 비슷합니다. 그러나 같은 군에 반사 $(W, 0)$도 있습니다. 반걸음 어긋난 미끄럼 반사가 하나 있다는 것만으로 pg라고 할 수 없습니다.
:::

## 확인 질문

:::check[$L_G = \mathbb{Z}^2$, $P_G = \{I, -K\}$이고 $(-K, (\tfrac{1}{4}, \tfrac{1}{2})) \in G$인 벽지군은 셋 가운데 어느 것과 아핀 켤레인가?]
pg입니다. $-K$는 $e_2$를 고정하고 $e_1$의 부호를 바꿉니다. $s - (-K)s = (2s_1, 0)$이므로 $s = (-\tfrac{1}{8}, 0)$으로 첫째 성분을 없애 벡터를 $(0, \tfrac{1}{2})$로 만듭니다. 이어서 두 성분을 맞바꾸는 $S = W$로 옮기면 $S(-K)S^{-1} = K$이고 벡터는 $\tfrac{1}{2}e_1$입니다.
:::

:::check[cm의 미끄럼 반사 $(W, (1, 0))$의 축은 cm의 반사의 축이기도 한가?]
아닙니다. 미끄럼 벡터 $(\tfrac{1}{2}, \tfrac{1}{2})$을 뺀 $(W, (\tfrac{1}{2}, -\tfrac{1}{2}))$의 고정점은 $x_1 - x_2 = \tfrac{1}{2}$인 직선입니다. cm의 반사의 축은 (3)의 (iii)에 의해 $x_1 - x_2$가 정수인 직선이므로, 이 축은 이웃한 두 거울의 한가운데에 있습니다.
:::
