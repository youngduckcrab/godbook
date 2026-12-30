---
title: 정수 형식을 소수마다 대각화하기
title_en: Diagonalizing Integral Forms One Prime at a Time
aliases: [소수마다 대각화하기, 2 에서의 이차형식의 블록 분해, diagonalization over the localization at p, block decomposition at two]
kind: lemma
field: number-theory
msc: ["11E08", "11E12"]
level: undergrad
summary: "분모가 p 로 나누어떨어지지 않는 유리수를 성분으로 갖는 대칭행렬의 행렬식에서 p 의 지수가 0 이면, 홀수 소수 p 에서는 p 의 지수가 0 인 수로 대각화된다. p = 2 이고 대각성분이 모두 2 의 배수이며 양의 정부호이면 크기가 짝수이고 2 × 2 블록으로 쪼개진다. 두 경우의 대각형과 행렬식을 구한다."
proof: full
requires: [prime-number, even-and-odd, mathematical-induction, strong-induction, exponent-of-a-prime-in-a-rational-number, rational-numbers-field, subring, matrix-over-a-ring, matrix-product-over-a-ring, determinant, determinant-over-a-commutative-ring, determinant-of-product, invertible-matrix-over-a-field, block-triangular-determinant, positive-definite-matrix, quadratic-form-over-a-field, nondegenerate-quadratic-form, equivalent-quadratic-forms, orthogonality-for-a-quadratic-form, diagonalization-of-quadratic-forms]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.6–7"
    checked: original
    note: "짝수 유니모듈러 격자의 차원이 8 의 배수라는 사실을 세타 급수로 설명하는 곳이다. 이 사이트는 같은 사실을 이차형식의 하세 불변량으로 증명하고, 이 항목은 그 증명에 쓰는 행렬의 계산이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "5.2절 Orthogonal decomposition of lattices over valuation rings, Theorem 5.10, p.65–66, Corollary 5.11, p.66"
    checked: original
    note: "값매김환(valuation ring) 위의 격자가 계수 1 또는 2 인 모듈러 격자의 직교합으로 나뉘고, 2 가 가역원이면 직교기저가 있다는 정리이다. 홀수인 소수의 (1)과 소수 2 의 (2)가 이 두 경우와 견줄 수 있다. 이 항목은 유리수 안의 환 R_p 에서 행렬로 계산하고, 2 × 2 블록의 행렬식까지 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $p$는 [[prime-number|소수]]이다. $R_p$와 $p^k R_p$는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 것이다. 곧 $R_p$는 $0$과, $p$의 지수가 $0$ 이상인 유리수로 이루어진 $\mathbb{Q}$의 부분환이다. $A$는 성분이 모두 $R_p$에 속하는 $n \times n$ 대칭행렬이고, $\det A \ne 0$이며 $\det A$에서 $p$의 지수는 $0$이라 하자. $q_A$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 $\mathbb{Q}^n$ 위의 이차형식이다. 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]의 것이고 모두 $\mathbb{Q}$ 위에서 본다. 양의 정부호는 $A$를 실행렬로 볼 때 [[positive-definite-matrix|양의 정부호 행렬]]의 뜻이다.

다음이 성립한다.

1. (홀수인 소수) $p$가 홀수이면, $p$의 지수가 $0$인 유리수 $a_1, \dots, a_n$이 있어 $q_A$는 $\mathsf{q}[a_1, \dots, a_n]$과 동치이고
   $$
   a_1 a_2 \cdots a_n = \det A
   $$
   이다.
2. ($p = 2$) $p = 2$이고 $A$의 대각성분이 모두 $2R_2$에 속하며 $A$가 양의 정부호라 하자. 그러면 $n = 2k$인 자연수 $k$와, $1 \le i \le k$마다 다음을 만족하는 $a_i, b_i, c_i \in R_2$가 있다. $d_i = 4a_i c_i - b_i^2$으로 쓴다.
   - (i) $a_i > 0$이고 $d_i > 0$이며, $b_i$와 $d_i$에서 $2$의 지수는 $0$이다.
   - (ii) $q_A$는 다음 대각형과 동치이다.
     $$
     \begin{aligned}
     \mathsf{q}[&2a_1, 2a_1 d_1,\ 2a_2, 2a_2 d_2, \\
     &\dots,\ 2a_k, 2a_k d_k]
     \end{aligned}
     $$
   - (iii) $d_1 d_2 \cdots d_k = \det A$이다.
