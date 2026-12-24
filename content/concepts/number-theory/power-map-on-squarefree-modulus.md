---
title: 제곱 인수가 없는 법에서 거듭제곱 되돌리기
title_en: Inverting Powers Modulo a Squarefree Number
aliases: [RSA 복호의 정당성, 제곱 인수가 없는 법의 거듭제곱 사상, 모든 정수에서의 k제곱근, RSA decryption correctness, power map modulo a squarefree number]
kind: theorem
field: number-theory
msc: ["11A07", "94A60"]
level: undergrad
summary: n 이 제곱 인수가 없는 자연수이고 n 의 모든 소인수 p 에서 p − 1 이 e − 1 을 나누면, n 과 서로소가 아닌 것까지 모든 정수 a 에서 a^e ≡ a (mod n) 이다. 따라서 kk′ ≡ 1 (mod φ(n)) 이면 k제곱을 k′제곱이 모든 정수에서 되돌리고, x^k ≡ a 의 해가 모든 a 에서 법 n 으로 하나뿐이다. 제곱 인수가 있으면 이것이 거짓일 수 있다.
proof: full
requires: [prime-number, divisibility, divisibility-is-transitive, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, squarefree-number, euler-phi-function, euler-phi-is-multiplicative, euler-phi-of-prime-power, fermats-little-theorem, korselt-criterion, unique-kth-roots-modulo-n]
sources:
  - ref: stein-elementary-number-theory
    loc: "3.3.1절 Proposition 3.3.1 (Decryption Key), p.57"
    checked: original
    note: "출처는 n 이 서로 다른 소수의 곱이고 e, d 가 n 의 모든 소인수 p 에서 p − 1 | ed − 1 을 만족하면 모든 정수 a 에서 a^{ed} ≡ a (mod n) 이라고 진술하고, 소인수마다 페르마의 소정리를 쓰고 소수들이 서로 다르다는 것으로 모은다. (1)이 같은 진술을 e = ed 로 적은 것이고, n = 1 도 포함한다. (2), (3)은 그 따름이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "3.12.2절 RSA, p.123; 4.1절 Carmichael numbers, Corollary 4.1 의 증명, pp.128–129"
    checked: original
    note: "출처는 RSA 의 복호가 맞는 까닭을 e_B d_B − 1 = kφ(n_B) 와 'where we used Euler's theorem for M^{φ(n_B)} ≡ 1 (mod n_B)' 로 설명한다. 이 항목의 (2)는 M 이 n_B 와 서로소가 아닐 때까지 같은 결론을 준다. Corollary 4.1 의 증명은 카마이클 수 n 에서 모든 정수 a 에 a^n ≡ a (mod n) 을, 소인수 p 마다 p 가 a 를 나누는 경우와 나누지 않는 경우로 나눠 보인다. (1)에서 e = n 인 경우이다."
  - ref: judson-abstract-algebra
    loc: "7.2절 Public Key Cryptography, 소절 The RSA Cryptosystem, pp.84–85"
    checked: original
    note: "출처는 서로 다른 두 소수의 곱 n = pq 와 DE ≡ 1 (mod ϕ(n)) 에서 x^{DE} ≡ x (mod n) 을 보인다. gcd(x, n) = 1 이면 오일러 정리를 쓰고, x 가 p 의 배수이면 법 q 에서 셈해 모은다. (2)에서 n 이 두 소수의 곱인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
소수와 소인수는 [[prime-number|소수]]의 것이고, 제곱 인수가 없는 수는 [[squarefree-number|제곱 인수가 없는 수]], 합동은 [[congruence-modulo-n|합동]], 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다.

1. (모든 정수에서 되돌아오는 지수) $n$이 제곱 인수가 없는 자연수이고 $e$가 자연수이며, $n$의 모든 소인수 $p$에서 $p - 1 \mid e - 1$이라 하자. 그러면 모든 정수 $a$에서
   $$
   a^e \equiv a \pmod n
   $$
   이다.
