---
title: 자기수반사상의 고윳값
title_en: Eigenvalues of Self-Adjoint Maps
aliases: [에르미트 행렬의 고윳값, 자기수반사상의 고윳값은 실수, 고유공간의 직교, eigenvalues of a self-adjoint operator, eigenvalues of a Hermitian matrix are real]
kind: theorem
field: linear-algebra
msc: ["15A18", "15B57"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 자기수반사상의 고윳값은 모두 실수이고, 서로 다른 고윳값의 고유공간은 서로 직교한다. 공간이 영공간이 아니면 자기수반사상은 고윳값을 갖는다. 에르미트 행렬의 특성다항식을 일차식으로 분해하면 근이 모두 실수이다. 실대칭행렬을 옮긴 행렬은 에르미트이므로 실대칭행렬은 실고윳값을 갖고, 옮긴 행렬의 고윳값은 모두 원래 행렬의 실고윳값을 옮긴 것이다.
requires: [complex-field, complex-conjugate, ring-basic-properties, eigenvalue-and-eigenvector, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, dimension-over-a-field, eigenvalue-over-a-field, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, complex-inner-product-space, standard-complex-inner-product, complex-orthogonal-complement, complex-self-adjoint-map, self-adjoint-map, symmetric-matrix-has-eigenvalue]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 6장 2절 Spectral theorem for self-adjoint and normal operators 의 Theorem 2.1, 2.2 와 그 증명, Remark, 그 뒤의 직접 증명, pp.166–167; Proposition 2.3 과 그 증명, p.167; 2절 연습문제 2.9, p.170
    checked: original
    note: "(1)은 출처 Theorem 2.1(p.166)의 '모든 고윳값은 실수' 이다. 출처는 Theorem 2.1 을 슈어 삼각화(Theorem 1.1)와 '위삼각인 자기수반 행렬은 실대각행렬' 로 증명한 뒤, 그 다음에 Ax = λx 에서 λ‖x‖² = (Ax, x) = λ̄‖x‖² 로 하는 직접 증명(pp.166–167)을 따로 준다. 이 항목의 증명은 이 직접 증명과 같은 발상이고, (Ax, x) 가 실수라는 것을 자기수반사상 항목의 (2)로 인용했다. (2)는 출처 Proposition 2.3(p.167)이고 출처의 증명도 (Au, v) 를 두 가지로 계산하는 직접 증명이다. 고유공간 끼리의 직교는 출처가 Proposition 2.3 앞에서 'eigenspaces of a self-adjoint operator are orthogonal' 라고 적는 것이다. (3)의 존재는 출처에서는 Theorem 2.1 의 정규직교 고유기저에 들어 있고, 이 항목은 복소 행렬의 고윳값 항목의 (4)로 얻었다. (5)는 출처 Theorem 2.2 의 '실행렬이면 U 도 실수로 고를 수 있다' 와 Remark 의 'in particular for real symmetric matrices' 가 실대칭행렬을 에르미트 행렬의 경우로 다루는 것과 같은 길이다. 강의 '선형대수 3' 의 대칭행렬의 실고윳값 항목은 같은 사실을 복소수 없이 레일리 몫의 상한으로 증명했다. 확인 질문 '$n \\times n$ 에르미트 행렬 $H$에서 $H - iI_n$은 가역인가?'는 출처 6장 2절 연습문제 2.9 a)(p.170)가 A = A* 이면 A + iI 가 가역인지 묻는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값·고유벡터·A*A 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고, $T \in L(V, V)$가 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]의 뜻에서 자기수반이라 하자. 읽는 약속은 복소 내적공간의 것이다. 고윳값, 고유벡터, 고유공간, $T - \lambda i_V$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, 특성다항식은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 것, 직교 여공간 $S^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다.

1. (고윳값은 실수) $T$의 고윳값은 모두 실수인 복소수이다. 또 $\lambda$가 $T$의 고윳값이고 $x$가 $\lambda$에 속하는 고유벡터이면 $\langle Tx, x \rangle = \lambda \langle x, x \rangle$이다.
2. (고유공간의 직교) $\lambda, \mu \in \mathbb{C}$이고 $\lambda \ne \mu$이면, 모든 $u \in \operatorname{Ker}(T - \lambda i_V)$와 $v \in \operatorname{Ker}(T - \mu i_V)$에서 $\langle u, v \rangle = 0$이다. 곧 $\operatorname{Ker}(T - \lambda i_V) \subseteq \operatorname{Ker}(T - \mu i_V)^\perp$이다. 특히 서로 다른 고윳값에 속하는 두 고유벡터는 직교한다.
3. (존재) $V \ne \{0_V\}$이면 $T$는 고윳값을 갖고, $T$의 모든 고윳값은 어떤 실수 $\lambda$에 대하여 $\iota(\lambda)$ 꼴이다.
4. (에르미트 행렬) $n$이 자연수이고 $A \in M_{n \times n}(\mathbb{C})$가 에르미트 행렬이라 하자. $A$의 고윳값은 모두 실수인 복소수이고, $A$는 고윳값을 갖는다. 또 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (1)의 열 $c_1, \dots, c_n$, 곧 $\mathbb{C}[X]$에서
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - c_1) \\
   &\qquad \cdots (X - c_n)
   \end{aligned}
   $$
   인 복소수의 열에서 모든 $c_k$는 실수인 복소수이다.
