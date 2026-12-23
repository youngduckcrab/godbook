---
title: 사영변환
title_en: Projective Transformations
aliases: [사영평면의 사영변환, 사영평면의 좌표 바꾸기, projective transformation, projective change of coordinates, homography]
kind: definition
field: algebraic-geometry
msc: ["51A10", "14N05"]
level: undergrad
summary: 3 × 3 가역행렬을 대표에 곱하면 사영평면에서 자기 자신으로 가는 전단사가 정해진다. 이 사영변환은 직선을 직선으로 옮기고, 두 행렬이 같은 변환을 주는 것은 서로 상수배일 때뿐이며, 점과 그 점을 지나는 직선의 쌍을 아무 쌍으로나 옮길 수 있다.
requires: [injective-surjective-bijective, image-and-preimage, function-composition, inverse-function, operation-on-equivalence-classes, field, ring-homomorphism, matrix-over-a-ring, matrix-product-over-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, invertible-matrix-over-a-field, invertible-matrix-over-a-domain, projective-plane-over-a-field, lines-in-the-projective-plane]
sources:
  - ref: mathlib4-projective-space
    loc: "Projectivization/Action.lean:40–62(작용의 정의), :69–91, :94–102(두 점을 두 점으로 옮기기), :187–189(항등함수를 주는 행렬), :245, :251; Projectivization/Basic.lean:209–219, :232, :237(사상이 정하는 함수와 합성)"
    checked: original
    note: "출처는 벡터공간의 가역인 선형사상의 군이 사영공간에 작용하는 것으로 적는다. (1)은 작용의 정의(:40–48)와 smul_mk, (4)의 (iii)의 서로 다른 두 점에 관한 부분은 linearEquiv_is_two_pretransitive 에 해당한다. SL_mulAction_ker 는 행렬식이 1 인 행렬 가운데 항등함수를 주는 것이 스칼라행렬이라는 것으로, (2)에서 한 행렬이 단위행렬인 경우와 같은 내용이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절 Line bundle O(1) on CPⁿ. Maps to projective spaces., Proposition 7.3, p.30; 20절 Rational surfaces. Del Pezzo surfaces., 목록의 k = 3 과 k = 4, p.92"
    checked: original
    note: "Proposition 7.3 은 복소 사영공간의 자기동형군이 PGL(n + 1, ℂ) 라는 것이고, 그 증명은 가역행렬이 자기동형을 정하며 항등함수를 주는 행렬이 스칼라행렬이라는 말로 시작한다. (1)과 (2)가 이 부분에 해당한다. 모든 자기동형이 행렬에서 온다는 나머지 부분은 이 항목이 다루지 않는다. p.92 의 k = 3 은 복소수 위에서 한 직선 위에 있지 않은 세 점을 (1 : 0 : 0), (0 : 1 : 0), (0 : 0 : 1) 로 잡을 수 있다고 적고 이것이 (4)의 (i)에 해당한다. k = 4 는 네 점을 정해진 네 점으로 옮길 수 있다고 적는다. 이 항목은 세 점까지만 다룬다."
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, src/det/projplane.tex:408–436"
    checked: original
    note: "출처는 사영변환을 정의하지 않고 네 점의 대표가 간단한 좌표를 갖는 기저를 잡는다. 세 점이 한 직선 위에 있지 않으면 대표가 기저를 이룬다는 단계(:425–429)가 (4)의 (i)과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$, $\mathbb{P}^1(k)$, 점 $[v]$, 대표, 다른 체로 옮긴 점 $\iota(P)$는 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이고, 직선, $\ell_u$, 직선 $PQ$, "한 직선 위에 있다", "한 점을 지난다"는 [[lines-in-the-projective-plane|사영평면의 직선]]의 것이다. 군 $GL_n(k)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, 곱 $Mv$, $MN$과 전치 $M^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. $e_1, e_2, e_3$은 $k^3$의 표준기저이다. 곧 $[e_1] = [1 : 0 : 0]$, $[e_2] = [0 : 1 : 0]$, $[e_3] = [0 : 0 : 1]$이다.

