---
title: 체 위의 고윳값과 대각화
title_en: Eigenvalues and Diagonalization over a Field
aliases: [체 위의 고유벡터, 체 위의 고유공간, 체 위의 대각화 가능, 복소 고유벡터, eigenvalue over a field, eigenvector over a field, diagonalizable over a field]
kind: definition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 체 F 위의 벡터공간 위의 선형사상과 정사각행렬의 고윳값, 고유벡터, 고유공간, 대각화 가능을 정의하고, 고윳값의 판정, 서로 다른 고윳값의 고유벡터의 일차독립, 대각행렬이 되는 기저와 고유벡터로 된 기저, 서로 다른 고윳값이 차원만큼 있으면 대각화 가능하다는 것, 닮음과 기저에 관한 행렬로 옮긴 고유벡터를 증명한다. 실수의 경우 선형대수 강의의 것과 같다.
requires: [set, function, finite-set, recursion-theorem, mathematical-induction, prime-number, injective-surjective-bijective, group, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, finite-preimages-lemma, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, vector-space, eigenvalue-and-eigenvector, diagonalizable, integers-modulo-n, finite-integral-domain-is-a-field, complex-number, complex-field]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 1.1절 Eigenvalues, eigenvectors, spectrum, p.100; 4장 2절 Diagonalization 의 첫머리, pp.105–106; 2.1절 Preliminaries 와 Theorem 2.1, p.106; 2.3절 The case of n distinct eigenvalues 의 Theorem 2.2, Corollary 2.3, pp.108–109; 2.4절의 Remark 2.4, p.109; 2.7.3절 과 그 각주 5, pp.113–114; 4장 1절 연습문제 1.1, p.104"
    checked: original
    note: "출처는 연산자 A : V → V 의 고윳값을 Av = λv 인 영이 아닌 v 가 있는 스칼라로, 그 v 를 고유벡터로, Ker(A − λI) 를 고유공간으로 정한다(p.100). 출처의 '스펙트럼' σ(A) 는 이 항목에서 쓰지 않는다. 출처는 4장 2절 첫머리(p.106)와 2.1절(p.106)에서 이 절의 결과가 임의의 체 위의 벡터공간에서 된다고 적고, 2.1절에서 기저에 관한 행렬이 대각행렬인 것과 기저가 고유벡터로 된 것이 같다는 것을 적은 뒤 Theorem 2.1 에서 A = SDS⁻¹ 의 판정을 진술한다. 이 항목의 (4), (5)이다. Theorem 2.2(pp.108–109)는 서로 다른 고윳값의 고유벡터가 일차독립이라는 것을 r 에 대한 귀납과 A − λ_rI 의 적용으로 증명한다. 이 항목의 (3)의 (i)은 같은 귀납을 고유공간의 원소에 대해 한 것이고 (ii)가 Theorem 2.2 이다. 출처 2.4절의 Remark 2.4(p.109)는 Theorem 2.2 가 사실 고유공간들의 계가 일차독립(v_1 + ⋯ + v_p = 0 이 자명한 해만 갖는다)이라는 것을 말한다고 적는데, 이것이 (3)의 (i)과 같은 내용이다. (6)은 Corollary 2.3(p.109)이다. Corollary 2.3(p.109)의 증명은 '고윳값마다 고유벡터를 하나씩 고른다(pick)' 고 적는다. 이 항목의 (3)의 (iv)는 그 열을 finite-preimages-lemma 의 (1)로 얻는다(유한 개의 존재를 길이에 대한 귀납으로 모은다). 반례 '$\\mathbb{Z}_2$ 위에서 대각화되지 않는 행렬' 의 행렬은 출처 2.7.3절(p.113)의 (1 1; 0 1) 과 같은 꼴이고, 대각화된다면 대각행렬이 I 여야 해서 A = I 가 된다는 논법은 출처 p.114 의 각주 5 와 같다. 확인 질문 '$\\mathbb{Z}_2$ 위에서 $P = \\begin{pmatrix} [0] & [1] \\\\ [1] & [0] \\end{pmatrix}$의 고윳값과 고유벡터는 무엇인가?' 의 답(고유벡터가 하나뿐)은 출처 연습문제 1.1 (b)(p.104, 고유벡터 하나가 있으면 고유벡터가 무한히 많은가)와 같은 물음에 관계된다. 출처의 F 는 ℝ 또는 ℂ 이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(진술 번호의 뒤 단원 경로 대조, 단원 글의 출처 문장 표본). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이며 $T \in L(V, V)$라 하자. $L(V, V)$와 그 연산, $T_A$, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $\operatorname{Ker}$, 단사, 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 대각행렬과 $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]], 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], $[T]_{\mathcal{B}}$, $[v]_{\mathcal{B}}$, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. $\lambda \in F$에 대하여 $T - \lambda i_V$는 $L(V, V)$에서의 차 $T + (-(\lambda i_V))$이다.

