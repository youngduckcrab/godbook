---
title: 다항식으로 옮긴 특성다항식
title_en: The Characteristic Polynomial as a Formal Polynomial
aliases: [다항함수에 대응하는 다항식, 특성다항식에 대응하는 다항식, 다항함수를 대입하기, 특성다항식에 행렬 대입하기, polynomial corresponding to a polynomial function, characteristic polynomial as a polynomial, characteristic polynomial evaluated at a matrix]
kind: theorem
field: linear-algebra
msc: ["15A18", "15A54"]
level: undergrad
summary: 다항함수 u 에 대하여 ev_ℝ 로 u 에 가는 하나뿐인 형식적 다항식을 u 에 대응하는 다항식이라 하고, u 에 선형사상과 행렬을 대입한 것을 그 다항식을 대입한 것으로 정한다. 대응하는 다항식의 계수·차수·근·중복도·곱이 다항함수 쪽과 맞는다는 것, 특성다항식에 대응하는 다항식의 차수·최고차계수·상수항·근과 완전 인수분해, 기저와 닮음에 대한 성질을 증명해 p_A(A) 와 p_T(T) 의 뜻을 정한다.
requires: [function, inverse-function, mathematical-induction, real-number-arithmetic, vector-space, vector-space-basic-properties, real-function-space, linear-map, linear-maps-form-a-vector-space, basis, dimension, matrix, matrix-vector-product, matrix-product, invertible-matrix, matrix-in-bases, change-of-basis-and-similarity, eigenvalue-and-eigenvector, determinant, trace, power-of-a-real-number, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, multiplicity-of-a-root, characteristic-polynomial, eigenvalue-iff-root, characteristic-polynomial-2x2, characteristic-polynomial-of-triangular, algebraic-multiplicity, split-characteristic-polynomial, ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomials-and-polynomial-functions, power-of-linear-map, polynomial-of-linear-map, polynomial-of-map-and-matrices]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 1절 Cayley–Hamilton Theorem, Theorem 1.1 과 A wrong proof, pp.253–254; 9장 1절 연습문제 1.1, p.256; 4장 1절 1.7 Eigenvalues of a triangular matrix, pp.103–104; 1장 5절 5.2 Motivation: composition of linear transformations, p.19"
    checked: original
    note: "출처 9장 1절(p.253)은 특성다항식을 det(A − λI) = p(λ) = Σ_{k=0}^n c_k λ^k 로 적고, 행렬 A 를 λ 자리에 넣은 것을 p(A) := Σ_{k=0}^n c_k A^k = c_0 I + c_1 A + … + c_n A^n 로 정한다. 연습문제 1.1(p.256)도 같은 식으로 p(A) 를 정한다. 출처는 같은 글자 p 를 p(λ) 처럼 수 λ 에서의 값에도, p(A) 처럼 행렬을 넣은 것에도 쓴다(p.253). 이 항목은 강의 '선형대수 2'의 특성다항식 p_A 를 실수에서 실수로의 함수로 두고, 다항식환과 체 강의의 환 동형사상 ev_ℝ 의 역함수로 대응하는 형식적 다항식을 정해 대입한다. 계수 c_k 가 p_A 의 t^k 의 계수와 같다는 것((3)의 (i))이 출처의 p(A) 와 이 항목의 p_A(A) 가 같은 행렬이라는 것의 근거이다. (5)의 (iv)의 p_A(A) = Σ_{k=0}^n c_k A^k 는 출처가 p(A) 를 정하는 식과 같다. (1)–(5)의 증명은 이 사이트가 썼다. 예시 '삼각행렬의 특성다항식에 대응하는 다항식'의 첫 계산은 출처 4장 1.7(pp.103–104)이 삼각행렬의 특성다항식을 대각성분에서 λ 를 뺀 것들의 곱으로 적는 것과 같은 발상이다. 반례 '행렬을 대입한 것이 성분마다 함수를 적용한 것과 다른 예'는 출처 1장 5.2(p.19)가 행렬의 곱을 성분마다 곱하는 것과 구별하며 'Why don’t we just multiply matrices entrywise?' 라고 묻는 것과 같은 대상(행렬의 곱과 성분마다의 곱)을 다룬다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices, src/jc/jc4.tex:338–342; II.2 Diagonalizability 의 연습문제 exer:DiagTheseB, src/jc/jc2.tex:1844–2009"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처(jc4.tex:338–342)는 고윳값을 구하려고 |T − xI| = 0 을 풀며 'this determinant gives a polynomial in x, the characteristic polynomial, whose roots are the eigenvalues' 라고 적는다. 이 항목의 (3)의 (ii)의 앞부분은 그 문장의 실수판을 대응하는 다항식으로 옮긴 것이다. 반례 '행렬을 대입한 것이 성분마다 함수를 적용한 것과 다른 예'의 A 는 II.2 의 연습문제 exer:DiagTheseB(jc2.tex:1844–2009)가 대각화하게 하는 행렬과 같다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
다항식환 $\mathbb{R}[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 상수항은 [[degree-of-a-polynomial|다항식의 차수]]의 것이다. 실수 $c$에 대하여 $f(c)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 대입한 값과 근이고, $\mathbb{R}[X]$의 원소의 열의 곱과 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이며, $\operatorname{ev}_{\mathbb{R}}$과 $\operatorname{Pol}_{\mathbb{R}}$은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 것이다. 다항함수, $t^k$, $t - c$, 영함수 $o$, $\mathcal{P}_N$은 [[polynomial-function|다항함수]]의 것이고, 함수의 곱, 열의 곱, 거듭제곱은 [[product-of-polynomial-functions|다항함수의 곱]], $t^k$의 계수, 차수, 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], 중복도는 [[multiplicity-of-a-root|근의 중복도]]의 것이다. 특성다항식 $p_A$, $p_T$는 [[characteristic-polynomial|특성다항식]]과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]], 대수적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 것이다. 거듭제곱 $T^k$, $A^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다.

**대응하는 다항식.** 다항식과 다항함수의 (1)의 (iii)에 의해 모든 다항함수 $u$에 대하여 $\operatorname{ev}_{\mathbb{R}}(f) = u$인 $f \in \mathbb{R}[X]$가 정확히 하나 있다. 곧 $\operatorname{ev}_{\mathbb{R}} : \mathbb{R}[X] \to \operatorname{Pol}_{\mathbb{R}}$는 전단사이고, 그 [[inverse-function|역함수]] $\operatorname{ev}_{\mathbb{R}}^{-1} : \operatorname{Pol}_{\mathbb{R}} \to \mathbb{R}[X]$가 있다. 다항함수 $u$에 대하여 $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$, 곧 $\operatorname{ev}_{\mathbb{R}}(f) = u$인 하나뿐인 $f$를 $u$에 **대응하는 다항식**(the polynomial corresponding to $u$)이라 한다.

