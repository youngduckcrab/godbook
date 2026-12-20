---
title: 원소가 pq 개인 비아벨군의 기약 지표
title_en: Irreducible Characters of Nonabelian Groups of Order pq
aliases: [위수 pq 인 군의 표현, 원소가 pq 개인 군의 지표, representations of groups of order pq]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "p < q 가 소수이고 G 가 원소를 pq 개 갖는 아벨군이 아닌 군이면, 원소가 q 개인 부분군 Q 가 교환자 부분군이고, G 의 1차원 지표는 정확히 p 개이며, 나머지 기약 지표는 모두 차원 p 이고 (q − 1)/p 개이다. 따라서 p 는 q − 1 을 나눈다. 차원이 p 인 기약 지표는 모두 Q 의 1차원 지표를 유도한 것이다."
requires: [subset, subset-of-finite-set, divisibility, prime-number, greatest-common-divisor, coprime-divides-product, group, subgroup, lagrange-theorem, normal-subgroup, quotient-group, cyclic-subgroup, order-divides-group-order, commutator-subgroup, groups-of-order-pq, sum-over-a-finite-set-in-an-abelian-group, complex-field, representation-of-a-group, character-of-a-representation, irreducible-characters, regular-representation-decomposition, linear-characters, linear-characters-and-commutator-subgroup, characters-of-finite-abelian-groups, dimension-divides-group-order, induced-representation, character-of-induced-representation, frobenius-reciprocity, frobenius-reciprocity-consequences, number-groups, dihedral-group, character-table-of-dihedral-groups]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "21장 21.1.1 Groups of order pq, Example 21.7, Example 21.8, Exercise 21.9, Theorem 21.10 (p.98–99); 12장 12.2절, Example 12.5 (p.57), Example 12.12 (p.60)"
    checked: original
    note: "출처 21.1.1(p.98)은 원소가 pq 개인 군에서 q < p 로 두고, q ∤ p − 1 이면 그 군이 순환군임을 다른 책에 미루며, q | p − 1 이고 아벨군이 아닌 경우를 다룬다. Theorem 21.10(p.99)은 그런 군이 1차원 기약 표현 q 개와 차원 q 인 기약 표현 (p − 1)/q 개를 갖는다고 진술하고 증명을 적지 않는다. 출처의 p, q 는 이 항목의 q, p 이다. 이 항목은 출처와 달리 p | q − 1 을 가정하지 않고 아벨군이 아니라는 것만 가정하며, p | q − 1 은 (3)에서 결론으로 나온다. 출처 Example 21.7(p.98)의 (5)는 행렬로 만든 그런 군에서 교환자 부분군이 원소 p 개(이 항목의 q 개)인 부분군이고 1차원 표현이 q 개(이 항목의 p 개)라는 것을 연습으로 둔다. 이 항목의 (2)가 같은 결론을 모든 비아벨군에서 보인 것이다. 출처 Example 21.8(p.99)은 원소가 21 개인 군에서 나머지 기약 표현을 원소 p 개인 부분군의 1차원 표현을 유도해 얻는다고 적고, Exercise 21.9 가 그 마지막 단계를 연습으로 둔다. 이 항목의 (4)가 그 단계의 일반형이다. 예시 '원소가 21 개인 비아벨군'은 Example 21.8 과 같은 대상이다. 출처 Example 12.12(p.60)는 n 이 홀수인 D_n 의 1차원 표현이 2 개이고 나머지가 2차원이라고 적는다. 예시 'p = 2 이면 이면체군의 지표표와 맞는다'와 같은 대상이다. 출처 Example 12.5(p.57)는 순환군 Z/nZ 의 표현이 모두 1차원이라고 적는다. 반례 '아벨군이면 결론이 깨진다'의 ℤ₆ 은 그 n = 6 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$p$, $q$는 $p < q$인 [[prime-number|소수]]이고, $G$는 원소를 $pq$개 갖는 유한 [[group|군]]이며 아벨군이 아니다. $e$가 그 항등원이다. $[G : Q]$는 [[lagrange-theorem|라그랑주 정리]], 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 1차원 지표는 [[linear-characters|1차원 지표]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 함수를 유도한 $\operatorname{Ind}_Q^G \lambda$는 [[character-of-induced-representation|유도 표현의 지표]]의 것이다. [[groups-of-order-pq|원소가 pq 개인 군]]의 (1)에 의해 $G$의 원소가 $q$개인 부분군은 정확히 하나이고, 그것을 $Q$로 쓴다.

