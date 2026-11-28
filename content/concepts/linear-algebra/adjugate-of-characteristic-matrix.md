---
title: A − xI 의 수반행렬
title_en: The Adjugate of A − xI
aliases: [특성행렬의 수반행렬, 수반행렬의 행렬 계수, adj(A − xI), adjugate of the characteristic matrix, adjugate of A − xI]
kind: theorem
field: linear-algebra
msc: ["15A15", "15A54"]
level: undergrad
summary: 2 × 2 이상의 정사각행렬 A 에 대하여 A − xI 의 수반행렬의 성분이 차수 n − 1 이하의 다항함수라는 것, 따라서 adj(A − xI) 를 x 의 거듭제곱과 상수 행렬 B_0, …, B_(n−1) 의 곱의 합으로 하나뿐인 방식으로 쓸 수 있다는 것을 증명한다. 수반행렬과의 곱이 특성다항식의 값의 단위행렬배라는 것과 계수 비교로 B_i 와 A 와 특성다항식의 계수 사이의 등식을 얻는다.
requires: [function, real-number-arithmetic, vector-space, vector-space-basic-properties, real-function-space, matrix, matrix-product, matrix-product-properties, power-of-a-real-number, minor-matrix, determinant, cofactor-expansion, adjugate-matrix, adjugate-formula, determinant-of-matrix-pencil, polynomial-function, coefficients-of-polynomial-function, characteristic-polynomial, characteristic-polynomial-2x2, diagonalizable, finite-sums-in-a-ring, matrix-with-polynomial-entries]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices, Lemma le:MatSatItsCharPoly 의 증명, src/jc/jc4.tex:394–463"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. 출처의 증명(jc4.tex:394–463)은 C = T − xI 로 두고 수반행렬과의 곱 adj(C)C = c(x)·I 를 쓴다(jc4.tex:406–413). 출처는 수반행렬을 'adjoint' 라 부른다(jc4.tex:407). 이 사이트의 '수반행렬'(adjugate)이고, 강의 '선형대수 3'의 수반사상과 다른 것이다. 출처는 'the entries of adj(C) are polynomials, each of degree at most n − 1 since the minors of a matrix drop a row and column' 한 문장(jc4.tex:418–420)으로 성분의 차수를 정하고, 행렬 계수로 다시 쓴 뒤 x^n, …, x^0 의 계수를 같다고 놓아 c_nI = −C_{n−1}, c_kI = −C_{k−1} + C_kT (1 ≤ k ≤ n − 1), c_0I = C_0T 를 얻는다(jc4.tex:430–442). 이 항목의 (3)의 (i)의 첫째 등식은 그 등식들과 같다(출처의 C_i 가 이 항목의 B_i 이다). 이 항목은 성분의 차수를 소행렬의 합과 성분이 일차식인 행렬의 행렬식으로 증명하고((1)), 계수 비교를 행렬 계수의 유일성으로 정당화하며, A 를 왼쪽에 곱한 등식과 A 와 B_i 가 교환된다는 것((3)의 (i)의 둘째 등식과 (ii)), B_0 = adj A 와 B_{n−1} = (−1)^{n−1}I_n 을 덧붙였다. 출처의 증명(jc4.tex:394–463)은 n = 1 을 따로 말하지 않는다."
  - ref: treil-linear-algebra-done-wrong
    loc: "3장 5절 Cofactor expansion 의 Example (Inverse of a polynomial matrix), p.94; 3장 5.2 Some applications of the cofactor formula for the inverse 의 Example (Inverting 2 × 2 matrices), pp.93–94"
    checked: original
    note: "출처 3장 5절(p.94)의 예는 성분이 변수 x 의 다항식인 행렬 A(x) 를 polynomial matrix 라 부르고, 여인수 공식에서 det A(x) 와 여인수가 다항식이라는 것을 써 역행렬의 성분이 유리식이라고 적는다. 성분이 다항함수인 행렬의 여인수가 다항함수라는 것을 쓰는 점에서 이 항목의 (1)과 같은 발상이다. 예시 '2 × 2 행렬의 행렬 계수'의 B_0 = adj A 는 출처 3장 5.2 의 Example (Inverting 2 × 2 matrices)(pp.93–94)가 2 × 2 행렬의 여인수행렬을 전치해 역행렬 공식 A^{−1} = (1/det A)(행이 (d, −b), (−c, a) 인 행렬)로 적는 것과 같은 행렬이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(케일리–해밀턴의 계수 비교 c_i I = AB_i − B_{i−1} 와 망원 합 통독, n = 1 과 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$n$이 $2$ 이상인 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. 소행렬 $M^{(j,k)}$는 [[minor-matrix|소행렬]], 여인수는 [[cofactor-expansion|여인수 전개]], 수반행렬 $\operatorname{adj} M$은 [[adjugate-matrix|여인수행렬과 수반행렬]]의 것이고, $p_A$는 [[characteristic-polynomial|특성다항식]]이다. $\mathcal{P}_d$와 $t^i$는 [[polynomial-function|다항함수]]의 것이고, $t^i$의 계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 것이다. 성분 함수와 행렬 계수, 합의 기호 $\sum$은 [[matrix-with-polynomial-entries|성분이 다항함수인 행렬과 행렬 계수]]의 것이다. $0 \le i \le n$에서 $c_i$를 $p_A$의 $t^i$의 계수라 한다.

