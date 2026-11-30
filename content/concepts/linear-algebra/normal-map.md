---
title: 정규사상과 정규행렬
title_en: Normal Maps and Normal Matrices
aliases: [정규사상, 정규행렬, 정규 연산자, normal map, normal operator, normal matrix]
kind: definition
field: linear-algebra
msc: ["15A04", "15B57", "47B15"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 ℂ-선형사상 T 가 T*∘T = T∘T* 이면 정규사상이라 하고, 복소 정사각행렬 A 가 A*A = AA* 이면 정규행렬이라 한다. 자기수반사상, 같은 공간 위의 유니터리 사상, 복소수배 c i_V 는 정규이고, 정규인 것은 모든 x 에서 ‖Tx‖ = ‖T*x‖ 인 것과 같다. 정규사상에서 λ i_V 를 빼도 정규이고, T 와 T* 의 핵은 같다. 유니터리 닮음은 정규성을 지키고, 유니터리 대각화 가능한 행렬은 정규이다.
requires: [complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, linear-maps-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, complex-polarization-identity, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-adjoint-map, complex-self-adjoint-map, complex-eigenvalue-examples, unitary-map, unitary-matrix, change-of-orthonormal-basis-complex, orthogonal-matrix]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators 의 Definition(normal)과 그 앞뒤 문단, p.167; Theorem 2.4 의 증명, p.168; Proposition 2.5 와 그 증명, pp.168–169; 2절 연습문제 2.1 a), f), 2.2, 2.3, p.169. 6장 5절 Theorem 5.3 의 증명, p.193"
    checked: original
    note: "정의는 출처 p.167 의 'An operator (matrix) N is called normal if N*N = NN*' 이다. 출처는 바로 앞에서 대각행렬 D 가 D*D = DD* 를 만족한다고 적고, 뒤에서 자기수반 연산자와 X 에서 X 로의 unitary operator 가 정규라고 적으며, 정규 연산자는 한 공간 위에서 작용하는 연산자라고 적는다(p.167). 이 항목의 정의가 T ∈ L(V, V) 에만 정규라는 말을 쓰는 것이 그것이고, (1)이 그 예들이다. 출처는 사상과 행렬에 같은 이름을 쓰고 이 항목은 사상에 '정규사상', 행렬에 '정규행렬'을 쓴다. (2)는 출처 Proposition 2.5(p.168)이다. 출처는 역방향을 극화 항등식으로 (N*Nx, y) = (NN*x, y) 를 보여 증명하고, 이 항목은 선형사상의 복소 극화 항등식 항목의 (3)으로 ⟨Tx, x⟩ 꼴만 비교해 증명했다. (1)의 (iv)는 출처 연습문제 2.1 f)(p.169)이고, (1)의 (ii)는 2.1 a)이다. (7)의 둘째 문장은 출처 연습문제 2.3(p.169)이다. (8)의 실직교행렬은 출처 6장 5절 Theorem 5.3 의 증명(p.193)이 'Any orthogonal matrix is normal' 이라고 적는 것이다. 출처 연습문제 2.2(p.169)는 정규 연산자의 합이 정규인지 묻는다. 반례 '정규가 아닌 위삼각행렬 U'에서 U*U 의 (1, 1) 성분 1 과 UU* 의 (1, 1) 성분 2 가 다른 것은, 출처 Theorem 2.4 의 증명(p.168)이 위삼각행렬 N 에서 (N*N)_{1,1} = |a_{1,1}|² 와 (NN*)_{1,1} = |a_{1,1}|² + ⋯ + |a_{1,n}|² 를 비교하는 것과 같은 계산이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 유니터리·정규 판정 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $L(V, V)$와 그 연산, 영사상 $o$, $i_V$, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], $\operatorname{Ker}$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $T$가 **정규사상**(normal map)인 것은 정확히
$$
T^* \circ T = T \circ T^*
$$
일 때이고, 이때 "$T$는 정규이다"라고도 한다. 정규사상은 정의역과 공역이 같은 사상에만 말한다.

$n$이 자연수일 때 $A \in M_{n \times n}(\mathbb{C})$가 **정규행렬**(normal matrix)인 것은 정확히 $A^* A = A A^*$일 때이고, 이때 "$A$는 정규이다"라고도 한다. $A^*$는 [[conjugate-transpose|켤레전치]]이다.

