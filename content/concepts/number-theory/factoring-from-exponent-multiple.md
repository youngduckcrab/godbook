---
title: 모든 단원에 통하는 지수로 인수분해하기
title_en: Factoring from a Universal Exponent
aliases: [φ(n)을 알 때의 인수분해, 복호 지수로 인수분해, 지수의 배수로 인수분해, factoring n given phi(n), factoring n given d, universal exponent factoring]
kind: theorem
field: number-theory
msc: ["11Y05", "94A60"]
level: undergrad
summary: 서로 다른 두 소수의 곱 n 과 φ(n) 을 알면 두 소수는 이차식 x² − (n + 1 − φ(n))x + n 의 근이다. 더 일반적으로 n 과 서로소인 모든 a 에서 a^M ≡ 1 인 M 을 알면, M 의 홀수 부분에서 시작해 제곱을 되풀이하며 1 의 제곱근 가운데 ±1 이 아닌 것을 찾아 약수를 얻는다. 서로 다른 소인수가 둘 이상이면 밑을 고르게 고를 때 실패할 확률은 1/2 이하이고, 소수의 거듭제곱에서는 이 확률 어림이 성립하지 않는다.
proof: full
requires: [prime-number, even-and-odd, divisibility, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, prime-power-divisors, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, euler-phi-is-multiplicative, euler-phi-of-prime-power, euler-theorem, power-by-repeated-squaring-in-a-ring, distinct-prime-factors-bound, square-roots-modulo-n, uniform-distribution, product-probability-space, fermat-liars-subgroup, strong-probable-prime, miller-rabin-bound, perfect-power-test]
sources:
  - ref: stein-elementary-number-theory
    loc: "3.4.1절 Factoring n Given ϕ(n), p.61; Example 3.4.1, pp.61–62; 3.4.3절 Factoring n Given d, pp.63–65; Algorithm 3.4.5, p.64; Example 3.4.8, p.65; 3.5절, Exercise 3.3, p.67, Exercise 3.7 (a), p.68"
    checked: original
    note: "3.4.1절은 n = pq 에서 p + q = n + 1 − ϕ(n) 이므로 x^2 − (p + q)x + pq = (x − p)(x − q) 의 근을 근의 공식으로 구한다. (1)이 그것을 정수의 셈으로 적은 것이다. 3.4.3절은 n = pq(서로 다른 홀수인 소수)이고 서로소인 모든 a 에서 a^m ≡ 1 인 m 이 주어질 때, 무작위로 고른 몇 개의 밑에서 a^{m/2} ≡ 1 이면 m 을 2 로 나누고, 그렇지 않으면 무작위 밑으로 gcd(a^{m/2} − 1, n) 을 구하는 확률적 알고리즘을 주고(p.64), 'we will not analyze the probability here' 라고 적는다. 같은 쪽에서 a^{m/2} ≢ 1 인 밑이 하나라도 있으면 그런 밑이 절반이라는 것을 준동형의 핵으로 설명한다. 3.4.3절 첫 문장은 이 절에서 'finding the decryption key d for an RSA cryptosystem is, in practice, at least as difficult as factoring n' 을 보인다고 적는다(p.63). 출처는 여러 밑으로 m 을 줄여 가지만, 이 항목의 (2)는 밑 하나마다 M 의 홀수 부분 u 에서 시작해 제곱을 되풀이한다. (3)은 서로 다른 소인수가 둘 이상인 홀수 n 에서 실패할 확률이 1/2 이하라는 것을 증명하고, (4)는 소수의 거듭제곱에서 그것이 거짓이라는 것을 보인다. 3.4.3절 둘째 문단은 a^{ed} ≡ a 인 d 에서 m = ed − 1 을 쓴다. (5)가 그 지수이다. Exercise 3.3 은 서로 다른 세 소수의 곱 n = pqr 를 n, ϕ(n) 과 양의 약수의 합 σ(n) 에서 인수분해하게 한다. (1)과 같은 발상을 소인수가 셋일 때 쓰는 문제이다. Exercise 3.7 (a)는 이 알고리즘으로 주어진 수를 인수분해하게 한다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "3.12.2절 RSA, p.123"
    checked: original
    note: "출처는 RSA 의 복호가 맞는 까닭을 e_B d_B − 1 = kφ(n_B) 와 오일러 정리로 설명한다. (5)가 같은 계산이다."
  - ref: oi-wiki-primality-and-factoring
    loc: "Miller–Rabin 素性测试, prime.md:87–97"
    checked: original
    note: "출처의 밀러–라빈 판정은 n − 1 = u·2^t 에서 a^u 를 구한 뒤 제곱을 되풀이한다. (2)의 절차는 n − 1 대신 M 을 쓴 같은 계산이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
