---
title: 벽지군을 알아보는 법
title_en: Recognizing Wallpaper Groups
aliases: [벽지군 판정법, 벽지 무늬의 종류 찾기, recognizing wallpaper groups, identifying wallpaper patterns, wallpaper group flowchart]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "벽지군의 종류를 정하는 순서를 준다. 가장 큰 회전의 위수를 보고, 점군에 반사행렬이 있는지 보고, 거울이 몇 방향으로 있는지 센다. 그래도 남는 경우는 가장 큰 회전의 중심이 모두 거울 위에 있는지, 미끄럼 반사의 축이 모두 거울인지로 가른다. 항등원 말고는 유한 위수 원소가 없는 벽지군은 p1 과 pg 뿐이라는 것도 보인다."
requires: [order-of-an-element, plane-isometries-in-matrix-form, translation-lattice-and-point-group, lattices-with-a-reflection, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, wallpaper-groups-of-type-d1, wallpaper-groups-of-type-d2, wallpaper-groups-with-many-reflections, invariants-of-wallpaper-groups, seventeen-wallpaper-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, p.153; Theorem 12.23 아래 글, p.154; 12.4 Exercises, 16, 17, p.156"
    checked: original
    note: "출처는 p.154에서 p3m1과 p31m을 세 겹 회전의 중심이 모두 반사축 위에 있는지로, p4m과 p4g를 네 겹 회전의 중심이 반사축 위에 있는지로 구별한다. 여기서는 그 두 판정을 모든 종류를 가르는 표로 넓혔다. 반례 '중심 하나만 보고 p3m1 이라 하면'은 세 겹 회전의 중심을 모두 보라는 그 판정과 같은 발상이다. 연습문제 16, 17 은 그림으로 준 무늬의 벽지군을 찾으라고 한다. 증명은 여기서 적은 것이다."
  - ref: ishii-nolla-ueda-dimer-models
    loc: "7 Wallpaper groups, Table 7.1, p.22, Figure 7.1, p.23"
    checked: original
    note: "출처는 열일곱 종류를 오비폴드 기호로 적는다. 기호는 위수가 n 인 회전의 중심을, 반사축 n 개가 지나는 점이면 ∗ 의 뒤에, 그렇지 않으면 ∗ 의 앞에 적는다. ∗333 과 3∗3, ∗442 와 4∗2, ∗2222 와 2∗22 의 구별이 차례로 (1)의 표와 (2)에서 p3m1 과 p31m, p4m 과 p4g, pmm 과 cmm 의 구별이다."
  - ref: martelli-geometric-topology
    loc: "3.4.8 Flat tori, p.95–96"
    checked: original
    note: "(4)의 두 종류는 고정점 없이 작용하는 벽지군이다. 출처는 평행이동의 격자에서 원환면을, 평행이동 하나와 미끄럼 반사 하나가 생성하는 군에서 클라인 병을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 미끄럼 반사와 그 축은 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], 벽지군은 [[wallpaper-group|벽지군과 산술류]], 거울, 으뜸 중심, 반사 방향의 수 $\operatorname{r}(G)$는 [[invariants-of-wallpaper-groups|벽지군의 불변량]], 벽지군의 종류는 [[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 것이다. 직사각 꼴과 마름모 꼴은 [[lattices-with-a-reflection|반사가 보존하는 격자의 두 꼴]]의 것이고, 위수는 [[order-of-an-element|원소의 위수]]이다. 행렬식이 $-1$인 직교행렬을 반사행렬이라 한다.

$G$는 벽지군이고 $m = |P_G \cap \operatorname{SO}(2)|$이다. $m$은 $1$, $2$, $3$, $4$, $6$ 가운데 하나이다.

1. (**판정표**) $P_G$에 반사행렬이 없으면 $G$의 종류는 $m = 1, 2, 3, 4, 6$일 때 차례로 p1, p2, p3, p4, p6이다. $P_G$에 반사행렬이 있으면 아래 표의 줄 가운데 정확히 하나의 조건이 모두 성립하고, $G$의 종류는 그 줄의 것이다.

   | $m$ | $\operatorname{r}(G)$ | 더 볼 것 | 종류 |
   |---|---|---|---|
   | $1$ | $0$ | | $\mathrm{pg}$ |
   | $1$ | $1$ | 미끄럼 반사의 축이 모두 거울이다 | $\mathrm{pm}$ |
   | $1$ | $1$ | 거울이 아닌 미끄럼 반사의 축이 있다 | $\mathrm{cm}$ |
   | $2$ | $0$ | | $\mathrm{pgg}$ |
   | $2$ | $1$ | | $\mathrm{pmg}$ |
   | $2$ | $2$ | 으뜸 중심이 모두 거울 위에 있다 | $\mathrm{pmm}$ |
   | $2$ | $2$ | 거울 위에 있지 않은 으뜸 중심이 있다 | $\mathrm{cmm}$ |
   | $3$ | $3$ | 으뜸 중심이 모두 거울 위에 있다 | $\mathrm{p3m1}$ |
   | $3$ | $3$ | 거울 위에 있지 않은 으뜸 중심이 있다 | $\mathrm{p31m}$ |
   | $4$ | $4$ | | $\mathrm{p4m}$ |
   | $4$ | $2$ | | $\mathrm{p4g}$ |
   | $6$ | $6$ | | $\mathrm{p6m}$ |

2. (**네 겹 회전의 중심**) $m = 4$이고 $P_G$에 반사행렬이 있다고 하자. $G$의 종류가 p4m이면 으뜸 중심이 모두 거울 위에 있고, p4g이면 어느 으뜸 중심도 거울 위에 있지 않다. 따라서 으뜸 중심 하나만 보면 둘을 가를 수 있다.
3. (**격자의 꼴로 가르기**) $m$이 $1$이나 $2$이고 $M \in P_G$가 반사행렬이라 하자. $L_G$가 $M$에 대하여 마름모 꼴인 것은 정확히 $G$의 종류가 cm이거나 cmm일 때이다.
4. (**유한 위수 원소가 없는 벽지군**) $G$에 위수가 유한한 원소가 항등함수뿐인 것은 정확히 $G$의 종류가 p1이거나 pg일 때이다.
:::

:::english
$P_G$, $L_G$, glide reflections with their axes, wallpaper groups, mirrors, principal centers, the number $\operatorname{r}(G)$ of reflection directions, the type of a wallpaper group, and the rectangular and rhombic shapes of a lattice with respect to a reflection are as in the earlier entries. An orthogonal matrix of determinant $-1$ is called a reflection matrix.

Let $G$ be a wallpaper group and $m = |P_G \cap \operatorname{SO}(2)|$. The number $m$ is one of $1$, $2$, $3$, $4$, $6$.

1. (**Decision table**) If $P_G$ contains no reflection matrix, the type of $G$ is p1, p2, p3, p4, p6 for $m = 1, 2, 3, 4, 6$ respectively. If $P_G$ contains a reflection matrix, then all the conditions hold in exactly one row of the table below, and the type of $G$ is the one in that row.

   | $m$ | $\operatorname{r}(G)$ | Further condition | Type |
   |---|---|---|---|
   | $1$ | $0$ | | $\mathrm{pg}$ |
   | $1$ | $1$ | every axis of a glide reflection is a mirror | $\mathrm{pm}$ |
   | $1$ | $1$ | some axis of a glide reflection is not a mirror | $\mathrm{cm}$ |
   | $2$ | $0$ | | $\mathrm{pgg}$ |
   | $2$ | $1$ | | $\mathrm{pmg}$ |
   | $2$ | $2$ | every principal center lies on a mirror | $\mathrm{pmm}$ |
   | $2$ | $2$ | some principal center lies on no mirror | $\mathrm{cmm}$ |
   | $3$ | $3$ | every principal center lies on a mirror | $\mathrm{p3m1}$ |
   | $3$ | $3$ | some principal center lies on no mirror | $\mathrm{p31m}$ |
   | $4$ | $4$ | | $\mathrm{p4m}$ |
   | $4$ | $2$ | | $\mathrm{p4g}$ |
   | $6$ | $6$ | | $\mathrm{p6m}$ |

2. (**Fourfold centers**) Let $m = 4$ and let $P_G$ contain a reflection matrix. If $G$ has type p4m, every principal center lies on a mirror; if it has type p4g, no principal center lies on a mirror. Hence a single principal center decides between the two.
3. (**Deciding by the shape of the lattice**) Let $m$ be $1$ or $2$ and let $M \in P_G$ be a reflection matrix. The lattice $L_G$ is rhombic with respect to $M$ exactly when $G$ has type cm or cmm.
4. (**Wallpaper groups without elements of finite order**) The identity is the only element of finite order in $G$ exactly when $G$ has type p1 or pg.
:::

## 직관

벽지 앞에 서서 종류를 맞히는 순서로 읽으면 됩니다. 처음에는 돌려 봅니다. 돌려서 제자리에 포개지는 각 가운데 가장 작은 것이 180도인지, 120도인지, 90도인지, 60도인지, 아니면 돌릴 수 없는지를 봅니다. 이것이 $m$입니다. 다음에는 뒤집어 봅니다. 무늬를 뒷면에서 본 것이 앞면과 같은 무늬로 보이지 않으면 반사행렬이 없는 것이고, 이름은 바로 정해집니다.

뒤집을 수 있으면 거울을 찾습니다. 거울이 있는 방향이 몇 가지인지 세면 pg, pgg, pmg, p4m, p4g, p6m의 이름이 정해집니다. 남는 것은 세 쌍입니다. pm과 cm, pmm과 cmm, p3m1과 p31m입니다.

세 쌍은 거울이 놓인 자리로 갈립니다. cm과 cmm의 무늬는 엇갈려 쌓은 모양입니다. 거울과 거울 사이의 한가운데를 지나는 직선을 따라 반 칸 밀며 뒤집어도 무늬가 포개집니다. 그 직선은 거울이 아닙니다. cmm에서는 그런 직선들이 만나는 자리에 거울을 비껴간 180도 회전의 중심이 생깁니다. p31m에서는 거울이 만드는 정삼각형의 한가운데에 거울이 지나지 않는 120도 회전의 중심이 있습니다.

눈으로 볼 때 가장 놓치기 쉬운 것은 미끄럼 반사입니다. 거울이 하나도 없는데 뒤집은 그림이 있다면 어딘가에 미끄럼 반사가 있습니다. 발자국이나 엇갈린 나뭇잎 같은 무늬에서 찾아보면 감이 옵니다.

## 증명

:::idea
표의 조건은 모두 아핀 켤레로 옮겨도 바뀌지 않는다. 그러므로 열일곱 모형에서만 확인하면 된다. 모형에서 거울과 회전의 중심이 어디에 있는지는 앞에서 계산해 두었다.
:::

:::hint[(1)의 pm 과 cm]
cm의 $(W, (1, 0))$의 축은 어느 직선인가? 그 직선이 거울의 목록에 있는가?
:::

:::hint[(4)]
$m \ge 2$이면 회전이 있다. $m = 1$인 네 모형에서 위수가 $2$인 원소를 찾아라. 미끄럼 반사를 제곱하면 무엇이 되는가?
:::

:::proof
$G$의 종류가 가리키는 모형을 $H$라 하자. $H = \psi G\psi^{-1}$인 $\psi(x) = Sx + s$가 있고, $G$와 $H$는 동형이다.

**조건은 옮겨도 같다.** $m$과 $\operatorname{r}$의 값은 두 군에서 같고, $|P_G| = |P_H|$이므로 점군에 반사행렬이 있는지도 같다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (3)). 전단사 $\psi$는 $G$의 거울 전체를 $H$의 거울 전체로, 미끄럼 반사의 축 전체를 $H$의 것으로, $m \ge 2$일 때 으뜸 중심 전체를 $H$의 것으로 옮긴다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (2). $\psi^{-1}$에도 같은 것을 쓴다). 따라서 표의 "더 볼 것"의 조건도 $G$에서 성립하는 것은 정확히 $H$에서 성립할 때이다.

