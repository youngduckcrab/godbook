---
title: 제타 함수의 오일러 곱
title_en: Euler Product for the Zeta Function
aliases: [오일러 곱 공식, 리만 제타 함수의 오일러 곱, Euler product formula]
kind: theorem
field: number-theory
msc: ["11M06", "11A41"]
level: undergrad
summary: "N 이하인 소수 p 에 걸쳐 1 에서 p 의 -s 제곱을 뺀 것을 곱하면, 실수부가 1 보다 큰 s 에서 그 역수가 N 이 커질 때 제타 함수의 값으로 수렴한다. 제타 함수에 유한 곱을 곱한 것이 소인수가 모두 N 보다 큰 수만 남긴 급수라는 것으로 증명하고, 1 과의 차이를 급수의 꼬리로 누른다."
requires: [prime-number, divisibility, divisibility-is-transitive, squarefree-number, euclids-lemma, recursion-theorem, arithmetic-function, dirichlet-convolution, divisor-pairs, sum-over-a-finite-set, dirichlet-series, product-of-dirichlet-series, riemann-zeta-function, zeta-times-mobius-series, complex-number, complex-field, modulus-of-complex-number, complex-power-of-a-positive-real, real-power, complex-finite-sum, complex-series, absolute-convergence-of-complex-series, sum-of-a-series, convergence-of-complex-sequences, limit-laws-for-complex-sequences, euler-product-inequality, natural-logarithm, limits-of-exponential-logarithm-and-powers, set-of-primes-is-infinite, infinitely-many-primes]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "3절 Theorem 3.2 와 그 증명, p.6; Remark 3.4, p.6; Remark 3.5, 3.6, 3.8, p.7; Remark 5.6, p.11"
    checked: original
    note: "출처 Theorem 3.2 는 Re s > 1 에서 ζ(s) = ∏_p(1 − p^{−s})^{−1} 이고 수렴이 국소적으로 고르다는 것까지 진술한다. 무한 곱을 N 이하인 소수에 걸친 부분곱의 극한으로 읽는다는 것은 Remark 3.4 이고 (3)의 (ii)가 그 꼴이다. 출처의 증명은 인수마다 등비급수로 펼쳐 곱하고, 남는 항을 Σ_{n>N} 로 누른다. 이 항목은 등비급수를 펼치지 않고 ζ(s) 에 인수를 하나씩 곱한다. Remark 3.6 의 식 (3.7) ζ(s)∏_p(1 − p^{−s}) = 1 이 (2)에서 나오는 것과 같은 식이다. 반례 's = 1 에서의 부분곱'은 인수가 모두 0 이 아니어도 극한이 0 일 수 있다는 Remark 3.5 와 같은 발상이고(출처의 예는 인수가 모두 1/2 인 곱이다), 예시 '소수가 무한히 많다는 것의 다른 증명'은 Remark 3.8 과 같은 발상이다. Remark 5.6 은 오일러 곱의 로그에서 소수의 역수의 합이 발산한다는 것을 끌어내고, 역사와 맥락 절이 말하는 오일러의 결론이 이것이다."
  - ref: hol-light-prime-number-theorem
    loc: "오일러 곱 부분의 머리 주석과 SERIES_DIVISORS_LEMMA, EULER_PRODUCT_LEMMA, EULER_PRODUCT_MULTIPLY, EULER_PRODUCT, pnt.ml:382–578"
    checked: original
    note: "머리 주석은 'Nice proof from Ahlfors' book avoiding any messing round with the geometric series.' 이다. EULER_PRODUCT_LEMMA 는 소수의 유한집합 ps 에 대하여 ∏_{p∈ps}(1 − p^{−s})·ζ(s) 가 ps 의 원소로 나누어떨어지지 않는 n 에 걸친 n^{−s} 의 급수의 합이라는 것을 집합에 대한 귀납으로 보인다. (1)과 그 증명이 이 길을 따른다. 출처는 p 의 배수에 걸친 부분 급수를 빼는 보조정리로 한 걸음을 하고, 이 항목은 디리클레 급수의 곱으로 한다. (2)와 (3)의 (ii)는 EULER_PRODUCT_MULTIPLY 와 EULER_PRODUCT 에 해당한다."
  - ref: mathlib4-zeta
    loc: "riemannZeta_eulerProduct 와 파일 머리의 설명, DirichletLSeries.lean:11–25, 98–104"
    checked: original
    note: "출처는 1 < Re s 에서 n 보다 작은 소수 p 에 걸친 (1 − p^{−s})^{−1} 의 유한 곱이 n 이 커질 때 ζ(s) 로 수렴한다고 진술한다. (3)의 (ii)는 N 이하인 소수에 걸친 같은 진술이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.1절, Theorem 3.2 뒤의 오일러 곱 공식과 로그를 취하는 문단, pp.13–14"
    checked: original
    note: "역사 절의 근거이다. 출처는 실수 s > 1 에서 이 등식을 오일러 곱 공식이라 부르고, 등비급수로 펼친 뒤 소인수분해의 유일성으로 항 n^{−s} 이 정확히 한 번 나온다는 증명의 줄거리를 적는다. 이어서 곱에 로그를 취해 소수의 역수의 합이 발산한다는 오일러의 정리를 끌어내는 줄거리를 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
