---
title: 원소가 적은 체 위의 PSL₂와 SL₂
title_en: PSL₂ and SL₂ over Small Fields
aliases: [작은 PSL₂, PSL₂(2)와 S₃, PSL₂(3)과 A₄, PSL₂(4)와 A₅, PSL₂(5)와 A₅, SL₂(3), SL₂(5), 원소가 168개인 단순군, small projective special linear groups, exceptional isomorphisms]
kind: theorem
field: group-theory
msc: ["20G40", "20D06", "20D05"]
level: undergrad
summary: 원소가 2, 3, 4, 5개인 체 위의 PSL₂는 차례로 S₃, A₄, A₅, A₅와 동형이다. 원소가 3개인 체의 SL₂는 사원수군과 원소가 3개인 군의 반직곱이고, 원소가 5개인 체의 SL₂는 원소가 120개이며 가해군이 아니고 S₅와 동형이 아니다. 원소가 7개인 체의 PSL₂는 원소가 168개인 단순군이고 어떤 교대군과도 동형이 아니다.
requires: [group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, canonical-homomorphism, quotient-group, order-of-an-element, order-divides-group-order, symmetric-group, order-of-symmetric-group, cycle-permutation, cycle-type-of-a-permutation, alternating-group, a4-has-no-subgroup-of-order-6, lagrange-theorem, number-groups, factorial, external-direct-product, commutator-subgroup, derived-series, solvable-group, solvable-subgroups-and-images, simple-group, simple-groups-of-order-less-than-60, simple-group-of-order-60, quaternion-group, semidirect-product, internal-semidirect-product, automorphism-group-of-a-group, field, characteristic-of-a-ring, existence-and-uniqueness-of-finite-fields, subset-of-finite-set, number-of-elements-is-unique, projective-plane-over-a-field, special-linear-group-of-degree-two, simplicity-of-psl2, conjugacy-classes-of-s5-and-a5]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "정리 'A_5 the Unique Simple Group of Order 60'(thm-simple-60), main.ptx:8372–8440; 부록 Qualifying Exams, June 2010, Section I: Groups, Problem 3, main.ptx:32593–32596"
    checked: original
    note: "(5)는 앞의 정리(이 사이트에서는 '원소가 60개인 단순군' 항목)를 PSL₂(F) 에 쓴 것이다. 뒤의 문제는 \"Suppose G is a simple group of order 168 = 2^3 · 3 · 7. (Yes, there is such a group.)\" 라고 적고 그 군을 밝히지 않는다. (7)의 군이 그런 군이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.24.1절 Conjugacy classes in GL2(Fq), p.68; 4.24.2절 1-dimensional representations, Proposition 4.70, p.70"
    checked: original
    note: "출처는 표수가 2 가 아닌 유한체 F_q 위의 GL₂(F_q) 를 다루고, 그 교환자 부분군이 SL₂(F_q) 임을 보인다. 이 항목의 (4)와 (6)은 SL₂(F) 자신의 교환자 부분군에 관한 것이다. q = 3 이면 GL₂ 의 교환자 부분군은 SL₂ 이지만 SL₂ 의 교환자 부분군은 원소가 8 개뿐이다."
  - ref: vendramin-blurbs
    loc: "Hall's theorems on solvable groups, 정리 뒤의 Exercise, hall.tex:272–275"
    checked: original
    note: "출처는 \"the simple group PSL_3(2) of order 168\" 이라고 적고 그 군에 원소가 56 개인 부분군이 없음을 보이라고 한다. 이 항목의 (7)은 원소가 일곱인 체 위의 PSL₂ 이고, 두 군이 어떤 관계인지는 이 항목에서 다루지 않는다."
  - ref: vendramin-blurbs
    loc: "Berkovich's theorem on subgroups of minimal index 의 Solvable groups 절, Example, berkovich.tex:90–95; Itô's factorization theorem 의 Metabelian groups and factorizations 절, Example, ito.tex:87–90"
    checked: original
    note: "앞의 예는 'The group SL₂(3) is solvable, as the derived series is' 라고 적고 SL₂(3) ⊇ Q₈ ⊇ C₂ ⊇ {1} 을 계산 없이 보인다. (4)의 가해군이라는 것과 예시 '$SL_2(\\mathbb{Z}_3)$의 유도열'이 이것이다. 뒤의 예는 SL₂(3)의 교환자 부분군이 Q₈ 과 동형이고 아벨군이 아니라는 것을 쓴다. (4)의 $Q \\cong Q_8$ 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]라 하자. $SL_2(F)$와 그 원소 $u(b)$, $w$, 부분군 $U$는 [[special-linear-group-of-degree-two|체 위의 SL₂]], $E = \{I_2, -I_2\}$와 $\operatorname{PSL}_2(F) = SL_2(F)/E$는 [[simplicity-of-psl2|PSL₂의 단순성]]의 것이다. $S_n$과 $A_n$은 [[symmetric-group|대칭군]]과 [[alternating-group|교대군]], $Q_8$은 [[quaternion-group|사원수군]], 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]], 반직곱 $N \rtimes_\alpha H$는 [[semidirect-product|반직곱]], $\operatorname{Aut}(N)$은 [[automorphism-group-of-a-group|군의 자기동형군]], 가해군은 [[solvable-group|가해군]], 단순군은 [[simple-group|단순군]], $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 직곱은 [[external-direct-product|두 군의 직곱]]의 것이다. $\mathbb{Z}_2$는 [[number-groups|수로 이루어진 군]]의 (4)의 덧셈군 $(\mathbb{Z}_2, +)$이고, $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이다. [[group|군]], [[subgroup|부분군]], [[normal-subgroup|정규부분군]], [[quotient-group|몫군]], [[group-homomorphism|준동형]], [[order-of-an-element|원소의 위수]]와 동형 $\cong$은 그 항목들의 것이다.

