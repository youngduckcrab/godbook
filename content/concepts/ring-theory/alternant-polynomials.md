---
title: 교대다항식
title_en: Alternant Polynomials
aliases: [교대다항식의 계수, 방데르몽드 곱, 부정원의 거듭제곱의 행렬식, alternant, Vandermonde product]
kind: theorem
field: ring-theory
msc: ["05E05", "13", "15A15"]
level: undergrad
summary: 0 이상인 정수 N개의 집합 M 마다 부정원의 거듭제곱을 성분으로 하는 행렬식 𝐚_M 을 정한다. 𝐚_M 은 동차다항식이고, 부정원 둘을 바꾸면 부호가 바뀌며, 지수가 순감소하는 단항식 가운데 정확히 하나만 계수가 1 이고 나머지는 0 이다. M = {0, …, N − 1} 이면 부정원의 차를 모두 곱한 것이다.
requires: [set, function, finite-set, number-of-elements-is-unique, mathematical-induction, increasing-listing-of-finite-set, ring, ring-homomorphism, integral-domain, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, elementary-matrix-over-a-ring, invertible-matrix-over-a-domain, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials]
proof: full
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "3. Alternating Polynomials, 식 (3), Exercise 3.1, Example 3.3, Exercise 3.4, p. 4; 5. Cauchy's Bialternant Form of a Schur Polynomial 의 첫 문단과 Exercise 5.2, p. 5"
    checked: original
    note: "출처는 부정원 두 개를 바꾸면 부호가 바뀌는 다항식을 'alternating polynomial', 분할 λ 로 만든 행렬식 a_{λ+δ} = det(x_i^{λ_j+n−j}) 를 'alternant' 라 부른다. 이 항목의 𝐚_M 은 뒤의 것이고, 지수를 순감소하는 열 대신 집합 M 으로 적었다. 출처의 행렬은 부정원을 행에, 지수를 큰 것부터 열에 놓고, 이 항목은 지수를 작은 것부터 행에, 부정원을 X_N 부터 열에 놓는다. Example 3.3 은 이 행렬식의 순감소하는 단항식이 x^{λ+δ} 하나라고 적으며 (2)의 (ii)와 같은 내용이다. Exercise 3.4 는 교대다항식을 이 행렬식들의 합으로 쓸 때의 계수가 순감소하는 단항식의 계수라는 것이고, (2)의 (iii)이 말하는 계수 뽑기이다. Exercise 3.1 은 지수 가운데 같은 것이 있으면 계수가 0 이라는 것으로 (2)의 (i)에서 나오는 것과 같다. 5절의 첫 문단은 λ = 0 일 때 방데르몽드 행렬식이고 차의 곱과 같다고 증명 없이 적는다. (4)이다. Exercise 5.2 에 나오는 차수의 차 n(n − 1)/2 는 (4)의 차수 N(N − 1)/2 이다. (1), (3), (4), (5)의 증명은 이 항목이 썼다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.6. Bialternants, Littlewood-Richardson: Stembridge's concise proof, Definition 2.6.1, Definition 2.6.2, p. 67; Example 2.6.3, Proposition 2.6.4 와 그 증명, p. 68"
    checked: original
    note: "Definition 2.6.2 는 0 이상인 정수의 열 α 마다 (i, j) 성분이 x_i^{α_j} 인 행렬식 a_α 를 정하고, 같은 식을 치환에 걸친 부호 붙은 합으로도 적는다. α 의 성분이 같거나 순서가 달라도 된다. 이 항목은 서로 다른 지수의 집합에서만 정한다. Example 2.6.3 은 α 의 성분에 같은 것이 있으면 a_α = 0 이고 성분의 자리를 바꾸면 부호가 붙는다는 것을 예로 보인다. 확인 질문 '지수 가운데 같은 것이 있는 행렬식은 무엇인가요?'와 겹친다. Proposition 2.6.4 의 증명은 이 행렬식들이 일차독립인 까닭을 나타나는 단항식의 집합이 서로 만나지 않기 때문이라고 적는다. (2)의 (iii)과 같은 내용이고, 이 항목은 단항식 하나의 계수로 읽는다. 같은 증명은 지수가 0, …, n − 1 인 행렬식이 차의 곱이라는 (4)도 적고, 방데르몽드 행렬식이라 부른다."
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, 방데르몽드 행렬의 정의, p. 285, Lemma 22.20 과 그 증명, p. 286"
    checked: original
    note: "Lemma 22.20 은 체의 원소 α_1, …, α_n (n ≥ 2)에서 j번째 행이 α_1^{j−1}, …, α_n^{j−1} 인 행렬의 행렬식이 j < i 인 차 α_i − α_j 의 곱이라는 것이다. (4)와 같은 등식을 체의 원소에 대하여 적은 것이다. 지수를 행에 놓은 것은 이 항목과 같고, 부정원을 놓은 차례는 거꾸로이다. 출처는 마지막 열을 변수 x 의 거듭제곱으로 바꾸고 근을 세는 귀납법으로 증명한다. 이 항목은 마지막 부정원에 1 을 넣고 동차라는 것으로 되돌린다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 3절 연습문제 3.8, p. 85; 3장 5절 연습문제 5.6, p. 95"
    checked: original
    note: "3.8 은 수 x, y, z 에 대한 3 × 3 방데르몽드 행렬식이 (z − x)(z − y)(y − x) 임을, 5.6 은 (n + 1) × (n + 1) 방데르몽드 행렬식의 공식을 귀납법으로 보이게 한다. 두 문제 모두 거듭제곱의 지수를 열에 놓는다. (4)와 같은 내용이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "4.10.4. Application of tournaments to the Vandermonde determinant, Theorem 4.10.11, p. 147"
    checked: original
    note: "가환환의 원소 x_1, …, x_n 에 대하여 (i, j) 성분이 x_j^{i−1} 인 행렬의 행렬식 공식이다. (4)와 같은 등식이고 지수를 행에 놓은 것도 같다. 출처는 토너먼트를 세는 증명의 줄거리를 적는다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.6.1. The Specht–Vandermonde avatar, Theorem 5.6.1 의 (c)의 증명, 식 (184), p. 328"
    checked: original
    note: "아무 가환환의 원소 k개에 대한 방데르몽드 행렬식의 공식이고, 지수를 열에 놓는다. (4)와 같은 등식이다. 출처는 폴리타블로이드를 부정원의 차의 곱으로 보내는 준동형을 계산하는 데 쓰고, 공식의 증명은 다른 문헌을 가리킨다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.15 The Frobenius character formula 의 첫머리, p. 61; 4.20 Schur polynomials, p. 66"
    checked: original
    note: "66쪽의 D_λ(x) 는 (i, j) 성분이 x_i 의 λ_j + N − j 제곱인 행렬식이고, 치환에 걸친 부호 붙은 합으로도 적혀 있다. 분할의 번호 집합을 M 으로 둔 이 항목의 𝐚_M 이다. λ = 0 일 때가 차의 곱 Δ(x) 라고 적는 것이 (4)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$을 $1$ 이상인 정수, $P_N = \mathbb{Z}[X_1, \dots, X_N]$이라 하자. 계수 $\operatorname{coef}_\alpha$, 받침, 단항식 $X^\alpha$, 부정원 $X_k$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터와 $\rho \frown j$는 [[exponent-vectors|지수 벡터]]의 것이다. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 뜻이며 영다항식은 모든 차수에서 동차이다. 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. $\sum_{m \in M}$과 $\prod$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다.

