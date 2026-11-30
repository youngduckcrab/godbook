---
title: 슈어 삼각화
title_en: Schur Triangularization
aliases: [슈어 정리, 슈어 표현, 복소 슈어 삼각화, 유니터리 삼각화, Schur's theorem, Schur representation, Schur decomposition, unitary triangularization]
kind: theorem
field: linear-algebra
msc: ["15A21", "15A18"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 모든 선형사상에는 그 사상의 행렬이 위삼각행렬이 되는 정규직교 기저가 있다. 그래서 모든 복소 정사각행렬 A 는 유니터리 행렬 Q 와 위삼각행렬 U 로 A = QUQ* 로 쓰이고, U 의 대각성분은 A 의 고윳값을 대수적 중복도만큼 늘어놓은 것이며 det A 는 그 곱이다. 실행렬의 경우 Q 와 U 를 실행렬로 잡을 수 있는 것은 정확히 특성다항식이 완전히 인수분해될 때이다.
requires: [mathematical-induction, complex-field, complex-conjugate, modulus-of-complex-number, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-complement, conjugate-transpose, complex-adjoint-map, invariant-subspace-and-complex-adjoint, unitary-matrix, change-of-orthonormal-basis-complex, characteristic-polynomial, split-characteristic-polynomial, orthogonal-matrix, orthonormal-triangularization]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 1절 Upper triangular (Schur) representation of an operator 의 Theorem 1.1 과 그 증명, pp.163–164; 그 뒤의 Remark 셋, pp.164–165; Theorem 1.2 와 그 증명, p.165; 1절 연습문제 1.1, p.165. 4장 1절 1.6 Trace and determinant 의 Theorem 1.2 와 1.7 Eigenvalues of a triangular matrix, p.103; 1절 연습문제 1.3, 1.4, 1.5, p.104, 1.10, p.105"
    checked: original
    note: "출처 Theorem 1.1(p.163)은 복소 내적공간의 연산자 A 에 행렬이 위삼각인 정규직교 기저가 있다는 것과 행렬 꼴 A = UTU*(U 유니터리, T 위삼각)를 진술한다. 출처의 증명(pp.163–164)은 dim X = 1 을 바탕으로 한 귀납이고, A 의 고유벡터 u₁ 을 첫째 벡터로 두고 E = u₁^⊥ 의 정규직교 기저를 붙여 행렬을 블록 꼴 (1.1)로 쓴 뒤 오른쪽 아래 블록 A₁ 에 귀납 가정을 쓴다. 출처는 'A₁ defines a linear transformation in E'라고만 적고 그 사상을 정의하지 않으며, 바로 뒤의 Remark(p.164)는 E 가 A-불변이 아닐 수 있어 A₁ 이 'not a part of A' 라고 적는다. 이 항목의 증명은 블록 행렬을 쓰지 않는다. T* 의 고유벡터 v 를 잡으면 span(v)^⊥ 가 T-불변이므로 T 를 그 공간으로 제한한 사상에 귀납 가정을 쓰고, 정규화한 v 를 마지막 벡터로 덧붙인다. 귀납의 바탕은 dim V = 0(빈 열)이다. 출처의 둘째 Remark(p.164)는 회전행렬(α ≠ kπ)이 실위삼각행렬과 unitarily equivalent 하지 않고 닮지도 않는다고 적는데, 반례 'ι(J) 의 삼각화의 대각성분'은 α = π/2 의 경우를 (3)으로 본 것이다. (3)의 det A = u_{1,1} ⋯ u_{n,n} 은 출처 연습문제 1.1(p.165)이 위삼각 표현으로 다시 증명하라는 'det 는 고윳값의 곱'의 행렬식 부분이고, 출처 4장 Theorem 1.2(p.103)가 그 사실을 진술하고 4장 연습문제 1.10(p.105)이 그 증명을 시킨다. 출처 4장 1.7(p.103)은 삼각행렬의 고윳값이 중복도를 세어 대각성분이라고 적고, 4장 연습문제 1.5(p.104)가 그 증명을 시킨다. 예시 '대각성분에서 읽는 고윳값과 행렬식'은 출처 4장 연습문제 1.4(p.104)가 삼각행렬의 특성다항식을 전개하지 않고 곱으로 두게 하는 것과 같은 발상이고, 반례 'ι(J) 의 삼각화의 대각성분'이 쓰는 고윳값 ±i 는 출처 4장 연습문제 1.3(p.104)의 회전행렬의 고윳값의 α = π/2 인 경우이다. 확인 질문 '$n = 1$이면 (2)는 무엇을 말하는가?'는 출처 증명의 바탕(p.163)의 '1 × 1 행렬은 모두 위삼각행렬'과 같은 발상이다. 출처 Theorem 1.2(p.165)는 고윳값이 모두 실수인 실행렬에 대한 판이고, (5)의 (ii)는 그 판을 선형대수 4 강의의 정규직교 기저의 삼각화로 인용해 복소수 쪽의 진술과 잇는다. 출처의 셋째 Remark(p.164)는 내적이 없는 벡터공간에서의 위삼각 꼴을 말한다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값 재계산, 낡은 문장 수정의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 성분, 위삼각행렬, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]], 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 유니터리 닮음은 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], 고윳값과 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 특성다항식과 대수적 중복도는 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]], 행렬과 선형사상의 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]과 [[determinant-over-a-field|체 위의 행렬식]]의 것이다. $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다.

1. (위삼각인 정규직교 기저) $d = \dim_{\mathbb{C}} V$라 하자. 모든 $k \in \{1, \dots, d\}$에서 $Tb_k \in \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$인 $V$의 정규직교 기저 $\mathcal{B} = b_1, \dots, b_d$가 있다. $V = \{0_V\}$이면 그것은 빈 열이다. $d \ge 1$이면, $V$의 정규직교 기저 $\mathcal{B}$가 이 조건을 만족하는 것은 정확히 $[T]_{\mathcal{B}}$가 위삼각행렬일 때이다.
2. (행렬) $n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자. $n \times n$ 유니터리 행렬 $Q$와 $n \times n$ 위삼각행렬 $U \in M_{n \times n}(\mathbb{C})$가 있어
   $$
   A = QUQ^*
   $$
   이다. 거꾸로 $\mathbf{q}_1, \dots, \mathbf{q}_n$이 $\mathbb{C}^n$의 정규직교 기저이고 모든 $k$에서 $A\mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$이면, $k$번째 열이 $\mathbf{q}_k$인 $Q$는 유니터리 행렬이고 $U = Q^* A Q$는 위삼각행렬이며 $A = QUQ^*$이다. 또 $Q$가 유니터리 행렬, $U$가 위삼각행렬이고 $A = QUQ^*$이면, $U = Q^* A Q$이므로 $U$는 $A$와 유니터리 닮았고, $Q$의 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저로서 모든 $k$에서 $A\mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$를 만족하며, $\mathbf{q}_1$은 $u_{1,1}$에 속하는 $A$의 고유벡터이다.
3. (대각성분과 특성다항식) $Q$가 $n \times n$ 유니터리 행렬, $U$가 $n \times n$ 위삼각행렬이고 $A = QUQ^*$라 하자. 그러면
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (u_{1,1} - X) \cdots (u_{n,n} - X) \\
   &\quad = (-1)^n (X - u_{1,1}) \\
   &\qquad \cdots (X - u_{n,n})
   \end{aligned}
   $$
   이다. 복소수 $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda = u_{k,k}$인 $k \in \{1, \dots, n\}$가 있을 때이고, $A$에서 $\lambda$의 대수적 중복도는 $u_{k,k} = \lambda$인 $k$ 전체의 집합의 원소의 개수이다. 또 $\det A = u_{1,1} u_{2,2} \cdots u_{n,n}$이다.
4. (선형사상) $d \ge 1$이고 $\mathcal{B}$가 (1)의 조건을 만족하는 $V$의 정규직교 기저이며 $U = [T]_{\mathcal{B}}$라 하자. 그러면 $T$의 특성다항식은 $(u_{1,1} - X) \cdots (u_{d,d} - X)$이고, $\lambda \in \mathbb{C}$가 $T$의 고윳값인 것은 정확히 $\lambda = u_{k,k}$인 $k$가 있을 때이며, $T$에서 $\lambda$의 대수적 중복도는 $u_{k,k} = \lambda$인 $k$ 전체의 집합의 원소의 개수이고, $\det T = u_{1,1} \cdots u_{d,d}$이다.
5. (실수의 경우) $A_0 \in M_{n \times n}(\mathbb{R})$라 하자. $p_{A_0}$는 [[characteristic-polynomial|특성다항식]]의 것이고, 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]], 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다.
   - (i) $\iota(A_0) = QUQ^*$인 $n \times n$ 유니터리 행렬 $Q$와 위삼각행렬 $U$가 있다.
   - (ii) 실행렬 $Q_0$, $U_0 \in M_{n \times n}(\mathbb{R})$가 있어 $\iota(Q_0)$가 유니터리 행렬, $\iota(U_0)$가 위삼각행렬이고 $\iota(A_0) = \iota(Q_0)\iota(U_0)\iota(Q_0)^*$인 것은 정확히 $p_{A_0}$가 완전히 인수분해될 때이다. 이런 $Q_0$, $U_0$에서 $Q_0$은 직교행렬, $U_0$은 위삼각행렬이고 $A_0 = Q_0 U_0 Q_0^T$이다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$ and let $T \in L(V, V)$. The reading convention of complex inner product spaces is in force, and $\mathbb{C}^n$ carries the standard inner product.

