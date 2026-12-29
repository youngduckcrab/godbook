---
title: 비르코프 표현의 예
title_en: Examples of Birkhoff's Representation
aliases: [비르코프 표현의 예, 약수의 순서격자의 결합 기약원, examples of Birkhoff representation, join-irreducibles of the divisor lattice]
kind: proposition
field: combinatorics
msc: ["06D05", "11A05"]
level: undergrad
summary: 자연수 n의 약수의 순서격자의 결합 기약원은 n을 나누는 소수의 거듭제곱이고, 비르코프의 표현은 약수를 그것을 나누는 소수의 거듭제곱의 집합으로 적는 것이다. 사슬의 표현은 원소가 하나 적은 사슬이다. 분배가 아닌 M₃과 N₅에서는 시작 마디가 원소보다 많다.
requires: [set, subset, power-set, finite-set, number-of-elements-is-unique, prime-number, divisibility, greatest-common-divisor, least-common-multiple, prime-factorization-exists, prime-power-divisors, divisor-pairs, sum-of-two-squares-theorem, partial-order, chain-and-initial-segment, order-preserving-map, covering-relation-and-hasse-diagram, order-lattice, order-lattice-examples, distributive-order-lattice, lattice-of-down-sets, join-irreducible-element, birkhoff-representation-theorem]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, Example 4.2.4, p. 65"
    checked: original
    note: "Example 4.2.4 는 분배 lattice 와 그 결합 기약원의 부분순서집합을 나란히 든다. 원소 n 개인 사슬에는 원소 n − 1 개인 사슬이, 부분집합 전체에는 반사슬이, n 의 약수에는 소수마다 하나씩인 사슬들을 서로 비교되지 않게 모은 것이 대응한다. (1)과 (2)의 내용이 이것이다. 이 자리에 증명은 없다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:21–29"
    checked: original
    note: "1, 2, 3, 5, 6, 10, 15, 30 에 나눔으로 순서를 준 부분순서집합의 도형을 그리게 한다. 예시 '$30$의 약수와 부분집합'과 같은 순서이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
순서격자의 예 $(\operatorname{Div}(n), \mid)$, $M_3$, $N_5$는 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 것이고, $\operatorname{Div}(n)$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], 소수의 거듭제곱 $p^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], "$n$에서 $p$의 지수"는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], $J(P)$는 [[lattice-of-down-sets|시작 마디의 순서격자]], $\operatorname{Ji}(L)$은 [[join-irreducible-element|결합 기약원]], $\varphi_L$은 [[birkhoff-representation-theorem|비르코프의 표현 정리]]의 것이다. 다음이 성립한다.

1. (약수의 순서격자) $n$이 자연수이고 $L = (\operatorname{Div}(n), \mid)$이라 하자.
   - (i) $\operatorname{Ji}(L)$은 $n$을 나누는 $p^k$($p$는 소수, $k$는 자연수) 전체의 집합이다. $p^j, q^k \in \operatorname{Ji}(L)$에 대하여 $p^j \mid q^k$인 것은 정확히 $p = q$이고 $j \le k$일 때이다.
   - (ii) $d$를 $d$를 나누는 소수의 거듭제곱 $p^k$($k \ge 1$) 전체의 집합으로 보내는 함수는 $L$에서 $J(\operatorname{Ji}(L))$로의 순서동형사상이다.
   - (iii) 모든 소수 $p$에서 $n$에서 $p$의 지수가 $1$ 이하이면, $L$은 $n$을 나누는 소수 전체의 집합 $X$에 대한 $(\mathscr{P}(X), \subseteq)$와 순서동형이다.
2. (사슬) $m \ge 0$이 정수이고 $L$이 원소가 $m + 1$개인 사슬이면 $\operatorname{Ji}(L) = L - \{0_L\}$은 원소가 $m$개인 사슬이다.
3. ($M_3$과 $N_5$) $\operatorname{Ji}(M_3) = \{a, b, c\}$이고 이것은 반사슬이며 $|J(\operatorname{Ji}(M_3))| = 8$이다. $\operatorname{Ji}(N_5) = \{a, b, c\}$이고 그 안에서 $x \prec y$인 쌍은 $a \prec b$뿐이며 $|J(\operatorname{Ji}(N_5))| = 6$이다. $M_3$과 $N_5$의 원소는 $5$개이므로, 비르코프의 표현 정리의 (3)에 의해 둘 다 분배가 아니다.
:::