$M \in GL_3(k)$이고 $P = [v] \in \mathbb{P}^2(k)$일 때
$$
MP = [Mv]
$$
로 정한다. $P$에서의 값이 $MP$인 함수 $\mathbb{P}^2(k) \to \mathbb{P}^2(k)$를 **$M$이 정하는 사영변환**(projective transformation)이라 한다. 함수 $\mathbb{P}^2(k) \to \mathbb{P}^2(k)$가 **사영변환**인 것은 정확히 그 함수가 어떤 $M \in GL_3(k)$가 정하는 사영변환일 때이다. $\mathbb{P}^2(k)$의 부분집합 $A$에 대하여 $MA = \{MP : P \in A\}$로 쓴다.

다음이 성립한다. $M, N, M' \in GL_3(k)$이다.

1. (전단사와 합성) $MP$는 대표 $v$와 무관하게 정해지고, $M$이 정하는 사영변환은 전단사이다. 모든 점 $P$에서 $I_3P = P$이고 $M(NP) = (MN)P$이다. 따라서 사영변환의 합성은 사영변환이고, $M$이 정하는 사영변환의 역함수는 $M^{-1}$이 정하는 사영변환이다.
2. (같은 변환을 주는 행렬) $M$과 $M'$이 같은 사영변환을 정하는 것은 정확히 $M' = cM$인 $c \in k^{\times}$이 있을 때이다. 더 나아가 네 점 $P = [e_1], [e_2], [e_3], [e_1 + e_2 + e_3]$에서 $MP = M'P$이기만 하면 $M' = cM$인 $c \in k^{\times}$이 있다.
3. (직선)
   - (i) $u \in k^3 - \{0\}$이면 $M\ell_u = \ell_w$이고, 여기서 $w = (M^{-1})^T u$이다. 따라서 $\ell$이 직선이면 $M\ell$도 직선이고, 점 $P$가 $\ell$ 위에 있는 것은 정확히 $MP$가 $M\ell$ 위에 있을 때이다.
   - (ii) 몇 개의 점이 한 직선 위에 있는 것은 정확히 그 점들을 $M$이 정하는 사영변환으로 옮긴 점들이 한 직선 위에 있을 때이고, 몇 개의 직선이 한 점을 지나는 것은 정확히 옮긴 직선들이 한 점을 지날 때이다.
   - (iii) $P \ne Q$이면 직선 $PQ$는 직선 $(MP)(MQ)$로 옮겨지고, $\ell \ne \ell'$이면 $\ell$과 $\ell'$의 교점은 $M\ell$과 $M\ell'$의 교점으로 옮겨진다.
4. (정해진 자리로 옮기기)
   - (i) 세 점 $P = [p]$, $Q = [q]$, $R = [r]$이 한 직선 위에 있지 않으면, 열이 차례로 $p$, $q$, $r$인 행렬 $M$은 가역이고 $M[e_1] = P$, $M[e_2] = Q$, $M[e_3] = R$이다. 따라서 $P'$, $Q'$, $R'$도 한 직선 위에 있지 않은 세 점이면 $P$, $Q$, $R$을 차례로 $P'$, $Q'$, $R'$으로 옮기는 사영변환이 있다.
   - (ii) $P$가 직선 $\ell$ 위의 점이고 $P'$이 직선 $\ell'$ 위의 점이면, $MP = P'$이고 $M\ell = \ell'$인 $M \in GL_3(k)$가 있다. 특히 $P$가 직선 $\ell$ 위의 점이면, $M[0 : 0 : 1] = P$이고 $M$이 직선 $y = 0$을 $\ell$로 옮기는 $M \in GL_3(k)$가 있다.
   - (iii) $P$가 직선 $\ell$ 위에 있지 않은 점이고 $P'$이 직선 $\ell'$ 위에 있지 않은 점일 때도 $MP = P'$, $M\ell = \ell'$인 $M \in GL_3(k)$가 있다. 서로 다른 두 점을 차례로 서로 다른 두 점으로 옮기는 사영변환과, 서로 다른 두 직선을 차례로 서로 다른 두 직선으로 옮기는 사영변환도 있다.