5. (실수의 경우) $n$이 자연수이고 $A_0 \in M_{n \times n}(\mathbb{R})$가 [[self-adjoint-map|자기수반사상]]의 뜻에서 대칭행렬, 곧 $A_0^T = A_0$라 하자. $\iota(A_0)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 복소수로 옮긴 행렬이고, $A_0$의 고윳값은 체 위의 고윳값과 대각화의 것을 $F = \mathbb{R}$에서 말한다(그 항목의 (9)에 의해 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것과 같다). 그러면 $\iota(A_0)$는 에르미트 행렬이고, 복소수 $w$가 $\iota(A_0)$의 고윳값인 것은 정확히 $A_0$의 고윳값인 실수 $\lambda$가 있어 $w = \iota(\lambda)$일 때이다. 특히 $A_0$는 고윳값을 갖는다. 이것은 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (1)의 둘째 문장과 같은 사실이다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$, and let $T \in L(V, V)$ be self-adjoint in the sense of self-adjoint maps on complex inner product spaces. The reading convention is that of complex inner product spaces. Eigenvalues, eigenvectors, eigenspaces and $T - \lambda i_V$ are those of eigenvalues over a field; the characteristic polynomial is that of characteristic polynomials over a field; and $S^\perp$ is the orthogonal complement in a complex inner product space.

1. (Eigenvalues are real) Every eigenvalue of $T$ is a real complex number. Moreover, if $\lambda$ is an eigenvalue of $T$ and $x$ an eigenvector belonging to $\lambda$, then $\langle Tx, x \rangle = \lambda \langle x, x \rangle$.
2. (Orthogonality of eigenspaces) If $\lambda, \mu \in \mathbb{C}$ and $\lambda \ne \mu$, then $\langle u, v \rangle = 0$ for all $u \in \operatorname{Ker}(T - \lambda i_V)$ and $v \in \operatorname{Ker}(T - \mu i_V)$; that is, $\operatorname{Ker}(T - \lambda i_V) \subseteq \operatorname{Ker}(T - \mu i_V)^\perp$. In particular, two eigenvectors belonging to distinct eigenvalues are orthogonal.
3. (Existence) If $V \ne \{0_V\}$, then $T$ has an eigenvalue, and every eigenvalue of $T$ is of the form $\iota(\lambda)$ for some real number $\lambda$.
4. (Hermitian matrices) Let $n$ be a natural number and $A \in M_{n \times n}(\mathbb{C})$ a Hermitian matrix. All eigenvalues of $A$ are real complex numbers, and $A$ has an eigenvalue. Moreover, for the sequence $c_1, \dots, c_n$ of item (1) of eigenvalues of complex matrices and complex linear maps, that is, a sequence of complex numbers with
   $$
   \begin{aligned}
   &\det(A - XI_n) \\
   &\quad = (-1)^n (X - c_1) \\
   &\qquad \cdots (X - c_n)
   \end{aligned}
   $$
   in $\mathbb{C}[X]$, every $c_k$ is a real complex number.
