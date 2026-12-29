---
title: 벽지군의 불변량
title_en: Invariants of Wallpaper Groups
aliases: [반사 방향의 수, 으뜸 중심, 벽지군의 거울, number of reflection directions, invariants of wallpaper groups, mirrors and centers of a wallpaper group]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "벽지군에서 거울이 놓인 방향의 수를 센다. 이 수와 산술류는 군으로서 동형인 벽지군에서 같다. 열일곱 모형에서 두 값을 구하면 산술류와 이 수의 짝이 모두 다르므로, 열일곱 모형 가운데 서로 다른 둘은 동형이 아니다. 아핀변환이 거울, 미끄럼 반사의 축, 가장 큰 회전의 중심을 그대로 옮긴다는 것도 보인다."
requires: [order-of-an-element, group-isomorphism, euclidean-group, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, wallpaper-groups-with-rotations-only, wallpaper-groups-of-type-d1, wallpaper-groups-of-type-d2, wallpaper-groups-with-many-reflections, isomorphic-crystallographic-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, p.153; Theorem 12.23 아래 글, p.154"
    checked: original
    note: "출처의 표는 17개의 벽지군마다 점군, 격자의 모양, 반사와 미끄럼 반사 가운데 무엇이 있는지를 적는다. 여기서는 반사와 미끄럼 반사의 칸 대신 반사가 있는 방향의 수를 세고, 이 수가 추상군의 불변량임을 증명한다. 증명은 여기서 적은 것이다. 표에서 p3m1 과 p31m, p4m 과 p4g 는 각각 한 줄에 있고, 출처는 p.154 에서 회전의 중심이 반사축 위에 있는지로 둘을 가른다. 반례 '반사 방향의 수만으로는 모자란다'의 p31m 과 p3m1 을 여기서는 산술류로 가른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$은 [[euclidean-group|유클리드 군]], $\operatorname{Rt}(\theta)$, 회전, 반사, 미끄럼 반사와 그 축은 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 벽지군, 아핀 켤레, 산술류는 [[wallpaper-group|벽지군과 산술류]], $K$와 $W$는 [[thirteen-arithmetic-classes|열세 산술류]]의 것이다. 열일곱 모형은 [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (6)의 표에 있는 군이다. 위수는 [[order-of-an-element|원소의 위수]]이다. $G$는 벽지군이다.

**반사 방향의 수.** $\det A = -1$이고, 직교행렬 부분이 $A$이며 위수가 $2$인 원소가 $G$에 있는 $A \in P_G$의 개수를 $\operatorname{r}(G)$로 쓰고 $G$의 **반사 방향의 수**라 한다.

**거울과 으뜸 중심.** $g \in G$가 반사일 때 $g$의 고정점 전체인 직선을 $G$의 **거울**이라 한다. $m = |P_G \cap \operatorname{SO}(2)|$이고 $m \ge 2$일 때, 직교행렬 부분의 행렬식이 $1$이고 위수가 $m$인 $G$의 원소의 고정점을 $G$의 **으뜸 중심**이라 한다.

다음이 성립한다.

1. (**뜻**)
   - (i) $G$의 두 거울이 평행한 것은 정확히 두 반사의 직교행렬 부분이 같을 때이다. 여기서 같은 직선도 평행한 것으로 본다. 따라서 거울을 평행한 것끼리 묶으면 묶음은 $\operatorname{r}(G)$개이고, $\operatorname{r}(G) = 0$인 것은 정확히 $G$에 반사가 없을 때이다.
   - (ii) $m = |P_G \cap \operatorname{SO}(2)| \ge 2$이면 $G$의 으뜸 중심 전체는 직교행렬 부분이 $\operatorname{Rt}(2\pi/m)$인 $G$의 원소의 고정점 전체이고, 공집합이 아니다.
2. (**옮기기**) $G'$도 벽지군이고 가역인 $2 \times 2$ 행렬 $S$와 $s \in \mathbb{R}^2$에 대하여 $\psi(x) = Sx + s$이며 $G' = \psi G\psi^{-1}$이라 하자. $g \in G$이고 $g' = \psi \circ g \circ \psi^{-1}$이라 하자.
   - (i) $g$가 반사인 것은 정확히 $g'$이 반사일 때이고, 그때 $\psi$는 $g$의 거울을 $g'$의 거울로 옮긴다.
   - (ii) $g$가 미끄럼 반사인 것은 정확히 $g'$이 미끄럼 반사일 때이고, 그때 $\psi$는 $g$의 축을 $g'$의 축으로 옮긴다.
   - (iii) $|P_G \cap \operatorname{SO}(2)| \ge 2$이면 $\psi$는 $G$의 으뜸 중심 전체를 $G'$의 으뜸 중심 전체로 옮긴다.
3. (**불변량**) 벽지군 $G$와 $G'$이 [[group-isomorphism|동형]]이면 두 군의 산술류가 같고
   $$
   \begin{aligned}
   |P_G| &= |P_{G'}|, \\
   |P_G \cap \operatorname{SO}(2)| &= |P_{G'} \cap \operatorname{SO}(2)|, \\
   \operatorname{r}(G) &= \operatorname{r}(G')
   \end{aligned}
   $$
   이다.
4. (**값**) 열일곱 모형의 반사 방향의 수는 다음과 같다.

   | 산술류 | 군과 $\operatorname{r}$의 값 |
   |---|---|
   | C1, C2, C3, C4, C6 | p1, p2, p3, p4, p6 모두 $0$ |
   | D1p | pm $1$, pg $0$ |
   | D1c | cm $1$ |
   | D2p | pmm $2$, pmg $1$, pgg $0$ |
   | D2c | cmm $2$ |
   | D3a | p31m $3$ |
   | D3b | p3m1 $3$ |
   | D4 | p4m $4$, p4g $2$ |
   | D6 | p6m $6$ |

5. (**열일곱 모형은 서로 다르다**) 열일곱 모형 가운데 서로 다른 둘은 산술류가 다르거나 반사 방향의 수가 다르다. 따라서 동형이 아니고, 아핀 켤레도 아니다.
:::

:::english
$(A, b)$, $\operatorname{E}(2)$, $\operatorname{lin}$, $\operatorname{Rt}(\theta)$, rotations, reflections, glide reflections with their axes, $P_G$, wallpaper groups, affine conjugacy, arithmetic classes, $K$ and $W$ are as in the earlier entries. The seventeen models are the groups in the table of (6) of "Wallpaper Groups with Many Reflections and the Seventeen Models". Let $G$ be a wallpaper group.

**Number of reflection directions.** We write $\operatorname{r}(G)$ for the number of $A \in P_G$ with $\det A = -1$ such that $G$ has an element of order $2$ with orthogonal part $A$, and call it the **number of reflection directions** of $G$.

**Mirrors and principal centers.** When $g \in G$ is a reflection, the line of its fixed points is called a **mirror** of $G$. When $m = |P_G \cap \operatorname{SO}(2)|$ and $m \ge 2$, the fixed point of an element of $G$ of order $m$ whose orthogonal part has determinant $1$ is called a **principal center** of $G$.

The following hold.

1. (**Meaning**)
   - (i) Two mirrors of $G$ are parallel exactly when the two reflections have the same orthogonal part; equal lines count as parallel. Hence the mirrors fall into $\operatorname{r}(G)$ classes of parallel lines, and $\operatorname{r}(G) = 0$ exactly when $G$ contains no reflection.
   - (ii) If $m = |P_G \cap \operatorname{SO}(2)| \ge 2$, the set of principal centers of $G$ is the set of fixed points of the elements of $G$ with orthogonal part $\operatorname{Rt}(2\pi/m)$, and it is not empty.
2. (**Transport**) Let $G'$ also be a wallpaper group, let $\psi(x) = Sx + s$ with $S$ an invertible $2 \times 2$ matrix and $s \in \mathbb{R}^2$, and let $G' = \psi G\psi^{-1}$. Let $g \in G$ and $g' = \psi \circ g \circ \psi^{-1}$.
   - (i) $g$ is a reflection exactly when $g'$ is, and then $\psi$ carries the mirror of $g$ onto the mirror of $g'$.
   - (ii) $g$ is a glide reflection exactly when $g'$ is, and then $\psi$ carries the axis of $g$ onto the axis of $g'$.
   - (iii) If $|P_G \cap \operatorname{SO}(2)| \ge 2$, then $\psi$ carries the set of principal centers of $G$ onto that of $G'$.
3. (**Invariants**) If the wallpaper groups $G$ and $G'$ are isomorphic, they have the same arithmetic class and
   $$
   \begin{aligned}
   |P_G| &= |P_{G'}|, \\
   |P_G \cap \operatorname{SO}(2)| &= |P_{G'} \cap \operatorname{SO}(2)|, \\
   \operatorname{r}(G) &= \operatorname{r}(G').
   \end{aligned}
   $$
4. (**Values**) The numbers of reflection directions of the seventeen models are as follows.

   | Arithmetic class | Groups and values of $\operatorname{r}$ |
   |---|---|
   | C1, C2, C3, C4, C6 | p1, p2, p3, p4, p6, all $0$ |
   | D1p | pm $1$, pg $0$ |
   | D1c | cm $1$ |
   | D2p | pmm $2$, pmg $1$, pgg $0$ |
   | D2c | cmm $2$ |
   | D3a | p31m $3$ |
   | D3b | p3m1 $3$ |
   | D4 | p4m $4$, p4g $2$ |
   | D6 | p6m $6$ |

5. (**The seventeen models are distinct**) Any two different models differ in the arithmetic class or in the number of reflection directions. Hence they are not isomorphic, and not affinely conjugate.
:::

## 직관

두 무늬의 군이 다르다는 것을 보이려면, 한쪽을 다른 쪽으로 옮기는 방법을 하나씩 시험해서 모두 실패한다고 말할 수는 없습니다. 방법이 무한히 많기 때문입니다. 대신 어떤 방법으로 옮겨도 변하지 않는 수를 하나 찾아서 두 무늬에서 값이 다르다는 것을 보입니다.

여기서 찾은 수는 거울의 방향이 몇 가지인가입니다. 벽지군에 거울이 하나 있으면 평행이동으로 옮긴 거울도 있어서 거울의 수는 언제나 무한합니다. 그래서 거울을 그대로 세지 않고, 나란한 거울을 하나로 묶어 방향만 셉니다. 점군이 유한하므로 이 수는 유한합니다.

점군에 반사행렬이 있다는 것과 군에 진짜 거울이 있다는 것은 다른 말입니다. 점군은 "뒤집는 방향이 있다"까지만 말합니다. 뒤집으면서 반드시 조금 밀어야 한다면 점군에는 반사행렬이 있어도 거울은 없습니다. pm과 pg의 점군은 같지만 pg에서는 언제나 반 칸을 밀어야 합니다. $\operatorname{r}(G)$는 바로 이 차이를 셉니다.

이 수를 추상군이 안다는 것이 (3)입니다. 밀지 않고 뒤집는 것은 두 번 하면 제자리로 오므로 위수가 $2$이고, 밀면서 뒤집는 것은 두 번 하면 앞으로 나아가 있습니다. 위수는 곱셈표만으로 알 수 있습니다. 위수가 $2$인 것 가운데에는 반 바퀴 회전도 있지만, 동형사상은 직교행렬 부분의 행렬식을 지키므로 둘은 섞이지 않습니다.

## 증명

:::idea
동형인 벽지군은 아핀 켤레이고, 좌표를 바꾸는 $\psi(x) = Sx + s$는 직교행렬 부분을 $A$에서 $SAS^{-1}$로 바꾼다. 이때 위수, 행렬식, 고정점이 있는지는 바뀌지 않는다. 모형에서의 값은 앞 항목들에서 이미 구했다.
:::

:::hint[(2)의 (ii)]
미끄럼 반사 $g$의 축은 $g$가 미끄럼 벡터만큼 미는 점의 모임이다. 미끄럼 벡터는 $g^2$에서 읽을 수 있다.
:::

:::hint[(3)]
$A$를 $SAS^{-1}$로 보내는 함수는 $P_G$에서 $P_{G'}$으로의 전단사이다. 세려는 $A$가 세려는 행렬로 가는지 보아라.
:::

:::proof
[[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)에 의해, $\det \operatorname{lin}(g) = -1$인 $g$는 고정점이 있으면 반사이고 없으면 미끄럼 반사이며, 같은 항목의 (6)에 의해 위수가 $2$인 것은 정확히 반사일 때이다.

**1의 증명.** (i) 반사 $(A, a)$의 거울 위의 점 $p$를 잡으면 고정점 전체는 $\{p + x : Ax = x\}$이다. 따라서 두 거울이 평행한 것은 정확히 두 직교행렬 부분이 고정하는 벡터 전체가 같을 때이다. 반사행렬은 고정하는 벡터의 직선 $\{tu : t \in \mathbb{R}\}$ 위에서 항등이고 그에 수직인 벡터의 부호를 바꾸므로([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)) 이 직선으로 정해진다. 그러므로 두 거울이 평행한 것은 정확히 직교행렬 부분이 같을 때이고, 묶음마다 $\operatorname{r}(G)$에서 세는 $A$가 하나씩 대응한다.

(ii) $P_G$는 유한군이므로([[wallpaper-group|벽지군과 산술류]]의 (1)) $P_G \cap \operatorname{SO}(2)$는 원소가 $m$개인 $\operatorname{SO}(2)$의 유한한 부분군이고, $R = \operatorname{Rt}(2\pi/m)$이 생성한다([[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (1), (2)). $G$의 원소 $g$가 점 $p$를 고정하고 $\det \operatorname{lin}(g) = 1$이라 하자. 자연수 $k$에서 $g^k$은 $p$를 고정하고 $\operatorname{lin}(g^k) = \operatorname{lin}(g)^k$이다([[euclidean-group|유클리드 군]]의 (2)). $p$를 고정하고 직교행렬 부분이 $I$인 강체 운동은 항등함수뿐이므로 $g$의 위수와 $\operatorname{lin}(g)$의 위수는 같다.

$\operatorname{lin}(g) = R$인 $g \in G$가 있고, $m \ge 2$이므로 $g$는 회전이고 고정점 $p$가 하나 있다. $R$의 위수는 $m$이므로 $g$의 위수도 $m$이고 $p$는 으뜸 중심이다. 거꾸로 $p$가 으뜸 중심이면 $\det \operatorname{lin}(g) = 1$, 위수가 $m$이고 $p$를 고정하는 $g \in G$가 있다. $\operatorname{lin}(g)$는 원소가 $m$개인 군 $P_G \cap \operatorname{SO}(2)$의 위수가 $m$인 원소이므로 그 군을 생성한다. 곧 $\operatorname{lin}(g)^k = R$인 자연수 $k$가 있고, $g^k \in G$는 $p$를 고정하며 직교행렬 부분이 $R$이다.

**2의 증명.** $\operatorname{lin}(g') = S\operatorname{lin}(g)S^{-1}$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (6)) 두 직교행렬 부분의 행렬식은 같다. $g'(\psi(x)) = \psi(g(x))$이고 $\psi$는 전단사이므로, $x$가 $g$의 고정점인 것은 정확히 $\psi(x)$가 $g'$의 고정점일 때이다. 곧 $\psi$는 $g$의 고정점 전체를 $g'$의 고정점 전체로 옮긴다. 이것과 처음에 적은 판정에서 (i)과 (ii)의 앞부분이 나온다.

(ii)의 뒷부분을 보자. $g = (A, a)$가 미끄럼 반사이고 $c$가 그 미끄럼 벡터라 하자. $g$의 축은 $(A, a - c)$의 고정점 전체이므로 $\{x : g(x) = x + c\}$이고, $g^2 = (I, 2c)$이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4), (5)). $y$, $v \in \mathbb{R}^2$이면 $\psi(y + v) = \psi(y) + Sv$이므로 $g'^2 = \psi \circ g^2 \circ \psi^{-1} = (I, 2Sc)$이고, $g'$의 미끄럼 벡터는 $Sc$이다. 또 $g(x) = x + c$인 것은 정확히 $g'(\psi(x)) = \psi(x) + Sc$일 때이다. 따라서 $\psi$는 $g$의 축을 $g'$의 축으로 옮긴다.

(iii) 아핀 켤레인 두 벽지군의 산술류는 같으므로 $|P_G \cap \operatorname{SO}(2)| = |P_{G'} \cap \operatorname{SO}(2)|$이다([[wallpaper-group|벽지군과 산술류]]의 (3)). $g$를 $g'$으로 보내는 함수는 $G$에서 $G'$으로의 동형사상이므로([[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]의 (1)) 위수를 지키고, 위에서 본 대로 직교행렬 부분의 행렬식을 지키며, $\psi$는 $g$의 고정점을 $g'$의 고정점으로 옮긴다. 그러므로 $G$의 으뜸 중심은 $G'$의 으뜸 중심으로 가고, $\psi^{-1}$에 대해서도 마찬가지이다.

**3의 증명.** 벽지군은 $\operatorname{E}(2)$의 결정학적 군이다([[wallpaper-group|벽지군과 산술류]]의 (1)). 동형사상 $\Phi : G \to G'$에 대하여 [[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]의 (2)의 $\psi(x) = Sx + s$를 잡으면 $G' = \psi G\psi^{-1}$이다. 따라서 두 군의 산술류가 같고, $|P_G| = |P_{G'}|$이며 회전의 수도 같다([[wallpaper-group|벽지군과 산술류]]의 (3)). $P_{G'} = SP_GS^{-1}$이므로 $A$를 $SAS^{-1}$로 보내는 함수는 $P_G$에서 $P_{G'}$으로의 전단사이고 행렬식을 지킨다. 직교행렬 부분이 $A$이고 위수가 $2$인 원소가 $G$에 있는 것은 정확히 직교행렬 부분이 $SAS^{-1}$이고 위수가 $2$인 원소가 $G'$에 있을 때이다([[isomorphic-crystallographic-groups|동형인 결정학적 군과 아핀 켤레]]의 (5)). 그러므로 이 전단사는 $\operatorname{r}(G)$에서 세는 행렬을 $\operatorname{r}(G')$에서 세는 행렬로 옮기고, 두 수는 같다.

**4의 증명.** p1, p2, p3, p4, p6은 [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 표의 군이고, 점군에 행렬식이 $-1$인 행렬이 없으므로 값은 $0$이다.

pm과 pg의 점군은 $\{I, K\}$, cm의 점군은 $\{I, W\}$이다. pm의 $(K, 0)$과 cm의 $(W, 0)$은 위수가 $2$이고, pg에는 위수가 $2$인 원소가 없다([[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]]의 (3)). 값은 차례로 $1$, $0$, $1$이다.

pmm, pmg, pgg의 점군의 반사행렬은 $K$, $-K$이고 cmm의 것은 $W$, $-W$이다. [[wallpaper-groups-of-type-d2|반 바퀴 회전과 반사가 있는 벽지군]]의 (3)에서 위수가 $2$인 원소가 있는 것의 수는 차례로 $2$, $1$, $0$, $2$이다.

나머지 다섯 군의 점군은 $\mathrm{Cp}_m \cup \mathrm{Cp}_mM$의 꼴이고([[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (7)) 반사행렬은 $m$개이다. [[wallpaper-groups-with-many-reflections|회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형]]의 (4)에 의해 p31m과 p3m1에서 $3$, p4m에서 $4$, p6m에서 $6$이고, p4g에서는 $W$와 $-W$의 $2$이다.

**5의 증명.** (4)의 표에서 산술류가 같은 군은 한 줄에 있다. 군이 둘 이상인 줄은 D1p, D2p, D4이고, 그 안에서 값은 $1$과 $0$, $2$와 $1$과 $0$, $4$와 $2$로 서로 다르다. 첫째 줄의 다섯 군의 산술류는 서로 다르다. 따라서 (3)에 의해 서로 다른 두 모형은 동형이 아니고, 아핀 켤레인 군은 동형이므로([[wallpaper-group|벽지군과 산술류]]의 (2)) 아핀 켤레도 아니다.
:::

## 예시와 반례

:::example[pmg 와 pgg 를 손으로 견주기]
두 군의 점군은 모두 $\{I, -I, K, -K\}$이고 격자는 $\mathbb{Z}^2$입니다. $-K$는 $(x_1, x_2)$를 $(-x_1, x_2)$로 보냅니다. pmg에서 $-K$에 딸린 벡터는 $(k + \tfrac{1}{2}, l)$이고, $l = 0$이면 $(-K, (k + \tfrac{1}{2}, 0))$은 $x_1 = \tfrac{k}{2} + \tfrac{1}{4}$인 직선에 대한 반사입니다. pgg에서는 $-K$에 딸린 벡터가 $(k + \tfrac{1}{2}, l + \tfrac{1}{2})$이므로 둘째 성분이 $0$이 될 수 없고, 두 번 하면 언제나 $(0, 2l + 1)$만큼 밀립니다. $\operatorname{r}$의 값이 $1$과 $0$으로 갈리는 까닭입니다.
:::

:::counterexample[반사 방향의 수만으로는 모자란다]
pm, cm, pmg의 반사 방향의 수는 모두 $1$이고, p31m과 p3m1의 것은 모두 $3$입니다. p31m과 p3m1은 점군의 원소의 수도 $6$으로 같습니다. 이 둘을 가르는 것은 산술류입니다. 격자와 점군이 서로 어떻게 놓였는지를 함께 보아야 합니다.
:::

:::counterexample[행렬식 조건을 빼면]
정의에서 $\det A = -1$이라는 조건을 빼고 위수가 $2$인 원소의 직교행렬 부분을 모두 세면 다른 수가 됩니다. pgg에는 반사가 없지만 $(-I, 0)$의 위수가 $2$이므로 그렇게 센 수는 $1$입니다. 이 값을 보고 거울이 있다고 하면 틀립니다.
:::

## 확인 질문

:::check[벽지군 $G$에서 $\operatorname{r}(G)$가 $m = |P_G \cap \operatorname{SO}(2)|$보다 클 수 있는가?]
없습니다. $P_G$에 반사행렬 $M$이 있으면 반사행렬은 모두 $A \in P_G \cap \operatorname{SO}(2)$에 대한 $AM$의 꼴이므로 정확히 $m$개이고, $\operatorname{r}(G)$는 그 가운데 일부의 개수입니다. 반사행렬이 없으면 $\operatorname{r}(G) = 0$입니다. pg, pmg, pgg, p4g에서는 $\operatorname{r}(G)$가 $m$보다 작습니다.
:::

:::check[p4g 의 거울은 어느 방향으로 놓여 있는가?]
두 방향이고 서로 수직입니다. 반사가 있는 행렬은 $W$와 $-W$이고, $W$가 고정하는 벡터는 $(1, 1)$의 실수배, $-W$가 고정하는 벡터는 $(1, -1)$의 실수배입니다. 좌표축과 나란한 거울은 없습니다.
:::
