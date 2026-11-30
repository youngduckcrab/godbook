---
title: 복소 고윳값의 예
title_en: Examples of Complex Eigenvalues
aliases: [ι(J) 의 대각화, 복소 대칭행렬의 예, complex eigenvalue examples]
kind: proposition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 실수 위에서 고윳값이 없는 회전 J 를 복소수로 옮기면 고윳값 i, −i 로 대각화되고, 대각성분이 i 인 위삼각행렬과 영이 아닌 복소 대칭행렬 (1 i; i −1) 은 복소수 위에서도 대각화되지 않으며, 고윳값이 3, 1 ± i 인 3 × 3 실행렬은 복소수 위에서만 대각화된다는 것을 계산으로 보인다.
requires: [function, ring, ring-basic-properties, field, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, determinant-over-a-commutative-ring, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, complex-roots-of-characteristic-polynomial]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "2장 7절 연습문제 7.13, p.68; 4장 1절 연습문제 1.3, p.104; 2절 Diagonalization, 2.7.2 Complex eigenvalues, p.113; 2.7.3 A non-diagonalizable matrix 와 각주 5, pp.113–114; 2절 연습문제 2.12, p.115; 6장 2절 연습문제 2.15, p.171"
    checked: original
    note: "(1)의 J 는 출처 4장 연습문제 1.3(p.104, 회전행렬의 고윳값과 고유벡터를 구하고 그것이 실수일 필요가 없다는 문제)의 α = π/2 인 경우와 같은 대상이다. (3)은 출처 2.7.2(p.113)의 예와 같은 발상(실행렬의 복소 고윳값의 고유벡터를 구하고 그 켤레로 켤레 고윳값의 고유벡터를 얻는다)이고, 출처의 행렬은 2 × 2 인 (1 2; −2 1) 이다. (2)와 (4)에서 대각화되지 않음을 보이는 논증(대각화되면 대각행렬이 고윳값 하나의 상수배 단위행렬이어서 원래 행렬도 그렇게 된다)은 출처 2.7.3 의 각주 5(p.114, 그 기저에서 단위행렬을 행렬로 갖는 사상은 항등사상뿐이라 A 는 대각화될 수 없다)와 같은 발상이다. (4)의 M 은 출처 2장 연습문제 7.13(p.68)의 행렬 (1 i; i −1) 과 같은 행렬이다(그 문제는 Ran A 와 Ker A 를 구해 관계를 묻는다 — 둘 다 (1, i) 가 생성하고, (4)의 고유공간과 같다). (4)의 행렬은 출처 6장 연습문제 2.15 b)(p.171, 대각화되지 않는 2 × 2 복소 대칭행렬을 만들라는 문제)의 한 답이고, M² = O 이므로 출처 4장 연습문제 2.12(p.115, 영이 아닌 멱영행렬은 대각화되지 않는다)의 한 경우이기도 하다. 반례 '대각성분이 실수인 위삼각행렬'의 행렬 (1 1; 0 1) 은 출처 2.7.3(p.113)의 행렬과 같다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 특성다항식·제곱 재계산, 출처의 차수 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
고윳값, 고유벡터, 대각화 가능은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, 실행렬은 $F = \mathbb{R}$에서, 복소 행렬은 $F = \mathbb{C}$에서 말한다. 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것이고, $\iota(A)$와 $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이다.

1. (회전 $J$) 실행렬 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$에 대하여 다음이 성립한다.
   - (i) $\det(J - XI_2) = X^2 + 1$이고 $J$는 실고윳값을 갖지 않으며, 실수 위에서 대각화 가능이 아니다.
   - (ii) $\det(\iota(J) - XI_2) = (X - i)(X + i)$이고 $\iota(J)$의 고윳값은 $i$와 $-i$이며 대수적 중복도는 둘 다 $1$이다. $(1, -i)$는 $i$에 속하는 고유벡터, $(1, i)$는 $-i$에 속하는 고유벡터이다.
   - (iii) $S = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}$는 가역이고 $\iota(J) = S\operatorname{diag}(i, -i)S^{-1}$이다. 따라서 $\iota(J)$는 복소수 위에서 대각화 가능이다.
