---
title: LU 분해
title_en: LU Factorization
aliases: [LU 분해, 엘유 분해, 단위 아래삼각행렬, 전진 대입, 후진 대입, 부분 피벗, 치환행렬, LU factorization, LU decomposition, unit lower triangular matrix, forward substitution, backward substitution, partial pivoting, permutation matrix]
kind: theorem
field: linear-algebra
msc: ["15A23", "65F05"]
level: undergrad
summary: 정사각행렬 A 를 대각성분이 모두 1 인 아래삼각행렬 L 과 위삼각행렬 U 의 곱으로 쓴 것을 LU 분해라 한다. 마지막 것을 뺀 앞 주 소행렬의 행렬식이 모두 0 이 아니면 분해가 정확히 하나 있고, 가역행렬에 분해가 있는 것은 정확히 앞 주 소행렬식이 모두 0 이 아닐 때이다. 행을 알맞게 바꾸면 모든 정사각행렬이 분해되고, 이때 L 의 성분은 절댓값이 1 이하가 되게 할 수 있다.
requires: [mathematical-induction, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, maximum-of-finite-set, finite-sum-of-vectors, finite-product-of-reals, injective-surjective-bijective, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, elementary-matrix, invertible-matrix, inverse-matrix-properties, one-sided-inverse-of-square-matrix, eigenvalues-of-triangular-matrix, polynomial-of-map-and-matrices, diagonalizable, determinant, determinant-of-product, determinant-of-triangular-matrix, determinant-of-transpose, orthogonal-maps-examples, determinant-and-invertibility, block-triangular-determinant, sylvester-criterion]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Direct solution method, notes/mainmatter/linear_equations/linear_direct.typ:57–76 (세 단계); LU decomposition, linear_direct.typ:78–125 (존재와 유일의 명제와 증명); Gaussian elimination algorithm …, linear_direct.typ:133–373 (소거 행렬, 303–339 의 명제); Backward and forward substitution, linear_direct.typ:388–405; Gaussian elimination with pivoting, linear_direct.typ:407–604; Exercises, linear_equations/linear_exercises.typ:24–26, 281–321"
    checked: original
    note: "90–95 줄의 명제는 복소 행렬에서 분해가 있고 하나뿐인 것이 모든 차수의 앞 주 소행렬이 가역인 것과 같다고 진술하고('exists and is unique if and only if'), 필요 방향의 증명은 다른 책으로 돌린다. 그 필요 방향은 가역이 아닌 행렬에서는 성립하지 않는다. 반례 '가역이 아니어도 분해가 하나뿐인 행렬'이 그 까닭이고, 이 항목은 진술을 (4)와 (5)로 나누었다. 존재의 증명(블록으로 나눈 귀납)은 99–124 줄의 길이며, 115 줄의 'u_(n n) = a_(n n) - (ell^T u)^(-1)' 에 붙은 역은 잘못 들어간 것이고 (4)의 증명의 t = s - zy 가 맞는 꼴이다. (7)은 447–455 줄이 가역행렬에 대하여 말하고 증명 없이 받아들인다('We take this for granted in this course'). 그 대목은 이런 분해가 일반적으로 하나뿐이 아니라고도 적으며, 확인 질문 '(7)의 치환행렬 $P$는 하나로 정해지는가?'와 같은 내용이다. 492–545 줄의 보조정리와 증명은 부분 피벗팅으로 얻는 L 이 단위 아래삼각이고 성분의 절댓값이 1 이하라는 것이다. 303–339 줄의 명제는 가역행렬에 분해가 있으면 소거에서 나누는 수가 0 이 아니라는 것으로 (5)의 뒷부분과 관계된다. 치환행렬은 429–444 줄이 전단사로 정의하며, i = σ(j) 일 때 (i, j) 성분이 1 인 이 항목의 P_σ 와 같은 행렬이다. (6)의 첫 주장은 440–442 줄에 적혀 있다. 연습문제 24–26 줄은 아래삼각행렬의 곱이 아래삼각이라는 것((1)의 일부)이고, 281–321 줄은 성분을 차례로 비교해 L 과 U 를 구하게 한다."
  - ref: dionne-numerical-analysis
    loc: "Gaussian Elimination with Backward Substitution, solve_equ_C.tex:9–105 (소거와 후진 대입), 164–205 (피벗을 고르는 방법); LU Factorization, solve_equ_C.tex:409–538; Exercises, solve_equ_C.tex:1057–1084"
    checked: original
    note: "소거의 계수로 L 과 U 를 적고 A = LU 를 성분으로 확인한다(470–521 줄). 행을 바꾸는 경우는 필요한 바꿈을 미리 해 두면 된다고 설명한다(523–531 줄). (7)의 첫 열에서 절댓값이 가장 큰 성분을 고르는 방법은 172–180 줄의 'maximal column pivoting' 이다. 연습문제 (b), (c)는 삼각행렬의 곱과 역이 삼각행렬이라는 것((1)), (d)는 가역행렬의 분해가 하나뿐이라는 것((5)의 뒷부분)을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. 위삼각행렬과 아래삼각행렬은 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]], 가역과 역행렬은 [[invertible-matrix|가역행렬과 역행렬]], $\det$는 [[determinant|행렬식]], 앞 주 소행렬 $A^{[k]}$는 [[sylvester-criterion|실베스터 판정법]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]], 맞바꿈 행렬 $P_{j,k}$는 [[elementary-matrix|기본행렬]], 전단사 $\sigma$의 치환행렬 $P_\sigma$는 [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (3)의 것이다. $P_\sigma$의 $(j, k)$ 성분은 $j = \sigma(k)$일 때 $1$이고 아닐 때 $0$이다.

