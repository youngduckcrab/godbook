---
written_by: Claude
status: reviewed
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "10.7절 연습문제 10.7.2와 10.7.5, pp.195–196 — 문제 '리카티 방정식의 네 해'와 같은 발상(상태가 둘인 계의 대수 리카티 방정식을 손으로 풀고 해밀턴 행렬과 닫힌 계의 고윳값을 견준다). 계와 비용이 다르고, 양의 준정부호가 아닌 해까지 모두 구한다"
added: 2026-12-31
---

:::exercise[리카티 방정식의 네 해]
$A = \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $Q = 5I_2$, $R = 1$이라 하자.

1. 대수 리카티 방정식 $A^TP + PA - PBB^TP + Q = O$의 대칭인 해를 모두 구하라.
2. 무한 구간의 비용을 가장 작게 하는 되먹임 $u = Kx$를 구하고, $x_0 = (1, -1)$일 때 최소 비용을 구하라.
3. 리카티 방정식의 해밀턴 행렬 $H$의 고윳값을 구하고, 1의 해마다 $A - BB^TP$의 고윳값을 구하라.
:::

:::solution
$P = \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix}$이면
$$
\begin{aligned}
PA &= \begin{pmatrix} 2\beta & \alpha + \beta \\ 2\gamma & \beta + \gamma \end{pmatrix}, \\
PBB^TP &= \begin{pmatrix} \beta^2 & \beta\gamma \\ \beta\gamma & \gamma^2 \end{pmatrix}
\end{aligned}
$$
이다.

**1.** $A^TP = (PA)^T$이므로 방정식은 세 식
$$
\begin{aligned}
4\beta - \beta^2 + 5 &= 0, \\
\alpha + \beta + 2\gamma - \beta\gamma &= 0, \\
2\beta + 2\gamma - \gamma^2 + 5 &= 0
\end{aligned}
$$
이다. 첫째 식은 $(\beta - 5)(\beta + 1) = 0$이다. $\beta = 5$이면 셋째 식은 $\gamma^2 - 2\gamma - 15 = 0$이고 $\gamma = 5$ 또는 $\gamma = -3$이다. $\beta = -1$이면 $\gamma^2 - 2\gamma - 3 = 0$이고 $\gamma = 3$ 또는 $\gamma = -1$이다. 둘째 식에서 $\alpha = \beta\gamma - \beta - 2\gamma$이므로 해는 다음 네 개이다.
$$
\begin{aligned}
P_1 &= \begin{pmatrix} 10 & 5 \\ 5 & 5 \end{pmatrix}, \\
P_2 &= \begin{pmatrix} -14 & 5 \\ 5 & -3 \end{pmatrix}, \\
P_3 &= \begin{pmatrix} -8 & -1 \\ -1 & 3 \end{pmatrix}, \\
P_4 &= \begin{pmatrix} 4 & -1 \\ -1 & -1 \end{pmatrix}
\end{aligned}
$$

**2.** $\begin{pmatrix} B & AB \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$의 계수가 $2$이므로 $(A, B)$는 제어가능하고([[kalman-rank-condition|칼만의 계수 조건]]의 (2)), [[stabilizability-and-detectability|안정화가능성과 검출가능성]]의 (3)에 의해 안정화가능하다. $C = \sqrt{5}\,I_2$로 두면 $Q = C^TC$이고, $L = -\tfrac{1}{\sqrt{5}}(A + I_2)$이면 $A + LC = -I_2$이므로 $(A, C)$는 검출가능하다. [[stabilizing-riccati-solution|안정화하는 리카티 해]]의 (2)에 의해 양의 준정부호인 해는 하나뿐이고 그것이 최소 비용의 행렬 $P_*$이다. $P_2$, $P_3$, $P_4$는 대각성분에 음수가 있으므로 양의 준정부호가 아니다. 따라서 $P_* = P_1$이다. 실제로 $\det P_1 = 25$이고 $\operatorname{tr} P_1 = 15$이다.

[[algebraic-riccati-equation|무한 구간의 최적제어와 대수 리카티 방정식]]의 (3)에 의해 최적 되먹임은 $K = -B^TP_1 = \begin{pmatrix} -5 & -5 \end{pmatrix}$, 곧 $u = -5x_1 - 5x_2$이다. $x_0 = (1, -1)$이면 최소 비용은 $\langle P_1x_0, x_0 \rangle = 10 - 5 - 5 + 5 = 5$이다.

