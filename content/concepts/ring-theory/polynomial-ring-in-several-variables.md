---
title: 여러 변수의 다항식환
title_en: Polynomial Ring in Several Variables
aliases: [여러 부정원의 다항식환, 다변수 다항식환, 단항식, 항, 다항식의 받침, multivariate polynomial ring, polynomial ring in several indeterminates, monomial, term, support of a polynomial]
kind: definition
field: ring-theory
msc: ["13"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 부정원 n 개의 다항식을 지수 벡터에서 R 로의 함수로서 받침이 유한한 것으로 정의하고, 그 전체가 단위원을 갖는 가환환임을 보인다. 상수 다항식과 읽는 약속, 단항식과 항, 계수로 쓴 꼴의 유일성, 합과 곱의 받침, 단항식으로 나누어떨어지는 조건, 체 위에서 단항식의 일차독립을 다룬다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, recursion-theorem, mathematical-induction, exponent-vectors, group, group-homomorphism, ring, ring-basic-properties, ring-homomorphism, field, integral-domain, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, integers-modulo-n, ring-examples, vector-space-over-a-field, span-and-independence-over-a-field]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2.2 Bivariate polynomials, Definition 4.2.3 (p.320–321); 4.2.3 Multivariate polynomials, Definition 4.2.4 와 그 뒤의 문단 (p.322–323); 4.2.6 Constant polynomials, Convention 4.2.12 (p.330); 4.2.7 Coefficients, Definition 4.2.14, Example 4.2.15 (p.330); 4.2.8 Renaming indeterminates, Remark 4.2.16 (p.331)"
    checked: original
    note: "출처는 여러 변수의 다항식환을 단항식의 자유 아벨 모노이드 C^(n) 의 모노이드 대수로 정의하고, 이것이 이름만 바꾼 R[N^n] 이라고 적는다. 이 항목은 모노이드 대수를 따로 두지 않고, 그 원소를 지수 벡터에서 R 로의 받침이 유한한 함수로 바로 정의한다. 단항식이 부정원의 거듭제곱의 곱이라는 것, 다항식이 단항식의 일차결합으로 유일하게 쓰인다는 것은 Definition 4.2.4 의 본문에 있다. 출처는 R 의 원소 r 을 r · 1 과 같은 것으로 보지만(Convention 4.2.12) 이 항목은 κ 로 옮기고 읽는 약속만 둔다. 계수의 표기 [m]p 는 이 항목의 coef_α(p) 이다. 출처는 1 과 0 이 같은 환도 허락하고 이 항목은 허락하지 않는다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.1 Degrees, Definition 6.2.3 과 그 뒤의 예 (p.484)"
    checked: original
    note: "출처는 계수가 0 이 아닌 단항식을 f 에 '나타난다'(appear)고 말한다. 이 항목의 받침은 f 에 나타나는 단항식의 지수 벡터 전체이다."
  - ref: judson-abstract-algebra
    loc: "17.1절 Polynomial Rings, Theorem 17.4 뒤의 문단 (p.212)"
    checked: original
    note: "출처는 (R[x])[y] 와 (R[y])[x] 를 동형으로 같은 것으로 보아 R[x, y] 로 쓰고, n 개의 부정원의 다항식환 R[x₁, …, x_n] 도 비슷하게 정할 수 있다고 적는다. 이 항목은 되풀이한 다항식환이 아니라 지수 벡터 위의 함수로 정의한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻이고, 따라서 $1 \ne 0$이다)이고 $n$이 $0$ 이상인 정수라 하자. 지수 벡터의 집합 $\mathbb{Z}_{\ge 0}^{n}$과 $\alpha + \beta$, $\mathbf{0}$, 단위 지수 $\mathbf{u}_k$, 성분별 순서 $\alpha \le \beta$, 차 $\beta - \alpha$는 [[exponent-vectors|지수 벡터]]의 것이다. 유한집합은 [[finite-set]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**다항식.** [[function|함수]] $f : \mathbb{Z}_{\ge 0}^{n} \to R$에 대하여 $f$의 $\alpha$에서의 값을 $\operatorname{coef}_\alpha(f)$로 쓰고,
$$
\begin{aligned}
&\operatorname{supp} f \\
&\quad = \{\alpha \in \mathbb{Z}_{\ge 0}^{n} : \operatorname{coef}_\alpha(f) \ne 0\}
\end{aligned}
$$
를 $f$의 **받침**(support)이라 한다. $f$가 **$R$ 위의 부정원 $n$개의 다항식**(polynomial in $n$ indeterminates over $R$)인 것은 정확히 $\operatorname{supp} f$가 유한집합일 때이다. 이때 $\operatorname{coef}_\alpha(f)$를 $f$의 $\alpha$에서의 **계수**라 한다. 이런 다항식 전체의 집합을 $R[X_1, \dots, X_n]$으로 쓰고 $R$ 위의 부정원 $n$개의 **다항식환**이라 한다. 함수의 같음에 의해, 두 다항식 $f$, $g$가 같은 것은 정확히 모든 $\alpha$에서 $\operatorname{coef}_\alpha(f) = \operatorname{coef}_\alpha(g)$일 때이다. 모든 계수가 $0$인 다항식을 **영다항식**이라 한다. 아래에서 $P = R[X_1, \dots, X_n]$이다.

$n = 1$일 때의 $R[X_1]$은 $\mathbb{Z}_{\ge 0}^{1}$ 위의 함수의 집합이고, $0$ 이상인 정수 위의 함수의 집합인 [[polynomial-ring|다항식환]] $R[X]$와 다른 집합이다. $n = 2$, $n = 3$일 때에는 $X_1, X_2, X_3$을 차례로 $X, Y, Z$로 쓰기도 한다. 이때 $R[X, Y] = R[X_1, X_2]$, $R[X, Y, Z] = R[X_1, X_2, X_3]$이다.

