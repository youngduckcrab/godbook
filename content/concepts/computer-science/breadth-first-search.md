---
title: 너비 우선 탐색
title_en: Breadth-First Search
aliases: [BFS, 너비 우선 나무, 넓이 우선 탐색, breadth-first search, breadth-first tree, queue]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "68R10"]
level: undergrad
summary: 시작 꼭짓점에서 출발해 먼저 만난 꼭짓점의 인접 목록부터 차례로 읽는다. 끝나면 만난 꼭짓점은 도달할 수 있는 꼭짓점 전체이고, 적어 둔 수는 거리이며, 처음 만나게 한 꼭짓점을 거슬러 가면 가장 짧은 걸음이 나온다. 읽는 칸은 화살표의 개수 이하이다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, distance-in-a-digraph, number-of-elements-is-unique, well-ordering-principle, mathematical-induction, sum-over-a-finite-set, graph, walk-and-path-in-a-graph, subgraph, components-of-a-graph, tree, characterizations-of-trees, spanning-tree, bipartite-graph, even-and-odd]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.4절 Unweighted Graphs: Breadth-First Search, p.278–282 (Lemma 8.1 p.280, Theorem 8.2 p.281); 5.5절 Whatever-First Search, 소절 Queue: Breadth-First, p.202; 5장 Exercises 3(c), p.207"
    checked: original
    note: "출처는 대기열에서 꼭짓점을 꺼내 나가는 화살표를 보는 것으로 적고, 증명을 위해 단계를 나누는 표지를 대기열에 넣는다. 이 항목은 꺼내는 대신 만난 꼭짓점의 열과 다음에 다룰 번호를 상태로 두고, 표지 없이 거리가 줄지 않는다는 불변식으로 증명한다. d(w(j)) ≤ j 를 걸음을 따라 귀납법으로 보이는 마지막 부분은 출처의 Theorem 8.2 의 증명과 같다. 역사 서술도 p.278 과 각주 4, 6 을 따랐다. 무향 그래프에서 부모로 가는 변이 성분의 생성나무를 이루고 가장 짧은 경로를 담는다는 것은 p.202 에 있고 (5)의 (i)에 해당한다. 그래프가 이분 그래프인지 알아보는 알고리즘을 찾으라는 것은 연습문제 3(c)이다."
  - ref: morin-open-data-structures
    loc: "Breadth-First Search, latex/graphs.tex:314–383; Discussion and Exercises, latex/graphs.tex:478–491"
    checked: original
    note: "목록으로 적은 그래프에서 대기열로 탐색하고, 꼭짓점마다 한 번만 넣는다는 것에서 시간 O(n + m) 을 얻는다. 거리가 가까운 것부터 대기열에 들어간다는 것과, 넣어 준 꼭짓점을 거슬러 가면 가장 짧은 경로가 나온다는 것을 증명 없이 적는다. 478–491줄은 시작점에서 도달할 수 있는 꼭짓점과 거기서 나가는 화살표만 세어 시간을 다시 적는다. (1)의 합이 그렇게 센 것이다. 방문하는 차례가 인접 목록의 차례에 달려 있다는 말도 있다(333–335줄)."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "소절 Breadth-First Search, 알고리즘 Breadth-first Search, src/S93.xml:125–166 (소절은 59줄부터)"
    checked: original
    note: "층(depth sets)을 하나씩 만드는 꼴로 적고, 도착할 꼭짓점을 찾으면 더 만들지 않고 멈춘다. 가장 짧은 경로가 여럿이면 어느 것이 나오는지는 변과 꼭짓점을 살피는 차례에 달려 있다고 적는다(162줄)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Theorem 5.4.2 와 그 증명, p.103"
    checked: original
    note: "닫힌 걸음의 길이가 모두 짝수이면 이분 그래프라는 것을, 한 꼭짓점에서의 거리가 짝수인 것과 홀수인 것으로 나누어 증명한다. 거리의 홀짝이 같은 두 꼭짓점이 인접하면 길이가 홀수인 닫힌 걸음이 생긴다는 논법이다. (5)의 (ii)도 꼭짓점을 이렇게 둘로 나눈다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 유향그래프, $s \in V$이다. [[codes-of-graphs-and-reachability|걸음과 도달할 수 있다는 것]], [[adjacency-list|인접 목록]] $\mathsf{A}(u)$와 그 칸, [[distance-in-a-digraph|거리]] $d(s, v)$는 앞 항목들의 것이고, 상태, 걸음, 끝난 상태, 비용은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. 알고리즘의 걸음과 유향그래프의 걸음은 다른 말이다.

