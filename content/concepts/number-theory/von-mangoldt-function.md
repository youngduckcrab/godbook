---
title: 폰 망골트 함수
title_en: The von Mangoldt Function
aliases: [망골트 함수, Λ, 소수의 거듭제곱의 로그, von Mangoldt function, c_p(x)]
kind: definition
field: number-theory
msc: ["11A25", "11N05"]
level: undergrad
summary: 자연수 n 이 소수 p 의 1 이상인 거듭제곱이면 Λ(n) = ln p, 그렇지 않으면 Λ(n) = 0 으로 정한 산술함수이다. n 의 양의 약수에 걸친 Λ 의 합은 ln n 이고, 뫼비우스 반전으로 Λ 를 뫼비우스 함수와 로그로 쓸 수 있다. x 이하인 p 의 거듭제곱의 지수의 최댓값 c_p(x) 를 정하고, x 이하인 자연수에 걸친 Λ 의 합을 소수마다 묶는 식을 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, mathematical-induction, prime-number, divisibility, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-function-space, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, square-root-exists, power-of-a-real-number, squarefree-number, prime-power-divisors, sum-of-two-squares-theorem, exponent-of-a-prime-is-additive, prime-counting, arithmetic-function, divisor-pairs, dirichlet-convolution, mobius-function, mobius-inversion]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 例子 4 mobius.md:146–154, 附：Λ(n) 表达式的证明 mobius.md:156–175, 例题 'Luogu P5221 Product' 의 解答一 mobius.md:767–783
    checked: original
    note: "출처는 log n = Σ_{d|n} Λ(d) 를 만족하는 수론 함수 Λ 를 로그의 뫼비우스 반전이라 하고 von Mangoldt 함수라 부르며, Λ(n) = Σ_{d|n} μ(n/d) log d 가 n = p^e(p 는 소수, e ≥ 1)이면 log p, 그 밖에는 0 이라고 적는다(mobius.md:146–154). 그 표현의 증명은 n = p^e, n = 1, 소인수가 둘 이상인 경우로 나누어 μ 의 성질로 계산한다(mobius.md:156–175). 이 항목은 거꾸로 값으로 Λ 를 정의하고 (2)의 Σ_{d|n} Λ(d) = ln n 을 약수를 소수마다 묶어 증명한 뒤, 뫼비우스 반전으로 (3)을 얻는다. 출처의 例题 'Luogu P5221 Product' 의 解答一은 F(n) = ∏_{d|n} (n/d)^{μ(d)} 가 n = p^e 이면 p, 그 밖에는 1 이라고 적고, von Mangoldt 함수가 그 자연로그라고 적는다(mobius.md:767–783). 이것은 이 항목의 정의를 지수함수로 옮긴 꼴이다."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 psi_eq_sum_mul_log_prime (Chebyshev.lean:269–291)
    checked: original
    note: "출처의 psi_eq_sum_mul_log_prime 은 ψ n = Σ_{p ≤ n} (p.log n) · log p 를 증명하며, 1 부터 n 까지의 Λ 의 합을 소수 p 와 지수 1 ≤ k ≤ p.log n 의 거듭제곱 p^k 위의 합으로 다시 묶는다(269–291). 묶을 때 증명은 1 ≤ k ≤ p.log n 이면 p^k ≤ n 이고(pow_le_of_le_log, 275) p^k ≤ n 이면 k ≤ p.log n 이라는 것(le_log_of_pow_le, 282)을 쓴다. 따라서 p.log n 은 p^k ≤ n 인 가장 큰 k 이고, 이 항목의 c_p(n) 과 같은 수이다. 이 항목의 (5)가 그 묶기를 실수 x 와 일반 항 g 로 진술한 것이다."
  - ref: stein-elementary-number-theory
    loc: 6.3절 'Integer Factorization Using Elliptic Curves', 6.3.1소절 'Pollard’s (p − 1)-Method' 의 Algorithm 6.3.2 'Least Common Multiple of First B Integers' 와 그 증명, p. 129, SAGE Example 6.3.3, p. 130
    checked: original
    note: "출처는 1 부터 B 까지의 최소공배수를 B 이하인 소수 p 마다 p^{⌊log_p B⌋} 를 곱해 구하고, 그 까닭으로 p^r 이 p^r ≤ B 인 가장 큰 거듭제곱이며 p^r ≤ B < p^{r+1} 이므로 r = ⌊log_p B⌋ 라고 적는다. 이 r 이 이 항목의 (4)의 c_p(B) 와 같은 수이고, 출처의 'p^r ≤ B < p^{r+1}' 이 (4)의 (i)이다. 예시 'x = 30 에서 c_p(x)'는 출처의 SAGE Example 6.3.3 이 B = 100 에서 소수 p 마다 p^{⌊log_p B⌋} 를 곱하는 계산(p. 130)과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. ψ(16) = ln 720720, Σ_{p≤13} 1/p 재계산, Villarino 의 Λ·Mangoldt 검색 재확인."
