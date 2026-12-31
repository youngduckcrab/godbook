---
title: 시간최적 제어의 존재
title_en: Existence of Time-Optimal Controls
aliases: [최소 시간, 시간최적 제어, 최소 시간 문제, minimal time problem, time-optimal control]
kind: theorem
field: control-theory
msc: ["49J15", "93C05"]
level: undergrad
summary: 유계 제어로 한 점에서 다른 점으로 갈 수 있으면 걸리는 시간 가운데 가장 짧은 것이 있고, 그 시간에 도착하는 뱅뱅 제어가 있다.
requires: [reachable-set-with-bounded-controls, compactness-of-bounded-reachable-sets, bang-bang-principle, linear-control-system, derivative-of-matrix-exponential, distance-to-a-set, heine-borel-in-rn, upper-bound-and-supremum]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.3 소절 Remark 11 (p.19); 2.3.1 소절 The minimal time problem for linear control systems 의 첫 두 문단 (p.41)"
    checked: original
    note: "출처(p.41)는 도달집합이 콤팩트이고 시각에 연속으로 달라지므로 최소 시간이 있다고 적는다. 이 항목의 증명은 그 까닭을 점과 집합 사이의 거리로 풀어 쓴 것이다. 출처의 제어는 L^∞ 함수이고 값은 콤팩트 집합 Ω 에 든다. 이 항목은 Ω = [−1, 1]^m 이고 A, B 가 상수인 경우이며, 최소 시간을 이루는 제어를 '뱅뱅 원리'에 의해 뱅뱅 제어로 잡는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬이며 $x_0, x_1 \in \mathbb{R}^n$이다. 제어계는 $x' = Ax + Bu$이고, 유계 제어와 그 도달집합 $\mathsf{K}_T$는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 것, 뱅뱅 제어는 [[bang-bang-principle|뱅뱅 원리]]의 것이다. $e^{tA}$는 $\exp(tA)$이다.

**최소 시간과 시간최적 제어.** $\mathcal{T}(x_0, x_1)$을 $x_1 - e^{TA}x_0 \in \mathsf{K}_T$인 실수 $T \ge 0$ 전체의 집합이라 하자. $T > 0$이면 $T \in \mathcal{T}(x_0, x_1)$인 것은 정확히 시간 $T$에 상태를 $x_0$에서 $x_1$로 보내는 유계 제어가 있을 때이고, $0 \in \mathcal{T}(x_0, x_1)$인 것은 정확히 $x_0 = x_1$일 때이다. $\mathcal{T}(x_0, x_1)$에 최솟값 $T^*$가 있으면 $T^*$를 $x_0$에서 $x_1$까지의 **최소 시간**(minimal time)이라 한다. $T^* > 0$일 때, 시간 $T^*$에 $x_0$에서 $x_1$로 보내는 $[0, T^*]$ 위의 유계 제어를 **시간최적 제어**(time-optimal control)라 한다. 다음이 성립한다.

1. (존재) $\mathcal{T}(x_0, x_1)$은 $[0, \infty)$의 닫힌 부분집합이다. 따라서 $\mathcal{T}(x_0, x_1) \ne \emptyset$이면 최소 시간 $T^*$가 있다.
2. (뱅뱅 제어로 이룬다) $x_0 \ne x_1$이고 $\mathcal{T}(x_0, x_1) \ne \emptyset$이면 $T^* > 0$이고, 시간최적 제어 가운데 뱅뱅 제어가 있다.
3. (원점으로 가는 경우) $T \in \mathcal{T}(x_0, 0)$이고 $T \le T'$이면 $T' \in \mathcal{T}(x_0, 0)$이다. 따라서 $\mathcal{T}(x_0, 0)$은 공집합이거나 $[T^*, \infty)$이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix, and $x_0, x_1 \in \mathbb{R}^n$. The control system is $x' = Ax + Bu$; bounded controls and their reachable set $\mathsf{K}_T$ are those of the entry on reachable sets with bounded controls, and bang-bang controls are those of the bang-bang principle. We write $e^{tA}$ for $\exp(tA)$.

**Minimal time and time-optimal controls.** Let $\mathcal{T}(x_0, x_1)$ be the set of all real numbers $T \ge 0$ with $x_1 - e^{TA}x_0 \in \mathsf{K}_T$. For $T > 0$ we have $T \in \mathcal{T}(x_0, x_1)$ if and only if some bounded control steers the state from $x_0$ to $x_1$ in time $T$, and $0 \in \mathcal{T}(x_0, x_1)$ if and only if $x_0 = x_1$. If $\mathcal{T}(x_0, x_1)$ has a minimum $T^*$, we call $T^*$ the **minimal time** from $x_0$ to $x_1$. When $T^* > 0$, a bounded control on $[0, T^*]$ steering $x_0$ to $x_1$ in time $T^*$ is called a **time-optimal control**. The following hold.