**교대다항식.** $M$이 $0$ 이상인 정수 $N$개의 집합이라 하자. $M$의 원소를 [[increasing-listing-of-finite-set|크기순으로 늘어놓아]] $m_1 < m_2 < \cdots < m_N$으로 쓴다. $i, c \in \{1, \dots, N\}$에서 $(i, c)$ 성분이 $X_{N+1-c}^{\,m_i}$인 $P_N$ 위의 $N \times N$ 행렬을 $A_M$으로 쓰고,
$$
\mathbf{a}_M = \det A_M \in P_N
$$
을 $M$의 **교대다항식**(alternant)이라 한다. 곧 $A_M$의 $i$번째 행은 $(X_N^{\,m_i}, X_{N-1}^{\,m_i}, \dots, X_1^{\,m_i})$이다. $\mathbf{a}$의 아래첨자는 늘 정수의 유한집합이고, 부정원의 개수는 그 집합의 원소의 개수이다. 행렬 $A$의 $k$번째 열 $\mathbf{a}_k$와는 다른 기호이다. $N = 1$이면 $\mathbf{a}_{\{m\}} = X_1^{\,m}$이다.

다음이 성립한다. 아래에서 $M$은 위와 같다.

1. (동차) $\mathbf{a}_M$은 $\sum_{m \in M} m$차 동차다항식이다.
2. (계수)
   - (i) 길이 $N$인 지수 벡터 $\alpha$에 대하여 $\{\alpha_1, \dots, \alpha_N\} = M$이면 $\operatorname{coef}_\alpha(\mathbf{a}_M)$은 $1$이거나 $-1$이고, $\{\alpha_1, \dots, \alpha_N\} \ne M$이면 $\operatorname{coef}_\alpha(\mathbf{a}_M) = 0$이다.
   - (ii) (계수 뽑기) $M'$도 $0$ 이상인 정수 $N$개의 집합이고 그 원소가 $m'_1 < \cdots < m'_N$이라 하자. $\mathbf{a}_M$에서 단항식 $X_1^{\,m'_N} X_2^{\,m'_{N-1}} \cdots X_N^{\,m'_1}$의 계수는 $M' = M$이면 $1$이고 $M' \ne M$이면 $0$이다. 특히 $\mathbf{a}_M \ne 0$이다.
   - (iii) (일차독립) $s \ge 1$이고 $M_1, \dots, M_s$가 서로 다른, $0$ 이상인 정수 $N$개의 집합이며 $f = \sum_{t=1}^{s} c_t\,\mathbf{a}_{M_t}$($c_t \in \mathbb{Z}$)이면, $c_t$는 $M' = M_t$로 만든 (ii)의 단항식의 $f$에서의 계수이다. 따라서 $f = 0$이면 모든 $c_t$가 $0$이다.
