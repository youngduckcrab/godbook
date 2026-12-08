---
title: 체 위의 동반행렬
title_en: Companion Matrices over a Field
aliases: [동반행렬, 체 위의 동반행렬, companion matrix, companion matrix over a field]
kind: definition
field: linear-algebra
msc: ["15A21", "15A18"]
level: undergrad
summary: 체 F 위의 차수 n ≥ 1 인 모닉 다항식 f 에 대하여, 대각 바로 위의 성분이 1 이고 마지막 행이 f 의 계수의 부호를 바꾼 것인 n × n 행렬 C_f 를 동반행렬이라 한다. det(XIₙ − C_f) = f 이고, C_f 는 몫환 F[X]/fF[X] 의 호너 기저에 관한 X 곱하기 사상의 행렬이며, 그래서 g(C_f) = O 인 것은 f 가 g 를 나눌 때이고 최소다항식은 f 이다. 마지막 표준 단위벡터 e_n 에 C_f 의 거듭제곱을 곱한 것들이 Fⁿ 의 기저가 된다.
requires: [mathematical-induction, ring, ring-examples, field, finite-integral-domain-is-a-field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, ideal, quotient-ring, vector-space-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, matrix-with-linear-polynomial-entries, characteristic-polynomial-over-a-field, polynomial-of-linear-map-over-a-field, basis-of-quotient-of-polynomial-ring]
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Rational Heads Prevail 소절, Theorem 'Rational Canonical Form'(thm-rcf)의 진술과 증명, source/main.ptx:17864–17894 (C(f_i) 는 17869, 17882); Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(exe-back-to-mat_2times-2q), source/main.ptx:17913–17927; Example 'Similarity Classes of $4\\times 4$ Matrices'(exe-similarity-classes-of-4times-4-matrices), source/main.ptx:17939–17951; The Cayley-Hamilton Theorem 절, thm-cayley-hamilton, source/main.ptx:18246–18276; Jordan Canonical Form 절, Example 'Companion Matrix and Jordan Blocks'(compantion-matrix-and-jordan-blocks), source/main.ptx:18377–18392; 부록 Qualifying Exams, May 2022 절, Problem 6, source/main.ptx:24239–24376; January 2019 절, Problem 6, 27864–27948; May 2017 절, Problem 5, 28735–28749"
    checked: original
    note: "출처는 동반행렬 C(f) 를 정의하는 문단 없이 thm-rcf 의 증명(main.ptx:17882)에서 'the matrix representing \\l_x on F[x]/f_i relative to the basis B_i := {1, x, x^2, …, x^{deg(f_i)−1}} … is the companion matrix C(f_i)' 라고 쓴다. 출처의 예 C(x^2 − 2x + 1)(행이 (0, −1), (1, 2) 인 행렬, main.ptx:17921)와 C((x − 2)^3)(행이 (0, 0, 8), (1, 0, −12), (0, 1, 6) 인 행렬, main.ptx:18382)는 대각 바로 아래가 1 이고 마지막 열이 계수의 부호를 바꾼 것인 꼴로, 이 항목의 C_f 의 전치이다. 같은 꼴의 C(f) 가 Example 'Similarity Classes of $4\\times 4$ Matrices'(exe-similarity-classes-of-4times-4-matrices, main.ptx:17939–17951; C(f) 가 deg f × deg f 행렬이라는 것은 17951)와 부록 Qualifying Exams 의 May 2022 절 'Problem 6'(main.ptx:24239–24376)의 풀이에 나온다. 그 풀이(main.ptx:24330)는 C((x − 1)^3) 을 C(x^3 + 3x^2 + 3x − 1) 로 적고 마지막 열을 (1, −3, −3) 으로 적는데, (x − 1)^3 = x^3 − 3x^2 + 3x − 1 이므로 마지막 열은 (1, −3, 3) 이어야 한다. 이 항목은 상미분방정식 입문 강의의 상수계수 선형 방정식 항목 (5)의 C_f 꼴(대각 바로 위가 1, 마지막 행이 계수의 부호를 바꾼 것)을 쓰고, 그 꼴은 표준기저 대신 호너 기저 b_1 + I, …, b_n + I 에 관한 X 곱하기 사상의 행렬이 된다(3). X 곱하기 사상 \\l_x 의 불변 인자가 f 하나뿐인 경우에 The Cayley-Hamilton Theorem 절의 Theorem 'Cayley-Hamilton Theorem'(thm-cayley-hamilton)의 (1) cp_g = f_1 ⋯ f_s 와 (2) mp_g = f_s(main.ptx:18246–18276)를 쓰면 (2)의 det(XIₙ − C_f) = f 와 (4)의 m_{C_f} = f 가 된다. 출처의 특성다항식은 det(xI − A)(main.ptx:18315)이다. 예시 '삼차 모닉 다항식의 동반행렬과 호너 기저'처럼 주어진 모닉 다항식의 동반행렬을 적는 것은 부록 January 2019 Problem 6 의 풀이(27911–27917)가 C(f), C(g), C(h), C(j), C(k) 를 적는 것과 같은 일이다(꼴은 이 항목의 것의 전치이다). 반례 '특성다항식이 같아도 동반행렬과 닮지 않은 행렬'은 부록 May 2017 Problem 5(28735–28749)가 특성다항식이 f 인 행렬이 모두 닮는 것은 정확히 f 의 기약 인수분해에 거듭된 인수가 없을 때임을 보이라는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]라 하자. 다항식환 $F[X]$, 계수 $\operatorname{coef}_k$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid h$는 [[polynomial-ring|다항식환]]의 것이고, 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것, 대입한 값 $f(c)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 행렬, 성분, 단위행렬 $I_n$, 영행렬 $O$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], $F^n$과 표준 단위벡터 $e_k$는 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4), $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 좌표벡터 $[v]_{\mathcal{B}}$와 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $B + XC$는 [[matrix-with-linear-polynomial-entries|성분이 일차 이하의 다항식인 행렬의 행렬식]], 특성다항식은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. 행렬에 다항식을 대입한 것 $h(A)$, 소멸 아이디얼 $I_A$, 최소다항식 $m_A$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이고, 몫환 $F[X]/fF[X]$, 곱하는 사상 $\mu_h$, 호너 기저는 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 것이다.

