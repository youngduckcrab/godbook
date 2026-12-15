---
title: 약수의 쌍과 서로소인 약수로 나누기
title_en: Divisor Pairs and Splitting Divisors over Coprime Factors
aliases: [약수의 집합, 약수의 쌍, 약수 위의 합, set of divisors, divisor pairs, sum over divisors, divisors of a product of coprime numbers]
kind: theorem
field: number-theory
msc: ["11A05", "11A25"]
level: undergrad
summary: 자연수 n 의 양의 약수 전체의 집합 Div(n) 과 곱이 n 인 자연수의 순서쌍 전체의 집합 Div₂(n) 을 정하고, 약수 위의 합 Σ_{d|n} 을 그 위의 합으로 쓴다. d 를 (d, n/d) 로 보내는 대응이 둘 사이의 전단사이고, m 과 n 이 서로소이면 Div(m) × Div(n) 에서 Div(mn) 으로 곱하는 대응이 전단사임을 증명한다. 끝으로 곱이 x 이하인 순서쌍 위의 합을 곱마다 묶거나 첫째 성분마다 묶어 쓴다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, integer-cancellation, greatest-common-divisor, common-divisor-divides-gcd, bezout-identity, coprime-divides-product, coprime-divisors-product-divides, prime-power-divisors, real-number-arithmetic, real-order-axioms, order-properties-of-reals, floor-function, multiples-up-to-n, finite-sum-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积 절의 정의 dirichlet.md:7–11, 性质 소절의 곱셈적 함수의 곱에 관한 정리의 증명 dirichlet.md:110–122; 狄利克雷双曲线法 (hyperbola.md), Dirichlet 双曲线法 절 hyperbola.md:11–17, 35–39
    checked: original
    note: "출처는 디리클레 곱을 Σ_{k|n} f(k)g(n/k) = Σ_{kℓ=n} f(k)g(ℓ) 로 두 가지로 적고(dirichlet.md:10), 두 합이 같다는 것을 따로 보이지 않는다. 이 항목의 (2)와 (3)이 그 두 꼴을 잇는다. 곱셈적 함수의 곱이 곱셈적이라는 정리의 증명(dirichlet.md:110–122)은 서로소인 n₁, n₂ 에 대해 n₁n₂ 의 약수 k 를 소인수가 n₁ 의 것인지 n₂ 의 것인지에 따라 k₁k₂ 로 나누면 k₁, k₂ 가 n₁, n₂ 의 약수를 지나고, 거꾸로 k₁k₂ 는 n₁n₂ 의 약수라고 설명한다(dirichlet.md:122). 이 항목의 (4)가 이 대응이 전단사임을 진술한다. 이 항목은 소인수분해를 쓰지 않고, 역방향을 d ↦ (gcd(d, m), gcd(d, n)) 으로 정해 베주 항등식으로 증명한다. 출처의 쌍곡선법 절은 h = f ∗ g 의 앞부분 합 H(n) = Σ_{k=1}^n Σ_{xy=k} f(x)g(y) 가 쌍곡선 xy = n 아래의 격자점 위의 합이라 적고(hyperbola.md:11–17), x₀ > n 으로 두어 H(n) = Σ_{x=1}^n f(x)G(⌊n/x⌋) 를 얻는다(hyperbola.md:35–39, G 는 g 의 앞부분 합). 이 항목의 (5)는 그 격자점 위의 합을 두 가지로 묶는 것이고, n 대신 0 이상인 실수 x 로 진술한다. 기호 Div(n), Div₂(n) 은 이 사이트가 붙였다(이 사이트에서 D(a, b) 는 공약수의 집합이다)."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 디리클레 역의 존재 증명 통독, μ 부분합과 Σφ(d) = n 재계산."
added: 2026-12-15
---

:::statement
양의 약수와 정수의 순서 (Z1)–(Z3)은 [[prime-number|소수]]의 것이고, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 것이며, 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이다. 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이고, 거듭제곱 $p^j$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 유한집합, $\{1, \dots, n\}$, 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 실수의 계산과 나눗셈 $a/b$는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, (K7)에 의해 정수는 실수이며 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 실수의 유한 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**약수의 집합과 약수의 쌍의 집합.** 자연수 $n$에 대하여
$$
\begin{aligned}
\operatorname{Div}(n) &= \{d \in \mathbb{N} : d \mid n\}, \\
\operatorname{Div}_2(n) &= \{(a, b) \in \mathbb{N} \times \mathbb{N} : \\
&\qquad ab = n\}
\end{aligned}
$$
로 쓴다. $\operatorname{Div}(n)$은 $n$의 양의 약수 전체의 집합이고, $\operatorname{Div}_2(n)$의 원소를 $n$의 **약수의 쌍**(divisor pair)이라 한다. 아래 (1)에 의해 둘 다 유한집합이다.

