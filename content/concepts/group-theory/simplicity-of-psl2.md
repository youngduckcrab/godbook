---
title: PSL₂의 단순성
title_en: Simplicity of PSL₂ over a Field
aliases: [PSL₂(F)의 단순성, 사영특수선형군, 체 위의 PSL₂, 사영직선 위의 SL₂의 작용, PSL₂의 원소의 개수, projective special linear group, PSL2(q), simplicity of PSL2]
kind: theorem
field: group-theory
msc: ["20E32", "20G40", "20D06"]
level: undergrad
summary: 체 F 위의 군 SL₂(F)는 사영직선에 이중 추이적으로 작용하고 모든 점을 고정하는 원소는 I₂와 −I₂뿐이다. 이 둘로 나눈 몫군 PSL₂(F)는 F에 원소가 넷 이상 있으면 단순군이고, 원소가 둘이나 셋이면 단순군이 아니다. F의 원소가 q개일 때 PSL₂(F)의 원소의 개수도 구한다.
requires: [group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, canonical-homomorphism, quotient-group, homomorphism-through-a-quotient, subgroups-of-a-quotient-group, symmetric-group, group-action, orbit-of-an-action, stabilizer-and-fixed-points, normal-closure, commutator-subgroup, simple-group, field, integral-domain, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, invertible-matrix-over-a-domain, projective-plane-over-a-field, projective-transformation, number-of-elements-is-unique, special-linear-group-of-degree-two, iwasawa-criterion, ring-homomorphism, modular-group-is-a-free-product, cycle-permutation]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/GroupAction/Iwasawa.lean:11–35 (설명), 82–95 (isSimpleGroup)"
    checked: original
    note: "출처는 이와사와 판정의 형식 증명이고, 이 항목의 (4)와 (5)는 그 판정(이 사이트의 이와사와 판정 항목의 꼴)을 SL₂(F) 의 사영직선 위의 작용에 쓴 것이다. 출처의 이 파일에는 PSL₂ 가 나오지 않는다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, June 2010, Section I: Groups, Problem 3, main.ptx:32593–32596; January 2022, Section I: Group Theory, Problem 3 의 둘째 물음, main.ptx:24693–24765"
    checked: original
    note: "June 2010 의 문제는 \"Suppose G is a simple group of order 168 = 2^3 · 3 · 7. (Yes, there is such a group.)\" 라고 적고 그 군을 밝히지 않는다. 이 항목의 (3)과 (5)에서 |F| = 7 이면 PSL₂(F) 가 원소가 168 개인 단순군이다. January 2022 의 문제는 SL₂(ℤ) 의 원소 가운데 법 p 로 단위행렬과 합동인 것 전체가 정규부분군임을 보이게 하고, 풀이는 성분을 법 p 로 읽는 준동형의 핵으로 보인다. 확인 질문 '$F$ 대신 정수를 쓰면 (4)가 성립하는가?'는 p = 5 로 이 정규부분군을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]라 하자. 군 $SL_2(F)$와 그 원소 $u(b)$, $w$, 부분군 $U$는 [[special-linear-group-of-degree-two|체 위의 SL₂]]의 것이다. 사영직선 $\mathbb{P}^1(F)$와 점 $[v] = [a : b]$는 [[projective-plane-over-a-field|체 위의 사영평면]], 행렬 $A \in GL_2(F)$가 점 $[v]$를 $[Av]$로 보내는 것은 [[projective-transformation|사영변환]]의 (7)의 것이다. 이중 추이적 작용은 [[iwasawa-criterion|이와사와 판정]], 단순군은 [[simple-group|단순군]], 몫군은 [[quotient-group|몫군]]의 것이다. $E = \{I_2, -I_2\}$로 쓴다. $1 + 1 = 0$이면 $E = \{I_2\}$이다.

