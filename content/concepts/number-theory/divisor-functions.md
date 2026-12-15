---
title: 약수의 개수와 합
title_en: The Number and the Sum of Divisors
aliases: [약수 함수, 약수의 개수 함수, 약수의 합 함수, divisor function, number of divisors, sum of divisors, d(n), σ₁(n)]
kind: definition
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 약수의 개수 d(n) 과 약수의 합 σ₁(n) 을 디리클레 곱 𝟏 ∗ 𝟏 과 id ∗ 𝟏 로 정의하고, d(n) 이 n 의 양의 약수의 개수이고 σ₁(n) 이 그 합임을 보인다. 둘 다 곱셈적이고 소수의 거듭제곱에서 d(pᵏ) = k + 1, (p − 1)σ₁(pᵏ) = p^{k+1} − 1 이다. 앞부분 합은 Σ_{n≤x} d(n) = Σ_{k≤x} ⌊x/k⌋ 와 Σ_{n≤x} σ₁(n) = Σ_{k≤x} k⌊x/k⌋ 로 바꿔 쓸 수 있다.
requires: [finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, prime-power-divisors, real-number-arithmetic, floor-function, finite-sum-of-reals, sum-over-a-finite-set, arithmetic-function, divisor-pairs, dirichlet-convolution, multiplicative-functions-closed-under-convolution]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 数论基础 (basic.md), 积性函数 소절의 例子 basic.md:419; 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 例子 dirichlet.md:22–32; 莫比乌斯反演 (mobius.md), 莫比乌斯反演 절의 例子 mobius.md:136–140; 狄利克雷双曲线法 (hyperbola.md), Dirichlet 双曲线法 절 hyperbola.md:35–39
    checked: original
    note: "출처는 약수 함수 σ_k(n) = Σ_{d|n} dᵏ 를 곱셈적 함수의 예로 들고 'σ₀(n) 은 흔히 d(n) 또는 τ(n), σ₁(n) 은 σ(n) 으로 줄여 쓴다'고 적는다(basic.md:419). 이 항목은 d(n) 과 σ₁(n) 을 쓴다. 출처는 τ = 1 ∗ 1, σ = id ∗ 1 을 디리클레 곱의 예로 적는다(dirichlet.md:22–32). 이 항목은 이것을 정의로 삼고, '약수의 개수'와 '약수의 합'이라는 뜻은 (1)로 증명한다. 출처는 σ_k = 1 ∗ id_k 를 반전해 n^k = Σ_{d|n} μ(n/d)σ_k(d) 를 얻는다(mobius.md:136–140). 이 항목은 k = 0, 1 만 다루고 그 반전은 진술하지 않는다. (4)는 출처의 쌍곡선법 식 H(n) = Σ_{x≤n} f(x)G(⌊n/x⌋)(hyperbola.md:35–39)에 f = 1, g = 1 과 f = id, g = 1 을 넣은 꼴이다. (3)의 소수의 거듭제곱에서의 값은 출처가 σ_k 의 오일러 곱의 p 인자를 1 + (1 + p^k)/p^s + (1 + p^k + p^{2k})/p^{2s} + … 로 적는 것(dirichlet.md:297–301)의 k = 0, 1 인 계수와 같고, 출처의 例题 풀이는 σ_0 이 곱셈적이라는 것과 소수의 거듭제곱에서 σ_0(p^{e₁}p^{e₂}) = 1 + e₁ + e₂ 를 쓴다(mobius.md:636–639). 출처는 완전 곱셈적 함수의 디리클레 곱이 완전 곱셈적이라고는 할 수 없다고 적고(dirichlet.md:259), 반례 'd 와 σ₁ 은 완전 곱셈적이 아니다'의 d = 𝟏 ∗ 𝟏 은 그 한 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