**동반행렬.** $f \in F[X]$가 차수 $n \ge 1$인 모닉 다항식이고 $0 \le k \le n$에서 $a_k = \operatorname{coef}_k(f)$라 하자(따라서 $a_n = 1$). $j < n$인 $j$번째 행은 $(j, j + 1)$ 성분만 $1$이고 나머지 성분이 $0$이며, $n$번째 행의 $(n, k)$ 성분이 $-a_{k-1}$인 $M_{n \times n}(F)$의 원소를 $C_f$로 쓰고 $f$의 **동반행렬**(companion matrix)이라 한다. 곧
$$
C_f = \begin{pmatrix}
0 & 1 & & \\
 & \ddots & \ddots & \\
 & & 0 & 1 \\
-a_0 & -a_1 & \cdots & -a_{n-1}
\end{pmatrix}
$$
이고, 비운 자리는 $0$이다. $XI_n - C_f$는 $B = -C_f$, $C = I_n$인 $B + XC \in M_{n \times n}(F[X])$이다.

아래에서 $f$, $n$, $a_k$는 위와 같고, $I = fF[X]$이며, $\mathcal{B}$는 $f$의 호너 기저 $b_1 + I, \dots, b_n + I$이다.

1. (작은 경우) $n = 1$이면 $C_f$는 성분이 $-a_0$ 하나인 $1 \times 1$ 행렬이다. $n \ge 2$이면 $C_f$의 첫째 열은 $-a_0 e_n$이고, $2 \le k \le n$이면 $k$번째 열은 $e_{k-1} - a_{k-1}e_n$이다. $n = 1$이면 첫째 열도 $-a_0 e_n$이다.
2. (특성다항식) $\det(C_f - XI_n) = (-1)^n f$이고 $\det(XI_n - C_f) = f$이다. 따라서 $\lambda \in F$가 $C_f$의 고윳값인 것은 정확히 $f(\lambda) = 0$일 때이다.
3. (호너 기저) $[\mu_X]_{\mathcal{B}} = C_f$이다. 따라서 모든 $h \in F[X]$에서 $[\mu_h]_{\mathcal{B}} = h(C_f)$이고, 모든 $v \in F[X]/I$에서 $[\mu_h(v)]_{\mathcal{B}} = h(C_f)[v]_{\mathcal{B}}$이다.
4. (최소다항식) $g \in F[X]$에 대하여 $g(C_f) = O$인 것은 정확히 $f \mid g$일 때이다. 따라서 $I_{C_f} = fF[X]$이고 $m_{C_f} = f$이다.
5. (순환 벡터) 모든 $h \in F[X]$에서 $h(C_f)e_n = [h + I]_{\mathcal{B}}$이다. 따라서 $h(C_f)e_n = 0$인 것은 정확히 $f \mid h$일 때이고, $F^n$의 모든 원소는 어떤 $h \in F[X]$에 대하여 $h(C_f)e_n$이다. $k$번째 항이 $C_f^{\,k-1}e_n$인 길이 $n$인 열 $e_n, C_f e_n, \dots, C_f^{\,n-1}e_n$은 $F^n$의 기저이다.
6. (실수의 경우) $F = \mathbb{R}$이면 $C_f$는 상미분방정식 입문 강의의 상수계수 선형 방정식 항목 (5)에서 같은 $a_0, \dots, a_{n-1}$로 만든 행렬 $C_f$와 같은 행렬이다. (2)와 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (2)에 의해 모든 실수 $x$에서 $\det(C_f - xI_n)$은 $(-1)^n f$에 $x$를 대입한 값이고, 이것은 그 항목의 (5)의 (i)과 같은 등식이다.
:::