**3.** $A - BB^TP = \begin{pmatrix} 0 & 1 \\ 2 - \beta & 1 - \gamma \end{pmatrix}$이고, 특성다항식은
$$
s^2 - (1 - \gamma)s - (2 - \beta)
$$
이다. 네 해에 차례로 넣으면 다음을 얻는다.

- $P_1$: $s^2 + 4s + 3$이고 고윳값은 $-1$, $-3$이다.
- $P_2$: $s^2 - 4s + 3$이고 고윳값은 $1$, $3$이다.
- $P_3$: $s^2 + 2s - 3$이고 고윳값은 $1$, $-3$이다.
- $P_4$: $s^2 - 2s - 3$이고 고윳값은 $-1$, $3$이다.

[[hamiltonian-matrix-of-riccati-equation|리카티 방정식의 해밀턴 행렬]]의 (2)를 $P_1$에 쓰면
$$
\begin{aligned}
p_H(s) &= (s^2 + 4s + 3)(s^2 - 4s + 3) \\
&= (s^2 - 1)(s^2 - 9)
\end{aligned}
$$
이므로 $H$의 고윳값은 $1$, $-1$, $3$, $-3$이다. 네 해는 $1$과 $-1$에서 하나, $3$과 $-3$에서 하나를 고르는 네 가지 방법에 하나씩 대응한다. 안정하게 하는 것은 둘 다 음수를 고른 $P_1$뿐이다.
:::

:::exercise[두 배로 커지는 계의 세 걸음]
$n = m = 1$이고 $A = 2$, $B = 1$, $Q = 0$, $R = 1$인 이산시간의 선형 이차 최적제어 문제를 생각하자. 곧 $x_{k+1} = 2x_k + u_k$이고 비용은 $u_0^2 + \cdots + u_{N-1}^2 + Fx_N^2$이다.

1. $N = 3$, $F = 1$, $x_0 = 11$일 때 최적제어와 최소 비용을 구하고, 비용을 직접 더해 확인하라.
2. $F > 0$일 때 모든 $0 \le j \le N$에서
   $$
   \frac{1}{S_{N-j}} = \frac{1}{3} + \frac{1}{4^j}\Bigl(\frac{1}{F} - \frac{1}{3}\Bigr)
   $$
   임을 보여라. $F$를 고정하고 $N$을 한없이 키울 때 $S_0$의 극한은 무엇인가?
3. $F = 0$이면 $S_0$은 무엇인가? 2의 극한이 $F$가 $0$에 가까울 때에도 $0$에 가까워지지 않는 까닭을 말로 설명하라.
:::

:::solution
[[discrete-time-lqr|이산시간의 선형 이차 최적제어]]의 리카티 점화식에 수를 넣으면 $S_N = F$이고
$$
\begin{aligned}
S_k &= 4S_{k+1} - \frac{4S_{k+1}^2}{1 + S_{k+1}} \\
&= \frac{4S_{k+1}}{1 + S_{k+1}}, \\
K_k &= -\frac{2S_{k+1}}{1 + S_{k+1}}
\end{aligned}
$$
이다.

**1.** $S_3 = 1$, $S_2 = 2$, $S_1 = \tfrac{8}{3}$, $S_0 = \tfrac{32}{11}$이고 $K_2 = -1$, $K_1 = -\tfrac{4}{3}$, $K_0 = -\tfrac{16}{11}$이다. 그 항목의 (3)에 의해 최적제어는 차례로
$$
\begin{aligned}
u_0 &= -16, & x_1 &= 6, \\
u_1 &= -8, & x_2 &= 4, \\
u_2 &= -4, & x_3 &= 4
\end{aligned}
$$
이고 최소 비용은 $\tfrac{32}{11} \cdot 11^2 = 352$이다. 직접 더하면 $256 + 64 + 16 + 16 = 352$로 같다.

**2.** $F > 0$이면 점화식에 의해 모든 $S_k$가 양수이다. $r_j = 1/S_{N-j}$로 두면 $r_0 = 1/F$이고
$$
r_{j+1} = \frac{1 + S_{N-j}}{4S_{N-j}} = \frac{1 + r_j}{4}
$$
이다. $j = 0$에서 주어진 식은 $r_0 = 1/F$이므로 맞다. $j$에서 맞으면 $r_{j+1} - \tfrac{1}{3} = \tfrac{1}{4}(r_j - \tfrac{1}{3})$이므로 $j + 1$에서도 맞다. 귀납법으로 모든 $j$에서 성립한다. $j = N$으로 두면 $1/S_0$은 $N$이 커질 때 $\tfrac{1}{3}$로 가므로 $S_0$의 극한은 $F$와 상관없이 $3$이다.

