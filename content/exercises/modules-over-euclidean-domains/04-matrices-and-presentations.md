---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, January 2014 절의 Section III: Rings, Modules, and Linear Algebra 소절, Problem 8 (b), source/main.ptx:31130–31158 — 문제 '행렬이 정하는 준동형의 단사와 전사'의 2와 닮은 발상(출처는 뇌터 가군의 전사인 자기 준동형이 동형사상임을 보이게 한다. 이 문제는 정역 D 위의 T_A : D^n → D^n 이 전사이면 A 가 가역임을 보인다)"
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Vector Spaces 절의 Classification Theorem and Rank-Nullity 소절, investigation exe-surjective-dimension, source/main.ptx:15864–15890 — 문제 '행보다 열이 적은 행렬의 여핵'과 같은 발상(출처는 전사 준동형 R^m → R^n 에 관한 물음이다. 진술은 m ≤ n 을 보이라고 적고, 풀이의 끝은 m ≥ n 을 얻는다)"
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, January 2021 절의 Section II: Rings, Modules, and Linear Algebra 소절, Problem 6, source/main.ptx:25932–25965 — 문제 '행보다 열이 적은 행렬의 여핵'과 같은 발상(출처는 단위원을 갖는 가환환 R 에서 전사 준동형 R^m → R^n 이 있으면 m ≥ n 임을 보이게 한다. 이 문제는 정역 위에서 여핵의 말로 쓴다)"
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2011 절의 Section III: Linear Algebra and Modules 소절, Problem 11, source/main.ptx:32482–32509 — 문제 '행보다 열이 적은 행렬의 여핵'과 같은 물음(진술은 exe-surjective-dimension 과 같다)"
added: 2026-12-08
---

:::exercise[정수 행렬을 기본행렬의 곱으로 쓰기]
$A = \begin{pmatrix} 4 & 7 \\ 1 & 2 \end{pmatrix} \in M_{2 \times 2}(\mathbb{Z})$라 하자.

1. $A = P_{1,2}\,R_{2,1}(4)\,U_2(-1)\,R_{1,2}(2)$임을 보이고, 이것으로 $A$가 기본행렬의 곱임을 보여라.
2. 1을 써서 $A^{-1}$을 구하여라.
3. $\begin{pmatrix} 4 & 7 \\ 2 & 4 \end{pmatrix}$는 $\mathbb{Z}$ 위의 기본행렬의 곱이 아님을 보여라.
:::

:::solution
기본행렬과 기본 연산은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 것이다. $-1 \in \mathbb{Z}^{\times}$이므로 $U_2(-1)$은 기본행렬이다.

1. 오른쪽부터 곱한다. $R_{1,2}(2) = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$이다. 기본행렬의 (1)에 의해 $U_2(-1)$을 왼쪽에 곱하면 둘째 행에 $-1$이 곱해져 $\begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$이 되고, $R_{2,1}(4)$를 곱하면 둘째 행에 첫째 행의 $4$배가 더해져 $\begin{pmatrix} 1 & 2 \\ 4 & 7 \end{pmatrix}$이 되며, $P_{1,2}$를 곱하면 두 행이 맞바뀌어 $A$가 된다.

   기본행렬의 (9)의 (i)에 의해 기본행렬 $R_{1,2}(2)$는 기본행렬의 곱이고, 기본행렬의 곱의 왼쪽에 기본행렬을 곱한 것도 기본행렬의 곱이다. 이것을 세 번 쓰면 $A$는 기본행렬의 곱이다.

