---
title: 회전군이 나타나는 도형
title_en: Figures Realizing the Finite Rotation Groups
aliases: [각기둥과 각뿔의 회전군, 정n각기둥의 회전군, 정n각뿔의 회전군, 직육면체의 회전군, rotation groups of prisms and pyramids]
kind: proposition
field: group-theory
msc: ["20H15", "51M20"]
level: undergrad
summary: "정각기둥, 정각뿔, 직육면체의 꼭짓점을 지키는 고유 강체 운동의 군을 구한다. 높이가 특별해서 정육면체나 정사면체가 되는 때만 예외이다. 이것과 정다면체의 점집합으로 유한 회전군이 모두 어떤 유한한 점집합의 대칭으로 나타난다."
requires: [real-function-space, matrix-vector-product, standard-inner-product, norm-in-inner-product-space, standard-basis, square-root-exists, number-of-elements-is-unique, group, subgroup, order-of-an-element, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, rotation-group, rotation-about-an-axis, orthogonal-matrix, linear-map-determined-by-basis, euclidean-group, finite-isometry-group-fixes-a-point, symmetry-group-of-a-figure, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, finite-subgroups-of-o2, symmetries-of-regular-polygons, poles-of-a-rotation-group, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, icosahedral-group-is-a5, classification-of-finite-rotation-groups, finite-sums-in-a-ring, cross-product]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.17, p.168"
    checked: original
    note: "출처는 목록의 군이 모두 정다각형과 정다면체의 대칭군으로 나타난다고 적는다. 여기서는 도형을 좌표로 준다. 각기둥, 각뿔, 직육면체의 좌표와 예외인 높이, 그 증명은 여기서 적은 것이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15, p.167; 12.2.2 Finite groups of quaternions, p.372"
    checked: original
    note: "출처는 목록의 군이 정n각뿔, 정n각기둥, 정사면체, 정팔면체, 정이십면체의 방향을 지키는 등거리변환군이라고 증명 없이 적는다. (1), (2)와 (4)의 표의 도형이 이것이다. 각기둥이 정육면체가 되고 각뿔이 정사면체가 되는 경우는 따로 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]], $\operatorname{E}^{+}(3)$은 [[euclidean-group|유클리드 군]], $\mathrm{Vp}_n$은 [[symmetries-of-regular-polygons|정다각형의 대칭변환군]]의 것이다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$은 [[cyclic-and-dihedral-rotation-groups|공간의 순환 회전군과 이면체 회전군]], $X_T$와 $\mathrm{Ts}$, $X_O$와 $\mathrm{Os}$, $X_I$와 $\mathrm{Is}$는 [[tetrahedral-rotation-group|정사면체 회전군]], [[octahedral-rotation-group|정팔면체 회전군]], [[icosahedral-rotation-group|정이십면체 회전군]]의 것이고, $K^{\circ}$와 표준 회전군은 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 것이다. $v = (a, b) \in \mathbb{R}^2$과 실수 $t$에 대하여 $(v, t) = (a, b, t)$로 쓴다. $X \subseteq \mathbb{R}^3$에 대하여
$$
\operatorname{Fig}^{+}(X) = \operatorname{Fig}(X) \cap \operatorname{E}^{+}(3)
$$
으로 둔다. 이것을 $X$의 **회전 대칭군**이라 한다. $n \ge 3$인 자연수와 실수 $h > 0$에 대하여
$$
\begin{aligned}
\mathrm{Prism}_{n,h} &= \{(v, h) : v \in \mathrm{Vp}_n\} \\
&\quad \cup \{(v, -h) : v \in \mathrm{Vp}_n\}, \\
\mathrm{Pyr}_{n,h} &= \{(v, 0) : v \in \mathrm{Vp}_n\} \\
&\quad \cup \{(0, 0, h)\}
\end{aligned}
$$
로 둔다. 정$n$각기둥과 정$n$각뿔의 꼭짓점이다.

