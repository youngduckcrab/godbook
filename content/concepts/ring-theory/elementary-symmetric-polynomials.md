---
title: 기본대칭다항식
title_en: Elementary Symmetric Polynomials
aliases: [대칭다항식, 기본대칭식, 대칭식, symmetric polynomial, elementary symmetric polynomial]
kind: definition
field: ring-theory
msc: ["05E05", "13P10"]
level: undergrad
summary: 부정원의 자리를 어떻게 바꾸어도 그대로인 다항식을 대칭다항식이라 하고, 서로 다른 부정원 k개의 곱을 모두 더한 것을 k번째 기본대칭다항식이라 한다. 대칭다항식 전체가 부분환을 이룬다는 것, 기본대칭다항식의 계수와 값, 부정원의 개수에 대한 점화 관계, 사전식 순서에 관한 선두 지수를 구한다.
requires: [set, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, subset-of-finite-set, number-of-elements-is-unique, ring, subring, ring-homomorphism, binomial-coefficient, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, standard-monomial-orders, leading-exponent]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2 절, Exercise 4.2.2 (p.329)"
    checked: original
    note: "출처는 f(x_σ(1), …, x_σ(n)) = f(x_1, …, x_n) 이 {1, 2, …, n} 의 모든 치환 σ 에서 성립하는 다항식 f 를 대칭이라 하고, 대칭다항식 전체가 R-부분대수임을 연습문제로 낸다. (2)의 (i)이 그것이다. 출처는 x_1x_2 + x_2x_3 + ⋯ + x_{n−1}x_n 이 대칭이 아니라고 적고, 각주에서 R 이 영환이거나 n ≤ 2 인 경우를 뺀다. 확인 질문 '이웃한 부정원의 곱의 합은 대칭다항식인가?'가 n = 3 인 경우이다."
  - ref: bu-groebner-elementary-symmetric
    loc: "1 Introduction, Definition 1 과 Definition 2 뒤의 문단 (p.1)"
    checked: original
    note: "출처의 e_{k,n}(x) 가 이 항목의 𝔢_k 이고, 1 ≤ i_1 < ⋯ < i_k ≤ n 인 번호의 열에 대한 합으로 정의한다. 이 항목은 원소가 k개인 부분집합에 대한 합으로 적었다. 출처는 n 을 품는 부분집합과 품지 않는 부분집합을 나누어, n < k 이면 0, k = 0 이면 1, 그 밖에는 e_{k,n−1}(x) + x_n e_{k−1,n−1}(x) 라는 점화 관계를 적는다. (1)의 𝔢_0 = 1 과 k > n 인 경우, (5)가 그것이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/MvPolynomial/Symmetric/FundamentalTheorem.lean:177–216 (supDegree_monic_esymm, supDegree_esymm, monic_esymm)"
    checked: original
    note: "(6)에 해당하는 진술이다. 출처는 사전식 순서에 관한 기본대칭다항식의 가장 큰 지수가 처음 몇 자리에서 1 이고 나머지에서 0 이라는 것과 그 계수가 1 이라는 것을 증명한다. 다른 부분집합과 처음으로 어긋나는 자리를 보는 것은 (6)의 증명과 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻이고, 따라서 $1 \ne 0$이다)이고 $n$이 $0$ 이상인 정수이며 $P = R[X_1, \dots, X_n]$이라 하자. 계수 $\operatorname{coef}_\alpha$, 받침, 상수 다항식, 단항식 $X^\alpha$, 부정원 $X_k$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터와 단위 지수 $\mathbf{u}_k$는 [[exponent-vectors|지수 벡터]]의 것이다. 대입한 값, 계수 사상 $f^\varphi$, 다항식에 다항식을 대입한 $h(g_1, \dots, g_m)$은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 전단사 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$에 대한 $\sigma f = f(X_{\sigma(1)}, \dots, X_{\sigma(n)})$은 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (2)의 것이다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, 유한집합 $A$의 부분집합 가운데 원소를 $k$개 갖는 것 전체의 집합 $\mathscr{P}_k(A)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다.

**대칭다항식.** $f \in P$가 **대칭다항식**(symmetric polynomial)인 것은 정확히 모든 전단사 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$에서 $\sigma f = f$일 때이다.

