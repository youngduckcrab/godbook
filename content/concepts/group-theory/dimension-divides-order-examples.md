---
title: 차원의 나눗셈의 예
title_en: Examples of the Divisibility of Dimensions
aliases: [원소가 p² 개인 군의 기약 지표, 원소가 2p 개인 군의 기약 지표의 차원, 원소가 8개인 군의 기약 지표의 차원, 이면체군 D_p 의 기약 지표의 개수, examples of Frobenius divisibility]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "기약 표현의 차원이 군의 원소의 개수를 나눈다는 것과 차원의 제곱의 합이 군의 원소의 개수라는 것을 함께 써서 작은 군의 기약 지표의 차원을 정한다. 원소가 p² 개인 군의 기약 지표는 모두 1차원 지표이고, 원소가 2p 개인 군(p 는 3 이상인 소수)의 기약 지표의 차원은 1 이나 2 이며, 이면체군 D_p 에서는 1차원 지표가 둘이다. 원소가 8개이고 아벨군이 아닌 군에서는 차원이 1, 1, 1, 1, 2 로 정해지고 켤레류는 다섯 개이다."
requires: [set, finite-set, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, prime-number, well-ordering-principle, even-and-odd, divisibility, greatest-common-divisor, coprime-divides-product, prime-power-divisors, number-groups, group, sum-over-a-finite-set-in-an-abelian-group, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, quaternion-group, group-of-order-p-squared, representation-of-a-group, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, characters-span-class-functions, regular-representation-decomposition, linear-characters, characters-of-finite-abelian-groups, dimension-divides-group-order]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, Theorem 15.7 (p.71); 21장 Representations of a Semidirect Product - Wigner's Little Group Method, 21.1절 Representations of groups of order pq and p3, 첫 문단과 21.1.1 Groups of order pq, Theorem 21.10 (p.98–99), 21.1.2 Groups of order p3 (p.99)"
    checked: original
    note: "출처 Theorem 15.7(p.71)은 기약 표현의 차원 n_i 가 |G| 를 나눈다는 것이고, 이 항목은 그 정리를 기약 표현의 차원은 군의 원소의 개수를 나눈다 항목의 (2)로 인용한다. 21.1절 첫 문단(p.98)은 원소가 p² 개인 군이 아벨군이므로 기약 표현이 모두 1차원이라고 적는다. (1)은 같은 결론을 아벨군이라는 것을 쓰지 않고 차원의 나눗셈과 제곱합으로 얻는다. Theorem 21.10(p.99)은 q | p − 1 인 소수 q, p 에서 원소가 pq 개이고 아벨군이 아닌 군에 1차원 기약 표현이 q 개, q 차원 기약 표현이 (p − 1)/q 개 있다고 진술한다. 출처는 이 정리에 증명을 붙이지 않고, 바로 앞의 Example 21.7 이 교환자 부분군으로 1차원 표현을, Example 21.8 과 Exercise 21.9 가 나머지를 유도 표현으로 얻는 길을 적는다. q = 2 로 두면 원소가 2p 개이고 아벨군이 아닌 모든 군에 대한 진술이고, (3)은 그 가운데 G = D_p 인 경우를 켤레류의 개수로 증명한 것이다. (2)는 아벨군이 아닌 모든 G 에 대해 차원이 1 이나 2 라는 것과 개수의 관계식까지만 진술한다. 21.1.2(p.99)는 원소가 p³ 개이고 아벨군이 아닌 군이 p = 2 이면 D4 나 Q8 이고 그 지표표는 앞에서 보았다고 적은 뒤 p 가 홀수인 경우로 넘어간다. (4)의 (iii)이 그 두 군을 다룬다. 반례 '원소가 $10$개이고 아벨군이 아닌 군에서 (2)가 남기는 두 쌍' 에서 G = D_5 일 때 얻는 (t_1, t_2) = (2, 2) 는 Theorem 21.10 을 q = 2, p = 5 로 둔 것과 같은 결론이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.1절 Groups having Large Abelian Subgroups, Proposition 12.3 (p.56–57), Corollary 12.4 (p.57); 12.2절 Character Table of Some Groups, Example 12.6 (p.57), Example 12.7 (p.57–58), Example 12.8 (p.58), Example 12.11 (p.60), Example 12.12 (p.60)"
    checked: original
    note: "출처 Corollary 12.4(p.57)는 원소가 2n 개인 이면체군 D_n 의 기약 표현의 차원이 1 이나 2 라는 것이고, 출처는 이것을 바로 앞의 Proposition 12.3(p.56–57, 아벨 부분군 A 에 대하여 n_i ≤ |G|/|A|)에서 얻는다. 그 증명은 지표를 쓰지 않고, A 로 제한한 표현의 1차원 불변 부분공간과 A 의 잉여류로 차원을 어림한다. (3)의 D_p 에서 차원이 1 이나 2 라는 결론이 이것과 같다. Example 12.12(p.60)는 n 이 홀수인 D_n 의 켤레류를 {1}, {a^j, a^{−j}}(1 ≤ j ≤ (n − 1)/2), 반사 전체로 적고 교환자 부분군으로 1차원 표현이 2 개라고 적는다. (3)의 t_1 = 2 가 이것과 같고, 이 항목은 교환자 부분군 대신 켤레류의 개수와 제곱합으로 얻는다. 반례 '원소가 $10$개이고 아벨군이 아닌 군에서 (2)가 남기는 두 쌍' 의 D_5 의 켤레류 넷은 Example 12.12 를 n = 5 로 둔 것과 같은 대상이다. Example 12.7(p.57–58, Q8)은 교환자 부분군으로 1차원 표현 넷을 얻고 8 = 1 + 1 + 1 + 1 + n_5² 에서 n_5 = 2 를 얻으며, Example 12.8(p.58, D4)은 교환자 부분군으로 1차원 표현 넷을 얻은 뒤 나머지는 Q8 에서처럼 계산한다고 적고 같은 차원의 지표표를 둔다. (4)의 (iii)이 같은 두 군의 같은 결론이다. Example 12.8 의 표에 적힌 D4 의 켤레류 크기 1, 1, 2, 2, 2 와 Example 12.11(p.60, n 이 짝수인 D_n 의 켤레류)은 예시 'D₄ 의 켤레류 다섯 개'와 같은 대상이다. Example 12.6(p.57)은 S3 에서 1차원 표현 둘을 알고 6 = 1 + 1 + n_3² 에서 n_3 = 2 를 얻는다. 확인 질문 '원소가 $6$개이고 아벨군이 아닌 군의 켤레류는 몇 개인가?'는 이것과 같은 셈을 1차원 지표의 개수를 모르는 채로 한다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.4절 Exercises on Character Table, Exercise 11.32 (1)과 그 힌트 (p.54)"
    checked: original
    note: "출처 Exercise 11.32 (1)(p.54)은 원소가 n 개이고 켤레류가 h 개이며 |G|/|[G, G]| = r 인 군에서 n + 3r ≥ 4h 를 묻고, 힌트는 1차원 기약 지표가 r 개라는 것을 써서 차원의 제곱의 합을 차원이 1 인 것과 2 이상인 것으로 나눠 n ≥ r + 4(h − r) 로 적는다. 증명의 (다)에서 제곱합을 차원이 1 인 것과 2 인 것으로 나눠 t_1 + 4t_2 = |G| 로 적는 것이 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 (p.51); 3.3 Examples, 2번과 3번 (p.35–36); 3.10 Problems, Problem 3.17 (p.43)"
    checked: original
    note: "출처 Theorem 4.16(p.51)은 기약 표현의 차원이 |G| 를 나눈다는 것이고, 이 항목은 기약 표현의 차원은 군의 원소의 개수를 나눈다 항목의 (2)로 인용한다. 3.3절 Examples 의 3번(p.35–36)은 Q8 의 켤레류가 {1}, {−1}, {±i}, {±j}, {±k} 의 다섯이므로 기약 표현이 다섯이고 제곱합이 8 이라서 차원이 1, 1, 1, 1, 2 여야 한다고 적는다. (4)의 (iii)의 Q8 이 같은 결론인데, 이 항목은 켤레류를 늘어놓지 않고 차원의 나눗셈으로 차원을 먼저 정한 뒤 켤레류가 다섯이라는 것을 얻는다. 2번(p.35)은 S3 의 켤레류가 셋이고 d1² + d2² + d3² = 6 이므로 1차원 둘과 2차원 하나라고 적는다. 확인 질문 '원소가 $6$개이고 아벨군이 아닌 군의 켤레류는 몇 개인가?'는 같은 등식을 거꾸로 써서 차원에서 켤레류의 개수를 얻는다. Problem 3.17(p.43)은 원소가 2N 개인 정 N각형의 대칭군의 기약 표현을 N 이 홀수인 경우와 짝수인 경우로 나눠 모두 구하라고 묻는다. (3)은 N 이 홀수인 소수인 경우의 차원과 개수를 구한 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(차원 셈의 경계값 p = 2, 3, Singh 21.1 의 출처 주장 대조)"
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 아벨군은 [[group|군]], 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], 기약 표현과 그 차원은 [[irreducible-representation|기약 표현]]과 [[representation-of-a-group|군의 표현]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], 자연수 $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표와 $u_G$는 [[linear-characters|1차원 지표]]와 [[character-of-a-representation|표현의 지표]]의 것이다. 소수는 [[prime-number|소수]], 거듭제곱 $p^j$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]], 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 이면체군 $D_n$과 그 회전·반사는 [[dihedral-group|이면체군]], 사원수군 $Q_8$은 [[quaternion-group|사원수군]]의 것이다.