:::english
Let $F$ be a field. The polynomial ring $F[X]$, coefficients $\operatorname{coef}_k$, constant polynomials and their reading convention, the indeterminate $X$ and divisibility $g \mid h$ are those of the entry on polynomial rings; degree and monic are those of the entry on the degree of a polynomial, and the value $f(c)$ and roots are those of the entry on the evaluation homomorphism. Matrices, entries, the identity matrix $I_n$ and the zero matrix $O$ are those of the entry on matrices over a ring; matrix products are those of the entry on products and transposes of matrices over a ring, $F^n$ and the standard unit vectors $e_k$ are those of (4) of the entry on bases and coordinates over a field, $T_A$ is that of the entry on matrices and linear maps over a field, and the coordinate vector $[v]_{\mathcal{B}}$ and the matrix $[T]_{\mathcal{B}}$ with respect to a basis are those of the entry on matrices with respect to bases and similarity over a field. Determinants are those of the entry on determinants over a commutative ring, $B + XC$ that of the entry on determinants of matrices with entries of degree at most one, characteristic polynomials those of the entry on characteristic polynomials over a field, and eigenvalues those of the entry on eigenvalues and diagonalization over a field. The polynomial $h(A)$ evaluated at a matrix, the annihilating ideal $I_A$ and the minimal polynomial $m_A$ are those of the entry on polynomials of linear maps over a field, and the quotient ring $F[X]/fF[X]$, multiplication maps $\mu_h$ and the Horner basis are those of the entry on bases of a quotient of a polynomial ring.

**Companion matrix.** Let $f \in F[X]$ be a monic polynomial of degree $n \ge 1$, and let $a_k = \operatorname{coef}_k(f)$ for $0 \le k \le n$ (so $a_n = 1$). The element of $M_{n \times n}(F)$ whose $j$th row, for $j < n$, has $(j, j + 1)$ entry $1$ and all other entries $0$, and whose $n$th row has $(n, k)$ entry $-a_{k-1}$, is written $C_f$ and called the **companion matrix** of $f$. That is,
$$
C_f = \begin{pmatrix}
0 & 1 & & \\
 & \ddots & \ddots & \\
 & & 0 & 1 \\
-a_0 & -a_1 & \cdots & -a_{n-1}
\end{pmatrix},
$$
with zeros in the blank places. $XI_n - C_f$ is $B + XC \in M_{n \times n}(F[X])$ with $B = -C_f$ and $C = I_n$.

Below, $f$, $n$, $a_k$ are as above, $I = fF[X]$, and $\mathcal{B}$ is the Horner basis $b_1 + I, \dots, b_n + I$ of $f$.