2. (대각화되지 않는 위삼각행렬) $U = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix}$의 고윳값은 $i$뿐이고 그 대수적 중복도는 $2$이며, $i$에 대한 고유공간은 $e_1$이 생성한다. $U$는 대각화 가능이 아니다.
3. (복소수 위에서만 대각화되는 실행렬) 실행렬 $A = \begin{pmatrix} 1 & -1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$에 대하여
   $$
   \begin{aligned}
   &\det(\iota(A) - XI_3) \\
   &\quad = -(X - (1 + i)) \\
   &\qquad \cdot (X - (1 - i))(X - 3)
   \end{aligned}
   $$
   이다. $(1, -i, 0)$, $(1, i, 0)$, $e_3$은 각각 $1 + i$, $1 - i$, $3$에 속하는 $\iota(A)$의 고유벡터이고, $\iota(A)$는 복소수 위에서 대각화 가능이다. $A$의 실고윳값은 $3$뿐이고 $A$는 실수 위에서 대각화 가능이 아니다.
4. (복소 대칭행렬) $M = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$은 $M^T = M$이고, $\det(M - XI_2) = X^2$이며, 고윳값은 $0$뿐이고 그 대수적 중복도는 $2$이다. $MM = O$이고 $M \ne O$이며, $M$은 대각화 가능이 아니다. $0$에 대한 고유공간은 $(1, i)$가 생성한다.
:::

:::english
Eigenvalues, eigenvectors and diagonalizability are those of eigenvalues over a field, taken over $F = \mathbb{R}$ for real matrices and over $F = \mathbb{C}$ for complex matrices. Characteristic polynomials and algebraic multiplicities are those of the characteristic polynomial over a field, and $\iota(A)$ and $\operatorname{diag}$ are those of the matrix-over-a-ring entry.

1. (The rotation $J$) For the real matrix $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ the following hold.
   - (i) $\det(J - XI_2) = X^2 + 1$, $J$ has no real eigenvalue, and $J$ is not diagonalizable over the reals.
   - (ii) $\det(\iota(J) - XI_2) = (X - i)(X + i)$, the eigenvalues of $\iota(J)$ are $i$ and $-i$, both with algebraic multiplicity $1$. $(1, -i)$ is an eigenvector belonging to $i$, and $(1, i)$ is an eigenvector belonging to $-i$.
   - (iii) $S = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}$ is invertible and $\iota(J) = S\operatorname{diag}(i, -i)S^{-1}$. Hence $\iota(J)$ is diagonalizable over the complex numbers.
2. (A non-diagonalizable upper triangular matrix) The only eigenvalue of $U = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix}$ is $i$, its algebraic multiplicity is $2$, and the eigenspace for $i$ is spanned by $e_1$. $U$ is not diagonalizable.
3. (A real matrix diagonalizable only over the complex numbers) For the real matrix $A = \begin{pmatrix} 1 & -1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 3 \end{pmatrix}$,
   $$
   \begin{aligned}
   &\det(\iota(A) - XI_3) \\
   &\quad = -(X - (1 + i)) \\
   &\qquad \cdot (X - (1 - i))(X - 3).
   \end{aligned}
   $$
   The vectors $(1, -i, 0)$, $(1, i, 0)$, $e_3$ are eigenvectors of $\iota(A)$ belonging to $1 + i$, $1 - i$, $3$ respectively, and $\iota(A)$ is diagonalizable over the complex numbers. The only real eigenvalue of $A$ is $3$, and $A$ is not diagonalizable over the reals.
