---
title: 유한 멱영군의 판정
title_en: Characterizations of Finite Nilpotent Groups
aliases: [유한 멱영군, 유한 멱영군의 특징, finite nilpotent groups, characterization of finite nilpotent groups, product of Sylow subgroups]
kind: theorem
field: group-theory
msc: ["20D15", "20F18", "20D20"]
level: undergrad
summary: 유한군이 멱영군인 것은 실로우 부분군이 모두 정규인 것, 실로우 부분군들의 직곱과 동형인 것, 극대 부분군이 모두 정규인 것, 진부분군의 정규화 부분군이 언제나 더 큰 것, 위수가 서로소인 두 원소가 교환되는 것, 원소의 개수의 약수마다 정규부분군이 있는 것과 각각 같다. 이때 군의 원소의 개수를 나누는 소수는 모두 중심의 원소의 개수도 나눈다.
requires: [prime-number, finite-set, mathematical-induction, prime-power-divisors, prime-factorization-exists, euclids-lemma, greatest-common-divisor, divisibility, subset-of-finite-set, group, subgroup, subgroup-examples, normal-subgroup, quotient-group, lagrange-theorem, order-of-an-element, order-divides-group-order, cyclic-subgroup, group-isomorphism, product-of-subsets-of-a-group, commuting-elements-of-coprime-order, external-direct-product, finite-direct-product, internal-direct-product, subgroups-of-a-quotient-group, centralizer-and-normalizer, p-group, cauchy-theorem, sylow-subgroup, first-sylow-theorem, third-sylow-theorem, symmetric-group, alternating-group, a4-has-no-subgroup-of-order-6, nilpotent-group, subgroups-and-quotients-of-nilpotent-groups, maximal-subgroup, normalizers-in-nilpotent-groups, frattini-argument]
proof: full
sources:
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:1013–1028(위수가 서로소인 두 원소), 1093–1122(isNilpotent_of_finite_tfae), 1127–1134(prime_dvd_card_center), 1136–1164(지표와 개수마다의 정규부분군)"
    checked: original
    note: "출처의 isNilpotent_of_finite_tfae 는 (1)의 (i)–(v)가 동치라는 것이다. (vi)와 (vii)은 출처가 (i)에서 나온다는 방향만 따로 둔다(1016, 1137, 1159줄). (i)에서 (vii)로 가는 귀납은 출처와 같은 길이고, 중심의 부분군으로 나눈다. prime_dvd_card_center(1127)는 (2)이다."
  - ref: judson-abstract-algebra
    loc: "15.4절 Exercises, 연습문제 12, 18 (p.187); 14.5절 Exercises, 연습문제 25 (p.180)"
    checked: original
    note: "출처 연습문제 12 는 원소가 pʳ 개인 군에 원소가 p^{r−1} 개인 정규부분군이 있음을, 연습문제 18 은 실로우 p-부분군이 소수마다 하나씩이면 군이 그 직곱과 동형임을 보이게 한다. 뒤의 것이 (iv)에서 (v)로 가는 방향이다. 14장 연습문제 25 는 원소가 pⁿ 개(n ≥ 2)인 군에 원소가 p 개인 진부분군이 있음을 보이게 하고, n ≥ 3 이면 원소가 p² 개인 진부분군도 있는지 묻는다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, January 2017, Section I: Group Theory, Problem 2 의 둘째 물음, main.ptx:28937–28987"
    checked: original
    note: "출처는 원소가 pⁿ 개인 군에 0 ≤ j ≤ n 인 모든 j 에서 원소가 pʲ 개인 부분군이 있음을 보이게 한다. (vii)의 p-군의 경우에서 정규라는 말을 뺀 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이라 하자. 멱영군은 [[nilpotent-group|멱영군]], 극대 부분군은 [[maximal-subgroup|극대 부분군]], 정규화 부분군 $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 실로우 $p$-부분군은 [[sylow-subgroup|실로우 p-부분군]], 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 직곱 $\prod_{i=1}^{t} P_i$는 [[finite-direct-product|여러 군의 직곱]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이다.

