---
title: 원소가 8개인 아벨군이 아닌 군
title_en: Nonabelian Groups of Order 8
aliases: [위수 8인 비아벨군, 위수 8인 군, nonabelian groups of order 8]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "원소가 8개인 아벨군이 아닌 군은 이면체군 D₄와 사원수군 Q₈ 가운데 정확히 하나와 동형이다. 위수 4인 원소 a와 ⟨a⟩ 밖의 원소 b에서 늘 bab⁻¹ = a⁻¹이고 b²는 e나 a²이며, b² = e이면 D₄, b² = a²이면 Q₈이다."
requires: [set, finite-set, number-of-elements-is-unique, subset-of-finite-set, subgroup-examples, prime-number, well-ordering-principle, division-theorem, divisibility, congruence-modulo-n, group, group-basic-properties, subgroup, power-in-a-group, laws-of-exponents, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, order-of-a-power, order-divides-group-order, lagrange-theorem, left-coset, normal-subgroup, index-two-subgroup-is-normal, a4-has-no-subgroup-of-order-6, conjugacy-class, group-isomorphism, number-groups, integers-modulo-n, integer-cancellation, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, recognizing-dihedral-group, quaternion-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.4절 Exercises, 연습문제 11(p.122)과 그 힌트(p.325); 3.5절 Exercises, 연습문제 17(p.41)과 그 힌트(p.320); 3.5절 Exercises, 연습문제 31(p.42); 3.1절 Figure 3.3(p.29)"
    checked: original
    note: "출처 연습문제 9.4.11(p.122)은 '위수 8 인 서로 동형이 아닌 군 다섯을 찾아라'이고, 그 힌트(p.325)는 '서로 동형이 아닌 아벨군이 아닌 군 둘과 아벨군 셋이 있다'고 적는다. 연습문제 3.5.17(p.41)은 원소가 여덟인 서로 다른 군 셋을 들고 왜 다른지 묻고, 그 힌트(p.320)는 'The are five different groups of order 8.'(출처의 오식 'The are')이라 적는다. 두 힌트는 아벨군이 아닌 것이 둘뿐이라는 것을 증명하지 않는다(힌트의 문장 전체를 읽었다). 이 항목은 그 '둘뿐'을 진술하고 증명한다: 위수 4 인 원소 a 를 잡고 b ∉ ⟨a⟩ 에서 bab⁻¹ = a⁻¹, b² ∈ {e, a²} 를 보인 뒤 recognizing-dihedral-group 과 quaternion-group 의 판정을 쓴다. 증명의 '모든 원소가 x² = e 이면 아벨군'은 출처 연습문제 3.5.31(p.42, 'G 의 모든 원소에서 a² = e 이면 G 는 아벨군')과 같은 사실이다. 아벨군 셋은 이 항목이 다루지 않는다. 반례 '아벨군 ℤ₈에서'의 ℤ_8 은 출처 3.1절 Figure 3.3(p.29, Z_8 의 곱셈표)과 같은 집합이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(위수 8 의 '둘뿐' 증명, Q₈ 모형의 관계식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 원소를 $8$개 갖는 [[group|군]]이고 $e$가 그 항등원이며, $G$가 아벨군이 아니라고 하자. 위수 $\operatorname{ord}$, $\langle a \rangle$, 동형 $\cong$은 [[order-of-an-element|원소의 위수]], [[cyclic-subgroup|순환 부분군]], [[group-isomorphism|군의 동형]]의 것이고, $D_4$와 $Q_8$은 [[dihedral-group|이면체군]]과 [[quaternion-group|사원수군]]의 것이다.

1. (위수 $4$인 원소) $G$의 원소의 위수는 $1$, $2$, $4$ 가운데 하나이고, $\operatorname{ord}(a) = 4$인 $a \in G$가 있다.
2. (켤레와 제곱) $\operatorname{ord}(a) = 4$인 모든 $a \in G$와 모든 $b \in G - \langle a \rangle$에 대하여 $\langle a \rangle$는 지표가 $2$인 정규부분군이고, $bab^{-1} = a^{-1}$이며, $b^2 = e$이거나 $b^2 = a^2$이다.
3. (두 경우) (2)의 $a$, $b$에 대하여 $b^2 = e$이면 $G \cong D_4$이고, $b^2 = a^2$이면 $G \cong Q_8$이다.
4. (분류) $G$는 $D_4$와 $Q_8$ 가운데 정확히 하나와 동형이다. 거꾸로 $D_4$와 $Q_8$은 원소가 $8$개인 아벨군이 아닌 군이다.
:::

:::english
Let $G$ be a group with $8$ elements and identity $e$, and suppose $G$ is not abelian. The order $\operatorname{ord}$, $\langle a \rangle$ and $\cong$ are as in the entries on the order of an element, cyclic subgroups and isomorphisms of groups, and $D_4$ and $Q_8$ are as in the entries on the dihedral group and the quaternion group.

1. (An element of order $4$) Every element of $G$ has order $1$, $2$ or $4$, and there is $a \in G$ with $\operatorname{ord}(a) = 4$.
2. (Conjugate and square) For every $a \in G$ with $\operatorname{ord}(a) = 4$ and every $b \in G - \langle a \rangle$, $\langle a \rangle$ is a normal subgroup of index $2$, $bab^{-1} = a^{-1}$, and $b^2 = e$ or $b^2 = a^2$.
3. (The two cases) For $a$, $b$ as in (2): if $b^2 = e$ then $G \cong D_4$, and if $b^2 = a^2$ then $G \cong Q_8$.
4. (Classification) $G$ is isomorphic to exactly one of $D_4$ and $Q_8$. Conversely, $D_4$ and $Q_8$ are nonabelian groups with $8$ elements.
:::

## 직관

원소가 $8$개인 군이 아벨군이 아니면 순환군이 아니므로 위수 $8$인 원소가 없고, 모든 원소의 제곱이 $e$인 군은 아벨군이므로 위수 $4$인 원소 $a$가 있습니다. $a$가 만드는 $4$개짜리 부분군은 군의 절반이라 정규부분군이고, 그 밖의 원소 $b$는 켤레로 $a$를 위수가 같은 $a$나 $a^{-1}$로 보냅니다. $a$로 보내면 $a$와 $b$가 교환되어 군 전체가 아벨군이 되므로, 남는 것은 $bab^{-1} = a^{-1}$뿐입니다.

남은 자유는 $b^2$입니다. $b^2$은 $\langle a \rangle$ 안에 있고 $b$와 교환되는데, $\langle a \rangle$의 원소 가운데 $b$의 켤레로 자기 자신에 가는 것은 $a^{-k} = a^k$인 $e$와 $a^2$뿐입니다. 그래서 $b^2 = e$이면 이면체군의 문법, $b^2 = a^2$이면 사원수군의 문법이 되고, 두 판정 항목이 동형사상을 줍니다.

## 증명

:::idea
위수 $4$인 $a$와 $b \notin \langle a \rangle$에서 $bab^{-1}$은 $\langle a \rangle$의 위수 $4$인 원소이고, $a$일 수 없으므로 $a^{-1}$이다. $b^2 \in \langle a \rangle$는 $b$와 교환되므로 $bb^2b^{-1} = b^2$와 $b a^j b^{-1} = a^{-j}$를 맞춰 $b^2 \in \{e, a^2\}$를 얻는다.
:::

:::hint
지표가 $2$인 부분군 $H$에서는 모든 $g$에 대해 $g^2 \in H$이다.
:::

:::hint
$bab^{-1} = a$라고 하면, $G$의 원소는 $a^k$이거나 $ba^k$ 꼴이고 이들은 모두 서로 교환된다.
:::

:::proof
[[recognizing-dihedral-group|이면체군의 판정]]을 "판정 항목"이라 부른다. 정수의 부등식은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)를 쓴다.

