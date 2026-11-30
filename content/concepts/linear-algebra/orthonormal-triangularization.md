---
title: 정규직교 기저의 삼각화
title_en: Orthonormal Triangularization
aliases: [정규직교 기저로 삼각화 가능, 직교행렬에 의한 삼각화, 슈어 삼각화의 실수판, Schur triangularization over the reals, orthonormally triangularizable]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 내적공간 위의 선형사상의 위삼각 기저에 그람–슈미트 과정을 쓰면 처음 k 개가 생성하는 부분공간이 그대로이므로 정규직교인 위삼각 기저가 된다. 따라서 이런 정규직교 기저가 있는 것은 정확히 특성다항식이 완전히 인수분해될 때이고, 행렬로는 실수 정사각행렬이 직교행렬 Q 와 위삼각행렬 U 로 A = QUQᵀ 꼴인 것은 정확히 특성다항식이 완전히 인수분해될 때이다.
requires: [real-number-arithmetic, determinant, linear-combination-and-span, basis-iff-independent-and-spanning, dimension, linear-maps-form-a-vector-space, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, trace, matrix-in-bases, change-of-basis-and-similarity, diagonalizable, characteristic-polynomial, characteristic-polynomial-of-triangular, eigenvalue-iff-root, split-characteristic-polynomial, eigenvalues-of-triangular-matrix, inner-product-space, standard-inner-product, orthonormal-list, orthonormal-basis, gram-schmidt-process, orthogonal-matrix, change-of-orthonormal-basis, self-adjoint-map, jordan-block, triangularization]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 1절 Upper triangular (Schur) representation of an operator 의 Theorem 1.1 과 그 증명 (pp.163–164), Theorem 1.2 와 그 증명 (p.165); 6장 2절 Spectral theorem for self-adjoint and normal operators 의 Theorem 2.2 의 증명 (p.166); 5장 6절 Isometries and unitary operators 의 6.4 Unitary equivalent operators (p.149)와 연습문제 6.6 (p.150)과 6.7 (pp.150–151)"
    checked: original
    note: "출처 Theorem 1.2(p.165)는 실수 내적공간 위의 연산자 A 의 고윳값이 모두 실수이면(출처는 이것을 'A has exactly n = dim X real eigenvalues, counting multiplicities' 라는 뜻이라고 적는다) 행렬이 위삼각인 정규직교 기저가 있다고 진술하고, 실수 행렬로는 'any real n × n matrix A with all real eigenvalues can be represented as' 뒤에 UTU* = UTUᵀ(U 직교, T 위삼각)를 적는다(그 식의 좌변은 출처에 A 가 아니라 T 로 인쇄되어 있다). 이 항목의 (2)와 (3)의 ⇐ 방향이 그 진술이고, '고윳값이 모두 실수'를 '특성다항식이 완전히 인수분해된다'로 쓰며 역방향을 더한다. 출처의 증명은 Theorem 1.1(p.163, 복소 내적공간판)의 증명, 곧 단위 고유벡터 u₁ 을 잡고 u₁ 의 직교 여공간에서 블록 A₁ 에 귀납 가정을 쓰는 증명을 다시 하면서, det(A − λI) = (λ₁ − λ)det(A₁ − λ) 로 A₁ 의 고윳값도 실수임을 보인다. 이 항목은 귀납 대신 위삼각 기저(triangularization 의 (3))에 그람–슈미트 과정을 쓴다((1)). 출처의 Theorem 1.1 은 복소 내적공간 위의 모든 연산자에 대한 진술이고, 그 진술은 복소 선형대수 강의의 슈어 삼각화 항목에 있다. '정규직교 기저의 삼각화', '정규직교 기저로 삼각화 가능'이라는 이름은 출처에 나오지 않는다(출처의 절 제목은 'Upper triangular (Schur) representation of an operator' 이다). 확인 질문 'A 가 대칭행렬이고 Q 가 직교행렬, U 가 위삼각행렬이며 A = QUQᵀ 이면 U 는 어떤 행렬인가?'는 출처 Theorem 2.2 의 증명(p.166)이 Theorem 1.2 로 위삼각 꼴을 얻은 뒤 위삼각인 자기수반 행렬은 실수 성분의 대각행렬이라고 적는 것과 같은 발상이다. 확인 질문 'A 가 이미 위삼각행렬이면 A = QUQᵀ 의 Q 와 U 로 무엇을 잡을 수 있는가?'의 마지막 문장(n = 1)은 Theorem 1.1 의 증명 첫머리(p.163)가 'any 1 × 1 matrix is upper triangular' 라고 적는 것과 같은 내용이다. 반례 '조르당 행렬과 닮았지만 직교 닮지는 않은 2 × 2 행렬의 예'는 출처 5장 6.4(p.149)가 닮았지만 유니터리 동치가 아닌 행렬의 쌍을 쉽게 만들 수 있다고 적는 것, 그리고 연습문제 6.6(p.150)이 유니터리 동치인 두 행렬에서 trace(A*A) 가 같다는 것으로 두 행렬이 유니터리 동치가 아님을 보이게 하는 것과 같은 발상이다. 연습문제 6.7 의 힌트(p.151)도 닮은 행렬의 대각합·행렬식·고윳값과 앞 문제(6.6)로 유니터리 동치가 아닌 쌍을 걸러내라고 적는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(응용 예의 조르당 꼴과 B³ = I 재계산, 경계 N = o·D = o, 정규직교 삼각화의 이름을 출처의 용어와 구별). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]]인 [[inner-product-space|내적공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 정규직교 열은 [[orthonormal-list|직교하는 열과 정규직교 열]]의 것, 정규직교 기저는 [[orthonormal-basis|정규직교 기저]]의 것이고, 그람–슈미트 과정의 결과는 [[gram-schmidt-process|그람–슈미트 과정]]의 (2)의 것이다. 위삼각 기저는 [[triangularization|삼각화]]의 것이고, 위삼각행렬과 대각성분은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]], 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]], 특성다항식 $p_T$, $p_A$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]과 [[characteristic-polynomial|특성다항식]], 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 것, 직교행렬과 전치행렬 $Q^T$는 [[orthogonal-matrix|직교행렬]]의 것이고, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다.

