---
title: 체 위의 행렬식의 유일성, 곱, 가역성
title_en: Determinant over a Field — Uniqueness, Products, Invertibility
aliases: [체 위의 행렬식, 곱의 행렬식 (체), 행렬식과 가역성 (체), 선형사상의 행렬식 (체), determinant over a field]
kind: theorem
field: linear-algebra
msc: ["15A15"]
level: undergrad
summary: 체 F 위에서 각 행에 대해 선형이고 같은 두 행에서 0 인 함수는 행렬식에 단위행렬에서의 값을 곱한 것뿐이라는 것을 행 소거 없이 크기에 대한 귀납으로 증명하고, 그것으로 곱의 행렬식, 가역성과 행렬식이 0 이 아님의 동치, 닮은 행렬의 행렬식, 선형사상의 행렬식을 얻는다.
requires: [set, function, finite-set, mathematical-induction, ring, ring-basic-properties, field, ring-examples, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, vector-space, matrix-in-bases, determinant-and-trace-of-linear-map, complex-number, complex-field]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 3절 Constructing the determinant, 3.2 의 Proposition 3.1 의 4 와 증명, pp.79–80; 3.4 Computing the determinant 의 Proposition 3.3, p.82; 3.5 Determinants of a transpose and of a product 의 Theorem 3.5, p.82, Lemma 3.6, Corollary 3.7, Lemma 3.8, p.83, Theorem 3.5 의 증명, p.84; 3.6 Summary of properties of determinant 의 6–8, 11, pp.84–85; 3절 연습문제 3.6, p.85; 5.2절 Some applications of the cofactor formula for the inverse 의 Example (Matrix with integer inverse), p.94; 4절 Formal definition. Existence and uniqueness of the determinant, pp.86–89; 7절 연습문제 7.1 h)–j), 7.3, p.97; 4장 1절 Main definitions 의 1.3, p.101"
    checked: original
    note: "출처는 행렬식이 하나뿐이라는 것을 치환에 대한 합 (4.2)를 끌어내어 보이고(4절, pp.86–89), det A ≠ 0 과 가역의 동치(Proposition 3.3, p.82)와 곱의 공식(Theorem 3.5, p.82, 증명 p.84)은 열 소거와 기본행렬(Lemma 3.6, 3.8, p.83)로 증명한다. 이 항목은 치환도 행 소거도 쓰지 않는다. (2)의 유일성은 크기에 대한 귀납으로 증명한다: 첫째 열이 영열이면 (1)로 0 이고, 아니면 맞바꿈과 첫째 행의 배를 더하기와 첫째 행의 상수배로 첫째 열을 e_1 로 만든 뒤, 나머지 (n − 1) × (n − 1) 블록 위의 함수에 귀납 가정을 쓴다. 이 길은 이 항목의 것이다. (1)은 출처 Proposition 3.1 의 4(p.79, 열이 일차종속이면 det A = 0)를 행에 대해, 조건 (i)(ii)만 만족하는 함수에 대해 진술한 것이고 증명의 생각(한 행을 일차결합으로 바꾸고 선형성과 같은 두 행을 쓰는 것)은 출처의 증명(한 열이 다른 열들의 일차결합이면 선형성과 같은 두 열로 0, 일반 경우는 맞바꿈으로 그 경우로)과 같다. (3)의 증명(B 를 고정하고 A 에서의 값이 det(AB) 인 함수에 (2)를 쓰기)은 출처의 증명(B 가 기본행렬의 곱인지로 나누기)과 다르다. (4)의 '가역이 아니면 det A = 0'을 이 항목은 (1)과 전치의 가역성으로 보이고, 출처는 Proposition 3.1 의 4 로 보인다(p.79). (5)는 출처 4장 1.3(p.101)의 '닮은 행렬의 행렬식은 같다'는 계산과 같은 계산이고, 3절 연습문제 3.6(p.85)이 같은 사실을 증명하게 한다. (6)의 기저에 무관함은 출처가 같은 곳(p.101)에서 특성다항식에 대해 쓴 논증(다른 기저에 관한 행렬은 닮았다)을 행렬식에 쓴 것이다. 7절 연습문제 7.1 h)–j)(p.97)는 (3)과 (4)에 관한 참거짓 문제이고, 7.3(p.97)은 성분이 정수인 A 와 A⁻¹ 에서 det A = 3 일 수 있는지를 묻는다 — 아래 반례 '정수 성분의 대각행렬 diag(2, 1)'과 같은 발상(det A · det A⁻¹ = 1)이다. 같은 반례는 출처 3장 5.2절의 예 Matrix with integer inverse(p.94, 정수 성분이고 det A = 1 이면 역행렬도 정수 성분이다)와 같은 대상(정수 성분의 행렬과 그 역행렬)을 다룬다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(행 소거 없는 유일성·가역성 증명을 지휘자가 통독). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수라 하자. $M_{n \times n}(F)$, 성분, 행과 열, $e_k$, $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 곱 $AB$, $Ax$와 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 행렬식 $\det$와 소행렬은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이고, 행렬식 함수의 조건 (i)–(iii), $F$ 위의 $n \times n$ 행렬식 함수, 행을 바꾼 행렬, 맞바꾼 행렬은 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 것이다. 일차독립과 일차종속은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 가역과 $A^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], $L(V, V)$, $T_A$, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $[T]_{\mathcal{B}}$와 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $A \in M_{n \times n}(F)$에 대하여 $j$번째 항이 $A$의 $j$번째 행인 $F^n$의 원소의 길이 $n$인 열을 **$A$의 행들의 열**이라 한다.

