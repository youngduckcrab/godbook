---
written_by: Claude
status: reviewed
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 2절 Diagonalization, 연습문제 2.2 (p.114)"
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, II Similarity, II.1 Definition and Examples 의 연습문제(닮음은 계수와 행렬식을 보존하는가, 그 역은), src/jc/jc2.tex:996–1021"
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 연습문제(t² = t 인 사영의 최소다항식), src/jc/jc4.tex:1444–1480"
added: 2026-11-30
---

:::exercise[3 × 3 복소 행렬의 첫째 열 전개]
복소 행렬

$$
M = \begin{pmatrix} 1 & i & 0 \\ 0 & 2 & 1 \\ i & 0 & 1 \end{pmatrix}
$$

을 생각하자.

1. 첫째 열 전개로 $\det M$을 계산하라.
2. $\det(iM)$과 $\det \overline{M}$을 $M$의 성분을 다시 전개하지 않고 구하라.
3. $M$은 가역인가?
:::

:::solution
행렬식, 소행렬, 첫째 열 전개는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이고, $\mathbb{C}$는 체이므로([[complex-field]]의 (1)) 단위원을 갖는 가환환이다.

**(1)** 가환환 위의 행렬식의 (2)에 의해

$$
\begin{aligned}
\det M = {}&(-1)^{2}\, m_{1,1} \det M^{(1,1)} \\
&+ (-1)^{3}\, m_{2,1} \det M^{(2,1)} \\
&+ (-1)^{4}\, m_{3,1} \det M^{(3,1)}
\end{aligned}
$$

이다. $m_{2,1} = 0$이므로 둘째 항은 $0$이다([[ring-basic-properties|환의 기본 성질]]의 (1)). 같은 항목의 (1)의 (i)에 의해 $M^{(1,1)}$은 $M$의 둘째·셋째 행과 둘째·셋째 열의 성분으로, $M^{(3,1)}$은 첫째·둘째 행과 둘째·셋째 열의 성분으로 이루어진다.

$$
\begin{aligned}
M^{(1,1)} &= \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}, \\
M^{(3,1)} &= \begin{pmatrix} i & 0 \\ 2 & 1 \end{pmatrix}
\end{aligned}
$$

같은 항목의 (3)에 의해 $\det M^{(1,1)} = 2 \cdot 1 - 0 \cdot 1 = 2$이고 $\det M^{(3,1)} = i \cdot 1 - 2 \cdot 0 = i$이다. $(-1)^2 = (-1)^4 = 1$이므로

$$
\det M = 1 \cdot 2 + i \cdot i = 2 - 1 = 1
$$

이다.

**(2)** [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (iii)에 의해 $\det(iM) = i^3 \det M = i^3$이고, $i^3 = (ii)i = -i$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i), [[complex-field]]의 (5)). 가환환 위의 행렬식의 (4)에 의해 $\det \overline{M} = \overline{\det M} = \overline{1} = 1$이다.

**(3)** 가역이다. $\det M = 1 \ne 0$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $M$은 가역이고 $\det(M^{-1}) = 1$이다.
:::

:::exercise[2 × 2 행렬의 특성다항식의 계수]
$F$가 체라 하자.

1. $A \in M_{2 \times 2}(F)$이면 $F[X]$에서

   $$
   \begin{aligned}
   &\det(A - XI_2) \\
   &\quad = X^2 - (a_{1,1} + a_{2,2})X \\
   &\qquad + (a_{1,1}a_{2,2} - a_{1,2}a_{2,1})
   \end{aligned}
   $$

   임을 보여라.
2. 복소 행렬 $A = \begin{pmatrix} 1 + i & 1 \\ -i & 0 \end{pmatrix}$의 특성다항식을 구하고, 고윳값과 각 고윳값에 속하는 고유벡터 하나를 구하라. $A$는 대각화 가능인가?
:::

:::solution
특성다항식 $\det(A - XI_n)$은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것이고, $F[X]$의 계산과 읽는 약속은 [[polynomial-ring|다항식환]]의 (1), (3)의 (iv)의 것이다. 고윳값, 고유벡터, 대각화 가능은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다.