다음이 성립한다.

1. ($SL_2(F)$와 $\operatorname{PSL}_2(F)$의 관계) $F$는 무한집합이어도 된다.
   - (i) $1 + 1 = 0$이면 표준 준동형 $SL_2(F) \to \operatorname{PSL}_2(F)$는 동형사상이다.
   - (ii) $1 + 1 \ne 0$이면 $SL_2(F)$에 $E$의 여부분군이 없고, $SL_2(F)$는 직곱 $\operatorname{PSL}_2(F) \times \mathbb{Z}_2$와 동형이 아니다.
2. (원소가 둘인 체) $|F| = 2$이면 $SL_2(F) \cong \operatorname{PSL}_2(F) \cong S_3$이다.
3. (원소가 셋인 체의 $\operatorname{PSL}_2$) $|F| = 3$이면 $\operatorname{PSL}_2(F) \cong A_4$이다.
4. (원소가 셋인 체의 $SL_2$) $|F| = 3$이라 하고 $Q = \langle \operatorname{Comm}(SL_2(F)) \rangle$라 하자. $|SL_2(F)| = 24$이고 $Q \cong Q_8$이다. $U$는 원소가 $3$개이고 $Q$의 여부분군이며, $\alpha(u)(x) = uxu^{-1}$($u \in U$, $x \in Q$)로 정한 준동형 $\alpha : U \to \operatorname{Aut}(Q)$에 대하여 $SL_2(F) \cong Q \rtimes_\alpha U$이다. $\alpha$는 자명하지 않다. $SL_2(F)$는 가해군이고, $S_4$와도 $A_4 \times \mathbb{Z}_2$와도 동형이 아니다.
5. (원소가 넷이나 다섯인 체의 $\operatorname{PSL}_2$) $|F| = 4$이면 $SL_2(F) \cong \operatorname{PSL}_2(F) \cong A_5$이다. $|F| = 5$이면 $\operatorname{PSL}_2(F) \cong A_5$이다.
6. (원소가 다섯인 체의 $SL_2$) $|F| = 5$이면 $|SL_2(F)| = 120$이고 $SL_2(F)$는 자신의 교환자 부분군과 같으며 가해군이 아니다. $SL_2(F)$는 $A_5$와 동형인 부분군을 갖지 않고, $S_5$와도 $A_5 \times \mathbb{Z}_2$와도 동형이 아니다.
7. (원소가 일곱인 체의 $\operatorname{PSL}_2$) $|F| = 7$이면 $\operatorname{PSL}_2(F)$는 원소가 $168$개인 단순군이고, 어떤 유한집합 $X$에 대해서도 $A_X$와 동형이 아니다.
:::

