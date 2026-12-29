---
title: 반사가 보존하는 격자의 두 꼴
title_en: The Two Types of Lattices Preserved by a Reflection
aliases: [직사각 꼴과 마름모 꼴, 반사와 격자, rectangular and rhombic lattices with a reflection, primitive and centered lattices]
kind: theorem
field: geometry
msc: ["20H15", "11H06", "51F15"]
level: undergrad
summary: "반사행렬이 평면의 격자를 자기 자신으로 옮기면, 격자는 거울 방향의 벡터 a 와 그에 수직인 벡터 b 로 이루어진 직사각형 칸을 갖거나, 그 칸의 한가운데에도 점이 있어 반사가 맞바꾸는 두 벡터를 기저로 갖는다. 두 꼴 가운데 정확히 하나이고, 격자를 옮기는 선형사상으로 두 꼴이 서로 바뀌지 않는다."
requires: [polar-form, standard-inner-product, basis, subgroup, lagrange-theorem, orthogonal-matrix, invertible-matrix, determinant, rotation-group, invertible-matrix-over-a-domain, lattice-in-rn, discrete-subgroup-has-basis, plane-isometries-in-matrix-form, translation-lattice-and-point-group]
proof: full
sources:
  - ref: ishii-nolla-ueda-dimer-models
    loc: "4 Finite subgroups of GL(2, Z), Proposition 4.1, p.11, 그 증명, p.12"
    checked: original
    note: "출처는 위수가 2 인 반사가 생성하는 GL(2, ℤ)의 부분군을 두 켤레류 R1, R2 로 나눈다. 고정되는 벡터와 부호가 바뀌는 벡터를 잡고, 둘이 기저가 아니면 두 계수가 모두 2분의 1 인 격자점이 있다는 계산이 (2)의 핵심이다. 출처는 정수행렬의 말로, 여기서는 격자와 직교행렬의 말로 적는다. (7)의 두 행렬이 R1 과 R2 의 생성원이다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.152, Figure 12.21, p.153"
    checked: original
    note: "출처는 격자를 칸의 모양으로 나누면서 직사각형과 마름모를 든다. 여기의 직사각 꼴과 마름모 꼴은 격자 하나가 아니라 격자와 반사행렬의 짝에 붙인 이름이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 준다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], $L$의 전체 점군 $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], 반사행렬 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 것이다. $L$은 $\mathbb{R}^2$의 격자이고 $M \in \operatorname{O}_L$이며 $\det M = -1$이라 하자. 곧 $M$은 $L$을 보존하는 반사행렬이다.
$$
\begin{aligned}
L^{M} &= \{x \in L : Mx = x\}, \\
L^{-M} &= \{x \in L : Mx = -x\}
\end{aligned}
$$
로 둔다.

1. (**거울 방향과 수직 방향**) $a \ne 0$, $b \ne 0$이 있어
   $$
   \begin{aligned}
   L^{M} &= \{ka : k \in \mathbb{Z}\}, \\
   L^{-M} &= \{kb : k \in \mathbb{Z}\}
   \end{aligned}
   $$
   이다. $a$와 $b$는 각각 부호를 빼면 하나로 정해지고 $\langle a, b \rangle = 0$이다.
2. (**두 꼴**) (1)의 $a$, $b$에 대하여 다음 가운데 정확히 하나가 성립한다.
   - (i) $a, b$는 $L$의 $\mathbb{Z}$-기저이다. 이때 $L$은 $M$에 대하여 **직사각 꼴**이라 한다.
   - (ii) $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$가 $L$의 $\mathbb{Z}$-기저이다. 이때 $L$은 $M$에 대하여 **마름모 꼴**이라 한다. $Mu = v$이고 $Mv = u$이다.

   어느 쪽인지는 $a$와 $b$의 부호를 바꾸어도 달라지지 않는다.
