---
title: 체 위의 가역행렬
title_en: Invertible Matrices over a Field
aliases: [체 위의 역행렬, 복소 가역행렬, invertible matrix over a field, inverse matrix over a field]
kind: theorem
field: linear-algebra
msc: ["15A09"]
level: undergrad
summary: 체 F 위의 행렬의 왼쪽 역, 오른쪽 역, 가역을 정의하고, 역행렬이 하나뿐이라는 것, 가역인 것이 행렬이 정하는 사상이 동형사상인 것과 열이 기저인 것과 같다는 것, 가역행렬은 정사각이고 정사각행렬은 한쪽 역만 있어도 가역이라는 것, 곱과 전치의 역, 환 준동형으로 옮긴 행렬의 역을 증명한다.
requires: [set, function, function-composition, inverse-function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, recursion-theorem, group, ring, field, ring-homomorphism, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix, prime-number, integers-modulo-n, finite-integral-domain-is-a-field, real-number-arithmetic, complex-number, complex-field, complex-conjugate]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "1장 6.2절 Invertible transformations 의 정의, Theorem 6.1, 예 3, 4 와 Remark 6.2, pp.24–26; 6.2.1절 Properties of the inverse transformation 의 Theorem 6.3, Remark 6.4, Theorem 6.5, pp.26–27; 6.4절 Invertibility and equations 의 Corollary 6.9, p.29; 1장 6절 연습문제 6.2, p.29; 2장 3절 Analyzing the pivots 의 Corollary 3.7, Proposition 3.8, p.50; 2장 7절 연습문제 7.6, p.68"
    checked: original
    note: "출처는 선형사상의 왼쪽 역, 오른쪽 역, 가역을 정의하고(pp.24–25) Theorem 6.1 에서 가역이면 두 역이 하나뿐이고 같다는 것을 BAC 의 계산으로 증명한 뒤, 행렬의 가역을 대응하는 선형사상의 가역으로 정한다(p.25). 이 항목은 행렬의 곱으로 직접 정의하고 (1)을 같은 계산으로 증명한다. 출처의 Remark 6.2(p.26)는 가역행렬이 정사각이고 정사각행렬은 한쪽 역만 있으면 가역이라는 것을 '뒤에서 증명한다'고 적고, 2장의 Corollary 3.7 과 Proposition 3.8(p.50)이 피벗으로 증명한다. 이 항목의 (3), (4)는 피벗 대신 차원과 linear-maps-over-a-field 의 (5), (6)으로 증명한다. (5)의 (ii)–(iv)는 Theorem 6.3, Theorem 6.5 와 6.2.1절 끝의 요약(p.27)과 같고, (5)의 (v)는 Remark 6.4(p.26, 증명은 연습문제로 둔다)와 연습문제 7.6(p.68)이다. (2)의 '열이 기저' 는 Corollary 6.9(p.29)이다. (6)의 환 준동형으로 옮긴 역행렬은 이 항목이 진술한다. 반례 '오른쪽 역만 있는 $1 \\times 2$ 복소 행렬' 은 출처 p.26 의 예 4(행 (1, 1) 은 오른쪽 가역이지만 왼쪽 가역이 아니다)와 같은 발상이고, 출처 1장 연습문제 6.2(p.29)가 1 × 2 행 (1, 1) 의 오른쪽 역을 모두 구해 왼쪽 가역이 아님을 이끌게 하는 것과 같은 대상(오른쪽 역이 여럿인 1 × 2 행렬)이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(진술 번호의 뒤 단원 경로 대조, 단원 글의 출처 문장 표본). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$F$가 [[field|체]]이고 $M_{m \times n}(F)$, 열 $\mathbf{a}_k$, 단위행렬 $I_n$, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이라 하자. 기저와 동형사상은 [[basis-over-a-field|체 위의 기저와 좌표]]와 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 아래에서 $m$, $n$은 자연수이고 $A \in M_{m \times n}(F)$이다.

