---
title: 두 이차형식의 동시 대각화
title_en: Simultaneous Diagonalization of Two Quadratic Forms
aliases: [비의 고윳값, 동시 대각화, 일반화된 고윳값 문제, simultaneous diagonalization of two quadratic forms, generalized symmetric eigenvalue problem, relative eigenvalues]
kind: theorem
field: linear-algebra
msc: ["15A63", "15A18", "70J10"]
level: undergrad
summary: 두 이차형식 가운데 하나가 양의 정부호이면 변수를 한 번 바꾸어 둘을 함께 제곱의 합으로 만들 수 있다. 이때 앞의 것의 계수를 모두 1 로 맞추면 뒤의 것의 계수는 변수를 바꾼 방법과 무관하게 정해지고, 이 수들을 비의 고윳값이라 한다.
requires: [real-number-arithmetic, square-root-exists, power-of-a-real-number, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, inverse-matrix-properties, one-sided-inverse-of-square-matrix, diagonalizable, eigenvalue-and-eigenvector, determinant, determinant-of-product, determinant-and-invertibility, finite-product-of-reals, dimension, isomorphism, isomorphic-iff-equal-dimension, kernel-and-range, standard-inner-product, orthonormal-basis, orthogonal-matrix, self-adjoint-map, quadratic-form, positive-definite-matrix, positive-semidefinite-square-root, ordered-eigenvalues, sylvester-law-of-inertia]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "4.3.1절 Normal Modes, 식 (4.25)–(4.29), p.81; 세 이차형식에 대한 말은 4.3.1절의 끝 문단, p.82"
    checked: original
    note: "출처는 운동에너지의 행렬 T 를 직교행렬로 대각화하고, 대각성분의 제곱근의 역수로 눈금을 바꾸고, 바뀐 V 를 다시 직교행렬로 대각화하는 세 단계로 변환 P = P₁P₂P₃ 를 만든다. 이 항목의 (1)은 앞의 두 단계를 양의 정부호 제곱근의 역행렬 하나로 바꾼 것이다. 출처의 T 와 V 가 이 항목의 M 과 K 이고, 출처의 V 는 양의 준정부호이지만 이 항목의 K 는 대칭이기만 하면 된다. 출처는 식 (4.29) 뒤에서 대각성분을 V 의 고윳값이라고도 부르는데, 이 항목에서는 M 에 대한 비의 고윳값이라 하고 K 의 고윳값과 구별한다. 예시 '비의 고윳값은 $K$의 고윳값과 다를 수 있다'가 두 수가 다른 예이다. 출처는 세 이차형식은 일반적으로 함께 대각화되지 않는다고 적고, 반례 '이차형식이 셋일 때'가 그 예이다."
  - ref: nicacio-williamson-theorem
    loc: "보충 자료 SM3절 Oscillations in Lagrangian Mechanics, 식 (SM-25)–(SM-28), Supplementary Material-2–3"
    checked: original
    note: "T 의 제곱근의 역행렬을 U 의 양쪽에 곱한 대칭행렬을 직교행렬로 대각화하고, 고윳값이 det(U − λT) = 0 의 근임을 적는다. 이 항목의 증명이 이 길을 따른다. 출처는 T 와 U 가 모두 양의 정부호인 경우를 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 이차형식 $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]], 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], $\operatorname{diag}$는 [[diagonalizable|대각화 가능]]의 것이고, [[matrix|행렬]] $P$의 $k$번째 열은 $\mathbf{p}_k$로 쓴다. $K$와 $M$은 $n \times n$ 대칭행렬이고 **$M$은 양의 정부호**이다.

**비의 고윳값.** [[positive-semidefinite-square-root|양의 준정부호 제곱근]] $R = \sqrt{M}$은 가역인 대칭행렬이다. $N = R^{-1} K R^{-1}$은 대칭행렬이고, 그 $k$번째로 작은 고윳값([[ordered-eigenvalues|크기순 고윳값]])
$$
\lambda_k(K, M) = \lambda^\uparrow_k(N)
$$
을 $K$의 $M$에 대한 **$k$번째 비의 고윳값**이라 한다($1 \le k \le n$). 곧 $\lambda_1(K, M) \le \cdots \le \lambda_n(K, M)$이다. 아래에서 $\lambda_k = \lambda_k(K, M)$이다.

