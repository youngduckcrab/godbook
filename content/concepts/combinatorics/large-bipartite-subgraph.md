---
title: 변을 절반 넘게 남기는 이분 부분그래프
title_en: Bipartite Subgraphs with More Than Half of the Edges
aliases: [큰 이분 부분그래프, 큰 절단, 꼭짓점을 둘로 나누기, large bipartite subgraph, large cut, max-cut bound]
kind: theorem
field: combinatorics
msc: ["05C35", "05D40"]
level: undergrad
summary: "변이 있는 모든 그래프에서 꼭짓점을 두 쪽으로 나누어 변의 절반보다 많은 변이 두 쪽을 잇게 할 수 있음을 기댓값으로 증명한다. 꼭짓점이 2l개이면 두 쪽의 크기를 같게 하면서 변의 l/(2l − 1) 배 이상을 남길 수 있음을 보인다."
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, binomial-coefficient, number-of-functions, number-of-subsets-of-given-size, graph, subgraph, bipartite-graph, uniform-distribution, expectation-by-indicators, first-moment-principle]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.7. Further exercises, Exercise 6.11, p. 318"
    checked: original
    note: "출처의 연습문제는 꼭짓점마다 이웃의 절반 이하만 자기와 같은 색인 두 색칠이 있다는 것이다. 그런 색칠에서 꼭짓점마다 이웃의 절반 이상이 다른 색이므로, 차수를 모두 더하면 두 색을 잇는 변이 변의 절반 이상이라는 (1)의 앞부분이 나온다. 힌트는 아무 색칠에서 시작해 조금씩 고치라는 것이고, 확인 질문 '꼭짓점을 하나씩 옮기기'가 그 생각이다. 이 항목의 증명은 기댓값을 쓰는 다른 길이며 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]]의 것이고, 생성 부분그래프는 [[subgraph|부분그래프]], 이분 그래프와 이분할은 [[bipartite-graph|이분 그래프]]의 것이다. $G = (V, E)$가 그래프이고 $A \subseteq V$일 때, 한 끝만 $A$에 있는 변 전체의 집합을 이 항목에서
$$
E_A = \{e \in E : |e \cap A| = 1\}
$$
로 쓴다. $(V, E_A)$는 $G$의 생성 부분그래프이고 $(A, V - A)$를 이분할로 갖는 이분 그래프이다. 다음이 성립한다.

1. (절반) $|E_A| \ge |E|/2$인 $A \subseteq V$가 있다. $E \ne \emptyset$이면 $|E_A| > |E|/2$인 $A \subseteq V$가 있다.
2. (두 쪽의 크기가 같을 때) $l$이 자연수이고 $|V| = 2l$이면, $|A| = l$이고
   $$
   |E_A| \ge \frac{l}{2l - 1} \cdot |E|
   $$
   인 $A \subseteq V$가 있다.
:::

:::english
Graphs are as in the entry on graphs, spanning subgraphs as in the entry on subgraphs, and bipartite graphs and bipartitions as in the entry on bipartite graphs. For a graph $G = (V, E)$ and $A \subseteq V$, in this entry we write
$$
E_A = \{e \in E : |e \cap A| = 1\}
$$
for the set of all edges with exactly one end in $A$. Then $(V, E_A)$ is a spanning subgraph of $G$ and a bipartite graph with bipartition $(A, V - A)$. The following hold.

1. (Half) There is $A \subseteq V$ with $|E_A| \ge |E|/2$. If $E \ne \emptyset$, there is $A \subseteq V$ with $|E_A| > |E|/2$.
2. (Two sides of equal size) If $l$ is a natural number and $|V| = 2l$, there is $A \subseteq V$ with $|A| = l$ and
   $$
   |E_A| \ge \frac{l}{2l - 1} \cdot |E|.
   $$
:::

## 직관

사람들을 두 방에 나누어 넣어, 서로 사이가 나쁜 두 사람이 되도록 다른 방에 있게 하려 합니다. 사람마다 동전을 던져 방을 정하면, 사이가 나쁜 두 사람이 다른 방에 들어갈 확률은 $1/2$입니다. 그러니 평균적으로 나쁜 사이의 절반이 갈라집니다. 평균이 절반이면 절반 이상을 가르는 방 배정이 있습니다.