**약수 위의 합.** 자연수 $n$의 양의 약수 $d$마다 실수 $F(d)$가 $d$에 대한 식이나 $\operatorname{Div}(n)$을 포함하는 집합 위의 실숫값 함수로 정해져 있을 때
$$
\sum_{d \mid n} F(d) = \sum_{d \in \operatorname{Div}(n)} F(d)
$$
로 쓰고 **$n$의 약수 위의 합**이라 한다. 합의 첨자 $d$는 기호 안에서만 쓰는 이름이고, 이 기호에서 $d$는 늘 $n$의 양의 약수 위를 움직인다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (유한집합과 작은 경우)
   - (i) $\operatorname{Div}(n) \subseteq \{1, \dots, n\}$이고 $\operatorname{Div}_2(n) \subseteq \{1, \dots, n\} \times \{1, \dots, n\}$이다. 따라서 둘 다 유한집합이다. $1$과 $n$은 $\operatorname{Div}(n)$의 원소이다.
   - (ii) $\operatorname{Div}(1) = \{1\}$이고 $\operatorname{Div}_2(1) = \{(1, 1)\}$이다. $p$가 소수이면 $\operatorname{Div}(p) = \{1, p\}$이고 $\operatorname{Div}_2(p) = \{(1, p), (p, 1)\}$이며, 이 두 순서쌍은 서로 다르다.
   - (iii) $p$가 소수이고 $k$가 $0$ 이상인 정수이면 $1 \in \operatorname{Div}(p^k)$이고, $j$에 $p^j$를 대응시키는 함수 $\{1, \dots, k\} \to \operatorname{Div}(p^k) - \{1\}$은 전단사이다. $1 \le j \le k$인 정수 $j$에 대하여 $p^k / p^j = p^{k-j}$이다.
2. (약수와 약수의 쌍)
   - (i) $d \in \operatorname{Div}(n)$이면 실수 $n/d$는 자연수이고 $n/d \in \operatorname{Div}(n)$이며 $d \cdot (n/d) = n$, $n/(n/d) = d$이다.
   - (ii) $d$에 순서쌍 $(d, n/d)$를 대응시키는 함수 $\alpha_n : \operatorname{Div}(n) \to \operatorname{Div}_2(n)$은 전단사이고, 그 역함수는 $(a, b)$를 $a$로 보낸다. 곧 $(a, b) \in \operatorname{Div}_2(n)$이면 $a \in \operatorname{Div}(n)$이고 $b = n/a$이다. 따라서 $|\operatorname{Div}_2(n)| = |\operatorname{Div}(n)|$이다.
   - (iii) $(a, b)$를 $(b, a)$로 보내는 함수 $\operatorname{Div}_2(n) \to \operatorname{Div}_2(n)$과, $d$를 $n/d$로 보내는 함수 $\operatorname{Div}(n) \to \operatorname{Div}(n)$은 전단사이다.
3. (약수 위의 합의 여러 꼴)
   - (i) $t$가 $\operatorname{Div}_2(n)$ 위의 실숫값 함수이면
     $$
     \begin{aligned}
     &\sum_{(a, b) \in \operatorname{Div}_2(n)} t(a, b) \\
     &\quad = \sum_{d \mid n} t(d, n/d) \\
     &\quad = \sum_{(a, b) \in \operatorname{Div}_2(n)} t(b, a)
     \end{aligned}
     $$
     이다.
   - (ii) 위의 약속처럼 $F(d)$가 정해져 있으면 $\displaystyle\sum_{d \mid n} F(d) = \sum_{d \mid n} F(n/d)$이다.
4. (서로소인 두 수의 약수) $m$, $n$이 자연수이고 $\gcd(m, n) = 1$이라 하자.
   - (i) $d_1 \in \operatorname{Div}(m)$이고 $d_2 \in \operatorname{Div}(n)$이면 $\gcd(d_1, d_2) = 1$이다.
   - (ii) $(d_1, d_2)$에 $d_1 d_2$를 대응시키는 함수 $\operatorname{Div}(m) \times \operatorname{Div}(n) \to \operatorname{Div}(mn)$은 전단사이다. 그 역함수는 $d$를 $\bigl(\gcd(d, m), \gcd(d, n)\bigr)$로 보낸다.
   - (iii) $\bigl((a_1, b_1), (a_2, b_2)\bigr)$에 $(a_1 a_2, b_1 b_2)$를 대응시키는 함수 $\operatorname{Div}_2(m) \times \operatorname{Div}_2(n) \to \operatorname{Div}_2(mn)$은 전단사이다.
5. (곱이 $x$ 이하인 쌍 위의 합) $x$가 $0 \le x$인 실수이고, 이 항목 안에서
   $$
   \begin{aligned}
   H(x) = \{(a, b) \in {}&\mathbb{N} \times \mathbb{N} : \\
   &ab \le x\}
   \end{aligned}
   $$
   로 쓰자. $H(x)$는 유한집합이고, $H(x)$ 위의 모든 실숫값 함수 $t$에 대하여
   $$
   \begin{aligned}
   &\sum_{(a, b) \in H(x)} t(a, b) \\
   &\quad = \sum_{m=1}^{\lfloor x \rfloor} \sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b) \\
   &\quad = \sum_{a=1}^{\lfloor x \rfloor} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)
   \end{aligned}
   $$
   이다. 가운데는 $1 \le m \le \lfloor x \rfloor$인 정수 $m$에서 정해진 항 $\sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b)$의 합이고, 오른쪽은 $1 \le a \le \lfloor x \rfloor$인 정수 $a$에서 정해진 항 $\sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)$의 합이다. $x < 1$이면 세 수는 모두 $0$이다.
