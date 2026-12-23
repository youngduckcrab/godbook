---
title: 촐레스키 분해
title_en: Cholesky Factorization
aliases: [촐레스키 분해, 숄레스키 분해, LDLᵀ 분해, Cholesky factorization, Cholesky decomposition, LDL factorization]
kind: theorem
field: linear-algebra
msc: ["15A23", "15B48", "65F05"]
level: undergrad
summary: 대칭행렬 A 가 양의 정부호인 것은 정확히 대각성분이 양수인 아래삼각행렬 C 가 있어 A 가 C 와 C 의 전치의 곱일 때이고, 이런 C 는 하나뿐이다. C 의 성분은 한 열씩 제곱근과 나눗셈으로 정해지고, LU 분해의 L 과 대각행렬 D 로 쓴 꼴에서 곧바로 얻어진다. C 의 성분은 A 의 대각성분을 넘지 못하며, 이차형식은 제곱의 합이 된다.
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, absolute-value, finite-sum-of-vectors, finite-product-of-reals, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, inverse-matrix-properties, eigenvalues-of-triangular-matrix, diagonalizable, determinant, determinant-of-product, determinant-of-transpose, determinant-of-triangular-matrix, determinant-and-invertibility, linear-independence, one-sided-inverse-of-square-matrix, standard-inner-product, norm-in-inner-product-space, self-adjoint-map, quadratic-form, positive-definite-matrix, positive-semidefinite-square-root, sylvester-criterion, lu-factorization]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Direct method for Hermitian positive definite matrices, notes/mainmatter/linear_equations/linear_direct.typ:606–638 (정리와 증명); Calculation of the Choleski factor, linear_direct.typ:640–645 (인자를 구하는 식); Exercises, linear_equations/linear_exercises.typ:28–33, 55–101"
    checked: original
    note: "(1)은 606–638 줄의 정리이고, LU 분해의 유일성으로 U = DLᵀ 를 얻어 D 의 제곱근을 나누어 갖는 증명의 길도 같다. 634 줄은 마지막 인수를 'sqrt(mat(D)) mat(L)' 로 적는데 차례가 바뀐 것이다. D 의 대각성분이 서로 다르면 둘은 다른 행렬일 수 있고, 이 항목의 (3)의 C 는 L 의 k 번째 열에 √d_k 를 곱한 것이다. (2)의 식은 640–645 줄과 연습문제 55–84 줄처럼 성분을 비교해 얻는다. 연습문제 28–33 줄은 양의 정부호 행렬의 앞 주 소행렬이 가역이라는 것이다. 86–101 줄은 양의 정부호인 제곱근을 다루며, (6)이 견주는 다른 제곱근이다."
  - ref: dionne-numerical-analysis
    loc: "Cholesky Factorization, solve_equ_C.tex:679–748; Exercises, solve_equ_C.tex:1075–1078"
    checked: original
    note: "(1), (2)와 같은 분해와 성분의 식을 다룬다. 700–741 줄은 LU 분해에서 얻은 두 인수가 서로의 전치라는 것을 성분의 식((2))과 귀납으로 보인다. 연습문제 (e)는 대칭행렬의 LU 분해에서 U = DLᵀ 임을 묻는다((3)의 일부)."
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 4절 소절 4.1 Sylvester's criterion of positivity, Theorem 4.2, p.210"
    checked: original
    note: "(1)의 증명에서 앞 주 소행렬식이 양수라는 것에 쓰는 판정법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이라 하자. 이차형식 $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]], 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], 앞 주 소행렬 $A^{[k]}$는 [[sylvester-criterion|실베스터 판정법]], LU 분해는 [[lu-factorization|LU 분해]], $\operatorname{diag}$는 [[diagonalizable|대각화 가능]], $\det$는 [[determinant|행렬식]]의 것이고, $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]]이다. $\det A^{[0]} = 1$로 둔다.

1. (**촐레스키 분해**, Cholesky factorization) $A$가 양의 정부호인 것은 정확히
   $$
   A = CC^T
   $$
   이고 대각성분이 모두 양수인 $n \times n$ 아래삼각행렬 $C$가 있을 때이다. 이런 $C$는 많아야 하나이다. $A$가 양의 정부호이면 이 식을 $A$의 촐레스키 분해라 한다.
