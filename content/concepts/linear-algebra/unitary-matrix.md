---
title: 유니터리 행렬
title_en: Unitary Matrices
aliases: [유니터리 행렬, unitary matrix, unitary matrices]
kind: definition
field: linear-algebra
msc: ["15B10", "15A04"]
level: undergrad
summary: n × n 복소 행렬 Q 가 Q*Q = Iₙ 을 만족하면 유니터리 행렬이다. 이것은 QQ* = Iₙ, Q⁻¹ = Q*, 열이 정규직교, 행이 정규직교, Q 의 사상이 유니터리 사상인 것과 모두 같다. 유니터리 행렬의 켤레전치·역행렬·곱은 유니터리 행렬이고, 고윳값의 절댓값은 1 이며, det Q 와 det Q* 의 곱은 1 이다. 실행렬을 복소수로 옮긴 것이 유니터리인 것은 그 실행렬이 직교행렬일 때이다.
requires: [complex-field, complex-conjugate, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, dimension-over-a-field, determinant-function-over-a-commutative-ring, determinant-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-adjoint-map, hermitian-examples, complex-self-adjoint-map, absolute-value, unitary-map, orthogonal-matrix]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices., 6.1 Main definitions 의 unitary matrix 의 정의와 성질 1–4, pp.147–148; 6.2 Examples 의 첫 문단, p.148; 6.3 Properties of unitary operators 의 Proposition 6.4 와 그 증명, pp.148–149; 6절 연습문제 6.4, p.150. 6장 2절 연습문제 2.1 b), p.169. 4장 2절 2.7.2 Complex eigenvalues, p.113"
    checked: original
    note: "정의는 출처 p.147 의 'A square matrix U is called unitary if U*U = I' 이다. 출처는 성분이 실수인 unitary matrix 를 orthogonal matrix 라 부르고, (8)이 그것을 선형대수 3 강의의 직교행렬과 잇는다. 이 사이트는 유니터리 행렬을 Q 로 쓴다. 출처 6.2 의 첫 문단(p.148)은 '행렬이 isometry 인 것은 정확히 열이 orthonormal system 일 때'라고 적고 이것을 U*U 를 계산해 확인할 수 있다고 적는다. (1)의 (ii)와 (iii), (iv)가 같다는 것이 그 문장이고, (i)과 (ii)가 같다는 것이 출처가 말하는 계산이며, 이 항목은 이것을 m × r 행렬에 대해 증명한다. (2)의 (다)는 출처 성질 1(p.147)의 U⁻¹ = U* 를 행렬에 쓴 것이다. (4)의 곱은 출처 연습문제 6.4(p.150)이고, 켤레전치가 다시 유니터리라는 것은 출처 성질 2(p.148)의 행렬판이다. (5)는 출처 Proposition 6.4 의 2(p.148)이다. 출처 Proposition 6.4 의 1 은 |det U| = 1 이고, 출처는 그것을 연습문제 5.1 의 det(U*) = \\overline{det U} 로 증명한다(p.149). 이 항목의 (6)은 곱 공식만으로 얻는 det Q · det(Q*) = 1 이다. 6장 연습문제 2.1 b)(p.169)는 '행렬이 unitary 인 것은 정확히 가역일 때인가'를 묻는다. 예시 '정규화해서 얻는 유니터리 행렬'의 P 의 열은 에르미트 행렬과 수반사상의 예 항목의 (1)의 행렬의 열을 정규화한 것이다. 그 S 는 출처 4장 2.7.2(p.113)가 실행렬 (1 2; −2 1) 을 대각화할 때 고유벡터 (1, i), (1, −i) 를 열로 둔 행렬 (1 1; i −i) 와 같은 행렬이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(정사각·비정사각 경계의 설명 문장, 결정 밖 번호의 범위). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$n$이 자연수이고 $Q \in M_{n \times n}(\mathbb{C})$라 하자. 성분, 열, 행, 단위행렬 $I_n$, 대각행렬과 $\operatorname{diag}$, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 켤레전치 $Q^*$는 [[conjugate-transpose|켤레전치]]의 것이다. $Q$가 **유니터리 행렬**(unitary matrix)인 것은 정확히
$$
Q^* Q = I_n
$$
일 때이고, 이때 "$Q$는 유니터리이다"라고도 한다.

