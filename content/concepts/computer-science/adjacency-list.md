---
title: 인접 목록
title_en: Adjacency Lists
aliases: [인접 리스트, 나가는 이웃, 들어오는 화살표, 거꾸로 한 유향그래프, 유향그래프의 뒤집기, adjacency list, out-neighbor, reversal of a directed graph, transpose graph]
kind: definition
field: computer-science
msc: ["68R10", "05C20", "05C85"]
level: undergrad
summary: 유향그래프를 꼭짓점마다 나가는 이웃을 번호가 커지는 차례로 늘어놓은 열로 적는다. 목록의 길이를 모두 더하면 화살표의 개수이고, 화살표의 방향을 모두 뒤집은 유향그래프의 목록은 칸을 화살표의 개수만큼 읽고 쓰면 얻는다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, graph, degree-and-handshake-lemma, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, counting-by-fibres, well-ordering-principle, mathematical-induction]
sources:
  - ref: erickson-algorithms
    loc: "5.4절 Data Structures, 소절 Adjacency Lists, p.195–196; 소절 Adjacency Matrices, p.196–197; 6장 Exercises 0(a), p.244"
    checked: original
    note: "출처는 꼭짓점을 1 부터 V 까지의 정수로 보고, 인접 목록을 꼭짓점마다 이웃(유향그래프이면 나가는 이웃)을 담은 목록의 배열로 정한다. 무향 그래프의 변은 두 번, 유향그래프의 화살표는 시작점의 목록에 한 번 적힌다고 한다. 목록을 훑어 변이 있는지 알아보는 시간이 O(1 + deg(u)) 라는 것은 p.196 에 있고 (4)와 같다. 같은 쪽은 목록들을 배열 하나에 이어 적은 인접 배열에서 꼭짓점마다의 구간을 정렬해 두면 이진 탐색으로 더 빨리 알아볼 수 있다고 적는다. 인접 행렬은 변의 수와 상관없이 V^2 에 비례하는 자리를 쓴다고 하며(p.197), 직관의 표가 이것이다. 이 항목은 처음부터 번호가 커지는 차례로 늘어놓은 것으로 정한다. (2)는 출처의 연습문제 0(a)(뒤집은 유향그래프를 O(V + E) 시간에 얻는 알고리즘)에 답을 적은 것이고, 읽은 칸과 쓴 칸을 따로 센다."
  - ref: morin-open-data-structures
    loc: "AdjacencyLists: A Graph as a Collection of Lists, latex/graphs.tex:196–283"
    checked: original
    note: "목록의 배열로 그래프를 적고, 화살표가 있는지 알아보는 데 걸리는 시간이 목록의 길이에 비례한다고 적는다. (4)와 같은 내용이다. 들어오는 화살표를 찾으려면 모든 꼭짓점의 목록을 훑어야 해서 O(n + m) 이 걸린다는 것(260–267줄)은 반례 '거꾸로 가는 화살표를 한 목록만 읽고 찾으려 할 때'와 이어진다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유향그래프 $D = (V, E)$, 화살표, 고리, 걸음, 도달할 수 있다는 것, 그래프 $G$에 대한 $D_G$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다. 정수 $m \ge 0$에 대하여 $\{1, \dots, m\}$에서 정의된 함수를 길이 $m$인 **유한한 열**이라 하고, 길이가 $0$인 열을 $\varepsilon$으로 쓴다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]], 집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

$n \ge 1$이 정수이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$가 유향그래프라 하자.

**인접 목록.** $u \in V$에 대하여 $(u, v) \in E$인 $v$를 $u$의 **나가는 이웃**(out-neighbour)이라 한다. $u$의 나가는 이웃을 번호가 커지는 차례로 한 번씩 늘어놓은 열을 $u$의 **인접 목록**(adjacency list)이라 하고 $\mathsf{A}(u)$로 쓴다. 이 열의 길이를 $|\mathsf{A}(u)|$로, 항을 목록의 **칸**이라 부른다. 칸 하나를 **읽는다**는 것은 그 칸에 적힌 꼭짓점을 알아내는 것이다.