다음이 성립한다. 아래에서 $n$은 자연수이고 $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다. 자기수반사상과 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 유니터리 닮음과 유니터리 대각화 가능은 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 것이다.

1. (정규인 것들)
   - (i) 자기수반사상은 정규이다.
   - (ii) 유니터리 사상 $T : V \to V$는 정규이다.
   - (iii) 모든 복소수 $c$에서 $c\, i_V$는 정규이다. 영사상 $o \in L(V, V)$는 정규이다.
   - (iv) $T$가 정규이면 $T^*$도 정규이다.
   - (v) (행렬) 에르미트 행렬, 유니터리 행렬, 대각행렬([[matrix-over-a-ring|환 위의 행렬]]의 것)은 정규이다. $A$가 정규이면 $A^*$도 정규이다.
2. (노름으로 쓴 판정) $T$가 정규인 것은 정확히 모든 $x \in V$에서 $\lVert Tx \rVert = \lVert T^* x \rVert$일 때이다.
3. ($T - \lambda i_V$) $T$가 정규이고 $\lambda \in \mathbb{C}$이면 $T - \lambda i_V$도 정규이고 $(T - \lambda i_V)^* = T^* - \overline{\lambda}\, i_V$이다. 여기서 $T - \lambda i_V$는 $L(V, V)$에서의 차이다.
4. (핵) $T$가 정규이면 $\operatorname{Ker} T = \operatorname{Ker} T^*$이다.
5. (정규직교 기저에 관한 행렬) $V \ne \{0_V\}$이고 $\mathcal{B}$가 $V$의 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]이면, $T$가 정규인 것은 정확히 [[matrix-in-bases-over-a-field|기저에 관한 행렬]] $[T]_{\mathcal{B}}$가 정규일 때이다.
6. (행렬의 사상) $A \in M_{n \times n}(\mathbb{C})$가 정규인 것은 정확히 $T_A : \mathbb{C}^n \to \mathbb{C}^n$이 정규일 때이다.
7. (유니터리 닮음) $A, B \in M_{n \times n}(\mathbb{C})$가 유니터리 닮았으면, $A$가 정규인 것은 정확히 $B$가 정규일 때이다. 유니터리 대각화 가능한 행렬은 정규이다.
8. (실수의 경우) $A_0 \in M_{n \times n}(\mathbb{R})$이고 $\iota(A_0)$가 환 위의 행렬의 (8)의 복소수로 옮긴 행렬이면, $\iota(A_0)$가 정규인 것은 정확히 $A_0^T A_0 = A_0 A_0^T$일 때이다. 특히 $A_0$가 대칭행렬($A_0^T = A_0$)이거나 [[orthogonal-matrix|직교행렬]]이면 $\iota(A_0)$는 정규이다.
:::

:::english
Let $V$ be a complex inner product space finite-dimensional over $\mathbb{C}$ in the sense of dimension over a field, and let $T \in L(V, V)$. The reading convention is that of complex inner product spaces. $L(V, V)$ with its operations, the zero map $o$, $i_V$ and $T_A$ are those of matrices and linear maps over a field; $T^*$ is the adjoint between complex inner product spaces, the norm is that of complex inner product spaces, and $\operatorname{Ker}$ is that of linear maps over a field. $T$ is a **normal map** exactly when
$$
T^* \circ T = T \circ T^*;
$$
we also say "$T$ is normal". Normality is spoken of only for maps whose domain and codomain are the same.

For a natural number $n$, $A \in M_{n \times n}(\mathbb{C})$ is a **normal matrix** exactly when $A^* A = A A^*$; we also say "$A$ is normal". Here $A^*$ is the conjugate transpose.

The following hold, where $n$ is a natural number and $\mathbb{C}^n$ carries the standard inner product. Self-adjoint maps and Hermitian matrices are those of self-adjoint maps on complex inner product spaces; unitary maps are those of the unitary map entry; unitary matrices are those of the unitary matrix entry; unitary similarity and unitary diagonalizability are those of change of orthonormal basis and unitary similarity.

