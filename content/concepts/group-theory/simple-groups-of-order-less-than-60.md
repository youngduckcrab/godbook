---
title: 원소가 60개보다 적은 단순군
title_en: Simple Groups of Order Less Than 60
aliases: [가장 작은 비아벨 단순군, 원소가 60개 미만인 단순군, smallest nonabelian simple group, groups of order less than 60 are solvable]
kind: theorem
field: group-theory
msc: ["20D05", "20D10"]
level: undergrad
summary: 원소가 60개보다 적은 유한군이 단순군인 것은 정확히 원소의 개수가 소수일 때이고, 원소가 60개보다 적은 군은 모두 가해군이다. 아벨군이 아닌 단순군이라면 번사이드 정리에 의해 원소의 개수에 서로 다른 소인수가 셋 있어야 하므로 30개와 42개만 남고, 이 둘은 실로우 정리와 원소 세기로 없앤다. 따라서 원소가 60개인 A₅는 아벨군이 아닌 단순군 가운데 원소가 가장 적고, 가해군이 아닌 군 가운데서도 원소가 가장 적다.
requires: [group, prime-number, divisibility, congruence-modulo-n, simple-group, solvable-group, order-of-an-element, sylow-subgroup, alternating-group, burnside-paqb-theorem, third-sylow-theorem, core-of-a-subgroup, second-sylow-theorem, order-divides-group-order, order-of-cyclic-subgroup, partition, order-of-symmetric-group, coprime-divides-product, disjoint-union-count, subset-of-finite-set, strong-induction, solvable-group-examples, quotient-group, solvable-subgroups-and-images, conjugacy-classes-of-s5-and-a5, simplicity-of-alternating-group, symmetric-group-is-not-solvable]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications 의 Finite Simple Groups 소절, Example 15.15–15.17, p.185; 15.2절, Theorem 15.10, p.184; 15.5절 A Project, 1번, p.189"
    checked: original
    note: "15.5절의 1번은 'Find all simple groups G ( |G| ≤ 60). Do not use the Odd Order Theorem unless you are prepared to prove it.' 라는 과제이고 풀이가 실려 있지 않다. 이 항목의 (2)는 그 가운데 |G| < 60 인 부분의 답이고, |G| = 60 은 다음 항목이 다룬다. Example 15.17(p.185)은 원소가 56개인 군에 실로우 7-부분군이 여덟이면 위수가 7 인 원소가 48개이고 남은 8개가 하나뿐인 실로우 2-부분군이 된다는 셈으로 단순군이 아님을 보인다. 직관 절에서 56 을 없애는 셈이 이것이다. (1)의 셈도 그 예의 셈과 같은 발상이다. Example 15.15 는 원소가 20개인 군이, Example 15.16 은 원소가 소수의 거듭제곱 pⁿ(n > 1)개인 군이, Theorem 15.10 은 원소가 서로 다른 두 소수의 곱인 군이 단순군이 아님을 보인다. 뒤의 것이 예시 '원소가 59개인 군과 58개인 군'의 58 을 포함한다."
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절의 소절 A Wealth of Problems on Simple Groups (subsec-simple-qual) 의 원소가 60개인 단순군과 30개인 군에 관한 연습문제와 풀이, source/main.ptx:8547–8587; Qualifying Exams 부록, January 2019 절의 Section I: Group Theory, Problem 3, source/main.ptx:27741–27781"
    checked: original
    note: "두 곳은 같은 문제이다. 둘째 물음 'Show that there is no simple group of order 30' 의 풀이는 n₅ = 6 이면 위수가 5 인 원소가 24개이고 n₃ = 10 이 되어 원소가 너무 많다는 것이다. 이 항목의 (2)의 증명에서 원소가 30개인 경우를 없애는 셈과 같다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, January 2014 절의 Section I: Group Theory, Problem 1, source/main.ptx:30799–30839"
    checked: original
    note: "'Prove that any group of order 36 has a normal subgroup of order 3 or 9' 라는 문제와 풀이이다. 풀이는 n₃ = 4 일 때 실로우 3-부분군의 잉여류 네 개 위의 작용이 S₄ 로 가는 준동형을 주고 24 < 36 이라서 단사가 아니라고 한다. 예시 '원소가 36개인 군'은 같은 발상으로, 단순군이 아니라는 것까지만 보인다."
  - ref: leinster-galois-theory
    loc: "9.3절 An unsolvable polynomial, p.140"
    checked: original
    note: "절의 첫 문단이 'The smallest non-solvable group is A5 (of order 60).' 라고 증명 없이 적는다. 이 항목의 (4)의 둘째 문장이다."
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절, 예 No Simple Groups of Order 12 (Counting Elements) (ex-no-order-12-simple), source/main.ptx:8226–8258, 예 No Simple Groups of Order 80 (Group Actions) (ex-no-order-80-simple), 8269–8287; 소절 A Wealth of Problems on Simple Groups 의 원소가 p²q 개인 군에 관한 연습문제와 풀이, 8529–8545"
    checked: original
    note: "원소가 12개인 군은 원소를 세어, 80개인 군은 실로우 2-부분군 다섯 위의 작용이 단사가 아니라는 것으로 없앤다. 앞의 셈은 직관 절에서 30 과 56 을 없애는 셈과 같은 발상이고, 뒤의 것은 직관 절의 둘째 방법이다. 연습문제는 p < q 인 소수에 대하여 원소가 p²q 개인 군이 단순군이 아님을 원소를 세어 보이게 한다."
  - ref: chen-napkin
    loc: "Find all groups 장, Sylow theorems 절, Proposition [Triple product of primes]와 그 증명, tex/H113/sylow.tex:59–86; 장 끝의 문제, tex/H113/sylow.tex:298–316"
    checked: original
    note: "명제는 원소가 서로 다른 세 소수의 곱만큼인 군에 정규인 실로우 부분군이 있다는 것이고 원소를 세어 증명한다. (2)의 증명에 나오는 30 과 42 가 이 꼴이다. 문제는 원소가 56개인 단순군이 없다는 것이고, 풀이는 직관 절에서 56 을 없애는 셈과 같다."
  - ref: vendramin-blurbs
    loc: "Berkovich's theorem on subgroups of minimal index 의 Solvable groups 절, Bonus exercise (xca:Robinson:5.4.1), berkovich.tex:118–122, Bonus exercise (xca:less60), 124–127"
    checked: original
    note: "뒤의 문제는 'Prove that groups of order <60 are solvable.' 이고 이 항목의 (3)이다. 앞의 문제는 p, q, r 가 소수일 때 원소가 p^α q 개, p²q² 개, pqr 개인 군이 가해군임을 보이라는 것이다. (2)의 증명에 나오는 30 과 42 가 pqr 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한군과 $|G|$는 [[group|군]], 소수는 [[prime-number|소수]], 나누어떨어짐은 [[divisibility|나누어떨어짐]], 합동은 [[congruence-modulo-n|합동]], 단순군은 [[simple-group|단순군]], 가해군은 [[solvable-group|가해군]]의 것이다. 원소의 위수는 [[order-of-an-element|원소의 위수]], 실로우 $p$-부분군과 그 개수 $n_p$는 [[sylow-subgroup|실로우 p-부분군]], $A_5$는 [[alternating-group|교대군]]의 것이다.