**합과 곱.** $f, g \in P$에 대하여 $f + g$와 $fg$는 모든 $\gamma \in \mathbb{Z}_{\ge 0}^{n}$에서
$$
\begin{aligned}
&\operatorname{coef}_\gamma(f + g) \\
&\quad = \operatorname{coef}_\gamma(f) + \operatorname{coef}_\gamma(g), \\
&\operatorname{coef}_\gamma(fg) \\
&\quad = \sum_{\alpha + \beta = \gamma} \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)
\end{aligned}
$$
인 다항식이다. 둘째 합은 지수 벡터의 (6)의 (ii)의 유한집합 $\{(\alpha, \beta) : \alpha + \beta = \gamma\}$ 위의 합이다. 이 둘이 $P$의 원소라는 것은 아래 증명에서 보인다.

다음이 성립한다. 아래에서 $f, g \in P$이고 $\alpha, \beta, \gamma \in \mathbb{Z}_{\ge 0}^{n}$, $c \in R$이다.

1. (가환환) $(P, +, \cdot)$는 단위원을 갖는 가환환이다. 그 $0$은 영다항식이고, $\operatorname{coef}_\alpha(-f) = -\operatorname{coef}_\alpha(f)$이며, 단위원은 (3)의 $\kappa(1)$이다. 이후 $P$에는 환의 표기를 쓰고, 유한 합, 유한 곱, 거듭제곱은 환 $P$에서의 것이다.
2. (계수를 취하는 사상) $f$에 $\operatorname{coef}_\alpha(f)$를 대응시키는 함수 $P \to R$는 덧셈군의 [[group-homomorphism|군 준동형]]이다. 따라서 $A$가 유한집합이고 $x \in A$마다 $f_x \in P$가 정해져 있으면 $\operatorname{coef}_\alpha\bigl(\sum_{x \in A} f_x\bigr) = \sum_{x \in A} \operatorname{coef}_\alpha(f_x)$이다.
3. (상수 다항식과 읽는 약속) $\mathbf{0}$에서의 계수가 $c$이고 다른 계수가 모두 $0$인 다항식을 $\kappa(c)$로 쓰고 **상수 다항식**이라 한다.
   - (i) $\kappa : R \to P$는 단사인 [[ring-homomorphism|환 준동형]]이고, $\kappa(1)$은 $P$의 단위원, $\kappa(0)$은 영다항식이다.
   - (ii) $f$가 상수 다항식인 것은 정확히 $\operatorname{supp} f \subseteq \{\mathbf{0}\}$일 때이고, 이때 $f = \kappa(\operatorname{coef}_{\mathbf{0}}(f))$이다. $n = 0$이면 모든 다항식이 상수 다항식이고 $\kappa$는 환 동형사상 $R \to P$이다.
   - (iii) (상수배) $\operatorname{coef}_\alpha(\kappa(c) f) = c \operatorname{coef}_\alpha(f)$이다.
   - (iv) (읽는 약속) $P$의 원소가 와야 할 자리에 $R$의 원소 $c$를 쓰면 $\kappa(c)$를 뜻한다. 예컨대 $cf$는 $\kappa(c)f$이다. $R \subseteq P$라고 쓰지 않는다.
4. (단항식) $\alpha$에서의 계수가 $1$이고 다른 계수가 모두 $0$인 다항식을 $X^\alpha$로 쓰고 **단항식**(monomial)이라 한다. $n \ge 1$이고 $1 \le k \le n$일 때 $X_k = X^{\mathbf{u}_k}$로 쓰고 $k$번째 **부정원**(indeterminate)이라 한다. $c \ne 0$일 때 $cX^\alpha$를 **항**(term)이라 하고, $c$를 그 계수라 한다.
   - (i) $X^{\mathbf{0}} = 1$이고 $X^\alpha X^\beta = X^{\alpha + \beta}$이다. $X^\alpha = X^\beta$인 것은 정확히 $\alpha = \beta$일 때이다.
   - (ii) $X^\alpha = X_1^{\alpha_1} X_2^{\alpha_2} \cdots X_n^{\alpha_n}$이다. 오른쪽은 $k$번째 항이 거듭제곱 $X_k^{\alpha_k}$인 $P$의 원소의 열의 [[finite-products-in-a-commutative-ring|유한 곱]]이다.
   - (iii) $\operatorname{coef}_\alpha(cX^\alpha) = c$이고 $\beta \ne \alpha$이면 $\operatorname{coef}_\beta(cX^\alpha) = 0$이다. 따라서 항 $cX^\alpha$에서 $c$와 $\alpha$는 하나로 정해진다.
   - (iv) $\alpha \le \gamma$이면 $\operatorname{coef}_\gamma(X^\alpha f) = \operatorname{coef}_{\gamma - \alpha}(f)$이고, $\alpha \le \gamma$가 아니면 $\operatorname{coef}_\gamma(X^\alpha f) = 0$이다. 특히 $\operatorname{coef}_{\alpha + \beta}(X^\alpha f) = \operatorname{coef}_\beta(f)$이다.
5. (계수로 쓴 꼴) $A$가 $\mathbb{Z}_{\ge 0}^{n}$의 유한 부분집합이라 하자.
   - (i) $a : A \to R$가 함수이고 그 값을 $a_\alpha$로 쓰면, 다항식 $u = \sum_{\alpha \in A} a_\alpha X^\alpha$는 $\alpha \in A$에서 $\operatorname{coef}_\alpha(u) = a_\alpha$이고 $\alpha \notin A$에서 $\operatorname{coef}_\alpha(u) = 0$이다.
   - (ii) $\operatorname{supp} f \subseteq A$이면 $f = \sum_{\alpha \in A} \operatorname{coef}_\alpha(f)\, X^\alpha$이다. 특히 $f = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, X^\alpha$이다.
   - (iii) (계수의 유일성) 함수 $a, b : A \to R$에 대하여 $\sum_{\alpha \in A} a_\alpha X^\alpha = \sum_{\alpha \in A} b_\alpha X^\alpha$인 것은 정확히 모든 $\alpha \in A$에서 $a_\alpha = b_\alpha$일 때이다.