소수는 [[prime-number|소수]], 소인수는 [[squarefree-number|제곱 인수가 없는 수]], 산술함수는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이다. 디리클레 급수는 [[dirichlet-series|디리클레 급수]], 제타 함수 $\zeta$는 [[riemann-zeta-function|리만 제타 함수]], 자연수 $n$과 복소수 $s$에 대한 $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수열의 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이다.

**부분곱.** $s$를 복소수라 하자. [[recursion-theorem|재귀 정리]]에 의해, $P_1(s) = 1$이고 모든 자연수 $N$에서
$$
\begin{aligned}
&N + 1\text{이 소수이면} \\
&\quad P_{N+1}(s) = P_N(s)\bigl(1 - (N + 1)^{-s}\bigr), \\
&\text{아니면} \\
&\quad P_{N+1}(s) = P_N(s)
\end{aligned}
$$
인 복소수열 $(P_N(s))$가 정확히 하나 있다. $P_N(s)$를 $\prod_{p \le N} (1 - p^{-s})$으로도 쓰고 **$N$ 이하인 소수 $p$에 걸친 $1 - p^{-s}$의 곱**이라 한다. 자연수 $N$에 대하여 산술함수 $a_N$을, $n$의 소인수가 모두 $N$보다 크면 $a_N(n) = 1$, 아니면 $a_N(n) = 0$으로 정한다. $n = 1$은 소인수가 없으므로 $a_N(1) = 1$이다.

다음이 성립한다. 아래에서 $N$은 자연수이고 $s$는 복소수이다.

1. (인수를 곱하면 남는 항) $1 < \operatorname{Re} s$이면 $a_N$의 디리클레 급수는 $s$에서 절대수렴하고
   $$
   \zeta(s)\,P_N(s) = \sum_{n=1}^{\infty} a_N(n)\,n^{-s}
   $$
   이다.
2. ($1$과의 차이) $1 < \operatorname{Re} s$이면
   $$
   |\zeta(s)\,P_N(s) - 1| \le \sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s}
   $$
   이다.
3. (**오일러 곱**)
   - (i) $0 < \operatorname{Re} s$이면 $P_N(s) \ne 0$이다.
   - (ii) $1 < \operatorname{Re} s$이면
     $$
     \begin{aligned}
     &\zeta(s) = \lim_{N \to \infty} \frac{1}{P_N(s)} \\
     &\; = \lim_{N \to \infty} \Bigl( \prod_{p \le N} (1 - p^{-s}) \Bigr)^{-1}
     \end{aligned}
     $$
     이다. 또 $(P_N(s))$는 $1/\zeta(s)$로 수렴한다.
4. ($s = 1$에서의 부분곱) $P_N(1)$은 [[euler-product-inequality|오일러 곱의 부등식]]의 실수 $\prod_{p \le N} \bigl(1 - \frac{1}{p}\bigr)$을 복소수로 읽은 것이다.
:::

