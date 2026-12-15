---
title: 소수 전체의 집합은 무한집합이다
title_en: The Set of Primes Is Infinite
aliases: [소수의 무한성, 소수는 무한히 많다, infinitude of primes, infinitely many primes]
kind: theorem
field: number-theory
msc: ["11A41"]
level: undergrad
summary: 자연수 가운데 소수인 것 전체의 집합은 유한집합이 아니다. 또 모든 정수 N 에 대하여 N 보다 큰 소수가 있다. 정수론 입문의 "서로 다른 소수 n 개가 있으면 그 어느 것과도 다른 소수가 있다"를 유한집합의 정의에 맞춰 읽은 것이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, divisibility, even-and-odd, prime-number, well-ordering-principle, finite-set, subset-of-finite-set, adding-or-removing-an-element, infinitely-many-primes, proof-by-contradiction]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 1.2.1 소절 There Are Infinitely Many Primes, Theorem 1.2.1 과 그 증명 (p.11); 1.2.3 소절 The Largest Known Prime (pp.12–13)
    checked: original
    note: "출처 Theorem 1.2.1(Euclid)의 진술은 'There are infinitely many primes.' 이고, 증명은 서로 다른 소수 p1, …, pn 이 있다고 하고 N = p1p2⋯pn + 1 의 소인수가 새 소수라는 것을 보인다. 출처는 '무한히 많다'를 유한집합의 정의에 맞춰 따로 풀어 쓰지 않는다. 이 항목의 (1)은 그 증명이 보인 것(정수론 입문의 '소수는 무한히 많다' 항목의 진술)에서 유한집합의 정의로 넘어가는 한 걸음을 적은 것이다. 1.2.3 소절(p.13)은 알려진 가장 큰 소수 p 를 들고 'Euclid's theorem implies that there definitely are infinitely many primes bigger than p' 라 적으며, 이것은 (2)와 같은 내용이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수는 [[prime-number|소수]]의 것이고, 유한집합, 무한집합, "원소를 $n$개 갖는다"와 $\{1, \dots, n\}$은 [[finite-set|유한집합]]의 것이다. 자연수 가운데 소수인 것 전체의 집합을 이 항목 안에서 $T = \{p \in \mathbb{N} : p\text{는 소수}\}$로 쓴다.

1. (무한집합) $T$는 무한집합이다.
2. (어떤 수보다도 큰 소수) 모든 정수 $N$에 대하여 $N < p$인 소수 $p$가 있다.
:::

:::english
Primes are as in the entry on prime numbers, and finite sets, infinite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets. In this entry write $T = \{p \in \mathbb{N} : p \text{ is prime}\}$ for the set of all natural numbers that are prime.

1. (Infinite set) $T$ is an infinite set.
2. (Primes beyond any number) For every integer $N$ there is a prime $p$ with $N < p$.
:::

## 직관

정수론 입문의 [[infinitely-many-primes|소수는 무한히 많다]]는 "소수를 몇 개 늘어놓든 그 목록에 없는 소수가 있다"는 문장입니다. 유한집합은 $1$번부터 $n$번까지 번호를 빠짐없이 붙일 수 있는 집합이므로, 소수 전체에 번호를 붙였다고 하면 그 번호 매김이 곧 "모든 소수를 담은 목록"이 되어 그 문장과 부딪칩니다. (1)은 이 부딪힘을 적은 것입니다. (2)는 "모든 소수가 $N$ 이하"라면 소수 전체가 유한집합 $\{1, \dots, N\}$ 안에 들어가 버린다는 데서 나옵니다.

## 증명

:::idea
소수 전체에 번호를 붙인 전단사 $h : \{1, \dots, n\} \to T$가 있다면 $h(1), \dots, h(n)$이 모든 소수의 목록인데, 정수론 입문의 정리가 그 목록에 없는 소수를 준다.
:::

:::hint
$n = 0$인 경우를 따로 봅니다. $T$가 공집합이 아니라는 것을 먼저 보이세요.
:::

