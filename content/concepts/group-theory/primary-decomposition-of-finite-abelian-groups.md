---
title: 유한 아벨군의 p-성분 분해
title_en: The p-Primary Decomposition of a Finite Abelian Group
aliases: [p-성분, 유한 아벨군의 p-성분, p-primary component, primary decomposition of a finite abelian group]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "유한 아벨군 G와 소수 p에 대하여 |G| = pʳ·m′(p는 m′을 나누지 않는다)이면, G는 x^(pʳ) = e인 원소 전체 A와 x^(m′) = e인 원소 전체 B의 내부 직곱이고 |A| = pʳ, |B| = m′이다. A는 위수가 p의 거듭제곱인 원소 전체이고 G의 하나뿐인 실로우 p-부분군이다. 또 유한 아벨군에는 원소의 개수의 약수마다 그만큼의 원소를 갖는 부분군이 있다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, strong-induction, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, integer-cancellation, greatest-common-divisor, bezout-identity, prime-factorization-exists, finite-product, prime-power-divisors, group, subgroup, power-in-a-group, laws-of-exponents, order-of-an-element, cyclic-subgroup, order-divides-group-order, normal-subgroup, quotient-group, subgroups-of-a-quotient-group, group-isomorphism, external-direct-product, internal-direct-product, product-of-subsets-of-a-group, p-group, cauchy-theorem, cauchy-theorem-for-abelian-groups, sylow-subgroup, torsion-subsets-of-abelian-groups, alternating-group, a4-has-no-subgroup-of-order-6, number-groups, integers-modulo-n]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Lemma 13.6, Lemma 13.7 (p.160), Lemma 13.8 (p.160–161); 13.3 Reading Questions, 4 (p.165); 13.4 Exercises, 연습문제 6 (p.166); 9.4 Exercises, 연습문제 16(a) (p.122), 20, 22 (p.123); 15장 첫머리 (p.181); 13.3 Reading Questions, 3 (p.165); 15.4 Exercises, 연습문제 18 (p.187); 5.1절 Example 5.18 (p.65); 6.2절 Remark 6.14, Proposition 6.15 (p.76–77)"
    checked: original
    note: "출처 Lemma 13.8(p.160)은 |G| = p₁^{α₁}⋯p_k^{α_k}(서로 다른 소수, 진술에 'where where' 가 겹쳐 있다)일 때 G 가 Gᵢ(어떤 정수 r 에 대하여 위수가 pᵢʳ 인 원소 전체)들의 내부 직곱이라고 진술한다. 이 항목은 소수 하나씩 G 를 두 부분군으로 나눈다. A 는 출처의 Gᵢ 와 같은 집합이고((2)), B 는 나머지 소수들의 Gⱼ 를 한데 모은 것에 해당한다. 출처의 증명은 a₁b₁ + ⋯ + a_kb_k = 1 인 여러 정수의 일차결합과 k 개 부분군의 내부 직곱을 쓰고(p.161), 이 항목은 두 수의 베주 등식과 두 부분군의 내부 직곱만 쓴다. 출처 증명의 'Since gᵢ has order p^{αᵢ}, we know that gᵢ^{p^{αᵢ}} = 1'(p.161, PDF 쪽 그림으로 확인)은 p 에 첨자 i 가 빠져 있고, Gᵢ 의 원소의 위수는 pᵢ^{αᵢ} 와 같을 필요가 없고 그것을 나누는 수이다. 이 항목은 (2)에서 그 나눔을 따로 보인다. |A| 가 p 의 거듭제곱이라는 것은 출처 Lemma 13.7(p.160, 유한 아벨군이 p-군인 것은 위수가 p 의 거듭제곱일 때)과 같은 발상으로 코시 정리를 써서 얻는다. 출처 Lemma 13.6(p.160)은 아벨군의 코시 정리이고, 이 사이트에서는 '아벨군의 코시 정리' 항목이다. 읽기 문제 13.3.4(p.165)는 위수 72 인 아벨군에 위수 8 인 부분군이 있다고 적고 그 부분군이 될 수 있는 것을 묻는다 — (2)에 의해 그 부분군은 2-성분 A 하나뿐이다. (4)는 출처 연습문제 13.4.6(p.166, 위수 m 인 아벨군에서 n 이 m 을 나누면 위수 n 인 부분군이 있다)과 같은 진술이고, 연습문제 9.4.20(p.123, 위수가 3 으로 나누어지는 아벨군에 위수 3 인 부분군이 있는가, 힌트 p.325 'True')은 그 d = 3 인 경우이고, 읽기 문제 13.3.3(p.165, Z8 × Z3 × Z3 에서 위수 6 인 부분군을 찾아라)도 (4)의 한 경우이다. 연습문제 9.4.22(p.123)는 위수 20 인 군 G 에 위수 4, 5 인 부분군 H, K 가 있고 hk = kh 이면 G 가 H 와 K 의 내부 직곱임을 보이게 하는데, 원소가 20 개인 아벨군에서 (1)이 주는 분해(p = 2)와 같은 꼴이다. 연습문제 15.4.18(p.187)은 위수 p₁^{e₁}⋯p_n^{e_n} 인 군 G 에 |Pᵢ| = pᵢ^{eᵢ} 인 실로우 부분군 P₁, …, P_n 이 있을 때('G has n Sylow p-subgroups') G ≅ P₁ × ⋯ × P_n 임을 보이게 하고, 아벨군에서는 (1)과 (2)를 소수마다 되풀이한 것과 같은 결론이다. 확인 질문 '원소가 $20$개인 아벨군에는 원소가 $10$개인 부분군이 있는가?'도 연습문제 13.4.6 의 한 경우이다. (4)의 증명(코시 정리, 몫군의 부분군의 되돌림, 원소의 개수에 대한 강한 귀납)은 이 사이트가 썼다. 반례 '교대군 $A_4$와 원소가 $6$개인 부분군'은 출처 15장 첫머리(p.181, 'A4 has order 12 but does not possess a subgroup of order 6')와 같은 예이고, 출처 Example 5.18(p.65), Remark 6.14 와 Proposition 6.15(p.76–77)도 같은 예이다(Proposition 6.15 가 증명한다). 예시 '$\\mathbb{Z}_6 \\times \\mathbb{Z}_4$를 $2$-성분과 나머지로 나누기'의 군과 인자의 순서만 다른 ℤ₄ × ℤ₆ 이 출처 연습문제 9.4.16(a)(p.122, 원소 (3, 4) 의 위수를 구하라)에 나온다. 'p-성분'이라는 이름은 출처에 나오지 않는다(검색어 'component', 'primary', 'p-part', 'p-primary' 를 책 전체에서 찾았다)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이며 $e$가 그 항등원이고, $p$가 [[prime-number|소수]]라 하자. $T_k(G)$($k$는 자연수)는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것이고, $0$ 이상인 정수 지수의 거듭제곱 $p^k$와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 내부 직곱은 [[internal-direct-product|내부 직곱]], 직곱 $A \times B$는 [[external-direct-product|두 군의 직곱]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], $p$-군은 [[p-group|p-군]], 실로우 $p$-부분군과 $\operatorname{Syl}_p(G)$는 [[sylow-subgroup|실로우 부분군]]의 것이다.

