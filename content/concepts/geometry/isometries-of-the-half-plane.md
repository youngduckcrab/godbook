---
title: 쌍곡 등거리사상 전체
title_en: All Isometries of the Hyperbolic Half-Plane
aliases: [쌍곡 등거리사상의 군, Isom(H), isometry group of the hyperbolic plane]
kind: theorem
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "상반평면의 쌍곡 등거리사상은 실수 행렬이 주는 일차분수변환이거나 그 식에 켤레를 넣은 것이고, 둘 다인 것은 없다. 전체는 합성으로 군이 되고 앞의 종류는 지표가 2인 정규부분군이다. 서로 다른 두 점의 상을 정하면 등거리사상은 종류마다 하나씩 남고, 등거리사상은 이상점까지 옮긴다."
requires: [real-number-arithmetic, square-root-exists, complex-number, complex-conjugate, modulus-of-complex-number, injective-surjective-bijective, inverse-function, function-composition, group, left-coset, lagrange-theorem, normal-subgroup, index-two-subgroup-is-normal, homeomorphism, determinant-over-a-field, special-linear-group, extended-complex-plane, moebius-transformation, half-plane-automorphisms, exponential-function, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.3.2 Möbius transformations of H², Proposition 2.3.4, p.65–66; 2.3.3 Isometries of H², Proposition 2.3.8, p.66"
    checked: original
    note: "출처는 상반평면을 보존하는 뫼비우스 변환과 반변환이 실수 계수의 두 가지 식으로 적히고 행렬식이 각각 1 과 −1 이라는 것, 앞의 것이 지표 2 인 부분군이라는 것, 그 전체가 등거리사상 전체라는 것을 진술한다. (1)과 (3)에 해당한다. 출처는 두 군이 같은 반전과 반사로 생성된다는 것에서 얻고, 이 항목은 두 점까지의 거리로 점을 정해 증명한다."
  - ref: martelli-geometric-topology
    loc: "2.2.5 The conformal sphere at infinity, Proposition 2.2.4, p.62"
    checked: original
    note: "출처는 등거리사상이 무한원의 구까지 하나뿐인 위상동형사상으로 넓혀진다는 것을 반직선의 동치류로 보인다. (6)은 차원이 2 일 때 이상점에서의 값을 행렬로 적은 것이고, 넓힌 사상의 연속은 다루지 않는다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.94–95; Exercises 3.2 의 8, p.98"
    checked: original
    note: "출처는 행렬식이 1 인 실수 계수의 일차분수변환이 등거리사상이고 합성이 행렬의 곱에 대응한다는 것을 다룬다. (2)의 첫 식과 겹친다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, 4.8 Exercise, p.34"
    checked: original
    note: "한 직선 위에 있지 않은 세 점을 고정하는 평면의 등거리사상이 항등함수라는 연습문제이다. (5)의 (iii)에서 두 사상 가운데 하나를 항등함수로 둔 것과 같은 말이고, 출처는 유클리드 평면과 쌍곡평면에 함께 통하는 공리로 다룬다."
  - ref: martelli-geometric-topology
    loc: "2.1.2 Isometries of the hyperboloid, Corollary 2.1.6, p.47; 2.1.10 Isometries of the conformal models, Proposition 2.1.29 의 증명, p.57"
    checked: original
    note: "2.1.6 은 한 점의 정규직교 틀을 다른 점의 틀로 옮기는 등거리사상이 정확히 하나라는 것이다. 차원이 2 이면 첫 벡터를 정했을 때 틀이 둘이고, (5)의 (i)에서 등거리사상이 둘인 것과 맞는다. 2.1.29 의 증명은 초평면 하나를 점마다 고정하고 항등함수가 아닌 등거리사상이 그 초평면에 대한 반사뿐이라는 것을 쓴다. 두 점을 고정하는 등거리사상의 수를 묻는 마지막 확인 질문의 답과 통한다."
  - ref: lebl-guide-complex-analysis
    loc: "3.5.2 소절 Automorphisms of the disc, Exercise 3.5.6, Exercise 3.5.7, p.89"
    checked: original
    note: "3.5.7 은 상반평면의 자기동형이 실수 계수이고 ad − bc > 0 인 일차분수변환이라는 연습문제이고 (3)에서 h_A 꼴 전체가 자기동형군과 같다는 것에 해당한다. 3.5.6 은 원판의 서로 다른 두 점을 맞바꾸는 자기동형이 하나라는 연습문제이고, (5)의 (i)에서 z′ = w, w′ = z 인 경우의 h_A 꼴 쪽이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 등거리사상과 $\operatorname{ref}_0(z) = -\overline{z}$는 [[hyperbolic-isometry|쌍곡 등거리사상]], 행렬식이 양수인 실행렬 $A$가 주는 함수 $h_A$는 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], $SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]]의 것이다. 쌍곡 직선과 이상점, 이상점 전체의 집합 $\partial_\infty\mathfrak{H}$는 [[hyperbolic-line|쌍곡 직선]], 행렬 $N$이 점 $P$를 보내는 점 $NP$는 [[moebius-transformation|뫼비우스 변환]], $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]]의 것이다. 이 항목의 행렬은 모두 성분이 실수인 $2 \times 2$ 행렬이다.

**등거리사상의 집합.** 쌍곡 등거리사상 $\mathfrak{H} \to \mathfrak{H}$ 전체의 집합을 $\operatorname{Isom}(\mathfrak{H})$로 쓴다.

**켤레가 드는 함수.** $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이고 $\det M < 0$이라 하자. $z \in \mathfrak{H}$이면 $c\overline{z} + d \ne 0$이고
$$
\overline{h}_M(z) = \frac{a\overline{z} + b}{c\overline{z} + d}
$$
는 $\mathfrak{H}$의 점이다(아래 증명). 이렇게 정한 함수를 $\overline{h}_M : \mathfrak{H} \to \mathfrak{H}$로 쓴다. 예컨대
$$
J = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}
$$
이면 $\overline{h}_J = \operatorname{ref}_0$이다. $s$가 $0$이 아닌 실수이면 $\overline{h}_{sM} = \overline{h}_M$이다.