:::

:::english
Positive divisors and the order facts (Z1)–(Z3) of integers are as in the entry on prime numbers, (Z5)–(Z8) and (L1)–(L3) are as in the entry on the well-ordering principle, and divisibility $a \mid b$ is as in the entry on divisibility. The greatest common divisor and coprimality are as in the entry on the greatest common divisor, and powers $p^j$ are as in the entry on prime power divisors. Finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Arithmetic of real numbers and division $a/b$ are as in the entry on the arithmetic of real numbers; by (K7) integers are real numbers, and by (10) of the order properties of real numbers an inequality between integers means the same whether read for integers or for real numbers. The floor $\lfloor x \rfloor$ is as in the entry on the floor function, finite sums of reals $\sum_{i=1}^{n}$ are as in the entry on finite sums of reals, and sums over a finite set $\sum_{x \in A}$ are as in the entry on sums over a finite set.

**Sets of divisors and of divisor pairs.** For a natural number $n$ we write
$$
\begin{aligned}
\operatorname{Div}(n) &= \{d \in \mathbb{N} : d \mid n\}, \\
\operatorname{Div}_2(n) &= \{(a, b) \in \mathbb{N} \times \mathbb{N} : \\
&\qquad ab = n\}.
\end{aligned}
$$
$\operatorname{Div}(n)$ is the set of all positive divisors of $n$, and an element of $\operatorname{Div}_2(n)$ is called a **divisor pair** of $n$. By (1) below both are finite sets.

**Sums over divisors.** When, for each positive divisor $d$ of a natural number $n$, a real number $F(d)$ is given by an expression in $d$ or by a real-valued function on a set containing $\operatorname{Div}(n)$, we write
$$
\sum_{d \mid n} F(d) = \sum_{d \in \operatorname{Div}(n)} F(d)
$$
and call it the **sum over the divisors of $n$**. The summation index $d$ is a name used only inside the symbol, and in this symbol $d$ always runs over the positive divisors of $n$.

The following hold. Below, $n$ is a natural number.

1. (Finite sets and small cases)
   - (i) $\operatorname{Div}(n) \subseteq \{1, \dots, n\}$ and $\operatorname{Div}_2(n) \subseteq \{1, \dots, n\} \times \{1, \dots, n\}$. Hence both are finite sets. $1$ and $n$ are elements of $\operatorname{Div}(n)$.
   - (ii) $\operatorname{Div}(1) = \{1\}$ and $\operatorname{Div}_2(1) = \{(1, 1)\}$. If $p$ is a prime, then $\operatorname{Div}(p) = \{1, p\}$ and $\operatorname{Div}_2(p) = \{(1, p), (p, 1)\}$, and these two ordered pairs are distinct.
   - (iii) If $p$ is a prime and $k$ is an integer with $k \ge 0$, then $1 \in \operatorname{Div}(p^k)$, and the function $\{1, \dots, k\} \to \operatorname{Div}(p^k) - \{1\}$ sending $j$ to $p^j$ is a bijection. For every integer $j$ with $1 \le j \le k$, $p^k / p^j = p^{k-j}$.
2. (Divisors and divisor pairs)
   - (i) If $d \in \operatorname{Div}(n)$, then the real number $n/d$ is a natural number, $n/d \in \operatorname{Div}(n)$, $d \cdot (n/d) = n$ and $n/(n/d) = d$.
   - (ii) The function $\alpha_n : \operatorname{Div}(n) \to \operatorname{Div}_2(n)$ sending $d$ to the ordered pair $(d, n/d)$ is a bijection, and its inverse sends $(a, b)$ to $a$. That is, if $(a, b) \in \operatorname{Div}_2(n)$, then $a \in \operatorname{Div}(n)$ and $b = n/a$. Hence $|\operatorname{Div}_2(n)| = |\operatorname{Div}(n)|$.
   - (iii) The function $\operatorname{Div}_2(n) \to \operatorname{Div}_2(n)$ sending $(a, b)$ to $(b, a)$ and the function $\operatorname{Div}(n) \to \operatorname{Div}(n)$ sending $d$ to $n/d$ are bijections.
3. (Forms of sums over divisors)
   - (i) If $t$ is a real-valued function on $\operatorname{Div}_2(n)$, then
     $$
     \begin{aligned}
     &\sum_{(a, b) \in \operatorname{Div}_2(n)} t(a, b) \\
     &\quad = \sum_{d \mid n} t(d, n/d) \\
     &\quad = \sum_{(a, b) \in \operatorname{Div}_2(n)} t(b, a).
     \end{aligned}
     $$
   - (ii) If $F(d)$ is given as in the convention above, then $\displaystyle\sum_{d \mid n} F(d) = \sum_{d \mid n} F(n/d)$.
