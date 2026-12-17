---
title: 정수 계수의 일차식 꼴로 쓴 디리클레 정리
title_en: Dirichlet's Theorem for Linear Forms with Integer Coefficients
aliases: [ax + b 꼴의 소수, 공차가 음수인 등차수열의 소수, "primes of the form ax + b", "Dirichlet's theorem, integer form"]
kind: theorem
field: number-theory
msc: ["11N13"]
level: undergrad
summary: 정수 a ≠ 0 과 b 가 서로소이면, 모든 실수 y 에 대해 y 보다 크고 어떤 정수 x 에서 ax + b 와 같은 소수가 있고, 그런 소수 전체의 집합은 무한집합이다. 공차 a 가 음수여도 된다. 법 |a| 로 b 와 합동인 소수에 디리클레 정리를 쓴 것이다. a = 0 이면 gcd(0, b) = 1 이어도 결론이 성립하지 않는다.
requires: [real-number-arithmetic, absolute-value, divisibility, greatest-common-divisor, congruence-modulo-n, prime-number, finite-set, dirichlet-theorem-on-primes-in-arithmetic-progressions]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "1.2.4 소절 Primes of the Form ax + b, 첫머리 (p.13), Proposition 1.2.5 뒤 문단과 Theorem 1.2.7 (p.14); 1.3절 Exercises, 연습 1.3 (p.19)"
    checked: original
    note: "출처 Theorem 1.2.7(p.14)은 'Let a and b be integers with gcd(a, b) = 1. Then there are infinitely many primes of the form ax + b.' 라고 진술하고, 증명은 이 책의 범위를 넘는다고 적는다. 정리의 진술에는 a 의 범위가 없지만, 1.2.4 소절의 첫머리(p.13)는 a > 1 인 고정된 정수 a, b 와 자연수 x 를 놓고 시작한다. a = 0, b = 1 이면 gcd(0, 1) = 1 이지만 0x + 1 = 1 은 소수가 아니다. 이 항목은 a ≠ 0 인 정수 a(음수를 허락한다)와 정수 x 로 진술하고, 반례 'a = 0, b = 1 에서는 ax + b 꼴의 소수가 없다' 에 a = 0 인 경우를 적는다. 예시 'a = −4, b = 1' 의 소수는 법 4 로 1 과 합동인 소수, 곧 출처가 Proposition 1.2.5 의 증명이 듣지 않는다고 적는 4x + 1 꼴의 소수(p.14)와 같은 대상이다. 확인 질문 '$a = 6$, $b = -1$에서 (1)이 $y = 20$에 대해 주는 소수 가운데 가장 작은 것은 무엇입니까?' 의 6x − 1 꼴의 소수는 출처 연습 1.3(p.19)이 무한히 많음을 증명하라고 하는 대상과 같다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/LSeries/PrimesInAP.lean:455, forall_exists_prime_gt_and_zmodEq"
    checked: original
    note: "출처의 forall_exists_prime_gt_and_zmodEq(455)는 자연수 q ≠ 0 과 IsCoprime a q 인 정수 a 에서 모든 자연수 n 에 p > n 이고 p ≡ a [ZMOD q] 인 소수 p 가 있다는 정리이다. 공차가 자연수 q 인 꼴이고, 이 항목의 (1)은 공차를 0 이 아닌 정수로 넓혀 법 |a| 로 옮긴 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Stein Thm 1.2.7 에 a ≠ 0 이 없다는 것과 끝자리별 소수의 개수를 다시 확인"
updated: 2026-12-17
---

:::statement
나누어떨어짐은 [[divisibility|나누어떨어짐]], 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]], 합동은 [[congruence-modulo-n|합동]], 소수는 [[prime-number|소수]], 무한집합은 [[finite-set|유한집합]]의 것이다.

$a$와 $b$가 정수이고 $a \ne 0$이며 $\gcd(a, b) = 1$이라 하자. $q = |a|$로 두면 $q$는 자연수이다. 다음이 성립한다.

1. 모든 실수 $y$에 대하여 $y < p$인 소수 $p$와 $p = ax + b$인 정수 $x$가 있다.
2. 소수 $p$에 대하여, $p = ax + b$인 정수 $x$가 있는 것은 정확히 $p \equiv b \pmod q$일 때이다.
3. 집합
   $$
   \begin{aligned}
   \{p \in \mathbb{N} : {}&p\text{는 소수이고 } p = ax + b \\
   &\text{인 정수 } x\text{가 있다}\}
   \end{aligned}
   $$
   은 무한집합이다.
:::

:::english
Divisibility, greatest common divisors and coprimality, congruences, primes and infinite sets are as in the corresponding entries.

Let $a$ and $b$ be integers with $a \ne 0$ and $\gcd(a, b) = 1$, and put $q = |a|$, a natural number. Then the following hold.

1. For every real number $y$ there are a prime $p$ with $y < p$ and an integer $x$ with $p = ax + b$.
2. For a prime $p$, there is an integer $x$ with $p = ax + b$ exactly when $p \equiv b \pmod q$.
3. The set
   $$
   \begin{aligned}
   \{p \in \mathbb{N} : {}&p \text{ is prime and } p = ax + b \\
   &\text{for some integer } x\}
   \end{aligned}
   $$
   is infinite.
