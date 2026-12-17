---
title: 중심 이항계수의 소인수
title_en: Prime Factors of the Central Binomial Coefficient
aliases: [중심 이항계수의 소인수분해, "C(2n, n) 에서 소수의 지수", prime factorization of the central binomial coefficient, Erdős's lemmas for Bertrand's postulate]
kind: theorem
field: number-theory
msc: ["11A51", "05A10"]
level: undergrad
summary: 자연수 n 과 소수 p 에 대하여 C(2n, n) 에서 p 의 지수 e 는 ⌊2n/pⁱ⌋ − 2⌊n/pⁱ⌋ (각각 0 또는 1) 의 합이다. 그래서 pᵉ ≤ 2n 이고, p > √(2n) 이면 e ≤ 1, p > 2n 이면 e = 0, n ≥ 3 이고 2n/3 < p ≤ n 이면 e = 0, n < p ≤ 2n 이면 e = 1 이다. 또 ln C(2n, n) 은 2n 이하인 소수 p 에 걸친 (지수)·ln p 의 합이고 |Pr(2n)|·ln(2n) 이하이다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, divisibility, well-ordering-principle, even-and-odd, prime-power-divisors, factorial, binomial-coefficient, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, finite-sum-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, squarefree-number, exponent-of-a-prime-is-additive, legendre-formula-for-factorials]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.3절 Erdős' proof part three, Lemma 2.3 과 그 증명 (p.7), Lemma 2.4, Lemma 2.5 와 그 증명 (p.8)
    checked: original
    note: "출처는 C(2n, n) 에서 p 의 지수를 b(n, p) 로 쓰고, 르장드르 공식으로 b(n, p) = Σ_{i=1}^∞ (⌊2n/pⁱ⌋ − 2⌊n/pⁱ⌋) 이며 각 항이 0 또는 1 이고 pⁱ > 2n 이면 0 이라는 데서 p^{b} ≤ 2n 을 얻는다(Lemma 2.3, p.7). 이것은 이 항목의 (1)과 (2)의 (i)이다. Lemma 2.4 는 p > √(2n) 이면 b(n, p) ≤ 1 이고(이 항목의 (2)의 (ii)), Lemma 2.5 는 '2n/3 < p ≤ n and n ≥ 2' 이면 b(n, p) = 0 이라고 진술한다(p.8). Lemma 2.5 의 증명은 n > 9/2 일 때 ⌊2n/p⌋ = 2, ⌊n/p⌋ = 1 로 보이고 'The cases n < 9/2, that is, n equals 2, 3, or 4, are easily verified' 라고 맺는다. 그런데 n = 2 이면 p = 2 가 4/3 < 2 ≤ 2 를 만족하고 C(4, 2) = 6 에서 2 의 지수는 1 이어서 진술이 성립하지 않는다. 이 항목의 (2)의 (iv)는 조건을 n ≥ 3 으로 두고, p ≥ 3 이라 p² ≥ 3p > 2n 이 된다는 것으로 모든 n ≥ 3 을 한꺼번에 증명한다. Lemma 2.5 뒤의 'Comment' 는 C(2n, n) 의 소인수분해를 p ≤ √(2n), √(2n) < p ≤ 2n/3, 2n/3 < p ≤ n, n < p ≤ 2n 의 네 조각의 곱으로 쓰고, 셋째 조각이 1 이라는 데서 식 (2) 를 얻는다(pp.8–9)."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/Data/Nat/Choose/Factorization.lean 의 pow_factorization_choose_le (Factorization.lean:201–203), factorization_choose_le_one (Factorization.lean:205–210), factorization_centralBinom_of_two_mul_self_lt_three_mul (Factorization.lean:240–246), factorization_centralBinom_eq_zero_of_two_mul_lt (Factorization.lean:261–265), prod_pow_factorization_centralBinom (Factorization.lean:285–290)
    checked: original
    note: "출처는 0 < n 이면 p^{(C(n, k) 에서 p 의 지수)} ≤ n, n < p² 이면 C(n, k) 에서 p 의 지수 ≤ 1, 2 < n, p ≤ n, 2n < 3p 이면 C(2n, n) 에서 p 의 지수 = 0, 2n < p 이면 C(2n, n) 에서 p 의 지수 = 0 을 진술한다. 앞의 둘은 C(n, k) 일반에 대한 것이고, n 자리에 2n, k 자리에 n 을 넣으면 이 항목의 (2)의 (i), (ii)와 같다. 뒤의 둘은 이 항목의 (2)의 (iv), (iii)과 같다. 출처의 파일 머리 주석은 이 결과들이 에르되시의 베르트랑 증명에 나온다고 적는다(Factorization.lean:17–30). prod_pow_factorization_centralBinom 은 C(2n, n) 이 2n 이하인 소수 p 에 걸친 p^{(C(2n, n) 에서 p 의 지수)} 의 곱이라고 진술하며(Factorization.lean:285–288), 이 항목의 (3)의 등식은 그 로그이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수, 계승 $n!$, 정수의 거듭제곱 $p^i$, 이항계수 $C(n, k)$는 [[prime-number|소수]], [[factorial|계승]], [[prime-power-divisors|소수의 거듭제곱인 약수]], [[binomial-coefficient|이항계수]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이며 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]가 그 성질을 진술한다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 제곱근 $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이며, 실수의 유한 합 $\sum_{i=1}^{L}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $\operatorname{Pr}(x)$와 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다. (1)의 (ii)와 (2)에서 $n$은 자연수, $p$는 소수이고, $e$는 $C(2n, n)$에서 $p$의 지수이다.

