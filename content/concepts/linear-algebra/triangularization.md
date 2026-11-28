---
title: 삼각화
title_en: Triangularization
aliases: [위삼각 기저, 삼각화 가능, 위삼각행렬과 닮은 행렬, upper triangular basis, triangularizable]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 벡터공간 위의 선형사상 T 의 행렬이 어떤 기저에서 위삼각행렬인 것은 정확히 그 기저의 처음 k 개가 생성하는 부분공간이 모두 T-불변일 때이다. 이런 기저가 있는 것은 정확히 T 의 특성다항식이 완전히 인수분해될 때이고, 그때 특성다항식은 대각성분으로 읽힌다. 행렬로는, 정사각행렬이 위삼각행렬과 닮은 것은 정확히 특성다항식이 완전히 인수분해될 때이다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, vector-space, linear-combination-and-span, linear-independence, basis-iff-independent-and-spanning, basis, standard-basis, dimension, linear-maps-form-a-vector-space, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, matrix-product-properties, invertible-matrix, inverse-matrix-properties, matrix-in-bases, change-of-basis-and-similarity, eigenvalues-of-triangular-matrix, determinant, determinant-of-triangular-matrix, block-triangular-determinant, matrix-of-map-with-invariant-subspace, characteristic-polynomial, product-of-polynomial-functions, characteristic-polynomial-of-triangular, eigenvalue-iff-root, split-characteristic-polynomial, jordan-block, jordan-chain, jordan-normal-form]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 1절 Upper triangular (Schur) representation of an operator 의 Theorem 1.1 과 그 증명 (pp.163–164), 그 뒤의 둘째·셋째 Remark (pp.164–165), Theorem 1.2 (p.165), 연습문제 1.1 (p.165); 4장 1절 연습문제 1.8 (p.105); 9장 1절 Cayley–Hamilton Theorem 의 'A “standard” proof' (p.255); 9장 3절 Proposition 3.8 의 증명 (p.264)"
    checked: original
    note: "출처 6장의 Theorem 1.1(p.163)은 복소 내적공간 위의 연산자에 대하여 행렬이 위삼각인 정규직교 기저가 있다고 진술한다. 같은 절의 셋째 Remark(pp.164–165)는 내적이 없는 벡터공간에서 Theorem 1.1 에 해당하는 진술로 'any operator have an upper triangular form in some basis' 라고 적고, 증명은 Theorem 1.1 의 증명을 본떠 할 수 있으며 기저 하나를 정규직교 기저로 정해 내적을 주는 방법도 있다(5장 Problem 2.4)고 적는다. Theorem 1.2(p.165)는 실수 내적공간에서 고윳값이 모두 실수(중복도를 세어 n = dim X 개)인 연산자에 위삼각인 정규직교 기저가 있다고 진술하며, 이것은 (3)의 ⇐ 방향을 내적공간에서 정규직교 기저로 말한 것과 같은 내용이다(orthonormal-triangularization). 둘째 Remark(p.164)는 α 가 kπ 꼴이 아닌 회전행렬이 고윳값이 복소수여서 실수 위삼각행렬과 닮지 않는다고 적는다. 이 항목은 스칼라를 실수로 두므로 '모든 사상'이 아니라 (3)의 판정으로 진술하고, ⇐ 방향은 귀납 대신 조르당 표준형(jordan-normal-form 의 (2))에서 얻는다. 9장의 'A “standard” proof'(p.255)는 위삼각행렬 A 에 대하여 E_k = span{e₁, …, e_k} 가 A 의 불변 부분공간이라고 적고, (A − λ_k I)e_k 가 span{e₁, …, e_{k−1}} 에 든다고 적는다. 이것은 (1)의 (i)에서 (ii)로 가는 방향을 표준기저에서 쓴 것이다. (1)의 두 방향과 (iii)은 이 항목이 matrix-of-map-with-invariant-subspace 의 (1)과 (3)의 (ii)로 증명한다. 6장 연습문제 1.1(p.165)은 위삼각 표현으로 행렬식이 고윳값의 곱이고 대각합이 고윳값의 합임을 보이라고 하며, (2)의 p_T 의 식은 같은 위삼각 표현의 대각성분으로 특성다항식을 적는 것이어서 발상이 닿아 있다. 4장 연습문제 1.8(p.105)은 기저의 처음 k 개가 같은 고윳값 λ 의 고유벡터이면 행렬이 블록 삼각 꼴임을 보이라고 하고, 이것은 (2)의 마지막 문장(위삼각 기저의 첫 벡터는 고유벡터)의 반대 방향을 k 개의 벡터로 말한 것이다. 9장 Proposition 3.8 의 증명(p.264)은 일반화된 고유공간마다 블록 A_k 가 위삼각이 되도록 기저를 고른다고 적는다. '위삼각 기저'와 '삼각화 가능'이라는 이름은 출처에 나오지 않는다. 반례 '고윳값이 있어도 삼각화 가능하지 않은 3 × 3 행렬의 예'는 둘째 Remark 의 회전행렬과 같은 발상(실근이 없는 인수)이다. 확인 질문 'dim V = 1 이면 V 의 기저 가운데 T 의 위삼각 기저는 어느 것인가?'는 Theorem 1.1 의 증명 첫머리(p.163)가 'any 1 × 1 matrix is upper triangular' 라고 적는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(응용 예의 조르당 꼴과 B³ = I 재계산, 경계 N = o·D = o, 정규직교 삼각화의 이름을 출처의 용어와 구별). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 위삼각행렬과 대각성분은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 것이고, 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]], 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]]의 것이며, $T$-불변 부분공간은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. 특성다항식 $p_T$, $p_A$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]과 [[characteristic-polynomial|특성다항식]]의 것이고, $t - c$와 함수의 열의 곱은 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 것, 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이고, 조르당 기저와 그 이어 붙인 열은 [[jordan-chain|조르당 사슬]]의 것이다.

