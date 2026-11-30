---
title: 켤레전치
title_en: Conjugate Transpose
aliases: [켤레 전치, 켤레전치행렬, conjugate transpose, Hermitian adjoint, Hermitian transpose]
kind: definition
field: linear-algebra
msc: ["15A04", "15B57"]
level: undergrad
summary: 복소 행렬 A 의 켤레 행렬의 전치행렬을 A 의 켤레전치 A* 라 한다. (k, j) 성분은 A 의 (j, k) 성분의 켤레이고, 합·스칼라배·곱·가역성에 대한 계산 법칙이 성립하며, ℂⁿ 의 표준내적에서 ⟨Az, w⟩ = ⟨z, A*w⟩ 이고 이 등식을 만족하는 행렬은 A* 뿐이다. P*A 의 성분은 열끼리의 표준내적이고, 실행렬을 옮긴 행렬의 켤레전치는 전치행렬을 옮긴 것이다.
requires: [complex-field, complex-conjugate, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, complex-inner-product-space, standard-complex-inner-product, complex-eigenvalue-examples]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절 1.2 Inner product and norm in Cⁿ, p.118; 5절 5.1 Adjoint matrices and adjoint operators 와 5.1.1 Uniqueness of the adjoint, p.142; 5.1.3 Useful formulas, p.143; 5.2절 Theorem 5.1 의 'matrix' 증명, p.144; 6절 6.2 Examples 의 첫 문단, p.148
    checked: original
    note: "정의는 출처 1.2절(p.118)과 5.1절(p.142)이다. 출처는 A* := \\overline{A^T}, 곧 전치한 뒤 성분마다 켤레를 취한 것으로 정의하고(p.142, PDF 그림으로 확인) 이것을 Hermitian adjoint(또는 adjoint)라 부른다. 이 항목은 켤레 행렬의 전치 (\\overline{A})^T 로 정의하고 (1)에서 두 순서가 같은 행렬임을 보였다. 이름 '켤레전치'와 기호를 복소 행렬에만 쓰는 것은 이 사이트의 약속이다. (1)의 'A* 의 k 번째 행은 A 의 k 번째 열의 켤레'는 출처 Theorem 5.1 의 'matrix' 증명(p.144)이 'a_k* is the row number k of A*' 라고 쓰는 것이다. (2)의 (AB)* = B*A* 와 (A*)* = A 는 출처 5.1절(p.142)이 켤레와 곱의 교환 \\overline{zw} = \\overline{z}\\,\\overline{w}, 이중 켤레 \\overline{\\overline{z}} = z 로 보이는 것이고, (A + A')*, (αA)* = ᾱA*, (AB)*, (A*)* 는 출처 5.1.3절(p.143)의 1–4 이다. 출처는 5.1.3 의 증명을 독자에게 맡긴다. (4)의 첫 등식은 출처 5.1절(p.142)의 main identity 이다. 출처는 (Ax, y) = y*Ax = (A*y)*x = (x, A*y) 로 증명하고 그 다음 줄에 근거로 (A*x)* = x*(A*)* = x*A 를 적는데, 증명에 필요한 것은 y 로 쓴 (A*y)* = y*A 이다. 이 항목은 1 × 1 행렬과 복소수를 같은 것으로 보지 않으려고 표준기저로 펼친 이중합으로 증명했다. (4)의 유일성은 출처 5.1.1절(p.142)이고 출처도 Corollary 1.5 로 증명한다. (5)의 P*A 의 성분은 출처 6.2절(p.148)이 'U 가 isometry 인 것은 열이 정규직교계일 때'라는 것을 U*U 를 직접 계산해 확인할 수 있다고 적는 그 계산이고, 출처 Theorem 5.1 의 증명(p.144)이 (x, a_k) = a_k* x 로 쓰는 것과 같은 계산이다. (6)의 실행렬은 출처 1.2절(p.118)의 'for a real matrix A, A* = Aᵀ' 를 ι 로 옮겨 적은 것이다. 예시 '켤레전치로 본 두 열의 직교'는 출처 6.2절(p.148)이 열이 정규직교계인지를 U*U 를 계산해 확인할 수 있다고 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 증명의 x/y 오식 대조, 실행렬 경계의 설명 문장). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$m$, $n$, $r$이 자연수라 하자. 복소 행렬, 켤레 행렬 $\overline{A}$, 성분 $a_{j,k}$, 열 $\mathbf{a}_k$, 행, 단위행렬 $I_n$, 영행렬 $O$, 대각행렬과 $\operatorname{diag}$, 위삼각행렬과 아래삼각행렬, 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 가역과 $A^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate]]의 것이고, $\mathbb{C}^n$의 표준내적 $\langle z, w \rangle$는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 것이며, 읽는 약속은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이다.

