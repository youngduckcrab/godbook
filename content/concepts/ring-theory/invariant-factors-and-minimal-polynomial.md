---
title: 불변 인자와 특성다항식·최소다항식
title_en: Invariant Factors, Characteristic Polynomials and Minimal Polynomials
aliases: [체 위의 케일리–해밀턴 정리, 체 위의 케일리-해밀턴 정리, 행렬이 정하는 가군의 불변 인자, Cayley–Hamilton theorem over a field, invariant factors and the minimal polynomial]
kind: theorem
field: ring-theory
msc: ["15A21", "15A18", "13C05"]
level: undergrad
summary: 체 F 위의 정사각행렬 A 에 대하여, XIₙ − A 의 스미스 표준형의 대각성분 가운데 1 이 아닌 모닉 다항식들이 A 가 정하는 F[X]-가군의 불변 인자이고, 그 마지막 것이 최소다항식, 전부의 곱이 특성다항식에 부호를 맞춘 것이다. 따라서 모든 체 위에서 최소다항식은 특성다항식을 나누고(케일리–해밀턴 정리), 둘은 같은 기약 인수를 가지며, 최소다항식의 차수가 행렬의 크기와 같은 것은 행렬이 동반행렬과 닮았을 때이다.
requires: [set, function, mathematical-induction, ring, field, integral-domain, ideal, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, irreducible-polynomial, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, finite-products-in-a-commutative-ring, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, matrix-with-linear-polynomial-entries, characteristic-polynomial-over-a-field, jordan-block-over-a-ring, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring, companion-matrix, module, module-homomorphism, quotient-module, direct-sum-of-modules, cyclic-module-and-annihilator, torsion-free-finitely-generated-module-is-free, smith-normal-form, uniqueness-of-smith-normal-form, structure-theorem-invariant-factor-form, uniqueness-of-invariant-factors-of-modules, module-of-a-linear-map, similarity-and-isomorphism-of-modules, characteristic-matrix-presents-the-module, polynomials-and-polynomial-functions, characteristic-polynomial, minimal-polynomial-of-linear-map, cayley-hamilton-theorem]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Rational Heads Prevail 소절, 'RCF and Cokernels' 앞의 remark, source/main.ptx:17991–17995; Corollary 'Invariant Factors are Diagonal SNF Entries'(cor-invariant-factors-are-diagonal-snf-entries), 18031–18042; Example 'Once More to Back to $\\Mat_{2\\times 2}(\\Q)$'(ex-once-more-to-back-to-mat_2times-2q), 18047–18090; The Cayley-Hamilton Theorem 절, Proposition 'Ideals and $g(x)$'(prop-ideals-and-gx), 18178–18193; Definition 'Minimum Polynomial of a Matrix'(def-min-poly-matrix), 18198–18203; Proposition '$g(A)=0$ iff $g(x)$ Annihilates $F^n_A$'(prop-ga0-iff-gx-annihilates-fn_a), 18209–18231; Definition 'Minimum Polynomial'(def-minimum-polynomial-linear-transformation), 18236–18240; Theorem 'Cayley-Hamilton Theorem'(thm-cayley-hamilton), 18246–18296; Example 'Finding Minimum Polynomial'(exe-finding-minimum-polynomial), 18301–18317; Example 'Finding Minimum Polynomial (2)'(exe-finding-minimum-polynomial-2), 18322–18327; Qualifying Exams 부록, January 2022 절, Problem 6, 24929–24987; June 2020 절, Problem 7, 26465–26548; May 2016 절, Problem 7, 29512–29658; Rational Canonical Form 절, Theorem 'Rational Canonical Form' 뒤의 remark, 17896–17903"
    checked: original
    note: "(1)은 출처 Corollary 'Invariant Factors are Diagonal SNF Entries'(main.ptx:18034)의 'The invariant factors of a matrix A are the non-zero, non-unit diagonal entries of the SNF of xI_n − A' 를 가군 F^n_A 의 불변 인자로 진술한 것이다. 출처는 18042 에서 F^n_A 가 유한차원이라 대각성분이 0 이 아니라고 하고 가역원인 대각성분을 버린다. (2), (3), (4)는 출처 Theorem 'Cayley-Hamilton Theorem'(main.ptx:18246–18272)의 세 주장 cp_g = f_1 ⋯ f_s, mp_g = f_s, mp_g | cp_g 와 cp_g(g) = 0 에 해당한다. 출처의 첫 주장의 증명(18281–18282)은 스미스 표준형의 대각성분의 곱이 det(xI_n − A) 이고 둘이 처음에는 연관원으로만 나오지만 모두 모닉이라 같다고 적는다. 둘째 주장의 증명(18286–18292)은 직합의 소멸 아이디얼이 f_s 로 생성된다는 것과 Proposition '$g(A)=0$ iff $g(x)$ Annihilates $F^n_A$' 를 쓴다. 18292 는 연산자를 g 대신 t 로, 가군을 V_g 대신 V_t 로 적는다. 출처의 특성다항식은 det(xI − A)(main.ptx:18315)이고 이 항목의 특성다항식 det(A − XI_n) 은 그것의 (−1)^n 배이다((3)). Proposition '$g(A)=0$ iff $g(x)$ Annihilates $F^n_A$' 의 진술(18218)은 소멸 아이디얼을 n_{F[x]}(F^n_A) 로 적는데 18240 의 기호는 ann_{F[x]} 이다. (7)은 'RCF and Cokernels' 앞의 remark(17993–17995)의 '연산자 g 의 불변 인자는 F[x]-가군 V_g 의 불변 인자와 같다' 에 해당한다. 예 '대각선 바로 위가 1 인 2 × 2 행렬'은 출처 Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(17913–17927)와 'Once More to Back to $\\Mat_{2\\times 2}(\\Q)$'(18047–18090)의 같은 행렬 A 를 다룬다. 뒤의 예는 스미스 표준형을 'Method I' 과 'Method II' 로 구한다고 하는데 두 방법 아래의 줄 수식(18063–18068, 18075–18080)은 같은 행렬의 열이고, Method II 의 계산은 18088–18089 에서 d_1 을 성분의 gcd 로, d_1d_2 를 det(xI_2 − A) 로 정하는 것이다. Example 'Finding Minimum Polynomial (2)'(18322–18327)는 cp_A = (x − 1)^4 이라고 적은 뒤(18326) 결론을 'mp_A(x) = cp_A(x) = (x − 1)^2' 로 적는데(18327), 그 행렬에서 mp_A = (x − 1)^2 이고 cp_A = (x − 1)^4 이다. 출처 부록 Qualifying Exams 의 January 2022 Problem 6 의 풀이(24958–24959)는 최소다항식이 불변 인자 가운데 하나이고 특성다항식이 불변 인자의 곱이라는 것을 써서 3 × 3 행렬의 닮음을 두 다항식으로 판정하며, (2), (3)과 같은 사실을 쓴다. 그 풀이의 '최소다항식의 차수가 3 이면 특성다항식과 같아 불변 인자가 하나뿐이다'(24969–24970)는 (6)의 (ㄴ)에서 (ㄱ)과 같은 발상이다. 부록 June 2020 Problem 7 과 May 2016 Problem 7 의 첫 물음은 멱영인 n × n 행렬 A 에서 A^n = 0 을 보이라 하고, May 2016 의 풀이(29553)는 mp_A | cp_A = x^n 으로 보인다((4)를 쓴다). 반례 '기약 인수는 같고 지수는 다른 최소다항식과 특성다항식'의 cI_n 은 thm-rcf 뒤의 remark(17896–17903)가 항등사상의 행렬 I_n 을 C(x − 1) ⊕ ⋯ ⊕ C(x − 1) 로 적는 것(불변 인자가 모두 x − 1)을 c 로 넓힌 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수이며 $A \in M_{n \times n}(F)$라 하자. 다항식환 $F[X]$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]]의 것, 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $F[X]$는 유클리드 정역이다. 행렬과 단위행렬 $I_n$, 영행렬 $O$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $XI_n - A$와 $A - XI_n$은 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]]의 것, 특성다항식 $\det(A - XI_n)$은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], $L(V, V)$와 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 닮음과 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 대입한 것 $g(A)$, $g(T)$, 소멸 아이디얼 $I_A$, $I_T$, 최소다항식 $m_A$, $m_T$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이고, 동반행렬 $C_f$는 [[companion-matrix|체 위의 동반행렬]]의 것이다. 가군 $V_T$, $F^n_A$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것, 소멸 아이디얼 $\operatorname{Ann}_{F[X]}$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것, $\mathcal{Z}(d; r)$과 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 불변 인자와 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 것, 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 것이다.

