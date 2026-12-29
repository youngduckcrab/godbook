---
title: 여부분군과 내부 반직곱
title_en: Complements and Internal Semidirect Products
aliases: [여부분군, 내부 반직곱, complement, internal semidirect product, recognition theorem for semidirect products]
kind: theorem
field: group-theory
msc: ["20E22"]
level: undergrad
summary: 군 G 의 정규부분군 N 과, N 과 항등원에서만 만나고 N 과의 곱이 G 전체인 부분군 H 가 있으면 G 는 N 과 H 의 반직곱과 동형이다. 이런 H 를 N 의 여부분군이라 한다. 여부분군은 몫군 G/N 과 동형이고, 유한군에서는 원소의 개수로 알아볼 수 있으며, N 을 품는 부분군으로 자르거나 N 에 든 정규부분군으로 나누어도 여부분군이 남는다.
requires: [group, subgroup, normal-subgroup, semidirect-product, product-of-subsets-of-a-group, automorphism-group-of-a-group, centralizer-of-a-subgroup, group-action-examples, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, quotient-group, canonical-homomorphism, internal-direct-product, product-formula-for-subgroups, lagrange-theorem, greatest-common-divisor, subgroups-of-finite-cyclic-group, external-direct-product, symmetric-group, alternating-group, cycle-permutation, number-groups, centralizer-and-normalizer]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Internal Semidirect Products (subsec-internal-sdps), Theorem 'Recognition Theorem for Internal Semidirect Products' (thm-sdp-recognition), Definition 'Internal Semidirect Products' (def-spd-internal), source/main.ptx:9398–9469; Sₙ 과 Aₙ 의 두 예, 9479–9489, 9497–9527"
    checked: original
    note: "(1)의 (i)이 출처의 판정 정리이고, 출처의 정규부분군 H, 부분군 K 가 이 항목의 N, H 이다. 출처는 이때 G 를 internal semi-direct product 라 부른다. 예시 'S₃에서 A₃의 여부분군'의 두 부분군 (1 2), (1 3)은 출처가 Sₙ 과 Aₙ 에서 드는 두 부분군과 같은 꼴이다."
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (p.156)"
    checked: original
    note: "출처는 H ∩ N = {id} 이고 HN = G 일 때 G 를 N 과 H 의 반직곱이라 부르고(내부 반직곱의 정의), (a)에서 S₃ 이 A₃ 과 {(1), (1 2)}의 반직곱임을 보이게 한다."
  - ref: vendramin-blurbs
    loc: "schur_zassenhaus.tex:24–34 (여부분군이 있는지의 물음과 원소가 넷인 순환군의 예), 129–143 (데데킨트의 보조정리), 353–357 (여부분군의 정의), 572–574 (부분군에서의 여부분군), 581–595 (몫군에서의 여부분군)"
    checked: original
    note: "출처는 'admits a complement' 라고 하고 353–357줄에서 정의한다. 정의가 정규부분군이 아닌 부분군에도 적용되는 꼴이다. 반례 '여부분군이 없는 정규부분군'은 출처의 첫머리 예와 같다. (8)의 (ii)는 출처의 581–595줄에서 원소의 개수가 서로소라는 가정으로 보이는 것과 같은 결론이고, 이 항목은 나누는 정규부분군이 N 에 들어 있다고 가정한다. 출처의 572–574줄은 (8)의 (i)과 짝이 되는 경우로, 여부분군을 품는 부분군 U 에서 그것이 N 과 U 의 교집합의 여부분군임을 데데킨트의 보조정리로 보인다. 129–143줄의 보조정리가 (7)이고, 증명도 같은 계산이다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/SemidirectProduct.lean:232–242 (monoidHomSubgroup, mulEquivSubgroup)"
    checked: original
    note: "출처의 mulEquivSubgroup 은 정규부분군 H 와 그 여부분군 K 에서, K 가 켤레로 H 에 작용하는 반직곱이 전체 군과 동형이라는 것이다. (1)의 (i)이 같은 내용이고, 출처의 H, K 가 이 항목의 N, H 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $N$이 $G$의 [[normal-subgroup|정규부분군]]이라 하자. 부분집합의 곱 $AB$는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이고, $\operatorname{Aut}(N)$과 $c_g(x) = gxg^{-1}$은 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. 반직곱 $N \rtimes_\alpha H$는 [[semidirect-product|반직곱]]의 것이다.