1. (Small cases) If $n = 1$, then $C_f$ is the $1 \times 1$ matrix whose single entry is $-a_0$. If $n \ge 2$, the first column of $C_f$ is $-a_0 e_n$, and for $2 \le k \le n$ the $k$th column is $e_{k-1} - a_{k-1}e_n$. If $n = 1$, the first column is also $-a_0 e_n$.
2. (Characteristic polynomial) $\det(C_f - XI_n) = (-1)^n f$ and $\det(XI_n - C_f) = f$. Hence $\lambda \in F$ is an eigenvalue of $C_f$ exactly when $f(\lambda) = 0$.
3. (The Horner basis) $[\mu_X]_{\mathcal{B}} = C_f$. Hence $[\mu_h]_{\mathcal{B}} = h(C_f)$ for every $h \in F[X]$, and $[\mu_h(v)]_{\mathcal{B}} = h(C_f)[v]_{\mathcal{B}}$ for every $v \in F[X]/I$.
4. (Minimal polynomial) For $g \in F[X]$, $g(C_f) = O$ exactly when $f \mid g$. Hence $I_{C_f} = fF[X]$ and $m_{C_f} = f$.
5. (A cyclic vector) $h(C_f)e_n = [h + I]_{\mathcal{B}}$ for every $h \in F[X]$. Hence $h(C_f)e_n = 0$ exactly when $f \mid h$, and every element of $F^n$ is $h(C_f)e_n$ for some $h \in F[X]$. The sequence $e_n, C_f e_n, \dots, C_f^{\,n-1}e_n$ of length $n$, whose $k$th term is $C_f^{\,k-1}e_n$, is a basis of $F^n$.
6. (The real case) If $F = \mathbb{R}$, then $C_f$ is the same matrix as the matrix $C_f$ built from the same $a_0, \dots, a_{n-1}$ in (5) of the entry on linear equations with constant coefficients in the course Introduction to Ordinary Differential Equations. By (2) and (2) of the entry on characteristic polynomials over a field, for every real $x$ the value $\det(C_f - xI_n)$ is the value of $(-1)^n f$ at $x$; this is the same equality as (5)(i) of that entry.
:::

## 직관

동반행렬은 "다항식 하나를 행렬 하나로 만든 것"입니다. 마지막 행에 $f$의 계수를 부호를 바꿔 적고 나머지는 한 칸씩 옮기는 $1$들로 채우면, $\det(XI_n - C_f)$가 다시 $f$가 되고 특성다항식 $\det(C_f - XI_n)$은 $(-1)^n f$가 됩니다((2)). 그래서 차수가 $n \ge 1$이고 최고차계수가 $(-1)^n$인 다항식은 모두 어떤 $n \times n$ 행렬의 특성다항식입니다. 그 다항식에 $(-1)^n$을 곱한 모닉 다항식의 동반행렬이 그런 행렬입니다.

이 꼴이 어디서 나오는지는 (3)이 말합니다. $F[X]/fF[X]$에서 $X$를 곱하는 사상 $\mu_X$를 호너 기저로 적으면 $b_k + I$는 앞 번호의 $b_{k-1} + I$로 옮겨 가고 마지막 벡터의 배 $-a_{k-1}(b_n + I)$가 붙습니다. 이 사상의 $k$번째 열이 곧 $C_f$의 $k$번째 열입니다. 몫환에서 $f$의 배수는 $0$이므로 $\mu_X$에 대입해 영이 되는 다항식은 정확히 $f$의 배수이고, 그 성질이 행렬 $C_f$로 그대로 옮겨 와 $C_f$의 최소다항식이 $f$가 됩니다((4)). 특히 $C_f$의 최소다항식의 차수는 행렬의 크기 $n$과 같습니다.

$e_n$은 호너 기저의 마지막 벡터 $b_n + I = 1 + I$의 좌표입니다. $1 + I$에 여러 다항식을 곱하면 몫환 전체가 나오므로, $e_n$에 $C_f$의 다항식을 곱하면 $F^n$ 전체가 나옵니다((5)).

## 증명