**(1)** [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $G$의 모든 원소의 위수는 유한하고 $8$을 나눈다. $8$의 양의 약수 $d$는 소수 항목의 진술에 의해 $1 \le d \le 8$이고, $3, 5, 6, 7$은 $8$을 나누지 않으므로 $d \in \{1, 2, 4, 8\}$이다. 위수 $8$인 원소가 있으면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $G$는 순환군이고, [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 아벨군이 되어 가정에 어긋난다. 따라서 위수는 $1$, $2$, $4$ 가운데 하나이다.

모든 $x \in G$에서 $x^2 = e$라고 하자. 그러면 [[group-basic-properties|군의 기본 성질]]의 (3)에 의해 모든 $x$에서 $x^{-1} = x$이고, $x, y \in G$이면 기본 성질의 (6)에 의해 $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$이어서 $G$가 아벨군이 되어 가정에 어긋난다. 따라서 $x^2 \ne e$인 $x$가 있고, [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 $\operatorname{ord}(x)$는 $1$도 $2$도 아니므로 $4$이다.

**(2)** $\operatorname{ord}(a) = 4$이고 $b \in G - \langle a \rangle$라 하자. 순환 부분군의 크기의 (1)에 의해 $\langle a \rangle = \{e, a, a^2, a^3\}$이고 원소가 $4$개이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $8 = [G : \langle a \rangle] \cdot 4$이므로 $[G : \langle a \rangle] = 2$이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규부분군이다.

*$bab^{-1} = a^{-1}$.* 정규이므로 $bab^{-1} \in \langle a \rangle$이고, [[conjugacy-class|켤레류]]의 (4)에 의해 $\operatorname{ord}(bab^{-1}) = 4$이다. [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해 $\operatorname{ord}(e) = 1$, $\operatorname{ord}(a^2) = 2$, $\operatorname{ord}(a) = \operatorname{ord}(a^3) = 4$이므로 $bab^{-1}$은 $a$이거나 $a^3 = a^{-1}$이다($a^3 a = a^4 = e$, 기본 성질의 (3)). $bab^{-1} = a$라고 하자. 그러면 $ba = ab$이고 [[laws-of-exponents|지수법칙]]의 (4)에 의해 모든 정수 $k$, $l$에서 $a^k b^l = b^l a^k$이다. 지표가 2인 부분군은 정규부분군이다의 (1)에 의해 $G/\langle a \rangle = \{\langle a \rangle, b\langle a \rangle\}$이고, [[left-coset|잉여류]]의 (4)에 의해 $G = \langle a \rangle \cup b\langle a \rangle$이므로 $G$의 원소는 $a^k$이거나 $ba^k$ 꼴이다. 이런 두 원소는 교환된다. 예컨대 $(ba^k)(ba^l) = b(a^k b)a^l = b(ba^k)a^l = b^2 a^{k+l}$이고 $(ba^l)(ba^k) = b^2 a^{l+k}$이며, $a^k(ba^l) = ba^{k+l} = (ba^l)a^k$이다. 그러면 $G$가 아벨군이 되어 가정에 어긋나므로 $bab^{-1} = a^{-1}$이다.

*$b^2$.* [[a4-has-no-subgroup-of-order-6|A₄에는 원소가 6개인 부분군이 없다]]의 (1)에 의해 $b^2 \in \langle a \rangle$이므로 $b^2 = a^j$인 정수 $j$가 있다. 판정 항목의 (1)에 의해 $b a^j b^{-1} = a^{-j}$이다. 한편 $b b^2 b^{-1} = b^2$이다(지수법칙의 (1)). 따라서 $a^j = a^{-j}$이고, 원소의 위수의 (3)에 의해 $4 \mid 2j$, 곧 $2j = 4t$인 정수 $t$가 있으며 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $j = 2t$이다. [[division-theorem|나눗셈 정리]]로 $t = 2u + v$($v \in \{0, 1\}$)로 쓰면 $j = 4u + 2v$이고, 순환 부분군의 크기의 (1)에 의해 $a^j = a^{2v}$이다. 따라서 $b^2 = e$이거나 $b^2 = a^2$이다.

**(3)** $b^2 = e$이면 $\operatorname{ord}(a) = 4$, $b \notin \langle a \rangle$, $b^2 = e$, $bab^{-1} = a^{-1}$이고 $|G| = 8 = 2 \cdot 4$이므로 판정 항목의 (4)에 의해 $G \cong D_4$이다. $b^2 = a^2$이면 $x = a$, $y = b$가 [[quaternion-group|사원수군]]의 (8)의 조건을 만족하고 $|G| = 8$이므로 $G \cong Q_8$이다.

**(4)** (1)에 의해 $a$가 있고, $|G| = 8 > 4 = |\langle a \rangle|$이므로 $b \in G - \langle a \rangle$가 있다. (2)와 (3)에 의해 $G$는 $D_4$나 $Q_8$과 동형이다. 사원수군의 (7)에 의해 $D_4 \not\cong Q_8$이므로, [[group-isomorphism|군의 동형]]의 (2)에 의해 $G$가 둘 다와 동형일 수는 없다. 거꾸로 [[dihedral-group|이면체군]]의 (4), (7)에 의해 $D_4$는 원소가 $8$개인 아벨군이 아닌 군이고, 사원수군의 (3), (5)에 의해 $Q_8$도 그렇다.
:::

## 예시와 반례

:::example[D₄와 Q₈에서 b²의 값]
$D_4$에서 $a = r$로 두면 $\langle r \rangle$ 밖의 원소는 반사 네 개이고, [[dihedral-group|이면체군]]의 (5)에 의해 그 제곱은 모두 $e$입니다. $Q_8$에서 $a$로 두면 $\langle a \rangle$ 밖의 원소 $a^k b$ 네 개의 제곱은 [[quaternion-group|사원수군]]의 (4)에 의해 모두 $a^2$입니다. 곧 (3)의 두 경우 가운데 어느 쪽인지는 $b$를 어떻게 고르든 같게 나옵니다. (4)가 말하듯 한 군이 두 경우에 다 들 수는 없기 때문입니다.
:::

:::counterexample[아벨군 ℤ₈에서]
(2)는 $G$가 아벨군이 아니라는 가정에 기댑니다. [[number-groups|수로 이루어진 군]]의 (4)의 $(\mathbb{Z}_8, +)$에서 $a = [2]$는 $4 \cdot [2] = [8] = [0]$이고 $1 \cdot [2]$, $2 \cdot [2] = [4]$, $3 \cdot [2] = [6]$이 $[0]$이 아니므로 위수가 $4$이고, $\langle [2] \rangle = \{[0], [2], [4], [6]\}$ 밖에 $b = [1]$이 있습니다. 그런데 아벨군이므로 $b + a - b = a = [2]$이고, $-a = [6] \ne [2]$입니다. 곧 이 군에서는 $bab^{-1} = a^{-1}$이 성립하지 않습니다.
:::

## 확인 질문

:::check[원소가 8개인 아벨군이 아닌 군에서 위수가 2인 원소가 정확히 하나이면 그 군은 무엇과 동형인가?]
$Q_8$입니다. (4)에 의해 군 $G$는 $D_4$나 $Q_8$과 동형입니다. 동형사상 $\varphi : D_4 \to G$가 있다고 하면, [[dihedral-group|이면체군]]의 (6)에 의해 $D_4$의 서로 다른 두 원소 $r^2$, $s$는 위수가 $2$이고, [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 $\varphi(r^2)$, $\varphi(s)$도 위수가 $2$이며 $\varphi$가 단사라 서로 다릅니다. 이것은 위수 $2$인 원소가 하나라는 가정에 어긋나므로 $G$는 $Q_8$과 동형입니다. [[quaternion-group|사원수군]]의 (4)에 의해 $Q_8$은 실제로 그런 군입니다.
:::

:::check[원소가 8개인 아벨군이 아닌 군의 중심은 원소가 몇 개인가?]
$2$개입니다. (4)에 의해 동형사상 $\varphi : H \to G$가 있습니다($H$는 $D_4$나 $Q_8$). $z \in H$가 모든 원소와 교환되는 것은 정확히 $\varphi(z)$가 $G$의 모든 원소와 교환될 때이므로($\varphi$는 전사인 준동형이고 단사입니다) $\varphi(Z(H)) = Z(G)$이고, [[group-isomorphism|군의 동형]]의 (3)의 (iv)에 의해 $|Z(G)| = |Z(H)|$입니다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)에 의해 $Z(D_4) = \{e, r^2\}$이고 [[quaternion-group|사원수군]]의 (5)에 의해 $Z(Q_8) = \{e, a^2\}$이므로 어느 쪽이든 $2$개입니다.
:::
