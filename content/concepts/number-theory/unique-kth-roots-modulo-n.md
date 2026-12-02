---
title: 지수가 φ(n)과 서로소인 거듭제곱근
title_en: k-th Roots Modulo n When k Is Coprime to φ(n)
aliases: [법 n의 k제곱근, RSA 복호화 지수, unique k-th roots modulo n, RSA decryption exponent]
kind: theorem
field: number-theory
msc: ["11A07", "94A60"]
level: undergrad
summary: 자연수 n, k에서 k가 φ(n)과 서로소이고 kk′ ≡ 1 (mod φ(n))인 자연수 k′을 잡으면, 법 n과 서로소인 모든 정수 x에서 (xᵏ)^k′ ≡ x이다. 따라서 법 n과 서로소인 a마다 xᵏ ≡ a (mod n)의 해가 있고, 해는 모두 a^k′과 법 n으로 합동이다. 원시근이 없는 법에서도 성립한다.
requires: [even-and-odd, prime-number, well-ordering-principle, division-theorem, divisibility, divisibility-is-transitive, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, laws-of-exponents-for-integers, residues-modulo-n, inverse-modulo-n, coprime-to-modulus, euler-phi-function, prime-power-divisors, integers-modulo-n, group-of-units-modulo-n, order-modulo-n, euler-phi-of-prime-power, euler-phi-is-multiplicative, no-primitive-root-modulo-power-of-two]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "3.3절 The RSA Cryptosystem, 3.3.1절 How RSA works, 단계 1–5와 그 뒤 문단, pp.56–57; Proposition 3.3.1 (Decryption Key)와 그 증명, p.57; 2.6절, 연습문제 2.31, p.47; 3.3.3절 Some Complete Examples, p.60"
    checked: original
    note: "출처 3.3.1절은 두 큰 소수 p, q 의 곱 n = pq 와 gcd(e, φ(n)) = 1 인 e, ex ≡ 1 (mod φ(n)) 의 해 d 를 잡아 E(x) = x^e 를 정하고, E⁻¹(m) = m^d 가 Proposition 3.3.1 에서 나온다고 적는다(p.57). 출처 Proposition 3.3.1 은 n 이 서로 다른 소수들의 곱이고 n 의 모든 소인수 p 에서 p − 1 | de − 1 이면 모든 정수 a 에서 a^{de} ≡ a (mod n) 이라고 진술하고, 소인수마다 페르마의 소정리로 증명한다. 이 항목의 (2)는 n 을 제한하지 않는 대신 n 과 서로소인 x 만 다루고, 소인수로 나누지 않고 법 n 에서의 위수가 φ(n) 을 나눈다는 것으로 증명한다. 반례 '법 4에서 2의 세제곱'은 출처의 가정에서 빠지는 경우(n = 4 는 서로 다른 소수들의 곱이 아니다)에 서로소 가정도 빠지면 (2)가 깨지는 것을 보인다. 출처의 기호 e, d 대신 k, k′ 을 쓴다(d 는 이 강의에서 최대공약수에 쓴다). 확인 질문 '법 $15$에서 $x^3 \\equiv 2$인 정수 $x$를 구하라.'는 출처 연습문제 2.31(p.47, 0 ≤ a < 113 이고 102^{70} + 1 ≡ a^{37} (mod 113) 인 a 를 구하라)과 같은 발상(지수가 φ(n) 과 서로소인 거듭제곱근을 구한다)이다. 출처 3.3.3절(p.60)은 p = 17, q = 19, n = 323, e = 95, d = 191 로 E(24) = 24⁹⁵ = 294, E⁻¹(294) = 294¹⁹¹ = 24 를 계산한다. 예시 '법 10에서 세제곱'은 그것과 같은 발상(k제곱한 뒤 k′제곱하면 처음 수로 돌아온다)을 작은 법에서 본 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(일차 합동식의 해의 개수가 출처에 없다는 것을 출처 2.1.1·2.3절 검색으로 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수라 하자. $\varphi$는 [[euler-phi-function|오일러 피 함수]], $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이고, $0$ 이상인 정수 $j$에 대한 정수의 거듭제곱 $x^j$($x^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 동치류 $[x]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다.

1. (거듭제곱과 서로소) 정수 $x$와 자연수 $j$에 대하여 $\gcd(x^j, n) = 1$인 것은 정확히 $\gcd(x, n) = 1$일 때이다.

