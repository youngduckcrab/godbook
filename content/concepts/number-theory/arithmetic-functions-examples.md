---
title: 산술함수의 예
title_en: Examples of Arithmetic Functions
aliases: [μ, d, σ₁, φ 의 값표, values of arithmetic functions, examples of Dirichlet convolution]
kind: proposition
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 1 부터 12 까지의 자연수에서 뫼비우스 함수 μ, 약수의 개수 d, 약수의 합 σ₁, 오일러 피 함수 φ 의 값을 소수의 거듭제곱에서의 값과 곱셈성으로 구하고, x = 10 에서 Σ μ(n)⌊10/n⌋ = 1 과 Σ d(n) = 27, n = 12 에서 σ₁ 의 뫼비우스 반전, Σ_{n≤12} μ(n) = −2 를 확인한다.
requires: [prime-number, prime-power-divisors, squarefree-number, real-number-arithmetic, floor-function, finite-sum-of-reals, euler-phi-function, euler-phi-of-prime-power, arithmetic-function, divisor-pairs, dirichlet-convolution, mobius-function, mobius-inversion, divisor-functions, sum-of-euler-phi-over-divisors]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 例子 dirichlet.md:15–38; 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 例子 mobius.md:130–140, 拓展形式 소절의 拓展四 mobius.md:272–300
    checked: original
    note: "출처의 dirichlet.md 例子는 ε = μ ∗ 1, τ = 1 ∗ 1, σ = id ∗ 1, φ = id ∗ μ 를 들고(dirichlet.md:15–38), mobius.md 例子는 φ 와 σ_k 의 반전 n^k = Σ_{d|n} μ(n/d)σ_k(d) 를 적는다(mobius.md:130–140). 이 항목의 (3)은 그 반전의 k = 1, n = 12 인 경우이다. (2)의 첫 등식은 출처 拓展四(mobius.md:272–300)에 G = 1 을 넣은 식 Σ_{n≤x} μ(n)⌊x/n⌋ = 1 의 x = 10 인 경우이다. (2)의 둘째 등식과 예시 '(2)의 둘째 합을 바닥으로 세기'는 출처의 쌍곡선법 식 H(n) = Σ_{x=1}^n f(x)G(⌊n/x⌋)(hyperbola.md:35–39)에 f = g = 1, n = 10 을 넣은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
$\mu$는 [[mobius-function|뫼비우스 함수]]의 것이고, $d$와 $\sigma_1$은 [[divisor-functions|약수의 개수와 합]]의 것이며, $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

다음이 성립한다.

1. ($12$까지의 값) $n = 1, \dots, 12$에서 네 함수의 값은 다음과 같다.

   | $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
   |---|---|---|---|---|---|---|---|---|---|---|---|---|
   | $\mu(n)$ | 1 | −1 | −1 | 0 | −1 | 1 | −1 | 0 | 0 | 1 | −1 | 0 |
   | $d(n)$ | 1 | 2 | 2 | 3 | 2 | 4 | 2 | 4 | 3 | 4 | 2 | 6 |
   | $\sigma_1(n)$ | 1 | 3 | 4 | 7 | 6 | 12 | 8 | 15 | 13 | 18 | 12 | 28 |
   | $\varphi(n)$ | 1 | 1 | 2 | 2 | 4 | 2 | 6 | 4 | 6 | 4 | 10 | 4 |

2. ($x = 10$에서의 앞부분 합)
   $$
   \begin{aligned}
   \sum_{n=1}^{10} \mu(n) \left\lfloor \frac{10}{n} \right\rfloor &= 1, \\
   \sum_{n=1}^{10} d(n) &= 27
   \end{aligned}
   $$
   이다.
3. ($\sigma_1$의 반전) $\sum_{e \mid 12} \mu(e)\, \sigma_1(12/e) = 12$이다.
4. ($\mu$의 앞부분 합) $\sum_{n=1}^{12} \mu(n) = -2$이다.
:::

