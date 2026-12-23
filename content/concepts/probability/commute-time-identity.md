---
title: 통근 시간 등식
title_en: The Commute Time Identity
aliases: [통근 시간, 오가는 시간, 왕복 시간 등식, commute time, commute time identity]
kind: theorem
field: probability
msc: ["60J10", "60J45", "94C05"]
level: undergrad
summary: 유한한 연결 회로망 위의 무작위 걷기가 한 점에서 다른 점까지 갔다가 돌아오는 데 걸리는 평균 걸음 수가, 회로망의 전도도의 합에 두 점 사이의 유효저항을 곱한 것과 같다는 것을 증명한다. 평균 첫 도달 시간을 출발점의 함수로 보고, 두 도착점에 대한 함수의 차가 단위 전류의 전위의 상수배라는 것을 쓴다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, finite-networks-and-reversible-chains, harmonic-function-on-a-network, greens-identity-on-a-network, effective-conductance, unit-current-potential, mean-first-passage-and-recurrence-times, mean-passage-time-equations, graph, components-of-a-graph, real-number-arithmetic, sum-over-a-finite-set]
proof: full
sources:
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "2 Return times, Theorem 2 의 증명 (p.3–4); 3 Networks which are nearly symmetric, 식 (3) (p.5)"
    checked: original
    note: "출처 p.4 의 첫 식이 두 점을 오가는 시간의 등식이고, 출처는 올더스와 필의 책의 결과라며 증명 없이 쓴다. 출처의 C̃ 는 전도도를 변마다 두 번 더한 것으로 이 사이트의 c_V 와 같은 정의이다. 식 (3)(p.5)은 변의 전도도가 모두 1 인 그래프의 꼴 E_aT_b + E_bT_a = 2|E|R_ab 이고, 출처는 찬드라 등의 결과라고 적는다. (2)와 (3)이 이 두 꼴이다. 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $c_x$, $c_V$, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]], $\operatorname{Reff}(a, a) = 0$이라는 약속과 $[x = b]$를 쓰는 법은 [[unit-current-potential|단위 전류의 전위]]의 것이다. $r$은 자연수이고 $V = \{1, \dots, r\}$이며 $(V, c)$는 연결 회로망이라 하자. 고리가 있어도 된다. [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (2)에 의해 그 전이행렬 $P$는 에르고딕 연쇄이다. $\mu_{a,b}$는 $P$의 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간]]이고 $\mu_{b,b} = 0$이다. $a \ne b$일 때 $\mu_{a,b} + \mu_{b,a}$를 $a$와 $b$ 사이의 **통근 시간**(commute time)이라 한다. $a$에서 출발해 $b$에 처음 닿는 데 걸리는 평균 걸음 수와 거기서 $a$로 돌아오는 데 걸리는 평균 걸음 수의 합이다. 다음이 성립한다.

1. (도달 시간의 나가는 양) $b \in V$에 대하여 $h_b(x) = \mu_{x,b}$로 정한 함수 $h_b : V \to \mathbb{R}$는 모든 $x \in V$에서
   $$
   \mathrm{L}_c h_b(x) = c_x - c_V\,[x = b]
   $$
   를 만족한다.
2. (통근 시간 등식) 모든 $a, b \in V$에서
   $$
   \mu_{a,b} + \mu_{b,a} = c_V \operatorname{Reff}(a, b)
   $$
   이다.
3. (그래프) $G = (V, E)$가 모든 꼭짓점의 차수가 $1$ 이상인 연결 그래프이고 $c = c^G$가 [[examples-of-networks|회로망의 예]]의 (1)의 단위 전도도 회로망이면, 모든 $a, b \in V$에서
   $$
   \mu_{a,b} + \mu_{b,a} = 2|E| \operatorname{Reff}(a, b)
   $$
   이다.
:::