2. (성분의 식) $A = CC^T$가 촐레스키 분해이면, $C$의 성분은 $k = 1, 2, \dots, n$의 순서로 한 열씩 다음 식에서 정해진다. 둘째 식은 $j > k$인 $j$에서의 것이다.
   $$
   \begin{aligned}
   &c_{k,k} = \\
   &\quad \sqrt{a_{k,k} - c_{k,1}^2 - \cdots - c_{k,k-1}^2}, \\
   &c_{j,k} = \frac{1}{c_{k,k}}\bigl(a_{j,k} \\
   &\qquad - c_{j,1}c_{k,1} \\
   &\qquad - \cdots - c_{j,k-1}c_{k,k-1}\bigr)
   \end{aligned}
   $$
3. (LU 분해와의 관계) $A$가 양의 정부호이면 $A$의 LU 분해 $(L, U)$가 정확히 하나 있고, $d_k = u_{k,k}$, $D = \operatorname{diag}(d_1, \dots, d_n)$으로 두면 $U = DL^T$이고 $A = LDL^T$이다. 또 모든 $k$에서
   $$
   0 < d_k = \frac{\det A^{[k]}}{\det A^{[k-1]}} = c_{k,k}^2
   $$
   이고, $C$는 $L$의 $k$번째 열에 $\sqrt{d_k}$를 곱한 행렬이다. 곧 $c_{j,k} = l_{j,k}\sqrt{d_k}$이다.
4. (크기) $A = CC^T$가 촐레스키 분해이면, 모든 $j$에서 $c_{j,1}^2 + \cdots + c_{j,j}^2 = a_{j,j}$이고 모든 $j$, $k$에서 $|c_{j,k}| \le \sqrt{a_{j,j}}$이다. 또 $\det A = (c_{1,1} \cdots c_{n,n})^2$이다.
5. (제곱의 합) $A = CC^T$가 촐레스키 분해이면, 모든 $x \in \mathbb{R}^n$에서 다음이 성립한다. $k$번째 괄호는 $C^T x$의 $k$번째 성분이다.
   $$
   \begin{aligned}
   &q_A(x) = \lVert C^T x \rVert^2 \\
   &\; = (c_{1,1}x_1 + \cdots + c_{n,1}x_n)^2 \\
   &\quad + (c_{2,2}x_2 + \cdots + c_{n,2}x_n)^2 \\
   &\quad + \cdots + (c_{n,n}x_n)^2
   \end{aligned}
   $$
6. (양의 제곱근과의 관계) $A$가 양의 정부호라 하자. $C$가 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 $\sqrt{A}$와 같은 것은 정확히 $A$가 대각행렬일 때이다.
:::

:::english
Let $n$ be a natural number and let $A$ be an $n \times n$ symmetric matrix. The quadratic form $q_A$ is as in the entry on bilinear and quadratic forms, positive definiteness is as in the entry on positive definite matrices, the leading principal submatrices $A^{[k]}$ are as in Sylvester's criterion, LU factorizations are as in the entry on LU factorization, $\operatorname{diag}$ is as in the entry on diagonalizability, $\det$ is as in the entry on determinants, and $\lVert \cdot \rVert$ is the norm of the standard inner product. We set $\det A^{[0]} = 1$.

1. (**Cholesky factorization**) $A$ is positive definite exactly when there is an $n \times n$ lower triangular matrix $C$ with positive diagonal entries such that
   $$
   A = CC^T.
   $$
   There is at most one such $C$. If $A$ is positive definite, this formula is called the Cholesky factorization of $A$.
2. (Formulas for the entries) If $A = CC^T$ is the Cholesky factorization, then the entries of $C$ are determined column by column, in the order $k = 1, 2, \dots, n$, by the following formulas. The second formula is for $j > k$.
   $$
   \begin{aligned}
   &c_{k,k} = \\
   &\quad \sqrt{a_{k,k} - c_{k,1}^2 - \cdots - c_{k,k-1}^2}, \\
   &c_{j,k} = \frac{1}{c_{k,k}}\bigl(a_{j,k} \\
   &\qquad - c_{j,1}c_{k,1} \\
   &\qquad - \cdots - c_{j,k-1}c_{k,k-1}\bigr)
   \end{aligned}
   $$
3. (Relation to the LU factorization) If $A$ is positive definite, then $A$ has exactly one LU factorization $(L, U)$, and with $d_k = u_{k,k}$ and $D = \operatorname{diag}(d_1, \dots, d_n)$ we have $U = DL^T$ and $A = LDL^T$. Moreover, for every $k$,
   $$
   0 < d_k = \frac{\det A^{[k]}}{\det A^{[k-1]}} = c_{k,k}^2,
   $$
   and $C$ is $L$ with its $k$-th column multiplied by $\sqrt{d_k}$. That is, $c_{j,k} = l_{j,k}\sqrt{d_k}$.
