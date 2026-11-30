---
title: 복소 스펙트럼 정리
title_en: Complex Spectral Theorem
aliases: [정규사상의 스펙트럼 정리, 정규행렬의 스펙트럼 정리, 정규행렬의 유니터리 대각화, spectral theorem for normal operators, spectral theorem for normal matrices]
kind: theorem
field: linear-algebra
msc: ["15A18", "47B15"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 선형사상이 정규인 것은 정확히 그 사상의 고유벡터로 된 정규직교 기저가 있을 때이다. 행렬로는 복소 정사각행렬이 정규인 것은 정확히 유니터리 대각화 가능할 때이다. 위삼각인 정규행렬은 대각행렬이고, 실행렬은 전치와 교환할 때 정확히 복소수로 옮겨 유니터리 대각화된다.
requires: [mathematical-induction, orthogonal-matrix, complex-field, complex-conjugate, vector-space-over-a-field, linear-maps-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-complement, complex-orthonormal-examples, conjugate-transpose, complex-adjoint-map, unitary-matrix, change-of-orthonormal-basis-complex, normal-map, eigenvectors-of-normal-map, complex-schur-triangularization]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators 의 Theorem 2.4 와 Remark, p.167; Theorem 2.4 의 증명, p.168; 2절 연습문제 2.1 h), 2.3, p.169, 2.10, p.170, 2.15, p.171. 6장 5절 Structure of orthogonal matrices 의 Theorem 5.3 의 증명, p.193. 5장 6절 연습문제 6.7 e), p.151"
    checked: original
    note: "출처 Theorem 2.4(p.167)는 복소 공간의 정규 연산자 N 에 고유벡터로 된 정규직교 기저가 있다는 것과 행렬 꼴 N = UDU* 를 진술하고, 그 역(유니터리 대각화 가능하면 정규)은 출처 연습문제 2.3(p.169)이다. 출처의 증명(p.168)은 슈어 삼각화(Theorem 1.1)로 위삼각 꼴을 얻은 뒤, 위삼각인 정규행렬이 대각행렬이라는 것을 (N*N)_{1,1} = |a_{1,1}|² 와 (NN*)_{1,1} = |a_{1,1}|² + ⋯ + |a_{1,n}|² 의 비교와 블록 꼴의 귀납으로 보인다. 이 항목의 (1)은 슈어 삼각화를 거치지 않고, 정규사상의 고유벡터가 생성하는 직선의 직교 여공간이 불변이고 그 위에서도 정규라는 것으로 차원에 대한 귀납을 한다. (3)은 출처의 그 보조 사실을 번호로 올린 것이고, 증명은 블록 꼴과 노름의 비교 대신 표준기저의 벡터 e_k 가 정규행렬과 그 켤레전치의 공통 고유벡터라는 것으로 행을 하나씩 본다. 출처 6장 Theorem 5.3 의 증명(p.193)도 '위삼각행렬은 대각행렬일 때만 정규일 수 있다'를 쓴다. 선형대수 4 강의 연습문제 8단원의 'AᵀA = AAᵀ 이고 특성다항식이 완전히 인수분해되는 행렬'의 1번은 (3)의 실수판이다. (4)의 마지막 문장은 출처 증명의 길(위삼각 꼴과 (3))을 진술로 적은 것이다. 확인 질문 '정규사상 $T$의 고윳값이 $\\lambda$ 하나뿐이면 $T$는 무엇인가?'는 출처 연습문제 2.1 h)(p.169)의 '고윳값이 모두 1 인 정규 연산자는 항등사상'과 같은 발상이다. 출처 Remark(p.167)는 N 이 실행렬이어도 U 와 D 가 실행렬이라고 하지 않았다고 적는다. 반례 '대각화 가능하지만 정규가 아닌 위삼각행렬'은 출처 연습문제 2.15 a)(p.171)가 복소 대칭행렬로 만들게 하는 것(대각화 가능하지만 직교하는 고유기저가 없는 2 × 2 행렬)과 같은 결론을 위삼각행렬에서 본 것이고, 출처 5장 연습문제 6.7 e)(p.151)가 대각성분이 서로 다른 위삼각행렬 (1 1 0; 0 2 2; 0 0 3) 과 diag(1, 2, 3) 이 unitarily equivalent 인지 묻는 것과 같은 대상(서로 다른 고윳값을 가져 대각화 가능하지만 대각행렬이 아닌 위삼각행렬)을 다룬다. 확인 질문 '(3)에서 $U$가 위삼각행렬이라는 가정을 뺄 수 있는가?'의 ι(J) 는 출처 연습문제 2.10(p.170)이 직교 대각화하게 하는 회전행렬 R_α 에서 α = π/2 인 것과 같은 대상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값 재계산, 낡은 문장 수정의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 정규사상과 정규행렬은 [[normal-map|정규사상과 정규행렬]], 고윳값, 고유벡터, 대각화 가능, $\operatorname{diag}$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]와 [[matrix-over-a-ring|환 위의 행렬]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 유니터리 대각화 가능과 고유벡터로 된 정규직교 기저는 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 것이다. $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다.

