---
title: 유한한 회로망과 가역 연쇄
title_en: Finite Networks and Reversible Chains
aliases: [유한한 회로망의 걷기, 회로망과 가역 연쇄, reversible Markov chain and electric network, finite network]
kind: theorem
field: probability
msc: ["60J10", "05C81"]
level: undergrad
summary: 점이 유한 개인 회로망 위의 걷기는 마르코프 연쇄이고, 회로망이 연결인 것과 연쇄가 에르고딕인 것이 같으며, 그때 연쇄는 가역이고 고정 확률벡터는 각 점의 전도도의 합에 비례한다는 것, 거꾸로 모든 가역 연쇄가 상수배를 빼고 하나뿐인 연결 회로망에서 나온다는 것을 증명한다.
requires: [weighted-network, path-space-of-a-network, real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, stochastic-matrix, accessible-states, matrix-power-as-path-sum, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-ergodic-chains, reversible-chain, graph, degree-and-handshake-lemma, random-walk-on-a-graph]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.1 General resistor networks and reversible Markov chains (p.31–33), Exercise 1.3.2 (p.33), Exercise 1.3.3, Exercise 1.3.4 (p.34)"
    checked: original
    note: "출처는 연결 그래프의 걷기에서 'it is possible for the walker to go between any two states' 이므로 에르고딕 연쇄라 하고(p.31), 고정 벡터가 w_j = C_j/C 임을 Exercise 1.3.2(p.33)로 남긴다. 'An ergodic chain is said to be reversible if w_x P_xy = w_y P_yx for all x, y'(p.32)로 가역을 정하고 C_x P_xy = C_xy = C_yx = C_y P_yx 로 회로망의 연쇄가 가역임을 보인다. 이것이 (2), (3)이다. (4)의 (ii)는 p.33 의 'If P is any reversible ergodic chain, then P is the transition matrix for a random walk on an electric network; we have only to define C_xy = w_x P_xy' 이고, 고리가 필요하다는 것까지 Exercise 1.3.4(p.34)에 있다. (5)는 전도도가 모두 같을 때의 simple random walk(p.33)이다. 이 사이트의 가역 연쇄는 시간을 뒤집은 전이행렬이 P 와 같다는 것으로 정의하고, 그 항목의 (1)이 출처의 정의와 같은 조건임을 보인다. Exercise 1.3.3(p.34)은 가역 연쇄에서 P_ab P_bc P_ca = P_ac P_cb P_ba 임을 보이라는 문제인데, 반례 '한 방향으로 도는 세 상태의 연쇄'에서는 한쪽이 1 이고 다른 쪽이 0 이라 이 조건이 깨진다. 예시 '대각성분이 양수인 가역 연쇄와 고리'는 Exercise 1.3.4 의 뒷부분이 말하는 경우이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5 Mean First Passage Time for Ergodic Chains, 소절 Reversibility (p.463), Exercise 12, Exercise 15 (p.468)"
    checked: original
    note: "출처 p.463 은 시간을 뒤집은 전이행렬 P* 가 P 와 같을 때 연쇄를 가역이라 하고, 이것이 모든 상태에서 w_i p_ij = w_j p_ji 인 것과 같다고 적는다. Exercise 12 는 가역이 아닌 세 상태의 에르고딕 연쇄의 예를 찾으라는 문제이고, 반례 '한 방향으로 도는 세 상태의 연쇄'가 그런 예이다. Exercise 15 는 전이행렬이 대칭인 에르고딕 연쇄가 가역임을 보이라는 문제이고, 모든 점의 c_x 가 같은 회로망을 묻는 확인 질문과 관련된다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "2 Return times (p.3)"
    checked: original
    note: "출처 p.3 은 전도도 C_yz 로 정한 걷기를 'the random walk induced by the electric network' 라 부르고, 가역 연쇄는 모두 이렇게 얻을 수 있다고 적으며, 고정 분포가 π_z = C_z/C 라고 한다. (4)와 (3)이 유한한 경우에 이것에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $c_x$, $c_V$, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, 전이확률 $p(x, y)$와 유한한 회로망의 전이행렬 $P$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]], "갈 수 있다"는 [[accessible-states|갈 수 있는 상태]], 에르고딕 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]], 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 상세 균형 조건은 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2), 가역 연쇄는 [[reversible-chain|가역 연쇄]]의 것이다. 아래에서 $r$은 자연수이고 $V = \{1, \dots, r\}$이다. 점이 $r$개인 다른 회로망은 회로망과 전도도의 (6)으로 이름을 바꾸어 이 경우로 옮긴다.

