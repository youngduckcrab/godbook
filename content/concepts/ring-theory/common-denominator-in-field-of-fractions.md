---
title: 분수체에서의 공분모
title_en: Common Denominators in a Field of Fractions
aliases: [공분모, 분모 없애기, common denominator]
kind: theorem
field: ring-theory
msc: ["13G05", "13B25"]
level: undergrad
summary: (K, j) 가 정역 D 의 분수체 꼴의 쌍이면, K 의 원소 유한개에 대하여 0 이 아닌 d ∈ D 가 있어 j(d) 를 곱한 것이 모두 j(D) 에 들어간다. 따라서 K 위의 다항식에 적당한 상수 j(d) 를 곱하면 D 위의 다항식의 계수를 j 로 옮긴 것이 되고, 영이 아닌 다항식이면 차수는 그대로이다.
requires: [function, mathematical-induction, real-number-arithmetic, rational-and-irrational-numbers, ring, ring-basic-properties, integral-domain, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, rational-numbers-field, field-of-fractions, universal-property-of-field-of-fractions, rationals-as-field-of-fractions]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Example 13.2 (p.159); 17.3절 Irreducible Polynomials, Lemma 17.13 의 증명 (p.216); 18.1절 Fields of Fractions, 첫머리 (p.225); 18.2절 Factorization in Integral Domains, Lemma 18.26 의 증명 첫 문장 (p.233), Theorem 18.29 의 증명 (p.233)"
    checked: original
    note: "출처 Lemma 18.26 의 증명은 'Let a and b be nonzero elements of D such that af(x), bg(x) are in D[x]' 로 시작하고, Theorem 18.29 의 증명은 'Choose ai ∈ D such that ai fi(x) is in D[x]' 라고 쓴다. 두 곳 모두 D 가 UFD 이고 F 가 그 분수체이며, 출처는 계수가 F 의 원소인 다항식에 D 의 0 이 아닌 원소를 곱해 D[x] 의 원소로 만들 수 있다는 것을 근거를 적지 않고 쓴다. 이 항목의 (2)가 그 사실이다. 출처는 D 를 분수체 안에 동일시해 'af(x) 가 D[x] 에 있다' 고 쓰고, 이 항목은 동일시하지 않고 계수 사상으로 j(d)f = g^j 라고 쓴다. 유리수의 경우는 유리수체 항목(rational-numbers-field)의 (3)이고, 이 항목은 그것을 아무 정역의 분수체 꼴의 쌍으로 넓힌 것이다. 예시 '1/2, 2/3, −5/6 의 공분모' 는 출처 18.1절 첫머리(p.225)가 ℤ 의 분수로 ℚ 를 만든다고 하는 유리수와 같은 대상이다. 출처 17.3절 Lemma 17.13 의 증명(p.216)은 p(x) = b₀/c₀ + (b₁/c₁)x + ⋯ + (b_n/c_n)xⁿ ∈ ℚ[x] 를 (1/(c₀⋯c_n))(d₀ + d₁x + ⋯ + d_nxⁿ)(d_i 는 정수)로 다시 쓴다. 이것은 (2)를 D = ℤ 에서 분모들의 곱을 공분모로 하여 쓴 것과 같은 내용이고, 예시 '1/2, 2/3, −5/6 의 공분모'의 d = 2 · 3 · 6 = 36 도 분모들의 곱이다. 반례 '무한히 많은 원소에는 공분모가 없을 수 있다'는 출처 13.1절 Example 13.2(p.159)가 덧셈군 ℚ 가 유한생성이 아님을, 생성원 p₁/q₁, …, p_n/q_n 의 분모 어느 것도 나누지 않는 소수 p 에 대하여 1/p 가 생성한 부분군에 들지 않는다는 것으로 보이는 것과 같은 발상(유한 개의 분모로는 모든 1/n 을 덮지 못한다)이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ₂ 위의 X² + X, 상에 드는 판정, 체의 분수체 (8)을 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이고 $(K, j)$가 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $D$의 분수체 꼴의 쌍이라 하자. $0$, $1$, 곱, 역원 $x^{-1}$은 [[ring|환]]과 [[field|가역원과 체]]의 표기이다. 다항식환 $D[X]$, $K[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, $g \in D[X]$에 대하여 $g^j$는 [[evaluation-homomorphism|대입 준동형]]의 계수 사상으로 $g$의 계수를 $j$로 옮긴 $K[X]$의 다항식이다(분수체의 보편 성질의 (1)에 의해 $j(1) = 1$이다). $j(D) = \{j(a) : a \in D\}$이다.

1. (원소 유한개) $n \ge 1$인 정수 $n$과 $K$의 원소의 열 $x_1, \dots, x_n$에 대하여, $d \ne 0$인 $d \in D$가 있어 모든 $k \in \{1, \dots, n\}$에서 $j(d)x_k \in j(D)$이다.
2. (다항식) $f \in K[X]$이면, $d \ne 0$인 $d \in D$와 $g \in D[X]$가 있어 $K[X]$에서 $j(d)f = g^j$이다. 이때 $f \ne 0$이면 $g \ne 0$이고 $\deg g = \deg f$이다.
:::