**다항함수를 대입한 것.** $V$가 [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])이며, $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. 다항함수 $u$에 대하여
$$
\begin{aligned}
u(T) &= \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)(T), \\
u(A) &= \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)(A)
\end{aligned}
$$
로 정하고 $u$에 $T$, $A$를 **대입한 것**이라 한다. 오른쪽은 다항식 $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$에 $T$, $A$를 대입한 것이다. $u$의 정의역은 $\mathbb{R}$이므로 $u(T)$, $u(A)$는 $u$의 함숫값이 아니고, $V = \mathbb{R}$일 때의 합성 $u \circ T$와도 다른 대상이다. 실수 $c$에서의 값 $u(c)$는 지금까지의 뜻 그대로이다. 이 정의로 $p_A(A)$와, $\dim V \ge 1$일 때의 $p_T(T)$가 정해진다.

다음이 성립한다. 아래에서 $u$, $v$는 다항함수이고, $\alpha$, $c$는 실수, $k$는 $0$ 이상인 정수, $f \in \mathbb{R}[X]$이다.

1. (대응하는 다항식)
   - (i) $\operatorname{ev}_{\mathbb{R}}(\operatorname{ev}_{\mathbb{R}}^{-1}(u)) = u$이고 $\operatorname{ev}_{\mathbb{R}}^{-1}(\operatorname{ev}_{\mathbb{R}}(f)) = f$이다. $\operatorname{coef}_k(\operatorname{ev}_{\mathbb{R}}^{-1}(u))$는 $u$의 $t^k$의 계수이다. $N$이 $0$ 이상인 정수이고 $u = a_0 t^0 + \cdots + a_N t^N$이면 $\operatorname{ev}_{\mathbb{R}}^{-1}(u) = \sum_{k=0}^{N} a_k X^k$이다. $\operatorname{ev}_{\mathbb{R}}^{-1}(u) = 0$인 것은 정확히 $u = o$일 때이고, $u \ne o$이면 $\deg \operatorname{ev}_{\mathbb{R}}^{-1}(u) = \deg u$이며 두 최고차계수가 같다. $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$의 상수항은 $u(0)$이다.
   - (ii) $\operatorname{ev}_{\mathbb{R}}^{-1}(u + v) = \operatorname{ev}_{\mathbb{R}}^{-1}(u) + \operatorname{ev}_{\mathbb{R}}^{-1}(v)$, $\operatorname{ev}_{\mathbb{R}}^{-1}(\alpha u) = \alpha\, \operatorname{ev}_{\mathbb{R}}^{-1}(u)$, $\operatorname{ev}_{\mathbb{R}}^{-1}(uv) = \operatorname{ev}_{\mathbb{R}}^{-1}(u)\, \operatorname{ev}_{\mathbb{R}}^{-1}(v)$이다. 또 $\operatorname{ev}_{\mathbb{R}}^{-1}(c\,t^0) = c$, $\operatorname{ev}_{\mathbb{R}}^{-1}(t^k) = X^k$, $\operatorname{ev}_{\mathbb{R}}^{-1}(t - c) = X - c$이다.
   - (iii) (열의 곱) $p \ge 0$이 정수이고 $u_1, \dots, u_p$가 다항함수의 열이면, 다항함수의 곱의 열의 곱 $u_1 \cdots u_p$와 거듭제곱 $u^k$는 환 $\operatorname{Pol}_{\mathbb{R}}$에서의 열의 곱과 거듭제곱과 같고 다항함수이다. 또
     $$
     \begin{aligned}
     &\operatorname{ev}_{\mathbb{R}}^{-1}(u_1 \cdots u_p) \\
     &\quad = \operatorname{ev}_{\mathbb{R}}^{-1}(u_1) \cdots \\
     &\qquad \operatorname{ev}_{\mathbb{R}}^{-1}(u_p), \\
     &\operatorname{ev}_{\mathbb{R}}^{-1}(u^k) = \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)^k
     \end{aligned}
     $$
     이다. 특히 실수의 열 $\mu_1, \dots, \mu_r$, $0$ 이상인 정수의 열 $m_1, \dots, m_r$, 실수 $a$에 대하여 $a(t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$에 대응하는 다항식은 $a(X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이다(두 곱은 $j$번째 항이 각각 $(t - \mu_j)^{m_j}$, $(X - \mu_j)^{m_j}$인 열의 곱이다).
   - (iv) (값, 근, 중복도) $u(c) = \operatorname{ev}_{\mathbb{R}}^{-1}(u)(c)$이다. 따라서 $c$가 $u$의 근인 것은 정확히 $c$가 $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$의 근일 때이다. $u \ne o$이고 $u$에서 $c$의 중복도가 $m$이면 $\mathbb{R}[X]$에서 $(X - c)^m \mid \operatorname{ev}_{\mathbb{R}}^{-1}(u)$이고, $0$ 이상인 정수 $l$에 대하여 $(X - c)^l \mid \operatorname{ev}_{\mathbb{R}}^{-1}(u)$이면 $l \le m$이다.
2. (같은 인수 모으기) $p \ge 1$이 정수이고 $c_1, \dots, c_p$가 실수의 열이면, 정수 $r \ge 1$, 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$, 자연수의 열 $m_1, \dots, m_r$이 있어 $\mathbb{R}[X]$에서 $(X - c_1) \cdots (X - c_p) = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이다.
3. (행렬의 특성다항식) $n$이 자연수이고 $A$가 $n \times n$ 행렬이며, $0 \le k \le n$에서 $c_k$가 $p_A$의 $t^k$의 계수라 하자.
   - (i) $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \sum_{k=0}^{n} c_k X^k$이다. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$는 영다항식이 아니고, 차수는 $n$, 최고차계수는 $(-1)^n$, 상수항은 $\det A$이다.
   - (ii) 실수 $\lambda$가 $A$의 [[eigenvalue-and-eigenvector|고윳값]]인 것은 정확히 $\lambda$가 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$의 근일 때이다. $A$에서 $\lambda$의 대수적 중복도가 $m$이면 $(X - \lambda)^m \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이고, $0$ 이상인 정수 $l$에 대하여 $(X - \lambda)^l \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이면 $l \le m$이다.
   - (iii) $B$가 $n \times n$ 행렬이고 $A$와 $B$가 [[change-of-basis-and-similarity|닮았으면]] $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_B)$이다. $n = 1$이면 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = a_{1,1} - X$이고, $n = 2$이면 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det A - (\operatorname{tr} A)X + X^2$이다([[trace|대각합]]).
   - (iv) (완전 인수분해) 정수 $r \ge 1$, 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$, 자연수의 열 $m_1, \dots, m_r$에 대하여, $r$, $\mu$, $m$이 $p_A$의 완전 인수분해인 것은 정확히 $\mathbb{R}[X]$에서
     $$
     \begin{aligned}
     &\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) \\
     &\quad = (-1)^n (X - \mu_1)^{m_1} \\
     &\qquad \cdots (X - \mu_r)^{m_r}
     \end{aligned}
     $$
     일 때이다.
