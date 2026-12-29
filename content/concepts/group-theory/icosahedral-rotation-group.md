---
title: 정이십면체 회전군
title_en: Icosahedral Rotation Group
aliases: [정이십면체군, 정이십면체의 열두 꼭짓점, 정십이면체의 회전군, icosahedral group, vertices of the icosahedron]
kind: theorem
field: group-theory
msc: ["20H15", "51M20"]
level: undergrad
summary: "황금비로 적은 열두 점을 자기들끼리 옮기는 회전 전체가 정이십면체 회전군이다. 위수가 2, 3, 5 인 회전을 행렬로 적어 이 군에 든다는 것을 확인하고, 이웃한 두 점의 짝이 가는 곳을 세어 원소가 정확히 60개임을 보인다."
requires: [real-function-space, matrix-vector-product, matrix-product, determinant, trace, standard-inner-product, square-root-exists, number-of-elements-is-unique, group, subgroup, order-of-an-element, lagrange-theorem, orthogonal-matrix, orthogonal-map, cross-product, rotation-group, rotation-about-an-axis, euler-rotation-theorem, symmetry-group-of-a-figure, cyclic-and-dihedral-rotation-groups, tetrahedral-rotation-group, definition-of-pi]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7c. Klein subgroups, Theorem 7.15 (3)과 증명 (4)–(7), p.166–167"
    checked: original
    note: "출처는 정이십면체와 정십이면체의 방향을 지키는 대칭군이 A₅ 라고 진술하고, 원소가 60개라는 것은 정십이면체의 꼭짓점 20개와 한 꼭짓점에 모이는 면 3개의 곱으로 센다. A₅ 임을 보이는 계산은 연습으로 남긴다. 여기서는 열두 점의 좌표와 세 회전의 행렬을 적어 군이 있다는 것과 원소가 60개라는 것을 직접 증명한다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.4 Exercises, Exercise 18, p.156"
    checked: original
    note: "정십이면체의 회전군을 구하라는 문제이다."
  - ref: martelli-geometric-topology
    loc: "6.2.7 Lie subgroups of SO(3), Proposition 6.2.15, p.167–168; 6.2.5 Geometrisation of orbifolds, Table 6.1, p.164"
    checked: original
    note: "출처는 정이십면체의 방향을 지키는 등거리변환군 I₆₀ 을 SO(3)의 부분군의 목록에 두고, 표의 설명에 A₅ 와 동형이라고 적는다. 군이 있다는 것과 동형의 증명은 그 자리에 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^3$에 [[standard-inner-product|표준내적]]을 준다. $\operatorname{SO}(3)$은 [[rotation-group|직교군과 회전군]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\operatorname{Fig}$는 [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 것이다. $v_1$, $P$, $AX$, $\mathrm{Ts}$는 [[tetrahedral-rotation-group|정사면체 회전군]]의 것이고 $D = \operatorname{diag}(1, -1, -1)$이다.

**열두 점.** $\gamma = \tfrac{1 + \sqrt5}{2}$라 하자. $\gamma > 1$이고 $\gamma^2 = \gamma + 1$이다.
$$
\begin{aligned}
w_1 &= (0, 1, \gamma), & w_2 &= (0, 1, -\gamma), \\
w_3 &= (1, \gamma, 0), & w_4 &= (1, -\gamma, 0), \\
w_5 &= (\gamma, 0, 1), & w_6 &= (\gamma, 0, -1)
\end{aligned}
$$
이라 하고 $X_I = \{w_1, -w_1, w_2, -w_2, \dots, w_6, -w_6\}$으로 둔다.

**정이십면체 회전군.**
$$
\mathrm{Is} = \{A \in \operatorname{SO}(3) : AX_I = X_I\}
$$
를 **정이십면체 회전군**(icosahedral rotation group)이라 한다. 또
$$
B = \frac12\begin{pmatrix} \gamma - 1 & -\gamma & 1 \\ \gamma & 1 & \gamma - 1 \\ -1 & \gamma - 1 & \gamma \end{pmatrix}
$$
로 둔다.

다음이 성립한다.

