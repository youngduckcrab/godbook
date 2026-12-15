---
title: 베르트랑 공준의 따름
title_en: Consequences of Bertrand's Postulate
aliases: [소수 p 와 2p 사이의 소수, 계승은 제곱수가 아니다, n! is not a perfect square, prime between p and 2p]
kind: corollary
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 모든 소수 p 에 대하여 p < q < 2p 인 소수 q 가 있다. 정수 n ≥ 2 에서는 n/2 < p ≤ n 인 소수 p 가 있고 그런 소수는 n! 에 지수 1 로 나타나므로, n! 은 어떤 자연수의 제곱도 아니다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, divisibility, well-ordering-principle, even-and-odd, prime-power-divisors, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function, prime-counting, exponent-of-a-prime-is-additive, legendre-formula-for-factorials, bertrand-postulate]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.1절 Proof of Bertrand's Postulate 의 Theorem 2.1 (p.5)
    checked: original
    note: "이 항목은 출처의 Theorem 2.1(n ≥ 2 인 정수 n 에 대하여 n < p < 2n 인 소수 p 가 있다, p.5)을 쓰는 따름이다. 출처는 이 항목의 (1), (2)를 진술하지 않는다. Paker 의 글 전체와 mathlib 의 Bertrand.lean, Central.lean, Factorization.lean, Primorial.lean 을 'square', 'perfect', 'factorial', '2p', 'twice' 로 찾아 모든 건을 읽었고, 그 가운데 이 두 따름을 말하는 것은 없었다(Paker 의 'factorial' 은 2.3절의 르장드르 공식, 'twice' 는 2.5절의 소수 목록을 말하는 것이다). 증명은 이 사이트가 쓴 것이다. 예시 'p = 13 에서 (1)의 소수'의 23 과 확인 질문 '(1)의 $q$는 $p$보다 큰 가장 작은 소수인가?'의 13 은 출처 2.5절의 목록(각 항이 앞 항의 두 배보다 작은 소수의 목록)에서 각각 13, 7 의 다음 수이다(p.10)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(주 부등식의 문턱을 다시 계산, F(32) 와 소수 목록 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