**고윳값과 고유벡터.** $\lambda \in F$와 $v \in V$에 대하여, $v$가 $\lambda$에 속하는 $T$의 **고유벡터**(eigenvector)인 것은 정확히 $Tv = \lambda v$이고 $v \ne 0_V$일 때이다. $\lambda$가 $T$의 **고윳값**(eigenvalue)인 것은 정확히 $\lambda$에 속하는 $T$의 고유벡터가 있을 때이다. $v$가 $T$의 **고유벡터**인 것은 정확히 어떤 $\lambda \in F$에 대하여 $v$가 $\lambda$에 속하는 고유벡터일 때이다. $\operatorname{Ker}(T - \lambda i_V)$를 $\lambda$에 대한 $T$의 **고유공간**(eigenspace)이라 한다. $n$이 자연수이고 $A \in M_{n \times n}(F)$이면 $A$의 고윳값, 고유벡터, 고유공간은 $T_A$의 것을 말한다.

**대각화 가능.** $V$가 유한차원이고 $\dim_F V = n \ge 1$일 때, $T$가 **대각화 가능**(diagonalizable)인 것은 정확히 $[T]_{\mathcal{B}}$가 대각행렬인 $V$의 기저 $\mathcal{B}$가 있을 때이다. $A \in M_{n \times n}(F)$가 대각화 가능인 것은 정확히 $A$가 어떤 대각행렬과 닮았을 때이다. 모든 항이 $T$의 고유벡터인 $V$의 기저를 **고유벡터로 된 기저**라 한다.

**서로 다른 열.** $F$의 원소의 길이 $r$인 열 $\lambda_1, \dots, \lambda_r$이 **서로 다르다**는 것은 정확히 $j \ne k$인 모든 $j, k$에서 $\lambda_j \ne \lambda_k$일 때이다.

다음이 성립한다. $\lambda$, $\mu$는 $F$의 원소이다.

1. (판정)
   - (i) 모든 $v$에서 $(T - \lambda i_V)v = Tv - \lambda v$이다. 고유공간은 $\{v \in V : Tv = \lambda v\}$이고 $V$의 부분공간이며, 그 원소는 $0_V$이거나 $\lambda$에 속하는 고유벡터이다.
   - (ii) $\lambda$가 고윳값인 것은 정확히 $\operatorname{Ker}(T - \lambda i_V) \ne \{0_V\}$일 때이고, 정확히 $T - \lambda i_V$가 단사가 아닐 때이다. $V$가 유한차원이면 이것은 $T - \lambda i_V : V \to V$가 전사가 아닌 것, 동형사상이 아닌 것과도 같다.
   - (iii) $v$가 $\lambda$에 속하는 고유벡터이면서 $\mu$에 속하는 고유벡터이면 $\lambda = \mu$이다.
   - (iv) $V = \{0_V\}$이면 $T$는 고윳값을 갖지 않는다.
2. (행렬) $A \in M_{n \times n}(F)$이면 $T_A - \lambda i_{F^n} = T_{A - \lambda I_n}$이다. $\lambda$가 $A$의 고윳값인 것은 정확히 $Ax = \lambda x$이고 $x \ne 0$인 $x \in F^n$이 있을 때이고, 정확히 $A - \lambda I_n$이 가역이 아닐 때이다.
3. (서로 다른 고윳값)
   - (i) $\lambda_1, \dots, \lambda_r$이 서로 다른 열이고 $u_1, \dots, u_r$이 모든 $k$에서 $u_k \in \operatorname{Ker}(T - \lambda_k i_V)$인 $V$의 열이며 $\sum_{k=1}^{r} u_k = 0_V$이면, 모든 $k$에서 $u_k = 0_V$이다.
   - (ii) $\lambda_1, \dots, \lambda_r$이 서로 다른 열이고 모든 $k$에서 $v_k$가 $\lambda_k$에 속하는 고유벡터이면 $v_1, \dots, v_r$은 일차독립이다.
   - (iii) $V$가 유한차원이면, 모든 항이 $T$의 고윳값인 서로 다른 열의 길이는 $\dim_F V$ 이하이다.
   - (iv) 열 $\lambda_1, \dots, \lambda_r$의 모든 항이 $T$의 고윳값이면, 모든 $k$에서 $v_k$가 $\lambda_k$에 속하는 고유벡터인 $V$의 열 $v_1, \dots, v_r$이 있다.
