---
title: 뱅뱅 원리
title_en: The Bang-Bang Principle
aliases: [뱅뱅 제어, 제어의 전환, bang-bang control, switching time]
kind: theorem
field: control-theory
msc: ["93B03", "49J30"]
level: undergrad
summary: 유계 제어로 시간 T 에 갈 수 있는 점에는, 모든 성분이 늘 1 이나 −1 이고 유한 번만 값을 바꾸는 제어로도 같은 시간 T 에 갈 수 있다.
requires: [reachable-set-with-bounded-controls, compactness-of-bounded-reachable-sets, kalman-rank-condition, linear-control-system, piecewise-c1-function, distance-to-a-set, heine-borel-in-rn, upper-bound-and-supremum, intermediate-value-theorem]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.3 소절 Geometry of accessible sets, Theorem 5 와 Remark 10 (p.18); 2.3.1 소절 The minimal time problem for linear control systems (p.41)"
    checked: original
    note: "출처 Remark 10(p.18)은 값이 Ω 에 드는 제어의 도달집합이 Ω 의 경계에 값을 갖는 제어의 도달집합과 같다고 적고, 이것이 뱅뱅 원리를 보여 준다고 말한다. 근거로는 랴푸노프의 보조정리를 든다. 그때의 제어는 L^∞ 함수이다. 이 항목은 Ω = [−1, 1]^m 이고 A, B 가 상수인 경우에 값이 꼭짓점에 들고 유한 번만 바뀌는 제어를 얻는다. 증명은 0 이 아닌 열의 개수에 대한 귀납법이고 랴푸노프의 보조정리를 쓰지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 $n \times m$ 실행렬이다. 유계 제어와 그 도달집합 $\mathsf{K}_T$는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 것이고, $e^{tA}$는 $\exp(tA)$이다. $T > 0$이라 하자.

**뱅뱅 제어와 전환.** $[0, T]$ 위의 제어 $u = (u_1, \dots, u_m)$이 유한 개의 시각을 빼고 모든 $i$에서 $|u_i(s)| = 1$을 만족하면 $u$를 **뱅뱅 제어**(bang-bang control)라 한다. 뱅뱅 제어는 유계 제어이다. 뱅뱅 제어 $u$와 $0 < t < T$에 대하여, $t$에서 $u_i$의 왼쪽 극한과 오른쪽 극한이 다르면 $t$를 $u_i$의 **전환**(switching)이라 한다. 다음이 성립한다.

1. (조각마다 상수) 뱅뱅 제어 $u$의 각 성분 $u_i$는 전환이 유한 개이고, 전환으로 나뉜 $[0, T]$의 각 구간에서 유한 개의 시각을 빼고 상수 $1$이거나 상수 $-1$이다.
2. (뱅뱅 원리) $\mathsf{K}_T$의 모든 원소 $x$에 대하여
   $$
   x = \int_0^T e^{(T - s)A}Bu(s)\,ds
   $$
   인 $[0, T]$ 위의 뱅뱅 제어 $u$가 있다.
3. (두 점 사이) $x_0, x_1 \in \mathbb{R}^n$이라 하자. 제어계 $x' = Ax + Bu$의 상태를 시간 $T$에 $x_0$에서 $x_1$로 보내는 유계 제어가 있으면, 같은 시간 $T$에 $x_0$에서 $x_1$로 보내는 뱅뱅 제어가 있다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix and $B$ a real $n \times m$ matrix. Bounded controls and their reachable set $\mathsf{K}_T$ are those of the entry on reachable sets with bounded controls, and $e^{tA}$ is $\exp(tA)$. Let $T > 0$.

**Bang-bang controls and switchings.** A control $u = (u_1, \dots, u_m)$ on $[0, T]$ is called a **bang-bang control** if, except at finitely many times, $|u_i(s)| = 1$ for all $i$. A bang-bang control is a bounded control. For a bang-bang control $u$ and $0 < t < T$, we call $t$ a **switching** of $u_i$ if the left and right limits of $u_i$ at $t$ differ. The following hold.

1. (Piecewise constant) Each component $u_i$ of a bang-bang control $u$ has finitely many switchings, and on each of the intervals into which the switchings divide $[0, T]$ it is, except at finitely many times, the constant $1$ or the constant $-1$.
2. (Bang-bang principle) For every element $x$ of $\mathsf{K}_T$ there is a bang-bang control $u$ on $[0, T]$ with
   $$
   x = \int_0^T e^{(T - s)A}Bu(s)\,ds.
   $$