3. (부정원 바꾸기) $N \ge 2$이고 $p, q \in \{1, \dots, N\}$, $p \ne q$라 하자. $\mathbf{a}_M$의 $X_p$와 $X_q$를 서로 바꾸어 넣은 다항식은 $-\mathbf{a}_M$이다.
4. (차의 곱) $T_N = \{(i, j) : 1 \le i < j \le N\}$이라 하면
   $$
   \mathbf{a}_{\{0, 1, \dots, N-1\}} = \prod_{(i, j) \in T_N} (X_i - X_j)
   $$
   이다. $N = 1$이면 두 쪽은 $1$이다. 이 다항식은 $\frac{N(N-1)}{2}$차 동차다항식이다.
5. (첫째 열 전개) $N \ge 2$라 하고, $\varepsilon : P_{N-1} \to P_N$을 $X_1, \dots, X_{N-1}$을 그대로 보내는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 환 준동형이라 하자.
   - (i) $g_i = \varepsilon(\mathbf{a}_{M - \{m_i\}})$로 두면 다음이 성립한다.
     $$
     \mathbf{a}_M = \sum_{i=1}^{N} (-1)^{i+1} X_N^{\,m_i}\, g_i
     $$
   - (ii) $\rho$가 길이 $N - 1$인 지수 벡터이고 $j \ge 0$이 정수라 하자. $j = m_i$이면 $\operatorname{coef}_{\rho \frown j}(\mathbf{a}_M) = (-1)^{i+1} \operatorname{coef}_\rho(\mathbf{a}_{M - \{m_i\}})$이고, $j \notin M$이면 $\operatorname{coef}_{\rho \frown j}(\mathbf{a}_M) = 0$이다.
:::

:::english
Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. The coefficients $\operatorname{coef}_\alpha$, supports, monomials $X^\alpha$ and indeterminates $X_k$ are those of the polynomial ring in several variables, and exponent vectors and $\rho \frown j$ are as in the entry on exponent vectors. Homogeneous polynomials are as in the entry on total degree; the zero polynomial is homogeneous of every degree. The determinant $\det$ is that over a commutative ring, and $\sum_{m \in M}$ and $\prod$ are the sum and the product over a finite set.

**Alternants.** Let $M$ be a set of $N$ nonnegative integers, listed in increasing order as $m_1 < m_2 < \cdots < m_N$. Let $A_M$ be the $N \times N$ matrix over $P_N$ whose $(i, c)$ entry is $X_{N+1-c}^{\,m_i}$ for $i, c \in \{1, \dots, N\}$. The polynomial
$$
\mathbf{a}_M = \det A_M \in P_N
$$
is called the **alternant** of $M$. Thus the $i$th row of $A_M$ is $(X_N^{\,m_i}, X_{N-1}^{\,m_i}, \dots, X_1^{\,m_i})$. The subscript of $\mathbf{a}$ is always a finite set of integers, and the number of indeterminates is the number of its elements. This is not the notation $\mathbf{a}_k$ for the $k$th column of a matrix $A$. If $N = 1$, then $\mathbf{a}_{\{m\}} = X_1^{\,m}$.

