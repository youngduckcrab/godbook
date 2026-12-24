---
title: 2ᵐ − 1 꼴의 수의 소인수
title_en: Prime Factors of Numbers of the Form 2ᵐ − 1
aliases: [메르센 수, 메르센 소수, 2ᵐ − 1 꼴의 소수, Mersenne number, Mersenne prime]
kind: theorem
field: number-theory
msc: ["11A41", "11A51", "11A15"]
level: undergrad
summary: 2ᵐ − 1이 소수이면 m도 소수이지만, 2¹¹ − 1 = 23 · 89가 보이듯 역은 성립하지 않는다. p가 3 이상인 홀수일 때 2ᵖ − 1은 24로 나누어 7이 남고, 그래서 야코비 기호 (2/(2ᵖ − 1))은 1, (3/(2ᵖ − 1))은 −1이다. p가 홀수인 소수이면 2ᵖ − 1의 모든 소인수는 2p로 나누어 1이 남고 8로 나누어 1이나 7이 남는다.
requires: [divisibility, prime-number, even-and-odd, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, prime-power-divisors, coprime-divisors-product-divides, finite-products-in-a-commutative-ring, euler-phi-function, order-modulo-n, quadratic-residue, legendre-symbol-of-two, jacobi-symbol, jacobi-reciprocity]
proof: full
sources:
  - ref: baker-sesquicentennial-of-m127
    loc: "The Lucas–Lehmer test, 첫 문단과 각주 2, q ≡ 7 (mod 24) 를 적은 문단, p.3; Proof of Theorem 1, p.4"
    checked: original
    note: "각주 2 는 m = ab 이면 2^a − 1 이 2^m − 1 을 나눈다는 등식으로 (1)을 보이고, 2^11 − 1 = 2047 = 23·89 를 들어 역이 성립하지 않는다고 한다((2)). 본문은 홀수인 k ≥ 3 에서 2^k ≡ 8 (mod 24) 라는 귀납으로 q ≡ 7 (mod 24) 를 얻는다. 이 사이트는 법 8 과 법 3 으로 나누어 보인다. 출처의 정리 증명은 q 가 소수일 때 3 이 이차비잉여이고 2 가 이차잉여라는 것을 상호법칙으로 얻으며, (3)은 이것을 q 가 소수인지 모를 때의 야코비 기호로 적은 것이다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasLehmer.lean, Nat.Prime.of_mersenne LucasLehmer.lean:72–76, mersenne_mod_three :112–119, mersenne_mod_eight :121–124, legendreSym_mersenne_two :126–131, legendreSym_mersenne_three :133–140"
    checked: original
    note: "출처는 (1)과, 2^n − 1 을 3 과 8 로 나눈 나머지, 2^p − 1 이 소수일 때 2 와 3 의 르장드르 기호가 1 과 −1 이라는 것을 각각 보조정리로 둔다."
  - ref: judson-abstract-algebra
    loc: "2.4 Exercises 28, p.26"
    checked: original
    note: "출처 연습문제 28 은 p ≥ 2 에서 2^p − 1 이 소수이면 p 도 소수임을 증명하라는 문제로 (1)과 같은 진술이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "1.9.5 Mersenne numbers, Definition 1.16, Theorem 1.23, Example 1.9.3–1.9.4, pp.30–31"
    checked: original
    note: "출처는 k 가 소수일 때만 2^k − 1 을 메르센 수라 부르고, 2047 = 23·89 이라 소수가 아니라고 적는다. (2)와 같은 수이다. Example 1.9.4 의 소수 목록에는 예시 '2¹³ − 1 = 8191이 소수임을 나눗셈 한 번으로 보이기'의 8191 도 있다."
  - ref: stein-elementary-number-theory
    loc: "1.2.3절 The Largest Known Prime, pp.12–13"
    checked: original
    note: "출처는 2^q − 1 꼴의 소수를 메르센 소수라 부른다. 이름의 근거이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$0$ 이상인 정수 $j$에 대한 $2^j$($2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 야코비 기호는 [[jacobi-symbol|야코비 기호]]의 것이다. $m$이 자연수이면 $2^m - 1$은 홀수인 자연수이다.

1. (지수의 약수) $d$, $m$이 $d \mid m$인 자연수이면 $2^d - 1 \mid 2^m - 1$이다. $m \ge 2$이고 $2^m - 1$이 소수이면 $m$은 소수이다.
2. (역은 성립하지 않는다) $11$은 소수이지만 $2^{11} - 1 = 2047 = 23 \cdot 89$는 소수가 아니다.
3. (나머지와 기호) $p \ge 3$이 홀수이고 $q = 2^p - 1$이라 하자. $p$나 $q$가 소수라고는 가정하지 않는다. 그러면 $q \equiv 7 \pmod 8$, $q \equiv 1 \pmod 3$이고 따라서 $q \equiv 7 \pmod{24}$이다. 또 야코비 기호에 대하여
   $$
   \left(\frac{2}{q}\right) = 1, \qquad \left(\frac{3}{q}\right) = -1
   $$
   이다. $q$가 소수이면 $2$는 법 $q$의 [[quadratic-residue|이차잉여]]이고 $3$은 이차비잉여이다.
