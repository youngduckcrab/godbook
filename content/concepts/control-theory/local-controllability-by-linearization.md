---
title: 선형화와 국소 제어가능성
title_en: Local Controllability by Linearization
aliases: [국소 제어가능성, 선형화에 의한 제어가능성, local controllability, linear test for controllability]
kind: theorem
field: control-theory
msc: ["93B05", "93B18", "93C10"]
level: undergrad
summary: 비선형 제어계를 평형점에서 선형화한 것이 제어가능하면, 평형점에 가까운 두 상태는 평형점과 평형 입력을 거의 벗어나지 않으면서 정해진 시간에 이을 수 있다. 거꾸로는 성립하지 않는다.
requires: [linear-control-system, reachable-set-and-controllability, controllability-gramian, kalman-rank-condition, open-set-in-metric-space, continuously-differentiable-map, jacobian-matrix, differentiable-dependence-on-initial-values, continuous-dependence-on-initial-values, inverse-function-theorem, derivative-of-matrix-exponential, heine-borel-in-rn]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.2.1 소절, Theorem 6, Remark 13, p.21; Corollary 1, p.22; Example 6, pp.22–23"
    checked: original
    note: "출처는 임의의 궤적을 따라 선형화하고 제어들의 공간에서 음함수 정리를 쓰고, 평형점에서의 결과를 Corollary 1 로 얻는다. 이 항목의 정리는 Corollary 1 에 해당하며, 유한 개의 매개변수를 가진 제어만 써서 ℝ²ⁿ 의 역함수 정리로 증명한다. 역이 성립하지 않는 예 x′ = u³ 은 Remark 13 에도 있다. Example 6 은 수레에 세운 거꾸로 선 진자이다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "8절, Example 8.1, Theorem 8.1, p.29; 증명의 Solution 1, pp.30–31; Corollary 8.1, p.32"
    checked: original
    note: "출처는 궤적을 따라 선형화하고, 두 끝 상태의 변화에 대응하는 제어를 그람 행렬로 적은 뒤 역함수 정리를 쓴다. 이 항목의 증명도 같은 생각을 따르며, 매개변수로는 끝 상태 대신 제어의 식에 나오는 벡터를 쓴다. 평형점에서의 결과는 Corollary 8.1 이다. 예시 '거꾸로 선 진자'의 A 와 B 는 Example 8.1 의 진자를 (π, 0)에서 선형화한 것과 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$n$, $m$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$, $V \subseteq \mathbb{R}^m$은 [[open-set-in-metric-space|열린집합]]이며 $f : \Omega \times V \to \mathbb{R}^n$은 $n + m$개의 변수 $(x, u)$의 사상으로 [[continuously-differentiable-map|연속미분가능]]하다. $x_* \in \Omega$, $u_* \in V$이고 $f(x_*, u_*) = 0$이라 하자. 비선형 제어계
$$
x' = f(x, u)
$$
에 대하여, $(x_*, u_*)$에서의 [[jacobian-matrix|야코비 행렬]] $[Df(x_*, u_*)]$의 처음 $n$개의 열로 된 $n \times n$ 행렬을 $A$, 나머지 $m$개의 열로 된 $n \times m$ 행렬을 $B$라 한다. [[linear-control-system|선형 제어계]] $(A, B)$를 $(x_*, u_*)$에서의 **선형화**라 한다.

$(A, B)$가 [[reachable-set-and-controllability|제어가능]]하다고 하자. 그러면 모든 $T > 0$과 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어, $\lVert x_0 - x_* \rVert < \delta$, $\lVert x_1 - x_* \rVert < \delta$인 모든 $x_0, x_1 \in \mathbb{R}^n$에 대하여 다음을 만족하는 $c \in \mathbb{R}^n$과 연속미분가능한 곡선 $x : [0, T] \to \Omega$가 있다. $[0, T]$에서
$$
u(t) = u_* + B^T\exp((T - t)A^T)c
$$
라 하면

1. (두 점을 잇는다) 모든 $t \in [0, T]$에서 $u(t) \in V$이고 $x'(t) = f(x(t), u(t))$이며, $x(0) = x_0$이고 $x(T) = x_1$이다.
2. (멀리 가지 않는다) 모든 $t \in [0, T]$에서 $\lVert x(t) - x_* \rVert < \varepsilon$이고 $\lVert u(t) - u_* \rVert < \varepsilon$이다.
:::