:::english
Networks $(V, c)$, $c_x$, $c_V$, loops and connected networks are as in the entry on networks and conductances, and $\mathrm{L}_c$ is as in the entry on harmonic functions on a network. The effective resistance $\operatorname{Reff}(a, b)$ is as in the entry on effective conductance and effective resistance, and the convention $\operatorname{Reff}(a, a) = 0$ and the use of $[x = b]$ are as in the entry on the potential of a unit current. Let $r$ be a natural number, let $V = \{1, \dots, r\}$ and let $(V, c)$ be a connected network, possibly with loops. By (2) of the entry on finite networks and reversible chains its transition matrix $P$ is an ergodic chain. Let $\mu_{a,b}$ be the mean first passage times of $P$, with $\mu_{b,b} = 0$. For $a \ne b$ the number $\mu_{a,b} + \mu_{b,a}$ is called the **commute time** between $a$ and $b$. It is the mean number of steps from $a$ until the first visit to $b$ plus the mean number of steps from there back to $a$. The following hold.

1. (Net flow of passage times) For $b \in V$ the function $h_b : V \to \mathbb{R}$, $h_b(x) = \mu_{x,b}$, satisfies
   $$
   \mathrm{L}_c h_b(x) = c_x - c_V\,[x = b]
   $$
   for all $x \in V$.
2. (Commute time identity) For all $a, b \in V$
   $$
   \mu_{a,b} + \mu_{b,a} = c_V \operatorname{Reff}(a, b).
   $$
3. (Graphs) If $G = (V, E)$ is a connected graph in which every vertex has degree at least $1$ and $c = c^G$ is its unit conductance network, as in (1) of the entry on examples of networks, then for all $a, b \in V$
   $$
   \mu_{a,b} + \mu_{b,a} = 2|E| \operatorname{Reff}(a, b).
   $$
:::

## 직관

점마다 $c_x$만큼의 전류를 밀어 넣고 $b$에서 모두 빼내면, 전위가 바로 $b$까지 걸리는 평균 걸음 수입니다. 한 걸음 걸을 때마다 $1$씩 세는 것이, 점마다 그 점의 무게 $c_x$만큼 전류를 넣는 일에 해당합니다. 이것이 (1)입니다.

이제 $b$에서 빼내는 그림에서 $a$에서 빼내는 그림을 뺍니다. 점마다 밀어 넣은 $c_x$는 모두 지워지고, $a$에 $c_V$를 넣어 $b$에서 $c_V$를 빼내는 그림만 남습니다. 단위 전류를 $c_V$배한 것이므로 $a$와 $b$의 전위차는 $c_V \operatorname{Reff}(a, b)$입니다. 한편 이 전위차를 도달 시간으로 읽으면 가는 시간과 오는 시간의 합입니다.

가는 시간 하나만 보면 이런 깔끔한 식이 나오지 않습니다. 큰 덩어리에서 매달린 끝으로 가는 것은 오래 걸리고 끝에서 나오는 것은 금방이듯이, 두 방향의 시간은 다를 수 있습니다. 합을 하면 치우친 몫이 지워집니다.

고리가 있으면 유효저항은 그대로이고 $c_V$만 커집니다. 제자리걸음을 한 만큼 시간이 늘어나는 것과 맞습니다.

## 증명

:::idea
첫걸음을 나누어 적은 연립방정식에 $c_x$를 곱하면 $x \ne b$에서 (1)이 된다. $b$에서의 값은 모든 점의 합이 $0$이라는 것으로 정해진다. (2)는 $h_b - h_a$를 단위 전류의 전위와 견준다.
:::

:::hint
$\mathrm{L}_c(h_b - h_a)$를 (1)로 셈하고, 단위 전류의 전위의 (1)의 (i)을 씁니다.
:::