1. (동시 대각화) $P^T M P = I_n$이고 $P^T K P = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$인 가역 $n \times n$ 행렬 $P$가 있다. 이런 $P$에 대하여 모든 $y \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   q_M(Py) &= y_1^2 + \cdots + y_n^2, \\
   q_K(Py) &= \lambda_1 y_1^2 + \cdots + \lambda_n y_n^2
   \end{aligned}
   $$
   이다.
2. (수의 유일성) $P$가 $n \times n$ 행렬이고 $P^T M P = I_n$이며 어떤 실수 $d_1, \dots, d_n$에 대하여 $P^T K P = \operatorname{diag}(d_1, \dots, d_n)$이면, $P$는 가역이고 $d_1, \dots, d_n$을 작은 것부터 늘어놓은 열은 $\lambda_1, \dots, \lambda_n$이다.
3. (근과 중복도) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\det(K - xM) \\
   &= \det M \cdot (\lambda_1 - x) \cdots (\lambda_n - x)
   \end{aligned}
   $$
   이다. 실수 $\mu$에 대하여 $\lambda_k = \mu$인 $k$의 개수는 $\{v \in \mathbb{R}^n : Kv = \mu Mv\}$의 [[dimension|차원]]이다. 특히 $\mu$가 비의 고윳값인 것은 정확히 $Kv = \mu Mv$인 $v \ne 0$이 있을 때이고, 또 정확히 $\det(K - \mu M) = 0$일 때이다.
4. (열로 쓴 조건) $n \times n$ 행렬 $P$와 실수 $d_1, \dots, d_n$에 대하여, $P^T M P = I_n$이고 $P^T K P = \operatorname{diag}(d_1, \dots, d_n)$인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $\langle M\mathbf{p}_j, \mathbf{p}_k \rangle$는 $j = k$이면 $1$, $j \ne k$이면 $0$이다.
   - (ii) 모든 $k$에서 $K\mathbf{p}_k = d_k M\mathbf{p}_k$이다.
5. (부호) $\lambda_k > 0$인 $k$의 개수는 $K$의 [[sylvester-law-of-inertia|양의 관성지수]] $n_+(K)$이고 $\lambda_k < 0$인 $k$의 개수는 음의 관성지수 $n_-(K)$이다. 특히 $K$가 양의 정부호인 것은 정확히 $\lambda_1 > 0$일 때이고, 양의 준정부호인 것은 정확히 $\lambda_1 \ge 0$일 때이다.
6. ($M = I_n$) $\lambda_k(K, I_n) = \lambda^\uparrow_k(K)$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product. Let $K$ and $M$ be symmetric $n \times n$ matrices with $M$ positive definite, and write $\mathbf{p}_k$ for the $k$-th column of a matrix $P$. The square root $R = \sqrt{M}$ is an invertible symmetric matrix, and $N = R^{-1}KR^{-1}$ is symmetric. Its $k$-th smallest eigenvalue $\lambda_k = \lambda_k(K, M) = \lambda^\uparrow_k(N)$ is called the $k$-th **eigenvalue of $K$ relative to $M$**. (1) There is an invertible $P$ with $P^TMP = I_n$ and $P^TKP = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$; for such $P$ one has $q_M(Py) = y_1^2 + \cdots + y_n^2$ and $q_K(Py) = \lambda_1y_1^2 + \cdots + \lambda_ny_n^2$ for all $y$. (2) If $P^TMP = I_n$ and $P^TKP = \operatorname{diag}(d_1, \dots, d_n)$ for some real numbers $d_k$, then $P$ is invertible and the numbers $d_k$, listed in increasing order, are $\lambda_1, \dots, \lambda_n$. (3) $\det(K - xM) = \det M \cdot (\lambda_1 - x)\cdots(\lambda_n - x)$ for all real $x$. For real $\mu$, the number of $k$ with $\lambda_k = \mu$ is the dimension of $\{v : Kv = \mu Mv\}$; in particular $\mu$ is a relative eigenvalue exactly when $Kv = \mu Mv$ for some $v \ne 0$, and exactly when $\det(K - \mu M) = 0$. (4) The two equations in (2) hold exactly when (i) $\langle M\mathbf{p}_j, \mathbf{p}_k\rangle$ is $1$ for $j = k$ and $0$ for $j \ne k$, and (ii) $K\mathbf{p}_k = d_kM\mathbf{p}_k$ for all $k$. (5) The numbers of positive and of negative $\lambda_k$ are the positive and negative indices of inertia of $K$; in particular $K$ is positive definite exactly when $\lambda_1 > 0$ and positive semidefinite exactly when $\lambda_1 \ge 0$. (6) $\lambda_k(K, I_n) = \lambda^\uparrow_k(K)$.
:::

