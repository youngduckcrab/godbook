---
title: 정규직교 기저의 바꿈과 유니터리 닮음
title_en: Change of Orthonormal Basis and Unitary Similarity
aliases: [유니터리 닮음, 유니터리 닮았다, 유니터리 대각화, 유니터리 대각화 가능, 유니터리 동치, unitary similarity, unitarily similar, unitarily equivalent, unitarily diagonalizable]
kind: theorem
field: linear-algebra
msc: ["15A21", "15B10"]
level: undergrad
summary: 복소 내적공간의 두 정규직교 기저 사이의 기저 변환 행렬은 유니터리 행렬이고, 그 역행렬은 켤레전치이다. 그래서 같은 선형사상의 두 정규직교 기저에 관한 행렬 A, B 는 B = Q*AQ 꼴로 이어진다. 이런 관계를 유니터리 닮음이라 하고, 이것은 동치관계이며 닮음이고 에르미트 행렬을 에르미트 행렬로 보낸다. 행렬이 유니터리 대각화 가능인 것은 정확히 고유벡터로 된 ℂⁿ 의 정규직교 기저가 있을 때이다.
requires: [relation, equivalence-relation, complex-field, complex-conjugate, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, dimension-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-adjoint-map, complex-self-adjoint-map, unitary-matrix]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices., 6.2 Examples 의 셋째 문단, p.148; 6.4 Unitary equivalent operators 의 정의와 Proposition 6.5 와 그 증명, p.149; 6절 연습문제 6.1, 6.2, 6.7, pp.150–151. 6장 2절 연습문제 2.1 c), p.169, 2.11, p.170"
    checked: original
    note: "출처 6.4(p.149)는 연산자(행렬) A, B 가 A = UBU* 인 unitary operator U 가 있을 때 unitarily equivalent 라 부르고, U⁻¹ = U* 이므로 unitarily equivalent 인 두 행렬은 닮았으며 그 역은 성립하지 않는다고 적는다. 이 항목은 이 관계를 '유니터리 닮음'이라 부르고, 선형대수 3 강의의 직교 닮음과 같은 방향 B = Q*AQ 로 적었다. (3)의 동치관계와 닮음은 그 문단을 증명한 것이고, 출처 6장 연습문제 2.1 c)(p.169)는 'unitarily equivalent 이면 닮았는가'를 참·거짓으로 묻는다. (4)는 출처 Proposition 6.5 '행렬 A 가 대각행렬과 unitarily equivalent 인 것은 정확히 직교하는(정규직교) 고유벡터의 기저가 있을 때'이고, 증명은 출처와 같이 열이 고유벡터인 행렬을 쓴다. 출처 연습문제 6.2(p.150)는 'orthonormal' 대신 'orthogonal' 로 적은 같은 문장의 참·거짓을, 6.1(p.150)은 A = UDU* 인 unitary U 를 찾으라고 묻는다. (1)과 (2)는 출처 6.2 의 셋째 문단(p.148)이 두 정규직교 기저를 잇는 사상이 unitary 라고 적는 것을 기저 변환 행렬에 쓴 것이다. 반례 '닮았지만 유니터리 닮음이 아닌 위삼각행렬'은 출처 6.4(p.149)가 닮았지만 unitarily equivalent 가 아닌 쌍을 쉽게 만들 수 있다고 적는 것, 그리고 출처 연습문제 6.7(pp.150–151)이 어느 쌍이 unitarily equivalent 인지 묻고 그 e) 가 위삼각행렬과 대각행렬의 쌍인 것과 같은 발상이다. 예시 'ℂ² 의 두 정규직교 기저와 기저 변환'의 [T]_ℬ 와 확인 질문 '$\\mathbb{C}^2$에서 $\\mathcal{B} = e_2, e_1$이고 $\\mathcal{C} = e_1, e_2$이면 $[i_V]_{\\mathcal{C}\\mathcal{B}}$는 무엇인가?'의 답은 출처 연습문제 6.7 a)(p.150)의 둘째 행렬과 같은 행렬이고, 그 예시는 출처 6장 연습문제 2.11(p.170)의 행렬에서 α 를 π/2 로 둔 행렬을 대각화하는 것과 같은 대상을 다룬다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(정사각·비정사각 경계의 설명 문장, 결정 밖 번호의 범위). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$n$이 자연수라 하자. 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]]의 것이고, $\operatorname{diag}$와 대각행렬은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 고윳값과 고유벡터와 대각화 가능은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 주고, 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 것이다.