**$f_1, \dots, f_s$.** [[characteristic-matrix-presents-the-module|특성행렬이 제시하는 가군]]의 (4)에 의해 영이 아닌 대각성분이 모두 모닉인 $XI_n - A$의 스미스 표준형이 정확히 하나 있다. 그 대각성분 $d_1, \dots, d_n$과 그 (4)의 (ii)의 정수 $p$에 대하여 $s = n - p$로 두고, $1 \le i \le s$에서 $f_i = d_{p+i}$로 둔다. 곧 $f_1, \dots, f_s$는 이 스미스 표준형의 대각성분 가운데 $1$이 아닌 것을 차례로 늘어놓은 열이다. 아래에서 $f_1, \dots, f_s$는 늘 이 열이다.

1. (불변 인자) $s \ge 1$이고 $F^n_A \cong \mathcal{Z}(f_1, \dots, f_s; 0)$이다. $f_1, \dots, f_s$는 모든 항이 모닉인 $F^n_A$의 불변 인자의 열이고, 그런 열은 이것 하나뿐이다. $F^n_A$의 자유 계수는 $0$이다. 또 $1 \le i \le n$이면 $d_i$가 가역원이 아닌 것은 정확히 $i > p$일 때이다. 곧 $F^n_A$의 모닉인 불변 인자는 $XI_n - A$의 위 스미스 표준형의 대각성분 가운데 가역원이 아닌 것이다.
2. (최소다항식) $\operatorname{Ann}_{F[X]}(F^n_A) = I_A = f_sF[X]$이고 $m_A = f_s$이다. 모든 $i$에서 $f_i \mid m_A$이다.
3. (특성다항식) $\det(XI_n - A) = f_1 \cdots f_s$이고 $\det(A - XI_n) = (-1)^n f_1 \cdots f_s$이며, $\deg f_1 + \cdots + \deg f_s = n$이다.
4. (케일리–해밀턴 정리) $F[X]$에서 $m_A \mid \det(XI_n - A)$이고 $m_A \mid \det(A - XI_n)$이다. 따라서 $g = \det(A - XI_n)$으로 두면 $g(A) = O$이고, $g = \det(XI_n - A)$로 두어도 $g(A) = O$이다. 또 $1 \le \deg m_A \le n$이다.
5. (같은 기약 인수와 고윳값) $q$가 $F[X]$의 기약원이면, $q \mid m_A$인 것은 정확히 $q \mid \det(A - XI_n)$일 때이다. $\lambda \in F$가 $A$의 고윳값인 것은 정확히 $\lambda$가 $m_A$의 근일 때이다.
6. (불변 인자가 하나뿐인 행렬) 다음 네 조건은 서로 동치이다.
   - (ㄱ) $s = 1$이다.
   - (ㄴ) $\deg m_A = n$이다.
   - (ㄷ) $m_A = \det(XI_n - A)$이다.
   - (ㄹ) 차수가 $n$인 어떤 모닉 다항식 $f$에 대하여 $A$와 $C_f$가 닮았다.

   이때 (ㄹ)의 $f$는 $m_A$ 하나뿐이다.