**위삼각 기저와 삼각화 가능.** $V$의 [[basis|기저]] $\mathcal{B}$가 **$T$의 위삼각 기저**(upper triangular basis for $T$)인 것은 정확히 $[T]_{\mathcal{B}}$가 위삼각행렬일 때이다. $T$가 **삼각화 가능**(triangularizable)인 것은 정확히 $T$의 위삼각 기저가 있을 때이다. $m$이 자연수이고 $A$가 $m \times m$ [[matrix|행렬]]일 때, $A$가 **삼각화 가능**인 것은 정확히 $A$가 어떤 $m \times m$ 위삼각행렬과 닮았을 때이다.

1. (기저의 앞부분과 불변 부분공간) $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저이면 다음 셋은 서로 같다.
   - (i) $\mathcal{B}$는 $T$의 위삼각 기저이다.
   - (ii) $1 \le k \le n$인 모든 정수 $k$에서 $\operatorname{span}(b_1, \dots, b_k)$는 $T$-불변이다.
   - (iii) $1 \le k \le n$인 모든 정수 $k$에서 $Tb_k \in \operatorname{span}(b_1, \dots, b_k)$이다.
2. (대각성분) $\mathcal{B}$가 $T$의 위삼각 기저이고 $U = [T]_{\mathcal{B}}$이면
   $$
   \begin{aligned}
   p_T &= (-1)^n (t - u_{1,1}) \\
   &\qquad \cdots (t - u_{n,n})
   \end{aligned}
   $$
   이고, $p_T$는 완전히 인수분해된다. 실수 $\lambda$가 $T$의 고윳값인 것은 정확히 $\lambda = u_{k,k}$인 $k \in \{1, \dots, n\}$이 있을 때이다. 또 첫 벡터 $b_1$은 $u_{1,1}$에 속하는 $T$의 [[eigenvalue-and-eigenvector|고유벡터]]이다.