4. (대각행렬이 되는 기저) $V$가 유한차원이고 $\dim_F V = n \ge 1$이며 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저라 하자. $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$인 것은 정확히 모든 $k$에서 $Tb_k = \lambda_k b_k$일 때이고, 이때 $b_k$는 $\lambda_k$에 속하는 고유벡터이다. 따라서 $T$가 대각화 가능인 것은 정확히 고유벡터로 된 $V$의 기저가 있을 때이다.
5. (행렬의 대각화) $A, S \in M_{n \times n}(F)$이고 $S$가 가역이며 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이라 하자. $A = SDS^{-1}$인 것은 정확히 $S$의 모든 열 $\mathbf{s}_k$에서 $A\mathbf{s}_k = \lambda_k \mathbf{s}_k$일 때이고, 이때 $\mathbf{s}_1, \dots, \mathbf{s}_n$은 $A$의 고유벡터로 된 $F^n$의 기저이다. $A$가 대각화 가능인 것은 정확히 $A = SDS^{-1}$인 가역 $S$와 대각행렬 $D$가 있을 때이고, 정확히 $A$의 고유벡터로 된 $F^n$의 기저가 있을 때이며, 정확히 $T_A$가 대각화 가능일 때이다.
6. (서로 다른 고윳값이 차원만큼) $V$가 유한차원이고 $\dim_F V = n \ge 1$이며, 모든 항이 $T$의 고윳값인 서로 다른 길이 $n$인 열이 있으면 $T$는 대각화 가능이다. 행렬 $A \in M_{n \times n}(F)$에 대해서도 같다.
7. (닮음과 기저) $A, B \in M_{n \times n}(F)$이고 $Q$가 가역이며 $A = Q^{-1}BQ$라 하자. $v$가 $\lambda$에 속하는 $B$의 고유벡터이면 $Q^{-1}v$는 $\lambda$에 속하는 $A$의 고유벡터이고, $w$가 $\lambda$에 속하는 $A$의 고유벡터이면 $Qw$는 $\lambda$에 속하는 $B$의 고유벡터이다. 따라서 닮은 두 행렬의 고윳값은 같다. 또 $V$가 유한차원이고 $\mathcal{B}$가 그 기저이면, $v$가 $\lambda$에 속하는 $T$의 고유벡터인 것은 정확히 $[v]_{\mathcal{B}}$가 $\lambda$에 속하는 $[T]_{\mathcal{B}}$의 고유벡터일 때이고, $T$와 $[T]_{\mathcal{B}}$의 고윳값은 같다.
8. (대각행렬) $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이면 $Dx$의 $k$번째 값은 $\lambda_k x_k$이고, $e_k$는 $\lambda_k$에 속하는 $D$의 고유벡터이며, $c \in F$가 $D$의 고윳값인 것은 정확히 $c = \lambda_k$인 $k$가 있을 때이다.
9. (실수의 경우) $F = \mathbb{R}$이고 $V$가 [[vector-space|벡터공간]]이면, 고윳값, 고유벡터, 고유공간, $T - \lambda i_V$는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것과 같고, 선형사상과 행렬의 대각화 가능은 [[diagonalizable|대각화 가능]]의 것과 같다.
:::

:::english
Let $F$ be a field, $V$ a vector space over $F$ and $T \in L(V, V)$. $L(V, V)$ with its operations, $T_A$ and $i_V$ are those of the entry on matrices and linear maps over a field; $\operatorname{Ker}$, injective and isomorphism are those of the entry on linear maps over a field, linear independence that of the entry on span and independence over a field, bases those of the entry on bases over a field, $\dim_F$ that of the entry on dimension over a field, diagonal matrices and $\operatorname{diag}$ those of the entry on matrices over a ring, invertibility that of the entry on invertible matrices over a field, and $[T]_{\mathcal{B}}$, $[v]_{\mathcal{B}}$ and similarity those of the entry on matrices in bases and similarity over a field. For $\lambda \in F$, $T - \lambda i_V$ is the difference $T + (-(\lambda i_V))$ in $L(V, V)$.

