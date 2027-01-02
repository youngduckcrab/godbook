---
title: 비순환 유향그래프의 최단 걸음과 최장 걸음
title_en: Shortest and Longest Walks in a Directed Acyclic Graph
aliases: [비순환 유향그래프의 최단 경로, 최장 경로, 임계 경로, 작업 일정, shortest paths in a DAG, longest path in a DAG, critical path]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "90B35"]
level: undergrad
summary: 순환이 없는 유향그래프에서는 위상 차례로 꼭짓점을 훑으며 값을 한 번씩만 정하면 무게의 부호와 상관없이 최단 무게가 나온다. 무게의 부호를 바꾸면 가장 무거운 걸음도 같은 방법으로 찾고, 이것으로 먼저 할 일이 정해진 작업들을 모두 마치는 가장 이른 때를 구한다.
requires: [codes-of-graphs-and-reachability, adjacency-list, cycle-detection-by-dfs, topological-sort, weighted-digraph-and-shortest-walks, maximum-of-finite-set, number-of-functions, order-properties-of-reals, mathematical-induction, sum-over-a-finite-set, algorithm-and-step-count]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.5절 Directed Acyclic Graphs: Depth-First Search, p.282–284 (Figure 8.7, p.283); 6.4절의 Dynamic Programming in Dags, p.235–237; 6장 Exercises 12, p.250"
    checked: original
    note: "p.282 의 점화식이 (1)의 식이고, 위상 차례로 훑으며 들어오는 화살표의 최솟값을 잡는 것이 Figure 8.7 이다. 출처는 위상 차례를 깊이 우선 탐색과 함께 얻는다. 가장 무거운 걸음은 p.236 이 끝 꼭짓점을 고정하고 나가는 화살표로 점화식을 세운다. 이 항목은 시작 꼭짓점을 고정하고 무게의 부호를 바꾼다. (4)의 작업 일정은 연습문제 12 가 다루는 것이다. 12(a)는 모든 작업을 마치는 가장 짧은 시간, 12(b)는 작업마다 가장 이른 시작 시각을 구하는 알고리즘을 묻고, 각각 (iii)과 (i), (ii)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[cycle-detection-by-dfs|비순환 유향그래프]], $w : E \to \mathbb{R}$, $s \in V$이다. 걸음의 무게 $w(\gamma)$, 최단 걸음, $\delta(s, v)$는 [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 것, 위상 차례 $\tau : \{1, \dots, n\} \to V$는 [[topological-sort|위상 정렬]]의 것, 칸과 거꾸로 한 유향그래프 $D^r$는 [[adjacency-list|인접 목록]]의 것이다. $R$은 $s$에서 도달할 수 있는 꼭짓점 전체의 집합이다.

**위상 차례로 훑기.** $D$의 위상 차례 $\tau$를 정한다. 처음에 $B = \emptyset$으로 두고 $i = 1, \dots, n$의 차례로 $x = \tau(i)$에 대하여 다음을 한다.

- $x = s$이면 $x$를 $B$에 넣고 $t(x) = 0$으로 적는다.
- $x \ne s$이면 $D^r$에서 $x$의 인접 목록을 모두 읽는다. 읽은 꼭짓점 가운데 $B$에 속하는 것이 있으면 $x$를 $B$에 넣고, 그런 $u$에 걸친 $t(u) + w(u, x)$의 최솟값을 $t(x)$로 적는다. 없으면 아무것도 하지 않는다.

다음이 성립한다.

1. (정당성) 끝나면 $B = R$이고 모든 $v \in R$에서 $t(v) = \delta(s, v)$이다. 무게에 음수가 있어도 된다. 특히 $v \in R$이고 $v \ne s$이면
   $$
   \begin{aligned}
   &\delta(s, v) \\
   &\quad = \min_{\substack{u \in R \\ (u, v) \in E}} \bigl(\delta(s, u) + w(u, v)\bigr)
   \end{aligned}
   $$
   이다.
