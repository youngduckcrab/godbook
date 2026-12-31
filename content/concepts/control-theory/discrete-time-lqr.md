---
title: 이산시간의 선형 이차 최적제어
title_en: Discrete-Time Linear Quadratic Optimal Control
aliases: [이산시간 LQR, 이산 리카티 점화식, discrete-time LQR, discrete-time Riccati recursion]
kind: theorem
field: control-theory
msc: ["49N10", "93C55", "90C39"]
level: undergrad
summary: 상태가 한 걸음씩 바뀌는 선형계에서 상태와 제어의 이차식을 더한 비용의 최솟값은 처음 상태의 이차형식이다. 그 행렬은 마지막 시각에서 거꾸로 가는 점화식으로 얻고, 최적제어는 하나뿐이며 상태에 행렬을 곱한 되먹임이다.
requires: [quadratic-form, positive-definite-matrix, finite-sum-of-reals, inverse-matrix-properties, transpose, standard-inner-product, mathematical-induction]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§10.2 Hamilton-Jacobi-Bellman equations, 식 (10.4)와 principle of optimality (pp.168–169), §10.3 Theorem 10.2 (p.174)"
    checked: original
    note: "출처의 10장은 미분방정식 ẋ = f(x, u, t)와 적분으로 쓴 비용을 다룬다. 남은 비용의 최솟값을 앞의 구간과 뒤의 구간으로 나누는 식 (10.4)의 생각을 한 걸음씩 가는 계에 쓴 것이 이 항목의 (4)이다. 이산시간의 진술과 증명은 이 사이트에서 썼다."
  - ref: masnadi-shirazi-kalman-filters
    loc: "§6.3 Theorem 6.1 의 식 (7) (p.24)"
    checked: original
    note: "출처의 식 (7)은 칼만 여과기의 오차 공분산의 점화식이다. A, B, F 자리에 전치행렬 Φᵀ, Hᵀ 와 처음 공분산을 넣으면 이 항목의 S_k 의 점화식과 같은 꼴이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬, $Q$와 $F$는 [[positive-definite-matrix|양의 준정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $m \times m$ 행렬이다. $N$은 $0$ 이상인 정수이다. 대칭행렬 $M$의 [[quadratic-form|이차형식]]은 $q_M(v) = \langle Mv, v \rangle$이다. 번호가 $0$부터인 합 $\sum_{k=0}^{N-1} t_k$는 [[finite-sum-of-reals|유한 합]] $\sum_{k=1}^{N} t_{k-1}$을 뜻하고, $N = 0$이면 $0$이다.

**문제.** $x_0 \in \mathbb{R}^n$과 $\mathbb{R}^m$의 원소의 열 $u = (u_0, \dots, u_{N-1})$에 대하여
$$
x_{k+1} = Ax_k + Bu_k \qquad (0 \le k < N)
$$
로 $x_1, \dots, x_N$을 정하고
$$
\begin{aligned}
J_N(x_0, u) = {}&\sum_{k=0}^{N-1} \bigl(q_Q(x_k) + q_R(u_k)\bigr) \\
&+ q_F(x_N)
\end{aligned}
$$
을 $u$의 **비용**이라 한다. $N = 0$이면 고를 제어가 없고 비용은 $q_F(x_0)$이다.

**리카티 점화식.** $S_N = F$에서 시작하여 $k = N - 1, \dots, 0$의 차례로
$$
\begin{aligned}
\Lambda_k &= R + B^TS_{k+1}B, \\
K_k &= -\Lambda_k^{-1}B^TS_{k+1}A, \\
S_k &= Q + A^TS_{k+1}A \\
&\quad - A^TS_{k+1}B\Lambda_k^{-1}B^TS_{k+1}A
\end{aligned}
$$
라 한다. 다음이 성립한다.

1. (점화식의 성질) 모든 $0 \le k < N$에서 $\Lambda_k$는 양의 정부호이다. 따라서 역행렬이 있고 점화식이 끝까지 진행된다. 모든 $0 \le k \le N$에서 $S_k$는 양의 준정부호이고, $k < N$이면
   $$
   \begin{aligned}
   S_k &= Q + K_k^TRK_k \\
   &\quad + (A + BK_k)^TS_{k+1} \\
   &\qquad \cdot (A + BK_k)
   \end{aligned}
   $$
   이다.
