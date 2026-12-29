---
title: 원소가 30개인 군
title_en: Groups with 30 Elements
aliases: [위수 30인 군의 분류, 원소가 70개인 군, 지표가 2인 순환 부분군, groups of order 30, classification of groups of order 30, cyclic subgroup of index 2]
kind: theorem
field: group-theory
msc: ["20D20", "20E22"]
level: undergrad
summary: 원소의 개수가 홀수이고 지표가 2 인 순환 부분군을 갖는 유한군은 순환군과, 작용이 원소를 뒤집는 반직곱의 직곱이다. 원소가 30개인 군에는 원소를 세어 보면 원소가 15개인 순환 부분군이 있다. 따라서 원소가 30개인 군은 정확히 네 가지이고 위수가 2 인 원소의 개수로 가려진다.
requires: [prime-number, group, subgroup, normal-subgroup, group-isomorphism, semidirect-product, semidirect-product-examples, groups-of-order-2p-squared, internal-direct-product, external-direct-product, direct-product-of-cyclic-groups, dihedral-group, cyclic-subgroup, subgroups-of-finite-cyclic-group, classification-of-cyclic-groups, lagrange-theorem, prime-factorization-exists, greatest-common-divisor, sylow-subgroup, first-sylow-theorem, third-sylow-theorem, order-divides-group-order, order-of-an-element, product-of-subsets-of-a-group, product-formula-for-subgroups, groups-of-order-pq, nonabelian-groups-of-order-pq, groups-of-small-order, center-and-conjugacy-classes-of-dihedral-group, subgroup-examples, number-groups, index-two-subgroup-is-normal, characteristic-subgroup]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project, Table 15.21 (p.189)"
    checked: original
    note: "출처의 표에서 30의 칸이 4이다((3), (4))."
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절의 소절 A Wealth of Problems on Simple Groups (subsec-simple-qual)의 연습문제, source/main.ptx:8547–8587; 부록 Qualifying Exams (appendix-quals), January 2019, Section I: Group Theory의 문제, source/main.ptx:27741–27781"
    checked: original
    note: "출처의 두 문제는 원소가 30개인 단순군이 없음을 보이게 하고, 풀이는 위수가 5인 원소와 3인 원소를 세어 30개를 넘는다는 것을 쓴다. (2)의 증명의 첫 부분이 같은 셈이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반직곱은 [[semidirect-product|반직곱]], $\mathbb{Z}_n$은 [[number-groups|덧셈군]], $\mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$는 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군, $D_n$($n \ge 3$)은 [[dihedral-group|이면체군]], $G \times H$는 [[external-direct-product|두 군의 직곱]]의 것이다. 위수가 $2$인 원소의 개수는 [[groups-of-small-order|위수가 작은 군의 분류]]의 뜻이다.

1. (지표가 $2$인 순환 부분군) $G$가 유한 [[group|군]]이고, 원소가 $m$개인 [[cyclic-subgroup|순환]] 부분군 $A$를 가지며, $[G : A] = 2$이고 $m$이 홀수라 하자. 그러면 $ab = m$이고 $\gcd(a, b) = 1$인 자연수 $a$, $b$가 있어
   $$G \cong \mathbb{Z}_a \times (\mathbb{Z}_b \rtimes_{-1} \mathbb{Z}_2)$$
   이고, $G$에서 위수가 $2$인 원소는 정확히 $b$개이다. $b = 1$이면 $G \cong \mathbb{Z}_{2m}$이고, $b > 1$이면 $G \cong \mathbb{Z}_a \times D_b$이다.
2. (원소가 $15$개인 부분군) 원소가 $30$개인 군에는 원소가 $15$개인 순환 부분군이 있고, 그것은 [[normal-subgroup|정규부분군]]이다.
3. (서로 다른 네 군) 아래 표의 네 군은 원소가 $30$개이고, 위수가 $2$인 원소의 개수가 표와 같으며, 어느 둘도 서로 [[group-isomorphism|동형]]이 아니다.

   | 군 | 위수 $2$ |
   |---|---|
   | $\mathbb{Z}_{30}$ | $1$ |
   | $\mathbb{Z}_5 \times D_3$ | $3$ |
   | $\mathbb{Z}_3 \times D_5$ | $5$ |
   | $D_{15}$ | $15$ |