다음이 성립한다.

1. (차원) $Q$는 $G$의 정규부분군이고 순환군이며 아벨군이다. $[G : Q] = p$이다. 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi$는 $1$이거나 $p$이다.
2. (1차원 지표) $\langle \operatorname{Comm}(G) \rangle = Q$이다. $G$의 1차원 지표는 정확히 $p$개이고, 그것들이 정확히 $d_\chi = 1$인 $\chi \in \operatorname{Irr}(G)$이다.
3. (차원이 $p$인 지표의 개수) $d_\chi = p$인 $\chi \in \operatorname{Irr}(G)$의 개수를 $k$라 하면 $1 + kp = q$이다. 따라서 $p \mid q - 1$이고 $k = (q - 1)/p$이며, $|\operatorname{Irr}(G)| = p + (q - 1)/p$이다.
4. (유도로 얻는다) $\chi \in \operatorname{Irr}(G)$이고 $d_\chi = p$이면 $\operatorname{Ind}_Q^G \lambda = \chi$인 $Q$의 1차원 지표 $\lambda$가 있다.
:::

:::english
Let $p < q$ be primes and $G$ a nonabelian group with $pq$ elements and identity $e$. By (1) of the entry on groups of order $pq$, $G$ has exactly one subgroup with $q$ elements; call it $Q$. Index, commutator subgroup, one-dimensional characters, $\operatorname{Irr}(G)$, $d_\chi$ and induced functions are those of the corresponding entries.

1. (Dimensions) $Q$ is a normal, cyclic, abelian subgroup with $[G : Q] = p$. Every $\chi \in \operatorname{Irr}(G)$ has $d_\chi = 1$ or $d_\chi = p$.
2. (One-dimensional characters) $\langle \operatorname{Comm}(G) \rangle = Q$. $G$ has exactly $p$ one-dimensional characters, and they are exactly the $\chi \in \operatorname{Irr}(G)$ with $d_\chi = 1$.
3. (Number of $p$-dimensional characters) If $k$ is the number of $\chi \in \operatorname{Irr}(G)$ with $d_\chi = p$, then $1 + kp = q$. Hence $p \mid q - 1$, $k = (q - 1)/p$ and $|\operatorname{Irr}(G)| = p + (q - 1)/p$.
4. (Obtained by induction) If $\chi \in \operatorname{Irr}(G)$ and $d_\chi = p$, then $\operatorname{Ind}_Q^G \lambda = \chi$ for some one-dimensional character $\lambda$ of $Q$.
:::

## 직관

$G$에는 원소가 $q$개인 아벨 정규부분군 $Q$가 있고, 그 왼쪽 잉여류는 $p$개뿐입니다. [[frobenius-reciprocity-consequences|상호법칙의 따름정리]]의 (3)은 아벨 부분군의 잉여류의 개수가 기약 표현의 차원의 상한이라고 말하므로 차원은 $p$ 이하이고, 차원이 $|G|$를 나눈다는 정리와 합치면 차원은 $1$과 $p$뿐입니다.

1차원 지표의 개수는 교환자 부분군의 왼쪽 잉여류의 개수 $[G : \langle \operatorname{Comm}(G) \rangle]$이고, $G$가 아벨군이 아니라는 것은 교환자 부분군이 $\{e\}$가 아니라는 말입니다. 몫 $G/Q$는 원소가 $p$개라 아벨군이므로 교환자 부분군은 $Q$ 안에 있고, $Q$의 부분군은 $\{e\}$와 $Q$뿐이므로 교환자 부분군은 $Q$입니다. 나머지는 차원의 제곱의 합이 $|G|$라는 등식의 셈입니다.

## 증명

:::idea
(1)은 상호법칙의 따름정리 (3)과 "차원은 군의 위수를 나눈다", (2)는 "1차원 지표의 개수는 교환자 부분군의 잉여류의 개수", (3)은 $\sum d_\chi^2 = |G|$의 셈입니다. (4)는 차원 $p$인 기약 지표의 제한에 나타나는 $Q$의 기약 지표를 유도하면 차원이 정확히 $p$라는 것에서 나옵니다.
:::