다음이 성립한다. 아래에서 $z$, $w$, $u$는 $\mathfrak{H}$의 점이고 $\det A > 0$, $\det B > 0$, $\det M < 0$, $\det N < 0$이다.

1. (**모든 등거리사상**) $h_A$와 $\overline{h}_M$은 쌍곡 등거리사상이다. 거꾸로 $f \in \operatorname{Isom}(\mathfrak{H})$이면 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) $f = h_A$이고 $\det A = 1$인 $A$가 있다.
   - (ii) $f = \overline{h}_M$이고 $\det M = -1$인 $M$이 있다.

   이런 $A$나 $M$은 $-1$배를 빼고 하나로 정해진다. 특히 쌍곡 등거리사상은 모두 전단사이다. (i)인 것을 **$h_A$ 꼴**, (ii)인 것을 **$\overline{h}_M$ 꼴**이라 부른다.
2. (합성)
   $$
   \begin{aligned}
   h_A \circ h_B &= h_{AB}, \\
   h_A \circ \overline{h}_M &= \overline{h}_{AM}, \\
   \overline{h}_M \circ h_A &= \overline{h}_{MA}, \\
   \overline{h}_M \circ \overline{h}_N &= h_{MN}
   \end{aligned}
   $$
   이고, 역함수는 $h_A^{-1} = h_{A^{-1}}$, $\overline{h}_M^{\,-1} = \overline{h}_{M^{-1}}$이다.
