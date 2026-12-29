---
title: 정사각 격자와 육각 격자
title_en: Square and Hexagonal Lattices
aliases: [정사각형 격자, 정삼각형 격자, 육각형 격자, 격자의 가장 짧은 벡터, square lattice, hexagonal lattice, triangular lattice, shortest vectors of a lattice]
kind: theorem
field: geometry
msc: ["11H06", "20H15", "52C05"]
level: undergrad
summary: "평면의 격자가 90도 회전으로 자기 자신에 옮겨지면 가장 짧은 벡터와 그것을 90도 돌린 벡터가 격자의 기저이고, 120도 회전으로 옮겨지면 가장 짧은 벡터와 그것을 120도 돌린 벡터가 기저이다. 앞의 격자를 보존하는 직교행렬은 8개, 뒤의 격자를 보존하는 직교행렬은 12개이고, 두 종류는 겹치지 않는다."
requires: [polar-form, subset-of-finite-set, maximum-of-finite-set, floor-function, standard-inner-product, norm-in-inner-product-space, basis, subgroup, rotation-group, orthogonal-matrix, lattice-in-rn, plane-isometries-in-matrix-form, finite-subgroups-of-o2, translation-lattice-and-point-group, crystallographic-restriction]
proof: full
sources:
  - ref: ishii-nolla-ueda-dimer-models
    loc: "4 Finite subgroups of GL(2, Z), Proposition 4.1 과 증명, p.11–12"
    checked: original
    note: "가장 짧은 벡터와 그것을 돌린 벡터가 ℤ-기저라는 발상과, 가장 짧은 벡터가 만드는 정사각형이나 육각형을 군이 보존한다는 것이 출처에 있다. 출처는 세 점 0, v, Av 가 만드는 삼각형 안에 다른 격자점이 없다고 적고, 여기서는 좌표를 반올림한 나머지의 길이를 어림한다. 가장 짧은 벡터가 위수 4 인 회전에서는 ±v, ±Av 이고 위수 3 인 회전에서는 ±v, ±Av, ±A²v 라는 (3), (4)의 (ii)도 출처의 증명에 있다. (6)의 표에서 R 의 두 행렬과 60도 회전의 행렬은 출처의 C4, C3, C6 의 생성원과 같다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, The Wallpaper Groups, p.151–152"
    checked: original
    note: "출처는 격자의 벡터에 가장 짧은 길이가 있다는 것을 분명한 일로 적고, 격자의 칸 모양 다섯 가운데 정사각형과 육각형을 든다. (1)은 그 길이가 있다는 것의 증명이다."
  - ref: martelli-geometric-topology
    loc: "3.4.8 Flat tori, p.95"
    checked: original
    note: "출처는 정삼각형을 이루는 두 벡터가 생성하는 격자를 육각형 원환면의 예로 든다. 여기의 육각 격자는 그것을 돌리고 늘인 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], $L$의 전체 점군 $\operatorname{O}_L$은 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]], $\operatorname{Rt}(\theta)$와 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathrm{Dp}_m$은 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 것이다. $L$은 $\mathbb{R}^2$의 격자이다. $0$이 아닌 $x \in \mathbb{R}^2$은 $x = \lVert x \rVert(\cos\alpha, \sin\alpha)$의 꼴이다([[polar-form|극형식과 편각]]의 (1), (4)).

**가장 짧은 벡터.** $v \in L$이 $L$의 **가장 짧은 벡터**라는 것은 $v \ne 0$이고, $0$이 아닌 모든 $x \in L$에서 $\lVert v \rVert \le \lVert x \rVert$라는 뜻이다.

**두 가지 격자.** $v \in \mathbb{R}^2$, $v \ne 0$이 있어 $v$, $\operatorname{Rt}(\pi/2)v$가 $L$의 $\mathbb{Z}$-기저이면 $L$을 **정사각 격자**(square lattice)라 한다. $v \ne 0$이 있어 $v$, $\operatorname{Rt}(2\pi/3)v$가 $L$의 $\mathbb{Z}$-기저이면 $L$을 **육각 격자**(hexagonal lattice)라 한다.

다음이 성립한다. (3), (4)에서 $v = \lVert v \rVert(\cos\alpha, \sin\alpha)$이다.