4. (분류) 원소가 $30$개인 군은 모두 (3)의 네 군 가운데 하나와 동형이고, 따라서 정확히 하나와 동형이다.
:::

:::english
Semidirect products, the additive groups $\mathbb{Z}_n$, the groups $\mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$ of (1) of the examples of semidirect products, dihedral groups $D_n$ ($n \ge 3$) and direct products $G \times H$ are those of the corresponding entries. The number of elements of order $2$ is as in the classification of groups of small order.

1. (Cyclic subgroups of index $2$) Let $G$ be a finite group with a cyclic subgroup $A$ with $m$ elements, where $[G : A] = 2$ and $m$ is odd. Then there are positive integers $a$, $b$ with $ab = m$ and $\gcd(a, b) = 1$ such that $G \cong \mathbb{Z}_a \times (\mathbb{Z}_b \rtimes_{-1} \mathbb{Z}_2)$, and $G$ has exactly $b$ elements of order $2$. If $b = 1$, then $G \cong \mathbb{Z}_{2m}$, and if $b > 1$, then $G \cong \mathbb{Z}_a \times D_b$.
2. (Subgroups with $15$ elements) Every group with $30$ elements has a cyclic subgroup with $15$ elements, and it is a normal subgroup.
3. (Four different groups) The four groups in the table have $30$ elements, the number of their elements of order $2$ is as in the table, and no two of them are isomorphic.

   | group | order $2$ |
   |---|---|
   | $\mathbb{Z}_{30}$ | $1$ |
   | $\mathbb{Z}_5 \times D_3$ | $3$ |
   | $\mathbb{Z}_3 \times D_5$ | $5$ |
   | $D_{15}$ | $15$ |

4. (Classification) Every group with $30$ elements is isomorphic to one of the four groups in (3), and hence to exactly one of them.
:::

## 직관

$30 = 2 \cdot 3 \cdot 5$입니다. 원소가 $15$개인 순환 부분군만 찾으면 나머지는 앞에서 한 일입니다. 위수가 $2$인 원소가 그 순환군을 켤레로 움직이고, 순환군은 그대로 남는 부분과 뒤집히는 부분으로 쪼개집니다. $15 = 3 \cdot 5$이므로 뒤집히는 부분의 크기는 $1$, $3$, $5$, $15$ 가운데 하나이고, 이 네 선택이 네 군입니다. 뒤집히는 부분의 크기는 위수가 $2$인 원소의 개수와 같아서 군에서 바로 읽을 수 있습니다.

원소가 $15$개인 부분군이 있다는 것은 자리가 모자란다는 셈에서 나옵니다. 원소가 $3$개인 부분군과 $5$개인 부분군이 둘 다 정규가 아니면 각각 $10$개와 $6$개가 있어야 하고, 위수가 $3$인 원소 $20$개와 위수가 $5$인 원소 $24$개는 $30$개 안에 들어가지 못합니다. 그래서 둘 중 하나는 정규이고, 정규인 것과의 곱은 부분군입니다.

## 증명

:::idea
(1)은 지표가 $2$인 아벨 부분군의 결과를 순환군에 쓴다. (2)는 위수가 $3$인 원소와 $5$인 원소를 센다. (3)과 (4)는 $m = 15$인 (1)에서 나온다.
:::

:::hint
순환군이 두 부분군의 내부 직곱이면 두 부분군의 원소의 개수는 서로소인가? 두 개수를 함께 나누는 소수가 있다면 원소가 그 소수만큼인 부분군은 몇 개인가?
:::

:::hint
원소가 $3$개인 서로 다른 두 부분군은 항등원에서만 만난다. 그런 부분군이 $10$개이면 위수가 $3$인 원소는 몇 개인가?
:::