:::english
Primes, prime factors and arithmetic functions are those of the entries on prime numbers, squarefree numbers and arithmetic functions. Dirichlet series and the zeta function $\zeta$ are those of their own entries, and $n^{-s}$ for a natural number $n$ and a complex number $s$ is that of the entry on complex powers of a positive real number. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, and limits of complex sequences are those of the entries on complex numbers and on convergence of complex sequences.

**Partial products.** Let $s$ be a complex number. By the recursion theorem there is exactly one complex sequence $(P_N(s))$ with $P_1(s) = 1$ and, for every natural number $N$,
$$
\begin{aligned}
&\text{if } N + 1 \text{ is prime:} \\
&\quad P_{N+1}(s) = P_N(s)\bigl(1 - (N + 1)^{-s}\bigr), \\
&\text{otherwise:} \\
&\quad P_{N+1}(s) = P_N(s).
\end{aligned}
$$
$P_N(s)$ is also written $\prod_{p \le N} (1 - p^{-s})$ and called the **product of $1 - p^{-s}$ over the primes $p$ at most $N$**. For a natural number $N$, define the arithmetic function $a_N$ by $a_N(n) = 1$ if every prime factor of $n$ is greater than $N$, and $a_N(n) = 0$ otherwise. Since $1$ has no prime factors, $a_N(1) = 1$.

The following hold. Below, $N$ is a natural number and $s$ is a complex number.

1. (Terms that remain after multiplying by the factors) If $1 < \operatorname{Re} s$, then the Dirichlet series of $a_N$ converges absolutely at $s$ and
   $$
   \zeta(s)\,P_N(s) = \sum_{n=1}^{\infty} a_N(n)\,n^{-s}.
   $$
2. (Distance from $1$) If $1 < \operatorname{Re} s$, then
   $$
   |\zeta(s)\,P_N(s) - 1| \le \sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s}.
   $$
3. (**Euler product**)
   - (i) If $0 < \operatorname{Re} s$, then $P_N(s) \ne 0$.
   - (ii) If $1 < \operatorname{Re} s$, then
     $$
     \begin{aligned}
     &\zeta(s) = \lim_{N \to \infty} \frac{1}{P_N(s)} \\
     &\; = \lim_{N \to \infty} \Bigl( \prod_{p \le N} (1 - p^{-s}) \Bigr)^{-1}.
     \end{aligned}
     $$
     Moreover $(P_N(s))$ converges to $1/\zeta(s)$.
4. (Partial products at $s = 1$) $P_N(1)$ is the real number $\prod_{p \le N} \bigl(1 - \frac{1}{p}\bigr)$ of the entry on the Euler product inequality, read as a complex number.
:::

## 직관

에라토스테네스의 체를 급수에 쓴 것입니다. $\zeta(s) = 1 + 2^{-s} + 3^{-s} + 4^{-s} + \cdots$에 $2^{-s}$을 곱하면 $2^{-s} + 4^{-s} + 6^{-s} + \cdots$, 곧 짝수 번째 항만 모은 급수가 됩니다. 이것을 빼면, 곧 $\zeta(s)$에 $1 - 2^{-s}$을 곱하면 홀수인 $n$의 항만 남습니다. 거기에 $1 - 3^{-s}$을 곱하면 남아 있던 $3$의 배수의 항이 지워집니다. $N$ 이하인 소수에 대해 모두 하고 나면 $N$ 이하인 소수로 나누어떨어지지 않는 $n$의 항만 남습니다.

그런 $n$은 $1$이거나 $N$보다 큽니다. $2 \le n \le N$이면 $n$의 소인수가 $N$ 이하이기 때문입니다. 그래서 남은 합은 $1$에 급수의 꼬리의 일부를 더한 것이고, $N$이 커지면 $1$로 갑니다.

이렇게 하면 $(1 - p^{-s})^{-1}$을 등비급수로 펼쳐 여러 급수를 한꺼번에 곱하지 않아도 되고, 소인수분해의 유일성을 인용하지 않아도 됩니다. 대신 소수 $p$로 한 번 나누어도 $p$가 아닌 소인수는 달라지지 않는다는 것을 유클리드 보조정리로 확인합니다.

