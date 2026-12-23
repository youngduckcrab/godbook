---
title: 야코비 방법과 가우스–자이델 방법
title_en: The Jacobi and Gauss–Seidel Methods
aliases: [야코비 방법, 가우스-자이델 방법, 가우스–자이델 방법, Jacobi method, Gauss–Seidel method, Gauss-Seidel method]
kind: theorem
field: numerical-analysis
msc: ["65F10"]
level: undergrad
summary: 연립일차방정식의 j번째 식을 j번째 미지수에 대하여 풀어 되풀이하는 두 방법이다. 야코비 방법은 앞 걸음의 값만 쓰고 가우스–자이델 방법은 새로 얻은 값을 곧바로 쓴다. 강한 대각우세 행렬에서는 두 방법이 모두 수렴하고 오차를 행 합의 비로 어림할 수 있다. 일반적으로는 한쪽만 수렴하는 행렬이 양쪽으로 모두 있다.
requires: [mathematical-induction, absolute-value, order-properties-of-reals, maximum-of-finite-set, modulus-of-complex-number, matrix, transpose, matrix-over-a-ring, invertible-matrix, invertible-matrix-over-a-field, eigenvalue-over-a-field, characteristic-polynomial-over-a-field, determinant-over-a-field, lp-space-on-a-set, induced-matrix-norm, strictly-diagonally-dominant-matrix, spectral-radius, splitting-iteration]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Jacobi's method; Gauss–Seidel's method, notes/mainmatter/linear_equations/linear_iterative.typ:202–285; Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:103–106, 210–214, 530–551"
    checked: original
    note: "행렬 꼴과 성분 꼴을 함께 적는다. 230–253 줄의 명제가 야코비 방법에서 행이나 열에 대하여 강한 대각우세이면 스펙트럼 반지름이 1 보다 작다는 것이고, 증명은 고윳값 λ 의 절댓값이 1 보다 큰 경우를 배제한 뒤 1 보다 작다고 맺는다. 절댓값이 1 인 경우도 같은 논법으로 배제되며, 이 항목의 (3)은 1 이상인 경우를 한꺼번에 다룬다. 가우스–자이델 방법의 같은 사실은 연습문제(210–214 줄)이다. 530–551 줄은 행에 대하여 강한 대각우세이면 야코비 방법의 반복 행렬의 최대 행 합이 1 보다 작다는 것((2))과, 위삼각인 2 × 2 행렬에서 야코비 방법을 몇 걸음 셈하는 것((4))이다."
  - ref: dionne-numerical-analysis
    loc: "Jacobi Iterative Method; Gauss-Seidel Iterative Method; Convergence of Iterative Methods, solve_equ_B.tex:385–606, 886–966; Exercises, solve_equ_B.tex:2558–2660"
    checked: original
    note: "출처는 A = D − L − U 로 써서 L, U 의 부호가 반대이다. 898–966 줄의 정리가 행에 대하여 강한 대각우세일 때 두 방법이 수렴한다는 것이고, 가우스–자이델 방법에서는 고윳값의 절댓값을 직접 어림한다. (2)의 가우스–자이델 부분은 행 번호에 대한 귀납으로 노름을 어림한다. 연습문제 2558–2629 줄과 2631–2660 줄은 위삼각행렬에서 두 방법이 유한 번에 끝난다는 것이다. (4)와 마지막 확인 질문의 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $A$는 대각성분 $a_{1,1}, \dots, a_{n,n}$이 모두 $0$이 아닌 $n \times n$ 실행렬이며 $b \in \mathbb{R}^n$이다. $A = D + L + U$로 쓴다. $D = \operatorname{diag}(a_{1,1}, \dots, a_{n,n})$이고, $L$은 $(j, k)$ 성분이 $k < j$이면 $a_{j,k}$, 아니면 $0$인 행렬, $U$는 $(j, k)$ 성분이 $k > j$이면 $a_{j,k}$, 아니면 $0$인 행렬이다. $D$와 $D + L$은 대각성분이 $0$이 아닌 대각행렬과 아래삼각행렬이므로 가역이다. 분리, 반복 행렬과 반복은 [[splitting-iteration|행렬의 분리로 만드는 반복법]]의 것, $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]], $\lVert \cdot \rVert_{\mathrm{row}}$는 [[induced-matrix-norm|유도 행렬 노름]]의 최대 행 합, $R_j(A) = \sum_{k \ne j} |a_{j,k}|$와 강한 대각우세는 [[strictly-diagonally-dominant-matrix|대각우세 행렬과 게르슈고린 원판]]의 것이다.

