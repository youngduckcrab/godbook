---
title: 뫼비우스 함수
title_en: The Möbius Function
aliases: [뫼비우스 뮤 함수, Möbius function, Mobius function, mu function]
kind: definition
field: number-theory
msc: ["11A25"]
level: undergrad
proof: full
summary: 뫼비우스 함수 μ 를 상수함수 𝟏 의 디리클레 역으로 정의한다. μ 는 곱셈적이고, 약수 위의 합 Σ_{d|n} μ(d) 는 n = 1 에서 1, 나머지에서 0 이다. 소수 p 에서 μ(p) = −1, k ≥ 2 이면 μ(pᵏ) = 0 이고, 제곱 인수가 없는 수 n 에서는 소인수가 k 개이면 μ(n) = (−1)ᵏ, 그렇지 않은 n 에서는 μ(n) = 0 이다. x ≥ 1 이면 Σ_{n≤x} μ(n)⌊x/n⌋ = 1 이다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, strong-induction, divisibility, divisibility-is-transitive, euclids-lemma, prime-power-divisors, squarefree-number, real-number-arithmetic, real-function-space, floor-function, finite-sum-of-reals, sum-over-a-finite-set, arithmetic-function, divisor-pairs, dirichlet-convolution, multiplicative-functions-closed-under-convolution]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 莫比乌斯反演 (mobius.md), 莫比乌斯函数 절의 정의 mobius.md:7–24, 性质 소절 mobius.md:26–50, 拓展形式 소절의 拓展四 mobius.md:272–300; 数论基础 (basic.md), 积性函数 소절의 例子 basic.md:421; 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 例子 dirichlet.md:16–20
    checked: original
    note: "출처는 μ 를 'n = 1 이면 1, 1 보다 큰 제곱수로 나누어떨어지면 0, 서로 다른 소수 k 개의 곱이면 (−1)ᵏ' 로 정의하고(mobius.md:11–24, basic.md:421 도 같다), '정의로부터 쉽게 확인된다'며 곱셈적이지만 완전 곱셈적은 아니라고 적은 뒤(mobius.md:28), Σ_{d|n} μ(d) = [n = 1] 을 이항정리로 증명하고(mobius.md:30–48) '곧 μ 는 상수함수 1 의 디리클레 역'이라 적는다(mobius.md:50; dirichlet.md:16–20 의 ε = μ ∗ 1 과 같다). 이 항목은 순서를 거꾸로 한다. μ 를 𝟏 의 디리클레 역으로 정의하므로 (1)은 정의에서 바로 나오고, 곱셈성 (2)는 곱셈적 함수의 디리클레 역이 곱셈적이라는 것으로, 출처가 정의로 삼은 값 (4)는 소수의 거듭제곱에서의 값 (3)과 곱셈성으로 증명한다. 이항정리는 쓰지 않는다. 출처의 '서로 다른 소수 k 개의 곱'을 이 항목은 '소인수 전체의 집합이 원소를 k 개 갖는 제곱 인수가 없는 수'로 진술한다. (5)는 출처의 拓展四(mobius.md:272–300, [1, ∞) 위의 함수 F, G 에 대해 F(x) = Σ_{n≤x} G(x/n) 이면 G(x) = Σ_{n≤x} μ(n)F(x/n))에 G = 1, F(x) = ⌊x⌋ 를 넣은 꼴이다. 이 항목은 拓展四를 거치지 않고 디리클레 곱의 앞부분 합 공식으로 증명한다. 반례 '곱셈적이지만 완전 곱셈적이지 않은 μ'의 결론은 출처가 mobius.md:28 에 적는 '완전 곱셈적은 아니다'와 같다. 출처의 dirichlet.md 는 μ 를 '상수함수의 디리클레 역'이라 부르고(dirichlet.md:274), μ 의 Bell 급수를 1 − x 로 적는다(dirichlet.md:345–347). 이것은 (3)의 μ(1) = 1, μ(p) = −1, μ(p^k) = 0(k ≥ 2)과 같은 값이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