다음이 성립한다. 아래에서 $A, B \in M_{n \times n}(F)$이다.

1. (행이 일차종속이면 $0$) $\Delta : M_{n \times n}(F) \to F$가 조건 (i)과 (ii)를 만족하고 $A$의 행들의 열이 일차종속이면 $\Delta(A) = 0$이다. 특히 $A$의 어떤 열의 성분이 모두 $0$이면 $\Delta(A) = 0$이다.
2. (유일성) $\Delta : M_{n \times n}(F) \to F$가 조건 (i)과 (ii)를 만족하면 모든 $A$에서 $\Delta(A) = \det A \cdot \Delta(I_n)$이다. 따라서 $F$ 위의 $n \times n$ 행렬식 함수는 $A$에서의 값이 $\det A$인 함수 하나뿐이다.
3. (곱) $\det(AB) = \det A \cdot \det B$이다. 따라서 $\det(AB) = \det(BA)$이다.
4. (가역) $A$가 가역인 것은 정확히 $\det A \ne 0$일 때이다. $A$가 가역이면 $\det(A^{-1}) = (\det A)^{-1}$이다. 또 다음 세 조건은 각각 $\det A = 0$과 같다.
   - (ㄱ) $Ax = 0$이고 $x \ne 0$인 $x \in F^n$이 있다.
   - (ㄴ) $A$의 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$이 일차종속이다.
   - (ㄷ) $A$의 행들의 열이 일차종속이다.
5. (닮음) $Q \in M_{n \times n}(F)$가 가역이면 $\det(Q^{-1}AQ) = \det A$이다. 따라서 닮은 두 행렬의 행렬식은 같다.
6. (선형사상의 행렬식) $V$가 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이고 $\dim_F V = n \ge 1$이며 $T \in L(V, V)$라 하자. $\mathcal{A}$와 $\mathcal{B}$가 $V$의 기저이면 $\det [T]_{\mathcal{A}} = \det [T]_{\mathcal{B}}$이다. $V$에는 기저가 있으므로 이 값은 기저를 어떻게 잡아도 같은 $F$의 원소 하나이고, 이것을 $T$의 **행렬식**이라 하며 $\det T$로 쓴다. $\dim_F V = 0$인 공간의 선형사상에는 행렬식을 정의하지 않는다.
   - (i) $S, T \in L(V, V)$이면 $\det(S \circ T) = \det S \cdot \det T$이고 $\det i_V = 1$이다.
   - (ii) $T$가 동형사상인 것은 정확히 $\det T \ne 0$일 때이다.
   - (iii) $V = F^n$이고 $A \in M_{n \times n}(F)$이면 $\det T_A = \det A$이다.