3. (판정) $T$가 삼각화 가능인 것은 정확히 $p_T$가 완전히 인수분해될 때이다. 이때 $T$의 조르당 기저가 있고, $T$의 모든 조르당 기저의 이어 붙인 열은 $T$의 위삼각 기저이다.
4. (행렬) $m$이 자연수이고 $A$가 $m \times m$ 행렬이면 다음 셋은 서로 같다.
   - (i) $A$는 삼각화 가능이다.
   - (ii) $p_A$가 완전히 인수분해된다.
   - (iii) 가역 $m \times m$ 행렬 $Q$와 $m \times m$ 위삼각행렬 $U$가 있어 $A = QUQ^{-1}$이다.

   (iii)이 성립할 때 $Q$의 열을 차례로 늘어놓은 열 $\mathcal{Q}$는 $T_A$([[matrix-vector-product|행렬과 벡터의 곱]]의 (2))의 위삼각 기저이고 $[T_A]_{\mathcal{Q}} = U$이다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and $T \in L(V, V)$. Upper triangular matrices and diagonal entries are as in the entry on eigenvalues of triangular matrices, the matrix $[T]_{\mathcal{B}}$ with respect to a basis is as in its entry, and $\operatorname{span}$ is as in the entry on linear combinations and span; $T$-invariant subspaces are as in the definition in the entry on invariant subspaces of self-adjoint maps. The characteristic polynomials $p_T$, $p_A$ are as in the entries on eigenvalues and roots of the characteristic polynomial and on characteristic polynomials; $t - c$ and products of sequences of functions are as in the entry on characteristic polynomials of triangular matrices, and splitting is as in the entry on split characteristic polynomials. Similarity is as in the entry on change of basis and similar matrices, and Jordan bases and their concatenated sequences are as in the entry on Jordan chains.

**Upper triangular bases and triangularizability.** A basis $\mathcal{B}$ of $V$ is an **upper triangular basis for $T$** exactly when $[T]_{\mathcal{B}}$ is upper triangular. $T$ is **triangularizable** exactly when it has an upper triangular basis. For a natural number $m$ and an $m \times m$ matrix $A$, $A$ is **triangularizable** exactly when $A$ is similar to some $m \times m$ upper triangular matrix.

1. (Initial segments of a basis and invariant subspaces) If $\mathcal{B} = b_1, \dots, b_n$ is a basis of $V$, the following three are equivalent.
   - (i) $\mathcal{B}$ is an upper triangular basis for $T$.
   - (ii) For every integer $k$ with $1 \le k \le n$, $\operatorname{span}(b_1, \dots, b_k)$ is $T$-invariant.
   - (iii) For every integer $k$ with $1 \le k \le n$, $Tb_k \in \operatorname{span}(b_1, \dots, b_k)$.
2. (Diagonal entries) If $\mathcal{B}$ is an upper triangular basis for $T$ and $U = [T]_{\mathcal{B}}$, then
   $$
   \begin{aligned}
   p_T &= (-1)^n (t - u_{1,1}) \\
   &\qquad \cdots (t - u_{n,n}),
   \end{aligned}
   $$
   and $p_T$ splits. A real number $\lambda$ is an eigenvalue of $T$ exactly when $\lambda = u_{k,k}$ for some $k \in \{1, \dots, n\}$. Moreover, the first vector $b_1$ is an eigenvector of $T$ belonging to $u_{1,1}$.
3. (Criterion) $T$ is triangularizable exactly when $p_T$ splits. In that case $T$ has a Jordan basis, and the concatenated sequence of every Jordan basis of $T$ is an upper triangular basis for $T$.
4. (Matrices) If $m$ is a natural number and $A$ is an $m \times m$ matrix, the following three are equivalent.
   - (i) $A$ is triangularizable.
   - (ii) $p_A$ splits.
   - (iii) There are an invertible $m \times m$ matrix $Q$ and an $m \times m$ upper triangular matrix $U$ with $A = QUQ^{-1}$.

   When (iii) holds, the sequence $\mathcal{Q}$ of the columns of $Q$ in order is an upper triangular basis for $T_A$, and $[T_A]_{\mathcal{Q}} = U$.
:::

## 직관

조르당 표준형은 특성다항식이 완전히 인수분해되는 사상을 거의 대각인 꼴로 만들지만, 조르당 기저를 찾으려면 고윳값마다 사슬을 맞춰야 합니다. 위삼각행렬은 그보다 훨씬 느슨한 꼴입니다. 대각선 아래만 $0$이면 되고 대각선 위에는 어떤 수가 와도 됩니다. 그래도 특성다항식과 고윳값은 대각성분으로 바로 읽힙니다((2)).