6. (받침)
   - (i) $\operatorname{supp} f = \emptyset$인 것은 정확히 $f = 0$일 때이다. $\operatorname{supp}(-f) = \operatorname{supp} f$이고, $\operatorname{supp}(f + g)$와 $\operatorname{supp}(f - g)$는 $\operatorname{supp} f \cup \operatorname{supp} g$에 포함된다.
   - (ii) $\operatorname{supp}(cf) \subseteq \operatorname{supp} f$이다. $c$가 [[field|가역원]]이거나, $R$이 [[integral-domain|정역]]이고 $c \ne 0$이면 $\operatorname{supp}(cf) = \operatorname{supp} f$이다.
   - (iii) $\operatorname{supp}(X^\gamma f) = \{\gamma + \alpha : \alpha \in \operatorname{supp} f\}$이다.
   - (iv) $A$, $B$가 $\operatorname{supp} f \subseteq A$, $\operatorname{supp} g \subseteq B$인 유한집합이고 $T = \{(\alpha, \beta) \in A \times B : \alpha + \beta = \gamma\}$이면 $\operatorname{coef}_\gamma(fg) = \sum_{(\alpha, \beta) \in T} \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)$이다.
   - (v) $\operatorname{supp}(fg) \subseteq \{\alpha + \beta : \alpha \in \operatorname{supp} f,\ \beta \in \operatorname{supp} g\}$이다. $\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$이고, $\alpha_1 + \beta_1 = \alpha + \beta$인 $\alpha_1 \in \operatorname{supp} f$, $\beta_1 \in \operatorname{supp} g$가 $\alpha_1 = \alpha$, $\beta_1 = \beta$뿐이면 $\operatorname{coef}_{\alpha + \beta}(fg) = \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)$이다.
7. (단항식으로 나누어떨어짐) $P$에서 $X^\alpha \mid f$인 것은 정확히 모든 $\beta \in \operatorname{supp} f$에서 $\alpha \le \beta$일 때이다. 여기서 $\mid$는 다항식환의 (6)의 것이다. 특히 $c \ne 0$이면 $X^\alpha \mid cX^\beta$인 것은 정확히 $\alpha \le \beta$일 때이고, 이때 $cX^\beta = cX^{\beta - \alpha} X^\alpha$이다.
8. (체 위에서) $R$이 [[field|체]] $F$이면, $P$는 자신의 덧셈과 $(c, f)$에서의 값이 $\kappa(c)f$인 스칼라배로 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 서로 다른 단항식으로 이루어진 유한 열은 [[span-and-independence-over-a-field|일차독립]]이고, 모든 $f \in P$는 (5)의 (ii)와 같이 단항식의 일차결합이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$ (in the sense of the item on rings, so that $1 \ne 0$) and let $n$ be an integer with $n \ge 0$. The set $\mathbb{Z}_{\ge 0}^{n}$ of exponent vectors, $\alpha + \beta$, $\mathbf{0}$, the unit exponents $\mathbf{u}_k$, the componentwise order $\alpha \le \beta$ and the difference $\beta - \alpha$ are those of the item on exponent vectors. Sums $\sum_{x \in A}$ over a finite set are those of the item on sums over a finite set in an abelian group.

**Polynomials.** For a function $f : \mathbb{Z}_{\ge 0}^{n} \to R$ we write $\operatorname{coef}_\alpha(f)$ for the value of $f$ at $\alpha$, and we call
$$
\begin{aligned}
&\operatorname{supp} f \\
&\quad = \{\alpha \in \mathbb{Z}_{\ge 0}^{n} : \operatorname{coef}_\alpha(f) \ne 0\}
\end{aligned}
$$
the **support** of $f$. The function $f$ is a **polynomial in $n$ indeterminates over $R$** if and only if $\operatorname{supp} f$ is a finite set. In that case $\operatorname{coef}_\alpha(f)$ is called the **coefficient** of $f$ at $\alpha$. The set of all these polynomials is written $R[X_1, \dots, X_n]$ and called the **polynomial ring** in $n$ indeterminates over $R$. By equality of functions, two polynomials $f$, $g$ are equal if and only if $\operatorname{coef}_\alpha(f) = \operatorname{coef}_\alpha(g)$ for all $\alpha$. The polynomial all of whose coefficients are $0$ is called the **zero polynomial**. Below, $P = R[X_1, \dots, X_n]$.

For $n = 1$, the ring $R[X_1]$ is a set of functions on $\mathbb{Z}_{\ge 0}^{1}$ and is a different set from the polynomial ring $R[X]$, which is a set of functions on the integers $\ge 0$. For $n = 2$ and $n = 3$ we also write $X, Y, Z$ for $X_1, X_2, X_3$ in this order, so that $R[X, Y] = R[X_1, X_2]$ and $R[X, Y, Z] = R[X_1, X_2, X_3]$.

**Sum and product.** For $f, g \in P$, the polynomials $f + g$ and $fg$ are those with
$$
\begin{aligned}
&\operatorname{coef}_\gamma(f + g) \\
&\quad = \operatorname{coef}_\gamma(f) + \operatorname{coef}_\gamma(g), \\
&\operatorname{coef}_\gamma(fg) \\
&\quad = \sum_{\alpha + \beta = \gamma} \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)
\end{aligned}
$$
for all $\gamma \in \mathbb{Z}_{\ge 0}^{n}$. The second sum is over the set $\{(\alpha, \beta) : \alpha + \beta = \gamma\}$, which is finite by (6)(ii) of the item on exponent vectors. That both are elements of $P$ is shown in the proof.