4. (Size) If $A = CC^T$ is the Cholesky factorization, then $c_{j,1}^2 + \cdots + c_{j,j}^2 = a_{j,j}$ for every $j$, and $|c_{j,k}| \le \sqrt{a_{j,j}}$ for all $j$, $k$. Moreover $\det A = (c_{1,1} \cdots c_{n,n})^2$.
5. (Sum of squares) If $A = CC^T$ is the Cholesky factorization, then the following holds for every $x \in \mathbb{R}^n$. The $k$-th parenthesis is the $k$-th entry of $C^T x$.
   $$
   \begin{aligned}
   &q_A(x) = \lVert C^T x \rVert^2 \\
   &\; = (c_{1,1}x_1 + \cdots + c_{n,1}x_n)^2 \\
   &\quad + (c_{2,2}x_2 + \cdots + c_{n,2}x_n)^2 \\
   &\quad + \cdots + (c_{n,n}x_n)^2
   \end{aligned}
   $$
6. (Relation to the positive square root) Let $A$ be positive definite. Then $C$ equals the matrix $\sqrt{A}$ of the entry on square roots of positive semidefinite matrices exactly when $A$ is a diagonal matrix.
:::

## 직관

대칭행렬은 위쪽과 아래쪽에 같은 수가 있으므로, LU 분해도 $L$만 알면 $U$를 알 수 있을 것 같습니다. (3)이 그 말입니다. $U$의 $k$번째 행은 $L$의 $k$번째 열을 눕혀서 $d_k$를 곱한 것입니다. $d_k$가 모두 양수이면 그 제곱근을 양쪽이 하나씩 나누어 가질 수 있고, 그러면 두 인수가 서로의 전치가 됩니다.

$d_k$가 양수라는 것이 바로 실베스터 판정법의 조건입니다. $d_k$는 이웃한 앞 주 소행렬식의 비이고, 그 비가 처음부터 끝까지 양수인 것은 앞 주 소행렬식이 모두 양수인 것과 같은 말입니다.

(5)는 같은 사실을 이차형식으로 읽은 것입니다. $x_1$이 들어간 항을 모아 완전제곱으로 만들고, 남은 식에서 $x_2$로 같은 일을 하는 셈을 끝까지 하면 (5)의 식이 나옵니다. 그래서 촐레스키 분해는 "완전제곱식 만들기"를 행렬로 적은 것이라고 볼 수 있습니다.

(4)는 반올림을 하며 셈할 때 반가운 사실입니다. $C$의 성분의 제곱은 $A$의 대각성분을 넘지 않으므로, 행을 바꾸지 않아도 셈에서 나오는 $C$의 성분에는 처음부터 정해진 상한이 있습니다.

## 증명

:::idea
양의 정부호이면 앞 주 소행렬식이 모두 양수이므로 LU 분해가 하나 있다. $A = A^T$에서 $U$의 대각성분을 묶어 내고 분해의 유일성을 쓰면 $A = LDL^T$이다. 유일성은 $A = CC^T$의 $C$에서 대각성분을 묶어 내면 LU 분해가 나온다는 데서 온다.
:::

:::hint
$U$의 $k$번째 행을 $d_k$로 나눈 행렬 $V$는 대각성분이 $1$인 위삼각행렬입니다. $A^T = V^T(DL^T)$를 $A$의 LU 분해로 보세요.
:::

:::proof
$D = \operatorname{diag}(d_1, \dots, d_n)$이면 [[matrix-product|행렬의 곱]]의 정의에 의해 $DM$은 $M$의 $k$번째 행에 $d_k$를, $MD$는 $M$의 $k$번째 열에 $d_k$를 곱한 행렬이다.

**(3)의 앞부분.** $A$가 양의 정부호라 하자. 실베스터 판정법의 (2)에 의해 모든 $k$에서 $0 < \det A^{[k]}$이므로, LU 분해의 (4)에 의해 $A$의 LU 분해 $(L, U)$가 정확히 하나 있다. LU 분해의 (3)에 의해 $\det A^{[k]} = \det A^{[k-1]} u_{k,k}$이므로($k = 1$이면 $\det A^{[0]} = 1$) $d_k = u_{k,k} = \det A^{[k]}/\det A^{[k-1]} > 0$이다.