3. (**군**) $\operatorname{Isom}(\mathfrak{H})$는 합성으로 군이고 항등원은 항등함수이다. $h_A$ 꼴인 것 전체는 $\operatorname{Isom}(\mathfrak{H})$의 지표가 $2$인 [[normal-subgroup|정규부분군]]이고, 군 $\operatorname{Bih}(\mathfrak{H})$와 같다. 두 등거리사상의 합성이 $h_A$ 꼴인 것은 정확히 둘 다 $h_A$ 꼴이거나 둘 다 $\overline{h}_M$ 꼴일 때이다.
4. (두 점까지의 거리) $s$, $t$가 서로 다른 양의 실수라 하자. $d_{\mathfrak{H}}(z, is) = d_{\mathfrak{H}}(w, is)$이고 $d_{\mathfrak{H}}(z, it) = d_{\mathfrak{H}}(w, it)$인 것은 정확히 $w = z$이거나 $w = -\overline{z}$일 때이다.
5. (**두 점에서의 값으로 정하기**)
   - (i) $z \ne w$이고 $z'$, $w' \in \mathfrak{H}$이며 $d_{\mathfrak{H}}(z, w) = d_{\mathfrak{H}}(z', w')$이면, $f(z) = z'$이고 $f(w) = w'$인 $f \in \operatorname{Isom}(\mathfrak{H})$는 정확히 둘이다. 하나는 $h_A$ 꼴이고 하나는 $\overline{h}_M$ 꼴이다.
   - (ii) $f$, $g \in \operatorname{Isom}(\mathfrak{H})$, $z \ne w$이고 $f(z) = g(z)$, $f(w) = g(w)$이면, $z$와 $w$를 지나는 쌍곡 직선 $L$의 모든 점에서 $f$와 $g$의 값이 같다.
   - (iii) (ii)에서 $u \notin L$이고 $f(u) = g(u)$이기도 하면 $f = g$이다.
6. (**위상과 이상점**) 쌍곡 등거리사상은 $\mathbb{C}$의 거리를 준 $\mathfrak{H}$에서 자신으로의 [[homeomorphism|위상동형사상]]이다. $f \in \operatorname{Isom}(\mathfrak{H})$이고 $P$가 이상점일 때 $f = h_A$이면 $f_{\partial}(P) = AP$, $f = \overline{h}_M$이면 $f_{\partial}(P) = MP$로 정한다. $f_{\partial}(P)$는 이상점이고 행렬을 고르는 것과 무관하다. $f_{\partial}(P) = P$이면 $f$가 이상점 $P$를 **고정한다**고 한다.
   - (i) $f_{\partial}$는 $\partial_\infty\mathfrak{H}$에서 자신으로의 전단사이다. $f$, $g \in \operatorname{Isom}(\mathfrak{H})$이면 $(f \circ g)_{\partial} = f_{\partial} \circ g_{\partial}$이고, 항등함수 $f$에서는 $f_{\partial}$도 항등함수이다. $s$, $t$가 둘 다 $0$은 아닌 실수이면 $(\operatorname{ref}_0)_{\partial}([s : t]) = [-s : t]$이다.
   - (ii) $L$이 이상점이 $P$, $Q$인 쌍곡 직선이면 $f(L)$은 이상점이 $f_{\partial}(P)$, $f_{\partial}(Q)$인 쌍곡 직선이다. $R$이 $z$에서 시작하여 $P$로 가는 쌍곡 반직선이면 $f(R)$은 $f(z)$에서 시작하여 $f_{\partial}(P)$로 가는 쌍곡 반직선이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic isometries, $\operatorname{ref}_0(z) = -\overline{z}$, the functions $h_A$, $SL_2(\mathbb{R})$, hyperbolic lines, ideal points, the set $\partial_\infty\mathfrak{H}$ of ideal points, $\jmath(z) = [z : 1]$ and the image $NP$ of a point under a matrix are those of their entries. All matrices in this entry are real $2 \times 2$ matrices.

**The set of isometries.** We write $\operatorname{Isom}(\mathfrak{H})$ for the set of all hyperbolic isometries $\mathfrak{H} \to \mathfrak{H}$.

**Functions with a conjugate.** Let $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with $\det M < 0$. If $z \in \mathfrak{H}$, then $c\overline{z} + d \ne 0$ and
$$
\overline{h}_M(z) = \frac{a\overline{z} + b}{c\overline{z} + d}
$$
is a point of $\mathfrak{H}$ (see the proof). We write $\overline{h}_M : \mathfrak{H} \to \mathfrak{H}$ for this function. For example, if
$$
J = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix},
$$
then $\overline{h}_J = \operatorname{ref}_0$. If $s$ is a nonzero real number, then $\overline{h}_{sM} = \overline{h}_M$.

The following hold. Below, $z$, $w$, $u$ are points of $\mathfrak{H}$, and $\det A > 0$, $\det B > 0$, $\det M < 0$, $\det N < 0$.

