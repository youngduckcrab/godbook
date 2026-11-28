---
title: 케일리–해밀턴의 예
title_en: Examples of the Cayley–Hamilton Theorem
aliases: [2 × 2 행렬의 케일리–해밀턴, 대각화 가능한 행렬의 케일리–해밀턴, 순환 치환행렬의 세제곱, examples of the Cayley-Hamilton theorem, Cayley-Hamilton for 2 by 2 matrices]
kind: proposition
field: linear-algebra
msc: ["15A18", "15A24"]
level: undergrad
summary: 케일리–해밀턴 정리를 세 경우에 계산한다. 2 × 2 행렬에서는 A² − (tr A)A + (det A)I 가 영행렬이고, 대각화 가능한 행렬에서는 대각행렬에 대입해 정리를 수반행렬 없이 직접 확인할 수 있으며, 특성다항식이 완전히 인수분해되지 않는 3 × 3 행렬에서도 정리가 그대로 성립해 그 행렬의 세제곱이 단위행렬이라는 것을 준다.
requires: [real-number-arithmetic, order-properties-of-reals, vector-space, vector-space-basic-properties, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, change-of-basis-and-similarity, diagonalizable, eigenvalue-and-eigenvector, determinant, trace, power-of-a-real-number, polynomial-function, product-of-polynomial-functions, roots-of-polynomial-function, multiplicity-of-a-root, characteristic-polynomial, eigenvalue-iff-root, characteristic-polynomial-of-triangular, algebraic-multiplicity, split-characteristic-polynomial, polynomial-ring, evaluation-homomorphism, power-of-linear-map, polynomial-of-linear-map, polynomial-of-map-and-matrices, characteristic-polynomial-as-polynomial, cayley-hamilton-theorem]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1281–1326, 706–728; IV.2 Jordan Canonical Form 의 연습문제, src/jc/jc4.tex:4479–4548; 5장 II Similarity, II.2 Diagonalizability 의 Example ex:DiagUpperTrian, src/jc/jc2.tex:1401–1530; II.2 의 연습문제 exer:DiagTheseB, src/jc/jc2.tex:1844–2009; II.1 Definition and Examples, src/jc/jc2.tex:273–283"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처의 연습문제(jc4.tex:1281–1326)는 2 × 2 행렬에서 le:MatSatItsCharPoly 를 직접 계산으로 확인하게 하고, 풀이는 특성다항식 x^2 − (a + d)x + (ad − bc) 에 행렬을 넣어 성분마다 더한다. 이 항목의 (1)은 그 등식과 같고, 이 항목은 그것을 케일리–해밀턴 정리에서 얻는다. IV.2 의 연습문제(jc4.tex:4479–4548)의 (a)는 2 × 2 행렬의 특성다항식이 x^2 − (a + d)x + (ad − bc) 임을 구하게 하는데, 이 항목의 (1)의 증명이 그 식을 쓴다. 그 연습문제의 (e)의 풀이는 대각합이 0 이지만 멱영이 아닌 행렬로 diag(1, −1) 을 드는데, 확인 질문 '대각합이 $0$이고 행렬식이 $-1$인 $2 \\times 2$ 행렬 $A$의 $A^2$은 무엇인가?'의 답에 든 둘째 행렬이 그것과 같은 행렬이다. 예시 '인수의 곱으로 계산한 대각화 가능한 2 × 2 행렬'의 A 는 II.2 의 ex:DiagUpperTrian(jc2.tex:1401–1530)이 대각화하는 위삼각행렬(첫째 행 (3, 2), 둘째 행 (0, 1))과 대각성분의 순서만 다르고, 대각화하는 방법이 같은 발상이다. 같은 예의 A 는 II.1(jc2.tex:273–283)이 행렬 동치이지만 닮지 않은 예로 드는 S 와 같은 행렬이다. 확인 질문 '대각합이 $0$이고 행렬식이 $-1$인 $2 \\times 2$ 행렬 $A$의 $A^2$은 무엇인가?'의 답에 든 첫째 행렬은 II.2 의 연습문제 exer:DiagTheseB(jc2.tex:1844–2009)가 대각화하게 하는 행렬과 같다. (3)의 A 는 IV.1 의 연습문제(jc4.tex:706–728)가 최소다항식을 묻는 행렬(행이 (0, 1, 0), (0, 0, 1), (1, 0, 0))의 전치행렬이고, 그 풀이는 특성다항식을 (1 − x) 와 두 복소 일차식의 곱으로 인수분해한다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 1절 Cayley–Hamilton Theorem 의 A “continuous” proof, p.254; 9장 1절 연습문제 1.1, p.256; 3장 4절 Formal definition. Existence and uniqueness of the determinant 의 연습문제 4.2, p.89; 4장 1절 1.7 Eigenvalues of a triangular matrix, pp.103–104"
    checked: original
    note: "출처 9장 1절의 연습문제 1.1(p.256)은 A = SDS^{−1} 꼴인 행렬에 대해 케일리–해밀턴 정리를 증명하게 하고, 힌트로 D = diag{λ_1, …, λ_n} 이면 p(D) 를 계산할 수 있는지 묻는다. 출처의 A “continuous” proof(p.254)도 이 경우의 정리를 'trivial for diagonal matrices' 라고 적는다. 이 항목의 (2)는 그 연습문제의 실수판과 같은 진술이고, 증명도 같은 길(대각행렬에 대입하고 닮음으로 옮기기)이다. 예시 '인수의 곱으로 계산한 대각화 가능한 2 × 2 행렬'은 (2)를 수로 확인한 것이고, 그 예의 p_A 를 대각성분으로 읽는 것은 출처 4장 1.7(pp.103–104)의 삼각행렬의 특성다항식과 같은 발상이다. 출처 3장 연습문제 4.2(p.89)는 치환행렬 P 에 대하여 P^N = I 인 N > 0 이 있음을 보이게 한다. 이 항목의 (3)의 A 는 3 × 3 치환행렬이고, (3)의 (ii)와 예시 '세제곱이 단위행렬인 것을 직접 계산한 예'는 그 연습문제의 N 을 이 행렬에서 3 으로 얻은 것으로 같은 대상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