**3.** $F = 0$이면 점화식에서 모든 $S_k$가 $0$이고 $S_0 = 0$이다. 아무것도 하지 않아도 비용이 없다. $F > 0$이면 아무리 작아도, 제어를 하지 않을 때 마지막 벌점은 $F \cdot 4^Nx_0^2$이고 $N$을 키우면 한없이 커진다. 걸음 수가 많으면 결국 상태가 커지는 것을 막아야 하고, 그 값은 $F$의 크기에 거의 달려 있지 않다. $N$을 먼저 키우고 $F$를 줄이는 것과 $F$를 먼저 $0$으로 두는 것은 다른 문제이다.
:::

:::exercise[두 측정을 차례로 쓰기와 한꺼번에 쓰기]
$P$는 양의 정부호인 $n \times n$ 행렬이고 $m \in \mathbb{R}^n$이다. $i = 1, 2$에서 $C_i$는 $r_i \times n$ 실행렬, $R_i$는 양의 정부호인 $r_i \times r_i$ 행렬, $y_i \in \mathbb{R}^{r_i}$이다.
$$
C = \begin{pmatrix} C_1 \\ C_2 \end{pmatrix}, \quad R = \begin{pmatrix} R_1 & O \\ O & R_2 \end{pmatrix}
$$
이고 $y$는 $y_1$ 뒤에 $y_2$를 이어 붙인 벡터라 하자. [[quadratic-form-updates|두 이차식의 합을 고쳐 쓰는 식]]의 계산을 $(m, P)$와 $(C, R, y)$에 한 번 하여 얻은 것을 $(m^+, P^+)$라 하자. 또 같은 계산을 $(m, P)$와 $(C_1, R_1, y_1)$에 하여 $(m', P')$을 얻고, 이어서 $(m', P')$과 $(C_2, R_2, y_2)$에 하여 $(m'', P'')$을 얻는다고 하자.

1. $m'' = m^+$이고 $P'' = P^+$임을 보여라. 두 측정의 차례를 바꾸어도 마지막 결과가 같음을 설명하라.
2. $n = 2$, $P = I_2$, $m = 0$, $C_1 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $C_2 = \begin{pmatrix} 1 & 1 \end{pmatrix}$, $R_1 = R_2 = 1$, $y_1 = 2$, $y_2 = 5$일 때 $m''$과 $P''$을 구하라.
:::

:::solution
아래에서 (1), (2), (3)은 [[quadratic-form-updates|두 이차식의 합을 고쳐 쓰는 식]]의 번호이고 $q_D(v) = \langle Dv, v \rangle$이다.

**1.** $R$는 대칭이고 $v = (v_1, v_2)$에서의 이차형식이 $q_{R_1}(v_1) + q_{R_2}(v_2)$이므로 양의 정부호이고, $R^{-1}$은 $R_1^{-1}$과 $R_2^{-1}$을 대각선에 놓은 블록 행렬이다. 따라서 한꺼번에 하는 계산을 할 수 있다. (1)에 의해
$$
\begin{aligned}
(P^+)^{-1} &= P^{-1} + C^TR^{-1}C \\
&= P^{-1} + C_1^TR_1^{-1}C_1 \\
&\quad + C_2^TR_2^{-1}C_2
\end{aligned}
$$
이다. $P'$은 (1)에 의해 양의 정부호이므로 둘째 계산도 할 수 있고, (1)을 두 번 쓰면 $(P'')^{-1} = (P')^{-1} + C_2^TR_2^{-1}C_2$도 같은 행렬이다. 그러므로 $P'' = P^+$이다.

