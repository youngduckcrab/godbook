---
title: 도달집합과 제어가능성
title_en: Reachable Set and Controllability
aliases: [도달집합, 도달가능, 제어가능, 제어가능성, 시간 T에 제어가능, 완전 제어가능, reachable set, attainable set, accessible set, controllability, controllable system, null controllability]
kind: definition
field: control-theory
msc: ["93B05", "93B03"]
level: undergrad
summary: 원점에서 출발해 정해진 시간 안에 닿을 수 있는 상태의 집합을 도달집합이라 하고, 어떤 상태에서든 어떤 상태로든 보낼 수 있는 계를 제어가능하다고 한다. 선형계의 도달집합은 부분공간이고 시간이 늘면 커지며, 모든 상태를 원점으로 보낼 수 있으면 이미 제어가능하다.
requires: [linear-control-system, subspace, properties-of-matrix-exponential]
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1장, Definition 2와 그 뒤의 도달집합(accessible set)의 정의 (p.8), Remark 6 (p.15)"
    checked: original
    note: "출처는 처음 상태 하나를 정해 놓고 제어가능성을 정의하며, 제어의 값에 제한이 있거나 비선형인 계도 함께 다룬다. 이 항목은 제어의 값에 제한이 없는 상수계수 선형계에서 모든 처음 상태에 대한 것을 정의로 삼는다. Remark 6은 시간을 늘려도 제어가능성이 유지된다는 (4)의 뒷부분에 해당한다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "2절, Definition 2.1 (p.4)"
    checked: original
    note: "출처의 제어는 제곱적분가능한 함수이고, 이 항목의 제어는 조각마다 연속인 함수이다. 제어가능한 계의 정의는 같은 꼴이다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "5.2절, Theorem 5.1 (p.93), Exercise 5.5.6 (p.103), Exercise 5.5.10 (p.104)"
    checked: original
    note: "출처의 제어도 조각마다 연속인 함수이다. Theorem 5.1 은 시각에 따라 변하는 계에서 제어가능한 것, 도달집합이 전체인 것, 모든 처음 상태를 원점으로 보낼 수 있는 것이 같다는 것이고, 증명은 Exercise 5.5.10 으로 남겨 두었다. 이 항목의 (3)이 상수계수에서의 그 증명이다. 닿은 상태에 머물 수 있는가 하는 확인 질문은 Exercise 5.5.6 의 (d)에서 묻는 것과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $(A, B)$는 $A$가 $n \times n$, $B$가 $n \times m$인 [[linear-control-system|선형 제어계]]이다. 제어, 궤적, 조각마다 연속인 곡선의 적분은 그 항목의 것이다. $T$는 양수이다.

**도달집합.** $x_0$, $x_1 \in \mathbb{R}^n$이라 하자. $x_0$에서 출발한, 곧 $x(0) = x_0$인 $[0, T]$ 위의 어떤 궤적 $x$가 $x(T) = x_1$을 만족하면 $x_1$이 $x_0$에서 **시간 $T$에 도달가능**하다고 하고, 그 제어가 $x_0$을 시간 $T$에 $x_1$로 **보낸다**고 한다. $0$에서 시간 $T$에 도달가능한 상태 전체의 집합
$$
\begin{aligned}
\mathcal{R}_T = \Bigl\{ &\int_0^T \exp((T - s)A)Bu(s)\,ds : \\
&\ u\text{는 } [0, T] \text{ 위의 제어} \Bigr\}
\end{aligned}
$$
를 $(A, B)$의 시간 $T$의 **도달집합**(reachable set)이라 한다. 두 집합이 같은 것은 선형 제어계의 (1)에 $x_0 = 0$을 넣은 것이다.

**제어가능성.** 모든 $x_0$, $x_1 \in \mathbb{R}^n$에 대하여 $x_1$이 $x_0$에서 시간 $T$에 도달가능하면 $(A, B)$가 **시간 $T$에 제어가능**하다고 한다. 어떤 양수 $T$에 대하여 시간 $T$에 제어가능하면 $(A, B)$가 **제어가능**(controllable)하다고 한다.

다음이 성립한다. $S$는 양수이다.