$U$의 $k$번째 행에 $d_k^{-1}$을 곱한 행렬을 $V$라 하면 $U = DV$이고, $V$는 대각성분이 $1$인 위삼각행렬이다. [[transpose|전치행렬]]의 (4)와 $D^T = D$에 의해
$$
A = A^T = (LDV)^T = V^T(DL^T)
$$
이다. $V^T$는 단위 아래삼각행렬이고 $DL^T$는 위삼각행렬이므로 $(V^T, DL^T)$도 $A$의 LU 분해이다. 분해는 하나뿐이므로 $V^T = L$이고 $U = DL^T$이다. 따라서 $A = LDL^T$이다.

**(1).** $A$가 양의 정부호라 하자. $E = \operatorname{diag}(\sqrt{d_1}, \dots, \sqrt{d_n})$, $C = LE$로 두면 $C$는 $L$의 $k$번째 열에 $\sqrt{d_k}$를 곱한 행렬이므로 아래삼각이고, 대각성분은 $\sqrt{d_k} > 0$이다. $EE = D$이므로 $CC^T = LEEL^T = LDL^T = A$이다.

거꾸로 대각성분이 양수인 아래삼각행렬 $C$로 $A = CC^T$라 하자. $C$는 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (6)에 의해 가역이므로 $C^T$도 [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 가역이고, 그 열은 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (가)와 (바)에 의해 일차독립이다. $A = (C^T)^T C^T$이므로 양의 정부호 행렬의 (9)에 의해 $A$는 양의 정부호이다.

이런 $C$가 많아야 하나임을 보인다. $F = \operatorname{diag}(c_{1,1}, \dots, c_{n,n})$이라 하고 $C$의 $k$번째 열에 $c_{k,k}^{-1}$을 곱한 행렬을 $M$이라 하면, $M$은 단위 아래삼각행렬이고 $C = MF$이다. 따라서 $A = M(FFM^T)$이고 $FFM^T$는 대각성분이 $c_{k,k}^2$인 위삼각행렬이다. 위에서 $A$는 양의 정부호이므로 LU 분해가 하나뿐이고, $M = L$, $c_{k,k}^2 = u_{k,k} = d_k$이다. $c_{k,k} > 0$이므로 $c_{k,k} = \sqrt{d_k}$이고 $C = L\operatorname{diag}(\sqrt{d_1}, \dots, \sqrt{d_n})$이다. 오른쪽은 $A$만으로 정해진다.

**(3)의 뒷부분.** 바로 앞 단락에서 $c_{k,k}^2 = d_k$이고 $c_{j,k} = l_{j,k}\sqrt{d_k}$이다.

**(2).** $C$가 아래삼각이므로, $j \ge k$이면 $A = CC^T$의 $(j, k)$ 성분은
$$
\begin{aligned}
a_{j,k} &= c_{j,1}c_{k,1} + \cdots \\
&\quad + c_{j,k-1}c_{k,k-1} + c_{j,k}c_{k,k}
\end{aligned}
$$
이다. $j = k$이면 $c_{k,k}^2 = a_{k,k} - (c_{k,1}^2 + \cdots + c_{k,k-1}^2)$이고 $c_{k,k} > 0$이므로 첫 식이 나온다. $j > k$이면 $c_{k,k}$로 나누어 둘째 식을 얻는다. $k$번째 열의 식의 오른쪽에는 앞 열의 성분과 $c_{k,k}$만 나온다.

**(4).** (2)의 증명의 식에서 $j = k$로 두면 첫 등식이다. $k \le j$이면 $c_{j,k}^2$은 $0$ 이상인 항의 합 $a_{j,j}$의 한 항이므로 $c_{j,k}^2 \le a_{j,j}$이고, $k > j$이면 $c_{j,k} = 0$이다. 어느 쪽이든 $|c_{j,k}| \le \sqrt{a_{j,j}}$이다. [[determinant-of-product|곱의 행렬식]]의 (1), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)과 삼각행렬의 행렬식의 (4)에 의해 $\det A = \det C \det C^T = (c_{1,1} \cdots c_{n,n})^2$이다.

**(5).** 표준내적의 (4)에 의해
$$
\begin{aligned}
q_A(x) &= \langle CC^T x, x \rangle \\
&= \langle C^T x, C^T x \rangle = \lVert C^T x \rVert^2
\end{aligned}
$$
이다. $C^T x$의 $k$번째 성분은 $c_{1,k}x_1 + \cdots + c_{n,k}x_n$이고, $j < k$이면 $c_{j,k} = 0$이다.