5. (The real case) Let $n$ be a natural number and $A_0 \in M_{n \times n}(\mathbb{R})$ a symmetric matrix in the sense of self-adjoint maps, that is, $A_0^T = A_0$. Let $\iota(A_0)$ be the transferred complex matrix of item (8) of matrices over a ring, and let eigenvalues of $A_0$ be those of eigenvalues over a field with $F = \mathbb{R}$ (by item (9) of that entry they agree with those of eigenvalues and eigenvectors). Then $\iota(A_0)$ is Hermitian, and a complex number $w$ is an eigenvalue of $\iota(A_0)$ exactly when there is a real eigenvalue $\lambda$ of $A_0$ with $w = \iota(\lambda)$. In particular $A_0$ has an eigenvalue. This is the same fact as the second sentence of item (1) of a symmetric matrix has a real eigenvalue.
:::

## 직관

자기수반사상의 고유벡터 $x$에서 $\langle Tx, x \rangle$는 한쪽으로 보면 $\lambda \langle x, x \rangle$이고, [[complex-self-adjoint-map|자기수반사상]]의 (2)에 의해 실수입니다. $\langle x, x \rangle$는 $0$이 아닌 실수이므로 $\lambda$도 실수일 수밖에 없습니다. 비유하면 자기수반사상은 "어느 방향으로 재어도 실숫값만 내는 저울"이고, 고유벡터 방향으로 재면 저울의 눈금이 바로 고윳값의 실수배이므로 고윳값도 실수라는 것입니다.

서로 다른 고윳값의 고유벡터가 직교하는 것은 $\langle Tu, v \rangle$를 $T$가 $u$에 걸린 쪽과 $v$에 걸린 쪽 두 가지로 계산하면 $\lambda \langle u, v \rangle$와 $\mu \langle u, v \rangle$가 나오기 때문입니다. 둘째 계산에서 $\overline{\mu}$가 나오는데, (1)에 의해 $\mu$가 실수여서 $\overline{\mu} = \mu$입니다. 같은 고윳값에 속하는 두 고유벡터는 직교하지 않을 수 있습니다.

존재는 복소수 위의 선형사상이 늘 고윳값을 갖는다는 데서 옵니다. 실대칭행렬은 복소수로 옮기면 에르미트 행렬이므로, 옮긴 행렬의 고윳값이 실수이고 그것이 원래 행렬의 고윳값입니다((5)). 강의 "선형대수 3"은 같은 사실을 복소수 없이 레일리 몫의 상한으로 증명했습니다. 이 항목은 그 대신 복소수 위에서 고윳값이 있다는 것(대수학의 기본정리에서 나온 것)에 기댑니다.

## 증명

:::idea
$Tx = \lambda x$이면 $\lambda \langle x, x \rangle = \langle Tx, x \rangle$는 실수이고 $\langle x, x \rangle$는 $0$이 아닌 실수이므로 $\lambda$가 실수이다. 직교는 $\langle Tu, v \rangle = \langle u, Tv \rangle$의 두 쪽을 고윳값으로 계산한다.
:::

:::hint
$\lambda \langle x, x \rangle$와 그 켤레 $\overline{\lambda}\, \langle x, x \rangle$가 같다는 것을 보이십시오.
:::

:::hint
실대칭행렬의 경우에는 고윳값이 실수인 복소수이면 그것이 원래 실행렬의 고윳값이라는 앞 단원의 사실을 쓰십시오.
:::

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "자기수반의 ($n$)"은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓰고, 복소수 $c$가 실수인 복소수인 것은 켤레의 (4)에 의해 정확히 $\overline{c} = c$일 때이다.