체 위의 SL₂의 (4)에 의해 $E$는 $SL_2(F)$의 중심이고 [[normal-subgroup|정규부분군]]이다. 몫군
$$
\operatorname{PSL}_2(F) = SL_2(F)/E
$$
를 $F$ 위의 $2$차 **사영특수선형군**(projective special linear group)이라 한다. $|F| = q$일 때 $\operatorname{PSL}_2(q)$로 쓰는 책이 많지만 이 사이트는 $\operatorname{PSL}_2(F)$로 쓴다.

다음이 성립한다.

1. (사영직선 위의 작용) $A \cdot [v] = [Av]$는 $SL_2(F)$의 $\mathbb{P}^1(F)$ 위의 작용이고, 이 작용은 이중 추이적이다. 점 $[1 : 0]$의 안정자는 $(2, 1)$ 성분이 $0$인 $SL_2(F)$의 원소 전체이고, $U$는 그 안정자의 정규부분군이다.
2. (모든 점을 고정하는 원소) $A \in SL_2(F)$가 $\mathbb{P}^1(F)$의 모든 점을 고정하는 것은 정확히 $A \in E$일 때이다. 따라서 $(AE) \cdot P = A \cdot P$로 $\operatorname{PSL}_2(F)$가 $\mathbb{P}^1(F)$에 이중 추이적으로 작용하고, 이 작용이 정하는 준동형 $\operatorname{PSL}_2(F) \to S_{\mathbb{P}^1(F)}$는 단사이다.
3. (원소의 개수) $F$가 유한집합이고 $|F| = q$이면 $|\mathbb{P}^1(F)| = q + 1$이고 $\operatorname{PSL}_2(F)$는 유한군이다. $1 + 1 = 0$이면 $|\operatorname{PSL}_2(F)| = q(q^2 - 1)$이고, $1 + 1 \ne 0$이면 $2 \cdot |\operatorname{PSL}_2(F)| = q(q^2 - 1)$이다.
4. ($SL_2(F)$의 정규부분군) $F$에 서로 다른 네 원소가 있으면($F$가 무한집합이어도 된다) $SL_2(F)$의 정규부분군은 $\{I_2\}$, $E$, $SL_2(F)$뿐이다.
5. (단순성) $F$에 서로 다른 네 원소가 있으면 $\operatorname{PSL}_2(F)$는 단순군이고, 아벨군이 아니다.
6. (원소가 둘이나 셋인 체) $|F| = 2$이면 $\operatorname{PSL}_2(F)$는 원소가 $6$개이고 원소가 $3$개인 정규부분군을 갖는다. $|F| = 3$이면 $\operatorname{PSL}_2(F)$는 원소가 $12$개이고 원소가 $4$개인 정규부분군을 갖는다. 따라서 이 두 경우에 $\operatorname{PSL}_2(F)$는 단순군이 아니다.
:::

:::english
Let $F$ be a field. The group $SL_2(F)$, its elements $u(b)$ and $w$, and its subgroup $U$ are those of the entry on $SL_2$ over a field. The projective line $\mathbb{P}^1(F)$ with its points $[v] = [a : b]$, and the way a matrix $A \in GL_2(F)$ sends $[v]$ to $[Av]$, are those of the entries on the projective plane over a field and on projective transformations, (7). Doubly transitive actions, simple groups and quotient groups are those of the corresponding entries. We write $E = \{I_2, -I_2\}$. If $1 + 1 = 0$, then $E = \{I_2\}$.

By (4) of the entry on $SL_2$ over a field, $E$ is the center of $SL_2(F)$ and a normal subgroup. The quotient group
$$
\operatorname{PSL}_2(F) = SL_2(F)/E
$$
is called the **projective special linear group** of degree $2$ over $F$. When $|F| = q$ many books write $\operatorname{PSL}_2(q)$; this site writes $\operatorname{PSL}_2(F)$.

The following hold.

