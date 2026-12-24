---
title: 카마이클 수
title_en: Carmichael Numbers
aliases: [절대 유사소수, 카마이클수, Carmichael number, absolute pseudoprime]
kind: definition
field: number-theory
msc: ["11A51", "11Y11"]
level: undergrad
summary: 자신과 서로소인 모든 밑의 페르마 판정을 통과하는 합성수를 카마이클 수라 한다. 카마이클 수가 아닌 합성수에서는 서로소인 밑의 절반 이상이 판정을 통과하지 못한다. 561 은 카마이클 수이고 341 은 아니다.
requires: [fermat-pseudoprime, fermat-liars-subgroup, prime-number, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, order-modulo-n, euler-phi-function, group-of-units-modulo-n, number-of-elements-is-unique, subset-of-finite-set, uniform-distribution, fermats-little-theorem, quadratic-residue, coprime-divisors-product-divides, euler-phi-is-multiplicative, disjoint-union-count]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.1절 Carmichael numbers, Definition 4.1, Definition 4.2, Example 4.1.1 p.125; 4.4.2소절 A Fermat little theorem-based primality test p.136"
    checked: original
    note: "출처는 정의를 둘 준다. Definition 4.1 은 모든 정수 a 에서 a^n ≡ a (mod n) 인 합성수, Definition 4.2 는 n 과 서로소인 모든 a 에서 a^{n−1} ≡ 1 (mod n) 인 합성수이다. 이 항목은 둘째를 정의로 삼는다. 두 정의가 같다는 것은 코르셀트의 판정법 항목의 (3)에서 증명한다. Example 4.1.1 은 561 을 카마이클 수의 예로 들고 밑 3 에서 3^{560} ≡ 375 (mod 561) 임을 적는다. (1)의 (가)와 (다)가 같다는 것은 p.136 이 카마이클 수에서는 서로소인 모든 a 가 Fermat non-witness 라고 하는 말과 같다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/CarmichaelNumber.lean 의 IsCarmichael CarmichaelNumber.lean:46, two_lt CarmichaelNumber.lean:51, probablePrime_of_coprime CarmichaelNumber.lean:58"
    checked: original
    note: "IsCarmichael 은 2 보다 크고 소수가 아니며 서로소인 모든 밑의 페르마 판정을 통과하는 수이다. 합성수는 4 이상이므로 이 항목의 정의와 같은 말이다."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing p.37"
    checked: original
    note: "p.37 은 카마이클 수를 gcd(a, n) = 1 인 모든 a 에서 a^{n−1} ≡ 1 (mod n) 인 합성수라고 소개하고 첫 카마이클 수가 561 이라고 증명 없이 적는다. 정의가 이 항목과 같다."
  - ref: judson-abstract-algebra
    loc: "7장 Introduction to Cryptography, 추가 연습문제 Primality Testing 의 4 p.89"
    checked: original
    note: "4번의 뒤 문단이 서로소인 모든 밑의 유사소수인 합성수를 카마이클 수라 부르고 561 = 3·11·17 을 첫 예로 든다. 예시 '카마이클 수 561'과 같은 수이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "2.6.3절 Application: Fermat's Little Theorem, 끝의 문단과 Exercise 2.6.1 p.61"
    checked: original
    note: "출처는 모든 정수 a 에서 a^p ≡ a (mod p) 인 소수가 아닌 p > 1 을 카마이클 수라 부른다. 코르셀트의 판정법 항목의 (3)의 (다)를 정의로 삼은 것이고, 이 항목의 정의와 같은 수를 가리킨다."
  - ref: oi-wiki-primality-and-factoring
    loc: "素数 (prime.md), Fermat 素性测试 절 prime.md:71"
    checked: original
    note: "출처는 서로소인 밑을 모두 보아도 소수라고 할 수 없다고 하고, n 과 서로소인 모든 a 에서 a^{n−1} ≡ 1 (mod n) 인 소수가 아닌 n 을 카마이클 수라 부른다. 정의가 이 항목과 같고, 무한히 많다는 것은 증명 없이 적는다."
  - ref: planetmath-dynamical-systems
    loc: "Fermat compositeness test, 11A51-FermatCompositenessTest.tex:41; table of pseudoprimes below 2000 in bases 2 to 16, 11A51-TableOfPseudoprimesBelow2000InBases2To16.tex:45–62"
    checked: original
    note: "첫 문서는 카마이클 수를 'pseudoprime in every base' 인 합성수라 적고 서로소라는 조건을 밝히지 않는다. 표는 1729 가 밑 7, 13, 14 를 뺀 모든 줄에 있다고 적는데, 그 밑이 1729 와 공약수를 갖기 때문이라고 한다. (1)의 (다)와 확인 질문 '카마이클 수 n이 통과하지 못하는 밑이 1부터 n − 1까지에 있는가?'가 말하는 것과 같은 현상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 페르마 판정을 통과한다는 것과 페르마 유사소수는 [[fermat-pseudoprime|페르마 유사소수]], 단원군 $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], 그 부분군 $F(n)$은 [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이다.