:::english
$\mu$ is as in the entry on the Möbius function, $d$ and $\sigma_1$ are as in the entry on the number and the sum of divisors, and $\varphi$ is as in the entry on Euler's phi function. The floor $\lfloor x \rfloor$ is as in the entry on the floor function, and finite sums of reals are as in the entry on finite sums of reals.

The following hold.

1. (Values up to $12$) For $n = 1, \dots, 12$ the values of the four functions are as follows.

   | $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
   |---|---|---|---|---|---|---|---|---|---|---|---|---|
   | $\mu(n)$ | 1 | −1 | −1 | 0 | −1 | 1 | −1 | 0 | 0 | 1 | −1 | 0 |
   | $d(n)$ | 1 | 2 | 2 | 3 | 2 | 4 | 2 | 4 | 3 | 4 | 2 | 6 |
   | $\sigma_1(n)$ | 1 | 3 | 4 | 7 | 6 | 12 | 8 | 15 | 13 | 18 | 12 | 28 |
   | $\varphi(n)$ | 1 | 1 | 2 | 2 | 4 | 2 | 6 | 4 | 6 | 4 | 10 | 4 |

2. (Partial sums at $x = 10$)
   $$
   \begin{aligned}
   \sum_{n=1}^{10} \mu(n) \left\lfloor \frac{10}{n} \right\rfloor &= 1, \\
   \sum_{n=1}^{10} d(n) &= 27.
   \end{aligned}
   $$
3. (Inversion of $\sigma_1$) $\sum_{e \mid 12} \mu(e)\, \sigma_1(12/e) = 12$.
4. (A partial sum of $\mu$) $\sum_{n=1}^{12} \mu(n) = -2$.
:::

## 직관

앞 항목들의 일반 사실을 작은 수에서 직접 따라가 보는 항목입니다. 모든 값은 소수의 거듭제곱에서의 값 몇 개와 곱셈성만으로 나옵니다. $12$ 이하의 자연수는 $1$, 소수 $2, 3, 5, 7, 11$, 소수의 거듭제곱 $4, 8, 9$, 그리고 서로소인 두 조각의 곱 $6 = 2 \cdot 3$, $10 = 2 \cdot 5$, $12 = 4 \cdot 3$뿐이기 때문입니다.

(2)의 두 합은 [[mobius-function|뫼비우스 함수]]의 (5)와 [[divisor-functions|약수의 개수와 합]]의 (4)를 $x = 10$에서 본 것이고, (3)은 $\sigma_1 = \operatorname{id} \ast \mathbf{1}$을 [[mobius-inversion|뫼비우스 반전]]으로 되돌려 $\operatorname{id}(12) = 12$를 얻는 것입니다. (4)는 $1$부터 $N$까지의 $\mu(n)$의 합이 약수 위의 합과 달리 $0$이 아닐 수 있음을 보여 줍니다.

## 증명

:::proof
(뫼)는 [[mobius-function|뫼비우스 함수]], (약)은 [[divisor-functions|약수의 개수와 합]]의 번호이다.

**(1)** 아래에서 $p$는 소수이다.