1. (Triangularizing orthonormal basis) Let $d = \dim_{\mathbb{C}} V$. There is an orthonormal basis $\mathcal{B} = b_1, \dots, b_d$ of $V$ with $Tb_k \in \operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$ for every $k \in \{1, \dots, d\}$. If $V = \{0_V\}$, it is the empty list. If $d \ge 1$, an orthonormal basis $\mathcal{B}$ of $V$ satisfies this condition exactly when $[T]_{\mathcal{B}}$ is upper triangular.
2. (Matrices) Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{C})$. There are an $n \times n$ unitary matrix $Q$ and an $n \times n$ upper triangular matrix $U \in M_{n \times n}(\mathbb{C})$ with
   $$
   A = QUQ^*.
   $$
   Conversely, if $\mathbf{q}_1, \dots, \mathbf{q}_n$ is an orthonormal basis of $\mathbb{C}^n$ with $A\mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$ for all $k$, then the matrix $Q$ whose $k$-th column is $\mathbf{q}_k$ is unitary, $U = Q^* A Q$ is upper triangular, and $A = QUQ^*$. Moreover, if $Q$ is unitary, $U$ is upper triangular and $A = QUQ^*$, then $U = Q^* A Q$, so $U$ is unitarily similar to $A$; the columns $\mathbf{q}_1, \dots, \mathbf{q}_n$ of $Q$ form an orthonormal basis of $\mathbb{C}^n$ with $A\mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$ for all $k$; and $\mathbf{q}_1$ is an eigenvector of $A$ for $u_{1,1}$.
