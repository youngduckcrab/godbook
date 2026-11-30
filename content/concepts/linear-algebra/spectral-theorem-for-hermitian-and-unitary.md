---
title: 자기수반사상과 유니터리 사상의 스펙트럼 정리
title_en: Spectral Theorem for Self-Adjoint and Unitary Maps
aliases: [에르미트 행렬의 스펙트럼 정리, 유니터리 행렬의 스펙트럼 정리, 에르미트 행렬의 유니터리 대각화, spectral theorem for Hermitian matrices, spectral theorem for unitary matrices]
kind: theorem
field: linear-algebra
msc: ["15A18", "15B57"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 선형사상이 자기수반인 것은 정확히 고유벡터로 된 정규직교 기저가 있고 고윳값이 모두 실수일 때이고, 정규이고 고윳값이 모두 실수일 때이다. 유니터리 사상은 고윳값의 절댓값이 모두 1 인 것으로 같게 판정된다. 행렬로는 에르미트 행렬과 유니터리 행렬이 정확히 대각성분이 실수인, 또는 절댓값이 1 인 대각행렬로 유니터리 대각화되는 행렬이고, 실대칭행렬은 실직교행렬로 대각화된다.
requires: [orthogonality-in-complex-inner-product-space, complex-field, complex-conjugate, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, dimension-over-a-field, characteristic-polynomial-over-a-field, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-self-adjoint-map, eigenvalues-of-complex-self-adjoint-map, unitary-map, unitary-matrix, change-of-orthonormal-basis-complex, normal-map, complex-spectral-theorem, orthogonal-matrix, spectral-theorem]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators 의 Theorem 2.1, 2.2 와 그 증명과 Remark, p.166; Theorem 2.4 뒤의 Remark, p.167; 2절 연습문제 2.1 g), h), p.169, 2.13, 2.14, p.170, 2.15, p.171. 4장 2절 2.7.2 Complex eigenvalues, 2.7.3 A non-diagonalizable matrix, p.113; 2절 연습문제 2.4, p.114, 2.12, p.115"
    checked: original
    note: "출처 Theorem 2.1(p.166)은 자기수반 연산자의 고윳값이 실수이고 고유벡터로 된 정규직교 기저가 있다는 것을, Theorem 2.2 는 행렬 꼴 A = UDU*(D 는 실수 성분의 대각행렬)와 'A 가 실행렬이면 U 를 실행렬(직교행렬)로 고를 수 있다'를 진술하고, 증명은 슈어 삼각화(Theorem 1.1, 1.2)와 '위삼각인 자기수반 행렬은 실수 성분의 대각행렬'로 한다. 이 항목은 증명을 복소 스펙트럼 정리와 자기수반사상의 실고윳값으로 하고, 실행렬의 경우는 선형대수 3 강의의 실스펙트럼 정리를 인용한다. (1)의 (다)에서 (가)로 가는 방향은 출처 연습문제 2.14(p.170) '고윳값이 실수인 정규 연산자는 자기수반'이고, Theorem 2.4 뒤의 Remark(p.167)도 D 가 실수이면 N 이 자기수반이라고 적는다. (2)의 (다)에서 (가)로 가는 방향은 출처 연습문제 2.13(p.170) '고윳값의 절댓값이 모두 1 인 정규 연산자는 unitary'이다. 반례 '고윳값이 −1 뿐인 위삼각행렬'은 출처 연습문제 2.1 g)(p.169) '고윳값이 모두 1 인 선형 연산자는 unitary 이거나 orthogonal 이어야 하는가'와 같은 발상이고, 그 B₁ 은 출처 4장 2.7.3(p.113)의 대각화되지 않는 행렬 (1 1; 0 1) 과 같이 대각성분이 같고 (1, 2) 성분이 0 이 아닌 2 × 2 위삼각행렬이다. 출처 Remark(p.166)는 Theorem 2.2 의 결론이 복소 대칭행렬에서는 성립하지 않는다고 적고, 출처 연습문제 2.15(p.171)는 그런 복소 대칭행렬을 만들게 한다. 예시 '고윳값이 3 과 −1 인 에르미트 행렬'은 출처 4장 연습문제 2.4(p.114)가 고윳값과 고유벡터를 주고 행렬을 만들게 하는 것과 같은 발상이고, 그 Q 의 두 열은 출처 4장 2.7.2(p.113)의 예에서 고유벡터로 나오는 (1, i), (1, −i) 를 정규화한 것이다. 확인 질문 '정규행렬 $A$의 고윳값이 모두 $1$이나 $-1$이면 $A$는 에르미트인가? 유니터리인가?'는 출처 연습문제 2.13 과 2.14(p.170)를 한 행렬에 함께 쓴 것이다. 확인 질문 '에르미트 행렬 $A$의 고윳값이 $0$뿐이면 $A$는 무엇인가?'는 출처 4장 연습문제 2.12(p.115)의 '0 이 아닌 멱영행렬은 대각화되지 않는다'와 같은 발상(대각화되고 고윳값이 0 뿐이면 영행렬)이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값 재계산, 낡은 문장 수정의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $L(V, V)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 고윳값, 고유벡터, $\operatorname{diag}$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]와 [[matrix-over-a-ring|환 위의 행렬]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 자기수반사상과 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 사상은 [[unitary-map|유니터리 사상]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 정규사상은 [[normal-map|정규사상과 정규행렬]], 켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], $|\lambda|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다.