$A \in M_{m \times n}(\mathbb{C})$의 **켤레전치**(conjugate transpose) $A^*$를
$$
A^* = (\overline{A})^T
$$
로 정한다. 곧 $A^*$는 $A$의 켤레 행렬의 전치행렬이고 $M_{n \times m}(\mathbb{C})$의 원소이다. 기호 $A^*$는 복소 행렬에만 쓴다.

다음이 성립한다. 아래에서 $A, A' \in M_{m \times n}(\mathbb{C})$, $B \in M_{n \times r}(\mathbb{C})$, $\alpha \in \mathbb{C}$이다.

1. (성분과 열, 행) 모든 $k \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$에서 $(A^*)_{k,j} = \overline{a_{j,k}}$이다. 또 $A^* = \overline{A^T}$이다. $A^*$의 $k$번째 행은 $A$의 $k$번째 열의 켤레 $\overline{\mathbf{a}_k}$이고, $A^*$의 $j$번째 열은 $A$의 $j$번째 행의 켤레이다. $D = \operatorname{diag}(d_1, \dots, d_n)$이면 $D^* = \operatorname{diag}(\overline{d_1}, \dots, \overline{d_n})$이다. $m = n$이고 $A$가 위삼각행렬이면 $A^*$는 아래삼각행렬이다.
2. (계산 법칙) $(A + A')^* = A^* + A'^*$, $(\alpha A)^* = \overline{\alpha} A^*$, $(-A)^* = -A^*$, $(A^*)^* = A$, $(AB)^* = B^* A^*$이다. $I_n^* = I_n$이고, 영행렬의 켤레전치는 영행렬이다.
3. (가역) $m = n$이라 하자. $A$가 가역인 것은 정확히 $A^*$가 가역일 때이고, 이때 $(A^*)^{-1} = (A^{-1})^*$이다.
4. (표준내적에서 옮기기) 모든 $z \in \mathbb{C}^n$과 $w \in \mathbb{C}^m$에서
   $$
   \begin{aligned}
   \langle Az, w \rangle &= \langle z, A^* w \rangle, \\
   \langle w, Az \rangle &= \langle A^* w, z \rangle
   \end{aligned}
   $$
   이다. 각 등식의 왼쪽은 $\mathbb{C}^m$의, 오른쪽은 $\mathbb{C}^n$의 표준내적이다. 거꾸로 $C \in M_{n \times m}(\mathbb{C})$가 모든 $z \in \mathbb{C}^n$, $w \in \mathbb{C}^m$에서 $\langle Az, w \rangle = \langle z, Cw \rangle$를 만족하면 $C = A^*$이다.
5. (곱의 성분과 표준내적) $p$가 자연수라 하자.
   - (i) $P \in M_{m \times p}(\mathbb{C})$의 $j$번째 열을 $\mathbf{p}_j$라 하면, 모든 $j \in \{1, \dots, p\}$, $k \in \{1, \dots, n\}$에서 $(P^* A)_{j,k} = \langle \mathbf{a}_k, \mathbf{p}_j \rangle$이다($\mathbb{C}^m$의 표준내적). 특히 $(A^* A)_{j,k} = \langle \mathbf{a}_k, \mathbf{a}_j \rangle$이다.
   - (ii) $Q \in M_{p \times n}(\mathbb{C})$라 하고, $A$의 $j$번째 행을 $u_j$, $Q$의 $k$번째 행을 $v_k$라 하면, 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, p\}$에서 $(AQ^*)_{j,k} = \langle u_j, v_k \rangle$이다($\mathbb{C}^n$의 표준내적). 특히 $(AA^*)_{j,k} = \langle u_j, u_k \rangle$이다.