1. (**있다**) $L$에는 가장 짧은 벡터가 있고 그 개수는 유한하다.
2. (**회전으로 판정하기**) $L$이 정사각 격자인 것은 정확히 $\operatorname{Rt}(\pi/2) \in \operatorname{O}_L$일 때이다. 다음은 서로 동치이다. (i) $L$은 육각 격자이다. (ii) $\operatorname{Rt}(2\pi/3) \in \operatorname{O}_L$이다. (iii) $\operatorname{Rt}(\pi/3) \in \operatorname{O}_L$이다.
3. (**정사각 격자**) $L$이 정사각 격자이고 $v$가 $L$의 가장 짧은 벡터이면, $R = \operatorname{Rt}(\pi/2)$로 둘 때 다음이 성립한다.
   - (i) $v, Rv$는 $L$의 $\mathbb{Z}$-기저이고, 정수 $k$, $l$에서 $\lVert kv + lRv \rVert^2 = (k^2 + l^2)\lVert v \rVert^2$이다.
   - (ii) $L$의 가장 짧은 벡터는 $\pm v$, $\pm Rv$의 $4$개이다.
   - (iii) $\operatorname{O}_L = \operatorname{Rt}(\alpha)\mathrm{Dp}_4\operatorname{Rt}(\alpha)^{-1}$이고 원소는 $8$개이다.
4. (**육각 격자**) $L$이 육각 격자이고 $v$가 $L$의 가장 짧은 벡터이면, $R = \operatorname{Rt}(2\pi/3)$으로 둘 때 다음이 성립한다.
   - (i) $v, Rv$는 $L$의 $\mathbb{Z}$-기저이고, 정수 $k$, $l$에서 $\lVert kv + lRv \rVert^2 = (k^2 - kl + l^2)\lVert v \rVert^2$이다.
   - (ii) $L$의 가장 짧은 벡터는 $\pm v$, $\pm Rv$, $\pm(v + Rv)$의 $6$개이고, 이들은 $\operatorname{Rt}(k\pi/3)v$, $0 \le k \le 5$이다.
   - (iii) $\operatorname{O}_L = \operatorname{Rt}(\alpha)\mathrm{Dp}_6\operatorname{Rt}(\alpha)^{-1}$이고 원소는 $12$개이다.
5. (**겹치지 않는다**) 정사각 격자이면서 육각 격자인 격자는 없다.
6. (**기저로 적은 행렬**) (3)과 (4)의 $\mathbb{Z}$-기저 $v, Rv$에서 다음 직교행렬은 모두 $\operatorname{O}_L$에 들고, 첫째 열과 둘째 열이 $v$와 $Rv$의 상의 좌표인 정수행렬은 표와 같다.

   | | 정사각 격자 | 육각 격자 |
   |---|---|---|
   | $R$ | $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ |
   | $\operatorname{Rt}(\pi/3)$ | | $\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$ |
   | $v$를 고정하는 반사 $\operatorname{Rf}(2\alpha)$ | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | $\begin{pmatrix} 1 & -1 \\ 0 & -1 \end{pmatrix}$ |
   | $v$와 $Rv$를 맞바꾸는 반사 | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ |
:::

:::english
Give $\mathbb{R}^2$ the standard inner product and its norm. Lattices and $\mathbb{Z}$-bases are as in "Lattices in $\mathbb{R}^n$", the full point group $\operatorname{O}_L$ of $L$ as in "Translation Lattice and Point Group", $\operatorname{Rt}(\theta)$ and $\operatorname{Rf}(\varphi)$ as in "Plane Rigid Motions in Matrix Form", and $\mathrm{Dp}_m$ as in "Finite Subgroups of O(2) and E(2)". Let $L$ be a lattice in $\mathbb{R}^2$. A nonzero $x \in \mathbb{R}^2$ has the form $x = \lVert x \rVert(\cos\alpha, \sin\alpha)$.

**Shortest vectors.** $v \in L$ is a **shortest vector** of $L$ if $v \ne 0$ and $\lVert v \rVert \le \lVert x \rVert$ for all nonzero $x \in L$.