1. (**열두 점의 내적**) $X_I$는 서로 다른 열두 점으로 이루어지고 $x \in X_I$이면 $-x \in X_I$이며 $\lVert x \rVert^2 = \gamma + 2$이다. $x \in X_I$를 하나 잡으면, $y \in X_I$ 가운데 $\langle x, y \rangle = \gamma$인 것이 다섯, $\langle x, y \rangle = -\gamma$인 것이 다섯이고, 나머지 둘은 $x$와 $-x$이다. $X_I$를 포함하는 평면은 없다.
2. (**세 회전**) $P$, $D$, $B$는 $\mathrm{Is}$의 원소이고 위수는 차례로 $3$, $2$, $5$이다. $Pv_1 = v_1$, $De_1 = e_1$, $Bw_1 = w_1$이고
   $$
   \begin{aligned}
   P &= \operatorname{Rot}\bigl(\tfrac{1}{\sqrt3}v_1, \tfrac{2\pi}{3}\bigr), \\
   B &= \operatorname{Rot}\bigl(\tfrac{1}{\sqrt{\gamma + 2}}w_1, \tfrac{2\pi}{5}\bigr)
   \end{aligned}
   $$
   이다. $\mathrm{Ts}$는 $\mathrm{Is}$의 부분군이다.
3. (**원소의 개수**) $|\mathrm{Is}| = 60$이고, $\operatorname{Fig}(X_I)$에 드는 고유 강체 운동은 $\{(A, 0) : A \in \mathrm{Is}\}$이다.
4. (**이웃한 짝을 옮기기**) $x, y, x', y' \in X_I$이고 $\langle x, y \rangle = \langle x', y' \rangle = \gamma$이면 $gx = x'$이고 $gy = y'$인 $g \in \mathrm{Is}$가 정확히 하나 있다. 특히 모든 $x, x' \in X_I$에 대하여 $gx = x'$인 $g \in \mathrm{Is}$가 있다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product. $\operatorname{SO}(3)$ is as in "Orthogonal and Rotation Groups", $\operatorname{Rot}(u, \theta)$ as in "Rotations Given by Axis and Angle", and $\operatorname{Fig}$ as in "Symmetry Group of a Figure". $v_1$, $P$, $AX$, $\mathrm{Ts}$ are as in "Tetrahedral Rotation Group", and $D = \operatorname{diag}(1, -1, -1)$.

**Twelve points.** Let $\gamma = \tfrac{1 + \sqrt5}{2}$. Then $\gamma > 1$ and $\gamma^2 = \gamma + 1$. Put
$$
\begin{aligned}
w_1 &= (0, 1, \gamma), & w_2 &= (0, 1, -\gamma), \\
w_3 &= (1, \gamma, 0), & w_4 &= (1, -\gamma, 0), \\
w_5 &= (\gamma, 0, 1), & w_6 &= (\gamma, 0, -1)
\end{aligned}
$$
and $X_I = \{w_1, -w_1, w_2, -w_2, \dots, w_6, -w_6\}$.

**The icosahedral rotation group.** The group
$$
\mathrm{Is} = \{A \in \operatorname{SO}(3) : AX_I = X_I\}
$$
is called the **icosahedral rotation group**. Also put
$$
B = \frac12\begin{pmatrix} \gamma - 1 & -\gamma & 1 \\ \gamma & 1 & \gamma - 1 \\ -1 & \gamma - 1 & \gamma \end{pmatrix}.
$$

The following hold.

1. (**Inner products**) $X_I$ consists of twelve different points, and for $x \in X_I$ we have $-x \in X_I$ and $\lVert x \rVert^2 = \gamma + 2$. For a fixed $x \in X_I$ there are five $y \in X_I$ with $\langle x, y \rangle = \gamma$ and five with $\langle x, y \rangle = -\gamma$, and the other two are $x$ and $-x$. No plane contains $X_I$.
2. (**Three rotations**) $P$, $D$, $B$ are elements of $\mathrm{Is}$, of orders $3$, $2$, $5$ respectively. We have $Pv_1 = v_1$, $De_1 = e_1$, $Bw_1 = w_1$ and
   $$
   \begin{aligned}
   P &= \operatorname{Rot}\bigl(\tfrac{1}{\sqrt3}v_1, \tfrac{2\pi}{3}\bigr), \\
   B &= \operatorname{Rot}\bigl(\tfrac{1}{\sqrt{\gamma + 2}}w_1, \tfrac{2\pi}{5}\bigr).
   \end{aligned}
   $$
   $\mathrm{Ts}$ is a subgroup of $\mathrm{Is}$.