:::proof
**1의 증명.** [[groups-of-order-pq|원소가 pq 개인 군]]의 (1)에 의해 $Q$는 $G$의 정규부분군이다. $|Q| = q$는 소수이므로 [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (3)에 의해 $Q$는 순환군이고, [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 아벨군이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $pq = [G : Q] \cdot q$이고, 같은 (1)의 유일성에 의해 $[G : Q] = p$이다.

$\chi \in \operatorname{Irr}(G)$이고 $d = d_\chi$라 하자. [[frobenius-reciprocity-consequences|상호법칙의 따름정리]]의 (3)을 아벨 부분군 $Q$에 쓰면 $d \le p$이다. $d$를 차원으로 갖는 기약 표현이 있으므로([[irreducible-characters|기약 지표 전체]]의 (4)) [[dimension-divides-group-order|차원은 군의 위수를 나눈다]]의 (2)에 의해 $d \mid pq$이다. $c$가 $d$와 $q$의 양의 공약수이면 $c \mid q$이므로 $c$는 $1$이거나 $q$이고([[prime-number|소수]]), $c \le d \le p < q$이므로 $c = 1$이다. 따라서 [[greatest-common-divisor|최대공약수]]의 정의에 의해 $\gcd(d, q) = 1$이고, [[coprime-divides-product|서로소이면 곱을 나눌 때 다른 인수를 나눈다]]에 의해 $d \mid qp$에서 $d \mid p$이다. $p$는 소수이므로 $d$는 $1$이거나 $p$이다.

**2의 증명.** [[quotient-group|몫군]]의 (5)에 의해 $|G/Q| = [G : Q] = p$이고, $p$가 소수이므로 원소의 위수는 군의 위수를 나눈다의 (3)과 순환 부분군의 (6)에 의해 $G/Q$는 아벨군이다. [[commutator-subgroup|교환자 부분군]]의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq Q$이다. $G$는 아벨군이 아니므로 교환자 부분군의 (4)에 의해 $\langle \operatorname{Comm}(G) \rangle \ne \{e\}$이다. 라그랑주 정리의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle$는 군 $Q$의 부분군이고, 같은 (1)을 $Q$에 쓰면 그 원소의 개수는 $q$를 나눈다. 그 개수는 $1$이 아니고 $q$는 소수이므로 $q$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle \operatorname{Comm}(G) \rangle = Q$이다.

[[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (3)에 의해 $G$의 1차원 지표는 정확히 $[G : Q] = p$개이고, [[linear-characters|1차원 지표]]의 (3)에 의해 그것들은 정확히 $d_\chi = 1$인 $\chi \in \operatorname{Irr}(G)$이다.

**3의 증명.** 기약 지표 전체의 (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이다. $A_1 = \{\chi \in \operatorname{Irr}(G) : d_\chi = 1\}$, $A_p = \{\chi \in \operatorname{Irr}(G) : d_\chi = p\}$로 두면 (1)에 의해 이 둘은 서로소이고 합집합이 $\operatorname{Irr}(G)$이며, (2)에 의해 $|A_1| = p$이고 $|A_p| = k$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (i), (4)의 (iii)에 의해
$$
pq = \sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 = p \cdot 1 + k \cdot p^2
$$
이다. 양변을 $p$로 나누면 $q = 1 + kp$이다. 따라서 $q - 1 = kp$이므로 $p \mid q - 1$이고 $k = (q - 1)/p$이며, $|\operatorname{Irr}(G)| = |A_1| + |A_p| = p + (q - 1)/p$이다.

**4의 증명.** $\chi \in \operatorname{Irr}(G)$이고 $d_\chi = p$라 하자. 상호법칙의 따름정리의 (1)을 부분군 $Q$에 쓰면 $\langle \operatorname{Ind}_Q^G \lambda, \chi \rangle_G \ne 0$인 $\lambda \in \operatorname{Irr}(Q)$가 있다. $Q$는 아벨군이므로 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 $\lambda$는 $Q$의 1차원 지표이다. 1차원 지표의 (2)에 의해 $\lambda$는 $Q$의 $1$차원 표현 $(\mathbb{C}^1, \rho_\lambda)$의 지표이고, [[character-of-induced-representation|유도 표현의 지표]]의 (5)에 의해 $\operatorname{Ind}_Q^G \lambda$는 그 유도 표현의 지표이다. 상호법칙의 따름정리의 (2)를 이 표현에 쓰면, $\psi \in \operatorname{Irr}(G)$마다 $\langle \operatorname{Ind}_Q^G \lambda, \psi \rangle_G = \iota(m_\psi)$인 $0$ 이상인 정수 $m_\psi$에 대하여
$$
\sum_{\psi \in \operatorname{Irr}(G)} m_\psi\, d_\psi = [G : Q] \cdot 1 = p
$$
이다. $m_\chi \ge 1$이고 $d_\chi = p$이므로 $m_\chi d_\chi \ge p$이고, 나머지 항은 $0$ 이상이므로 $m_\chi = 1$이고 $\chi$가 아닌 모든 $\psi$에서 $m_\psi d_\psi = 0$, 곧 $m_\psi = 0$이다. 기약 지표 전체의 (5)에 의해
$$
\operatorname{Ind}_Q^G \lambda = \sum_{\psi \in \operatorname{Irr}(G)} \iota(m_\psi)\, \psi = \chi
$$
이다(합의 항목의 (4)의 (iv)). $\blacksquare$
:::

## 예시와 반례

:::example[p = 2 이면 이면체군의 지표표와 맞는다]
$q$가 홀수인 소수이면 [[dihedral-group|이면체군]] $D_q$는 원소가 $2q$개이고 그 (7)에 의해 아벨군이 아닙니다. 이 정리는 $D_q$의 1차원 지표가 $2$개이고 나머지 기약 지표가 차원 $2$로 $(q - 1)/2$개라고 말합니다. $q = 2m + 1$로 두면 [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (5)의 (i)은 $\operatorname{Irr}(D_q) = \{u_{D_q}, \varepsilon\} \cup \{\psi_j : 1 \le j \le m\}$이고 $\psi_j$의 차원이 $2$라고 하므로 같은 수입니다. $q = 3$이면 $S_3$과 같은 크기의 군이고, 기약 지표는 $1$차원 둘과 $2$차원 하나입니다.
:::

:::example[원소가 21 개인 비아벨군]
$p = 3$, $q = 7$이면 $3 \mid 6$이므로 (3)은 모순 없이 "$1$차원 지표 $3$개, $3$차원 기약 지표 $2$개, 모두 $5$개"를 줍니다. 차원의 제곱의 합은 $3 + 2 \cdot 9 = 21$입니다. 이런 군이 실제로 있다는 것과 그 기약 지표의 값은 이 단원 뒤쪽의 항목인 유도로 만든 기약 표현의 예에서 $\mathbb{Z}_7$ 위의 일차함수로 만든 모형으로 계산합니다.
:::

:::counterexample[아벨군이면 결론이 깨진다]
$(\mathbb{Z}_6, +)$는 원소가 $6 = 2 \cdot 3$개이고 $2 \mid 3 - 1$이지만 아벨군입니다([[number-groups|수로 이루어진 군]]). [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 그 기약 지표는 모두 $1$차원이고 $6$개이므로 (2)와 (3)이 말하는 "1차원 $2$개, $2$차원 $1$개"가 아닙니다. $p \mid q - 1$만으로는 부족하고 아벨군이 아니라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$p \nmid q - 1$이면 이 정리에서 무엇을 알 수 있는가?]
(3)에 의해 원소가 $pq$개인 비아벨군에서는 늘 $p \mid q - 1$이므로, $p \nmid q - 1$이면 원소가 $pq$개인 군은 모두 아벨군입니다. [[groups-of-order-pq|원소가 pq 개인 군]]의 (4)가 말하는 "그런 군은 순환군이다"보다 약한 결론을 표현론으로 다시 얻은 것입니다.
:::

:::check[(2)에서 $G$의 1차원 지표는 $Q$ 위에서 어떤 값을 갖는가?]
[[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (1)에 의해 1차원 지표는 교환자 부분군 위에서 값이 $1$이고, (2)에 의해 교환자 부분군은 $Q$이므로 $Q$의 모든 원소에서 값이 $1$입니다.
:::
