---
title: 오일러 곱의 부등식
title_en: Euler Product Inequality
aliases: [실베스터의 부등식, 오일러 곱, Euler product, Sylvester's inequality]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 소수 p ≤ N 에 걸친 곱 ∏_{p≤N}(1 − 1/p) 을 N 에 대한 재귀로 정의하고, 1 부터 N 까지의 역수의 합이 그 곱의 역수 이하라는 것을 보인다. 그 결과 ln(N + 1) ≤ 1 + 1/2 + ⋯ + 1/N ≤ (∏_{p≤N}(1 − 1/p))⁻¹ 이고, 소수의 역수의 합에 대해 Σ_{p≤N} 1/p ≥ ln ln(N + 1) − 1 이다.
requires: [set, subset, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, recursion-theorem, divisibility, divisibility-is-transitive, prime-power-divisors, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, sequence, finite-sum-of-reals, geometric-series, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, prime-counting, squarefree-number]
proof: full
sources:
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절 Proof of IP based on Euler's idea on the divergence of the sum of prime reciprocals and Euler's formula (pp.18–19)
    checked: original
    note: "출처는 1737 년 오일러가 소수의 역수의 합이 발산함을 보였다고 적고, 오일러가 곱 ∏(1 − p⁻¹)⁻¹ 을 펼쳐 조화급수를 얻었다고 줄거리만 적는다(p.19). 같은 쪽에서 1888 년 실베스터의 관찰로 ∏_{p≤x}(1 − 1/p)⁻¹ = ∏_{p≤x}(1 + 1/p + 1/p² + ⋯) ≥ Σ_{n≤x} 1/n ≥ log x 를 적으며, 이것은 이 항목의 (3)과 (4)의 첫 부등식과 같은 내용이다. 출처는 이 부등식의 증명을 적지 않고 무한 등비급수로 곱을 펼치는 꼴로만 쓴다. 이 항목은 무한급수 대신 L 이하인 수로 잘라 유한 등비합과 N 에 대한 귀납으로 (3)을 증명한다. (4)의 둘째 부등식은 출처에 적혀 있지 않고, 출처는 대신 메르텐스의 둘째 정리(Σ_{p≤n} 1/p − log log n 이 수렴한다)를 소개한다."
  - ref: villarino-mertens-proof
    loc: 1.1절 Euler, Theorema 7 과 (1.1.1), Theorem 1 과 그 뒤 문단 (pp.2–3)
    checked: original
    note: "출처는 오일러의 1737 년 논문의 Theorema 7(곱 2·3·5·7⋯/1·2·4·6⋯ 이 조화급수의 합과 같다)과 Theorema 19(소수의 역수의 합은 무한히 크며 조화급수의 합의 로그와 같다)를 옮기고, 그 뒤 것을 Theorem 1 로 적는다. 출처는 Theorema 7 의 현대식 등식 (1.1.1)(ρ > 0 에서 소수에 걸친 곱 ∏(1 − p^{−1−ρ})^{−1} 과 ζ(1 + ρ) 의 등식)에 대하여 엄밀하지 않지만 아름답다고 적고, Theorem 1 의 오일러의 증명은 'Euler's attempted proof' 라 부르며 그 마지막 줄 '1/2 + 1/3 + 1/5 + ⋯ = ln ln ∞' 를 옮긴다(p.3). Theorema 7 의 곱과 조화급수의 등식은 이 항목의 (3)이 곱을 N 이하인 소수에서 잘라 부등식으로 진술한 것과 같은 발상이다. 출처는 이어서 Σ_{p⩽x} 1/p 가 ln ln x 처럼 자란다고 풀어 쓴다(p.3). 이 항목의 (4)는 Theorema 19 의 '로그' 부분을 Σ_{p≤N} 1/p ≥ ln ln(N + 1) − 1 이라는 한쪽 부등식으로 진술한 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수, $\operatorname{Pr}(N)$과 소수 위의 합 $\sum_{p \le N}$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 소인수는 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

**소수에 걸친 곱.** [[recursion-theorem|재귀 정리]]에 의해, 자연수 $N$에 대한 실수 $E_N$을 $E_1 = 1$로 두고, 자연수 $N$마다 $N + 1$이 소수이면
$$
E_{N+1} = E_N \left( 1 - \frac{1}{N+1} \right),
$$
소수가 아니면 $E_{N+1} = E_N$으로 정한 수열 $(E_N)$이 정확히 하나 있다. $E_N$을
$$
\prod_{p \le N} \left( 1 - \frac{1}{p} \right)
$$
로 쓰고 **$N$ 이하인 소수 $p$에 걸친 $1 - \dfrac{1}{p}$의 곱**이라 한다. 이 기호는 자연수 $N$에서만 쓰고, 첨자 $p$는 기호 안에서만 쓰는 이름이다.

다음이 성립한다. 아래에서 $N$은 자연수이다.

1. (곱의 크기) $0 < \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right) \le 1$이다. $N \le M$인 자연수 $M$에 대하여 $\prod_{p \le M} \left( 1 - \dfrac{1}{p} \right) \le \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right)$이다.
2. (로그) $\ln \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right) = \sum_{p \le N} \ln \left( 1 - \dfrac{1}{p} \right)$이다.
3. (역수의 합과의 비교) 자연수 $L$에 대하여, $L$ 이하인 자연수 가운데 소인수가 모두 $N$ 이하인 것 전체의 집합을 $T(N, L)$이라 하면
   $$
   \sum_{n \in T(N, L)} \frac{1}{n} \le \left( \prod_{p \le N} \left( 1 - \frac{1}{p} \right) \right)^{-1}
   $$
   이다. 특히 $T(N, N) = \{1, \dots, N\}$이므로
   $$
   \sum_{n=1}^{N} \frac{1}{n} \le \left( \prod_{p \le N} \left( 1 - \frac{1}{p} \right) \right)^{-1}
   $$
   이다.
