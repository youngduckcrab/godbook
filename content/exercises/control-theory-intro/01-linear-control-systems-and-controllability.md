---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[이어 놓은 세 물통]
세 물통이 위에서 아래로 이어져 있어, 물통의 물이 양에 비례하는 빠르기로 다음 물통으로 흘러 나간다. 물통 $i$의 물의 양과 기준값의 차이를 $x_i$라 하고 물통 하나에만 밖에서 물을 넣거나 빼면
$$
\begin{aligned}
A &= \begin{pmatrix} -1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 1 & -1 \end{pmatrix}, \\
B &= e_i
\end{aligned}
$$
인 선형 제어계가 된다. $i$는 $1$, $2$, $3$ 가운데 하나이고, $B$는 $3 \times 1$ 행렬로 본다.

1. $i = 1, 2, 3$에서 제어가능성 행렬과 도달가능한 부분공간 $\mathcal{R}$을 구하고, 제어가능한 경우를 찾아라.
2. $i = 1, 2, 3$에서 [[controllable-decomposition|제어가능한 부분의 분해]]의 (3)의 다항식 $q_{A,B}$를 구하여라.
3. $i = 2$이고 $T > 0$이라 하자. 시간 $T$에 $0$으로 보낼 수 있는 처음 상태를 모두 구하여라.
:::

:::solution
**1.** $Ae_1 = -e_1 + e_2$, $Ae_2 = -e_2 + e_3$, $Ae_3 = -e_3$이다. 이것을 되풀이해 쓰면 $\mathcal{K}(A, e_i)$는 $i = 1, 2, 3$에서 차례로
$$
\begin{gathered}
\begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}, \\
\begin{pmatrix} 0 & 0 & 0 \\ 1 & -1 & 1 \\ 0 & 1 & -2 \end{pmatrix}, \\
\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & -1 & 1 \end{pmatrix}
\end{gathered}
$$
이다. [[kalman-rank-condition|칼만의 계수 조건]]의 (1)에 의해 $\mathcal{R}$은 이 행렬의 열공간이므로 차례로 $\mathbb{R}^3$, $\operatorname{span}(e_2, e_3)$, $\operatorname{span}(e_3)$이다. 같은 항목의 (2)에 의해 제어가능한 것은 $i = 1$일 때뿐이다. 물은 아래로만 흐르므로 맨 위에 넣어야 모든 물통에 닿는다.

**2.** $i = 1$이면 $\dim \mathcal{R} = 3$이므로 $q_{A,B} = 1$이다.

$i = 2$이면 열이 차례로 $e_2$, $e_3$, $e_1$인 $P$의 처음 두 열이 $\mathcal{R}$의 기저이다. $Ae_1 = -e_1 + e_2$에서 $e_1$의 계수가 $-1$이므로 $A_2$는 성분이 $-1$인 $1 \times 1$ 행렬이고 $q_{A,B} = X + 1$이다.

$i = 3$이면 열이 차례로 $e_3$, $e_1$, $e_2$인 $P$의 첫째 열이 $\mathcal{R}$의 기저이다. $Ae_1 = -e_1 + e_2$이고 $Ae_2 = -e_2 + e_3$이므로
$$
A_2 = \begin{pmatrix} -1 & 0 \\ 1 & -1 \end{pmatrix}
$$
이고 $q_{A,B} = (X + 1)^2$이다.

**3.** [[reachable-set-and-controllability|도달집합과 제어가능성]]의 (2)에 의해 $x_0$을 시간 $T$에 $0$으로 보낼 수 있는 것은 정확히 $-\exp(TA)x_0 \in \mathcal{R}$일 때이다. $\mathcal{R}$은 부분공간이고, 칼만의 계수 조건의 (1)의 (iii)을 $TA$와 $-TA$의 지수에 쓰면 이것은 $x_0 \in \mathcal{R}$과 같다. 여기서 $\exp(-TA)\exp(TA) = I_3$은 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)이다. 따라서 구하는 상태는 첫째 성분이 $0$인 상태 전체이다.