1. (지수의 식)
   - (i) 모든 실수 $y$에서 $\lfloor 2y \rfloor - 2\lfloor y \rfloor$는 $0$이거나 $1$이다.
   - (ii) $L$이 $0$ 이상인 정수이고 $2n < p^{L+1}$이면
     $$
     e = \sum_{i=1}^{L} \left( \left\lfloor \frac{2n}{p^i} \right\rfloor - 2 \left\lfloor \frac{n}{p^i} \right\rfloor \right)
     $$
     이고($L = 0$이면 빈 합 $0$이다), 각 항은 $0$이거나 $1$이다.
2. (지수의 크기)
   - (i) $p^e \le 2n$이고 $e \ln p \le \ln(2n)$이다.
   - (ii) $p > \sqrt{2n}$이면, 곧 $p^2 > 2n$이면 $e \le 1$이다.
   - (iii) $2n < p$이면 $e = 0$이다.
   - (iv) $n \ge 3$이고 $\dfrac{2n}{3} < p \le n$이면 $e = 0$이다.
   - (v) $n < p \le 2n$이면 $e = 1$이다.
3. (로그) $n$이 자연수이고, 소수 $p$마다 $e_p$를 $C(2n, n)$에서 $p$의 지수라 하면
   $$
   \begin{aligned}
   \ln C(2n, n) &= \sum_{p \le 2n} e_p \ln p \\
   &\le |\operatorname{Pr}(2n)| \ln(2n)
   \end{aligned}
   $$
   이다.
:::

:::english
Primes, the factorial $n!$, the integer power $p^i$ and the binomial coefficient $C(n, k)$ are as in the entries on prime numbers, the factorial, prime power divisors and the binomial coefficient, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem; its properties are stated in the entry on the exponent of a prime in a product. The floor $\lfloor x \rfloor$ is as in the entry on the floor function, the square root $\sqrt{x}$ is as in the entry on the existence of square roots, and finite sums $\sum_{i=1}^{L}$ of reals are as in the entry on finite sums of reals. $\operatorname{Pr}(x)$ and $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is as in the entry on the natural logarithm. By (K7) integers are real numbers.

The following hold. In (1)(ii) and (2), $n$ is a natural number, $p$ is a prime, and $e$ is the exponent of $p$ in $C(2n, n)$.

1. (A formula for the exponent)
   - (i) For every real number $y$, $\lfloor 2y \rfloor - 2\lfloor y \rfloor$ is $0$ or $1$.
   - (ii) If $L$ is an integer with $L \ge 0$ and $2n < p^{L+1}$, then
     $$
     e = \sum_{i=1}^{L} \left( \left\lfloor \frac{2n}{p^i} \right\rfloor - 2 \left\lfloor \frac{n}{p^i} \right\rfloor \right)
     $$
     (the empty sum $0$ if $L = 0$), and each term is $0$ or $1$.