1. (위수가 $p$인 원소의 개수) $p$가 소수이고 $G$가 유한군이며, $|G| = pm$이고 $p \nmid m$인 자연수 $m$이 있다고 하자. 그러면 $G$에서 위수가 $p$인 원소는 정확히 $(p - 1)\,n_p$개이다.
2. (원소가 $60$개보다 적은 단순군) $G$가 $|G| < 60$인 유한군이라 하자. $G$가 단순군인 것은 정확히 $|G|$가 소수일 때이다. 이때 $G$는 순환군이다.
3. (원소가 $60$개보다 적은 군은 가해군) $G$가 $|G| < 60$인 유한군이면 $G$는 가해군이다.
4. ($A_5$는 가장 작다) $|A_5| = 60$이고, $A_5$는 아벨군이 아닌 단순군이며 가해군이 아니다. 아벨군이 아닌 유한 단순군은 모두 원소를 $60$개 이상 갖고, 가해군이 아닌 유한군도 모두 원소를 $60$개 이상 갖는다.
:::

:::english
1. (Counting elements of order $p$) Let $p$ be a prime and let $G$ be a finite group with $|G| = pm$, where $m$ is a positive integer and $p \nmid m$. Then $G$ has exactly $(p - 1)\,n_p$ elements of order $p$.
2. (Simple groups of order less than $60$) Let $G$ be a finite group with $|G| < 60$. Then $G$ is simple if and only if $|G|$ is prime. In that case $G$ is cyclic.
3. (Groups of order less than $60$ are solvable) Every finite group $G$ with $|G| < 60$ is solvable.
4. ($A_5$ is the smallest) We have $|A_5| = 60$, and $A_5$ is a nonabelian simple group that is not solvable. Every nonabelian finite simple group has at least $60$ elements, and every finite group that is not solvable has at least $60$ elements.
:::

