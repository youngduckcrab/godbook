---
title: 약수 위의 오일러 피 함수의 합
title_en: The Sum of Euler's Phi Function over Divisors
aliases: [Σ φ(d) = n, φ = μ ∗ id, sum of Euler phi over divisors]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 오일러 피 함수 φ 를 산술함수로 보면 모든 자연수 n 에서 Σ_{d|n} φ(d) = n 이다. 곧 φ ∗ 𝟏 = id 이고, 뫼비우스 반전으로 φ = μ ∗ id, 곧 φ(n) = Σ_{d|n} μ(d) n/d 이다.
requires: [prime-number, well-ordering-principle, prime-power-divisors, real-number-arithmetic, real-function-space, finite-sum-of-reals, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-multiplicative, arithmetic-function, divisor-pairs, dirichlet-convolution, multiplicative-functions-closed-under-convolution, mobius-function, mobius-inversion]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 例子 dirichlet.md:34–38; 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 例子 mobius.md:131–134; 数论基础 (basic.md), 积性函数 소절의 例子 basic.md:420
    checked: original
    note: "출처는 '오일러 함수 φ 는 관계식 n = Σ_{d|n} φ(d), 곧 id = 1 ∗ φ 를 만족한다. 이것을 반전하면 φ = μ ∗ id, 곧 φ(n) = Σ_{d|n} d μ(n/d) 를 얻는다'고 적는다(mobius.md:131–134). 출처의 이 대목은 n = Σ_{d|n} φ(d) 를 증명하지 않고 오일러 함수 문서로 가리킨다. 이 항목은 φ ∗ 1 과 id 가 둘 다 곱셈적이므로 소수의 거듭제곱에서의 값만 비교하면 된다는 길로 증명한다. φ = id ∗ μ 는 dirichlet.md:34–38 에도 디리클레 곱의 예로 있고, φ 를 φ(n) = Σ_{i=1}^n [(i, n) = 1] 로 정의하는 것(basic.md:420)은 정수론 입문의 오일러 피 함수와 같은 정의이다. 출처의 dirichlet.md 는 φ 의 오일러 곱의 p 인자를 1 + (p − 1)/p^s + p(p − 1)/p^{2s} + … 로 적어 id = φ ∗ 1 을 얻고(dirichlet.md:286–295), Bell 급수의 例子에서 소수 p 마다 (1 − x)/(1 − px) · 1/(1 − x) = 1/(1 − px) 로 φ ∗ 1 = id 를 확인한다(dirichlet.md:355–358). 소수마다(소수의 거듭제곱에서) 양변을 비교한다는 점에서 이 항목의 증명과 같은 발상이다. 확인 질문 '소수 $p$에서 (3)의 식으로 $\\varphi(p^2)$를 구하면?'의 값 p² − p 는 그 p 인자의 둘째 계수 p(p − 1) 과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
오일러 피 함수 $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 산술함수, 곱셈적 함수, $\mathbf{1}$, $\operatorname{id}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $\ast$는 [[dirichlet-convolution|디리클레 곱]]의 것이고, $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이다. [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)로 정수 $\varphi(n)$을 실수로 보아, $n$에서의 값이 $\varphi(n)$인 산술함수([[real-function-space|함수의 공간]]의 (G))도 $\varphi$로 쓴다.

다음이 성립한다.

1. (곱셈성) 산술함수 $\varphi$는 곱셈적이다.
2. (약수 위의 합) 모든 자연수 $n$에서
   $$
   \sum_{d \mid n} \varphi(d) = n
   $$
   이다. 곧 $\varphi \ast \mathbf{1} = \operatorname{id}$이다.
3. (뫼비우스 반전) $\varphi = \mu \ast \operatorname{id}$이다. 곧 모든 자연수 $n$에서
   $$
   \varphi(n) = \sum_{d \mid n} \mu(d)\, \frac{n}{d}
   $$
   이다.
:::

:::english
Euler's phi function $\varphi$ is as in the entry on Euler's phi function. Arithmetic functions, multiplicative functions, $\mathbf{1}$ and $\operatorname{id}$ are as in the entry on arithmetic and multiplicative functions; $\sum_{d \mid n}$ is as in the entry on divisor pairs; the Dirichlet convolution $\ast$ is as in the entry on Dirichlet convolution; and $\mu$ is as in the entry on the Möbius function. Viewing the integer $\varphi(n)$ as a real number by (K7) of the entry on the arithmetic of real numbers, we also write $\varphi$ for the arithmetic function whose value at $n$ is $\varphi(n)$ ((G) of the entry on function spaces).

The following hold.

1. (Multiplicativity) The arithmetic function $\varphi$ is multiplicative.
2. (Sum over divisors) For every natural number $n$,
   $$
   \sum_{d \mid n} \varphi(d) = n.
   $$
   That is, $\varphi \ast \mathbf{1} = \operatorname{id}$.
3. (Möbius inversion) $\varphi = \mu \ast \operatorname{id}$. That is, for every natural number $n$,
   $$
   \varphi(n) = \sum_{d \mid n} \mu(d)\, \frac{n}{d}.
   $$
:::

## 직관

