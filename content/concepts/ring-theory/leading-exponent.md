---
title: 선두 지수와 선두계수
title_en: Leading Exponents and Leading Coefficients
aliases: [선두 단항식, 선두항, 선두계수, leading monomial, leading term, leading coefficient, multidegree]
kind: definition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 단항식 순서를 하나 정하면 영이 아닌 다항식의 받침에 가장 큰 지수 벡터가 있고, 이것을 선두 지수라 한다. 합과 곱, 단항식배의 선두 지수를 계산하고, 선두 지수가 서로 다른 다항식의 합이 영이 아니라는 것과, 한 변수에서 차수와 같은 말이 된다는 것을 보인다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, partial-order, well-ordered-set, ring, field, integral-domain, degree-of-a-polynomial, polynomial-ring, integers-modulo-n, sum-over-a-finite-set-in-an-abelian-group, exponent-vectors, polynomial-ring-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, monomial-order, standard-monomial-orders]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.3 Leading coefficients, monomials and terms, Definition 6.2.8 (pp.488–489), Proposition 6.2.9 (p.489), Proposition 6.2.10 (p.489)"
    checked: original
    note: "출처는 차수 사전식 순서 하나를 정해 두고, 영이 아닌 f 에 나타나는 가장 큰 단항식을 LM f, 그 계수를 LC f, 둘의 곱을 LT f 로 쓴다. 이 항목의 lead(f) 는 LM f 의 지수이고 lc(f) 는 LC f 이다. Proposition 6.2.9 는 (6)이다. Proposition 6.2.10 은 LC f 가 'regular' 일 때 LM (fg) = LM f · LM g 와 LC (fg) = LC f · LC g 를 진술하고 증명은 독자에게 맡긴다('LTTR'). (3)의 (ii)는 두 선두계수의 곱이 0 이 아니라는 가정으로 진술한다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Definition 1.7 (p.7)"
    checked: original
    note: "출처에서 LT(f) 는 받침의 가장 큰 단항식이고 LM(f) 는 그것에 계수를 곱한 것이다. Grinberg 의 LT, LM 과 뜻이 서로 바뀌어 있다. 이 항목은 두 기호를 쓰지 않고 지수 lead(f) 와 계수 lc(f) 를 쓴다."
  - ref: guo-et-al-groebner-lean
    loc: "2절, Definition 3 (Leading Term), Definition 4 (Leading Coefficient) (p.3), Definition 5 (Leading Monomial) (p.4)"
    checked: original
    note: "출처의 LT(f) 는 받침에서 가장 큰 항, LM(f) 는 가장 큰 지수 벡터의 단항식이다. 출처는 다항식 0 에도 선두항과 선두 단항식을 정하여 0 으로 둔다. 이 항목은 영다항식에 선두 지수와 선두계수를 정의하지 않는다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, Example 2.14 와 그 뒤의 문단 (p.28)"
    checked: original
    note: "출처는 선두항을 순서로 가장 높은 단항식에 계수를 붙인 것으로 정한다. Example 2.14 는 lex 에서 x 가 y² 보다 크고 그래서 전체 차수가 지켜지지 않는다고 적는다. 반례 '사전식 순서에서 본 전체 차수'가 같은 두 단항식을 비교한다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/MvPolynomial/MonomialOrder.lean:95–115 (degree, leadingCoeff, Monic, leadingTerm), 317–374 (degree_add_le, degree_add_of_lt, leadingCoeff_add_of_lt, degree_add_of_ne), 376–442 (degree_mul_le, degree_mul_of_mul_leadingCoeff_ne_zero, leadingCoeff_mul_of_mul_leadingCoeff_ne_zero), 512–525 (degree_mul, leadingCoeff_mul)"
    checked: original
    note: "출처의 degree 는 이 항목의 선두 지수이고, 영다항식의 degree 는 0 벡터로, leadingCoeff 는 0 으로 정한다. (2)의 (i)과 (3)에 해당하는 진술이 있고, 곱에 관한 것은 두 선두계수의 곱이 0 이 아니라는 가정으로도 진술한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이고 $R$은 단위원 $1$을 갖는 [[ring|가환환]]이며 $P = R[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 계수 $\operatorname{coef}_\alpha$, 받침 $\operatorname{supp} f$, 단항식 $X^\alpha$, 항은 그 항목의 것이고, 지수 벡터의 합, $\mathbf{0}$, 전체 차수 $|\alpha|$는 [[exponent-vectors|지수 벡터]]의 것이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 둔다.