**Eigenvalues and eigenvectors.** For $\lambda \in F$ and $v \in V$, $v$ is an **eigenvector** of $T$ belonging to $\lambda$ exactly when $Tv = \lambda v$ and $v \ne 0_V$. $\lambda$ is an **eigenvalue** of $T$ exactly when there is an eigenvector of $T$ belonging to $\lambda$. $v$ is an **eigenvector** of $T$ exactly when $v$ is an eigenvector belonging to some $\lambda \in F$. $\operatorname{Ker}(T - \lambda i_V)$ is called the **eigenspace** of $T$ for $\lambda$. If $n$ is a natural number and $A \in M_{n \times n}(F)$, the eigenvalues, eigenvectors and eigenspaces of $A$ are those of $T_A$.

**Diagonalizability.** When $V$ is finite-dimensional with $\dim_F V = n \ge 1$, $T$ is **diagonalizable** exactly when there is a basis $\mathcal{B}$ of $V$ for which $[T]_{\mathcal{B}}$ is diagonal. $A \in M_{n \times n}(F)$ is diagonalizable exactly when $A$ is similar to some diagonal matrix. A basis of $V$ all of whose terms are eigenvectors of $T$ is called a **basis of eigenvectors**.

**Distinct sequences.** A sequence $\lambda_1, \dots, \lambda_r$ of length $r$ of elements of $F$ is **distinct** exactly when $\lambda_j \ne \lambda_k$ for all $j \ne k$.

The following hold, where $\lambda$, $\mu$ are elements of $F$.

1. (Criteria)
   - (i) $(T - \lambda i_V)v = Tv - \lambda v$ for every $v$. The eigenspace is $\{v \in V : Tv = \lambda v\}$ and is a subspace of $V$; its elements are $0_V$ and the eigenvectors belonging to $\lambda$.
   - (ii) $\lambda$ is an eigenvalue exactly when $\operatorname{Ker}(T - \lambda i_V) \ne \{0_V\}$, and exactly when $T - \lambda i_V$ is not injective. If $V$ is finite-dimensional, this is also equivalent to $T - \lambda i_V : V \to V$ not being surjective, and to its not being an isomorphism.
   - (iii) If $v$ is an eigenvector belonging to $\lambda$ and also to $\mu$, then $\lambda = \mu$.
   - (iv) If $V = \{0_V\}$, then $T$ has no eigenvalue.
2. (Matrices) If $A \in M_{n \times n}(F)$, then $T_A - \lambda i_{F^n} = T_{A - \lambda I_n}$. $\lambda$ is an eigenvalue of $A$ exactly when $Ax = \lambda x$ for some $x \in F^n$ with $x \ne 0$, and exactly when $A - \lambda I_n$ is not invertible.
3. (Distinct eigenvalues)
   - (i) If $\lambda_1, \dots, \lambda_r$ is distinct, $u_1, \dots, u_r$ is a sequence in $V$ with $u_k \in \operatorname{Ker}(T - \lambda_k i_V)$ for every $k$, and $\sum_{k=1}^{r} u_k = 0_V$, then $u_k = 0_V$ for every $k$.
   - (ii) If $\lambda_1, \dots, \lambda_r$ is distinct and $v_k$ is an eigenvector belonging to $\lambda_k$ for every $k$, then $v_1, \dots, v_r$ is linearly independent.
   - (iii) If $V$ is finite-dimensional, a distinct sequence all of whose terms are eigenvalues of $T$ has length at most $\dim_F V$.
   - (iv) If all terms of $\lambda_1, \dots, \lambda_r$ are eigenvalues of $T$, there is a sequence $v_1, \dots, v_r$ in $V$ such that $v_k$ is an eigenvector belonging to $\lambda_k$ for every $k$.
