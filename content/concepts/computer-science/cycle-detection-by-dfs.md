---
title: 순환의 판정
title_en: Detecting Cycles by Depth-First Search
aliases: [유향그래프의 순환, 비순환 유향그래프, 방향 있는 순환, 순환 찾기, directed cycle, directed acyclic graph, DAG, acyclic digraph, cycle detection]
kind: theorem
field: computer-science
msc: ["68W40", "05C20", "05C38"]
level: undergrad
summary: 유향그래프에서 단사가 아닌 걸음은 순환을 품는다. 깊이 우선 탐색을 한 번 하고 화살표마다 두 끝의 나온 때를 견주면 순환이 있는지 알 수 있다. 시작점이 끝점보다 늦게 나오지 않은 화살표가 있을 때가 정확히 순환이 있을 때이다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, cycle-in-a-graph, depth-first-search, nesting-of-dfs-intervals, well-ordering-principle, number-of-elements-is-unique]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6.2절 Detecting Cycles, p.231"
    checked: original
    note: "출처는 순환이 없는 유향그래프를 dag 라 부르고, post(u) < post(v) 인 화살표 (u, v) 가 있으면 v 에서 u 로 가는 경로가 있어 순환이 있다는 것과, 그래서 화살표를 하나씩 보면 O(V + E) 시간에 판정된다는 것을 적는다. 이 항목은 고리를 허용하므로 등호를 넣어 post(u) ≤ post(v) 로 적고, 순환을 닫힌 걸음에서 얻는 (1)을 따로 증명한다. 같은 쪽의 Figure 6.7 은 번호를 견주는 대신, 들어갔지만 나오지 않은 꼭짓점으로 가는 화살표를 만나면 바로 순환이 있다고 답하는 알고리즘이다. 직관의 설명이 이것과 같다."
  - ref: morin-open-data-structures
    loc: "Depth-First Search, latex/graphs.tex:453–474"
    checked: original
    note: "순환에서 가장 먼저 회색이 된 꼭짓점으로 들어오는 순환의 화살표를 보면 그 꼭짓점이 아직 회색이라는 것으로 순환을 찾는다. (2)의 (i)에서 (ii)를 얻는 다른 길이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "Maximal Path Theorem, src/S93.xml:25–28"
    checked: original
    note: "길이가 n 보다 큰 경로에는 비둘기집 원리에 의해 되풀이되는 꼭짓점이 있고, 그 사이가 회로(circuit)라고 적는다. 길이가 n 이상인 걸음에서 순환을 얻는 (1)의 (i)과 같은 생각이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이고 $n = |V|$이다. 걸음, 고리, 도달할 수 있다는 것은 그 항목의 것이다.

**닫힌 걸음과 순환.** $w(0) = w(k)$인 길이 $k$인 걸음을 **닫힌 걸음**이라 한다. 길이 $k \ge 1$인 닫힌 걸음 $c$로서 $c(0), c(1), \dots, c(k-1)$이 서로 다른 것을 **순환**(cycle)이라 한다. 고리는 길이 $1$인 순환이다. 순환이 없는 유향그래프를 **비순환 유향그래프**(directed acyclic graph)라 한다.

다음이 성립한다.

1. (걸음과 순환)
   - (i) 길이 $k$인 걸음 $w$가 단사가 아니면, $w(a), w(a+1), \dots, w(b)$가 순환이 되는 $0 \le a < b \le k$가 있다. 특히 길이가 $1$ 이상인 닫힌 걸음이 있으면 순환이 있고, 길이가 $n$ 이상인 걸음이 있으면 순환이 있다.
   - (ii) $D$가 비순환 유향그래프이면 $D$의 모든 걸음은 단사이고 길이가 $n - 1$ 이하이다. 또 $u$에서 $v$에, $v$에서 $u$에 모두 도달할 수 있으면 $u = v$이다.
   - (iii) 순환 $c$의 길이는 $n$ 이하이다.