2. (비용) $\tau$와 $D^r$의 인접 목록이 주어져 있으면 훑는 동안 읽는 칸은 $|E|$개 이하이다. $D$의 인접 목록에서 $\tau$를 깊이 우선 탐색으로 얻고 $D^r$의 목록을 만드는 일까지 넣으면 읽는 칸은 $3|E|$개 이하이고, 그 밖에 칸을 $|E|$번 쓴다.
3. (가장 무거운 걸음) $v \in R$이면 $s$에서 $v$로 가는 걸음의 무게 가운데 가장 큰 것 $\Lambda(s, v)$가 있다. 무게를 $-w$로 바꾼 유향그래프의 최단 무게를 $\delta^-(s, v)$라 하면 $\Lambda(s, v) = -\delta^-(s, v)$이다. 따라서 위의 훑기에서 최솟값을 최댓값으로 바꾸면 $\Lambda(s, v)$를 얻는다.
4. (작업 일정) 꼭짓점을 작업으로 보고 작업 $v$를 하는 데 시간 $q(v) \ge 0$이 걸리며, $(u, v) \in E$이면 $u$를 마친 뒤에야 $v$를 시작할 수 있다고 하자. 모든 $v \in V$에서 $e(v) \ge 0$이고 모든 $(u, v) \in E$에서 $e(u) + q(u) \le e(v)$인 함수 $e : V \to \mathbb{R}$를 **일정**이라 한다. 여러 작업을 동시에 해도 된다. $v \in V$에 대하여 $v$에서 끝나는 길이 $k$인 걸음 $\gamma$($v$에서 시작하는 길이 $0$인 것도 넣는다)에서 끝 $v$를 뺀 꼭짓점들의 $q$의 합
   $$
   \sum_{0 \le i < k} q(\gamma(i))
   $$
   를 생각하고, 이런 $\gamma$ 전체($k$도 걸음마다 다르다)에 걸친 최댓값을 $e^*(v)$라 하자.
   - (i) $e^*$는 일정이고, 모든 일정 $e$와 모든 $v$에서 $e^*(v) \le e(v)$이다.
   - (ii) 위상 차례로 $v$를 훑으며 $e^*(v)$를 얻는다. $v$로 들어오는 화살표가 없으면 $e^*(v) = 0$이고, 있으면 $(u, v) \in E$인 $u$에 걸친 $e^*(u) + q(u)$의 최댓값이다.
   - (iii) 일정 $e$에서 모든 작업을 마치는 때 $\max_{v \in V}(e(v) + q(v))$의 최솟값은, $D$의 걸음이 지나는 꼭짓점들의 $q$의 합 가운데 가장 큰 것과 같다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, let $D = (V, E)$ be a directed acyclic graph, $w : E \to \mathbb{R}$, and $s \in V$. The weight $w(\gamma)$ of a walk, shortest walks and $\delta(s, v)$ are those of "weighted directed graphs and shortest walks"; a topological order $\tau : \{1, \dots, n\} \to V$ is that of "topological sort"; cells and the reversal $D^r$ are those of "adjacency lists". Let $R$ be the set of all vertices reachable from $s$.

**Scanning in topological order.** Fix a topological order $\tau$ of $D$. Start with $B = \emptyset$ and, for $i = 1, \dots, n$ in order, do the following with $x = \tau(i)$.

- If $x = s$, put $x$ into $B$ and record $t(x) = 0$.
- If $x \ne s$, read the whole adjacency list of $x$ in $D^r$. If some vertex read belongs to $B$, put $x$ into $B$ and record as $t(x)$ the minimum of $t(u) + w(u, x)$ over such $u$. If there is none, do nothing.

The following hold.

1. (Correctness) At the end $B = R$ and $t(v) = \delta(s, v)$ for all $v \in R$. Negative weights are allowed. In particular, if $v \in R$ and $v \ne s$, then
   $$
   \begin{aligned}
   &\delta(s, v) \\
   &\quad = \min_{\substack{u \in R \\ (u, v) \in E}} \bigl(\delta(s, u) + w(u, v)\bigr).
   \end{aligned}
   $$