실수 $x$마다 $A - xI_n$은 $n \times n$ 행렬이고 $n \ge 2$이므로 수반행렬 $\operatorname{adj}(A - xI_n)$이 정해진다. [[real-function-space|(G)]]에 의해 $x$에서의 값이 $\operatorname{adj}(A - xI_n)$인 함수 $\mathbb{R} \to M_{n \times n}$가 있다.

1. (여인수는 다항함수) 모든 실수 $x$와 $j, k \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &(A - xI_n)^{(j,k)} \\
   &\quad = A^{(j,k)} + x(-I_n)^{(j,k)}
   \end{aligned}
   $$
   이다. $x$에서의 값이 $A - xI_n$의 $(j, k)$ 여인수 $(-1)^{j+k} \det\bigl((A - xI_n)^{(j,k)}\bigr)$인 함수를 $q_{j,k}$라 하면 $q_{j,k} \in \mathcal{P}_{n-1}$이다. 따라서 $x$에서의 값이 $\operatorname{adj}(A - xI_n)$인 함수의 $(k, j)$ 성분 함수는 $q_{j,k}$이고, 모든 성분 함수가 $\mathcal{P}_{n-1}$에 든다.
2. (행렬 계수) 모든 실수 $x$에서
   $$
   \operatorname{adj}(A - xI_n) = \sum_{i=0}^{n-1} x^i B_i
   $$
   인 $n \times n$ 행렬 $B_0, \dots, B_{n-1}$이 정확히 하나 있다. $B_i$의 $(k, j)$ 성분은 $q_{j,k}$의 $t^i$의 계수이다. 특히 $B_0 = \operatorname{adj} A$이다.
3. (계수 비교) (2)의 $B_i$에 $B_{-1} = O$, $B_n = O$을 덧붙이자.
   - (i) $0 \le i \le n$인 모든 정수 $i$에서
     $$
     \begin{aligned}
     c_i I_n &= B_i A - B_{i-1} \\
     &= A B_i - B_{i-1}
     \end{aligned}
     $$
     이다. 곧 $c_0 I_n = B_0 A = A B_0$이고, $1 \le i \le n - 1$이면 $c_i I_n = B_i A - B_{i-1} = A B_i - B_{i-1}$이며, $c_n I_n = -B_{n-1}$이다.
   - (ii) $0 \le i \le n - 1$인 모든 $i$에서 $A B_i = B_i A$이다.
   - (iii) $B_{n-1} = (-1)^{n-1} I_n$이다.
