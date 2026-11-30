---
title: 체 위의 기저에 관한 행렬과 닮음
title_en: Matrices of Linear Maps in Bases and Similarity over a Field
aliases: [체 위의 기저에 관한 선형사상의 행렬, 체 위의 좌표벡터, 체 위의 닮은 행렬, 체 위의 기저 변환 행렬, matrix of a linear map in bases over a field, similar matrices over a field]
kind: theorem
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: 체 F 위의 유한차원 벡터공간에서 좌표 동형사상과 좌표벡터, 두 기저에 관한 선형사상의 행렬을 정의하고, 그 열이 기저의 상의 좌표라는 것, 합성이 행렬의 곱이라는 것, 동형사상과 가역행렬, 기저 변환 공식, 닮음이 동치관계라는 것, 열이 기저인 행렬로 바꾼 행렬, 위삼각인 행렬을 주는 기저의 판정을 증명한다.
requires: [set, function, function-composition, matrix-of-a-linear-map, composition-is-associative, inverse-function, bijective-iff-inverse-is-a-function, injective-surjective-bijective, relation, equivalence-relation, recursion-theorem, group, ring, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, vector-space, matrix-in-bases, change-of-basis-and-similarity, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "2장 8절 Representation of a linear transformation in arbitrary bases. Change of coordinates formula 의 8.1–8.5절과 Definition 8.1, pp.69–73; 2장 8절 연습문제 8.1, 8.4, p.73; 4장 1절 연습문제 1.3, p.104, 1.8, p.105; 6장 1절 Upper triangular (Schur) representation of an operator 의 Theorem 1.1 뒤의 Remark 들, p.164; 9장 1절 Cayley–Hamilton Theorem 의 증명, p.255"
    checked: original
    note: "출처는 8.1절(p.69)에서 기저 B 에 관한 v 의 좌표벡터 [v]_B 를 정하고 v 를 [v]_B 로 보내는 것이 V 와 Fⁿ 사이의 동형사상이라고 적는다. 이 항목의 좌표 동형사상 C_ℬ 는 그 역방향(Fⁿ → V)이고, 선형대수 강의의 matrix-in-bases 와 같은 방향으로 두었다. 출처는 8.2절(p.69)에서 [T]_{BA} 를 [Tv]_B = [T]_{BA}[v]_A 인 행렬로 정하고 그 k 번째 열이 [Ta_k]_B 라고 적으며, 합성의 공식 (8.1) [T_2T_1]_{CA} = [T_2]_{CB}[T_1]_{BA} 는 Fⁿ 의 경우와 같이 증명된다고 적는다(p.70). 이 항목은 [T]_{𝒞ℬ} 를 [C_𝒞⁻¹ ∘ T ∘ C_ℬ] 로 정의하고 (3)으로 출처의 정의 꼴을, (4)로 (8.1)을 증명한다. 8.3절(p.70)의 기저 변환 행렬 [I]_{BA} 와 [I]_{AB} = ([I]_{BA})⁻¹, 8.3.1절(p.70)의 [I]_{SB} = B 가 이 항목의 (6)과 (8)이고, 8.5절(p.72)의 [T]_{BB} = Q⁻¹[T]_{AA}Q 와 Definition 8.1(p.72, A = Q⁻¹BQ 이면 닮았다) 뒤에 닮음이 대칭이라는 것을 보이는 문장이 (6), (7)이다. (9)의 위삼각 판정과 같은 관찰을 출처는 9장 1절(p.255)의 케일리–해밀턴 정리의 증명에서 쓴다(행렬이 위삼각이므로 E_k = span{e_1, …, e_k} 가 A-불변이다). 출처 6장 Theorem 1.1(복소 내적공간의 연산자는 어떤 정규직교 기저에서 위삼각 행렬을 갖는다) 뒤의 셋째 Remark(p.164)는 그 정리를 내적 없이 진술하면 모든 연산자가 어떤 기저에서 위삼각 꼴을 갖는다는 것이 된다고 적는다. (9)는 그런 기저를 판정하는 조건이다. 출처는 F 를 ℝ 또는 ℂ 로 둔다. 연습문제 8.1(p.73)은 기저 변환 행렬이 정사각이고 가역인지와 닮음의 정의를 묻는 참거짓 문제로 (6), (7)과 관계된다. 예시 '복소 평면에서 위삼각이 되는 기저' 는 출처 연습문제 8.4(p.73, F² 의 사상의 행렬을 표준기저와 다른 기저에서 구한다)와 같은 종류의 계산이다. 그 예시의 A 는 출처의 회전행렬 R_α 의 α = −π/2 인 경우이고, 출처 6장 Theorem 1.1 뒤의 둘째 Remark(p.164)는 α ≠ kπ 인 회전행렬이 실 위삼각행렬과 닮지 않았다고 적는다 — 예시는 같은 행렬이 ℂ² 의 기저에서는 위삼각이 된다는 것을 보인다. 예시의 b_1 = (1, i) 는 고윳값 i 의 고유벡터이고(출처 4장 연습문제 1.3(p.104)이 회전행렬의 복소 고유벡터를 구하게 한다), 첫 기저벡터가 고유벡터라 첫 열이 (i, 0) 이 되는 것은 출처 4장 연습문제 1.8(p.105, 기저의 처음 k 개가 고유벡터이면 행렬이 블록 삼각 꼴이다)의 k = 1 인 경우와 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(진술 번호의 뒤 단원 경로 대조, 단원 글의 출처 문장 표본). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $V$, $W$, $U$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상과 동형사상과 좌표 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $F^n$, $e_k$, $I_n$, 위삼각행렬은 [[matrix-over-a-ring|환 위의 행렬]], 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], $L(V, W)$, $T_A$, $[T]$, 영사상 $o$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 가역과 $A^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 아래에서 $n$, $m$, $p$는 자연수이고, $\mathcal{B} = b_1, \dots, b_n$은 길이 $n$인 $V$의 기저, $\mathcal{C} = c_1, \dots, c_m$은 길이 $m$인 $W$의 기저이다.

**좌표 동형사상과 좌표벡터.** 각 $x \in F^n$에서 값이 $\sum_{k=1}^{n} x_k b_k$인 함수 $F^n \to V$를 $C_{\mathcal{B}}$로 쓰고 $\mathcal{B}$의 **좌표 동형사상**이라 한다. $v \in V$의 $\mathcal{B}$에 관한 **좌표벡터**를 $[v]_{\mathcal{B}} = C_{\mathcal{B}}^{-1}(v) \in F^n$으로 정한다.

**기저에 관한 행렬.** $T \in L(V, W)$이면 $C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}} \in L(F^n, F^m)$의 행렬 $[C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}}] \in M_{m \times n}(F)$를 $\mathcal{B}$와 $\mathcal{C}$에 관한 $T$의 **행렬**이라 하고 $[T]_{\mathcal{C}\mathcal{B}}$로 쓴다. $W = V$이고 $\mathcal{C} = \mathcal{B}$이면 $[T]_{\mathcal{B}\mathcal{B}}$를 $[T]_{\mathcal{B}}$로 쓴다.