The following hold, with $M$ as above.

1. (Homogeneity) $\mathbf{a}_M$ is homogeneous of degree $\sum_{m \in M} m$.
2. (Coefficients)
   - (i) Let $\alpha$ be an exponent vector of length $N$. If $\{\alpha_1, \dots, \alpha_N\} = M$, then $\operatorname{coef}_\alpha(\mathbf{a}_M)$ is $1$ or $-1$; if $\{\alpha_1, \dots, \alpha_N\} \ne M$, then $\operatorname{coef}_\alpha(\mathbf{a}_M) = 0$.
   - (ii) (Extracting a coefficient) Let $M'$ also be a set of $N$ nonnegative integers, with elements $m'_1 < \cdots < m'_N$. The coefficient of the monomial $X_1^{\,m'_N} X_2^{\,m'_{N-1}} \cdots X_N^{\,m'_1}$ in $\mathbf{a}_M$ is $1$ if $M' = M$ and $0$ if $M' \ne M$. In particular $\mathbf{a}_M \ne 0$.
   - (iii) (Linear independence) Let $s \ge 1$, let $M_1, \dots, M_s$ be distinct sets of $N$ nonnegative integers, and let $f = \sum_{t=1}^{s} c_t\,\mathbf{a}_{M_t}$ with $c_t \in \mathbb{Z}$. Then $c_t$ is the coefficient in $f$ of the monomial of (ii) formed from $M' = M_t$. Hence if $f = 0$, then all $c_t$ are $0$.
3. (Exchanging indeterminates) Let $N \ge 2$ and let $p, q \in \{1, \dots, N\}$ with $p \ne q$. The polynomial obtained from $\mathbf{a}_M$ by exchanging $X_p$ and $X_q$ is $-\mathbf{a}_M$.
4. (Product of differences) With $T_N = \{(i, j) : 1 \le i < j \le N\}$,
   $$
   \mathbf{a}_{\{0, 1, \dots, N-1\}} = \prod_{(i, j) \in T_N} (X_i - X_j).
   $$
   If $N = 1$, both sides are $1$. This polynomial is homogeneous of degree $\frac{N(N-1)}{2}$.
5. (Expansion along the first column) Let $N \ge 2$ and let $\varepsilon : P_{N-1} \to P_N$ be the ring homomorphism of the entry on separating one indeterminate that keeps $X_1, \dots, X_{N-1}$.
   - (i) Put $g_i = \varepsilon(\mathbf{a}_{M - \{m_i\}})$. The following holds.
     $$
     \mathbf{a}_M = \sum_{i=1}^{N} (-1)^{i+1} X_N^{\,m_i}\, g_i
     $$
   - (ii) Let $\rho$ be an exponent vector of length $N - 1$ and let $j \ge 0$ be an integer. If $j = m_i$, then $\operatorname{coef}_{\rho \frown j}(\mathbf{a}_M) = (-1)^{i+1} \operatorname{coef}_\rho(\mathbf{a}_{M - \{m_i\}})$; if $j \notin M$, then $\operatorname{coef}_{\rho \frown j}(\mathbf{a}_M) = 0$.
:::

## 직관

어느 두 부정원을 바꾸어도 그대로인 다항식을 대칭다항식이라 합니다. 교대다항식은 부정원 둘을 바꾸면 부호만 바뀝니다. 부호가 바뀌는 식을 만드는 가장 손쉬운 방법이 행렬식입니다. 열마다 부정원 하나를 맡기면, 부정원 둘을 바꾸는 것이 열 둘을 바꾸는 것이 되기 때문입니다.

행에는 지수를 하나씩 맡깁니다. 행렬식을 펼치면 행마다 열을 하나씩 고른 곱이 나오므로, 나타나는 단항식은 $M$의 지수를 부정원에 하나씩 나누어 준 것입니다. 지수가 서로 다르기 때문에 나누어 주는 방법이 다르면 단항식도 다르고, 그래서 항끼리 지워지지 않습니다. (2)의 (i)이 이 말입니다.

그 가운데 $X_1$이 가장 큰 지수를, $X_2$가 그다음 지수를 받는 단항식 하나를 $M$의 표지로 삼습니다. 다른 집합의 교대다항식에는 이 단항식이 없습니다. 그래서 교대다항식들의 정수 계수 합이 주어지면 표지의 계수만 보아도 어떤 교대다항식이 몇 번 들어 있는지 읽을 수 있습니다. 행렬에서 부정원을 $X_N$부터 거꾸로 놓은 것은 이 표지의 계수가 언제나 $1$이 되게 하려는 것입니다.

