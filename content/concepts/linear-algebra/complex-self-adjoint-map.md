---
title: 복소 자기수반사상과 에르미트 행렬
title_en: Self-Adjoint Maps on Complex Inner Product Spaces and Hermitian Matrices
aliases: [복소 자기수반사상, 자기수반사상, 에르미트 행렬, 에르미트, self-adjoint map, self-adjoint operator, Hermitian matrix, Hermitian operator]
kind: definition
field: linear-algebra
msc: ["15A04", "15B57"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 ℂ-선형사상 T 가 T* = T 이면 자기수반이라 하고, 복소 정사각행렬 A 가 A* = A 이면 에르미트 행렬이라 한다. T 가 자기수반인 것은 모든 x 에서 ⟨Tx, x⟩ 가 실수일 때이고, 행렬의 사상이나 정규직교 기저에 관한 행렬로 보면 에르미트 행렬일 때이다. 에르미트 행렬의 대각성분은 실수이고, 자기수반사상의 합과 실수배는 자기수반이지만 실수가 아닌 복소수배는 아니다. 실행렬을 옮긴 것이 에르미트인 것은 그 실행렬이 대칭일 때이다.
requires: [complex-field, complex-conjugate, vector-space-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, complex-inner-product-space, standard-complex-inner-product, complex-polarization-identity, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-adjoint-map, self-adjoint-map, complex-eigenvalue-examples]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 6장 2절 Spectral theorem for self-adjoint and normal operators 의 첫머리, Theorem 2.1 의 증명과 Remark, p.166; 2절 연습문제 2.1, p.169, 2.7, 2.8, p.170, 2.15, p.171. 7장 1절 1.3 Quadratic forms on Cⁿ 의 Lemma 1.1, Lemma 1.2, p.199; 1절 연습문제 1.4, p.200. 5장 4.2절 Theorem 4.1 뒤, p.138; 5절 연습문제 5.3, p.145
    checked: original
    note: "정의는 출처 6장 2절 첫머리(p.166)의 'an operator is called self-adjoint if A = A*' 와 'a matrix satisfying A* = A is called a Hermitian matrix' 이다. 출처는 사상에는 self-adjoint, 행렬에는 Hermitian 을 쓰는 관행을 따르겠다고 적고, 이 항목도 그렇게 나눴다. (2)의 정방향은 출처 7장 1.3절(p.199)의 (Ax, x) = (x, A*x) = (x, Ax) = \\overline{(Ax, x)} 계산(PDF 그림으로 확인)이고, 역방향은 출처 Lemma 1.1(p.199)이다. 출처는 Lemma 1.1 의 증명을 연습문제 1.4(p.200)로 두고 Lemma 1.2 의 극화 항등식이나 (A(x + zy), x + zy) 를 쓰라고 힌트를 준다. 이 항목은 선형사상의 복소 극화 항등식 항목의 (3)으로 증명했다. (5)의 '위삼각인 에르미트 행렬은 대각행렬이고 대각성분이 실수' 는 출처 Theorem 2.1 의 증명(p.166)이 'an upper triangular matrix is self-adjoint if and only if it is a diagonal matrix with real entries' 라고 적는 것의 한 방향이다. (6)의 합은 출처 연습문제 2.1 d)(p.169), 곱이 자기수반일 조건은 연습문제 2.7 a)(p.170)와 같은 물음이다. (7)의 A*A 가 에르미트라는 것은 출처 연습문제 2.8 a)(p.170)이다. (7)의 ⟨(R*∘R)x, x⟩ = ⟨Rx, Rx⟩ 는 출처 5장 Theorem 4.1 뒤(p.138)와 5장 연습문제 5.3(p.145)이 적는 ‖Ax‖² = (Ax, Ax) = (A*Ax, x) 와 같은 식이다. 반례 '에르미트가 아닌 복소 대칭행렬'은 출처 6장 2절의 Remark(p.166)가 복소 대칭행렬에서는 Theorem 2.2 의 결론이 성립하지 않는다고 적고 연습문제 2.15(p.171)가 그런 예를 만들게 하는 것과 같은 대상(복소 대칭행렬)을 다룬다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 증명의 x/y 오식 대조, 실행렬 경계의 설명 문장). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $L(V, V)$와 그 연산, 영사상 $o$, $T_A$, $[T]$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 것이다. $T$가 **자기수반사상**(self-adjoint map)인 것은 정확히 $T^* = T$일 때이고, 이때 "$T$는 자기수반이다"라고도 한다. 이 이름은 [[self-adjoint-map|자기수반사상]]의 실내적공간 위의 자기수반사상과 같은 말이지만, 이 항목의 $T$는 복소 내적공간 위의 $\mathbb{C}$-선형사상이다.

$n$이 자연수일 때 $A \in M_{n \times n}(\mathbb{C})$가 **에르미트 행렬**(Hermitian matrix)인 것은 정확히 $A^* = A$일 때이고, 이때 "$A$는 에르미트이다"라고도 한다. $A^*$는 [[conjugate-transpose|켤레전치]]이다.

다음이 성립한다. 아래에서 $n$은 자연수이고, $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다.

1. (내적으로 쓴 판정) $T$가 자기수반인 것은 정확히 모든 $x, y \in V$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$일 때이다.
2. (자기 자신과의 내적) $T$가 자기수반인 것은 정확히 모든 $x \in V$에서 $\langle Tx, x \rangle$가 실수인 복소수일 때이다.
3. (행렬의 사상) $A \in M_{n \times n}(\mathbb{C})$이면 다음 넷은 서로 동치이다. (i) $T_A : \mathbb{C}^n \to \mathbb{C}^n$이 자기수반이다. (ii) $A$가 에르미트이다. (iii) 모든 $z, w \in \mathbb{C}^n$에서 $\langle Az, w \rangle = \langle z, Aw \rangle$이다. (iv) 모든 $z \in \mathbb{C}^n$에서 $\langle Az, z \rangle$가 실수인 복소수이다. 따라서 $R \in L(\mathbb{C}^n, \mathbb{C}^n)$이 자기수반인 것은 정확히 그 행렬 $[R]$가 에르미트일 때이다.
4. (정규직교 기저에 관한 행렬) $\mathcal{B} = b_1, \dots, b_n$이 $V$의 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]이면, $T$가 자기수반인 것은 정확히 [[matrix-in-bases-over-a-field|기저에 관한 행렬]] $[T]_{\mathcal{B}}$가 에르미트일 때이다.
5. (에르미트 행렬의 성분) $A \in M_{n \times n}(\mathbb{C})$가 에르미트인 것은 정확히 모든 $j, k \in \{1, \dots, n\}$에서 $a_{k,j} = \overline{a_{j,k}}$일 때이다. 에르미트 행렬의 대각성분은 모두 실수인 복소수이다. 특히 다음이 성립한다.
   - (i) $1 \times 1$ 행렬 $(a)$가 에르미트인 것은 정확히 $a$가 실수인 복소수일 때이다.
   - (ii) $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$가 에르미트인 것은 정확히 $a$와 $d$가 실수인 복소수이고 $c = \overline{b}$일 때이다.
   - (iii) 대각행렬 $\operatorname{diag}(d_1, \dots, d_n)$이 에르미트인 것은 정확히 모든 $d_k$가 실수인 복소수일 때이다.
   - (iv) 위삼각행렬인 에르미트 행렬은 대각행렬이고, 그 대각성분은 실수인 복소수이다.
