---
title: 위수 pq인 아벨군이 아닌 군
title_en: Nonabelian Groups of Order pq
aliases: [위수 pq인 군의 분류, 원소가 21개인 군, 원소가 39개인 군, classification of groups of order pq, groups of order 21]
kind: theorem
field: group-theory
msc: ["20D20", "20E22"]
level: undergrad
summary: p 가 q 보다 작은 소수이고 q - 1 을 나누면, 원소가 pq 개인 군은 순환군과 아벨군이 아닌 군의 꼭 두 가지이다. 아벨군이 아닌 쪽은 원소가 q 개인 순환군과 p 개인 순환군의 반직곱이고, 작용을 정하는 정수를 달리 골라도 같은 군이 나온다. 이 군의 중심은 자명하고 원소가 p 개인 부분군은 q 개이다.
requires: [prime-number, group, subgroup, normal-subgroup, group-isomorphism, group-homomorphism, automorphism-group-of-a-group, internal-semidirect-product, isomorphism-of-semidirect-products, semidirect-product, semidirect-product-examples, congruence-modulo-n, group-of-units-modulo-n, automorphism-group-of-cyclic-groups, power-in-a-group, order-of-an-element, order-divides-group-order, cyclic-subgroup, subgroups-of-finite-cyclic-group, classification-of-cyclic-groups, number-groups, direct-product-of-cyclic-groups, groups-of-order-pq, first-sylow-theorem, sylow-subgroup, third-sylow-theorem, lagrange-theorem, subgroup-examples, cyclic-quotient-by-center, dihedral-group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq), source/main.ptx:9595–9659; Theorem 'Groups of Order 6' (thm-groups-of-order-6), 9551–9589; 부록 Qualifying Exams, January 2017, Section I: Group Theory, Problem 3, 28989–29021"
    checked: original
    note: "출처의 정리가 (3)과 (4)이다. 출처의 증명도 원소가 q개인 정규부분군과 p개인 부분군으로 나눈 뒤, 유한 순환군의 부분군이 원소의 개수마다 하나라는 것으로 작용의 상이 하나임을 보인다. 비아벨이라는 것은 과제에서 다룬 두 순환군의 반직곱의 표시에서 얻는다. 9551–9589줄은 원소가 6개인 군이 C₆ 이나 D₆(원소가 6개인 이면체군)과 동형임을 같은 길로 보인다((6)에서 q = 3). 28989–29021줄은 원소가 3p개인 군의 가짓수를 묻는 문제이고, p > 3 이면 (4)에서 작은 소수가 3 인 경우이다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams (appendix-quals), January 2023, Section I: Group Theory, Problem 2, source/main.ptx:23700–23748; June 2023, Section I: Group Theory, Problem 2, 23331–23399"
    checked: original
    note: "출처의 문제는 원소가 21개인 군 둘을 들고, 그런 군이 많아야 세 가지임을 보이게 한다. 풀이는 법 7에서 세제곱하면 1이 되는 수 2와 4가 두 준동형을 준다고 하고, 이 둘이 켤레라는 것은 증명하지 않는다고 적는다. (2)의 (ii)가 그 자리를 다룬다. 23331–23399줄의 문제는 원소가 21개인 비아벨군의 켤레류의 개수와 크기를 묻고, 풀이에서 중심의 원소가 하나임을 보인다. (5)의 첫 결론이 같은 내용이다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams (appendix-quals), May 2021, Section I: Group Theory, Problem 2, source/main.ptx:25301–25319; The Fundamental Theorem of Galois Theory 절 (sec-ftgt), source/main.ptx:21698–21701"
    checked: original
    note: "앞의 문제는 원소가 21개인 비아벨군을 만들고 그 표시를 적게 한다. 뒤의 곳은 원소가 21개인 군이 동형인 것끼리 묶어 정확히 둘이라고 증명 없이 적는다. (4)에서 p = 3, q = 7 인 경우이다. 앞의 문제의 풀이는 C₂₁ 안의 두 부분군에서 시작하여 그 반직곱을 적으며, 준동형을 따로 고르거나 표시를 적는 줄은 없다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications, Theorem 15.10, Example 15.11 (p.184); 9.4절 Exercises, 연습문제 55 (p.124); 15.5절 A Project, Table 15.21 (p.189)"
    checked: original
    note: "출처의 정리는 p < q 인 소수 p, q 에서 원소가 pq개인 군에 원소가 q개인 부분군이 하나뿐이고 그것이 정규라는 것과, q 가 법 p 로 1과 합동이 아니면 순환군이라는 것이다. 표에서 22, 26, 39, 46, 55, 57의 칸이 2이고 15, 33, 35의 칸이 1이며, 6, 10, 14, 21, 34, 38, 51, 58의 칸은 물음표이다. Example 15.11 은 원소가 15개인 군이 순환군이라는 것으로, 반례 '$q = 5$, $p = 3$'과 같은 대상이다. 연습문제 55 는 홀수인 소수 p 에서 원소가 2p개인 군이 순환군이거나 이면체군임을 차례로 보이게 하며, (4)와 (6)에서 작은 소수가 2 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반직곱 $N \rtimes_\alpha H$는 [[semidirect-product|반직곱]], 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]], $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. $\mathbb{Z}_n$은 [[number-groups|덧셈군]]이고, $r^m \equiv 1 \pmod n$인 정수 $r$에 대한 $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군이다. 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다.