$A, B \in M_{n \times n}(\mathbb{C})$일 때, $B$가 $A$와 **유니터리 닮았다**(unitarily similar)는 것은 정확히 $B = Q^* A Q$인 $n \times n$ 유니터리 행렬 $Q$가 있을 때이다. $M_{n \times n}(\mathbb{C})$ 위의 [[relation|관계]] $\{(B, A) \in M_{n \times n}(\mathbb{C}) \times M_{n \times n}(\mathbb{C}) : B\text{가 } A\text{와 유니터리 닮았다}\}$를 **유니터리 닮음**이라 한다. $A \in M_{n \times n}(\mathbb{C})$가 **유니터리 대각화 가능**(unitarily diagonalizable)인 것은 정확히 $A = Q D Q^*$인 $n \times n$ 유니터리 행렬 $Q$와 $n \times n$ 대각행렬 $D \in M_{n \times n}(\mathbb{C})$가 있을 때이다.

아래 (1), (2), (5)에서 $V$는 [[complex-inner-product-space|복소 내적공간]]이고 $\mathcal{B} = b_1, \dots, b_n$, $\mathcal{C} = c_1, \dots, c_n$은 $V$의 정규직교 기저이다(따라서 $V$는 $\mathbb{C}$ 위에서 유한차원이고 $\dim_{\mathbb{C}} V = n$이다). 기저 변환 행렬 $[i_V]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이고, $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

1. (정규직교 기저 사이의 기저 변환 행렬) $\mathcal{B}$에서 $\mathcal{C}$로의 기저 변환 행렬 $Q = [i_V]_{\mathcal{C}\mathcal{B}}$는 유니터리 행렬이고, 그 $(j, k)$ 성분은 $\langle b_k, c_j \rangle$이다. 그 역행렬은 $Q^* = [i_V]_{\mathcal{B}\mathcal{C}}$이다.
2. (두 행렬의 관계) $T \in L(V, V)$이고 $Q = [i_V]_{\mathcal{C}\mathcal{B}}$이면 $[T]_{\mathcal{B}} = Q^* [T]_{\mathcal{C}} Q$이다. 곧 $[T]_{\mathcal{B}}$는 $[T]_{\mathcal{C}}$와 유니터리 닮았다.
3. (유니터리 닮음의 성질) 유니터리 닮음은 $M_{n \times n}(\mathbb{C})$ 위의 [[equivalence-relation|동치관계]]이다. 따라서 $B$가 $A$와 유니터리 닮았으면 $A$도 $B$와 유니터리 닮았으므로, 이때 $A$와 $B$가 유니터리 닮았다고 한다. $B = Q^* A Q$이고 $Q$가 유니터리 행렬이면 $B = Q^{-1} A Q$이고 $A = Q B Q^*$이며, $A$와 $B$는 닮았다. 또 이때 $A$가 에르미트 행렬이면 $B$도 에르미트 행렬이다.
4. (유니터리 대각화와 정규직교 고유기저) $A \in M_{n \times n}(\mathbb{C})$이고 $\lambda_1, \dots, \lambda_n$이 길이 $n$인 복소수의 열이며 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이라 하자.
   - (i) $Q$가 유니터리 행렬이고 $A = Q D Q^*$이면, $Q$의 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저이고 모든 $k$에서 $\mathbf{q}_k$는 $\lambda_k$에 속하는 $A$의 고유벡터이다.
   - (ii) 거꾸로 $\mathbb{C}^n$의 정규직교 기저 $u_1, \dots, u_n$이 모든 $k$에서 $A u_k = \lambda_k u_k$를 만족하면, $k$번째 열이 $u_k$인 $n \times n$ 행렬 $Q$는 유니터리 행렬이고 $A = Q D Q^*$이다.

   따라서 $A$가 유니터리 대각화 가능인 것은 정확히 모든 항이 $A$의 고유벡터인 $\mathbb{C}^n$의 정규직교 기저(**고유벡터로 된 정규직교 기저**)가 있을 때이다. 유니터리 대각화 가능한 행렬은 대각화 가능하다.