2. (Cost) If $\tau$ and the adjacency lists of $D^r$ are given, at most $|E|$ cells are read during the scan. Including the work of obtaining $\tau$ by depth-first search from the adjacency lists of $D$ and of making the lists of $D^r$, at most $3|E|$ cells are read, and in addition cells are written $|E|$ times.
3. (Heaviest walks) If $v \in R$, there is a largest weight $\Lambda(s, v)$ among the walks from $s$ to $v$. If $\delta^-(s, v)$ is the least weight in the directed graph with weights $-w$, then $\Lambda(s, v) = -\delta^-(s, v)$. Hence the scan above with the minimum replaced by the maximum gives $\Lambda(s, v)$.
4. (Scheduling) Regard the vertices as tasks, suppose that task $v$ takes time $q(v) \ge 0$, and that if $(u, v) \in E$ then $v$ can start only after $u$ is finished. A function $e : V \to \mathbb{R}$ with $e(v) \ge 0$ for all $v \in V$ and $e(u) + q(u) \le e(v)$ for all $(u, v) \in E$ is called a **schedule**. Several tasks may be done at the same time. For $v \in V$ let $e^*(v)$ be the maximum, over the walks $\gamma$ ending at $v$, of any length $k$ (including the walk of length $0$ at $v$), of the sum of $q$ over the vertices other than the final $v$,
   $$
   \sum_{0 \le i < k} q(\gamma(i)).
   $$
   - (i) $e^*$ is a schedule, and $e^*(v) \le e(v)$ for every schedule $e$ and every $v$.
   - (ii) $e^*(v)$ is obtained by scanning $v$ in topological order. If no arc enters $v$, then $e^*(v) = 0$; otherwise it is the maximum of $e^*(u) + q(u)$ over $u$ with $(u, v) \in E$.
   - (iii) The minimum over schedules $e$ of the time $\max_{v \in V}(e(v) + q(v))$ at which all tasks are finished equals the largest sum of $q$ over the vertices of a walk in $D$.
:::

## 직관

강물이 위에서 아래로만 흐르는 곳에서는 상류부터 차례로 재면 됩니다. 어떤 지점의 값은 그 위에서 들어오는 물줄기에만 달려 있고, 아래쪽을 재고 나서 위쪽을 고치러 돌아갈 일이 없습니다. 위상 차례가 바로 상류에서 하류로 가는 차례입니다. 꼭짓점 $v$의 차례가 왔을 때 $v$로 들어오는 화살표의 출발점은 모두 값이 정해져 있으므로, 그 가운데 가장 좋은 것을 고르면 끝입니다.

[[dijkstra-algorithm|데이크스트라의 알고리즘]]은 값을 확정할 차례를 무게를 보아 가며 정하고, 그래서 음의 무게에서 틀릴 수 있습니다. 여기서는 화살표의 방향만 보고 차례를 정합니다. 무게가 차례에 끼어들지 않으므로 음수여도 되고, 부호를 통째로 바꿔도 됩니다. 그래서 가장 무거운 걸음도 찾습니다.

가장 무거운 걸음이 쓸모 있는 곳이 작업 일정입니다. 밥을 안치려면 쌀을 씻어야 하고, 상을 차리려면 밥과 반찬이 모두 되어야 합니다. 손이 아무리 많아도 차례로 이어진 일의 시간을 모두 더한 것보다 빨리 끝낼 수는 없습니다. (4)는 그 가운데 가장 긴 사슬만큼의 시간이면 실제로 끝낼 수 있다고 말합니다.

## 증명

:::idea
$v$로 들어오는 화살표의 출발점은 위상 차례에서 $v$보다 앞선다. 마지막 화살표로 $\delta(s, v)$를 적은 식을 그 차례로 풀면 된다.
:::

:::hint
$i$번째까지 훑은 뒤 $B$가 $R$ 가운데 $\tau(1), \dots, \tau(i)$에 속하는 것들이고 그 위에서 $t = \delta(s, \cdot)$임을 $i$에 대한 귀납법으로 보여라.
:::

:::hint
(4)의 (i)에서 일정 $e$와 걸음 $\gamma$가 주어지면, 부등식 $e(\gamma(i)) + q(\gamma(i)) \le e(\gamma(i+1))$을 모두 더해 보라.
:::