(1)은 위삼각이라는 것을 기저의 말로 바꿉니다. 비유하면, 기저 $b_1, \dots, b_n$을 건물의 $1$층부터 $n$층까지 하나씩 놓인 벡터로 보고 $\operatorname{span}(b_1, \dots, b_k)$를 "$k$층 이하"라 할 때, $T$가 어느 벡터도 그 벡터가 놓인 층보다 위로 올려 보내지 않는다는 것입니다. 층 하나가 기저 벡터 하나에 해당하고, "위로 올려 보내지 않는다"가 (iii)의 $Tb_k \in \operatorname{span}(b_1, \dots, b_k)$입니다. 행렬로 보면 $k$번째 열 $[Tb_k]_{\mathcal{B}}$의 $k$번째보다 아래 성분이 $0$이라는 것입니다.

삼각화할 수 있으면 특성다항식이 대각성분으로 인수분해되므로, 완전히 인수분해되는 것은 필요조건입니다. 거꾸로 완전히 인수분해되면 조르당 기저가 있고 조르당 행렬은 위삼각행렬이므로 충분조건이기도 합니다((3)). 고윳값이 있어도 삼각화할 수 없는 행렬이 있습니다. 아래 반례의 특성다항식에는 실근이 없는 인수 $x^2 + 1$이 있습니다.

## 증명

:::idea
위삼각이라는 것은 모든 $g \in \{1, \dots, n - 1\}$에서 $g$, $n - g$에 대한 블록 위삼각이라는 것과 같고, 블록 위삼각은 처음 $g$개가 생성하는 부분공간이 불변이라는 것과 같다. (2)는 삼각행렬의 특성다항식이고, (3)의 ⇐ 방향은 조르당 행렬이 위삼각이라는 것이다.
:::

:::hint
$j > k$인 성분 $u_{j,k}$가 $0$이라는 것을 블록 위삼각의 말로 하려면, 블록의 경계 $g$를 $k$로 잡아 보십시오.
:::

:::hint
(3)에서 "완전히 인수분해되면 위삼각 기저가 있다"는 [[jordan-normal-form|조르당 표준형]]의 (2)가 이미 줍니다. 조르당 행렬이 위삼각이라는 것은 [[jordan-block|조르당 블록과 조르당 행렬]]의 진술에 있습니다.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7)로 인용한다. $U = [T]_{\mathcal{B}}$로 쓴다.

**(1).** (i)과 (ii)가 같다는 것을 먼저 보인다. $k = n$이면 $b_1, \dots, b_n$은 기저이므로 [[basis-iff-independent-and-spanning|기저의 판정]]에 의해 $V$를 생성하고, $\operatorname{span}(b_1, \dots, b_n) = V$는 [[invariant-subspaces-of-self-adjoint-map|불변 부분공간]]의 (1)에 의해 $T$-불변이다.

$n = 1$이면 (ii)는 $k = 1 = n$의 경우뿐이므로 참이다. $1 \times 1$ 행렬 $U$에서 $j, k \in \{1\}$이면 $j = k = 1$이고 (Z5)에 의해 $j > k$가 아니므로, $U$는 위삼각행렬이다. 따라서 (i)과 (ii)가 모두 참이다.