3. (**지표**) $L^{M} + L^{-M} = \{x + y : x \in L^{M},\ y \in L^{-M}\}$은 $L$의 [[subgroup|부분군]]이고, $L$에서의 [[lagrange-theorem|지표]]는 직사각 꼴이면 $1$, 마름모 꼴이면 $2$이다.
4. (**반대쪽 반사**) $-M \in \operatorname{O}_L$이고 $\det(-M) = -1$이다. $L$이 $-M$에 대하여 직사각 꼴인 것은 정확히 $M$에 대하여 직사각 꼴일 때이다.
5. (**둘 다 나온다**) $a$, $b \in \mathbb{R}^2$이 $0$이 아니고 $\langle a, b \rangle = 0$이면 $Ma = a$, $Mb = -b$인 반사행렬 $M$이 정확히 하나 있다. $a, b$가 정하는 격자는 $M$이 보존하는 직사각 꼴이고, $\tfrac{1}{2}(a + b), \tfrac{1}{2}(a - b)$가 정하는 격자는 $M$이 보존하는 마름모 꼴이며, 두 격자의 (1)의 벡터는 모두 이 $a$, $b$이다.
6. (**꼴은 바뀌지 않는다**) $L'$도 $\mathbb{R}^2$의 격자이고 $M' \in \operatorname{O}_{L'}$, $\det M' = -1$이라 하자. $S$가 [[invertible-matrix|가역]]인 $2 \times 2$ 행렬이고 $SL = L'$, $SMS^{-1} = M'$이면, $L$의 $M$에 대한 꼴과 $L'$의 $M'$에 대한 꼴은 같다. 거꾸로 두 꼴이 같으면 이런 $S$가 있다.
7. (**정수행렬**) $L$의 어떤 $\mathbb{Z}$-기저로 적은 $M$의 행렬은 직사각 꼴이면 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, 마름모 꼴이면 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이다. 이 두 행렬은 $GL_2(\mathbb{Z})$에서 켤레가 아니다. $GL_2(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. Lattices and $\mathbb{Z}$-bases are as in "Lattices in $\mathbb{R}^n$", the full point group $\operatorname{O}_L$ of $L$ as in "Translation Lattice and Point Group", and the reflection matrix $\operatorname{Rf}(\varphi)$ as in "Plane Rigid Motions in Matrix Form". Let $L$ be a lattice in $\mathbb{R}^2$ and let $M \in \operatorname{O}_L$ with $\det M = -1$. That is, $M$ is a reflection matrix preserving $L$. Put
$$
\begin{aligned}
L^{M} &= \{x \in L : Mx = x\}, \\
L^{-M} &= \{x \in L : Mx = -x\}.
\end{aligned}
$$

1. (**Mirror direction and perpendicular direction**) There are $a \ne 0$ and $b \ne 0$ with
   $$
   \begin{aligned}
   L^{M} &= \{ka : k \in \mathbb{Z}\}, \\
   L^{-M} &= \{kb : k \in \mathbb{Z}\}.
   \end{aligned}
   $$
   $a$ and $b$ are each unique up to sign, and $\langle a, b \rangle = 0$.
2. (**Two types**) For $a$, $b$ in (1), exactly one of the following holds.
   - (i) $a, b$ is a $\mathbb{Z}$-basis of $L$. Then $L$ is said to be of **rectangular type** with respect to $M$.
   - (ii) $u = \tfrac{1}{2}(a + b)$, $v = \tfrac{1}{2}(a - b)$ is a $\mathbb{Z}$-basis of $L$. Then $L$ is said to be of **rhombic type** with respect to $M$. Here $Mu = v$ and $Mv = u$.

   Which one holds does not change when the signs of $a$ and $b$ are changed.
3. (**Index**) $L^{M} + L^{-M} = \{x + y : x \in L^{M},\ y \in L^{-M}\}$ is a subgroup of $L$, and its index in $L$ is $1$ for the rectangular type and $2$ for the rhombic type.
4. (**The opposite reflection**) $-M \in \operatorname{O}_L$ and $\det(-M) = -1$. $L$ is of rectangular type with respect to $-M$ exactly when it is of rectangular type with respect to $M$.
5. (**Both occur**) If $a$, $b \in \mathbb{R}^2$ are nonzero and $\langle a, b \rangle = 0$, there is exactly one reflection matrix $M$ with $Ma = a$ and $Mb = -b$. The lattice determined by $a, b$ is preserved by $M$ and of rectangular type, the lattice determined by $\tfrac{1}{2}(a + b), \tfrac{1}{2}(a - b)$ is preserved by $M$ and of rhombic type, and for both lattices the vectors in (1) are these $a$, $b$.
6. (**The type does not change**) Let $L'$ also be a lattice in $\mathbb{R}^2$ and $M' \in \operatorname{O}_{L'}$ with $\det M' = -1$. If $S$ is an invertible $2 \times 2$ matrix with $SL = L'$ and $SMS^{-1} = M'$, then the type of $L$ with respect to $M$ and the type of $L'$ with respect to $M'$ are the same. Conversely, if the two types are the same, such an $S$ exists.
7. (**Integer matrices**) The matrix of $M$ in some $\mathbb{Z}$-basis of $L$ is $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ for the rectangular type and $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ for the rhombic type. These two matrices are not conjugate in $GL_2(\mathbb{Z})$, the group of invertible integer matrices.
:::

## 직관

벽돌을 쌓는 두 방법을 떠올려 봅시다. 모든 벽돌을 위아래로 줄 맞추어 쌓으면 벽돌의 모서리는 직사각형 칸을 이룹니다. 한 층마다 반 장씩 어긋나게 쌓으면 위층의 이음매가 아래층 벽돌의 한가운데에 옵니다. 두 벽은 모두 세로줄을 거울로 하여 좌우가 뒤집혀도 그대로입니다. 거울이 보존하는 격자는 이 두 가지뿐이라는 것이 이 정리입니다.

까닭은 이렇습니다. 격자의 점 $x$를 거울에 비춘 $Mx$도 격자의 점이므로, 합 $x + Mx$는 거울 방향의 격자점이고 차 $x - Mx$는 수직 방향의 격자점입니다. $x$는 이 둘의 합의 절반입니다. 그래서 $x$의 좌표는 $a$, $b$로 적을 때 기껏해야 $\tfrac{1}{2}$ 단위로만 어긋납니다. 한쪽 좌표만 어긋날 수는 없으므로, 어긋난 점이 있다면 칸의 한가운데입니다.

칸의 한가운데에 점이 있으면 원점에서 가장 가까운 한가운데 점들인 $u$와 $v$가 거울에 대해 서로의 상이고, 길이가 같은 두 변으로 된 칸, 곧 마름모를 만듭니다. 두 꼴의 이름은 여기서 왔습니다. 꼴은 거울을 정했을 때의 말입니다. 거울이 여럿인 격자는 거울마다 꼴이 다를 수 있습니다.

## 증명

:::idea
$x \in L$이면 $x + Mx \in L^{M}$이고 $x - Mx \in L^{-M}$이다. $x = \alpha a + \beta b$로 적으면 $2\alpha$와 $2\beta$가 정수이고, $\alpha$와 $\beta$는 함께 정수이거나 함께 정수가 아니다.
:::

:::hint[(2)]
$\alpha$가 정수이면 $x - \alpha a$는 어느 부분군에 드는가?
:::

:::proof
$M$은 반사행렬이므로 $M^2 = I$이고, $\{x \in \mathbb{R}^2 : Mx = x\}$와 $\{x \in \mathbb{R}^2 : Mx = -x\}$는 모두 $1$차원 부분공간이며 서로 수직이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)). $x \in L$이면
$$
\begin{aligned}
x + Mx &\in L^{M}, \\
x - Mx &\in L^{-M}
\end{aligned}
$$
이다. 이 두 줄을 (가)라 하자.

**1의 증명.** $L^{M} = \{0\}$이면 (가)에 의해 모든 $x \in L$에서 $Mx = -x$이다. $L$은 $\mathbb{R}^2$의 기저를 포함하므로 $M = -I$가 되어 $\det M = -1$에 어긋난다. $L^{-M} = \{0\}$이면 모든 $x \in L$에서 $Mx = x$이고 $M = I$가 되어 역시 어긋난다. $L^{M}$은 덧셈군의 부분군이고, 격자는 이산 부분군이므로 $L^{M}$도 이산 부분군이다. $L^{M}$은 $1$차원 부분공간에 포함되고 $0$이 아닌 원소를 가지므로, 길이가 $1$인 $\mathbb{Z}$-기저 $a$를 갖는다([[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (2)의 (ii)). $a'$도 그러하면 $a' = ka$, $a = la'$인 정수 $k$, $l$이 있고 $kl = 1$이므로 $a' = \pm a$이다. $L^{-M}$에서도 같은 논증으로 $b$를 얻는다. $a$와 $b$는 수직인 두 부분공간의 원소이므로 $\langle a, b \rangle = 0$이다.

**2의 증명.** $a$, $b$는 $\mathbb{R}^2$의 기저이다. $x \in L$을 $x = \alpha a + \beta b$로 쓰면 $x + Mx = 2\alpha a \in L^{M}$이고 $x - Mx = 2\beta b \in L^{-M}$이므로 $2\alpha$와 $2\beta$는 정수이다. $\alpha$가 정수이면 $\beta b = x - \alpha a \in L^{-M}$이므로 $\beta$도 정수이다. $\beta$가 정수이면 $\alpha a = x - \beta b \in L^{M}$이므로 $\alpha$도 정수이다. 따라서 $\alpha$, $\beta$는 모두 정수이거나, 모두 정수에 $\tfrac{1}{2}$을 더한 수이다.

모든 $x \in L$에서 앞의 경우이면 $L = \{ka + lb : k, l \in \mathbb{Z}\}$이고 $a, b$는 $L$의 $\mathbb{Z}$-기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (i)). 뒤의 경우인 $x \in L$이 있으면 $x - u$의 계수가 모두 정수이므로 $x - u \in L$이고 $u \in L$, $v = u - b \in L$이다. $a = u + v$이고 $b = u - v$이다. $L$의 원소 $y$는 계수가 모두 정수이거나 $y - u$의 계수가 모두 정수이므로, 어느 쪽이든 $u$와 $v$의 정수 계수 일차결합이다. $u$, $v$는 $\mathbb{R}^2$의 기저이므로 $L$의 $\mathbb{Z}$-기저이다. $Mu = \tfrac{1}{2}(a - b) = v$이고 $Mv = u$이다.

(i)이면 $u \notin L$이고 (ii)이면 $u \in L$이므로 둘은 함께 성립하지 않는다. $a$나 $b$의 부호를 바꾸면 $\{\pm u, \pm v\}$는 그대로이므로 $u \in L$인지는 달라지지 않는다.

**3의 증명.** $L^{M} + L^{-M} = \{ka + lb : k, l \in \mathbb{Z}\}$이고 이것은 $L$의 부분군이다. 직사각 꼴이면 $L$ 전체이다. 마름모 꼴이면 2의 증명에 의해 $L$의 원소는 이 부분군이나 $u$를 더한 잉여류 가운데 정확히 하나에 들므로 지표는 $2$이다.

**4의 증명.** $-I \in \operatorname{O}_L$이므로([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)) $-M \in \operatorname{O}_L$이고, $2 \times 2$ 행렬이므로 $\det(-M) = \det M$이다. $(-M)x = x$인 것은 $Mx = -x$인 것이므로 $M$ 대신 $-M$을 쓰면 $L^{M}$과 $L^{-M}$이 서로 바뀐다. 둘의 합은 그대로이므로 (3)에 의해 꼴은 같다.

**5의 증명.** $a = \lVert a \rVert(\cos\alpha, \sin\alpha)$라 하고([[polar-form|극형식과 편각]]의 (1), (4)) $M = \operatorname{Rf}(2\alpha)$라 하면 $Ma = a$이고, $a$에 수직인 벡터의 부호를 바꾸므로 $Mb = -b$이다. $a, b$는 기저이므로 이런 행렬은 하나뿐이다. $L_1 = \{ka + lb : k, l \in \mathbb{Z}\}$라 하자. $M(ka + lb) = ka - lb$이므로 $M \in \operatorname{O}_{L_1}$이고 $L_1^{M} = \{ka\}$, $L_1^{-M} = \{lb\}$이며 (2)의 (i)이다. $L_2 = \{ku + lv : k, l \in \mathbb{Z}\}$라 하자. $M(ku + lv) = lu + kv$이므로 $M \in \operatorname{O}_{L_2}$이다. $ku + lv$가 $L_2^{M}$에 드는 것은 정확히 $k = l$일 때이고 그때 $ka$이다. $L_2^{-M}$에 드는 것은 정확히 $l = -k$일 때이고 그때 $kb$이다. $u$, $v$가 $\mathbb{Z}$-기저이므로 (2)의 (ii)이다.

**6의 증명.** $x \in L$이면 $M'Sx = SMx$이므로 $Mx = \pm x$인 것은 정확히 $M'Sx = \pm Sx$(같은 부호)일 때이다. 따라서 $S$는 $L^{M}$을 $L'^{M'}$ 위로, $L^{-M}$을 $L'^{-M'}$ 위로 보내고, $L$의 부분군 $L^{M} + L^{-M}$을 $L'^{M'} + L'^{-M'}$ 위로 보낸다. $S$는 군 $L$에서 $L'$으로의 동형사상이므로 두 지표가 같고, (3)에 의해 꼴이 같다.

