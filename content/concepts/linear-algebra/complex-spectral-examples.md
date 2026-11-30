---
title: 복소 스펙트럼 정리의 예
title_en: Examples of the Complex Spectral Theorem
aliases: [유니터리 대각화의 예, 슈어 삼각화의 예, examples of unitary diagonalization, examples of Schur triangularization]
kind: proposition
field: linear-algebra
msc: ["15A18", "15A21"]
level: undergrad
summary: 실행렬 J 를 옮긴 회전행렬을 유니터리 대각화하고, 대각화 가능하지만 정규가 아닌 2 × 2 행렬의 위삼각 꼴을 구한다. 같은 고윳값이 둘인 3 × 3 에르미트 행렬과, 성분을 한 자리씩 돌리는 4 × 4 치환행렬을 유니터리 대각화한다.
requires: [determinant-over-a-commutative-ring, determinant-over-a-field, complex-field, complex-conjugate, square-root-exists, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, eigenvalue-over-a-field, characteristic-polynomial-over-a-field, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-complement, complex-orthonormal-examples, conjugate-transpose, complex-self-adjoint-map, unitary-matrix, change-of-orthonormal-basis-complex, normal-map, complex-schur-triangularization, complex-spectral-theorem, orthogonal-matrix, spectral-theorem]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices. 의 연습문제 6.1, p.150, 6.7 e), p.151. 6장 1절 Upper triangular (Schur) representation of an operator 의 둘째 Remark, p.164. 6장 2절 Spectral theorem for self-adjoint and normal operators 의 연습문제 2.10, p.170, 2.15, p.171. 3장 4절 Formal definition. Existence and uniqueness of the determinant 의 연습문제 4.2, p.89. 4장 1절 연습문제 1.3, p.104"
    checked: original
    note: "(1)은 출처 연습문제 2.10(p.170)이 직교 대각화하게 하는 회전행렬 R_α 에서 α = π/2 인 경우와 같은 대상이고, 출처 6장 1절의 둘째 Remark(p.164)는 같은 회전행렬(α ≠ kπ)이 실위삼각행렬과 unitarily equivalent 하지 않다고 적는다. (1)의 두 고유벡터는 출처 4장 연습문제 1.3(p.104)이 회전행렬의 고윳값과 고유벡터를 구하게 하는 것의 α = π/2 인 경우이다. (1)의 J 는 출처 5장 연습문제 6.1(p.150)이 A = UDU* 인 unitary U 와 대각행렬 D 를 찾게 하는 둘째 행렬 (0 −1; 1 0) 과 같은 행렬이고, (3)은 같은 연습문제의 셋째 행렬 (0 2 2; 2 0 2; 2 2 0)(고윳값 하나가 두 번 나오는 3 × 3 실대칭행렬)을 유니터리 대각화하는 것과 같은 발상이다. (2)는 출처 6장 연습문제 2.15 a)(p.171)가 복소 대칭행렬로 만들게 하는 것(대각화 가능하지만 직교하는 고유기저가 없는 2 × 2 행렬)과 같은 결론을 대칭이 아닌 행렬에서 본 것이고, 출처 5장 연습문제 6.7 e)(p.151)의 위삼각행렬처럼 대각화 가능하지만 유니터리 대각화 가능하지 않은 행렬이다. (4)의 P₀ 은 출처 3장 연습문제 4.2(p.89)의 치환행렬(각 행과 각 열에 1 이 하나씩 있는 0 과 1 의 행렬)의 하나이고, 확인 질문 '(4)의 $P_4$의 네제곱은 무엇인가?'는 그 연습문제의 c) 'P^N = I 인 N > 0 이 있다'를 이 행렬에서 본 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값 재계산, 낡은 문장 수정의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 유니터리 대각화는 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], 정규행렬은 [[normal-map|정규사상과 정규행렬]], 고윳값, 고유벡터, 대각화 가능, $\operatorname{diag}$, $\iota(A)$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]와 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것이다. $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다. $J$는 [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 실행렬이고, $f_1, \dots, f_4$는 [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)의 벡터이다. 아래의 $Q_J$, $B$, $Q_B$, $U_B$, $H_3$, $Q_3$, $P_0$, $P_4$, $Q_4$는 이 항목 안에서만 쓰는 이름이고, $(\sqrt{2})^{-1}$, $(\sqrt{3})^{-1}$, $(\sqrt{6})^{-1}$은 실수를 복소수로 읽은 것이다.