**(1)** 특성다항식의 정의에 의해 $A - XI_2$의 성분은 $(1,1)$: $a_{1,1} - X$, $(1,2)$: $a_{1,2}$, $(2,1)$: $a_{2,1}$, $(2,2)$: $a_{2,2} - X$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)을 가환환 $F[X]$에 쓰면

$$
\begin{aligned}
&\det(A - XI_2) \\
&\quad = (a_{1,1} - X)(a_{2,2} - X) - a_{2,1}a_{1,2}
\end{aligned}
$$

이다. 가환환 $F[X]$에서 분배법칙([[ring-basic-properties|환의 기본 성질]]의 (3), (4))으로 전개하면 $(a_{1,1} - X)(a_{2,2} - X) = a_{1,1}a_{2,2} - a_{1,1}X - a_{2,2}X + XX$이고, $XX = X^2$이며([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (1)), 상수 다항식끼리의 곱과 합은 $F$에서 계산한 뒤 옮긴 것이다(다항식환의 (3)의 (i), (iv)). 정리하면 구하는 식이 나온다.

**(2)** $a_{1,1} + a_{2,2} = 1 + i$이고 $a_{1,1}a_{2,2} - a_{1,2}a_{2,1} = 0 - 1 \cdot (-i) = i$이므로, (1)에 의해 $A$의 특성다항식은 $f = X^2 - (1 + i)X + i$이다. 전개하면 $(X - 1)(X - i) = X^2 - iX - X + i = f$이다. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 복소수 $\lambda$에서 $f(\lambda) = (\lambda - 1)(\lambda - i)$이고, 체 $\mathbb{C}$는 정역이므로([[field|가역원과 체]]의 (3)) $f(\lambda) = 0$인 것은 정확히 $\lambda = 1$이거나 $\lambda = i$일 때이다. 특성다항식의 (3)에 의해 $A$의 고윳값은 정확히 $1$과 $i$이다.

고유벡터: $Ax = (x_1 + ix_1 + x_2,\ -ix_1)$이다. $x = (1, -i)$이면 $Ax = (1 + i - i,\ -i) = (1, -i) = 1 \cdot x$이고, $x = (1, -1)$이면 $Ax = (1 + i - 1,\ -i) = (i, -i) = i(1, -1)$이다. 두 벡터는 영벡터가 아니므로 각각 $1$, $i$에 속하는 고유벡터이다. 고윳값의 열 $1, i$는 서로 다르고 길이가 $2$이므로, 고윳값의 (6)에 의해 $A$는 대각화 가능이다.
:::

:::exercise[곱해서 자기 자신이 되는 정사각행렬]
$F$가 체이고 $n$이 자연수이며 $A \in M_{n \times n}(F)$가 $AA = A$를 만족한다고 하자.

1. $A$의 고윳값은 모두 $0$이거나 $1$임을 보여라.
2. $\det A$는 $0$이거나 $1$이고, $\det A = 1$인 것은 정확히 $A = I_n$일 때임을 보여라.
3. $A \ne O$이고 $A \ne I_n$이면 $0$과 $1$이 둘 다 $A$의 고윳값임을 보여라.
4. $n = 2$이고 $A \ne O$, $A \ne I_2$이면 $\det(A - XI_2) = X^2 - X$임을 보여라.
:::

:::solution
고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 행렬식은 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 것이다. 체는 정역이고([[field|가역원과 체]]의 (3)), [[integral-domain|영인자와 정역]]의 (5)에 의해 정역의 원소 $a$가 $aa = a$이면 $a = 0$이거나 $a = 1$이다.

**쓰는 사실 (가).** $A$가 가역이면 $A = I_n$이다. 곱의 (4)와 (3), 가역행렬의 (1)에 의해 $A = I_n A = (A^{-1}A)A = A^{-1}(AA) = A^{-1}A = I_n$이기 때문이다.

**(1)** $\lambda$가 고윳값이고 $v$가 $\lambda$에 속하는 고유벡터라 하자. 곱의 (3)과 (2)에 의해

$$
\begin{aligned}
Av &= (AA)v = A(Av) \\
&= A(\lambda v) = \lambda(Av) \\
&= \lambda(\lambda v) = (\lambda\lambda)v
\end{aligned}
$$

이다(마지막 등식은 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (ii)). $Av = \lambda v$이므로 $(\lambda\lambda)v = \lambda v$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iv)에 의해 $(\lambda\lambda - \lambda)v = (\lambda\lambda)v - \lambda v = 0$이다. $v \ne 0$이므로 같은 항목의 (1)의 (ii)에 의해 $\lambda\lambda - \lambda = 0$, 곧 $\lambda\lambda = \lambda$이다. 따라서 $\lambda = 0$이거나 $\lambda = 1$이다.