**정의.** 대각성분이 모두 $1$인 아래삼각행렬을 **단위 아래삼각행렬**(unit lower triangular matrix)이라 한다. $L$이 $n \times n$ 단위 아래삼각행렬, $U$가 $n \times n$ 위삼각행렬이고 $A = LU$이면, 순서쌍 $(L, U)$를 $A$의 **LU 분해**(LU factorization)라 한다.

다음이 성립한다.

1. (삼각행렬의 곱과 역) $L$, $M$이 $n \times n$ 아래삼각행렬이면 $LM$도 아래삼각행렬이고, 모든 $k$에서 $(LM)_{k,k} = l_{k,k} m_{k,k}$이다. $L$이 가역이면 $L^{-1}$도 아래삼각행렬이고 $(L^{-1})_{k,k} = l_{k,k}^{-1}$이다. 특히 단위 아래삼각행렬은 가역이고, 그 곱과 역은 단위 아래삼각행렬이다. 위삼각행렬에서도 "아래"를 "위"로 바꾼 것이 성립한다.
2. (대입) $b \in \mathbb{R}^n$이라 하자.
   - (i) (**전진 대입**, forward substitution) $L$이 가역인 아래삼각행렬이면, $Ly = b$인 하나뿐인 $y$는 $j = 1, 2, \dots, n$의 순서로 다음 식에서 정해진다.
     $$
     \begin{aligned}
     y_j &= l_{j,j}^{-1}\bigl(b_j - l_{j,1} y_1 \\
     &\quad - \cdots - l_{j,j-1} y_{j-1}\bigr)
     \end{aligned}
     $$
   - (ii) (**후진 대입**, backward substitution) $U$가 가역인 위삼각행렬이면, $Ux = b$인 하나뿐인 $x$는 $j = n, n-1, \dots, 1$의 순서로 다음 식에서 정해진다.
     $$
     \begin{aligned}
     x_j &= u_{j,j}^{-1}\bigl(b_j - u_{j,n} x_n \\
     &\quad - \cdots - u_{j,j+1} x_{j+1}\bigr)
     \end{aligned}
     $$
3. (앞 주 소행렬) $(L, U)$가 $A$의 LU 분해이면, 모든 $k \in \{1, \dots, n\}$에서 $(L^{[k]}, U^{[k]})$는 $A^{[k]}$의 LU 분해이고 $\det A^{[k]} = u_{1,1} u_{2,2} \cdots u_{k,k}$이다.
4. (존재와 유일) $k < n$인 모든 자연수 $k$에서 $\det A^{[k]} \ne 0$이면 $A$의 LU 분해가 정확히 하나 있다. $n = 1$이면 가정이 없다.
5. (가역행렬) $A$가 가역이라 하자. $A$의 LU 분해가 있는 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\det A^{[k]} \ne 0$일 때이다. 이때 분해는 하나뿐이고 $U$의 대각성분은 모두 $0$이 아니다.
6. (치환행렬을 왼쪽에서 곱하기) $\sigma$, $\tau$가 $\{1, \dots, n\}$에서 $\{1, \dots, n\}$으로의 전단사이고 $M$이 $n \times r$ 행렬이면, 모든 $j$, $k$에서 $(P_\sigma M)_{\sigma(j),k} = m_{j,k}$이다. 곧 $P_\sigma M$은 $M$의 $j$번째 행을 $\sigma(j)$번째 자리로 옮긴 행렬이다. 또 $P_\sigma P_\tau = P_{\sigma \circ \tau}$이다.
7. (행을 바꾼 분해) $A$가 아무 $n \times n$ 행렬이어도, $n \times n$ 치환행렬 $P$와 $PA$의 LU 분해 $(L, U)$가 있어 $L$의 모든 성분의 절댓값이 $1$ 이하이다. $A$가 가역이면 $U$도 가역이고, $b, x \in \mathbb{R}^n$에 대하여 $Ax = b$인 것은 정확히 $L(Ux) = Pb$일 때이다.
:::