1. (정규사상) $T$가 정규이면, 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저가 있다. $V = \{0_V\}$이면 그것은 빈 열이다. 이런 기저 $\mathcal{B} = b_1, \dots, b_n$에서 $n \ge 1$이고 모든 $k$에서 $b_k$가 $\lambda_k$에 속하는 고유벡터이면 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고, 따라서 $T$는 대각화 가능이다.
2. (판정) $T$가 정규인 것은 정확히 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저가 있을 때이다.
3. (위삼각인 정규행렬) $n$이 자연수이고 $U \in M_{n \times n}(\mathbb{C})$가 위삼각행렬이라 하자. $U$가 정규인 것은 정확히 $U$가 대각행렬일 때이다.
4. (행렬) $n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자. 다음 셋은 서로 같다.
   - (가) $A$는 정규이다.
   - (나) $A$는 유니터리 대각화 가능하다. 곧 $A = QDQ^*$인 $n \times n$ 유니터리 행렬 $Q$와 $n \times n$ 대각행렬 $D$가 있다.
   - (다) 모든 항이 $A$의 고유벡터인 $\mathbb{C}^n$의 정규직교 기저가 있다.

   이때 $Q$가 유니터리 행렬이고 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이며 $A = QDQ^*$이면, $Q$의 열들은 $\mathbb{C}^n$의 정규직교 기저이고 모든 $k$에서 $\lambda_k$는 $A$의 고윳값이며 $Q$의 $k$번째 열은 $\lambda_k$에 속하는 $A$의 고유벡터이다. 또 $Q$가 $n \times n$ 유니터리 행렬, $U$가 $n \times n$ 위삼각행렬이고 $A = QUQ^*$이면, $A$가 정규인 것은 정확히 $U$가 대각행렬일 때이다.
5. (실수의 경우) $A_0 \in M_{n \times n}(\mathbb{R})$이고 $\iota(A_0)$가 환 위의 행렬의 (8)의 복소수로 옮긴 행렬이면, $\iota(A_0)$가 유니터리 대각화 가능한 것은 정확히 $A_0^T A_0 = A_0 A_0^T$일 때이다. 특히 $A_0$가 대칭행렬($A_0^T = A_0$)이거나 [[orthogonal-matrix|직교행렬]]이면 $\iota(A_0)$는 유니터리 대각화 가능하다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$ and let $T \in L(V, V)$. The reading convention of complex inner product spaces is in force, and $\mathbb{C}^n$ carries the standard inner product.

1. (Normal maps) If $T$ is normal, there is an orthonormal basis of $V$ all of whose terms are eigenvectors of $T$. If $V = \{0_V\}$, it is the empty list. For such a basis $\mathcal{B} = b_1, \dots, b_n$ with $n \ge 1$ and $b_k$ an eigenvector for $\lambda_k$ for every $k$, we have $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, and hence $T$ is diagonalizable.
2. (Criterion) $T$ is normal exactly when there is an orthonormal basis of $V$ all of whose terms are eigenvectors of $T$.
3. (Upper triangular normal matrices) Let $n$ be a natural number and let $U \in M_{n \times n}(\mathbb{C})$ be upper triangular. Then $U$ is normal exactly when $U$ is diagonal.
4. (Matrices) Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{C})$. The following three are equivalent.
   - (a) $A$ is normal.
   - (b) $A$ is unitarily diagonalizable, i.e. $A = QDQ^*$ for some $n \times n$ unitary matrix $Q$ and some $n \times n$ diagonal matrix $D$.
   - (c) There is an orthonormal basis of $\mathbb{C}^n$ all of whose terms are eigenvectors of $A$.

   In that case, if $Q$ is unitary, $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ and $A = QDQ^*$, then the columns of $Q$ form an orthonormal basis of $\mathbb{C}^n$, and for every $k$ the number $\lambda_k$ is an eigenvalue of $A$ and the $k$-th column of $Q$ is an eigenvector of $A$ for $\lambda_k$. Moreover, if $Q$ is an $n \times n$ unitary matrix, $U$ is an $n \times n$ upper triangular matrix and $A = QUQ^*$, then $A$ is normal exactly when $U$ is diagonal.
