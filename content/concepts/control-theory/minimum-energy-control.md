---
title: 최소 에너지 제어
title_en: Minimum-Energy Control
aliases: [최소 에너지, 최소 노름 제어, 제어의 에너지, 그람 행렬로 만든 제어, minimum energy control, minimum norm control, control energy, optimal steering]
kind: theorem
field: control-theory
msc: ["93B05", "49N05"]
level: undergrad
summary: 한 상태를 다른 상태로 보내는 제어 가운데 크기의 제곱의 적분이 가장 작은 것은 그람 행렬로 바로 적을 수 있고, 유한 개의 점을 빼면 하나뿐이다. 제어가능한 계에서 그 최솟값은 그람 행렬의 역행렬로 만든 이차형식의 값이고, 원점에서 출발할 때 시간을 늘리면 커지지 않는다.
requires: [linear-control-system, controllability-gramian, kalman-rank-condition, reachable-set-and-controllability, complex-matrix-exponential-laws, piecewise-c1-function]
proof: full
sources:
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Lemma 2.2, Proposition 2.1 (p.8), Proposition 2.3 (p.12)"
    checked: original
    note: "출처는 제어가능한 계에서 이 제어의 제곱적분이 가장 작고 등호가 거의 모든 곳에서 같을 때뿐임을 적는다. 이 항목은 제어가능하지 않아도 두 상태의 차가 도달집합에 들면 같은 결론이 성립하도록 그람 행렬의 역 대신 일차방정식의 해를 쓴다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.2절, Theorem 3의 증명과 Remark 8 (p.16)"
    checked: original
    note: "출처는 그람 행렬이 가역일 때 같은 꼴의 제어로 끝 상태에 닿는 것을 보이고, 그 제어가 제곱적분이 가장 작은 제어라는 것을 최대원리로 설명한다. 이 항목은 내적의 계산만으로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이며 $T$는 양수이다. $W_T$는 [[controllability-gramian|제어가능성 그람 행렬]]이고, $\mathcal{R}$은 [[kalman-rank-condition|칼만의 계수 조건]]의 도달가능한 부분공간, 제어가 상태를 보낸다는 말은 [[reachable-set-and-controllability|도달집합과 제어가능성]]의 것이다. $[0, T]$ 위의 제어 $u$에 대하여 $\int_0^T \lVert u(s) \rVert^2\,ds$를 $u$의 **에너지**(energy)라 한다.

$x_0$, $x_1 \in \mathbb{R}^n$이고 $d = x_1 - \exp(TA)x_0$이 $\mathcal{R}$에 든다고 하자. 도달집합과 제어가능성의 (2)에 의해 이것은 $x_1$이 $x_0$에서 시간 $T$에 도달가능하다는 것과 같다. 제어가능성 그람 행렬의 (2)에 의해 $W_T\zeta = d$인 $\zeta \in \mathbb{R}^n$이 있다. 그런 $\zeta$를 하나 잡고 $s \in [0, T]$에서
$$
\hat{u}(s) = B^T\exp((T - s)A^T)\zeta
$$
로 정한다.

다음이 성립한다.

1. (보내는 제어) $\hat{u}$은 $x_0$을 시간 $T$에 $x_1$로 보낸다. $\hat{u}$은 $\zeta$의 선택에 무관하다.
2. (에너지의 최솟값) $u$가 $x_0$을 시간 $T$에 $x_1$로 보내는 제어이면
   $$
   \begin{aligned}
   \int_0^T \lVert u(s) \rVert^2\,ds &\ge \int_0^T \lVert \hat{u}(s) \rVert^2\,ds \\
   &= \langle \zeta, d \rangle
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 유한 개의 점을 빼고 $u(s) = \hat{u}(s)$일 때이다.
3. (제어가능한 경우) $(A, B)$가 제어가능하면 $x_0$을 시간 $T$에 $x_1$로 보내는 제어의 에너지의 최솟값은 $\langle W_T^{-1}d, d \rangle$이다. $x_0 = 0$이면 이 최솟값 $\langle W_T^{-1}x_1, x_1 \rangle$은 $T$가 커질 때 커지지 않는다. 곧 $0 < T \le T'$이면 $\langle W_{T'}^{-1}x_1, x_1 \rangle \le \langle W_T^{-1}x_1, x_1 \rangle$이다.
:::