1. (그람–슈미트 과정은 위삼각 기저를 지킨다) $\mathcal{B} = b_1, \dots, b_n$이 $T$의 위삼각 기저이고 $u_1, \dots, u_n$이 $b_1, \dots, b_n$에 그람–슈미트 과정을 쓴 정규직교 열이라 하자. 그러면 $u_1, \dots, u_n$은 $V$의 정규직교 기저이고, $1 \le k \le n$인 모든 정수 $k$에서 $\operatorname{span}(u_1, \dots, u_k) = \operatorname{span}(b_1, \dots, b_k)$이며, $u_1, \dots, u_n$은 $T$의 위삼각 기저이다.
2. (판정) $T$의 위삼각 기저인 $V$의 정규직교 기저가 있는 것은 정확히 $p_T$가 완전히 인수분해될 때이다.
3. (행렬) $A$가 $n \times n$ [[matrix|행렬]]이라 하자. $p_A$가 완전히 인수분해되는 것은 정확히 $n \times n$ 직교행렬 $Q$와 $n \times n$ 위삼각행렬 $U$가 있어
   $$
   A = QUQ^T
   $$
   일 때이다. 이런 $Q$, $U$가 있을 때 $A$가 **정규직교 기저로 삼각화 가능**(orthonormally triangularizable)하다고 한다. $Q$가 $n \times n$ 직교행렬, $U$가 $n \times n$ 위삼각행렬이고 $A = QUQ^T$이면 $U = Q^T A Q$이고, $Q$의 열을 차례로 늘어놓은 열 $\mathcal{Q}$는 $\mathbb{R}^n$의 정규직교 기저로서 $T_A$([[matrix-vector-product|행렬과 벡터의 곱]]의 (2))의 위삼각 기저이며 $[T_A]_{\mathcal{Q}} = U$([[matrix-in-bases|기저에 관한 선형사상의 행렬]])이고,
   $$
   \begin{aligned}
   p_A &= (-1)^n (t - u_{1,1}) \\
   &\qquad \cdots (t - u_{n,n})
   \end{aligned}
   $$
   이다($t - c$와 함수의 열의 곱은 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 것).
:::