4. (선형사상의 특성다항식) $V$가 유한차원이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$라 하자. $V$의 모든 [[basis|기저]] $\mathcal{B}$에서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_{[T]_{\mathcal{B}}})$이다([[matrix-in-bases|기저에 관한 선형사상의 행렬]]). $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$는 영다항식이 아니고, 차수는 $n$, 최고차계수는 $(-1)^n$, 상수항은 $\det T$이다. (3)의 (ii)와 (iv)는 $A$를 $T$로 바꾸어도 성립한다. 또 $n \times n$ 행렬 $A$에 대하여 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T_A}) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$이다($T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)).
5. (다항함수를 대입한 것) $V$, $T$, $n$, $A$는 위의 정의의 것이다.
   - (i) $u(T) \in L(V, V)$이고 $u(A)$는 $n \times n$ 행렬이다. $(\operatorname{ev}_{\mathbb{R}}(f))(T) = f(T)$이고 $(\operatorname{ev}_{\mathbb{R}}(f))(A) = f(A)$이다. $N$이 $0$ 이상인 정수이고 $u = a_0 t^0 + \cdots + a_N t^N$이면 $u(T) = \sum_{k=0}^{N} a_k T^k$이고 $u(A) = \sum_{k=0}^{N} a_k A^k$이다.
   - (ii) $(u + v)(T) = u(T) + v(T)$, $(\alpha u)(T) = \alpha\, u(T)$, $(uv)(T) = u(T) \circ v(T) = v(T) \circ u(T)$이고, $(c\,t^0)(T) = c\, i_V$, $(t^k)(T) = T^k$, $(t - c)(T) = T - c\, i_V$, $\bigl((t - c)^k\bigr)(T) = (T - c\, i_V)^k$이다. 행렬에서도 합성을 [[matrix-product|행렬의 곱]]으로, $i_V$를 $I_n$으로 바꾼 같은 등식이 성립한다.
   - (iii) $V$가 유한차원이고 $\dim V = n$이며 $\mathcal{B}$가 $V$의 기저이면 $[u(T)]_{\mathcal{B}} = u([T]_{\mathcal{B}})$이다. $u(T_A) = T_{u(A)}$이다. $Q$가 [[invertible-matrix|가역]] $n \times n$ 행렬이면 $u(Q^{-1}AQ) = Q^{-1}u(A)Q$이다.
   - (iv) (3)의 $c_k$에 대하여 $p_A(A) = \sum_{k=0}^{n} c_k A^k$이다. $V$가 유한차원이고 $\dim V = n \ge 1$이며 $c_k$가 $p_T$의 $t^k$의 계수이면 $p_T(T) = \sum_{k=0}^{n} c_k T^k$이고, $V$의 모든 기저 $\mathcal{B}$에서 $[p_T(T)]_{\mathcal{B}} = p_{[T]_{\mathcal{B}}}([T]_{\mathcal{B}})$이다.
   - (v) $V = \{0_V\}$이면 모든 다항함수 $u$에서 $u(T) = o = i_V$이다. 이때 $p_T$는 정의되지 않으므로 $p_T(T)$도 정의되지 않는다.
:::

:::english
The polynomial ring $\mathbb{R}[X]$, the coefficients $\operatorname{coef}_k$, the constant polynomials $\kappa(c)$ with the reading convention, the indeterminate $X$ and divisibility $g \mid f$ are those of the entry on polynomial rings; degree $\deg$, leading coefficient and constant term are those of the entry on the degree of a polynomial. For a real number $c$, $f(c)$ and roots are the value and roots of the entry on the evaluation homomorphism; products of sequences and powers of elements of $\mathbb{R}[X]$ are those of the entry on finite products in a commutative ring; and $\operatorname{ev}_{\mathbb{R}}$ and $\operatorname{Pol}_{\mathbb{R}}$ are those of (1) of the entry on polynomials and polynomial functions. Polynomial functions, $t^k$, $t - c$, the zero function $o$ and $\mathcal{P}_N$ are those of the entry on polynomial functions; products of functions, products of sequences and powers are those of the entry on products of polynomial functions; the coefficient of $t^k$, degree and leading coefficient are those of the entry on coefficients and degree of a polynomial function; and multiplicity is that of the entry on the multiplicity of a root. The characteristic polynomials $p_A$, $p_T$ are those of the entries on the characteristic polynomial and on eigenvalues and roots of the characteristic polynomial; splitting and complete factorizations are those of the entry on split characteristic polynomials; algebraic multiplicity is that of the entry on algebraic and geometric multiplicity. The powers $T^k$, $A^k$ are those of the entry on powers of linear maps and matrices, and $f(T)$, $f(A)$ for $f \in \mathbb{R}[X]$ are those of the entry on polynomials of linear maps and matrices.

**The corresponding polynomial.** By (iii) of (1) of the entry on polynomials and polynomial functions, for every polynomial function $u$ there is exactly one $f \in \mathbb{R}[X]$ with $\operatorname{ev}_{\mathbb{R}}(f) = u$. That is, $\operatorname{ev}_{\mathbb{R}} : \mathbb{R}[X] \to \operatorname{Pol}_{\mathbb{R}}$ is bijective, and it has an inverse function $\operatorname{ev}_{\mathbb{R}}^{-1} : \operatorname{Pol}_{\mathbb{R}} \to \mathbb{R}[X]$. For a polynomial function $u$, the element $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$, that is, the unique $f$ with $\operatorname{ev}_{\mathbb{R}}(f) = u$, is called the **polynomial corresponding to $u$**.

**Substituting into a polynomial function.** Let $V$ be a vector space and $T \in L(V, V)$, and let $n$ be a natural number and $A$ an $n \times n$ matrix. For a polynomial function $u$ we define
$$
\begin{aligned}
u(T) &= \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)(T), \\
u(A) &= \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)(A)
\end{aligned}
$$
and call them $u$ **evaluated at** $T$ and $A$. The right-hand sides are the polynomial $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$ evaluated at $T$ and $A$. Since the domain of $u$ is $\mathbb{R}$, $u(T)$ and $u(A)$ are not values of the function $u$, and $u(T)$ also differs from the composition $u \circ T$ when $V = \mathbb{R}$. The value $u(c)$ at a real number $c$ keeps its meaning. This defines $p_A(A)$, and $p_T(T)$ when $\dim V \ge 1$.