7. (선형사상) $V$가 $F$ 위의 유한차원 벡터공간이고 $\dim_F V = n$이며 $T \in L(V, V)$, $\mathcal{B}$가 길이 $n$인 $V$의 기저이고 $A = [T]_{\mathcal{B}}$라 하자. 그러면 $f_1, \dots, f_s$는 모든 항이 모닉인 $V_T$의 불변 인자의 열이고, $m_T = f_s$이며, $g = \det(A - XI_n)$에서 $g(T) = o$이다. $V$의 다른 기저 $\mathcal{C}$로 $A$ 대신 $[T]_{\mathcal{C}}$를 써도 $\det(A - XI_n)$과 $f_1, \dots, f_s$는 같다.
8. (실수의 경우) $F = \mathbb{R}$이라 하자. 체 위의 선형사상에 다항식 대입의 (10)에 의해 $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 $m_A$와 같고, 체 위의 특성다항식의 (8)에 의해 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 $\operatorname{ev}_{\mathbb{R}}$에 대하여 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det(A - XI_n)$이다. 여기서 $p_A$는 [[characteristic-polynomial|특성다항식]]의 것이다. 따라서 (4)의 $g(A) = O$는 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (3)의 $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)\bigr)(A) = O$와 같은 등식이고, (4)의 $m_A \mid \det(A - XI_n)$과 $1 \le \deg m_A \le n$은 선형사상의 최소다항식의 (4)의 행렬에 관한 주장과 같다.
:::

