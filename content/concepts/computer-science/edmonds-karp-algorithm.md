---
title: 에드먼즈–카프 알고리즘
title_en: The Edmonds–Karp Algorithm
aliases: [에드몬즈-카프 알고리즘, 에드먼즈 카프, 가장 짧은 늘리는 경로, 최대 흐름의 존재, Edmonds-Karp algorithm, shortest augmenting path, existence of a maximum flow]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "90C35"]
level: undergrad
summary: 포드–풀커슨 방법에서 늘 너비 우선 탐색으로 얻은 가장 짧은 늘리는 경로를 고른다. 원천에서의 거리는 늘리는 동안 줄지 않고, 한 화살표가 막히는 횟수는 꼭짓점 수의 절반 이하이다. 그래서 용량이 어떤 실수이든 꼭짓점 수와 화살표 수의 곱 이하의 횟수로 멈추고, 모든 네트워크에 최대 흐름이 있다.
requires: [flow-network, cut-in-a-flow-network, residual-network, max-flow-min-cut-theorem, ford-fulkerson-algorithm, algorithm-and-step-count, adjacency-list, breadth-first-search, distance-in-a-digraph, codes-of-graphs-and-reachability, mathematical-induction, well-ordering-principle, sum-over-a-finite-set, counting-by-fibres]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.6절 Edmonds and Karp's Algorithms, 소절 Shortest Augmenting Paths, p.341–342 (Lemma 10.2, p.341–342; Lemma 10.3, p.342); 10.3절 The Maxflow-Mincut Theorem, p.331 (한 방향 가정); 역사 p.340–341"
    checked: original
    note: "(2)는 Lemma 10.2, (3)은 Lemma 10.3 이다. 출처는 도달할 수 없는 꼭짓점의 거리를 ∞ 로 두고, 이 항목은 거리를 정하지 않고 도달할 수 있다는 것을 진술에 넣는다. 출처는 두 꼭짓점 사이에 화살표가 많아야 한 방향으로만 있다고 가정하고(p.331) 늘리는 횟수를 EV/2 로 적는다. 잔여 그래프에는 반대 방향의 화살표도 있으므로 이 항목은 두 방향을 모두 세어 쌍을 2M 개로 잡고 nM 을 얻는다. 이 항목은 (4)에서 최대 흐름이 있다는 (5)를 이끌어 낸다. 출처는 탐색 한 번을 O(E) 시간으로 적고, (6)은 그것을 이 강의의 세는 법으로 적은 것이다. 역사 서술은 p.340–341 과 각주 3 을 따랐다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Ford-Fulkerson Labeling Algorithm, source/s_networkflow_labeling-algorithm.ptx:38–40; 소절 Caution on Augmenting Paths, source/s_networkflow_augmenting.ptx:94"
    checked: original
    note: "표가 붙은 차례로 꼭짓점을 다루는 규칙을 두고, 그러면 너비 우선 탐색이 된다고 적는다. 94행은 변이 적은 경로를 고르는 쪽이 낫다는 말을 이야기 속에서 꺼낸다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(V, s, t, c)$는 [[flow-network|흐름 네트워크]]이고 $V = \{1, \dots, n\}$이다. 용량은 $0$ 이상인 아무 실수이다. 화살표, 곧 $c(u, v) > 0$인 쌍의 개수를 $M$이라 한다. 잔여 그래프 $D_f$, 남은 용량 $r_f$, 늘리는 경로와 $\eta$는 [[residual-network|남은 용량과 늘리는 경로]]의 것이고, 거리는 [[distance-in-a-digraph|유향그래프의 거리]]의 것이다.

**에드먼즈–카프 알고리즘.** 너비 우선 규칙을 쓰는 [[ford-fulkerson-algorithm|포드–풀커슨 방법]]이다. 영 흐름에서 시작한 흐름의 열을 $f_0, f_1, f_2, \dots$라 하고, 늘리는 경로가 있는 $f_i$에서 고른 경로를 $\gamma_i$, 그 남은 용량의 최솟값을 $\eta_i$라 한다. $D_{f_i}$에서 $s$에서 $v$에 도달할 수 있을 때 그 거리를 $d_i(v)$로 쓴다. $\gamma_i$의 화살표 $(u, v)$ 가운데 $r_{f_i}(u, v) = \eta_i$인 것을 $i$번째에 **막히는** 화살표라 한다.

다음이 성립한다.