:::proof
**(1)** [[groups-of-order-2p-squared|원소가 2p²개인 군]]의 (3)에 의해 $A$의 부분군 $A_+$, $A_-$가 있어 $A$는 둘의 내부 직곱이고 $G \cong A_+ \times (A_- \rtimes_{-1} \mathbb{Z}_2)$이며, 위수가 $2$인 원소는 $|A_-|$개이다. $a = |A_+|$, $b = |A_-|$라 하자. [[internal-direct-product|내부 직곱]]의 (2)와 직곱의 (3)에 의해 $ab = m$이다. $\gcd(a, b) > 1$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $a$와 $b$를 함께 나누는 [[prime-number|소수]] $\ell$이 있다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (1)에 의해 $A_+$와 $A_-$는 순환군이고, 그 항목의 (2)에 의해 각각 원소가 $\ell$개인 부분군을 가지며, 원소가 $\ell$개인 $A$의 부분군은 하나뿐이므로 그 부분군은 $A_+ \cap A_- = \{e\}$에 들어 있어야 한다. 이것은 모순이므로 $\gcd(a, b) = 1$이다([[greatest-common-divisor|최대공약수]]).

[[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $A_+ \cong \mathbb{Z}_a$, $A_- \cong \mathbb{Z}_b$이고, 원소가 $2p^2$개인 군의 (2)의 (i)과 직곱의 (6)에 의해 $G \cong \mathbb{Z}_a \times (\mathbb{Z}_b \rtimes_{-1} \mathbb{Z}_2)$이다. $b = 1$이면 $a = m$이고 반직곱의 (8)과 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $G \cong \mathbb{Z}_m \times \mathbb{Z}_2 \cong \mathbb{Z}_{2m}$이다. $b > 1$이면 $b$는 홀수이므로 $b \ge 3$이고 반직곱의 예의 (2)에 의해 $G \cong \mathbb{Z}_a \times D_b$이다.

**(2)** $|G| = 30$이라 하자. [[third-sylow-theorem|실로우 제3 정리]]에 의해 $n_3$은 $10$을 나누고 $n_3 \equiv 1 \pmod 3$이므로 $1$이나 $10$이고, $n_5$는 $6$을 나누고 $n_5 \equiv 1 \pmod 5$이므로 $1$이나 $6$이다.

$n_3 = 10$이고 $n_5 = 6$이라고 하자. $\ell$이 $3$이나 $5$일 때 [[sylow-subgroup|실로우]] $\ell$-부분군은 원소가 $\ell$개이고 $e$가 아닌 원소는 모두 그 생성원이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)), 서로 다른 두 실로우 $\ell$-부분군은 $e$에서만 만나고 $e$가 아닌 원소의 [[order-of-an-element|위수]]는 $\ell$이다. 따라서 $G$에는 위수가 $3$인 원소가 $10 \cdot 2 = 20$개, 위수가 $5$인 원소가 $6 \cdot 4 = 24$개 있다. $20 + 24 = 44 > 30$이므로 모순이다.