The following hold, where $u$, $v$ are polynomial functions, $\alpha$, $c$ are real numbers, $k$ is an integer $\ge 0$ and $f \in \mathbb{R}[X]$.

1. (The corresponding polynomial)
   - (i) $\operatorname{ev}_{\mathbb{R}}(\operatorname{ev}_{\mathbb{R}}^{-1}(u)) = u$ and $\operatorname{ev}_{\mathbb{R}}^{-1}(\operatorname{ev}_{\mathbb{R}}(f)) = f$. $\operatorname{coef}_k(\operatorname{ev}_{\mathbb{R}}^{-1}(u))$ is the coefficient of $t^k$ in $u$. If $N$ is an integer $\ge 0$ and $u = a_0 t^0 + \cdots + a_N t^N$, then $\operatorname{ev}_{\mathbb{R}}^{-1}(u) = \sum_{k=0}^{N} a_k X^k$. $\operatorname{ev}_{\mathbb{R}}^{-1}(u) = 0$ exactly when $u = o$; if $u \ne o$, then $\deg \operatorname{ev}_{\mathbb{R}}^{-1}(u) = \deg u$ and the two leading coefficients are equal. The constant term of $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$ is $u(0)$.
   - (ii) $\operatorname{ev}_{\mathbb{R}}^{-1}(u + v) = \operatorname{ev}_{\mathbb{R}}^{-1}(u) + \operatorname{ev}_{\mathbb{R}}^{-1}(v)$, $\operatorname{ev}_{\mathbb{R}}^{-1}(\alpha u) = \alpha\, \operatorname{ev}_{\mathbb{R}}^{-1}(u)$ and $\operatorname{ev}_{\mathbb{R}}^{-1}(uv) = \operatorname{ev}_{\mathbb{R}}^{-1}(u)\, \operatorname{ev}_{\mathbb{R}}^{-1}(v)$. Moreover $\operatorname{ev}_{\mathbb{R}}^{-1}(c\,t^0) = c$, $\operatorname{ev}_{\mathbb{R}}^{-1}(t^k) = X^k$ and $\operatorname{ev}_{\mathbb{R}}^{-1}(t - c) = X - c$.
   - (iii) (Products of sequences) If $p \ge 0$ is an integer and $u_1, \dots, u_p$ is a sequence of polynomial functions, then the product $u_1 \cdots u_p$ and the power $u^k$ of the entry on products of polynomial functions equal the product of the sequence and the power in the ring $\operatorname{Pol}_{\mathbb{R}}$, and they are polynomial functions. Moreover
     $$
     \begin{aligned}
     &\operatorname{ev}_{\mathbb{R}}^{-1}(u_1 \cdots u_p) \\
     &\quad = \operatorname{ev}_{\mathbb{R}}^{-1}(u_1) \cdots \\
     &\qquad \operatorname{ev}_{\mathbb{R}}^{-1}(u_p), \\
     &\operatorname{ev}_{\mathbb{R}}^{-1}(u^k) = \bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(u)\bigr)^k.
     \end{aligned}
     $$
     In particular, for a sequence of real numbers $\mu_1, \dots, \mu_r$, a sequence of integers $m_1, \dots, m_r \ge 0$ and a real number $a$, the polynomial corresponding to $a(t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$ is $a(X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$ (the two products are the products of the sequences whose $j$th terms are $(t - \mu_j)^{m_j}$ and $(X - \mu_j)^{m_j}$).
   - (iv) (Values, roots, multiplicities) $u(c) = \operatorname{ev}_{\mathbb{R}}^{-1}(u)(c)$. Hence $c$ is a root of $u$ exactly when $c$ is a root of $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$. If $u \ne o$ and the multiplicity of $c$ in $u$ is $m$, then $(X - c)^m \mid \operatorname{ev}_{\mathbb{R}}^{-1}(u)$ in $\mathbb{R}[X]$, and for an integer $l \ge 0$, $(X - c)^l \mid \operatorname{ev}_{\mathbb{R}}^{-1}(u)$ implies $l \le m$.
2. (Collecting equal factors) If $p \ge 1$ is an integer and $c_1, \dots, c_p$ is a sequence of real numbers, then there are an integer $r \ge 1$, a sequence of distinct real numbers $\mu_1, \dots, \mu_r$ and a sequence of natural numbers $m_1, \dots, m_r$ such that $(X - c_1) \cdots (X - c_p) = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$ in $\mathbb{R}[X]$.
3. (The characteristic polynomial of a matrix) Let $n$ be a natural number, $A$ an $n \times n$ matrix, and for $0 \le k \le n$ let $c_k$ be the coefficient of $t^k$ in $p_A$.
   - (i) $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \sum_{k=0}^{n} c_k X^k$. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ is not the zero polynomial, its degree is $n$, its leading coefficient is $(-1)^n$, and its constant term is $\det A$.
   - (ii) A real number $\lambda$ is an eigenvalue of $A$ exactly when $\lambda$ is a root of $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$. If the algebraic multiplicity of $\lambda$ in $A$ is $m$, then $(X - \lambda)^m \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$, and for an integer $l \ge 0$, $(X - \lambda)^l \mid \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$ implies $l \le m$.
   - (iii) If $B$ is an $n \times n$ matrix similar to $A$, then $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_B)$. If $n = 1$, then $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = a_{1,1} - X$, and if $n = 2$, then $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det A - (\operatorname{tr} A)X + X^2$.
   - (iv) (Complete factorizations) For an integer $r \ge 1$, a sequence of distinct real numbers $\mu_1, \dots, \mu_r$ and a sequence of natural numbers $m_1, \dots, m_r$, the data $r$, $\mu$, $m$ form a complete factorization of $p_A$ exactly when
     $$
     \begin{aligned}
     &\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) \\
     &\quad = (-1)^n (X - \mu_1)^{m_1} \\
     &\qquad \cdots (X - \mu_r)^{m_r}
     \end{aligned}
     $$
     in $\mathbb{R}[X]$.