- $A$가 **왼쪽 가역**인 것은 정확히 $BA = I_n$인 $B \in M_{n \times m}(F)$가 있을 때이고, 이런 $B$를 $A$의 **왼쪽 역**이라 한다.
- $A$가 **오른쪽 가역**인 것은 정확히 $AC = I_m$인 $C \in M_{n \times m}(F)$가 있을 때이고, 이런 $C$를 $A$의 **오른쪽 역**이라 한다.
- $A$가 **가역**인 것은 정확히 $A$가 왼쪽 가역이고 오른쪽 가역일 때이다.

다음이 성립한다.

1. (역행렬) $A$가 가역이고 $B$가 왼쪽 역, $C$가 오른쪽 역이면 $B = C$이다. 따라서 가역인 $A$의 왼쪽 역과 오른쪽 역은 하나뿐이고 같다. 이 행렬을 $A$의 **역행렬**이라 하고 $A^{-1}$로 쓴다. 곧 $A^{-1}A = I_n$, $AA^{-1} = I_m$이고, 이 두 등식을 만족하는 $M_{n \times m}(F)$의 원소는 $A^{-1}$뿐이다.
2. (사상과 열) $A$가 가역인 것은 정확히 $T_A$가 동형사상일 때이고, 이때 $T_{A^{-1}}$은 $T_A$의 [[inverse-function|역함수]]이다. 또 $A$가 가역인 것은 정확히 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$이 $F^m$의 기저일 때이다.
3. (정사각) $A$가 왼쪽 가역이면 $n \le m$이고, 오른쪽 가역이면 $m \le n$이다. 따라서 가역행렬은 정사각행렬이다.
4. (정사각행렬의 판정) $m = n$이라 하자. 다음 여덟 조건은 서로 같다. (가) $A$는 가역이다. (나) $A$는 왼쪽 가역이다. (다) $A$는 오른쪽 가역이다. (라) $T_A$는 단사이다. (마) $T_A : F^n \to F^n$은 전사이다. (바) 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$은 일차독립이다. (사) 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$은 $F^n$을 생성한다. (아) $Ax = 0$인 $x \in F^n$은 $x = 0$뿐이다. 또 $B \in M_{n \times n}(F)$가 $BA = I_n$이거나 $AB = I_n$이면 $A$는 가역이고 $B = A^{-1}$이다.
5. (성질)
   - (i) $I_n$은 가역이고 $I_n^{-1} = I_n$이다.
   - (ii) $A$가 가역이면 $A^{-1}$도 가역이고 $(A^{-1})^{-1} = A$이다.
   - (iii) $A, B \in M_{n \times n}(F)$가 가역이면 $AB$도 가역이고 $(AB)^{-1} = B^{-1}A^{-1}$이다.
   - (iv) $A$가 가역이면 $A^T$도 가역이고 $(A^T)^{-1} = (A^{-1})^T$이다.
   - (v) $A, B \in M_{n \times n}(F)$이고 $AB$가 가역이면 $A$와 $B$는 둘 다 가역이다.
6. (옮긴 행렬의 역) $K$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. $A$가 가역이면 $\varphi(A)$도 가역이고 $\varphi(A)^{-1} = \varphi(A^{-1})$이다. 특히 실행렬 $A$가 가역이면 $\iota(A)^{-1} = \iota(A^{-1})$이고, 복소 행렬 $M$이 가역이면 $\overline{M}^{-1} = \overline{M^{-1}}$이다(기호는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)).
7. (실수의 경우) $F = \mathbb{R}$이면 왼쪽 가역, 오른쪽 가역, 가역, 왼쪽 역, 오른쪽 역, 역행렬은 [[invertible-matrix|가역행렬과 역행렬]]의 것과 같다.
:::

:::english
Let $F$ be a field, and let $M_{m \times n}(F)$, the columns $\mathbf{a}_k$, the identity matrix $I_n$ and the entrywise transported matrix $\varphi(A)$ be as in the entry on matrices over a ring, the matrix product and the transpose $A^T$ as in the entry on matrix products and transposes over a ring, and $T_A$ as in the entry on matrices and linear maps over a field. Bases and isomorphisms are those of the entries on bases over a field and linear maps over a field. Below, $m$, $n$ are natural numbers and $A \in M_{m \times n}(F)$.

