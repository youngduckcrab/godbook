---
title: 칼만 여과기
title_en: Kalman Filter
aliases: [칼만 필터, 칼만 필터링, Kalman filtering, recursive least squares for state estimation]
kind: theorem
field: control-theory
msc: ["93E11", "93E24", "62M20"]
level: undergrad
summary: 측정값이 하나씩 들어올 때, 처음 추정과 상태의 방정식과 측정에서 벗어난 정도를 더한 이차식을 가장 작게 하는 상태의 열의 마지막 항은, 앞의 측정값을 다시 보지 않고 추정 벡터와 행렬 하나씩만 고쳐 가며 계산할 수 있다.
requires: [quadratic-form-updates, discrete-time-lqr, quadratic-form, positive-definite-matrix, finite-sum-of-reals, transpose, inverse-matrix-properties, mathematical-induction]
proof: full
sources:
  - ref: masnadi-shirazi-kalman-filters
    loc: "§6.1 Dynamic Model of a Random Process (p.23), §6.2 The Estimation Problem (p.24), §6.3 Theorem 6.1과 증명 (pp.24–25), §8 의 Prediction 과 Correction (pp.28–30), Summary (pp.30–31)"
    checked: original
    note: "출처는 상태와 잡음을 확률변수로 두고 Theorem 6.1 을 최소분산 추정(직교사영)으로 증명한다. Theorem 6.1 의 식 (6), (7)은 한 걸음 앞의 예측 x̂k+1|k 와 Pk+1 의 점화식이고, 이 항목의 m_{k+1}, P_{k+1} 을 m_k, P_k 로 적은 식과 같다. 출처의 행렬 Φk, Hk, Qk, Rk 는 시각마다 다를 수 있고 이 항목은 A, C, Q, R 로 고정한다. 이 항목은 확률 없이 이차식의 합을 최소화하는 문제로 진술하고 증명한다. 갱신과 예측을 나누어 적은 꼴은 §8 의 Summary 에 있고, §8 은 같은 식을 정규분포의 조건부 분포로 다시 얻는다. (5)의 첫 식은 (7)이다. (4)처럼 지난 상태를 추정하는 일을 출처는 smoothing problem 이라 부르고 풀지는 않는다(p.24)."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$n$, $r$은 자연수이고 $A$는 $n \times n$ 실행렬, $C$는 $r \times n$ 실행렬, $P_0$과 $Q$는 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 행렬, $R$는 양의 정부호인 $r \times r$ 행렬이다. $N$은 $0$ 이상인 정수이고 $m_0 \in \mathbb{R}^n$, $y_0, \dots, y_N \in \mathbb{R}^r$이다. 대칭행렬 $D$의 [[quadratic-form|이차형식]]은 $q_D(v) = \langle Dv, v \rangle$이다. 번호가 $0$부터인 합 $\sum_{j=0}^{k} t_j$는 [[finite-sum-of-reals|유한 합]] $\sum_{j=1}^{k+1} t_{j-1}$을 뜻하고, $\sum_{j=0}^{-1} t_j$는 $0$이다.

**문제.** $0 \le k \le N$이고 $x_0, \dots, x_k \in \mathbb{R}^n$일 때
$$
\begin{aligned}
&E_k(x_0, \dots, x_k) \\
&\quad = q_{P_0^{-1}}(x_0 - m_0) \\
&\qquad + \sum_{j=0}^{k-1} q_{Q^{-1}}(x_{j+1} - Ax_j) \\
&\qquad + \sum_{j=0}^{k} q_{R^{-1}}(y_j - Cx_j)
\end{aligned}
$$
라 한다. $E_N$을 가장 작게 하는 $(x_0, \dots, x_N)$을 찾는다.

