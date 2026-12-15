---
title: 디리클레 곱
title_en: Dirichlet Convolution
aliases: [디리클레 합성곱, 디리클레 역, Dirichlet product, Dirichlet convolution, Dirichlet inverse]
kind: definition
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 두 산술함수 f, g 의 디리클레 곱 f ∗ g 를 n 에서 곱이 n 인 쌍 (a, b) 에 걸친 f(a)g(b) 의 합으로 정의하고, 교환법칙, 결합법칙, 분배법칙, 항등원 𝐞, f(1) ≠ 0 일 때 하나뿐인 디리클레 역과 그 점화식, 소거법칙을 증명한다. 앞부분 합 Σ_{n≤x}(f ∗ g)(n) 을 Σ_{a≤x} f(a) Σ_{b≤x/a} g(b) 로, 특히 g = 𝟏 이면 Σ_{a≤x} f(a)⌊x/a⌋ 로 쓴다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, mathematical-induction, prime-number, well-ordering-principle, divisibility, prime-power-divisors, real-number-arithmetic, real-function-space, recursion-theorem, floor-function, order-properties-of-reals, finite-sum-of-reals, sum-over-a-finite-set, arithmetic-function, divisor-pairs]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 정의 dirichlet.md:5–11, 性质 소절의 정리와 증명 dirichlet.md:42–103; 狄利克雷双曲线法 (hyperbola.md), Dirichlet 双曲线法 절 hyperbola.md:11–17, 35–39
    checked: original
    note: "출처는 산술함수 f, g 의 디리클레 곱(Dirichlet 卷积)을 (f ∗ g)(n) = Σ_{k|n} f(k)g(n/k) = Σ_{kℓ=n} f(k)g(ℓ) 로 정의하고(dirichlet.md:7–11), 교환법칙, 결합법칙, 분배법칙, 항등원 ε(n) = [n = 1], 'f(1) ≠ 0 일 때 그리고 그때만' 있는 역원과 그 점화식 g(n) = (ε(n) − Σ_{kℓ=n, k≠1} f(k)g(ℓ))/f(1) 을 한 정리로 진술한다(dirichlet.md:46–57). 이 항목의 (2)–(5)와 (6)의 (i), (ii)가 그 정리이고, 출처의 ε 는 이 사이트의 𝐞 이다. 출처의 증명(dirichlet.md:59–101)은 결합법칙을 '직접 계산하면' ((f ∗ g) ∗ h)(n) = Σ_{kℓm=n} f(k)g(ℓ)h(m) = (f ∗ (g ∗ h))(n) 이라는 한 줄로 적고, 역원은 n = 1 의 식 f(1)g(1) = 1 에서 f(1) ≠ 0 이 필요하다는 것과, f(1) ≠ 0 이면 방정식들에서 g(n) 을 '직접 풀 수 있고' 점화식을 '재귀적으로 계산하는 데 쓸 수 있다'는 것을 적는다(dirichlet.md:89–101). 이 항목은 결합법칙을 곱이 n 인 세 수의 집합을 두 가지로 섬유로 나누어 증명하고, 역원은 '{1, …, N} 위에서 방정식을 만족하는 함수가 정확히 하나 있다'를 N 에 대한 귀납으로 보여 존재와 유일성을 얻는다. 출처는 역원을 f⁻¹ 로 쓰지만, 이 사이트에서 f⁻¹ 은 역함수이므로 이 항목은 디리클레 역에 기호를 두지 않는다. (6)의 (iii) 판정과 (iv) 소거법칙은 출처에 따로 진술되어 있지 않고 역원과 결합법칙에서 바로 나온다. 출처는 이어서 산술함수 전체가 덧셈과 디리클레 곱으로 가환환을 이루고 그 가역원은 n = 1 에서 0 이 아닌 함수들이라고 적는다(dirichlet.md:103). 출처의 쌍곡선법 절은 h = f ∗ g 의 앞부분 합을 쌍곡선 아래의 격자점 위의 합으로 보고(hyperbola.md:11–17), H(n) = Σ_{x=1}^n f(x)G(⌊n/x⌋) 를 얻는다(hyperbola.md:35–39). 이 항목의 (7)이 그 식이고, n 대신 0 이상인 실수 x 로 진술한다. 예시 '𝟏 의 디리클레 역의 처음 값'의 값들은 출처가 1⁻¹ = μ 라 적는 뫼비우스 함수(dirichlet.md:178)의 값과 같다. 반례 '1 에서 0 인 함수에는 역이 없다'는 출처의 증명이 n = 1 의 식 f(1)g(1) = 1 로 f(1) ≠ 0 이 필요하다고 보이는 것(dirichlet.md:95)과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