**Two kinds of lattices.** If there is $v \in \mathbb{R}^2$, $v \ne 0$, such that $v$, $\operatorname{Rt}(\pi/2)v$ is a $\mathbb{Z}$-basis of $L$, then $L$ is called a **square lattice**. If there is $v \ne 0$ such that $v$, $\operatorname{Rt}(2\pi/3)v$ is a $\mathbb{Z}$-basis of $L$, then $L$ is called a **hexagonal lattice**.

The following hold. In (3) and (4), $v = \lVert v \rVert(\cos\alpha, \sin\alpha)$.

1. (**Existence**) $L$ has a shortest vector, and the number of shortest vectors is finite.
2. (**Criterion by rotations**) $L$ is a square lattice exactly when $\operatorname{Rt}(\pi/2) \in \operatorname{O}_L$. The following are equivalent. (i) $L$ is a hexagonal lattice. (ii) $\operatorname{Rt}(2\pi/3) \in \operatorname{O}_L$. (iii) $\operatorname{Rt}(\pi/3) \in \operatorname{O}_L$.
3. (**Square lattices**) Let $L$ be a square lattice, $v$ a shortest vector of $L$, and $R = \operatorname{Rt}(\pi/2)$.
   - (i) $v, Rv$ is a $\mathbb{Z}$-basis of $L$, and $\lVert kv + lRv \rVert^2 = (k^2 + l^2)\lVert v \rVert^2$ for integers $k$, $l$.
   - (ii) The shortest vectors of $L$ are the $4$ vectors $\pm v$, $\pm Rv$.
   - (iii) $\operatorname{O}_L = \operatorname{Rt}(\alpha)\mathrm{Dp}_4\operatorname{Rt}(\alpha)^{-1}$, and it has $8$ elements.
4. (**Hexagonal lattices**) Let $L$ be a hexagonal lattice, $v$ a shortest vector of $L$, and $R = \operatorname{Rt}(2\pi/3)$.
   - (i) $v, Rv$ is a $\mathbb{Z}$-basis of $L$, and $\lVert kv + lRv \rVert^2 = (k^2 - kl + l^2)\lVert v \rVert^2$ for integers $k$, $l$.
   - (ii) The shortest vectors of $L$ are the $6$ vectors $\pm v$, $\pm Rv$, $\pm(v + Rv)$, and these are $\operatorname{Rt}(k\pi/3)v$, $0 \le k \le 5$.
   - (iii) $\operatorname{O}_L = \operatorname{Rt}(\alpha)\mathrm{Dp}_6\operatorname{Rt}(\alpha)^{-1}$, and it has $12$ elements.
5. (**No overlap**) No lattice is both square and hexagonal.
6. (**Matrices in the basis**) For the $\mathbb{Z}$-bases $v, Rv$ of (3) and (4), the following orthogonal matrices all belong to $\operatorname{O}_L$, and the integer matrices whose first and second columns are the coordinates of the images of $v$ and $Rv$ are as in the table.

   | | square lattice | hexagonal lattice |
   |---|---|---|
   | $R$ | $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$ |
   | $\operatorname{Rt}(\pi/3)$ | | $\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$ |
   | the reflection $\operatorname{Rf}(2\alpha)$ fixing $v$ | $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | $\begin{pmatrix} 1 & -1 \\ 0 & -1 \end{pmatrix}$ |
   | the reflection interchanging $v$ and $Rv$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ | $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ |
:::

## 직관

바둑판의 교차점은 정사각 격자이고, 동전을 가장 촘촘하게 늘어놓았을 때의 중심들은 육각 격자입니다. 바둑판에서는 한 점의 가장 가까운 이웃이 넷이고, 동전에서는 여섯입니다. 이 정리는 거꾸로 읽을 때 힘이 있습니다. 격자가 어떻게 생겼는지 몰라도, 90도나 120도 돌려서 포개진다는 것만 알면 바둑판이거나 동전 배열입니다. 크기와 방향만 다를 수 있습니다.

증명의 도구는 가장 가까운 이웃입니다. 가장 짧은 벡터 $v$를 돌린 것도 격자의 벡터이므로, $v$와 $Rv$로 만든 칸이 평면을 덮습니다. 격자의 점이 칸의 꼭짓점이 아닌 곳에 있다면 가장 가까운 꼭짓점까지의 거리가 $\lVert v \rVert$보다 짧아집니다. 그 차이도 격자의 벡터이므로 $v$가 가장 짧다는 것에 어긋납니다. 칸이 정사각형이나 두 변의 길이가 같고 각이 120도인 마름모일 때 이 거리를 어림할 수 있습니다.