**칼만 여과기.** $k = 0, 1, \dots, N$의 차례로
$$
\begin{aligned}
e_k &= y_k - Cm_k, \\
M_k &= CP_kC^T + R, \\
\mathsf{L}_k &= P_kC^TM_k^{-1}, \\
m_k^+ &= m_k + \mathsf{L}_ke_k, \\
P_k^+ &= P_k - \mathsf{L}_kCP_k
\end{aligned}
$$
를 구하고(**갱신**), $k < N$이면
$$
\begin{aligned}
m_{k+1} &= Am_k^+, \\
P_{k+1} &= AP_k^+A^T + Q
\end{aligned}
$$
를 구한다(**예측**). 이 계산을 **칼만 여과기**(Kalman filter)라 하고 $\mathsf{L}_k$를 **칼만 이득**(Kalman gain)이라 한다. 다음이 성립한다.

1. (계산할 수 있다) 모든 $0 \le k \le N$에서 $P_k$, $M_k$, $P_k^+$는 양의 정부호이다. 따라서 위의 역행렬이 모두 있다. $P_k$, $M_k$, $\mathsf{L}_k$, $P_k^+$는 $m_0$과 측정값 $y_0, \dots, y_N$에 따라 달라지지 않는다.
2. (지난 상태를 없앤 최솟값) $0 \le k \le N$이고 $z \in \mathbb{R}^n$이라 하자. $x_k = z$로 고정하고 $x_0, \dots, x_{k-1}$이 $\mathbb{R}^n$을 움직일 때 $E_k(x_0, \dots, x_{k-1}, z)$의 최솟값은
   $$
   \begin{aligned}
   &q_{(P_k^+)^{-1}}(z - m_k^+) \\
   &\quad + \sum_{j=0}^{k} q_{M_j^{-1}}(e_j)
   \end{aligned}
   $$
   이다. $k = 0$이면 움직이는 것이 없고 이 식은 $E_0(z)$와 같다.
3. (마지막 상태의 추정) $E_N$은 정확히 한 점 $(\hat{x}_0, \dots, \hat{x}_N)$에서 최솟값을 가지고, $\hat{x}_N = m_N^+$이다. 최솟값은 $\sum_{j=0}^{N} q_{M_j^{-1}}(e_j)$이다.
4. (지난 상태의 추정) (3)의 점은 $k = N - 1, \dots, 0$의 차례로
   $$
   \begin{aligned}
   \hat{x}_k = m_k^+ + {}&P_k^+A^TP_{k+1}^{-1} \\
   &\cdot (\hat{x}_{k+1} - m_{k+1})
   \end{aligned}
   $$
   로 정해진다.
5. (최적제어와의 쌍대성) $0 \le k < N$이면
   $$
   \begin{aligned}
   P_{k+1} &= Q + AP_kA^T \\
   &\quad - AP_kC^TM_k^{-1}CP_kA^T
   \end{aligned}
   $$
   이다. [[discrete-time-lqr|이산시간의 선형 이차 최적제어]]에서 $A$, $B$, $F$ 자리에 $A^T$, $C^T$, $P_0$을 넣고 $Q$, $R$, $N$을 그대로 둔 문제의 행렬을 $S_k$, $K_k$라 하면, 모든 $0 \le k \le N$에서 $P_k = S_{N-k}$이고 모든 $0 \le k < N$에서 $A\mathsf{L}_k = -(K_{N-k-1})^T$이다.
:::

:::english
Let $n$, $r$ be natural numbers, $A$ a real $n \times n$ matrix, $C$ a real $r \times n$ matrix, $P_0$ and $Q$ positive definite $n \times n$ matrices, and $R$ a positive definite $r \times r$ matrix. Let $N$ be an integer that is at least $0$, $m_0 \in \mathbb{R}^n$, and $y_0, \dots, y_N \in \mathbb{R}^r$. The quadratic form of a symmetric matrix $D$ is $q_D(v) = \langle Dv, v \rangle$. A sum $\sum_{j=0}^{k} t_j$ whose index starts at $0$ means the finite sum $\sum_{j=1}^{k+1} t_{j-1}$, and $\sum_{j=0}^{-1} t_j$ is $0$.