**두 방법.** 분리 $A = D - (-(L + U))$가 정하는 반복을 **야코비 방법**(Jacobi method)이라 하고, 분리 $A = (D + L) - (-U)$가 정하는 반복을 **가우스–자이델 방법**(Gauss–Seidel method)이라 한다. 반복 행렬을 각각
$$
\begin{aligned}
G_{\mathrm{J}} &= -D^{-1}(L + U), \\
G_{\mathrm{GS}} &= -(D + L)^{-1}U
\end{aligned}
$$
로 쓴다.

다음이 성립한다.

1. (성분으로 쓴 꼴) $x = x_k$가 지금의 값이고 $y = x_{k+1}$이 다음 값이면, 모든 $j \in \{1, \dots, n\}$에서 야코비 방법은
   $$
   y_j = \frac{1}{a_{j,j}}\Bigl(b_j - \sum_{l \ne j} a_{j,l}x_l\Bigr),
   $$
   가우스–자이델 방법은
   $$
   \begin{aligned}
   y_j = \frac{1}{a_{j,j}}\Bigl(b_j &- \sum_{l < j} a_{j,l}y_l \\
   &- \sum_{l > j} a_{j,l}x_l\Bigr)
   \end{aligned}
   $$
   이다. 가우스–자이델 방법에서는 $y_1, y_2, \dots, y_n$의 차례로 구한다.
2. (강한 대각우세 행렬) $A$가 강한 대각우세이고 $q$가 $R_1(A)/|a_{1,1}|, \dots, R_n(A)/|a_{n,n}|$ 가운데 가장 큰 수이면 $q < 1$이고
   $$
   \begin{aligned}
   \lVert G_{\mathrm{J}} \rVert_{\mathrm{row}} &= q, \\
   \lVert G_{\mathrm{GS}} \rVert_{\mathrm{row}} &\le q
   \end{aligned}
   $$
   이다. 따라서 $A$는 가역이고, $x_* = A^{-1}b$라 하면 두 방법에서 모두, 모든 $x_0 \in \mathbb{R}^n$과 $0$ 이상인 모든 정수 $k$에서
   $$
   \lVert x_k - x_* \rVert_{\ell^\infty} \le q^k\,\lVert x_0 - x_* \rVert_{\ell^\infty}
   $$
   이다.
3. (열에 대한 조건) $A$가 강한 대각우세이거나 열에 대하여 강한 대각우세이면 $\operatorname{spr}(G_{\mathrm{J}}) < 1$이고 $\operatorname{spr}(G_{\mathrm{GS}}) < 1$이다. 따라서 두 방법은 모든 $b$와 $x_0$에서 $A^{-1}b$로 수렴한다.
4. (삼각행렬) $A$가 아래삼각행렬이면 $G_{\mathrm{GS}} = O$이고 $(G_{\mathrm{J}})^n = O$이다. 따라서 가우스–자이델 방법은 $x_1 = A^{-1}b$이고, 야코비 방법은 $x_n = A^{-1}b$이다. $A$가 위삼각행렬이어도 $(G_{\mathrm{J}})^n = O$이다.
5. (한쪽만 수렴하는 행렬) 다음 두 행렬은 대각성분이 $0$이 아니고 가역이다.
   $$
   \begin{aligned}
   A_1 &= \begin{pmatrix} 1 & 1 & 1 \\ 2 & 1 & 2 \\ 2 & -2 & 1 \end{pmatrix}, \\
   A_2 &= \begin{pmatrix} 2 & 1 & 1 \\ 3 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix}
   \end{aligned}
   $$
   - (i) $A = A_1$이면 $\operatorname{spr}(G_{\mathrm{J}}) = 0$이고 $\operatorname{spr}(G_{\mathrm{GS}}) = 2$이다.
   - (ii) $A = A_2$이면 $\operatorname{spr}(G_{\mathrm{J}}) = (1 + \sqrt{13})/4 > 1$이고 $\operatorname{spr}(G_{\mathrm{GS}}) = 5/8$이다.