$|G|$를 나누는 [[prime-number|소수]] 전체의 집합은 [[finite-set|유한집합]]이다. 그 원소를 되풀이 없이 $p_1, \dots, p_t$로 적는다($t \ge 0$이고, $t = 0$인 것은 정확히 $G = \{e\}$일 때이다).

1. (판정) 다음 일곱 조건은 서로 동치이다.
   - (i) $G$는 멱영군이다.
   - (ii) $H \ne G$인 $G$의 모든 [[subgroup|부분군]] $H$에서 $N_G(H) \ne H$이다.
   - (iii) $G$의 극대 부분군은 모두 $G$의 [[normal-subgroup|정규부분군]]이다.
   - (iv) 모든 소수 $p$에서, $G$의 실로우 $p$-부분군은 모두 $G$의 정규부분군이다.
   - (v) 각 $P_i$가 $G$의 실로우 $p_i$-부분군이고 $G \cong \prod_{i=1}^{t} P_i$인 열 $P_1, \dots, P_t$가 있다.
   - (vi) $a, b \in G$이고 $\gcd(\operatorname{ord}(a), \operatorname{ord}(b)) = 1$이면 $ab = ba$이다.
   - (vii) $|G|$의 모든 양의 약수 $d$에 대하여, 원소가 $d$개인 $G$의 정규부분군이 있다.
2. (중심) $G$가 멱영군이고 $p$가 $p \mid |G|$인 소수이면 $p \mid |Z(G)|$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Nilpotent groups, maximal subgroups, the normalizer $N_G(H)$, Sylow $p$-subgroups, the order $\operatorname{ord}$, the direct product $\prod_{i=1}^{t} P_i$ and the center $Z(G)$ are those of the corresponding entries.

The set of all primes dividing $|G|$ is a finite set. List its elements without repetition as $p_1, \dots, p_t$ (here $t \ge 0$, and $t = 0$ if and only if $G = \{e\}$).

1. (Characterizations) The following seven conditions are equivalent.
   - (i) $G$ is nilpotent.
   - (ii) $N_G(H) \ne H$ for every subgroup $H$ of $G$ with $H \ne G$.
   - (iii) Every maximal subgroup of $G$ is a normal subgroup of $G$.
   - (iv) For every prime $p$, every Sylow $p$-subgroup of $G$ is a normal subgroup of $G$.
   - (v) There is a sequence $P_1, \dots, P_t$ such that each $P_i$ is a Sylow $p_i$-subgroup of $G$ and $G \cong \prod_{i=1}^{t} P_i$.
   - (vi) If $a, b \in G$ and $\gcd(\operatorname{ord}(a), \operatorname{ord}(b)) = 1$, then $ab = ba$.
   - (vii) For every positive divisor $d$ of $|G|$ there is a normal subgroup of $G$ with $d$ elements.
2. (Center) If $G$ is nilpotent and $p$ is a prime with $p \mid |G|$, then $p \mid |Z(G)|$.
:::

## 직관

원소가 소수의 거듭제곱 개인 군은 모두 멱영군이고, 그런 군들의 직곱도 멱영군입니다. 이 정리는 유한한 멱영군이 그것뿐이라고 말합니다((i)과 (v)). 유한 멱영군을 아는 일은 소수마다 $p$-군 하나씩을 아는 일로 나뉩니다. $G$ 안에서 서로 다른 소수에 속하는 부분은 서로 간섭하지 않습니다. 그것을 원소로 말한 것이 (vi)입니다.

유한 아벨군이 실로우 부분군들의 직곱이라는 사실과 견주면, 아벨이라는 조건 가운데 실제로 쓰인 것은 "서로 다른 소수의 부분끼리 교환된다"는 것뿐이었음을 알 수 있습니다. 같은 소수의 부분 안에서는 교환되지 않아도 됩니다.

(vii)은 라그랑주 정리의 역이 가장 강한 꼴로 성립한다는 말입니다. 약수마다 부분군이 있을 뿐 아니라 정규인 것을 고를 수 있습니다. "정규"를 빼면 멱영군이 아닌 군도 조건을 만족할 수 있습니다. 아래 $S_3$이 그런 군입니다.

## 증명

