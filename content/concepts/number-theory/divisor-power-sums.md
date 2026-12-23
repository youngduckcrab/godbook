---
title: 약수의 거듭제곱의 합
title_en: Sums of Powers of Divisors
aliases: [약수의 거듭제곱의 합 함수, 시그마 함수, sum of powers of divisors, divisor power sum, sigma function, σ₃(n)]
kind: definition
field: number-theory
msc: ["11A25", "11F11"]
level: undergrad
proof: full
summary: "자연수 r 에 대하여 n 의 양의 약수의 r제곱의 합 σ_r(n) 을 산술함수로 정한다. r = 1 이면 약수의 합이다. σ_r 은 곱셈적이고 nʳ 이상 nʳ⁺¹ 이하이며, 소수 p 에 대해 σ_r(p)σ_r(n) = σ_r(pn) + pʳσ_r(n/p) 를 만족한다. |x| < 1 일 때 σ_r(n)xⁿ 의 급수를 자연수의 쌍 위의 합과 dʳxᵈ/(1 − xᵈ) 의 급수로 바꿔 쓸 수 있다."
requires: [set, function, cartesian-product, mathematical-induction, finite-set, number-of-elements-is-unique, prime-number, divisibility, greatest-common-divisor, prime-power-divisors, squarefree-number, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, basic-limits, limit-of-sum-and-product, finite-sum-of-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, arithmetic-function, divisor-pairs, dirichlet-convolution, multiplicative-functions-closed-under-convolution, divisor-functions, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-series, absolute-convergence-of-complex-series, absolutely-summable-complex-function]
sources:
  - ref: stein-modular-forms
    loc: "2.1.2절 Fourier Expansions of Eisenstein Series, Definition 2.6 (Sigma), p.15; 2.5절 Computing Hecke Operators, Example 2.38 의 끝, p.27"
    checked: original
    note: "정의와 기호의 근거이다. 출처는 정수 t ≥ 0 에 대하여 σ_t(n) 을 양의 약수의 t제곱의 합으로 정하고, 예로 소수 p 에서 σ_t(p) = 1 + p^t 를 든다. 출처는 σ_0(n) 을 d(n), σ_1(n) 을 σ(n) 으로 줄인다. 이 항목은 r ≥ 1 만 다룬다. Example 2.38 의 끝은 2049 = 1 + 2¹¹ 이 2 의 약수의 11제곱의 합이라고 적으며, 이것은 (3)의 σ_r(p) 에서 p = 2, r = 11 인 값이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Exercise 3.15 의 1, p.17; 3.6절 The Ramanujan Delta Function, Theorem 3.21 의 증명, p.20"
    checked: original
    note: "연습문제는 복소수 k 에 대한 Σ σ_k(n)qⁿ = Σ nᵏqⁿ/(1 − qⁿ) 을 보이게 하고 오른쪽을 'Lambert series' 라 부른다. (5)의 마지막 등식이 k 가 자연수인 경우이다. Theorem 3.21 의 증명은 k = 1 인 경우를 1/(1 − qⁿ) 을 등비급수로 펴서 얻는다."
  - ref: mathlib4-modular-forms
    loc: "Mathlib/NumberTheory/ArithmeticFunction/Misc.lean:145 (sigma), 167 (sigma_apply_prime_pow), 197 (zeta_mul_pow_eq_sigma), 204 (isMultiplicative_sigma), 215 (sigma_le_pow_succ); Mathlib/NumberTheory/TsumDivisorsAntidiagonal.lean:79–130"
    checked: original
    note: "(3)의 곱셈성을 출처도 상수함수 1 과 r제곱 함수의 디리클레 곱이라는 것에서 얻고, (2)의 위쪽 부등식도 출처에 있다. TsumDivisorsAntidiagonal.lean 의 세 정리 summable_prod_mul_pow, tsum_prod_pow_eq_tsum_sigma, tsum_pow_div_one_sub_eq_tsum_sigma 가 (5)이고, 출처도 σ_k(n) ≤ n·nᵏ 으로 눌러 자연수의 쌍을 곱으로 나눈다."
  - ref: oi-wiki-arithmetic-functions
    loc: "数论基础 (basic.md), 积性函数 소절의 例子 basic.md:419; 狄利克雷卷积 (dirichlet.md) dirichlet.md:297–301"
    checked: original
    note: "출처는 σ_k(n) = Σ_{d|n} dᵏ 를 곱셈적 함수의 예로 든다. dirichlet.md 의 이 줄들은 소수 p 의 인자를 1 + (1 + pᵏ)/pˢ + (1 + pᵏ + p²ᵏ)/p²ˢ + ⋯ 로 적으며, 그 계수가 (3)의 소수의 거듭제곱에서의 값이다."
  - ref: rose-introduction-modular-forms
    loc: "1.2절 Basic definitions, Remark 5 의 끝, p.5"
    checked: original
    note: "출처는 σ_r(d) 를 d 의 약수 k 의 r제곱의 합으로 정한다. 기호와 정의가 이 항목과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
