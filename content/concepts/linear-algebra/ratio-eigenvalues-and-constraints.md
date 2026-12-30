---
title: 비의 고윳값의 최대최소와 끼임
title_en: Minimax and Interlacing for Relative Eigenvalues
aliases: [비의 고윳값의 단조성, 레일리 원리, 제약과 비의 고윳값, minimax principle for relative eigenvalues, Rayleigh principle, interlacing under constraints]
kind: theorem
field: linear-algebra
msc: ["15A42", "15A18", "70J10"]
level: undergrad
summary: 비의 고윳값을 두 이차형식의 비의 최대최소로 나타낸다. 그로부터 앞의 이차형식을 키우면 비의 고윳값이 줄지 않고, 앞의 것이 음이 아닐 때 뒤의 것을 키우면 늘지 않으며, 부분공간으로 제한하면 처음 값들 사이에 끼인다는 것을 얻는다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, matrix-product, transpose, subspace, linear-map, linear-independence, linear-combination-and-span, basis, dimension, dimension-of-subspace, isomorphism, isomorphism-and-bases, isomorphic-iff-equal-dimension, kernel-and-range, rank-of-a-matrix, standard-inner-product, norm-in-inner-product-space, self-adjoint-map, quadratic-form, positive-definite-matrix, positive-semidefinite-square-root, ordered-eigenvalues, courant-fischer-theorem, simultaneous-diagonalization-of-two-quadratic-forms]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 4절 Positive definite forms. Minimax characterization of eigenvalues and the Sylvester’s criterion of positivity, Theorem 4.3 (Minimax characterization of eigenvalues), pp.211–212 와 Corollary 4.4 (Intertwining of eigenvalues), pp.212–213"
    checked: original
    note: "출처는 이차형식 하나와 보통의 길이에 대한 최대최소와, 마지막 행과 열을 지운 행렬의 끼임을 다룬다. 이 항목의 M = I 인 경우이고, 끼임은 그 가운데 m = n − 1 이고 부분공간이 마지막 좌표가 0 인 벡터 전체일 때이다. 이 항목은 양의 정부호인 M 으로 잰 비에서 진술하고, M 의 제곱근으로 변수를 바꾸어 보통의 경우로 옮긴다. 출처는 고윳값을 큰 것부터 세고 이 항목은 작은 것부터 센다."
  - ref: brauner-analytical-mechanics
    loc: "4.3.1절 Normal Modes, 식 (4.25)–(4.29), p.81"
    checked: original
    note: "비의 고윳값이 나오는 자리이다. 출처의 T 와 V 가 이 항목의 M 과 K 이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $K$와 $M$은 $n \times n$ [[self-adjoint-map|대칭행렬]]이며 $M$은 [[positive-definite-matrix|양의 정부호]]이다. $k$번째 비의 고윳값 $\lambda_k(K, M)$은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 것이고, 작은 것부터 센다. 부분공간과 그 차원은 [[subspace|부분공간]]과 [[dimension-of-subspace|부분공간의 차원]]의 것이다. $x \in \mathbb{R}^n$이고 $x \ne 0$이면 $\langle Mx, x \rangle > 0$이므로
$$
r_{K,M}(x) = \frac{\langle Kx, x \rangle}{\langle Mx, x \rangle}
$$
로 쓴다. 아래에서 $1 \le k \le n$이고 $c$는 실수이다.

1. (어림) $V$가 $\mathbb{R}^n$의 부분공간이라 하자.
   - (i) $\dim V \ge k$이고 모든 $x \in V$에서 $\langle Kx, x \rangle \le c\langle Mx, x \rangle$이면 $\lambda_k(K, M) \le c$이다.
   - (ii) $\dim V \ge n - k + 1$이고 모든 $x \in V$에서 $\langle Kx, x \rangle \ge c\langle Mx, x \rangle$이면 $\lambda_k(K, M) \ge c$이다.
