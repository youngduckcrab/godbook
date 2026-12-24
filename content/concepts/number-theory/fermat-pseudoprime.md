---
title: 페르마 유사소수
title_en: Fermat Pseudoprimes
aliases: [페르마 판정, 유사소수, 밑 a의 유사소수, Fermat pseudoprime, pseudoprime, Fermat primality test, probable prime]
kind: definition
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: 2 이상인 자연수 n 이 밑 a 의 페르마 판정을 통과한다는 것은 a 의 n − 1 제곱이 법 n 으로 1 과 합동이라는 것이고, 통과하는 합성수를 밑 a 의 페르마 유사소수라 한다. 통과하는 밑은 법과 서로소이다. 341 은 밑 2 의 페르마 유사소수이지만 밑 3 의 판정은 통과하지 못한다.
requires: [prime-number, even-and-odd, divisibility, division-theorem, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, prime-power-divisors, order-modulo-n, fermats-little-theorem, quadratic-residue, coprime-divisors-product-divides]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.4절 Fermat primality testing, Algorithm 5 p.135; 4.4.2소절 A Fermat little theorem-based primality test, Algorithm 6 과 그 뒤 문단 pp.136–137"
    checked: original
    note: "출처의 Algorithm 5 와 6 은 밑 a 를 {2, 3, …, n − 2} 에서 고르고, 먼저 gcd(a, n) 이 1 이 아니면 합성수라고 답한 다음 a^{n−1} ≡ 1 (mod n) 인지 본다. p.136 은 서로소인 a 를 두 가지로 나눠 합동식이 깨지는 a 를 Fermat witness, 성립하는 a 를 Fermat non-witness 라 부른다. 이 항목은 밑을 모든 정수에서 잡고 최대공약수를 따로 보지 않는다. (1)에 의해 서로소가 아닌 밑은 합동식에서 저절로 걸러진다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/FermatPsp.lean 의 머리 설명 FermatPsp.lean:13–45, ProbablePrime FermatPsp.lean:55, FermatPsp FermatPsp.lean:67, coprime_of_probablePrime FermatPsp.lean:79, coprime_of_fermatPsp FermatPsp.lean:123, fermatPsp_base_one FermatPsp.lean:129"
    checked: original
    note: "머리 설명은 n 이 b^{n−1} − 1 을 나누면 밑 b 의 페르마 판정을 통과한다고 하고, 유사소수를 통과하는 합성수로 정한다. 서로소라는 조건은 'automatically true' 이지만 정의에 넣는 책도 있다고 적는다. (1)이 그 내용이고 coprime_of_probablePrime 이 같은 사실이다. fermatPsp_base_one 은 합성수가 밑 1 의 유사소수라는 것으로 (3)의 (ii)와 같다. 출처는 밑이 0 일 때도 모든 합성수가 유사소수라고 적는데, 그것은 출처가 0 이상인 정수의 뺄셈을 쓰기 때문이다. 이 항목은 정수에서 합동을 보므로 밑 0 은 통과하지 못한다((3)의 (iv))."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing, Theorem 2.4.1 (Pseudoprimality)와 그 뒤 문단 p.36, Example 2.4.2 p.37"
    checked: original
    note: "Theorem 2.4.1 은 p > 1 이 소수인 것은 정확히 a 가 법 p 로 0 과 합동이 아닌 모든 a 에서 a^{p−1} ≡ 1 (mod p) 일 때라고 진술한다. (4)의 (iii)이 이것이다. 출처는 합성수의 약수 a 를 밑으로 잡아 모순을 얻고, 이 항목은 같은 a 를 (1)로 처리한다. p.36 은 여러 밑에서 소수처럼 보이는 수를 느슨하게 pseudoprime 이라 부른다. 이 항목의 이름은 밑을 정한 합성수에만 쓴다. Example 2.4.2 는 323 = 17·19 가 밑 2 의 판정을 통과하지 못한다는 계산이다."
  - ref: judson-abstract-algebra
    loc: "7장 Introduction to Cryptography, 추가 연습문제 Primality Testing 의 2–4 p.89"
    checked: original
    note: "3번이 341 이 밑 2 의 유사소수이고 밑 3 의 유사소수가 아님을 보이라고 한다. (5)와 같은 물음이다. 2번은 2^{14} ≡ 4 (mod 15) 로 15 가 소수가 아님을 보인다. 예시 '법 15의 두 밑 4와 7'은 같은 법에서 다른 밑을 쓴다. 출처는 홀수인 합성수에만 유사소수라는 말을 쓴다. 2번의 (d)는 561 이 밑 2 의 유사소수인지 묻는다."
  - ref: oi-wiki-primality-and-factoring
    loc: "素数 (prime.md), Fermat 素性测试 절 prime.md:50–71"
    checked: original
    note: "prime.md:69 가 밑 a 의 페르마 유사소수를 a^{n−1} ≡ 1 (mod n) 인 소수가 아닌 n 으로 정하고 341 = 11·31 과 밑 2 를 예로 든다. (5)의 앞부분과 같다. prime.md:71 은 밑을 하나 정해서는 소수라고 할 수 없으므로 다른 밑도 본다고 이어 간다."
  - ref: planetmath-dynamical-systems
    loc: "table of pseudoprimes below 2000 in bases 2 to 16, 11A51-TableOfPseudoprimesBelow2000InBases2To16.tex:41–62; pseudoprime, 11A51-Pseudoprime.tex:41–43; Fermat compositeness test, 11A51-FermatCompositenessTest.tex:37–39"
    checked: original
    note: "표는 밑 2 부터 16 까지 2000 아래의 유사소수를 늘어놓는다. 밑 2 의 첫 수가 341 이고 밑 3 의 줄에는 341 이 없으며((5)), 밑 3 의 첫 수가 91 이고 밑 2 의 줄에는 91 이 없다(확인 질문 '91은 밑 3의 페르마 유사소수인가? 밑 2에서는 어떤가?'). 밑 4 의 줄에는 15 가 있고 밑 7 의 줄에는 없다(예시 '법 15의 두 밑 4와 7'). 표는 값만 적는다. 둘째 문서는 밑 b 의 유사소수를 b^{p−1} ≡ 1 (mod p) 인 합성수로 소개하고, 셋째 문서는 합동식이 깨지는 b 를 witness 라 부르며 pseudoprime 을 합동식이 성립하는 n 에 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]], $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], 법 $n$에서의 위수 $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이다.

