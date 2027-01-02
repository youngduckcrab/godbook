---
title: 데이크스트라의 알고리즘
title_en: Dijkstra's Algorithm
aliases: [다익스트라 알고리즘, 다익스트라, 데이크스트라 알고리즘, 최단 경로 알고리즘, Dijkstra's algorithm, shortest path algorithm]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "68R10"]
level: undergrad
summary: 무게가 0 이상인 유향그래프에서, 만났지만 아직 확정하지 않은 꼭짓점 가운데 적힌 수가 가장 작은 것을 확정하고 거기서 나가는 화살표를 완화한다. 확정하는 순간 적힌 수는 최단 무게이고, 가까운 것부터 차례로 확정된다. 음의 무게가 하나라도 있으면 답이 틀릴 수 있다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, asymptotic-notation, weighted-digraph-and-shortest-walks, tentative-distance, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, maximum-of-finite-set, order-properties-of-reals, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.6절 Best-First: Dijkstra's Algorithm, p.284–289 (Lemma 8.3 p.286, Lemma 8.4 와 Theorem 8.5 p.287, Figure 8.13 과 각주 8 p.288)"
    checked: original
    note: "출처는 우선순위 대기열에서 가장 작은 것을 꺼내는 꼴로 적고, 확정한 꼭짓점도 더 줄면 대기열에 다시 넣는다. 이 항목은 확정한 꼭짓점을 다시 보지 않는 꼴이고, p.288 은 그런 꼴이 음의 무게에서 틀린다고 적는다. 출처는 꺼낸 값이 줄지 않는다는 것(Lemma 8.3)을 먼저 보이고 걸음을 따라 귀납법을 쓴다. 이 항목은 확정하는 순간 값이 맞다는 것을 걸음이 확정한 집합을 처음 벗어나는 화살표로 보인다. 걸음마다 아직 꺼내지 않은 만난 꼭짓점을 모두 훑어 가장 작은 것을 찾으면 V² 에 비례한다는 것과 힙을 쓴 시간은 p.288 에 있다. 역사 서술도 p.284–288 을 따랐다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Dijkstra's Algorithm for Shortest Paths, source/s_graphalgorithms_shortest-paths.ptx:1–55 (알고리즘), 226–296 (증명); Exercises, source/s_graphalgorithms_exercises.ptx:265–275; Historical Notes, source/s_graphalgorithms_historical-notes.ptx:3"
    checked: original
    note: "무게가 0 이상인 정수인 경우를 다루고, 확정한 꼭짓점을 permanent, 나머지를 temporary 라 부른다. (2)의 차례에 관한 명제를 진술한다. 화살표가 없는 쌍에는 무게 ∞ 를 준다. 연습문제(265–275행)의 (a)는 음의 무게가 있을 때 이 알고리즘이 최단 경로를 찾지 못하는 예를 묻고, (5)와 반례 '음의 무게에서 틀리는 가장 작은 예'가 그 답이 되는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]], $w : E \to \mathbb{R}$, $s \in V$이다. $\delta(s, v)$와 최단 걸음은 [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 것, 잠정 거리 $(B, t, p)$와 줄일 수 있는 화살표, 완화는 [[tentative-distance|잠정 거리와 완화]]의 것, $\mathsf{A}(u)$와 그 칸은 [[adjacency-list|인접 목록]]의 것이다. 상태, 걸음, 비용은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. $R$은 $s$에서 도달할 수 있는 꼭짓점 전체의 집합이고 $m = |R|$이다.

**데이크스트라의 알고리즘.** 상태는 잠정 거리 $(B, t, p)$와 **확정한** 꼭짓점의 집합 $S \subseteq B$로 이루어진다. 처음 상태는 처음 잠정 거리($B = \{s\}$, $t(s) = 0$)와 $S = \emptyset$이다. $S = B$이면 끝난 상태이다. 아니면 한 걸음은 다음과 같다.

- (ㄱ) $B - S$에서 $t(u)$가 가장 작은 $u$를 고른다. 여럿이면 번호가 가장 작은 것을 고른다. $u$를 $S$에 넣는다.
- (ㄴ) $\mathsf{A}(u)$의 칸을 앞에서부터 모두 읽는다. 읽은 칸의 꼭짓점 $v$가 $S$에 없고 $(u, v)$를 줄일 수 있으면 완화한다.

비용은 읽은 칸의 개수이다. 이 규칙은 무게에 음수가 있어도 뜻이 있다.

(1)–(4)에서는 모든 화살표의 무게가 $0$ 이상이라고 하자.

1. (정당성) 알고리즘은 꼭 $m$걸음 만에 끝나고, 끝난 상태에서 $S = B = R$이며 모든 $v \in R$에서 $t(v) = \delta(s, v)$이다.
2. (확정과 차례) $u$를 $S$에 넣는 순간 이미 $t(u) = \delta(s, u)$이고 그 뒤로 $t(u)$와 $p(u)$는 바뀌지 않는다. $S$에 들어간 차례로 적은 꼭짓점을 $u_1, \dots, u_m$이라 하면 $u_1 = s$이고
   $$
   \begin{aligned}
   \delta(s, u_1) &\le \delta(s, u_2) \\
   &\le \cdots \le \delta(s, u_m)
   \end{aligned}
   $$
   이다.
3. (최단 걸음 나무) 끝난 상태에서 $v \in R$, $v \ne s$이면 $p(v)$는 $v$보다 먼저 $S$에 들어갔고 $(p(v), v) \in E$이며 $\delta(s, v) = \delta(s, p(v)) + w(p(v), v)$이다. $v$에서 $p$를 거슬러 가면 $s$에 이르고, 그것을 거꾸로 적은 걸음은 최단 걸음이다. 유향그래프 $(R, \{(p(v), v) : v \in R,\ v \ne s\})$를 $s$에서 시작한 **최단 걸음 나무**(shortest-path tree)라 한다.
4. (비용) 읽는 칸은 $|E|$개 이하이다. (ㄱ)에서 $B - S$의 원소를 하나씩 훑어 가장 작은 것을 찾으면 두 수를 견주는 일은 모두 $(m-1)(m-2)/2$번 이하이고, (ㄴ)에서 줄일 수 있는지 알아보느라 두 수를 견주는 일은 $|E|$번 이하이다. 따라서 견주는 횟수는 모두
   $$
   \frac{(n-1)(n-2)}{2} + |E| \le 2n^2
   $$
   이하이고, 꼭짓점이 $n$개인 입력에서 가장 많이 견주는 횟수는 $n$의 함수로서 [[asymptotic-notation|큰 O 표기]]의 $O(n^2)$에 속한다.
5. (음의 무게) $V = \{1, 2, 3\}$, $s = 1$이고 화살표와 무게가 $(1, 2) : 2$, $(1, 3) : 3$, $(3, 2) : -2$이면 순환이 없고 $\delta(1, 2) = 1$이지만, 알고리즘이 끝난 상태에서 $t(2) = 2$이다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, let $D = (V, E)$ be a directed graph, $w : E \to \mathbb{R}$, and $s \in V$. The numbers $\delta(s, v)$ and shortest walks are those of "weighted directed graphs and shortest walks"; tentative distances $(B, t, p)$, reducible arcs and relaxation are those of "tentative distances and relaxation"; $\mathsf{A}(u)$ and its cells are those of "adjacency lists". States, steps and costs are those of "algorithms and step counts". Let $R$ be the set of all vertices reachable from $s$, and $m = |R|$.

**Dijkstra's algorithm.** A state consists of a tentative distance $(B, t, p)$ and a set $S \subseteq B$ of **settled** vertices. The initial state is the initial tentative distance ($B = \{s\}$, $t(s) = 0$) with $S = \emptyset$. A state with $S = B$ is final. Otherwise one step is as follows.

- (a) Choose $u \in B - S$ with the smallest $t(u)$, and among several the one with the smallest number. Put $u$ into $S$.
- (b) Read all cells of $\mathsf{A}(u)$ from the front. If the vertex $v$ of the cell read is not in $S$ and $(u, v)$ is reducible, relax it.

The cost is the number of cells read. The rule makes sense also when there are negative weights.

In (1)–(4) assume that all arcs have weight at least $0$.

1. (Correctness) The algorithm ends after exactly $m$ steps, and in the final state $S = B = R$ and $t(v) = \delta(s, v)$ for all $v \in R$.
2. (Settling and order) At the moment $u$ is put into $S$ we already have $t(u) = \delta(s, u)$, and afterwards $t(u)$ and $p(u)$ do not change. If $u_1, \dots, u_m$ are the vertices in the order in which they enter $S$, then $u_1 = s$ and
   $$
   \begin{aligned}
   \delta(s, u_1) &\le \delta(s, u_2) \\
   &\le \cdots \le \delta(s, u_m).
   \end{aligned}
   $$
3. (Shortest-path tree) In the final state, if $v \in R$ and $v \ne s$, then $p(v)$ entered $S$ before $v$, $(p(v), v) \in E$, and $\delta(s, v) = \delta(s, p(v)) + w(p(v), v)$. Following $p$ back from $v$ leads to $s$, and the walk obtained by writing this backwards is a shortest walk. The directed graph $(R, \{(p(v), v) : v \in R,\ v \ne s\})$ is called the **shortest-path tree** starting at $s$.
4. (Cost) At most $|E|$ cells are read. If the smallest element in (a) is found by scanning the elements of $B - S$ one by one, two numbers are compared at most $(m-1)(m-2)/2$ times in all, and in (b) two numbers are compared at most $|E|$ times to see whether an arc is reducible. Hence the total number of comparisons is at most
   $$
   \frac{(n-1)(n-2)}{2} + |E| \le 2n^2,
   $$
   and the largest number of comparisons over inputs with $n$ vertices, as a function of $n$, belongs to $O(n^2)$.
5. (Negative weights) If $V = \{1, 2, 3\}$, $s = 1$ and the arcs and weights are $(1, 2) : 2$, $(1, 3) : 3$, $(3, 2) : -2$, there is no cycle and $\delta(1, 2) = 1$, but in the final state of the algorithm $t(2) = 2$.
:::

## 직관

$s$에 물을 붓고 화살표를 따라 물이 퍼진다고 합시다. 화살표의 무게는 물이 지나가는 데 걸리는 시간입니다. 물이 꼭짓점에 처음 닿는 시각이 $\delta(s, v)$입니다. 지금까지 젖은 꼭짓점들이 $S$이고, 거기서 나가는 화살표를 보면 바로 다음에 어디가 언제 젖을지 알 수 있습니다. 알고리즘은 이 시각표를 시간 순서대로 채웁니다.

다음에 젖을 곳의 시각은 왜 더 줄어들지 않을까요? 아직 젖지 않은 다른 곳을 거쳐 오는 물은 그곳이 젖은 뒤에야 출발합니다. 그곳이 젖는 시각은 지금 가장 이른 것보다 이르지 않고, 거기서 더 걸리는 시간은 $0$ 이상입니다. 여기에서 무게가 $0$ 이상이라는 가정을 씁니다. 무게가 음수이면 시간을 거슬러 흐르는 화살표가 되어 이 이야기가 무너집니다.

모든 무게가 $1$이면 확정하는 차례는 거리가 작은 것부터이고, 얻는 수는 [[breadth-first-search|너비 우선 탐색]]과 같습니다. 너비 우선 탐색에서는 줄을 선 차례가 곧 값의 차례여서 가장 작은 것을 찾을 필요가 없었습니다. 무게가 여러 가지이면 나중에 만난 것이 더 가까울 수 있으므로 찾는 일이 새로 생깁니다.

그 찾는 일을 줄일 수도 있습니다. 여러 수를 담아 두고 가장 작은 것을 꺼내거나 담긴 수 하나를 줄이는 일을, 담긴 수의 개수의 로그에 비례하는 시간에 하는 자료구조가 있습니다. 힙이 그 하나입니다. 출처(Erickson, p.288)에 따르면 그것을 쓸 때의 시간은 $O(E \log V)$이고($E$와 $V$는 화살표와 꼭짓점의 개수), 화살표의 개수가 꼭짓점의 개수의 제곱에 비례할 만큼 많으면 (4)처럼 그냥 훑는 쪽이 오히려 빠릅니다. 어느 쪽이든 확정하는 차례와 답은 (1)–(3)의 것이고, 달라지는 것은 가장 작은 것을 찾는 비용뿐입니다.

:::figure{name="dijkstra-algorithm" alt="꼭짓점 다섯 개의 유향그래프에서 두 걸음이 끝난 모습. 확정한 1과 3은 파랑으로 채웠고, 기다리는 2, 4, 5는 주황 테두리이며 값은 차례로 5, 10, 11이다. 1에서 3으로 가는 화살표는 굵고, 3에서 2, 4, 5로 가는 화살표는 주황 점선이다."}
아래 첫 예시의 유향그래프에서 $s = 1$로 $k$걸음을 한 상태입니다. 채운 꼭짓점은 확정한 것이고, 주황 테두리는 기다리는 것($B - S$)입니다. 색이 있는 화살표는 $(p(v), v)$이고, $v$를 확정하면 점선이 굵은 선으로 바뀝니다. $k$를 늘리며 점선은 바뀌어도 굵은 선과 확정한 값은 바뀌지 않는 것을 보십시오. $w(1, 2)$를 바꾸면 확정하는 차례와 최단 걸음 나무가 달라집니다.
:::

## 증명

:::idea
확정한 집합 $S$ 안에서는 $t$가 최단 무게이고 $S$에서 나가는 화살표는 모두 완화되어 있다는 것을 지킨다. $S$ 밖의 $u$로 가는 걸음은 어디선가 $S$를 처음 벗어나는데, 벗어난 곳 $y$에서 이미 $t(y) \ge t(u)$이다.
:::

:::hint
$s$에서 $u$로 가는 아무 걸음 $\gamma$에서 $S$에 속하지 않는 첫 꼭짓점을 $y$라 하고, $t(u) \le t(y) \le w(\gamma)$를 보여라.
:::

:::hint
무게가 $0$ 이상이라는 것은 두 번 쓰인다. 위의 마지막 부등식과, 확정한 꼭짓점을 다시 볼 필요가 없다는 것이다.
:::

:::proof
[[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 번호는 "SW", [[tentative-distance|잠정 거리와 완화]]의 번호는 "TD"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다. $B - S$가 공집합이 아니면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 [[well-ordering-principle|정렬 원리]]에 의해 (ㄱ)의 $u$가 하나로 정해진다.

무게가 모두 $0$ 이상이라 하자. SW (6)과 (3)에 의해 음수 순환이 없고 모든 $v \in R$에서 $\delta(s, v)$가 정해지며 $\delta(s, s) = 0$이다.

**불변식.** 상태 $(B, t, p, S)$에 대한 다음 네 조건을 생각하자.

- (가) $(B, t, p)$는 얻을 수 있는 잠정 거리이고 $S \subseteq B$이며, $S \ne \emptyset$이면 $s \in S$이다.
- (나) $u \in S$이면 $t(u) = \delta(s, u)$이다.
- (다) $u \in S$이고 $(u, v) \in E$이면 $v \in B$이고 $t(v) \le t(u) + w(u, v)$이다.
- (라) $x \in S$이고 $y \in B - S$이면 $t(x) \le t(y)$이다.

처음 상태에서는 $S = \emptyset$이므로 모두 성립한다. 네 조건이 성립하고 $S \ne B$인 상태에서 $u$를 골라 한 걸음을 간다고 하자. $S' = S \cup \{u\}$이고, 걸음이 끝난 뒤의 것을 $B'$, $t'$으로 쓴다. (ㄴ)은 $S'$ 밖의 꼭짓점의 값만 고치므로 $S'$에서 $t' = t$이다.

*고른 값이 맞다.* $t(u) = \delta(s, u)$를 보인다. $S = \emptyset$이면 $B = \{s\}$이고 $u = s$, $t(s) = 0 = \delta(s, s)$이다($S = \emptyset$인 상태는 처음 상태뿐이다. 걸음마다 $S$에 원소가 더해지기 때문이다). $S \ne \emptyset$이라 하자. TD (1)에 의해 $\delta(s, u) \le t(u)$이므로, $s$에서 $u$로 가는 걸음 $\gamma$가 무엇이든 $t(u) \le w(\gamma)$임을 보이면 된다. $\gamma(0) = s \in S$이고 $\gamma$의 끝 $u$는 $S$에 없으므로 $\gamma(i) \notin S$인 가장 작은 $i$가 있고 $i \ge 1$이다. $x = \gamma(i - 1) \in S$, $y = \gamma(i)$라 하자. (다)에 의해 $y \in B - S$이고
$$
\begin{aligned}
t(u) &\le t(y) \\
&\le t(x) + w(x, y) \\
&= \delta(s, x) + w(x, y) \\
&\le w(\gamma)
\end{aligned}
$$
이다. 첫째는 $u$를 고른 방법, 둘째는 (다), 셋째는 (나)이다. 마지막은 $\gamma(0), \dots, \gamma(i-1)$의 무게가 $\delta(s, x)$ 이상이고, $\gamma(i)$ 뒤의 나머지의 무게가 $0$ 이상이기 때문이다.

*네 조건이 남는다.* (가)와 (나)는 완화의 정의와 방금 보인 것이다. (라)를 먼저 보자. $x \in S'$이면 $t(x) \le t(u)$이다. $x \in S$이면 (라)를 $y = u$에 쓴 것이고, $x = u$이면 등호이다. $y \in B' - S'$이라 하자. 이 걸음에서 $y$의 값이 바뀌지 않았으면 $y \in B - S$이므로 $t(u) \le t(y) = t'(y)$이다. 바뀌었으면 $t'(y) = t(u) + w(u, y) \ge t(u)$이다. 어느 쪽이든 $t'(x) \le t'(y)$이다.

(다)에서 $x \in S$이고 $(x, v) \in E$이면 $v \in B$이고, $t'(v) \le t(v) \le t(x) + w(x, v)$이다. $(u, v) \in E$이면 $v$는 $\mathsf{A}(u)$의 칸이다. $v \notin S'$이면 읽은 뒤에 $(u, v)$는 줄일 수 없으므로 $v \in B'$이고 $t'(v) \le t(u) + w(u, v)$이다. ($(u, v)$를 읽은 뒤 이 걸음에서 $v$와 $u$의 값은 바뀌지 않는다.) $v \in S'$이면 위에서 본 대로 $t(v) \le t(u) \le t(u) + w(u, v)$이다.

이로써 네 조건은 알고리즘과 걸음 수의 (2)에 의해 모든 상태에서 성립한다.

**(1)** 걸음마다 $S$의 원소가 하나 늘고 $S \subseteq V$이므로 $n - |S|$는 $0$ 이상이고 $1$씩 준다. 알고리즘과 걸음 수의 (1)에 의해 멈추고, 걸음 수는 끝난 상태의 $|S|$이다. 끝난 상태에서 $S = B$이다. $B \ne \emptyset$이므로 $s \in S$이고, (다)에 의해 $S$의 꼭짓점에서 나가는 화살표의 끝은 다시 $B = S$에 있다. 따라서 $s$에서 시작하는 걸음의 꼭짓점은 모두 $S$에 속하고 $R \subseteq S$이다. TD (1)에 의해 $B \subseteq R$이므로 $S = B = R$이고, (나)가 나머지를 준다.

**(2)** 확정하는 순간의 값은 위에서 보았고, $S$의 꼭짓점의 $t$와 $p$는 고치지 않는다. 첫 걸음의 $B$는 $\{s\}$이므로 $u_1 = s$이다. $i < j$이면 $u_j$를 고르는 상태에서 $u_i \in S$, $u_j \in B - S$이므로 (라)와 (나)에 의해 $\delta(s, u_i) \le t(u_j) = \delta(s, u_j)$이다.

**(3)** $p(v)$는 $v$의 값을 마지막으로 적은 걸음에서 고른 $u$이고 그때 $v$는 $S'$에 없었으므로 $p(v)$가 먼저 들어갔다. 나머지는 끝난 상태에서 $t = \delta(s, \cdot)$이므로 TD (4)이다.

**(4)** $u \in R$마다 $\mathsf{A}(u)$를 한 번 읽으므로 칸은 $\sum_{u \in R} |\mathsf{A}(u)|$개이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 [[adjacency-list|인접 목록]]의 (1)에 의해 $|E|$개 이하이다. (ㄴ)에서는 칸마다 많아야 한 번 견준다. $i$번째 걸음의 (ㄱ)에서 $|S| = i - 1$이고 $B \subseteq R$이므로 $B - S$의 원소는 $m - i + 1$개 이하이고, $k \ge 1$개 가운데 가장 작은 것은 $k - 1$번 견주어 찾는다. 첫 걸음에서는 $B - S = \{s\}$이므로 견주지 않는다. 따라서 (ㄱ)의 횟수는 모두
$$
\sum_{i=2}^{m} (m - i) = \frac{(m-1)(m-2)}{2}
$$
이하이다($m = 1$이면 양쪽이 $0$이다). [[number-of-elements-is-unique|원소의 개수]]와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $1 \le m \le n$이고 $|E| \le n^2$이므로, 합은 $(n-1)(n-2)/2 + |E|$ 이하이고 이것은 $2n^2$ 이하이다.

**(5)** 첫 걸음에서 $1$을 확정하고 $t(2) = 2$, $t(3) = 3$을 적는다. 둘째 걸음에서 $2$를 확정한다. $\mathsf{A}(2)$는 비어 있다. 셋째 걸음에서 $3$을 확정하고 칸 $2$를 읽지만 $2 \in S$이므로 아무것도 하지 않는다. $S = B$이므로 끝나고 $t(2) = 2$이다. $1$에서 $2$로 가는 걸음은 $1, 2$(무게 $2$)와 $1, 3, 2$(무게 $1$)뿐이므로 $\delta(1, 2) = 1$이다.
:::

## 예시와 반례

:::example[꼭짓점이 다섯인 유향그래프에서 끝까지 따라가기]
화살표와 무게가
$$
\begin{gathered}
(1,2) : 7,\ (1,3) : 2,\ (3,2) : 3, \\
(2,4) : 1,\ (3,4) : 8, \\
(3,5) : 9,\ (4,5) : 2
\end{gathered}
$$
이고 $s = 1$이라 합시다. 줄마다 확정한 꼭짓점 $u$, 그 값, 걸음이 끝난 뒤 확정을 기다리는 꼭짓점($B - S$)과 그 값입니다.

| $u$ | $t(u)$ | 기다리는 것 : 값 |
|---|---|---|
| 처음 | | $1 : 0$ |
| $1$ | $0$ | $2 : 7$, $3 : 2$ |
| $3$ | $2$ | $2 : 5$, $4 : 10$, $5 : 11$ |
| $2$ | $5$ | $4 : 6$, $5 : 11$ |
| $4$ | $6$ | $5 : 8$ |
| $5$ | $8$ | 없음 |

$2$는 처음에 $7$로 적혔다가 $3$을 거쳐 $5$로 줄고, $4$는 $10$에서 $6$으로, $5$는 $11$에서 $8$로 줄었습니다. 확정한 값 $0, 2, 5, 6, 8$은 (2)가 말하는 대로 줄지 않습니다. 끝난 상태에서 $p(3) = 1$, $p(2) = 3$, $p(4) = 2$, $p(5) = 4$이므로 $5$까지의 최단 걸음은 $1, 3, 2, 4, 5$이고 무게는 $2 + 3 + 1 + 2 = 8$입니다.

읽은 칸은 $7$개입니다. 가장 작은 것을 찾느라 $0 + 1 + 2 + 1 + 0 = 4$번, 줄일 수 있는지 보느라 $3$번 견주었습니다. 상한은 $(4 \cdot 3)/2 = 6$번과 $7$번입니다.
:::

:::example[무게가 0 인 화살표와 도달할 수 없는 꼭짓점]
$V = \{1, 2, 3, 4\}$, $s = 1$이고 무게가 $(1, 2) : 0$, $(2, 1) : 0$, $(2, 2) : 0$, $(2, 3) : 1$, $(4, 3) : 0$이라 합시다. $1$을 확정하면 $t(2) = 0$입니다. $2$를 확정하고 목록 $1, 2, 3$을 읽으면 $1$과 $2$는 이미 $S$에 있으므로 지나치고 $t(3) = 1$을 적습니다. $3$을 확정하면 끝납니다. 확정한 값은 $0, 0, 1$이고, 무게가 $0$인 순환과 고리는 아무 문제를 일으키지 않습니다. $4$는 $B$에 들어오지 않으므로 화살표 $(4, 3)$은 한 번도 읽지 않습니다. 읽은 칸은 다섯 화살표 가운데 $4$개입니다.
:::

:::counterexample[음의 무게에서 틀리는 가장 작은 예]
(5)의 유향그래프에서 무엇이 어긋났는지 봅시다. $2$를 확정할 때 $3$을 거쳐 오는 걸음은 $3$에 닿을 때 이미 $3$이 들어 $2$보다 무겁습니다. 무게가 $0$ 이상이라면 여기서 끝난 이야기인데, 마지막 화살표가 $-2$를 돌려주어 $1$이 됩니다. 증명에서 무너진 곳은 걸음의 나머지의 무게가 $0$ 이상이라는 마지막 부등식입니다.

꼭짓점 $3$개와 화살표 $3$개는 더 줄일 수 없습니다. 도달할 수 있는 음수 순환이 없으면 [[tentative-distance|잠정 거리와 완화]]의 (3)의 (i)에 의해 적힌 값은 늘 단사인 걸음의 무게이므로, 값이 틀리려면 $s$에서 같은 꼭짓점으로 가는 서로 다른 단사인 걸음이 둘 있어야 합니다. 둘 가운데 적어도 하나는 길이가 $2$ 이상이라 꼭짓점이 셋은 필요합니다. 또 두 걸음이 지나는 화살표가 모두 합쳐 둘뿐이라면, 두 화살표를 다 지나는 걸음과 하나만 지나는 걸음의 끝이 같아야 하는데 그런 단사인 걸음은 없습니다.
:::

:::counterexample[고른 값이 가장 작은 것이 아니면]
(ㄱ)에서 가장 작은 것 대신 번호가 가장 작은 것을 고르면 무게가 $0$ 이상이어도 틀릴 수 있습니다. 무게가 $(1, 2) : 5$, $(1, 3) : 1$, $(3, 2) : 1$이고 $s = 1$이면, $1$ 다음에 $2$를 값 $5$로 확정하지만 $\delta(1, 2) = 2$입니다.
:::

## 역사와 맥락

출처(Erickson, p.284)에 따르면 이 알고리즘은 레이조렉이 이끈 연구진이 1957년의 연구 보고서에 처음 적었고, 데이크스트라는 1956년에 독립적으로 찾아 1959년에 발표했습니다. 민티와 단치히 등도 같거나 거의 같은 방법을 찾았습니다. 켈러와 트로터의 책은 데이크스트라의 1959년 논문이 세 쪽짜리였다고 적습니다.

Erickson 의 각주(p.288)에 따르면 1950년대의 최단 경로 논문들은 우선순위 대기열을 말하지 않았고, 데이크스트라가 제안한 것은 (4)처럼 걸음마다 모두 훑는 방법이었습니다. 힙으로 만든 우선순위 대기열을 쓰자는 제안은 존슨이 1977년에 했습니다.

## 확인 질문

:::check[도착할 꼭짓점 $v$ 하나까지의 최단 걸음만 필요하면 언제 멈춰도 되나요?]
$v$를 확정하는 순간입니다. (2)에 의해 그때 $t(v) = \delta(s, v)$이고 더 바뀌지 않습니다. $v$를 처음 만나 값을 적는 순간에 멈추면 안 됩니다. 첫 예시에서 $2$는 만난 순간의 값이 $7$이지만 $\delta(1, 2) = 5$입니다. 이 점이 너비 우선 탐색과 다릅니다.
:::

:::check[음의 무게가 있으면 이 알고리즘은 반드시 틀리나요?]
아닙니다. 화살표가 $(1, 2)$ 하나이고 무게가 $-1$이면 $t(2) = -1 = \delta(1, 2)$로 맞습니다. 맞는다는 보장이 없을 뿐입니다.
:::

:::check[무게가 $0$ 이상이고 $s$의 인접 목록이 비어 있으면 몇 걸음에 끝나나요?]
한 걸음입니다. $s$를 확정하면 $S = B = \{s\}$입니다. 고리 $(s, s)$만 있어도 읽은 칸이 $1$개일 뿐 한 걸음에 끝납니다.
:::