$G$의 [[subgroup|부분군]] $H$가 $G$에서 $N$의 **여부분군**(complement)인 것은 정확히
$$N \cap H = \{e\}, \qquad NH = G$$
일 때이다. $H$는 $G$의 정규부분군이 아니어도 된다. $H$가 $N$의 여부분군이면 $G$를 $N$과 $H$의 **내부 반직곱**(internal semidirect product)이라 한다. (여부분군은 내적공간의 직교 여공간과 이름이 닮았을 뿐 다른 개념이고, $N$으로 하나로 정해지지 않는다.)

다음이 성립한다. (7)을 뺀 나머지에서 $H$는 $G$의 부분군이다.

1. (반직곱과의 관계)
   - (i) $h \in H$마다 $c_h$를 $N$으로 제한한 $c_h|_N : N \to N$은 $\operatorname{Aut}(N)$의 원소이고, $\alpha(h) = c_h|_N$으로 정한 $\alpha : H \to \operatorname{Aut}(N)$은 [[group-homomorphism|준동형]]이다. 함수 $\theta : N \rtimes_\alpha H \to G$, $\theta(n, h) = nh$는 준동형이고, $\theta$가 단사인 것은 정확히 $N \cap H = \{e\}$일 때, 전사인 것은 정확히 $NH = G$일 때이다. 따라서 $\theta$가 [[group-isomorphism|동형사상]]인 것은 정확히 $H$가 $N$의 여부분군일 때이고, 그때 $G \cong N \rtimes_\alpha H$이다.
   - (ii) $N_1$, $H_1$이 군이고 $e_1$, $e_1'$이 각각 그 항등원이며 $\beta : H_1 \to \operatorname{Aut}(N_1)$이 준동형이면, $\{e_1\} \times H_1$은 $N_1 \rtimes_\beta H_1$에서 $N_1 \times \{e_1'\}$의 여부분군이다.
2. (표현의 유일성) $H$가 $N$의 여부분군인 것은 정확히 모든 $g \in G$에 대하여 $g = nh$인 $n \in N$과 $h \in H$의 쌍 $(n, h)$가 정확히 하나 있을 때이다.
3. (몫군) $H$가 $N$의 여부분군인 것은 정확히 각 $h \in H$에 $hN$을 대응시키는 함수 $H \to G/N$이 동형사상일 때이다. 따라서 $N$의 여부분군은 모두 $G/N$과 동형이고, 서로 동형이다.
4. (유한군의 판정) $G$가 유한군이라 하자.
   - (i) $H$가 $N$의 여부분군이면 $|G| = |N| \cdot |H|$이고 $|H| = [G : N]$이다. 거꾸로 $|N| \cdot |H| = |G|$이고, $N \cap H = \{e\}$와 $NH = G$ 가운데 어느 하나라도 성립하면 $H$는 $N$의 여부분군이다.
   - (ii) $\gcd(|N|, |H|) = 1$이고 $|N| \cdot |H| = |G|$이면 $H$는 $N$의 여부분군이다. 따라서 $\gcd(|N|, [G : N]) = 1$이면, $N$의 여부분군은 정확히 원소가 $[G : N]$개인 $G$의 부분군이다.
5. (여부분군도 정규인 경우) $H$가 $N$의 여부분군이면 다음 세 조건은 서로 동치이다: $H$는 $G$의 정규부분군이다; $G$는 $N$과 $H$의 [[internal-direct-product|내부 직곱]]이다; (1)의 $\alpha$는 자명한 준동형이다.
6. (켤레) $H$가 $N$의 여부분군이고 $g \in G$이면 $gHg^{-1}$도 $N$의 여부분군이다. 또 $g = nh$($n \in N$, $h \in H$)이면 $gHg^{-1} = nHn^{-1}$이다.
7. (데데킨트 등식) $A$, $B$, $C$가 $G$의 부분군이고 $A \subseteq C$이면
   $$A(B \cap C) = AB \cap C$$
   이다. 이 등식은 $AB$가 부분군이 아니어도 성립한다.