**정의.** $n$이 $2$ 이상인 자연수이고 $a$가 정수라 하자.

- $n$이 **밑 $a$의 페르마 판정을 통과한다**(passes the Fermat test to base $a$)는 것은 정확히 $a^{n-1} \equiv 1 \pmod n$일 때이다.
- $n$이 **밑 $a$의 페르마 유사소수**(Fermat pseudoprime to base $a$)인 것은 정확히 $n$이 합성수이고 밑 $a$의 페르마 판정을 통과할 때이다.

다음이 성립한다. 아래에서 $n$은 $2$ 이상인 자연수이고 $a$, $a'$은 정수이다.

1. (밑은 법과 서로소) 어떤 자연수 $k$에서 $a^k \equiv 1 \pmod n$이면 $\gcd(a, n) = 1$이다. 특히 $n$이 밑 $a$의 페르마 판정을 통과하면 $\gcd(a, n) = 1$이다.
2. (위수로 말하기) $n$이 밑 $a$의 페르마 판정을 통과하는 것은 정확히 $\gcd(a, n) = 1$이고 $\operatorname{ord}_n(a) \mid n - 1$일 때이다.
3. (밑의 동치류)
   - (i) $a \equiv a' \pmod n$이면, $n$이 밑 $a$의 판정을 통과하는 것은 정확히 밑 $a'$의 판정을 통과할 때이다.
   - (ii) $a \equiv 1 \pmod n$이면 $n$은 밑 $a$의 판정을 통과한다.
   - (iii) $a \equiv -1 \pmod n$이면, $n$이 밑 $a$의 판정을 통과하는 것은 정확히 $n$이 홀수이거나 $n = 2$일 때이다.
   - (iv) $n \mid a$이면 $n$은 밑 $a$의 판정을 통과하지 못한다.
4. (소수와 합성수)
   - (i) $n$이 소수이면 $n \nmid a$인 모든 정수 $a$에 대하여 $n$은 밑 $a$의 판정을 통과한다. 따라서 $n \nmid a$인 어떤 $a$에서 $n$이 밑 $a$의 판정을 통과하지 못하면 $n$은 합성수이다.
   - (ii) $d$가 $1 < d < n$인 $n$의 양의 약수이면 $n \nmid d$이고 $n$은 밑 $d$의 판정을 통과하지 못한다.
   - (iii) $n$이 소수인 것은 정확히 $n \nmid a$인 모든 정수 $a$에 대하여 $n$이 밑 $a$의 판정을 통과할 때이다.
5. ($341$) $341 = 11 \cdot 31$은 밑 $2$의 페르마 유사소수이다. 또 $3^{340} \equiv 56 \pmod{341}$이므로 $341$은 밑 $3$의 페르마 판정을 통과하지 못한다.
:::