6. (합, 실수배, 합성) $T_1, T_2 \in L(V, V)$가 자기수반이고 $c$가 실수이면 $T_1 + T_2$와 $c T_1$은 자기수반이다. $i_V$와 영사상 $o \in L(V, V)$는 자기수반이다. $T_1 \circ T_2$가 자기수반인 것은 정확히 $T_1 \circ T_2 = T_2 \circ T_1$일 때이다. $T$가 자기수반이고 $T \ne o$이며 $\alpha \in \mathbb{C}$이면, $\alpha T$가 자기수반인 것은 정확히 $\alpha$가 실수인 복소수일 때이다. 행렬로는, $A, B \in M_{n \times n}(\mathbb{C})$가 에르미트이고 $c$가 실수이면 $A + B$와 $cA$는 에르미트이고, $I_n$과 $n \times n$ 영행렬은 에르미트이며, $AB$가 에르미트인 것은 정확히 $AB = BA$일 때이다.
7. (수반사상과의 합성) $W$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $R \in L(V, W)$이면 $R^* \circ R \in L(V, V)$와 $R \circ R^* \in L(W, W)$는 자기수반이고, 모든 $x \in V$에서 $\langle (R^* \circ R) x, x \rangle = \langle Rx, Rx \rangle$이다. 행렬로는, $m$이 자연수이고 $A \in M_{m \times n}(\mathbb{C})$이면 $A^* A$와 $AA^*$는 에르미트이다.
8. (실수의 경우) $A_0 \in M_{n \times n}(\mathbb{R})$이고 $\iota(A_0)$가 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 복소수로 옮긴 행렬이면, $\iota(A_0)$가 에르미트인 것은 정확히 $A_0$가 [[self-adjoint-map|자기수반사상]]의 뜻에서 대칭행렬일 때, 곧 $A_0^T = A_0$일 때이다. 또 복소 행렬 $M \in M_{n \times n}(\mathbb{C})$가 $\overline{M} = M$이면, $M$이 에르미트인 것은 정확히 $M^T = M$일 때이다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$, and let $T \in L(V, V)$. The reading convention is that of complex inner product spaces. $L(V, V)$ with its operations, the zero map $o$, $T_A$ and $[T]$ are those of matrices and linear maps over a field, and $T^*$ is the adjoint between complex inner product spaces. $T$ is a **self-adjoint map** exactly when $T^* = T$; we also say "$T$ is self-adjoint". The name is the same as that of self-adjoint maps on real inner product spaces, but here $T$ is a $\mathbb{C}$-linear map on a complex inner product space.

