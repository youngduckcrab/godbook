---
title: 르장드르 공식
title_en: Legendre's Formula for Factorials
aliases: [계승에서 소수의 지수, 드 폴리냐크 공식, de Polignac's formula, Legendre's formula, exponent of a prime in n!]
kind: theorem
field: number-theory
msc: ["11A51", "05A10"]
level: undergrad
summary: 소수 p 와 자연수 n 에 대하여 n! 에서 p 의 지수는 ⌊n/p⌋ + ⌊n/p²⌋ + ⋯ 이다. 합은 n < p^{L+1} 인 L 에서 자르면 되고, 그 지수는 n/p − 1 보다 크고 n/(p − 1) 보다 작다. 그래서 ln n! 은 n 이하인 소수 p 마다 그 지수에 ln p 를 곱해 더한 것이다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, prime-number, divisibility, well-ordering-principle, even-and-odd, mathematical-induction, prime-power-divisors, factorial, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, geometric-series, sum-over-a-finite-set, natural-logarithm, floor-function, prime-counting, multiples-up-to-n, squarefree-number, exponent-of-a-prime-is-additive]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 阶乘取模 (factorial.md), 幂次的计算 절의 Legendre 公式와 그 증명, factorial.md:297–343
    checked: original
    note: "출처는 양의 정수 n 에 대하여 ν_p(n!) = Σ_{i=1}^∞ ⌊n/pⁱ⌋ = (n − S_p(n))/(p − 1) 을 진술하고(S_p(n) 은 n 을 p 진법으로 쓴 자릿수의 합, factorial.md:301–308), 첫 등식을 n! 의 인수 가운데 p 의 배수 p, 2p, …, ⌊n/p⌋p 를 모아 얻는 점화식 ν_p(n!) = ⌊n/p⌋ + ν_p(⌊n/p⌋!) 을 펼쳐서 보인다(factorial.md:310–323). 출처의 진술의 합은 끝이 ∞ 인 합이고, 둘째 등식의 증명은 n 을 p 진법으로 쓴 마지막 자리의 번호 ℓ 까지의 합 Σ_{i=1}^{ℓ} ⌊n/pⁱ⌋ 로 계산한다(factorial.md:336). 이 항목은 합을 n < p^{L+1} 인 L 에서 자르고, 점화식 대신 n 에 대한 귀납과 (1)의 바닥의 차로 증명한다. 자릿수의 합 꼴은 싣지 않는다. 그 꼴에서 S_p(n) ≥ 1 이므로 지수가 n/(p − 1) 보다 작다는 (3)의 위 어림이 나온다."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/Data/Nat/Choose/Factorization.lean 의 factorization_factorial (Factorization.lean:41–59), sub_one_mul_factorization_factorial (Factorization.lean:61–67), factorization_factorial_le_div_pred (Factorization.lean:96–99)
    checked: original
    note: "출처의 factorization_factorial 은 '**Legendre's Theorem**' 이라는 설명 주석과 함께, log_p n < b(곧 n < p^b) 인 모든 자연수 b 에서 n! 에서 p 의 지수가 1 ≤ i < b 인 i 에 걸친 n / pⁱ(자연수의 나눗셈의 몫)의 합이라고 진술한다(Factorization.lean:41–46). 이것은 이 항목의 (2)에서 L = b − 1 로 둔 것과 같다. 출처의 증명도 n 에 대한 귀납이고, n + 1 에서 p 의 지수를 pⁱ | n + 1 인 i 의 개수로 쓰고 (n + 1)/pⁱ = n/pⁱ + (pⁱ | n + 1 이면 1, 아니면 0) 을 쓴다(Factorization.lean:47–59). 이것은 이 항목의 (2)의 증명과 (1)의 바닥의 차와 같은 길이다. factorization_factorial_le_div_pred 는 n! 에서 p 의 지수가 n 을 p − 1 로 나눈 몫 이하라고 진술하며(Factorization.lean:96–97), 이 항목의 (3)의 위 어림 e < n/(p − 1) 과 겹친다. sub_one_mul_factorization_factorial 은 (p − 1) 과 n! 에서 p 의 지수의 곱이 n 에서 n 의 p 진법 자릿수의 합을 뺀 것이라고 진술하며(Factorization.lean:61–64), 이것은 oi-wiki 출처의 둘째 등식 (n − S_p(n))/(p − 1) 과 같은 내용이다."
  - ref: paker-erdos-bertrand
    loc: 2.3절 Erdős' proof part three, Lemma 2.3 의 증명 (p.7)
    checked: original
    note: "출처는 n! 에서 p 의 지수를 a(n, p) = Σ_{i=1}^∞ ⌊n/pⁱ⌋ 로 적고 증명 없이 쓴다(p.7). 출처는 이것을 'the Lengendre formulas for prime factorization of factorials' 라 부른다."
  - ref: villarino-mertens-proof
    loc: 3.5절 Proof the the Grossehilfsatz 1, Theorem 11 의 증명과 그 뒤 문단 (pp.14–15)
    checked: original
    note: "출처는 르장드르의 정리를 'the prime number p divides the number n! exactly [n/p] + [n/p²] + [n/p³] + ⋯ times' 로 인용하고, 그로부터 ln([x]!) = Σ_{p⩽x}([x/p] + [x/p²] + ⋯) ln p 를 쓴다(p.14). 이 식은 이 항목의 (4)를 n = [x] 에 쓴 것이다. 출처는 15쪽에서 같은 정리를 다시 써 ln n! = Σ_{p⩽n} [n/p] ln p + Σ_{p²⩽n} [n/p²] ln p + ⋯ 로 적는다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절의 문단 (pp.20–21)
    checked: original
    note: "출처는 ν_p(n!) = Σ_{k=1}^∞ ⌊n/p^k⌋ 를 'de Polignac's formula' 라 부르고, 딕슨의 책을 들어 1808 년 르장드르의 것으로 돌린다(pp.20–21). 출처는 이 식으로 Σ_p log p/p 가 발산함을 보인 체비쇼프·에르되시·코헨의 논법을 소개한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수, 계승 $n!$, 정수의 거듭제곱 $p^i$는 [[prime-number|소수]], [[factorial|계승]], [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이며 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]가 그 성질을 진술한다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 실수의 유한 합 $\sum_{i=1}^{L}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $\operatorname{Pr}(x)$와 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다. (2)–(4)에서 $p$는 소수이고 $n$은 자연수이다.