$n \ge 2$라 하자. $g \in \{1, \dots, n - 1\}$이면 [[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (3)의 (ii)에 의해, $\operatorname{span}(b_1, \dots, b_g)$가 $T$-불변인 것은 정확히 $U$가 $g$, $n - g$에 대한 블록 위삼각행렬([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 정의), 곧 $l \le g < j$인 모든 $(j, l)$에서 $u_{j,l} = 0$일 때이다. 위의 $k = n$의 경우와 합치면, (ii)는 "모든 $g \in \{1, \dots, n - 1\}$에서 $U$가 $g$, $n - g$에 대한 블록 위삼각행렬이다"와 같다. 이것이 (i)과 같음을 보인다.

$U$가 위삼각행렬이고 $g \in \{1, \dots, n - 1\}$이며 $l \le g < j$라 하자. (Z6)에 의해 $l < j$, 곧 $j > l$이므로 $u_{j,l} = 0$이다. 거꾸로 모든 $g$에서 블록 위삼각이고 $j, k \in \{1, \dots, n\}$, $j > k$라 하자. (Z1)에 의해 $k + 1 \le j$이고 $j \le n$이므로 (Z6)에 의해 $k + 1 \le n$이며, (Z7)에 의해 $k \le n - 1$이다. 또 $k \ge 1$이므로 $g = k$는 $\{1, \dots, n - 1\}$의 원소이고, $l = k$에서 $l \le g < j$이므로 $u_{j,k} = 0$이다. 따라서 $U$는 위삼각행렬이다.

이제 (ii)와 (iii)이 같다는 것을 보인다. 정수 $k \in \{1, \dots, n\}$을 정하자. 불변 부분공간에 맞춘 기저와 블록 꼴의 (1)을 $u_1, \dots, u_k = b_1, \dots, b_k$에 쓰면, $\operatorname{span}(b_1, \dots, b_k)$가 $T$-불변인 것은 정확히 모든 $j \in \{1, \dots, k\}$에서 $Tb_j \in \operatorname{span}(b_1, \dots, b_k)$일 때이다. (ii)를 가정하면 $j = k$로 두어 $Tb_k \in \operatorname{span}(b_1, \dots, b_k)$이다. 거꾸로 (iii)을 가정하고 $j \in \{1, \dots, k\}$라 하자. (iii)을 $j$에 쓰면 $Tb_j \in \operatorname{span}(b_1, \dots, b_j)$이다. $1 \le i \le j$인 모든 $i$에서 $i \le k$((Z6))이므로 [[linear-combination-and-span|일차결합과 생성]]의 (N2)에 의해 $b_i \in \operatorname{span}(b_1, \dots, b_k)$이고, (N1)에 의해 $\operatorname{span}(b_1, \dots, b_k)$는 부분공간이므로 (N3)에 의해 $\operatorname{span}(b_1, \dots, b_j) \subseteq \operatorname{span}(b_1, \dots, b_k)$이다. 따라서 $Tb_j \in \operatorname{span}(b_1, \dots, b_k)$이고, 앞의 판정에 의해 $\operatorname{span}(b_1, \dots, b_k)$는 $T$-불변이다.

**(2).** [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)의 정의에 의해 $p_T = p_U$이다. $U$는 위삼각행렬이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 정의에 의해 삼각행렬이고, [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_U = (-1)^n (t - u_{1,1}) \cdots (t - u_{n,n})$이다. [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (4)에 의해 $U$는 완전히 인수분해되고, 그 (5)의 둘째 문장에 의해 $T$도 완전히 인수분해된다. 실수 $\lambda$에 대하여, 삼각행렬의 특성다항식의 (3)에 의해 $\lambda$가 $U$의 고윳값인 것은 정확히 $\lambda = u_{k,k}$인 $k$가 있을 때이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (6)에 의해 $\lambda$가 $T$의 고윳값인 것은 정확히 $\lambda$가 $U = [T]_{\mathcal{B}}$의 고윳값일 때이다. 마지막으로 (1)의 (iii)을 $k = 1$에 쓰면 $Tb_1 \in \operatorname{span}(b_1)$이므로 [[linear-combination-and-span|일차결합과 생성]]의 (N4)에 의해 $Tb_1 = \alpha b_1$인 실수 $\alpha$가 있다. [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)와 (1)에 의해 $U$의 첫째 열은 $[Tb_1]_{\mathcal{B}} = [\alpha b_1]_{\mathcal{B}} = \alpha e_1$([[standard-basis|표준기저]])이고, 그 첫째 값이 $u_{1,1}$이므로 $\alpha = u_{1,1}$이다. 기저는 일차독립이므로([[basis-iff-independent-and-spanning|기저의 판정]]) [[linear-independence|일차독립]]의 (I1)에 의해 $b_1 \ne 0_V$이다. 따라서 $b_1$은 $u_{1,1}$에 속하는 $T$의 고유벡터이다.

**(3).** $T$의 위삼각 기저가 있으면 (2)에 의해 $p_T$는 완전히 인수분해된다. 거꾸로 $p_T$가 완전히 인수분해된다고 하자. [[jordan-normal-form|조르당 표준형]]의 (2)에 의해 $T$의 조르당 기저가 있다. $(\lambda, p, b)$가 $T$의 아무 조르당 기저이고 $c$가 그 이어 붙인 열이라 하자. [[jordan-chain|조르당 사슬]]의 (6)의 (iii)에 의해 사슬의 개수 $R$은 $1$ 이상이고, (6)의 (i)에 의해 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 조르당 행렬이다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (i)에 의해 이 행렬은 위삼각행렬이므로 $c$는 $T$의 위삼각 기저이다. 특히 $T$는 삼각화 가능이다.

**(4).** (i)과 (iii)이 같다는 것. 닮음의 정의에 의해 (i)은 $A = P^{-1}UP$인 가역 $m \times m$ 행렬 $P$와 위삼각행렬 $U$가 있다는 것이다. 이때 [[inverse-matrix-properties|역행렬의 성질]]의 (2)에 의해 $Q = P^{-1}$은 가역이고 $Q^{-1} = P$이므로 $A = QUQ^{-1}$이다. 거꾸로 $A = QUQ^{-1}$이면 같은 (2)에 의해 $P = Q^{-1}$은 가역이고 $P^{-1} = Q$이므로 $A = P^{-1}UP$이다.

(iii)에서 (ii). $A$는 위삼각행렬 $U$와 닮았다. $U$는 삼각행렬이므로 완전히 인수분해되는 특성다항식의 (4)에 의해 완전히 인수분해되고, 그 (5)의 첫 문장에 의해 $A$도 완전히 인수분해된다.

(ii)에서 (iii). 조르당 표준형의 (4)에 의해 가역 $m \times m$ 행렬 $Q$와 $m \times m$ 조르당 행렬 $M$이 있어 $A = QMQ^{-1}$이고, 조르당 블록과 조르당 행렬의 (2)의 (i)에 의해 $M$은 위삼각행렬이다.

마지막 문장. $Q$가 가역이므로 [[invertible-matrix|가역행렬]]의 (3)에 의해 그 열의 열 $\mathcal{Q}$는 $\mathbb{R}^m$의 기저이다. 기저 변환과 닮은 행렬의 (7)을 $B = Q$, $M = A$로 쓰면 $[T_A]_{\mathcal{Q}} = Q^{-1}AQ$이다. $A = QUQ^{-1}$이므로 [[matrix-product-properties|행렬 곱의 성질]]의 (1)과 역행렬의 정의($Q^{-1}Q = I_m$), 그 (4)에 의해 $Q^{-1}AQ = (Q^{-1}Q)U(Q^{-1}Q) = I_m U I_m = U$이다. 따라서 $[T_A]_{\mathcal{Q}} = U$는 위삼각행렬이고 $\mathcal{Q}$는 $T_A$의 위삼각 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[같은 행렬의 두 가지 위삼각 꼴]
$$
A = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}
$$
이면 $A(1, 1) = (2, 2) = 2(1, 1)$이므로 $(1, 1)$은 고윳값 $2$에 속하는 고유벡터입니다. $\mathbb{R}^2$의 두 기저 $\mathcal{B} = (1, 1), (1, 0)$과 $\mathcal{B}' = (1, 1), (0, 1)$을 봅시다(열이 이 두 벡터인 $2 \times 2$ 행렬은 각각 $\begin{pmatrix} 0 & 1 \\ 1 & -1 \end{pmatrix}$, $\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$을 역행렬로 가지므로 [[invertible-matrix|가역행렬]]의 (3)에 의해 둘 다 기저입니다). 두 기저 모두 첫 벡터가 $(1, 1)$이므로 $T_Ab_1 \in \operatorname{span}(b_1)$이고, 둘째 벡터에서는 $\operatorname{span}(b_1, b_2) = \mathbb{R}^2$이므로 (1)의 (iii)이 성립합니다. 좌표를 구하면
$$
\begin{aligned}
A(1, 0) &= (1, -1) \\
&= -1\cdot(1, 1) + 2\cdot(1, 0), \\
A(0, 1) &= (1, 3) \\
&= 1\cdot(1, 1) + 2\cdot(0, 1)
\end{aligned}
$$
이므로 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (1), (2)에 의해
$$
\begin{aligned}
[T_A]_{\mathcal{B}} &= \begin{pmatrix} 2 & -1 \\ 0 & 2 \end{pmatrix}, \\
[T_A]_{\mathcal{B}'} &= \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}
\end{aligned}
$$
입니다. 둘 다 위삼각이고 대각성분은 같지만 대각선 위의 성분은 다릅니다. 두 번째 것은 $J_2(2)$이고, 실제로 $A(0, 1) - 2(0, 1) = (1, 1)$이어서 $(1, 1), (0, 1)$은 $2$에 속하는 $T_A$의 [[jordan-chain|조르당 사슬]]입니다. (2)와 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_A = (-1)^2 (t - 2)(t - 2)$, 곧 모든 실수 $x$에서 $p_A(x) = (x - 2)^2$입니다.
:::

:::counterexample[고윳값이 있어도 삼각화 가능하지 않은 3 × 3 행렬의 예]
$$
A = \begin{pmatrix} 2 & 1 & 1 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이면 $Ae_1 = 2e_1$이므로 $2$는 $A$의 고윳값입니다. [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에 $A - xI_3$의 첫째 열 $(2 - x, 0, 0)$을 넣으면 $p_A(x) = (2 - x)\bigl((-x)(-x) - 1 \cdot (-1)\bigr) = (2 - x)(x^2 + 1)$입니다. 모든 실수 $x$에서 $0 \le xx$이고 $0 < 1$이므로 $x^2 + 1 > 0$입니다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)). 따라서 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $p_A(x) = 0$인 실수는 $x = 2$뿐이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $A$의 고윳값은 $2$뿐입니다.

$p_A$가 완전히 인수분해된다고 해 봅시다. 완전 인수분해 $r$, $\mu$, $m$의 모든 $\mu_j$는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 고윳값이므로 $2$이고, $\mu$는 서로 다른 실수의 열이므로 $r = 1$이며, 그 (2)의 (i)에 의해 $m_1 = 3$이어서 $p_A = -(t - 2)^3$입니다. 그런데 $x = 0$에서 그 값은 [[product-of-polynomial-functions|다항함수의 곱]]의 정의에 의해 $-(0 - 2)^3 = 8$이고 $p_A(0) = 2 \cdot 1 = 2$이므로 모순입니다. 따라서 $p_A$는 완전히 인수분해되지 않고, (4)에 의해 $A$는 어떤 $3 \times 3$ 위삼각행렬과도 닮지 않습니다. (3)과 고윳값과 특성다항식의 근의 (7)에 의해 $T_A$에도 위삼각 기저가 없습니다. 고윳값 $2$의 고유벡터 $e_1$로 시작하는 기저도 예외가 아닙니다.
:::

## 확인 질문

:::check[dim V = 1 이면 V 의 기저 가운데 T 의 위삼각 기저는 어느 것인가?]
모든 기저입니다. $\dim V = 1$이면 $V$의 기저는 모두 길이가 $1$이고([[dimension|유한차원과 차원]]의 (2)), $[T]_{\mathcal{B}}$는 $1 \times 1$ 행렬입니다. $1 \times 1$ 행렬에는 $j > k$인 자리가 없으므로 위삼각행렬입니다. (1)의 (iii)으로 보아도 $\operatorname{span}(b_1) = V$이므로 $Tb_1 \in \operatorname{span}(b_1)$입니다.
:::

:::check[T 의 위삼각 기저의 마지막 벡터도 늘 T 의 고유벡터인가?]
그렇지 않을 수 있습니다. $J_2(0) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$([[jordan-block|조르당 블록과 조르당 행렬]])과 표준기저 $\mathcal{E} = e_1, e_2$에서 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)와 (7)에 의해 $[T_{J_2(0)}]_{\mathcal{E}}$의 $k$번째 열은 $J_2(0)e_k$, 곧 $J_2(0)$의 $k$번째 열([[matrix-vector-product|행렬과 벡터의 곱]]의 (3))이므로 $[T_{J_2(0)}]_{\mathcal{E}} = J_2(0)$은 위삼각이고 $\mathcal{E}$는 위삼각 기저입니다. 그러나 $J_2(0)e_2 = e_1$은 $e_2$의 실수배가 아니므로($\alpha e_2$의 첫째 값은 $0$이고 $e_1$의 첫째 값은 $1$입니다) $e_2$는 고유벡터가 아닙니다. (2)가 말하는 것은 첫 벡터뿐입니다.
:::
