---
title: 대각우세 행렬과 게르슈고린 원판
title_en: Strictly Diagonally Dominant Matrices and Gershgorin Discs
aliases: [강한 대각우세 행렬, 대각우세, 게르슈고린 정리, 게르쉬고린 원판 정리, strictly diagonally dominant matrix, Gershgorin circle theorem, Gershgorin disc]
kind: definition
field: linear-algebra
msc: ["15B99", "15A42", "65F05"]
level: undergrad
summary: "행마다 대각성분의 절댓값이 나머지 성분의 절댓값의 합보다 큰 실행렬이나 복소 행렬을 강한 대각우세라 한다. 이런 행렬이 가역이라는 것과 방정식 Ax = b 의 해의 성분을 b 의 성분으로 누르는 어림을 증명한다. 그 대우로 고윳값이 대각성분을 중심으로 하는 원판들 가운데 하나에 든다는 게르슈고린의 정리를 얻고, 대각성분이 양수인 대칭행렬이면 양의 정부호라는 것을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, maximum-of-finite-set, finite-sum-of-reals, linearity-and-order-of-finite-sums, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, complex-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, self-adjoint-map, positive-definite-matrix]
sources:
  - ref: dionne-numerical-analysis
    loc: "Cubic Spline Interpolation 절의 Existence of Interpolants 소절, interpolation_B.tex:656–681, Gerschgorin's Theorem 소절, eigenvalues_A.tex:434–520, 정의 solve_equ_B.tex:886–897, 정리 898–903"
    checked: original
    note: "강한 대각우세 행렬이 가역이라는 것과, 고윳값이 원판들의 합집합에 든다는 정리를 증명한다. 출처의 정리는 서로 떨어진 원판의 묶음마다 고윳값의 개수를 세는 문장도 담는데, 그 증명은 고윳값이 행렬에 연속으로 따른다는 것을 쓴다. 이 항목은 앞의 문장만 싣는다. solve_equ_B.tex:898–903 의 정리는 강한 대각우세이면 야코비 방법과 가우스–자이델 방법이 수렴한다는 것이다."
  - ref: mathlib4-numerical-analysis
    loc: "eigenvalue_mem_ball, det_ne_zero_of_sum_row_lt_diag, det_ne_zero_of_sum_col_lt_diag, Mathlib/LinearAlgebra/Matrix/Gershgorin.lean:30, 63, 73"
    checked: original
    note: "게르슈고린의 정리를 먼저 증명하고 거기서 행과 열의 대각우세 행렬의 행렬식이 0 이 아니라는 것을 얻는다. 이 항목은 (1)의 어림에서 가역을 얻고 게르슈고린의 정리를 그 뒤에 둔다."
  - ref: vaes-numerical-analysis
    loc: "선형계의 연습문제, notes/mainmatter/linear_equations/linear_exercises.typ:103–106, 대각우세의 정의 notes/mainmatter/linear_equations/linear_iterative.typ:118–124, Jacobi's method 절 같은 파일:245–250"
    checked: original
    note: "대각우세 행렬이 가역임을 보이라는 연습문제가 있다. 출처의 정의는 등호를 허락하는 부등식이고, 그 정의로는 반례 '등호가 되는 행렬'이 있다. 이 항목은 등호를 뺀 부등식으로 정한다. linear_iterative.typ:245–250 은 야코비 방법의 수렴을 보이면서 어떤 행렬이 대각우세라 가역이라는 것을 이 연습문제를 가리켜 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. $F^n$, $M_{n \times n}(F)$, 성분 $a_{j,k}$, 대각성분, 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬의 곱과 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. $|\cdot|$는 $F = \mathbb{R}$이면 [[absolute-value|실수의 절댓값]], $F = \mathbb{C}$이면 [[modulus-of-complex-number|복소수의 절댓값]]이다. $x \in F^n$이면 $\max_j |x_j|$는 $|x_1|, \dots, |x_n|$ 가운데 가장 큰 수이다([[maximum-of-finite-set|유한집합의 최댓값]]).