5. (The real case) If $A_0 \in M_{n \times n}(\mathbb{R})$ and $\iota(A_0)$ is its complexification, then $\iota(A_0)$ is unitarily diagonalizable exactly when $A_0^T A_0 = A_0 A_0^T$. In particular, if $A_0$ is symmetric or orthogonal, then $\iota(A_0)$ is unitarily diagonalizable.
:::

## 직관

정규사상은 서로 직교하는 몇 개의 방향을 따라 따로따로 복소수를 곱하는 사상입니다. 저울 여러 개가 서로 간섭하지 않고 각자의 눈금만큼 무게를 늘이는 것에 비유할 수 있습니다. 비유에서 서로 간섭하지 않는 저울이 정규직교 기저의 벡터이고, 각 저울의 눈금이 그 벡터가 속하는 고윳값입니다. 복소수를 곱하는 일은 그 방향이 생성하는 복소 직선 안에서 일어나고, 실수배보다 넓은 일(예컨대 $i$를 곱하는 것)을 합니다.

(2)는 정규라는 대수적 조건 $T^* \circ T = T \circ T^*$가 정확히 이런 모양을 가리킨다고 말합니다. 한쪽 방향은 [[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (3)에서 옵니다. 정규사상의 고유벡터 하나의 직교 여공간은 $T$가 자기 안으로 보내는 공간이고 그 위에서도 $T$는 정규이므로, 차원을 하나씩 줄여 가며 고유벡터를 모을 수 있습니다. 복소수는 각 단계에서 고윳값이 있다는 데 쓰이고, 정규라는 가정은 직교 여공간이 불변이고 그 위에서도 사상이 정규라는 데 쓰입니다.

[[complex-schur-triangularization|슈어 삼각화]]와 같은 귀납이지만, 슈어 삼각화는 $T^*$의 고유벡터를 쓰고 이 항목은 $T$의 고유벡터를 씁니다. 정규사상에서는 둘이 같습니다. (3)과 (4)의 마지막 문장은 출처의 길, 곧 위삼각 꼴로 만든 뒤 정규인 위삼각행렬이 대각행렬이라는 것을 보이는 길을 진술로 적은 것입니다. 위삼각행렬이 아닌 정규행렬은 대각행렬이 아닐 수 있습니다.

## 증명

:::idea
(1)은 정규사상의 고유벡터 하나와 그 직교 여공간으로 차원에 대한 귀납을 한다. (3)은 표준기저의 $e_k$가 차례로 $U$의 고유벡터가 된다는 것과 정규사상의 고유벡터가 수반의 고유벡터라는 것으로 행을 하나씩 본다.
:::

:::hint
(1)의 귀납 단계에서 [[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (3)을 쓰고, 직교 여공간에서 얻은 고유벡터가 원래 사상의 고유벡터이기도 하다는 것을 확인해 보세요.
:::

:::hint
(3)에서 $U$의 첫째 열은 $u_{1,1} e_1$입니다. $U^* e_1$은 $U^*$의 첫째 열이고 $U$의 첫째 행의 켤레입니다.
:::

:::proof
아래에서 "차원의 ($n$)"은 [[dimension-over-a-field|체 위의 차원]], "정규의 ($n$)"은 [[normal-map|정규사상과 정규행렬]], "정규 고유벡터의 ($n$)"은 [[eigenvectors-of-normal-map|정규사상의 고유벡터]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "직교 여공간의 ($n$)"은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], "기저 바꿈의 ($n$)"은 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]]의 번호이다. 부분공간은 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 본다.

**(1)의 증명.** $0$ 이상인 정수 $d$에 대하여 명제 $S_d$를 다음과 같이 둔다. "$\mathbb{C}$ 위에서 유한차원이고 $\dim_{\mathbb{C}} W = d$인 모든 복소 내적공간 $W$와 모든 정규사상 $R \in L(W, W)$에 대하여, 모든 항이 $R$의 고유벡터인 $W$의 정규직교 기저가 있다." 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 모든 $d \ge 0$에서 $S_d$를 보인다.

기초 단계: $\dim_{\mathbb{C}} W = 0$이면 차원의 (6)에 의해 $W = \{0_W\}$이고, [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (1)에 의해 빈 열이 $W$의 정규직교 기저이다. 빈 열에는 항이 없으므로 "모든 항이 $R$의 고유벡터"는 참이다.

귀납 단계: $d \ge 0$이고 $S_d$가 참이라 하자. $W$가 $\mathbb{C}$ 위에서 유한차원이고 $\dim_{\mathbb{C}} W = d + 1$인 복소 내적공간이며 $R \in L(W, W)$가 정규라 하자. $d + 1 \ge 1$이므로 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $R$은 고윳값 $\lambda$를 갖고, 고윳값의 정의에 의해 $\lambda$에 속하는 $R$의 고유벡터 $v$가 있다. $L = \operatorname{span}_{\mathbb{C}}(v)$라 하자. 정규 고유벡터의 (3)에 의해 $L^\perp$는 $R$-불변이고 $\dim_{\mathbb{C}} L^\perp = d$이며, $L^\perp$는 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $R|_{L^\perp} \in L(L^\perp, L^\perp)$는 정규이다.

$S_d$를 $L^\perp$와 $R|_{L^\perp}$에 쓰면, 모든 항이 $R|_{L^\perp}$의 고유벡터인 복소 내적공간 $L^\perp$의 정규직교 기저 $u_1, \dots, u_d$가 있다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (3)의 (iii)에 의해 각 $u_k$는 $R$의 고유벡터이다. $v \ne 0_W$이므로 직교 여공간의 (7)에 의해 $u_1, \dots, u_d, \lVert v \rVert^{-1} v$는 $W$의 정규직교 기저이다.

마지막 항 $w = \lVert v \rVert^{-1} v$도 $R$의 고유벡터이다. $c = \lVert v \rVert^{-1}$로 두면, $R$이 [[linear-maps-over-a-field|ℂ-선형사상]]이므로 $Rw = c(Rv) = c(\lambda v)$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건 (i)과 $\mathbb{C}$의 곱셈의 교환법칙([[complex-field|복소수체]]의 (1))에 의해 $c(\lambda v) = (c\lambda)v = (\lambda c)v = \lambda(cv) = \lambda w$이다. [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (4)에 의해 $w$는 단위벡터이고 $0_W$는 단위벡터가 아니므로 $w \ne 0_W$이다. 따라서 $w$는 $\lambda$에 속하는 고유벡터이고, $W$의 이 정규직교 기저는 모든 항이 $R$의 고유벡터이다. 따라서 $S_{d+1}$이 참이다.

수학적 귀납법에 의해 모든 $d \ge 0$에서 $S_d$가 참이다. 차원의 (4)에 의해 $\dim_{\mathbb{C}} V$는 $0$ 이상인 정수이므로 $S_{\dim_{\mathbb{C}} V}$를 $V$와 $T$에 쓰면 첫 문장이 나온다. $V = \{0_V\}$이면 차원의 (6)에 의해 $\dim_{\mathbb{C}} V = 0$이므로 그 기저는 빈 열이다. 마지막 문장: 모든 $k$에서 $Tb_k = \lambda_k b_k$이므로 고윳값의 (4)에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고, 대각화 가능의 정의에 의해 $T$는 대각화 가능이다.

**(2)의 증명.** $T$가 정규이면 그런 기저가 있다는 것은 (1)이다. 거꾸로 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저 $\mathcal{B} = b_1, \dots, b_n$이 있다고 하자. $n = 0$이면 차원의 (6)에 의해 $V = \{0_V\}$이고, $T$의 값은 모두 $0_V$이므로 $T$는 영사상 $o$이며, 정규의 (1)의 (iii)에 의해 정규이다. $n \ge 1$이라 하자. 각 $k$에서 $b_k$가 속하는 고윳값은 고윳값의 (1)의 (iii)에 의해 하나뿐이므로 그것을 $\lambda_k$로 두면, (1)의 마지막 문장의 계산(고윳값의 (4))에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이다. 정규의 (1)의 (v)에 의해 대각행렬은 정규이고, 정규의 (5)에 의해 $T$는 정규이다.

**(3)의 증명.** 대각행렬이 정규라는 것은 정규의 (1)의 (v)이다. 거꾸로 $U$가 정규라 하자. 정규의 (6)에 의해 $T_U : \mathbb{C}^n \to \mathbb{C}^n$은 정규이고, [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (4)에 의해 $(T_U)^* = T_{U^*}$이다. $\mathbb{C}^n$은 표준내적으로 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이다(차원의 (6)).

$0 \le k \le n$인 정수 $k$에 대하여 명제 $P_k$를 "$j \le k$이고 $l \ne j$인 모든 $j, l \in \{1, \dots, n\}$에서 $u_{j,l} = 0$이다"로 두고, 시작점이 $0$인 수학적 귀납법으로 $P_n$을 보인다. $P_0$은 $j \le 0$인 $j$가 없으므로 참이다. $0 \le k - 1$이고 $k \le n$이며 $P_{k-1}$이 참이라 하자.

$U$의 $k$번째 열의 $j$번째 값 $u_{j,k}$는 $j > k$이면 $U$가 위삼각이므로 $0$이고, $j < k$이면 $j \le k - 1$이고 $k \ne j$이므로 $P_{k-1}$에 의해 $0$이다. 따라서 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (iv)에 의해 그 열은 $u_{k,k} e_k$이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $T_U e_k = Ue_k = u_{k,k} e_k$이다. 정규 고유벡터의 (1)을 $T_U$, $v = e_k$, $\lambda = u_{k,k}$에 쓰면 $U^* e_k = T_{U^*} e_k = \overline{u_{k,k}}\, e_k$이다. 곱의 (1)에 의해 $U^* e_k$는 $U^*$의 $k$번째 열이고, 켤레전치의 (1)에 의해 그 $l$번째 값은 $\overline{u_{k,l}}$이다. 따라서 $l \ne k$이면 $\overline{u_{k,l}}$은 $\overline{u_{k,k}}\, e_k$의 $l$번째 값 $0$과 같고, [[complex-conjugate|켤레복소수]]의 (1)에 의해 $u_{k,l} = \overline{\overline{u_{k,l}}} = \overline{0}$이고, 같은 (1)의 $\overline{a + bi} = a - bi$에 의해 $\overline{0} = 0$이므로 $u_{k,l} = 0$이다. 이것과 $P_{k-1}$을 합치면 $P_k$가 참이다.

수학적 귀납법에 의해 $P_n$이 참이다. 곧 $j \ne l$인 모든 $j$, $l$에서 $u_{j,l} = 0$이고, 환 위의 행렬의 (4)의 정의에 의해 $U$는 대각행렬이다.

**(4)의 증명.** (가)이면 (다): 정규의 (6)에 의해 $T_A$는 정규이고, $\mathbb{C}^n$은 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이므로 (1)에 의해 모든 항이 $T_A$의 고유벡터인 $\mathbb{C}^n$의 정규직교 기저가 있다. 고윳값의 정의에 의해 $A$의 고유벡터는 $T_A$의 고유벡터이므로 이것이 (다)이다. (다)와 (나)가 같다는 것은 기저 바꿈의 (4)의 마지막 단락이다. (나)이면 (가)는 정규의 (7)의 마지막 문장이다.

"이때" 문장: $A = QDQ^*$이면 기저 바꿈의 (4)의 (i)에 의해 $Q$의 열들은 $\mathbb{C}^n$의 정규직교 기저이고 $k$번째 열은 $\lambda_k$에 속하는 $A$의 고유벡터이다. 고윳값의 정의에 의해 $\lambda_k$는 $A$의 고윳값이다.

마지막 문장: [[complex-schur-triangularization|슈어 삼각화]]의 (2)에 의해 $U$는 $A$와 유니터리 닮았다. 정규의 (7)에 의해 $A$가 정규인 것은 정확히 $U$가 정규일 때이고, (3)에 의해 이것은 $U$가 대각행렬이라는 것과 같다.

**(5)의 증명.** 정규의 (8)에 의해 $\iota(A_0)$가 정규인 것은 정확히 $A_0^T A_0 = A_0 A_0^T$일 때이고, (4)에 의해 $\iota(A_0)$가 정규인 것은 정확히 유니터리 대각화 가능할 때이다. 마지막 문장은 정규의 (8)의 마지막 문장과 (4)이다. $\blacksquare$
:::

## 예시와 반례

:::example[3 i_V 의 고유벡터로 된 정규직교 기저]
$V = \mathbb{C}^2$이고 $T = 3\, i_V$라 합시다. [[normal-map|정규사상과 정규행렬]]의 (1)의 (iii)에 의해 $T$는 정규이고, $0$이 아닌 모든 벡터 $x$에서 $Tx = 3x$이므로 $0$이 아닌 모든 벡터가 $3$에 속하는 고유벡터입니다. 그래서 $\mathbb{C}^2$의 정규직교 기저는 모두 (1)의 기저입니다. 표준기저 $e_1, e_2$도, [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (4)의 $u = (\sqrt{2})^{-1}(1, i)$와 $w = (\sqrt{2})^{-1}(i, 1)$도 그렇습니다. 이 $T$에서는 고유벡터의 방향마저 하나로 정해지지 않습니다. 어느 정규직교 기저에서든 $[T]_{\mathcal{B}} = \operatorname{diag}(3, 3)$입니다.
:::

:::counterexample[대각화 가능하지만 정규가 아닌 위삼각행렬]
$B_0 = \begin{pmatrix} 2 & 1 \\ 0 & -1 \end{pmatrix}$는 위삼각행렬이고 대각행렬이 아니므로 (3)에 의해 정규가 아닙니다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (4)에 의해 고윳값은 $2$와 $-1$이고, 서로 다른 고윳값이 둘이므로 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (6)에 의해 $B_0$는 대각화 가능입니다. $(B_0 - 2I_2)z = (z_2, -3z_2)$이고 $(B_0 + I_2)z = (3z_1 + z_2, 0)$이므로 $2$에 대한 고유공간은 $e_1$의 복소수배 전체, $-1$에 대한 고유공간은 $(1, -3)$의 복소수배 전체입니다. $B_0$의 고유벡터는 $2$나 $-1$에 속하므로 이 두 고유공간 가운데 하나에 있고, $0$이 아닙니다. 고유벡터 두 개 $w$, $w'$이 직교한다고 해 봅시다. 둘이 같은 고유공간에 있으면 $w = ay$, $w' = by$($y$는 $e_1$이나 $(1, -3)$, $a, b \ne 0$)이어서 $\langle w, w' \rangle = a\overline{b}\langle y, y \rangle$이고, 서로 다른 고유공간에 있으면 $\langle ae_1, b(1, -3) \rangle = a\overline{b}$입니다. $\langle y, y \rangle$는 $1$이나 $10$이고 $a$, $\overline{b}$는 $0$이 아니므로, 체 $\mathbb{C}$에서 두 값은 모두 $0$이 아닙니다. 따라서 $\mathbb{C}^2$에는 $B_0$의 고유벡터로 된 정규직교 기저가 없고, 이것은 (4)와 맞습니다.
:::

## 확인 질문

:::check[정규사상 $T$의 고윳값이 $\lambda$ 하나뿐이면 $T$는 무엇인가?]
$T = \lambda\, i_V$입니다. 고윳값이 있으므로 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (iv)에 의해 $V \ne \{0_V\}$이고, $n = \dim_{\mathbb{C}} V \ge 1$입니다. (1)의 기저 $\mathcal{B}$에서 각 $b_k$가 속하는 고윳값은 $\lambda$뿐이므로 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda, \dots, \lambda) = \lambda I_n$입니다. [[matrix-in-bases-over-a-field|기저에 관한 행렬]]의 (4)에 의해 $[\lambda\, i_V]_{\mathcal{B}} = \lambda I_n$이므로, 그 (3)에 의해 $T = \lambda\, i_V$입니다.
:::

:::check[(3)에서 $U$가 위삼각행렬이라는 가정을 뺄 수 있는가?]
뺄 수 없습니다. [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 $J$에서 $J^T J = I_2 = J J^T$이므로 [[normal-map|정규사상과 정규행렬]]의 (8)에 의해 $\iota(J) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 정규이지만, $(1, 2)$ 성분이 $-1$이어서 대각행렬이 아닙니다. 물론 $\iota(J)$는 위삼각행렬도 아닙니다.
:::
