---
title: 멱영사상
title_en: Nilpotent Maps
aliases: [멱영, 멱영행렬, 멱영지수, nilpotent map, nilpotent matrix, index of nilpotency]
kind: definition
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: 선형사상 N 의 어떤 자연수 거듭제곱이 영사상이면 N 을 멱영사상이라 하고, 그런 자연수 가운데 가장 작은 것을 멱영지수라 한다. 행렬도 같게 정의한다. 멱영사상의 고윳값은 있으면 0 이고, 영벡터만 있는 공간이 아니면 0 이 고윳값이며, 영사상이 아닌 멱영사상은 대각화 가능이 아니고, 불변 부분공간으로 제한해도 멱영이다. 행렬, 기저에 관한 행렬, 닮은 행렬로 옮겨도 멱영과 멱영지수가 바뀌지 않는다.
requires: [real-number-arithmetic, function, function-composition, inverse-function, mathematical-induction, invertible-matrix, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, well-ordering-principle, power-of-a-real-number, vector-space, vector-space-basic-properties, subspace, finite-sum-of-vectors, linear-map, linear-map-examples, linear-maps-form-a-vector-space, kernel-and-range, isomorphism, dimension, linear-map-determined-by-basis, matrix, matrix-vector-product, matrix-product, matrix-in-bases, change-of-basis-and-similarity, eigenvalue-and-eigenvector, eigenvalue-iff-root, diagonalizable, diagonalizable-iff-eigenbasis, invariant-subspaces-of-self-adjoint-map, power-of-linear-map, polynomial-on-eigenvectors-and-invariant-subspaces]
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 def:nilpotent, src/jc/jc3.tex:701–710; III.2 연습문제, src/jc/jc3.tex:1432–1463, 1638–1659, 1836–1839, 1854–1855, 1891–1904, 1974–1981; IV.2 Jordan Canonical Form 의 le:NilIffOnlyEigenZero 와 그 뒤의 문단, src/jc/jc4.tex:1789–1816"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. def:nilpotent(jc3.tex:701–710)는 어떤 거듭제곱이 영사상인 변환과 어떤 거듭제곱이 영행렬인 행렬을 nilpotent 라 하고, 그런 거듭제곱 가운데 가장 작은 것을 index of nilpotency 라 한다. 이 항목의 정의와 멱영지수는 이것과 같고, 지수를 자연수로 밝혔다. (3)은 III.2 연습문제(jc3.tex:1854–1855, 멱영행렬의 고윳값은 0 뿐임을 보여라)와 같은 내용이다. (5)의 (ii)는 연습문제 exer:MatNilIffMapNil(jc3.tex:1974–1981, 변환이 멱영인 것과 그 행렬이 멱영인 것이 맞는지, 그리고 '어떤 기저에서'인지 '모든 기저에서'인지를 묻는다)과 같은 물음이고, (5)의 (iii)은 연습문제(jc3.tex:1836–1839, 멱영행렬과 닮은 행렬도 멱영이고 멱영지수가 같은가)와 같은 물음이다. le:NilIffOnlyEigenZero(jc4.tex:1789–1811)는 영벡터만 있는 공간이 아닌 공간에서 '멱영인 것은 정확히 고윳값이 0 뿐일 때'라고 진술하고, 증명은 최소다항식과 케일리–해밀턴 정리를 쓴다. 이 항목의 (3)은 그 한 방향을 실수에서 거듭제곱과 고유벡터로 증명한 것이다. (6)은 III.2 연습문제(jc3.tex:1891–1904)의 (b)가 사슬의 생성으로 제한한 사상이 멱영임을 보이라는 것을 일반 불변 부분공간으로 진술한 것이다. 예시 'ℝ³ 에서 첫째 성분에 다른 두 성분의 합을 넣는 사상'의 N 의 행렬은 III.2 연습문제(jc3.tex:1432–1463)의 (c)와 연습문제(jc3.tex:1638–1659)의 (b)의 행렬처럼 계수가 1 인 3 × 3 멱영행렬이다. 출처 jc4.tex:1813–1816 은 영벡터만 있는 공간의 유일한 변환이 영사상이고 고유벡터가 없어 고윳값이 없다고 적는다. (2)는 그것과 같은 내용이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 3절 연습문제 3.5, p.85; 4장 1절 연습문제 1.6, p.104; 4장 2절 연습문제 2.12, p.115; 9장 2절 연습문제 2.1, p.258; 9장 4절 Structure of nilpotent operators 의 첫 문장, p.266"
    checked: original
    note: "출처 4장 연습문제 1.6(p.104)과 9장 연습문제 2.1(p.258)은 'A^k = 0 인 k 가 있으면' 연산자 A 를 nilpotent 라 하고 그때 σ(A) = {0}, 곧 0 이 A 의 유일한 고윳값임을 보이라고 한다. 9장 4절 첫 문장(p.266)도 같은 정의를 되풀이한다. 이 항목의 (3)은 실수에서 이 연습문제를 진술로 올린 것이다. 출처 4장 연습문제 2.12(p.115)는 A^5 = 0 인 영이 아닌 행렬과, 더 일반적으로 영이 아닌 멱영행렬이 대각화되지 않음을 보이라고 한다. (4)와 (5)의 (iv)의 마지막 문장은 이 연습문제를 진술로 올린 것이다. 출처 3장 연습문제 3.5(p.85)는 '어떤 양의 정수 k 에서 A^k = 0' 인 정사각행렬을 nilpotent 라 하고 그 행렬식이 0 임을 보이라고 한다. 확인 질문 'dim V 가 1 이상이고 N 이 멱영이면 det N 은 무엇인가?'는 이 연습문제와 같은 물음을 선형사상에 대해 물은 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사슬의 일차독립의 R(P) 귀납 통독, 멱영 판정의 두 방향과 V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이라 하자. $L(V, V)$와 [[linear-map-examples|영사상]] $o$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]]이다. $T \in L(V, V)$의 거듭제곱 $T^k$와 $n \times n$ 행렬 $A$의 거듭제곱 $A^k$, 영행렬 $O$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이고, $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이며, 대각화 가능은 [[diagonalizable|대각화 가능]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]], $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2), 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이다.