- $A$ is **left invertible** exactly when there is $B \in M_{n \times m}(F)$ with $BA = I_n$; such a $B$ is called a **left inverse** of $A$.
- $A$ is **right invertible** exactly when there is $C \in M_{n \times m}(F)$ with $AC = I_m$; such a $C$ is called a **right inverse** of $A$.
- $A$ is **invertible** exactly when $A$ is left invertible and right invertible.

The following hold.

1. (Inverse matrix) If $A$ is invertible, $B$ is a left inverse and $C$ a right inverse, then $B = C$. Hence the left inverse and the right inverse of an invertible $A$ are unique and equal. This matrix is called the **inverse matrix** of $A$ and written $A^{-1}$; thus $A^{-1}A = I_n$, $AA^{-1} = I_m$, and $A^{-1}$ is the only element of $M_{n \times m}(F)$ satisfying these two equations.
2. (Maps and columns) $A$ is invertible exactly when $T_A$ is an isomorphism, and then $T_{A^{-1}}$ is the inverse function of $T_A$. Moreover $A$ is invertible exactly when the columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ form a basis of $F^m$.
3. (Square) If $A$ is left invertible then $n \le m$, and if it is right invertible then $m \le n$. Hence an invertible matrix is square.
4. (Criteria for square matrices) Let $m = n$. The following eight conditions are equivalent. (a) $A$ is invertible. (b) $A$ is left invertible. (c) $A$ is right invertible. (d) $T_A$ is injective. (e) $T_A : F^n \to F^n$ is surjective. (f) The columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ are linearly independent. (g) The columns $\mathbf{a}_1, \dots, \mathbf{a}_n$ span $F^n$. (h) The only $x \in F^n$ with $Ax = 0$ is $x = 0$. Moreover, if $B \in M_{n \times n}(F)$ satisfies $BA = I_n$ or $AB = I_n$, then $A$ is invertible and $B = A^{-1}$.
5. (Properties)
   - (i) $I_n$ is invertible and $I_n^{-1} = I_n$.
   - (ii) If $A$ is invertible, then so is $A^{-1}$, and $(A^{-1})^{-1} = A$.
   - (iii) If $A, B \in M_{n \times n}(F)$ are invertible, then $AB$ is invertible and $(AB)^{-1} = B^{-1}A^{-1}$.
   - (iv) If $A$ is invertible, then so is $A^T$, and $(A^T)^{-1} = (A^{-1})^T$.
   - (v) If $A, B \in M_{n \times n}(F)$ and $AB$ is invertible, then both $A$ and $B$ are invertible.
6. (Inverses of transported matrices) Let $K$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. If $A$ is invertible, then $\varphi(A)$ is invertible and $\varphi(A)^{-1} = \varphi(A^{-1})$. In particular, if a real matrix $A$ is invertible then $\iota(A)^{-1} = \iota(A^{-1})$, and if a complex matrix $M$ is invertible then $\overline{M}^{-1} = \overline{M^{-1}}$ (notation of (8) of the entry on matrices over a ring).
7. (The real case) If $F = \mathbb{R}$, then left invertible, right invertible, invertible, left inverses, right inverses and inverse matrices are those of the entry on invertible matrices.
:::

## 직관

가역행렬은 그 행렬이 정하는 사상을 되돌릴 수 있는 행렬입니다. 되돌릴 수 있으려면 서로 다른 벡터를 같은 곳으로 보내지 않아야 하고(단사), 모든 곳에 닿아야 합니다(전사). 정의역과 공역의 차원이 다르면 둘 가운데 하나가 깨지므로 가역행렬은 정사각입니다((3)).

정사각행렬에서는 한쪽만 확인하면 됩니다((4)). 같은 차원의 공간 사이에서는 단사인 것과 전사인 것이 같기 때문입니다. 비유하자면 의자 $n$개에 사람 $n$명이 앉을 때, 한 의자에 두 사람이 앉지 않으면 빈 의자가 없고, 빈 의자가 없으면 한 의자에 두 사람이 앉지 않습니다. 의자와 사람의 수가 다르면 이 대응은 깨집니다.