**기본대칭다항식.** $k$가 $0$ 이상인 정수일 때
$$
\mathfrak{e}_k = \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})}\ \prod_{i \in J} X_i \in P
$$
를 $k$번째 **기본대칭다항식**(elementary symmetric polynomial)이라 한다. 기호 $\mathfrak{e}_k$에는 $n$과 $R$이 나타나지 않으므로 어느 다항식환의 것인지 밝혀 쓴다. $a$가 길이 $n$인 열이면 $\mathfrak{e}_k(a)$는 부정원이 $n$개인 $\mathfrak{e}_k$에 $a$를 대입한 값이다.

$J \subseteq \{1, \dots, n\}$일 때, $k \in J$이면 $k$번째 성분이 $1$이고 $k \notin J$이면 $k$번째 성분이 $0$인 지수 벡터를 $\mathbf{u}_J$로 쓴다. $\mathbf{u}_{\{k\}} = \mathbf{u}_k$이다. 다음이 성립한다. (5)를 빼면 $k$는 $0$ 이상인 정수이다.

1. (계수로 쓴 꼴) $\prod_{i \in J} X_i = X^{\mathbf{u}_J}$이다. $J \in \mathscr{P}_k(\{1, \dots, n\})$이면 $\operatorname{coef}_{\mathbf{u}_J}(\mathfrak{e}_k) = 1$이고, $\alpha$가 이런 $\mathbf{u}_J$가 아니면 $\operatorname{coef}_\alpha(\mathfrak{e}_k) = 0$이다. 따라서 $\operatorname{supp} \mathfrak{e}_k$는 원소를 $C(n, k)$개 갖고, $\mathfrak{e}_k$는 $k$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이다. $\mathfrak{e}_0 = 1$이고, $k > n$이면 $\mathfrak{e}_k = 0$이며, $0 \le k \le n$이면 $\mathfrak{e}_k \ne 0$이다. $n \ge 1$이면 $\mathfrak{e}_1 = X_1 + \cdots + X_n$이고 $\mathfrak{e}_n = X_1 X_2 \cdots X_n$이다.
2. (대칭다항식)
   - (i) 대칭다항식 전체의 집합은 모든 상수 다항식을 품는 $P$의 [[subring|부분환]]이다.
   - (ii) $f \in P$가 대칭다항식인 것은 정확히 모든 전단사 $\sigma$와 모든 $\alpha \in \mathbb{Z}_{\ge 0}^n$에서 $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(f) = \operatorname{coef}_\alpha(f)$일 때이다. 여기서 $\alpha \circ \sigma^{-1}$은 지수 벡터의 (8)의 것이다.
   - (iii) $n \le 1$이면 $P$의 모든 원소가 대칭다항식이다.
3. (기본대칭다항식은 대칭다항식) $\mathfrak{e}_k$는 대칭다항식이다. $m$이 $0$ 이상인 정수이고 $h \in R[X_1, \dots, X_m]$이며 $g_1, \dots, g_m \in P$가 대칭다항식이면 $h(g_1, \dots, g_m)$은 대칭다항식이다. 특히 $h \in P$이면 $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$은 대칭다항식이다.
4. (값과 계수 사상) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이며 $r \in R^n$이라 하자.
   - (i) $\mathfrak{e}_k(r) = \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})} \prod_{i \in J} r_i$이다. $Q$가 $R$ 위의 여러 변수의 다항식환이고 $g_1, \dots, g_n \in Q$이면 $\mathfrak{e}_k(g_1, \dots, g_n)$은 같은 식의 $r_i$를 $g_i$로 바꾼 것이다.
   - (ii) $f$가 대칭다항식이면 모든 전단사 $\sigma$에서 $f(r_{\sigma(1)}, \dots, r_{\sigma(n)}) = f(r_1, \dots, r_n)$이다.
   - (iii) $\mathfrak{e}_k^{\varphi}$는 $S[X_1, \dots, X_n]$의 $k$번째 기본대칭다항식이고, $\varphi(\mathfrak{e}_k(r)) = \mathfrak{e}_k(\varphi(r_1), \dots, \varphi(r_n))$이다. $f$가 대칭다항식이면 $f^\varphi$도 대칭다항식이다.
5. (부정원의 개수에 대한 점화 관계) $n \ge 1$이고 $k \ge 1$이며 $a \in R^n$이고 $a' = (a_1, \dots, a_{n-1})$이라 하자. 그러면
   $$
   \mathfrak{e}_k(a) = \mathfrak{e}_k(a') + a_n\, \mathfrak{e}_{k-1}(a')
   $$
   이다. 오른쪽의 $\mathfrak{e}_k$, $\mathfrak{e}_{k-1}$은 부정원이 $n - 1$개인 것이다.