**닮음.** $A, B \in M_{n \times n}(F)$에 대하여 $A$가 $B$와 **닮았다**는 것은 정확히 $A = Q^{-1}BQ$인 가역 $Q \in M_{n \times n}(F)$가 있을 때이다. 괄호 없이 쓴 세 행렬의 곱은 곱의 결합법칙([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3))에 의해 하나로 정해진다.

다음이 성립한다. $T, T' \in L(V, W)$이고 $\alpha \in F$이다.

1. (좌표) $C_{\mathcal{B}}$는 동형사상이고 $C_{\mathcal{B}} e_k = b_k$이다. $[v]_{\mathcal{B}} = x$인 것은 정확히 $v = \sum_{k=1}^{n} x_k b_k$일 때이고, 곧 $[v]_{\mathcal{B}}$는 $v$의 $\mathcal{B}$에 관한 좌표이다. $[u + v]_{\mathcal{B}} = [u]_{\mathcal{B}} + [v]_{\mathcal{B}}$, $[\alpha v]_{\mathcal{B}} = \alpha[v]_{\mathcal{B}}$, $[b_k]_{\mathcal{B}} = e_k$이다.
2. (열) $[T]_{\mathcal{C}\mathcal{B}}$의 $k$번째 열은 $[Tb_k]_{\mathcal{C}}$이다. 곧 $H = [T]_{\mathcal{C}\mathcal{B}}$이면 모든 $k \in \{1, \dots, n\}$에서
   $$
   Tb_k = \sum_{j=1}^{m} h_{j,k} c_j
   $$
   이다.