**정의.** 자연수 $n$이 **카마이클 수**(Carmichael number)인 것은 정확히 $n$이 합성수이고, $\gcd(a, n) = 1$인 모든 정수 $a$에 대하여 $a^{n-1} \equiv 1 \pmod n$일 때이다.

다음이 성립한다. 아래에서 $n$은 합성수이다.

1. (같은 말) 다음 네 조건은 서로 동치이다.
   - (가) $n$은 카마이클 수이다.
   - (나) $F(n) = U(n)$이다.
   - (다) $\gcd(a, n) = 1$인 모든 정수 $a$에 대하여 $n$은 밑 $a$의 페르마 유사소수이다.
   - (라) $\gcd(a, n) = 1$인 모든 정수 $a$에 대하여 $\operatorname{ord}_n(a) \mid n - 1$이다.
2. (카마이클 수가 아닌 합성수) $n$이 카마이클 수가 아니면 $2|F(n)| \le \varphi(n)$이다. 곧 $U(n)$의 원소 가운데 $n$이 통과하지 못하는 밑의 동치류는 $\varphi(n) - |F(n)|$개이고, 이것은 $\varphi(n)$의 절반 이상이다. $\{1, \dots, n - 1\}$ 위의 균등 확률공간에서 고른 밑의 판정을 $n$이 통과할 확률은 $\dfrac{1}{2}$ 이하이다.
3. (카마이클 수에서의 확률) $n$이 카마이클 수이면, $\{1, \dots, n - 1\}$ 위의 균등 확률공간에서 고른 밑의 판정을 $n$이 통과할 확률은 $\dfrac{\varphi(n)}{n - 1}$이고, 이 수는 $1$보다 작다.
:::

:::english
Composite numbers are those of the entry on prime numbers, passing the Fermat test and Fermat pseudoprimes are those of the entry on Fermat pseudoprimes, the group of units $U(n)$ is that of the entry on the group of units modulo $n$, its subgroup $F(n)$ is that of the entry on the group of bases passing the Fermat test, $\varphi$ is that of the entry on Euler's phi function, and $\operatorname{ord}_n$ is that of the entry on the order modulo $n$.

**Definition.** A natural number $n$ is a **Carmichael number** exactly when $n$ is composite and $a^{n-1} \equiv 1 \pmod n$ for every integer $a$ with $\gcd(a, n) = 1$.

The following hold. Below, $n$ is a composite number.

1. (Equivalent forms) The following four conditions are equivalent.
   - (a) $n$ is a Carmichael number.
   - (b) $F(n) = U(n)$.
   - (c) For every integer $a$ with $\gcd(a, n) = 1$, $n$ is a Fermat pseudoprime to base $a$.
   - (d) For every integer $a$ with $\gcd(a, n) = 1$, $\operatorname{ord}_n(a) \mid n - 1$.