**멱영사상.** $N \in L(V, V)$가 **멱영**(nilpotent)인 것은 정확히 $N^k = o$인 자연수 $k$가 있을 때이다. 멱영인 선형사상을 **멱영사상**(nilpotent map)이라 한다. $N$이 멱영이면 자연수의 집합 $\{k \in \mathbb{N} : N^k = o\}$는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 갖고, 그 (1)에 의해 최소 원소는 하나뿐이다. 이 자연수를 $N$의 **멱영지수**(index of nilpotency)라 한다. 정의에서 지수 $k$는 자연수, 곧 $1$ 이상의 정수만 본다($N^0 = i_V$이다).

**멱영행렬.** $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. $A$가 **멱영**인 것은 정확히 $A^k = O$인 자연수 $k$가 있을 때이고, 멱영인 행렬을 **멱영행렬**(nilpotent matrix)이라 한다. 이때 $A^k = O$인 자연수 $k$ 가운데 가장 작은 것(같은 방법으로 하나로 정해진다)을 $A$의 멱영지수라 한다.

다음이 성립한다. 아래에서 $N \in L(V, V)$이다.

1. (거듭제곱) $N$이 멱영이고 멱영지수가 $m$이라 하자. 자연수 $k$에 대하여 $N^k = o$인 것은 정확히 $k \ge m$일 때이다. 특히 $m = 1$인 것은 정확히 $N = o$일 때이고, $m \ge 2$이면 $N^{m-1} \ne o$이다.
2. (영벡터만 있는 공간) $V = \{0_V\}$이면 $L(V, V)$의 원소는 $o$ 하나뿐이고, $o$는 멱영이며 그 멱영지수는 $1$이다. 이때 $o$에는 고윳값이 없다.
3. (고윳값) $N$이 멱영이라 하자.
   - (i) 실수 $\lambda$가 $N$의 고윳값이면 $\lambda = 0$이다.
   - (ii) $V \ne \{0_V\}$이면 $N$은 [[injective-surjective-bijective|단사]]가 아니고 $\operatorname{Ker} N \ne \{0_V\}$([[kernel-and-range|핵과 상]])이며, $0$은 $N$의 고윳값이다. 따라서 이때 $N$의 고윳값은 정확히 $0$ 하나이다. 또 이때 $N$은 [[isomorphism|동형사상]]이 아니다.