**너비 우선 탐색.** 상태는 다음 넷으로 이루어진다.

- 지금까지 만난 꼭짓점을 만난 차례로 적은, 항이 서로 다른 열 $x = (x_1, \dots, x_m)$ ($m \ge 1$)
- 다음에 다룰 번호 $i$ ($1 \le i \le m + 1$)
- 만난 꼭짓점마다 적어 둔 정수 $t(x_1), \dots, t(x_m) \ge 0$
- $x_2, \dots, x_m$마다 적어 둔, 만난 꼭짓점 $p(x_2), \dots, p(x_m)$

처음 상태는 $x = (s)$, $i = 1$, $t(s) = 0$이다. $i = m + 1$이면 끝난 상태이다. $i \le m$이면 한 걸음은 다음과 같다. $\mathsf{A}(x_i)$의 칸을 앞에서부터 모두 읽는다. 읽은 칸의 꼭짓점 $v$가 그때의 열 $x$에 없으면 $v$를 $x$의 끝에 붙이고 $t(v) = t(x_i) + 1$, $p(v) = x_i$로 적는다. 목록을 다 읽으면 $i$를 $1$ 늘린다. 걸음의 비용은 읽은 칸의 개수 $|\mathsf{A}(x_i)|$이다.

다음이 성립한다. $R$은 $D$에서 $s$에서 도달할 수 있는 꼭짓점 전체의 집합이다.

1. (비용) 탐색은 꼭 $|R|$걸음 만에 끝나고, 읽은 칸의 개수는
   $$
   \sum_{u \in R} |\mathsf{A}(u)| \le |E|
   $$
   이다. 따라서 걸음 수는 $n$ 이하이고 읽은 칸은 $|E|$개 이하이다.
2. (정당성) 끝난 상태의 열 $x_1, \dots, x_m$은 $R$의 원소를 한 번씩 늘어놓은 것이고, 모든 $v \in R$에서 $t(v) = d(s, v)$이다. 또 $t(x_1) \le t(x_2) \le \cdots \le t(x_m)$이다.
3. (너비 우선 나무) 끝난 상태에서 $v \in R$이고 $v \ne s$이면 $(p(v), v) \in E$이고 $d(s, p(v)) = d(s, v) - 1$이다. $v, p(v), p(p(v)), \dots$는 $d(s, v)$번 만에 $s$에 이르고, 이것을 거꾸로 적으면 $s$에서 $v$로 가는 길이 $d(s, v)$인 걸음이다. 유향그래프 $(R, \{(p(v), v) : v \in R,\ v \ne s\})$를 $s$에서 시작한 **너비 우선 나무**(breadth-first tree)라 한다. 이 유향그래프에서 $s$에서 $v$로 가는 걸음은 $v \in R$마다 정확히 하나이다.
4. (다룬 차례) 끝난 상태의 열에서 $2 \le j \le l \le m$이면 $p(x_j)$는 $p(x_l)$과 같거나 더 앞에 있다.
5. (그래프) $G = (V, F)$가 [[graph|그래프]]이고 $D = D_G$라 하자.
   - (i) $R$은 $s$를 포함하는 $G$의 연결 성분이고, $(R, \{\{p(v), v\} : v \in R,\ v \ne s\})$는 $G[R]$의 [[spanning-tree|생성나무]]이다.
   - (ii) $G$가 연결 그래프라 하자. $G$가 [[bipartite-graph|이분 그래프]]인 것은 정확히 $d(s, u) = d(s, v)$인 변 $\{u, v\} \in F$가 없을 때이다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, let $D = (V, E)$ be a directed graph, and let $s \in V$. Walks and reachability, adjacency lists $\mathsf{A}(u)$ and their cells, and distances $d(s, v)$ are those of the preceding entries; states, steps, final states and costs are those of "algorithms and step counts". Steps of the algorithm and walks in the directed graph are different notions.

**Breadth-first search.** A state consists of the following four items.

- a sequence $x = (x_1, \dots, x_m)$ ($m \ge 1$) with distinct terms, listing the vertices met so far in the order in which they were met
- the number $i$ ($1 \le i \le m + 1$) to be processed next
- an integer $t(x_1), \dots, t(x_m) \ge 0$ recorded for each vertex met
- a vertex already met $p(x_2), \dots, p(x_m)$, recorded for each of $x_2, \dots, x_m$