6. (실수의 경우) 실행렬 $A_0 \in M_{m \times n}(\mathbb{R})$에 대하여 $\iota(A_0)^* = \iota(A_0^T)$이다. 또 복소 행렬 $M$에 대하여 $M^* = M^T$인 것은 정확히 $\overline{M} = M$일 때, 곧 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (iv)에 의해 $M$이 어떤 실행렬을 옮긴 것일 때이다.
:::

:::english
Let $m$, $n$, $r$ be natural numbers. Complex matrices, the conjugate matrix $\overline{A}$, entries $a_{j,k}$, columns $\mathbf{a}_k$, rows, the identity matrix $I_n$, the zero matrix $O$, diagonal matrices and $\operatorname{diag}$, upper and lower triangular matrices, and the transferred matrix $\iota(A)$ are those of matrices over a ring; the matrix product and the transpose $A^T$ are those of the matrix product and transpose over a ring; invertibility and $A^{-1}$ are those of invertible matrices over a field. The conjugate $\overline{z}$ is that of the complex conjugate, $\langle z, w \rangle$ is the standard inner product on $\mathbb{C}^n$, and the reading convention is that of complex inner product spaces.

The **conjugate transpose** $A^*$ of $A \in M_{m \times n}(\mathbb{C})$ is defined by
$$
A^* = (\overline{A})^T.
$$
That is, $A^*$ is the transpose of the conjugate matrix of $A$, an element of $M_{n \times m}(\mathbb{C})$. The symbol $A^*$ is used only for complex matrices.

The following hold, where $A, A' \in M_{m \times n}(\mathbb{C})$, $B \in M_{n \times r}(\mathbb{C})$ and $\alpha \in \mathbb{C}$.

1. (Entries, columns and rows) For all $k \in \{1, \dots, n\}$ and $j \in \{1, \dots, m\}$, $(A^*)_{k,j} = \overline{a_{j,k}}$. Also $A^* = \overline{A^T}$. The $k$-th row of $A^*$ is the conjugate $\overline{\mathbf{a}_k}$ of the $k$-th column of $A$, and the $j$-th column of $A^*$ is the conjugate of the $j$-th row of $A$. If $D = \operatorname{diag}(d_1, \dots, d_n)$, then $D^* = \operatorname{diag}(\overline{d_1}, \dots, \overline{d_n})$. If $m = n$ and $A$ is upper triangular, then $A^*$ is lower triangular.
2. (Rules) $(A + A')^* = A^* + A'^*$, $(\alpha A)^* = \overline{\alpha} A^*$, $(-A)^* = -A^*$, $(A^*)^* = A$, and $(AB)^* = B^* A^*$. Moreover $I_n^* = I_n$, and the conjugate transpose of a zero matrix is a zero matrix.
3. (Invertibility) Let $m = n$. Then $A$ is invertible exactly when $A^*$ is invertible, and in that case $(A^*)^{-1} = (A^{-1})^*$.
4. (Moving across the standard inner product) For all $z \in \mathbb{C}^n$ and $w \in \mathbb{C}^m$,
   $$
   \begin{aligned}
   \langle Az, w \rangle &= \langle z, A^* w \rangle, \\
   \langle w, Az \rangle &= \langle A^* w, z \rangle,
   \end{aligned}
   $$
   where in each equality the left-hand side is the standard inner product of $\mathbb{C}^m$ and the right-hand side that of $\mathbb{C}^n$. Conversely, if $C \in M_{n \times m}(\mathbb{C})$ satisfies $\langle Az, w \rangle = \langle z, Cw \rangle$ for all $z \in \mathbb{C}^n$ and $w \in \mathbb{C}^m$, then $C = A^*$.
5. (Entries of products and standard inner products) Let $p$ be a natural number.
   - (i) If $P \in M_{m \times p}(\mathbb{C})$ has $j$-th column $\mathbf{p}_j$, then $(P^* A)_{j,k} = \langle \mathbf{a}_k, \mathbf{p}_j \rangle$ for all $j \in \{1, \dots, p\}$ and $k \in \{1, \dots, n\}$ (the standard inner product of $\mathbb{C}^m$). In particular $(A^* A)_{j,k} = \langle \mathbf{a}_k, \mathbf{a}_j \rangle$.
   - (ii) Let $Q \in M_{p \times n}(\mathbb{C})$, let $u_j$ be the $j$-th row of $A$ and $v_k$ the $k$-th row of $Q$. Then $(AQ^*)_{j,k} = \langle u_j, v_k \rangle$ for all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, p\}$ (the standard inner product of $\mathbb{C}^n$). In particular $(AA^*)_{j,k} = \langle u_j, u_k \rangle$.
