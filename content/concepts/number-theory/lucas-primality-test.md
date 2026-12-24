---
title: 루카스의 소수 판정
title_en: Lucas Primality Test
aliases: [루카스 판정, 원시근으로 하는 소수 판정, Lucas test, Lucas theorem]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: 2 이상인 정수 n이 소수인 것은 aⁿ⁻¹ ≡ 1 (mod n)이면서 n − 1의 모든 소인수 q에 대하여 n − 1 = qm이라 하면 aᵐ ≢ 1 (mod n)인 정수 a가 있을 때이다. 그런 a는 법 n의 원시근이다. n − 1의 소인수를 모두 알 때 쓰는 판정이며, φ(n) = n − 1이 n이 소수라는 것과 같다는 사실에서 나온다.
requires: [divisibility, prime-number, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, integer-cancellation, number-of-elements-is-unique, subset-of-finite-set, euler-phi-function, coprime-to-modulus, order-modulo-n, primitive-root-modulo-n, primitive-root-modulo-prime, primitive-root-test, quadratic-residue]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.2 Lucas theorem, Theorem 4.2 과 그 증명, p.130"
    checked: original
    note: "출처 Theorem 4.2 는 n > 2 와 1 < a < n 에서, n 이 소수인 것은 a^{n−1} ≡ 1 이고 n − 1 의 모든 소인수 p 에서 a^{(n−1)/p} ≢ 1 인 a 가 있을 때라고 진술한다. 이 사이트는 n = 2 와 모든 정수 a 를 허락하고, (n − 1)/p 대신 n − 1 = q·m 의 m 을 쓴다. 출처의 증명도 a 의 위수가 n − 1 이라는 것에서 φ(n) = n − 1 을 얻어 n 이 소수라고 하고, 거꾸로는 단원군의 생성원을 쓴다. 출처는 φ(n) = n − 1 이면 n 이 소수라는 것을 따로 증명하지 않고 쓰며, 여기서는 (1)로 증명한다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasPrimality.lean, 파일 머리의 설명 LucasPrimality.lean:12–31, lucas_primality :35–50, reverse_lucas_primality :52–68, lucas_primality_iff :70–75"
    checked: original
    note: "출처는 ZMod p 의 원소 a 로 두 방향을 각각 진술한다. 앞 방향의 증명은 위수가 p − 1 이고 단원군의 원소 수가 p − 1 이하라는 것을 쓰고, 뒤 방향은 순환군의 생성원을 쓴다. 이 사이트의 (2), (3)과 같은 길이다."
  - ref: stein-elementary-number-theory
    loc: "2.5.4절 Computing Primitive Roots, Algorithm 2.5.16 (Primitive Root)과 그 증명, p.44"
    checked: original
    note: "출처는 소수 p 가 주어졌을 때 p − 1 의 모든 소인수 p_i 에서 a^{(p−1)/p_i} ≢ 1 인지 보아 법 p 의 원시근을 찾는다. (3)의 앞 문장이 말하는 조건과 같다."
  - ref: oi-wiki-primality-and-factoring
    loc: "原根, 原根判定定理 소절 primitive-root.md:216–234"
    checked: original
    note: "출처는 m ≥ 3 이고 g 가 m 과 서로소일 때, φ(m) 의 모든 소인수 p 에서 g^{φ(m)/p} ≢ 1 (mod m) 인 것과 g 가 법 m 의 원시근인 것이 동치라고 진술하고 증명한다. m 이 소수이면 (3)의 앞 문장이 말하는 것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$가 정수라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]]의 것이다. 정수 $a$의 거듭제곱 $a^k$($k$는 자연수)는 [[congruence-arithmetic|합동의 계산]]의 것이다. $q$가 $n - 1$을 나누는 [[prime-number|소수]]이면 $n - 1 = q \cdot m$인 정수 $m$은 하나뿐이고 자연수이다([[integer-cancellation|소거 법칙]]).

정수 $a$에 대한 다음 두 조건을 생각한다.

- $a^{n-1} \equiv 1 \pmod n$이다.
- $n - 1$을 나누는 모든 소수 $q$에 대하여, $n - 1 = q \cdot m$인 자연수 $m$에서 $a^m \not\equiv 1 \pmod n$이다.

1. (오일러 피 함수로 본 소수) $n$이 소수인 것은 정확히 $\varphi(n) = n - 1$일 때이다.
2. (판정) 두 조건을 모두 만족하는 정수 $a$가 있으면 $n$은 소수이고, 그런 $a$는 모두 법 $n$의 원시근이다.
3. (필요충분조건) $n$이 소수이면, 두 조건을 모두 만족하는 정수 $a$는 정확히 법 $n$의 원시근이다. 따라서 $n$이 소수인 것은 정확히 두 조건을 모두 만족하는 정수 $a$가 있을 때이다.
:::