:::english
Composite numbers are those of the entry on prime numbers, congruences are those of the entry on congruence, $\gcd$ and coprimality are those of the entry on the greatest common divisor, the powers $a^k$ of an integer for integers $k \ge 0$ are those of the entry on powers of a prime and their divisors, and the order modulo $n$, $\operatorname{ord}_n$, is that of the entry on the order modulo $n$.

**Definition.** Let $n$ be a natural number with $n \ge 2$ and let $a$ be an integer.

- We say that $n$ **passes the Fermat test to base $a$** exactly when $a^{n-1} \equiv 1 \pmod n$.
- We say that $n$ is a **Fermat pseudoprime to base $a$** exactly when $n$ is composite and passes the Fermat test to base $a$.

The following hold. Below, $n$ is a natural number with $n \ge 2$, and $a$, $a'$ are integers.

1. (The base is coprime to the modulus) If $a^k \equiv 1 \pmod n$ for some natural number $k$, then $\gcd(a, n) = 1$. In particular, if $n$ passes the Fermat test to base $a$, then $\gcd(a, n) = 1$.
2. (In terms of the order) $n$ passes the Fermat test to base $a$ exactly when $\gcd(a, n) = 1$ and $\operatorname{ord}_n(a) \mid n - 1$.
3. (The class of the base)
   - (i) If $a \equiv a' \pmod n$, then $n$ passes the test to base $a$ exactly when it passes the test to base $a'$.
   - (ii) If $a \equiv 1 \pmod n$, then $n$ passes the test to base $a$.
   - (iii) If $a \equiv -1 \pmod n$, then $n$ passes the test to base $a$ exactly when $n$ is odd or $n = 2$.
   - (iv) If $n \mid a$, then $n$ does not pass the test to base $a$.
4. (Primes and composites)
   - (i) If $n$ is prime, then $n$ passes the test to base $a$ for every integer $a$ with $n \nmid a$. Hence if $n$ fails the test to base $a$ for some $a$ with $n \nmid a$, then $n$ is composite.
   - (ii) If $d$ is a positive divisor of $n$ with $1 < d < n$, then $n \nmid d$ and $n$ does not pass the test to base $d$.
   - (iii) $n$ is prime exactly when $n$ passes the test to base $a$ for every integer $a$ with $n \nmid a$.
5. ($341$) The number $341 = 11 \cdot 31$ is a Fermat pseudoprime to base $2$. Moreover $3^{340} \equiv 56 \pmod{341}$, so $341$ does not pass the Fermat test to base $3$.
:::

## 직관

페르마의 소정리는 소수가 반드시 갖는 성질을 말합니다. $n$이 소수이면 $n$의 배수가 아닌 $a$마다 $a^{n-1}$을 $n$으로 나눈 나머지가 $1$입니다. 이것을 거꾸로 세워 검사로 씁니다. $n$이 소수인지 모를 때 $a$를 하나 골라 $a^{n-1}$의 나머지를 구합니다. $1$이 아니면 $n$은 합성수입니다. 그 $a$가 합성수라는 증거이고, 이때 $1$과 $n$ 이외의 약수는 하나도 알아내지 않았습니다.

나머지가 $1$이면 아무 결론도 나지 않습니다. 소수라면 당연히 그렇고, 합성수인데도 그럴 수 있습니다. 뒤의 경우에 이름을 붙인 것이 페르마 유사소수입니다. 이름에 언제나 밑이 붙는다는 점에 주의하세요. $341$은 밑 $2$에서는 소수처럼 행동하지만 밑 $3$에서는 들통이 납니다((5)).

밑은 법 $n$의 동치류만 중요하므로((3)의 (i)) $1, \dots, n - 1$에서 고르면 됩니다. 그 가운데 $1$은 어떤 $n$도 통과시키고 $n - 1$은 홀수인 $n$을 모두 통과시켜서 홀수인 $n$에 대해 알려 주는 것이 없습니다. $n$과 서로소가 아닌 밑은 반대로 절대 통과하지 못합니다((1)). $a$와 $n$이 $d > 1$을 함께 약수로 가지면 $a^k$은 언제나 $d$의 배수여서 $1$과 합동일 수 없기 때문입니다.

모든 밑을 다 써 보면 소수와 합성수가 갈립니다((4)의 (iii)). 다만 합성수를 드러내는 밑으로 (4)의 (ii)가 보장하는 것은 $n$의 약수입니다. $n$과 $1$보다 큰 공약수를 갖는 밑에서만 드러나는 합성수가 있다면, 그런 수에서 이 검사는 약수를 찾는 일과 다르지 않습니다. 그래서 $n$과 서로소인 밑 가운데 몇 개나 통과하는지가 다음 물음이 됩니다.