6. (The real case) For a real matrix $A_0 \in M_{m \times n}(\mathbb{R})$, $\iota(A_0)^* = \iota(A_0^T)$. Moreover, for a complex matrix $M$, $M^* = M^T$ exactly when $\overline{M} = M$, that is, by item (8)(iv) of matrices over a ring, exactly when $M$ is the transfer of some real matrix.
:::

## 직관

켤레전치는 행렬을 전치하면서 모든 성분에 켤레를 붙인 것입니다. 실수 행렬에서는 켤레가 아무것도 바꾸지 않으므로 그냥 전치행렬이고((6)), 복소 행렬에서 켤레를 붙이는 까닭은 (4)에 있습니다. ℂⁿ 의 표준내적은 둘째 자리 벡터의 성분에 켤레를 붙여 곱해 더하므로, 행렬 $A$를 첫째 자리에서 둘째 자리로 옮기면 그 성분도 켤레가 되어 나옵니다. 비유하면 내적은 "둘째 자리에 들어가는 것은 거울에 비춰 본다"는 규칙이 있는 저울이고, $A$를 저울의 반대편으로 옮기려면 $A$도 거울에 비친 모습, 곧 켤레로 바꿔야 한다는 것입니다. 성분 가운데 실수가 아닌 것이 있는 행렬에서는 전치행렬이 켤레전치와 다르고, 전치행렬로 옮기면 (4)가 깨질 수 있습니다(아래 반례).

(5)는 $P^* A$의 성분이 $A$의 열과 $P$의 열의 표준내적이라는 것입니다. 실수에서 $P^T A$의 성분이 열끼리의 표준내적이었던 것과 같고, 복소수에서는 내적의 둘째 자리, 곧 켤레가 붙는 쪽이 $P$의 열입니다. 그래서 $A^* A$가 단위행렬인지를 보면 $A$의 열이 정규직교 열인지를 알 수 있습니다.

이름에 대하여: 강의 "선형대수 2"의 [[adjugate-matrix|수반행렬]] $\operatorname{adj} A$(adjugate)는 여인수로 만든 행렬이고, 켤레전치와 다른 것입니다. 출처는 켤레전치를 adjoint 라고도 부르지만, 이 사이트에서 adjoint 의 번역인 "수반사상"은 내적공간 사이의 선형사상에만 씁니다.

## 성질의 증명