1. (회전 $\iota(J)$) $Q_J = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}$는 유니터리 행렬이고
   $$
   \iota(J) = Q_J \operatorname{diag}(i, -i)\, Q_J^*
   $$
   이다.
2. (정규가 아닌 행렬의 위삼각 꼴) $B = \begin{pmatrix} 1 & 1 \\ -1 - i & 2 \end{pmatrix}$라 하자.
   - (i) $(1, i)$는 $1 + i$에 속하고 $(1, 1 - i)$는 $2 - i$에 속하는 $B$의 고유벡터이다. $B$는 대각화 가능이지만, 이 두 벡터는 직교하지 않는다.
   - (ii) $Q_B = (\sqrt{2})^{-1} \begin{pmatrix} 1 & i \\ i & 1 \end{pmatrix}$는 유니터리 행렬이고, 위삼각행렬 $U_B = \begin{pmatrix} 1 + i & -i \\ 0 & 2 - i \end{pmatrix}$로 $B = Q_B U_B Q_B^*$이다.
   - (iii) $B$는 정규가 아니고, $\mathbb{C}^2$에는 $B$의 고유벡터로 된 정규직교 기저가 없다. $\det B = 3 + i = (1 + i)(2 - i)$이다.
3. (같은 고윳값이 둘인 $3 \times 3$ 에르미트 행렬) $H_3 = \begin{pmatrix} 2 & -i & -1 \\ i & 2 & -i \\ -1 & i & 2 \end{pmatrix}$이고 $v = (1, i, -1)$, $w_1 = (1, 0, 1)$, $w_2 = (1, -2i, -1)$이라 하자.
   - (i) $H_3$은 에르미트 행렬이다. $v$는 $4$에 속하고 $w_1$, $w_2$는 $1$에 속하는 $H_3$의 고유벡터이며, $v$, $w_1$, $w_2$는 직교하는 열이다. $1$에 대한 고유공간은 $\operatorname{span}_{\mathbb{C}}(v)^\perp$([[complex-orthogonal-complement|복소 내적공간의 직교 여공간]])이다.
   - (ii) 열이 차례로 $(\sqrt{3})^{-1} v$, $(\sqrt{2})^{-1} w_1$, $(\sqrt{6})^{-1} w_2$인 $Q_3$은 유니터리 행렬이고 $H_3 = Q_3 \operatorname{diag}(4, 1, 1)\, Q_3^*$이다.
   - (iii) $\det(H_3 - XI_3) = (4 - X)(1 - X)(1 - X)$이고, $H_3$의 고윳값은 정확히 $4$와 $1$이며 대수적 중복도는 각각 $1$과 $2$이다.
4. (성분을 한 자리씩 돌리는 행렬) 실행렬
   $$
   P_0 = \begin{pmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}
   $$
   과 $P_4 = \iota(P_0)$에 대하여 다음이 성립한다.
   - (i) 모든 $z \in \mathbb{C}^4$에서 $P_4 z = (z_4, z_1, z_2, z_3)$이다. $P_0$은 [[orthogonal-matrix|직교행렬]]이고 $P_4$는 유니터리 행렬이다.
   - (ii) $f_1$, $f_2$, $f_3$, $f_4$는 각각 $1$, $-i$, $-1$, $i$에 속하는 $P_4$의 고유벡터이다. 열이 차례로 $f_1, \dots, f_4$인 $Q_4$는 유니터리 행렬이고 $P_4 = Q_4 \operatorname{diag}(1, -i, -1, i)\, Q_4^*$이다.
   - (iii) $P_0$은 대칭행렬이 아니고, 따라서 실수 위에서 직교 대각화 가능하지 않다.
:::

:::english
The conjugate transpose, Hermitian and unitary matrices, unitary diagonalization, normal matrices, eigenvalues, eigenvectors, diagonalizability, $\operatorname{diag}$, $\iota(A)$, characteristic polynomials and algebraic multiplicities are as in the referenced entries, and $\mathbb{C}^n$ carries the standard inner product. $J$ is the real matrix of (1) in the examples of complex eigenvalues, and $f_1, \dots, f_4$ are the vectors of (2) in the examples of complex orthonormal bases. The names $Q_J$, $B$, $Q_B$, $U_B$, $H_3$, $Q_3$, $P_0$, $P_4$, $Q_4$ are local to this entry, and $(\sqrt{2})^{-1}$, $(\sqrt{3})^{-1}$, $(\sqrt{6})^{-1}$ are real numbers read as complex numbers.