**(1)의 증명.** $x$가 $\lambda$에 속하는 고유벡터이면 $Tx = \lambda x$이고 $x \ne 0_V$이다. 내적의 조건 (ii)에 의해 $\langle Tx, x \rangle = \langle \lambda x, x \rangle = \lambda \langle x, x \rangle$이다. 자기수반의 (2)에 의해 이 값은 실수인 복소수이고, 내적의 (4)에 의해 $\langle x, x \rangle$도 실수인 복소수이다. 따라서 켤레의 (2)에 의해
$$
\begin{aligned}
\lambda \langle x, x \rangle &= \overline{\lambda \langle x, x \rangle} \\
&= \overline{\lambda}\; \overline{\langle x, x \rangle} = \overline{\lambda} \langle x, x \rangle
\end{aligned}
$$
이므로 $(\lambda - \overline{\lambda}) \langle x, x \rangle = 0$이다. 내적의 (4)에 의해 $x \ne 0_V$이면 $\langle x, x \rangle \ne 0$이고, 체에서는 $0$이 아닌 원소를 곱해 $0$이 되는 원소는 $0$뿐이므로 $\lambda = \overline{\lambda}$이다. 곧 $\lambda$는 실수인 복소수이다.

**(2)의 증명.** $u \in \operatorname{Ker}(T - \lambda i_V)$, $v \in \operatorname{Ker}(T - \mu i_V)$라 하자. 고윳값의 (1)의 (i)에 의해 $u$는 $0_V$이거나 $\lambda$에 속하는 고유벡터이고, $v$도 그렇다. $u = 0_V$이거나 $v = 0_V$이면 내적의 (2)에 의해 $\langle u, v \rangle = 0$이다. 둘 다 고유벡터이면 $\lambda$와 $\mu$는 $T$의 고윳값이므로 (1)에 의해 $\overline{\mu} = \mu$이다. 자기수반의 (1)과 내적의 조건 (ii), 내적의 (1)에 의해
$$
\begin{aligned}
\lambda \langle u, v \rangle &= \langle Tu, v \rangle = \langle u, Tv \rangle \\
&= \langle u, \mu v \rangle = \overline{\mu} \langle u, v \rangle \\
&= \mu \langle u, v \rangle
\end{aligned}
$$
이므로 $(\lambda - \mu) \langle u, v \rangle = 0$이고, $\lambda - \mu \ne 0$이므로 $\langle u, v \rangle = 0$이다. 직교 여공간의 정의에 의해 이것은 $\operatorname{Ker}(T - \lambda i_V) \subseteq \operatorname{Ker}(T - \mu i_V)^\perp$라는 것이다. 서로 다른 고윳값 $\lambda \ne \mu$에 속하는 고유벡터는 두 고유공간의 원소이므로 마지막 문장이 나온다.