## 증명

:::idea
(1)은 공통인 약수가 $1$을 나누게 된다는 것이다. 나머지는 (1)과 위수의 성질, 페르마의 소정리에서 나온다. $341$은 두 소인수 $11$과 $31$로 나눈 나머지를 따로 본다.
:::

:::hint
$d$가 $a$와 $n$을 모두 나누고 $a^k = 1 + nc$이면 $d$는 무엇을 나눌까?
:::

:::hint
$2^{10} = 1024$를 $341$로 나누어 보자.
:::

:::proof
**(1)** $a^k \equiv 1 \pmod n$이면 $a^k - 1 = nc$인 정수 $c$가 있다. $d = \gcd(a, n)$이라 하자. $k \ge 1$이므로 $a^k = a^{k-1} \cdot a$이고 $d \mid a^k$이다. $d \mid n$이므로 $d \mid a^k - nc = 1$이다. $d \ge 1$이고 $1$의 양의 약수는 $1$ 이하이므로 $d = 1$이다. 둘째 문장은 자연수 $k = n - 1$에 쓴 것이다.

**(2)** $n$이 통과하면 (1)에 의해 $\gcd(a, n) = 1$이고, 위수의 (2)를 지수 $n - 1$에 쓰면 $\operatorname{ord}_n(a) \mid n - 1$이다. 거꾸로 $\gcd(a, n) = 1$이고 $\operatorname{ord}_n(a) \mid n - 1$이면 같은 (2)에 의해 $a^{n-1} \equiv 1 \pmod n$이다.

**(3)** (i) $a \equiv a'$이면 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $a^{n-1} \equiv (a')^{n-1} \pmod n$이다. [[congruence-is-an-equivalence-relation|합동은 동치관계]]이므로 한쪽이 $1$과 합동인 것은 정확히 다른 쪽이 $1$과 합동일 때이다.

(ii) $1^{n-1} = 1$이므로 (i)에서 나온다.

(iii) (i)에 의해 $a = -1$이라 해도 된다. $n$이 홀수이면 $n - 1 = 2m$인 정수 $m \ge 1$이 있고 $(-1)^{2m} = ((-1)^2)^m = 1$이므로 통과한다. $n = 2$이면 $(-1)^1 = -1$이고 $-1 - 1 = -2$는 $2$의 배수이므로 통과한다. $n$이 짝수이고 $n > 2$이면 $n - 1 = 2m + 1$인 정수 $m \ge 1$이 있고 $(-1)^{2m+1} = -1$이다. $-1 \equiv 1 \pmod n$이면 $n \mid 2$이고 $n \le 2$가 되어 모순이다. 따라서 통과하지 못한다.

(iv) $n \mid a$이면 $n$은 $a$와 $n$의 공약수이므로 $\gcd(a, n) \ge n \ge 2$이다. (1)에 의해 통과하지 못한다.

**(4)** (i) 앞 문장은 [[fermats-little-theorem|페르마의 소정리]]의 (1)이다. 뒤 문장의 $n$은 소수가 아니고 $2$ 이상이므로 합성수이다.

(ii) $d$는 자연수이고 $d < n$이다. $n \mid d$이면 $n \le d$가 되어 모순이므로 $n \nmid d$이다. $d$는 $d$와 $n$의 공약수이므로 $\gcd(d, n) \ge d > 1$이고, (1)에 의해 $n$은 밑 $d$의 판정을 통과하지 못한다.

(iii) $n$이 소수이면 (i)이다. $n$이 소수가 아니면 $n \ge 2$이므로 $1$도 $n$도 아닌 양의 약수 $d$가 있고 $1 < d < n$이다. (ii)에 의해 $n \nmid d$이고 $n$은 밑 $d$의 판정을 통과하지 못한다.

**(5)** $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $11$은 소수이다. $31 = 2 \cdot 15 + 1 = 3 \cdot 10 + 1 = 4 \cdot 7 + 3 = 5 \cdot 6 + 1$이고 $6^2 > 31$이므로 $31$도 소수이다. $341 = 11 \cdot 31$은 $1 < 11 < 341$인 약수 $11$을 가지므로 합성수이다.

$2^{10} = 1024 = 3 \cdot 341 + 1$이므로 $2^{10} \equiv 1 \pmod{341}$이고, $2^{340} = (2^{10})^{34} \equiv 1 \pmod{341}$이다. 따라서 $341$은 밑 $2$의 페르마 유사소수이다.