2. [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (2)에 의해 기본행렬은 가역이고 $P_{1,2}^{-1} = P_{1,2}$, $U_2(-1)^{-1} = U_2(-1)$, $R_{k,j}(c)^{-1} = R_{k,j}(-c)$이다. 같은 항목의 (1)의 (ii)를 세 번 쓰면 곱의 역행렬은 역행렬들을 거꾸로 곱한 것이므로
   $$
   \begin{aligned}
   A^{-1} &= R_{1,2}(-2)\,U_2(-1) \\
   &\quad \cdot R_{2,1}(-4)\,P_{1,2}
   \end{aligned}
   $$
   이다. 오른쪽부터 곱하면 $P_{1,2}$에서 $R_{2,1}(-4)$로 $\begin{pmatrix} 0 & 1 \\ 1 & -4 \end{pmatrix}$, $U_2(-1)$로 $\begin{pmatrix} 0 & 1 \\ -1 & 4 \end{pmatrix}$, $R_{1,2}(-2)$로 첫째 행에 둘째 행의 $-2$배를 더해
   $$A^{-1} = \begin{pmatrix} 2 & -7 \\ -1 & 4 \end{pmatrix}$$
   이다. 실제로 $AA^{-1}$의 성분은 $8 - 7 = 1$, $-28 + 28 = 0$, $2 - 2 = 0$, $-7 + 8 = 1$이다.

3. 이 행렬을 $B$라 하면 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det B = 4 \cdot 4 - 2 \cdot 7 = 2$이다. $B$가 기본행렬의 곱이면 정역 위의 가역행렬과 GLₙ의 (2)에 의해 $B \in GL_2(\mathbb{Z})$이고, 같은 항목의 (8)에 의해 $\det B$는 $1$이거나 $-1$이어야 한다. 그렇지 않으므로 $B$는 기본행렬의 곱이 아니다.
:::

:::exercise[정역 위의 정사각행렬의 곱이 가역일 때]
$D$가 정역이고 $n$이 자연수라 하자.

1. $A, B \in M_{n \times n}(D)$이고 $AB \in GL_n(D)$이면 $A, B \in GL_n(D)$임을 보여라.
2. $1 \times 2$ 행렬 $A = \begin{pmatrix} 1 & 0 \end{pmatrix}$과 $2 \times 1$ 행렬 $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$에 대하여 $AB = I_1$이지만 $BA \ne I_2$임을 보여라.
:::

:::solution
가역과 $GL_n(D)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다.

1. $C = (AB)^{-1}$로 두자. 행렬의 곱의 (3)의 결합법칙에 의해
   $$
   \begin{aligned}
   A(BC) &= (AB)C = I_n, \\
   (CA)B &= C(AB) = I_n
   \end{aligned}
   $$
   이다. 첫 줄과 가역행렬의 (5)에 의해 $A$는 가역이다. 둘째 줄과 가역행렬의 (5)에 의해 $CA$는 가역이고 $B = (CA)^{-1}$이며, 가역행렬의 (1)의 (ii)에 의해 $B$도 가역이다.

2. 곱의 정의에 의해 $AB$는 $1 \times 1$ 행렬 $\begin{pmatrix} 1 \cdot 1 + 0 \cdot 0 \end{pmatrix} = I_1$이다. $BA$는 $2 \times 2$ 행렬 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이고, 그 $(2, 2)$ 성분이 $0 \ne 1$이므로 $BA \ne I_2$이다. 따라서 1과 가역행렬의 (5)에서 두 행렬이 정사각행렬이라는 가정은 뺄 수 없다.
:::

:::exercise[행렬이 정하는 준동형의 단사와 전사]
$D$가 정역이고 $n$이 자연수이며 $A \in M_{n \times n}(D)$라 하자. $T_A : D^n \to D^n$은 $x$를 $Ax$로 보내는 $D$-준동형이다.

1. $T_A$가 단사인 것은 정확히 $\det A \ne 0$일 때임을 보여라.
2. $T_A$가 전사인 것은 정확히 $A \in GL_n(D)$일 때임을 보여라.
3. $D = \mathbb{Z}$이면 $T_A$가 전사인 것은 정확히 $\det A$가 $1$이거나 $-1$일 때임을 보여라.
:::

:::solution
$T_A$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것이고, 그 (1)의 (i)에 의해 $D$-준동형이다. $F = \operatorname{Frac} D$와 단사인 환 준동형 $\iota : D \to F$는 [[field-of-fractions|분수체]]의 (5)의 것이고 $\iota(1) = 1$이다.

1. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)에 의해 $Ax = \sum_{k=1}^{n} x_k \mathbf{a}_k$이므로, $T_A$는 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$의 일차결합 사상이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)에 의해 $T_A$가 단사인 것은 정확히 이 열이 $D$ 위에서 일차독립일 때이다. [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (1)의 (i)에 의해 이것은 정확히 $\iota(\mathbf{a}_1), \dots, \iota(\mathbf{a}_n)$이 $F$ 위에서 일차독립일 때이다. [[matrix-over-a-ring|가환환 위의 행렬]]의 (6)에 의해 $\iota(\mathbf{a}_k)$는 $\iota(A)$의 $k$번째 열이므로, [[determinant-over-a-field|체 위의 행렬식]]의 (4)의 (ㄴ)에 의해 이것은 정확히 $\det \iota(A) \ne 0$일 때이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)에 의해 $\det \iota(A) = \iota(\det A)$이고, $\iota$가 단사이고 $\iota(0) = 0$이므로 $\iota(\det A) \ne 0$인 것은 정확히 $\det A \ne 0$일 때이다.