2. (비용의 항등식) 모든 $x_0$과 $u$에서
   $$
   \begin{aligned}
   &J_N(x_0, u) = q_{S_0}(x_0) \\
   &\quad + \sum_{k=0}^{N-1} q_{\Lambda_k}(u_k - K_kx_k)
   \end{aligned}
   $$
   이다.
3. (최적제어) 주어진 $x_0$에 대하여 $J_N(x_0, u)$의 최솟값은 $q_{S_0}(x_0)$이다. 최솟값을 이루는 $u$는 정확히 하나이고, $u_k = K_kx_k$와 $x_{k+1} = Ax_k + Bu_k$로 $k = 0$부터 차례로 정해진다. $K_k$를 시각 $k$의 **되먹임 이득**(feedback gain)이라 한다. $K_k$는 $x_0$에 따라 달라지지 않는다.
4. (남은 비용) $0 \le k \le N$이고 $z \in \mathbb{R}^n$이라 하자. 시각 $k$에 $x_k = z$에서 시작하여 $u_k, \dots, u_{N-1}$을 고를 때, 시각 $k$부터 더한 비용, 곧 $j = k, \dots, N - 1$에서의 $q_Q(x_j) + q_R(u_j)$의 합과 $q_F(x_N)$을 더한 것의 최솟값은 $q_{S_k}(z)$이다. $k < N$이면
   $$
   \begin{aligned}
   &q_{S_k}(z) \\
   &\quad = \min_{v \in \mathbb{R}^m} \bigl(q_Q(z) + q_R(v) \\
   &\qquad + q_{S_{k+1}}(Az + Bv)\bigr)
   \end{aligned}
   $$
   이고, 최솟값을 이루는 $v$는 $K_kz$ 하나뿐이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix, $Q$ and $F$ positive semidefinite $n \times n$ matrices, and $R$ a positive definite $m \times m$ matrix. Let $N$ be an integer that is at least $0$. The quadratic form of a symmetric matrix $M$ is $q_M(v) = \langle Mv, v \rangle$. A sum $\sum_{k=0}^{N-1} t_k$ whose index starts at $0$ means the finite sum $\sum_{k=1}^{N} t_{k-1}$, and it is $0$ if $N = 0$.

**The problem.** For $x_0 \in \mathbb{R}^n$ and a sequence $u = (u_0, \dots, u_{N-1})$ of elements of $\mathbb{R}^m$, define $x_1, \dots, x_N$ by
$$
x_{k+1} = Ax_k + Bu_k \qquad (0 \le k < N),
$$
and call
$$
\begin{aligned}
J_N(x_0, u) = {}&\sum_{k=0}^{N-1} \bigl(q_Q(x_k) + q_R(u_k)\bigr) \\
&+ q_F(x_N)
\end{aligned}
$$
the **cost** of $u$. If $N = 0$ there is no control to choose and the cost is $q_F(x_0)$.

**The Riccati recursion.** Starting from $S_N = F$, for $k = N - 1, \dots, 0$ in this order, let
$$
\begin{aligned}
\Lambda_k &= R + B^TS_{k+1}B, \\
K_k &= -\Lambda_k^{-1}B^TS_{k+1}A, \\
S_k &= Q + A^TS_{k+1}A \\
&\quad - A^TS_{k+1}B\Lambda_k^{-1}B^TS_{k+1}A.
\end{aligned}
$$
The following hold.

1. (Properties of the recursion) For all $0 \le k < N$, $\Lambda_k$ is positive definite. Hence it has an inverse and the recursion runs to the end. For all $0 \le k \le N$, $S_k$ is positive semidefinite, and if $k < N$ then
   $$
   \begin{aligned}
   S_k &= Q + K_k^TRK_k \\
   &\quad + (A + BK_k)^TS_{k+1} \\
   &\qquad \cdot (A + BK_k).
   \end{aligned}
   $$
2. (Identity for the cost) For all $x_0$ and $u$,
   $$
   \begin{aligned}
   &J_N(x_0, u) = q_{S_0}(x_0) \\
   &\quad + \sum_{k=0}^{N-1} q_{\Lambda_k}(u_k - K_kx_k).
   \end{aligned}
   $$
