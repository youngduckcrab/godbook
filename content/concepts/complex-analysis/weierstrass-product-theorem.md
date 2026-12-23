---
title: 바이어슈트라스 곱 정리
title_en: Weierstrass Product Theorem
aliases: [영점을 정한 정함수, 크기순 열거, Weierstrass product theorem]
kind: theorem
field: complex-analysis
msc: ["30D15", "30D30"]
level: undergrad
summary: "집적점을 갖지 않는 복소수의 집합과 그 점마다 정한 자연수가 있으면, 영점이 정확히 그 집합이고 중복도가 정한 수인 정함수가 있다. 점을 절댓값의 순서로 늘어놓고 바이어슈트라스 기본 인수를 곱해 만든다."
requires: [weierstrass-elementary-factor, infinite-product, infinite-product-of-holomorphic-functions, series-of-holomorphic-functions, lexicographic-order-on-complex-numbers, zeros-of-holomorphic-functions, identity-theorem, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, limit-of-complex-function, compact-subsets-of-complex-plane, compact-space, complex-plane-as-metric-space, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, power-of-a-real-number, partial-order, finite-set, number-of-elements-is-unique, subset-of-finite-set, maximum-of-finite-set, sum-over-a-finite-set, infinite-subsets-of-naturals, finite-products-in-a-commutative-ring, recursion-theorem, comparison-test, geometric-series, terms-of-convergent-series-tend-to-zero, linearity-of-series, harmonic-series-diverges, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "8.2.1 소절, Theorem 8.2.4 와 그 증명, pp.200–201; Exercise 8.2.1, 8.2.3, p.202; 8.2.2 소절, p.203; 2.4.4 소절, p.50"
    checked: original
    note: "(3), (4)의 (i), (5)가 출처 Theorem 8.2.4 와 그 증명이다. 출처는 영점의 열 {a_n} 이 이미 늘어놓여 있다고 하고 유한한 경우는 'the results hold trivially for finite sequences if we replace infinite products with finite products' 라고만 적는다(p.200). 이 항목은 집합 S 와 중복도에서 시작해 열거를 (2)로 만든다. 출처는 어떤 지수의 열이든 급수의 조건 (8.1)을 만족하면 쓸 수 있다고 하고, 그것이 (3)의 조건이다. 출처 Exercise 8.2.1(p.202)은 |a_n| ≥ n^{1+ε} 이면 1 - z/a_n 의 무한곱이 콤팩트 부분집합마다 고르게 절대수렴함을 보이라고 하며, (4)의 (ii)에서 m = 0 인 경우에 든다. p.203 은 양의 정수의 (r/n)^2 의 급수가 수렴하므로 지수를 모두 1 로 둘 수 있다고 적으며, 예 '자연수에서만 $0$이 되는 정함수'가 같은 계산이다. 확인 질문 '영점이 정확히 $1, 1/2, 1/3, \\dots$인 정함수가 있는가?'와 견줄 것으로 Exercise 8.2.3 은 0 으로 수렴하는 0 이 아닌 수의 열을 영점으로 갖는 ℂ∖{0} 위의 정칙함수를 다루고, p.50 은 sin(π/z) 의 영점 1/n 이 정의역 밖의 0 에 모이는 것을 예로 든다."
  - ref: isabelle-hol-complex-analysis
    loc: "Weierstrass_Factorization.thy: locale weierstrass_product, 157–528행; lemma sequence_of_sparse_set_exists, 717–854행; lemma sequence_of_sparse_set_exists', 905–1010행"
    checked: original
    note: "(3)의 로그 도함수의 식은 theorem logderiv_eq(523–526행), 중복도는 theorem has_zorder(385–452행)에 있다. 절댓값이 줄지 않는 열거와 점마다 정해진 횟수만큼 되풀이한 열거의 존재도 두 보조정리로 증명되어 있다. 앞의 것의 증명은 dependent_wf_choice 로 절댓값이 가장 작은 점을 차례로 고른다. 이 항목은 절댓값이 같은 점 사이의 차례를 사전식 순서로 정해 열거가 하나로 정해지게 하고, m 번째 항을 식으로 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]], $\mathbb{C}$의 부분집합의 집적점은 [[limit-of-complex-function|복소함수의 극한]], 복소수의 사전식 순서 $\prec_{\mathrm{lex}}$는 [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]의 것이다. 정함수는 [[complex-derivative|복소 미분]], 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. $\mathsf{E}_m$은 [[weierstrass-elementary-factor|바이어슈트라스 기본 인수]], 무한곱은 [[infinite-product|절대수렴하는 무한곱]]의 것이고, 원판마다 누르는 조건은 [[series-of-holomorphic-functions|정칙함수항 급수의 항별 미분]]의 것이다. 유한집합은 [[finite-set]], 원소의 개수는 [[number-of-elements-is-unique]]의 것이다.

$S \subseteq \mathbb{C}$가 **집적점을 갖지 않는다**는 것은 정확히 어느 복소수도 $S$의 집적점이 아닐 때이다. $S$에 속하지 않는 점도 집적점이 아니어야 한다.

**크기순.** 복소수 $z$, $w$에 대하여 $z \prec_{\mathrm{abs}} w$인 것은 정확히 $|z| < |w|$이거나, $|z| = |w|$이고 $z \prec_{\mathrm{lex}} w$일 때이다. $z \preceq_{\mathrm{abs}} w$는 "$z \prec_{\mathrm{abs}} w$이거나 $z = w$"를 뜻한다. $\prec_{\mathrm{abs}}$는 $\mathbb{C}$ 위의 엄격한 전순서이다([[partial-order|부분순서와 전순서]]의 뜻).

다음이 성립한다.

1. (집적점을 갖지 않는 집합) $S \subseteq \mathbb{C}$가 집적점을 갖지 않는 것은 정확히 모든 실수 $R \ge 0$에서 $\{s \in S : |s| \le R\}$가 유한집합일 때이다.
2. (**크기순 열거**) $S \subseteq \mathbb{C}$가 집적점을 갖지 않고 $\mu : S \to \mathbb{N}$이 함수라 하자.
   - (i) $S$가 무한집합이면, 다음 두 조건을 만족하는 $S$의 원소의 수열 $(a_n)$이 정확히 하나 있다: 모든 자연수 $n$에서 $a_n \preceq_{\mathrm{abs}} a_{n+1}$이다. 모든 $s \in S$에서 $\{n \in \mathbb{N} : a_n = s\}$는 원소를 $\mu(s)$개 갖는다. 이 수열에서는 모든 실수 $R$에 대하여 $|a_n| \le R$인 자연수 $n$이 유한 개이다.
   - (ii) $S$가 유한집합이고 $k = \sum_{s \in S} \mu(s)$이면, 같은 두 조건을 ($n$의 범위를 $\{1, \dots, k\}$로 하여) 만족하는 $S$의 원소의 열 $a_1, \dots, a_k$가 정확히 하나 있다. $S = \emptyset$이면 $k = 0$이고 빈 열이다.

   이 열을 **$\mu$만큼 되풀이한 $S$의 크기순 열거**라 한다. 모든 $s$에서 $\mu(s) = 1$이면 줄여서 **$S$의 크기순 열거**라 한다. 이때는 $S$의 모든 원소가 한 번씩 나온다.
3. (기본 인수의 무한곱) $(a_n)$을 모든 항이 $0$이 아닌 복소수열, $(m_n)$을 $0$ 이상인 정수의 수열이라 하고, 모든 실수 $R > 0$에서
   $$
   \Bigl( \frac{R}{|a_n|} \Bigr)^{m_n + 1}
   $$
   을 $n$번째 항으로 하는 급수가 수렴한다고 하자. 그러면 모든 실수 $R$에서 $|a_n| \le R$인 자연수 $n$은 유한 개이다. 또 $\mathbb{C}$에서 $n$번째 사상이 $z$를 $\mathsf{E}_{m_n}(z/a_n) - 1$로 보내는 열은 원판마다 누르는 조건을 만족하고,
   $$
   W(z) = \prod_{n=1}^{\infty} \mathsf{E}_{m_n}\Bigl( \frac{z}{a_n} \Bigr)
   $$
   로 정한 $W : \mathbb{C} \to \mathbb{C}$는 정함수이다. $W(0) = 1$이고, $W(z) = 0$인 것은 정확히 $z = a_n$인 $n$이 있을 때이다. $W$의 영점 $a$의 중복도는 $a_n = a$인 자연수 $n$의 개수이다. $W(z) \ne 0$이면
   $$
   \frac{W'(z)}{W(z)} = \sum_{n=1}^{\infty} \frac{(z/a_n)^{m_n}}{z - a_n}
   $$
   이고 이 급수는 절대수렴한다.
4. (지수를 정하는 두 방법) $(a_n)$은 모든 항이 $0$이 아닌 복소수열이다.
   - (i) 모든 실수 $R$에서 $|a_n| \le R$인 자연수 $n$이 유한 개이면, $m_n = n - 1$은 (3)의 가정을 만족한다.
   - (ii) $m$이 $0$ 이상인 정수이고 $n$번째 항이 $|a_n|^{-(m+1)}$인 급수가 수렴하면, 모든 $n$에서 $m_n = m$으로 둔 것은 (3)의 가정을 만족한다.
5. (**바이어슈트라스 곱 정리**) $S \subseteq \mathbb{C}$가 집적점을 갖지 않고 $\mu : S \to \mathbb{N}$이 함수이면, $f(z) = 0$인 $z$가 정확히 $S$의 원소이고 모든 $s \in S$에서 영점 $s$의 중복도가 $\mu(s)$인 정함수 $f$가 있다. 다음 $f$가 그렇다. $0 \in S$이면 $m = \mu(0)$, $0 \notin S$이면 $m = 0$으로 두고, $\mu$만큼 되풀이한 $S - \{0\}$의 크기순 열거를 잡는다.
   - (i) $S$가 무한집합이면 열거 $(a_n)$에 대하여
     $$
     f(z) = z^m \prod_{n=1}^{\infty} \mathsf{E}_{n-1}\Bigl( \frac{z}{a_n} \Bigr)
     $$
     이다.
   - (ii) $S$가 유한집합이면 열거 $a_1, \dots, a_k$에 대하여
     $$
     \begin{aligned}
     &f(z) = z^m \\
     &\quad \cdot \mathsf{E}_0\Bigl( \frac{z}{a_1} \Bigr) \cdots \mathsf{E}_{k-1}\Bigl( \frac{z}{a_k} \Bigr)
     \end{aligned}
     $$
     이다. $k = 0$이면 곱은 빈 곱 $1$이다. 특히 $S = \emptyset$이면 $f$는 값이 $1$인 상수함수이다.
   
   거꾸로 $f$가 정함수이고 $f(w) \ne 0$인 복소수 $w$가 있으면, $\{z \in \mathbb{C} : f(z) = 0\}$은 집적점을 갖지 않는다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in the place of complex numbers those of the entry on the complex field, and absolute values those of the entry on the modulus. The metric and topology of $\mathbb{C}$ are those of the entry on the metric of the complex plane, accumulation points of subsets of $\mathbb{C}$ those of the entry on limits of complex functions, and the lexicographic order $\prec_{\mathrm{lex}}$ that of the entry on the lexicographic order on complex numbers. Entire functions are those of the entry on the complex derivative, and zeros and their multiplicities those of the entry on zeros of holomorphic functions. $\mathsf{E}_m$ is the Weierstrass elementary factor, infinite products are those of the entry on absolutely convergent infinite products, and the discwise domination condition is that of the entry on termwise differentiation of series of holomorphic functions. Finite sets and numbers of elements are those of the entries on finite sets and on uniqueness of the number of elements.

We say that $S \subseteq \mathbb{C}$ **has no accumulation point** exactly when no complex number is an accumulation point of $S$. Points outside $S$ must not be accumulation points either.

**Order by size.** For complex numbers $z$, $w$ we write $z \prec_{\mathrm{abs}} w$ exactly when $|z| < |w|$, or $|z| = |w|$ and $z \prec_{\mathrm{lex}} w$. We write $z \preceq_{\mathrm{abs}} w$ for "$z \prec_{\mathrm{abs}} w$ or $z = w$". The relation $\prec_{\mathrm{abs}}$ is a strict total order on $\mathbb{C}$, in the sense of the entry on partial and total orders.

The following hold.

1. (Sets without accumulation points) $S \subseteq \mathbb{C}$ has no accumulation point if and only if $\{s \in S : |s| \le R\}$ is a finite set for every real $R \ge 0$.
2. (**Enumeration by size**) Let $S \subseteq \mathbb{C}$ have no accumulation point and let $\mu : S \to \mathbb{N}$ be a function.
   - (i) If $S$ is infinite, there is exactly one sequence $(a_n)$ of elements of $S$ satisfying the following two conditions: $a_n \preceq_{\mathrm{abs}} a_{n+1}$ for all natural numbers $n$; for every $s \in S$ the set $\{n \in \mathbb{N} : a_n = s\}$ has $\mu(s)$ elements. For this sequence, for every real $R$ there are only finitely many natural numbers $n$ with $|a_n| \le R$.
   - (ii) If $S$ is finite and $k = \sum_{s \in S} \mu(s)$, there is exactly one list $a_1, \dots, a_k$ of elements of $S$ satisfying the same two conditions, with $n$ ranging over $\{1, \dots, k\}$. If $S = \emptyset$, then $k = 0$ and the list is empty.

   This sequence or list is called the **enumeration of $S$ by size, repeated according to $\mu$**. If $\mu(s) = 1$ for all $s$, we simply say the **enumeration of $S$ by size**. In that case every element of $S$ appears once.
3. (Infinite products of elementary factors) Let $(a_n)$ be a sequence of nonzero complex numbers and $(m_n)$ a sequence of integers at least $0$, and suppose that for every real $R > 0$ the series with $n$th term
   $$
   \Bigl( \frac{R}{|a_n|} \Bigr)^{m_n + 1}
   $$
   converges. Then for every real $R$ there are only finitely many natural numbers $n$ with $|a_n| \le R$. Moreover, on $\mathbb{C}$ the sequence whose $n$th map sends $z$ to $\mathsf{E}_{m_n}(z/a_n) - 1$ satisfies the discwise domination condition, and the function $W : \mathbb{C} \to \mathbb{C}$ given by
   $$
   W(z) = \prod_{n=1}^{\infty} \mathsf{E}_{m_n}\Bigl( \frac{z}{a_n} \Bigr)
   $$
   is an entire function. We have $W(0) = 1$, and $W(z) = 0$ if and only if $z = a_n$ for some $n$. The multiplicity of a zero $a$ of $W$ is the number of natural numbers $n$ with $a_n = a$. If $W(z) \ne 0$, then
   $$
   \frac{W'(z)}{W(z)} = \sum_{n=1}^{\infty} \frac{(z/a_n)^{m_n}}{z - a_n},
   $$
   and this series converges absolutely.
4. (Two ways of choosing the exponents) Let $(a_n)$ be a sequence of nonzero complex numbers.
   - (i) If for every real $R$ there are only finitely many natural numbers $n$ with $|a_n| \le R$, then $m_n = n - 1$ satisfies the assumption of (3).
   - (ii) If $m$ is an integer at least $0$ and the series with $n$th term $|a_n|^{-(m+1)}$ converges, then taking $m_n = m$ for all $n$ satisfies the assumption of (3).
5. (**Weierstrass product theorem**) If $S \subseteq \mathbb{C}$ has no accumulation point and $\mu : S \to \mathbb{N}$ is a function, then there is an entire function $f$ such that $f(z) = 0$ exactly for the elements $z$ of $S$ and such that for every $s \in S$ the multiplicity of the zero $s$ is $\mu(s)$. The following $f$ has this property. Put $m = \mu(0)$ if $0 \in S$ and $m = 0$ if $0 \notin S$, and take the enumeration of $S - \{0\}$ by size, repeated according to $\mu$.
   - (i) If $S$ is infinite, then for the enumeration $(a_n)$
     $$
     f(z) = z^m \prod_{n=1}^{\infty} \mathsf{E}_{n-1}\Bigl( \frac{z}{a_n} \Bigr).
     $$
   - (ii) If $S$ is finite, then for the enumeration $a_1, \dots, a_k$
     $$
     \begin{aligned}
     &f(z) = z^m \\
     &\quad \cdot \mathsf{E}_0\Bigl( \frac{z}{a_1} \Bigr) \cdots \mathsf{E}_{k-1}\Bigl( \frac{z}{a_k} \Bigr).
     \end{aligned}
     $$
     If $k = 0$, the product is the empty product $1$. In particular, if $S = \emptyset$, then $f$ is the constant function with value $1$.
   
   Conversely, if $f$ is an entire function and there is a complex number $w$ with $f(w) \ne 0$, then $\{z \in \mathbb{C} : f(z) = 0\}$ has no accumulation point.
:::

## 직관

다항함수는 영점을 마음대로 정할 수 있습니다. 원하는 점 $a$마다 $z - a$를 곱하면 됩니다. 영점을 무한히 많이 두고 싶을 때 걸리는 것은 두 가지입니다. 첫째, 영점이 어느 점 가까이에 몰리면 일치 정리에 의해 함수 전체가 $0$이 됩니다. 이것은 피할 수 없는 제약이고 (5)의 마지막 문장이 그 말입니다. 둘째, 무한곱이 수렴해야 합니다. 이 정리는 둘째 문제를 늘 풀 수 있다고 말합니다. 첫째 제약만 지키면 됩니다.

영점이 어디에도 몰리지 않으면 원판마다 유한 개만 들어 있으므로, 원점에서 가까운 것부터 차례로 셀 수 있습니다. 절댓값이 같은 점이 여럿이면 사전식 순서로 앞뒤를 정합니다. 그러면 늘어놓는 방법이 하나로 정해집니다.

수렴은 기본 인수가 맡습니다. $z$를 고정하면 $n$이 커질 때 $|z/a_n|$은 언젠가 $1/2$ 이하가 되고, $\mathsf{E}_{n-1}(z/a_n)$과 $1$의 차이는 $(1/2)^n$ 이하입니다. 영점이 아무리 천천히 멀어져도 지수 $n - 1$을 함께 키우면 충분합니다. 영점이 빨리 멀어지면 (4)의 (ii)처럼 지수를 한 수로 고정해도 됩니다.

## 증명

"인수 (n)"은 [[weierstrass-elementary-factor|바이어슈트라스 기본 인수]], "함수곱 (n)"은 [[infinite-product-of-holomorphic-functions|정칙함수의 무한곱]]의 번호입니다. $\prec_{\mathrm{abs}}$가 엄격한 전순서인 것은 실수의 $<$와 $\prec_{\mathrm{lex}}$([[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]의 (1))가 엄격한 전순서이기 때문입니다.

:::idea
$s$까지의 중복도의 합 $c(s)$를 생각하면, 열거의 $m$번째 항은 $c(s) \ge m$인 $s$ 가운데 크기순으로 가장 앞선 것이다. 이렇게 늘어놓은 점에 기본 인수를 곱하면, 닫힌 원판 위에서 $n$번째 인수와 $1$의 차이가 수렴하는 급수로 눌린다.
:::

:::hint
(1)에는 콤팩트성을 쓰세요. $S \cap V$가 유한집합인 열린집합 $V$들이 $\mathbb{C}$를 덮습니다.
:::

:::hint
(2)에서 고르는 일을 피하려면 $m$번째 항을 앞의 항과 상관없이 식으로 정해 보세요.
:::

:::proof
**1의 증명.** $S$가 집적점을 갖지 않는다고 하고 $R \ge 0$이라 하자. $S \cap V$가 유한집합인 $\mathbb{C}$의 열린집합 $V$ 전체의 집합족을 $\mathcal{V}$라 하자. 복소수 $p$는 $S$의 집적점이 아니므로 $S \cap B(p, r) \subseteq \{p\}$인 $r > 0$이 있고([[limit-of-complex-function|복소함수의 극한]]의 (1)의 (i)) $B(p, r) \in \mathcal{V}$이다. 곧 $\bigcup \mathcal{V} = \mathbb{C}$이다. $K = C(0, R + 1)$은 콤팩트하므로([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)) $K \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다. $S \cap T$가 유한집합인 $T \subseteq \mathbb{C}$ 전체의 집합족은 $\emptyset$을 원소로 갖고 두 원소의 합집합에 닫혀 있으므로, [[compact-space]]의 (1)의 (i)에 의해 $S \cap \bigcup \mathcal{F}$는 유한집합이다. 그 부분집합 $\{s \in S : |s| \le R\}$도 유한집합이다.

거꾸로 모든 $R$에서 그 집합이 유한집합이라 하고 $p$를 복소수라 하자. $T = \{s \in S : s \ne p,\ |s - p| < 1\}$은 $R = |p| + 1$인 집합의 부분집합이므로 유한집합이다. $T = \emptyset$이면 $r = 1$, 아니면 $r = \min\{|s - p| : s \in T\} > 0$으로 두면 $0 < |s - p| < r$인 $s \in S$가 없다. 따라서 $p$는 $S$의 집적점이 아니다.

**2의 증명.** 먼저 $\mathbb{C}$의 공집합이 아닌 유한 부분집합 $T$에는 $\prec_{\mathrm{abs}}$로 가장 앞선 원소와 가장 뒤의 원소가 하나씩 있다. 절댓값이 최소(최대)인 $T$의 원소만 모은 뒤([[maximum-of-finite-set]]의 (1)) 그 가운데 $\prec_{\mathrm{lex}}$로 가장 작은(큰) 원소를 잡으면 된다([[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]의 (3)).

$s \in S$에 대하여 $S_s = \{t \in S : t \preceq_{\mathrm{abs}} s\}$는 $\{t \in S : |t| \le |s|\}$의 부분집합이므로 (1)에 의해 유한집합이다.
$$
c(s) = \sum_{t \in S_s} \mu(t)
$$
로 두자. 이것은 자연수이고 $\mu(t) \ge 1$이므로 $c(s) \ge |S_s|$이다. $t \prec_{\mathrm{abs}} s$이면 $S_t \subseteq S_s - \{s\}$이므로 $c(t) \le c(s) - \mu(s)$이다. 또 $A \subseteq S$가 공집합이 아니면 $A$에는 가장 앞선 원소가 있다. $A$의 원소 $s$가 있고, 유한집합 $A \cap S_s$의 가장 앞선 원소가 $A$의 가장 앞선 원소이기 때문이다.

자연수 $n$에 대하여 $A_n = \{s \in S : c(s) \ge n\}$으로 두자. $S$가 무한집합이면 $S$에는 원소가 $n$개인 부분집합이 있고([[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (1)의 (v)), 그 가운데 가장 뒤의 원소 $s$에서 $c(s) \ge |S_s| \ge n$이므로 $A_n \ne \emptyset$이다. $S$가 공집합이 아닌 유한집합이면 가장 뒤의 원소 $s_1$에서 $c(s_1) = k$이고 다른 원소에서 $c$의 값은 이보다 작으므로, $A_n \ne \emptyset$인 것은 정확히 $n \le k$일 때이다. $A_n \ne \emptyset$인 $n$마다 $A_n$의 가장 앞선 원소를 $a_n$으로 정한다. 하나로 정해진 원소이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 이것은 함수이다. $S = \emptyset$이면 빈 열이다.

$A_{n+1} \subseteq A_n$이므로 $a_n \preceq_{\mathrm{abs}} a_{n+1}$이다. $s \in S$라 하자. $a_n = s$인 것은 정확히 $n \le c(s)$이고 $t \prec_{\mathrm{abs}} s$인 모든 $t \in S$에서 $c(t) < n$일 때이다. $S_s - \{s\}$가 공집합이 아니면 그 가장 뒤의 원소 $p$에서 $S_p = S_s - \{s\}$이므로 $c(p) = c(s) - \mu(s)$이고, $t \prec_{\mathrm{abs}} s$이면 $c(t) \le c(p)$이다. $S_s - \{s\} = \emptyset$이면 $c(s) - \mu(s) = 0$이다. 어느 경우든 $a_n = s$인 것은 정확히
$$
c(s) - \mu(s) < n \le c(s)
$$
일 때이고, 그런 자연수 $n$은 $\mu(s)$개이다. 이것으로 두 조건이 성립한다.

하나뿐임을 보인다. $(b_n)$도 두 조건을 만족한다고 하자. $s \in S$이면 $\{n : b_n \preceq_{\mathrm{abs}} s\}$는 서로소인 집합 $\{n : b_n = t\}$($t \in S_s$)의 합집합이므로 원소를 $c(s)$개 갖는다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)). 또 $b_n \preceq_{\mathrm{abs}} b_{n+1}$이므로, $n$이 이 집합의 원소이면 $n$보다 작은 자연수도 원소이다. 따라서 이 집합은 $\{1, \dots, c(s)\}$이고, $b_n \preceq_{\mathrm{abs}} s$인 것은 정확히 $s \in A_n$일 때이다. $s = b_n$으로 두면 $b_n \in A_n$이고, $b_n$은 $A_n$의 모든 원소보다 앞서거나 같으므로 $b_n = a_n$이다.

$S$가 무한집합이고 $R$이 실수이면 $\{n : |a_n| \le R\}$은 $|s| \le R$인 $s \in S$마다의 유한집합 $\{n : a_n = s\}$의 합집합이다. 그런 $s$는 유한 개이므로 이 집합은 유한집합이다.

**3의 증명.** $R > 0$이라 하자. $|a_n| \le R$이면 $(R/|a_n|)^{m_n + 1} \ge 1$이다. [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴]]하므로 그런 $n$은 유한 개이다. $R \le 0$이면 $|a_n| \le R$인 $n$은 없다.

$p$를 복소수라 하고 $R = |p| + 1$로 두면 $B(p, 1) \subseteq C(0, R)$이다. $f_n(z) = \mathsf{E}_{m_n}(z/a_n)$은 정함수이므로 연속이고, $M_n$을 $C(0, R)$에서의 $|f_n(z) - 1|$의 최댓값이라 하자([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)). $|a_n| \ge R$이면 $C(0, R)$의 모든 $z$에서 $|z| \le |a_n|$이므로 인수 (4)에 의해
$$
M_n \le \Bigl( \frac{R}{|a_n|} \Bigr)^{m_n + 1}
$$
이다. $|a_n| < R$인 $n$은 유한 개이므로 어떤 번호부터는 이 부등식이 성립하고, [[comparison-test]]의 (4)에 의해 $(M_n)$의 급수가 수렴한다. 따라서 $(f_n - 1)$은 원판마다 누르는 조건을 만족한다.

함수곱 (1)에 의해 $W$는 정함수이다. $f_n(0) = 1$이므로 $W(0) = 1$이다. 인수 (4)에 의해 $f_n$의 영점은 $a_n$ 하나이고 중복도는 $1$이므로, 함수곱 (2)에 의해 $W(z) = 0$인 것은 정확히 어떤 $a_n$이 $z$일 때이다. $\mathbb{C}$는 영역이고 어느 $f_n$도 영함수가 아니므로 함수곱 (3)을 쓸 수 있고, $W$의 영점 $a$의 중복도는 $a_n = a$인 $n$마다 $1$씩 더한 수이다. 마지막 등식은 함수곱 (4)와 인수 (4)의 로그 도함수이다.

**4의 증명.** (i) $R > 0$이라 하자. 유한 개를 뺀 모든 $n$에서 $|a_n| > 2R$이고, 이때 $(R/|a_n|)^{n} \le 2^{-n}$이다. $n$번째 항이 $2^{-n}$인 급수가 수렴하므로([[geometric-series]]) [[comparison-test]]의 (4)에 의해 (3)의 급수가 수렴한다.

(ii) $(R/|a_n|)^{m+1} = R^{m+1} |a_n|^{-(m+1)}$이므로 [[linearity-of-series]]의 (2)에 의해 (3)의 급수가 수렴한다.

**5의 증명.** $S - \{0\}$도 (1)에 의해 집적점을 갖지 않으므로 (2)의 열거가 있다. $S$가 무한집합이면 $S - \{0\}$도 무한집합이고, 열거 $(a_n)$은 (2)에 의해 (4)의 (i)의 가정을 만족한다. $W$를 $m_n = n - 1$로 둔 (3)의 함수라 하면 $f(z) = z^m W(z)$이다. $S$가 유한집합이면 $1 \le n \le k$에서 $f_n(z) = \mathsf{E}_{n-1}(z/a_n)$, $n > k$에서 $f_n(z) = 1$로 두자. 정함수는 닫힌 원판 위에서 유계이고 $n > k$에서 $f_n - 1$은 영함수이므로 $(f_n - 1)$은 원판마다 누르는 조건을 만족한다. 그 무한곱 $W$는 [[infinite-product|절대수렴하는 무한곱]]의 (4)에 의해 처음 $k$개의 곱이고 $f(z) = z^m W(z)$이다. (3)의 증명과 같이 $W(0) = 1$이고, $W$의 영점은 $a_1, \dots, a_k$이며, 영점 $a$의 중복도는 $a_n = a$인 $n$의 개수이다.

어느 경우든 $W$의 영점은 정확히 $S - \{0\}$의 원소이고 영점 $s$의 중복도는 $\mu(s)$이다. $W(0) \ne 0$이므로 $f(0) = 0$인 것은 정확히 $m \ge 1$, 곧 $0 \in S$일 때이고, 이때 $f(z) = z^m W(z)$에서 영점 $0$의 중복도는 $m = \mu(0)$이다. $s \in S - \{0\}$이면 정함수 $g$가 있어 $W(z) = (z - s)^{\mu(s)} g(z)$이고 $g(s) \ne 0$이다. $f(z) = (z - s)^{\mu(s)} z^m g(z)$이고 $s^m g(s) \ne 0$이므로 $f$의 영점 $s$의 중복도도 $\mu(s)$이다. 다른 점에서는 $z^m \ne 0$이고 $W(z) \ne 0$이므로 $f(z) \ne 0$이다.

마지막 문장은 $\mathbb{C}$가 영역이므로([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) [[identity-theorem|일치 정리]]의 (4)이다.
:::

## 예시와 반례

:::example[자연수에서만 $0$이 되는 정함수]
$a_n = n$이라 합시다. $n^{-2}$의 급수가 수렴하므로([[comparison-test]]의 (6)) (4)의 (ii)에서 $m = 1$로 둘 수 있고,
$$
W(z) = \prod_{n=1}^{\infty} \Bigl( 1 - \frac{z}{n} \Bigr) \exp\Bigl( \frac{z}{n} \Bigr)
$$
는 영점이 정확히 자연수이고 중복도가 모두 $1$인 정함수입니다. $m = 0$은 쓸 수 없습니다. $z \ne 0$이면 $n$번째 항이 $|z/n|$인 급수가 발산하여 $1 - z/n$의 무한곱이 절대수렴하지 않기 때문입니다.
:::

:::example[중복도가 다른 다섯 점]
$S = \{0, 1, -1, i, 2\}$이고 $\mu(0) = 3$, $\mu(1) = 2$, $\mu(-1) = \mu(i) = \mu(2) = 1$이라 합시다. $m = 3$이고, $S - \{0\}$에서 절댓값이 $1$인 점을 사전식 순서로 놓으면 $-1$, $i$, $1$입니다. 되풀이한 크기순 열거는 $-1, i, 1, 1, 2$이고 $k = 5$입니다. (5)의 (ii)의 함수는 $z^3\,\mathsf{E}_0(-z)\,\mathsf{E}_1(z/i)\,\mathsf{E}_2(z)\,\mathsf{E}_3(z)\,\mathsf{E}_4(z/2)$입니다. 다항함수 $z^3(z - 1)^2(z + 1)(z - i)(z - 2)$도 같은 영점과 중복도를 가집니다. 정해진 영점과 중복도를 갖는 정함수는 하나가 아닙니다.
:::

:::counterexample[지수를 한 수로 둘 수 없는 영점의 열]
$a_n = \ln(n + 1)$이라 합시다. $|a_n| \le R$인 $n$은 유한 개이므로 (4)의 (i)을 쓸 수 있습니다. 그러나 어떤 정수 $m \ge 0$에서도 (4)의 (ii)는 쓸 수 없습니다. $q = 1/(m+1)$로 두면 $\ln x < q^{-1}x^{q}$이므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4))
$$
\begin{aligned}
&\frac{1}{(\ln(n+1))^{m+1}} \\
&\quad > \frac{1}{(m+1)^{m+1}(n+1)}
\end{aligned}
$$
이고, 오른쪽의 급수가 발산하기 때문입니다([[harmonic-series-diverges]]의 (2)). 지수 $m_n$을 $n$과 함께 키우는 방법이 필요한 경우입니다.
:::

## 확인 질문

:::check[영점이 정확히 $1, 1/2, 1/3, \dots$인 정함수가 있는가?]
없습니다. $0$은 이 집합의 집적점이므로, (5)의 마지막 문장에 의해 이 점들에서 모두 $0$이 되는 정함수는 영함수뿐입니다. 영함수는 다른 점에서도 $0$이므로 영점이 정확히 이 점들인 것도 아닙니다. $0$이 집합에 속하지 않아도 집적점이면 안 됩니다.
:::

:::check[$S$가 무한집합일 때, $\mu$만큼 되풀이한 크기순 열거에서 $S$의 원소 $s$가 처음 나오는 번호는 무엇인가?]
$s$보다 크기순으로 앞선 $S$의 원소들의 $\mu$의 합에 $1$을 더한 수입니다. 증명의 식에서 $a_n = s$인 $n$은 $c(s) - \mu(s) < n \le c(s)$이고, $c(s) - \mu(s)$가 바로 앞선 원소들의 $\mu$의 합입니다. $s$가 가장 앞선 원소이면 그 합은 $0$이고 번호는 $1$입니다.
:::

:::check[(3)의 급수의 조건은 $R = 1$에서만 확인하면 충분한가?]
충분하지 않습니다. $a_n = 2$이고 $m_n = n - 1$이면 $R = 1$에서 항은 $2^{-n}$이어서 급수가 수렴하지만, $R = 2$에서는 모든 항이 $1$이어서 발산합니다. 모든 항이 $2$이므로 $|a_n| \le 2$인 $n$은 무한히 많고 (3)의 결론도 성립하지 않습니다. 지수가 한 수 $m$으로 고정되어 있으면 $R = 1$에서만 확인해도 됩니다. 다른 $R$에서의 항은 $R^{m+1}$배일 뿐입니다.
:::