아래에서 $\mathbb{C}^n$, $\mathbb{C}^m$, $\mathbb{C}^r$에는 [[standard-complex-inner-product|표준내적]]을 주고, 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 유니터리 사상은 [[unitary-map|유니터리 사상]]의 것이다.

1. (정규직교 열을 가진 행렬) $m$, $r$이 자연수이고 $U \in M_{m \times r}(\mathbb{C})$이며 $\mathbf{u}_1, \dots, \mathbf{u}_r$이 그 열이라 하자. 다음 넷은 서로 같다. (i) $U^* U = I_r$이다. (ii) $\mathbf{u}_1, \dots, \mathbf{u}_r$은 $\mathbb{C}^m$의 정규직교 열이다. (iii) $T_U : \mathbb{C}^r \to \mathbb{C}^m$은 유니터리 사상이다. (iv) 모든 $z \in \mathbb{C}^r$에서 $\lVert Uz \rVert = \lVert z \rVert$이다. 이때 $r \le m$이고, $U U^* = I_m$인 것은 정확히 $r = m$일 때이다.
2. (유니터리 행렬의 판정) $Q$의 열을 $\mathbf{q}_1, \dots, \mathbf{q}_n$이라 하고, $j \in \{1, \dots, n\}$에 대하여 $Q$의 $j$번째 행을 $\mathbb{C}^n$의 원소로 본 것을 $r_j$라 하자. 다음 여덟 조건은 서로 같다.
   - (가) $Q^* Q = I_n$이다. 곧 $Q$는 유니터리 행렬이다.
   - (나) $Q Q^* = I_n$이다.
   - (다) $Q$는 가역이고 $Q^{-1} = Q^*$이다.
   - (라) $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 열이다.
   - (마) $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저이다.
   - (바) $r_1, \dots, r_n$은 $\mathbb{C}^n$의 정규직교 열이다.
   - (사) $T_Q : \mathbb{C}^n \to \mathbb{C}^n$은 유니터리 사상이다.
   - (아) 모든 $z \in \mathbb{C}^n$에서 $\lVert Qz \rVert = \lVert z \rVert$이다.
3. (정규직교 기저에 관한 행렬) $V$, $W$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고, $p$, $q$가 자연수이며 $\mathcal{B} = b_1, \dots, b_p$가 $V$의 정규직교 기저, $\mathcal{C} = c_1, \dots, c_q$가 $W$의 정규직교 기저, $T \in L(V, W)$라 하자. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]] $M = [T]_{\mathcal{C}\mathcal{B}}$에 대하여, $T$가 유니터리 사상인 것은 정확히 $M^* M = I_p$일 때이다. 특히 $p = q$이면 $T$가 유니터리 사상인 것은 정확히 $[T]_{\mathcal{C}\mathcal{B}}$가 유니터리 행렬일 때이다.
4. (켤레전치, 역행렬, 곱) $Q$가 유니터리 행렬이면 $Q^* = Q^{-1}$도 유니터리 행렬이다. $Q_1$, $Q_2$가 $n \times n$ 유니터리 행렬이면 $Q_1 Q_2$도 유니터리 행렬이다.
5. (고윳값) $Q$가 유니터리 행렬이고 복소수 $\lambda$가 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 뜻에서 $Q$의 고윳값이면 $|\lambda| = 1$이다. 여기서 $|\lambda|$는 [[modulus-of-complex-number|복소수의 절댓값]]이다.
6. (행렬식) $Q$가 유니터리 행렬이면 [[determinant-over-a-field|체 위의 행렬식]]에 대하여 $\det Q \cdot \det(Q^*) = 1$이다. 특히 $\det Q \ne 0$이다.
7. (대각행렬과 작은 경우) $d_1, \dots, d_n$이 복소수이면, $\operatorname{diag}(d_1, \dots, d_n)$이 유니터리 행렬인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $|d_k| = 1$일 때이다. 특히 $I_n$, $-I_n$, $i I_n$은 유니터리 행렬이고, $1 \times 1$ 행렬 $\begin{pmatrix} c \end{pmatrix}$가 유니터리 행렬인 것은 정확히 $|c| = 1$일 때이다.
8. (실수의 경우) $Q_0 \in M_{n \times n}(\mathbb{R})$이면, $\iota(Q_0)$가 유니터리 행렬인 것은 정확히 $Q_0$가 [[orthogonal-matrix|직교행렬]]일 때, 곧 $Q_0^T Q_0 = I_n$일 때이다. 또 복소 행렬 $M \in M_{n \times n}(\mathbb{C})$가 $\overline{M} = M$이면, $M$이 유니터리 행렬인 것은 정확히 $M^T M = I_n$일 때이다.
:::

