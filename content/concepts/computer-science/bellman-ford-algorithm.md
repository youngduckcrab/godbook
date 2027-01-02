---
title: 벨만–포드 알고리즘
title_en: The Bellman–Ford Algorithm
aliases: [벨만-포드 알고리즘, 벨만 포드, 음수 순환 찾기, 음의 순환, Bellman-Ford algorithm, negative cycle detection]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "90C39"]
level: undergrad
summary: 모든 화살표를 한꺼번에 살펴 값을 고치는 일을 되풀이하면, k번 뒤의 값은 길이가 k 이하인 걸음의 무게의 최솟값이다. 음수 순환에 도달할 수 없으면 꼭짓점 수보다 하나 적은 횟수로 최단 무게를 얻고, 한 번 더 했을 때 값이 바뀌는지로 음수 순환이 있는지를 안다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, weighted-digraph-and-shortest-walks, sum-over-a-finite-set, maximum-of-finite-set, order-properties-of-reals, mathematical-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.7절 Relax ALL the Edges: Bellman-Ford, p.289–296 (Lemma 8.6 p.291–292, 음수 순환의 판정 p.292, BellmanFordDP p.295); 8.3절 The Only SSSP Algorithm, p.277; 8장 Exercises 6(a), 6(b), p.298–299"
    checked: original
    note: "출처는 먼저 잠정 거리를 제자리에서 고쳐 쓰는 꼴을 적고, i 번 되풀이한 뒤의 값이 화살표가 i 개 이하인 최단 걸음의 길이 이하라는 것(Lemma 8.6)을 보인다. 앞 층의 값으로 새 층을 만드는 이 항목의 꼴은 p.295 의 BellmanFordDP 와 같고, p.295–296 은 그것을 제자리에서 고쳐 쓰는 꼴로 바꾸어 간다. V − 1 번 뒤에도 tense 인 화살표가 있으면 음수 순환이 있다는 것은 p.292 에 있다. 음수 순환이 있으면 tense 인 화살표가 늘 있다는 것은 p.277 에 있고, (3)의 (i)에서 (iii)이 나오는 것이 이에 해당한다. 연습문제 6(a)는 도달할 수 있는 음수 순환을 돌려주게, 6(b)는 음수 순환을 지나 갈 수 있는 꼭짓점에 −∞ 를 적게 알고리즘을 고치라고 한다. 확인 질문 '$t_n(v) = t_{n-1}(v)$인 $v$에서는 음수 순환이 있더라도 $t_{n-1}(v) = \\delta(s, v)$인가요?'는 6(b)가 다루는 상황이다. 역사 서술은 p.289 를 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]], $w : E \to \mathbb{R}$, $s \in V$이다. 음수여도 되는 무게 $w$, 음수 순환, 최단 걸음, $\delta(s, v)$는 [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 것, $\mathsf{A}(u)$와 그 칸은 [[adjacency-list|인접 목록]]의 것이고, 상태, 걸음, 비용은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. $R$은 $s$에서 도달할 수 있는 꼭짓점 전체의 집합이다.

**층마다의 값.** $B_0 = \{s\}$, $t_0(s) = 0$으로 두고, 정수 $k \ge 0$에서 집합 $B_k \subseteq V$와 함수 $t_k : B_k \to \mathbb{R}$가 정해지면 다음과 같이 정한다.
$$
\begin{aligned}
B_{k+1} = {} & B_k \cup \{v \in V : \\
& (u, v) \in E\text{인 } u \in B_k\text{가 있다}\}
\end{aligned}
$$
$v \in B_{k+1}$마다 $t_{k+1}(v)$는 다음 수들 가운데 가장 작은 것이다: $u \in B_k$이고 $(u, v) \in E$인 $u$마다의 $t_k(u) + w(u, v)$, 그리고 $v \in B_k$이면 $t_k(v)$.

**벨만–포드 알고리즘.** 정수 $N \ge 0$을 정한다. 상태는 $(k, B_k, t_k)$이고 처음 상태는 $k = 0$인 것, 끝난 상태는 $k = N$인 것이다. 한 걸음에서 $u \in B_k$인 $u$마다 $\mathsf{A}(u)$의 칸을 모두 읽어 $(k + 1, B_{k+1}, t_{k+1})$을 만든다. 비용은 읽은 칸의 개수이다.