1. (자기수반사상) 다음 셋은 서로 같다.
   - (가) $T$는 자기수반이다.
   - (나) 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저가 있고, $T$의 고윳값은 모두 실수인 복소수이다.
   - (다) $T$는 정규이고, $T$의 고윳값은 모두 실수인 복소수이다.

   이때 $\mathcal{B} = b_1, \dots, b_n$이 (나)의 기저이고 $n \ge 1$이며 모든 $k$에서 $b_k$가 $\lambda_k$에 속하는 고유벡터이면, $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고 모든 $\lambda_k$는 실수인 복소수이다.
2. (유니터리 사상) 다음 셋은 서로 같다.
   - (가) $T$는 유니터리 사상이다.
   - (나) 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저가 있고, $T$의 모든 고윳값 $\lambda$에서 $|\lambda| = 1$이다.
   - (다) $T$는 정규이고, $T$의 모든 고윳값 $\lambda$에서 $|\lambda| = 1$이다.
3. (행렬) $n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$라 하자.
   - (i) $A$가 에르미트 행렬인 것은 정확히 $A = QDQ^*$인 $n \times n$ 유니터리 행렬 $Q$와, 대각성분이 모두 실수인 복소수인 $n \times n$ 대각행렬 $D$가 있을 때이다.
   - (ii) $A$가 유니터리 행렬인 것은 정확히 $A = QDQ^*$인 $n \times n$ 유니터리 행렬 $Q$와, 대각성분 $d_k$가 모두 $|d_k| = 1$을 만족하는 $n \times n$ 대각행렬 $D$가 있을 때이다.
4. (실수의 경우) $A_0 \in M_{n \times n}(\mathbb{R})$가 대칭행렬($A_0^T = A_0$)이라 하자. 그러면 [[orthogonal-matrix|직교행렬]] $Q_0$와 대각행렬 $D_0 \in M_{n \times n}(\mathbb{R})$가 있어, $\iota(Q_0)$는 유니터리 행렬이고 $\iota(D_0)$는 대각성분이 모두 실수인 복소수인 대각행렬이며
   $$
   \iota(A_0) = \iota(Q_0)\, \iota(D_0)\, \iota(Q_0)^*
   $$
   이다. 곧 (3)의 (i)의 $Q$와 $D$를 실행렬을 옮긴 것으로 잡을 수 있다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$ and let $T \in L(V, V)$. The reading convention of complex inner product spaces is in force, and $\mathbb{C}^n$ carries the standard inner product.