사이가 나쁜 두 사람이 있으면 조금 더 얻을 수 있습니다. 모두를 한 방에 넣는 배정은 나쁜 사이를 하나도 가르지 못합니다. 평균보다 못한 배정이 있으니 평균보다 나은 배정도 있습니다. 이것이 (1)의 뒷문장입니다.

(2)는 동전 대신 처음부터 $l$명씩 나누는 배정만 생각하는 것입니다. 한 사람의 방이 정해지면 나머지 $2l - 1$명 가운데 $l$명이 다른 방에 들어가므로, 정해진 다른 한 사람이 다른 방일 확률은 $l/(2l - 1)$이고 이것은 $1/2$보다 큽니다.

## 증명

:::idea
$V$의 부분집합 전체, 또는 원소가 $l$개인 부분집합 전체의 균등 확률공간에서 $|E_A|$의 기댓값을 변마다 나누어 구한다.
:::

:::hint
변 $\{u, v\}$를 하나 정하고, $u$와 $v$ 가운데 정확히 하나만 품는 부분집합 $A$가 몇 개인지 세어 보세요.
:::

:::proof
$E_A \subseteq E$이므로 $(V, E_A)$는 $G$의 생성 부분그래프이다([[subgraph|부분그래프]]의 (5)의 (i)). $e \in E_A$이면 $|e| = 2$이므로 $e \cap A$와 $e \cap (V - A)$는 원소를 하나씩 갖는다. 따라서 $(A, V - A)$는 $(V, E_A)$의 이분할이다.