다음이 성립한다.

1. (층의 뜻) $v \in B_k$인 것은 정확히 $s$에서 $v$로 가는 길이 $k$ 이하인 걸음이 있을 때이다. 그때 $t_k(v)$는 그런 걸음의 무게 가운데 가장 작은 것이다.
2. (정당성) $s$에서 도달할 수 있는 음수 순환이 없고 $k \ge n - 1$이면, $B_k = R$이고 모든 $v \in R$에서 $t_k(v) = \delta(s, v)$이다.
3. (음수 순환의 판정) 다음 셋은 서로 같은 조건이다.
   - (i) $s$에서 도달할 수 있는 음수 순환이 있다.
   - (ii) $t_n(v) < t_{n-1}(v)$인 $v \in R$가 있다.
   - (iii) 모든 정수 $k \ge 0$에서 $(B_{k+1}, t_{k+1}) \ne (B_k, t_k)$이다.

   따라서 어떤 $k \ge 0$에서 $(B_{k+1}, t_{k+1}) = (B_k, t_k)$이면, 거기서 그만두어도 $B_k = R$이고 모든 $v \in R$에서 $t_k(v) = \delta(s, v)$이다.
4. (걸음 얻기) $v \in B_k$마다 걸음 $\gamma_{k,v}$를 다음과 같이 정한다. $\gamma_{0,s}$는 길이 $0$인 걸음이다. $k \ge 1$일 때, $v \in B_{k-1}$이고 $t_k(v) = t_{k-1}(v)$이면 $\gamma_{k,v} = \gamma_{k-1,v}$이다. 아니면 $u \in B_{k-1}$이고 $(u, v) \in E$이며 $t_k(v) = t_{k-1}(u) + w(u, v)$인 $u$ 가운데 번호가 가장 작은 것을 골라 $\gamma_{k-1,u}$에 화살표 $(u, v)$를 잇는다. 그러면 $\gamma_{k,v}$는 $s$에서 $v$로 가는 길이 $k$ 이하, 무게 $t_k(v)$인 걸음이다. (2)의 경우에 $k \ge n - 1$이면 이것은 최단 걸음이다.
5. (비용) $N$걸음 동안 읽는 칸은 $N|E|$개 이하이다. 따라서 (2)의 답은 칸을 $(n - 1)|E|$개 이하, (3)의 판정은 $n|E|$개 이하 읽어 얻는다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, let $D = (V, E)$ be a directed graph, $w : E \to \mathbb{R}$, and $s \in V$. The weight $w$, which may be negative, negative cycles, shortest walks and $\delta(s, v)$ are those of "weighted directed graphs and shortest walks"; $\mathsf{A}(u)$ and its cells are those of "adjacency lists"; states, steps and costs are those of "algorithms and step counts". Let $R$ be the set of all vertices reachable from $s$.

**Values layer by layer.** Let $B_0 = \{s\}$ and $t_0(s) = 0$. If for an integer $k \ge 0$ the set $B_k \subseteq V$ and the function $t_k : B_k \to \mathbb{R}$ are given, let
$$
\begin{aligned}
B_{k+1} = {} & B_k \cup \{v \in V : \\
& (u, v) \in E \text{ for some } u \in B_k\}.
\end{aligned}
$$
For $v \in B_{k+1}$, $t_{k+1}(v)$ is the smallest of the following numbers: $t_k(u) + w(u, v)$ for each $u$ with $u \in B_k$ and $(u, v) \in E$, and $t_k(v)$ if $v \in B_k$.

**The Bellman–Ford algorithm.** Fix an integer $N \ge 0$. The states are $(k, B_k, t_k)$; the initial state is the one with $k = 0$ and the final state the one with $k = N$. In one step all cells of $\mathsf{A}(u)$ are read for every $u \in B_k$, and $(k + 1, B_{k+1}, t_{k+1})$ is formed. The cost is the number of cells read.

The following hold.

