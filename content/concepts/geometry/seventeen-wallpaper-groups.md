---
title: 벽지군은 열일곱 가지
title_en: The Seventeen Wallpaper Groups
aliases: [열일곱 벽지군, 벽지군의 분류, 벽지군의 종류, 17 wallpaper groups, classification of wallpaper groups, plane crystallographic groups]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "모든 벽지군은 열일곱 모형 가운데 정확히 하나와 아핀 켤레이고, 정확히 하나와 동형이다. 두 벽지군이 군으로서 동형인 것, 일차식으로 좌표를 바꾸어 겹치는 것, 종류가 같은 것은 모두 같은 말이다. 그래서 어느 뜻으로 나누어도 벽지군은 정확히 열일곱 가지이다."
requires: [subgroup-generated-by-a-subset, group-isomorphism, euclidean-group, plane-isometries-in-matrix-form, square-and-hexagonal-lattices, lattices-with-a-reflection, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, wallpaper-groups-with-rotations-only, wallpaper-groups-of-type-d1, wallpaper-groups-of-type-d2, wallpaper-groups-with-many-reflections, isomorphic-crystallographic-groups, invariants-of-wallpaper-groups, classification-of-frieze-groups, frieze-groups-as-abstract-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153, 그 아래 글, p.154"
    checked: original
    note: "정리 12.23은 벽지군이 정확히 17개라고 적고, 완전한 증명은 다른 책에 맡긴다. 무엇을 같은 벽지군으로 보는지는 여기서 정했고, 추상군의 동형과 아핀 켤레의 두 뜻에서 모두 증명한다. 증명은 여기서 적은 것이다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "7 Wallpaper groups, p.22"
    checked: original
    note: "출처는 벽지군이 몫 오비폴드의 미분동형류에 따라 17개의 류로 나뉜다고 적는다. 여기의 기준과 다르고, 두 기준이 같다는 것은 이 항목에서 다루지 않는다."
  - ref: kolbe-robins-ribbons
    loc: "2 Definitions and Preliminaries, 2.1 Groups of isometries, p.2"
    checked: original
    note: "출처는 콤팩트한 기본 영역을 갖는 유클리드 평면의 등거리변환의 이산군이 열일곱 벽지군 가운데 하나라고 증명 없이 적는다. 여기서는 콤팩트한 기본 영역 대신 일차독립인 두 평행이동으로 벽지군을 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
벽지군, 아핀 켤레, 산술류는 [[wallpaper-group|벽지군과 산술류]], $K$, $W$, $J$, $a_1$, $a_2$, $L_{\mathrm{hex}}$와 산술류의 이름은 [[thirteen-arithmetic-classes|열세 산술류]], $\operatorname{Wp}(L, m)$과 $\operatorname{Wp}(L, m, M, w)$는 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]], 반사 방향의 수 $\operatorname{r}(G)$는 [[invariants-of-wallpaper-groups|벽지군의 불변량]], $(A, b)$는 [[euclidean-group|유클리드 군]], $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 것이다.

**열일곱 모형.** [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]], [[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]], [[wallpaper-groups-of-type-d2|반 바퀴 회전과 반사가 있는 벽지군]], [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]에서 정한 군을 모으면 다음과 같다.

| 이름 | 군 | 산술류 | $\operatorname{r}$ |
|---|---|---|---|
| $\mathbf{p1}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1)$ | $\mathrm{C1}$ | $0$ |
| $\mathbf{p2}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2)$ | $\mathrm{C2}$ | $0$ |
| $\mathbf{p3}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3)$ | $\mathrm{C3}$ | $0$ |
| $\mathbf{p4}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4)$ | $\mathrm{C4}$ | $0$ |
| $\mathbf{p6}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6)$ | $\mathrm{C6}$ | $0$ |
| $\mathbf{pm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, 0)$ | $\mathrm{D1p}$ | $1$ |
| $\mathbf{pg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, \tfrac{1}{2}e_1)$ | $\mathrm{D1p}$ | $0$ |
| $\mathbf{cm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, W, 0)$ | $\mathrm{D1c}$ | $1$ |
| $\mathbf{pmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, 0)$ | $\mathrm{D2p}$ | $2$ |
| $\mathbf{pmg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$ | $\mathrm{D2p}$ | $1$ |
| $\mathbf{pgg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D2p}$ | $0$ |
| $\mathbf{cmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, W, 0)$ | $\mathrm{D2c}$ | $2$ |
| $\mathbf{p3m1}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, 0)$ | $\mathrm{D3b}$ | $3$ |
| $\mathbf{p31m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, 0)$ | $\mathrm{D3a}$ | $3$ |
| $\mathbf{p4m}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, 0)$ | $\mathrm{D4}$ | $4$ |
| $\mathbf{p4g}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D4}$ | $2$ |
| $\mathbf{p6m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6, J, 0)$ | $\mathrm{D6}$ | $6$ |