**1의 증명.** 위에 의해 $G$가 열일곱 모형 가운데 하나일 때 보면 된다. 모형 $\operatorname{Wp}(L, m)$과 $\operatorname{Wp}(L, m, M, w)$의 점군은 각각 $\mathrm{Cp}_m$과 $\mathrm{Cp}_m \cup \mathrm{Cp}_mM$이므로([[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)) $m$은 둘째 자리의 수이고, 반사행렬이 없는 모형은 p1, p2, p3, p4, p6뿐이다. 나머지 열두 모형의 $\operatorname{r}$의 값은 표와 같다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (4)). $m$과 $\operatorname{r}$의 값이 같은 것은 pm과 cm, pmm과 cmm, p3m1과 p31m의 세 쌍뿐이고, 한 쌍의 두 조건은 서로의 부정이다. 그러므로 세 쌍에서 조건을 확인하면 된다.

*pm과 cm.* [[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]]의 (3)을 쓴다. pm의 미끄럼 반사는 $k \ne 0$인 $(K, (k, l))$이고 미끄럼 벡터는 $(k, 0)$이다. 축은 $(K, (0, l))$의 고정점 전체이고 $(K, (0, l))$은 pm의 반사이므로 축은 거울이다. cm의 $(W, (1, 0))$은 미끄럼 벡터가 $(\tfrac{1}{2}, \tfrac{1}{2})$인 미끄럼 반사이고, 축은 $(W, (\tfrac{1}{2}, -\tfrac{1}{2}))$의 고정점 전체, 곧 $x_1 - x_2 = \tfrac{1}{2}$인 직선이다. cm의 거울은 정수 $k$에 대한 $x_1 - x_2 = k$이므로 이 축은 거울이 아니다.