:::

:::english
$n$ is a natural number and $p$ is a prime. $R_p$ and $p^k R_p$ are those of (7) of the entry on the exponent of a prime in a rational number; that is, $R_p$ is the subring of $\mathbb{Q}$ consisting of $0$ and the rational numbers in which the exponent of $p$ is at least $0$. Let $A$ be a symmetric $n \times n$ matrix with all entries in $R_p$ such that $\det A \ne 0$ and the exponent of $p$ in $\det A$ is $0$. $q_A$ is the quadratic form on $\mathbb{Q}^n$ given by $A$. Diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ and equivalence are taken over $\mathbb{Q}$. Positive definiteness refers to $A$ regarded as a real matrix.

The following hold.

1. (Odd primes) If $p$ is odd, there are rational numbers $a_1, \dots, a_n$ in which the exponent of $p$ is $0$ such that $q_A$ is equivalent to $\mathsf{q}[a_1, \dots, a_n]$ and
   $$
   a_1 a_2 \cdots a_n = \det A.
   $$
2. ($p = 2$) Let $p = 2$, let all diagonal entries of $A$ belong to $2R_2$ and let $A$ be positive definite. Then there are a natural number $k$ with $n = 2k$ and, for each $1 \le i \le k$, elements $a_i, b_i, c_i \in R_2$ satisfying the following. Write $d_i = 4a_i c_i - b_i^2$.
   - (i) $a_i > 0$ and $d_i > 0$, and the exponent of $2$ in $b_i$ and in $d_i$ is $0$.
   - (ii) $q_A$ is equivalent to the diagonal form
     $$
     \begin{aligned}
     \mathsf{q}[&2a_1, 2a_1 d_1,\ 2a_2, 2a_2 d_2, \\
     &\dots,\ 2a_k, 2a_k d_k].
     \end{aligned}
     $$
   - (iii) $d_1 d_2 \cdots d_k = \det A$.
:::

## 직관

이차형식을 완전제곱으로 고칠 때마다 대각성분으로 나누게 됩니다. $\mathbb{Q}$에서는 $0$이 아니기만 하면 되지만, 여기서는 한 소수 $p$를 정해 놓고 분모에 $p$가 새로 생기지 않게 하려고 합니다. $p$의 지수가 $0$인 수로만 나누면 됩니다. 행렬식의 지수가 $0$이라는 가정은 그런 수가 행렬 안에 적어도 하나 있다는 것을 보장합니다.

$p$가 홀수이면 그런 수를 언제나 대각선으로 옮길 수 있습니다. 대각성분이 모두 $p$의 배수여도, 대각선 밖의 $a_{ij}$를 쓰면 $e_i + e_j$에서의 값이 $a_{ii} + a_{jj} + 2a_{ij}$가 되고 $2$는 $p$로 나누어떨어지지 않기 때문입니다.

$p = 2$에서는 바로 이 $2$가 방해합니다. 대각성분이 모두 $2$의 배수이면 어떤 정수 벡터에서도 값이 $2$의 배수이므로, 지수가 $0$인 대각성분은 만들 수 없습니다. 그 대신 대각선 밖의 지수가 $0$인 수 $b$를 가운데 두고 $2 \times 2$ 블록을 통째로 떼어 냅니다. 블록이 두 칸씩 떨어져 나가므로 크기가 짝수여야 한다는 결론도 함께 나옵니다.

## 증명