4. (Bases giving diagonal matrices) Let $V$ be finite-dimensional with $\dim_F V = n \ge 1$ and $\mathcal{B} = b_1, \dots, b_n$ a basis of $V$. Then $[T]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ exactly when $Tb_k = \lambda_k b_k$ for every $k$, and then $b_k$ is an eigenvector belonging to $\lambda_k$. Hence $T$ is diagonalizable exactly when $V$ has a basis of eigenvectors.
5. (Diagonalizing matrices) Let $A, S \in M_{n \times n}(F)$ with $S$ invertible and $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$. Then $A = SDS^{-1}$ exactly when every column $\mathbf{s}_k$ of $S$ satisfies $A\mathbf{s}_k = \lambda_k \mathbf{s}_k$, and then $\mathbf{s}_1, \dots, \mathbf{s}_n$ is a basis of $F^n$ of eigenvectors of $A$. $A$ is diagonalizable exactly when $A = SDS^{-1}$ for some invertible $S$ and diagonal $D$, exactly when $F^n$ has a basis of eigenvectors of $A$, and exactly when $T_A$ is diagonalizable.
6. (As many distinct eigenvalues as the dimension) If $V$ is finite-dimensional with $\dim_F V = n \ge 1$ and there is a distinct sequence of length $n$ all of whose terms are eigenvalues of $T$, then $T$ is diagonalizable. The same holds for matrices $A \in M_{n \times n}(F)$.
7. (Similarity and bases) Let $A, B \in M_{n \times n}(F)$, $Q$ invertible and $A = Q^{-1}BQ$. If $v$ is an eigenvector of $B$ belonging to $\lambda$, then $Q^{-1}v$ is an eigenvector of $A$ belonging to $\lambda$, and if $w$ is an eigenvector of $A$ belonging to $\lambda$, then $Qw$ is an eigenvector of $B$ belonging to $\lambda$. Hence similar matrices have the same eigenvalues. Moreover, if $V$ is finite-dimensional and $\mathcal{B}$ is a basis of it, then $v$ is an eigenvector of $T$ belonging to $\lambda$ exactly when $[v]_{\mathcal{B}}$ is an eigenvector of $[T]_{\mathcal{B}}$ belonging to $\lambda$, and $T$ and $[T]_{\mathcal{B}}$ have the same eigenvalues.
8. (Diagonal matrices) If $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$, then the $k$-th value of $Dx$ is $\lambda_k x_k$, $e_k$ is an eigenvector of $D$ belonging to $\lambda_k$, and $c \in F$ is an eigenvalue of $D$ exactly when $c = \lambda_k$ for some $k$.
9. (The real case) If $F = \mathbb{R}$ and $V$ is a vector space, then eigenvalues, eigenvectors, eigenspaces and $T - \lambda i_V$ are those of the entry on eigenvalues and eigenvectors, and diagonalizability of linear maps and matrices is that of the entry on diagonalizability.
:::

## 직관

고유벡터는 $T$를 적용하면 자기 자신의 스칼라배($0$배일 수도 있습니다)가 되는 영이 아닌 벡터이고, 그 배율이 고윳값입니다. 체가 무엇이든 정의는 같지만, 고윳값의 후보는 그 체의 원소입니다. 예컨대 $\mathbb{Z}_2$ 위의 행렬의 고윳값은 $[0]$과 $[1]$ 가운데 있습니다.

비유하자면 $T$는 공간 전체를 늘이고 비트는 변형이고, 고유벡터는 그 변형에서 제 방향을 지키는 축입니다. 축이 공간의 차원만큼 있고 서로 일차독립이면(고유벡터로 된 기저), 그 축들을 기저로 잡았을 때 변형은 축마다 따로 늘이는 일, 곧 대각행렬이 됩니다((4)).

서로 다른 고윳값의 고유벡터는 일차독립입니다((3)의 (ii)). 그래서 차원만큼 서로 다른 고윳값이 있으면 고유벡터들이 저절로 기저가 되어 대각화 가능합니다((6)). 거꾸로 고윳값이 겹치면 대각화되지 않을 수 있습니다(아래 반례).

## 증명

:::idea
(1)–(2)는 정의를 핵과 가역으로 옮긴 것이다. (3)의 (i)은 $T - \lambda_r i_V$를 적용해 마지막 항을 지우는 귀납이고, (4)–(6)은 기저에 관한 행렬의 열을 읽는 것이다.
:::

:::hint
(3)의 (i)에서 $u_k \in \operatorname{Ker}(T - \lambda_k i_V)$이면 $(T - \lambda_{r+1} i_V)u_k = (\lambda_k - \lambda_{r+1})u_k$이고, 이것도 같은 고유공간에 든다.
:::

:::hint
(5)에서 $A = SDS^{-1}$은 $AS = SD$와 같고, 두 행렬을 열마다 비교한다.
:::