분수 $\tfrac{1}{n}, \tfrac{2}{n}, \dots, \tfrac{n}{n}$의 $n$개를 기약분수로 고쳐 보면, 분모는 $n$의 약수 $d$이고 분모가 $d$인 것은 분자가 $d$와 서로소인 $\tfrac{a}{d}$($1 \le a \le d$)이므로 정확히 $\varphi(d)$개입니다. 그래서 모두 합하면 $n$개입니다. $n = 6$이면 분모가 $1, 2, 3, 6$인 것이 $1, 1, 2, 2$개입니다.

증명은 이 셈 대신 곱셈성을 씁니다. 양변이 둘 다 곱셈적이므로 소수의 거듭제곱에서만 비교하면 되고, $p^k$에서는 $1 + (p - 1) + (p^2 - p) + \dots + (p^k - p^{k-1})$이 앞뒤 항이 지워져 $p^k$가 됩니다.

## 증명

:::proof
(닫힘)은 [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 번호이다.

**(1)** [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이고, [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\gcd(m, n) = 1$이면 $\varphi(mn) = \varphi(m)\varphi(n)$이다. 정수의 곱은 실수로 계산해도 같으므로((K7)) $\varphi$는 곱셈적이다.

**(2)** 먼저 소수 $p$와 $0$ 이상인 정수 $k$에서 $(\varphi \ast \mathbf{1})(p^k) = p^k$임을 $k$에 대한 귀납으로 보인다. (닫힘)의 (3)의 (i)에 의해 $(\varphi \ast \mathbf{1})(p^k) = 1 + \sum_{j=1}^{k} \varphi(p^j)$이다. $k = 0$이면 이것은 $1 + 0 = 1 = p^0$이다. $k$에서 $1 + \sum_{j=1}^{k} \varphi(p^j) = p^k$라 하면 [[finite-sum-of-reals|실수의 유한 합]]의 (3)과 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해
$$
\begin{aligned}
&1 + \sum_{j=1}^{k+1} \varphi(p^j) \\
&\quad = p^k + \varphi(p^{k+1}) \\
&\quad = p^k + (p^{k+1} - p^k) = p^{k+1}
\end{aligned}
$$
이다.

(1)과 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (2), (1)에 의해 $\varphi$, $\mathbf{1}$, $\operatorname{id}$는 곱셈적이고, 모든 소수 $p$와 자연수 $k$에서 $(\varphi \ast \mathbf{1})(p^k) = p^k = \operatorname{id}(p^k)$이므로 (닫힘)의 (3)의 (ii)에 의해 $\varphi \ast \mathbf{1} = \operatorname{id}$이다. [[dirichlet-convolution|디리클레 곱]]의 (1)의 (iii)에 의해 $(\varphi \ast \mathbf{1})(n) = \sum_{d \mid n} \varphi(d)$이다.

**(3)** (2)는 [[mobius-inversion|뫼비우스 반전]]의 (2)의 (i)을 $f = \varphi$, $F = \operatorname{id}$에 쓴 것이므로, 같은 (2)의 (ii)에 의해 $\varphi = \mu \ast \operatorname{id}$이고 $\varphi(n) = \sum_{d \mid n} \mu(d)\operatorname{id}(n/d) = \sum_{d \mid n} \mu(d)\, n/d$이다.
:::

## 예시와 반례

:::example[n = 12]
$12$의 양의 약수 $1, 2, 3, 4, 6, 12$에서 $\varphi$는 $1, 1, 2, 2, 2, 4$이고 합은 $12$입니다. (3)으로 $\varphi(12)$를 구하면, $\mu(1), \mu(2), \mu(3), \mu(4), \mu(6), \mu(12)$가 $1, -1, -1, 0, 1, 0$이므로
$$
\begin{aligned}
\varphi(12) &= 12 - 6 - 4 + 0 + 2 + 0 \\
&= 4
\end{aligned}
$$
이고, 실제로 $12$ 이하에서 $12$와 서로소인 수는 $1, 5, 7, 11$의 넷입니다.
:::

:::counterexample[약수가 아닌 수까지 더하면]
(2)의 합은 $n$의 약수에 걸친 것입니다. $n = 4$에서 $4$ 이하의 모든 $k$에 걸쳐 더하면 $\varphi(1) + \varphi(2) + \varphi(3) + \varphi(4) = 1 + 1 + 2 + 2 = 6 \ne 4$이고, 약수 $1, 2, 4$에서만 더하면 $1 + 1 + 2 = 4$입니다.
:::

## 확인 질문

:::check[소수 $p$에서 (3)의 식으로 $\varphi(p^2)$를 구하면?]
$p^2$의 양의 약수는 $1, p, p^2$이고 $\mu$는 차례로 $1, -1, 0$이므로 $\varphi(p^2) = p^2 - p + 0 = p^2 - p$입니다. 소수의 거듭제곱의 오일러 피 함수가 주는 값 $p^2 - p$와 같습니다.
:::

:::check[$\sum_{d \mid 30} \varphi(d)$는?]
(2)에 의해 $30$입니다. 직접 더하면 약수 $1, 2, 3, 5, 6, 10, 15, 30$에서 $1 + 1 + 2 + 4 + 2 + 4 + 8 + 8 = 30$입니다.
:::