The following hold. Below, $f, g \in P$, $\alpha, \beta, \gamma \in \mathbb{Z}_{\ge 0}^{n}$ and $c \in R$.

1. (Commutative ring) $(P, +, \cdot)$ is a commutative ring with unity. Its $0$ is the zero polynomial, $\operatorname{coef}_\alpha(-f) = -\operatorname{coef}_\alpha(f)$, and its unity is $\kappa(1)$ of (3). From now on ring notation is used in $P$, and finite sums, finite products and powers are those in the ring $P$.
2. (Taking coefficients) The function $P \to R$ sending $f$ to $\operatorname{coef}_\alpha(f)$ is a homomorphism of additive groups. Hence if $A$ is a finite set and $f_x \in P$ is given for each $x \in A$, then $\operatorname{coef}_\alpha\bigl(\sum_{x \in A} f_x\bigr) = \sum_{x \in A} \operatorname{coef}_\alpha(f_x)$.
3. (Constant polynomials and a reading convention) The polynomial whose coefficient at $\mathbf{0}$ is $c$ and whose other coefficients are all $0$ is written $\kappa(c)$ and called a **constant polynomial**.
   - (i) $\kappa : R \to P$ is an injective ring homomorphism, $\kappa(1)$ is the unity of $P$ and $\kappa(0)$ is the zero polynomial.
   - (ii) $f$ is a constant polynomial if and only if $\operatorname{supp} f \subseteq \{\mathbf{0}\}$, and then $f = \kappa(\operatorname{coef}_{\mathbf{0}}(f))$. If $n = 0$, every polynomial is constant and $\kappa$ is a ring isomorphism $R \to P$.
   - (iii) (Constant multiples) $\operatorname{coef}_\alpha(\kappa(c) f) = c \operatorname{coef}_\alpha(f)$.
   - (iv) (Reading convention) If an element $c$ of $R$ is written where an element of $P$ is expected, it means $\kappa(c)$. For instance, $cf$ is $\kappa(c)f$. We do not write $R \subseteq P$.
4. (Monomials) The polynomial whose coefficient at $\alpha$ is $1$ and whose other coefficients are all $0$ is written $X^\alpha$ and called a **monomial**. For $n \ge 1$ and $1 \le k \le n$ we write $X_k = X^{\mathbf{u}_k}$ and call it the $k$th **indeterminate**. If $c \ne 0$, then $cX^\alpha$ is called a **term** and $c$ its coefficient.
   - (i) $X^{\mathbf{0}} = 1$ and $X^\alpha X^\beta = X^{\alpha + \beta}$. We have $X^\alpha = X^\beta$ if and only if $\alpha = \beta$.
   - (ii) $X^\alpha = X_1^{\alpha_1} X_2^{\alpha_2} \cdots X_n^{\alpha_n}$. The right-hand side is the finite product of the sequence of elements of $P$ whose $k$th term is the power $X_k^{\alpha_k}$.
   - (iii) $\operatorname{coef}_\alpha(cX^\alpha) = c$, and $\operatorname{coef}_\beta(cX^\alpha) = 0$ for $\beta \ne \alpha$. Hence $c$ and $\alpha$ are determined by the term $cX^\alpha$.
   - (iv) If $\alpha \le \gamma$, then $\operatorname{coef}_\gamma(X^\alpha f) = \operatorname{coef}_{\gamma - \alpha}(f)$, and if $\alpha \le \gamma$ does not hold, then $\operatorname{coef}_\gamma(X^\alpha f) = 0$. In particular $\operatorname{coef}_{\alpha + \beta}(X^\alpha f) = \operatorname{coef}_\beta(f)$.
5. (Expression by coefficients) Let $A$ be a finite subset of $\mathbb{Z}_{\ge 0}^{n}$.
   - (i) If $a : A \to R$ is a function with values written $a_\alpha$, then the polynomial $u = \sum_{\alpha \in A} a_\alpha X^\alpha$ satisfies $\operatorname{coef}_\alpha(u) = a_\alpha$ for $\alpha \in A$ and $\operatorname{coef}_\alpha(u) = 0$ for $\alpha \notin A$.
   - (ii) If $\operatorname{supp} f \subseteq A$, then $f = \sum_{\alpha \in A} \operatorname{coef}_\alpha(f)\, X^\alpha$. In particular $f = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, X^\alpha$.
   - (iii) (Uniqueness of coefficients) For functions $a, b : A \to R$ we have $\sum_{\alpha \in A} a_\alpha X^\alpha = \sum_{\alpha \in A} b_\alpha X^\alpha$ if and only if $a_\alpha = b_\alpha$ for all $\alpha \in A$.