:::english
Let $(A, B)$ be a linear control system and $T > 0$. Write $W_T$ for the controllability Gramian and $\mathcal{R}$ for the reachable subspace. The **energy** of a control $u$ on $[0, T]$ is $\int_0^T \lVert u(s) \rVert^2\,ds$. Let $x_0, x_1 \in \mathbb{R}^n$ be such that $d = x_1 - \exp(TA)x_0$ lies in $\mathcal{R}$; equivalently, $x_1$ is reachable from $x_0$ in time $T$. Choose $\zeta$ with $W_T\zeta = d$ and put $\hat{u}(s) = B^T\exp((T - s)A^T)\zeta$ on $[0, T]$.

1. (A steering control) $\hat{u}$ steers $x_0$ to $x_1$ in time $T$, and it does not depend on the choice of $\zeta$.
2. (Least energy) If $u$ steers $x_0$ to $x_1$ in time $T$, then $\int_0^T \lVert u \rVert^2 \ge \int_0^T \lVert \hat{u} \rVert^2 = \langle \zeta, d \rangle$, with equality if and only if $u = \hat{u}$ off finitely many points.
3. (Controllable case) If $(A, B)$ is controllable, the least energy of a control steering $x_0$ to $x_1$ in time $T$ is $\langle W_T^{-1}d, d \rangle$. For $x_0 = 0$ this value does not increase with $T$: if $0 < T \le T'$ then $\langle W_{T'}^{-1}x_1, x_1 \rangle \le \langle W_T^{-1}x_1, x_1 \rangle$.
:::

## 직관

무거운 상자를 정해진 시간에 옆방으로 옮기는 방법은 여럿입니다. 처음에 세게 밀고 쉬어도 되고, 앞뒤로 흔들며 가도 됩니다. 도착하는 데 보탬이 되지 않는 움직임은 힘만 더 들게 합니다. 가장 힘이 덜 드는 방법은 그런 군더더기가 하나도 없는 방법입니다.

수학으로는 이것이 직교입니다. 두 제어가 같은 곳에 닿는다면 그 차는 원점에서 원점으로 돌아오는 제어입니다. $\hat{u}$은 그런 모든 제어와 직교하도록 만들어져 있습니다. 그래서 다른 제어의 에너지는 피타고라스 정리에 따라 $\hat{u}$의 에너지에 군더더기의 에너지를 더한 것이 됩니다.

원점에서 출발할 때 시간이 넉넉하면 힘이 덜 드는 까닭도 분명합니다. 남는 시간에는 원점에서 가만히 기다리면 되기 때문입니다. 출발하는 곳이 원점이 아니면 기다리는 동안 상태가 저절로 흘러가므로 이 말은 성립하지 않을 수 있습니다.

## 증명

:::idea
$x_0$을 $x_1$로 보내는 두 제어의 차 $w$는 $\int_0^T \exp((T - s)A)Bw(s)\,ds = 0$을 만족한다. 이 식과 $\zeta$의 내적을 취하면 $\hat{u}$과 $w$가 직교한다.
:::

:::hint
$\int_0^T \langle \hat{u}(s), w(s) \rangle\,ds$를 계산해 보라.
:::