1. (The rotation $\iota(J)$) $Q_J = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}$ is unitary and
   $$
   \iota(J) = Q_J \operatorname{diag}(i, -i)\, Q_J^*.
   $$
2. (Triangular form of a non-normal matrix) Let $B = \begin{pmatrix} 1 & 1 \\ -1 - i & 2 \end{pmatrix}$.
   - (i) $(1, i)$ is an eigenvector of $B$ for $1 + i$ and $(1, 1 - i)$ is an eigenvector for $2 - i$. $B$ is diagonalizable, but these two vectors are not orthogonal.
   - (ii) $Q_B = (\sqrt{2})^{-1} \begin{pmatrix} 1 & i \\ i & 1 \end{pmatrix}$ is unitary, and with the upper triangular matrix $U_B = \begin{pmatrix} 1 + i & -i \\ 0 & 2 - i \end{pmatrix}$ we have $B = Q_B U_B Q_B^*$.
   - (iii) $B$ is not normal, and $\mathbb{C}^2$ has no orthonormal basis of eigenvectors of $B$. Also $\det B = 3 + i = (1 + i)(2 - i)$.
3. (A $3 \times 3$ Hermitian matrix with a repeated eigenvalue) Let $H_3 = \begin{pmatrix} 2 & -i & -1 \\ i & 2 & -i \\ -1 & i & 2 \end{pmatrix}$, $v = (1, i, -1)$, $w_1 = (1, 0, 1)$, $w_2 = (1, -2i, -1)$.
   - (i) $H_3$ is Hermitian. $v$ is an eigenvector of $H_3$ for $4$, and $w_1$, $w_2$ are eigenvectors for $1$; $v$, $w_1$, $w_2$ form an orthogonal list. The eigenspace for $1$ is $\operatorname{span}_{\mathbb{C}}(v)^\perp$.
   - (ii) The matrix $Q_3$ whose columns are $(\sqrt{3})^{-1} v$, $(\sqrt{2})^{-1} w_1$, $(\sqrt{6})^{-1} w_2$ in this order is unitary, and $H_3 = Q_3 \operatorname{diag}(4, 1, 1)\, Q_3^*$.
   - (iii) $\det(H_3 - XI_3) = (4 - X)(1 - X)(1 - X)$; the eigenvalues of $H_3$ are exactly $4$ and $1$, with algebraic multiplicities $1$ and $2$.
4. (The matrix that shifts entries by one place) For the real matrix
   $$
   P_0 = \begin{pmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}
   $$
   and $P_4 = \iota(P_0)$ the following hold.
   - (i) $P_4 z = (z_4, z_1, z_2, z_3)$ for all $z \in \mathbb{C}^4$. $P_0$ is orthogonal and $P_4$ is unitary.
   - (ii) $f_1$, $f_2$, $f_3$, $f_4$ are eigenvectors of $P_4$ for $1$, $-i$, $-1$, $i$ respectively. The matrix $Q_4$ with columns $f_1, \dots, f_4$ in this order is unitary and $P_4 = Q_4 \operatorname{diag}(1, -i, -1, i)\, Q_4^*$.
   - (iii) $P_0$ is not symmetric, and hence it is not orthogonally diagonalizable over the reals.
:::

## 직관

이 항목은 단원의 세 정리를 작은 행렬에서 확인합니다. (1)의 $\iota(J)$는 실수 위에서는 고윳값이 없는 회전이지만, 복소수 위에서는 정규이므로 [[complex-spectral-theorem|복소 스펙트럼 정리]]대로 서로 직교하는 두 고유벡터로 대각화됩니다. (2)의 $B$는 고윳값이 서로 달라 대각화는 되지만 정규가 아니어서, 고유벡터들이 직교하지 않고 유니터리 행렬로는 위삼각 꼴까지만 갑니다. 그 위삼각 꼴의 대각선 위 성분 $-i$가 $0$이 아니라는 것이 정규가 아니라는 것과 같습니다.

