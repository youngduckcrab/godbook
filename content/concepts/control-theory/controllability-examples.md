---
title: 제어가능성의 예
title_en: Examples of Controllability
aliases: [이중 적분기, 대각계의 제어가능성, 두 용수철, 수레와 막대, 도립진자, double integrator, controllability of diagonal systems, coupled oscillators, cart-pendulum, inverted pendulum]
kind: proposition
field: control-theory
msc: ["93B05", "93C05"]
level: undergrad
summary: 네 가지 계의 제어가능성을 끝까지 계산한다. 가속도를 정하는 수레를 한 칸 옮기는 데 드는 최소 에너지는 시간의 세제곱에 반비례한다. 입력이 하나인 대각계는 고윳값이 서로 다르고 모든 상태에 입력이 닿을 때, 한 힘으로 미는 두 용수철은 고유진동수가 다를 때 제어가능하고, 수레에 세운 막대도 제어가능하다.
requires: [linear-control-system, reachable-set-and-controllability, controllability-gramian, minimum-energy-control, kalman-rank-condition, matrix-exponential, invertibility-of-vandermonde-matrix, hautus-test]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Exercise 2.1 (p.11), Example 2.1 (p.8)"
    checked: original
    note: "Exercise 2.1 은 이 항목의 (2)와 같은 판정이고 풀이는 없다. 이 항목은 방데르몽드 행렬로 증명한다. Example 2.1 은 거꾸로 선 진자를 선형화한 계의 제어가능성을 계수 조건으로 보이는데, 그 방정식은 (4)의 둘째 식에서 g = 1 이고 입력의 부호를 바꾼 것이다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1절, Example 1, 2 (p.9–10), 1.2.1절, Example 6 (p.22–23)"
    checked: original
    note: "출처는 전기 회로와 용수철로 이은 물체들에서 계수 조건을 계산한다. 출처의 두 물체는 서로 용수철로 이어져 있고, (3)의 두 물체는 이어져 있지 않고 같은 입력을 받는다. Example 6은 수레에 세운 막대의 비선형 방정식과 그 선형화를 다루는 것으로, (4)와 같은 장치이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "5.4절, Theorem 5.5 (p.98–99), Exercise 7.5.12 (p.139–140)"
    checked: original
    note: "Theorem 5.5 는 고윳값이 서로 다른 계를 대각꼴로 바꾸어 입력 행렬에 0인 행이 없는지로 제어가능성을 판정하는 것으로, (2)에서 고윳값이 서로 다른 경우를 포함한다. Exercise 7.5.12 의 수레에 세운 막대는 (4)와 달리 막대의 각이 수레의 방정식에도 들어가며, 막대를 세우는 되먹임을 구하는 문제이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[linear-control-system|선형 제어계]], [[reachable-set-and-controllability|제어가능성]]과 상태를 보내는 제어, [[controllability-gramian|제어가능성 그람 행렬]] $W_T$, 제어의 [[minimum-energy-control|에너지]], [[kalman-rank-condition|제어가능성 행렬]] $\mathcal{K}(A, B)$를 쓴다. 아래의 계는 모두 입력이 하나이고($m = 1$), $T$는 양수이다.

1. (이중 적분기) $x_1' = x_2$, $x_2' = u$는 제어가능하고
   $$
   W_T = \begin{pmatrix} T^3/3 & T^2/2 \\ T^2/2 & T \end{pmatrix}
   $$
   이다. $(0, 0)$을 시간 $T$에 $(1, 0)$으로 보내는 제어의 에너지의 최솟값은 $12/T^3$이고, 유한 개의 점을 빼고 $u(s) = (6T - 12s)/T^3$일 때에만 이 값을 갖는다.