$A \in M_{n \times n}(F)$와 $1 \le j \le n$인 $j$에 대하여
$$
R_j(A) = \sum_{\substack{k = 1 \\ k \ne j}}^{n} |a_{j,k}|
$$
로 쓴다. 오른쪽은 $k = j$인 항을 $0$으로 둔 합이고, $n = 1$이면 $0$이다. $R_j(A)$는 $j$번째 행에서 대각성분이 아닌 성분의 절댓값의 합이다.

**강한 대각우세.** 모든 $j$에서 $R_j(A) < |a_{j,j}|$일 때 $A$가 **강한 대각우세**(strictly diagonally dominant)라 한다. $A^T$가 강한 대각우세이면, 곧 열마다 같은 조건이 성립하면 $A$가 **열에 대하여 강한 대각우세**라 한다.

다음이 성립한다. $A \in M_{n \times n}(F)$이다.

1. (해의 어림) $A$가 강한 대각우세이고 $d$가 $|a_{j,j}| - R_j(A)$($1 \le j \le n$) 가운데 가장 작은 수이면 $d > 0$이고, 모든 $x \in F^n$에서
   $$
   \max_j |x_j| \le \frac{1}{d}\,\max_j |(Ax)_j|
   $$
   이다.
2. (가역) $A$가 강한 대각우세이거나 열에 대하여 강한 대각우세이면 $A$는 가역이다. $A$가 강한 대각우세이고 $d$가 (1)의 수이면 모든 $b \in F^n$에서 $Ax = b$인 $x \in F^n$이 정확히 하나 있고 $\max_j |x_j| \le d^{-1}\max_j |b_j|$이다.
3. (**게르슈고린의 정리**, Gershgorin circle theorem) $\lambda \in F$가 $A$의 고윳값이면 $|\lambda - a_{j,j}| \le R_j(A)$인 $j$가 있다. 또 $|\lambda - a_{k,k}| \le R_k(A^T)$인 $k$도 있다. $F = \mathbb{C}$일 때 집합 $\{z \in \mathbb{C} : |z - a_{j,j}| \le R_j(A)\}$를 $A$의 $j$번째 **게르슈고린 원판**(Gershgorin disc)이라 한다. $R_j(A) = 0$이면 이 집합은 한 점 $a_{j,j}$이다.
4. (양의 정부호) $F = \mathbb{R}$이고 $A$가 [[self-adjoint-map|대칭행렬]]이며 강한 대각우세이고 모든 대각성분이 양수이면 $A$는 [[positive-definite-matrix|양의 정부호]]이고, 모든 고윳값은 (1)의 $d$ 이상이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, $A = (a_{j,k}) \in M_{n \times n}(F)$, and $R_j(A) = \sum_{k \ne j}|a_{j,k}|$. The matrix $A$ is **strictly diagonally dominant** if $R_j(A) < |a_{j,j}|$ for every $j$; it is strictly diagonally dominant by columns if $A^T$ is strictly diagonally dominant.

1. If $A$ is strictly diagonally dominant and $d = \min_j(|a_{j,j}| - R_j(A))$, then $d > 0$ and $\max_j|x_j| \le d^{-1}\max_j|(Ax)_j|$ for all $x \in F^n$.
2. If $A$ is strictly diagonally dominant, by rows or by columns, then $A$ is invertible. In the row case $Ax = b$ has exactly one solution, and it satisfies $\max_j|x_j| \le d^{-1}\max_j|b_j|$.
3. (**Gershgorin circle theorem**) If $\lambda \in F$ is an eigenvalue of $A$, then $|\lambda - a_{j,j}| \le R_j(A)$ for some $j$, and $|\lambda - a_{k,k}| \le R_k(A^T)$ for some $k$.
4. If $A$ is a real symmetric strictly diagonally dominant matrix with positive diagonal entries, then $A$ is positive definite and all its eigenvalues are at least $d$.
:::