For a natural number $n$, $A \in M_{n \times n}(\mathbb{C})$ is a **Hermitian matrix** exactly when $A^* = A$; we also say "$A$ is Hermitian". Here $A^*$ is the conjugate transpose.

The following hold, where $n$ is a natural number and $\mathbb{C}^n$ carries the standard inner product.

1. (Criterion by inner products) $T$ is self-adjoint exactly when $\langle Tx, y \rangle = \langle x, Ty \rangle$ for all $x, y \in V$.
2. (Inner product with itself) $T$ is self-adjoint exactly when $\langle Tx, x \rangle$ is a real complex number for every $x \in V$.
3. (Maps of matrices) For $A \in M_{n \times n}(\mathbb{C})$ the following four are equivalent. (i) $T_A : \mathbb{C}^n \to \mathbb{C}^n$ is self-adjoint. (ii) $A$ is Hermitian. (iii) $\langle Az, w \rangle = \langle z, Aw \rangle$ for all $z, w \in \mathbb{C}^n$. (iv) $\langle Az, z \rangle$ is a real complex number for all $z \in \mathbb{C}^n$. Hence $R \in L(\mathbb{C}^n, \mathbb{C}^n)$ is self-adjoint exactly when its matrix $[R]$ is Hermitian.
4. (Matrices with respect to orthonormal bases) If $\mathcal{B} = b_1, \dots, b_n$ is an orthonormal basis of $V$, then $T$ is self-adjoint exactly when the matrix $[T]_{\mathcal{B}}$ with respect to the basis is Hermitian.
5. (Entries of Hermitian matrices) $A \in M_{n \times n}(\mathbb{C})$ is Hermitian exactly when $a_{k,j} = \overline{a_{j,k}}$ for all $j, k \in \{1, \dots, n\}$. All diagonal entries of a Hermitian matrix are real complex numbers. In particular:
   - (i) A $1 \times 1$ matrix $(a)$ is Hermitian exactly when $a$ is a real complex number.
   - (ii) $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ is Hermitian exactly when $a$ and $d$ are real complex numbers and $c = \overline{b}$.
   - (iii) A diagonal matrix $\operatorname{diag}(d_1, \dots, d_n)$ is Hermitian exactly when every $d_k$ is a real complex number.
   - (iv) An upper triangular Hermitian matrix is diagonal, and its diagonal entries are real complex numbers.