5. (선형사상) $T \in L(V, V)$라 하자. 다음 넷은 서로 같다.
   - (가) 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저가 있다.
   - (나) $[T]_{\mathcal{D}}$가 대각행렬인 $V$의 정규직교 기저 $\mathcal{D}$가 있다.
   - (다) $[T]_{\mathcal{B}}$는 유니터리 대각화 가능이다.
   - (라) $V$의 모든 정규직교 기저 $\mathcal{D}$에서 $[T]_{\mathcal{D}}$는 유니터리 대각화 가능이다.
:::

:::english
Let $n$ be a natural number. Unitary matrices are those of the unitary matrix entry; $\operatorname{diag}$ and diagonal matrices are those of matrices over a ring; the conjugate transpose $A^*$ is that of the conjugate transpose entry; Hermitian matrices are those of self-adjoint maps on complex inner product spaces; eigenvalues, eigenvectors and diagonalizability are those of eigenvalues over a field. $\mathbb{C}^n$ carries the standard inner product, and orthonormal bases are those of complex inner product spaces.

For $A, B \in M_{n \times n}(\mathbb{C})$, $B$ is **unitarily similar** to $A$ exactly when there is an $n \times n$ unitary matrix $Q$ with $B = Q^* A Q$. The relation $\{(B, A) \in M_{n \times n}(\mathbb{C}) \times M_{n \times n}(\mathbb{C}) : B \text{ is unitarily similar to } A\}$ on $M_{n \times n}(\mathbb{C})$ is called **unitary similarity**. $A \in M_{n \times n}(\mathbb{C})$ is **unitarily diagonalizable** exactly when there are an $n \times n$ unitary matrix $Q$ and an $n \times n$ diagonal matrix $D \in M_{n \times n}(\mathbb{C})$ with $A = Q D Q^*$.

In (1), (2) and (5) below, $V$ is a complex inner product space and $\mathcal{B} = b_1, \dots, b_n$, $\mathcal{C} = c_1, \dots, c_n$ are orthonormal bases of $V$ (so $V$ is finite-dimensional over $\mathbb{C}$ and $\dim_{\mathbb{C}} V = n$). The change-of-basis matrix $[i_V]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$ and similarity are those of matrices with respect to bases over a field, and $L(V, V)$ is that of matrices and linear maps over a field.

1. (Change-of-basis matrices between orthonormal bases) The change-of-basis matrix $Q = [i_V]_{\mathcal{C}\mathcal{B}}$ from $\mathcal{B}$ to $\mathcal{C}$ is a unitary matrix, and its $(j, k)$ entry is $\langle b_k, c_j \rangle$. Its inverse is $Q^* = [i_V]_{\mathcal{B}\mathcal{C}}$.
2. (Relation between the two matrices) If $T \in L(V, V)$ and $Q = [i_V]_{\mathcal{C}\mathcal{B}}$, then $[T]_{\mathcal{B}} = Q^* [T]_{\mathcal{C}} Q$; that is, $[T]_{\mathcal{B}}$ is unitarily similar to $[T]_{\mathcal{C}}$.
3. (Properties of unitary similarity) Unitary similarity is an equivalence relation on $M_{n \times n}(\mathbb{C})$. Hence if $B$ is unitarily similar to $A$, then $A$ is unitarily similar to $B$, and we then say that $A$ and $B$ are unitarily similar. If $B = Q^* A Q$ with $Q$ unitary, then $B = Q^{-1} A Q$ and $A = Q B Q^*$, and $A$ and $B$ are similar. Moreover, in that case, if $A$ is Hermitian, then so is $B$.
4. (Unitary diagonalization and orthonormal eigenbases) Let $A \in M_{n \times n}(\mathbb{C})$, let $\lambda_1, \dots, \lambda_n$ be a sequence of complex numbers of length $n$, and $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$.
   - (i) If $Q$ is a unitary matrix and $A = Q D Q^*$, then the columns $\mathbf{q}_1, \dots, \mathbf{q}_n$ of $Q$ form an orthonormal basis of $\mathbb{C}^n$, and for every $k$, $\mathbf{q}_k$ is an eigenvector of $A$ belonging to $\lambda_k$.
   - (ii) Conversely, if an orthonormal basis $u_1, \dots, u_n$ of $\mathbb{C}^n$ satisfies $A u_k = \lambda_k u_k$ for every $k$, then the $n \times n$ matrix $Q$ whose $k$-th column is $u_k$ is unitary and $A = Q D Q^*$.

   Hence $A$ is unitarily diagonalizable exactly when there is an orthonormal basis of $\mathbb{C}^n$ all of whose terms are eigenvectors of $A$ (an **orthonormal basis of eigenvectors**). A unitarily diagonalizable matrix is diagonalizable.
