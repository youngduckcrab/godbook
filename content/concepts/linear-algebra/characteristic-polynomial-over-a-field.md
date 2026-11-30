---
title: 체 위의 특성다항식과 대수적 중복도
title_en: Characteristic Polynomial over a Field and Algebraic Multiplicity
aliases: [체 위의 특성다항식, 특성다항식 (다항식), 대수적 중복도 (체), characteristic polynomial over a field, algebraic multiplicity over a field]
kind: definition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 체 F 위의 정사각행렬 A 에 대하여 성분이 다항식인 행렬 A − XIₙ 의 행렬식을 A 의 특성다항식이라 한다. 그 차수는 n, 최고차계수는 (−1)ⁿ, 상수항은 det A 이고, 근은 정확히 고윳값이며, 위삼각행렬에서는 대각성분이 근이다. 고윳값의 대수적 중복도를 (X − λ)ᵐ 이 나누는 가장 큰 m 으로 정하고, 일차식으로 분해될 때 그것이 일차식이 나오는 횟수이며 합이 n 임을 보인다.
requires: [set, subset, function, finite-set, finite-integral-domain-is-a-field, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, ring, ring-basic-properties, ring-examples, field, integral-domain, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, polynomials-and-polynomial-functions, coprime-polynomials-and-bezout, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, matrix-with-linear-polynomial-entries, vector-space, matrix, characteristic-polynomial, algebraic-multiplicity, characteristic-polynomial-as-polynomial, complex-number, complex-field]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1절 Main definitions, 1.2 Finding eigenvalues: characteristic polynomials, p.100; 1.3 Finding characteristic polynomial and eigenvalues of an abstract operator, p.101; 1.5 Multiplicities of eigenvalues, pp.102–103; 1.7 Eigenvalues of a triangular matrix, pp.103–104; 1절 연습문제 1.2, 1.4, 1.5, 1.6, p.104"
    checked: original
    note: "출처는 det(A − λI) 를 변수 λ 의 n 차 다항식이라 하고 특성다항식이라 부르며(1.2, p.100, 차수의 증명은 없다), 닮은 행렬의 특성다항식이 같다는 것을 λ 를 수로 두고 det(A − λI) = det(S(B − λI)S⁻¹) 로 계산한다(1.3, p.101). 이 항목은 특성다항식을 F[X] 의 원소 det(A − XIₙ) 로 정의한다. 그래서 닮음 불변인 (5)는 모든 c ∈ F 에서 값이 같다는 것과, F 가 ℝ 이나 ℂ 이면 다항식이 그 값들로 정해진다는 것으로 증명하고, F 를 ℝ, ℂ 로 좁혀 진술했다. 출처는 근의 중복도를 (z − λ)ᵏ 이 p(z) 를 나누는 가장 큰 양의 정수로, 고윳값의 (대수적) 중복도를 그 근의 중복도로 정의한다(1.5, p.102). (7)의 정의는 같은 것이고, 이 항목은 고윳값이 아닌 λ 에서도 0 으로 정의한다. 출처는 n 차 다항식이 중복도를 세어 n 개의 복소수 근을 가진다고 하고 '중복도 d 인 근은 d 번 늘어놓는다'고 적는다(pp.102–103). (7)의 (iii)(iv)가 그 말을 증명한 것이다(출처에 증명은 없다). (4)는 출처 1.7(pp.103–104)의 위삼각행렬의 경우이고, 출처는 그것을 'trivial' 이라 하며 삼각행렬의 행렬식으로 보인다. 출처 연습문제 1.5(p.104)는 삼각행렬의 고윳값이 중복도를 세어 대각성분과 같음을 보이게 하는데, 이것은 (4)와 (7)의 (iii)을 위삼각행렬에 쓴 것과 같은 내용이다. 연습문제 1.2 와 1.4(p.104)는 구체적인 행렬의 특성다항식을 구하게 하고, 1.4 의 행렬은 모두 삼각행렬이며 특성다항식을 곱 꼴로 두라고 한다. 예시 '복소 위삼각행렬의 특성다항식과 중복도'는 1.4 와 같은 종류의 계산이다. 확인 질문 '$\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix} \\in M_{2 \\times 2}(F)$에서 $0$의 대수적 중복도는 무엇인가?'의 행렬은 멱영이고, 출처 연습문제 1.6(p.104, 멱영 연산자의 고윳값은 0 뿐)의 한 경우와 같은 대상이다. 출처는 특성다항식을 변수 λ 로 쓰고 이 항목은 부정원 X 로 쓴다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 특성다항식·제곱 재계산, 출처의 차수 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. 다항식환 $F[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수, 최고차계수, 상수항, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것, 대입한 값 $f(c)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 다항식의 열의 곱과 거듭제곱은 환 $F[X]$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]이다. 행렬과 위삼각행렬은 [[matrix-over-a-ring|환 위의 행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $B + XC$는 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 것이다. 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $[T]_{\mathcal{B}}$와 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 유한집합의 원소의 개수 $|S|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**특성다항식.** $A \in M_{n \times n}(F)$에 대하여 $A - XI_n$은 $B = A$, $C = -I_n$인 $B + XC \in M_{n \times n}(F[X])$이다. 곧 그 $(j, k)$ 성분은 $j = k$이면 $a_{j,j} - X$이고 $j \ne k$이면 상수 다항식 $a_{j,k}$이다. $F[X]$의 원소 $\det(A - XI_n)$을 $A$의 **특성다항식**(characteristic polynomial)이라 한다. 이 이름에 기호를 따로 두지 않는다. $c \in F$이면 $A - cI_n$은 $M_{n \times n}(F)$에서의 차이다.