:::

:::english
Let $n$ be a natural number with $n \ge 2$ and $A$ an $n \times n$ matrix. The minor $M^{(j,k)}$ is that of the entry on minor matrices, cofactors are those of the entry on cofactor expansion, the adjugate $\operatorname{adj} M$ is that of the entry on cofactor matrices and adjugates, and $p_A$ is the characteristic polynomial. $\mathcal{P}_d$ and $t^i$ are those of the entry on polynomial functions, and the coefficient of $t^i$ is that of the entry on coefficients and degree of a polynomial function. Entry functions, matrix coefficients and the summation symbol $\sum$ are those of the entry on matrices with polynomial entries and matrix coefficients. For $0 \le i \le n$ let $c_i$ be the coefficient of $t^i$ in $p_A$.

For each real number $x$, $A - xI_n$ is an $n \times n$ matrix and $n \ge 2$, so the adjugate $\operatorname{adj}(A - xI_n)$ is defined. By (G) there is a function $\mathbb{R} \to M_{n \times n}$ whose value at $x$ is $\operatorname{adj}(A - xI_n)$.

1. (Cofactors are polynomial functions) For every real number $x$ and $j, k \in \{1, \dots, n\}$,
   $$
   \begin{aligned}
   &(A - xI_n)^{(j,k)} \\
   &\quad = A^{(j,k)} + x(-I_n)^{(j,k)}.
   \end{aligned}
   $$
   If $q_{j,k}$ denotes the function whose value at $x$ is the $(j, k)$ cofactor $(-1)^{j+k} \det\bigl((A - xI_n)^{(j,k)}\bigr)$ of $A - xI_n$, then $q_{j,k} \in \mathcal{P}_{n-1}$. Hence the $(k, j)$ entry function of the function whose value at $x$ is $\operatorname{adj}(A - xI_n)$ is $q_{j,k}$, and every entry function lies in $\mathcal{P}_{n-1}$.
2. (Matrix coefficients) There is exactly one family of $n \times n$ matrices $B_0, \dots, B_{n-1}$ such that
   $$
   \operatorname{adj}(A - xI_n) = \sum_{i=0}^{n-1} x^i B_i
   $$
   for every real number $x$. The $(k, j)$ entry of $B_i$ is the coefficient of $t^i$ in $q_{j,k}$. In particular $B_0 = \operatorname{adj} A$.
3. (Comparing coefficients) Adjoin $B_{-1} = O$ and $B_n = O$ to the $B_i$ of (2).
   - (i) For every integer $i$ with $0 \le i \le n$,
     $$
     \begin{aligned}
     c_i I_n &= B_i A - B_{i-1} \\
     &= A B_i - B_{i-1}.
     \end{aligned}
     $$
     That is, $c_0 I_n = B_0 A = A B_0$; if $1 \le i \le n - 1$, then $c_i I_n = B_i A - B_{i-1} = A B_i - B_{i-1}$; and $c_n I_n = -B_{n-1}$.
   - (ii) $A B_i = B_i A$ for every $i$ with $0 \le i \le n - 1$.
   - (iii) $B_{n-1} = (-1)^{n-1} I_n$.
:::

## 직관

$\det(A - xI_n)$은 $x$의 다항함수이고, 그것을 단위행렬에 곱한 $p_A(x) I_n$은 [[adjugate-formula|수반행렬과 역행렬의 공식]]에 의해 $A - xI_n$과 그 수반행렬의 곱입니다. 수반행렬의 성분은 여인수, 곧 $A - xI_n$에서 행 하나와 열 하나를 지운 $(n - 1) \times (n - 1)$ 행렬의 행렬식에 부호를 붙인 것입니다. 지운 행렬도 성분이 많아야 일차식이므로 그 행렬식은 차수가 $n - 1$ 이하인 다항함수입니다((1)).