(3)의 $H_3$은 같은 고윳값 $1$이 두 번 나오는 에르미트 행렬입니다. 그 고유공간은 평면이어서, 이 평면의 정규직교 기저는 $w_1$, $w_2$를 정규화한 것과 그 복소수배 말고도 많습니다. 그래서 유니터리 대각화의 $Q_3$은 둘째와 셋째 열의 방향까지 바꾸어 잡을 수 있습니다. $H_3$은 에르미트이므로 [[spectral-theorem-for-hermitian-and-unitary|자기수반사상과 유니터리 사상의 스펙트럼 정리]]대로 고윳값 $4$, $1$이 실수입니다. (4)의 $P_0$은 실직교행렬이지만 대칭이 아니어서 실수 위에서는 직교 대각화되지 않고, 복소수로 옮기면 이산 푸리에 기저로 유니터리 대각화됩니다. 고윳값은 $1$, $-i$, $-1$, $i$이고 모두 절댓값이 $1$입니다.

## 증명

:::idea
모두 성분마다 곱을 계산한다. 유니터리인지는 열이 정규직교인지로, 대각화는 정규직교 고유기저를 열로 하는 행렬로, 위삼각 꼴은 첫째 열이 고유벡터인 유니터리 행렬로 본다.
:::

:::hint
(2)에서 $Q_B$의 첫째 열은 $B$의 고유벡터를 정규화한 것입니다. 슈어 삼각화의 (2)의 둘째 문장을 써 보세요.
:::

:::proof
아래에서 "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "에르미트의 ($n$)"은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], "기저 바꿈의 ($n$)"은 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 번호이다. 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 성분마다 계산하고, 복소수의 계산은 [[complex-field|복소수체]]의 (1)의 체의 법칙과 (5)의 $ii = -1$, 켤레는 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{a + bi} = a - bi$로 한다. $\mathbb{C}^n$의 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의 $\langle z, w \rangle = \sum_k z_k \overline{w_k}$로 계산한다. 양의 실수 $a$의 제곱근은 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $(\sqrt{a})^2 = a$이고 $\sqrt{a} > 0$이므로, [[complex-inner-product-space|복소 내적공간]]의 (1)에 의해 벡터 $y$에서 $\langle (\sqrt{a})^{-1} y, (\sqrt{a})^{-1} y \rangle = a^{-1} \langle y, y \rangle$이다. 그래서 $\langle y, y \rangle = a$이면 $(\sqrt{a})^{-1} y$는 자기 자신과의 내적이 $1$이다. 이것을 (가)라 부른다. 열 하나하나가 이렇게 자기 자신과의 내적이 $1$이고 서로 다른 두 열의 내적이 $0$이면 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 정의에 의해 열들은 정규직교 열이고, 길이가 $n$이면 정규직교 기저의 (1)과 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^n$의 정규직교 기저이며, 유니터리의 (2)의 (라)에 의해 그 행렬은 유니터리 행렬이다. 이것을 (나)라 부른다.

