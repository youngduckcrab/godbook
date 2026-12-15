---
title: 산술함수와 곱셈적 함수
title_en: Arithmetic Functions and Multiplicative Functions
aliases: [수론적 함수, 곱셈 함수, 완전 곱셈적 함수, arithmetic function, number-theoretic function, multiplicative function, completely multiplicative function]
kind: definition
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 자연수 전체에서 실수로 가는 함수를 산술함수라 하고, f(1) = 1 이며 서로소인 두 자연수의 곱에서 값이 곱이 되는 것을 곱셈적 함수, 모든 두 자연수에서 그런 것을 완전 곱셈적 함수라 한다. 상수함수 𝟏, 디리클레 곱의 항등원이 될 𝐞, 항등 산술함수 id 를 정하고 완전 곱셈적임을 보이며, 곱셈적 함수는 p ∤ m 일 때 f(pᵏm) = f(pᵏ)f(m) 이고 소수의 거듭제곱에서의 값으로 정해진다는 것을 증명한다.
requires: [set, function, real-function-space, real-number-arithmetic, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, strong-induction, prime-power-divisors, squarefree-number, euler-phi-function, euler-phi-is-multiplicative]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 数论基础 (basic.md), 数论函数 절 basic.md:384–386, 积性函数 소절의 定义 basic.md:388–393, 性质 basic.md:395–412, 例子 basic.md:414–421
    checked: original
    note: "출처는 산술함수(数论函数, 算术函数)를 정의역이 양의 정수인 함수로 정의하고 값의 범위를 따로 적지 않는다(basic.md:386). 곱셈적 함수(积性函数)는 f(1) = 1 이고 서로소인 모든 x, y 에서 f(xy) = f(x)f(y) 인 함수, 완전 곱셈적 함수(完全积性函数)는 f(1) = 1 이고 모든 x, y 에서 그런 함수로 정의한다(basic.md:391–393). 이 항목은 값을 실수로 정하고 두 정의를 그대로 따른다. 출처의 性质 소절은 두 곱셈적 함수의 값마다의 곱 f(x)g(x) 가 곱셈적이라는 것(basic.md:403, 이 항목의 (3))과, 곱셈적 함수 F 가 소인수분해 x = ∏ p_i^{k_i} 에서 F(x) = ∏ F(p_i^{k_i}) 를 만족한다는 것(basic.md:408–410)을 증명 없이 적고, dirichlet.md 의 Bell 级数 소절도 곱셈적 함수가 소수의 거듭제곱에서의 값으로 하나로 정해진다고 적는다(dirichlet.md:340). 이 항목은 소인수분해의 곱을 쓰지 않고, 그 내용을 (4)의 f(pᵏm) = f(pᵏ)f(m)(p ∤ m)과 (5)의 '소수의 거듭제곱에서의 값으로 정해진다'로 진술해 강한 귀납으로 증명한다. 출처의 例子 소절은 단위 함수 ε(n) = [n = 1], 항등 함수 id(n) = n, 상수 함수 1(n) = 1 을 완전 곱셈적이라 적는다(basic.md:416–418). 이 항목의 𝐞, id, 𝟏 이 그것들이고, 기호 𝐞 와 𝟏 은 이 사이트가 붙였다(이 사이트에서 ε 는 ε–δ 의 양수, 1 은 수 1 이다). 같은 소절의 오일러 함수 φ 는 출처가 곱셈적 함수의 예로 적는 것이고(basic.md:420), 이 항목의 예시 '오일러 피 함수'와 같은 대상이다. 예시 '완전 곱셈적 함수의 값'의 f(p²) = f(p)f(p) 는 출처가 완전 곱셈적 함수에 대해 적는 F(x) = ∏ F(p_i^{k_i}) = ∏ F(p_i)^{k_i}(basic.md:412)의 x = p² 인 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