**거꾸로 한 유향그래프.** $D^r = (V, \{(v, u) : (u, v) \in E\})$를 $D$를 **거꾸로 한 유향그래프**(reversal)라 한다.

다음이 성립한다.

1. (길이의 합) $\mathsf{A}(u)$는 하나로 정해지고 길이는 $n$ 이하이다.
   $$
   \sum_{u \in V} |\mathsf{A}(u)| = |E| \le n^2
   $$
2. (거꾸로 한 목록) $D^r$의 인접 목록은 다음과 같이 얻는다. 꼭짓점마다 빈 열 $\mathsf{B}(v) = \varepsilon$을 둔다. $u = 1, 2, \dots, n$의 차례로 $\mathsf{A}(u)$의 칸을 앞에서부터 읽고, 읽은 칸이 $v$이면 $\mathsf{B}(v)$의 끝에 $u$를 붙인다. 끝나면 모든 $v$에서 $\mathsf{B}(v)$는 $D^r$에서 $v$의 인접 목록이다. 이 동안 칸을 $|E|$번 읽고 $|E|$번 쓴다.
3. (거꾸로 한 걸음) $(D^r)^r = D$이고 $D^r$의 화살표는 $|E|$개이다. $w$가 $D$에서 $u$에서 $v$로 가는 길이 $k$인 걸음이면, $i$에서의 값이 $w(k - i)$인 함수는 $D^r$에서 $v$에서 $u$로 가는 길이 $k$인 걸음이다. 따라서 $D$에서 $u$에서 $v$에 도달할 수 있는 것은 정확히 $D^r$에서 $v$에서 $u$에 도달할 수 있을 때이다.
4. (화살표가 있는지) $u, v \in V$일 때, $\mathsf{A}(u)$의 칸을 많아야 $|\mathsf{A}(u)|$번 읽으면 $(u, v) \in E$인지 알 수 있다.
5. (그래프) $G = (V, F)$가 [[graph|그래프]]이면 $D_G$에서 $u$의 인접 목록은 $G$에서 $u$와 인접한 꼭짓점을 늘어놓은 것이고, 그 길이는 차수 $\deg_G(u)$이다. $D_G$의 화살표는 $2|F|$개이고 $(D_G)^r = D_G$이다.

이 강의에서 그래프나 유향그래프를 다루는 알고리즘의 비용은, 따로 적지 않으면 읽은 칸의 개수로 센다. 비용과 걸음은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 뜻이다.
:::

:::english
Directed graphs $D = (V, E)$, arcs, loops, walks, reachability, and $D_G$ for a graph $G$ are those of "codes of graphs and the reachability problem". For an integer $m \ge 0$, a function defined on $\{1, \dots, m\}$ is called a **finite sequence** of length $m$, and the sequence of length $0$ is written $\varepsilon$. The number of elements $|A|$ and sums over a set are as in "number of elements" and "sums over a finite set".

Let $n \ge 1$ be an integer, $V = \{1, \dots, n\}$, and let $D = (V, E)$ be a directed graph.

**Adjacency lists.** For $u \in V$, a vertex $v$ with $(u, v) \in E$ is called an **out-neighbour** of $u$. The sequence listing each out-neighbour of $u$ once, in increasing order of number, is called the **adjacency list** of $u$ and is written $\mathsf{A}(u)$. Its length is written $|\mathsf{A}(u)|$, and its terms are called the **cells** of the list. To **read** a cell is to find out the vertex written in it.

**Reversal.** The directed graph $D^r = (V, \{(v, u) : (u, v) \in E\})$ is called the **reversal** of $D$.

The following hold.

1. (Sum of the lengths) $\mathsf{A}(u)$ is uniquely determined and its length is at most $n$.
   $$
   \sum_{u \in V} |\mathsf{A}(u)| = |E| \le n^2
   $$