3. (Diagonal entries and the characteristic polynomial) Let $Q$ be an $n \times n$ unitary matrix, $U$ an $n \times n$ upper triangular matrix, and $A = QUQ^*$. Then
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (u_{1,1} - X) \cdots (u_{n,n} - X) \\
   &\quad = (-1)^n (X - u_{1,1}) \\
   &\qquad \cdots (X - u_{n,n}).
   \end{aligned}
   $$
   A complex number $\lambda$ is an eigenvalue of $A$ exactly when $\lambda = u_{k,k}$ for some $k \in \{1, \dots, n\}$, and the algebraic multiplicity of $\lambda$ in $A$ is the number of elements of the set of all $k$ with $u_{k,k} = \lambda$. Also $\det A = u_{1,1} u_{2,2} \cdots u_{n,n}$.
4. (Linear maps) Let $d \ge 1$, let $\mathcal{B}$ be an orthonormal basis of $V$ satisfying the condition in (1), and let $U = [T]_{\mathcal{B}}$. Then the characteristic polynomial of $T$ is $(u_{1,1} - X) \cdots (u_{d,d} - X)$; $\lambda \in \mathbb{C}$ is an eigenvalue of $T$ exactly when $\lambda = u_{k,k}$ for some $k$; the algebraic multiplicity of $\lambda$ in $T$ is the number of elements of the set of all $k$ with $u_{k,k} = \lambda$; and $\det T = u_{1,1} \cdots u_{d,d}$.
5. (The real case) Let $A_0 \in M_{n \times n}(\mathbb{R})$, with $p_{A_0}$ its characteristic polynomial.
   - (i) There are an $n \times n$ unitary matrix $Q$ and an upper triangular matrix $U$ with $\iota(A_0) = QUQ^*$.
   - (ii) There are real matrices $Q_0, U_0 \in M_{n \times n}(\mathbb{R})$ such that $\iota(Q_0)$ is unitary, $\iota(U_0)$ is upper triangular and $\iota(A_0) = \iota(Q_0)\iota(U_0)\iota(Q_0)^*$ exactly when $p_{A_0}$ splits. For such $Q_0$, $U_0$, the matrix $Q_0$ is orthogonal, $U_0$ is upper triangular, and $A_0 = Q_0 U_0 Q_0^T$.