:::english
Let $n \ge 2$ be an integer. Here $\varphi$ is Euler's phi function and primitive roots are those of the entry on primitive roots modulo $n$. The powers $a^k$ of an integer $a$ ($k$ a natural number) are those of the entry on congruence arithmetic. If a prime $q$ divides $n - 1$, then the integer $m$ with $n - 1 = q \cdot m$ is unique and is a natural number.

Consider the following two conditions on an integer $a$.

- $a^{n-1} \equiv 1 \pmod n$.
- For every prime $q$ dividing $n - 1$, the natural number $m$ with $n - 1 = q \cdot m$ satisfies $a^m \not\equiv 1 \pmod n$.

1. (Primes in terms of Euler's phi function) $n$ is prime exactly when $\varphi(n) = n - 1$.
2. (The test) If there is an integer $a$ satisfying both conditions, then $n$ is prime, and every such $a$ is a primitive root modulo $n$.
3. (Necessary and sufficient condition) If $n$ is prime, then the integers $a$ satisfying both conditions are exactly the primitive roots modulo $n$. Hence $n$ is prime exactly when there is an integer $a$ satisfying both conditions.
:::

## 직관

$n$이 소수이면 $1, 2, \dots, n - 1$이 모두 $n$과 서로소이고, 합성수이면 그 가운데 $n$의 약수가 끼어 있어 서로소인 수가 $n - 1$개보다 적습니다. 그래서 $n$이 소수라는 것은 $n$과 서로소인 수의 개수 $\varphi(n)$이 될 수 있는 가장 큰 값 $n - 1$이라는 것과 같습니다((1)).

$\varphi(n)$을 직접 세는 대신 위수를 씁니다. 법 $n$에서 $a$의 위수는 언제나 $\varphi(n)$ 이하입니다. 그러니 위수가 $n - 1$인 수를 하나만 보여 주면 $\varphi(n)$은 $n - 1$일 수밖에 없습니다. 두 조건은 바로 "위수가 $n - 1$이다"를 [[primitive-root-test|원시근 판정법]]으로 풀어 쓴 것입니다.

이 판정은 $n$의 약수를 찾아보지 않습니다. 그 대신 $n - 1$의 소인수를 모두 알아야 합니다. 또 어떤 $a$에서 조건이 깨졌다고 해서 $n$이 합성수라고 말할 수는 없습니다. 그 $a$가 원시근이 아닐 뿐일 수 있기 때문입니다.

## 증명

:::idea
첫째 조건에서 $\gcd(a, n) = 1$이 나오고, 원시근 판정법으로 위수가 $n - 1$이 된다. 위수는 $\varphi(n)$ 이하이고 $\varphi(n)$은 $n - 1$ 이하이므로 $\varphi(n) = n - 1$이다.
:::

:::hint
$n$이 소수가 아니면 $1 < d < n$인 약수 $d$가 있다. $\gcd(d, n)$은 얼마인가?
:::

:::hint
$d$가 $a$와 $n$을 모두 나누면 $d$는 $a^{n-1}$과 $n$을 모두 나눈다.
:::

:::proof
$P_n$은 오일러 피 함수의 것, 곧 $1 \le t \le n$이고 $\gcd(t, n) = 1$인 정수 $t$ 전체의 집합이고 $\varphi(n) = |P_n|$이다. $n \ge 2$이므로 [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $P_n \subseteq \{1, \dots, n - 1\}$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\varphi(n) \le n - 1$이다.

**(1)** $n$이 소수이면 오일러 피 함수의 (4)에 의해 $\varphi(n) = n - 1$이다. 거꾸로 $\varphi(n) = n - 1$이라 하자. 유한집합의 부분집합의 2에 의해 $P_n = \{1, \dots, n - 1\}$이다. $n$이 소수가 아니라면 소수의 정의에 의해 $1 < d < n$인 $n$의 양의 약수 $d$가 있다. 그러면 $d \in P_n$이어서 $\gcd(d, n) = 1$인데, $d$는 $d$와 $n$의 공약수이므로 $\gcd(d, n) \ge d > 1$이다. 이것은 모순이므로 $n$은 소수이다.

**(2)** $a$가 두 조건을 모두 만족한다고 하자. $d = \gcd(a, n)$이라 하면 $d$는 $a$를 나누므로 $a^{n-1}$을 나누고, $n$을 나누므로 $a^{n-1} - 1$도 나눈다. 따라서 $d \mid 1$이고 $d = 1$이다. 이제 첫째 조건에 의해 [[primitive-root-test|원시근 판정법]]의 (1)을 $e = n - 1$에 쓸 수 있고, 둘째 조건에 의해 $\operatorname{ord}_n(a) = n - 1$이다. [[order-modulo-n|법 n에서의 위수]]의 (4)와 위의 어림에 의해
$$
n - 1 = \operatorname{ord}_n(a) \le \varphi(n) \le n - 1
$$
이므로 $\varphi(n) = n - 1$이다. (1)에 의해 $n$은 소수이다. 또 $\gcd(a, n) = 1$이고 $\operatorname{ord}_n(a) = \varphi(n)$이므로 $a$는 법 $n$의 원시근이다.

**(3)** $n$이 소수라 하자. 두 조건을 모두 만족하는 $a$는 (2)에 의해 원시근이다. 거꾸로 $a$가 법 $n$의 원시근이면 $\gcd(a, n) = 1$이고 (1)에 의해 $\operatorname{ord}_n(a) = \varphi(n) = n - 1$이다. 법 n에서의 위수의 (1)에 의해 $a^{n-1} \equiv 1 \pmod n$이고, 원시근 판정법의 (1)에 의해 둘째 조건이 성립한다.

$n$이 소수이면 [[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 법 $n$의 원시근이 있으므로 두 조건을 모두 만족하는 정수가 있다. 그런 정수가 있으면 $n$이 소수라는 것은 (2)이다.
:::

## 예시와 반례

:::example[31이 소수임을 3으로 확인하기]
$n = 31$, $a = 3$이라 합시다. $30 = 2 \cdot 3 \cdot 5$이므로 $30$을 나누는 소수는 $2$, $3$, $5$이고, 그때의 $m$은 차례로 $15$, $10$, $6$입니다. $3^3 = 27 \equiv -4$이므로 $3^6 \equiv 16 \pmod{31}$이고, $3^5 = 3^3 \cdot 9 \equiv -36 \equiv -5$이므로 $3^{10} \equiv 25$, $3^{15} \equiv -125 \equiv -1 \pmod{31}$입니다($-125 + 124 = -1$). 셋 다 $1$과 합동이 아니고 $3^{30} \equiv (-1)^2 = 1$이므로 두 조건이 모두 성립합니다. (2)에 의해 $31$은 소수이고 $3$은 법 $31$의 원시근입니다. $31$의 약수는 하나도 찾아보지 않았습니다.
:::

:::counterexample[소인수 하나를 빠뜨린 15의 확인]
둘째 조건은 $n - 1$을 나누는 소수를 하나도 빠뜨리지 않고 확인해야 합니다. $n = 15$, $a = 14$에서 $14 \equiv -1 \pmod{15}$이므로 $14^{14} \equiv 1$이고, $14 = 2 \cdot 7$의 소수 $2$에 대해서는 $14^7 \equiv -1 \not\equiv 1 \pmod{15}$입니다. 여기서 멈추면 $15$가 소수처럼 보입니다. 그러나 소수 $7$에 대해서는 $14^2 \equiv 1 \pmod{15}$이어서 둘째 조건이 깨집니다. $15 = 3 \cdot 5$는 합성수입니다.
:::

:::counterexample[첫째 조건을 확인하지 않은 4]
첫째 조건 없이 둘째 조건만으로는 소수라고 할 수 없습니다. $n = 4$, $a = 3$에서 $3$을 나누는 소수는 $3$뿐이고 $3 = 3 \cdot 1$이며 $3^1 = 3 \not\equiv 1 \pmod 4$이므로 둘째 조건은 성립합니다. 그러나 $3^3 = 27 \equiv 3 \not\equiv 1 \pmod 4$이고, $4$는 합성수입니다.
:::

## 확인 질문

:::check[$n = 2$일 때 두 조건을 모두 만족하는 정수는 무엇인가?]
홀수 전체입니다. $n - 1 = 1$이므로 첫째 조건은 $a \equiv 1 \pmod 2$, 곧 $a$가 홀수라는 것입니다. $1$을 나누는 소수는 없으므로 둘째 조건은 확인할 것이 없어 성립합니다. (3)에 의해 이것은 법 $2$의 원시근 전체이고, [[primitive-root-modulo-n|법 n의 원시근]]의 (5)와 맞습니다.
:::

:::check[$2^{30} \equiv 1 \pmod{31}$이고 $2^{15} \equiv 1 \pmod{31}$이다. 이것으로 $31$에 대하여 무엇을 알 수 있는가?]
$2$가 법 $31$의 원시근이 아니라는 것뿐입니다. $30 = 2 \cdot 15$이므로 $a = 2$에서는 둘째 조건이 깨집니다($2^5 = 32 \equiv 1 \pmod{31}$이므로 $2^{15} \equiv 1$입니다). 그러나 (3)은 조건을 만족하는 $a$가 **하나라도 있는지**를 묻습니다. $a = 3$이 조건을 만족하므로 $31$은 소수입니다.
:::
