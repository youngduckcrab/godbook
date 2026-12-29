---
title: 회전이 셋 이상이고 반사가 있는 벽지군과 열일곱 모형
title_en: Wallpaper Groups with Many Reflections and the Seventeen Models
aliases: [p3m1, p31m, p4m, p4g, p6m, p4mm, p4gm, p6mm, 열일곱 모형, 벽지군의 모형 목록, wallpaper groups p3m1 p31m p4m p4g p6m]
kind: theorem
field: geometry
msc: ["20H15", "51F15"]
level: undergrad
summary: "점군에 위수 3, 4, 6 인 회전과 반사가 함께 있는 벽지군은 p4m, p4g, p6m, p3m1, p31m 가운데 하나와 아핀 켤레이다. p3m1 에서는 위수 3 인 회전의 중심이 모두 거울 위에 있고 p31m 에서는 그렇지 않다. p4m 에서는 위수 4 인 회전의 중심이 모두 거울 위에 있고 p4g 에서는 하나도 거울 위에 있지 않다. 이로써 모든 벽지군은 열일곱 모형 가운데 적어도 하나와 아핀 켤레이다."
requires: [plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, translation-lattice-and-point-group, wallpaper-group, thirteen-arithmetic-classes, translation-part-of-a-wallpaper-group, wallpaper-groups-with-rotations-only, wallpaper-groups-of-type-d1, wallpaper-groups-of-type-d2]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, Table 12.22, Theorem 12.23, p.153; Figure 12.24 와 그 아래 글, p.154"
    checked: original
    note: "p3m1, p31m, p4m, p4g, p6m 의 이름과 점군, 격자의 모양이 표에 있고, 벽지군이 정확히 열일곱이라는 정리가 이어진다. 출처는 증명을 다른 책에 맡긴다. p.154 에서 p3m1 과 p31m 을 세 겹 회전의 중심이 모두 반사축 위에 있는지로, p4m 과 p4g 를 네 겹 회전의 중심이 반사축 위에 있는지로 구별한다. (5)가 그 말의 증명이다. (6)은 열일곱 모형으로 빠짐없다는 것과 산술류가 다른 모형과는 아핀 켤레가 아니라는 것까지만 진술한다. 증명은 모두 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "3.3.1 Triangles, p.83, Figure 3.6, p.84; 3.4.5 Triangle groups, p.92; 3.6.4 Hyperbolic, flat, and elliptic orbifolds, Example 3.6.12, p.105"
    checked: original
    note: "출처는 평면의 삼각형을 변마다 거듭 비추어 타일을 만들고, 그 반사들이 생성하는 삼각형 군을 다룬다. 세 각이 π/2, π/3, π/6 이거나 π/2, π/4, π/4 이거나 모두 π/3 인 경우가 차례로 p6m, p4m, p3m1 이다. 삼각형의 꼭짓점의 안정자가 모두 이면체군이라는 출처의 말은 (5)의 (i)과 맞는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L_G$, $P_G$는 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $\operatorname{Rt}(\theta)$와 반사는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Cp}_m$은 [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]], 벽지군과 아핀 켤레는 [[wallpaper-group|벽지군과 산술류]], $a_1$, $a_2$, $L_{\mathrm{hex}}$, $K$, $W$, $J$와 산술류의 이름은 [[thirteen-arithmetic-classes|열세 산술류]], $\operatorname{Wp}(L, m, M, w)$는 [[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 것이다. $J$는 $a_1$과 $a_2$를 맞바꾸는 반사행렬이다. 다음 다섯 군을 정한다.

| 이름 | 군 | 산술류 |
|---|---|---|
| $\mathbf{p4m}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, 0)$ | $\mathrm{D4}$ |
| $\mathbf{p4g}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D4}$ |
| $\mathbf{p6m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6, J, 0)$ | $\mathrm{D6}$ |
| $\mathbf{p3m1}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, 0)$ | $\mathrm{D3b}$ |
| $\mathbf{p31m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, 0)$ | $\mathrm{D3a}$ |