거꾸로 두 꼴이 같다고 하고 $L$과 $L'$의 (1)의 벡터를 $a, b$와 $a', b'$이라 하자. $Sa = a'$, $Sb = b'$인 가역행렬 $S$를 잡는다. 직사각 꼴이면 $S$는 $\mathbb{Z}$-기저 $a, b$를 $a', b'$으로, 마름모 꼴이면 $u, v$를 $u', v'$으로 보내므로 $SL = L'$이다. $SMS^{-1}$은 $a'$을 고정하고 $b'$을 $-b'$으로 보내므로 $M'$과 같다.

**7의 증명.** 직사각 꼴에서는 $\mathbb{Z}$-기저 $a, b$를, 마름모 꼴에서는 $u, v$를 쓰면 (1), (2)에서 행렬을 읽을 수 있다. 두 행렬을 차례로 $K_1$, $K_2$라 하자. 둘은 $\mathbb{Z}^2$을 보존하는 직교행렬이고 행렬식이 $-1$이며, 표준기저로 적은 자기 자신의 행렬이다. $K_1$에서는 $a = e_1$, $b = e_2$이므로 $\mathbb{Z}^2$은 $K_1$에 대하여 직사각 꼴이다. $K_2$가 고정하는 정수점은 $(k, k)$, 부호를 바꾸는 정수점은 $(k, -k)$이므로 $a = (1, 1)$, $b = (1, -1)$이고 $\tfrac{1}{2}(a + b) = e_1 \in \mathbb{Z}^2$이어서 마름모 꼴이다. $S \in GL_2(\mathbb{Z})$이고 $SK_1S^{-1} = K_2$이면 $S\mathbb{Z}^2 = \mathbb{Z}^2$이므로 (6)에 어긋난다.
:::