added: 2026-12-15
---

:::statement
소수와 양의 약수는 [[prime-number|소수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $p^k$($p^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이며, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. 산술함수와 $\mathbf{1}$은 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, 약수 위의 합 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $\ast$는 [[dirichlet-convolution|디리클레 곱]]의 것이고, $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이다. $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. (K7)에 의해 정수는 실수이다.

**소수의 거듭제곱.** 자연수 $n$이 어떤 소수 $p$와 자연수 $k$에 대하여 $n = p^k$이면 $n$을 **소수의 거듭제곱**이라 한다. 이때 그런 쌍 $(p, k)$는 하나뿐이다(아래 증명). $1 = p^0$은 소수의 거듭제곱이 아니다.

**정의.** 자연수 $n$에 대하여, 소수 $p$와 자연수 $k$로 $n = p^k$이면 $\Lambda(n) = \ln p$로 두고, $n$이 소수의 거듭제곱이 아니면 $\Lambda(n) = 0$으로 둔다. 이렇게 값으로 정한 산술함수 $\Lambda$를 **폰 망골트 함수**(von Mangoldt function)라 한다. 자연수 $n$에서 값이 $\ln n$인 산술함수도 $\ln$으로 쓴다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $p$는 소수이다.

1. (값)
   - (i) $\Lambda(1) = 0$이고, 자연수 $k$에 대하여 $\Lambda(p^k) = \ln p$이다. 특히 $\Lambda(p) = \ln p$이다.
   - (ii) $0 \le \Lambda(n) \le \ln n$이다. $\Lambda(n) > 0$인 것은 정확히 $n$이 소수의 거듭제곱일 때이다.
   - (iii) $n = p^k$($k$는 자연수)이면 $n$을 나누는 소수는 $p$뿐이다. 따라서 서로 다른 두 소수로 나누어떨어지는 $n$에서 $\Lambda(n) = 0$이다.
2. (약수 위의 합)
   $$
   \sum_{d \mid n} \Lambda(d) = \ln n
   $$
   이다. 곧 $\Lambda \ast \mathbf{1} = \ln$이다.
3. (뫼비우스 함수로 쓰기)
   $$
   \begin{aligned}
   \Lambda(n) &= \sum_{d \mid n} \mu(d) \ln (n/d) \\
   &= -\sum_{d \mid n} \mu(d) \ln d
   \end{aligned}
   $$
   이다. 곧 $\Lambda = \mu \ast \ln$이다.
4. (거듭제곱의 지수의 최댓값) $x$를 $x \ge 1$인 실수라 하자. $0$ 이상인 정수 $c$로서
   $$
   \{k \in \mathbb{N} : p^k \le x\} = \{1, \dots, c\}
   $$
   인 것이 정확히 하나 있다($c = 0$이면 오른쪽은 공집합이다). 이 $c$를 $c_p(x)$로 쓴다. $c = c_p(x)$에 대하여 다음이 성립한다.
   - (i) $p^c \le x < p^{c+1}$이고, $c \ln p \le \ln x$이다. 거꾸로 $0$ 이상인 정수 $c'$이 $p^{c'} \le x < p^{c'+1}$을 만족하면 $c' = c$이다.
   - (ii) $c \ge 1$인 것은 정확히 $p \le x$일 때이고, $c \ge 2$인 것은 정확히 $p^2 \le x$일 때, 곧 $p \le \sqrt{x}$일 때이다. 따라서 $\sqrt{x} < p \le x$이면 $c_p(x) = 1$이다.
   - (iii) $c_p(x) = c_p(\lfloor x \rfloor)$이다.
5. (소수마다 묶기) $x$가 $x \ge 1$인 실수이고, $1 \le n \le \lfloor x \rfloor$인 정수 $n$마다 실수 $g(n)$이 정해져 있으면
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} \Lambda(n)\, g(n) \\
   &\quad = \sum_{p \le x} \ln p \sum_{k=1}^{c_p(x)} g(p^k)
   \end{aligned}
   $$
   이다. 오른쪽은 소수 $p$에서 정해진 항 $\ln p \sum_{k=1}^{c_p(x)} g(p^k)$의 합이다.
:::

:::english
Primes and positive divisors are as in the entry on prime numbers; for an integer $k \ge 0$ the power $p^k$ ($p^0 = 1$) is as in the entry on prime powers and their divisors, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem. Arithmetic functions and $\mathbf{1}$ are as in the entry on arithmetic and multiplicative functions, the sum over divisors $\sum_{d \mid n}$ is as in the entry on pairs of divisors, the Dirichlet convolution $\ast$ is as in its entry, and $\mu$ is the Möbius function. $\operatorname{Pr}(x)$ and the sum over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$; $\ln$ is the natural logarithm and $\lfloor x \rfloor$ the floor. By (K7) integers are real numbers.

**Prime powers.** A natural number $n$ is a **prime power** if $n = p^k$ for some prime $p$ and some natural number $k$. Such a pair $(p, k)$ is then unique (see the proof). $1 = p^0$ is not a prime power.

**Definition.** For a natural number $n$, let $\Lambda(n) = \ln p$ if $n = p^k$ with $p$ prime and $k$ a natural number, and $\Lambda(n) = 0$ if $n$ is not a prime power. The arithmetic function $\Lambda$ defined by these values is the **von Mangoldt function**. The arithmetic function whose value at a natural number $n$ is $\ln n$ is also written $\ln$.

The following hold, where $n$ is a natural number and $p$ is a prime.

1. (Values)
   - (i) $\Lambda(1) = 0$, and $\Lambda(p^k) = \ln p$ for every natural number $k$. In particular $\Lambda(p) = \ln p$.
   - (ii) $0 \le \Lambda(n) \le \ln n$. $\Lambda(n) > 0$ exactly when $n$ is a prime power.
   - (iii) If $n = p^k$ with $k$ a natural number, then $p$ is the only prime dividing $n$. Hence $\Lambda(n) = 0$ whenever $n$ is divisible by two different primes.
2. (Sum over divisors)
   $$
   \sum_{d \mid n} \Lambda(d) = \ln n,
   $$
   that is, $\Lambda \ast \mathbf{1} = \ln$.
3. (In terms of the Möbius function)
   $$
   \begin{aligned}
   \Lambda(n) &= \sum_{d \mid n} \mu(d) \ln (n/d) \\
   &= -\sum_{d \mid n} \mu(d) \ln d,
   \end{aligned}
   $$
   that is, $\Lambda = \mu \ast \ln$.
4. (Largest exponent of a power) Let $x$ be a real number with $x \ge 1$. There is exactly one integer $c \ge 0$ with
   $$
   \{k \in \mathbb{N} : p^k \le x\} = \{1, \dots, c\}
   $$
   (for $c = 0$ the right side is empty). This $c$ is written $c_p(x)$. For $c = c_p(x)$:
   - (i) $p^c \le x < p^{c+1}$ and $c \ln p \le \ln x$. Conversely, if an integer $c' \ge 0$ satisfies $p^{c'} \le x < p^{c'+1}$, then $c' = c$.
   - (ii) $c \ge 1$ exactly when $p \le x$, and $c \ge 2$ exactly when $p^2 \le x$, i.e. when $p \le \sqrt{x}$. Hence $c_p(x) = 1$ if $\sqrt{x} < p \le x$.
   - (iii) $c_p(x) = c_p(\lfloor x \rfloor)$.
5. (Grouping by primes) If $x \ge 1$ is real and a real number $g(n)$ is given for each integer $1 \le n \le \lfloor x \rfloor$, then
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} \Lambda(n)\, g(n) \\
   &\quad = \sum_{p \le x} \ln p \sum_{k=1}^{c_p(x)} g(p^k).
   \end{aligned}
   $$
   The right side is the sum of the terms $\ln p \sum_{k=1}^{c_p(x)} g(p^k)$ over primes $p$.
:::

## 직관

$\Lambda$는 자연수를 소수의 거듭제곱인지 아닌지로만 보는 함수입니다. 소수의 거듭제곱 $p^k$에는 그 밑의 로그 $\ln p$를 주고 나머지에는 $0$을 줍니다. 이렇게 정하는 까닭이 (2)입니다. $n$에서 $p$의 지수가 $e$이면 $n$의 약수 가운데 $p$의 거듭제곱은 $p, p^2, \dots, p^e$의 $e$개이고, 그 각각이 $\ln p$를 하나씩 보태므로 모두 $e \ln p$가 됩니다. 이것을 소수마다 더하면 $\ln n$입니다. 곧 $\Lambda$는 "$\ln n$을 약수 위에서 나누어 가진 몫"이고, 뫼비우스 반전으로 그 몫을 되찾은 것이 (3)입니다.

(4)의 $c_p(x)$는 $x$ 이하인 $p$의 거듭제곱 $p, p^2, \dots$가 몇 개인지를 셉니다. $x$ 이하인 자연수 위에서 $\Lambda$를 더하면 소수 $p$마다 이 $c_p(x)$개의 항이 $\ln p$를 하나씩 내고, 소수의 거듭제곱이 아닌 수는 아무것도 내지 않습니다. (5)는 이 묶음을 각 항에 무게 $g(n)$을 붙여 적은 것입니다. $g(n) = 1$이면 다음 항목의 체비쇼프 함수 $\psi$가 되고, $g(n) = \lfloor x/n \rfloor$이면 르장드르 공식과 이어집니다.

## 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 소수 $p$는 $2$ 이상이므로 [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 < \ln p$이다. 정수의 거듭제곱 $p^k$는 [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 실수의 거듭제곱 $p^k$와 같은 수이다.

**거듭제곱의 쌍의 유일성.** $p$, $q$가 소수이고 $k$, $j$가 자연수이며 $p^k = q^j$라 하자. [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (2)의 (i)에 의해 $p^k$에서 $p$의 지수는 $k \ge 1$이고, $q \ne p$이면 $q^j$에서 $p$의 지수는 $0$이다. 같은 수의 지수는 같으므로 $q = p$이다. 그러면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $k = j$이다. 따라서 $\Lambda(n)$은 하나로 정해지고, [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 $\Lambda$는 자연수 전체에서 실수로 가는 함수, 곧 산술함수이다. $\ln$도 같은 까닭으로 산술함수이다. 또 소수의 거듭제곱의 거듭제곱과 그 약수의 (2)에 의해 $p^k \ge p \ge 2$이므로 $1$은 소수의 거듭제곱이 아니다.

**(1)** (i) 바로 위의 것과 정의이다. (ii) $n = p^k$이면 $p \le p^k = n$이므로 자연로그의 (3)에 의해 $0 < \ln p = \Lambda(n) \le \ln n$이다. 그렇지 않으면 $\Lambda(n) = 0$이고, $1 \le n$이므로 자연로그의 (1)과 (3)에 의해 $0 \le \ln n$이다. 둘째 문장은 이 두 경우에서 나온다. (iii) 소수 $q$가 $p^k$를 나누면 소수의 거듭제곱과 그 약수의 (3)에 의해 $q = p^j$($0 \le j \le k$)이고, $q$는 소수이므로 그 항목의 (6)에 의해 $j = 1$, 곧 $q = p$이다. 서로 다른 두 소수로 나누어떨어지는 $n$은 따라서 소수의 거듭제곱이 아니다.

**묶기의 보조 사실.** $M$이 자연수이고 $E$가 $M$ 이하인 자연수들의 집합(따라서 유한집합)이며 $t : E \to \mathbb{R}$가 함수라 하자. 소수 $p$마다 $K_p = \{k \in \mathbb{N} : p^k \in E\}$로 두면
$$
\sum_{d \in E} \Lambda(d)\, t(d) = \sum_{p \le M} \ln p \sum_{k \in K_p} t(p^k)
$$
이다. 여기서 $K_p$는 유한집합이다($k \in K_p$이면 아래의 $k < p^k \le M$에 의해 $K_p \subseteq \{1, \dots, M\}$).

먼저 자연수 $k$에서 $k < p^k$임을 $k$에 대한 귀납으로 보인다. $1 < 2 \le p = p^1$이다. $k < p^k$이면 $k + 1 \le p^k$이고 $p^k \ge 1$이므로 $p^{k+1} = p \cdot p^k \ge 2p^k = p^k + p^k \ge (k + 1) + 1 > k + 1$이다.

$E$의 원소 가운데 소수의 거듭제곱인 것 전체를 $E'$이라 하자. $E - E'$의 원소에서 $\Lambda = 0$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)와 (4)의 (iv)에 의해 왼쪽은 $\sum_{d \in E'} \Lambda(d)\, t(d)$이다. $d = p^k \in E'$에 $p$를 대응시키는 함수 $\varphi : E' \to \operatorname{Pr}(M)$을 생각하자. 위의 유일성에 의해 이 함수는 잘 정해지고, $p \le p^k = d \le M$이므로 값은 $\operatorname{Pr}(M)$에 있다. 소수 $p \le M$의 섬유 $\varphi^{-1}(\{p\})$는 $\{p^k : k \in K_p\}$이고, $k$에 $p^k$를 대응시키는 함수 $K_p \to \varphi^{-1}(\{p\})$는 전사이며 소수의 거듭제곱과 그 약수의 (2)에 의해 단사이다. 섬유 위에서 $\Lambda(p^k)\, t(p^k) = \ln p \cdot t(p^k)$이므로, 유한집합 위의 합의 (6), (3), (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{d \in E'} \Lambda(d)\, t(d) \\
&\quad = \sum_{p \in \operatorname{Pr}(M)} \sum_{k \in K_p} \ln p \cdot t(p^k) \\
&\quad = \sum_{p \le M} \ln p \sum_{k \in K_p} t(p^k)
\end{aligned}
$$
이다.

**(2)** $n$의 양의 약수의 집합 $\operatorname{Div}(n)$은 $n$ 이하인 자연수들의 집합이므로 보조 사실을 $E = \operatorname{Div}(n)$, $M = n$, $t = 1$에 쓴다. $n$에서 $p$의 지수를 $e_p$라 하면, 소수의 거듭제곱과 그 약수의 (5)에 의해 자연수 $k$가 $p^k \mid n$인 것은 정확히 $k \le e_p$일 때이므로 $K_p = \{1, \dots, e_p\}$이고, 유한집합 위의 합의 (4)의 (iv)에 의해 $\sum_{k \in K_p} 1 = e_p$이다. 따라서
$$
\sum_{d \mid n} \Lambda(d) = \sum_{p \le n} e_p \ln p = \ln n
$$
이고, 마지막 등호는 곱에서 소수의 지수의 (4)의 (i)이다. [[dirichlet-convolution|디리클레 곱]]의 (1)의 (iii)에 의해 왼쪽은 $(\Lambda \ast \mathbf{1})(n)$이므로 $\Lambda \ast \mathbf{1} = \ln$이다.

**(3)** (2)와 [[mobius-inversion|뫼비우스 반전]]의 (2)에 의해 $\Lambda = \mu \ast \ln$이고 $\Lambda(n) = \sum_{d \mid n} \mu(d) \ln (n/d)$이다. $d \mid n$이면 $n/d$는 자연수이고 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln(n/d) = \ln n - \ln d$이다. 유한집합 위의 합의 (4)의 (i)과 [[mobius-function|뫼비우스 함수]]의 (1)에 의해
$$
\begin{aligned}
\Lambda(n) &= \ln n \sum_{d \mid n} \mu(d) - \sum_{d \mid n} \mu(d) \ln d
\end{aligned}
$$
이고, 첫째 항은 $n = 1$이면 $\ln 1 \cdot 1 = 0$, $n \ge 2$이면 $\ln n \cdot 0 = 0$이다.

**(4)** $S = \{m \in \mathbb{N} : x < p^m\}$으로 두자. $m = \lfloor x \rfloor + 1$은 자연수이고 [[floor-function|바닥 함수]]의 (1)과 위의 $m < p^m$에 의해 $x < m < p^m$이므로 $S$는 공집합이 아니다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $S$의 가장 작은 원소 $m_0$이 있고, $c = m_0 - 1$은 $0$ 이상인 정수이다. 자연수 $k$에 대하여, $k \le c$이면 $k < m_0$이므로 $k \notin S$, 곧 $p^k \le x$이고, $k \ge c + 1 = m_0$이면 소수의 거듭제곱과 그 약수의 (2)에 의해 $p^k \ge p^{m_0} > x$이다. 따라서 $\{k \in \mathbb{N} : p^k \le x\} = \{1, \dots, c\}$이다. 이런 $c$가 둘이면 두 집합이 같으므로([[number-of-elements-is-unique|원소의 개수의 유일성]]) 둘은 같다.

(i) $x < p^{m_0} = p^{c+1}$이다. $c \ge 1$이면 $c$가 집합에 있으므로 $p^c \le x$이고, $c = 0$이면 $p^0 = 1 \le x$이다. $p^c \le x$에서 자연로그의 (3)과 로그의 성질의 (3)에 의해 $c \ln p = \ln p^c \le \ln x$이다. $c'$이 $p^{c'} \le x < p^{c'+1}$을 만족하면, 자연수 $k$에서 $k \le c'$이면 $p^k \le p^{c'} \le x$이고 $k \ge c' + 1$이면 $p^k \ge p^{c'+1} > x$이므로 집합이 $\{1, \dots, c'\}$이 되어 $c' = c$이다.

(ii) $c \ge 1$인 것은 $1$이 집합에 있는 것, 곧 $p \le x$인 것이고, $c \ge 2$인 것은 $2$가 집합에 있는 것, 곧 $p^2 \le x$인 것이다(집합이 $\{1, \dots, c\}$이므로 $2$가 있으면 $c \ge 2$이다). [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $p^2 \le x$인 것은 정확히 $p = \sqrt{p^2} \le \sqrt{x}$일 때이다. $\sqrt{x} < p \le x$이면 $c \ge 1$이고 $c \ge 2$가 아니므로 $c = 1$이다.

(iii) 정수 $p^k$에 대하여 바닥 함수의 (1)의 (i)에 의해 $p^k \le x$인 것은 정확히 $p^k \le \lfloor x \rfloor$일 때이다. $\lfloor x \rfloor \ge 1$이므로 두 집합이 같고 $c_p(x) = c_p(\lfloor x \rfloor)$이다.

**(5)** $N = \lfloor x \rfloor$은 자연수이다. 보조 사실을 $E = \{1, \dots, N\}$, $M = N$, $t = g$에 쓴다. 자연수 $k$에서 $p^k \in E$인 것은 $p^k \le N$인 것, 곧 (4)의 (iii)의 증명에 의해 $p^k \le x$인 것이므로 $K_p = \{1, \dots, c_p(x)\}$이다. 유한집합 위의 합의 (2)의 (i)에 의해 $\sum_{d \in E}$와 $\sum_{k \in K_p}$는 각각 $\sum_{n=1}^{N}$, $\sum_{k=1}^{c_p(x)}$와 같고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (iii)에 의해 $\sum_{p \le N} = \sum_{p \le x}$이다.
:::

## 예시와 반례

:::example[n = 12 에서 약수 위의 합]
$12$의 양의 약수는 $1, 2, 3, 4, 6, 12$이고, 이 가운데 소수의 거듭제곱은 $2, 3, 4$입니다. $6$과 $12$는 $2$와 $3$으로 나누어떨어지므로 (1)의 (iii)에 의해 $\Lambda$의 값이 $0$입니다. 따라서
$$
\sum_{d \mid 12} \Lambda(d) = \ln 2 + \ln 3 + \ln 2 = \ln 12
$$
이고, 이것이 $12 = 2^2 \cdot 3$에서 $2$의 지수 $2$와 $3$의 지수 $1$이 주는 $2 \ln 2 + \ln 3$입니다.
:::

:::example[x = 30 에서 c_p(x)]
$2^4 = 16 \le 30 < 32 = 2^5$이므로 $c_2(30) = 4$이고, $3^3 = 27 \le 30 < 81$이므로 $c_3(30) = 3$이며, $5^2 = 25 \le 30 < 125$이므로 $c_5(30) = 2$입니다. $\sqrt{30} < 6$이므로 $7 \le p \le 30$인 소수 $p$에서는 (4)의 (ii)에 의해 $c_p(30) = 1$이고, $p > 30$이면 $c_p(30) = 0$입니다.
:::

:::counterexample[(4)에서 x ≥ 1 을 빼면]
$0 < x < 1$이면 $p^k \le x$인 자연수 $k$가 없으므로 집합은 공집합이고 $c = 0$으로 둘 수는 있지만, $p^0 = 1 \le x$가 거짓이 되어 (4)의 (i)의 $p^c \le x$가 성립하지 않습니다. 예를 들어 $x = 1/2$이면 $p^0 = 1 > 1/2$입니다. 또 $\ln x < 0 = c \ln p$이어서 $c \ln p \le \ln x$도 거짓입니다.
:::

## 확인 질문

:::check[$\Lambda(1024)$와 $\Lambda(1000)$은?]
$1024 = 2^{10}$이므로 $\Lambda(1024) = \ln 2$입니다. $1000 = 2^3 \cdot 5^3$은 $2$와 $5$로 나누어떨어지므로 $\Lambda(1000) = 0$입니다.
:::

:::check[(5)에서 $g(n) = 1$이면 오른쪽은 무엇이 되는가?]
$\sum_{k=1}^{c_p(x)} 1 = c_p(x)$이므로 오른쪽은 $\sum_{p \le x} c_p(x) \ln p$입니다. 왼쪽은 $x$ 이하인 자연수에 걸친 $\Lambda$의 합이고, 다음 항목은 이것을 체비쇼프 함수 $\psi(x)$로 정의합니다.
:::