6. (Sums, real multiples, compositions) If $T_1, T_2 \in L(V, V)$ are self-adjoint and $c$ is a real number, then $T_1 + T_2$ and $c T_1$ are self-adjoint. $i_V$ and the zero map $o \in L(V, V)$ are self-adjoint. $T_1 \circ T_2$ is self-adjoint exactly when $T_1 \circ T_2 = T_2 \circ T_1$. If $T$ is self-adjoint, $T \ne o$ and $\alpha \in \mathbb{C}$, then $\alpha T$ is self-adjoint exactly when $\alpha$ is a real complex number. For matrices: if $A, B \in M_{n \times n}(\mathbb{C})$ are Hermitian and $c$ is real, then $A + B$ and $cA$ are Hermitian; $I_n$ and the $n \times n$ zero matrix are Hermitian; and $AB$ is Hermitian exactly when $AB = BA$.
7. (Composition with the adjoint) If $W$ is a complex inner product space finite-dimensional over $\mathbb{C}$ and $R \in L(V, W)$, then $R^* \circ R \in L(V, V)$ and $R \circ R^* \in L(W, W)$ are self-adjoint, and $\langle (R^* \circ R) x, x \rangle = \langle Rx, Rx \rangle$ for all $x \in V$. For matrices: if $m$ is a natural number and $A \in M_{m \times n}(\mathbb{C})$, then $A^* A$ and $AA^*$ are Hermitian.
8. (The real case) If $A_0 \in M_{n \times n}(\mathbb{R})$ and $\iota(A_0)$ is the transferred complex matrix of item (8) of matrices over a ring, then $\iota(A_0)$ is Hermitian exactly when $A_0$ is a symmetric matrix in the sense of self-adjoint maps, that is, $A_0^T = A_0$. Moreover, if a complex matrix $M \in M_{n \times n}(\mathbb{C})$ satisfies $\overline{M} = M$, then $M$ is Hermitian exactly when $M^T = M$.
:::

## 직관

자기수반사상은 내적 안에서 어느 자리에 두어도 같은 사상, 곧 수반사상이 자기 자신인 사상입니다. 실내적공간의 [[self-adjoint-map|자기수반사상]]과 같은 정의이고, 정규직교 기저에서의 행렬로 보면 대칭행렬 대신 에르미트 행렬, 곧 전치하고 켤레를 붙여도 그대로인 행렬이 됩니다((4)). 그래서 에르미트 행렬의 대각성분은 켤레를 붙여도 그대로인 수, 곧 실수입니다((5)).

복소수에서 새로 생기는 판정이 (2)입니다. 실내적공간에서는 $\langle Tx, x \rangle$가 언제나 실수이므로 이런 판정이 없습니다. 복소 내적공간에서 $T$가 자기수반이면 $\langle Tx, x \rangle$는 자기 켤레와 같아 실수이고, 거꾸로 모든 $\langle Tx, x \rangle$가 실수이면 $\langle T^* x, x \rangle$가 $\langle Tx, x \rangle$의 켤레, 곧 $\langle Tx, x \rangle$ 자신이 되어 [[complex-polarization-identity|복소 극화 항등식]]으로 $T^* = T$가 나옵니다. 비유하면 자기수반사상은 "어느 방향으로 재어도 실숫값만 내는 저울"입니다. 극화 항등식이 모든 $x$에서의 눈금 $\langle Tx, x \rangle$로 사상 전체를 정한다는 것이 이 비유가 판정이 되는 까닭입니다.

같은 까닭으로 자기수반사상에 $i$를 곱하면 자기수반이 아닙니다($T \ne o$일 때). $\langle (iT)x, x \rangle = i \langle Tx, x \rangle$는 $\langle Tx, x \rangle \ne 0$인 $x$에서 실수가 아닙니다. 또 실수에서는 대칭행렬이 자기수반의 행렬이었지만, 복소수에서는 성분이 실수가 아닌 대칭행렬이 에르미트가 아닐 수 있습니다(아래 반례).