8. (부분군과 몫군에서의 여부분군) $H$가 $N$의 여부분군이라 하자.
   - (i) $L$이 $G$의 부분군이고 $N \subseteq L$이면 $L = N(L \cap H)$이고, $L \cap H$는 군 $L$에서 $N$의 여부분군이다.
   - (ii) $M$이 $G$의 정규부분군이고 $M \subseteq N$이라 하자. $\pi : G \to G/M$이 [[canonical-homomorphism|표준 준동형]]이면, $\pi(N)$은 $G/M$의 정규부분군이고 $\pi(H)$는 $G/M$에서 $\pi(N)$의 여부분군이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $N$ be a normal subgroup of $G$. Products $AB$ of subsets, $\operatorname{Aut}(N)$, $c_g(x) = gxg^{-1}$ and $N \rtimes_\alpha H$ are as in the corresponding entries.

A subgroup $H$ of $G$ is a **complement** of $N$ in $G$ if $N \cap H = \{e\}$ and $NH = G$. The subgroup $H$ need not be normal. If $H$ is a complement of $N$, then $G$ is called the **internal semidirect product** of $N$ and $H$. (A complement is unrelated to an orthogonal complement, and it is not determined by $N$.)

The following hold, where $H$ is a subgroup of $G$ except in (7).

1. (Relation to semidirect products)
   - (i) For $h \in H$ the restriction $c_h|_N$ belongs to $\operatorname{Aut}(N)$, and $\alpha(h) = c_h|_N$ defines a homomorphism $\alpha : H \to \operatorname{Aut}(N)$. The map $\theta : N \rtimes_\alpha H \to G$, $\theta(n, h) = nh$, is a homomorphism; it is injective if and only if $N \cap H = \{e\}$, and surjective if and only if $NH = G$. Hence $\theta$ is an isomorphism if and only if $H$ is a complement of $N$, and then $G \cong N \rtimes_\alpha H$.
   - (ii) If $N_1$, $H_1$ are groups with identities $e_1$, $e_1'$ and $\beta : H_1 \to \operatorname{Aut}(N_1)$ is a homomorphism, then $\{e_1\} \times H_1$ is a complement of $N_1 \times \{e_1'\}$ in $N_1 \rtimes_\beta H_1$.
2. (Uniqueness of expression) $H$ is a complement of $N$ if and only if for every $g \in G$ there is exactly one pair $(n, h)$ with $n \in N$, $h \in H$ and $g = nh$.
3. (Quotient) $H$ is a complement of $N$ if and only if the map $H \to G/N$ sending $h$ to $hN$ is an isomorphism. Hence all complements of $N$ are isomorphic to $G/N$ and to one another.
4. (Finite groups) Let $G$ be finite.
   - (i) If $H$ is a complement of $N$, then $|G| = |N| \cdot |H|$ and $|H| = [G : N]$. Conversely, if $|N| \cdot |H| = |G|$ and at least one of $N \cap H = \{e\}$ and $NH = G$ holds, then $H$ is a complement of $N$.
   - (ii) If $\gcd(|N|, |H|) = 1$ and $|N| \cdot |H| = |G|$, then $H$ is a complement of $N$. Hence if $\gcd(|N|, [G : N]) = 1$, the complements of $N$ are exactly the subgroups of $G$ with $[G : N]$ elements.