:::proof
**쓰는 사실.** [[vector-space-over-a-field|체 위의 벡터공간]]을 "벡터공간 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]을 "사상 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[invertible-matrix-over-a-field|체 위의 가역행렬]]을 "가역 항목", [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]을 "기저 행렬 항목", [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목"으로 줄여 부르고 그 번호로 인용한다. 합의 성질은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이다.

**1의 증명.** (i) 사상 항목의 (1)의 연산에 의해 $(T - \lambda i_V)v = Tv + (-(\lambda v)) = Tv - \lambda v$이다. 따라서 $(T - \lambda i_V)v = 0_V$인 것은 정확히 $Tv = \lambda v$일 때이다. 핵은 선형사상 항목의 (2)에 의해 부분공간이고, 그 원소가 $0_V$가 아니면 정의에 의해 $\lambda$에 속하는 고유벡터이다. (ii) 첫 동치는 (i)이고, 둘째는 선형사상 항목의 (2)(단사 ⇔ 핵이 $\{0_V\}$)이다. 유한차원이면 선형사상 항목의 (6)을 $W = V$에 써서 단사, 전사, 동형사상이 서로 같다. (iii) $\lambda v = Tv = \mu v$이므로 벡터공간 항목의 (1)의 (iv)에 의해 $(\lambda - \mu)v = 0_V$이고, $v \ne 0_V$이므로 같은 항목의 (1)의 (ii)에 의해 $\lambda - \mu = 0$이다. (iv) $V$의 원소는 $0_V$뿐이므로 고유벡터가 없다.

**2의 증명.** 사상 항목의 (3)의 (iii)과 (5)에 의해 $T_{A - \lambda I_n} = T_A + T_{-(\lambda I_n)} = T_A - \lambda T_{I_n} = T_A - \lambda i_{F^n}$이다($-(\lambda I_n) = (-\lambda)I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)과 환의 계산). 첫 동치는 정의이고, (1)의 (ii)와 가역 항목의 (4)((가)와 (라))에 의해 둘째 동치가 나온다.

**3의 증명.** (i) $r$에 대한 귀납이다. $r = 0$이면 결론의 $k$가 없다. $r$에서 참이라 하고 길이 $r + 1$인 열을 생각한다. $\sum_{k=1}^{r+1} u_k = 0_V$에 선형사상 $T - \lambda_{r+1} i_V$를 적용하면 선형사상 항목의 (1)과 (1)의 (i)에 의해
$$
\sum_{k=1}^{r+1} (\lambda_k - \lambda_{r+1}) u_k = 0_V
$$
이다(각 항은 $Tu_k - \lambda_{r+1}u_k = \lambda_k u_k - \lambda_{r+1} u_k$, 벡터공간 항목의 (1)의 (iv)). 마지막 항은 $0 u_{r+1} = 0_V$이므로 환의 유한 합의 (2)에 의해 처음 $r$개의 합이 $0_V$이다. $w_k = (\lambda_k - \lambda_{r+1})u_k$는 고유공간 $\operatorname{Ker}(T - \lambda_k i_V)$에 든다((1)의 (i), 부분공간). 처음 $r$개 $\lambda_1, \dots, \lambda_r$도 서로 다르므로 귀납 가정에 의해 $k \le r$에서 $w_k = 0_V$이고, $\lambda_k - \lambda_{r+1} \ne 0$이므로 벡터공간 항목의 (1)의 (ii)에 의해 $u_k = 0_V$이다. 그러면 환의 유한 합의 (2)와 (6)의 (iv)에 의해 $u_{r+1} = \sum_{k=1}^{r+1} u_k = 0_V$이다. [[mathematical-induction|수학적 귀납법]]에 의해 모든 $r$에서 참이다.

(ii) $\sum_{k} c_k v_k = 0_V$이면 $u_k = c_k v_k$는 고유공간에 들고, (i)에 의해 $c_k v_k = 0_V$이다. $v_k \ne 0_V$이므로 벡터공간 항목의 (1)의 (ii)에 의해 $c_k = 0$이다.

(iii) 그런 열의 길이를 $r$이라 하면 (iv)에 의해 고유벡터의 열이 있고, (ii)에 의해 일차독립이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $r \le \dim_F V$이다.

(iv) [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)을 $A = V$와 열린 문장 "$x$는 $\lambda_k$에 속하는 $T$의 고유벡터이다"에 쓴다. 각 $k$에서 $\lambda_k$가 고윳값이므로 그런 $x$가 있다.