그러므로 $n_3 = 1$이거나 $n_5 = 1$이다. [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $3$개인 부분군 $P$와 $5$개인 부분군 $R$이 있고, 실로우 제3 정리의 (3)에 의해 적어도 하나는 정규부분군이다. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $PR$은 부분군이다. $P \cap R$의 원소의 개수는 $3$과 $5$를 나누므로([[lagrange-theorem|라그랑주 정리]]의 (1)) $P \cap R = \{e\}$이고, [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)에 의해 $|PR| = 15$이다. $3 \nmid 4$이므로 [[groups-of-order-pq|위수 pq인 군]]의 (4)에 의해 $PR$은 순환군이다. $[G : PR] = 2$이므로 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규부분군이다.

**(3)** 원소의 개수는 직곱의 (3)과 이면체군의 (4)에서 나온다. 위수가 작은 군의 분류의 (1)에 의해 위수가 $2$인 원소는 제곱이 항등원이고 항등원이 아닌 원소이다. $\mathbb{Z}_{30}$에서 $x + x = 0$인 원소는 유한 순환군의 부분군의 (4)에 의해 $2$개이므로 개수는 $1$이다. $\mathbb{Z}_5$와 $\mathbb{Z}_3$에는 위수가 $2$인 원소가 없으므로(원소의 위수와 군의 위수의 (1)) 가운데 두 군에서 제곱이 항등원인 원소의 첫째 성분은 $[0]$이다. 이면체군의 (6)에 의해 $D_3$, $D_5$, $D_{15}$에는 위수가 $2$인 원소가 $3$, $5$, $15$개 있다. 네 개수가 서로 다르므로 위수가 작은 군의 분류의 (1)에 의해 어느 둘도 동형이 아니다.

**(4)** (2)에 의해 $m = 15$로 두고 (1)을 쓸 수 있다. $ab = 15$이므로 $b$는 $1$, $3$, $5$, $15$ 가운데 하나이고, $G$는 차례로 $\mathbb{Z}_{30}$, $\mathbb{Z}_5 \times D_3$, $\mathbb{Z}_3 \times D_5$, $\mathbb{Z}_1 \times D_{15} \cong D_{15}$와 동형이다.
:::

## 예시와 반례

:::example[원소가 $70$개인 군]
$70 = 2 \cdot 5 \cdot 7$입니다. $n_7$은 $10$을 나누고 법 $7$로 $1$과 합동이므로 $1$이고, 원소가 $7$개인 정규부분군과 $5$개인 부분군의 곱은 원소가 $35$개인 부분군입니다. $5 \nmid 6$이므로 이것은 순환군입니다. 따라서 (1)을 $m = 35$에 쓸 수 있고, 원소가 $70$개인 군은 $\mathbb{Z}_{70}$, $\mathbb{Z}_7 \times D_5$, $\mathbb{Z}_5 \times D_7$, $D_{35}$의 네 가지입니다. 위수가 $2$인 원소는 차례로 $1$, $5$, $7$, $35$개입니다.
:::

:::counterexample[원소가 $42$개인 군]
$42 = 2 \cdot 3 \cdot 7$이지만 이 논법은 통하지 않습니다. $3 \mid 6$이므로 원소가 $21$개인 부분군이 순환군이라는 보장이 없습니다. [[nonabelian-groups-of-order-pq|위수 pq인 아벨군이 아닌 군]]의 $\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3$으로 만든 $\mathbb{Z}_2 \times (\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3)$은 원소가 $42$개입니다. 이 군에서 원소가 $21$개인 부분군은 위수가 홀수인 원소, 곧 첫째 성분이 $[0]$인 원소로만 이루어지므로 순환군이 아닌 $\{[0]\} \times (\mathbb{Z}_7 \rtimes_2 \mathbb{Z}_3)$ 하나뿐입니다. 따라서 이 군은 (1)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[원소가 $30$개인 군의 중심에 원소가 $5$개 있으면 어떤 군인가?]
$\mathbb{Z}_5 \times D_3$입니다. 두 군의 직곱의 [[subgroup-examples|중심]]은 두 중심의 직곱이고, $n$이 홀수이면 $D_n$의 중심은 $\{e\}$입니다([[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)). 따라서 표의 네 군의 중심은 차례로 원소가 $30$, $5$, $3$, $1$개입니다.
:::

:::check[원소가 $30$개인 군에는 원소가 $6$개인 부분군이 늘 있는가?]
있습니다. (2)의 순환 [[subgroup|부분군]] $A$ 안의 원소가 $3$개인 부분군 $P$는 군 전체의 정규부분군이고, 위수가 $2$인 원소 $t$를 잡으면 $P\{e, t\}$가 원소가 $6$개인 부분군입니다. 같은 방법으로 원소가 $10$개인 부분군도 있습니다. $P$가 정규인 것은 [[characteristic-subgroup|특성부분군]]의 (5)의 (ii)와 (3)의 (i)에 따른 것입니다.
:::