1. (**All isometries**) $h_A$ and $\overline{h}_M$ are hyperbolic isometries. Conversely, for $f \in \operatorname{Isom}(\mathfrak{H})$ exactly one of the following holds.
   - (i) $f = h_A$ for some $A$ with $\det A = 1$.
   - (ii) $f = \overline{h}_M$ for some $M$ with $\det M = -1$.

   Such an $A$ or $M$ is unique up to multiplication by $-1$. In particular every hyperbolic isometry is bijective. We say that $f$ is **of the form $h_A$** in case (i) and **of the form $\overline{h}_M$** in case (ii).
2. (Compositions)
   $$
   \begin{aligned}
   h_A \circ h_B &= h_{AB}, \\
   h_A \circ \overline{h}_M &= \overline{h}_{AM}, \\
   \overline{h}_M \circ h_A &= \overline{h}_{MA}, \\
   \overline{h}_M \circ \overline{h}_N &= h_{MN},
   \end{aligned}
   $$
   and the inverses are $h_A^{-1} = h_{A^{-1}}$ and $\overline{h}_M^{\,-1} = \overline{h}_{M^{-1}}$.
3. (**The group**) $\operatorname{Isom}(\mathfrak{H})$ is a group under composition, with the identity function as identity. The isometries of the form $h_A$ make up a normal subgroup of index $2$, which equals the group $\operatorname{Bih}(\mathfrak{H})$. A composition of two isometries is of the form $h_A$ if and only if both are of the form $h_A$ or both are of the form $\overline{h}_M$.
4. (Distances to two points) Let $s$, $t$ be distinct positive real numbers. Then $d_{\mathfrak{H}}(z, is) = d_{\mathfrak{H}}(w, is)$ and $d_{\mathfrak{H}}(z, it) = d_{\mathfrak{H}}(w, it)$ if and only if $w = z$ or $w = -\overline{z}$.
5. (**Determination by two values**)
   - (i) If $z \ne w$, $z', w' \in \mathfrak{H}$ and $d_{\mathfrak{H}}(z, w) = d_{\mathfrak{H}}(z', w')$, there are exactly two $f \in \operatorname{Isom}(\mathfrak{H})$ with $f(z) = z'$ and $f(w) = w'$. One is of the form $h_A$ and one is of the form $\overline{h}_M$.
   - (ii) If $f$, $g \in \operatorname{Isom}(\mathfrak{H})$, $z \ne w$, $f(z) = g(z)$ and $f(w) = g(w)$, then $f$ and $g$ agree at every point of the hyperbolic line $L$ through $z$ and $w$.
   - (iii) If moreover $f(u) = g(u)$ for some $u \notin L$, then $f = g$.
6. (**Topology and ideal points**) A hyperbolic isometry is a homeomorphism of $\mathfrak{H}$, with the distance of $\mathbb{C}$, onto itself. For $f \in \operatorname{Isom}(\mathfrak{H})$ and an ideal point $P$ put $f_{\partial}(P) = AP$ if $f = h_A$ and $f_{\partial}(P) = MP$ if $f = \overline{h}_M$. Then $f_{\partial}(P)$ is an ideal point and does not depend on the choice of the matrix. If $f_{\partial}(P) = P$, we say that $f$ **fixes** the ideal point $P$.
   - (i) $f_{\partial}$ is a bijection of $\partial_\infty\mathfrak{H}$ onto itself. If $f$, $g \in \operatorname{Isom}(\mathfrak{H})$, then $(f \circ g)_{\partial} = f_{\partial} \circ g_{\partial}$, and $f_{\partial}$ is the identity if $f$ is the identity. If $s$, $t$ are real and not both $0$, then $(\operatorname{ref}_0)_{\partial}([s : t]) = [-s : t]$.
   - (ii) If $L$ is a hyperbolic line with ideal points $P$, $Q$, then $f(L)$ is a hyperbolic line with ideal points $f_{\partial}(P)$, $f_{\partial}(Q)$. If $R$ is a hyperbolic ray starting at $z$ and going to $P$, then $f(R)$ is a hyperbolic ray starting at $f(z)$ and going to $f_{\partial}(P)$.
:::

## 직관