2. *전사이면 가역.* 모든 $e_k$는 $\operatorname{Ran} T_A$에 들므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)에 의해 모든 $k$에서 $A\mathbf{b}_k = e_k$인 $D^n$의 원소의 열 $\mathbf{b}_1, \dots, \mathbf{b}_n$이 있다. 가환환 위의 행렬의 (3)에 의해 $k$번째 열이 $\mathbf{b}_k$인 $B \in M_{n \times n}(D)$가 있다. 행렬의 곱의 (1)에 의해 $AB$의 $k$번째 열은 $A\mathbf{b}_k = e_k$이고, 가환환 위의 행렬의 (4)에 의해 이것은 $I_n$의 $k$번째 열이므로 같은 항목의 (2)의 (ii)에 의해 $AB = I_n$이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (5)에 의해 $A$는 가역이다.

   *가역이면 전사.* 자유 가군 사이 준동형의 행렬의 (1)의 (iii)에 의해 $T_A \circ T_{A^{-1}} = T_{AA^{-1}} = T_{I_n}$은 항등함수이다. 따라서 모든 $y \in D^n$에서 $y = T_A(A^{-1}y)$이고 $T_A$는 전사이다.

3. 2와 정역 위의 가역행렬과 GLₙ의 (8)에 의해 $T_A$가 전사인 것은 정확히 $A \in GL_n(\mathbb{Z})$일 때, 곧 $\det A = \pm 1$일 때이다. 1과 함께 보면 $\det A$가 $0$도 $\pm 1$도 아닌 정수 행렬에서 $T_A$는 단사이지만 전사가 아니다.
:::

:::exercise[ℤ₂³을 제시하는 정수 행렬]
환 $\mathbb{Z}_2$ 위의 가군 $\mathbb{Z}_2^3$을 [[restriction-of-scalars|스칼라의 제한]]의 (6)의 $\eta : \mathbb{Z} \to \mathbb{Z}_2$를 따라 $\mathbb{Z}$-가군으로 본 것을 $M$이라 하고, $f_1, f_2, f_3$을 $\mathbb{Z}_2^3$의 표준기저라 하자.

1. $\mathbb{Z}$-가군 $M$을 생성하는 열의 길이는 $3$ 이상임을 보여라.
2. 자연수 $m$, $n$과 $A \in M_{m \times n}(\mathbb{Z})$가 $M$의 제시이면 $m \ge 3$임을 보여라.
3. $2I_3$이 $M$의 제시임을 보여라.
:::