4. (The characteristic polynomial of a linear map) Let $V$ be finite-dimensional with $\dim V = n \ge 1$ and $T \in L(V, V)$. For every basis $\mathcal{B}$ of $V$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_{[T]_{\mathcal{B}}})$. $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$ is not the zero polynomial, its degree is $n$, its leading coefficient is $(-1)^n$, and its constant term is $\det T$. (ii) and (iv) of (3) hold with $A$ replaced by $T$. Moreover, for an $n \times n$ matrix $A$, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T_A}) = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$.
5. (Substituting into a polynomial function) $V$, $T$, $n$, $A$ are as in the definition above.
   - (i) $u(T) \in L(V, V)$ and $u(A)$ is an $n \times n$ matrix. $(\operatorname{ev}_{\mathbb{R}}(f))(T) = f(T)$ and $(\operatorname{ev}_{\mathbb{R}}(f))(A) = f(A)$. If $N$ is an integer $\ge 0$ and $u = a_0 t^0 + \cdots + a_N t^N$, then $u(T) = \sum_{k=0}^{N} a_k T^k$ and $u(A) = \sum_{k=0}^{N} a_k A^k$.
   - (ii) $(u + v)(T) = u(T) + v(T)$, $(\alpha u)(T) = \alpha\, u(T)$, $(uv)(T) = u(T) \circ v(T) = v(T) \circ u(T)$, and $(c\,t^0)(T) = c\, i_V$, $(t^k)(T) = T^k$, $(t - c)(T) = T - c\, i_V$, $\bigl((t - c)^k\bigr)(T) = (T - c\, i_V)^k$. For matrices the same equalities hold with composition replaced by the matrix product and $i_V$ by $I_n$.
   - (iii) If $V$ is finite-dimensional with $\dim V = n$ and $\mathcal{B}$ is a basis of $V$, then $[u(T)]_{\mathcal{B}} = u([T]_{\mathcal{B}})$. $u(T_A) = T_{u(A)}$. If $Q$ is an invertible $n \times n$ matrix, then $u(Q^{-1}AQ) = Q^{-1}u(A)Q$.
   - (iv) With the $c_k$ of (3), $p_A(A) = \sum_{k=0}^{n} c_k A^k$. If $V$ is finite-dimensional with $\dim V = n \ge 1$ and $c_k$ is the coefficient of $t^k$ in $p_T$, then $p_T(T) = \sum_{k=0}^{n} c_k T^k$, and $[p_T(T)]_{\mathcal{B}} = p_{[T]_{\mathcal{B}}}([T]_{\mathcal{B}})$ for every basis $\mathcal{B}$ of $V$.
   - (v) If $V = \{0_V\}$, then $u(T) = o = i_V$ for every polynomial function $u$. In this case $p_T$ is not defined, so neither is $p_T(T)$.
:::

## 직관

강의 "선형대수 2"의 특성다항식 $p_A$는 실수 $x$를 넣으면 실수 $\det(A - xI_n)$이 나오는 함수입니다. 함수에는 실수만 넣을 수 있으므로 $p_A$의 $x$ 자리에 행렬 $A$를 넣을 수는 없습니다. 한편 앞 단원은 형식적 다항식, 곧 계수의 열에 선형사상과 행렬을 대입하는 방법을 마련했습니다. 이 항목은 그 둘을 잇는 다리입니다. 다항식과 다항함수 강의의 $\operatorname{ev}_{\mathbb{R}}$은 다항식 $f$를 "실수를 넣어 값을 구하는 함수"로 보내는 일대일 대응이므로, 거꾸로 가면 다항함수마다 짝이 되는 다항식이 하나 있습니다. 행렬은 그 다항식에 대입합니다.

비유하면 다항함수는 요리의 맛이고, 대응하는 다항식은 요리법입니다. 맛은 재료로 실수만 받지만 요리법은 다른 재료(행렬)에도 그대로 따라 할 수 있습니다. 실수 계수의 다항식은 맛이 같으면 요리법도 같으므로((1)의 (i), 계수가 같다), 맛에서 요리법을 되찾는 것이 뜻이 정해집니다. 두 다항함수가 함수로서 같으면 대응하는 다항식도 같고, 대입한 행렬도 같습니다.

(1)은 이 대응이 덧셈, 곱, 근, 중복도를 그대로 옮긴다는 것이고, 그래서 선형대수 2 강의가 다항함수 $p_A$에 대해 증명한 것(차수 $n$, 최고차계수 $(-1)^n$, 상수항 $\det A$, 고윳값이 근이라는 것, 완전 인수분해)이 (3)과 (4)처럼 대응하는 다항식에 대한 말로 바뀝니다. $p_A(A)$는 결국 $p_A$의 계수 $c_k$로 만든 $c_0 I_n + c_1 A + \cdots + c_n A^n$입니다((5)의 (iv)). 영벡터 하나뿐인 공간에서는 특성다항식이 정의되지 않지만, 어떤 다항함수를 대입해도 영사상이 나옵니다((5)의 (v)).

## 증명

:::idea
$\operatorname{ev}_{\mathbb{R}}$이 환 동형사상이므로 그 역함수도 합과 곱을 보존한다. 다항함수 쪽의 등식을 $\operatorname{ev}_{\mathbb{R}}^{-1}$로 옮기거나, 다항식 쪽의 등식에 $\operatorname{ev}_{\mathbb{R}}$을 걸고 "$\operatorname{ev}_{\mathbb{R}}$으로 같은 함수에 가는 다항식은 하나뿐"을 쓰면 된다. 대입에 관한 진술은 앞 단원의 진술을 $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$에 쓴 것이다.
:::

:::hint
$\operatorname{ev}_{\mathbb{R}}^{-1}(uv) = \operatorname{ev}_{\mathbb{R}}^{-1}(u)\,\operatorname{ev}_{\mathbb{R}}^{-1}(v)$를 보이려면 오른쪽에 $\operatorname{ev}_{\mathbb{R}}$을 걸어 $uv$가 되는지 본다.
:::

:::hint
열의 곱에서는 환 $\operatorname{Pol}_{\mathbb{R}}$의 곱셈이 함수의 곱이라는 것과, 두 곱이 모두 "빈 곱은 $t^0$, 길이 $p + 1$이면 처음 $p$개의 곱에 마지막 항을 곱한 것"이라는 것을 써서 $p$에 대한 귀납법으로 맞춘다.
:::

:::proof
**쓰는 사실.** "다항식과 다항함수의 (1)"은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)이다. 그 (ii)에 의해 $\operatorname{Pol}_{\mathbb{R}}$의 덧셈과 곱셈은 [[real-function-space|실숫값 함수의 공간]]의 덧셈과 [[product-of-polynomial-functions|다항함수의 곱]]의 함수의 곱이고, 단위원은 $t^0$이다. 따라서 $\operatorname{Pol}_{\mathbb{R}}$에서 $u$의 덧셈의 역원과 $u - v$는 벡터공간 $\mathbb{R}^{\mathbb{R}}$의 $-u$, $u - v$와 같다(덧셈의 역원은 하나뿐이다. [[vector-space-basic-properties|벡터공간의 기본 성질]]). "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n)이다. $\operatorname{ev}_{\mathbb{R}}$을 줄여 $\operatorname{ev}$로 쓴다. 다항식과 다항함수의 (1)의 (iii)에 의해 다음이 성립한다. 이것을 (가)라 부른다.