:::english
Let $n$ be a natural number and $Q \in M_{n \times n}(\mathbb{C})$. Entries, columns, rows, the identity matrix $I_n$, diagonal matrices and $\operatorname{diag}$, and transferred matrices $\iota(A)$ are those of matrices over a ring; products and transposes $A^T$ are those of products and transposes of matrices over a ring; invertibility and $Q^{-1}$ are those of invertible matrices over a field; $T_A$ is that of matrices and linear maps over a field; and the conjugate transpose $Q^*$ is that of the conjugate transpose entry. $Q$ is a **unitary matrix** exactly when
$$
Q^* Q = I_n;
$$
we also say "$Q$ is unitary".

Below, $\mathbb{C}^n$, $\mathbb{C}^m$ and $\mathbb{C}^r$ carry the standard inner product; norms are those of complex inner product spaces, orthonormal sequences those of orthogonality in complex inner product spaces, orthonormal bases those of complex inner product spaces, and unitary maps those of the unitary map entry.

1. (Matrices with orthonormal columns) Let $m$, $r$ be natural numbers, $U \in M_{m \times r}(\mathbb{C})$ and $\mathbf{u}_1, \dots, \mathbf{u}_r$ its columns. The following four are equivalent. (i) $U^* U = I_r$. (ii) $\mathbf{u}_1, \dots, \mathbf{u}_r$ is an orthonormal sequence in $\mathbb{C}^m$. (iii) $T_U : \mathbb{C}^r \to \mathbb{C}^m$ is a unitary map. (iv) $\lVert Uz \rVert = \lVert z \rVert$ for all $z \in \mathbb{C}^r$. In that case $r \le m$, and $U U^* = I_m$ exactly when $r = m$.
2. (Criteria for unitary matrices) Let $\mathbf{q}_1, \dots, \mathbf{q}_n$ be the columns of $Q$, and for $j \in \{1, \dots, n\}$ let $r_j$ be the $j$-th row of $Q$ regarded as an element of $\mathbb{C}^n$. The following eight conditions are equivalent.
   - (가) $Q^* Q = I_n$; that is, $Q$ is a unitary matrix.
   - (나) $Q Q^* = I_n$.
   - (다) $Q$ is invertible and $Q^{-1} = Q^*$.
   - (라) $\mathbf{q}_1, \dots, \mathbf{q}_n$ is an orthonormal sequence in $\mathbb{C}^n$.
   - (마) $\mathbf{q}_1, \dots, \mathbf{q}_n$ is an orthonormal basis of $\mathbb{C}^n$.
   - (바) $r_1, \dots, r_n$ is an orthonormal sequence in $\mathbb{C}^n$.
   - (사) $T_Q : \mathbb{C}^n \to \mathbb{C}^n$ is a unitary map.
   - (아) $\lVert Qz \rVert = \lVert z \rVert$ for all $z \in \mathbb{C}^n$.