산술함수와 곱셈적 함수는 [[arithmetic-function|산술함수와 곱셈적 함수]], 양의 약수 전체의 집합 $\operatorname{Div}(n)$과 약수 위의 합 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]], 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이다. 집합 위의 합 $\sum_{(d, m) \in \mathbb{N} \times \mathbb{N}}$과 절대합가능하다는 것은 [[absolutely-summable-complex-function|복소수값 함수의 합]], 급수의 합과 절대수렴은 [[complex-series]]와 [[absolute-convergence-of-complex-series]]의 것이다. 글자 $d$는 이 항목에서 늘 합의 첨자이다.

**정의.** $r$을 자연수라 하자. 자연수 $n$에서의 값이
$$
\sigma_r(n) = \sum_{d \mid n} d^r
$$
인 산술함수 $\sigma_r$을 **약수의 $r$제곱의 합 함수**라 하고, $\sigma_r(n)$을 $n$의 **약수의 $r$제곱의 합**(sum of $r$th powers of divisors)이라 한다.

다음이 성립한다. 아래에서 $r$, $n$, $m$은 자연수, $p$는 소수, $k$는 $0$ 이상인 정수이다. (3)과 (4)에서 $n/p$나 $m/2$가 자연수가 아니면 $\sigma_r(n/p)$, $\sigma_r(m/2)$는 $0$으로 읽는다.

1. ($r = 1$) $\sigma_1$은 [[divisor-functions|약수의 개수와 합]]의 약수의 합 함수와 같은 함수이다.
2. (값과 크기) $\sigma_r(n)$은 자연수이고 $n^r \le \sigma_r(n) \le n^{r+1}$이다. $\sigma_r(1) = 1$이다.
3. (곱셈성과 소수의 거듭제곱) $\sigma_r$은 곱셈적이고
   $$
   \begin{aligned}
   \sigma_r(p^k) &= 1 + \sum_{j=1}^{k} p^{jr}, \\
   (p^r - 1)\,\sigma_r(p^k) &= p^{r(k+1)} - 1
   \end{aligned}
   $$
   이다. 특히 $\sigma_r(p) = 1 + p^r$이다. 또
   $$
   \begin{aligned}
   &\sigma_r(p)\,\sigma_r(n) \\
   &\quad = \sigma_r(pn) + p^r \sigma_r(n/p)
   \end{aligned}
   $$
   이다.
4. (두 배 한 수) $\sigma_r(2m) = (1 + 2^r)\,\sigma_r(m) - 2^r \sigma_r(m/2)$이다. 특히
   $$
   \begin{aligned}
   \sigma_1(2m) &= 3\sigma_1(m) - 2\sigma_1(m/2), \\
   \sigma_3(2m) &= 9\sigma_3(m) - 8\sigma_3(m/2)
   \end{aligned}
   $$
   이다.