## 성질의 증명

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "사상의 ($n$)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙을 쓰고, 복소수 $c$가 실수인 복소수인 것은 켤레의 (4)에 의해 정확히 $\overline{c} = c$일 때이다.

**(1)의 증명.** $T^* = T$이면 수반사상의 정의에 의해 $\langle Tx, y \rangle = \langle x, T^* y \rangle = \langle x, Ty \rangle$이다. 거꾸로 모든 $x$, $y$에서 $\langle Tx, y \rangle = \langle x, Ty \rangle$이면 함수 $T : V \to V$가 $T$의 수반사상의 정의를 만족하므로, 수반의 (1)의 유일성에 의해 $T^* = T$이다.

**(2)의 증명.** $T$가 자기수반이면 (1)과 내적의 조건 (i)에 의해 $\langle Tx, x \rangle = \langle x, Tx \rangle = \overline{\langle Tx, x \rangle}$이므로 $\langle Tx, x \rangle$는 실수인 복소수이다. 거꾸로 모든 $x$에서 $\langle Tx, x \rangle$가 실수인 복소수라 하자. 내적의 조건 (i)과 수반사상의 정의에 의해 $\langle T^* x, x \rangle = \overline{\langle x, T^* x \rangle} = \overline{\langle Tx, x \rangle} = \langle Tx, x \rangle$이다. 수반의 (1)에 의해 $T^*$와 $T$는 둘 다 $V$에서 $V$로의 $\mathbb{C}$-선형사상이므로, [[complex-polarization-identity|선형사상의 복소 극화 항등식]]의 (3)에 의해 $T^* = T$이다.

**(3)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (6)과 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 $\mathbb{C}^n$은 유한차원 복소 내적공간이고, 사상의 (3)의 (i)에 의해 $T_A \in L(\mathbb{C}^n, \mathbb{C}^n)$이다. 수반의 (4)에 의해 $(T_A)^* = T_{A^*}$이고, 사상의 (3)의 (iii)에 의해 $T_{A^*} = T_A$인 것은 정확히 $A^* = A$일 때이다. 따라서 (i)과 (ii)는 동치이다. $T_A z = Az$이므로 (i)과 (iii)의 동치는 (1)을 $T_A$에 쓴 것이고, (i)과 (iv)의 동치는 (2)를 $T_A$에 쓴 것이다. 마지막 문장은 사상의 (4)의 $R = T_{[R]}$에 (i)과 (ii)의 동치를 쓴 것이다.

**(4)의 증명.** 수반의 (5)의 (ii)에 의해 $[T^*]_{\mathcal{B}} = ([T]_{\mathcal{B}})^*$이다. $T^* = T$이면 $[T]_{\mathcal{B}}^* = [T^*]_{\mathcal{B}} = [T]_{\mathcal{B}}$이다. 거꾸로 $([T]_{\mathcal{B}})^* = [T]_{\mathcal{B}}$이면 $[T^*]_{\mathcal{B}} = [T]_{\mathcal{B}}$이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (3)의 마지막 문장에 의해 $T^* = T$이다.