**(2)** 행렬식의 (3)에 의해 $\det A = \det(AA) = \det A \cdot \det A$이므로 $\det A = 0$이거나 $\det A = 1$이다. $\det A = 1$이면 $1 \ne 0$이므로 행렬식의 (4)에 의해 $A$는 가역이고, (가)에 의해 $A = I_n$이다. 거꾸로 $A = I_n$이면 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det A = 1$이다.

**(3)** 고윳값의 (2)에 의해, $c \in F$가 $A$의 고윳값이 아닌 것은 정확히 $A - cI_n$이 가역일 때이다. $0$이 고윳값이 아니라면 $A - 0I_n = A$가 가역이어서($0I_n = O$는 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)의 벡터공간 $M_{n \times n}(F)$에서 체 위의 벡터공간의 (1)의 (i)) (가)에 의해 $A = I_n$이 되어 가정과 어긋난다. $1$이 고윳값이 아니라면 $C = A - I_n$이 가역이다. 곱의 (4)에 의해 $AC = AA - AI_n = A - A = O$이므로

$$
\begin{aligned}
A &= AI_n = A(CC^{-1}) \\
&= (AC)C^{-1} = OC^{-1} = O
\end{aligned}
$$

이 되어 가정과 어긋난다. 따라서 $0$과 $1$은 둘 다 고윳값이다.