:::english
Let $n$ be a natural number and let $A$ be an $n \times n$ matrix. Upper and lower triangular matrices are as in the entry on eigenvalues of triangular matrices, invertibility and inverses are as in the entry on invertible matrices, $\det$ is as in the entry on determinants, the leading principal submatrices $A^{[k]}$ are as in Sylvester's criterion, products of lists of real numbers are as in the entry on finite products of reals, the interchange matrices $P_{j,k}$ are as in the entry on elementary matrices, and the permutation matrix $P_\sigma$ of a bijection $\sigma$ is that of (3) in the entry on examples of orthogonal maps. The $(j, k)$ entry of $P_\sigma$ is $1$ if $j = \sigma(k)$ and $0$ otherwise.

**Definition.** A lower triangular matrix all of whose diagonal entries are $1$ is called a **unit lower triangular matrix**. If $L$ is an $n \times n$ unit lower triangular matrix, $U$ is an $n \times n$ upper triangular matrix and $A = LU$, then the ordered pair $(L, U)$ is called an **LU factorization** of $A$.

The following hold.

1. (Products and inverses of triangular matrices) If $L$ and $M$ are $n \times n$ lower triangular matrices, then so is $LM$, and $(LM)_{k,k} = l_{k,k} m_{k,k}$ for every $k$. If $L$ is invertible, then $L^{-1}$ is also lower triangular and $(L^{-1})_{k,k} = l_{k,k}^{-1}$. In particular, unit lower triangular matrices are invertible, and their products and inverses are unit lower triangular. The same holds for upper triangular matrices with "lower" replaced by "upper".
2. (Substitution) Let $b \in \mathbb{R}^n$.
   - (i) (**Forward substitution**) If $L$ is an invertible lower triangular matrix, then the unique $y$ with $Ly = b$ is determined by the following formula, taken in the order $j = 1, 2, \dots, n$.
     $$
     \begin{aligned}
     y_j &= l_{j,j}^{-1}\bigl(b_j - l_{j,1} y_1 \\
     &\quad - \cdots - l_{j,j-1} y_{j-1}\bigr)
     \end{aligned}
     $$
   - (ii) (**Backward substitution**) If $U$ is an invertible upper triangular matrix, then the unique $x$ with $Ux = b$ is determined by the following formula, taken in the order $j = n, n-1, \dots, 1$.
     $$
     \begin{aligned}
     x_j &= u_{j,j}^{-1}\bigl(b_j - u_{j,n} x_n \\
     &\quad - \cdots - u_{j,j+1} x_{j+1}\bigr)
     \end{aligned}
     $$
3. (Leading principal submatrices) If $(L, U)$ is an LU factorization of $A$, then for every $k \in \{1, \dots, n\}$ the pair $(L^{[k]}, U^{[k]})$ is an LU factorization of $A^{[k]}$, and $\det A^{[k]} = u_{1,1} u_{2,2} \cdots u_{k,k}$.
4. (Existence and uniqueness) If $\det A^{[k]} \ne 0$ for every natural number $k < n$, then $A$ has exactly one LU factorization. For $n = 1$ there is no hypothesis.
5. (Invertible matrices) Let $A$ be invertible. Then $A$ has an LU factorization exactly when $\det A^{[k]} \ne 0$ for every $k \in \{1, \dots, n\}$. In that case the factorization is unique and the diagonal entries of $U$ are all nonzero.
6. (Multiplying by a permutation matrix on the left) If $\sigma$ and $\tau$ are bijections from $\{1, \dots, n\}$ to $\{1, \dots, n\}$ and $M$ is an $n \times r$ matrix, then $(P_\sigma M)_{\sigma(j),k} = m_{j,k}$ for all $j$, $k$. That is, $P_\sigma M$ is $M$ with its $j$th row moved to position $\sigma(j)$. Moreover $P_\sigma P_\tau = P_{\sigma \circ \tau}$.
7. (Factorization after exchanging rows) For an arbitrary $n \times n$ matrix $A$ there are an $n \times n$ permutation matrix $P$ and an LU factorization $(L, U)$ of $PA$ such that every entry of $L$ has absolute value at most $1$. If $A$ is invertible, then $U$ is invertible as well, and for $b, x \in \mathbb{R}^n$ we have $Ax = b$ exactly when $L(Ux) = Pb$.
:::