2. (Size of the exponent)
   - (i) $p^e \le 2n$ and $e \ln p \le \ln(2n)$.
   - (ii) If $p > \sqrt{2n}$, that is, if $p^2 > 2n$, then $e \le 1$.
   - (iii) If $2n < p$, then $e = 0$.
   - (iv) If $n \ge 3$ and $\dfrac{2n}{3} < p \le n$, then $e = 0$.
   - (v) If $n < p \le 2n$, then $e = 1$.
3. (Logarithm) If $n$ is a natural number and, for each prime $p$, $e_p$ is the exponent of $p$ in $C(2n, n)$, then
   $$
   \begin{aligned}
   \ln C(2n, n) &= \sum_{p \le 2n} e_p \ln p \\
   &\le |\operatorname{Pr}(2n)| \ln(2n).
   \end{aligned}
   $$
:::

## 직관

$C(2n, n) = \dfrac{(2n)!}{n!\,n!}$이므로 $p$의 지수는 $(2n)!$의 지수에서 $n!$의 지수를 두 번 뺀 것입니다. 르장드르 공식으로 쓰면 $i$마다 $\lfloor 2n/p^i \rfloor - 2\lfloor n/p^i \rfloor$를 더한 것이고, $y = n/p^i$로 두면 이 차는 $y - \lfloor y \rfloor$가 $\tfrac{1}{2}$ 이상인지 아닌지에 따라 $1$ 또는 $0$입니다. $p^i$가 $2n$보다 커지면 그 항은 $0$이므로, $0$이 아닌 항은 $p^i \le 2n$인 $i$에서만 나오고 지수는 그런 $i$의 개수를 넘지 못합니다. 이것이 $p^e \le 2n$입니다.

$p$가 $\sqrt{2n}$보다 크면 $p^2$부터 $2n$을 넘으므로 첫 항 하나만 남아 지수는 $0$이나 $1$입니다. $n$보다 크고 $2n$ 이하인 소수는 분자 $(2n)!$에 꼭 한 번 나오고 분모에는 나오지 않으므로 지수가 $1$입니다. $n \ge 3$일 때 $\tfrac{2}{3}n$보다 크고 $n$ 이하인 소수는 $3$ 이상이라 $p^2 > 2n$이고, 분자에 $p$와 $2p$로 두 번, 분모의 두 $n!$에 한 번씩 나와 지워집니다.

## 증명

:::idea
$n!\,n!\,C(2n, n) = (2n)!$과 지수의 덧셈 법칙, 르장드르 공식으로 (1)을 얻는다. (2)의 (i)은 귀류법이다. $p^e > 2n$이면 (1)을 $L = e - 1$에 쓸 수 있어 $e$가 $e - 1$개의 $0$ 또는 $1$의 합이 된다. 나머지는 (i)과 첫 항 $\lfloor 2n/p \rfloor - 2\lfloor n/p \rfloor$의 계산이다.
:::

:::hint
(1)의 (i)에서 $m = \lfloor y \rfloor$로 두면 $2m \le 2y < 2m + 2$입니다. $2y < 2m + 1$인지 아닌지로 나누어 보세요.
:::

:::proof
정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L3)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같고, 실수의 순서는 그 항목의 번호를 "순서의"로 인용한다. [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수의 거듭제곱은 실수의 거듭제곱과 같은 수이다.

**(1)** (i) $m = \lfloor y \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $m \le y < m + 1$이다. 순서의 (2)의 (iii), (iv)로 두 부등식을 자기 자신과 더하면 $2m \le 2y < 2m + 2$이다. $2y < 2m + 1$이면 $2m \le 2y < 2m + 1$이므로 바닥 함수의 (1)에 의해 $\lfloor 2y \rfloor = 2m$이고 차는 $0$이다. 그렇지 않으면 순서의 (1)의 (iii)에 의해 $2m + 1 \le 2y < (2m + 1) + 1$이므로 $\lfloor 2y \rfloor = 2m + 1$이고 차는 $1$이다.

(ii) $1 \le n$이므로 $n \le 2n - 1$이고, $2 \le 2n$이다. [[binomial-coefficient|이항계수]]의 (6)(계승 꼴)을 $(2n, n)$에 쓰면 $n! \cdot n! \cdot C(2n, n) = (2n)!$이고, 이항계수의 (2)에 의해 $C(2n, n)$은 자연수이다. $a$를 $n!$에서 $p$의 지수, $c$를 $(2n)!$에서 $p$의 지수라 하면 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)을 두 번 써서 $c = a + a + e$, 곧 $e = c - 2a$이다.