:::english
The lattices $(\operatorname{Div}(n), \mid)$, $M_3$ and $N_5$ are as in the entry on examples and non-examples of lattices, $\operatorname{Div}(n)$ as in the entry on divisor pairs, prime powers $p^k$ as in the entry on powers of a prime and their divisors, and "the exponent of $p$ in $n$" that of the first paragraph of the entry on sums of two squares. Chains are as in the entry on chains and initial segments, order-isomorphic sets as in the entry on order-preserving maps, $J(P)$ as in the entry on the lattice of order ideals, $\operatorname{Ji}(L)$ as in the entry on join-irreducible elements, and $\varphi_L$ as in the entry on Birkhoff's representation theorem. The following hold.

1. (The lattice of divisors) Let $n$ be a natural number and $L = (\operatorname{Div}(n), \mid)$.
   - (i) $\operatorname{Ji}(L)$ is the set of all $p^k$ ($p$ a prime, $k$ a natural number) dividing $n$. For $p^j, q^k \in \operatorname{Ji}(L)$, $p^j \mid q^k$ exactly when $p = q$ and $j \le k$.
   - (ii) The function sending $d$ to the set of all prime powers $p^k$ ($k \ge 1$) dividing $d$ is an order isomorphism from $L$ to $J(\operatorname{Ji}(L))$.
   - (iii) If the exponent of $p$ in $n$ is at most $1$ for every prime $p$, then $L$ is order-isomorphic to $(\mathscr{P}(X), \subseteq)$ for the set $X$ of all primes dividing $n$.
2. (Chains) If $m \ge 0$ is an integer and $L$ is a chain with $m + 1$ elements, then $\operatorname{Ji}(L) = L - \{0_L\}$ is a chain with $m$ elements.
3. ($M_3$ and $N_5$) $\operatorname{Ji}(M_3) = \{a, b, c\}$, which is an antichain, and $|J(\operatorname{Ji}(M_3))| = 8$. $\operatorname{Ji}(N_5) = \{a, b, c\}$, in which the only pair with $x \prec y$ is $a \prec b$, and $|J(\operatorname{Ji}(N_5))| = 6$. Since $M_3$ and $N_5$ have $5$ elements, neither is distributive, by (3) of the entry on Birkhoff's representation theorem.
:::

## 직관

$n$의 약수 $d$를 소인수분해하는 대신, $d$를 나누는 소수의 거듭제곱을 모두 적어 봅니다. $d = 12$이면 $2, 4, 3$입니다. $d$를 나누는 데 $4$가 있으면 $2$도 있으므로 이 목록은 시작 마디이고, 목록에 적힌 수의 최소공배수가 $d$입니다. 최대공약수는 두 목록의 공통 부분, 최소공배수는 두 목록을 합친 것이 됩니다. 비르코프의 표현 정리는 이 익숙한 방법이 유한한 분배 순서격자 모두에서 통한다는 말입니다.

소수의 거듭제곱이 더 쪼개지지 않는 까닭은 약수가 $1, p, p^2, \dots$로 한 줄로 서기 때문입니다. 한 줄로 선 것들 가운데 둘의 상한은 둘 가운데 큰 쪽이므로 $p^k$에 새로 닿을 수 없습니다. 서로 다른 소수가 둘 이상 들어 있는 수는 소수의 거듭제곱 부분과 나머지로 쪼개집니다.

## 증명

:::idea
$p^k$의 약수가 $1, p, \dots, p^k$뿐이라는 것과, 소수 하나의 거듭제곱이 아닌 수는 서로소인 두 진약수의 곱이라는 것을 쓴다. 나머지는 표현 정리에 대입한다.
:::