**The problem.** For $0 \le k \le N$ and $x_0, \dots, x_k \in \mathbb{R}^n$ let
$$
\begin{aligned}
&E_k(x_0, \dots, x_k) \\
&\quad = q_{P_0^{-1}}(x_0 - m_0) \\
&\qquad + \sum_{j=0}^{k-1} q_{Q^{-1}}(x_{j+1} - Ax_j) \\
&\qquad + \sum_{j=0}^{k} q_{R^{-1}}(y_j - Cx_j).
\end{aligned}
$$
We look for $(x_0, \dots, x_N)$ that makes $E_N$ smallest.

**The Kalman filter.** For $k = 0, 1, \dots, N$ in this order compute
$$
\begin{aligned}
e_k &= y_k - Cm_k, \\
M_k &= CP_kC^T + R, \\
\mathsf{L}_k &= P_kC^TM_k^{-1}, \\
m_k^+ &= m_k + \mathsf{L}_ke_k, \\
P_k^+ &= P_k - \mathsf{L}_kCP_k
\end{aligned}
$$
(the **update**), and, if $k < N$,
$$
\begin{aligned}
m_{k+1} &= Am_k^+, \\
P_{k+1} &= AP_k^+A^T + Q
\end{aligned}
$$
(the **prediction**). This computation is called the **Kalman filter**, and $\mathsf{L}_k$ is called the **Kalman gain**. The following hold.

1. (The computation is possible) For all $0 \le k \le N$, $P_k$, $M_k$ and $P_k^+$ are positive definite. Hence all the inverses above exist. $P_k$, $M_k$, $\mathsf{L}_k$ and $P_k^+$ do not depend on $m_0$ or on the measurements $y_0, \dots, y_N$.
2. (The minimum with the past states eliminated) Let $0 \le k \le N$ and $z \in \mathbb{R}^n$. When $x_k = z$ is fixed and $x_0, \dots, x_{k-1}$ range over $\mathbb{R}^n$, the minimum of $E_k(x_0, \dots, x_{k-1}, z)$ is
   $$
   \begin{aligned}
   &q_{(P_k^+)^{-1}}(z - m_k^+) \\
   &\quad + \sum_{j=0}^{k} q_{M_j^{-1}}(e_j).
   \end{aligned}
   $$
   If $k = 0$, nothing varies and this expression equals $E_0(z)$.
3. (Estimate of the last state) $E_N$ attains its minimum at exactly one point $(\hat{x}_0, \dots, \hat{x}_N)$, and $\hat{x}_N = m_N^+$. The minimum is $\sum_{j=0}^{N} q_{M_j^{-1}}(e_j)$.
4. (Estimates of the past states) The point in (3) is determined, for $k = N - 1, \dots, 0$ in this order, by
   $$
   \begin{aligned}
   \hat{x}_k = m_k^+ + {}&P_k^+A^TP_{k+1}^{-1} \\
   &\cdot (\hat{x}_{k+1} - m_{k+1}).
   \end{aligned}
   $$
5. (Duality with optimal control) If $0 \le k < N$, then
   $$
   \begin{aligned}
   P_{k+1} &= Q + AP_kA^T \\
   &\quad - AP_kC^TM_k^{-1}CP_kA^T.
   \end{aligned}
   $$
   Let $S_k$, $K_k$ be the matrices of the discrete-time linear quadratic optimal control problem in which $A$, $B$, $F$ are replaced by $A^T$, $C^T$, $P_0$ and $Q$, $R$, $N$ are kept. Then $P_k = S_{N-k}$ for all $0 \le k \le N$, and $A\mathsf{L}_k = -(K_{N-k-1})^T$ for all $0 \le k < N$.
:::

## 직관

움직이는 물체의 상태 $x_k$를 직접 볼 수 없고, 어긋남이 섞인 측정값 $y_k \approx Cx_k$만 하나씩 들어온다고 합시다. 상태는 $x_{k+1} \approx Ax_k$로 바뀐다고 알고 있지만 이것도 정확하지는 않습니다. $E_N$은 처음 추정, 상태의 방정식, 측정이라는 세 가지 앎에서 벗어난 정도를 모두 더한 벌점입니다. 벌점이 가장 작은 상태의 열이 이 자료와 가장 잘 맞는 이야기입니다.