3. (Matrices with respect to orthonormal bases) Let $V$, $W$ be complex inner product spaces finite-dimensional over $\mathbb{C}$, let $p$, $q$ be natural numbers, $\mathcal{B} = b_1, \dots, b_p$ an orthonormal basis of $V$, $\mathcal{C} = c_1, \dots, c_q$ an orthonormal basis of $W$, and $T \in L(V, W)$. For the matrix $M = [T]_{\mathcal{C}\mathcal{B}}$ with respect to bases over a field, $T$ is a unitary map exactly when $M^* M = I_p$. In particular, if $p = q$, then $T$ is a unitary map exactly when $[T]_{\mathcal{C}\mathcal{B}}$ is a unitary matrix.
4. (Conjugate transpose, inverse, product) If $Q$ is a unitary matrix, then $Q^* = Q^{-1}$ is also a unitary matrix. If $Q_1$, $Q_2$ are $n \times n$ unitary matrices, then $Q_1 Q_2$ is a unitary matrix.
5. (Eigenvalues) If $Q$ is a unitary matrix and a complex number $\lambda$ is an eigenvalue of $Q$ in the sense of eigenvalues over a field, then $|\lambda| = 1$, where $|\lambda|$ is the modulus of the complex number.
6. (Determinant) If $Q$ is a unitary matrix, then for the determinant over a field, $\det Q \cdot \det(Q^*) = 1$. In particular $\det Q \ne 0$.
7. (Diagonal matrices and small cases) If $d_1, \dots, d_n$ are complex numbers, then $\operatorname{diag}(d_1, \dots, d_n)$ is a unitary matrix exactly when $|d_k| = 1$ for all $k \in \{1, \dots, n\}$. In particular $I_n$, $-I_n$ and $i I_n$ are unitary matrices, and a $1 \times 1$ matrix $\begin{pmatrix} c \end{pmatrix}$ is a unitary matrix exactly when $|c| = 1$.
8. (The real case) If $Q_0 \in M_{n \times n}(\mathbb{R})$, then $\iota(Q_0)$ is a unitary matrix exactly when $Q_0$ is an orthogonal matrix, that is, $Q_0^T Q_0 = I_n$. Moreover, if a complex matrix $M \in M_{n \times n}(\mathbb{C})$ satisfies $\overline{M} = M$, then $M$ is a unitary matrix exactly when $M^T M = I_n$.
:::

## 직관

유니터리 행렬은 [[unitary-map|유니터리 사상]]을 행렬로 본 것입니다. 표준내적에서 $Q^* Q$의 $(j, k)$ 성분은 $k$번째 열과 $j$번째 열의 표준내적이므로, $Q^* Q = I_n$은 "열들이 서로 직교하고 길이가 모두 $1$"이라는 말과 같습니다((2)의 (라)). 실수에서 [[orthogonal-matrix|직교행렬]]이 $Q^T Q = I_n$이었던 자리에 전치행렬 대신 켤레전치가 옵니다. 표준내적의 둘째 자리에 켤레가 붙기 때문입니다.

비유하면 유니터리 행렬은 "좌표축을 돌려 놓되 눈금 간격은 그대로 둔 새 좌표계"입니다. 새 좌표축이 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$이고, 눈금 간격이 그대로인 것이 열이 단위벡터라는 것, 축끼리 직각인 것이 열이 서로 직교한다는 것입니다. 그래서 역행렬은 계산하지 않아도 켤레전치로 바로 적을 수 있습니다((2)의 (다)).

