---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[물이 오가는 두 물통에서 무엇을 재는가]
두 물통 사이로 물이 높이의 차이에 비례해 오가면 $x_1' = -x_1 + x_2$, $x_2' = x_1 - x_2$이다. 실수 $c_1$, $c_2$에 대하여 $y = c_1x_1 + c_2x_2$를 잰다. 곧
$$
\begin{aligned}
A &= \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}, \\
C &= \begin{pmatrix} c_1 & c_2 \end{pmatrix}
\end{aligned}
$$
이다.

1. $(A, C)$가 관측가능한 것은 정확히 $c_1^2 \ne c_2^2$일 때임을 보여라.
2. $C = \begin{pmatrix} 1 & 1 \end{pmatrix}$일 때와 $C = \begin{pmatrix} 1 & -1 \end{pmatrix}$일 때에 관측할 수 없는 부분공간과 관측할 수 없는 고윳값을 구하여라. 입력이 없을 때의 출력을 $x(0)$으로 적고 그 까닭을 설명하여라.
:::

:::solution
**1.** $CA = \begin{pmatrix} c_2 - c_1 & c_1 - c_2 \end{pmatrix}$이므로
$$
\begin{aligned}
\det \mathcal{O}(A, C) &= c_1(c_1 - c_2) \\
&\quad - c_2(c_2 - c_1) \\
&= (c_1 - c_2)(c_1 + c_2) \\
&= c_1^2 - c_2^2
\end{aligned}
$$
이다. [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)에 의해 관측가능한 것은 정확히 이 값이 $0$이 아닐 때이다.

**2.** $A(1, 1) = (0, 0)$이고 $A(1, -1) = -2(1, -1)$이다.

