---
title: ℝ³ 의 양의 방향 정규직교 기저
title_en: Positively Oriented Orthonormal Bases of ℝ³
aliases: [양의 방향 정규직교 기저, 양의 방향, 오른손 기저, positively oriented orthonormal basis, positive orientation, right-handed orthonormal basis]
kind: theorem
field: differential-geometry
msc: ["15A72", "53A04"]
level: undergrad
summary: "ℝ³ 의 정규직교 기저 u, v, w 가 양의 방향이라는 것을 열이 u, v, w 인 행렬의 행렬식이 1 인 것으로 정한다. 그 행렬식은 1 이거나 −1 이므로 양의 방향은 행렬식이 양수인 것과 같다. 정규직교 열 u, v 는 u × v 를 더해 양의 방향 정규직교 기저가 되고, 양의 방향이면 w = u × v, u = v × w, v = w × u 이다. 직교행렬 Q 로 옮기면 행렬식에 det Q 가 곱해지고, 두 양의 방향 정규직교 기저 사이에는 행렬식이 1 인 직교행렬이 정확히 하나 있다."
requires: [real-number-arithmetic, real-function-space, inner-product-space, standard-basis, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, matrix, matrix-vector-product, matrix-product, transpose, determinant-of-transpose, determinant-of-product, orthogonal-matrix, cross-product]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 Structure of operators in inner product spaces, 6절 Orientation, 6.1 Motivation 과 6.2 Formal definition, pp.193–195"
    checked: original
    note: "출처 6.2(p.194)는 실벡터공간의 두 기저 A, B 가 같은 방향이라는 것을 기저 바꾸기 행렬 [I]_{B,A} 의 행렬식이 양수인 것으로 정의하고, 보통 ℝⁿ 의 표준기저를 양의 방향으로 둔다고 적는다. ℝ³ 의 기저 u, v, w 와 표준기저 사이의 기저 바꾸기 행렬은 열이 u, v, w 인 행렬이거나 그 역행렬이므로, 출처의 뜻으로 u, v, w 가 표준기저와 같은 방향인 것은 정확히 det[u v w] > 0 일 때이다. 이 항목은 정규직교 기저에만 이 이름을 쓰고 정의를 det[u v w] = 1 로 두며, (1)이 det[u v w] > 0 과 같다는 것을 보인다. 출처 6.1(p.194)은 정규직교 기저 v₁, v₂, v₃ 을 열로 둔 행렬 U 가 직교행렬이라는 것과, U 가 회전인 것은 det U = 1 일 때라는 것(5절 Theorem 5.1, 5.2)을 적고, p.195 는 양의 방향 정규직교 기저가 표준기저를 회전해 얻어진다고 적는다. (7)의 행렬 Q 는 표준기저를 u′, v′, w′ 로 보내는 행렬이 [u′ v′ w′] 라는 이 사실을 두 기저 사이로 넓힌 것이다."
  - ref: hefferon-linear-algebra
    loc: "4장 Determinants, II Geometry of Determinants, II.1 Determinants as Size Functions, Remark re:PropertyTwoGivesSign, src/det/det2.tex:150–175; 같은 절의 연습문제 exer:BasisOrient 와 그 답, src/det/det2.tex:866–953"
    checked: original
    note: "출처의 Remark 는 두 열을 맞바꾸면 행렬식의 부호가 바뀌는 것을 상자의 orientation(sense)으로 설명한다. 연습문제 exer:BasisOrient 의 답은 좌표축 위의 단위벡터로 만든 순서 있는 기저에서 행렬식이 +1 이면 positive orientation, −1 이면 negative orientation 이라 부르고, ℝ³ 에서는 그런 기저 48 개 가운데 반이 표준기저처럼 양의 방향이며 양의 방향을 'right hand orientation' 이라고도 부른다고 적는다. 이 항목의 정의는 이 답의 '행렬식이 +1' 을 정규직교 기저 전체로 넓힌 것이다. 반례 '순서를 바꾼 표준기저' 의 e₂, e₁, e₃ 은 출처가 세는 48 개의 기저 가운데 하나이다. 확인 질문 '$e_3, e_1, e_2$는 양의 방향 정규직교 기저인가?'의 e₃, e₁, e₂ 도 그 48 개 가운데 하나이고, 출처의 답이 양의 방향이라고 세는 반에 든다."
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, A Frenet frame, p.47, torsion-new.tex:24–29; F Fundamental theorem of space curves, Theorem 5.14 의 증명, p.52, torsion-new.tex:306, 393"
    checked: original
    note: "출처는 t ⊥ n 인 단위 벡터 t, n 에 대하여 b = t × n 이 단위 벡터이고 t, n, b 가 'oriented orthonormal basis' 라고 적되(p.47), oriented 의 뜻을 정의하지 않는다. 이 항목의 (3)이 이 문장의 내용이다. Theorem 5.14 의 증명(p.52)은 초깃값으로 'oriented orthonormal frame' 을 고른다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 증명의 첨자 오식과 메모의 위치 셋을 고치고 Petrunin 겹침을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이고, 외적 $x \times y$와 열이 차례로 $u$, $v$, $w$인 $3 \times 3$ 행렬 $[u \; v \; w]$는 [[cross-product|외적]]의 것이다. $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이다.