1. (Things that are normal)
   - (i) Self-adjoint maps are normal.
   - (ii) A unitary map $T : V \to V$ is normal.
   - (iii) For every complex number $c$, $c\, i_V$ is normal. The zero map $o \in L(V, V)$ is normal.
   - (iv) If $T$ is normal, then $T^*$ is normal.
   - (v) (Matrices) Hermitian matrices, unitary matrices and diagonal matrices (in the sense of matrices over a ring) are normal. If $A$ is normal, then $A^*$ is normal.
2. (Criterion by norms) $T$ is normal exactly when $\lVert Tx \rVert = \lVert T^* x \rVert$ for all $x \in V$.
3. ($T - \lambda i_V$) If $T$ is normal and $\lambda \in \mathbb{C}$, then $T - \lambda i_V$ is normal and $(T - \lambda i_V)^* = T^* - \overline{\lambda}\, i_V$, where $T - \lambda i_V$ is the difference in $L(V, V)$.
4. (Kernels) If $T$ is normal, then $\operatorname{Ker} T = \operatorname{Ker} T^*$.
5. (Matrices with respect to orthonormal bases) If $V \ne \{0_V\}$ and $\mathcal{B}$ is an orthonormal basis of $V$, then $T$ is normal exactly when the matrix $[T]_{\mathcal{B}}$ with respect to the basis is normal.
6. (Maps of matrices) $A \in M_{n \times n}(\mathbb{C})$ is normal exactly when $T_A : \mathbb{C}^n \to \mathbb{C}^n$ is normal.
7. (Unitary similarity) If $A, B \in M_{n \times n}(\mathbb{C})$ are unitarily similar, then $A$ is normal exactly when $B$ is normal. A unitarily diagonalizable matrix is normal.
8. (The real case) If $A_0 \in M_{n \times n}(\mathbb{R})$ and $\iota(A_0)$ is the transferred complex matrix of item (8) of matrices over a ring, then $\iota(A_0)$ is normal exactly when $A_0^T A_0 = A_0 A_0^T$. In particular, if $A_0$ is symmetric ($A_0^T = A_0$) or an orthogonal matrix, then $\iota(A_0)$ is normal.
:::

## 직관

정규사상은 자기 수반사상과 순서를 바꿔 합성해도 같은 사상입니다. 자기수반사상($T^* = T$)과 같은 공간 위의 유니터리 사상($T^* = T^{-1}$)은 $T^*$가 $T$ 자신이거나 $T$의 역이어서 당연히 그렇고, 정규사상은 그 둘을 함께 품는 더 넓은 무리입니다. 정의가 두 사상의 교환이라는 점에서, 비유하면 "옷을 입는 순서"와 같습니다. 셔츠와 바지는 어느 쪽을 먼저 입어도 결과가 같지만 셔츠와 겉옷은 그렇지 않듯이, $T$와 $T^*$는 정규일 때만 순서를 바꿔도 결과가 같습니다.

(2)는 이 교환을 길이로 바꿔 읽은 것입니다. [[complex-self-adjoint-map|복소 자기수반사상]]의 (7)에 의해 $\langle (T^* \circ T)x, x \rangle$는 $\lVert Tx \rVert^2$이고 $\langle (T \circ T^*)x, x \rangle$는 $\lVert T^* x \rVert^2$입니다. 3단원의 [[complex-polarization-identity|복소 극화 항등식]]은 모든 $x$에서의 $\langle Sx, x \rangle$ 값이 사상 $S$를 정한다고 말하므로, 두 길이가 언제나 같은 것이 곧 두 합성이 같은 것입니다.

(3)과 (4)는 다음 항목에서 정규사상의 고유벡터를 다룰 때 쓰입니다. $T - \lambda i_V$의 핵이 $\lambda$에 대한 고유공간이므로, (4)를 $T - \lambda i_V$에 쓰면 $T$와 $T^*$의 고유공간이 이어집니다.

## 성질의 증명