## 직관

아벨군인 단순군은 이미 다 알고 있습니다. 원소의 개수가 소수인 군입니다. 그래서 물음은 아벨군이 아닌 단순군이 처음 나타나는 자리가 어디인가입니다.

[[burnside-paqb-theorem|번사이드의 p^a q^b 정리]]를 쓰면 답이 거의 바로 나옵니다. 아벨군이 아닌 유한 단순군의 원소의 개수에는 서로 다른 소인수가 셋 있어야 하는데, $60$보다 작은 수 가운데 그런 것은 $2 \cdot 3 \cdot 5 = 30$과 $2 \cdot 3 \cdot 7 = 42$뿐입니다. $42$는 실로우 $7$-부분군이 하나뿐이라 안 됩니다. $30$은 자리가 모자라서 안 됩니다. 단순군이려면 위수가 $5$인 원소가 $24$개, 위수가 $3$인 원소가 $20$개 있어야 하는데 둘을 더하면 이미 $30$을 넘습니다.

번사이드 정리의 증명은 표현론을 씁니다. $60$보다 작은 범위에서는 표현론 없이도 됩니다. 원소의 개수가 소수의 거듭제곱인 군은 [[simple-group|단순군]]의 (4)가 처리하고, 나머지 수에는 두 가지 방법을 차례로 씁니다. 첫째, [[third-sylow-theorem|실로우 제3 정리]]의 조건을 만족하는 $n_p$가 $1$뿐인 소인수 $p$가 있으면 단순군이 아닙니다. 둘째, $1$이 아닌 후보 $n_p$가 모두 $|G| \nmid n_p!$이면 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)에 의해 단순군이 아닙니다. 수를 하나씩 넣어 보면 이 두 방법으로 처리되지 않는 것은 $30$과 $56$뿐입니다. $30$은 위의 셈으로 없앱니다. $56$에서는 실로우 $7$-부분군이 여덟이면 위수가 $7$인 원소가 $48$개이고, 남은 $8$개가 하나뿐인 실로우 $2$-부분군이 되므로 역시 단순군이 아닙니다.

(3)은 (2)에서 나옵니다. 단순군이 아닌 군은 더 작은 정규부분군과 몫군으로 나눌 수 있고, 나누기를 거듭하면 마지막에 남는 조각은 원소의 개수가 소수인 군뿐입니다.

## 증명

