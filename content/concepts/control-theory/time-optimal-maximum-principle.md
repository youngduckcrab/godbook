---
title: 시간최적 제어의 최대 원리와 전환 횟수
title_en: The Maximum Principle for Time-Optimal Controls and the Number of Switchings
aliases: [시간최적 제어의 최대 원리, 폰트랴긴 최대 원리의 선형 시간최적 경우, maximum principle for linear time-optimal control, number of switchings]
kind: theorem
field: control-theory
msc: ["49K15", "93C05"]
level: undergrad
summary: 시간최적 제어는 어떤 0 이 아닌 벡터의 전환함수의 부호를 따른다. 제어의 성분 하나하나로도 제어가능하면 시간최적 제어는 하나뿐인 뱅뱅 제어이고, 고윳값이 모두 실수이면 성분마다 전환이 n − 1 번을 넘지 않는다. 원점으로 갈 때는 부호를 따르는 제어가 거꾸로 시간최적이다.
requires: [existence-of-time-optimal-controls, compactness-of-bounded-reachable-sets, bang-bang-principle, reachable-set-with-bounded-controls, reachable-set-and-controllability, kalman-rank-condition, linear-control-system, derivative-of-matrix-exponential, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, cayley-hamilton-theorem, rolle-theorem]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "2.3.1 소절 The minimal time problem for linear control systems (pp.41–42), 식 (2.17) (p.41), Lemma 3 (p.42)"
    checked: original
    note: "출처는 폰트랴긴의 최대 원리를 써서 식 (2.17)(p.41)을 얻는다. 이 항목의 (1)은 최대 원리를 쓰지 않고 도달집합의 가장자리 점에 대한 정리에서 얻는다. 전환의 횟수는 출처의 Lemma 3(p.42)이고, 증명은 연습문제로 남겨져 있다. 같은 Lemma 는 고윳값의 허수부가 모두 0 이 아니면 전환이 얼마든지 많은 최소 시간 제어가 있다고도 적는데, 반례 '고윳값이 실수가 아니면 (3)은 성립하지 않는다'가 그런 계이다. 출처는 m = 1 인 경우와, m = 2 이고 값이 정사각형 [−1, 1]² 에 드는 경우의 부호 법칙을 적는다. 이 항목은 성분마다 제어가능하다는 가정을 두어 m 이 1 보다 큰 경우의 전환 횟수도 다룬다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§11.5, 최소 시간 문제 (p.218)"
    checked: original
    note: "출처는 A 의 고윳값이 서로 다른 음의 실수일 때 전환이 n − 1 번을 넘지 않는다고 적는다. 이 항목의 (3)은 고윳값이 실수이기만 하면 되고, 겹쳐도 되고 음수가 아니어도 된다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 열이 $b_1, \dots, b_m$인 $n \times m$ 실행렬이며 $x_0, x_1 \in \mathbb{R}^n$이다. 제어계는 $x' = Ax + Bu$이다. 유계 제어는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 것, 전환함수와 $\operatorname{sgn}$은 [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 것, 뱅뱅 제어와 전환은 [[bang-bang-principle|뱅뱅 원리]]의 것, 최소 시간과 시간최적 제어는 [[existence-of-time-optimal-controls|시간최적 제어의 존재]]의 것이다. $e^{tA}$는 $\exp(tA)$이다. $\eta \in \mathbb{R}^n$과 $T > 0$에 대한 전환함수는
$$
\varphi_i(s) = \langle \eta, e^{(T - s)A}b_i \rangle
$$
이다. $[0, T]$ 위의 유계 제어 $u$에 대하여, $\varphi_i$가 $[0, T]$에서 늘 $0$은 아닌 모든 $i$에서 유한 개의 시각을 빼고 $u_i(s) = \operatorname{sgn} \varphi_i(s)$이면 "$u$가 $\eta$의 부호를 따른다"고 하자. 다음이 성립한다.

