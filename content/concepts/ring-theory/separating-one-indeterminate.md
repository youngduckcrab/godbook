---
title: 부정원 하나 떼어 내기
title_en: Separating One Indeterminate
aliases: [마지막 부정원 떼어 내기, 부정원의 자리 바꾸기, 한 부정원에 대한 차수, 한 부정원에 대한 모닉, 부정원 골라 넣기, separating an indeterminate, iterated polynomial ring, permutation of indeterminates, degree in one indeterminate, monic in one indeterminate]
kind: theorem
field: ring-theory
msc: ["13"]
level: undergrad
summary: 부정원 n 개의 다항식환은 부정원 n − 1 개의 다항식환 위의 한 변수 다항식환과 동형이다. 부정원을 골라 넣는 준동형과 부정원의 자리를 바꾸는 자기동형을 정하고, 부정원이 하나, 둘일 때 이미 있는 다항식환과의 관계, 마지막 부정원만 남기고 대입한 한 변수 다항식, 한 부정원에 대한 차수와 모닉을 다룬다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, image-of-finite-set, well-ordering-principle, sum-over-a-finite-set, exponent-vectors, ring, ring-homomorphism, subring, integral-domain, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomial-ring-in-several-variables, substitution-in-several-variables]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.1.2 Example 2: R[x, y]/(x² + y² − 1), Proposition 6.1.4 와 그 증명 (p.478–479); 6.1.3 Indeterminates one at a time, Proposition 6.1.5, 6.1.6, 6.1.7 (p.481–482)"
    checked: original
    note: "출처는 R[x, y] 와 (R[x])[y] 가 같아 보이는 다항식을 서로 보내는 동형으로 이어진다는 것을 증명하고(Proposition 6.1.4), 부정원이 n 개일 때 마지막 부정원 x_n 을 떼는 꼴(Proposition 6.1.7)은 첨자만 늘린 같은 증명이라고 적는다. 두 환이 엄밀하게는 다르다는 것도 Proposition 6.1.4 의 증명 첫머리에 있다. 이 항목의 (3)은 Proposition 6.1.7 이고, 증명은 (R[x₁, …, x_{n−1}])[x_n] 에서 나가는 준동형을 만들어 계수를 비교하는 길로 썼다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2.5 Evaluation, aka substitution for multivariate polynomials, Exercise 4.2.1, 4.2.2 (p.329); 4.3.3 Roots, Exercise 4.3.12 (p.352); 4.2.8 Renaming indeterminates, Remark 4.2.16 (p.331)"
    checked: original
    note: "Exercise 4.3.12(4.3.3 Roots, p.352)는 부정원이 둘일 때 x 에 대한 차수와 y 에 대한 차수를 받침의 말로 정의하고 영다항식에는 −∞ 를 준다. 이 항목의 deg_k 와 같고, 이 항목은 영다항식에는 정하지 않는다. 출처는 부정원의 자리를 바꾸는 대입 f(x_{σ(1)}, …, x_{σ(n)}) 으로 대칭다항식을 정의한다(Exercise 4.2.2). 부정원이 둘인 경우의 자리 바꾸기는 Exercise 4.2.1 에 있다. Remark 4.2.16 은 R[x] 와 R[y] 를 R[x, y] 의 서로 다른 부분환으로 보는 관점을 설명한다. 이 항목의 P_J 는 그 관점을 받침의 조건으로 적은 것이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Algebra/MvPolynomial/Equiv.lean, uniqueAlgEquiv (Equiv.lean:61), coeff_uniqueAlgEquiv (Equiv.lean:98), optionEquivLeft (Equiv.lean:425), optionEquivLeft_elim_eval (Equiv.lean:487), degree_optionEquivLeft (Equiv.lean:527)"
    checked: original
    note: "부정원이 하나인 경우의 동형과 그 계수(uniqueAlgEquiv, coeff_uniqueAlgEquiv), 부정원 하나를 떼는 동형(optionEquivLeft), 뗀 다음 값을 차례로 넣는 것이 한꺼번에 넣는 것과 같다는 것(optionEquivLeft_elim_eval), 뗀 다항식의 차수가 그 부정원에 대한 차수라는 것(degree_optionEquivLeft)의 형식화된 진술이다. 차례로 이 항목의 (4), (3), (5), (6)에 해당한다."
  - ref: judson-abstract-algebra
    loc: "17.1절 Polynomial Rings, Theorem 17.4 뒤의 문단 (p.212)"
    checked: original
    note: "출처는 (R[x])[y] 와 (R[y])[x] 가 동형이라는 것을 증명 없이 적고 두 환을 같은 것으로 본다. 이 항목은 같은 것으로 보지 않고 동형으로 잇는다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $n$이 $0$ 이상인 정수라 하자. $P = R[X_1, \dots, X_n]$, 계수 $\operatorname{coef}_\alpha$, 받침, 상수 다항식과 읽는 약속, 단항식 $X^\alpha$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터의 $\alpha'$과 $\rho \frown j$는 [[exponent-vectors|지수 벡터]]의 (7)의 것이다. 대입, 계수 사상 $f^\varphi$, 다항식에 다항식을 대입한 $h(g_1, \dots, g_m)$은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 부정원이 하나인 [[polynomial-ring|다항식환]] $R[X]$에서의 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, 대입과 계수 사상은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 지수 벡터 $\alpha$의 $k$번째 성분이 $j$이고 다른 성분이 모두 $0$이면 $X^\alpha = X_k^j$이다(여러 변수의 다항식환의 (4)의 (ii)).