## 직관

양의 정부호인 $M$은 $\mathbb{R}^n$에 길이를 재는 새로운 자를 줍니다. $x$의 길이의 제곱을 $\langle Mx, x \rangle$으로 재는 것입니다. 이 자로 재었을 때 길이가 $1$이고 서로 직교하는 기저를 쓰면, $M$의 이차형식은 보통의 길이의 제곱 $y_1^2 + \cdots + y_n^2$이 됩니다. 그러고 나면 남은 $K$ 하나만 직교행렬로 대각화하면 되는데, 직교행렬은 방금 만든 $y_1^2 + \cdots + y_n^2$을 흐트러뜨리지 않습니다. 그래서 두 이차형식이 함께 제곱의 합이 됩니다.

$n = 1$이면 $K = (k)$, $M = (m)$은 수이고 비의 고윳값은 비 $k/m$ 하나입니다. $n$이 크면 이런 비가 $n$개 나옵니다. $\mathbf{p}_k$ 방향에서 $\langle Kx, x \rangle$는 $\langle Mx, x \rangle$의 $\lambda_k$배입니다.

보통의 고윳값은 $Kv = \mu v$를 풀지만 여기서는 $Kv = \mu Mv$를 풉니다. 오른쪽에 $M$이 끼어 있으므로 답은 $K$만으로 정해지지 않습니다. 고유벡터들도 보통의 뜻으로는 직교하지 않을 수 있고, $M$으로 잰 뜻으로 직교합니다. (4)의 (i)이 그 말입니다.

## 증명

:::idea
$x = R^{-1}z$로 바꾸면 $q_M(x)$는 $\lVert z \rVert^2$이 되고 $q_K(x)$는 $q_N(z)$가 된다. 이제 대칭행렬 $N$ 하나를 직교행렬로 대각화하면 된다. 거꾸로 (1)의 두 식을 만족하는 $P$는 모두 이렇게 얻어진다. $Q = RP$가 직교행렬이기 때문이다.
:::

:::hint
$K - xM = R(N - xI_n)R$이다.
:::