:::proof
"계 (n)"은 [[linear-control-system|선형 제어계]]의 번호, "그람 (n)"은 제어가능성 그람 행렬의 번호이다. $\exp(sA)^T = \exp(sA^T)$이다([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (3)).

**(1)** 계 (6)의 (iv)에 의해
$$
\begin{aligned}
&\int_0^T \exp((T - s)A)B\hat{u}(s)\,ds \\
&= \int_0^T \exp(sA)BB^T\exp(sA^T)\zeta\,ds \\
&= W_T\zeta = d
\end{aligned}
$$
이므로 계 (1)에 의해 $\hat{u}$의 끝 상태는 $\exp(TA)x_0 + d = x_1$이다. $W_T\zeta' = d$이기도 하면 $W_T(\zeta - \zeta') = 0$이고, 그람 (1)에 의해 모든 $s \in [0, T]$에서 $B^T\exp((T - s)A^T)(\zeta - \zeta') = 0$이다.

**(2)** $w = u - \hat{u}$이라 하면 $w$는 제어이고, 계 (1)에서 두 끝 상태를 빼면 $\int_0^T \exp((T - s)A)Bw(s)\,ds = 0$이다. 계 (6)의 (ii)에 의해
$$
\begin{aligned}
&\int_0^T \langle \hat{u}(s), w(s) \rangle\,ds \\
&= \int_0^T \langle \zeta, \exp((T - s)A)Bw(s) \rangle\,ds \\
&= 0
\end{aligned}
$$
이다. 같은 계산에 $w$ 대신 $\hat{u}$을 넣으면 (1)의 식에 의해 $\int_0^T \lVert \hat{u} \rVert^2 = \langle \zeta, d \rangle$이다. $\lVert u \rVert^2 = \lVert \hat{u} \rVert^2 + 2\langle \hat{u}, w \rangle + \lVert w \rVert^2$을 적분하면
$$
\begin{aligned}
&\int_0^T \lVert u(s) \rVert^2\,ds \\
&= \int_0^T \lVert \hat{u}(s) \rVert^2\,ds + \int_0^T \lVert w(s) \rVert^2\,ds
\end{aligned}
$$
이므로 부등식을 얻는다. 등호가 성립하면 $\int_0^T \lVert w \rVert^2 = 0$이고, [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)와 (1)의 (ii)에 의해 유한 개의 점을 빼고 $w = 0$이다. 거꾸로 유한 개의 점을 빼고 $u = \hat{u}$이면 두 적분은 같다.

**(3)** 제어가능하면 [[kalman-rank-condition|칼만의 계수 조건]]의 (2)와 그람 (3)에 의해 $W_T$는 가역이고 $\zeta = W_T^{-1}d$이므로 (1)과 (2)에서 최솟값은 $\langle W_T^{-1}d, d \rangle$이다. $x_0 = 0$이고 $T < T'$이라 하자. $0$을 시간 $T$에 $x_1$로 보내는 $\hat{u}$ 앞에 길이 $T' - T$인 구간의 제어 $0$을 이어 붙이면, 계 (4)에 의해 $0$을 시간 $T'$에 $x_1$로 보내는 제어가 되고 에너지는 그대로이다. 따라서 $T'$에서의 최솟값은 $T$에서의 최솟값 이하이다.
:::

## 예시와 반례

:::example[상수계수가 영행렬인 경우]
$A = O$, $B = I_n$이면 $W_T = TI_n$이므로 $\zeta = (x_1 - x_0)/T$이고 $\hat{u}(s) = (x_1 - x_0)/T$는 상수입니다. 곧장 고른 속도로 가는 것이 가장 힘이 덜 듭니다. 에너지는 $\lVert x_1 - x_0 \rVert^2 / T$입니다.
:::

:::example[제어가능하지 않아도 쓸 수 있다]
$x_1' = u$, $x_2' = u$에서 $x_0 = 0$, $x_1 = (1, 1)$이라 합시다. $W_T = T\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$는 가역이 아니지만 $W_T\zeta = (1, 1)$의 해는 $\zeta = (1/T, 0)$, $(0, 1/T)$처럼 많습니다. 어느 것을 써도 $\hat{u}(s) = \zeta_1 + \zeta_2 = 1/T$로 같고, 에너지도 $\langle \zeta, d \rangle = 1/T$로 같습니다.
:::

:::counterexample[출발점이 원점이 아니면 시간을 늘릴 때 에너지가 커질 수 있다]
$n = m = 1$이고 $x' = x + u$, $x_0 = 1$, $x_1 = 1$이라 합시다. $T$가 아주 작으면 거의 아무것도 하지 않아도 됩니다. 정확히는 $W_T = (\exp(2T) - 1)/2$, $d = 1 - \exp(T)$이므로 최솟값은
$$
\begin{aligned}
\frac{2(\exp(T) - 1)^2}{\exp(2T) - 1} = \frac{2(\exp(T) - 1)}{\exp(T) + 1}
\end{aligned}
$$
입니다. 이 값은 $T$가 커질수록 커지고 $2$에 가까워집니다. 가만히 두면 달아나는 상태를 붙들고 있어야 하기 때문입니다.
:::

## 확인 질문

:::check[$\hat{u}$은 끊길 수 있는가?]
끊기지 않습니다. $\hat{u}(s) = B^T\exp((T - s)A^T)\zeta$의 성분은 $s$의 연속미분가능한 함수입니다. 조각마다 연속인 제어를 모두 허락해도 에너지가 가장 작은 제어는 매끄럽습니다.
:::

:::check[에너지 대신 제어의 크기의 최댓값을 가장 작게 하는 제어도 $\hat{u}$인가?]
같지 않을 수 있습니다. 이중 적분기 $x_1' = x_2$, $x_2' = u$에서 $(0, 0)$을 시간 $1$에 $(1, 0)$으로 보낼 때 $\hat{u}(s) = 6 - 12s$이고 크기의 최댓값은 $6$입니다. 앞의 절반에 $4$, 뒤의 절반에 $-4$를 넣어도 $(1, 0)$에 닿고, 크기의 최댓값은 $4$입니다.
:::
