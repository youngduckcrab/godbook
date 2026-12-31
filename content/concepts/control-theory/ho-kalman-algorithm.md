---
title: 호–칼만 알고리즘
title_en: The Ho–Kalman Algorithm
aliases: [호-칼만 실현 알고리즘, 고유계 실현 알고리즘, Ho-Kalman algorithm, Ho–Kalman realization, eigensystem realization algorithm]
kind: theorem
field: control-theory
msc: ["93B15", "93B20", "93B30"]
level: undergrad
summary: 마르코프 매개변수를 유한 개만 알아도, 한켈 행렬을 계수만큼의 열과 행을 가진 두 행렬의 곱으로 나누면 최소 실현을 행렬 계산만으로 얻는다.
requires: [hankel-rank-and-realizability, minimal-realization, impulse-response-and-markov-parameters, transfer-function, rank-of-transpose-over-a-field, positive-definite-matrix, kalman-rank-condition, observability-gramian]
proof: full
sources:
  - ref: oymak-ozay-lti-identification
    loc: "5절 Algorithm 1과 5.1절 System Identification Algorithm, pp.7–8; 5.2절 Robustness of the Ho-Kalman Algorithm, pp.8–9"
    checked: original
    note: "출처는 한켈 행렬의 특잇값 분해로 두 인수를 잡아 같은 세 행렬을 만든다. 크기가 차수 이상이면 계수가 차수와 같다는 (1)과, 잡음이 없으면 실현을 돌려준다는 것은 증명 없이 적고, 5.2절에서 잡음이 섞인 자료에서의 오차를 다룬다. 이 항목은 두 인수를 아무렇게나 잡아도 되는 꼴로 적고, 잡음이 없는 경우만 증명한다."
  - ref: petreczky-bako-van-schuppen-switched-realization
    loc: "5절 Algorithm 1과 Theorem 6, p.14; 7절 Theorem 6의 증명, pp.22–23"
    checked: original
    note: "출처는 여러 계를 번갈아 쓰는 이산시간의 계에 대하여 같은 방법을 적는다. 계수가 맞는 두 인수를 아무렇게나 잡고, 특잇값 분해는 한 가지 방법으로 든다. 블록열이 하나 더 많은 한켈 행렬을 나누어 A를 뒤 인수만으로 구하는 점이 이 항목과 다르다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.6절 Realization of MIMO transfer functions, pp.114–117"
    checked: original
    note: "입력과 출력이 둘씩인 다른 전달함수에서 최소 실현의 차수가 3이라는 것을 보인다. 둘째 예시는 같은 현상을 한켈 행렬로 보인다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$m$, $p$는 자연수이고 $(h_k)_{k \ge 0}$은 $p \times m$ 실행렬의 열이다. $(h_k)$가 [[minimal-realization|실현]]을 갖고 $h_k \ne O$인 $k$가 있다고 하자. $\mathsf{H}_{r,s}$는 [[hankel-rank-and-realizability|한켈 행렬]]이고, $\rho$는 그 계수의 최댓값, 곧 최소 실현의 차수이다.

$r$, $s$는 $\operatorname{rank}\mathsf{H}_{r,s} = \rho$인 자연수라 하자. $0 \le i \le r - 1$, $0 \le j \le s - 1$에서 $(i, j)$ 블록이 $h_{i+j+1}$인 $pr \times ms$ 행렬을 $\mathsf{H}^{\uparrow}_{r,s}$로 쓴다.

다음이 성립한다.