4. (Divisors of coprime numbers) Let $m$, $n$ be natural numbers with $\gcd(m, n) = 1$.
   - (i) If $d_1 \in \operatorname{Div}(m)$ and $d_2 \in \operatorname{Div}(n)$, then $\gcd(d_1, d_2) = 1$.
   - (ii) The function $\operatorname{Div}(m) \times \operatorname{Div}(n) \to \operatorname{Div}(mn)$ sending $(d_1, d_2)$ to $d_1 d_2$ is a bijection. Its inverse sends $d$ to $\bigl(\gcd(d, m), \gcd(d, n)\bigr)$.
   - (iii) The function $\operatorname{Div}_2(m) \times \operatorname{Div}_2(n) \to \operatorname{Div}_2(mn)$ sending $\bigl((a_1, b_1), (a_2, b_2)\bigr)$ to $(a_1 a_2, b_1 b_2)$ is a bijection.
5. (Sums over pairs with product at most $x$) Let $x$ be a real number with $0 \le x$, and within this entry write
   $$
   \begin{aligned}
   H(x) = \{(a, b) \in {}&\mathbb{N} \times \mathbb{N} : \\
   &ab \le x\}.
   \end{aligned}
   $$
   $H(x)$ is a finite set, and for every real-valued function $t$ on $H(x)$,
   $$
   \begin{aligned}
   &\sum_{(a, b) \in H(x)} t(a, b) \\
   &\quad = \sum_{m=1}^{\lfloor x \rfloor} \sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b) \\
   &\quad = \sum_{a=1}^{\lfloor x \rfloor} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b).
   \end{aligned}
   $$
   The middle term is the sum of the terms $\sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b)$ given for the integers $m$ with $1 \le m \le \lfloor x \rfloor$, and the right-hand side is the sum of the terms $\sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)$ given for the integers $a$ with $1 \le a \le \lfloor x \rfloor$. If $x < 1$, all three numbers are $0$.
:::

## 직관

$12$의 양의 약수를 늘어놓으면 $1, 2, 3, 4, 6, 12$이고, 앞에서부터와 뒤에서부터 짝을 지으면 $1 \cdot 12 = 2 \cdot 6 = 3 \cdot 4 = 12$입니다. 약수 $d$ 하나를 고르면 짝 $n/d$가 따라 정해지므로, 약수 위의 합과 곱이 $n$인 쌍 위의 합은 같은 것을 두 가지로 적은 것입니다. 이것이 (2)와 (3)입니다. 산술함수의 디리클레 곱은 이 쌍 위의 합으로 정의되므로, 이 항목이 그 계산의 바탕이 됩니다.

서로소인 두 수의 곱 $mn$의 약수는 $m$의 약수 하나와 $n$의 약수 하나를 곱한 것으로 꼭 한 가지로 쓰입니다. 두 서랍에서 물건을 하나씩 꺼내는 것과 같습니다. 꺼낸 두 물건의 조합이 다르면 결과도 다르다는 것이 단사이고, 결과마다 그것을 만드는 조합이 있다는 것이 전사입니다. 서로소가 아니면 두 서랍에 같은 물건이 들어 있어서 다른 조합이 같은 결과를 낼 수 있습니다. 아래 반례 '서로소가 아닌 2 와 2'가 그 경우입니다.

(5)는 쌍곡선 $ab = x$ 아래에 놓인 격자점 $(a, b)$ 위의 합을 두 가지로 묶은 것입니다. 곱 $ab$가 같은 점끼리 묶으면 곱이 $m$인 점들이 정확히 $\operatorname{Div}_2(m)$이고, 첫째 성분 $a$가 같은 점끼리 묶으면 $b$는 $1$부터 $\lfloor x/a \rfloor$까지입니다.

## 증명

:::idea
(2)는 약수의 정의와 소거법칙이고, (4)의 단사는 서로소인 수의 나눗셈 성질로, 전사는 $d$를 $\gcd(d, m)$과 $\gcd(d, n)$으로 나누어 베주 항등식으로 보인다. (5)는 유한집합 위의 합을 섬유로 나누어 더하는 것을 두 함수, 곧 $(a, b)$를 곱 $ab$로 보내는 함수와 첫째 성분 $a$로 보내는 함수에 쓴 것이다.
:::

:::hint
(4)의 (ii)의 전사에서는 $d_1 = \gcd(d, m)$, $d_2 = \gcd(d, n)$으로 두고 $d_1 d_2 \mid d$와 $d \mid d_1 d_2$를 따로 보입니다. 뒤의 것은 $d_1 = dx + my$, $d_2 = du + nv$를 곱해 봅니다.
:::