1. (**정각기둥**) $(n, h) \ne (4, \tfrac{1}{\sqrt2})$이면
   $$
   \operatorname{Fig}^{+}(\mathrm{Prism}_{n,h}) = \mathrm{Ds}_n^{\circ}
   $$
   이다. $n = 4$이고 $h = \tfrac{1}{\sqrt2}$이면 $\operatorname{Fig}^{+}(\mathrm{Prism}_{n,h})$는 $\operatorname{E}^{+}(3)$에서 $\mathrm{Os}^{\circ}$와 켤레이다.
2. (**정각뿔**) $(n, h) \ne (3, \sqrt2)$이면
   $$
   \operatorname{Fig}^{+}(\mathrm{Pyr}_{n,h}) = \mathrm{Cs}_n^{\circ}
   $$
   이다. $n = 3$이고 $h = \sqrt2$이면 $\operatorname{Fig}^{+}(\mathrm{Pyr}_{n,h})$는 $\operatorname{E}^{+}(3)$에서 $\mathrm{Ts}^{\circ}$와 켤레이다.
3. (**직육면체**) $a > b > c > 0$이고 $X$가 $(\pm a, \pm b, \pm c)$의 여덟 점의 집합이면 $\operatorname{Fig}^{+}(X) = \mathrm{Ds}_2^{\circ}$이다.
4. (**모든 회전군이 나타난다**) $H$가 $\operatorname{E}^{+}(3)$의 유한한 부분군이면 $\operatorname{Fig}^{+}(X) = H$인 유한집합 $X \subseteq \mathbb{R}^3$이 있다. $H$가 표준 회전군 $K$의 $K^{\circ}$이면 $X$로 다음을 잡을 수 있다.

   | $K$ | $X$ |
   |---|---|
   | $\mathrm{Cs}_1$ | $\{0, 3e_1, 4e_2\}$ |
   | $\mathrm{Cs}_2$ | $\{(\pm1, 0, 0), (0, \pm2, 1)\}$ |
   | $\mathrm{Cs}_n$, $n \ge 3$ | $\mathrm{Pyr}_{n,1}$ |
   | $\mathrm{Ds}_2$ | $\{(\pm3, \pm2, \pm1)\}$ |
   | $\mathrm{Ds}_n$, $n \ge 3$ | $\mathrm{Prism}_{n,1}$ |
   | $\mathrm{Ts}$ | $X_T$ |
   | $\mathrm{Os}$ | $X_O$ |
   | $\mathrm{Is}$ | $X_I$ |
:::

:::english
$\operatorname{Fig}$ is as in "Symmetry Group of a Figure", $\operatorname{E}^{+}(3)$ as in "Euclidean Group", and $\mathrm{Vp}_n$ as in "Symmetries of Regular Polygons". $\mathrm{Cs}_n$ and $\mathrm{Ds}_n$ are as in "Cyclic and Dihedral Rotation Groups in Space"; $X_T$ and $\mathrm{Ts}$, $X_O$ and $\mathrm{Os}$, $X_I$ and $\mathrm{Is}$ are as in "Tetrahedral Rotation Group", "Octahedral Rotation Group", "Icosahedral Rotation Group"; $K^{\circ}$ and the standard rotation groups are as in "Classification of Finite Rotation Groups". For $v = (a, b) \in \mathbb{R}^2$ and real $t$ write $(v, t) = (a, b, t)$. For $X \subseteq \mathbb{R}^3$ put
$$
\operatorname{Fig}^{+}(X) = \operatorname{Fig}(X) \cap \operatorname{E}^{+}(3).
$$
This is called the **rotational symmetry group** of $X$. For an integer $n \ge 3$ and real $h > 0$ put
$$
\begin{aligned}
\mathrm{Prism}_{n,h} &= \{(v, h) : v \in \mathrm{Vp}_n\} \\
&\quad \cup \{(v, -h) : v \in \mathrm{Vp}_n\}, \\
\mathrm{Pyr}_{n,h} &= \{(v, 0) : v \in \mathrm{Vp}_n\} \\
&\quad \cup \{(0, 0, h)\}.
\end{aligned}
$$
These are the vertices of a regular $n$-gonal prism and of a regular $n$-gonal pyramid.