$J \subseteq \{1, \dots, n\}$일 때 "모든 $\alpha \in \operatorname{supp} f$와 모든 $k \in \{1, \dots, n\} - J$에서 $\alpha_k = 0$"인 $f \in P$ 전체의 집합을 $P_J$로 쓴다. 곧 $P_J$는 번호가 $J$에 속하는 부정원만 나타나는 다항식의 집합이다.

1. (부정원 골라 넣기) $m$이 $0$ 이상인 정수이고 $\tau : \{1, \dots, m\} \to \{1, \dots, n\}$이 단사이며 $J$가 $\tau$의 치역이라 하자. $h \in R[X_1, \dots, X_m]$에 $h(X_{\tau(1)}, \dots, X_{\tau(m)}) \in P$를 대응시키는 함수를 $\varepsilon_\tau$로 쓴다. $\beta \in \mathbb{Z}_{\ge 0}^{m}$에 대하여, 모든 $i$에서 $\tau(i)$번째 성분이 $\beta_i$이고 다른 성분이 모두 $0$인 길이 $n$인 지수 벡터를 $\tau_*\beta$로 쓴다.
   - (i) $\varepsilon_\tau$는 $1$을 $1$로 보내는 단사인 환 준동형이고 $\varepsilon_\tau(X^\beta) = X^{\tau_*\beta}$이다. $\operatorname{coef}_{\tau_*\beta}(\varepsilon_\tau(h)) = \operatorname{coef}_\beta(h)$이고, $\alpha$가 $\tau_*\beta$ 꼴이 아니면 $\operatorname{coef}_\alpha(\varepsilon_\tau(h)) = 0$이다.
   - (ii) $\varepsilon_\tau$의 상은 $P_J$이다. 따라서 $P_J$는 모든 상수 다항식을 품는 $P$의 [[subring|부분환]]이고 $R[X_1, \dots, X_m] \cong P_J$이다. $\{1, \dots, n\}$의 모든 부분집합 $J$는 이런 $\tau$의 치역이다.
   - (iii) (값) $r \in R^n$이면 $\varepsilon_\tau(h)(r) = h(r_{\tau(1)}, \dots, r_{\tau(m)})$이다.
2. (자리 바꾸기) $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사일 때 $f(X_{\sigma(1)}, \dots, X_{\sigma(n)})$을 $\sigma f$로 쓴다. $f$에 $\sigma f$를 대응시키는 함수 $P \to P$는 환 동형사상이고 $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(\sigma f) = \operatorname{coef}_\alpha(f)$이다. $\pi$도 $\{1, \dots, n\}$에서 자신으로의 전단사이면 $\pi(\sigma f) = (\pi \circ \sigma) f$이다. $r \in R^n$이면 $(\sigma f)(r) = f(r_{\sigma(1)}, \dots, r_{\sigma(n)})$이다.

(3), (5)와 (6)의 (ii)–(iv)에서 $n \ge 1$이고 $B = R[X_1, \dots, X_{n-1}]$이며, $\varepsilon : B \to P$는 모든 $i$에서 $\tau(i) = i$인 $\tau$로 만든 (1)의 $\varepsilon_\tau$이다. $\varepsilon$의 상은 $X_n$이 나타나지 않는 다항식 전체 $P_{\{1, \dots, n-1\}}$이다.

3. (떼어 내기) $f \in P$에 대하여, 모든 $j \ge 0$과 모든 $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$에서
   $$
   \begin{aligned}
   &\operatorname{coef}_\rho\bigl(\operatorname{coef}_j(\operatorname{sep} f)\bigr) \\
   &\quad = \operatorname{coef}_{\rho \frown j}(f)
   \end{aligned}
   $$
   인 $B[X]$의 원소 $\operatorname{sep} f$가 정확히 하나 있다. $f$에 $\operatorname{sep} f$를 대응시키는 함수 $P \to B[X]$는 $1$을 $1$로 보내는 환 동형사상이다. 이것은 상수 다항식 $c$를 $c$로, $k \le n - 1$일 때 $X_k$를 상수 다항식 $X_k \in B$로, $X_n$을 $X$로 보낸다. 또 $N$이 $0$ 이상인 정수이고 $b_0, \dots, b_N \in B$이면
   $$
   \begin{aligned}
   &f = \sum_{j=0}^{N} \varepsilon(b_j) X_n^j \text{인 것은 정확히} \\
   &\operatorname{sep} f = \sum_{j=0}^{N} b_j X^j \text{일 때}
   \end{aligned}
   $$
   이다.
4. (부정원이 하나나 둘일 때)
   - (i) $g \in R[X]$에 $\sum_{j=0}^{N} \operatorname{coef}_j(g)\, X_1^j \in R[X_1]$($N$은 그보다 큰 번호의 $g$의 계수가 모두 $0$인 수)을 대응시키는 함수는 $1$을 $1$로 보내는 환 동형사상 $R[X] \to R[X_1]$이다. $g$의 상을 $g_1$로 쓰면 $\operatorname{coef}_{(j)}(g_1) = \operatorname{coef}_j(g)$이고, $r \in R$이면 $g_1$에 길이 $1$인 열 $(r)$을 대입한 값은 $g(r)$이다.
   - (ii) $R[X]$ 위의 다항식환의 부정원을 $Y$로 쓰자. $f \in R[X_1, X_2]$에, 모든 $i, j \ge 0$에서 $\operatorname{coef}_i(\operatorname{coef}_j(F)) = \operatorname{coef}_{(i, j)}(f)$인 하나뿐인 $F \in R[X][Y]$를 대응시키는 함수는 환 동형사상 $R[X_1, X_2] \to R[X][Y]$이고, $X_1$을 상수 다항식 $X$로, $X_2$를 $Y$로 보낸다.