3. (Optimal control) For given $x_0$, the minimum of $J_N(x_0, u)$ is $q_{S_0}(x_0)$. Exactly one $u$ attains the minimum, and it is determined successively from $k = 0$ by $u_k = K_kx_k$ and $x_{k+1} = Ax_k + Bu_k$. $K_k$ is called the **feedback gain** at time $k$. $K_k$ does not depend on $x_0$.
4. (Cost to go) Let $0 \le k \le N$ and $z \in \mathbb{R}^n$. When we start from $x_k = z$ at time $k$ and choose $u_k, \dots, u_{N-1}$, the minimum of the cost summed from time $k$ on, that is, of the sum of $q_Q(x_j) + q_R(u_j)$ over $j = k, \dots, N - 1$ plus $q_F(x_N)$, is $q_{S_k}(z)$. If $k < N$, then
   $$
   \begin{aligned}
   &q_{S_k}(z) \\
   &\quad = \min_{v \in \mathbb{R}^m} \bigl(q_Q(z) + q_R(v) \\
   &\qquad + q_{S_{k+1}}(Az + Bv)\bigr),
   \end{aligned}
   $$
   and $K_kz$ is the only $v$ that attains the minimum.
:::

## 직관

제어를 한 번 고르면 이번 걸음의 비용만 정해지는 것이 아니라 다음 상태도 정해지고, 다음 상태는 그 뒤의 비용을 모두 바꿉니다. 그래서 앞에서부터 고르려면 먼 뒤까지 한꺼번에 생각해야 합니다.

마지막에서부터 생각하면 이 어려움이 사라집니다. 시각 $N$에 상태가 $z$이면 남은 비용은 $q_F(z)$로 정해져 있습니다. 시각 $N - 1$에는 제어를 한 번만 고르면 되고, 그 문제는 $v$에 관한 이차식 하나를 가장 작게 하는 것입니다. 이차식을 $v$에 관해 완전제곱으로 고치면 답은 $z$에 행렬을 곱한 것이고, 남는 최솟값은 다시 $z$의 이차형식입니다. 그러므로 시각 $N - 2$에서도 똑같은 모양의 문제를 만나고, 같은 계산이 처음까지 되풀이됩니다. $S_k$는 "시각 $k$에 이 상태에 있다는 것이 앞으로 얼마나 비싼가"를 적은 행렬입니다.

식 $S_k$에서 $Q + A^TS_{k+1}A$는 이번 제어를 $0$으로 두고 그 뒤를 가장 좋게 골랐을 때의 비용이고, 빼는 항은 제어를 잘 골라 아낀 몫입니다.

행렬 $S_k$와 $K_k$는 뒤에서 앞으로 미리 계산해 두고, 실제로 제어할 때는 앞에서 뒤로 가며 그때그때 상태에 $K_k$를 곱하기만 하면 됩니다. 미분방정식의 경우와 비교하면 리카티 미분방정식의 자리에 점화식이 있는 것이고, 해가 있는지 걱정할 것 없이 역행렬을 $N$번 구하면 끝납니다.

## 증명