1. (The action on the projective line) $A \cdot [v] = [Av]$ defines an action of $SL_2(F)$ on $\mathbb{P}^1(F)$, and this action is doubly transitive. The stabilizer of the point $[1 : 0]$ consists of all elements of $SL_2(F)$ whose $(2, 1)$ entry is $0$, and $U$ is a normal subgroup of this stabilizer.
2. (Elements fixing every point) An element $A \in SL_2(F)$ fixes every point of $\mathbb{P}^1(F)$ if and only if $A \in E$. Hence $\operatorname{PSL}_2(F)$ acts doubly transitively on $\mathbb{P}^1(F)$ by $(AE) \cdot P = A \cdot P$, and the homomorphism $\operatorname{PSL}_2(F) \to S_{\mathbb{P}^1(F)}$ determined by this action is injective.
3. (Number of elements) If $F$ is finite and $|F| = q$, then $|\mathbb{P}^1(F)| = q + 1$ and $\operatorname{PSL}_2(F)$ is a finite group. If $1 + 1 = 0$, then $|\operatorname{PSL}_2(F)| = q(q^2 - 1)$; if $1 + 1 \ne 0$, then $2 \cdot |\operatorname{PSL}_2(F)| = q(q^2 - 1)$.
4. (Normal subgroups of $SL_2(F)$) If $F$ has four distinct elements ($F$ may be infinite), then the only normal subgroups of $SL_2(F)$ are $\{I_2\}$, $E$ and $SL_2(F)$.
5. (Simplicity) If $F$ has four distinct elements, then $\operatorname{PSL}_2(F)$ is a simple group and is not abelian.
6. (Fields with two or three elements) If $|F| = 2$, then $\operatorname{PSL}_2(F)$ has $6$ elements and a normal subgroup with $3$ elements. If $|F| = 3$, then $\operatorname{PSL}_2(F)$ has $12$ elements and a normal subgroup with $4$ elements. Hence $\operatorname{PSL}_2(F)$ is not simple in these two cases.
:::

## 직관

$\mathbb{P}^1(F)$의 점은 평면 $F^2$에서 원점을 지나는 직선이라고 생각할 수 있습니다. 행렬식이 $1$인 행렬은 이 직선들을 서로 옮깁니다. 서로 다른 두 직선은 평면의 두 축처럼 쓸 수 있으므로, 두 직선의 순서쌍을 다른 순서쌍으로 옮기는 행렬이 늘 있습니다. 행렬식을 $1$로 맞추는 것은 한 축의 단위 길이를 바꾸면 됩니다((1)). 모든 직선을 제자리에 두는 행렬은 $I_2$의 상수배이고, 행렬식이 $1$이라는 조건이 상수를 $1$과 $-1$로 좁힙니다((2)).

그러면 $SL_2(F)$는 [[iwasawa-criterion|이와사와 판정]]의 조건을 하나씩 채웁니다. 이중 추이적이라는 것이 (1)이고, 점 $[1 : 0]$의 안정자 안의 아벨 정규부분군이 $U$이며, $U$의 켤레들이 군 전체를 생성하고, 원소가 넷 이상인 체에서는 군이 자신의 교환자 부분군과 같습니다. 뒤의 둘은 [[special-linear-group-of-degree-two|체 위의 SL₂]]에서 보았습니다. $F$의 원소가 몇 개인지는 마지막 조건에만 쓰입니다.

유한체를 넣으면 단순군이 무한히 많이 나옵니다. 원소가 $4$개나 $5$개인 체에서는 $60$개, $7$개인 체에서는 $168$개의 원소를 갖습니다. 유한하지 않은 $\mathbb{R}$이나 $\mathbb{C}$에서도 같은 증명이 그대로 통합니다.

## 증명

:::idea
(1)은 주어진 두 점의 대표를 두 열로 하는 행렬을 만들고 둘째 열에 상수를 곱해 행렬식을 $1$로 맞춥니다. (2)는 세 점 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$만 봅니다. (4)와 (5)는 [[iwasawa-criterion|이와사와 판정]]의 (3), (4)이고, (6)은 [[special-linear-group-of-degree-two|체 위의 SL₂]]의 (8)의 교환자 부분군을 몫군으로 옮긴 것입니다.
:::