(6)은 성분을 다른 체로 옮겨도 역행렬이 함께 옮겨진다는 것입니다. 실행렬을 복소수로 옮긴 $\iota(A)$의 역행렬은 실행렬의 역행렬을 옮긴 것이므로, 실수 위에서 가역인 행렬은 복소수 위에서도 가역입니다.

## 증명

:::idea
(1)은 $B = B(AC) = (BA)C = C$이다. 나머지는 행렬과 사상의 대응과 차원의 비교이다.
:::

:::hint
(3)에서 $BA = I_n$이면 $T_B \circ T_A$가 항등함수이므로 $T_A$는 단사이다. 차원이 큰 공간에서 작은 공간으로 가는 선형사상은 단사가 아니다.
:::

:::hint
(4)에서 $BA = I_n$이면 $T_A$가 단사이고, 같은 차원의 공간 사이의 단사인 선형사상은 동형사상이다.
:::

:::proof
**쓰는 사실.** [[matrix-over-a-ring|환 위의 행렬]]을 "행렬 항목", [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]를 "곱 항목", [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]을 "사상 항목", [[linear-maps-over-a-field|체 위의 선형사상과 핵]]을 "선형사상 항목", [[dimension-over-a-field|체 위의 차원]]을 "차원 항목"으로 줄여 부르고 그 번호로 인용한다. 행렬 곱의 결합법칙과 $I$와의 곱은 곱 항목의 (3), (4)이다. 행렬 항목의 (1)의 (v)와 차원 항목의 (6)에 의해 $F^n$은 $n$차원이다.

**1의 증명.** 곱 항목의 (3), (4)에 의해 $B = BI_m = B(AC) = (BA)C = I_n C = C$이다. $B'$도 왼쪽 역이면 같은 계산으로 $B' = C = B$이고, 오른쪽 역도 같다.

**2의 증명.** $A$가 가역이면 사상 항목의 (5)에 의해 $T_A \circ T_{A^{-1}} = T_{AA^{-1}} = T_{I_m} = i_{F^m}$이고 $T_{A^{-1}} \circ T_A = i_{F^n}$이다. [[bijective-iff-inverse-is-a-function|전단사일 조건]]과 [[inverse-function|역관계와 역함수]]에 의해 $T_A$는 전단사, 곧 동형사상이고 $T_{A^{-1}}$은 그 역함수이다. 거꾸로 $T_A$가 동형사상이면 선형사상 항목의 (4)에 의해 역함수 $S = (T_A)^{-1}$은 $L(F^m, F^n)$의 원소이다. $B = [S]$(사상 항목의 (4))로 두면 사상 항목의 (5)에 의해 $T_{AB} = T_A \circ S = i_{F^m} = T_{I_m}$, $T_{BA} = S \circ T_A = i_{F^n} = T_{I_n}$이고, 사상 항목의 (3)의 (iii)에 의해 $AB = I_m$, $BA = I_n$이다.

둘째 문장: 사상 항목의 (3)의 (ii)에 의해 $\operatorname{Ran} T_A = \operatorname{span}_F(\mathbf{a}_1, \dots, \mathbf{a}_n)$이므로, $T_A$가 전사인 것은 정확히 열이 $F^m$을 생성할 때이다(선형사상 항목의 (2)). 곱 항목의 (1)에 의해 $Ax = \sum_{k} x_k \mathbf{a}_k$이므로 $\operatorname{Ker} T_A = \{0\}$인 것은 정확히 열이 일차독립일 때이고, 선형사상 항목의 (2)에 의해 이것은 $T_A$가 단사인 것과 같다. 따라서 $T_A$가 전단사인 것은 정확히 열이 기저일 때이다.