함수, 정의역과 함수의 같음은 [[function|함수]]의 것이고, $\mathbb{R}^X$와 그 위의 덧셈 $f + g$와 실수배 $cf$, 값으로 함수를 정하는 (G)는 [[real-function-space|함수의 공간]]의 것이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고 (K7)에 의해 정수는 실수이다. 양의 약수와 소수, 정수의 순서 (Z1)–(Z3)은 [[prime-number|소수]]의 것이고 (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 것이다. 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $p^k$($p^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

**정의.** 자연수 전체의 집합 $\mathbb{N}$에서 $\mathbb{R}$로의 함수 $f : \mathbb{N} \to \mathbb{R}$를 **산술함수**(arithmetic function)라 한다. 곧 산술함수 전체의 집합은 $\mathbb{R}^{\mathbb{N}}$이다. 두 산술함수 $f$, $g$가 같은 것은 정확히 모든 자연수 $n$에서 $f(n) = g(n)$일 때이다. 산술함수 $f$, $g$와 실수 $c$에 대하여 $f + g$와 $cf$는 $\mathbb{R}^{\mathbb{N}}$의 덧셈과 실수배이고, (G)에 의해 $n$에서의 값이 $f(n)\,g(n)$인 산술함수가 하나 있다. 이것을 $f$와 $g$의 **값마다의 곱**이라 하고 $fg$로 쓴다.

- 산술함수 $f$가 **곱셈적**(multiplicative)인 것은 정확히 $f(1) = 1$이고, $\gcd(m, n) = 1$인 모든 자연수 $m$, $n$에서 $f(mn) = f(m)\,f(n)$일 때이다.
- 산술함수 $f$가 **완전 곱셈적**(completely multiplicative)인 것은 정확히 $f(1) = 1$이고, 모든 자연수 $m$, $n$에서 $f(mn) = f(m)\,f(n)$일 때이다.

**세 산술함수.** (G)에 의해 자연수 $n$에서의 값이 다음과 같은 산술함수 $\mathbf{1}$, $\mathbf{e}$, $\operatorname{id}$가 있다.
$$
\begin{gathered}
\mathbf{1}(n) = 1, \qquad \operatorname{id}(n) = n, \\
\mathbf{e}(n) = \begin{cases} 1 & n = 1 \\ 0 & n \ge 2 \end{cases}
\end{gathered}
$$
$\mathbf{1}$을 **상수함수 $\mathbf{1}$**, $\operatorname{id}$를 **항등 산술함수**라 한다. 굵은 글자 $\mathbf{1}$, $\mathbf{e}$는 이 두 산술함수의 이름이고 수 $1$, 자연로그의 밑과는 다르다.

다음이 성립한다. 아래에서 $f$, $g$는 산술함수이다.

1. (완전 곱셈적이면 곱셈적) $f$가 완전 곱셈적이면 $f$는 곱셈적이다.
2. (세 함수) $\mathbf{1}$, $\mathbf{e}$, $\operatorname{id}$는 완전 곱셈적이다.
3. (값마다의 곱) $f$와 $g$가 곱셈적이면 $fg$도 곱셈적이다. $f$와 $g$가 완전 곱셈적이면 $fg$도 완전 곱셈적이다.
4. (소수의 거듭제곱 떼기) $f$가 곱셈적이고 $p$가 소수, $k$가 $0$ 이상인 정수, $m$이 $p \nmid m$인 자연수이면 $\gcd(p^k, m) = 1$이고
   $$
   f(p^k m) = f(p^k)\, f(m)
   $$
   이다.
5. (소수의 거듭제곱에서의 값으로 정해진다) $f$와 $g$가 곱셈적이고, 모든 소수 $p$와 모든 자연수 $k$에서 $f(p^k) = g(p^k)$이면 $f = g$이다.
:::

:::english
Functions, domains and equality of functions are as in the entry on functions, and $\mathbb{R}^X$ with its addition $f + g$, real multiples $cf$ and the rule (G) for defining a function by its values are as in the entry on function spaces. Arithmetic of real numbers is as in the entry on the arithmetic of real numbers, and by (K7) integers are real numbers. Positive divisors, primes and the order facts (Z1)–(Z3) of integers are as in the entry on prime numbers, and (Z5)–(Z8) are as in the entry on the well-ordering principle. The greatest common divisor and coprimality are as in the entry on the greatest common divisor, and the integer power $p^k$ for an integer $k \ge 0$ (with $p^0 = 1$) is as in the entry on prime power divisors.

**Definition.** A function $f : \mathbb{N} \to \mathbb{R}$ from the set $\mathbb{N}$ of natural numbers to $\mathbb{R}$ is called an **arithmetic function**. Thus the set of all arithmetic functions is $\mathbb{R}^{\mathbb{N}}$. Two arithmetic functions $f$, $g$ are equal exactly when $f(n) = g(n)$ for every natural number $n$. For arithmetic functions $f$, $g$ and a real number $c$, $f + g$ and $cf$ are the addition and real multiple in $\mathbb{R}^{\mathbb{N}}$, and by (G) there is an arithmetic function whose value at $n$ is $f(n)\,g(n)$. It is called the **pointwise product** of $f$ and $g$ and written $fg$.

- An arithmetic function $f$ is **multiplicative** exactly when $f(1) = 1$ and $f(mn) = f(m)\,f(n)$ for all natural numbers $m$, $n$ with $\gcd(m, n) = 1$.
- An arithmetic function $f$ is **completely multiplicative** exactly when $f(1) = 1$ and $f(mn) = f(m)\,f(n)$ for all natural numbers $m$, $n$.

**Three arithmetic functions.** By (G) there are arithmetic functions $\mathbf{1}$, $\mathbf{e}$, $\operatorname{id}$ whose values at a natural number $n$ are as follows.
$$
\begin{gathered}
\mathbf{1}(n) = 1, \qquad \operatorname{id}(n) = n, \\
\mathbf{e}(n) = \begin{cases} 1 & n = 1 \\ 0 & n \ge 2 \end{cases}
\end{gathered}
$$
$\mathbf{1}$ is called the **constant function $\mathbf{1}$**, and $\operatorname{id}$ the **identity arithmetic function**. The bold symbols $\mathbf{1}$, $\mathbf{e}$ are names of these two arithmetic functions and differ from the number $1$ and from the base of the natural logarithm.

The following hold. Below, $f$, $g$ are arithmetic functions.

1. (Completely multiplicative implies multiplicative) If $f$ is completely multiplicative, then $f$ is multiplicative.
2. (Three functions) $\mathbf{1}$, $\mathbf{e}$ and $\operatorname{id}$ are completely multiplicative.
3. (Pointwise product) If $f$ and $g$ are multiplicative, then so is $fg$. If $f$ and $g$ are completely multiplicative, then so is $fg$.
4. (Splitting off a prime power) If $f$ is multiplicative, $p$ is a prime, $k$ is an integer with $k \ge 0$, and $m$ is a natural number with $p \nmid m$, then $\gcd(p^k, m) = 1$ and
   $$
   f(p^k m) = f(p^k)\, f(m).
   $$
5. (Determined by the values at prime powers) If $f$ and $g$ are multiplicative and $f(p^k) = g(p^k)$ for every prime $p$ and every natural number $k$, then $f = g$.
:::

## 직관

산술함수는 첫째 항, 둘째 항, …이 정해진 실수의 열과 같은 것이지만, 정수론에서는 $n$의 약수나 소인수에 따라 값이 정해지는 함수를 주로 봅니다. 곱셈적 함수는 서로 다른 소수들이 따로 노는 함수입니다. $n$을 소수의 거듭제곱들로 쪼개면, 서로 다른 소수의 거듭제곱끼리는 서로소이므로 값도 그 조각들의 값의 곱으로 쪼개집니다. 그래서 각 소수 $p$와 지수 $k$에서의 값 $f(p^k)$만 알면 함수 전체가 정해집니다. 이것이 (5)입니다.

전기 요금표에 비유할 수 있습니다. 요금표가 "소수 $p$를 $k$번 쓰면 $f(p^k)$"라는 칸들로만 이루어져 있고, 서로 다른 소수를 섞어 쓰면 칸의 값을 곱해 청구한다는 규칙이 있으면, 그 요금표 두 장은 칸이 모두 같을 때 같은 요금을 매깁니다. 비유의 "섞어 쓰면 곱한다"는 서로소인 두 수에서의 곱셈성에, "칸"은 소수의 거듭제곱에서의 값에 해당합니다. 완전 곱셈적 함수는 같은 소수를 두 번 써도 곱하는 함수이고, 이때는 칸 $f(p^k)$가 $f(p)$의 $k$제곱으로 정해집니다.

$f(1) = 1$이라는 조건은 영함수를 빼기 위한 것입니다. 서로소인 두 수에서 곱이 되는 함수는 $f(1) = f(1 \cdot 1) = f(1)^2$이므로 $f(1)$이 $0$이거나 $1$이고, $0$이면 모든 $n$에서 $f(n) = f(n \cdot 1) = f(n)f(1) = 0$이 됩니다. 아래 반례 '곱셈 조건만 만족하는 영함수'가 이것을 보입니다.

## 성질의 증명

:::proof
**(1)** 완전 곱셈적이면 $f(1) = 1$이고, $\gcd(m, n) = 1$인 자연수 $m$, $n$은 특히 자연수이므로 $f(mn) = f(m)f(n)$이다.

**(2)** 셋 모두 $1$에서의 값이 $1$이다($\operatorname{id}(1) = 1$). $m$, $n$을 자연수라 하자.

- $\mathbf{1}(mn) = 1 = 1 \cdot 1 = \mathbf{1}(m)\mathbf{1}(n)$이다((K4)).
- $\operatorname{id}(mn) = mn = \operatorname{id}(m)\operatorname{id}(n)$이다. 두 정수의 곱은 정수로 계산하든 실수로 계산하든 같으므로((K7)) 이 등식은 실수의 등식이다.
- $\mathbf{e}$: $m = n = 1$이면 $mn = 1$이고 $\mathbf{e}(mn) = 1 = \mathbf{e}(m)\mathbf{e}(n)$이다. 그렇지 않으면 $m \ne 1$이거나 $n \ne 1$이다. $m \ne 1$이라 하자. $m \ge 1$((Z1))이므로 (Z5)에 의해 $m > 1$이고 (Z1)에 의해 $m \ge 2$이다. $1 \le n$이고 $m > 0$이므로 (Z3)에 의해 $m = m \cdot 1 \le mn$이고, (Z6)에 의해 $mn \ge 2$이다. 따라서 $\mathbf{e}(mn) = 0$이고 $\mathbf{e}(m) = 0$이므로 (K9)에 의해 $\mathbf{e}(m)\mathbf{e}(n) = 0 \cdot \mathbf{e}(n) = 0 = \mathbf{e}(mn)$이다. $n \ne 1$인 경우는 $m$과 $n$의 자리를 바꾸어 같은 논법으로 $n \ge 2$, $mn \ge 2$를 얻고, $\mathbf{e}(m)\mathbf{e}(n) = \mathbf{e}(m) \cdot 0 = 0 = \mathbf{e}(mn)$이다.

**(3)** $(fg)(1) = f(1)g(1) = 1 \cdot 1 = 1$이다. $f$, $g$가 곱셈적이고 $\gcd(m, n) = 1$이면 (K1), (K2)에 의해
$$
\begin{aligned}
(fg)(mn) &= f(mn)\,g(mn) \\
&= f(m)f(n)\,g(m)g(n) \\
&= f(m)g(m)\,f(n)g(n) \\
&= (fg)(m)\,(fg)(n)
\end{aligned}
$$
이다. 완전 곱셈적이면 같은 계산이 모든 자연수 $m$, $n$에서 성립한다.

**(4)** [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (4)를 $r = k$, $b = m$에 쓰면 $p \nmid m$이므로 $\gcd(p^k, m) = 1$이다. 그 (1)의 (iv)에 의해 $p^k$는 자연수이므로 곱셈적인 $f$의 정의에 의해 $f(p^k m) = f(p^k) f(m)$이다.

**(5)** 자연수 $n$에 대한 명제 $S_n$: "$f(n) = g(n)$"을 [[strong-induction|강한 귀납법]]($m = 1$, $r = 0$)으로 보인다.

기초 단계: 곱셈적이므로 $f(1) = 1 = g(1)$이다.

귀납 단계: $k' \ge 1$인 정수 $k'$에 대하여 $S_1, \dots, S_{k'}$가 참이라 하고 $n = k' + 1$로 두자. $n \ge 2$이므로 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $n$을 나누는 소수 $p$가 있다. 소수의 거듭제곱인 약수의 (5)에 의해 $n = p^r m$이고 $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$이 있고, $p \mid n$이므로 같은 (5)의 마지막 문장에 의해 $r \ne 0$, 곧 $r$은 자연수이다. 그 (2)에 의해 $p^r \ge p \ge 2$이고, $m \ge 1$((Z1))이므로 (Z3)에 의해 $n = p^r m \ge 2m = m + m \ge m + 1$이며 (Z7), (Z6)에 의해 $m < n$이다. (Z1)에 의해 $m \le k'$, 곧 $1 \le m \le k'$이므로 귀납 가정에 의해 $f(m) = g(m)$이다. 또 가정에 의해 $f(p^r) = g(p^r)$이다. 따라서 (4)를 $f$와 $g$에 각각 쓰면
$$
\begin{aligned}
f(n) &= f(p^r) f(m) \\
&= g(p^r) g(m) = g(n)
\end{aligned}
$$
이다. 따라서 $S_n$이 참이다.

강한 귀납법에 의해 모든 자연수 $n$에서 $f(n) = g(n)$이고, 함수의 같음에 의해 $f = g$이다.
:::

## 예시와 반례

:::example[오일러 피 함수]
[[euler-phi-function|오일러 피 함수]] $\varphi$는 자연수마다 정수 $\varphi(n)$을 정하므로 (K7)로 값을 실수로 보면 산술함수입니다. 그 (3)에 의해 $\varphi(1) = 1$이고, [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 서로소인 자연수 $m$, $n$에서 $\varphi(mn) = \varphi(m)\varphi(n)$이므로 $\varphi$는 곱셈적입니다.

그러나 완전 곱셈적이지는 않습니다. $P_2 = \{1\}$이므로 $\varphi(2) = 1$이고, $\gcd(1, 4) = 1$, $\gcd(2, 4) = 2$, $\gcd(3, 4) = 1$, $\gcd(4, 4) = 4$이므로 $P_4 = \{1, 3\}$이고 $\varphi(4) = 2$입니다. 곧 $\varphi(2 \cdot 2) = 2 \ne 1 = \varphi(2)\varphi(2)$입니다. $2$와 $2$는 서로소가 아니므로 곱셈적이라는 것과 어긋나지 않습니다.
:::

:::example[완전 곱셈적 함수의 값]
$f$가 완전 곱셈적이면 소수 $p$에 대하여 $f(p^2) = f(p \cdot p) = f(p)f(p)$이고 $f(p^3) = f(p^2 \cdot p) = f(p)f(p)f(p)$입니다. $p$와 $p$는 서로소가 아니므로, 곱셈적이기만 한 함수에서는 이 등식이 따라 나오지 않습니다(앞의 예시의 $\varphi(4) \ne \varphi(2)\varphi(2)$). 예를 들어 (2)와 (3)에 의해 값마다의 곱 $\operatorname{id}\operatorname{id}$는 완전 곱셈적이고 $n$에서의 값은 $n \cdot n$입니다. $12 = 4 \cdot 3$에서 $(\operatorname{id}\operatorname{id})(12) = 144 = 16 \cdot 9$입니다.
:::

:::counterexample[곱셈 조건만 만족하는 영함수]
모든 자연수에서 값이 $0$인 산술함수 $o$는 모든 자연수 $m$, $n$에서 $o(mn) = 0 = o(m)o(n)$을 만족하지만, $o(1) = 0 \ne 1$이므로 곱셈적이 아닙니다. 직관 절에서 본 것처럼, 서로소인 두 수에서 값이 곱이 되는 산술함수 가운데 $f(1) = 1$이 아닌 것은 이 영함수뿐입니다.
:::

:::counterexample[소수의 거듭제곱에서만 같은 두 함수]
(5)에서 곱셈적이라는 가정은 빠질 수 없습니다. $g$를 $g(6) = 0$이고 $6$이 아닌 자연수 $n$에서 $g(n) = 1$인 산술함수라 합시다. $6$은 소수의 거듭제곱이 아닙니다. 소수 $p$와 자연수 $k$에 대하여 $6 = p^k$이면 $2$와 $3$은 $p^k$의 양의 약수이므로 소수의 거듭제곱인 약수의 (3)에 의해 $p$의 거듭제곱이고, 소수이므로 그 (6)에 의해 둘 다 $p$와 같아 $2 = 3$이 되기 때문입니다. 따라서 모든 소수 $p$와 자연수 $k$에서 $g(p^k) = 1 = \mathbf{1}(p^k)$이지만 $g \ne \mathbf{1}$입니다. 실제로 $g$는 곱셈적이 아닙니다. $\gcd(2, 3) = 1$인데 $g(2 \cdot 3) = 0 \ne 1 = g(2)g(3)$입니다.
:::

## 확인 질문

:::check[$f(n) = n + 1$로 정한 산술함수는 곱셈적인가?]
아닙니다. $f(1) = 2 \ne 1$입니다. 서로소인 수에서도 깨집니다. $\gcd(2, 3) = 1$인데 $f(6) = 7$이고 $f(2)f(3) = 3 \cdot 4 = 12$입니다.
:::

:::check[$f$가 곱셈적이고 $f(3) = -1$, $f(4) = 5$이면 $f(12)$는?]
$12 = 2^2 \cdot 3$이고 $2 \nmid 3$이므로 (4)에 의해 $f(12) = f(4) f(3) = 5 \cdot (-1) = -5$입니다. $f(2)$나 $f(6)$은 필요하지 않습니다.
:::