1. (Self-adjoint maps) The following three are equivalent.
   - (a) $T$ is self-adjoint.
   - (b) There is an orthonormal basis of $V$ all of whose terms are eigenvectors of $T$, and every eigenvalue of $T$ is a real complex number.
   - (c) $T$ is normal and every eigenvalue of $T$ is a real complex number.

   In that case, if $\mathcal{B} = b_1, \dots, b_n$ is a basis as in (b) with $n \ge 1$ and $b_k$ an eigenvector for $\lambda_k$ for every $k$, then $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ and every $\lambda_k$ is a real complex number.
2. (Unitary maps) The following three are equivalent.
   - (a) $T$ is a unitary map.
   - (b) There is an orthonormal basis of $V$ all of whose terms are eigenvectors of $T$, and $|\lambda| = 1$ for every eigenvalue $\lambda$ of $T$.
   - (c) $T$ is normal and $|\lambda| = 1$ for every eigenvalue $\lambda$ of $T$.
3. (Matrices) Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{C})$.
   - (i) $A$ is Hermitian exactly when $A = QDQ^*$ for some $n \times n$ unitary matrix $Q$ and some $n \times n$ diagonal matrix $D$ all of whose diagonal entries are real complex numbers.
   - (ii) $A$ is unitary exactly when $A = QDQ^*$ for some $n \times n$ unitary matrix $Q$ and some $n \times n$ diagonal matrix $D$ whose diagonal entries $d_k$ all satisfy $|d_k| = 1$.
4. (The real case) Let $A_0 \in M_{n \times n}(\mathbb{R})$ be symmetric ($A_0^T = A_0$). Then there are an orthogonal matrix $Q_0$ and a diagonal matrix $D_0 \in M_{n \times n}(\mathbb{R})$ such that $\iota(Q_0)$ is unitary, $\iota(D_0)$ is a diagonal matrix whose diagonal entries are real complex numbers, and
   $$
   \iota(A_0) = \iota(Q_0)\, \iota(D_0)\, \iota(Q_0)^*.
   $$
   That is, $Q$ and $D$ in (3)(i) can be taken to be complexifications of real matrices.
:::

## 직관

[[complex-spectral-theorem|복소 스펙트럼 정리]]는 정규사상을 서로 직교하는 방향마다 복소수를 곱하는 사상으로 보여 주었습니다. 이 항목은 그 복소수가 어떤 수인지로 두 부류를 가려냅니다. 곱하는 수가 모두 실수이면 자기수반사상이고, 모두 절댓값이 $1$이면 유니터리 사상입니다. 앞의 것은 각 방향에 실수를 곱하고, 뒤의 것은 각 방향을 그 복소 직선 안에서 길이를 바꾸지 않고 돌리는 사상입니다.

비유하자면 방마다 따로 조절하는 조명입니다. 방이 정규직교 기저의 벡터이고, 방마다 맞춘 값이 고윳값입니다. 밝기를 조절하는 것이 실수를 곱하는 것에, 밝기는 그대로 두고 색만 돌리는 것이 절댓값이 $1$인 복소수를 곱하는 것에 해당합니다. 비유는 방마다 따로 조절한다는 데까지 맞고, 음의 실수처럼 밝기로 나타내기 어려운 값까지 담지는 않습니다. 방이 서로 섞이지 않는다는 것, 곧 정규라는 것이 먼저 있어야 합니다. 정규가 아니면 고윳값이 모두 실수이거나 절댓값이 $1$이어도 자기수반이나 유니터리가 아닐 수 있습니다.