소수와 계승 $n!$은 [[prime-number|소수]]와 [[factorial|계승]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다.

1. (소수와 그 두 배 사이) 모든 소수 $p$에 대하여 $p < q < 2p$인 소수 $q$가 있다.
2. (계승) $n \ge 2$인 정수 $n$에 대하여 다음이 성립한다.
   - (i) $\dfrac{n}{2} < p \le n$인 소수 $p$가 있다. 또 $\dfrac{n}{2} < p \le n$인 모든 소수 $p$에서 $n!$에서 $p$의 지수는 $1$이다.
   - (ii) $n! = k \cdot k$인 자연수 $k$는 없다. 곧 $n!$은 어떤 자연수의 제곱도 아니다.
:::

:::english
Primes and the factorial $n!$ are as in the entries on prime numbers and the factorial, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem. By (K7) integers are real numbers.

The following hold.

1. (Between a prime and its double) For every prime $p$ there is a prime $q$ with $p < q < 2p$.
2. (Factorials) For every integer $n \ge 2$:
   - (i) There is a prime $p$ with $\dfrac{n}{2} < p \le n$. Moreover, for every prime $p$ with $\dfrac{n}{2} < p \le n$, the exponent of $p$ in $n!$ is $1$.
   - (ii) There is no natural number $k$ with $n! = k \cdot k$; that is, $n!$ is not the square of any natural number.
:::

## 직관

(1)은 [[bertrand-postulate|베르트랑 공준]]을 소수 자신에 쓴 것입니다. 소수를 하나 알면 그 두 배보다 작은 다음 소수가 있으므로, 소수들 사이의 간격은 지금 소수보다 작습니다.

(2)는 $n!$의 소인수 가운데 "한 번만 나오는 것"을 베르트랑 공준으로 찾는 것입니다. $n/2$보다 큰 소수 $p$는 $1, 2, \dots, n$ 가운데 $p$ 자신만 나누고 $2p$는 이미 $n$을 넘으므로, $n!$에 꼭 한 번 들어갑니다. 제곱수는 모든 소수가 짝수 번 들어간 수이므로 $n!$은 제곱수가 될 수 없습니다. 짝을 지어 춤을 추는 자리에서 한 사람만 짝이 없으면 모두가 짝을 이룰 수 없는 것과 같습니다. 여기서 사람은 $n!$에 들어간 소인수 하나하나, 짝은 제곱을 이루는 두 인수 $k$, $k$에 하나씩 나눠 들어가는 것에 해당합니다.

## 증명

:::idea
(1)은 베르트랑 공준의 (2)를 $n = p$에 쓴다. (2)는 $m = \lfloor n/2 \rfloor$에 베르트랑 공준의 (1)을 써서 $m < p \le 2m \le n$인 소수를 얻고, 르장드르 공식으로 그 지수가 $\lfloor n/p \rfloor = 1$임을 본다. 제곱 $k \cdot k$에서는 모든 소수의 지수가 짝수이다.
:::

:::hint
$n/2 < p \le n$이면 $1 \le n/p < 2$이고, $p \ge 2$이므로 $p^2 \ge 2p > n$입니다. 르장드르 공식의 합이 첫 항 하나만 남습니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루며, 순서의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같다.

**(1)** 소수 $p$는 $p \ge 2$인 정수이므로 [[bertrand-postulate|베르트랑 공준]]의 (2)를 $n = p$에 쓰면 $p < q < 2p$인 소수 $q$가 있다.

**(2)의 (i)** $m = \lfloor n/2 \rfloor$로 두자. $1 \le \frac{n}{2}$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le m$이고, 바닥 함수의 (1)에 의해 $m \le \frac{n}{2}$이므로 순서의 (6)의 (iv)($c = 2$)에 의해 $2m \le n$이다. 베르트랑 공준의 (1)을 자연수 $m$에 쓰면 $m < p \le 2m$인 소수 $p$가 있고, $p \le 2m \le n$이다. 또 $p \le \frac{n}{2}$라면 바닥 함수의 (1)의 (i)에 의해 $p \le m$이 되어 $m < p$에 어긋나므로, 순서의 (1)의 (iii)에 의해 $\frac{n}{2} < p$이다. 이것이 첫 문장이다.

이제 $p$가 $\frac{n}{2} < p \le n$인 소수라 하자. $n < 2p$이고 $2 \le p$이므로 $2p \le pp$(순서의 (4)의 (iii))이어서 $n < pp$, 곧 $n < p^{1+1}$이다. 따라서 [[legendre-formula-for-factorials|르장드르 공식]]의 (2)를 $L = 1$에 쓰면 $n!$에서 $p$의 지수는 항이 하나인 합 $\lfloor n/p^1 \rfloor = \lfloor n/p \rfloor$이다. $p \le n < 2p$이고 $0 < p$이므로 순서의 (6)의 (iv)($c = p$)에 의해 $1 \le \frac{n}{p} < 2$이고, 바닥 함수의 (1)의 둘째 문장(정수 $1$이 $1 \le \frac{n}{p} < 1 + 1$을 만족한다)에 의해 $\lfloor n/p \rfloor = 1$이다.

**(2)의 (ii)** $n! = k \cdot k$인 자연수 $k$가 있다고 하자. (i)의 소수 $p$를 하나 잡고, $k$에서 $p$의 지수를 $r$라 하자. [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $k \cdot k$에서 $p$의 지수는 $r + r = 2r$이다. 한편 (i)에 의해 $n!$에서 $p$의 지수는 $1$이다. 지수는 수 $n! = k \cdot k$에 대해 하나로 정해지므로 $1 = 2r$이다. 그러면 $1$은 짝수인데, $1 = 2 \cdot 0 + 1$이어서 홀수이기도 하므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 "둘 다인 정수는 없다"에 어긋난다. 따라서 그런 $k$는 없다.
:::

## 예시와 반례

:::example[n = 10 에서 지수가 1 인 소수]
$m = \lfloor 10/2 \rfloor = 5$이고 $5 < p \le 10$인 소수는 $7$입니다. $10! = 3628800 = 2^8 \cdot 3^4 \cdot 5^2 \cdot 7$이어서 $7$의 지수만 $1$이고, $2$, $3$, $5$의 지수는 모두 짝수입니다. 그래서 $10!$이 제곱수가 아니라는 것은 $7$ 하나로 정해집니다.
:::

:::example[p = 13 에서 (1)의 소수]
(1)을 $p = 13$에 쓰면 $13 < q < 26$인 소수가 있습니다. 증명은 [[bertrand-postulate|베르트랑 공준]]의 증명의 표에서 $13$–$22$ 범위의 소수 $23$을 줍니다.
:::

:::counterexample[n = 1 에서 1! = 1 · 1]
(2)의 조건 $n \ge 2$는 뺄 수 없습니다. $1! = 1 = 1 \cdot 1$이어서 $1!$은 자연수 $1$의 제곱입니다. (i)도 $n = 1$에서 성립하지 않습니다. $\frac{1}{2} < p \le 1$인 소수가 없습니다.
:::

:::counterexample[(2)의 (i)에서 n/2 이하인 소수]
$n/2$ 이하인 소수에서는 지수가 $1$이 아닐 수 있습니다. $n = 6$이면 $6! = 720 = 2^4 \cdot 3^2 \cdot 5$이고, $3 \le 6/2$인 소수 $3$의 지수는 $2$입니다. $6/2 < p \le 6$인 소수 $5$의 지수는 $1$입니다.
:::

## 확인 질문

:::check[$n = 7$에서 (2)의 (i)의 소수는 모두 몇 개인가?]
$\frac{7}{2} = 3.5 < p \le 7$인 정수는 $4, 5, 6, 7$이고, 그 가운데 소수는 $5$와 $7$입니다($4 = 2 \cdot 2$, $6 = 2 \cdot 3$). 둘 다 $7!$에서 지수가 $1$이고, 실제로 $7! = 5040 = 2^4 \cdot 3^2 \cdot 5 \cdot 7$입니다.
:::

:::check[(1)의 $q$는 $p$보다 큰 가장 작은 소수인가?]
그렇지 않을 수 있습니다. (1)은 $p < q < 2p$인 소수가 있다는 것만 말합니다. $p = 7$이면 $7 < q < 14$인 소수는 $11$과 $13$이고, 증명이 쓰는 베르트랑 공준의 증명의 표는 $n = 7$에 $13$을 줍니다.
:::