:::proof
아래에서 "행렬의 ($n$)"은 [[matrix-over-a-ring|환 위의 행렬]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "표준내적의 ($n$)"은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 번호이다. 켤레를 취하는 함수는 켤레의 (6)에 의해 환 동형사상이고 $1$을 $1$로 보내므로, 행렬의 (8)의 (i)에 의해 행렬의 (6)의 (ii)–(iv)를 켤레 행렬에 쓸 수 있다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙을 쓴다. 두 행렬이 같다는 것은 행렬의 (2)의 (ii)에 의해 모든 성분이 같다는 것으로 보인다.

**(1)의 증명.** 전치행렬의 정의와 행렬의 (6)의 켤레 행렬의 정의에 의해 $(A^*)_{k,j} = (\overline{A})_{j,k} = \overline{a_{j,k}}$이다. 곱의 (6)의 $\overline{M^T} = \overline{M}^T$를 $M = A$에 쓰면 $\overline{A^T} = (\overline{A})^T = A^*$이다. $A^*$의 $k$번째 행은 $j$에서의 값이 $(A^*)_{k,j} = \overline{a_{j,k}}$인 $\mathbb{C}^m$의 원소이고, $\mathbf{a}_k$의 $j$번째 값이 $a_{j,k}$이므로 이것은 행렬의 (6)의 켤레 열 $\overline{\mathbf{a}_k}$이다. $A^*$의 $j$번째 열은 $k$에서의 값이 $\overline{a_{j,k}}$인 $\mathbb{C}^n$의 원소이고, $A$의 $j$번째 행의 $k$번째 값은 $a_{j,k}$이므로 그 켤레이다.

$D = \operatorname{diag}(d_1, \dots, d_n)$이면 $j \ne k$에서 $(D^*)_{k,j} = \overline{0} = 0$(켤레의 (4)의 $\overline{\iota(x)} = \iota(x)$에서 $x = 0$으로 두고 [[complex-field|복소수체]]의 (2)의 (i)의 $\iota(0) = 0$을 쓴다)이고 $(D^*)_{k,k} = \overline{d_k}$이다. 따라서 $D^*$는 대각행렬이고 $(k, k)$ 성분이 $\overline{d_k}$이므로, 행렬의 (4)의 $\operatorname{diag}$의 유일성에 의해 $D^* = \operatorname{diag}(\overline{d_1}, \dots, \overline{d_n})$이다. $A$가 위삼각행렬이고 $k < j$이면 $j > k$이므로 $a_{j,k} = 0$이고 $(A^*)_{k,j} = \overline{0} = 0$이다. 따라서 $A^*$는 아래삼각행렬이다.

**(2)의 증명.** 행렬의 (6)의 (ii)와 곱의 (5)의 (i)에 의해
$$
\begin{aligned}
(A + A')^* &= (\overline{A} + \overline{A'})^T \\
&= \overline{A}^T + \overline{A'}^T = A^* + A'^*
\end{aligned}
$$
이고, $(\alpha A)^* = (\overline{\alpha}\,\overline{A})^T = \overline{\alpha}\,\overline{A}^T = \overline{\alpha} A^*$이다. $(-A)^*$의 $(k, j)$ 성분은 (1)과 켤레의 (2)에 의해 $\overline{-a_{j,k}} = -\overline{a_{j,k}}$이고, 이것은 $-A^*$의 $(k, j)$ 성분이다. 곱의 (6)을 $M = \overline{A}$에 쓰고 행렬의 (8)의 (ii)와 곱의 (5)의 (i)을 쓰면
$$
\begin{aligned}
(A^*)^* &= \bigl(\overline{\overline{A}^T}\bigr)^T = \bigl(\overline{\overline{A}}^{\,T}\bigr)^T \\
&= (A^T)^T = A
\end{aligned}
$$
이다. 곱의 (6)의 $\overline{MN} = \overline{M}\,\overline{N}$과 곱의 (5)의 (iii)에 의해 $(AB)^* = (\overline{A}\,\overline{B})^T = \overline{B}^T \overline{A}^T = B^* A^*$이다. 행렬의 (8)의 (i)에 의해 $\overline{I_n} = I_n$이므로 곱의 (5)의 (i)에 의해 $I_n^* = I_n^T = I_n$이다. 영행렬 $O$의 켤레전치의 모든 성분은 (1)에 의해 $\overline{0} = 0$이므로 영행렬이다.

**(3)의 증명.** $A$가 가역이면 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)에 의해 $A^{-1}A = I_n$이고 $AA^{-1} = I_n$이다. (2)에 의해
$$
\begin{aligned}
(A^{-1})^* A^* &= (A A^{-1})^* = I_n^* = I_n, \\
A^* (A^{-1})^* &= (A^{-1} A)^* = I_n^* = I_n
\end{aligned}
$$
이다. 따라서 $A^*$는 왼쪽 가역이고 오른쪽 가역이므로 가역이고, 그 항목의 (1)에 의해 $(A^*)^{-1} = (A^{-1})^*$이다. 거꾸로 $A^*$가 가역이면 방금 보인 것을 $A^*$에 써서 $(A^*)^*$가 가역이고, (2)에 의해 그것은 $A$이다.