:::proof
[[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 번호는 "SW"를 붙여 인용한다. [[cycle-detection-by-dfs|순환의 판정]]의 (1)의 (ii)에 의해 $D$의 모든 걸음은 단사이고 길이가 $n - 1$ 이하이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다.

**(1)** $D$에는 순환이 없으므로 SW (3)에 의해 모든 $v \in R$에서 $\delta(s, v)$가 정해지고 $\delta(s, s) = 0$이다. 진술의 식은 SW (5)이다.

$0 \le i \le n$인 $i$에 대한 [[mathematical-induction|귀납법]]으로, $\tau(1), \dots, \tau(i)$를 훑은 뒤 $B = R \cap \{\tau(1), \dots, \tau(i)\}$이고 $B$에서 $t = \delta(s, \cdot)$임을 보인다. $i = 0$이면 분명하다. $i - 1$에서 참이고 $x = \tau(i)$라 하자. $x = s$이면 $s \in R$이고 $\delta(s, s) = 0$이므로 참이다. $x \ne s$라 하자. $(u, x) \in E$이면 위상 차례의 정의에 의해 $u \in \{\tau(1), \dots, \tau(i-1)\}$이다. 따라서 $(u, x) \in E$인 $u$가 $B$에 속하는 것은 정확히 $u \in R$일 때이고 그때 $t(u) = \delta(s, u)$이다. 그런 $u$가 있으면 $x \in R$이고 SW (5)에 의해 적은 값은 $\delta(s, x)$이다. 그런 $u$가 없으면 $x \notin R$이다. $x \in R$이고 $x \ne s$이면 $s$에서 $x$로 가는 길이가 $1$ 이상인 걸음의 끝에서 둘째 꼭짓점이 그런 $u$이기 때문이다. $i = n$일 때가 (1)이다.

**(2)** 훑는 동안 $D^r$의 인접 목록을 꼭짓점마다 많아야 한 번 읽는다. $D^r$의 화살표는 $|E|$개이므로([[adjacency-list|인접 목록]]의 (3)) 그 항목의 (1)을 $D^r$에 쓰면 읽는 칸은 $|E|$개 이하이다. 위상 차례를 얻는 데 칸을 $|E|$개 읽고([[topological-sort|위상 정렬]]의 (2)), $D^r$의 목록을 만드는 데 $|E|$번 읽고 $|E|$번 쓴다(인접 목록의 (2)).

**(3)** 무게를 $-w$로 바꾸면 걸음 $\gamma$의 무게는 $-w(\gamma)$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)). 바꾼 유향그래프에도 순환이 없으므로 (1)에 의해 $v \in R$마다 최솟값 $\delta^-(s, v)$가 있고, 부호를 바꾸면 부등호의 방향이 바뀌므로 $-\delta^-(s, v)$가 $w(\gamma)$의 최댓값이다. 바꾼 유향그래프에서 훑은 값 $t^-$에 대하여 $-t^-$를 적으면 최솟값을 최댓값으로 바꾼 훑기가 된다.

**(4)** $v$에서 끝나는 걸음은 모두 길이가 $n - 1$ 이하이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한 개이고, 길이 $0$인 것이 있으므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $e^*(v)$가 정해지며 $e^*(v) \ge 0$이다. 걸음 $\gamma$가 지나는 꼭짓점들의 $q$의 합을 $Q(\gamma)$로 쓴다. $v$에서 끝나는 걸음 $\gamma$의 $Q(\gamma)$의 최댓값은 $e^*(v) + q(v)$이다.

(ii) $v$로 들어오는 화살표가 없으면 $v$에서 끝나는 걸음은 길이 $0$인 것뿐이고 합은 $0$이다. 들어오는 화살표가 있다고 하자. $v$에서 끝나는 길이 $1$ 이상인 걸음은 $(u, v) \in E$인 $u$에서 끝나는 걸음에 $(u, v)$를 이은 것이고, 거꾸로 이은 것은 모두 그런 걸음이다. 그 합은 앞 걸음 $\gamma'$의 $Q(\gamma')$이므로, $u$를 정했을 때의 최댓값은 $e^*(u) + q(u) \ge 0$이다. 길이 $0$인 것의 합은 $0$이므로 $e^*(v)$는 이 수들의 최댓값이다. $(u, v) \in E$이면 $u$가 위상 차례에서 앞서므로 차례로 훑으며 얻을 수 있다.

(i) (ii)에 의해 $(u, v) \in E$이면 $e^*(u) + q(u) \le e^*(v)$이므로 $e^*$는 일정이다. $e$가 일정이고 $\gamma$가 $v$에서 끝나는 길이 $k$인 걸음이라 하자. $0 \le i < k$마다 $q(\gamma(i)) \le e(\gamma(i+1)) - e(\gamma(i))$이고, 이것을 더하면
$$
\begin{aligned}
\sum_{0 \le i < k} q(\gamma(i)) &\le e(v) - e(\gamma(0)) \\
&\le e(v)
\end{aligned}
$$
이다. 따라서 $e^*(v) \le e(v)$이다.

(iii) (i)에 의해 모든 일정에서 마치는 때는 $\max_v (e^*(v) + q(v))$ 이상이고, $e^*$에서 같다. 이 수는 위에서 본 대로 모든 걸음 $\gamma$의 $Q(\gamma)$의 최댓값이다.
:::

## 예시와 반례

:::example[최단 무게와 가장 큰 무게를 한 번에]
$V = \{1, \dots, 5\}$, $s = 1$이고 무게가
$$
\begin{gathered}
(1,3) : 2,\ (1,4) : 6,\ (3,2) : 4, \\
(3,4) : -1,\ (4,2) : 2, \\
(2,5) : -3,\ (4,5) : 1
\end{gathered}
$$
이라 합시다. $1, 3, 4, 2, 5$는 위상 차례입니다. 줄마다 들어오는 화살표로 계산한 수들과 그 최솟값, 최댓값입니다. 최댓값 쪽은 앞에서 얻은 최댓값으로 계산합니다.