2. (최대최소)
   $$
   \begin{aligned}
   &\lambda_k(K, M) \\
   &= \min_{\dim V = k}\ \max_{\substack{x \in V \\ x \ne 0}} r_{K,M}(x) \\
   &= \max_{\dim V = n - k + 1}\ \min_{\substack{x \in V \\ x \ne 0}} r_{K,M}(x)
   \end{aligned}
   $$
   이다. $V$는 적힌 차원을 갖는 $\mathbb{R}^n$의 부분공간 전체에서 움직이고, 적힌 최댓값과 최솟값은 모두 있다. 특히 $\lambda_1(K, M)$과 $\lambda_n(K, M)$은 $x \ne 0$에서 $r_{K,M}(x)$의 최솟값과 최댓값이다.
3. ($K$를 키우기) $K'$도 $n \times n$ 대칭행렬이고 모든 $x$에서 $\langle Kx, x \rangle \le \langle K'x, x \rangle$이면 $\lambda_k(K, M) \le \lambda_k(K', M)$이다.
4. ($M$을 키우기) $K$가 양의 준정부호이고, $M'$이 $n \times n$ 대칭행렬이며 모든 $x$에서 $\langle Mx, x \rangle \le \langle M'x, x \rangle$이면, $M'$은 양의 정부호이고 $\lambda_k(K, M') \le \lambda_k(K, M)$이다.
5. (부분공간으로 제한하기) $1 \le m \le n$이고 $B$는 열이 [[linear-independence|일차독립]]인 $n \times m$ 행렬이며 $U$는 그 열이 [[linear-combination-and-span|생성]]하는 $\mathbb{R}^n$의 부분공간이라 하자. 그러면 $B^T K B$와 $B^T M B$는 $m \times m$ 대칭행렬이고 $B^T M B$는 양의 정부호이다. $\mu_j = \lambda_j(B^T K B, B^T M B)$는 $B$를 어떻게 잡든 $U$만으로 정해지고, $1 \le j \le m$인 모든 $j$에서
   $$
   \begin{aligned}
   \lambda_j(K, M) &\le \mu_j \\
   &\le \lambda_{j + n - m}(K, M)
   \end{aligned}
   $$
   이다. 특히 $n \ge 2$이고 $m = n - 1$이면 $\lambda_k = \lambda_k(K, M)$에 대하여 $\lambda_1 \le \mu_1 \le \lambda_2 \le \cdots \le \mu_{n-1} \le \lambda_n$이다.
:::

