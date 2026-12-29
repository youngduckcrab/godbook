---
title: 홀 부분군이 있으면 가해군이다
title_en: Hall's Characterization of Finite Solvable Groups
aliases: [홀의 역정리, 빌란트의 가해성 정리, 홀의 가해성 판정, Wielandt's solvability theorem, converse of Hall's theorem, p-complement, solvability criterion]
kind: theorem
field: group-theory
msc: ["20D10", "20D20"]
level: undergrad
summary: 유한군에 지표가 둘씩 서로소인 가해 부분군이 셋 있으면 그 군은 가해군이다. 이것과 번사이드 정리에서 홀의 정리의 역이 나온다. 유한군의 원소의 개수를 나누는 소수마다, 원소의 개수에서 그 소수를 모두 떼어 낸 수만큼의 원소를 갖는 부분군이 있으면 그 군은 가해군이다. 따라서 유한군이 가해군인 것은 이런 부분군이 있는 것과 같다.
requires: [prime-number, divisibility, strong-induction, greatest-common-divisor, prime-factorization-exists, prime-power-divisors, group, number-groups, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, lagrange-theorem, symmetric-group, alternating-group, cycle-permutation, cyclic-subgroup, external-direct-product, group-action-examples, product-of-subsets-of-a-group, product-formula-for-subgroups, subgroups-of-a-quotient-group, solvable-group, solvable-subgroups-and-images, solvable-group-examples, symmetric-group-is-not-solvable, burnside-paqb-theorem, core-of-a-subgroup, minimal-normal-subgroup, hall-subgroup, hall-theorem]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "Hall's theorems on solvable groups 의 Wielandt's solvability theorem 절, Theorem [Wielandt's solvability theorem](theorem:Wielandt:solvable), hall.tex:110–148; Hall's theorem 절, Definition, Example, Theorem [Hall](theorem:Hall:solvable), hall.tex:152–194; 초록, hall.tex:18–23; Introduction 절, hall.tex:29–36; Example, hall.tex:267–270"
    checked: original
    note: "(1)은 출처의 빌란트 정리(110–117), (2)는 출처의 홀의 정리(164–169)이다. 출처는 (2)의 부분군을 'p-complement' 라 부르고(152–157), S₃ 의 두 부분군을 예로 든다(159–162). (1)의 증명은 출처와 같은 뼈대이지만, 출처는 실로우 부분군이 켤레라는 것으로 둘째 부분군을 M 을 품는 켤레로 바꾸고 M 의 정규닫힘으로 나누며, 이 항목은 지표의 등식으로 M 이 둘째 부분군에 이미 들어 있음을 보이고 그 부분군에 들어 있는 가장 큰 정규부분군으로 나눈다. (2)는 출처가 소인수의 개수에 대한 귀납으로, 이 항목이 원소의 개수에 대한 귀납으로 적은 것 말고는 같은 길이다. 머리말은 홀이 1928년의 존재와 켤레 정리에 이어 'Nine years later' 에 (2)를 증명했다고 적는다(32–36). 초록은 유한군이 가해군인 것과 모든 소인수에서 'p-complement' 를 갖는 것이 동치라고 적고, 이것이 (3)의 (i)과 (iii)이다. 머리말의 첫 예(29–31)는 Alt₅ 와 15 이고, 267–270 은 Alt₅ 에 Alt₄ 와 동형인 홀 부분군이 있다는 것이다. 반례 '두 부분군으로는 모자란 $A_5$'와 '소인수 하나에서만 부분군이 있는 $A_5$'가 같은 군에서 이 두 사실을 쓴다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Example 15.9 (p.184)"
    checked: original
    note: "A₅ 의 실로우 부분군의 원소가 3, 4, 5개라는 것이다. 확인 질문 '유한군 $G$의 원소의 개수를 나누는 소수마다 실로우 부분군이 있다는 것에서 (3)의 (ii)가 나오는가?'가 이 세 실로우 부분군을 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이라 하자. 가해군은 [[solvable-group|가해군]], 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], 서로소는 [[greatest-common-divisor|최대공약수]]의 것이다. $G$의 [[subgroup|부분군]]이 가해군이라는 것은 그것을 군으로 볼 때의 말이다.