**(1)의 증명.** $\iota(J) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이다. $\langle (1, -i), (1, i) \rangle = 1 + (-i)\overline{i} = 1 + (-i)(-i) = 1 - 1 = 0$이고, $\langle (1, -i), (1, -i) \rangle = 1 + (-i)i = 2$, $\langle (1, i), (1, i) \rangle = 1 + i(-i) = 2$이다. (가), (나)에 의해 $Q_J$의 두 열은 $\mathbb{C}^2$의 정규직교 기저이다. [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 (ii)에 의해 $(1, -i)$는 $i$에 속하고 $(1, i)$는 $-i$에 속하는 $\iota(J)$의 고유벡터이며, [[matrix-product-over-a-ring|환 위의 행렬의 곱]]의 (2)에 의해 그 실수배인 $Q_J$의 두 열도 각각 $i$, $-i$를 고윳값으로 한다. 기저 바꿈의 (4)의 (ii)에 의해 $Q_J$는 유니터리 행렬이고 등식이 성립한다.

**(2)의 증명.** (i) $B(1, i) = (1 + i,\ -1 - i + 2i) = (1 + i,\ -1 + i)$이고 $(1 + i)(1, i) = (1 + i,\ i + ii) = (1 + i,\ -1 + i)$이다. $B(1, 1 - i) = (2 - i,\ -1 - i + 2 - 2i) = (2 - i,\ 1 - 3i)$이고 $(2 - i)(1 - i) = 2 - 2i - i + ii = 1 - 3i$이다. 두 벡터는 $0$이 아니므로 고윳값의 정의에 의해 각각 그 수에 속하는 고유벡터이다. $1 + i \ne 2 - i$이므로 고윳값의 (6)에 의해 $B$는 대각화 가능이다. $\langle (1, i), (1, 1 - i) \rangle = 1 + i(1 + i) = 1 + i - 1 = i \ne 0$이므로 두 벡터는 직교하지 않는다.

(ii) $\mathbf{q}_1 = (\sqrt{2})^{-1}(1, i)$와 $\mathbf{q}_2 = (\sqrt{2})^{-1}(i, 1)$은 $\langle (1, i), (i, 1) \rangle = \overline{i} + i = 0$이고 $\langle (1, i), (1, i) \rangle = \langle (i, 1), (i, 1) \rangle = 2$이므로, (가), (나)에 의해 $\mathbb{C}^2$의 정규직교 기저이다. (i)과 곱의 (2)에 의해 $B\mathbf{q}_1 = (1 + i)\mathbf{q}_1 \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1)$이고, $B\mathbf{q}_2 \in \mathbb{C}^2 = \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \mathbf{q}_2)$이다. [[complex-schur-triangularization|슈어 삼각화]]의 (2)의 둘째 문장에 의해 $Q_B$는 유니터리 행렬이고 $U = Q_B^* B Q_B$는 위삼각행렬이며 $B = Q_B U Q_B^*$이다. 계산하면 $B(i, 1) = (1 + i,\ (-1 - i)i + 2) = (1 + i,\ 3 - i)$이고 켤레전치의 (1)에 의해 $Q_B^* = (\sqrt{2})^{-1} \begin{pmatrix} 1 & -i \\ -i & 1 \end{pmatrix}$이므로
$$
\begin{aligned}
u_{1,1} &= 2^{-1}\bigl((1 + i) - i(-1 + i)\bigr) \\
&= 1 + i, \\
u_{1,2} &= 2^{-1}\bigl((1 + i) - i(3 - i)\bigr) \\
&= -i, \\
u_{2,2} &= 2^{-1}\bigl(-i(1 + i) + (3 - i)\bigr) \\
&= 2 - i
\end{aligned}
$$
이고 $u_{2,1} = 2^{-1}\bigl(-i(1 + i) + (-1 + i)\bigr) = 0$이다. 곧 $U = U_B$이다.

(iii) $U_B$는 대각행렬이 아닌 위삼각행렬이므로 [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (4)의 마지막 문장에 의해 $B$는 정규가 아니고, 그 (4)의 (가)와 (다)가 같으므로 $\mathbb{C}^2$에는 $B$의 고유벡터로 된 정규직교 기저가 없다. 슈어 삼각화의 (3)에 의해 $\det B = (1 + i)(2 - i) = 2 - i + 2i - ii = 3 + i$이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)으로 계산한 $1 \cdot 2 - (-1 - i) \cdot 1 = 3 + i$와 같다.

**(3)의 증명.** (i) $H_3$의 대각성분 $2$는 실수이고 $(2, 1)$, $(3, 1)$, $(3, 2)$ 성분 $i$, $-1$, $i$는 각각 $(1, 2)$, $(1, 3)$, $(2, 3)$ 성분 $-i$, $-1$, $-i$의 켤레이므로, 에르미트의 (5)에 의해 $H_3$은 에르미트이다. 곱하면
$$
\begin{aligned}
H_3 v &= (2 + 1 + 1,\ i + 2i + i, \\
&\qquad -1 - 1 - 2) \\
&= (4,\ 4i,\ -4) = 4v
\end{aligned}
$$
이다. 또 $H_3 w_1 = (2 - 1,\ i - i,\ -1 + 2) = w_1$이고 $H_3 w_2 = (2 - 2 + 1,\ i - 4i + i,\ -1 + 2 - 2) = w_2$이다. 세 벡터는 $0$이 아니므로 고유벡터이다. 내적은 $\langle v, w_1 \rangle = 1 - 1 = 0$, $\langle v, w_2 \rangle = 1 + i \cdot 2i + 1 = 0$, $\langle w_1, w_2 \rangle = 1 - 1 = 0$이므로 직교하는 열이다.