:::english
Let $D$ be an integral domain and let $(K, j)$ be a pair of fraction-field type for $D$ in the sense of (4) of the universal property of the field of fractions. We use the notation of rings and of units and fields for $0$, $1$, products and inverses $x^{-1}$. The polynomial rings $D[X]$, $K[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ and the reading convention are as in polynomial rings, the degree $\deg$ is as in the degree of a polynomial, and for $g \in D[X]$, $g^j$ is the polynomial in $K[X]$ obtained by transporting the coefficients of $g$ by $j$ via the coefficient map of the evaluation homomorphism (by (1) of the universal property of the field of fractions, $j(1) = 1$). We write $j(D) = \{j(a) : a \in D\}$.

1. (Finitely many elements) For every integer $n \ge 1$ and every sequence $x_1, \dots, x_n$ of elements of $K$ there is $d \in D$ with $d \ne 0$ such that $j(d)x_k \in j(D)$ for all $k \in \{1, \dots, n\}$.
2. (Polynomials) If $f \in K[X]$, then there are $d \in D$ with $d \ne 0$ and $g \in D[X]$ such that $j(d)f = g^j$ in $K[X]$. In this case, if $f \ne 0$, then $g \ne 0$ and $\deg g = \deg f$.
:::

## 직관

분수 몇 개를 더할 때 분모를 통분하듯이, 분수체의 원소 몇 개에는 공통의 분모가 있습니다. $\tfrac{1}{2}$, $\tfrac{2}{3}$에 $6$을 곱하면 $3$, $4$로 모두 정수가 됩니다. 분수체 꼴의 쌍에서는 "분모"가 $j(b)$이므로, 분모들을 모두 곱한 $j(d)$를 곱하면 원소마다 분모가 지워져 $j(D)$에 들어갑니다. 다항식은 계수가 유한개만 $0$이 아니므로 그 계수들에 같은 일을 하면 $D$ 위의 다항식이 됩니다.

원소가 유한개라는 가정은 빠질 수 없습니다. 분모를 하나씩 곱해 나가는 일이 끝나야 하기 때문이고, 아래의 반례처럼 무한히 많은 원소에는 공통 분모가 없을 수 있습니다.

## 증명

:::idea
원소 하나는 $j(a)j(b)^{-1}$ 꼴이므로 $j(b)$를 곱하면 $j(a)$가 된다. 원소가 늘 때마다 새 분모를 지금까지의 $d$에 곱하는 귀납법으로 $d$를 만든다. 다항식은 $0$이 아닐 수 있는 계수들에 이것을 쓰고, $j$가 단사이므로 계수를 하나씩 되돌린다.
:::

:::hint
(1)의 귀납 단계에서, 앞의 $n$개에 대한 $d'$과 새 원소 $x_{n+1} = j(a)j(b)^{-1}$이 있으면 $d = d'b$로 둡니다. $j(d'b)x_k = j(b)\bigl(j(d')x_k\bigr)$를 보세요.
:::

:::proof
**1.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $P(n)$을 "$K$의 원소의 모든 열 $x_1, \dots, x_n$에 대하여 $d \ne 0$이고 모든 $k \le n$에서 $j(d)x_k \in j(D)$인 $d \in D$가 있다"라 하자.

$n = 1$이면, $(K, j)$가 분수체 꼴의 쌍이므로 $x_1 = j(a)j(b)^{-1}$이고 $b \ne 0$인 $a, b \in D$가 있다. 분수체의 보편 성질의 (1)에 의해 $j(b) \ne 0$이므로 $j(b)x_1 = j(a)\bigl(j(b)j(b)^{-1}\bigr) = j(a) \in j(D)$이다. $d = b$로 두면 된다.