:::english
Let $F$ be a field. The group $SL_2(F)$, its elements $u(b)$ and $w$ and its subgroup $U$ are those of the entry on $SL_2$ over a field, and $E = \{I_2, -I_2\}$ and $\operatorname{PSL}_2(F) = SL_2(F)/E$ are those of the entry on the simplicity of $\operatorname{PSL}_2$. The groups $S_n$, $A_n$ and the quaternion group $Q_8$, complements, semidirect products $N \rtimes_\alpha H$, automorphism groups $\operatorname{Aut}(N)$, solvable groups, simple groups, commutator subgroups $\langle \operatorname{Comm}(G) \rangle$ and direct products are those of the corresponding entries. We write $\mathbb{Z}_2$ for the additive group $(\mathbb{Z}_2, +)$ and $|A|$ for the number of elements of $A$. Groups, subgroups, normal subgroups, quotient groups, homomorphisms, the order of an element and the relation $\cong$ of isomorphism are those of their entries.

The following hold.

1. (Relation between $SL_2(F)$ and $\operatorname{PSL}_2(F)$) Here $F$ may be infinite.
   - (i) If $1 + 1 = 0$, then the canonical homomorphism $SL_2(F) \to \operatorname{PSL}_2(F)$ is an isomorphism.
   - (ii) If $1 + 1 \ne 0$, then $E$ has no complement in $SL_2(F)$, and $SL_2(F)$ is not isomorphic to the direct product $\operatorname{PSL}_2(F) \times \mathbb{Z}_2$.
2. (The field with two elements) If $|F| = 2$, then $SL_2(F) \cong \operatorname{PSL}_2(F) \cong S_3$.
3. ($\operatorname{PSL}_2$ over the field with three elements) If $|F| = 3$, then $\operatorname{PSL}_2(F) \cong A_4$.
4. ($SL_2$ over the field with three elements) Let $|F| = 3$ and $Q = \langle \operatorname{Comm}(SL_2(F)) \rangle$. Then $|SL_2(F)| = 24$ and $Q \cong Q_8$. The subgroup $U$ has $3$ elements and is a complement of $Q$, and $SL_2(F) \cong Q \rtimes_\alpha U$ for the homomorphism $\alpha : U \to \operatorname{Aut}(Q)$ defined by $\alpha(u)(x) = uxu^{-1}$ for $u \in U$ and $x \in Q$. The homomorphism $\alpha$ is not trivial. The group $SL_2(F)$ is solvable, and it is isomorphic neither to $S_4$ nor to $A_4 \times \mathbb{Z}_2$.
5. ($\operatorname{PSL}_2$ over the fields with four or five elements) If $|F| = 4$, then $SL_2(F) \cong \operatorname{PSL}_2(F) \cong A_5$. If $|F| = 5$, then $\operatorname{PSL}_2(F) \cong A_5$.
6. ($SL_2$ over the field with five elements) If $|F| = 5$, then $|SL_2(F)| = 120$, and $SL_2(F)$ equals its own commutator subgroup and is not solvable. It has no subgroup isomorphic to $A_5$, and it is isomorphic neither to $S_5$ nor to $A_5 \times \mathbb{Z}_2$.
7. ($\operatorname{PSL}_2$ over the field with seven elements) If $|F| = 7$, then $\operatorname{PSL}_2(F)$ is a simple group with $168$ elements, and it is not isomorphic to $A_X$ for any finite set $X$.
:::

## 직관

$\operatorname{PSL}_2(F)$는 사영직선의 점들을 옮기고, 항등원이 아닌 원소는 어느 점인가를 반드시 움직입니다. 그래서 $F$의 원소가 $q$개이면 $\operatorname{PSL}_2(F)$를 점 $q + 1$개 위의 치환군으로 볼 수 있습니다. $q = 2$이면 점이 셋이고 원소가 $6$개이므로 세 점의 치환이 모두 나옵니다. $q = 3$이면 점이 넷이고 원소가 $12$개, 곧 네 점의 치환 $24$개의 절반입니다. 네 점 위에서 절반을 차지하는 부분군은 짝치환 전체뿐입니다.