$3^5 = 243 = 22 \cdot 11 + 1$이므로 $3^{340} = (3^5)^{68} \equiv 1 \pmod{11}$이고, $56 = 5 \cdot 11 + 1$이므로 $3^{340} \equiv 56 \pmod{11}$이다. 법 $31$에서는 $3^3 = 27 \equiv -4$이므로 $3^9 \equiv -64 \equiv -2$이고 $3^{10} \equiv -6$이다. 페르마의 소정리에 의해 $3^{30} \equiv 1 \pmod{31}$이고 $340 = 30 \cdot 11 + 10$이므로 $3^{340} \equiv 3^{10} \equiv -6 \pmod{31}$이다. $56 - (-6) = 62 = 2 \cdot 31$이므로 $3^{340} \equiv 56 \pmod{31}$이다. 서로 다른 소수 $11$과 $31$은 서로소이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $341 \mid 3^{340} - 56$이다. $56 - 1 = 55$는 $341$의 배수가 아니므로 $3^{340} \not\equiv 1 \pmod{341}$이고, $341$은 밑 $3$의 판정을 통과하지 못한다.
:::

## 예시와 반례

:::example[법 15의 두 밑 4와 7]
$n = 15 = 3 \cdot 5$는 합성수입니다. $4^2 = 16 \equiv 1 \pmod{15}$이므로 $4^{14} = (4^2)^7 \equiv 1$이고, $15$는 밑 $4$의 페르마 유사소수입니다. 한편 $7^2 = 49 \equiv 4$이고 $7^4 \equiv 16 \equiv 1$이므로 $7^{14} = (7^4)^3 \cdot 7^2 \equiv 4 \pmod{15}$입니다. $15$는 밑 $7$의 판정을 통과하지 못하고, 이 계산만으로도 $15$가 합성수임을 압니다. (2)로 보면 $\operatorname{ord}_{15}(4) = 2$는 $14$를 나누고 $\operatorname{ord}_{15}(7) = 4$는 나누지 않습니다.
:::

:::counterexample[소수 5와 밑 10]
(4)의 (i)에서 $n \nmid a$라는 가정을 빼면 결론이 깨집니다. $5$는 소수이지만 $10^4 = 10000 \equiv 0 \pmod 5$이므로 밑 $10$의 판정을 통과하지 못합니다. 밑이 $n$의 배수일 때의 실패는 $n$이 합성수라는 증거가 아닙니다.
:::

:::counterexample[밑 2만 보고 소수라고 하면 틀리는 341]
"$2^{n-1} \equiv 1 \pmod n$이면 $n$은 소수이다"는 거짓입니다. (5)에 의해 $341$은 이 합동식을 만족하지만 $11 \cdot 31$입니다. 페르마의 소정리의 역이 밑 하나에서는 성립하지 않는 것입니다. 모든 밑을 쓰면 (4)의 (iii)처럼 역이 됩니다.
:::

## 확인 질문

:::check[91은 밑 3의 페르마 유사소수인가? 밑 2에서는 어떤가?]
$91 = 7 \cdot 13$은 합성수입니다. $3^6 = 729 = 8 \cdot 91 + 1$이므로 $3^{90} = (3^6)^{15} \equiv 1 \pmod{91}$이고, $91$은 밑 $3$의 페르마 유사소수입니다. 밑 $2$에서는 $2^{12} = 4096 = 45 \cdot 91 + 1$이므로 $2^{90} = (2^{12})^7 \cdot 2^6 \equiv 64 \pmod{91}$입니다. $64 \not\equiv 1$이므로 통과하지 못합니다. $341$과 반대로, 밑 $3$은 속고 밑 $2$는 속지 않습니다.
:::

:::check[9가 통과하는 밑을 1부터 8까지에서 모두 찾아라.]
$1$과 $8$뿐입니다. (1)에 의해 $3$의 배수는 통과하지 못합니다. $a$가 $9$와 서로소이면 $\operatorname{ord}_9(a)$는 [[order-modulo-n|법 n에서의 위수]]의 (4)에 의해 $\varphi(9) = 6$을 나눕니다. 통과하려면 (2)에 의해 $8$도 나누어야 하므로 $6$과 $8$의 공약수인 $1$이나 $2$여야 하고, $a^2 \equiv 1 \pmod 9$입니다. $1, 2, 4, 5, 7, 8$의 제곱을 $9$로 나눈 나머지는 차례로 $1, 4, 7, 7, 4, 1$이므로 $1$과 $8$만 남습니다. 이 둘은 (3)의 (ii)와 (iii)에 의해 통과합니다.
:::