:::hint
(1)에서 두 점 $P \ne Q$가 주어졌을 때 $M[1 : 0] = P$, $M[0 : 1] = Q$인 $M \in SL_2(F)$를 찾으면 충분합니다. 두 순서쌍에 대해 이런 행렬을 하나씩 찾아 이어 붙이세요.
:::

:::proof
$e_1 = (1, 0)$, $e_2 = (0, 1)$이라 하자. 행렬 $M$에 대하여 $Me_1$과 $Me_2$는 $M$의 첫째 열과 둘째 열이다.

**(1)** [[projective-transformation|사영변환]]의 (7)에 의해 $[Av]$는 대표 $v$와 무관하고, $[I_2v] = [v]$이고 $[(AB)v] = [A(Bv)]$이므로 이것은 작용이다.

점 $P = [v]$, $Q = [v']$이 서로 다르다고 하자. $v = (v_1, v_2)$, $v' = (v'_1, v'_2)$이면 [[projective-plane-over-a-field|체 위의 사영평면]]의 (1)의 (ii)에 의해 $t = v_1v'_2 - v_2v'_1 \ne 0$이다. 첫째 열이 $v$이고 둘째 열이 $t^{-1}v'$인 행렬을 $M$이라 하면 $\det M = t^{-1}t = 1$이므로 $M \in SL_2(F)$이고, $M \cdot [1 : 0] = [v] = P$, $M \cdot [0 : 1] = [t^{-1}v'] = Q$이다. $P' \ne Q'$이면 같은 방법으로 $M' \cdot [1 : 0] = P'$, $M' \cdot [0 : 1] = Q'$인 $M' \in SL_2(F)$가 있고, $M'M^{-1}$은 $P$를 $P'$으로, $Q$를 $Q'$으로 옮긴다. $[1 : 0] \ne [0 : 1]$이므로 작용은 이중 추이적이다.

$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$이면 $A \cdot [1 : 0] = [a : c]$이고, 이것이 $[1 : 0]$인 것은 정확히 $c = 0$일 때이다. 이때 $ad = 1$이므로 $d = a^{-1}$이고
$$
\begin{aligned}
A &= \begin{pmatrix} a & b \\ 0 & a^{-1} \end{pmatrix} \\
&= h(a)\,u(a^{-1}b)
\end{aligned}
$$
이다. 여기서 $h(a)$는 [[special-linear-group-of-degree-two|체 위의 SL₂]]의 것이다. 그 항목의 (2)에 의해 $U$는 아벨군이고 $h(a)u(y)h(a)^{-1} = u(a^2y)$이므로, 모든 $y \in F$에서 $A\,u(y)\,A^{-1} = h(a)\,u(y)\,h(a)^{-1} = u(a^2 y) \in U$이다. $U$의 원소는 $(2, 1)$ 성분이 $0$이므로 $U$는 안정자의 부분군이고, 방금 본 것에 의해 그 정규부분군이다.

**(2)** $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$가 모든 점을 고정한다고 하자. $[1 : 0]$을 고정하므로 $c = 0$이고, $A \cdot [0 : 1] = [b : d]$가 $[0 : 1]$이므로 $b = 0$이다. $A \cdot [1 : 1] = [a : d]$가 $[1 : 1]$이므로 $a = d$이다. $ad = 1$에서 $a^2 = 1$, 곧 $(a - 1)(a + 1) = 0$이고 [[integral-domain|체는 정역]]이므로 $a = 1$이거나 $a = -1$이다. 따라서 $A \in E$이다. 거꾸로 $[(-I_2)v] = [-v] = [v]$이므로 $E$의 원소는 모든 점을 고정한다.

$\theta : SL_2(F) \to S_{\mathbb{P}^1(F)}$를 이 작용이 정하는 준동형([[group-action|군의 작용]]의 (2))이라 하면 같은 항목의 (6)에 의해 $\operatorname{Ker} \theta = E$이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1), (2)에 의해 $AE$를 $\theta(A)$로 보내는 단사 준동형 $\operatorname{PSL}_2(F) \to S_{\mathbb{P}^1(F)}$가 있고, 군의 작용의 (3)에 의해 이것이 작용 $(AE) \cdot P = A \cdot P$를 정한다. (1)에서 점들을 옮기는 $A$ 대신 $AE$를 쓰면 이 작용도 이중 추이적이다.