(1)–(3)에서 $(V, c)$는 회로망이고 $P$는 $(i, j)$ 성분이 $p(i, j) = \frac{c(i, j)}{c_i}$인 그 전이행렬이다.

1. (갈 수 있다) 모든 $i, j \in V$에서 $p(i, j) > 0$인 것은 정확히 $c(i, j) > 0$일 때이다. $P$에서 $i$에서 $j$로 갈 수 있는 것은 정확히 $(V, c)$에 $i$에서 $j$로 가는 $n$걸음 경로가 있는 $0$ 이상인 정수 $n$이 있을 때이다. $r = 1$이면 $P = I_1$이다.
2. (연결과 에르고딕) $P$가 에르고딕 연쇄인 것은 정확히 $(V, c)$가 연결 회로망일 때이다.
3. (고정 확률벡터)
   - (i) 양수 $c_1, \dots, c_r$는 $P$의 상세 균형 조건을 만족하고, $j$번째 성분이 $\frac{c_j}{c_V}$인 $1 \times r$ 행렬은 $P$의 고정 확률벡터이다.
   - (ii) $(V, c)$가 연결 회로망이면 $P$는 가역 연쇄이고 모든 $j$에서 $w_j = \frac{c_j}{c_V}$이다.
4. (가역 연쇄에서 회로망으로) $P = (p_{i,j})$가 $r \times r$ 전이행렬이라 하자.
   - (i) 양의 실수 $d_1, \dots, d_r$가 $P$의 상세 균형 조건을 만족하면, $c(i, j) = d_i\, p_{i,j}$로 정한 $(V, c)$는 회로망이고 $c_i = d_i$이며 그 전이행렬은 $P$이다.
   - (ii) $P$가 가역 연쇄이면 $c(i, j) = w_i\, p_{i,j}$로 정한 $(V, c)$는 $c_V = 1$인 연결 회로망이고 그 전이행렬은 $P$이다.
   - (iii) 연결 회로망 $(V, c)$와 $(V, c')$의 전이행렬이 같은 것은 정확히 모든 $i$, $j$에서 $c'(i, j) = \kappa\, c(i, j)$인 양의 실수 $\kappa$가 있을 때이다.
5. (그래프) $G$가 꼭짓점 집합이 $V$이고 모든 꼭짓점의 차수가 $1$ 이상인 그래프이면, 회로망과 전도도의 (5)의 (i)의 회로망 $(V, c^G)$의 전이행렬은 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 $P_G$이다.
:::

:::english
A network $(V, c)$, $c_x$, $c_V$, loops and connected networks are as in the entry on networks and conductances, and the transition probability $p(x, y)$ and the transition matrix $P$ of a finite network are as in the entry on random walk on a network and its path spaces. Transition matrices are as in the entry on probability vectors and transition matrices, "it is possible to go" is as in the entry on accessible states, and ergodic chains are as in the entry on ergodic chains and regular chains. Fixed probability vectors are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. Detailed balance is as in (2) of the entry on examples of ergodic chains, and reversible chains are as in the entry on reversible chains. Below, $r$ is a natural number and $V = \{1, \dots, r\}$. Any other network with $r$ points is brought to this case by renaming its points as in (6) of the entry on networks and conductances.

In (1)–(3), $(V, c)$ is a network and $P$ is its transition matrix, whose $(i, j)$ entry is $p(i, j) = \frac{c(i, j)}{c_i}$.

1. (Accessibility) For all $i, j \in V$, $p(i, j) > 0$ exactly when $c(i, j) > 0$. In $P$ it is possible to go from $i$ to $j$ exactly when for some nonnegative integer $n$ there is an $n$-step path from $i$ to $j$ in $(V, c)$. If $r = 1$, then $P = I_1$.
2. (Connected and ergodic) $P$ is an ergodic chain exactly when $(V, c)$ is a connected network.
3. (Fixed probability vector)
   - (i) The positive numbers $c_1, \dots, c_r$ satisfy detailed balance for $P$, and the $1 \times r$ matrix whose $j$th entry is $\frac{c_j}{c_V}$ is a fixed probability vector of $P$.
   - (ii) If $(V, c)$ is a connected network, then $P$ is a reversible chain and $w_j = \frac{c_j}{c_V}$ for every $j$.
4. (From reversible chains to networks) Let $P = (p_{i,j})$ be an $r \times r$ transition matrix.
   - (i) If positive real numbers $d_1, \dots, d_r$ satisfy detailed balance for $P$, then $(V, c)$ with $c(i, j) = d_i\, p_{i,j}$ is a network with $c_i = d_i$, and its transition matrix is $P$.
   - (ii) If $P$ is a reversible chain, then $(V, c)$ with $c(i, j) = w_i\, p_{i,j}$ is a connected network with $c_V = 1$, and its transition matrix is $P$.
   - (iii) Connected networks $(V, c)$ and $(V, c')$ have the same transition matrix exactly when there is a positive real number $\kappa$ with $c'(i, j) = \kappa\, c(i, j)$ for all $i$, $j$.
5. (Graphs) If $G$ is a graph with vertex set $V$ in which every vertex has degree at least $1$, then the transition matrix of the network $(V, c^G)$ of (5) (i) of the entry on networks and conductances is the matrix $P_G$ of the entry on random walk on a graph.
:::

## 직관

점이 유한 개이면 회로망의 걷기는 마르코프 연쇄 강의의 전이행렬로 적을 수 있고, 그 강의의 정리를 모두 쓸 수 있습니다. 이 항목은 두 말을 서로 옮기는 사전입니다. 회로망이 한 덩어리로 이어져 있다는 것은 연쇄가 에르고딕이라는 것이고, 전도도가 두 점에 대해 대칭이라는 것은 연쇄가 가역이라는 것입니다.

평형에서 점 $j$에 있을 확률은 $c_j$에 비례합니다. $j$에 붙은 길의 폭을 모두 더한 만큼 자주 들르는 셈입니다. 이때 $i$에서 $j$로 건너는 흐름 $w_i\, p(i, j) = \frac{c(i, j)}{c_V}$는 전도도 자체를 $c_V$로 나눈 것이라 두 방향이 같습니다.

거꾸로 가역 연쇄가 있으면 이 평형의 흐름을 전도도로 삼으면 됩니다. 전도도를 모두 같은 배수로 늘려도 옮겨 갈 확률은 그대로이므로, 연쇄에서 회로망을 되찾을 때 정해지지 않는 것은 그 배수뿐입니다. 연결이라는 조건이 없으면 덩어리마다 다른 배수를 줄 수 있습니다.

## 증명

:::idea
$c_i\, p(i, j) = c(i, j)$가 $i$와 $j$에 대해 대칭이라는 것이 전부이다. 이것이 상세 균형 조건이고, 가역 연쇄와 고정 확률벡터에 관한 말은 앞 강의의 정리에서 나온다. (4)는 이 등식을 거꾸로 읽는다.
:::

:::hint
(4)의 (iii)에서 두 회로망의 전이행렬이 같으면 고정 확률벡터도 같습니다. (3)의 (ii)로 $c_i$와 $c'_i$의 비를 구하고 $c(i, j) = c_i\, p(i, j)$를 씁니다.
:::

:::proof
**(1)의 증명.** 첫 문장은 회로망 위의 걷기와 경로 공간의 (1)의 (i)이다. 같은 항목의 (7)과 (5)의 (i)에 의해 $P^n$의 $(i, j)$ 성분 $p_n(i, j)$가 양수인 것은 정확히 $i$에서 $j$로 가는 $n$걸음 경로가 있을 때이다. 이것이 둘째 문장이다. $r = 1$이면 $P$는 $1 \times 1$ 전이행렬이므로 확률벡터와 전이행렬의 (6)에 의해 $I_1$이다.

**(2)의 증명.** 에르고딕 연쇄의 정의와 연결 회로망의 정의를 (1)로 견준 것이다.

**(3)의 증명.** (i) $c_i > 0$이고 $c_i\, p(i, j) = c(i, j) = c(j, i) = c_j\, p(j, i)$이므로 상세 균형 조건이 성립한다. 에르고딕 연쇄의 예의 (2)의 (i)에 의해 $j$번째 성분이 $c_j$인 행벡터는 고정 행벡터이고, 고정 행벡터의 등식은 양변에 $\frac{1}{c_V}$을 곱해도 성립한다. $\frac{c_j}{c_V}$는 양수이고 그 합은 유한집합 위의 합의 (4)의 (i)과 (2)의 (ii)에 의해 $1$이다([[sum-over-a-finite-set|유한집합 위의 합]]).

(ii) (2)에 의해 $P$는 에르고딕 연쇄이고, (i)과 가역 연쇄의 (2)에 의해 $P$는 가역 연쇄이며 $w_j = \frac{c_j}{c_V}$이다.

**(4)의 증명.** (i) $d_i > 0$, $p_{i,j} \ge 0$이므로 $c(i, j) \ge 0$이고, 상세 균형 조건에 의해 $c(i, j) = c(j, i)$이다. $P$의 $i$번째 행의 합이 $1$이므로 $\sum_{j \in V} c(i, j) = d_i > 0$이다. 따라서 $c(i, j) > 0$인 $j$가 있고 $V$는 유한집합이므로 $(V, c)$는 회로망이며, 회로망과 전도도의 (1)의 (ii)에 의해 $c_i = d_i$이다. 전이확률은 $\frac{d_i\, p_{i,j}}{d_i} = p_{i,j}$이다.

(ii) 가역 연쇄의 (1)에 의해 $w_1, \dots, w_r$는 상세 균형 조건을 만족하고, 에르고딕 연쇄의 고정 벡터의 (1)에 의해 모두 양수이다. (i)을 $d_i = w_i$로 쓰면 회로망이고 $c_V = w_1 + \cdots + w_r = 1$이다. $P$가 에르고딕 연쇄이므로 (2)에 의해 연결 회로망이다.

(iii) $c' = \kappa c$이면 $c'_i = \kappa c_i$이므로 $\frac{c'(i, j)}{c'_i} = \frac{c(i, j)}{c_i}$이다. 거꾸로 두 전이행렬이 같은 $P = (p_{i,j})$라 하자. (3)의 (ii)에 의해 $\frac{c_i}{c_V} = w_i = \frac{c'_i}{c'_V}$이다. $\kappa = \frac{c'_V}{c_V} > 0$으로 두면 $c'_i = \kappa c_i$이고 $c'(i, j) = c'_i\, p_{i,j} = \kappa c_i\, p_{i,j} = \kappa\, c(i, j)$이다.

**(5)의 증명.** 회로망과 전도도의 (5)의 (i)에 의해 $c^G_u = \deg_G(u)$이고, $c^G(u, v)$는 $v \in \Gamma_G(u)$이면 $1$, 아니면 $0$이다. 그 비가 $P_G$의 $(u, v)$ 성분이다.
:::

## 예시와 반례

:::example[네 점 회로망의 전이행렬과 고정 확률벡터]
$V = \{1, 2, 3, 4\}$, $c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$이면
$$
P = \begin{pmatrix} 0 & \tfrac{2}{3} & 0 & \tfrac{1}{3} \\ \tfrac{2}{3} & 0 & \tfrac{1}{3} & 0 \\ 0 & \tfrac{1}{5} & \tfrac{1}{5} & \tfrac{3}{5} \\ \tfrac{1}{4} & 0 & \tfrac{3}{4} & 0 \end{pmatrix}
$$
입니다. $c_V = 3 + 3 + 5 + 4 = 15$이므로 $w = \left(\tfrac{1}{5}, \tfrac{1}{5}, \tfrac{1}{3}, \tfrac{4}{15}\right)$입니다. $wP$의 넷째 성분은 $\tfrac{1}{5} \cdot \tfrac{1}{3} + \tfrac{1}{3} \cdot \tfrac{3}{5} = \tfrac{4}{15}$로 맞습니다.
:::

:::example[대각성분이 양수인 가역 연쇄와 고리]
$P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}$은 상태가 둘인 에르고딕 연쇄라 가역 연쇄의 (4)에 의해 가역 연쇄이고 $w = \left(\tfrac{1}{3}, \tfrac{2}{3}\right)$입니다. (4)의 (ii)의 전도도는 $c(1, 1) = \tfrac{1}{6}$, $c(1, 2) = c(2, 1) = \tfrac{1}{6}$, $c(2, 2) = \tfrac{1}{2}$입니다. 머무를 확률이 양수인 상태에는 고리가 생깁니다. 모두 $6$배 하면 $1, 1, 3$인 회로망이 되고 같은 $P$를 줍니다.
:::

:::counterexample[한 방향으로 도는 세 상태의 연쇄]
$1$에서 $2$로, $2$에서 $3$으로, $3$에서 $1$로 확률 $1$로 옮겨 가는 연쇄는 에르고딕 연쇄이지만 어떤 회로망의 걷기도 아닙니다. $p_{1,2} = 1$이고 $p_{2,1} = 0$인데, 회로망에서는 $c(1, 2) = c(2, 1)$이라 (1)에 의해 둘이 함께 양수이거나 함께 $0$이어야 합니다.
:::

:::counterexample[연결이 아닌 회로망에서 덩어리마다 다른 배수]
$V = \{1, 2, 3, 4\}$에서 $c(1, 2) = c(3, 4) = 1$인 회로망과 $c'(1, 2) = 1$, $c'(3, 4) = 5$인 회로망(둘 다 대칭이고 나머지는 $0$)은 전이행렬이 같습니다. $1$과 $2$를 맞바꾸고 $3$과 $4$를 맞바꾸는 행렬입니다. 그런데 $c'$은 $c$의 상수배가 아닙니다. (4)의 (iii)에는 연결이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[모든 점의 $c_x$ 가 같은 회로망의 전이행렬은 어떤 행렬인가?]
$c_i = c_j$이면 $p(i, j) = \frac{c(i, j)}{c_i} = \frac{c(j, i)}{c_j} = p(j, i)$이므로 대칭인 전이행렬입니다. 거꾸로 $P$가 대칭인 전이행렬이면 $d_i = 1$이 상세 균형 조건을 만족하므로 (4)의 (i)에 의해 $c(i, j) = p_{i,j}$인 회로망에서 나오고 모든 $c_i = 1$입니다.
:::

:::check[전도도를 모두 두 배로 늘리면 걷기는 어떻게 달라지는가?]
달라지지 않습니다. $c_x$도 두 배가 되어 비 $\frac{c(x, y)}{c_x}$가 그대로입니다. 달라지는 것은 저항입니다. 저항은 모두 절반이 됩니다. 그래서 저항에 관한 양을 걷기의 확률로 읽을 때는 $c_x$나 $c_V$를 곱하거나 나누어 배수에 따르지 않는 양으로 만듭니다.
:::