1. (**Prisms**) If $(n, h) \ne (4, \tfrac{1}{\sqrt2})$, then
   $$
   \operatorname{Fig}^{+}(\mathrm{Prism}_{n,h}) = \mathrm{Ds}_n^{\circ}.
   $$
   If $n = 4$ and $h = \tfrac{1}{\sqrt2}$, then $\operatorname{Fig}^{+}(\mathrm{Prism}_{n,h})$ is conjugate to $\mathrm{Os}^{\circ}$ in $\operatorname{E}^{+}(3)$.
2. (**Pyramids**) If $(n, h) \ne (3, \sqrt2)$, then
   $$
   \operatorname{Fig}^{+}(\mathrm{Pyr}_{n,h}) = \mathrm{Cs}_n^{\circ}.
   $$
   If $n = 3$ and $h = \sqrt2$, then $\operatorname{Fig}^{+}(\mathrm{Pyr}_{n,h})$ is conjugate to $\mathrm{Ts}^{\circ}$ in $\operatorname{E}^{+}(3)$.
3. (**Boxes**) If $a > b > c > 0$ and $X$ is the set of the eight points $(\pm a, \pm b, \pm c)$, then $\operatorname{Fig}^{+}(X) = \mathrm{Ds}_2^{\circ}$.
4. (**Every rotation group occurs**) If $H$ is a finite subgroup of $\operatorname{E}^{+}(3)$, there is a finite set $X \subseteq \mathbb{R}^3$ with $\operatorname{Fig}^{+}(X) = H$. If $H = K^{\circ}$ for a standard rotation group $K$, one can take the following $X$.

   | $K$ | $X$ |
   |---|---|
   | $\mathrm{Cs}_1$ | $\{0, 3e_1, 4e_2\}$ |
   | $\mathrm{Cs}_2$ | $\{(\pm1, 0, 0), (0, \pm2, 1)\}$ |
   | $\mathrm{Cs}_n$, $n \ge 3$ | $\mathrm{Pyr}_{n,1}$ |
   | $\mathrm{Ds}_2$ | $\{(\pm3, \pm2, \pm1)\}$ |
   | $\mathrm{Ds}_n$, $n \ge 3$ | $\mathrm{Prism}_{n,1}$ |
   | $\mathrm{Ts}$ | $X_T$ |
   | $\mathrm{Os}$ | $X_O$ |
   | $\mathrm{Is}$ | $X_I$ |
:::

## 직관

연필을 생각해 봅시다. 깎지 않은 육각 연필은 축을 따라 60도씩 돌려도, 앞뒤를 뒤집어도 모양이 같습니다. 한쪽을 깎으면 뒤집을 수 없고 돌리기만 남습니다. 앞의 것이 각기둥이고 뒤의 것이 각뿔입니다. 이면체 회전군과 순환 회전군의 차이가 바로 이것입니다.

높이가 특별하면 예외가 생깁니다. 정사각기둥의 높이가 밑면의 한 변과 같으면 정육면체가 되어 옆면이 밑면 노릇도 할 수 있습니다. 정삼각뿔의 옆 모서리가 밑변과 같으면 정사면체가 됩니다. 이 두 경우 말고 다른 예외가 없다는 것을 손으로 하나씩 따지려면 번거롭습니다. 그러나 분류를 이미 알고 있으므로, 원소가 더 많은 회전군을 목록에서 하나씩 지우면 됩니다.

직육면체는 세 변의 길이가 모두 다르면 세 축의 반바퀴 회전만 갖습니다. 책 한 권을 상자에 넣는 방법이 네 가지인 것과 같습니다.

## 증명

:::idea
꼭짓점 하나를 고정하는 회전이 자명하면 원소의 개수가 꼭짓점의 개수로 정해진다. 자명하지 않으면 꼭짓점들이 회전극의 궤도가 되므로 목록과 견준다.
:::

:::hint[(1)]
$2n$개의 꼭짓점이 어떤 표준 회전군의 회전극의 한 궤도와 닮았다고 하자. 원소가 $2n$개인 궤도를 가진 군은 어느 것이고, 그 군에 위수가 $n$인 원소가 있는가?
:::