:::english
Let $V$ be a finite-dimensional inner product space with $\dim V = n \ge 1$ and $T \in L(V, V)$. Orthonormal lists are as in the entry on orthogonal and orthonormal lists, orthonormal bases as in their entry, and the result of the Gram–Schmidt process as in (2) of its entry. Upper triangular bases are as in the entry on triangularization; upper triangular matrices and diagonal entries are as in the entry on eigenvalues of triangular matrices, $\operatorname{span}$ as in the entry on linear combinations and span, the characteristic polynomials $p_T$, $p_A$ as in the entries on eigenvalues and roots of the characteristic polynomial and on characteristic polynomials, and splitting as in the entry on split characteristic polynomials. Matrix products are as in the entry on matrix products, orthogonal matrices and transposes $Q^T$ as in the entry on orthogonal matrices, and $\mathbb{R}^n$ carries the standard inner product.

1. (The Gram–Schmidt process preserves upper triangular bases) Let $\mathcal{B} = b_1, \dots, b_n$ be an upper triangular basis for $T$, and let $u_1, \dots, u_n$ be the orthonormal list obtained by applying the Gram–Schmidt process to $b_1, \dots, b_n$. Then $u_1, \dots, u_n$ is an orthonormal basis of $V$, $\operatorname{span}(u_1, \dots, u_k) = \operatorname{span}(b_1, \dots, b_k)$ for every integer $k$ with $1 \le k \le n$, and $u_1, \dots, u_n$ is an upper triangular basis for $T$.
2. (Criterion) $V$ has an orthonormal basis that is an upper triangular basis for $T$ exactly when $p_T$ splits.
3. (Matrices) Let $A$ be an $n \times n$ matrix. $p_A$ splits exactly when there are an $n \times n$ orthogonal matrix $Q$ and an $n \times n$ upper triangular matrix $U$ with
   $$
   A = QUQ^T.
   $$
   When such $Q$ and $U$ exist, $A$ is called **orthonormally triangularizable**. If $Q$ is an $n \times n$ orthogonal matrix, $U$ an $n \times n$ upper triangular matrix and $A = QUQ^T$, then $U = Q^T A Q$, the sequence $\mathcal{Q}$ of the columns of $Q$ in order is an orthonormal basis of $\mathbb{R}^n$ that is an upper triangular basis for $T_A$, $[T_A]_{\mathcal{Q}} = U$, and
   $$
   \begin{aligned}
   p_A &= (-1)^n (t - u_{1,1}) \\
   &\qquad \cdots (t - u_{n,n})
   \end{aligned}
   $$
   ($t - c$ and products of sequences of functions are as in the entry on characteristic polynomials of triangular matrices).
:::

## 직관

[[triangularization|삼각화]]의 (1)에 의해, 기저가 $T$의 위삼각 기저라는 것은 그 기저의 처음 $k$개가 생성하는 부분공간 $\operatorname{span}(b_1, \dots, b_k)$가 모두 $T$-불변이라는 것입니다. 위삼각인지는 이 부분공간들의 사슬만 보고 정해지고, 각 부분공간을 생성하는 벡터를 무엇으로 잡았는지는 상관없습니다. 그런데 [[gram-schmidt-process|그람–슈미트 과정]]은 일차독립인 열을 처음 $k$개의 생성을 하나도 바꾸지 않고 정규직교 열로 고칩니다. 그래서 위삼각 기저에 그람–슈미트 과정을 쓰면 부분공간의 사슬이 그대로여서 위삼각 기저인 채로 정규직교 기저가 됩니다((1)).

비유하면, 층마다 기둥을 하나씩 더 세워 올린 건물에서 기둥을 아래층의 기둥들과 수직이 되도록 바로 세우되 각 층이 차지하는 공간은 그대로 두는 것입니다. 층이 $\operatorname{span}(b_1, \dots, b_k)$이고, 바로 세운 기둥이 $u_k$입니다.