**(4)** 문제 2의 (1)에 의해 $f = \det(A - XI_2)$는 $t = a_{1,1} + a_{2,2}$, $d = a_{1,1}a_{2,2} - a_{1,2}a_{2,1}$에 대하여 $f = X^2 - tX + d$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $d = \det A$이고, $A \ne I_2$이므로 (2)에 의해 $d = 0$이다. (3)에 의해 $1$은 고윳값이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (3)에 의해 $f(1) = 0$이고, [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $f(1) = 1 - t + 0$이므로 $t = 1$이다. 따라서 $f = X^2 - X$이다.
:::

:::exercise[켤레 행렬의 특성다항식]
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자. 켤레를 취하는 함수 $\mathbb{C} \to \mathbb{C}$를 $\gamma$로 쓰고, $f \in \mathbb{C}[X]$의 계수를 $\gamma$로 옮긴 다항식을 $f^{\gamma}$로 쓴다.

1. $\det(\overline{A} - XI_n) = \bigl(\det(A - XI_n)\bigr)^{\gamma}$임을 보여라.
2. 복소수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\overline{\lambda}$가 $\overline{A}$의 고윳값일 때이고, $A$에서 $\lambda$의 대수적 중복도와 $\overline{A}$에서 $\overline{\lambda}$의 대수적 중복도가 같음을 보여라.
3. $v$가 $\lambda$에 속하는 $A$의 고유벡터이면 $\overline{v}$는 $\overline{\lambda}$에 속하는 $\overline{A}$의 고유벡터임을 보여라.
:::

:::solution
$\overline{A}$, $\overline{v}$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 것이고, $f^{\gamma}$와 계수 사상은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. [[complex-conjugate]]의 (6)과 (1)에 의해 $\gamma$는 $1$을 $1$로 보내는 환 동형사상이고 $\gamma \circ \gamma$는 항등함수이다.

**(1)** $\psi : \mathbb{C}[X] \to \mathbb{C}[X]$를 $\gamma$의 계수 사상, 곧 $\psi(f) = f^{\gamma}$라 하자. 대입 준동형의 (3)에 의해 $\psi$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 $\overline{c}$로, $X$를 $X$로 보낸다. $A - XI_n$의 $(j, k)$ 성분은 $j = k$이면 $a_{j,j} - X$, $j \ne k$이면 $a_{j,k}$이므로, $\psi$가 뺄셈을 지키는 것([[ring-homomorphism|환 준동형]]의 (1))에 의해 그 상은 $j = k$이면 $\overline{a_{j,j}} - X$, $j \ne k$이면 $\overline{a_{j,k}}$이다. 이것은 $\overline{A} - XI_n$의 $(j, k)$ 성분이다. 곧 환 위의 행렬의 (6)의 뜻에서 $\psi(A - XI_n) = \overline{A} - XI_n$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 가환환 $\mathbb{C}[X]$와 $\psi$에 쓰면

$$
\begin{aligned}
\det(\overline{A} - XI_n) &= \det \psi(A - XI_n) \\
&= \psi\bigl(\det(A - XI_n)\bigr)
\end{aligned}
$$

이다.

**(2)** $f = \det(A - XI_n)$으로 두면 (1)에 의해 $\overline{A}$의 특성다항식은 $f^{\gamma}$이다. 대입 준동형의 (5)에 의해 $\gamma(f(\lambda)) = f^{\gamma}(\overline{\lambda})$이고, $\gamma$는 단사이므로 $f(\lambda) = 0$인 것은 정확히 $f^{\gamma}(\overline{\lambda}) = 0$일 때이다. 특성다항식의 (3)에 의해 첫 문장이 나온다.

대수적 중복도: $0$ 이상인 정수 $l$에 대하여 $\mathbb{C}[X]$에서 $(X - \lambda)^l \mid f$이면, 대입 준동형의 (3)의 (iii)에 의해 $((X - \lambda)^l)^{\gamma} \mid f^{\gamma}$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)에 의해 $((X - \lambda)^l)^{\gamma} = (X - \overline{\lambda})^l$이다. 거꾸로 $(X - \overline{\lambda})^l \mid f^{\gamma}$이면 같은 이유로 $(X - \lambda)^l \mid (f^{\gamma})^{\gamma}$이고, 대입 준동형의 (4)에 의해 $(f^{\gamma})^{\gamma} = f^{\gamma \circ \gamma} = f$이다($\overline{\overline{\lambda}} = \lambda$). 곧 두 나누어떨어짐이 정확히 같은 $l$에서 성립하므로, 특성다항식의 (7)의 (i)에 의해 두 대수적 중복도는 같다.

**(3)** 고유벡터의 정의에 의해 $Av = \lambda v$이고 $v \ne 0$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)과 환 위의 행렬의 (6)의 (ii)에 의해

$$
\overline{A}\,\overline{v} = \overline{Av} = \overline{\lambda v} = \overline{\lambda}\,\overline{v}
$$

이고, 환 위의 행렬의 (6)의 (iv)에 의해 $\overline{v} \ne \overline{0} = 0$이다. 따라서 $\overline{v}$는 $\overline{\lambda}$에 속하는 $\overline{A}$의 고유벡터이다.
:::

:::exercise[곱하는 순서를 바꾼 두 행렬의 고윳값]
$F$가 체이고 $n$이 자연수이며 $A, B \in M_{n \times n}(F)$라 하자.

1. $0$이 $AB$의 고윳값인 것은 정확히 $0$이 $BA$의 고윳값일 때임을 보여라.
2. $\lambda \ne 0$이 $AB$의 고윳값이면 $\lambda$는 $BA$의 고윳값임을 보여라. 이것으로 $AB$와 $BA$의 고윳값이 같음을 보여라.
3. $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이고 $A$가 가역이면 $AB$와 $BA$의 특성다항식이 같음을 보여라.
:::

:::solution
고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식은 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 것이다.

**(1)** $M \in M_{n \times n}(F)$이면 $0I_n = O$이므로($M_{n \times n}(F)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)에 의해 벡터공간이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (i)) $M - 0I_n = M$이다. 고윳값의 (2)에 의해 $0$이 $M$의 고윳값인 것은 정확히 $M$이 가역이 아닐 때이고, 행렬식의 (4)에 의해 정확히 $\det M = 0$일 때이다. 행렬식의 (3)에 의해 $\det(AB) = \det(BA)$이므로, $0$이 $AB$의 고윳값인 것과 $BA$의 고윳값인 것은 같다.