아래 (2)–(4)에서 $k$는 $\gcd(k, \varphi(n)) = 1$인 자연수이다.

2. (거꾸로 돌리는 지수) $kk' \equiv 1 \pmod{\varphi(n)}$인 자연수 $k'$이 있다. 그런 $k'$ 하나를 잡으면, $\gcd(x, n) = 1$인 모든 정수 $x$에 대하여
   $$(x^k)^{k'} \equiv x \pmod n$$
   이다.
3. ($k$제곱근) (2)의 $k'$과 $\gcd(a, n) = 1$인 정수 $a$에 대하여, 정수 $x$가 $x^k \equiv a \pmod n$을 만족하는 것은 정확히 $x \equiv a^{k'} \pmod n$일 때이다. 특히 $x^k \equiv a \pmod n$인 정수 $x$가 있고, 그런 두 정수는 법 $n$으로 합동이다.
4. (단원군에서) 모든 $P \in U(n)$에 대하여 $Q^k = P$인 $Q \in U(n)$이 정확히 하나 있다.
:::

:::english
Let $n$ be a natural number. The function $\varphi$ is Euler's phi function and $\operatorname{ord}_n$ is the order modulo $n$; for an integer $j \ge 0$ the integer power $x^j$ ($x^0 = 1$) is that of the entry on prime powers and their divisors. The classes $[x]$ are those of the entry on integers modulo $n$, and $U(n)$ is the group of units modulo $n$.

1. (Powers and coprimality) For an integer $x$ and a natural number $j$, $\gcd(x^j, n) = 1$ exactly when $\gcd(x, n) = 1$.

In (2)–(4) below, $k$ is a natural number with $\gcd(k, \varphi(n)) = 1$.

2. (An exponent that undoes $k$) There is a natural number $k'$ with $kk' \equiv 1 \pmod{\varphi(n)}$. Fixing one such $k'$, for every integer $x$ with $\gcd(x, n) = 1$,
   $$(x^k)^{k'} \equiv x \pmod n.$$
3. ($k$-th roots) For $k'$ as in (2) and an integer $a$ with $\gcd(a, n) = 1$, an integer $x$ satisfies $x^k \equiv a \pmod n$ exactly when $x \equiv a^{k'} \pmod n$. In particular there is an integer $x$ with $x^k \equiv a \pmod n$, and any two such integers are congruent modulo $n$.
4. (In the group of units) For every $P \in U(n)$ there is exactly one $Q \in U(n)$ with $Q^k = P$.
:::

## 직관

법 $n$과 서로소인 수 $x$는 [[euler-theorem|오일러 정리]]에 의해 $x^{\varphi(n)} \equiv 1 \pmod n$이므로, 지수에 $\varphi(n)$을 더해도 거듭제곱의 값이 법 $n$으로 바뀌지 않습니다. 그래서 $k$제곱한 것을 다시 $k'$제곱하면 지수가 $kk'$이 되고, $kk' \equiv 1 \pmod{\varphi(n)}$이면 지수 $1$과 같은 것이 됩니다((2)). $k'$은 $k$가 $\varphi(n)$과 서로소일 때 법 $\varphi(n)$에 대한 역원으로 얻습니다.

자물쇠와 열쇠에 비유할 수 있습니다. $k$제곱이 자물쇠를 잠그는 일이고 $k'$제곱이 그것을 여는 열쇠이며, 열쇠가 맞는다는 것이 $kk' \equiv 1 \pmod{\varphi(n)}$입니다. 출처는 이것을 RSA 암호의 복호화로 설명합니다. 자물쇠를 연 결과가 처음 수와 같다는 것은 법 $n$과 서로소인 수에 대해서만 이 항목이 보장합니다(아래 반례 '법 4에서 2의 세제곱').

이 항목은 원시근을 쓰지 않습니다. 그래서 원시근이 없는 법에서도 성립합니다(아래 확인 질문 '법 $8$에서 $x^3 \equiv 5$인 정수 $x$를 구하라.'). $n = 1$이나 $n = 2$이면 $\varphi(n) = 1$이어서 모든 자연수 $k$가 가정을 만족합니다. $\gcd(k, \varphi(n)) \ne 1$이면 $k$제곱근이 없는 수가 있을 수 있습니다(아래 반례 '법 9에서 세제곱').