소수, 합성수, 양의 약수는 [[prime-number|소수]]의 것이고, $\gcd$는 [[greatest-common-divisor|최대공약수]], 합동은 [[congruence-modulo-n|합동]], 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $U(n)$과 $[a]$는 [[group-of-units-modulo-n|법 n의 단원군]]과 [[integers-modulo-n|법 n의 정수]]의 것이다. 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]], 곱 확률공간과 $\operatorname{Seq}$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다.

1. ($\varphi(n)$에서) $p$, $q$가 $p > q$인 소수이고 $n = pq$라 하자. $S = n + 1 - \varphi(n)$으로 두면 $S = p + q$이고, 모든 정수 $x$에서
   $$
   x^2 - Sx + n = (x - p)(x - q)
   $$
   이다. $S^2 - 4n = w^2$인 자연수 $w$가 하나 있고 $w = p - q$이며, $2p = S + w$, $2q = S - w$이다.
2. (홀수 부분에서 시작하는 절차) $n \ge 3$이 홀수이고 $M$이 자연수이며, $\gcd(a, n) = 1$인 모든 정수 $a$에서 $a^M \equiv 1 \pmod n$이라 하자. 그러면 $M$은 짝수이고, $M = 2^K u$인 자연수 $K$와 홀수인 자연수 $u$가 하나씩 있다. $1 \le a \le n - 1$인 정수 $a$에 대하여 다음과 같이 정한다.
   - $\gcd(a, n) > 1$이면 $g = \gcd(a, n)$이라 한다.
   - $\gcd(a, n) = 1$이면 $0 \le i \le K$에서 $a^{2^i u}$를 $n$으로 나눈 나머지를 $b_i$라 한다. $b_K = 1$이다. $b_i \ne 1$, $b_i \ne n - 1$, $b_{i+1} = 1$인 $0 \le i \le K - 1$이 있으면 그런 $i$는 하나뿐이고, $g = \gcd(b_i - 1, n)$이라 한다.
   - 그 밖의 경우 $a$를 **실패하는 밑**이라 한다.

   $g$가 정해지면 $1 < g < n$이고 $g \mid n$이다. $a$가 실패하는 밑인 것은 정확히 $\gcd(a, n) = 1$이고, $a^u \equiv 1 \pmod n$이거나 $a^{2^i u} \equiv -1 \pmod n$인 $0 \le i \le K - 1$이 있을 때이다. $b_0$을 구하는 데 반복 제곱을 쓰고, 그 뒤로는 법 $n$의 제곱을 많아야 $K$번 한다.
3. (소인수가 둘 이상일 때의 확률) (2)의 상황에서 $n$의 서로 다른 소인수의 개수가 $2$ 이상이라 하자. $\Omega = \{1, \dots, n - 1\}$ 위의 균등 확률공간에서 실패하는 밑 전체의 사건 $A$의 확률은 $\dfrac{\varphi(n)}{2(n - 1)}$ 이하이고, 따라서 $\dfrac{1}{2}$ 이하이다. $t$가 자연수이면 $\Omega$ 위의 균등 확률공간 $t$개의 곱 확률공간에서 $\operatorname{Seq}(A, \dots, A)$의 확률은 $\left(\dfrac{1}{2}\right)^t$ 이하이다.
4. (소수의 거듭제곱) (2)의 상황에서 $n = p^e$($p$는 소수, $e$는 자연수)라 하자. $a$가 실패하는 밑인 것은 정확히 $\gcd(a, n) = 1$일 때이고, (3)의 사건 $A$의 확률은 $\dfrac{\varphi(n)}{n - 1}$이며 $\dfrac{1}{2}$보다 크다. 특히 $e = 1$이면 그 확률은 $1$이다.
5. (곱해서 $\varphi(n)$으로 $1$이 되는 두 지수) $n \ge 3$이고 $k$, $k'$이 자연수이며 $kk' \equiv 1 \pmod{\varphi(n)}$이고 $kk' \ge 2$이면, $M = kk' - 1$은 자연수이고 $\gcd(a, n) = 1$인 모든 정수 $a$에서 $a^M \equiv 1 \pmod n$이다.
:::

