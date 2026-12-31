---
title: 최소 실현
title_en: Minimal Realizations
aliases: [최소차수 실현, 실현의 유일성, minimal realization, minimal order realization, state space isomorphism theorem]
kind: theorem
field: control-theory
msc: ["93B20", "93B15"]
level: undergrad
summary: 같은 입출력 관계를 내는 계 가운데 차수가 가장 작은 것은 정확히 제어가능하고 관측가능한 것이다. 그런 두 계는 꼭 하나의 좌표변환으로 서로 옮겨진다.
requires: [impulse-response-and-markov-parameters, transfer-function, kalman-decomposition, kalman-rank-condition, observability-gramian, observability, rank-of-transpose-over-a-field, positive-definite-matrix, reachable-set-and-controllability]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "6.5절 State space models and their transfer functions, Theorem 6.5와 그 증명과 뒤의 예, pp.113–114; 6.7절 Exercise 6.7.1, p.118"
    checked: original
    note: "출처의 Theorem 6.5가 이 항목의 (1)이다. 출처는 고윳값이 서로 다른 경우만 증명하고 일반적인 경우는 다른 책을 가리킨다. 이 항목은 마르코프 매개변수를 늘어놓은 행렬의 계수로 모든 경우를 증명한다. 예시의 전달함수는 Exercise 6.7.1의 것이고, p.114에는 분모가 $s^2 + 6s + 5$인 같은 모양의 예가 있다."
  - ref: petreczky-bako-van-schuppen-switched-realization
    loc: "2절, Theorem 1, p.4; 4절 Theorem 3, p.7; 7절 Theorem 3의 증명, p.21"
    checked: original
    note: "2절의 Theorem 1은 이산시간의 계에서 (1), (2)와 모든 실현을 최소 실현으로 바꿀 수 있다는 것을 적으며, 그 자리에서는 다른 문헌을 인용하고 증명하지 않는다. 여러 계를 번갈아 쓰는 경우의 Theorem 3은 7절에서 형식적 멱급수의 표현에 대한 정리(Theorem 7, 다른 문헌을 인용)로 옮겨 증명한다. 처음 상태까지 함께 다루므로 도달가능하다는 조건이 이 항목의 제어가능보다 약하다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$m$, $p$는 자연수이고 $(h_k)_{k \ge 0}$은 $p \times m$ 실행렬의 열이다. 계 $(A, B, C)$와 그 차수, 전달함수는 [[transfer-function|전달함수]]의 것이고 마르코프 매개변수는 [[impulse-response-and-markov-parameters|충격응답과 마르코프 매개변수]]의 것이다.

**열의 실현.** 모든 $k \ge 0$에서 $CA^kB = h_k$인 계 $(A, B, C)$를 열 $(h_k)$의 **실현**(realization)이라 한다. $(h_k)$의 실현 가운데 차수가 가장 작은 것을 $(h_k)$의 **최소 실현**(minimal realization)이라 한다. $(A, B, C)$가 자신의 마르코프 매개변수의 열의 최소 실현일 때 $(A, B, C)$가 **최소**라고 한다. 충격응답과 마르코프 매개변수의 (3)에 의해, $(A, B, C)$의 마르코프 매개변수의 열의 실현은 전달함수가 $G_{A,B,C}$인 계와 같다. 그래서 전달함수의 최소 실현이라고도 말한다.

$(h_k)$가 실현을 갖고 $h_k \ne O$인 $k$가 있다고 하자. 다음이 성립한다. [[reachable-set-and-controllability|제어가능]]과 [[observability|관측가능]]은 그 항목들의 것이다.