**(5)의 증명.** 켤레전치의 (1)에 의해 $(A^*)_{k,j} = \overline{a_{j,k}}$이므로, [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 $A^* = A$인 것은 정확히 모든 $j$, $k$에서 $\overline{a_{j,k}} = a_{k,j}$일 때이다. $j = k$로 두면 $\overline{a_{k,k}} = a_{k,k}$이므로 대각성분은 실수인 복소수이다.

(i) $n = 1$이면 조건은 $\overline{a} = a$ 하나이다. (ii) $n = 2$이면 네 쌍 $(j, k)$의 조건은 $\overline{a} = a$, $\overline{d} = d$, $c = \overline{b}$, $b = \overline{c}$이고, 켤레의 (1)의 $\overline{\overline{b}} = b$에 의해 셋째와 넷째는 같은 조건이다. (iii) $j \ne k$이면 두 성분이 $0$이고 켤레의 (4)와 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\overline{0} = 0$이므로 조건이 성립한다. 남는 조건은 $\overline{d_k} = d_k$이다. (iv) $A$가 위삼각이고 에르미트이며 $j < k$이면 $k > j$이므로 $a_{k,j} = 0$이고, $a_{j,k} = \overline{a_{k,j}} = \overline{0} = 0$이다. 따라서 $A$는 대각행렬이고, 대각성분이 실수인 복소수라는 것은 앞에서 보였다.

**(6)의 증명.** 수반의 (3)의 (i)에 의해 $(T_1 + T_2)^* = T_1^* + T_2^* = T_1 + T_2$이다. 읽는 약속에 의해 $c T_1$은 $\iota(c) T_1$이고, 켤레의 (4)에 의해 $\overline{\iota(c)} = \iota(c)$이므로 $(c T_1)^* = \overline{\iota(c)}\, T_1^* = c T_1$이다. 수반의 (3)의 (iv)에 의해 $i_V$와 $o$는 자기수반이다. 수반의 (3)의 (ii)에 의해 $(T_1 \circ T_2)^* = T_2^* \circ T_1^* = T_2 \circ T_1$이므로, $T_1 \circ T_2$가 자기수반인 것은 정확히 $T_1 \circ T_2 = T_2 \circ T_1$일 때이다.

$T$가 자기수반이고 $T \ne o$라 하자. 수반의 (3)의 (i)에 의해 $(\alpha T)^* = \overline{\alpha}\, T$이다. $\alpha$가 실수인 복소수이면 $\overline{\alpha} = \alpha$이므로 $\alpha T$는 자기수반이다. 거꾸로 $\alpha T$가 자기수반이면 $\overline{\alpha}\, T = \alpha T$이다. $T \ne o$이므로 $Tv \ne 0_V$인 $v$가 있고, 사상의 (1)에 의해 $L(V, V)$의 연산은 값마다의 연산이므로 $\overline{\alpha}\, Tv = \alpha\, Tv$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iv)에 의해 $(\alpha - \overline{\alpha}) Tv = \alpha\, Tv - \overline{\alpha}\, Tv = 0_V$이다. 같은 항목의 (1)의 (ii)에 의해 $\alpha - \overline{\alpha} = 0$이므로 $\alpha$는 실수인 복소수이다.

행렬: 켤레전치의 (2)에 의해 $(A + B)^* = A^* + B^* = A + B$이고, $(cA)^* = \overline{\iota(c)} A^* = cA$이며, $I_n^* = I_n$이고 영행렬의 켤레전치는 영행렬이다. 또 $(AB)^* = B^* A^* = BA$이므로 $AB$가 에르미트인 것은 정확히 $AB = BA$일 때이다.

**(7)의 증명.** 수반의 (1)과 사상의 (2)에 의해 $R^* \circ R \in L(V, V)$이고 $R \circ R^* \in L(W, W)$이다. 수반의 (3)의 (ii)와 (iii)에 의해 $(R^* \circ R)^* = R^* \circ (R^*)^* = R^* \circ R$이고 $(R \circ R^*)^* = (R^*)^* \circ R^* = R \circ R^*$이다. 수반의 (2)를 $w = Rx$, $v = x$에 쓰면 $\langle R^*(Rx), x \rangle = \langle Rx, Rx \rangle$이다. 행렬은 켤레전치의 (2)에 의해 $(A^* A)^* = A^* (A^*)^* = A^* A$이고 $(AA^*)^* = (A^*)^* A^* = AA^*$이다.