:::idea
(1)은 위수가 $p$인 원소를 그것이 생성하는 실로우 $p$-부분군에 따라 나누어 셉니다. (2)는 번사이드 정리로 원소의 개수를 $30$과 $42$로 줄이고, $42$는 실로우 제3 정리로, $30$은 (1)로 없앱니다. (3)은 원소의 개수에 대한 강한 귀납법입니다.
:::

:::hint
$|G|$를 나누는 서로 다른 세 소수를 작은 것부터 $p_1 < p_2 < p_3$으로 두고, $p_2 \ge 5$이면 $p_1p_2p_3$이 얼마 이상인지 보세요.
:::

:::hint
원소가 $30$개인 군이 단순군이라면 $n_3$과 $n_5$는 얼마여야 할까요? 위수가 $3$인 원소와 위수가 $5$인 원소를 모두 세어 보세요.
:::

:::proof
$G$의 항등원을 $e$로 쓴다.

**(1).** 가정에 의해 [[sylow-subgroup|실로우 p-부분군]]의 쌍은 $(1, m)$이고, $G$의 실로우 $p$-부분군은 정확히 원소가 $p$개인 부분군이다. [[second-sylow-theorem|실로우 제2 정리]]의 (3)에 의해 $\operatorname{Syl}_p(G)$는 원소를 $n_p$개 갖고 $n_p \ge 1$이다. 위수가 $p$인 $G$의 원소 전체의 집합을 $E$라 하고, $P \in \operatorname{Syl}_p(G)$마다 $E_P = P - \{e\}$로 둔다.

$P \in \operatorname{Syl}_p(G)$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $E_P$의 모든 원소는 위수가 $p$이고 $P$를 생성한다. 따라서 $E_P \subseteq E$이다. 거꾸로 $a \in E$이면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (3)에 의해 $\langle a \rangle$는 원소가 $p$개인 부분군, 곧 실로우 $p$-부분군이고 $a \in E_{\langle a \rangle}$이다. 그러므로 $E$는 집합 $E_P$들의 합집합이다. $a \in E_P$이고 $a \in E_{P'}$이면 $P = \langle a \rangle = P'$이므로, 서로 다른 $P$, $P'$에서 $E_P$와 $E_{P'}$은 서로소이다. $E_P$는 원소를 $p - 1 \ge 1$개 가지므로 공집합이 아니다. 따라서 $\{E_P : P \in \operatorname{Syl}_p(G)\}$는 $E$의 [[partition|분할]]이고, 조각은 $n_p$개이며 각 조각의 원소는 $p - 1$개이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (7)에 의해 $|E| = (p - 1)\,n_p$이다.

**(2).** $|G|$가 소수이면 [[simple-group|단순군]]의 (2)에 의해 $G$는 단순군이고, 원소의 위수와 군의 위수의 (3)에 의해 순환군이다.

거꾸로 $G$가 $|G| < 60$인 단순군이라 하자. $G$가 아벨군이면 단순군의 (3)에 의해 $|G|$는 소수이다. 이제 $G$가 아벨군이 아니라고 가정하고 모순을 보인다.

*$|G|$는 $30$이거나 $42$이다.* [[burnside-paqb-theorem|번사이드의 p^a q^b 정리]]의 (4)에 의해 $|G|$를 나누는 서로 다른 소수 $p_1 < p_2 < p_3$이 있다. 서로 다른 두 소수는 서로소이다. $|G| = p_1a$인 자연수 $a$를 잡으면 $p_2 \mid p_1a$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $p_2 \mid a$이고, $a = p_2b$로 쓰면 $p_3 \mid p_1p_2b$에서 같은 까닭으로 $p_3 \mid p_2b$, 이어서 $p_3 \mid b$이다. 따라서 $|G| = p_1p_2p_3c$인 자연수 $c$가 있다.