1. (가장 짧은 경로) $\gamma_i$는 길이가 $d_i(t)$인 늘리는 경로이고, 그보다 짧은 늘리는 경로는 없다. $\gamma_i$의 화살표 $(u, v)$에서 $d_i(v) = d_i(u) + 1$이다.
2. (거리는 줄지 않는다) $f_i$에서 늘려 $f_{i+1}$을 얻었다고 하자. $D_{f_{i+1}}$에서 $s$에서 $v$에 도달할 수 있으면 $D_{f_i}$에서도 도달할 수 있고 $d_i(v) \le d_{i+1}(v)$이다.
3. (막히는 횟수) 꼭짓점의 쌍 $(u, v)$마다, $(u, v)$가 $i$번째에 막히는 $i$의 개수는 $n/2$ 이하이다.
4. (멈춘다) 늘리는 횟수는 $nM$ 이하이다. 따라서 용량이 어떤 실수이든 이 알고리즘은 멈춘다.
5. (최대 흐름은 있다) 모든 흐름 네트워크에 최대 흐름이 있고, 그 값은 최소 절단의 용량과 같다.
6. (읽는 칸) $u \in V$마다 $c(u, v) > 0$이거나 $c(v, u) > 0$인 $v$를 번호가 커지는 차례로 늘어놓은 열을 $\mathsf{L}(u)$라 하고, 칸마다 지금의 $r_f(u, v)$를 함께 적어 둔다. 이 열들을 앞에서부터 읽되 $r_f(u, v) = 0$인 칸은 건너뛰면 $D_f$에서의 너비 우선 탐색이 된다. 이렇게 하면 탐색 한 번에 읽는 칸은 $2M$개 이하이고, 멈출 때까지 읽는 칸은 모두 $2M(nM + 1)$개 이하이다.
:::

:::english
Let $(V, s, t, c)$ be a flow network with $V = \{1, \dots, n\}$. The capacities are arbitrary nonnegative real numbers. Let $M$ be the number of arcs, that is, of pairs with $c(u, v) > 0$. The residual graph $D_f$, residual capacities $r_f$, augmenting paths and $\eta$ are as in "residual capacities and augmenting paths", and distances are as in "distance in a directed graph".

**The Edmonds–Karp algorithm.** This is the Ford–Fulkerson method with the breadth-first rule. Let $f_0, f_1, f_2, \dots$ be the sequence of flows starting from the zero flow; for an $f_i$ that has an augmenting path, let $\gamma_i$ be the path chosen and $\eta_i$ the minimum of its residual capacities. When $v$ is reachable from $s$ in $D_{f_i}$, write $d_i(v)$ for its distance. An arc $(u, v)$ of $\gamma_i$ with $r_{f_i}(u, v) = \eta_i$ is said to be **blocked** at the $i$-th augmentation.

The following hold.

1. (Shortest paths) $\gamma_i$ is an augmenting path of length $d_i(t)$, and no augmenting path is shorter. For an arc $(u, v)$ of $\gamma_i$ we have $d_i(v) = d_i(u) + 1$.
2. (Distances do not decrease) Suppose $f_{i+1}$ was obtained by augmenting $f_i$. If $v$ is reachable from $s$ in $D_{f_{i+1}}$, then it is reachable in $D_{f_i}$ and $d_i(v) \le d_{i+1}(v)$.
3. (Number of blockings) For every pair $(u, v)$ of vertices, the number of $i$ such that $(u, v)$ is blocked at the $i$-th augmentation is at most $n/2$.
4. (Halting) The number of augmentations is at most $nM$. Hence the algorithm halts for arbitrary real capacities.
5. (Maximum flows exist) Every flow network has a maximum flow, and its value equals the capacity of a minimum cut.
6. (Cells read) For $u \in V$, let $\mathsf{L}(u)$ be the sequence listing, in increasing order of number, the vertices $v$ with $c(u, v) > 0$ or $c(v, u) > 0$, and record the current $r_f(u, v)$ in each cell. Reading these sequences from the front while skipping the cells with $r_f(u, v) = 0$ is breadth-first search in $D_f$. In this way one search reads at most $2M$ cells, and the total number of cells read until halting is at most $2M(nM + 1)$.
:::

## 직관

[[ford-fulkerson-algorithm|포드–풀커슨 방법]]은 길을 아무렇게나 골라도 되지만, 그러면 횟수가 용량의 크기에 끌려가고 실수 용량에서는 멈춘다는 보장이 없습니다. 이 알고리즘은 한 가지만 더 정합니다. 화살표의 개수가 가장 적은 길을 고릅니다. 너비 우선 탐색을 쓰면 저절로 그렇게 됩니다.