**(3)** 앞의 등식은 체 위의 사영평면의 (4)이다. 체 위의 SL₂의 (6)에 의해 $|SL_2(F)| = q(q^2 - 1)$이고, 몫군의 (5)에 의해 $|SL_2(F)| = |\operatorname{PSL}_2(F)| \cdot |E|$이다. 체 위의 SL₂의 (4)에 의해 $|E|$는 $1 + 1 = 0$이면 $1$, $1 + 1 \ne 0$이면 $2$이다.

**(4)** $G = SL_2(F)$, $X = \mathbb{P}^1(F)$, $x = [1 : 0]$으로 두자. (1)에 의해 작용은 이중 추이적이고 $U$는 $G_x$의 정규부분군인 아벨군이다. 체 위의 SL₂의 (3)에 의해 $\operatorname{Ncl}_G(U) = G$이고, $F$에 서로 다른 네 원소가 있으므로 (7)에 의해 $\langle \operatorname{Comm}(G) \rangle = G$이다. (2)에 의해 이와사와 판정의 $K$는 $E$이다. 이와사와 판정의 (1), (3)에 의해 $G$의 정규부분군 $N$은 $N \subseteq E$이거나 $N = G$이다. $E$의 부분군은 $\{I_2\}$와 $E$뿐이고, 이 셋은 모두 정규부분군이다.