3. (좌표로 본 사상) 모든 $v \in V$에서 $[Tv]_{\mathcal{C}} = [T]_{\mathcal{C}\mathcal{B}}[v]_{\mathcal{B}}$이다. 거꾸로 $M \in M_{m \times n}(F)$이고 모든 $v \in V$에서 $[Tv]_{\mathcal{C}} = M[v]_{\mathcal{B}}$이면 $M = [T]_{\mathcal{C}\mathcal{B}}$이다. 특히 $[T]_{\mathcal{C}\mathcal{B}} = [T']_{\mathcal{C}\mathcal{B}}$이면 $T = T'$이다.
4. (연산과 합성) $[T + T']_{\mathcal{C}\mathcal{B}} = [T]_{\mathcal{C}\mathcal{B}} + [T']_{\mathcal{C}\mathcal{B}}$, $[\alpha T]_{\mathcal{C}\mathcal{B}} = \alpha[T]_{\mathcal{C}\mathcal{B}}$, $[o]_{\mathcal{C}\mathcal{B}} = O$, $[i_V]_{\mathcal{B}} = I_n$이다. $\mathcal{A}$가 길이 $p$인 $U$의 기저이고 $S \in L(U, V)$이면 $[T \circ S]_{\mathcal{C}\mathcal{A}} = [T]_{\mathcal{C}\mathcal{B}}[S]_{\mathcal{B}\mathcal{A}}$이다.
5. (동형사상) $T$가 동형사상인 것은 정확히 $[T]_{\mathcal{C}\mathcal{B}}$가 가역일 때이고, 이때 $[T^{-1}]_{\mathcal{B}\mathcal{C}} = ([T]_{\mathcal{C}\mathcal{B}})^{-1}$이다.
6. (기저 바꿈) $\mathcal{A}$도 길이 $n$인 $V$의 기저라 하자. $Q = [i_V]_{\mathcal{B}\mathcal{A}}$의 $k$번째 열은 $[a_k]_{\mathcal{B}}$이고, $Q$는 가역이며 $Q^{-1} = [i_V]_{\mathcal{A}\mathcal{B}}$이다. $T \in L(V, V)$이면 $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$이다.
7. (닮음) 닮음은 $M_{n \times n}(F)$ 위의 [[equivalence-relation|동치관계]]이다. 그래서 $A$가 $B$와 닮았으면 $B$도 $A$와 닮았고, 이때 $A$와 $B$가 닮았다고 한다. $T \in L(V, V)$이면 $V$의 두 기저에 관한 $[T]_{\mathcal{A}}$와 $[T]_{\mathcal{B}}$는 닮았다.
8. ($F^n$의 기저) $V = F^n$이라 하자. $Q \in M_{n \times n}(F)$의 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$이 $F^n$의 기저이고 $\mathcal{B}$가 이 열이면, $Q$는 가역이고 $C_{\mathcal{B}} = T_Q$이며, 모든 $v \in F^n$에서 $[v]_{\mathcal{B}} = Q^{-1}v$이고, 모든 $A \in M_{n \times n}(F)$에서 $[T_A]_{\mathcal{B}} = Q^{-1}AQ$이다. $\mathcal{E}$가 표준기저 $e_1, \dots, e_n$이면 $C_{\mathcal{E}} = i_{F^n}$, $[x]_{\mathcal{E}} = x$이고, $T \in L(F^n, F^m)$의 표준기저들에 관한 행렬은 $[T]$이다.
9. (위삼각) $T \in L(V, V)$라 하자. $[T]_{\mathcal{B}}$가 위삼각행렬인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $Tb_k \in \operatorname{span}_F(b_1, \dots, b_k)$일 때이다.
10. (실수의 경우) $F = \mathbb{R}$이고 $V$, $W$가 [[vector-space|벡터공간]]이면, $C_{\mathcal{B}}$, $[v]_{\mathcal{B}}$, $[T]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$, 기저 변환 행렬 $[i_V]_{\mathcal{B}\mathcal{A}}$, 닮음은 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]과 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것과 같다.
:::

:::english
Let $F$ be a field and $V$, $W$, $U$ vector spaces over $F$. Bases and coordinates are those of the entry on bases over a field, $\dim_F$ that of the entry on dimension over a field, and linear maps, isomorphisms and coordinate isomorphisms those of the entry on linear maps over a field. $F^n$, $e_k$, $I_n$ and upper triangular matrices are those of the entry on matrices over a ring, the matrix product that of the entry on matrix products and transposes over a ring, $L(V, W)$, $T_A$, $[T]$ and the zero map $o$ those of the entry on matrices and linear maps over a field, and invertibility and $A^{-1}$ those of the entry on invertible matrices over a field. Below, $n$, $m$, $p$ are natural numbers, $\mathcal{B} = b_1, \dots, b_n$ is a basis of $V$ of length $n$, and $\mathcal{C} = c_1, \dots, c_m$ is a basis of $W$ of length $m$.