전체 점군의 크기도 이웃으로 셉니다. 격자를 보존하는 직교행렬은 이웃을 이웃으로 보내고, $v$가 어느 이웃으로 갔는지와 뒤집혔는지로 정해집니다. 그래서 이웃의 수의 두 배입니다.

## 증명

:::idea
격자의 원소를 실수 계수로 적고 계수를 가장 가까운 정수로 반올림한다. 남은 벡터의 길이가 $\lVert v \rVert$보다 작으므로 $0$이다.
:::

:::hint[(4)의 (i)]
$|s| \le \tfrac{1}{2}$, $|t| \le \tfrac{1}{2}$이면 $s^2 - st + t^2$은 얼마 이하인가?
:::

:::hint[(3)의 (iii)]
$A \in \operatorname{O}_L$이면 $Av$도 가장 짧은 벡터이다. $Av = R^kv$이면 $R^{-k}A$는 $v$를 고정한다.
:::

:::proof
**1의 증명.** $L$에는 $0$이 아닌 원소 $x_0$이 있다. $X = \{x \in L : x \ne 0,\ \lVert x \rVert \le \lVert x_0 \rVert\}$은 공집합이 아니고, [[lattice-in-rn|ℝⁿ 의 격자]]의 (3)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $\{\lVert x \rVert : x \in X\}$는 공집합이 아닌 유한집합이므로 최솟값 $\mu$를 갖는다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). $X$에 들지 않는 $0$ 아닌 원소의 길이는 $\lVert x_0 \rVert$보다 크므로, 가장 짧은 벡터 전체는 $\{x \in X : \lVert x \rVert = \mu\}$이고 이것은 공집합이 아닌 유한집합이다.