:::idea
(1)은 정의를 열마다 읽은 것이다. (2)는 첫째 열 전개와 크기에 대한 귀납법으로 계산한다. (3)은 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (5)의 (ii)가 주는 $\mu_X$의 값을 좌표로 옮긴 것이 (1)의 열과 같다는 것이다. (4), (5)는 (3)으로 행렬의 성질을 몫환의 곱하는 사상의 성질로 바꾼다.
:::

:::hint
$C_f - XI_n$의 첫째 열에서 $0$이 아닌 성분은 $(1, 1)$의 $-X$와 $(n, 1)$의 $-a_0$뿐이다. $(1, 1)$ 소행렬은 어떤 다항식의 동반행렬에서 $XI_{n-1}$을 뺀 것인가?
:::

:::proof
**쓰는 사실.** "몫환 기저의 (n)", "대입의 (n)", "기저 행렬의 (n)", "행렬식의 (n)", "행렬식 함수의 (n)", "합의 (n)"은 차례로 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]], [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]], [[finite-sums-in-a-ring|환의 유한 합]]의 (n)이다. [[polynomial-ring|다항식환]]의 (1)에 의해 $F[X]$는 단위원을 갖는 가환환이므로 행렬식의 정리를 $R = F[X]$에 쓸 수 있다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)에 의해 행렬 $A$와 $e_k$의 곱 $Ae_k$는 $A$의 $k$번째 열이다.

**1의 증명.** $C_f$의 $(j, k)$ 성분은 $j < n$이면 $k = j + 1$일 때 $1$이고 아니면 $0$이며, $j = n$이면 $-a_{k-1}$이다. $k = 1$이면 $j + 1 = 1$인 $j \ge 1$은 없으므로 첫째 열은 $n$번째 성분만 $-a_0$이고, $-a_0 e_n$이다. $2 \le k \le n$이면 $j < n$인 행 가운데 $(j, k)$ 성분이 $1$인 것은 $j = k - 1$ 하나이고($k - 1 \le n - 1$), $n$번째 성분은 $-a_{k-1}$이므로 $k$번째 열은 $e_{k-1} - a_{k-1}e_n$이다. $n = 1$이면 $C_f$의 유일한 성분은 $(1, 1)$ 성분 $-a_0$이다.

**2의 증명.** $M = C_f - XI_n \in M_{n \times n}(F[X])$의 $(j, k)$ 성분은, $j < n$이면 $k = j + 1$일 때 $1$, $k = j$일 때 $-X$, 그 밖에는 $0$이고, $j = n$이면 $k < n$일 때 $-a_{k-1}$, $k = n$일 때 $-a_{n-1} - X$이다.

*보조 사실.* 자연수 $m$마다, 대각 성분이 모두 $1$이고 $(i, i - 1)$ 성분($2 \le i \le m$)이 모두 $-X$이며 나머지 성분이 $0$인 $M_{m \times m}(F[X])$의 원소를 $L_m$이라 하면 $\det L_m = 1$이다. [[mathematical-induction|귀납법]]으로 보인다. $m = 1$이면 행렬식의 (2)에 의해 $\det L_1 = 1$이다. $m \ge 2$이고 $\det L_{m-1} = 1$이라 하자. $L_m$의 첫째 열에서 $0$이 아닌 성분은 $(1, 1)$ 성분 $1$과 $(2, 1)$ 성분 $-X$뿐이다. 행렬식의 (1)의 (i)에 의해 $L_m^{(1,1)}$의 $(i, l)$ 성분은 $L_m$의 $(i + 1, l + 1)$ 성분이므로 $L_m^{(1,1)} = L_{m-1}$이다. 또 $L_m^{(2,1)}$의 첫째 행은 $L_m$의 첫째 행에서 첫째 열을 뺀 것이고, $L_m$의 첫째 행은 $(1, 1)$ 성분만 $0$이 아니므로 그 행의 성분은 모두 $0$이다. 행렬식 함수의 (4)에 의해 $\det L_m^{(2,1)} = 0$이다. 첫째 열 전개(행렬식의 (2))에서 $j \ge 3$인 항은 $a_{j,1} = 0$이라 $0$이므로, 합의 (4)와 (6)의 (iv)에 의해
$$
\begin{aligned}
\det L_m &= 1 \cdot \det L_{m-1} \\
&\quad - (-X)\det L_m^{(2,1)} \\
&= 1
\end{aligned}
$$
이다.

