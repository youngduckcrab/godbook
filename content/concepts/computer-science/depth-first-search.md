---
title: 깊이 우선 탐색
title_en: Depth-First Search
aliases: [DFS, 깊이 우선 숲, 탐색의 뿌리, 들어간 때와 나온 때, 전위 번호, 후위 번호, depth-first search, depth-first forest, preorder number, postorder number, starting time, finishing time]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "68R10"]
level: undergrad
summary: 꼭짓점에 들어가면 목록에서 아직 들어가지 않은 꼭짓점을 만날 때마다 그리로 먼저 들어가고, 목록을 다 읽으면 나온다. 들어가고 나온 일을 기록하면 길이 2n 인 열이 되고, 꼭짓점마다 들어간 때와 나온 때가 정해진다. 걸음 수는 화살표의 개수, 꼭짓점의 개수, 뿌리의 개수의 합이다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, breadth-first-search, number-of-elements-is-unique, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6장 머리와 6.1절 Preorder and Postorder, p.225–230 (Figure 6.1 p.226, Figure 6.2 p.227, Figure 6.3 p.228)"
    checked: original
    note: "출처는 재귀로 부르는 절차 DFS(v) 로 적고, 시계를 두어 들어갈 때 v.pre, 나올 때 v.post 를 적는다. 이 항목은 재귀를 풀어 쌓아 둔 열을 상태에 넣고, 시계 대신 들어가고 나온 일의 기록을 둔다. pre 와 post 의 값은 출처의 시계와 같다. v 가 쌓여 있는 때가 v.pre ≤ clock < v.post 일 때라는 것과 쌓여 있는 꼭짓점들이 유향그래프의 경로를 이룬다는 것은 출처 p.228 에 있다. 꼭짓점을 고르는 차례 ω 를 밖에서 주는 것은 출처의 6.6절에서 두 번째 탐색이 하는 일이다. 들어간 차례가 변을 보는 차례와 꼭짓점을 고르는 차례에 따라 달라진다는 것도 p.228 에 있고, 예시 '고르는 차례를 바꾸면 숲이 바뀐다'가 그 예이다. 걸음 수를 정확히 세는 (1)은 이 항목의 상태에 맞춰 적었다."
  - ref: morin-open-data-structures
    loc: "Depth-First Search, latex/graphs.tex:385–444; Discussion and Exercises, latex/graphs.tex:590–597"
    checked: original
    note: "꼭짓점을 흰색(아직 못 봄), 회색(들어가 있음), 검은색(나옴)으로 칠하는 꼴과, 쌓아 둔 열을 쓰는 꼴(dfs2)을 둘 다 적는다. dfs2 는 꼭짓점 하나를 꺼내고 이웃을 한꺼번에 넣으므로 이 항목의 상태와 다르다. 두 꼴이 꼭짓점을 다른 차례로 방문하는 예를 찾으라는 연습문제가 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이다. [[adjacency-list|인접 목록]] $\mathsf{A}(u)$와 그 칸, 유한한 열과 빈 열 $\varepsilon$은 그 항목의 것이고, 상태, 걸음, 끝난 상태, 비용은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. 전단사 $\omega : \{1, \dots, n\} \to V$를 하나 정해 두고 **고르는 차례**라 한다. 따로 말하지 않으면 $\omega(i) = i$이다. $i < j$일 때 $\omega(i)$가 $\omega(j)$보다 $\omega$의 차례로 앞에 있다고 한다.

**깊이 우선 탐색.** 꼭짓점 $v$마다 두 기호 $(_v$와 $)_v$를 둔다. 이 $2n$개의 기호는 서로 다르다. 상태는 다음 넷으로 이루어진다.