이 작은 약속이 어떻게 횟수를 묶을까요? 가장 짧은 길로 보내면 새로 생기는 화살표는 모두 방금 쓴 화살표를 거꾸로 한 것, 곧 $s$에서 먼 곳에서 가까운 곳으로 되돌아오는 화살표입니다. 그런 화살표로는 지름길이 생기지 않습니다. 그래서 $s$에서의 거리는 줄지 않습니다.

한 번 늘릴 때마다 적어도 한 화살표가 꽉 차서 사라집니다. 사라진 $(u, v)$가 다시 나타나려면 누군가 $(v, u)$로 물려야 합니다. 그때는 $v$가 $u$보다 $s$에 가까워야 하는데, 처음에는 $u$가 $v$보다 가까웠습니다. 순서가 뒤집히는 동안 $u$의 거리는 적어도 $2$ 늘었습니다. 거리는 $n - 1$을 넘지 못하므로 이런 일은 $n/2$번보다 많이 일어날 수 없습니다. 이 셈에는 용량이 한 번도 나오지 않습니다.

그래서 용량이 정수가 아니어도 멈추고, 멈춘 곳이 최대 흐름입니다. 최대 흐름이 있다는 것은 이렇게 유한 번의 셈으로 증명됩니다. 흐름들의 극한을 잡을 필요가 없습니다.

## 증명

:::idea
거리가 줄지 않는다는 것을 새 잔여 그래프에서의 거리에 대한 귀납법으로 보인다. 그다음 한 화살표가 두 번 막히는 사이에 그 시작점의 거리가 $2$ 이상 늘었다는 것을 쓴다.
:::

:::hint
(2)에서 새 잔여 그래프의 가장 짧은 걸음의 마지막 화살표 $(u, v)$를 보라. 옛 잔여 그래프에 없던 화살표이면 $(v, u)$가 $\gamma_i$의 화살표이다.
:::

:::hint
(3)에서 $i$번째와 $j$번째에 $(u, v)$가 막혔으면, 그 사이 어느 $k$번째에 $(v, u)$가 $\gamma_k$의 화살표였다. $d_i(u)$, $d_k(v)$, $d_k(u)$를 견주라.
:::

:::proof
[[distance-in-a-digraph|유향그래프의 거리]]의 번호는 "DI", [[residual-network|남은 용량과 늘리는 경로]]의 번호는 "RE"를 붙여 인용한다. 정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**(1)** 포드–풀커슨 방법의 (1)에 의해 $\gamma_i$는 늘리는 경로이고, [[breadth-first-search|너비 우선 탐색]]의 (3)에 의해 길이는 $d_i(t)$이다. 늘리는 경로는 $D_{f_i}$에서 $s$에서 $t$로 가는 걸음이므로 길이가 $d_i(t)$ 이상이다. $(u, v) = (\gamma_i(j - 1), \gamma_i(j))$이면 DI (4)에 의해 $d_i(u) = j - 1$이고 $d_i(v) = j$이다.

**(2)** 정수 $l \ge 0$에 대한 [[mathematical-induction|귀납법]]으로 다음을 보인다. $D_{f_{i+1}}$에서 $s$에서 $v$에 도달할 수 있고 $d_{i+1}(v) = l$이면, $D_{f_i}$에서도 도달할 수 있고 $d_i(v) \le l$이다.

$l = 0$이면 DI (1)에 의해 $v = s$이고 $d_i(s) = 0$이다. $l \ge 1$이라 하자. DI (3)에 의해 $d_{i+1}(u) = l - 1$이고 $(u, v)$가 $D_{f_{i+1}}$의 화살표인 $u$가 있다. 귀납 가정에 의해 $D_{f_i}$에서 $u$에 도달할 수 있고 $d_i(u) \le l - 1$이다.

- $(u, v)$가 $D_{f_i}$의 화살표이면 DI (2)에 의해 $D_{f_i}$에서 $v$에 도달할 수 있고 $d_i(v) \le d_i(u) + 1 \le l$이다.
- $(u, v)$가 $D_{f_i}$의 화살표가 아니면 RE (3)의 (ii)에 의해 $(v, u)$가 $\gamma_i$의 화살표이다. 그러면 $\gamma_i$가 $v$를 지나므로 도달할 수 있고, (1)에 의해 $d_i(u) = d_i(v) + 1$이다. 따라서 $d_i(v) = d_i(u) - 1 \le l - 2 < l$이다.