> (가) $f, g \in \mathbb{R}[X]$이고 $\operatorname{ev}(f) = \operatorname{ev}(g)$이면 $f = g$이다. 다항함수 $w$와 $f \in \mathbb{R}[X]$에 대하여 $\operatorname{ev}(f) = w$이면 $f = \operatorname{ev}^{-1}(w)$이다.

**1의 증명.** (i) [[inverse-function|역관계와 역함수]]에 의해 $\operatorname{ev}(\operatorname{ev}^{-1}(u)) = u$이고 $\operatorname{ev}^{-1}(\operatorname{ev}(f)) = f$이다. $g = \operatorname{ev}^{-1}(u)$라 하면 $\operatorname{ev}(g) = u$이므로 다항식과 다항함수의 (1)의 (iv)에 의해 $u$의 $t^k$의 계수는 $\operatorname{coef}_k(g)$이고, $g = 0$인 것은 정확히 $u = o$일 때이며, $u \ne o$이면 차수와 최고차계수가 같다. $u = a_0 t^0 + \cdots + a_N t^N$이면 다항식과 다항함수의 (1)의 (i)에 의해 $\operatorname{ev}\bigl(\sum_{k=0}^{N} a_k X^k\bigr) = u$이므로 (가)에 의해 $\sum_{k=0}^{N} a_k X^k = \operatorname{ev}^{-1}(u)$이다. 상수항은 $\operatorname{coef}_0(g)$, 곧 $u$의 $t^0$의 계수이고, 이것은 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)의 (iii)에 의해 $u(0)$이다.

(ii) 다항식과 다항함수의 (1)의 (iii)에 의해 $\operatorname{ev}$는 환 준동형이므로
$$
\begin{aligned}
&\operatorname{ev}\bigl(\operatorname{ev}^{-1}(u) + \operatorname{ev}^{-1}(v)\bigr) = u + v, \\
&\operatorname{ev}\bigl(\operatorname{ev}^{-1}(u)\,\operatorname{ev}^{-1}(v)\bigr) = uv
\end{aligned}
$$
이고, (가)에 의해 합과 곱의 등식이 나온다. 다항식과 다항함수의 (1)의 (i)에 의해 $\operatorname{ev}(c) = c\,t^0$이고 $\operatorname{ev}(X^k) = t^k$이므로 (가)에 의해 $\operatorname{ev}^{-1}(c\,t^0) = c$, $\operatorname{ev}^{-1}(t^k) = X^k$이다. 읽는 약속에 의해 $\alpha f$는 $\kappa(\alpha) f$이므로 $\operatorname{ev}(\alpha f) = (\alpha\,t^0)\operatorname{ev}(f)$이고, 다항함수의 곱의 (1)의 $(\alpha f)g = \alpha(fg)$와 $t^0 f = f$에 의해 이것은 $\alpha\,\operatorname{ev}(f)$이다. 이것을 $f = \operatorname{ev}^{-1}(u)$에 쓰면 $\operatorname{ev}(\alpha\,\operatorname{ev}^{-1}(u)) = \alpha u$이고 (가)에 의해 $\operatorname{ev}^{-1}(\alpha u) = \alpha\,\operatorname{ev}^{-1}(u)$이다. 끝으로 $\operatorname{ev}$는 덧셈군 사이의 준동형이므로 뺄셈을 보존하고, $\operatorname{ev}(X - c) = \operatorname{ev}(X) - \operatorname{ev}(c) = t^1 - c\,t^0$이다. [[polynomial-function|다항함수]]의 정의에 의해 이것이 $t - c$이므로 (가)에 의해 $\operatorname{ev}^{-1}(t - c) = X - c$이다.

(iii) 먼저 함수의 곱과 환 $\operatorname{Pol}_{\mathbb{R}}$에서의 곱이 같다는 것을 길이 $p$에 대한 [[mathematical-induction|귀납법]]으로 보인다. 주장은 "길이 $p$인 모든 다항함수의 열에서 두 곱이 같고 그것이 다항함수이다"이다. $p = 0$이면 다항함수의 곱의 정의에 의해 함수의 곱은 $t^0$이고, 곱의 정의에 의해 환의 빈 곱은 단위원 $t^0$이며, $t^0$은 다항함수이다. 길이 $p$에서 주장이 성립하고 $u_1, \dots, u_{p+1}$이 다항함수의 열이면, 다항함수의 곱의 (2)와 곱의 (2)에 의해 두 곱은 각각 처음 $p$개의 두 곱에 $u_{p+1}$을 곱한 것이다. 처음 $p$개의 두 곱은 귀납 가정에 의해 같은 다항함수이고 $\operatorname{Pol}_{\mathbb{R}}$의 곱셈은 함수의 곱이므로 두 곱은 같고, 다항식과 다항함수의 (1)의 (ii)에 의해 다항함수이다. 거듭제곱 $u^k$는 두 쪽에서 모두 모든 항이 $u$인 길이 $k$인 열의 곱이므로 같다.

다항식과 다항함수의 (1)의 (iii)에 의해 $\operatorname{ev}$는 $\operatorname{ev}(1) = t^0$인 환 준동형이므로, 곱의 (9)에 의해
$$
\begin{aligned}
&\operatorname{ev}\bigl(\operatorname{ev}^{-1}(u_1) \cdots \operatorname{ev}^{-1}(u_p)\bigr) \\
&\quad = \operatorname{ev}(\operatorname{ev}^{-1}(u_1)) \cdots \operatorname{ev}(\operatorname{ev}^{-1}(u_p)) \\
&\quad = u_1 \cdots u_p
\end{aligned}
$$
이다. 가운데와 오른쪽은 $\operatorname{Pol}_{\mathbb{R}}$에서의 곱이고, 방금 보인 것에 의해 함수의 곱과 같다. (가)에 의해 첫째 등식이 나온다. 같은 곱의 (9)의 $\operatorname{ev}(g^k) = \operatorname{ev}(g)^k$를 $g = \operatorname{ev}^{-1}(u)$에 쓰면 $\operatorname{ev}\bigl((\operatorname{ev}^{-1}(u))^k\bigr) = u^k$이므로 둘째 등식이 나온다. 끝의 꼴은 (ii)와 이 두 등식에 의해 $j$번째 항이 $(t - \mu_j)^{m_j}$인 열의 각 항이 $(X - \mu_j)^{m_j}$로 가므로 성립한다. 곧 $\operatorname{ev}^{-1}((t - \mu_j)^{m_j}) = (\operatorname{ev}^{-1}(t - \mu_j))^{m_j} = (X - \mu_j)^{m_j}$이고, 두 열은 모든 자리에서 항이 같으므로 같은 열이다. 앞의 상수 $a$는 (ii)의 스칼라배로 옮긴다.