**차원별 개수.** 자연수 $k$에 대하여 $d_\chi = k$인 $\chi \in \operatorname{Irr}(G)$의 개수를
$$
t_k = |\{\chi \in \operatorname{Irr}(G) : d_\chi = k\}|
$$
로 쓴다. 이 기호는 이 항목 안에서만 쓴다. 1차원 지표의 (3)에 의해 $t_1$은 $G$의 1차원 지표의 개수이다.

다음이 성립한다.

1. (원소가 $p^2$개인 군) $p$가 소수이고 $|G| = p^2$이면 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi = 1$이다. 따라서 $t_1 = |\operatorname{Irr}(G)| = |\mathcal{K}| = p^2$이다.
2. (원소가 $2p$개인 군) $p$가 $p \ge 3$인 소수이고 $|G| = 2p$라 하자.
   - (i) 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi$는 $1$이거나 $2$이다.
   - (ii) $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$이고 $t_1 + 4t_2 = 2p$이다. 또 $t_1 \ge 2$이고 $4 \mid t_1 - 2$이다.
   - (iii) $G$가 아벨군이 아니면 $t_2 \ge 1$이다.
3. (이면체군 $D_p$) $p$가 $p \ge 3$인 소수이면 $p = 2q + 1$인 자연수 $q$가 있다. 이 $q$에 대하여 $G = D_p$이면 $|\mathcal{K}| = q + 2$, $t_1 = 2$, $t_2 = q$이다. 곧 $D_p$의 기약 지표는 1차원 지표 둘과 $d_\chi = 2$인 것 $q$개이다.
4. (원소가 $8$개인 군) $|G| = 8$이라 하자.
   - (i) 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi$는 $1$이거나 $2$이고, $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$, $t_1 + 4t_2 = 8$이다.
   - (ii) $G$가 아벨군이 아니면 $t_1 = 4$, $t_2 = 1$이고 $|\operatorname{Irr}(G)| = |\mathcal{K}| = 5$이다.
   - (iii) $D_4$와 $Q_8$은 원소가 $8$개이고 아벨군이 아니다. 따라서 두 군 모두 켤레류가 $5$개이고 1차원 지표가 $4$개이며, $d_\chi = 2$인 기약 지표가 하나 있다.