$|G|$는 자연수이고, 소수의 거듭제곱과 그 약수의 (5)에 의해 $|G| = p^r \cdot m'$이고 $p \nmid m'$인 $0$ 이상인 정수 $r$과 자연수 $m'$의 쌍 $(r, m')$이 정확히 하나 있다. 이 항목에서 $r$과 $m'$은 늘 이 쌍이다. $p^r$도 자연수이다.
$$A = T_{p^r}(G), \qquad B = T_{m'}(G)$$
로 두고, $A$를 $G$의 **$p$-성분**($p$-primary component)이라 한다.

1. (분해) $G$는 $A$와 $B$의 내부 직곱이고 $|A| = p^r$, $|B| = m'$이다. 따라서 $G \cong A \times B$이다. 또 $p \mid |G|$이면 $r \ge 1$이고 $|B| < |G|$이다.
2. (위수가 $p$의 거듭제곱인 원소 전체) 다음 세 집합은 같다.
   $$\begin{aligned} &A, \\ &\{x \in G : x^{p^k} = e \text{인} \\ &\quad 0 \text{ 이상인 정수 } k \text{가 있다}\}, \\ &\{x \in G : \operatorname{ord}(x) = p^k \text{인} \\ &\quad 0 \text{ 이상인 정수 } k \text{가 있다}\}. \end{aligned}$$
   또 $A$는 $G$의 실로우 $p$-부분군이고 $\operatorname{Syl}_p(G) = \{A\}$이다. 곧 원소가 $p^r$개인 $G$의 부분군은 $A$뿐이다.
3. (두 극단) $p \nmid |G|$인 것은 정확히 $A = \{e\}$일 때이고, 그때 $B = G$이다. $G$가 $p$-군인 것은 정확히 $A = G$일 때이고, 그때 $B = \{e\}$이다.
4. (약수마다 부분군) $d$가 $|G|$의 양의 약수이면 원소가 $d$개인 $G$의 부분군이 있다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$, and let $p$ be a prime. $T_k(G)$ ($k$ a natural number) is as in the entry on the $m$-torsion subgroup and the subgroup of $m$-th powers of an abelian group, and powers $p^k$ with nonnegative integer exponents and divisibility are as in the entry on prime powers and their divisors. Internal direct products, the direct product $A \times B$, isomorphism and $\cong$, $p$-groups, Sylow $p$-subgroups and $\operatorname{Syl}_p(G)$ are as in the corresponding entries.

$|G|$ is a natural number, and by (5) of the entry on prime powers and their divisors there is exactly one pair $(r, m')$ of a nonnegative integer $r$ and a natural number $m'$ with $|G| = p^r \cdot m'$ and $p \nmid m'$. In this entry $r$ and $m'$ always denote this pair; $p^r$ is also a natural number. Put
$$A = T_{p^r}(G), \qquad B = T_{m'}(G),$$
and call $A$ the **$p$-primary component** of $G$.

1. (Decomposition) $G$ is the internal direct product of $A$ and $B$, and $|A| = p^r$, $|B| = m'$. Hence $G \cong A \times B$. Moreover, if $p \mid |G|$, then $r \ge 1$ and $|B| < |G|$.
2. (The elements of $p$-power order) The following three sets are equal:
   $$\begin{aligned} &A, \\ &\{x \in G : x^{p^k} = e \\ &\quad \text{for some integer } k \ge 0\}, \\ &\{x \in G : \operatorname{ord}(x) = p^k \\ &\quad \text{for some integer } k \ge 0\}. \end{aligned}$$
   Moreover, $A$ is a Sylow $p$-subgroup of $G$ and $\operatorname{Syl}_p(G) = \{A\}$; that is, $A$ is the only subgroup of $G$ with $p^r$ elements.
3. (The two extremes) $p \nmid |G|$ if and only if $A = \{e\}$, and in that case $B = G$. $G$ is a $p$-group if and only if $A = G$, and in that case $B = \{e\}$.
4. (A subgroup for every divisor) If $d$ is a positive divisor of $|G|$, then $G$ has a subgroup with $d$ elements.
:::

## 직관

유한 아벨군의 원소마다 위수가 있고, 그 위수를 "$p$의 거듭제곱인 부분"과 "$p$와 서로소인 부분"으로 나눌 수 있습니다. 이 항목은 원소 자체도 그렇게 나뉜다고 말합니다. 원소 $x$는 "$p^r$제곱하면 사라지는 부분" $x^{vm'}$과 "$m'$제곱하면 사라지는 부분" $x^{up^r}$의 곱으로 쓰이는데, 여기서 $u$, $v$는 $up^r + vm' = 1$인 정수입니다. 지수끼리 더해 $1$이 되므로 두 부분을 곱하면 $x$로 돌아옵니다.

비유로, 두 개의 자물쇠가 달린 상자를 생각해 봅시다. 하나는 열쇠를 $p^r$번 돌리면, 다른 하나는 $m'$번 돌리면 풀립니다. 두 횟수가 서로소이므로 "둘 다로 풀리는 것"은 열쇠를 $1$번 돌려도 풀리는 것, 곧 처음부터 열려 있는 것뿐입니다. 이것이 $A \cap B = \{e\}$입니다. 그리고 베주 등식이 모든 원소를 두 쪽의 곱으로 가르는 것이 $AB = G$입니다.

원소의 개수 $|A| = p^r$은 코시 정리에서 옵니다. $A$의 원소의 위수는 모두 $p$의 거듭제곱이므로 $A$는 $p$-군이고, $B$에는 위수가 $p$인 원소가 없으므로 $p$가 $|B|$를 나누지 않습니다. 그러면 $|G| = |A| \cdot |B|$에서 $p$의 몫이 모두 $A$ 쪽에 있어야 합니다.

(4)는 라그랑주 정리의 거꾸로가 아벨군에서는 성립한다는 것입니다. 아벨군이 아니면 성립하지 않을 수 있습니다(아래 반례).

## 증명

:::idea
베주 등식 $up^r + vm' = 1$로 모든 $x$를 $x^{vm'} \cdot x^{up^r}$로 가르고, 이 두 조각이 $A$와 $B$에 든다는 것을 $x^{|G|} = e$로 보인다. 원소의 개수는 코시 정리와 "$p$를 떼어 낸 꼴"의 유일성으로 정한다. (4)는 원소의 개수에 대한 강한 귀납으로, 위수가 소수인 원소가 만드는 부분군으로 나눈 몫군에 귀납 가정을 쓴다.
:::

:::hint
$x \in G$이면 $x^{|G|} = e$이고 $|G| = p^r m'$입니다. $(x^{vm'})^{p^r}$을 계산해 보세요.
:::

:::hint
(4)에서 $d \ge 2$이면 $d$를 나누는 소수 $q$와 위수가 $q$인 원소 $a$를 잡고, $G/\langle a \rangle$에서 원소가 $d$를 $q$로 나눈 몫만큼 있는 부분군을 찾습니다.
:::

:::proof
아래에서 "PPD"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술이고, "꼬임"은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 진술이다. PPD의 (1)의 (iv)에 의해 $p^r$은 자연수이고, 꼬임의 (1)에 의해 $A$와 $B$는 $G$의 부분군이다. [[subgroup|부분군]]의 (7)과 (8)에 의해 $A$와 $B$는 유한 아벨군이다. [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (2)에 의해 모든 $x \in G$에서 $x^{|G|} = e$이다.

**(1)** PPD의 (4)에 의해 $\gcd(p^r, m') = 1$이다. $p^r \ne 0$이므로 [[bezout-identity|베주 항등식]]에 의해 $up^r + vm' = 1$인 정수 $u$, $v$가 있다.

*$G = AB$.* $x \in G$라 하자. [[power-in-a-group|군의 거듭제곱]]의 (1)과 [[laws-of-exponents|지수법칙]]의 (1)에 의해
$$x = x^1 = x^{vm' + up^r} = x^{vm'} x^{up^r}$$
이다. 지수법칙의 (2)와 거듭제곱의 (3)에 의해 $(x^{vm'})^{p^r} = x^{v(p^r m')} = (x^{|G|})^v = e^v = e$이므로 $x^{vm'} \in A$이고, 같은 방법으로 $(x^{up^r})^{m'} = (x^{|G|})^u = e$이므로 $x^{up^r} \in B$이다. 따라서 $x \in AB$([[product-of-subsets-of-a-group|부분집합의 곱]])이다. $A$, $B \subseteq G$이고 $G$는 곱에 대해 닫혀 있으므로 $AB \subseteq G$이고, $G = AB$이다.

*$A \cap B = \{e\}$.* $y \in A \cap B$이면 $y^{p^r} = e$, $y^{m'} = e$이므로 위와 같이 $y = y^{up^r} y^{vm'} = (y^{p^r})^u (y^{m'})^v = e$이다. $e$는 두 부분군에 다 있다.

$G$는 아벨군이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $A$와 $B$의 내부 직곱이고, 그 (2)에 의해 $G \cong A \times B$이다. [[external-direct-product|두 군의 직곱]]의 (3)과 [[group-isomorphism|군의 동형]]의 (3)의 (iii)에 의해 $|G| = |A| \cdot |B|$이다.

*$|A|$는 $p$의 거듭제곱이다.* $x \in A$이면 $x^{p^r} = e$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(x) \mid p^r$이고, 위수는 자연수이므로 PPD의 (3)에 의해 $\operatorname{ord}(x) = p^k$인 $0$ 이상인 정수 $k$가 있다. 원소의 위수의 (9)에 의해 이 위수는 군 $A$에서 따져도 같다. 따라서 [[cauchy-theorem|코시 정리]]의 (2)의 (ii)에서 (i)로 가는 방향을 유한군 $A$에 쓰면 $A$는 $p$-군이고, $|A| = p^a$인 $0$ 이상인 정수 $a$가 있다.

*$p \nmid |B|$.* $p \mid |B|$라 하자. [[cauchy-theorem-for-abelian-groups|아벨군의 코시 정리]]의 (1)을 유한 아벨군 $B$에 쓰면 위수가 $p$인 $y \in B$가 있다(위수는 $B$에서나 $G$에서나 같다). $y^{m'} = e$이므로 원소의 위수의 (2)에 의해 $p \mid m'$이 되어 $p \nmid m'$과 어긋난다. 따라서 $p \nmid |B|$이다.

이제 $p^r \cdot m' = |G| = p^a \cdot |B|$이고 $|B|$는 $p$가 나누지 않는 자연수이므로, PPD의 (5)의 쌍의 유일성에 의해 $a = r$이고 $|B| = m'$이다. 곧 $|A| = p^r$이다.

*$p \mid |G|$인 경우.* PPD의 (5)에 의해 $p \nmid |G|$인 것은 정확히 $r = 0$일 때이므로, $p \mid |G|$이면 $r \ne 0$이고 $r$은 $0$ 이상인 정수이므로 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $r \ge 1$이다. 그러면 PPD의 (2)에 의해 $p^r \ge p \ge 2$이고, $m' \ge 1$이므로 (Z3)에 의해 $|G| = p^r m' \ge 2m' > m' = |B|$이다.

**(2)** 둘째 집합을 $A'$, 셋째 집합을 $A''$라 하자. $G$가 유한군이므로 원소의 위수의 (6)에 의해 모든 원소의 위수는 유한하다.

$A \subseteq A'$: $x \in A$이면 $k = r$에서 $x^{p^k} = e$이다.

$A' \subseteq A''$: $x^{p^k} = e$이면 원소의 위수의 (2)에 의해 $\operatorname{ord}(x) \mid p^k$이고, PPD의 (3)에 의해 $\operatorname{ord}(x) = p^j$인 $0$ 이상인 정수 $j$가 있다.

$A'' \subseteq A$: $\operatorname{ord}(x) = p^j$라 하자. 위수는 군의 위수를 나눈다의 (1)에 의해 $p^j \mid |G| = p^r \cdot m'$이다. $p \nmid m'$이므로 PPD의 (4)를 $p^j$에 쓰면 $p^j \mid p^r$이다. $p^r = p^j c$인 정수 $c$를 잡으면 지수법칙의 (2)에 의해 $x^{p^r} = (x^{p^j})^c = e^c = e$이므로 $x \in A$이다.

따라서 세 집합은 같다. (1)에 의해 $|A| = p^r$이고, [[sylow-subgroup|실로우 부분군]]의 쌍 $(r, m)$은 PPD의 (5)의 유일성에 의해 이 항목의 $(r, m')$과 같으므로 $A$는 $G$의 실로우 $p$-부분군이다. $P \in \operatorname{Syl}_p(G)$라 하자. 실로우 부분군의 (1)에 의해 $P$는 $G$의 $p$-부분군이고, [[p-group|p-군]]의 (5)에 의해 $P$의 모든 원소의 위수는 $p$의 거듭제곱이다(원소의 위수의 (9)에 의해 $G$에서 따져도 같다). 따라서 $P \subseteq A'' = A$이고, $|P| = p^r = |A|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $P = A$이다. 곧 $\operatorname{Syl}_p(G) = \{A\}$이다.

**(3)** PPD의 (5)에 의해 $p \nmid |G|$인 것은 정확히 $r = 0$일 때이다. PPD의 (2)에 의해 $r = 0$인 것은 정확히 $p^r = p^0 = 1$일 때이고, (1)에 의해 그것은 정확히 $|A| = 1$일 때이며, $e \in A$이므로 그것은 정확히 $A = \{e\}$일 때이다. 그때 $|B| = m' = |G|$이므로 유한집합의 부분집합의 (2)에 의해 $B = G$이다.

$G$가 $p$-군이면 $|G| = p^n$인 $0$ 이상인 정수 $n$이 있고, $|G| = p^n \cdot 1$이며 $p \nmid 1$(PPD의 (7))이므로 PPD의 (5)의 유일성에 의해 $r = n$, $m' = 1$이다. 그러면 $|A| = p^r = |G|$이므로 $A = G$이다. 거꾸로 $A = G$이면 $|G| = |A| = p^r$이므로 $G$는 $p$-군이다. 그때 $p^r \cdot m' = p^r$이고 $p^r \ne 0$이므로 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $m' = 1$, 곧 $|B| = 1$이고 $B = \{e\}$이다.

**(4)** $n \ge 1$인 정수 $n$에 대한 명제 $R_n$을 "원소가 $n$개인 모든 유한 아벨군 $G$와 $n$의 모든 양의 약수 $d$에 대하여 원소가 $d$개인 $G$의 부분군이 있다"로 두고 [[strong-induction|강한 귀납법]]으로 증명한다.

*$d = 1$인 경우.* 모든 $n$에서 $\{e\}$가 원소가 $1$개인 부분군이다([[subgroup|부분군]]의 (4)). $1$의 양의 약수는 [[prime-number|소수]]의 진술("자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$")에 의해 $1$뿐이므로 $R_1$이 성립한다.

*귀납 단계.* $k \ge 1$이고 $R_1, \dots, R_k$가 성립한다고 하자. $G$가 원소가 $k + 1$개인 유한 아벨군이고 $d$가 $k + 1$의 양의 약수라 하자. $d = 1$이면 위에서 끝났다. $d \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $d$를 나누는 소수 $q$가 있고, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $q \mid k + 1 = |G|$이다. 아벨군의 코시 정리의 (2)에 의해 위수가 $q$인 $a \in G$가 있고 $N = \langle a \rangle$는 원소가 $q$개인 $G$의 부분군이다. [[normal-subgroup|정규부분군]]의 (3)에 의해 $N$은 정규부분군이고, [[quotient-group|몫군]]의 (4)와 (5)에 의해 $G/N$은 유한 아벨군이며 $k + 1 = |G/N| \cdot q$이다.

$d = q d_1$, $k + 1 = d c$인 정수 $d_1$, $c$를 잡으면 $|G/N| \cdot q = q \cdot (d_1 c)$이고 $q \ne 0$이므로 소거 법칙에 의해 $|G/N| = d_1 c$이다. $d$와 $q$가 양수이므로 [[prime-number]]의 (Z2)에 의해 $d_1 > 0$이고, 따라서 $d_1$은 $|G/N|$의 양의 약수이다. $q \ge 2$이고 $|G/N| \ge 1$이므로 (Z3)에 의해 $|G/N| < 2|G/N| \le q|G/N| = k + 1$이고, (Z1)에 의해 $|G/N| \le k$이다. 귀납 가정 $R_{|G/N|}$에 의해 원소가 $d_1$개인 $G/N$의 부분군 $S$가 있다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2)와 (4)에 의해 $H_S = \{g \in G : gN \in S\}$는 $G$의 부분군이고 $|H_S| = |S| \cdot |N| = d_1 q = d$이다. 따라서 $R_{k+1}$이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_6 \times \mathbb{Z}_4$를 $2$-성분과 나머지로 나누기]
$G = \mathbb{Z}_6 \times \mathbb{Z}_4$([[external-direct-product|두 군의 직곱]], 덧셈 표기)는 원소가 $24 = 2^3 \cdot 3$개인 아벨군입니다. $p = 2$이면 $r = 3$, $m' = 3$이고, $A = T_8(G)$, $B = T_3(G)$입니다. [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (5)와 (6)으로 인자마다 셉니다. $\gcd(8, 6) = 2$이므로 $T_8(\mathbb{Z}_6)$은 원소가 $2$개이고 $8 \cdot [3] = [24] = [0]$이므로 $\{[0], [3]\}$입니다. $\gcd(8, 4) = 4$이므로 $T_8(\mathbb{Z}_4) = \mathbb{Z}_4$입니다. $\gcd(3, 6) = 3$이므로 $T_3(\mathbb{Z}_6)$은 원소가 $3$개이고 $3 \cdot [2] = [6] = [0]$이므로 $\{[0], [2], [4]\}$이며, $\gcd(3, 4) = 1$이므로 $T_3(\mathbb{Z}_4) = \{[0]\}$입니다. 따라서
$$\begin{aligned} A &= \{[0], [3]\} \times \mathbb{Z}_4, \\ B &= \{[0], [2], [4]\} \times \{[0]\} \end{aligned}$$
이고 $|A| = 8 = 2^3$, $|B| = 3$으로 (1)과 맞습니다.

원소 $x = ([1], [1])$을 두 조각으로 갈라 봅시다. $u \cdot 8 + v \cdot 3 = 1$인 정수로 $u = -1$, $v = 3$을 잡으면 $3 \cdot 3 \cdot x = 9 \cdot x = ([9], [9]) = ([3], [1]) \in A$이고 $(-8) \cdot x = ([-8], [-8]) = ([4], [0]) \in B$이며, 합은 $([7], [1]) = ([1], [1]) = x$입니다.
:::

:::counterexample[교대군 $A_4$와 원소가 $6$개인 부분군]
(4)는 $G$가 아벨군이라는 가정을 씁니다. [[alternating-group|교대군]] $A_4$는 [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (3)에 의해 원소가 $12$개이며 $6$은 $12$의 양의 약수이지만 $A_4$에는 원소가 $6$개인 부분군이 없습니다. 따라서 (4)에 의해 $A_4$는 아벨군이 아닙니다. 이 항목의 증명은 위수가 $q$인 원소가 만드는 부분군이 정규부분군이어서 몫군을 만들 수 있다는 것과, 그 몫군이 다시 아벨군이어서 귀납 가정을 쓸 수 있다는 것에 아벨군이라는 가정을 씁니다.
:::

## 확인 질문

:::check[$G = \mathbb{Z}_{10} \times \mathbb{Z}_{15}$의 $5$-성분은 원소가 몇 개인가?]
$|G| = 150 = 5^2 \cdot 6$이고 $5 \nmid 6$이므로 $r = 2$, $m' = 6$입니다. (1)에 의해 $5$-성분 $A = T_{25}(G)$는 원소가 $5^2 = 25$개입니다. 직접 세어도 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (5), (6)에 의해 $|T_{25}(\mathbb{Z}_{10})| = \gcd(25, 10) = 5$, $|T_{25}(\mathbb{Z}_{15})| = \gcd(25, 15) = 5$이고 $5 \cdot 5 = 25$입니다.
:::

:::check[원소가 $20$개인 아벨군에는 원소가 $10$개인 부분군이 있는가?]
있습니다. $10$은 $20$의 양의 약수이므로 (4)에 의해 원소가 $10$개인 부분군이 있습니다. 반례의 $A_4$처럼 아벨군이 아니면 이 추론을 쓸 수 없습니다.
:::
