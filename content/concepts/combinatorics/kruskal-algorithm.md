---
title: 크러스컬의 알고리즘
title_en: Kruskal's Algorithm
aliases: [크러스컬의 알고리즘, 크러스컬 알고리즘, 최소 생성나무, 무게가 가장 작은 생성나무, 최소 생성 숲, Kruskal's algorithm, minimum spanning tree, minimum weight spanning tree]
kind: theorem
field: combinatorics
msc: ["05C85", "05B35"]
level: undergrad
summary: 그래프의 변에 무게가 있을 때, 가벼운 변부터 차례로 보며 사이클이 생기지 않으면 넣는다. 이렇게 얻은 변의 집합은 무게의 합이 가장 작은 생성 숲을 이루고, 그래프가 연결이면 무게가 가장 작은 생성나무를 이룬다. 무게가 서로 다르면 그런 생성 숲은 하나뿐이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, mathematical-induction, order-properties-of-reals, sum-over-a-finite-set, graph, subgraph, components-of-a-graph, cycle-in-a-graph, tree, spanning-tree, matroid, bases-of-a-matroid, graphic-matroid, greedy-algorithm-and-matroids]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Minimum Weight Spanning Trees, source/s_graphalgorithms_min-wt-span.ptx:75–88 (보조정리), 99–133 (Kruskal's Algorithm), 134–152 와 187–205 (두 알고리즘의 예), 210–212 (Comments on Efficiency)"
    checked: original
    note: "연결 그래프에서 알고리즘을 적고, 숲을 품는 생성나무 가운데 무게가 가장 작은 것에 관한 보조정리로 귀납하여 결과가 무게가 가장 작은 생성나무임을 보인다. 여기서는 그 보조정리를 쓰지 않고 그래프 매트로이드에 탐욕 알고리즘의 정리를 쓴다. 연결이 아닌 그래프와 (3)의 유일성을 함께 적었다. 같은 그래프에 크러스컬의 알고리즘과 프림의 알고리즘을 써서 다른 생성나무를 얻는 예는 반례 '무게가 같은 변이 있으면 하나뿐이 아닐 수 있다'와 같은 현상이고, 연결 성분을 기록해 두면 된다는 211번 줄의 말은 (2)의 판정과 겹친다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Kruskal.thy:7–15 (설명), 156 (늘리기)"
    checked: original
    note: "사이클이 없는 변의 집합들이 매트로이드를 이룬다는 것을 보이고 무게가 가장 작은 기저를 찾는 알고리즘의 한 경우로 크러스컬의 알고리즘을 얻는다. 이 항목이 따르는 길이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.6 Optimal Spanning Trees, 연습문제 1, 2, p.109"
    checked: original
    note: "본문은 한 꼭짓점에서 나무를 키우는 야르니크의 알고리즘을 다루고, 크러스컬의 알고리즘은 연습문제 1에 있다. 연결 그래프에서 무게가 서로 다르면 무게가 가장 작은 생성나무가 하나뿐이라는 것((3))은 연습문제 2이다. 연습문제 2 는 무게가 가장 작은 생성나무가 여럿인 그래프의 예도 묻는다. 반례 '무게가 같은 변이 있으면 하나뿐이 아닐 수 있다'가 그런 예이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.4.6 Exercise 5.10, p.181"
    checked: original
    note: "연결된 다중그래프에서 다리가 아닌 변 가운데 가장 무거운 것을 차례로 지우면 무게가 가장 작은 생성나무가 남는다는 연습문제이다. (1)과 같은 대상을 반대 방향의 알고리즘으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]], 이어져 있다와 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 숲은 [[tree|나무와 숲]], 생성나무와 생성 숲은 [[spanning-tree|생성나무]]의 것이다. 무게와 "무게가 작아지지 않는 나열"은 [[greedy-algorithm-and-matroids|탐욕 알고리즘과 매트로이드]]의 것이고, 무게의 합 $w(F) = \sum_{e \in F} w(e)$는 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

$G = (V, E)$는 그래프이고 $w : E \to \mathbb{R}$는 함수이며, $e_1, \dots, e_n$은 $w$의 무게가 작아지지 않는 $E$의 나열이다. 곧 $w(e_1) \le w(e_2) \le \dots \le w(e_n)$이다.

**크러스컬의 알고리즘.** $F_0 = \emptyset$으로 두고, $1 \le i \le n$에서 차례로 $(V, F_{i-1} \cup \{e_i\})$가 숲이면 $F_i = F_{i-1} \cup \{e_i\}$, 아니면 $F_i = F_{i-1}$로 정한다. 곧 가벼운 변부터 보며 사이클이 생기지 않으면 넣는다.

다음이 성립한다.

1. (무게가 가장 작은 생성 숲) $(V, F_n)$은 $G$의 생성 숲이고, $G$의 모든 생성 숲 $(V, F)$에서 $w(F_n) \le w(F)$이다. $G$가 연결 그래프이면 $(V, F_n)$은 $G$의 생성나무이고, $G$의 모든 생성나무 $(V, F)$에서 $w(F_n) \le w(F)$이다.
2. (연결 성분으로 판정하기) $1 \le i \le n$이고 $e_i = \{x, y\}$라 하자. $e_i \in F_n$인 것은 정확히 $x$와 $y$가 $(V, F_{i-1})$에서 이어져 있지 않을 때이고, 정확히 $x$와 $y$가 $(V, \{e_1, \dots, e_{i-1}\})$에서 이어져 있지 않을 때이다.
3. (유일성) $w$가 단사이면, $w(F) \le w(F')$이 $G$의 모든 생성 숲 $(V, F')$에서 성립하는 $G$의 생성 숲 $(V, F)$는 $(V, F_n)$ 하나뿐이다.
:::

:::english
Graphs, vertices and edges, connected vertices and the set $\mathcal{C}_G$ of all connected components, forests, spanning trees and spanning forests are as in the entries on graphs. Weights and "enumeration with non-decreasing weights" are as in the entry on the greedy algorithm and matroids, and the total weight $w(F) = \sum_{e \in F} w(e)$ is a sum over a finite set.

Let $G = (V, E)$ be a graph, let $w : E \to \mathbb{R}$ be a function, and let $e_1, \dots, e_n$ be an enumeration of $E$ with non-decreasing weights for $w$. That is, $w(e_1) \le w(e_2) \le \dots \le w(e_n)$.

**Kruskal's algorithm.** Put $F_0 = \emptyset$ and, for $1 \le i \le n$ in turn, let $F_i = F_{i-1} \cup \{e_i\}$ if $(V, F_{i-1} \cup \{e_i\})$ is a forest, and $F_i = F_{i-1}$ otherwise. That is, look at the edges from the lightest on and take an edge if it creates no cycle.

The following hold.

1. (Spanning forest of smallest weight) $(V, F_n)$ is a spanning forest of $G$, and $w(F_n) \le w(F)$ for every spanning forest $(V, F)$ of $G$. If $G$ is connected, then $(V, F_n)$ is a spanning tree of $G$, and $w(F_n) \le w(F)$ for every spanning tree $(V, F)$ of $G$.
2. (Deciding by connected components) Let $1 \le i \le n$ and $e_i = \{x, y\}$. Then $e_i \in F_n$ exactly when $x$ and $y$ are not connected in $(V, F_{i-1})$, and exactly when $x$ and $y$ are not connected in $(V, \{e_1, \dots, e_{i-1}\})$.
3. (Uniqueness) If $w$ is injective, then the only spanning forest $(V, F)$ of $G$ such that $w(F) \le w(F')$ for every spanning forest $(V, F')$ of $G$ is $(V, F_n)$.
:::

## 직관

여러 마을을 잇는 길을 놓으려 합니다. 두 마을 사이에 길을 놓는 비용이 정해져 있을 때, 모든 마을이 이어지면서 비용의 합이 가장 작게 하려면 어떻게 해야 할까요? 가장 싼 길부터 놓되, 이미 이어진 두 마을을 또 잇는 길은 건너뛰면 됩니다. 이것이 크러스컬의 알고리즘입니다.

앞을 내다보지 않는데도 답이 맞는 까닭은 사이클이 없는 변의 집합들이 매트로이드를 이루기 때문입니다. 탐욕 알고리즘이 매트로이드에서 언제나 통한다는 정리를 그래프 매트로이드에 옮겨 적은 것이 이 정리입니다. 생성 숲이 그 매트로이드의 기저입니다.

(2)는 실제로 계산할 때 쓰는 말입니다. 변을 넣을지 정하려고 사이클을 찾을 필요는 없고, 두 끝이 이미 같은 연결 성분에 있는지만 보면 됩니다. 그 연결 성분은 버린 변까지 모두 넣은 그래프의 연결 성분과 같습니다.

## 증명

:::idea
그래프 매트로이드 $M(G)$에 탐욕 알고리즘의 정리를 쓴다. 유일성은 무게 순서로 $k$번째 변끼리의 비교에서 등호가 모두 성립해야 한다는 것에서 나온다.
:::

:::hint
$(V, F)$가 숲인 $F$ 전체의 모임은 어떤 매트로이드의 독립집합의 모임이고, 그 기저는 무엇입니까?
:::

:::hint
(3)에서 두 생성 숲의 변을 무게 순서로 늘어놓고 $k$번째끼리 견주면 한쪽이 늘 작거나 같습니다. 합이 같다면 어떻습니까?
:::

:::proof
**(1)의 증명.** [[graphic-matroid|그래프 매트로이드]]의 (1)에 의해 $(V, F)$가 숲인 $F \subseteq E$ 전체의 모임은 매트로이드 $M(G)$의 독립집합의 모임이고, $F_n$은 이 나열에 대한 탐욕 알고리즘의 결과이다. 같은 항목의 (2)의 (i)에 의해 $M(G)$의 기저는 $G$의 생성 숲의 변의 집합이고, $G$가 연결 그래프이면 생성나무의 변의 집합이다. [[greedy-algorithm-and-matroids|탐욕 알고리즘과 매트로이드]]의 (4)를 $M(G)$에 쓰면 된다.

**(2)의 증명.** $E_i = \{e_1, \dots, e_i\}$라 하자($E_0 = \emptyset$). $e_i \in F_n$인 것은 $e_i$를 넣은 것과 같고, $(V, F_{i-1})$은 숲이므로 [[tree|나무와 숲]]의 (6)에 의해 이것은 $x$와 $y$가 $(V, F_{i-1})$에서 이어져 있지 않은 것과 같다. 이제 모든 $i$에서 $\mathcal{C}_{(V, F_i)} = \mathcal{C}_{(V, E_i)}$임을 $i$에 관한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 두 그래프가 같다. $i \ge 1$이고 $\mathcal{C}_{(V, F_{i-1})} = \mathcal{C}_{(V, E_{i-1})}$이라 하자. 두 꼭짓점이 이어져 있는 것은 같은 연결 성분에 있는 것이므로, $e_i$의 두 끝은 두 그래프에서 모두 이어져 있거나 모두 이어져 있지 않다. 이어져 있으면 $F_i = F_{i-1}$이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (iii)에 의해 $\mathcal{C}_{(V, E_i)} = \mathcal{C}_{(V, E_{i-1})}$이다. 이어져 있지 않으면 $F_i = F_{i-1} \cup \{e_i\}$이고, 같은 (iii)에 의해 두 그래프의 연결 성분은 같은 방법으로, 곧 $e_i$의 두 끝을 포함하는 두 연결 성분을 하나로 합쳐 바뀐다. 어느 경우에나 $\mathcal{C}_{(V, F_i)} = \mathcal{C}_{(V, E_i)}$이다. 따라서 $(V, F_{i-1})$에서 이어져 있는 것과 $(V, E_{i-1})$에서 이어져 있는 것은 같다.

**(3)의 증명.** $(V, F_n)$이 조건을 만족한다는 것은 (1)이다. $(V, F)$도 조건을 만족한다고 하면 $w(F) = w(F_n)$이다. $F$와 $F_n$은 $M(G)$의 기저이므로 크기가 같다. 이 크기를 $r$이라 하고, 두 집합의 원소를 나열 $e_1, \dots, e_n$의 순서로 각각 $b_1, \dots, b_r$과 $g_1, \dots, g_r$이라 하자. [[greedy-algorithm-and-matroids|탐욕 알고리즘과 매트로이드]]의 (2)의 (ii)를 함수 $-w$에 쓰면 모든 $k$에서 $w(g_k) \le w(b_k)$이다. 어떤 $k$에서 $w(g_k) < w(b_k)$이면 모두 더했을 때 $w(F_n) < w(F)$가 되어 모순이다. 따라서 모든 $k$에서 $w(g_k) = w(b_k)$이고, $w$가 단사이므로 $g_k = b_k$이다. 곧 $F = F_n$이다.
:::

## 예시와 반례

:::example[꼭짓점이 넷인 그래프]
$V = \{1, 2, 3, 4\}$이고 변과 무게가 $\{1, 2\}$는 $1$, $\{1, 3\}$은 $2$, $\{2, 3\}$은 $3$, $\{2, 4\}$는 $4$, $\{3, 4\}$는 $5$라 합시다. $\{1, 2\}$와 $\{1, 3\}$을 넣습니다. $\{2, 3\}$은 두 끝이 이미 이어져 있으므로 버립니다. $\{2, 4\}$를 넣으면 모든 꼭짓점이 이어지고, $\{3, 4\}$는 버립니다. 얻은 생성나무의 무게는 $1 + 2 + 4 = 7$입니다. 무게가 서로 다르므로 무게가 $7$ 이하인 다른 생성나무는 없습니다.
:::

:::counterexample[무게가 같은 변이 있으면 하나뿐이 아닐 수 있다]
삼각형의 세 변의 무게가 모두 $1$이면 어느 두 변을 골라도 무게가 $2$인 생성나무입니다. 알고리즘이 어느 것을 주는지는 무게가 같은 변을 어떤 순서로 늘어놓았는지에 따라 달라집니다.
:::

:::counterexample[생성나무의 경로가 가장 가벼운 경로는 아니다]
삼각형에서 $\{1, 2\}$와 $\{2, 3\}$의 무게가 $2$, $\{1, 3\}$의 무게가 $3$이면 무게가 가장 작은 생성나무는 변 $\{1, 2\}$, $\{2, 3\}$으로 되어 있습니다. 이 나무에서 $1$에서 $3$으로 가는 경로의 무게는 $4$이지만, 그래프에서는 변 $\{1, 3\}$ 하나로 무게 $3$에 갈 수 있습니다. 전체의 합을 가장 작게 하는 것과 두 꼭짓점 사이를 가장 가볍게 가는 것은 다른 문제입니다.
:::

## 확인 질문

:::check[무게가 음수인 변이 있어도 정리가 성립하는가?]
성립합니다. 견주는 것이 생성 숲끼리이고 생성 숲의 변의 개수는 모두 같으므로, 모든 무게에 같은 수를 더해도 비교의 결과가 바뀌지 않습니다. 증명에서도 무게의 부호를 쓰지 않았습니다.
:::

:::check[무게의 합이 가장 큰 생성나무는 어떻게 찾는가?]
무거운 변부터 보며 사이클이 생기지 않으면 넣으면 됩니다. 함수 $-w$에 정리를 쓴 것과 같습니다.
:::