**(2)** $v$가 $\lambda$에 속하는 $AB$의 고유벡터라 하자. 곧 $(AB)v = \lambda v$이고 $v \ne 0$이다. $w = Bv$로 두자. $w = 0$이라면 곱의 (3)과 (2)에 의해 $\lambda v = A(Bv) = A0 = 0$이고, $\lambda \ne 0$이므로 체 위의 벡터공간의 (1)의 (ii)에 의해 $v = 0$이 되어 어긋난다. 따라서 $w \ne 0$이고, 곱의 (3)과 (2)에 의해

$$
\begin{aligned}
(BA)w &= B(A(Bv)) = B(\lambda v) \\
&= \lambda(Bv) = \lambda w
\end{aligned}
$$

이므로 $\lambda$는 $BA$의 고윳값이다.

$A$와 $B$의 자리를 바꾸어 (2)를 쓰면 $0$이 아닌 $BA$의 고윳값은 $AB$의 고윳값이다. 이것과 (1)에 의해 $F$의 원소 $c$가 $AB$의 고윳값인 것은 정확히 $c$가 $BA$의 고윳값일 때이다.

**(3)** 곱의 (3), (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해

$$
\begin{aligned}
A^{-1}(AB)A &= (A^{-1}A)(BA) \\
&= I_n(BA) = BA
\end{aligned}
$$

이다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (5)를 $Q = A$에 쓰면 $\det(BA - XI_n) = \det(A^{-1}(AB)A - XI_n) = \det(AB - XI_n)$이다.
:::

:::exercise[곱하는 순서를 바꾼 두 행렬이 닮지 않는 예]
복소 행렬

$$
A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$

에 대하여 $AB$와 $BA$를 계산하고, 둘의 특성다항식이 같지만 $AB$와 $BA$가 닮지 않았음을 보여라. 문제 5의 (3)의 가정 가운데 이 예에서 깨진 것은 무엇인가?
:::

:::solution
곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 계산하고, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다.

**계산.** $AB$의 성분은 $(1,1)$: $1 \cdot 0 + 0 \cdot 0 = 0$, $(1,2)$: $1 \cdot 1 + 0 \cdot 0 = 1$, $(2,1)$: $0$, $(2,2)$: $0$이고, $BA$의 성분은 $(1,1)$: $0 \cdot 1 + 1 \cdot 0 = 0$, $(1,2)$: $0 \cdot 0 + 1 \cdot 0 = 0$, $(2,1)$: $0$, $(2,2)$: $0$이다. 곧

$$
AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad BA = O
$$

이다.

**특성다항식.** 문제 2의 (1)에 의해 $AB$의 특성다항식은 $X^2 - (0 + 0)X + (0 \cdot 0 - 1 \cdot 0) = X^2$이고, $BA = O$의 특성다항식도 $X^2 - 0X + 0 = X^2$이다.

**닮지 않았다.** 가역인 $Q \in M_{2 \times 2}(\mathbb{C})$가 무엇이든 곱의 (4)에 의해 $Q^{-1}(BA)Q = Q^{-1}OQ = O$이다. $AB \ne O$이므로 $AB = Q^{-1}(BA)Q$인 가역 $Q$는 없고, 닮음의 정의에 의해 $AB$는 $BA$와 닮지 않았다. 닮음은 동치관계이므로(닮음의 (7)) $BA$도 $AB$와 닮지 않았다.

**깨진 가정.** $A$의 둘째 열은 영벡터이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 열 $e_1, 0$은 일차종속이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 (가)와 (바)에 의해 $A$는 가역이 아니다. 같은 까닭으로 $B$도 가역이 아니다(첫째 열이 영벡터이다). 따라서 문제 5의 (3)의 "$A$가 가역"이 깨져 있다. 이 예에서 두 특성다항식은 그래도 같지만, 가역인 $A$로 $BA = A^{-1}(AB)A$라고 쓸 수는 없고 실제로 닮지 않았다.
:::