4. (로그와 로그의 로그)
   - (i) $\ln(N + 1) \le \displaystyle\sum_{n=1}^{N} \frac{1}{n}$이다.
   - (ii) $\displaystyle\sum_{p \le N} \frac{1}{p} \ge \ln \ln(N + 1) - 1$이다. 여기서 $\ln(N + 1) > 0$이므로 $\ln \ln(N + 1)$이 정해진다.
:::

:::english
Primes, $\operatorname{Pr}(N)$ and the sums over primes $\sum_{p \le N}$ are as in the entry on the set and number of primes up to $x$, and prime divisors are as in the entry on squarefree numbers. Arithmetic and order of real numbers are as in the entries on the arithmetic of real numbers, the order axioms and the order properties of real numbers, finite sums $\sum_{n=1}^{N}$ of real numbers are as in the entry on finite sums of reals, and the natural logarithm $\ln$ is as in the entry on the natural logarithm.

**Product over primes.** By the recursion theorem there is exactly one sequence $(E_N)$ of real numbers, indexed by natural numbers $N$, with $E_1 = 1$ and, for each natural number $N$,
$$
E_{N+1} = E_N \left( 1 - \frac{1}{N+1} \right)
$$
if $N + 1$ is prime, and $E_{N+1} = E_N$ if $N + 1$ is not prime.
We write $E_N$ as
$$
\prod_{p \le N} \left( 1 - \frac{1}{p} \right)
$$
and call it the **product of $1 - \dfrac{1}{p}$ over the primes $p \le N$**. This symbol is used only for natural numbers $N$, and the index $p$ is a name used only inside the symbol.

The following hold. Below, $N$ is a natural number.

1. (Size of the product) $0 < \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right) \le 1$. For a natural number $M$ with $N \le M$, $\prod_{p \le M} \left( 1 - \dfrac{1}{p} \right) \le \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right)$.
2. (Logarithm) $\ln \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right) = \sum_{p \le N} \ln \left( 1 - \dfrac{1}{p} \right)$.
3. (Comparison with sums of reciprocals) For a natural number $L$, let $T(N, L)$ be the set of natural numbers at most $L$ all of whose prime divisors are at most $N$. Then
   $$
   \sum_{n \in T(N, L)} \frac{1}{n} \le \left( \prod_{p \le N} \left( 1 - \frac{1}{p} \right) \right)^{-1}.
   $$
   In particular, since $T(N, N) = \{1, \dots, N\}$,
   $$
   \sum_{n=1}^{N} \frac{1}{n} \le \left( \prod_{p \le N} \left( 1 - \frac{1}{p} \right) \right)^{-1}.
   $$