## 증명

"급수 (n)"은 [[dirichlet-series|디리클레 급수]]의, "곱 (n)"은 [[product-of-dirichlet-series|디리클레 급수의 곱]]의 번호입니다.

:::idea
$N$에 대한 귀납으로 (1)을 보인다. $p = N + 1$이 소수이면 $1 - p^{-s}$은 $g(1) = 1$, $g(p) = -1$이고 나머지 값이 $0$인 산술함수 $g$의 디리클레 급수의 합이다. $a_N \ast g = a_{N+1}$임을 확인하고 곱의 정리를 쓴다.
:::

:::hint
$p \mid n$일 때 $n$과 $n/p$의 소인수 가운데 $N$ 이하인 것을 비교해 본다.
:::

:::proof
**1의 증명.** $|a_N(n)| \le 1$이므로 급수 (2)를 $A = 1$, $b = 0$으로 쓰면 $1 < c$인 모든 $c$에서 $\sum |a_N(n)|\,n^{-c}$이 수렴하고, $1 < \operatorname{Re} s$에서 $a_N$의 디리클레 급수는 절대수렴한다. 등식을 $N$에 대한 귀납으로 보인다.

$N = 1$이면 모든 소수는 $1$보다 크므로 $a_1 = \mathbf{1}$이고 $P_1(s) = 1$이다. 등식은 $\zeta(s)$의 정의이다.

$N$에서 등식이 성립한다고 하자. $N + 1$이 소수가 아니면, 소인수는 소수이므로 "모두 $N$보다 크다"와 "모두 $N + 1$보다 크다"가 같은 말이다. 따라서 $a_{N+1} = a_N$이고 $P_{N+1}(s) = P_N(s)$이어서 $N + 1$에서 성립한다.

$p = N + 1$이 소수라 하자. $g(1) = 1$, $g(p) = -1$이고 $1$과 $p$가 아닌 $n$에서 $g(n) = 0$인 산술함수 $g$를 생각한다. 급수 (5)를 $K = p$로 쓰면 모든 실수 $c$에서 $\sum |g(n)|\,n^{-c}$이 수렴하고 $g$의 디리클레 급수의 합은 $1 - p^{-s}$이다.

$a_N \ast g = a_{N+1}$임을 보인다. $n$을 자연수라 하자. [[dirichlet-convolution]]의 정의에 의해 $(a_N \ast g)(n) = \sum_{d \mid n} a_N(n/d)\,g(d)$이고, $g(d) \ne 0$인 $d$는 $1$과 $p$뿐이다.

- $p \nmid n$이면 [[sum-over-a-finite-set]]의 (5)의 (iii)에 의해 $d = 1$인 항만 남아 $(a_N \ast g)(n) = a_N(n)$이다. $n$의 소인수 가운데 $p = N + 1$은 없으므로, 소인수가 모두 $N$보다 큰 것은 정확히 모두 $N + 1$보다 클 때이다. 곧 $a_N(n) = a_{N+1}(n)$이다.
- $p \mid n$이면 $d = 1$과 $d = p$인 항만 남아 $(a_N \ast g)(n) = a_N(n) - a_N(n/p)$이다. $q$를 $N$ 이하인 소수라 하자. $q \mid n/p$이면 $q \mid n$이다. 거꾸로 $q \mid n = p \cdot (n/p)$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $q \mid p$이거나 $q \mid n/p$인데, $q \mid p$이면 $q \ne 1$이고 $p$가 소수이므로 $q = p$가 되어 $q \le N < p$와 어긋난다. 따라서 $q \mid n/p$이다. 곧 $n$과 $n/p$는 $N$ 이하인 소인수를 같이 가지거나 같이 갖지 않으므로 $a_N(n) = a_N(n/p)$이고 $(a_N \ast g)(n) = 0$이다. $n$은 $N + 1$보다 크지 않은 소인수 $p$를 가지므로 $a_{N+1}(n) = 0$이다.