그러면 앞 항목의 방법으로 수반행렬을 $B_0 + xB_1 + \cdots + x^{n-1} B_{n-1}$처럼 행렬 계수로 다시 쓸 수 있고((2)), 등식 $\operatorname{adj}(A - xI_n)(A - xI_n) = p_A(x) I_n$의 두 변을 $x$의 거듭제곱마다 비교할 수 있습니다((3)). 왼쪽에서 $x^i$의 계수는 "$B_i$에 $A$를 곱한 것"에서 "한 칸 아래의 $B_{i-1}$"을 뺀 것이고, 오른쪽에서는 $c_i I_n$입니다. 이 등식들이 다음 항목에서 케일리–해밀턴 정리를 낳습니다.

$x = 0$을 넣으면 $\operatorname{adj} A = B_0$이 됩니다. 이 항목은 $n \ge 2$에서만 진술합니다. $1 \times 1$ 행렬에는 소행렬과 수반행렬이 정의되어 있지 않기 때문입니다.

## 증명

:::idea
소행렬은 합과 스칼라배를 보존하므로 $(A - xI_n)$의 소행렬은 "상수 행렬 $+\, x \times$ 상수 행렬" 꼴이고, 그 행렬식은 성분이 일차식인 행렬의 행렬식이라 차수 $n - 1$ 이하의 다항함수이다. 행렬 계수를 잡은 뒤 수반행렬 공식의 두 변을 앞 항목의 (4)와 (3)으로 행렬 계수의 합으로 쓰고 (2)로 비교한다.
:::

:::hint
$(-I_n)^{(j,k)}$는 $(n - 1) \times (n - 1)$ 행렬이고, [[determinant-of-matrix-pencil|성분이 일차식인 행렬의 행렬식]]의 (3)을 $n - 1$ 크기에서 쓴다.
:::

:::hint
$\operatorname{adj}(A - xI_n)(A - xI_n)$에 앞 항목의 (4)를 $C = -I_n$, $d = n - 1$로 쓰면 $x^i$의 계수는 $B_i A - B_{i-1}$이다.
:::

:::proof
**쓰는 사실.** "행렬 계수의 (n)"은 [[matrix-with-polynomial-entries|성분이 다항함수인 행렬과 행렬 계수]]의 (n)이다. 실수의 계산은 [[real-number-arithmetic]]의 것이고, (V…)와 (B…)는 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]을 $M_{n \times n}$에 쓴 것이다. 행렬 $M$에 대하여 [[matrix-product-properties|행렬 곱의 성질]]의 (3), (4)와 (B5)에 의해 $M(-I_n) = M((-1)I_n) = (-1)(MI_n) = -M$이고 같은 방식으로 $(-I_n)M = -M$이다. 이것을 (가)라 부른다.

**1의 증명.** [[characteristic-polynomial|특성다항식]]의 (1)에 의해 $A - xI_n = A + x(-I_n)$이고, [[minor-matrix|소행렬]]의 (7)에 의해 $(A + x(-I_n))^{(j,k)} = A^{(j,k)} + (x(-I_n))^{(j,k)} = A^{(j,k)} + x(-I_n)^{(j,k)}$이다. $n - 1$은 자연수이고 $A^{(j,k)}$, $(-I_n)^{(j,k)}$는 $(n - 1) \times (n - 1)$ 행렬이므로, [[determinant-of-matrix-pencil|성분이 일차식인 행렬의 행렬식]]의 (3)을 크기 $n - 1$, $B = A^{(j,k)}$, $C = (-I_n)^{(j,k)}$에 쓰면 $x$에서의 값이 $\det\bigl(A^{(j,k)} + x(-I_n)^{(j,k)}\bigr)$인 함수는 $\mathcal{P}_{n-1}$에 든다. $q_{j,k}$는 이 함수의 $(-1)^{j+k}$배이고([[power-of-a-real-number|실수의 거듭제곱]]), [[polynomial-function|다항함수]]의 (1)에 의해 $\mathcal{P}_{n-1}$은 부분공간이므로 $q_{j,k} \in \mathcal{P}_{n-1}$이다. [[adjugate-matrix|여인수행렬과 수반행렬]]의 정의에 의해 $\operatorname{adj}(A - xI_n)$의 $(k, j)$ 성분은 $A - xI_n$의 $(j, k)$ 여인수 $q_{j,k}(x)$이므로 $(k, j)$ 성분 함수는 $q_{j,k}$이다.