1. (필요조건) $(A, B)$가 [[reachable-set-and-controllability|제어가능]]하고 $x_0 \ne x_1$이며 $u$가 $x_0$에서 $x_1$로 가는 시간최적 제어이고 최소 시간이 $T$라 하자. 그러면 $\eta \in \mathbb{R}^n$, $\eta \ne 0$이 있어 $u$가 $\eta$의 부호를 따르고, $\varphi_1, \dots, \varphi_m$ 가운데 적어도 하나는 늘 $0$이 아니다.
2. (하나뿐인 경우) 모든 $i \in \{1, \dots, m\}$에서 $(A, b_i)$가 제어가능하고 $x_0 \ne x_1$이라 하자. $x_0$에서 $x_1$로 가는 시간최적 제어가 있으면 그것은 뱅뱅 제어이고, 그런 제어는 유한 개의 시각에서의 값을 무시하면 하나뿐이다.
3. (전환의 횟수) (2)의 가정에 더하여 $A$의 복소수 고윳값이 모두 실수라 하자. 그러면 시간최적 제어의 각 성분의 전환은 $n - 1$개 이하이다.
4. (원점으로 갈 때의 충분조건) $T > 0$이고 $u$가 시간 $T$에 $x_0$을 $0$으로 보내는 유계 제어라 하자. $u$가 어떤 $\eta \in \mathbb{R}^n$의 부호를 따르고 $\varphi_1, \dots, \varphi_m$ 가운데 적어도 하나가 늘 $0$은 아니면, $T$는 $x_0$에서 $0$까지의 최소 시간이고 $u$는 시간최적 제어이다. $(A, B)$가 제어가능하지 않아도 된다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, $B$ a real $n \times m$ matrix with columns $b_1, \dots, b_m$, and $x_0, x_1 \in \mathbb{R}^n$. The control system is $x' = Ax + Bu$. Bounded controls are those of the entry on reachable sets with bounded controls; switching functions and $\operatorname{sgn}$ those of the entry on compactness of reachable sets; bang-bang controls and switchings those of the bang-bang principle; minimal time and time-optimal controls those of the entry on existence of time-optimal controls. We write $e^{tA}$ for $\exp(tA)$. The switching functions for $\eta \in \mathbb{R}^n$ and $T > 0$ are
$$
\varphi_i(s) = \langle \eta, e^{(T - s)A}b_i \rangle.
$$
For a bounded control $u$ on $[0, T]$, let us say that "$u$ follows the signs of $\eta$" if, for every $i$ such that $\varphi_i$ does not vanish identically on $[0, T]$, $u_i(s) = \operatorname{sgn} \varphi_i(s)$ except at finitely many times. The following hold.

1. (Necessary condition) Let $(A, B)$ be controllable, $x_0 \ne x_1$, $u$ a time-optimal control from $x_0$ to $x_1$, and $T$ the minimal time. Then there is $\eta \in \mathbb{R}^n$, $\eta \ne 0$, such that $u$ follows the signs of $\eta$, and at least one of $\varphi_1, \dots, \varphi_m$ does not vanish identically.
2. (Uniqueness) Suppose that $(A, b_i)$ is controllable for every $i \in \{1, \dots, m\}$ and that $x_0 \ne x_1$. If there is a time-optimal control from $x_0$ to $x_1$, it is a bang-bang control, and it is unique up to its values at finitely many times.
3. (Number of switchings) In addition to the assumptions of (2), let all complex eigenvalues of $A$ be real. Then each component of a time-optimal control has at most $n - 1$ switchings.
4. (Sufficient condition when going to the origin) Let $T > 0$ and let $u$ be a bounded control steering $x_0$ to $0$ in time $T$. If $u$ follows the signs of some $\eta \in \mathbb{R}^n$ and at least one of $\varphi_1, \dots, \varphi_m$ does not vanish identically, then $T$ is the minimal time from $x_0$ to $0$, and $u$ is a time-optimal control. Here $(A, B)$ need not be controllable.
:::

## 직관

최소 시간 $T$에 도착했다면, 목표는 $T$에 겨우 닿은 것입니다. 조금이라도 여유가 있었다면 시간을 조금 줄여도 닿았을 것이기 때문입니다. 겨우 닿는 점은 갈 수 있는 곳의 가장자리에 있고, 가장자리로 가려면 어떤 방향 $\eta$로 처음부터 끝까지 전력을 다해야 합니다. "전력을 다한다"가 곧 "부호를 따른다"입니다.

그래서 무한히 많은 제어 가운데서 찾는 문제가 벡터 $\eta$ 하나를 찾는 문제로 줄어듭니다. (3)의 상황에서는 더 간단해집니다. 전환함수의 부호가 바뀌는 횟수에 한계가 있으므로, 전환하는 시각 몇 개만 찾으면 됩니다.