다음이 성립한다. 아래에서 $A, B \in M_{n \times n}(F)$이고 $\lambda, c \in F$이다.

1. (차수와 두 계수) $\det(A - XI_n)$은 영다항식이 아니고, 차수는 $n$, 최고차계수는 $(-1)^n$, 상수항은 $\det A$이다.
2. (값) $\det(A - XI_n)$에 $c$를 대입한 값은 $\det(A - cI_n)$이다.
3. (고윳값과 근) $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda$가 $\det(A - XI_n)$의 근일 때이다.
4. (위삼각행렬) $A$가 위삼각행렬이면
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (a_{1,1} - X) \cdots (a_{n,n} - X) \\
   &\quad = (-1)^n (X - a_{1,1}) \\
   &\qquad \cdots (X - a_{n,n})
   \end{aligned}
   $$
   이다. 두 곱은 $k$번째 항이 각각 $a_{k,k} - X$, $X - a_{k,k}$인 열의 곱이다. 따라서 $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda = a_{k,k}$인 $k$가 있을 때이다.
5. (닮음) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$라 하자. $Q \in M_{n \times n}(F)$가 가역이면 $\det(Q^{-1}AQ - XI_n) = \det(A - XI_n)$이다. 따라서 닮은 두 행렬의 특성다항식은 같다.
6. (선형사상) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고, $V$가 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이며 $\dim_F V = n \ge 1$이고 $T \in L(V, V)$라 하자. $V$의 두 기저 $\mathcal{A}$, $\mathcal{B}$에 대하여 $\det([T]_{\mathcal{A}} - XI_n) = \det([T]_{\mathcal{B}} - XI_n)$이다. 이 다항식을 $T$의 **특성다항식**이라 한다. $\lambda$가 $T$의 고윳값인 것은 정확히 $\lambda$가 $T$의 특성다항식의 근일 때이다. $V = F^n$이면 $T_A$의 특성다항식은 $A$의 특성다항식이다.
7. (대수적 중복도) $(X - \lambda)^m$이 $\det(A - XI_n)$을 나누는 $0$ 이상인 정수 $m$ 가운데 가장 큰 것이 있고, 그것은 $n$ 이하이다. 이 수를 $A$에서 $\lambda$의 **대수적 중복도**(algebraic multiplicity)라 한다. 기호를 따로 두지 않는다.
   - (i) $0$ 이상인 정수 $l$에 대하여 $(X - \lambda)^l \mid \det(A - XI_n)$인 것은 정확히 $l$이 $A$에서 $\lambda$의 대수적 중복도 이하일 때이다.
   - (ii) $\lambda$가 $A$의 고윳값인 것은 정확히 $A$에서 $\lambda$의 대수적 중복도가 $1$ 이상일 때이다.
   - (iii) (나오는 횟수) $F$의 원소의 길이 $n$인 열 $c_1, \dots, c_n$에 대하여
     $$
     \begin{aligned}
     &\det(A - XI_n) \\
     &\quad = (-1)^n (X - c_1) \\
     &\qquad \cdots (X - c_n)
     \end{aligned}
     $$
     이면, $A$에서 $\lambda$의 대수적 중복도는 $c_k = \lambda$인 $k \in \{1, \dots, n\}$ 전체의 집합의 원소의 개수이다.
   - (iv) (같은 인수 모으기) (iii)의 열 $c_1, \dots, c_n$과, 서로 다른 $F$의 원소의 열 $\mu_1, \dots, \mu_r$이 있어 모든 $k$에서 $c_k = \mu_j$인 $j$가 있다고 하자. $m_j$를 $A$에서 $\mu_j$의 대수적 중복도라 하면 $m_1 + \cdots + m_r = n$이고
     $$
     \begin{aligned}
     &\det(A - XI_n) \\
     &\quad = (-1)^n (X - \mu_1)^{m_1} \\
     &\qquad \cdots (X - \mu_r)^{m_r}
     \end{aligned}
     $$
     이다.
   - (v) (닮음과 선형사상) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이면 닮은 두 행렬에서 $\lambda$의 대수적 중복도는 같다. (6)의 $T$에서 $\lambda$의 **대수적 중복도**를 $T$의 특성다항식에 대하여 같은 방법으로 정하면, 그것은 $V$의 모든 기저 $\mathcal{B}$에서 $[T]_{\mathcal{B}}$에서 $\lambda$의 대수적 중복도와 같고, (i)–(iv)가 $A$를 $T$로 바꾸어도 성립한다.