(iv) $\operatorname{ev}$의 정의에 의해 $\operatorname{ev}(g)$의 $c$에서의 값은 $g(c)$이다. $g = \operatorname{ev}^{-1}(u)$에 쓰면 $u(c) = \operatorname{ev}(g)(c) = g(c)$이다. [[evaluation-homomorphism|대입 준동형]]의 정의에 의해 $c$가 $g$의 근인 것은 정확히 $g(c) = 0$일 때이므로 근에 관한 문장이 나온다. $u \ne o$이고 $u$에서 $c$의 중복도가 $m$이면 [[multiplicity-of-a-root|근의 중복도]]의 (1)에 의해 $u = (t - c)^m w$인 다항함수 $w$가 있다. (ii)와 (iii)에 의해 $\operatorname{ev}^{-1}(u) = (X - c)^m\, \operatorname{ev}^{-1}(w)$이므로 $(X - c)^m \mid \operatorname{ev}^{-1}(u)$이다. 거꾸로 $\operatorname{ev}^{-1}(u) = (X - c)^l q$인 $q \in \mathbb{R}[X]$가 있으면 $\operatorname{ev}$를 걸어 $u = (t - c)^l\, \operatorname{ev}(q)$이고($\operatorname{ev}$는 곱을 보존하고, 곱의 (9)와 (iii)에 의해 $\operatorname{ev}((X - c)^l) = (t - c)^l$이다), $\operatorname{ev}(q)$는 다항함수이므로 근의 중복도의 (2)에 의해 $l \le m$이다.