6. (Support)
   - (i) $\operatorname{supp} f = \emptyset$ if and only if $f = 0$. We have $\operatorname{supp}(-f) = \operatorname{supp} f$, and $\operatorname{supp}(f + g)$ and $\operatorname{supp}(f - g)$ are contained in $\operatorname{supp} f \cup \operatorname{supp} g$.
   - (ii) $\operatorname{supp}(cf) \subseteq \operatorname{supp} f$. If $c$ is a unit, or if $R$ is an integral domain and $c \ne 0$, then $\operatorname{supp}(cf) = \operatorname{supp} f$.
   - (iii) $\operatorname{supp}(X^\gamma f) = \{\gamma + \alpha : \alpha \in \operatorname{supp} f\}$.
   - (iv) If $A$, $B$ are finite sets with $\operatorname{supp} f \subseteq A$, $\operatorname{supp} g \subseteq B$ and $T = \{(\alpha, \beta) \in A \times B : \alpha + \beta = \gamma\}$, then $\operatorname{coef}_\gamma(fg) = \sum_{(\alpha, \beta) \in T} \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)$.
   - (v) $\operatorname{supp}(fg) \subseteq \{\alpha + \beta : \alpha \in \operatorname{supp} f,\ \beta \in \operatorname{supp} g\}$. If $\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$, and the only $\alpha_1 \in \operatorname{supp} f$, $\beta_1 \in \operatorname{supp} g$ with $\alpha_1 + \beta_1 = \alpha + \beta$ are $\alpha_1 = \alpha$, $\beta_1 = \beta$, then $\operatorname{coef}_{\alpha + \beta}(fg) = \operatorname{coef}_\alpha(f) \operatorname{coef}_\beta(g)$.
7. (Divisibility by a monomial) In $P$ we have $X^\alpha \mid f$ if and only if $\alpha \le \beta$ for all $\beta \in \operatorname{supp} f$. Here $\mid$ is that of (6) of the item on polynomial rings. In particular, if $c \ne 0$, then $X^\alpha \mid cX^\beta$ if and only if $\alpha \le \beta$, and then $cX^\beta = cX^{\beta - \alpha} X^\alpha$.
8. (Over a field) If $R$ is a field $F$, then $P$ is a vector space over $F$ with its own addition and the scalar multiplication whose value at $(c, f)$ is $\kappa(c)f$. Every finite sequence of distinct monomials is linearly independent, and every $f \in P$ is a linear combination of monomials as in (5)(ii).
:::

## 직관

부정원이 하나인 다항식은 번호 $0, 1, 2, \dots$가 붙은 칸에 계수를 적은 장부였습니다. 부정원이 둘이면 칸이 줄이 아니라 평면에 놓입니다. 칸 $(2, 1)$에는 $X^2 Y$의 계수를, 칸 $(0, 3)$에는 $Y^3$의 계수를 적습니다. 다항식 $5X^2Y - Y^3 + 4$는 세 칸 $(2, 1)$, $(0, 3)$, $(0, 0)$에만 $0$이 아닌 수가 적힌 장부이고, 이 세 칸의 집합이 받침입니다. 부정원이 $n$개이면 칸의 이름은 길이 $n$인 지수 벡터입니다.

단항식 $X^\alpha$를 곱하는 것은 장부 전체를 $\alpha$만큼 밀어 옮기는 것입니다((4)의 (iv)). 곱 $fg$의 $\gamma$번째 칸에는 $\alpha + \beta = \gamma$가 되도록 $f$의 칸과 $g$의 칸을 하나씩 고르는 모든 방법의 곱이 모입니다. 그래서 $fg$의 받침은 두 받침의 원소를 더해 얻는 칸 안에 들어갑니다. 더 작아질 수도 있습니다. 여러 방법의 곱이 서로 지워질 수 있기 때문입니다.

$n = 0$이면 칸이 하나뿐이어서 다항식은 상수 하나입니다. $n$에 대한 귀납법을 $n = 0$에서 시작할 수 있도록 이 경우도 정의에 넣었습니다. 다항식은 함수 $\mathbb{Z}_{\ge 0}^{n} \to R$이지만, "$X_1, \dots, X_n$에 값을 넣어 얻는 함수"와는 다른 대상입니다. 앞의 함수는 칸마다 적힌 계수를 말할 뿐입니다.

## 증명

:::idea
부정원이 하나인 경우와 같은 계산을, 번호의 합 $k + (n - k) = n$ 대신 지수 벡터의 합 $\alpha + \beta = \gamma$로 한다. 곱의 결합법칙은 $\alpha + \beta + \varepsilon = \delta$인 세쌍 위의 합 하나를 두 가지로 묶는 것이다.
:::

:::hint
$fg$의 $\gamma$에서의 계수가 $0$이 아니면 $\alpha + \beta = \gamma$이고 $\operatorname{coef}_\alpha(f)\operatorname{coef}_\beta(g) \ne 0$인 $(\alpha, \beta)$가 있습니다.
:::

:::hint
$X^\alpha = X_1^{\alpha_1} \cdots X_n^{\alpha_n}$은 전체 차수 $|\alpha|$에 대한 귀납법으로, 단위 지수 하나씩 떼어 보입니다.
:::

:::proof
**쓰는 사실.** "합의 (k)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (k), "지수의 (k)"는 [[exponent-vectors|지수 벡터]]의 (k), "기본 성질의 (k)"는 [[ring-basic-properties|환의 기본 성질]]의 (k)이다. 값을 식으로 정한 함수가 있다는 것은 [[recursion-theorem|재귀 정리]]의 (1)이다. $a_\alpha = \operatorname{coef}_\alpha(f)$, $b_\beta = \operatorname{coef}_\beta(g)$로 쓰고, $D_\gamma = \{(\alpha, \beta) : \alpha + \beta = \gamma\}$로 쓴다. 유한집합의 부분집합, 두 유한집합의 합집합과 곱집합은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1), 합의 (7)의 (i)과 (9). 합집합은 $A \cup B = A \cup (B - A)$로 본다).