:::english
Let $F$ be a field, $n$ a natural number and $A \in M_{n \times n}(F)$. The polynomial ring $F[X]$, constant polynomials, the indeterminate $X$ and divisibility are those of the entry on polynomial rings; degree and monic polynomials, values and roots, irreducible elements and associates are those of the entries on degree, evaluation homomorphisms and divisibility in integral domains. By (3) of the entry on Euclidean domains, $F[X]$ is a Euclidean domain. Matrices, $I_n$, $O$, determinants, $XI_n - A$ and $A - XI_n$, the characteristic polynomial $\det(A - XI_n)$, eigenvalues, similarity and $[T]_{\mathcal{B}}$ are those of the corresponding entries over a field or a commutative ring. $g(A)$, $g(T)$, $I_A$, $I_T$ and the minimal polynomials $m_A$, $m_T$ are those of the entry on substituting a linear map into a polynomial over a field, and $C_f$ is the companion matrix. The modules $V_T$, $F^n_A$, annihilators, $\mathcal{Z}(d; r)$, the structure-theorem condition, invariant factors and sequences of invariant factors, and the free rank are those of the entries on modules of a linear map, cyclic modules, the structure theorem, uniqueness of invariant factors and torsion-free finitely generated modules.

**$f_1, \dots, f_s$.** By (4) of the entry on the characteristic matrix presenting the module, $XI_n - A$ has exactly one Smith normal form whose nonzero diagonal entries are all monic. For its diagonal entries $d_1, \dots, d_n$ and the integer $p$ of (4)(ii) of that entry, put $s = n - p$ and $f_i = d_{p+i}$ for $1 \le i \le s$. Thus $f_1, \dots, f_s$ lists, in order, the diagonal entries of this Smith normal form that are not $1$. Below, $f_1, \dots, f_s$ always denotes this sequence.

1. (Invariant factors) $s \ge 1$ and $F^n_A \cong \mathcal{Z}(f_1, \dots, f_s; 0)$. The sequence $f_1, \dots, f_s$ is a sequence of invariant factors of $F^n_A$ all of whose terms are monic, and it is the only such sequence. The free rank of $F^n_A$ is $0$. Moreover, for $1 \le i \le n$, $d_i$ is not a unit exactly when $i > p$. That is, the monic invariant factors of $F^n_A$ are the diagonal entries of the above Smith normal form of $XI_n - A$ that are not units.
2. (Minimal polynomial) $\operatorname{Ann}_{F[X]}(F^n_A) = I_A = f_sF[X]$ and $m_A = f_s$. For every $i$, $f_i \mid m_A$.
3. (Characteristic polynomial) $\det(XI_n - A) = f_1 \cdots f_s$, $\det(A - XI_n) = (-1)^n f_1 \cdots f_s$ and $\deg f_1 + \cdots + \deg f_s = n$.
4. (Cayley–Hamilton theorem) In $F[X]$, $m_A \mid \det(XI_n - A)$ and $m_A \mid \det(A - XI_n)$. Hence $g(A) = O$ for $g = \det(A - XI_n)$, and also for $g = \det(XI_n - A)$. Moreover $1 \le \deg m_A \le n$.
5. (Same irreducible factors; eigenvalues) If $q$ is an irreducible element of $F[X]$, then $q \mid m_A$ exactly when $q \mid \det(A - XI_n)$. An element $\lambda \in F$ is an eigenvalue of $A$ exactly when $\lambda$ is a root of $m_A$.
6. (Matrices with a single invariant factor) The following four conditions are equivalent.
   - (ㄱ) $s = 1$.
   - (ㄴ) $\deg m_A = n$.
   - (ㄷ) $m_A = \det(XI_n - A)$.
   - (ㄹ) For some monic polynomial $f$ of degree $n$, $A$ is similar to $C_f$.

   In that case the $f$ of (ㄹ) can only be $m_A$.
