---
title: 윌슨 알고리즘
title_en: Wilson's Algorithm
aliases: [고리를 지운 걷기로 만드는 생성나무, 윌슨의 생성나무 알고리즘, Wilson's algorithm, loop-erased random walk and spanning trees, cycle-popping algorithm]
kind: theorem
field: probability
msc: ["60C05", "60G50", "05C05"]
level: undergrad
summary: 회로망에서 아직 나무에 들지 않은 점에서 나무에 닿을 때까지 걷고 고리를 지운 경로를 나무에 더하는 일을 되풀이하면 생성나무가 만들어진다. 단계마다 그 경로가 남을 확률을 곱한 수를 이 절차에서 나무가 나올 확률로 정하고, 이것이 나무의 무게에 비례하며 뿌리와 출발점의 차례에 따라 달라지지 않음을 증명한다.
requires: [weighted-network, path-space-of-a-network, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, unique-paths-in-a-tree, spanning-tree, characterizations-of-trees, loop-erasure, loop-erased-walk-distribution, weighted-spanning-trees, finite-set, number-of-elements-is-unique, injective-surjective-bijective, mathematical-induction, well-ordering-principle, sum-over-a-finite-set, finite-product-of-reals, product-over-a-finite-set-in-a-commutative-ring, finite-products-in-a-commutative-ring, discrete-probability-space, real-number-arithmetic]
proof: full
sources:
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "5. Wilson's Algorithm and Kirchhoff's Formula, 식 (13)–(15) (p.9–11), Example (continued) (p.11–13); 1. Introduction 의 Remark (p.2); 6. Cayley's theorem (p.13–14)"
    checked: original
    note: "출처 p.10 은 고리가 없고 변의 무게가 모두 같은 연결 그래프에서 점의 차례 (x₁, …, x_N) 을 정하고, x_N 을 뿌리로 하여 아직 들지 않은 첫 점에서 걷기를 시작해 고리를 지운 경로를 더하는 절차를 적는다. 나무 T 가 나올 확률 P(T) 는 단계마다의 확률 P^Δ 의 곱으로 셈하고, 식 (15)는 P(T) 가 라플라스 행렬에서 한 행과 한 열을 지운 행렬식의 역수라는 것이다. 이 항목의 (4)와 (5)가 무게가 있는 꼴이다. 출처는 절차가 확률 1 로 N 번 안에 나무를 만든다고 말하고 확률의 합이 1 이라는 것을 거기에서 얻는다. 이 항목은 확률을 곱으로 정하고 (1)에서 합이 1 임을 귀납으로 증명한다. 윌슨과 롤러의 증명에 관한 출처의 설명은 p.2 의 Remark 에 있다. p.11–13 의 Example 은 꼭짓점이 여섯인 그래프에서 알고리즘을 한 번 돌려 얻은 나무의 확률을 단계의 확률의 곱으로 구해 1/29 임을 확인한다. 예시 '전도도가 1, 2, 3 인 삼각형에서 세 가지 차례'가 작은 회로망에서 하는 확인과 같다. 예시 '서로 이웃인 네 점에서 두 점을 잇는 경로'의 회로망은 6절의 완전그래프에서 꼭짓점이 넷인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 단순 경로, $G_c = (V, E_c)$, $c_x$는 [[weighted-network|회로망과 전도도]]의 것이다. $\mathcal{S}_D(y)$, $\lambda_D(\gamma)$, $\mathsf{d}(D)$는 [[loop-erased-walk-distribution|고리를 지운 걷기의 분포]]의 것이고, $\mathsf{ST}_c$, $w(T)$, $\mathrm{W}_c$, $\mathrm{P}_c$와 유한집합 위의 곱 $\prod$는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자. $V$가 한 점이어도 되고 고리가 있어도 된다.

**뿌리와 차례.** 점 $\rho_0 \in V$를 정해 **뿌리**라 하고, 전단사 $\sigma : \{1, \dots, |V|\} \to V$를 정해 점의 **차례**라 한다. $K \subseteq V$이고 $K \ne V$이면 $\sigma(i) \notin K$인 가장 작은 $i$의 $\sigma(i)$를 $\operatorname{first}(K)$로 쓴다. 곧 $K$에 들지 않은 점 가운데 차례가 가장 앞인 것이다.

**한 단계.** $\rho_0 \in K \subseteq V$, $K \ne V$이고 $y = \operatorname{first}(K)$라 하자. $y$에서 출발해 $K$에 처음 닿을 때까지, 곧 $V - K$를 처음 벗어날 때까지 걷고 고리를 지운다. 남을 수 있는 경로는 $\mathcal{S}_{V-K}(y)$의 원소이고, $\gamma$가 남을 확률은 $\lambda_{V-K}(\gamma)$이다. $\gamma$가 지나는 점을 $K$에 더한 집합을 $K \cup \operatorname{im} \gamma$로 쓴다.

**기록.** $\rho_0 \in K \subseteq V$라 하자. $s$가 $0$ 이상인 정수일 때, 열 $\boldsymbol{\gamma} = (\gamma_1, \dots, \gamma_s)$가 $K$에서 시작하는 **기록**이라는 것은 $K_0 = K$, $K_i = K_{i-1} \cup \operatorname{im} \gamma_i$로 두었을 때 다음이 성립한다는 것이다: $1 \le i \le s$이면 $K_{i-1} \ne V$이고 $\gamma_i \in \mathcal{S}_{V - K_{i-1}}(\operatorname{first}(K_{i-1}))$이며, $K_s = V$이다. $K$에서 시작하는 기록 전체의 집합을 $\operatorname{Rcd}(K)$로 쓴다. $K = V$이면 기록은 $s = 0$인 빈 열 하나이다. 기록 $\boldsymbol{\gamma}$에 대하여
$$
\begin{aligned}
q(\boldsymbol{\gamma}) &= \lambda_{V - K_0}(\gamma_1) \\
&\quad \cdots \lambda_{V - K_{s-1}}(\gamma_s)
\end{aligned}
$$
로 정하고(빈 곱은 $1$), 이것을 절차가 $\boldsymbol{\gamma}$를 남길 **확률**이라 한다. 단계마다 앞의 걸음과 따로 새로 걷는다는 뜻을 곱으로 적은 것이다. 여러 단계의 걷기를 하나의 확률공간 위에 두지 않는다. 뿌리 하나로 된 $\{\rho_0\}$에서 시작하는 기록에 대하여, $\gamma_1, \dots, \gamma_s$의 걸음마다의 변 $\{\gamma_i(h - 1), \gamma_i(h)\}$ 전체의 집합을 변 집합으로 하는 $V$ 위의 그래프를 $T(\boldsymbol{\gamma})$로 쓴다. $\{\rho_0\}$에서 시작해 기록 하나를 얻고 $T(\boldsymbol{\gamma})$를 만드는 절차를 **윌슨 알고리즘**(Wilson's algorithm)이라 한다.

다음이 성립한다.

1. (끝나고, 확률의 합은 1이다) $\rho_0 \in K \subseteq V$이면 $\operatorname{Rcd}(K)$는 공집합이 아닌 유한집합이고, 그 원소의 길이 $s$는 $|V - K|$ 이하이며
   $$
   \sum_{\boldsymbol{\gamma} \in \operatorname{Rcd}(K)} q(\boldsymbol{\gamma}) = 1
   $$
   이다.
2. (나무가 만들어진다) $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$이면 $T(\boldsymbol{\gamma}) \in \mathsf{ST}_c$이다. 또 $0 \le i \le s$이면 $\gamma_1, \dots, \gamma_i$의 걸음마다의 변만 모은 $K_i$ 위의 그래프도 나무이다.
3. (기록과 생성나무) $\boldsymbol{\gamma}$를 $T(\boldsymbol{\gamma})$로 보내는 함수는 $\operatorname{Rcd}(\{\rho_0\})$에서 $\mathsf{ST}_c$로의 전단사이다. $T = T(\boldsymbol{\gamma})$이면 $\gamma_i$는 $\operatorname{first}(K_{i-1})$에서 $\rho_0$으로 가는 $T$의 경로를 $K_{i-1}$에 처음 닿는 곳까지 자른 것이다.
4. (기록의 확률) $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$이면
   $$
   q(\boldsymbol{\gamma}) = \frac{w(T(\boldsymbol{\gamma}))}{\mathsf{d}(V - \{\rho_0\}) \displaystyle\prod_{x \in V - \{\rho_0\}} c_x}
   $$
   이다.
5. (윌슨의 정리) 모든 $\rho_0 \in V$에서
   $$
   \mathrm{W}_c = \mathsf{d}(V - \{\rho_0\}) \prod_{x \in V - \{\rho_0\}} c_x
   $$
   이고, 모든 $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$에서
   $$
   \begin{aligned}
   q(\boldsymbol{\gamma}) &= \frac{w(T(\boldsymbol{\gamma}))}{\mathrm{W}_c} \\
   &= \mathrm{P}_c(\{T(\boldsymbol{\gamma})\})
   \end{aligned}
   $$
   이다. 따라서 윌슨 알고리즘에서 생성나무 $T$가 나올 확률은 $w(T) / \mathrm{W}_c$이고, 뿌리와 차례를 어떻게 정해도 같다.
6. (무작위 생성나무의 경로) $y, \rho_0 \in V$가 서로 다르고 $\gamma \in \mathcal{S}_{V - \{\rho_0\}}(y)$라 하자. 무게에 비례하는 무작위 생성나무 $T$에서 $y$에서 $\rho_0$으로 가는 경로가 $\gamma$일 확률은 $\lambda_{V - \{\rho_0\}}(\gamma)$이다. 곧 이 경로의 분포는 $y$에서 $\rho_0$에 처음 닿을 때까지의 걷기에서 고리를 지운 경로의 분포와 같다.
:::

:::english
Networks, simple paths, $G_c = (V, E_c)$ and $c_x$ are as in the item on networks; $\mathcal{S}_D(y)$, $\lambda_D(\gamma)$ and $\mathsf{d}(D)$ as in the item on the loop-erased walk; $\mathsf{ST}_c$, $w(T)$, $\mathrm{W}_c$, $\mathrm{P}_c$ and products over finite sets as in the item on weights of spanning trees. Let $(V, c)$ be a connected network with $V$ finite. A single point and loops are allowed.

**Root and order.** Fix a point $\rho_0 \in V$, the **root**, and a bijection $\sigma : \{1, \dots, |V|\} \to V$, the **order** of the points. For $K \subseteq V$ with $K \ne V$ let $\operatorname{first}(K)$ be $\sigma(i)$ for the least $i$ with $\sigma(i) \notin K$, that is, the earliest point not in $K$.

**One stage.** Let $\rho_0 \in K \subseteq V$, $K \ne V$ and $y = \operatorname{first}(K)$. Walk from $y$ until $K$ is first reached, that is, until $V - K$ is first left, and erase the loops. The possible results are the elements of $\mathcal{S}_{V-K}(y)$, and $\gamma$ results with probability $\lambda_{V-K}(\gamma)$. Write $K \cup \operatorname{im} \gamma$ for $K$ together with the points visited by $\gamma$.

**Records.** Let $\rho_0 \in K \subseteq V$ and let $s$ be a nonnegative integer. A sequence $\boldsymbol{\gamma} = (\gamma_1, \dots, \gamma_s)$ is a **record** starting at $K$ if, with $K_0 = K$ and $K_i = K_{i-1} \cup \operatorname{im} \gamma_i$, we have $K_{i-1} \ne V$ and $\gamma_i \in \mathcal{S}_{V - K_{i-1}}(\operatorname{first}(K_{i-1}))$ for $1 \le i \le s$, and $K_s = V$. Write $\operatorname{Rcd}(K)$ for the set of records starting at $K$. If $K = V$, the only record is the empty sequence, with $s = 0$. For a record put
$$
q(\boldsymbol{\gamma}) = \lambda_{V - K_0}(\gamma_1) \cdots \lambda_{V - K_{s-1}}(\gamma_s)
$$
(the empty product is $1$), and call it the **probability** that the procedure leaves $\boldsymbol{\gamma}$. The product expresses that each stage uses a fresh walk, separate from the earlier ones. The walks of different stages are not placed on one probability space. For a record starting at $\{\rho_0\}$, let $T(\boldsymbol{\gamma})$ be the graph on $V$ whose edges are all the sets $\{\gamma_i(h - 1), \gamma_i(h)\}$ given by the steps of $\gamma_1, \dots, \gamma_s$. The procedure that starts at $\{\rho_0\}$, obtains a record and forms $T(\boldsymbol{\gamma})$ is called **Wilson's algorithm**.

The following hold.

1. (It ends, and the probabilities add up to 1) If $\rho_0 \in K \subseteq V$, then $\operatorname{Rcd}(K)$ is a nonempty finite set, the length $s$ of each of its elements is at most $|V - K|$, and $\sum_{\boldsymbol{\gamma} \in \operatorname{Rcd}(K)} q(\boldsymbol{\gamma}) = 1$.
2. (A tree is produced) If $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$, then $T(\boldsymbol{\gamma}) \in \mathsf{ST}_c$. Moreover, for $0 \le i \le s$ the graph on $K_i$ whose edges come from the steps of $\gamma_1, \dots, \gamma_i$ is a tree.
3. (Records and spanning trees) The map $\boldsymbol{\gamma} \to T(\boldsymbol{\gamma})$ is a bijection from $\operatorname{Rcd}(\{\rho_0\})$ to $\mathsf{ST}_c$. If $T = T(\boldsymbol{\gamma})$, then $\gamma_i$ is the path of $T$ from $\operatorname{first}(K_{i-1})$ to $\rho_0$, cut off where it first reaches $K_{i-1}$.
4. (The probability of a record) If $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$, then $q(\boldsymbol{\gamma})$ is $w(T(\boldsymbol{\gamma}))$ divided by $\mathsf{d}(V - \{\rho_0\}) \prod_{x \in V - \{\rho_0\}} c_x$.
5. (Wilson's theorem) For every $\rho_0 \in V$ we have $\mathrm{W}_c = \mathsf{d}(V - \{\rho_0\}) \prod_{x \in V - \{\rho_0\}} c_x$, and for every $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$ we have $q(\boldsymbol{\gamma}) = w(T(\boldsymbol{\gamma})) / \mathrm{W}_c = \mathrm{P}_c(\{T(\boldsymbol{\gamma})\})$. Hence the probability that Wilson's algorithm produces a spanning tree $T$ is $w(T) / \mathrm{W}_c$, whatever the root and the order.
6. (Paths in the random spanning tree) Let $y, \rho_0 \in V$ be distinct and let $\gamma \in \mathcal{S}_{V - \{\rho_0\}}(y)$. The probability that the path from $y$ to $\rho_0$ in the random spanning tree $T$ weighted by $c$ is $\gamma$ equals $\lambda_{V - \{\rho_0\}}(\gamma)$. In other words, this path has the same distribution as the loop erasure of the walk from $y$ until it first reaches $\rho_0$.
:::

## 직관

생성나무를 무게에 비례하는 확률로 하나 고르고 싶다고 합시다. 나무를 모두 늘어놓고 고르는 방법은 점이 조금만 많아져도 쓸 수 없습니다. 윌슨 알고리즘은 나무를 늘어놓지 않고 걷기만으로 나무를 만듭니다. 뿌리 하나를 심어 두고, 아직 나무에 들지 않은 점에서 나무에 닿을 때까지 헤매며 걷고, 헛걸음을 지운 길을 가지로 붙입니다. 모든 점이 들어올 때까지 되풀이합니다.

놀라운 것은 나온 나무의 확률이 걷기를 시작하는 차례와 상관없다는 것입니다. 까닭은 단계마다의 확률이 두 부분으로 되어 있기 때문입니다. 하나는 지나온 걸음의 전도도를 점의 전체 전도도로 나눈 것이고, 이것을 모든 단계에서 곱하면 뿌리가 아닌 점마다 한 번씩 부모로 가는 변이 나와 나무의 무게가 됩니다. 다른 하나는 헛걸음의 몫인 $\mathsf{d}$의 비입니다. 한 단계의 분자는 다음 단계의 분모여서 차례로 지워지고, 처음의 분모와 마지막의 $\mathsf{d}(\emptyset) = 1$만 남습니다. 남은 것에는 어느 나무였는지가 들어 있지 않습니다.

그러면 비례상수는 셈하지 않아도 정해집니다. 확률을 모두 더하면 $1$이므로 상수의 역수가 나무의 무게의 합입니다. 이것이 행렬식으로 생성나무를 세는 정리로 이어집니다.

절차가 끝나지 않을 걱정은 (1)에서 다룹니다. 한 단계에서 쓰는 수 $\lambda_{V-K}(\gamma)$는 유한한 시각까지의 확률의 극한이고, 남을 수 있는 경로 전체에서 더하면 $1$입니다. 단계는 많아야 $|V| - 1$번입니다.

## 증명

:::idea
기록을 첫 경로와 나머지 기록으로 나누는 귀납으로 (1)과 (4)를 보인다. (4)에서는 $\mathsf{d}$의 비가 줄줄이 지워지고, 뿌리가 아닌 점마다 $1/c_x$가 한 번, 나무의 변마다 전도도가 한 번 나온다. (1)의 합 $1$과 (3)의 전단사에서 $\mathrm{W}_c$가 정해진다.
:::

:::hint
$\gamma_1$을 떼어 내면 나머지 $(\gamma_2, \dots, \gamma_s)$는 어느 집합에서 시작하는 기록입니까? $|V - K|$에 대한 귀납법을 써 봅시다.
:::

:::hint
(3)에서 단사인 것은 나무 $T$와 $K_{i-1}$만으로 $\gamma_i$가 정해지기 때문입니다. $\gamma_i$의 끝 점에서 뿌리까지 가는 길이 $K_{i-1}$ 안에 이미 있습니다.
:::

:::hint
(4)에서 한 단계의 확률을 [[loop-erased-walk-distribution|고리를 지운 걷기의 분포]]의 (5)로 쓰고, $\gamma_1$이 지난 점을 뺀 집합이 다음 단계의 집합과 같다는 것을 확인합니다.
:::

:::proof
"걷기의 (n)"은 고리를 지운 걷기의 분포의 (n)을, "곱의 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (n)을, "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다. 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]과 환 $\mathbb{R}$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]에서 따로 정했지만, 둘 다 빈 곱이 $1$이고 끝항을 떼는 식이 같으므로 길이에 대한 귀납법으로 같은 수이다.

$\rho_0 \in K \subseteq V$, $K \ne V$이고 $y = \operatorname{first}(K)$, $\gamma \in \mathcal{S}_{V-K}(y)$가 $j$에서의 값이 $y_j$인 $m$걸음 경로라 하자. $y \notin K$이므로 $m \ge 1$이다. $y_0, \dots, y_{m-1}$은 $V - K$의 서로 다른 점이고 $y_m \in K$이다. 따라서
$$
(K \cup \operatorname{im} \gamma) - K = \{y_0, \dots, y_{m-1}\}
$$
이고, $|V - (K \cup \operatorname{im} \gamma)| = |V - K| - m$이다. $V - K$는 $V$가 아닌 유한집합이므로 걷기의 진술을 쓸 수 있다.

**(1)의 증명.** $|V - K|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $K = V$이면 기록은 빈 열 하나이고 $s = 0$, $q = 1$이다. $K \ne V$이고 $y = \operatorname{first}(K)$라 하자. 기록의 정의에 의해 $(\gamma_1, \dots, \gamma_s)$를 $\gamma_1$과 $(\gamma_2, \dots, \gamma_s)$로 나누는 것은, $\operatorname{Rcd}(K)$에서 $\gamma \in \mathcal{S}_{V-K}(y)$와 $\boldsymbol{\gamma}' \in \operatorname{Rcd}(K \cup \operatorname{im} \gamma)$의 순서쌍 $(\gamma, \boldsymbol{\gamma}')$ 전체의 집합으로의 전단사이고, 실수의 유한 곱의 (2)에 의해 $q$의 값은 $\lambda_{V-K}(\gamma)\, q(\boldsymbol{\gamma}')$이다. 걷기의 (3)에 의해 $\mathcal{S}_{V-K}(y)$는 공집합이 아닌 유한집합이다. $|V - (K \cup \operatorname{im} \gamma)| < |V - K|$이므로 귀납 가정에 의해 $\operatorname{Rcd}(K)$는 공집합이 아닌 유한집합이고, 원소의 길이는 $1 + (|V - K| - 1)$ 이하이다. $\gamma_1$이 무엇인지로 나누어 더하면(합의 (3), (6)) 귀납 가정과 걷기의 (3)에 의해
$$
\begin{aligned}
&\sum_{\boldsymbol{\gamma} \in \operatorname{Rcd}(K)} q(\boldsymbol{\gamma}) \\
&\quad = \sum_{\gamma \in \mathcal{S}_{V-K}(y)} \lambda_{V-K}(\gamma) = 1
\end{aligned}
$$
이다.

**(2)의 증명.** $\gamma_1, \dots, \gamma_i$의 걸음마다의 변의 집합을 $E_i$라 하자. 단순 경로의 걸음은 전도도가 양수인 서로 다른 두 점 사이의 것이므로 $E_i \subseteq E_c$이다. $i$에 대한 귀납법으로 $(K_i, E_i)$가 나무임을 보인다. $(K_0, E_0) = (\{\rho_0\}, \emptyset)$은 나무이다([[tree|나무와 숲]]의 (4)). $(K_{i-1}, E_{i-1})$이 나무이고 $\gamma_i$가 $j$에서의 값이 $y_j$인 $m$걸음 경로라 하자. $K_i$는 $K_{i-1}$에 점 $m$개를 더한 것이다. $\gamma_i$의 변 $m$개는 서로 다르고([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)), 저마다 $K_{i-1}$에 들지 않는 점 $y_{j}$ ($j < m$)를 가지므로 $E_{i-1}$에 들지 않는다. 따라서
$$
\begin{aligned}
|E_i| &= |E_{i-1}| + m \\
&= (|K_{i-1}| - 1) + m = |K_i| - 1
\end{aligned}
$$
이다. $y_0, \dots, y_{m-1}$은 모두 $\gamma_i$를 따라 $y_m \in K_{i-1}$과 이어져 있으므로 $(K_i, E_i)$는 연결 그래프이다. [[characterizations-of-trees|나무의 판정]]의 (ii)에 의해 $(K_i, E_i)$는 나무이다. $i = s$이면 $K_s = V$이고 $T(\boldsymbol{\gamma}) = (V, E_s)$는 $G_c$의 생성나무이다.

**(3)의 증명.** $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$이고 $T = T(\boldsymbol{\gamma})$, $1 \le i \le s$라 하자. $\gamma_i$의 끝 점 $z$는 $K_{i-1}$에 있고 $(K_{i-1}, E_{i-1})$은 나무이므로, $z$에서 $\rho_0$으로 가고 $K_{i-1}$의 점만 지나는 $T$의 경로가 있다. $\gamma_i$에서 $z$보다 앞의 점은 모두 $K_{i-1}$ 밖에 있으므로, $\gamma_i$와 이 경로를 이은 것은 단사이고 $\operatorname{first}(K_{i-1})$에서 $\rho_0$으로 가는 $T$의 하나뿐인 경로이다([[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)). 이 경로가 $K_{i-1}$에 처음 닿는 점은 $z$이다. 이것이 둘째 문장이다.

*단사.* 두 기록의 $T(\boldsymbol{\gamma})$가 같다고 하자. 둘 다 $K_0 = \{\rho_0\}$이고, $K_{i-1}$이 같으면 방금 보인 것에 의해 $K_{i-1} = V$가 아닌 한 $\gamma_i$가 같으며 따라서 $K_i$도 같다. 기록은 $K_i = V$일 때 끝나므로 두 기록은 같다.

*전사.* $T \in \mathsf{ST}_c$라 하자. $\rho_0 \in K \subseteq V$이면 걸음마다의 변이 모두 $T$의 변인 기록이 $\operatorname{Rcd}(K)$에 있음을 $|V - K|$에 대한 귀납법으로 보인다. $K = V$이면 빈 열이다. $K \ne V$이면 $\operatorname{first}(K)$에서 $\rho_0$으로 가는 $T$의 경로를 $K$에 처음 닿는 곳까지 자른 것을 $\gamma$라 하자. $\rho_0 \in K$이므로 그런 곳이 있다. $\gamma$는 $(V, c)$의 단순 경로이고 끝 점보다 앞의 점은 모두 $V - K$에, 끝 점은 $K$에 있으므로 $\gamma \in \mathcal{S}_{V-K}(\operatorname{first}(K))$이다. $K \cup \operatorname{im} \gamma$에 귀납 가정을 써서 얻은 기록의 앞에 $\gamma$를 붙인다. $K = \{\rho_0\}$일 때 이렇게 얻은 $\boldsymbol{\gamma}$에서 $T(\boldsymbol{\gamma})$의 변은 모두 $T$의 변이고, 둘 다 생성나무이므로 변의 개수가 $|V| - 1$로 같다. 따라서 $T(\boldsymbol{\gamma}) = T$이다.

**(4)의 증명.** $\rho_0 \in K \subseteq V$이고 $\boldsymbol{\gamma} \in \operatorname{Rcd}(K)$일 때, $\gamma_1, \dots, \gamma_s$의 걸음마다의 변의 집합을 $E(\boldsymbol{\gamma})$라 하자. $|V - K|$에 대한 귀납법으로
$$
\begin{aligned}
q(\boldsymbol{\gamma}) &= \frac{1}{\mathsf{d}(V - K)} \prod_{x \in V - K} \frac{1}{c_x} \\
&\qquad \cdot \prod_{e \in E(\boldsymbol{\gamma})} c(e)
\end{aligned}
$$
임을 보인다. $K = V$이면 $\mathsf{d}(\emptyset) = 1$이고 두 곱은 빈 곱이므로 양변이 $1$이다. $K \ne V$라 하고 $\gamma = \gamma_1$이 $j$에서의 값이 $y_j$인 $m$걸음 경로, $K' = K \cup \operatorname{im} \gamma$, $\boldsymbol{\gamma}' = (\gamma_2, \dots, \gamma_s) \in \operatorname{Rcd}(K')$이라 하자. $V - K$에서 $y_0, \dots, y_{m-1}$을 뺀 집합은 $V - K'$이므로 걷기의 (5)에 의해
$$
\begin{aligned}
\lambda_{V-K}(\gamma) &= \frac{\mathsf{d}(V - K')}{\mathsf{d}(V - K)} \\
&\quad \cdot p(y_0, y_1) \cdots p(y_{m-1}, y_m)
\end{aligned}
$$
이다. $p(y_{j-1}, y_j) = c(y_{j-1}, y_j) / c_{y_{j-1}}$이다. $y_0, \dots, y_{m-1}$은 $K' - K$의 점을 한 번씩 늘어놓은 것이고, $\{y_{j-1}, y_j\}$ ($1 \le j \le m$)는 $\gamma$의 걸음마다의 변의 집합 $E(\gamma)$의 원소를 한 번씩 늘어놓은 것이므로, 곱의 (2)의 (i), (3), (4)의 (i)에 의해
$$
\begin{aligned}
&p(y_0, y_1) \cdots p(y_{m-1}, y_m) \\
&\quad = \prod_{x \in K' - K} \frac{1}{c_x} \prod_{e \in E(\gamma)} c(e)
\end{aligned}
$$
이다. $V - K$는 서로소인 $K' - K$와 $V - K'$의 합집합이다. $\gamma_2, \dots, \gamma_s$의 걸음마다의 변은 저마다 $K'$에 들지 않는 점을 가지고 $E(\gamma)$의 변은 $K'$의 부분집합이므로, $E(\boldsymbol{\gamma})$는 서로소인 $E(\gamma)$와 $E(\boldsymbol{\gamma}')$의 합집합이다. $q(\boldsymbol{\gamma}) = \lambda_{V-K}(\gamma)\, q(\boldsymbol{\gamma}')$에 귀납 가정을 넣으면 $\mathsf{d}(V - K')$이 지워지고, 곱의 (6)의 (i)에 의해 바라던 식이 된다.

$K = \{\rho_0\}$이면 $E(\boldsymbol{\gamma})$는 $T(\boldsymbol{\gamma})$의 변 집합이므로 마지막 곱은 $w(T(\boldsymbol{\gamma}))$이다. 곱의 (4)에 의해 $1/c_x$의 곱은 $c_x$의 곱의 역수이다. 이것이 (4)이다.

**(5)의 증명.** $M = \mathsf{d}(V - \{\rho_0\}) \prod_{x \in V - \{\rho_0\}} c_x$라 하자. 걷기의 (4)의 (i)과 $c_x > 0$에 의해 $M > 0$이다. (1), (4)와 전단사 (3)에 의해
$$
\begin{aligned}
1 &= \sum_{\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})} \frac{w(T(\boldsymbol{\gamma}))}{M} \\
&= \frac{1}{M} \sum_{T \in \mathsf{ST}_c} w(T) = \frac{\mathrm{W}_c}{M}
\end{aligned}
$$
이다. 따라서 $M = \mathrm{W}_c$이고, (4)에서 $q(\boldsymbol{\gamma}) = w(T(\boldsymbol{\gamma})) / \mathrm{W}_c$이다. $w(T) / \mathrm{W}_c$에는 뿌리와 차례가 나오지 않는다.

**(6)의 증명.** $\sigma(1) = y$인 차례 $\sigma$를 쓴다. 아무 차례에서 $y$와 첫 점을 맞바꾸면 되므로 그런 차례는 있다. $\operatorname{first}(\{\rho_0\}) = y$이다. (3)에 의해 $T(\boldsymbol{\gamma})$에서 $y$에서 $\rho_0$으로 가는 경로는 $\{\rho_0\}$에 처음 닿는 곳, 곧 끝까지의 경로이고 $\gamma_1$과 같다. (5)와 (3)에 의해 구하는 확률은 $\gamma_1 = \gamma$인 $\boldsymbol{\gamma} \in \operatorname{Rcd}(\{\rho_0\})$ 전체에서 더한 $q(\boldsymbol{\gamma})$의 합이고, (1)의 증명의 전단사와 $K = \{\rho_0\} \cup \operatorname{im} \gamma$에서의 (1)에 의해 이 합은 $\lambda_{V - \{\rho_0\}}(\gamma) \cdot 1$이다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형에서 세 가지 차례]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이면 $c_1 = 4$, $c_2 = 3$, $c_3 = 5$이고 $\mathrm{W}_c = 11$입니다. 변이 $\{1, 3\}$, $\{2, 3\}$인 나무(무게 $6$)가 나올 확률을 세 방법으로 구해 봅시다.

- 뿌리 $3$, 차례 $1, 2, 3$: $\gamma_1$은 $1, 3$이고 $\gamma_2$는 $2, 3$입니다. $\mathsf{d}(\{1, 2\}) = 1 - \frac{1}{4} \cdot \frac{1}{3} = \frac{11}{12}$이므로 첫 단계의 확률은 $\frac{12}{11} \cdot \frac{3}{4} = \frac{9}{11}$입니다. 둘째 단계는 $2$에서 떠나 $\{1, 3\}$에 닿는 것이고 $3$에 닿을 확률은 $\frac{2}{3}$입니다. 곱은 $\frac{6}{11}$입니다.
- 뿌리 $3$, 차례 $2, 1, 3$: 첫 단계 $2, 3$의 확률은 $\frac{12}{11} \cdot \frac{2}{3} = \frac{8}{11}$, 둘째 단계 $1, 3$은 $\frac{3}{4}$입니다. 곱은 $\frac{6}{11}$입니다.
- 뿌리 $1$, 차례 $2, 3, 1$: 이 나무에서 $2$는 $3$을 거쳐 $1$로 가므로 한 단계 $2, 3, 1$로 끝납니다. $\mathsf{d}(\{2, 3\}) = 1 - \frac{2}{3} \cdot \frac{2}{5} = \frac{11}{15}$이고 확률은 $\frac{15}{11} \cdot \frac{2}{3} \cdot \frac{3}{5} = \frac{6}{11}$입니다.

단계마다의 확률은 다르지만 곱은 모두 $\frac{6}{11} = \frac{w(T)}{\mathrm{W}_c}$입니다.
:::

:::example[서로 이웃인 네 점에서 두 점을 잇는 경로]
점이 $1, 2, 3, 4$이고 서로 다른 두 점 사이의 전도도가 모두 $1$이면 [[loop-erased-walk-distribution|고리를 지운 걷기의 분포]]의 예시에서 $1$에서 $4$에 닿을 때까지의 걷기의 고리를 지운 경로가 $1, 4$일 확률은 $\frac{1}{2}$, $1, 2, 4$일 확률은 $\frac{3}{16}$, $1, 2, 3, 4$일 확률은 $\frac{1}{16}$입니다. (6)에 의해 이것은 균등하게 고른 생성나무에서 $1$에서 $4$로 가는 경로의 확률입니다. 생성나무는 $16$개이므로 변 $\{1, 4\}$를 갖는 것이 $8$개, 경로 $1, 2, 4$를 갖는 것이 $3$개, 경로 $1, 2, 3, 4$ 자신인 것이 $1$개입니다.
:::

:::counterexample[사이클이 생기지 않게 변을 차례로 넣는 방법]
생성나무를 만드는 다른 방법으로, 변 전체를 무작위로 늘어놓고 앞에서부터 보면서 사이클이 생기지 않으면 넣는 것이 있습니다. 서로 이웃인 네 점에서 이렇게 하면 한 점이 나머지 셋과 이웃인 나무는 저마다 $\frac{1}{15} = \frac{12}{180}$, 네 점이 한 줄로 이어진 나무는 저마다 $\frac{11}{180}$의 확률로 나옵니다. 전도도가 모두 같은데도 균등하지 않습니다. 나무를 만드는 절차이기만 하면 무게에 비례하는 분포가 나오는 것이 아닙니다.
:::

:::counterexample[첫걸음의 확률로 대신한 셈]
위의 삼각형에서 뿌리가 $3$일 때 $1$에서 떠난 첫걸음이 $3$일 확률은 $\frac{3}{4}$이지만, $1$에서 $3$으로 가는 가지가 $1, 3$일 확률은 $\frac{9}{11}$입니다. $2$로 갔다가 $1$로 돌아온 뒤 $3$으로 가도 가지는 $1, 3$이기 때문입니다. 단계마다의 확률은 전이확률의 곱이 아니라 $\lambda_{V-K}$로 셈해야 합니다.
:::

## 확인 질문

:::check[점이 하나뿐이면 윌슨 알고리즘은 무엇을 하는가?]
$K_0 = \{\rho_0\} = V$이므로 한 번도 걷지 않고 끝납니다. 기록은 빈 열 하나, 나무는 변이 없는 그래프이고 확률은 빈 곱 $1$입니다. (5)의 오른쪽은 $\mathsf{d}(\emptyset)$과 빈 곱의 곱 $1$이고 $\mathrm{W}_c = 1$입니다. 이 점에 있는 고리는 셈에 나타나지 않습니다.
:::

:::check[고리의 전도도를 바꾸면 $\mathsf{d}(V - \{\rho_0\})$ 과 (5)의 오른쪽은 달라지는가?]
$\mathsf{d}(V - \{\rho_0\})$은 달라질 수 있지만 (5)의 오른쪽은 그대로입니다. 왼쪽의 $\mathrm{W}_c$에 고리가 나오지 않기 때문입니다. 한 점 $x$의 고리를 키우면 $c_x$가 커지는 만큼 $\mathsf{d}$가 작아집니다. 제자리에 머무는 시간이 길어져도 만들어지는 나무의 분포는 같습니다.
:::

:::check[둘째 단계부터의 출발점을 앞 단계에서 남은 경로를 보고 정해도 나무의 확률은 같은가?]
같습니다. (1)과 (4)의 귀납은 $K$마다 $K$ 밖의 출발점이 하나로 정해져 있다는 것만 씁니다. 지금까지의 경로에 따라 다른 규칙으로 정해도 $\mathsf{d}$의 비는 똑같이 지워지고 (4)의 오른쪽이 나옵니다. 다만 규칙은 걷기 전에 정해져 있어야 합니다. 걸어 본 결과를 보고 출발점을 고르면 단계의 확률이 $\lambda_{V-K}$가 아니게 됩니다.
:::