4. (대각화) $V$가 [[dimension|유한차원]]이고 $\dim V = n \ge 1$이라 하자. $N$이 멱영이고 대각화 가능이면 $N = o$이다. 곧 $o$가 아닌 멱영사상은 대각화 가능이 아니다.
5. (행렬) $n$이 자연수이고 $A$, $B$가 $n \times n$ 행렬이라 하자.
   - (i) $A$가 멱영인 것은 정확히 $T_A : \mathbb{R}^n \to \mathbb{R}^n$이 멱영일 때이고, 이때 두 멱영지수는 같다.
   - (ii) $V$가 유한차원이고 $\dim V = n$이며 $\mathcal{B}$가 $V$의 [[basis|기저]]이면, $N$이 멱영인 것은 정확히 $[N]_{\mathcal{B}}$가 멱영일 때이고, 이때 두 멱영지수는 같다.
   - (iii) $A$와 $B$가 닮았으면, $A$가 멱영인 것은 정확히 $B$가 멱영일 때이고, 이때 두 멱영지수는 같다.
   - (iv) $A$가 멱영이면 $A$의 고윳값은 정확히 $0$ 하나이고, $A$는 [[invertible-matrix|가역]]이 아니다. $A$가 멱영이고 $A \ne O$이면 $A$는 대각화 가능이 아니다.
6. (불변 부분공간) $N$이 멱영이고 멱영지수가 $m$이며 $E$가 $N$-불변 부분공간이면, $N|_E : E \to E$는 멱영이고 그 멱영지수는 $m$ 이하이다.
:::

:::english
Let $V$ be a vector space. $L(V, V)$ and the zero map $o$ are those of the entry on spaces of linear maps, and $i_V$ is the identity function on $V$. Powers $T^k$ of $T \in L(V, V)$, powers $A^k$ of an $n \times n$ matrix $A$, and the zero matrix $O$ are those of the entry on powers of linear maps and matrices. Eigenvalues and eigenvectors are those of their entry; $T$-invariant subspaces and the restriction $T|_E$ are those defined in the entry on eigenvectors and invariant subspaces of self-adjoint maps; diagonalizability is that of the diagonalizable entry, the matrix $[T]_{\mathcal{B}}$ with respect to a basis is that of the entry on matrices of linear maps with respect to bases, $T_A$ is that of item (2) of the entry on matrix–vector products, and similarity is that of the entry on change of basis and similar matrices.

**Nilpotent maps.** $N \in L(V, V)$ is **nilpotent** exactly when there is a natural number $k$ with $N^k = o$. A nilpotent linear map is called a **nilpotent map**. If $N$ is nilpotent, the set of natural numbers $\{k \in \mathbb{N} : N^k = o\}$ is nonempty, so by item (2) of the well-ordering principle it has a least element, which is unique by item (1). This natural number is called the **index of nilpotency** of $N$. In the definition the exponent $k$ ranges only over natural numbers, that is, integers $\ge 1$ (note $N^0 = i_V$).

**Nilpotent matrices.** Let $n$ be a natural number and $A$ an $n \times n$ matrix. $A$ is **nilpotent** exactly when there is a natural number $k$ with $A^k = O$; a nilpotent matrix is called a **nilpotent matrix**. Its index of nilpotency is the least natural number $k$ with $A^k = O$ (determined uniquely in the same way).

The following hold, where $N \in L(V, V)$.