5. (자연수의 쌍 위의 합) $x$가 $|x| < 1$인 복소수이면 $(d, m)$에서의 값이 $d^r x^{dm}$인 함수는 $\mathbb{N} \times \mathbb{N}$ 위에서 절대합가능하고, $\sigma_r(n) x^n$의 급수와 $d^r x^d/(1 - x^d)$의 급수는 절대수렴하며
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \sigma_r(n)\,x^n &= \sum_{(d, m) \in \mathbb{N} \times \mathbb{N}} d^r x^{dm} \\
   &= \sum_{m=1}^{\infty} \sum_{d=1}^{\infty} d^r x^{dm} \\
   &= \sum_{d=1}^{\infty} \frac{d^r x^d}{1 - x^d}
   \end{aligned}
   $$
   이다. 가운데 줄의 안쪽 급수와 바깥 급수도 절대수렴한다.
:::

:::english
Arithmetic functions and multiplicative functions are those of the entry on arithmetic functions, the set $\operatorname{Div}(n)$ of all positive divisors and the sum $\sum_{d \mid n}$ over divisors those of the entry on divisor pairs, and powers of real numbers those of the entry on them. The sum $\sum_{(d, m) \in \mathbb{N} \times \mathbb{N}}$ over a set and absolute summability are those of the entry on sums of complex-valued functions, and sums of series and absolute convergence those of the entries on complex series and their absolute convergence. In this entry the letter $d$ is always an index of summation.

**Definition.** Let $r$ be a natural number. The arithmetic function $\sigma_r$ whose value at a natural number $n$ is
$$
\sigma_r(n) = \sum_{d \mid n} d^r
$$
is called the **function of sums of $r$th powers of divisors**, and $\sigma_r(n)$ is called the **sum of $r$th powers of divisors** of $n$.

The following hold. Below, $r$, $n$, $m$ are natural numbers, $p$ is a prime and $k$ is an integer with $k \ge 0$. In (3) and (4), when $n/p$ or $m/2$ is not a natural number, $\sigma_r(n/p)$ and $\sigma_r(m/2)$ are read as $0$.

1. ($r = 1$) $\sigma_1$ is the same function as the sum-of-divisors function of the entry on the number and the sum of divisors.
2. (Values and size) $\sigma_r(n)$ is a natural number and $n^r \le \sigma_r(n) \le n^{r+1}$. We have $\sigma_r(1) = 1$.
3. (Multiplicativity and prime powers) $\sigma_r$ is multiplicative and
   $$
   \begin{aligned}
   \sigma_r(p^k) &= 1 + \sum_{j=1}^{k} p^{jr}, \\
   (p^r - 1)\,\sigma_r(p^k) &= p^{r(k+1)} - 1.
   \end{aligned}
   $$
   In particular $\sigma_r(p) = 1 + p^r$. Moreover
   $$
   \begin{aligned}
   &\sigma_r(p)\,\sigma_r(n) \\
   &\quad = \sigma_r(pn) + p^r \sigma_r(n/p).
   \end{aligned}
   $$
4. (Doubling) $\sigma_r(2m) = (1 + 2^r)\,\sigma_r(m) - 2^r \sigma_r(m/2)$. In particular
   $$
   \begin{aligned}
   \sigma_1(2m) &= 3\sigma_1(m) - 2\sigma_1(m/2), \\
   \sigma_3(2m) &= 9\sigma_3(m) - 8\sigma_3(m/2).
   \end{aligned}
   $$