**양의 방향.** $\mathbb{R}^3$의 정규직교 기저 $u, v, w$가 **양의 방향**(positively oriented)이라는 것은 정확히
$$
\det [u \; v \; w] = 1
$$
일 때이다. 이때 $u, v, w$를 $\mathbb{R}^3$의 **양의 방향 정규직교 기저**라 한다. 이 이름은 순서 있는 열에 붙는다. 같은 세 벡터라도 늘어놓는 순서에 따라 양의 방향일 수도 아닐 수도 있다.

다음이 성립한다. 아래에서 $u$, $v$, $w$, $u'$, $v'$, $w' \in \mathbb{R}^3$이다.

1. (행렬식의 부호) $u, v, w$가 정규직교 기저이면 $[u \; v \; w]$는 직교행렬이고 $\det [u \; v \; w]$는 $1$이거나 $-1$이다. 따라서 정규직교 기저 $u, v, w$가 양의 방향인 것은 정확히 $\det [u \; v \; w] > 0$일 때이고, 양의 방향이 아닌 것은 정확히 $\det [u \; v \; w] = -1$일 때이다. 거꾸로 $[u \; v \; w]$가 직교행렬이면 $u, v, w$는 정규직교 기저이다.
2. (표준기저) $e_1, e_2, e_3$은 양의 방향 정규직교 기저이다.
3. (외적으로 채우기) 길이 $2$인 열 $u, v$가 정규직교 열이면 $u, v, u \times v$는 양의 방향 정규직교 기저이다.
4. (외적과의 관계) $u, v, w$가 정규직교 기저이고 $d = \det [u \; v \; w]$이면
   $$
   \begin{aligned}
   u \times v &= dw, \\
   v \times w &= du, \\
   w \times u &= dv
   \end{aligned}
   $$
   이다. 특히 $u, v, w$가 양의 방향이면 $u \times v = w$, $v \times w = u$, $w \times u = v$이고 $v \times u = -w$, $w \times v = -u$, $u \times w = -v$이다.
5. (순서 바꾸기) $u, v, w$가 정규직교 기저이면 $v, w, u$와 $w, u, v$와 $v, u, w$도 정규직교 기저이고
   $$
   \begin{aligned}
   \det [v \; w \; u] &= \det [u \; v \; w], \\
   \det [w \; u \; v] &= \det [u \; v \; w], \\
   \det [v \; u \; w] &= -\det [u \; v \; w]
   \end{aligned}
   $$
   이다. 따라서 $u, v, w$가 양의 방향이면 $v, w, u$와 $w, u, v$도 양의 방향이고 $v, u, w$는 양의 방향이 아니다.