:::proof
**1의 증명.** $X = \mathrm{Prism}_{n,h}$라 하자. $\mathrm{Vp}_n$의 평균은 $0$이므로 $X$의 평균도 $0$이고, $\operatorname{Fig}^{+}(X) = L^{\circ}$, $L = \{A \in \operatorname{SO}(3) : A \text{는 } X \text{를 지킨다}\}$이다(도형의 대칭변환군의 (4)). $A \in \mathrm{Dp}_n$은 $\mathrm{Vp}_n$을 지키고(정다각형의 대칭변환군의 (3)) $A^{\uparrow}(v, t) = (Av, (\det A)t)$이므로 $\mathrm{Ds}_n = \mathrm{Dp}_n^{\uparrow} \subseteq L$이다. $\operatorname{Rt}(2\pi k/n)$이 $\mathrm{Vp}_n$의 한 점을 모든 점으로 옮기고 $\operatorname{Rf}(0)^{\uparrow}$이 셋째 성분의 부호를 바꾸므로 $L$은 $X$에 [[orbit-of-an-action|추이적]]으로 작용한다. $X$는 원점을 지나는 어떤 평면에도 포함되지 않는다. 실제로 $\langle (u, t), (v, h) \rangle = \langle (u, t), (v, -h) \rangle = 0$이 모든 $v \in \mathrm{Vp}_n$에서 성립하면 $t = 0$이고 $u$는 $\mathrm{Vp}_n$과 수직이며, $\mathrm{Vp}_n$은 직선에 포함되지 않으므로 $u = 0$이다. 따라서 $L$의 원소는 $X$의 점들의 치환으로 정해지고 $L$은 유한군이다.

$x \in X$의 $L$에서의 안정자를 $L_x$라 하자. $L_x = \{I\}$이면 $|L| = 2n$이고 $L = \mathrm{Ds}_n$이다.

$L_x \ne \{I\}$라 하자. $X$의 점의 노름은 모두 $\sqrt{1 + h^2}$이므로 $X' = \{\tfrac{1}{\sqrt{1 + h^2}}y : y \in X\}$는 $L$의 회전극의 한 궤도이고 원소가 $2n$개이다. $|L| = 2n|L_x| \ge 4n$이다. 유한 회전군의 분류의 (1)에 의해 $L$은 표준 회전군 $K$와 켤레이다. $K$의 회전극의 궤도 가운데 원소가 $2n \ge 6$개인 것이 $X'$을 옮긴 것이어야 한다. $K$를 하나씩 본다.

- $K = \mathrm{Cs}_m$이면 궤도의 원소가 하나이므로 아니다.
- $K = \mathrm{Ds}_m$이면 원소가 $6$개 이상인 궤도는 $a_k$들로 이루어져 평면 $x_3 = 0$에 포함된다. $X'$은 원점을 지나는 평면에 포함되지 않으므로 아니다.
- $K = \mathrm{Ts}$이면 원소가 $6$개인 궤도 $\{\pm e_1, \pm e_2, \pm e_3\}$만 가능하고 $n = 3$이다. 이 궤도는 $-1$을 곱해도 그대로이다. 그런데 $v \in \mathrm{Vp}_3$이면 $-v \notin \mathrm{Vp}_3$이므로 $X'$은 그렇지 않다. 아니다.
- $K = \mathrm{Os}$이면 $2n$은 $6$, $8$, $12$ 가운데 하나이다. $n = 3$은 궤도가 $X_O$이므로 앞에서처럼 아니다. $n = 6$이면 $L \supseteq \mathrm{Ds}_6$에 위수가 $6$인 원소가 있는데 $\mathrm{Os}$에는 없으므로 아니다. $n = 4$가 남는다.
- $K = \mathrm{Is}$이면 $2n$은 $12$, $20$, $30$ 가운데 하나이고 $n$은 $6$, $10$, $15$이다. $L$에 위수가 $n$인 원소가 있는데 $\mathrm{Is}$의 원소의 위수는 $5$ 이하이므로 아니다.