7. (Linear maps) Let $V$ be a finite-dimensional vector space over $F$ with $\dim_F V = n$, $T \in L(V, V)$, $\mathcal{B}$ a basis of $V$ of length $n$, and $A = [T]_{\mathcal{B}}$. Then $f_1, \dots, f_s$ is a sequence of invariant factors of $V_T$ all of whose terms are monic, $m_T = f_s$, and $g(T) = o$ for $g = \det(A - XI_n)$. Using $[T]_{\mathcal{C}}$ for another basis $\mathcal{C}$ of $V$ in place of $A$ gives the same $\det(A - XI_n)$ and the same $f_1, \dots, f_s$.
8. (The real case) Let $F = \mathbb{R}$. By (10) of the entry on substituting a linear map into a polynomial over a field, $m_A$ is the $m_A$ of the entry on minimal polynomials of linear maps, and by (8) of the entry on characteristic polynomials over a field, $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det(A - XI_n)$ for the $\operatorname{ev}_{\mathbb{R}}$ of (1) of the entry on polynomials and polynomial functions, where $p_A$ is the characteristic polynomial of the entry on characteristic polynomials. Hence $g(A) = O$ in (4) is the same equality as $\bigl(\operatorname{ev}_{\mathbb{R}}^{-1}(p_A)\bigr)(A) = O$ in (3) of the Cayley–Hamilton theorem, and $m_A \mid \det(A - XI_n)$ and $1 \le \deg m_A \le n$ in (4) are the statements about matrices in (4) of the entry on minimal polynomials of linear maps.
:::

## 직관

$A$가 정하는 가군 $F^n_A$는 $XI_n - A$가 제시하는 가군이므로, 그 스미스 표준형을 읽으면 구조 정리의 꼴이 바로 나옵니다. 대각성분 가운데 $1$인 것은 $F[X]/1F[X]$, 곧 영가군을 주므로 버리고, 남은 모닉 다항식 $f_1 \mid \cdots \mid f_s$가 불변 인자입니다((1)). 대각성분이 모두 $0$이 아니므로 자유로운 부분 $F[X]$는 하나도 없습니다. 실제로 $F[X]$는 $F$ 위에서 무한차원인데 $F^n_A$는 $n$차원입니다.

나머지는 이 꼴에서 읽힙니다. $F[X]/f_1F[X] \oplus \cdots \oplus F[X]/f_sF[X]$를 죽이는 다항식은 모든 $f_i$의 배수, 곧 $f_s$의 배수이므로 최소다항식은 가장 큰 불변 인자 $f_s$입니다((2)). 대각성분 전부의 곱은 행렬식이므로 불변 인자의 곱은 $\det(XI_n - A)$입니다((3)). 그러면 $f_s$가 곱 $f_1 \cdots f_s$를 나누는 것이 곧 케일리–해밀턴 정리입니다((4)). 선형대수 4 강의는 실수 위에서 이 정리를 수반행렬과 망원 합으로 증명했고, 여기서는 행렬식을 행렬에 대입하는 계산 없이 가군의 꼴로 얻습니다. 스칼라가 어느 체이든 같은 논법이 통합니다.

$m_A$와 특성다항식은 같은 기약 인수를 가집니다((5)). $m_A$가 곱을 나누므로 한쪽은 당연하고, 거꾸로 기약 인수 $q$가 곱을 나누면 어느 한 $f_i$를 나누고, $f_i$는 $f_s$를 나눕니다. 다만 지수는 다를 수 있습니다. 불변 인자가 하나뿐이면 최소다항식이 곧 특성다항식이고 $F^n_A$는 $F[X]/m_AF[X]$ 하나와 동형이므로 $A$는 $m_A$의 동반행렬과 닮습니다((6)).

## 증명

:::idea
(1)은 특성행렬이 제시하는 가군의 (4)의 동형에서 $1$인 대각성분을 뺀 것이 구조 정리의 조건을 만족한다는 것을 보이고 불변 인자의 유일성을 쓴다. (2)는 구조 정리의 소멸 아이디얼 진술, (3)은 스미스 표준형의 대각성분의 곱이 행렬식이라는 것, (4)는 (2)와 (3)을 합친 것이다. (5)는 $F[X]$의 기약원이 소원이라는 것, (6)은 차수의 합 (3)과 동반행렬의 가군, (7)은 좌표 동형사상으로 옮긴 것이다.
:::

:::hint
$F^n_A \cong \mathcal{Z}(f_1, \dots, f_s; 0)$이면 구조 정리의 (6)이 $\operatorname{Ann}_{F[X]}(F^n_A)$를 알려 준다. 이 아이디얼을 $m_A$로 쓰는 진술은 선형사상이 정하는 가군의 (6)의 (iii)에 있다.
:::

:::proof
**쓰는 사실.** "제시의 (n)", "구조 정리의 (n)", "유일성의 (n)", "대입의 (n)", "닮음의 (n)", "주 아이디얼의 (n)"은 차례로 [[characteristic-matrix-presents-the-module|특성행렬이 제시하는 가군]], [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]], [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]], [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]], [[principal-ideal-domain|주 아이디얼 정역]]의 (n)이다. 동형 $\cong$이 반사적이고 대칭적이며 추이적이라는 것은 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)이다. [[polynomial-ring|다항식환]]의 (6)의 (ii)와 [[mathematical-induction|수학적 귀납법]]에 의해 $f_1 \mid f_2 \mid \cdots \mid f_s$이면 $i \le j$에서 $f_i \mid f_j$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (7)에 의해 $F[X]$의 가역원은 정확히 영이 아닌 상수 다항식이다.