등거리사상을 하나도 놓치지 않고 찾는 방법은 점의 자리를 거리로 읽는 것입니다. 유클리드 평면에서 두 점까지의 거리를 알면 점의 후보는 많아야 둘이고, 둘은 두 점을 잇는 직선에 대해 대칭입니다. 상반평면에서도 똑같습니다. 허수축 위의 두 점까지의 거리를 알면 후보는 $z$와 $-\overline{z}$뿐입니다. 그래서 허수축의 두 점을 고정하는 등거리사상은 점마다 "그대로 두기"와 "뒤집기" 가운데 하나를 합니다. 허수축 밖의 두 점에서 한 점은 그대로 두고 다른 점만 뒤집으면 두 점 사이의 거리가 달라지므로, 모든 점에서 같은 쪽을 택해야 합니다.

아무 등거리사상이나 먼저 일차분수변환을 하나 이어 하면 두 점 $i$, $2i$를 고정하게 만들 수 있습니다. 그러니 등거리사상은 일차분수변환이거나, 한 번 뒤집은 다음의 일차분수변환입니다. 뒤의 것을 식으로 쓰면 $z$ 자리에 $\overline{z}$가 들어가고 행렬식의 부호가 음수로 바뀝니다. 음수인 행렬을 두 번 곱하면 양수가 되듯이, 뒤집는 사상 둘을 이어 하면 뒤집지 않는 사상이 됩니다.

(6)의 $f_{\partial}$는 상반평면의 가장자리에서 등거리사상이 하는 일입니다. 이상점은 상반평면의 점이 아니어서 $f$의 값이 없지만, 직선과 반직선이 어디로 가는지를 보면 이상점의 갈 곳도 정해집니다.

## 증명

:::idea
$d_{\mathfrak{H}}(z, is)$의 쌍곡코사인은 $(|z|^2 + s^2)/(2s\operatorname{Im} z)$이다. $s$를 두 값으로 바꾸어 빼면 $\operatorname{Im} z$가 나오고, 그다음 $|z|$가 나온다. 등거리사상에 일차분수변환을 이어 해서 $i$와 $2i$를 고정하게 만든 뒤 이것을 쓴다.
:::

:::hint[시작]
쌍곡 등거리사상의 (4)를 써서 $h_B \circ f$가 $i$와 $2i$를 고정하게 만드세요.
:::

:::hint[핵심]
$g$가 $i$와 $2i$를 고정하면 점마다 $g(z)$는 $z$이거나 $-\overline{z}$입니다. $g(z) = z$이고 $g(w) = -\overline{w}$라면 $|z - w| = |z + \overline{w}|$입니다. 두 제곱의 차를 계산하세요.
:::

:::proof
"등거리 (4)"는 [[hyperbolic-isometry|쌍곡 등거리사상]], "자기동형 (1)"은 [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]], "직선 (6)"은 [[hyperbolic-line|쌍곡 직선]]의 번호이다.

**켤레가 드는 함수.** $MJ = \begin{pmatrix} -a & b \\ -c & d \end{pmatrix}$이고 $\det(MJ) = -\det M > 0$이다. $z \in \mathfrak{H}$이면 $-\overline{z} \in \mathfrak{H}$이므로 $-c(-\overline{z}) + d = c\overline{z} + d \ne 0$이고
$$
h_{MJ}(-\overline{z}) = \frac{a\overline{z} + b}{c\overline{z} + d}
$$
는 $\mathfrak{H}$의 점이다. 곧
$$
\overline{h}_M = h_{MJ} \circ \operatorname{ref}_0
$$
이다. 등거리 (1), (2), (6)에 의해 $\overline{h}_M$은 전단사인 쌍곡 등거리사상이다. $\overline{h}_{sM} = \overline{h}_M$은 분자와 분모를 $s$로 나눈 것이다.