## 직관

연립일차방정식을 소거로 풀 때는 첫 행의 배수를 아래 행에서 빼서 첫 열을 비우고, 다음 열로 넘어가 같은 일을 합니다. 끝나면 위삼각행렬 $U$가 남습니다. 이때 뺀 배수들을 버리지 않고 그 자리에 적어 두면 단위 아래삼각행렬 $L$이 되고, 두 행렬을 곱하면 처음 행렬이 돌아옵니다. LU 분해는 소거의 기록입니다.

기록이 있으면 오른쪽 변 $b$가 바뀌어도 소거를 되풀이하지 않습니다. $Ly = b$를 위에서부터, $Ux = y$를 아래에서부터 한 줄씩 풀면 됩니다. 삼각행렬의 연립은 한 줄에 새로 나오는 미지수가 하나뿐이어서 (2)처럼 식이 곧바로 나옵니다.

소거가 막히는 것은 나눌 자리에 $0$이 왔을 때입니다. (3)은 그 자리의 수가 앞 주 소행렬식의 몫임을 말하고, (4)와 (5)의 조건이 거기서 나옵니다. $u_{n,n}$으로는 나눌 일이 없으므로 (4)는 $k = n$을 묻지 않습니다. 증명은 소거를 한 단계씩 따라가는 대신 행렬을 "처음 $n - 1$개"와 "마지막 하나"로 나누어, 마지막 행과 열이 어떻게 정해지는지를 봅니다.

나눌 자리에 $0$이 왔을 때 아래쪽 행과 바꾸면 소거를 이어 갈 수 있습니다. 바꿀 행을 절댓값이 가장 큰 것으로 고르면 빼는 배수의 절댓값이 모두 $1$ 이하가 됩니다. 이것이 (7)입니다.

## 증명

:::idea
(4)는 $n$에 대한 귀납이다. $A$를 왼쪽 위 $(n-1) \times (n-1)$ 블록과 나머지로 나누면 $A = LU$가 네 개의 등식으로 나뉘고, 하나는 귀납 가정이, 나머지는 가역인 삼각행렬이 하나로 정해 준다. (7)도 귀납이지만 이번에는 첫 행과 첫 열을 떼어 내고, 남은 블록에서 얻은 치환행렬을 전체로 넓힌다.
:::

:::hint
(4)에서 $A = \begin{pmatrix} B & C \\ D & S \end{pmatrix}$로 나누고 $L = \begin{pmatrix} L' & O \\ Z & I_1 \end{pmatrix}$, $U = \begin{pmatrix} U' & Y \\ O & T \end{pmatrix}$로 두어 곱해 보세요.
:::

:::hint
(7)에서 첫 열을 비운 뒤 남은 $(n-1) \times (n-1)$ 행렬에 치환행렬 $Q$를 쓰면, 이미 적어 둔 첫 열의 배수들도 $Q$로 함께 자리를 바꾸어야 합니다.
:::

:::proof
블록으로 쓴 행렬의 곱은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (1)의 (iii)으로 셈한다.

**(1).** 위삼각행렬의 곱에 관한 것은 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (6)의 (i)이다. $L$이 아래삼각인 것은 정확히 $L^T$가 위삼각일 때이고 두 행렬의 대각성분은 같으며, [[transpose|전치행렬]]의 (4)에 의해 $(LM)^T = M^T L^T$이므로 아래삼각행렬의 곱도 그렇다.