5. (Linear maps) Let $T \in L(V, V)$. The following four are equivalent.
   - (가) There is an orthonormal basis of $V$ all of whose terms are eigenvectors of $T$.
   - (나) There is an orthonormal basis $\mathcal{D}$ of $V$ such that $[T]_{\mathcal{D}}$ is diagonal.
   - (다) $[T]_{\mathcal{B}}$ is unitarily diagonalizable.
   - (라) For every orthonormal basis $\mathcal{D}$ of $V$, $[T]_{\mathcal{D}}$ is unitarily diagonalizable.
:::

## 직관

같은 선형사상을 두 기저로 적은 행렬은 기저 변환 행렬 $Q$로 $Q^{-1} [T]_{\mathcal{C}} Q$처럼 이어집니다. 두 기저가 모두 정규직교이면 $Q$는 한 정규직교 기저의 벡터를 다른 정규직교 기저의 좌표로 적은 것이어서 열이 정규직교이고, 유니터리 행렬이 됩니다. 그러면 $Q^{-1}$을 계산할 필요 없이 켤레전치 $Q^*$로 바로 적을 수 있습니다((1), (2)). 실내적공간의 [[change-of-orthonormal-basis|정규직교 기저의 변환과 직교 닮음]]에서 전치행렬이 있던 자리에 켤레전치가 온 것입니다.

비유하면 유니터리 닮음은 같은 지도를 "눈금 간격과 직각을 지키는 좌표계"로만 바꿔 그리는 것이고, 닮음은 비스듬하거나 늘어난 좌표계까지 허락하는 것입니다. 그래서 유니터리 닮은 두 행렬은 닮았지만, 닮은 두 행렬이 유니터리 닮지 않을 수 있습니다(아래 반례). 눈금과 직각을 지키는 바꿈은 에르미트라는 성질도 지킵니다((3)의 끝 문장).

(4)는 대각화의 특별한 경우입니다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]에서 $A = S D S^{-1}$은 $S$의 열이 고유벡터로 된 기저라는 것과 같았습니다. 그 기저가 정규직교이면 $S$가 유니터리 행렬이 되어 $S^{-1} = S^*$이고, $A = Q D Q^*$ 꼴로 쓸 수 있습니다.

## 증명

:::idea
기저 변환 행렬의 성분을 정규직교 기저에 관한 수반사상의 행렬로 읽으면 그 켤레전치가 역방향의 기저 변환 행렬이 된다. 나머지는 유니터리 행렬의 역행렬이 켤레전치라는 것을 대각화와 닮음의 등식에 넣는 계산이다.
:::

:::hint
$[i_V]_{\mathcal{C}\mathcal{B}}$의 $(j, k)$ 성분은 정규직교 기저에 관한 행렬의 성분 공식에 $T = i_V$를 넣은 것입니다.
:::

:::hint
(5)의 (다)에서 (가)로 갈 때는 $\mathbb{C}^n$의 정규직교 고유기저를 좌표 동형사상으로 $V$로 옮기고, 좌표로 계산한 내적(파스발 항등식)으로 정규직교인 것을 확인합니다.
:::

:::proof
아래에서 "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "기저 행렬의 ($n$)"은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 번호이다. 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)에 의해 결합법칙을 따르고, 그 항목의 (4)에 의해 $I_n$을 곱해도 바뀌지 않는다.