**1의 증명.** 제시의 (4)의 (ii)에 의해 $0 \le p \le n - 1$이므로 $s = n - p \ge 1$이다. 제시의 (4)의 (iii)에 의해 $d_{p+1} \mid \cdots \mid d_n$이고 $F^n_A \cong \bigoplus_{i=1}^{s} F[X]/f_iF[X]$이다. 오른쪽은 구조 정리의 꼴의 정의에서 $r = 0$일 때의 직합, 곧 $\mathcal{Z}(f_1, \dots, f_s; 0)$이다. 제시의 (4)의 (ii)에 의해 각 $f_i = d_{p+i}$는 차수가 $1$ 이상이므로 영다항식이 아니고 상수 다항식도 아니어서 가역원이 아니다. 따라서 $f_1, \dots, f_s$와 $r = 0$은 구조 정리의 조건을 만족하고, 유일성의 (4)에 의해 $f_1, \dots, f_s$는 $F^n_A$의 불변 인자의 열이다. 항이 모두 모닉이므로 유일성의 (5)에 의해 그런 열은 이것 하나뿐이다. 유일성의 (3)에 의해 $M \cong \mathcal{Z}(d; r)$의 $r$는 $M$의 자유 계수이므로 $F^n_A$의 자유 계수는 $0$이다. 마지막 주장은 제시의 (4)의 (ii)의 "$d_i$가 가역원인 것은 정확히 $d_i = 1$일 때"와 $p$의 정의, 곧 $d_i = 1$인 것은 정확히 $i \le p$일 때라는 것을 합친 것이다.