$H_3 - I_3$의 $(j, k)$ 성분은 $v_j \overline{v_k}$이다(아홉 성분을 맞대어 보면 된다). 따라서 $(H_3 - I_3)z$의 $j$번째 값은 $v_j(z_1 \overline{v_1} + z_2 \overline{v_2} + z_3 \overline{v_3}) = v_j \langle z, v \rangle$이고, $v \ne 0$이므로 $(H_3 - I_3)z = 0$인 것은 정확히 $\langle z, v \rangle = 0$일 때이다. 고윳값의 (1)의 (i)과 (2)에 의해 $1$에 대한 고유공간은 $\{z : H_3 z = z\} = \{z : (H_3 - I_3)z = 0\}$이고, [[complex-orthogonal-complement|직교 여공간]]의 (1)의 마지막 문장에 의해 이것은 $\operatorname{span}_{\mathbb{C}}(v)^\perp$이다.

(ii) $\langle v, v \rangle = 1 + 1 + 1 = 3$, $\langle w_1, w_1 \rangle = 2$, $\langle w_2, w_2 \rangle = 1 + 4 + 1 = 6$이므로 (가), (나)에 의해 $Q_3$의 열은 $\mathbb{C}^3$의 정규직교 기저이다. (i)과 곱의 (2)에 의해 그 열들은 차례로 $4$, $1$, $1$에 속하는 고유벡터이므로, 기저 바꿈의 (4)의 (ii)에 의해 $Q_3$은 유니터리 행렬이고 등식이 성립한다.

(iii) $D = \operatorname{diag}(4, 1, 1)$은 위삼각행렬이고 (ii)에 의해 $H_3 = Q_3 D Q_3^*$이므로, 슈어 삼각화의 (3)에 의해 $\det(H_3 - XI_3) = (4 - X)(1 - X)(1 - X)$이고, 고윳값은 정확히 대각성분 $4$와 $1$이며, $4$와 $1$의 대수적 중복도는 대각성분에 나오는 횟수 $1$과 $2$이다.

**(4)의 증명.** (i) 곱의 (1)에 의해 $P_4 z = z_1 \mathbf{p}_1 + \cdots + z_4 \mathbf{p}_4$이고 열은 $\mathbf{p}_1 = e_2$, $\mathbf{p}_2 = e_3$, $\mathbf{p}_3 = e_4$, $\mathbf{p}_4 = e_1$이므로 $P_4 z = (z_4, z_1, z_2, z_3)$이다. $P_0^T$는 $P_0$의 행을 열로 하는 행렬이므로 $P_0^T P_0$의 $(j, k)$ 성분은 $P_0$의 $j$번째 열과 $k$번째 열의 성분끼리의 곱의 합이다. $P_0$의 네 열은 $e_2, e_3, e_4, e_1$이어서 서로 다른 두 열의 그 합은 $0$이고 같은 열이면 $1$이므로 $P_0^T P_0 = I_4$이다. 곧 $P_0$은 직교행렬이고, 유니터리의 (8)에 의해 $P_4$는 유니터리 행렬이다.

(ii) [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)의 $f_k$에 (i)을 쓰면
$$
\begin{aligned}
P_4 f_1 &= \tfrac{1}{2}(1, 1, 1, 1) = f_1, \\
P_4 f_2 &= \tfrac{1}{2}(-i, 1, i, -1) = (-i) f_2, \\
P_4 f_3 &= \tfrac{1}{2}(-1, 1, -1, 1) = (-1) f_3, \\
P_4 f_4 &= \tfrac{1}{2}(i, 1, -i, -1) = i f_4
\end{aligned}
$$
이다. 예컨대 $(-i) f_2 = \tfrac{1}{2}(-i,\ (-i)i,\ (-i)(-1),\ (-i)(-i)) = \tfrac{1}{2}(-i, 1, i, -1)$이다. 각 $f_k$는 $0$이 아니므로 고유벡터이다. 그 항목의 (1)과 (2)에 의해 $f_1, \dots, f_4$는 $\mathbb{C}^4$의 정규직교 기저이므로, 기저 바꿈의 (4)의 (ii)에 의해 $Q_4$는 유니터리 행렬이고 등식이 성립한다.