$n < 2n < p^{L+1}$이므로 [[legendre-formula-for-factorials|르장드르 공식]]의 (2)를 $2n$과 $n$에 같은 $L$로 쓸 수 있고
$$
\begin{aligned}
c &= \sum_{i=1}^{L} \left\lfloor \frac{2n}{p^i} \right\rfloor, \\
a &= \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor
\end{aligned}
$$
이다. $I = \{i \in \mathbb{Z} : 1 \le i \le L\}$로 두면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 이 두 합은 $I$ 위의 합과 같고, 그 항목의 (4)의 (i)에 의해 $c - 2a$는 $I$ 위의 $\lfloor 2n/p^i \rfloor - 2\lfloor n/p^i \rfloor$의 합이다. 다시 (2)의 (i)로 돌아오면 진술의 식이다. 각 항은 (i)을 $y = n/p^i$에 쓴 것이므로($2y = 2n/p^i$) $0$이거나 $1$이다.

**(2)** (i) $p^e > 2n$이라 하자. $p^0 = 1 \le 2n$이므로 $e \ne 0$이고 $e \ge 1$이다. 그러면 $L = e - 1 \ge 0$은 $2n < p^{L+1}$을 만족하므로 (1)의 (ii)에 의해 $e$는 $\{1, \dots, e - 1\}$ 위의, 각각 $1$ 이하인 항의 합이다. 유한집합 위의 합의 (4)의 (ii), (iv)와 [[finite-set|유한집합]]의 $|\{1, \dots, e - 1\}| = e - 1$에 의해 $e \le e - 1$이 되어 모순이다. 따라서 (Z5)에 의해 $p^e \le 2n$이다. 둘 다 양수이므로 [[natural-logarithm|자연로그]]의 (3)과 [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해 $e \ln p = \ln(p^e) \le \ln(2n)$이다.

(ii) $p > \sqrt{2n} \ge 0$이면 순서의 (7)의 (i)과 제곱근의 정의에 의해 $p^2 = pp > \sqrt{2n}\sqrt{2n} = 2n$이다. 거꾸로 $p^2 > 2n$이면 $p \le \sqrt{2n}$일 수 없다(순서의 (7)의 (ii)). 이제 $p^2 > 2n$이라 하자. (i)에 의해 $p^e \le 2n < p^2$이므로 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (2)에 의해 $2 \le e$일 수 없고, (Z5), (Z1)에 의해 $e \le 1$이다.

(iii) $2n < p = p^1$이면 (i)에 의해 $p^e \le 2n < p^1$이므로 같은 까닭으로 $e < 1$, 곧 $e = 0$이다.

(iv) 먼저 $p \ne 2$이다. $p = 2$이면 $2n < 3p = 6$이어서 $n < 3$이 되기 때문이다. 따라서 $p \ge 3$이고 $p^2 = p \cdot p \ge 3p > 2n$이다((Z3)). (1)의 (ii)를 $L = 1$에 쓰면 $e = \lfloor 2n/p \rfloor - 2\lfloor n/p \rfloor$이다. $p \le n$이고 $2n < 3p < 4p$이므로 $p \le n < 2p$이고 $2p \le 2n < 3p$이다. $0 < p$이므로 순서의 (6)의 (iv)에 의해 $1 \le n/p < 2$, $2 \le 2n/p < 3$이고, 바닥 함수의 (1)에 의해 $\lfloor n/p \rfloor = 1$, $\lfloor 2n/p \rfloor = 2$이다. 따라서 $e = 2 - 2 = 0$이다.

(v) $p \ge n + 1$이고 $p \ge 2$이므로 $p^2 = p \cdot p \ge 2p \ge 2n + 2 > 2n$이다((Z3), (Z7)). (1)의 (ii)를 $L = 1$에 쓰면 $e = \lfloor 2n/p \rfloor - 2\lfloor n/p \rfloor$이다. $0 \le n < p$이고 $p \le 2n < 2p$이므로 순서의 (6)의 (iv)에 의해 $0 \le n/p < 1$, $1 \le 2n/p < 2$이고, 바닥 함수의 (1)에 의해 $\lfloor n/p \rfloor = 0$, $\lfloor 2n/p \rfloor = 1$이다. 따라서 $e = 1$이다.

**(3)** $C(2n, n)$은 자연수이다. (2)의 (iii)에 의해 $e_p \ge 1$인 소수 $p$는 모두 $p \le 2n$을 만족하므로, 곱에서 소수의 지수의 (4)의 (ii)를 $x = 2n$에 쓰면 첫 등식이 나온다. $p \le 2n$인 소수 $p$마다 (2)의 (i)에 의해 $e_p \ln p \le \ln(2n)$이므로, 유한집합 위의 합의 (4)의 (ii), (iv)와 [[prime-counting|x 이하인 소수의 집합과 개수]]의 정의에 의해
$$
\begin{aligned}
\sum_{p \le 2n} e_p \ln p &\le \sum_{p \le 2n} \ln(2n) \\
&= |\operatorname{Pr}(2n)| \ln(2n)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[C(20, 10) 의 소인수분해]
$n = 10$이면 $C(20, 10) = 184756 = 2^2 \cdot 11 \cdot 13 \cdot 17 \cdot 19$입니다. $2$의 지수는 (1)의 (ii)를 $L = 4$($20 < 2^5$)에 써서
$$
\begin{aligned}
&(10 - 2 \cdot 5) + (5 - 2 \cdot 2) \\
&\quad + (2 - 2 \cdot 1) + (1 - 2 \cdot 0) = 2
\end{aligned}
$$
이고, (2)의 (i)에 맞게 $2^2 = 4 \le 20$입니다. $3$과 $5$는 $\sqrt{20}$보다 작지만 지수가 $0$입니다($\lfloor 20/3 \rfloor - 2\lfloor 10/3 \rfloor + \lfloor 20/9 \rfloor - 2\lfloor 10/9 \rfloor = 6 - 6 + 2 - 2$, $\lfloor 20/5 \rfloor - 2\lfloor 10/5 \rfloor = 0$). $7$은 $\tfrac{20}{3} < 7 \le 10$이므로 (2)의 (iv)에 의해 지수가 $0$이고, $11, 13, 17, 19$는 $10 < p \le 20$이므로 (2)의 (v)에 의해 지수가 $1$입니다.
:::

:::counterexample[n = 2 에서 (2)의 (iv)]
(2)의 (iv)의 조건 $n \ge 3$은 뺄 수 없습니다. $n = 2$, $p = 2$이면 $\tfrac{4}{3} < 2 \le 2$이지만 $C(4, 2) = 6 = 2 \cdot 3$에서 $2$의 지수는 $1$입니다. 증명에서 $p \ge 3$을 얻는 곳이 $n \ge 3$을 쓰는 곳이고, $p = 2$이면 $p^2 = 4 > 2n$이 성립하지 않습니다.
:::

## 확인 질문

:::check[$C(8, 4) = 70$에서 $2$의 지수를 (1)의 식으로 구하면?]
$8 < 2^4$이므로 $L = 3$으로 두면 $(4 - 2 \cdot 2) + (2 - 2 \cdot 1) + (1 - 2 \cdot 0) = 1$입니다. 실제로 $70 = 2 \cdot 35$입니다. (2)의 (i)에 맞게 $2^1 \le 8$입니다.
:::

:::check[(3)의 부등식을 $n = 1$에서 확인하면?]
$C(2, 1) = 2$이고 $\operatorname{Pr}(2) = \{2\}$이므로 $\ln 2 = 1 \cdot \ln 2 \le 1 \cdot \ln 2$입니다. 등호가 성립합니다.
:::