:::

:::english
Let $G$ be a finite group with identity $e$. Abelian groups, the set $\mathcal{K}$ of conjugacy classes, irreducible representations and their dimensions, $\operatorname{Irr}(G)$, the natural number $d_\chi$, one-dimensional characters and $u_G$ are those of the corresponding entries. Primes, powers $p^j$, divisibility $a \mid b$ and the number of elements $|X|$ are those of the corresponding entries. The dihedral group $D_n$ with its rotations and reflections, and the quaternion group $Q_8$, are those of the corresponding entries.

**Counts by dimension.** For a natural number $k$ write
$$
t_k = |\{\chi \in \operatorname{Irr}(G) : d_\chi = k\}|
$$
for the number of $\chi \in \operatorname{Irr}(G)$ with $d_\chi = k$. This symbol is used only in this entry. By (3) of the entry on one-dimensional characters, $t_1$ is the number of one-dimensional characters of $G$.

The following hold.

1. (Groups with $p^2$ elements) If $p$ is a prime and $|G| = p^2$, then $d_\chi = 1$ for every $\chi \in \operatorname{Irr}(G)$. Hence $t_1 = |\operatorname{Irr}(G)| = |\mathcal{K}| = p^2$.
2. (Groups with $2p$ elements) Let $p$ be a prime with $p \ge 3$ and $|G| = 2p$.
   - (i) For every $\chi \in \operatorname{Irr}(G)$, $d_\chi$ is $1$ or $2$.
   - (ii) $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$ and $t_1 + 4t_2 = 2p$. Moreover $t_1 \ge 2$ and $4 \mid t_1 - 2$.
   - (iii) If $G$ is not abelian, then $t_2 \ge 1$.