다섯 군은 모두 벽지군이고 다음이 성립한다.

1. (**D4**) 산술류가 D4인 벽지군은 p4m과 p4g 가운데 적어도 하나와 아핀 켤레이다.
2. (**D6**) 산술류가 D6인 벽지군은 p6m과 아핀 켤레이다.
3. (**D3a와 D3b**) 산술류가 D3a인 벽지군은 p31m과, D3b인 벽지군은 p3m1과 아핀 켤레이다.
4. (**반사가 있는 방향**) p4m, p6m, p3m1, p31m에는 점군의 모든 반사행렬 $A$마다 직교행렬 부분이 $A$이고 위수가 $2$인 원소가 있다. p4g의 점군의 반사행렬은 $K$, $-K$, $W$, $-W$이고, 직교행렬 부분이 $W$나 $-W$이고 위수가 $2$인 원소는 있지만 $K$나 $-K$인 것은 없다.
5. (**회전의 중심과 거울**) $G$가 다섯 군 가운데 하나이고 $m$은 표의 군의 둘째 자리에 있는 수이며 $R = \operatorname{Rt}(2\pi/m)$일 때, $Z_R$를 직교행렬 부분이 $R$인 $G$의 원소의 고정점 전체라 하자. $p \in Z_R$를 지나는 직선에 대한 반사가 $G$에 있는 것은 다음과 같다.
   - (i) p4m, p6m, p3m1에서는 모든 $p \in Z_R$에서 있다.
   - (ii) p4g에서는 어느 $p \in Z_R$에서도 없다.
   - (iii) p31m에서는 정확히 $p \in L_{\mathrm{hex}}$일 때 있다. $\tfrac{1}{3}(a_1 - a_2)$는 $Z_R$에 들지만 $L_{\mathrm{hex}}$에 들지 않는다.
6. (**빠짐없음**) 모든 벽지군은 아래 표에서 자기 산술류의 줄에 있는 군 가운데 적어도 하나와 아핀 켤레이고, 다른 줄에 있는 군과는 아핀 켤레가 아니다. 표에 있는 군은 모두 열일곱이다.

   | 산술류 | 군 |
   |---|---|
   | C1, C2, C3, C4, C6 | 차례로 p1, p2, p3, p4, p6 |
   | D1p | pm, pg |
   | D1c | cm |
   | D2p | pmm, pmg, pgg |
   | D2c | cmm |
   | D3a | p31m |
   | D3b | p3m1 |
   | D4 | p4m, p4g |
   | D6 | p6m |
:::

:::english
$L_G$, $P_G$, $\operatorname{Rt}(\theta)$, reflections, $\mathrm{Cp}_m$, wallpaper groups and affine conjugacy are as in the earlier entries. $a_1$, $a_2$, $L_{\mathrm{hex}}$, $K$, $W$, $J$ and the names of the arithmetic classes are those of "The Thirteen Arithmetic Classes", and $\operatorname{Wp}(L, m, M, w)$ is that of "The Translation Part of a Wallpaper Group". $J$ is the reflection matrix interchanging $a_1$ and $a_2$. We define the following five groups.

| Name | Group | Arithmetic class |
|---|---|---|
| $\mathbf{p4m}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, 0)$ | $\mathrm{D4}$ |
| $\mathbf{p4g}$ | $\operatorname{Wp}(\mathbb{Z}^2, 4, K, \tfrac{1}{2}(e_1 + e_2))$ | $\mathrm{D4}$ |
| $\mathbf{p6m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 6, J, 0)$ | $\mathrm{D6}$ |
| $\mathbf{p3m1}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, 0)$ | $\mathrm{D3b}$ |
| $\mathbf{p31m}$ | $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, 0)$ | $\mathrm{D3a}$ |

All five are wallpaper groups, and the following hold.