다른 상태에서는 $x_1' = -x_1$이므로 $x_1(t) = \exp(-t)x_1(0)$이고, 이 값은 $0$에 다가가지만 어느 시각에도 $0$이 되지 않는다.
:::

:::exercise[가만히 있는 상태와 커지는 상태를 한 입력으로]
입력이 하나인 계 $x_1' = u$, $x_2' = x_2 + u$에서 $T = \ln 2$라 하고 $L = \ln 2$로 쓰자.

1. 시간 $T$의 제어가능성 그람 행렬 $W_T$를 구하고, 이것이 가역임을 이용해 $L > 2/3$을 보여라.
2. $(0, 0)$을 시간 $T$에 $(0, 1)$로 보내는 제어의 에너지의 최솟값과 그것을 이루는 제어 $\hat{u}$을 구하여라.
3. $\hat{u}$의 부호는 언제 바뀌는가? 한쪽으로만 미는 제어로는 왜 안 되는지도 설명하여라.
:::

:::solution
**1.** $A = \operatorname{diag}(0, 1)$이고 $B = (1, 1)$이므로 $\exp(sA)B = (1, \exp(s))$이다. $\exp(L) = 2$이고 $\int_0^L \exp(s)\,ds = 1$, $\int_0^L \exp(2s)\,ds = (4 - 1)/2 = 3/2$이므로
$$
W_T = \begin{pmatrix} L & 1 \\ 1 & 3/2 \end{pmatrix}
$$
이다. [[controllability-examples|제어가능성의 예]]의 (2)에 의해 이 계는 제어가능하고, [[kalman-rank-condition|칼만의 계수 조건]]의 (2)와 [[controllability-gramian|제어가능성 그람 행렬]]의 (3)에 의해 $W_T$는 양의 정부호이다. 따라서 [[positive-definite-matrix|양의 정부호 행렬]]의 (6)의 (i)에 의해 $\det W_T = (3L - 2)/2 > 0$이고 $L > 2/3$이다.

**2.** $W_T\zeta = (0, 1)$의 해는
$$
\zeta = \frac{2}{3L - 2}\,(-1, L)
$$
이다. [[minimum-energy-control|최소 에너지 제어]]의 (2)에 의해 최솟값은 $\langle \zeta, (0, 1) \rangle = 2L/(3L - 2)$이고, $\exp(L - s) = 2\exp(-s)$이므로
$$
\begin{aligned}
\hat{u}(s) &= \zeta_1 + \exp(L - s)\zeta_2 \\
&= \frac{2\bigl(2L\exp(-s) - 1\bigr)}{3L - 2}
\end{aligned}
$$
이다. 유한 개의 점을 빼면 최솟값을 이루는 제어는 이것뿐이다. 확인해 보면 $\int_0^L \exp(-s)\,ds = 1/2$이므로 $\int_0^L \hat{u} = 0$이고, 첫째 상태는 실제로 $0$으로 돌아온다.

**3.** 분모는 양수이므로 $\hat{u}(s)$의 부호는 $2L\exp(-s) - 1$의 부호이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $1/2 < L < 1$, 곧 $1 < 2L < 2$이므로 $0 < \ln(2L) < L$이다. $s < \ln(2L)$이면 $\hat{u}(s) > 0$이고 $s > \ln(2L)$이면 $\hat{u}(s) < 0$이다. 부호는 시각 $\ln(2L)$에 한 번 바뀐다.

첫째 상태의 끝 값은 $\int_0^L u$이다. 유한 개의 점을 빼고 $u \ge 0$이면서 이 적분이 $0$이면, $u$는 조각마다 연속이므로 유한 개의 점을 빼고 $0$이고, 둘째 상태도 $0$에 머문다. $u \le 0$일 때도 같다. 그러므로 두 방향으로 모두 밀어야 한다. 먼저 넣은 입력이 둘째 상태에서 더 크게 불어나는 것을 이용해, 앞에서 밀고 뒤에서 되돌린다.
:::