1. (부분공간) $\mathcal{R}_T$는 $\mathbb{R}^n$의 [[subspace|부분공간]]이다.
2. (다른 처음 상태) $x_1$이 $x_0$에서 시간 $T$에 도달가능한 것은 정확히 $x_1 - \exp(TA)x_0 \in \mathcal{R}_T$일 때이다.
3. (제어가능할 조건) 다음 셋은 서로 같다. (i) $(A, B)$는 시간 $T$에 제어가능하다. (ii) $\mathcal{R}_T = \mathbb{R}^n$이다. (iii) 모든 $x_0 \in \mathbb{R}^n$을 시간 $T$에 $0$으로 보낼 수 있다.
4. (시간을 늘리기) $S \le T$이면 $\mathcal{R}_S \subseteq \mathcal{R}_T$이다. 따라서 시간 $S$에 제어가능하면 시간 $T$에도 제어가능하다.
:::

:::english
Let $(A, B)$ be a linear control system with $A$ of size $n \times n$ and $B$ of size $n \times m$, and let $T > 0$.

A state $x_1$ is **reachable** from $x_0$ in time $T$ if some trajectory on $[0, T]$ has $x(0) = x_0$ and $x(T) = x_1$; its control is said to steer $x_0$ to $x_1$ in time $T$. The **reachable set** in time $T$ is the set $\mathcal{R}_T$ of states reachable from $0$, that is, of all $\int_0^T \exp((T - s)A)Bu(s)\,ds$ with $u$ a control on $[0, T]$. The system is **controllable in time $T$** if every state is reachable from every state in time $T$, and **controllable** if this holds for some $T > 0$.

1. (Subspace) $\mathcal{R}_T$ is a subspace of $\mathbb{R}^n$.
2. (Other initial states) $x_1$ is reachable from $x_0$ in time $T$ if and only if $x_1 - \exp(TA)x_0 \in \mathcal{R}_T$.
3. (Conditions for controllability) The following are equivalent: (i) $(A, B)$ is controllable in time $T$; (ii) $\mathcal{R}_T = \mathbb{R}^n$; (iii) every $x_0$ can be steered to $0$ in time $T$.
4. (Longer times) If $0 < S \le T$ then $\mathcal{R}_S \subseteq \mathcal{R}_T$. Hence controllability in time $S$ implies controllability in time $T$.
:::

## 직관

버스가 다니는 도시를 떠올려 봅시다. 버스만 타고 한 시간 안에 갈 수 있는 곳을 지도에 칠하면 그것이 도달집합입니다. 어느 정류장에서 타든 어느 정류장으로든 갈 수 있으면 그 도시의 버스 노선은 제어가능합니다. 버스가 북쪽과 남쪽으로만 다니면 동쪽의 동네는 아무리 오래 타도 닿지 못합니다.

선형계에서는 사정이 훨씬 단순합니다. 두 제어를 더하면 닿는 곳도 더해지고 제어를 몇 배 하면 닿는 곳도 그만큼 배가 되므로, 도달집합은 울퉁불퉁한 영역이 아니라 원점을 지나는 부분공간입니다. 어느 한 방향으로 조금이라도 갈 수 있으면 그 방향으로는 얼마든지 멀리 갈 수 있습니다. 제어의 크기에 제한을 두지 않았기 때문입니다.

(3)은 "어디든 갈 수 있다"와 "집으로 돌아올 수 있다"가 같다는 말입니다. 원점으로 보내는 것만 살펴도 되는 까닭은, 가만히 둔 계의 움직임 $\exp(TA)$가 가역이어서 $x_0$가 모든 상태를 지나면 $\exp(TA)x_0$도 모든 상태를 지나기 때문입니다.

## 성질의 증명

:::idea
해의 공식에서 처음 상태의 항과 제어의 항을 나눈다. 시간을 늘릴 때는 처음 얼마 동안 제어를 $0$으로 두고 원점에서 기다린다.
:::

:::proof
**(1)** $u = 0$이면 적분은 $0$이므로 $0 \in \mathcal{R}_T$이다. 제어 $u$, $v$와 실수 $\alpha$에 대하여 $\alpha u + v$도 제어이고, [[linear-control-system|선형 제어계]]의 (3)에 의해 $0$에서 출발한 그 궤적의 끝 상태는 두 끝 상태의 같은 결합이다.

**(2)** 선형 제어계의 (1)에 의해 $x_0$에서 출발한 $u$의 궤적은 $x(T) = \exp(TA)x_0 + \int_0^T \exp((T - s)A)Bu(s)\,ds$를 만족한다. 따라서 $x(T) = x_1$인 $u$가 있는 것은 정확히 $x_1 - \exp(TA)x_0 \in \mathcal{R}_T$일 때이다.