$p$가 $|G|$를 나누는 [[prime-number|소수]]이면 $|G| = p^r m$, $p \nmid m$인 자연수 $r$, $m$이 정확히 한 쌍 있다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)). 원소가 $m$개인 부분군은 지표가 $p^r$이고, $\gcd(m, p^r) = 1$이므로 $G$의 [[hall-subgroup|홀 부분군]]이다.

1. (지표가 서로소인 세 부분군) $H_1$, $H_2$, $H_3$이 $G$의 부분군이고 모두 가해군이며
   $$[G : H_1], \quad [G : H_2], \quad [G : H_3]$$
   가운데 어느 둘도 서로소이면 $G$는 가해군이다.
2. (홀의 정리의 역) $|G|$를 나누는 모든 소수 $p$에 대하여, 위의 $m$만큼 원소를 갖는 $G$의 부분군이 있으면 $G$는 가해군이다.
3. (판정) 다음 세 조건은 서로 동치이다.
   - (i) $G$는 가해군이다.
   - (ii) $|G| = ab$이고 $\gcd(a, b) = 1$인 모든 자연수 $a$, $b$에 대하여, 원소가 $a$개인 $G$의 부분군이 있다.
   - (iii) $G$는 (2)의 가정을 만족한다.
:::

:::english
Let $G$ be a finite group. Solvable groups, the index $[G : H]$ and coprime integers are those of the corresponding entries. A subgroup of $G$ is called solvable if it is solvable as a group.

If $p$ is a prime dividing $|G|$, then there is exactly one pair of natural numbers $r$, $m$ with $|G| = p^r m$ and $p \nmid m$. A subgroup with $m$ elements has index $p^r$, and it is a Hall subgroup of $G$ because $\gcd(m, p^r) = 1$.