$C = \begin{pmatrix} 1 & 1 \end{pmatrix}$이면 $CA = O$이므로 관측할 수 없는 부분공간은 $\operatorname{Ker} C$, 곧 $(1, -1)$의 배수 전체이다. $(1, -1)$이 고윳값 $-2$의 고유벡터이므로 [[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (4)에 의해 $-2$는 관측할 수 없는 고윳값이다. 그 항목의 다항식 $q$의 차수가 $1$이므로 다른 것은 없다. $(x_1 + x_2)' = 0$이어서 출력은 상수 $x_1(0) + x_2(0)$이다. 전체의 양만 재면 두 물통에 어떻게 나뉘어 있는지를 알 수 없다.

$C = \begin{pmatrix} 1 & -1 \end{pmatrix}$이면 $CA = -2C$이므로 관측할 수 없는 부분공간은 $(1, 1)$의 배수 전체이고, 같은 까닭으로 관측할 수 없는 고윳값은 $0$ 하나이다. $(x_1 - x_2)' = -2(x_1 - x_2)$이므로 출력은 $\exp(-2t)(x_1(0) - x_2(0))$이다. 차이만 재면 전체의 양을 알 수 없다.
:::

:::exercise[돌아가는 점의 한 좌표에서 처음 자리 찾기]
$$
\begin{aligned}
A &= \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \\
C &= \begin{pmatrix} 1 & 0 \end{pmatrix}
\end{aligned}
$$
이다. 제어가 $0$이면 상태는 원점 둘레를 돈다.

1. 다음을 보이고, 시간 $\pi$의 관측가능성 그람 행렬이 $M_\pi = \tfrac{\pi}{2}I_2$임을 보여라.
   $$
   \begin{aligned}
   &\exp(tA) \\
   &\ = \begin{pmatrix} \cos(2t) & -\sin(2t) \\ \sin(2t) & \cos(2t) \end{pmatrix}
   \end{aligned}
   $$
2. 제어가 $[0, \pi]$에서 상수 $1$이고 출력이 $y(t) = 2\cos(2t)$였다. 처음 상태를 구하여라.
3. 2의 출력을 제어가 $0$일 때의 것으로 잘못 알고 처음 상태를 구하면 무엇이 되는가?
:::

:::solution
**1.** 오른쪽을 $F(t)$라 하면 $F(0) = I_2$이고
$$
\begin{aligned}
F'(t) &= \begin{pmatrix} -2\sin(2t) & -2\cos(2t) \\ 2\cos(2t) & -2\sin(2t) \end{pmatrix} \\
&= AF(t)
\end{aligned}
$$
이다. $\exp(-tA)F(t)$의 도함수는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $-\exp(-tA)AF(t) + \exp(-tA)AF(t) = O$이므로 이 곱은 상수 $I_2$이고, [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)에 의해 $F(t) = \exp(tA)$이다.

$C\exp(tA) = \begin{pmatrix} \cos(2t) & -\sin(2t) \end{pmatrix}$이므로 $M_\pi$의 성분은 $(\cos(2t))^2$, $-\cos(2t)\sin(2t)$, $(\sin(2t))^2$을 $[0, \pi]$에서 적분한 것이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 세 함수는 차례로 $\tfrac12(1 + \cos(4t))$, $-\tfrac12\sin(4t)$, $\tfrac12(1 - \cos(4t))$이고, $\cos(4t)$와 $\sin(4t)$의 $[0, \pi]$에서의 적분은 $0$이다. 따라서 $M_\pi = \tfrac{\pi}{2}I_2$이다.

**2.** 처음 상태가 $0$이고 제어가 $1$일 때의 출력은
$$
\begin{aligned}
h(t) &= \int_0^t \cos(2(t - s))\,ds \\
&= \tfrac12\sin(2t)
\end{aligned}
$$
이다. [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (4)에 의해
$$
\begin{aligned}
x_0 &= \frac{2}{\pi}\int_0^\pi \begin{pmatrix} \cos(2t) \\ -\sin(2t) \end{pmatrix} \\
&\qquad \cdot \bigl(2\cos(2t) - \tfrac12\sin(2t)\bigr)\,dt
\end{aligned}
$$
이다. 1에서 구한 적분을 쓰면 첫째 성분은 $\tfrac{2}{\pi} \cdot 2 \cdot \tfrac{\pi}{2} = 2$이고 둘째 성분은 $\tfrac{2}{\pi} \cdot \tfrac12 \cdot \tfrac{\pi}{2} = \tfrac12$이다. 곧 $x_0 = (2, \tfrac12)$이다. 실제로 이 상태에서 출발하면 출력은 $2\cos(2t) - \tfrac12\sin(2t) + h(t) = 2\cos(2t)$이다.

**3.** $h$를 빼지 않으면 $\tfrac{2}{\pi}\int_0^\pi (\cos(2t), -\sin(2t))\,2\cos(2t)\,dt = (2, 0)$이 나온다. 입력이 출력에 보탠 몫을 처음 상태의 몫으로 잘못 읽은 것이다. 관측가능성은 입력에 상관없지만, 처음 상태를 계산할 때에는 입력을 알아야 한다.
:::

:::exercise[출력이 되풀이되면 상태도 되풀이된다]
$A$가 $n \times n$, $C$가 $p \times n$ 행렬이고 $x_0 \in \mathbb{R}^n$이다. $0$ 이상인 모든 실수 $t$에서 $x(t) = \exp(tA)x_0$, $y(t) = Cx(t)$라 하자. $T > 0$이고 $(A, C)$는 관측가능하다.

1. $\tau > 0$이고 $0 \le t \le T$에서 $y(t + \tau) = y(t)$이면, $0$ 이상인 모든 $t$에서 $x(t + \tau) = x(t)$임을 보여라.
2. $y$가 $[0, T]$에서 상수이면 $0$ 이상인 모든 $t$에서 $x(t) = x_0$임을 보여라.
3. 관측가능하다는 가정을 빼면 2가 틀리게 되는 예를 들어라.
:::

:::solution
**1.** $w = \exp(\tau A)x_0 - x_0$이라 하자. $0 \le t \le T$이면 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)에 의해
$$
\begin{aligned}
C\exp(tA)w &= Cx(t + \tau) - Cx(t) \\
&= y(t + \tau) - y(t) = 0
\end{aligned}
$$
이다. 곧 $w$는 [[observability|관측가능성]]의 $\mathcal{N}_T$에 든다. $(A, C)$가 관측가능하므로 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)에 의해 시간 $T$에 관측가능하고, 관측가능성의 (2)에 의해 $\mathcal{N}_T = \{0\}$이다. 따라서 $w = 0$이고, 모든 $t \ge 0$에서 $x(t + \tau) - x(t) = \exp(tA)w = 0$이다.

**2.** [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 $y$는 미분가능하고 $y'(t) = C\exp(tA)Ax_0$이다. $y$가 $[0, T]$에서 상수이므로 $0 \le t \le T$에서 $C\exp(tA)Ax_0 = 0$, 곧 $Ax_0 \in \mathcal{N}_T = \{0\}$이다. 그러면 모든 $t \ge 0$에서 $x'(t) = \exp(tA)Ax_0 = 0$이므로 $x$는 상수 $x_0$이다.

**3.** $A = \operatorname{diag}(0, 1)$, $C = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $x_0 = (0, 1)$이면 $y(t) = 0$은 상수이지만 $x(t) = (0, \exp(t))$는 한없이 커진다. 여기서는 $CA = O$이므로 $\mathcal{O}(A, C)$의 계수가 $1$이고 관측가능하지 않다.
:::

:::exercise[세 방의 온도를 네 부분으로 나누기]
한 줄로 늘어선 세 방 가운데 이웃한 방끼리 열이 오가고, 가운데 방에만 난로가 있다.
$$
\begin{aligned}
A &= \begin{pmatrix} -1 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -1 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}, \\
C &= \begin{pmatrix} 1 & 1 & 1 \end{pmatrix}
\end{aligned}
$$
이다. 상태는 세 방의 온도이고 출력은 온도의 합이다.

1. $(1, 1, 1)$, $(1, 0, -1)$, $(1, -2, 1)$이 $A$의 고유벡터임을 확인하고 고윳값을 구하여라.
2. $\mathcal{R}(A, B)$와 $\mathcal{N}(A, C)$를 구하고 [[kalman-decomposition|칼만 분해]]의 $n_1, n_2, n_3, n_4$를 구하여라.
3. 칼만 분해를 주는 $P$를 하나 찾아 $P^{-1}AP$, $P^{-1}B$, $CP$를 적어라.
4. 처음 상태가 $0$일 때 출력을 입력으로 나타내어라.
:::

:::solution
**1.** $A(1, 1, 1) = (0, 0, 0)$, $A(1, 0, -1) = (-1, 0, 1)$, $A(1, -2, 1) = (-3, 6, -3)$이므로 고윳값은 차례로 $0$, $-1$, $-3$이다.

**2.** $B = e_2$이고 $AB = (1, -2, 1)$이며 $A^2B = -3AB$이다. [[kalman-rank-condition|칼만의 계수 조건]]의 (1)에 의해 $\mathcal{R}(A, B) = \operatorname{span}(e_2, (1, -2, 1))$이고, 이것은 첫째 성분과 셋째 성분이 같은 벡터 전체이다. $CA = O$이므로 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (2)에 의해 $\mathcal{N}(A, C) = \operatorname{Ker} C$는 성분의 합이 $0$인 벡터 전체이다.

두 공간의 차원은 모두 $2$이다. 첫째 성분과 셋째 성분이 같고 합이 $0$인 벡터는 $(1, -2, 1)$의 배수이므로 $n_1 = 1$이다. 따라서 $n_2 = 2 - 1 = 1$, $n_3 = 2 - 1 = 1$, $n_4 = 0$이다.

**3.** 첫째 열을 $(1, -2, 1)$, 둘째 열을 $\mathcal{R}(A, B)$에 드는 $(1, 1, 1)$, 셋째 열을 $\mathcal{N}(A, C)$에 드는 $(1, 0, -1)$로 잡자. 서로 다른 고윳값의 고유벡터이므로 일차독립이고, 첫째와 둘째 열은 $\mathcal{R}(A, B)$의 기저, 첫째와 셋째 열은 $\mathcal{N}(A, C)$의 기저이다. 1에 의해
$$
P^{-1}AP = \begin{pmatrix} -3 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -1 \end{pmatrix}
$$
이다. 또 $e_2 = -\tfrac13(1, -2, 1) + \tfrac13(1, 1, 1)$이므로
$$
\begin{aligned}
P^{-1}B &= \begin{pmatrix} -1/3 \\ 1/3 \\ 0 \end{pmatrix}, \\
CP &= \begin{pmatrix} 0 & 3 & 0 \end{pmatrix}
\end{aligned}
$$
이다.

**4.** 칼만 분해의 (4)에 의해 모든 실수 $t$에서 $C\exp(tA)B$의 성분은 $3 \cdot \exp(0) \cdot \tfrac13 = 1$이다. [[linear-control-system|선형 제어계]]의 (1)에 의해 처음 상태가 $0$이면
$$
\begin{aligned}
y(t) &= \int_0^t C\exp((t - s)A)Bu(s)\,ds \\
&= \int_0^t u(s)\,ds
\end{aligned}
$$
이다. 온도의 합은 난로가 넣은 열의 총량이다. 가운데와 양 끝의 온도의 차이(고윳값 $-3$인 부분)는 난로로 바꿀 수 있지만 합에 보이지 않고, 두 끝 방의 온도의 차이(고윳값 $-1$인 부분)는 난로로 바꿀 수도 없고 합에 보이지도 않는다.
:::

:::exercise[두 계의 출력을 더해서 잴 때]
$n_1$, $n_2$, $p$가 자연수이고 $A_1$은 $n_1 \times n_1$, $A_2$는 $n_2 \times n_2$, $C_1$은 $p \times n_1$, $C_2$는 $p \times n_2$ 실행렬이다. 서로 영향을 주지 않는 두 계의 출력의 합 $y = C_1x_1 + C_2x_2$를 잰다. 곧
$$
\begin{aligned}
A &= \begin{pmatrix} A_1 & O \\ O & A_2 \end{pmatrix}, \\
C &= \begin{pmatrix} C_1 & C_2 \end{pmatrix}
\end{aligned}
$$
이다.

1. $\iota(A_1)$과 $\iota(A_2)$에 공통인 고윳값이 없다고 하자. $(A, C)$가 관측가능한 것은 정확히 $(A_1, C_1)$과 $(A_2, C_2)$가 모두 관측가능할 때임을 보여라.
2. $p = 1$이고 $\iota(A_1)$과 $\iota(A_2)$에 공통인 고윳값이 있으면 $(A, C)$는 관측가능하지 않음을 보여라.
3. $p = 2$이면 2가 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
[[duality-of-controllability-and-observability|제어가능성과 관측가능성의 쌍대성]]의 (3)에 의해, $(A, C)$가 관측가능한 것은 정확히 $\iota(A)v = \lambda v$, $\iota(C)v = 0$인 $\lambda \in \mathbb{C}$와 $v \ne 0$이 없을 때이다. $v = (v_1, v_2)$로 나누면 두 식은
$$
\begin{aligned}
\iota(A_1)v_1 &= \lambda v_1, \\
\iota(A_2)v_2 &= \lambda v_2, \\
\iota(C_1)v_1 + \iota(C_2)v_2 &= 0
\end{aligned}
$$
이다.

**1.** $(A, C)$가 관측가능하다고 하자. $\iota(A_1)v_1 = \lambda v_1$이고 $\iota(C_1)v_1 = 0$이면 $(v_1, 0)$이 세 식을 만족하므로 $v_1 = 0$이다. 따라서 $(A_1, C_1)$은 관측가능하다. $(0, v_2)$를 쓰면 $(A_2, C_2)$도 관측가능하다. 이 방향에는 고윳값에 대한 가정이 필요 없다.

거꾸로 두 계가 모두 관측가능하고 $(v_1, v_2)$가 세 식을 만족한다고 하자. $\lambda$가 $\iota(A_1)$과 $\iota(A_2)$의 공통인 고윳값이 아니므로 $v_1 = 0$이거나 $v_2 = 0$이다. $v_2 = 0$이면 $\iota(C_1)v_1 = 0$이므로 $(A_1, C_1)$의 관측가능성에서 $v_1 = 0$이다. $v_1 = 0$이면 같은 식으로 $\iota(C_2)v_2 = 0$이므로 $v_2 = 0$이다. 어느 쪽이든 $v = 0$이다.

**2.** $\lambda$를 공통인 고윳값, $w_1 \ne 0$과 $w_2 \ne 0$을 차례로 $\iota(A_1)$과 $\iota(A_2)$의 $\lambda$에 속하는 고유벡터라 하자. $p = 1$이므로 $\alpha = \iota(C_1)w_1$과 $\beta = \iota(C_2)w_2$는 복소수 하나씩이다. $\alpha = 0$이면 $v = (w_1, 0)$이 세 식을 만족한다. $\alpha \ne 0$이면 $v = (\beta w_1, -\alpha w_2)$로 둔다. 처음 두 식이 성립하고 셋째 식의 왼쪽은 $\beta\alpha - \alpha\beta = 0$이며, $\alpha w_2 \ne 0$이므로 $v \ne 0$이다. 두 경우 모두 $(A, C)$는 관측가능하지 않다.

**3.** $n_1 = n_2 = 1$, $A_1 = A_2 = (0)$, $C_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $C_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이면 $0$이 공통인 고윳값이다. 그러나 $C = I_2$이므로 $\mathcal{O}(A, C)$의 계수는 $2$이고, [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)에 의해 관측가능하다.
:::

:::exercise[민 곳에서 재기]
$(A, B)$가 $n \times n$ 행렬 $A$와 $n \times m$ 행렬 $B$의 선형 제어계이고, 출력을 $y = B^Tx$로 둔다. $T > 0$이고 $W_T$는 $(A, B)$의 제어가능성 그람 행렬, $M_T$는 $(A, B^T)$의 관측가능성 그람 행렬이다.

1. $A^T = A$이면 $M_T = W_T$임을 보여라.
2. $A^T = -A$이면 $M_T = \exp(-TA)W_T\exp(TA)$임을 보여라.
3. $A^T = A$이거나 $A^T = -A$이면, $(A, B)$가 제어가능한 것은 정확히 $(A, B^T)$가 관측가능할 때임을 보여라.
4. $(A, B)$는 제어가능하지만 $(A, B^T)$는 관측가능하지 않은 $2 \times 2$ 행렬 $A$와 $2 \times 1$ 행렬 $B$를 찾아라.
:::

:::solution
정의에 의해
$$
\begin{aligned}
W_T &= \int_0^T \exp(sA)BB^T \\
&\qquad \cdot \exp(sA^T)\,ds, \\
M_T &= \int_0^T \exp(tA^T)BB^T \\
&\qquad \cdot \exp(tA)\,dt
\end{aligned}
$$
이다.

**1.** $A^T = A$이면 두 식의 피적분 행렬이 같으므로 $M_T = W_T$이다.

**2.** $A^T = -A$이면 $\exp(TA) = \exp(-TA^T)$이므로, [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)에 의해 $\exp(-TA)W_T\exp(TA)$는 $s$에서의 값이
$$
\begin{aligned}
&\exp((s - T)A)BB^T \\
&\quad \cdot \exp((s - T)A^T)
\end{aligned}
$$
인 행렬값 함수를 $[0, T]$에서 적분한 것이다. $r = T - s$로 바꾸면([[linear-control-system|선형 제어계]]의 (6)의 (iv)를 성분마다 쓴다) 이것은 $\exp(-rA)BB^T\exp(-rA^T)$의 적분이고, $-A = A^T$이고 $-A^T = A$이므로 $M_T$와 같다.

**3.** [[controllability-gramian|제어가능성 그람 행렬]]의 (3)과 [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 $(A, B)$가 제어가능한 것은 정확히 $W_T$가 가역일 때이다. $M_T$는 [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (1)에 의해 양의 준정부호이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (5)의 (iii)에 의해 가역인 것과 양의 정부호인 것이 같고, 관측가능성 그람 행렬과 계수 조건의 (3)에 의해 이것은 $(A, B^T)$가 관측가능하다는 것과 같다. 1의 경우에는 $M_T = W_T$이고, 2의 경우에는 $\exp(-TA)$와 $\exp(TA)$가 가역이므로 $M_T$가 가역인 것은 정확히 $W_T$가 가역일 때이다.

**4.** $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이라 하자. $AB = (1, 1)$이므로 $\det \mathcal{K}(A, B) = -1$이고 제어가능하다. 그러나 $B^T = \begin{pmatrix} 0 & 1 \end{pmatrix}$이고 $B^TA = B^T$이므로 $\mathcal{O}(A, B^T)$의 계수는 $1$이고 관측가능하지 않다. 둘째 상태는 첫째 상태를 밀지만 거꾸로는 아무 영향도 받지 않으므로, 둘째 상태만 재서는 첫째 상태를 알 수 없다.
:::

:::exercise[입력을 모를 때의 처음 상태]
첫째 문제의 두 물통 $x_1' = -x_1 + x_2$, $x_2' = x_1 - x_2$에서 첫째 물통만 잰다. 곧 $y = x_1$이다. 이제 누군가 물통 하나에 물을 넣거나 빼는데 그 양 $u$를 우리는 모른다. $T > 0$이다.

1. 입력이 첫째 물통에 들어가 $x_1' = -x_1 + x_2 + u$라 하자. 서로 다른 두 처음 상태와 $[0, T]$ 위의 두 제어를 찾아, 두 경우의 출력이 $[0, T]$에서 같게 하여라.
2. 입력이 둘째 물통에 들어가 $x_2' = x_1 - x_2 + u$라 하자. 두 처음 상태와 두 제어의 출력이 $[0, T]$에서 같으면, 두 처음 상태가 같고 두 제어도 유한 개의 점을 빼고 같음을 보여라.
3. 1의 계에서도 $(A, C)$는 관측가능하다. 1의 결과가 [[observability|관측가능성]]의 (1)과 어긋나지 않는 까닭을 설명하여라.
:::

:::solution
**1.** 처음 상태 $(0, 0)$과 제어 $0$을 쓰면 상태는 늘 $(0, 0)$이고 출력은 $0$이다. 처음 상태 $(0, 1)$과 제어 $u(t) = -\exp(-t)$를 쓰자. $x(t) = (0, \exp(-t))$는
$$
\begin{aligned}
-x_1 + x_2 + u &= \exp(-t) - \exp(-t) \\
&= 0 = x_1', \\
x_1 - x_2 &= -\exp(-t) = x_2'
\end{aligned}
$$
을 만족하고 $x(0) = (0, 1)$이므로 [[linear-control-system|선형 제어계]]의 (1)에 의해 이 제어의 궤적이다. 출력은 역시 $0$이다. 둘째 물통에서 흘러오는 물을 입력이 그대로 덜어 내고 있다.

**2.** 두 궤적의 차를 $z = (z_1, z_2)$, 두 제어의 차를 $v$라 하자. 선형 제어계의 (3)에 의해 $z$는 $v$에 대한 궤적이고, 출력이 같으므로 $[0, T]$에서 $z_1 = 0$이다. 유한 개의 점을 뺀 모든 $t$에서 $z_1'(t) = -z_1(t) + z_2(t)$이므로 그런 $t$에서 $z_2(t) = 0$이다. $z_2$는 연속이므로 $[0, T]$에서 늘 $0$이다. 특히 $z(0) = (0, 0)$이므로 두 처음 상태가 같다. 또 유한 개의 점을 뺀 모든 $t$에서
$$
\begin{aligned}
v(t) &= z_2'(t) - z_1(t) + z_2(t) \\
&= 0
\end{aligned}
$$
이므로 두 제어는 유한 개의 점을 빼고 같다. 이 경우에는 출력에서 처음 상태뿐 아니라 입력까지 알아낼 수 있다.

**3.** 관측가능성의 (1)은 두 처음 상태에 **같은** 제어를 넣었을 때의 출력을 비교한다. 1에서는 두 처음 상태에 서로 다른 제어를 넣었다. 관측가능성이 입력에 상관없다는 말은 입력이 무엇이든 그것을 알고 있으면 된다는 뜻이고, 입력을 몰라도 된다는 뜻이 아니다.
:::