$f \in P$가 영다항식이 아니면 $\operatorname{supp} f$는 공집합이 아닌 유한집합이므로 $\preceq$에 관한 최대 원소를 갖는다. 이 원소를 $f$의 **선두 지수**(leading exponent)라 하고 $\operatorname{lead}(f)$로 쓴다. $\operatorname{lc}(f) = \operatorname{coef}_{\operatorname{lead}(f)}(f)$를 $f$의 **선두계수**(leading coefficient), 항 $\operatorname{lc}(f) X^{\operatorname{lead}(f)}$를 $f$의 **선두항**(leading term)이라 한다. $\operatorname{lc}(f) \ne 0$이다. 영다항식에는 셋 다 정의하지 않는다. 셋 다 정해 둔 순서 $\preceq$에 따라 다르다.

다음이 성립한다. 아래에서 $f, g \in P$는 영다항식이 아니고 $\gamma \in \mathbb{Z}_{\ge 0}^n$이다.

1. (판정) $\operatorname{lead}(f) = \gamma$인 것은 정확히 $\operatorname{coef}_\gamma(f) \ne 0$이고 $\gamma \prec \beta$인 모든 $\beta$에서 $\operatorname{coef}_\beta(f) = 0$일 때이다. $\operatorname{lead}(f) \preceq \gamma$인 것은 정확히 $\gamma \prec \beta$인 모든 $\beta$에서 $\operatorname{coef}_\beta(f) = 0$일 때이다. $c \in R$, $c \ne 0$이면 $\operatorname{lead}(cX^\gamma) = \gamma$, $\operatorname{lc}(cX^\gamma) = c$이다. 또 $\operatorname{lead}(f) = \mathbf{0}$인 것은 정확히 $f$가 $0$이 아닌 상수 다항식일 때이다.
2. (합)
   - (i) $\operatorname{lead}(f) \preceq \gamma$이고 $\operatorname{lead}(g) \preceq \gamma$이면, $f + g = 0$이거나 $\operatorname{lead}(f + g) \preceq \gamma$이다. $\operatorname{lead}(g) \prec \operatorname{lead}(f)$이면 $f + g \ne 0$, $\operatorname{lead}(f + g) = \operatorname{lead}(f)$, $\operatorname{lc}(f + g) = \operatorname{lc}(f)$이다. 또 $\operatorname{lead}(-f) = \operatorname{lead}(f)$이다.
   - (ii) (선두 지수가 서로 다른 다항식의 합) $A$가 공집합이 아닌 유한집합이고 $x \in A$마다 영이 아닌 $f_x \in P$가 정해져 있으며, $x \ne y$이면 $\operatorname{lead}(f_x) \ne \operatorname{lead}(f_y)$라 하자. $\operatorname{lead}(f_x)$들 가운데 최대인 것을 $\operatorname{lead}(f_a)$라 하면 $\sum_{x \in A} f_x \ne 0$이고, 이 합의 선두 지수와 선두계수는 $f_a$의 것과 같다.
3. (곱)
   - (i) $fg = 0$이거나 $\operatorname{lead}(fg) \preceq \operatorname{lead}(f) + \operatorname{lead}(g)$이다. 또 $\operatorname{coef}_{\operatorname{lead}(f) + \operatorname{lead}(g)}(fg) = \operatorname{lc}(f)\operatorname{lc}(g)$이다.
   - (ii) $\operatorname{lc}(f)\operatorname{lc}(g) \ne 0$이면 $fg \ne 0$이고
     $$
     \begin{aligned}
     &\operatorname{lead}(fg) \\
     &\quad = \operatorname{lead}(f) + \operatorname{lead}(g), \\
     &\operatorname{lc}(fg) = \operatorname{lc}(f)\operatorname{lc}(g)
     \end{aligned}
     $$
     이다. $R$이 [[integral-domain|정역]]이거나 $\operatorname{lc}(f)$나 $\operatorname{lc}(g)$가 $R$의 [[field|가역원]]이면 이 가정이 성립한다.