## 증명

:::idea
$kk' - 1$은 $\varphi(n)$의 배수이고 $\operatorname{ord}_n(x)$는 $\varphi(n)$을 나누므로 $kk' \equiv 1 \pmod{\operatorname{ord}_n(x)}$이다. 같은 거듭제곱의 조건에 의해 $x^{kk'} \equiv x^1$이다. (3)은 이것을 $x$와 $a$에 한 번씩 쓴다.
:::

:::hint
$k'$은 법 $\varphi(n)$에 대한 $k$의 역원을 $\varphi(n)$으로 나눈 나머지에 $\varphi(n)$을 더해 자연수로 만든다.
:::

:::hint
$x^k \equiv a$이면 $x \equiv (x^k)^{k'}$이고, 합동인 수의 거듭제곱은 합동이다.
:::

:::proof
아래에서 (Z1), (Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7), (L1), (L2)는 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$)이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다.

**(1)** $\gcd(x, n) = 1$이면 위수의 (6)에 의해 $\gcd(x^j, n) = 1$이다. 거꾸로 $\gcd(x^j, n) = 1$이라 하고 $c = \gcd(x, n)$이라 하자. $j = 1$이면 거듭제곱의 (1)의 (i)에 의해 $x^j = x$이다. $j \ge 2$이면 거듭제곱의 (1)의 (i)에 의해 $x^j = x^{j-1} \cdot x$이고 $x^{j-1}$은 정수이므로([[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)), $c \mid x$에서 $c \mid x^j$이다([[divisibility|나누어떨어짐]]의 정의). 어느 경우에도 $c$는 $x^j$와 $n$의 공약수이므로 [[greatest-common-divisor|최대공약수]]의 정의의 2에 의해 $c \le \gcd(x^j, n) = 1$이고, 최대공약수의 (i)에 의해 $1 \le c$이다. (L2)에 의해 $c = 1$이다. ($j$는 자연수이므로 (Z5)와 (Z1)에 의해 $j = 1$이거나 $j \ge 2$이다.)

**(2)** [[euler-phi-function|오일러 피 함수]]의 (2)에 의해 $\varphi(n)$은 자연수이다. $\gcd(k, \varphi(n)) = 1$이므로 [[inverse-modulo-n|법 n에 대한 역원]]의 1을 법 $\varphi(n)$에 쓰면 $ky \equiv 1 \pmod{\varphi(n)}$인 정수 $y$가 있다. [[residues-modulo-n|법 n에 대한 나머지]]의 1에 의해 $y \equiv s \pmod{\varphi(n)}$이고 $0 \le s \le \varphi(n) - 1$인 정수 $s$가 있다. $k' = s + \varphi(n)$으로 두면 $0 \le s$와 $1 \le \varphi(n)$에서 (Z7)과 (Z6)에 의해 $1 \le k'$이므로 $k'$은 자연수이다. $k' - y = (s - y) + \varphi(n)$은 $\varphi(n)$의 배수이므로 $k' \equiv y \pmod{\varphi(n)}$이고, [[congruence-arithmetic|합동의 계산]]의 (2)와 추이성에 의해 $kk' \equiv ky \equiv 1 \pmod{\varphi(n)}$이다.

이제 $kk' \equiv 1 \pmod{\varphi(n)}$인 자연수 $k'$과 $\gcd(x, n) = 1$인 정수 $x$를 보자. 합동의 정의에 의해 $\varphi(n) \mid (kk' - 1)$이고, 위수의 (4)에 의해 $\operatorname{ord}_n(x) \mid \varphi(n)$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $\operatorname{ord}_n(x) \mid (kk' - 1)$, 곧 $kk' \equiv 1 \pmod{\operatorname{ord}_n(x)}$이다. $kk'$과 $1$은 $0$ 이상인 정수이므로 위수의 (3)에 의해 $x^{kk'} \equiv x^1 \pmod n$이다. 정수의 지수법칙의 (3)과 (1)에 의해 $(x^k)^{k'} = x^{kk'}$이고 $x^1 = x$이므로 $(x^k)^{k'} \equiv x \pmod n$이다.

**(3)** $x^k \equiv a \pmod n$이라 하자. [[coprime-to-modulus|법과 서로소인 수의 성질]]의 1에 의해 $\gcd(x^k, n) = 1$이고, (1)에 의해 $\gcd(x, n) = 1$이다. (2)에 의해 $x \equiv (x^k)^{k'} \pmod n$이고, 합동의 계산의 (5)를 $x^k \equiv a$와 자연수 $k'$에 쓰면 $(x^k)^{k'} \equiv a^{k'} \pmod n$이다. 추이성에 의해 $x \equiv a^{k'} \pmod n$이다.

거꾸로 $x \equiv a^{k'} \pmod n$이라 하자. 합동의 계산의 (5)에 의해 $x^k \equiv (a^{k'})^k \pmod n$이다. 정수의 지수법칙의 (3)과 곱셈의 교환법칙에 의해 $(a^{k'})^k = a^{k'k} = a^{kk'} = (a^k)^{k'}$이고, (2)를 $a$에 쓰면 $(a^k)^{k'} \equiv a \pmod n$이다. 추이성에 의해 $x^k \equiv a \pmod n$이다.

끝 문장. 반사성에 의해 $a^{k'} \equiv a^{k'} \pmod n$이므로 앞 문단에 의해 $x = a^{k'}$이 해이다. 두 해 $x$, $x'$은 앞의 문단에 의해 $x \equiv a^{k'}$, $x' \equiv a^{k'}$을 만족하므로 대칭성과 추이성에 의해 $x \equiv x' \pmod n$이다.

**(4)** $P \in U(n)$이면 [[group-of-units-modulo-n|법 n의 단원군]]의 1에 의해 $P = [a]$이고 $\gcd(a, n) = 1$인 정수 $a$가 있다. (2)의 $k'$을 하나 잡는다. 위수의 (6)에 의해 $\gcd(a^{k'}, n) = 1$이므로 $Q = [a^{k'}] \in U(n)$이다. 위수의 (10)에 의해 $Q^k = [(a^{k'})^k]$이고, (3)에서 $x = a^{k'}$이 $x^k \equiv a$를 만족하므로 위수의 (10)의 둘째 문장에 의해 $[(a^{k'})^k] = [a]$, 곧 $Q^k = P$이다.

$Q' \in U(n)$도 $Q'^k = P$를 만족한다고 하자. 단원군의 1에 의해 $Q' = [y]$이고 $\gcd(y, n) = 1$인 정수 $y$가 있다. 위수의 (10)에 의해 $[y^k] = Q'^k = [a]$이고 $y^k \equiv a \pmod n$이다. (3)에 의해 $y \equiv a^{k'} \pmod n$이고, 위수의 (10)의 둘째 문장에 의해 $Q' = [y] = [a^{k'}] = Q$이다.
:::

## 예시와 반례

:::example[법 10에서 세제곱]
$1$ 이상 $10$ 이하에서 짝수는 $2$를, $5$는 $5$를 $10$과 공약수로 가지므로 $P_{10} = \{1, 3, 7, 9\}$이고 $\varphi(10) = 4$입니다($1 = 3 \cdot 7 - 10 \cdot 2$, $1 = 9 \cdot 9 - 10 \cdot 8$이어서 $3$, $7$, $9$의 양의 공약수는 $1$뿐입니다). $k = 3$이면 $\gcd(3, 4) = 1$이고, $3 \cdot 3 - 1 = 8 = 4 \cdot 2$이므로 $k' = 3$입니다.

세제곱을 $10$으로 나눈 나머지는 $1^3 = 1$, $3^3 = 27 \equiv 7$, $7^3 = 343 \equiv 3$, $9^3 = 729 \equiv 9$입니다. 네 수가 네 수로 서로 겹치지 않게 옮겨지고, (4)가 말하는 대로 $U(10)$의 모든 원소가 꼭 한 번씩 세제곱으로 나옵니다. (2)는 다시 세제곱하면 처음으로 돌아온다는 것이고, 실제로 $3 \to 7 \to 3$, $7 \to 3 \to 7$입니다.
:::

:::counterexample[법 4에서 2의 세제곱]
$n = 4 = 2^2$이면 [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (1)에 의해 $\varphi(4) = 2$이고, $k = 3$은 $\gcd(3, 2) = 1$을 만족하며 $3 \cdot 1 - 1 = 2$이므로 $k' = 1$입니다. 그러나 $4$와 서로소가 아닌 $x = 2$에서는 $(2^3)^1 = 8 \equiv 0 \pmod 4$이고 $2 - 0 = 2$는 $4$로 나누어떨어지지 않으므로 $(x^k)^{k'} \not\equiv x \pmod 4$입니다. (2)의 가정 $\gcd(x, n) = 1$은 빼면 결론이 깨질 수 있습니다. 출처 Proposition 3.3.1 은 이 가정 없이 모든 정수에서 결론을 얻지만, 대신 $n$을 서로 다른 소수들의 곱으로 제한하고 $4 = 2 \cdot 2$는 그런 수가 아닙니다.
:::

:::counterexample[법 9에서 세제곱]
$3$의 양의 약수는 $1 \le d \le 3$이고 $3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$이어서([[prime-number|소수]]의 진술), $3$은 소수입니다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(9) = 3 \cdot 2 = 6$이고, 그 (1)에 의해 $P_9 = \{1, 2, 4, 5, 7, 8\}$입니다. $k = 3$이면 $\gcd(3, 6) = 3 \ne 1$입니다. 세제곱을 $9$로 나눈 나머지는
$$
\begin{aligned}
&1^3 = 1,\ 2^3 = 8,\ 4^3 = 64 \equiv 1, \\
&5^3 = 125 \equiv 8,\ 7^3 = 343 \equiv 1, \\
&8^3 = 512 \equiv 8
\end{aligned}
$$
입니다($64 = 63 + 1$, $125 = 117 + 8$, $343 = 342 + 1$, $512 = 504 + 8$). $x^3 \equiv 2 \pmod 9$인 정수 $x$가 있다고 합시다. $2 \cdot 5 - 9 = 1$이므로 $\gcd(2, 9) = 1$이고, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(x^3, 9) = 1$이며, (1)에 의해 $\gcd(x, 9) = 1$입니다. 그러면 $x$는 같은 성질의 (4)에 의해 위의 여섯 수 가운데 하나와 합동이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^3$은 $1$이나 $8$과 합동입니다. 같은 성질의 (5)에 의해 $1$과 $8$은 $2$와 합동이 아니므로 어긋나고, $x^3 \equiv 2 \pmod 9$인 정수는 없습니다. $\gcd(k, \varphi(n)) = 1$이 아닌 $n = 9$, $k = 3$에서는 (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[법 $15$에서 $x^3 \equiv 2$인 정수 $x$를 구하라.]
$x \equiv 8 \pmod{15}$인 정수 전체입니다. $3 = 2 \cdot 1 + 1$이고 $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $3$과 $5$는 소수이고([[prime-number|소수]]의 진술), $1 = 2 \cdot 3 - 5$이므로 서로소입니다. 그래서 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(15) = 2 \cdot 4 = 8$입니다. $\gcd(3, 8) = 1$이고 $3 \cdot 3 - 1 = 8$이므로 $k' = 3$입니다. $2 \cdot 8 - 15 = 1$이므로 $\gcd(2, 15) = 1$이고, (3)에 의해 해는 정확히 $x \equiv 2^3 = 8 \pmod{15}$인 정수입니다. 확인하면 $8^3 = 512 = 15 \cdot 34 + 2$입니다.
:::

:::check[법 $8$에서 $x^3 \equiv 5$인 정수 $x$를 구하라.]
$x \equiv 5 \pmod 8$인 정수 전체입니다. [[no-primitive-root-modulo-power-of-two|2의 거듭제곱 법의 원시근]]의 (1)에 의해 $\varphi(8) = 2^2 = 4$이고, 법 $8$의 원시근은 없습니다(그 (2)). 그래도 이 항목은 원시근을 쓰지 않으므로 쓸 수 있습니다. $\gcd(3, 4) = 1$이고 $3 \cdot 3 - 1 = 8 = 4 \cdot 2$이므로 $k' = 3$입니다. $5$는 홀수이므로 그 (1)에 의해 $\gcd(5, 8) = 1$이고, (3)에 의해 해는 정확히 $x \equiv 5^3 = 125 \pmod 8$인 정수입니다. $125 = 8 \cdot 15 + 5$이므로 이것은 $x \equiv 5 \pmod 8$입니다.
:::