:::proof
**(1)의 증명.** $L$은 [[order-lattice-examples|순서격자의 예와 순서격자가 아닌 예]]의 (3)에 의해 유한한 순서격자이고 $x \vee y = \operatorname{lcm}(x, y)$, $0_L = 1$이다.

(i): $p^k \in \operatorname{Div}(n)$이고 $k \ge 1$이라 하자. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p^k \ne 1$이다. $p^k = \operatorname{lcm}(x, y)$이고 $x, y \in \operatorname{Div}(n)$이면 $x$와 $y$는 $p^k$의 양의 약수이므로 그 (3)에 의해 $x = p^i$, $y = p^j$($0 \le i, j \le k$)이다. $i \le j$이면 그 (2)에 의해 $x \mid y$이므로 $\operatorname{lcm}(x, y) = y$이고 $p^k = y$이다. $j \le i$이면 $p^k = x$이다. 따라서 $p^k \in \operatorname{Ji}(L)$이다.

거꾸로 $m \in \operatorname{Ji}(L)$이라 하자. $m \ne 1$이므로 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $m$을 나누는 소수 $p$가 있고, 소수의 거듭제곱과 그 약수의 (5)에 의해 $m = p^r m'$, $p \nmid m'$, $r \ge 1$로 쓸 수 있다. 그 (4)에 의해 $\gcd(p^r, m') = 1$이므로 [[least-common-multiple|최소공배수]]의 (5)에 의해 $m = \operatorname{lcm}(p^r, m')$이고, $p^r$과 $m'$은 $m$의 약수이므로 $\operatorname{Div}(n)$에 속한다. $m$이 결합 기약원이므로 $m = p^r$이거나 $m = m'$인데, $p \mid m$이고 $p \nmid m'$이므로 $m = p^r$이다.

$p^j \mid q^k$이고 $j \ge 1$이면 $p \mid q^k$이다. 소수의 거듭제곱과 그 약수의 (3)에 의해 $p$는 $q$의 거듭제곱이고, $p$가 소수이므로 그 (6)에 의해 $p = q$이다. $p = q$일 때 $p^j \mid p^k$인 것은 그 (2)에 의해 정확히 $j \le k$일 때이다.

(ii): [[distributive-order-lattice|분배 순서격자]]의 (3)의 (iii)에 의해 $L$은 분배이므로 [[birkhoff-representation-theorem|비르코프의 표현 정리]]의 (1)에 의해 $\varphi_L$이 순서동형사상이다. $d \in \operatorname{Div}(n)$을 나누는 $p^k$는 $n$도 나누므로, (i)에 의해 $\varphi_L(d)$는 $d$를 나누는 $p^k$($k \ge 1$) 전체의 집합이다.

(iii): 가정과 소수의 거듭제곱과 그 약수의 (5)에 의해 $n$을 나누는 $p^k$($k \ge 1$)는 $k = 1$일 때뿐이므로 (i)에 의해 $\operatorname{Ji}(L) = X$이고, (i)의 둘째 문장에 의해 $X$는 반사슬이다. 비르코프의 표현 정리의 (5)를 쓰면 된다.

**(2)의 증명.** $L$은 공집합이 아닌 유한한 전순서집합이므로 순서격자의 예와 순서격자가 아닌 예의 (4)에 의해 순서격자이고 $x \vee y$는 $x$이거나 $y$이다. 따라서 $p = x \vee y$이면 $p = x$이거나 $p = y$이므로 $0_L$이 아닌 원소는 모두 결합 기약원이다. $0_L$은 결합 기약원이 아니다. 사슬의 부분집합은 사슬이다.