1. (최소일 조건) $(h_k)$의 실현 $(A, B, C)$가 최소 실현인 것은 정확히 $(A, B)$가 제어가능하고 $(A, C)$가 관측가능할 때이다.
2. (좌표변환 하나) $(A, B, C)$와 $(A', B', C')$이 모두 $(h_k)$의 최소 실현이면
   $$
   \begin{aligned}
   A' &= P^{-1}AP, \\
   B' &= P^{-1}B, \\
   C' &= CP
   \end{aligned}
   $$
   인 가역행렬 $P$가 정확히 하나 있다. $A' = P^{-1}AP$이고 $C' = CP$인 가역행렬 $P$도 이것 하나뿐이다.
3. (최소 실현을 떼어 내기) $(A, B, C)$가 $(h_k)$의 실현이고 $n_2$, $A_{22}$, $B_2$, $C_2$가 [[kalman-decomposition|칼만 분해]]의 것이면, $n_2 \ge 1$이고 $(A_{22}, B_2, C_2)$는 $(h_k)$의 최소 실현이다.
:::

:::english
Let $(h_k)_{k \ge 0}$ be a sequence of real $p \times m$ matrices. A system $(A, B, C)$ with $CA^kB = h_k$ for all $k \ge 0$ is a **realization** of $(h_k)$, and one of least order is a **minimal realization**. A system is called minimal if it is a minimal realization of the sequence of its own Markov parameters. The realizations of that sequence are exactly the systems with transfer function $G_{A,B,C}$.

Suppose that $(h_k)$ has a realization and that $h_k \ne O$ for some $k$.

1. A realization $(A, B, C)$ of $(h_k)$ is minimal if and only if $(A, B)$ is controllable and $(A, C)$ is observable.
2. If $(A, B, C)$ and $(A', B', C')$ are both minimal realizations of $(h_k)$, there is exactly one invertible $P$ with $A' = P^{-1}AP$, $B' = P^{-1}B$, $C' = CP$. It is also the only invertible $P$ with $A' = P^{-1}AP$ and $C' = CP$.
3. If $(A, B, C)$ is a realization of $(h_k)$ and $n_2, A_{22}, B_2, C_2$ are as in the Kalman decomposition, then $n_2 \ge 1$ and $(A_{22}, B_2, C_2)$ is a minimal realization of $(h_k)$.
:::

## 직관

입력과 출력의 관계만 보고 상자 안에 상태 변수가 몇 개 들어 있는지 알 수 있을까요? 그대로는 알 수 없습니다. 입력이 닿지 않는 바퀴나, 돌고 있어도 출력에 보이지 않는 바퀴를 얼마든지 더 넣어 둘 수 있기 때문입니다. 그런 바퀴를 모두 들어내면 남는 것은 입력이 닿고 출력에 보이는 부분입니다. 이 정리는 거기까지 들어내면 더 줄일 수 없고, 남은 기계는 좌표를 어떻게 적었는지를 빼면 하나뿐이라고 말합니다.

증명에서 보는 것은 행렬 $(h_{i+j})$입니다. 이 행렬은 밖에서 본 자료만으로 만들어지는데, 어떤 실현을 쓰든 관측가능성 행렬과 제어가능성 행렬의 곱입니다. 곱의 가운데를 상태공간이 지나가므로 계수는 차수를 넘지 못합니다. 제어가능하고 관측가능하면 가운데에서 버려지는 것이 없어 계수가 차수와 같아집니다.

## 증명

:::idea
$r$개의 블록행과 $r$개의 블록열로 만든 행렬 $(h_{i+j})$를 두 실현에서 각각 분해해 비교한다.
:::

:::hint
(2)에서 $P$가 있다면 $\mathcal{O}' = \mathcal{O}P$여야 합니다. $\mathcal{O}$의 왼쪽 역으로 $P$를 풀어 보십시오.
:::

:::proof
**분해.** $(A, B, C)$가 $(h_k)$의 차수 $n$인 실현이고 $r \ge 1$이라 하자. $CA^i$($0 \le i \le r - 1$)를 위에서부터 쌓은 행렬을 $\mathcal{O}_r$, $A^jB$($0 \le j \le r - 1$)를 옆으로 늘어놓은 행렬을 $\mathcal{K}_r$라 하자. $(i, j)$ 블록이 $h_{i+j}$인 $pr \times mr$ 행렬을 $H$, $(i, j)$ 블록이 $h_{i+j+1}$인 행렬을 $H'$이라 하면
$$
\begin{aligned}
H &= \mathcal{O}_r\mathcal{K}_r, \\
H' &= \mathcal{O}_rA\mathcal{K}_r
\end{aligned}
$$
이다. $\mathcal{O}_r$의 열이 $n$개이므로 $\operatorname{rank}H \le n$이다([[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (2), (5)).

**(1)의 충분성.** $(A, B)$가 제어가능하고 $(A, C)$가 관측가능하다고 하자. $r = n$으로 두면 $\mathcal{K}_n$은 계수가 $n$이므로 $\mathbb{R}^n$으로의 전사를, $\mathcal{O}_n$은 계수가 $n$이므로 단사를 준다([[kalman-rank-condition|칼만의 계수 조건]]의 (2), [[observability-gramian|관측가능성 그람 행렬과 계수 조건]]의 (3)). 따라서 $\operatorname{rank}H = n$이다. $(h_k)$의 다른 실현의 차수를 $n'$이라 하면 같은 $H$에 앞 문단을 써서 $n = \operatorname{rank}H \le n'$이다. 곧 $(A, B, C)$는 최소 실현이다.

**(3)** $n_2 = 0$이면 칼만 분해의 (4)에 의해 모든 $h_k$가 $O$이므로 가정에 어긋난다. 따라서 $n_2 \ge 1$이고, 같은 번호에 의해 $(A_{22}, B_2, C_2)$는 $(h_k)$의 실현이다. 칼만 분해의 (3)에 의해 $(A_{22}, B_2)$는 제어가능하고 $(A_{22}, C_2)$는 관측가능하므로 (1)의 충분성에서 최소 실현이다.

**(1)의 필요성.** $(A, B, C)$가 차수 $n$인 최소 실현이면 (3)의 실현의 차수 $n_2$는 $n$ 이상이다. $n_2 \le n$이므로 $n_2 = n$이고, 칼만 분해의 (5)에 의해 제어가능하고 관측가능하다.

**(2)** 두 최소 실현의 차수는 같으므로 $n$이라 하고 $r = n$으로 둔다. 첫째 실현의 $\mathcal{O}_n$, $\mathcal{K}_n$을 $\mathcal{O}$, $\mathcal{K}$로, 둘째 실현의 것을 $\mathcal{O}'$, $\mathcal{K}'$으로 쓴다. (1)에 의해 $\mathcal{O}$와 $\mathcal{O}'$은 단사, $\mathcal{K}$와 $\mathcal{K}'$은 전사를 준다. $H$와 $H'$은 $(h_k)$만으로 정해지므로
$$
\begin{aligned}
\mathcal{O}\mathcal{K} &= \mathcal{O}'\mathcal{K}', \\
\mathcal{O}A\mathcal{K} &= \mathcal{O}'A'\mathcal{K}'
\end{aligned}
$$
이다. $\mathcal{O}^T\mathcal{O}$는 양의 정부호이므로([[positive-definite-matrix|양의 정부호 행렬]]의 (9)) 가역이고
$$
P = (\mathcal{O}^T\mathcal{O})^{-1}\mathcal{O}^T\mathcal{O}'
$$
을 둘 수 있다. $\mathcal{K}$, $\mathcal{K}'$이 전사이므로 $\mathcal{O}$의 열공간은 $\mathcal{O}\mathcal{K}$의 열공간이고 $\mathcal{O}'$의 열공간과 같다. 따라서 $\mathcal{O}'$의 각 열은 $\mathcal{O}z$ 꼴이고, $\mathcal{O}(\mathcal{O}^T\mathcal{O})^{-1}\mathcal{O}^T\mathcal{O}z = \mathcal{O}z$이므로 $\mathcal{O}P = \mathcal{O}'$이다. $\mathcal{O}'$이 단사이므로 $P$도 단사이고, 정사각행렬이므로 가역이다.

$\mathcal{O}P\mathcal{K}' = \mathcal{O}'\mathcal{K}' = \mathcal{O}\mathcal{K}$이고 $\mathcal{O}$가 단사이므로 $P\mathcal{K}' = \mathcal{K}$이다. 처음 $m$개의 열을 비교하면 $PB' = B$이고, $\mathcal{O}P = \mathcal{O}'$의 처음 $p$개의 행을 비교하면 $CP = C'$이다. 또
$$
\begin{aligned}
\mathcal{O}AP\mathcal{K}' &= \mathcal{O}A\mathcal{K} \\
&= \mathcal{O}'A'\mathcal{K}' = \mathcal{O}PA'\mathcal{K}'
\end{aligned}
$$
이고 $\mathcal{O}$는 단사, $\mathcal{K}'$은 전사이므로 $AP = PA'$이다.

$Q$가 가역이고 $A' = Q^{-1}AQ$, $C' = CQ$이면 모든 $i$에서 $C'A'^i = CA^iQ$이므로 $\mathcal{O}' = \mathcal{O}Q$이다. $\mathcal{O}Q = \mathcal{O}P$이고 $\mathcal{O}$가 단사이므로 $Q = P$이다.
:::

## 예시와 반례

:::example[분자와 분모가 지워지는 전달함수]
$A = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 1 \end{pmatrix}$의 전달함수는
$$
\frac{X + 1}{X^2 + 3X + 2} = \frac{1}{X + 2}
$$
입니다. $cA = \begin{pmatrix} -2 & -2 \end{pmatrix}$이므로 $(A, c)$는 관측가능하지 않고, 이 실현은 최소가 아닙니다. 차수가 $1$인 $(-2, 1, 1)$이 최소 실현입니다. 마르코프 매개변수는 둘 다 $1, -2, 4, \dots$입니다.
:::

:::counterexample[모두 0인 열]
$h_k = O$가 모든 $k$에서 성립하면 $(0, O, O)$, 곧 $n = 1$이고 $A$, $B$, $C$가 모두 영행렬인 계가 차수가 가장 작은 실현입니다. 그런데 이 계는 제어가능하지 않습니다. 이 사이트에서는 계의 차수가 $1$ 이상이므로 이 경우에 (1)이 성립하지 않고, 그래서 $h_k \ne O$인 $k$가 있다고 가정했습니다.
:::

## 확인 질문

:::check[차수가 $1$이고 $m = p = 1$인 계 $(a, b, c)$는 언제 최소인가? 단 $bc \ne 0$이다.]
언제나 최소입니다. $h_0 = cb \ne 0$이고 차수 $1$보다 작은 계는 없습니다. (1)로 보아도 $b \ne 0$이면 제어가능하고 $c \ne 0$이면 관측가능합니다.
:::

:::check[최소 실현 $(A, B, C)$에서 $CP = C$이고 $AP = PA$인 가역행렬 $P$는 무엇인가?]
$I_n$뿐입니다. (2)에서 두 실현을 모두 $(A, B, C)$로 잡으면 그런 $P$는 하나뿐이고, $I_n$이 조건을 만족합니다.
:::