The initial state is $x = (s)$, $i = 1$, $t(s) = 0$. The state is final if $i = m + 1$. If $i \le m$, one step is as follows. Read all cells of $\mathsf{A}(x_i)$ from the front. If the vertex $v$ in the cell just read is not in the current sequence $x$, append $v$ to the end of $x$ and record $t(v) = t(x_i) + 1$ and $p(v) = x_i$. After the whole list has been read, increase $i$ by $1$. The cost of the step is the number $|\mathsf{A}(x_i)|$ of cells read.

The following hold. Let $R$ be the set of all vertices reachable from $s$ in $D$.

1. (Cost) The search ends after exactly $|R|$ steps, and the number of cells read is
   $$
   \sum_{u \in R} |\mathsf{A}(u)| \le |E|.
   $$
   Hence the number of steps is at most $n$ and the number of cells read is at most $|E|$.
2. (Correctness) The sequence $x_1, \dots, x_m$ of the final state lists each element of $R$ once, and $t(v) = d(s, v)$ for every $v \in R$. Moreover $t(x_1) \le t(x_2) \le \cdots \le t(x_m)$.
3. (Breadth-first tree) In the final state, if $v \in R$ and $v \ne s$, then $(p(v), v) \in E$ and $d(s, p(v)) = d(s, v) - 1$. The sequence $v, p(v), p(p(v)), \dots$ arrives at $s$ after $d(s, v)$ moves, and written backwards it is a walk of length $d(s, v)$ from $s$ to $v$. The directed graph $(R, \{(p(v), v) : v \in R,\ v \ne s\})$ is called the **breadth-first tree** starting at $s$. In this directed graph there is exactly one walk from $s$ to $v$ for each $v \in R$.
4. (Order of processing) In the sequence of the final state, if $2 \le j \le l \le m$, then $p(x_j)$ is equal to $p(x_l)$ or comes before it.
5. (Graphs) Let $G = (V, F)$ be a graph and $D = D_G$.
   - (i) $R$ is the connected component of $G$ containing $s$, and $(R, \{\{p(v), v\} : v \in R,\ v \ne s\})$ is a spanning tree of $G[R]$.
   - (ii) Let $G$ be connected. Then $G$ is bipartite if and only if there is no edge $\{u, v\} \in F$ with $d(s, u) = d(s, v)$.
:::

## 직관

소문이 퍼지는 모습을 떠올려 봅시다. 처음에는 $s$만 압니다. $s$는 자기가 연락할 수 있는 사람들에게 차례로 알립니다. 그다음에는 먼저 들은 사람부터 차례로 자기 목록의 사람들에게 알립니다. 이미 들은 사람은 다시 적지 않습니다. 먼저 들은 사람이 먼저 전하므로, 한 다리 건너 들은 사람이 모두 전한 뒤에야 두 다리 건너 들은 사람이 전하기 시작합니다. 그래서 몇 다리를 건너 들었는지가 곧 거리입니다.

만난 꼭짓점은 줄을 섭니다. 앞에서부터 다루고, 새로 만난 것은 맨 뒤에 섭니다. 이렇게 먼저 온 것을 먼저 다루는 줄을 **대기열**(queue)이라 부릅니다. 이 항목에서는 다룬 꼭짓점을 줄에서 빼지 않고 번호 $i$만 옮깁니다. $i$의 앞은 다룬 것이고 $i$부터는 기다리는 것입니다.

증명의 중심은 줄에 적힌 수의 모양입니다. 기다리는 꼭짓점들의 수는 많아야 두 가지이고, 맨 앞의 수가 $a$이면 맨 뒤의 수는 $a$이거나 $a + 1$입니다. 그래서 새로 온 것에 $a + 1$을 적어 맨 뒤에 세워도 순서가 흐트러지지 않습니다. 줄의 앞쪽부터 다루는 규칙을 바꾸면 이 모양이 깨질 수 있고, 그러면 적힌 수가 거리가 아닐 수도 있습니다.