2. (Lists of the reversal) The adjacency lists of $D^r$ are obtained as follows. Start with an empty sequence $\mathsf{B}(v) = \varepsilon$ for every vertex. For $u = 1, 2, \dots, n$ in this order, read the cells of $\mathsf{A}(u)$ from the front, and if the cell read is $v$, append $u$ to the end of $\mathsf{B}(v)$. At the end, $\mathsf{B}(v)$ is the adjacency list of $v$ in $D^r$ for every $v$. During this, cells are read $|E|$ times and written $|E|$ times.
3. (Reversed walks) $(D^r)^r = D$, and $D^r$ has $|E|$ arcs. If $w$ is a walk of length $k$ from $u$ to $v$ in $D$, the function with value $w(k - i)$ at $i$ is a walk of length $k$ from $v$ to $u$ in $D^r$. Hence $v$ is reachable from $u$ in $D$ if and only if $u$ is reachable from $v$ in $D^r$.
4. (Testing an arc) For $u, v \in V$, one can find out whether $(u, v) \in E$ by reading cells of $\mathsf{A}(u)$ at most $|\mathsf{A}(u)|$ times.
5. (Graphs) If $G = (V, F)$ is a graph, the adjacency list of $u$ in $D_G$ lists the vertices adjacent to $u$ in $G$, and its length is the degree $\deg_G(u)$. $D_G$ has $2|F|$ arcs and $(D_G)^r = D_G$.

In this course the cost of an algorithm dealing with graphs or directed graphs is, unless stated otherwise, the number of cells read. Costs and steps are as in "algorithms and step counts".
:::

## 직관

역마다 벽에 "여기서 바로 갈 수 있는 역"이 번호 순서로 적혀 있다고 합시다. 역이 꼭짓점이고, 바로 가는 노선이 화살표이고, 벽에 적힌 것이 인접 목록입니다. 길을 찾는 사람은 지도 전체를 보지 못하고, 지금 있는 역의 목록을 한 칸씩 읽어 나갑니다. 이 단원의 알고리즘이 하는 일도 그것뿐입니다. 그래서 얼마나 일했는지를 읽은 칸의 개수로 셉니다.

꼭짓점이 일곱이고 화살표가 아홉인 유향그래프라면 목록의 칸은 모두 아홉입니다. 화살표 $(u, v)$는 $u$의 목록에 한 번 적히고 다른 곳에는 적히지 않기 때문입니다. 표로 적으면 사정이 다릅니다. 두 꼭짓점의 쌍마다 $0$이나 $1$을 적은 표는 화살표가 몇 개이든 칸이 $7 \cdot 7 = 49$개입니다.

방향을 뒤집은 목록이 필요할 때도 있습니다. "이 역으로 바로 오는 역"의 목록입니다. 하나의 역만 생각하면 모든 벽을 돌아다니며 찾아야 하지만, 모든 역의 것을 한꺼번에 만들면 한 바퀴로 끝납니다. 역 $u$의 벽에서 $v$를 읽을 때마다 역 $v$의 새 목록에 $u$를 적으면 됩니다. 번호가 작은 역부터 돌기 때문에 새 목록도 저절로 번호 순서가 됩니다.

## 성질의 증명

:::proof
정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**커지는 차례로 늘어놓기.** 정수의 유한집합 $S$의 원소를 커지는 차례로 한 번씩 늘어놓은 열이 정확히 하나 있다. $|S|$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $S = \emptyset$이면 $\varepsilon$뿐이다. $S \ne \emptyset$이면 정렬 원리의 4에 의해 최대 원소 $M$이 있다(유한집합은 위로 유계이다). 그런 열의 맨 끝 항은 $M$이어야 하고, $M$을 뺀 나머지는 $S - \{M\}$을 그렇게 늘어놓은 열이다. 귀납 가정에 의해 그것은 정확히 하나 있다. 유한집합이 위로 유계라는 것도 원소의 개수에 대한 귀납법으로 나온다. 원소 하나를 더하면 앞의 상계와 그 원소 가운데 큰 것이 상계이다.