:::english
Let $n$, $m$ be natural numbers, $\Omega \subseteq \mathbb{R}^n$ and $V \subseteq \mathbb{R}^m$ open, and let $f : \Omega \times V \to \mathbb{R}^n$ be continuously differentiable as a map of the $n + m$ variables $(x, u)$. Let $x_* \in \Omega$, $u_* \in V$ and $f(x_*, u_*) = 0$. For the nonlinear control system
$$
x' = f(x, u),
$$
let $A$ be the $n \times n$ matrix formed by the first $n$ columns of the Jacobian matrix $[Df(x_*, u_*)]$ and $B$ the $n \times m$ matrix formed by the remaining $m$ columns. The linear control system $(A, B)$ is called the **linearization** at $(x_*, u_*)$.

Suppose that $(A, B)$ is controllable. Then for every $T > 0$ and $\varepsilon > 0$ there is $\delta > 0$ such that for all $x_0, x_1 \in \mathbb{R}^n$ with $\lVert x_0 - x_* \rVert < \delta$ and $\lVert x_1 - x_* \rVert < \delta$ there are $c \in \mathbb{R}^n$ and a continuously differentiable curve $x : [0, T] \to \Omega$ satisfying the following. With
$$
u(t) = u_* + B^T\exp((T - t)A^T)c
$$
on $[0, T]$,

1. (The two points are joined) for all $t \in [0, T]$ we have $u(t) \in V$ and $x'(t) = f(x(t), u(t))$, and $x(0) = x_0$, $x(T) = x_1$;
2. (Without going far) for all $t \in [0, T]$ we have $\lVert x(t) - x_* \rVert < \varepsilon$ and $\lVert u(t) - u_* \rVert < \varepsilon$.
:::

## 직관

막대를 거꾸로 세운 진자의 방정식은 비선형이지만, 막대가 거의 곧게 서 있는 동안에는 선형인 방정식과 별로 다르지 않습니다. 선형 제어계에서는 [[kalman-rank-condition|칼만의 계수 조건]]으로 어디든 갈 수 있는지를 판정할 수 있습니다. 이 정리는 그 판정이 평형점의 가까이에서는 원래의 비선형 제어계에도 통한다는 것을 말합니다.

증명은 방정식을 푸는 일로 바뀝니다. 처음 상태 $x_0$과 제어를 정하는 벡터 $c$를 넣으면 끝 상태가 나옵니다. 끝 상태가 $x_1$이 되는 $c$를 찾으면 됩니다. 모르는 수도 $n$개, 식도 $n$개입니다. 이런 비선형 방정식은 미분한 것이 가역이면 가까운 곳에서 풀리고, 여기에서 미분한 것이 바로 선형화에 대한 [[controllability-gramian|그람 행렬]]입니다.

결론은 가까운 두 점에 대한 것입니다. 얼마나 가까워야 하는지는 $T$와 $\varepsilon$에 따라 달라지고, 멀리 떨어진 두 점에 대해서는 아무 말도 하지 않습니다.

## 증명

:::idea
제어를 $n$개의 매개변수 $c$로 적고, $(x_0, c)$를 $(x_0, \text{끝 상태})$로 보내는 사상에 역함수 정리를 쓴다.
:::

:::hint
매개변수 $c$를 $c' = 0$인 상태로 여기면, 끝 상태가 $c$에 대하여 미분가능하다는 것이 초깃값에 대한 미분가능성에서 나온다.
:::

:::hint
$(x_*, 0)$에서의 변분방정식은 $w' = Aw + BB^T\exp((T - t)A^T)\gamma$이다. $t = T$에서의 값에 $W_T\gamma$가 나타난다.
:::

:::proof
$T > 0$, $\varepsilon > 0$이라 하자. $c \in \mathbb{R}^n$과 실수 $t$에 대하여 $u_c(t) = u_* + B^T\exp((T - t)A^T)c$로 쓴다. [[derivative-of-matrix-exponential|행렬 지수의 미분]]의 (3)에 의해 $\exp((T - t)A^T)$의 성분은 $t$의 연속미분가능한 함수이므로 $u_c(t)$는 $(t, c)$의 함수로 연속미분가능하다.