:::

## 직관

사전을 만들 때 낱말의 순서를 잘 정하면, $k$번째 낱말의 뜻풀이에 그 낱말과 앞의 낱말만 쓰이게 할 수 있습니다. (1)의 기저가 바로 그런 순서입니다. $T$가 $k$번째 벡터 $b_k$를 보내는 곳 $Tb_k$가 $b_1, \dots, b_k$, 곧 그 벡터와 앞의 벡터만으로 적힙니다. 비유에서 "앞의 낱말"이 $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k)$에 해당하고, 뜻풀이가 앞의 낱말만 쓴다는 것이 행렬 $[T]_{\mathcal{B}}$의 대각선 아래가 모두 $0$이라는 것입니다. 이 항목은 그런 순서를 서로 직교하는 단위벡터로도 잡을 수 있다고 말합니다.

증명은 마지막 벡터부터 정합니다. 수반사상 $T^*$의 고유벡터 $v$를 하나 잡으면 그 직교 여공간은 $T$가 자기 안으로 보내는, 차원이 하나 작은 공간이 됩니다. 그 공간에서 순서를 먼저 정하고 정규화한 $v$를 맨 뒤에 붙이면, 마지막 벡터에 대해서는 따질 것이 없습니다. $T$ 자신의 고유벡터를 맨 앞에 두는 길도 있지만, 그 고유벡터의 직교 여공간은 $T$가 자기 안으로 보내지 않을 수 있어 그 공간 위의 사상을 따로 만들어야 합니다.

스칼라가 복소수여야 하는 곳은 귀납의 각 단계에서 $T^*$의 고윳값이 있다는 것 하나입니다([[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)). 실수 위에서는 이것이 깨질 수 있어서, (5)의 (ii)대로 $Q$와 $U$를 실행렬을 옮긴 것으로 잡을 수 있는 것은 특성다항식이 완전히 인수분해되는 실행렬뿐입니다. 유니터리 닮은 두 행렬은 닮았으므로 특성다항식이 같고, 그래서 (3)대로 $U$의 대각선에서 $A$의 고윳값과 대수적 중복도와 행렬식을 그대로 읽습니다.

## 증명

:::idea
$T^*$의 고유벡터의 직교 여공간이 $T$-불변이고 차원이 하나 작다는 것으로 차원에 대한 귀납을 한다. 행렬 꼴은 기저의 벡터를 열로 늘어놓은 유니터리 행렬로 옮긴 것이고, 대각성분에 관한 것은 닮은 행렬의 특성다항식이 같다는 것에서 나온다.
:::

:::hint
$\dim V = 0$을 귀납의 바탕으로 삼아 보세요. 그러면 귀납 단계에서 직교 여공간의 차원이 $0$일 때를 따로 다루지 않아도 됩니다.
:::

:::hint
$v$가 $T^*$의 고유벡터이면 $\operatorname{span}_{\mathbb{C}}(v)^\perp$의 정규직교 기저 뒤에 $\lVert v \rVert^{-1} v$를 붙인 열이 $V$의 정규직교 기저가 됩니다. 마지막 벡터 $b$에서는 $Tb \in V$만 확인하면 됩니다.
:::

:::proof
아래에서 "차원의 ($n$)"은 [[dimension-over-a-field|체 위의 차원]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], "직교 여공간의 ($n$)"은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], "기저에 관한 행렬의 ($n$)"은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "특성다항식의 ($n$)"은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]]의 번호이다. 부분공간은 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 본다.

**(1)의 증명.** $0$ 이상인 정수 $d$에 대하여 명제 $S_d$를 다음과 같이 둔다. "$\mathbb{C}$ 위에서 유한차원이고 $\dim_{\mathbb{C}} W = d$인 모든 복소 내적공간 $W$와 모든 $R \in L(W, W)$에 대하여, 모든 $k \in \{1, \dots, d\}$에서 $Rw_k \in \operatorname{span}_{\mathbb{C}}(w_1, \dots, w_k)$인 $W$의 정규직교 기저 $w_1, \dots, w_d$가 있다." 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 모든 $d \ge 0$에서 $S_d$를 보인다.