4. (단항식배와 상수배) $X^\gamma f \ne 0$이고 $\operatorname{lead}(X^\gamma f) = \gamma + \operatorname{lead}(f)$, $\operatorname{lc}(X^\gamma f) = \operatorname{lc}(f)$이다. $c \in R$가 가역원이거나, $R$이 정역이고 $c \ne 0$이면 $cf \ne 0$이고 $\operatorname{lead}(cf) = \operatorname{lead}(f)$, $\operatorname{lc}(cf) = c\operatorname{lc}(f)$이다.
5. (전체 차수) $\preceq$가 [[standard-monomial-orders|차수 순서]]이면 $|\operatorname{lead}(f)|$는 $f$의 [[total-degree-and-homogeneous-polynomials|전체 차수]] $\operatorname{tdeg} f$와 같다.
6. (선두항 떼기) $h = f - \operatorname{lc}(f)X^{\operatorname{lead}(f)}$라 하면 $\operatorname{supp} h = \operatorname{supp} f - \{\operatorname{lead}(f)\}$이다. 따라서 $h = 0$이거나 $\operatorname{lead}(h) \prec \operatorname{lead}(f)$이다.
7. (한 변수) $n = 1$이라 하자. [[polynomial-ring|한 변수의 다항식환]] $R[X]$의 원소 $g \ne 0$의, [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상 $R[X] \to R[X_1]$에 의한 상을 $g_1$이라 하면, $\operatorname{lead}(g_1)$의 성분은 $g$의 [[degree-of-a-polynomial|차수]] $\deg g$이고 $\operatorname{lc}(g_1)$은 $g$의 최고차계수이다.
:::

:::english
Let $n \ge 0$ be an integer, $R$ a commutative ring with identity $1$ and $P = R[X_1, \dots, X_n]$ the polynomial ring in several variables. The coefficients $\operatorname{coef}_\alpha$, the support $\operatorname{supp} f$, the monomials $X^\alpha$ and terms are those of that entry; sums of exponent vectors, $\mathbf{0}$ and the total degree $|\alpha|$ are those of the entry on exponent vectors. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$.

If $f \in P$ is not the zero polynomial, then $\operatorname{supp} f$ is a nonempty finite set, so it has a greatest element with respect to $\preceq$. This element is called the **leading exponent** of $f$ and is written $\operatorname{lead}(f)$. We call $\operatorname{lc}(f) = \operatorname{coef}_{\operatorname{lead}(f)}(f)$ the **leading coefficient** of $f$ and the term $\operatorname{lc}(f) X^{\operatorname{lead}(f)}$ the **leading term** of $f$. We have $\operatorname{lc}(f) \ne 0$. None of the three is defined for the zero polynomial. All three depend on the fixed order $\preceq$.

The following hold. Below, $f, g \in P$ are not the zero polynomial and $\gamma \in \mathbb{Z}_{\ge 0}^n$.

1. (Criterion) $\operatorname{lead}(f) = \gamma$ if and only if $\operatorname{coef}_\gamma(f) \ne 0$ and $\operatorname{coef}_\beta(f) = 0$ for every $\beta$ with $\gamma \prec \beta$. $\operatorname{lead}(f) \preceq \gamma$ if and only if $\operatorname{coef}_\beta(f) = 0$ for every $\beta$ with $\gamma \prec \beta$. If $c \in R$ and $c \ne 0$, then $\operatorname{lead}(cX^\gamma) = \gamma$ and $\operatorname{lc}(cX^\gamma) = c$. Moreover, $\operatorname{lead}(f) = \mathbf{0}$ if and only if $f$ is a nonzero constant polynomial.
2. (Sums)
   - (i) If $\operatorname{lead}(f) \preceq \gamma$ and $\operatorname{lead}(g) \preceq \gamma$, then $f + g = 0$ or $\operatorname{lead}(f + g) \preceq \gamma$. If $\operatorname{lead}(g) \prec \operatorname{lead}(f)$, then $f + g \ne 0$, $\operatorname{lead}(f + g) = \operatorname{lead}(f)$ and $\operatorname{lc}(f + g) = \operatorname{lc}(f)$. Also $\operatorname{lead}(-f) = \operatorname{lead}(f)$.
   - (ii) (Sums of polynomials with different leading exponents) Let $A$ be a nonempty finite set, and for each $x \in A$ let a nonzero $f_x \in P$ be given such that $\operatorname{lead}(f_x) \ne \operatorname{lead}(f_y)$ whenever $x \ne y$. If $\operatorname{lead}(f_a)$ is the greatest among the $\operatorname{lead}(f_x)$, then $\sum_{x \in A} f_x \ne 0$, and the leading exponent and leading coefficient of this sum are those of $f_a$.
3. (Products)
   - (i) $fg = 0$ or $\operatorname{lead}(fg) \preceq \operatorname{lead}(f) + \operatorname{lead}(g)$. Moreover, $\operatorname{coef}_{\operatorname{lead}(f) + \operatorname{lead}(g)}(fg) = \operatorname{lc}(f)\operatorname{lc}(g)$.
   - (ii) If $\operatorname{lc}(f)\operatorname{lc}(g) \ne 0$, then $fg \ne 0$ and
     $$
     \begin{aligned}
     &\operatorname{lead}(fg) \\
     &\quad = \operatorname{lead}(f) + \operatorname{lead}(g), \\
     &\operatorname{lc}(fg) = \operatorname{lc}(f)\operatorname{lc}(g).
     \end{aligned}
     $$
     This hypothesis holds if $R$ is an integral domain or if $\operatorname{lc}(f)$ or $\operatorname{lc}(g)$ is a unit of $R$.
4. (Multiples by monomials and constants) $X^\gamma f \ne 0$, $\operatorname{lead}(X^\gamma f) = \gamma + \operatorname{lead}(f)$ and $\operatorname{lc}(X^\gamma f) = \operatorname{lc}(f)$. If $c \in R$ is a unit, or $R$ is an integral domain and $c \ne 0$, then $cf \ne 0$, $\operatorname{lead}(cf) = \operatorname{lead}(f)$ and $\operatorname{lc}(cf) = c\operatorname{lc}(f)$.
5. (Total degree) If $\preceq$ is a degree-compatible order, then $|\operatorname{lead}(f)|$ equals the total degree $\operatorname{tdeg} f$ of $f$.
6. (Removing the leading term) If $h = f - \operatorname{lc}(f)X^{\operatorname{lead}(f)}$, then $\operatorname{supp} h = \operatorname{supp} f - \{\operatorname{lead}(f)\}$. Hence $h = 0$ or $\operatorname{lead}(h) \prec \operatorname{lead}(f)$.
7. (One variable) Let $n = 1$. If $g_1$ is the image of an element $g \ne 0$ of the one-variable polynomial ring $R[X]$ under the isomorphism $R[X] \to R[X_1]$ of (4)(i) of the entry on separating one indeterminate, then the component of $\operatorname{lead}(g_1)$ is the degree $\deg g$ of $g$, and $\operatorname{lc}(g_1)$ is the leading coefficient of $g$ in the one-variable sense.
:::

## 직관

한 변수의 다항식을 나눌 때는 언제나 차수가 가장 높은 항부터 지웁니다. 변수가 여럿이면 $X^2Y$와 $XY^2$ 가운데 어느 것이 높은 항인지 정해져 있지 않습니다. 단항식 순서를 하나 고르면 모든 단항식이 한 줄로 서고, 다항식마다 가장 높은 항이 하나 정해집니다. 그것이 선두항입니다. 순서를 바꾸면 같은 다항식의 선두항이 달라질 수 있습니다.

곱의 선두 지수가 선두 지수의 합이 되는 까닭은 조건 (나)입니다. $f$의 항과 $g$의 항을 하나씩 골라 곱할 때, 한쪽이라도 선두항이 아니면 지수의 합이 엄격하게 작아집니다. 그래서 가장 높은 자리에 오는 곱은 선두항끼리의 곱 하나뿐이고, 다른 것과 섞여 지워지지 않습니다. 남는 걱정은 두 선두계수의 곱이 $0$이 되는 것인데, 정역에서는 일어나지 않습니다.

합에서는 지워지는 일이 생깁니다. 선두 지수가 같으면 선두항끼리 지워질 수 있고, 다르면 큰 쪽이 그대로 남습니다. (2)의 (ii)는 이것을 여러 개로 넓힌 것입니다. 영이 아닌 다항식 하나 이상을 더할 때, 유한 개이고 선두 지수가 모두 다르면 합은 $0$이 아닙니다.

## 증명

:::idea
모두 (1)의 판정으로 확인한다. 어떤 지수 $\gamma$보다 큰 자리의 계수가 모두 $0$이고 $\gamma$에서의 계수가 $0$이 아님을 보이면 된다.
:::

:::hint
$\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$이고 $\alpha + \beta = \operatorname{lead}(f) + \operatorname{lead}(g)$이면 $\alpha$와 $\beta$는 무엇인가요? [[monomial-order|단항식 순서]]의 (3)을 쓰세요.
:::

:::proof
아래에서 "다항식 (6)"처럼 쓴 것은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 번호이고, "순서 (3)"처럼 쓴 것은 [[monomial-order|단항식 순서]]의 번호이다.

**정의의 확인.** $f \ne 0$이면 다항식 (6)의 (i)에 의해 $\operatorname{supp} f \ne \emptyset$이고, 다항식의 정의에 의해 유한집합이다. $\preceq$의 거꾸로 된 순서도 전순서이므로([[partial-order|부분순서와 전순서]]) [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 $\operatorname{supp} f$는 거꾸로 된 순서에 관한 최소 원소, 곧 $\preceq$에 관한 최대 원소를 갖는다. $\operatorname{lead}(f) \in \operatorname{supp} f$이므로 $\operatorname{lc}(f) \ne 0$이다.

**1의 증명.** $\preceq$가 전순서이므로, $\gamma$가 $\operatorname{supp} f$의 최대 원소인 것은 정확히 $\gamma \in \operatorname{supp} f$이고 $\gamma \prec \beta$인 $\beta$가 $\operatorname{supp} f$에 없을 때이다. 이것이 첫 문장이다. $\operatorname{lead}(f) \preceq \gamma$이면 $\gamma \prec \beta$인 $\beta$는 $\operatorname{lead}(f) \prec \beta$이므로 $\operatorname{supp} f$에 속하지 않는다. 거꾸로 $\gamma$보다 큰 자리의 계수가 모두 $0$이면 $\gamma \prec \operatorname{lead}(f)$일 수 없으므로 $\operatorname{lead}(f) \preceq \gamma$이다. $\operatorname{supp}(cX^\gamma) = \{\gamma\}$이므로 셋째 문장이 나온다. $\operatorname{lead}(f) = \mathbf{0}$이면 $\alpha \in \operatorname{supp} f$에서 $\alpha \preceq \mathbf{0}$이고 (가)에 의해 $\mathbf{0} \preceq \alpha$이므로 $\alpha = \mathbf{0}$이다. 따라서 $\operatorname{supp} f = \{\mathbf{0}\}$이고 다항식 (3)의 (ii)에 의해 $f$는 상수 다항식이다. 거꾸로 $0$이 아닌 상수 다항식의 받침은 $\{\mathbf{0}\}$이다.

**2의 증명.** (i) $\gamma \prec \beta$이면 (1)에 의해 $\operatorname{coef}_\beta(f + g) = \operatorname{coef}_\beta(f) + \operatorname{coef}_\beta(g) = 0$이다. 다시 (1)에 의해 $f + g = 0$이거나 $\operatorname{lead}(f + g) \preceq \gamma$이다. $\operatorname{supp}(-f) = \operatorname{supp} f$이므로 $\operatorname{lead}(-f) = \operatorname{lead}(f)$이다. 둘째 문장은 $A = \{1, 2\}$, $f_1 = f$, $f_2 = g$인 (ii)이다.

(ii) $\{\operatorname{lead}(f_x) : x \in A\}$는 공집합이 아닌 유한집합이므로 최대 원소가 있고, 선두 지수가 서로 다르므로 그것을 갖는 $a \in A$는 하나이다. $\delta = \operatorname{lead}(f_a)$라 하고 $s = \sum_{x \in A} f_x$라 하자. $x \ne a$이면 $\operatorname{lead}(f_x) \prec \delta$이므로 $\operatorname{coef}_\delta(f_x) = 0$이다. 다항식 (2)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 $\operatorname{coef}_\delta(s) = \operatorname{coef}_\delta(f_a) = \operatorname{lc}(f_a) \ne 0$이다. $\delta \prec \beta$이면 모든 $x$에서 $\operatorname{lead}(f_x) \preceq \delta \prec \beta$이므로 $\operatorname{coef}_\beta(f_x) = 0$이고 $\operatorname{coef}_\beta(s) = 0$이다. (1)에 의해 $s \ne 0$, $\operatorname{lead}(s) = \delta$, $\operatorname{lc}(s) = \operatorname{lc}(f_a)$이다.

**3의 증명.** $\lambda = \operatorname{lead}(f)$, $\mu = \operatorname{lead}(g)$라 하자. $\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$이면 $\alpha \preceq \lambda$, $\beta \preceq \mu$이므로 순서 (3)에 의해 $\alpha + \beta \preceq \lambda + \mu$이고, $\alpha \ne \lambda$이거나 $\beta \ne \mu$이면 $\alpha + \beta \prec \lambda + \mu$이다. 다항식 (6)의 (v)에 의해 $\operatorname{supp}(fg)$의 원소는 모두 이런 $\alpha + \beta$이므로 $\lambda + \mu$ 이하이다. 따라서 $fg = 0$이거나 $\operatorname{lead}(fg) \preceq \lambda + \mu$이다. 또 $\alpha + \beta = \lambda + \mu$인 것은 $\alpha = \lambda$, $\beta = \mu$일 때뿐이므로 같은 (v)에 의해 $\operatorname{coef}_{\lambda + \mu}(fg) = \operatorname{lc}(f)\operatorname{lc}(g)$이다. 이것이 $0$이 아니면 (1)에 의해 (ii)가 성립한다.

$R$이 정역이면 $0$이 아닌 두 원소의 곱은 $0$이 아니다. $\operatorname{lc}(f)$가 가역원이고 $\operatorname{lc}(f)\operatorname{lc}(g) = 0$이면 역원을 곱해 $\operatorname{lc}(g) = 0$이 되어 어긋난다. $\operatorname{lc}(g)$가 가역원일 때도 같다.

**4의 증명.** (1)에 의해 $\operatorname{lead}(X^\gamma) = \gamma$이고 $\operatorname{lc}(X^\gamma) = 1$은 가역원이므로 (3)의 (ii)에서 첫 문장이 나온다. $c \ne 0$이면 상수 다항식 $c$에서 $\operatorname{lead}(c) = \mathbf{0}$, $\operatorname{lc}(c) = c$이므로 둘째 문장도 (3)의 (ii)에서 나온다. $R$에서 $1 \ne 0$이므로 가역원은 $0$이 아니다.

**5의 증명.** $\alpha \in \operatorname{supp} f$이면 $\alpha \preceq \operatorname{lead}(f)$이고, [[standard-monomial-orders|사전식 순서와 차수 순서]]의 (5)의 (i)에 의해 $|\alpha| \le |\operatorname{lead}(f)|$이다. $\operatorname{lead}(f)$도 $\operatorname{supp} f$의 원소이므로 $|\operatorname{lead}(f)|$는 $\{|\alpha| : \alpha \in \operatorname{supp} f\}$의 최대 원소, 곧 $\operatorname{tdeg} f$이다.

**6의 증명.** 다항식 (4)의 (iii)에 의해 $\operatorname{coef}_{\operatorname{lead}(f)}(h) = \operatorname{lc}(f) - \operatorname{lc}(f) = 0$이고, $\beta \ne \operatorname{lead}(f)$이면 $\operatorname{coef}_\beta(h) = \operatorname{coef}_\beta(f)$이다. 따라서 받침이 진술과 같다. $h \ne 0$이면 $\operatorname{lead}(h)$는 $\operatorname{supp} f$의 원소이고 $\operatorname{lead}(f)$와 다르므로 $\operatorname{lead}(h) \prec \operatorname{lead}(f)$이다.

**7의 증명.** 성분이 $j$인 길이 $1$의 지수 벡터를 $(j)$로 쓰면 $\operatorname{coef}_{(j)}(g_1) = \operatorname{coef}_j(g)$이고, 동형사상은 단사이므로 $g_1 \ne 0$이다. 순서 (4)에 의해 $\preceq$는 $\le$이고 $(i) \preceq (j)$인 것은 정확히 $i \le j$일 때이다. $d = \deg g$라 하면 $\operatorname{coef}_{(d)}(g_1) = \operatorname{coef}_d(g) \ne 0$이고 $j > d$이면 $\operatorname{coef}_{(j)}(g_1) = \operatorname{coef}_j(g) = 0$이다. (1)에 의해 $\operatorname{lead}(g_1) = (d)$이고 $\operatorname{lc}(g_1) = \operatorname{coef}_d(g)$는 $g$의 최고차계수이다.
:::

## 예시와 반례

:::example[순서마다 선두항이 다른 다항식]
$P = \mathbb{Z}[X, Y, Z]$에서 $f = 4X^2Z - 7XY^2 + 2Z^4$의 받침은 $(2, 0, 1)$, $(1, 2, 0)$, $(0, 0, 4)$입니다.

- 사전식 순서에서는 첫째 성분이 가장 큰 $(2, 0, 1)$이 선두 지수이고 선두계수는 $4$입니다.
- 차수 사전식 순서와 차수 역사전식 순서에서는 전체 차수가 $4$인 $(0, 0, 4)$가 선두 지수이고 선두계수는 $2$입니다.

선두항을 뗀 $4X^2Z - 7XY^2$의 선두 지수는 두 차수 순서에서도 갈립니다. 차수 사전식에서는 $(2, 0, 1)$이고 차수 역사전식에서는 $(1, 2, 0)$입니다.
:::

:::example[곱의 선두항]
$P = \mathbb{Z}[X, Y]$에 사전식 순서를 주고 $f = 2X - 3Y^2$, $g = XY + 5$라 합시다. $\operatorname{lead}(f) = (1, 0)$, $\operatorname{lead}(g) = (1, 1)$이고 선두계수는 $2$와 $1$입니다. 전개하면
$$
\begin{aligned}
fg = {}& 2X^2Y - 3XY^3 \\
&+ 10X - 15Y^2
\end{aligned}
$$
이고, 선두 지수는 (3)의 (ii)와 같이 $(1, 0) + (1, 1) = (2, 1)$, 선두계수는 $2$입니다.
:::

:::counterexample[선두계수의 곱이 0 인 경우]
[[integers-modulo-n|법 6의 정수]] $R = \mathbb{Z}_6$이고 $f = [2]X + [1]$, $g = [3]X + [1]$이 $R[X, Y]$의 원소라 합시다. 어느 단항식 순서에서나 $\operatorname{lead}(f) = \operatorname{lead}(g) = (1, 0)$입니다. $[2][3] = [0]$이므로 $fg = [5]X + [1]$이고 $\operatorname{lead}(fg) = (1, 0)$은 $(2, 0)$보다 작습니다. $\mathbb{Z}_6$은 정역이 아니고 $[2]$와 $[3]$은 가역원이 아니므로 (3)의 (ii)의 가정이 성립하지 않습니다.
:::

:::counterexample[사전식 순서에서 본 전체 차수]
$P = \mathbb{Z}[X, Y]$에 사전식 순서를 주면 $f = X + Y^2$의 선두 지수는 $(1, 0)$이고 그 전체 차수는 $1$입니다. 그런데 받침에 $(0, 2)$가 있어 $\operatorname{tdeg} f = 2$입니다. (5)는 차수 순서에서만 쓸 수 있습니다.
:::

## 확인 질문

:::check[선두 지수가 같은 두 다항식의 합의 선두 지수를 (2)로 정할 수 있는가? 사전식 순서에서 $f = X + Y$, $g = -X + 1$로 확인하면?]
정할 수 없습니다. (2)의 (i)은 합이 $0$이거나 선두 지수가 $(1, 0)$ 이하라는 것만 말합니다. 실제로 $f + g = Y + 1$의 선두 지수는 $(0, 1)$이고, $g$ 대신 $-f$를 더하면 $0$입니다.
:::

:::check[$R$이 정역이고 $f \ne 0$일 때 $f^2$의 선두 지수는?]
$\operatorname{lead}(f^2) = \operatorname{lead}(f) + \operatorname{lead}(f)$입니다. (3)의 (ii)에서 $g = f$로 두면 됩니다. 순서마다 $\operatorname{lead}(f)$는 다를 수 있지만 이 등식은 어느 순서에서나 성립합니다.
:::