5. (마지막 부정원만 남기고 대입하기) $a \in R^{n-1}$이라 하자. $a$에서의 대입 준동형 $B \to R$의 계수 사상 $B[X] \to R[X]$에 의한 $\operatorname{sep} f$의 상을 $f(a, \cdot) \in R[X]$로 쓴다. 곧 $\operatorname{coef}_j(f(a, \cdot))$은 $\operatorname{coef}_j(\operatorname{sep} f) \in B$에 $a$를 대입한 값이다.
   - (i) $f$에 $f(a, \cdot)$을 대응시키는 함수 $P \to R[X]$는 $1$을 $1$로 보내는 전사인 환 준동형이다. 이것은 상수 다항식 $c$를 $c$로, $k \le n - 1$일 때 $X_k$를 상수 다항식 $a_k$로, $X_n$을 $X$로 보낸다. $b \in B$이면 $\varepsilon(b)(a, \cdot)$은 상수 다항식 $b(a)$이다.
   - (ii) $t \in R$이면 $f(a, \cdot)$에 $t$를 대입한 값은 $f(a_1, \dots, a_{n-1}, t)$이다.
6. (한 부정원에 대한 차수와 모닉) $f \in P$, $f \ne 0$이고 $k \in \{1, \dots, n\}$일 때, 유한집합 $\{\alpha_k : \alpha \in \operatorname{supp} f\}$의 최대 원소를 $\deg_k f$로 쓰고 $f$의 $X_k$**에 대한 차수**라 한다. $f$가 $X_k$**에 대하여 모닉**인 것은 정확히, 어떤 정수 $e \ge 0$에 대하여 $\operatorname{coef}_\gamma(f) = 1$이고($\gamma$는 $X^\gamma = X_k^e$인 지수 벡터) $\gamma$와 다른 모든 $\alpha \in \operatorname{supp} f$에서 $\alpha_k < e$일 때이다. 이때 $e = \deg_k f$이다. $f \ne 0$, $g \ne 0$이라 하자.
   - (i) $f + g \ne 0$이면 $\deg_k(f + g)$는 $\deg_k f$와 $\deg_k g$ 가운데 작지 않은 쪽 이하이다. $fg \ne 0$이면 $\deg_k(fg) \le \deg_k f + \deg_k g$이다. $R$이 [[integral-domain|정역]]이면 $fg \ne 0$이고 $\deg_k(fg) = \deg_k f + \deg_k g$이다. (2)의 $\sigma$에 대하여 $\deg_{\sigma(k)}(\sigma f) = \deg_k f$이다.
   - (ii) $\deg_n f = \deg(\operatorname{sep} f)$이다. $f$가 $X_n$에 대하여 모닉인 것은 정확히 $\operatorname{sep} f$가 모닉일 때이다.
   - (iii) $k \le n - 1$이고 $b = \operatorname{coef}_j(\operatorname{sep} f) \ne 0$이면 $\deg_k b \le \deg_k f$이다.
   - (iv) $f$가 $X_n$에 대하여 모닉이고 $e = \deg_n f$이면, 모든 $a \in R^{n-1}$에서 $f(a, \cdot)$은 차수가 $e$인 모닉 다항식이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the item on rings) and let $n$ be an integer with $n \ge 0$. The ring $P = R[X_1, \dots, X_n]$, the coefficients $\operatorname{coef}_\alpha$, supports, constant polynomials with the reading convention, and the monomials $X^\alpha$ are those of the item on polynomial rings in several variables, and $\alpha'$ and $\rho \frown j$ are those of (7) of the item on exponent vectors. Substitution, the coefficient maps $f^\varphi$ and the substitution $h(g_1, \dots, g_m)$ of polynomials into a polynomial are those of the item on substitution in several variables. In the polynomial ring $R[X]$ in one indeterminate, the degree $\deg$, monic polynomials, evaluation and coefficient maps are those of the corresponding items. If the $k$th component of an exponent vector $\alpha$ is $j$ and all other components are $0$, then $X^\alpha = X_k^j$.

For $J \subseteq \{1, \dots, n\}$ we write $P_J$ for the set of all $f \in P$ such that $\alpha_k = 0$ for all $\alpha \in \operatorname{supp} f$ and all $k \in \{1, \dots, n\} - J$. Thus $P_J$ is the set of polynomials in which only indeterminates with index in $J$ appear.