**2의 증명.** (1)에 의해 모든 성분 함수가 $\mathcal{P}_{n-1}$에 드므로, 행렬 계수의 (1)의 (ii)를 $d = n - 1$로 쓰면 $(k, j)$ 성분이 $q_{j,k}$의 $t^i$의 계수인 $B_i$에 대하여 모든 $x$에서 $\operatorname{adj}(A - xI_n) = \sum_{i=0}^{n-1} x^i B_i$이다. 행렬 계수의 (2)에 의해 이런 $B_0, \dots, B_{n-1}$은 하나뿐이다. $x = 0$을 넣으면, 특성다항식의 (1)의 $A - 0I_n = A + 0(-I_n)$과 (B3), (V3)에 의해 $A - 0I_n = A + O = A$이므로 왼쪽은 $\operatorname{adj} A$이다. 오른쪽은 실수의 거듭제곱의 정의와 그 항목의 (2)의 (iv)에 의해 $0^0 = 1$이고 $i \ge 1$이면 $0^i = 0$이므로, [[finite-sums-in-a-ring|환의 유한 합]]의 (2)(첫 항 떼기)와 (6)의 (iv), (B3), (V5)에 의해 $1B_0 + \sum_{i=1}^{n-1} 0B_i = B_0$이다.

**3의 증명.** (i) 실수 $x$를 고정하고 $M = A - xI_n$이라 하자. [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (1)을 $M$에 쓰면 $(\operatorname{adj} M)M = M(\operatorname{adj} M) = (\det M)I_n$이고, 특성다항식의 정의에 의해 $\det M = p_A(x)$이다. $M = A + x(-I_n)$이므로 행렬 계수의 (4)를 $C = -I_n$, $d = n - 1$, (2)의 $B_i$와 $B_{-1} = B_n = O$에 쓰고 (가)를 쓰면
$$
\begin{aligned}
(\operatorname{adj} M)M &= \sum_{i=0}^{n} x^i (B_i A - B_{i-1}), \\
M(\operatorname{adj} M) &= \sum_{i=0}^{n} x^i (A B_i - B_{i-1})
\end{aligned}
$$
이다. 한편 특성다항식의 (1)에 의해 $p_A \in \mathcal{P}_n$이므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)의 (iii)에 의해 $p_A = c_0 t^0 + \cdots + c_n t^n$이고, 행렬 계수의 (3)을 $u = p_A$, $C = I_n$에 쓰면 $p_A(x) I_n = \sum_{i=0}^{n} x^i (c_i I_n)$이다. 세 식은 모든 실수 $x$에서 같으므로 행렬 계수의 (2)를 $d = n$으로 쓰면 $0 \le i \le n$에서 $c_i I_n = B_i A - B_{i-1}$이고 $c_i I_n = A B_i - B_{i-1}$이다. $i = 0$에서는 $B_{-1} = O$이므로 (V3)에 의해 $c_0 I_n = B_0 A = AB_0$이고, $i = n$에서는 $B_n = O$이고 $OA = AO = O$(행렬 곱의 성질의 (3)과 (B3), $O = 0O$)이므로 $c_n I_n = -B_{n-1}$이다.

(ii) (i)의 두 등식에 의해 $B_i A - B_{i-1} = A B_i - B_{i-1}$이고, 두 변에 $B_{i-1}$을 더하면 (V2), (V3)과 (B2)에 의해 $B_i A = A B_i$이다.