3. (Between two points) Let $x_0, x_1 \in \mathbb{R}^n$. If some bounded control steers the state of the control system $x' = Ax + Bu$ from $x_0$ to $x_1$ in time $T$, then some bang-bang control steers it from $x_0$ to $x_1$ in the same time $T$.
:::

## 직관

손잡이를 반쯤 미는 것은 끝까지 미는 것과 끝까지 당기는 것을 섞은 것으로 흉내 낼 수 있습니다. 수레에 $10$초 동안 힘을 주지 않은 것과, 앞으로 밀고 뒤로 당기기를 알맞은 시간씩 섞은 것은 도착 상태가 같을 수 있습니다. 뱅뱅 원리는 이것이 언제나 정확히 된다는 말입니다. 그래서 중간 세기가 없는 장치, 켜고 끄는 것만 되는 밸브나 분사구로도 갈 수 있는 곳이 줄지 않습니다.

같은 것은 도착점뿐입니다. 도중의 상태는 다릅니다. 가만히 있던 수레와 앞뒤로 움직이다가 제자리로 돌아온 수레는 마지막에만 같습니다.

증명은 다음처럼 움직입니다. 우선 모든 손잡이를 $1$로 두고 갈 수 있는 데까지 버팁니다. "버틴다"는 남은 시간 안에 여전히 목표에 갈 수 있다는 뜻입니다. 더 버티면 늦는 순간이 오면, 그때의 목표는 남은 시간으로 갈 수 있는 곳의 가장자리에 있습니다. 가장자리로 가는 제어는 몇몇 성분에서 부호 제어로 정해져 있으므로, 정해지지 않은 손잡이만 남기고 같은 일을 되풀이합니다.

## 증명

:::idea
$0$이 아닌 열의 개수에 대한 귀납법을 쓴다. 처음 $s$만큼의 시간에 모든 성분을 $1$로 두었을 때 남는 목표가 $\mathsf{K}_{T-s}$에 드는 가장 큰 $s$를 잡는다. 그 순간 남는 목표는 가장자리 점이므로 적어도 한 열의 제어가 부호로 정해지고, 나머지 열은 귀납법의 가정으로 처리한다.
:::

:::hint
가장 큰 $s$가 있으려면 그런 $s$의 집합이 닫혀 있어야 합니다. $\mathsf{K}_{T-s}$가 $s$에 따라 조금씩만 변한다는 것과 콤팩트성을 함께 쓰세요.
:::