1. (바닥의 차) $d$가 자연수이고 $m$이 $0$ 이상인 정수이면
   $$
   \left\lfloor \frac{m + 1}{d} \right\rfloor - \left\lfloor \frac{m}{d} \right\rfloor
   $$
   는 $d \mid m + 1$이면 $1$이고, 그렇지 않으면 $0$이다.
2. (르장드르 공식) $L$이 $0$ 이상인 정수이고 $n < p^{L+1}$이면, $n!$에서 $p$의 지수는
   $$
   \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor
   $$
   이다($L = 0$이면 빈 합 $0$이다). $L = n$은 이런 정수이다. 또 $i$가 자연수이고 $n < p^i$이면 $\lfloor n/p^i \rfloor = 0$이다.
3. (어림) $n!$에서 $p$의 지수를 $e$라 하면
   $$
   \frac{n}{p} - 1 < \left\lfloor \frac{n}{p} \right\rfloor \le e < \frac{n}{p - 1}
   $$
   이다.
4. (계승의 로그) 소수 $p$마다 $e_p$를 $n!$에서 $p$의 지수라 하면 $n < p$인 소수에서 $e_p = 0$이고
   $$
   \ln n! = \sum_{p \le n} e_p \ln p
   $$
   이다. 여기서 (2)에 의해 $e_p = \sum_{i=1}^{n} \lfloor n/p^i \rfloor$이다.
:::

:::english
Primes, the factorial $n!$ and the integer power $p^i$ are as in the entries on prime numbers, the factorial and prime power divisors, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem; its properties are stated in the entry on the exponent of a prime in a product. The floor $\lfloor x \rfloor$ is as in the entry on the floor function, and the finite sum of reals $\sum_{i=1}^{L}$ is as in the entry on finite sums of reals. $\operatorname{Pr}(x)$ and $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is as in the entry on the natural logarithm. By (K7) integers are real numbers.

The following hold. In (2)–(4), $p$ is a prime and $n$ is a natural number.

1. (Difference of floors) If $d$ is a natural number and $m$ is an integer with $m \ge 0$, then
   $$
   \left\lfloor \frac{m + 1}{d} \right\rfloor - \left\lfloor \frac{m}{d} \right\rfloor
   $$
   is $1$ if $d \mid m + 1$ and $0$ otherwise.