2. (곱해서 $\varphi(n)$으로 $1$이 되는 두 지수) $n$이 제곱 인수가 없는 자연수이고 $k$, $k'$이 $kk' \equiv 1 \pmod{\varphi(n)}$인 자연수이면, $n$의 모든 소인수 $p$에서 $p - 1 \mid kk' - 1$이고, 모든 정수 $a$에서 $(a^k)^{k'} \equiv a \pmod n$이다.
3. (모든 정수의 $k$제곱근) (2)의 상황에서 정수 $a$와 $x$에 대하여, $x^k \equiv a \pmod n$인 것은 정확히 $x \equiv a^{k'} \pmod n$일 때이다. 특히 모든 정수 $a$에서 $x^k \equiv a \pmod n$인 정수 $x$가 있고, 그런 두 정수는 법 $n$으로 합동이다.
4. (제곱 인수가 있을 때) (1)–(3)에서 $n$에 제곱 인수가 없다는 가정을 빼면 결론이 거짓일 수 있다. $n = 4$, $k = 3$, $k' = 1$이면 $kk' = 3 \equiv 1 \pmod{\varphi(4)}$이고 $4$의 소인수 $2$에서 $2 - 1 \mid 3 - 1$이지만, $2^3 = 8 \equiv 0 \not\equiv 2 \pmod 4$이고 $x^3 \equiv 2 \pmod 4$인 정수 $x$는 없다.
:::

:::english
Primes and prime factors are those of the entry on prime numbers; squarefree numbers are those of the entry on squarefree numbers, congruences those of the entry on congruence, integer powers those of the entry on prime powers and their divisors, and $\varphi$ is Euler's phi function.

1. (An exponent that returns every integer) Let $n$ be a squarefree natural number and $e$ a natural number with $p - 1 \mid e - 1$ for every prime factor $p$ of $n$. Then for every integer $a$
   $$
   a^e \equiv a \pmod n.
   $$
2. (Two exponents whose product is $1$ modulo $\varphi(n)$) If $n$ is a squarefree natural number and $k$, $k'$ are natural numbers with $kk' \equiv 1 \pmod{\varphi(n)}$, then $p - 1 \mid kk' - 1$ for every prime factor $p$ of $n$, and $(a^k)^{k'} \equiv a \pmod n$ for every integer $a$.
3. ($k$-th roots of every integer) In the situation of (2), for integers $a$ and $x$, $x^k \equiv a \pmod n$ exactly when $x \equiv a^{k'} \pmod n$. In particular, for every integer $a$ there is an integer $x$ with $x^k \equiv a \pmod n$, and any two such integers are congruent modulo $n$.
4. (With a square factor) If the hypothesis that $n$ is squarefree is dropped from (1)–(3), the conclusions can fail. For $n = 4$, $k = 3$, $k' = 1$ we have $kk' = 3 \equiv 1 \pmod{\varphi(4)}$ and $2 - 1 \mid 3 - 1$ for the prime factor $2$ of $4$, but $2^3 = 8 \equiv 0 \not\equiv 2 \pmod 4$, and there is no integer $x$ with $x^3 \equiv 2 \pmod 4$.
:::

## 직관

[[unique-kth-roots-modulo-n|법 n에서 k제곱근이 하나뿐인 경우]]의 (2), (3)은 $n$과 서로소인 정수에서만 $k'$제곱이 $k$제곱을 되돌린다고 말합니다. 오일러 정리가 서로소인 수에서만 쓸 수 있기 때문입니다. RSA 암호에서는 평문이 우연히 $n$의 소인수의 배수여도 복호가 맞아야 합니다. 이 항목은 $n$에 제곱 인수가 없으면 그것이 맞다는 것을 보입니다. 소인수 $p$마다 보면, $p$의 배수는 법 $p$로 $0$이어서 몇 제곱을 해도 $0$이고, $p$의 배수가 아니면 페르마의 소정리가 통합니다. 소인수마다 맞으면, 제곱 인수가 없으므로 [[korselt-criterion|코르셀트의 판정법]]의 (2)가 법 $n$으로 모아 줍니다.

제곱 인수가 있으면 모으는 단계가 깨집니다. 법 $4$에서 $2$는 세제곱하면 $0$이 되어 다시 돌아오지 못합니다((4)).

## 증명

:::idea
소인수 $p$마다 $p \mid a^e - a$를 보이고, [[korselt-criterion|코르셀트의 판정법]]의 (2)로 법 $n$에 모은다. (2)는 $p - 1 \mid \varphi(n)$에서 나온다.
:::

:::proof
**(1)** $e = 1$이면 $a^1 = a$이므로 성립한다. $e \ge 2$라 하자. 코르셀트의 판정법의 (2)에 의해, $n$의 모든 소인수 $p$에서 $p \mid a^e - a$임을 보이면 된다($n = 1$이면 소인수가 없고 $1 \mid a^e - a$이다). $p \mid a$이면 $p \mid a^{e-1} a = a^e$이므로 $p \mid a^e - a$이다. $p \nmid a$이면 가정에 의해 $e - 1 = (p - 1)c$인 자연수 $c$가 있고, [[fermats-little-theorem|페르마의 소정리]]의 1과 [[congruence-arithmetic|합동의 계산]]에 의해 $a^{e-1} = (a^{p-1})^c \equiv 1^c = 1 \pmod p$이다(지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)). 양변에 $a$를 곱하면 $a^e \equiv a \pmod p$이다.