6. (사전식 순서에 관한 선두 지수) $0 \le k \le n$이고 $E_k = \{1, \dots, k\}$라 하자. [[standard-monomial-orders|사전식 순서]] $\preceq_{\mathrm{lex}}$에 관한 $\mathfrak{e}_k$의 [[leading-exponent|선두 지수]]는 $\mathbf{u}_{E_k} = (1, \dots, 1, 0, \dots, 0)$이고(처음 $k$개의 성분이 $1$이다) 선두계수는 $1$이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ (so $1 \ne 0$), let $n$ be an integer with $n \ge 0$, and let $P = R[X_1, \dots, X_n]$. Coefficients $\operatorname{coef}_\alpha$, supports, constant polynomials, monomials $X^\alpha$ and indeterminates $X_k$ are those of the entry on polynomial rings in several variables; exponent vectors and the unit exponents $\mathbf{u}_k$ are those of the entry on exponent vectors. Values, coefficient maps $f^\varphi$ and the substitution $h(g_1, \dots, g_m)$ are those of the entry on substitution in several variables, and for a bijection $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ the polynomial $\sigma f = f(X_{\sigma(1)}, \dots, X_{\sigma(n)})$ is that of (2) of the entry on separating one indeterminate. Sums and products over finite sets are those of the corresponding entries, and $\mathscr{P}_k(A)$ is the set of all subsets of a finite set $A$ having exactly $k$ elements.

**Symmetric polynomials.** A polynomial $f \in P$ is a **symmetric polynomial** if and only if $\sigma f = f$ for every bijection $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$.

**Elementary symmetric polynomials.** For an integer $k \ge 0$,
$$
\mathfrak{e}_k = \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})}\ \prod_{i \in J} X_i \in P
$$
is called the $k$th **elementary symmetric polynomial**. The symbol $\mathfrak{e}_k$ shows neither $n$ nor $R$, so we say which polynomial ring is meant. If $a$ is a sequence of length $n$, then $\mathfrak{e}_k(a)$ is the value at $a$ of the $\mathfrak{e}_k$ in $n$ indeterminates.

For $J \subseteq \{1, \dots, n\}$ we write $\mathbf{u}_J$ for the exponent vector whose $k$th component is $1$ if $k \in J$ and $0$ if $k \notin J$. Thus $\mathbf{u}_{\{k\}} = \mathbf{u}_k$. The following hold. Except in (5), $k$ is an integer with $k \ge 0$.

1. (Coefficients) $\prod_{i \in J} X_i = X^{\mathbf{u}_J}$. If $J \in \mathscr{P}_k(\{1, \dots, n\})$, then $\operatorname{coef}_{\mathbf{u}_J}(\mathfrak{e}_k) = 1$, and $\operatorname{coef}_\alpha(\mathfrak{e}_k) = 0$ if $\alpha$ is not such a $\mathbf{u}_J$. Hence $\operatorname{supp} \mathfrak{e}_k$ has $C(n, k)$ elements and $\mathfrak{e}_k$ is homogeneous of degree $k$. We have $\mathfrak{e}_0 = 1$, $\mathfrak{e}_k = 0$ if $k > n$, and $\mathfrak{e}_k \ne 0$ if $0 \le k \le n$. If $n \ge 1$, then $\mathfrak{e}_1 = X_1 + \cdots + X_n$ and $\mathfrak{e}_n = X_1 X_2 \cdots X_n$.
2. (Symmetric polynomials)
   - (i) The set of all symmetric polynomials is a subring of $P$ containing all constant polynomials.
   - (ii) $f \in P$ is symmetric if and only if $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(f) = \operatorname{coef}_\alpha(f)$ for all bijections $\sigma$ and all $\alpha \in \mathbb{Z}_{\ge 0}^n$, where $\alpha \circ \sigma^{-1}$ is that of (8) of the entry on exponent vectors.
   - (iii) If $n \le 1$, every element of $P$ is symmetric.