2. (Legendre's formula) If $L$ is an integer with $L \ge 0$ and $n < p^{L+1}$, then the exponent of $p$ in $n!$ is
   $$
   \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor
   $$
   (the empty sum $0$ if $L = 0$). $L = n$ is such an integer. Also, if $i$ is a natural number and $n < p^i$, then $\lfloor n/p^i \rfloor = 0$.
3. (Bounds) If $e$ is the exponent of $p$ in $n!$, then
   $$
   \frac{n}{p} - 1 < \left\lfloor \frac{n}{p} \right\rfloor \le e < \frac{n}{p - 1}.
   $$
4. (Logarithm of the factorial) For each prime $p$ let $e_p$ be the exponent of $p$ in $n!$. Then $e_p = 0$ for primes with $n < p$, and
   $$
   \ln n! = \sum_{p \le n} e_p \ln p.
   $$
   Here $e_p = \sum_{i=1}^{n} \lfloor n/p^i \rfloor$ by (2).
:::

## 직관

$1, 2, \dots, n$을 모두 곱할 때 $p$가 몇 번 들어가는지 세려면, 각 수 $k$에서 $p$의 지수를 더하면 됩니다. 이 합을 거꾸로 묶어 봅니다. $k$에서 $p$의 지수가 $r$이면 $k$는 $p, p^2, \dots, p^r$의 배수이므로, "$k$가 $p^i$의 배수이면 $1$점"을 $i = 1, 2, \dots$에 대해 주면 $k$는 정확히 $r$점을 받습니다. 그래서 전체 지수는 "$n$ 이하인 $p$의 배수의 개수" $+$ "$n$ 이하인 $p^2$의 배수의 개수" $+ \cdots$이고, $n$ 이하인 $p^i$의 배수는 $\lfloor n/p^i \rfloor$개입니다. $p^i$가 $n$보다 커지면 그런 배수가 없으므로 합은 거기서 끝납니다.

이 합의 첫 항 $\lfloor n/p \rfloor$는 $n/p$와 $1$보다 적게 차이 나고, 나머지 항을 모두 더해도 $n/p^2 + n/p^3 + \cdots$보다 작습니다. 그래서 지수는 대략 $n/p$이고, 등비급수의 합 $n/(p - 1)$을 넘지 못합니다. 이것이 (3)입니다.

## 증명

:::idea
$n$에 대한 귀납법이다. $(n + 1)! = n! \cdot (n + 1)$이므로 지수는 $n + 1$에서 $p$의 지수 $r$만큼 늘고, 각 $i$에서 $\lfloor n/p^i \rfloor$는 $p^i \mid n + 1$일 때, 곧 $i \le r$일 때만 $1$ 늘어나므로 합도 $r$만큼 는다.
:::

:::hint
(1)은 [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (1)로 $\lfloor m/d \rfloor$를 "$m$ 이하인 $d$의 배수의 개수"로 읽으면 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (3)과 같은 모양이 됩니다. (3)의 위 어림은 $\lfloor n/p^i \rfloor \le n/p^i$와 유한 등비합입니다.
:::

:::proof
정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L3)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것을 순서의 번호로 인용한다.

**(1)** $0 \le m$이고 $0 \le m + 1$이므로 $x$ 이하인 $d$의 배수의 집합 $D(x) = \{k \in \mathbb{N} : k \le x,\ d \mid k\}$를 $x = m$, $x = m + 1$에 두면, [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (1)에 의해 둘 다 유한집합이고 $|D(m)| = \lfloor m/d \rfloor$, $|D(m+1)| = \lfloor (m+1)/d \rfloor$이다. 정수 $k$에 대하여 $k \le m + 1$인 것은 정확히 $k \le m$이거나 $k = m + 1$일 때이다((Z1), (Z5), (L3)). 따라서
$$
\begin{aligned}
D(m + 1) &= D(m) \\
&\quad \cup \{k \in \{m + 1\} : d \mid k\}
\end{aligned}
$$
이고, $m < m + 1$이므로 $m + 1 \notin D(m)$이다. $d \mid m + 1$이면 $D(m+1) = D(m) \cup \{m + 1\}$이고 $m + 1$은 자연수이므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)와 [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $|D(m+1)| = |D(m)| + 1$이다. $d \nmid m + 1$이면 $D(m + 1) = D(m)$이다.

**(2)** 먼저 마지막 문장을 보인다. $i$가 자연수이고 $n < p^i$이면 $0 < n$이고 $0 < p^i$이므로 순서의 (6)의 (i), (iv)에 의해 $0 \le n/p^i < 1$이고, [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor n/p^i \rfloor = 0$이다.

다음으로 $L = n$이 $n < p^{n+1}$을 만족함을 보인다. $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $n < p^n$을 보인다. $n = 1$이면 $1 < 2 \le p = p^1$이다. $n < p^n$이면 (Z1)에 의해 $n + 1 \le p^n$이고, $1 \le p^n$, $2 \le p$이므로
$$
\begin{aligned}
n + 1 \le p^n &< p^n + p^n \\
&= 2p^n \le p \cdot p^n = p^{n+1}
\end{aligned}
$$
이다((Z3), (Z7), [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)). 그 항목의 (2)에 의해 $p^n \le p^{n+1}$이므로 $n < p^{n+1}$이다.

이제 다음 명제 $S_n$을 $n$에 대한 귀납법으로 보인다: "$0 \le L$이고 $n < p^{L+1}$인 모든 정수 $L$에 대하여, $n!$에서 $p$의 지수는 $\sum_{i=1}^{L} \lfloor n/p^i \rfloor$이다."

$n = 1$이면 $1! = 1$이고 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (2)의 (i)에 의해 그 지수는 $0$이다. $1 \le i \le L$이면 $1 < 2 \le p \le p^i$이므로 위에서 보인 것에 의해 $\lfloor 1/p^i \rfloor = 0$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (4)의 (iv)에 의해 합은 $0$이다.

$S_n$이 성립한다고 하고, $L$이 $0 \le L$이고 $n + 1 < p^{L+1}$인 정수라 하자. $n < n + 1 < p^{L+1}$이므로 $S_n$에 의해 $n!$에서 $p$의 지수는 $\sum_{i=1}^{L} \lfloor n/p^i \rfloor$이다. $r$을 $n + 1$에서 $p$의 지수라 하자. 곱에서 소수의 지수의 (2)의 (ii)에 의해 $p^r \le n + 1 < p^{L+1}$이므로, 소수의 거듭제곱인 약수의 (2)에 의해 $L + 1 \le r$일 수 없고 (Z5), (Z1)에 의해 $r \le L$이다. [[factorial|계승]]의 (1)에 의해 $(n + 1)! = n! \cdot (n + 1)$이므로 곱에서 소수의 지수의 (1)에 의해
$$
\begin{aligned}
&\bigl((n+1)!\text{에서 } p\text{의 지수}\bigr) \\
&\quad = \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor + r
\end{aligned}
$$
이다. $1 \le i \le L$인 정수 $i$마다 $t_i = \lfloor (n+1)/p^i \rfloor - \lfloor n/p^i \rfloor$로 두자. (1)을 $d = p^i$, $m = n$에 쓰면, $t_i$는 $p^i \mid n + 1$이면 $1$이고 아니면 $0$이다. 소수의 거듭제곱인 약수의 (5)에 의해 $p^i \mid n + 1$인 것은 정확히 $i \le r$일 때이다. 따라서 $1 \le i \le r$이면 $t_i = 1$이고 $r < i \le L$이면 $t_i = 0$이다. $r \le L$이므로 [[finite-sum-of-reals|실수의 유한 합]]의 (1)과 유한집합 위의 합의 (2)의 (i), (4)의 (iv)에 의해
$$
\begin{aligned}
\sum_{i=1}^{L} t_i &= \sum_{i=1}^{r} t_i + \sum_{i=r+1}^{L} t_i \\
&= r + 0 = r
\end{aligned}
$$
이다. 유한집합 위의 합의 (2)의 (i)과 (4)의 (i)에 의해
$$
\begin{aligned}
\sum_{i=1}^{L} \left\lfloor \frac{n+1}{p^i} \right\rfloor &= \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor + \sum_{i=1}^{L} t_i \\
&= \sum_{i=1}^{L} \left\lfloor \frac{n}{p^i} \right\rfloor + r
\end{aligned}
$$
이고, 이것이 $(n + 1)!$에서 $p$의 지수이다. 따라서 $S_{n+1}$이 성립한다.

**(3)** (2)를 $L = n$에 쓴다. 각 $i$에서 $0 \le n/p^i$이므로 바닥 함수의 (1)의 (i)에 의해 $0 \le \lfloor n/p^i \rfloor$이다. 실수의 유한 합의 (1), (2)에 의해 $e = \lfloor n/p \rfloor + \sum_{i=2}^{n} \lfloor n/p^i \rfloor$이고 뒤의 합은 $0$ 이상이므로 $\lfloor n/p \rfloor \le e$이다. 바닥 함수의 (1)에 의해 $n/p < \lfloor n/p \rfloor + 1$이다.

위 어림을 보인다. $u = p^{-1}$로 두면 $0 < 2 \le p$이므로 순서의 (6)의 (i), (ii)에 의해 $0 < u \le 2^{-1} < 1$이다. [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수의 거듭제곱 $p^i$는 실수의 거듭제곱 $p^i$와 같고, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $(p^i)^{-1} = u^i$이다. 바닥 함수의 (1)에 의해 $\lfloor n/p^i \rfloor \le n u^i = (nu)u^{i-1}$이므로, 유한집합 위의 합의 (2)의 (i), (4)의 (ii)와 [[geometric-series|등비급수]]의 (1)에 의해
$$
\begin{aligned}
e &\le \sum_{i=1}^{n} (nu) u^{i-1} \\
&= \frac{nu(1 - u^n)}{1 - u}
\end{aligned}
$$
이다. 실수의 거듭제곱의 (6)의 (i)에 의해 $0 < u^n$이므로 $1 - u^n < 1$이고, $0 < nu/(1 - u)$이므로 오른쪽은 $nu/(1 - u)$보다 작다. $u/(1 - u) = 1/(p - 1)$이므로 $e < n/(p - 1)$이다.

**(4)** $n < p$이면 (2)의 마지막 문장에 의해 $1 \le i \le n$에서 $n < p \le p^i$이므로 $\lfloor n/p^i \rfloor = 0$이고, (2)를 $L = n$에 쓰면 $e_p = 0$이다. 따라서 $e_p \ge 1$인 소수 $p$는 $p \le n$을 만족하고, 곱에서 소수의 지수의 (4)의 (ii)를 자연수 $n!$과 $x = n$에 쓰면 $\ln n! = \sum_{p \le n} e_p \ln p$이다.
:::

## 예시와 반례

:::example[10! 의 소인수분해]
$n = 10$에서 $p = 2$이면 $2^4 = 16 > 10$이므로 $L = 3$에서 자를 수 있고, 지수는 $\lfloor 10/2 \rfloor + \lfloor 10/4 \rfloor + \lfloor 10/8 \rfloor = 5 + 2 + 1 = 8$입니다. $p = 3$이면 $3 + 1 = 4$, $p = 5$이면 $2$, $p = 7$이면 $1$입니다. 실제로
$$
\begin{aligned}
10! &= 3628800 \\
&= 2^8 \cdot 3^4 \cdot 5^2 \cdot 7
\end{aligned}
$$
이고($256 \cdot 81 = 20736$, $20736 \cdot 175 = 3628800$), (4)에 의해 $\ln 10! = 8 \ln 2 + 4 \ln 3 + 2 \ln 5 + \ln 7$입니다. (3)의 어림은 $p = 2$에서 $4 < 5 \le 8 < 10$, $p = 3$에서 $\tfrac{7}{3} < 3 \le 4 < 5$입니다.
:::

:::example[100! 에서 5 의 지수]
$5^3 = 125 > 100$이므로 $L = 2$에서 잘라 $\lfloor 100/5 \rfloor + \lfloor 100/25 \rfloor = 20 + 4 = 24$입니다. $2$의 지수는 $50 + 25 + 12 + 6 + 3 + 1 = 97$로 $24$보다 크므로, $100!$을 나누는 $10$의 거듭제곱 가운데 가장 큰 것은 $10^{24}$입니다. 곧 $100!$을 십진법으로 쓰면 끝에 $0$이 $24$개 있습니다.
:::

:::counterexample[합을 너무 일찍 자르면]
(2)의 조건 $n < p^{L+1}$을 빼면 등식이 깨집니다. $n = 8$, $p = 2$, $L = 2$이면 $8 < 2^3$이 아니고, $\lfloor 8/2 \rfloor + \lfloor 8/4 \rfloor = 6$인데 $8! = 40320 = 2^7 \cdot 315$에서 $2$의 지수는 $7$입니다. 빠진 항 $\lfloor 8/8 \rfloor = 1$은 $8 = 2^3$ 자신이 $2^3$의 배수라서 생깁니다.
:::

## 확인 질문

:::check[$n < p$이면 $n!$에서 $p$의 지수는?]
(4)의 첫 문장에 의해 $0$입니다. $1, 2, \dots, n$이 모두 $p$보다 작아 $p$의 배수가 없기 때문이고, (2)의 합의 항이 모두 $0$입니다. 예를 들어 $4! = 24$는 $5$로 나누어떨어지지 않습니다.
:::

:::check[$16!$에서 $2$의 지수는 (3)의 위 어림 $n/(p-1)$과 얼마나 차이 나는가?]
$8 + 4 + 2 + 1 = 15$이고 $16/(2 - 1) = 16$이므로 차이는 $1$입니다. $n = 2^k$이면 $2$의 지수가 $2^{k-1} + \cdots + 2 + 1 = 2^k - 1$이어서 위 어림보다 꼭 $1$ 작습니다.
:::