2. (나온 때로 판정하기) $V = \{1, \dots, n\}$이고 아무 고르는 차례로 [[depth-first-search|깊이 우선 탐색]]을 끝까지 했다고 하자. 다음 셋은 서로 같은 조건이다.
   - (i) $D$에 순환이 있다.
   - (ii) [[nesting-of-dfs-intervals|뒤로 가는 화살표]]가 있다.
   - (iii) $\mathrm{post}(u) \le \mathrm{post}(v)$인 $(u, v) \in E$가 있다.

   따라서 $D$가 비순환 유향그래프인 것은 정확히 모든 $(u, v) \in E$에서 $\mathrm{post}(v) < \mathrm{post}(u)$일 때이다.
3. (순환 찾기) $(u, v)$가 뒤로 가는 화살표이면, 깊이 우선 숲에서 $v$에서 $u$로 내려가는 걸음 뒤에 화살표 $(u, v)$를 이은 것은 $D$의 순환이다.
4. (비용) 탐색을 한 뒤 목록의 칸을 다시 한 번씩 읽으며 나온 때를 견주면 $D$에 순환이 있는지 알 수 있다. 읽은 칸은 모두 $2|E|$개이고 나온 때를 견준 횟수는 $|E|$이다.
:::

:::english
Let $D = (V, E)$ be a directed graph and $n = |V|$. Walks, loops and reachability are those of "codes of graphs and the reachability problem".

**Closed walks and cycles.** A walk of length $k$ with $w(0) = w(k)$ is called a **closed walk**. A closed walk $c$ of length $k \ge 1$ such that $c(0), c(1), \dots, c(k-1)$ are distinct is called a **cycle**. A loop is a cycle of length $1$. A directed graph without cycles is called a **directed acyclic graph**.

The following hold.

1. (Walks and cycles)
   - (i) If a walk $w$ of length $k$ is not injective, there are $0 \le a < b \le k$ such that $w(a), w(a+1), \dots, w(b)$ is a cycle. In particular, if there is a closed walk of length at least $1$, there is a cycle, and if there is a walk of length at least $n$, there is a cycle.
   - (ii) If $D$ is a directed acyclic graph, every walk in $D$ is injective and has length at most $n - 1$. Moreover, if $v$ is reachable from $u$ and $u$ is reachable from $v$, then $u = v$.
   - (iii) The length of a cycle $c$ is at most $n$.
2. (Testing by exit times) Let $V = \{1, \dots, n\}$ and suppose that a depth-first search with any order of choice has been carried out to the end. The following three conditions are equivalent.
   - (i) $D$ has a cycle.
   - (ii) There is a back arc.
   - (iii) There is $(u, v) \in E$ with $\mathrm{post}(u) \le \mathrm{post}(v)$.

   Hence $D$ is a directed acyclic graph if and only if $\mathrm{post}(v) < \mathrm{post}(u)$ for every $(u, v) \in E$.
3. (Finding a cycle) If $(u, v)$ is a back arc, the walk going down from $v$ to $u$ in the depth-first forest followed by the arc $(u, v)$ is a cycle in $D$.
4. (Cost) After the search, one can find out whether $D$ has a cycle by reading each cell of the lists once more and comparing exit times. In total $2|E|$ cells are read and exit times are compared $|E|$ times.
:::

## 직관

과목 $1$을 들으려면 과목 $2$를 먼저 들어야 하고, 과목 $2$를 들으려면 과목 $3$을, 과목 $3$을 들으려면 과목 $1$을 먼저 들어야 한다면 아무 과목도 시작할 수 없습니다. 이런 막다른 고리가 순환입니다. 과목이 수백 개이면 눈으로 찾기 어렵습니다.

깊이 우선 탐색은 실타래를 들고 동굴을 도는 것이었습니다. 실이 지나는 방, 곧 들어갔지만 아직 나오지 않은 방으로 가는 문을 발견하면 실을 따라온 길과 그 문이 한 바퀴를 이룹니다. 이것이 뒤로 가는 화살표입니다. 정리의 내용은 이 반대도 참이라는 것입니다. 순환이 있으면 탐색을 어떤 차례로 하든 이런 문이 하나는 나옵니다.

판정은 나온 때만 견주면 됩니다. 순환이 없으면 모든 화살표는 늦게 나온 곳에서 일찍 나온 곳으로 갑니다. 화살표를 따라 나온 때가 계속 줄기만 하면 처음 자리로 돌아올 수 없습니다.

## 증명