:::idea
(i)에서 (ii), (iii), (iv), (v)를 거쳐 (i)로 돌아오고, (v)에서 (vi)를 거쳐 (iv)로, (i)에서 (vii)을 거쳐 (iv)로 간다. (iii)에서 (iv)로 가는 걸음에 프라티니 논법을 쓴다.
:::

:::hint
(iii)에서 (iv)로: $N_G(P) \ne G$라면 $N_G(P)$를 품는 극대 부분군 $M$이 있습니다. $N_G(M)$을 두 가지로 계산해 보십시오.
:::

:::hint
(vi)에서 (iv)로: 지표 $[G : N_G(P)]$를 나누는 소수가 하나도 없음을 보이면 됩니다.
:::

:::proof
$|G|$를 나누는 소수는 $1$ 이상 $|G|$ 이하이므로 그 전체는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). [[prime-factorization-exists|소인수분해의 존재]]에 의해 $1$보다 큰 자연수에는 그것을 나누는 소수가 있다. 이것을 (*)라 하자. 따라서 $t = 0$인 것은 $|G| = 1$일 때이다.

**(1)** *(i)이면 (ii)이다.* [[normalizers-in-nilpotent-groups|멱영군의 정규화 부분군과 극대 부분군]]의 (1)이다.

*(ii)이면 (iii)이다.* $M$이 극대 부분군이면 $M \ne G$이므로 $N_G(M) \ne M$이고, 극대 부분군의 (4)에 의해 $M$은 정규부분군이다.

*(iii)이면 (iv)이다.* $P$가 실로우 $p$-부분군이고 $N_G(P) \ne G$라 하자. 극대 부분군의 (1)에 의해 $N_G(P) \subseteq M$인 극대 부분군 $M$이 있고, [[frattini-argument|프라티니 논법]]의 (2)에 의해 $N_G(M) = M \ne G$이다. 그런데 $M$은 정규부분군이므로 $N_G(M) = G$가 되어 어긋난다. 따라서 $N_G(P) = G$이고 $P$는 정규부분군이다.

*(iv)이면 (v)이다.* [[first-sylow-theorem|실로우 제1 정리]]의 (3)과 [[third-sylow-theorem|실로우 제3 정리]]의 (3)에 의해 각 $i$에서 $G$의 실로우 $p_i$-부분군은 정확히 하나이다. 그것을 $P_i$라 하자. $0 \le j \le t$인 $j$에 대한 귀납으로 다음을 만족하는 $G$의 정규부분군 $N_j$가 있음을 보인다.

- $1 \le i \le j$인 모든 $i$에서 $P_i \subseteq N_j$이고, $N_j \cong \prod_{i=1}^{j} P_i$이다.
- $|N_j|$를 나누는 소수는 모두 $p_1, \dots, p_j$ 가운데 하나이다.