*본 계산.* $n$에 대한 귀납법으로 "차수 $n$인 모든 모닉 다항식 $f$에서 $\det(C_f - XI_n) = (-1)^n f$"를 보인다. $n = 1$이면 $M$의 유일한 성분은 $-a_0 - X$이고, $f = X + a_0$이므로 $\det M = -a_0 - X = (-1)^1 f$이다. $n \ge 2$이고 차수 $n - 1$에서 성립한다고 하자. $g = \sum_{i=0}^{n-1} a_{i+1}X^i \in F[X]$로 두면 [[polynomial-ring|다항식환]]의 (5)의 (i)에 의해 $\operatorname{coef}_i(g) = a_{i+1}$($0 \le i \le n - 1$)이고, $\operatorname{coef}_{n-1}(g) = a_n = 1$이므로 $g$는 차수 $n - 1$인 모닉 다항식이다. 계수를 비교하면 $f = Xg + a_0$이다. 실제로 다항식환의 (4)의 (i)에 의해 $\operatorname{coef}_0(Xg + a_0) = a_0$이고, $k \ge 1$에서 $\operatorname{coef}_k(Xg + a_0) = \operatorname{coef}_{k-1}(g)$로 $k \le n$이면 $a_k$, $k > n$이면 $0$이다.

$M$의 첫째 열에서 $0$이 아닐 수 있는 성분은 $(1, 1)$ 성분 $-X$와 $(n, 1)$ 성분 $-a_0$뿐이다($1 < j < n$이면 $(j, 1)$ 성분은 $0$이다). 행렬식의 (1)의 (i)에 의해 $M^{(1,1)}$의 $(i, l)$ 성분은 $M$의 $(i + 1, l + 1)$ 성분이므로, $i < n - 1$이면 $l = i + 1$일 때 $1$, $l = i$일 때 $-X$, 그 밖에는 $0$이고, $i = n - 1$이면 $M$의 $(n, l + 1)$ 성분이므로 $l < n - 1$일 때 $-a_l$, $l = n - 1$일 때 $-a_{n-1} - X$이다. 한편 $C_g$의 $(n - 1)$번째 행의 $(n - 1, l)$ 성분은 $-\operatorname{coef}_{l-1}(g) = -a_l$이다. 따라서 $M^{(1,1)} = C_g - XI_{n-1}$이고 귀납 가정에 의해 $\det M^{(1,1)} = (-1)^{n-1}g$이다. 또 $M^{(n,1)}$의 $(i, l)$ 성분($i, l \le n - 1$)은 $M$의 $(i, l + 1)$ 성분이고 $i < n$이므로, $l + 1 = i + 1$, 곧 $l = i$이면 $1$, $l + 1 = i$이면 $-X$, 그 밖에는 $0$이다. 곧 $M^{(n,1)} = L_{n-1}$이고 $\det M^{(n,1)} = 1$이다. 첫째 열 전개와 합의 (4), (6)의 (iv)에 의해
$$
\begin{aligned}
\det M &= (-X)(-1)^{n-1}g \\
&\quad + (-1)^{n+1}(-a_0) \cdot 1 \\
&= (-1)^n (Xg + a_0) = (-1)^n f
\end{aligned}
$$
이다.

$XI_n - C_f = -M$이므로 행렬식 함수의 (5)의 (iii)에 의해 $\det(XI_n - C_f) = (-1)^n \det M = (-1)^{2n} f = f$이다. 고윳값의 문장은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (3)에 의해 $\lambda$가 $(-1)^n f$의 근일 때, 곧 [[evaluation-homomorphism|대입 준동형]]에 의해 $(-1)^n f(\lambda) = 0$일 때이고, $(-1)^n$은 $F$의 가역원이므로 그것은 $f(\lambda) = 0$일 때이다.