3. (Elementary symmetric polynomials are symmetric) $\mathfrak{e}_k$ is symmetric. If $m \ge 0$ is an integer, $h \in R[X_1, \dots, X_m]$ and $g_1, \dots, g_m \in P$ are symmetric, then $h(g_1, \dots, g_m)$ is symmetric. In particular, $h(\mathfrak{e}_1, \dots, \mathfrak{e}_n)$ is symmetric for every $h \in P$.
4. (Values and coefficient maps) Let $S$ be a commutative ring with identity, $\varphi : R \to S$ a ring homomorphism sending $1$ to $1$, and $r \in R^n$.
   - (i) $\mathfrak{e}_k(r) = \sum_{J \in \mathscr{P}_k(\{1, \dots, n\})} \prod_{i \in J} r_i$. If $Q$ is a polynomial ring in several variables over $R$ and $g_1, \dots, g_n \in Q$, then $\mathfrak{e}_k(g_1, \dots, g_n)$ is given by the same expression with $r_i$ replaced by $g_i$.
   - (ii) If $f$ is symmetric, then $f(r_{\sigma(1)}, \dots, r_{\sigma(n)}) = f(r_1, \dots, r_n)$ for every bijection $\sigma$.
   - (iii) $\mathfrak{e}_k^{\varphi}$ is the $k$th elementary symmetric polynomial of $S[X_1, \dots, X_n]$, and $\varphi(\mathfrak{e}_k(r)) = \mathfrak{e}_k(\varphi(r_1), \dots, \varphi(r_n))$. If $f$ is symmetric, so is $f^\varphi$.
5. (Recursion on the number of indeterminates) Let $n \ge 1$, $k \ge 1$, $a \in R^n$ and $a' = (a_1, \dots, a_{n-1})$. Then
   $$
   \mathfrak{e}_k(a) = \mathfrak{e}_k(a') + a_n\, \mathfrak{e}_{k-1}(a').
   $$
   On the right, $\mathfrak{e}_k$ and $\mathfrak{e}_{k-1}$ are those in $n - 1$ indeterminates.
6. (Leading exponent in the lexicographic order) Let $0 \le k \le n$ and $E_k = \{1, \dots, k\}$. With respect to the lexicographic order $\preceq_{\mathrm{lex}}$, the leading exponent of $\mathfrak{e}_k$ is $\mathbf{u}_{E_k} = (1, \dots, 1, 0, \dots, 0)$ (the first $k$ components are $1$), and its leading coefficient is $1$.
:::

## 직관

두 수의 합과 곱은 두 수를 어떤 차례로 말하든 같습니다. $x^2 + y^2$도 그렇고 $x - y$는 그렇지 않습니다. 부정원의 이름을 어떻게 바꾸어 달아도 달라지지 않는 다항식이 대칭다항식입니다. 계수의 말로는, 지수의 자리를 뒤섞어 겹치는 단항식마다 계수가 같다는 뜻입니다((2)의 (ii)). $X^2Y$가 나타나면 $XY^2$도 같은 계수로 나타나야 합니다.

기본대칭다항식은 그 가운데 가장 간단한 것들입니다. 부정원 $n$개에서 $k$개를 고르는 모든 방법을 놓고, 고른 것의 곱을 모두 더합니다. 부정원이 셋이면 $X + Y + Z$, $XY + YZ + ZX$, $XYZ$입니다. 고르는 방법 전체를 놓고 더하므로 이름을 바꾸면 고르는 방법들끼리 자리만 바뀌고 합은 그대로입니다.

(5)는 부분집합을 마지막 번호가 드는 것과 들지 않는 것으로 나눈 것입니다. (6)은 가장 앞 번호 $k$개를 고른 곱이 사전식 순서에서 가장 크다는 뜻입니다.

## 증명

:::idea
(1)에서 계수를 모두 적어 두면 (2)의 (ii)로 대칭성을, (6)에서 선두 지수를 계수만 보고 확인할 수 있다. 값에 관한 (4)는 대입이 환 준동형이라는 것에서 나온다.
:::

:::hint
(3)에서 $\sigma$는 지수 벡터 $\mathbf{u}_J$를 어떤 부분집합의 지수 벡터로 옮기나요?
:::

:::proof
$I = \{1, \dots, n\}$으로 쓴다. "다항식 (4)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (4), "대입 (8)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8), "자리 (2)"는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (2), "곱 (6)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6), "합 (3)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)을 뜻한다. $I$의 부분집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, $\mathscr{P}_k(I)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 유한집합이므로 $\mathfrak{e}_k$의 합과 곱이 정해진다.