$q = 5$이면 점이 여섯인데 군은 $A_5$와 동형입니다. 다섯 점은 어디에 있을까요? 사영직선에서는 바로 보이지 않습니다. 그 일은 [[simple-group-of-order-60|원소가 60개인 단순군]]이 대신합니다. 원소가 $60$개인 단순군이기만 하면 지표가 $5$인 부분군이 있고, 그 잉여류 다섯이 찾던 다섯 점입니다. $q = 4$일 때도 원소가 $60$개인 단순군이 나오므로, 서로 다른 두 체에서 만든 군이 동형이 됩니다.

$1 + 1 \ne 0$일 때 $SL_2(F)$는 $\operatorname{PSL}_2(F)$에 원소가 둘인 $E$를 얹은 군입니다. 얹는 가장 단순한 방법은 직곱이지만 $SL_2(F)$는 그렇게 되어 있지 않습니다. $w$의 제곱이 항등원이 아니라 $-I_2$이기 때문입니다. 사영직선에서 보면 $w$는 두 번 하면 제자리로 돌아오는 치환인데, 행렬로 되돌리면 부호가 남습니다. $w$를 $-w$로 바꾸어도 제곱은 그대로 $-I_2$여서 이 부호를 없앨 수 없습니다.

## 증명

:::idea
(1)의 (ii)는 $w^2 = -I_2$ 하나로 됩니다. 여부분군이 있다면 $w$나 $-w$가 거기 들어야 합니다. (2)와 (3)은 사영직선 위의 치환군을 원소의 개수로 가려냅니다. (5)는 단순하다는 것과 원소가 $60$개라는 것만 씁니다. 원소의 개수가 같은 다른 군과 구별할 때는 위수가 $2$인 원소를 셉니다. $1 + 1 \ne 0$이면 $SL_2(F)$에는 그런 원소가 하나뿐입니다.
:::

:::hint
(3)에서 $S_4$의 부분군 $L$의 지표가 $2$이면 모든 치환의 제곱이 $L$의 원소입니다. 길이 $3$인 순환치환은 어떤 치환의 제곱일까요?
:::

:::hint
(4)에서 $Q$의 원소는 $I_2$, $-I_2$와 대각성분의 합이 $0$인 행렬들입니다. $w$와 순서를 바꾸어 곱하면 부호가 바뀌는 행렬을 $Q$에서 찾아 [[quaternion-group|사원수군]]의 판정에 넣으세요.
:::

:::proof
**표수.** $F$가 유한체이고 $|F| = q$이면 덧셈군 $(F, +)$의 원소는 $q$개이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $q \cdot 1 = 0$이다. [[characteristic-of-a-ring|환의 표수]]의 (1), (2), (3)에 의해 $\operatorname{char} F$는 $q$를 나누는 소수이다. 따라서 $|F|$가 $2$나 $4$이면 $\operatorname{char} F = 2$, 곧 $1 + 1 = 0$이고, $|F|$가 $3$, $5$, $7$이면 $\operatorname{char} F$가 $2$가 아니므로 $1 + 1 \ne 0$이다.

**원소의 개수.** $G = SL_2(F)$, $\overline{G} = \operatorname{PSL}_2(F)$로 쓰자. [[special-linear-group-of-degree-two|체 위의 SL₂]]의 (6)과 [[simplicity-of-psl2|PSL₂의 단순성]]의 (3)에 의해 $|F| = q$이면 $|G| = q(q^2 - 1)$이고, $|\overline{G}|$는 $1 + 1 = 0$이면 $|G|$와 같고 $1 + 1 \ne 0$이면 $2 \cdot |\overline{G}| = |G|$이다. 따라서 다음과 같다.
$$
\begin{array}{c|ccccc}
|F| & 2 & 3 & 4 & 5 & 7 \\ \hline
|G| & 6 & 24 & 60 & 120 & 336 \\
|\overline{G}| & 6 & 12 & 60 & 60 & 168
\end{array}
$$