1. (Inserting chosen indeterminates) Let $m$ be an integer with $m \ge 0$, let $\tau : \{1, \dots, m\} \to \{1, \dots, n\}$ be injective and let $J$ be the range of $\tau$. We write $\varepsilon_\tau$ for the function sending $h \in R[X_1, \dots, X_m]$ to $h(X_{\tau(1)}, \dots, X_{\tau(m)}) \in P$. For $\beta \in \mathbb{Z}_{\ge 0}^{m}$ we write $\tau_*\beta$ for the exponent vector of length $n$ whose $\tau(i)$th component is $\beta_i$ for every $i$ and whose other components are all $0$.
   - (i) $\varepsilon_\tau$ is an injective ring homomorphism sending $1$ to $1$, and $\varepsilon_\tau(X^\beta) = X^{\tau_*\beta}$. We have $\operatorname{coef}_{\tau_*\beta}(\varepsilon_\tau(h)) = \operatorname{coef}_\beta(h)$, and $\operatorname{coef}_\alpha(\varepsilon_\tau(h)) = 0$ if $\alpha$ is not of the form $\tau_*\beta$.
   - (ii) The image of $\varepsilon_\tau$ is $P_J$. Hence $P_J$ is a subring of $P$ containing all constant polynomials, and $R[X_1, \dots, X_m] \cong P_J$. Every subset $J$ of $\{1, \dots, n\}$ is the range of such a $\tau$.
   - (iii) (Values) If $r \in R^n$, then $\varepsilon_\tau(h)(r) = h(r_{\tau(1)}, \dots, r_{\tau(m)})$.
2. (Permuting the indeterminates) For a bijection $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ we write $\sigma f$ for $f(X_{\sigma(1)}, \dots, X_{\sigma(n)})$. The function $P \to P$ sending $f$ to $\sigma f$ is a ring isomorphism, and $\operatorname{coef}_{\alpha \circ \sigma^{-1}}(\sigma f) = \operatorname{coef}_\alpha(f)$. If $\pi$ is also a bijection from $\{1, \dots, n\}$ to itself, then $\pi(\sigma f) = (\pi \circ \sigma) f$. If $r \in R^n$, then $(\sigma f)(r) = f(r_{\sigma(1)}, \dots, r_{\sigma(n)})$.

In (3), (5) and (6)(ii)–(iv), $n \ge 1$, $B = R[X_1, \dots, X_{n-1}]$, and $\varepsilon : B \to P$ is the $\varepsilon_\tau$ of (1) for the $\tau$ with $\tau(i) = i$ for all $i$. The image of $\varepsilon$ is the set $P_{\{1, \dots, n-1\}}$ of all polynomials in which $X_n$ does not appear.

3. (Separation) For $f \in P$ there is exactly one element $\operatorname{sep} f$ of $B[X]$ such that
   $$
   \begin{aligned}
   &\operatorname{coef}_\rho\bigl(\operatorname{coef}_j(\operatorname{sep} f)\bigr) \\
   &\quad = \operatorname{coef}_{\rho \frown j}(f)
   \end{aligned}
   $$
   for all $j \ge 0$ and all $\rho \in \mathbb{Z}_{\ge 0}^{n-1}$. The function $P \to B[X]$ sending $f$ to $\operatorname{sep} f$ is a ring isomorphism sending $1$ to $1$. It sends the constant polynomial $c$ to $c$, $X_k$ to the constant polynomial $X_k \in B$ for $k \le n - 1$, and $X_n$ to $X$. Moreover, for an integer $N \ge 0$ and $b_0, \dots, b_N \in B$,
   $$
   \begin{aligned}
   &f = \sum_{j=0}^{N} \varepsilon(b_j) X_n^j \text{ if and only if} \\
   &\operatorname{sep} f = \sum_{j=0}^{N} b_j X^j.
   \end{aligned}
   $$
4. (One or two indeterminates)
   - (i) The function sending $g \in R[X]$ to $\sum_{j=0}^{N} \operatorname{coef}_j(g)\, X_1^j \in R[X_1]$ (where all coefficients of $g$ of index greater than $N$ are $0$) is a ring isomorphism $R[X] \to R[X_1]$ sending $1$ to $1$. If $g_1$ is the image of $g$, then $\operatorname{coef}_{(j)}(g_1) = \operatorname{coef}_j(g)$, and for $r \in R$ the value of $g_1$ at the sequence $(r)$ of length $1$ is $g(r)$.
   - (ii) Write $Y$ for the indeterminate of the polynomial ring over $R[X]$. The function sending $f \in R[X_1, X_2]$ to the unique $F \in R[X][Y]$ with $\operatorname{coef}_i(\operatorname{coef}_j(F)) = \operatorname{coef}_{(i, j)}(f)$ for all $i, j \ge 0$ is a ring isomorphism $R[X_1, X_2] \to R[X][Y]$; it sends $X_1$ to the constant polynomial $X$ and $X_2$ to $Y$.
5. (Substituting for all but the last indeterminate) Let $a \in R^{n-1}$. The image of $\operatorname{sep} f$ under the coefficient map $B[X] \to R[X]$ of the evaluation homomorphism $B \to R$ at $a$ is written $f(a, \cdot) \in R[X]$. That is, $\operatorname{coef}_j(f(a, \cdot))$ is the value of $\operatorname{coef}_j(\operatorname{sep} f) \in B$ at $a$.
   - (i) The function $P \to R[X]$ sending $f$ to $f(a, \cdot)$ is a surjective ring homomorphism sending $1$ to $1$. It sends the constant polynomial $c$ to $c$, $X_k$ to the constant polynomial $a_k$ for $k \le n - 1$, and $X_n$ to $X$. If $b \in B$, then $\varepsilon(b)(a, \cdot)$ is the constant polynomial $b(a)$.
   - (ii) If $t \in R$, the value of $f(a, \cdot)$ at $t$ is $f(a_1, \dots, a_{n-1}, t)$.