:::english
Let $K$ and $M$ be symmetric $n \times n$ matrices with $M$ positive definite, let $\lambda_k(K, M)$ be the $k$-th eigenvalue of $K$ relative to $M$, counted from the smallest, and for $x \ne 0$ put $r_{K,M}(x) = \langle Kx, x\rangle / \langle Mx, x\rangle$. Let $1 \le k \le n$ and let $c$ be real. (1) Let $V$ be a subspace of $\mathbb{R}^n$. (i) If $\dim V \ge k$ and $\langle Kx, x\rangle \le c\langle Mx, x\rangle$ on $V$, then $\lambda_k(K, M) \le c$. (ii) If $\dim V \ge n - k + 1$ and $\langle Kx, x\rangle \ge c\langle Mx, x\rangle$ on $V$, then $\lambda_k(K, M) \ge c$. (2) $\lambda_k(K, M)$ is the minimum over subspaces $V$ of dimension $k$ of the maximum of $r_{K,M}$ on $V$ minus the origin, and also the maximum over subspaces of dimension $n - k + 1$ of the minimum of $r_{K,M}$; all these maxima and minima exist. In particular $\lambda_1(K, M)$ and $\lambda_n(K, M)$ are the minimum and the maximum of $r_{K,M}(x)$ over $x \ne 0$. (3) If $K'$ is symmetric and $\langle Kx, x\rangle \le \langle K'x, x\rangle$ for all $x$, then $\lambda_k(K, M) \le \lambda_k(K', M)$. (4) If $K$ is positive semidefinite, $M'$ is symmetric and $\langle Mx, x\rangle \le \langle M'x, x\rangle$ for all $x$, then $M'$ is positive definite and $\lambda_k(K, M') \le \lambda_k(K, M)$. (5) Let $B$ be an $n \times m$ matrix with linearly independent columns, $1 \le m \le n$, and let $U$ be the span of the columns. Then $B^TKB$ and $B^TMB$ are symmetric, $B^TMB$ is positive definite, the numbers $\mu_j = \lambda_j(B^TKB, B^TMB)$ depend only on $U$, and $\lambda_j(K, M) \le \mu_j \le \lambda_{j+n-m}(K, M)$ for $1 \le j \le m$. In particular, for $n \ge 2$ and $m = n - 1$ one has $\lambda_1 \le \mu_1 \le \lambda_2 \le \cdots \le \mu_{n-1} \le \lambda_n$.
:::

## 직관

용수철로 이어진 물체들을 떠올려 봅시다. $\langle Kx, x \rangle$는 $x$만큼 밀었을 때 용수철에 쌓이는 에너지를, $\langle Mx, x \rangle$는 질량을 재는 이차형식이라 합시다. 비 $r_{K,M}(x)$는 $x$ 방향이 얼마나 뻣뻣한지를 질량에 견주어 잰 수입니다.

(3)은 용수철을 더 세게 하면 이 수들이 작아지지 않는다는 말이고, (4)는 물체를 더 무겁게 하면 커지지 않는다는 말입니다. (5)는 몇 방향을 묶어 $U$ 안에서만 움직이게 하면 어떻게 되는지를 말합니다. 묶으면 가장 작은 수부터 차례로 견주어 모두 그대로이거나 커집니다. 하지만 한 방향만 묶었다면 처음의 다음 번호 값을 넘지는 못합니다.

증명은 모두 (2)의 최대최소에서 나옵니다. $k$번째 수를 "차원이 $k$인 부분공간에서 비의 최댓값을 되도록 작게 한 것"으로 읽으면, 고유벡터를 구하지 않고도 두 상황을 견줄 수 있습니다.

## 증명

:::idea
$z = \sqrt{M}\,x$로 바꾸면 $r_{K,M}(x)$는 대칭행렬 하나의 레일리 몫이 되고, 가역인 사상은 부분공간의 차원을 바꾸지 않으므로 쿠란트–피셔 정리가 그대로 옮겨진다. (3)–(5)는 최댓값이나 최솟값을 이루는 부분공간 하나를 다른 쪽에 넣어 본다.
:::

:::hint
(5)에서는 $z \in \mathbb{R}^m$을 $Bz$로 보내는 단사 선형사상으로 $\mathbb{R}^m$의 부분공간과 $U$에 포함되는 부분공간을 짝지으십시오.
:::

:::proof
$R = \sqrt{M}$, $N = R^{-1}KR^{-1}$이라 하자. $R$은 가역인 대칭행렬이고 $M = RR$, $K = RNR$이며 $\lambda_k(K, M) = \lambda^\uparrow_k(N)$이다. $x \in \mathbb{R}^n$이고 $z = Rx$이면
$$
\begin{aligned}
\langle Mx, x \rangle &= \langle Rx, Rx \rangle = \lVert z \rVert^2, \\
\langle Kx, x \rangle &= \langle NRx, Rx \rangle = \langle Nz, z \rangle
\end{aligned}
$$
이다. $T_R$은 [[isomorphism|동형사상]]이므로 부분공간 $V$를 차원이 같은 부분공간 $R(V) = \{Rx : x \in V\}$로 옮기고, 차원이 $k$인 모든 부분공간은 차원이 $k$인 어떤 $V$의 $R(V)$이다.

**(1)** (i) 모든 $z \in R(V)$에서 $\langle Nz, z \rangle \le c\lVert z \rVert^2$이고 $\dim R(V) \ge k$이므로 [[courant-fischer-theorem|쿠란트–피셔 정리]]의 (5)의 (i)에 의해 $\lambda^\uparrow_k(N) \le c$이다. (ii)도 같은 정리의 (5)의 (ii)에서 나온다.

**(2)** $\lambda^\uparrow_k(N) = \lambda^\downarrow_{n+1-k}(N)$이므로 쿠란트–피셔 정리의 (4)를 번호 $n + 1 - k$에 쓰면, $\lambda^\uparrow_k(N)$은 차원이 $k$인 부분공간 $W$에 걸친 $\max \langle Nz, z \rangle$의 최솟값이고, 차원이 $n - k + 1$인 $W$에 걸친 $\min \langle Nz, z \rangle$의 최댓값이다. 여기서 $z$는 $W$의 단위벡터에서 움직인다. $W = R(V)$로 쓰면, $x \in V$, $x \ne 0$에 대하여 $z = Rx/\lVert Rx \rVert$는 $W$의 단위벡터이고 $r_{K,M}(x) = \langle Nz, z \rangle$이며, $W$의 모든 단위벡터가 이렇게 나온다. 따라서 진술의 식을 얻는다. $k = 1$일 때의 둘째 식과 $k = n$일 때의 첫째 식에서 $V$는 $\mathbb{R}^n$뿐이므로([[dimension-of-subspace|부분공간의 차원]]의 (3)) 마지막 말이 나온다.

**(3)** (2)에 의해 $\dim V = k$이고 모든 $x \in V$에서 $\langle K'x, x \rangle \le \lambda_k(K', M)\langle Mx, x \rangle$인 $V$가 있다. 이 $V$에서 $\langle Kx, x \rangle \le \langle K'x, x \rangle$이므로 (1)의 (i)에 의해 $\lambda_k(K, M) \le \lambda_k(K', M)$이다.