**(4)의 증명.** 표준기저를 $e_1, \dots, e_n \in \mathbb{C}^n$과 $e_1, \dots, e_m \in \mathbb{C}^m$으로 쓰자(행렬의 (1)의 (v)에 의해 체 위의 벡터공간의 표준기저와 같다). 행렬의 (1)의 (iv)에 의해 $w = \sum_{j=1}^{m} w_j e_j$, $z = \sum_{k=1}^{n} z_k e_k$이고, 곱의 (1)에 의해 $Az = \sum_{k=1}^{n} z_k \mathbf{a}_k$이며, $A^*$의 $j$번째 열을 $\mathbf{c}_j$라 하면 $A^* w = \sum_{j=1}^{m} w_j \mathbf{c}_j$이다. 표준내적의 (1)에 의해 두 표준내적은 복소 내적이므로, 내적의 (3)의 (ii)에 의해
$$
\begin{aligned}
\langle Az, w \rangle &= \sum_{k=1}^{n} \sum_{j=1}^{m} z_k \overline{w_j} \langle \mathbf{a}_k, e_j \rangle, \\
\langle z, A^* w \rangle &= \sum_{k=1}^{n} \sum_{j=1}^{m} z_k \overline{w_j} \langle e_k, \mathbf{c}_j \rangle
\end{aligned}
$$
이다. 표준내적의 (2)에 의해 $\langle \mathbf{a}_k, e_j \rangle$는 $\mathbf{a}_k$의 $j$번째 값 $a_{j,k}$이고, $\langle e_k, \mathbf{c}_j \rangle$는 $\mathbf{c}_j$의 $k$번째 값 $(A^*)_{k,j}$의 켤레이며, (1)과 켤레의 (1)에 의해 $\overline{(A^*)_{k,j}} = \overline{\overline{a_{j,k}}} = a_{j,k}$이다. 두 이중합의 항이 모두 같으므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (3)에 의해 두 값은 같다. 둘째 등식은 첫째 등식의 양쪽에 내적의 조건 (i)을 쓴 것이다. 곧 $\langle w, Az \rangle = \overline{\langle Az, w \rangle} = \overline{\langle z, A^* w \rangle} = \langle A^* w, z \rangle$이다.

거꾸로 $C$가 조건을 만족하면 각 $w$에서 모든 $z$에 대하여 $\langle z, Cw \rangle = \langle Az, w \rangle = \langle z, A^* w \rangle$이므로, 내적의 (7)의 첫 문장을 자리를 바꾼 등식으로 쓰면 $Cw = A^* w$이다. 모든 $w$에서 그러므로 곱의 (2)의 마지막 문장에 의해 $C = A^*$이다.

**(5)의 증명.** (i) 곱의 정의와 (1)에 의해 $(P^* A)_{j,k} = \sum_{l=1}^{m} \overline{p_{l,j}}\, a_{l,k}$이다. 한편 표준내적의 정의에 의해 $\langle \mathbf{a}_k, \mathbf{p}_j \rangle = \sum_{l=1}^{m} a_{l,k} \overline{p_{l,j}}$이다. $\mathbb{C}$의 곱셈의 교환법칙에 의해 두 합의 항이 같으므로 환의 유한 합의 (3)에 의해 두 값은 같다. $P = A$로 두면 둘째 문장이다.

(ii) 곱의 정의와 (1)에 의해 $(AQ^*)_{j,k} = \sum_{l=1}^{n} a_{j,l} \overline{q_{k,l}}$이다. $u_j$의 $l$번째 값은 $a_{j,l}$이고 $v_k$의 $l$번째 값은 $q_{k,l}$이므로, 이것은 표준내적의 정의의 $\langle u_j, v_k \rangle$이다. $Q = A$로 두면 둘째 문장이다.

**(6)의 증명.** 행렬의 (8)의 (iv)의 마지막 문장에 의해 $\overline{\iota(A_0)} = \iota(A_0)$이므로, 곱의 (6)의 $\iota(A_0^T) = \iota(A_0)^T$에 의해 $\iota(A_0)^* = \iota(A_0)^T = \iota(A_0^T)$이다. 복소 행렬 $M$에서 $M^* = \overline{M}^T$이므로, $\overline{M} = M$이면 $M^* = M^T$이다. 거꾸로 $\overline{M}^T = M^T$이면 양쪽을 다시 전치하고 곱의 (5)의 (i)을 쓰면 $\overline{M} = M$이다. 마지막 말은 행렬의 (8)의 (iv)의 첫 문장이다. $\blacksquare$
:::

## 예시와 반례