산술함수, 그 덧셈 $f + g$와 실수배 $cf$, 산술함수 $\mathbf{1}$과 $\mathbf{e}$는 [[arithmetic-function|산술함수와 곱셈적 함수]]의 것이다. $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$, 약수 위의 합 $\sum_{d \mid n}$은 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이며, 실수의 유한 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고 (K7)에 의해 정수는 실수이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

**정의.** 산술함수 $f$, $g$에 대하여, [[real-function-space|함수의 공간]]의 (G)에 의해 자연수 $n$에서의 값이
$$
(f \ast g)(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\, g(b)
$$
인 산술함수 $f \ast g$가 있다. 이것을 $f$와 $g$의 **디리클레 곱**(Dirichlet convolution)이라 한다. 약수의 쌍과 서로소인 약수로 나누기의 (3)의 (i)에 의해
$$
\begin{aligned}
(f \ast g)(n) &= \sum_{d \mid n} f(d)\, g(n/d) \\
&= \sum_{d \mid n} f(n/d)\, g(d)
\end{aligned}
$$
이기도 하다. 이 곱은 이산 확률 강의에서 정수 전체 위의 함수에 대해 정의하는 합성곱 $u \ast v$와 다른 연산이다.

다음이 성립한다. 아래에서 $f$, $g$, $h$는 산술함수이고 $c$는 실수이다.

1. (작은 값)
   - (i) $(f \ast g)(1) = f(1)\, g(1)$이다. $p$가 소수이면 $(f \ast g)(p) = f(1)\, g(p) + f(p)\, g(1)$이다.
   - (ii) $p$가 소수이고 $k$가 $0$ 이상인 정수이면
     $$
     \begin{aligned}
     &(f \ast g)(p^k) \\
     &\quad = f(1)\, g(p^k) \\
     &\qquad + \sum_{j=1}^{k} f(p^j)\, g(p^{k-j})
     \end{aligned}
     $$
     이다.
   - (iii) 모든 자연수 $n$에서 $(f \ast \mathbf{1})(n) = \sum_{d \mid n} f(d)$이다.
2. (교환법칙) $f \ast g = g \ast f$이다.
3. (결합법칙) $(f \ast g) \ast h = f \ast (g \ast h)$이다.
4. (분배법칙과 실수배) $(f + g) \ast h = f \ast h + g \ast h$이고 $f \ast (g + h) = f \ast g + f \ast h$이며 $(cf) \ast g = c\,(f \ast g) = f \ast (cg)$이다.
5. (항등원) $f \ast \mathbf{e} = \mathbf{e} \ast f = f$이다. $N$이 자연수이면 $\sum_{n=1}^{N} \mathbf{e}(n) = 1$이다.
6. (디리클레 역)
   - (i) $f \ast g = \mathbf{e}$인 산술함수 $g$가 있으면 $f(1) \ne 0$이다.
   - (ii) $f(1) \ne 0$이면 $f \ast g = \mathbf{e}$인 산술함수 $g$가 정확히 하나 있다. 이 $g$를 $f$의 **디리클레 역**(Dirichlet inverse)이라 한다. 이때 $g \ast f = \mathbf{e}$이고, $g(1) = f(1)^{-1}$이며, $n \ge 2$인 모든 자연수 $n$에서
     $$
     \begin{aligned}
     g(n) &= -f(1)^{-1} \\
     &\quad \cdot \sum_{(a, b) \in R(n)} f(a)\, g(b)
     \end{aligned}
     $$
     이다. 여기서 $R(n) = \{(a, b) \in \operatorname{Div}_2(n) : a \ne 1\}$이고, $(a, b) \in R(n)$이면 $b < n$이다.
   - (iii) (판정) $f(1) \ne 0$이고 산술함수 $g$가 $f \ast g = \mathbf{e}$이거나 $g \ast f = \mathbf{e}$이면 $g$는 $f$의 디리클레 역이다.
   - (iv) (소거법칙) $f(1) \ne 0$이고 $f \ast g = f \ast h$이면 $g = h$이다.
7. (앞부분 합) $x$가 $0 \le x$인 실수이면
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} (f \ast g)(n) \\
   &\quad = \sum_{a=1}^{\lfloor x \rfloor} f(a) \sum_{b=1}^{\lfloor x/a \rfloor} g(b)
   \end{aligned}
   $$
   이다. 오른쪽은 $1 \le a \le \lfloor x \rfloor$에서 정해진 항 $f(a) \sum_{b=1}^{\lfloor x/a \rfloor} g(b)$의 합이다. 특히 $g = \mathbf{1}$이면
   $$
   \sum_{n=1}^{\lfloor x \rfloor} \sum_{d \mid n} f(d) = \sum_{a=1}^{\lfloor x \rfloor} f(a) \left\lfloor \frac{x}{a} \right\rfloor
   $$
   이다.