6. (직교행렬로 옮기기) $Q$가 $3 \times 3$ 직교행렬이고 $u, v, w$가 정규직교 기저이면 $Qu, Qv, Qw$도 정규직교 기저이고 $\det [Qu \; Qv \; Qw] = \det Q \cdot \det [u \; v \; w]$이다. 따라서 $\det Q = 1$이면 $Q$는 양의 방향 정규직교 기저를 양의 방향 정규직교 기저로 보내고, $\det Q = -1$이면 양의 방향 정규직교 기저를 양의 방향이 아닌 정규직교 기저로 보낸다.
7. (두 기저 사이의 직교행렬) $u, v, w$와 $u', v', w'$이 정규직교 기저이면 $Qu = u'$, $Qv = v'$, $Qw = w'$인 $3 \times 3$ 행렬 $Q$가 정확히 하나 있고, 그것은 $Q = [u' \; v' \; w'][u \; v \; w]^T$이다. 이 $Q$는 직교행렬이고 $\det Q = \det [u' \; v' \; w'] \cdot \det [u \; v \; w]$이다. 특히 두 기저가 모두 양의 방향이면 $\det Q = 1$이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product and its norm. Orthonormal lists, orthonormal bases, and orthogonal matrices are as in the linear algebra course, and the cross product $x \times y$ and the $3 \times 3$ matrix $[u \; v \; w]$ with columns $u$, $v$, $w$ in this order are as in the item on the cross product. $e_1$, $e_2$, $e_3$ is the standard basis.

**Positive orientation.** An orthonormal basis $u, v, w$ of $\mathbb{R}^3$ is **positively oriented** exactly when
$$
\det [u \; v \; w] = 1.
$$
In this case $u, v, w$ is called a **positively oriented orthonormal basis** of $\mathbb{R}^3$. The name applies to an ordered list: the same three vectors may or may not be positively oriented depending on the order in which they are listed.

The following hold, where $u$, $v$, $w$, $u'$, $v'$, $w' \in \mathbb{R}^3$.

1. (Sign of the determinant) If $u, v, w$ is an orthonormal basis, then $[u \; v \; w]$ is an orthogonal matrix and $\det [u \; v \; w]$ is $1$ or $-1$. Hence an orthonormal basis $u, v, w$ is positively oriented exactly when $\det [u \; v \; w] > 0$, and it is not positively oriented exactly when $\det [u \; v \; w] = -1$. Conversely, if $[u \; v \; w]$ is an orthogonal matrix, then $u, v, w$ is an orthonormal basis.
2. (Standard basis) $e_1, e_2, e_3$ is a positively oriented orthonormal basis.
3. (Completing by the cross product) If the list $u, v$ of length $2$ is orthonormal, then $u, v, u \times v$ is a positively oriented orthonormal basis.
4. (Relation with the cross product) If $u, v, w$ is an orthonormal basis and $d = \det [u \; v \; w]$, then
   $$
   \begin{aligned}
   u \times v &= dw, \\
   v \times w &= du, \\
   w \times u &= dv.
   \end{aligned}
   $$
   In particular, if $u, v, w$ is positively oriented, then $u \times v = w$, $v \times w = u$, $w \times u = v$, and $v \times u = -w$, $w \times v = -u$, $u \times w = -v$.
5. (Reordering) If $u, v, w$ is an orthonormal basis, then so are $v, w, u$ and $w, u, v$ and $v, u, w$, and
   $$
   \begin{aligned}
   \det [v \; w \; u] &= \det [u \; v \; w], \\
   \det [w \; u \; v] &= \det [u \; v \; w], \\
   \det [v \; u \; w] &= -\det [u \; v \; w].
   \end{aligned}
   $$
   Hence if $u, v, w$ is positively oriented, so are $v, w, u$ and $w, u, v$, while $v, u, w$ is not.