:::figure{name="breadth-first-search" alt="꼭짓점 일곱 개의 유향그래프를 1에서 탐색한 모습. 거리 0인 1과 거리 1인 2, 3은 파랑, 거리 2인 4, 5는 주황으로 칠했고 6과 7은 칠하지 않았다. 1에서 2와 3으로, 2에서 4로, 3에서 5로 가는 화살표가 굵다."}
아래 첫 예시의 유향그래프 $D_0$입니다. $s$에서 거리가 $k$인 꼭짓점을 주황으로, $k$보다 작은 꼭짓점을 파랑으로 칠하고 옆에 거리를 적었습니다. 굵은 화살표는 너비 우선 나무의 화살표 $(p(v), v)$ 가운데 $d(s, v) \le k$인 것입니다. $k$를 하나씩 늘리면 탐색이 거리의 차례로 퍼지고, $s$를 바꾸면 도달할 수 있는 꼭짓점과 나무가 달라집니다.
:::

## 증명

:::idea
열에 적힌 수가 줄지 않고 맨 끝의 수가 지금 다루는 것의 수보다 $1$ 넘게 크지 않다는 것이 걸음마다 지켜진다. 그래서 끝난 뒤 모든 화살표 $(u, v)$에서 $t(v) \le t(u) + 1$이고, 걸음을 따라 이 부등식을 더하면 $t(v)$가 어떤 걸음의 길이보다도 크지 않다.
:::

:::hint
한 걸음이 끝나면 $x_i$의 목록의 꼭짓점은 모두 열에 있다. 그때 열에 있는 모든 꼭짓점의 $t$는 $t(x_i) + 1$ 이하이다.
:::

:::hint
$t(v)$가 어떤 걸음의 길이라는 것에서 $t(v) \ge d(s, v)$가 나온다. 반대 부등식은 가장 짧은 걸음을 앞에서부터 따라가며 보인다.
:::

:::proof
[[algorithm-and-step-count|알고리즘과 걸음 수]]의 번호는 "AS", [[distance-in-a-digraph|유향그래프의 거리]]의 번호는 "DI"를 붙여 인용한다. 정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**불변식.** 상태 $(x, i, t, p)$에 대한 다음 네 조건을 생각하자. $m$은 $x$의 길이이다.

- (가) $x_1 = s$이고 $t(s) = 0$이다. $2 \le j \le m$이면 $p(x_j) = x_h$인 $h$가 있어 $h < i$, $h < j$이고 $(x_h, x_j) \in E$이며 $t(x_j) = t(x_h) + 1$이다.
- (나) $h < i$이면 $\mathsf{A}(x_h)$의 칸에 적힌 꼭짓점은 모두 $x$에 있다.
- (다) $t(x_1) \le \cdots \le t(x_m)$이고, $i \le m$이면 $t(x_m) \le t(x_i) + 1$이다.
- (라) $2 \le j \le l \le m$이고 $p(x_j) = x_h$, $p(x_l) = x_g$이면 $h \le g$이다.

처음 상태에서는 $m = i = 1$이므로 모두 성립한다. 네 조건이 성립하고 $i \le m$인 상태에서 한 걸음을 가면 새로 붙는 꼭짓점 $v$마다 $t(v) = t(x_i) + 1$, $p(v) = x_i$이다. 이미 있던 항과 그 $t$, $p$는 바뀌지 않는다. 새 길이를 $m'$이라 하자. 새 번호는 $i + 1$이고 $i + 1 \le m + 1 \le m' + 1$이다. 열에 없는 것만 붙이므로 항은 여전히 서로 다르다.

(가) 새로 붙은 항의 번호는 $m$보다 크고 $i \le m$이므로 $p(v) = x_i$의 번호 $i$는 그 번호보다 작고 $i < i + 1$이다. $v$는 $\mathsf{A}(x_i)$의 칸이므로 $(x_i, v) \in E$이다.

(나) $\mathsf{A}(x_i)$의 칸은 모두 읽었고, 읽은 꼭짓점은 이미 있었거나 새로 붙었다.

(다) 앞의 $t(x_m) \le t(x_i) + 1$에 의해 새 항들을 붙여도 $t$는 줄지 않는다. 새 열의 끝의 $t$는 $t(x_m)$이거나 $t(x_i) + 1$이므로 $t(x_i) + 1$ 이하이다. $i + 1 \le m'$이면 $t(x_i) \le t(x_{i+1})$이므로 $t(x_{m'}) \le t(x_{i+1}) + 1$이다.

(라) 이미 있던 항의 $p$는 번호가 $i$보다 작은 항이고((가)), 새 항의 $p$는 모두 $x_i$이다.