$\mathcal{T}$가 $\mathscr{P}(V)$의 공집합이 아닌 부분집합이고 그 위의 균등 확률공간의 확률을 $P$라 하자. $e \in E$마다 $D_e = \{A \in \mathcal{T} : |e \cap A| = 1\}$로 두면 $|E_A| = |\{e \in E : A \in D_e\}|$이므로, [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $A$에서의 값이 $|E_A|$인 확률변수의 기댓값은 $\sum_{e \in E} P(D_e)$이다.

**(1)의 증명.** $\mathcal{T} = \mathscr{P}(V)$로 두고 $n = |V|$라 하자. $|\mathcal{T}| = 2^n$이다([[number-of-functions|멱집합의 원소의 개수]]의 (5)의 (ii)). $e = \{u, v\} \in E$이면 $n \ge 2$이다. $u$를 품고 $v$를 품지 않는 $A$는 $V - e$의 부분집합에 $u$를 더한 것이므로 $2^{n-2}$개이고, $v$만 품는 것도 $2^{n-2}$개이다. 따라서 $|D_e| = 2 \cdot 2^{n-2} = 2^{n-1}$이고 $P(D_e) = 1/2$이며, 기댓값은 $|E|/2$이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (4)에 의해 $|E_A| \ge |E|/2$인 $A$가 있다. $E \ne \emptyset$이면 $A = \emptyset$에서 $|E_A| = 0 < |E|/2$이므로 같은 (4)의 마지막 문장에 의해 $|E_A| > |E|/2$인 $A$가 있다.

**(2)의 증명.** $\mathcal{T} = \mathscr{P}_l(V)$로 두자. [[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)에 의해 $|\mathcal{T}| = C(2l, l) \ge 1$이다. $e = \{u, v\} \in E$라 하자. $u$를 품고 $v$를 품지 않는 $A \in \mathcal{T}$는 $V - e$의 원소가 $l - 1$개인 부분집합에 $u$를 더한 것이므로 $C(2l - 2, l - 1)$개이고, $v$만 품는 것도 같은 개수이다. 따라서
$$
P(D_e) = \frac{2\,C(2l - 2, l - 1)}{C(2l, l)}
$$
이다. 파스칼 규칙과 [[binomial-coefficient|이항계수]]의 (3)에 의해
$$
\begin{aligned}
&C(2l, l) \\
&\quad = C(2l - 1, l - 1) + C(2l - 1, l) \\
&\quad = 2\,C(2l - 1, l)
\end{aligned}
$$
이고, 이항계수의 (4)에 의해 $l \cdot C(2l - 1, l) = (2l - 1) \cdot C(2l - 2, l - 1)$이다. 따라서 $P(D_e) = l/(2l - 1)$이고 기댓값은 $|E| \cdot l/(2l - 1)$이다. 기댓값으로 존재를 보이는 원리의 (4)에 의해 구하는 $A$가 있다.
:::

## 예시와 반례

:::example[꼭짓점이 넷인 완전그래프]
$K_4$는 변이 $6$개입니다. (2)에 $l = 2$를 넣으면 $|A| = 2$이고 $|E_A| \ge \frac{2}{3} \cdot 6 = 4$인 $A$가 있습니다. 실제로 원소가 $2$개인 모든 $A$에서 $|E_A| = 2 \cdot 2 = 4$입니다. 원소가 하나인 $A$에서는 $3$이므로 $4$가 가장 큰 값입니다. 이 그래프에서는 (2)의 어림이 등호입니다.
:::

:::example[길이 5 인 사이클]
꼭짓점이 $1, 2, 3, 4, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프에서 $A = \{1, 3\}$이면 $\{4, 5\}$를 뺀 네 변이 $E_A$에 듭니다. 다섯 변을 모두 $E_A$에 들게 할 수는 없습니다. 그러려면 $1$부터 차례로 $A$의 안과 밖을 번갈아야 하는데, 꼭짓점이 홀수 개라 $5$와 $1$이 같은 쪽이 되기 때문입니다. (1)이 약속하는 것은 $5/2$보다 많은 변, 곧 $3$개 이상입니다.
:::

:::counterexample[변이 없는 그래프]
$E = \emptyset$이면 모든 $A$에서 $|E_A| = 0 = |E|/2$입니다. (1)의 뒷문장에서 $E \ne \emptyset$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점을 하나씩 옮기기]
$|E_A|$가 가장 큰 $A \subseteq V$를 잡으면, 각 꼭짓점 $v$의 이웃 가운데 $v$와 다른 쪽에 있는 것이 절반 이상임을 보이세요. 여기서 (1)의 앞문장이 다시 나오나요?

---

$v$와 다른 쪽에 있는 이웃이 $a$개, 같은 쪽에 있는 이웃이 $b$개라 합시다. $v$를 반대쪽으로 옮기면 $v$에 붙은 변 가운데 두 쪽을 잇는 것이 $a$개에서 $b$개로 바뀌고 다른 변은 그대로입니다. $|E_A|$가 가장 크므로 $b \le a$입니다. $a$를 모든 $v$에서 더하면 $E_A$의 변을 두 번씩 센 $2|E_A|$이고, $a + b$를 더하면 $2|E|$입니다. $2a \ge a + b$이므로 $4|E_A| \ge 2|E|$, 곧 $|E_A| \ge |E|/2$입니다. 확률을 쓰지 않는 다른 증명입니다.
:::

:::check[꼭짓점이 홀수 개일 때]
$|V| = 2l + 1$이고 $l \ge 1$일 때 $|A| = l$인 $A$만 생각하면 변 하나가 $E_A$에 들 확률은 얼마인가요?

---

$2\,C(2l - 1, l - 1)/C(2l + 1, l)$입니다. 흡수 등식 $l \cdot C(2l + 1, l) = (2l + 1) \cdot C(2l, l - 1)$과 $(l + 1) \cdot C(2l, l + 1) = 2l \cdot C(2l - 1, l)$을 쓰고, 대칭에 의해 $C(2l, l - 1) = C(2l, l + 1)$, $C(2l - 1, l) = C(2l - 1, l - 1)$임을 쓰면 $(l + 1)/(2l + 1)$이 됩니다. $l = 1$이면 $2 \cdot 1/3 = 2/3$으로 맞습니다. 따라서 이 경우에도 두 쪽의 크기를 $l$과 $l + 1$로 하면서 변의 $(l + 1)/(2l + 1)$배 이상을 남길 수 있습니다.
:::