## 예시와 반례

:::example[벽돌 쌓기]
$a = (2, 0)$, $b = (0, 1)$이고 $M = \operatorname{Rf}(0)$이라 합시다. $a, b$가 정하는 격자는 가로 $2$, 세로 $1$인 벽돌을 줄 맞추어 쌓은 것이고 직사각 꼴입니다. $u = (1, \tfrac{1}{2})$, $v = (1, -\tfrac{1}{2})$이 정하는 격자에는 칸의 한가운데 점 $(1, \tfrac{1}{2})$이 더해집니다. 이것은 $M$에 대하여 마름모 꼴이고, 층의 높이를 $\tfrac{1}{2}$로 보면 반 장씩 어긋나게 쌓은 벽입니다. 두 격자를 보존하는 반사행렬은 같은데 꼴은 다릅니다.
:::

:::example[한 격자의 두 거울]
$\mathbb{Z}^2$은 첫째 축에 대한 반사 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$에 대하여 직사각 꼴이고, 대각선에 대한 반사 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에 대하여 마름모 꼴입니다. 뒤의 반사에서 $a = (1, 1)$, $b = (1, -1)$, $u = (1, 0)$, $v = (0, 1)$입니다. "직사각 꼴의 격자"라는 말은 어느 거울에 대한 것인지를 함께 말해야 뜻이 정해집니다.
:::