5. (Sums over pairs of natural numbers) If $x$ is a complex number with $|x| < 1$, the function whose value at $(d, m)$ is $d^r x^{dm}$ is absolutely summable over $\mathbb{N} \times \mathbb{N}$, the series of $\sigma_r(n) x^n$ and the series of $d^r x^d/(1 - x^d)$ converge absolutely, and
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \sigma_r(n)\,x^n &= \sum_{(d, m) \in \mathbb{N} \times \mathbb{N}} d^r x^{dm} \\
   &= \sum_{m=1}^{\infty} \sum_{d=1}^{\infty} d^r x^{dm} \\
   &= \sum_{d=1}^{\infty} \frac{d^r x^d}{1 - x^d}.
   \end{aligned}
   $$
   The inner and outer series in the middle line converge absolutely as well.
:::

## 직관

$6$의 약수는 $1, 2, 3, 6$이므로 $\sigma_1(6) = 12$이고 $\sigma_3(6) = 1 + 8 + 27 + 216 = 252$입니다. 약수를 모두 더하되 $r$제곱해서 더하는 것뿐이지만, $r$이 커질수록 가장 큰 약수 $n$의 몫이 압도적이 됩니다. (2)는 그 어림입니다.

(5)는 이 함수가 급수의 계수로 나타나는 까닭을 말합니다. $d^r x^{dm}$을 모든 쌍 $(d, m)$에 대해 더할 때 $x^n$이 나오는 것은 $dm = n$일 때이고, 그런 쌍에서 $d$는 $n$의 약수 전체를 한 번씩 지납니다. 그래서 $x^n$의 계수가 $\sigma_r(n)$입니다. 같은 합을 $d$마다 먼저 더하면 등비급수가 됩니다.

(3)의 마지막 식은 $p$와 $n$이 서로소가 아닐 때 곱셈성이 얼마나 어긋나는지를 정확히 적은 것입니다. $p \nmid n$이면 끝의 항이 사라지고 $\sigma_r(p)\sigma_r(n) = \sigma_r(pn)$이 됩니다.

## 증명

:::idea
$\sigma_r$은 $n$에서의 값이 $n^r$인 산술함수와 $\mathbf{1}$의 디리클레 곱이므로 곱셈적이다. (3)의 마지막 식은 $n$에서 $p$의 거듭제곱을 떼어 등비수열의 합을 비교하는 것이고, (5)는 자연수의 쌍을 두 수의 곱으로 나누어 더하는 것이다.
:::

:::hint
$n = p^s m$, $p \nmid m$으로 쓰고 $P = p^r$으로 두세요. 비교할 것은 $(1 + P)(1 + P + \cdots + P^s)$입니다.
:::

:::hint
(5)에서는 먼저 절댓값으로 더합니다. $dm = n$인 쌍을 모으면 $\sigma_r(n)|x|^n$이고 (2)로 누를 수 있습니다.
:::

:::proof
$n$에서의 값이 $n^r$인 산술함수를 $h$라 하자. 모든 자연수 $a$, $b$에서 $(ab)^r = a^r b^r$이고 $1^r = 1$이므로 $h$는 완전 곱셈적이고, [[arithmetic-function|산술함수와 곱셈적 함수]]의 (1)에 의해 곱셈적이다.

**1의 증명.** $d^1 = d$이므로 [[divisor-functions|약수의 개수와 합]]의 (1)에 의해 모든 $n$에서 두 함수의 값이 같다.

**2의 증명.** $\operatorname{Div}(1) = \{1\}$이므로 $\sigma_r(1) = 1$이다. $\sigma_r(n)$은 유한 개의 자연수 $d^r$의 합이고 $1$은 $n$의 약수이므로 자연수이다. $n$은 $n$의 약수이고 항은 모두 $0$ 이상이므로 $n^r \le \sigma_r(n)$이다. $\operatorname{Div}(n) \subseteq \{1, \dots, n\}$이므로 약수는 $n$개 이하이고 각 항은 $n^r$ 이하이다. 따라서 $\sigma_r(n) \le n \cdot n^r = n^{r+1}$이다.