기초 단계: $\dim_{\mathbb{C}} W = 0$이면 차원의 (6)에 의해 $W = \{0_W\}$이고, 정규직교 기저의 (1)에 의해 빈 열이 $W$의 정규직교 기저이다. $\{1, \dots, 0\}$에는 원소가 없으므로 조건은 참이다.

귀납 단계: $d \ge 0$이고 $S_d$가 참이라 하자. $W$가 $\mathbb{C}$ 위에서 유한차원이고 $\dim_{\mathbb{C}} W = d + 1$인 복소 내적공간이며 $R \in L(W, W)$라 하자. [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (1)에 의해 $R^* \in L(W, W)$이다. $d + 1 \ge 1$이므로 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $R^*$는 고윳값을 갖고, [[eigenvalue-over-a-field|고윳값]]의 정의에 의해 $R^*$의 고유벡터 $v$가 있다. 고유벡터의 정의에 의해 $v \ne 0_W$이다. $E = \operatorname{span}_{\mathbb{C}}(v)^\perp$로 두자. [[invariant-subspace-and-complex-adjoint|불변 부분공간과 수반사상]]의 (3)을 $W$와 $R$에 쓰면 $E$는 $R$-불변이고 $\dim_{\mathbb{C}} E = d$이다. 직교 여공간의 (1)에 의해 $E$는 $W$의 부분공간이므로 복소 내적공간이고, 직교 여공간의 (4)를 부분공간 $\operatorname{span}_{\mathbb{C}}(v)$에 쓰면 $E$는 $\mathbb{C}$ 위에서 유한차원이다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (3)의 (i)에 의해 $R|_E \in L(E, E)$이다.

$S_d$를 $E$와 $R|_E$에 쓰면, 모든 $k \in \{1, \dots, d\}$에서 $R|_E u_k$가 벡터공간 $E$에서 계산한 $u_1, \dots, u_k$의 생성에 속하는 $E$의 정규직교 기저 $u_1, \dots, u_d$가 있다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (5)에 의해 그 생성은 $W$에서 계산한 $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_k)$와 같고, 제한한 사상의 정의에 의해 $R|_E u_k = Ru_k$이다. 따라서 $k \le d$이면 $Ru_k \in \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_k)$이다.

$v \ne 0_W$이므로 직교 여공간의 (7)을 $W$와 $v$에 쓰면 $u_1, \dots, u_d, \lVert v \rVert^{-1} v$는 $W$의 정규직교 기저이다. 이 열을 $w_1, \dots, w_{d+1}$로 쓰자. $k \le d$이면 $w_k = u_k$이므로 앞 문단에 의해 $Rw_k \in \operatorname{span}_{\mathbb{C}}(w_1, \dots, w_k)$이다. $k = d + 1$이면 $w_1, \dots, w_{d+1}$은 [[basis-over-a-field|기저]]이므로 $W$를 생성하고, $Rw_{d+1} \in W = \operatorname{span}_{\mathbb{C}}(w_1, \dots, w_{d+1})$이다. 따라서 $S_{d+1}$이 참이다.

수학적 귀납법에 의해 모든 $d \ge 0$에서 $S_d$가 참이다. $V$는 유한차원이므로 차원의 (4)에 의해 $d = \dim_{\mathbb{C}} V$는 $0$ 이상인 정수이고, $S_d$를 $V$와 $T$에 쓰면 첫 문장이 나온다. $V = \{0_V\}$이면 차원의 (6)에 의해 $d = 0$이므로 그 기저는 빈 열이다. $d \ge 1$일 때의 마지막 문장은 기저에 관한 행렬의 (9)이다.