산술함수, 곱셈적 함수, $\mathbf{1}$, $\operatorname{id}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, $\operatorname{Div}(n)$과 약수 위의 합은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $\ast$는 [[dirichlet-convolution|디리클레 곱]]의 것이다. 이 항목에서 글자 $d$는 아래에서 정의하는 함수의 이름이므로, 약수 위의 합의 첨자로는 $e$를 쓴다($\sum_{e \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 $\sum_{d \mid n}$과 같은 기호이다). 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이고, $p^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 실수의 유한 합 $\sum_{k=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

**정의.** 산술함수
$$
d = \mathbf{1} \ast \mathbf{1}, \qquad \sigma_1 = \operatorname{id} \ast \mathbf{1}
$$
을 각각 **약수의 개수 함수**와 **약수의 합 함수**라 한다. $d(n)$을 $n$의 **약수의 개수**, $\sigma_1(n)$을 $n$의 **약수의 합**이라 한다.

다음이 성립한다. 아래에서 $n$은 자연수, $p$는 소수, $k$는 $0$ 이상인 정수이다.

1. (뜻) $d(n) = \sum_{e \mid n} 1 = |\operatorname{Div}(n)|$이고 $\sigma_1(n) = \sum_{e \mid n} e$이다.
2. (곱셈성) $d$와 $\sigma_1$은 곱셈적이다.
3. (소수의 거듭제곱에서의 값) $d(p^k) = k + 1$이고
   $$
   \sigma_1(p^k) = 1 + \sum_{j=1}^{k} p^j
   $$
   이며, $(p - 1)\,\sigma_1(p^k) = p^{k+1} - 1$이다.
4. (앞부분 합) $x$가 $0 \le x$인 실수이면
   $$
   \begin{aligned}
   \sum_{n=1}^{\lfloor x \rfloor} d(n) &= \sum_{k=1}^{\lfloor x \rfloor} \left\lfloor \frac{x}{k} \right\rfloor, \\
   \sum_{n=1}^{\lfloor x \rfloor} \sigma_1(n) &= \sum_{k=1}^{\lfloor x \rfloor} k \left\lfloor \frac{x}{k} \right\rfloor
   \end{aligned}
   $$
   이다. 오른쪽의 항은 $1 \le k \le \lfloor x \rfloor$에서 정해진 것이다. 특히 $N$이 자연수이면 $\sum_{n=1}^{N} d(n) = \sum_{k=1}^{N} \lfloor N/k \rfloor$이다.
:::

:::english
Arithmetic functions, multiplicative functions, $\mathbf{1}$ and $\operatorname{id}$ are as in the entry on arithmetic and multiplicative functions; $\operatorname{Div}(n)$ and sums over divisors are as in the entry on divisor pairs; and the Dirichlet convolution $\ast$ is as in the entry on Dirichlet convolution. In this entry the letter $d$ is the name of the function defined below, so we use $e$ as the index of sums over divisors ($\sum_{e \mid n}$ is the same symbol as $\sum_{d \mid n}$ of the entry on divisor pairs). The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements, $p^k$ is as in the entry on divisors that are prime powers, the floor $\lfloor x \rfloor$ is as in the entry on the floor function, and finite sums of reals $\sum_{k=1}^{N}$ are as in the entry on finite sums of reals.

**Definition.** The arithmetic functions
$$
d = \mathbf{1} \ast \mathbf{1}, \qquad \sigma_1 = \operatorname{id} \ast \mathbf{1}
$$
are called the **number-of-divisors function** and the **sum-of-divisors function**. We call $d(n)$ the **number of divisors** of $n$ and $\sigma_1(n)$ the **sum of divisors** of $n$.

The following hold. Below, $n$ is a natural number, $p$ is a prime and $k$ is an integer with $k \ge 0$.

1. (Meaning) $d(n) = \sum_{e \mid n} 1 = |\operatorname{Div}(n)|$ and $\sigma_1(n) = \sum_{e \mid n} e$.
2. (Multiplicativity) $d$ and $\sigma_1$ are multiplicative.
3. (Values at prime powers) $d(p^k) = k + 1$,
   $$
   \sigma_1(p^k) = 1 + \sum_{j=1}^{k} p^j,
   $$
   and $(p - 1)\,\sigma_1(p^k) = p^{k+1} - 1$.
4. (Partial sums) If $x$ is a real number with $0 \le x$, then
   $$
   \begin{aligned}
   \sum_{n=1}^{\lfloor x \rfloor} d(n) &= \sum_{k=1}^{\lfloor x \rfloor} \left\lfloor \frac{x}{k} \right\rfloor, \\
   \sum_{n=1}^{\lfloor x \rfloor} \sigma_1(n) &= \sum_{k=1}^{\lfloor x \rfloor} k \left\lfloor \frac{x}{k} \right\rfloor.
   \end{aligned}
   $$
   The terms on the right are given for $1 \le k \le \lfloor x \rfloor$. In particular, if $N$ is a natural number, then $\sum_{n=1}^{N} d(n) = \sum_{k=1}^{N} \lfloor N/k \rfloor$.
:::

## 직관

$n$의 약수는 소수의 거듭제곱 조각마다 지수를 하나씩 고르는 것으로 만들어집니다. $p^k$의 약수는 $1, p, \dots, p^k$의 $k + 1$개이고, 서로소인 조각끼리는 고른 것을 곱하면 되므로 개수는 곱해지고 합도 곱해집니다. 이것이 (2)와 (3)이고, 디리클레 곱으로는 곱셈적 함수 $\mathbf{1}$, $\operatorname{id}$와 $\mathbf{1}$의 곱이 곱셈적이라는 한 줄입니다.

(4)는 "$x$ 이하인 각 $n$의 약수를 모두 세는 것"을 "$x$ 이하인 각 $k$가 몇 개의 $n$을 나누는가"로 바꿔 세는 것입니다. $k$의 배수 가운데 $x$ 이하인 것은 $\lfloor x/k \rfloor$개입니다.

## 증명

:::proof
(곱)은 [[dirichlet-convolution|디리클레 곱]]의 번호이고, (닫힘)은 [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 번호이며, 유한집합 위의 합의 번호는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**(1)** (곱)의 (1)의 (iii)을 $f = \mathbf{1}$과 $f = \operatorname{id}$에 쓰면 $d(n) = \sum_{e \mid n} 1$, $\sigma_1(n) = \sum_{e \mid n} e$이다($\sigma_1 = \operatorname{id} \ast \mathbf{1}$). 약수 위의 합은 $\operatorname{Div}(n)$ 위의 합이므로 유한집합 위의 합의 (4)의 (iv)에 의해 $\sum_{e \in \operatorname{Div}(n)} 1 = |\operatorname{Div}(n)|$이다.

**(2)** [[arithmetic-function|산술함수와 곱셈적 함수]]의 (2)와 (1)에 의해 $\mathbf{1}$과 $\operatorname{id}$는 곱셈적이므로, (닫힘)의 (3)의 (i)에 의해 $d = \mathbf{1} \ast \mathbf{1}$과 $\sigma_1 = \operatorname{id} \ast \mathbf{1}$은 곱셈적이다.

**(3)** (닫힘)의 (3)의 (i)을 $f = \mathbf{1}$에 쓰면 $d(p^k) = 1 + \sum_{j=1}^{k} 1$이고, 유한집합 위의 합의 (2)의 (i)과 (4)의 (iv), [[finite-set|유한집합]]의 (F2)에 의해 $\sum_{j=1}^{k} 1 = k$이므로 $d(p^k) = 1 + k$이다. $f = \operatorname{id}$에 쓰면 $\sigma_1(p^k) = 1 + \sum_{j=1}^{k} p^j$이다.

$(p - 1)\sigma_1(p^k) = p^{k+1} - 1$을 $k$에 대한 귀납으로 보인다. $k = 0$이면 $\sigma_1(1) = 1 + 0 = 1$이고(빈 합) $(p - 1) \cdot 1 = p^1 - 1$이다. $k$에서 성립하면 [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 $\sigma_1(p^{k+1}) = \sigma_1(p^k) + p^{k+1}$이므로, (K3)과 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&(p - 1)\,\sigma_1(p^{k+1}) \\
&\quad = p^{k+1} - 1 + (p - 1)p^{k+1} \\
&\quad = p^{k+1} - 1 + p^{k+2} - p^{k+1} \\
&\quad = p^{k+2} - 1
\end{aligned}
$$
이다.

**(4)** (곱)의 (7)의 둘째 식을 $f = \mathbf{1}$과 $f = \operatorname{id}$에 쓰고 (1)을 쓰면 두 등식을 얻는다(왼쪽의 항은 실수의 유한 합의 (4)로 바꾼다). $N$이 자연수이면 바닥 함수의 (1)에 의해 $\lfloor N \rfloor = N$이다($N \le N < N + 1$).
:::

## 예시와 반례

:::example[12 와 72]
$12$의 양의 약수는 $1, 2, 3, 4, 6, 12$이므로 $d(12) = 6$, $\sigma_1(12) = 28$입니다. (2)와 (3)으로 구하면 $12 = 4 \cdot 3$에서 $d(12) = d(2^2)\,d(3) = 3 \cdot 2 = 6$이고 $\sigma_1(12) = (1 + 2 + 4)(1 + 3) = 28$입니다. $72 = 2^3 \cdot 3^2$에서는 $d(72) = 4 \cdot 3 = 12$, $\sigma_1(72) = 15 \cdot 13 = 195$입니다.
:::

:::counterexample[d 와 σ₁ 은 완전 곱셈적이 아니다]
$d(4) = 3$이지만 $d(2)\,d(2) = 4$이고, $\sigma_1(4) = 7$이지만 $\sigma_1(2)\,\sigma_1(2) = 9$입니다. (2)의 곱셈성은 서로소인 두 수에서만 값이 곱이 된다는 것입니다.
:::

## 확인 질문

:::check[$N = 10$에서 (4)의 첫째 식의 양변은?]
$d(1), \dots, d(10)$은 $1, 2, 2, 3, 2, 4, 2, 4, 3, 4$이고 합은 $27$입니다. 오른쪽은 $10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27$입니다.
:::

:::check[$d(n) = 2$인 자연수 $n$은?]
(1)에 의해 $d(n) = 2$는 $n$의 양의 약수가 정확히 두 개라는 뜻입니다. $n = 1$이면 $d(1) = 1$이고, $n \ge 2$이면 $1$과 $n$이 서로 다른 두 약수이므로 다른 약수가 없다는 뜻, 곧 $n$이 소수라는 뜻입니다.
:::