:::idea
걸음에서 처음으로 되풀이되는 자리를 잡으면 그 사이가 순환이다. 모든 화살표에서 나온 때가 줄면 순환을 한 바퀴 돌았을 때 나온 때가 자기보다 작아져 모순이다.
:::

:::hint
$w(0), \dots, w(b)$ 안에 같은 것이 있게 되는 가장 작은 $b$를 잡아라.
:::

:::hint
$\mathrm{post}(u) \le \mathrm{post}(v)$인 화살표 $(u, v)$에서는 $u$의 구간이 $v$의 구간 안에 있다.
:::

:::proof
정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**(1)** (i) $w$가 단사가 아니므로 $w(a) = w(b)$인 $a < b$가 있는 $b$가 있다. 정렬 원리의 3에 의해 그런 $b$ 가운데 가장 작은 것을 잡고, 그 $b$에서 $w(a) = w(b)$인 $a < b$를 잡자. $b$가 가장 작으므로 $w(0), \dots, w(b - 1)$은 서로 다르다. 따라서 $w(a), \dots, w(b)$는 길이 $b - a \ge 1$인 닫힌 걸음이고 끝을 뺀 꼭짓점이 서로 다르므로 순환이다. 길이가 $k \ge 1$인 닫힌 걸음은 $w(0) = w(k)$이므로 단사가 아니다. 길이가 $k \ge n$이면 $\{0, \dots, k\}$의 원소는 $k + 1 > n$개이므로 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $w$는 단사가 아니다.

(ii) 첫 문장은 (i)의 대우이다. $u$에서 $v$로 가는 걸음과 $v$에서 $u$로 가는 걸음을 이으면 닫힌 걸음이다. 비순환이면 그 길이는 (i)에 의해 $0$이므로 $u = v$이다.

(iii) $c(0), \dots, c(k - 1)$은 $V$의 서로 다른 원소 $k$개이므로 원소의 개수의 3에 의해 $k \le n$이다.

**(3)** $(u, v)$가 뒤로 가는 화살표라 하자. $I(u) \subseteq I(v)$이므로 [[nesting-of-dfs-intervals|깊이 우선 탐색의 괄호 구조]]의 (1)의 (ii)에 의해 $u$는 $v$의 자손이다. 숲에서 $v$에서 $u$로 내려가는 걸음 $v = x_0, x_1, \dots, x_l = u$에서는 $x_{i-1} = p(x_i)$이므로 [[depth-first-search|깊이 우선 탐색]]의 (4)에 의해 $\mathrm{pre}(x_{i-1}) < \mathrm{pre}(x_i)$이고, 따라서 $x_0, \dots, x_l$은 서로 다르다. 여기에 $(u, v)$를 이으면 길이 $l + 1 \ge 1$인 닫힌 걸음이고 처음 $l + 1$개의 꼭짓점이 서로 다르므로 순환이다.

**(2)** (ii)이면 (3)에 의해 (i)이다.

(i)이면 (iii)임을 보이자. $c$가 길이 $k$인 순환이라 하고 (iii)이 성립하지 않는다고 하자. 그러면 모든 $(u, v) \in E$에서 $\mathrm{post}(v) < \mathrm{post}(u)$이므로
$$
\begin{aligned}
\mathrm{post}(c(0)) &> \mathrm{post}(c(1)) > \cdots \\
&> \mathrm{post}(c(k))
\end{aligned}
$$
이다. $k \ge 1$이므로 $\mathrm{post}(c(0)) > \mathrm{post}(c(k))$인데 $c(0) = c(k)$이므로 모순이다.

(iii)이면 괄호 구조의 (2)에 의해 $I(u) \subseteq I(v)$이므로 $(u, v)$는 뒤로 가는 화살표이고 (ii)이다. 마지막 문장은 (i)과 (iii)이 같은 조건이라는 것의 대우이다.

**(4)** 깊이 우선 탐색의 (1)에 의해 탐색이 읽는 칸은 $|E|$개이다. 그 뒤 모든 $u$에서 $\mathsf{A}(u)$의 칸을 읽고, 읽은 $v$마다 $\mathrm{post}(u)$와 $\mathrm{post}(v)$를 한 번 견준다. [[adjacency-list|인접 목록]]의 (1)에 의해 칸은 $|E|$개이다. (2)에 의해 $\mathrm{post}(u) \le \mathrm{post}(v)$인 것이 하나라도 있으면 순환이 있고, 없으면 없다. 세는 것의 뜻은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 비용이다.
:::