$p_1 \ge 2$이므로 $p_2 \ge 3$이다. $p_2 \ne 3$이면 $4$가 소수가 아니므로 $p_2 \ge 5$이고, $6$이 소수가 아니므로 $p_3 \ge 7$이다. 그러면 $|G| \ge 2 \cdot 5 \cdot 7 = 70$이 되어 $|G| < 60$과 어긋난다. 따라서 $p_2 = 3$이고 $p_1 = 2$이다. 이제 $6p_3c < 60$이므로 $p_3c < 10$이다. $p_3$은 $3$보다 크고 $10$보다 작은 소수이므로 $5$이거나 $7$이고, $c \ge 2$이면 $p_3c \ge 10$이므로 $c = 1$이다. 곧 $|G| = 30$이거나 $|G| = 42$이다.

*$|G| = 42$인 경우.* $42 = 7 \cdot 6$이고 $7 \nmid 6$이다. [[third-sylow-theorem|실로우 제3 정리]]의 (1), (2)에 의해 $n_7$은 $6$의 양의 약수이고 $n_7 \equiv 1 \pmod 7$이다. $6$의 양의 약수 $1$, $2$, $3$, $6$ 가운데 $7$을 법으로 $1$과 합동인 것은 $1$뿐이므로 $n_7 = 1$이다. 단순군의 (5)에 의해 $G$는 단순군이 아니다. 모순이다.

*$|G| = 30$인 경우.* $30 = 5 \cdot 6 = 3 \cdot 10$이고 $5 \nmid 6$, $3 \nmid 10$이다. 단순군의 (5)에 의해 $n_5 \ne 1$이고 $n_3 \ne 1$이다. 실로우 제3 정리의 (1), (2)에 의해 $n_5$는 $6$의 양의 약수이고 $5$를 법으로 $1$과 합동이므로 $n_5 = 6$이다. $n_3$은 $10$의 양의 약수 $1$, $2$, $5$, $10$ 가운데 $3$을 법으로 $1$과 합동이므로 $n_3 = 10$이다. (1)에 의해 $G$에는 위수가 $5$인 원소가 $4 \cdot 6 = 24$개, 위수가 $3$인 원소가 $2 \cdot 10 = 20$개 있다. 한 원소의 위수는 하나이므로 두 집합은 서로소이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 그 합집합은 원소를 $44$개 갖는다. 이것은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|G| = 30$ 이하여야 하므로 모순이다.

따라서 $G$는 아벨군이고 $|G|$는 소수이다.

**(3).** 자연수 $M$에 대한 명제

> $B_M$: $M < 60$이면 $|G| = M$인 모든 유한군 $G$는 가해군이다

를 [[strong-induction|강한 귀납법]]으로 보인다.

*기초 단계.* 원소가 하나인 군은 [[solvable-group|가해군]]의 (2)에 의해 가해군이다.