:::

:::english
Let $n$ be a natural number, let $A$ be a real $n \times n$ matrix whose diagonal entries $a_{1,1}, \dots, a_{n,n}$ are all nonzero, and let $b \in \mathbb{R}^n$. We write $A = D + L + U$. Here $D = \operatorname{diag}(a_{1,1}, \dots, a_{n,n})$, $L$ is the matrix whose $(j, k)$ entry is $a_{j,k}$ if $k < j$ and $0$ otherwise, and $U$ is the matrix whose $(j, k)$ entry is $a_{j,k}$ if $k > j$ and $0$ otherwise. The matrices $D$ and $D + L$ are a diagonal and a lower triangular matrix with nonzero diagonal entries, so they are invertible. Splittings, iteration matrices and iterations are as in the entry on splitting methods, $\operatorname{spr}$ is the spectral radius, $\lVert \cdot \rVert_{\mathrm{row}}$ is the maximum row sum of the entry on induced matrix norms, and $R_j(A) = \sum_{k \ne j} |a_{j,k}|$ and strict diagonal dominance are as in the entry on diagonally dominant matrices and Gershgorin discs.

**The two methods.** The iteration given by the splitting $A = D - (-(L + U))$ is called the **Jacobi method**, and the iteration given by the splitting $A = (D + L) - (-U)$ is called the **Gauss–Seidel method**. Their iteration matrices are written
$$
\begin{aligned}
G_{\mathrm{J}} &= -D^{-1}(L + U), \\
G_{\mathrm{GS}} &= -(D + L)^{-1}U.
\end{aligned}
$$

The following hold.

1. (In components) If $x = x_k$ is the current value and $y = x_{k+1}$ is the next one, then for every $j \in \{1, \dots, n\}$ the Jacobi method reads
   $$
   y_j = \frac{1}{a_{j,j}}\Bigl(b_j - \sum_{l \ne j} a_{j,l}x_l\Bigr),
   $$
   and the Gauss–Seidel method reads
   $$
   \begin{aligned}
   y_j = \frac{1}{a_{j,j}}\Bigl(b_j &- \sum_{l < j} a_{j,l}y_l \\
   &- \sum_{l > j} a_{j,l}x_l\Bigr).
   \end{aligned}
   $$
   In the Gauss–Seidel method one computes $y_1, y_2, \dots, y_n$ in this order.
2. (Strictly diagonally dominant matrices) If $A$ is strictly diagonally dominant and $q$ is the largest of $R_1(A)/|a_{1,1}|, \dots, R_n(A)/|a_{n,n}|$, then $q < 1$ and
   $$
   \begin{aligned}
   \lVert G_{\mathrm{J}} \rVert_{\mathrm{row}} &= q, \\
   \lVert G_{\mathrm{GS}} \rVert_{\mathrm{row}} &\le q.
   \end{aligned}
   $$
   Hence $A$ is invertible, and with $x_* = A^{-1}b$ both methods satisfy
   $$
   \lVert x_k - x_* \rVert_{\ell^\infty} \le q^k\,\lVert x_0 - x_* \rVert_{\ell^\infty}
   $$
   for every $x_0 \in \mathbb{R}^n$ and every integer $k \ge 0$.
3. (The condition on columns) If $A$ is strictly diagonally dominant or strictly diagonally dominant with respect to columns, then $\operatorname{spr}(G_{\mathrm{J}}) < 1$ and $\operatorname{spr}(G_{\mathrm{GS}}) < 1$. Hence both methods converge to $A^{-1}b$ for all $b$ and $x_0$.
4. (Triangular matrices) If $A$ is lower triangular, then $G_{\mathrm{GS}} = O$ and $(G_{\mathrm{J}})^n = O$. Hence $x_1 = A^{-1}b$ in the Gauss–Seidel method and $x_n = A^{-1}b$ in the Jacobi method. If $A$ is upper triangular, then again $(G_{\mathrm{J}})^n = O$.
5. (Matrices for which only one method converges) The following two matrices have nonzero diagonal entries and are invertible.
   $$
   \begin{aligned}
   A_1 &= \begin{pmatrix} 1 & 1 & 1 \\ 2 & 1 & 2 \\ 2 & -2 & 1 \end{pmatrix}, \\
   A_2 &= \begin{pmatrix} 2 & 1 & 1 \\ 3 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix}
   \end{aligned}
   $$
   - (i) If $A = A_1$, then $\operatorname{spr}(G_{\mathrm{J}}) = 0$ and $\operatorname{spr}(G_{\mathrm{GS}}) = 2$.
   - (ii) If $A = A_2$, then $\operatorname{spr}(G_{\mathrm{J}}) = (1 + \sqrt{13})/4 > 1$ and $\operatorname{spr}(G_{\mathrm{GS}}) = 5/8$.