:::idea
$R_p$의 원소를 성분으로 갖고 행렬식이 $1$이나 $-1$인 $S$로 $A$를 $S^T A S$로 바꾸며, 지수가 $0$인 대각성분이나 지수가 $0$인 $2 \times 2$ 블록을 하나씩 떼어 냅니다. 크기에 대한 귀납법을 씁니다.
:::

:::hint
$A$의 성분이 모두 $pR_p$에 속하면 $\det A$는 어디에 속합니까?
:::

:::hint
왼쪽 위 블록 $P$가 가역이면 $\begin{pmatrix} I & -P^{-1}N \\ O & I \end{pmatrix}$으로 $A$의 나머지 두 블록을 지울 수 있습니다. 남는 블록의 대각성분을 $p = 2$일 때 적어 보십시오.
:::

:::proof
"지수 ($n$)"은 [[exponent-of-a-prime-in-a-rational-number]]의 번호이다. $p$의 지수가 $0$인 유리수를 이 증명에서 단위라 부르자. 단위의 역수와 곱은 단위이고(지수 (3)), 단위와 $pR_p$의 원소의 합은 단위이다(지수 (4)의 (ii)). $R_p$의 원소는 단위이거나 $pR_p$의 원소이다(지수 (7)의 (ii)).

**준비.** (가) 성분이 $R_p$에 속하는 정사각행렬의 행렬식은 $R_p$에 속한다. $R_p$는 부분환이고 행렬식은 첫째 열 전개로 성분의 합과 곱으로 적히기 때문이다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2)). 첫째 열의 성분이 모두 $pR_p$에 속하면 행렬식은 $pR_p$에 속한다. 그러므로 $\det A$가 단위이면 $A$의 성분 가운데 단위가 있다.

(나) 성분이 $R_p$에 속하고 행렬식이 $1$이나 $-1$인 $n \times n$ 행렬 $S$를 이 증명에서 허용되는 행렬이라 부르자. 허용되는 행렬의 곱은 허용되는 행렬이다. $S$가 허용되는 행렬이면 $S^T A S$도 성분이 $R_p$에 속하는 대칭행렬이고, $\det(S^T A S) = (\det S)^2 \det A = \det A$이며, $q_{S^T A S}$는 $q_A$와 동치이다([[equivalent-quadratic-forms|이차형식의 동치]]의 (5)의 (i), (6)). $A$가 양의 정부호이면 $y \ne 0$에서 $q_{S^T A S}(y) = q_A(Sy) > 0$이므로 $S^T A S$도 양의 정부호이다.

(다) 단위행렬의 열의 순서를 바꾼 행렬은 허용되는 행렬이다. 그것으로 $A$를 바꾸면 행과 열의 번호가 같은 방법으로 바뀌므로 대각성분은 대각성분으로 간다. $i \ne j$일 때 단위행렬의 $i$번째 열 $e_i$를 $e_i + e_j$로 바꾼 행렬은 행렬식이 $1$이므로 허용되는 행렬이고, 그것으로 바꾼 행렬의 $(i, i)$ 성분은 $a_{ii} + a_{jj} + 2a_{ij}$이다.

(라) $1 \le g < n$이고 $A = \begin{pmatrix} P & N \\ N^T & A' \end{pmatrix}$이며 $P$는 $g \times g$ 행렬이고 $\det P \ne 0$이라 하자. $P^{-1}$의 성분이 $R_p$에 속하면 $S = \begin{pmatrix} I_g & -P^{-1}N \\ O & I_{n-g} \end{pmatrix}$은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (2)에 의해 허용되는 행렬이고, 같은 항목의 (1)의 (iii)으로 곱하면
$$
\begin{gathered}
S^T A S = \begin{pmatrix} P & O \\ O & A_1 \end{pmatrix}, \\
A_1 = A' - N^T P^{-1} N
\end{gathered}
$$
이다. $A_1$은 성분이 $R_p$에 속하는 대칭행렬이고, 같은 항목의 (4)에 의해 $\det A = \det P \cdot \det A_1$이다. 유리수 행렬의 행렬식은 실행렬로 보아도 같으므로([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4), (5)) 그 항목을 쓸 수 있다.