**2의 증명.** 자기동형 (3)은 행렬식이 $1$일 때의 $h_{AB} = h_A \circ h_B$이고, 자기동형 (1)에 의해 $h_{sA} = h_A$($s = 1/\sqrt{\det A}$)이므로 행렬식이 양수이기만 해도 성립한다. 등거리 (2)에 의해 $\operatorname{ref}_0 \circ h_A \circ \operatorname{ref}_0 = h_{JAJ}$이고, $\operatorname{ref}_0 \circ \operatorname{ref}_0$은 항등함수이므로 $\operatorname{ref}_0 \circ h_A = h_{JAJ} \circ \operatorname{ref}_0$이다. $JJ = I_2$를 쓰면
$$
\begin{aligned}
&h_A \circ \overline{h}_M = h_{AMJ} \circ \operatorname{ref}_0 = \overline{h}_{AM}, \\
&\overline{h}_M \circ h_A = h_{MJ} \circ h_{JAJ} \circ \operatorname{ref}_0 \\
&\qquad = h_{MAJ} \circ \operatorname{ref}_0 = \overline{h}_{MA}, \\
&\overline{h}_M \circ \overline{h}_N \\
&\qquad = h_{MJ} \circ h_{J(NJ)J} \circ \operatorname{ref}_0 \circ \operatorname{ref}_0 \\
&\qquad = h_{MN}
\end{aligned}
$$
이다. $h_{I_2}$는 항등함수이므로 역함수의 식이 나온다. $\det(M^{-1}) = 1/\det M < 0$이다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3), (4)).