:::exercise[입력을 나란히 더할 때의 도달가능한 부분공간]
$A$가 $n \times n$, $B_1$이 $n \times m_1$, $B_2$가 $n \times m_2$ 행렬이고, $\begin{pmatrix} B_1 & B_2 \end{pmatrix}$는 두 행렬의 열을 차례로 늘어놓은 $n \times (m_1 + m_2)$ 행렬이다. $n$, $m_1$, $m_2$는 자연수이다.

1. 다음을 보여라. 오른쪽은 [[subspace-intersection-and-sum|두 부분공간의 합]]이다.
   $$
   \begin{aligned}
   &\mathcal{R}\bigl(A, \begin{pmatrix} B_1 & B_2 \end{pmatrix}\bigr) \\
   &\quad = \mathcal{R}(A, B_1) + \mathcal{R}(A, B_2)
   \end{aligned}
   $$
2. $x_1' = x_2$, $x_2' = u_1$, $x_3' = u_2$는 제어가능하지만 $u_1$만 쓰거나 $u_2$만 쓰면 제어가능하지 않음을 1을 써서 보여라.
3. $(A, B_1)$과 $(A, B_2)$의 도달가능한 부분공간의 차원의 합이 $n$ 이상이지만 $(A, \begin{pmatrix} B_1 & B_2 \end{pmatrix})$는 제어가능하지 않은 예를 찾아라.
:::

:::solution
**1.** $0 \le k \le n - 1$에서 $A^k\begin{pmatrix} B_1 & B_2 \end{pmatrix}$의 열은 $A^kB_1$의 열과 $A^kB_2$의 열이다. 따라서 $\mathcal{K}(A, \begin{pmatrix} B_1 & B_2 \end{pmatrix})$의 열은 순서를 무시하면 $\mathcal{K}(A, B_1)$의 열과 $\mathcal{K}(A, B_2)$의 열을 모은 것이다. 두 묶음의 일차결합은 첫째 묶음의 일차결합과 둘째 묶음의 일차결합의 합이고, 거꾸로 그런 합은 모두 두 묶음의 일차결합이다. 곧 열공간은 두 열공간의 합이다. [[kalman-rank-condition|칼만의 계수 조건]]의 (1)에 의해 열공간이 도달가능한 부분공간이므로 등식이 성립한다.

**2.** $B_1 = e_2$, $B_2 = e_3$이고 $Ae_2 = e_1$, $Ae_1 = 0$, $Ae_3 = 0$이다. 그래서 $\mathcal{R}(A, B_1) = \operatorname{span}(e_1, e_2)$이고 $\mathcal{R}(A, B_2) = \operatorname{span}(e_3)$이다. 둘 다 $\mathbb{R}^3$이 아니므로 입력 하나로는 제어가능하지 않다. 1에 의해 두 입력을 모두 쓸 때의 도달가능한 부분공간은 두 공간의 합 $\mathbb{R}^3$이고, 칼만의 계수 조건의 (2)에 의해 제어가능하다.

**3.** $n = 2$, $A = O$, $B_1 = B_2 = e_1$이라 하자. 두 도달가능한 부분공간은 모두 $\operatorname{span}(e_1)$이고 차원의 합은 $2$이다. 그러나 1에 의해 함께 쓸 때의 도달가능한 부분공간도 $\operatorname{span}(e_1)$이므로 제어가능하지 않다. 두 입력이 같은 곳만 밀기 때문이다.
:::

:::exercise[입력도 매끄럽게 움직여야 할 때]
$(A, B)$가 $n \times n$ 행렬 $A$와 $n \times m$ 행렬 $B$의 선형 제어계라 하자. 입력을 바로 정하지 않고 입력의 변화율을 정하면 상태가 $(x, w) \in \mathbb{R}^{n+m}$인 계
$$
x' = Ax + Bw, \qquad w' = v
$$
가 된다. 새 제어는 $v$이다.

1. 이 계가 제어가능한 것은 정확히 $(A, B)$가 제어가능할 때임을 [[hautus-test|하우터스 판정]]으로 보여라.
2. $(A, B)$가 제어가능하고 $T > 0$이며 $x_0, x_1 \in \mathbb{R}^n$, $w_0, w_1 \in \mathbb{R}^m$이라 하자. $w(0) = w_0$, $w(T) = w_1$이고 $[0, T]$에서 연속이며 $x_0$을 시간 $T$에 $x_1$로 보내는 $(A, B)$의 제어 $w$가 있음을 보여라.
:::