3. (**Number of elements**) $|\mathrm{Is}| = 60$, and the proper rigid motions in $\operatorname{Fig}(X_I)$ are $\{(A, 0) : A \in \mathrm{Is}\}$.
4. (**Moving neighbouring pairs**) If $x, y, x', y' \in X_I$ and $\langle x, y \rangle = \langle x', y' \rangle = \gamma$, there is exactly one $g \in \mathrm{Is}$ with $gx = x'$ and $gy = y'$. In particular, for all $x, x' \in X_I$ there is $g \in \mathrm{Is}$ with $gx = x'$.
:::

## 직관

명함처럼 생긴 직사각형 세 장을 서로 수직으로 끼웁니다. 짧은 변이 $2$이고 긴 변이 $2\gamma$입니다. 세 장의 꼭짓점을 모으면 열두 점이고, 이것이 $X_I$입니다. 긴 변의 길이를 황금비에 맞추면 한 점에서 가장 가까운 점이 다섯 개가 되고 그 거리가 모두 같아집니다. 정이십면체의 꼭짓점이 이렇게 놓입니다.

직사각형 세 장을 돌려 끼우는 대칭은 눈에 보입니다. 세 장을 차례로 바꾸는 $P$와 한 축의 반바퀴 회전 $D$입니다. 이들이 만드는 것은 정사면체 회전군뿐입니다. 보이지 않는 대칭은 한 꼭짓점을 축으로 다섯 이웃을 돌리는 72도 회전입니다. 이것이 정말 열두 점을 지키는지는 행렬 $B$로 계산해 봐야 합니다. 황금비를 고른 까닭이 여기서 드러납니다.

원소는 이렇게 셉니다. 회전은 이웃한 두 꼭짓점이 어디로 가는지로 정해집니다. 첫 점이 갈 곳은 많아야 열둘, 그 이웃이 갈 곳은 많아야 다섯이므로 회전은 많아야 $60$개입니다. 한편 위수가 $3$, $5$인 원소와 원소 $4$개짜리 부분군이 있으므로 원소의 개수는 $60$으로 나누어떨어집니다. 두 사실이 만나 정확히 $60$입니다.

## 증명

:::idea
위로는 이웃한 짝이 가는 곳의 수로, 아래로는 위수가 $3$, $4$, $5$인 부분군으로 원소의 개수를 가둔다.
:::

:::hint[(2)]
$B$의 세 열을 $b_1$, $b_2$, $b_3$이라 하자. $b_1$, $b_2$가 정규직교이고 $b_3 = b_1 \times b_2$인지 확인하면 충분하다. 각은 대각합에서 읽는다.
:::

:::hint[(3)]
$\langle x, y \rangle = \gamma$인 짝 $(x, y)$는 모두 $60$개이다. 회전 $g$는 $gw_1$과 $gw_3$으로 정해지는가?
:::

:::proof
$\gamma^2 = \tfrac{6 + 2\sqrt5}{4} = \gamma + 1$이고 $\sqrt5 > 1$이므로 $\gamma > 1$이다.