**4의 증명.** $x = \operatorname{Im} z$, $y = \operatorname{Im} w$로 두자. $\cosh$는 $0$ 이상인 실수에서 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)) [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해 두 거리의 등식은
$$
\begin{aligned}
\frac{|z|^2 + s^2}{x} &= \frac{|w|^2 + s^2}{y}, \\
\frac{|z|^2 + t^2}{x} &= \frac{|w|^2 + t^2}{y}
\end{aligned}
$$
이다. 빼면 $(t^2 - s^2)/x = (t^2 - s^2)/y$이고 $t^2 \ne s^2$이므로 $x = y$이다. 그러면 $|z|^2 = |w|^2$이고 $(\operatorname{Re} z)^2 = (\operatorname{Re} w)^2$이다. 따라서 $w$는 $z$이거나 $-\overline{z}$이다. 거꾸로 $\operatorname{ref}_0$은 $is$와 $it$를 고정하는 쌍곡 등거리사상이므로 $w = -\overline{z}$일 때도 두 등식이 성립한다.

**1의 증명.** 첫 문장은 등거리 (1)과 위의 첫 문단이다. $f \in \operatorname{Isom}(\mathfrak{H})$라 하자. $d_{\mathfrak{H}}(f(i), f(2i)) = d_{\mathfrak{H}}(i, 2i)$이므로 등거리 (4)에 의해 $h_B(f(i)) = i$, $h_B(f(2i)) = 2i$인 $B \in SL_2(\mathbb{R})$가 있다. $g = h_B \circ f$는 $i$와 $2i$를 고정하는 쌍곡 등거리사상이므로, (4)에 의해 모든 $z$에서 $g(z)$는 $z$이거나 $-\overline{z}$이다.

$g$가 항등함수가 아니면 $g(w) \ne w$인 $w$가 있다. 이때 $g(w) = -\overline{w}$이고 $\operatorname{Re} w \ne 0$이다. $z$가 $\mathfrak{H}$의 점이라 하자. $\operatorname{Re} z = 0$이면 $z = -\overline{z}$이므로 $g(z) = -\overline{z}$이다. $\operatorname{Re} z \ne 0$이고 $g(z) = z$라 하면 $d_{\mathfrak{H}}(z, -\overline{w}) = d_{\mathfrak{H}}(z, w)$이고 $\operatorname{Im}(-\overline{w}) = \operatorname{Im} w$이므로 상반평면의 쌍곡 거리의 (1)에 의해 $|z + \overline{w}|^2 = |z - w|^2$이다. 그런데
$$
\begin{aligned}
&|z + \overline{w}|^2 - |z - w|^2 \\
&\quad = 4\operatorname{Re} z\operatorname{Re} w \ne 0
\end{aligned}
$$
이므로 모순이다. 따라서 모든 $z$에서 $g(z) = -\overline{z}$이고 $g = \operatorname{ref}_0$이다.

그러므로 $f = h_{B^{-1}} \circ g$는 $h_{B^{-1}}$이거나 $h_{B^{-1}} \circ \operatorname{ref}_0 = \overline{h}_{B^{-1}J}$이고, $\det(B^{-1}J) = -1$이다. 둘 다일 수는 없다. $h_A = \overline{h}_M = h_{MJ} \circ \operatorname{ref}_0$이면 $\operatorname{ref}_0 = h_{(MJ)^{-1}A}$인데, 이것은 등거리 (5)에서 $A$를 $I_2$로 둔 것과 어긋난다. $\det A = \det B = 1$이고 $h_A = h_B$이면 자기동형 (3)에 의해 $B$는 $A$이거나 $-A$이다. $\det M = \det N = -1$이고 $\overline{h}_M = \overline{h}_N$이면 $\operatorname{ref}_0$을 오른쪽에 합성하여 $h_{MJ} = h_{NJ}$이고, $NJ$가 $MJ$이거나 $-MJ$이므로 $N$은 $M$이거나 $-M$이다.

**3의 증명.** (1)에 의해 쌍곡 등거리사상은 전단사이므로 등거리 (6)에 의해 합성과 역함수가 다시 쌍곡 등거리사상이고, $\operatorname{Isom}(\mathfrak{H})$는 군이다. $h_A$ 꼴 전체 $H$는 자기동형 (2)에 의해 $\operatorname{Bih}(\mathfrak{H})$이고 (2)에 의해 부분군이다. 마지막 문장은 (1)과 (2)에서 나온다. $\overline{h}_M = \operatorname{ref}_0 \circ h_{JM}$이고 $\det(JM) > 0$이므로 $\overline{h}_M$ 꼴 전체는 [[left-coset|잉여류]] $\operatorname{ref}_0 H$이다. 곧 왼쪽 잉여류는 $H$와 $\operatorname{ref}_0 H$ 둘이고, [[lagrange-theorem|라그랑주 정리]]의 뜻으로 지표가 $2$이다. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $H$는 정규부분군이다.

**5의 증명.** 먼저 $z' = z$, $w' = w$인 경우를 본다. $a = \exp(d_{\mathfrak{H}}(z, w))$로 두면 $a > 1$이고 $d_{\mathfrak{H}}(i, ia) = d_{\mathfrak{H}}(z, w)$이므로 등거리 (4)에 의해 $h_C(z) = i$, $h_C(w) = ia$인 $C \in SL_2(\mathbb{R})$가 있다.
$$
r = h_C^{-1} \circ \operatorname{ref}_0 \circ h_C
$$
로 두면 (2)에 의해 $r$는 $\overline{h}_M$ 꼴이고 $z$와 $w$를 고정한다. $r(u) = u$인 것은 정확히 $h_C(u)$가 허수축에 들 때이다. 곧 $r$의 고정점 전체는 $h_C^{-1}$에 의한 허수축의 상이고, 직선 (6)과 (3)에 의해 $z$와 $w$를 지나는 쌍곡 직선 $L$이다. $k \in \operatorname{Isom}(\mathfrak{H})$가 $z$와 $w$를 고정한다고 하자. $k$가 $h_A$ 꼴이면 등거리 (4)에 의해 항등함수이다. $k$가 $\overline{h}_M$ 꼴이면 $r \circ k$는 $h_A$ 꼴이고 $z$, $w$를 고정하므로 항등함수이고, $r \circ r$가 항등함수이므로 $k = r$이다.

(i) 등거리 (4)에 의해 $h_B(z) = z'$, $h_B(w) = w'$인 $B \in SL_2(\mathbb{R})$가 있다. $f(z) = z'$, $f(w) = w'$인 것은 정확히 $h_B^{-1} \circ f$가 $z$와 $w$를 고정할 때이므로, 그런 $f$는 $h_B$와 $h_B \circ r$ 둘이고 (2)에 의해 뒤의 것은 $\overline{h}_M$ 꼴이다. (ii) $g^{-1} \circ f$는 $z$와 $w$를 고정하므로 항등함수이거나 $r$이고, 어느 쪽이나 $L$의 모든 점을 고정한다. (iii) $r$의 고정점은 $L$의 점뿐이므로 $g^{-1} \circ f$가 $u \notin L$도 고정하면 항등함수이다.

**6의 증명.** $f$와 $f^{-1}$은 쌍곡 등거리사상이므로 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)에 의해 $\mathbb{C}$의 거리로도 연속이고, $f$는 위상동형사상이다. $P = [s : t]$($s$, $t$는 둘 다 $0$은 아닌 실수)이면 $AP$와 $MP$의 대표는 가역인 실행렬과 $0$이 아닌 실수의 쌍의 곱이므로 다시 그런 쌍이고, $AP$, $MP$는 이상점이다. $f$가 $h_A$ 꼴이면서 $\overline{h}_M$ 꼴일 수는 없고, 같은 꼴의 행렬은 실수배를 빼고 하나이므로($f$를 주는 행렬의 행렬식을 $1$이나 $-1$로 맞추면 (1)이 된다) 값은 행렬을 고르는 것과 무관하다.