:::solution
**1.** 새 계의 행렬은
$$
\hat{A} = \begin{pmatrix} A & B \\ O & O \end{pmatrix}, \quad
\hat{B} = \begin{pmatrix} O \\ I_m \end{pmatrix}
$$
이다. $\eta_1 \in \mathbb{C}^n$, $\eta_2 \in \mathbb{C}^m$, $\lambda \in \mathbb{C}$에 대하여 $\eta = (\eta_1, \eta_2)$가 $\iota(\hat{A}^T)\eta = \lambda\eta$와 $\iota(\hat{B}^T)\eta = 0$을 만족한다는 것은
$$
\begin{aligned}
\iota(A^T)\eta_1 &= \lambda\eta_1, \\
\iota(B^T)\eta_1 &= \lambda\eta_2, \\
\eta_2 &= 0
\end{aligned}
$$
이라는 말이다. 셋째 식을 둘째 식에 넣으면 이것은 $\eta_2 = 0$, $\iota(A^T)\eta_1 = \lambda\eta_1$, $\iota(B^T)\eta_1 = 0$과 같다. 따라서 새 계에 $\eta \ne 0$인 해가 있는 것은 정확히 $(A, B)$에 $\eta_1 \ne 0$인 해가 있을 때이다. 하우터스 판정의 (1)의 (i)과 (iv)가 같으므로 한쪽이 제어가능한 것은 정확히 다른 쪽이 제어가능할 때이다.