**Coordinate isomorphism and coordinate vectors.** The function $F^n \to V$ whose value at each $x \in F^n$ is $\sum_{k=1}^{n} x_k b_k$ is written $C_{\mathcal{B}}$ and called the **coordinate isomorphism** of $\mathcal{B}$. The **coordinate vector** of $v \in V$ with respect to $\mathcal{B}$ is $[v]_{\mathcal{B}} = C_{\mathcal{B}}^{-1}(v) \in F^n$.

**Matrix with respect to bases.** For $T \in L(V, W)$, the matrix $[C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}}] \in M_{m \times n}(F)$ of $C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}} \in L(F^n, F^m)$ is called the **matrix** of $T$ with respect to $\mathcal{B}$ and $\mathcal{C}$ and written $[T]_{\mathcal{C}\mathcal{B}}$. If $W = V$ and $\mathcal{C} = \mathcal{B}$, we write $[T]_{\mathcal{B}}$ for $[T]_{\mathcal{B}\mathcal{B}}$.

**Similarity.** For $A, B \in M_{n \times n}(F)$, $A$ is **similar** to $B$ exactly when $A = Q^{-1}BQ$ for some invertible $Q \in M_{n \times n}(F)$. A product of three matrices written without parentheses is well defined by associativity ((3) of the entry on matrix products and transposes over a ring).

The following hold, where $T, T' \in L(V, W)$ and $\alpha \in F$.

1. (Coordinates) $C_{\mathcal{B}}$ is an isomorphism and $C_{\mathcal{B}} e_k = b_k$. $[v]_{\mathcal{B}} = x$ exactly when $v = \sum_{k=1}^{n} x_k b_k$; thus $[v]_{\mathcal{B}}$ is the sequence of coordinates of $v$ with respect to $\mathcal{B}$. Moreover $[u + v]_{\mathcal{B}} = [u]_{\mathcal{B}} + [v]_{\mathcal{B}}$, $[\alpha v]_{\mathcal{B}} = \alpha[v]_{\mathcal{B}}$ and $[b_k]_{\mathcal{B}} = e_k$.
2. (Columns) The $k$-th column of $[T]_{\mathcal{C}\mathcal{B}}$ is $[Tb_k]_{\mathcal{C}}$. That is, if $H = [T]_{\mathcal{C}\mathcal{B}}$, then for every $k \in \{1, \dots, n\}$
   $$
   Tb_k = \sum_{j=1}^{m} h_{j,k} c_j.
   $$