4. (Logarithm and iterated logarithm)
   - (i) $\ln(N + 1) \le \displaystyle\sum_{n=1}^{N} \frac{1}{n}$.
   - (ii) $\displaystyle\sum_{p \le N} \frac{1}{p} \ge \ln \ln(N + 1) - 1$. Here $\ln(N + 1) > 0$, so $\ln \ln(N + 1)$ is defined.
:::

## 직관

소수 $p$마다 $\left(1 - \dfrac{1}{p}\right)^{-1} = 1 + \dfrac{1}{p} + \dfrac{1}{p^2} + \cdots$이므로, $N$ 이하인 소수에 대해 이것들을 모두 곱해 펼치면 소인수가 모두 $N$ 이하인 자연수 $n$의 역수 $\dfrac{1}{n}$이 꼭 한 번씩 나옵니다. 각 $n$이 소수의 거듭제곱의 곱으로 꼭 한 가지로 쓰이기 때문입니다. $1$부터 $N$까지의 수는 모두 그런 수이므로 곱의 역수는 $1 + \dfrac{1}{2} + \cdots + \dfrac{1}{N}$ 이상이고, 이 합은 $\ln(N+1)$ 이상으로 자랍니다. 곱이 이만큼 작아지려면 소수가 많아야 하고, 로그를 취하면 그것이 소수의 역수의 합 $\sum_{p \le N} 1/p$가 $\ln \ln (N+1)$만큼은 자란다는 (4)의 (ii)가 됩니다. 증명은 무한급수를 펼치는 대신 $L$ 이하인 수로 잘라 유한한 합만 씁니다.

## 증명

:::idea
(3)은 $N$에 대한 귀납이다. $N + 1 = q$가 소수일 때 소인수가 $q$ 이하인 수 $n$을 $n = q^r m$($q \nmid m$)으로 쪼개면 $m$은 소인수가 $N$ 이하인 수이고, $\dfrac{1}{n} = (q^{-1})^r \cdot \dfrac{1}{m}$의 합은 유한 등비합과 귀납 가정의 곱으로 어림된다. (4)는 $\ln$의 어림 $\ln x \le x - 1$로 얻는다.
:::

:::hint
(4)의 (ii)에서는 $\ln\left( 1 - \dfrac{1}{p} \right)^{-1} = \ln \dfrac{p}{p-1} \le \dfrac{1}{p-1} = \dfrac{1}{p} + \dfrac{1}{p(p-1)}$로 쪼개고, $\sum_{n=2}^{N} \dfrac{1}{n(n-1)}$이 망원 합이라는 것을 쓰세요.
:::

:::proof
**정의가 쓰는 함수.** 자연수 $n$과 실수 $t$마다 "$n + 1$이 소수이면 $t\bigl(1 - (n+1)^{-1}\bigr)$, 아니면 $t$"는 하나의 실수로 정해지므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 이 값을 갖는 함수 $g : \mathbb{N} \times \mathbb{R} \to \mathbb{R}$가 있다. 재귀 정리와 그 (3)에 의해 $E_1 = 1$, $E_{N+1} = g(N, E_N)$인 수열이 정확히 하나 있고, 이것이 위의 $(E_N)$이다.

**(1)** $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $0 < E_N \le 1$과 $E_{N+1} \le E_N$을 보인다. $E_1 = 1$이다. $0 < E_N \le 1$이라 하자. $N + 1$이 소수가 아니면 $E_{N+1} = E_N$이다. $N + 1$이 소수이면 $N + 1 \ge 2$이므로 순서의 (6)의 (ii)에 의해 $0 < (N+1)^{-1} \le 2^{-1} < 1$이고 $0 < 1 - (N+1)^{-1} < 1$이다. 순서의 (4)의 (i)에 의해 $0 < E_N\bigl(1 - (N+1)^{-1}\bigr) < E_N$이다. 어느 경우든 $0 < E_{N+1} \le E_N \le 1$이다. $E_{N+1} \le E_N$이 모든 $N$에서 성립하므로 $(E_N)$은 단조감소이고, [[sequence|수열]]의 (4)에 의해 $N \le M$이면 $E_M \le E_N$이다.