행렬의 곱, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix|행렬]]과 [[matrix-product|행렬의 곱]]의 것이고, 거듭제곱 $A^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 특성다항식 $p_A$는 [[characteristic-polynomial|특성다항식]]의 것이고, 다항함수를 대입한 것 $p_A(A)$는 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 것이다. $\operatorname{tr}$은 [[trace|대각합]], $\det$는 [[determinant|행렬식]], 대각화와 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$은 [[diagonalizable|대각화 가능]]의 것이다. 완전히 인수분해된다는 것은 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]], 대수적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 것이다.

1. ($2 \times 2$) 모든 $2 \times 2$ 행렬 $A$에 대하여
   $$
   A^2 - (\operatorname{tr} A)\,A + (\det A)\,I_2 = O
   $$
   이다.
2. (대각화 가능한 행렬) $n$이 자연수이고 $A$가 $n \times n$ 행렬이며, $S$가 가역행렬이고 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이며 $A = SDS^{-1}$이라 하자. 그러면 모든 $k$에서 $p_A(\lambda_k) = 0$이고 $p_A(D) = O$이며, $p_A(A) = S\,p_A(D)\,S^{-1} = O$이다.
3. (완전히 인수분해되지 않는 $3 \times 3$ 행렬)
   $$
   A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
   $$
   이라 하자.
   - (i) $p_A = t^0 - t^3$이다. 곧 모든 실수 $x$에서 $p_A(x) = 1 - x^3$이다.
   - (ii) $p_A(A) = I_3 - A^3$이고, 따라서 $A^3 = I_3$이다.
   - (iii) 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda = 1$일 때이고, $A$에서 $1$의 대수적 중복도는 $1$이다. 따라서 $A$는 완전히 인수분해되지 않는다.
:::

:::english
The product of matrices, the zero matrix $O$ and the identity matrix $I_n$ are those of the entries on matrices and the matrix product, and the power $A^k$ is that of the entry on powers of linear maps and matrices. The characteristic polynomial $p_A$ is that of the entry on the characteristic polynomial, and $p_A(A)$, obtained by substituting into a polynomial function, is that of the entry on the characteristic polynomial as a formal polynomial. $\operatorname{tr}$ is the trace, $\det$ the determinant, and diagonalization and $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$ are those of the entry on diagonalizability. Splitting is that of the entry on split characteristic polynomials, and algebraic multiplicity is that of the entry on algebraic and geometric multiplicity.

