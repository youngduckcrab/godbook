---
title: 모든 군이 순환군인 원소의 개수
title_en: Orders for Which Every Group Is Cyclic
aliases: [순환수, 원소가 n개인 군이 하나뿐인 n, 번사이드의 순환수 정리, cyclic number, Burnside's cyclic numbers theorem, orders with a unique group]
kind: theorem
field: group-theory
msc: ["20D60", "20D05", "11A25"]
level: undergrad
summary: 원소가 n개인 군이 모두 순환군인 것은 n과 오일러 피 함수의 값이 서로소인 것과 같다. 이 조건은 n이 소수의 제곱으로 나누어떨어지지 않고, n의 한 소인수가 다른 소인수에서 1을 뺀 수를 나누는 일이 없다는 말이다. 증명은 순환군이 아닌 가장 작은 예에서 극대 부분군의 켤레들이 덮는 원소를 센다.
requires: [prime-number, divisibility, divisibility-is-transitive, strong-induction, greatest-common-divisor, common-divisor-divides-gcd, prime-factorization-exists, euclids-lemma, prime-power-divisors, coprime-divisors-product-divides, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-multiplicative, disjoint-union-count, partition, partition-into-equal-blocks, subset-of-finite-set, group, number-groups, subgroup, subgroup-examples, normal-subgroup, quotient-group, lagrange-theorem, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, classification-of-cyclic-groups, group-isomorphism, external-direct-product, group-action-examples, centralizer-and-normalizer, orbit-stabilizer-theorem, cyclic-quotient-by-center, classification-of-finite-abelian-groups, symmetric-group, alternating-group, centralizer-of-a-subgroup, semidirect-product-examples, table-of-groups-of-small-order, maximal-subgroup]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "Burnside's cyclic numbers theorem 의 Introduction 절, Definition, Theorem [Burnside]와 그 증명, cyclic.tex:22–122, 이어지는 언급, cyclic.tex:124–127"
    checked: original
    note: "출처의 정리(52–56)가 (1)이고, 출처는 그런 n 을 'cyclic' 이라 부른다. (2)와 (3)은 출처가 증명 안에서 쓰는 사실을 진술로 올린 것이다. 순환군이 아닌 가장 작은 예의 진부분군과 몫군이 순환군이고, 중심이 자명하고, 극대 부분군이 그 원소의 중심화 부분군이자 자기 정규화 부분군이라는 데까지는 출처와 같은 길이다. 그 뒤 출처는 극대 부분군의 켤레류마다 대표를 하나씩 잡아 n 을 합으로 적고(107–121), 이 항목은 켤레인 극대 부분군의 모임 둘만 써서 n − 1 개보다 많은 원소를 찾는다. 출처는 소수의 제곱이 n 을 나눌 때 C_m 과 C_p 여러 개의 직곱을, 이 항목은 원소가 p 개와 n/p 개인 두 순환군의 직곱을 쓴다. 출처의 예는 2, 3, 15, 255 이고(50), 머리말은 15, 255, 455 를 든다(33). 확인 질문 '원소가 $255$개인 군이 모두 순환군임을 실로우 정리 없이 말할 수 있는가?'의 255 가 그 가운데 하나이다. 머리말(29–30)은 소수 p 에서 원소가 p² 개인 군이 모두 아벨군이라고 적고, 증명 뒤의 언급(124)은 모든 군이 아벨군인 수도 따로 분류되어 있다고 적는다. 반례 '원소가 $n$개인 군이 모두 아벨군이지만 모두 순환군은 아닌 $n = 9$'가 그 두 성질을 가르는 경우이다."
  - ref: judson-abstract-algebra
    loc: "4.5절 Exercises, 연습문제 1 (d) (p.55); 14.2절 Corollary 14.16 (p.172); 15.2절 Theorem 15.10, Example 15.11 (p.184); Example 15.14 (p.185); 15.3절 Reading Questions, 2 (p.187); 15.4절 Exercises, 연습문제 17, 20 (p.187); 15.5절 Table 15.21 (p.189)"
    checked: original
    note: "출처의 Theorem 15.10 은 p < q 인 소수에서 q 가 법 p 로 1 이 아니면 원소가 pq 개인 군이 순환군이라는 것으로, (1)의 n = pq 인 경우이다. Example 15.11 은 15, Example 15.14 는 5·7·47 = 1645, 연습문제 17 은 255 를 다루고, 출처는 실로우 제3 정리와 교환자 부분군을 쓴다. 4장 연습문제 1 (d)는 진부분군이 모두 순환군이면 군도 순환군인지를 묻는다. 직관에서 $S_3$ 을 두고 하는 말이 그 답이 된다. 15.3절의 물음 2 는 원소가 69개인 군이 몇 가지인지를 묻고, 69 = 3·23 은 (1)의 조건을 만족한다. 연습문제 20 은 원소의 개수가 홀수인 가장 작은 비아벨군을 묻는다. 반례 '홀수이고 제곱으로 나누어떨어지지 않지만 조건이 깨지는 $n = 21$'이 그런 군을 든다. 표 15.21 은 원소가 60개 이하인 군의 가짓수를 일부 칸을 물음표로 비워 두고 적은 것이고, 예시 '$n \\le 60$인 경우'의 합성수 가운데 15, 33, 35 의 칸이 1, 51 의 칸이 물음표이다. Corollary 14.16 은 원소가 p² 개인 군이 아벨군이라는 것으로, $n = 9$ 의 반례와 같은 사실이다."
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq), source/main.ptx:9595–9659; 부록 Qualifying Exams, January 2017, Section I: Group Theory, Problem 3, source/main.ptx:28989–29021"
    checked: original
    note: "thm-order-pq 는 소수 p < q 에서 p 가 q − 1 을 나누지 않으면 원소가 pq 개인 군이 순환군 하나뿐이고, 나누면 비아벨군이 하나 더 있다는 것으로, (1)의 n = pq 인 경우를 두 방향 모두 담는다. 증명은 반직곱을 쓴다. Problem 3 은 원소가 3p 개인 군을 다루고, p = 7 이면 반례 '홀수이고 제곱으로 나누어떨어지지 않지만 조건이 깨지는 $n = 21$'과 같은 원소의 개수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 자연수라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]], 소수는 [[prime-number|소수]], 순환군은 [[cyclic-subgroup|순환 부분군]], $(\mathbb{Z}_n, +)$는 [[number-groups|덧셈군]]의 것이다. $n$의 소인수는 $n$을 나누는 소수를 뜻한다.