:::

## 직관

$j$번째 식을 $j$번째 미지수에 대하여 풀면, 나머지 미지수의 어림값만 있으면 $x_j$의 새 어림값을 얻습니다. 야코비 방법은 모든 $j$에서 앞 걸음의 값을 쓰므로 $n$개의 식을 어떤 차례로 풀어도 결과가 같습니다. 가우스–자이델 방법은 방금 고친 값을 다음 식에서 바로 씁니다. 그래서 식을 푸는 차례를 바꾸면 결과가 달라질 수 있습니다.

대각성분이 그 행의 나머지보다 크면, 다른 미지수에 있는 오차가 $x_j$로 옮아 올 때 $R_j(A)/|a_{j,j}|$배 이하로 줄어듭니다. 이 비가 모든 행에서 $1$보다 작으면 오차의 최댓값이 걸음마다 줄어듭니다.

새 값을 바로 쓰는 쪽이 언제나 나을 것 같지만, (5)는 그렇지 않다는 것을 보여 줍니다. 강한 대각우세라는 조건이 없으면, 한쪽이 수렴한다는 것만으로 다른 쪽도 수렴한다고 말할 수 없습니다.

## 증명

:::idea
(2)의 가우스–자이델 부분은 벡터의 성분을 위에서부터 차례로 어림한다. (3)에서는 절댓값이 $1$ 이상인 고윳값이 있다고 하면 $\lambda M - N$이 강한 대각우세가 되어 가역이라는 데서 모순을 얻는다.
:::

:::hint
$|\lambda| \ge 1$일 때 $\lambda(D + L) + U$의 $j$번째 행에서 대각성분이 아닌 것의 절댓값의 합을 $|\lambda|R_j(A)$와 견주어 보세요.
:::

:::proof
**(1).** 분리의 반복은 $Mx_{k+1} = Nx_k + b$이다. 야코비 방법에서는 $Dy = -(L + U)x + b$이고 그 $j$번째 성분은 $a_{j,j}y_j = b_j - \sum_{l \ne j} a_{j,l}x_l$이다. 가우스–자이델 방법에서는 $(D + L)y = -Ux + b$이고 그 $j$번째 성분은 $\sum_{l < j} a_{j,l}y_l + a_{j,j}y_j = b_j - \sum_{l > j} a_{j,l}x_l$이다.

**(2).** 모든 $j$에서 $R_j(A) < |a_{j,j}|$이므로 $q < 1$이다. $G_{\mathrm{J}}$의 $(j, l)$ 성분은 $l \ne j$이면 $-a_{j,l}/a_{j,j}$이고 $l = j$이면 $0$이므로 $j$번째 행의 절댓값의 합은 $R_j(A)/|a_{j,j}|$이다. 따라서 $\lVert G_{\mathrm{J}} \rVert_{\mathrm{row}} = q$이다.