**합과 곱이 다항식이다.** $\operatorname{coef}_\gamma(f + g) = a_\gamma + b_\gamma$가 $0$이 아니면 $a_\gamma \ne 0$이거나 $b_\gamma \ne 0$이므로 $\operatorname{supp}(f + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$이고, 오른쪽은 유한집합이다. $\operatorname{coef}_\gamma(fg) \ne 0$이면 합의 (4)의 (iii)에 의해 $a_\alpha b_\beta \ne 0$인 $(\alpha, \beta) \in D_\gamma$가 있고, 기본 성질의 (1)에 의해 $a_\alpha \ne 0$, $b_\beta \ne 0$이다. 따라서 $\operatorname{supp}(fg)$는 유한집합 $\operatorname{supp} f \times \operatorname{supp} g$의, $(\alpha, \beta)$를 $\alpha + \beta$로 보내는 함수에 의한 상에 포함된다. [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 이 상은 유한집합이므로 $\operatorname{supp}(fg)$도 유한집합이다.

**1의 증명.** *덧셈.* 계수마다 $(R, +)$가 아벨군이라는 것을 쓰면 $(P, +)$는 [[group|아벨군]]이고, 항등원은 영다항식, $f$의 역원은 $\alpha$에서의 값이 $-a_\alpha$인 함수이다. 이 함수의 받침은 $\operatorname{supp} f$이므로 이것은 $P$의 원소이다.

*곱셈의 교환법칙.* $(\alpha, \beta)$를 $(\beta, \alpha)$로 보내는 함수는 $D_\gamma$에서 $D_\gamma$로의 전단사이므로, 합의 (3)과 $R$의 교환법칙에 의해 $\operatorname{coef}_\gamma(fg) = \sum_{(\alpha, \beta) \in D_\gamma} b_\alpha a_\beta = \operatorname{coef}_\gamma(gf)$이다.

*곱셈의 결합법칙.* $h \in P$, $c_\varepsilon = \operatorname{coef}_\varepsilon(h)$라 하고 $\delta \in \mathbb{Z}_{\ge 0}^{n}$이라 하자. $T$를 $\alpha + \beta + \varepsilon = \delta$인 $((\alpha, \beta), \varepsilon)$ 전체의 집합이라 하자. 이런 $\alpha$, $\beta$, $\varepsilon$은 모두 $\delta$ 이하이므로(지수의 (2)의 (iii)) 지수의 (6)의 (i)에 의해 $T$는 유한집합이다. 합의 (6)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{coef}_\delta((fg)h) \\
&\quad = \sum_{(\gamma, \varepsilon) \in D_\delta} \ \sum_{(\alpha, \beta) \in D_\gamma} a_\alpha b_\beta c_\varepsilon
\end{aligned}
$$
이다. 함수 $p : T \to D_\delta$를 $p((\alpha, \beta), \varepsilon) = (\alpha + \beta, \varepsilon)$으로 정하면 $p$의 값이 $(\gamma, \varepsilon)$인 원소 전체는 $(\alpha, \beta) \in D_\gamma$마다 $((\alpha, \beta), \varepsilon)$ 하나씩으로 이루어진다. 합의 (3)과 (8)에 의해 위의 합은 $\sum_{((\alpha, \beta), \varepsilon) \in T} a_\alpha b_\beta c_\varepsilon$이다. 같은 방법으로 $((\alpha, \beta), \varepsilon)$을 $(\alpha, \beta + \varepsilon)$으로 보내는 함수를 쓰면 $\operatorname{coef}_\delta(f(gh)) = \sum_{(\alpha, \eta) \in D_\delta} \sum_{(\beta, \varepsilon) \in D_\eta} a_\alpha b_\beta c_\varepsilon$도 같은 합이다.

*분배법칙.* $R$의 분배법칙과 합의 (4)의 (i)에 의해 $\operatorname{coef}_\gamma(f(g + h)) = \operatorname{coef}_\gamma(fg) + \operatorname{coef}_\gamma(fh)$이다. 교환법칙에 의해 다른 쪽 분배법칙도 성립한다.

*상수배와 단항식배.* $c \in R$이고 $\alpha$가 지수 벡터일 때, $\alpha$에서의 계수가 $c$이고 다른 계수가 모두 $0$인 다항식을 잠시 $m_{c,\alpha}$로 쓴다. $\operatorname{coef}_\gamma(m_{c,\alpha} f) = \sum_{(\beta, \eta) \in D_\gamma} \operatorname{coef}_\beta(m_{c,\alpha})\, a_\eta$에서 $\beta \ne \alpha$인 항은 $0$이다. $\alpha \le \gamma$이면 $D_\gamma$의 원소 가운데 첫째 성분이 $\alpha$인 것은 $(\alpha, \gamma - \alpha)$뿐이고(지수의 (2)의 (ii)), $\alpha \le \gamma$가 아니면 없다. 따라서 합의 (4)의 (iii), (iv)에 의해
$$
\begin{aligned}
&\operatorname{coef}_\gamma(m_{c,\alpha} f) \\
&\quad = \begin{cases} c\, a_{\gamma - \alpha} & (\alpha \le \gamma), \\ 0 & (\text{그 밖}) \end{cases}
\end{aligned}
$$
이다. 이 식을 (★)이라 하자. $\kappa(c) = m_{c, \mathbf{0}}$이고 $X^\alpha = m_{1, \alpha}$이다.

*단위원.* (★)을 $c = 1$, $\alpha = \mathbf{0}$에 쓰면 $\kappa(1) f = f$이다. $\operatorname{coef}_{\mathbf{0}}(\kappa(1)) = 1 \ne 0$이므로 $\kappa(1)$은 영다항식이 아니다. 따라서 $P$는 단위원 $\kappa(1)$을 갖는 가환환이다.

**2의 증명.** 합의 정의가 군 준동형의 조건이고, 유한집합 위의 합에 관한 등식은 합의 (5)의 (i)이다.

**3의 증명.** (iii)은 (★)의 $\alpha = \mathbf{0}$인 경우이다. (i) $\kappa(a + b) = \kappa(a) + \kappa(b)$는 계수를 비교한 것이고, (iii)에 의해 $\kappa(a)\kappa(b)$의 $\mathbf{0}$에서의 계수는 $ab$, 다른 계수는 $a0 = 0$이므로 $\kappa(a)\kappa(b) = \kappa(ab)$이다. $\kappa(a) = \kappa(b)$이면 $\mathbf{0}$에서의 계수를 비교해 $a = b$이다. (ii) 첫 문장은 정의에서 나온다. $n = 0$이면 지수 벡터가 $\mathbf{0}$ 하나뿐이므로 모든 $f$에서 $\operatorname{supp} f \subseteq \{\mathbf{0}\}$이고, 따라서 $\kappa : R \to P$는 전사이다. (iv)는 약속이다.

**4의 증명.** (iii) $cX^\alpha = \kappa(c) X^\alpha$에 3의 (iii)을 쓴 것이다. 곧 $cX^\alpha = m_{c, \alpha}$이다. (iv) (★)의 $c = 1$인 경우이다. 뒤의 문장은 $\alpha \le \alpha + \beta$이고 $(\alpha + \beta) - \alpha = \beta$라는 것(지수의 (2))에서 나온다. (i) $X^{\mathbf{0}} = \kappa(1)$이다. (iv)를 $f = X^\beta$에 쓰면 $X^\alpha X^\beta$의 $\gamma$에서의 계수는 $\alpha \le \gamma$이고 $\gamma - \alpha = \beta$일 때, 곧 $\gamma = \alpha + \beta$일 때 $1$이고 아니면 $0$이다. $\alpha \ne \beta$이면 $\operatorname{coef}_\alpha(X^\alpha) = 1 \ne 0 = \operatorname{coef}_\alpha(X^\beta)$이다.

(ii) 오른쪽의 곱을 $M(\alpha)$로 쓰고 $|\alpha|$에 대한 [[mathematical-induction|귀납법]](시작점 $0$)으로 $M(\alpha) = X^\alpha$를 보인다. "곱의 (k)"는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (k)이다. $|\alpha| = 0$이면 지수의 (4)의 (i)에 의해 $\alpha = \mathbf{0}$이다. 모든 항이 $X_k^0 = 1$이므로 $M(\mathbf{0}) = 1^n = 1 = X^{\mathbf{0}}$이다(곱의 (6)의 (i)과 (v). $n = 0$이면 빈 곱 $1$이다). $|\alpha| = d + 1$이고 전체 차수가 $d$인 지수 벡터에서는 성립한다고 하자. 지수의 (4)의 (iv)에 의해 $\alpha = \beta + \mathbf{u}_k$, $|\beta| = d$인 $k$와 $\beta$가 있다. $j \ne k$이면 $\alpha_j = \beta_j$이고 $X_k^{\alpha_k} = X_k^{\beta_k} X_k$이므로, $k$번째 항이 $X_k$이고 다른 항이 모두 $1$인 열을 $e$라 하면 $M(\alpha)$의 $j$번째 항은 $X_j^{\beta_j} e_j$이다. 곱의 (5)에 의해 $M(\alpha) = M(\beta)(e_1 \cdots e_n)$이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (2)의 (i), (6)의 (iii), (4)의 (ii)에 의해 $e_1 \cdots e_n = 1 \cdot X_k = X_k$이다. 따라서 귀납 가정과 (i)에 의해 $M(\alpha) = X^\beta X^{\mathbf{u}_k} = X^\alpha$이다.

**5의 증명.** (i) (2)와 (4)의 (iii)에 의해 $\operatorname{coef}_\beta(u) = \sum_{\alpha \in A} \operatorname{coef}_\beta(a_\alpha X^\alpha)$이고, 이 합에서 $\alpha \ne \beta$인 항은 $0$이다. $\beta \in A$이면 합의 (4)의 (iv)에 의해 $a_\beta$이고, $\beta \notin A$이면 모든 항이 $0$이므로 $0$이다. (ii) (i)을 $a_\alpha = \operatorname{coef}_\alpha(f)$에 쓰면, $\alpha \in A$에서 두 다항식의 계수가 같고 $\alpha \notin A$에서는 둘 다 $0$이다. (iii) (i)에서 나온다.

**6의 증명.** (i) 정의와 합의 계수에서 나온다. $f - g = f + (-g)$이다. (ii) $\operatorname{coef}_\alpha(cf) = c\,a_\alpha$이므로 $a_\alpha = 0$이면 $0$이다. $c$가 가역원이고 $c\,a_\alpha = 0$이면 $a_\alpha = c^{-1}(c\,a_\alpha) = 0$이다. $R$이 정역이고 $c \ne 0$, $c\,a_\alpha = 0$이면 $a_\alpha = 0$이다. (iii) (4)의 (iv)에 의해 $\operatorname{coef}_\delta(X^\gamma f) \ne 0$인 것은 정확히 $\gamma \le \delta$이고 $\delta - \gamma \in \operatorname{supp} f$일 때, 곧 $\delta = \gamma + \alpha$인 $\alpha \in \operatorname{supp} f$가 있을 때이다. (iv) $T \subseteq D_\gamma$이고, $(\alpha, \beta) \in D_\gamma - T$이면 $\alpha \notin A$이거나 $\beta \notin B$이므로 $a_\alpha b_\beta = 0$이다. 합의 (7)의 (iii)을 쓴다. (v) 앞의 포함은 증명의 처음에 보였다. 뒤의 등식은 (iv)를 $A = \operatorname{supp} f$, $B = \operatorname{supp} g$에 쓴 것이다. 가정에 의해 $T = \{(\alpha, \beta)\}$이다.

**7의 증명.** $f = X^\alpha q$이면 (6)의 (iii)에 의해 $\operatorname{supp} f$의 모든 원소는 $\alpha + \gamma$ 꼴이므로 $\alpha$ 이상이다. 거꾸로 모든 $\beta \in \operatorname{supp} f$에서 $\alpha \le \beta$라 하자. $q = \sum_{\beta \in \operatorname{supp} f} \operatorname{coef}_\beta(f)\, X^{\beta - \alpha}$로 두면 합의 (6)의 (i), (4)의 (i)과 (5)의 (ii)에 의해 $X^\alpha q = \sum_{\beta \in \operatorname{supp} f} \operatorname{coef}_\beta(f)\, X^\beta = f$이다. $c \ne 0$이면 $\operatorname{supp}(cX^\beta) = \{\beta\}$이고, $\alpha \le \beta$이면 $X^{\beta - \alpha} X^\alpha = X^\beta$이다.

**8의 증명.** $(P, +)$는 아벨군이다. $c, d \in F$에 대하여 $\kappa(c)(\kappa(d)f) = \kappa(cd)f$, $\kappa(c + d)f = \kappa(c)f + \kappa(d)f$, $\kappa(c)(f + g) = \kappa(c)f + \kappa(c)g$, $\kappa(1)f = f$는 $P$의 환의 성질과 (3)의 (i)에서 나온다. 서로 다른 단항식의 열 $X^{\alpha^{(1)}}, \dots, X^{\alpha^{(m)}}$과 스칼라 $c_1, \dots, c_m$에 대하여 $\sum_{i=1}^{m} c_i X^{\alpha^{(i)}} = 0$이라 하자. (4)의 (i)에 의해 $\alpha^{(1)}, \dots, \alpha^{(m)}$은 서로 다르므로, $A = \{\alpha^{(1)}, \dots, \alpha^{(m)}\}$ 위의 합으로 옮기면(합의 (2)의 (i), (3)) (5)의 (iii)에 의해 모든 $c_i$가 $0$이다. 마지막 문장은 (5)의 (ii)이다.
:::

## 예시와 반례

:::example[합과 차의 곱에서 지워지는 계수]
$\mathbb{Z}[X, Y]$에서 $f = X + Y$, $g = X - Y$라 하면 $\operatorname{supp} f = \operatorname{supp} g = \{(1, 0), (0, 1)\}$입니다. 두 받침의 원소의 합은 $(2, 0)$, $(1, 1)$, $(0, 2)$입니다. $(1, 1)$이 되는 쌍은 $((1, 0), (0, 1))$과 $((0, 1), (1, 0))$이므로 (6)의 (iv)에 의해 $\operatorname{coef}_{(1,1)}(fg) = 1 \cdot (-1) + 1 \cdot 1 = 0$입니다. $(2, 0)$과 $(0, 2)$가 되는 쌍은 하나씩이고 계수는 $1$과 $-1$입니다. 따라서 $fg = X^2 - Y^2$이고, $\operatorname{supp}(fg) = \{(2, 0), (0, 2)\}$는 (6)의 (v)의 오른쪽보다 작습니다.
:::

:::example[단항식으로 나누기]
$\mathbb{R}[X, Y]$에서 $f = 3X^2Y + XY^3$의 받침은 $\{(2, 1), (1, 3)\}$입니다. $(1, 1) \le (2, 1)$이고 $(1, 1) \le (1, 3)$이므로 (7)에 의해 $XY \mid f$이고, 실제로 $f = XY(3X + Y^2)$입니다. $(2, 0) \le (1, 3)$은 성립하지 않으므로 $X^2 \nmid f$입니다.
:::

:::counterexample[받침이 유한하지 않은 함수]
모든 $\alpha \in \mathbb{Z}_{\ge 0}^{2}$에서 값이 $1$인 함수 $\mathbb{Z}_{\ge 0}^{2} \to \mathbb{Z}$의 받침은 $\mathbb{Z}_{\ge 0}^{2}$ 전체이고 무한집합입니다. 따라서 이 함수는 $\mathbb{Z}[X, Y]$의 원소가 아닙니다. 모든 단항식을 하나씩 더한 "끝없는 합"에 해당하는 이런 함수를 정의가 빼 놓은 것입니다.
:::

:::counterexample[상수를 곱해 받침이 줄어드는 경우]
$\mathbb{Z}_6$은 정역이 아닙니다. $\mathbb{Z}_6[X, Y]$에서 $f = [3]X + Y$라 하면 $[2]f = [6]X + [2]Y = [2]Y$이므로 $\operatorname{supp}([2]f) = \{(0, 1)\}$은 $\operatorname{supp} f = \{(1, 0), (0, 1)\}$보다 작습니다. $[2]$는 $0$이 아니지만 $\mathbb{Z}_6$의 가역원이 아니어서 (6)의 (ii)의 둘째 문장의 가정을 채우지 못합니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[X, Y]$에서 $\operatorname{coef}_{(1,2)}\bigl((X + Y^2)(1 + Y^2)\bigr)$는 얼마인가?]
$X + Y^2$의 받침은 $\{(1, 0), (0, 2)\}$, $1 + Y^2$의 받침은 $\{(0, 0), (0, 2)\}$입니다. 합이 $(1, 2)$인 쌍은 $((1, 0), (0, 2))$ 하나뿐이므로 (6)의 (v)에 의해 계수는 $1 \cdot 1 = 1$입니다. 전개하면 $X + XY^2 + Y^2 + Y^4$이고 $XY^2$의 계수가 $1$입니다.
:::

:::check[$R[X_1, X_2]$에서 $X_1^2 X_2^0$은 어떤 단항식인가? 그 받침은 무엇인가?]
$X_2^0 = 1$이므로 $X_1^2 X_2^0 = X_1^2$입니다. (4)의 (ii)에 의해 이것은 $\alpha = (2, 0)$인 단항식 $X^\alpha$이고, 받침은 (4)의 (iii)에 의해 $\{(2, 0)\}$입니다.
:::