3. (The dihedral group $D_p$) If $p$ is a prime with $p \ge 3$, there is a natural number $q$ with $p = 2q + 1$. For this $q$, if $G = D_p$, then $|\mathcal{K}| = q + 2$, $t_1 = 2$ and $t_2 = q$. That is, the irreducible characters of $D_p$ are two one-dimensional characters and $q$ characters with $d_\chi = 2$.
4. (Groups with $8$ elements) Let $|G| = 8$.
   - (i) For every $\chi \in \operatorname{Irr}(G)$, $d_\chi$ is $1$ or $2$; moreover $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$ and $t_1 + 4t_2 = 8$.
   - (ii) If $G$ is not abelian, then $t_1 = 4$, $t_2 = 1$ and $|\operatorname{Irr}(G)| = |\mathcal{K}| = 5$.
   - (iii) $D_4$ and $Q_8$ have $8$ elements and are not abelian. Hence each of them has $5$ conjugacy classes and $4$ one-dimensional characters, and has one irreducible character with $d_\chi = 2$.
:::

## 직관

기약 지표의 차원에는 세 가지 제약이 걸려 있습니다. 차원은 $|G|$를 나누고([[dimension-divides-group-order|기약 표현의 차원은 군의 원소의 개수를 나눈다]]), 차원의 제곱을 모두 더하면 $|G|$이며([[regular-representation-decomposition|정칙 표현의 분해]]), 자명한 표현의 지표 $u_G$가 늘 차원 $1$인 기약 지표로 들어 있습니다. 넓이가 $|G|$인 판을 정사각형 타일로 빈틈없이 덮는데, 타일의 한 변은 $|G|$의 약수여야 하고 한 변이 $1$인 타일이 적어도 하나 있어야 하는 것과 같습니다. 타일 하나가 기약 지표 하나, 한 변이 차원, 넓이가 차원의 제곱입니다.

$|G|$가 작으면 이 세 제약만으로 쓸 수 있는 타일이 거의 남지 않습니다. 원소가 $p^2$개이면 한 변이 $p$인 타일 하나가 판 전체를 덮어 버려 한 변이 $1$인 타일이 들어갈 자리가 없고, 한 변이 $p^2$인 타일은 판보다 큽니다. 그래서 모든 타일의 한 변이 $1$입니다((1)). 원소가 $p^2$개인 군은 아벨군이므로([[group-of-order-p-squared|위수 p²인 군]]의 (1)) [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)로도 같은 결론이 나오지만, (1)은 군의 곱셈을 들여다보지 않고 수만 셉니다.

원소가 $2p$개나 $8$개이면 한 변이 $1$이나 $2$인 타일만 남고, 남은 것은 두 종류의 타일을 몇 개씩 쓰는지입니다. 군이 아벨군이 아니면 한 변이 $2$인 타일이 적어도 하나 있어야 하고(유한 아벨군의 지표의 (1)), 원소가 $8$개일 때는 그것으로 개수가 하나로 정해집니다((4)). 원소가 $2p$개일 때는 $p = 3$이면 그것으로 정해지지만, $p = 5$이면 두 가능성이 남습니다(반례 '원소가 $10$개이고 아벨군이 아닌 군에서 (2)가 남기는 두 쌍'). 그때는 켤레류의 개수를 하나 더 알아야 하고, $D_p$에서는 그 개수를 셀 수 있습니다((3)).

## 증명

:::idea
기약 지표마다 차원 $d_\chi$는 $|G|$의 약수이고 $d_\chi^2 \le |G|$이므로, $|G|$의 약수를 늘어놓고 제곱이 $|G|$보다 큰 것을 지운다. 남은 차원이 $1$과 $2$뿐이면 제곱합을 $t_1 + 4t_2 = |G|$로 적고, $t_1 \ge 1$, 아벨군이 아니면 $t_2 \ge 1$, $t_1 + t_2 = |\mathcal{K}|$를 함께 풀어 개수를 정한다.
:::

:::hint
원소가 $p^2$개일 때 $d_\chi = p$인 $\chi$가 하나 있다고 해 봅시다. $\{\chi\}$ 하나만으로 제곱합이 이미 $|G|$가 됩니다. 정칙 표현의 분해의 (4)는 그때 무엇을 말할까요?
:::