**(1)** $\pi : G \to \overline{G}$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $\pi$는 전사이고 $\operatorname{Ker} \pi = E$이다.

(i) $1 + 1 = 0$이면 $E = \{I_2\}$이므로 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\pi$는 단사이고, 따라서 동형사상이다.

(ii) $1 + 1 \ne 0$이라 하자. 그러면 $-I_2 \ne I_2$이다. 먼저 계산하면
$$
\begin{aligned}
w^2 &= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2
\end{aligned}
$$
이다. $H$가 $G$에서 $E$의 여부분군이라 하자. $EH = G$이므로 $w = xh$인 $x \in E$와 $h \in H$가 있다. $x$는 $I_2$나 $-I_2$이므로 $h = w$이거나 $h = -w$이고, 어느 쪽이든 $h^2 = w^2 = -I_2$이다. 따라서 $-I_2 \in H \cap E = \{I_2\}$인데 이것은 $-I_2 \ne I_2$와 모순이다. 그러므로 여부분군은 없다.

$P = \overline{G} \times \mathbb{Z}_2$의 두 원소 $(E, [1])$과 $(wE, [0])$을 보자. $P$의 항등원은 $(E, [0])$이다. $w$의 $(1, 2)$ 성분은 $1 \ne 0$이므로 $w \notin E$이고 $wE \ne E$이다. $w^2 \in E$이므로 $(wE)(wE) = E$이다. 따라서 두 원소는 서로 다르고, 항등원이 아니며, 제곱이 항등원이다. 곧 $P$에는 위수가 $2$인 원소가 둘 이상 있다. 한편 체 위의 SL₂의 (5)에 의해 $G$에서 위수가 $2$인 원소는 하나뿐이다. [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 동형사상은 위수가 $2$인 원소를 위수가 $2$인 원소로 보내고 그 역함수도 그러므로, $G$와 $P$는 동형이 아니다.

**사영직선 위의 치환군.** (2)와 (3)에서 쓸 준비를 한다. $|F| = q$이고 $n = q + 1$이라 하자. PSL₂의 단순성의 (3)에 의해 [[projective-plane-over-a-field|사영직선]] $\mathbb{P}^1(F)$의 점은 $n$개이므로 전단사 $h : \{1, \dots, n\} \to \mathbb{P}^1(F)$가 있다. 그 항목의 (2)의 단사인 준동형 $\overline{G} \to S_{\mathbb{P}^1(F)}$에 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 (i)의 동형사상 $S_{\mathbb{P}^1(F)} \to S_n$을 합성하면 단사인 준동형 $\theta : \overline{G} \to S_n$을 얻는다. $L = \theta(\overline{G})$라 하면 군의 동형의 (4)에 의해 $L$은 $S_n$의 부분군이고 $\overline{G} \cong L$이며 $|L| = |\overline{G}|$이다.

**(2)** $|F| = 2$이면 $n = 3$이고 $|L| = 6 = |S_3|$이므로([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)) [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $L = S_3$이다. 따라서 $\overline{G} \cong S_3$이다. $1 + 1 = 0$이므로 (1)의 (i)에 의해 $G \cong \overline{G}$이다.

**(3)** $|F| = 3$이면 $n = 4$이고 $|L| = 12$이다. $|S_4| = 24$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[S_4 : L] = 2$이다. [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (1)에 의해 모든 $g \in S_4$에서 $g^2 \in L$이다. $\sigma \in S_4$가 길이 $3$인 순환치환이면 [[cycle-permutation|순환치환]]의 (4)에 의해 $\sigma^3 = i$이므로 $\sigma = \sigma^4 = (\sigma^2)^2 \in L$이다. [[alternating-group|교대군]]의 (5), (8)에 의해 길이 $3$인 순환치환은 여덟 개이고 모두 $A_4$의 원소이다. 여기에 항등치환을 더하면 $L \cap A_4$의 원소는 $9$개 이상이다. $L \cap A_4$는 군 $A_4$의 부분군이므로 그 원소의 개수는 $12$를 나누고, 따라서 $12$이다. 그러므로 유한집합의 부분집합의 (2)에 의해 $L \cap A_4 = A_4$이고 $L \cap A_4 = L$이다. 곧 $L = A_4$이고 $\overline{G} \cong A_4$이다.

**(4)** $|F| = 3$이라 하자. $|G| = 24$이다. $F$에서 $1 + 1 + 1 = 0$이므로 $1 + 1 = -1$이다. 체 위의 SL₂의 (8)에 의해 $|Q| = 8$이고, $Q$는 $I_2$, $-I_2$와 대각성분이 $a$, $-a$ 꼴인 $G$의 원소 전체로 이루어진다.

*$Q \cong Q_8$.* $v = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$로 두자. $\det v = -1 - 1 = -(1 + 1) = 1$이므로 $v \in Q$이고, $w \in Q$이다. 계산하면
$$
\begin{aligned}
v^2 &= \begin{pmatrix} 1 + 1 & 0 \\ 0 & 1 + 1 \end{pmatrix} = -I_2, \\
vw &= \begin{pmatrix} -1 & 1 \\ 1 & 1 \end{pmatrix}, \\
wv &= \begin{pmatrix} 1 & -1 \\ -1 & -1 \end{pmatrix} = -vw
\end{aligned}
$$
이다. $w^2 = -I_2 \ne I_2$이고 $w^4 = I_2$이므로 $\operatorname{ord}(w) = 4$, $w^{-1} = -w$이고 $\langle w \rangle = \{I_2, w, -I_2, -w\}$이다. $v$는 $(1, 1)$ 성분과 $(1, 2)$ 성분이 모두 $0$이 아니므로 $v \notin \langle w \rangle$이다. 또 $v^2 = w^2$이고, $vw = -wv$에서 $vwv^{-1} = -w = w^{-1}$이다. $|Q| = 8$이므로 [[quaternion-group|사원수군]]의 (8)을 군 $Q$와 $x = w$, $y = v$에 쓰면 $Q \cong Q_8$이다.

*반직곱.* [[commutator-subgroup|교환자 부분군]]의 (2)에 의해 $Q$는 $G$의 정규부분군이다. 체 위의 SL₂의 (2)에 의해 $U$는 부분군이고 $b$가 서로 다르면 $u(b)$도 서로 다르므로 $|U| = 3$이다. $\gcd(8, 3) = 1$이고 $8 \cdot 3 = 24 = |G|$이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (ii)에 의해 $U$는 $Q$의 여부분군이고, 그 항목의 (1)의 (i)에 의해 $G \cong Q \rtimes_\alpha U$이다. $U$가 $G$의 정규부분군이라면 체 위의 SL₂의 (3)에 의해 $U = G$가 되어 $|U| = 3$과 어긋난다. 따라서 $U$는 정규부분군이 아니고, 여부분군과 내부 반직곱의 (5)에 의해 $\alpha$는 자명하지 않다.

*가해군과 다른 군과의 비교.* $|G| = 24 < 60$이므로 [[simple-groups-of-order-less-than-60|원소가 60개보다 적은 단순군]]의 (3)에 의해 $G$는 가해군이다. $S_4$에는 위수가 $2$인 원소 $(1\ 2)$와 $(1\ 3)$이 있지만 $G$에는 위수가 $2$인 원소가 하나뿐이므로 $G$와 $S_4$는 동형이 아니다. (3)과 [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $\overline{G} \times \mathbb{Z}_2 \cong A_4 \times \mathbb{Z}_2$이므로, (1)의 (ii)에 의해 $G$는 $A_4 \times \mathbb{Z}_2$와 동형이 아니다.

**(5)** $|F|$가 $4$나 $5$이면 $F$에 서로 다른 네 원소가 있으므로 PSL₂의 단순성의 (5)에 의해 $\overline{G}$는 단순군이다. 두 경우 모두 $|\overline{G}| = 60$이므로 [[simple-group-of-order-60|원소가 60개인 단순군]]의 (3)에 의해 $\overline{G} \cong A_5$이다. $|F| = 4$이면 $1 + 1 = 0$이므로 (1)의 (i)에 의해 $G \cong \overline{G}$이다.

**(6)** $|F| = 5$라 하자. $|G| = 120$이고, 체 위의 SL₂의 (7)에 의해 $\langle \operatorname{Comm}(G) \rangle = G$이다. $G$가 가해군이라면 [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (4)에 의해 $\overline{G} = G/E$도 가해군이다. 그러나 (5)에 의해 $\overline{G} \cong A_5$이므로 원소가 60개인 단순군의 (4)에 의해 $\overline{G}$는 가해군이 아니다. 따라서 $G$는 가해군이 아니다.

$1 + 1 \ne 0$이므로 $G$에서 위수가 $2$인 원소는 하나뿐이고, $G$의 어떤 부분군에도 위수가 $2$인 원소는 많아야 하나이다. 교대군의 (1)에 의해 $(1\ 2)(3\ 4)$와 $(1\ 3)(2\ 4)$는 $A_5$의 원소이다. 이 둘은 서로 다르고($1$을 $2$와 $3$으로 보낸다) 제곱이 항등치환이므로 $A_5$에는 위수가 $2$인 원소가 둘 이상 있다. 따라서 $G$에는 $A_5$와 동형인 부분군이 없다. $A_5$는 $S_5$의 부분군이고, $A_5 \times \mathbb{Z}_2$에는 $A_5$와 동형인 부분군 $A_5 \times \{[0]\}$이 있으므로(두 군의 직곱의 (4)의 (iii)) $G$는 두 군 어느 것과도 동형이 아니다.

**(7)** $|F| = 7$이면 $|\overline{G}| = 168$이고, 서로 다른 네 원소가 있으므로 PSL₂의 단순성의 (5)에 의해 $\overline{G}$는 단순군이다. $X$가 유한집합이고 $\overline{G} \cong A_X$라 하자. $|A_X| = 168$이므로 교대군의 (3)에 의해 $X$의 원소는 둘 이상이다. $|X| = m$이라 하면 교대군의 (2)와 대칭군의 원소의 개수의 (3)에 의해 $m! = |S_X| = 2 \cdot 168 = 336$이다. 그러나 [[factorial|계승]]의 (1)에 의해 $5! = 120$, $6! = 720$이고 $m$이 커질 때 $m!$은 작아지지 않으므로, $m \le 5$이면 $m! \le 120$이고 $m \ge 6$이면 $m! \ge 720$이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[원소가 둘인 체의 여섯 행렬]
$F = \mathbb{Z}_2$이고 $[0]$, $[1]$을 $0$, $1$로 적습니다. 사영직선의 세 점을 차례로 $P_1 = [1 : 0]$, $P_2 = [0 : 1]$, $P_3 = [1 : 1]$이라 하고, 행렬마다 세 점을 어떻게 옮기는지 적으면 다음과 같습니다.
$$
\begin{array}{c|c}
\text{행렬} & \text{점들의 치환} \\ \hline
\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} & i \\[10pt]
\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} & (P_1\ P_2) \\[10pt]
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} & (P_2\ P_3) \\[10pt]
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} & (P_1\ P_3) \\[10pt]
\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix} & (P_1\ P_2\ P_3) \\[10pt]
\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix} & (P_1\ P_3\ P_2)
\end{array}
$$
세 점의 치환 여섯이 한 번씩 나옵니다((2)).
:::