**(8)의 증명.** 켤레전치의 (6)에 의해 $\iota(A_0)^* = \iota(A_0^T)$이다. 따라서 $\iota(A_0)$가 에르미트인 것은 정확히 $\iota(A_0^T) = \iota(A_0)$일 때이고, $\iota$가 단사이므로 환 위의 행렬의 (8)의 (i)과 (6)의 (iv)에 의해 이것은 정확히 $A_0^T = A_0$일 때이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 이 전치행렬은 [[self-adjoint-map|자기수반사상]]의 대칭행렬의 정의에 쓰인 전치행렬과 같다. 둘째 문장: 켤레전치의 (6)에 의해 $\overline{M} = M$이면 $M^* = M^T$이므로, $M^* = M$인 것은 정확히 $M^T = M$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[2 × 2 에르미트 행렬의 값 ⟨Hz, z⟩]
$H = \begin{pmatrix} 3 & 1 - i \\ 1 + i & -1 \end{pmatrix}$은 대각성분 $3$, $-1$이 실수이고 $(2, 1)$ 성분 $1 + i$가 $(1, 2)$ 성분 $1 - i$의 켤레이므로 (5)의 (ii)에 의해 에르미트입니다. 모든 $z = (z_1, z_2) \in \mathbb{C}^2$에서
$$
\begin{aligned}
\langle Hz, z \rangle &= (3 z_1 + (1 - i) z_2)\overline{z_1} \\
&\qquad + ((1 + i) z_1 - z_2)\overline{z_2} \\
&= 3 z_1 \overline{z_1} - z_2 \overline{z_2} + u + \overline{u}
\end{aligned}
$$
입니다. 여기서 $u = (1 + i) z_1 \overline{z_2}$이고 $\overline{u} = (1 - i)\overline{z_1} z_2$입니다. [[complex-conjugate|켤레복소수]]의 (5)에 의해 $z_1 \overline{z_1}$과 $z_2 \overline{z_2}$는 실수이고, 그 항목의 (3)에 의해 $u + \overline{u} = 2 \operatorname{Re} u$도 실수이므로, (3)의 (iv)가 말하는 대로 $\langle Hz, z \rangle$는 실수입니다. 예컨대 $z = (1, i)$이면 $Hz = (3 + (1 - i)i,\ 1 + i - i) = (4 + i,\ 1)$이고 $\langle Hz, z \rangle = (4 + i) \cdot 1 + 1 \cdot \overline{i} = 4$입니다.
:::

:::counterexample[에르미트가 아닌 복소 대칭행렬]
[[complex-eigenvalue-examples|복소 행렬의 고윳값의 예]]의 (4)의 $M = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$은 $M^T = M$인 대칭행렬입니다. 그러나 $(2, 1)$ 성분 $i$가 $(1, 2)$ 성분 $i$의 켤레 $-i$가 아니므로 (5)의 (ii)에 의해 에르미트가 아닙니다. (3)의 (iv)로도 확인됩니다. $z = (1, 1)$이면 $Mz = (1 + i,\ i - 1)$이고 $\langle Mz, z \rangle = (1 + i) + (i - 1) = 2i$로 실수가 아닙니다. 성분이 실수가 아니므로 $\overline{M} \ne M$이어서 (8)의 둘째 문장과 어긋나지 않습니다.
:::

## 확인 질문

:::check[$\begin{pmatrix} 1 & 2 - i \\ c & d \end{pmatrix}$가 에르미트 행렬이 되는 복소수 $c$, $d$는 무엇인가?]
(5)의 (ii)에 의해 $c = \overline{2 - i} = 2 + i$이고, $d$는 실수인 복소수이면 무엇이든 됩니다. $(1, 1)$ 성분 $1$은 이미 실수입니다.
:::

:::check[$S$, $T \in L(V, V)$가 자기수반이면 $T \circ S - S \circ T$는 자기수반인가? $i(T \circ S - S \circ T)$는 어떤가?]
$C = T \circ S - S \circ T$라 하면 [[complex-adjoint-map|수반사상]]의 (3)의 (i), (ii)와 $\overline{-1} = -1$에 의해 $C^* = S \circ T - T \circ S = -C$입니다. 그래서 $C$가 자기수반인 것은 $C = -C$, 곧 $2C = o$일 때이고, 이것은 정확히 $T \circ S = S \circ T$일 때입니다. 한편 $(iC)^* = \overline{i}\, C^* = (-i)(-C) = iC$이므로 $iC$는 언제나 자기수반입니다.
:::
