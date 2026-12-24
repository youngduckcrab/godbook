---
title: 일차식의 n제곱으로 소수 판정하기
title_en: Primality and the nth Power of a Linear Polynomial
aliases: [이항 합동에 의한 소수 판정, 페르마 소정리의 다항식 꼴, polynomial form of Fermat's little theorem, binomial congruence]
kind: theorem
field: number-theory
msc: ["11A51", "11A07", "11Y11"]
level: undergrad
summary: 2 이상인 정수 n이 소수이면 법 n의 다항식환에서 X + a의 n제곱은 X의 n제곱 더하기 a와 같다. 거꾸로 n으로 나누어떨어지지 않는 정수 a 하나에서라도 이 등식이 성립하면 n은 소수이다.
requires: [divisibility, prime-number, greatest-common-divisor, euclids-lemma, prime-power-divisors, fermats-little-theorem, factorial, integers-modulo-n, ring-examples, polynomial-ring, finite-products-in-a-commutative-ring, characteristic-of-a-ring, binomial-coefficient, binomial-theorem, frobenius-map, squarefree-number]
proof: full
sources:
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.1절 Basic Idea, Lemma 3.1과 그 증명, 다음 문단, p.10; 2.3절 Additional Theorems, Theorem 2.3.1, pp.8–9"
    checked: original
    note: "출처의 진술은 a 가 법 n 의 가역원일 때 n 이 소수인 것과 (X + a)^n = X^n + a (mod n) 이 동치라는 것으로, 이 항목의 (3)이다. 이 사이트는 어떤 a 에서 등식이 성립하는지를 모두 정해 (2)로 적고 (3)을 그 특별한 경우로 얻는다. 출처의 증명은 합성수 n 의 약수 가운데 a 와 서로소인 것 하나를 잡아 이항계수가 법 n 에서 0 이 아니라고만 적는다. 이 사이트는 소인수 q 에서 C(n, q) 가 q 로 몇 번 나누어떨어지는지를 세어 그 자리를 채운다. Theorem 2.3.1 은 n 이 소수일 때 이항계수가 법 n 에서 0 이라는 것으로 (1)의 계산에 쓰인다. 증명 다음 문단은 이 보조정리를 그대로 판정에 쓰면 계수 n 개를 구해야 한다고 적으며, 직관의 마지막 문단과 같은 말이다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Algorithm 2.2 뒤의 Proof of correctness, p.8"
    checked: original
    note: "출처는 n 이 소수이면 판정을 통과한다는 것을 'by Fermat’s little theorem' 이라고만 적는다. (1)이 그 자리의 계산이다."
  - ref: judson-abstract-algebra
    loc: "22.1 Structure of a Finite Field, Lemma 22.3 (Freshman's Dream)과 그 증명, pp.278–279"
    checked: original
    note: "출처는 표수가 소수 p 인 정역에서 (a + b)^{p^n} = a^{p^n} + b^{p^n} 임을 이항계수가 p 로 나누어떨어진다는 것으로 증명한다. n = 1 인 경우를 ℤ_p[X] 의 X 와 [a] 에 쓰면 (1)의 첫 단계가 된다."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing, 카마이클 수를 말하는 문단, p.37"
    checked: original
    note: "출처는 n 과 서로소인 모든 a 에서 a^{n−1} ≡ 1 (mod n) 인 합성수를 카마이클 수라 하고, 그 첫째가 561 이라고 적는다. 직관과 예시 '$561$'이 쓰는 수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$인 정수 $n$과 정수 $a$를 생각한다. $\mathbb{Z}_n$과 $[a]$는 [[integers-modulo-n|법 n의 정수]]의 것이고, $n \ge 2$이므로 $\mathbb{Z}_n$은 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (3)). 다항식환 $\mathbb{Z}_n[X]$, 부정원 $X$, 계수와 상수 다항식을 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 환 $\mathbb{Z}_n[X]$의 등식

$$
(X + [a])^n = X^n + [a] \qquad (\ast)
$$

에 대하여 다음이 성립한다.

1. (소수이면 성립한다) $n$이 [[prime-number|소수]]이면 모든 정수 $a$에서 $(\ast)$이 성립한다.
2. (성립할 조건) $(\ast)$이 성립하는 것은 정확히 $n$이 소수이거나 $n \mid a$일 때이다. 따라서 $n \nmid a$인 정수 $a$ 하나에서라도 $(\ast)$이 성립하면 $n$은 소수이다.
3. (서로소인 $a$) $\gcd(a, n) = 1$이면, $n$이 소수인 것은 정확히 $(\ast)$이 성립할 때이다. 특히 $a = 1$로 두면, $n$이 소수인 것은 정확히 $(X + 1)^n = X^n + 1$일 때이다.
4. (이항계수) $n$이 소수가 아니고 $q$가 $n$을 나누는 소수라 하자. $n = q^k u$, $q \nmid u$인 자연수 $k$, $u$에 대하여 $q^{k-1} \mid C(n, q)$이고 $q^k \nmid C(n, q)$이다. 여기서 $C(n, q)$는 [[binomial-coefficient|이항계수]]이다. 특히 $n \nmid C(n, q)$이다.
:::

:::english
Let $n \ge 2$ be an integer and let $a$ be an integer. Here $\mathbb{Z}_n$ and $[a]$ are the integers modulo $n$ and the class of $a$; since $n \ge 2$, $\mathbb{Z}_n$ is a commutative ring with identity. In the polynomial ring $\mathbb{Z}_n[X]$ consider the equation

$$
(X + [a])^n = X^n + [a]. \qquad (\ast)
$$

1. (It holds for primes) If $n$ is prime, then $(\ast)$ holds for every integer $a$.
2. (When it holds) $(\ast)$ holds if and only if $n$ is prime or $n \mid a$. Hence, if $(\ast)$ holds for even one integer $a$ with $n \nmid a$, then $n$ is prime.
3. (Coprime $a$) If $\gcd(a, n) = 1$, then $n$ is prime if and only if $(\ast)$ holds. In particular, taking $a = 1$, $n$ is prime if and only if $(X + 1)^n = X^n + 1$.
4. (Binomial coefficients) Suppose that $n$ is not prime and that $q$ is a prime dividing $n$. If $n = q^k u$ with natural numbers $k$, $u$ and $q \nmid u$, then $q^{k-1} \mid C(n, q)$ and $q^k \nmid C(n, q)$, where $C(n, q)$ is the binomial coefficient. In particular $n \nmid C(n, q)$.
:::

## 직관

[[fermats-little-theorem|페르마의 소정리]]는 $n$이 소수이면 $a^n \equiv a \pmod n$이라고 말합니다. 거꾸로는 되지 않습니다. $561$은 합성수인데도 모든 정수 $a$에서 $a^{561} \equiv a \pmod{561}$입니다. 이 항목은 수 $a$ 대신 일차식 $X + a$를 $n$제곱하면 그런 예외가 사라진다고 말합니다.

까닭은 정보의 양에 있습니다. 수를 $n$제곱하면 값 하나가 남지만, $(X + a)^n$을 펼치면 $X^k$의 계수 $C(n, k)a^{n-k}$가 하나하나 따로 남습니다. $n$이 소수이면 가운데 계수가 모두 $n$으로 나누어떨어집니다. $n$이 합성수이면 $n$의 소인수 $q$에서 $X^q$의 계수 $C(n, q)$가 그렇지 못합니다. $n(n-1)\cdots(n-q+1)$을 $q!$로 나눌 때, 위쪽에서 $q$로 나누어떨어지는 것은 맨 앞의 $n$뿐인데 아래쪽의 $q$가 그 가운데 $q$ 하나를 지워 버리기 때문입니다.

$a$가 $n$의 배수이면 $(\ast)$은 $X^n = X^n$이 되어 아무것도 알려 주지 않습니다. (2)는 쓸모없는 $a$가 이것뿐임을 말합니다.

이 판정을 그대로 쓰려면 다항식의 계수 $n + 1$개를 견주어야 합니다. 그래서 뒤에서는 $X$를 $X^r = 1$인 원소로 바꾸어 계수를 $r$개보다 적게 줄입니다.

## 증명

:::idea
소수 쪽은 표수가 소수인 환의 이항정리이다. 합성수 쪽은 소인수 $q$마다 $X^q$의 계수를 보아 $q \mid a$를 얻고, 상수항을 보아 $q$의 지수까지 모두 $a$를 나눈다는 것을 얻는다.
:::

:::hint
$q \cdot C(n, q) = n \cdot C(n - 1, q - 1)$이다. $C(n - 1, q - 1)$은 $q$로 나누어떨어질까?
:::

:::hint
$(\ast)$의 상수항은 $a^n \equiv a \pmod n$이다. $q \mid a$이면 $a^n$은 $q$로 몇 번 나누어떨어지는가?
:::

:::proof
**(1)** $n = p$가 소수라 하자. 상수 다항식을 만드는 사상은 $1$을 $1$로 보내는 단사인 환 준동형이므로(다항식환의 (3)의 (i)) [[characteristic-of-a-ring|환의 표수]]의 (4)와 (5)의 (ii)에 의해 $\operatorname{char} \mathbb{Z}_p[X] = \operatorname{char} \mathbb{Z}_p = p$이다. [[binomial-theorem|이항정리]]의 (2)에 의해 $(X + [a])^p = X^p + [a]^p$이다. [[frobenius-map|프로베니우스 사상]]의 (5)에 의해 $[a]^p = [a]$이다.

**(4)** $n$이 소수가 아니고 $q \mid n$이므로 $q \ne n$이고 $2 \le q < n$이다. 따라서 $n \ge 3$이다. $q \mid n$이므로 $k \ge 1$이다. $C' = C(n - 1, q - 1)$이라 하자. 이항계수의 (4)에 의해
$$
q \cdot C(n, q) = n C' = q^k u C'
$$
이고, 양변에서 $q$를 지우면 $C(n, q) = q^{k-1} u C'$이다. 그러므로 $q^{k-1} \mid C(n, q)$이다.

*$q \nmid C'$이다.* $n - 1 \ge 2$이고 $1 \le q - 1 \le (n - 1) - 1$이므로 이항계수의 (6)에 의해
$$
(q - 1)!\,(n - q)!\,C' = (n - 1)!
$$
이다. [[factorial|계승]]의 (1)을 거듭 쓰면 $(n - 1)!$은 $(n - q)!$에 $q - 1$개의 정수 $n - i$ ($1 \le i \le q - 1$)를 모두 곱한 것이다. $(n - q)! \ne 0$을 지우면 $(q - 1)!\,C'$은 이 $n - i$들의 곱이다. $1 \le i \le q - 1$이면 $q \nmid i$이고 $q \mid n$이므로 $q \nmid n - i$이다. [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $q$는 이 곱을 나누지 않으므로 $q \nmid C'$이다.

$q \nmid u$이고 $q \nmid C'$이므로 $q \nmid uC'$이다. $q^k \mid q^{k-1} u C'$이라면 $q \mid uC'$이 되어 어긋나므로 $q^k \nmid C(n, q)$이다. $q^k \mid n$이므로 $n \nmid C(n, q)$이다.

**(2)** $n$이 소수이면 (1)에 의해, $n \mid a$이면 $[a] = [0]$이므로 $(\ast)$이 성립한다. 거꾸로 $(\ast)$이 성립하고 $n$이 소수가 아니라 하자. $n \mid a$임을 보이면 된다.

이항정리의 (1)에 의해 $0 \le j \le n$에서 $(X + [a])^n$의 $j$차 계수는 $[C(n, j)\,a^{n-j}]$이다. $q$를 $n$의 소인수라 하고 $n = q^k u$, $q \nmid u$라 하자([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)). $k \ge 1$이다. $0 < q < n$이므로 $(\ast)$의 오른쪽의 $q$차 계수는 $[0]$이고, 따라서 $n \mid C(n, q)\,a^{n-q}$이다. $q \nmid a$라면 $q \nmid a^{n-q}$이고, $q^k \mid C(n, q)\,a^{n-q}$이므로 소수의 거듭제곱과 그 약수의 (4)에 의해 $q^k \mid C(n, q)$이다. 이것은 (4)에 어긋난다. 따라서 $q \mid a$이다.

$(\ast)$의 상수항을 견주면 $a^n \equiv a \pmod n$이고, 따라서 $q^k \mid a^n - a$이다. $q \mid a$이므로 $q^n \mid a^n$이다. $q^k \le n < 2^n \le q^n$이므로 $k \le n$이고 $q^k \mid a^n$이다. 그러므로 $q^k \mid a$이다.

$n$의 모든 소인수 $q$에서 이것이 성립한다. $d = \gcd(a, n)$이라 하고 $n = dv$라 하자. $v \ne 1$이라면 $v$는 소인수 $q$를 갖는다([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)). $q^k \mid a$이고 $q^k \mid n$이므로 $q^k \mid d$이고, $q \mid v$이므로 $q^{k+1} \mid dv = n$이다. 이것은 $k$가 $q^k \mid n$인 가장 큰 지수라는 것에 어긋난다. 따라서 $v = 1$, $d = n$이고 $n \mid a$이다.

**(3)** $\gcd(a, n) = 1$이고 $n \ge 2$이면 $n \nmid a$이다. (2)에 의해 $(\ast)$이 성립하는 것은 정확히 $n$이 소수일 때이다. $\gcd(1, n) = 1$이므로 $a = 1$에도 쓸 수 있다.
:::

## 예시와 반례

:::example[$n = 6$, $a = 1$]
$\mathbb{Z}_6[X]$에서 $(X + 1)^6$의 계수는 $1, 6, 15, 20, 15, 6, 1$을 법 $6$으로 줄인 것이므로
$$
\begin{aligned}
(X + 1)^6 &= X^6 + 3X^4 + 2X^3 \\
&\quad + 3X^2 + 1
\end{aligned}
$$
입니다. $q = 2$에서 $C(6, 2) = 15$는 $2$로 나누어떨어지지 않고, $q = 3$에서 $C(6, 3) = 20$은 $3$으로 나누어떨어지지 않습니다. (4)에서 $k = 1$인 경우입니다.
:::

:::example[$561$]
$561 = 3 \cdot 11 \cdot 17$입니다. $q = 3$으로 이항계수의 (4)를 쓰면 $3 \cdot C(561, 3) = 561 \cdot C(560, 2)$이므로 $C(561, 3) = 187 \cdot 156520$입니다. $156520 = 3 \cdot 52173 + 1$이므로 $C(561, 3) \equiv 187 \pmod{561}$입니다. 그래서 $(X + 1)^{561}$의 $3$차 계수는 $[187] \ne [0]$이고, $a = 1$ 하나로 $561$이 소수가 아님이 드러납니다. $a^{561} \equiv a \pmod{561}$을 견주는 것으로는 어떤 $a$에서도 드러나지 않던 사실입니다.
:::

:::counterexample[$n = 4$, $a = 2$에서 양쪽의 차]
$\mathbb{Z}_4[X]$에서 $(X + 2)^4 = X^4 + 8X^3 + 24X^2 + 32X + 16 = X^4$입니다. 가운데 계수가 모두 사라지는데도 $X^4 + 2$와는 다릅니다. $4 \nmid 2$이므로 (2)가 말하는 대로 $(\ast)$이 깨지지만, 깨지는 곳은 $q$차 계수가 아니라 상수항입니다. (2)의 증명이 상수항을 따로 보는 까닭입니다.
:::

:::counterexample[$n = 6$, $a = 6$]
$[6] = [0]$이므로 $(X + [6])^6 = X^6 = X^6 + [6]$입니다. $6$은 소수가 아니지만 $(\ast)$이 성립합니다. (2)의 "$n \nmid a$"와 (3)의 "$\gcd(a, n) = 1$"을 빼면 결론이 깨집니다.
:::

## 확인 질문

:::check[$n = 9$일 때 $C(9, 3)$은 $9$로 나누어떨어지는가? $3$으로는?]
$C(9, 3) = 84 = 3 \cdot 28$입니다. $9 = 3^2$이므로 (4)에서 $k = 2$이고, $3$으로는 나누어떨어지지만 $9$로는 나누어떨어지지 않습니다.
:::

:::check[$n = 15$이고 $\gcd(a, 15) \ne 1$인 $a = 3$에서 $(\ast)$이 성립하는가?]
성립하지 않습니다. $15$는 소수가 아니고 $15 \nmid 3$이므로 (2)가 바로 답을 줍니다. 계수로 보면 $q = 5$에서 $C(15, 5) = 3003$은 $5$로 나누어떨어지지 않고 $3^{10}$도 그러하므로, $5$차 계수가 법 $15$에서 $0$이 아닙니다.
:::