6. (Moving by an orthogonal matrix) If $Q$ is a $3 \times 3$ orthogonal matrix and $u, v, w$ is an orthonormal basis, then $Qu, Qv, Qw$ is an orthonormal basis and $\det [Qu \; Qv \; Qw] = \det Q \cdot \det [u \; v \; w]$. Hence if $\det Q = 1$, then $Q$ sends positively oriented orthonormal bases to positively oriented orthonormal bases, and if $\det Q = -1$, it sends positively oriented orthonormal bases to orthonormal bases that are not positively oriented.
7. (The orthogonal matrix between two bases) If $u, v, w$ and $u', v', w'$ are orthonormal bases, then there is exactly one $3 \times 3$ matrix $Q$ with $Qu = u'$, $Qv = v'$, $Qw = w'$, namely $Q = [u' \; v' \; w'][u \; v \; w]^T$. This $Q$ is an orthogonal matrix and $\det Q = \det [u' \; v' \; w'] \cdot \det [u \; v \; w]$. In particular, if both bases are positively oriented, then $\det Q = 1$.
:::

## 직관

오른손의 엄지, 검지, 중지를 서로 직각으로 펴면 세 손가락이 정규직교 기저 하나를 그립니다. 검지, 중지, 엄지의 순서로 읽은 기저가 양의 방향입니다. 왼손으로 같은 일을 하면 그 기저는 양의 방향이 아닙니다. 비유가 정의와 맞아떨어지는 곳은 (3)과 (4)입니다. 엄지는 검지와 중지의 외적 쪽을 가리키고, 양의 방향이면 셋째 벡터가 곧 앞의 두 벡터의 외적입니다.

정규직교 기저에서는 행렬식이 $1$이거나 $-1$이므로 기저는 둘로 나뉩니다((1)). 두 벡터를 맞바꾸면 반대쪽으로 넘어가고, 셋을 한 칸씩 돌리면 같은 쪽에 남습니다((5)). 행렬식이 $1$인 직교행렬은 양의 방향을 지키고((6)), 양의 방향 정규직교 기저 둘은 그런 행렬 하나로 서로 옮겨집니다((7)). (7)을 표준기저와 양의 방향 정규직교 기저 $u, v, w$에 쓰면 그 행렬은 $[u \; v \; w]$ 자신입니다. 그래서 양의 방향 정규직교 기저를 하나 고르는 것은 행렬식이 $1$인 직교행렬 하나를 고르는 것과 같습니다.

## 증명

:::idea
열이 $u, v, w$인 행렬이 직교행렬이라는 것이 $u, v, w$가 정규직교 기저라는 것과 같으므로, 행렬식은 $\pm 1$이다. 외적과의 관계는 $u \times v$를 정규직교 기저로 전개하고 계수 $\langle u \times v, w \rangle$를 행렬식으로 읽어 얻는다.
:::

:::hint
$\langle u \times v, u \rangle$, $\langle u \times v, v \rangle$, $\langle u \times v, w \rangle$를 [[cross-product|외적]]의 (2), (3)으로 계산해 보세요.
:::

:::hint
(7)에서는 $P = [u \; v \; w]$가 직교행렬이므로 $P^T u = e_1$입니다.
:::

:::proof
"외적 (n)"은 [[cross-product|외적]]의 번호이고, "직교행렬 (n)"은 [[orthogonal-matrix|직교행렬]]의 번호이다. $P = [u \; v \; w]$로 두면 외적의 머리말과 [[matrix|행렬]]의 (4)에 의해 $P$의 첫째, 둘째, 셋째 열은 $u$, $v$, $w$이다.