:::hint
(5)에서 $ab \le x$이면 $a \le ab$이므로 $a \le \lfloor x \rfloor$입니다. 첫째 성분이 $a$인 점들은 $b \le x/a$, 곧 $b \le \lfloor x/a \rfloor$인 것들입니다.
:::

:::proof
**증명 없이 쓰는 작은 사실.** 아래에서 쓰는 정수와 실수의 성질은 위에 적은 (Z…), (K…), 순서의 성질의 번호로 짚는다. 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실이다.

먼저 다음 (가)를 보인다.

(가) 자연수 $a$, $b$가 $a \mid b$이고 $b \mid a$이면 $a = b$이다. [[prime-number|소수]]의 진술에 의해 자연수 $b$의 양의 약수 $a$는 $a \le b$를 만족하고, 같은 이유로 $b \le a$이다. (L2)에 의해 $a = b$이다.

**(1)** (i) $d \in \operatorname{Div}(n)$이면 $d$는 $n$의 양의 약수이므로 소수의 진술에 의해 $1 \le d \le n$이고, $d \in \{1, \dots, n\}$이다. $(a, b) \in \operatorname{Div}_2(n)$이면 $n = ab = ba$이므로 $a \mid n$이고 $b \mid n$이며 $a$, $b$는 자연수이다. 따라서 $a, b \in \operatorname{Div}(n) \subseteq \{1, \dots, n\}$이고 $(a, b) \in \{1, \dots, n\} \times \{1, \dots, n\}$이다. [[finite-set|유한집합]]의 (F2)에 의해 $\{1, \dots, n\}$은 유한집합이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $\{1, \dots, n\} \times \{1, \dots, n\}$도 유한집합이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\operatorname{Div}(n)$과 $\operatorname{Div}_2(n)$은 유한집합이다. $n = 1 \cdot n = n \cdot 1$이므로 $1 \mid n$, $n \mid n$이다.