$x \in \mathbb{R}^n$이 $\lVert x \rVert_{\ell^\infty} \le 1$을 만족하고 $y = G_{\mathrm{GS}}x$라 하자. $(D + L)y = -Ux$이므로 모든 $j$에서
$$
\begin{aligned}
a_{j,j}y_j &= -\sum_{l < j} a_{j,l}y_l \\
&\quad - \sum_{l > j} a_{j,l}x_l
\end{aligned}
$$
이다. 모든 $j$에서 $|y_j| \le q$임을 $j$에 대한 [[mathematical-induction|귀납]]으로 보인다. $l < j$인 모든 $l$에서 $|y_l| \le q$라 하자($j = 1$이면 그런 $l$이 없다). $q < 1$이므로
$$
\begin{aligned}
|a_{j,j}||y_j| &\le \sum_{l < j} |a_{j,l}|\,q + \sum_{l > j} |a_{j,l}| \\
&\le R_j(A) \le q|a_{j,j}|
\end{aligned}
$$
이고, $|a_{j,j}| > 0$으로 나누면 $|y_j| \le q$이다. 따라서 $\lVert G_{\mathrm{GS}}x \rVert_{\ell^\infty} \le q$이다. 유도 행렬 노름의 정의와 (3)에 의해 $\lVert G_{\mathrm{GS}} \rVert_{\mathrm{row}} = \lVert G_{\mathrm{GS}} \rVert_{\ell^\infty} \le q$이다. 나머지는 행렬의 분리로 만드는 반복법의 (4)의 (i)을 노름 $\lVert \cdot \rVert_{\ell^\infty}$에 쓴 것이다.

**(3).** 어느 한 방법의 분리를 $A = M - N$, 반복 행렬을 $G$라 하자. $\iota(G)$에 $|\lambda| \ge 1$인 고윳값 $\lambda$가 있다고 하고 고유벡터를 $z \in \mathbb{C}^n$이라 하자. $\iota(M)\iota(G) = \iota(N)$이므로 $W = \lambda\iota(M) - \iota(N)$으로 두면 $Wz = 0$이고 $z \ne 0$이므로 $W$는 가역이 아니다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)). 그런데 $W$의 $(j, j)$ 성분의 절댓값은 $|\lambda||a_{j,j}|$이고, $j \ne l$일 때 $W$의 $(j, l)$ 성분의 절댓값은 $|a_{j,l}|$이거나 $|\lambda||a_{j,l}|$이므로 $|\lambda||a_{j,l}|$ 이하이다. 따라서 $R_j(W) \le |\lambda|R_j(A)$이고 $R_j(W^T) \le |\lambda|R_j(A^T)$이다. $A$가 강한 대각우세이면 $R_j(W) < |\lambda||a_{j,j}|$이어서 $W$도 강한 대각우세이고, $A$가 열에 대하여 그러하면 $W$도 그러하다. 대각우세 행렬과 게르슈고린 원판의 (2)에 의해 $W$는 가역이므로 모순이다. 고윳값의 절댓값이 모두 $1$보다 작으므로 $\operatorname{spr}(G) < 1$이고, 행렬의 분리로 만드는 반복법의 (3)에 의해 수렴한다.

**(4).** $A$가 아래삼각행렬이면 $U = O$이므로 $G_{\mathrm{GS}} = O$이다. $G_{\mathrm{J}} = -D^{-1}L$은 대각성분이 모두 $0$인 아래삼각행렬이므로 스펙트럼 반지름의 (3)에 의해 $\operatorname{spr}(G_{\mathrm{J}}) = 0$이고, 같은 항목의 (5)에 의해 $(G_{\mathrm{J}})^n = O$이다. $A$는 대각성분이 $0$이 아닌 삼각행렬이므로 가역이고, 행렬의 분리로 만드는 반복법의 (2)에 의해 $x_k - A^{-1}b = G^k(x_0 - A^{-1}b)$이므로 결론이 나온다. $A$가 위삼각행렬이면 $G_{\mathrm{J}} = -D^{-1}U$이고 같은 까닭으로 $(G_{\mathrm{J}})^n = O$이다.