**(6).** $\sqrt{A}$는 대칭이고 양의 준정부호이며 제곱하면 $A$가 되는 하나뿐인 행렬이다(양의 준정부호 제곱근의 (1)). $C = \sqrt{A}$이면 $C$는 대칭인 아래삼각행렬이므로 대각행렬이고, $A = CC$도 대각행렬이다. 거꾸로 $A = \operatorname{diag}(a_1, \dots, a_n)$이면 $q_A(e_k) = a_k > 0$이고, $S = \operatorname{diag}(\sqrt{a_1}, \dots, \sqrt{a_n})$은 대각성분이 양수인 아래삼각행렬로서 $SS^T = A$이므로 (1)에 의해 $C = S$이다. $S$는 대칭이고 양의 준정부호이며 $SS = A$이므로 $\sqrt{A} = S$이다.
:::

## 예시와 반례

:::example[3 × 3 행렬의 촐레스키 분해]
$$
A = \begin{pmatrix} 4 & 2 & -2 \\ 2 & 10 & 5 \\ -2 & 5 & 6 \end{pmatrix}
$$
에 (2)의 식을 씁니다. 첫째 열은 $c_{1,1} = \sqrt{4} = 2$, $c_{2,1} = 2/2 = 1$, $c_{3,1} = -2/2 = -1$입니다. 둘째 열은 $c_{2,2} = \sqrt{10 - 1} = 3$, $c_{3,2} = (5 - (-1) \cdot 1)/3 = 2$입니다. 셋째 열은 $c_{3,3} = \sqrt{6 - (1 + 4)} = 1$입니다. 그래서
$$
C = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ -1 & 2 & 1 \end{pmatrix}
$$
이고 $CC^T = A$입니다. 대각성분이 모두 양수이므로 (1)에 의해 $A$는 양의 정부호입니다.

(4)에 의해 $\det A = (2 \cdot 3 \cdot 1)^2 = 36$이고, (5)에 의해
$$
\begin{aligned}
q_A(x) &= (2x_1 + x_2 - x_3)^2 \\
&\quad + (3x_2 + 2x_3)^2 + x_3^2
\end{aligned}
$$
입니다. (3)의 $D$는 $\operatorname{diag}(4, 9, 1)$이고, 앞 주 소행렬식은 차례로 $4$, $36$, $36$입니다.
:::

:::counterexample[대각성분은 양수이지만 분해되지 않는 대칭행렬]
$A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$에 (2)의 식을 쓰면 $c_{1,1} = 1$, $c_{2,1} = 2$이고, 다음에 구할 제곱근 안의 수가 $1 - 4 = -3$입니다. 실제로 $q_A(1, -1) = 1 - 4 + 1 = -2 < 0$이므로 $A$는 양의 정부호가 아니고, (1)의 $C$는 없습니다. LU 분해는 있습니다. $L = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}$, $U = \begin{pmatrix} 1 & 2 \\ 0 & -3 \end{pmatrix}$이고 $d_2 = -3$이 음수입니다.
:::

:::counterexample[양의 준정부호 행렬에서 C 가 여럿인 예]
"대각성분이 양수"를 "대각성분이 $0$ 이상"으로 넓히면 유일성이 깨질 수 있습니다. $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$은 양의 준정부호입니다. $0 \le c \le 1$인 실수 $c$마다 $C = \begin{pmatrix} 0 & 0 \\ c & \sqrt{1 - c^2} \end{pmatrix}$로 두면 $CC^T = A$입니다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)은 무엇을 말하는가?]
$A = \begin{pmatrix} a \end{pmatrix}$가 양의 정부호인 것은 $a > 0$이라는 말이고, $C = \begin{pmatrix} c \end{pmatrix}$는 $c > 0$이고 $c^2 = a$인 수입니다. 곧 (1)은 양수 $a$에 양의 제곱근이 하나 있다는 말이 됩니다. $n$이 일반일 때의 촐레스키 분해는 이 사실을 $n$번 씁니다.
:::

:::check[$A = CC^T$를 알면 $Ax = b$를 어떻게 푸는가?]
$Cy = b$를 전진 대입으로, $C^T x = y$를 후진 대입으로 풉니다([[lu-factorization|LU 분해]]의 (2)). 위의 $A$와 $b = (4, 17, 9)$이면 $y_1 = 4/2 = 2$, $y_2 = (17 - 2)/3 = 5$, $y_3 = 9 + 2 - 10 = 1$이고, $x_3 = 1$, $x_2 = (5 - 2)/3 = 1$, $x_1 = (2 - 1 + 1)/2 = 1$입니다. LU 분해와 달리 행렬을 하나만 간직하면 됩니다.
:::