**(3)의 증명.** 순서격자의 예와 순서격자가 아닌 예의 (5)를 쓴다. $M_3$에서 $x \lessdot a$인 $x$는 $0_{M_3}$ 하나뿐이고 $b$, $c$도 그렇다. $a$, $b$, $c$는 모두 $\lessdot 1_{M_3}$이다. [[join-irreducible-element|결합 기약원]]의 (1)의 (i)에 의해 $\operatorname{Ji}(M_3) = \{a, b, c\}$이다. 이것은 반사슬이므로 $J(\operatorname{Ji}(M_3))$은 부분집합 전체이고 원소는 $2^3 = 8$개이다. $N_5$에서 $0_{N_5} \lessdot a$, $a \lessdot b$, $0_{N_5} \lessdot c$이고 $a$, $b$, $c$ 바로 아래에는 이것들뿐이다. $b \lessdot 1_{N_5}$이고 $c \lessdot 1_{N_5}$이므로 $1_{N_5}$은 결합 기약원이 아니다. 따라서 $\operatorname{Ji}(N_5) = \{a, b, c\}$이고 순서는 $a \prec b$뿐이다. 그 시작 마디는 $\emptyset$, $\{a\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$, $\{a, b, c\}$의 $6$개이다. 부분집합 여덟 개 가운데 $b$를 품고 $a$를 품지 않는 $\{b\}$와 $\{b, c\}$만 빠진다.
:::

## 예시와 반례

:::example[$12$의 약수의 표현]
$\operatorname{Div}(12)$의 결합 기약원은 $2$, $4$, $3$이고 순서는 $2 \mid 4$뿐입니다. 약수와 시작 마디의 대응은
$$
\begin{aligned}
1 &: \emptyset, & 2 &: \{2\}, \\
3 &: \{3\}, & 4 &: \{2, 4\}, \\
6 &: \{2, 3\}, & 12 &: \{2, 3, 4\}
\end{aligned}
$$
입니다. $\gcd(4, 6) = 2$는 $\{2, 4\} \cap \{2, 3\} = \{2\}$로, $\operatorname{lcm}(4, 6) = 12$는 $\{2, 4\} \cup \{2, 3\} = \{2, 3, 4\}$로 읽힙니다.
:::

:::example[$30$의 약수와 부분집합]
$30 = 2 \cdot 3 \cdot 5$에서는 소수의 지수가 모두 $1$이므로 $\operatorname{Div}(30)$은 $\{2, 3, 5\}$의 부분집합 전체와 순서동형입니다. 약수는 $8$개이고 $6$은 $\{2, 3\}$에, $1$은 $\emptyset$에 대응합니다. $n = 1$이면 $X = \emptyset$이고 양쪽 모두 원소가 하나입니다.
:::

:::counterexample[같은 결합 기약원의 순서를 가진 서로 다른 순서격자]
$\operatorname{Ji}(N_5)$와 $\operatorname{Ji}(\operatorname{Div}(12))$는 둘 다 "원소 둘인 사슬과 따로 떨어진 원소 하나"여서 순서동형입니다. 그러나 $N_5$의 원소는 $5$개, $\operatorname{Div}(12)$의 원소는 $6$개입니다. 결합 기약원의 부분순서집합이 순서격자를 정한다는 것은 유한한 분배 순서격자들 사이에서 하는 말입니다.
:::

## 확인 질문

:::check[$\operatorname{Div}(n)$이 사슬인 것은 언제인가?]
$n$이 $1$이거나 소수 하나의 거듭제곱일 때입니다. $\operatorname{Div}(n)$이 사슬이면 결합 기약원들도 사슬이므로 (1)의 (i)에 의해 $n$을 나누는 소수는 많아야 하나입니다. 거꾸로 $n = p^r$이면 약수 $1, p, \dots, p^r$은 사슬입니다.
:::

:::check[$\operatorname{Div}(72)$와 $\operatorname{Div}(108)$은 순서동형인가?]
그렇습니다. $72 = 2^3 \cdot 3^2$의 결합 기약원은 $2 \mid 4 \mid 8$과 $3 \mid 9$, $108 = 2^2 \cdot 3^3$의 결합 기약원은 $2 \mid 4$와 $3 \mid 9 \mid 27$입니다. 둘 다 원소 셋인 사슬과 원소 둘인 사슬을 서로 비교되지 않게 모은 것이므로 순서동형이고, 비르코프의 표현 정리의 (2)에 의해 약수의 순서격자도 순서동형입니다.
:::