1. (표준적인 군으로 옮기기) $G$가 [[group|군]]이고 $N$이 $G$의 [[normal-subgroup|정규부분군]], $H$가 $G$에서 $N$의 여부분군이라 하자. $N_1$, $H_1$이 군이고 $N \cong N_1$, $H \cong H_1$이면([[group-isomorphism|군의 동형]]), 준동형 $\beta : H_1 \to \operatorname{Aut}(N_1)$이 있어 $G \cong N_1 \rtimes_\beta H_1$이다.

아래에서 $p$, $q$는 $p < q$인 [[prime-number|소수]]이고, 합동은 [[congruence-modulo-n|합동]]의 것이다.

2. (작용을 정하는 정수) $r^p \equiv 1 \pmod q$이고 $r \not\equiv 1 \pmod q$인 정수 $r$에 대하여 다음이 성립한다.
   - (i) 이런 정수 $r$이 있는 것은 정확히 $p \mid q - 1$일 때이다.
   - (ii) $r$과 $r'$이 둘 다 이런 정수이면 $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p \cong \mathbb{Z}_q \rtimes_{r'} \mathbb{Z}_p$이다.
3. (서로 다른 두 군) $p \mid q - 1$이고 $r$이 (2)의 정수이면, $\mathbb{Z}_{pq}$와 $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p$는 원소가 $pq$개인 군이고 서로 동형이 아니다. 앞의 것은 아벨군이고 뒤의 것은 아벨군이 아니다.
4. (분류) $p \mid q - 1$이고 $r$이 (2)의 정수이면, 원소가 $pq$개인 군은 모두 $\mathbb{Z}_{pq}$나 $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p$와 동형이다. $p \nmid q - 1$이면 원소가 $pq$개인 군은 모두 $\mathbb{Z}_{pq}$와 동형이다.
5. (아벨군이 아닌 쪽의 구조) $G$가 원소가 $pq$개이고 아벨군이 아닌 군이면 $Z(G) = \{e\}$이고, 원소가 $q$개인 [[subgroup|부분군]]은 하나, 원소가 $p$개인 부분군은 $q$개이다. [[order-of-an-element|위수]]가 $q$인 원소는 $q - 1$개, 위수가 $p$인 원소는 $q(p - 1)$개이고, 나머지 원소는 $e$뿐이다.
6. ($p = 2$) $p = 2$이면 (2)의 정수로 $r = -1$을 잡을 수 있고 $\mathbb{Z}_q \rtimes_{-1} \mathbb{Z}_2 \cong D_q$이다([[dihedral-group|이면체군]]).
:::

:::english
Semidirect products $N \rtimes_\alpha H$, complements and $\operatorname{Aut}$ are those of the corresponding entries. $\mathbb{Z}_n$ is the additive group, and for an integer $r$ with $r^m \equiv 1 \pmod n$ the group $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ is that of (1) of the examples of semidirect products. $Z(G)$ is the center.

1. (Passing to standard groups) Let $G$ be a group, $N$ a normal subgroup of $G$ and $H$ a complement of $N$ in $G$. If $N_1$, $H_1$ are groups with $N \cong N_1$ and $H \cong H_1$, then there is a homomorphism $\beta : H_1 \to \operatorname{Aut}(N_1)$ with $G \cong N_1 \rtimes_\beta H_1$.

Below, $p$ and $q$ are primes with $p < q$.

2. (The integer determining the action) For integers $r$ with $r^p \equiv 1 \pmod q$ and $r \not\equiv 1 \pmod q$ the following hold.
   - (i) Such an integer $r$ exists if and only if $p \mid q - 1$.
   - (ii) If $r$ and $r'$ are both such integers, then $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p \cong \mathbb{Z}_q \rtimes_{r'} \mathbb{Z}_p$.