**(2)의 증명.** 셋째 문장부터 보인다. $Q$가 유니터리 행렬, $U$가 위삼각행렬이고 $A = QUQ^*$라 하자. 유니터리의 (2)의 (가)에 의해 $Q^* Q = I_n$이므로 곱의 (3), (4)에 의해 $Q^* A Q = (Q^* Q) U (Q^* Q) = U$이다. 따라서 [[change-of-orthonormal-basis-complex|유니터리 닮음]]의 정의에 의해 $U$는 $A$와 유니터리 닮았다. 유니터리의 (2)의 (마)에 의해 $Q$의 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저이다. 이 기저를 $\mathcal{Q}$라 하면 기저에 관한 행렬의 (8)과 유니터리의 (2)의 (다)에 의해 $[T_A]_{\mathcal{Q}} = Q^{-1} A Q = Q^* A Q = U$이다. $U$는 위삼각행렬이므로 기저에 관한 행렬의 (9)에 의해 모든 $k$에서 $T_A \mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$이고, $T_A \mathbf{q}_k = A\mathbf{q}_k$이다. 또 기저에 관한 행렬의 (2)에 의해 $A\mathbf{q}_1 = \sum_{j=1}^{n} u_{j,1} \mathbf{q}_j$이고, $U$가 위삼각이므로 $j \ge 2$에서 $u_{j,1} = 0$이어서 $A\mathbf{q}_1 = u_{1,1} \mathbf{q}_1$이다. $\mathbf{q}_1$은 정규직교 열의 항이므로 단위벡터이고, [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (4)에 의해 $\mathbf{q}_1 \ne 0$이다. 따라서 $\mathbf{q}_1$은 $u_{1,1}$에 속하는 $A$의 고유벡터이다.

둘째 문장: $\mathbf{q}_1, \dots, \mathbf{q}_n$이 그런 정규직교 기저이고 $Q$의 $k$번째 열이 $\mathbf{q}_k$라 하자([[matrix-over-a-ring|환 위의 행렬]]의 (3)). 유니터리의 (2)의 (마)에 의해 $Q$는 유니터리 행렬이다. 이 기저를 $\mathcal{Q}$라 하면 기저에 관한 행렬의 (8)과 유니터리의 (2)의 (다)에 의해 $[T_A]_{\mathcal{Q}} = Q^* A Q = U$이고, $T_A \mathbf{q}_k = A\mathbf{q}_k$이므로 기저에 관한 행렬의 (9)에 의해 $U$는 위삼각행렬이다. 정규직교 기저의 바꿈과 유니터리 닮음의 (3)에 의해 $U = Q^* A Q$이면 $A = QUQ^*$이다.

첫째 문장: $\mathbb{C}^n$은 [[standard-complex-inner-product|표준내적]]으로 복소 내적공간이고 차원의 (6)에 의해 $\mathbb{C}$ 위에서 $n$차원이며, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (i)에 의해 $T_A \in L(\mathbb{C}^n, \mathbb{C}^n)$이다. (1)을 $\mathbb{C}^n$과 $T_A$에 쓰면 모든 $k$에서 $A\mathbf{q}_k = T_A \mathbf{q}_k \in \operatorname{span}_{\mathbb{C}}(\mathbf{q}_1, \dots, \mathbf{q}_k)$인 정규직교 기저 $\mathbf{q}_1, \dots, \mathbf{q}_n$이 있고, 둘째 문장에 의해 $A = QUQ^*$인 유니터리 $Q$와 위삼각 $U$가 있다.

**(3)의 증명.** (2)에 의해 $U = Q^* A Q$이고, 유니터리의 (2)의 (다)에 의해 $Q$는 가역이고 $Q^{-1} = Q^*$이므로 $U = Q^{-1} A Q$이다. 특성다항식의 (5)를 $F = \mathbb{C}$에서 쓰면 $\det(U - XI_n) = \det(A - XI_n)$이다. 특성다항식의 (4)를 위삼각행렬 $U$에 쓰면 첫 등식이 나온다.

복소수 $\lambda$에 대하여 특성다항식의 (3)을 $A$와 $U$에 쓰면, $\lambda$가 $A$의 고윳값인 것은 정확히 $\lambda$가 $\det(A - XI_n) = \det(U - XI_n)$의 근일 때이고, 정확히 $\lambda$가 $U$의 고윳값일 때이다. 특성다항식의 (4)의 마지막 문장에 의해 이것은 $\lambda = u_{k,k}$인 $k$가 있다는 것과 같다. 첫 등식의 둘째 꼴은 $c_k = u_{k,k}$로 둔 특성다항식의 (7)의 (iii)의 꼴이므로, 그 (iii)에 의해 $A$에서 $\lambda$의 대수적 중복도는 $u_{k,k} = \lambda$인 $k$ 전체의 집합의 원소의 개수이다.

행렬식: [[determinant-over-a-field|체 위의 행렬식]]의 (3)과 체 $\mathbb{C}$([[complex-field|복소수체]]의 (1))의 곱셈의 교환법칙에 의해
$$
\begin{aligned}
\det A &= \det(QU) \det(Q^*) \\
&= \det Q \cdot \det U \cdot \det(Q^*) \\
&= \det U \cdot \bigl(\det Q \cdot \det(Q^*)\bigr)
\end{aligned}
$$
이고, 유니터리의 (6)에 의해 괄호 안은 $1$이므로 $\det A = \det U$이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)에 의해 $\det U = u_{1,1} u_{2,2} \cdots u_{n,n}$이다.