산술함수, 곱셈적 함수, $\mathbf{1}$, $\mathbf{e}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이고, $\operatorname{Div}(n)$과 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이며, 디리클레 곱 $\ast$와 디리클레 역은 [[dirichlet-convolution|디리클레 곱]]의 것이다. 제곱 인수가 없는 수와 소인수는 [[squarefree-number|제곱 인수가 없는 수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $(-1)^k$, $p^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 실수의 유한 합 $\sum_{n=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

**정의.** $\mathbf{1}(1) = 1 \ne 0$이므로 [[dirichlet-convolution|디리클레 곱]]의 (6)의 (ii)에 의해 $\mathbf{1}$의 디리클레 역이 하나 있다. 그것을 $\mu$로 쓰고 **뫼비우스 함수**(Möbius function)라 한다. 곧 $\mu$는 $\mathbf{1} \ast \mu = \mathbf{e}$인 하나뿐인 산술함수이다.

자연수 $n$의 소인수 전체의 집합은 $\{1, \dots, n\}$의 부분집합이므로 유한집합이다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $p$는 소수이다.

1. (약수 위의 합) $\mu \ast \mathbf{1} = \mathbf{1} \ast \mu = \mathbf{e}$이다. 곧
   $$
   \sum_{d \mid n} \mu(d) = \begin{cases} 1 & n = 1 \\ 0 & n \ge 2 \end{cases}
   $$
   이다.
2. (곱셈성) $\mu$는 곱셈적이다.
3. (소수의 거듭제곱에서의 값) $\mu(1) = 1$이고 $\mu(p) = -1$이며, $k \ge 2$인 모든 정수 $k$에서 $\mu(p^k) = 0$이다.
4. (모든 자연수에서의 값)
   - (i) $n$이 제곱 인수가 없는 수이고 $n$의 소인수 전체의 집합이 원소를 $k$개 가지면 $\mu(n) = (-1)^k$이다.
   - (ii) $n$이 제곱 인수가 없는 수가 아니면 $\mu(n) = 0$이다.
   - (iii) 따라서 $\mu(n)$은 $-1$, $0$, $1$ 가운데 하나이고 $|\mu(n)| \le 1$이다.
5. (바닥을 곱한 앞부분 합) $x$가 $1 \le x$인 실수이면
   $$
   \sum_{n=1}^{\lfloor x \rfloor} \mu(n) \left\lfloor \frac{x}{n} \right\rfloor = 1
   $$
   이다. 오른쪽 합의 항은 $1 \le n \le \lfloor x \rfloor$에서 정해진 $\mu(n) \lfloor x/n \rfloor$이다. $0 \le x < 1$이면 왼쪽은 빈 합 $0$이다.
:::

:::english
Arithmetic functions, multiplicative functions, $\mathbf{1}$ and $\mathbf{e}$ are as in the entry on arithmetic and multiplicative functions; $\operatorname{Div}(n)$ and $\sum_{d \mid n}$ are as in the entry on divisor pairs; the Dirichlet convolution $\ast$ and the Dirichlet inverse are as in the entry on Dirichlet convolution. Squarefree numbers and prime factors are as in the entry on squarefree numbers, and integer powers $(-1)^k$, $p^k$ for integers $k \ge 0$ are as in the entry on divisors that are prime powers. Finite sets and numbers of elements are as in the entries on finite sets and on the uniqueness of the number of elements, the floor $\lfloor x \rfloor$ is as in the entry on the floor function, and finite sums of reals $\sum_{n=1}^{N}$ are as in the entry on finite sums of reals.

**Definition.** Since $\mathbf{1}(1) = 1 \ne 0$, by (6)(ii) of the entry on Dirichlet convolution $\mathbf{1}$ has exactly one Dirichlet inverse. We denote it by $\mu$ and call it the **Möbius function**. That is, $\mu$ is the unique arithmetic function with $\mathbf{1} \ast \mu = \mathbf{e}$.

The set of all prime factors of a natural number $n$ is a subset of $\{1, \dots, n\}$, hence a finite set.

The following hold. Below, $n$ is a natural number and $p$ is a prime.

1. (Sum over divisors) $\mu \ast \mathbf{1} = \mathbf{1} \ast \mu = \mathbf{e}$. That is,
   $$
   \sum_{d \mid n} \mu(d) = \begin{cases} 1 & n = 1 \\ 0 & n \ge 2. \end{cases}
   $$
2. (Multiplicativity) $\mu$ is multiplicative.
3. (Values at prime powers) $\mu(1) = 1$, $\mu(p) = -1$, and $\mu(p^k) = 0$ for every integer $k \ge 2$.
4. (Values at all natural numbers)
   - (i) If $n$ is squarefree and the set of all prime factors of $n$ has $k$ elements, then $\mu(n) = (-1)^k$.
   - (ii) If $n$ is not squarefree, then $\mu(n) = 0$.
   - (iii) Hence $\mu(n)$ is one of $-1$, $0$, $1$, and $|\mu(n)| \le 1$.
5. (Partial sums weighted by floors) If $x$ is a real number with $1 \le x$, then
   $$
   \sum_{n=1}^{\lfloor x \rfloor} \mu(n) \left\lfloor \frac{x}{n} \right\rfloor = 1.
   $$
   The terms of the sum are $\mu(n) \lfloor x/n \rfloor$, given for $1 \le n \le \lfloor x \rfloor$. If $0 \le x < 1$, the left-hand side is the empty sum $0$.
:::

## 직관

$\mu$는 "약수 위에서 더하기"를 되돌리는 함수입니다. 산술함수 $f$에서 $f \ast \mathbf{1}$, 곧 $n$에서 $\sum_{d \mid n} f(d)$를 만드는 것이 약수 위의 더하기이고, $\mathbf{1} \ast \mu = \mathbf{e}$이므로 거기에 $\mu$를 디리클레 곱하면 결합법칙에 의해 $f$로 돌아옵니다. 이것이 뫼비우스 반전이고, 바로 다음 항목에서 증명합니다.

값은 소수의 거듭제곱에서 정해집니다. $\sum_{d \mid p^k} \mu(d)$는 $\mu(1) + \mu(p) + \dots + \mu(p^k)$이고 $k \ge 1$이면 $0$이어야 하므로, $\mu(p) = -1$이 되고 그 다음부터는 더할 것이 남지 않아 $\mu(p^2) = \mu(p^3) = \dots = 0$이 됩니다. 곱셈성으로 이 값들을 서로소인 조각에 나눠 곱하면 (4)가 나옵니다. 같은 소수가 두 번 들어가는 순간 그 조각이 $0$이 되어 전체가 $0$입니다.

(5)는 곱이 $x$ 이하인 쌍 $(n, m)$ 위의 $\mu(n)$의 합을 두 가지로 묶은 것입니다. 첫째 성분 $n$마다 묶으면 $m$이 $\lfloor x/n \rfloor$개여서 왼쪽이 되고, 곱 $nm$마다 묶으면 (1)에 의해 곱이 $2$ 이상인 묶음은 모두 $0$이 되고, 곱이 $1$인 쌍 $(1, 1)$의 값 $\mu(1) = 1$만 남습니다.

## 증명

:::idea
(1)은 정의와 교환법칙, (2)는 곱셈적 함수의 디리클레 역이 곱셈적이라는 것입니다. (3)은 (1)을 $p^k$에서 펼친 식에서 $k$에 대한 귀납입니다. (4)는 제곱 인수가 없는 수에서 소수 하나를 떼어 내는 강한 귀납과, 그렇지 않은 수에서 $p^r$($r \ge 2$)를 떼어 내는 곱셈성입니다. (5)는 디리클레 곱의 앞부분 합 공식에 (1)을 넣습니다.
:::

:::proof
(곱)은 [[dirichlet-convolution|디리클레 곱]]의 번호이고 (산술)은 [[arithmetic-function|산술함수와 곱셈적 함수]]의 번호이며, 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

먼저 정의 바로 뒤의 문장. $p$가 $n$의 소인수이면 $p$는 $n$의 양의 약수이므로 [[prime-number|소수]]의 진술에 의해 $1 \le p \le n$이다. 따라서 소인수 전체의 집합은 $\{1, \dots, n\}$의 부분집합이고 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 유한집합이다.

**(1)** 정의에 의해 $\mathbf{1} \ast \mu = \mathbf{e}$이고 (곱)의 (2)에 의해 $\mu \ast \mathbf{1} = \mathbf{e}$이다. (곱)의 (1)의 (iii)을 $f = \mu$에 쓰면 $(\mu \ast \mathbf{1})(n) = \sum_{d \mid n} \mu(d)$이고, 이것은 $\mathbf{e}(n)$이다.

**(2)** (산술)의 (2)와 (1)에 의해 $\mathbf{1}$은 곱셈적이므로 [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 (2)에 의해 그 디리클레 역 $\mu$는 곱셈적이다.

**(3)** (2)에 의해 $\mu(1) = 1$이다. $k$가 자연수이면 (1)과 (곱)의 (1)의 (ii)($f = \mu$, $g = \mathbf{1}$)에 의해, $p^k \ge 2$이므로([[prime-power-divisors|소수의 거듭제곱인 약수]]의 (2))
$$
\begin{aligned}
0 &= \mathbf{e}(p^k) = \mu(1) + \sum_{j=1}^{k} \mu(p^j) \\
&= 1 + \sum_{j=1}^{k} \mu(p^j)
\end{aligned}
$$
이다. 이것을 (가)라 하자. $k = 1$이면 (가)는 $0 = 1 + \mu(p)$이므로 $\mu(p) = -1$이다. $k \ge 2$이면 [[finite-sum-of-reals|실수의 유한 합]]의 (3)으로 (가)의 끝항을 떼고, $k - 1$에서의 (가)를 쓰면
$$
\begin{aligned}
0 &= 1 + \sum_{j=1}^{k-1} \mu(p^j) + \mu(p^k) \\
&= 0 + \mu(p^k)
\end{aligned}
$$
이므로 $\mu(p^k) = 0$이다.

**(4)** (ii) 먼저 $n$이 제곱 인수가 없는 수가 아니라 하자. [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (i)에 의해 $p^2 \mid n$인 소수 $p$가 있다. 소수의 거듭제곱인 약수의 (5)에 의해 $n = p^r m$이고 $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 있고, $p^2 \mid n$이므로 같은 (5)의 둘째 문장에 의해 $2 \le r$이다. (산술)의 (4)와 이 항목의 (3)에 의해 $\mu(n) = \mu(p^r)\,\mu(m) = 0 \cdot \mu(m) = 0$이다((K9)).

(i) 자연수 $N$마다 명제 $S_N$: "$N$이 제곱 인수가 없는 수이고 그 소인수 전체의 집합이 원소를 $k$개 가지면 $\mu(N) = (-1)^k$이다"를 [[strong-induction|강한 귀납법]]으로 보인다. 소인수 전체의 집합의 원소의 개수는 [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 하나로 정해진다.

기초 단계 $N = 1$: $1$의 양의 약수는 $1$뿐이고 $1$은 소수가 아니므로 소인수 전체의 집합은 공집합이고 [[finite-set|유한집합]]의 (F2)에 의해 $k = 0$이다. (3)에 의해 $\mu(1) = 1 = (-1)^0$이다.

귀납 단계: $N \ge 1$이고 $S_1, \dots, S_N$이 참이라 하고, $n = N + 1$이 제곱 인수가 없는 수이며 그 소인수 전체의 집합 $A$가 원소를 $k$개 갖는다고 하자. $n \ge 2$이므로 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $n$의 소인수 $p$가 있다. 소수의 거듭제곱인 약수의 (5)에 의해 $n = p^r m$, $p \nmid m$인 정수 $r \ge 0$과 자연수 $m$이 있고, $p \mid n$이므로 $r \ge 1$이며, $p^2 \nmid n$(제곱 인수가 없는 수의 (1)의 (i))이므로 같은 (5)에 의해 $r < 2$, 곧 (Z1)에 의해 $r = 1$이다. 따라서 $n = pm$이다.

- $m$은 $n$의 양의 약수이므로 제곱 인수가 없는 수의 (1)의 (ii)에 의해 제곱 인수가 없는 수이다.
- $p \ge 2$이고 $m \ge 1$이므로 (Z3), (Z7)에 의해 $n = pm \ge 2m = m + m \ge m + 1$이고, (L3)과 (Z6)에 의해 $m < n$, 곧 (Z1)에 의해 $m \le N$이다.
- $m$의 소인수 전체의 집합을 $B$라 하면 $A = B \cup \{p\}$이고 $p \notin B$이다. 실제로 $q \in B$이면 $q \mid m$이고 $m \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $q \mid n$, 곧 $q \in A$이며, $p \in A$이다. 거꾸로 $q \in A$이고 $q \ne p$이면 $q \mid pm$이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $q \mid p$이거나 $q \mid m$이다. $q \mid p$이면 $q$는 $p$의 양의 약수이고 $q \ne 1$이므로 $q = p$가 되어 어긋난다. 따라서 $q \mid m$, 곧 $q \in B$이다. 또 $p \nmid m$이므로 $p \notin B$이다.
- $B$가 원소를 $k'$개 가지면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $A$는 원소를 $k' + 1$개 가지므로 원소의 개수의 유일성에 의해 $k = k' + 1$이다.

$\gcd(p, m) = 1$(소수의 거듭제곱인 약수의 (4)를 $r = 1$에)이므로 $\mu$의 곱셈성 (2), (3), 귀납 가정 $S_m$에 의해
$$
\begin{aligned}
\mu(n) &= \mu(p)\,\mu(m) = (-1)(-1)^{k'} \\
&= (-1)^{k'+1} = (-1)^k
\end{aligned}
$$
이다(소수의 거듭제곱인 약수의 (1)의 (i)과 (K1)). 따라서 $S_{N+1}$이 참이다.

(iii) 소수의 거듭제곱인 약수의 (1)의 (i)로 $k$에 대한 귀납을 하면 $(-1)^k$는 $1$ 또는 $-1$이다($(-1) \cdot 1 = -1$, $(-1)(-1) = 1$). (i), (ii)와 함께 $\mu(n) \in \{-1, 0, 1\}$이고, 세 경우 모두 $|\mu(n)| \le 1$이다.

**(5)** $1 \le x$이면 [[floor-function|바닥 함수]]의 (1)의 (i)을 정수 $1$에 써서 $1 \le \lfloor x \rfloor$이다. (곱)의 (7)의 둘째 식을 $f = \mu$에 쓰고 (1)을 쓰면
$$
\begin{aligned}
\sum_{n=1}^{\lfloor x \rfloor} \mu(n) \left\lfloor \frac{x}{n} \right\rfloor &= \sum_{m=1}^{\lfloor x \rfloor} \sum_{d \mid m} \mu(d) \\
&= \sum_{m=1}^{\lfloor x \rfloor} \mathbf{e}(m) = 1
\end{aligned}
$$
이다. 둘째 등식은 실수의 유한 합의 (4)(범위 안의 항에만 의존)이고 마지막 등식은 (곱)의 (5)를 $N = \lfloor x \rfloor$에 쓴 것이다. $0 \le x < 1$이면 바닥 함수의 (1)의 (ii)를 정수 $1$에 써서 $\lfloor x \rfloor < 1$, 곧 $\lfloor x \rfloor = 0$이고(바닥 함수의 (1)의 (i)을 $0$에 써서 $0 \le \lfloor x \rfloor$) 합은 빈 합이다.
:::

## 예시와 반례

:::example[처음 열두 값]
(4)에 의해 $n = 1, 2, \dots, 12$에서 $\mu(n)$은 차례로
$$
\begin{gathered}
1, \ -1, \ -1, \ 0, \ -1, \ 1, \\
-1, \ 0, \ 0, \ 1, \ -1, \ 0
\end{gathered}
$$
입니다. 예를 들어 $30 = 2 \cdot 3 \cdot 5$는 제곱 인수가 없고 소인수가 셋이므로 $\mu(30) = (-1)^3 = -1$이고, $12$는 $2^2$으로 나누어떨어지므로 $\mu(12) = 0$입니다. $12$에서 (1)을 확인하면 $\mu(1) + \mu(2) + \mu(3) + \mu(4) + \mu(6) + \mu(12) = 1 - 1 - 1 + 0 + 1 + 0 = 0$입니다.
:::

:::counterexample[곱셈적이지만 완전 곱셈적이지 않은 μ]
$\mu(4) = 0$이지만 $\mu(2)\,\mu(2) = (-1)(-1) = 1$이므로 $\mu$는 완전 곱셈적이 아닙니다. 곱셈성 (2)는 서로소인 두 수에서만 값이 곱이 된다는 것이고, $2$와 $2$는 서로소가 아닙니다.
:::

:::counterexample[x 가 1 보다 작을 때]
(5)의 가정 $1 \le x$는 빠질 수 없습니다. $x = \tfrac{1}{2}$이면 $\lfloor x \rfloor = 0$이어서 왼쪽은 빈 합 $0$이고 $1$이 아닙니다.
:::

## 확인 질문

:::check[$\mu(105)$와 $\mu(98)$은?]
$105 = 3 \cdot 5 \cdot 7$은 제곱 인수가 없고 소인수가 셋이므로 $\mu(105) = -1$입니다. $98 = 2 \cdot 7^2$은 $7^2$으로 나누어떨어지므로 $\mu(98) = 0$입니다.
:::

:::check[$x = 5$에서 (5)의 합을 직접 계산하면?]
$\mu(1)\lfloor 5 \rfloor + \mu(2)\lfloor 5/2 \rfloor + \mu(3)\lfloor 5/3 \rfloor + \mu(4)\lfloor 5/4 \rfloor + \mu(5)\lfloor 5/5 \rfloor = 5 - 2 - 1 + 0 - 1 = 1$입니다.
:::