## 예시와 반례

:::example[뒤로 가는 화살표에서 순환 읽어 내기]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,3)$, $(4,6)$, $(5,6)$, $(7,5)$인 $D_0$을 번호가 작은 것부터 고르며 탐색하면 나온 때는 다음과 같습니다.

| $v$ | $\mathrm{post}$ |
|---|---|
| $1$ | $12$ |
| $2$ | $11$ |
| $3$ | $9$ |
| $4$ | $10$ |
| $5$ | $8$ |
| $6$ | $7$ |
| $7$ | $14$ |

화살표를 하나씩 견줍니다. $(1, 2)$는 $12 > 11$, $(1, 3)$은 $12 > 9$, $(2, 4)$는 $11 > 10$입니다. $(3, 2)$에서 $9 < 11$이므로 순환이 있습니다. 부모가 $p(3) = 4$, $p(4) = 2$이므로 $2$에서 $3$으로 내려가는 걸음은 $2, 4, 3$이고, 화살표 $(3, 2)$를 이으면 순환 $2, 4, 3, 2$가 됩니다.
:::

:::example[화살표 하나를 빼서 순환 없애기]
$D_0$에서 $(4, 3)$을 뺀 유향그래프를 $D_1$이라 합시다. 같은 차례로 탐색하면 기록은 $(_1 (_2 (_4 (_6\, )_6\, )_4\, )_2 (_3 (_5\, )_5\, )_3\, )_1 (_7\, )_7$이고 나온 때는 다음과 같습니다.

| $v$ | $\mathrm{post}$ |
|---|---|
| $1$ | $12$ |
| $2$ | $7$ |
| $3$ | $11$ |
| $4$ | $6$ |
| $5$ | $10$ |
| $6$ | $5$ |
| $7$ | $14$ |

여덟 화살표 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,6)$, $(5,6)$, $(7,5)$에서 나온 때는 차례로 $12 > 7$, $12 > 11$, $7 > 6$, $11 > 7$, $11 > 10$, $6 > 5$, $10 > 5$, $14 > 10$입니다. 모두 줄므로 $D_1$은 비순환 유향그래프입니다.
:::

:::counterexample[들어간 때만 견주어서는 판정하지 못한다]
순환이 없어도 $\mathrm{pre}(v) < \mathrm{pre}(u)$인 화살표 $(u, v)$가 있을 수 있습니다. 화살표가 $(2, 1)$ 하나이고 $1$부터 고르면 $\mathrm{pre}(1) = 1$, $\mathrm{pre}(2) = 3$입니다. 화살표는 늦게 들어간 $2$에서 일찍 들어간 $1$로 가지만 순환은 없습니다. 나온 때는 $\mathrm{post}(1) = 2 < 4 = \mathrm{post}(2)$이므로 (2)의 판정은 맞습니다.
:::

:::counterexample[그래프의 사이클과 D_G 의 순환]
그래프의 [[cycle-in-a-graph|사이클]]은 길이가 $3$ 이상입니다. 그래프 $G$에 변 $\{u, v\}$가 하나라도 있으면 $D_G$에는 $u, v, u$라는 길이 $2$인 순환이 있습니다. 그래서 $D_G$에 이 판정을 그대로 쓰면 변이 있는 나무에도 순환이 있다는 답이 나옵니다. $G$에 사이클이 있는지를 묻는 것과는 다른 물음입니다.
:::

## 확인 질문

:::check[꼭짓점이 $n$개인 비순환 유향그래프에 길이가 $n - 1$인 걸음이 있으면 그 걸음은 어떤 걸음인가요?]
(1)의 (ii)에 의해 단사이고 꼭짓점이 $n$개이므로 모든 꼭짓점을 한 번씩 지납니다.
:::

:::check[순환에 든 화살표를 모두 빼지 않고 하나만 빼면 비순환 유향그래프가 되나요?]
순환이 여럿이면 그렇지 않을 수 있습니다. 화살표가 $(1, 2)$, $(2, 1)$, $(2, 3)$, $(3, 2)$인 유향그래프에서 $(1, 2)$를 빼도 순환 $2, 3, 2$가 남습니다.
:::