- **기록** $z$: 이 기호들로 된 열. $(_v$가 $z$에 나오면 $v$는 **들어간** 꼭짓점이다.
- **쌓아 둔 열** $y = (y_1, \dots, y_m)$ ($m \ge 0$): 들어간 꼭짓점으로 된 열
- 꼭짓점 $v$마다 $\mathsf{A}(v)$에서 지금까지 읽은 칸의 개수 $q(v)$
- 들어간 꼭짓점 가운데 몇 개의 $v$에 적어 둔 **부모** $p(v)$

처음 상태는 $z = \varepsilon$, $y = \varepsilon$이고 모든 $v$에서 $q(v) = 0$이며 부모는 아무 데도 적지 않은 것이다. 한 걸음은 다음 셋 가운데 맞는 하나이다.

- (ㄱ) $y = \varepsilon$이고 들어가지 않은 꼭짓점이 있으면, 그 가운데 $\omega$의 차례로 첫째인 $r$을 고른다. $z$의 끝에 $(_r$을, $y$의 끝에 $r$을 붙인다. $r$을 **뿌리**라 한다.
- (ㄴ) $y \ne \varepsilon$이고 맨 끝 항 $u = y_m$에서 $q(u) < |\mathsf{A}(u)|$이면, $\mathsf{A}(u)$의 $q(u) + 1$번째 칸을 읽고 $q(u)$를 $1$ 늘린다. 읽은 꼭짓점 $v$가 들어가지 않은 꼭짓점이면 $p(v) = u$로 적고, $z$의 끝에 $(_v$를, $y$의 끝에 $v$를 붙인다.
- (ㄷ) $y \ne \varepsilon$이고 맨 끝 항 $u = y_m$에서 $q(u) = |\mathsf{A}(u)|$이면, $z$의 끝에 $)_u$를 붙이고 $y$의 끝 항 $u$를 뺀다.

$y = \varepsilon$이고 모든 꼭짓점이 들어간 꼭짓점이면 끝난 상태이다. 비용은 읽은 칸의 개수이다.

다음이 성립한다.

1. (걸음 수) 탐색은 끝난다. 모든 목록의 모든 칸을 꼭 한 번씩 읽으므로 비용은 $|E|$이다. 뿌리의 개수를 $\rho$라 하면 걸음 수는 $|E| + n + \rho$이고, $1 \le \rho \le n$이므로 $|E| + 2n$ 이하이다.
2. (기록) 끝난 상태의 기록 $z$는 길이가 $2n$이고 $2n$개의 기호가 한 번씩 나온다. $(_v$의 자리를 $\mathrm{pre}(v)$, $)_v$의 자리를 $\mathrm{post}(v)$로 쓰고 $v$에 **들어간 때**, $v$에서 **나온 때**라 한다. 모든 $v$에서 $\mathrm{pre}(v) < \mathrm{post}(v)$이고, 이 $2n$개의 수는 $1, \dots, 2n$을 한 번씩 늘어놓은 것이다.
3. (쌓아 둔 열) 기록의 길이가 $t$인 어느 상태에서든 다음이 성립한다.
   - (i) $y$에 있는 꼭짓점은 정확히 $\mathrm{pre}(v) \le t < \mathrm{post}(v)$인 $v$들이고, $y_1, \dots, y_m$의 $\mathrm{pre}$는 차례로 커진다.
   - (ii) $m \ge 1$이면 $y_1$은 뿌리이고 $p(y_{j+1}) = y_j$ ($1 \le j < m$)이다.
   - (iii) $t = \mathrm{post}(u) - 1$이고 다음에 $)_u$를 붙이는 상태에서 $y$의 맨 끝 항은 $u$이다.
4. (깊이 우선 숲) 끝난 상태에서 부모가 적히지 않은 꼭짓점이 정확히 뿌리이다. 뿌리가 아닌 $v$에서 $(p(v), v) \in E$이고 $\mathrm{pre}(p(v)) < \mathrm{pre}(v) < \mathrm{post}(p(v))$이다. $v$에서 $p$를 $0$번 이상 따라가 $u$에 이르면 $u$를 $v$의 **조상**, $v$를 $u$의 **자손**이라 한다. $u$가 $v$의 조상인 것은 정확히 $\mathrm{pre}(u) \le \mathrm{pre}(v) < \mathrm{post}(u)$일 때이다. 꼭짓점마다 조상인 뿌리가 꼭 하나 있다. 유향그래프 $(V, \{(p(v), v) : v\text{는 뿌리가 아니다}\})$를 **깊이 우선 숲**(depth-first forest)이라 한다.
5. (화살표) $(u, v) \in E$이면 $\mathrm{pre}(v) < \mathrm{post}(u)$이다.
6. (뿌리) $r$이 뿌리이면 모든 $v \in V$에서 $\mathrm{post}(v) < \mathrm{pre}(r)$이거나 $\mathrm{pre}(v) \ge \mathrm{pre}(r)$이다. $v$가 $\omega$의 차례로 $r$보다 앞에 있으면 $\mathrm{post}(v) < \mathrm{pre}(r)$이다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, and let $D = (V, E)$ be a directed graph. Adjacency lists $\mathsf{A}(u)$ and their cells, finite sequences and the empty sequence $\varepsilon$ are as in "adjacency lists", and states, steps, final states and costs are those of "algorithms and step counts". Fix a bijection $\omega : \{1, \dots, n\} \to V$, called the **order of choice**. Unless stated otherwise, $\omega(i) = i$. If $i < j$, we say that $\omega(i)$ comes before $\omega(j)$ in the order $\omega$.

**Depth-first search.** For each vertex $v$ take two symbols $(_v$ and $)_v$. These $2n$ symbols are distinct. A state consists of the following four items.

- the **record** $z$: a sequence of these symbols. If $(_v$ occurs in $z$, then $v$ is an **entered** vertex.
- the **stack** $y = (y_1, \dots, y_m)$ ($m \ge 0$): a sequence of entered vertices
- for each vertex $v$, the number $q(v)$ of cells of $\mathsf{A}(v)$ read so far
- a **parent** $p(v)$ recorded for some of the entered vertices $v$

The initial state has $z = \varepsilon$, $y = \varepsilon$, $q(v) = 0$ for every $v$, and no parent recorded. One step is the applicable one of the following three.

- (ㄱ) If $y = \varepsilon$ and there is a vertex not yet entered, choose the first such vertex $r$ in the order $\omega$. Append $(_r$ to $z$ and $r$ to $y$. We call $r$ a **root**.
- (ㄴ) If $y \ne \varepsilon$ and the last term $u = y_m$ satisfies $q(u) < |\mathsf{A}(u)|$, read the $(q(u) + 1)$-st cell of $\mathsf{A}(u)$ and increase $q(u)$ by $1$. If the vertex $v$ read has not been entered, record $p(v) = u$ and append $(_v$ to $z$ and $v$ to $y$.
- (ㄷ) If $y \ne \varepsilon$ and the last term $u = y_m$ satisfies $q(u) = |\mathsf{A}(u)|$, append $)_u$ to $z$ and remove the last term $u$ from $y$.

The state is final if $y = \varepsilon$ and every vertex has been entered. The cost is the number of cells read.

The following hold.

1. (Number of steps) The search ends. Every cell of every list is read exactly once, so the cost is $|E|$. If $\rho$ is the number of roots, the number of steps is $|E| + n + \rho$; since $1 \le \rho \le n$, it is at most $|E| + 2n$.
2. (Record) The record $z$ of the final state has length $2n$ and each of the $2n$ symbols occurs in it once. The position of $(_v$ is written $\mathrm{pre}(v)$ and that of $)_v$ is written $\mathrm{post}(v)$; they are called the **entry time** and the **exit time** of $v$. We have $\mathrm{pre}(v) < \mathrm{post}(v)$ for every $v$, and these $2n$ numbers are $1, \dots, 2n$, each occurring once.
3. (Stack) In any state whose record has length $t$, the following hold.
   - (i) The vertices in $y$ are exactly the $v$ with $\mathrm{pre}(v) \le t < \mathrm{post}(v)$, and the values of $\mathrm{pre}$ at $y_1, \dots, y_m$ increase in this order.
   - (ii) If $m \ge 1$, then $y_1$ is a root and $p(y_{j+1}) = y_j$ ($1 \le j < m$).
   - (iii) In the state with $t = \mathrm{post}(u) - 1$ in which $)_u$ is appended next, the last term of $y$ is $u$.
4. (Depth-first forest) In the final state the vertices without a recorded parent are exactly the roots. If $v$ is not a root, then $(p(v), v) \in E$ and $\mathrm{pre}(p(v)) < \mathrm{pre}(v) < \mathrm{post}(p(v))$. If following $p$ zero or more times from $v$ leads to $u$, then $u$ is called an **ancestor** of $v$ and $v$ a **descendant** of $u$. The vertex $u$ is an ancestor of $v$ if and only if $\mathrm{pre}(u) \le \mathrm{pre}(v) < \mathrm{post}(u)$. Every vertex has exactly one root among its ancestors. The directed graph $(V, \{(p(v), v) : v \text{ is not a root}\})$ is called the **depth-first forest**.
5. (Arcs) If $(u, v) \in E$, then $\mathrm{pre}(v) < \mathrm{post}(u)$.
6. (Roots) If $r$ is a root, then for every $v \in V$ either $\mathrm{post}(v) < \mathrm{pre}(r)$ or $\mathrm{pre}(v) \ge \mathrm{pre}(r)$. If $v$ comes before $r$ in the order $\omega$, then $\mathrm{post}(v) < \mathrm{pre}(r)$.
:::

## 직관

방이 여럿인 동굴을 실타래를 들고 살핀다고 합시다. 방마다 다른 방으로 가는 문이 번호 순서로 있습니다. 문을 하나씩 살펴보다가 아직 가 보지 않은 방이 나오면 남은 문은 미뤄 두고 그 방으로 들어갑니다. 더 살필 문이 없으면 실을 따라 들어왔던 방으로 되돌아 나와, 미뤄 둔 문을 이어서 살핍니다. 실이 지나는 방들이 쌓아 둔 열이고, 지금 있는 방이 그 맨 끝입니다.

[[breadth-first-search|너비 우선 탐색]]은 먼저 만난 것을 먼저 다루고, 깊이 우선 탐색은 가장 나중에 들어간 것을 먼저 마칩니다. 맨 끝에만 붙이고 맨 끝에서만 빼는 열을 **스택**(stack)이라 부릅니다.

기록은 일지입니다. $v$에 들어갈 때 여는 괄호 $(_v$를, 나올 때 닫는 괄호 $)_v$를 적습니다. 화살표가 $1 \to 2$ 하나뿐이면 일지는 $(_1 (_2\, )_2\, )_1$입니다. 나중에 들어간 방에서 먼저 나오므로 괄호가 짝을 맞춰 겹칩니다. 이 단원의 나머지 정리는 모두 이 일지에서 읽어 냅니다. 여러 그래프 문제의 답이 두 수 $\mathrm{pre}(v)$와 $\mathrm{post}(v)$를 견주는 것으로 바뀝니다.

한 방에서 갈 수 있는 곳을 모두 돌고도 가 보지 못한 방이 남을 수 있습니다. 그러면 남은 방 하나를 골라 새로 시작합니다. 이 방이 뿌리입니다. 어느 방부터 고를지는 정하기 나름이어서 $\omega$로 따로 적었습니다.

## 증명

:::idea
걸음마다 읽지 않은 칸, 나오지 않은 꼭짓점, 들어가지 않은 꼭짓점 가운데 하나 이상이 줄므로 끝난다. 쌓아 둔 열은 여는 괄호만 적힌 꼭짓점을 들어간 차례로 늘어놓은 것이다. 기록은 끝에 덧붙기만 하므로 어느 때의 상태인지를 기록의 길이로 읽을 수 있다.
:::

:::hint
$v$가 쌓아 둔 열에 있는 것과 "$(_v$는 적혔고 $)_v$는 적히지 않았다"가 같은 말이라는 것을 걸음마다 확인하라.
:::

:::hint
(5)는 $u$에서 나올 때 $\mathsf{A}(u)$의 칸을 모두 읽었다는 것에서 나온다.
:::

:::proof
[[algorithm-and-step-count|알고리즘과 걸음 수]]의 번호는 "AS"를 붙여 인용한다. 정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다. $)_v$가 기록에 나오는 꼭짓점을 "나온 꼭짓점"이라 하자.

**불변식.** 상태 $(z, y, q, p)$에 대한 다음 조건들을 생각하자.

- (가) 기호는 $z$에 많아야 한 번씩 나오고, $)_v$가 나오면 $(_v$가 그 앞에 나온다.
- (나) $y$의 항은 서로 다르고, $v$가 $y$에 있는 것은 정확히 $v$가 들어갔고 나오지 않은 꼭짓점일 때이다. $y_1, \dots, y_m$은 $z$에 $(_{y_1}, \dots, (_{y_m}$이 나오는 차례로 놓여 있다.
- (다) $m \ge 1$이면 $y_1$은 뿌리이고 $1 \le j < m$이면 $p(y_{j+1}) = y_j$이다. 들어간 꼭짓점에 부모가 적혀 있지 않은 것은 정확히 그것이 뿌리일 때이다. $p(v)$가 적혀 있으면 $(p(v), v) \in E$이다.
- (라) $0 \le q(v) \le |\mathsf{A}(v)|$이고, $\mathsf{A}(v)$의 처음 $q(v)$개의 칸에 적힌 꼭짓점은 모두 들어간 꼭짓점이다. $v$가 나온 꼭짓점이면 $q(v) = |\mathsf{A}(v)|$이다.

처음 상태에서는 모두 성립한다. 조건들이 성립하는 상태에서 한 걸음을 가자. (ㄱ)에서는 들어가지 않은 $r$의 $(_r$을 처음 적고 $y = (r)$이 된다. $r$은 뿌리이고 부모가 적히지 않는다. (ㄴ)에서는 읽은 꼭짓점 $v$가 이미 들어갔으면 $q(u)$만 바뀌고 (라)가 지켜진다. 들어가지 않았으면 $(_v$를 처음 적고 $y$의 끝 $u$ 다음에 $v$를 붙이며 $p(v) = u$이다. $v$는 $\mathsf{A}(u)$의 칸이므로 $(u, v) \in E$이고, $v$는 들어간 꼭짓점이 되므로 (라)도 성립한다. (ㄷ)에서는 (나)에 의해 아직 나오지 않은 $u$의 $)_u$를 처음 적고 $u$를 $y$에서 뺀다. $(_u$는 앞에 있고 $q(u) = |\mathsf{A}(u)|$이다. 어느 경우에나 네 조건이 지켜진다. AS (2)에 의해 네 조건은 모든 상태에서 성립한다.

**(1)** 상태마다 "읽지 않은 칸의 개수, 나오지 않은 꼭짓점의 개수, 들어가지 않은 꼭짓점의 개수"의 합을 $\mu$라 하자. $\mu \ge 0$이다. (ㄱ)은 셋째를 $1$, (ㄴ)은 첫째를 $1$ 줄이고 셋째를 늘리지 않으며, (ㄷ)은 둘째를 $1$ 줄인다. 그러므로 걸음마다 $\mu$가 줄고 AS (1)에 의해 탐색은 멈춘다. 세 경우에 들지 않는 상태는 끝난 상태뿐이다.

끝난 상태에서는 $y = \varepsilon$이고 모든 꼭짓점이 들어갔으므로 (나)에 의해 모든 꼭짓점이 나온 꼭짓점이고, (라)에 의해 모든 $v$에서 $q(v) = |\mathsf{A}(v)|$이다. $q(v)$는 $0$에서 시작해 $\mathsf{A}(v)$의 다음 칸을 읽을 때만 $1$ 늘므로 모든 칸을 꼭 한 번 읽었다. [[adjacency-list|인접 목록]]의 (1)에 의해 그 개수는 $|E|$이고, 이것이 (ㄴ)의 횟수이다. (ㄱ)의 횟수는 $\rho$이고, (ㄷ)은 꼭짓점마다 한 번씩 $n$번이다. 처음 상태에서는 $n \ge 1$이므로 (ㄱ)이 일어나 $\rho \ge 1$이고, 뿌리는 서로 다른 꼭짓점이므로 $\rho \le n$이다.

**(2)** (가)와 모든 꼭짓점이 들어가고 나왔다는 것에 의해 $z$에는 $2n$개의 기호가 꼭 한 번씩 나온다. 따라서 길이는 $2n$이고, 자리 $1, \dots, 2n$과 기호가 하나씩 짝지어진다. $(_v$가 $)_v$보다 앞에 있으므로 $\mathrm{pre}(v) < \mathrm{post}(v)$이다.

**(3)** 기록은 끝에 덧붙기만 하므로 기록의 길이가 $t$인 상태의 기록은 마지막 기록의 처음 $t$개의 항이다. 그래서 $(_v$가 그 기록에 나오는 것은 정확히 $\mathrm{pre}(v) \le t$일 때이고, $)_v$가 나오는 것은 정확히 $\mathrm{post}(v) \le t$일 때이다. (i)은 (나)이고 (ii)는 (다)이다. (iii)은 (ㄷ)의 규칙이다.

**(4)** 첫 문장과 $(p(v), v) \in E$는 (다)이다. $v$에 들어간 직후의 상태를 보자. 기록의 길이는 $\mathrm{pre}(v)$이고 $y$의 맨 끝 항은 $v$이다. (3)의 (ii)에 의해 $v = y_m, y_{m-1}, \dots, y_1$은 $v$에서 $p$를 차례로 따라간 것이고 $y_1$은 뿌리이므로 거기서 그친다. 한 번 적은 부모는 바뀌지 않는다. 따라서 $v$의 조상은 정확히 이때 $y$에 있는 꼭짓점들이고, 그 가운데 뿌리는 $y_1$ 하나이다. ($j \ge 2$이면 $y_j$에는 부모가 적혀 있다.) (3)의 (i)을 $t = \mathrm{pre}(v)$에 쓰면 이들은 정확히 $\mathrm{pre}(u) \le \mathrm{pre}(v) < \mathrm{post}(u)$인 $u$이다. 뿌리가 아닌 $v$에서 $p(v)$는 $v$의 조상이고 $v$와 다른 꼭짓점이므로 $\mathrm{pre}(p(v)) < \mathrm{pre}(v) < \mathrm{post}(p(v))$이다.

**(5)** $)_u$를 붙이기 직전의 상태에서 기록의 길이는 $\mathrm{post}(u) - 1$이고, (ㄷ)의 규칙에 의해 $q(u) = |\mathsf{A}(u)|$이다. $v$는 $\mathsf{A}(u)$의 어느 칸에 적혀 있으므로 (라)에 의해 이미 들어간 꼭짓점이다. 따라서 $\mathrm{pre}(v) \le \mathrm{post}(u) - 1$이다.

**(6)** $r$을 고르기 직전의 상태에서 기록의 길이는 $\mathrm{pre}(r) - 1$이고 $y = \varepsilon$이다. $\mathrm{pre}(v) < \mathrm{pre}(r)$이면 $v$는 그때 들어간 꼭짓점이고, $y$가 비었으므로 (나)에 의해 나온 꼭짓점이다. 따라서 $\mathrm{post}(v) \le \mathrm{pre}(r) - 1$이다. $r$은 들어가지 않은 꼭짓점 가운데 $\omega$의 차례로 첫째이므로, $\omega$의 차례로 $r$보다 앞에 있는 $v$는 그때 들어간 꼭짓점이고 $\mathrm{pre}(v) < \mathrm{pre}(r)$이다. 앞 문장에 의해 $\mathrm{post}(v) < \mathrm{pre}(r)$이다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프를 끝까지 탐색하기]
목록이 $\mathsf{A}(1) = 2, 3$, $\mathsf{A}(2) = 4$, $\mathsf{A}(3) = 2, 5$, $\mathsf{A}(4) = 3, 6$, $\mathsf{A}(5) = 6$, $\mathsf{A}(6) = \varepsilon$, $\mathsf{A}(7) = 5$인 $D_0$을 번호가 작은 것부터 고르며 탐색합니다. 줄마다 한 걸음입니다.

| 한 일 | 적은 것 | 뒤의 $y$ |
|---|---|---|
| $1$을 고름 | $(_1$ | $1$ |
| $1$에서 $2$를 읽음 | $(_2$ | $1, 2$ |
| $2$에서 $4$를 읽음 | $(_4$ | $1, 2, 4$ |
| $4$에서 $3$을 읽음 | $(_3$ | $1, 2, 4, 3$ |
| $3$에서 $2$를 읽음 | | 그대로 |
| $3$에서 $5$를 읽음 | $(_5$ | $1, 2, 4, 3, 5$ |
| $5$에서 $6$을 읽음 | $(_6$ | $1, 2, 4, 3, 5, 6$ |
| $6$에서 나옴 | $)_6$ | $1, 2, 4, 3, 5$ |
| $5$에서 나옴 | $)_5$ | $1, 2, 4, 3$ |
| $3$에서 나옴 | $)_3$ | $1, 2, 4$ |
| $4$에서 $6$을 읽음 | | 그대로 |
| $4$에서 나옴 | $)_4$ | $1, 2$ |
| $2$에서 나옴 | $)_2$ | $1$ |
| $1$에서 $3$을 읽음 | | 그대로 |
| $1$에서 나옴 | $)_1$ | $\varepsilon$ |
| $7$을 고름 | $(_7$ | $7$ |
| $7$에서 $5$를 읽음 | | 그대로 |
| $7$에서 나옴 | $)_7$ | $\varepsilon$ |

걸음은 $18$번이고, 화살표 $9$개, 꼭짓점 $7$개, 뿌리 $1$과 $7$로 $9 + 7 + 2 = 18$입니다. 기록은 다음과 같습니다.
$$
\begin{gathered}
(_1\ (_2\ (_4\ (_3\ (_5\ (_6\ )_6 \\
)_5\ )_3\ )_4\ )_2\ )_1\ (_7\ )_7
\end{gathered}
$$

자리를 세면 들어간 때와 나온 때가 나옵니다.

| $v$ | $\mathrm{pre}$ | $\mathrm{post}$ | $p$ |
|---|---|---|---|
| $1$ | $1$ | $12$ |  |
| $2$ | $2$ | $11$ | $1$ |
| $3$ | $4$ | $9$ | $4$ |
| $4$ | $3$ | $10$ | $2$ |
| $5$ | $5$ | $8$ | $3$ |
| $6$ | $6$ | $7$ | $5$ |
| $7$ | $13$ | $14$ |  |

기록의 길이가 $4$일 때를 (3)으로 읽어 봅시다. $\mathrm{pre}(v) \le 4 < \mathrm{post}(v)$인 꼭짓점은 $1, 2, 3, 4$이고, 들어간 차례로 늘어놓으면 $1, 2, 4, 3$입니다. 걸음을 적은 첫 표의 넷째 줄과 같습니다.
:::

:::example[고르는 차례를 바꾸면 숲이 바뀐다]
화살표가 $(1, 2)$, $(3, 1)$인 유향그래프를 봅시다. $1, 2, 3$의 차례로 고르면 기록은 $(_1\ (_2\ )_2\ )_1\ (_3\ )_3$이고 뿌리는 $1$과 $3$입니다. $3$의 목록에서 $1$을 읽을 때 $1$은 이미 들어간 꼭짓점입니다. $3, 1, 2$의 차례로 고르면 기록은 $(_3\ (_1\ (_2\ )_2\ )_1\ )_3$이고 뿌리는 $3$ 하나입니다. 걸음 수는 $2 + 3 + 2 = 7$과 $2 + 3 + 1 = 6$입니다.
:::

:::counterexample[부모를 따라 내려간 걸음이 가장 짧지 않은 예]
위의 $D_0$에서 $3$까지 부모를 따라 내려온 걸음은 $1, 2, 4, 3$이고 길이가 $3$입니다. 그러나 화살표 $(1, 3)$이 있으므로 $1$에서 $3$까지의 거리는 $1$입니다. 거리가 필요하면 [[breadth-first-search|너비 우선 탐색]]을 씁니다.
:::

## 확인 질문

:::check[화살표가 하나도 없으면 기록은 어떻게 되고 걸음은 몇 번인가요?]
기록은 $(_1\ )_1\ (_2\ )_2 \cdots (_n\ )_n$이고 모든 꼭짓점이 뿌리입니다. 걸음은 $0 + n + n = 2n$번이므로 (1)의 상한 $|E| + 2n$에서 등호가 성립합니다.
:::

:::check[$(u, v) \in E$이면 $\mathrm{pre}(u) < \mathrm{pre}(v)$인가요?]
아닙니다. (5)가 말하는 것은 $\mathrm{pre}(v) < \mathrm{post}(u)$뿐입니다. 위의 $D_0$에서 화살표 $(7, 5)$를 보면 $\mathrm{pre}(7) = 13$이고 $\mathrm{pre}(5) = 5$입니다. 고리 $(v, v)$에서는 두 수가 같습니다.
:::