**(4)** $x \ne 0$이면 $0 < \langle Mx, x \rangle \le \langle M'x, x \rangle$이므로 $M'$은 양의 정부호이다. $\lambda = \lambda_k(K, M)$이라 하면 $K$가 양의 준정부호이므로 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (5)에 의해 $\lambda \ge \lambda_1(K, M) \ge 0$이다. (2)에 의해 $\dim V = k$이고 모든 $x \in V$에서 $\langle Kx, x \rangle \le \lambda\langle Mx, x \rangle$인 $V$가 있다. $\lambda \ge 0$이므로 $\lambda\langle Mx, x \rangle \le \lambda\langle M'x, x \rangle$이고, (1)의 (i)을 $K$와 $M'$에 쓰면 $\lambda_k(K, M') \le \lambda$이다.

**(5)** $B^T K B$와 $B^T M B$는 [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해 대칭행렬이고, 모든 $z \in \mathbb{R}^m$에서
$$
\begin{aligned}
\langle B^T K B z, z \rangle &= \langle K(Bz), Bz \rangle, \\
\langle B^T M B z, z \rangle &= \langle M(Bz), Bz \rangle
\end{aligned}
$$
이다. $B$의 열이 일차독립이므로 $z \ne 0$이면 $Bz \ne 0$이고([[rank-of-a-matrix|행렬의 계수]]의 (2)), 따라서 $B^T M B$는 양의 정부호이다. $z$를 $Bz$로 보내는 단사 선형사상은 $\mathbb{R}^m$에서 $U$로의 동형사상이므로, $\mathbb{R}^m$의 차원이 $j$인 부분공간은 $U$에 포함되는 차원이 $j$인 부분공간과 하나씩 짝지어지고, 짝이 된 두 부분공간에서 두 비는 같은 값을 갖는다. (2)를 $B^T K B$와 $B^T M B$에 쓰면
$$
\begin{aligned}
\mu_j &= \min_{\substack{V \subseteq U \\ \dim V = j}}\ \max_{\substack{x \in V \\ x \ne 0}} r_{K,M}(x) \\
&= \max_{\substack{V \subseteq U \\ \dim V = m - j + 1}}\ \min_{\substack{x \in V \\ x \ne 0}} r_{K,M}(x)
\end{aligned}
$$
이다. 오른쪽에는 $B$가 나오지 않으므로 $\mu_j$는 $U$만으로 정해진다.

첫째 식의 최솟값을 이루는 $V$는 $\mathbb{R}^n$의 차원이 $j$인 부분공간이고 그 위에서 $\langle Kx, x \rangle \le \mu_j\langle Mx, x \rangle$이므로, (1)의 (i)에 의해 $\lambda_j(K, M) \le \mu_j$이다. $l = j + n - m$이라 하면 $1 \le l \le n$이고 $n - l + 1 = m - j + 1$이다. 둘째 식의 최댓값을 이루는 $V$는 차원이 $n - l + 1$이고 그 위에서 $\langle Kx, x \rangle \ge \mu_j\langle Mx, x \rangle$이므로, (1)의 (ii)에 의해 $\lambda_l(K, M) \ge \mu_j$이다. $m = n - 1$이면 $l = j + 1$이다.
:::

## 예시와 반례

:::example[평면에서 한 직선으로 묶기]
$n = 2$, $K = \operatorname{diag}(1, 4)$, $M = I_2$이면 비의 고윳값은 $1$과 $4$입니다. $\theta$가 실수이고 $B$가 열 하나 $(\cos\theta, \sin\theta)$로 된 $2 \times 1$ 행렬이면
$$
\mu_1 = (\cos\theta)^2 + 4(\sin\theta)^2
$$
이고, 이 값은 $1$과 $4$ 사이에 있습니다. $\theta = 0$이면 $\mu_1 = 1$이고 $\theta = \pi/2$이면 $\mu_1 = 4$이므로 양 끝값도 나옵니다. 묶어도 첫째 값이 그대로일 수 있다는 뜻입니다.
:::

:::example[두 물체를 하나로 붙이기]
$n = 2$이고 $m_1$, $m_2$, $k_1$, $k_2$가 양수이며 $M = \operatorname{diag}(m_1, m_2)$, $K = \operatorname{diag}(k_1, k_2)$라 합시다. 비의 고윳값은 $k_1/m_1$과 $k_2/m_2$입니다. 두 좌표를 같게 묶으면 $B$는 열 하나 $(1, 1)$로 된 행렬이고
$$
\mu_1 = \frac{k_1 + k_2}{m_1 + m_2}
$$
입니다. (5)는 이 수가 두 비 $k_1/m_1$과 $k_2/m_2$ 사이에 있다고 말합니다. 두 분수의 분자끼리, 분모끼리 더한 분수가 두 분수 사이에 있다는 잘 알려진 사실입니다.
:::

:::counterexample[(4)에서 $K$가 음의 방향을 가질 때]
$n = 1$, $K = (-1)$, $M = (1)$, $M' = (2)$이면 $\lambda_1(K, M) = -1$이고 $\lambda_1(K, M') = -1/2$입니다. $M$을 키웠는데 비의 고윳값이 커졌습니다. (4)에는 $K$가 양의 준정부호라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$K$에 양의 준정부호 행렬을 더하면 비의 고윳값이 모두 커지는가?]
줄지 않을 뿐이고 그대로인 것이 있을 수 있습니다. $K = O$, $M = I_2$이고 더한 행렬이 $\operatorname{diag}(1, 0)$이면 비의 고윳값은 $0, 0$에서 $0, 1$이 됩니다.
:::

:::check[$\lambda_1(K, M) = \lambda_2(K, M)$이면 한 방향을 묶은 뒤의 $\mu_1$은 무엇인가?]
$n \ge 2$이고 $m = n - 1$일 때 (5)에 의해 $\lambda_1 \le \mu_1 \le \lambda_2$이므로 $\mu_1 = \lambda_1$입니다. 어떤 방향을 묶든 가장 작은 값은 바뀌지 않습니다.
:::