3. (The map in coordinates) $[Tv]_{\mathcal{C}} = [T]_{\mathcal{C}\mathcal{B}}[v]_{\mathcal{B}}$ for every $v \in V$. Conversely, if $M \in M_{m \times n}(F)$ and $[Tv]_{\mathcal{C}} = M[v]_{\mathcal{B}}$ for every $v \in V$, then $M = [T]_{\mathcal{C}\mathcal{B}}$. In particular, $[T]_{\mathcal{C}\mathcal{B}} = [T']_{\mathcal{C}\mathcal{B}}$ implies $T = T'$.
4. (Operations and composition) $[T + T']_{\mathcal{C}\mathcal{B}} = [T]_{\mathcal{C}\mathcal{B}} + [T']_{\mathcal{C}\mathcal{B}}$, $[\alpha T]_{\mathcal{C}\mathcal{B}} = \alpha[T]_{\mathcal{C}\mathcal{B}}$, $[o]_{\mathcal{C}\mathcal{B}} = O$ and $[i_V]_{\mathcal{B}} = I_n$. If $\mathcal{A}$ is a basis of $U$ of length $p$ and $S \in L(U, V)$, then $[T \circ S]_{\mathcal{C}\mathcal{A}} = [T]_{\mathcal{C}\mathcal{B}}[S]_{\mathcal{B}\mathcal{A}}$.
5. (Isomorphisms) $T$ is an isomorphism exactly when $[T]_{\mathcal{C}\mathcal{B}}$ is invertible, and then $[T^{-1}]_{\mathcal{B}\mathcal{C}} = ([T]_{\mathcal{C}\mathcal{B}})^{-1}$.
6. (Change of basis) Let $\mathcal{A}$ also be a basis of $V$ of length $n$. The $k$-th column of $Q = [i_V]_{\mathcal{B}\mathcal{A}}$ is $[a_k]_{\mathcal{B}}$, $Q$ is invertible and $Q^{-1} = [i_V]_{\mathcal{A}\mathcal{B}}$. If $T \in L(V, V)$, then $[T]_{\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$.
7. (Similarity) Similarity is an equivalence relation on $M_{n \times n}(F)$. Hence if $A$ is similar to $B$, then $B$ is similar to $A$, and we say that $A$ and $B$ are similar. If $T \in L(V, V)$, then $[T]_{\mathcal{A}}$ and $[T]_{\mathcal{B}}$ for two bases of $V$ are similar.
8. (Bases of $F^n$) Let $V = F^n$. If the columns $\mathbf{q}_1, \dots, \mathbf{q}_n$ of $Q \in M_{n \times n}(F)$ form a basis of $F^n$ and $\mathcal{B}$ is this sequence, then $Q$ is invertible, $C_{\mathcal{B}} = T_Q$, $[v]_{\mathcal{B}} = Q^{-1}v$ for every $v \in F^n$, and $[T_A]_{\mathcal{B}} = Q^{-1}AQ$ for every $A \in M_{n \times n}(F)$. If $\mathcal{E}$ is the standard basis $e_1, \dots, e_n$, then $C_{\mathcal{E}} = i_{F^n}$, $[x]_{\mathcal{E}} = x$, and the matrix of $T \in L(F^n, F^m)$ with respect to the standard bases is $[T]$.
9. (Upper triangular) Let $T \in L(V, V)$. $[T]_{\mathcal{B}}$ is upper triangular exactly when $Tb_k \in \operatorname{span}_F(b_1, \dots, b_k)$ for every $k \in \{1, \dots, n\}$.
10. (The real case) If $F = \mathbb{R}$ and $V$, $W$ are vector spaces, then $C_{\mathcal{B}}$, $[v]_{\mathcal{B}}$, $[T]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$, the change-of-basis matrix $[i_V]_{\mathcal{B}\mathcal{A}}$ and similarity are those of the entries on matrices of linear maps in bases and on change of basis and similar matrices.
:::

## 직관

기저를 하나 정하면 벡터를 좌표의 열로, 선형사상을 행렬로 적을 수 있습니다. 좌표 동형사상 $C_{\mathcal{B}}$는 좌표를 벡터로 되돌리는 사전이고, $[T]_{\mathcal{C}\mathcal{B}}$는 "좌표를 벡터로 바꾸고, $T$를 적용하고, 결과를 다시 좌표로 바꾸는" 일을 한 행렬로 적은 것입니다. 그래서 그 $k$번째 열은 $b_k$가 가는 곳의 좌표입니다((2)).

같은 사상이라도 기저를 바꾸면 행렬이 바뀔 수 있습니다. 바뀐 행렬은 기저 변환 행렬 $Q$로 앞뒤를 감싼 $Q^{-1}[T]_{\mathcal{B}}Q$이고((6)), 이 관계를 닮음이라 부릅니다. 비유하자면 같은 건물을 두 나라 말로 적은 설계도이고, $Q$는 번역 사전입니다. 설계도의 글자는 다르지만 가리키는 건물은 같습니다.

기저를 잘 고르면 행렬이 간단해집니다. (9)는 행렬이 위삼각이 되는 것이 "$b_k$의 상이 앞의 $k$개 기저 벡터로 적힌다"는 것과 같다는 것입니다. 이 조건은 기저의 순서에 달려 있어서, 순서를 바꾸면 위삼각이 아닐 수 있습니다(아래 반례).

## 증명

:::idea
모든 주장은 $[T]_{\mathcal{C}\mathcal{B}}$가 $F^n$에서 $F^m$으로의 선형사상 $C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}}$의 행렬이라는 정의와, 행렬과 사상의 대응([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)–(5))에서 나온다.
:::

:::hint
(4)의 합성은 $C_{\mathcal{B}} \circ C_{\mathcal{B}}^{-1} = i_V$를 가운데에 끼워 넣는다.
:::

:::hint
(9)에서 위삼각이라는 것은 (2)의 합에서 $j > k$인 항의 계수가 $0$이라는 것이다. 거꾸로 갈 때는 좌표가 하나뿐이라는 것을 쓴다.
:::

:::proof
**쓰는 사실.** [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]을 "사상 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[invertible-matrix-over-a-field|체 위의 가역행렬]]을 "가역 항목", [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]을 "생성 항목"으로 줄여 부르고 그 번호로 인용한다. 함수의 합성은 [[composition-is-associative|결합법칙]]을 만족하므로 괄호를 치지 않는다. [[inverse-function|역관계와 역함수]]에 의해 전단사 $f$에 대하여 $f \circ f^{-1}$과 $f^{-1} \circ f$는 항등함수이고, 사상 항목의 (2)의 (iii)에 의해 항등함수를 합성해도 사상은 바뀌지 않는다.