**(4)의 증명.** (1)에 의해 $U = [T]_{\mathcal{B}}$는 위삼각행렬이다. 특성다항식의 (6)에 의해 $T$의 특성다항식은 $\det(U - XI_d)$이고, 특성다항식의 (4)에 의해 이것은 $(u_{1,1} - X) \cdots (u_{d,d} - X)$이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (7)에 의해 $T$와 $U$의 고윳값은 같고, 특성다항식의 (4)의 마지막 문장에 의해 $U$의 고윳값은 정확히 $u_{k,k}$ 꼴의 복소수이다. 특성다항식의 (7)의 (v)에 의해 $T$에서 $\lambda$의 대수적 중복도는 $U$에서 $\lambda$의 대수적 중복도와 같다. 유니터리의 (7)에 의해 $I_d$는 유니터리 행렬이고, 켤레전치의 (2)에 의해 $I_d^* = I_d$이며 곱의 (4)에 의해 $U = I_d U I_d^*$이므로, (3)을 $A = U$, $Q = I_d$에 쓰면 그 대수적 중복도는 $u_{k,k} = \lambda$인 $k$의 개수이고 $\det U = u_{1,1} \cdots u_{d,d}$이다. 체 위의 행렬식의 (6)에 의해 $\det T = \det U$이다.

**(5)의 증명.** (i)은 (2)를 $A = \iota(A_0)$에 쓴 것이다.