곧이곧대로 풀면 측정이 하나 늘 때마다 미지수가 $n$개씩 늘어나는 최소제곱 문제를 처음부터 다시 풀어야 합니다. 그런데 앞으로 들어올 벌점은 지금의 상태 $x_k$를 통해서만 과거와 이어져 있습니다. 그래서 과거의 상태는 미리 가장 좋게 골라 없앨 수 있고, 남는 것은 $x_k$의 이차식 하나입니다. 이차식은 중심 $m_k^+$와 행렬 $P_k^+$로 정해지므로, 지금의 상태를 추정하는 데에는 지난 측정값을 모두 버리고 이 둘만 기억하면 됩니다.

한 걸음은 두 부분으로 되어 있습니다. 예측에서는 추정과 $P$를 $A$로 옮기고, 상태의 방정식을 완전히 믿지 못하는 만큼 $P$에 $Q$를 더합니다. 갱신에서는 측정이 예측과 어긋난 양 $e_k$에 칼만 이득을 곱해 추정을 고치고, 측정으로 알게 된 만큼 $P$에서 뺍니다. $P_k$가 크고 $R$가 작으면 측정을 많이 따르고, 반대이면 예측을 많이 따릅니다.

확률의 말로는 처음 오차와 두 종류의 잡음을 평균이 $0$이고 공분산이 $P_0$, $Q$, $R$인 서로 상관없는 확률변수로 봅니다. 그때 $m_k^+$는 $y_0, \dots, y_k$로 만든 추정이고 $P_k^+$는 그 오차의 공분산입니다. 이 항목의 진술과 증명은 이 해석을 쓰지 않습니다.

(5)는 추정과 제어가 같은 계산이라는 뜻입니다. 최적제어의 점화식은 마지막 시각에서 거꾸로 가고, 여과기의 점화식은 처음 시각에서 앞으로 갑니다. 행렬을 전치하고 시간을 뒤집으면 둘이 겹칩니다.

## 증명

:::idea
$E_k$를 $x_k$만의 이차식, 양의 정부호인 이차식들, 상수의 합으로 고쳐 씁니다. $k$에서 $k + 1$로 갈 때 새로 생기는 두 벌점을 [[quadratic-form-updates|두 이차식의 합을 고쳐 쓰는 식]]으로 하나씩 합칩니다. 한 번은 $x_k$에 관해, 한 번은 $x_{k+1}$에 관해 씁니다.
:::

:::hint
$q_{(P_k^+)^{-1}}(x_k - m_k^+) + q_{Q^{-1}}(x_{k+1} - Ax_k)$에서 $x_{k+1}$을 측정값처럼 여기면 앞 항목의 등식을 쓸 수 있습니다. 남는 상수항은 $x_{k+1}$의 어떤 이차식일까요?
:::

:::hint
얻은 식은 $x_k$를 $x_{k+1}$의 함수 $\varphi_k(x_{k+1})$와 비교하는 항들을 가집니다. $x_k$가 정해져 있을 때 이 항들을 모두 $0$으로 만드는 $x_{k-1}, \dots, x_0$을 뒤에서부터 고를 수 있습니다.
:::

:::proof
[[quadratic-form-updates|두 이차식의 합을 고쳐 쓰는 식]]을 이 증명에서 보조정리라 부른다.

**1단계: (1).** $P_0$은 양의 정부호이다. $P_k$가 양의 정부호이면 보조정리의 (1)을 $P = P_k$로 쓸 때 $M = M_k$, $\mathsf{L} = \mathsf{L}_k$, $P^+ = P_k^+$이므로 $M_k$와 $P_k^+$는 양의 정부호이다. $k < N$이면 보조정리의 (4)를 $P = P_k^+$로 쓰면 $P_{k+1} = AP_k^+A^T + Q$도 양의 정부호이다. [[mathematical-induction|귀납법]]으로 앞의 주장을 얻는다. $P_{k+1}$을 정하는 식에는 $P_k$와 $A$, $C$, $Q$, $R$만 나오므로 뒤의 주장도 성립한다.