$P(n)$이 참이라 하고 $x_1, \dots, x_{n+1}$이 $K$의 원소의 열이라 하자. $P(n)$을 $x_1, \dots, x_n$에 쓰면 $d' \ne 0$이고 $k \le n$에서 $j(d')x_k \in j(D)$인 $d' \in D$가 있고, $n = 1$의 경우처럼 $x_{n+1} = j(a)j(b)^{-1}$이고 $b \ne 0$인 $a, b \in D$가 있다. $d = d'b$로 두자. $D$는 정역이므로 $d \ne 0$이다. $k \le n$이면 $j(d')x_k = j(c_k)$인 $c_k \in D$가 있고, $j$가 환 준동형이므로
$$
\begin{aligned}
j(d)x_k &= j(b)\bigl(j(d')x_k\bigr) \\
&= j(b)j(c_k) \\
&= j(bc_k) \in j(D)
\end{aligned}
$$
이다. 또 $j(d)x_{n+1} = j(d')\bigl(j(b)j(a)j(b)^{-1}\bigr) = j(d')j(a) = j(d'a) \in j(D)$이다. 따라서 $P(n + 1)$이 참이다.

**2.** $f \in K[X]$이므로 $n > N$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$인 $0$ 이상의 정수 $N$이 있다. (1)을 $N + 1$개의 원소 $\operatorname{coef}_0(f), \dots, \operatorname{coef}_N(f)$에 쓰면, $d \ne 0$이고 $0 \le k \le N$에서 $j(d)\operatorname{coef}_k(f) \in j(D)$인 $d \in D$가 있다. $j$는 단사이므로, 각 $k \le N$에서 $j(e_k) = j(d)\operatorname{coef}_k(f)$인 $e_k \in D$가 정확히 하나 있다. [[polynomial-ring|다항식환]]의 (5)의 (i)에 의해 $g = \sum_{k=0}^{N} e_k X^k \in D[X]$는 $k \le N$에서 $\operatorname{coef}_k(g) = e_k$, $k > N$에서 $\operatorname{coef}_k(g) = 0$이다.

모든 $n \ge 0$에서 계수를 비교한다. 다항식환의 (3)의 (iii)에 의해 $\operatorname{coef}_n(j(d)f) = j(d)\operatorname{coef}_n(f)$이고, 계수 사상의 정의에 의해 $\operatorname{coef}_n(g^j) = j(\operatorname{coef}_n(g))$이다. $n \le N$이면 둘 다 $j(e_n)$이고, $n > N$이면 $j(d) \cdot 0 = 0 = j(0)$이다([[ring-basic-properties|환의 기본 성질]]의 (1), [[ring-homomorphism|환 준동형]]의 (1)). 다항식은 계수의 함수이므로 $j(d)f = g^j$이다.

$f \ne 0$이라 하자. $j(d) \ne 0$은 체 $K$의 가역원이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $j(d)f \ne 0$이고 $\deg(j(d)f) = \deg f$이다. $g^j = j(d)f \ne 0$이므로 $g \ne 0$이다(계수 사상은 환 준동형이고 $0$을 $0$으로 보낸다. 환 준동형의 (1)). $j$가 단사이므로 [[evaluation-homomorphism|대입 준동형]]의 (3)의 (i)에 의해 $\deg g^j = \deg g$이다. 따라서 $\deg g = \deg(j(d)f) = \deg f$이다.
:::

## 예시와 반례

:::example[1/2, 2/3, −5/6 의 공분모]
$D = \mathbb{Z}$이고 $(K, j)$가 [[rationals-as-field-of-fractions|정수의 분수체와 유리수체]]의 (1)의 쌍 $(\mathbb{Q}, j)$($j$는 포함 함수)라 하자. $x_1 = 1/2$, $x_2 = 2/3$, $x_3 = -5/6$을 분모 $2$, $3$, $6$으로 쓰고 (1)의 증명을 따르면 $d = 2$에서 시작해 $d = 2 \cdot 3 = 6$, $d = 6 \cdot 6 = 36$을 얻고, $36 \cdot \tfrac{1}{2} = 18$, $36 \cdot \tfrac{2}{3} = 24$, $36 \cdot (-\tfrac{5}{6}) = -30$은 모두 정수입니다. (1)은 그런 $d$가 있다는 것만 말하므로 더 작은 $d = 6$도 됩니다($3$, $4$, $-5$). $f = \tfrac{1}{2}X^2 + \tfrac{2}{3}X - \tfrac{5}{6}$이면 $6f = 3X^2 + 4X - 5$이고, $g = 3X^2 + 4X - 5 \in \mathbb{Z}[X]$는 $\deg g = 2 = \deg f$입니다.
:::

:::counterexample[무한히 많은 원소에는 공분모가 없을 수 있다]
$(\mathbb{Q}, j)$에서 모든 자연수 $n$에 대한 원소 $1/n$을 생각합시다. $d \ne 0$인 정수 $d$가 모든 $n$에서 $d \cdot (1/n) \in \mathbb{Z}$를 만족한다면, $n = |d| + 1$에서 $d/(|d| + 1)$이 정수여야 합니다. 그런데 $0 < |d|/(|d| + 1) < 1$이므로 그 절댓값은 $0$과 $1$ 사이에 있어 정수가 아닙니다. 그러니 (1)에서 원소가 유한개라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)의 d 와 g 는 하나로 정해지는가?]
정해지지 않습니다. 위 예시의 $f$에서 $d = 6$, $g = 3X^2 + 4X - 5$도 되고 $d = 12$, $g = 6X^2 + 8X - 10$도 됩니다. (2)는 그런 쌍이 있다는 것만 말합니다.
:::

:::check[f 가 영다항식이면 (2)의 d 와 g 로 무엇을 잡을 수 있는가?]
$d = 1$, $g = 0$이면 됩니다. $j(1) = 1$이므로 $j(1) \cdot 0 = 0 = 0^j$입니다. (2)의 차수에 관한 문장은 $f \ne 0$일 때만 말하므로 이 경우와 어긋나지 않습니다.
:::