**(3)** $(u, v)$가 $i$번째와 $j$번째에 막히고 $i < j$라 하자. 먼저
$$
d_j(u) \ge d_i(u) + 2
$$
임을 보인다. RE (3)의 (i)에 의해 $(u, v)$는 $D_{f_{i+1}}$의 화살표가 아니고, $\gamma_j$의 화살표이므로 $D_{f_j}$의 화살표이다. 따라서 $j > i + 1$이고, $i + 1$보다 큰 번호 가운데 $(u, v)$가 $D_{f_l}$의 화살표인 가장 작은 $l$이 있으며 $l \le j$이다. $k = l - 1$이라 하면 $i < k < j$이고, $(u, v)$는 $D_{f_k}$의 화살표가 아니지만 $D_{f_{k+1}}$의 화살표이다. RE (3)의 (ii)에 의해 $(v, u)$가 $\gamma_k$의 화살표이다.

$\gamma_i$, $\gamma_k$, $\gamma_j$가 모두 $u$와 $v$를 지나므로 아래의 거리는 모두 정해진다. (1)에 의해 $d_i(v) = d_i(u) + 1$이고 $d_k(u) = d_k(v) + 1$이다. (2)를 되풀이해 쓰면 $d_i(v) \le d_k(v)$이고 $d_k(u) \le d_j(u)$이다. 그러므로
$$
\begin{aligned}
d_j(u) &\ge d_k(u) = d_k(v) + 1 \\
&\ge d_i(v) + 1 = d_i(u) + 2
\end{aligned}
$$
이다.

이제 $(u, v)$가 막히는 번호 가운데 아무 $p$개($p \ge 1$)를 골라 커지는 차례로 $i_1 < i_2 < \dots < i_p$라 하자. 위의 부등식을 이웃한 번호마다 쓰면 $d_{i_p}(u) \ge 2(p - 1)$이다. 한편 $d_{i_p}(v) = d_{i_p}(u) + 1$이고 DI (1)에 의해 $d_{i_p}(v) \le n - 1$이므로 $d_{i_p}(u) \le n - 2$이다. 따라서 $2(p - 1) \le n - 2$이고 $p \le n/2$이다. 그러므로 $(u, v)$가 막히는 번호는 $n/2$개를 넘을 수 없다.

**(4)** $f_0, \dots, f_{K-1}$에 모두 늘리는 경로가 있다고 하자. RE (3)의 (i)에 의해 $0 \le i < K$인 $i$마다 막히는 화살표가 하나 이상 있다. 막히는 화살표 가운데 시작점의 번호가 가장 작은 것을 $i$에 대응시키자. 단사인 경로에서는 시작점이 같은 화살표가 하나뿐이므로 이 대응은 함수이다. 막히는 화살표 $(u, v)$는 $D_{f_i}$의 화살표이므로 RE (1)에 의해 $c(u, v) > 0$이거나 $c(v, u) > 0$이다. 그런 쌍은 화살표이거나 화살표를 거꾸로 한 것이므로 $2M$개 이하이다. (3)에 의해 한 쌍에 대응하는 $i$는 $n/2$개 이하이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해
$$
K \le 2M \cdot \frac{n}{2} = nM
$$
이다. $f_0, \dots, f_{nM}$에 모두 늘리는 경로가 있으면 $K = nM + 1$로 두어 모순이므로, $nM$번 이하로 늘린 뒤에 늘리는 경로가 없는 흐름에 이른다.

**(5)** 네트워크의 꼭짓점에 번호를 매겨 이 알고리즘을 쓰면 (4)에 의해 멈추고, 포드–풀커슨 방법의 (1)에 의해 멈춘 상태는 최대 흐름이며 그 값은 최소 절단의 용량이다.

**(6)** $\mathsf{L}(u)$에서 $r_f(u, v) = 0$인 칸을 빼면 RE (1)에 의해 $D_f$에서 $u$의 나가는 이웃이 번호가 커지는 차례로 남는다. 이것은 $D_f$에서의 [[adjacency-list|인접 목록]]이므로 건너뛰며 읽는 것은 $D_f$에서의 너비 우선 탐색이다. 너비 우선 탐색은 만난 꼭짓점을 한 번씩 다루므로 $\mathsf{L}(u)$를 많아야 한 번씩 읽는다. $\mathsf{L}(u)$의 길이를 모두 더한 것은 $c(u, v) > 0$이거나 $c(v, u) > 0$인 쌍의 개수이므로 $2M$ 이하이다. 늘릴 때마다 탐색을 한 번 하고, 마지막에 $t$를 만나지 못하는 탐색을 한 번 더 하므로 탐색은 $nM + 1$번 이하이다.
:::

## 예시와 반례