따라서 $n = 4$이고 $X'$은 $\{\tfrac{1}{\sqrt3}v : v \in X_C\}$를 회전으로 옮긴 것이다. $X_C$는 정팔면체 회전군의 여덟 점이고, $\tfrac{1}{\sqrt3}X_C$의 두 점의 내적은 $1$, $-1$, $\tfrac13$, $-\tfrac13$ 가운데 하나이다. $(1, 0, h)$와 $(0, 1, h)$는 $X$의 점이므로 $\tfrac{h^2}{1 + h^2}$이 이 가운데 하나이다. 이 값은 $0$보다 크고 $1$보다 작으므로 $\tfrac13$이고 $h^2 = \tfrac12$, 곧 $h = \tfrac{1}{\sqrt2}$이다. 이로써 앞의 말이 증명된다.

$n = 4$, $h = \tfrac{1}{\sqrt2}$라 하고 $R = \operatorname{Rot}(e_3, \tfrac{\pi}{4})$라 하자. $\mathrm{Vp}_4 = \{(\pm1, 0), (0, \pm1)\}$이므로 $R$은 $X$를 $\tfrac{1}{\sqrt2}(\pm1, \pm1, \pm1)$의 여덟 점으로 보낸다. 따라서 $RLR^{-1}$은 $X_C$를 지키는 회전 전체이고, 정팔면체 회전군의 (2)에 의해 $\mathrm{Os}$이다.