**3의 증명.** $BA = I_n$이면 $T_B \circ T_A = i_{F^n}$이므로 $T_Ax = T_Ay$이면 $x = T_B(T_Ax) = T_B(T_Ay) = y$, 곧 $T_A$는 단사이다. $n > m$이면 선형사상 항목의 (5)에 의해 $T_A$는 단사가 아니므로 $n \le m$이다. $AC = I_m$이면 모든 $y \in F^m$에서 $y = T_A(T_C y)$이므로 $T_A$는 전사이고, 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$이 $F^m$을 생성한다(2의 증명). 차원 항목의 (5)의 (ii)에 의해 $m \le n$이다. 가역이면 둘 다 성립하므로 $m = n$이다.

**4의 증명.** (2의 증명에서) (라)는 (바)·(아)와 같고, (마)는 (사)와 같다. 선형사상 항목의 (6)에 의해 (라), (마)와 "$T_A$가 동형사상"은 서로 같고, (2)에 의해 이것은 (가)와 같다. (가)이면 (나), (다)는 정의에서 나온다. (나)이면 3의 증명에서 $T_A$가 단사, 곧 (라)이고, (다)이면 $T_A$가 전사, 곧 (마)이다. 따라서 여덟 조건은 서로 같다. 마지막 문장: $BA = I_n$이면 $A$는 (나)에 의해 가역이고, $B = B(AA^{-1}) = (BA)A^{-1} = A^{-1}$이다. $AB = I_n$이면 (다)에 의해 가역이고 $B = (A^{-1}A)B = A^{-1}(AB) = A^{-1}$이다.

**5의 증명.** (i) 곱 항목의 (4)에 의해 $I_n I_n = I_n$이다. (ii) $A^{-1}A = I$, $AA^{-1} = I$는 $A$가 $A^{-1}$의 왼쪽 역이자 오른쪽 역이라는 것이다. (iii) 곱 항목의 (3), (4)에 의해 $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I_n$이고 $(B^{-1}A^{-1})(AB) = I_n$이다. (iv) 곱 항목의 (5)의 (iii), (i)에 의해 $(A^{-1})^T A^T = (AA^{-1})^T = I^T = I$이고 $A^T (A^{-1})^T = (A^{-1}A)^T = I$이다. (v) $C = (AB)^{-1}$이면 $A(BC) = (AB)C = I_n$이므로 (4)에 의해 $A$는 가역이고, $(CA)B = C(AB) = I_n$이므로 (4)에 의해 $B$는 가역이다.

**6의 증명.** 곱 항목의 (6)과 행렬 항목의 (6)의 (iii)에 의해 $\varphi(A)\varphi(A^{-1}) = \varphi(AA^{-1}) = \varphi(I_m) = I_m$이고 $\varphi(A^{-1})\varphi(A) = I_n$이다. 따라서 $\varphi(A^{-1})$은 $\varphi(A)$의 왼쪽 역이자 오른쪽 역이므로 (1)에 의해 $\varphi(A)^{-1}$이다. 행렬 항목의 (8)의 (i)에 의해 $\iota$와 켤레를 취하는 함수는 $1$을 $1$로 보내는 환 준동형이고, $\mathbb{R}$과 $\mathbb{C}$는 체이다.

**7의 증명.** 행렬 항목의 (7)과 곱 항목의 (7)에 의해 $M_{m \times n}(\mathbb{R})$, $I_n$, 행렬의 곱은 선형대수 강의의 것과 같다. [[invertible-matrix|가역행렬과 역행렬]]의 왼쪽 가역, 오른쪽 가역, 가역의 정의는 이 항목의 정의와 같은 등식으로 되어 있으므로 같은 행렬들을 가리키고, 역행렬도 같은 두 등식으로 정해지므로 같다.
:::

## 예시와 반례

:::example[$2 \times 2$ 복소 행렬의 역행렬]
$$
A = \begin{pmatrix} 1 & i \\ i & 2 \end{pmatrix}
$$
이고
$$
B = \begin{pmatrix} 2/3 & -i/3 \\ -i/3 & 1/3 \end{pmatrix}
$$
이라 하자. $ii = -1$이므로 $AB$의 성분은 $(1, 1)$: $2/3 + i(-i/3) = 2/3 + 1/3 = 1$, $(1, 2)$: $-i/3 + i/3 = 0$, $(2, 1)$: $2i/3 + 2(-i/3) = 0$, $(2, 2)$: $i(-i/3) + 2/3 = 1$이다. 곧 $AB = I_2$이고 (4)에 의해 $A$는 가역이며 $A^{-1} = B$이다. (6)에 의해 $\overline{A}$의 역행렬은 $\overline{B}$, 곧 $(1, 2)$, $(2, 1)$ 성분이 $i/3$이고 나머지가 $B$와 같은 행렬이다.
:::