**1단계: 매개변수를 상태에 넣기.** $(x, c) \in \mathbb{R}^{2n}$을 상태로 하는 방정식
$$
\begin{aligned}
x' &= f(x, u_c(t)), \\
c' &= 0 \qquad (1)
\end{aligned}
$$
을 생각한다. 오른쪽은 $x \in \Omega$이고 $u_c(t) \in V$인 $(t, x, c)$ 전체의 열린집합 $D$에서 연속미분가능하므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 가정을 만족한다. 시각 $0$에 $(\xi, c)$에서 출발한 최대 해의 처음 $n$개의 성분을 $x(t; \xi, c)$로 쓴다. 나머지 성분은 늘 $c$이다. $f(x_*, u_*) = 0$이므로 $(x_*, 0)$에서 출발한 해는 모든 시각에서 $(x_*, 0)$이다.

**2단계: 끝 상태의 미분.** 초깃값에 대한 미분가능성의 (2)와 (4)에 의해 $x(T; \xi, c)$는 $(x_*, 0)$을 품는 $\mathbb{R}^{2n}$의 어떤 열린집합에서 정의되고 $(\xi, c)$의 함수로 연속미분가능하다. $(v, \gamma) \in \mathbb{R}^{2n}$ 방향의 미분을 구하자. 그 항목의 (3)에 의해, 해 $(x_*, 0)$을 따른 변분방정식에서 $c$에 해당하는 성분은 늘 $\gamma$이고 $x$에 해당하는 성분 $w$는
$$
\begin{gathered}
w' = Aw + BB^T\exp((T - t)A^T)\gamma, \\
w(0) = v
\end{gathered}
$$
의 해이다. 이것은 제어가 $B^T\exp((T - t)A^T)\gamma$인 $(A, B)$의 궤적이므로 선형 제어계의 (1)에 의해
$$
\begin{aligned}
w(T) &= \exp(TA)v \\
&\quad + \int_0^T \exp((T - t)A)BB^T \\
&\qquad\quad \cdot \exp((T - t)A^T)\gamma\,dt \\
&= \exp(TA)v + W_T\gamma
\end{aligned}
$$
이다. 마지막 등호는 선형 제어계의 (6)의 (iv)로 $s = T - t$로 바꾼 것이고, $W_T$는 $(A, B)$의 제어가능성 그람 행렬이다.

**3단계: 역함수 정리.** $(x_*, 0)$의 둘레에서 $\Psi(\xi, c) = (\xi, x(T; \xi, c))$라 하자. $\Psi(x_*, 0) = (x_*, x_*)$이고, 2단계에 의해 $D\Psi(x_*, 0)$은 $(v, \gamma)$를 $(v, \exp(TA)v + W_T\gamma)$로 보낸다. $(A, B)$가 제어가능하므로 칼만의 계수 조건의 (2)에 의해 시간 $T$에 제어가능하고, 제어가능성 그람 행렬의 (3)에 의해 $W_T$는 가역이다. $(v, \exp(TA)v + W_T\gamma) = (0, 0)$이면 $v = 0$이고 $\gamma = 0$이므로 $D\Psi(x_*, 0)$은 단사이고, $\mathbb{R}^{2n}$에서 자신으로 가는 선형사상이므로 가역이다.

$B^T\exp((T - t)A^T)$의 성분은 $[0, T]$에서 연속이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 유계이고, $M > 0$이 있어 모든 $t \in [0, T]$와 $c$에서 $\lVert u_c(t) - u_* \rVert \le M\lVert c \rVert$이다. 또 [[continuous-dependence-on-initial-values|초깃값에 대한 연속 의존성]]의 (4)를 방정식 (1)의 해 $(x_*, 0)$과 구간 $[0, T]$에 쓰면, $(\xi, c)$가 $(x_*, 0)$에 충분히 가까울 때 해가 $[0, T]$에서 정의되고 거기에서 $\lVert x(t; \xi, c) - x_* \rVert < \varepsilon$이다. 따라서 $(x_*, 0)$을 품는 열린집합 $O$를, 모든 $(\xi, c) \in O$에서 해가 $[0, T]$에서 정의되고 이 부등식과 $M\lVert c \rVert < \varepsilon$이 성립하도록 잡을 수 있다.