**4의 증명.** $H = [T]_{\mathcal{B}}$라 하면 기저 행렬 항목의 (2)에 의해 $Tb_k = \sum_{j} h_{j,k} b_j$이다. $H = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이면 $j \ne k$에서 $h_{j,k} = 0$이므로 환의 유한 합의 (6)의 (v)와 벡터공간 항목의 (1)의 (i)에 의해 $Tb_k = \lambda_k b_k$이다. 거꾸로 모든 $k$에서 $Tb_k = \lambda_k b_k$이면 $[Tb_k]_{\mathcal{B}} = \lambda_k [b_k]_{\mathcal{B}} = \lambda_k e_k$(기저 행렬 항목의 (1))이고, 이것은 $H$의 $k$번째 열(같은 항목의 (2))이자 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$의 $k$번째 열([[matrix-over-a-ring|환 위의 행렬]]의 (4))이므로 그 항목의 (2)의 (ii)에 의해 두 행렬은 같다. 기저의 항은 $0_V$가 아니므로(생성 항목의 (3)의 (i)) $b_k$는 고유벡터이다. 마지막 문장: 대각행렬 $H$는 환 위의 행렬의 (4)에 의해 $\operatorname{diag}(h_{1,1}, \dots, h_{n,n})$이므로, $[T]_{\mathcal{B}}$가 대각인 것은 정확히 $\mathcal{B}$가 고유벡터로 된 기저일 때이다(고유벡터로 된 기저이면 $b_k$가 속하는 고윳값을 $\lambda_k$로 둔다. (1)의 (iii)에 의해 하나로 정해진다).

**5의 증명.** 곱 항목의 (3), (4)와 가역 항목의 (1)에 의해 $A = SDS^{-1}$인 것은 정확히 $AS = SD$일 때이다(오른쪽에 $S$를, 또는 $S^{-1}$을 곱한다). 곱 항목의 (1)에 의해 $AS$의 $k$번째 열은 $A\mathbf{s}_k$이고, $SD$의 $k$번째 열은 $S(\lambda_k e_k) = \lambda_k \mathbf{s}_k$이다(환 위의 행렬의 (4), 곱 항목의 (2)). 환 위의 행렬의 (2)의 (ii)에 의해 첫 문장이 나온다. 가역 항목의 (2)에 의해 $\mathbf{s}_1, \dots, \mathbf{s}_n$은 $F^n$의 기저이고, 그 항은 영벡터가 아니므로 고유벡터이다.

둘째 문장: $A$가 대각행렬 $D$와 닮았으면 $A = Q^{-1}DQ$이고 $S = Q^{-1}$로 두면 $A = SDS^{-1}$이다(가역 항목의 (5)의 (ii)). 거꾸로 $A = SDS^{-1}$이면 $Q = S^{-1}$로 $A = Q^{-1}DQ$이다. 이런 $S$, $D$가 있으면 첫 문장에 의해 고유벡터로 된 기저가 있고, 거꾸로 고유벡터로 된 기저 $s_1, \dots, s_n$이 있으면 이것을 열로 하는 $S$(환 위의 행렬의 (3))는 가역 항목의 (2)에 의해 가역이고, $s_k$가 속하는 고윳값을 $\lambda_k$로 둔 $D$에 대하여 첫 문장에 의해 $A = SDS^{-1}$이다. 마지막으로 (4)와 기저 행렬 항목의 (8)에 의해, 기저 $\mathcal{B}$를 열로 하는 $Q$에 대하여 $[T_A]_{\mathcal{B}} = Q^{-1}AQ$이므로 $T_A$가 대각화 가능인 것은 정확히 $Q^{-1}AQ$가 대각인 $Q$(열이 기저인 행렬, 곧 가역인 행렬)가 있을 때, 곧 $A$가 대각화 가능일 때이다.

**6의 증명.** (3)의 (iv)와 (ii)에 의해 길이 $n$인 일차독립인 고유벡터의 열이 있고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 이것은 $V$의 기저이다. (4)에 의해 $T$는 대각화 가능이다. 행렬은 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_F F^n = n$이므로 $T_A$에 쓰고 (5)를 쓴다.

**7의 증명.** $Bv = \lambda v$이고 $v \ne 0$이면 곱 항목의 (2), (3)에 의해 $A(Q^{-1}v) = Q^{-1}B(QQ^{-1})v = Q^{-1}(Bv) = \lambda Q^{-1}v$이다. $Q^{-1}v = 0$이면 $v = Q(Q^{-1}v) = 0$이므로 $Q^{-1}v \ne 0$이다. $w$에 대해서는 기저 행렬 항목의 (7)의 대칭($B = (Q^{-1})^{-1}AQ^{-1}$)으로 같은 논증을 한다. 사상과 기저: 기저 행렬 항목의 (3)과 (1)에 의해 $[Tv]_{\mathcal{B}} = [T]_{\mathcal{B}}[v]_{\mathcal{B}}$이고 $[\lambda v]_{\mathcal{B}} = \lambda[v]_{\mathcal{B}}$이며, $C_{\mathcal{B}}^{-1}$(값이 $[v]_{\mathcal{B}}$인 함수)는 동형사상이라 단사이므로 $Tv = \lambda v$인 것은 정확히 $[T]_{\mathcal{B}}[v]_{\mathcal{B}} = \lambda[v]_{\mathcal{B}}$일 때이고, $v \ne 0_V$인 것은 정확히 $[v]_{\mathcal{B}} \ne 0$일 때이다. $C_{\mathcal{B}}^{-1}$이 전사이므로 고윳값도 같다.