6. (Degree in one indeterminate; monic in one indeterminate) For $f \in P$, $f \ne 0$ and $k \in \{1, \dots, n\}$, the greatest element of the finite set $\{\alpha_k : \alpha \in \operatorname{supp} f\}$ is written $\deg_k f$ and called the **degree of $f$ in $X_k$**. The polynomial $f$ is **monic in $X_k$** if and only if there is an integer $e \ge 0$ such that $\operatorname{coef}_\gamma(f) = 1$, where $\gamma$ is the exponent vector with $X^\gamma = X_k^e$, and $\alpha_k < e$ for every $\alpha \in \operatorname{supp} f$ different from $\gamma$. In that case $e = \deg_k f$. Let $f \ne 0$ and $g \ne 0$.
   - (i) If $f + g \ne 0$, then $\deg_k(f + g)$ is at most the one of $\deg_k f$ and $\deg_k g$ that is not smaller. If $fg \ne 0$, then $\deg_k(fg) \le \deg_k f + \deg_k g$. If $R$ is an integral domain, then $fg \ne 0$ and $\deg_k(fg) = \deg_k f + \deg_k g$. For $\sigma$ as in (2), $\deg_{\sigma(k)}(\sigma f) = \deg_k f$.
   - (ii) $\deg_n f = \deg(\operatorname{sep} f)$. The polynomial $f$ is monic in $X_n$ if and only if $\operatorname{sep} f$ is monic.
   - (iii) If $k \le n - 1$ and $b = \operatorname{coef}_j(\operatorname{sep} f) \ne 0$, then $\deg_k b \le \deg_k f$.
   - (iv) If $f$ is monic in $X_n$ and $e = \deg_n f$, then $f(a, \cdot)$ is a monic polynomial of degree $e$ for every $a \in R^{n-1}$.
:::

## 직관

$f = X^2Y + 3XY^2 + Y^2 - X$를 $Y$에 대하여 정리하면 $f = (3X + 1)Y^2 + X^2 Y + (-X)$입니다. 같은 다항식을 "$X$의 다항식을 계수로 갖는 $Y$의 다항식"으로 읽은 것입니다. (3)의 $\operatorname{sep} f$가 이것입니다. 이렇게 읽으면 한 변수에서 아는 것, 곧 차수, 나눗셈, 근의 개수를 여러 변수에 가져와 쓸 수 있습니다. 부정원의 개수에 대한 귀납법이 이 길을 따라갑니다.

$f$와 $\operatorname{sep} f$는 모양이 같아 보여도 다른 대상입니다. $f$는 지수 벡터 $(i, j)$마다 $R$의 원소를 정한 함수이고, $\operatorname{sep} f$는 번호 $j$마다 $B$의 원소를 정한 함수입니다. 표에 적힌 수를 한꺼번에 보는지, 줄마다 묶어 보는지의 차이입니다. 그래서 두 환을 같다고 하지 않고 동형사상으로 잇습니다.

마지막이 아닌 부정원을 떼고 싶으면 (2)로 자리를 바꾼 다음 마지막 부정원을 떼면 됩니다. $f(a, \cdot)$는 $f$를 직선 위에서 보는 것입니다. $f = X^2 + Y^2 - 1$에서 $a = 0$으로 고정하면 $f(0, \cdot) = X^2 - 1$이고, 그 근 $1$, $-1$은 원 위의 두 점 $(0, 1)$, $(0, -1)$에 해당합니다. 남은 부정원은 한 변수 다항식환의 부정원 $X$로 적습니다.

$X_n$에 대하여 모닉이라는 조건이 쓰이는 곳은 (6)의 (iv)입니다. $X_n$의 가장 높은 거듭제곱의 계수가 $1$이면 $a$로 무엇을 넣어도 그 계수가 사라지지 않습니다.

## 증명

:::idea
(1)의 준동형은 단항식을 단항식으로 보내므로 계수를 그대로 옮긴다. (3)은 거꾸로 가는 준동형 $B[X] \to P$를 대입으로 만든 뒤, 계수를 비교해 $\operatorname{sep}$이 그 역함수임을 보인다. (5)와 (6)은 한 변수 다항식의 사실을 이 동형으로 옮긴다.
:::

:::hint
$\varepsilon(b) X_n^j$의 $\rho \frown i$에서의 계수를 $i = j$일 때와 아닐 때로 나누어 구해 봅니다.
:::

:::hint
(5)의 (ii)의 양변은 $f$에 대한 준동형입니다. 상수와 부정원에서만 비교하면 됩니다.
:::

:::hint
(6)에서 $k \ne n$이면 $k$와 $n$을 맞바꾸는 $\sigma$를 씁니다.
:::

:::proof
**쓰는 사실.** "다항식환의 (k)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (k), "대입의 (k)"는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (k), "지수의 (k)"는 [[exponent-vectors|지수 벡터]]의 (k), "한 변수 대입의 (k)"는 [[evaluation-homomorphism|대입 준동형]]의 (k), "차수의 (k)"는 [[degree-of-a-polynomial|다항식의 차수]]의 (k)이다.