1. ($2 \times 2$) For every $2 \times 2$ matrix $A$,
   $$
   A^2 - (\operatorname{tr} A)\,A + (\det A)\,I_2 = O.
   $$
2. (Diagonalizable matrices) Let $n$ be a natural number and $A$ an $n \times n$ matrix, and suppose $S$ is invertible, $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ and $A = SDS^{-1}$. Then $p_A(\lambda_k) = 0$ for every $k$, $p_A(D) = O$, and $p_A(A) = S\,p_A(D)\,S^{-1} = O$.
3. (A $3 \times 3$ matrix that does not split) Let
   $$
   A = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}.
   $$
   - (i) $p_A = t^0 - t^3$; that is, $p_A(x) = 1 - x^3$ for every real number $x$.
   - (ii) $p_A(A) = I_3 - A^3$, and hence $A^3 = I_3$.
   - (iii) A real number $\lambda$ is an eigenvalue of $A$ exactly when $\lambda = 1$, and the algebraic multiplicity of $1$ in $A$ is $1$. Hence $A$ does not split.
:::

## 직관

세 경우는 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]가 어떤 행렬에서 무엇을 말하는지를 보여 줍니다.

(1)은 $2 \times 2$에서 특성다항식이 $x^2 - (\operatorname{tr} A)x + \det A$이므로 정리가 바로 이 식이 된다는 것입니다. 성분을 $a, b, c, d$로 두고 직접 전개해도 확인할 수 있지만, 정리를 쓰면 계산 없이 나옵니다.

(2)는 대각화할 수 있는 행렬에서는 정리를 거의 계산 없이 볼 수 있다는 것입니다. 대각행렬에 다항식을 대입하면 대각성분마다 대입한 값이 나오고, 대각성분은 고윳값이라 특성다항식의 근입니다. 그래서 $p_A(D)$는 대각성분이 모두 $0$인 대각행렬, 곧 영행렬입니다. 닮음은 대입과 맞물리므로 $A$로도 옮겨집니다. 이 짧은 길은 대각화할 수 없는 행렬에는 그대로 쓸 수 없습니다.

(3)의 $A$는 표준기저를 $e_1 \to e_2 \to e_3 \to e_1$로 돌리는 행렬입니다. 세 번 돌리면 제자리이므로 $A^3 = I_3$이고, 정리는 이것을 특성다항식 $1 - x^3$에서 바로 줍니다. 그런데 $1 - x^3 = (1 - x)(1 + x + x^2)$에서 둘째 인수는 실근이 없어서, 특성다항식은 일차식들의 곱으로 완전히 인수분해되지 않습니다. 고윳값이 모자라 대각화하거나 삼각행렬로 바꾸는 길이 막혀 있어도 정리는 그대로 성립합니다.

## 증명