$L$이 가역인 아래삼각행렬이라 하자. [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (6)에 의해 $l_{j,j}$는 모두 $0$이 아니다. $X = L^{-1}$이라 하고 $k$를 고정하자. $j < k$이면 $x_{j,k} = 0$임을 $j$에 대한 귀납으로 보인다. $j < k$이고 $i < j$인 모든 $i$에서 $x_{i,k} = 0$이라 하자. $LX = I_n$의 $(j, k)$ 성분은 $0$이고, $i < j$인 항은 귀납 가정에 의해, $i > j$인 항은 $l_{j,i} = 0$이어서 $0$이므로 $l_{j,j} x_{j,k} = 0$이다. 따라서 $x_{j,k} = 0$이다. 곧 $X$는 아래삼각행렬이고, 앞 단락을 $LX = I_n$에 쓰면 $l_{k,k} x_{k,k} = 1$이다. 단위 아래삼각행렬은 대각성분이 모두 $1$이므로 가역이고, 나머지는 대각성분의 식에서 나온다. 위삼각행렬의 역은 [[inverse-matrix-properties|역행렬의 성질]]의 (4)로 전치하여 얻는다.

**(2).** $L$이 가역이므로 $Ly = b$인 $y$는 $L^{-1}b$ 하나이다. $l_{j,i} = 0$($i > j$)이므로 $Ly = b$의 $j$번째 등식은
$$
\begin{aligned}
&(l_{j,1} y_1 + \cdots + l_{j,j-1} y_{j-1}) \\
&\quad + l_{j,j} y_j = b_j
\end{aligned}
$$
이다. $l_{j,j} \ne 0$이므로 이것은 (i)의 식과 같은 말이고, 식의 오른쪽에는 $j$보다 작은 번호의 값만 나온다. (ii)도 같다. 오른쪽에는 $j$보다 큰 번호의 값만 나온다.

**(3).** 삼각행렬의 앞 주 소행렬은 같은 꼴의 삼각행렬이고, $L^{[k]}$의 대각성분은 $1$이다. $k = n$이면 $A^{[n]} = A$이므로 첫 주장은 가정이다. $k < n$이면 $g = k$, $h = n - k$로 블록을 나눈다. $L$의 왼쪽 위 블록은 $L^{[k]}$, 오른쪽 위 블록은 $O$이고 $U$의 왼쪽 위 블록은 $U^{[k]}$이므로, $LU$의 왼쪽 위 블록은 $L^{[k]}U^{[k]}$이다. 이것이 $A^{[k]}$이다. [[determinant-of-product|곱의 행렬식]]의 (1)과 삼각행렬의 행렬식의 (3), (4)에 의해 $\det A^{[k]} = 1 \cdot u_{1,1} \cdots u_{k,k}$이다.

**(4).** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 1$이면 $1 \times 1$ 단위 아래삼각행렬은 $I_1$뿐이고 모든 $1 \times 1$ 행렬은 위삼각이므로 $(I_1, A)$가 하나뿐인 분해이다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $g = n - 1$, $h = 1$로 $A = \begin{pmatrix} B & C \\ D & S \end{pmatrix}$로 쓰면 $B = A^{[n-1]}$이다. 실베스터 판정법의 (1)의 (iv)에 의해 $k < n - 1$이면 $B^{[k]} = A^{[k]}$이므로 귀납 가정에 의해 $B$의 LU 분해 $(L', U')$가 정확히 하나 있다. $n \times n$ 단위 아래삼각행렬과 위삼각행렬은 정확히
$$
\begin{aligned}
L &= \begin{pmatrix} L_1 & O \\ Z & I_1 \end{pmatrix}, \\
U &= \begin{pmatrix} U_1 & Y \\ O & T \end{pmatrix}
\end{aligned}
$$
꼴이다. 여기서 $L_1$은 $(n-1) \times (n-1)$ 단위 아래삼각행렬, $U_1$은 $(n-1) \times (n-1)$ 위삼각행렬이고 $Z$, $Y$, $T$는 크기가 맞는 아무 행렬이다. 곱을 셈하면 $A = LU$인 것은 정확히
$$
\begin{aligned}
L_1 U_1 &= B, & L_1 Y &= C, \\
Z U_1 &= D, & ZY + T &= S
\end{aligned}
$$
일 때이다. 첫 등식은 정확히 $L_1 = L'$, $U_1 = U'$일 때 성립한다. $\det B \ne 0$이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $B = L'U'$은 가역이고, [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (2)에 의해 $L'$과 $U'$도 가역이다. 따라서 나머지 세 등식은 정확히 $Y = L'^{-1}C$, $Z = DU'^{-1}$, $T = S - ZY$일 때 성립한다. 곧 LU 분해는 정확히 하나 있다.

**(5).** $A$가 가역이면 $\det A \ne 0$이다. $(L, U)$가 LU 분해이면 (3)에 의해 $u_{1,1} \cdots u_{n,n} = \det A \ne 0$이므로 실수의 유한 곱의 (5)에 의해 모든 $u_{k,k}$가 $0$이 아니고, 다시 (3)에 의해 모든 $\det A^{[k]}$가 $0$이 아니다. 거꾸로 모든 $\det A^{[k]}$가 $0$이 아니면 (4)에 의해 분해가 정확히 하나 있다.

**(6).** $(P_\sigma M)_{\sigma(j),k}$는 $P_\sigma$의 $\sigma(j)$번째 행과 $M$의 $k$번째 열로 셈한다. $\sigma$가 단사이므로 $P_\sigma$의 $\sigma(j)$번째 행에서 $0$이 아닌 성분은 $j$번째 자리의 $1$뿐이고, 그 값은 $m_{j,k}$이다. $M = P_\tau$이면 $(P_\sigma P_\tau)_{\sigma(j),k}$는 $j = \tau(k)$, 곧 $\sigma(j) = \sigma(\tau(k))$일 때 $1$이고 아닐 때 $0$이다. $\sigma$가 전사이므로 이것으로 모든 성분이 정해지고, $P_\sigma P_\tau = P_{\sigma \circ \tau}$이다.

**(7).** $n$에 대한 귀납으로 보인다. $n = 1$이면 $P = L = I_1$, $U = A$이다. $n \ge 2$이고 $n - 1$에서 성립한다고 하자. $|a_{1,1}|, \dots, |a_{n,1}|$의 최댓값을 주는 가장 작은 행 번호를 $i$라 하고, $i = 1$이면 $P_0 = I_n$, $i \ne 1$이면 $P_0 = P_{1,i}$로 둔다. 직교사상의 예와 반례의 (3)에 의해 어느 쪽이든 치환행렬이다. $g = 1$, $h = n - 1$로
$$
P_0 A = \begin{pmatrix} \Lambda & R \\ V & B \end{pmatrix}
$$
로 쓰고 $\Lambda = \begin{pmatrix} \lambda \end{pmatrix}$라 하자. $V$의 모든 성분은 절댓값이 $|\lambda|$ 이하이다. $\lambda \ne 0$이면 $W = \lambda^{-1}V$, $\lambda = 0$이면 $W = O$로 둔다. 뒤의 경우 $V = O$이므로 어느 쪽이든 $W\Lambda = V$이고, $W$의 성분은 절댓값이 $1$ 이하이다.

$(n-1) \times (n-1)$ 행렬 $B - WR$에 귀납 가정을 써서 치환행렬 $Q$와 $Q(B - WR)$의 LU 분해 $(L_1, U_1)$을 얻는다. $L_1$의 성분은 절댓값이 $1$ 이하이다. $\widehat{Q} = \begin{pmatrix} I_1 & O \\ O & Q \end{pmatrix}$는 치환행렬이다. $Q = P_\rho$이면 $\sigma(1) = 1$이고 $\sigma(j + 1) = \rho(j) + 1$인 전단사 $\sigma$에서 $\widehat{Q} = P_\sigma$이기 때문이다. 이제
$$
\begin{aligned}
L &= \begin{pmatrix} I_1 & O \\ QW & L_1 \end{pmatrix}, \\
U &= \begin{pmatrix} \Lambda & R \\ O & U_1 \end{pmatrix}
\end{aligned}
$$
로 둔다. $L$은 단위 아래삼각, $U$는 위삼각이고, (6)에 의해 $QW$의 성분은 $W$의 성분을 자리만 바꾼 것이므로 절댓값이 $1$ 이하이다. 또
$$
\begin{aligned}
LU &= \begin{pmatrix} \Lambda & R \\ QW\Lambda & QWR + L_1 U_1 \end{pmatrix} \\
&= \begin{pmatrix} \Lambda & R \\ QV & QB \end{pmatrix} \\
&= \widehat{Q} P_0 A
\end{aligned}
$$
이다. (6)에 의해 $P = \widehat{Q}P_0$은 치환행렬이다.

$A$가 가역이면 $PA = LU$가 가역이므로 $U$도 가역이다. 치환행렬 $P$가 가역이므로 $Ax = b$인 것은 정확히 $PAx = Pb$, 곧 $L(Ux) = Pb$일 때이다.
:::

## 예시와 반례

:::example[3 × 3 행렬을 분해해 연립방정식 풀기]
$$
A = \begin{pmatrix} 2 & -1 & 3 \\ 4 & 1 & 2 \\ -2 & 4 & 1 \end{pmatrix}
$$
에서 첫 행의 $2$배를 둘째 행에서, $-1$배를 셋째 행에서 빼면 둘째 행은 $(0, 3, -4)$, 셋째 행은 $(0, 3, 4)$가 됩니다. 다시 둘째 행의 $1$배를 셋째 행에서 빼면 $(0, 0, 8)$입니다. 뺀 배수를 자리에 적으면
$$
\begin{aligned}
L &= \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}, \\
U &= \begin{pmatrix} 2 & -1 & 3 \\ 0 & 3 & -4 \\ 0 & 0 & 8 \end{pmatrix}
\end{aligned}
$$
이고, 곱하면 $LU = A$입니다. 앞 주 소행렬식은 (3)에 의해 $2$, $2 \cdot 3 = 6$, $2 \cdot 3 \cdot 8 = 48$입니다.

$b = (4, 7, 3)$이면 전진 대입으로 $y_1 = 4$, $y_2 = 7 - 2 \cdot 4 = -1$, $y_3 = 3 + 4 + 1 = 8$이고, 후진 대입으로 $x_3 = 1$, $x_2 = (-1 + 4)/3 = 1$, $x_1 = (4 + 1 - 3)/2 = 1$입니다.
:::

:::counterexample[가역이지만 LU 분해가 없는 행렬]
$A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 가역이지만 $\det A^{[1]} = 0$이므로 (5)에 의해 LU 분해가 없습니다. 직접 보아도 $A = LU$이면 $u_{1,1} = 0$이어서 $a_{2,1} = l_{2,1} u_{1,1} = 0$이 되어 $a_{2,1} = 1$과 어긋납니다. 두 행을 바꾸면 $P_{1,2}A = I_2$이고 이것은 $(I_2, I_2)$로 분해됩니다.
:::

:::counterexample[가역이 아니어도 분해가 하나뿐인 행렬]
$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$은 $\det A = 0$이지만 $\det A^{[1]} = 1$이므로 (4)에 의해 LU 분해가 정확히 하나 있습니다.
$$
\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}
$$
그래서 "분해가 있고 하나뿐이다"에서 "모든 앞 주 소행렬식이 $0$이 아니다"를 얻으려면 (5)처럼 $A$가 가역이라는 가정이 있어야 합니다.
:::