실대칭행렬은 복소수로 옮기면 에르미트 행렬이고, 강의 "선형대수 3"의 [[spectral-theorem|실스펙트럼 정리]]에 의해 직교행렬로 대각화되므로 (4)대로 $Q$와 $D$를 실행렬로 잡을 수 있습니다. 직교행렬을 옮긴 유니터리 행렬은 (3)의 (ii)대로 유니터리 대각화되지만, 고윳값이 실수가 아닐 수 있어서 이때는 $Q$와 $D$를 실행렬로 잡을 수 없는 경우가 있습니다.

## 증명

:::idea
자기수반사상과 같은 공간 위의 유니터리 사상은 정규이므로 복소 스펙트럼 정리로 정규직교 고유기저를 얻고, 고윳값이 실수이거나 절댓값이 $1$이라는 것은 앞 단원의 항목에 있다. 거꾸로는 그 기저에 관한 행렬이 대각행렬이라는 것에서 판정한다.
:::

:::hint
(나)에서 (가)로 갈 때는 $[T]_{\mathcal{B}}$가 어떤 대각행렬인지 보고, 대각행렬이 에르미트이거나 유니터리인 조건을 써 보세요.
:::

:::proof
아래에서 "에르미트의 ($n$)"은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], "유니터리 사상의 ($n$)"은 [[unitary-map|유니터리 사상]], "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "정규의 ($n$)"은 [[normal-map|정규사상과 정규행렬]], "스펙트럼의 ($n$)"은 [[complex-spectral-theorem|복소 스펙트럼 정리]], "기저 바꿈의 ($n$)"은 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]]의 번호이다.

먼저 (나)의 기저에 대한 사실 하나를 적는다. $\mathcal{B} = b_1, \dots, b_n$이 모든 항이 $T$의 고유벡터인 $V$의 정규직교 기저이고 $n \ge 1$이라 하자. 각 $b_k$가 속하는 고윳값은 고윳값의 (1)의 (iii)에 의해 하나뿐이므로 그것을 $\lambda_k$로 두면, 스펙트럼의 (1)의 마지막 문장의 계산(고윳값의 (4))에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고, 고윳값의 정의에 의해 각 $\lambda_k$는 $T$의 고윳값이다. 이것을 (ㄱ)이라 부른다. 또 $V = \{0_V\}$이면 $V$에서 $V$로의 함수는 $0_V$를 $0_V$로 보내는 것 하나뿐이므로 $T$는 영사상 $o$이면서 항등함수 $i_V$이다. 이것을 (ㄴ)이라 부른다.

**(1)의 증명.** (가)이면 (다): 정규의 (1)의 (i)에 의해 $T$는 정규이고, [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]의 (1)에 의해 $T$의 고윳값은 모두 실수인 복소수이다.

(다)이면 (나): 스펙트럼의 (1)에 의해 모든 항이 $T$의 고유벡터인 정규직교 기저가 있다.

(나)이면 (가): $V = \{0_V\}$이면 (ㄴ)에 의해 $T = o$이고, 에르미트의 (6)에 의해 영사상은 자기수반이다. $V \ne \{0_V\}$이면 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 (나)의 기저의 길이 $n$은 $1$ 이상이고, (ㄱ)에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이며 각 $\lambda_k$는 $T$의 고윳값이므로 실수인 복소수이다. 에르미트의 (5)의 (iii)에 의해 이 대각행렬은 에르미트이고, 에르미트의 (4)에 의해 $T$는 자기수반이다.

"이때" 문장: 기저의 각 항이 속하는 고윳값은 하나뿐이므로(고윳값의 (1)의 (iii)) 주어진 $\lambda_k$는 (ㄱ)의 $\lambda_k$와 같다. 따라서 (ㄱ)과 (나)의 조건에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고 모든 $\lambda_k$는 실수인 복소수이다.

**(2)의 증명.** (가)이면 (다): 정규의 (1)의 (ii)에 의해 $T$는 정규이고, 유니터리 사상의 (10)에 의해 $T$의 모든 고윳값 $\lambda$에서 $|\lambda| = 1$이다.

(다)이면 (나): 스펙트럼의 (1)이다.