:::english
Primes, composite numbers and positive divisors are those of the entry on prime numbers; $\gcd$ is that of the entry on the greatest common divisor, congruences are those of the entry on congruence, and integer powers are those of the entry on prime powers and their divisors. $\varphi$ is Euler's phi function, and $U(n)$ and $[a]$ are those of the entries on the group of units modulo $n$ and the integers modulo $n$. The number of distinct prime factors is that of (1) of the entry on the number of distinct prime factors. Uniform probability spaces are those of the entry on the uniform distribution, and product probability spaces and $\operatorname{Seq}$ are those of the entry on product probability spaces and Bernoulli trials.

1. (From $\varphi(n)$) Let $p$, $q$ be primes with $p > q$ and $n = pq$. Put $S = n + 1 - \varphi(n)$. Then $S = p + q$, and for every integer $x$
   $$
   x^2 - Sx + n = (x - p)(x - q).
   $$
   There is exactly one natural number $w$ with $S^2 - 4n = w^2$; it is $w = p - q$, and $2p = S + w$, $2q = S - w$.
2. (A procedure starting from the odd part) Let $n \ge 3$ be odd and $M$ a natural number with $a^M \equiv 1 \pmod n$ for every integer $a$ with $\gcd(a, n) = 1$. Then $M$ is even, and there are a unique natural number $K$ and a unique odd natural number $u$ with $M = 2^K u$. For an integer $a$ with $1 \le a \le n - 1$ define the following.
   - If $\gcd(a, n) > 1$, let $g = \gcd(a, n)$.
   - If $\gcd(a, n) = 1$, let $b_i$ be the remainder of $a^{2^i u}$ on division by $n$ for $0 \le i \le K$. Then $b_K = 1$. If there is $0 \le i \le K - 1$ with $b_i \ne 1$, $b_i \ne n - 1$ and $b_{i+1} = 1$, such an $i$ is unique, and let $g = \gcd(b_i - 1, n)$.
   - Otherwise $a$ is called a **failing base**.

   If $g$ is defined, then $1 < g < n$ and $g \mid n$. The integer $a$ is a failing base exactly when $\gcd(a, n) = 1$ and either $a^u \equiv 1 \pmod n$ or $a^{2^i u} \equiv -1 \pmod n$ for some $0 \le i \le K - 1$. Repeated squaring is used to compute $b_0$, and after that at most $K$ squarings modulo $n$ are done.
3. (Probability with at least two prime factors) In the situation of (2), suppose $n$ has at least $2$ distinct prime factors. In the uniform probability space on $\Omega = \{1, \dots, n - 1\}$, the event $A$ of all failing bases has probability at most $\dfrac{\varphi(n)}{2(n - 1)}$, hence at most $\dfrac{1}{2}$. If $t$ is a natural number, then in the product probability space of $t$ copies of the uniform probability space on $\Omega$, the event $\operatorname{Seq}(A, \dots, A)$ has probability at most $\left(\dfrac{1}{2}\right)^t$.
4. (Prime powers) In the situation of (2), let $n = p^e$ with $p$ prime and $e$ a natural number. Then $a$ is a failing base exactly when $\gcd(a, n) = 1$, and the event $A$ of (3) has probability $\dfrac{\varphi(n)}{n - 1}$, which is greater than $\dfrac{1}{2}$. In particular, if $e = 1$, this probability is $1$.
5. (Two exponents whose product is $1$ modulo $\varphi(n)$) If $n \ge 3$, $k$ and $k'$ are natural numbers with $kk' \equiv 1 \pmod{\varphi(n)}$ and $kk' \ge 2$, then $M = kk' - 1$ is a natural number and $a^M \equiv 1 \pmod n$ for every integer $a$ with $\gcd(a, n) = 1$.
:::

## 직관

$n = pq$에서 $\varphi(n) = (p - 1)(q - 1) = n - (p + q) + 1$이므로 $\varphi(n)$을 알면 두 소수의 합을 알고, 곱 $n$도 알므로 두 소수는 이차방정식의 두 근입니다. (1)은 이 이차방정식을 실수의 제곱근 없이 정수 $w$로 풉니다.