**(2)** $p$가 $n$의 소인수이면 $n = pm$인 자연수 $m$이 있고, $p \mid m$이면 $p^2 \mid n$이 되어 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (i)에 어긋나므로 $p \nmid m$이다. 소수 $p$와 $p \nmid m$이면 $\gcd(p, m) = 1$이고, [[euler-phi-is-multiplicative|오일러 피 함수는 곱셈적이다]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의한 $\varphi(p) = p - 1$로 $\varphi(n) = (p - 1)\varphi(m)$이다. 따라서 $p - 1 \mid \varphi(n)$이고, $\varphi(n) \mid kk' - 1$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p - 1 \mid kk' - 1$이다. 지수법칙에 의해 $(a^k)^{k'} = a^{kk'}$이고, $kk'$은 자연수이므로 (1)을 $e = kk'$에 쓰면 $a^{kk'} \equiv a \pmod n$이다.

**(3)** $x \equiv a^{k'}$이면 합동의 계산과 지수법칙에 의해 $x^k \equiv (a^{k'})^k = a^{kk'}$이고, (2)의 증명에서 본 것처럼 $a^{kk'} \equiv a \pmod n$이다. 거꾸로 $x^k \equiv a$이면 (2)를 $x$에 쓰고 합동의 계산을 쓰면 $x \equiv (x^k)^{k'} \equiv a^{k'} \pmod n$이다. 두 해는 모두 $a^{k'}$과 합동이므로 서로 합동이다.

**(4)** $\varphi(4) = 2$이고 $3 - 1 = 2 \cdot 1$이다. $0^3 = 0$, $1^3 = 1$, $2^3 = 8$, $3^3 = 27$은 법 $4$로 $0, 1, 0, 3$이고, 모든 정수는 법 $4$로 $0, 1, 2, 3$ 가운데 하나와 합동이므로 합동의 계산에 의해 정수의 세제곱은 법 $4$로 $2$와 합동이 아니다.
:::

## 예시와 반례

:::example[$n = 55$, $k = 3$, $k' = 27$]
$55 = 5 \cdot 11$이고 $\varphi(55) = 40$이며 $3 \cdot 27 = 81 = 2 \cdot 40 + 1$입니다. $n$과 서로소가 아닌 $a = 10$에서도 $10^3 = 1000 = 18 \cdot 55 + 10$이므로 $10^3 \equiv 10$이고, 따라서 $(10^3)^{27} \equiv 10^{27} \equiv 10 \pmod{55}$입니다. 프로그램으로 $0 \le a \le 54$를 모두 넣어 보면 $(a^3)^{27}$을 $55$로 나눈 나머지는 언제나 $a$입니다.
:::

:::counterexample[법 $9$에서 서로소가 아닌 수]
$n = 9$, $k = 7$, $k' = 1$이면 $\varphi(9) = 6$이고 $7 \equiv 1 \pmod 6$입니다. $9$와 서로소인 $a$에서는 [[unique-kth-roots-modulo-n|법 n에서 k제곱근이 하나뿐인 경우]]의 (2)에 의해 $a^7 \equiv a$이지만, $a = 3$이면 $3^7 \equiv 0 \not\equiv 3 \pmod 9$입니다. (2)에서 제곱 인수가 없다는 가정이 쓰이는 곳은 서로소가 아닌 정수뿐입니다.
:::

## 확인 질문

:::check[$n = 1$이나 $n = 2$에서 (1)은 무엇을 말합니까?]
$n = 1$이면 모든 정수가 법 $1$로 합동이므로 당연합니다. $n = 2$이면 소인수 $2$에서 $1 \mid e - 1$이 늘 성립하므로 모든 자연수 $e$에서 $a^e \equiv a \pmod 2$입니다. $a$와 $a^e$의 홀짝이 같다는 말입니다.
:::

:::check[(1)의 조건은 $\varphi(n) \mid e - 1$보다 약합니까?]
그렇습니다. $n$이 제곱 인수가 없으면 (2)의 증명에서 본 것처럼 $\varphi(n) \mid e - 1$이면 (1)의 조건이 성립하지만, 거꾸로는 아닐 수 있습니다. $n = 15$에서 $\varphi(15) = 8$이지만 $2 \mid 4$이고 $4 \mid 4$이므로 $e = 5$가 (1)의 조건을 만족합니다. 실제로 모든 정수 $a$에서 $a^5 \equiv a \pmod{15}$입니다.
:::