8. (실수의 경우) $F = \mathbb{R}$이라 하자. $A$의 특성다항식은 [[characteristic-polynomial|특성다항식]]의 함수 $p_A$에 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 뜻으로 대응하는 다항식이다. 곧 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 $\operatorname{ev}_{\mathbb{R}}$에 대하여 $\operatorname{ev}_{\mathbb{R}}(\det(A - XI_n)) = p_A$이다. $A$에서 실수 $\lambda$의 대수적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 대수적 중복도와 같다. $V$가 [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이면 (6)의 $T$의 특성다항식은 $p_T$에 대응하는 다항식이다.
:::

:::english
Let $F$ be a field and $n$ a natural number. The polynomial ring $F[X]$, coefficients $\operatorname{coef}_k$, constant polynomials with the reading convention, the indeterminate $X$ and divisibility $g \mid f$ are those of the polynomial-ring entry; degree, leading coefficient, constant term and monic are those of the degree entry; and values $f(c)$ and roots are those of the evaluation-homomorphism entry. Products of sequences of polynomials and powers are those of finite products in the commutative ring $F[X]$. Matrices and upper triangular matrices are those of the matrix-over-a-ring entry, the determinant is that of the determinant over a commutative ring, and $B + XC$ is that of the entry on matrices with entries of degree at most one. Eigenvalues are those of eigenvalues over a field; $L(V, V)$ and $T_A$ are those of matrices and linear maps over a field; $[T]_{\mathcal{B}}$ and similarity are those of matrices in bases over a field. The number of elements $|S|$ of a finite set is that of the number-of-elements entry.

**Characteristic polynomial.** For $A \in M_{n \times n}(F)$, $A - XI_n$ is $B + XC \in M_{n \times n}(F[X])$ with $B = A$ and $C = -I_n$; that is, its $(j, k)$ entry is $a_{j,j} - X$ if $j = k$ and the constant polynomial $a_{j,k}$ if $j \ne k$. The element $\det(A - XI_n)$ of $F[X]$ is called the **characteristic polynomial** of $A$. No separate symbol is introduced for it. For $c \in F$, $A - cI_n$ is the difference in $M_{n \times n}(F)$.

The following hold, where $A, B \in M_{n \times n}(F)$ and $\lambda, c \in F$.

1. (Degree and two coefficients) $\det(A - XI_n)$ is not the zero polynomial; its degree is $n$, its leading coefficient is $(-1)^n$, and its constant term is $\det A$.
2. (Values) The value of $\det(A - XI_n)$ at $c$ is $\det(A - cI_n)$.
3. (Eigenvalues and roots) $\lambda$ is an eigenvalue of $A$ exactly when $\lambda$ is a root of $\det(A - XI_n)$.
4. (Upper triangular matrices) If $A$ is upper triangular, then
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (a_{1,1} - X) \cdots (a_{n,n} - X) \\
   &\quad = (-1)^n (X - a_{1,1}) \\
   &\qquad \cdots (X - a_{n,n}),
   \end{aligned}
   $$
   where the products are those of the sequences whose $k$th terms are $a_{k,k} - X$ and $X - a_{k,k}$. Hence $\lambda$ is an eigenvalue of $A$ exactly when $\lambda = a_{k,k}$ for some $k$.
5. (Similarity) Let $F$ be $\mathbb{R}$ or $\mathbb{C}$. If $Q \in M_{n \times n}(F)$ is invertible, then $\det(Q^{-1}AQ - XI_n) = \det(A - XI_n)$. Hence similar matrices have the same characteristic polynomial.
6. (Linear maps) Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $V$ be a finite-dimensional vector space over $F$ with $\dim_F V = n \ge 1$, and let $T \in L(V, V)$. For two bases $\mathcal{A}$, $\mathcal{B}$ of $V$, $\det([T]_{\mathcal{A}} - XI_n) = \det([T]_{\mathcal{B}} - XI_n)$. This polynomial is called the **characteristic polynomial** of $T$. $\lambda$ is an eigenvalue of $T$ exactly when $\lambda$ is a root of the characteristic polynomial of $T$. If $V = F^n$, the characteristic polynomial of $T_A$ is that of $A$.
7. (Algebraic multiplicity) Among the integers $m \ge 0$ such that $(X - \lambda)^m$ divides $\det(A - XI_n)$ there is a largest one, and it is at most $n$. This number is called the **algebraic multiplicity** of $\lambda$ in $A$. No separate symbol is introduced.
   - (i) For an integer $l \ge 0$, $(X - \lambda)^l \mid \det(A - XI_n)$ exactly when $l$ is at most the algebraic multiplicity of $\lambda$ in $A$.
   - (ii) $\lambda$ is an eigenvalue of $A$ exactly when the algebraic multiplicity of $\lambda$ in $A$ is at least $1$.
   - (iii) (Number of occurrences) If $c_1, \dots, c_n$ is a sequence of length $n$ in $F$ with
     $$
     \begin{aligned}
     &\det(A - XI_n) \\
     &\quad = (-1)^n (X - c_1) \\
     &\qquad \cdots (X - c_n)
     \end{aligned},
     $$
     then the algebraic multiplicity of $\lambda$ in $A$ is the number of elements of the set of all $k \in \{1, \dots, n\}$ with $c_k = \lambda$.
   - (iv) (Collecting equal factors) Let $c_1, \dots, c_n$ be as in (iii), and let $\mu_1, \dots, \mu_r$ be a sequence of distinct elements of $F$ such that for every $k$ there is $j$ with $c_k = \mu_j$. If $m_j$ is the algebraic multiplicity of $\mu_j$ in $A$, then $m_1 + \cdots + m_r = n$ and
     $$
     \begin{aligned}
     &\det(A - XI_n) \\
     &\quad = (-1)^n (X - \mu_1)^{m_1} \\
     &\qquad \cdots (X - \mu_r)^{m_r}.
     \end{aligned}
     $$
   - (v) (Similarity and linear maps) If $F$ is $\mathbb{R}$ or $\mathbb{C}$, similar matrices give $\lambda$ the same algebraic multiplicity. Defining the **algebraic multiplicity** of $\lambda$ in the $T$ of (6) in the same way from the characteristic polynomial of $T$, it equals the algebraic multiplicity of $\lambda$ in $[T]_{\mathcal{B}}$ for every basis $\mathcal{B}$ of $V$, and (i)–(iv) hold with $A$ replaced by $T$.
8. (The real case) Let $F = \mathbb{R}$. The characteristic polynomial of $A$ is the polynomial corresponding, in the sense of the entry on the characteristic polynomial as a polynomial, to the function $p_A$ of the characteristic-polynomial entry; that is, $\operatorname{ev}_{\mathbb{R}}(\det(A - XI_n)) = p_A$ for the $\operatorname{ev}_{\mathbb{R}}$ of (1) of the entry on polynomials and polynomial functions. The algebraic multiplicity of a real number $\lambda$ in $A$ equals the algebraic multiplicity of the entry on algebraic and geometric multiplicity. If $V$ is a vector space with $\dim V = n \ge 1$, the characteristic polynomial of the $T$ of (6) is the polynomial corresponding to $p_T$.
:::

## 직관

선형대수 2 의 특성다항식 $p_A$는 실수 $x$에 $\det(A - xI_n)$을 대응시키는 함수였습니다. 이 항목의 특성다항식은 함수가 아니라 다항식 자체입니다. 성분이 다항식인 행렬 $A - XI_n$을 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 $B + XC$로 보고 그 행렬식을 계산하면 됩니다. 그 항목이 차수와 두 계수를 이미 알려 주므로 (1)이 바로 나오고, 수 $c$를 대입하면 $\det(A - cI_n)$이 되므로 고윳값은 정확히 근입니다.

다항식으로 정의한 덕분에 중복도를 나눗셈으로 말할 수 있습니다. 비유하면 큰 수를 같은 소수로 몇 번 나눌 수 있는지 세는 것과 같습니다. 큰 수가 특성다항식에, 소수가 $X - \lambda$에, 나눌 수 있는 최대 횟수가 대수적 중복도에 해당합니다. 특성다항식이 일차식들의 곱으로 분해되면 이 횟수는 그 곱에서 $X - \lambda$가 나오는 횟수와 같고, 모든 횟수를 더하면 $n$입니다. 출처가 "중복도를 세어 늘어놓는다"고 말하는 것이 (7)의 (iii)과 (iv)입니다.

(5)와 (6)은 $F$를 $\mathbb{R}$과 $\mathbb{C}$로 좁혔습니다. 두 행렬이 닮았으면 수 $c$마다 $\det(A - cI_n)$이 같다는 것은 곱의 행렬식으로 바로 나오지만, 그것으로 두 다항식이 같다고 하려면 다항식이 그 값들로 정해져야 합니다. $\mathbb{R}$과 $\mathbb{C}$에서는 그렇지만, 아래 반례처럼 원소가 둘뿐인 $\mathbb{Z}_2$에서는 서로 다른 다항식이 모든 점에서 같은 값을 가질 수 있습니다.

## 증명

:::idea
(1)–(3)은 앞 항목의 $B + XC$를 $B = A$, $C = -I_n$에 쓰는 것이다. (5)는 모든 점에서의 값이 같다는 것에서, (7)의 (iii)은 곱을 한 항씩 늘리며 $X - \lambda$의 거듭제곱과 $\lambda$에서 $0$이 아닌 다항식의 곱으로 쓰는 귀납에서 나온다.
:::

:::hint
(7)의 (iii): $(X - c_1) \cdots (X - c_p) = (X - \lambda)^{N} g$이고 $g(\lambda) \ne 0$인 꼴을 $p$에 대한 귀납으로 만든다. 그다음 $(X - \lambda)^{N+1}$이 나눈다고 하면 $(X - \lambda)^N$을 소거하고 $\lambda$를 대입한다.
:::

:::hint
(7)의 (iv): 서로 다른 $\mu_i$, $\mu_j$에 대하여 $(X - \mu_i)^{a}$와 $(X - \mu_j)^{b}$는 서로소이므로, 각각이 나누면 곱도 나눈다. 차수를 비교한다.
:::

:::proof
**쓰는 사실.** 체 $F$는 정역이고([[field|가역원과 체]]의 (3)), [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$도 정역이며, [[integral-domain|영인자와 정역]]의 (1)에 의해 소거법칙이 성립한다. 환의 계산은 [[ring|환]]의 정의, 가환성, [[ring-basic-properties|환의 기본 성질]]으로 인용한다. 다음 이름으로 줄여 부른다: [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]은 "행렬식 항목", [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]는 "함수 항목", [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]은 "체 항목", [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]은 "$B + XC$ 항목", [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]은 "곱 항목", [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]은 "서로소 항목". 다항식이 같다는 것은 [[polynomial-ring|다항식환]]의 진술에 의해 모든 계수가 같다는 것이다.

**(1)의 증명.** 함수 항목의 (5)의 (iii)과 (4)에 의해 $\det(-I_n) = (-1)^n \det I_n = (-1)^n$이다. 환의 기본 성질의 (6)에 의해 $(-1)(-1) = 1$이므로 $-1$은 가역원이고, 곱 항목의 (8)에 의해 $(-1)^n$도 가역원이며, 가역원과 체의 (1)에 의해 $0$은 가역원이 아니므로 $(-1)^n \ne 0$이다. $B + XC$ 항목의 (4)를 $B = A$, $C = -I_n$에 쓰면 $\det(A - XI_n)$은 영다항식이 아니고 차수 $n$, 최고차계수 $(-1)^n$이며, 같은 항목의 (3)에 의해 상수항은 $\det A$이다.

**(2)의 증명.** $B + XC$ 항목의 (5)에 의해 값은 $\det(A + c(-I_n))$이다. 성분마다 $a_{j,k} + c(-\delta_{j,k}) = a_{j,k} - c\,\delta_{j,k}$이므로(환의 기본 성질의 (2), $\delta_{j,k}$는 $I_n$의 성분) $A + c(-I_n) = A - cI_n$이다.

**(3)의 증명.** [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $\lambda$가 고윳값인 것은 정확히 $A - \lambda I_n$이 가역이 아닐 때이고, 체 항목의 (4)에 의해 정확히 $\det(A - \lambda I_n) = 0$일 때이며, (2)에 의해 정확히 $\lambda$가 근일 때이다.

**(4)의 증명.** $B + XC$ 항목의 (1)에 의해 $A - XI_n$의 $(j, k)$ 성분은 계수가 $a_{j,k}$와 $-\delta_{j,k}$인 다항식이다. $j > k$이면 둘 다 $0$이므로 영다항식이고, 따라서 $A - XI_n$은 $F[X]$ 위의 위삼각행렬이며 $k$번째 대각성분은 $a_{k,k} - X$이다. 함수 항목의 (5)의 (ii)를 $R = F[X]$에 쓰면 첫째 등식이다. 환의 기본 성질의 (6)에 의해 $a_{k,k} - X = (-1)(X - a_{k,k})$이고, 곱 항목의 (5)(항별 곱)와 거듭제곱의 정의(모든 항이 $-1$인 열의 곱이 $(-1)^n$)에 의해 둘째 등식이다. 마지막 문장: 대입 준동형([[evaluation-homomorphism|대입 준동형]]의 (2))에 의해 $\lambda$에서의 값은 $(a_{1,1} - \lambda) \cdots (a_{n,n} - \lambda)$이고, 곱 항목의 (7)에 의해 이것이 $0$인 것은 정확히 어떤 $k$에서 $a_{k,k} - \lambda = 0$일 때이다. (3)으로 마친다.

**(5)의 증명.** $c \in F$이면 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해 $Q^{-1}(A - cI_n)Q = Q^{-1}AQ - cQ^{-1}Q = Q^{-1}AQ - cI_n$이고, 체 항목의 (5)에 의해 그 행렬식은 $\det(A - cI_n)$이다. (2)에 의해 두 다항식 $f = \det(Q^{-1}AQ - XI_n)$, $g = \det(A - XI_n)$은 모든 $c \in F$에서 값이 같다. $F = \mathbb{R}$이면 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)에 의해 $\operatorname{ev}_{\mathbb{R}}(f) = \operatorname{ev}_{\mathbb{R}}(g)$이고, 그 (1)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}$은 단사이므로 $f = g$이다. $F = \mathbb{C}$이면 같은 항목의 (3)과 그 (iii)의 $\operatorname{ev}_{\mathbb{C}}$로 같은 논증을 한다. $A$가 $B$와 닮았으면 $A = Q^{-1}BQ$인 가역 $Q$가 있으므로 두 특성다항식이 같다.

**(6)의 증명.** 체 위의 기저에 관한 행렬과 닮음의 (7)에 의해 $[T]_{\mathcal{A}}$와 $[T]_{\mathcal{B}}$는 닮았으므로 (5)에서 나온다. 체 위의 고윳값과 대각화의 (7)에 의해 $T$와 $[T]_{\mathcal{B}}$의 고윳값은 같으므로 (3)에서 둘째 문장이 나온다. $V = F^n$이면 같은 항목의 (8)에 의해 표준기저에 관한 $[T_A]$는 $[T_A]$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 $[T_A] = A$이다.

**(7)의 증명.** $f = \det(A - XI_n)$이라 하고 $M$을 $(X - \lambda)^m \mid f$인 $0$ 이상인 정수 $m$ 전체의 집합이라 하자. $(X - \lambda)^0 = 1$은 $f$를 나누므로 $0 \in M$이다. $m \in M$이고 $f = (X - \lambda)^m q$이면, $f \ne 0$이므로 $q \ne 0$이고, $(X - \lambda)^m$은 차수가 $m$인 모닉 다항식이므로(다항식의 차수의 (2)와 (5), $m$에 대한 귀납) 다항식의 차수의 (5)에 의해 $n = \deg f = m + \deg q \ge m$이다. $M$은 공집합이 아니고 $n$ 이하인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 가장 큰 원소가 있다.

(i) 대수적 중복도를 $d$라 하자. $l \le d$이면 $(X - \lambda)^d = (X - \lambda)^l (X - \lambda)^{d-l}$이므로(곱 항목의 (6)의 (ii)) $(X - \lambda)^l \mid (X - \lambda)^d$이고, [[polynomial-ring|다항식환]]의 (6)의 (ii)에 의해 $(X - \lambda)^l \mid f$이다. 거꾸로 $(X - \lambda)^l \mid f$이면 $l \in M$이므로 $l \le d$이다.

(ii) (i)에 의해 대수적 중복도가 $1$ 이상인 것은 정확히 $X - \lambda \mid f$일 때이고, [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 정확히 $\lambda$가 $f$의 근일 때이며, (3)에 의해 정확히 $\lambda$가 고윳값일 때이다.

(iii) $p \in \{0, 1, \dots, n\}$마다 $G_p$를 처음 $p$개의 항 $X - c_1, \dots, X - c_p$의 곱($p = 0$이면 빈 곱 $1$), $S_p$를 $c_k = \lambda$인 $k \in \{1, \dots, p\}$ 전체의 집합이라 하자. $S_p \subseteq \{1, \dots, p\}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, $N_p = |S_p|$로 둔다. $p$에 대한 귀납법으로 "$G_p = (X - \lambda)^{N_p} g_p$이고 $g_p(\lambda) \ne 0$인 $g_p \in F[X]$가 있다"를 보인다. $p = 0$이면 $S_0 = \emptyset$, $N_0 = 0$이고 $g_0 = 1$, $g_0(\lambda) = 1 \ne 0$이다. $p < n$에서 성립한다고 하자. 곱 항목의 (2)에 의해 $G_{p+1} = G_p (X - c_{p+1})$이다.
- $c_{p+1} = \lambda$이면 $S_{p+1} = S_p \cup \{p + 1\}$이고 $p + 1 \notin S_p$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $N_{p+1} = N_p + 1$이다. 가환성과 곱 항목의 (6)의 (i)에 의해 $G_{p+1} = (X - \lambda)^{N_p + 1} g_p$이므로 $g_{p+1} = g_p$로 둔다.
- $c_{p+1} \ne \lambda$이면 $S_{p+1} = S_p$이고 $N_{p+1} = N_p$이다. $g_{p+1} = g_p (X - c_{p+1})$로 두면 $G_{p+1} = (X - \lambda)^{N_p} g_{p+1}$이고, 대입 준동형의 (2)에 의해 $g_{p+1}(\lambda) = g_p(\lambda)(\lambda - c_{p+1})$이며 두 인수가 $0$이 아니므로 $F$가 정역이라 $g_{p+1}(\lambda) \ne 0$이다.

$N = N_n$, $g = g_n$이라 하면 $f = (-1)^n G_n = (X - \lambda)^N \bigl((-1)^n g\bigr)$이므로 $(X - \lambda)^N \mid f$이다. $(X - \lambda)^{N+1} \mid f$라 하면 $f = (X - \lambda)^{N+1} q$이고 $(X - \lambda)^N\bigl((-1)^n g\bigr) = (X - \lambda)^N\bigl((X - \lambda)q\bigr)$이다. $(X - \lambda)^N \ne 0$(차수가 $N$인 모닉 다항식)이므로 소거법칙에 의해 $(-1)^n g = (X - \lambda)q$이고, $\lambda$를 대입하면 $(-1)^n g(\lambda) = 0$이 되어 $g(\lambda) = 0$이다($(-1)^n$은 가역원이다). 이것은 모순이다. 따라서 (i)에 의해 대수적 중복도는 $N$ 이상이고 $N + 1$ 이상이 아니므로, (Z1)에 의해 정확히 $N$이다.

(iv) $s \in \{0, 1, \dots, r\}$마다 $L_s$를 $c_k = \mu_j$인 $j \in \{1, \dots, s\}$가 있는 $k \in \{1, \dots, n\}$ 전체의 집합, $K_s$를 $c_k = \mu_s$인 $k$ 전체의 집합이라 하자. $L_0 = \emptyset$이고 $s \ge 1$이면 $L_s = L_{s-1} \cup K_s$이다. $k \in L_{s-1} \cap K_s$이면 어떤 $j < s$에서 $\mu_j = c_k = \mu_s$가 되어 서로 다르다는 가정과 어긋나므로 $L_{s-1} \cap K_s = \emptyset$이다. (iii)에 의해 $|K_s| = m_s$이므로, 서로소인 합집합의 원소의 개수의 (1)과 $s$에 대한 귀납법에 의해 $|L_s| = m_1 + \cdots + m_s$이다(정수의 합). 가정에 의해 $L_r = \{1, \dots, n\}$이고 그 원소의 개수는 $n$이므로 $m_1 + \cdots + m_r = n$이다.

$P_s = (X - \mu_1)^{m_1} \cdots (X - \mu_s)^{m_s}$로 두고 $s$에 대한 귀납법으로 $P_s \mid f$를 보인다. $P_0 = 1$은 $f$를 나눈다. $P_{s-1} \mid f$라 하자. (i)에 의해 $(X - \mu_s)^{m_s} \mid f$이다. 서로소 항목의 (5)에 의해 $j < s$인 각 $(X - \mu_j)^{m_j}$는 $(X - \mu_s)^{m_s}$와 서로소이고, 같은 항목의 (3)에 의해 $P_{s-1}$과 $(X - \mu_s)^{m_s}$는 서로소이며, 같은 항목의 (4)의 (ii)에 의해 $P_s = P_{s-1}(X - \mu_s)^{m_s}$는 $f$를 나눈다. $f = P_r q$라 하자. 서로소 항목의 (6)의 (iii)에 의해 $P_r$은 모닉이고, 다항식의 차수의 (5)와 $s$에 대한 귀납법에 의해 $\deg P_r = m_1 + \cdots + m_r = n$이다. 다항식의 차수의 (5)에 의해 $n = \deg f = n + \deg q$이므로 $\deg q = 0$이고 $q$는 $0$이 아닌 상수 다항식이다(그 (2)). 최고차계수를 비교하면(그 (5)) $(-1)^n = 1 \cdot q$이다.

(v) (5)에 의해 닮은 두 행렬의 특성다항식이 같으므로 대수적 중복도도 같다. $T$에 대해서는 (6)에 의해 $T$의 특성다항식이 $\det([T]_{\mathcal{B}} - XI_n)$과 같으므로 정의와 (i)–(iv)가 그대로 옮겨진다.

**(8)의 증명.** $B + XC$ 항목의 (7)을 $B = A$, $C = -I_n$에 쓰면 $\operatorname{ev}_{\mathbb{R}}(\det(A - XI_n))$은 실수 $x$에서의 값이 $\det(A + x(-I_n))$인 함수이고, [[characteristic-polynomial|특성다항식]]의 (1)에 의해 $A - xI_n = A + x(-I_n)$이므로 이것은 $p_A$이다. [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (1)의 (i)에 의해 $\det(A - XI_n) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이다. 같은 항목의 (3)의 (ii)에 의해 선형대수 2 의 대수적 중복도 $m$은 $(X - \lambda)^m \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$를 만족하고 그런 $l$은 모두 $m$ 이하이므로, $m$은 (7)의 가장 큰 원소이다. $T$에 대해서는 같은 항목의 (4)와 체 위의 기저에 관한 행렬과 닮음의 (10)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_{[T]_{\mathcal{B}}}) = \det([T]_{\mathcal{B}} - XI_n)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[복소 위삼각행렬의 특성다항식과 중복도]
$$
U = \begin{pmatrix} 2 & 1 & i \\ 0 & i & 5 \\ 0 & 0 & 2 \end{pmatrix} \in M_{3 \times 3}(\mathbb{C})
$$
는 위삼각행렬이므로 (4)에 의해 $\det(U - XI_3) = (-1)^3 (X - 2)(X - i)(X - 2)$이고 고윳값은 $2$와 $i$이다. (7)의 (iii)에 의해 $2$의 대수적 중복도는 $c_k = 2$인 $k$의 개수 $2$, $i$의 대수적 중복도는 $1$, 그 밖의 복소수의 대수적 중복도는 $0$이다. $\mu_1 = 2$, $\mu_2 = i$로 (7)의 (iv)를 쓰면 $2 + 1 = 3$이고 $\det(U - XI_3) = -(X - 2)^2 (X - i)$이다.
:::

:::counterexample[값만으로는 정해지지 않는 ℤ₂ 위의 특성다항식]
$2$는 소수이므로 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체이다. $O$를 $3 \times 3$ 영행렬, $A = \begin{pmatrix} [0] & [0] & [0] \\ [0] & [0] & [1] \\ [0] & [1] & [1] \end{pmatrix}$이라 하자. (4)에 의해 $\det(O - XI_3) = (-1)^3 X^3 = X^3$이다($\mathbb{Z}_2$에서 $-[1] = [1]$). $A - XI_3$의 첫째 열은 $-X$, $0$, $0$이므로 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (i)과 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해
$$
\begin{aligned}
&\det(A - XI_3) \\
&\quad = (-X)\bigl((-X)([1] - X) - [1]\bigr) \\
&\quad = X^3 + X^2 + X
\end{aligned}
$$
이다. 두 다항식은 $X^2$의 계수가 달라 서로 다르지만, $[0]$에서의 값은 둘 다 $[0]$이고 $[1]$에서의 값은 $[1]$과 $[1] + [1] + [1] = [1]$이다. 그래서 (5)의 증명처럼 "모든 점에서 값이 같다"로 두 특성다항식이 같다고 할 수는 없다. (5)와 (6)을 $\mathbb{R}$, $\mathbb{C}$로 좁힌 까닭이다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$ 위의 $A = \begin{pmatrix} [1] & [2] \\ [3] & [4] \end{pmatrix}$의 고윳값은 무엇인가?]
없다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 특성다항식은 $([1] - X)([4] - X) - [6] = X^2 - [5]X + [4] - [6] = X^2 + [3]$이다. $\mathbb{Z}_5$의 다섯 원소의 제곱은 $[0], [1], [4], [4], [1]$이고 어느 것에 $[3]$을 더해도 $[0]$이 아니므로 근이 없고, (3)에 의해 고윳값이 없다.
:::

:::check[$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \in M_{2 \times 2}(F)$에서 $0$의 대수적 중복도는 무엇인가?]
$2$이다. 위삼각행렬이므로 (4)에 의해 특성다항식은 $(-1)^2 (X - 0)(X - 0) = X^2$이고, (7)의 (iii)에 의해 $0$이 나오는 횟수는 $2$이다.
:::