(ii) $\operatorname{Div}(1) \subseteq \{1, \dots, 1\} = \{1\}$이고 $1 \in \operatorname{Div}(1)$이므로 $\operatorname{Div}(1) = \{1\}$이다. $p$가 소수이면 소수의 정의에 의해 $p$의 양의 약수는 $1$과 $p$뿐이므로 $\operatorname{Div}(p) = \{1, p\}$이다. 이 두 집합의 순서쌍은 아래 (2)의 (ii)의 전단사 $\alpha_n$의 상으로 얻는다. $1/1 = 1$, $p/1 = p$이고 $p \cdot 1 = p$에 (K11)을 쓰면 $p/p = 1$이므로 $\operatorname{Div}_2(1) = \{(1, 1)\}$, $\operatorname{Div}_2(p) = \{(1, p), (p, 1)\}$이다. 소수는 $2$ 이상이므로 $1 \ne p$이고 [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 $(1, p) \ne (p, 1)$이다.

(iii) $p^k = p^k \cdot 1$이므로 $1 \in \operatorname{Div}(p^k)$이다. $1 \le j \le k$이면 소수의 거듭제곱인 약수의 (2)에 의해 $p^k = p^j \cdot p^{k-j}$이고 그 (1)의 (iv)에 의해 $p^j$는 자연수이므로 $p^j \in \operatorname{Div}(p^k)$이다. 또 그 (2)에 의해 $p^j \ge p \ge 2$이므로 $p^j \ne 1$이다. 따라서 함수가 잘 정해진다. 단사: $p^j = p^{j'}$이면 그 (2)에 의해 $j = j'$이다. 전사: $d \in \operatorname{Div}(p^k) - \{1\}$이면 그 (3)에 의해 $0 \le j \le k$이고 $d = p^j$인 정수 $j$가 있다. $j = 0$이면 $d = 1$이 되므로 $j \ne 0$이고, (Z5)와 (Z1)에 의해 $1 \le j$이다. 끝으로 $p^j \cdot p^{k-j} = p^k$이고 $p^j \ne 0$이므로 (K11)에 의해 $p^k / p^j = p^{k-j}$이다.

**(2)** (i) $d \mid n$이므로 $n = dc$인 정수 $c$가 있다. $c \le 0$이면 $0 < d$이므로 (Z2)에 의해 $n = dc \le 0$이 되어 $n$이 자연수라는 것과 어긋난다. 따라서 (Z5)에 의해 $0 < c$이고 $c$는 자연수이다. $d \ne 0$이므로 (K8)의 $d^{-1}$이 있고, (K2), (K1)과 $d d^{-1} = 1$에 의해 $n/d = (dc)\,d^{-1} = c$이다. 곧 $n/d = c$는 자연수이고, $n = c \cdot d$이므로 $c \mid n$, 곧 $n/d \in \operatorname{Div}(n)$이다. $d \cdot (n/d) = dc = n$이다. 또 $n = c \cdot d$이고 $c \ne 0$이므로 같은 계산에 의해 $n/c = d$, 곧 $n/(n/d) = d$이다.

(ii) $d \in \operatorname{Div}(n)$이면 (i)에 의해 $d$와 $n/d$는 자연수이고 $d \cdot (n/d) = n$이므로 $\alpha_n(d) \in \operatorname{Div}_2(n)$이다. $\alpha_n(d) = \alpha_n(d')$이면 첫째 성분을 비교해 $d = d'$이므로 단사이다. $(a, b) \in \operatorname{Div}_2(n)$이면 $n = a \cdot b$이므로 $a \mid n$이고 $a \in \operatorname{Div}(n)$이다. $a \ne 0$이므로 (K11)과 $a \cdot (n/a) = n = ab$에서 $b = n/a$이고, $(a, b) = \alpha_n(a)$이다. 따라서 $\alpha_n$은 전사이고, 역함수는 $(a, b)$를 $a$로 보낸다. 전단사가 있으므로 [[finite-set|유한집합]]의 (F4)와 [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $|\operatorname{Div}_2(n)| = |\operatorname{Div}(n)|$이다.

(iii) $(a, b) \in \operatorname{Div}_2(n)$이면 $ba = ab = n$이므로 $(b, a) \in \operatorname{Div}_2(n)$이다. 이 함수를 두 번 합성하면 항등함수이므로 [[inverse-function|역관계와 역함수]]에 의해 전단사이다. $d$를 $n/d$로 보내는 함수는 $\alpha_n$, 앞의 맞바꾸는 함수, $\alpha_n$의 역함수를 차례로 합성한 것이다. 실제로 $d$는 차례로 $(d, n/d)$, $(n/d, d)$, $n/d$로 간다. [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]에 의해 전단사의 합성은 전단사이다.

**(3)** (i) [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)을 전단사 $\alpha_n : \operatorname{Div}(n) \to \operatorname{Div}_2(n)$에 쓰면 첫째 등식을 얻는다. 같은 (3)을 (2)의 (iii)의 맞바꾸는 전단사 $s : \operatorname{Div}_2(n) \to \operatorname{Div}_2(n)$에 쓰면 $\sum_{(a, b)} t(s(a, b)) = \sum_{(a, b)} t(a, b)$, 곧 둘째 등식을 얻는다.

(ii) 유한집합 위의 합의 (3)을 (2)의 (iii)의 전단사($d$를 $n/d$로 보내는 함수)에 쓰면 된다.

**(4)** (i) $g = \gcd(d_1, d_2)$로 두자($d_1$, $d_2$는 $0$이 아니다). $g \mid d_1$이고 $d_1 \mid m$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $g \mid m$이고, 같은 이유로 $g \mid n$이다. [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 (1)에 의해 $g \mid \gcd(m, n) = 1$이다. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이므로 $g$는 $1$의 양의 약수이고, (가)에 의해 ($1 \mid g$이므로) $g = 1$이다.

(ii) 함수를 $\mu_{m,n}$이라 하자. $d_1 \mid m$, $d_2 \mid n$이면 $m = d_1 c_1$, $n = d_2 c_2$인 정수 $c_1$, $c_2$가 있고 $mn = (d_1 d_2)(c_1 c_2)$이므로 $d_1 d_2 \mid mn$이다. $d_1 d_2$는 자연수이므로 $\mu_{m,n}$은 잘 정해진다.

단사: $d_1 d_2 = d_1' d_2'$이고 $d_1, d_1' \in \operatorname{Div}(m)$, $d_2, d_2' \in \operatorname{Div}(n)$이라 하자. $d_1 \mid d_1' d_2'$이고 (i)에 의해 $\gcd(d_1, d_2') = 1$이므로 [[coprime-divides-product|서로소인 수의 나눗셈]]에 의해 $d_1 \mid d_1'$이다. 자리를 바꾸어 같은 논법으로 $d_1' \mid d_1$이고, (가)에 의해 $d_1 = d_1'$이다. $d_1 \ne 0$이므로 [[integer-cancellation|정수의 소거법칙]]의 (2)에 의해 $d_2 = d_2'$이다.

전사: $d \in \operatorname{Div}(mn)$이라 하고 $d_1 = \gcd(d, m)$, $d_2 = \gcd(d, n)$으로 두자. 최대공약수의 (i)과 정의에 의해 $d_1$, $d_2$는 자연수이고 $d_1 \mid m$, $d_2 \mid n$이므로 $d_1 \in \operatorname{Div}(m)$, $d_2 \in \operatorname{Div}(n)$이다. (i)에 의해 $\gcd(d_1, d_2) = 1$이고 $d_1 \mid d$, $d_2 \mid d$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱]]에 의해 $d_1 d_2 \mid d$이다. 거꾸로 [[bezout-identity|베주 항등식]]에 의해 $d_1 = dx + my$, $d_2 = du + nv$인 정수 $x$, $y$, $u$, $v$가 있고, $mn = dk$인 정수 $k$가 있으므로
$$
\begin{aligned}
d_1 d_2 &= d(xdu + xnv + myu) \\
&\qquad + mn\,yv \\
&= d(xdu + xnv + myu + kyv)
\end{aligned}
$$
이다. 괄호 안은 정수이므로 $d \mid d_1 d_2$이다. (가)에 의해 $d_1 d_2 = d$이고, $d = \mu_{m,n}(d_1, d_2)$이다.

따라서 $\mu_{m,n}$은 전단사이고, 전사의 증명은 $d$의 원상이 $(\gcd(d, m), \gcd(d, n))$임을 보였다. 단사이므로 원상은 이것 하나뿐이고, 역함수는 $d$를 이것으로 보낸다.

(iii) 함수를 $\Phi$라 하자. $a_1 b_1 = m$, $a_2 b_2 = n$이면 $(a_1 a_2)(b_1 b_2) = mn$이고 $a_1 a_2$, $b_1 b_2$는 자연수이므로 $\Phi$는 잘 정해진다.

단사: $\Phi\bigl((a_1, b_1), (a_2, b_2)\bigr) = \Phi\bigl((a_1', b_1'), (a_2', b_2')\bigr)$이면 첫째 성분에서 $a_1 a_2 = a_1' a_2'$이다. (2)의 (ii)에 의해 $a_1, a_1' \in \operatorname{Div}(m)$, $a_2, a_2' \in \operatorname{Div}(n)$이므로 (ii)의 단사에 의해 $a_1 = a_1'$, $a_2 = a_2'$이다. 다시 (2)의 (ii)에 의해 $b_1 = m/a_1 = b_1'$, $b_2 = n/a_2 = b_2'$이다.

전사: $(a, b) \in \operatorname{Div}_2(mn)$이라 하자. (2)의 (ii)에 의해 $a \in \operatorname{Div}(mn)$이므로 (ii)에 의해 $a = a_1 a_2$인 $a_1 \in \operatorname{Div}(m)$, $a_2 \in \operatorname{Div}(n)$이 있다. $b_1 = m/a_1$, $b_2 = n/a_2$로 두면 (2)의 (i)에 의해 $(a_1, b_1) \in \operatorname{Div}_2(m)$, $(a_2, b_2) \in \operatorname{Div}_2(n)$이고, $a\,(b_1 b_2) = (a_1 b_1)(a_2 b_2) = mn = ab$이다. $a \ne 0$이므로 정수의 소거법칙의 (2)에 의해 $b_1 b_2 = b$이고, $(a, b) = \Phi\bigl((a_1, b_1), (a_2, b_2)\bigr)$이다.

**(5)** $N = \lfloor x \rfloor$로 두자. [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (3)에 의해 $x$ 이하인 자연수 전체의 집합은 $\{1, \dots, N\}$이고, $N$은 $0$ 이상인 정수이다.

$H(x)$가 유한집합이다. $(a, b) \in H(x)$이면 $1 \le b$이고 $0 < a$이므로 (Z3)에 의해 $a = a \cdot 1 \le ab$이고, $ab \le x$이므로 순서의 (10)과 (1)의 (v)에 의해 $a \le x$이다. 곧 $a$는 $x$ 이하인 자연수이므로 $a \in \{1, \dots, N\}$이다. 같은 논법으로 $b \in \{1, \dots, N\}$이다. 따라서 $H(x) \subseteq \{1, \dots, N\} \times \{1, \dots, N\}$이고, (1)의 (i)과 같은 이유로 $H(x)$는 유한집합이다.

첫째 등식. $(a, b) \in H(x)$이면 $ab$는 $x$ 이하인 자연수이므로 $ab \in \{1, \dots, N\}$이다. 그래서 $(a, b)$를 $ab$로 보내는 함수 $q_1 : H(x) \to \{1, \dots, N\}$이 있다. $m \in \{1, \dots, N\}$에 대하여 그 섬유 $\{(a, b) \in H(x) : ab = m\}$은 $\operatorname{Div}_2(m)$이다. $ab = m$인 자연수의 쌍은 $m \le N \le x$((바닥 함수의 (1)))이므로 $H(x)$에 들기 때문이다. 유한집합 위의 합의 (6)을 $q_1$에 쓰고 그 (2)의 (i)을 $\{1, \dots, N\}$ 위의 합에 쓰면($1 - 1 \le N$이다) 첫째 등식을 얻는다.

둘째 등식. $(a, b)$를 $a$로 보내는 함수 $q_2 : H(x) \to \{1, \dots, N\}$을 생각하자(위에서 $a \in \{1, \dots, N\}$을 보였다). $a \in \{1, \dots, N\}$을 고정하고 $M_a = \lfloor x/a \rfloor$로 두자. $0 < a$이므로 순서의 (6)의 (i)과 (4)의 (iii)에 의해 $0 \le x/a$이고, 바닥 함수의 (1)의 (i)을 정수 $0$에 쓰면 $0 \le M_a$이다. 자연수 $b$에 대하여, 순서의 (6)의 (iv)를 $c = a$에 쓰면 $b \le x/a$인 것은 정확히 $ab \le x$일 때이고($(x/a)\,a = x$이다), 바닥 함수의 (1)의 (i)에 의해 $b \le x/a$인 것은 정확히 $b \le M_a$일 때이다. 따라서 $b$에 $(a, b)$를 대응시키는 함수는 $\{1, \dots, M_a\}$에서 섬유 $\{(a', b) \in H(x) : a' = a\}$로의 전단사이다(단사는 둘째 성분의 비교, 전사는 위의 동치). 유한집합 위의 합의 (3)과 (2)의 (i)에 의해 이 섬유 위의 $t$의 합은 $\sum_{b=1}^{M_a} t(a, b)$이다. 유한집합 위의 합의 (6)을 $q_2$에 쓰고 (2)의 (i)을 $\{1, \dots, N\}$ 위의 합에 쓰면 둘째 등식을 얻는다.

$x < 1$이면 바닥 함수의 (1)에 의해 $N = 0$이므로, 가운데와 오른쪽은 빈 합 $0$이고 왼쪽도 그것과 같다.
:::

## 예시와 반례

:::example[12 의 약수와 약수의 쌍]
$12$의 양의 약수는 $1, 2, 3, 4, 6, 12$이므로 $\operatorname{Div}(12)$는 원소가 $6$개입니다. $\alpha_{12}$는 이것들을 차례로
$$
\begin{gathered}
(1, 12),\ (2, 6),\ (3, 4), \\
(4, 3),\ (6, 2),\ (12, 1)
\end{gathered}
$$
로 보내고, 이것이 $\operatorname{Div}_2(12)$의 원소 전체입니다. (3)의 (ii)를 $F(d) = d$에 쓰면 $\sum_{d \mid 12} d$와 $\sum_{d \mid 12} 12/d$가 같은데, 둘 다 $1 + 2 + 3 + 4 + 6 + 12 = 28$을 다른 차례로 더한 것입니다.
:::

:::example[서로소인 4 와 9]
$\gcd(4, 9) = 1$이고 $\operatorname{Div}(4) = \{1, 2, 4\}$, $\operatorname{Div}(9) = \{1, 3, 9\}$입니다. (4)의 (ii)의 함수는 아홉 개의 쌍을
$$
1, 3, 9, 2, 6, 18, 4, 12, 36
$$
으로 보내고, 이것이 $36$의 양의 약수 전체입니다. 역함수는 예를 들어 $12$를 $(\gcd(12, 4), \gcd(12, 9)) = (4, 3)$으로, $18$을 $(\gcd(18, 4), \gcd(18, 9)) = (2, 9)$로 보냅니다.
:::

:::example[곱이 4 이하인 쌍]
$x = 4$이면 $H(4)$의 원소는 $(1, 1)$, $(1, 2)$, $(1, 3)$, $(1, 4)$, $(2, 1)$, $(2, 2)$, $(3, 1)$, $(4, 1)$의 $8$개입니다. (5)를 $t = 1$에 쓰면 곱마다 묶은 셈은 $|\operatorname{Div}_2(1)| + \dots + |\operatorname{Div}_2(4)| = 1 + 2 + 2 + 3 = 8$이고, 첫째 성분마다 묶은 셈은 $\lfloor 4/1 \rfloor + \lfloor 4/2 \rfloor + \lfloor 4/3 \rfloor + \lfloor 4/4 \rfloor = 4 + 2 + 1 + 1 = 8$입니다.
:::

:::counterexample[서로소가 아닌 2 와 2]
(4)에서 $\gcd(m, n) = 1$은 빠질 수 없습니다. $m = n = 2$이면 $\operatorname{Div}(2) \times \operatorname{Div}(2)$는 원소가 $4$개인데 $\operatorname{Div}(4) = \{1, 2, 4\}$는 원소가 $3$개이므로 전단사가 없습니다. 실제로 $(1, 2)$와 $(2, 1)$이 둘 다 $2$로 가서 곱하는 함수는 단사가 아닙니다.
:::

## 확인 질문

:::check[소수 $p$에 대하여 $\operatorname{Div}_2(p^2)$는?]
(1)의 (iii)에 의해 $\operatorname{Div}(p^2) = \{1, p, p^2\}$이고, (2)의 (ii)의 $\alpha_{p^2}$로 옮기면 $\operatorname{Div}_2(p^2) = \{(1, p^2), (p, p), (p^2, 1)\}$입니다. 원소가 $3$개이고, 첫째 성분과 둘째 성분이 같은 쌍 $(p, p)$가 하나 있습니다.
:::

:::check[$x = 7$에서 (5)의 오른쪽을 $t(a, b) = 1$로 계산하면?]
$\lfloor 7/1 \rfloor + \lfloor 7/2 \rfloor + \dots + \lfloor 7/7 \rfloor = 7 + 3 + 2 + 1 + 1 + 1 + 1 = 16$입니다. (5)에 의해 이것은 $|\operatorname{Div}_2(1)| + \dots + |\operatorname{Div}_2(7)| = 1 + 2 + 2 + 3 + 2 + 4 + 2 = 16$과 같습니다.
:::