- $n = 1$: (뫼)의 (3)과 (약)의 (3)($k = 0$)에 의해 $\mu(1) = 1$, $d(1) = 1$, $\sigma_1(1) = 1$이고, [[euler-phi-function|오일러 피 함수]]의 (3)에 의해 $\varphi(1) = 1$이다.
- 소수 $p = 2, 3, 5, 7, 11$: (뫼)의 (3)에 의해 $\mu(p) = -1$이고, (약)의 (3)에 의해 $d(p) = 2$, $\sigma_1(p) = 1 + p$이며, 오일러 피 함수의 (4)에 의해 $\varphi(p) = p - 1$이다.
- $4 = 2^2$, $8 = 2^3$, $9 = 3^2$: (뫼)의 (3)에 의해 $\mu$는 $0$이다. (약)의 (3)에 의해 $d(4) = 3$, $d(8) = 4$, $d(9) = 3$이고 $\sigma_1(4) = 1 + 2 + 4 = 7$, $\sigma_1(8) = 15$, $\sigma_1(9) = 1 + 3 + 9 = 13$이다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(4) = 4 - 2 = 2$, $\varphi(8) = 8 - 4 = 4$, $\varphi(9) = 9 - 3 = 6$이다.
- $6 = 2 \cdot 3$, $10 = 2 \cdot 5$, $12 = 4 \cdot 3$: 두 인수는 서로소이고 네 함수는 곱셈적이므로((뫼)의 (2), (약)의 (2), [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (1)) 값은 위에서 구한 두 인수의 값의 곱이다. 예를 들어 $\sigma_1(12) = \sigma_1(4)\,\sigma_1(3) = 7 \cdot 4 = 28$이고 $\mu(10) = (-1)(-1) = 1$이다. 나머지 값도 같은 곱으로 표의 값이 된다.

**(2)** 첫째 합은 $10\mu(1) + 5\mu(2) + 3\mu(3) + 2\mu(4) + 2\mu(5) + \mu(6) + \mu(7) + \mu(8) + \mu(9) + \mu(10)$이고($\lfloor 10/n \rfloor$은 [[floor-function|바닥 함수]]의 (1)의 특징으로 정한다. 예를 들어 $3 \le 10/3 < 4$이므로 $\lfloor 10/3 \rfloor = 3$), (1)의 값을 넣으면 $10 - 5 - 3 + 0 - 2 + 1 - 1 + 0 + 0 + 1 = 1$이다. 둘째 합은 (1)의 표에서 $1 + 2 + 2 + 3 + 2 + 4 + 2 + 4 + 3 + 4 = 27$이다.

**(3)** $12$의 양의 약수 $e = 1, 2, 3, 4, 6, 12$에서 $\mu(e)$는 $1, -1, -1, 0, 1, 0$이고 $\sigma_1(12/e)$는 $28, 12, 7, 4, 3, 1$이므로 합은 $28 - 12 - 7 + 0 + 3 + 0 = 12$이다.

**(4)** (1)의 표에서 $1 - 1 - 1 + 0 - 1 + 1 - 1 + 0 + 0 + 1 - 1 + 0 = -2$이다.
:::

## 예시와 반례

:::example[(2)의 둘째 합을 바닥으로 세기]
(약)의 (4)에 의해 $\sum_{n=1}^{10} d(n) = \sum_{k=1}^{10} \lfloor 10/k \rfloor = 10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$로, 표에서 더한 값과 같습니다.
:::

:::counterexample[N = 12 에서 μ 의 앞부분 합]
약수 위의 합 $\sum_{e \mid n} \mu(e)$는 $n \ge 2$이면 늘 $0$이지만, $1$부터 $N$까지의 합 $\sum_{n=1}^{N} \mu(n)$은 $N \ge 2$여도 $0$이라는 보장이 없습니다. (4)에 의해 $N = 12$에서 $-2$입니다. $N = 2$에서는 $1 - 1 = 0$이어서, $0$이 되는 $N$도 있습니다.
:::

## 확인 질문

:::check[(3)과 같은 계산을 $n = 6$에서 하면?]
$\mu(1)\sigma_1(6) + \mu(2)\sigma_1(3) + \mu(3)\sigma_1(2) + \mu(6)\sigma_1(1) = 12 - 4 - 3 + 1 = 6$입니다.
:::

:::check[표에서 $\sigma_1(n) = 2n$인 $n$은?]
$\sigma_1(6) = 12 = 2 \cdot 6$이고, 표의 다른 $n$에서는 $\sigma_1(n) \ne 2n$입니다. $6$처럼 약수의 합이 자기 자신의 두 배인 수를 완전수라 부릅니다.
:::