1. (필요한 크기) $r \ge \rho$이고 $s \ge \rho$이면 $\operatorname{rank}\mathsf{H}_{r,s} = \rho$이다.
2. (두 인수) $\mathsf{H}_{r,s} = \Gamma\Delta$인 $pr \times \rho$ 행렬 $\Gamma$와 $\rho \times ms$ 행렬 $\Delta$가 있다. 이런 $\Gamma$, $\Delta$의 계수는 모두 $\rho$이고, $\Gamma^T\Gamma$와 $\Delta\Delta^T$은 가역이다.
3. (호–칼만 알고리즘) (2)의 $\Gamma$와 $\Delta$에 대하여 $\Gamma^+ = (\Gamma^T\Gamma)^{-1}\Gamma^T$, $\Delta^+ = \Delta^T(\Delta\Delta^T)^{-1}$로 두고
   $$
   A = \Gamma^+\,\mathsf{H}^{\uparrow}_{r,s}\,\Delta^+
   $$
   라 하자. $B$를 $\Delta$의 처음 $m$개의 열로 된 $\rho \times m$ 행렬, $C$를 $\Gamma$의 처음 $p$개의 행으로 된 $p \times \rho$ 행렬이라 하자. 그러면 $(A, B, C)$는 $(h_k)$의 최소 실현이다.

(3)의 계산에는 $h_0, h_1, \dots, h_{r+s-1}$만 쓰인다.
:::

:::english
Let $(h_k)_{k \ge 0}$ be a sequence of real $p \times m$ matrices that has a realization, with $h_k \ne O$ for some $k$. Let $\rho$ be the maximal rank of its Hankel matrices, that is, the order of its minimal realizations. Let $r, s$ be natural numbers with $\operatorname{rank}\mathsf{H}_{r,s} = \rho$, and let $\mathsf{H}^{\uparrow}_{r,s}$ be the matrix with $(i, j)$ block $h_{i+j+1}$ for $0 \le i \le r - 1$, $0 \le j \le s - 1$.

1. If $r \ge \rho$ and $s \ge \rho$, then $\operatorname{rank}\mathsf{H}_{r,s} = \rho$.
2. There are a $pr \times \rho$ matrix $\Gamma$ and a $\rho \times ms$ matrix $\Delta$ with $\mathsf{H}_{r,s} = \Gamma\Delta$. Any such $\Gamma$ and $\Delta$ have rank $\rho$, and $\Gamma^T\Gamma$ and $\Delta\Delta^T$ are invertible.
3. For $\Gamma, \Delta$ as in (2) put $\Gamma^+ = (\Gamma^T\Gamma)^{-1}\Gamma^T$, $\Delta^+ = \Delta^T(\Delta\Delta^T)^{-1}$ and $A = \Gamma^+\,\mathsf{H}^{\uparrow}_{r,s}\,\Delta^+$. Let $B$ consist of the first $m$ columns of $\Delta$ and $C$ of the first $p$ rows of $\Gamma$. Then $(A, B, C)$ is a minimal realization of $(h_k)$.

The computation in (3) uses only $h_0, h_1, \dots, h_{r+s-1}$.
:::

## 직관

[[hankel-rank-and-realizability|한켈 행렬의 계수와 실현]]은 실현이 있다는 것을 무한히 긴 열의 공간으로 보였습니다. 실제로 재어 얻는 것은 유한 개의 행렬뿐이므로, 유한한 표에서 바로 계산하는 방법이 필요합니다.

실현을 알고 있다면 한켈 행렬은 관측가능성 쪽의 행렬과 제어가능성 쪽의 행렬의 곱입니다. 앞의 행렬의 맨 위에는 $C$가, 뒤의 행렬의 맨 왼쪽에는 $B$가 그대로 적혀 있습니다. 실현을 모를 때는 거꾸로 합니다. 표를 계수만큼 얇은 두 행렬의 곱으로 아무렇게나 나눕니다. 나누는 방법은 여럿이지만 서로 가역행렬 하나만큼만 다르고, 그것은 상태의 좌표를 바꾸는 일입니다. 어떤 좌표든 실현이면 되므로 아무렇게나 나누어도 괜찮습니다. 남은 $A$는 한 칸 민 표가 두 인수 사이에 $A$를 끼운 곱이라는 데서 풀어냅니다.

## 증명

:::idea
최소 실현 하나로 만든 분해 $\mathsf{H}_{r,s} = \mathcal{O}_r\mathcal{K}_s$와 주어진 분해 $\Gamma\Delta$를 비교한다.
:::