**1의 증명.** (i) $\varepsilon_\tau$는 대입의 (8)의 (i)에 의해 $1$을 $1$로 보내는 환 준동형이다. $\gamma = \tau_*\beta$로 두자. 다항식환의 (4)의 (ii)와 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (2)의 (i)에 의해 $X^\gamma = \prod_{k \in \{1, \dots, n\}} X_k^{\gamma_k}$이다. $k \notin J$이면 $\gamma_k = 0$이고 그 항은 $1$이므로, 같은 항목의 (6)의 (ii)와 (4)의 (ii)에 의해 이 곱은 $\prod_{k \in J} X_k^{\gamma_k}$이고, 전단사 $\tau : \{1, \dots, m\} \to J$로 옮기면((3)) $X_{\tau(1)}^{\beta_1} \cdots X_{\tau(m)}^{\beta_m} = \varepsilon_\tau(X^\beta)$이다. 따라서 $\varepsilon_\tau(h) = \sum_{\beta \in \operatorname{supp} h} \operatorname{coef}_\beta(h)\, X^{\tau_*\beta}$이다. $\beta = (\tau_*\beta) \circ \tau$이므로 $\beta$에 $\tau_*\beta$를 대응시키는 함수는 단사이고, 다항식환의 (5)의 (i)을 유한집합 $\{\tau_*\beta : \beta \in \operatorname{supp} h\}$에 쓰면 계수에 관한 주장을 얻는다. $\varepsilon_\tau(h)$의 계수가 $h$의 계수를 정하므로 $\varepsilon_\tau$는 단사이다. (ii) $k \notin J$이면 $(\tau_*\beta)_k = 0$이므로 상은 $P_J$에 포함된다. $f \in P_J$이면 $\alpha \in \operatorname{supp} f$마다 $\alpha = \tau_*(\alpha \circ \tau)$이다. $h = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, X^{\alpha \circ \tau} \in R[X_1, \dots, X_m]$으로 두면 $\varepsilon_\tau(h) = f$이다. 준동형의 상은 부분환이고([[ring-homomorphism|환 준동형]]의 (3)의 (i)), $\varepsilon_\tau(c) = c$이다. $J \subseteq \{1, \dots, n\}$은 유한집합이므로 어떤 $m$에 대하여 전단사 $\{1, \dots, m\} \to J$가 있고, 그 공역을 $\{1, \dots, n\}$으로 선언한 것이 $\tau$이다. (iii) 대입의 (8)의 (ii)이다. $X_{\tau(i)}(r) = r_{\tau(i)}$이다.

**2의 증명.** (1)을 $\tau = \sigma$에 쓰면 $\sigma_*\alpha = \alpha \circ \sigma^{-1}$이고(지수의 (8)) $J = \{1, \dots, n\}$, $P_J = P$이므로 전단사인 환 준동형이다. 계수와 값은 (1)의 (i), (iii)이다. $\pi(\sigma f)$와 $(\pi \circ \sigma) f$는 둘 다 $f$에 대한 준동형이고 $1$을 $1$로 보내며, 상수를 그대로 두고 $X_k$를 $\pi X_{\sigma(k)} = X_{\pi(\sigma(k))}$로 보낸다. 대입의 (6)에 의해 같다.

**3의 증명.** 한 변수 대입의 (6)을 $\varepsilon : B \to P$와 $X_n \in P$에 쓰면, $g \in B[X]$에 $\sum_{j=0}^{N} \varepsilon(\operatorname{coef}_j(g))\, X_n^j$($j > N$에서 $\operatorname{coef}_j(g) = 0$)을 대응시키는 함수 $\eta : B[X] \to P$는 $1$을 $1$로 보내는 환 준동형이다. $b \in B$, $j \ge 0$이고 $\gamma \in \mathbb{Z}_{\ge 0}^{n}$이라 하자. $X_n^j$는 $\delta = \mathbf{0} \frown j$의 단항식이므로 다항식환의 (4)의 (iv)에 의해 $\operatorname{coef}_\gamma(\varepsilon(b) X_n^j)$은 $j \le \gamma_n$일 때 $\operatorname{coef}_{\gamma - \delta}(\varepsilon(b))$이고 아니면 $0$이다. $\gamma - \delta = \gamma' \frown (\gamma_n - j)$이고 $\varepsilon(b)$의 받침의 원소는 마지막 성분이 $0$이므로, (1)의 (i)에 의해 이 계수는 $\gamma_n = j$이면 $\operatorname{coef}_{\gamma'}(b)$, 아니면 $0$이다. 따라서 모든 $\rho$, $j$에서
$$
\operatorname{coef}_{\rho \frown j}(\eta(g)) = \operatorname{coef}_\rho(\operatorname{coef}_j(g))
$$
이다($j > N$이면 양변이 $0$이다).