2. (대각계) $\lambda_1, \dots, \lambda_n$과 $b_1, \dots, b_n$이 실수이고 $x_i' = \lambda_ix_i + b_iu$ ($1 \le i \le n$)라 하자. 이 계가 제어가능한 것은 정확히 $\lambda_1, \dots, \lambda_n$이 서로 다르고 모든 $b_i$가 $0$이 아닐 때이다.
3. (한 힘으로 미는 두 용수철) $\kappa_1$, $\kappa_2$, $\beta_1$, $\beta_2$가 실수이고
   $$
   \begin{aligned}
   y_1'' &= -\kappa_1y_1 + \beta_1u, \\
   y_2'' &= -\kappa_2y_2 + \beta_2u
   \end{aligned}
   $$
   라 하자. 상태를 $x = (y_1, y_1', y_2, y_2')$으로 둔 계가 제어가능한 것은 정확히 $\kappa_1 \ne \kappa_2$이고 $\beta_1\beta_2 \ne 0$일 때이다. 특히 $\kappa_1 = \kappa_2 = 0$이면, 곧 두 수레를 한 입력으로 밀면 제어가능하지 않다.
4. (수레에 세운 막대) $g \ne 0$이 실수이고
   $$
   \begin{aligned}
   y'' &= u, \\
   \theta'' &= g\theta - u
   \end{aligned}
   $$
   라 하자. 상태를 $x = (y, y', \theta, \theta')$으로 둔 계는 제어가능하다. $g = 0$이면 제어가능하지 않다.
:::

:::english
All systems below have one input, and $T > 0$.

1. (Double integrator) The system $x_1' = x_2$, $x_2' = u$ is controllable with $W_T = \begin{pmatrix} T^3/3 & T^2/2 \\ T^2/2 & T \end{pmatrix}$. The least energy of a control steering $(0, 0)$ to $(1, 0)$ in time $T$ is $12/T^3$, attained only by $u(s) = (6T - 12s)/T^3$ up to finitely many points.
2. (Diagonal systems) The system $x_i' = \lambda_ix_i + b_iu$, $1 \le i \le n$, with real coefficients is controllable if and only if $\lambda_1, \dots, \lambda_n$ are distinct and every $b_i$ is nonzero.
3. (Two springs, one force) The system $y_1'' = -\kappa_1y_1 + \beta_1u$, $y_2'' = -\kappa_2y_2 + \beta_2u$ with real coefficients and state $(y_1, y_1', y_2, y_2')$ is controllable if and only if $\kappa_1 \ne \kappa_2$ and $\beta_1\beta_2 \ne 0$. In particular, two carts pushed by one input ($\kappa_1 = \kappa_2 = 0$) are not controllable.
4. (Rod on a cart) For real $g \ne 0$ the system $y'' = u$, $\theta'' = g\theta - u$ with state $(y, y', \theta, \theta')$ is controllable. For $g = 0$ it is not.
:::

## 직관

(3)은 놀이터의 그네 두 개를 떠올리면 됩니다. 줄의 길이가 같은 그네 둘을 나란히 매고 한 사람이 똑같이 민다면, 처음에 함께 멈춰 있던 두 그네는 언제까지나 똑같이 흔들립니다. 둘 가운데 하나만 멈추게 할 방법이 없습니다. 줄의 길이가 다르면 흔들리는 박자가 다르므로, 때를 골라 밀어서 하나는 키우고 하나는 줄일 수 있습니다. (2)의 고윳값이 서로 달라야 한다는 조건도 같은 까닭입니다.

(4)에서 $y$는 수레의 자리, $\theta$는 막대가 기운 각에 맞추어 고른 변수입니다. 막대는 가만히 두면 넘어지고($g > 0$), 수레를 움직여야만 건드릴 수 있습니다. 그런데도 입력 하나로 수레의 자리와 막대의 기울기를 함께 원하는 대로 할 수 있습니다. 손바닥에 막대를 세운 채 걸어가 멈출 수 있는 것이 이 때문입니다.

(1)의 $12/T^3$은 서두르는 값입니다. 시간을 반으로 줄이면 드는 에너지는 여덟 배가 됩니다.

## 증명

:::idea
(1)은 그람 행렬의 역행렬을 계산한다. (2)와 (4)는 제어가능성 행렬을 바로 계산하고, (3)은 하우터스 판정의 고유벡터를 찾는다.
:::

:::hint
(2)의 제어가능성 행렬은 방데르몽드 행렬의 전치의 행마다 어떤 수를 곱한 것인가?
:::