4. (A complex symmetric matrix) $M = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ satisfies $M^T = M$, $\det(M - XI_2) = X^2$, its only eigenvalue is $0$ with algebraic multiplicity $2$, $MM = O$ and $M \ne O$, and $M$ is not diagonalizable. The eigenspace for $0$ is spanned by $(1, i)$.
:::

## 직관

네 예는 복소수로 넓혔을 때 무엇이 해결되고 무엇이 남는지를 보여 줍니다. (1)은 실수 위에서 고윳값이 아예 없던 회전이 복소수 위에서는 서로 다른 두 고윳값을 얻어 대각화되는 경우입니다. (3)은 같은 일이 실고윳값을 하나 가진 $3 \times 3$ 실행렬에서 일어나는 경우이고, 고윳값 $1 + i$의 고유벡터의 켤레가 $1 - i$의 고유벡터가 됩니다.

복소수가 해결하는 것은 고윳값이 있느냐이고, 고유벡터가 충분하냐는 그대로 남습니다. 비유하면 열쇠 구멍(고윳값)은 모두 생겼지만 열쇠(고유벡터)가 모자랄 수 있는 것과 같습니다. 열쇠 구멍이 특성다항식의 근에, 열쇠의 개수가 고유공간의 차원에, 모든 문이 열리는 것이 대각화에 해당합니다. (2)와 (4)는 고윳값이 하나이고 그 대수적 중복도가 $2$인데 고유공간은 $1$차원이라 대각화되지 않는 예입니다. 둘 다 대각화되면 대각행렬이 그 고윳값의 상수배 단위행렬이어야 하는데, 그러면 원래 행렬도 상수배 단위행렬이 되어야 한다는 데서 막힙니다.

(4)는 실수 위의 대칭행렬과 모양이 같은 복소 대칭행렬입니다. 실대칭행렬은 선형대수 3 의 스펙트럼 정리로 늘 대각화되지만, 성분이 복소수이면 $M^T = M$만으로는 대각화가 보장되지 않습니다.

## 증명

:::idea
특성다항식은 $2 \times 2$ 식과 첫째 열 전개로 계산하고, 고유벡터는 곱을 직접 계산해 확인한다. 대각화되지 않음은 "대각화되면 대각행렬의 대각성분은 고윳값이다"에서 귀류로 보인다.
:::

:::hint
$U = SDS^{-1}$이고 $D$가 대각행렬이면 $D$의 대각성분은 $U$의 고윳값이므로 모두 $i$이다. 그러면 $D = iI_2$이다.
:::

:::proof
**쓰는 사실.** 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2)(첫째 열 전개)와 (3)($2 \times 2$)으로 계산한다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]를 "고윳값 항목", [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]를 "특성다항식 항목"이라 부른다. 복소수의 계산은 [[complex-field]]의 (1), (5)($ii = -1$)와 읽는 약속 (3)으로 한다.

*대각화되지 않음을 보이는 보조 사실.* $F$가 체이고 $B \in M_{n \times n}(F)$의 고윳값이 $\lambda$뿐이며 $B \ne \lambda I_n$이면 $B$는 대각화 가능이 아니다. 실제로 $B = SDS^{-1}$이고 $S$가 가역, $D$가 대각행렬이라 하자(고윳값 항목의 (5)). 고윳값 항목의 (7)에 의해 $D$의 고윳값은 $B$의 고윳값과 같고, 같은 항목의 (8)에 의해 $D$의 각 대각성분은 $D$의 고윳값이므로 모두 $\lambda$이다. 따라서 $D = \lambda I_n$이고 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (4)와 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해 $B = S(\lambda I_n)S^{-1} = \lambda SS^{-1} = \lambda I_n$이 되어 가정과 어긋난다.