1. (Existence) $\mathcal{T}(x_0, x_1)$ is a closed subset of $[0, \infty)$. Hence the minimal time $T^*$ exists if $\mathcal{T}(x_0, x_1) \ne \emptyset$.
2. (Attained by a bang-bang control) If $x_0 \ne x_1$ and $\mathcal{T}(x_0, x_1) \ne \emptyset$, then $T^* > 0$, and some time-optimal control is a bang-bang control.
3. (Going to the origin) If $T \in \mathcal{T}(x_0, 0)$ and $T \le T'$, then $T' \in \mathcal{T}(x_0, 0)$. Hence $\mathcal{T}(x_0, 0)$ is either empty or equal to $[T^*, \infty)$.
:::

## 직관

힘에 한계가 없으면 "가장 빨리 가는 방법"은 없습니다. 제어가능한 계는 아무리 짧은 시간에도 목표에 갈 수 있고, 시간을 줄일수록 더 큰 힘을 쓰면 되기 때문입니다. 힘에 한계를 두면 비로소 최소 시간이 뜻을 가집니다.

목표가 $x_1$일 때 시간 $T$에 제어가 메워야 할 차이는 $x_1 - e^{TA}x_0$입니다. $T$가 변하면 이 점도 움직이고 $\mathsf{K}_T$도 커집니다. 둘 다 연속으로 변하므로, 점이 집합에 처음 닿는 순간이 있습니다. 집합이 닫혀 있지 않다면 "닿기 직전까지는 언제나 가깝지만 정작 그 순간에는 들지 않는" 일이 생길 수 있는데, 콤팩트성이 이것을 막습니다.

## 증명

:::idea
$\mathcal{T}(x_0, x_1)$의 원소가 $t$에 가까이 있으면 $x_1 - e^{tA}x_0$과 $\mathsf{K}_t$ 사이의 거리가 작다는 것을 보인다. $\mathsf{K}_t$가 닫힌집합이므로 거리가 $0$이면 그 집합에 든다.
:::

:::hint
$\mathcal{T}(x_0, x_1)$의 원소 $T$가 $t$보다 클 수도 있고 작을 수도 있습니다. 어느 쪽이든 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 (3)과 (4)로 $\mathsf{K}_T$의 점 가까이에서 $\mathsf{K}_t$의 점을 찾으세요.
:::

:::proof
"도달 (n)"은 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 번호이다. $\mathcal{T}(x_0, x_1)$을 $\mathcal{T}$로 줄여 쓴다. 정의에서 말한 $T > 0$일 때의 동치는 도달 (5)이고, $\mathsf{K}_0 = \{0\}$이므로 $0 \in \mathcal{T}$인 것은 정확히 $x_1 - x_0 = 0$일 때이다.