7. (실수의 경우) $F = \mathbb{R}$이고 $V$가 [[vector-space|벡터공간]]이며 [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본다고 하자. $\dim V \ge 1$이면 (6)의 $\det T$는 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 $\det T$와 같다.
:::

:::english
Let $F$ be a field and $n$ a natural number. The set $M_{n \times n}(F)$, entries, rows and columns, $e_k$ and $I_n$ are those of the matrix-over-a-ring entry, and the products $AB$, $Ax$ and the transpose $A^T$ are those of the entry on products and transposes over a ring. The determinant $\det$ and minors are those of the entry on the determinant over a commutative ring, and the conditions (i)–(iii) for a determinant function, $n \times n$ determinant functions over $F$, replacing a row and interchanging rows are those of the entry on determinant functions over a commutative ring. Linear independence and dependence are those of span and independence over a field; invertibility and $A^{-1}$ are those of invertible matrices over a field; $L(V, V)$, $T_A$ and $i_V$ are those of matrices and linear maps over a field; $[T]_{\mathcal{B}}$ and similarity are those of matrices in bases over a field; isomorphisms are those of linear maps over a field; and $\dim_F$ is that of dimension over a field. For $A \in M_{n \times n}(F)$, the sequence of length $n$ in $F^n$ whose $j$th term is the $j$th row of $A$ is called **the sequence of rows of $A$**.

The following hold, where $A, B \in M_{n \times n}(F)$.

1. (Dependent rows give $0$) If $\Delta : M_{n \times n}(F) \to F$ satisfies conditions (i) and (ii) and the sequence of rows of $A$ is linearly dependent, then $\Delta(A) = 0$. In particular, if all entries of some column of $A$ are $0$, then $\Delta(A) = 0$.
2. (Uniqueness) If $\Delta : M_{n \times n}(F) \to F$ satisfies conditions (i) and (ii), then $\Delta(A) = \det A \cdot \Delta(I_n)$ for every $A$. Hence the only $n \times n$ determinant function over $F$ is the function whose value at $A$ is $\det A$.
3. (Products) $\det(AB) = \det A \cdot \det B$. Hence $\det(AB) = \det(BA)$.
4. (Invertibility) $A$ is invertible exactly when $\det A \ne 0$. If $A$ is invertible, then $\det(A^{-1}) = (\det A)^{-1}$. Moreover, each of the following three conditions is equivalent to $\det A = 0$.
   - (a) There is $x \in F^n$ with $Ax = 0$ and $x \ne 0$.
   - (b) The columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ of $A$ are linearly dependent.
   - (c) The sequence of rows of $A$ is linearly dependent.
5. (Similarity) If $Q \in M_{n \times n}(F)$ is invertible, then $\det(Q^{-1}AQ) = \det A$. Hence similar matrices have the same determinant.
6. (Determinant of a linear map) Let $V$ be a finite-dimensional vector space over $F$ with $\dim_F V = n \ge 1$ and let $T \in L(V, V)$. If $\mathcal{A}$ and $\mathcal{B}$ are bases of $V$, then $\det [T]_{\mathcal{A}} = \det [T]_{\mathcal{B}}$. Since $V$ has a basis, this value is a single element of $F$ independent of the choice of basis; it is called the **determinant** of $T$ and written $\det T$. The determinant is not defined for linear maps of a space with $\dim_F V = 0$.
   - (i) If $S, T \in L(V, V)$, then $\det(S \circ T) = \det S \cdot \det T$, and $\det i_V = 1$.
   - (ii) $T$ is an isomorphism exactly when $\det T \ne 0$.
   - (iii) If $V = F^n$ and $A \in M_{n \times n}(F)$, then $\det T_A = \det A$.
7. (The real case) Let $F = \mathbb{R}$ and let $V$ be a vector space, viewed as a vector space over $\mathbb{R}$ by (2) of the entry on vector spaces over a field. If $\dim V \ge 1$, then $\det T$ of (6) equals the $\det T$ of the entry on the determinant and trace of a linear map.
:::

## 직관

[[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]는 행렬식이 세 조건을 만족한다는 것을 보였습니다. 이 항목은 체 위에서는 거꾸로 그 조건이 행렬식을 정해 버린다는 것을 보입니다. 선형대수 2 는 이것을 행 소거로 보였습니다. 행렬을 기약 사다리꼴까지 줄이며 값의 변화를 기록하는 방법입니다. 이 항목은 소거를 끝까지 하지 않고 첫째 열만 정리합니다. 첫째 열에 $0$이 아닌 성분이 있으면 그 행을 첫째 행과 맞바꾸고, 아래 행들에서 첫째 행의 배를 빼고, 첫째 행을 그 성분으로 나눠 첫째 열을 $e_1$로 만듭니다. 남은 오른쪽 아래 블록은 크기가 하나 작은 문제이므로 귀납 가정이 처리합니다.

비유하면 큰 상자 안의 물건을 셀 때 맨 앞 칸 하나만 정리하고 나머지 상자는 "작은 상자를 세는 방법"에 맡기는 것과 같습니다. 맨 앞 칸이 첫째 열에, 작은 상자가 $(n - 1) \times (n - 1)$ 블록에, 작은 상자를 세는 방법이 귀납 가정에 해당합니다. 첫째 열이 통째로 $0$이면 정리할 칸이 없습니다. 이때는 행들이 첫째 값이 $0$인 벡터들의 공간, 곧 $n - 1$차원 공간에 $n$개가 들어 있으므로 일차종속이고, (1)이 값을 $0$으로 정합니다. (증명은 이 일차종속을 차원 대신 전치행렬의 가역성으로 보입니다.)

체라는 가정은 첫째 열의 $0$이 아닌 성분 $a$의 역원, (1)에서 일차종속의 계수 가운데 $0$이 아닌 것의 역원, 그리고 체 위의 가역행렬의 판정에서 쓰입니다. 그래서 이 항목은 체 위에서 진술합니다. 아래 반례처럼 체가 아닌 환에서는 행렬식이 $0$이 아닌데 역행렬이 그 환 안에 없을 수 있습니다.

## 증명

:::idea
(1)은 행 하나를 다른 행들의 일차결합으로 바꿔 펼치는 것이다. (2)는 크기에 대한 귀납이고, 첫째 열을 $e_1$로 만든 뒤 오른쪽 아래 블록 위의 함수가 다시 조건 (i)(ii)를 만족함을 쓴다. (3)–(6)은 (2)를 알맞은 함수에 쓰는 것이다.
:::

:::hint
(2): $\Delta$가 조건 (i)(ii)를 만족하면 각 단계(맞바꿈, 첫째 행의 배 더하기, 첫째 행 나누기)에서 $\Delta$의 값이 어떻게 바뀌는지는 $\Delta$에 상관없다. 같은 단계를 $\Delta$와 $\det$에 함께 쓰고 두 식을 비교한다.
:::

:::hint
(3): $B$를 고정하면 $A$에서의 값이 $\det(AB)$인 함수는 조건 (i)(ii)를 만족한다. $AB$의 $j$번째 행은 $B^T$와 $A$의 $j$번째 행의 곱이다.
:::

:::proof
**쓰는 사실.** 체의 계산은 [[ring|환]]과 [[field|가역원과 체]]의 정의, [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. 체에서 $0 \ne 1$이고 $0$이 아닌 원소는 역원을 갖는다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]을 "행렬식 항목", [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]를 "함수 항목", [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[invertible-matrix-over-a-field|체 위의 가역행렬]]을 "가역 항목"으로 줄여 부르고 번호로 인용한다. 함수 항목의 (4)에 의해 $\det$는 조건 (i)–(iii)을 만족하므로, 함수 항목의 (1), (2)와 아래 (1)을 $\Delta = \det$에도 쓴다. 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호로 인용한다.

**(1)의 증명.** $A$의 $t$번째 행을 $r_t$라 하자. 행들의 열이 일차종속이므로 $\sum_{t=1}^{n} c_t r_t = 0$이고 $c_p \ne 0$인 $F$의 원소의 열 $c_1, \dots, c_n$과 번호 $p$가 있다. $B$를 $A$의 $p$번째 행을 $\sum_{t} c_t r_t$로 바꾼 행렬이라 하면 $B$의 $p$번째 행의 값이 모두 $0$이므로 함수 항목의 (1)의 (i)에 의해 $\Delta(B) = 0$이다. 한편 함수 항목의 (1)의 (iii)에 의해 $\Delta(B) = \sum_{t} c_t \Delta(A_t)$이고, $A_t$는 $A$의 $p$번째 행을 $r_t$로 바꾼 행렬이다. $t \ne p$이면 $A_t$의 $p$번째 행과 $t$번째 행이 같으므로 조건 (ii)에 의해 $\Delta(A_t) = 0$이고, $A_p = A$이다. 환의 유한 합의 (6)의 (v)에 의해 $\Delta(B) = c_p \Delta(A)$이다. 따라서 $c_p \Delta(A) = 0$이고, 양변에 $c_p^{-1}$을 곱하면 $\Delta(A) = 0$이다(환의 기본 성질의 (1)).

어떤 열 $\mathbf{a}_k$의 성분이 모두 $0$이라 하자. 그러면 $\mathbf{a}_k = 0$이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$은 일차종속이고, 가역 항목의 (4)의 (가)와 (바)에 의해 $A$는 가역이 아니다. $A^T$가 가역이면 가역 항목의 (5)의 (iv)와 곱 항목의 (5)의 (i)에 의해 $A = (A^T)^T$가 가역이므로, $A^T$도 가역이 아니다. 다시 가역 항목의 (4)에 의해 $A^T$의 열들은 일차종속이고, 곱 항목의 (5)의 (ii)에 의해 $A^T$의 $j$번째 열은 $A$의 $j$번째 행이므로 $A$의 행들의 열이 일차종속이다. 앞 문단에 의해 $\Delta(A) = 0$이다.

**(2)의 증명.** 자연수 $n$마다 명제 $P_n$을 "$\Delta : M_{n \times n}(F) \to F$가 조건 (i)과 (ii)를 만족하면 모든 $A \in M_{n \times n}(F)$에서 $\Delta(A) = \det A \cdot \Delta(I_n)$"으로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$P_1$: $A$의 유일한 성분을 $a$라 하면 $A$의 첫째 행은 $a e_1 + 0 e_1$이고 $e_1$은 $I_1$의 첫째 행이다. $I_1$, $I_1$, $A$에 조건 (i)을 쓰면 $\Delta(A) = a\Delta(I_1) + 0\Delta(I_1) = a\Delta(I_1)$이고, 행렬식 항목의 (2)에 의해 $\det A = a$이다.

$P_{n-1}$이 참이고 $n \ge 2$라 하자. $\Delta$가 조건 (i)(ii)를 만족하고 $A \in M_{n \times n}(F)$라 하자.

*첫째 열의 성분이 모두 $0$인 경우.* (1)에 의해 $\Delta(A) = 0$이고 $\det A = 0$이므로 $\Delta(A) = 0 = \det A \cdot \Delta(I_n)$이다.

*$a_{p,1} \ne 0$인 $p$가 있는 경우.* 그런 $p$를 하나 잡고, $A$만으로 다음 행렬과 원소를 정한다.

- $p = 1$이면 $A_1 = A$, $\varepsilon = 1$이고, $p \ne 1$이면 $A_1$은 $A$의 첫째 행과 $p$번째 행을 맞바꾼 행렬, $\varepsilon = -1$이다. $a = (A_1)_{1,1} = a_{p,1} \ne 0$이다.
- $B$는 첫째 행이 $A_1$의 첫째 행이고, $2 \le j \le n$에서 $j$번째 행이 ($A_1$의 $j$번째 행) $+ \bigl(-(A_1)_{j,1} a^{-1}\bigr)$($A_1$의 첫째 행)인 행렬이다. 그 $(j, 1)$ 성분은 $(A_1)_{j,1} - (A_1)_{j,1} a^{-1} a = 0$이다.
- $B'$은 $B$의 첫째 행을 $a^{-1}$($B$의 첫째 행)으로 바꾼 행렬이다. 그러면 $b'_{1,1} = 1$이고 $j \ge 2$에서 $b'_{j,1} = 0$이며, $B$는 $B'$의 첫째 행을 $a$($B'$의 첫째 행)으로 바꾼 행렬이다($a \cdot a^{-1} = 1$).
- $H = B'^{(1,1)} \in M_{(n-1) \times (n-1)}(F)$이고, $l \in \{1, \dots, n - 1\}$에 대하여 $s_l = b'_{1, l+1}$이다.

*주장.* 조건 (i)(ii)를 만족하는 모든 함수 $\Delta$에서 $\varepsilon\Delta(A) = a \det H \cdot \Delta(I_n)$이다.

함수 항목의 (2)의 (i)에 의해 $\Delta(A_1) = \varepsilon\Delta(A)$이다($p = 1$이면 $A_1 = A$이고 $\varepsilon = 1$). 함수 항목의 (2)의 (iii)을 $A_1$과 $q = 1$에 쓰면 $\Delta(B) = \Delta(A_1)$이고, 함수 항목의 (1)의 (ii)를 $B'$에 쓰면 $\Delta(B) = a\Delta(B')$이다.

$C \in M_{(n-1) \times (n-1)}(F)$마다 $E(C) \in M_{n \times n}(F)$를, $(1, 1)$ 성분이 $1$, $(1, l + 1)$ 성분이 $s_l$, $(j + 1, 1)$ 성분이 $0$, $(j + 1, l + 1)$ 성분이 $c_{j,l}$인 행렬로 정한다($j, l \in \{1, \dots, n - 1\}$). 행렬식 항목의 (1)의 (i)에 의해 $H_{j,l} = b'_{j+1, l+1}$이므로 성분을 비교하면 $E(H) = B'$이다. $C$에서의 값이 $\Delta(E(C))$인 함수를 $\Delta'$라 하자. $\Delta'$가 크기 $n - 1$에서 조건 (i)(ii)를 만족함을 보인다. (i): $C$, $C'$, $C''$이 $p'$번째 행을 뺀 모든 행에서 같고 $C$의 $p'$번째 행이 $\alpha$($C'$의 것) $+ \beta$($C''$의 것)이면, $E(C)$, $E(C')$, $E(C'')$은 첫째 행이 모두 $(1, s_1, \dots, s_{n-1})$이고 $j \ne p'$인 $(j + 1)$번째 행이 같으므로 $(p' + 1)$번째 행을 뺀 모든 행에서 같다. $E(C)$의 $(p' + 1)$번째 행의 첫 값은 $0 = \alpha 0 + \beta 0$이고 $(l + 1)$번째 값은 $c_{p',l} = \alpha c'_{p',l} + \beta c''_{p',l}$이므로, 조건 (i)에 의해 $\Delta'(C) = \alpha\Delta'(C') + \beta\Delta'(C'')$이다. (ii): $C$의 $j$번째 행과 $k$번째 행이 같고 $j \ne k$이면 $E(C)$의 $(j + 1)$번째 행과 $(k + 1)$번째 행이 같고 $j + 1 \ne k + 1$이므로 $\Delta'(C) = 0$이다. $P_{n-1}$에 의해 $\Delta'(C) = \det C \cdot \Delta'(I_{n-1})$이다.

$E(I_{n-1})$의 $(j + 1)$번째 행($j \ge 1$)은 첫 값이 $0$이고 $(l + 1)$번째 값이 $(I_{n-1})_{j,l}$이므로 $e_{j+1}$, 곧 $I_n$의 $(j + 1)$번째 행이다. 첫째 행은 $(1, s_1, \dots, s_{n-1})$이다. $d_1 = 0$이고 $2 \le t \le n$에서 $d_t = s_{t-1}$인 열을 잡으면, 행렬 항목의 (1)의 (iii)과 환의 유한 합의 (6)의 (v)에 의해 $\sum_{t=1}^{n} d_t e_t$의 $q$번째 값은 $d_q$이므로 $e_1 + \sum_{t} d_t e_t = (1, s_1, \dots, s_{n-1})$이다. 따라서 $E(I_{n-1})$은 $I_n$의 첫째 행을 $e_1 + \sum_{t} d_t e_t$로 바꾼 행렬이고, 함수 항목의 (2)의 (ii)에 의해 $\Delta'(I_{n-1}) = \Delta(E(I_{n-1})) = \Delta(I_n)$이다.

모으면 $\Delta(B') = \Delta'(H) = \det H \cdot \Delta(I_n)$이고 $\varepsilon\Delta(A) = \Delta(A_1) = \Delta(B) = a\Delta(B') = a \det H \cdot \Delta(I_n)$이다. 주장이 증명되었다.

주장을 $\Delta = \det$에 쓰면 $\det I_n = 1$이므로 $\varepsilon \det A = a \det H$이다. $\varepsilon\varepsilon = 1$이므로 양변에 $\varepsilon$을 곱하면 $\det A = \varepsilon a \det H$이다(환의 기본 성질의 (6)). 주장의 식에 $\varepsilon$을 곱하면 $\Delta(A) = \varepsilon a \det H \cdot \Delta(I_n) = \det A \cdot \Delta(I_n)$이다. 따라서 $P_n$이 참이다.

둘째 문장: $\Delta$가 조건 (iii)도 만족하면 $\Delta(A) = \det A \cdot 1 = \det A$이고, 함수 항목의 (4)에 의해 $\det$는 행렬식 함수이다.

**(3)의 증명.** $B$를 고정하고, $A$에서의 값이 $\det(AB)$인 함수를 $\Delta_B$라 하자. 곱 항목의 (5)의 (iv)에 의해 $AB$의 $j$번째 행은 $B^T u_j$이고 $u_j$는 $A$의 $j$번째 행이다. (i): $A$, $A'$, $A''$이 $p$번째 행을 뺀 모든 행에서 같고 $A$의 $p$번째 행이 $\alpha u' + \beta u''$($u'$, $u''$은 $A'$, $A''$의 $p$번째 행)이면, $AB$, $A'B$, $A''B$는 $p$번째 행을 뺀 모든 행에서 같고 곱 항목의 (2)에 의해 $AB$의 $p$번째 행은 $B^T(\alpha u' + \beta u'') = \alpha B^T u' + \beta B^T u''$이다. 함수 항목의 (4)에 의해 $\Delta_B(A) = \alpha\Delta_B(A') + \beta\Delta_B(A'')$이다. (ii): $A$의 $j$번째 행과 $k$번째 행이 같으면($j \ne k$) $AB$의 두 행도 같으므로 $\Delta_B(A) = 0$이다. (2)에 의해 $\det(AB) = \det A \cdot \Delta_B(I_n) = \det A \cdot \det(I_n B)$이고, 곱 항목의 (4)에 의해 $I_n B = B$이다. 마지막 문장은 $F$의 곱셈의 교환법칙이다.

**(4)의 증명.** $A$가 가역이면 (3)과 함수 항목의 (4)에 의해 $\det A \cdot \det(A^{-1}) = \det(AA^{-1}) = \det I_n = 1$이다. $\det A = 0$이면 왼쪽이 $0$이 되어 $0 = 1$이므로, $\det A \ne 0$이고 $\det(A^{-1})$은 $\det A$의 역원이다([[field|가역원과 체]]의 정의에 의해 역원은 하나뿐이다). 거꾸로 $A$가 가역이 아니면, (1)의 둘째 문단과 같은 이유로 $A^T$가 가역이 아니고 $A$의 행들의 열이 일차종속이다. (1)을 $\det$에 쓰면 $\det A = 0$이다. 따라서 $A$가 가역인 것은 정확히 $\det A \ne 0$일 때이다.

(ㄱ), (ㄴ): 가역 항목의 (4)에 의해 $A$가 가역이 아닌 것은 정확히 그 (아)가 성립하지 않을 때, 곧 (ㄱ)일 때이고, 정확히 그 (바)가 성립하지 않을 때, 곧 (ㄴ)일 때이다. 앞 문단에 의해 이것은 $\det A = 0$과 같다. (ㄷ): $A$가 가역인 것은 정확히 $A^T$가 가역일 때이고(가역 항목의 (5)의 (iv)와 $(A^T)^T = A$), 가역 항목의 (4)와 곱 항목의 (5)의 (ii)에 의해 $A^T$가 가역이 아닌 것은 정확히 $A$의 행들의 열이 일차종속일 때이다.

**(5)의 증명.** (3)에 의해 $\det(Q^{-1}AQ) = \det(Q^{-1}) \det A \det Q$이고, (3)과 함수 항목의 (4)에 의해 $\det(Q^{-1})\det Q = \det(Q^{-1}Q) = \det I_n = 1$이다. 가환성에 의해 $\det(Q^{-1}AQ) = \det A$이다. $A$가 $B$와 닮았으면 $A = Q^{-1}BQ$인 가역 $Q$가 있으므로 $\det A = \det B$이다.

**(6)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $V$에는 기저가 있고 모든 기저의 길이가 $n$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (7)에 의해 $[T]_{\mathcal{A}}$와 $[T]_{\mathcal{B}}$는 닮았으므로 (5)에 의해 행렬식이 같다. (i): 같은 항목의 (4)에 의해 $[S \circ T]_{\mathcal{B}} = [S]_{\mathcal{B}}[T]_{\mathcal{B}}$이고 $[i_V]_{\mathcal{B}} = I_n$이므로 (3)과 함수 항목의 (4)에서 나온다. (ii): 같은 항목의 (5)에 의해 $T$가 동형사상인 것은 정확히 $[T]_{\mathcal{B}}$가 가역일 때이고, (4)에 의해 이것은 $\det [T]_{\mathcal{B}} \ne 0$과 같다. (iii): 같은 항목의 (8)에 의해 표준기저 $\mathcal{E}$에 관한 $[T_A]_{\mathcal{E}}$는 $[T_A]$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 $[T_A] = A$이다.

**(7)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (7)에 의해 $\dim_{\mathbb{R}} V = \dim V \ge 1$이다. $\mathcal{B}$가 $V$의 기저이면 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (6)에 의해 그 열은 선형대수의 뜻에서도 기저이고, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (10)에 의해 이 항목의 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 $[T]_{\mathcal{B}}$와 같다. 행렬식 항목의 (5)에 의해 두 행렬식도 같으므로, (6)의 $\det T$와 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 $\det T = \det [T]_{\mathcal{B}}$는 같다. $\blacksquare$
:::

## 예시와 반례

:::example[복소 행렬의 곱의 행렬식]
$$
A = \begin{pmatrix} 1 & i \\ 0 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} i & 0 \\ 1 & 1 \end{pmatrix}
$$
은 $M_{2 \times 2}(\mathbb{C})$의 원소이고, [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det A = 2$, $\det B = i$이다. 곱은 $AB = \begin{pmatrix} 1 \cdot i + i \cdot 1 & 0 + i \\ 0 + 2 & 0 + 2 \end{pmatrix} = \begin{pmatrix} 2i & i \\ 2 & 2 \end{pmatrix}$이고 $\det(AB) = 2i \cdot 2 - 2 \cdot i = 2i$이다. 이것은 (3)의 $\det A \cdot \det B = 2i$와 같다. 반대 순서의 곱 $BA = \begin{pmatrix} i & -1 \\ 1 & 2 + i \end{pmatrix}$는 $AB$와 다르지만 그 행렬식 $i(2 + i) - 1 \cdot (-1) = 2i - 1 + 1 = 2i$는 같다.
:::

:::example[행렬식이 0 인 복소 행렬]
$$
M = \begin{pmatrix} 1 & 2i \\ i & -2 \end{pmatrix}
$$
의 행렬식은 $1 \cdot (-2) - i \cdot 2i = -2 + 2 = 0$이다([[complex-field]]의 (5)). (4)에 의해 $M$은 가역이 아니고, 행들의 열은 일차종속이다. 실제로 둘째 행 $(i, -2)$는 첫째 행 $(1, 2i)$의 $i$배이다($i \cdot 2i = -2$). $x = (2i, -1)$로 두면 $Mx = (2i - 2i, -2 + 2) = (0, 0)$이므로 (4)의 (ㄱ)도 확인된다.
:::

:::counterexample[정수 성분의 대각행렬 diag(2, 1)]
체가 아닌 환에서는 (4)의 "$\det A \ne 0$이면 가역"에 해당하는 것이 성립하지 않을 수 있다. 정수환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))는 단위원을 갖는 가환환이므로 $A = \operatorname{diag}(2, 1) \in M_{2 \times 2}(\mathbb{Z})$의 행렬식이 정의되고 $\det A = 2 \ne 0$이다. 그러나 $BA = I_2$인 $B \in M_{2 \times 2}(\mathbb{Z})$는 없다. $(BA)_{1,1} = b_{1,1} \cdot 2 + b_{1,2} \cdot 0 = 2b_{1,1}$이고, $2b_{1,1} = 1$인 정수 $b_{1,1}$은 없기 때문이다. 같은 성분을 실수로 보면 $\operatorname{diag}(2^{-1}, 1)$이 역행렬이다. 증명에서 나눗셈은 (1)의 $c_p^{-1}$과 (2)의 $a^{-1}$에서 쓰였다.
:::

## 확인 질문

:::check[체 $F$ 위의 $3 \times 3$ 행렬의 셋째 행이 첫째 행과 둘째 행의 합이면 그 행렬은 가역인가?]
가역이 아니다. 행들의 열에서 $1 \cdot r_1 + 1 \cdot r_2 + (-1) r_3 = 0$이고 계수 $1$이 $0$이 아니므로 일차종속이다. (1)에 의해 행렬식이 $0$이고, (4)에 의해 가역이 아니다.
:::

:::check[$\mathbb{C}^2$에서 $\mathbb{C}^2$로의 사상 $T(z_1, z_2) = (z_2, iz_1)$의 행렬식은 무엇인가?]
$T e_1 = (0, i)$, $T e_2 = (1, 0)$이므로 $T = T_A$이고 $A = \begin{pmatrix} 0 & 1 \\ i & 0 \end{pmatrix}$이다. (6)의 (iii)에 의해 $\det T = \det A = 0 \cdot 0 - i \cdot 1 = -i$이고, $-i \ne 0$이므로 (6)의 (ii)에 의해 $T$는 동형사상이다.
:::