3. (Two different groups) If $p \mid q - 1$ and $r$ is an integer as in (2), then $\mathbb{Z}_{pq}$ and $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p$ are groups with $pq$ elements and are not isomorphic. The first is abelian and the second is not.
4. (Classification) If $p \mid q - 1$ and $r$ is an integer as in (2), then every group with $pq$ elements is isomorphic to $\mathbb{Z}_{pq}$ or to $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p$. If $p \nmid q - 1$, then every group with $pq$ elements is isomorphic to $\mathbb{Z}_{pq}$.
5. (Structure of the nonabelian group) If $G$ is a nonabelian group with $pq$ elements, then $Z(G) = \{e\}$, and $G$ has one subgroup with $q$ elements and $q$ subgroups with $p$ elements. It has $q - 1$ elements of order $q$ and $q(p - 1)$ elements of order $p$, and the only remaining element is $e$.
6. ($p = 2$) If $p = 2$, one may take $r = -1$ as the integer in (2), and $\mathbb{Z}_q \rtimes_{-1} \mathbb{Z}_2 \cong D_q$, the dihedral group.
:::

## 직관

원소가 $pq$개인 군에는 원소가 $q$개인 정규부분군이 늘 하나 있습니다. 여기에 원소가 $p$개인 부분군을 붙이면 군 전체가 됩니다. 그러니 군을 정하는 것은 "작은 쪽이 큰 쪽에 어떻게 작용하는가" 하나뿐입니다. 큰 쪽은 $\mathbb{Z}_q$이고 그 자기동형은 어떤 수를 곱하는 것이므로, 작용은 법 $q$로 $p$제곱하면 $1$이 되는 수 $r$ 하나로 정해집니다.

$r = 1$이면 아무 일도 하지 않는 작용이고 순환군이 나옵니다. $1$이 아닌 $r$이 있으려면 $q - 1$개의 원소를 가진 단원군에 위수가 $p$인 원소가 있어야 하고, 이것이 $p \mid q - 1$이라는 조건입니다. 그런 $r$은 $p - 1$가지가 있지만 모두 그중 하나의 거듭제곱입니다. $r$을 $r^2$으로 바꾸는 것은 $\mathbb{Z}_p$의 생성원을 $[1]$ 대신 $[2]$로 부르는 것과 같아서($p \ne 2$일 때) 새 군이 생기지 않습니다.

(1)은 이 단원 내내 쓰는 옮겨 적기입니다. 주어진 군 안의 두 조각을 $\mathbb{Z}_q$, $\mathbb{Z}_p$ 같은 익숙한 군으로 바꾸어 놓고 작용만 셉니다.

## 증명

:::idea
실로우 정리로 정규부분군과 여부분군을 찾아 군을 $\mathbb{Z}_q \rtimes_\beta \mathbb{Z}_p$로 옮긴다. 준동형 $\beta$는 정수 $r$로 적히고, 자명하지 않은 $\beta$의 상은 순환군 $\operatorname{Aut}(\mathbb{Z}_q)$의 원소가 $p$개인 하나뿐인 부분군이다. 상이 같으면 반직곱은 동형이다.
:::

:::hint
$[r]$이 $U(q)$에서 위수가 $p$인 원소라면, $\mathbb{Z}_p$의 원소들이 작용하는 방식 전체는 $U(q)$의 어떤 부분군을 이루는가?
:::

:::hint
유한 순환군에는 원소의 개수가 정해진 부분군이 많아야 하나 있다. $U(q)$에 이것을 써 보라.
:::