1. (Meaning of the layers) $v \in B_k$ if and only if there is a walk from $s$ to $v$ of length at most $k$. In that case $t_k(v)$ is the smallest weight of such walks.
2. (Correctness) If no negative cycle is reachable from $s$ and $k \ge n - 1$, then $B_k = R$ and $t_k(v) = \delta(s, v)$ for all $v \in R$.
3. (Detecting negative cycles) The following three conditions are equivalent.
   - (i) A negative cycle is reachable from $s$.
   - (ii) There is $v \in R$ with $t_n(v) < t_{n-1}(v)$.
   - (iii) $(B_{k+1}, t_{k+1}) \ne (B_k, t_k)$ for all integers $k \ge 0$.

   Hence, if $(B_{k+1}, t_{k+1}) = (B_k, t_k)$ for some $k \ge 0$, one may stop there: $B_k = R$ and $t_k(v) = \delta(s, v)$ for all $v \in R$.
4. (Obtaining walks) For $v \in B_k$ define a walk $\gamma_{k,v}$ as follows. $\gamma_{0,s}$ is the walk of length $0$. For $k \ge 1$, if $v \in B_{k-1}$ and $t_k(v) = t_{k-1}(v)$, then $\gamma_{k,v} = \gamma_{k-1,v}$. Otherwise choose the $u$ with the smallest number among those with $u \in B_{k-1}$, $(u, v) \in E$ and $t_k(v) = t_{k-1}(u) + w(u, v)$, and append the arc $(u, v)$ to $\gamma_{k-1,u}$. Then $\gamma_{k,v}$ is a walk from $s$ to $v$ of length at most $k$ and weight $t_k(v)$. In the case of (2), if $k \ge n - 1$, it is a shortest walk.
5. (Cost) At most $N|E|$ cells are read in $N$ steps. Hence the answer in (2) is obtained by reading at most $(n - 1)|E|$ cells, and the decision in (3) by reading at most $n|E|$ cells.
:::

## 직관

모든 도시에 알림판이 있고, 아침마다 모든 도시가 한꺼번에 이웃에게 "어제까지 우리 도시에 오는 가장 싼 값은 얼마"라고 알린다고 합시다. 각 도시는 들은 값에 길의 비용을 더해 보고 더 싼 것이 있으면 알림판을 고칩니다. 첫날 아침에는 출발지만 $0$을 알립니다. $k$일이 지나면 알림판에는 길을 $k$개 이하로 지나 오는 가장 싼 값이 적힙니다. 이것이 (1)입니다.

음수 순환에 들를 수 없다면 길을 $n$개 이상 지날 까닭이 없습니다. 길을 $n$개 지나면 어떤 도시를 두 번 들르는데, 그 사이를 떼어 내도 비싸지지 않기 때문입니다. 그래서 $n - 1$일이면 충분하고, 그 뒤로는 아무 알림판도 바뀌지 않습니다.

거꾸로 어느 날 알림판이 하나도 바뀌지 않았다면 다음 날도, 그다음 날도 바뀌지 않습니다. 들를 수 있는 곳에 돌 때마다 싸지는 순환이 있다면 이런 고요한 날은 올 수 없습니다. 그래서 $n$째 날에 바뀌는 곳이 있는지만 보면 음수 순환이 있는지 알 수 있습니다.

[[dijkstra-algorithm|데이크스트라의 알고리즘]]은 꼭짓점을 하나씩 확정하면서 목록을 한 번씩만 읽습니다. 이 알고리즘은 아무것도 확정하지 않고 모든 목록을 되풀이해 읽습니다. 더 많이 읽는 대신 음의 무게를 견딥니다. 한편 $t_k$를 만드는 식은 더하기와 최솟값만 쓰므로, [[tropical-matrix-powers-and-walks|열대 행렬의 거듭제곱]]을 벡터에 한 번씩 곱해 가는 것과 같은 계산입니다.

출처(Erickson)에는 수를 제자리에서 바로바로 고쳐 쓰며 모든 화살표를 훑는 꼴도 있습니다. 그러면 하루에 여러 길을 지난 값이 섞여 더 빨리 끝날 수 있지만, $k$일째의 값이 무엇인지 한마디로 말하기는 어려워집니다.