**1의 증명.** 다항식 (4)의 (ii)에 의해 $X^{\mathbf{u}_J}$는 $i$번째 항이 $i \in J$이면 $X_i$, $i \notin J$이면 $1$인 열의 곱이다. 곱 (2)의 (i)에 의해 이것은 이 값들의 $I$ 위의 곱이고, 곱 (6)의 (ii)와 (4)의 (ii)에 의해 $\prod_{i \in J} X_i$이다.

$J \ne J'$이면 $\mathbf{u}_J \ne \mathbf{u}_{J'}$이다. 다항식 (2)에 의해 $\operatorname{coef}_\alpha(\mathfrak{e}_k)$는 $J$에서의 값이 $\operatorname{coef}_\alpha(X^{\mathbf{u}_J})$인 함수의 $\mathscr{P}_k(I)$ 위의 합이다. 이 값은 $\alpha = \mathbf{u}_J$이면 $1$이고 아니면 $0$이다. $\alpha = \mathbf{u}_J$인 $J \in \mathscr{P}_k(I)$는 많아야 하나이므로, 있으면 합 (4)의 (iv)에 의해 계수는 $1$이고, 없으면 합 (4)의 (iii)에 의해 $0$이다. $1 \ne 0$이므로 $\operatorname{supp} \mathfrak{e}_k = \{\mathbf{u}_J : J \in \mathscr{P}_k(I)\}$이고, 이 집합의 원소의 개수는 $|\mathscr{P}_k(I)| = C(n, k)$이다. $|J| = k$이면 $\mathbf{u}_J$의 전체 차수는 $1$인 성분의 개수 $k$이므로 $\mathfrak{e}_k$는 $k$차 동차다항식이다.

$\mathscr{P}_0(I) = \{\emptyset\}$이고 빈 집합 위의 곱은 $1$이므로 $\mathfrak{e}_0 = 1$이다. $k > n$이면 $\mathscr{P}_k(I) = \emptyset$이므로 $\mathfrak{e}_k$는 빈 집합 위의 합 $0$이다. $0 \le k \le n$이면 $\{1, \dots, k\} \in \mathscr{P}_k(I)$이므로 $\mathfrak{e}_k$는 $0$이 아닌 계수를 갖는다. $n \ge 1$이라 하자. $i$에 $\{i\}$를 대응시키는 함수 $I \to \mathscr{P}_1(I)$는 전단사이므로 합 (3)에 의해 $\mathfrak{e}_1 = \sum_{i \in I} X_i$이고, $\mathscr{P}_n(I) = \{I\}$이므로 $\mathfrak{e}_n = \prod_{i \in I} X_i$이다.

**2의 증명.** (i) 자리 (2)에 의해 $\sigma$마다 $f$에 $\sigma f$를 대응시키는 함수는 환 준동형이고, 대입 (8)의 (i)에 의해 상수 다항식을 그대로 둔다. 따라서 상수 다항식은 대칭다항식이고, $f$, $g$가 대칭다항식이면 $\sigma(f - g) = \sigma f - \sigma g = f - g$, $\sigma(fg) = (\sigma f)(\sigma g) = fg$이다. [[subring|부분환]]의 (2)에 의해 대칭다항식 전체는 부분환이다.

(ii) $\sigma$를 정하자. [[exponent-vectors|지수 벡터]]의 (8)에 의해 모든 지수 벡터는 $\alpha \circ \sigma^{-1}$ 꼴이다. 그러므로 $\sigma f = f$인 것은 정확히 모든 $\alpha$에서 $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(\sigma f) = \operatorname{coef}_{\alpha \circ \sigma^{-1}}(f)$일 때이다. 자리 (2)에 의해 왼쪽은 $\operatorname{coef}_\alpha(f)$이다.

(iii) $n \le 1$이면 $I$에서 $I$로의 전단사는 항등함수 $i_I$뿐이고, 대입 (8)의 (i)에 의해 $i_I f = f(X_1, \dots, X_n) = f$이다.