**1의 증명.** $\lVert w_i \rVert^2 = 1 + \gamma^2 = \gamma + 2$이다. $w_i$들의 내적은
$$
\begin{aligned}
\langle w_1, w_2 \rangle &= 1 - \gamma^2 = -\gamma, \\
\langle w_3, w_4 \rangle &= 1 - \gamma^2 = -\gamma, \\
\langle w_5, w_6 \rangle &= \gamma^2 - 1 = \gamma
\end{aligned}
$$
이다. 나머지 짝은 $0$이 아닌 성분이 겹치는 자리가 하나뿐이다. $w_1$, $w_2$와 $w_3$, $w_4$는 둘째 성분에서만 겹치고 그곳의 값은 $1$과 $\pm\gamma$이다. $w_1$, $w_2$와 $w_5$, $w_6$은 셋째 성분에서만 겹치고 값은 $\pm\gamma$와 $\pm1$이다. $w_3$, $w_4$와 $w_5$, $w_6$은 첫째 성분에서만 겹치고 값은 $1$과 $\gamma$이다. 따라서 $i \ne j$이면 $\langle w_i, w_j \rangle$는 $\gamma$이거나 $-\gamma$이다. 이것은 $\pm(\gamma + 2)$와 다르므로 열두 점은 서로 다르다. $x = \pm w_i$를 잡으면 $j \ne i$마다 $w_j$와 $-w_j$ 가운데 정확히 하나가 $x$와의 내적이 $\gamma$이고 다른 하나는 $-\gamma$이다. $j$가 다섯이므로 개수가 나온다.

평면 $\{x : \langle x, a \rangle = c\}$($a \ne 0$)가 $X_I$를 포함하면 $w_i$와 $-w_i$가 모두 들어 $c = 0$이고, 모든 $w_i$가 $a$와 수직이다. $w_1 + w_2 = 2e_2$, $w_3 + w_4 = 2e_1$, $w_5 - w_6 = 2e_3$이므로 $a = 0$이 되어 모순이다.

**2의 증명.** $P(x_1, x_2, x_3) = (x_3, x_1, x_2)$이고 $D(x_1, x_2, x_3) = (x_1, -x_2, -x_3)$이다. $B$의 열을 $b_1, b_2, b_3$이라 하자. $(\gamma - 1)^2 = 2 - \gamma$이고 $\gamma(\gamma - 1) = 1$이므로
$$
\begin{aligned}
4\lVert b_1 \rVert^2 &= (2 - \gamma) + (\gamma + 1) + 1 \\
&= 4, \\
4\lVert b_2 \rVert^2 &= (\gamma + 1) + 1 + (2 - \gamma) \\
&= 4, \\
4\langle b_1, b_2 \rangle &= -1 + \gamma - (\gamma - 1) = 0
\end{aligned}
$$
이다. $4(b_1 \times b_2)$의 세 성분은 차례로
$$
\begin{aligned}
\gamma(\gamma - 1) + 1 &= 2, \\
\gamma - (\gamma - 1)^2 &= 2(\gamma - 1), \\
(\gamma - 1) + \gamma^2 &= 2\gamma
\end{aligned}
$$
이므로 $b_1 \times b_2 = b_3$이다. 따라서 $B \in \operatorname{SO}(3)$이다(직교군과 회전군의 (5)). $P$와 $D$가 $\operatorname{SO}(3)$에 드는 것은 정사면체 회전군의 (3)이다.

세 행렬을 열두 점에 곱한다. 셋 다 선형이므로 $w_i$에서만 계산하면 된다.

| | $w_1$ | $w_2$ | $w_3$ | $w_4$ | $w_5$ | $w_6$ |
|---|---|---|---|---|---|---|
| $P$ | $w_5$ | $-w_6$ | $w_1$ | $w_2$ | $w_3$ | $-w_4$ |
| $D$ | $-w_1$ | $-w_2$ | $w_4$ | $w_3$ | $w_6$ | $w_5$ |
| $B$ | $w_1$ | $-w_5$ | $-w_4$ | $w_6$ | $w_3$ | $w_2$ |

$P$와 $D$의 줄은 성분의 자리와 부호를 바꾸면 나온다. $B$의 줄은 $\gamma(\gamma - 1) = 1$과 $\gamma^2 = \gamma + 1$로 계산한다. 예를 들어 $Bw_1 = \tfrac12(-\gamma + \gamma,\ 1 + 1,\ (\gamma - 1) + (\gamma + 1)) = (0, 1, \gamma)$이고 $Bw_5 = \tfrac12(1 + 1,\ (\gamma + 1) + (\gamma - 1),\ -\gamma + \gamma) = (1, \gamma, 0)$이다. 각 줄의 상은 $X_I$에 들고 행렬은 단사이므로 $P, D, B \in \mathrm{Is}$이다. 대각행렬 $\operatorname{diag}(-1, 1, -1)$과 $\operatorname{diag}(-1, -1, 1)$도 $w_i$의 성분의 부호만 바꾸고, $w_i$의 $0$ 아닌 두 성분의 부호를 어떻게 바꾸어도 $X_I$의 점이므로 $\mathrm{Ds}_2 \subseteq \mathrm{Is}$이다. 정사면체 회전군의 (3)에 의해 $\mathrm{Ts} = \{D'P^k : D' \in \mathrm{Ds}_2,\ k \in \{0, 1, 2\}\} \subseteq \mathrm{Is}$이다.