1. (Powers) Let $N$ be nilpotent with index of nilpotency $m$. For a natural number $k$, $N^k = o$ exactly when $k \ge m$. In particular $m = 1$ exactly when $N = o$, and if $m \ge 2$ then $N^{m-1} \ne o$.
2. (The space with only the zero vector) If $V = \{0_V\}$, then $o$ is the only element of $L(V, V)$; $o$ is nilpotent with index of nilpotency $1$, and $o$ has no eigenvalues.
3. (Eigenvalues) Let $N$ be nilpotent.
   - (i) If a real number $\lambda$ is an eigenvalue of $N$, then $\lambda = 0$.
   - (ii) If $V \ne \{0_V\}$, then $N$ is not injective, $\operatorname{Ker} N \ne \{0_V\}$, and $0$ is an eigenvalue of $N$. Hence in this case the eigenvalues of $N$ are exactly the single number $0$. Moreover, in this case $N$ is not an isomorphism.
4. (Diagonalization) Let $V$ be finite-dimensional with $\dim V = n \ge 1$. If $N$ is nilpotent and diagonalizable, then $N = o$. That is, a nilpotent map other than $o$ is not diagonalizable.
5. (Matrices) Let $n$ be a natural number and $A$, $B$ be $n \times n$ matrices.
   - (i) $A$ is nilpotent exactly when $T_A : \mathbb{R}^n \to \mathbb{R}^n$ is nilpotent, and then the two indices of nilpotency are equal.
   - (ii) If $V$ is finite-dimensional with $\dim V = n$ and $\mathcal{B}$ is a basis of $V$, then $N$ is nilpotent exactly when $[N]_{\mathcal{B}}$ is nilpotent, and then the two indices of nilpotency are equal.
   - (iii) If $A$ and $B$ are similar, then $A$ is nilpotent exactly when $B$ is, and then the two indices of nilpotency are equal.
   - (iv) If $A$ is nilpotent, then the eigenvalues of $A$ are exactly the single number $0$, and $A$ is not invertible. If $A$ is nilpotent and $A \ne O$, then $A$ is not diagonalizable.
6. (Invariant subspaces) If $N$ is nilpotent with index of nilpotency $m$ and $E$ is an $N$-invariant subspace, then $N|_E : E \to E$ is nilpotent and its index of nilpotency is at most $m$.
:::

## 직관

멱영사상은 몇 번 거듭 적용하면 모든 벡터를 영벡터로 보내는 사상입니다. 높이가 서로 다른 계단 위에 공이 놓여 있고, 한 번 적용할 때마다 모든 공이 한 칸씩 내려가며, 바닥에 닿은 공은 사라진다고 생각해 보십시오. 가장 높은 공이 사라지기까지 걸리는 횟수가 멱영지수입니다(공이 하나도 없는 경우, 곧 $V = \{0_V\}$에서는 정의에 의해 멱영지수가 $1$입니다). 비유의 "몇 번 적용하면 모두 사라진다"가 정의의 "$N^k = o$인 자연수 $k$가 있다"이고, "모든 공"이 $o$가 모든 벡터에서 값이 $0_V$라는 것에 해당합니다.

고유벡터 $v$는 $N$을 적용할 때마다 $\lambda$배가 될 뿐이므로, $k$번 적용하면 $\lambda^k v$가 됩니다. 이것이 $0_V$가 되려면 $\lambda = 0$일 수밖에 없습니다((3)의 (i)). 이 항목은 이 한 방향만 진술합니다. 실수 위에서 고윳값이 $0$뿐인 사상이 멱영인지는 이 항목의 진술로 정해지지 않습니다.

대각화 가능한 사상은 기저 벡터마다 수를 곱하는 사상인데, 멱영이면 그 수가 모두 $0$이어야 하므로 영사상밖에 없습니다((4)).

## 성질의 증명

:::proof
정수의 순서는 [[well-ordering-principle|정렬 원리]] 항목의 (Z5), (L1), (L2)로 인용한다.