**2의 증명.** [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (1)에 의해 $(t - c_1) \cdots (t - c_p) = (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$인 정수 $r \ge 1$, 서로 다른 실수의 열 $\mu$, 자연수의 열 $m$이 있다. 두 변에 대응하는 다항식은 (1)의 (iii)에 의해 각각 $(X - c_1) \cdots (X - c_p)$와 $(X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이고, 같은 함수에 대응하는 다항식은 같다.

**3의 증명.** (i) [[characteristic-polynomial|특성다항식]]의 (1)에 의해 $p_A \in \mathcal{P}_n$이므로 다항함수의 계수와 차수의 (2)의 (iii)에 의해 $p_A = c_0 t^0 + \cdots + c_n t^n$이다. (1)의 (i)에 의해 $\operatorname{ev}^{-1}(p_A) = \sum_{k=0}^{n} c_k X^k$이다. 특성다항식의 (1)에 의해 $p_A \ne o$이고 차수는 $n$, 최고차계수는 $(-1)^n$이므로 (1)의 (i)에 의해 $\operatorname{ev}^{-1}(p_A)$도 그렇다. 상수항은 (1)의 (i)에 의해 $p_A(0)$이고, 특성다항식의 (2)에 의해 이것은 $\det A$이다.

(ii) [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $\lambda$가 고윳값인 것은 정확히 $p_A(\lambda) = 0$일 때이고, (1)의 (iv)에 의해 이것은 정확히 $\lambda$가 $\operatorname{ev}^{-1}(p_A)$의 근일 때이다. [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 정의에 의해 $A$에서 $\lambda$의 대수적 중복도는 $p_A$에서 $\lambda$의 중복도이고, $p_A \ne o$이므로 (1)의 (iv)를 쓰면 된다.

(iii) 고윳값과 특성다항식의 근의 (4)에 의해 $p_A = p_B$이므로 대응하는 다항식도 같다. $n = 1$이면 특성다항식의 (4)에 의해 $p_A = a_{1,1} t^0 - t = a_{1,1}t^0 + (-1)t^1$이고 (1)의 (i)에 의해 $\operatorname{ev}^{-1}(p_A) = a_{1,1} + (-1)X = a_{1,1} - X$이다. $n = 2$이면 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $p_A = (\det A)t^0 + (-\operatorname{tr} A)t^1 + 1\,t^2$이고 (1)의 (i)에 의해 $\operatorname{ev}^{-1}(p_A) = \det A - (\operatorname{tr} A)X + X^2$이다.

(iv) $r$, $\mu$, $m$이 $p_A$의 완전 인수분해이면 $p_A = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$이고, (1)의 (iii)에 의해 대응하는 다항식은 $(-1)^n (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이다. 거꾸로 $\mathbb{R}[X]$에서 그 등식이 성립한다고 하자. $h = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$은 (1)의 (iii)에 의해 다항함수이고, 그 대응하는 다항식은 (1)의 (iii)에 의해 $(-1)^n (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$, 곧 가정에 의해 $\operatorname{ev}^{-1}(p_A)$이다. (1)의 (i)에 의해 $h = \operatorname{ev}(\operatorname{ev}^{-1}(h)) = \operatorname{ev}(\operatorname{ev}^{-1}(p_A)) = p_A$이다. $r \ge 1$, $\mu$는 서로 다르고 $m$은 자연수의 열이므로 완전히 인수분해된다의 정의에 의해 $r$, $\mu$, $m$은 $p_A$의 완전 인수분해이다.

**4의 증명.** 고윳값과 특성다항식의 근의 (5)의 정의에 의해 모든 기저 $\mathcal{B}$에서 $p_T = p_{[T]_{\mathcal{B}}}$이므로 대응하는 다항식도 같다. 그 항목의 (6)에 의해 $p_T \in \mathcal{P}_n$, $p_T \ne o$이고 차수 $n$, 최고차계수 $(-1)^n$, 상수항 $\det T$이며, 실수 $\lambda$가 $T$의 고윳값인 것은 정확히 $p_T(\lambda) = 0$일 때이다. 대수적 중복도는 $p_T$에서의 중복도이고, $T$의 완전 인수분해는 $p_T$로 정한다(완전히 인수분해되는 특성다항식의 정의). 따라서 (3)의 (i), (ii), (iv)의 증명에서 $p_A$를 $p_T$로, 특성다항식의 (1), (2)와 고윳값과 특성다항식의 근의 (1)을 그 항목의 (6)으로 바꾸면 된다. 끝의 등식은 그 항목의 (7)의 $p_{T_A} = p_A$이다.

**5의 증명.** $g = \operatorname{ev}^{-1}(u)$, $h = \operatorname{ev}^{-1}(v)$라 하자. (i) 대입의 정의와 (6)에 의해 $g(T) \in L(V, V)$이고 $g(A)$는 $n \times n$ 행렬이다. (1)의 (i)에 의해 $\operatorname{ev}^{-1}(\operatorname{ev}(f)) = f$이므로 $(\operatorname{ev}(f))(T) = f(T)$이다. $u = a_0 t^0 + \cdots + a_N t^N$이면 (1)의 (i)에 의해 $g = \sum_{k=0}^{N} a_k X^k$이고, 대입의 (1)과 (6)의 (i)에 의해 $u(T) = g(T) = \sum_{k=0}^{N} a_k T^k$, $u(A) = \sum_{k=0}^{N} a_k A^k$이다.

(ii) (1)의 (ii)에 의해 $\operatorname{ev}^{-1}(u + v) = g + h$, $\operatorname{ev}^{-1}(\alpha u) = \alpha g$, $\operatorname{ev}^{-1}(uv) = gh$이므로, 대입의 (3)의 (i), (ii)에 의해 $(u + v)(T) = g(T) + h(T)$, $(\alpha u)(T) = \alpha\, g(T)$, $(uv)(T) = g(T) \circ h(T) = h(T) \circ g(T)$이다. (1)의 (ii), (iii)에 의해 $c\,t^0$, $t^k$, $t - c$, $(t - c)^k$에 대응하는 다항식은 $c$, $X^k$, $X - c$, $(X - c)^k$이므로 대입의 (2)와 (4)의 (i)에 의해 나머지 등식이 나온다. 행렬은 대입의 (6)의 (ii)–(iv)로 같다.

(iii) [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (3), (2), (4)를 $g$에 쓰면 된다.

(iv) (3)의 증명에서 본 것처럼 $p_A = c_0 t^0 + \cdots + c_n t^n$이므로 이 (5)의 (i)에 의해 $p_A(A) = \sum_{k=0}^{n} c_k A^k$이다. $p_T$도 고윳값과 특성다항식의 근의 (6)에 의해 $\mathcal{P}_n$에 들고, 다항함수의 계수와 차수의 (2)의 (iii)에 의해 $p_T = c_0 t^0 + \cdots + c_n t^n$이므로 (i)에 의해 $p_T(T) = \sum_{k=0}^{n} c_k T^k$이다. (iii)과 $p_T = p_{[T]_{\mathcal{B}}}$에 의해 $[p_T(T)]_{\mathcal{B}} = p_T([T]_{\mathcal{B}}) = p_{[T]_{\mathcal{B}}}([T]_{\mathcal{B}})$이다.

(v) 대입의 (5)의 (iii)을 $g$에 쓰면 $u(T) = g(T) = o = i_V$이다. 고윳값과 특성다항식의 근의 (5)는 $\dim V = 0$인 공간의 선형사상에 특성다항식을 정의하지 않는다.
:::

## 예시와 반례

:::example[삼각행렬의 특성다항식에 대응하는 다항식]
$$
A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 5 \\ 0 & 0 & -1 \end{pmatrix}
$$
은 위삼각행렬이고 대각성분이 차례로 $2, 2, -1$입니다. [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (5)를 $\mu_1 = 2$, $\mu_2 = -1$, $m_1 = 2$, $m_2 = 1$로 쓰면 $p_A = (-1)^3 (t - 2)^2 (t - (-1))$입니다. 이것은 $2$와 $-1$이 서로 다르므로 $r = 2$인 완전 인수분해이고, (3)의 (iv)에 의해
$$
\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = -(X - 2)^2 (X + 1)
$$
입니다. 전개하면 $(X - 2)^2 = X^2 - 4X + 4$이고 $(X^2 - 4X + 4)(X + 1) = X^3 - 3X^2 + 4$이므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = -X^3 + 3X^2 - 4$입니다. 최고차계수는 $-1 = (-1)^3$이고, (3)의 (i)에 의해 상수항 $-4$가 $\det A$입니다. (3)의 (ii)에 의해 $A$에서 $2$의 대수적 중복도는 $(X - 2)^l$이 이 다항식을 나누는 가장 큰 $l$, 곧 $2$입니다.
:::

:::counterexample[행렬을 대입한 것이 성분마다 함수를 적용한 것과 다른 예]
$u = t^2$, $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이라 합시다. (1)의 (ii)에 의해 $u$에 대응하는 다항식은 $X^2$이고, (5)의 (ii)와 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $u(A) = A^2 = AA$입니다. [[matrix-product|행렬의 곱]]의 (2)로 계산하면 $AA$의 성분은 $(1,1)$: $0 \cdot 0 + 1 \cdot 1 = 1$, $(1,2)$: $0 \cdot 1 + 1 \cdot 0 = 0$, $(2,1)$: $1 \cdot 0 + 0 \cdot 1 = 0$, $(2,2)$: $1 \cdot 1 + 0 \cdot 0 = 1$이므로 $u(A) = I_2$입니다. 한편 $A$의 성분마다 $u$의 값을 취하면 $u(0) = 0$, $u(1) = 1$이므로 $A$ 자신이 나오고, $A \ne I_2$입니다. 다항함수에 행렬을 대입한 것은 성분마다 함수를 적용한 것과 다를 수 있습니다.
:::

## 확인 질문

:::check[다항함수 $u = (t - 1)(t + 1)$과 $v = t^2 - t^0$에 대응하는 다항식은 같은가?]
같습니다. 모든 실수 $x$에서 $u(x) = (x - 1)(x + 1) = x^2 - 1 = v(x)$이므로 $u = v$이고, 같은 함수에 대응하는 다항식은 하나뿐입니다. (1)의 (iii)으로 계산하면 $u$에 대응하는 다항식은 $(X - 1)(X + 1) = X^2 - 1$이고, (1)의 (i)로 계산한 $v$의 것도 $X^2 - 1$입니다. 따라서 어떤 행렬 $A$에서도 $u(A) = v(A) = A^2 - I_n$입니다.
:::

:::check[영벡터 하나뿐인 공간 $V = \{0_V\}$ 위의 선형사상 $T$에서 $p_T(T)$는 정의되는가?]
정의되지 않습니다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]은 $\dim V = 0$인 공간의 선형사상에 특성다항식을 정의하지 않으므로 대입할 다항함수 $p_T$가 없습니다. 다만 (5)의 (v)에 의해 어떤 다항함수 $u$를 대입해도 $u(T) = o = i_V$입니다.
:::