:::hint
가장 큰 $s$에서 남는 목표가 안쪽 점이라면, [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 (6)에 의해 $s$를 조금 더 늘릴 수 있습니다.
:::

:::proof
"도달 (n)"은 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 번호이고, "경계 (n)"은 [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 번호이다. $b_1, \dots, b_m$은 $B$의 열이고, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이다.

**(1)** $u_i$는 조각마다 연속이고 유한 개의 시각을 빼고 값이 $1$이나 $-1$이다. 따라서 $[0, T]$를 유한 개의 점으로 나누어, 이웃한 두 점 사이의 열린구간에서 $u_i$가 연속이고 값이 $1$이나 $-1$이게 할 수 있다. [[intermediate-value-theorem|사잇값 정리]]에 의해 $u_i$는 그런 열린구간 각각에서 상수이다. 전환은 나눈 점 가운데에만 있으므로 유한 개이다. 전환이 아닌 나눈 점의 양쪽에서는 상수가 같으므로, 이웃한 전환 사이에서는 유한 개의 시각을 빼고 한 상수이다.

**(2)** $A$를 고정하고 $B$의 $0$이 아닌 열의 개수 $k$에 대한 귀납법을 쓴다. $T > 0$과 $x \in \mathsf{K}_T$는 임의이다. $k = 0$이면 $\mathsf{K}_T = \{0\}$이고, 모든 성분이 $1$인 상수 제어가 $x = 0$을 준다. $k \ge 1$이고 $0$이 아닌 열이 $k$개보다 적은 행렬에 대해서는 모든 양의 시간에서 성립한다고 하자.

**버티는 시간.** $\mathbf{1}$을 모든 성분이 $1$인 $\mathbb{R}^m$의 벡터라 하고 $0 \le s \le T$에서
$$
g(s) = \int_0^s e^{(T - r)A}B\mathbf{1}\,dr
$$
라 하자. $\Sigma$를 $x - g(s) \in \mathsf{K}_{T - s}$인 $s \in [0, T]$ 전체의 집합이라 하자. $g(0) = 0$이므로 $0 \in \Sigma$이다. $c$를 $T_0 = T$에 대한 도달 (4)의 수라 하면, $[0, T]$의 모든 $r$에서 $\lVert e^{(T-r)A}B\mathbf{1} \rVert \le c$이므로 $\lVert g(s) - g(s') \rVert \le c|s - s'|$이다.

$s^* = \sup \Sigma$라 하자. $\varepsilon > 0$이면 $s^* - \varepsilon < s \le s^*$인 $s \in \Sigma$가 있다. $x - g(s) \in \mathsf{K}_{T - s}$이므로 도달 (4)에 의해 $\lVert x - g(s) - y \rVert \le c(s^* - s)$인 $y \in \mathsf{K}_{T - s^*}$가 있고, $\lVert x - g(s^*) - y \rVert \le 2c\varepsilon$이다. $\varepsilon$은 임의이므로 $x - g(s^*)$와 $\mathsf{K}_{T - s^*}$ 사이의 [[distance-to-a-set|거리]]는 $0$이다. 경계 (3)과 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $\mathsf{K}_{T - s^*}$는 닫힌집합이므로 점과 집합 사이의 거리의 (5)에 의해 $x - g(s^*) \in \mathsf{K}_{T - s^*}$, 곧 $s^* \in \Sigma$이다.

**$s^* = T$인 경우.** $\mathsf{K}_0 = \{0\}$이므로 $x = g(T)$이고, 모든 성분이 $1$인 상수 제어가 $x$를 준다.

**$s^* < T$인 경우.** $T' = T - s^* > 0$, $y = x - g(s^*) \in \mathsf{K}_{T'}$이라 하자. $y$가 $\mathcal{R}$에서 본 $\mathsf{K}_{T'}$의 안쪽 점이라고 하자. 경계 (6)의 $\delta > 0$을 $T'$과 $y$에 대하여 잡는다. $s^* < s \le T$이고 $s - s^* \le \delta$이며 $c(s - s^*) < \delta$인 $s$를 잡자. $x \in \mathcal{R}$이다. $g(s)$는 $[0, s]$에서 $\mathbf{1}$이고 그 뒤에 $0$인 $[0, T]$ 위의 유계 제어가 주는 점이므로 $\mathcal{R}$에 든다. 따라서 $x - g(s) \in \mathcal{R}$이고 $\lVert x - g(s) - y \rVert \le c(s - s^*) < \delta$이며 $T' - \delta \le T - s \le T'$이다. 경계 (6)에 의해 $x - g(s) \in \mathsf{K}_{T - s}$, 곧 $s \in \Sigma$이다. 이것은 $s^* = \sup \Sigma$에 어긋난다. 그러므로 $y$는 $\mathcal{R}$에서 본 $\mathsf{K}_{T'}$의 가장자리 점이다.

경계 (5)에 의해 $\eta \in \mathcal{R}$, $\eta \ne 0$이 있어, $\eta$와 $T'$에 대한 전환함수 $\varphi_1, \dots, \varphi_m$ 가운데 늘 $0$은 아닌 것이 있고, $y$를 주는 $[0, T']$ 위의 모든 유계 제어 $w$는 $\varphi_i$가 늘 $0$은 아닌 $i$에서 유한 개의 시각을 빼고 $w_i = \operatorname{sgn} \varphi_i$이다. $I$를 $\varphi_i$가 늘 $0$은 아닌 $i$ 전체의 집합이라 하자. $i \in I$이면 $b_i \ne 0$이다. $y$를 주는 $w$를 하나 잡고 $B$를 도달 (6)의 $B_I$와 $B'$으로 나누면 $y = y_I + y'$이다. $y_I$는 $w$와 $B_I$가 주는 점이고, $y'$은 $w$와 $B'$이 주는 $\mathsf{K}_{T'}(A, B')$의 점이다. $B'$의 $0$이 아닌 열은 $k$개보다 적으므로 귀납법의 가정에 의해 $B'$과 함께 $y'$을 주는 $[0, T']$ 위의 뱅뱅 제어 $w'$이 있다. $i \in I$에서 $w_i$, $i \notin I$에서 $w'_i$를 $i$번째 성분으로 하는 제어를 $q$라 하자. 경계 (1)에 의해 $i \in I$이면 $\operatorname{sgn} \varphi_i$는 유한 개의 시각을 빼고 $1$이나 $-1$이므로 $q$는 뱅뱅 제어이고, $Bq = B_Iw + B'w'$이므로 $q$는 $y$를 준다.

$0 \le s < s^*$에서 $u(s) = \mathbf{1}$, $s^* \le s \le T$에서 $u(s) = q(s - s^*)$로 정하자. $u$는 $[0, T]$ 위의 뱅뱅 제어이고, 둘째 구간에서 변수를 $s^*$만큼 옮기면([[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (12))
$$
\begin{aligned}
&\int_0^T e^{(T - s)A}Bu(s)\,ds \\
&\quad = g(s^*) + \int_0^{T'} e^{(T' - r)A}Bq(r)\,dr \\
&\quad = g(s^*) + y = x
\end{aligned}
$$
이다.

**(3)** 도달 (5)에 의해 $x_1 - e^{TA}x_0 \in \mathsf{K}_T$이다. (2)의 뱅뱅 제어를 이 점에 대하여 잡으면, [[linear-control-system|선형 제어계]]의 (1)에 의해 $x(0) = x_0$인 상태는 $x(T) = e^{TA}x_0 + (x_1 - e^{TA}x_0) = x_1$을 만족한다.
:::

## 예시와 반례

:::example[가만히 있기를 흉내 내기]
이중 적분기 $x' = y$, $y' = u$에서 원점에 $4$초 동안 머무는 제어는 $u = 0$입니다. 같은 $4$초 뒤에 원점에 있는 뱅뱅 제어를 찾읍시다. $u$를 $[0, 1)$에서 $1$, $[1, 3)$에서 $-1$, $[3, 4]$에서 $1$로 둡니다. 속도 $y$는 $0$에서 $1$로 올라갔다가 $-1$까지 내려간 뒤 $0$으로 돌아옵니다. 속도의 그래프는 $s = 2$를 중심으로 위아래가 뒤집힌 모양이므로 위치 $x$의 변화는 모두 상쇄되어 $x(4) = 0$입니다. 전환은 $1$과 $3$의 두 개입니다. 도중에는 원점에 있지 않고, 예를 들어 $x(2) = 1$입니다.
:::

:::example[한 성분만 정해지는 경우]
$A$가 $2 \times 2$ 영행렬, $B = I_2$, $T = 1$이고 $x = (1, 0)$이라 합시다. $u_1$은 유한 개의 시각을 빼고 $1$이어야 합니다. 이 $x$로 보내는 제어 $u_1 = 1$, $u_2 = 0$은 뱅뱅 제어가 아니지만, $u_2$를 앞 절반에서 $1$, 뒤 절반에서 $-1$로 바꾸면 같은 곳에 가는 뱅뱅 제어가 됩니다. 증명의 $s^*$는 여기서 $1/2$입니다. $u_2 = 1$로 시간 $1/2$를 넘기면 남은 시간에 $0$으로 돌아올 수 없습니다.
:::

:::counterexample[도중의 상태까지 같게 할 수는 없다]
$x' = u$에서 $u = 0$이고 $x(0) = 0$이면 상태는 늘 $0$입니다. 뱅뱅 제어로 $[0, T]$의 모든 시각에 상태를 $0$으로 둘 수는 없습니다. 뱅뱅 제어는 (1)에 의해 어떤 짧은 구간에서 상수 $1$이거나 $-1$이고, 그 구간에서 상태는 상수가 아니기 때문입니다. (2)와 (3)은 마지막 시각의 상태만 말합니다.
:::

## 확인 질문

:::check[x′ = u 에서 시간 2 에 0 에서 1 로 가는 뱅뱅 제어를 하나 찾아보세요. 전환은 몇 개인가요?]
$1$인 시간을 $a$, $-1$인 시간을 $2 - a$라 하면 $a - (2 - a) = 1$이므로 $a = 3/2$입니다. $[0, 3/2)$에서 $1$, $[3/2, 2]$에서 $-1$로 두면 전환이 하나입니다. 순서를 바꾸거나 더 잘게 나누어도 됩니다. 곧 이런 제어는 하나로 정해지지 않습니다.
:::

:::check[제어의 값이 [−1, 1]^m 전체가 아니라 {−1, 1}^m 에만 들 수 있다면 도달집합이 작아지나요?]
작아지지 않습니다. 유계 제어로 가는 모든 점에 뱅뱅 제어로 갈 수 있다는 것이 (2)입니다. 특히 뱅뱅 제어만으로 갈 수 있는 점의 집합도 볼록하고 콤팩트입니다.
:::