**2의 증명.** (1)에 의해 $F^n_A \cong \mathcal{Z}(f_1, \dots, f_s; 0)$이고 이 열과 $r = 0$은 구조 정리의 조건을 만족하며 $s \ge 1$이므로, 구조 정리의 (6)에 의해 $\operatorname{Ann}_{F[X]}(F^n_A) = f_sF[X]$이다. [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (6)의 (iii)에 의해 $\operatorname{Ann}_{F[X]}(F^n_A) = I_A = m_AF[X]$이다. $f_s$와 $m_A$는 모닉이고 $f_s \ne 0$이므로 이 아이디얼은 $\{0\}$이 아니며, 주 아이디얼의 (4)의 (i)의 유일성에 의해 $m_A = f_s$이다. $f_i \mid f_s$는 쓰는 사실의 귀납이다.

**3의 증명.** 제시의 (4)의 (i)에 의해 $d_1 \cdots d_n = \det(XI_n - A)$이고 $\deg d_1 + \cdots + \deg d_n = n$이다. $K = \{p + 1, \dots, n\}$이고 $\sigma(t) = p + t$인 $\sigma : \{1, \dots, s\} \to \{1, \dots, n\}$은 치역이 $K$인 순증가 함수이며, $i \notin K$이면 $d_i = 1$이고 $\deg d_i = 0$이다([[degree-of-a-polynomial|다항식의 차수]]의 (2)). [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (1)의 (iv)를 곱과 차수의 합에 쓰면 $d_1 \cdots d_n = f_1 \cdots f_s$이고 $\deg d_1 + \cdots + \deg d_n = \deg f_1 + \cdots + \deg f_s$이다. 마지막으로 $A - XI_n$의 모든 성분은 $XI_n - A$의 같은 자리 성분의 $-1$배이므로 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (iii)에 의해 $\det(A - XI_n) = (-1)^n \det(XI_n - A)$이다.

**4의 증명.** $s = 1$이면 $f_1 \cdots f_s = f_s$이고, $s \ge 2$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)에 의해 $f_1 \cdots f_s = (f_1 \cdots f_{s-1}) f_s$이다. 어느 쪽이든 $f_s \mid f_1 \cdots f_s$이므로 (2), (3)에 의해 $m_A \mid \det(XI_n - A)$이고, 다항식환의 (6)의 (iii)에 의해 그 $(-1)^n$배 $\det(A - XI_n)$도 $m_A$로 나누어떨어진다. 대입의 (9)의 (iv)에 의해 $m_A \mid g$이면 $g(A) = O$이다. 대입의 (9)의 (iv)에 의해 $\deg m_A \ge 1$이다. $\det(XI_n - A) = m_A h$로 쓰면 제시의 (3)에 의해 왼쪽은 차수가 $n$인 영이 아닌 다항식이므로 $h \ne 0$이고, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $n = \deg m_A + \deg h \ge \deg m_A$이다.

**5의 증명.** 주 아이디얼의 (2), (6)에 의해 $F[X]$의 기약원 $q$는 소원이다. $q \mid m_A$이면 (4)에 의해 $q \mid \det(A - XI_n)$이다. 거꾸로 $q \mid \det(A - XI_n)$이면 $(-1)^n(-1)^n = 1$이므로 (3)에 의해 $q \mid \det(XI_n - A) = f_1 \cdots f_s$이다. 주 아이디얼의 (7)에 의해 $q \mid f_i$인 $i$가 있고, $f_i \mid f_s = m_A$이므로 $q \mid m_A$이다.

고윳값: [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (3)에 의해 $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda$가 $\det(A - XI_n)$의 근일 때이고, [[factor-theorem-for-polynomials|다항식의 인수 정리]]의 (2)에 의해 정확히 $X - \lambda \mid \det(A - XI_n)$일 때이다. $X - \lambda$는 차수가 $1$이므로([[degree-of-a-polynomial|다항식의 차수]]의 (2)) [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)와 (1)에 의해 $F[X]$의 기약원이다. 앞 문단에 의해 이것은 정확히 $X - \lambda \mid m_A$일 때이고, 인수 정리의 (2)에 의해 정확히 $\lambda$가 $m_A$의 근일 때이다.

**6의 증명.** (ㄱ)이면 (2), (3)에 의해 $m_A = f_1 = \det(XI_n - A)$이므로 (ㄷ)이다. (ㄷ)이면 제시의 (3)에 의해 $\deg m_A = \deg \det(XI_n - A) = n$이므로 (ㄴ)이다. (ㄴ)이라 하자. $s \ge 2$이면 (1)의 증명에서 본 대로 모든 $i$에서 $\deg f_i \ge 1$이므로 $\deg f_1 + \cdots + \deg f_{s-1} \ge s - 1 \ge 1$이고, (2)에 의해 $\deg f_s = \deg m_A = n$이므로 차수의 합은 $n + 1$ 이상이 되어 (3)과 어긋난다. 따라서 $s = 1$이고 (ㄱ)이다.

(ㄱ)이면 (2), (3)에 의해 $f_1 = m_A$는 차수가 $n$인 모닉 다항식이다. (1)과 [[direct-sum-of-modules|가군의 유한 직합]]의 (2)에 의해 $F^n_A \cong \mathcal{Z}(m_A; 0) \cong F[X]/m_AF[X]$이고, 닮음의 (5)에 의해 $A$는 $C_{m_A}$와 닮았다. 그래서 (ㄹ)이다. 거꾸로 (ㄹ)이라 하자. 닮음의 (5)에 의해 $F^n_A \cong F[X]/fF[X]$이고, 가군의 유한 직합의 (2)에 의해 이것은 $\mathcal{Z}(f; 0)$과 동형이다. $f$는 차수가 $n \ge 1$인 모닉 다항식이라 영이 아니고 가역원이 아니므로 길이 $1$인 열 $f$와 $r = 0$은 구조 정리의 조건을 만족한다. 따라서 $f$는 모든 항이 모닉인 $F^n_A$의 불변 인자의 열이고, (1)의 유일성에 의해 $s = 1$이고 $f = f_1 = m_A$이다. 이로써 (ㄱ)과 마지막 문장이 나온다.

**7의 증명.** 닮음의 (1)에 의해 $V_T \cong F^n_A$이므로 (1)과 동형의 추이성에 의해 $V_T \cong \mathcal{Z}(f_1, \dots, f_s; 0)$이고, $f_1, \dots, f_s$는 모든 항이 모닉인 $V_T$의 불변 인자의 열이다. 대입의 (9)의 (v)에 의해 $I_T = I_A$이고 $m_T = m_A = f_s$이다. (4)에 의해 $g = \det(A - XI_n) \in I_A = I_T$이므로 $g(T) = o$이다. $\mathcal{C}$가 $V$의 다른 기저이면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (7)에 의해 $[T]_{\mathcal{C}}$는 $A$와 닮았으므로 제시의 (3)에 의해 두 행렬의 $\det(\,\cdot\, - XI_n)$은 같고, 제시의 (5)의 (ㄱ)에서 (ㄹ)에 의해 두 행렬의 모닉 스미스 표준형이 같으므로 $f_1, \dots, f_s$도 같다.

**8의 증명.** 첫 문장은 대입의 (10)이다. 체 위의 특성다항식의 (8)에 의해 $\operatorname{ev}_{\mathbb{R}}(\det(A - XI_n)) = p_A$이므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det(A - XI_n)$이다. 나머지는 이 두 같음을 (4)에 넣은 것이다.
:::

## 예시와 반례

:::example[대각선 바로 위가 1 인 2 × 2 행렬]
$F = \mathbb{Q}$이고 $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이라 하자. $A - I_2$는 $(1, 2)$ 성분만 $1$인 행렬이고 그 제곱은 $O$이므로 $(X - 1)^2$을 대입하면 $O$입니다. (4)에 의해 $1 \le \deg m_A \le 2$입니다. $\deg m_A = 1$이면 $m_A = X - c$이고 $A - cI_2 = O$가 되는데, $A$의 $(1, 2)$ 성분이 $1 \ne 0$이므로 그럴 수 없습니다. 그래서 $\deg m_A = 2$이고, $m_A$는 $(X - 1)^2$을 나누는 차수가 같은 모닉 다항식이므로 $m_A = (X - 1)^2 = X^2 - 2X + 1$입니다. (6)에 의해 $F^2_A$의 불변 인자는 $X^2 - 2X + 1$ 하나이고, $\det(XI_2 - A) = (X - 1)^2$이며, $A$는
$$
C_{X^2 - 2X + 1} = \begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}
$$
와 닮았습니다.
:::

:::example[서로 다른 두 고윳값을 갖는 대각행렬]
$F = \mathbb{Q}$이고 $A = \operatorname{diag}(1, 2)$라 하자. $(A - I_2)(A - 2I_2) = \operatorname{diag}(0, 1)\operatorname{diag}(-1, 0) = O$이므로 $(X - 1)(X - 2) = X^2 - 3X + 2$를 대입하면 $O$입니다. $A$는 $cI_2$ 꼴이 아니므로 앞의 예와 같은 까닭으로 $\deg m_A = 2$이고 $m_A = X^2 - 3X + 2$입니다. (6)에 의해 $A$는 $C_{X^2 - 3X + 2} = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$과 닮았습니다. (5)대로 $m_A$의 근 $1$, $2$가 $A$의 고윳값입니다.
:::

:::counterexample[기약 인수는 같고 지수는 다른 최소다항식과 특성다항식]
$n \ge 2$이고 $c \in F$이며 $A = cI_n$이라 하자. $A - cI_n = O$이므로 $X - c$를 대입하면 $O$이고, $m_A$는 $X - c$를 나누는 차수 $1$ 이상인 모닉 다항식, 곧 $X - c$입니다. (2)에 의해 모든 불변 인자 $f_i$는 $X - c$를 나누는 차수 $1$ 이상인 모닉 다항식이므로 모두 $X - c$이고, (3)의 차수의 합에 의해 $s = n$이며, (3)에 의해 $\det(XI_n - A) = (X - c)^n$입니다. (5)대로 $m_A$와 특성다항식의 기약 인수는 $X - c$ 하나로 같지만 지수는 $1$과 $n$으로 다릅니다. $s = n \ge 2$이므로 (6)에 의해 $A$는 어떤 동반행렬과도 닮지 않았습니다.
:::

## 확인 질문

:::check[1 × 1 행렬 (a)의 불변 인자와 최소다항식은 무엇인가?]
$XI_1 - (a)$는 성분이 $X - a$ 하나인 $1 \times 1$ 행렬이고, 이것은 이미 영이 아닌 대각성분이 모닉인 [[smith-normal-form|스미스 표준형]]입니다. $X - a \ne 1$이므로 $p = 0$, $s = 1$이고 $f_1 = X - a$입니다. (2)에 의해 $m_{(a)} = X - a$이고, (6)에 의해 $(a)$는 $C_{X - a} = (a)$와 닮았습니다.
:::

:::check[m_A(0) = 0 인 것과 det A = 0 인 것은 같은가?]
같습니다. (5)에 의해 $m_A(0) = 0$인 것은 정확히 $0$이 $A$의 고윳값일 때이고, [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (3), (2)에 의해 이것은 정확히 $\det(A - 0I_n) = \det A$가 $0$일 때입니다.
:::