다음이 성립한다.

1. (**분류**) 모든 벽지군은 표의 열일곱 군 가운데 정확히 하나와 아핀 켤레이다. 그 군의 이름을 벽지군의 **종류**라 한다.
2. (**같은 말**) $G$, $G'$이 벽지군이면 다음은 서로 동치이다.
   - (i) $G$와 $G'$은 아핀 켤레이다.
   - (ii) $G$와 $G'$은 군으로서 [[group-isomorphism|동형]]이다.
   - (iii) $G$와 $G'$의 종류가 같다.
   - (iv) $G$와 $G'$의 산술류가 같고 $\operatorname{r}(G) = \operatorname{r}(G')$이다.
3. (**정확히 열일곱**) 모든 벽지군은 표의 열일곱 군 가운데 정확히 하나와 동형이다. 따라서 벽지군은 아핀 켤레인 것을 같게 보아도 정확히 열일곱 가지이고, 동형인 것을 같게 보아도 정확히 열일곱 가지이다.
4. (**생성원**) $L = \mathbb{Z}^2$이면 $b_1 = e_1$, $b_2 = e_2$, $L = L_{\mathrm{hex}}$이면 $b_1 = a_1$, $b_2 = a_2$라 하고 $R = \operatorname{Rt}(2\pi/m)$이라 하자. 표의 군 $\operatorname{Wp}(L, m)$은 $(I, b_1)$, $(I, b_2)$, $(R, 0)$이 [[subgroup-generated-by-a-subset|생성]]하고, $\operatorname{Wp}(L, m, M, w)$는 여기에 $(M, w)$를 더한 네 원소가 생성한다. $m = 1$이면 $(R, 0)$은 항등함수이므로 빼도 된다.
:::

:::english
Wallpaper groups, affine conjugacy, arithmetic classes, $K$, $W$, $J$, $a_1$, $a_2$, $L_{\mathrm{hex}}$, $\operatorname{Wp}(L, m)$, $\operatorname{Wp}(L, m, M, w)$, the number $\operatorname{r}(G)$ of reflection directions, $(A, b)$ and $\operatorname{Rt}(\theta)$ are as in the earlier entries.

**The seventeen models.** The groups defined in the four earlier entries on wallpaper groups are the following.

| Name | Group | Arithmetic class | $\operatorname{r}$ |
|---|---|---|---|
| $\mathbf{p1}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1)$ | $\mathrm{C1}$ | $0$ |
| $\mathbf{p2}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2)$ | $\mathrm{C2}$ | $0$ |
| $\mathbf{p3}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3)$ | $\mathrm{C3}$ | $0$ |
| $\mathbf{p4}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4)$ | $\mathrm{C4}$ | $0$ |
| $\mathbf{p6}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6)$ | $\mathrm{C6}$ | $0$ |
| $\mathbf{pm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, 0)$ | $\mathrm{D1p}$ | $1$ |
| $\mathbf{pg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, K, \tfrac{1}{2}e_1)$ | $\mathrm{D1p}$ | $0$ |
| $\mathbf{cm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 1, W, 0)$ | $\mathrm{D1c}$ | $1$ |
| $\mathbf{pmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, 0)$ | $\mathrm{D2p}$ | $2$ |
| $\mathbf{pmg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_1)$ | $\mathrm{D2p}$ | $1$ |
| $\mathbf{pgg}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D2p}$ | $0$ |
| $\mathbf{cmm}$ | $\operatorname{Wp}(\mathbb{Z}^2, 2, W, 0)$ | $\mathrm{D2c}$ | $2$ |
| $\mathbf{p3m1}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, 0)$ | $\mathrm{D3b}$ | $3$ |
| $\mathbf{p31m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, 0)$ | $\mathrm{D3a}$ | $3$ |
| $\mathbf{p4m}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, 0)$ | $\mathrm{D4}$ | $4$ |
| $\mathbf{p4g}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D4}$ | $2$ |
| $\mathbf{p6m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6, J, 0)$ | $\mathrm{D6}$ | $6$ |