**(2)** $N$에 대한 귀납법을 쓴다. $N = 1$이면 [[natural-logarithm|자연로그]]의 (1)에 의해 $\ln E_1 = \ln 1 = 0$이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)에 의해 $\sum_{p \le 1} \ln(1 - 1/p) = 0$이다. $N$에서 성립한다고 하자. $N + 1$이 소수가 아니면 $E_{N+1} = E_N$이고 그 항목의 (4)의 (ii)에 의해 두 합도 같다. $N + 1$이 소수이면 (1)의 증명에서 $0 < 1 - (N+1)^{-1}$이므로, [[laws-of-logarithm|로그의 법칙]]의 (1)과 그 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
\ln E_{N+1} &= \ln E_N + \ln \left( 1 - \frac{1}{N+1} \right) \\
&= \sum_{p \le N+1} \ln \left( 1 - \frac{1}{p} \right)
\end{aligned}
$$
이다.

**(3)** 먼저 $T(N, L)$은 $\{1, \dots, L\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 합이 정해진다. "모든 자연수 $L$에서 부등식이 성립한다"를 $N$에 대한 귀납법으로 보인다.

$N = 1$이면 소수는 $2$ 이상이므로 $T(1, L)$의 원소는 소인수가 없는 자연수이고, [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $T(1, L) = \{1\}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii)에 의해 왼쪽은 $1 = E_1^{-1}$이다.

$N$에서 모든 $L$에 대해 성립한다고 하고 $L$을 하나 잡자. $N + 1$이 소수가 아니면, 소수 $t$가 $t \le N + 1$이면 $t \ne N + 1$이므로 $t \le N$이다. 따라서 $T(N+1, L) = T(N, L)$이고 $E_{N+1} = E_N$이므로 부등식은 귀납 가정 그대로이다.

$q = N + 1$이 소수라 하자. $n \in T(N+1, L)$이면 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (5)에 의해 $n = q^r m$, $q \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 정확히 한 쌍 있다.

- $m \in T(N, L)$이다. $m \mid n$이므로 $m \le n \le L$이다. $m$의 소인수 $t$는 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $n$의 소인수이므로 $t \le N + 1$이고, $q \nmid m$이므로 $t \ne q$이다. 따라서 $t \le N$이다.
- $r + 1 \le L$이다. $r$에 대한 귀납으로 $r + 1 \le q^r$이다($q^0 = 1$이고, $r + 1 \le q^r$이면 $q \ge 2$이므로 $q^{r+1} = q^r q \ge 2q^r \ge q^r + 1 \ge r + 2$). $q^r \mid n$이므로 $q^r \le n \le L$이다.

그래서 $n$에 $(r + 1, m)$을 대응시키는 함수 $\varphi : T(N+1, L) \to \{1, \dots, L\} \times T(N, L)$가 정해지고, $(r + 1, m)$에서 $n = q^r m$이 되살아나므로 $\varphi$는 단사이다. 곱집합 위의 함수 $t(j, m) = (q^{-1})^{j-1} m^{-1}$을 두자. 이 값은 $0$ 이상이다. 제곱 인수가 없는 수의 (4)에 의해 정수 $q^r$은 실수의 거듭제곱 $q^r$과 같고, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $(q^r)^{-1} = (q^{-1})^r$이므로
$$
\frac{1}{n} = (q^r)^{-1} m^{-1} = t(\varphi(n))
$$
이다. 공역을 치역 $\varphi(T(N+1, L))$로 선언한 $\varphi$는 전단사이므로, 유한집합 위의 합의 (3), (5)의 (iii), (8)에 의해
$$
\begin{aligned}
&\sum_{n \in T(N+1, L)} \frac{1}{n} \\
&\quad = \sum_{(j, m) \in \varphi(T(N+1, L))} t(j, m) \\
&\quad \le \sum_{(j, m) \in \{1, \dots, L\} \times T(N, L)} t(j, m) \\
&\quad = \Bigl( \sum_{j=1}^{L} (q^{-1})^{j-1} \Bigr) \\
&\qquad \cdot \Bigl( \sum_{m \in T(N, L)} \frac{1}{m} \Bigr)
\end{aligned}
$$
이다(마지막 줄의 첫 합은 유한집합 위의 합의 (2)의 (i)로 실수의 유한 합으로 읽었다). [[geometric-series|등비급수]]의 (1)을 $a = 1$, 공비 $q^{-1} \ne 1$에 쓰면, 실수의 유한 합의 (1)에 의해
$$
\begin{aligned}
\sum_{j=1}^{L} (q^{-1})^{j-1} &= \frac{1 - (q^{-1})^L}{1 - q^{-1}} \\
&\le \frac{1}{1 - q^{-1}}
\end{aligned}
$$
이다($0 < (q^{-1})^L$이고 $0 < 1 - q^{-1}$). 둘째 합은 귀납 가정에 의해 $E_N^{-1}$ 이하이고, 두 합은 모두 $0$ 이상이다. 따라서 왼쪽은
$$
\begin{aligned}
\frac{1}{1 - q^{-1}} \cdot E_N^{-1} &= \Bigl( E_N \bigl( 1 - q^{-1} \bigr) \Bigr)^{-1} \\
&= E_{N+1}^{-1}
\end{aligned}
$$
이하이다.

끝으로 $T(N, N) = \{1, \dots, N\}$이다. $n \in \{1, \dots, N\}$의 소인수 $t$는 $n$의 양의 약수이므로 $t \le n \le N$이기 때문이다. 유한집합 위의 합의 (2)의 (i)에 의해 둘째 부등식이 나온다.

**(4)** (i) $N$에 대한 귀납법을 쓴다. 자연로그의 (6)에 의해 $\ln 2 < 1 = \sum_{n=1}^{1} \dfrac{1}{n}$이다. $\ln(N+1) \le \sum_{n=1}^{N} \dfrac{1}{n}$이라 하자. 로그의 법칙의 (1)과 자연로그의 (6)에 의해
$$
\begin{aligned}
\ln(N + 2) &= \ln(N + 1) + \ln \frac{N + 2}{N + 1} \\
&\le \sum_{n=1}^{N} \frac{1}{n} + \left( \frac{N + 2}{N + 1} - 1 \right) \\
&= \sum_{n=1}^{N+1} \frac{1}{n}
\end{aligned}
$$
이다(마지막 등호는 실수의 유한 합의 (3)).

(ii) $N + 1 \ge 2 > 1$이므로 자연로그의 (3)에 의해 $\ln(N + 1) > 0$이다. (4)의 (i), (3), (1)에 의해 $0 < \ln(N + 1) \le E_N^{-1}$이므로, 자연로그의 (3)과 로그의 법칙의 (2), 이 항목의 (2)에 의해
$$
\begin{aligned}
\ln \ln(N + 1) &\le \ln \bigl( E_N^{-1} \bigr) = -\ln E_N \\
&= \sum_{p \le N} \left( -\ln \left( 1 - \tfrac{1}{p} \right) \right)
\end{aligned}
$$
이다(합의 부호는 유한집합 위의 합의 (4)의 (i)). 소수 $p$에 대하여 $1 - \dfrac{1}{p} = \dfrac{p - 1}{p}$이므로 로그의 법칙의 (2)와 자연로그의 (6)에 의해
$$
\begin{aligned}
-\ln \left( 1 - \frac{1}{p} \right) &= \ln \frac{p}{p-1} \\
&\le \frac{p}{p-1} - 1 \\
&= \frac{1}{p} + \frac{1}{p(p-1)}
\end{aligned}
$$
이다. 유한집합 위의 합의 (4)의 (i), (ii)에 의해
$$
\begin{aligned}
\ln \ln(N + 1) &\le \sum_{p \le N} \frac{1}{p} \\
&\quad + \sum_{p \le N} \frac{1}{p(p-1)}
\end{aligned}
$$
이다. $2 \le n \le N$인 정수 $n$에서 $\dfrac{1}{n(n-1)} \ge 0$이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (6)에 의해
$$
\sum_{p \le N} \frac{1}{p(p-1)} \le \sum_{n=2}^{N} \frac{1}{n(n-1)}
$$
이다. $\dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac{1}{n}$이므로 $N$에 대한 귀납법과 실수의 유한 합의 (2), (3)에 의해 오른쪽은 $1 - \dfrac{1}{N}$이다($N = 1$이면 빈 합 $0 = 1 - 1$이고, $N$에서 성립하면 $N + 1$에서 $1 - \dfrac{1}{N} + \dfrac{1}{N} - \dfrac{1}{N+1}$이다). $1 - \dfrac{1}{N} < 1$이므로 $\ln \ln(N + 1) \le \sum_{p \le N} \dfrac{1}{p} + 1$이다.
:::

## 예시와 반례

:::example[N = 10 에서 세 수]
$N = 10$이면 $\operatorname{Pr}(10) = \{2, 3, 5, 7\}$이므로
$$
\begin{aligned}
\prod_{p \le 10} \left( 1 - \frac{1}{p} \right) &= \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} \cdot \frac{6}{7} \\
&= \frac{8}{35}
\end{aligned}
$$
이고 그 역수는 $\dfrac{35}{8} = 4.375$입니다. 한편 $\sum_{n=1}^{10} \dfrac{1}{n} = \dfrac{7381}{2520} \approx 2.929$이고 $\ln 11 \approx 2.398$이므로 (3)과 (4)의 (i)의 두 부등식이 모두 보입니다. $\sum_{p \le 10} \dfrac{1}{p} = \dfrac{247}{210} \approx 1.176$이고 $\ln \ln 11 - 1 \approx -0.125$입니다.
:::