:::hint
원소가 $2p$개일 때는 먼저 $d_\chi < p$를 보이고, $\gcd(d_\chi, p) = 1$로 $d_\chi \mid 2$를 얻으세요.
:::

:::proof
아래에서 정수의 순서와 계산은 [[prime-number|소수]]의 진술에서 받아들인 (Z1)–(Z4)와 [[well-ordering-principle]]의 진술에서 받아들인 (Z5)–(Z8), 정수의 계산 법칙과 구체적인 정수 사이의 등식·부등식으로 하고, 정수의 합·곱·차가 정수라는 것은 [[even-and-odd]]에서 받아들인 성질이다. "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)이고, 정수의 합은 [[number-groups|수로 이루어진 군]]의 덧셈군 $(\mathbb{Z}, +)$에서 한다. "분해의 ($k$)"는 정칙 표현의 분해의 ($k$)이다.

**(가) 차원의 세 성질.** $\chi \in \operatorname{Irr}(G)$라 하자. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi_V = \chi$인 $G$의 기약 표현 $(V, \rho)$가 있고, 같은 항목의 (4)에 의해 $d_\chi$는 자연수이며 $\dim_{\mathbb{C}} V = d_\chi$이다. 기약 표현의 차원은 군의 원소의 개수를 나눈다의 (2)에 의해 $d_\chi \mid |G|$이고, 분해의 (5)에 의해 $d_\chi^2 \le |G|$이다.