(나)이면 (가): $V = \{0_V\}$이면 (ㄴ)에 의해 $T = i_V$이고, 유니터리 사상의 (8)에 의해 유니터리 사상이다. $V \ne \{0_V\}$이면 (ㄱ)에 의해 $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고 각 $\lambda_k$는 고윳값이므로 $|\lambda_k| = 1$이다. 유니터리의 (7)에 의해 이 대각행렬은 유니터리 행렬이고, 유니터리의 (3)을 $W = V$, $\mathcal{C} = \mathcal{B}$로 두고 쓰면 $T$는 유니터리 사상이다.

**(3)의 증명.** (i) $A$가 에르미트라 하자. 에르미트의 (3)에 의해 $T_A$는 자기수반이고, (1)에 의해 모든 항이 $T_A$의 고유벡터인 $\mathbb{C}^n$의 정규직교 기저 $u_1, \dots, u_n$이 있으며 $T_A$의 고윳값은 모두 실수인 복소수이다. (ㄱ)처럼 $u_k$가 속하는 고윳값을 $\lambda_k$로 두면 $Au_k = \lambda_k u_k$이고, 기저 바꿈의 (4)의 (ii)에 의해 $k$번째 열이 $u_k$인 $Q$는 유니터리 행렬이고 $A = Q \operatorname{diag}(\lambda_1, \dots, \lambda_n) Q^*$이다. 대각성분 $\lambda_k$는 모두 실수인 복소수이다.

거꾸로 $A = QDQ^*$이고 $D$의 대각성분이 모두 실수인 복소수라 하자. 에르미트의 (5)의 (iii)에 의해 $D^* = D$이다. 켤레전치의 (2)에 의해 $A^* = (Q^*)^* D^* Q^* = QDQ^* = A$이므로 $A$는 에르미트이다.

(ii) $A$가 유니터리 행렬이라 하자. 유니터리의 (2)의 (사)에 의해 $T_A$는 유니터리 사상이고, (2)에 의해 모든 항이 $T_A$의 고유벡터인 $\mathbb{C}^n$의 정규직교 기저가 있으며 $T_A$의 모든 고윳값의 절댓값은 $1$이다. (i)과 같이 기저 바꿈의 (4)의 (ii)를 쓰면 $A = QDQ^*$이고 $D$의 대각성분은 절댓값이 $1$인 고윳값들이다.

거꾸로 $A = QDQ^*$이고 모든 $k$에서 $|d_k| = 1$이라 하자. 유니터리의 (7)에 의해 $D$는 유니터리 행렬이고, 유니터리의 (4)에 의해 $Q^*$도 유니터리 행렬이며 유니터리 행렬의 곱 $QD$와 $(QD)Q^*$도 유니터리 행렬이다. 따라서 $A$는 유니터리 행렬이다.