:::

:::english
Arithmetic functions, their sum $f + g$ and real multiples $cf$, and the arithmetic functions $\mathbf{1}$ and $\mathbf{e}$ are as in the entry on arithmetic and multiplicative functions. $\operatorname{Div}(n)$, $\operatorname{Div}_2(n)$ and sums over divisors $\sum_{d \mid n}$ are as in the entry on divisor pairs, sums over a finite set $\sum_{x \in A}$ are as in the entry on sums over a finite set, and finite sums of reals $\sum_{i=1}^{n}$ are as in the entry on finite sums of reals. Arithmetic of real numbers is as in the entry on the arithmetic of real numbers, and by (K7) integers are real numbers. The floor $\lfloor x \rfloor$ is as in the entry on the floor function.

**Definition.** For arithmetic functions $f$, $g$, by (G) of the entry on function spaces there is an arithmetic function $f \ast g$ whose value at a natural number $n$ is
$$
(f \ast g)(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\, g(b).
$$
It is called the **Dirichlet convolution** of $f$ and $g$. By (3)(i) of the entry on divisor pairs, also
$$
\begin{aligned}
(f \ast g)(n) &= \sum_{d \mid n} f(d)\, g(n/d) \\
&= \sum_{d \mid n} f(n/d)\, g(d).
\end{aligned}
$$
This product is a different operation from the convolution $u \ast v$ defined for functions on all of the integers in the course on discrete probability.

The following hold. Below, $f$, $g$, $h$ are arithmetic functions and $c$ is a real number.

1. (Small values)
   - (i) $(f \ast g)(1) = f(1)\, g(1)$. If $p$ is a prime, then $(f \ast g)(p) = f(1)\, g(p) + f(p)\, g(1)$.
   - (ii) If $p$ is a prime and $k$ is an integer with $k \ge 0$, then
     $$
     \begin{aligned}
     &(f \ast g)(p^k) \\
     &\quad = f(1)\, g(p^k) \\
     &\qquad + \sum_{j=1}^{k} f(p^j)\, g(p^{k-j}).
     \end{aligned}
     $$
   - (iii) For every natural number $n$, $(f \ast \mathbf{1})(n) = \sum_{d \mid n} f(d)$.
2. (Commutativity) $f \ast g = g \ast f$.
3. (Associativity) $(f \ast g) \ast h = f \ast (g \ast h)$.
4. (Distributivity and real multiples) $(f + g) \ast h = f \ast h + g \ast h$, $f \ast (g + h) = f \ast g + f \ast h$ and $(cf) \ast g = c\,(f \ast g) = f \ast (cg)$.
5. (Identity) $f \ast \mathbf{e} = \mathbf{e} \ast f = f$. If $N$ is a natural number, then $\sum_{n=1}^{N} \mathbf{e}(n) = 1$.
6. (Dirichlet inverse)
   - (i) If there is an arithmetic function $g$ with $f \ast g = \mathbf{e}$, then $f(1) \ne 0$.
   - (ii) If $f(1) \ne 0$, then there is exactly one arithmetic function $g$ with $f \ast g = \mathbf{e}$. This $g$ is called the **Dirichlet inverse** of $f$. Then $g \ast f = \mathbf{e}$, $g(1) = f(1)^{-1}$, and for every natural number $n \ge 2$
     $$
     \begin{aligned}
     g(n) &= -f(1)^{-1} \\
     &\quad \cdot \sum_{(a, b) \in R(n)} f(a)\, g(b),
     \end{aligned}
     $$
     where $R(n) = \{(a, b) \in \operatorname{Div}_2(n) : a \ne 1\}$; if $(a, b) \in R(n)$, then $b < n$.
   - (iii) (Criterion) If $f(1) \ne 0$ and an arithmetic function $g$ satisfies $f \ast g = \mathbf{e}$ or $g \ast f = \mathbf{e}$, then $g$ is the Dirichlet inverse of $f$.
   - (iv) (Cancellation) If $f(1) \ne 0$ and $f \ast g = f \ast h$, then $g = h$.
7. (Partial sums) If $x$ is a real number with $0 \le x$, then
   $$
   \begin{aligned}
   &\sum_{n=1}^{\lfloor x \rfloor} (f \ast g)(n) \\
   &\quad = \sum_{a=1}^{\lfloor x \rfloor} f(a) \sum_{b=1}^{\lfloor x/a \rfloor} g(b).
   \end{aligned}
   $$
   The right-hand side is the sum of the terms $f(a) \sum_{b=1}^{\lfloor x/a \rfloor} g(b)$ given for $1 \le a \le \lfloor x \rfloor$. In particular, if $g = \mathbf{1}$, then
   $$
   \sum_{n=1}^{\lfloor x \rfloor} \sum_{d \mid n} f(d) = \sum_{a=1}^{\lfloor x \rfloor} f(a) \left\lfloor \frac{x}{a} \right\rfloor.
   $$
:::

## 직관

두 다항식을 곱할 때 $x^a$의 계수와 $x^b$의 계수를 곱해 $x^{a+b}$의 계수에 모으듯, 디리클레 곱은 $f(a)$와 $g(b)$를 곱해 $ab$에서의 값에 모읍니다. 지수를 더하는 대신 자연수를 곱하는 것이 다릅니다. 그래서 다항식의 곱이 교환·결합법칙을 따르듯 디리클레 곱도 따르고, 상수 다항식 $1$에 해당하는 것이 $1$에서만 $1$이고 나머지에서 $0$인 $\mathbf{e}$입니다.

비유의 각 부분은 이렇게 맞습니다. "계수를 곱해 모은다"는 정의의 합 $\sum_{ab = n} f(a)g(b)$이고, "지수를 더한다"는 "자연수를 곱한다"로 바뀝니다. 계수를 끝없이 이어 가는 멱급수에서 상수항이 $0$이 아니면 곱해서 $1$이 되는 멱급수의 계수를 차례로 풀 수 있는 것처럼, $f(1) \ne 0$이면 $g(1), g(2), \dots$를 차례로 풀어 디리클레 역을 얻습니다. $g(n)$을 정하는 식에는 $n$보다 작은 $b$에서의 $g(b)$만 나오기 때문입니다. 이것이 (6)의 (ii)의 점화식입니다.

(7)은 곱이 $x$ 이하인 쌍 $(a, b)$ 위의 합을, 곱 $ab$마다 묶어 더하는 것과 첫째 성분 $a$마다 묶어 더하는 것이 같다는 뜻입니다. $g = \mathbf{1}$이면 $a$를 첫째 성분으로 갖는 쌍이 $\lfloor x/a \rfloor$개이므로 $f(a)$가 그만큼 더해집니다.

## 성질의 증명

:::proof
아래에서 $n$은 자연수이고, 유한집합 위의 합의 번호는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것, (나눔)의 번호는 [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 것이다. 곱 $f(a)g(b)h(c)$는 (K2)에 의해 괄호를 어떻게 치든 같다.

**(1)** (i) (나눔)의 (1)의 (ii)에 의해 $\operatorname{Div}_2(1) = \{(1, 1)\}$이므로 유한집합 위의 합의 (1)의 (iii)에 의해 $(f \ast g)(1) = f(1)g(1)$이다. $p$가 소수이면 $\operatorname{Div}_2(p)$는 서로 다른 두 순서쌍 $(1, p)$, $(p, 1)$로 이루어지므로, 유한집합 위의 합의 (5)의 (i)을 $\{(1, p)\}$와 $\{(p, 1)\}$에 쓰고 (1)의 (iii)을 쓰면 $(f \ast g)(p) = f(1)g(p) + f(p)g(1)$이다.

(ii) $(f \ast g)(p^k) = \sum_{d \mid p^k} f(d)\, g(p^k/d)$이다. 유한집합 위의 합의 (5)의 (ii)를 $E = \{1\}$에 쓰면($1 \in \operatorname{Div}(p^k)$이고 $p^k/1 = p^k$) 이 합은 $f(1)g(p^k) + \sum_{d \in \operatorname{Div}(p^k) - \{1\}} f(d)\, g(p^k/d)$이다. (나눔)의 (1)의 (iii)의 전단사($j$를 $p^j$로 보내는 함수)와 유한집합 위의 합의 (3), (2)의 (i)에 의해 뒤의 합은 $\sum_{j=1}^{k} f(p^j)\, g(p^k/p^j)$이고, 같은 (1)의 (iii)에 의해 $p^k/p^j = p^{k-j}$이다. $k = 0$이면 뒤의 합은 빈 합 $0$이다.

(iii) $\mathbf{1}(n/d) = 1$이므로 (K4)에 의해 $(f \ast \mathbf{1})(n) = \sum_{d \mid n} f(d) \cdot 1 = \sum_{d \mid n} f(d)$이다.

**(2)** (나눔)의 (3)의 (i)을 $t(a, b) = f(a)g(b)$에 쓰면 $(f \ast g)(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} f(b)g(a)$이고, (K1)에 의해 이것은 $\sum_{(a, b) \in \operatorname{Div}_2(n)} g(a)f(b) = (g \ast f)(n)$이다. 모든 $n$에서 값이 같으므로 [[function|함수]]의 같음에 의해 $f \ast g = g \ast f$이다.

**(3)** 곱이 $n$인 세 자연수의 집합을
$$
\begin{aligned}
T = \{\bigl((a, b), c\bigr) \in {}&(\mathbb{N} \times \mathbb{N}) \times \mathbb{N} : \\
&abc = n\}
\end{aligned}
$$
로 두자(증명 안에서만 쓰는 이름이다). $((a, b), c) \in T$이면 $n = a(bc) = b(ac) = c(ab)$이므로 $a$, $b$, $c$는 $n$의 양의 약수이고 (나눔)의 (1)의 (i)에 의해 $\{1, \dots, n\}$에 든다. 따라서 $T$는 유한집합 $(\{1, \dots, n\} \times \{1, \dots, n\}) \times \{1, \dots, n\}$(유한집합 위의 합의 (7)을 두 번)의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $T$ 위의 함수 $u$를 $u((a, b), c) = f(a)g(b)h(c)$로 두자.

$((f \ast g) \ast h)(n) = \sum_T u$이다. $((a, b), c)$를 $(ab, c)$로 보내는 함수 $q : T \to \operatorname{Div}_2(n)$이 있다($ab$, $c$는 자연수이고 $(ab)c = n$). $(e, c) \in \operatorname{Div}_2(n)$에서의 섬유를 $T_{(e, c)}$라 하면, $(a, b)$에 $((a, b), c)$를 대응시키는 함수는 $\operatorname{Div}_2(e)$에서 $T_{(e, c)}$로의 전단사이다. 실제로 $ab = e$이면 $abc = ec = n$이고 $q((a, b), c) = (e, c)$이며, 단사는 첫째 성분의 비교로, 전사는 섬유의 정의로 보인다. 따라서 유한집합 위의 합의 (3)과 (4)의 (i)에 의해
$$
\begin{aligned}
\sum_{T_{(e, c)}} u &= \sum_{(a, b) \in \operatorname{Div}_2(e)} f(a)g(b)\,h(c) \\
&= (f \ast g)(e)\, h(c)
\end{aligned}
$$
이고, 유한집합 위의 합의 (6)을 $q$에 쓰면 $\sum_T u = \sum_{(e, c) \in \operatorname{Div}_2(n)} (f \ast g)(e)\,h(c) = ((f \ast g) \ast h)(n)$이다.

$(f \ast (g \ast h))(n) = \sum_T u$이다. $((a, b), c)$를 $(a, bc)$로 보내는 함수 $q' : T \to \operatorname{Div}_2(n)$을 쓰면, $(a, m) \in \operatorname{Div}_2(n)$에서의 섬유는 $(b, c)$에 $((a, b), c)$를 대응시키는 전단사로 $\operatorname{Div}_2(m)$과 짝지어진다. 같은 계산으로 그 섬유 위의 $u$의 합은 $f(a)\sum_{(b, c) \in \operatorname{Div}_2(m)} g(b)h(c) = f(a)\,(g \ast h)(m)$이고, (6)에 의해 $\sum_T u = (f \ast (g \ast h))(n)$이다.

두 값이 같고 $n$은 아무 자연수였으므로 $(f \ast g) \ast h = f \ast (g \ast h)$이다.

**(4)** (K3), (K12)의 (i)과 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&((f + g) \ast h)(n) \\
&\quad = \sum_{(a, b)} \bigl(f(a) + g(a)\bigr) h(b) \\
&\quad = \sum_{(a, b)} f(a)h(b) + \sum_{(a, b)} g(a)h(b)
\end{aligned}
$$
이고(합은 $\operatorname{Div}_2(n)$ 위의 합), 이것은 $(f \ast h)(n) + (g \ast h)(n)$이다. 같은 (4)의 (i)에 의해 $((cf) \ast g)(n) = \sum c f(a)g(b) = c\,(f \ast g)(n)$이다. 나머지 두 등식은 (2)로 앞의 두 등식에서 얻는다.

**(5)** $(n, 1) \in \operatorname{Div}_2(n)$이다. $(a, b) \in \operatorname{Div}_2(n)$이고 $(a, b) \ne (n, 1)$이면 $b \ne 1$이다($b = 1$이면 $a = n$). $b \ge 1$이므로 (Z5)에 의해 $1 < b$이고 (Z1)에 의해 $b \ge 2$이므로 $\mathbf{e}(b) = 0$, 곧 $f(a)\mathbf{e}(b) = 0$이다((K9)). 유한집합 위의 합의 (5)의 (iii)을 $E = \{(n, 1)\}$에 쓰면(등호의 경우) $(f \ast \mathbf{e})(n) = f(n)\mathbf{e}(1) = f(n)$이다. (2)에 의해 $\mathbf{e} \ast f = f$이다.

$N \ge 1$이면 유한집합 위의 합의 (2)의 (i)에 의해 $\sum_{n=1}^{N} \mathbf{e}(n) = \sum_{n \in \{1, \dots, N\}} \mathbf{e}(n)$이고, $1 \in \{1, \dots, N\}$이며 $2 \le n$인 $n$에서 $\mathbf{e}(n) = 0$이므로 같은 (5)의 (iii)을 $E = \{1\}$에 쓰면 이 합은 $\mathbf{e}(1) = 1$이다.

**(6)** (i) (1)의 (i)에 의해 $f(1)g(1) = (f \ast g)(1) = \mathbf{e}(1) = 1$이다. $f(1) = 0$이면 (K9)에 의해 왼쪽이 $0$이 되어 (K4)의 $0 \ne 1$과 어긋난다.

(ii) 먼저 $R(n)$에 대한 사실. $(a, b) \in R(n)$이면 $a \ge 1$, $a \ne 1$이므로 (Z5)와 (Z1)에 의해 $a \ge 2$이고, $b \ge 1$이므로 (Z3)과 (Z7)에 의해 $n = ab \ge 2b = b + b \ge b + 1$이고, (L3)과 (Z6)에 의해 $b < n$이다. 또 $(1, n) \in \operatorname{Div}_2(n)$이고, $\operatorname{Div}_2(n)$에서 $(1, n)$을 뺀 집합은 $R(n)$이다($(a, b) \in \operatorname{Div}_2(n)$이고 $a = 1$이면 $b = n$이다). 따라서 유한집합 위의 합의 (5)의 (ii)와 (1)의 (iii)에 의해, 함수 $v$가 $\{1, \dots, n\}$ 위에서 정해져 있으면(나눔의 (1)의 (i)에 의해 $\operatorname{Div}_2(n)$의 둘째 성분은 $\{1, \dots, n\}$에 든다)
$$
\begin{aligned}
&\sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\, v(b) \\
&\quad = f(1)\, v(n) + \sum_{(a, b) \in R(n)} f(a)\, v(b)
\end{aligned}
$$
이다. 이것을 (가)라 하자.

자연수 $N$에 대하여, 함수 $v : \{1, \dots, N\} \to \mathbb{R}$가 **$N$까지의 해**라는 것을 $1 \le n \le N$인 모든 정수 $n$에서
$$
\sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\, v(b) = \mathbf{e}(n)
$$
인 것으로 정하자. 여기서 $b \le n \le N$이므로 $v(b)$가 정해진다. 명제 $S_N$: "$N$까지의 해가 정확히 하나 있다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다.

먼저 다음 (나)를 본다. $M \le N$인 자연수 $M$과 $N$까지의 해 $v$에 대하여, 제한 $v|_{\{1, \dots, M\}}$([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 제한)은 $M$까지의 해이다. $1 \le n \le M$이면 $\operatorname{Div}_2(n)$의 둘째 성분 $b$는 $b \le n \le M$이므로 $v|_{\{1, \dots, M\}}(b) = v(b)$이고, 방정식이 그대로 성립하기 때문이다.

기초 단계: $\operatorname{Div}_2(1) = \{(1, 1)\}$이므로 $1$까지의 해는 $f(1)v(1) = 1$을 만족하는 함수 $v : \{1\} \to \mathbb{R}$이다. $f(1) \ne 0$이므로 (K8)의 (iii)에 의해 그런 값은 $v(1) = f(1)^{-1}$ 하나뿐이고, 집합 $\{(1, f(1)^{-1})\}$이 그런 함수이다.

귀납 단계: $S_N$이 참이고 $v_N$을 하나뿐인 $N$까지의 해라 하자. $(a, b) \in R(N + 1)$이면 $b < N + 1$, 곧 (Z1)에 의해 $b \le N$이므로
$$
c = -f(1)^{-1} \sum_{(a, b) \in R(N+1)} f(a)\, v_N(b)
$$
가 정해진다. $w = v_N \cup \{(N + 1, c)\}$로 두면 [[finite-set|유한집합]]의 (F1)에 의해 $w$는 $\{1, \dots, N + 1\}$ 위의 실숫값 함수이고 $w|_{\{1, \dots, N\}} = v_N$, $w(N + 1) = c$이다. $1 \le n \le N$이면 $n$에서의 방정식은 둘째 성분 $b \le N$에서 $w(b) = v_N(b)$이므로 $v_N$의 방정식과 같다. $n = N + 1 \ge 2$이면 $\mathbf{e}(N + 1) = 0$이고, (가)와 $w(b) = v_N(b)$($b \le N$)에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in \operatorname{Div}_2(N+1)} f(a)\, w(b) \\
&\quad = f(1)\,c + \sum_{(a, b) \in R(N+1)} f(a)\, v_N(b) \\
&\quad = 0
\end{aligned}
$$
이다($f(1)c$는 $c$의 정의에 의해 뒤의 합의 음수이다). 따라서 $w$는 $N + 1$까지의 해이다. 거꾸로 $w'$이 $N + 1$까지의 해이면 (나)에 의해 $w'|_{\{1, \dots, N\}}$은 $N$까지의 해이므로 $S_N$에 의해 $v_N$과 같고, $N + 1$에서의 방정식과 (가)에 의해 $f(1)\,w'(N + 1) = -\sum_{R(N+1)} f(a)v_N(b)$이므로 (K11)에 의해 $w'(N + 1) = c$이다. [[function|함수]]의 같음에 의해 $w' = w$이다. 따라서 $S_{N+1}$이 참이다.

이제 자연수 $N$마다 하나뿐인 $N$까지의 해를 $v_N$이라 하자. $M \le N$이면 (나)와 $S_M$에 의해 $v_N|_{\{1, \dots, M\}} = v_M$이다. [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수. 정확히 하나임이 증명된 대상은 "이미 정해진 대상"이다)에 의해 $n$에서의 값이 $v_n(n)$인 산술함수 $g$가 있다. $n$이 자연수이고 $b \in \operatorname{Div}(n)$이면 $b \le n$이므로 $g(b) = v_b(b) = v_n(b)$이고, 따라서
$$
\begin{aligned}
(f \ast g)(n) &= \sum_{(a, b) \in \operatorname{Div}_2(n)} f(a)\, v_n(b) \\
&= \mathbf{e}(n)
\end{aligned}
$$
이다. 곧 $f \ast g = \mathbf{e}$이다.

유일성: $g'$이 $f \ast g' = \mathbf{e}$인 산술함수이면 모든 자연수 $N$에서 $g'|_{\{1, \dots, N\}}$은 $N$까지의 해이므로 $v_N$과 같고, $g'(N) = v_N(N) = g(N)$이다. 따라서 $g' = g$이다.

나머지: (2)에 의해 $g \ast f = f \ast g = \mathbf{e}$이다. $g(1) = v_1(1) = f(1)^{-1}$이다. $n \ge 2$이면 $n$에서의 방정식과 (가)에서 $f(1)g(n) + \sum_{R(n)} f(a)g(b) = 0$이므로 $g(n)$은 진술의 식과 같다((K8), (K9)).

(iii) $g \ast f = \mathbf{e}$이면 (2)에 의해 $f \ast g = \mathbf{e}$이다. (ii)의 유일성에 의해 $g$는 디리클레 역이다.

(iv) $k$를 $f$의 디리클레 역이라 하면 $k \ast f = \mathbf{e}$이다. (5)와 (3)에 의해
$$
\begin{aligned}
g &= \mathbf{e} \ast g = (k \ast f) \ast g \\
&= k \ast (f \ast g) = k \ast (f \ast h) \\
&= (k \ast f) \ast h = \mathbf{e} \ast h = h
\end{aligned}
$$
이다.

**(7)** [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (5)를 $t(a, b) = f(a)g(b)$에 쓰면
$$
\sum_{m=1}^{\lfloor x \rfloor} (f \ast g)(m) = \sum_{a=1}^{\lfloor x \rfloor} \sum_{b=1}^{\lfloor x/a \rfloor} f(a)\, g(b)
$$
이다. $a$마다 안쪽 합은 유한집합 위의 합의 (2)의 (i)과 (4)의 (i)에 의해 $f(a)\sum_{b=1}^{\lfloor x/a \rfloor} g(b)$이고, [[finite-sum-of-reals|실수의 유한 합]]의 (4)(범위 안의 항에만 의존)에 의해 바깥 합에서 항을 이것으로 바꿔도 된다. $g = \mathbf{1}$이면, $0 < a$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (i)과 (4)의 (iii)에 의해 $0 \le x/a$이고 바닥 함수의 (1)의 (i)에 의해 $0 \le \lfloor x/a \rfloor$이므로 유한집합 위의 합의 (2)의 (i)과 (4)의 (iv), [[finite-set|유한집합]]의 (F2)에 의해 $\sum_{b=1}^{\lfloor x/a \rfloor} 1 = \lfloor x/a \rfloor$이고, (1)의 (iii)에 의해 왼쪽의 항은 $\sum_{d \mid n} f(d)$이다.
:::

## 예시와 반례

:::example[𝟏 의 디리클레 역의 처음 값]
$\mathbf{1}(1) = 1 \ne 0$이므로 (6)의 (ii)에 의해 $\mathbf{1}$의 디리클레 역 $g$가 있습니다. $R(n)$의 쌍 $(a, b)$에서 $b$는 $n$보다 작은 $n$의 양의 약수를 하나씩 지나므로, 점화식은 "$g(n)$은 $n$보다 작은 $n$의 양의 약수 $b$에 걸친 $g(b)$의 합의 음수"라는 것이 됩니다. 차례로
$$
\begin{aligned}
g(1) &= 1, \quad g(2) = -g(1) = -1, \\
g(3) &= -g(1) = -1, \\
g(4) &= -(g(1) + g(2)) = 0, \\
g(5) &= -g(1) = -1, \\
g(6) &= -(g(1) + g(2) + g(3)) = 1
\end{aligned}
$$
입니다. 검산으로 $(\mathbf{1} \ast g)(6) = g(1) + g(2) + g(3) + g(6) = 1 - 1 - 1 + 1 = 0 = \mathbf{e}(6)$입니다.
:::

:::example[항등 산술함수끼리의 곱]
$(\operatorname{id} \ast \operatorname{id})(n) = \sum_{(a, b) \in \operatorname{Div}_2(n)} ab = \sum_{(a, b) \in \operatorname{Div}_2(n)} n = n\,|\operatorname{Div}_2(n)|$입니다(유한집합 위의 합의 (4)의 (iv)). $n = 6$이면 쌍 $(1, 6)$, $(2, 3)$, $(3, 2)$, $(6, 1)$의 네 항이 모두 $6$이므로 $24$입니다.
:::

:::counterexample[값마다의 곱의 항등원 𝟏]
$\mathbf{1}$은 값마다의 곱의 항등원이지만($f\mathbf{1} = f$) 디리클레 곱의 항등원이 아닙니다. (1)의 (i)에 의해 $(\mathbf{1} \ast \mathbf{1})(2) = 1 \cdot 1 + 1 \cdot 1 = 2 \ne 1 = \mathbf{1}(2)$입니다. 디리클레 곱의 항등원은 (5)의 $\mathbf{e}$입니다.
:::

:::counterexample[1 에서 0 인 함수에는 역이 없다]
$f = \operatorname{id} - \mathbf{1}$, 곧 $f(n) = n - 1$이면 $f(1) = 0$이므로 (6)의 (i)에 의해 $f \ast g = \mathbf{e}$인 $g$가 없습니다. 실제로 어떤 $g$를 잡든 $(f \ast g)(1) = 0 \cdot g(1) = 0 \ne 1$입니다.
:::

## 확인 질문

:::check[$f(n) = n + 1$로 정한 산술함수의 디리클레 역 $g$에서 $g(2)$는?]
$f(1) = 2$이므로 $g(1) = \tfrac{1}{2}$이고, $R(2) = \{(2, 1)\}$이므로 $g(2) = -\tfrac{1}{2} \cdot f(2)\,g(1) = -\tfrac{1}{2} \cdot 3 \cdot \tfrac{1}{2} = -\tfrac{3}{4}$입니다. 검산: $(f \ast g)(2) = f(1)g(2) + f(2)g(1) = -\tfrac{3}{2} + \tfrac{3}{2} = 0$입니다.
:::

:::check[(7)을 $f = \mathbf{1}$, $x = 6$에 쓰면 무엇과 무엇이 같다는 뜻인가?]
왼쪽은 $\sum_{n=1}^{6} \sum_{d \mid n} 1$, 곧 $1$부터 $6$까지 각 수의 양의 약수의 개수 $1, 2, 2, 3, 2, 4$의 합 $14$이고, 오른쪽은 $\lfloor 6/1 \rfloor + \lfloor 6/2 \rfloor + \dots + \lfloor 6/6 \rfloor = 6 + 3 + 2 + 1 + 1 + 1 = 14$입니다.
:::