가장 작은 지수들을 쓴 $\mathbf{a}_{\{0, \dots, N-1\}}$은 부정원의 차를 모두 곱한 것입니다. 부정원 두 개에 같은 정수를 넣으면, 둘을 바꾸어도 값은 그대로인데 부호는 바뀌어야 하므로 값이 $0$입니다. 그래서 차가 인수로 들어 있는 것은 자연스럽습니다.

## 증명

:::idea
첫째 열에는 $X_N$의 거듭제곱만 있고 소행렬에는 $X_N$이 없다. 그래서 첫째 열로 전개하면 $X_N$의 지수마다 계수가 부정원이 하나 적은 교대다항식이 된다. (1)과 (2)는 이 재귀에서 귀납법으로 나온다. (3)은 열의 맞바꿈을 기본행렬의 곱으로 읽은 것이다. (4)는 $X_N$에 $1$을 넣어 부정원을 하나 줄이고, 두 쪽이 같은 차수의 동차다항식이라는 것으로 되돌린다.
:::

:::hint
지수가 순감소하는 단항식에서 $X_N$의 지수는 가장 작다. (5)의 (ii)에서 그 지수가 $m_i$이면 $i$는 얼마인가?
:::

:::hint
(4)에서 $X_N = 1$을 넣으면 첫째 열의 성분이 모두 $1$이 된다. 이웃한 두 행의 차를 보아라.
:::