두 경우 모두 $(a_N \ast g)(n) = a_{N+1}(n)$이다. $1 < \operatorname{Re} s$인 $s$에서 곱 (2)를 $f = a_N$과 $g$, $c = \operatorname{Re} s$로 쓰고 귀납 가정을 쓰면
$$
\begin{aligned}
&\sum_{n=1}^{\infty} a_{N+1}(n)\,n^{-s} \\
&\quad = \Bigl( \sum_{n=1}^{\infty} a_N(n)\,n^{-s} \Bigr)(1 - p^{-s}) \\
&\quad = \zeta(s)\,P_N(s)\,(1 - p^{-s}) \\
&\quad = \zeta(s)\,P_{N+1}(s)
\end{aligned}
$$
이다.

**2의 증명.** $n \ge 2$이고 $a_N(n) = 1$이라 하자. [[squarefree-number]]의 (1)의 (iii)에 의해 $n$의 소인수 $q$가 있고, $N < q \le n$이다. 따라서 $2 \le n \le N$이면 $a_N(n) = 0$이다. $a_N(1)\,1^{-s} = 1$이므로 $N$번째 부분합은 $1$이고, (1)과 [[complex-series]]의 (4)에 의해
$$
\zeta(s)\,P_N(s) - 1 = \sum_{n=N+1}^{\infty} a_N(n)\,n^{-s}
$$
이다. $|a_N(n)\,n^{-s}| \le n^{-\operatorname{Re} s}$이고 [[riemann-zeta-function|리만 제타 함수]]의 (1)과 [[sum-of-a-series]]의 (2)에 의해 오른쪽의 급수가 수렴하므로, [[absolute-convergence-of-complex-series]]의 (3)에 의해 부등식이 성립한다.

**3의 증명.** (i) $p$가 소수이고 $0 < \operatorname{Re} s$이면 $|p^{-s}| = p^{-\operatorname{Re} s} < 1$이다([[complex-power-of-a-positive-real]]의 (2), [[real-power]]의 (6)의 (i)). 따라서 $p^{-s} \ne 1$이고 $1 - p^{-s} \ne 0$이다. $P_1(s) = 1$이고 $P_{N+1}(s)$는 $P_N(s)$이거나 $P_N(s)$에 $0$이 아닌 수를 곱한 것이므로, $N$에 대한 귀납으로 $P_N(s) \ne 0$이다.

(ii) $n^{-\operatorname{Re} s}$의 급수가 수렴하므로 $\sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s}$은 그 합에서 $N$번째 부분합을 뺀 것이고, $N$이 커지면 $0$으로 수렴한다. (2)와 [[convergence-of-complex-sequences]]의 (1)에 의해 $(\zeta(s)\,P_N(s))$는 $1$로 수렴한다. [[zeta-times-mobius-series|제타 함수의 역수]]의 (2)에 의해 $\zeta(s) \ne 0$이므로, $1/\zeta(s)$을 곱하면 [[limit-laws-for-complex-sequences]]의 (2)에 의해 $(P_N(s))$는 $1/\zeta(s)$로 수렴한다. 이 극한은 $0$이 아니고 (i)에 의해 모든 $P_N(s)$가 $0$이 아니므로, 같은 항목의 (5)의 (i)에 의해 $(1/P_N(s))$는 $\zeta(s)$로 수렴한다.

**4의 증명.** $(N + 1)^{-1}$은 실수 $\frac{1}{N+1}$을 복소수로 읽은 것이므로([[complex-power-of-a-positive-real]]의 (1)), 두 곱은 같은 첫 값 $1$과 같은 재귀식을 갖는다. $N$에 대한 귀납으로 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$N = 5$일 때 남는 항]
$a_5(n) = 1$인 $n$은 $2$, $3$, $5$ 가운데 어느 것으로도 나누어떨어지지 않는 수입니다. $50$ 이하에서는 $1$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$, $43$, $47$, $49$입니다. $49 = 7 \cdot 7$은 소수가 아니지만 남습니다. $s = 2$이면
$$
\begin{aligned}
P_5(2) &= \tfrac{3}{4} \cdot \tfrac{8}{9} \cdot \tfrac{24}{25} \\
&= 0.64
\end{aligned}
$$
이고 $1/P_5(2) = 1.5625$입니다. $\zeta(2) = 1.6449\ldots$이므로 $\zeta(2)P_5(2) - 1 = 0.0527\ldots$이고, (2)의 오른쪽은 $\sum_{n=6}^{\infty} n^{-2} = 0.1813\ldots$입니다.
:::