(마) (라)에서 처음 $g$개의 표준기저 벡터가 생성하는 부분공간과 나머지가 생성하는 부분공간은 $q_{S^T A S}$에 관하여 직교하고, 각각으로 제한한 형식의 대칭행렬은 $P$와 $A_1$이다. 그러므로 $q_P$와 $q_{A_1}$이 각각 $\mathsf{q}[u_1, \dots, u_g]$, $\mathsf{q}[v_1, \dots, v_{n-g}]$과 동치이면, [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (5)의 (i)에 의해 $q_A$는 $\mathsf{q}[u_1, \dots, u_g, v_1, \dots, v_{n-g}]$과 동치이다.

**1의 증명.** $n$에 대한 귀납법을 쓴다. $n = 1$이면 $a_1 = \det A$로 둔다. $n \ge 2$이고 $n - 1$에서 성립한다고 하자. $A$의 대각성분 가운데 단위가 없으면 (가)에 의해 $i \ne j$이고 단위인 $a_{ij}$가 있다. $p$가 홀수이므로 $2$는 단위이고, $2a_{ij}$는 단위이며 $a_{ii} + a_{jj} \in pR_p$이다. 따라서 (다)의 둘째 행렬로 바꾸면 $(i, i)$ 성분이 단위가 된다. (다)의 첫째 행렬로 그것을 첫째 자리로 옮긴다. (나)에 의해 처음부터 $a_{11}$이 단위라고 해도 된다.

$a_1 = a_{11}$로 두고 (라)를 $g = 1$, $P = (a_1)$로 쓴다. $1/a_1 \in R_p$이므로 쓸 수 있고, $\det A_1 = \det A / a_1$은 단위이다. 귀납 가정에 의해 $q_{A_1}$은 단위 $a_2, \dots, a_n$에 대한 $\mathsf{q}[a_2, \dots, a_n]$과 동치이고 $a_2 \cdots a_n = \det A_1$이다. (마)에 의해 $q_A$는 $\mathsf{q}[a_1, \dots, a_n]$과 동치이고 $a_1 \cdots a_n = \det A$이다.

**2의 증명.** $n$에 대한 강한 귀납법을 쓴다. $n$보다 작은 크기에서 성립한다고 하자.

$n = 1$이면 $\det A = a_{11} \in 2R_2$이므로 $\det A$가 단위라는 가정에 어긋난다. 곧 $n = 1$이면 가정을 만족하는 $A$가 없다.

$n \ge 2$라 하자. 대각성분은 단위가 아니므로 (가)에 의해 $i \ne j$이고 단위인 $a_{ij}$가 있다. (다)의 첫째 행렬로 그것을 $(1, 2)$ 자리로 옮긴다. 대각성분은 여전히 모두 $2R_2$에 속하고, (나)에 의해 양의 정부호라는 것과 행렬식도 그대로이다. 그러므로 왼쪽 위 $2 \times 2$ 블록은 $a, b, c \in R_2$이고 $b$가 단위인
$$
P = \begin{pmatrix} 2a & b \\ b & 2c \end{pmatrix}
$$
이다. $d = \det P = 4ac - b^2$으로 두면 $4ac \in 2R_2$이고 $b^2$은 단위이므로 $d$는 단위이다. $x = (x_1, x_2, 0, \dots, 0)$에서의 $q_A(x)$의 값은 $q_P(x_1, x_2)$이므로 $P$는 양의 정부호이다. 따라서 $2a = q_P(1, 0) > 0$이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 $d > 0$이다. $q_P$는 $(1, 0)$에서 $0$이 아닌 값 $2a$를 가지므로, 이차형식의 대각화의 (3)의 (ii)에 의해 $q_P$는 $\mathsf{q}[2a, 2ad]$와 동치이다.

$n = 2$이면 $k = 1$, $a_1 = a$, $b_1 = b$, $c_1 = c$로 끝난다.

$n \ge 3$이라 하자. $P^{-1} = \frac{1}{d}\begin{pmatrix} 2c & -b \\ -b & 2a \end{pmatrix}$의 성분은 $R_2$에 속하므로 (라)를 $g = 2$로 쓸 수 있다. $\det A_1 = \det A / d$는 단위이다. $N$의 $j$번째 열을 $(v_1, v_2)$라 하면 $A_1$의 $(j, j)$ 성분은 $A'$의 $(j, j)$ 성분에서
$$
\frac{2c v_1^2 - 2b v_1 v_2 + 2a v_2^2}{d}
$$
을 뺀 것이고 두 수는 모두 $2R_2$에 속한다. $y \ne 0$이면 $q_{A_1}(y)$는 $q_{S^T A S}$의 처음 두 좌표가 $0$이고 나머지가 $y$인 점에서의 값이므로 양수이다. 곧 $A_1$은 크기가 $n - 2$이고 (2)의 가정을 모두 만족한다.

귀납 가정에 의해 $n - 2$는 짝수이고 $n - 2 = 2(k - 1)$로 쓸 때 $A_1$에 대한 $a_i, b_i, c_i, d_i$($2 \le i \le k$)가 있다. $a_1 = a$, $b_1 = b$, $c_1 = c$로 두면 $d_1 = d$이고, (i)이 성립한다. (마)에 의해 (ii)가 성립하고, $d_1 (d_2 \cdots d_k) = d \det A_1 = \det A$이므로 (iii)이 성립한다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬 하나를 두 소수에서 보기]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$의 행렬식은 $3$입니다. $p = 5$에서 대각성분 $2$는 지수가 $0$이고, $q_A$는 $\mathsf{q}[2, \frac{3}{2}]$과 동치입니다. 두 계수에서 $5$의 지수는 $0$이고 곱은 $3$입니다. $p = 2$에서는 $a_1 = b_1 = c_1 = 1$이고 $d_1 = 3$이며, 대각형은 $\mathsf{q}[2, 6]$입니다. $6 = \frac{3}{2} \cdot 2^2$이므로 두 대각형은 동치입니다.
:::