:::proof
$\mathbb{Z}$는 정역이므로([[integral-domain|정역]]의 (2)) [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 $P_N$은 정역이다. (5)를 먼저 보인다. $N = 1$이면 $A_M$은 성분이 $X_1^{\,m_1}$인 $1 \times 1$ 행렬이므로 $\mathbf{a}_M = X_1^{\,m_1}$이다.

**(5)** (i) $A_M$의 첫째 열의 $i$번째 성분은 $X_N^{\,m_i}$이다. 가환환 위의 행렬식의 (1)의 (i)에 의해, 첫째 열과 $i$번째 행을 지운 소행렬 $A_M^{(i,1)}$의 $(p, l)$ 성분은
$$
X_{N+1-(l+1)}^{\,m_{s_i(p)}} = X_{(N-1)+1-l}^{\,m_{s_i(p)}}
$$
이다. $s_i$는 $i$를 건너뛰는 순증가 함수이므로 $m_{s_i(1)} < \cdots < m_{s_i(N-1)}$은 $M - \{m_i\}$의 크기순 나열이다(유한집합을 크기순으로 늘어놓기의 (1)). 따라서 $A_M^{(i,1)}$은 $P_{N-1}$ 위의 행렬 $A_{M - \{m_i\}}$를 성분마다 $\varepsilon$으로 옮긴 것이다. $\varepsilon$은 $1$을 $1$로 보내는 환 준동형이므로(부정원 하나 떼어 내기의 (1)의 (i)) 가환환 위의 행렬식의 (4)에 의해 $\det A_M^{(i,1)} = \varepsilon(\mathbf{a}_{M - \{m_i\}})$이다. 이것을 가환환 위의 행렬식의 (2)의 첫째 열 전개에 넣는다.

(ii) $g \in P_{N-1}$이라 하자. 부정원 하나 떼어 내기의 (1)의 (i)에 의해 $\operatorname{coef}_{\rho \frown 0}(\varepsilon(g)) = \operatorname{coef}_\rho(g)$이고, $j \ge 1$이면 $\operatorname{coef}_{\rho \frown j}(\varepsilon(g)) = 0$이다. 여러 변수의 다항식환의 (4)의 (iv)에 의해 $\operatorname{coef}_{\rho \frown j}(X_N^{\,m}\varepsilon(g))$는 $j \ge m$이면 $\operatorname{coef}_{\rho \frown (j - m)}(\varepsilon(g))$이고 $j < m$이면 $0$이다. 그러므로 이 계수는 $j = m$이면 $\operatorname{coef}_\rho(g)$이고 $j \ne m$이면 $0$이다. (i)의 양변에서 $\rho \frown j$의 계수를 취한다(여러 변수의 다항식환의 (2)). $m_1, \dots, m_N$은 서로 다르므로 $j = m_i$인 항이 많아야 하나이고, 그 항만 남는다.

**(2)** (i) $N$에 대한 귀납으로 보인다. $N = 1$이면 $\mathbf{a}_M = X_1^{\,m_1}$이고, $\alpha = (m_1)$에서의 계수는 $1$, 다른 $\alpha$에서의 계수는 $0$이다. $N \ge 2$라 하고 $\alpha = \rho \frown j$로 쓴다.

- $j \notin M$이면 $\{\alpha_1, \dots, \alpha_N\} \ne M$이고, (5)의 (ii)에 의해 계수는 $0$이다.
- $j = m_i$이면 계수는 $\pm\operatorname{coef}_\rho(\mathbf{a}_{M - \{m_i\}})$이다. $\{\rho_1, \dots, \rho_{N-1}\} = M - \{m_i\}$이면 $\{\alpha_1, \dots, \alpha_N\} = M$이다. 거꾸로 $\{\alpha_1, \dots, \alpha_N\} = M$이면 $M$의 원소가 $N$개이므로 $\alpha_1, \dots, \alpha_N$은 서로 다르고, $\{\rho_1, \dots, \rho_{N-1}\} = M - \{m_i\}$이다. 따라서 귀납 가정에서 결론이 나온다.

(ii) $M' \ne M$이면 (i)에 의해 $0$이다. $M' = M$일 때 계수가 $1$이라는 것을 $N$에 대한 귀납으로 보인다. $N = 1$이면 $X_1^{\,m_1}$의 계수는 $1$이다. $N \ge 2$이면 이 단항식의 지수 벡터는 $\rho \frown m_1$이고 $\rho = (m_N, \dots, m_2)$이다. (5)의 (ii)에서 $i = 1$이므로 계수는 $(-1)^2 \operatorname{coef}_\rho(\mathbf{a}_{M - \{m_1\}})$이다. $M - \{m_1\}$의 원소는 $m_2 < \cdots < m_N$이고 $X^\rho = X_1^{\,m_N} \cdots X_{N-1}^{\,m_2}$이므로 귀납 가정에 의해 $1$이다.

(iii) 여러 변수의 다항식환의 (2)와 (3)의 (iii)에 의해 $M_t$로 만든 단항식의 $f$에서의 계수는 $\sum_{u=1}^{s} c_u e_u$이다. 여기서 $e_u$는 그 단항식의 $\mathbf{a}_{M_u}$에서의 계수이다. (ii)에 의해 $e_t = 1$이고 $u \ne t$이면 $e_u = 0$이므로 이 합은 $c_t$이다.

**(1)** $\operatorname{coef}_\alpha(\mathbf{a}_M) \ne 0$이라 하자. (2)의 (i)에 의해 $\{\alpha_1, \dots, \alpha_N\} = M$이고, $M$의 원소가 $N$개이므로 $k$를 $\alpha_k$로 보내는 함수 $\{1, \dots, N\} \to M$은 전단사이다. 따라서 $|\alpha| = \alpha_1 + \cdots + \alpha_N = \sum_{m \in M} m$이다(아벨군 값의 유한집합 위의 합의 정의).

**(3)** $\sigma$를 $p$와 $q$를 맞바꾸고 나머지를 그대로 두는 $\{1, \dots, N\}$의 전단사라 하자. $f$에 $f(X_{\sigma(1)}, \dots, X_{\sigma(N)})$을 대응시키는 함수 $\theta : P_N \to P_N$은 $1$을 $1$로 보내는 환 준동형이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)). 가환환 위의 행렬식의 (4)에 의해 $\theta(\mathbf{a}_M) = \det \theta(A_M)$이다. $j = N + 1 - p$, $k = N + 1 - q$로 두고 $\tau$를 $j$와 $k$를 맞바꾸는 전단사라 하면 $\sigma(N + 1 - c) = N + 1 - \tau(c)$이다. 그러므로 $\theta(A_M)$의 $(i, c)$ 성분은 $X_{N+1-\tau(c)}^{\,m_i}$이고, 이것은 $A_M$의 $(i, \tau(c))$ 성분이다. [[elementary-matrix-over-a-ring|환 위의 기본행렬]]의 (3)에 의해 $\theta(A_M) = A_M P_{j,k}$이고 (7)에 의해 $\det P_{j,k} = -1$이다. $P_N$이 정역이므로 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (4)에 의해 $\theta(\mathbf{a}_M) = \det A_M \cdot (-1) = -\mathbf{a}_M$이다.