**3의 증명.** $\sigma : I \to I$가 전단사이고 $J \subseteq I$라 하자. $\mathbf{u}_J \circ \sigma^{-1}$의 $\sigma(i)$번째 성분은 $\mathbf{u}_J$의 $i$번째 성분이므로 $i \in J$일 때 $1$이고 아니면 $0$이다. 곧 $\mathbf{u}_J \circ \sigma^{-1} = \mathbf{u}_{\sigma(J)}$이다. $\sigma$를 $J$로 제한한 함수는 $J$에서 $\sigma(J)$로의 전단사이므로 $|\sigma(J)| = |J|$이다. 따라서 $\alpha = \mathbf{u}_J$, $|J| = k$ 꼴이면 $\alpha \circ \sigma^{-1}$도 이 꼴이다. 거꾸로 $\alpha \circ \sigma^{-1} = \mathbf{u}_K$, $|K| = k$이면 $\alpha = \mathbf{u}_K \circ \sigma$이고, 방금 보인 것을 $\sigma^{-1}$에 쓰면 $\alpha = \mathbf{u}_{\sigma^{-1}(K)}$이다. (1)에 의해 모든 $\alpha$에서 $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(\mathfrak{e}_k) = \operatorname{coef}_\alpha(\mathfrak{e}_k)$이므로 (2)의 (ii)에 의해 $\mathfrak{e}_k$는 대칭다항식이다.

$q = h(g_1, \dots, g_m)$이라 하면 대입 (8)의 (iii)에 의해 $\sigma q = h(\sigma g_1, \dots, \sigma g_m)$이다. $\sigma g_j = g_j$이므로 $\sigma q = q$이다.

**4의 증명.** (i) $r$에서의 대입은 $1$을 $1$로 보내는 환 준동형이고 $X_i$를 $r_i$로 보내므로(대입 (1), (2)), 합 (5)의 (i)과 곱 (5)의 (i)에 의해 첫 등식이 성립한다. $h$에 $h(g_1, \dots, g_n)$을 대응시키는 함수도 $1$을 $1$로 보내는 환 준동형이고 $X_i$를 $g_i$로 보내므로 둘째 문장도 같다.

(ii) 자리 (2)에 의해 $f(r_{\sigma(1)}, \dots, r_{\sigma(n)}) = (\sigma f)(r)$이고 $\sigma f = f$이다.

(iii) 계수 사상은 계수마다 $\varphi$를 적용한 것이고 $\varphi(1) = 1$, $\varphi(0) = 0$이므로, (1)에 의해 $\mathfrak{e}_k^\varphi$의 계수는 $S[X_1, \dots, X_n]$의 $k$번째 기본대칭다항식의 계수와 모두 같다. 둘째 등식은 대입 (5)에서 나온다. $f$가 대칭다항식이면 (2)의 (ii)의 등식에 $\varphi$를 적용하고 다시 (2)의 (ii)를 써서 $f^\varphi$가 대칭다항식임을 얻는다.