**(나) 차원이 $1$인 기약 지표.** [[linear-characters|1차원 지표]]의 (3)에 의해 $u_G$는 $G$의 1차원 지표이고 $u_G \in \operatorname{Irr}(G)$, $d_{u_G} = 1$이다. 같은 (3)에 의해 $A_1 = \{\chi \in \operatorname{Irr}(G) : d_\chi = 1\}$은 $G$의 1차원 지표 전체의 집합이므로, $t_1 = |A_1|$은 $G$의 1차원 지표의 개수이다. 기약 지표 전체의 (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 그 부분집합은 모두 유한집합이고 $t_k$가 정해진다. $\{u_G\} \subseteq A_1$이므로 유한집합의 부분집합의 (1)에 의해 $1 \le t_1$이다.

**(다) 차원이 $1$과 $2$뿐일 때의 셈.** 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi$가 $1$이거나 $2$라 하자. $A_2 = \{\chi \in \operatorname{Irr}(G) : d_\chi = 2\}$로 두면 $A_1 \cap A_2 = \emptyset$이고($d_\chi$는 $\chi$마다 하나로 정해진다) $A_1 \cup A_2 = \operatorname{Irr}(G)$이다. 합의 (7)의 (i)에 의해 $|\operatorname{Irr}(G)| = t_1 + t_2$이고, 분해의 (2), 합의 (7)의 (i)과 (4)의 (iii)에 의해
$$
\begin{aligned}
|G| &= \sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 \\
&= \sum_{\chi \in A_1} 1 + \sum_{\chi \in A_2} 4 \\
&= t_1 + 4t_2
\end{aligned}
$$
이다. 또 [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)에 의해 $|\operatorname{Irr}(G)| = |\mathcal{K}|$이다.

**(라) 아벨군이 아닐 때.** $G$가 아벨군이 아니면 유한 아벨군의 지표의 (1)에서 (ii)가 (i)을 주므로 (ii)는 성립하지 않는다. 곧 $d_\chi \ne 1$인 $\chi \in \operatorname{Irr}(G)$가 있다.

**(마) 홀수인 소수.** $p$가 $p \ge 3$인 소수라 하자. even-and-odd 에서 받아들인 성질에 의해 $p$는 짝수이거나 홀수이다. $p = 2a$인 정수 $a$가 있으면 $2 \mid p$이고 $2$는 $p$의 양의 약수이므로, 소수의 정의에 의해 $2$는 $1$이나 $p$이다. $2 \ne 1$이므로 $p = 2$가 되어 $p \ge 3$과 어긋난다. 따라서 $p = 2q + 1$인 정수 $q$가 있다. $q \le 0$이면 (Z2)에 의해 $2q \le 0$이고 $p \le 1$이 되어 어긋나므로, (Z5)와 (Z1)에 의해 $q \ge 1$, 곧 $q$는 자연수이다.

**1의 증명.** $\chi \in \operatorname{Irr}(G)$라 하자. (가)에 의해 $d_\chi$는 $p^2$의 양의 약수이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $d_\chi = p^j$이고 $0 \le j \le 2$인 정수 $j$가 있다.

- $j = 2$이면 소수의 거듭제곱과 그 약수의 (1)의 (ii)에 의해 $d_\chi^2 = p^2 \cdot p^2 = p^4$이고, 같은 항목의 (2)에 의해 $2 < 4$이므로 $p^2 < p^4$이다. 이것은 (가)의 $d_\chi^2 \le p^2$와 (Z5)에 의해 함께 성립하지 않는다.
- $j = 1$이면 $d_\chi = p$이다. $A = \{\chi\}$로 두면 합의 (1)의 (iii)에 의해 $\sum_{\psi \in A} d_\psi^2 = p^2 = |G|$이므로 분해의 (4)에 의해 $A = \operatorname{Irr}(G)$이다. 그런데 (나)에 의해 $u_G \in \operatorname{Irr}(G)$이고 $d_{u_G} = 1$이며, 소수의 거듭제곱과 그 약수의 (2)에 의해 $p \ge 2$이므로 $d_{u_G} \ne d_\chi$, 따라서 $u_G \ne \chi$이고 $u_G \notin A$이다. 이것은 $A = \operatorname{Irr}(G)$와 어긋난다.

따라서 $j = 0$이고 소수의 거듭제곱과 그 약수의 $0$제곱의 정의에 의해 $d_\chi = p^0 = 1$이다. 모든 $\chi$에서 $d_\chi = 1$이므로 $A_1 = \operatorname{Irr}(G)$이고, 분해의 (2)와 합의 (4)의 (iii)에 의해 $p^2 = |G| = \sum_{\chi \in \operatorname{Irr}(G)} 1 = |\operatorname{Irr}(G)| = t_1$이다. 기약 지표는 류함수 공간을 펼친다의 (3)에 의해 $|\mathcal{K}| = |\operatorname{Irr}(G)|$이다.

**2의 증명.** (i) $\chi \in \operatorname{Irr}(G)$이고 $d = d_\chi$라 하자. 먼저 $d < p$이다. $d \ge p$라 하면 $d \ge 1$, $p \ge 1$이므로 (Z3)을 두 번 써서 $d^2 = d \cdot d \ge p \cdot d \ge p \cdot p$이고, $p \ge 3$이므로 (Z3)에 의해 $p \cdot p \ge 3p = 2p + p$이며, $p \ge 1$이므로 (Z7)에 의해 $2p + p > 2p$이다. 그러면 (Z6)에 의해 $d^2 > 2p$가 되어 (가)의 $d^2 \le 2p$와 (Z5)에 의해 어긋난다. 따라서 (Z5)에 의해 $d < p$이다.

다음으로 $g = \gcd(d, p)$로 두면 [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이고 $g \mid p$이므로 $g$는 $p$의 양의 약수이고, 소수의 정의에 의해 $g$는 $1$이나 $p$이다. 또 $g \mid d$이고 $d$는 자연수이므로 소수의 진술에 의해 $g \le d$이고, $d < p$이므로 (Z6)에 의해 $g < p$, 곧 $g \ne p$이다. 따라서 $g = 1$이다. (가)에 의해 $d \mid 2p = p \cdot 2$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수에 관한 정리]]에 의해 $d \mid 2$이다. $d$는 자연수 $2$의 양의 약수이므로 소수의 진술에 의해 $1 \le d \le 2$이고, $d \ne 1$이면 $1 < d$이므로 (Z1)에 의해 $2 \le d$, 곧 $d = 2$이다.

(ii) (i)에 의해 (다)를 쓸 수 있으므로 $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$이고 $t_1 + 4t_2 = 2p$이다. (마)의 $q$로 $p = 2q + 1$이므로
$$
t_1 - 2 = 2p - 4t_2 - 2 = 4(q - t_2)
$$
이고 $q - t_2$는 정수이므로 $4 \mid t_1 - 2$이다. $q - t_2 \le -1$이면 (Z3)에 의해 $4(q - t_2) \le -4$이고 (Z7)에 의해 $t_1 \le -2$가 되어 (나)의 $t_1 \ge 1$과 어긋난다. 따라서 (Z5)와 (Z1)에 의해 $q - t_2 \ge 0$이고, (Z3)과 (Z7)에 의해 $t_1 = 4(q - t_2) + 2 \ge 2$이다.

(iii) $G$가 아벨군이 아니면 (라)에 의해 $d_\chi \ne 1$인 $\chi \in \operatorname{Irr}(G)$가 있고, (i)에 의해 $d_\chi = 2$이므로 $A_2 \ne \emptyset$이다. $\{\chi\} \subseteq A_2$이므로 유한집합의 부분집합의 (1)에 의해 $t_2 \ge 1$이다.