(ii) 먼저 [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 곱의 (7)에 의해 $M_{n \times n}(\mathbb{R})$와 그 곱, 전치, 위삼각행렬은 [[orthonormal-triangularization|정규직교 기저의 삼각화]]가 쓰는 $n \times n$ 행렬과 그 곱, 전치, 위삼각행렬과 같다. 또 $Q_0$, $U_0$가 실행렬이면 곱의 (6)과 켤레전치의 (6)에 의해
$$
\begin{aligned}
&\iota(Q_0 U_0 Q_0^T) \\
&\quad = \iota(Q_0)\iota(U_0)\iota(Q_0^T) \\
&\quad = \iota(Q_0)\iota(U_0)\iota(Q_0)^*
\end{aligned}
$$
이다. 이것을 (가)라 부른다. 또 $\iota(U_0)$의 $(j, k)$ 성분은 $\iota((U_0)_{j,k})$이고, [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이고 $\iota(0) = 0$이므로 $\iota((U_0)_{j,k}) = 0$인 것은 정확히 $(U_0)_{j,k} = 0$일 때이다. 따라서 $\iota(U_0)$가 위삼각행렬인 것은 정확히 $U_0$가 위삼각행렬일 때이다. 이것을 (나)라 부른다.

$p_{A_0}$가 완전히 인수분해된다고 하자. 정규직교 기저의 삼각화의 (3)에 의해 직교행렬 $Q_0$과 위삼각행렬 $U_0$이 있어 $A_0 = Q_0 U_0 Q_0^T$이다. 유니터리의 (8)에 의해 $\iota(Q_0)$는 유니터리 행렬이고, (나)에 의해 $\iota(U_0)$는 위삼각행렬이며, (가)에 의해 $\iota(A_0) = \iota(Q_0)\iota(U_0)\iota(Q_0)^*$이다.

거꾸로 실행렬 $Q_0$, $U_0$가 둘째 문장의 조건을 만족한다고 하자. 유니터리의 (8)에 의해 $Q_0$은 직교행렬이고, (나)에 의해 $U_0$은 위삼각행렬이다. (가)에 의해 $\iota(A_0) = \iota(Q_0 U_0 Q_0^T)$이고, 환 위의 행렬의 (8)의 (i)과 (6)의 (iv)에 의해 $A_0 = Q_0 U_0 Q_0^T$이다. 정규직교 기저의 삼각화의 (3)에 의해 $p_{A_0}$는 완전히 인수분해된다. 이 문단이 둘째 문장도 보인다. $\blacksquare$
:::

## 예시와 반례

:::example[대각성분에서 읽는 고윳값과 행렬식]
$Q$가 $3 \times 3$ 유니터리 행렬이고
$$
U = \begin{pmatrix} i & 5 & 1 \\ 0 & i & -2 \\ 0 & 0 & 3 \end{pmatrix}
$$
이며 $A = QUQ^*$라 합시다. $Q$를 무엇으로 잡든 (3)에 의해 $\det(A - XI_3) = (i - X)(i - X)(3 - X)$입니다. $A$의 고윳값은 정확히 $i$와 $3$이고, $u_{k,k} = i$인 $k$는 $1$과 $2$이므로 $i$의 대수적 중복도는 $2$, $3$의 대수적 중복도는 $1$입니다. $\det A = i \cdot i \cdot 3 = -3$입니다([[complex-field|복소수체]]의 (5)의 $ii = -1$). 대각선 위의 성분 $5$, $1$, $-2$는 이 셋에 영향을 주지 않습니다.
:::

:::counterexample[ι(J) 의 삼각화의 대각성분]
[[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 실행렬 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$에 대하여, (2)에 의해 $\iota(J) = QUQ^*$인 $2 \times 2$ 유니터리 행렬 $Q$와 위삼각행렬 $U$가 있습니다. 그 항목의 (1)의 (ii)에 의해 $\iota(J)$의 고윳값은 $i$와 $-i$이고 대수적 중복도는 둘 다 $1$입니다. (3)에 의해 $u_{1,1}$, $u_{2,2}$는 둘 다 고윳값이고, $u_{k,k} = i$인 $k$도 $u_{k,k} = -i$인 $k$도 꼭 하나씩이므로, 둘 가운데 하나는 $i$이고 다른 하나는 $-i$입니다. $\operatorname{Im} i = 1$이므로 $U$는 어떤 실행렬을 옮긴 것도 아닙니다([[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (iii)에 의해 $\iota(U_0)$의 성분의 허수부는 모두 $0$입니다). 이것은 (5)의 (ii)와 맞습니다. 그 항목의 (1)의 (i)에 의해 $J$는 실고윳값을 갖지 않고, [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 완전 인수분해가 있다면 그 $\mu_1$이 $J$의 고윳값이어야 하므로($F = \mathbb{R}$의 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (9)에 의해 선형대수 강의의 고윳값과 같습니다), $p_J$는 완전히 인수분해되지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)는 무엇을 말하는가?]
$1 \times 1$ 행렬은 모두 위삼각행렬입니다. $A = \begin{pmatrix} a \end{pmatrix}$이고 $Q = \begin{pmatrix} c \end{pmatrix}$가 유니터리이면 [[unitary-matrix|유니터리 행렬]]의 (7)에 의해 $|c| = 1$이고, [[conjugate-transpose|켤레전치]]의 (1)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $Q^* A Q = \begin{pmatrix} \overline{c}\, a\, c \end{pmatrix} = \begin{pmatrix} |c|^2 a \end{pmatrix} = A$입니다. 곧 $n = 1$이면 $A = QUQ^*$인 $U$는 $A$ 자신뿐이고, $Q$는 $|c| = 1$인 $\begin{pmatrix} c \end{pmatrix}$ 아무것이나 됩니다.
:::

:::check[$d \ge 1$이고 $\mathcal{B} = b_1, \dots, b_d$가 (1)의 기저이며 $U = [T]_{\mathcal{B}}$이면, 마지막 벡터 $b_d$는 $T^*$에 대하여 어떤 벡터인가?]
$\overline{u_{d,d}}$에 속하는 $T^*$의 고유벡터입니다. [[complex-adjoint-map|수반사상]]의 (5)의 (ii)에 의해 $[T^*]_{\mathcal{B}} = U^*$이고, [[conjugate-transpose|켤레전치]]의 (1)에 의해 $U^*$의 $(j, d)$ 성분은 $\overline{u_{d,j}}$입니다. $j < d$이면 $U$가 위삼각이므로 $u_{d,j} = 0$이어서 이 성분은 $0$이고, $j = d$이면 $\overline{u_{d,d}}$입니다. [[matrix-in-bases-over-a-field|기저에 관한 행렬]]의 (2)에 의해 $T^* b_d = \overline{u_{d,d}}\, b_d$이고, $b_d$는 단위벡터라 $0_V$가 아닙니다. 증명에서 맨 뒤에 붙인 벡터가 $T^*$의 고유벡터였던 것과 맞습니다.
:::