고윳값의 절댓값이 $1$이라는 (5)는 길이를 보존하는 사상이 고유벡터를 늘이거나 줄일 수 없다는 뜻입니다. 실수의 직교행렬에서는 이것이 "실고윳값은 $1$이나 $-1$"이었고, 실고윳값이 없는 직교행렬도 있었습니다. 복소 행렬은 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]에 의해 언제나 고윳값을 갖고, 유니터리 행렬이면 그 고윳값은 모두 절댓값이 $1$인 복소수입니다. 예컨대 [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 회전 $J$는 직교행렬이므로 (8)에 의해 $\iota(J)$는 유니터리 행렬이고, 그 고윳값 $i$와 $-i$는 절댓값이 $1$입니다.

## 성질의 증명

:::proof
아래에서 "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "가역의 ($n$)"은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], "사상의 ($n$)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "유니터리 사상의 ($n$)"은 [[unitary-map|유니터리 사상]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 번호이다. 두 행렬이 같은 것은 [[matrix-over-a-ring|환 위의 행렬]]의 정의에 의해 크기가 같고 모든 성분이 같을 때이고, $I_r$의 $(j, k)$ 성분은 $j = k$일 때 $1$, $j \ne k$일 때 $0$이다. [[dimension-over-a-field|체 위의 차원]]의 (6)과 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 표준내적을 준 $\mathbb{C}^n$은 $\mathbb{C}$ 위에서 $n$차원인 복소 내적공간이다.

**(1)의 증명.** (i)과 (ii): 켤레전치의 (5)의 (i)을 $P = A = U$에 쓰면 모든 $j, k \in \{1, \dots, r\}$에서 $(U^* U)_{j,k} = \langle \mathbf{u}_k, \mathbf{u}_j \rangle$이다. 따라서 $U^* U = I_r$인 것은 정확히 모든 $j$, $k$에서 $\langle \mathbf{u}_k, \mathbf{u}_j \rangle$가 $j = k$일 때 $1$, $j \ne k$일 때 $0$일 때이고, [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 정규직교 열의 정의의 "곧" 꼴에 의해 이것은 정확히 (ii)이다.

(i)과 (iii): 사상의 (3)의 (i)에 의해 $T_U \in L(\mathbb{C}^r, \mathbb{C}^m)$이다. [[complex-adjoint-map|수반사상]]의 (4)에 의해 $(T_U)^* = T_{U^*}$이고, 사상의 (5)에 의해 $T_{U^*} \circ T_U = T_{U^* U}$이며 $i_{\mathbb{C}^r} = T_{I_r}$이다. 사상의 (3)의 (iii)에 의해 $T_{U^* U} = T_{I_r}$인 것은 정확히 $U^* U = I_r$일 때이므로, $(T_U)^* \circ T_U = i_{\mathbb{C}^r}$인 것은 정확히 (i)일 때이다. 유니터리 사상의 (5)에 의해 앞의 등식은 (iii)과 같다.

(iii)과 (iv): $T_U z = Uz$이므로 유니터리 사상의 (1)에 의해 같다.

끝 문장: (iii)이 성립하면 유니터리 사상의 (4)에 의해 $r = \dim_{\mathbb{C}} \mathbb{C}^r \le \dim_{\mathbb{C}} \mathbb{C}^m = m$이다. $r = m$이면 $U^* U = I_m$이므로 가역의 (4)의 마지막 문장에 의해 $U$는 가역이고 $U^{-1} = U^*$이며, 가역의 (1)에 의해 $U U^* = U U^{-1} = I_m$이다. 거꾸로 $U U^* = I_m$이라 하자. $U^* \in M_{r \times m}(\mathbb{C})$이고 켤레전치의 (2)에 의해 $(U^*)^* U^* = U U^* = I_m$이므로, $U^*$는 (i)을 ($m$, $r$의 자리를 바꾸어) 만족한다. 방금 보인 부등식을 $U^*$에 쓰면 $m \le r$이고, 따라서 $r = m$이다.

**(2)의 증명.** (가)에서 (다): 가역의 (4)의 마지막 문장을 $B = Q^*$, $BA = I_n$에 쓰면 $Q$는 가역이고 $Q^{-1} = Q^*$이다. (다)에서 (나): 가역의 (1)에 의해 $Q Q^* = Q Q^{-1} = I_n$이다. (나)에서 (가): 가역의 (4)의 마지막 문장을 $B = Q^*$, $AB = I_n$에 쓰면 $Q$는 가역이고 $Q^* = Q^{-1}$이므로 $Q^* Q = Q^{-1} Q = I_n$이다. 따라서 (가), (나), (다)는 서로 같다.

(가)와 (라): (1)의 (i)과 (ii)를 $m = r = n$, $U = Q$에 쓴 것이다. (라)와 (마): 정규직교 기저는 정의에 의해 정규직교 열이고, 거꾸로 $\mathbb{C}^n$의 길이 $n$인 정규직교 열은 정규직교 기저의 (1)에 의해 정규직교 기저이다. (가)와 (사), (아): (1)의 (i), (iii), (iv)를 $U = Q$에 쓴 것이다.

(나)와 (바): 켤레전치의 (5)의 (ii)를 그 항목의 $A$와 $Q$를 둘 다 이 항목의 $Q$로 두어 쓰면, 모든 $j, k$에서 $(Q Q^*)_{j,k} = \langle r_j, r_k \rangle$이다. 따라서 $Q Q^* = I_n$인 것은 정확히 모든 $j$, $k$에서 $\langle r_j, r_k \rangle$가 $j = k$일 때 $1$, $j \ne k$일 때 $0$일 때이고, 이것은 정규직교 열의 정의의 "곧" 꼴에 의해 (바)이다.

**(3)의 증명.** 수반사상의 (5)의 (ii)에 의해 $[T^*]_{\mathcal{B}\mathcal{C}} = M^*$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)에 의해 $[T^* \circ T]_{\mathcal{B}} = [T^*]_{\mathcal{B}\mathcal{C}} [T]_{\mathcal{C}\mathcal{B}} = M^* M$이고 $[i_V]_{\mathcal{B}} = I_p$이다. 같은 항목의 (3)의 마지막 문장에 의해 $T^* \circ T = i_V$인 것은 정확히 $[T^* \circ T]_{\mathcal{B}} = [i_V]_{\mathcal{B}}$, 곧 $M^* M = I_p$일 때이다. 유니터리 사상의 (5)에 의해 $T^* \circ T = i_V$인 것은 정확히 $T$가 유니터리 사상일 때이다. $p = q$이면 $M$은 $p \times p$ 행렬이고 마지막 문장은 정의 그대로이다.

**(4)의 증명.** $Q$가 유니터리 행렬이면 (2)에 의해 $Q^* = Q^{-1}$이고, 켤레전치의 (2)와 (2)의 (나)에 의해 $(Q^*)^* Q^* = Q Q^* = I_n$이므로 $Q^*$는 유니터리 행렬이다. $Q_1$, $Q_2$가 유니터리 행렬이면 켤레전치의 (2)와 곱의 (3), (4)에 의해
$$
\begin{aligned}
&(Q_1 Q_2)^* (Q_1 Q_2) \\
&\quad = Q_2^* (Q_1^* Q_1) Q_2 \\
&\quad = Q_2^* I_n Q_2 = Q_2^* Q_2 = I_n
\end{aligned}
$$
이다.

**(5)의 증명.** $Q$의 고윳값은 정의에 의해 $T_Q$의 고윳값이다. (2)의 (사)에 의해 $T_Q$는 $\mathbb{C}^n$에서 $\mathbb{C}^n$으로의 유니터리 사상이므로, 유니터리 사상의 (10)에 의해 $|\lambda| = 1$이다.

**(6)의 증명.** (2)의 (나)에 의해 $Q Q^* = I_n$이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 $\det Q \cdot \det(Q^*) = \det(Q Q^*) = \det I_n$이고, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 $\det I_n = 1$이다. $\det Q = 0$이었다면 곱이 $0$이 되므로 $\det Q \ne 0$이다.

**(7)의 증명.** $D = \operatorname{diag}(d_1, \dots, d_n)$이라 하자. 곱의 (1)에 의해 $D$의 $k$번째 열은 $De_k$이고, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (8)에 의해 $De_k = d_k e_k$이다. [[complex-inner-product-space|복소 내적공간]]의 (1)과 표준내적의 (2)에 의해 $j \ne k$이면 $\langle d_j e_j, d_k e_k \rangle = d_j \overline{d_k} \langle e_j, e_k \rangle = 0$이므로 $D$의 열은 직교하는 열이다. [[norm-in-complex-inner-product-space|노름]]의 (3)과 (8)에 의해 $\lVert d_k e_k \rVert = |d_k| \lVert e_k \rVert = |d_k|$이다. 따라서 $D$의 열이 정규직교 열인 것은 정확히 모든 $k$에서 $|d_k| = 1$일 때이고, (2)의 (가)와 (라)에 의해 이것은 $D$가 유니터리 행렬인 것과 같다. [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|1| = |-1| = |i| = 1$이므로 $I_n = \operatorname{diag}(1, \dots, 1)$, $-I_n$, $i I_n$은 유니터리 행렬이다. $1 \times 1$ 행렬 $\begin{pmatrix} c \end{pmatrix}$는 $\operatorname{diag}(c)$이다.

**(8)의 증명.** 켤레전치의 (6)에 의해 $\iota(Q_0)^* = \iota(Q_0^T)$이고, 곱의 (6)에 의해 $\iota(Q_0)^* \iota(Q_0) = \iota(Q_0^T)\iota(Q_0) = \iota(Q_0^T Q_0)$이다. 환 위의 행렬의 (8)의 (i)과 (6)의 (iii)에 의해 $\iota(I_n) = I_n$이므로, $\iota(Q_0)$가 유니터리 행렬인 것은 정확히 $\iota(Q_0^T Q_0) = \iota(I_n)$일 때이고, 환 위의 행렬의 (8)의 (i)과 (6)의 (iv)에 의해 $\iota$가 단사이므로 이것은 정확히 $Q_0^T Q_0 = I_n$일 때이다. 환 위의 행렬의 (7)과 곱의 (7)에 의해 $M_{n \times n}(\mathbb{R})$의 원소, 곱, 전치행렬, $I_n$은 직교행렬의 정의에 쓰인 [[orthogonal-matrix|직교행렬]]의 것과 같으므로 이 조건은 $Q_0$가 직교행렬이라는 것이다. 둘째 문장: 켤레전치의 (6)에 의해 $\overline{M} = M$이면 $M^* = M^T$이므로 $M^* M = I_n$인 것은 정확히 $M^T M = I_n$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[정규화해서 얻는 유니터리 행렬]
[[hermitian-examples|에르미트 행렬과 수반사상의 예]]의 (1)의 $S = \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$는 그 항목에서 $S^{-1} = \tfrac{1}{2} S^*$이므로 $S^* S = 2 I_2$입니다. $S$의 두 열 $(1, i)$, $(1, -i)$는 직교하지만 노름이 $\sqrt{2}$여서 $S$는 유니터리 행렬이 아닙니다. 열을 정규화한
$$
P = (\sqrt{2})^{-1} S = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}
$$
은 [[conjugate-transpose|켤레전치]]의 (2)에 의해 $P^* P = (\sqrt{2})^{-1}(\sqrt{2})^{-1} S^* S = \tfrac{1}{2} \cdot 2 I_2 = I_2$이므로 유니터리 행렬입니다($(\sqrt{2})^{-1}$은 실수이므로 켤레를 붙여도 그대로입니다). 따라서 (2)의 (다)에 의해 $P^{-1} = P^* = (\sqrt{2})^{-1} \begin{pmatrix} 1 & -i \\ 1 & i \end{pmatrix}$입니다. 행으로 확인하면 $r_1 = (\sqrt{2})^{-1}(1, 1)$, $r_2 = (\sqrt{2})^{-1}(i, -i)$이고 $\langle r_1, r_2 \rangle = \tfrac{1}{2}(1 \cdot \overline{i} + 1 \cdot \overline{-i}) = \tfrac{1}{2}(-i + i) = 0$입니다.
:::

:::counterexample[열이 정규직교인 2 × 1 행렬]
$P$의 첫째 열만 떼어 낸 $2 \times 1$ 행렬 $U = (\sqrt{2})^{-1} \begin{pmatrix} 1 \\ i \end{pmatrix}$는 열이 단위벡터 하나이므로 (1)에 의해 $U^* U = I_1$입니다. 그러나 정사각행렬이 아니므로 유니터리 행렬이 아니고, (1)의 끝 문장대로
$$
U U^* = \frac{1}{2} \begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix} \ne I_2
$$
입니다. $(1, 2)$ 성분은 $(\sqrt{2})^{-1} \cdot \overline{(\sqrt{2})^{-1} i} = -\tfrac{1}{2} i$입니다. 정사각행렬이면 (2)에 의해 $U^* U = I$에서 $UU^* = I$가 나오지만, 이 $U$처럼 정사각이 아니면 나오지 않습니다.
:::

## 확인 질문

:::check[$Q = \begin{pmatrix} 0 & i \\ 1 & 0 \end{pmatrix}$의 역행렬은 무엇인가?]
열 $(0, 1)$과 $(i, 0)$은 $\langle (0, 1), (i, 0) \rangle = 0 \cdot \overline{i} + 1 \cdot \overline{0} = 0$이고 노름이 모두 $1$이므로 정규직교 열이고, (2)의 (라)에 의해 $Q$는 유니터리 행렬입니다. 따라서 (2)의 (다)에 의해 $Q^{-1} = Q^* = \begin{pmatrix} 0 & 1 \\ -i & 0 \end{pmatrix}$입니다. 곱하면 $Q Q^* = \begin{pmatrix} i(-i) & 0 \\ 0 & 1 \end{pmatrix} = I_2$입니다.
:::

:::check[$1 \times 1$ 행렬 $\begin{pmatrix} c \end{pmatrix}$가 유니터리 행렬이면서 에르미트 행렬이면 $c$는 무엇인가?]
(7)에 의해 $|c| = 1$이고, [[complex-self-adjoint-map|에르미트 행렬]]의 (5)의 (i)에 의해 $c$는 실수 $a$를 옮긴 $\iota(a)$입니다. [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|a| = |\iota(a)| = 1$이고, [[absolute-value|실수의 절댓값]]의 정의에 의해 $a$는 $1$이거나 $-1$입니다. 곧 $c = 1$이거나 $c = -1$이고, 둘 다 실제로 유니터리이면서 에르미트입니다.
:::
