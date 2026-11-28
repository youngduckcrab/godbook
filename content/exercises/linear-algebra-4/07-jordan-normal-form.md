---
written_by: Claude
status: reviewed
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 연습문제(조르당 꼴과 조르당 기저 구하기), src/jc/jc4.tex:3624–3997"
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 연습문제(특성다항식과 최소다항식이 같으면 닮았는가), src/jc/jc4.tex:4456–4478"
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 2절 Diagonalization, 연습문제 2.1 (p.114)"
added: 2026-11-28
---

:::exercise[두 고윳값이 모두 중복된 한 4 × 4 행렬의 조르당 기저]
다음 행렬을 생각하자.

$$
A = \begin{pmatrix} 2 & 1 & 1 & 0 \\ -1 & 0 & 0 & 1 \\ 0 & 0 & -3 & -2 \\ 0 & 0 & 2 & 1 \end{pmatrix}
$$

1. $p_A$와 그 완전 인수분해를 구하라.
2. $\lambda = 1$과 $\lambda = -1$에서 $0$ 이상인 모든 정수 $k$에 대하여 $\dim\{x : (A - \lambda I_4)^k x = 0\}$을 구하고, $T_A$의 조르당 기저에서 고윳값마다 길이가 $k$인 사슬이 몇 개인지 구하라.
3. $T_A$의 조르당 기저를 하나 구하고, 조르당 행렬 $M$과 가역행렬 $Q$로 $A = QMQ^{-1}$이라 써라.
:::

:::solution
조르당 사슬, 사슬의 모임, 이어 붙인 열, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다. 일반화된 고유공간은 [[generalized-eigenspace|일반화된 고유공간]]의 것이다. 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2)로 성분마다 계산하고, $M^2 = MM$은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)이다. $e_1, \dots, e_4$는 $\mathbb{R}^4$의 [[standard-basis|표준기저]]이다.

**(1)** $A$는 $g = h = 2$에 대하여 왼쪽 위 블록 $B = \begin{pmatrix} 2 & 1 \\ -1 & 0 \end{pmatrix}$, 오른쪽 아래 블록 $D = \begin{pmatrix} -3 & -2 \\ 2 & 1 \end{pmatrix}$, 왼쪽 아래 블록 $O$인 블록 위삼각행렬이므로, [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (5)에 의해 $p_A = p_B\, p_D$이다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)에 의해 $\operatorname{tr} B = 2$, $\det B = 0 + 1 = 1$, $\operatorname{tr} D = -2$, $\det D = -3 + 4 = 1$이므로 모든 실수 $x$에서 $p_B(x) = (x - 1)^2$, $p_D(x) = (x + 1)^2$이다. 따라서 $p_A = (-1)^4 (t - 1)^2 (t - (-1))^2$이고([[product-of-polynomial-functions|다항함수의 곱]]), $r = 2$, $\mu = (1, -1)$, $m = (2, 2)$가 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 뜻의 완전 인수분해이다.

**(2)** $d_k = \dim\{x : (A - I_4)^k x = 0\}$, $d'_k = \dim\{x : (A + I_4)^k x = 0\}$으로 쓴다. [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (1)에 의해 $d_0 = d'_0 = 0$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)로 계산하면

$$
\begin{aligned}
(A - I_4)x &= (x_1 + x_2 + x_3, \\
&\qquad -x_1 - x_2 + x_4, \\
&\qquad -4x_3 - 2x_4,\ 2x_3)
\end{aligned}
$$