**2의 증명.** $X = \mathrm{Pyr}_{n,h}$, $q = (0, 0, h)$라 하고 $f \in \operatorname{Fig}^{+}(X)$라 하자. 먼저 $f(q) = q$이면 $f \in \mathrm{Cs}_n^{\circ}$임을 보인다. $f$는 $\{(v, 0) : v \in \mathrm{Vp}_n\}$을 지키므로 그 평균 $0$을 고정하고([[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (2)) $f = (A, 0)$, $Ae_3 = e_3$이다. 공간의 순환 회전군과 이면체 회전군의 (1)에 의해 $A = B^{\uparrow}$이고 $\det B = 1$이다. $B$는 $\mathrm{Vp}_n$을 지키는 평면의 회전이므로 $B \in \mathrm{Cp}_n$이고(정다각형의 대칭변환군의 (3)) $A \in \mathrm{Cs}_n$이다. 거꾸로 $\mathrm{Cs}_n^{\circ}$의 원소는 $X$를 지킨다.

$n \ge 4$이면 $f(q) = q$이다. 평면 $x_3 = 0$은 $X$의 점 $n$개를 포함한다. 이와 다른 평면은 이 평면과 만나지 않거나 직선에서 만나고, 한 직선은 단위원의 점을 둘 이하 포함하므로 $X$의 점을 $3$개 이하 포함한다. $f$는 평면을 평면으로 보내고 $X$를 지키므로 $x_3 = 0$을 지키고, 따라서 이 평면에 들지 않는 하나뿐인 점 $q$를 고정한다.

$n = 3$이고 $f(q) \ne q$이면 $q = f(y)$인 밑면의 점 $y = (v, 0)$이 있다. $q$에서 다른 세 점까지의 거리는 모두 $\sqrt{1 + h^2}$이고, $y$에서 다른 두 밑면의 점까지의 거리는 $\sqrt3$이다. $f$는 거리를 지키므로 $1 + h^2 = 3$이고 $h = \sqrt2$이다. 따라서 $(n, h) \ne (3, \sqrt2)$이면 언제나 $f(q) = q$이고 $\operatorname{Fig}^{+}(X) = \mathrm{Cs}_n^{\circ}$이다.

$n = 3$, $h = \sqrt2$이면 $X$의 네 점은 서로의 거리가 모두 $\sqrt3$이다. $m$을 $X$의 평균이라 하고 네 점에서 $m$을 뺀 벡터를 $y_1, y_2, y_3, y_4$라 하자. $y_1 + y_2 + y_3 + y_4 = 0$이므로
$$
\begin{aligned}
9 &= \sum_{j=1}^{4} \lVert y_i - y_j \rVert^2 \\
&= 4\lVert y_i \rVert^2 + \sum_{j=1}^{4} \lVert y_j \rVert^2
\end{aligned}
$$
이고 $\lVert y_i \rVert^2$은 $i$에 관계없는 수이다. 그 값은 $\tfrac98$이고, $i \ne j$이면 $\langle y_i, y_j \rangle = \tfrac12(\tfrac98 + \tfrac98 - 3) = -\tfrac38$이다. $s = \sqrt{8/3}$이라 하면 $sy_i$들의 내적은 정사면체 회전군의 $v_i$들의 내적과 같다. $v_1, v_2, v_3$이 기저이므로 $Sv_i = sy_i$($i = 1, 2, 3$)인 행렬 $S$가 있고, 내적을 지키므로 직교행렬이며, 합이 $0$이므로 $Sv_4 = sy_4$이다. $\det S = -1$이면 $S$를 $SA_{(1\ 2)}$로 바꾸어 $S \in \operatorname{SO}(3)$이고 $S$가 $X_T$를 $\{sy_1, \dots, sy_4\}$로 보낸다고 해도 된다. $\{y_1, \dots, y_4\}$를 지키는 회전은 $sy_i$들을 지키는 회전과 같고 그 전체는 $S\,\mathrm{Ts}\,S^{-1}$이다. 따라서 $\operatorname{Fig}^{+}(X) = (I, m)(S\,\mathrm{Ts}\,S^{-1})^{\circ}(I, m)^{-1}$이고, 이것은 $\mathrm{Ts}^{\circ}$와 켤레이다.

**3의 증명.** $X$의 평균은 $0$이므로 $\operatorname{Fig}^{+}(X)$의 원소는 $X$를 지키는 $A \in \operatorname{SO}(3)$의 $(A, 0)$이다. $\mathrm{Ds}_2$의 원소는 성분의 부호만 바꾸므로 $X$를 지킨다. 거꾸로 $A$가 $X$를 지킨다고 하자. $X$의 서로 다른 두 점의 차는 성분이 차례로 $0$이나 $\pm2a$, $0$이나 $\pm2b$, $0$이나 $\pm2c$인 $0$ 아닌 벡터이다. $a > b > c$이므로 이 가운데 노름이 $2c$인 것은 $\pm2ce_3$뿐이고, 노름이 $2b$인 것은 $\pm2be_2$뿐이다. 첫째 성분이 $0$이 아니면 노름이 $2a$ 이상이고, 둘째 성분이 $0$이 아니면서 셋째 성분도 $0$이 아니면 $2b$보다 크며, 셋째 성분만 $0$이 아니면 $2c$이기 때문이다. $A$는 두 점의 차를 노름이 같은 두 점의 차로 보내므로 $Ae_3 = \pm e_3$, $Ae_2 = \pm e_2$이고, $Ae_1$은 둘과 직교하는 단위벡터이므로 $\pm e_1$이다. $A$는 대각성분이 $1$이나 $-1$인 대각행렬이고 행렬식이 $1$이므로 $A \in \mathrm{Ds}_2$이다.

**4의 증명.** 먼저 표를 확인한다. $\mathrm{Cs}_n$과 $\mathrm{Ds}_n$($n \ge 3$)은 $1 \ne \sqrt2$, $1 \ne \tfrac{1}{\sqrt2}$이므로 (1), (2)이고, $\mathrm{Ds}_2$는 (3)이다. $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$는 정사면체 회전군의 (2), 정팔면체 회전군의 (2), 정이십면체 회전군의 (3)이다.

$X = \{0, 3e_1, 4e_2\}$에서 세 거리는 $3$, $4$, $5$로 서로 다르다. $f \in \operatorname{Fig}^{+}(X)$는 거리가 $3$인 짝, $4$인 짝, $5$인 짝을 각각 지킨다. $0$은 앞의 두 짝에, $3e_1$은 첫째와 셋째에, $4e_2$는 둘째와 셋째에 함께 드는 하나뿐인 점이므로 $f$는 세 점을 모두 고정한다. $f(0) = 0$이므로 $f = (A, 0)$이고 $Ae_1 = e_1$, $Ae_2 = e_2$이며, $A \in \operatorname{SO}(3)$이므로 $Ae_3 = Ae_1 \times Ae_2 = e_3$이다. 곧 $f$는 항등함수이다.

$X = \{(\pm1, 0, 0), (0, \pm2, 1)\}$에서 거리가 $2$인 짝은 $\{(\pm1, 0, 0)\}$, 거리가 $4$인 짝은 $\{(0, \pm2, 1)\}$뿐이고 나머지 거리는 모두 $\sqrt6$이다. $f \in \operatorname{Fig}^{+}(X)$는 두 짝을 각각 지키므로 그 평균 $0$과 $e_3$을 고정한다. 따라서 $f = (A, 0)$, $Ae_3 = e_3$이고 $Ae_1 = \pm e_1$이므로 $A$는 $I$이거나 $\operatorname{Rot}(e_3, \pi)$이다. 둘 다 $X$를 지키므로 $\operatorname{Fig}^{+}(X) = \mathrm{Cs}_2^{\circ}$이다.

이제 $H$가 $\operatorname{E}^{+}(3)$의 유한한 부분군이라 하자. 유한 회전군의 분류의 (4)에 의해 $fHf^{-1} = K^{\circ}$인 $f \in \operatorname{E}^{+}(3)$과 표준 회전군 $K$가 있다. 표에서 $\operatorname{Fig}^{+}(X) = K^{\circ}$인 $X$를 잡고 $X_1 = f^{-1}(X)$로 둔다. $\operatorname{E}^{+}(3)$은 $\operatorname{E}(3)$의 정규부분군이므로([[euclidean-group|유클리드 군]]의 (6)) 도형의 대칭변환군의 (2)에 의해 $\operatorname{Fig}^{+}(X_1) = f^{-1}K^{\circ}f = H$이다.
:::

## 예시와 반례

:::example[정육면체 안의 이면체 회전군]
$\mathrm{Os}$의 원소 가운데 $e_3$을 $\pm e_3$으로 보내는 것은 $8$개이고 이것이 $\mathrm{Ds}_4$입니다. 정육면체를 정사각기둥으로만 보았을 때의 대칭입니다. $v_1 = (1, 1, 1)$을 $\pm v_1$로 보내는 것은 $6$개이고 $\mathrm{Ds}_3$과 켤레입니다. 한 대각선을 세로로 세웠을 때 남는 대칭입니다.
:::

:::example[정삼각기둥]
$\mathrm{Prism}_{3,h}$의 회전 대칭은 높이가 얼마이든 여섯입니다. 옆면이 정사각형이 되는 $h = \tfrac{\sqrt3}{2}$에서도 그렇습니다. 옆면 셋과 밑면 둘은 모양이 다르므로 서로 바뀔 수 없습니다.
:::

:::counterexample[회전 대칭만으로는 도형을 다 알 수 없다]
$\operatorname{Fig}^{+}$가 같아도 $\operatorname{Fig}$는 다를 수 있습니다. $\mathrm{Pyr}_{4,1}$은 $\operatorname{Fig}^{+}$의 원소가 $4$개이고, 거울까지 넣은 $\operatorname{Fig}$의 원소는 $8$개입니다. 여기에 $2v_0$을 $\operatorname{Rt}(\theta)$로 조금 돌린 점과 그것을 90도씩 돌린 점 셋을 밑면에 더하면($0 < \theta < \tfrac{\pi}{4}$) 바람개비 모양이 되어 거울이 사라지고, $\operatorname{Fig}$와 $\operatorname{Fig}^{+}$의 원소가 모두 $4$개가 됩니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $n = 3$일 때 $\mathrm{Ts}$를 지우는 데 쓴 성질은 무엇인가?]
$\mathrm{Prism}_{3,h}$가 $-1$을 곱하면 다른 집합이 된다는 것입니다. 정삼각형의 꼭짓점의 반대쪽에는 꼭짓점이 없습니다. $\mathrm{Ts}$에서 원소가 여섯인 궤도 $\{\pm e_i\}$는 $-1$을 곱해도 그대로입니다.
:::

:::check[$a = b > c > 0$이면 $(\pm a, \pm b, \pm c)$의 회전 대칭군은 원소가 몇 개인가?]
여덟입니다. 셋째 축을 45도 돌리고 크기를 맞추면 $\mathrm{Prism}_{4,h}$이고 $h = \tfrac{c}{a\sqrt2} < \tfrac{1}{\sqrt2}$이므로 예외가 아닙니다. 따라서 $\mathrm{Ds}_4^{\circ}$와 켤레입니다.
:::