:::proof
**(1)** $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이고 $A^2 = O$이므로 [[matrix-exponential|행렬 지수]]의 (8)에 의해 $\exp(sA) = I_2 + sA$이고 $\exp(sA)B = \begin{pmatrix} s \\ 1 \end{pmatrix}$이다. 따라서 $W_T$는 성분이 $s^2$, $s$, $s$, $1$인 행렬의 적분이고 진술의 꼴이다. $\det W_T = T^4/12 > 0$이므로 그람 행렬의 (3)에 의해 제어가능하다. $d = (1, 0)$에 대하여
$$
\zeta = W_T^{-1}d = \Bigl(\frac{12}{T^3}, -\frac{6}{T^2}\Bigr)
$$
이므로 [[minimum-energy-control|최소 에너지 제어]]의 (3)에 의해 최솟값은 $\langle \zeta, d \rangle = 12/T^3$이다. 그 제어는
$$
\begin{aligned}
&B^T\exp((T - s)A^T)\zeta \\
&= (T - s)\zeta_1 + \zeta_2 \\
&= \frac{6T - 12s}{T^3}
\end{aligned}
$$
이고, 같은 항목의 (2)에 의해 유한 개의 점을 빼면 하나뿐이다.

**(2)** $A = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이므로 $\mathcal{K}(A, B)$의 $(i, k)$ 성분은 $b_i\lambda_i^{k-1}$이다. 이것의 전치는 $\lambda_1, \dots, \lambda_n$의 방데르몽드 행렬의 $i$번째 열에 $b_i$를 곱한 것이다. $\lambda_i$가 서로 다르고 $b_i$가 모두 $0$이 아니면 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (4)에 의해 전치가 가역이므로 $\mathcal{K}(A, B)$도 가역이고, 칼만의 계수 조건의 (2)에 의해 제어가능하다. 거꾸로 $b_i = 0$인 $i$가 있으면 $\mathcal{K}(A, B)$의 $i$번째 행이 $0$이다. $i \ne j$이고 $\lambda_i = \lambda_j$이면 $\mathcal{K}(A, B)$의 $i$번째 행의 $b_j$배와 $j$번째 행의 $b_i$배가 같다. $b_i$, $b_j$가 모두 $0$이면 앞의 경우이고, 아니면 이것은 두 행의 자명하지 않은 일차관계이다. 어느 경우에도 계수가 $n$보다 작으므로 제어가능하지 않다.

**(3)** 상태의 방정식은 $x_1' = x_2$, $x_2' = -\kappa_1x_1 + \beta_1u$, $x_3' = x_4$, $x_4' = -\kappa_2x_3 + \beta_2u$이다. $\eta \in \mathbb{C}^4$, $\lambda \in \mathbb{C}$에 대하여 $\iota(A^T)\eta = \lambda\eta$, $\iota(B^T)\eta = 0$은 다음과 같다.
$$
\begin{gathered}
\eta_1 = \lambda\eta_2, \quad -\kappa_1\eta_2 = \lambda\eta_1, \\
\eta_3 = \lambda\eta_4, \quad -\kappa_2\eta_4 = \lambda\eta_3, \\
\beta_1\eta_2 + \beta_2\eta_4 = 0
\end{gathered}
$$
곧 $\eta_1 = \lambda\eta_2$, $\eta_3 = \lambda\eta_4$, $(\lambda^2 + \kappa_1)\eta_2 = 0$, $(\lambda^2 + \kappa_2)\eta_4 = 0$, $\beta_1\eta_2 + \beta_2\eta_4 = 0$이다. $\eta \ne 0$인 것은 $(\eta_2, \eta_4) \ne (0, 0)$인 것과 같다. [[hautus-test|하우터스 판정]]의 (1)에 의해 이런 $\eta \ne 0$과 $\lambda$가 있는지를 보면 된다.