:::hint
$\Gamma = \mathcal{O}_rS$인 가역행렬 $S$를 찾으면 $\Delta = S^{-1}\mathcal{K}_s$입니다.
:::

:::proof
$(h_k)$의 최소 실현 $(A_0, B_0, C_0)$을 하나 잡는다. 차수는 $\rho$이다. $C_0A_0^i$($0 \le i \le r - 1$)를 쌓은 $pr \times \rho$ 행렬을 $\mathcal{O}_r$, $A_0^jB_0$($0 \le j \le s - 1$)를 늘어놓은 $\rho \times ms$ 행렬을 $\mathcal{K}_s$라 하면
$$
\begin{aligned}
\mathsf{H}_{r,s} &= \mathcal{O}_r\mathcal{K}_s, \\
\mathsf{H}^{\uparrow}_{r,s} &= \mathcal{O}_rA_0\mathcal{K}_s
\end{aligned}
$$
이다.

**(1)** [[minimal-realization|최소 실현]]의 (1)에 의해 $(A_0, B_0)$은 제어가능하고 $(A_0, C_0)$은 관측가능하다. $r \ge \rho$이면 $\mathcal{O}_r$의 처음 $p\rho$개의 행은 관측가능성 행렬이므로 $\mathcal{O}_r$의 계수가 $\rho$이다([[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)). $s \ge \rho$이면 $\mathcal{K}_s$의 처음 $m\rho$개의 열은 제어가능성 행렬이므로 $\mathcal{K}_s$의 계수가 $\rho$이다([[kalman-rank-condition|칼만의 계수 조건]]의 (2)). $\mathcal{O}_r$가 단사, $\mathcal{K}_s$가 전사를 주므로 곱의 계수는 $\rho$이다.

**(2)** $\Gamma = \mathcal{O}_r$, $\Delta = \mathcal{K}_s$로 잡을 수 있으므로 분해가 있다. $\mathsf{H}_{r,s} = \Gamma\Delta$이면 $\rho = \operatorname{rank}(\Gamma\Delta)$는 $\operatorname{rank}\Gamma$와 $\operatorname{rank}\Delta$를 넘지 않고, 두 계수는 $\rho$ 이하이므로 모두 $\rho$이다([[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2), (5)). $\Gamma$의 열과 $\Delta^T$의 열이 일차독립이므로 $\Gamma^T\Gamma$와 $\Delta\Delta^T$은 양의 정부호이고 가역이다([[positive-definite-matrix|양의 정부호 행렬]]의 (9)). 같은 논의로 $\mathcal{O}_r$와 $\mathcal{K}_s$의 계수도 $\rho$이다.

**(3)** $\Delta$와 $\mathcal{K}_s$가 $\mathbb{R}^\rho$로의 전사를 주므로 $\Gamma$의 열공간과 $\mathcal{O}_r$의 열공간은 모두 $\mathsf{H}_{r,s}$의 열공간이다. 따라서 $\Gamma$의 각 열은 $\mathcal{O}_r$의 열의 일차결합이고 $\Gamma = \mathcal{O}_rS$인 $\rho \times \rho$ 행렬 $S$가 있다. $\Gamma$가 단사를 주므로 $S$도 단사를 주고 가역이다. $\mathcal{O}_rS\Delta = \mathcal{O}_r\mathcal{K}_s$이고 $\mathcal{O}_r$가 단사를 주므로 $\Delta = S^{-1}\mathcal{K}_s$이다. 그러므로
$$
\begin{aligned}
\mathsf{H}^{\uparrow}_{r,s} &= \mathcal{O}_rA_0\mathcal{K}_s \\
&= \Gamma\,(S^{-1}A_0S)\,\Delta
\end{aligned}
$$
이다. $\Gamma^+\Gamma = I_\rho$이고 $\Delta\Delta^+ = I_\rho$이므로 $A = S^{-1}A_0S$이다. $\Delta = S^{-1}\mathcal{K}_s$의 처음 $m$개의 열을 보면 $B = S^{-1}B_0$이고, $\Gamma = \mathcal{O}_rS$의 처음 $p$개의 행을 보면 $C = C_0S$이다. 따라서 $CA^kB = C_0A_0^kB_0 = h_k$이고 $(A, B, C)$의 차수는 $\rho$이므로 최소 실현이다.
:::

## 예시와 반례

:::example[피보나치 수열에서 계를 되찾기]
$h_0, h_1, h_2, h_3 = 1, 1, 2, 3$이고 $m = p = 1$, $r = s = 2$, $\rho = 2$라 합시다. $\Gamma = \mathsf{H}_{2,2} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, $\Delta = I_2$로 나누면 $\Delta^+ = I_2$이고 $\Gamma^+ = \Gamma^{-1}$이므로
$$
\begin{aligned}
A &= \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. $B = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $C = \begin{pmatrix} 1 & 1 \end{pmatrix}$입니다. 숫자 네 개에서 점화식이 다시 나왔습니다.
:::

:::example[성분마다 만들면 차수가 남는 경우]
$$
G = \begin{pmatrix} \dfrac{1}{X + 1} & \dfrac{1}{X + 1} \\[2ex] \dfrac{1}{X + 1} & \dfrac{1}{X + 2} \end{pmatrix}
$$
를 성분마다 실현해 붙이면 차수가 $4$입니다. 마르코프 매개변수는 $h_k = \begin{pmatrix} (-1)^k & (-1)^k \\ (-1)^k & (-2)^k \end{pmatrix}$이고
$$
\mathsf{H}_{2,2} = \begin{pmatrix} 1 & 1 & -1 & -1 \\ 1 & 1 & -1 & -2 \\ -1 & -1 & 1 & 1 \\ -1 & -2 & 1 & 4 \end{pmatrix}
$$
의 계수는 $3$입니다. $\mathsf{H}_{2,2}$의 첫째, 둘째, 넷째 열로 $\Gamma$를 만들면 셋째 열은 첫째 열의 $-1$배이므로 $\Delta = \begin{pmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$입니다. (3)을 계산하면
$$
\begin{aligned}
A &= \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & -2 \\ 0 & 1 & -3 \end{pmatrix}, \\
B &= \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \\
C &= \begin{pmatrix} 1 & 1 & -1 \\ 1 & 1 & -2 \end{pmatrix}
\end{aligned}
$$
입니다. $p_A = (X + 1)^2(X + 2)$입니다. 전달함수가 $G$인 차수 $3$의 계를 직접 확인할 수 있으므로, 한켈 행렬의 계수는 $3$을 넘지 않고 $\rho = 3$입니다.
:::

:::counterexample[표가 너무 작은 경우]
$h_0 = 1$, $h_1 = 1$, $h_2 = 2$, …인 피보나치 수열에서 $r = s = 1$로 두면 $\mathsf{H}_{1,1} = \begin{pmatrix} 1 \end{pmatrix}$의 계수는 $1$로 $\rho = 2$보다 작습니다. 그래도 (3)의 식을 억지로 쓰면 $A = B = C = 1$이 나오고 그 마르코프 매개변수는 $1, 1, 1, \dots$입니다. $h_2$부터 틀립니다. 유한 개의 자료만 보고는 $\rho$를 다 보았는지 알 수 없으므로, 차수가 얼마 이하인지를 따로 알아야 합니다.
:::

## 확인 질문

:::check[실현의 차수가 $N$ 이하라는 것을 알면 $r$과 $s$를 얼마로 잡으면 되는가?]
$r = s = N$이면 됩니다. $\rho \le N$이므로 (1)에 의해 계수가 $\rho$입니다. 자료는 $h_0$부터 $h_{2N-1}$까지 필요합니다.
:::

:::check[$\Gamma$와 $\Delta$를 $\Gamma Q$와 $Q^{-1}\Delta$로 바꾸면 (3)의 결과는 어떻게 되는가? $Q$는 가역이다.]
$(Q^{-1}AQ, Q^{-1}B, CQ)$가 됩니다. (3)의 증명에서 $S$가 $SQ$로 바뀌기 때문입니다. 상태의 좌표만 달라집니다.
:::