2. (Composite numbers that are not Carmichael numbers) If $n$ is not a Carmichael number, then $2|F(n)| \le \varphi(n)$. That is, among the elements of $U(n)$, exactly $\varphi(n) - |F(n)|$ are classes of bases whose test $n$ does not pass, and this is at least half of $\varphi(n)$. The probability that $n$ passes the test to a base chosen in the uniform probability space on $\{1, \dots, n - 1\}$ is at most $\dfrac{1}{2}$.
3. (The probability for a Carmichael number) If $n$ is a Carmichael number, then the probability that $n$ passes the test to a base chosen in the uniform probability space on $\{1, \dots, n - 1\}$ is $\dfrac{\varphi(n)}{n - 1}$, and this number is less than $1$.
:::

## 직관

합성수 $n$이 밑 $2$를 통과하면 밑 $3$을, 그것도 통과하면 밑 $5$를 써 보면 됩니다. 언젠가는 $n$과 서로소인 밑 가운데 하나가 $n$의 정체를 드러낼 것이라고 기대하게 됩니다. 카마이클 수는 이 기대를 끝까지 저버리는 합성수입니다. $n$과 서로소인 밑을 모두 써도 소수처럼 행동합니다.

앞에서 본 확률의 어림은 $F(n)$이 $U(n)$ 전체가 아니라는 가정 아래 나온 것이었습니다. 카마이클 수는 바로 그 가정이 깨지는 합성수입니다((1)의 (나)). 그래서 합성수는 두 종류로 갈립니다. 카마이클 수가 아니면 서로소인 밑의 적어도 절반이 증거가 되고((2)), 카마이클 수이면 서로소인 밑 가운데 증거가 하나도 없습니다. 중간은 없습니다.

카마이클 수라고 해서 모든 밑을 통과하는 것은 아닙니다. $n$과 서로소가 아닌 밑은 여전히 통과하지 못합니다. 하지만 $1$부터 $n - 1$까지에서 그런 밑을 찾았다면 최대공약수를 구하는 것만으로 이미 $n$의 약수를 손에 넣은 셈입니다. (3)의 확률이 $1$보다 작은 까닭은 오직 이런 밑 때문입니다.

(라)는 카마이클 수를 군의 말로 옮긴 것입니다. 단원군의 모든 원소의 위수가 $n - 1$이라는 한 수를 나눕니다. 소수 $n$에서는 단원군의 원소가 $n - 1$개이므로 당연하지만, 합성수에서는 단원군의 원소가 $n - 1$개보다 적은데도 그런 일이 일어나는 것입니다.

## 증명

:::idea
(1)은 앞의 두 항목의 말을 옮기는 일이다. (2)와 (3)은 $F(n)$이 전체인지에 따라 확률을 읽는 것이다.
:::

:::hint
합성수 $n$에서 $\varphi(n) < n - 1$이다. $\{1, \dots, n - 1\}$ 가운데 $n$과 서로소가 아닌 수를 하나 찾아보자.
:::

:::proof
**(1)** (가)와 (나). $F(n)$은 $a^{n-1} \equiv 1 \pmod n$인 $[a] \in U(n)$ 전체이고, 단원군의 (1)에 의해 $[a] \in U(n)$인 것은 정확히 $\gcd(a, n) = 1$일 때이다. 따라서 $F(n) = U(n)$인 것은 정확히 $\gcd(a, n) = 1$인 모든 $a$에서 $a^{n-1} \equiv 1 \pmod n$일 때이고, $n$이 합성수이므로 이것은 (가)이다.

(가)와 (다). $n$이 합성수이므로 $n$이 밑 $a$의 페르마 유사소수인 것은 정확히 $a^{n-1} \equiv 1 \pmod n$일 때이다.

(가)와 (라). $\gcd(a, n) = 1$이면 페르마 유사소수의 (2)에 의해 $a^{n-1} \equiv 1 \pmod n$인 것은 정확히 $\operatorname{ord}_n(a) \mid n - 1$일 때이다.