5. (한 점을 옮기는 행렬끼리의 비교) $H \in GL_3(k)$라 하자.
   - (i) $H[0 : 0 : 1] = [0 : 0 : 1]$인 것은 정확히 $h_{1,3} = h_{2,3} = 0$일 때이다. 이때 $h_{3,3} \ne 0$이고, 행이 $(h_{1,1}, h_{1,2})$와 $(h_{2,1}, h_{2,2})$인 $2 \times 2$ 행렬은 가역이다.
   - (ii) $M[0 : 0 : 1] = M'[0 : 0 : 1]$인 것은 정확히 $M' = MH$이고 (i)의 조건을 만족하는 $H \in GL_3(k)$가 있을 때이다.
6. (다른 체로 옮기기) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\iota(M) \in GL_3(K)$이고, $\mathbb{P}^2(k)$의 모든 점 $P$에서 $\iota(MP) = \iota(M)\iota(P)$이다. $\iota(M)$은 $M$을 성분마다 $\iota$로 옮긴 행렬이다.
7. (사영직선에서) $N \in GL_2(k)$이면 $[v]$를 $[Nv]$로 보내는 함수 $\mathbb{P}^1(k) \to \mathbb{P}^1(k)$도 대표와 무관하게 정해지고 전단사이며, (1)의 등식을 만족한다.
:::

:::english
Let $k$ be a field. The sets $\mathbb{P}^2(k)$ and $\mathbb{P}^1(k)$, the points $[v]$, representatives, and the point $\iota(P)$ carried to another field are those of the entry on the projective plane over a field; lines, $\ell_u$, the line $PQ$, "lie on one line" and "pass through one point" are those of the entry on lines in the projective plane. The group $GL_n(k)$ is that of the entry on invertible matrices over an integral domain, and the products $Mv$, $MN$ and the transpose $M^T$ are those of the entry on matrix products over a ring. The list $e_1, e_2, e_3$ is the standard basis of $k^3$; that is, $[e_1] = [1 : 0 : 0]$, $[e_2] = [0 : 1 : 0]$, $[e_3] = [0 : 0 : 1]$.

For $M \in GL_3(k)$ and $P = [v] \in \mathbb{P}^2(k)$ we put
$$
MP = [Mv].
$$
The function $\mathbb{P}^2(k) \to \mathbb{P}^2(k)$ whose value at $P$ is $MP$ is called the **projective transformation given by $M$**. A function $\mathbb{P}^2(k) \to \mathbb{P}^2(k)$ is a **projective transformation** exactly when it is the projective transformation given by some $M \in GL_3(k)$. For a subset $A$ of $\mathbb{P}^2(k)$ we write $MA = \{MP : P \in A\}$.

The following hold. Here $M, N, M' \in GL_3(k)$.

1. (Bijectivity and composition) $MP$ does not depend on the representative $v$, and the projective transformation given by $M$ is a bijection. For every point $P$ we have $I_3P = P$ and $M(NP) = (MN)P$. Hence a composition of projective transformations is a projective transformation, and the inverse function of the projective transformation given by $M$ is the one given by $M^{-1}$.
2. (Matrices giving the same transformation) $M$ and $M'$ give the same projective transformation exactly when there is $c \in k^{\times}$ with $M' = cM$. Moreover, if only $MP = M'P$ at the four points $P = [e_1], [e_2], [e_3], [e_1 + e_2 + e_3]$, then there is $c \in k^{\times}$ with $M' = cM$.
3. (Lines)
   - (i) If $u \in k^3 - \{0\}$, then $M\ell_u = \ell_w$, where $w = (M^{-1})^T u$. Hence if $\ell$ is a line, so is $M\ell$, and a point $P$ lies on $\ell$ exactly when $MP$ lies on $M\ell$.
   - (ii) Several points lie on one line exactly when the points to which the projective transformation given by $M$ carries them lie on one line, and several lines pass through one point exactly when the lines to which they are carried pass through one point.
   - (iii) If $P \ne Q$, the line $PQ$ is carried to the line $(MP)(MQ)$, and if $\ell \ne \ell'$, the intersection point of $\ell$ and $\ell'$ is carried to the intersection point of $M\ell$ and $M\ell'$.