**(3), (4)의 (i)의 준비.** $\beta$가 $\pi/2$이거나 $2\pi/3$이고 $R = \operatorname{Rt}(\beta) \in \operatorname{O}_L$이며 $v$가 $L$의 가장 짧은 벡터라 하자. $L$이 정사각 격자나 육각 격자라는 것은 아직 가정하지 않는다. $c = 2\cos\beta$라 하면 $\beta = \pi/2$일 때 $c = 0$이고 $\beta = 2\pi/3$일 때 $c = -1$이다([[crystallographic-restriction|결정학적 제한]]의 (1)). $\langle v, Rv \rangle = \cos\beta\,\lVert v \rVert^2$이고 $\lVert Rv \rVert = \lVert v \rVert$이므로 실수 $s$, $t$에서
$$
\begin{aligned}
&\lVert sv + tRv \rVert^2 \\
&\quad = (s^2 + cst + t^2)\lVert v \rVert^2
\end{aligned}
$$
이다. 이 식을 (가)라 하자. $\sin\beta \ne 0$이므로 $v$, $Rv$는 $\mathbb{R}^2$의 기저이다. $x \in L$이라 하고 $x = sv + tRv$로 쓰자. $k = \lfloor s + \tfrac{1}{2} \rfloor$, $l = \lfloor t + \tfrac{1}{2} \rfloor$이면 $|s - k| \le \tfrac{1}{2}$, $|t - l| \le \tfrac{1}{2}$이다([[floor-function|바닥 함수]]의 (1)). $w = x - kv - lRv \in L$이고 (가)에 의해
$$
\begin{aligned}
\lVert w \rVert^2 &\le \bigl(\tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{4}\bigr)\lVert v \rVert^2 \\
&< \lVert v \rVert^2
\end{aligned}
$$
이므로 $w = 0$이다. 곧 $x = kv + lRv$이다. $v$, $Rv \in L$이므로 $v$, $Rv$는 $L$을 정하고 $L$의 $\mathbb{Z}$-기저이다([[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (i)).

**2의 증명.** 방금 보인 것에 의해 $\operatorname{Rt}(\pi/2) \in \operatorname{O}_L$이면 $L$은 정사각 격자이고, $\operatorname{Rt}(2\pi/3) \in \operatorname{O}_L$이면 $L$은 육각 격자이다. 가장 짧은 벡터는 (1)에 의해 있다. 거꾸로 $v$, $Rv$가 $L$의 $\mathbb{Z}$-기저라 하자. $R^2 = cR - I$이므로([[crystallographic-restriction|결정학적 제한]]의 (1)) $R(Rv) = cRv - v \in L$이고 $RL \subseteq L$이다. 따라서 $R \in \operatorname{O}_L$이다([[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)).

$\operatorname{Rt}(\pi/3) \in \operatorname{O}_L$이면 그 제곱 $\operatorname{Rt}(2\pi/3)$도 $\operatorname{O}_L$에 든다. 거꾸로 $R = \operatorname{Rt}(2\pi/3) \in \operatorname{O}_L$이면 $-I \in \operatorname{O}_L$이므로 $-R^2 = \operatorname{Rt}(\pi + 4\pi/3) = \operatorname{Rt}(\pi/3)$도 $\operatorname{O}_L$에 든다.

**3의 증명.** (2)에 의해 $R \in \operatorname{O}_L$이므로 준비에서 (i)이 나온다. $k$, $l$이 정수일 때 $k^2 + l^2 = 1$인 $(k, l)$은 $(\pm 1, 0)$, $(0, \pm 1)$이고, $(0, 0)$이 아니면 $k^2 + l^2 \ge 1$이므로 (ii)이다. $R^2 = -I$이므로 가장 짧은 벡터는 $v$, $Rv$, $R^2v$, $R^3v$이다.

(iii) $N = \operatorname{Rf}(2\alpha)$라 하자. $Nv = v$이고([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (3)) $NRv = R^{-1}Nv = R^{-1}v \in L$이므로 $N \in \operatorname{O}_L$이다. $A \in \operatorname{O}_L$이라 하자. $A$는 $L$을 $L$ 위로 보내고 길이를 바꾸지 않으므로 $Av$는 가장 짧은 벡터이고 $Av = R^kv$인 $k$가 있다. $R^{-k}A$는 $v$를 고정하는 직교행렬이다. 행렬식이 $1$이면 $R^{-k}A = I$이고, $-1$이면 $R^{-k}AN$이 $v$를 고정하는 회전행렬이어서 $R^{-k}A = N$이다. 따라서
$$
\begin{aligned}
\operatorname{O}_L = {}&\{R^k : 0 \le k \le 3\} \\
&\cup \{R^kN : 0 \le k \le 3\}
\end{aligned}
$$
이다. $N = \operatorname{Rt}(\alpha)\operatorname{Rf}(0)\operatorname{Rt}(\alpha)^{-1}$이고 회전행렬은 서로 교환되므로 오른쪽은 $\operatorname{Rt}(\alpha)\mathrm{Dp}_4\operatorname{Rt}(\alpha)^{-1}$이다. 원소는 $8$개이다([[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (1)).

**4의 증명.** 준비에서 $c = -1$이므로 (i)이다. $4(k^2 - kl + l^2) = (2k - l)^2 + 3l^2$이므로 $(k, l) \ne (0, 0)$이면 $k^2 - kl + l^2$은 양의 정수이다. 이것이 $1$이면 $(2k - l)^2 + 3l^2 = 4$이므로 $l = 0$, $k = \pm 1$이거나 $l = 1$, $k \in \{0, 1\}$이거나 $l = -1$, $k \in \{0, -1\}$이다. 따라서 가장 짧은 벡터는 $\pm v$, $\pm Rv$, $\pm(v + Rv)$이다. $\rho = \operatorname{Rt}(\pi/3) = -R^2 = R + I$이므로 $\rho v = v + Rv$, $\rho^2v = Rv$, $\rho^3v = -v$이고 $\rho^4v = -\rho v$, $\rho^5v = -\rho^2v$이다. 여섯은 서로 다르다. $R$이 $v$를 $Rv$로 보내므로 $NRv = R^{-1}v \in L$이고 $N \in \operatorname{O}_L$이다. (iii)은 $R$ 대신 $\rho$를, $0 \le k \le 3$ 대신 $0 \le k \le 5$를 써서 3의 (iii)과 같은 계산으로 얻는다. 곧 $Av = \rho^kv$이고 $\rho^{-k}A \in \{I, N\}$이므로 $\operatorname{O}_L = \{\rho^k\} \cup \{\rho^kN\}$은 $\operatorname{Rt}(\alpha)\mathrm{Dp}_6\operatorname{Rt}(\alpha)^{-1}$이고 원소는 $12$개이다.

**5의 증명.** $\operatorname{O}_L$의 원소가 $8$개이면서 $12$개일 수는 없다.

**6의 증명.** $R^2 = cR - I$이므로 $R$은 $v$를 $Rv$로, $Rv$를 $-v + cRv$로 보낸다. $\rho = R + I$는 $v$를 $v + Rv$로, $Rv$를 $R^2v + Rv = -v$로 보낸다. $N$은 $v$를 고정하고 $Rv$를 $R^{-1}v = (cI - R)v = cv - Rv$로 보낸다. 끝으로 $RN$은 $v$를 $Rv$로, $Rv$를 $RR^{-1}v = v$로 보내므로 $v$와 $Rv$를 맞바꾸고, 행렬식이 $-1$이므로 반사행렬이다. $R$, $N$, $\rho$가 $\operatorname{O}_L$에 들므로 $RN$도 든다. $c = 0$과 $c = -1$을 넣으면 표가 나온다.
:::

## 예시와 반례

:::example[기울어진 정사각 격자]
$v = (2, 1)$이면 $\operatorname{Rt}(\pi/2)v = (-1, 2)$입니다. 이 둘이 정하는 격자 $L$은 정사각 격자이고 $\lVert v \rVert^2 = 5$입니다. $L$의 가장 짧은 벡터는 $\pm(2, 1)$, $\pm(-1, 2)$입니다. $L$을 보존하는 반사 넷은 $(2, 1)$, $(-1, 2)$, $(1, 3)$, $(3, -1)$의 방향에 대한 것이고, 첫째 축에 대한 반사는 $(2, 1)$을 $(2, -1)$로 보내는데 이것은 $L$에 없으므로 여기에 들지 않습니다.
:::

:::counterexample[가장 짧은 두 벡터가 수직이 아닌 다른 격자]
$(1, 0)$과 $(\tfrac{1}{3}, 1)$이 정하는 격자는 어느 쪽도 아닙니다. $\lVert k(1, 0) + l(\tfrac{1}{3}, 1) \rVert^2 = (k + \tfrac{l}{3})^2 + l^2$이므로 가장 짧은 벡터는 $\pm(1, 0)$ 둘뿐입니다. (3)과 (4)에 의하면 정사각 격자에는 넷, 육각 격자에는 여섯이 있어야 합니다.
:::

## 확인 질문

:::check[$L$이 정사각 격자이고 $x \in L$이 $0$이 아니면 $x$와 $\operatorname{Rt}(\pi/2)x$는 $L$의 $\mathbb{Z}$-기저인가?]
그렇다고 할 수 없습니다. $\mathbb{Z}^2$에서 $x = (1, 1)$이면 $x$와 $(-1, 1)$은 두 좌표의 합이 짝수인 점만 만들고 $(1, 0)$을 만들지 못합니다. (3)의 (i)은 가장 짧은 벡터에 대한 말입니다.
:::

:::check[정사각 격자의 가장 짧은 벡터가 $4$개라는 것에서 가장 짧은 벡터가 $4$개인 격자는 모두 정사각 격자라고 할 수 있는가?]
없습니다. $p = (1, 0)$과 $q = (\tfrac{1}{4}, \tfrac{\sqrt{15}}{4})$가 정하는 격자에서 $\lVert kp + lq \rVert^2 = k^2 + \tfrac{1}{2}kl + l^2$입니다. $k$와 $l$이 모두 $0$이 아니면 이 값은 $\tfrac{3}{4}(k^2 + l^2) \ge \tfrac{3}{2}$이므로 가장 짧은 벡터는 $\pm p$, $\pm q$의 넷입니다. 그런데 $\langle p, q \rangle = \tfrac{1}{4} \ne 0$이어서 $q$는 $\pm\operatorname{Rt}(\pi/2)p$가 아니고, (3)의 (ii)에 의해 정사각 격자가 아닙니다.
:::