:::idea
한 걸음의 비용에 다음 상태의 $q_S$를 더한 식을 $v$에 관해 완전제곱으로 고치면 $q_{S'}(z) + q_\Lambda(v - Kz)$ 꼴이 됩니다. 이 등식을 궤적을 따라 $k = 0, \dots, N - 1$에 쓰고 모두 더하면 가운데 항이 지워져 비용의 항등식이 나옵니다.
:::

:::hint
$S$가 양의 준정부호일 때 $q_R(v) + q_S(Az + Bv)$를 $v$에 관한 이차식으로 펼쳐 보세요. $v$에 관해 일차인 항을 $\Lambda = R + B^TSB$를 써서 나타내면 무엇이 완전제곱을 만들까요?
:::

:::hint
얻은 등식에 $v = Kz$를 넣으면 새 행렬 $S'$의 이차형식이 $0$ 이상인 수들의 합이 됩니다. 이것으로 $S'$가 양의 준정부호라는 것을 알 수 있습니다.
:::

:::proof
**1단계: 한 걸음의 등식.** $S$가 양의 준정부호인 $n \times n$ 행렬이라 하고
$$
\begin{aligned}
\Lambda &= R + B^TSB, \\
K &= -\Lambda^{-1}B^TSA, \\
S' &= Q + A^TSA - A^TSB\Lambda^{-1}B^TSA
\end{aligned}
$$
라 하자. 먼저 이 식들이 뜻을 가지는 것을 본다. [[transpose|전치행렬]]의 (1), (4)에 의해 $\Lambda^T = \Lambda$이다. $v \in \mathbb{R}^m$이면 [[standard-inner-product|표준내적]]의 (4)에 의해 $\langle B^TSBv, v \rangle = \langle SBv, Bv \rangle$이므로
$$
q_\Lambda(v) = q_R(v) + q_S(Bv) \ge q_R(v)
$$
이고, $v \ne 0$이면 이 값은 양수이다. 곧 $\Lambda$는 양의 정부호이고, [[positive-definite-matrix|양의 정부호 행렬]]의 (6)(i)에 의해 가역이다. [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $(\Lambda^{-1})^T = \Lambda^{-1}$이고, 따라서 $S'$는 대칭행렬이다.

모든 $z \in \mathbb{R}^n$과 $v \in \mathbb{R}^m$에서
$$
\begin{aligned}
&q_Q(z) + q_R(v) + q_S(Az + Bv) \\
&\quad = q_{S'}(z) + q_\Lambda(v - Kz)
\end{aligned} \quad (*)
$$
임을 보이자. $S$가 대칭이므로 $\langle SAz, Bv \rangle = \langle SBv, Az \rangle$이고
$$
\begin{aligned}
&q_S(Az + Bv) \\
&\quad = q_S(Az) + 2\langle SAz, Bv \rangle \\
&\qquad + q_S(Bv) \\
&\quad = \langle A^TSAz, z \rangle \\
&\qquad + 2\langle B^TSAz, v \rangle \\
&\qquad + \langle B^TSBv, v \rangle
\end{aligned}
$$
이다. $K$의 정의에서 $B^TSA = -\Lambda K$이므로 $(*)$의 왼쪽은
$$
\begin{aligned}
&\langle (Q + A^TSA)z, z \rangle \\
&\quad - 2\langle \Lambda Kz, v \rangle + q_\Lambda(v)
\end{aligned}
$$
이다. $\Lambda$가 대칭이므로 $q_\Lambda(v - Kz) = q_\Lambda(v) - 2\langle \Lambda Kz, v \rangle + q_\Lambda(Kz)$이고, 따라서 왼쪽은
$$
\begin{aligned}
&\langle (Q + A^TSA)z, z \rangle \\
&\quad - q_\Lambda(Kz) + q_\Lambda(v - Kz)
\end{aligned}
$$
와 같다. 그런데
$$
\begin{aligned}
q_\Lambda(Kz) &= \langle \Lambda Kz, Kz \rangle \\
&= \langle B^TSAz, \Lambda^{-1}B^TSAz \rangle \\
&= \langle A^TSB\Lambda^{-1}B^TSAz, z \rangle
\end{aligned}
$$
이다. 마지막 등호에서는 $(B^TSA)^T = A^TSB$를 썼다. 그러므로 $(*)$가 성립한다.

$(*)$에 $v = Kz$를 넣으면 모든 $z$에서
$$
\begin{aligned}
q_{S'}(z) = {}&q_Q(z) + q_R(Kz) \\
&+ q_S((A + BK)z)
\end{aligned} \qquad (**)
$$
이다. 오른쪽의 세 항은 모두 $0$ 이상이므로 $S'$는 양의 준정부호이다. 또 오른쪽은 대칭행렬 $Q + K^TRK + (A + BK)^TS(A + BK)$의 이차형식이다. 이차형식이 같은 두 대칭행렬은 같으므로([[quadratic-form|쌍선형 형식과 이차형식]]의 (4)(ii))
$$
\begin{aligned}
S' = {}&Q + K^TRK \\
&+ (A + BK)^TS(A + BK)
\end{aligned}
$$
이다.

**2단계: (1).** $S_N = F$는 양의 준정부호이다. $S_{k+1}$이 양의 준정부호이면 1단계를 $S = S_{k+1}$로 쓸 때 $\Lambda = \Lambda_k$, $K = K_k$, $S' = S_k$이므로, $\Lambda_k$는 양의 정부호이고 $S_k$는 양의 준정부호이며 (1)의 식이 성립한다. $k = N - 1$부터 $k = 0$까지 내려가는 [[mathematical-induction|귀납법]]으로 (1)을 얻는다.

**3단계: (2).** $u$와 그것으로 정한 $x_0, \dots, x_N$을 잡고 $0 \le k < N$이라 하자. $(*)$를 $S = S_{k+1}$, $z = x_k$, $v = u_k$로 쓰면 $Ax_k + Bu_k = x_{k+1}$이므로
$$
\begin{aligned}
&q_Q(x_k) + q_R(u_k) + q_{S_{k+1}}(x_{k+1}) \\
&\quad = q_{S_k}(x_k) + q_{\Lambda_k}(u_k - K_kx_k)
\end{aligned}
$$
이다. $k = 0, \dots, N - 1$에 대한 등식을 모두 더하고 양쪽에 함께 있는 $q_{S_1}(x_1), \dots, q_{S_{N-1}}(x_{N-1})$을 지우면, 왼쪽에는 비용의 합과 $q_{S_N}(x_N) = q_F(x_N)$이 남고 오른쪽에는 $q_{S_0}(x_0)$과 (2)의 합이 남는다. $N = 0$이면 두 변이 모두 $q_F(x_0)$이다.

**4단계: (3).** $\Lambda_k$가 양의 정부호이므로 (2)의 합의 각 항은 $0$ 이상이고, 항이 $0$인 것은 정확히 $u_k = K_kx_k$일 때이다. 따라서 $J_N(x_0, u) \ge q_{S_0}(x_0)$이고, 등호는 정확히 모든 $0 \le k < N$에서 $u_k = K_kx_k$일 때 성립한다. $x_0$이 주어지면 이 조건과 $x_{k+1} = Ax_k + Bu_k$가 $u_0, x_1, u_1, x_2, \dots$를 차례로 하나씩 정하므로, 그런 $u$는 정확히 하나 있다.

**5단계: (4).** 시각 $k$부터의 문제는 걸음의 수가 $N - k$이고 $A$, $B$, $Q$, $R$, $F$가 같은 문제이다. 그 리카티 점화식은 같은 $F$에서 시작하여 같은 식을 $N - k$번 쓴 것이므로 마지막에 얻는 행렬은 $S_k$이다. (3)에 의해 최솟값은 $q_{S_k}(z)$이다. $k < N$일 때의 나머지 주장은 $(*)$를 $S = S_{k+1}$로 쓴 것이다. 오른쪽의 $q_{\Lambda_k}(v - K_kz)$는 $0$ 이상이고 $v = K_kz$일 때만 $0$이기 때문이다.
:::

## 예시와 반례

:::example[수 하나로 된 계의 세 걸음]
$n = m = 1$이고 $A = B = Q = R = 1$, $F = 0$, $N = 3$이라 합시다. 비용은 $x_0^2 + x_1^2 + x_2^2 + u_0^2 + u_1^2 + u_2^2$입니다. 점화식은
$$
\begin{aligned}
S_k &= 1 + S_{k+1} - \frac{S_{k+1}^2}{1 + S_{k+1}} \\
&= 1 + \frac{S_{k+1}}{1 + S_{k+1}}
\end{aligned}
$$
이므로 $S_3 = 0$, $S_2 = 1$, $S_1 = \frac{3}{2}$, $S_0 = \frac{8}{5}$입니다. $K_k = -\frac{S_{k+1}}{1 + S_{k+1}}$이므로 $K_2 = 0$, $K_1 = -\frac{1}{2}$, $K_0 = -\frac{3}{5}$입니다.

$x_0 = 1$에서 시작하면 $u_0 = -\frac{3}{5}$, $x_1 = \frac{2}{5}$, $u_1 = -\frac{1}{5}$, $x_2 = \frac{1}{5}$, $u_2 = 0$입니다. 비용을 바로 더하면
$$
1 + \frac{9}{25} + \frac{4}{25} + \frac{1}{25} + \frac{1}{25} = \frac{8}{5}
$$
로 $q_{S_0}(1)$과 같습니다. 제어를 모두 $0$으로 두면 비용은 $3$입니다. 마지막 제어 $u_2$가 $0$인 까닭은 $x_3$에 값을 매기지 않았기 때문입니다.
:::

:::example[위치와 속도를 0으로 보내기]
상태의 두 성분을 위치와 속도로 읽는 계
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \\
Q = O, \quad R = 1, \quad F = I_2
\end{gathered}
$$
에서 $N = 2$라 합시다. $S_2 = I_2$에서 $\Lambda_1 = 2$, $K_1 = \begin{pmatrix} 0 & -\frac{1}{2} \end{pmatrix}$이고
$$
\begin{gathered}
S_1 = \begin{pmatrix} 1 & 1 \\ 1 & \frac{3}{2} \end{pmatrix}, \quad \Lambda_0 = \frac{5}{2}, \\
K_0 = \begin{pmatrix} -\frac{2}{5} & -1 \end{pmatrix}, \\
S_0 = \begin{pmatrix} \frac{3}{5} & 1 \\ 1 & 2 \end{pmatrix}
\end{gathered}
$$
입니다. $x_0 = (1, 0)$이면 $u_0 = -\frac{2}{5}$, $x_1 = (1, -\frac{2}{5})$, $u_1 = \frac{1}{5}$, $x_2 = (\frac{3}{5}, -\frac{1}{5})$이고, 비용은 $\frac{4}{25} + \frac{1}{25} + \frac{9}{25} + \frac{1}{25} = \frac{3}{5}$으로 $q_{S_0}(x_0)$과 같습니다.

되먹임 이득이 시각마다 다르다는 것도 보입니다. 한 걸음만 남으면 위치를 고칠 수 없으므로 $K_1$은 속도만 봅니다. 두 걸음이 남으면 지금 속도를 바꾸어 다음 위치를 바꿀 수 있으므로 $K_0$은 위치도 봅니다.
:::

:::counterexample[제어에 값을 매기지 않을 때]
$R$가 양의 정부호라는 가정을 양의 준정부호로 바꾸면 최적제어가 하나로 정해지지 않을 수 있습니다. $n = m = N = 1$이고 $A = B = 1$, $Q = F = 0$, $R = 0$이면 모든 $u_0$의 비용이 $0$이므로 모든 $u_0$이 최솟값을 이룹니다. 이때 $\Lambda_0 = R + B^TFB = 0$은 가역이 아니어서 점화식도 쓸 수 없습니다.
:::

:::counterexample[처음 이득을 끝까지 쓰면]
첫 예에서 $K_0 = -\frac{3}{5}$을 세 걸음 내내 쓰면 최적이 아닙니다. $x_0 = 1$이면 $x_1 = \frac{2}{5}$, $x_2 = \frac{4}{25}$이고 $u_1 = -\frac{6}{25}$, $u_2 = -\frac{12}{125}$입니다. (2)에 의해 비용은 $\frac{8}{5}$보다
$$
\begin{aligned}
&\Lambda_1\Bigl(u_1 + \frac{1}{2}x_1\Bigr)^2 + \Lambda_2u_2^2 \\
&\quad = 2 \cdot \frac{1}{625} + \frac{144}{15625} \\
&\quad = \frac{194}{15625}
\end{aligned}
$$
만큼 큽니다($\Lambda_1 = 2$, $\Lambda_2 = 1$).
:::

## 확인 질문

:::check[Q 와 F 가 모두 영행렬이면 최적제어는 무엇인가?]
점화식에서 $S_N = O$이고, $S_{k+1} = O$이면 $K_k = O$, $S_k = O$입니다. 따라서 모든 $k$에서 $u_k = 0$이고 최솟값은 $0$입니다. 상태에 값을 매기지 않으면 아무것도 하지 않는 것이 가장 쌉니다.
:::

:::check[A, B, Q, R 가 시각마다 다른 행렬 A_k, B_k, Q_k, R_k 여도 같은 결론이 성립하는가?]
성립합니다. $R_k$가 모두 양의 정부호이고 $Q_k$가 모두 양의 준정부호이면 됩니다. 증명의 1단계는 한 걸음에 대한 등식이므로 시각 $k$에서 그 시각의 행렬로 쓰면 되고, 더할 때 지워지는 항은 $S_{k+1}$에만 달려 있습니다. 다만 (4)의 증명에서 "행렬이 같은 문제"라고 한 부분은 "시각 $k$부터의 행렬들로 된 문제"로 바꾸어 읽어야 합니다.
:::