**(3)** (i)이 성립하면 (iii)이 성립한다. (iii)이 성립하면 (2)에 의해 모든 $x_0$에서 $-\exp(TA)x_0 \in \mathcal{R}_T$이다. [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)에 의해 $\exp(TA)$는 가역이므로, $w \in \mathbb{R}^n$마다 $x_0 = -\exp(TA)^{-1}w$로 두면 $w \in \mathcal{R}_T$이다. 곧 (ii)이다. (ii)가 성립하면 (2)의 조건이 모든 $x_0$, $x_1$에서 성립하므로 (i)이다.

**(4)** $S = T$이면 분명하므로 $S < T$라 하자. $w \in \mathcal{R}_S$이고 $u$가 $0$을 시간 $S$에 $w$로 보내는 제어라 하자. $[0, T - S)$에서 $0$이고 $(T - S, T]$에서 $u(t - (T - S))$인 제어를 $v$라 하자. $0$에서 출발한 $v$의 궤적은 $[0, T - S]$에서 $0$이고, 그 뒤에는 선형 제어계의 (4)의 (i)과 (iii)에 의해 $0$에서 출발한 $u$의 궤적을 $T - S$만큼 늦춘 것이다. 따라서 $v$는 $0$을 시간 $T$에 $w$로 보낸다. 뒤의 문장은 (3)에서 나온다.
:::

## 예시와 반례

:::example[상태가 하나인 계]
$n = m = 1$이고 $A = (a)$, $B = (b)$라 합시다. $b = 0$이면 모든 $T$에서 $\mathcal{R}_T = \{0\}$입니다. $b \ne 0$이면 상수 제어 $u = \gamma$에 대하여 끝 상태는 $\gamma b\int_0^T \exp((T - s)a)\,ds$이고 적분은 양수이므로, $\gamma$를 움직이면 모든 실수가 나옵니다. 곧 $\mathcal{R}_T = \mathbb{R}^1$이고 계는 모든 시간에 제어가능합니다.
:::

:::example[부분공간만 채우는 도달집합]
$x_1' = u$, $x_2' = u$인 계는 $0$에서 출발하면 언제나 $x_1(t) = x_2(t)$입니다. $\mathcal{R}_T$는 $(1, 1)$이 생성하는 직선입니다. $(1, 0)$은 원점에서 도달가능하지 않습니다. 그러나 $(3, 2)$에서 출발하면 $x_1 - x_2 = 1$이 유지되므로 $(1, 0)$에 닿을 수 있습니다. (2)에서 $(1, 0) - (3, 2) = (-2, -2) \in \mathcal{R}_T$인 것과 맞습니다.
:::

:::counterexample[원점으로 가는 상태가 하나 있다고 제어가능하지는 않다]
위의 예에서 $(1, 1)$은 시간 $1$에 제어 $u = -1$로 원점에 갑니다. 그러나 $(1, 0)$은 $x_1 - x_2 = 1$이 유지되므로 원점으로 보낼 수 없습니다. (3)의 (iii)은 모든 상태를 보낼 수 있을 것을 요구합니다.
:::

## 확인 질문

:::check[시간 $T$에 닿은 뒤 그 상태에 머물 수 있는가?]
언제나 그런 것은 아닙니다. 도달가능하다는 말은 시각 $T$의 상태만 정합니다. 이중 적분기 $x_1' = x_2$, $x_2' = u$에서 속도가 $0$이 아닌 상태 $(0, 1)$에 닿을 수는 있지만, 그 순간 자리는 이미 변하고 있으므로 머물 수 없습니다. 상태 $x_1$에 머물려면 $Ax_1 + Bu = 0$인 $u \in \mathbb{R}^m$이 있어야 합니다.
:::

:::check[$m = n$이고 $B$가 가역이면 얼마나 빨리 제어가능한가?]
모든 양수 $T$에서 제어가능합니다. $x_0$과 $x_1$을 잇는 선분을 고른 속도로 지나는 곡선 $x(t) = x_0 + \tfrac{t}{T}(x_1 - x_0)$를 잡고 $u(t) = B^{-1}\bigl(x'(t) - Ax(t)\bigr)$로 두면 $x$가 이 제어의 궤적입니다.
:::