:::proof
**쓰는 사실.** "옮긴 특성다항식의 (n)"은 [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (n), "케일리–해밀턴의 (n)"은 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (n), "대입의 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (n), "기저·닮음의 (n)"은 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (n)이다. 실수의 계산은 [[real-number-arithmetic]]의 (K…)이고, (V…)와 (B…)는 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]을 $M_{n \times n}$에 쓴 것이다.

**(1).** 옮긴 특성다항식의 (3)의 (iii)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = \det A - (\operatorname{tr} A)X + X^2$이고, 케일리–해밀턴의 (3)에 의해 이것에 $A$를 대입하면 $O$이다. 대입의 (6)의 (ii), (iii)에 의해 그 대입한 것은 $(\det A)I_2 - (\operatorname{tr} A)A + A^2$이고, 덧셈의 교환법칙 (V1)로 순서를 바꾸면 된다.

**(2).** $S$가 가역이므로 $D = S^{-1}AS$이고([[matrix-product-properties|행렬 곱의 성질]]의 (1), (4)와 [[invertible-matrix|가역행렬과 역행렬]]의 (1)), $A$와 $D$는 [[change-of-basis-and-similarity|닮았다]]. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (4)에 의해 $p_A = p_D$이다. [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (4)에 의해 $p_D = (-1)^n (t - \lambda_1) \cdots (t - \lambda_n)$이고, [[product-of-polynomial-functions|다항함수의 곱]]의 (2)에 의해 $\lambda_k$에서의 값은 $k$번째 인수 $t - \lambda_k$의 값이 $\lambda_k - \lambda_k = 0$이므로 $0$이다. 곧 $p_A(\lambda_k) = p_D(\lambda_k) = 0$이다.

$f = \operatorname{ev}_{\mathbb{R}}^{-1}(p_A)$라 하면 옮긴 특성다항식의 (1)의 (iv)에 의해 모든 $k$에서 $f(\lambda_k) = p_A(\lambda_k) = 0$이다. 기저·닮음의 (5)의 (ii)에 의해 $p_A(D) = f(D) = \operatorname{diag}(f(\lambda_1), \dots, f(\lambda_n)) = \operatorname{diag}(0, \dots, 0)$이고, 대각화 가능의 정의에 의해 이 행렬의 모든 성분이 $0$이므로 $O$이다. 기저·닮음의 (5)의 (iii)에 의해 $p_A(A) = f(A) = S\operatorname{diag}(f(\lambda_1), \dots, f(\lambda_n))S^{-1} = S\,p_A(D)\,S^{-1}$이고, 행렬 곱의 성질의 (3)과 (B3)에 의해 $SOS^{-1} = O$이다.

**(3).** (i) 실수 $x$에 대하여 행렬의 (1), (6)에 의해
$$
A - xI_3 = \begin{pmatrix} -x & 0 & 1 \\ 1 & -x & 0 \\ 0 & 1 & -x \end{pmatrix}
$$
이다. [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에 의해
$$
\begin{aligned}
&\det(A - xI_3) \\
&\quad = (-x)\bigl((-x)(-x) - 1 \cdot 0\bigr) \\
&\qquad - 1\bigl(0 \cdot (-x) - 1 \cdot 1\bigr) \\
&\qquad + 0\bigl(0 \cdot 0 - (-x) \cdot 1\bigr) \\
&\quad = -x^3 + 1
\end{aligned}
$$
이다((K…)와 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). [[polynomial-function|다항함수]]의 (3)에 의해 $t^0 - t^3 = 1t^0 + 0t^1 + 0t^2 + (-1)t^3$의 $x$에서의 값도 $1 - x^3$이므로, 함수의 같음에 의해 $p_A = t^0 - t^3$이다.

(ii) 옮긴 특성다항식의 (1)의 (i)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_A) = 1 - X^3$이고, 대입의 (6)의 (ii), (iii)에 의해 $p_A(A) = I_3 - A^3$이다. 케일리–해밀턴의 (1)에 의해 이것은 $O$이므로 (B12)에 의해 $A^3 = I_3$이다.

(iii) 모든 실수 $x$에서 (K…)로 전개하면 $(1 - x)(1 + x + x^2) = 1 - x^3$이다. 또 $y = x + 2^{-1}$이라 하면 (K…)로 전개해 $1 + x + x^2 = yy + 3 \cdot 4^{-1}$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 $0 \le yy$이고, $0 < 3$과 $0 < 4$에서 (6)의 (i)과 (4)의 (i)에 의해 $0 < 3 \cdot 4^{-1}$이므로, (2)의 (iv)에 의해 $0 < 1 + x + x^2$이다. 따라서 $p_A(x) = 0$이면 (K10)에 의해 $1 - x = 0$, 곧 $x = 1$이고, 거꾸로 $p_A(1) = 1 - 1 = 0$이다. 고윳값과 특성다항식의 근의 (1)에 의해 $A$의 고윳값은 정확히 $1$이다.

$g = -(t^2 + t + t^0)$이라 하면 $g$는 다항함수이고(다항함수의 (1)) 모든 $x$에서 $\bigl((t - 1)g\bigr)(x) = -(x - 1)(x^2 + x + 1) = 1 - x^3$이므로 $p_A = (t - 1)g$이며, $g(1) = -3 \ne 0$이다. [[multiplicity-of-a-root|근의 중복도]]의 (1)에 의해 $p_A$에서 $1$의 중복도는 $1$이고, 대수적 중복도의 정의에 의해 $A$에서 $1$의 대수적 중복도는 $1$이다.

$A$가 완전히 인수분해된다고 하고 $r$, $\mu$, $m$이 $p_A$의 완전 인수분해라 하자. 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 모든 $\mu_j$는 $A$의 고윳값이므로 $1$이다. $\mu_1, \dots, \mu_r$은 서로 다른 실수의 열이므로([[roots-of-polynomial-function|다항함수의 근의 개수]]의 뜻) $r \ge 2$이면 $\mu_1 = 1 = \mu_2$가 서로 달라야 한다는 것과 어긋나고, $r = 1$이다. 그 항목의 (2)의 (iii)에 의해 $m_1$은 $1$의 대수적 중복도 $1$이고, (2)의 (i)에 의해 $m_1 = 3$이다. $1 \ne 3$이므로 모순이고, $A$는 완전히 인수분해되지 않는다.
:::

## 예시와 반례

:::example[세제곱이 단위행렬인 것을 직접 계산한 예]
(3)의 $A$에서 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Ae_1 = e_2$, $Ae_2 = e_3$, $Ae_3 = e_1$입니다(각각 $A$의 첫째, 둘째, 셋째 열). [[matrix-product|행렬의 곱]]의 (2)로 계산하면
$$
\begin{aligned}
A^2 = AA &= \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}, \\
A^3 = A^2 A &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 예컨대 $A^2A$의 $(1, 1)$ 성분은 $0 \cdot 0 + 1 \cdot 1 + 0 \cdot 0 = 1$이고 $(1, 3)$ 성분은 $0 \cdot 1 + 1 \cdot 0 + 0 \cdot 0 = 0$입니다. (3)의 (ii)가 정리에서 얻은 $A^3 = I_3$과 같습니다.
:::

:::example[인수의 곱으로 계산한 대각화 가능한 2 × 2 행렬]
$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$, $S = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $D = \operatorname{diag}(1, 3)$이면 $S^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$이고 $SDS^{-1} = \begin{pmatrix} 1 & 3 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix} = A$입니다. [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_A = (t - 1)(t - 3)$이므로, [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (1)의 (iii)과 (5)의 (ii)에 의해 $p_A(A) = (A - I_2)(A - 3I_2)$입니다. 계산하면
$$
\begin{pmatrix} 0 & 2 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} -2 & 2 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
$$
이고, (2)와 맞습니다.
:::

:::counterexample[다른 행렬의 특성다항식에 대입한 것이 영행렬이 아닌 예]
$p_{I_2}$는 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (4)에 의해 $(t - 1)^2$이고, 이것에 $I_2$를 대입하면 $(I_2 - I_2)^2 = O$입니다. 그러나 $B = \operatorname{diag}(1, 2)$를 대입하면 $p_{I_2}(B) = (B - I_2)^2 = \operatorname{diag}(0, 1)^2 = \operatorname{diag}(0, 1) \ne O$입니다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (8)). 정리는 행렬을 **그 행렬 자신의** 특성다항식에 대입한 것이 영행렬이라고 말합니다. $B$ 자신의 특성다항식 $p_B = (t - 1)(t - 2)$에 대입하면 $(B - I_2)(B - 2I_2) = \operatorname{diag}(0, 1)\operatorname{diag}(-1, 0) = O$입니다([[diagonalizable|대각화 가능]]의 (3)).
:::

## 확인 질문

:::check[대각합이 $0$이고 행렬식이 $-1$인 $2 \times 2$ 행렬 $A$의 $A^2$은 무엇인가?]
$I_2$입니다. (1)에 의해 $A^2 - 0A + (-1)I_2 = O$이므로 $A^2 = I_2$입니다. 예컨대 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$과 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이 그런 행렬입니다.
:::

:::check[(3)의 행렬 $A$에서 $A^{100}$은 무엇인가?]
$A$입니다. $100 = 3 \cdot 33 + 1$이고 (3)의 (ii)에 의해 $A^3 = I_3$이므로, [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii), (iv)에 의해 $A^{100} = A^{99}A = (A^3)^{33}A = (I_3)^{33}A = I_3 A = A$입니다.
:::