**(5).** 셈하면 $\det A_1 = 1$이고 $\det A_2 = 3$이므로 둘 다 가역이다. $A = A_1$일 때
$$
G_{\mathrm{J}} = \begin{pmatrix} 0 & -1 & -1 \\ -2 & 0 & -2 \\ -2 & 2 & 0 \end{pmatrix}
$$
이고 이 행렬의 세제곱은 $O$이므로 스펙트럼 반지름의 (5)에 의해 $\operatorname{spr}(G_{\mathrm{J}}) = 0$이다. $(D + L)y = -Ux$를 $x = e_1, e_2, e_3$에서 풀면
$$
G_{\mathrm{GS}} = \begin{pmatrix} 0 & -1 & -1 \\ 0 & 2 & 0 \\ 0 & 6 & 2 \end{pmatrix}
$$
이고 $\det(G_{\mathrm{GS}} - XI_3) = -X(X - 2)^2$이다. [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (3)에 의해 고윳값은 $0$과 $2$이다.

$A = A_2$일 때
$$
\begin{aligned}
G_{\mathrm{J}} &= \begin{pmatrix} 0 & -\frac{1}{2} & -\frac{1}{2} \\ -\frac{3}{2} & 0 & 0 \\ -\frac{1}{2} & -\frac{1}{2} & 0 \end{pmatrix}, \\
G_{\mathrm{GS}} &= \begin{pmatrix} 0 & -\frac{1}{2} & -\frac{1}{2} \\ 0 & \frac{3}{4} & \frac{3}{4} \\ 0 & -\frac{1}{8} & -\frac{1}{8} \end{pmatrix}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\det(G_{\mathrm{J}} - XI_3) \\
&\quad = -\tfrac{1}{8}(2X - 1)(4X^2 + 2X - 3), \\
&\det(G_{\mathrm{GS}} - XI_3) = -\tfrac{1}{8}X^2(8X - 5)
\end{aligned}
$$
이다. 첫째 식의 근은 $1/2$과 $(-1 \pm \sqrt{13})/4$이고 절댓값이 가장 큰 것은 $(-1 - \sqrt{13})/4$이다. $\sqrt{13} > 3$이므로 그 절댓값은 $1$보다 크다. 둘째 식의 근은 $0$과 $5/8$이다.
:::

## 예시와 반례

:::example[두 방법의 첫걸음]
$A = \begin{pmatrix} 4 & 1 & -1 \\ 2 & 5 & 1 \\ 1 & -2 & 6 \end{pmatrix}$, $b = (4, 8, 5)$이면 해는 $x_* = (1, 1, 1)$입니다. 행마다 $R_j(A)/|a_{j,j}|$는 $1/2$, $3/5$, $1/2$이므로 $q = 3/5$입니다. $x_0 = 0$에서 야코비 방법은 $x_1 = (1, 8/5, 5/6)$을, 가우스–자이델 방법은 차례로 $1$, $(8 - 2)/5 = 6/5$, $(5 - 1 + 12/5)/6 = 16/15$를 줍니다. 오차의 최댓값 노름은 각각 $3/5$와 $1/5$입니다. 앞의 것은 (2)의 어림 $q \cdot 1$과 같습니다. 이 행렬에서 $\lVert G_{\mathrm{GS}} \rVert_{\mathrm{row}} = 1/2$입니다.
:::

:::counterexample[오차가 두 배씩 커지는 가우스–자이델 방법]
(5)의 $A_1$에서 $b = (3, 5, 1)$이면 해는 $(1, 1, 1)$입니다. $x_0 = 0$에서 출발하면 야코비 방법은 $(3, 5, 1)$, $(-3, -3, 5)$를 거쳐 셋째 걸음에 정확히 $(1, 1, 1)$이 됩니다. 가우스–자이델 방법은 $(3, -1, -7)$, $(11, -3, -27)$, $(33, -7, -79)$로 멀어집니다. 둘째 성분의 오차는 $-1$, $-2$, $-4$, $-8$로 걸음마다 두 배가 됩니다. $A_1$은 어느 행도 대각성분이 나머지의 합보다 크지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 두 방법은 무엇을 하는가?]
$A = \begin{pmatrix} a \end{pmatrix}$, $a \ne 0$이면 $L = U = O$이고 $G_{\mathrm{J}} = G_{\mathrm{GS}} = O$입니다. 두 방법 모두 $x_1 = b_1/a$로 한 걸음에 끝납니다. (2)에서는 $R_1(A) = 0$이어서 $q = 0$입니다.
:::

:::check[$A$가 대각성분이 $0$이 아닌 위삼각행렬이면 가우스–자이델 방법은 한 걸음에 끝나는가?]
$n \ge 2$이고 $U \ne O$이면 그렇지 않습니다. $L = O$이므로 $G_{\mathrm{GS}} = -D^{-1}U = G_{\mathrm{J}}$이고 두 방법이 같아집니다. (4)에 의해 많아야 $n$걸음에 끝납니다. 식의 차례를 뒤집어 $x_n$부터 구하면 한 걸음에 끝나는데, 이것은 위삼각인 방정식을 아래에서부터 푸는 것과 같습니다.
:::