:::proof
아래에서 "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], "사상의 ($n$)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "곱의 ($n$)"은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙을 쓴다. 사상의 (1)에 의해 $L(V, V)$는 $\mathbb{C}$ 위의 벡터공간이므로, 그 덧셈은 교환법칙을 따르고 [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건과 (1)을 쓸 수 있다.

**(1)의 증명.** (i) $T^* = T$이면 $T^* \circ T = T \circ T = T \circ T^*$이다.

(ii) $T : V \to V$가 유니터리 사상이면 [[unitary-map|유니터리 사상]]의 (5)에 의해 $T^* \circ T = i_V$이다. 정의역과 공역이 같은 공간이므로 그 항목의 (6)에 의해 $T \circ T^* = i_V$이다. 따라서 $T^* \circ T = T \circ T^*$이다.

(iii) 수반의 (3)의 (v)에 의해 $(c\, i_V)^* = \overline{c}\, i_V$이다. 사상의 (2)의 (ii)와 (iii), 그리고 스칼라배의 조건 (i)에 의해
$$
\begin{aligned}
&(\overline{c}\, i_V) \circ (c\, i_V) \\
&\quad = \overline{c}\,\bigl(c\,(i_V \circ i_V)\bigr) = (\overline{c} c)\, i_V, \\
&(c\, i_V) \circ (\overline{c}\, i_V) = (c \overline{c})\, i_V
\end{aligned}
$$
이고, $\overline{c} c = c \overline{c}$이므로 두 사상은 같다. 영사상은 수반의 (3)의 (iv)에 의해 $o^* = o$이므로 (i)에 의해 정규이다.

(iv) 수반의 (3)의 (iii)에 의해 $(T^*)^* = T$이므로 $(T^*)^* \circ T^* = T \circ T^* = T^* \circ T = T^* \circ (T^*)^*$이다.

(v) $A^* = A$이면 $A^* A = AA = AA^*$이다. 유니터리 행렬 $Q$는 유니터리의 (2)의 (가)와 (나)에 의해 $Q^* Q = I_n = Q Q^*$이다. $D = \operatorname{diag}(d_1, \dots, d_n)$이면 켤레전치의 (1)에 의해 $D^* = \operatorname{diag}(\overline{d_1}, \dots, \overline{d_n})$이고, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (8)에 의해 모든 $k$에서 $De_k = d_k e_k$, $D^* e_k = \overline{d_k}\, e_k$이다. 곱의 (3)과 (2)에 의해
$$
\begin{aligned}
(D^* D) e_k &= D^*(d_k e_k) = (d_k \overline{d_k})\, e_k, \\
(D D^*) e_k &= D(\overline{d_k}\, e_k) = (\overline{d_k} d_k)\, e_k
\end{aligned}
$$
이므로, 곱의 (1)에 의해 $D^* D$와 $DD^*$는 모든 열이 같고, 따라서 같은 행렬이다. 마지막 문장은 켤레전치의 (2)의 $(A^*)^* = A$에 의해 $(A^*)^* A^* = AA^* = A^* A = A^* (A^*)^*$이다.

**(2)의 증명.** 수반의 (1)에 의해 $T^* \in L(V, V)$이고, 사상의 (2)에 의해 $T^* \circ T$와 $T \circ T^*$는 $L(V, V)$의 원소이다. [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (7)을 $W = V$와 $R = T$에 쓰면 모든 $x$에서 $\langle (T^* \circ T)x, x \rangle = \langle Tx, Tx \rangle$이고, $R = T^*$에 쓰면 수반의 (3)의 (iii)의 $(T^*)^* = T$에 의해 $\langle (T \circ T^*)x, x \rangle = \langle T^* x, T^* x \rangle$이다.

$T$가 정규이면 두 왼쪽이 같으므로 모든 $x$에서 $\langle Tx, Tx \rangle = \langle T^* x, T^* x \rangle$이고, [[norm-in-complex-inner-product-space|노름]]의 (2)에 의해 $\lVert Tx \rVert = \lVert T^* x \rVert$이다. 거꾸로 모든 $x$에서 $\lVert Tx \rVert = \lVert T^* x \rVert$이면 노름의 (2)에 의해 $\langle Tx, Tx \rangle = \langle T^* x, T^* x \rangle$이므로 모든 $x$에서 $\langle (T^* \circ T)x, x \rangle = \langle (T \circ T^*)x, x \rangle$이다. [[complex-polarization-identity|선형사상의 복소 극화 항등식]]의 (3)에 의해 $T^* \circ T = T \circ T^*$이다.

**(3)의 증명.** 수반의 (3)의 (v)에 의해 $(T - \lambda i_V)^* = T^* - \overline{\lambda}\, i_V$이다. 체 위의 벡터공간의 (1)의 (iii)에 의해 $-(\lambda i_V) = (-\lambda) i_V$이므로 $P = T + (-\lambda) i_V$, $P^* = T^* + (-\overline{\lambda}) i_V$로 쓸 수 있다. 사상의 (2)의 (i), (ii), (iii)과 스칼라배의 조건 (i)에 의해
$$
\begin{aligned}
P^* \circ P &= T^* \circ T + (-\lambda) T^* \\
&\qquad + (-\overline{\lambda}) T + (\overline{\lambda} \lambda)\, i_V, \\
P \circ P^* &= T \circ T^* + (-\overline{\lambda}) T \\
&\qquad + (-\lambda) T^* + (\lambda \overline{\lambda})\, i_V
\end{aligned}
$$
이다. 여기서 $(-\overline{\lambda})(-\lambda) = \overline{\lambda} \lambda$를 썼다. $T^* \circ T = T \circ T^*$이고 $\overline{\lambda} \lambda = \lambda \overline{\lambda}$이며 $L(V, V)$의 덧셈은 교환법칙과 결합법칙을 따르므로 $P^* \circ P = P \circ P^*$이다.

**(4)의 증명.** $x \in V$라 하자. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 핵의 정의와 노름의 (1)에 의해, $x \in \operatorname{Ker} T$인 것은 정확히 $\lVert Tx \rVert = 0$일 때이고, $x \in \operatorname{Ker} T^*$인 것은 정확히 $\lVert T^* x \rVert = 0$일 때이다. (2)에 의해 두 노름은 같으므로 두 핵은 같다.

**(5)의 증명.** $M = [T]_{\mathcal{B}}$라 하자. 수반의 (5)의 (ii)에 의해 $[T^*]_{\mathcal{B}} = M^*$이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)에 의해 $[T^* \circ T]_{\mathcal{B}} = M^* M$, $[T \circ T^*]_{\mathcal{B}} = M M^*$이다. $T^* \circ T = T \circ T^*$이면 두 행렬은 같다. 거꾸로 $M^* M = M M^*$이면 같은 항목의 (3)의 마지막 문장에 의해 $T^* \circ T = T \circ T^*$이다.

**(6)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (6)과 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 $\mathbb{C}^n$은 유한차원 복소 내적공간이고, 사상의 (3)의 (i)에 의해 $T_A \in L(\mathbb{C}^n, \mathbb{C}^n)$이다. 수반의 (4)에 의해 $(T_A)^* = T_{A^*}$이고, 사상의 (5)에 의해 $T_{A^*} \circ T_A = T_{A^* A}$, $T_A \circ T_{A^*} = T_{A A^*}$이다. 사상의 (3)의 (iii)에 의해 두 사상이 같은 것은 정확히 $A^* A = AA^*$일 때이다.

**(7)의 증명.** $B = Q^* A Q$이고 $Q$가 유니터리 행렬이라 하자. 유니터리의 (2)에 의해 $QQ^* = I_n$이고, 켤레전치의 (2)에 의해 $B^* = Q^* A^* (Q^*)^* = Q^* A^* Q$이다. 곱의 (3), (4)에 의해
$$
\begin{aligned}
B^* B &= Q^* A^* (Q Q^*) A Q \\
&= Q^* (A^* A) Q, \\
B B^* &= Q^* A (Q Q^*) A^* Q \\
&= Q^* (A A^*) Q
\end{aligned}
$$
이다. 따라서 $A^* A = AA^*$이면 $B^* B = BB^*$이다. [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 (3)에 의해 유니터리 닮음은 대칭이므로, 같은 논법을 자리를 바꾸어 쓰면 $B$가 정규일 때 $A$도 정규이다.

$A = Q D Q^*$이고 $Q$가 유니터리, $D$가 대각행렬이라 하자. 유니터리의 (4)에 의해 $Q^*$는 유니터리 행렬이고, 켤레전치의 (2)에 의해 $A = (Q^*)^* D (Q^*)$이므로 $A$는 $D$와 유니터리 닮았다. (1)의 (v)에 의해 $D$는 정규이므로 앞 문단에 의해 $A$는 정규이다.

**(8)의 증명.** 켤레전치의 (6)에 의해 $\iota(A_0)^* = \iota(A_0^T)$이고, 곱의 (6)에 의해 $\iota(A_0)^* \iota(A_0) = \iota(A_0^T A_0)$, $\iota(A_0)\iota(A_0)^* = \iota(A_0 A_0^T)$이다. [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 (i)과 (6)의 (iv)에 의해 $\iota$로 옮긴 두 행렬이 같은 것은 정확히 처음 두 행렬이 같을 때이므로, $\iota(A_0)$가 정규인 것은 정확히 $A_0^T A_0 = A_0 A_0^T$일 때이다. $A_0^T = A_0$이면 두 곱은 둘 다 $A_0 A_0$이다. $A_0$가 직교행렬이면 [[orthogonal-matrix|직교행렬]]의 (2)의 (가)와 (나)에 의해 $A_0^T A_0 = I_n = A_0 A_0^T$이다. 곱의 (7)에 의해 그 항목의 곱과 전치행렬은 이 항목의 것과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[자기수반도 유니터리도 아닌 정규사상 (2i) i_V]
$V \ne \{0_V\}$이면 $T = (2i)\, i_V$는 (1)의 (iii)에 의해 정규입니다. [[complex-adjoint-map|수반사상]]의 (3)의 (v)에 의해 $T^* = \overline{2i}\, i_V = (-2i)\, i_V$이고, $x \ne 0_V$에서 $Tx = 2ix \ne -2ix = T^* x$이므로 $T$는 자기수반이 아닙니다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)에 의해 $|2i| = |2|\,|i| = 2$이므로 [[unitary-map|유니터리 사상]]의 (9)에 의해 $T$는 유니터리 사상도 아닙니다. (2)대로 $\lVert Tx \rVert = 2 \lVert x \rVert = \lVert T^* x \rVert$입니다.
:::

:::counterexample[정규가 아닌 위삼각행렬 U]
[[complex-eigenvalue-examples|복소 고윳값의 예]]의 (2)의 $U = \begin{pmatrix} i & 1 \\ 0 & i \end{pmatrix}$는 [[conjugate-transpose|켤레전치]]의 (1)에 의해 $U^* = \begin{pmatrix} -i & 0 \\ 1 & -i \end{pmatrix}$이고
$$
\begin{aligned}
U^* U &= \begin{pmatrix} 1 & -i \\ i & 2 \end{pmatrix}, \\
U U^* &= \begin{pmatrix} 2 & -i \\ i & 1 \end{pmatrix}
\end{aligned}
$$
이므로 정규가 아닙니다. (2)로도 확인됩니다. $Ue_1 = (i, 0)$의 노름은 $1$이고 $U^* e_1 = (-i, 1)$의 노름은 $\sqrt{2}$입니다. 대각성분이 실수가 아니므로 $U$는 에르미트가 아니고, 열 $(1, i)$의 노름이 $\sqrt{2}$이므로 유니터리도 아닙니다.
:::

## 확인 질문

:::check[$1 \times 1$ 복소 행렬은 모두 정규인가?]
그렇습니다. $A = \begin{pmatrix} a \end{pmatrix}$이면 [[conjugate-transpose|켤레전치]]의 (1)에 의해 $A^* = \begin{pmatrix} \overline{a} \end{pmatrix}$이고, $A^* A = \begin{pmatrix} \overline{a} a \end{pmatrix} = \begin{pmatrix} a \overline{a} \end{pmatrix} = AA^*$입니다. (1)의 (v)로 보아도 $A$는 대각행렬입니다.
:::

:::check[$A$가 정규행렬이고 $c$가 복소수이면 $A - cI_n$도 정규인가?]
그렇습니다. (6)에 의해 $T_A$는 정규이고, (3)에 의해 $T_A - c\, i_{\mathbb{C}^n}$도 정규입니다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 이 사상은 $T_{A - cI_n}$이므로, 다시 (6)에 의해 $A - cI_n$은 정규입니다.
:::