1. (판정) 원소가 $n$개인 [[group|군]]이 모두 순환군인 것은 정확히 $\gcd(n, \varphi(n)) = 1$일 때이다. 이때 원소가 $n$개인 군은 모두 $\mathbb{Z}_n$과 [[group-isomorphism|동형]]이다.
2. (소인수로 하는 판정) $\gcd(n, \varphi(n)) = 1$인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $p^2 \mid n$인 소수 $p$가 없다.
   - (ii) $n$의 소인수 $p$, $q$ 가운데 $p \mid q - 1$인 것이 없다.
3. (약수) $\gcd(n, \varphi(n)) = 1$이고 자연수 $d$가 $n$을 나누면 $\gcd(n, \varphi(d)) = 1$이고 $\gcd(d, \varphi(d)) = 1$이다.

$n = 1$과 $n = 2$에서는 $\varphi(n) = 1$이고, $n$이 소수이면 $\varphi(n) = n - 1$이다. 따라서 이런 $n$에서는 $\gcd(n, \varphi(n)) = 1$이다.
:::

:::english
Let $n$ be a natural number. Euler's phi function $\varphi$, the greatest common divisor, prime numbers, cyclic groups and the additive group $(\mathbb{Z}_n, +)$ are those of the corresponding entries. A prime factor of $n$ is a prime dividing $n$.