:::figure{name="bellman-ford-algorithm" alt="위에는 꼭짓점 네 개의 유향그래프가 있고 세 번째 층의 값 0, 2, 5, 4가 꼭짓점 1, 2, 3, 4 옆에 적혀 있다. 이번에 값이 바뀐 4와 2에서 4로 가는 화살표는 주황이다. 아래에는 k가 0부터 3까지인 줄의 표가 있고 바뀐 칸이 칠해져 있다."}
아래 첫 예시의 유향그래프에서 만든 $t_k$입니다. 앞줄과 달라진 칸과 꼭짓점을 주황으로 칠했고, 주황 화살표 $(u, v)$는 그 값 $t_{k-1}(u) + w(u, v)$를 준 것입니다. $w(4, 3)$이 $1$ 이상이면 줄 $n - 1$ 뒤로 아무것도 바뀌지 않습니다. $0$ 이하로 내리면 순환 $3, 2, 4, 3$이 음수 순환이 되어 줄 $n$에서도, 그 뒤의 줄에서도 어딘가가 바뀝니다.
:::

## 증명

:::idea
길이 $k + 1$ 이하인 걸음은 길이 $k$ 이하인 걸음이거나, 길이 $k$인 걸음에 화살표 하나를 이은 것이다. 값이 한 번 그대로이면 모든 화살표에서 $t(v) \le t(u) + w(u, v)$이고, 순환을 따라 더하면 그 무게가 $0$ 이상이다.
:::

:::hint
(3)에서 (ii)가 성립하지 않는다고 하고 $B_n = B_{n-1}$을 먼저 보여라.
:::

:::hint
$(B_{k+1}, t_{k+1}) = (B_k, t_k)$일 때 순환 $c$의 화살표마다의 부등식을 모두 더하면 $t_k$의 값이 지워진다.
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (ii)를 "걸음 (ii)"로, [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 번호는 "SW"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다. $v \in B_{k+1}$이면 견주는 수가 하나 이상이고 유한 개이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $t_{k+1}(v)$가 정해진다. 정의에 의해 $B_k \subseteq B_{k+1}$이고 $v \in B_k$이면 $t_{k+1}(v) \le t_k(v)$이다.

**(1)** $k$에 대한 [[mathematical-induction|귀납법]]을 쓴다. 길이 $0$인 걸음은 $s$ 하나이고 무게는 $0$이므로 $k = 0$에서 참이다. $k$에서 참이라 하자. $s$에서 $v$로 가는 길이 $k + 1$ 이하인 걸음 $\gamma$는 길이가 $k$ 이하이거나 꼭 $k + 1$이다. 앞의 경우에는 귀납 가정에 의해 $v \in B_k$이고 $w(\gamma) \ge t_k(v) \ge t_{k+1}(v)$이다. 뒤의 경우에는 $u = \gamma(k)$라 하면 앞부분의 길이가 $k$이므로 $u \in B_k$이고 그 무게는 $t_k(u)$ 이상이다. 따라서 $v \in B_{k+1}$이고 $w(\gamma) \ge t_k(u) + w(u, v) \ge t_{k+1}(v)$이다.

거꾸로 $v \in B_{k+1}$이라 하자. $t_{k+1}(v) = t_k(v)$($v \in B_k$)이면 귀납 가정이 준 걸음의 무게가 $t_{k+1}(v)$이다. 아니면 $t_{k+1}(v) = t_k(u) + w(u, v)$인 $u \in B_k$가 있고, $u$로 가는 길이 $k$ 이하, 무게 $t_k(u)$인 걸음에 $(u, v)$를 이으면 된다. 따라서 $t_{k+1}(v)$는 그런 걸음의 무게의 최솟값이다.

**(2)** 걸음 (ii)에 의해 $v \in R$이면 길이 $n - 1 \le k$ 이하인 걸음이 있으므로 (1)에 의해 $B_k = R$이다. SW (2)의 (i)에 의해 길이가 $n - 1$ 이하인 최단 걸음이 있으므로 길이가 $k$ 이하인 걸음의 무게의 최솟값은 $\delta(s, v)$이다.

**(3)** 먼저 마지막 문장을 보인다. $(B_{k+1}, t_{k+1}) = (B_k, t_k)$라 하자. $u \in B_k$이고 $(u, v) \in E$이면 $v \in B_{k+1} = B_k$이고
$$
t_k(v) = t_{k+1}(v) \le t_k(u) + w(u, v)
$$
이다. 이 부등식을 (가)라 부르자. $s \in B_k$이고 $B_k$의 꼭짓점에서 나가는 화살표의 끝은 $B_k$에 있으므로 $R \subseteq B_k$이고, (1)에 의해 $B_k = R$이다. 길이 $l$인 순환 $c$가 $s$에서 도달할 수 있는 것이면 $c(0), \dots, c(l)$은 모두 $R$에 속한다. (가)를 $c$의 화살표마다 쓰고 더하면
$$
\begin{aligned}
&\sum_{i=1}^{l} t_k(c(i)) \\
&\quad \le \sum_{i=1}^{l} t_k(c(i-1)) + w(c)
\end{aligned}
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)). $c(0) = c(l)$이므로 두 합은 같은 수이고 $w(c) \ge 0$이다. 따라서 $s$에서 도달할 수 있는 음수 순환이 없다. 또 $(B_{k+1}, t_{k+1})$이 $(B_k, t_k)$만으로 정해지므로 모든 $j \ge k$에서 $(B_j, t_j) = (B_k, t_k)$이고, $j \ge n - 1$로 잡으면 (2)에 의해 $t_k(v) = t_j(v) = \delta(s, v)$이다.