**5의 증명.** $I' = \{1, \dots, n - 1\}$이라 하고, $J \subseteq I$에 대하여 $a_J = \prod_{i \in J} a_i$로 쓰자. (4)의 (i)에 의해 $\mathfrak{e}_k(a) = \sum_{J \in \mathscr{P}_k(I)} a_J$이다. $J \in \mathscr{P}_k(I)$ 가운데 $n \notin J$인 것 전체는 $\mathscr{P}_k(I')$이고, 이 부분의 합은 (4)의 (i)에 의해 $\mathfrak{e}_k(a')$이다. $K \in \mathscr{P}_{k-1}(I')$에 $K \cup \{n\}$을 대응시키는 함수는 $n \in J$인 $J \in \mathscr{P}_k(I)$ 전체로 가는 전단사이고 그 역함수는 $J$에 $J - \{n\}$을 대응시킨다. 곱 (6)의 (iii)에 의해 $a_{K \cup \{n\}} = a_K a_n$이므로 합 (3)과 (6)의 (i)에 의해 이 부분의 합은 $a_n\,\mathfrak{e}_{k-1}(a')$이다. 합 (7)의 (ii)에 의해 두 부분을 더하면 $\mathfrak{e}_k(a)$이다.

**6의 증명.** (1)에 의해 $\mathbf{u}_{E_k} \in \operatorname{supp} \mathfrak{e}_k$이고 그 계수는 $1$이다. $J \in \mathscr{P}_k(I)$, $J \ne E_k$라 하고 $\mathbf{u}_J$와 $\mathbf{u}_{E_k}$가 처음으로 다른 자리를 $p$라 하자. $p > k$라면 $E_k \subseteq J$이고 $p \notin E_k$이므로 $p \in J$이다. 그러면 $J$는 원소가 $k + 1$개인 $E_k \cup \{p\}$를 포함하므로 $|J| = k$와 어긋난다. 따라서 $p \le k$이고, $\mathbf{u}_{E_k}$의 $p$번째 성분은 $1$, $\mathbf{u}_J$의 $p$번째 성분은 $0$이다. 사전식 순서의 정의에 의해 $\mathbf{u}_J \prec_{\mathrm{lex}} \mathbf{u}_{E_k}$이다. 그러므로 $\mathbf{u}_{E_k}$는 $\operatorname{supp} \mathfrak{e}_k$의 최대 원소이다.
:::

## 예시와 반례

:::example[부정원이 셋일 때]
$n = 3$이고 부정원을 $X, Y, Z$로 쓰면
$$
\begin{aligned}
\mathfrak{e}_1 &= X + Y + Z, \\
\mathfrak{e}_2 &= XY + XZ + YZ, \\
\mathfrak{e}_3 &= XYZ
\end{aligned}
$$
이고 $\mathfrak{e}_0 = 1$, $\mathfrak{e}_4 = 0$입니다. $\mathbb{Z}$에서 $(1, 2, 3)$을 대입한 값은 차례로 $6$, $2 + 3 + 6 = 11$, $6$입니다. (5)로도 구해 볼 수 있습니다. $a' = (1, 2)$에서 $\mathfrak{e}_2(a') = 2$, $\mathfrak{e}_1(a') = 3$이므로 $\mathfrak{e}_2(1, 2, 3) = 2 + 3 \cdot 3 = 11$입니다.
:::

:::example[기본대칭다항식으로 쓴 제곱의 합]
$X^2 + Y^2$은 대칭다항식이지만 기본대칭다항식은 아닙니다. $(X + Y)^2 = X^2 + 2XY + Y^2$이므로 $n = 2$일 때 $X^2 + Y^2 = \mathfrak{e}_1^2 - 2\mathfrak{e}_2$입니다. 다항식 $h = X_1^2 - 2X_2$에 $\mathfrak{e}_1, \mathfrak{e}_2$를 대입한 것이고, (3)에 의해 이렇게 만든 것은 모두 대칭다항식입니다.
:::

:::counterexample[차례로 돌리면 그대로이지만 대칭이 아닌 다항식]
$n = 3$일 때 $f = X^2Y + Y^2Z + Z^2X$에서 $X$를 $Y$로, $Y$를 $Z$로, $Z$를 $X$로 한꺼번에 바꾸면 $Y^2Z + Z^2X + X^2Y = f$입니다. 그러나 $X$와 $Y$만 맞바꾸면 $Y^2X + X^2Z + Z^2Y$가 되고, $X^2Y$의 계수가 $f$에서는 $1$, 여기서는 $0$이므로 $f$와 다릅니다. 정의의 "모든 전단사"를 몇 개의 전단사로 줄이면 다른 개념이 됩니다.
:::

:::counterexample[부정원을 늘리면 대칭이 깨지는 경우]
$X_1 + X_2$는 $R[X_1, X_2]$에서 대칭다항식이고 $\mathfrak{e}_1$입니다. 같은 식을 $R[X_1, X_2, X_3]$에서 보면 $X_2$와 $X_3$을 맞바꾸었을 때 $X_1 + X_3$이 되므로 대칭다항식이 아닙니다. 대칭이라는 말은 부정원이 몇 개인 다항식환에서 보는지를 정해야 뜻이 있습니다.
:::

## 확인 질문

:::check[이웃한 부정원의 곱의 합은 대칭다항식인가?]
$n = 3$일 때 $X_1X_2 + X_2X_3$은 대칭다항식이 아닙니다. $X_1$과 $X_2$를 맞바꾸면 $X_1X_2 + X_1X_3$이 되고, $X_2X_3$의 계수가 $1$에서 $0$으로 바뀝니다. 빠진 $X_1X_3$을 더하면 $\mathfrak{e}_2$가 됩니다. $n = 2$이면 이웃한 부정원의 곱의 합은 $X_1X_2 = \mathfrak{e}_2$ 하나이고 대칭다항식입니다.
:::

:::check[$f^2$이 대칭다항식이면 $f$도 대칭다항식인가?]
아닙니다. $\mathbb{Z}[X, Y]$의 $f = X - Y$에서 $f^2 = X^2 - 2XY + Y^2$은 대칭다항식이지만, 두 부정원을 맞바꾸면 $f$는 $-f$가 되고 $-f \ne f$입니다. 계수의 환을 $\mathbb{Z}_2$로 바꾸면 $X - Y = X + Y$이므로 이 $f$는 대칭다항식입니다.
:::