강의 "선형대수 3"은 복소수를 쓰지 않아 슈어 삼각화를 다루지 않았습니다. 출처 Treil 의 Theorem 1.1 은 복소 내적공간 위의 모든 연산자에 행렬이 위삼각인 정규직교 기저가 있다는 진술이고, 실수에서는 특성다항식에 실근이 없는 인수가 있으면 그런 기저가 없을 수 있습니다. 이 항목은 출처의 Theorem 1.2 에 해당하는 실수판으로, 특성다항식이 완전히 인수분해될 때를 다룹니다. 정규직교 기저를 고집하는 값으로, 대각선 위의 성분을 조르당 행렬처럼 $0$과 $1$로 만들 수는 없는 경우가 있습니다(아래 반례).

## 증명

:::idea
위삼각 기저를 하나 잡고 그람–슈미트 과정을 쓴다. 처음 $k$개의 생성이 그대로이므로, 위삼각을 불변 부분공간의 사슬로 말한 판정을 두 방향으로 쓰면 된다.
:::

:::hint
[[triangularization|삼각화]]의 (1)의 (i)과 (ii)는 같은 조건입니다. 기저 $\mathcal{B}$에서 (i)에서 (ii)로, 새 기저 $u$에서 (ii)에서 (i)로 가십시오.
:::

:::hint
행렬판에서는 $Q$의 열이 정규직교 기저라는 것과 $Q^{-1} = Q^T$라는 것이 [[orthogonal-matrix|직교행렬]]의 판정에 함께 들어 있습니다.
:::

:::proof
**(1).** $\mathcal{B}$는 기저이므로 [[basis-iff-independent-and-spanning|기저의 판정]]에 의해 일차독립이다. [[gram-schmidt-process|그람–슈미트 과정]]의 (2)에 의해 $u_1, \dots, u_n$은 정규직교 열이고, $0 \le k \le n$인 모든 $k$에서 $\operatorname{span}(u_1, \dots, u_k) = \operatorname{span}(b_1, \dots, b_k)$이다. 이 열의 길이는 $n = \dim V$이므로 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 $V$의 정규직교 기저이다. $\mathcal{B}$가 $T$의 위삼각 기저이므로 [[triangularization|삼각화]]의 (1)의 (i)에서 (ii)로 가는 방향에 의해 $1 \le k \le n$인 모든 $k$에서 $\operatorname{span}(b_1, \dots, b_k)$는 $T$-불변이고, 따라서 $\operatorname{span}(u_1, \dots, u_k)$도 $T$-불변이다. 삼각화의 (1)을 기저 $u_1, \dots, u_n$에 써서 (ii)에서 (i)로 가면 $u_1, \dots, u_n$은 $T$의 위삼각 기저이다.

**(2).** $T$의 위삼각 기저인 정규직교 기저가 있으면 $T$는 삼각화 가능이고, 삼각화의 (3)에 의해 $p_T$는 완전히 인수분해된다. 거꾸로 $p_T$가 완전히 인수분해되면 삼각화의 (3)에 의해 $T$의 위삼각 기저 $\mathcal{B}$가 있고, (1)에 의해 $\mathcal{B}$에 그람–슈미트 과정을 쓴 열이 $T$의 위삼각 기저인 정규직교 기저이다.

**(3).** [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_A \in L(\mathbb{R}^n, \mathbb{R}^n)$이고, [[standard-inner-product|표준내적]]에 의해 $\mathbb{R}^n$은 내적공간이며, [[dimension|유한차원과 차원]]의 (4)에 의해 $\dim \mathbb{R}^n = n \ge 1$이다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이다. 아래에서 직교행렬의 판정은 [[orthogonal-matrix|직교행렬]]의 (2)의 (가)–(마)를 가리킨다.

먼저 $A = QUQ^T$이고 $Q$가 직교행렬, $U$가 위삼각행렬이라 하자. (가)와 (나)에 의해 $Q^TQ = I_n = QQ^T$이고 (다)에 의해 $Q$는 가역이며 $Q^{-1} = Q^T$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1)과 (4)에 의해 $Q^TAQ = (Q^TQ)U(Q^TQ) = I_n U I_n = U$이다. $A = QUQ^{-1}$이므로 삼각화의 (4)에 의해 $p_A$는 완전히 인수분해되고, 그 (4)의 마지막 문장에 의해 $\mathcal{Q}$는 $T_A$의 위삼각 기저이며 $[T_A]_{\mathcal{Q}} = U$이다. (마)에 의해 $\mathcal{Q}$는 $\mathbb{R}^n$의 정규직교 기저이다. $U = [T_A]_{\mathcal{Q}}$이므로 삼각화의 (2)를 $T_A$에 쓰면 $p_{T_A} = (-1)^n (t - u_{1,1}) \cdots (t - u_{n,n})$이고, 이것이 $p_A$이다.