(i)이면 (iii)이다. 방금 보인 것에 의해, 어떤 $k$에서 같으면 도달할 수 있는 음수 순환이 없기 때문이다.

(iii)이면 (ii)이다. (1)과 걸음 (ii)에 의해 $B_{n-1} = B_n = R$이다. (iii)을 $k = n - 1$에 쓰면 $t_n \ne t_{n-1}$이고, 늘 $t_n(v) \le t_{n-1}(v)$이므로 부등호가 엄격한 $v$가 있다.

(ii)이면 (i)이다. 도달할 수 있는 음수 순환이 없다면 (2)에 의해 $t_n = t_{n-1} = \delta(s, \cdot)$이기 때문이다.

**(4)** $k$에 대한 귀납법을 쓴다. $k = 0$이면 분명하다. $k \ge 1$이고 첫째 경우이면 귀납 가정 그대로이다. 둘째 경우에는 $t_k(v)$의 정의에 의해 그런 $u$가 있고, 이은 걸음의 길이는 $(k - 1) + 1 = k$ 이하, 무게는 $t_{k-1}(u) + w(u, v) = t_k(v)$이다. 마지막 문장은 (2)이다.

**(5)** 한 걸음에서 읽는 칸은 $\sum_{u \in B_k} |\mathsf{A}(u)|$개이고, 유한집합 위의 합의 (5)의 (iii)과 [[adjacency-list|인접 목록]]의 (1)에 의해 $|E|$개 이하이다. 알고리즘은 꼭 $N$걸음에 끝나므로 알고리즘과 걸음 수의 (3)의 (i)에 의해 모두 $N|E|$개 이하이다. $t_{n-1}$까지는 $N = n - 1$, $t_n$까지는 $N = n$이다.
:::

## 예시와 반례

:::example[음의 무게가 있지만 음수 순환은 없는 경우]
$V = \{1, 2, 3, 4\}$, $s = 1$이고 무게가 $(1, 2) : 4$, $(1, 3) : 5$, $(3, 2) : -3$, $(2, 4) : 2$, $(4, 3) : 2$라 합시다. 줄마다 $t_k(v)$이고, $v \notin B_k$이면 비워 둡니다.

| $k$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $0$ | $0$ | | | |
| $1$ | $0$ | $4$ | $5$ | |
| $2$ | $0$ | $2$ | $5$ | $6$ |
| $3$ | $0$ | $2$ | $5$ | $4$ |
| $4$ | $0$ | $2$ | $5$ | $4$ |

$k = 2$인 줄을 만들어 봅시다. $2$로 들어오는 화살표는 $(1, 2)$와 $(3, 2)$이므로 $t_2(2)$는 $4$, $0 + 4$, $5 - 3$ 가운데 가장 작은 $2$입니다. $t_2(4) = t_1(2) + 2 = 4 + 2 = 6$입니다. 여기서 새로 나온 $t_2(2) = 2$가 아니라 앞줄의 $t_1(2) = 4$를 씁니다. 그래서 $6$은 길이가 $2$ 이하인 걸음 $1, 2, 4$의 무게이고, 더 가벼운 $1, 3, 2, 4$는 길이가 $3$이므로 다음 줄에서야 나타납니다.