:::proof
**(1)의 증명.** $x \ne b$라 하자. [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (1)과 $\mu_{b,b} = 0$에 의해
$$
h_b(x) = 1 + \sum_{y \in V} p(x, y)\, h_b(y)
$$
이다. 회로망 위의 조화함수의 (1)에 의해 $\mathrm{L}_c h_b(x) = c_x \bigl(h_b(x) - \sum_{y \in \operatorname{nb}(x)} p(x, y) h_b(y)\bigr)$이고, $y \notin \operatorname{nb}(x)$이면 $p(x, y) = 0$이므로 $\mathrm{L}_c h_b(x) = c_x$이다. [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (4)에 의해 $V$의 모든 점에서의 $\mathrm{L}_c h_b$의 합이 $0$이므로
$$
\begin{aligned}
\mathrm{L}_c h_b(b) &= -\sum_{x \in V - \{b\}} c_x \\
&= c_b - c_V
\end{aligned}
$$
이다. $r = 1$이면 오른쪽은 $0$이고 왼쪽도 $0$이다.

**(2)의 증명.** (1)과 $\mathrm{L}_c$의 선형성(회로망 위의 조화함수의 (2))에 의해 모든 $x$에서
$$
\begin{aligned}
&\mathrm{L}_c(h_b - h_a)(x) \\
&\quad = c_V\bigl([x = a] - [x = b]\bigr)
\end{aligned}
$$
이다. $c_V > 0$이므로 $v = \frac{1}{c_V}(h_b - h_a)$에 단위 전류의 전위의 (1)의 (iii)을 쓰면 $v(a) - v(b) = \operatorname{Reff}(a, b)$이다. 그런데 $h_a(a) = h_b(b) = 0$이므로
$$
\begin{aligned}
&(h_b - h_a)(a) - (h_b - h_a)(b) \\
&\quad = \mu_{a,b} + \mu_{b,a}
\end{aligned}
$$
이다. $a = b$이면 양쪽이 $0$이다.

**(3)의 증명.** 회로망과 전도도의 (5)의 (i)에 의해 $(V, c^G)$는 연결 회로망이고, 회로망의 예의 (1)에 의해 $c_V = 2|E|$이다.
:::

## 예시와 반례

:::example[삼각형에 점 하나를 매단 그래프에서 오가기]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{3, 4\}$인 그래프에서 $2|E| = 8$입니다. $3$과 $4$ 사이의 유효저항은 $1$이므로 통근 시간은 $8$입니다. $4$에서는 갈 곳이 $3$뿐이라 $\mu_{4,3} = 1$이고, 따라서 $\mu_{3,4} = 7$입니다. $1$과 $4$ 사이의 유효저항은 $\frac{5}{3}$이고 통근 시간은 $\frac{40}{3}$입니다.
:::

:::example[두 점과 고리]
$V = \{1, 2\}$, $c(1, 2) = c(2, 1) = 1$, $c(1, 1) = 3$, $c(2, 2) = 0$이라 합시다. $c_V = 4 + 1 = 5$이고 $\operatorname{Reff}(1, 2) = 1$이므로 통근 시간은 $5$입니다. $2$에서 $1$까지는 $1$걸음이고, $1$에서는 $\frac{1}{4}$의 확률로 $2$로 가므로 평균 $4$걸음이 걸려 합이 맞습니다.
:::

:::counterexample[전도도가 대칭이 아닌 걷기에는 맞는 회로망이 없다]
세 상태를 $1$, $2$, $3$, $1$의 차례로 한 방향으로만 도는 전이행렬에서는 $\mu_{1,2} = 1$, $\mu_{2,1} = 2$이고 모든 두 상태 사이의 통근 시간이 $3$입니다. 이 연쇄는 에르고딕이지만 $p(1, 2) > 0$이고 $p(2, 1) = 0$이므로 [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (1)에 의해 어떤 회로망의 전이행렬도 아닙니다. 유효저항을 말할 회로망이 없으므로 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[변을 하나 더하면 통근 시간은 반드시 줄어드는가?]
아닙니다. 유효저항은 줄어들 수 있어도 $c_V$가 커집니다. 점 $1$, $2$, $3$, $4$가 한 줄로 이어진 그래프에서 $1$과 $2$ 사이의 통근 시간은 $6 \cdot 1 = 6$입니다. $2$와 $4$를 잇는 변을 더해도 $1$과 $2$ 사이의 유효저항은 $1$ 그대로이고 $c_V$는 $8$이 되어 통근 시간이 $8$로 늘어납니다. 새 변 쪽에서 헤매는 시간이 더해지기 때문입니다.
:::

:::check[전도도를 모두 $10$ 배로 하면 통근 시간은 어떻게 되는가?]
그대로입니다. $c_V$는 $10$배가 되고 [[effective-conductance|유효 전도도와 유효저항]]의 (6)에 의해 유효저항은 $\frac{1}{10}$배가 됩니다. 전이확률이 바뀌지 않으므로 걷기도 같은 걷기입니다.
:::