$\varphi(n)$ 자체가 아니라 그 배수처럼 "모든 단원에 통하는 지수" $M$만 알아도 됩니다. 밀러–라빈 판정이 $n - 1$에서 하는 계산을 $M$에서 하면, $a^{M} \equiv 1$은 늘 성립하므로 페르마 판정에는 걸리지 않지만, 제곱을 거슬러 올라가는 길에 $\pm 1$이 아닌 $1$의 제곱근을 만나면 [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 (6)이 약수를 줍니다. 실패하는 밑은 밀러–라빈 판정에서 "통과하는" 밑과 같은 꼴의 집합에 갇히고, 그 집합은 서로 다른 소인수가 둘 이상이면 단원군의 절반을 넘지 않습니다((3)).

소수의 거듭제곱에서는 $1$의 제곱근이 $\pm 1$뿐이어서 이 길로는 약수가 나오지 않습니다((4)). 그런 $n$은 [[perfect-power-test|완전 거듭제곱의 판정]]으로 따로 가립니다.

RSA 암호에서 공개 지수 $e$와 비밀 지수 $d$는 $ed \equiv 1 \pmod{\varphi(n)}$을 만족합니다. (5)에 의해 $d$를 아는 사람은 $M = ed - 1$로 (2)를 쓸 수 있고, (3)에 의해 밑 몇 개로 $n$의 약수를 얻을 확률이 높습니다. 출처는 이것을 $d$를 찾는 일이 $n$을 인수분해하는 일보다 쉽지 않다는 뜻으로 설명합니다.

## 증명

:::idea
(2)는 $b_i$들 가운데 처음 $1$이 되는 자리를 본다. (3)은 실패하는 밑의 동치류가 [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 $D_u(n)$에 갇힌다는 것이다.
:::

:::hint
(2)에서 $b_{i_0} = 1$인 가장 작은 $i_0$을 잡으면, $b_i \ne 1$이고 $b_{i+1} = 1$인 $i$는 무엇이어야 하는가?
:::

:::hint
(4)에서 $2\varphi(p^e) > p^e - 1$을 $p^{e-1}(p - 2) + 1 > 0$으로 바꾼다.
:::

:::proof
(Z1)–(Z3)은 [[prime-number|소수]]의 진술의 것이다. 정수를 $n$으로 나눈 나머지는 그 정수와 합동이고, $0$ 이상 $n - 1$ 이하인 두 정수가 법 $n$으로 합동이면 같다([[residues-modulo-n|법 n에 대한 나머지]]의 1, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 5). 이것을 "나머지의 성질"이라 부르며 쓴다.

**(1)** $p \ne q$이므로 $\gcd(p, q) = 1$이고 [[euler-phi-is-multiplicative|오일러 피 함수는 곱셈적이다]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(n) = (p - 1)(q - 1) = n - p - q + 1$이다. 따라서 $S = p + q$이고 $(x - p)(x - q) = x^2 - (p + q)x + pq = x^2 - Sx + n$이다. $S^2 - 4n = (p + q)^2 - 4pq = (p - q)^2$이고 $p - q$는 자연수이다. $w$, $w'$이 $w^2 = w'^2$인 자연수이면 $w = w'$이다($w < w'$이면 (Z1)과 (Z3)에 의해 $w^2 < w'^2$). 따라서 $w = p - q$뿐이고, $S + w = 2p$, $S - w = 2q$이다.

**(2)** $\gcd(-1, n) = 1$이므로 $(-1)^M \equiv 1$이다. $M$이 홀수이면 $(-1)^M = -1$이므로 $n \mid 2$가 되어 $n \ge 3$에 어긋난다. 따라서 $M$은 짝수이고, 소수의 거듭제곱과 그 약수의 (5)에 의해 $K \ge 1$과 홀수인 $u$가 하나씩 정해진다.

$\gcd(a, n) > 1$이면 $g$는 $a$와 $n$의 양의 약수이므로 $g \le a < n$이고 $g \mid n$이다.

$\gcd(a, n) = 1$이라 하자. [[power-by-repeated-squaring-in-a-ring|환에서 반복 제곱으로 거듭제곱 구하기]]의 (라)로 $b_0$을 구하고, 같은 항목의 (마)를 환 $\mathbb{Z}_n$에 쓰면 $b_{i+1}$은 $b_i b_i$를 $n$으로 나눈 나머지이므로 제곱을 $K$번 하면 $b_1, \dots, b_K$를 얻는다. $a^{2^K u} = a^M \equiv 1$이므로 나머지의 성질에 의해 $b_K = 1$이다. $b_i = 1$인 $0 \le i \le K$의 집합은 $K$를 원소로 가지므로 가장 작은 원소 $i_0$이 있다. $b_i = 1$이면 $b_{i+1} \equiv b_i^2 = 1$이므로 $b_{i+1} = 1$이고, 귀납으로 $i \ge i_0$이면 $b_i = 1$이다. 따라서 $b_i \ne 1$이고 $b_{i+1} = 1$인 $i$는 정확히 $i_0 \ge 1$일 때 $i = i_0 - 1$ 하나뿐이다.

- $g$가 정해지면 $i = i_0 - 1$에서 $b_i^2 \equiv b_{i+1} = 1$이고 $b_i \not\equiv 1$, $b_i \not\equiv -1$이다(나머지의 성질). 법 $n$의 제곱근의 개수의 (6)에 의해 $1 < g < n$이다.
- $a^u \equiv 1$이면 $b_0 = 1$이고 $i_0 = 0$이므로 $g$가 정해지지 않는다. $0 \le i \le K - 1$에서 $a^{2^i u} \equiv -1$이면 $b_i = n - 1 \ne 1$이고 $b_{i+1} \equiv (-1)^2 = 1$이다. $j \le i$에서 $b_j = 1$이면 위에서 본 것에 의해 $b_i = 1$이 되므로 $b_j \ne 1$이고, $i_0 = i + 1$이다. 하나뿐인 후보 $i_0 - 1 = i$에서 $b_i = n - 1$이므로 $g$가 정해지지 않는다. 따라서 $a$는 실패하는 밑이다.
- 거꾸로 $a$가 실패하는 밑이면 $i_0 = 0$이거나, $i_0 \ge 1$이고 $b_{i_0 - 1} = n - 1$이다. 앞의 것은 $a^u \equiv 1$이고, 뒤의 것은 $a^{2^{i_0 - 1} u} \equiv -1$이며 $i_0 - 1 \le K - 1$이다.

$\gcd(a, n) > 1$인 $a$는 실패하는 밑이 아니므로 둘째 문장이 성립한다.

**(3)** $T$를 $U(n)$의 원소 $[x]$ 가운데 $x^u \equiv 1$이거나 $x^{2^i u} \equiv -1$인 $0 \le i \le K - 1$이 있는 것 전체의 집합이라 하자([[congruence-arithmetic|합동의 계산]]에 의해 조건은 대표에 의존하지 않는다). (2)에 의해 $A = \{a \in \Omega : [a] \in T\}$이다. [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 (2)에 의해 $T \subseteq D_u(n)$이고, 같은 항목의 (4)에 의해 $2|D_u(n)| \le \varphi(n)$이다. 따라서 $2|T| \le \varphi(n)$이다. [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]]의 (4)의 (i), (ii), (iii)에 의해 $A$의 확률은 $|T|/(n - 1) \le \varphi(n)/(2(n - 1))$이고 $\dfrac{1}{2}$ 이하이며, $\operatorname{Seq}(A, \dots, A)$의 확률은 $\left(\dfrac{1}{2}\right)^t$ 이하이다.

**(4)** $n = p^e$는 홀수이므로 $p$는 홀수인 소수이고, $n$의 서로 다른 소인수의 개수는 $1$이다(소수의 거듭제곱과 그 약수의 (3), (6)). $\gcd(a, n) = 1$인 $a$에서 $g$가 정해진다고 하면 $b_i^2 \equiv 1$, $b_i \not\equiv \pm 1$인 $b_i$가 있어야 하는데, 법 $n$의 제곱근의 개수의 (5)의 (i)에 의해 그런 정수는 없다. 따라서 $\gcd(a, n) = 1$인 $a$는 모두 실패하는 밑이고, (2)에 의해 그 밖의 $a$는 실패하는 밑이 아니다. $n$은 $n$과 서로소가 아니므로 $\{1, \dots, n\}$에서 $n$과 서로소인 수는 모두 $\Omega$에 들고, 그 개수는 오일러 피 함수의 정의에 의해 $\varphi(n)$이다. 균등 분포의 (2)에 의해 $A$의 확률은 $\varphi(n)/(n - 1)$이다. 소수의 거듭제곱의 오일러 피 함수의 (3)에 의해 $\varphi(n) = p^{e-1}(p - 1)$이고
$$
\begin{aligned}
&2\varphi(n) - (n - 1) \\
&\quad = 2p^e - 2p^{e-1} - p^e + 1 \\
&\quad = p^{e-1}(p - 2) + 1 > 0
\end{aligned}
$$
이므로($p \ge 3$) 확률은 $\dfrac{1}{2}$보다 크다. $e = 1$이면 $\varphi(p) = p - 1$이고 확률은 $1$이다.

**(5)** $\varphi(n) \mid kk' - 1$이고 $kk' - 1 \ge 1$이므로 $kk' - 1 = \varphi(n) \cdot t$인 자연수 $t$가 있다. $\gcd(a, n) = 1$이면 [[euler-theorem|오일러 정리]]에 의해 $a^{\varphi(n)} \equiv 1$이고, 지수법칙과 합동의 계산에 의해 $a^M = (a^{\varphi(n)})^t \equiv 1^t = 1 \pmod n$이다.
:::

## 예시와 반례

:::example[$n = 77$과 $\varphi(77) = 60$]
$S = 77 + 1 - 60 = 18$이고 $S^2 - 4n = 324 - 308 = 16 = 4^2$이므로 $w = 4$입니다. $2p = 22$, $2q = 14$에서 $p = 11$, $q = 7$입니다. $x^2 - 18x + 77 = (x - 11)(x - 7)$입니다.
:::

:::example[$n = 91$, $k = 5$, $k' = 29$]
$\varphi(91) = 6 \cdot 12 = 72$이고 $5 \cdot 29 = 145 = 2 \cdot 72 + 1$입니다. (5)에 의해 $M = 144 = 2^4 \cdot 9$를 쓸 수 있고 $K = 4$, $u = 9$입니다. $a = 2$이면 $2^9 = 512 = 5 \cdot 91 + 57$이므로 $b_0 = 57$, $57^2 = 3249 = 35 \cdot 91 + 64$이므로 $b_1 = 64$, $64^2 = 4096 = 45 \cdot 91 + 1$이므로 $b_2 = 1$입니다. $b_1$은 $1$도 $90$도 아니므로 $g = \gcd(63, 91) = 7$이고 $91 = 7 \cdot 13$입니다.
:::

:::example[$n = 15$에서 실패하는 밑]
$M = \varphi(15) = 8 = 2^3$이고 $u = 1$, $K = 3$입니다. 실패하는 밑은 $a \equiv 1$이거나 $a, a^2, a^4$ 가운데 하나가 $-1$과 합동인 $a$로, $1$과 $14$뿐입니다. 예를 들어 $a = 2$이면 $b_0 = 2$, $b_1 = 4$, $b_2 = 1$이고 $\gcd(3, 15) = 3$입니다. $A$의 확률은 $2/14 = 1/7$이고 (3)의 어림 $\varphi(15)/(2 \cdot 14) = 2/7$ 이하입니다.
:::

:::counterexample[소수의 거듭제곱 $n = 9$]
$M = \varphi(9) = 6 = 2 \cdot 3$이고 $u = 3$, $K = 1$입니다. $9$와 서로소인 $a = 1, 2, 4, 5, 7, 8$은 모두 실패하는 밑입니다. 예를 들어 $2^3 = 8 \equiv -1$이고, $4^3 = 64 \equiv 1$입니다. 실패할 확률은 $6/8 = 3/4$로 $1/2$보다 큽니다. 약수는 $a = 3$이나 $6$을 골랐을 때 $\gcd(a, 9) = 3$으로만 나옵니다. (3)에서 서로 다른 소인수가 둘 이상이라는 가정은 빼면 결론이 거짓일 수 있습니다.
:::

## 확인 질문

:::check[(2)에서 $M$이 $\varphi(n)$의 배수가 아니어도 됩니까?]
됩니다. (2)의 가정은 $n$과 서로소인 모든 $a$에서 $a^M \equiv 1$이라는 것뿐입니다. 예를 들어 $n = 15$에서 $M = 4$이면 $a^4 \equiv 1$이 $15$와 서로소인 모든 $a$에서 성립합니다($a^4 \equiv 1 \pmod 3$이고 $\pmod 5$). $4$는 $\varphi(15) = 8$의 배수가 아닙니다.
:::

:::check[$a$가 $n$과 서로소가 아니면 왜 바로 약수가 나옵니까?]
$1 \le a \le n - 1$이므로 $\gcd(a, n)$은 $a$ 이하이고 $n$보다 작습니다. $1$보다 크면 그것이 $1$과 $n$이 아닌 약수입니다.
:::