**2.** 1에 의해 새 계는 제어가능하고, [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 시간 $T$에 제어가능하다. 그러므로 $(x_0, w_0)$을 시간 $T$에 $(x_1, w_1)$로 보내는 제어 $v$가 있다. 그 궤적을 $(x, w)$라 하자. [[linear-control-system|선형 제어계]]의 정의에 의해 궤적은 연속이므로 $w$는 $[0, T]$에서 연속이고, 따라서 $(A, B)$의 제어이다. 또 적분으로 쓴 궤적의 식의 처음 $n$개의 성분은 모든 $t \in [0, T]$에서
$$
\begin{aligned}
x(t) &= x_0 \\
&\quad + \int_0^t \bigl(Ax(s) + Bw(s)\bigr)\,ds
\end{aligned}
$$
라는 것이다. 곧 $x$는 제어 $w$와 $x_0$에 대한 $(A, B)$의 궤적이고 $x(T) = x_1$이다.

그러므로 제어가능한 계에서는 입력이 갑자기 뛰는 것을 금지하고 처음과 끝의 입력까지 정해 두어도 갈 수 있는 곳이 줄지 않는다.
:::

:::exercise[특성다항식의 근 가운데 닿지 않는 것]
$$
A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 2 & 1 & -2 \end{pmatrix}, \quad
B = \begin{pmatrix} 2 \\ -1 \\ 5 \end{pmatrix}
$$
이고 $p_A = (X - 1)(X + 1)(X + 2)$이다.

1. $(A, B)$의 제어할 수 없는 고윳값을 모두 구하여라.
2. 처음 두 열이 $\mathcal{R}(A, B)$의 기저인 $P$를 하나 찾고, $P^{-1}AP$와 $P^{-1}B$를 구하여라. 처음 두 열은 $A$의 고유벡터로 잡아라.
3. 어떤 제어를 넣어도 변하는 모양이 미리 정해지는 상태의 일차결합을 하나 찾고, 그 값을 $t$의 식으로 적어라.
:::

:::solution
**1.** $A^T\eta = \lambda\eta$는
$$
\begin{aligned}
2\eta_3 &= \lambda\eta_1, \\
\eta_1 + \eta_3 &= \lambda\eta_2, \\
\eta_2 - 2\eta_3 &= \lambda\eta_3
\end{aligned}
$$
이다. $\eta_3 = 0$이면 셋째 식에서 $\eta_2 = 0$이고 둘째 식에서 $\eta_1 = 0$이다. 따라서 $\eta_3 = 1$로 두어도 되고, $\lambda = 1, -1, -2$에서 고유벡터는 차례로 $(2, 3, 1)$, $(-2, 1, 1)$, $(-1, 0, 1)$의 배수뿐이다. $B$와의 내적은 차례로 $4 - 3 + 5 = 6$, $-4 - 1 + 5 = 0$, $-2 + 5 = 3$이다. 내적이 $0$인 것은 $\lambda = -1$에서뿐이므로, [[hautus-test|하우터스 판정]]의 (2)와 [[controllable-decomposition|제어가능한 부분의 분해]]의 (4)에 의해 제어할 수 없는 고윳값은 $-1$ 하나이다.

**2.** $A(1, \lambda, \lambda^2) = \lambda(1, \lambda, \lambda^2)$이 $\lambda = 1$과 $\lambda = -2$에서 성립하므로 $p_1 = (1, 1, 1)$과 $p_2 = (1, -2, 4)$는 $A$의 고유벡터이고 $p_1 + p_2 = (2, -1, 5) = B$이다. $\operatorname{span}(p_1, p_2)$는 $A$-불변이고 $B$를 포함하므로 [[kalman-rank-condition|칼만의 계수 조건]]의 (1)의 (ii)에 의해 $\mathcal{R}$을 포함한다. 거꾸로 $B = p_1 + p_2$와 $AB = p_1 - 2p_2$의 일차결합으로 $p_1$과 $p_2$가 나오므로 $\mathcal{R} = \operatorname{span}(p_1, p_2)$이다.

셋째 열을 $e_3$으로 잡자. $p_1$, $p_2$, $e_3$을 열로 하는 행렬의 행렬식은 $-3$이므로 $P$는 가역이다. $Ae_3 = (0, 1, -2)$를 $\alpha p_1 + \beta p_2 + \gamma e_3$으로 쓰면 $\alpha + \beta = 0$, $\alpha - 2\beta = 1$에서 $\alpha = 1/3$, $\beta = -1/3$이고, 셋째 성분에서 $\gamma = -2 - 1/3 + 4/3 = -1$이다. 따라서
$$
\begin{aligned}
P &= \begin{pmatrix} 1 & 1 & 0 \\ 1 & -2 & 0 \\ 1 & 4 & 1 \end{pmatrix}, \\
P^{-1}AP &= \begin{pmatrix} 1 & 0 & 1/3 \\ 0 & -2 & -1/3 \\ 0 & 0 & -1 \end{pmatrix}, \\
P^{-1}B &= \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}
\end{aligned}
$$
이다. 오른쪽 아래의 $-1$이 1에서 찾은 고윳값이다.