*귀납 단계.* $k \ge 1$이고 $B_1, \dots, B_k$가 참이며 $|G| = k + 1 < 60$이라 하자. $G$가 단순군이면 (2)에 의해 순환군이고, 순환군은 아벨군이므로 [[solvable-group-examples|가해군의 예]]의 (1)에 의해 가해군이다. $G$가 단순군이 아니라고 하자. $G \ne \{e\}$이므로 단순군의 (1)에 의해 $N \ne \{e\}$이고 $N \ne G$인 $G$의 정규부분군 $N$이 있다. 유한집합의 부분집합의 (2)에 의해 $1 < |N| < |G|$이고, [[quotient-group|몫군]]의 (5)에 의해 $|G| = |G/N| \cdot |N|$이므로 $|G/N| < |G|$이다. 귀납 가정에 의해 $N$과 $G/N$은 가해군이고, [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (5)에 의해 $G$는 가해군이다.

**(4).** $|A_5| = 60$은 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (2)이다. $A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이고, [[symmetric-group-is-not-solvable|대칭군은 가해군이 아니다]]의 (3)에 의해 가해군이 아니다. 아벨군은 가해군이므로 $A_5$는 아벨군이 아니다. 아벨군이 아닌 유한 단순군 $G$가 $|G| < 60$이면 (2)에 의해 $G$는 순환군이 되어 아벨군이므로 모순이다. 가해군이 아닌 유한군이 $|G| < 60$일 수 없다는 것은 (3)이다.
:::

## 예시와 반례

:::example[원소가 36개인 군]
원소가 $36$개인 군 $G$가 단순군이 아니라는 것은 (2)에서 바로 나옵니다. $36$은 소수가 아니기 때문입니다. 번사이드 정리를 쓰지 않는 길도 짧습니다. $36 = 3^2 \cdot 4$이므로 $n_3$은 $4$의 양의 약수이고 $3$을 법으로 $1$과 합동입니다. 곧 $n_3 = 1$이거나 $n_3 = 4$입니다. $n_3 = 1$이면 실로우 $3$-부분군이 정규부분군입니다. $n_3 = 4$이고 $P$가 실로우 $3$-부분군이면 [[second-sylow-theorem|실로우 제2 정리]]의 (3)에 의해 $[G : N_G(P)] = 4$입니다. $G$가 단순군이라면 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)에 의해 $36$이 $4! = 24$를 나누어야 하는데 그렇지 않습니다.
:::

:::example[원소가 59개인 군과 58개인 군]
$59$는 소수이므로 원소가 $59$개인 군은 단순군이고 순환군입니다. $58 = 2 \cdot 29$는 소수가 아니므로 원소가 $58$개인 군은 단순군이 아니지만, (3)에 의해 가해군입니다.
:::

:::counterexample[원소가 60개인 군에서는 (2)와 (3)이 성립하지 않는다]
$A_5$는 원소가 $60$개인 단순군인데 $60$은 소수가 아니고, $A_5$는 가해군도 아닙니다. 그래서 (2)와 (3)의 가정 $|G| < 60$을 $|G| \le 60$으로 바꿀 수 없습니다.
:::

:::counterexample[(1)에서 실로우 p-부분군의 원소가 p개라는 가정을 뺄 수 없다]
$A_4$에서 $p = 2$를 봅시다. $|A_4| = 12 = 2^2 \cdot 3$이므로 실로우 $2$-부분군은 원소가 $4$개이고, (1)의 가정 $p \nmid m$이 성립하지 않습니다. [[alternating-group|교대군]]의 (5), (6)에 의해 $A_4$에서 위수가 $2$인 원소는 셋이고 이들은 $V$의 원소입니다. 원소가 $4$개인 부분군의 원소는 위수가 $4$의 약수이므로 모두 $V$에 들어 있고, 따라서 $n_2 = 1$입니다. 식 $(p - 1)\,n_p$의 값은 $1$인데 위수가 $2$인 원소는 셋입니다.
:::

## 확인 질문

:::check[원소가 하나인 군은 (2)와 (3)에서 어떻게 되는가?]
$1$은 소수가 아니고, 원소가 하나인 군은 정의에 의해 단순군이 아니므로 (2)와 맞습니다. 한편 원소가 하나인 군은 가해군이므로 (3)과도 맞습니다.
:::

:::check[원소가 120개보다 적은 군이 가해군이 아니면 단순군인가?]
그렇습니다. $|G| < 120$이고 $G$가 단순군이 아니라고 합시다. $G = \{e\}$이면 가해군입니다. 아니면 $\{e\}$도 $G$도 아닌 정규부분군 $N$이 있습니다. $|G| = |G/N| \cdot |N|$이고 두 인수가 모두 $2$ 이상이므로 두 인수는 모두 $60$보다 작습니다. (3)에 의해 $N$과 $G/N$이 가해군이고, 따라서 $G$도 가해군입니다. $120$에서는 성립하지 않습니다. $S_5$는 원소가 $120$개이고 가해군이 아니지만, $A_5$가 정규부분군이므로 단순군이 아닙니다.
:::