(iii) $P_0$의 $(1, 4)$ 성분은 $1$이고 $(4, 1)$ 성분은 $0$이므로 $P_0^T \ne P_0$이다. [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 곱의 (7)에 의해 $P_0$은 [[spectral-theorem|실스펙트럼 정리]]가 쓰는 $4 \times 4$ 행렬이고, 그 (3)의 (가)와 (나)가 같으므로 $P_0$은 직교 대각화 가능하지 않다. $\blacksquare$
:::

## 예시와 반례

:::example[(3)의 고유공간의 다른 정규직교 기저]
(3)의 $1$에 대한 고유공간 $E = \operatorname{span}_{\mathbb{C}}(v)^\perp$에서 $w_1$, $w_2$ 대신 $y_1 = (1, -i, 0)$을 잡아 봅시다. $\langle y_1, v \rangle = 1 + (-i)(-i) = 0$이므로 $y_1 \in E$입니다. $E$의 원소 $(a, b, c)$가 $y_1$과도 직교하려면 $a - ib - c = 0$이고 $a + ib = 0$이어야 하므로 $b = ia$, $c = 2a$이고, $y_2 = (1, i, 2)$가 그런 벡터입니다. $\langle y_1, y_1 \rangle = 2$, $\langle y_2, y_2 \rangle = 6$이므로 $(\sqrt{3})^{-1} v$, $(\sqrt{2})^{-1} y_1$, $(\sqrt{6})^{-1} y_2$를 열로 하는 행렬도 유니터리 행렬이고, $H_3$을 같은 $\operatorname{diag}(4, 1, 1)$로 대각화합니다. $y_1$은 $w_1$의 복소수배도 $w_2$의 복소수배도 아니므로, 같은 고윳값이 두 번 나오는 이 행렬에서는 [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (1)의 기저를 벡터에 복소수를 곱하는 것 말고도 방향까지 바꾸어 잡을 수 있습니다.
:::

:::counterexample[(2)의 B 에서 고유벡터를 열로 하는 행렬]
(2)의 고유벡터를 정규화한 $(\sqrt{2})^{-1}(1, i)$와 $(\sqrt{3})^{-1}(1, 1 - i)$를 열로 하는 행렬 $S$를 생각합니다. $(1, 1 - i)$와 자기 자신의 내적은 $1 + (1 - i)(1 + i) = 3$이므로 두 열은 단위벡터이지만, (2)의 (i)에서 본 대로 두 열의 내적은 $(\sqrt{2})^{-1}(\sqrt{3})^{-1} i \ne 0$입니다. 그래서 [[unitary-matrix|유니터리 행렬]]의 (2)의 (라)에 의해 $S$는 유니터리 행렬이 아닙니다. 한편 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det S = (\sqrt{2})^{-1}(\sqrt{3})^{-1}(1 - i) - (\sqrt{2})^{-1} i\, (\sqrt{3})^{-1} = (\sqrt{2})^{-1}(\sqrt{3})^{-1}(1 - 2i) \ne 0$이므로 [[determinant-over-a-field|체 위의 행렬식]]의 (4)에 의해 $S$는 가역이고, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (5)에 의해 $B = S \operatorname{diag}(1 + i, 2 - i) S^{-1}$입니다. 이것은 대각화이지만 유니터리 대각화가 아닙니다.
:::

## 확인 질문

:::check[(4)의 $P_4$의 네제곱은 무엇인가?]
$I_4$입니다. (4)의 (i)을 네 번 쓰면 $z$가 $(z_4, z_1, z_2, z_3)$, $(z_3, z_4, z_1, z_2)$, $(z_2, z_3, z_4, z_1)$, $(z_1, z_2, z_3, z_4)$로 차례로 옮겨지므로 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)에 의해 모든 $z$에서 $(P_4 P_4 P_4 P_4) z = z = I_4 z$이고, 그 (2)에 의해 이 곱은 $I_4$입니다. (4)의 (ii)로 보아도 고윳값 $1$, $-i$, $-1$, $i$의 네제곱이 모두 $1$입니다.
:::

:::check[(1)의 $Q_J$의 열의 순서를 바꾼 행렬로도 $\iota(J)$를 유니터리 대각화할 수 있는가?]
있습니다. 열이 차례로 $(\sqrt{2})^{-1}(1, i)$, $(\sqrt{2})^{-1}(1, -i)$인 행렬도 그 열들이 $\mathbb{C}^2$의 정규직교 기저이고 각각 $-i$, $i$에 속하는 고유벡터이므로, [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 (4)의 (ii)에 의해 유니터리 행렬이고 $\iota(J)$를 $\operatorname{diag}(-i, i)$로 대각화합니다. 대각행렬의 성분의 순서는 열의 순서를 따릅니다.
:::