**3의 증명.** 기저 행렬의 (2)에 의해 $[\mu_X]_{\mathcal{B}}$의 $k$번째 열은 $[\mu_X(b_k + I)]_{\mathcal{B}}$이다. 기저 행렬의 (1)에 의해 $[b_k + I]_{\mathcal{B}} = e_k$이고 좌표는 덧셈과 스칼라배를 지킨다. 몫환 기저의 (5)의 (ii)에 의해 $\mu_X(b_1 + I) = -a_0(b_n + I)$이므로 첫째 열은 $-a_0e_n$이고, $2 \le k \le n$이면 $\mu_X(b_k + I) = (b_{k-1} + I) - a_{k-1}(b_n + I)$이므로 $k$번째 열은 $e_{k-1} - a_{k-1}e_n$이다. (1)에 의해 이것은 $C_f$의 열과 같으므로 $[\mu_X]_{\mathcal{B}} = C_f$이다. 몫환 기저의 (4)의 (ii)에 의해 $\mu_h = h(\mu_X)$이고, 대입의 (8)의 (ii)에 의해 $[h(\mu_X)]_{\mathcal{B}} = h([\mu_X]_{\mathcal{B}}) = h(C_f)$이다. 마지막 문장은 기저 행렬의 (3)이다.

**4의 증명.** 몫환 기저의 (3)에 의해 $F[X]/I$는 차원이 $n$인 유한차원 공간이고 $\mathcal{B}$는 길이 $n$인 기저이므로, 대입의 (9)의 (v)와 (3)에 의해 $I_{C_f} = I_{[\mu_X]_{\mathcal{B}}} = I_{\mu_X}$이다. 몫환 기저의 (4)의 (iii)에 의해 $I_{\mu_X} = fF[X]$이고, [[ideal|아이디얼]]의 (6)의 (i)의 뜻에서 $g \in fF[X]$인 것은 $f \mid g$일 때이다. $f$가 모닉이므로 대입의 (9)의 (iv)의 유일성에 의해 $m_{C_f} = f$이다.

**5의 증명.** 몫환 기저의 (5)의 (i)에 의해 $b_n = 1$이므로 $[1 + I]_{\mathcal{B}} = e_n$이다. (3)과 몫환 기저의 (4)의 (iv)에 의해 $h(C_f)e_n = [\mu_h(1 + I)]_{\mathcal{B}} = [h + I]_{\mathcal{B}}$이다. 기저 행렬의 (1)에 의해 좌표벡터를 취하는 함수는 동형사상이므로, $h(C_f)e_n = 0$인 것은 정확히 $h + I = I$, 곧 $h \in I$, 곧 $f \mid h$일 때이고, $x \in F^n$이면 $x = [v]_{\mathcal{B}}$인 $v$가 있으며 $v = h + I$인 $h$가 있으므로 $x = h(C_f)e_n$이다.