**(4)** $M_N = \{0, 1, \dots, N - 1\}$, $V_N = \prod_{(i, j) \in T_N}(X_i - X_j)$로 쓴다. $M_N$의 크기순 나열은 $m_i = i - 1$이다.

*차수.* $N \ge 2$이면 $T_N$은 $T_{N-1}$과 $\{(k, N) : 1 \le k \le N - 1\}$의 서로소인 합집합이다. $T_1 = \emptyset$이므로 귀납에 의해 $|T_N| = \sum_{i=1}^{N} (i - 1)$이고, 같은 귀납으로 이 수는 $\frac{N(N-1)}{2}$이다. $V_N$은 $1$차 동차다항식 $|T_N|$개의 곱이므로 $|T_N|$차 동차다항식이다(전체 차수와 동차다항식의 (2)를 인수의 개수에 대한 귀납으로 쓴다). (1)에 의해 $\mathbf{a}_{M_N}$의 차수도 $\sum_{i=1}^{N} (i - 1)$이다.

*귀납.* $\mathbf{a}_{M_N} = V_N$을 $N$에 대한 귀납으로 보인다. $N = 1$이면 왼쪽은 $X_1^{\,0} = 1$이고 오른쪽은 빈 집합 위의 곱 $1$이다. $N \ge 2$라 하자. $f$에 $f(X_1, \dots, X_{N-1}, 1)$을 대응시키는 $\eta : P_N \to P_{N-1}$은 $1$을 $1$로 보내는 환 준동형이다(여러 변수의 대입 준동형의 (8)의 (i)). $h = (X_1 - 1) \cdots (X_{N-1} - 1) \in P_{N-1}$로 둔다.

$\eta(A_{M_N})$의 첫째 열의 성분은 모두 $1$이고, $c \ge 2$이면 $(i, c)$ 성분은 $X_{N+1-c}^{\,i-1}$이다. $i = N, N - 1, \dots, 2$의 차례로 $i$번째 행에서 $i - 1$번째 행을 뺀다. $i$번째 행을 바꿀 때 $i - 1$번째 행은 아직 처음 그대로이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (2)의 (ii)에 의해 행렬식은 변하지 않는다. 얻은 행렬을 $B$라 하면 그 첫째 열은 $e_1$이고, $p, l \in \{1, \dots, N - 1\}$에서 $(p + 1, l + 1)$ 성분은
$$
\begin{aligned}
&X_{N-l}^{\,p} - X_{N-l}^{\,p-1} \\
&\quad = X_{N-l}^{\,p-1}(X_{N-l} - 1)
\end{aligned}
$$
이다. $P_{N-1}$ 위의 행렬 $A_{M_{N-1}}$의 $(p, l)$ 성분은 $X_{N-l}^{\,p-1}$이므로, 소행렬 $B^{(1,1)}$은 $A_{M_{N-1}}$에 대각행렬 $\operatorname{diag}(X_{N-1} - 1, \dots, X_1 - 1)$을 오른쪽에서 곱한 것이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]). $P_{N-1}$은 정역이므로 정역 위의 가역행렬의 (4)와 가환환 위의 행렬식 함수의 (5)에 의해
$$
\begin{aligned}
\eta(\mathbf{a}_{M_N}) &= \det B \\
&= \det B^{(1,1)} \\
&= h\,\mathbf{a}_{M_{N-1}}
\end{aligned}
$$
이다.

한편 $T_N$을 위와 같이 나누면 가환환 값의 유한집합 위의 곱의 (5)의 (i), (6)의 (i), (3), (2)의 (i)에 의해
$$
\eta(V_N) = h\,V_{N-1}
$$
이다. 귀납 가정 $\mathbf{a}_{M_{N-1}} = V_{N-1}$에 의해 $\eta(\mathbf{a}_{M_N} - V_N) = 0$이다. $\mathbf{a}_{M_N} - V_N$은 $\frac{N(N-1)}{2}$차 동차다항식 둘의 차이므로 $\frac{N(N-1)}{2}$차 동차다항식이다. $0$이 아닌 동차다항식은 $X_N$에 $1$을 넣어도 $0$이 아니므로(전체 차수와 동차다항식의 (5)의 (ii)) $\mathbf{a}_{M_N} = V_N$이다.
:::

## 예시와 반례