(i) $(MN)P = M(NP)$이므로([[moebius-transformation|뫼비우스 변환]]의 (2)) (2)에서 합성의 등식이 나온다. $I_2P = P$이므로 항등함수에 대한 말이 성립하고, $f_{\partial}$와 $(f^{-1})_{\partial}$는 서로 역함수여서 전단사이다. $\operatorname{ref}_0 = \overline{h}_J$이고 $J[s : t] = [-s : t]$이다. (ii) $f = h_A$이면 직선 (6)의 (i)과 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (6)이다. $f = \operatorname{ref}_0$이면 직선 (6)의 (ii)와 쌍곡 선분과 반직선의 (6)이다. $\overline{h}_M = h_{MJ} \circ \operatorname{ref}_0$이므로 일반의 경우는 (i)에 의해 둘을 이어 얻는다.
:::

## 예시와 반례

:::example[단위원에서 뒤집는 등거리사상]
$M = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $\det M = -1$이고 $\overline{h}_M(z) = 1/\overline{z}$입니다. $|z| = 1$인 점은 $z\overline{z} = 1$이므로 모두 고정됩니다. $M^2 = I_2$이므로 (2)에 의해 두 번 하면 항등함수입니다. $f = \overline{h}_M$으로 두면 $f_{\partial}([s : t]) = [t : s]$이므로, $f$가 고정하는 이상점은 $\jmath(1)$과 $\jmath(-1)$입니다.
:::

:::example[두 점의 상이 정하는 두 등거리사상]
$i$를 $1 + i$로, $2i$를 $1 + 2i$로 보내는 쌍곡 등거리사상을 모두 찾아봅시다. $z$를 $z + 1$로 보내는 사상이 하나이고, 먼저 $\operatorname{ref}_0$을 한 뒤 $1$을 더하는 사상, 곧 $z$를 $1 - \overline{z}$로 보내는 사상이 다른 하나입니다. (5)의 (i)에 의해 이 둘뿐입니다. 둘은 허수축의 모든 점에서 값이 같고, 허수축 밖의 점, 예컨대 $1 + i$에서는 $2 + i$와 $i$로 다릅니다.
:::

:::counterexample[행렬식이 양수인 행렬에 켤레를 넣은 식]
$M = I_2$로 두고 $\overline{h}_M$의 식을 쓰면 값이 $\overline{z}$입니다. $z \in \mathfrak{H}$이면 $\operatorname{Im} \overline{z} < 0$이므로 이 식은 $\mathfrak{H}$에서 $\mathfrak{H}$로 가는 함수를 주지 않습니다. $\det M < 0$이라는 조건이 $\mathfrak{H}$로 돌아오게 하는 조건입니다.
:::

:::counterexample[한 직선 위의 세 점에서 같은 두 등거리사상]
항등함수와 $\operatorname{ref}_0$은 $i$, $2i$, $3i$의 세 점에서 값이 같지만 서로 다릅니다. (5)의 (iii)에서 셋째 점 $u$가 직선 $L$ 밖에 있어야 한다는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$z$에서의 값이 $(2\overline{z} + 3)/(\overline{z} + 1)$인 함수는 쌍곡 등거리사상인가?]
그렇습니다. $M = \begin{pmatrix} 2 & 3 \\ 1 & 1 \end{pmatrix}$의 행렬식이 $-1$이므로 (1)에 의해 $\overline{h}_M$ 꼴의 쌍곡 등거리사상입니다. 켤레를 뺀 $(2z + 3)/(z + 1)$은 행렬식이 음수여서 $\mathfrak{H}$를 $\mathfrak{H}$로 보내지 않습니다.
:::

:::check[$i$와 $2i$를 고정하는 쌍곡 등거리사상은 몇 개인가?]
둘입니다. (5)의 (i)에서 $z' = z = i$, $w' = w = 2i$로 둔 것이고, 항등함수와 $\operatorname{ref}_0$입니다.
:::