$f \in P$라 하자. $j$마다 $\{\rho : \operatorname{coef}_{\rho \frown j}(f) \ne 0\}$은 $\operatorname{supp} f$의 $\alpha$를 $\alpha'$으로 보내는 함수에 의한 상의 부분집합이므로 유한집합이고, $\rho$에서의 계수가 $\operatorname{coef}_{\rho \frown j}(f)$인 $b_j \in B$가 있다. $N = \sum_{\alpha \in \operatorname{supp} f} \alpha_n$으로 두면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 모든 $\alpha \in \operatorname{supp} f$에서 $\alpha_n \le N$이므로, $j > N$이면 $b_j = 0$이다. 따라서 $\operatorname{coef}_j(\operatorname{sep} f) = b_j$인 $\operatorname{sep} f \in B[X]$가 있고, 계수가 정해져 있으므로 하나뿐이다. 위의 식과 지수의 (7)에 의해 $\eta(\operatorname{sep} f) = f$이고 $\operatorname{sep}(\eta(g)) = g$이다. 곧 $\operatorname{sep}$은 $\eta$의 역함수이므로 환 동형사상이다(환 준동형의 (6)의 (iii)). $\eta(1) = 1$이므로 $\operatorname{sep} 1 = 1$이다. $\eta$는 $B[X]$의 상수 다항식 $b$를 $\varepsilon(b)$로, $X$를 $X_n$으로 보내므로 상수와 부정원의 상이 진술과 같다. 마지막 주장은 $\eta(\sum_{j=0}^{N} b_j X^j) = \sum_{j=0}^{N} \varepsilon(b_j) X_n^j$이고 $\eta$와 $\operatorname{sep}$이 서로 역이라는 것이다.

**4의 증명.** (i) 이 함수는 한 변수 대입의 (6)을 $\kappa : R \to R[X_1]$과 $X_1$에 쓴 것이므로 $1$을 $1$로 보내는 환 준동형이다. $X_1^j = X^{(j)}$이므로 다항식환의 (5)의 (i)에 의해 계수에 관한 등식이 성립한다. 따라서 단사이다. $u \in R[X_1]$이면 $j$에서의 값이 $\operatorname{coef}_{(j)}(u)$인 함수는 $R[X]$의 원소이고((3)의 증명의 $N$을 $n = 1$에 쓴다) 그 상이 $u$이므로 전사이다. 값은 대입의 (2)에 의해 $\sum_{j=0}^{N} \operatorname{coef}_j(g)\, r^j = g(r)$이다. (ii) (i)의 역함수 $R[X_1] \to R[X]$의 계수 사상은 환 동형사상 $R[X_1][X] \to R[X][Y]$이고(한 변수 대입의 (3)의 (ii). 부정원의 이름만 $Y$로 쓴다), 이것을 $n = 2$인 (3)의 $\operatorname{sep}$과 합성한다. 계수는 $\operatorname{coef}_i(\operatorname{coef}_j(F)) = \operatorname{coef}_{(i)}(\operatorname{coef}_j(\operatorname{sep} f)) = \operatorname{coef}_{(i, j)}(f)$이고, $F$는 계수로 정해지므로 하나뿐이다.

**5의 증명.** (i) 두 준동형 $\operatorname{sep}$과 계수 사상의 합성이다. $a$에서의 대입 $B \to R$는 상수에서 이미 모든 값을 가지므로 전사이고, 한 변수 대입의 (3)의 (ii)에 의해 계수 사상도 전사이다. 상수와 부정원의 상은 (3)과 $X_k(a) = a_k$에서 나온다. $\operatorname{sep}(\varepsilon(b))$는 상수 다항식 $b$이므로 그 상은 $b(a)$이다. (ii) $f$에 $f(a, \cdot)(t)$를 대응시키는 함수와 $f(a_1, \dots, a_{n-1}, t)$를 대응시키는 함수는 $1$을 $1$로 보내는 환 준동형 $P \to R$이다(한 변수 대입의 (2), 대입의 (2)). 둘 다 상수 다항식 $c$를 $c$로, $k \le n - 1$일 때 $X_k$를 $a_k$로, $X_n$을 $t$로 보내므로 대입의 (6)에 의해 같다.

**6의 증명.** $\operatorname{supp} f$는 공집합이 아닌 유한집합이고, 위와 같이 $\sum_{\alpha \in \operatorname{supp} f} \alpha_k$가 $\{\alpha_k : \alpha \in \operatorname{supp} f\}$의 상계이므로 [[well-ordering-principle|정렬 원리]]의 4(나)에 의해 최대 원소가 있다. $f$가 $X_k$에 대하여 모닉이고 $e$가 정의의 정수이면, $\gamma \in \operatorname{supp} f$이고 $\gamma_k = e$이며 다른 원소의 $k$번째 성분은 $e$보다 작으므로 $\deg_k f = e$이다.

(ii) $\operatorname{coef}_j(\operatorname{sep} f) \ne 0$인 것은 정확히 $\rho \frown j \in \operatorname{supp} f$인 $\rho$가 있을 때, 곧 $j \in \{\alpha_n : \alpha \in \operatorname{supp} f\}$일 때이다. 두 최대 원소가 같으므로 첫 등식이 성립한다. $e = \deg_n f$라 하자. $\operatorname{sep} f$가 모닉인 것은 $\operatorname{coef}_e(\operatorname{sep} f) = 1$일 때이고, 이것은 $\operatorname{coef}_{\mathbf{0} \frown e}(f) = 1$이고 $\rho \ne \mathbf{0}$인 모든 $\rho$에서 $\operatorname{coef}_{\rho \frown e}(f) = 0$이라는 것이다. $\operatorname{supp} f$의 원소의 마지막 성분은 $e$ 이하이므로 이것은 $f$가 $X_n$에 대하여 모닉이라는 조건이다.