:::counterexample[분해가 여럿인 대각행렬]
$A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$은 $\det A^{[1]} = 0$입니다. 모든 실수 $l$에서
$$
\begin{pmatrix} 1 & 0 \\ l & 1 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}
$$
이므로 LU 분해가 있지만 하나뿐이 아닙니다. (4)의 가정이 빠지면 존재와 유일이 따로 깨질 수 있습니다.
:::

## 확인 질문

:::check[(7)의 치환행렬 $P$는 하나로 정해지는가?]
그렇지 않을 수 있습니다. $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$의 첫 열은 두 성분의 절댓값이 같습니다. $P = I_2$이면 $L = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, $U = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}$이고, $P = P_{1,2}$이면 $L = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$, $U = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$입니다. 두 경우 모두 $L$의 성분은 절댓값이 $1$ 이하입니다.
:::

:::check[분해 $PA = LU$를 알 때 $\det A$를 $U$에서 읽을 수 있는가?]
부호까지는 $P$를 함께 보아야 합니다. (3)에 의해 $\det(PA) = u_{1,1} \cdots u_{n,n}$입니다. $P^T P = I_n$이고 전치해도 행렬식은 같으므로([[determinant-of-transpose|전치행렬의 행렬식]]의 (1)) $(\det P)^2 = 1$이고, $\det P$는 $1$이거나 $-1$입니다. 그래서 $|\det A| = |u_{1,1} \cdots u_{n,n}|$입니다. 위의 반례 가운데 $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$에서는 $u_{1,1}u_{2,2} = 1$이지만 $\det A = -1$입니다.
:::