**(4)의 증명.** [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 $M_{n \times n}(\mathbb{R})$와 그 곱, 전치, 대각행렬은 실스펙트럼 정리가 쓰는 $n \times n$ 행렬과 그 곱, 전치, 대각행렬과 같다. $A_0$는 대칭행렬이므로 [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 직교행렬 $Q_0$와 대각행렬 $D_0$가 있어 $A_0 = Q_0 D_0 Q_0^T$이다. 유니터리의 (8)에 의해 $\iota(Q_0)$는 유니터리 행렬이다. $\iota(D_0)$의 $(j, k)$ 성분은 $\iota((D_0)_{j,k})$이고 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(0) = 0$이므로 $\iota(D_0)$는 대각행렬이고, 그 대각성분은 실수를 옮긴 것이므로 같은 항목의 (2)의 (ii)에 의해 허수부가 $0$인, 곧 실수인 복소수이다. 환 위의 행렬의 곱과 전치의 (6)과 켤레전치의 (6)에 의해
$$
\begin{aligned}
\iota(A_0) &= \iota(Q_0)\, \iota(D_0)\, \iota(Q_0^T) \\
&= \iota(Q_0)\, \iota(D_0)\, \iota(Q_0)^*
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[고윳값이 3 과 −1 인 에르미트 행렬]
$Q = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$의 두 열 $(\sqrt{2})^{-1}(1, i)$와 $(\sqrt{2})^{-1}(1, -i)$는 $\langle (1, i), (1, -i) \rangle = 1 + i \cdot \overline{-i} = 1 + i \cdot i = 0$이고 각 열과 자기 자신의 내적이 $2^{-1}(1 + 1) = 1$이므로 정규직교 열이고, [[unitary-matrix|유니터리 행렬]]의 (2)의 (라)에 의해 $Q$는 유니터리 행렬입니다. 실수 $3$과 $-1$을 대각성분으로 하는 $D = \operatorname{diag}(3, -1)$로 $A = QDQ^*$를 계산하면
$$
A = \begin{pmatrix} 1 & -2i \\ 2i & 1 \end{pmatrix}
$$
이고, (3)의 (i)대로 $A$는 에르미트입니다(대각성분 $1$이 실수이고 $(2, 1)$ 성분 $2i$가 $(1, 2)$ 성분 $-2i$의 켤레입니다). 직접 곱하면 $A(1, i) = (1 + 2, 2i + i) = 3(1, i)$이고 $A(1, -i) = (1 - 2, 2i - i) = -(1, -i)$입니다.
:::

:::counterexample[고윳값이 −1 뿐인 위삼각행렬]
$B_1 = \begin{pmatrix} -1 & 2 \\ 0 & -1 \end{pmatrix}$의 고윳값은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 (4)에 의해 $-1$뿐입니다. $-1$은 실수인 복소수이고 $|-1| = 1$이지만, $B_1$은 에르미트 행렬이 아니고($(2, 1)$ 성분 $0$이 $(1, 2)$ 성분 $2$의 켤레가 아닙니다) 유니터리 행렬도 아닙니다(둘째 열 $(2, -1)$과 자기 자신의 내적이 $5$입니다). $B_1$은 대각행렬이 아닌 위삼각행렬이므로 [[complex-spectral-theorem|복소 스펙트럼 정리]]의 (3)에 의해 정규가 아니고, 그래서 (1)과 (2)의 (다)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[정규행렬 $A$의 고윳값이 모두 $1$이나 $-1$이면 $A$는 에르미트인가? 유니터리인가?]
둘 다입니다. [[normal-map|정규사상과 정규행렬]]의 (6)에 의해 $T_A$는 정규이고, $1$과 $-1$은 실수인 복소수이면서 절댓값이 $1$입니다([[modulus-of-complex-number|복소수의 절댓값]]의 (5)). (1)의 (다)에서 (가)로 가면 $T_A$는 자기수반이고, (2)의 (다)에서 (가)로 가면 $T_A$는 유니터리 사상입니다. [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 (3)과 [[unitary-matrix|유니터리 행렬]]의 (2)의 (사)에 의해 $A$는 에르미트 행렬이고 유니터리 행렬입니다. 그래서 $AA = A^* A = I_n$입니다.
:::

:::check[에르미트 행렬 $A$의 고윳값이 $0$뿐이면 $A$는 무엇인가?]
$A = O$입니다. (3)의 (i)에 의해 $A = QDQ^*$인 유니터리 $Q$와 대각행렬 $D$가 있고, [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 (4)의 (i)에 의해 $Q$의 $k$번째 열은 $d_k$에 속하는 고유벡터이므로 $d_k$는 $A$의 고윳값, 곧 $0$입니다. 그래서 $D = O$이고, 영행렬과의 곱은 영행렬이므로 $A = O$입니다. 에르미트라는 가정은 뺄 수 없습니다. [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (4)의 복소 대칭행렬 $M$은 고윳값이 $0$뿐이지만 $M \ne O$입니다.
:::