:::solution
스칼라의 제한의 (6)에 의해 $\eta(q) = q \cdot [1]$이고, [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $q \cdot [1] = [q]$이다. [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}_2 = \{[0], [1]\} = \{\eta(0), \eta(1)\}$이므로 $\eta$는 전사이다. $M$의 스칼라배는 $q x = [q]x$이다.

1. $y_1, \dots, y_m$이 $\mathbb{Z}$-가군 $M$을 생성한다고 하자. $\eta$가 전사이므로 스칼라의 제한의 (2)의 (ii)에 의해 $\operatorname{span}_{\mathbb{Z}}(y_1, \dots, y_m) = \operatorname{span}_{\mathbb{Z}_2}(y_1, \dots, y_m)$이고, 따라서 이 열은 $\mathbb{Z}_2$-가군 $\mathbb{Z}_2^3$도 생성한다. [[integral-domain|정역]]의 (3)의 (ii)에 의해 $2$가 소수이므로 $\mathbb{Z}_2$는 정역이고, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (5)에 의해 $\mathbb{Z}_2^3$에는 길이 $3$인 기저 $f_1, f_2, f_3$이 있다. [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (2)의 (ii)에 의해 $3 \le m$이다.

2. $g : \operatorname{Coker} A \to M$이 동형사상이라 하자. [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (1)에 의해 길이 $m$인 열 $e_1 + K_A, \dots, e_m + K_A$는 $\operatorname{Coker} A$를 생성한다. [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $g$가 전사이므로 $g(e_1 + K_A), \dots, g(e_m + K_A)$는 $M$을 생성한다. 1에 의해 $m \ge 3$이다.

3. 여핵의 (3)을 $M$을 생성하는 열 $f_1, f_2, f_3$에 쓴다. 1의 첫 단계와 같이 이 열은 $\mathbb{Z}$-가군 $M$도 생성한다. $r \in \mathbb{Z}^3$이면
   $$
   \begin{aligned}
   &r_1 f_1 + r_2 f_2 + r_3 f_3 \\
   &\quad = \bigl([r_1], [r_2], [r_3]\bigr)
   \end{aligned}
   $$
   이고, 이것이 영원인 것은 정확히 모든 $j$에서 $[r_j] = [0]$, 곧 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 모든 $r_j$가 짝수일 때이다. 한편 $K_{2I_3}$은 $2I_3$의 열 $2e_1$, $2e_2$, $2e_3$이 생성한 부분가군이므로 정수 $a$, $b$, $c$에 대한 $(2a, 2b, 2c)$ 전체, 곧 모든 성분이 짝수인 $\mathbb{Z}^3$의 원소 전체이다. 두 집합이 같으므로 여핵의 (3)에 의해 $2I_3$은 $M$의 제시이다.
:::

:::exercise[행렬식이 같은 두 대각행렬]
$\mathbb{Z}$ 위의 $2 \times 2$ 행렬을 생각한다.

1. $\operatorname{diag}(3, 4)$와 $\operatorname{diag}(1, 12)$가 동치임을 기본 연산으로 보여라.
2. $\operatorname{diag}(2, 6)$은 $\operatorname{diag}(1, 12)$와 동치가 아님을 보여라. 세 행렬의 행렬식은 모두 $12$이다.
:::

:::solution
동치는 [[equivalent-matrices|동치인 행렬]]의 것이고, 기본행렬과 기본 연산은 [[elementary-matrix-over-a-ring|환 위의 기본행렬과 기본 행·열 연산]]의 것이다.

1. 기본행렬의 (1)과 (3)에 의해 다음 각 단계는 왼쪽에 곱하는 기본 행 연산이거나 오른쪽에 곱하는 기본 열 연산이다.
   - 오른쪽에 $R_{2,1}(1)$: 첫째 열에 둘째 열을 더해 $\begin{pmatrix} 3 & 0 \\ 4 & 4 \end{pmatrix}$.
   - 왼쪽에 $R_{2,1}(-1)$: 둘째 행에서 첫째 행을 빼 $\begin{pmatrix} 3 & 0 \\ 1 & 4 \end{pmatrix}$.
   - 왼쪽에 $R_{1,2}(-3)$: 첫째 행에서 둘째 행의 $3$배를 빼 $\begin{pmatrix} 0 & -12 \\ 1 & 4 \end{pmatrix}$.
   - 왼쪽에 $P_{1,2}$: 두 행을 맞바꿔 $\begin{pmatrix} 1 & 4 \\ 0 & -12 \end{pmatrix}$.
   - 오른쪽에 $R_{1,2}(-4)$: 둘째 열에서 첫째 열의 $4$배를 빼 $\begin{pmatrix} 1 & 0 \\ 0 & -12 \end{pmatrix}$.
   - 왼쪽에 $U_2(-1)$: 둘째 행에 $-1$을 곱해 $\operatorname{diag}(1, 12)$.

   곧 $E = U_2(-1)P_{1,2}R_{1,2}(-3)R_{2,1}(-1)$, $E' = R_{2,1}(1)R_{1,2}(-4)$로 두면 $\operatorname{diag}(1, 12) = E \operatorname{diag}(3, 4) E'$이다. 기본행렬의 (9)의 (i)에 의해 $E$와 $E'$은 기본행렬의 곱이므로, 동치인 행렬의 (3)에 의해 두 행렬은 동치이다.

2. 여핵과 $K_A$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이고, 소멸 아이디얼은 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이다. 두 행렬이 동치라면 여핵의 (4)에 의해 두 여핵은 동형이고, 순환 가군과 소멸 아이디얼의 (6)의 (iii)에 의해 소멸 아이디얼이 같아야 한다. 그렇지 않음을 보인다.

   *$6$은 $\operatorname{Coker} \operatorname{diag}(2, 6)$을 죽인다.* $K = K_{\operatorname{diag}(2, 6)}$은 열 $(2, 0)$, $(0, 6)$이 생성한 부분가군, 곧 정수 $a$, $b$에 대한 $(2a, 6b)$ 전체이다. $x \in \mathbb{Z}^2$이면 $6x = (2 \cdot 3x_1,\ 6x_2) \in K$이므로 $6(x + K) = 6x + K = K$이다.

   *$6$은 $\operatorname{Coker} \operatorname{diag}(1, 12)$를 죽이지 않는다.* $K' = K_{\operatorname{diag}(1, 12)}$는 정수 $a$, $b$에 대한 $(a, 12b)$ 전체이다. $12b = 6$이면 $2b = 1$이 되어야 하므로 그런 정수 $b$는 없고, $6e_2 = (0, 6) \notin K'$이다. 여핵의 (1)에 의해 $6(e_2 + K') = 6e_2 + K'$은 영원이 아니다.

   따라서 두 여핵의 소멸 아이디얼은 다르고, $\operatorname{diag}(2, 6)$과 $\operatorname{diag}(1, 12)$는 동치가 아니다. 동치인 행렬의 (1)에 의해 동치는 동치관계이므로, 1과 함께 보면 $\operatorname{diag}(2, 6)$은 $\operatorname{diag}(3, 4)$와도 동치가 아니다. 행렬식이 같아도 동치가 아닐 수 있다.
:::

:::exercise[행보다 열이 적은 행렬의 여핵]
$D$가 정역이고 $m$, $n$이 자연수이며 $A \in M_{m \times n}(D)$라 하자.

1. $n < m$이면 $\operatorname{Coker} A$는 영가군이 아님을 보여라.
2. $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} \in M_{2 \times 3}(D)$이면 $\operatorname{Coker} A$는 영가군임을 보여라.
:::

:::solution
여핵과 $K_A$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다.

1. $\operatorname{Coker} A$가 영가군이라 하자. 그러면 모든 $x \in D^m$에서 $x + K_A$는 영원이므로, 여핵의 (1)에 의해 $x \in \operatorname{span}_D(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다. 곧 길이 $n$인 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$이 $D^m$을 생성한다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (5)에 의해 $D^m$에는 길이 $m$인 기저가 있으므로, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (2)의 (ii)에 의해 $m \le n$이다. 이것은 $n < m$에 어긋난다.

2. $A$의 처음 두 열은 [[matrix-over-a-ring|가환환 위의 행렬]]의 (4)에 의해 $I_2$의 두 열과 같고, 마지막 열은 $0$이다. 여핵의 (6)에 의해 $\operatorname{Coker} A = \operatorname{Coker} I_2$이고, 여핵의 (5)의 (iii)에 의해 이것은 영가군이다. 따라서 $n \ge m$이면 여핵이 영가군일 수 있고, 1의 결론에는 $n < m$이라는 가정이 필요하다.
:::