:::counterexample[실수행렬로는 구별되지 않는다]
$K_1 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$과 $K_2 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 $S = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$로 $SK_1S^{-1} = K_2$입니다. 직교행렬로도 켤레입니다. 그러나 $\det S = -2$이므로 $S$는 $\mathbb{Z}^2$을 $\mathbb{Z}^2$ 위로 보내지 않습니다. (6)에서 $SL = L'$이라는 조건을 빼면 거짓입니다.
:::

## 확인 질문

:::check[$L$이 $M$에 대하여 마름모 꼴이면 $L$에는 $M$이 맞바꾸는 두 벡터로 된 $\mathbb{Z}$-기저가 있다. 거꾸로 그런 $\mathbb{Z}$-기저가 있으면 마름모 꼴인가?]
그렇습니다. $\mathbb{Z}$-기저 $u, v$에서 $Mu = v$이면 $ku + lv$를 $M$이 고정하는 것은 $k = l$일 때이므로 $a = u + v$, 같은 까닭으로 $b = u - v$입니다. $u = \tfrac{1}{2}(a + b) \in L$이므로 직사각 꼴이 아닙니다.
:::

:::check[마름모 꼴에서 $\lVert a \rVert$와 $\lVert b \rVert$는 어떤 관계인가?]
정해진 관계가 없습니다. (5)에 의해 서로 수직이고 $0$이 아닌 두 벡터는 무엇이든 될 수 있습니다. $\lVert u \rVert = \lVert v \rVert$는 언제나 성립합니다. $M$이 길이를 바꾸지 않고 $u$를 $v$로 보내기 때문입니다.
:::