(iii) 특성다항식의 (1)에 의해 $p_A$의 최고차계수는 $(-1)^n$이고 차수가 $n$이므로 $c_n = (-1)^n$이다. (i)에 의해 $B_{n-1} = -(c_n I_n) = (-c_n) I_n$이고((B9)), 실수의 거듭제곱의 정의에 의해 $-(-1)^n = (-1)^n (-1) = (-1)^{n+1}$이다. $n - 1 \ge 1$이므로 실수의 거듭제곱의 (2)의 (i)과 (1)에 의해 $(-1)^{n+1} = (-1)^{n-1}(-1)^2 = (-1)^{n-1}\bigl((-1)(-1)\bigr) = (-1)^{n-1}$이다.
:::

## 예시와 반례

:::example[2 × 2 행렬의 행렬 계수]
$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $A - xI_2 = \begin{pmatrix} a - x & b \\ c & d - x \end{pmatrix}$이고, [[adjugate-matrix|여인수행렬과 수반행렬]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{adj}(A - xI_2) &= \begin{pmatrix} d - x & -b \\ -c & a - x \end{pmatrix} \\
&= \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \\
&\quad + x \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 곧 $B_0 = \operatorname{adj} A$이고 $B_1 = -I_2 = (-1)^{2-1} I_2$입니다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $c_0 = ad - bc$, $c_1 = -(a + d)$, $c_2 = 1$입니다. (3)의 (i)을 확인하면 $B_0 A$의 성분은 $(1,1)$: $da - bc$, $(1,2)$: $db - bd = 0$, $(2,1)$: $-ca + ac = 0$, $(2,2)$: $-cb + ad$이므로 $B_0 A = (ad - bc) I_2 = c_0 I_2$이고, $B_1 A - B_0 = -A - \operatorname{adj} A = -\begin{pmatrix} a + d & 0 \\ 0 & a + d \end{pmatrix} = c_1 I_2$이며, $-B_1 = I_2 = c_2 I_2$입니다.
:::

:::remark[1 × 1 행렬]
$n = 1$이면 [[minor-matrix|소행렬]]과 수반행렬이 정의되어 있지 않으므로 이 항목의 진술은 없습니다. 이때 $p_A = a_{1,1} t^0 - t$이므로([[characteristic-polynomial|특성다항식]]의 (4)) $c_0 = a_{1,1}$, $c_1 = -1$이고, 다음 항목은 이 경우를 따로 다룹니다.
:::

## 확인 질문

:::check[$A = \operatorname{diag}(1, 2, 3)$일 때 (2)의 $B_0$, $B_1$, $B_2$는 무엇인가?]
$B_0 = \operatorname{diag}(6, 3, 2)$, $B_1 = \operatorname{diag}(-5, -4, -3)$, $B_2 = I_3$입니다. $A - xI_3 = \operatorname{diag}(1 - x, 2 - x, 3 - x)$의 $(j, j)$ 여인수는 나머지 두 대각성분의 곱이고, $j \ne k$이면 $(j, k)$ 소행렬에 성분이 모두 $0$인 행이 있어 여인수가 $0$입니다. 그래서 $\operatorname{adj}(A - xI_3) = \operatorname{diag}\bigl((2 - x)(3 - x), (1 - x)(3 - x), (1 - x)(2 - x)\bigr)$이고, $(2 - x)(3 - x) = 6 - 5x + x^2$ 같은 전개에서 계수를 모읍니다. $B_2 = (-1)^{3-1} I_3$은 (3)의 (iii)과 맞고, $p_A(x) = -x^3 + 6x^2 - 11x + 6$이므로 예컨대 $c_1 I_3 = B_1 A - B_0 = \operatorname{diag}(-5 - 6, -8 - 3, -9 - 2) = -11 I_3$입니다.
:::