**2단계: 비용의 등식.** $0 \le k < N$일 때
$$
G_k = (P_k^+)^{-1} + A^TQ^{-1}A
$$
라 하고, $w \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\varphi_k(w) = m_k^+ + {}&P_k^+A^TP_{k+1}^{-1} \\
&\cdot (w - m_{k+1})
\end{aligned}
$$
라 하자. $G_k$는 보조정리의 (1)을 $P = P_k^+$, $C = A$, $R = Q$로 쓸 때의 $(P^+)^{-1}$이다. 양의 정부호인 행렬의 역행렬은 같은 (1)에 의해 양의 정부호이므로 $G_k$는 양의 정부호이다. 모든 $0 \le k \le N$과 모든 $x_0, \dots, x_k$에서
$$
\begin{aligned}
&E_k(x_0, \dots, x_k) \\
&\quad = q_{(P_k^+)^{-1}}(x_k - m_k^+) \\
&\qquad + \sum_{j=0}^{k-1} q_{G_j}(x_j - \varphi_j(x_{j+1})) \\
&\qquad + \sum_{j=0}^{k} q_{M_j^{-1}}(e_j)
\end{aligned} \quad (*)
$$
임을 $k$에 관한 귀납법으로 보이자.

$k = 0$이면 $E_0(x_0) = q_{P_0^{-1}}(x_0 - m_0) + q_{R^{-1}}(y_0 - Cx_0)$이고, 보조정리의 (2)를 $P = P_0$, $m = m_0$, $y = y_0$으로 쓴 것이 $(*)$이다.

$k < N$이고 $k$에서 $(*)$가 성립한다고 하자. 정의에 의해
$$
\begin{aligned}
&E_{k+1}(x_0, \dots, x_{k+1}) \\
&\quad = E_k(x_0, \dots, x_k) \\
&\qquad + q_{Q^{-1}}(x_{k+1} - Ax_k) \\
&\qquad + q_{R^{-1}}(y_{k+1} - Cx_{k+1})
\end{aligned}
$$
이다. 보조정리의 (2)에서 $x = x_k$, $m = m_k^+$, $P = P_k^+$로 두고 $C$, $R$, $y$ 자리에 $A$, $Q$, $x_{k+1}$을 넣자. 그러면 보조정리의 $M$은 $AP_k^+A^T + Q = P_{k+1}$이고, $Am = Am_k^+ = m_{k+1}$이며, 보조정리의 $m^+$는 $\varphi_k(x_{k+1})$이다. 따라서
$$
\begin{aligned}
&q_{(P_k^+)^{-1}}(x_k - m_k^+) \\
&\quad + q_{Q^{-1}}(x_{k+1} - Ax_k) \\
&= q_{G_k}(x_k - \varphi_k(x_{k+1})) \\
&\quad + q_{P_{k+1}^{-1}}(x_{k+1} - m_{k+1})
\end{aligned}
$$
이다. 다시 보조정리의 (2)를 $x = x_{k+1}$, $m = m_{k+1}$, $P = P_{k+1}$, $y = y_{k+1}$로 쓰면
$$
\begin{aligned}
&q_{P_{k+1}^{-1}}(x_{k+1} - m_{k+1}) \\
&\quad + q_{R^{-1}}(y_{k+1} - Cx_{k+1}) \\
&= q_{(P_{k+1}^+)^{-1}}(x_{k+1} - m_{k+1}^+) \\
&\quad + q_{M_{k+1}^{-1}}(e_{k+1})
\end{aligned}
$$
이다. $k$에서의 $(*)$에 이 두 등식을 차례로 쓰면 $k + 1$에서의 $(*)$를 얻는다.