## 직관

연립방정식의 $j$번째 식에서 $x_j$의 계수가 나머지 계수를 모두 합한 것보다 크면, 그 식은 거의 $x_j$ 하나의 식처럼 움직입니다. $x$의 성분 가운데 절댓값이 가장 큰 $x_j$를 골라 $j$번째 식을 보면, 나머지 항이 모두 힘을 합해도 $a_{j,j}x_j$를 지울 수 없습니다. 그래서 $x \ne 0$이면 $Ax \ne 0$이고, $A$는 가역입니다.

이 논법은 남는 양까지 알려 줍니다. 지우고 남은 것이 적어도 $d\max_j|x_j|$이므로 $x$의 크기를 $Ax$의 크기로 누를 수 있습니다.

게르슈고린의 정리는 같은 말을 뒤집은 것입니다. $\lambda$가 대각성분 모두에서 멀리 있으면 $A - \lambda I_n$이 강한 대각우세가 되어 가역이고, $\lambda$는 고윳값이 아닙니다. 그러니 고윳값은 대각성분 가운데 하나의 가까이에 있어야 합니다.

## 성질의 증명

:::idea
$x$의 성분 가운데 절댓값이 가장 큰 것의 번호 $j$를 잡고 $Ax$의 $j$번째 성분을 봅니다. 나머지는 이 어림을 $A$와 $A - \lambda I_n$에 쓴 것입니다.
:::

:::hint
$|a_{j,j}x_j| \le |(Ax)_j| + \sum_{k \ne j} |a_{j,k}x_k|$에서 $|x_k| \le |x_j|$를 쓰세요.
:::

:::proof
실수와 복소수에서 $|zw| = |z||w|$이고 유한 합의 절댓값은 절댓값의 합 이하이다([[absolute-value|절댓값]]의 (4), [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5), 복소수의 절댓값의 (3), [[complex-finite-sum|복소수의 유한 합]]의 (7)). 삼각부등식도 두 경우에 모두 성립한다([[triangle-inequality|삼각부등식]]의 (1), [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)).

**1의 증명.** $d$는 유한 개의 양수 가운데 가장 작은 수이므로 양수이다. $x \in F^n$이고 $\mu = \max_j |x_j|$라 하자. $|x_j| = \mu$인 $j$가 있다. $a_{j,j}x_j = (Ax)_j - \sum_{k \ne j} a_{j,k}x_k$이므로
$$
\begin{aligned}
|a_{j,j}|\,\mu &\le |(Ax)_j| + \sum_{k \ne j} |a_{j,k}|\,|x_k| \\
&\le |(Ax)_j| + R_j(A)\,\mu
\end{aligned}
$$
이다. 따라서 $d\mu \le (|a_{j,j}| - R_j(A))\,\mu \le |(Ax)_j| \le \max_i |(Ax)_i|$이다.

**2의 증명.** $A$가 강한 대각우세이고 $Ax = 0$이면 (1)에 의해 $\max_j |x_j| \le 0$이므로 $x = 0$이다. 체 위의 가역행렬의 (4)에 의해 $A$는 가역이다. 열에 대하여 강한 대각우세이면 $A^T$가 가역이고, 체 위의 가역행렬의 (5)의 (iv)에 의해 $A = (A^T)^T$도 가역이다. $A$가 가역이면 $Ax = b$인 $x$는 $A^{-1}b$ 하나이고, 어림은 (1)에 $Ax = b$를 넣은 것이다.

**3의 증명.** $\lambda$가 고윳값이면 체 위의 고윳값과 대각화의 (2)에 의해 $B = A - \lambda I_n$은 가역이 아니다. (2)에 의해 $B$는 강한 대각우세도 아니고 열에 대하여 강한 대각우세도 아니다. $B$의 대각성분은 $a_{j,j} - \lambda$이고 나머지 성분은 $A$의 것과 같으므로 $R_j(B) = R_j(A)$이고 $R_k(B^T) = R_k(A^T)$이다. 따라서 $|a_{j,j} - \lambda| \le R_j(A)$인 $j$와 $|a_{k,k} - \lambda| \le R_k(A^T)$인 $k$가 있다.

