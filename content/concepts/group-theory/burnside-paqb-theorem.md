---
title: 번사이드의 p^a q^b 정리
title_en: Burnside's p^a q^b Theorem
aliases: [번사이드 정리, 번사이드의 pq 정리, Burnside's theorem, Burnside's pq theorem, Burnside's paqb theorem]
kind: theorem
field: group-theory
msc: ["20D10", "20C15"]
level: undergrad
summary: 두 소수 p, q(같아도 된다)와 0 이상인 정수 a, b 에 대하여 원소가 p^a q^b 개인 유한군은 가해군이다. 원소의 개수에 대한 강한 귀납으로, 자명하지도 전체도 아닌 정규부분군이 있으면 그것과 몫군으로 나누고, 없으면 실로우 q-부분군의 중심의 원소의 켤레류가 p 의 거듭제곱 크기라서 앞 정리로 군이 아벨군임을 보인다. 따라서 아벨군이 아닌 유한 단순군의 원소의 개수에는 서로 다른 소인수가 셋 이상 있다.
requires: [well-ordering-principle, strong-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, divisibility, prime-number, euclids-lemma, coprime-divides-product, fundamental-theorem-of-arithmetic, prime-power-divisors, group, subgroup, subgroup-examples, lagrange-theorem, normal-subgroup, quotient-group, conjugacy-class, centralizer-and-normalizer, class-equation, p-group, first-sylow-theorem, center-of-p-group, simple-group, solvable-group, solvable-subgroups-and-images, solvable-group-examples, conjugacy-class-of-prime-power-size, symmetric-group, alternating-group, order-of-symmetric-group, symmetric-group-is-not-solvable, simplicity-of-alternating-group]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Definition 4.18, Theorem 4.20 과 그 증명, p.52–54"
    checked: original
    note: "Theorem 4.20 은 p, q 가 소수이고 a, b ≥ 0 일 때 원소가 p^a q^b 개인 군은 가해군이라고 진술한다. (2)와 같은 진술이고, 출처처럼 p = q 를 허락한다. 가해군의 정의는 Definition 4.18(p.52)의 정규부분군의 사슬이다. 출처의 증명(p.54)은 원소가 p^a q^b 개인 가해군이 아닌 군 가운데 가장 작은 것 G 를 잡아 'Then G is simple' 이라 하고, Theorem 4.23 에 의해 켤레류의 원소의 개수가 1 이거나 pq 로 나누어떨어지므로 류 방정식에서 원소가 하나인 켤레류가 둘 이상, 곧 중심이 자명하지 않아 모순이라고 한다. 이 항목은 가장 작은 반례 대신 원소의 개수에 대한 강한 귀납을 쓰고, 류 방정식 대신 실로우 q-부분군의 중심의 원소 하나의 켤레류를 본다. 출처의 서론(p.6)도 이 정리를 소개하며, 진술에 표현이 나오지 않고 표현을 쓰지 않는 군론의 증명은 훨씬 어렵다고 적는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, 장 첫머리와 Theorem 16.4 와 그 증명, p.73–75"
    checked: original
    note: "Theorem 16.4 는 p, q 가 서로 다른 소수일 때 원소가 p^a q^b 개인 군은 가해군이라고 진술한다. 이 항목의 (2)는 p = q 도 허락하고, 그 경우는 p-군이 가해군이라는 것이다. 출처의 증명은 a + b 에 대한 귀납이고, 실로우 q-부분군 Q 의 중심의 원소 t ≠ 1 을 잡아 [G : C_G(t)] = p^{a−l} 을 얻은 뒤, G = C_G(t) 이면 Z(G) 가 자명하지 않은 정규부분군이고 아니면 Proposition 16.3 에 의해 단순군이 아니라고 하고, 정규부분군 N 과 G/N 에 귀납 가정을 쓴다. 이 항목의 증명의 길과 같다. 출처는 G = C_G(t) 인 경우에 'Z(G) is a non-trivial normal subgroup and G is not simple' 이라고 쓴다. Z(G) = G 이면 이 정규부분군은 G 자신이므로, 이 항목은 그 경우를 'G 는 아벨군이라서 가해군'으로 따로 다룬다. p-군이 가해군이라는 것은 출처에서 Exercise 16.1 의 (6)(p.73)이다. 장 첫머리(p.73)는 일반적으로 서로 다른 소수 셋으로 나누어떨어지는 위수의 군은 가해군이 아닐 수 있다며 A_5 를 떠올리라고 한다. 예시 '교대군 A₅'와 같은 대상이다. 장 끝(p.75)은 Feit–Thompson 정리를 들어 아벨군이 아닌 유한 단순군은 원소의 개수가 짝수라고 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
군과 유한군은 [[group|군]], 정규부분군은 [[normal-subgroup|정규부분군]], 단순군은 [[simple-group|단순군]], 가해군은 [[solvable-group|가해군]]의 것이다. 소수는 [[prime-number|소수]], $0$ 이상인 정수 $j$에 대한 $p^j$(특히 $p^0 = 1$)와 나누어떨어짐 $a \mid b$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

아래에서 $p$와 $q$는 소수이다. $p = q$여도 된다.

1. (소인수가 $p$, $q$뿐인 수) $n$이 자연수이고 $n$을 나누는 모든 소수가 $p$이거나 $q$이면, $n = p^i q^j$인 $0$ 이상인 정수 $i$, $j$가 있다. 특히 $a$, $b$가 $0$ 이상인 정수이면 $p^a q^b$의 모든 양의 약수는 $p^i q^j$($i, j \ge 0$) 꼴이다.
2. (번사이드 정리) $a$, $b$가 $0$ 이상인 정수이고 $G$가 $|G| = p^a q^b$인 유한군이면 $G$는 가해군이다.
3. (단순군) $a$, $b$가 $0$ 이상인 정수이고 $G$가 $|G| = p^a q^b$인 단순군이면, $G$는 아벨군이고 $|G|$는 소수이다.
4. (아벨군이 아닌 단순군) $G$가 아벨군이 아닌 유한 단순군이면, $|G|$를 나누는 서로 다른 소수가 셋 있다.
:::

:::english
Let $p$ and $q$ be primes (possibly equal).

1. (Numbers with prime factors $p$, $q$ only) If $n$ is a positive integer and every prime dividing $n$ is $p$ or $q$, then $n = p^i q^j$ for some integers $i, j \ge 0$. In particular every positive divisor of $p^a q^b$ has this form.
2. (Burnside's theorem) If $a, b \ge 0$ and $G$ is a finite group with $|G| = p^a q^b$, then $G$ is solvable.
3. (Simple groups) If $G$ is a simple group with $|G| = p^a q^b$, then $G$ is abelian and $|G|$ is prime.
4. (Nonabelian simple groups) If $G$ is a nonabelian finite simple group, then at least three distinct primes divide $|G|$.
:::

## 직관

$\{e\}$도 $G$도 아닌 정규부분군 $N$이 있으면 $G$를 $N$과 몫군 $G/N$으로 나눌 수 있고, 둘 다 가해군이면 $G$도 가해군입니다([[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (5)). $N$과 $G/N$의 원소의 개수는 $|G|$의 약수라서 다시 $p^i q^j$ 꼴이고 더 작으므로, 원소의 개수에 대한 귀납이 돌아갑니다. 그래서 남는 것은 나눌 수 없는 군, 곧 단순군입니다.

$p = q$이거나 $a$, $b$ 가운데 하나가 $0$이면 $G$는 하나의 소수에 대한 $p$-군이라 이미 가해군이므로, $p \ne q$이고 $a, b \ge 1$이라 합시다. 단순군 $G$에서 원소가 $q^b$개인 실로우 $q$-부분군 $Q$를 잡고, 그 중심에서 $e$가 아닌 원소 $t$를 고릅니다. $Q$의 모든 원소가 $t$와 교환되므로 $Q$는 $t$의 중심화 부분군 안에 있고, 그래서 $t$의 켤레류의 원소의 개수 $[G : C_G(t)]$는 $q$를 인수로 갖지 않는 $|G|$의 약수, 곧 $p$의 거듭제곱입니다. 그 지수가 $1$ 이상이면 [[conjugacy-class-of-prime-power-size|원소의 개수가 소수의 거듭제곱인 켤레류]]에 의해 $G$는 단순군이 아닙니다. 지수가 $0$이면 $t$가 중심에 있으므로 중심이 $\{e\}$가 아닌 정규부분군이고, 단순군에서는 그것이 $G$ 전체, 곧 $G$가 아벨군입니다.

표현론이 쓰이는 곳은 켤레류에 관한 앞 항목 하나뿐입니다. 정리의 진술에는 표현이 나오지 않습니다.

## 증명

:::idea
(1)은 소인수분해의 셈입니다. (2)는 $|G|$에 대한 강한 귀납으로, 자명하지도 전체도 아닌 정규부분군이 있으면 그것과 몫군에 귀납 가정을 쓰고, 없으면 단순군이므로 실로우 $q$-부분군의 중심의 원소의 켤레류를 봅니다. (3)은 가해열에서 처음으로 $G$가 되는 자리를 보고, (4)는 (1)과 (3)의 대우입니다.
:::

:::hint
(2)의 단순군인 경우에서 $|C_G(t)| = q^b w$로 쓰면 $p^a = [G : C_G(t)] \cdot w$가 됩니다. $[G : C_G(t)]$는 $p^a$의 약수입니다.
:::

:::proof
**(1).** $n = p^r m$이고 $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 있다. $\ell$이 $m$을 나누는 소수이면 $m \mid n$이므로 $\ell \mid n$이고, 가정에 의해 $\ell = p$이거나 $\ell = q$이다. $\ell = p$이면 $p \mid m$이 되어 어긋나므로 $\ell = q$이다. 같은 항목의 (6)을 소수 $q$와 $m$에 쓰면 $m = q^j$인 $0$ 이상인 정수 $j$가 있고, $i = r$로 두면 $n = p^i q^j$이다.

둘째 문장. $d$가 $p^a q^b$의 양의 약수이고 $\ell$이 $d$를 나누는 소수라 하자. 그러면 $\ell \mid p^a q^b$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $\ell \mid p^a$이거나 $\ell \mid q^b$이다. $\ell \mid p^a$이면 $\ell$은 $p^a$의 양의 약수이므로 소수의 거듭제곱과 그 약수의 (3)에 의해 $\ell = p^u$인 $u$가 있고, $\ell$이 소수이므로 같은 항목의 (6)에 의해 $u = 1$, 곧 $\ell = p$이다. 마찬가지로 $\ell \mid q^b$이면 $\ell = q$이다. 앞 문단을 $d$에 쓰면 된다.

**(2).** $p$와 $q$를 정해 두고, 자연수 $M$에 대한 명제

> $B_M$: $|G| = M$인 모든 유한군 $G$에서, $M = p^a q^b$인 $0$ 이상인 정수 $a$, $b$가 있으면 $G$는 가해군이다

를 [[strong-induction|강한 귀납법]]으로 보인다.

*기초 단계.* $|G| = 1$이면 $G = \{e\}$이고 [[solvable-group|가해군]]의 (2)에 의해 가해군이다.

*귀납 단계.* $k \ge 1$이고 $B_1, \dots, B_k$가 참이라 하자. $G$가 $|G| = k + 1 = p^a q^b$인 유한군이라 하자. $|G| \ge 2$이므로 $G \ne \{e\}$이다.

*경우 A: $\{e\}$도 $G$도 아닌 정규부분군 $N$이 있다.* [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|G| = [G : N] \cdot |N|$이고, [[quotient-group|몫군]]의 (5)에 의해 몫군 $G/N$은 유한군이며 $|G/N| = [G : N]$이다. $N \ne G$이고 $N \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 $|N| < |G|$이고, $N \ne \{e\}$이며 $e \in N$이므로 같은 항목에 의해 $|N| \ge 2$이다. 따라서 $|G| = [G : N] \cdot |N| \ge 2[G : N]$에서 $[G : N] < |G|$이다. $|N|$과 $|G/N|$은 $p^a q^b$의 양의 약수이므로 (1)에 의해 각각 $p^i q^j$ 꼴이고, $k + 1$보다 작으므로 귀납 가정에 의해 $N$과 $G/N$은 가해군이다. [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (5)에 의해 $G$는 가해군이다.

*경우 B: 그런 정규부분군이 없다.* $G \ne \{e\}$이므로 [[simple-group|단순군]]의 정의에 의해 $G$는 단순군이다. $G$가 아벨군이면 [[solvable-group-examples|가해군의 예]]의 (1)에 의해 가해군이다. $p = q$이거나 $a = 0$이거나 $b = 0$이면 $|G|$는 하나의 소수의 거듭제곱이므로 $G$는 [[p-group|p-군]]이고 가해군의 예의 (4)에 의해 가해군이다.

남은 것은 $p \ne q$, $a \ge 1$, $b \ge 1$이고 $G$가 아벨군이 아닌 경우인데, 이 경우가 일어나지 않음을 보인다. $q^b \mid |G|$이므로 [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $q^b$개인 $G$의 부분군 $Q$가 있다. $Q$는 $q$-군이고 $b \ge 1$이므로 [[center-of-p-group|p-군의 중심]]의 (1)에 의해 $t \ne e$인 $t \in Z(Q)$가 있다. $Q$의 모든 원소는 $t$와 교환되므로 $Q \subseteq C_G(t)$이고, [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 $C_G(t)$는 $G$의 부분군이다. [[subgroup|부분군]]의 (6)에 의해 $Q$는 군 $C_G(t)$의 부분군이므로, 라그랑주 정리의 (1)에 의해 $|C_G(t)| = q^b w$인 자연수 $w$가 있다. $c = [G : C_G(t)]$로 두면 라그랑주 정리의 (1)에 의해 $p^a q^b = c\,q^b w$이고, $q^b \ne 0$이므로 $p^a = c\,w$이다. 따라서 $c$는 $p^a$의 양의 약수이고 소수의 거듭제곱과 그 약수의 (3)에 의해 $c = p^i$인 $0 \le i \le a$가 있다.

[[class-equation|류 방정식]]의 (4)의 (ii)에 의해 $|\operatorname{cl}(t)| = c = p^i$이다. $i \ge 1$이면 [[conjugacy-class-of-prime-power-size|원소의 개수가 소수의 거듭제곱인 켤레류]]의 (4)에 의해 $G$는 단순군이 아니므로 어긋난다. $i = 0$이면 $|\operatorname{cl}(t)| = 1$이므로 류 방정식의 (4)의 (ii)에 의해 $t \in Z(G)$이다. 그러면 $Z(G) \ne \{e\}$이고, $Z(G)$는 [[normal-subgroup|정규부분군]]의 (5)에 의해 $G$의 정규부분군이므로 단순군의 정의에 의해 $Z(G) = G$이다. [[subgroup-examples|부분군의 예와 교집합]]의 (5)에 의해 $G$는 아벨군이므로 어긋난다.

어느 경우든 $G$는 가해군이고, $B_{k+1}$이 참이다.

**(3).** $G$가 단순군이고 $|G| = p^a q^b$라 하자. (2)에 의해 $G$의 가해열 $H_0, \dots, H_m$이 있다. $G \ne \{e\}$이므로 $H_0 = \{e\} \ne G = H_m$이다. $\{i : 0 \le i \le m,\ H_i = G\}$는 $m$을 원소로 갖는 $0$ 이상인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 원소 $l$이 있고, $H_0 \ne G$이므로 $l \ge 1$이다. 가해군의 정의에 의해 $H_{l-1}$은 군 $H_l = G$의 정규부분군이고, $l$이 가장 작으므로 $H_{l-1} \ne G$이다. $G$가 단순군이므로 $H_{l-1} = \{e\}$이다. 가해군의 (1)에 의해 모든 $x, y \in G$에서 $xyx^{-1}y^{-1} \in H_{l-1} = \{e\}$이고, 오른쪽에 $yx$를 곱하면 $xy = yx$이다. 따라서 $G$는 아벨군이고, 단순군의 (3)에 의해 $|G|$는 소수이다.

**(4).** $G$가 아벨군이 아닌 유한 단순군이라 하고, $|G|$를 나누는 서로 다른 소수 셋이 없다고 하자. 단순군이므로 $G \ne \{e\}$, 곧 $|G| \ge 2$이고, [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 (1)에 의해 $|G|$를 나누는 소수 $p$가 있다. $|G|$를 나누는 모든 소수가 $p$이면 $q = p$로 둔다. 그렇지 않으면 $|G|$를 나누는 소수 $q \ne p$가 있고, 이때 $|G|$를 나누는 모든 소수 $\ell$은 $p$이거나 $q$이다($\ell$이 둘 다 아니면 $p$, $q$, $\ell$이 서로 다른 셋이 된다). 어느 쪽이든 (1)에 의해 $|G| = p^i q^j$이고, (3)에 의해 $G$는 아벨군이다. 이것은 가정에 어긋난다.
:::

## 예시와 반례

:::example[원소가 $12$개인 군]
$12 = 2^2 \cdot 3$이므로 원소가 $12$개인 모든 군은 (2)에 의해 가해군입니다. 예를 들어 [[alternating-group|교대군]]의 (5)의 $A_4$는 원소가 $12$개이고, [[solvable-group-examples|가해군의 예]]의 (3)이 $\{i\} \subseteq V \subseteq A_4$의 가해열을 직접 보여 줍니다.
:::

:::example[교대군 $A_5$]
[[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_5| = 120$이고, 교대군의 (2)에 의해 $[S_5 : A_5] = 2$이므로 라그랑주 정리에 의해 $|A_5| = 60 = 2^2 \cdot 3 \cdot 5$입니다. [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 $A_5$는 단순군입니다. $60$은 소수가 아니므로 [[simple-group|단순군]]의 (3)에 의해 $A_5$는 아벨군이 아닙니다. (4)가 말하는 대로 $60$에는 서로 다른 소인수가 셋 있습니다. [[symmetric-group-is-not-solvable|대칭군은 가해군이 아니다]]의 (3)에 의해 $A_5$는 가해군이 아니므로, (2)에서 소수 둘을 셋으로 바꿀 수는 없습니다.
:::

:::counterexample[소인수가 셋이면 가해군이 아닐 수 있다]
(2)의 "두 소수"를 "세 소수"로 바꾼 명제, 곧 원소가 $p^a q^b r^c$개인 군은 가해군이라는 명제는 거짓입니다. 바로 앞의 $A_5$가 $p = 2$, $q = 3$, $r = 5$, $a = 2$, $b = c = 1$인 반례입니다. 다만 아벨군은 원소의 개수와 상관없이 [[solvable-group-examples|가해군의 예]]의 (1)에 의해 가해군이므로, 이것은 소인수가 셋이면 늘 가해군이 아니라는 말이 아닙니다.
:::

## 확인 질문

:::check[원소가 $200$개인 군은 가해군인가?]
$200 = 2^3 \cdot 5^2$이므로 (2)에 의해 그렇습니다.
:::

:::check[(3)에서 $p = q$이면 무엇을 말하는가?]
$|G| = p^a p^b = p^{a+b}$이므로 원소의 개수가 소수의 거듭제곱인 단순군은 아벨군이고 원소의 개수가 소수라는 말입니다. 이것은 [[simple-group|단순군]]의 (4)가 $p$-군에 대해 말하는 것, 곧 $p^n$에서 $n = 1$이라는 것과 같습니다.
:::