**3.** $\eta = (-2, 1, 1)$에 대하여 $h(t) = \langle \eta, x(t) \rangle$라 하자. [[linear-control-system|선형 제어계]]의 (1)에 의해
$$
\begin{aligned}
&h(t) = \langle \exp(tA^T)\eta, x(0) \rangle \\
&\ + \int_0^t \langle B^T\exp((t - s)A^T)\eta, u(s) \rangle\,ds
\end{aligned}
$$
이다. 여기서 $\exp(tA)^T = \exp(tA^T)$은 [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (3)이다. $A^T\eta = -\eta$이므로 $\exp(tA^T)\eta = \exp(-t)\eta$이고, $B^T\eta = 0$이므로 적분은 $0$이다. 따라서 제어가 무엇이든
$$
\begin{aligned}
&-2x_1(t) + x_2(t) + x_3(t) \\
&\quad = \exp(-t)\bigl(-2x_1(0) \\
&\qquad\quad + x_2(0) + x_3(0)\bigr)
\end{aligned}
$$
이다.
:::

:::exercise[교환하는 행렬로 본 제어가능성]
$(A, B)$가 $n \times n$ 행렬 $A$와 $n \times m$ 행렬 $B$의 선형 제어계라 하자. $n \times n$ 실행렬 $M$에 대한 두 조건 $AM = MA$, $MB = O$를 생각한다.

1. $(A, B)$가 제어가능하면 두 조건을 만족하는 $M$은 $O$뿐임을 보여라.
2. $(A, B)$가 제어가능하지 않으면 두 조건을 만족하는 $M \ne O$가 있음을 보여라.
3. $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$에서 그런 $M \ne O$를 하나 찾아라.
:::

:::solution
**1.** $AM = MA$이면 $0$ 이상인 모든 정수 $k$에서 $MA^k = A^kM$이다. 따라서 $MA^kB = A^kMB = O$이고, $M$은 $\mathcal{K}(A, B)$의 모든 열을 $0$으로 보낸다. [[kalman-rank-condition|칼만의 계수 조건]]의 (2)와 [[rank-of-a-matrix|행렬의 계수]]의 (3)에 의해 이 열들은 $\mathbb{R}^n$을 생성하므로 모든 $x \in \mathbb{R}^n$에서 $Mx = 0$이고 $M = O$이다.

**2.** [[hautus-test|하우터스 판정]]의 (1)에 의해 $\lambda \in \mathbb{C}$와 $\eta \in \mathbb{C}^n$, $\eta \ne 0$이 있어 $\iota(A^T)\eta = \lambda\eta$이고 $\iota(B^T)\eta = 0$이다. 같은 항목의 (2)에 의해 $\lambda$는 $\iota(A)$의 고윳값이므로 $\iota(A)v = \lambda v$인 $v \in \mathbb{C}^n$, $v \ne 0$도 있다. $v$와 $\eta$를 $n \times 1$ 행렬로 보고 $N = v\eta^T$라 하자. $N$의 $(j, k)$ 성분은 $v_j\eta_k$이고, $v_j \ne 0$인 $j$와 $\eta_k \ne 0$인 $k$가 있으므로 $N \ne O$이다. 또
$$
\begin{aligned}
\iota(A)N &= (\iota(A)v)\eta^T = \lambda N, \\
N\iota(A) &= v\bigl(\iota(A^T)\eta\bigr)^T = \lambda N, \\
N\iota(B) &= v\bigl(\iota(B^T)\eta\bigr)^T = O
\end{aligned}
$$
이다.

$N = \iota(M_1) + i\,\iota(M_2)$인 $n \times n$ 실행렬 $M_1$, $M_2$를 잡자. $A$와 $B$가 실행렬이므로 $\iota(A)N = N\iota(A)$와 $N\iota(B) = O$의 실수부와 허수부를 비교하면 $l = 1, 2$에서 $AM_l = M_lA$이고 $M_lB = O$이다. $N \ne O$이므로 $M_1$과 $M_2$ 가운데 적어도 하나는 $O$가 아니다. 그것이 구하는 $M$이다.

**3.** $\eta = (1, -1)$이면 $A^T\eta = \eta$이고 $B^T\eta = 0$이다. $A$가 대칭이므로 $v = \eta$로 잡을 수 있고
$$
M = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}
$$
이다. $AM = MA = M$이고 $MB = O$이다.
:::

:::exercise[일정한 간격으로만 바꾸는 입력]
$$
A = \begin{pmatrix} 1 & -2 \\ 2 & 1 \end{pmatrix}, \quad
b = \begin{pmatrix} 1 \\ 0 \end{pmatrix}
$$
이라 하자. $h > 0$을 정하고, 자연수 $N$에 대하여 $k = 1, \dots, N$마다 $((k - 1)h, kh)$에서 상수 $u_k$인 $[0, Nh]$ 위의 제어만 쓰기로 한다.

1. $(A, b)$가 제어가능함을 보이고, 모든 실수 $t$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\exp(tA) = \exp(t) \\
   &\quad \cdot \begin{pmatrix} \cos(2t) & -\sin(2t) \\ \sin(2t) & \cos(2t) \end{pmatrix}
   \end{aligned}
   $$
2. $E = \exp(hA)$이고 $w = A^{-1}(E - I_2)b$라 하자. $x(0) = 0$이면 $1 \le k \le N$에서 $x(kh) = Ex((k - 1)h) + u_kw$임을 보여라.
3. $h = \pi/2$이면 $N$이 무엇이든 이런 제어로 $0$에서 갈 수 있는 상태는 한 직선 위에만 있음을 보여라.
4. $h = \pi/4$이면 $N = 2$로 $0$에서 모든 상태에 갈 수 있음을 보여라.
:::