1. (Criterion) Every group with $n$ elements is cyclic if and only if $\gcd(n, \varphi(n)) = 1$. In this case every group with $n$ elements is isomorphic to $\mathbb{Z}_n$.
2. (Criterion by prime factors) $\gcd(n, \varphi(n)) = 1$ if and only if both of the following conditions hold.
   - (i) There is no prime $p$ with $p^2 \mid n$.
   - (ii) There are no prime factors $p$, $q$ of $n$ with $p \mid q - 1$.
3. (Divisors) If $\gcd(n, \varphi(n)) = 1$ and a natural number $d$ divides $n$, then $\gcd(n, \varphi(d)) = 1$ and $\gcd(d, \varphi(d)) = 1$.

For $n = 1$ and $n = 2$ we have $\varphi(n) = 1$, and if $n$ is prime then $\varphi(n) = n - 1$. Hence $\gcd(n, \varphi(n)) = 1$ for these $n$.
:::

## 직관

원소의 개수만 듣고 군을 알아맞힐 수 있는 때가 있습니다. 개수가 소수이면 군은 순환군 하나뿐이고, $15$개여도 그렇습니다. 이 정리는 그런 개수를 모두 가려냅니다.

순환군이 아닌 군을 만드는 방법은 두 가지가 눈에 띕니다. 소수 $p$의 제곱이 $n$을 나누면 $p$의 배수 개의 원소를 갖는 두 순환군을 직곱으로 나란히 놓을 수 있습니다. $n$의 소인수 $p$, $q$가 $p \mid q - 1$이면 원소가 $q$개인 순환군에 원소가 $p$개인 군이 자명하지 않게 작용해서 비아벨군이 생깁니다. 이 정리는 두 방법이 모두 막히면 순환군밖에 없다는 말입니다. $\varphi(n)$은 두 방해물을 한꺼번에 적는 수입니다. $p^2 \mid n$이어도, $p \mid q - 1$이어도 $p$는 $\varphi(n)$을 나눕니다.

막히면 순환군뿐이라는 쪽은 세기로 증명합니다. 순환군이 아닌 가장 작은 군이 있다면 그 극대 부분군은 순환군이고, 서로 다른 둘은 항등원에서만 만납니다. 또 극대 부분군 $M$은 자기 정규화 부분군과 같아서 켤레가 $[G : M]$개나 됩니다. 그 켤레들만으로 군의 절반 이상을 채우는데, 그 바깥에 또 다른 극대 부분군의 켤레들이 절반 이상을 더 차지해야 해서 자리가 모자랍니다.

$\gcd(n, \varphi(n)) = 1$이라는 가정은 귀납을 돌릴 때만이 아니라 $N_G(M) = M$을 얻을 때도 쓰입니다. $S_3$에서는 진부분군이 모두 순환군이고 서로 다른 극대 부분군이 항등원에서만 만나지만, 극대 부분군 $A_3$이 정규부분군이라 켤레가 하나뿐입니다. 그래서 자리가 모자라지 않고, 실제로 $S_3$은 순환군이 아닙니다.

## 증명

:::idea
(2)는 $\varphi$의 곱셈성에서 나온다. (1)의 한 방향은 조건이 깨질 때 순환군이 아닌 군을 직접 만든다. 다른 방향은 $n$에 대한 강한 귀납법이다. 순환군이 아닌 군 $G$가 있다고 하면 $G$의 진부분군은 모두 순환군이고 중심은 $\{e\}$이다. 이때 $M$이 극대 부분군이고 $x \in M$이 $e$가 아니면 $C_G(x) = M$이다. 켤레인 극대 부분군들이 덮는 원소를 센다.
:::

:::hint
(2)와 (3)에서는 먼저 다음을 보이십시오. 자연수 $m$에 대하여 $p^2 \mid m$인 소수 $p$가 없고 소수 $r$이 $\varphi(m)$을 나누면, $r \mid q - 1$인 $m$의 소인수 $q$가 있습니다.
:::