*pmm과 cmm.* 두 군에서 으뜸 중심 전체는 직교행렬 부분이 $\operatorname{Rt}(\pi) = -I$인 원소의 고정점 전체이다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (1)). [[wallpaper-groups-of-type-d2|반 바퀴 회전과 반사가 있는 벽지군]]의 (4)에 의해 이것은 $\tfrac{1}{2}\mathbb{Z}^2$이고, pmm에서는 모두 거울 위에 있으며, cmm에서는 $(\tfrac{1}{2}, 0)$이 거울 위에 있지 않다.

*p3m1과 p31m.* 으뜸 중심 전체는 직교행렬 부분이 $\operatorname{Rt}(2\pi/3)$인 원소의 고정점 전체이다([[invariants-of-wallpaper-groups|벽지군의 불변량]]의 (1)). [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (5)에 의해 p3m1에서는 모두 거울 위에 있고, p31m에서는 $\tfrac{1}{3}(a_1 - a_2)$가 거울 위에 있지 않다.

**2의 증명.** 표에 의해 종류는 p4m이거나 p4g이다. 모형에서 으뜸 중심 전체는 직교행렬 부분이 $\operatorname{Rt}(\pi/2)$인 원소의 고정점 전체이고, p4m에서는 모두 거울 위에 있으며 p4g에서는 하나도 거울 위에 있지 않다([[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (5)). $\psi$가 으뜸 중심과 거울을 옮기므로 $G$에서도 같다.

**3의 증명.** [[thirteen-arithmetic-classes|열세 산술류]]의 (3)의 (iii)에 의해 $L_G$가 $M$에 대하여 마름모 꼴인 것은 정확히 $G$의 산술류가 D1c이거나 D2c일 때이다. $G$의 산술류는 $H$의 것과 같고, 산술류가 D1c인 모형은 cm뿐, D2c인 모형은 cmm뿐이다([[seventeen-wallpaper-groups|벽지군은 열일곱 가지]]의 표).

**4의 증명.** 동형사상은 원소의 위수를 지키므로 $H$에서 보면 된다. $m \ge 2$이면 $(\operatorname{Rt}(2\pi/m), 0) \in H$의 위수는 $m$이다. pm의 $(K, 0)$과 cm의 $(W, 0)$의 위수는 $2$이다. p1의 원소는 모두 평행이동이고, $0$이 아닌 $b$와 자연수 $k$에서 $(I, b)^k = (I, kb)$는 항등함수가 아니다. pg의 원소 $g$는 평행이동이거나 미끄럼 반사이다([[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]]의 (3)). 미끄럼 반사이면 $g^2$은 $0$이 아닌 벡터만큼의 평행이동이므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (5)) 위수가 무한하다. $g$의 위수가 유한하면 $g^2$의 위수도 유한하므로 $g$의 위수는 무한하다.
:::

## 예시와 반례

:::example[거울의 방향이 바뀐 pmg]
$G = \operatorname{Wp}(\mathbb{Z}^2, 2, K, \tfrac{1}{2}e_2)$를 봅시다. $w = \tfrac{1}{2}e_2$이면 $w - (-I)w = e_2$이고 $w + Kw = 0$이므로 $G$는 벽지군입니다([[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)). $m = 2$이고 반사행렬은 $K$와 $-K$입니다. $K$에 딸린 벡터는 $(k, l + \tfrac{1}{2})$이고 $k = 0$이면 $(K, (0, l + \tfrac{1}{2}))$은 반사입니다. $-K$에 딸린 벡터도 $(k, l + \tfrac{1}{2})$인데 둘째 성분이 $0$이 될 수 없으므로 반사가 없습니다. $\operatorname{r}(G) = 1$이므로 종류는 pmg입니다. 모형 pmg에서는 반사가 있는 행렬이 $-K$였습니다. 두 축의 이름을 바꾸면 겹치는 것이 당연하고, 판정표는 좌표를 바꾸지 않고도 답을 줍니다.
:::

:::counterexample[미끄럼 반사가 있다고 pg 나 cm 인 것은 아니다]
pm에도 $(K, (1, 0))$이라는 미끄럼 반사가 있습니다. 거울에 비춘 다음 그 거울을 따라 한 칸 민 것입니다. 이런 미끄럼 반사는 축이 거울이므로 새로운 것을 알려 주지 않습니다. 판정표가 "미끄럼 반사가 있는가"가 아니라 "축이 거울이 아닌 것이 있는가"를 묻는 까닭입니다.
:::

:::counterexample[중심 하나만 보고 p3m1 이라 하면]
p31m에서 원점은 120도 회전의 중심이고 거울 위에 있습니다. 이 중심 하나만 보고 p3m1이라고 하면 틀립니다. p31m에는 거울을 비껴간 중심 $\tfrac{1}{3}(a_1 - a_2)$도 있기 때문입니다. 네 겹 회전에서는 (2)에 의해 중심 하나로 충분하지만, 세 겹 회전에서는 $L_G$만큼 옮겨 겹치지 않는 중심을 적어도 둘 보아야 합니다. p31m에서 그런 세 중심 가운데 거울 위에 있는 것은 하나뿐이므로, 둘을 보아 모두 거울 위에 있으면 p3m1이고 하나라도 아니면 p31m입니다.
:::

## 확인 질문

:::check[p4g 의 거울 위에 있는 회전의 중심이 있는가?]
있습니다. $(\tfrac{1}{2}, 0)$은 p4g에서 180도 회전의 중심이고, $x_1 - x_2 = \tfrac{1}{2}$인 거울 위에 있습니다. 그래도 (2)와 어긋나지 않습니다. p4g의 으뜸 중심은 위수가 $4$인 회전의 중심이고, $(\tfrac{1}{2}, 0)$은 위수가 $2$인 회전의 중심일 뿐입니다. 판정할 때는 가장 큰 회전의 중심을 골라야 합니다.
:::

:::check[거울이 한 방향으로만 있고 180도 회전이 있는 벽지군의 종류는 무엇인가?]
pmg입니다. $\operatorname{r}(G) = 1$이고 $m$은 짝수입니다. 표에서 $\operatorname{r}(G) = 1$인 줄의 $m$은 $1$과 $2$뿐이므로 $m = 2$이고 종류는 pmg입니다. 180도 회전이 없다면 pm과 cm이 남습니다.
:::