AS (2)에 의해 이 네 조건은 모든 상태에서 성립한다. 걸음을 가는 증명에서 다음도 얻었다.

- (마) $x_i$를 다루는 걸음이 끝난 직후 열에 있는 모든 꼭짓점의 $t$는 $t(x_i) + 1$ 이하이다.

**끝난다는 것.** 열의 항은 서로 다르므로 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $m \le n$이고, 따라서 $i \le m + 1 \le n + 1$이다. $n + 1 - i$는 $0$ 이상이고 걸음마다 $1$ 줄므로 AS (1)에 의해 탐색은 멈춘다. 끝난 상태의 열의 길이를 $m$이라 하자. $i$는 $1$에서 시작해 $1$씩 늘어 $m + 1$에서 끝났으므로 걸음 수는 $m$이고, 각 $x_j$($1 \le j \le m$)를 꼭 한 번 다룬다.

**(2)** 끝난 상태에서 $X = \{x_1, \dots, x_m\}$이라 하자. (가)에 의해 $j$에 대한 [[mathematical-induction|귀납법]]으로, $s$에서 $x_j$로 가는 길이 $t(x_j)$인 걸음이 있다. $j = 1$이면 길이 $0$인 걸음이다. $j \ge 2$이면 번호가 더 작은 $p(x_j)$까지의 걸음에 화살표 $(p(x_j), x_j)$를 잇는다. (번호가 $j$보다 작은 것 모두에서 성립한다고 가정하고 $j$에서 보이는 꼴의 귀납법이다.) 따라서 $X \subseteq R$이고 $v \in X$이면 $d(s, v) \le t(v)$이다.

$u \in X$이고 $(u, v) \in E$라 하자. $u = x_h$를 다루는 걸음이 있었다. 그 직후 (나)에 의해 $v$는 열에 있고, (마)에 의해 $t(v) \le t(u) + 1$이다. $t$의 값은 바뀌지 않으므로 끝난 상태에서도 $v \in X$이고 $t(v) \le t(u) + 1$이다.

$v \in R$이고 $w$가 $s$에서 $v$로 가는 길이 $k = d(s, v)$인 걸음이라 하자. $w(0) = s \in X$이고 $t(s) = 0$이다. 방금 보인 것에 의해 $j$에 대한 귀납법으로 $w(j) \in X$이고 $t(w(j)) \le j$이다. $j = k$에서 $v \in X$이고 $t(v) \le d(s, v)$이다. 따라서 $X = R$이고 $t(v) = d(s, v)$이다. 마지막 부등식들은 (다)이다.

**(1)** 걸음 수는 $m = |R| \le n$이고, $x_j$를 다루는 걸음의 비용은 $|\mathsf{A}(x_j)|$이므로 비용은 $\sum_{u \in R} |\mathsf{A}(u)|$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 [[adjacency-list|인접 목록]]의 (1)에 의해 이것은 $\sum_{u \in V} |\mathsf{A}(u)| = |E|$ 이하이다.

**(3)** (가)에 의해 $(p(v), v) \in E$이고 $t(p(v)) = t(v) - 1$이며, (2)에 의해 $t$는 거리이다. $p$를 따라 갈 때마다 거리가 $1$씩 줄고, 거리가 $0$인 꼭짓점은 DI (1)에 의해 $s$뿐이며, $s$가 아니면 $p$가 적혀 있다. 그러므로 $d(s, v)$번 만에 $s$에 이른다. 거꾸로 적으면 이웃한 쌍이 모두 $(p(u), u)$ 꼴이므로 $D$의 걸음이고, 너비 우선 나무의 걸음이기도 하다.

너비 우선 나무에서 $s$에서 $v$로 가는 걸음 $w$가 길이 $k$라 하자. 이 유향그래프의 화살표를 지날 때마다 $t$가 $1$ 늘므로 $k = t(v) - t(s) = t(v)$이다. $v$로 들어오는 화살표는 $v \ne s$이면 $(p(v), v)$ 하나뿐이고 $v = s$이면 없다. 따라서 $k \ge 1$이면 $w(k - 1) = p(w(k))$, $w(k - 2) = p(w(k - 1))$, …로 $w$의 값이 뒤에서부터 모두 정해진다.

**(4)** (라)이다.