거꾸로 $p_A$가 완전히 인수분해된다고 하자. $p_{T_A} = p_A$이므로 (2)에 의해 $T_A$의 위삼각 기저인 $\mathbb{R}^n$의 정규직교 기저 $\mathcal{Q} = q_1, \dots, q_n$이 있다. $k$번째 열이 $q_k$인 $n \times n$ 행렬을 $Q$라 하자([[matrix|행렬]]의 (4)). (마)에서 (가)로 가면 $Q$는 직교행렬이다. [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)을 $B = Q$, $M = A$로 쓰면 $U = [T_A]_{\mathcal{Q}} = Q^{-1}AQ$이고, $\mathcal{Q}$가 $T_A$의 위삼각 기저이므로 $U$는 위삼각행렬이다. (다)에 의해 $Q^{-1} = Q^T$이므로 $U = Q^TAQ$이고, (나)와 행렬 곱의 성질의 (1), (4)에 의해 $QUQ^T = (QQ^T)A(QQ^T) = I_n A I_n = A$이다. $\blacksquare$
:::

## 예시와 반례

:::example[고윳값이 2 뿐인 2 × 2 행렬을 정규직교 기저로 삼각화한 예]
$$
\begin{aligned}
A &= \begin{pmatrix} -10 & 9 \\ -16 & 14 \end{pmatrix}, \\
u_1 &= \bigl(\tfrac{3}{5}, \tfrac{4}{5}\bigr), \quad u_2 = \bigl(-\tfrac{4}{5}, \tfrac{3}{5}\bigr)
\end{aligned}
$$
라 합시다. 표준내적으로 $\langle u_1, u_1 \rangle = \tfrac{9}{25} + \tfrac{16}{25} = 1$, $\langle u_2, u_2 \rangle = \tfrac{16}{25} + \tfrac{9}{25} = 1$, $\langle u_1, u_2 \rangle = -\tfrac{12}{25} + \tfrac{12}{25} = 0$이므로 $u_1, u_2$는 길이 $2$인 정규직교 열이고, [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 $\mathbb{R}^2$의 정규직교 기저입니다. $A(3, 4) = (-30 + 36, -48 + 56) = (6, 8)$이므로 $Au_1 = 2u_1$이고, $A(-4, 3) = (40 + 27, 64 + 42) = (67, 106)$이므로 $Au_2 = \bigl(\tfrac{67}{5}, \tfrac{106}{5}\bigr)$입니다. 정규직교 기저의 (4)에 의해 $[T_A]_u$의 $(j, k)$ 성분은 $\langle Au_k, u_j \rangle$이고
$$
\begin{aligned}
\langle Au_1, u_1 \rangle &= 2, \quad \langle Au_1, u_2 \rangle = 0, \\
\langle Au_2, u_1 \rangle &= \tfrac{201 + 424}{25} = 25, \\
\langle Au_2, u_2 \rangle &= \tfrac{-268 + 318}{25} = 2
\end{aligned}
$$
이므로 $U = [T_A]_u = \begin{pmatrix} 2 & 25 \\ 0 & 2 \end{pmatrix}$는 위삼각행렬입니다. 열이 $u_1, u_2$인 $Q = \tfrac{1}{5}\begin{pmatrix} 3 & -4 \\ 4 & 3 \end{pmatrix}$는 [[orthogonal-matrix|직교행렬]]의 (2)의 (라)에서 (가)로 가면 직교행렬이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $U = Q^{-1}AQ$이며 직교행렬의 (2)의 (다)에 의해 $Q^{-1} = Q^T$입니다. 따라서 $A = QUQ^T$이고 $A$는 정규직교 기저로 삼각화 가능입니다. [[determinant|행렬식]]의 (4)로 $p_A(x) = (-10 - x)(14 - x) - (-16) \cdot 9 = x^2 - 4x + 4$이고, 이것은 (3)이 주는 $(-1)^2 (t - 2)(t - 2)$의 값과 같습니다.
:::

:::counterexample[조르당 행렬과 닮았지만 직교 닮지는 않은 2 × 2 행렬의 예]
위 예시의 $A$는 $J_2(2)$([[jordan-block|조르당 블록과 조르당 행렬]])와 닮았습니다. $P = \begin{pmatrix} 3 & -1 \\ 4 & -1 \end{pmatrix}$, $P' = \begin{pmatrix} -1 & 1 \\ -4 & 3 \end{pmatrix}$이면 $PP' = P'P = I_2$이므로 $P^{-1} = P'$이고, $PJ_2(2) = \begin{pmatrix} 6 & 1 \\ 8 & 2 \end{pmatrix}$에 $P'$을 곱하면 $\begin{pmatrix} -6 - 4 & 6 + 3 \\ -8 - 8 & 8 + 6 \end{pmatrix} = A$이므로 $A = PJ_2(2)P^{-1}$입니다.

그러나 직교행렬 $Q$와 위삼각행렬 $U$로 $A = QUQ^T$라 쓸 때 $U$는 $J_2(2)$가 될 수 없습니다. 그런 $Q$와 $U = \begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$라 합시다. (3)에 의해 $p_A = (t - a)(t - d)$이므로 $a$, $d$는 $p_A$의 근이고, $p_A(x) = (x - 2)^2$이므로 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $a = d = 2$입니다. (3)에 의해 $U = Q^TAQ$이므로 [[change-of-orthonormal-basis|정규직교 기저의 변환]]의 (3)에 의해 $\operatorname{tr}(U^TU) = \operatorname{tr}(A^TA)$입니다([[transpose|전치행렬]], [[trace|대각합]]). $A^TA$의 대각성분은 $100 + 256 = 356$과 $81 + 196 = 277$이어서 오른쪽은 $633$이고, $U^TU$의 대각성분은 $a^2$과 $b^2 + d^2$이어서 왼쪽은 $8 + b^2$입니다. 따라서 $b^2 = 625$, 곧 $(b - 25)(b + 25) = 0$이고 (K10)에 의해 $b = 25$이거나 $b = -25$입니다. 대각선 위의 성분이 $1$일 수 없으므로 $A$는 $J_2(2)$와 직교 닮지 않았고, 정규직교 기저로는 $T_A$의 행렬을 $J_2(2)$로 만들 수 없습니다. 위 예시의 $U$는 $b = 25$인 경우입니다.
:::

## 확인 질문

:::check[A 가 대칭행렬이고 Q 가 직교행렬, U 가 위삼각행렬이며 A = QUQᵀ 이면 U 는 어떤 행렬인가?]
대각행렬입니다. (3)에 의해 $U = Q^TAQ$이고, [[change-of-orthonormal-basis|정규직교 기저의 변환]]의 (3)에 의해 $A$가 대칭이면 $U$도 대칭, 곧 $U^T = U$입니다([[self-adjoint-map|자기수반사상과 대칭행렬]]). $j > k$이면 $U$가 위삼각이므로 $u_{j,k} = 0$입니다. $j < k$이면 $U^T = U$와 [[transpose|전치행렬]]의 정의에 의해 $u_{j,k} = (U^T)_{j,k} = u_{k,j}$이고, $k > j$이므로 $u_{k,j} = 0$입니다. 따라서 $j \ne k$인 모든 성분이 $0$이고 $U$는 [[diagonalizable|대각행렬]]입니다.
:::

:::check[A 가 이미 위삼각행렬이면 A = QUQᵀ 의 Q 와 U 로 무엇을 잡을 수 있는가?]
$Q = I_n$, $U = A$입니다. [[orthogonal-matrix|직교행렬]]의 (7)에 의해 $I_n$은 직교행렬이고 $I_n^T = I_n$이므로 [[matrix-product-properties|행렬 곱의 성질]]의 (4)에 의해 $I_n A I_n^T = A$입니다. 특히 $n = 1$이면 모든 $1 \times 1$ 행렬 $(a)$는 위삼각행렬이므로 $(a) = I_1 (a) I_1^T$가 그런 꼴입니다.
:::