[[inverse-function-theorem|다변수 역함수 정리]]의 (1)과 (3)에 의해, $(x_*, 0) \in N \subseteq O$이고 $\Psi(N)$이 열린집합인 열린집합 $N$이 있다. $\Psi(N)$은 $(x_*, x_*)$를 품으므로 $\delta > 0$이 있어 $\lVert x_0 - x_* \rVert < \delta$, $\lVert x_1 - x_* \rVert < \delta$이면 $(x_0, x_1) \in \Psi(N)$이다. 이때 $\Psi(\xi, c) = (x_0, x_1)$인 $(\xi, c) \in N$이 있고, $\xi = x_0$이며 $x(T; x_0, c) = x_1$이다. 곡선 $x(t) = x(t; x_0, c)$와 이 $c$가 (1)과 (2)를 만족한다. 해가 $D$ 안에 있으므로 $u_c(t) \in V$이다.
:::

## 예시와 반례

:::example[거꾸로 선 진자]
$x_1' = x_2$, $x_2' = \sin x_1 + u$라 합시다. $x_1$은 막대가 곧게 선 자리에서 잰 각입니다. $(0, 0)$, $u_* = 0$에서
$$
A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$
이고 $\mathcal{K}(A, B) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 계수는 $2$입니다. 따라서 조금 기울어진 막대를 작은 힘만 써서, 정해 둔 짧은 시간 안에 곧게 세워 멈출 수 있습니다. 시간이 짧을수록 처음의 기울기는 더 작아야 할 수 있습니다.
:::

:::counterexample[선형화가 제어가능하지 않아도 이을 수 있는 경우]
$n = m = 1$이고 $f(x, u) = u^3$이라 합시다. $(0, 0)$에서 $A = 0$, $B = 0$이므로 선형화는 제어가능하지 않습니다. 그러나 제어를 상수
$$
u = \sqrt[3]{\frac{x_1 - x_0}{T}}
$$
으로 두면 $x_0$에서 $x_1$로 시간 $T$에 갑니다. $x_0$과 $x_1$이 가까우면 이 제어도 작습니다. 정리의 역은 성립하지 않습니다.
:::

:::counterexample[선형화가 제어가능하지 않고 이을 수도 없는 경우]
$f(x, u) = u^2$이면 $(0, 0)$에서의 선형화는 위와 같이 $A = 0$, $B = 0$입니다. 이번에는 $x' \ge 0$이므로 $x_1 < x_0$이면 어떤 제어로도 $x_0$에서 $x_1$로 갈 수 없습니다. 선형화가 제어가능하지 않을 때에는 선형화만 보고 어느 쪽인지 정할 수 없습니다.
:::

:::counterexample[먼 점까지는 갈 수 없는 경우]
$n = m = 1$이고 $f(x, u) = (1 - x^2)u$라 합시다. $(0, 0)$에서 $A = 0$, $B = 1$이므로 선형화는 제어가능합니다. 그러나 $x = 1$에서는 어떤 제어를 넣어도 $x' = 0$이고, $0$에서 출발한 해는 $1$에 이르지 못합니다. 정리는 $0$에 가까운 두 점에 대해서만 말합니다.
:::

## 확인 질문

:::check[증명에서 제어를 정하는 매개변수의 수를 왜 n 개로 맞추었는가?]
$\Psi$가 $\mathbb{R}^{2n}$에서 $\mathbb{R}^{2n}$으로 가는 사상이어야 역함수 정리를 쓸 수 있기 때문입니다. 제어는 무수히 많지만, 끝 상태의 $n$개의 성분을 맞추는 데에는 $B^T\exp((T - t)A^T)c$ 꼴이면 충분합니다. 이 꼴에서 끝 상태의 미분이 $W_T$가 되고, 제어가능성이 바로 $W_T$의 가역성입니다.
:::

:::check[x₀ = x₁ = x* 이면 정리의 결론은 무엇으로 만족되는가?]
$c = 0$으로 만족됩니다. $u(t) = u_*$이고 $x(t) = x_*$이면 $f(x_*, u_*) = 0$이므로 (1)과 (2)가 모두 성립합니다.
:::