:::example[T(3, 10)]
$N = 3$, $L = 10$이면 소인수가 모두 $3$ 이하인 $10$ 이하의 자연수는 $1, 2, 3, 4, 6, 8, 9$이므로
$$
\begin{aligned}
\sum_{n \in T(3, 10)} \frac{1}{n} &= 1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} \\
&\quad + \frac{1}{6} + \frac{1}{8} + \frac{1}{9} \\
&= \frac{179}{72}
\end{aligned}
$$
이고, $\left( \dfrac{1}{2} \cdot \dfrac{2}{3} \right)^{-1} = 3$입니다. $\dfrac{179}{72} \approx 2.49 \le 3$입니다.
:::

:::example[(4)의 (ii)의 오른쪽이 음수인 N]
(4)의 (ii)의 오른쪽은 $N = 1$에서 $\ln \ln 2 - 1 \approx -1.37$이고, $N = 14$에서도 $\ln \ln 15 - 1 \approx -0.004$로 음수입니다. 이 범위에서 (4)의 (ii)는 $0$ 이상인 수가 음수 이상이라는 것만 말합니다. $N = 15$에서는 $\ln \ln 16 - 1 \approx 0.020$으로 양수가 됩니다. 이 부등식은 $N$이 커질 때 오른쪽이 위로 유계가 아니라는 것([[laws-of-logarithm|로그의 법칙]]의 (5)를 두 번 쓴다)과 함께 써서 소수의 역수의 합이 위로 유계가 아님을 보이는 데 쓰입니다.
:::

## 확인 질문

:::check[$\prod_{p \le 4} \left( 1 - \dfrac{1}{p} \right)$과 $\prod_{p \le 5} \left( 1 - \dfrac{1}{p} \right)$은?]
$4$는 소수가 아니므로 정의에 의해 앞의 것은 $\prod_{p \le 3} = \dfrac{1}{2} \cdot \dfrac{2}{3} = \dfrac{1}{3}$이고, $5$는 소수이므로 뒤의 것은 $\dfrac{1}{3} \cdot \dfrac{4}{5} = \dfrac{4}{15}$입니다.
:::

:::check[(3)의 첫 부등식에서 $T(N, L)$ 대신 $\{1, \dots, L\}$ 전체의 역수의 합을 쓰면 $L > N$일 때도 성립하는가?]
일반적으로 성립하지 않습니다. $N = 1$이면 오른쪽은 $1$인데, $L = 2$일 때 $1 + \dfrac{1}{2} = \dfrac{3}{2} > 1$입니다. 소인수가 $N$보다 큰 수는 곱 $\prod_{p \le N}$을 펼친 항에 나오지 않습니다.
:::