**(1)** $u$의 나가는 이웃 전체 $N$은 $V$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고 $|N| \le n$이다. 위에서 보인 것에 의해 $\mathsf{A}(u)$는 하나로 정해지고 길이는 $|N|$이다. $E \subseteq V \times V$이고 유한집합 위의 합의 (7)에 의해 $|V \times V| = n^2$이므로 $E$는 유한집합이고 $|E| \le n^2$이다. 화살표 $(u, v)$에 $u$를 대응시키는 함수 $E \to V$를 생각하자. $u$ 위의 섬유 $\{(u, v) : v \in N\}$은 $N$과 원소의 개수가 같으므로 $|\mathsf{A}(u)|$개의 원소를 갖는다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|E| = \sum_{u \in V} |\mathsf{A}(u)|$이다.

**(2)** 읽는 칸은 꼭짓점 $u$의 목록의 칸을 모두 한 번씩이므로 (1)에 의해 $|E|$개이고, 칸 하나를 읽을 때마다 한 번 쓴다. 칸 하나는 화살표 하나 $(u, v)$에 해당하고, 읽는 차례는 $u$가 작은 것부터, $u$가 같으면 $v$가 작은 것부터이다. 읽은 칸의 개수 $j$에 대한 귀납법으로 다음을 보인다. 칸을 $j$개 읽은 뒤 모든 $v$에서 $\mathsf{B}(v)$는 처음 $j$개의 화살표 가운데 끝점이 $v$인 것의 시작점을 커지는 차례로 한 번씩 늘어놓은 열이다. $j = 0$이면 모두 빈 열이다. $j$에서 성립하고 다음 칸이 화살표 $(u, v)$라 하자. $v$가 아닌 꼭짓점의 열은 바뀌지 않는다. $\mathsf{B}(v)$에 이미 있는 $u'$은 앞서 읽은 화살표 $(u', v)$에서 왔으므로 $u' \le u$이고, $(u', v) \ne (u, v)$이므로 $u' < u$이다. 따라서 끝에 $u$를 붙인 열도 커지는 차례이다. $j = |E|$이면 $\mathsf{B}(v)$는 $(u, v) \in E$인 $u$, 곧 $D^r$에서 $v$의 나가는 이웃을 커지는 차례로 늘어놓은 열이다.

**(3)** 순서쌍을 두 번 뒤집으면 처음과 같으므로 $(D^r)^r = D$이다. $(u, v)$를 $(v, u)$로 보내는 함수는 $E$에서 $D^r$의 화살표 전체로 가는 전단사이므로 그 개수는 $|E|$이다. $w'(i) = w(k - i)$라 하자. $1 \le i \le k$이면 $(w(k - i), w(k - i + 1)) \in E$이므로 $(w'(i - 1), w'(i)) = (w(k - i + 1), w(k - i))$는 $D^r$의 화살표이다. $w'(0) = w(k) = v$이고 $w'(k) = w(0) = u$이다. 마지막 문장의 거꾸로 방향은 $D^r$에 같은 것을 쓰고 $(D^r)^r = D$를 쓴 것이다.

**(4)** $(u, v) \in E$인 것은 정확히 $v$가 $\mathsf{A}(u)$의 어느 칸에 적혀 있을 때이다. 칸을 앞에서부터 읽다가 $v$가 나오면 그렇다고 답하고, 끝까지 나오지 않으면 아니라고 답한다.

**(5)** $D_G$의 화살표는 $\{u, v\} \in F$인 $(u, v)$이므로 $u$의 나가는 이웃은 $G$에서 $u$와 인접한 꼭짓점이다. 그 개수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(u)$이다. (1)과 같은 항목의 (2)에 의해 화살표의 개수는 $\sum_{u \in V} \deg_G(u) = 2|F|$이다. $\{u, v\} = \{v, u\}$이므로 $(u, v)$가 화살표인 것은 정확히 $(v, u)$가 화살표일 때이고, 따라서 $(D_G)^r = D_G$이다.
:::