5. (When the complement is normal too) If $H$ is a complement of $N$, the following are equivalent: $H$ is a normal subgroup of $G$; $G$ is the internal direct product of $N$ and $H$; the homomorphism $\alpha$ in (1) is trivial.
6. (Conjugates) If $H$ is a complement of $N$ and $g \in G$, then $gHg^{-1}$ is a complement of $N$. If $g = nh$ with $n \in N$, $h \in H$, then $gHg^{-1} = nHn^{-1}$.
7. (Dedekind's identity) If $A$, $B$, $C$ are subgroups of $G$ and $A \subseteq C$, then $A(B \cap C) = AB \cap C$. This holds even when $AB$ is not a subgroup.
8. (Complements in subgroups and quotients) Let $H$ be a complement of $N$.
   - (i) If $L$ is a subgroup of $G$ with $N \subseteq L$, then $L = N(L \cap H)$ and $L \cap H$ is a complement of $N$ in the group $L$.
   - (ii) Let $M$ be a normal subgroup of $G$ with $M \subseteq N$, and let $\pi : G \to G/M$ be the canonical homomorphism. Then $\pi(N)$ is a normal subgroup of $G/M$ and $\pi(H)$ is a complement of $\pi(N)$ in $G/M$.
:::

## 직관

반직곱은 두 군을 밖에서 붙여 만든 군이었습니다. 이 항목은 거꾸로 이미 있는 군 $G$를 두 조각으로 나눕니다. $NH = G$는 두 조각이면 충분하다는 뜻이고, $N \cap H = \{e\}$는 두 조각이 겹치지 않는다는 뜻입니다. 이 둘이 맞으면 $G$의 원소를 $nh$로 쓰는 방법이 하나뿐이어서 $G$를 순서쌍의 집합처럼 다룰 수 있습니다. 그때 곱셈은 $H$가 켤레로 $N$을 어떻게 움직이는지만 알면 정해집니다.

$H$를 몫군 $G/N$의 사본으로 볼 수도 있습니다. 잉여류 $gN$마다 $H$의 원소가 정확히 하나씩 들어 있고, 그 대표들이 곱에 대해 닫혀 있습니다. 유한군이면 잉여류마다 대표를 하나씩 뽑을 수는 있지만, 그 대표들이 부분군을 이루게 뽑는 것은 못 할 수도 있습니다. 여부분군이 없는 정규부분군이 있는 것은 이 때문입니다.

$N$이 정규부분군이라는 가정은 $c_h$가 $N$을 $N$으로 옮기는 데 쓰입니다. $H$에는 그런 가정이 없습니다. $H$까지 정규이면 두 조각의 원소가 서로 교환하고 직곱으로 돌아갑니다. (8)은 여부분군이 $N$을 품는 부분군으로 내려가거나 $N$ 안의 정규부분군으로 나눈 몫군으로 올라가도 없어지지 않는다는 것이고, 원소의 개수에 대한 귀납에서 쓰입니다.

## 증명

:::idea
(1)은 반직곱에서 나가는 준동형의 판정을 두 포함 함수에 쓴 것이다. (2)와 (3)은 $N \cap H = \{e\}$와 $NH = G$를 각각 단사와 전사로 읽는다. (4)는 $|NH| \cdot |N \cap H| = |N| \cdot |H|$에서, (8)의 (i)은 데데킨트 등식에서 나온다.
:::

:::hint
(1)에서 $f : N \to G$와 $g : H \to G$를 포함 함수로 두고 [[semidirect-product|반직곱]]의 (7)을 쓰십시오.
:::

:::hint
(3)의 함수의 핵은 $H \cap N$이고, 상이 $G/N$ 전체인 것은 모든 $g$가 어떤 $hN$에 속하는 것입니다.
:::

:::hint
(8)의 (i)에서는 $A = N$, $B = H$, $C = L$로 두십시오.
:::

:::proof
**(1)** *(i).* $N$은 $G$의 정규부분군이므로 $N_G(N) = G$이고([[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (4)), [[centralizer-of-a-subgroup|부분군의 중심화 부분군과 N/C 정리]]의 (2)에 의해 각 $g \in G$에 $c_g|_N$을 대응시키는 함수 $G \to \operatorname{Aut}(N)$은 준동형이다. $\alpha$는 이것을 $H$로 제한한 것이므로 준동형이다(군 준동형의 (5)). 포함 함수 $f : N \to G$와 $g : H \to G$는 준동형이고, 모든 $n \in N$, $h \in H$에서 $g(h)f(n)g(h)^{-1} = hnh^{-1} = f(\alpha(h)(n))$이다. 반직곱의 (7)의 (i)에 의해 $\theta$는 준동형이다. 그 (ii)에 의해 상은 $NH$이고, $f$와 $g$는 단사이므로 $\theta$가 단사인 것은 정확히 $N \cap H = \{e\}$일 때이다.

*(ii).* 반직곱의 (2)에 의해 $N_1 \times \{e_1'\}$은 정규부분군이고 $\{e_1\} \times H_1$은 부분군이다. 두 집합의 교집합의 원소는 $(e_1, e_1')$뿐이고, 모든 원소는 $(n, h) = (n, e_1')(e_1, h)$이다.

**(2)** $\theta(n, h) = nh$이므로, 모든 $g$에 대하여 쌍이 정확히 하나 있다는 것은 $\theta$가 전단사라는 것이다. (1)의 (i)에 의해 이것은 $H$가 $N$의 여부분군이라는 것과 같다.

**(3)** $\pi_N : G \to G/N$을 표준 준동형이라 하면 문제의 함수는 $\pi_N|_H : H \to G/N$이고 준동형이다. 핵은 $H \cap N$이므로([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (9)) 단사인 것은 정확히 $N \cap H = \{e\}$일 때이다. 전사인 것은 정확히 모든 $g \in G$에 대하여 $gN = hN$인 $h \in H$가 있을 때, 곧 모든 $g$가 $HN$에 속할 때이다. $N$은 정규부분군이므로 $HN = NH$이다(부분집합의 곱의 (6)). 따라서 전사인 것은 정확히 $NH = G$일 때이다. 나머지는 [[group-isomorphism|군의 동형]]의 (2)에서 나온다.

**(4)** *(i).* [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|NH| \cdot |N \cap H| = |N| \cdot |H|$이다. $H$가 여부분군이면 $|G| = |N| \cdot |H|$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H| = [G : N]$이다. 거꾸로 $|N| \cdot |H| = |G|$라 하자. $N \cap H = \{e\}$이면 $|NH| = |G|$이므로 $NH = G$이다. $NH = G$이면 $|G| \cdot |N \cap H| = |G|$이므로 $|N \cap H| = 1$이고 $N \cap H = \{e\}$이다.

*(ii).* $N \cap H$는 $N$과 $H$의 부분군이므로 라그랑주 정리의 (1)에 의해 $|N \cap H|$는 $|N|$과 $|H|$를 모두 나눈다. 따라서 $|N \cap H| = 1$이고 (i)에 의해 $H$는 여부분군이다. $\gcd(|N|, [G : N]) = 1$이라 하자. 여부분군의 원소의 개수는 (i)에 의해 $[G : N]$이다. 거꾸로 부분군 $H$의 원소가 $[G : N]$개이면 $|N| \cdot |H| = |G|$이고 $\gcd(|N|, |H|) = 1$이므로 $H$는 여부분군이다.

**(5)** 내부 직곱의 (4)에 의해, $N$이 정규부분군이고 $N \cap H = \{e\}$, $NH = G$일 때 $H$가 정규부분군이라는 것은 $G$가 $N$과 $H$의 내부 직곱이라는 것과 같다. 또 (1)의 $\theta$는 동형사상이고 $\theta(\{e\} \times H) = H$이므로, $H$가 $G$의 정규부분군인 것은 정확히 $\{e\} \times H$가 $N \rtimes_\alpha H$의 정규부분군일 때이다. 반직곱의 (5)에 의해 이것은 $\alpha$가 자명하다는 것과 같다.

**(6)** $c_g$는 $G$의 자기동형이고 $c_g(N) = N$, $c_g(H) = gHg^{-1}$이다. 따라서 $gHg^{-1}$은 부분군이고 $N \cap gHg^{-1} = c_g(N \cap H) = \{e\}$, $N(gHg^{-1}) = c_g(NH) = G$이다. $g = nh$이면 $hHh^{-1} = H$이므로 $gHg^{-1} = n(hHh^{-1})n^{-1} = nHn^{-1}$이다.

**(7)** $x \in A(B \cap C)$이면 $x = ab$이고 $a \in A$, $b \in B \cap C$이다. $x \in AB$이고, $a \in A \subseteq C$와 $b \in C$에서 $x \in C$이다. 거꾸로 $x \in AB \cap C$이면 $x = ab$인 $a \in A$, $b \in B$가 있다. $a \in C$이므로 $b = a^{-1}x \in C$이다. 따라서 $b \in B \cap C$이고 $x \in A(B \cap C)$이다.

**(8)** *(i).* (7)을 $A = N$, $B = H$, $C = L$로 쓰면 $N(H \cap L) = NH \cap L = G \cap L = L$이다. $N$은 군 $L$의 정규부분군이고 $L \cap H$는 $L$의 부분군이며 $N \cap (L \cap H) \subseteq N \cap H = \{e\}$이다.

*(ii).* $\pi$는 전사이므로 $G/M$의 모든 원소는 $\pi(g)$ 꼴이다. $n \in N$이면 $\pi(g)\pi(n)\pi(g)^{-1} = \pi(gng^{-1}) \in \pi(N)$이므로 부분군 $\pi(N)$은 정규부분군이다. $\pi(N)\pi(H) = \pi(NH) = G/M$이다. $\pi(n) = \pi(h)$($n \in N$, $h \in H$)이면 $n^{-1}h \in M \subseteq N$이므로 $h \in N$이고, $h \in N \cap H = \{e\}$이다. 따라서 $\pi(N) \cap \pi(H)$의 원소는 $G/M$의 항등원뿐이다.
:::

## 예시와 반례

:::example[S₃에서 A₃의 여부분군]
$S_3$에서 $N = A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$는 정규부분군이고 $[S_3 : A_3] = 2$입니다. $\gcd(3, 2) = 1$이므로 (4)의 (ii)에 의해 여부분군은 원소가 $2$개인 부분군 전부입니다. 곧
$$
\begin{gathered}
\{i, (1\ 2)\}, \quad \{i, (1\ 3)\}, \\
\{i, (2\ 3)\}
\end{gathered}
$$
의 셋입니다. $\sigma = (1\ 2\ 3)$이면 $\sigma(1\ 2)\sigma^{-1} = (2\ 3)$이고 $\sigma(2\ 3)\sigma^{-1} = (1\ 3)$이므로 셋은 서로 켤레입니다. 세 부분군은 어느 것도 $S_3$의 정규부분군이 아닙니다.
:::

:::counterexample[여부분군이 없는 정규부분군]
$G = \mathbb{Z}_4$, $N = \{[0], [2]\}$로 둡니다. 여부분군 $H$가 있다면 (4)의 (i)에 의해 원소가 $2$개입니다. 그런데 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 원소가 $2$개인 부분군은 $N$ 하나뿐이고 $N \cap N \ne \{[0]\}$입니다. 따라서 $N$의 여부분군은 없습니다.
:::

:::counterexample[켤레가 아닌 두 여부분군]
$G = \mathbb{Z}_2 \times \mathbb{Z}_2$, $N = \mathbb{Z}_2 \times \{[0]\}$으로 둡니다. $\{[0]\} \times \mathbb{Z}_2$와 $\{([0], [0]), ([1], [1])\}$은 모두 $N$의 여부분군입니다. $G$는 아벨군이어서 부분군의 켤레는 자기 자신뿐이므로 두 여부분군은 켤레가 아닙니다. (3)대로 둘은 동형입니다.
:::

## 확인 질문

:::check[$N = \{e\}$이거나 $N = G$이면 $N$의 여부분군은 무엇인가?]
$N = \{e\}$이면 $NH = H$이므로 여부분군은 $G$뿐입니다. $N = G$이면 $N \cap H = H$이므로 여부분군은 $\{e\}$뿐입니다. 두 경우에 (1)의 동형은 $\{e\} \rtimes_\alpha G \cong G$와 $G \rtimes_\alpha \{e\} \cong G$입니다.
:::

:::check[$H$가 $N$의 여부분군이고 $L$이 $N$을 품지 않는 부분군이면 $L = (L \cap N)(L \cap H)$인가?]
그렇지 않을 수 있습니다. 위의 둘째 반례에서 $G = \mathbb{Z}_2 \times \mathbb{Z}_2$, $H = \{[0]\} \times \mathbb{Z}_2$이고 $L = \{([0], [0]), ([1], [1])\}$이면 $L \cap N$과 $L \cap H$는 모두 항등원만의 집합이고 그 곱은 $L$이 아닙니다. (8)의 (i)에서 데데킨트 등식을 쓸 때 $N \subseteq L$이라는 가정이 필요합니다.
:::