(4)는 거꾸로 가는 길입니다. 원점으로 보내는 제어를 하나 찾았고 그것이 어떤 $\eta$의 부호를 따른다면, 더 빠른 방법이 있는지 다시 걱정할 필요가 없습니다. 더 빨리 도착했다면 남는 시간에 제어를 $0$으로 두고 원점에서 쉴 수 있는데, 쉬는 것은 전력을 다하는 것이 아니기 때문입니다.

## 증명

:::idea
(1)은 목표가 가장자리에 있음을 보이는 것이다. 안쪽에 있으면 시간을 조금 줄여도 닿는다. (2)는 제어가능성이 전환함수가 늘 $0$이 되는 것을 막는다는 것이고, (3)은 $\bigl(\tfrac{d}{dr} - \mu\bigr)$ 꼴의 일을 거듭하며 롤의 정리로 영점을 세는 것이다. (4)는 일찍 도착한 제어에 $0$을 이어 붙여 등호 조건과 견준다.
:::

:::hint
(3)에서는 $f' - \mu f = e^{\mu r}\bigl(e^{-\mu r}f\bigr)'$을 쓰세요. $f$의 영점이 $k$개이면 $f' - \mu f$의 영점은 적어도 $k - 1$개입니다.
:::

:::hint
(4)에서 더 짧은 시간 $S$에 도착하는 유계 제어 $w$가 있다고 하고, $[S, T]$에서 $w = 0$으로 늘리세요. $w$도 시간 $T$에 $x_0$을 $0$으로 보냅니다.
:::

:::proof
"경계 (n)"은 [[compactness-of-bounded-reachable-sets|도달집합의 콤팩트성과 경계의 제어]]의 번호이다. $\mathsf{K}_T$는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]이고, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이다.