:::example[부정원이 둘일 때]
$M = \{m_1, m_2\}$, $m_1 < m_2$이면
$$
\begin{aligned}
\mathbf{a}_M &= \det \begin{pmatrix} X_2^{\,m_1} & X_1^{\,m_1} \\ X_2^{\,m_2} & X_1^{\,m_2} \end{pmatrix} \\
&= X_1^{\,m_2} X_2^{\,m_1} - X_1^{\,m_1} X_2^{\,m_2}
\end{aligned}
$$
입니다. $\mathbf{a}_{\{0,1\}} = X_1 - X_2$, $\mathbf{a}_{\{0,2\}} = X_1^2 - X_2^2$, $\mathbf{a}_{\{1,3\}} = X_1^3X_2 - X_1X_2^3$입니다. 큰 지수를 $X_1$이 받은 항의 계수가 $1$이고, 거꾸로 받은 항의 계수가 $-1$입니다.
:::

:::example[부정원이 셋일 때의 계수 읽기]
$\mathbf{a}_{\{0,1,3\}}$은
$$
\begin{aligned}
&X_1^3X_2 - X_1^3X_3 - X_1X_2^3 \\
&\quad + X_1X_3^3 + X_2^3X_3 - X_2X_3^3
\end{aligned}
$$
입니다. 여섯 항은 지수 $0, 1, 3$을 세 부정원에 나누어 주는 여섯 방법에 하나씩 대응합니다. 지수가 순감소하는 항은 $X_1^3X_2$ 하나이고 계수는 $1$입니다. 항의 차수는 모두 $0 + 1 + 3 = 4$입니다.

이제 $f = 2\mathbf{a}_{\{0,1,3\}} - 5\mathbf{a}_{\{0,2,3\}}$처럼 섞인 것을 받았다고 합시다. $X_1^3X_2$의 계수는 $2$이고 $X_1^3X_2^2$의 계수는 $-5$입니다. 다른 항을 보지 않아도 두 정수를 되찾습니다.
:::

:::counterexample[𝐚_{0,2} 는 부정원의 차만 곱한 것이 아니다]
(4)의 $M$은 $\{0, 1, \dots, N - 1\}$입니다. $\mathbf{a}_{\{0,2\}} = (X_1 - X_2)(X_1 + X_2)$에는 차 말고 인수 $X_1 + X_2$가 더 있습니다.
:::

:::counterexample[𝐚_{0,1} 을 제곱하면 부호가 바뀌지 않는다]
$\mathbf{a}_{\{0,1\}}^2 = X_1^2 - 2X_1X_2 + X_2^2$은 $X_1$과 $X_2$를 바꾸어도 그대로입니다. 두 번 바뀐 부호가 서로 지워지기 때문입니다. 나타나는 지수 벡터 $(1, 1)$의 두 성분은 같으므로, 이 다항식은 교대다항식들의 정수 계수 합도 아닙니다.
:::

## 확인 질문

:::check[지수 가운데 같은 것이 있는 행렬식은 무엇인가요?]
$0$입니다. $m_i = m_k$이고 $i \ne k$이면 $i$번째 행과 $k$번째 행이 같습니다. 그래서 교대다항식의 아래첨자를 열이 아니라 집합으로 두어도 잃는 것이 없습니다. 지수의 순서를 바꾼 행렬식은 행을 맞바꾼 것이므로 부호만 다릅니다.
:::

:::check[X₂⁴ 의 𝐚_{0,4} 에서의 계수는 얼마인가요?]
$N = 2$이고 $\mathbf{a}_{\{0,4\}} = X_1^4 - X_2^4$이므로 $-1$입니다. 지수 벡터 $(0, 4)$의 성분의 집합은 $\{0, 4\}$이므로 계수가 $0$이 아니지만, 순감소하지 않으므로 (2)의 (ii)가 말하는 단항식은 아닙니다. 부호까지 읽으려면 (2)의 (ii)의 단항식 $X_1^4$을 보아야 합니다.
:::

:::check[M 의 모든 원소에 1 을 더하면 교대다항식은 어떻게 달라지나요?]
$X_1X_2 \cdots X_N$이 곱해집니다. 새 행렬은 $A_M$에 $\operatorname{diag}(X_N, \dots, X_1)$을 오른쪽에서 곱한 것이고 정역 위에서 곱의 행렬식은 행렬식의 곱이기 때문입니다. 예컨대 $\mathbf{a}_{\{1,3\}} = X_1X_2\,\mathbf{a}_{\{0,2\}}$입니다.
:::