**(5)** (4)에서 확인한 것과 이와사와 판정의 (4)에 의해 $G/E = \operatorname{PSL}_2(F)$는 단순군이다. 아벨군이라면 [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 $G = \langle \operatorname{Comm}(G) \rangle \subseteq E$이다. 그러나 $u(1)$은 $(1, 2)$ 성분이 $1 \ne 0$이므로 $E$의 원소가 아니다. 따라서 아벨군이 아니다.

**(6)** $C = \langle \operatorname{Comm}(SL_2(F)) \rangle$라 하고 $\pi : SL_2(F) \to \operatorname{PSL}_2(F)$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $C$는 $SL_2(F)$의 정규부분군이다(교환자 부분군의 (2)).

$|F| = 2$이면 $1 + 1 = 0$이므로 (3)에 의해 $|\operatorname{PSL}_2(F)| = 6$이고 $E = \{I_2\} \subseteq C$이다. $|F| = 3$이면 $1 + 1 \ne 0$이고($1 + 1 = 0$이면 $0$, $1$과 다른 원소 $x$에 대하여 $x + 1$은 $0$, $1$, $x$ 어느 것도 아니다) $2 \cdot |\operatorname{PSL}_2(F)| = 24$에서 $|\operatorname{PSL}_2(F)| = 12$이며, 체 위의 SL₂의 (8)에 의해 $E \subseteq C$이다. 두 경우 모두 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (5)에 의해 $\pi(C)$는 $\operatorname{PSL}_2(F)$의 정규부분군이고, 그 (1)에 의해 $|C| = |\pi(C)| \cdot |E|$이다. 체 위의 SL₂의 (8)에 의해 $|C|$는 차례로 $3$, $8$이므로 $|\pi(C)|$는 차례로 $3$, $4$이다. 이것은 자명한 부분군도 전체도 아니므로 [[simple-group|단순군]]의 (1)에 의해 $\operatorname{PSL}_2(F)$는 단순군이 아니다.
:::

## 예시와 반례

:::example[원소가 다섯인 체의 사영직선 위의 치환]
$F = \mathbb{Z}_5$이면 (3)에 의해 $\operatorname{PSL}_2(\mathbb{Z}_5)$의 원소는 $60$개이고, 여섯 점 위의 치환군으로 볼 수 있습니다((2)). $x \in \mathbb{Z}_5$에 대한 점 $[x : 1]$을 $x$로, 남은 점 $[1 : 0]$을 $\ast$로 적어 봅시다. $u([1]) \cdot [x : 1] = [x + 1 : 1]$이므로 $u([1])$은 $\ast$를 고정하고 나머지 다섯 점을 $0, 1, 2, 3, 4$의 차례로 돌리는 길이 $5$인 [[cycle-permutation|순환치환]]입니다. $w \cdot [x : 1] = [1 : -x]$이므로 $w$는 $\ast$와 $0$을 맞바꾸고, $x \ne 0$이면 $x$를 $-x^{-1}$로 보냅니다. 곧 $1$과 $4$를 맞바꾸고 $2$와 $3$은 고정합니다. $w^2 = -I_2$는 $SL_2(\mathbb{Z}_5)$에서 항등원이 아니지만, 점들 위에서는 아무것도 움직이지 않습니다.
:::

:::example[유한하지 않은 단순군]
$\mathbb{R}$에는 서로 다른 네 원소가 있으므로 (5)에 의해 $\operatorname{PSL}_2(\mathbb{R})$은 단순군입니다. $b$가 서로 다르면 $u(b)E$도 서로 다르므로 이 군은 무한군입니다. $u(b)$와 $u(b')$이 같은 잉여류에 들면 $u(b' - b) \in E$이고 대각성분이 $1$이므로 $b = b'$이기 때문입니다.
:::

:::counterexample[원소가 셋인 체]
$F = \mathbb{Z}_3$이면 사영직선의 점은 넷이고 $\operatorname{PSL}_2(\mathbb{Z}_3)$의 원소는 $12$개입니다. 원소가 $4$개인 정규부분군은 $I_2$, $w$와 $\begin{pmatrix} [1] & [1] \\ [1] & [-1] \end{pmatrix}$, 그리고 $w$와 이 행렬의 곱의 잉여류 넷으로 이루어집니다((6)). (1)과 (2)는 이 체에서도 성립하고 $U$의 켤레들도 군 전체를 생성합니다. [[iwasawa-criterion|이와사와 판정]]의 조건 가운데 군이 자신의 교환자 부분군과 같다는 것만 깨집니다.
:::

## 확인 질문

:::check[원소가 일곱인 체와 여덟인 체에서 $\operatorname{PSL}_2(F)$의 원소는 몇 개인가?]
$|F| = 7$이면 $1 + 1 \ne 0$입니다. $1 + 1 = 0$이면 덧셈군에서 $1$의 위수가 $2$인데 $2$는 $7$을 나누지 않기 때문입니다. 그래서 $7 \cdot 48 = 336$의 절반인 $168$개입니다. $|F| = 8$이면 덧셈군에서 $1$의 위수가 $8$의 약수이므로 $1$을 여덟 번 더하면 $0$이고, 그것은 $(1 + 1)(1 + 1)(1 + 1)$이므로 $1 + 1 = 0$입니다. 그래서 $8 \cdot 63 = 504$개입니다. 둘 다 (5)에 의해 단순군의 원소의 개수입니다.
:::

:::check[$F$ 대신 정수를 쓰면 (4)가 성립하는가?]
성립하지 않습니다. [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]]의 군 $SL_2(\mathbb{Z})$에서 성분을 법 $5$로 읽는 함수 $SL_2(\mathbb{Z}) \to SL_2(\mathbb{Z}_5)$는 준동형입니다. 정수에 $[\,\cdot\,]$를 취하는 것이 [[ring-homomorphism|환 준동형]]이어서 행렬의 곱과 행렬식을 지키기 때문입니다. 그 핵은 정규부분군이고 $\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}$을 원소로 갖지만 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$은 갖지 않습니다. 그래서 $\{I_2\}$도 $\{I_2, -I_2\}$도 $SL_2(\mathbb{Z})$도 아닙니다. $\mathbb{Z}$는 체가 아니므로 (4)와 어긋나지 않습니다.
:::