The following hold.

1. (**Classification**) Every wallpaper group is affinely conjugate to exactly one of the seventeen groups in the table. The name of that group is called the **type** of the wallpaper group.
2. (**Equivalent statements**) For wallpaper groups $G$, $G'$ the following are equivalent.
   - (i) $G$ and $G'$ are affinely conjugate.
   - (ii) $G$ and $G'$ are isomorphic as groups.
   - (iii) $G$ and $G'$ have the same type.
   - (iv) $G$ and $G'$ have the same arithmetic class and $\operatorname{r}(G) = \operatorname{r}(G')$.
3. (**Exactly seventeen**) Every wallpaper group is isomorphic to exactly one of the seventeen groups in the table. Hence there are exactly seventeen wallpaper groups up to affine conjugacy, and exactly seventeen up to isomorphism.
4. (**Generators**) Let $b_1 = e_1$, $b_2 = e_2$ if $L = \mathbb{Z}^2$, let $b_1 = a_1$, $b_2 = a_2$ if $L = L_{\mathrm{hex}}$, and let $R = \operatorname{Rt}(2\pi/m)$. A group $\operatorname{Wp}(L, m)$ in the table is generated by $(I, b_1)$, $(I, b_2)$, $(R, 0)$, and $\operatorname{Wp}(L, m, M, w)$ is generated by these together with $(M, w)$. If $m = 1$, then $(R, 0)$ is the identity and may be omitted.
:::

## 직관

벽지 가게에 무늬가 아무리 많아도 대칭의 짜임은 열일곱 가지뿐이라는 정리입니다. 무늬의 색과 그림은 끝없이 바꿀 수 있지만, 무늬를 제자리에 포개는 방법들이 서로 어떻게 이어지는지는 열일곱 가지 가운데 하나입니다.

수를 셀 때는 무엇을 같다고 볼지를 먼저 정해야 합니다. 여기서는 두 가지 뜻을 씁니다. 하나는 무늬를 고르게 늘이고 기울이고 옮겨서 한쪽 군을 다른 쪽 군과 겹치게 할 수 있다는 뜻이고, 다른 하나는 곱셈표가 같다는 뜻입니다. 앞의 것은 그림을 보고 있고 뒤의 것은 그림을 전혀 보지 않습니다. 그런데도 두 뜻으로 센 수가 같고, 나누는 방법까지 같습니다.

[[classification-of-frieze-groups|띠무늬군]]에서는 그렇지 않았습니다. 일차식으로 좌표를 바꾸는 뜻으로는 일곱 가지인데 [[frieze-groups-as-abstract-groups|추상군으로는 네 가지]]였습니다. 차이는 평행이동의 양에 있습니다. 벽지군에는 평행이동이 두 방향으로 있어서 평면 전체를 움직입니다. 그래서 어떤 원소가 평면을 어떻게 돌리고 뒤집는지가 평행이동과의 교환 관계에 모두 드러납니다. 띠무늬군에서는 띠에 수직인 방향을 뒤집어도 평행이동이 그것을 알아차리지 못합니다.

증명은 두 쪽입니다. 많아야 열일곱이라는 것은 원점을 옮겨 벡터를 줄인 계산이 맡았고, 줄어들지 않는다는 것은 동형사상이 지키는 두 가지, 곧 산술류와 거울의 방향의 수가 맡습니다.

:::figure{name="seventeen-wallpaper-groups" alt="열일곱 모형을 깃발 무늬로 그린 칸 열일곱 개. 칸마다 격자의 칸 하나가 회색이고 거울은 주황 실선, 미끄럼 거울은 초록 점선, 회전 중심은 각에 따라 마름모, 세모, 네모, 육각형으로 표시되어 있다. 칸 아래에 이름과 r의 값이 있다."}
표의 열일곱 군을 깃발 하나에 그대로 적용한 무늬입니다. 회색은 격자의 기저가 정하는 칸이고, $\operatorname{r}$은 주황 거울이 놓인 방향의 수입니다. 미끄럼 거울은 반사한 뒤 그 직선을 따라 미끄러뜨리는 원소의 축이며, 거울과 겹치는 것은 그리지 않았습니다. 회전 중심에는 그 점을 고정하는 회전 가운데 각이 가장 작은 것의 각을 표시했습니다.
:::

## 증명