:::

## 직관

$a > 0$이면 $ax + b$ 꼴의 수는 공차가 $a$인 등차수열이고, 그 가운데 소수는 법 $a$로 $b$와 합동인 소수입니다. 디리클레 정리는 바로 그런 소수가 무한히 많다고 말합니다. $a < 0$이면 $x$를 $-x$로 바꾸어 $ax + b = (-a)(-x) + b$로 쓸 수 있으므로 공차가 $|a|$인 같은 등차수열이 나옵니다. 그래서 공차의 부호는 결론에 영향을 주지 않고, $a \ne 0$만 있으면 됩니다.

## 증명

:::idea
$p = ax + b$인 정수 $x$가 있다는 것을 $|a|$가 $p - b$를 나눈다는 것으로 바꾸고, 법 $|a|$로 $b$와 합동인 소수에 디리클레 정리를 쓴다.
:::

:::hint
$a < 0$이면 $p - b = ax = (-a)(-x)$입니다.
:::

:::proof
$a \ne 0$이므로 $a > 0$이면 $q = a$, $a < 0$이면 $q = -a$이고, 어느 경우든 $q$는 양의 정수, 곧 자연수이다.

**(2)** $p = ax + b$인 정수 $x$가 있다고 하자. 그러면 $p - b = ax$이다. $a > 0$이면 $p - b = q x$이고, $a < 0$이면 $p - b = (-a)(-x) = q(-x)$이다. 어느 경우든 $q \mid p - b$이므로 $p \equiv b \pmod q$이다. 거꾸로 $p \equiv b \pmod q$이면 $p - b = qc$인 정수 $c$가 있다. $a > 0$이면 $x = c$, $a < 0$이면 $x = -c$로 두면 $ax = qc = p - b$이므로 $p = ax + b$이다.

**(1)** [[greatest-common-divisor|최대공약수]]의 기본 성질 (ii), (iii)에 의해 $\gcd(b, q) = \gcd(b, \pm a) = \gcd(b, a) = \gcd(a, b) = 1$이다. 그래서 [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (1)을 자연수 $q$와 정수 $b$에 쓸 수 있고, 실수 $y$에 대하여 $y < p$이고 $p \equiv b \pmod q$인 소수 $p$가 있다. (2)에 의해 $p = ax + b$인 정수 $x$가 있다.

**(3)** (2)에 의해 진술의 집합은 법 $q$로 $b$와 합동인 소수 전체의 집합과 같다. (1)의 증명에서 본 것처럼 $\gcd(b, q) = 1$이므로, 디리클레 정리의 (2)에 의해 그 집합은 무한집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[a = −4, b = 1]
$\gcd(-4, 1) = 1$이므로 (3)에 의해 $-4x + 1$ 꼴의 소수는 무한히 많습니다. $x = -1, -3, -4$이면 $5, 13, 17$이 나옵니다. $q = |-4| = 4$이고, (2)에 의해 이 소수들은 정확히 법 $4$로 $1$과 합동인 소수, 곧 $4x + 1$ 꼴의 소수입니다. $x$가 $0$ 이상이면 $-4x + 1 \le 1$이어서 소수가 아니므로, 이 꼴의 소수는 모두 음수 $x$에서 나옵니다.
:::

:::counterexample[a = 0, b = 1 에서는 ax + b 꼴의 소수가 없다]
$a = 0$, $b = 1$이면 $1$의 공약수는 $1$과 $-1$뿐이고 $1 \mid 0$이므로 $\gcd(0, 1) = 1$입니다. 그런데 모든 정수 $x$에서 $0 \cdot x + 1 = 1$이고, $1$은 소수가 아닙니다. 그래서 (1)과 (3)이 성립하지 않습니다. $b = -1$이어도 같습니다. 가정 $a \ne 0$은 $q = |a|$가 자연수가 되어 합동을 쓸 수 있게 하는 데 쓰입니다.
:::

## 역사와 맥락

Stein 의 *Elementary Number Theory* 는 디리클레 정리를 "$\gcd(a, b) = 1$인 정수 $a$, $b$에서 $ax + b$ 꼴의 소수가 무한히 많다"는 꼴로 진술하고 증명은 그 책의 범위를 넘는다고 적습니다. 그 진술에는 $a \ne 0$이 적혀 있지 않아서 위의 반례가 걸립니다. 이 항목은 그 꼴을 이 강의의 디리클레 정리에서 얻습니다.

## 확인 질문

:::check[$a = 6$, $b = -1$에서 (1)이 $y = 20$에 대해 주는 소수 가운데 가장 작은 것은 무엇입니까?]
$\gcd(6, -1) = 1$입니다. $6x - 1$ 꼴의 수 가운데 $20$보다 큰 것은 $23, 29, 35, \dots$이고, $23$은 소수입니다($\sqrt{23} < 5$이고 $2, 3$으로 나누어떨어지지 않습니다). 그래서 $23 = 6 \cdot 4 - 1$이 가장 작습니다. (1)은 그런 소수가 있다는 것만 말하고 어느 것인지는 말하지 않습니다.
:::