$j = 0$이면 $N_0 = \{e\}$로 둔다. $j < t$이고 $N_j$가 있다고 하자. $p_{j+1} \nmid |N_j|$이고 $|P_{j+1}|$은 $p_{j+1}$의 거듭제곱이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(|N_j|, |P_{j+1}|) = 1$이다. [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (1)에 의해 $N_j \cap P_{j+1} = \{e\}$이다. $N_{j+1} = N_jP_{j+1}$로 두면 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $G$의 정규부분군이고, [[internal-direct-product|내부 직곱]]의 (4)에 의해 군 $N_{j+1}$은 $N_j$와 $P_{j+1}$의 내부 직곱이다. 그 항목의 (2), [[external-direct-product|두 군의 직곱]]의 (6), 여러 군의 직곱의 (3)에 의해
$$\begin{aligned} N_{j+1} &\cong N_j \times P_{j+1} \\ &\cong \left(\prod_{i=1}^{j} P_i\right) \times P_{j+1} \\ &\cong \prod_{i=1}^{j+1} P_i \end{aligned}$$
이다. $|N_{j+1}| = |N_j| \cdot |P_{j+1}|$을 나누는 소수는 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $|N_j|$나 $|P_{j+1}|$을 나누므로 $p_1, \dots, p_{j+1}$ 가운데 하나이다. 또 $N_j$와 $P_{j+1}$은 $N_{j+1}$에 포함된다.

$N = N_t$라 하자. $q$가 $[G : N]$을 나누는 소수이면 $q \mid |G|$이므로 $q = p_i$인 $i$가 있다. $P_i \subseteq N$이므로 실로우 p-부분군의 (7)에 의해 $p_i \nmid [G : N]$이 되어 어긋난다. 그런 소수가 없으므로 (*)에 의해 $[G : N] = 1$이고 $G = N \cong \prod_{i=1}^{t} P_i$이다.

*(v)이면 (i)이다.* 각 $P_i$는 $p_i$-군이므로 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (5)에 의해 멱영군이고, 그 항목의 (3)에 의해 직곱이 멱영군이며, 멱영군의 (6)에 의해 $G$가 멱영군이다.

*(v)이면 (vi)이다.* [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 동형사상은 원소의 위수를 지키므로 $D = \prod_{i=1}^{t} P_i$에서 (vi)를 보이면 된다. $a, b \in D$의 위수 $m$, $n$이 서로소라 하고 $1 \le i \le t$라 하자. $a(i)^m = e$이므로 $\operatorname{ord}(a(i)) \mid m$이고 마찬가지로 $\operatorname{ord}(b(i)) \mid n$이다. [[p-group|p-군]]의 (5)에 의해 두 위수는 $p_i$의 거듭제곱이다. 둘 다 $1$이 아니면 $p_i$가 $m$과 $n$을 모두 나누어 서로소라는 것에 어긋난다. 따라서 $a(i)$와 $b(i)$ 가운데 하나는 항등원이고 $a(i)b(i) = b(i)a(i)$이다. 모든 성분에서 그러므로 $ab = ba$이다.

*(vi)이면 (iv)이다.* $P$가 실로우 $p$-부분군이고 $L = N_G(P)$라 하자. $q$가 $[G : L]$을 나누는 소수라 하자. 실로우 p-부분군의 (7)에 의해 $p \nmid [G : L]$이므로 $q \ne p$이다. $Q$를 $G$의 실로우 $q$-부분군이라 하자(실로우 제1 정리의 (3)). $x \in Q$, $y \in P$이면 두 위수는 각각 $q$와 $p$의 거듭제곱이므로 서로소이고, (vi)에 의해 $xyx^{-1} = y$이다. 따라서 $Q \subseteq L$이고, 실로우 p-부분군의 (7)에 의해 $q \nmid [G : L]$이 되어 어긋난다. (*)에 의해 $[G : L] = 1$이고 $N_G(P) = G$이므로 $P$는 정규부분군이다.

여기까지에서 (i)–(vi)은 서로 동치이다. 이제 (2)를 보이고 (vii)로 간다.

**(2)** $P$를 $G$의 실로우 $p$-부분군이라 하자. (iv)에 의해 $P$는 정규부분군이고, $p \mid |G|$이므로 $P \ne \{e\}$이다. 멱영군의 정규화 부분군과 극대 부분군의 (3)에 의해 $B = P \cap Z(G) \ne \{e\}$이다. $B$는 $p$-군 $P$의 부분군이므로 p-군의 (4)와 (3)에 의해 $p \mid |B|$이고, $B$는 $Z(G)$의 부분군이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $p \mid |Z(G)|$이다.

**(1)의 나머지** *(i)이면 (vii)이다.* $|G|$에 대한 강한 귀납을 한다. $d$가 $|G|$의 양의 약수라 하자. $d = 1$이면 $\{e\}$이다. $d > 1$이면 (*)에 의해 $d$를 나누는 소수 $p$가 있고 $d = pd'$인 자연수 $d'$이 있다. $p \mid |G|$이므로 (2)와 [[cauchy-theorem|코시 정리]]의 (1)에 의해 원소가 $p$개인 $Z(G)$의 부분군 $A$가 있다. 멱영군의 부분군, 몫군, 직곱의 (4)의 (i)과 (1)에 의해 $A$는 $G$의 정규부분군이고 $G/A$는 멱영군이다. $|G| = d \cdot m = p \cdot d'm$이고 $|G| = |G/A| \cdot p$이므로 $|G/A| = d'm$이다. 따라서 $|G/A| < |G|$이고 $d' \mid |G/A|$이다. 귀납 가정에 의해 원소가 $d'$개인 $G/A$의 정규부분군 $S$가 있다. $H = \{g \in G : gA \in S\}$로 두면 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (4)와 (5)에 의해 $H$는 원소가 $d'p = d$개인 $G$의 정규부분군이다.

*(vii)이면 (iv)이다.* $p$가 소수이고 $|G| = p^r \cdot m$, $p \nmid m$이라 하자. (vii)을 $d = p^r$에 쓰면 원소가 $p^r$개인 정규부분군, 곧 정규인 실로우 $p$-부분군이 있다. 실로우 제3 정리의 (3)에 의해 $G$의 실로우 $p$-부분군은 그것 하나뿐이므로 모두 정규부분군이다.
:::

## 예시와 반례

:::example[$D_4 \times \mathbb{Z}_3$]
$G = D_4 \times \mathbb{Z}_3$은 원소가 $24$개이고, $D_4$와 $\mathbb{Z}_3$이 각각 $2$-군과 $3$-군이므로 멱영군입니다. 실로우 $2$-부분군은 $D_4 \times \{[0]\}$, 실로우 $3$-부분군은 $\{e\} \times \mathbb{Z}_3$ 하나씩이고 둘 다 정규입니다. $D_4$가 아벨군이 아니므로 $G$도 아벨군이 아닙니다. 그래도 위수가 서로소인 원소끼리는 교환됩니다. 원소가 $12$개인 정규부분군으로는 $\langle r \rangle \times \mathbb{Z}_3$이 있습니다.
:::

:::counterexample[정규라는 말을 뺀 (vii)과 $S_3$]
$S_3$의 원소는 $6$개이고 약수는 $1, 2, 3, 6$입니다. $\{i\}$, $\{i, (1\ 2)\}$, $A_3$, $S_3$이 차례로 원소가 $1, 2, 3, 6$개인 부분군입니다. 약수마다 부분군이 있지만 $S_3$은 멱영군이 아닙니다. $(1\ 3)(1\ 2)(1\ 3) = (2\ 3)$이므로 실로우 $2$-부분군 $\{i, (1\ 2)\}$가 정규가 아니어서 (iv)가 깨집니다. 원소가 $2$개인 다른 부분군 $\{i, (1\ 3)\}$, $\{i, (2\ 3)\}$도 이것과 켤레이므로 정규가 아니고, (vii)도 깨집니다.
:::

:::counterexample[$A_4$와 약수 $6$]
[[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 $A_4$는 약수 $6$에서 (vii)을 만족하지 않습니다. 따라서 멱영군이 아닙니다. (vi)도 깨집니다. $(1\ 2\ 3)$의 위수는 $3$, $(1\ 2)(3\ 4)$의 위수는 $2$인데, $1$을 차례로 옮겨 보면 $(1\ 2\ 3)(1\ 2)(3\ 4)$는 $1$을 $3$으로, $(1\ 2)(3\ 4)(1\ 2\ 3)$은 $1$을 $1$로 보냅니다.
:::

## 확인 질문

:::check[원소가 $15$개인 멱영군은 순환군인가?]
그렇습니다. (v)에 의해 $G$는 원소가 $3$개인 군과 $5$개인 군의 직곱과 동형입니다. 두 군은 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 순환군이므로 위수가 $3$인 원소와 $5$인 원소가 있고, (vi)에 의해 그 둘은 교환됩니다. [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (3)에 의해 그 곱의 위수는 $15$입니다.
:::

:::check[유한 멱영군 $G$에서 $|G|$를 나누는 서로 다른 소수의 곱은 $|Z(G)|$를 나누는가?]
그렇습니다. (2)에 의해 $p_1, \dots, p_t$가 모두 $|Z(G)|$를 나눕니다. 서로 다른 소수들이 어떤 자연수를 각각 나누면 그 곱도 그 수를 나눕니다. 예컨대 원소가 $36$개인 멱영군의 중심에는 원소가 $6$개 이상 있습니다.
:::