1. (**D4**) A wallpaper group of arithmetic class D4 is affinely conjugate to at least one of p4m and p4g.
2. (**D6**) A wallpaper group of arithmetic class D6 is affinely conjugate to p6m.
3. (**D3a and D3b**) A wallpaper group of arithmetic class D3a is affinely conjugate to p31m, and one of class D3b is affinely conjugate to p3m1.
4. (**Directions with reflections**) In p4m, p6m, p3m1 and p31m, for every reflection matrix $A$ of the point group there is an element of order $2$ with orthogonal part $A$. The reflection matrices in the point group of p4g are $K$, $-K$, $W$, $-W$; there are elements of order $2$ with orthogonal part $W$ and $-W$, but none with $K$ or $-K$.
5. (**Centers of rotation and mirrors**) Let $G$ be one of the five groups, let $m$ be the number in the second place of its description in the table, let $R = \operatorname{Rt}(2\pi/m)$, and let $Z_R$ be the set of fixed points of the elements of $G$ with orthogonal part $R$. Whether $G$ contains the reflection in some line through $p \in Z_R$ is as follows.
   - (i) In p4m, p6m and p3m1 it does for every $p \in Z_R$.
   - (ii) In p4g it does for no $p \in Z_R$.
   - (iii) In p31m it does exactly when $p \in L_{\mathrm{hex}}$. The point $\tfrac{1}{3}(a_1 - a_2)$ lies in $Z_R$ but not in $L_{\mathrm{hex}}$.
6. (**Completeness**) Every wallpaper group is affinely conjugate to at least one of the groups in the row of its arithmetic class in the table below, and to no group in another row. The table contains seventeen groups in all.

   | Arithmetic class | Groups |
   |---|---|
   | C1, C2, C3, C4, C6 | p1, p2, p3, p4, p6 respectively |
   | D1p | pm, pg |
   | D1c | cm |
   | D2p | pmm, pmg, pgg |
   | D2c | cmm |
   | D3a | p31m |
   | D3b | p3m1 |
   | D4 | p4m, p4g |
   | D6 | p6m |
:::

## 직관

회전이 많으면 반사의 벡터 $w$를 고를 자유가 거의 없습니다. 원점을 회전의 중심에 두었을 때 $w$는 $w - Rw \in L$을 만족해야 하는데, 이 조건은 $w$ 자신이 회전 중심의 자리라는 말과 같습니다. 회전 중심은 격자만큼의 차이를 무시하면 $m = 3, 4, 6$에서 셋, 둘, 하나뿐입니다. 그래서 후보도 그만큼입니다. 거울에 비친 회전 중심이 다시 회전 중심이어야 한다고 생각하면 자연스럽습니다. 원점에 비추기와 $w$만큼 밀기를 하면 원점은 $w$로 가기 때문입니다.

p4m과 p4g의 차이는 바닥 타일에서 볼 수 있습니다. 정사각형 타일을 바둑판처럼 깔면 네 겹 회전의 중심은 타일의 한가운데와 꼭짓점이고 모두 거울 위에 있습니다. 바람개비가 그려진 타일을 이웃끼리 서로 거울상이 되게 깔면, 바람개비의 축은 거울 위에 있을 수 없습니다. 바람개비 자신이 거울상과 다르기 때문입니다. 이것이 p4g입니다.

p3m1과 p31m은 이름이 비슷해서 자주 뒤바뀝니다. p3m1에서는 거울이 정삼각형 칸의 높이를 따라 놓여 무게중심을 모두 지나고, p31m에서는 정삼각형 칸의 변을 따라 놓여 무게중심을 비껴갑니다. (5)의 (iii)이 이것을 말합니다.

(6)은 빠진 것이 없다는 쪽의 결론입니다. 같은 줄에 있는 군끼리 정말 다른지는 이 진술이 말하지 않습니다.

## 증명

:::idea
$w - Rw \in L$인 $w$는 직교행렬 부분이 $R$인 원소의 고정점의 자리이고, 그 자리는 앞에서 모두 구했다. 남은 후보마다 $w + Mw \in L$을 확인하고, D3a에서는 원점을 다른 회전 중심으로 옮겨 $w$를 없앤다.
:::