**1의 증명.** $C_{\mathcal{B}}$는 선형사상 항목의 (7)의 $C$이므로 동형사상이고 $C_{\mathcal{B}} e_k = b_k$이며, $C_{\mathcal{B}}^{-1}(v)$는 $v$의 좌표이다. 따라서 $[v]_{\mathcal{B}} = x$인 것은 정확히 $C_{\mathcal{B}} x = v$일 때이다. 선형사상 항목의 (4)에 의해 $C_{\mathcal{B}}^{-1}$은 선형사상이므로 합과 스칼라배의 등식이 성립하고, $C_{\mathcal{B}} e_k = b_k$에서 $[b_k]_{\mathcal{B}} = e_k$이다.

**2의 증명.** 사상 항목의 (4)에 의해 $[T]_{\mathcal{C}\mathcal{B}}$의 $k$번째 열은 $(C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}})e_k = C_{\mathcal{C}}^{-1}(Tb_k) = [Tb_k]_{\mathcal{C}}$이다. (1)을 $W$와 $\mathcal{C}$에 쓰면 이것은 $Tb_k = \sum_{j} h_{j,k} c_j$라는 것이다.

**3의 증명.** 사상 항목의 (4)에 의해 $[T]_{\mathcal{C}\mathcal{B}}x = (C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}})x$이고, $x = [v]_{\mathcal{B}}$로 두면 $C_{\mathcal{B}} x = v$이므로 첫 등식이 나온다. 거꾸로 모든 $v$에서 $[Tv]_{\mathcal{C}} = M[v]_{\mathcal{B}}$이면, $x \in F^n$마다 $v = C_{\mathcal{B}} x$로 두어 $Mx = [T(C_{\mathcal{B}}x)]_{\mathcal{C}} = [T]_{\mathcal{C}\mathcal{B}}x$이다. 사상 항목의 (3)의 (iii)에 의해 $M = [T]_{\mathcal{C}\mathcal{B}}$이다. 마지막 문장: 두 행렬이 같으면 모든 $v$에서 $[Tv]_{\mathcal{C}} = [T'v]_{\mathcal{C}}$이고, $C_{\mathcal{C}}^{-1}$이 단사이므로 $Tv = T'v$이다.

**4의 증명.** 사상 항목의 (2)의 (i), (ii)와 $C_{\mathcal{C}}^{-1}$의 선형성에 의해 $C_{\mathcal{C}}^{-1} \circ (T + T') \circ C_{\mathcal{B}} = C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}} + C_{\mathcal{C}}^{-1} \circ T' \circ C_{\mathcal{B}}$이고 스칼라배도 같으므로, 사상 항목의 (4)에 의해 앞의 두 등식이 성립한다. $o$에 대해서는 $C_{\mathcal{C}}^{-1} \circ o \circ C_{\mathcal{B}}$가 $F^n$에서 $F^m$으로의 영사상이고 그 행렬의 열 $o(e_k) = 0$이 모두 영벡터이다. $[i_V]_{\mathcal{B}} = [C_{\mathcal{B}}^{-1} \circ C_{\mathcal{B}}] = [i_{F^n}] = I_n$이다(사상 항목의 (5)). 합성은 사상 항목의 (5)에 의해
$$
\begin{aligned}
&[T]_{\mathcal{C}\mathcal{B}}[S]_{\mathcal{B}\mathcal{A}} \\
&= [C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}} \circ C_{\mathcal{B}}^{-1} \circ S \circ C_{\mathcal{A}}] \\
&= [C_{\mathcal{C}}^{-1} \circ T \circ S \circ C_{\mathcal{A}}] = [T \circ S]_{\mathcal{C}\mathcal{A}}
\end{aligned}
$$
이다.

