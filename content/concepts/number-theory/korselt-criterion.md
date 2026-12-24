---
title: 코르셀트의 판정법
title_en: Korselt's Criterion
aliases: [코르셀트 판정, 코르셀트 정리, Korselt criterion, Korselt's theorem]
kind: theorem
field: number-theory
msc: ["11A51", "11A07"]
level: undergrad
summary: 합성수 n 이 카마이클 수인 것은 정확히 n 에 제곱 인수가 없고 n 의 모든 소인수 p 에서 p − 1 이 n − 1 을 나눌 때이다. 이것은 또 모든 정수 a 에서 a 의 n 제곱이 법 n 으로 a 와 합동이라는 것과 같다.
requires: [carmichael-number, fermat-pseudoprime, squarefree-number, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, greatest-common-divisor, common-divisor-divides-gcd, coprime-to-modulus, coprime-divides-product, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, order-modulo-n, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-multiplicative, chinese-remainder-theorem, primitive-root-modulo-n, primitive-roots-modulo-odd-prime-powers, fermats-little-theorem]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.1.1소절 Korselt's theorem, Lemma 4.1 p.126, Theorem 4.1 (Korselt) p.126 과 그 증명 pp.127–128, Corollary 4.1 pp.128–129"
    checked: original
    note: "Theorem 4.1 이 (3)의 (가)와 (나)의 동치이고, 두 정의가 같다는 Corollary 4.1 이 (가)와 (다)의 동치이다. (가)에서 (나)로 가는 증명은 출처의 첫 증명과 같이 소수의 거듭제곱 법의 원시근과 중국인의 나머지 정리로 밑을 만든다. 출처 p.128 은 a^n ≡ a 에 a = p 를 넣어 제곱 인수가 없다는 것을 보이는 다른 증명도 싣는다. n 이 홀수라는 것은 출처의 Lemma 4.1 의 둘째 증명처럼 밑 −1 로 본다. 이 항목은 원시근을 쓰는 단계를 지수가 n − 1 이 아니어도 쓸 수 있게 (1)로 떼어 놓았다. (나)에서 (다)로 가는 단계는 출처의 Corollary 4.1 의 증명과 같다. 확인 질문 'p가 홀수인 소수일 때 2p가 카마이클 수일 수 있는가?'는 Lemma 4.1 의 첫 증명과 같이 소인수의 p − 1 이 n − 1 을 나눈다는 것에서 모순을 얻는다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/CarmichaelNumber.lean 의 squarefree CarmichaelNumber.lean:97, prime_sub_one_dvd CarmichaelNumber.lean:118, isCarmichael_iff_korselt CarmichaelNumber.lean:127"
    checked: original
    note: "isCarmichael_iff_korselt 가 (3)의 (가)와 (나)의 동치를 형식 증명한다. 출처의 정의는 n > 2 를 조건으로 갖고, 이 항목은 합성수에서 진술한다. squarefree 의 증명은 p^2 | n 이라 하고 법 p^2 의 단원군의 생성원을 법 n 으로 들어 올려 φ(p^2) | n − 1 을 얻는다. (1)과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 카마이클 수는 [[carmichael-number|카마이클 수]], 소인수와 제곱 인수가 없는 수는 [[squarefree-number|제곱 인수가 없는 수]], 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

1. (모든 단원에 통하는 지수) $n$, $k$가 자연수이고 $\gcd(a, n) = 1$인 모든 정수 $a$에 대하여 $a^k \equiv 1 \pmod n$이라 하자. $p$가 홀수인 소수이고 $r$, $m$이 $n = p^r m$, $p \nmid m$인 자연수이면
   $$
   p^{r-1}(p - 1) \mid k
   $$
   이다.
2. (소인수마다 보기) $n$이 제곱 인수가 없는 자연수이고 $x$가 정수라 하자. $n \mid x$인 것은 정확히 $n$의 모든 소인수 $p$에 대하여 $p \mid x$일 때이다.
3. (코르셀트의 판정법) $n$이 합성수일 때 다음 세 조건은 서로 동치이다.
   - (가) $n$은 카마이클 수이다.
   - (나) $n$은 제곱 인수가 없는 수이고, $n$의 모든 소인수 $p$에 대하여 $p - 1 \mid n - 1$이다.
   - (다) 모든 정수 $a$에 대하여 $a^n \equiv a \pmod n$이다.
:::

:::english
Composite numbers are those of the entry on prime numbers, Carmichael numbers are those of the entry on Carmichael numbers, prime factors and squarefree numbers are those of the entry on squarefree numbers, and powers of integers are those of the entry on powers of a prime and their divisors.

1. (An exponent that works for all units) Let $n$, $k$ be natural numbers such that $a^k \equiv 1 \pmod n$ for every integer $a$ with $\gcd(a, n) = 1$. If $p$ is an odd prime and $r$, $m$ are natural numbers with $n = p^r m$ and $p \nmid m$, then
   $$
   p^{r-1}(p - 1) \mid k.
   $$
2. (Looking at each prime factor) Let $n$ be a squarefree natural number and let $x$ be an integer. Then $n \mid x$ exactly when $p \mid x$ for every prime factor $p$ of $n$.
3. (Korselt's criterion) When $n$ is composite, the following three conditions are equivalent.
   - (a) $n$ is a Carmichael number.
   - (b) $n$ is squarefree, and $p - 1 \mid n - 1$ for every prime factor $p$ of $n$.
   - (c) $a^n \equiv a \pmod n$ for every integer $a$.
:::

## 직관

카마이클 수인지 정의대로 확인하려면 서로소인 밑을 모두 넣어 보아야 합니다. 코르셀트의 판정법은 그 일을 $n$의 소인수분해를 보는 일로 바꿉니다. $n$이 서로 다른 소수의 곱이고, 소인수 $p$마다 $p - 1$이 $n - 1$을 나누는지만 보면 됩니다.

왜 이 조건일까요? $n = p_1 p_2 \cdots p_s$가 서로 다른 소수의 곱이면, 법 $n$의 합동은 소인수마다의 합동을 모은 것입니다((2)). 법 $p$에서는 페르마의 소정리에 의해 지수를 $p - 1$만큼씩 줄여도 됩니다. 그래서 $p - 1 \mid n - 1$이면 $a^{n-1}$은 법 $p$에서 저절로 $1$입니다.

거꾸로 갈 때는 시험하는 밑을 잘 골라야 합니다. 법 $p^r$에서 위수가 가장 큰 원시근을 가져와, 나머지 인수 $m$에 대해서는 $1$로 맞춘 $a$를 중국인의 나머지 정리로 만듭니다. 이 $a$는 $n$과 서로소이므로 통과해야 하고, 그러면 원시근의 위수 $p^{r-1}(p - 1)$이 $n - 1$을 나눕니다. 여기서 두 결론이 한꺼번에 나옵니다. $p - 1$이 $n - 1$을 나누고, $r \ge 2$였다면 $p$까지 $n - 1$을 나누게 되는데 $p$는 $n$을 나누므로 그럴 수 없습니다. 제곱 인수가 없다는 조건은 이렇게 나옵니다.

(다)는 서로소라는 말이 없는 꼴입니다. 카마이클 수 $n$과 서로소가 아닌 밑에서 $a^{n-1} \equiv 1$은 깨지지만, 양변에 $a$를 곱한 $a^n \equiv a$는 살아남습니다. 카마이클 수를 (다)로 정의하는 책도 있고, 이 정리에 의해 같은 말입니다.

## 증명

:::idea
(1)은 원시근과 중국인의 나머지 정리로 밑 하나를 만들어 얻는다. (3)은 (가)에서 (나)를 (1)로, (나)에서 (다)를 (2)와 페르마의 소정리로, (다)에서 (가)를 약분으로 보인다.
:::

:::hint
$a \equiv g \pmod{p^r}$이고 $a \equiv 1 \pmod m$인 $a$는 $n$과 서로소인가?
:::

:::hint
(가)에서 (나)로 갈 때 (1)은 홀수인 소인수에만 쓸 수 있다. $n$이 짝수가 아니라는 것을 밑 $-1$로 먼저 보이자.
:::

:::hint
제곱 인수가 없는 $n$과 정수 $x$에서 $d = \gcd(x, n)$이라 하고 $n = dc$로 쓰자. $c$에 소인수가 있다면?
:::

:::proof
**(1)** [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (2)에 의해 법 $p^r$의 원시근 $g$가 있다. 곧 $\gcd(g, p^r) = 1$이고 $\operatorname{ord}_{p^r}(g) = \varphi(p^r)$이다. $p \nmid m$이므로 소수의 거듭제곱과 그 약수의 (4)에 의해 $\gcd(p^r, m) = 1$이고, [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해
$$
\begin{aligned}
a &\equiv g \pmod{p^r}, \\
a &\equiv 1 \pmod m
\end{aligned}
$$
인 정수 $a$가 있다. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(a, p^r) = 1$이고 $\gcd(a, m) = 1$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (1)에 의해 $\gcd(a, n) = 1$이므로 가정에 의해 $a^k \equiv 1 \pmod n$이다. $p^r \mid n$이므로 $a^k \equiv 1 \pmod{p^r}$이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $g^k \equiv a^k \equiv 1 \pmod{p^r}$이다. [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\varphi(p^r) \mid k$이고, [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(p^r) = p^{r-1}(p - 1)$이다.

**(2)** $n \mid x$이면 $n$의 소인수 $p$는 $p \mid n$이므로 $p \mid x$이다.

거꾸로 $n$의 모든 소인수가 $x$를 나눈다고 하자. $d = \gcd(x, n)$이라 하고 $n = dc$로 쓰자. $c$는 자연수이다. $c \ge 2$이면 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $c$의 소인수 $q$가 있다. $q \mid n$이므로 가정에 의해 $q \mid x$이고, $q$는 $x$와 $n$의 공약수이다. [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1에 의해 $q \mid d$이고, $q^2 \mid dc = n$이 되어 $n$이 제곱 인수가 없는 수라는 것에 어긋난다. 따라서 $c = 1$이고 $n = d \mid x$이다.

**(3)** (가)이면 (나)이다. $\gcd(-1, n) = \gcd(1, n) = 1$이므로 $n$은 밑 $-1$의 페르마 판정을 통과한다. [[fermat-pseudoprime|페르마 유사소수]]의 (3)의 (iii)에 의해 $n$은 홀수이거나 $n = 2$이고, $2$는 합성수가 아니므로 $n$은 홀수이다.

$p$를 $n$의 소인수라 하자. $n$이 홀수이므로 $p \ne 2$이고 $p$는 홀수인 소수이다. 소수의 거듭제곱과 그 약수의 (5)에 의해 $n = p^r m$, $p \nmid m$인 자연수 $r$, $m$이 있다. $n \ge 2$이고 (가)이므로 (1)을 $k = n - 1$에 쓸 수 있고, $p^{r-1}(p - 1) \mid n - 1$이다. 따라서 $p - 1 \mid n - 1$이다. $r \ge 2$이면 $p \mid p^{r-1}$이므로 $p \mid n - 1$이고, $p \mid n$이므로 $p \mid 1$이 되어 모순이다. 따라서 $r = 1$이고 $p^2 \nmid n$이다. $n$의 소인수가 아닌 소수 $q$에서는 $q \nmid n$이므로 $q^2 \nmid n$이다. 제곱 인수가 없는 수의 (1)의 (i)에 의해 $n$은 제곱 인수가 없는 수이다.

(나)이면 (다)이다. $a$를 정수라 하자. (2)에 의해 $n$의 소인수 $p$마다 $p \mid a^n - a$임을 보이면 된다. $p \mid a$이면 $p \mid a^n$이므로 성립한다. $p \nmid a$이면 (나)에 의해 $n - 1 = (p - 1)c$인 자연수 $c$가 있고, [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $a^{n-1} = (a^{p-1})^c \equiv 1 \pmod p$이다. 양변에 $a$를 곱하면 $a^n \equiv a \pmod p$이다.

(다)이면 (가)이다. $\gcd(a, n) = 1$이라 하자. $n \mid a^n - a = a(a^{n-1} - 1)$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $n \mid a^{n-1} - 1$이다. 곧 $a^{n-1} \equiv 1 \pmod n$이다.
:::

## 예시와 반례

:::example[2821을 소인수로 판정하기]
$2821 = 7 \cdot 13 \cdot 31$은 서로 다른 세 소수의 곱이므로 제곱 인수가 없습니다. $2820 = 6 \cdot 470 = 12 \cdot 235 = 30 \cdot 94$이므로 $p - 1$은 모두 $2820$을 나눕니다. (3)에 의해 $2821$은 카마이클 수입니다. 거듭제곱은 하나도 계산하지 않았습니다.
:::

:::counterexample[제곱 인수가 있는 45]
(나)에서 "제곱 인수가 없다"를 빼면 결론이 깨집니다. $45 = 3^2 \cdot 5$이고 $44 = 2 \cdot 22 = 4 \cdot 11$이므로 $3 - 1$과 $5 - 1$은 $44$를 나눕니다. 그러나 $2^6 = 64 \equiv 1 \pmod 9$이므로 $2^{44} = (2^6)^7 \cdot 2^2 \equiv 4 \pmod 9$이고, $2^{44} \not\equiv 1 \pmod{45}$입니다. $45$는 카마이클 수가 아닙니다. (1)에 의하면 $44$가 $3 \cdot 2 = 6$의 배수여야 합니다.
:::

:::counterexample[법 8과 지수 2]
(1)에서 $p$가 홀수라는 가정을 빼면 결론이 깨집니다. $1, 3, 5, 7$의 제곱 $1, 9, 25, 49$는 모두 법 $8$로 $1$과 합동이므로 홀수인 모든 $a$에서 $a^2 \equiv 1 \pmod 8$입니다. 그런데 $8 = 2^3 \cdot 1$에서 $2^{3-1}(2 - 1) = 4$는 지수 $2$를 나누지 않습니다. 법 $8$의 원시근이 없기 때문입니다.
:::

## 확인 질문

:::check[21은 카마이클 수인가? 거듭제곱을 계산하지 말고 답하라.]
아닙니다. $21 = 3 \cdot 7$은 제곱 인수가 없고 $3 - 1 = 2$는 $20$을 나누지만, $7 - 1 = 6$은 $20$을 나누지 않습니다. (나)가 성립하지 않으므로 (3)에 의해 카마이클 수가 아닙니다.
:::

:::check[p가 홀수인 소수일 때 2p가 카마이클 수일 수 있는가?]
없습니다. $2p$가 카마이클 수라면 (나)에 의해 $p - 1$이 $2p - 1 = 2(p - 1) + 1$을 나누고, 따라서 $p - 1 \mid 1$이어서 $p = 2$입니다. 이것은 $p$가 홀수라는 데 어긋납니다. 밑 $-1$로도 바로 보입니다. $2p$는 $2$보다 큰 짝수이므로 [[fermat-pseudoprime|페르마 유사소수]]의 (3)의 (iii)에 의해 밑 $-1$의 판정을 통과하지 못하는데, $-1$은 $2p$와 서로소입니다.
:::