이제 $c_0, \dots, c_{n-1} \in F$이고 $\sum_{k=0}^{n-1} c_k C_f^{\,k}e_n = 0$이라 하자. $u = \sum_{k=0}^{n-1} c_k X^k$로 두면 대입의 (7)로 행렬에 쓴 (2)에 의해 $u(C_f)e_n = \sum_{k=0}^{n-1} c_k C_f^{\,k}e_n = 0$이므로 $f \mid u$이다. [[polynomial-ring|다항식환]]의 (5)의 (i)과 [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $u = 0$이거나 $\deg u \le n - 1$이므로, 몫환 기저의 (2)의 마지막 문장에 의해 $u = 0$이고, 다항식환의 (5)의 (iii)에 의해 모든 $c_k = 0$이다. 따라서 이 열은 일차독립이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F F^n = n$이므로 [[basis-extension-over-a-field|체 위의 기저의 확장과 축소]]의 (3)에 의해 이 열은 기저이다.

**6의 증명.** 상미분방정식 입문 강의의 그 항목 (5)의 행렬도 $j < n$인 $j$번째 행은 $(j, j + 1)$ 성분만 $1$이고 $n$번째 행의 $(n, k)$ 성분이 $-a_{k-1}$이므로, 두 행렬은 모든 성분이 같다. 체 위의 특성다항식의 (2)에 의해 $\det(C_f - XI_n)$에 $x$를 대입한 값은 $\det(C_f - xI_n)$이고, (2)에 의해 그 다항식은 $(-1)^n f$이다.
:::

## 예시와 반례

:::example[삼차 모닉 다항식의 동반행렬과 호너 기저]
$f = X^3 - 2X + 5 \in \mathbb{R}[X]$이면 $a_0 = 5$, $a_1 = -2$, $a_2 = 0$이고
$$
C_f = \begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 1 \\
-5 & 2 & 0
\end{pmatrix}
$$
입니다. 첫째 열 전개로 직접 계산하면
$$
\begin{aligned}
\det(C_f - XI_3) &= -X(X^2 - 2) - 5 \\
&= -(X^3 - 2X + 5)
\end{aligned}
$$
이므로 (2)와 맞습니다. $f$의 호너 기저는 $b_1 = X^2 - 2$, $b_2 = X$, $b_3 = 1$입니다([[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (5)). (5)를 확인하면 $C_f e_3$은 셋째 열 $(0, 1, 0)$이고 $X + I = b_2 + I$의 좌표와 같습니다. $C_f^{\,2}e_3 = C_f e_2$는 둘째 열 $(1, 0, 2)$이고, $X^2 = b_1 + 2b_3$이므로 $X^2 + I$의 좌표와 같습니다.
:::

:::example[법 2 의 정수 위의 이차 모닉 다항식의 동반행렬]
$F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|원소가 유한개인 정역은 체이다]]의 (3))이고 $f = X^2 + X + 1$이면 $a_0 = a_1 = [1]$이고 $-[1] = [1]$이므로
$$
C_f = \begin{pmatrix} [0] & [1] \\ [1] & [1] \end{pmatrix}
$$
입니다. (4)에 의해 $C_f^{\,2} + C_f + I_2 = O$이고 최소다항식은 $f$입니다. 직접 계산하면 $C_f^{\,2}$의 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분은 차례로 $[1], [1], [1], [2] = [0]$이고, 여기에 $C_f$와 $I_2$를 더하면 네 성분이 모두 $[2] = [0]$이 됩니다. $f$에 $[0]$, $[1]$을 대입하면 둘 다 $[1]$이므로 (2)에 의해 $C_f$는 $\mathbb{Z}_2$에 고윳값이 없습니다.
:::

:::counterexample[특성다항식이 같아도 동반행렬과 닮지 않은 행렬]
$f = X^2 \in \mathbb{R}[X]$이면 $a_0 = a_1 = 0$이고 $C_f = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$입니다. 영행렬 $O \in M_{2 \times 2}(\mathbb{R})$의 특성다항식도 $\det(O - XI_2) = X^2$이어서 (2)의 $\det(C_f - XI_2) = X^2$와 같습니다. 그러나 (4)에 의해 $m_{C_f} = X^2$이고, $X(O) = O$이므로 $m_O$는 $X$를 나누는 차수 $1$ 이상인 모닉 다항식, 곧 $X$입니다([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (9)의 (iv)). [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (9)의 (v)에 의해 닮은 행렬의 최소다항식은 같으므로 $O$는 $C_f$와 닮지 않았습니다. 특성다항식만으로는 행렬이 동반행렬과 닮았는지 알 수 없습니다.
:::

## 확인 질문

:::check[$f = X + a_0$이면 $C_f$와 그 고윳값은 무엇인가?]
$n = 1$이므로 (1)에 의해 $C_f$는 성분이 $-a_0$ 하나인 $1 \times 1$ 행렬입니다. (2)에 의해 고윳값은 $f(\lambda) = \lambda + a_0 = 0$인 $\lambda$, 곧 $-a_0$ 하나입니다.
:::

:::check[$n \ge 2$일 때 단위행렬 $I_n$과 닮은 동반행렬이 있는가?]
없습니다. $(X - 1)(I_n) = I_n - I_n = O$이므로 $m_{I_n}$은 $X - 1$을 나누는 차수 $1$ 이상인 모닉 다항식, 곧 $X - 1$이고 차수가 $1$입니다. 차수 $n$인 모닉 $f$에 대하여 (4)에 의해 $m_{C_f} = f$의 차수는 $n \ge 2$입니다. 닮은 행렬의 최소다항식은 같으므로([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (9)의 (v)) $I_n$은 어떤 $C_f$와도 닮지 않았습니다.
:::