**(1).** $k \ge m$이라 하자. $k - m$은 $0$ 이상인 정수이고, [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (2)의 (i)에 의해 $N^k = N^{k-m} \circ N^m = N^{k-m} \circ o$이다. 모든 $v \in V$에서 $(N^{k-m} \circ o)(v) = N^{k-m}(0_V) = 0_V$이다([[function-composition|합성]], $N^{k-m} \in L(V, V)$와 [[linear-map|선형사상]]의 (T1)). 따라서 $N^k$는 모든 벡터에서 값이 $0_V$이고 $N^k = o$이다([[function|함수]]의 같음). 거꾸로 $N^k = o$이면 $k$는 집합 $\{k \in \mathbb{N} : N^k = o\}$의 원소이므로 최소 원소 $m$에 대하여 $m \le k$이다. 거듭제곱의 (1)에 의해 $N^1 = N$이므로, $N = o$이면 $1$이 그 집합의 원소이고 $m \le 1$이다. $m$은 자연수이므로 $1 \le m$이고 (L2)에 의해 $m = 1$이다. 거꾸로 $m = 1$이면 $N = N^1 = o$이다. $m \ge 2$이면 $m - 1$은 자연수이고 $m - 1 < m$이므로 (L1)에 의해 $m - 1 \ge m$이 아니고, 앞의 동치에 의해 $N^{m-1} \ne o$이다.

**(2).** 거듭제곱의 (4)의 (iv)에 의해 $V = \{0_V\}$이면 $L(V, V) = \{o\}$이다. 거듭제곱의 (1)에 의해 $o^1 = o$이므로 $o$는 멱영이고 (1)에 의해 멱영지수는 $1$이다. 고유벡터는 $0_V$가 아니어야 하는데 $V$의 원소는 $0_V$뿐이므로 고유벡터가 없고, 따라서 고윳값도 없다([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의).

**(3).** 멱영지수를 $m$이라 하자.

(i) $\lambda$가 고윳값이면 $\lambda$에 속하는 고유벡터 $v$가 있다. [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (1)에 의해 $N^m v = \lambda^m v$이고, $N^m = o$이므로 $\lambda^m v = 0_V$이다. $v \ne 0_V$이므로 [[vector-space-basic-properties|(B6)]]에 의해 $\lambda^m = 0$이다. $\lambda \ne 0$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $\lambda^m \ne 0$이므로 모순이다. 따라서 $\lambda = 0$이다.

(ii) $N$이 단사라고 하자. $0$ 이상인 정수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $N^k$가 단사임을 보인다. $N^0 = i_V$는 [[isomorphism|동형사상]]의 (4)에 의해 동형사상이므로 전단사이고 단사이다. $N^k$가 단사이면 $N^{k+1} = N^k \circ N$은 단사인 두 함수의 합성이므로 [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (1)에 의해 단사이다. 따라서 $N^m$은 단사이다. 한편 $V \ne \{0_V\}$이므로 $v \ne 0_V$인 $v \in V$가 있고, $N^m v = o(v) = 0_V = N^m 0_V$((T1))이므로 $N^m$은 단사가 아니다. 모순이므로 $N$은 단사가 아니다. 곧 $u \ne w$이고 $Nu = Nw$인 $u, w \in V$가 있다. 그러면 (T2)에 의해 $N(u - w) = Nu - Nw = 0_V$이고 (B12)에 의해 $u - w \ne 0_V$이므로 $\operatorname{Ker} N \ne \{0_V\}$이다([[kernel-and-range|핵과 상]]). 고윳값과 고유벡터의 (6)에 의해 $0$은 $N$의 고윳값이고, (i)과 합쳐 $N$의 고윳값은 정확히 $0$이다. 동형사상은 전단사이므로 단사이고, 따라서 $N$은 동형사상이 아니다.

**(4).** [[diagonalizable-iff-eigenbasis|대각화 가능과 고유벡터의 기저]]의 (2)에 의해 모든 항이 $N$의 고유벡터인 $V$의 기저 $b_1, \dots, b_n$이 있다. 각 $b_k$가 속하는 고윳값은 (3)의 (i)에 의해 $0$이므로 $Nb_k = 0 b_k = 0_V$((B3))이고, 이것은 $o(b_k)$와 같다. 기저는 $V$를 생성하므로([[basis|기저]]) [[linear-map-determined-by-basis|기저로 정해지는 선형사상]]의 (1)에 의해 $N = o$이다.

**(5).** 먼저 두 사실을 적는다. (가) [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에서 $Ox$는 모든 항이 $x_k \cdot 0 = 0$((B4))인 열의 합이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H5)에 의해 $0$이다. 따라서 $T_O = o$이고, 행렬과 벡터의 곱의 (5)에 의해 $n \times n$ 행렬 $M$에 대하여 $M = O$인 것은 정확히 $T_M = o$일 때이다. (나) $V$가 유한차원이고 $\dim V = n$이며 $\mathcal{B} = b_1, \dots, b_n$이 기저이면, $S \in L(V, V)$에 대하여 $[S]_{\mathcal{B}} = O$인 것은 정확히 $S = o$일 때이다. 실제로 $S = o$이면 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해 $k$번째 열은 $[o(b_k)]_{\mathcal{B}} = [0_V]_{\mathcal{B}} = 0$(그 항목의 (1))이므로 [[matrix|행렬]]의 (3)에 의해 $[S]_{\mathcal{B}} = O$이다. 거꾸로 $[S]_{\mathcal{B}} = O$이면 그 항목의 (3)과 (가)에 의해 모든 $v$에서 $[Sv]_{\mathcal{B}} = O[v]_{\mathcal{B}} = 0$이고, (1)에 의해 $Sv = 0_V$이므로 $S = o$이다.

(i) 거듭제곱의 (5)의 (i)에 의해 모든 자연수 $k$에서 $T_{A^k} = (T_A)^k$이므로, (가)에 의해 $A^k = O$인 것은 정확히 $(T_A)^k = o$일 때이다. 따라서 $\{k \in \mathbb{N} : A^k = O\} = \{k \in \mathbb{N} : (T_A)^k = o\}$이고, 한쪽이 공집합이 아니면 다른 쪽도 그렇고 최소 원소가 같다.

(ii) 거듭제곱의 (6)에 의해 $[N^k]_{\mathcal{B}} = ([N]_{\mathcal{B}})^k$이므로 (나)에 의해 $N^k = o$인 것은 정확히 $([N]_{\mathcal{B}})^k = O$일 때이다. 나머지는 (i)과 같다.

(iii) $A = Q^{-1}BQ$인 가역 행렬 $Q$가 있다. 거듭제곱의 (7)에 의해 $A^k = Q^{-1}B^kQ$이다. [[matrix-product|행렬의 곱]]의 (2)에 의해 $O$를 곱한 행렬의 각 성분은 모든 항이 $0$인([[real-number-arithmetic|(K9)]]) 실수의 열의 합이므로 (H5)에 의해 $0$이고, 따라서 $B^k = O$이면 $A^k = Q^{-1}OQ = O$이다. [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (4)에 의해 $B$도 $A$와 닮았으므로 같은 논증으로 $A^k = O$이면 $B^k = O$이다. 두 집합 $\{k : A^k = O\}$, $\{k : B^k = O\}$가 같으므로 결론이 나온다.

(iv) $A$의 고윳값은 $T_A$의 고윳값이다(고윳값과 고유벡터의 정의). (i)에 의해 $T_A$는 멱영이고, [[dimension|유한차원과 차원]]의 (4)와 (3)에 의해 $\dim \mathbb{R}^n = n \ge 1$이므로 $\mathbb{R}^n \ne \{0\}$이다. (3)에 의해 고윳값은 정확히 $0$이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (3)에 의해 $A$는 가역이 아니다. $A$가 대각화 가능이면 [[diagonalizable|대각화 가능]]의 (7)에 의해 $T_A$가 대각화 가능이므로 (4)에 의해 $T_A = o$이고, (가)에 의해 $A = O$이다. 따라서 $A \ne O$이면 $A$는 대각화 가능이 아니다.

**(6).** 고유벡터·불변 부분공간과 다항식의 (3)의 (ii)에 의해 $(N|_E)^m = N^m|_E$이다. $v \in E$이면 $(N|_E)^m v = N^m v = 0_V$이고, [[subspace|부분공간]]의 (P1)에 의해 $0_V$는 벡터공간 $E$의 영벡터이다. 따라서 $(N|_E)^m$은 $E$ 위의 영사상이고 $N|_E$는 멱영이다. $m$이 $\{k \in \mathbb{N} : (N|_E)^k \text{가 영사상}\}$의 원소이므로 그 최소 원소는 $m$ 이하이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℝ³ 에서 첫째 성분에 다른 두 성분의 합을 넣는 사상]
$N : \mathbb{R}^3 \to \mathbb{R}^3$을 $N(x_1, x_2, x_3) = (x_2 + x_3, 0, 0)$이라 합시다. $N$은 첫째 행이 $(0, 1, 1)$이고 나머지 행이 $0$인 $3 \times 3$ 행렬 $A$의 $T_A$이므로 선형사상입니다. $N$은 영사상이 아니고, $N^2(x) = N(x_2 + x_3, 0, 0) = (0 + 0, 0, 0) = 0$이므로 $N^2 = o$입니다. 따라서 $N$은 멱영이고 멱영지수는 $2$입니다((1)). (3)에 의해 고윳값은 $0$뿐이고, 고유공간 $\operatorname{Ker} N$은 $x_2 + x_3 = 0$인 벡터 전체입니다. $N \ne o$이므로 (4)에 의해 $N$은 대각화 가능이 아닙니다.
:::

:::example[불변 부분공간으로 제한한 멱영사상]
같은 $N$에서 $E = \{(x_1, x_2, 0) : x_1, x_2 \in \mathbb{R}\}$은 $N(x_1, x_2, 0) = (x_2, 0, 0) \in E$이므로 $N$-불변입니다. $N|_E$는 $(x_1, x_2, 0)$을 $(x_2, 0, 0)$으로 보내므로 영사상이 아니고 $(N|_E)^2$는 영사상이어서 멱영지수는 $2$입니다. 한편 $E' = \operatorname{span}(e_1)$에서는 $N|_{E'}$이 영사상이고 멱영지수가 $1$로, (6)의 "멱영지수는 $m$ 이하"에서 등호가 아닌 경우입니다.
:::

:::counterexample[거듭제곱이 영행렬이 되지 않는 대각행렬의 예]
$D = \operatorname{diag}(0, 1)$의 고윳값에는 $0$이 있지만 $D$는 멱영이 아닙니다. [[power-of-linear-map|거듭제곱]]의 (8)에 의해 모든 자연수 $k$에서 $D^k = \operatorname{diag}(0^k, 1^k) = \operatorname{diag}(0, 1) \ne O$이기 때문입니다([[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)). $0$이 고윳값이라는 것만으로 멱영이 되지는 않습니다.
:::

## 확인 질문

:::check[dim V 가 1 이상이고 N 이 멱영이면 det N 은 무엇인가?]
$0$입니다. $V \ne \{0_V\}$이므로([[dimension|유한차원과 차원]]의 (3)) (3)의 (ii)에 의해 $0$은 $N$의 고윳값이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (6)에 의해 $0$이 고윳값인 것은 정확히 $\det N = 0$일 때입니다.
:::

:::check[$N$ 이 멱영이고 c 가 0 이 아닌 실수이면 cN 도 멱영인가? 멱영지수는?]
그렇고, 멱영지수는 같습니다. 거듭제곱의 (4)의 (ii)에 의해 $(cN)^k = c^k N^k$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $c^k \ne 0$이므로 [[vector-space-basic-properties|(B4), (B6)]]을 $L(V, V)$에서 쓰면 $(cN)^k = o$인 것은 정확히 $N^k = o$일 때입니다. 두 집합 $\{k : (cN)^k = o\}$와 $\{k : N^k = o\}$가 같습니다.
:::