**3단계: (2).** $x_k = z$를 고정하자. $(*)$의 가운데 합의 각 항은 $0$ 이상이므로 $E_k$의 값은 (2)의 식의 값 이상이다. $x_{k-1} = \varphi_{k-1}(z)$, $x_{k-2} = \varphi_{k-2}(x_{k-1})$과 같이 $x_0$까지 차례로 정하면 가운데 합의 모든 항이 $0$이므로 그 값을 이룬다. $k = 0$이면 $(*)$가 바로 (2)이다.

**4단계: (3)과 (4).** $k = N$에서 $(*)$를 보자. $(P_N^+)^{-1}$과 $G_0, \dots, G_{N-1}$은 양의 정부호이므로 $E_N \ge \sum_{j=0}^{N} q_{M_j^{-1}}(e_j)$이고, 등호는 정확히 $x_N = m_N^+$이고 모든 $0 \le j < N$에서 $x_j = \varphi_j(x_{j+1})$일 때 성립한다. 이 조건은 $x_N, x_{N-1}, \dots, x_0$을 차례로 하나씩 정하므로 최솟값을 이루는 점은 정확히 하나이다. $x_j = \varphi_j(x_{j+1})$이 (4)의 식이다.

**5단계: (5).** $P_k^+ = P_k - P_kC^TM_k^{-1}CP_k$를 $P_{k+1} = AP_k^+A^T + Q$에 넣으면 (5)의 첫 식이다. 진술에서 말한 최적제어 문제의 점화식은 $S_N = P_0$과
$$
\begin{aligned}
S_i &= Q + AS_{i+1}A^T \\
&\quad - AS_{i+1}C^T\Lambda_i^{-1}CS_{i+1}A^T, \\
\Lambda_i &= R + CS_{i+1}C^T
\end{aligned}
$$
이다. $P_0 = S_N$이고, $P_k = S_{N-k}$이면 $i = N - k - 1$일 때 $\Lambda_i = M_k$이므로 두 점화식에서 $P_{k+1} = S_i = S_{N-(k+1)}$이다. 귀납법으로 모든 $0 \le k \le N$에서 $P_k = S_{N-k}$이다. 또 같은 $i$에서 $K_i = -\Lambda_i^{-1}CS_{i+1}A^T = -M_k^{-1}CP_kA^T$이다. $M_k$와 $P_k$가 대칭이고 [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $M_k^{-1}$도 대칭이므로, [[transpose|전치행렬]]의 (4)에 의해 $(K_i)^T = -AP_kC^TM_k^{-1} = -A\mathsf{L}_k$이다.
:::

## 예시와 반례

:::example[수 하나를 두 번 재기]
$n = r = 1$이고 $A = C = Q = R = P_0 = 1$, $m_0 = 0$, $N = 1$, $y_0 = 1$, $y_1 = 2$라 합시다.

- $k = 0$: $e_0 = 1$, $M_0 = 2$, $\mathsf{L}_0 = \frac{1}{2}$, $m_0^+ = \frac{1}{2}$, $P_0^+ = \frac{1}{2}$입니다.
- 예측: $m_1 = \frac{1}{2}$, $P_1 = \frac{3}{2}$입니다.
- $k = 1$: $e_1 = \frac{3}{2}$, $M_1 = \frac{5}{2}$, $\mathsf{L}_1 = \frac{3}{5}$, $m_1^+ = \frac{1}{2} + \frac{9}{10} = \frac{7}{5}$입니다.

따라서 $\hat{x}_1 = \frac{7}{5}$이고, (4)에 의해 $\hat{x}_0 = \frac{1}{2} + \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{9}{10} = \frac{4}{5}$입니다. 최솟값은 (3)에 의해 $\frac{1}{2} + \frac{9}{4} \cdot \frac{2}{5} = \frac{7}{5}$입니다. 바로 계산하면
$$
\begin{aligned}
&\hat{x}_0^2 + (\hat{x}_1 - \hat{x}_0)^2 \\
&\quad + (1 - \hat{x}_0)^2 + (2 - \hat{x}_1)^2 \\
&= \frac{16 + 9 + 1 + 9}{25} = \frac{7}{5}
\end{aligned}
$$
로 같습니다.
:::

:::example[추정의 정밀도가 자리를 잡는 모습]
앞의 예에서 $N$을 키우면 $P_{k+1} = 1 + \frac{P_k}{1 + P_k}$이므로
$$
\begin{gathered}
P_0 = 1, \quad P_1 = \frac{3}{2}, \quad P_2 = \frac{8}{5}, \\
P_3 = \frac{21}{13}, \quad P_4 = \frac{55}{34}
\end{gathered}
$$
입니다. 측정값이 무엇이든 이 수들은 같습니다. 같은 점화식이 최적제어의 $A = B = Q = R = 1$인 예에도 나옵니다. 그 예는 $0$에서 시작하여 $0, 1, \frac{3}{2}, \frac{8}{5}$로 갔습니다. (5)가 말하는 대응을 눈으로 볼 수 있습니다.
:::

:::example[위치만 재고 속도를 알아내기]
상태의 두 성분을 위치와 속도로 읽고
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad C = \begin{pmatrix} 1 & 0 \end{pmatrix}, \\
P_0 = Q = I_2, \quad R = 1, \\
m_0 = (0, 0)
\end{gathered}
$$
이라 합시다. $k = 0$에서 $M_0 = 2$이고 $\mathsf{L}_0$의 성분은 $\frac{1}{2}$, $0$입니다. 위치를 한 번 재어서는 속도에 관해 아무것도 알 수 없습니다. $P_0^+ = \operatorname{diag}(\frac{1}{2}, 1)$이고
$$
P_1 = AP_0^+A^T + I_2 = \begin{pmatrix} \frac{5}{2} & 1 \\ 1 & 2 \end{pmatrix}
$$
입니다. 예측에서 $A$가 속도의 오차를 위치에 섞으므로 대각선 밖의 성분이 생깁니다. $M_1 = \frac{7}{2}$이고 $\mathsf{L}_1$의 성분은 $\frac{5}{7}$, $\frac{2}{7}$이어서, 이제 위치의 측정이 속도의 추정도 고칩니다. $y_0 = 0$, $y_1 = 7$이면 $m_1^+ = (5, 2)$입니다.
:::

:::counterexample[여과한 추정을 이어 붙인 열]
$(m_0^+, \dots, m_N^+)$는 일반적으로 $E_N$을 가장 작게 하는 점이 아닙니다. 첫 예에서 $m_0^+ = \frac{1}{2}$이지만 $\hat{x}_0 = \frac{4}{5}$입니다. $E_1(\frac{1}{2}, \frac{7}{5}) = \frac{1}{4} + \frac{81}{100} + \frac{1}{4} + \frac{9}{25} = \frac{167}{100}$이고 이것은 최솟값 $\frac{7}{5}$보다 큽니다. $m_0^+$는 $y_0$만 보고 정한 추정이고, $\hat{x}_0$은 나중에 들어온 $y_1$까지 보고 정한 추정입니다. (3)이 $m_N^+$에 대해 말하는 것은 마지막 성분뿐입니다.
:::

## 확인 질문

:::check[A 가 영행렬이면 여과기는 어떻게 되는가?]
$k \ge 1$이면 $m_k = 0$, $P_k = Q$입니다. 앞의 추정이 다음 시각으로 전해지지 않으므로, $m_k^+$는 $y_k$ 하나만으로 정해집니다. 증명은 $A$가 가역이라는 것을 쓰지 않으므로 이 경우에도 그대로 성립합니다.
:::

:::check[측정값을 받기 전에 칼만 이득을 미리 계산해 둘 수 있는가?]
있습니다. (1)에 의해 $\mathsf{L}_k$는 $A$, $C$, $Q$, $R$, $P_0$만으로 정해집니다. 측정이 들어올 때에는 $m_k^+ = m_k + \mathsf{L}_k(y_k - Cm_k)$와 $m_{k+1} = Am_k^+$만 계산하면 됩니다. 최적제어에서 되먹임 이득 $K_k$를 미리 구해 두는 것과 같습니다.
:::