**3의 증명.** $q$가 있다는 것은 (마)이다. $G = D_p$라 하자. [[dihedral-group|이면체군]]의 (4)에 의해 $|D_p| = 2p$이고 같은 항목의 (7)에 의해 $D_p$는 아벨군이 아니므로, 2에 의해 $t_1 + t_2 = |\mathcal{K}|$이고 $t_1 + 4t_2 = 2p = 4q + 2$이다.

$|\mathcal{K}|$를 센다. $p = 2q + 1$이므로 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 (i)에 의해 $D_p$의 켤레류는 목록 $\{e\}$, $\{r^k, r^{-k}\}$($1 \le k \le q$), 반사 전체의 집합의 어느 하나와 같고, 목록의 서로 다른 자리에 적은 집합은 서로 다르다. 그래서 $\{1, \dots, q + 2\}$에서 $\mathcal{K}$로의 함수로서 $1$을 $\{e\}$로, $k + 1$($1 \le k \le q$)을 $\{r^k, r^{-k}\}$로, $q + 2$를 반사 전체의 집합으로 보내는 것은 [[injective-surjective-bijective|전단사]]이다. 따라서 [[finite-set|유한집합]]의 정의와 [[number-of-elements-is-unique]]에 의해 $|\mathcal{K}| = q + 2$이다.

그러면 $t_1 + t_2 = q + 2$이고 $t_1 + 4t_2 = 4q + 2$이므로, (Z7)로 두 등식의 차를 구하면 $3t_2 = 3q$이다. $t_2 < q$이면 (Z1)에 의해 $t_2 + 1 \le q$이고 (Z3)과 (Z7)에 의해 $3t_2 + 3 \le 3q$, 곧 $3t_2 < 3q$이다. $t_2 > q$이면 같은 이유로 $3q < 3t_2$이다. 둘 다 (Z5)에 의해 $3t_2 = 3q$와 어긋난다. 따라서 (Z5)에 의해 $t_2 = q$이고 $t_1 = q + 2 - q = 2$이다.

**4의 증명.** (i) 소수의 거듭제곱과 그 약수의 (1)의 (i)에 의해 $2^1 = 2$, $2^2 = 4$, $2^3 = 8$이다. $\chi \in \operatorname{Irr}(G)$이면 (가)에 의해 $d_\chi$는 $8 = 2^3$의 양의 약수이다. $2$의 양의 약수는 소수의 진술에 의해 $1$ 이상 $2$ 이하이므로 (Z1)에 의해 $1$과 $2$뿐이고, 따라서 $2$는 소수이다. 소수의 거듭제곱과 그 약수의 (3)에 의해 $d_\chi$는 $1$, $2$, $4$, $8$ 가운데 하나이다. $d_\chi = 4$이면 $d_\chi^2 = 16 > 8$이고 $d_\chi = 8$이면 $d_\chi^2 = 64 > 8$이므로, 둘 다 (가)의 $d_\chi^2 \le 8$과 (Z5)에 의해 어긋난다. 따라서 $d_\chi$는 $1$이거나 $2$이고, (다)에 의해 $t_1 + t_2 = |\operatorname{Irr}(G)| = |\mathcal{K}|$, $t_1 + 4t_2 = 8$이다.

(ii) $G$가 아벨군이 아니면 (라)와 (i)에 의해 $d_\chi = 2$인 $\chi$가 있고, $\{\chi\} \subseteq A_2$이므로 유한집합의 부분집합의 (1)에 의해 $t_2 \ge 1$이다. $t_2 \ge 2$이면 (Z3)에 의해 $4t_2 \ge 8$이고 (Z7)에 의해 $t_1 = 8 - 4t_2 \le 0$이 되어 (나)의 $t_1 \ge 1$과 (Z5)에 의해 어긋난다. 따라서 (Z5)와 (Z1)에 의해 $t_2 \le 1$이고, $t_2 \ge 1$과 합치면 [[well-ordering-principle]]의 (L2)에 의해 $t_2 = 1$이다. 그러면 $t_1 = 8 - 4 = 4$이고 $|\operatorname{Irr}(G)| = |\mathcal{K}| = 4 + 1 = 5$이다.