:::proof
**$N$에 대하여.** $M$이 양의 정부호이므로 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 (1), (4)에 의해 $R$은 $RR = M$인 가역 대칭행렬이다. [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $(R^{-1})^T = (R^T)^{-1} = R^{-1}$이므로 $R^{-1}$도 대칭행렬이고, $N = (R^{-1})^T K R^{-1}$은 [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해 대칭행렬이다. $R^{-1}MR^{-1} = I_n$이고 $K = RNR$이다.

**(1)** $u_1, \dots, u_n$을 $T_N$의 크기순 고윳값 기저라 하고([[ordered-eigenvalues|크기순 고윳값]]의 (1)) $\mathbf{q}_k = u_{n+1-k}$로 두면 $N\mathbf{q}_k = \lambda_k \mathbf{q}_k$이다. $k$번째 열이 $\mathbf{q}_k$인 행렬 $Q$는 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 직교행렬이다. $NQ$의 $k$번째 열은 $\lambda_k\mathbf{q}_k$이므로 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$에 대하여 $NQ = QD$, 곧 $Q^T N Q = D$이다. $P = R^{-1}Q$로 두면 $P$는 가역행렬의 곱이므로 가역이고
$$
\begin{aligned}
P^T M P &= Q^T R^{-1} M R^{-1} Q \\
&= Q^T Q = I_n, \\
P^T K P &= Q^T R^{-1} K R^{-1} Q \\
&= Q^T N Q = D
\end{aligned}
$$
이다. 두 이차형식의 식은 쌍선형 형식과 이차형식의 (5), (6)에서 나온다.

**(2)** $(P^T M)P = I_n$이므로 [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $P$는 가역이다. $Q = RP$로 두면 $Q^T Q = P^T RRP = P^T M P = I_n$이므로 $Q$는 직교행렬이고 그 열 $\mathbf{q}_1, \dots, \mathbf{q}_n$은 정규직교 기저이다. $P = R^{-1}Q$이므로
$$
\begin{aligned}
Q^T N Q &= P^T R N R P \\
&= P^T K P \\
&= \operatorname{diag}(d_1, \dots, d_n)
\end{aligned}
$$
이고, 왼쪽에 $Q$를 곱하면 모든 $k$에서 $N\mathbf{q}_k = d_k\mathbf{q}_k$이다. $\mathbf{q}_1, \dots, \mathbf{q}_n$을 $d_k$가 큰 것부터 다시 늘어놓으면 $T_N$의 크기순 고윳값 기저이므로, $d_1, \dots, d_n$을 작은 것부터 늘어놓은 열은 $\lambda^\uparrow_1(N), \dots, \lambda^\uparrow_n(N)$이다.

**(3)** (1)의 증명의 $Q$와 $D$에 대하여 $N = QDQ^T$이고, 실수 $x$에 대하여
$$
\begin{aligned}
K - xM &= R(N - xI_n)R, \\
N - xI_n &= Q(D - xI_n)Q^T
\end{aligned}
$$
이다. [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 $\det(K - xM) = \det R \cdot \det R \cdot \det(N - xI_n) = \det M \cdot \det(N - xI_n)$이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)을 대칭행렬 $N - xI_n$에 쓰면 $\det(N - xI_n) = (\lambda_1 - x)\cdots(\lambda_n - x)$이다.

$v \in \mathbb{R}^n$에 대하여 $Kv - \mu Mv = R(N - \mu I_n)Rv$이고 $R$은 가역이므로, $Kv = \mu Mv$인 것은 정확히 $N(Rv) = \mu Rv$일 때이다. 따라서 [[isomorphism|동형사상]] $T_R$은 $\{v : Kv = \mu Mv\}$를 $\operatorname{Ker}(T_N - \mu i)$로 옮기고, 두 부분공간의 차원은 같다([[isomorphic-iff-equal-dimension|유한차원 공간이 동형일 조건]]의 (1)). 뒤의 것의 차원은 크기순 고윳값의 (2)의 (i)에 의해 $\lambda_k = \mu$인 $k$의 개수이다. 이 개수가 $1$ 이상인 것은 정확히 $v \ne 0$이 있을 때이고, $\det M > 0$이므로 행렬식의 식에 의해 정확히 $\det(K - \mu M) = 0$일 때이다.

**(4)** $P^T M P$의 $(k, j)$ 성분은 $\langle \mathbf{p}_k, M\mathbf{p}_j \rangle$이므로([[standard-inner-product|표준내적]]의 (5)) (i)은 $P^T M P = I_n$과 같다. 이제 $P^T M P = I_n$이라 하면 (2)의 처음과 같이 $P$는 가역이고 $P^T$도 가역이다. $D = \operatorname{diag}(d_1, \dots, d_n)$에 대하여 $D = P^T M P D$이므로 $P^T K P = D$인 것은 정확히 $P^T(KP - MPD) = O$일 때, 곧 $KP = MPD$일 때이다. $KP$와 $MPD$의 $k$번째 열은 $K\mathbf{p}_k$와 $d_k M\mathbf{p}_k$이므로 이것은 (ii)이다.

**(5)** (1)의 $P$에 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 (3)을 쓰면 $n_+(K)$와 $n_-(K)$는 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$의 양수인 대각성분과 음수인 대각성분의 개수이다. 그 항목의 (5)의 (i), (ii)에 의해 $K$가 양의 정부호인 것은 정확히 $\lambda_k$가 모두 양수일 때, 양의 준정부호인 것은 정확히 음수인 $\lambda_k$가 없을 때이다. $\lambda_1$이 가장 작으므로 두 판정이 나온다.

**(6)** 양의 준정부호 제곱근의 (6)의 (ii)에 의해 $\sqrt{I_n} = I_n$이므로 $N = K$이다.
:::

## 예시와 반례

:::example[비의 고윳값은 $K$의 고윳값과 다를 수 있다]
$K = \begin{pmatrix} 2 & 2 \\ 2 & 8 \end{pmatrix}$, $M = \begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$이라 합시다. $R = \operatorname{diag}(1, 2)$이고 $N = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이므로 비의 고윳값은 $1$과 $3$입니다. 식으로도
$$
\begin{aligned}
&\det(K - xM) \\
&= (2 - x)(8 - 4x) - 4 \\
&= 4(1 - x)(3 - x)
\end{aligned}
$$
입니다. 한편 $K$의 고윳값은 $5 - \sqrt{13}$과 $5 + \sqrt{13}$이어서 비의 고윳값과 다릅니다.

$N$의 고유벡터 $(1, -1)$, $(1, 1)$을 길이 $1$로 맞추고 $R^{-1}$로 옮기면
$$
P = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ -1/2 & 1/2 \end{pmatrix}
$$
이고 $P^T M P = I_2$, $P^T K P = \operatorname{diag}(1, 3)$입니다. $P$의 두 열의 표준내적은 $\tfrac{1}{2}(1 - \tfrac{1}{4}) = \tfrac{3}{8}$이므로 두 열은 보통의 뜻으로 직교하지 않습니다. $M$을 끼운 내적은 $\tfrac{1}{2}(1 - 1) = 0$입니다.
:::

:::counterexample[둘 다 부정부호인 두 이차형식]
$M = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, $K = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이면 $\det(K - xM) = -1 - x^2$이고 실근이 없습니다. 가역행렬 $P$로 $P^T M P = \operatorname{diag}(a_1, a_2)$, $P^T K P = \operatorname{diag}(b_1, b_2)$가 되었다고 합시다. $M$이 가역이므로 $a_1 \ne 0$이고, $x = b_1/a_1$에서 $P^T(K - xM)P$의 첫째 대각성분이 $0$이 되어 $\det(K - xM) = 0$입니다. 실근이 없다는 것과 어긋나므로 이런 $P$는 없습니다.
:::

:::counterexample[이차형식이 셋일 때]
$I_2$, $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$을 봅시다. 가역행렬 $P$로 셋이 함께 대각행렬이 되었다고 합시다. $P^T I_2 P$의 대각성분은 $P$의 열의 길이의 제곱이므로 양수이고, 각 열을 그 길이로 나누면 $P$는 직교행렬이라 해도 됩니다. 그러면 $A$와 $B$는 $PDP^T$ 꼴의 두 행렬이므로 $AB = BA$입니다. 그런데 $AB = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$이고 $BA = \begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$입니다. 셋 가운데 하나가 양의 정부호여도 셋을 함께 대각화하지 못하는 예입니다.
:::

## 확인 질문

:::check[비의 고윳값은 행렬 $M^{-1}K$의 고윳값인가? $M^{-1}K$는 늘 대칭행렬인가?]
$Kv = \mu Mv$는 $M^{-1}Kv = \mu v$와 같은 말이므로, 비의 고윳값들은 정확히 $M^{-1}K$의 고윳값들입니다. 하지만 $M^{-1}K$는 대칭이 아닐 수 있습니다. 예시의 두 행렬에서 $M^{-1}K = \begin{pmatrix} 2 & 2 \\ 1/2 & 2 \end{pmatrix}$입니다. 그래서 대칭행렬의 정리를 쓰려면 $M^{-1}K$ 대신 $R^{-1}KR^{-1}$을 봅니다.
:::

:::check[$c$가 실수일 때 $\lambda_k(K + cM, M)$은 무엇인가?]
$\lambda_k(K, M) + c$입니다. (1)의 $P$에 대하여 $P^T(K + cM)P = \operatorname{diag}(\lambda_1 + c, \dots, \lambda_n + c)$이므로 (2)를 쓰면 됩니다.
:::