**(1)** $t \ge 0$이 $\mathcal{T}$의 폐포에 든다고 하자. $t \in \mathcal{T}$임을 보이면 된다. $c$를 $T_0 = t + 1$에 대한 도달 (4)의 수라 하자. $0 < \varepsilon < 1$이라 하고 $|T - t| < \varepsilon$인 $T \in \mathcal{T}$를 잡자. $z = x_1 - e^{TA}x_0 \in \mathsf{K}_T$이다. $T \ge t$이면 도달 (4)에 의해 $\lVert z - y \rVert \le c(T - t) \le c\varepsilon$인 $y \in \mathsf{K}_t$가 있다. $T < t$이면 도달 (3)에 의해 $z \in \mathsf{K}_t$이므로 $y = z$로 둔다. 어느 경우나
$$
\begin{aligned}
&\lVert x_1 - e^{tA}x_0 - y \rVert \\
&\quad \le \lVert e^{TA}x_0 - e^{tA}x_0 \rVert + c\varepsilon
\end{aligned}
$$
이다. $T$에서의 값이 $e^{TA}x_0$인 함수는 [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)에 의해 연속이므로, $\varepsilon$을 작게 잡으면 오른쪽은 어떤 양수보다도 작게 할 수 있다. 따라서 $x_1 - e^{tA}x_0$과 $\mathsf{K}_t$ 사이의 [[distance-to-a-set|거리]]는 $0$이다. $\mathsf{K}_t$는 [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 (3)에 의해 콤팩트이고 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 닫힌집합이므로, 점과 집합 사이의 거리의 (5)에 의해 $x_1 - e^{tA}x_0 \in \mathsf{K}_t$, 곧 $t \in \mathcal{T}$이다.

$\mathcal{T} \ne \emptyset$이면 아래로 유계이므로 하한 $T^* \ge 0$이 있다. 하한은 $\mathcal{T}$의 폐포에 들므로 $T^* \in \mathcal{T}$이고, $T^*$는 $\mathcal{T}$의 최솟값이다.

**(2)** $x_0 \ne x_1$이면 $0 \notin \mathcal{T}$이므로 $T^* > 0$이다. $T^* \in \mathcal{T}$이므로 시간 $T^*$에 $x_0$에서 $x_1$로 보내는 유계 제어가 있고, [[bang-bang-principle|뱅뱅 원리]]의 (3)에 의해 같은 시간에 같은 일을 하는 뱅뱅 제어가 있다. 이것은 시간최적 제어이다.

**(3)** $T = T'$이면 보일 것이 없다. $T < T'$이라 하자. $T > 0$이면 시간 $T$에 $x_0$에서 $0$으로 보내는 유계 제어 뒤에 $[T, T']$에서 $0$인 제어를 이어 붙인다. [[linear-control-system|선형 제어계]]의 (1)에 의해 $T$에서 $0$인 상태는 제어가 $0$인 동안 $0$에 머물므로 $T' \in \mathcal{T}(x_0, 0)$이다. $T = 0$이면 $x_0 = 0$이고 $[0, T']$ 위의 제어 $0$이 상태를 $0$에 둔다. 따라서 $\mathcal{T}(x_0, 0)$이 공집합이 아니면 (1)의 $T^*$에 대하여 $[T^*, \infty)$이다.
:::

## 예시와 반례

:::example[속도에 한계가 있는 점]
$x' = u$이고 $x_0$, $x_1$이 실수이면 $\mathsf{K}_T = [-T, T]$이므로 $\mathcal{T}(x_0, x_1)$은 $T \ge |x_1 - x_0|$인 $T$ 전체입니다. 최소 시간은 $|x_1 - x_0|$입니다. 상태가 둘이고 $x' = u_1$, $y' = u_2$이면 최소 시간은 두 좌표의 차이의 절댓값 가운데 큰 것입니다. $(0, 0)$에서 $(3, 1)$로 갈 때 최소 시간은 $3$이고, 둘째 좌표에는 시간이 남습니다.
:::

:::counterexample[갈 수 없는 목표]
$x' = -x + u$에서 $x_0 = 0$, $x_1 = 1$이면 $\mathsf{K}_T = [-(1 - e^{-T}), 1 - e^{-T}]$에 $1$이 드는 $T$가 없습니다. $\mathcal{T}(0, 1) = \emptyset$이고 최소 시간은 없습니다. 이 계는 제어가능하지만 (1)의 가정 $\mathcal{T}(x_0, x_1) \ne \emptyset$은 저절로 성립하지 않습니다.
:::

:::counterexample[오래 걸려도 된다고 해서 갈 수 있는 것은 아니다]
$x' = x + u$에서 $x_0 = 2$, $x_1 = 3$이라 합시다. 시간 $T$에 갈 수 있는 점은 $[e^T + 1,\ 3e^T - 1]$이므로 $3$에 갈 수 있는 것은 $e^T \le 2$이고 $e^T \ge 4/3$일 때, 곧 $\ln(4/3) \le T \le \ln 2$일 때입니다. 최소 시간은 $\ln(4/3)$이고, $\ln 2$보다 긴 시간에는 갈 수 없습니다. (3)은 목표가 원점이라 도착한 뒤에 머물 수 있다는 것을 씁니다. 상태 $3$에 머물려면 $u = -3$이 필요합니다.
:::

## 확인 질문

:::check[제어의 크기를 묶지 않으면 (1)이 왜 성립하지 않나요?]
$x' = u$에서 $0$에서 $1$로 가는 데 크기의 제한이 없으면, 모든 $T > 0$에서 $u = 1/T$가 시간 $T$에 도착합니다. 걸리는 시간의 집합은 $(0, \infty)$이고 최솟값이 없습니다. 하한 $0$은 이루어지지 않습니다.
:::

:::check[시간최적 제어는 모두 뱅뱅 제어인가요?]
아닙니다. (2)는 그런 것이 있다고만 말합니다. $x' = u_1$, $y' = u_2$에서 $(0, 0)$에서 $(3, 0)$으로 갈 때 $u_1 = 1$, $u_2 = 0$은 최소 시간 $3$에 도착하지만 뱅뱅 제어가 아닙니다. $u_2$를 앞 절반에서 $1$, 뒤 절반에서 $-1$로 바꾸면 뱅뱅 제어인 시간최적 제어가 됩니다.
:::