:::example[대각성분이 모두 $p$의 배수인 경우]
$A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 $p = 3$이라 합시다. $e_1$을 $e_1 + e_2$로 바꾸면 행렬은 $\begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$이 되고, $q_A$는 $\mathsf{q}[2, -\frac{1}{2}]$과 동치입니다. 곱은 $-1 = \det A$입니다.
:::

:::counterexample[행렬식의 지수가 0 이 아니면]
$A = \begin{pmatrix} 3 \end{pmatrix}$이고 $p = 3$이면 $q_A$와 동치인 대각형 $\mathsf{q}[a]$는 $a = 3s^2$인 것뿐이고, $a$에서 $3$의 지수는 홀수입니다. (1)의 결론은 성립하지 않습니다.
:::

:::counterexample[(2)에서 대각성분의 조건을 빼면]
$A = I_3$은 양의 정부호이고 행렬식은 $1$이지만 크기가 홀수입니다. 대각성분 $1$이 $2R_2$에 속하지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명은 $p = 2$에서 어디가 성립하지 않는가?]
$2a_{ij}$가 단위라는 자리입니다. $p = 2$이면 $2a_{ij} \in 2R_2$이고, 대각성분이 모두 $2R_2$에 속하면 $a_{ii} + a_{jj} + 2a_{ij}$도 $2R_2$에 속합니다. 그래서 단위인 대각성분을 만들 수 없습니다.
:::

:::check[성분이 정수인 양의 정부호 대칭행렬의 대각성분이 모두 짝수이고 행렬식이 홀수이면 크기는 짝수인가?]
그렇습니다. 정수는 $R_2$의 원소이고, 짝수는 $2R_2$의 원소이며, 홀수에서 $2$의 지수는 $0$입니다. 그래서 (2)를 쓸 수 있습니다. 크기가 $2$인 $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이 그런 행렬입니다.
:::