$x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
h(x) &= q_{P^{-1}}(x - m) \\
&\quad + q_{R_1^{-1}}(y_1 - C_1x) \\
&\quad + q_{R_2^{-1}}(y_2 - C_2x)
\end{aligned}
$$
라 하자. 뒤의 두 항의 합은 $q_{R^{-1}}(y - Cx)$이므로 (3)에 의해 $h$를 가장 작게 하는 $x$는 $m^+$ 하나뿐이다. 한편 앞의 두 항에 (2)를 쓰면 $x$에 상관없는 수 $c$가 있어
$$
\begin{aligned}
h(x) &= q_{(P')^{-1}}(x - m') + c \\
&\quad + q_{R_2^{-1}}(y_2 - C_2x)
\end{aligned}
$$
이고, 다시 (3)에 의해 $h$를 가장 작게 하는 $x$는 $m''$ 하나뿐이다. 따라서 $m'' = m^+$이다.

두 측정의 차례를 바꾸면 $(P^+)^{-1}$의 식과 $h$의 식에서 더하는 차례만 바뀐다. 마지막 결과는 같은 행렬의 역행렬과 같은 함수의 최소점이므로 그대로이다.

**2.** 첫째 계산에서 $C_1PC_1^T + R_1 = 2$이므로 $P' = \operatorname{diag}(\tfrac{1}{2}, 1)$이고 $m' = (1, 0)$이다. 둘째 계산에서
$$
\begin{aligned}
C_2P'C_2^T + R_2 &= \tfrac{1}{2} + 1 + 1 = \tfrac{5}{2}, \\
P'C_2^T \cdot \tfrac{2}{5} &= \begin{pmatrix} 1/5 \\ 2/5 \end{pmatrix}
\end{aligned}
$$
이고 $y_2 - C_2m' = 4$이다. 따라서
$$
\begin{gathered}
m'' = \bigl(1 + \tfrac{4}{5},\ \tfrac{8}{5}\bigr) = \bigl(\tfrac{9}{5},\ \tfrac{8}{5}\bigr), \\
P'' = \begin{pmatrix} 2/5 & -1/5 \\ -1/5 & 3/5 \end{pmatrix}
\end{gathered}
$$
이다. 확인으로 $(P'')^{-1} = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$이고, 이것은 $I_2 + C_1^TC_1 + C_2^TC_2$와 같다.
:::

:::exercise[끝에만 벌점이 있을 때의 역행렬]
$A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬이고 $R$와 $F$는 양의 정부호인 $m \times m$ 행렬과 $n \times n$ 행렬이다. $G = BR^{-1}B^T$이고 $Q = O$라 하자. $S_F$는 [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (4)의 해이다. $\tau \ge 0$에 대하여
$$
\begin{aligned}
&Y(\tau) \\
&= \exp(-\tau A)F^{-1}\exp(-\tau A^T) \\
&\quad + \int_0^\tau \exp(-sA)G\exp(-sA^T)\,ds
\end{aligned}
$$
라 하자.

1. 모든 $\tau \ge 0$에서 $Y(\tau)$가 양의 정부호이고 $S_F(\tau) = Y(\tau)^{-1}$임을 보여라.
2. $x_1' = x_2$, $x_2' = u$, $R = 1$, $F = fI_2$($f > 0$)이고 $T > 0$이라 하자. $x_0 = (1, 0)$에서 출발할 때 비용 $\int_0^T u^2\,dt + f\lVert x(T) \rVert^2$의 최솟값을 $f$와 $T$로 나타내라.
3. 2의 최솟값은 $f$를 한없이 키울 때 어떤 수로 가는가? 그 수가 $(1, 0)$을 시간 $T$에 원점으로 보내는 제어의 에너지의 최솟값임을 확인하라.
:::

:::hint
1에서는 $Y$가 만족하는 미분방정식을 구하고, 역행렬을 미분하는 식을 써라.
:::

:::solution
**1.** $F^{-1}$은 양의 정부호이고($x \ne 0$이면 $y = F^{-1}x \ne 0$이고 $\langle F^{-1}x, x \rangle = \langle y, Fy \rangle > 0$이다) $\exp(-\tau A^T) = \exp(-\tau A)^T$는 가역이다([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2), (3)). 따라서 $x \ne 0$이면 $w = \exp(-\tau A^T)x \ne 0$이고, 첫째 항의 이차형식은 $\langle F^{-1}w, w \rangle > 0$이다. $G$는 양의 준정부호이므로 둘째 항의 이차형식은 $0$ 이상인 연속함수의 적분이고 $0$ 이상이다. 두 항이 모두 대칭이므로 $Y(\tau)$는 양의 정부호이고 가역이다.

$\Theta(s) = \exp(-sA)G\exp(-sA^T)$라 하면 그 법칙의 (5)와 (6)에 의해 $\Theta' = -A\Theta - \Theta A^T$이다. $Z(\tau) = \int_0^\tau \Theta$로 두면 [[matrix-valued-functions|행렬값 함수]]의 (7)에 의해 $\Theta(\tau) - G = -AZ(\tau) - Z(\tau)A^T$이고 $Z'(\tau) = \Theta(\tau)$이다. 첫째 항의 도함수도 같은 방법으로 구하여 더하면
$$
Y' = -AY - YA^T + G
$$
이다. $S = Y^{-1}$로 두면 행렬값 함수의 (6)의 (ii)에 의해
$$
\begin{aligned}
S' &= -SY'S \\
&= SA + A^TS - SGS
\end{aligned}
$$
이고 $S(0) = (F^{-1})^{-1} = F$이다. $Q = O$이므로 이것은 행렬 리카티 미분방정식의 (4)의 방정식이다. 그 해는 하나뿐이므로 $S = S_F$이다.

**2.** [[finite-horizon-lqr|유한 구간의 선형 이차 최적제어]]의 (1)에 의해 최솟값은 $\langle P(0)x_0, x_0 \rangle$이고 $P(0) = S_F(T) = Y(T)^{-1}$이다. $A^2 = O$이므로 $\exp(-sA) = \begin{pmatrix} 1 & -s \\ 0 & 1 \end{pmatrix}$이고
$$
\begin{aligned}
&\exp(-TA)\exp(-TA^T) \\
&\quad = \begin{pmatrix} 1 + T^2 & -T \\ -T & 1 \end{pmatrix}, \\
&\int_0^T \begin{pmatrix} s^2 & -s \\ -s & 1 \end{pmatrix}ds \\
&\quad = \begin{pmatrix} T^3/3 & -T^2/2 \\ -T^2/2 & T \end{pmatrix}
\end{aligned}
$$
이다. $Y(T)$는 첫째 행렬의 $\tfrac{1}{f}$배와 둘째 행렬의 합이다. $x_0 = e_1$이므로 최솟값은 $Y(T)^{-1}$의 $(1, 1)$ 성분, 곧 $Y(T)$의 $(2, 2)$ 성분을 $\det Y(T)$로 나눈 것이다.
$$
\begin{aligned}
\det Y(T) &= \frac{T^4}{12} \\
&\quad + \frac{1}{f}\Bigl(T + \frac{T^3}{3}\Bigr) + \frac{1}{f^2}
\end{aligned}
$$
이므로 최솟값은
$$
\frac{T + \dfrac{1}{f}}{\dfrac{T^4}{12} + \dfrac{1}{f}\Bigl(T + \dfrac{T^3}{3}\Bigr) + \dfrac{1}{f^2}}
$$
이다.

**3.** $f$가 한없이 커지면 $\tfrac{T}{T^4/12} = \tfrac{12}{T^3}$로 간다. 한편 [[minimum-energy-control|최소 에너지 제어]]의 (3)에 의해, 제어가능한 이 계에서 $(1, 0)$을 시간 $T$에 $0$으로 보내는 에너지의 최솟값은 $d = -\exp(TA)e_1 = (-1, 0)$에 대한 $\langle W_T^{-1}d, d \rangle$이다. $\exp(sA)B = (s, 1)$이므로
$$
W_T = \begin{pmatrix} T^3/3 & T^2/2 \\ T^2/2 & T \end{pmatrix}
$$
이고 $\det W_T = \tfrac{T^4}{12}$이다. 따라서 $\langle W_T^{-1}d, d \rangle = \tfrac{T}{T^4/12} = \tfrac{12}{T^3}$로 같다. 끝의 벌점을 한없이 무겁게 하면 원점에 정확히 닿는 문제의 값에 가까워진다.
:::

:::exercise[가장 적은 에너지로 가라앉히기]
$A$는 $n \times n$, $B$는 $n \times m$ 실행렬이고 $-A$는 후르비츠 행렬이며 $(A, B)$는 제어가능하다고 하자.

1. $AW + WA^T = BB^T$인 $W$가 정확히 하나 있고 양의 정부호임을 보여라.
2. $P = W^{-1}$은 $A^TP + PA - PBB^TP = O$를 만족하고, $A - BB^TP = -WA^TW^{-1}$은 후르비츠 행렬임을 보여라.
3. $x_0 \in \mathbb{R}^n$이고 $u$는 $[0, \infty)$ 위의 제어이며, $u$와 $x(0) = x_0$에 대한 $x' = Ax + Bu$의 궤적 $x(t)$가 $t$가 $\infty$로 갈 때 $0$으로 간다고 하자.
   $$
   \lim_{T \to \infty}\int_0^T \lVert u(t) \rVert^2\,dt \ge \langle Px_0, x_0 \rangle
   $$
   임을 보이고, 등호를 이루는 제어를 구하라.
4. $A = \operatorname{diag}(1, 2)$이고 $B = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$일 때 $P$와 3의 되먹임을 구하고, 닫힌 계의 고윳값을 확인하라.
:::

:::solution
**1.** $\mathcal{K}(-A, B)$의 열은 $\mathcal{K}(A, B)$의 열에 $1$ 또는 $-1$을 곱한 것이므로 두 행렬의 계수는 같다. [[kalman-rank-condition|칼만의 계수 조건]]의 (2)에 의해 $(-A, B)$도 제어가능하다. 주어진 식은 $(-A)W + W(-A)^T = -BB^T$이므로, [[lyapunov-equation-with-output|출력이 있는 랴푸노프 방정식]]의 (5)를 $-A$와 $B$에 쓰면 해는 하나뿐이고 양의 정부호이다.

**2.** $AW + WA^T = BB^T$의 왼쪽과 오른쪽에 $P = W^{-1}$을 곱하면 $PA + A^TP = PBB^TP$이다. 또
$$
\begin{aligned}
&A - BB^TP \\
&\quad = A - (AW + WA^T)W^{-1} \\
&\quad = -WA^TW^{-1}
\end{aligned}
$$
이다. 이 행렬은 $-A^T$와 닮았으므로 특성다항식이 $-A^T$, 곧 $-A$의 것과 같고 후르비츠 행렬이다.

**3.** $w(t) = u(t) + B^TPx(t)$라 하자. 값이 $P$인 상수함수는 2에 의해 $Q = O$, $R = I_m$인 리카티 미분방정식의 대칭인 해이므로, [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (2)에 의해 모든 $T > 0$에서
$$
\begin{aligned}
&\int_0^T \lVert u \rVert^2\,dt + \langle Px(T), x(T) \rangle \\
&\quad = \langle Px_0, x_0 \rangle + \int_0^T \lVert w \rVert^2\,dt
\end{aligned}
$$
이다. $T$가 $\infty$로 가면 $\langle Px(T), x(T) \rangle$는 $0$으로 간다. 두 적분은 $T$에 대하여 단조증가하므로 극한은 실수이거나 $\infty$이고
$$
\begin{aligned}
&\lim_{T \to \infty}\int_0^T \lVert u \rVert^2\,dt \\
&\quad = \langle Px_0, x_0 \rangle + \lim_{T \to \infty}\int_0^T \lVert w \rVert^2\,dt
\end{aligned}
$$
이다. 오른쪽의 극한은 $0$ 이상이므로 부등식이 나온다.

등호가 성립하면 모든 $T$에서 $\int_0^T \lVert w \rVert^2\,dt = 0$이고, [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $[0, T]$에서 유한 개의 시각을 빼고 $u = -B^TPx$이다. 이때 $x$는 $x' = (A - BB^TP)x$의 해 $\exp(t(A - BB^TP))x_0$이다. 거꾸로 이 $x$와 $u = -B^TPx$를 잡으면, 2에 의해 $x(t)$는 $0$으로 가고 $w = 0$이므로 등호가 성립한다. 등호를 이루는 제어는 되먹임 $u = -B^TPx$이다.

**4.** $W$의 $(j, k)$ 성분을 $w_{j,k}$라 하면 방정식은 $(a_j + a_k)w_{j,k} = 1$이고 $a_1 = 1$, $a_2 = 2$이므로
$$
\begin{aligned}
W &= \begin{pmatrix} 1/2 & 1/3 \\ 1/3 & 1/4 \end{pmatrix}, \\
P &= \begin{pmatrix} 18 & -24 \\ -24 & 36 \end{pmatrix}
\end{aligned}
$$
이다($\det W = \tfrac{1}{72}$). $\begin{pmatrix} B & AB \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$의 계수가 $2$이고 $-A$는 후르비츠 행렬이므로 가정이 모두 성립한다. 되먹임은 $u = -B^TPx = 6x_1 - 12x_2$이고
$$
A - BB^TP = \begin{pmatrix} 7 & -12 \\ 6 & -10 \end{pmatrix}
$$
의 특성다항식은 $s^2 + 3s + 2$이다. 고윳값은 $-1$과 $-2$이다. 에너지를 가장 아끼는 방법은 불안정한 고윳값 $1$, $2$를 허수축에 대하여 접어 옮기는 것이다.
:::

:::exercise[처음 추정의 차이는 어떻게 되는가]
[[kalman-filter|칼만 여과기]]의 $A$, $C$, $Q$, $R$, $P_0$과 측정값 $y_0, \dots, y_N$을 그대로 두고 처음 추정만 $m_0$과 $\tilde{m}_0$으로 다르게 한 두 계산을 생각하자. 둘째 계산의 추정을 $\tilde{m}_k$로 쓰고 $d_k = m_k - \tilde{m}_k$라 한다. 두 계산에서 $P_k$, $P_k^+$, $\mathsf{L}_k$는 같다.

1. $0 \le k < N$이면 $d_{k+1} = AP_k^+P_k^{-1}d_k$임을 보여라.
2. $0 \le k < N$이면
   $$
   \begin{aligned}
   &\langle P_{k+1}^{-1}d_{k+1}, d_{k+1} \rangle \\
   &\quad \le \langle P_k^{-1}d_k, d_k \rangle
   \end{aligned}
   $$
   임을 보여라.
3. $n = r = 1$, $A = 2$, $Q = R = P_0 = 1$이라 하자. $C = 0$일 때 $d_k$와 $P_k$를 구하고 2의 부등식을 확인하라. $C = 1$일 때에는 $1 \le k < N$이면 $|d_{k+1}| \le \tfrac{1}{2}|d_k|$임을 보여라.
:::

:::hint
2에서는 $P_k^+$와 $Q$로 만든 한 걸음의 최솟값의 식에 알맞은 벡터를 하나 넣어라.
:::

:::solution
$q_D(v) = \langle Dv, v \rangle$로 쓴다.

**1.** $m_k^+ = m_k + \mathsf{L}_k(y_k - Cm_k)$에서 두 계산의 차를 구하면 측정값이 지워지고 $m_k^+ - \tilde{m}_k^+ = (I_n - \mathsf{L}_kC)d_k$이다. $P_k^+ = (I_n - \mathsf{L}_kC)P_k$이므로 $I_n - \mathsf{L}_kC = P_k^+P_k^{-1}$이다. $m_{k+1} = Am_k^+$이므로 $d_{k+1} = AP_k^+P_k^{-1}d_k$이다.

**2.** $v = P_k^{-1}d_k$, $x = P_k^+v$라 하면 1에 의해 $d_{k+1} = Ax$이다. $P_{k+1} = AP_k^+A^T + Q$이므로, [[quadratic-form-updates|두 이차식의 합을 고쳐 쓰는 식]]의 (4)를 $P_k^+$와 $m = 0$, $z = d_{k+1}$에 쓰면 $q_{P_{k+1}^{-1}}(d_{k+1})$은 $x'$이 $\mathbb{R}^n$을 움직일 때
$$
\begin{aligned}
&q_{(P_k^+)^{-1}}(x') \\
&\quad + q_{Q^{-1}}(d_{k+1} - Ax')
\end{aligned}
$$
의 최솟값이다. $x' = x$를 넣으면 둘째 항이 $0$이므로
$$
\begin{aligned}
q_{P_{k+1}^{-1}}(d_{k+1}) &\le q_{(P_k^+)^{-1}}(P_k^+v) \\
&= \langle P_k^+v, v \rangle
\end{aligned}
$$
이다. 한편 $P_k - P_k^+ = \mathsf{L}_kCP_k = P_kC^TM_k^{-1}CP_k$이고 $M_k^{-1}$은 양의 정부호이므로
$$
\begin{aligned}
&\langle P_kv, v \rangle - \langle P_k^+v, v \rangle \\
&\quad = q_{M_k^{-1}}(CP_kv) \ge 0
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
q_{P_{k+1}^{-1}}(d_{k+1}) &\le \langle P_kv, v \rangle \\
&= \langle d_k, P_k^{-1}d_k \rangle
\end{aligned}
$$
이다.

**3.** *$C = 0$일 때.* $P_k^+ = P_k$이므로 $d_{k+1} = 2d_k$이고 $d_k = 2^kd_0$이다. $P_{k+1} = 4P_k + 1$, $P_0 = 1$이므로 귀납법으로 $P_k = \tfrac{4^{k+1} - 1}{3}$이다. 2의 양은
$$
\frac{d_k^2}{P_k} = \frac{3 \cdot 4^k}{4^{k+1} - 1}\,d_0^2 = \frac{3}{4 - 4^{-k}}\,d_0^2
$$
이고 $k$가 커지면 줄어든다. 차이 $d_k$ 자체는 두 배씩 커지지만, 추정이 불확실한 정도에 견준 차이는 커지지 않는다.

*$C = 1$일 때.* $P_k^+ = \tfrac{P_k}{1 + P_k}$이므로
$$
\begin{aligned}
P_{k+1} &= 1 + \frac{4P_k}{1 + P_k}, \\
d_{k+1} &= \frac{2}{1 + P_k}\,d_k
\end{aligned}
$$
이다. $P_1 = 3$이고, $P_k \ge 3$이면 $\tfrac{4P_k}{1 + P_k} = 4 - \tfrac{4}{1 + P_k} \ge 3$이므로 $P_{k+1} \ge 4 \ge 3$이다. 따라서 $k \ge 1$이면 $P_k \ge 3$이고 $|d_{k+1}| \le \tfrac{2}{4}|d_k|$이다. 상태가 두 배씩 커지는 계인데도 측정이 있으면 처음 추정의 차이는 빠르게 잊힌다.
:::

:::exercise[양의 준정부호인 해가 한없이 많은 예]
$n = m = 2$이고 $A = B = R = I_2$, $Q = O$라 하자.

1. 대수 리카티 방정식의 양의 준정부호인 해는 $O$와 $2I_2$, 그리고 $\lVert v \rVert = 1$인 $v \in \mathbb{R}^2$에 대한 $P_v = \begin{pmatrix} 2v_1^2 & 2v_1v_2 \\ 2v_1v_2 & 2v_2^2 \end{pmatrix}$뿐임을 보여라.
2. 1의 해마다 $A - BR^{-1}B^TP$의 고윳값을 구하라. [[stabilizing-riccati-solution|안정화하는 리카티 해]]의 (2)의 가정 가운데 이 예에서 성립하지 않는 것은 무엇인가?
3. $F$가 양의 준정부호일 때 $S_F$는 [[matrix-riccati-differential-equation|행렬 리카티 미분방정식]]의 (4)의 해이다. $F = O$, $F = I_2$, $F = P_v$일 때 $\tau$가 $\infty$로 갈 때의 $S_F(\tau)$의 극한을 각각 구하라.
:::

:::solution
방정식은 $2P - P^2 = O$, 곧 $P^2 = 2P$이다.

**1.** $P$가 대칭인 해라 하자. [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $P$의 고유벡터로 된 $\mathbb{R}^2$의 정규직교 기저 $v$, $w$가 있다. 고윳값 $\lambda$는 $\lambda^2 = 2\lambda$를 만족하므로 $0$이거나 $2$이다. 둘 다 $0$이면 $P = O$, 둘 다 $2$이면 $P = 2I_2$이다. 하나가 $2$이고 하나가 $0$이면, 고윳값이 $2$인 것을 $v$라 할 때 $Pv = 2v$, $Pw = 0$이다. $P_vx = 2\langle x, v \rangle v$이므로 $P_vv = 2v$, $P_vw = 0$이고 $P = P_v$이다. 거꾸로 $\lVert v \rVert = 1$이면 $P_v$는 대칭이고 $P_v^2x = 4\langle x, v \rangle v = 2P_vx$이며 $\langle P_vx, x \rangle = 2\langle x, v \rangle^2 \ge 0$이다. $O$와 $2I_2$도 양의 준정부호인 해이다. $v$와 $-v$는 같은 행렬을 주지만, $v$의 방향을 바꾸면 한없이 많은 해가 나온다.

**2.** $A - BR^{-1}B^TP = I_2 - P$이다. 고윳값은 $P = O$이면 $1$뿐이고, $P = 2I_2$이면 $-1$뿐이며, $P = P_v$이면 $v$ 방향에서 $-1$, 그와 수직인 방향에서 $1$이다. 후르비츠 행렬이 되는 것은 $P = 2I_2$뿐이다.

$K = -2I_2$이면 $A + BK = -I_2$이므로 $(A, B)$는 안정화가능하다. $Q = O = C^TC$이면 $\lVert Cx \rVert^2 = 0$이므로 $C = O$이고, 어떤 $L$에서도 $A + LC = I_2$는 후르비츠 행렬이 아니다. 성립하지 않는 가정은 $(A, C)$가 검출가능하다는 것이다.

**3.** 방정식은 $S' = 2S - S^2$이다. $F$가 $F^2 = 2F$를 만족하면 값이 $F$인 상수함수가 해이고, 해는 하나뿐이므로 $S_F = F$이다. 따라서 $F = O$이면 극한은 $O$, $F = P_v$이면 극한은 $P_v$이다. $F = I_2$이면
$$
S(\tau) = \frac{2}{1 + \exp(-2\tau)}\,I_2
$$
로 두자. $\phi = \tfrac{2}{1 + \exp(-2\tau)}$이면 $\phi(0) = 1$이고
$$
\begin{aligned}
\phi' &= \frac{4\exp(-2\tau)}{(1 + \exp(-2\tau))^2} \\
&= \phi(2 - \phi)
\end{aligned}
$$
이므로 이 $S$가 $S_{I_2}$이다. 극한은 $2I_2$이다.

끝의 벌점 $F$가 어느 방향을 보는지에 따라 긴 시간의 답이 달라진다. $F = O$에서 얻는 극한이 최소 비용의 $P_*$이고, 이 예에서는 아무것도 하지 않는 것이 가장 싸므로 $P_* = O$이다.
:::