## 예시와 반례

:::example[꼭짓점이 일곱인 유향그래프의 목록]
$V = \{1, \dots, 7\}$이고 화살표가
$$
\begin{gathered}
(1,2),\ (1,3),\ (2,4),\ (3,2),\ (3,5), \\
(4,3),\ (4,6),\ (5,6),\ (7,5)
\end{gathered}
$$
인 유향그래프를 $D_0$이라 합시다. 이 단원의 예에 되풀이해 나옵니다. 왼쪽이 $D_0$의 인접 목록이고, 오른쪽이 거꾸로 한 $D_0^r$의 인접 목록입니다.

| $u$ | $\mathsf{A}(u)$ | $D_0^r$에서 |
|---|---|---|
| $1$ | $2, 3$ | $\varepsilon$ |
| $2$ | $4$ | $1, 3$ |
| $3$ | $2, 5$ | $1, 4$ |
| $4$ | $3, 6$ | $2$ |
| $5$ | $6$ | $3, 7$ |
| $6$ | $\varepsilon$ | $4, 5$ |
| $7$ | $5$ | $\varepsilon$ |

길이의 합은 $2 + 1 + 2 + 2 + 1 + 0 + 1 = 9$이고 화살표의 개수와 같습니다. 오른쪽도 $0 + 2 + 2 + 1 + 2 + 2 + 0 = 9$입니다. (2)의 차례대로 만들어 봅시다. $1$의 목록 $2, 3$을 읽으면 $2$와 $3$의 새 목록에 $1$을 적습니다. $2$의 목록 $4$를 읽으면 $4$에 $2$를 적습니다. $3$의 목록 $2, 5$를 읽으면 $2$의 새 목록은 $1, 3$이 되고 $5$의 새 목록은 $3$이 됩니다. 이렇게 이어 가면 오른쪽이 됩니다.
:::

:::example[고리와 화살표가 없는 경우]
$V = \{1, 2\}$이고 $E = \{(1, 1)\}$이면 $\mathsf{A}(1) = 1$이고 $\mathsf{A}(2) = \varepsilon$입니다. 고리는 자기 목록에 자기 번호로 적힙니다. $E = \emptyset$이면 목록은 모두 비어 있고 길이의 합은 $0$입니다. $E = V \times V$이면 두 목록이 모두 $1, 2$이고 합은 $4 = 2^2$이므로 (1)의 부등식에서 등호가 성립합니다.
:::

:::counterexample[거꾸로 가는 화살표를 한 목록만 읽고 찾으려 할 때]
$(u, v) \in E$인지는 $u$의 목록 하나로 알 수 있지만, $v$로 들어오는 화살표가 있는지는 $v$의 목록으로 알 수 없습니다. $V = \{1, 2, 3\}$에서 $E = \{(1, 3)\}$인 유향그래프와 $E = \{(2, 3)\}$인 유향그래프는 $3$의 목록이 모두 비어 있습니다. 그러나 $3$으로 들어오는 화살표의 시작점은 $1$과 $2$로 다릅니다.
:::

## 확인 질문

:::check[꼭짓점이 $n$개인 유향그래프의 모든 인접 목록의 길이가 $1$이면 화살표는 몇 개인가요? 고리만으로 된 것도 여기에 드나요?]
(1)에 의해 $n$개입니다. 모든 화살표가 고리인 $E = \{(v, v) : v \in V\}$도 목록의 길이가 모두 $1$이므로 듭니다.
:::

:::check[$D^r = D$이면 $D$는 어떤 그래프 $G$의 $D_G$인가요?]
고리가 없으면 그렇습니다. $D^r = D$는 $(u, v) \in E$이면 $(v, u) \in E$라는 뜻이고, 고리가 없는 그런 유향그래프는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (iii)에 의해 $D_G$ 꼴입니다. 고리가 있으면 아닙니다. $V = \{1\}$, $E = \{(1, 1)\}$은 $D^r = D$이지만 $D_G$에는 고리가 없습니다.
:::