4. (소인수의 꼴) $p$가 홀수인 소수이고 $\ell$이 $2^p - 1$을 나누는 소수라 하자. 그러면 $\operatorname{ord}_{\ell}(2) = p$이고 $\ell \equiv 1 \pmod{2p}$이며, $\ell \equiv 1 \pmod 8$이거나 $\ell \equiv 7 \pmod 8$이다.
:::

:::english
The powers $2^j$ for integers $j \ge 0$ (with $2^0 = 1$) are those of the entry on prime powers and their divisors, and Jacobi symbols are those of the entry on the Jacobi symbol. If $m$ is a natural number, then $2^m - 1$ is an odd natural number.

1. (Divisors of the exponent) If $d$, $m$ are natural numbers with $d \mid m$, then $2^d - 1 \mid 2^m - 1$. If $m \ge 2$ and $2^m - 1$ is prime, then $m$ is prime.
2. (The converse fails) $11$ is prime but $2^{11} - 1 = 2047 = 23 \cdot 89$ is not prime.
3. (Remainders and symbols) Let $p \ge 3$ be odd and let $q = 2^p - 1$. We do not assume that $p$ or $q$ is prime. Then $q \equiv 7 \pmod 8$ and $q \equiv 1 \pmod 3$, and hence $q \equiv 7 \pmod{24}$. For the Jacobi symbols we have
   $$
   \left(\frac{2}{q}\right) = 1, \qquad \left(\frac{3}{q}\right) = -1.
   $$
   If $q$ is prime, then $2$ is a quadratic residue modulo $q$ and $3$ is a quadratic nonresidue modulo $q$.
4. (Shape of the prime factors) Let $p$ be an odd prime and let $\ell$ be a prime dividing $2^p - 1$. Then $\operatorname{ord}_{\ell}(2) = p$ and $\ell \equiv 1 \pmod{2p}$, and $\ell \equiv 1 \pmod 8$ or $\ell \equiv 7 \pmod 8$.
:::

## 직관

$2^m - 1$은 이진법으로 $1$을 $m$개 늘어놓은 수입니다. $m = 6$이면 $111111$이고, 이것은 $11$을 세 번, 또는 $111$을 두 번 이어 붙인 것이므로 $3$과 $7$로 나누어집니다. 이렇게 길이가 $2$ 이상인 같은 조각 둘 이상으로 끊을 수 있으면 $2^m - 1$은 $1$과 자신이 아닌 약수를 갖습니다. 그래서 $2^m - 1$이 소수일 희망은 $m$이 소수일 때만 있고, 그때도 $2^{11} - 1$처럼 합성수일 수 있습니다.

소수 $\ell$이 $2^p - 1$을 나눈다는 것은 법 $\ell$에서 $2^p \equiv 1$이라는 말입니다. $p$가 소수이면 $2$의 위수는 $1$ 아니면 $p$이고, $1$일 수는 없으므로 $p$입니다. 위수는 $\ell - 1$의 약수이므로 $\ell$의 후보가 크게 줄어듭니다. $2^{11} - 1$의 소인수는 $22$로 나누어 $1$이 남는 소수뿐이고, 그 첫째인 $23$이 실제로 나눕니다.

여러 책이 $2^m - 1$ 꼴의 수를 메르센 수, 그 가운데 소수인 것을 메르센 소수라 부릅니다. $m$이 소수일 때만 메르센 수라고 하는 책도 있어서, 이 사이트는 이 이름을 진술에 쓰지 않고 $2^m - 1$이라고 적습니다.

## 증명

:::idea
(1)은 유한 등비합이다. (3)은 법 $8$과 법 $3$으로 나누어 계산하고 상호법칙을 쓴다. (4)는 위수가 소수 $p$의 약수라는 것과, $2^{p+1}$이 제곱수이면서 $2$와 합동이라는 것을 쓴다.
:::

:::hint
$p + 1 = 2w$이면 $(2^w)^2 = 2 \cdot 2^p \equiv 2 \pmod{\ell}$이다.
:::

:::proof
$m \ge 1$이면 $2^m = 2 \cdot 2^{m-1}$은 짝수이고 $2$ 이상이므로 $2^m - 1$은 홀수인 자연수이다.

**(1)** 첫 문장은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)(iii)을 $c = 2$에 쓴 것이다. $m \ge 2$이고 $m$이 소수가 아니라 하자. $1 < d < m$인 $m$의 약수 $d$가 있고 $2^d - 1 \mid 2^m - 1$이다. 소수의 거듭제곱과 그 약수의 (2)에 의해 $2^1 < 2^d < 2^m$이므로 $1 < 2^d - 1 < 2^m - 1$이고, $2^m - 1$은 소수가 아니다.

**(2)** $11$은 [[quadratic-residue|이차잉여]]의 (8)(ii)를 $k = 3$에 써서 소수이다($2$, $3$으로 나누어떨어지지 않고 $16 > 11$이다). $23 \cdot 89 = 2047 = 2048 - 1$이다.