:::hint[(3)]
$c = \tfrac{1}{3}(a_1 - a_2)$에서 $Jc = -c$이다. $M = -J$와 $M = J$에서 $w = c$일 때 $w + Mw$는 각각 무엇인가?
:::

:::hint[(5)]
$p$를 지나는 반사가 있는지는 $p - Ap$가 평행이동 성분에 드는지로 알 수 있다. 그 성분은 점군의 모든 반사행렬에서 $w + L$이다.
:::

:::proof
[[translation-part-of-a-wallpaper-group|벽지군의 평행이동 성분]]의 (6), (7), (8)을 쓴다. 표의 $m$에서 $R = \operatorname{Rt}(2\pi/m)$이고 $L$은 표의 격자이다. $w - Rw \in L$인 것은 정확히 $w \in (I - R)^{-1}L$일 때이다. [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 (2)를 $\operatorname{Wp}(L, m)$에 쓰면 이 집합은 다음과 같다. $L = \mathbb{Z}^2$이고 $m = 4$이면 $e_1$이 가장 짧은 벡터이므로 $0$과 $\tfrac{1}{2}(e_1 + e_2)$의 잉여류의 합집합이다. $L = L_{\mathrm{hex}}$이고 $m = 6$이면 $L$이다. $L = L_{\mathrm{hex}}$이고 $m = 3$이면 $a_1$이 가장 짧은 벡터이고 $a_2 = Ra_1$이므로([[thirteen-arithmetic-classes|열세 산술류]]의 (1)), $c = \tfrac{1}{3}(a_1 - a_2)$로 둘 때 $0$, $c$, $-c$의 잉여류의 합집합이다. $\mathbb{R}^2/L$에서 $c + L$의 위수는 $3$이므로, 정수 $j$에 대하여 $jc \in L$인 것은 정확히 $3 \mid j$일 때이다. $J$가 $a_1$과 $a_2$를 맞바꾸므로 $Jc = -c$이다.

$w = 0$인 네 군은 벽지군이다. p4g에서 $w = \tfrac{1}{2}(e_1 + e_2)$는 $w - Rw \in \mathbb{Z}^2$을 만족하고 $w + Kw = e_1 \in \mathbb{Z}^2$이므로 p4g도 벽지군이다.

**1의 증명.** 산술류가 D4인 벽지군은 어떤 $w$에서 벽지군 $\operatorname{Wp}(\mathbb{Z}^2, 4, K, w)$와 아핀 켤레이고, $w$는 $\mathbb{Z}^2$만큼 바꾸면 $0$이거나 $\tfrac{1}{2}(e_1 + e_2)$이다. 차례로 p4m과 p4g이다.

**2의 증명.** 산술류가 D6인 벽지군은 어떤 $w$에서 벽지군 $\operatorname{Wp}(L_{\mathrm{hex}}, 6, J, w)$와 아핀 켤레이고, $w \in L_{\mathrm{hex}}$이므로 이 군은 p6m이다.

**3의 증명.** $L = L_{\mathrm{hex}}$이고 $m = 3$이다. $w$는 $L$만큼 바꾸면 $jc$, $j \in \{0, 1, -1\}$이다.

산술류가 D3b이면 $M = -J$이다. $w + Mw = jc - J(jc) = 2jc \in L$이어야 하므로 $3 \mid 2j$이고 $j = 0$이다. 따라서 p3m1과 아핀 켤레이다.

산술류가 D3a이면 $M = J$이다. $s = jc$로 두자. $s \in (I - R)^{-1}L$이므로 $s - Rs \in L$이고, (7)의 (iv)를 쓸 수 있으며 회전의 성분은 $0$으로 남는다. 새 벡터는
$$
\begin{aligned}
w + s - Js &= jc + jc + jc \\
&= j(a_1 - a_2) \in L
\end{aligned}
$$
이므로 이 군은 p31m이다.

**4의 증명.** (7)의 (ii)에 의해 점군의 모든 반사행렬에서 평행이동 성분은 $w + L$이다. $w = 0$이면 $0 \in w + L$이므로 (6)에 의해 모든 $A$에서 $(A, 0)$의 위수가 $2$이다. p4g에서 $R = \operatorname{Rt}(\pi/2)$이면 $RK = W$이고 $R^2 = -I$이므로 점군의 반사행렬은 $K$, $W$, $-K$, $-W$이다. $a \in \tfrac{1}{2}(e_1 + e_2) + \mathbb{Z}^2$의 두 성분은 모두 $0$이 아니다. $Ka = -a$이면 $a_1 = 0$, $-Ka = -a$이면 $a_2 = 0$이어야 하므로 $K$와 $-K$에 대한 위수 $2$인 원소는 없다. $a = (\tfrac{1}{2}, -\tfrac{1}{2})$은 $Wa = -a$이고 $a = (\tfrac{1}{2}, \tfrac{1}{2})$은 $-Wa = -a$이므로 $W$와 $-W$에 대해서는 있다.

**5의 증명.** $Z_R = (I - R)^{-1}L$이다([[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 (2)). (6)에 의해, $p$를 지나는 직선에 대한 반사가 $G$에 있는 것은 점군의 어떤 반사행렬 $A$에서 $p - Ap \in w + L$일 때이다.

*p6m.* $Z_R = L$이고 $w = 0$이다. $p \in L$이면 $p - Ap \in L$이다.

*p4m과 p4g.* $p \in \mathbb{Z}^2$이면 $p - Ap \in \mathbb{Z}^2$이다. $p = l + \tfrac{1}{2}(e_1 + e_2)$, $l \in \mathbb{Z}^2$이면 $A$가 $\pm K$, $\pm W$ 가운데 무엇이든 $A\tfrac{1}{2}(e_1 + e_2)$의 두 성분은 $\tfrac{1}{2}$이거나 $-\tfrac{1}{2}$이므로 역시 $p - Ap \in \mathbb{Z}^2$이다. 따라서 $w = 0$인 p4m에서는 모든 $p$에서 반사가 있고, $w = \tfrac{1}{2}(e_1 + e_2) \notin \mathbb{Z}^2$인 p4g에서는 없다.

*p3m1과 p31m.* $w = 0$이고 $p = l + jc$, $l \in L$, $j \in \mathbb{Z}$이다. 점군의 반사행렬은 $B \in \mathrm{Cp}_3$에 대하여 p3m1에서 $-BJ$, p31m에서 $BJ$이다. $c - Rc \in L$이고 $B$는 $R$의 거듭제곱이므로 $c - Bc \in L$이다. $BJc = -Bc$이므로 $-BJ$에서
$$
\begin{aligned}
p + BJp &= (l + BJl) \\
&\quad + j(c - Bc) \in L
\end{aligned}
$$
이다. 따라서 p3m1에서는 모든 $p$에서 반사가 있다. $BJ$에서는
$$
\begin{aligned}
p - BJp &= (l - BJl) \\
&\quad + j(c + Bc) \\
&= (l - BJl) \\
&\quad - j(c - Bc) + 2jc
\end{aligned}
$$
이므로 이것이 $L$에 드는 것은 정확히 $2jc \in L$, 곧 $3 \mid j$일 때이고, 이는 $p \in L$이라는 것과 같다. $c \in Z_R$이고 $c \notin L$이다.

**6의 증명.** 벽지군의 산술류는 열셋 가운데 정확히 하나이다([[thirteen-arithmetic-classes|열세 산술류]]의 (2)). 처음 다섯은 [[wallpaper-groups-with-rotations-only|회전만 있는 벽지군]]의 (1), D1p와 D1c는 [[wallpaper-groups-of-type-d1|반사가 한 방향뿐이고 회전이 없는 벽지군]]의 (1), (2), D2p와 D2c는 [[wallpaper-groups-of-type-d2|반 바퀴 회전과 반사가 있는 벽지군]]의 (1), (2), 나머지는 이 항목의 (1)–(3)이다. 표의 군의 산술류는 그 줄의 이름이고 아핀 켤레인 벽지군의 산술류는 같으므로([[wallpaper-group|벽지군과 산술류]]의 (3)) 다른 줄의 군과는 아핀 켤레가 아니다. 군의 수는 $5 + 2 + 1 + 3 + 1 + 1 + 1 + 2 + 1 = 17$이다.
:::

## 예시와 반례

:::example[p4g의 거울이 지나는 곳]
$a = (\tfrac{1}{2}, -\tfrac{1}{2})$이면 $(W, a)$는 $x$를 $(x_2 + \tfrac{1}{2}, x_1 - \tfrac{1}{2})$로 보내므로 $x_1 - x_2 = \tfrac{1}{2}$인 직선에 대한 반사이고 p4g의 원소입니다. 이 직선은 $(\tfrac{1}{2}, 0)$을 지납니다. $(\tfrac{1}{2}, 0)$은 p4g에서 반 바퀴 회전의 중심이지만 네 겹 회전의 중심은 아닙니다. 네 겹 회전의 중심인 $(0, 0)$과 $(\tfrac{1}{2}, \tfrac{1}{2})$은 $x_1 - x_2 = 0$이어서 이 직선 위에 있지 않습니다.
:::

:::example[정삼각형 칸으로 본 p3m1과 p31m]
$L_{\mathrm{hex}}$의 점 $0$, $a_1$, $-a_2$는 한 변의 길이가 $1$인 정삼각형을 이루고 무게중심은 $c = \tfrac{1}{3}(a_1 - a_2)$입니다. p3m1의 $(-J, 0)$은 $-Jc = c$이므로 $0$과 $c$를 지나는 직선, 곧 이 삼각형의 높이에 대한 반사입니다. p31m의 $(J, 0)$은 $a_1 + a_2$를 고정하므로 $0$과 $a_1 + a_2$를 지나는 직선에 대한 반사입니다. $a_1 + a_2$는 가장 짧은 격자벡터이므로 이 직선은 한 정삼각형 칸의 변을 포함합니다.
:::

:::counterexample[같은 벡터가 한쪽에서만 군을 만든다]
$c = \tfrac{1}{3}(a_1 - a_2)$에서 $\operatorname{Wp}(L_{\mathrm{hex}}, 3, J, c)$는 $c - Rc \in L_{\mathrm{hex}}$, $c + Jc = 0$이므로 벽지군입니다. p31m과 집합으로는 다르지만 원점을 옮기면 겹칩니다. $\operatorname{Wp}(L_{\mathrm{hex}}, 3, -J, c)$는 $c - Jc = 2c \notin L_{\mathrm{hex}}$이므로 부분군이 아닙니다. $w - Rw \in L$만 확인하고 $w + Mw \in L$을 빼먹으면 있지도 않은 군을 세게 됩니다.
:::

## 확인 질문

:::check[p4g의 원소 $(K, (\tfrac{1}{2}, \tfrac{1}{2}))$은 어떤 운동인가?]
미끄럼 반사입니다. 미끄럼 벡터는 $\tfrac{1}{2}(a + Ka) = (\tfrac{1}{2}, 0)$이고, 이것을 뺀 $(K, (0, \tfrac{1}{2}))$은 $x_2 = \tfrac{1}{4}$인 직선에 대한 반사이므로 축은 그 직선입니다. (4)에서 $K$에 대한 반사가 없다고 한 것과 맞습니다.
:::

:::check[p6m에서 세 겹 회전의 중심 $c = \tfrac{1}{3}(a_1 - a_2)$를 지나는 거울이 있는가?]
있습니다. p6m의 점군은 $\mathrm{Cp}_6 \cup \mathrm{Cp}_6J$이고 $-I \in \mathrm{Cp}_6$이므로 $-J$가 듭니다. $-Jc = c$이므로 $(-J, 0)$이 $c$를 고정합니다. p6m에는 $J$에 대한 반사와 $-J$에 대한 반사가 모두 있어서 p31m과 p3m1의 거울을 다 갖고 있습니다.
:::