:::example[소수가 무한히 많다는 것의 다른 증명]
소수가 유한 개라면 모든 소수가 어떤 자연수 $M$ 이하입니다. 그러면 $N \ge M$에서 $P_N(s) = P_M(s)$이므로, (3)의 (ii)에 의해 $1 < u$인 모든 실수 $u$에서 $\zeta(u) = 1/P_M(u)$입니다. 소수 $p$에서 $p^{-u} \le p^{-1} \le \tfrac{1}{2}$이므로 $1 - p^{-u} \ge \tfrac{1}{2}$이고, $P_M(u)$는 그런 인수를 $M$개 이하로 곱한 것이므로 $P_M(u) \ge 2^{-M}$입니다. 따라서 모든 $u > 1$에서 $\zeta(u) \le 2^M$입니다. 그런데 $u = 1 + 2^{-M-1}$이면 [[riemann-zeta-function|리만 제타 함수]]의 (3)에 의해 $\zeta(u) \ge 1/(u - 1) = 2^{M+1}$이므로 어긋납니다. [[infinitely-many-primes|소수는 무한히 많다]]의 증명과 다른 길로 [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (1)을 얻은 것입니다.
:::

:::counterexample[s = 1 에서의 부분곱]
(4)와 [[euler-product-inequality|오일러 곱의 부등식]]의 (3), (4)의 (i)에 의해 $1/P_N(1) \ge \sum_{n=1}^{N} \frac{1}{n} \ge \ln(N + 1)$입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 오른쪽은 $N$이 커지면 한없이 커지므로 $(P_N(1))$은 $0$으로 수렴하고 $(1/P_N(1))$은 수렴하지 않습니다. 인수 $1 - \frac{1}{p}$은 하나도 $0$이 아닌데 부분곱의 극한은 $0$입니다. 그래서 (3)의 (ii)를 $s = 1$로 넓힐 수 없고, 부분곱이 모두 $0$이 아니라는 (i)만으로는 부분곱의 극한이 $0$이 아니라고 할 수 없습니다.
:::

## 역사와 맥락

Avigad와 Morris에 따르면 오일러는 실수 $s > 1$에서의 이 등식에 로그를 취해 소수의 역수의 합이 발산한다는 것을 끌어냈고, 디리클레의 정리의 증명은 이 방법을 넓힌 것입니다.

## 확인 질문

:::check[(1)의 증명에서 $p$가 소수라는 것은 어디에 쓰이는가?]
$q \mid p \cdot (n/p)$에서 $q \mid n/p$를 얻는 곳에 쓰입니다. $q$가 $N$ 이하인 소수이고 $p$가 $N$보다 큰 소수이므로 $q \mid p$일 수 없습니다. $p$ 자리에 합성수 $6$을 두고 $N = 5$, $n = 6$으로 보면, $n = 6$은 $5$ 이하인 소인수 $2$와 $3$을 갖지만 $n/6 = 1$은 소인수가 없어 두 수의 $N$ 이하인 소인수가 다릅니다.
:::

:::check[$\zeta(s) \ne 0$이라는 것을 (2)만으로도 얻을 수 있는가?]
그렇습니다. $N$을 $\sum_{n=N+1}^{\infty} n^{-\operatorname{Re} s} < 1$이 되도록 잡으면 $|\zeta(s)P_N(s) - 1| < 1$이므로 $\zeta(s)P_N(s) \ne 0$이고 $\zeta(s) \ne 0$입니다. 위의 증명에서는 이미 증명한 [[zeta-times-mobius-series|제타 함수의 역수]]를 인용했습니다.
:::