| $x$ | 최소 쪽 | $\delta$ | 최대 쪽 | $\Lambda$ |
|---|---|---|---|---|
| $1$ | | $0$ | | $0$ |
| $3$ | $2$ | $2$ | $2$ | $2$ |
| $4$ | $6$, $1$ | $1$ | $6$, $1$ | $6$ |
| $2$ | $6$, $3$ | $3$ | $6$, $8$ | $8$ |
| $5$ | $0$, $2$ | $0$ | $5$, $7$ | $7$ |

$5$의 줄을 봅시다. 들어오는 화살표는 $(2, 5)$와 $(4, 5)$이므로 최소 쪽은 $3 - 3 = 0$과 $1 + 1 = 2$, 최대 쪽은 $8 - 3 = 5$와 $6 + 1 = 7$입니다. 최단 걸음은 $1, 3, 4, 2, 5$이고 가장 무거운 걸음은 $1, 4, 5$입니다. 화살표를 많이 지나는 쪽이 더 가볍습니다.
:::

:::example[저녁상을 차리는 일정]
작업은 장보기 $1$($3$), 채소 씻기 $2$($1$), 밥 짓기 $3$($5$), 볶기 $4$($2$), 상 차리기 $5$($1$)이고 괄호 안은 걸리는 시간입니다. 먼저 할 일을 나타내는 화살표는 $(1, 2), (1, 3), (2, 4), (3, 5), (4, 5)$입니다. 번호 차례가 위상 차례이므로 차례로 $e^*$를 구합니다.

| 작업 | 시간 | $e^*$ | 마치는 때 |
|---|---|---|---|
| $1$ | $3$ | $0$ | $3$ |
| $2$ | $1$ | $3$ | $4$ |
| $3$ | $5$ | $3$ | $8$ |
| $4$ | $2$ | $4$ | $6$ |
| $5$ | $1$ | $8$ | $9$ |

상 차리기는 밥이 되는 $8$과 볶기가 끝나는 $6$ 가운데 늦은 쪽을 기다립니다. 모두 마치는 때는 $9$이고, 이것은 걸음 $1, 3, 5$의 시간의 합 $3 + 5 + 1$입니다. 이런 가장 긴 사슬을 임계 경로라고도 부릅니다. 볶기를 $2$만큼 늦게 시작해도 전체는 늦어지지 않지만 밥이 조금이라도 늦으면 상도 늦어집니다.
:::

:::counterexample[순환이 있으면 가장 무거운 걸음이 없을 수 있다]
화살표가 $(1, 2), (2, 1)$이고 무게가 모두 $1$이면 $1$에서 $2$로 가는 걸음의 무게는 $1, 3, 5, \dots$로 얼마든지 커집니다. 단사인 걸음만 견주면 최댓값은 있지만, 이번에는 토막의 성질이 사라집니다. 화살표가 $(1, 2), (1, 3), (2, 3), (3, 2)$이고 무게가 모두 $1$일 때 $1$에서 $2$로 가는 가장 무거운 단사인 걸음은 $1, 3, 2$입니다. 그런데 앞부분 $1, 3$은 $1$에서 $3$으로 가는 단사인 걸음 가운데 가장 무거운 것이 아닙니다. $1, 2, 3$이 더 무겁습니다. 그래서 앞에서 얻은 값을 이어 쓰는 방법이 통하지 않습니다.
:::

## 확인 질문

:::check[시작 꼭짓점 $s$가 위상 차례의 맨 앞이 아니면 그 앞의 꼭짓점들은 어떻게 되나요?]
$B$에 들어가지 않고 지나갑니다. 위상 정렬의 (4)에 의해 $s$에서 도달할 수 있는 꼭짓점은 위상 차례에서 $s$이거나 그 뒤에 있으므로, $s$보다 앞선 꼭짓점은 $s$에서 도달할 수 없습니다.
:::

:::check[모든 무게를 $1$로 두고 (3)을 쓰면 무엇을 얻나요?]
$s$에서 $v$로 가는 걸음의 길이 가운데 가장 큰 것입니다. 거리 $d(s, v)$는 그 길이 가운데 가장 작은 것이고, 이것은 최솟값 쪽의 훑기로 얻습니다.
:::