**(1)의 증명.** (i) $\det(J - XI_2) = (0 - X)(0 - X) - 1 \cdot (-1) = X^2 + 1$이다. 실수 $x$에서 $x^2 \ge 0$이고 $0 < 1$이므로 $x^2 + 1 > 0$이다([[order-properties-of-reals|실수의 순서 성질]]의 (5)와 (2)). 따라서 근이 없고 특성다항식 항목의 (3)에 의해 실고윳값이 없다. $J$가 대각화 가능이면 고윳값 항목의 (5)에 의해 고유벡터로 된 $\mathbb{R}^2$의 기저가 있어야 하는데, 고윳값이 없으므로 고유벡터도 없고 기저의 첫 항이 있을 수 없다.

(ii) 같은 계산으로 $\det(\iota(J) - XI_2) = X^2 + 1$이고, $(X - i)(X + i) = X^2 + iX - iX - i^2 = X^2 + 1$이다. 이것은 $(-1)^2(X - c_1)(X - c_2)$에서 $c_1 = i$, $c_2 = -i$인 꼴이므로 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (2)에 의해 고윳값은 $i$, $-i$이고 대수적 중복도는 각각 $1$이다($i \ne -i$). $\iota(J)(1, -i) = (0 \cdot 1 + (-1)(-i), 1 \cdot 1 + 0) = (i, 1)$이고 $i(1, -i) = (i, -i^2) = (i, 1)$이다. $\iota(J)(1, i) = (-i, 1)$이고 $(-i)(1, i) = (-i, -i^2) = (-i, 1)$이다. 두 벡터는 $0$이 아니다.

(iii) $S$의 열은 서로 다른 고윳값에 속하는 고유벡터이므로 고윳값 항목의 (3)의 (ii)에 의해 일차독립이고, 체 위의 가역행렬의 (4)에 의해 $S$는 가역이다. 고윳값 항목의 (5)에 의해 $\iota(J) = S\operatorname{diag}(i, -i)S^{-1}$이다.

**(2)의 증명.** $U$는 위삼각행렬이므로 특성다항식 항목의 (4)에 의해 $\det(U - XI_2) = (-1)^2(X - i)(X - i)$이고 고윳값은 $i$뿐이며, 같은 항목의 (7)의 (iii)에 의해 대수적 중복도는 $2$이다. $(U - iI_2)z = (z_2, 0)$이므로 고유공간은 $z_2 = 0$인 $z$ 전체, 곧 $\{z_1 e_1 : z_1 \in \mathbb{C}\}$이다. $U \ne iI_2$($(1, 2)$ 성분이 $1$)이므로 보조 사실에 의해 대각화 가능이 아니다.

**(3)의 증명.** $\iota(A) - XI_3$의 첫째 열은 $1 - X$, $1$, $0$이다. 첫째 열 전개에서 $(1, 1)$ 소행렬은 $\begin{pmatrix} 1 - X & 0 \\ 0 & 3 - X \end{pmatrix}$, $(2, 1)$ 소행렬은 $\begin{pmatrix} -1 & 0 \\ 0 & 3 - X \end{pmatrix}$이므로
$$
\begin{aligned}
&\det(\iota(A) - XI_3) \\
&\quad = (1 - X)(1 - X)(3 - X) \\
&\qquad - 1 \cdot \bigl(-(3 - X)\bigr) \\
&\quad = (3 - X)\bigl(X^2 - 2X + 2\bigr)
\end{aligned}
$$
이다. $(X - (1 + i))(X - (1 - i)) = X^2 - 2X + (1 + i)(1 - i) = X^2 - 2X + 2$이고 $3 - X = (-1)(X - 3)$이므로 진술의 식이 나온다. 이것은 $(-1)^3(X - c_1)(X - c_2)(X - c_3)$ 꼴이므로 복소 행렬과 복소 선형사상의 고윳값의 (2)에 의해 $\iota(A)$의 고윳값은 정확히 $1 + i$, $1 - i$, $3$이다. $\iota(A)(1, -i, 0) = (1 + i, 1 - i, 0)$이고 $(1 + i)(1, -i, 0) = (1 + i, -i - i^2, 0) = (1 + i, 1 - i, 0)$이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (4)에 의해 켤레 $(1, i, 0)$은 $1 - i$에 속하는 고유벡터이고, $\iota(A)e_3 = (0, 0, 3) = 3e_3$이다. 세 고윳값이 서로 다르므로 고윳값 항목의 (6)에 의해 $\iota(A)$는 대각화 가능이다. 실행렬을 옮긴 복소 행렬의 고윳값의 (3)에 의해 실수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\iota(\lambda)$가 $1 + i$, $1 - i$, $3$ 가운데 하나일 때이고, 허수부가 $0$인 것은 $3$뿐이므로 $A$의 실고윳값은 $3$뿐이다. $A \ne 3I_3$이므로 보조 사실에 의해 $A$는 실수 위에서 대각화 가능이 아니다.