:::example[2 × 3 복소 행렬의 켤레전치와 표준내적]
$$
A = \begin{pmatrix} 1 & i & 0 \\ 2 & 1 - i & 3i \end{pmatrix}
$$
이면 (1)에 의해 $(A^*)_{k,j} = \overline{a_{j,k}}$이므로
$$
A^* = \begin{pmatrix} 1 & 2 \\ -i & 1 + i \\ 0 & -3i \end{pmatrix}
$$
입니다. $z = (1, 1, 0) \in \mathbb{C}^3$, $w = (i, 1) \in \mathbb{C}^2$로 (4)를 확인합니다. $Az = (1 + i,\ 2 + 1 - i) = (1 + i,\ 3 - i)$이고
$$
\begin{aligned}
\langle Az, w \rangle &= (1 + i)\overline{i} + (3 - i)\overline{1} \\
&= (1 + i)(-i) + 3 - i \\
&= 4 - 2i
\end{aligned}
$$
입니다. 한편 $A^* w = (i + 2,\ -i \cdot i + (1 + i),\ -3i) = (2 + i,\ 2 + i,\ -3i)$이고
$$
\begin{aligned}
\langle z, A^* w \rangle &= \overline{2 + i} + \overline{2 + i} + 0 \\
&= 4 - 2i
\end{aligned}
$$
로 같습니다.
:::

:::counterexample[켤레 없이 전치만 한 행렬로 내적을 옮긴 계산]
위 예시의 $A$에서 전치행렬 $A^T$로 옮기면 $A^T w = (i + 2,\ i \cdot i + (1 - i),\ 3i) = (2 + i,\ -i,\ 3i)$이고 $\langle z, A^T w \rangle = \overline{2 + i} + \overline{-i} = 2 - i + i = 2$입니다. 이것은 $\langle Az, w \rangle = 4 - 2i$와 다르므로 $A^T$는 (4)의 등식을 만족하지 않습니다.

[[complex-eigenvalue-examples|복소 행렬의 고윳값의 예]]의 (4)의 복소 대칭행렬 $M = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$은 $M^T = M$이지만 $M^* = \begin{pmatrix} 1 & -i \\ -i & -1 \end{pmatrix} \ne M$입니다. 성분에 실수가 아닌 $i$가 있어 $\overline{M} \ne M$이므로 (6)과 어긋나지 않습니다.
:::

:::example[켤레전치로 본 두 열의 직교]
$$
A = \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}
$$
의 열은 $\mathbf{a}_1 = (1, i)$, $\mathbf{a}_2 = (1, -i)$입니다. $A^* = \begin{pmatrix} 1 & -i \\ 1 & i \end{pmatrix}$이고
$$
A^* A = \begin{pmatrix} 1 + 1 & 1 - 1 \\ 1 - 1 & 1 + 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}
$$
입니다. (5)의 (i)에 의해 비대각성분 $0$은 $\langle \mathbf{a}_2, \mathbf{a}_1 \rangle = 1 \cdot \overline{1} + (-i)\overline{i} = 1 + (-i)(-i) = 0$이라는 것이고, 대각성분 $2$는 $\langle \mathbf{a}_1, \mathbf{a}_1 \rangle = 1 + i\,\overline{i} = 2$와 $\langle \mathbf{a}_2, \mathbf{a}_2 \rangle = 2$입니다. 켤레 없이 $A^T A$를 계산하면 $(1, 1)$ 성분이 $1 \cdot 1 + i \cdot i = 0$이 되어, 영벡터가 아닌 열 $\mathbf{a}_1$에서 "자기 자신과의 곱"이 $0$으로 나옵니다.
:::

## 확인 질문

:::check[복소수 $c$로 된 $1 \times 1$ 행렬 $(c)$의 켤레전치는 무엇이고, 그것이 $(c)$와 같은 것은 언제인가?]
(1)에 의해 $(c)^* = (\overline{c})$입니다. $(\overline{c}) = (c)$인 것은 $\overline{c} = c$일 때이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 그것은 정확히 $c$가 실수인 복소수일 때입니다.
:::

:::check[$A \in M_{3 \times 2}(\mathbb{C})$에서 $A^* A$가 영행렬이면 $A$는 무엇인가?]
$A$는 영행렬입니다. (5)의 (i)에 의해 $k = 1, 2$에서 $(A^* A)_{k,k} = \langle \mathbf{a}_k, \mathbf{a}_k \rangle = 0$이고, [[complex-inner-product-space|복소 내적공간]]의 (4)에 의해 $\mathbf{a}_k = 0$입니다. 두 열이 모두 영벡터이므로 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 $A = O$입니다.
:::