**(3)의 증명.** $V \ne \{0_V\}$이면 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} V = n \ge 1$이고, [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $T$는 고윳값을 갖는다. $c$가 $T$의 고윳값이면 (1)에 의해 $c$는 실수인 복소수이므로 [[complex-field|복소수체]]의 (2)의 (iii)에 의해 $c = \iota(\operatorname{Re} c)$이다.

**(4)의 증명.** [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)과 체 위의 차원의 (6)에 의해 $\mathbb{C}^n$은 유한차원 복소 내적공간이고, 자기수반의 (3)에 의해 $T_A$는 자기수반이다. 고윳값의 정의에 의해 $A$의 고윳값은 $T_A$의 고윳값이므로 (1)에 의해 실수인 복소수이고, $\mathbb{C}^n \ne \{0\}$이므로 (3)에 의해 $A$는 고윳값을 갖는다. 복소 행렬의 고윳값 항목의 (2)에 의해 각 $c_k$는 $A$의 고윳값이므로 실수인 복소수이다.

**(5)의 증명.** 자기수반의 (8)에 의해 $\iota(A_0)$는 에르미트이다. $w$가 $\iota(A_0)$의 고윳값이면 (4)에 의해 $w$는 실수인 복소수이므로 $\operatorname{Im} w = 0$이고, [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (3)의 둘째 문장에 의해 $w = \iota(\operatorname{Re} w)$이고 $\operatorname{Re} w$는 $A_0$의 고윳값이다. 거꾸로 실수 $\lambda$가 $A_0$의 고윳값이면 같은 항목의 (3)의 첫 문장에 의해 $\iota(\lambda)$는 $\iota(A_0)$의 고윳값이다. (4)에 의해 $\iota(A_0)$는 고윳값 $w$를 가지므로 $\operatorname{Re} w$가 $A_0$의 고윳값이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 $A_0^T$는 [[self-adjoint-map|자기수반사상]]의 대칭행렬의 정의에 쓰인 전치행렬과 같고, 고윳값의 (9)에 의해 $F = \mathbb{R}$에서의 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 고윳값과 같으므로, 마지막 문장은 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (1)의 "특히 $A$는 고윳값을 갖는다"와 같은 사실을 말한다. $\blacksquare$
:::

## 예시와 반례

:::example[3 × 3 에르미트 행렬에서 같은 고윳값의 두 고유벡터]
$K = \begin{pmatrix} 1 & i & 0 \\ -i & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$는 대각성분이 실수이고 $(2, 1)$ 성분 $-i$가 $(1, 2)$ 성분 $i$의 켤레이며 나머지 비대각성분이 $0$이므로 [[complex-self-adjoint-map|자기수반사상과 에르미트 행렬]]의 (5)에 의해 에르미트입니다. $K(-i, 1, 0) = (-i + i,\ -1 + 1,\ 0) = 0$이고 $K(i, 1, 0) = (i + i,\ 1 + 1,\ 0) = 2(i, 1, 0)$, $Ke_3 = 2e_3$이므로, $(-i, 1, 0)$은 $0$에 속하고 $(i, 1, 0)$과 $e_3$은 $2$에 속하는 고유벡터입니다. (2)가 말하는 대로 $\langle (i, 1, 0), (-i, 1, 0) \rangle = i \cdot \overline{-i} + 1 = i \cdot i + 1 = 0$이고 $\langle e_3, (-i, 1, 0) \rangle = 0$입니다.

같은 고윳값 $2$에 속하는 두 고유벡터 $(i, 1, 0) + e_3 = (i, 1, 1)$과 $e_3$은 $\langle (i, 1, 1), e_3 \rangle = 1$이어서 직교하지 않습니다. (2)는 서로 다른 고윳값에 대해서만 말합니다.
:::

:::counterexample[고윳값은 실수이지만 에르미트가 아닌 위삼각행렬]
$B = \begin{pmatrix} 1 & i \\ 0 & 2 \end{pmatrix}$는 위삼각행렬이므로 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 고윳값이 $1$과 $2$, 곧 실수뿐입니다. 그러나 $(2, 1)$ 성분 $0$이 $(1, 2)$ 성분 $i$의 켤레가 아니므로 에르미트가 아닙니다. 고윳값이 모두 실수라는 것만으로는 자기수반이 나오지 않습니다. 또 $e_1$은 $1$에 속하고 $(i, 1)$은 $2$에 속하는 고유벡터인데($B(i, 1) = (i + i,\ 2) = 2(i, 1)$), $\langle e_1, (i, 1) \rangle = \overline{i} = -i \ne 0$이어서 (2)의 결론도 성립하지 않습니다.
:::

## 확인 질문

:::check[$n \times n$ 에르미트 행렬 $H$에서 $H - iI_n$은 가역인가?]
가역입니다. (4)에 의해 $H$의 고윳값은 실수인 복소수이고, $i$는 허수부가 $1$이어서 실수인 복소수가 아니므로 $H$의 고윳값이 아닙니다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $H - iI_n$은 가역입니다.
:::

:::check[실대칭행렬 $A_0 = \begin{pmatrix} 6 & 2 \\ 2 & 3 \end{pmatrix}$의 $\iota(A_0)$의 고윳값은 무엇이고, $A_0$의 고윳값과 어떤 관계인가?]
$A_0(2, 1) = (14, 7) = 7(2, 1)$이고 $A_0(1, -2) = (2, -4) = 2(1, -2)$이므로 $7$과 $2$는 $A_0$의 고윳값이고, 서로 다른 고윳값의 열의 길이는 차원 $2$ 이하이므로([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (iii)) $A_0$의 고윳값은 이 둘뿐입니다. (5)에 의해 $\iota(A_0)$의 고윳값은 정확히 $\iota(7) = 7$과 $\iota(2) = 2$입니다.
:::