이므로, 이것이 $0$이면 $x_3 = 0$, $x_4 = 0$, $x_1 + x_2 = 0$이고 핵은 $\operatorname{span}((1, -1, 0, 0))$이다. 곧 $d_1 = 1$이다. 성분마다 곱하면 $(A - I_4)^2$의 처음 두 열은 $0$이고 셋째·넷째 행은 $(0, 0, 12, 8)$, $(0, 0, -8, -4)$이며 첫째·둘째 행은 $(0, 0, -3, -1)$, $(0, 0, 1, -1)$이다. $(A - I_4)^2 x = 0$이면 $x_3 - x_4 = 0$과 $-3x_3 - x_4 = 0$에서 $x_3 = x_4 = 0$이고, 거꾸로 $x_3 = x_4 = 0$이면 $(A - I_4)^2 x = 0$이므로 핵은 $\operatorname{span}(e_1, e_2)$이고 $d_2 = 2$이다. [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 (5)에 의해 이 핵이 $G_1(A)$이다. $k \ge 2$이면 [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (1)과 일반화된 고유공간의 (1), (7)에 의해 $G_1(A) \subseteq \{x : (A - I_4)^k x = 0\} \subseteq G_1(A)$이므로 $d_k = 2$이다.

같은 방법으로

$$
\begin{aligned}
(A + I_4)x &= (3x_1 + x_2 + x_3, \\
&\qquad -x_1 + x_2 + x_4, \\
&\qquad -2x_3 - 2x_4, \\
&\qquad 2x_3 + 2x_4)
\end{aligned}
$$

이다. 이것이 $0$이면 $x_4 = -x_3$이고, $3x_1 + x_2 = -x_3$과 $-x_1 + x_2 = x_3$을 빼면 $4x_1 = -2x_3$이므로 핵은 $\operatorname{span}((1, -1, -2, 2))$이고 $d'_1 = 1$이다. $(A + I_4)^2$의 셋째·넷째 행은 $0$이고 첫째·둘째 행은 $(8, 4, 1, -1)$, $(-4, 0, 1, 3)$이다. $(A + I_4)^2 x = 0$이면 둘째 식에서 $x_3 = 4x_1 - 3x_4$이고, 이것을 첫째 식에 넣으면 $12x_1 + 4x_2 - 4x_4 = 0$, 곧 $x_2 = x_4 - 3x_1$이다. 거꾸로 이 두 식을 만족하면 두 식이 성립하므로 핵은 $\operatorname{span}\bigl((1, -3, 4, 0),\ (0, 1, -3, 1)\bigr)$이다. 두 벡터는 첫째·넷째 값을 보면 일차독립이므로 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $d'_2 = 2$이다. 이 핵이 $G_{-1}(A)$이고, 위와 같은 이유로 $k \ge 2$이면 $d'_k = 2$이다.

[[jordan-normal-form|조르당 표준형]]의 (2)에 의해 $T_A$의 조르당 기저가 있다. 그 어느 것에서든 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (3)에 의해, $1$에 속하고 길이가 $k$인 사슬의 개수는 $2d_k - d_{k-1} - d_{k+1}$이다. $k = 1$이면 $2 - 0 - 2 = 0$, $k = 2$이면 $4 - 1 - 2 = 1$, $k \ge 3$이면 $4 - 2 - 2 = 0$이다. 고윳값 $-1$에서도 $d'$이 같으므로 길이 $2$인 사슬이 하나이고 다른 길이의 사슬은 없다. 같은 항목의 (3)의 (i)과 [[algebraic-multiplicity|두 중복도]]의 (1)에 의해 고윳값이 아닌 실수에 속하는 사슬은 없다.

**(3)** $(A - I_4)e_1 = (1, -1, 0, 0) \ne 0$이고 $(A - I_4)(1, -1, 0, 0) = 0$이므로, $b_1 = (1, -1, 0, 0)$, $b_2 = e_1$은 $1$에 속하는 $T_A$의 조르당 사슬이다([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $T_A - 1\, i = T_{A - I_4}$). $v = (1, -3, 4, 0)$이면 $8 - 12 + 4 - 0 = 0$, $-4 + 0 + 4 + 0 = 0$이므로 $(A + I_4)^2 v = 0$이고,

$$
(A + I_4)v = (4,\ -4,\ -8,\ 8) \ne 0
$$

이다. [[matrix-product|행렬의 곱]]의 (1)에 의해 $(A + I_4)\bigl((A + I_4)v\bigr) = (A + I_4)^2 v = 0$이므로, $w_1 = (4, -4, -8, 8)$, $w_2 = v$는 $-1$에 속하는 $T_A$의 조르당 사슬이다. 조르당 사슬의 (5)로 두 사슬을 합친 모임($R = 2$, $\lambda = (1, -1)$, $p = (2, 2)$)의 이어 붙인 열은 $b_1, b_2, w_1, w_2$이고, 이것을 열로 하는 행렬은

$$
Q = \begin{pmatrix} 1 & 1 & 4 & 1 \\ -1 & 0 & -4 & -3 \\ 0 & 0 & -8 & 4 \\ 0 & 0 & 8 & 0 \end{pmatrix}
$$

이다. $Q$는 블록이 $\begin{pmatrix} 1 & 1 \\ -1 & 0 \end{pmatrix}$, $\begin{pmatrix} -8 & 4 \\ 8 & 0 \end{pmatrix}$인 블록 위삼각행렬이므로 블록 삼각행렬의 행렬식의 (2)에 의해 $\det Q = 1 \cdot (0 - 32) = -32 \ne 0$이다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (3)에 의해 $Q$는 가역이고, [[invertible-matrix|가역행렬]]의 (3)에 의해 이어 붙인 열은 $\mathbb{R}^4$의 기저이다. 따라서 이 모임은 $T_A$의 조르당 기저이다.

조르당 사슬의 (6)의 (i)에 의해 이 기저 $c$에서 $[T_A]_c$는 블록이 차례로 $J_2(1)$, $J_2(-1)$인 조르당 행렬

$$
M = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ 0 & 0 & 0 & -1 \end{pmatrix}
$$

이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $M = Q^{-1}AQ$, 곧 $A = QMQ^{-1}$이다. 열마다 확인하면 $AQ$의 열은 $Ab_1 = b_1$, $Ab_2 = b_1 + b_2$, $Aw_1 = -w_1$, $Aw_2 = w_1 - w_2$이고 이것은 $QM$의 열과 같다. 예컨대 $Ae_1 = (2, -1, 0, 0) = b_1 + e_1$이다.
:::

:::exercise[멱영행렬과 그 실수배]
$n$이 자연수이고 $N$이 $n \times n$ 멱영행렬이며 $c$가 실수라 하자.

1. $c \ne 0$이면 $N$과 $cN$이 닮았음을 보여라.
2. $c = 0$이면 $N$과 $cN$이 닮은 것은 정확히 $N = O$일 때임을 보여라.
:::

:::solution
멱영행렬은 [[nilpotent-map|멱영사상]]의 것이고, 계수는 [[rank-of-a-matrix|행렬의 계수]]의 것, 닮음은 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 것이다. $m$을 $N$의 멱영지수라 하자.

**(1)** [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (iv)에 의해 모든 $k$에서 $(cN)^k = c^k N^k$이므로 $(cN)^m = c^m O = O$이고 $cN$도 멱영이다. [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (4)에 의해 $p_N = p_{cN} = (-1)^n t^n$이고, 길이 $1$인 열 $\mu_1 = 0$, $m_1 = n$이 완전 인수분해이므로 두 특성다항식은 [[split-characteristic-polynomial|완전히 인수분해된다]]. [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (6)에 의해, 모든 실수 $\lambda$와 $1 \le k \le n$에서 $\operatorname{rank}(N - \lambda I_n)^k = \operatorname{rank}(cN - \lambda I_n)^k$임을 보이면 된다.

$\lambda = 0$이면 두 행렬은 $N^k$와 $(cN)^k = c^k N^k$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $c^k \ne 0$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (3), (4)에 의해 $c^k N^k = N^k (c^k I_n)$이고 $N^k = (c^k N^k)(c^{-k} I_n)$이므로, 행렬의 계수의 (7)에 의해 $\operatorname{rank}(c^k N^k) \le \operatorname{rank} N^k$이고 $\operatorname{rank} N^k \le \operatorname{rank}(c^k N^k)$이다. 따라서 두 계수는 같다.

$\lambda \ne 0$이면 멱영사상의 (5)의 (iv)에 의해 $N$과 $cN$의 고윳값은 $0$뿐이므로 $\lambda$는 두 행렬의 고윳값이 아니고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $N - \lambda I_n$과 $cN - \lambda I_n$은 가역이다. 가역행렬 $G$에 대하여 $G^0 = I_n$은 가역이고([[inverse-matrix-properties|역행렬의 성질]]의 (1)), $G^k$가 가역이면 $G^{k+1} = G^k G$도 가역이므로(같은 항목의 (3)) [[mathematical-induction|수학적 귀납법]]에 의해 모든 $G^k$가 가역이다. 행렬의 계수의 (5)에 의해 두 계수는 모두 $n$이다.

**(2)** $c = 0$이면 $cN = O$이다. $Q$가 가역이면 행렬의 곱의 정의에 의해 $Q^{-1}OQ = O$이므로, $O$와 닮은 행렬은 $O$뿐이다. 따라서 $N$이 $O$와 닮은 것은 정확히 $N = O$일 때이다($N = O$이면 $Q = I_n$으로 닮았다).
:::

:::exercise[특성다항식이 완전히 인수분해되는 행렬과 그 전치행렬]
$n$이 자연수라 하자.

1. $n \times n$ 행렬 $M$과 $0$ 이상인 정수 $k$에 대하여 $(M^T)^k = (M^k)^T$임을 보여라.
2. $A$가 $n \times n$ 행렬이고 $p_A$가 완전히 인수분해되면 $A$와 $A^T$가 닮았음을 보여라.
:::

:::solution
전치행렬은 [[transpose|전치행렬]]의 것이고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이며, 계수는 [[rank-of-a-matrix|행렬의 계수]]의 것이다.

**(1)** $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 전치행렬의 (3)에 의해 $(M^T)^0 = I_n = I_n^T = (M^0)^T$이다. $(M^T)^k = (M^k)^T$라 하자. 거듭제곱의 정의 $A^{k+1} = A^k A$, 귀납 가정, 전치행렬의 (4), 거듭제곱의 (5)의 (ii)의 $A^{k+1} = AA^k$에 의해

$$
\begin{aligned}
(M^T)^{k+1} &= (M^T)^k M^T = (M^k)^T M^T \\
&= (M M^k)^T = (M^{k+1})^T
\end{aligned}
$$

이다.

**(2)** [[characteristic-polynomial|특성다항식]]의 (3)에 의해 $p_{A^T} = p_A$이므로 $p_{A^T}$도 [[split-characteristic-polynomial|완전히 인수분해된다]]. 실수 $\lambda$에 대하여 전치행렬의 (1), (3)에 의해 $(A - \lambda I_n)^T = A^T - \lambda I_n$이고, (1)에 의해 모든 $k$에서

$$
(A^T - \lambda I_n)^k = \bigl((A - \lambda I_n)^k\bigr)^T
$$

이다. [[row-rank-equals-column-rank|행 계수와 열 계수]]의 (2)에 의해 $\operatorname{rank}(A^T - \lambda I_n)^k = \operatorname{rank}(A - \lambda I_n)^k$이다. 이것이 모든 실수 $\lambda$와 $1 \le k \le n$에서 성립하므로, [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (6)의 (ii)에서 (i)로 가면 $A$와 $A^T$는 닮았다.
:::

:::exercise[조르당 블록의 제곱과 닮은 조르당 행렬]
$p$가 자연수이고 $\lambda$가 실수라 하자.

1. $\lambda \ne 0$이면 $J_p(\lambda)^2$이 $J_p(\lambda^2)$과 닮았음을 보여라.
2. $J_4(0)^2$이 $J_4(0)$과 닮지 않았고, 블록이 $J_2(0)$, $J_2(0)$인 조르당 행렬과 닮았음을 보여라.
:::

:::solution
조르당 블록과 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이고, 계수는 [[rank-of-a-matrix|행렬의 계수]]의 것, 닮음 판정은 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (6)이다. $N = J_p(0)$, $J = J_p(\lambda)$로 쓰고, 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다.

**(1)** 조르당 블록과 조르당 행렬의 (1)의 (ii)에 의해 $J = \lambda I_p + N$이고 $J_p(\lambda^2) = \lambda^2 I_p + N$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (2), (3), (4)에 의해

$$
\begin{aligned}
J^2 &= (\lambda I_p + N)(\lambda I_p + N) \\
&= \lambda^2 I_p + 2\lambda N + N^2
\end{aligned}
$$

이다. $P = 2\lambda I_p + N$으로 두면 같은 성질에 의해 $J^2 - \lambda^2 I_p = 2\lambda N + N^2 = NP = PN$이다. $N$은 위삼각행렬이고 $I_p$는 대각행렬이므로 [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (6)의 (i)에 의해 $P$는 대각성분이 모두 $2\lambda$인 위삼각행렬이고, $2\lambda \ne 0$이므로 [[eigenvalues-of-triangular-matrix|삼각행렬의 고윳값]]의 (1)에 의해 $P$는 가역이다. 이 문제에서 $\lambda \ne 0$은 이곳에서 쓰인다.

$\mu = \lambda^2$인 경우. 거듭제곱의 (5)의 (iii)에 의해 $(J^2 - \lambda^2 I_p)^k = (NP)^k = N^k P^k$이다. [[inverse-matrix-properties|역행렬의 성질]]의 (1), (3)과 [[mathematical-induction|수학적 귀납법]]에 의해 $P^k$는 가역이다. 행렬의 계수의 (7)에 의해 $\operatorname{rank}(N^k P^k) \le \operatorname{rank} N^k$이고, $N^k = (N^k P^k)(P^k)^{-1}$이므로 $\operatorname{rank} N^k \le \operatorname{rank}(N^k P^k)$이다. 한편 $(J_p(\lambda^2) - \lambda^2 I_p)^k = N^k$이다. 따라서 모든 $k$에서 $\operatorname{rank}(J^2 - \lambda^2 I_p)^k = \operatorname{rank}(J_p(\lambda^2) - \lambda^2 I_p)^k$이다.

$\mu \ne \lambda^2$인 경우. 기저·닮음·대각·삼각과 다항식 대입의 (6)의 (ii)에 의해 $J^2$은 대각성분이 모두 $\lambda^2$인 위삼각행렬이므로, 삼각행렬의 고윳값의 (2)에 의해 $J^2$의 고윳값은 $\lambda^2$뿐이다. 조르당 블록과 조르당 행렬의 (1)의 (v)에 의해 $J_p(\lambda^2)$의 고윳값도 $\lambda^2$뿐이다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $J^2 - \mu I_p$와 $J_p(\lambda^2) - \mu I_p$는 가역이고, 위와 같이 그 거듭제곱도 가역이므로 행렬의 계수의 (5)에 의해 두 계수는 모두 $p$이다.

두 행렬은 위삼각행렬이므로 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (4)에 의해 특성다항식이 완전히 인수분해된다. 닮음 판정의 (6)의 (ii)에서 (i)로 가면 $J^2$과 $J_p(\lambda^2)$은 닮았다.

**(2)** $N = J_4(0)$이라 하자. 조르당 블록과 조르당 행렬의 (1)의 (iii)에 의해 $Ne_1 = 0$이고 $2 \le j \le 4$에서 $Ne_j = e_{j-1}$이다. [[matrix-product|행렬의 곱]]의 (1)에 의해 $N^2 x = N(Nx)$이므로 $N^2 e_1 = N^2 e_2 = 0$, $N^2 e_3 = e_1$, $N^2 e_4 = e_2$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)과 [[kernel-and-range|핵과 상]]의 (2)에 의해 $T_N$의 상은 $\operatorname{span}(0, e_1, e_2, e_3)$이고 $T_{N^2}$의 상은 $\operatorname{span}(0, 0, e_1, e_2)$이다. 표준기저의 몇 항으로 된 열 $e_1, e_2, e_3$과 $e_1, e_2$는 일차독립이므로 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $\operatorname{rank} N = 3$, $\operatorname{rank} N^2 = 2$이다($0$을 더 넣은 생성은 [[linear-combination-and-span|생성]]이 같다). $N^2$과 $N$이 닮았다면 닮음 판정의 (6)의 마지막 문장(특성다항식에 대한 가정 없이 (i)에서 (ii)로 간다)을 $\lambda = 0$, $k = 1$에 써서 $\operatorname{rank} N^2 = \operatorname{rank} N$이어야 하는데 $2 \ne 3$이다. 따라서 $N^2$은 $N$과 닮지 않았다.

위의 계산은 $e_1, e_3$과 $e_2, e_4$가 각각 길이 $2$인 $T_{N^2}$의 [[jordan-chain|조르당 사슬]]이라는 것이다($e_1 \ne 0$, $N^2 e_1 = 0$, $N^2 e_3 = e_1$이고 $e_2$에서도 같다). 첫 벡터의 열 $e_1, e_2$는 일차독립이므로 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (2)에 의해 이어 붙인 열 $c = e_1, e_3, e_2, e_4$는 $\mathbb{R}^4$의 기저이고, 이 모임은 $T_{N^2}$의 조르당 기저이다. 조르당 사슬의 (6)의 (i)에 의해 $[T_{N^2}]_c$는 블록이 $J_2(0)$, $J_2(0)$인 조르당 행렬 $M'$이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $c$를 열로 하는 가역행렬 $Q$로 $M' = Q^{-1}N^2 Q$이다.
:::

:::exercise[특성다항식과 최소다항식이 같지만 닮지 않은 두 4 × 4 행렬]
$M$을 블록이 $J_2(0)$, $J_2(0)$인 $4 \times 4$ 조르당 행렬, $M'$을 블록이 $J_2(0)$, $J_1(0)$, $J_1(0)$인 $4 \times 4$ 조르당 행렬이라 하자.

1. $p_M = p_{M'}$이고 $m_M = m_{M'} = X^2$임을 보여라.
2. $M$과 $M'$이 닮지 않았음을 보여라.
:::

:::solution
조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이고, 최소다항식은 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것, 계수는 [[rank-of-a-matrix|행렬의 계수]]의 것이다.

**(1)** 조르당 블록과 조르당 행렬의 (2)의 (iv)에 의해 $p_M = p_{M'} = (-1)^4 t^4$이다. 같은 항목의 (2)의 (ii)에 의해 $M$의 열은 차례로 $0, e_1, 0, e_3$이고 $M'$의 열은 $0, e_1, 0, 0$이므로, [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $Mx = (x_2, 0, x_4, 0)$, $M'x = (x_2, 0, 0, 0)$이다. [[matrix-product|행렬의 곱]]의 (1)에 의해 $M^2 x = M(Mx) = (0, 0, 0, 0)$이고 $M'^2 x = (0, 0, 0, 0)$이므로 행렬과 벡터의 곱의 (5)에 의해 $M^2 = M'^2 = O$이다.

$f = X^2$이면 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)의 (ii)에 의해 $f(M) = M^2 = O$이므로, 최소다항식의 (5)의 (i)에 의해 $m_M \mid X^2$이다. $X^2 = (X - 0)^2$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $m_M$은 $1$, $X$, $X^2$ 가운데 하나이다. 최소다항식의 (2)의 (iv)에 의해 $\deg m_M \ge 1$이므로 $m_M \ne 1$이고, $m_M = X$이면 $X(M) = M = O$이어야 하는데 $M$의 $(1, 2)$ 성분은 $1$이다. 따라서 $m_M = X^2$이다. 같은 논법으로($M'$의 $(1, 2)$ 성분도 $1$) $m_{M'} = X^2$이다.

**(2)** [[rank-of-a-matrix|행렬의 계수]]의 정의와 [[matrix-vector-product|행렬과 벡터의 곱]]의 (6)에 의해 $\operatorname{rank} M$은 $\operatorname{span}(0, e_1, 0, e_3) = \operatorname{span}(e_1, e_3)$의 차원 $2$이고, $\operatorname{rank} M'$은 $\operatorname{span}(e_1)$의 차원 $1$이다([[dimension-of-subspace|부분공간의 차원]]의 (4)). $M$과 $M'$이 닮았다면 [[jordan-form-uniqueness-and-similarity|조르당 꼴의 유일성과 닮음 판정]]의 (6)의 마지막 문장을 $\lambda = 0$, $k = 1$에 써서 두 계수가 같아야 하므로, $M$과 $M'$은 닮지 않았다. 특성다항식과 최소다항식이 같다는 것만으로는 닮음이 나오지 않는다.
:::