**(4)의 증명.** 성분을 비교하면 $M^T = M$이다. $\det(M - XI_2) = (1 - X)(-1 - X) - i \cdot i = (X^2 - 1) + 1 = X^2$이므로, $(-1)^2(X - 0)(X - 0)$ 꼴에서 복소 행렬과 복소 선형사상의 고윳값의 (2)에 의해 고윳값은 $0$뿐이고 대수적 중복도는 $2$이다. $MM$의 성분은 $1 \cdot 1 + i \cdot i = 0$, $1 \cdot i + i(-1) = 0$, $i \cdot 1 + (-1)i = 0$, $i \cdot i + (-1)(-1) = 0$이므로 $MM = O$이다. $M \ne O = 0I_2$이므로 보조 사실에 의해 대각화 가능이 아니다. $Mz = 0$은 $z_1 + iz_2 = 0$과 $iz_1 - z_2 = 0$이고, 둘째 식은 첫째 식에 $i$를 곱한 것이므로 $z_1 = -iz_2$와 같다. 따라서 고유공간은 $z_2(-i, 1)$ 꼴 전체이고, $(-i, 1) = -i(1, i)$이므로 $(1, i)$가 생성한다. $\blacksquare$
:::

## 예시와 반례

:::example[실행렬 J 의 특성다항식의 복소수 근과 견주기]
복소수 강의의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]은 $J$의 특성다항식의 복소수 근을 $\pm i$로 구했지만, 그 강의에는 복소 벡터공간이 없어 고유벡터를 말할 수 없었다. (1)의 (ii)는 그 두 수가 $\iota(J)$의 고윳값이고 $(1, -i)$, $(1, i)$가 고유벡터라는 것을 보인다. 이것은 [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)가 말하는 일치의 한 예이다. 두 고유벡터가 서로의 켤레인 것은 그 항목의 (4)와 맞는다.
:::

:::counterexample[대각성분이 실수인 위삼각행렬]
(2)의 대각화되지 않음은 고윳값이 실수가 아니어서 생긴 일이 아니다. 실행렬 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$을 복소수로 옮겨도 고윳값이 $1$뿐이고 $\iota$로 옮긴 행렬이 $I_2$가 아니므로, 같은 보조 사실에 의해 복소수 위에서도 대각화 가능이 아니다. 복소수로 넓히면 고윳값은 늘 생기지만, 고유벡터로 된 기저가 늘 생기는 것은 아니다.
:::

## 확인 질문

:::check[(1)의 $\iota(J)$에서 $\iota(J)^2$은 무엇이고, 그 고윳값은 무엇인가?]
$\iota(J)\iota(J) = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I_2$이다. $-I_2$는 대각행렬이므로 고윳값 항목의 (8)에 의해 고윳값은 $-1$뿐이다. 이것은 $i^2 = (-i)^2 = -1$과 맞는다.
:::

:::check[(4)의 $M$에 대하여 $(1, i)$와 $(i, -1)$은 같은 고유공간에 드는가?]
든다. $(i, -1) = i(1, i)$이므로 $(1, i)$가 생성하는 고유공간에 들고, 직접 $M(i, -1) = (i - i, i \cdot i + 1) = (0, 0)$이다.
:::