(iii) 이면체군의 (4)와 (7)에 의해 $|D_4| = 2 \cdot 4 = 8$이고 $D_4$는 아벨군이 아니다. [[quaternion-group|사원수군]]의 (3)과 (5)에 의해 $|Q_8| = 8$이고 $Q_8$은 아벨군이 아니다. 두 군에 (ii)를 쓰면 켤레류가 $5$개이고 $t_1 = 4$, $t_2 = 1$이다. (나)에 의해 $t_1$은 1차원 지표의 개수이다. $\blacksquare$
:::

## 예시와 반례

:::example[D₄ 의 켤레류 다섯 개]
(4)의 (iii)은 $D_4$의 켤레류를 늘어놓지 않고 그 개수가 $5$임을 말합니다. 직접 늘어놓아 맞춰 봅시다. $4 = 2 \cdot 2$이므로 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 (ii)를 $q = 2$로 쓰면 $D_4$의 켤레류는 $\{e\}$, $\{r^2\}$, $\{r, r^{-1}\}$($1 \le k \le q - 1$인 $k$는 $1$뿐입니다), $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$이고, 원소의 개수는 차례로 $1$, $1$, $2$, $2$, $2$입니다. 개수는 $5$이고 원소의 개수를 더하면 $8$입니다.

같은 (4)의 (iii)은 $Q_8$의 켤레류도 $5$개라고 말합니다. 이 항목은 $Q_8$의 원소들이 서로 켤레인지 하나하나 따지지 않고, 차원의 나눗셈과 제곱합만으로 이 개수를 얻습니다.
:::

:::counterexample[원소가 $10$개이고 아벨군이 아닌 군에서 (2)가 남기는 두 쌍]
(2)의 조건만으로는 $t_1$, $t_2$가 하나로 정해지지 않을 수 있습니다. $p = 5$이고 $G$가 원소가 $10$개이며 아벨군이 아닌 군이라 합시다. (2)에 의해 $t_1 + 4t_2 = 10$, $t_1 \ge 2$, $t_2 \ge 1$입니다. $t_2 \ge 3$이면 $t_1 = 10 - 4t_2 \le -2$이므로 $t_2$는 $1$이나 $2$이고, 쌍 $(t_1, t_2)$는 $(6, 1)$이거나 $(2, 2)$입니다. 두 쌍 모두 $t_1 \ge 2$와 $4 \mid t_1 - 2$($6 - 2 = 4$, $2 - 2 = 0$)를 만족하므로 (2)의 어느 조건도 둘을 가르지 못합니다.

둘을 가르는 것은 켤레류의 개수입니다. $(6, 1)$이면 $|\mathcal{K}| = 7$, $(2, 2)$이면 $|\mathcal{K}| = 4$입니다. $G = D_5$이면 $5 = 2 \cdot 2 + 1$이므로 (3)을 $q = 2$로 써서 $|\mathcal{K}| = 4$, $(t_1, t_2) = (2, 2)$입니다. 차원의 제곱을 더하면 $1 + 1 + 4 + 4 = 10$입니다.
:::

## 확인 질문

:::check[(2)의 가정에서 p ≥ 3 대신 p = 2 로 두면 어떻게 되는가?]
$2p = 4 = 2^2$이므로 원소가 $4$개인 군은 [[group-of-order-p-squared|위수 p²인 군]]의 (1)에 의해 아벨군입니다. 그래서 (2)의 (iii)의 "아벨군이 아닌 군"은 $p = 2$에서 하나도 없습니다. 원소가 $4$개인 군의 기약 지표의 차원은 (1)을 $p = 2$로 써서 모두 $1$이고 $t_1 = |\mathcal{K}| = 4$입니다. 증명의 $d_\chi < p$ 단계도 $p \ge 3$을 씁니다. $p = 2$이면 $p \cdot p = 4 = 2p$라서 $d_\chi = p = 2$를 $d_\chi^2 \le 2p$로 지울 수 없습니다.
:::

:::check[원소가 $6$개이고 아벨군이 아닌 군의 켤레류는 몇 개인가?]
$3$개입니다. $6 = 2 \cdot 3$이므로 (2)를 $p = 3$으로 씁니다. $t_1 + 4t_2 = 6$, $t_1 \ge 2$, $t_2 \ge 1$이고, $t_2 \ge 2$이면 $t_1 = 6 - 4t_2 \le -2$이므로 $t_2 = 1$, $t_1 = 2$입니다. 따라서 $|\mathcal{K}| = t_1 + t_2 = 3$입니다. 이 셈은 그 군이 $D_3$인지 따지지 않고도 켤레류의 개수를 줍니다.
:::