:::example[$\mathbb{Z}_2$ 위에서 자기 자신이 역행렬인 행렬]
$F = \mathbb{Z}_2$([[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3))이고 $A = \begin{pmatrix} [1] & [1] \\ [0] & [1] \end{pmatrix}$이라 하자. $AA$의 $(1, 2)$ 성분은 $[1][1] + [1][1] = [2] = [0]$이고 나머지 성분은 $I_2$와 같으므로 $AA = I_2$이다. (4)에 의해 $A$는 가역이고 $A^{-1} = A$이다.
:::

:::counterexample[오른쪽 역만 있는 $1 \times 2$ 복소 행렬]
$P = \begin{pmatrix} 1 & i \end{pmatrix} \in M_{1 \times 2}(\mathbb{C})$라 하고 $C \in M_{2 \times 1}(\mathbb{C})$를 성분이 $1$, $0$인 행렬로 두면 $PC = (1) = I_1$이므로 $P$는 오른쪽 가역이다. 그러나 (3)에 의해 $P$가 왼쪽 가역이면 $2 \le 1$이어야 하므로 $P$는 왼쪽 가역이 아니고, 가역이 아니다. 오른쪽 역도 하나뿐이 아니다. 성분이 $0$, $-i$인 $C'$도 $PC' = (i(-i)) = (1)$을 만족한다.
:::

:::counterexample[실수 위에서 가역이지만 같은 꼴로 $\mathbb{Z}_2$ 위에서는 가역이 아닌 행렬]
실행렬 $A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$은 $B = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}$에 대하여 $AB = I_2$이므로 가역이다. 같은 꼴로 $\mathbb{Z}_2$ 위에 적은 $A' = \begin{pmatrix} [1] & [1] \\ [1] & [-1] \end{pmatrix}$은 $[-1] = [1]$이라 두 열이 같으므로 열이 일차독립이 아니고, (4)에 의해 가역이 아니다. $1$을 $1$로 보내는 환 준동형 $\varphi : \mathbb{R} \to \mathbb{Z}_2$가 있다면 $\varphi(2) = \varphi(1) + \varphi(1) = [2] = [0]$이고 $[1] = \varphi(2 \cdot (1/2)) = \varphi(2)\varphi(1/2) = [0]$이 되어 모순이므로, 이 예는 (6)과 어긋나지 않는다.
:::

## 확인 질문

:::check[대각행렬 $\operatorname{diag}(d_1, \dots, d_n) \in M_{n \times n}(F)$가 가역인 것은 언제인가?]
모든 $d_k$가 $0$이 아닐 때이다. 그러면 [[matrix-over-a-ring|환 위의 행렬]]의 (4)에 의해 $D = \operatorname{diag}(d_1, \dots, d_n)$의 $k$번째 열은 $d_k e_k$이고, $E = \operatorname{diag}(d_1^{-1}, \dots, d_n^{-1})$에 대하여 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)과 (2)로 $DE$의 $k$번째 열은 $D(d_k^{-1}e_k) = d_k^{-1}d_k e_k = e_k$이므로 $DE = I_n$이고 (4)에 의해 가역이다. 어떤 $d_k = 0$이면 $k$번째 열이 영벡터라 열이 일차독립이 아니므로([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)) 가역이 아니다.
:::

:::check[실행렬 $A$의 $\iota(A)$가 가역이 아니면 $A$에 대해 무엇을 알 수 있는가?]
$A$는 가역이 아니다. $A$가 가역이면 (6)에 의해 $\iota(A)$도 가역이기 때문이다.
:::