:::hint
(1)에서 원소가 $m$개인 극대 부분군 $M$이 $N_G(M) = M$을 만족하면 $M$의 켤레는 $\frac{n}{m}$개입니다. 이 켤레들이 둘씩 $e$에서만 만난다면 $e$가 아닌 원소를 모두 몇 개 품습니까? 그 수를 $\frac{n}{2}$과 견주어 보십시오.
:::

:::proof
**(2)와 (3)의 준비.** 자연수 $m$에 대하여 다음을 보인다.

(가) $p^2 \mid m$인 소수 $p$가 없고 $r$이 $r \mid \varphi(m)$인 소수이면, $r \mid q - 1$인 $m$의 소인수 $q$가 있다.

$m$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $m = 1$이면 $\varphi(1) = 1$을 나누는 소수가 없으므로 성립한다. $m \ge 2$이고 $m$보다 작은 자연수에서 성립한다고 하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $m$의 소인수 $q$가 있고, $m = qm'$인 자연수 $m'$은 $m' < m$이다. $q^2 \nmid m$이므로 $q \nmid m'$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(q, m') = 1$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 오일러 피 함수의 (4)에 의해 $\varphi(m) = (q - 1)\varphi(m')$이다. $r \mid \varphi(m)$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $r \mid q - 1$이거나 $r \mid \varphi(m')$이다. 앞의 경우 이 $q$가 찾는 소수이다. 뒤의 경우 $m'$을 나누는 수는 $m$도 나누므로 $m'$에도 제곱으로 나누는 소수가 없고, 귀납 가정에 의해 $r \mid q' - 1$인 $m'$의 소인수 $q'$이 있으며 $q'$은 $m$의 소인수이다.

**(2)** 두 조건이 필요하다는 것을 대우로 보인다. $p^2 \mid n$인 소수 $p$가 있으면 소수의 거듭제곱과 그 약수의 (5)에 의해 $n = p^a m$, $a \ge 2$, $p \nmid m$인 정수 $a$와 자연수 $m$이 있다. $\gcd(p^a, m) = 1$이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)과 곱셈성에 의해
$$\varphi(n) = p^{a-1}(p - 1)\varphi(m)$$
이고, $a - 1 \ge 1$이므로 $p \mid \varphi(n)$이다. 따라서 $p$는 $n$과 $\varphi(n)$의 공약수이고 $\gcd(n, \varphi(n)) \ne 1$이다.