**(3)** $2^p = 2^3 \cdot 2^{p-3}$이므로 $8 \mid 2^p$이고 $q \equiv -1 \equiv 7 \pmod 8$이다. $p = 2s + 1$이면 $2^p = 4^s \cdot 2 \equiv 1^s \cdot 2 = 2 \pmod 3$이므로 $q \equiv 1 \pmod 3$이다. $8$과 $3$이 $q - 7$을 나누고 $\gcd(8, 3) = 1$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $24 \mid q - 7$이다.

$q \equiv -1 \pmod 8$이므로 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (4)에 의해 $\left(\frac{2}{q}\right) = 1$이다. $q \equiv 1 \pmod 3$이므로 $\gcd(3, q) = 1$이고, $q \equiv 3 \pmod 4$이고 $3 \equiv 3 \pmod 4$이므로 그 (5)에 의해
$$
\left(\frac{3}{q}\right) = -\left(\frac{q}{3}\right) = -\left(\frac{1}{3}\right) = -1
$$
이다(야코비 기호의 (5)(i), (iv)). $q$가 소수이면 야코비 기호의 (2)에 의해 이 값들은 르장드르 기호의 값이고, 그 정의가 마지막 문장을 준다.

**(4)** $2^p - 1$이 홀수이므로 $\ell$은 홀수이고 $\gcd(2, \ell) = 1$이다. $2^p \equiv 1 \pmod{\ell}$이므로 [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_{\ell}(2) \mid p$이고, $p$가 소수이므로 위수는 $1$이거나 $p$이다. 위수가 $1$이면 $2 \equiv 1 \pmod{\ell}$이 되어 $\ell \mid 1$이므로 위수는 $p$이다. 위수의 (4)와 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $p \mid \ell - 1$이다. $\ell$이 홀수이므로 $2 \mid \ell - 1$이고, $p$가 홀수인 소수이므로 $\gcd(2, p) = 1$이다. 서로소인 두 약수의 곱은 약수이므로 $2p \mid \ell - 1$이다.

$p + 1 = 2w$인 자연수 $w$를 잡으면 $(2^w)^2 = 2^{p+1} = 2 \cdot 2^p \equiv 2 \pmod{\ell}$이고 $\ell \nmid 2$이므로 $2$는 법 $\ell$의 이차잉여이다. [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\ell \equiv 1 \pmod 8$이거나 $\ell \equiv 7 \pmod 8$이다.
:::

## 예시와 반례

:::example[2¹³ − 1 = 8191이 소수임을 나눗셈 한 번으로 보이기]
$8191$이 소수가 아니라면 이차잉여의 (8)(ii)에 의해, $91^2 = 8281 > 8191$이므로 $90$ 이하의 소인수 $\ell$이 있습니다. (4)에 의해 $\ell$은 $26$으로 나누어 $1$이 남습니다. $90$ 이하에서 그런 수는 $1$, $27$, $53$, $79$이고 이 가운데 소수는 $53$과 $79$입니다. $53 \equiv 5 \pmod 8$은 (4)의 둘째 조건을 만족하지 않습니다. 남은 $79$로 나누면 $8191 = 79 \cdot 103 + 54$이므로 나누어떨어지지 않습니다. 따라서 $8191$은 소수입니다.
:::

:::example[2⁹ − 1의 인수]
$9 = 3 \cdot 3$이므로 (1)에 의해 $2^3 - 1 = 7$이 $2^9 - 1 = 511$을 나눕니다. $511 = 7 \cdot 73$입니다. $9$는 소수가 아니므로 (4)는 쓸 수 없습니다. 실제로 $7$은 $18$로 나누어 $1$이 남지 않습니다.
:::

:::counterexample[$p = 2$인 경우]
(3)과 (4)는 $p$가 홀수일 때의 말입니다. $p = 2$이면 $q = 3$이고, $3 \equiv 3 \pmod 8$이며 $\left(\frac{3}{3}\right) = 0$이고 $\left(\frac{2}{3}\right) = -1$입니다. $3$은 $2p = 4$로 나누어 $1$이 남지도 않습니다.
:::

## 확인 질문

:::check[$m = 1$이면 (1)의 둘째 문장은 왜 말하지 않는가?]
$2^1 - 1 = 1$은 소수가 아니므로 가정이 성립하지 않습니다. $m \ge 2$라고 적어 두면 $m$이 소수가 아닐 때 $1 < d < m$인 약수 $d$가 있다는 것을 바로 쓸 수 있습니다.
:::

:::check[$2^{23} - 1$의 가장 작은 소인수의 후보로 먼저 나누어 볼 수는 무엇인가?]
(4)에 의해 소인수는 $46$으로 나누어 $1$이 남고 $8$로 나누어 $1$이나 $7$이 남습니다. $47$은 소수이고 $47 \equiv 7 \pmod 8$이므로 첫 후보입니다. 실제로 $2^{23} - 1 = 8388607 = 47 \cdot 178481$입니다.
:::