:::example[$SL_2(\mathbb{Z}_3)$의 유도열]
$G = SL_2(\mathbb{Z}_3)$이라 합시다. [[derived-series|유도열]]의 둘째 항 $G^{(1)}$은 (4)의 $Q$이고 원소가 $8$개입니다. $Q \cong Q_8$이므로 $G^{(2)}$는 $Q$의 교환자 부분군입니다. $Q$의 두 원소의 교환자는 $I_2$이거나 $-I_2$입니다. $Q/E$는 원소가 $4$개이고 모든 원소의 제곱이 항등원이어서 아벨군이기 때문입니다. $vwv^{-1}w^{-1} = w^{-2} = -I_2$이므로 $G^{(2)} = E$이고, $E$는 아벨군이므로 $G^{(3)} = \{I_2\}$입니다. 원소의 개수는 $24$, $8$, $2$, $1$로 줄어듭니다.
:::

:::counterexample[중심과 그 몫군이 각각 동형인데 동형이 아닌 두 군]
$G = SL_2(\mathbb{Z}_5)$와 $P = A_5 \times \mathbb{Z}_2$를 견주어 봅시다. $G$에는 원소가 둘인 정규부분군 $E$가 있고 $G/E \cong A_5$입니다. $P$에도 원소가 둘인 정규부분군 $\{i\} \times \mathbb{Z}_2$가 있고, 그 몫군은 $A_5$와 동형입니다. $A_5$는 아벨군이 아닌 단순군이어서 중심이 $\{i\}$이므로, 두 정규부분군은 저마다 그 군의 중심입니다. 정규부분군과 몫군이 이렇게 짝지어 동형인데도 $G$와 $P$는 동형이 아닙니다((6)). $P$에는 $A_5$와 동형인 부분군이 있고 $G$에는 없습니다.
:::