:::example[세 번 늘리는 동안의 거리]
$V = \{1, \dots, 6\}$, $s = 1$, $t = 6$이고 용량이 다음과 같다고 합시다.
$$
\begin{gathered}
c(1,2) = 3,\quad c(1,3) = 2, \\
c(2,4) = 2,\quad c(2,5) = 3, \\
c(3,4) = 2,\quad c(4,6) = 2, \\
c(5,6) = 4
\end{gathered}
$$
너비 우선 탐색이 고르는 경로와 $\eta_i$, 막히는 화살표는 다음과 같습니다.

| $i$ | $\gamma_i$ | $\eta_i$ | 막히는 화살표 |
|---|---|---|---|
| $0$ | $1,2,4,6$ | $2$ | $(2,4)$, $(4,6)$ |
| $1$ | $1,2,5,6$ | $1$ | $(1,2)$ |
| $2$ | $1,3,4,2,5,6$ | $2$ | 아래를 보세요 |

$i = 2$에서 남은 용량은 차례로 $2, 2, 2, 2, 3$입니다. $(4, 2)$의 $2$는 처음에 $(2, 4)$로 보낸 것을 물리는 양입니다. 막히는 화살표는 $(1, 3)$, $(3, 4)$, $(4, 2)$, $(2, 5)$의 넷입니다. 값은 $2 + 1 + 2 = 5$이고, $1$에서 나가는 용량 $3 + 2 = 5$와 같으므로 끝입니다.

거리 $d_i(v)$를 적으면 다음과 같습니다. 줄표는 도달할 수 없다는 뜻입니다.

| $v$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $d_0$ | $0$ | $1$ | $1$ | $2$ | $2$ | $3$ |
| $d_1$ | $0$ | $1$ | $1$ | $2$ | $2$ | $3$ |
| $d_2$ | $0$ | $3$ | $1$ | $2$ | $4$ | $5$ |
| $d_3$ | $0$ | – | – | – | – | – |

세로로 읽으면 줄어드는 곳이 없습니다. $2$의 거리는 $1$에서 $3$으로 늘었습니다. 꼭짓점이 여섯, 화살표가 일곱이므로 (4)의 한계는 $42$번인데 실제로는 세 번이었습니다.
:::

:::counterexample[가장 짧지 않은 경로로 늘리면 거리가 줄 수 있다]
(2)의 증명은 고른 경로가 가장 짧다는 것을 씁니다. 화살표가
$$
\begin{gathered}
(s, a),\ (a, e),\ (e, b),\ (b, d), \\
(d, t),\ (s, d),\ (a, t)
\end{gathered}
$$
이고 용량이 모두 $1$인 네트워크의 영 흐름에서 $s$에서 $b$로 가는 가장 짧은 걸음은 $s, a, e, b$이므로 거리는 $3$입니다. 길이가 $2$인 경로 $s, a, t$를 두고 길이가 $5$인 $s, a, e, b, d, t$로 $1$을 보냅시다. 그러면 $(b, d)$의 흐름을 물리는 화살표 $(d, b)$가 잔여 그래프에 생겨 $s, d, b$로 갈 수 있습니다. $b$의 거리는 $2$로 줄었습니다.
:::

## 역사와 맥락

출처(Erickson, p.340–341)에 따르면 잭 에드먼즈와 리처드 카프는 1970년대 초에 늘리는 경로를 고르는 두 가지 규칙을 발표했습니다. 가장 짧은 경로를 고르는 이 규칙은 그 가운데 둘째이고, 포드와 풀커슨의 처음 논문에서 이미 실제 계산의 요령으로 제안되었습니다. 예핌 디니츠도 1970년에 이 규칙의 변형을 따로 제안했습니다. 같은 쪽의 각주에 따르면 디니츠가 찾은 것은 더 복잡하고 더 빠른 알고리즘이고, 학생 때 알고리즘 수업에서 낸 연습문제에 답하다가 발견한 것입니다.

## 확인 질문

:::check[$n = 2$이면 몇 번 늘리나요?]
많아야 한 번입니다. $c(s, t) > 0$이면 $s, t$로 $c(s, t)$를 보내고 끝나며, $c(s, t) = 0$이면 한 번도 늘리지 않습니다. (3)에 의해 $(s, t)$가 막히는 것은 $2/2 = 1$번 이하입니다.
:::

:::check[용량을 모두 $\sqrt{2}$배로 바꾸면 늘리는 횟수가 달라지나요?]
달라지지 않습니다. 영 흐름의 잔여 그래프는 용량이 양수인 쌍으로 정해지므로 같고, 같은 경로에서 $\eta$도 $\sqrt{2}$배가 됩니다. 늘린 뒤의 흐름과 남은 용량이 모두 $\sqrt{2}$배이므로 잔여 그래프는 걸음마다 같고, 고르는 경로도 같습니다.
:::