4. (Moving to prescribed positions)
   - (i) If three points $P = [p]$, $Q = [q]$, $R = [r]$ do not lie on one line, then the matrix $M$ whose columns are $p$, $q$, $r$ is invertible, and $M[e_1] = P$, $M[e_2] = Q$, $M[e_3] = R$. Hence if $P'$, $Q'$, $R'$ are also three points that do not lie on one line, there is a projective transformation carrying $P$, $Q$, $R$ to $P'$, $Q'$, $R'$ in this order.
   - (ii) If $P$ is a point on a line $\ell$ and $P'$ is a point on a line $\ell'$, then there is $M \in GL_3(k)$ with $MP = P'$ and $M\ell = \ell'$. In particular, if $P$ is a point on a line $\ell$, there is $M \in GL_3(k)$ such that $M[0 : 0 : 1] = P$ and $M$ carries the line $y = 0$ to $\ell$.
   - (iii) If $P$ is a point not on a line $\ell$ and $P'$ is a point not on a line $\ell'$, there is also $M \in GL_3(k)$ with $MP = P'$ and $M\ell = \ell'$. There is also a projective transformation carrying two distinct points to two distinct points in this order, and one carrying two distinct lines to two distinct lines in this order.
5. (Comparing matrices that move one point to the same place) Let $H \in GL_3(k)$.
   - (i) $H[0 : 0 : 1] = [0 : 0 : 1]$ exactly when $h_{1,3} = h_{2,3} = 0$. In this case $h_{3,3} \ne 0$, and the $2 \times 2$ matrix with rows $(h_{1,1}, h_{1,2})$ and $(h_{2,1}, h_{2,2})$ is invertible.
   - (ii) $M[0 : 0 : 1] = M'[0 : 0 : 1]$ exactly when there is $H \in GL_3(k)$ satisfying the condition in (i) with $M' = MH$.
6. (Passing to another field) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $\iota(M) \in GL_3(K)$, and $\iota(MP) = \iota(M)\iota(P)$ for every point $P$ of $\mathbb{P}^2(k)$. Here $\iota(M)$ is $M$ carried by $\iota$ entry by entry.
7. (On the projective line) If $N \in GL_2(k)$, then the function $\mathbb{P}^1(k) \to \mathbb{P}^1(k)$ that sends $[v]$ to $[Nv]$ is also well defined and bijective, and it satisfies the equalities in (1).
:::

## 직관

바닥에 그린 바둑판무늬를 비스듬히 사진 찍으면 정사각형은 찌그러지고 나란한 줄은 한 점으로 모입니다. 길이도 각도 평행도 남지 않습니다. 그래도 곧은 줄은 사진에서도 곧고, 세 줄이 한 점에서 만나면 사진에서도 한 점에서 만납니다. 사영변환은 이런 사진 찍기를 식으로 적은 것이고, (3)이 끝까지 남는 성질입니다.

식으로는 단순합니다. $k^3$에서 원점을 지나는 직선이 점이므로, 가역인 선형사상으로 $k^3$을 한꺼번에 움직이면 점은 점으로, 원점을 지나는 평면은 평면으로 갑니다. 모든 벡터를 똑같이 $c$배 하는 것은 원점을 지나는 직선을 제자리에 두므로, 행렬에서 상수배만큼은 보이지 않습니다. 그것이 (2)입니다.

(4)는 계산을 쉽게 하는 도구입니다. 사영변환으로 바뀌지 않는 성질을 증명할 때는 문제의 점과 직선을 좌표가 간단한 자리로 옮겨 놓고 계산해도 됩니다. 점 $P$를 $[0 : 0 : 1]$로 옮기는 방법은 하나가 아니므로, 옮긴 뒤에 정한 양이 방법에 달려 있지 않은지 따질 때는 (5)를 씁니다.

## 증명

:::idea
점과 직선의 식은 모두 곱 $Mv$에서 나온다. (2)는 $M^{-1}M'$이 네 벡터를 각각 상수배한다는 것을 견주고, (4)는 옮기려는 자리의 대표를 행렬의 열로 놓는다.
:::