**3의 증명.** [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 (3)의 (i)을 $h$에 쓰면 $\sigma_r$은 곱셈적이고 $\sigma_r(p^k) = 1 + \sum_{j=1}^{k} (p^j)^r$이며 $(p^j)^r = p^{jr}$이다. $P = p^r$으로 두면 $P^j = p^{jr}$이고
$$
\begin{aligned}
&(P - 1)\Bigl(1 + \sum_{j=1}^{k} P^j\Bigr) \\
&\quad = P^{k+1} - 1
\end{aligned}
$$
이다($k$에 대한 귀납법. $k = 0$이면 양쪽이 $P - 1$이고, $k$에서 $k + 1$로 갈 때 양쪽에 $(P - 1)P^{k+1}$을 더한다). $k = 1$이면 $\sigma_r(p) = 1 + P$이다.

마지막 식을 보인다. [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (5)로 $n = p^s m$, $p \nmid m$인 $0$ 이상인 정수 $s$와 자연수 $m$을 잡고 $A_s = \sigma_r(p^s) = 1 + \sum_{j=1}^{s} P^j$으로 쓴다. [[arithmetic-function|산술함수와 곱셈적 함수]]의 (4)에 의해 $\sigma_r(n) = A_s \sigma_r(m)$이고 $\sigma_r(pn) = A_{s+1}\sigma_r(m)$이다. $s = 0$이면 $p \nmid n$이어서 $\sigma_r(n/p)$는 $0$으로 읽고, $A_0 = 1$, $A_1 = 1 + P$이므로 두 변은 모두 $(1 + P)\sigma_r(m)$이다. $s \ge 1$이면 $n/p = p^{s-1}m$이어서 $\sigma_r(n/p) = A_{s-1}\sigma_r(m)$이다. $1 + P A_{s-1} = A_s$이고 $A_s + P^{s+1} = A_{s+1}$이므로
$$
\begin{aligned}
(1 + P)A_s &= A_s + P(A_{s-1} + P^s) \\
&= (A_s + P^{s+1}) + P A_{s-1} \\
&= A_{s+1} + P A_{s-1}
\end{aligned}
$$
이다. 양변에 $\sigma_r(m)$을 곱하면 된다.

**4의 증명.** (3)의 마지막 식에 $p = 2$, $n = m$을 넣고 $\sigma_r(2) = 1 + 2^r$을 쓴 것이다. $r = 1$이면 $1 + 2 = 3$, $r = 3$이면 $1 + 8 = 9$이다.

**5의 증명.** (절대합가능) $x = 0$이면 식에 나오는 모든 항이 $0$이므로 분명하다. $x \ne 0$이라 하자. $n$번째 항이 $a_n = n^{r+1}|x|^n$인 수열에서 $a_{n+1}/a_n = (1 + 1/n)^{r+1}|x|$이고 이것은 $|x| < 1$로 수렴한다([[basic-limits]]의 (2), [[limit-of-sum-and-product]]의 (5), (6)). [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (4)의 (iii)에 의해 $a_n$의 급수는 수렴한다. (2)에 의해 $\sigma_r(n)|x|^n \le a_n$이므로 $\sigma_r(n) x^n$의 급수는 절대수렴한다.

함수 $t : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$을 $t(d, m) = dm$으로 정한다. $t$의 값이 $n$인 쌍 전체는 $\operatorname{Div}_2(n)$이고, 그 위에서 $d^r|x|^{dm} = d^r|x|^n$이므로 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (3)의 (i)에 의해 $d^r|x|^{dm}$의 $\operatorname{Div}_2(n)$ 위의 합은 $\sigma_r(n)|x|^n$이다. 이 값의 $\mathbb{N}$ 위의 합이 유한하므로 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (ii)에 의해 $(d, m)$에서의 값이 $d^r x^{dm}$인 함수는 절대합가능하다.

(등식) 같은 (5)의 (ii)와 (7)의 (i)에 의해 그 합은 $n$마다의 합의 합이다. $\operatorname{Div}_2(n)$ 위의 합은 (1)의 (ii), (iii)과 (2)에 의해 $\sigma_r(n) x^n$이므로 첫 등식이 나온다. 둘째 등식은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (6)의 (i)과 (7)의 (i)이고, 거기서 안쪽 합과 바깥 합이 절대합가능하다는 것이 급수의 절대수렴이다. 같은 (6)의 (i)에서 $d$를 바깥에 두면 안쪽 합은 $\sum_{m=1}^{\infty} d^r (x^d)^m$이고 $|x^d| < 1$이므로 등비급수의 합 $d^r x^d/(1 - x^d)$이다([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)). 이것이 셋째 등식이다.
:::

## 예시와 반례

:::example[$n = 20$에서 두 가지로 센 약수의 세제곱의 합]
$20 = 4 \cdot 5$이고 (3)에 의해 $\sigma_3(4) = 1 + 8 + 64 = 73$, $\sigma_3(5) = 1 + 125 = 126$이므로 $\sigma_3(20) = 73 \cdot 126 = 9198$입니다. 약수를 늘어놓아 세면 $1 + 8 + 64 + 125 + 1000 + 8000 = 9198$로 같습니다. (4)로도 됩니다. $m = 10$이면 $\sigma_3(10) = 9 \cdot 126 = 1134$이고 $\sigma_3(5) = 126$이므로 $9 \cdot 1134 - 8 \cdot 126 = 10206 - 1008 = 9198$입니다.
:::

:::example[$x = \tfrac12$, $r = 1$에서 (5)의 두 급수]
$\sigma_1(n)$은 $n = 1, \dots, 6$에서 $1, 3, 4, 7, 6, 12$이므로 왼쪽 급수는
$$
\frac12 + \frac34 + \frac48 + \frac{7}{16} + \frac{6}{32} + \frac{12}{64} + \cdots
$$
로 시작하고, 오른쪽 급수는 $\frac{d x^d}{1 - x^d} = \frac{d}{2^d - 1}$이므로
$$
1 + \frac23 + \frac37 + \frac{4}{15} + \frac{5}{31} + \frac{6}{63} + \cdots
$$
로 시작합니다. 항은 서로 다르지만 합은 같고, 약 $2.7440$입니다.
:::

:::counterexample[서로소가 아닌 두 수의 곱]
$\sigma_1(2)\sigma_1(2) = 9$이지만 $\sigma_1(4) = 7$입니다. 곱셈적이라는 것은 서로소인 두 수에 대한 말입니다. 어긋난 $2$는 (3)의 마지막 식에서 $p = n = 2$, $r = 1$일 때의 $p^r \sigma_r(n/p) = 2\sigma_1(1)$입니다.
:::

## 확인 질문

:::check[$\sigma_r(n) = n^r$인 자연수 $n$과 $\sigma_r(n) = n^{r+1}$인 자연수 $n$은 각각 무엇인가?]
둘 다 $n = 1$뿐입니다. $n \ge 2$이면 $1$과 $n$이 서로 다른 약수이므로 $\sigma_r(n) \ge 1 + n^r > n^r$입니다. 또 $n \ge 2$이면 약수는 $n$개 이하이고 그 가운데 $1$의 $r$제곱은 $n^r$보다 작으므로 $\sigma_r(n) < n \cdot n^r$입니다.
:::

:::check[홀수 $m$에서 $\sigma_1(4m)$은 $\sigma_1(m)$의 몇 배인가?]
$7$배입니다. (4)를 두 번 쓰면 $\sigma_1(2m) = 3\sigma_1(m)$이고 $\sigma_1(4m) = 3\sigma_1(2m) - 2\sigma_1(m) = 7\sigma_1(m)$입니다. 곱셈성으로도 $\sigma_1(4)\sigma_1(m) = 7\sigma_1(m)$입니다.
:::