**4의 증명.** $\lambda \in \mathbb{R}$가 $A$의 고윳값이면 (3)에 의해 $|\lambda - a_{j,j}| \le R_j(A)$인 $j$가 있고, $a_{j,j} > 0$이므로
$$
\begin{aligned}
\lambda &\ge a_{j,j} - R_j(A) \\
&= |a_{j,j}| - R_j(A) \ge d > 0
\end{aligned}
$$
이다. 모든 고윳값이 양수이므로 양의 정부호 행렬의 (3)의 (i)에 의해 $A$는 양의 정부호이다. 그 항목의 고윳값은 체 위의 고윳값과 대각화의 (9)에 의해 여기의 것과 같다.
:::

## 예시와 반례

:::example[세 식의 해를 풀지 않고 누르기]
$$
A = \begin{pmatrix} 5 & -1 & 2 \\ 1 & 4 & 1 \\ 0 & 2 & -6 \end{pmatrix}
$$
이면 $R_1(A) = 3$, $R_2(A) = 2$, $R_3(A) = 2$이고 $|a_{j,j}| - R_j(A)$는 차례로 $2$, $2$, $4$이므로 $d = 2$입니다. 성분의 절댓값이 모두 $1$ 이하인 $b$이면 $Ax = b$의 해의 성분은 모두 절댓값이 $\frac{1}{2}$ 이하입니다. 해를 구하지 않고 알 수 있습니다.
:::

:::example[대각행렬과 1 × 1 행렬]
대각행렬에서는 모든 $R_j(A) = 0$입니다. 강한 대각우세라는 것은 대각성분이 모두 $0$이 아니라는 말이고, 게르슈고린 원판은 대각성분 한 점씩입니다. $n = 1$이고 $A = \begin{pmatrix} a \end{pmatrix}$이면 (1)의 $d$는 $|a|$입니다.
:::

:::counterexample[등호가 되는 행렬]
$\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$은 행마다 $R_j(A) = |a_{j,j}|$입니다. 두 열이 같으므로 가역이 아닙니다. 정의의 부등식에 등호를 허락하면 (2)는 거짓이 됩니다.
:::

:::counterexample[가역이지만 대각우세가 아닌 행렬]
$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 가역이지만 대각성분이 $0$이어서 강한 대각우세가 아닙니다. (2)의 역은 성립하지 않습니다.
:::

:::counterexample[대각성분에 음수가 있는 대칭행렬]
$\begin{pmatrix} 2 & 1 \\ 1 & -2 \end{pmatrix}$는 대칭이고 강한 대각우세이지만 고윳값이 $\sqrt{5}$와 $-\sqrt{5}$여서 양의 정부호가 아닙니다. (4)에서 대각성분이 양수라는 가정이 필요합니다.
:::

## 확인 질문

:::check[게르슈고린 원판마다 고윳값이 하나씩 드는가?]
그렇지 않습니다. (3)은 고윳값마다 원판이 있다는 말이지 원판마다 고윳값이 있다는 말이 아닙니다. $\begin{pmatrix} 0 & 1 \\ -4 & 0 \end{pmatrix}$의 원판은 둘 다 중심이 $0$이고 반지름이 $1$과 $4$입니다. 복소 고윳값은 $2i$와 $-2i$이므로 반지름이 $1$인 원판에는 고윳값이 없습니다.
:::

:::check[행으로는 대각우세가 아니고 열로는 대각우세인 행렬이 있는가?]
있습니다. $\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$는 첫째 행에서 $2 < 3$이어서 강한 대각우세가 아니지만, 열에서는 $1 < 2$이고 $3 < 4$입니다. 그래서 (2)에 의해 가역입니다. 행렬식은 $5$입니다.
:::