**8의 증명.** 곱 항목의 정의에 의해 $(Dx)_k = \sum_{j} d_{k,j} x_j$이고 $j \ne k$인 항은 $0$이므로 환의 유한 합의 (6)의 (v)에 의해 $\lambda_k x_k$이다. $x = e_k$이면 $De_k = \lambda_k e_k$이고 $e_k \ne 0$이다. $Dx = cx$이고 $x \ne 0$이면 $x_k \ne 0$인 $k$에서 $\lambda_k x_k = c x_k$이고, $x_k^{-1}$을 곱해 $c = \lambda_k$이다.

**9의 증명.** 사상 항목의 (6)에 의해 $L(V, V)$와 그 연산은 선형대수 강의의 것과 같으므로 $T - \lambda i_V$와 그 핵이 같다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의는 이 항목의 정의와 같은 조건이고, 행렬 $A$의 고윳값은 두 쪽에서 같은 사상 $T_A$(사상 항목의 (6))의 것이다. 기저 행렬 항목의 (10)과 환 위의 행렬의 (7)에 의해 $[T]_{\mathcal{B}}$, 대각행렬, 닮음이 같으므로 [[diagonalizable|대각화 가능]]의 정의와 이 항목의 정의는 같은 조건이다.
:::

## 예시와 반례

:::example[고윳값이 $2$와 $i$인 복소 행렬의 대각화]
$A = \begin{pmatrix} 2 & 1 \\ 0 & i \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})$라 하자. $Ae_1 = 2e_1$이므로 $2$는 고윳값이다. $s = (1, i - 2)$로 두면 $As = (2 + i - 2,\ i(i - 2)) = (i,\ -1 - 2i)$이고 $is = (i,\ ii - 2i) = (i,\ -1 - 2i)$이므로 $s$는 $i$에 속하는 고유벡터이다. $2 \ne i$이므로 (6)에 의해 $A$는 대각화 가능이고, (3)의 (iii)에 의해 다른 고윳값은 없다. (5)에 의해 $S = \begin{pmatrix} 1 & 1 \\ 0 & i - 2 \end{pmatrix}$, $D = \operatorname{diag}(2, i)$로 $A = SDS^{-1}$이다.
:::

:::counterexample[$\mathbb{Z}_2$ 위에서 대각화되지 않는 행렬]
$F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3))이고 $A = \begin{pmatrix} [1] & [1] \\ [0] & [1] \end{pmatrix}$이라 하자. $\mathbb{Z}_2$의 원소는 $[0]$, $[1]$뿐이다. $Ax = [0]x$이면 $x_2 = [0]$이고 $x_1 + x_2 = [0]$이라 $x = 0$이므로 $[0]$은 고윳값이 아니다. 따라서 $A$의 고윳값은 많아야 $[1]$ 하나이고, $A$가 대각화 가능이라면 (5)와 (8)에 의해 $D = \operatorname{diag}([1], [1]) = I_2$이며 $A = SI_2S^{-1} = I_2$여야 한다. $A \ne I_2$이므로 $A$는 대각화 가능이 아니다. 고윳값 $[1]$은 겹쳐 나올 수밖에 없고, (6)의 가정이 깨져 있다.
:::

## 확인 질문

:::check[$V = \{0_V\}$이면 $T \in L(V, V)$의 고윳값은 무엇인가?]
없다((1)의 (iv)). 고유벡터는 영벡터가 아니어야 하는데 $V$에는 영벡터밖에 없다.
:::

:::check[$\mathbb{Z}_2$ 위에서 $P = \begin{pmatrix} [0] & [1] \\ [1] & [0] \end{pmatrix}$의 고윳값과 고유벡터는 무엇인가?]
고윳값은 $[1]$뿐이고 고유벡터는 $([1], [1])$ 하나뿐이다. $Px = (x_2, x_1)$이므로 $Px = [0]x$는 $x = 0$일 때뿐이라 $[0]$은 고윳값이 아니다. $Px = x$는 $x_1 = x_2$이고, 영이 아닌 것은 $([1], [1])$뿐이다. 유한체 위에서는 고유벡터가 유한 개일 수 있다.
:::