표에서 $B$는 $w_5$를 $w_3$으로, $w_3$을 $-w_4$로, $-w_4$를 $-w_6$으로, $-w_6$을 $-w_2$로, $-w_2$를 $w_5$로 보낸다. 따라서 $B^5$은 $w_1$, $w_3$, $w_5$를 고정한다. 이 셋은 $\mathbb{R}^3$의 기저이므로($w_1, w_3, w_5$의 행렬식은 $-(1 + \gamma^3)$으로 $0$이 아니다) $B^5 = I$이고, $B \ne I$이므로 $B$의 위수는 $5$이다. $P^3 = I$, $P \ne I$, $D^2 = I$, $D \ne I$이므로 $P$, $D$의 위수는 $3$, $2$이다.

각을 구한다. $B$는 단위벡터 $u = \tfrac{1}{\sqrt{\gamma + 2}}w_1$을 고정하므로 $B = \operatorname{Rot}(u, \theta)$이고 $-\pi < \theta \le \pi$인 $\theta$가 있다([[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)). $B^5 = \operatorname{Rot}(u, 5\theta) = I$이고 $B \ne I$이므로 $\theta$는 $\pm\tfrac{2\pi}{5}$, $\pm\tfrac{4\pi}{5}$ 가운데 하나이다. 대각합에서 $1 + 2\cos\theta = \tfrac12\bigl((\gamma - 1) + 1 + \gamma\bigr) = \gamma > 1$이므로 $\cos\theta > 0$이고 $\theta = \pm\tfrac{2\pi}{5}$이다. $u$의 첫째 성분은 $0$이므로 축과 각으로 정한 회전의 (2)에 의해 $Be_3$의 첫째 성분은 $\sin\theta$에 $u$의 둘째 성분을 곱한 것이다. 이것이 $\tfrac12$이고 $u$의 둘째 성분은 양수이므로 $\sin\theta > 0$이고 $\theta = \tfrac{2\pi}{5}$이다. 같은 방법으로 $P = \operatorname{Rot}(\tfrac{1}{\sqrt3}v_1, \theta')$이라 하면 $P^3 = I$이므로 $\theta' = \pm\tfrac{2\pi}{3}$으로 잡을 수 있다. $1 + 2\cos\theta' = 0$이고 $Pe_1 = e_2$의 둘째 성분이 $1$이므로 $1 = \tfrac{1}{\sqrt3}\sin\theta' + \tfrac32 \cdot \tfrac13$이다. 따라서 $\sin\theta' > 0$이고 $\theta' = \tfrac{2\pi}{3}$이다.

**3의 증명.** $Z$를 $x, y \in X_I$이고 $\langle x, y \rangle = \gamma$인 짝 $(x, y)$ 전체의 집합이라 하자. (1)에 의해 $|Z| = 12 \cdot 5 = 60$이다. $\langle w_1, w_3 \rangle = \gamma$이므로 $(w_1, w_3) \in Z$이고, $g \in \mathrm{Is}$는 내적을 지키므로 $(gw_1, gw_3) \in Z$이다. $w_1$과 $w_3$은 일차독립이고 $w_1, w_3, w_1 \times w_3$은 $\mathbb{R}^3$의 기저이다([[cross-product|외적]]의 (5)). $g(w_1 \times w_3) = gw_1 \times gw_3$이므로(같은 항목의 (6)) $g$는 짝 $(gw_1, gw_3)$으로 정해진다. 따라서 $|\mathrm{Is}| \le 60$이다.

한편 $\mathrm{Is}$는 원소가 $4$개인 부분군 $\mathrm{Ds}_2$와 위수가 $3$인 $P$, 위수가 $5$인 $B$를 가지므로 $|\mathrm{Is}|$는 $4$, $3$, $5$로 나누어떨어지고([[lagrange-theorem|라그랑주 정리]]의 (1)) $60$의 배수이다. 따라서 $|\mathrm{Is}| = 60$이다. $x \in X_I$이면 $-x \in X_I$이므로 $X_I$의 평균은 $0$이고, $\operatorname{Fig}(X_I)$의 원소는 $(A, 0)$ 꼴이다(도형의 대칭변환군의 (4)). 이것이 뒤의 말이다.

**4의 증명.** 앞의 증명에서 $g$에서의 값이 $(gw_1, gw_3)$인 함수 $\mathrm{Is} \to Z$는 단사이고 두 집합의 원소의 개수가 $60$으로 같으므로 전단사이다. $(x, y), (x', y') \in Z$이면 $(h w_1, hw_3) = (x, y)$이고 $(h'w_1, h'w_3) = (x', y')$인 $h, h' \in \mathrm{Is}$가 있고, $g = h'h^{-1}$이 조건을 만족한다. $g$도 조건을 만족하는 다른 원소 $g'$도 $gh$와 $g'h$가 $(w_1, w_3)$을 $(x', y')$으로 보내므로 $gh = g'h$이고 $g = g'$이다. $x, x' \in X_I$이면 (1)에 의해 $(x, y), (x', y') \in Z$인 $y$, $y'$이 있으므로 마지막 말이 나온다.
:::

## 예시와 반례

:::example[이웃 다섯의 순서]
$w_1 = (0, 1, \gamma)$과의 내적이 $\gamma$인 점은 $-w_2$, $w_3$, $-w_4$, $w_5$, $-w_6$입니다. $B$는 $w_5$를 $w_3$으로, $w_3$을 $-w_4$로, $-w_4$를 $-w_6$으로, $-w_6$을 $-w_2$로, $-w_2$를 $w_5$로 보냅니다. 다섯 이웃이 $w_1$ 둘레를 한 바퀴 돕니다.
:::

:::example[90도 회전은 들지 않는다]
$\operatorname{Rot}(e_3, \pi/2)$는 $w_1 = (0, 1, \gamma)$를 $(-1, 0, \gamma)$로 보내고 이 점은 $X_I$에 없습니다. $60$은 $24$로 나누어떨어지지 않으므로 $\mathrm{Os}$와 켤레인 군도 $\mathrm{Is}$ 안에 없습니다.
:::

:::counterexample[황금비가 아닌 직사각형]
$\gamma$를 $2$로 바꾸어 $(0, \pm1, \pm2)$, $(\pm1, \pm2, 0)$, $(\pm2, 0, \pm1)$의 열두 점을 만들면 $P$와 $D$는 여전히 이 집합을 지킵니다. 그러나 $(0, 1, 2)$와의 내적이 가장 큰 다른 점은 내적이 $3$인 $(0, -1, 2)$ 하나뿐이고, 다음은 내적이 $2$인 네 점입니다. 다섯 이웃이 고르게 놓이지 않아 $(0, 1, 2)$를 축으로 한 72도 회전은 이 집합을 지키지 않습니다.
:::

## 확인 질문

:::check[$\gamma^2 = \gamma + 1$에서 $\gamma(\gamma - 1) = 1$과 $(\gamma - 1)^2 = 2 - \gamma$를 얻어라.]
$\gamma(\gamma - 1) = \gamma^2 - \gamma = 1$입니다. $(\gamma - 1)^2 = \gamma^2 - 2\gamma + 1 = (\gamma + 1) - 2\gamma + 1 = 2 - \gamma$입니다.
:::

:::check[$X_I$를 지키는 직교행렬은 모두 몇 개인가?]
$120$개입니다. $-I$가 $X_I$를 지키므로, 행렬식이 $-1$인 것은 $-g$($g \in \mathrm{Is}$) 꼴이고 $60$개입니다.
:::