**5의 증명.** $T$가 동형사상이면 선형사상 항목의 (4)에 의해 $T^{-1} \in L(W, V)$이고, (4)에 의해 $[T^{-1}]_{\mathcal{B}\mathcal{C}}[T]_{\mathcal{C}\mathcal{B}} = [i_V]_{\mathcal{B}} = I_n$, $[T]_{\mathcal{C}\mathcal{B}}[T^{-1}]_{\mathcal{B}\mathcal{C}} = [i_W]_{\mathcal{C}} = I_m$이므로 $[T]_{\mathcal{C}\mathcal{B}}$는 가역이고 가역 항목의 (1)에 의해 그 역행렬은 $[T^{-1}]_{\mathcal{B}\mathcal{C}}$이다. 거꾸로 $M = [T]_{\mathcal{C}\mathcal{B}}$가 가역이면 $S = C_{\mathcal{B}} \circ T_{M^{-1}} \circ C_{\mathcal{C}}^{-1} : W \to V$로 둔다. 사상 항목의 (4)에 의해 $C_{\mathcal{C}}^{-1} \circ T \circ C_{\mathcal{B}} = T_M$이므로 $T = C_{\mathcal{C}} \circ T_M \circ C_{\mathcal{B}}^{-1}$이고, 사상 항목의 (5)에 의해
$$
\begin{aligned}
S \circ T &= C_{\mathcal{B}} \circ T_{M^{-1}M} \circ C_{\mathcal{B}}^{-1} = i_V, \\
T \circ S &= C_{\mathcal{C}} \circ T_{MM^{-1}} \circ C_{\mathcal{C}}^{-1} = i_W
\end{aligned}
$$
이다. [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 $T$는 전단사, 곧 동형사상이다.

**6의 증명.** (2)에 의해 $Q$의 $k$번째 열은 $[i_V a_k]_{\mathcal{B}} = [a_k]_{\mathcal{B}}$이다. (4)에 의해 $[i_V]_{\mathcal{A}\mathcal{B}}Q = [i_V \circ i_V]_{\mathcal{A}} = [i_V]_{\mathcal{A}} = I_n$이고 같은 방식으로 $Q[i_V]_{\mathcal{A}\mathcal{B}} = I_n$이므로, 가역 항목의 (1)에 의해 $Q$는 가역이고 $Q^{-1} = [i_V]_{\mathcal{A}\mathcal{B}}$이다. (4)를 두 번 쓰면 $[T]_{\mathcal{A}} = [i_V \circ T \circ i_V]_{\mathcal{A}\mathcal{A}} = [i_V]_{\mathcal{A}\mathcal{B}}[T]_{\mathcal{B}}[i_V]_{\mathcal{B}\mathcal{A}} = Q^{-1}[T]_{\mathcal{B}}Q$이다.

**7의 증명.** [[relation|관계]]와 [[equivalence-relation|동치관계]]의 정의에 따라 세 조건을 본다. (반사) $A = I_n^{-1} A I_n$(가역 항목의 (5)의 (i), 곱 항목의 (4)). (대칭) $A = Q^{-1}BQ$이면 곱 항목의 (3), (4)로 $QAQ^{-1} = B$이고, 가역 항목의 (5)의 (ii)에 의해 $Q^{-1}$은 가역이며 $(Q^{-1})^{-1} = Q$이므로 $B = (Q^{-1})^{-1}AQ^{-1}$이다. (추이) $A = Q^{-1}BQ$, $B = P^{-1}CP$이면 $A = Q^{-1}P^{-1}CPQ = (PQ)^{-1}C(PQ)$이다(가역 항목의 (5)의 (iii)). 마지막 문장은 (6)이다.

**8의 증명.** 가역 항목의 (2)에 의해 $Q$는 가역이다. 곱 항목의 (1)에 의해 $C_{\mathcal{B}} x = \sum_{k} x_k \mathbf{q}_k = Qx$이므로 $C_{\mathcal{B}} = T_Q$이고, 가역 항목의 (2)에 의해 $C_{\mathcal{B}}^{-1} = T_{Q^{-1}}$, 곧 $[v]_{\mathcal{B}} = Q^{-1}v$이다. 사상 항목의 (5)에 의해 $[T_A]_{\mathcal{B}} = [T_{Q^{-1}} \circ T_A \circ T_Q] = [T_{Q^{-1}AQ}] = Q^{-1}AQ$이다. 표준기저에서는 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (iv)에 의해 $C_{\mathcal{E}} x = \sum_{k} x_k e_k = x$이므로 $C_{\mathcal{E}} = i_{F^n}$이고, 행렬은 $[i \circ T \circ i] = [T]$이다.

**9의 증명.** $H = [T]_{\mathcal{B}}$라 하자. 위삼각이면 $j > k$에서 $h_{j,k} = 0$이므로 (2)의 합을 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 $j \le k$와 $j > k$로 쪼개면 뒤의 합은 모든 항이 $0b_j = 0$이라 $0$이고, $Tb_k = \sum_{j=1}^{k} h_{j,k} b_j \in \operatorname{span}_F(b_1, \dots, b_k)$이다. 거꾸로 $Tb_k = \sum_{j=1}^{k} \beta_j b_j$이면, $j \le k$에서 $\beta_j$, $j > k$에서 $0$인 길이 $n$인 열 $\gamma$로 $Tb_k = \sum_{j=1}^{n} \gamma_j b_j$이다(같은 쪼개기). (2)와 생성 항목의 (3)의 (iv)(좌표는 하나뿐)에 의해 모든 $j$에서 $h_{j,k} = \gamma_j$이고, 특히 $j > k$이면 $h_{j,k} = 0$이다.

**10의 증명.** [[basis-over-a-field|체 위의 기저와 좌표]]의 (7)과 [[dimension-over-a-field|체 위의 차원]]의 (7)에 의해 기저와 차원은 선형대수 강의의 것과 같다. 좌표 동형사상은 두 쪽에서 모두 값이 $\sum x_k b_k$(곧 $x_1 b_1 + \cdots + x_n b_n$, [[vector-space-over-a-field|체 위의 벡터공간]]의 (5))인 같은 함수이므로 좌표벡터도 같다. 사상 항목의 (6)에 의해 $[\,\cdot\,]$은 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것과 같으므로 $[T]_{\mathcal{C}\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것과 같고, 기저 변환 행렬도 같은 행렬의 이름이다. 가역 항목의 (7)과 곱 항목의 (7)에 의해 닮음의 정의 $A = Q^{-1}BQ$도 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것과 같은 조건이다.
:::

## 예시와 반례

:::example[복소 평면에서 위삼각이 되는 기저]
$A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \in M_{2 \times 2}(\mathbb{C})$이고 $T = T_A$, 곧 $T(z_1, z_2) = (z_2, -z_1)$이라 하자. $\mathbb{C}^2$의 기저 $\mathcal{B}$: $b_1 = (1, i)$, $b_2 = (0, 1)$을 잡으면 $Tb_1 = (i, -1) = i b_1$이고 $Tb_2 = (1, 0) = b_1 - i b_2$이다. (2)에 의해
$$
[T]_{\mathcal{B}} = \begin{pmatrix} i & 1 \\ 0 & -i \end{pmatrix}
$$
이고, 이것은 위삼각이다((9)). (8)로 확인하면 $Q = \begin{pmatrix} 1 & 0 \\ i & 1 \end{pmatrix}$, $Q^{-1} = \begin{pmatrix} 1 & 0 \\ -i & 1 \end{pmatrix}$이고 $AQ = \begin{pmatrix} i & 1 \\ -1 & 0 \end{pmatrix}$, $Q^{-1}(AQ) = \begin{pmatrix} i & 1 \\ -ii - 1 & -i \end{pmatrix} = \begin{pmatrix} i & 1 \\ 0 & -i \end{pmatrix}$이다.
:::

:::counterexample[기저의 순서를 바꾸면 위삼각이 아닌 행렬]
위 예시의 기저를 거꾸로 늘어놓은 $\mathcal{B}'$: $b_2, b_1$에서는 $Tb_2 = (-i)b_2 + 1 b_1$, $Tb_1 = 0 b_2 + i b_1$이므로
$$
[T]_{\mathcal{B}'} = \begin{pmatrix} -i & 0 \\ 1 & i \end{pmatrix}
$$
이고, $(2, 1)$ 성분이 $1 \ne 0$이라 위삼각이 아니다. 실제로 $\mathcal{B}'$의 첫 벡터 $b_2$의 상 $(1, 0)$은 $\operatorname{span}_{\mathbb{C}}(b_2)$에 들지 않아 (9)의 조건이 깨진다. 두 행렬은 같은 사상의 행렬이므로 (7)에 의해 닮았다.
:::

## 확인 질문

:::check[$T \in L(V, W)$이고 어떤 기저들에 관하여 $[T]_{\mathcal{C}\mathcal{B}} = O$이면 $T$는 무엇인가?]
영사상 $o$이다. (4)에 의해 $[o]_{\mathcal{C}\mathcal{B}} = O = [T]_{\mathcal{C}\mathcal{B}}$이고, (3)의 마지막 문장에 의해 $T = o$이다.
:::

:::check[$\dim_F V = 1$이고 $V$의 기저 $b_1$에 관하여 $[T]_{\mathcal{B}}$의 유일한 성분이 $c$이면 $T$는 어떤 사상인가?]
모든 $v$에서 $Tv = cv$인 사상 $c\,i_V$이다. (2)에 의해 $Tb_1 = cb_1$이고, $v = \alpha b_1$이면 $Tv = \alpha Tb_1 = \alpha c b_1 = c(\alpha b_1) = cv$이다.
:::
