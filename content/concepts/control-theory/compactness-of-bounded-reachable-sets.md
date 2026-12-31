---
title: 도달집합의 콤팩트성과 경계의 제어
title_en: Compactness of Bounded Reachable Sets and Controls at the Boundary
aliases: [전환함수, 유계 제어의 도달집합의 콤팩트성, switching function, compactness of the accessible set, extremal control]
kind: theorem
field: control-theory
msc: ["93B03", "49J15"]
level: undergrad
summary: 유계 제어의 도달집합은 콤팩트이다. 이 집합에서 한 방향으로 가장 먼 점은 전환함수의 부호를 제어로 써서 얻고, 도달가능한 부분공간 안에서 볼 때 가장자리에 있는 점으로 보내는 제어는 전환함수가 항등적으로 0 이 아닌 성분에서 그 부호로 정해진다.
requires: [reachable-set-with-bounded-controls, kalman-rank-condition, controllability-gramian, piecewise-c1-function, derivative-of-matrix-exponential, properties-of-matrix-exponential, uniqueness-of-power-series-coefficients, supporting-hyperplane-theorem, closed-convex-set-is-intersection-of-half-spaces, projection-onto-a-closed-convex-set, orthogonal-complement, heine-borel-in-rn, extreme-value-theorem, intermediate-value-theorem, interior-and-closure, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.3 소절 Geometry of accessible sets, Theorem 5 와 그 증명 (pp.18–19)"
    checked: original
    note: "출처 Theorem 5(p.18)의 콤팩트성은 제어가 L^∞ 함수인 경우이고, 증명은 L² 의 유계 집합의 약한 콤팩트성을 쓴다. 조각마다 연속인 제어의 모임에는 그 논법을 그대로 옮길 수 없으므로 이 항목은 0 이 아닌 열의 개수에 대한 귀납법으로 증명한다. 적분에서 부호를 제어로 고르는 (2)의 계산은 최대 원리의 선형인 경우에 해당한다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "§11.5, Theorem 11.4 (pp.217–218), 최소 시간 문제의 풀이 (p.218)"
    checked: original
    note: "출처는 최소 시간 문제에서 최대 원리로 제어가 전환함수의 부호가 됨을 보인다(p.218). 이 항목의 (2)와 (5)는 같은 부호 법칙을 도달집합의 가장자리에 대한 진술로 적고 받침 초평면 정리로 증명한 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $A$는 $n \times n$ 실행렬, $B$는 열이 $b_1, \dots, b_m$인 $n \times m$ 실행렬이다. 유계 제어와 그 도달집합 $\mathsf{K}_T$는 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 것이고, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간이다. $e^{tA}$는 $\exp(tA)$이고, $\langle \cdot, \cdot \rangle$와 $\lVert \cdot \rVert$는 $\mathbb{R}^n$의 표준내적과 노름이다. 실수 $t$에 대하여 $\operatorname{sgn} t$는 $t > 0$이면 $1$, $t = 0$이면 $0$, $t < 0$이면 $-1$이다.

**전환함수.** $T > 0$이고 $\eta \in \mathbb{R}^n$이라 하자. $0 \le s \le T$에서
$$
\varphi_i(s) = \langle \eta, e^{(T - s)A}b_i \rangle
$$
로 정한 함수 $\varphi_1, \dots, \varphi_m$을 $\eta$와 $T$에 대한 **전환함수**(switching function)라 한다. 또
$$
\begin{aligned}
h_T(\eta) &= \sum_{i=1}^{m} \int_0^T |\varphi_i(s)|\,ds, \\
h_0(\eta) &= 0
\end{aligned}
$$
으로 정한다.

**가장자리의 점.** $x \in \mathsf{K}_T$라 하자. $\lVert z - x \rVert < \delta$인 모든 $z \in \mathcal{R}$이 $\mathsf{K}_T$에 드는 $\delta > 0$이 있으면 $x$를 **$\mathcal{R}$에서 본 $\mathsf{K}_T$의 안쪽 점**이라 하고, 없으면 **$\mathcal{R}$에서 본 $\mathsf{K}_T$의 가장자리 점**이라 한다. 다음이 성립한다. (1), (2), (5), (6)에서 $T > 0$이고, (3), (4)에서 $T \ge 0$이다.

1. (전환함수의 영점) 각 $\varphi_i$는 $[0, T]$에서 늘 $0$이거나, $[0, T]$에서 영점이 유한 개이다. $\varphi_1, \dots, \varphi_m$이 모두 $[0, T]$에서 늘 $0$인 것은 정확히 $\eta \in \mathcal{R}^\perp$일 때이다.
2. (한 방향으로 가장 먼 점) $u$가 $[0, T]$ 위의 유계 제어이고 $x = \int_0^T e^{(T - s)A}Bu(s)\,ds$이면 $\langle \eta, x \rangle \le h_T(\eta)$이다. 등호가 성립하는 것은 정확히, $\varphi_i$가 늘 $0$은 아닌 모든 $i$에 대하여 유한 개의 시각을 빼고 $u_i(s) = \operatorname{sgn} \varphi_i(s)$일 때이다. $u_i = \operatorname{sgn} \varphi_i$($1 \le i \le m$)로 정한 $u$는 유계 제어이므로, $h_T(\eta)$는 $\mathsf{K}_T$에서 $\langle \eta, x \rangle$의 최댓값이다.
3. (콤팩트성) $\mathsf{K}_T$는 $\mathbb{R}^n$의 콤팩트 부분집합이다.
4. (판정) $x \in \mathbb{R}^n$이 $\mathsf{K}_T$에 드는 것은 정확히 모든 $\eta \in \mathbb{R}^n$에서 $\langle \eta, x \rangle \le h_T(\eta)$일 때이다.
5. (가장자리의 제어) $x \in \mathsf{K}_T$가 $\mathcal{R}$에서 본 $\mathsf{K}_T$의 가장자리 점인 것은 정확히 $\langle \eta, x \rangle = h_T(\eta)$인 $\eta \in \mathcal{R}$, $\eta \ne 0$이 있을 때이다. 그런 $\eta$의 전환함수 가운데 적어도 하나는 늘 $0$이 아니고, $x$를 주는 모든 유계 제어 $u$는 $\varphi_i$가 늘 $0$은 아닌 모든 $i$에서 유한 개의 시각을 빼고 $u_i(s) = \operatorname{sgn} \varphi_i(s)$를 만족한다.
6. (안쪽 점은 시간을 조금 줄여도 남는다) $x$가 $\mathcal{R}$에서 본 $\mathsf{K}_T$의 안쪽 점이면 $\delta > 0$이 있어, $S \ge 0$이고 $T - \delta \le S \le T$이며 $z \in \mathcal{R}$이고 $\lVert z - x \rVert < \delta$이면 $z \in \mathsf{K}_S$이다.
:::

:::english
Let $n$, $m$ be natural numbers, $A$ a real $n \times n$ matrix, and $B$ a real $n \times m$ matrix with columns $b_1, \dots, b_m$. Bounded controls and their reachable set $\mathsf{K}_T$ are those of the entry on reachable sets with bounded controls, and $\mathcal{R}$ is the reachable subspace of the Kalman rank condition. We write $e^{tA}$ for $\exp(tA)$; $\langle \cdot, \cdot \rangle$ and $\lVert \cdot \rVert$ are the standard inner product and norm of $\mathbb{R}^n$. For a real number $t$, $\operatorname{sgn} t$ is $1$ if $t > 0$, $0$ if $t = 0$, and $-1$ if $t < 0$.

**Switching functions.** Let $T > 0$ and $\eta \in \mathbb{R}^n$. The functions $\varphi_1, \dots, \varphi_m$ given for $0 \le s \le T$ by
$$
\varphi_i(s) = \langle \eta, e^{(T - s)A}b_i \rangle
$$
are called the **switching functions** for $\eta$ and $T$. We also put
$$
\begin{aligned}
h_T(\eta) &= \sum_{i=1}^{m} \int_0^T |\varphi_i(s)|\,ds, \\
h_0(\eta) &= 0.
\end{aligned}
$$

**Edge points.** Let $x \in \mathsf{K}_T$. If there is $\delta > 0$ such that every $z \in \mathcal{R}$ with $\lVert z - x \rVert < \delta$ lies in $\mathsf{K}_T$, we call $x$ an **inner point of $\mathsf{K}_T$ seen in $\mathcal{R}$**; otherwise we call it an **edge point of $\mathsf{K}_T$ seen in $\mathcal{R}$**. The following hold, with $T > 0$ in (1), (2), (5), (6) and $T \ge 0$ in (3), (4).

1. (Zeros of switching functions) Each $\varphi_i$ either vanishes identically on $[0, T]$ or has finitely many zeros in $[0, T]$. All of $\varphi_1, \dots, \varphi_m$ vanish identically on $[0, T]$ if and only if $\eta \in \mathcal{R}^\perp$.
2. (The farthest point in a direction) If $u$ is a bounded control on $[0, T]$ and $x = \int_0^T e^{(T - s)A}Bu(s)\,ds$, then $\langle \eta, x \rangle \le h_T(\eta)$. Equality holds if and only if, for every $i$ such that $\varphi_i$ does not vanish identically, $u_i(s) = \operatorname{sgn} \varphi_i(s)$ except at finitely many times. The $u$ given by $u_i = \operatorname{sgn} \varphi_i$ ($1 \le i \le m$) is a bounded control, so $h_T(\eta)$ is the maximum of $\langle \eta, x \rangle$ on $\mathsf{K}_T$.
3. (Compactness) $\mathsf{K}_T$ is a compact subset of $\mathbb{R}^n$.
4. (Criterion) $x \in \mathbb{R}^n$ lies in $\mathsf{K}_T$ if and only if $\langle \eta, x \rangle \le h_T(\eta)$ for all $\eta \in \mathbb{R}^n$.
5. (Controls at the edge) $x \in \mathsf{K}_T$ is an edge point of $\mathsf{K}_T$ seen in $\mathcal{R}$ if and only if there is $\eta \in \mathcal{R}$, $\eta \ne 0$, with $\langle \eta, x \rangle = h_T(\eta)$. At least one switching function of such an $\eta$ does not vanish identically, and every bounded control $u$ giving $x$ satisfies $u_i(s) = \operatorname{sgn} \varphi_i(s)$ except at finitely many times, for every $i$ such that $\varphi_i$ does not vanish identically.
6. (Inner points survive a slightly shorter time) If $x$ is an inner point of $\mathsf{K}_T$ seen in $\mathcal{R}$, there is $\delta > 0$ such that $z \in \mathsf{K}_S$ whenever $S \ge 0$, $T - \delta \le S \le T$, $z \in \mathcal{R}$ and $\lVert z - x \rVert < \delta$.
:::

## 직관

방향 $\eta$를 하나 정하고 그쪽으로 되도록 멀리 가고 싶다고 합시다. 시각 $s$에 준 힘은 남은 시간 $T - s$ 동안 계의 움직임을 따라 옮겨진 뒤에 결과에 더해집니다. 그래서 시각 $s$에 $i$번째 손잡이를 $1$만큼 밀었을 때 $\eta$ 방향으로 얻는 것은 $\varphi_i(s)$입니다. 이 값이 양수이면 끝까지 밀고, 음수이면 끝까지 당기는 것이 가장 좋습니다. 중간 세기로 밀면 그만큼 손해입니다. 이것이 (2)이고, 힘의 방향을 바꿀 때를 $\varphi_i$의 부호가 정하므로 전환함수라고 부릅니다.

$\varphi_i$가 늘 $0$이면 그 손잡이는 $\eta$ 방향에 아무 영향을 주지 않습니다. 그 성분은 (2)와 (5)에서 정해지지 않습니다.

$\mathsf{K}_T$가 콤팩트라는 것은 "한없이 가까이 갈 수 있는 점에는 정확히 갈 수 있다"는 뜻입니다. 조각마다 연속인 제어들의 열이 조각마다 연속인 제어로 수렴한다는 보장은 없으므로, 이것은 저절로 얻어지지 않습니다. 증명은 갈 수 없는 점이 $\mathsf{K}_T$에 한없이 가까이 있다면 그 점이 어떤 방향으로 가장 먼 점이어야 하고, 그 방향의 부호 법칙이 제어를 거의 정해 버린다는 것을 씁니다.

## 증명

:::idea
전환함수의 영점이 유한 개인 것은 멱급수의 계수가 하나로 정해지는 것에서 나온다. 콤팩트성은 $0$이 아닌 열의 개수에 대한 귀납법으로 보인다. 폐포의 점 $p$가 $\mathsf{K}_T$에 들지 않으면 받침 초평면이 있어 $p$에 가까운 점을 주는 제어가 여러 성분에서 부호 제어에 가깝다. 그 성분들을 떼어 내면 열이 더 적은 문제가 남는다.
:::

:::hint
(1)에서는 $\langle \eta, e^{(r_0 + h)A}b_i \rangle$를 $h$의 멱급수로 보세요. 늘 $0$은 아닌 멱급수는 중심에 충분히 가까운 곳에서 중심 말고는 영점이 없습니다.
:::

:::hint
(3)과 (5)에서 받침 초평면을 $\mathsf{K}_T$가 아니라 $\{x + \zeta : x \in \mathsf{K}_T,\ \zeta \in \mathcal{R}^\perp\}$에 쓰면, 법선벡터가 $\mathcal{R}$에 들게 됩니다.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이고, "도달 (n)"은 [[reachable-set-with-bounded-controls|유계 제어의 도달집합]]의 번호이다.

**(1)** $\psi_i(r) = \langle \eta, e^{rA}b_i \rangle$($r \in \mathbb{R}$)라 하면 $\varphi_i(s) = \psi_i(T - s)$이다. $r_0 \in \mathbb{R}$이라 하자. [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (2)에 의해
$$
\psi_i(r_0 + h) = \langle \eta, e^{hA}e^{r_0A}b_i \rangle
$$
이고, [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (1)에 의해 오른쪽은 모든 실수 $h$에서 수렴하는 $h$의 멱급수의 합이다. 이 멱급수의 계수가 모두 $0$이면 $\psi_i$는 $\mathbb{R}$에서 늘 $0$이다. $0$이 아닌 계수가 있으면 [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (1)에 의해 $\psi_i(r_0 + h) = h^kg(h)$인 정수 $k \ge 0$과 $g(0) \ne 0$인 연속함수 $g$가 있다. 이때 $0$에 가까운 $h$에서 $g(h) \ne 0$이므로, $r_0$을 품고 $\psi_i$의 영점을 많아야 하나 갖는 열린구간이 있다.

따라서 $\psi_i$가 늘 $0$은 아니면, $\psi_i$의 영점을 많아야 하나 갖는 열린구간 전체가 $[0, T]$를 덮는다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $[0, T]$는 콤팩트이므로 그 가운데 유한 개가 $[0, T]$를 덮고, $[0, T]$에 있는 $\psi_i$의 영점은 유한 개이다. $\varphi_i$가 $[0, T]$에서 늘 $0$은 아니면 $\psi_i$도 늘 $0$은 아니므로 첫 문장이 증명되었다.

$W_T$를 [[controllability-gramian|제어가능성 그람 행렬]]이라 하자. 그 항목의 (1)과 (2)에 의해
$$
\begin{aligned}
\langle W_T\eta, \eta \rangle &= \int_0^T \lVert B^Te^{rA^T}\eta \rVert^2\,dr \\
&= \sum_{i=1}^{m} \int_0^T \psi_i(r)^2\,dr
\end{aligned}
$$
이고 $\operatorname{Col} W_T = \mathcal{R}$이다. 전환함수가 모두 늘 $0$이면 모든 $r \in [0, T]$에서 $B^Te^{rA^T}\eta = 0$이므로 $W_T\eta = 0$이고, 모든 $\zeta$에서 $\langle \eta, W_T\zeta \rangle = \langle W_T\eta, \zeta \rangle = 0$이므로 $\eta \in \mathcal{R}^\perp$이다. 거꾸로 $\eta \in \mathcal{R}^\perp$이면 $\langle W_T\eta, \eta \rangle = \langle \eta, W_T\eta \rangle = 0$이므로 위의 적분들이 모두 $0$이고, $\psi_i$는 연속이므로 조각 (4)에 의해 $[0, T]$에서 늘 $0$이다.

**(2)** $\varphi_i$가 늘 $0$이면 $\operatorname{sgn} \varphi_i$도 늘 $0$이다. 그렇지 않으면 (1)에 의해 영점이 유한 개이고, [[intermediate-value-theorem|사잇값 정리]]에 의해 이웃한 영점 사이에서 부호가 바뀌지 않으므로 $\operatorname{sgn} \varphi_i$는 조각마다 연속이다. 따라서 $u_i = \operatorname{sgn} \varphi_i$는 유계 제어를 정한다. 유계 제어 $u$와 그것이 주는 $x$에 대하여
$$
\begin{aligned}
&h_T(\eta) - \langle \eta, x \rangle \\
&\quad = \sum_{i=1}^{m} \int_0^T \bigl(|\varphi_i| - \varphi_iu_i\bigr)\,ds
\end{aligned}
$$
이다. 유한 개의 시각을 빼고 $|u_i| \le 1$이고 이때
$$
|\varphi_i| - \varphi_iu_i = |\varphi_i|\,|\operatorname{sgn} \varphi_i - u_i| \ge 0
$$
이다. ($\varphi_i > 0$이면 두 쪽이 $\varphi_i(1 - u_i)$이고, $\varphi_i < 0$이면 $|\varphi_i|(1 + u_i)$이며, $\varphi_i = 0$이면 $0$이다.) 그러므로 $\langle \eta, x \rangle \le h_T(\eta)$이다. 등호가 성립하면 $m$개의 적분이 모두 $0$이고, 조각 (4)에 의해 피적분함수는 유한 개의 시각을 빼고 $0$이다. $\varphi_i$가 늘 $0$은 아니면 영점이 유한 개이므로 유한 개의 시각을 빼고 $u_i = \operatorname{sgn} \varphi_i$이다. 거꾸로 이 조건이 성립하면 적분이 모두 $0$이므로 등호가 성립한다.

**보조 사실 (법선벡터).** $T > 0$이고 $p \in \mathcal{R}$이며, $\lVert z - p \rVert < \delta$인 모든 $z \in \mathcal{R}$이 $\mathsf{K}_T$에 드는 $\delta > 0$이 없다고 하자. 그러면 모든 $y \in \mathsf{K}_T$에서 $\langle \eta, y \rangle \le \langle \eta, p \rangle$인 $\eta \in \mathcal{R}$, $\eta \ne 0$이 있다. 이때 (2)에 의해 $h_T(\eta) \le \langle \eta, p \rangle$이다.

증명. $D = \{y + \zeta : y \in \mathsf{K}_T,\ \zeta \in \mathcal{R}^\perp\}$라 하자. 도달 (2)와 [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 $D$는 볼록이다. $z \in \mathcal{R} \cap D$이고 $z = y + \zeta$이면 $\zeta = z - y \in \mathcal{R} \cap \mathcal{R}^\perp = \{0\}$이므로 $z = y \in \mathsf{K}_T$이다. 따라서 $p$가 $D$의 내부에 들면 $p$를 중심으로 하는 어떤 열린 공과 $\mathcal{R}$의 교집합이 $\mathsf{K}_T$에 포함되어 가정에 어긋난다. 곧 $p \notin \operatorname{Int} D$이고, 받침 초평면 정리의 (2)에 의해 $\eta \ne 0$이 있어 모든 $y \in \mathsf{K}_T$, $\zeta \in \mathcal{R}^\perp$에서 $\langle \eta, y + \zeta \rangle \le \langle \eta, p \rangle$이다. $y = 0$으로 두고 $\zeta$를 $t\zeta$($t \in \mathbb{R}$)로 바꾸면 $t\langle \eta, \zeta \rangle$가 $t$에 대하여 위로 유계이므로 $\langle \eta, \zeta \rangle = 0$이다. 그러므로 $\eta \in (\mathcal{R}^\perp)^\perp = \mathcal{R}$이다([[orthogonal-complement|직교 여공간]]의 (5)). $\zeta = 0$으로 두면 원하는 부등식이다.

**(3)** $T = 0$이면 $\mathsf{K}_0 = \{0\}$이다. $T > 0$이라 하자. 도달 (2)에 의해 $\mathsf{K}_T$는 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 닫힌집합임을 보이면 된다. $A$와 $T$를 고정하고, $B$의 $0$이 아닌 열의 개수 $k$에 대한 귀납법을 쓴다. $k = 0$이면 $\mathsf{K}_T = \{0\}$이다. $k \ge 1$이고 $0$이 아닌 열이 $k$개보다 적은 행렬에 대해서는 성립한다고 하자.

$p \in \overline{\mathsf{K}_T}$이고 $p \notin \mathsf{K}_T$라 하자. $\mathcal{R}$은 $\mathsf{K}_T$를 포함하는 닫힌집합이므로([[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (4)) $p \in \mathcal{R}$이다. $p \notin \mathsf{K}_T$이므로 보조 사실의 가정이 성립하고, $h_T(\eta) \le \langle \eta, p \rangle$인 $\eta \in \mathcal{R}$, $\eta \ne 0$이 있다. $\eta$의 전환함수 $\varphi_i$에 대하여 $I$를 $\varphi_i$가 늘 $0$은 아닌 $i$ 전체의 집합이라 하자. $\eta \notin \mathcal{R}^\perp$이므로 (1)에 의해 $I \ne \emptyset$이다. $i \in I$이면 $b_i \ne 0$이다. $B_I$, $B'$을 도달 (6)의 행렬이라 하고
$$
q = \sum_{i \in I} \int_0^T \operatorname{sgn} \varphi_i(s)\,e^{(T - s)A}b_i\,ds
$$
라 하자. $q \in \mathsf{K}_T(A, B_I)$이다. 이제 $p - q \in \overline{\mathsf{K}_T(A, B')}$임을 보인다.

$c$를 $T_0 = T$에 대한 도달 (4)의 수라 하자. $0 < \tau < T$라 하자. $I$의 원소 $i$에 대한 $\varphi_i$의 영점은 모두 합하여 유한 개이므로, 이 영점들을 중심으로 하는 열린구간 유한 개를 길이의 합이 $\tau$ 이하가 되게 잡을 수 있다. $[0, T]$에서 이 구간들을 뺀 나머지 $E$는 유한 개의 닫힌구간(한 점일 수도 있다)의 합집합이고 공집합이 아니다. $E$에서 $|\varphi_i|$($i \in I$)는 연속이고 $0$이 아니므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 $\mu > 0$이 있어 모든 $s \in E$, $i \in I$에서 $|\varphi_i(s)| \ge \mu$이다.

$\varepsilon > 0$이라 하고 $\lVert x - p \rVert < \varepsilon$인 $x \in \mathsf{K}_T$와 $x$를 주는 유계 제어 $u$를 잡자. (2)의 계산과 $h_T(\eta) \le \langle \eta, p \rangle$, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\sum_{i \in I} \int_0^T |\varphi_i|\,|\operatorname{sgn} \varphi_i - u_i|\,ds \\
&\quad = h_T(\eta) - \langle \eta, x \rangle \\
&\quad \le \langle \eta, p - x \rangle \le \varepsilon\lVert \eta \rVert
\end{aligned}
$$
이다. 유한 개의 시각을 빼고 $|\operatorname{sgn} \varphi_i - u_i| \le 2$이므로, $i \in I$이면
$$
\begin{aligned}
&\int_0^T |\operatorname{sgn} \varphi_i - u_i|\,ds \\
&\quad \le 2\tau + \frac{\varepsilon\lVert \eta \rVert}{\mu}
\end{aligned}
$$
이다. $x = x_I + x'$으로 쓰자. $x_I$는 $u$와 $B_I$가 주는 점이고, $x'$은 $u$와 $B'$이 주는 $\mathsf{K}_T(A, B')$의 점이다. $\lVert e^{(T-s)A}b_i \rVert \le c$이므로
$$
\begin{aligned}
&\lVert (p - q) - x' \rVert \\
&\quad \le \lVert p - x \rVert + \lVert x_I - q \rVert \\
&\quad \le \varepsilon + cm\Bigl(2\tau + \frac{\varepsilon\lVert \eta \rVert}{\mu}\Bigr)
\end{aligned}
$$
이다. $\tau$를 먼저 작게 잡고, 그것으로 정해지는 $\mu$에 맞추어 $\varepsilon$을 작게 잡으면 오른쪽은 어떤 양수보다도 작게 할 수 있다. 따라서 $p - q \in \overline{\mathsf{K}_T(A, B')}$이다.

$I \ne \emptyset$이므로 $B'$의 $0$이 아닌 열은 $k$개보다 적고, 귀납법의 가정에 의해 $\mathsf{K}_T(A, B')$은 닫힌집합이다. 그러므로 $p - q \in \mathsf{K}_T(A, B')$이고 도달 (6)에 의해 $p = q + (p - q) \in \mathsf{K}_T$이다. 이것은 $p \notin \mathsf{K}_T$에 어긋난다. 따라서 $\mathsf{K}_T$는 닫힌집합이다.

**(4)** $\mathsf{K}_T$는 공집합이 아닌 닫힌 볼록집합이고, (2)와 $\mathsf{K}_0 = \{0\}$에 의해 모든 $\eta$에서 $\langle \eta, y \rangle$($y \in \mathsf{K}_T$)의 최댓값은 $h_T(\eta)$이다. 따라서 [[closed-convex-set-is-intersection-of-half-spaces|닫힌 볼록집합은 반공간의 교집합]]의 (2)가 (4)이다.

**(5)** $x$가 가장자리 점이면 보조 사실을 $p = x$에 써서 $h_T(\eta) \le \langle \eta, x \rangle$인 $\eta \in \mathcal{R}$, $\eta \ne 0$을 얻고, (2)에 의해 등호가 성립한다. 거꾸로 그런 $\eta$가 있으면 $t > 0$인 모든 $t$에서 $\langle \eta, x + t\eta \rangle > h_T(\eta)$이므로 $x + t\eta \in \mathcal{R}$은 $\mathsf{K}_T$에 들지 않는다. $t$를 $0$에 가깝게 잡으면 $x$는 안쪽 점이 아니다. $\eta \in \mathcal{R}$이고 $\eta \ne 0$이면 $\eta \notin \mathcal{R}^\perp$이므로 (1)에 의해 늘 $0$은 아닌 전환함수가 있다. 제어에 대한 주장은 (2)의 등호 조건이다.

**(6)** $\lVert z - x \rVert < \delta_0$인 모든 $z \in \mathcal{R}$이 $\mathsf{K}_T$에 드는 $\delta_0 > 0$을 잡고, $c$를 $T_0 = T$에 대한 도달 (4)의 수라 하자. $\delta > 0$을 $\delta \le \delta_0/2$이고 $c\delta \le \delta_0/2$가 되게 잡는다. $S \ge 0$, $T - \delta \le S \le T$, $z \in \mathcal{R}$, $\lVert z - x \rVert < \delta$라 하자. $\eta \in \mathcal{R}$, $\eta \ne 0$이면 $z + \tfrac{\delta_0}{2}\lVert \eta \rVert^{-1}\eta$는 $\mathcal{R}$에 들고 $x$와의 거리가 $\delta_0$보다 작으므로 $\mathsf{K}_T$에 든다. 따라서
$$
\begin{aligned}
&\langle \eta, z \rangle + \frac{\delta_0}{2}\lVert \eta \rVert \le h_T(\eta) \\
&\quad \le h_S(\eta) + c(T - S)\lVert \eta \rVert
\end{aligned}
$$
이다. 둘째 부등식은 도달 (4)에서 나온다. 곧 $\langle \eta, y \rangle = h_T(\eta)$인 $y \in \mathsf{K}_T$와 $\lVert y - y' \rVert \le c(T - S)$인 $y' \in \mathsf{K}_S$를 잡으면 $h_T(\eta) \le \langle \eta, y' \rangle + c(T - S)\lVert \eta \rVert$이다. $c(T - S) \le \delta_0/2$이므로 $\langle \eta, z \rangle \le h_S(\eta)$이다. $\eta = 0$이면 두 쪽이 $0$이다.

일반의 $\eta \in \mathbb{R}^n$은 $\eta = \eta_1 + \eta_2$($\eta_1 \in \mathcal{R}$, $\eta_2 \in \mathcal{R}^\perp$)로 쓴다(직교 여공간의 (3)). $z \in \mathcal{R}$이고 $\mathsf{K}_S \subseteq \mathcal{R}$이므로 $\langle \eta, z \rangle = \langle \eta_1, z \rangle$이고, $\mathsf{K}_S$에서의 최댓값도 $h_S(\eta) = h_S(\eta_1)$이다. 따라서 모든 $\eta$에서 $\langle \eta, z \rangle \le h_S(\eta)$이고 (4)에 의해 $z \in \mathsf{K}_S$이다.
:::

## 예시와 반례

:::example[이중 적분기의 도달집합]
$x' = y$, $y' = u$를 봅시다. 곧 $n = 2$, $m = 1$이고 $A$는 $A(x, y) = (y, 0)$인 행렬, $b_1 = (0, 1)$입니다. $e^{rA}b_1 = (r, 1)$이므로 $\eta = (\eta_1, \eta_2)$의 전환함수는 일차 이하의 함수 $\varphi_1(s) = \eta_1(T - s) + \eta_2$입니다. $\eta \ne 0$이면 $[0, T]$에서 부호가 많아야 한 번 바뀝니다.

따라서 $\mathsf{K}_T$의 가장자리 점은 $1$과 $-1$ 사이를 많아야 한 번 오가는 제어로 얻습니다. 시간을 뒤집은 꼴로 $0 \le r \le a$에서 $-1$, 그 뒤 $T$까지 $1$을 쓰면 $(T^2/2 - a^2,\ T - 2a)$에 도착합니다. 부호를 바꾼 것까지 모으면
$$
\begin{aligned}
\mathsf{K}_T = \Bigl\{(x, y) : {}&|y| \le T, \\
&x \le \tfrac{T^2}{2} - \tfrac{(T - y)^2}{4}, \\
&x \ge \tfrac{(T + y)^2}{4} - \tfrac{T^2}{2} \Bigr\}
\end{aligned}
$$
입니다. 두 포물선 조각이 $(T^2/2, T)$와 $(-T^2/2, -T)$에서 만나는 렌즈 모양입니다.
:::

:::example[정해지지 않는 성분]
$A$가 $2 \times 2$ 영행렬이고 $B = I_2$이면 $\mathsf{K}_T$는 꼭짓점이 $(\pm T, \pm T)$인 정사각형입니다. 변 위의 점 $(T, 0)$은 가장자리 점이고, 등호를 주는 $\eta$는 $(1, 0)$의 양의 상수배입니다. 전환함수는 $\varphi_1 = \eta_1 > 0$과 $\varphi_2 = 0$입니다. $u_1$은 유한 개의 시각을 빼고 $1$이어야 하지만, $u_2$는 $\int_0^T u_2 = 0$이기만 하면 됩니다. $u_2 = 0$도 되고, 앞 절반에 $1$, 뒤 절반에 $-1$을 써도 됩니다.
:::

:::counterexample[크기가 1 보다 작아야 한다고 하면]
$x' = u$에서 $|u(s)| \le 1$ 대신 $|u(s)| < 1$인 제어만 쓰면, 시간 $T > 0$에 원점에서 갈 수 있는 점은 열린구간 $(-T, T)$입니다. $T$에는 한없이 가까이 갈 수 있지만 닿지는 못합니다. 콤팩트성에는 제어의 값이 닫힌집합 $[-1, 1]$을 모두 가질 수 있다는 것이 필요합니다.
:::

## 확인 질문

:::check[η 가 𝓡 에 수직이면 (2)는 무엇을 말하나요?]
(1)에 의해 전환함수가 모두 늘 $0$이므로 $h_T(\eta) = 0$입니다. (2)는 모든 $x \in \mathsf{K}_T$에서 $\langle \eta, x \rangle = 0$이라는 말이고, 이것은 $\mathsf{K}_T \subseteq \mathcal{R}$에서 이미 나옵니다. 제어에 대한 조건은 하나도 없습니다. (5)에서 $\eta \in \mathcal{R}$을 요구하는 까닭이 이것입니다.
:::

:::check[x′ = −x + u 에서 1 − e^{−T} 로 보내는 유계 제어는 몇 가지인가요?]
$\mathsf{K}_T = [-(1 - e^{-T}), 1 - e^{-T}]$이므로 이 점은 가장자리 점입니다. $\eta = 1$의 전환함수는 $e^{-(T - s)} > 0$이므로 (5)에 의해 제어는 유한 개의 시각을 빼고 $1$입니다. 유한 개의 시각에서의 값을 무시하면 한 가지입니다.
:::