(i) $\operatorname{supp}(f + g) \subseteq \operatorname{supp} f \cup \operatorname{supp} g$이고 $\operatorname{supp}(fg)$의 원소는 $\alpha + \beta$($\alpha \in \operatorname{supp} f$, $\beta \in \operatorname{supp} g$) 꼴이므로(다항식환의 (6)) 앞의 두 부등식이 성립한다. (2)에 의해 $\operatorname{supp}(\sigma f) = \{\alpha \circ \sigma^{-1} : \alpha \in \operatorname{supp} f\}$이고 $\alpha \circ \sigma^{-1}$의 $\sigma(k)$번째 성분은 $\alpha_k$이므로 마지막 등식이 성립한다. $R$이 정역이라 하자. 부정원의 개수 $n$에 대한 귀납법으로 "부정원 $n$개의 다항식환은 정역이다"를 보인다. $n = 0$이면 $P \cong R$이다(다항식환의 (3)의 (ii)). $n \ge 1$이고 $B$가 정역이면 차수의 (6)에 의해 $B[X]$가 정역이고, (3)에 의해 $P$도 정역이다. 따라서 $fg \ne 0$이다. $k = n$이면 $B$가 정역이므로 (ii)와 차수의 (6)에 의해 $\deg_n(fg) = \deg(\operatorname{sep} f \cdot \operatorname{sep} g) = \deg_n f + \deg_n g$이다. $k < n$이면 $k$와 $n$을 맞바꾸고 다른 번호를 그대로 두는 전단사 $\sigma$를 쓴다. $\deg_k(fg) = \deg_n(\sigma(fg)) = \deg_n(\sigma f \cdot \sigma g) = \deg_n(\sigma f) + \deg_n(\sigma g) = \deg_k f + \deg_k g$이다.

(iii) $\rho \in \operatorname{supp} b$이면 $\rho \frown j \in \operatorname{supp} f$이고 그 $k$번째 성분이 $\rho_k$이므로 $\rho_k \le \deg_k f$이다. (iv) (ii)에 의해 $\operatorname{sep} f$는 차수가 $e$인 모닉 다항식이고, $1$을 $1$로 보내는 환 준동형의 계수 사상은 모닉을 같은 차수의 모닉으로 보낸다(한 변수 대입의 (3)의 (i)).
:::

## 예시와 반례

:::example[두 부정원 가운데 하나를 떼어 낸 꼴]
$f = X^2Y + 3XY^2 + Y^2 - X \in \mathbb{Z}[X, Y]$의 받침은 $(2, 1)$, $(1, 2)$, $(0, 2)$, $(1, 0)$입니다. $n = 2$이므로 떼어 내는 부정원은 $Y = X_2$입니다. 마지막 성분이 $2$인 것은 $(1, 2)$와 $(0, 2)$이므로 $\operatorname{coef}_2(\operatorname{sep} f) = 3X_1 + 1$이고, 같은 방법으로 $\operatorname{coef}_1(\operatorname{sep} f) = X_1^2$, $\operatorname{coef}_0(\operatorname{sep} f) = -X_1$입니다. $\deg_1 f = 2$, $\deg_2 f = 2$입니다. $a = 2$를 넣으면 $f(2, \cdot) = 7X^2 + 4X - 2$이고, 여기에 $t = 1$을 넣은 값 $9$는 $f(2, 1) = 4 + 6 + 1 - 2 = 9$와 같습니다.
:::

:::counterexample[대입하면 차수가 떨어지는 모닉이 아닌 다항식]
$f = XY^2 + Y \in \mathbb{R}[X, Y]$는 $\deg_2 f = 2$이지만 $Y^2$의 계수가 $X$이므로 $Y$에 대하여 모닉이 아닙니다. $a = 0$을 넣으면 $f(0, \cdot) = X$로 차수가 $1$이 됩니다. (6)의 (iv)에서 모닉이라는 가정을 "$\deg_n f = e$"로 바꿀 수 없습니다. $a = 3$을 넣으면 $3X^2 + X$로 차수가 $2$입니다.
:::

:::counterexample[정역이 아닌 계수환에서 한 부정원에 대한 차수]
$\mathbb{Z}_4[X, Y]$에서 $f = [2]X + Y$라 하면 $f^2 = [4]X^2 + [4]XY + Y^2 = Y^2$입니다. $\deg_1 f = 1$이지만 $\deg_1(f^2) = 0$입니다. (6)의 (i)의 등식에는 $R$이 정역이라는 가정이 쓰입니다. $\mathbb{Z}_4$에서는 $[2][2] = [0]$입니다.
:::

## 확인 질문

:::check[$X^2 + XY + Y^3$은 $X$에 대하여 모닉인가? $Y$에 대하여는 어떤가?]
$X$에 대한 차수는 $2$이고, 받침에서 첫째 성분이 $2$인 것은 $(2, 0)$ 하나이며 그 계수가 $1$이므로 $X$에 대하여 모닉입니다. $Y$에 대한 차수는 $3$이고 둘째 성분이 $3$인 것은 $(0, 3)$ 하나이며 계수가 $1$이므로 $Y$에 대하여도 모닉입니다.
:::

:::check[$n = 1$이면 $f(a, \cdot)$은 무엇인가?]
$a$는 길이 $0$인 빈 열이고 $B = R[X_1, \dots, X_0]$의 원소는 상수뿐입니다. 상수에 빈 열을 대입하면 그 상수의 값이 나오므로 $f(a, \cdot)$은 $j$차 계수가 $\operatorname{coef}_{(j)}(f)$인 $R[X]$의 원소입니다. 곧 (4)의 (i)의 동형사상으로 $f$에 대응하는 한 변수 다항식입니다.
:::