**기본 사실.** 열이 $u, v, w$인 $P$에 직교행렬 (2)를 쓰면 (가) $P$가 직교행렬인 것, (라) $u, v, w$가 정규직교 열인 것, (마) $u, v, w$가 정규직교 기저인 것은 서로 같다. 또 정규직교 열의 정의는 "모든 $i$, $j$에서 $i$번째 항과 $j$번째 항의 내적이 $i = j$일 때 $1$, $i \ne j$일 때 $0$"이고, 표준내적이 대칭([[inner-product-space|내적]]의 조건 (i))이므로 이 조건은 $\langle u, u \rangle = \langle v, v \rangle = \langle w, w \rangle = 1$, $\langle u, v \rangle = \langle v, w \rangle = \langle w, u \rangle = 0$과 같다. 이 여섯 등식은 세 벡터를 어떤 순서로 늘어놓아도 같으므로, $u, v, w$가 정규직교 열인 것과 $v, w, u$, $w, u, v$, $v, u, w$가 정규직교 열인 것은 같다.

**(1).** 기본 사실에 의해 $P$는 직교행렬이고, 직교행렬 (5)에 의해 $\det P$는 $1$이거나 $-1$이다. $-1 < 0 < 1$이므로 $\det P > 0$인 것은 정확히 $\det P = 1$일 때이고, $\det P \ne 1$인 것은 정확히 $\det P = -1$일 때이다. 마지막 문장은 기본 사실의 (가)에서 (마)로 가는 방향이다.

**(2).** [[orthonormal-basis|정규직교 기저]]의 (5)에 의해 $e_1, e_2, e_3$은 정규직교 기저이고, 외적 (8)에 의해 $\det [e_1 \; e_2 \; e_3] = 1$이다.

**(3).** $u, v$가 정규직교 열이므로 $\langle u, u \rangle = \langle v, v \rangle = 1$이고 $\langle u, v \rangle = 0$이다. 외적 (3)에 의해 $\langle u \times v, u \rangle = \langle u \times v, v \rangle = 0$이다. 외적 (4)와 [[norm-in-inner-product-space|노름]]의 (2)에 의해 $\langle u \times v, u \times v \rangle = 1 \cdot 1 - 0^2 = 1$이다. 따라서 위의 여섯 등식이 $u, v, u \times v$에 대해 성립하므로 이 열은 정규직교 열이고, 기본 사실에 의해 정규직교 기저이다. 외적 (2)를 $z = u \times v$로 쓰면 $\det [u \; v \; (u \times v)] = \langle u \times v, u \times v \rangle = 1$이다.

**(5).** 기본 사실에 의해 $v, w, u$와 $w, u, v$와 $v, u, w$는 정규직교 열이고, 각각을 열로 둔 행렬에 기본 사실을 다시 쓰면 정규직교 기저이다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (6)에 의해 열 두 개를 맞바꾸면 행렬식의 부호가 바뀐다. $[u \; v \; w]$의 첫째와 둘째 열을 맞바꾸면 $[v \; u \; w]$이므로 $\det [v \; u \; w] = -\det P$이다. 다시 $[v \; u \; w]$의 둘째와 셋째 열을 맞바꾸면 $[v \; w \; u]$이므로 $\det [v \; w \; u] = -\det [v \; u \; w] = \det P$이다. $[u \; v \; w]$의 첫째와 셋째 열을 맞바꾸면 $[w \; v \; u]$이고, 그 둘째와 셋째 열을 맞바꾸면 $[w \; u \; v]$이므로 $\det [w \; u \; v] = \det P$이다. 뒤 문장은 이 등식과 양의 방향의 정의, (1)에서 나온다.

**(4).** $d = \det P$라 하자. [[orthonormal-basis|정규직교 기저]]의 (2)를 정규직교 기저 $u, v, w$와 벡터 $u \times v$에 쓰면
$$
\begin{aligned}
u \times v ={}& \langle u \times v, u \rangle u + \langle u \times v, v \rangle v \\
&+ \langle u \times v, w \rangle w
\end{aligned}
$$
이다. 외적 (3)에 의해 앞의 두 계수는 $0$이고, 외적 (2)에 의해 $\langle u \times v, w \rangle = \det [u \; v \; w] = d$이다. 벡터공간의 계산($0x = 0$, $0 + x = x$)으로 $u \times v = dw$이다. (5)에 의해 $v, w, u$는 정규직교 기저이고 $\det [v \; w \; u] = d$이므로, 방금 보인 것을 이 기저에 쓰면 $v \times w = du$이다. 같은 식으로 $w, u, v$에 쓰면 $w \times u = dv$이다. 양의 방향이면 $d = 1$이므로 $u \times v = w$, $v \times w = u$, $w \times u = v$이고, 외적 (1)의 (ii)에 의해 $v \times u = -(u \times v) = -w$, $w \times v = -(v \times w) = -u$, $u \times w = -(w \times u) = -v$이다.