:::counterexample[원소가 $120$개이고 가해군이 아닌 두 군]
$S_5$와 $SL_2(\mathbb{Z}_5)$는 둘 다 원소가 $120$개이고 가해군이 아닙니다. 그러나 동형이 아닙니다((6)). $A_5$가 놓인 자리도 다릅니다. $S_5$에서는 $A_5$가 지표 $2$인 부분군이고, $SL_2(\mathbb{Z}_5)$에서는 $A_5$가 원소가 둘인 정규부분군으로 나눈 몫군과 동형입니다. 원소가 $60$개일 때는 가해군이 아니라는 것만으로 군이 정해졌지만([[simple-group-of-order-60|원소가 60개인 단순군]]의 (4)) $120$개일 때는 그렇지 않습니다.
:::

## 확인 질문

:::check[$SL_2(\mathbb{Z}_5)$에는 위수가 $4$인 원소가 몇 개 있는가?]
$30$개입니다. $A \in SL_2(\mathbb{Z}_5)$라 합시다. $A$의 위수가 $4$이면 $A^2$의 위수가 $2$이므로 [[special-linear-group-of-degree-two|체 위의 SL₂]]의 (5)에 의해 $A^2 = -I_2$이고, 거꾸로 $A^2 = -I_2$이면 $A$의 위수는 $4$입니다. $A^2 = -I_2$이면 $A \notin E$이고 $(AE)^2 = E$이므로 $AE$의 위수는 $2$입니다. 거꾸로 $AE$의 위수가 $2$이면 $A^2 \in E$이고 $A \notin E$입니다. $A^2 = I_2$라면 $A$는 위수가 $2$인 원소, 곧 $-I_2$인데 $-I_2 \in E$이므로 어긋납니다. 따라서 $A^2 = -I_2$입니다. 그러니 위수가 $4$인 행렬은 $\operatorname{PSL}_2(\mathbb{Z}_5)$에서 위수가 $2$인 원소마다 둘씩($A$와 $-A$) 있습니다. $\operatorname{PSL}_2(\mathbb{Z}_5) \cong A_5$이고, $A_5$에서 위수가 $2$인 원소는 서로소인 두 호환의 곱 $15$개이므로([[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (1), (2)) $30$개입니다.
:::

:::check[원소가 아홉인 체에서 $|\operatorname{PSL}_2(F)| = |A_6|$이다. 이 등식만으로 두 군이 동형이라고 할 수 있는가?]
할 수 없습니다. 원소가 $9$개인 체는 있고([[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)) 그 표수는 $3$이므로 $2 \cdot |\operatorname{PSL}_2(F)| = 9 \cdot 80 = 720$입니다. $2 \cdot |A_6| = 6! = 720$이므로 두 군의 원소는 똑같이 $360$개입니다. 그러나 원소의 개수가 같다고 동형인 것은 아닙니다. (5)에서 $60$개라는 것으로 $A_5$를 알아본 것은, 원소가 $60$개인 단순군이 하나뿐이라는 정리가 있었기 때문입니다. $360$개일 때 같은 결론을 얻으려면 그에 해당하는 정리를 증명하거나 두 군 사이의 동형사상을 직접 만들어야 합니다. 이 항목은 거기까지 다루지 않습니다.
:::