**(1)의 증명.** 수반의 (5)의 (i)을 $W = V$, $T = i_V$에 쓰면 $[i_V]_{\mathcal{C}\mathcal{B}}$의 $(j, k)$ 성분은 $\langle i_V b_k, c_j \rangle = \langle b_k, c_j \rangle$이다. 수반의 (3)의 (iv)에 의해 $i_V^* = i_V$이므로, 수반의 (5)의 (ii)에 의해 $[i_V]_{\mathcal{B}\mathcal{C}} = [i_V^*]_{\mathcal{B}\mathcal{C}} = Q^*$이다. 기저 행렬의 (6)을 그 항목의 $\mathcal{A}$를 이 항목의 $\mathcal{B}$로, 그 항목의 $\mathcal{B}$를 이 항목의 $\mathcal{C}$로 두어 쓰면 $Q$는 가역이고 $Q^{-1} = [i_V]_{\mathcal{B}\mathcal{C}} = Q^*$이다. 따라서 $Q^* Q = Q^{-1} Q = I_n$이고([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (1)) $Q$는 유니터리 행렬이다.

**(2)의 증명.** (1)의 증명과 같이 기저 행렬의 (6)을 쓰면 $[T]_{\mathcal{B}} = Q^{-1} [T]_{\mathcal{C}} Q$이고, (1)에 의해 $Q^{-1} = Q^*$이므로 $[T]_{\mathcal{B}} = Q^* [T]_{\mathcal{C}} Q$이다.

**(3)의 증명.** *반사율.* 유니터리의 (7)에 의해 $I_n$은 유니터리 행렬이고, 켤레전치의 (2)에 의해 $I_n^* = I_n$이므로 $A = I_n^* A I_n$이다.

*대칭율.* $B = Q^* A Q$이고 $Q$가 유니터리 행렬이라 하자. 유니터리의 (2)의 (가)와 (나)에 의해 $Q Q^* = Q^* Q = I_n$이므로
$$
\begin{aligned}
Q B Q^* &= (Q Q^*) A (Q Q^*) \\
&= I_n A I_n = A
\end{aligned}
$$
이다. 유니터리의 (4)에 의해 $Q^*$도 유니터리 행렬이고 켤레전치의 (2)에 의해 $(Q^*)^* = Q$이므로 $A = (Q^*)^* B (Q^*)$이고, $A$는 $B$와 유니터리 닮았다.

*추이율.* $B = Q^* A Q$, $C = R^* B R$이고 $Q$, $R$이 유니터리 행렬이라 하자. 켤레전치의 (2)에 의해 $(QR)^* = R^* Q^*$이므로 $C = R^* Q^* A Q R = (QR)^* A (QR)$이고, 유니터리의 (4)에 의해 $QR$은 유니터리 행렬이다. 따라서 $C$는 $A$와 유니터리 닮았다.

세 성질에 의해 유니터리 닮음은 동치관계이다. 유니터리의 (2)의 (다)에 의해 $Q$는 가역이고 $Q^* = Q^{-1}$이므로 $B = Q^{-1} A Q$이고, 기저 행렬의 닮음의 정의에 의해 $B$는 $A$와 닮았으며, 기저 행렬의 (7)에 의해 $A$와 $B$는 닮았다. $A = QBQ^*$는 대칭율에서 보였다. 끝으로 $A^* = A$이면 켤레전치의 (2)에 의해 $B^* = Q^* A^* (Q^*)^* = Q^* A Q = B$이다.

**(4)의 증명.** (i) $Q$가 유니터리 행렬이면 유니터리의 (2)의 (다)에 의해 $Q$는 가역이고 $Q^* = Q^{-1}$이므로 $A = Q D Q^{-1}$이다. 고윳값의 (5)에 의해 모든 $k$에서 $A \mathbf{q}_k = \lambda_k \mathbf{q}_k$이다. 유니터리의 (2)의 (마)에 의해 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저이고, 그 항은 단위벡터여서 $0$이 아니므로([[norm-in-complex-inner-product-space|노름]]의 (4)) $\mathbf{q}_k$는 $\lambda_k$에 속하는 $A$의 고유벡터이다.

(ii) $Q$의 열 $u_1, \dots, u_n$이 정규직교 열이므로 유니터리의 (2)의 (라)에 의해 $Q$는 유니터리 행렬이고, (2)의 (다)에 의해 가역이며 $Q^{-1} = Q^*$이다. 모든 $k$에서 $A u_k = \lambda_k u_k$이므로 고윳값의 (5)에 의해 $A = Q D Q^{-1} = Q D Q^*$이다.

마지막 문단: $A = QDQ^*$인 유니터리 $Q$와 대각행렬 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이 있으면 (i)에 의해 $Q$의 열이 고유벡터로 된 정규직교 기저이고, 거꾸로 고유벡터로 된 정규직교 기저 $u_1, \dots, u_n$이 있으면 $\lambda_k$를 $u_k$가 속하는 고윳값으로 두어 (ii)를 쓴다. 이때 $Q$는 가역이고 $A = Q D Q^{-1}$이므로 고윳값의 (5)에 의해 $A$는 대각화 가능이다.

**(5)의 증명.** *(가)와 (나).* 고윳값의 (4)에 의해 기저 $\mathcal{D} = d_1, \dots, d_n$에서 $[T]_{\mathcal{D}}$가 대각행렬인 것은 정확히 모든 $d_k$가 $T$의 고유벡터일 때이다. 따라서 (가)와 (나)는 같다.

*(나)에서 (라).* $\mathcal{D}$가 $[T]_{\mathcal{D}} = D$가 대각행렬인 정규직교 기저이고 $\mathcal{D}'$이 $V$의 정규직교 기저라 하자. (2)를 $\mathcal{B}$ 자리에 $\mathcal{D}'$, $\mathcal{C}$ 자리에 $\mathcal{D}$를 두어 쓰면 유니터리 행렬 $Q = [i_V]_{\mathcal{D}\mathcal{D}'}$에서 $[T]_{\mathcal{D}'} = Q^* D Q$이다. 유니터리의 (4)에 의해 $Q^*$는 유니터리 행렬이고 켤레전치의 (2)에 의해 $(Q^*)^* = Q$이므로 $[T]_{\mathcal{D}'} = (Q^*) D (Q^*)^*$이고, $[T]_{\mathcal{D}'}$는 유니터리 대각화 가능이다.

*(라)에서 (다).* $\mathcal{B}$는 $V$의 정규직교 기저이므로 (라)를 $\mathcal{D} = \mathcal{B}$에 쓴다.

*(다)에서 (가).* $[T]_{\mathcal{B}} = Q D Q^*$라 하자. (4)의 (i)에 의해 $Q$의 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 $\mathbb{C}^n$의 정규직교 기저이고 $\mathbf{q}_k$는 $[T]_{\mathcal{B}}$의 고유벡터이다. 기저 행렬의 (1)에 의해 $[u_k]_{\mathcal{B}} = \mathbf{q}_k$인 $u_k \in V$가 있고($u_k = C_{\mathcal{B}} \mathbf{q}_k$), 고윳값의 (7)에 의해 $u_k$는 $T$의 고유벡터이다. 정규직교 기저의 (3)에 의해 모든 $j$, $k$에서 $\langle u_j, u_k \rangle = \langle [u_j]_{\mathcal{B}}, [u_k]_{\mathcal{B}} \rangle = \langle \mathbf{q}_j, \mathbf{q}_k \rangle$이므로 [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 정규직교 열의 정의의 "곧" 꼴에 의해 $u_1, \dots, u_n$은 정규직교 열이다. 길이가 $n = \dim_{\mathbb{C}} V$이므로 정규직교 기저의 (1)에 의해 $V$의 정규직교 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 두 정규직교 기저와 기저 변환]
$V = \mathbb{C}^2$에서 $\mathcal{B}$를 표준기저 $e_1, e_2$로, $\mathcal{C}$를 $c_1 = (\sqrt{2})^{-1}(1, 1)$, $c_2 = (\sqrt{2})^{-1}(i, -i)$로 둡니다. $\langle (1, 1), (i, -i) \rangle = \overline{i} + \overline{-i} = -i + i = 0$이고 두 벡터의 노름이 $\sqrt{2}$이므로 $\mathcal{C}$는 정규직교 기저입니다. (1)에 의해 $Q = [i_V]_{\mathcal{C}\mathcal{B}}$의 $(j, k)$ 성분은 $\langle e_k, c_j \rangle$이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 이것은 $c_j$의 $k$번째 값의 켤레입니다. 따라서
$$
\begin{aligned}
Q &= (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}, \\
Q^* &= (\sqrt{2})^{-1} \begin{pmatrix} 1 & i \\ 1 & -i \end{pmatrix}
\end{aligned}
$$
이고, $Q^* = [i_V]_{\mathcal{B}\mathcal{C}}$의 열은 $c_1$, $c_2$ 자신입니다. 두 좌표를 맞바꾸는 $T(z_1, z_2) = (z_2, z_1)$이면 $[T]_{\mathcal{B}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 $Tc_1 = c_1$, $Tc_2 = -c_2$이므로 $[T]_{\mathcal{C}} = \operatorname{diag}(1, -1)$입니다. (2)대로 계산해 보면 $\operatorname{diag}(1, -1) Q = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$이고
$$
\begin{aligned}
&Q^* \operatorname{diag}(1, -1) Q \\
&\quad = \tfrac{1}{2} \begin{pmatrix} 1 + i \cdot i & 1 + i(-i) \\ 1 + (-i) i & 1 + (-i)(-i) \end{pmatrix} \\
&\quad = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
\end{aligned}
$$
로 $[T]_{\mathcal{B}}$가 나옵니다.
:::

:::counterexample[닮았지만 유니터리 닮음이 아닌 위삼각행렬]
$A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$이라 합시다. $Ae_1 = e_1$이고 $A(1, 1) = (3, 3) = 3(1, 1)$이므로 $e_1$과 $(1, 1)$은 서로 다른 고윳값 $1$, $3$에 속하는 고유벡터이고, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (ii)에 의해 일차독립입니다. 그래서 열이 $e_1$과 $(1, 1)$인 행렬 $S$는 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 가역이고, 고윳값의 (5)에 의해 $A = S \operatorname{diag}(1, 3) S^{-1}$이며, $A$와 $\operatorname{diag}(1, 3)$은 닮았습니다. 그러나 $\operatorname{diag}(1, 3)$은 대각성분이 실수여서 [[complex-self-adjoint-map|에르미트 행렬]]의 (5)의 (iii)에 의해 에르미트이고, $A$는 $(2, 1)$ 성분 $0$이 $(1, 2)$ 성분 $2$의 켤레가 아니어서 에르미트가 아닙니다. 두 행렬이 유니터리 닮았다면 (3)의 끝 문장에 의해 $A$도 에르미트여야 하므로, 두 행렬은 유니터리 닮지 않았습니다. $A$는 유니터리 대각화 가능도 아닙니다. $A = Q D Q^*$이고 $D = \operatorname{diag}(d_1, d_2)$라면 (3)에 의해 $D$는 $A$와 닮았고, 고윳값의 (7)과 (8)에 의해 $d_1$, $d_2$는 $A$의 고윳값, 곧 $\operatorname{diag}(1, 3)$의 고윳값 $1$이나 $3$이어서 $D$가 에르미트가 되므로, 앞과 같이 (3)의 끝 문장과 어긋납니다.
:::

## 확인 질문

:::check[$i I_n$과 유니터리 닮은 $n \times n$ 행렬은 무엇인가?]
$Q$가 유니터리 행렬이면 [[matrix-product-over-a-ring|곱]]의 (4)에 의해 $Q^* (i I_n) Q = i (Q^* Q) = i I_n$입니다. 따라서 $i I_n$과 유니터리 닮은 행렬은 $i I_n$ 자신뿐입니다. 같은 계산으로 모든 복소수 $c$에서 $c I_n$과 유니터리 닮은 행렬은 $c I_n$뿐입니다.
:::

:::check[$\mathbb{C}^2$에서 $\mathcal{B} = e_2, e_1$이고 $\mathcal{C} = e_1, e_2$이면 $[i_V]_{\mathcal{C}\mathcal{B}}$는 무엇인가?]
(1)에 의해 $(j, k)$ 성분은 $\langle b_k, e_j \rangle$이고, $b_1 = e_2$, $b_2 = e_1$이므로 $[i_V]_{\mathcal{C}\mathcal{B}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$입니다. 이 행렬은 성분이 실수인 유니터리 행렬이고, 켤레전치가 자기 자신이므로 역행렬도 자기 자신입니다.
:::