$n = 4$이므로 $k = 3$인 줄이 답이고, $k = 4$인 줄이 그대로이므로 (3)에 의해 음수 순환이 없습니다. 순환 $3, 2, 4, 3$의 무게는 $-3 + 2 + 2 = 1$입니다.
:::

:::example[한 줄 더 만들어 음수 순환을 찾는 경우]
위에서 $(4, 3)$의 무게만 $0$으로 바꿔 봅시다.

| $k$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $0$ | $0$ | | | |
| $1$ | $0$ | $4$ | $5$ | |
| $2$ | $0$ | $2$ | $5$ | $6$ |
| $3$ | $0$ | $2$ | $5$ | $4$ |
| $4$ | $0$ | $2$ | $4$ | $4$ |
| $5$ | $0$ | $1$ | $4$ | $4$ |
| $6$ | $0$ | $1$ | $4$ | $3$ |

$t_4(3) = 4 < 5 = t_3(3)$이므로 $1$에서 도달할 수 있는 음수 순환이 있습니다. 실제로 $3, 2, 4, 3$의 무게가 $-3 + 2 + 0 = -1$입니다. 그 뒤에도 줄마다 어딘가가 바뀌고, 세 줄마다 $2$, $3$, $4$의 값이 모두 $1$씩 줄어듭니다. $k = 3$까지의 표는 앞의 것과 똑같습니다. $n - 1$번째 줄까지만 보고는 음수 순환이 있는지 알 수 없습니다.
:::

:::counterexample[도달할 수 없는 음수 순환은 찾지 못한다]
$V = \{1, 2, 3\}$, $s = 1$이고 무게가 $(1, 2) : 1$, $(3, 3) : -1$, $(3, 2) : -5$라 합시다. 고리 $(3, 3)$은 음수 순환이지만 $1$에서 $3$에 도달할 수 없습니다. $B_1 = B_2 = \{1, 2\}$이고 $t_1 = t_2$이므로 판정은 "없다"입니다. (3)은 $s$에서 도달할 수 있는 것만 말하므로 이것이 맞는 답이고, $\delta(1, 2) = 1$도 맞습니다. 유향그래프 전체에 음수 순환이 있는지 알고 싶으면, 새 꼭짓점 $s'$을 더하고 거기서 모든 꼭짓점으로 무게 $0$인 화살표를 그은 뒤 $s'$에서 시작하면 됩니다. $s'$으로 들어오는 화살표가 없으므로 새 순환은 생기지 않습니다.
:::

## 역사와 맥락

출처(Erickson, p.289)에 따르면 이 알고리즘은 심벨이 1954년에 처음 윤곽을 적었고 무어가 1957년에 더 자세히 적었으며, 우드버리와 단치히, 벨만, 민티가 독립적으로 다시 찾았습니다. 벨만이 1958년에 포드의 1956년 완화의 꼴을 분명히 밝혀 썼기 때문에 거의 어디서나 벨만–포드라고 부른다고 합니다.

## 확인 질문

:::check[$n \ge 2$일 때 $n - 1$번보다 적게 해서는 안 되는 유향그래프가 있나요?]
있습니다. 화살표가 $(1, 2), (2, 3), \dots, (n-1, n)$뿐이고 $s = 1$이면 $n$으로 가는 걸음의 길이가 $n - 1$이므로 (1)에 의해 $n \notin B_{n-2}$입니다.
:::

:::check[$t_n(v) = t_{n-1}(v)$인 $v$에서는 음수 순환이 있더라도 $t_{n-1}(v) = \delta(s, v)$인가요?]
아닙니다. 둘째 예시에서 $t_4(2) = t_3(2) = 2$이지만 $2$는 음수 순환 위에 있어 $\delta(1, 2)$가 정해지지 않습니다. (3)은 모든 꼭짓점의 값을 함께 볼 때의 판정입니다.
:::

:::check[꼭짓점이 하나이고 고리 $(1, 1)$의 무게가 $-2$이면 판정은 어떻게 되나요?]
$n = 1$이므로 $t_0$과 $t_1$을 견줍니다. $t_0(1) = 0$이고 $t_1(1) = \min\{0, 0 - 2\} = -2$이므로 바뀌었고, 음수 순환이 있습니다. 고리의 무게가 $0$ 이상이면 $t_1(1) = 0$으로 그대로입니다.
:::