**(6).** [[matrix-product|행렬의 곱]]의 정의에 의해 $QP$의 열은 차례로 $Qu$, $Qv$, $Qw$이므로 행렬의 (4)에 의해 $QP = [Qu \; Qv \; Qw]$이다. (1)에 의해 $P$는 직교행렬이고 직교행렬 (4)에 의해 $QP$도 직교행렬이므로, (1)의 마지막 문장에 의해 $Qu, Qv, Qw$는 정규직교 기저이다. [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 $\det [Qu \; Qv \; Qw] = \det Q \cdot \det P$이다. $u, v, w$가 양의 방향이면 $\det P = 1$이므로 이 값은 $\det Q$이고, 뒤 문장이 나온다.

**(7).** $P' = [u' \; v' \; w']$로 두고 $Q = P' P^T$라 하자. (1)에 의해 $P$와 $P'$은 직교행렬이다.

*$Q$가 조건을 만족한다.* [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $u = Pe_1$이므로 [[matrix-product|행렬의 곱]]의 (1)과 직교행렬의 정의 $P^T P = I_3$, 행렬과 벡터의 곱의 (3)에 의해 $P^T u = P^T(Pe_1) = (P^T P)e_1 = I_3 e_1 = e_1$이다. 따라서 $Qu = (P' P^T)u = P'(P^T u) = P' e_1 = u'$이다. 같은 식으로 $P^T v = e_2$, $P^T w = e_3$이므로 $Qv = P' e_2 = v'$, $Qw = P' e_3 = w'$이다.

*하나뿐이다.* $3 \times 3$ 행렬 $R$가 $Ru = u'$, $Rv = v'$, $Rw = w'$을 만족한다고 하자. 행렬의 곱의 정의에 의해 $RP$의 열은 $u'$, $v'$, $w'$이므로 행렬의 (3)에 의해 $RP = P'$이다. 같은 까닭으로 $QP = P'$이다. $k \in \{1, 2, 3\}$이고 $c = P^T e_k$라 하자. 직교행렬 (2)의 (나)에 의해 $PP^T = I_3$이므로 $Pc = (PP^T)e_k = e_k$이다. 따라서 $Re_k = R(Pc) = (RP)c = P'c$이고 같은 식으로 $Qe_k = P'c$이다. 행렬과 벡터의 곱의 (3)에 의해 $Re_k$와 $Qe_k$는 $R$와 $Q$의 $k$번째 열이므로, 모든 열이 같고 행렬의 (3)에 의해 $R = Q$이다.

*직교행렬과 행렬식.* 직교행렬 (4)에 의해 $P^T$는 직교행렬이고, 같은 (4)에 의해 곱 $Q = P' P^T$도 직교행렬이다. 곱의 행렬식의 (1)과 전치행렬의 행렬식의 (1)에 의해 $\det Q = \det P' \cdot \det P^T = \det P' \cdot \det P$이다. 두 기저가 모두 양의 방향이면 이 값은 $1 \cdot 1 = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[외적으로 채운 기저]
$u = \tfrac{1}{3}(1, 2, 2)$, $v = \tfrac{1}{3}(2, 1, -2)$로 둡시다. $\langle u, u \rangle = \tfrac{1}{9}(1 + 4 + 4) = 1$, $\langle v, v \rangle = \tfrac{1}{9}(4 + 1 + 4) = 1$, $\langle u, v \rangle = \tfrac{1}{9}(2 + 2 - 4) = 0$이므로 $u, v$는 정규직교 열입니다. [[cross-product|외적]]의 (1)의 (i)로 $\tfrac{1}{3}$을 앞으로 꺼내면
$$
\begin{aligned}
&u \times v \\
&= \tfrac{1}{9}\bigl(2 \cdot (-2) - 2 \cdot 1, \\
&\qquad 2 \cdot 2 - 1 \cdot (-2),\ 1 \cdot 1 - 2 \cdot 2\bigr) \\
&= \tfrac{1}{9}(-6, 6, -3) = \tfrac{1}{3}(-2, 2, -1)
\end{aligned}
$$
이고, (3)에 의해 $u, v, w = u \times v$는 양의 방향 정규직교 기저입니다. (4)대로 $v \times w = \tfrac{1}{9}(1 \cdot (-1) - (-2) \cdot 2,\ (-2) \cdot (-2) - 2 \cdot (-1),\ 2 \cdot 2 - 1 \cdot (-2)) = \tfrac{1}{9}(3, 6, 6) = u$입니다. (7)에 의해 표준기저를 $u, v, w$로 보내는 행렬은 $[u \; v \; w][e_1 \; e_2 \; e_3]^T = [u \; v \; w]$이고 그 행렬식은 $1$입니다.
:::

:::counterexample[순서를 바꾼 표준기저]
$e_2, e_1, e_3$은 정규직교 기저이지만 (5)와 (2)에 의해 $\det [e_2 \; e_1 \; e_3] = -\det [e_1 \; e_2 \; e_3] = -1$이므로 양의 방향이 아닙니다. 실제로 [[cross-product|외적]]의 (8)과 (1)의 (ii)에 의해 $e_2 \times e_1 = -e_3$이어서, 셋째 벡터 $e_3$은 앞의 두 벡터의 외적이 아닙니다. (4)의 "$u \times v = w$"에는 양의 방향이라는 가정이 필요합니다.
:::

:::counterexample[행렬식은 양수이지만 정규직교가 아닌 열]
$e_1, 2e_2, e_3$을 열로 둔 행렬은 [[determinant-of-transpose|전치행렬의 행렬식]]의 (5)의 (b)와 [[cross-product|외적]]의 (8)에 의해 행렬식이 $2 \cdot 1 = 2 > 0$입니다. 그러나 $\langle 2e_2, 2e_2 \rangle = 4$이므로 정규직교 기저가 아니고, (1)이 말하는 "행렬식이 $1$이거나 $-1$"은 이 열에 해당하지 않습니다. 외적의 (1)의 (i)에 의해 $e_1 \times 2e_2 = 2e_3$이어서 셋째 벡터 $e_3$과 같지도 않습니다.
:::

## 확인 질문

:::check[$e_3, e_1, e_2$는 양의 방향 정규직교 기저인가?]
그렇습니다. (2)에 의해 $u, v, w = e_1, e_2, e_3$은 양의 방향이고, $e_3, e_1, e_2$는 그 $w, u, v$이므로 (5)에 의해 양의 방향입니다. (4)로 확인하면 $e_3 \times e_1 = e_2$입니다.
:::

:::check[$u, v, w$가 양의 방향 정규직교 기저이면 $-u, -v, w$는 어떤가?]
여섯 내적 $\langle -u, -u \rangle = 1$, $\langle -u, -v \rangle = 0$ 등이 그대로이므로 정규직교 기저이고, [[determinant-of-transpose|전치행렬의 행렬식]]의 (5)의 (b)를 두 번 쓰면 $\det [-u \; -v \; w] = (-1)(-1)\det [u \; v \; w] = 1$이므로 양의 방향입니다. 그래서 (7)에 의해 $u, v, w$를 이 기저로 보내는 행렬은 행렬식이 $1$인 직교행렬입니다. 반면 $-u, v, w$는 같은 까닭으로 행렬식이 $-1$이어서 양의 방향이 아닙니다.
:::