:::proof
**(1)** 동형사상 $\varphi : N \to N_1$, $\psi : H \to H_1$을 하나씩 잡고, $\alpha : H \to \operatorname{Aut}(N)$을 여부분군과 내부 반직곱의 (1)의 (i)의 준동형이라 하자. 그러면 $G \cong N \rtimes_\alpha H$이다. 각 $\sigma \in \operatorname{Aut}(N)$에 $\varphi \circ \sigma \circ \varphi^{-1}$을 대응시키는 함수는 $\operatorname{Aut}(N)$에서 $\operatorname{Aut}(N_1)$로의 동형사상이므로(군의 자기동형군의 (5)), $\beta(h_1) = \varphi \circ \alpha(\psi^{-1}(h_1)) \circ \varphi^{-1}$으로 정한 $\beta : H_1 \to \operatorname{Aut}(N_1)$은 [[group-homomorphism|준동형]]의 합성이어서 준동형이다. 모든 $h \in H$에서 $\varphi \circ \alpha(h) \circ \varphi^{-1} = \beta(\psi(h))$이므로 [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (1)에 의해 $N \rtimes_\alpha H \cong N_1 \rtimes_\beta H_1$이다.

**(2)** [[group-of-units-modulo-n|법 n의 단원군]] $U(q)$는 원소가 $q - 1$개이고(그 항목의 (6)), [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (1)에 의해 $\operatorname{Aut}(\mathbb{Z}_q)$와 동형이며, 그 항목의 (4)의 (i)에 의해 [[cyclic-subgroup|순환군]]이다.

정수 $r$이 (2)의 조건을 만족하면 반직곱의 예의 (1)에 의해 $\gcd(r, q) = 1$이므로 $[r] \in U(q)$이고, $[r]^p = [r^p] = [1]$, $[r] \ne [1]$이다([[power-in-a-group|군의 거듭제곱]]의 (8)). 원소의 위수의 (2)에 의해 $\operatorname{ord}([r])$은 $p$를 나누고 $1$이 아니므로 $p$이다. 거꾸로 $[r]$이 $U(q)$에서 위수가 $p$인 원소이면 $r$은 (2)의 조건을 만족한다.

*(i).* 이런 $r$이 있으면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $p \mid q - 1$이다. 거꾸로 $p \mid q - 1$이면 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 $U(q)$에 원소가 $p$개인 부분군 $C$가 있고, $C$의 $[1]$이 아닌 원소의 위수는 $p$이다(원소의 위수와 군의 위수의 (3)).

*(ii).* 유한 순환군의 부분군의 (2)에 의해 원소가 $p$개인 $U(q)$의 부분군은 $C$ 하나뿐이다. $\langle [r] \rangle$과 $\langle [r'] \rangle$은 원소가 $p$개이므로 둘 다 $C$이다. $\alpha_r([j])([x]) = [r^j x]$이므로 $\alpha_r([j])$는 $[r]^j$을 곱하는 함수이고, $\alpha_r(\mathbb{Z}_p)$는 $C$의 원소를 곱하는 함수 전체이다. $\alpha_{r'}(\mathbb{Z}_p)$도 같다. 두 상이 같으므로 반직곱의 동형 판정의 (3)에 의해 두 반직곱은 동형이다.

**(3)** 반직곱의 예의 (1)의 (i)에 의해 $\mathbb{Z}_q \rtimes_r \mathbb{Z}_p$는 원소가 $qp$개이고, $r \not\equiv 1 \pmod q$이므로 아벨군이 아니다. $\mathbb{Z}_{pq}$는 아벨군이므로 군의 동형의 (3)의 (i)에 의해 둘은 동형이 아니다.

**(4)** $p \nmid q - 1$인 경우는 [[groups-of-order-pq|위수 pq인 군]]의 (4)이다. $p \mid q - 1$이고 $|G| = pq$라 하자. 위수 $pq$인 군의 (1)에 의해 $G$에는 원소가 $q$개인 정규부분군 $N$이 있고, [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $p$개인 부분군 $H$가 있다. $\gcd(p, q) = 1$이므로 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 $H$는 $N$의 여부분군이다. $N$과 $H$는 순환군이고 $N \cong \mathbb{Z}_q$, $H \cong \mathbb{Z}_p$이다(원소의 위수와 군의 위수의 (3), [[classification-of-cyclic-groups|순환군의 분류]]의 (2)).

(1)에 의해 $G \cong \mathbb{Z}_q \rtimes_\beta \mathbb{Z}_p$인 준동형 $\beta : \mathbb{Z}_p \to \operatorname{Aut}(\mathbb{Z}_q)$가 있고, 반직곱의 예의 (1)의 (ii)에 의해 $\beta = \alpha_{r'}$이고 $r'^p \equiv 1 \pmod q$인 정수 $r'$이 있다. $r' \equiv 1 \pmod q$이면 $\beta$는 자명한 준동형이므로 $G \cong \mathbb{Z}_q \times \mathbb{Z}_p \cong \mathbb{Z}_{pq}$이다(반직곱의 (5), [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)). $r' \not\equiv 1 \pmod q$이면 (2)의 (ii)에 의해 $G \cong \mathbb{Z}_q \rtimes_r \mathbb{Z}_p$이다.

**(5)** [[cyclic-quotient-by-center|중심에 대한 몫군이 순환군이면 아벨군이다]]의 (2)에 의해 $[G : Z(G)]$는 $1$도 소수도 아니다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 이 지표는 $pq$의 약수 $1$, $p$, $q$, $pq$ 가운데 하나이므로 $pq$이고 $Z(G) = \{e\}$이다.

원소가 $q$개인 부분군이 하나인 것은 위수 $pq$인 군의 (1)이다. 원소가 $p$개인 부분군은 $G$의 [[sylow-subgroup|실로우 p-부분군]]이고 그 개수 $n_p$는 [[third-sylow-theorem|실로우 제3 정리]]의 (2)에 의해 $q$를 나눈다. $n_p = 1$이면 그 부분군은 정규부분군이고 위수 $pq$인 군의 (3)에 의해 $G$가 순환군이 되어 아벨군이 아니라는 가정과 어긋난다. 따라서 $n_p = q$이다.

위수가 $q$인 원소는 원소가 $q$개인 부분군을 생성하므로 그 하나뿐인 부분군의 $e$가 아닌 원소 $q - 1$개이다. 위수가 $p$인 원소 $x$는 원소가 $p$개인 부분군 가운데 $\langle x \rangle$에만 속한다. 원소가 $p$개인 부분군이 $x \ne e$를 품으면 $x$가 그 생성원이기 때문이다(원소의 위수와 군의 위수의 (3)). 따라서 위수가 $p$인 원소는 $q(p - 1)$개이다. $1 + (q - 1) + q(p - 1) = pq$이므로 나머지는 $e$뿐이다.

**(6)** $q > 2$이므로 $(-1)^2 = 1$이고 $-1 \not\equiv 1 \pmod q$이다. 동형은 반직곱의 예의 (2)이다.
:::

## 예시와 반례

:::example[원소가 $39$개인 군]
$39 = 3 \cdot 13$이고 $3 \mid 12$입니다. $3^3 = 27 = 2 \cdot 13 + 1$이므로 $r = 3$으로 잡을 수 있습니다. 원소가 $39$개인 군은 $\mathbb{Z}_{39}$와 $\mathbb{Z}_{13} \rtimes_3 \mathbb{Z}_3$ 두 가지입니다. $r = 9$로 잡아도 됩니다. $9 = 3^2$이고 $9^3 = 27^2 \equiv 1 \pmod{13}$입니다. 각 $([x], [j])$에 $([x], [2j])$를 대응시키는 함수가 $\mathbb{Z}_{13} \rtimes_9 \mathbb{Z}_3$에서 $\mathbb{Z}_{13} \rtimes_3 \mathbb{Z}_3$으로의 동형사상입니다. 앞의 군에서 $[j]$는 $9^j = 3^{2j}$을 곱하는 것으로 작용하기 때문입니다.
:::

:::example[원소가 $55$개인 군]
$55 = 5 \cdot 11$이고 $5 \mid 10$입니다. $3^5 = 243 = 22 \cdot 11 + 1$이므로 $\mathbb{Z}_{11} \rtimes_3 \mathbb{Z}_5$는 원소가 $55$개인 비아벨군입니다. (5)에 의해 위수가 $5$인 원소가 $11 \cdot 4 = 44$개, 위수가 $11$인 원소가 $10$개 있습니다. 쓸 수 있는 $r$은 법 $11$로 $3$, $9$, $5$, $4$의 넷이고, 모두 $3$의 거듭제곱입니다.
:::

:::counterexample[$q = 5$, $p = 3$]
$3 \nmid 4$이므로 원소가 $15$개인 비아벨군은 없습니다. 법 $5$로 세제곱해서 $1$이 되는 수를 찾아보면 $1^3 = 1$, $2^3 \equiv 3$, $3^3 \equiv 2$, $4^3 \equiv 4$이므로 $1$뿐입니다.
:::

## 확인 질문

:::check[원소가 $7p$개인 군은 $7$보다 작은 소수 $p$마다 몇 가지인가?]
$p = 2$와 $p = 3$은 $6$을 나누므로 원소가 $14$개인 군과 $21$개인 군은 각각 두 가지입니다. $p = 5$는 $6$을 나누지 않으므로 원소가 $35$개인 군은 $\mathbb{Z}_{35}$ 한 가지입니다.
:::

:::check[원소가 $39$개인 비아벨군에 원소가 $3$개인 부분군과 원소가 $13$개인 부분군은 각각 몇 개 있는가?]
(5)에서 $p = 3$, $q = 13$이므로 원소가 $3$개인 부분군은 $13$개, 원소가 $13$개인 부분군은 하나입니다. 원소를 세어 보면 $1 + 12 + 13 \cdot 2 = 39$입니다.
:::