:::idea
적어도 하나와 아핀 켤레라는 것은 앞에서 보였다. 두 모형과 함께 아핀 켤레이면 두 모형이 동형인데, 모형끼리는 동형이 아니다. 동형이면 아핀 켤레라는 정리가 두 뜻을 잇는다.
:::

:::hint[(2)]
(iv)에서 (iii)으로 갈 때는, 종류가 정해지면 산술류와 반사 방향의 수도 표의 값으로 정해진다는 것을 먼저 보아라.
:::

:::hint[(4)]
같은 직교행렬 부분을 갖는 두 원소는 $L$의 벡터만큼의 평행이동으로만 다르다.
:::

:::proof
**1의 증명.** 모든 벽지군은 표의 군 가운데 적어도 하나와 아핀 켤레이다([[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (6)). 벽지군 $G$가 표의 두 군 $H$, $H'$과 모두 아핀 켤레라 하자. 아핀 켤레는 동치관계이므로([[wallpaper-group|벽지군과 산술류]]의 (2)) $H$와 $H'$은 아핀 켤레이고, [[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (5)에 의해 $H = H'$이다.

**2의 증명.** 아핀 켤레인 두 군은 동형이므로([[wallpaper-group|벽지군과 산술류]]의 (2)) (i)이면 (ii)이다. 벽지군은 $\operatorname{E}(2)$의 결정학적 군이므로([[wallpaper-group|벽지군과 산술류]]의 (1)) [[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]의 (2)에 의해 (ii)이면 (i)이다.

(i)이면 $G$가 아핀 켤레인 표의 군과 $G'$도 아핀 켤레이므로 (iii)이다. (iii)이면 $G$와 $G'$은 표의 같은 군과 아핀 켤레이므로 서로 아핀 켤레이고, 곧 (i)이다.

(ii)이면 [[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (3)에 의해 (iv)이다. (iv)라 하고, $G$와 $G'$의 종류가 가리키는 표의 군을 $H$, $H'$이라 하자. $G$와 $H$는 동형이므로 산술류와 반사 방향의 수가 같고, $G'$과 $H'$도 그렇다. 따라서 $H$와 $H'$의 산술류와 반사 방향의 수가 같고, [[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (5)에 의해 $H = H'$이다. 곧 (iii)이다.

**3의 증명.** 벽지군 $G$가 표의 군 $H$와 동형인 것은 (2)에 의해 정확히 아핀 켤레일 때이고, 그런 $H$는 (1)에 의해 정확히 하나이다. 표의 열일곱 군은 모두 벽지군이고, 서로 다른 둘은 아핀 켤레도 아니고 동형도 아니다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (5)). 따라서 두 뜻 모두에서 류는 정확히 열일곱이다.

**4의 증명.** $G$가 표의 군이고 $H$가 적은 원소들이 생성하는 부분군이라 하자. 적은 원소는 모두 $G$에 들므로 $H \subseteq G$이다. $b_1$, $b_2$는 $L$의 $\mathbb{Z}$-기저이므로 모든 $l \in L$에서 $(I, l) \in H$이다. $\mathrm{Cp}_m$은 $R$의 거듭제곱의 모임이므로 모든 $A \in \mathrm{Cp}_m$에서 $(A, 0) \in H$이고, 반사가 있는 군에서는 $(A, 0)(M, w) \in H$이다. 그러므로 $G$의 점군의 모든 행렬이 $H$의 원소의 직교행렬 부분으로 나온다. $g \in G$이면 직교행렬 부분이 $g$와 같은 $h \in H$가 있고, $gh^{-1}$은 $G$의 평행이동이므로 $(I, l)$, $l \in L$의 꼴이다. 따라서 $g = (I, l)h \in H$이다.
:::

## 예시와 반례

:::example[띠무늬군과 견주기]
$K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이라 합시다. 띠무늬군 $\mathrm{p11g}$는 $(K, \tfrac{1}{2}e_1)$이 생성하고 정수의 덧셈군과 동형입니다. 그래서 $\mathrm{p1}$과 구별되지 않습니다. 여기에 수직 방향의 평행이동 $(I, e_2)$를 더해 생성한 군은 (4)에 의해 벽지군 pg입니다. $(K, \tfrac{1}{2}e_1)$의 제곱이 $(I, e_1)$이기 때문입니다. pg에서는 $(K, \tfrac{1}{2}e_1)$이 $(I, e_2)$와 교환하지 않습니다.
$$
\begin{aligned}
&(K, \tfrac{1}{2}e_1)(I, e_2)(K, \tfrac{1}{2}e_1)^{-1} \\
&\quad = (I, -e_2)
\end{aligned}
$$
평행이동만 있는 벽지군 p1은 아벨군이므로 pg는 p1과 동형이 아닙니다. 수직 방향의 평행이동이 생기자 뒤집는다는 사실이 곱셈표에 나타난 것입니다.
:::

:::counterexample[닮음만 허락하면 무한히 많다]
늘이는 비율이 방향마다 같은 닮음변환 $\psi(x) = cQx + s$($c \ne 0$, $Q$는 직교행렬)만 허락하면 열일곱 가지로 끝나지 않습니다. 실수 $t > 1$마다 $e_1$과 $te_2$가 정하는 격자 $L_t$의 벡터만큼의 평행이동으로 된 벽지군 $G_t$를 생각합시다. 종류는 모두 p1입니다. $\psi$로 $G_t$를 $G_u$로 옮기면 $cQL_t = L_u$이고, $cQ$는 벡터의 길이를 모두 $|c|$배 하므로 [[square-and-hexagonal-lattices|가장 짧은 벡터]]의 길이도 $|c|$배가 됩니다. 두 격자의 가장 짧은 벡터는 $\pm e_1$이므로 $|c| = 1$이고 $Qe_1 = \pm e_1$입니다. $e_1$에 수직인 격자벡터 가운데 $0$이 아니고 가장 짧은 것의 길이는 $t$와 $u$이므로 $t = u$입니다. 곧 $t$가 다른 $G_t$는 닮음변환으로 겹치지 않습니다. 띠무늬군에서는 닮음변환만 허락해도 일곱 가지였습니다.
:::

:::counterexample[서로 상대의 부분군과 동형인 두 군]
$\Lambda$를 $(1, 1)$과 $(1, -1)$이 정하는 격자라 합시다. pm은 $\operatorname{Wp}(\Lambda, 1, K, 0)$을 부분군으로 갖습니다. $K$는 $(1, 1)$과 $(1, -1)$을 맞바꾸므로 이 군의 산술류는 D1c이고, 종류는 cm입니다. cm은 $\operatorname{Wp}(\Lambda, 1, W, 0)$을 부분군으로 갖습니다. $W$는 $(1, 1)$을 고정하고 $(1, -1)$의 부호를 바꾸므로 $\Lambda$는 $W$에 대하여 [[lattices-with-a-reflection|직사각 꼴]]이고 산술류는 D1p입니다. 반사 $(W, 0)$이 들어 있으므로 종류는 pm입니다. 곧 pm과 cm은 저마다 상대와 동형인 부분군을 갖지만, 두 군은 동형이 아닙니다. 부분군을 찾아 서로 끼워 넣는 것으로는 두 벽지군이 같다는 것을 보일 수 없습니다.
:::

## 확인 질문

:::check[띠무늬군 p2 와 벽지군 p2 는 군으로서 동형인가?]
아닙니다. 띠무늬군 $\mathrm{p2}$의 원소는 제곱하면 모두 $e_1$의 정수배만큼의 평행이동이 됩니다. 그래서 두 원소 $g$, $h$를 어떻게 잡아도 $g^{2i} = h^{2j}$인 정수 $i$, $j$가 있고, 둘 가운데 적어도 하나는 $0$이 아닙니다. 벽지군 p2에서 $g = (I, e_1)$, $h = (I, e_2)$이면 $g^{2i} = h^{2j}$는 $2ie_1 = 2je_2$라는 뜻이므로 $i = j = 0$뿐입니다. 이름이 같아도 다른 군이므로 앞에 "띠무늬군"이나 "벽지군"을 붙여야 합니다.
:::

:::check[벽지군이 자기보다 작은 부분군과 동형일 수 있는가?]
있습니다. pm의 부분군 $\operatorname{Wp}(2\mathbb{Z}^2, 1, K, 0)$은 pm과 다르지만, $\psi(x) = 2x$로 pm을 옮긴 것이므로 pm과 아핀 켤레이고 동형입니다. 여기서 $2\mathbb{Z}^2$은 두 성분이 모두 짝수인 정수점 전체입니다. 무늬를 두 배로 확대한 것과 같습니다. 종류는 군의 크기가 아니라 짜임을 말합니다.
:::