:::solution
**1.** $Ab = (1, 2)$이므로 $\det \mathcal{K}(A, b) = 2 \ne 0$이고 [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 제어가능하다. 오른쪽을 $F(t)$라 하자. $\cos' = -\sin$, $\sin' = \cos$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)) $F(t)$의 첫째 열의 도함수는
$$
\exp(t)\begin{pmatrix} \cos(2t) - 2\sin(2t) \\ \sin(2t) + 2\cos(2t) \end{pmatrix}
$$
이고 이것은 $A$에 첫째 열을 곱한 것이다. 둘째 열의 도함수는
$$
\exp(t)\begin{pmatrix} -\sin(2t) - 2\cos(2t) \\ \cos(2t) - 2\sin(2t) \end{pmatrix}
$$
이고 이것도 $A$에 둘째 열을 곱한 것이다. 따라서 $F'(t) = AF(t)$이고 $F(0) = I_2$이다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $\exp(-tA)F(t)$의 도함수는 $-\exp(-tA)AF(t) + \exp(-tA)AF(t) = O$이므로 이 곱은 상수 $I_2$이고, [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)에 의해 $F(t) = \exp(tA)$이다.

**2.** $\det A = 5$이므로 $A$는 가역이다. $c$가 실수이고 $x_0 \in \mathbb{R}^2$일 때
$$
\begin{aligned}
z(t) &= \exp(tA)x_0 \\
&\quad + c\,A^{-1}(\exp(tA) - I_2)b
\end{aligned}
$$
라 하면 $z(0) = x_0$이고, $A$와 $\exp(tA)$가 교환하므로
$$
\begin{aligned}
z'(t) &= A\exp(tA)x_0 + c\exp(tA)b \\
&= Az(t) + cb
\end{aligned}
$$
이다. [[linear-control-system|선형 제어계]]의 (1)에 의해 $z$는 상수 제어 $c$와 $x_0$에 대한 궤적이고 $z(h) = Ex_0 + cw$이다. 같은 항목의 (4)의 (i), (ii)에 의해 $x$를 $[(k - 1)h, kh]$로 제한하고 시각을 옮긴 것은 상수 제어 $u_k$와 $x((k - 1)h)$에 대한 궤적이므로 $x(kh) = Ex((k - 1)h) + u_kw$이다.

**3.** $h = \pi/2$이면 $\cos \pi = -1$, $\sin \pi = 0$이므로 $E = -\exp(\pi/2)I_2$이다. 2의 식은 $x(kh) = -\exp(\pi/2)x((k - 1)h) + u_kw$가 된다. $x(0) = 0$이므로 $k$에 대한 귀납법으로 모든 $x(kh)$가 $w$의 배수이다. 곧 $x(Nh)$는 $w$의 배수 전체인 직선 위에 있다.

**4.** $h = \pi/4$이면 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로
$$
E = \exp(\pi/4)\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
$$
이다. $\det(E - I_2) = 1 + \exp(\pi/2) \ne 0$이므로 $w = A^{-1}(E - I_2)b \ne 0$이다. $w = (w_1, w_2)$이면 $Ew = \exp(\pi/4)(-w_2, w_1)$이고, $w$와 $Ew$를 열로 하는 행렬의 행렬식은 $\exp(\pi/4)(w_1^2 + w_2^2) > 0$이다. 그러므로 $w$와 $Ew$는 $\mathbb{R}^2$의 기저이다. 2에 의해 $x(2h) = u_1Ew + u_2w$이므로 $u_1$, $u_2$를 골라 모든 상태에 갈 수 있다.

제어가능성은 조각마다 연속인 모든 제어를 쓸 수 있을 때의 말이다. $h = \pi/2$로 입력을 바꿀 수 있는 순간을 제한하면, 그 사이에 상태가 꼭 반 바퀴씩 돌아서 입력은 늘 같은 직선 방향으로만 끝 상태를 옮긴다.
:::