:::proof
**(가) $2$는 소수이다.** $2$의 양의 약수 $d$는 $1 \le d \le 2$를 만족하므로([[prime-number|소수]]의 진술) (Z1)과 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $d = 1$이거나 $d = 2$이다. $1$과 $2$는 $2$의 양의 약수이고 (L3)에 의해 $1 \ne 2$이므로, $2$의 양의 약수는 정확히 두 개이다. 따라서 $2 \in T$이다.

**(1)** [[proof-by-contradiction|귀류법]]으로 보인다. $T$가 유한집합이라 하자. 그러면 어떤 정수 $n \ge 0$과 전단사 $h : \{1, \dots, n\} \to T$가 있다.

- $n = 0$이면 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고, $h$가 전사이므로 $T$의 원소 $2$는 어떤 $i \in \emptyset$의 상이어야 한다. 그런 $i$는 없으므로 모순이다.
- $n \ge 1$이면 $n$은 자연수이고 $h(1), \dots, h(n)$은 소수이다. [[infinitely-many-primes|소수는 무한히 많다]]에 의해 모든 $i \in \{1, \dots, n\}$에서 $q \ne h(i)$인 소수 $q$가 있다. 그런데 $q \in T$이고 $h$는 전사이므로 $q = h(i)$인 $i \in \{1, \dots, n\}$이 있다. 모순이다.

어느 경우든 모순이므로 $T$는 유한집합이 아니다. 곧 무한집합이다.

**(2)** $N < 2$이면 (가)의 $p = 2$가 $N < p$를 만족한다. $2 \le N$이라 하자. 귀류법으로 $N < p$인 소수 $p$가 없다고 하자. 그러면 (Z5)에 의해 모든 $p \in T$에서 $p \le N$이고, $p$는 자연수이므로 $1 \le p$이다. 곧 $T \subseteq \{1, \dots, N\}$이다. $N \ge 2$는 $0$ 이상인 정수이고 (F2)에 의해 $\{1, \dots, N\}$은 원소를 $N$개 가지므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $T$는 유한집합이다. 이것은 (1)과 모순이다. 따라서 $N < p$인 소수 $p$가 있다.
:::

## 예시와 반례

:::example[7 보다 큰 소수]
$N = 7$이면 $8 = 2 \cdot 4$, $9 = 3 \cdot 3$, $10 = 2 \cdot 5$는 $1$과 자기 자신이 아닌 양의 약수를 가지므로 소수가 아니고, $11$의 양의 약수는 $1$과 $11$뿐입니다($2, \dots, 10$ 가운데 $11$을 나누는 것이 없습니다). 그래서 $7$보다 큰 소수 가운데 가장 작은 것은 $11$입니다. (2)는 이런 소수가 있다는 것만 말하고, 그것이 얼마나 가까이 있는지는 말하지 않습니다.
:::

:::counterexample[짝수인 소수의 집합]
"소수의 집합"이라는 말만으로 무한집합이 되는 것은 아닙니다. 짝수인 소수의 집합은 $\{2\}$입니다. $p$가 짝수인 소수이면 $2 \mid p$이므로 $2$는 $p$의 양의 약수이고, $p$의 양의 약수는 $1$과 $p$뿐이며 $2 \ne 1$이므로 $p = 2$입니다. 이 집합은 원소를 $1$개 갖는 유한집합입니다. (1)은 소수 **전체**의 집합에 대한 진술입니다.
:::

## 확인 질문

:::check[$2$가 아닌 소수 전체의 집합 $T - \{2\}$도 무한집합인가?]
그렇습니다. $T - \{2\}$가 원소를 $n$개 갖는 유한집합이라면, $2 \notin T - \{2\}$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $(T - \{2\}) \cup \{2\} = T$가 원소를 $n + 1$개 가져 유한집합이 됩니다. 이것은 (1)과 어긋납니다.
:::

:::check[(2)에서 $N$이 음의 정수이면 어떤 소수를 잡으면 되는가?]
증명의 첫 경우대로 $p = 2$입니다. 음의 정수 $N$에 대하여 $N < 0 < 2$이므로 $N < 2$입니다.
:::