**(1)** $(A, B)$가 제어가능하므로 $\mathcal{R} = \mathbb{R}^n$이다. $y = x_1 - e^{TA}x_0$이라 하면 $y \in \mathsf{K}_T$이다. $y$가 $\mathcal{R}$에서 본 $\mathsf{K}_T$의 안쪽 점이라 하고 경계 (6)의 $\delta > 0$을 잡자. $S$에서의 값이 $x_1 - e^{SA}x_0$인 함수는 연속이므로([[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (2)), $0 < S < T$이고 $T - \delta \le S$이며 $\lVert x_1 - e^{SA}x_0 - y \rVert < \delta$인 $S$가 있다. 그러면 $x_1 - e^{SA}x_0 \in \mathsf{K}_S$이고, 이것은 $T$가 최소 시간이라는 것에 어긋난다. 따라서 $y$는 가장자리 점이고, 경계 (5)에 의해 $\eta \ne 0$이 있어 전환함수 가운데 적어도 하나는 늘 $0$이 아니며 $y$를 주는 모든 유계 제어가 $\eta$의 부호를 따른다. $u$는 $y$를 주는 유계 제어이다([[linear-control-system|선형 제어계]]의 (1)).

**(2)** $(A, b_1)$이 제어가능하면 도달가능한 부분공간이 더 작지 않으므로 $(A, B)$도 제어가능하다. 실제로 둘째 이후의 성분이 $0$인 제어만 써도 $\mathbb{R}^n$의 모든 점에 갈 수 있다. (1)의 $\eta \ne 0$을 잡자. $i \in \{1, \dots, m\}$이라 하고 경계 (1)을 열이 $b_i$ 하나인 행렬에 쓰면, $(A, b_i)$의 도달가능한 부분공간이 $\mathbb{R}^n$이고 $(\mathbb{R}^n)^\perp = \{0\}$이므로 $\varphi_i$는 늘 $0$이 아니다. 따라서 모든 $i$에서 $\varphi_i$는 영점이 유한 개이고, 유한 개의 시각을 빼고 $u_i = \operatorname{sgn} \varphi_i$이다. 그러므로 $u$는 뱅뱅 제어이다.

$u$와 $w$가 둘 다 시간최적 제어라 하자. 둘은 같은 점 $y = x_1 - e^{TA}x_0$을 준다. (1)의 증명에서 $\eta$는 $y$만으로 잡았으므로 $u$와 $w$가 같은 $\eta$의 부호를 따르고, 모든 $i$에서 유한 개의 시각을 빼고 $u_i = \operatorname{sgn} \varphi_i = w_i$이다.

**(3)** 다음을 보이면 된다. $\eta \in \mathbb{R}^n$, $b \in \mathbb{R}^n$이고 $\psi(r) = \langle \eta, e^{rA}b \rangle$($r \in \mathbb{R}$)가 늘 $0$은 아니면 $\psi$의 영점은 $\mathbb{R}$에서 $n - 1$개 이하이다. 이것을 $b = b_i$에 쓰면 $\varphi_i(s) = \psi(T - s)$의 영점이 $n - 1$개 이하이다. $u_i$는 유한 개의 시각을 빼고 $\operatorname{sgn} \varphi_i$이므로 $u_i$의 전환은 $\varphi_i$의 영점이고, (3)이 나온다.

$A$를 복소 행렬로 본 것에 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (1), (2)를 쓰면, 모든 실수 $t$에서 $\det(A - tI_n) = (-1)^n(t - \mu_1)\cdots(t - \mu_n)$이고 $\mu_1, \dots, \mu_n$은 $A$의 복소수 고윳값이다. 가정에 의해 $\mu_j$는 모두 실수이다. [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)에 의해
$$
(A - \mu_1I_n)\cdots(A - \mu_nI_n) = O
$$
이다. $f_0 = \psi$라 하고 $1 \le j \le n$에서
$$
\begin{aligned}
f_j(r) = \langle \eta,\ &(A - \mu_1I_n)\cdots \\
&(A - \mu_jI_n)e^{rA}b \rangle
\end{aligned}
$$
라 하자. $f_n$은 늘 $0$이다. $\tfrac{d}{dr}e^{rA} = Ae^{rA}$이고 $A - \mu_jI_n$들은 서로 교환하므로 $f_j = f_{j-1}' - \mu_jf_{j-1}$, 곧
$$
\bigl(e^{-\mu_jr}f_{j-1}(r)\bigr)' = e^{-\mu_jr}f_j(r)
$$
이다.

$0 \le j \le n$인 $j$에 대하여 "$f_j$는 늘 $0$이거나 영점이 $n - j - 1$개 이하이다"를 $j = n$에서 시작하여 $j$를 줄이며 보인다. $j = n$이면 $f_n$이 늘 $0$이다. $j \ge 1$이고 $f_j$에 대하여 성립한다고 하자. $f_j$가 늘 $0$이면 $e^{-\mu_jr}f_{j-1}(r)$는 상수이므로 $f_{j-1}$은 늘 $0$이거나 영점이 없다. $f_j$가 늘 $0$은 아니라 하자. $f_{j-1}$의 영점이 $n - j + 1$개 이상이면, 이웃한 영점 사이마다 $e^{-\mu_jr}f_{j-1}(r)$에 [[rolle-theorem|롤의 정리]]를 써서 $f_j$의 서로 다른 영점을 $n - j$개 얻는다. 이것은 귀납법의 가정에 어긋난다. 따라서 $f_{j-1}$의 영점은 $n - j = n - (j - 1) - 1$개 이하이다. $j = 0$인 경우가 원하는 것이다.

**(4)** $u$가 $0$으로 보내므로 $z = -e^{TA}x_0 = \int_0^T e^{(T-s)A}Bu(s)\,ds$이고, $u$가 $\eta$의 부호를 따르므로 경계 (2)에 의해 $\langle \eta, z \rangle = h_T(\eta)$이다. $x_0 = 0$이면 $z = 0$이므로 $h_T(\eta) = 0$이 되어 전환함수가 모두 늘 $0$이다. 이것은 가정에 어긋나므로 $x_0 \ne 0$이다.

$0 \le S < T$이고 $S \in \mathcal{T}(x_0, 0)$이라 하자. $x_0 \ne 0$이므로 $S > 0$이고, 시간 $S$에 $x_0$을 $0$으로 보내는 유계 제어 $w$가 있다. $(S, T]$에서 $w = 0$으로 늘리면, 상태는 $S$에서 $T$까지 $0$에 머물므로 늘린 $w$는 시간 $T$에 $x_0$을 $0$으로 보낸다. 따라서 $w$도 $z$를 주고 $\langle \eta, z \rangle = h_T(\eta)$이므로, 경계 (2)의 등호 조건에 의해 $w$도 $\eta$의 부호를 따른다. $\varphi_i$가 늘 $0$은 아닌 $i$를 잡으면 $\varphi_i$의 영점은 유한 개이므로 $(S, T]$에서 유한 개의 시각을 빼고 $|w_i| = |\operatorname{sgn} \varphi_i| = 1$이다. 이것은 $w_i = 0$에 어긋난다. 그러므로 $T$는 $\mathcal{T}(x_0, 0)$의 최솟값이고 $u$는 시간최적 제어이다.
:::

## 예시와 반례

:::example[전환이 많아야 하나인 계]
$x' = y$, $y' = u$에서는 $n = 2$이고 $A$의 고윳값은 $0$뿐이므로 (3)에 의해 시간최적 제어의 전환은 많아야 하나입니다. 상태가 셋인 $x' = y$, $y' = z$, $z' = u$에서는 많아야 둘입니다. 이때 전환함수는 이차 이하의 다항식이고, (3)은 그런 다항식의 영점이 많아야 둘이라는 말입니다.
:::

:::counterexample[고윳값이 실수가 아니면 (3)은 성립하지 않는다]
$x' = y$, $y' = -x + u$를 봅시다. $A$의 고윳값은 $\pm i$이고 $e^{rA}b_1 = (\sin r, \cos r)$입니다. $T = 3\pi$, $\eta = (1, 0)$으로 두면 $\varphi_1(s) = \sin(3\pi - s) = \sin s$입니다. $[0, 3\pi]$에서 $u = \operatorname{sgn}(\sin s)$는 $1$, $-1$, $1$의 차례로 값이 바뀌는 유계 제어입니다. 이 제어가 원점으로 보내는 출발점은
$$
\begin{aligned}
x_0 &= -\int_0^{3\pi} e^{-sA}b_1u(s)\,ds \\
&= \Bigl(\int_0^{3\pi} |\sin s|\,ds,\ 0\Bigr) = (6, 0)
\end{aligned}
$$
입니다. (4)에 의해 $(6, 0)$에서 원점까지의 최소 시간은 $3\pi$이고, 전환은 $\pi$와 $2\pi$의 둘입니다. $n - 1 = 1$보다 많습니다. 더 긴 $T$를 쓰면 전환을 얼마든지 늘릴 수 있습니다.
:::

:::counterexample[성분 하나로는 제어가능하지 않은 경우]
$A$가 $2 \times 2$ 영행렬이고 $B = I_2$이면 $(A, B)$는 제어가능하지만 $(A, b_1)$과 $(A, b_2)$는 제어가능하지 않습니다. $(-1, 0)$에서 원점까지의 최소 시간은 $1$이고, 시간최적 제어는 $u_1 = 1$이며 $\int_0^1 u_2 = 0$인 유계 제어 전부입니다. 하나로 정해지지 않고, $u_2 = 0$이면 뱅뱅 제어도 아닙니다. (1)은 성립합니다. $\eta = (1, 0)$이면 $\varphi_1 = 1$이고 $\varphi_2 = 0$이므로 $u_2$에는 아무 조건이 없습니다.
:::

:::counterexample[목표가 원점이 아니면 (4)는 성립하지 않는다]
$x' = x + u$에서 $2$에서 $3$으로 가는 경우를 봅시다. $u = -1$이면 $x(T) = e^T + 1$이므로 시간 $\ln 2$에 $3$에 도착합니다. $\eta = -1$의 전환함수는 $-e^{T - s} < 0$이므로 이 제어는 $\eta$의 부호를 따릅니다. 그러나 $u = 1$이면 $x(T) = 3e^T - 1$이므로 더 짧은 시간 $\ln(4/3)$에 도착합니다. 도착한 뒤 제어를 $0$으로 두어도 $3$에 머물지 않아 (4)의 증명이 통하지 않습니다.
:::

## 확인 질문

:::check[n = 1 이고 b₁ ≠ 0 이면 (3)은 무엇을 말하나요?]
전환이 $0$개라는 말입니다. 곧 시간최적 제어는 유한 개의 시각을 빼고 $1$이거나 $-1$인 상수입니다. $\varphi_1(s) = \eta b_1e^{(T-s)A}$의 부호가 바뀌지 않는 것과 같습니다.
:::

:::check[(4)에서 적어도 하나의 전환함수가 늘 0 이 아니라는 조건을 빼면 어떻게 되나요?]
$\eta = 0$이면 전환함수가 모두 늘 $0$이므로 모든 유계 제어가 $\eta$의 부호를 따릅니다. 조건을 빼면 원점으로 보내는 모든 유계 제어가 시간최적이라는 거짓말이 됩니다. 예를 들어 $x' = u$에서 $1$을 시간 $2$에 $0$으로 보내는 $u = -1/2$은 최소 시간 $1$을 이루지 못합니다.
:::