$\kappa_1 \ne \kappa_2$이고 $\beta_1\beta_2 \ne 0$이라 하자. $\lambda^2 + \kappa_1$과 $\lambda^2 + \kappa_2$ 가운데 적어도 하나는 $0$이 아니므로 $\eta_2 = 0$이거나 $\eta_4 = 0$이다. 그러면 마지막 식에서 나머지도 $0$이고 $\eta = 0$이다. 따라서 제어가능하다. 거꾸로 $\beta_1 = 0$이면 $\lambda^2 = -\kappa_1$인 복소수 $\lambda$를 잡고 $\eta_2 = 1$, $\eta_4 = 0$으로, $\beta_2 = 0$이면 $\lambda^2 = -\kappa_2$인 $\lambda$와 $\eta_2 = 0$, $\eta_4 = 1$로 둔다. $\beta_1\beta_2 \ne 0$이고 $\kappa_1 = \kappa_2$이면 $\lambda^2 = -\kappa_1$인 $\lambda$와 $\eta_2 = \beta_2$, $\eta_4 = -\beta_1$로 둔다. 어느 경우에도 $\eta \ne 0$이므로 제어가능하지 않다.

**(4)** $x_1' = x_2$, $x_2' = u$, $x_3' = x_4$, $x_4' = gx_3 - u$이므로 $B = (0, 1, 0, -1)$이고(열로 읽는다) 차례로 $A$를 곱하면
$$
\begin{aligned}
AB &= (1, 0, -1, 0), \\
A^2B &= (0, 0, 0, -g), \\
A^3B &= (0, 0, -g, 0)
\end{aligned}
$$
이다. $g \ne 0$이면 $A^3B$와 $A^2B$의 배수로 $e_3$, $e_4$를 얻고, 그것으로 $AB$와 $B$에서 $e_1$, $e_2$를 얻으므로 네 열은 $\mathbb{R}^4$를 생성한다. 칼만의 계수 조건의 (2)에 의해 제어가능하다. $g = 0$이면 뒤의 두 열이 $0$이므로 계수는 $2$이다.
:::

## 예시와 반례

:::example[두 수레가 닿을 수 있는 곳]
$\kappa_1 = \kappa_2 = 0$, $\beta_1 = \beta_2 = 1$이면 $B = (0, 1, 0, 1)$, $AB = (1, 0, 1, 0)$, $A^2B = 0$입니다. 도달가능한 부분공간은 $(p, v, p, v)$ 꼴의 벡터 전체이고 차원은 $2$입니다. 두 수레의 자리의 차 $w = y_1 - y_2$는 $w'' = 0$을 따르므로 입력으로 바꿀 수 없습니다. 이 계의 제어할 수 없는 고윳값은 $0$입니다.
:::

:::example[두 고윳값이 가까운 대각계]
$n = 2$, $\lambda_1 = 0$, $\lambda_2 = \varepsilon$, $b_1 = b_2 = 1$이면 $\mathcal{K}(A, B) = \begin{pmatrix} 1 & 0 \\ 1 & \varepsilon \end{pmatrix}$이고 $\varepsilon \ne 0$이면 제어가능합니다. $\varepsilon$이 $0$에 가까우면 두 행이 거의 같습니다. 제어가능하기는 하지만 두 상태를 서로 다르게 움직이는 데 큰 입력이 듭니다. 계수는 되는지 안 되는지만 말하고 얼마나 어려운지는 말하지 않습니다.
:::

:::counterexample[입력을 하나 더하면 같은 용수철도 따로 움직인다]
(3)에서 $\kappa_1 = \kappa_2$이어도 두 물체를 서로 다른 입력 $u_1$, $u_2$로 밀면 $B$의 두 열이 $e_2$, $e_4$이고 $AB$의 두 열이 $e_1$, $e_3$이므로 제어가능합니다. (3)의 결론은 입력이 하나라는 조건에 기댑니다.
:::

## 확인 질문

:::check[(1)에서 $(0, 0)$을 $(p, 0)$으로 보내는 최소 에너지는 얼마인가?]
$12p^2/T^3$입니다. 최솟값은 이차형식 $\langle W_T^{-1}d, d \rangle$의 값이므로 $d$를 $p$배 하면 $p^2$배가 됩니다.
:::

:::check[(4)에서 막대의 각 $\theta$만 보면 제어가능한가?]
그렇습니다. $\theta'' = g\theta - u$에서 상태 $(\theta, \theta')$의 계는 $B = (0, -1)$, $AB = (-1, 0)$이므로 $g$가 무엇이든 제어가능합니다. $g = 0$일 때 제어가능하지 않은 것은 $y'' + \theta'' = 0$이어서 수레와 막대를 함께 다룰 수 없기 때문입니다.
:::