(i)이 성립하고 $p \mid q - 1$인 $n$의 소인수 $p$, $q$가 있다고 하자. (가)의 증명에서처럼 $n = qm'$, $\gcd(q, m') = 1$이고 $\varphi(n) = (q - 1)\varphi(m')$이므로 $p \mid \varphi(n)$이다. $p \mid n$이므로 $\gcd(n, \varphi(n)) \ne 1$이다.

거꾸로 (i)과 (ii)가 성립하는데 $\gcd(n, \varphi(n)) \ge 2$라 하자. 이 최대공약수를 나누는 소수 $r$이 있고, $r \mid \varphi(n)$이므로 (가)에 의해 $r \mid q - 1$인 $n$의 소인수 $q$가 있다. $r$도 $n$의 소인수이므로 (ii)와 어긋난다. 따라서 $\gcd(n, \varphi(n)) = 1$이다.

**(3)** (2)에 의해 $n$은 (i)과 (ii)를 만족한다. $d \mid n$이므로 $p^2 \mid d$인 소수 $p$는 없다. $\gcd(n, \varphi(d)) \ge 2$이면 이 수를 나누는 소수 $r$이 있고, (가)에 의해 $r \mid q - 1$인 $d$의 소인수 $q$가 있다. $r$과 $q$는 $n$의 소인수이므로 (ii)와 어긋난다. 따라서 $\gcd(n, \varphi(d)) = 1$이다. $d$와 $\varphi(d)$의 공약수는 $n$과 $\varphi(d)$의 공약수이므로 $\gcd(d, \varphi(d)) = 1$이다.

**(1) 조건이 깨지는 경우.** $\gcd(n, \varphi(n)) \ne 1$이라 하고 원소가 $n$개이고 순환군이 아닌 군을 찾는다. (2)에 의해 (i)이나 (ii)가 성립하지 않는다.

$p^2 \mid n$인 소수 $p$가 있으면 $m = \frac{n}{p}$은 $p$의 배수인 자연수이다. [[external-direct-product|두 군의 직곱]]의 (3)에 의해 $\mathbb{Z}_p \times \mathbb{Z}_m$은 원소가 $n$개이다. $p \mid m$이므로 $\mathbb{Z}_p$에서도 $\mathbb{Z}_m$에서도 모든 원소의 $m$배는 $[0]$이고, 직곱의 모든 원소의 $m$배도 항등원이다. 따라서 모든 원소의 위수가 $m$ 이하이고 $m < n$이므로, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 이 군은 순환군이 아니다.

$p \mid q - 1$인 $n$의 소인수 $p$, $q$가 있으면 $p \le q - 1$이므로 $p \ne q$이다. 두 소수 $p$, $q$는 서로소이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $n = pqm$인 자연수 $m$이 있다. [[semidirect-product-examples|반직곱의 예]]의 (6)에서 소수를 $q$로, $q - 1$의 약수를 $p$로 놓으면 원소가 $qp$개인 비아벨군 $K$를 얻는다. 두 군의 직곱의 (3)과 (7)에 의해 $K \times \mathbb{Z}_m$은 원소가 $n$개이고 아벨군이 아니다. [[cyclic-subgroup|순환 부분군]]의 (7)에 의해 이 군은 순환군이 아니다.

**(1) 조건이 성립하는 경우.** $\gcd(n, \varphi(n)) = 1$이면 원소가 $n$개인 군이 모두 순환군임을 $n$에 대한 강한 귀납법으로 보인다. $n = 1$이면 군은 $\{e\} = \langle e \rangle$이다. $n \ge 2$이고 $n$보다 작은 자연수에서 성립한다고 하자. $G$가 원소가 $n$개이고 항등원이 $e$인 군인데 순환군이 아니라고 하고 모순을 이끌어 낸다.

*부분군과 몫군.* $H$가 $H \ne G$인 $G$의 [[subgroup|부분군]]이면 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H|$는 $n$을 나누고 $|H| < n$이다. (3)과 귀납 가정에 의해 $H$는 순환군이다. 같은 까닭으로 $N \ne \{e\}$가 $G$의 [[normal-subgroup|정규부분군]]이면 원소가 $\frac{n}{|N|}$개인 [[quotient-group|몫군]] $G/N$은 순환군이다.

*중심.* (2)의 (i)에 의해 $p^2 \mid n$인 소수 $p$가 없으므로, $G$가 아벨군이면 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (2)에 의해 순환군이 되어 어긋난다. 따라서 $G$는 아벨군이 아니다. $Z(G)$가 $G$의 중심([[subgroup-examples|부분군의 예]]의 (5))일 때 $Z(G) \ne \{e\}$이면 $G/Z(G)$가 순환군이므로 [[cyclic-quotient-by-center|중심에 대한 몫군이 순환군이면 아벨군이다]]의 (1)에 의해 $G$가 아벨군이 되어 어긋난다. 따라서 $Z(G) = \{e\}$이다.

*극대 부분군과 중심화 부분군.* 극대 부분군은 [[maximal-subgroup|극대 부분군]], $C_G(x)$와 $N_G(M)$은 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이다. $M$이 $G$의 극대 부분군이고 $x \in M$, $x \ne e$라 하자. $M \ne G$는 순환군이므로 아벨군이고 $M \subseteq C_G(x)$이다. $x \notin Z(G)$이므로 그 항목의 (2)에 의해 $C_G(x) \ne G$이고, $M$이 극대이므로
$$C_G(x) = M$$
이다. 따라서 두 극대 부분군 $M$, $M'$에 함께 들어 있고 $e$가 아닌 원소 $x$가 있으면 $M = C_G(x) = M'$이다. 곧 서로 다른 두 극대 부분군의 교집합은 $\{e\}$이다.

*정규화 부분군.* $M$이 $G$의 극대 부분군이고 $m = |M|$이라 하자. $n \ge 2$이므로 $e$가 아닌 $g \in G$가 있고, $G$가 순환군이 아니므로 $\langle g \rangle$는 $\{e\}$도 아니고 $G$도 아닌 부분군이다. 따라서 $\{e\}$는 극대 부분군이 아니고 $m \ge 2$이다. $m \mid n$이므로 (3)에 의해 $\gcd(n, \varphi(m)) = 1$이고, $|N_G(M)|$은 $n$을 나누므로 $\gcd(|N_G(M)|, \varphi(m)) = 1$이다. $M$은 순환군이므로 [[centralizer-of-a-subgroup|부분군의 중심화 부분군과 N/C 정리]]의 (5)에 의해 $N_G(M) = C_G(M)$이다. $e$가 아닌 $x \in M$을 잡으면 $C_G(M) \subseteq C_G(x) = M$이고 $M \subseteq N_G(M)$이므로 $N_G(M) = M$이다.

*세기.* 극대 부분군 $M$에 대하여 $\mathcal{K}_M = \{gMg^{-1} : g \in G\}$로 쓰고, $\mathcal{K}_M$의 어떤 원소에 들어 있고 $e$가 아닌 $G$의 원소 전체의 집합을 $A_M$이라 하자. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (4)의 (i)과 $N_G(M) = M$에 의해 $\mathcal{K}_M$의 원소는 $\frac{n}{m}$개이다. 극대 부분군의 (5)에 의해 $\mathcal{K}_M$의 원소는 모두 극대 부분군이고, [[group-action-examples|군의 작용의 예]]의 (6)의 (i)에 의해 원소가 $m$개씩이다. 서로 다른 둘의 교집합은 $\{e\}$이므로, $\mathcal{K}_M$의 각 원소에서 $e$를 뺀 집합들은 $A_M$의 [[partition|분할]]을 이룬다. [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)에 의해
$$|A_M| = \frac{n}{m}(m - 1) = n - \frac{n}{m}$$
이다. $m \ge 2$이므로 $|A_M| \ge \frac{n}{2}$이다. 또 $M \ne G$이므로 $\frac{n}{m} \ge 2$이고 $|A_M| \le n - 2$이다.

[[maximal-subgroup|극대 부분군]]의 (1)에 의해 극대 부분군 $M$이 있다. $e$가 아닌 $G$의 원소는 $n - 1$개이고 $|A_M| \le n - 2$이므로, $y \ne e$이고 $y \notin A_M$인 $y \in G$가 있다. $G$는 순환군이 아니므로 $\langle y \rangle \ne G$이고, 다시 극대 부분군의 (1)에 의해 $\langle y \rangle \subseteq M'$인 극대 부분군 $M'$이 있다.

$A_M \cap A_{M'} = \emptyset$이다. $z$가 두 집합에 함께 들어 있으면 $z \in gMg^{-1}$이고 $z \in hM'h^{-1}$인 $g, h \in G$가 있다. $z \ne e$이고 두 켤레는 극대 부분군이므로 $gMg^{-1} = hM'h^{-1}$이고, $M' = (h^{-1}g)M(h^{-1}g)^{-1} \in \mathcal{K}_M$이다. 그러면 $y \in M'$이므로 $y \in A_M$이 되어 어긋난다.

위의 어림은 $M'$에도 성립하므로 $|A_{M'}| \ge \frac{n}{2}$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해
$$|A_M \cup A_{M'}| = |A_M| + |A_{M'}| \ge n$$
이다. 그런데 $A_M \cup A_{M'}$은 원소가 $n - 1$개인 $G - \{e\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 어긋난다. 따라서 $G$는 순환군이다.

*동형.* 원소가 $n$개인 순환군은 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $\mathbb{Z}_n$과 동형이다.
:::

## 예시와 반례

:::example[$n \le 60$인 경우]
(2)로 가려내면 $\gcd(n, \varphi(n)) = 1$인 $60$ 이하의 자연수는 $1$과 $17$개의 소수, 그리고 합성수 $15$, $33$, $35$, $51$입니다. 합성수 넷은 $3 \cdot 5$, $3 \cdot 11$, $5 \cdot 7$, $3 \cdot 17$이고, $3$은 $4$, $10$, $16$을, $5$는 $6$을 나누지 않습니다. $31$ 이하에서는 [[table-of-groups-of-small-order|원소가 31개 이하인 군의 표]]의 (2)에서 가짓수가 $1$인 $n$의 줄과 같은 목록입니다.
:::

:::counterexample[홀수이고 제곱으로 나누어떨어지지 않지만 조건이 깨지는 $n = 21$]
$21 = 3 \cdot 7$은 (i)을 만족하지만 $3 \mid 7 - 1$이므로 (ii)를 만족하지 않습니다. $\varphi(21) = 2 \cdot 6 = 12$이고 $\gcd(21, 12) = 3$입니다. [[semidirect-product-examples|반직곱의 예]]의 (6)에서 $p = 7$, $d = 3$으로 놓으면 원소가 $21$개인 비아벨군을 얻습니다. $U(7)$의 원소 $3$개인 부분군은 $\{[1], [2], [4]\}$이고, 이 군은 $\mathbb{Z}_7$에서 $[1]x + K$, $[2]x + K$, $[4]x + K$ 꼴인 함수 $21$개로 이루어집니다.
:::

:::counterexample[원소가 $n$개인 군이 모두 아벨군이지만 모두 순환군은 아닌 $n = 9$]
$9$에서는 (i)이 깨지고, 순환군이 아닌 군은 $\mathbb{Z}_3 \times \mathbb{Z}_3$입니다. 원소가 $31$개 이하인 군의 표의 (3)에 의해 원소가 $9$개인 군은 모두 아벨군입니다. 그러므로 (1)의 조건은 "모두 아벨군이다"라는 조건보다 셉니다.
:::

## 확인 질문

:::check[원소가 $255$개인 군이 모두 순환군임을 실로우 정리 없이 말할 수 있는가?]
$255 = 3 \cdot 5 \cdot 17$이고 $\varphi(255) = 2 \cdot 4 \cdot 16 = 128$입니다. $128$은 $2$의 거듭제곱이고 $255$는 홀수이므로 서로소이고, (1)에 의해 모두 순환군입니다.
:::

:::check[$\gcd(n, \varphi(n)) = 1$인 짝수 $n$은 무엇인가?]
$n = 2$뿐입니다. $n \ge 3$이면 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (5)에 의해 $\varphi(n)$이 짝수이므로, $n$도 짝수이면 $2$가 공약수입니다. 실제로 $n = 2m$이고 $m \ge 2$이면 (2)에 따라 $m$이 짝수일 때는 $4 \mid n$이고, $m$이 홀수일 때는 $n$에 홀수인 소인수 $q$가 있어 $2 \mid q - 1$입니다.
:::

:::check[$S_3$에서 (1)의 증명의 세기는 어디서 어긋나는가?]
$n = 6$이고 $\varphi(6) = 2$이므로 가정이 깨집니다. $S_3$의 극대 부분군 $M = \{i, (1\ 2)\}$에서는 $N_G(M) = M$이고 $|A_M| = 3 = 6 - \frac{6}{2}$로 세기가 맞습니다. 그러나 극대 부분군 $A_3$은 정규부분군이므로 $N_G(A_3) = S_3$이고 켤레가 하나뿐입니다. 그래서 $|A_{A_3}| = 2$로 $\frac{n}{2} = 3$보다 작고, 두 집합이 $e$가 아닌 원소 $5$개를 꼭 채웁니다.
:::