**(5)** (i) [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (iii)에 의해 $G$의 걸음과 $D_G$의 걸음은 같으므로 $R$은 $s$와 이어져 있는 꼭짓점 전체, 곧 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 $[s]_G$이다. $T = (R, F')$, $F' = \{\{p(v), v\} : v \in R, v \ne s\}$로 두자. $(p(v), v)$는 $D_G$의 화살표이므로 $\{p(v), v\} \in F$이고 $T$는 $G[R]$의 [[subgraph|생성 부분그래프]]이다. $v$에 $\{p(v), v\}$를 대응시키는 함수는 단사이다. $v \ne v'$이고 $\{p(v), v\} = \{p(v'), v'\}$이면 $p(v) = v'$이고 $p(v') = v$인데, 그러면 $t(v') = t(v) - 1$이고 $t(v) = t(v') - 1$이어서 모순이다. 따라서 $|F'| = |R| - 1$이다. (3)에 의해 $T$에서 $s$와 모든 $v \in R$가 이어져 있으므로 연결 그래프와 그래프의 연결 성분의 (5)에 의해 $T$는 연결 그래프이다. [[characterizations-of-trees|나무의 판정]]의 (ii)에 의해 $T$는 [[tree|나무]]이고, 따라서 $G[R]$의 생성나무이다.

(ii) $G$가 연결 그래프이므로 (i)에 의해 $R = V$이다. $A$를 $d(s, v)$가 짝수인 꼭짓점 전체, $B$를 홀수인 꼭짓점 전체라 하자. [[even-and-odd|모든 정수는 짝수이거나 홀수이고 둘 다는 아니므로]] $A \cup B = V$이고 $A \cap B = \emptyset$이다.

두 끝의 거리가 같은 변이 없다고 하자. $\{u, v\} \in F$이면 $(u, v)$와 $(v, u)$가 모두 $D_G$의 화살표이므로 DI (2)에 의해 $d(s, v) \le d(s, u) + 1$이고 $d(s, u) \le d(s, v) + 1$이다. 두 거리는 다르므로 차가 꼭 $1$이고, 하나는 짝수이고 하나는 홀수이다. 따라서 $A$에 포함되는 변도 $B$에 포함되는 변도 없고, [[bipartite-graph|이분 그래프]]의 (1)에 의해 $(A, B)$는 이분할이다.

거꾸로 $(A', B')$이 $G$의 이분할이라 하자. 같은 항목의 (1)에 의해 두 쪽을 바꾸어도 이분할이므로 $s \in A'$이라 해도 된다. 변 $\{u, v\}$의 두 끝의 거리가 모두 $k$라 하자. 길이가 $k$인 걸음으로 $s$에서 $u$에, 또 $s$에서 $v$에 간다. 같은 항목의 (3)에 의해 $k$가 짝수이면 $u, v \in A'$이고 홀수이면 $u, v \in B'$이다. 어느 쪽이든 변 $\{u, v\}$가 한쪽에 포함되어 (1)에 모순이다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프를 1 에서 탐색하기]
목록이 $\mathsf{A}(1) = 2, 3$, $\mathsf{A}(2) = 4$, $\mathsf{A}(3) = 2, 5$, $\mathsf{A}(4) = 3, 6$, $\mathsf{A}(5) = 6$, $\mathsf{A}(6) = \varepsilon$, $\mathsf{A}(7) = 5$인 유향그래프 $D_0$을 $s = 1$에서 탐색합니다. 줄마다 그 걸음에서 다룬 $x_i$, 읽은 칸, 걸음이 끝난 뒤의 열입니다.

| $i$ | $x_i$ | 읽은 칸 | 뒤의 열 $x$ |
|---|---|---|---|
| | | | $1$ |
| $1$ | $1$ | $2, 3$ | $1, 2, 3$ |
| $2$ | $2$ | $4$ | $1, 2, 3, 4$ |
| $3$ | $3$ | $2, 5$ | $1, 2, 3, 4, 5$ |
| $4$ | $4$ | $3, 6$ | $1, 2, 3, 4, 5, 6$ |
| $5$ | $5$ | $6$ | 그대로 |
| $6$ | $6$ | 없음 | 그대로 |

새로 붙을 때 적은 수는 다음과 같습니다.

| $v$ | $t(v)$ | $p(v)$ |
|---|---|---|
| $1$ | $0$ |  |
| $2$ | $1$ | $1$ |
| $3$ | $1$ | $1$ |
| $4$ | $2$ | $2$ |
| $5$ | $2$ | $3$ |
| $6$ | $3$ | $4$ |

여섯 걸음 만에 끝났고 읽은 칸은 $2 + 1 + 2 + 2 + 1 + 0 = 8$개입니다. 화살표는 아홉이지만 $7$에 도달하지 못했으므로 $7$의 목록은 읽지 않았습니다. $6$에서 거슬러 가면 $6, 4, 2, 1$이므로 $1, 2, 4, 6$이 길이 $3$인 가장 짧은 걸음입니다.
:::

:::example[변으로 이분 그래프인지 알아보기]
꼭짓점이 $1, \dots, 5$이고 변이 $\{1,2\}$, $\{2,3\}$, $\{3,4\}$, $\{4,5\}$, $\{5,1\}$인 그래프에서 $s = 1$로 탐색하면 거리는 차례로 $0, 1, 2, 2, 1$입니다. 변 $\{3, 4\}$의 두 끝의 거리가 모두 $2$이므로 (5)의 (ii)에 의해 이분 그래프가 아닙니다. 변 $\{5, 1\}$을 빼면 거리는 $0, 1, 2, 3, 4$이고 모든 변의 두 끝의 거리가 다르므로 이분 그래프입니다. 거리가 짝수인 $1, 3, 5$와 홀수인 $2, 4$가 두 쪽입니다.
:::

:::counterexample[나중에 만난 것부터 다루면 적은 수가 거리가 아닐 수 있다]
기다리는 꼭짓점 가운데 맨 앞이 아니라 맨 뒤를 다루도록 규칙을 바꿔 봅시다. 화살표가 $(1, 2)$, $(1, 3)$, $(3, 4)$, $(4, 5)$, $(2, 5)$이고 $s = 1$이라 합시다. $1$을 다루면 $2$와 $3$이 들어오고 둘의 수는 $1$입니다. 맨 뒤인 $3$을 다루면 $4$에 $2$가 적히고, 다음으로 맨 뒤인 $4$를 다루면 $5$에 $3$이 적힙니다. 그러나 걸음 $1, 2, 5$가 있으므로 $d(1, 5) = 2$입니다. 이때 $4$를 다루는 동안 기다리던 $2$의 수는 $1$이고 새로 적은 수는 $3$이어서, 차가 $1$ 이하라는 모양이 깨졌습니다.
:::

## 역사와 맥락

출처(Erickson, p.278)에 따르면 너비 우선 탐색은 흔히 에드워드 무어의 것으로 돌립니다. 무어는 1957년에 미로에서 가장 짧은 길을 찾는 방법으로 이것을 적었습니다. 이(Chin Yang Lee)는 1961년에 무어의 방법의 여러 쓰임을 적었습니다. 같은 쪽은 콘라트 추제가 1945년에 이미 그래프의 연결 성분을 세는 방법으로 이 탐색을 적었다고 합니다. 추제의 학위 논문에 있던 이 글은 제출되지 못했고, 논문에 담긴 프로그래밍 언어 플랑칼퀼은 1972년에야 출판되었습니다.

## 확인 질문

:::check[$s$의 인접 목록이 비어 있으면 몇 걸음 만에 끝나고 칸을 몇 개 읽나요?]
한 걸음 만에 끝나고 칸은 읽지 않습니다. $s$ 하나를 다루는 걸음의 비용이 $|\mathsf{A}(s)| = 0$입니다. $R = \{s\}$이므로 (1)과 맞습니다.
:::

:::check[인접 목록의 차례를 바꾸면 끝난 상태의 $t$와 $p$는 달라질 수 있나요?]
$t$는 달라지지 않습니다. 증명은 칸을 모두 읽는다는 것만 쓰고 차례를 쓰지 않으므로, 어느 차례이든 $t(v) = d(s, v)$입니다. $p$는 달라질 수 있습니다. 화살표가 $(1, 2)$, $(1, 3)$, $(2, 4)$, $(3, 4)$일 때 $1$의 목록을 $2, 3$으로 읽으면 $p(4) = 2$이고 $3, 2$로 읽으면 $p(4) = 3$입니다.
:::

:::check[도착할 꼭짓점 $v$ 하나까지의 거리만 알고 싶을 때, $v$를 열에 붙이는 순간 멈춰도 되나요?]
됩니다. $t(v)$는 적힌 뒤로 바뀌지 않고, 끝까지 갔을 때의 값이 $d(s, v)$이기 때문입니다.
:::