**(2)** (1)에 의해 $F(n) \ne U(n)$이다. 첫 부등식은 페르마 판정을 통과하는 밑의 군의 (3)을 $H = F(n)$에 쓴 것이다. $|U(n)| = \varphi(n)$이므로 $U(n)$에서 $F(n)$에 들지 않는 원소는 $\varphi(n) - |F(n)|$개이고([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)), $2(\varphi(n) - |F(n)|) \ge 2\varphi(n) - \varphi(n) = \varphi(n)$이다. 확률의 어림은 같은 항목의 (5)의 (ii)이다.

**(3)** (1)에 의해 $F(n) = U(n)$이다. $n$이 밑 $a$의 판정을 통과하는 것은 정확히 $[a] \in F(n)$일 때이므로, 페르마 판정을 통과하는 밑의 군의 (4)의 (i)을 $T = F(n) = U(n)$에 쓰면 확률은 $|U(n)|/(n - 1) = \varphi(n)/(n - 1)$이다.

$n$이 합성수이므로 $1 < d < n$인 양의 약수 $d$가 있다. $\gcd(d, n) \ge d > 1$이므로 $d$는 오일러 피 함수의 집합 $P_n$에 들지 않는다. $n \ge 2$이므로 피 함수의 (3)에 의해 $P_n \subseteq \{1, \dots, n - 1\}$이고, $d$가 이 집합에는 들고 $P_n$에는 들지 않으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\varphi(n) = |P_n| < n - 1$이다.
:::

## 예시와 반례

:::example[카마이클 수 561]
$561 = 3 \cdot 11 \cdot 17$은 합성수입니다. ($3$은 소수이고, $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $11$과 $17$도 소수입니다.) $\gcd(a, 561) = 1$이라 합시다. $a$는 $3$, $11$, $17$ 가운데 어느 것의 배수도 아니므로 [[fermats-little-theorem|페르마의 소정리]]에 의해 $a^2 \equiv 1 \pmod 3$, $a^{10} \equiv 1 \pmod{11}$, $a^{16} \equiv 1 \pmod{17}$입니다. 그런데 $560 = 2 \cdot 280 = 10 \cdot 56 = 16 \cdot 35$이므로 $a^{560}$은 세 법에서 모두 $1$과 합동입니다. $3$, $11$, $17$은 서로 다른 소수이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]를 두 번 써서 $a^{560} \equiv 1 \pmod{561}$을 얻습니다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(561) = 2 \cdot 10 \cdot 16 = 320$이므로 (3)의 확률은 $320/560 = 4/7$입니다.
:::

:::counterexample[밑 2를 통과하지만 카마이클 수가 아닌 341]
페르마 유사소수의 (5)에 의해 $341$은 밑 $2$의 페르마 유사소수이지만 $3^{340} \not\equiv 1 \pmod{341}$입니다. $\gcd(3, 341) = 1$이므로 $341$은 카마이클 수가 아닙니다. (2)에 의해 $U(341)$의 원소의 절반 이상은 $341$이 합성수임을 드러내는 밑의 동치류입니다.
:::

## 확인 질문

:::check[15는 카마이클 수인가?]
아닙니다. $\gcd(2, 15) = 1$이고 $2^4 = 16 \equiv 1 \pmod{15}$이므로 $\operatorname{ord}_{15}(2) = 4$입니다($2^2 = 4$이므로 $\operatorname{ord}_{15}(2) \nmid 2$입니다). $4 \nmid 14$이므로 (1)의 (라)가 성립하지 않습니다.
:::

:::check[카마이클 수 n이 통과하지 못하는 밑이 1부터 n − 1까지에 있는가?]
있습니다. (3)에 의해 통과할 확률이 $1$보다 작습니다. 구체적으로는 $1 < d < n$인 $n$의 약수 $d$입니다. 통과하지 못하는 밑은 모두 $n$과 서로소가 아닙니다. $561$에서는 $3$이 그런 밑입니다.
:::