:::hint
$N = M^{-1}M'$이 $Ne_i = c_ie_i$이고 $N(e_1 + e_2 + e_3) = c(e_1 + e_2 + e_3)$이면 $c_1$, $c_2$, $c_3$은 어떤 수입니까?
:::

:::hint
점 $P$와 그 점을 지나는 직선 $\ell$은, $P$와 $\ell$ 위의 다른 점 하나와 $\ell$ 밖의 점 하나로 바꾸어 생각할 수 있습니다.
:::

:::proof
$M$이 가역이고 $v \ne 0$이면 $Mv \ne 0$이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)). 두 항목의 가역이라는 말이 같다는 것은 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (7)이다.

**(1)** $v = cv'$이고 $c \in k^{\times}$이면 $Mv = c(Mv')$이므로 $[Mv] = [Mv']$이다. 따라서 [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수가 정해진다. $I_3v = v$이고 $M(Nv) = (MN)v$이므로 두 등식이 성립한다. 여기에 $N = M^{-1}$을 넣고 두 행렬의 자리를 바꾸어 한 번 더 넣으면 $M(M^{-1}P) = P = M^{-1}(MP)$이다. 따라서 $M$이 정하는 사영변환은 전단사이고 그 역함수는 $M^{-1}$이 정하는 것이다.

**(2)** $M' = cM$이고 $c \in k^{\times}$이면 $M'v = c(Mv)$이므로 $M'P = MP$이다. 거꾸로 네 점에서 두 값이 같다고 하고 $N = M^{-1}M'$이라 하자. (1)에 의해 네 점에서 $NP = P$이다. 따라서 $i \in \{1, 2, 3\}$마다 $Ne_i = c_ie_i$인 $c_i \in k^{\times}$이 있고, $N(e_1 + e_2 + e_3) = c(e_1 + e_2 + e_3)$인 $c \in k^{\times}$이 있다. $N(e_1 + e_2 + e_3) = c_1e_1 + c_2e_2 + c_3e_3$이므로 좌표를 견주면 $c_1 = c_2 = c_3 = c$이다. $N$의 $i$번째 열이 $ce_i$이므로 $N = cI_3$이고, $M' = MN = cM$이다. 모든 점에서 같으면 네 점에서도 같으므로 앞 문장의 "정확히"도 성립한다.

**(3)** (i) $u$와 $x$를 $3 \times 1$ 행렬로 보면 $L_u(x)$는 $1 \times 1$ 행렬 $u^Tx$의 성분이다. $w = (M^{-1})^Tu$이면 $w \ne 0$이고
$$
\begin{aligned}
w^T(Mx) &= (u^TM^{-1})(Mx) \\
&= u^Tx
\end{aligned}
$$
이므로 $L_w(Mx) = L_u(x)$이다. 곧 $P \in \ell_u$인 것은 정확히 $MP \in \ell_w$일 때이다. (1)에 의해 $\mathbb{P}^2(k)$의 점은 모두 $MP$ 꼴이므로 $M\ell_u = \ell_w$이다. (ii) 점들이 직선 $\ell$ 위에 있으면 옮긴 점들은 직선 $M\ell$ 위에 있고, 직선들이 점 $S$를 지나면 옮긴 직선들은 $MS$를 지난다. 거꾸로는 $M^{-1}$에 같은 말을 쓴다. (iii) $MP \ne MQ$이고 $M$이 직선 $PQ$를 옮긴 직선은 $MP$와 $MQ$를 지난다. $M\ell \ne M\ell'$이고 두 직선의 교점을 옮긴 점은 $M\ell$과 $M\ell'$ 위에 있다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (2)에 의해 그런 직선과 점은 하나뿐이다.

**(4)** (i) 사영평면의 직선의 (5)의 (i)에 의해 $p, q, r$은 일차독립이므로 체 위의 가역행렬의 (4)에 의해 $M$은 가역이다. $Me_1 = p$, $Me_2 = q$, $Me_3 = r$이다. $P'$, $Q'$, $R'$에 대한 행렬을 $M'$이라 하면 $M'M^{-1}$이 정하는 사영변환이 구하는 것이다.

(ii) 사영평면의 직선의 (4)의 (iii)에 의해 $\ell$ 위에 $P$와 다른 점 $Q$가 있다. 같은 항목의 (1)의 (ii)에 의해 $\ell$에 해당하는 $2$차원 부분공간은 $k^3$이 아니므로 $\ell$ 위에 있지 않은 점 $R$이 있다. $P$와 $Q$를 지나는 직선은 $\ell$뿐이므로 $P$, $Q$, $R$은 한 직선 위에 있지 않다. $\ell'$과 $P'$에서도 같은 방법으로 $Q'$, $R'$을 잡고 (i)로 $P$, $Q$, $R$을 $P'$, $Q'$, $R'$으로 옮긴다. (3)의 (iii)에 의해 직선 $\ell = PQ$는 직선 $P'Q' = \ell'$으로 간다. 뒷부분은 점 $[0 : 0 : 1]$이 직선 $y = 0$ 위에 있으므로 앞부분에서 나온다.

(iii) $P$가 $\ell$ 위에 있지 않으면 $\ell$ 위의 서로 다른 두 점 $Q$, $R$을 잡는다. $Q$와 $R$을 지나는 직선은 $\ell$뿐이므로 $P$, $Q$, $R$은 한 직선 위에 있지 않다. $P'$과 $\ell'$에서도 그렇게 하고 (i)과 (3)의 (iii)을 쓴다. 서로 다른 두 점 $P$, $Q$에는 직선 $PQ$ 위에 있지 않은 점 $R$을 더해 (i)을 쓴다. 서로 다른 두 직선 $\ell$, $m$에는 교점 $I$와, $\ell$ 위의 $I$와 다른 점 $Q$와, $m$ 위의 $I$와 다른 점 $R$을 잡는다. 직선 $IQ$는 $\ell$이고 $R$이 $\ell$ 위에 있으면 $R$도 두 직선의 교점이 되어 $R = I$이므로, $I$, $Q$, $R$은 한 직선 위에 있지 않다. $\ell = IQ$, $m = IR$이므로 (i)과 (3)의 (iii)을 쓰면 된다.

**(5)** (i) $He_3 = (h_{1,3}, h_{2,3}, h_{3,3})$이고 이것은 $0$이 아니다. $[He_3] = [e_3]$인 것은 정확히 $He_3 = ce_3$인 $c \in k^{\times}$이 있을 때, 곧 정확히 $h_{1,3} = h_{2,3} = 0$일 때이고, 이때 $h_{3,3} = c \ne 0$이다. $2 \times 2$ 행렬을 $B$라 하고 $B(s, t) = 0$이라 하자. $H(s, t, 0) = (0, 0, d)$이고 $d = h_{3,1}s + h_{3,2}t$이므로 $H(s, t, -dc^{-1}) = (0, 0, d) - dc^{-1}(0, 0, c) = 0$이다. $H$가 가역이므로 $s = t = 0$이고, 체 위의 가역행렬의 (4)에 의해 $B$는 가역이다. (ii) $H = M^{-1}M'$이라 하면 $M' = MH$이고, (1)에 의해 $M[e_3] = M'[e_3]$인 것은 정확히 $[e_3] = H[e_3]$일 때이다. $M' = MH$인 $H$는 이것 하나뿐이다.

**(6)** 체 위의 가역행렬의 (6)에 의해 $\iota(M)$은 가역이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)에 의해 $\iota(Mv) = \iota(M)\iota(v)$이다.