1. (Three subgroups of coprime indices) If $H_1$, $H_2$, $H_3$ are subgroups of $G$, all of them are solvable, and any two of $[G : H_1]$, $[G : H_2]$, $[G : H_3]$ are coprime, then $G$ is solvable.
2. (Converse of Hall's theorem) If for every prime $p$ dividing $|G|$ there is a subgroup of $G$ with $m$ elements, where $m$ is as above, then $G$ is solvable.
3. (Characterization) The following three conditions are equivalent.
   - (i) $G$ is solvable.
   - (ii) For all natural numbers $a$, $b$ with $|G| = ab$ and $\gcd(a, b) = 1$ there is a subgroup of $G$ with $a$ elements.
   - (iii) $G$ satisfies the assumption of (2).
:::

## 직관

유한군에는 원소의 개수의 소인수마다 실로우 부분군이 있습니다. 반대쪽, 곧 소수 $p$ 하나를 원소의 개수에서 모두 떼어 낸 나머지만큼의 부분군은 언제나 있지는 않습니다. $A_5$에는 원소가 $20$개인 부분군도 $15$개인 부분군도 없습니다. 이 정리는 이런 부분군이 소인수마다 있는 유한군이 바로 가해군이라고 말합니다. 군의 짜임새를 묻는 말이 어떤 크기의 부분군이 있는지를 묻는 말로 바뀝니다.

(2)를 증명할 때 소인수가 둘 이하이면 번사이드 정리가 답을 줍니다. 셋 이상이면 세 소수 $p_1$, $p_2$, $p_3$을 하나씩 떼어 낸 부분군 $H_1$, $H_2$, $H_3$이 있습니다. 각각은 $G$보다 작고 같은 가정을 물려받으므로 귀납법으로 가해군입니다. 그래서 남는 일은 지표가 서로소인 가해 부분군 셋에서 군 전체가 가해군임을 끌어내는 (1)입니다.

(1)에서 셋이 필요한 까닭은 이렇습니다. $H_1$의 극소 정규부분군 $M$은 원소의 개수가 한 소수 $p$의 거듭제곱입니다. 남은 두 부분군의 지표는 서로소이므로 $p$가 둘을 함께 나눌 수 없습니다. $p$가 나누지 않는 쪽을 고르면 그 부분군이 $M$을 품고, 나아가 $M$의 켤레를 모두 품습니다. 그래서 나눌 정규부분군이 생깁니다. 부분군이 둘뿐이면 이 선택을 할 수 없고, 실제로 $A_5$가 반례입니다.

## 증명

:::idea
(1)은 $|G|$에 대한 강한 귀납법이다. $H_1$의 극소 정규부분군 $M$이 $H_2$나 $H_3$에 들어 있고, 그 켤레도 모두 거기에 들어 있음을 보인다. 그러면 그 부분군에 들어 있는 가장 큰 정규부분군 $N$은 $\{e\}$가 아니고 가해군이며, $G/N$에는 귀납 가정을 쓴다. (2)는 번사이드 정리와 (1)에서 나온다.
:::

:::hint
(1)에서 $|M| = p^k$이고 $p \nmid [G : H_2]$라 하십시오. $D = H_1 \cap H_2$에 대하여 $[MD : D]$는 $p$의 거듭제곱이면서 $[H_1 : D] = [G : H_2]$의 약수입니다.
:::

:::hint
(2)에서 $H_1$이 소수 $p_1$을 떼어 낸 부분군이고 $q$가 $|H_1|$을 나누는 소수이면, $q$를 떼어 낸 $G$의 부분군 $Q$와 $H_1$의 교집합을 보십시오.
:::

:::proof
$e$를 $G$의 항등원이라 하자. 두 군의 원소의 개수나 지표에서, 서로소인 두 수의 양의 약수는 서로소라는 것을 쓴다. 약수의 공약수는 본래 수의 공약수이기 때문이다.

**(1)** $|G|$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $|G| = 1$이면 [[solvable-group|가해군]]의 (2)에 의해 $G$는 가해군이다. $|G| \ge 2$이고 원소의 개수가 $|G|$보다 작은 유한군에서 (1)이 성립한다고 하자.

*$H_1 = \{e\}$인 경우.* $[G : H_1] = |G|$이고 $[G : H_2]$는 $|G|$를 나눈다. 두 지표가 서로소이므로 $[G : H_2] = 1$이고 $G = H_2$는 가해군이다.

*$H_1 \ne \{e\}$인 경우.* [[minimal-normal-subgroup|극소 정규부분군]]의 (1)과 (2)를 유한 가해군 $H_1$에 쓰면, $H_1$의 극소 정규부분군 $M$이 있고 $|M| = p^k$인 소수 $p$와 자연수 $k$가 있다. $[G : H_2]$와 $[G : H_3]$은 서로소이므로 $p$는 둘 가운데 적어도 하나를 나누지 않는다. $H_2$와 $H_3$의 역할은 같으므로 $p \nmid [G : H_2]$라 하자. $D = H_1 \cap H_2$라 하면 [[hall-subgroup|지표가 서로소인 부분군과 홀 부분군]]의 (1)에 의해
$$G = H_2H_1, \qquad [H_1 : D] = [G : H_2]$$
이다.

$M \subseteq H_2$이다. $M$은 군 $H_1$의 [[normal-subgroup|정규부분군]]이므로 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $MD$는 $H_1$의 부분군이고 $D \subseteq MD$이다. 라그랑주 정리의 (3)에 의해 $[MD : D]$는 $[H_1 : D] = [G : H_2]$를 나누므로 $p \nmid [MD : D]$이다. 한편 [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|MD| \cdot |M \cap D| = |M| \cdot |D|$이므로 $[MD : D] = [M : M \cap D]$이고, 이 수는 $|M| = p^k$의 약수여서 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $p$의 거듭제곱이다. 따라서 $[MD : D] = 1$이고 $M \subseteq MD = D \subseteq H_2$이다.

모든 $x \in G$에서 $xMx^{-1} \subseteq H_2$이다. $G = H_2H_1$이므로 $x = uv$인 $u \in H_2$와 $v \in H_1$이 있고, $M$은 $H_1$의 정규부분군이므로
$$\begin{aligned} xMx^{-1} &= u(vMv^{-1})u^{-1} \\ &= uMu^{-1} \subseteq H_2 \end{aligned}$$
이다. 따라서 모든 $g \in G$에서 $M \subseteq gH_2g^{-1}$이다($x = g^{-1}$로 놓는다). $N = \bigcap_{g \in G} gH_2g^{-1}$로 두면 $M \subseteq N$이므로 $N \ne \{e\}$이고, [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (1)에 의해 $N$은 $G$의 정규부분군이고 $N \subseteq H_2$이다. [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (1)에 의해 $N$은 가해군이다.

$\pi : G \to G/N$을 [[canonical-homomorphism|표준 준동형]]이라 하자. $i = 1, 2, 3$에서 $\pi(H_i)$는 가해군의 부분군과 준동형상의 (3)에 의해 가해군이다. $\pi(H_i) = \pi(H_iN)$이고 $H_iN$은 $N$을 품는 $G$의 부분군이므로 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $|H_iN| = |\pi(H_i)| \cdot |N|$이다. 따라서
$$\begin{aligned} [G/N : \pi(H_i)] &= \frac{|G|}{|H_iN|} \\ &= [G : H_iN] \end{aligned}$$
이고, 이 수는 라그랑주 정리의 (3)에 의해 $[G : H_i]$를 나눈다. 그러므로 $\pi(H_1)$, $\pi(H_2)$, $\pi(H_3)$의 지표는 어느 둘도 서로소이다. $|G/N| < |G|$이므로 귀납 가정에 의해 $G/N$은 가해군이다. $N$과 $G/N$이 가해군이므로 가해군의 부분군과 준동형상의 (5)에 의해 $G$는 가해군이다.

**(2)** $|G|$에 대한 강한 귀납법을 쓴다. $|G| = 1$이면 가해군이다. $|G| \ge 2$이고 원소의 개수가 $|G|$보다 작은 유한군에서 (2)가 성립한다고 하자.

*$|G|$를 나누는 서로 다른 소수가 셋 있지 않은 경우.* [[prime-factorization-exists|소인수분해의 존재]]에 의해 $|G|$를 나누는 소수가 있으므로, $|G|$를 나누는 모든 소수가 $p$이거나 $q$인 소수 $p$, $q$가 있다($p = q$여도 된다). [[burnside-paqb-theorem|번사이드의 p^a q^b 정리]]의 (1)과 (2)에 의해 $G$는 가해군이다.

*$|G|$를 나누는 서로 다른 소수 $p_1$, $p_2$, $p_3$이 있는 경우.* $j = 1, 2, 3$에서 가정이 주는 부분군을 $H_j$라 하자. 곧 $[G : H_j]$는 $p_j$의 거듭제곱이고 $1$이 아니며 $p_j \nmid |H_j|$이다. $H_j$가 (2)의 가정을 만족함을 보인다. $q$가 $|H_j|$를 나누는 소수라 하자. $q \mid |G|$이고 $q \ne p_j$이다. 가정에 의해 $[G : Q] = q^s$이고 $q \nmid |Q|$인 $G$의 부분군 $Q$와 자연수 $s$가 있다. $[G : H_j]$와 $[G : Q]$는 서로 다른 소수의 거듭제곱이므로 서로소이고(소수의 거듭제곱과 그 약수의 (3), (4)), 지표가 서로소인 부분군과 홀 부분군의 (1)에 의해
$$[H_j : H_j \cap Q] = [G : Q] = q^s$$
이다. $|H_j \cap Q|$는 $|Q|$를 나누므로 $q \nmid |H_j \cap Q|$이다. 따라서 $|H_j| = q^s \cdot |H_j \cap Q|$이고 $H_j \cap Q$가 $H_j$에서 찾는 부분군이다.

$|H_j| < |G|$이므로 귀납 가정에 의해 $H_1$, $H_2$, $H_3$은 가해군이다. 이들의 지표는 서로 다른 소수의 거듭제곱이므로 어느 둘도 서로소이다. (1)에 의해 $G$는 가해군이다.

**(3)** (i)이면 [[hall-theorem|홀의 정리]]의 (1)에 의해 (ii)이다. (ii)가 성립하고 $p$가 $|G|$를 나누는 소수이면, $|G| = m \cdot p^r$이고 $\gcd(m, p^r) = 1$이므로 원소가 $m$개인 부분군이 있다. 곧 (iii)이다. (iii)이면 (2)에 의해 (i)이다.
:::

## 예시와 반례

:::example[원소가 $30$개인 군 $S_3 \times \mathbb{Z}_5$]
$30 = 2 \cdot 3 \cdot 5$입니다. (2)가 요구하는 부분군은 원소가 $15$, $10$, $6$개인 것이고, 차례로 다음과 같습니다.
$$\begin{gathered} A_3 \times \mathbb{Z}_5, \quad \{i, (1\ 2)\} \times \mathbb{Z}_5, \\ S_3 \times \{[0]\} \end{gathered}$$
지표는 $2$, $3$, $5$로 어느 둘도 서로소입니다. (2)에 의해 이 군은 가해군입니다.
:::

:::counterexample[두 부분군으로는 모자란 $A_5$]
[[alternating-group|교대군]] $A_5$는 원소가 $60$개입니다. $H_1 = \{\sigma \in A_5 : \sigma(5) = 5\}$의 원소는 $1$, $2$, $3$, $4$만 움직이는 짝치환이므로 $A_4$의 원소와 하나씩 짝지어져 $12$개이고, $H_2 = \langle (1\ 2\ 3\ 4\ 5) \rangle$는 원소가 $5$개입니다. $12 = 2^2 \cdot 3$이므로 번사이드 정리에 의해 $H_1$은 가해군이고, $H_2$는 순환군이므로 아벨군이고 가해군입니다([[solvable-group-examples|가해군의 예]]의 (1)). 지표는 $5$와 $12$로 서로소입니다. 그러나 [[symmetric-group-is-not-solvable|대칭군은 가해군이 아니다]]의 (3)에 의해 $A_5$는 가해군이 아닙니다. (1)에서 셋을 둘로 줄일 수 없습니다.
:::

:::counterexample[소인수 하나에서만 부분군이 있는 $A_5$]
$60 = 2^2 \cdot 3 \cdot 5$이므로 (2)의 가정은 원소가 $15$, $20$, $12$개인 부분군을 요구합니다. $A_5$에는 원소가 $12$개인 부분군이 있지만, [[hall-subgroup|지표가 서로소인 부분군과 홀 부분군]]의 (5)에 의해 원소가 $15$개인 부분군과 $20$개인 부분군은 없습니다. 한 소인수에서만 부분군이 있는 것으로는 가해군이라고 할 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 세 부분군이 가해군이라는 가정을 하나만 빼면 어떻게 되는가?]
거짓이 됩니다. $G = A_5$에서 위의 $H_1$, $H_2$와 $H_3 = A_5$를 잡으면 지표는 $5$, $12$, $1$로 어느 둘도 서로소이고, $H_1$과 $H_2$는 가해군이지만 $A_5$는 가해군이 아닙니다.
:::

:::check[$|G|$가 소수의 거듭제곱이면 (2)의 가정은 무엇을 말하는가?]
$|G| = p^r$($r \ge 1$)이면 $m = 1$이므로 원소가 $1$개인 부분군 $\{e\}$가 있다는 말이고, 이것은 언제나 참입니다. $G = \{e\}$이면 $|G|$를 나누는 소수가 없으므로 가정이 저절로 성립합니다. 두 경우 모두 (2)의 결론은 번사이드 정리가 이미 말하는 것입니다.
:::

:::check[유한군 $G$의 원소의 개수를 나누는 소수마다 실로우 부분군이 있다는 것에서 (3)의 (ii)가 나오는가?]
나오지 않습니다. 실로우 부분군은 $a$가 소수의 거듭제곱인 경우의 (ii)만 줍니다. $A_5$에는 실로우 $2$-, $3$-, $5$-부분군이 모두 있지만 $a = 15$, $b = 4$일 때 원소가 $a$개인 부분군이 없습니다.
:::