**(7)** (1)의 증명에서 $3$을 $2$로 바꾸면 된다.
:::

## 예시와 반례

:::example[좌표평면의 평행이동]
$a, b \in k$일 때 행이 $(1, 0, a)$, $(0, 1, b)$, $(0, 0, 1)$인 행렬은 가역이고, 이 행렬이 정하는 사영변환은 $[x : y : 1]$을 $[x + a : y + b : 1]$로 보냅니다. 좌표평면에서 보면 평행이동입니다. 무한원점 $[x : y : 0]$은 모두 제자리에 있습니다. 평행이동이 직선의 방향을 바꾸지 않는다는 것과 맞습니다.
:::

:::example[평행한 두 직선을 원점에서 만나게 하기]
$\mathbb{P}^2(\mathbb{R})$에서 $[x : y : z]$를 $[z : y : x]$로 보내는 사영변환을 봅시다. 좌표평면의 점 $(x, y)$는 $x \ne 0$이면 $(x^{-1}, yx^{-1})$로 갑니다. 직선 $y = z$는 직선 $y = x$로, 직선 $y = 2z$는 직선 $y = 2x$로 갑니다. 좌표평면에서 처음의 두 직선은 평행했고 옮긴 두 직선은 원점에서 만납니다. 처음 두 직선의 교점 $[1 : 0 : 0]$이 $[0 : 0 : 1]$로 온 것입니다.
:::

:::example[점과 직선을 정해진 자리에서 가져오는 행렬]
$\mathbb{P}^2(\mathbb{R})$의 점 $P = [1 : 2 : 1]$은 직선 $\ell : x + y - 3z = 0$ 위에 있습니다. $\ell$ 위의 다른 점 $[3 : 0 : 1]$과 $\ell$ 밖의 점 $[0 : 0 : 1]$을 골라, 첫째, 둘째, 셋째 열을 $(3, 0, 1)$, $(0, 0, 1)$, $(1, 2, 1)$로 놓으면
$$
M = \begin{pmatrix} 3 & 0 & 1 \\ 0 & 0 & 2 \\ 1 & 1 & 1 \end{pmatrix}
$$
이고 $\det M = -6$입니다. $M[0 : 0 : 1] = P$이고, 직선 $y = 0$ 위의 두 점 $[1 : 0 : 0]$, $[0 : 0 : 1]$이 $\ell$ 위로 가므로 $M$은 직선 $y = 0$을 $\ell$로 옮깁니다.
:::

:::counterexample[직선을 직선으로 옮기지만 사영변환이 아닌 전단사]
$\mathbb{P}^2(\mathbb{C})$에서 모든 좌표를 [[complex-conjugate|켤레복소수]]로 바꾸는 함수를 봅시다. $c$배 한 대표는 $\overline{c}$배 한 것으로 가므로 점마다 값이 정해지고, 두 번 하면 제자리이므로 전단사입니다. $ax + by + cz = 0$이면 $\overline{a}\,\overline{x} + \overline{b}\,\overline{y} + \overline{c}\,\overline{z} = 0$이므로 직선은 직선으로 갑니다. 이 함수는 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$을 제자리에 둡니다. 만일 사영변환이라면 (2)에 의해 항등함수여야 합니다. 그런데 $[i : 0 : 1]$은 $[-i : 0 : 1]$로 가고, 두 점은 다릅니다.
:::

## 확인 질문

:::check[$\mathbb{P}^2(k)$의 사영변환 가운데 무한원직선을 무한원직선으로 옮기는 것은 어떤 행렬이 정합니까?]
셋째 행이 $(0, 0, c)$ 꼴이고 $c \ne 0$인 가역행렬입니다. $M[1 : 0 : 0]$과 $M[0 : 1 : 0]$은 $M$의 첫째 열과 둘째 열이 정하는 점이고, 이 두 점이 무한원점이려면 두 열의 셋째 좌표가 $0$이어야 합니다. 거꾸로 셋째 행이 그런 꼴이면 셋째 좌표가 $0$인 벡터는 셋째 좌표가 $0$인 벡터로 갑니다. 셋째 행이 $0$이면 가역이 아니므로 $c \ne 0$입니다.
:::

:::check[$\mathbb{P}^2(\mathbb{Z}_2)$의 일곱 점을 아무렇게나 섞는 전단사는 모두 사영변환입니까?]
아닙니다. $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[1 : 1 : 0]$은 한 직선 $z = 0$ 위에 있습니다. $[1 : 1 : 0]$과 $[0 : 0 : 1]$만 맞바꾸고 나머지 다섯 점을 그대로 두면, 이 세 점은 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$로 가고 이들은 한 직선 위에 있지 않습니다. 사영변환이라면 (3)에 의해 한 직선 위에 있어야 합니다.
:::
