---
title: 프림의 알고리즘
title_en: Prim's Algorithm
aliases: [프림 알고리즘, 야르니크의 알고리즘, 가장 가벼운 생성나무, 최소 생성나무, 최소 비용 신장 트리, 자르기 성질, Prim's algorithm, Jarník's algorithm, minimum spanning tree, cut property]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "05C05"]
level: undergrad
summary: 변마다 무게가 있는 연결 그래프에서 무게의 합이 가장 작은 생성나무를 찾는다. 꼭짓점 하나에서 시작해 이미 이은 쪽과 아직 잇지 않은 쪽을 가로지르는 변 가운데 가장 가벼운 것을 하나씩 더하면 된다. 두 쪽을 가로지르는 가장 가벼운 변은 언제나 더해도 안전하다는 것이 까닭이다.
requires: [graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, characterizations-of-trees, spanning-tree, algorithm-and-step-count, adjacency-list, asymptotic-notation, sum-over-a-finite-set, maximum-of-finite-set, number-of-functions, subset-of-finite-set, order-properties-of-reals, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "7.1절 Distinct Edge Weights, p.257–259; 7.2절 The Only Minimum Spanning Tree Algorithm, p.259–261 (Lemma 7.2, p.260); 7.4절 Jarník's (“Prim's”) Algorithm, p.263–265; 7장 Exercises 7, p.269"
    checked: original
    note: "Lemma 7.2 는 무게가 모두 다르다고 가정하고 최소 생성나무가 safe 인 변을 모두 포함한다고 적는다. 그 증명은 꼭짓점의 어느 부분집합에서든 나가는 가장 가벼운 변이 최소 생성나무에 들어 있다는 더 강한 말을 변을 맞바꾸어 보인다. 이 항목은 같은 무게를 허용하므로 (2)를 이미 고른 변들을 포함하는 가장 가벼운 생성나무가 있다는 꼴로 적는다. 우선순위 대기열을 쓴 시간은 p.264 에 있고, 역사 서술은 p.263 을 따랐다. 무게가 같을 때 번호로 변의 차례를 정하는 것은 p.259 의 ShorterEdge 와 같다. 예시 '무게가 같은 변과 음수인 변'은 모든 변의 무게가 1 이면 생성나무가 모두 최소 생성나무라는 p.257 의 말과 같은 발상이다. 연습문제 7 은 우선순위 대기열 없이 O(V²) 시간에 하는 꼴을 묻고, (4)가 그에 해당한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Minimum Weight Spanning Trees, source/s_graphalgorithms_min-wt-span.ptx:42–88 (변 맞바꾸기와 보조정리), 157–206 (Prim's Algorithm); Exercises, source/s_graphalgorithms_exercises.ptx:69–73"
    checked: original
    note: "75–88행의 보조정리가 이미 고른 숲을 포함하는 최소 생성나무에 변을 더하는 꼴이고 같은 무게를 허용한다. 확인 질문 '$G$가 연결 그래프가 아니면 알고리즘은 어디서 막히나요?'는 연결이 아닌 그래프에서 알고리즘을 어떻게 고칠지 묻는 연습문제(69–73행)와 관련이 있다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.6절 Optimal Spanning Trees, p.108–110 (Theorem 5.6.2, p.109; Exercises 5.6, 2·3번, p.109–110)"
    checked: original
    note: "무게가 양수인 연결 그래프에서 이 알고리즘을 Jarník Algorithm 이라는 이름으로 적고, 가장 가벼운 생성나무를 변을 하나씩 맞바꾸어 알고리즘이 준 나무로 옮겨 간다. 연습문제 2 는 최소 생성나무가 둘 이상인 그래프의 예를 묻고, 연습문제 3 은 무게가 같은 변 가운데 번호가 작은 것을 고르게 한다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.2절 Spanning Trees, src/S102.xml:72–129 (Theorem 82–86행, Prim's Algorithm 103–118행)"
    checked: original
    note: "두 쪽을 가로지르는 변을 bridge 라 부르고, 그 가운데 가장 가벼운 것을 포함하는 최소 생성나무가 있다는 정리를 증명한다. 알고리즘의 정당성은 그 정리를 쓴 귀납법으로 보일 수 있다고 적는다(124행). 반례 '가로지르는 가장 가벼운 변이 아니어도 나무에 들 수 있다'는 정리 뒤의 물음(88–89행)과 같은 발상이다. 확인 질문 '시작 꼭짓점을 $1$이 아닌 다른 것으로 잡으면 결과의 무게가 달라질 수 있나요?'와 '$G$가 연결 그래프가 아니면 알고리즘은 어디서 막히나요?'가 다루는 것은 122행과 125–127행에도 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $G = (V, E)$는 연결인 [[graph|그래프]], $w : E \to \mathbb{R}$이다. $w(e)$를 변 $e$의 **무게**라 하고, $F \subseteq E$의 무게를 $w(F) = \sum_{e \in F} w(e)$로 정한다. 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것, 생성나무는 [[spanning-tree|생성나무]]의 것이다. $F \subseteq E$이고 $(V, F)$가 $G$의 생성나무이면 줄여서 $F$가 생성나무라 한다. 무게 $w(F)$가 가장 작은 생성나무 $F$를 **가장 가벼운 생성나무**(minimum spanning tree)라 한다.

**가로지르는 변.** $S \subseteq V$일 때, 한 끝은 $S$에 있고 다른 끝은 $V - S$에 있는 변이 $S$를 **가로지른다**고 한다.

**프림의 알고리즘.** 변은 늘 $\{a, b\}$($a < b$)로 적고, $w(\{a, b\}) < w(\{a', b'\})$이거나 두 무게가 같고 "$a < a'$이거나 $a = a'$, $b < b'$"이면 $\{a, b\}$가 $\{a', b'\}$보다 **앞선다**고 한다. 상태는 $V$의 부분집합 $S$와 $E$의 부분집합 $F$의 순서쌍이다. 처음 상태는 $S = \{1\}$, $F = \emptyset$이고 $S = V$이면 끝난 상태이다. 한 걸음에서 $S$를 가로지르는 변 가운데 가장 앞선 $e$를 골라, $e$의 $S$에 없는 끝을 $S$에 넣고 $e$를 $F$에 넣는다.

다음이 성립한다.

1. (있다는 것) 가장 가벼운 생성나무가 있다. 모든 변의 무게에 같은 실수 $c$를 더해도 가장 가벼운 생성나무는 바뀌지 않는다.
2. (자르기) $F_0 \subseteq E$를 포함하는 가장 가벼운 생성나무가 있고, $S \subseteq V$가 $\emptyset$도 $V$도 아니며 $S$를 가로지르는 변이 $F_0$에 없다고 하자. 그러면 $S$를 가로지르는 변이 있고, 그 가운데 무게가 가장 작은 $e$가 무엇이든 $F_0 \cup \{e\}$를 포함하는 가장 가벼운 생성나무가 있다.
3. (정당성) 프림의 알고리즘은 꼭 $n - 1$걸음 만에 끝나고, 끝난 상태의 $F$는 가장 가벼운 생성나무이다.
4. (비용) $S$에 없고 $S$의 꼭짓점과 인접한 $v$마다 $v$와 $S$를 잇는 가장 앞선 변을 적어 두고, 꼭짓점이 $S$에 들어갈 때마다 $G$에서 그것과 인접한 꼭짓점의 목록([[adjacency-list|인접 목록]]의 (5))을 한 번 읽어 고쳐 적는다고 하자. 그러면 읽는 칸은 모두 $2|E|$개이고, 두 변 가운데 어느 것이 앞서는지 견주는 일은 모두
   $$
   \frac{(n-1)(n-2)}{2} + |E| \le n^2
   $$
   번 이하이다. 따라서 꼭짓점이 $n$개인 입력에서 가장 많이 견주는 횟수는 $n$의 함수로서 [[asymptotic-notation|큰 O 표기]]의 $O(n^2)$에 속한다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, let $G = (V, E)$ be a connected graph, and $w : E \to \mathbb{R}$. We call $w(e)$ the **weight** of the edge $e$, and define the weight of $F \subseteq E$ by $w(F) = \sum_{e \in F} w(e)$. Connected graphs are those of "connected graphs and components", spanning trees those of "spanning trees". If $F \subseteq E$ and $(V, F)$ is a spanning tree of $G$, we say for short that $F$ is a spanning tree. A spanning tree $F$ whose weight $w(F)$ is smallest is called a **minimum spanning tree**.

**Crossing edges.** For $S \subseteq V$, an edge with one end in $S$ and the other end in $V - S$ is said to **cross** $S$.

**Prim's algorithm.** Edges are always written $\{a, b\}$ with $a < b$, and $\{a, b\}$ is said to **precede** $\{a', b'\}$ if $w(\{a, b\}) < w(\{a', b'\})$, or if the two weights are equal and "$a < a'$, or $a = a'$ and $b < b'$". A state is an ordered pair of a subset $S$ of $V$ and a subset $F$ of $E$. The initial state is $S = \{1\}$, $F = \emptyset$, and a state with $S = V$ is final. In one step, choose the first edge $e$ among those crossing $S$, put the end of $e$ not in $S$ into $S$, and put $e$ into $F$.

The following hold.

1. (Existence) There is a minimum spanning tree. Adding the same real number $c$ to the weights of all edges does not change the minimum spanning trees.
2. (Cuts) Suppose that there is a minimum spanning tree containing $F_0 \subseteq E$, that $S \subseteq V$ is neither $\emptyset$ nor $V$, and that no edge of $F_0$ crosses $S$. Then some edge crosses $S$, and for every $e$ of smallest weight among these there is a minimum spanning tree containing $F_0 \cup \{e\}$.
3. (Correctness) Prim's algorithm ends after exactly $n - 1$ steps, and $F$ in the final state is a minimum spanning tree.
4. (Cost) Suppose that for each $v$ not in $S$ that is adjacent to a vertex of $S$ we keep a record of the first edge joining $v$ to $S$, and that whenever a vertex enters $S$ we read once the list of vertices adjacent to it in $G$ ((5) of "adjacency lists") and update the records. Then $2|E|$ cells are read in all, and the number of times two edges are compared to see which precedes is at most
   $$
   \frac{(n-1)(n-2)}{2} + |E| \le n^2.
   $$
   Hence the largest number of comparisons over inputs with $n$ vertices, as a function of $n$, belongs to $O(n^2)$.
:::

## 직관

마을들을 전선으로 이으려 합니다. 두 마을 사이에 전선을 놓는 비용이 정해져 있고, 모든 마을이 이어지기만 하면 됩니다. 한 마을에서 시작해 봅시다. 지금까지 이은 마을들과 나머지 마을들 사이에는 언젠가 전선이 하나는 놓여야 합니다. 그렇다면 지금 그 사이에서 가장 싼 것을 놓아도 손해가 아닐까요?

손해가 아니라는 것이 (2)입니다. 누군가 가장 싼 설계도를 들고 와서 거기에는 그 전선이 없다고 해 봅시다. 설계도에 그 전선을 더하면 고리가 하나 생기고, 그 고리는 두 쪽 사이를 다른 전선으로 한 번 더 건넙니다. 그 다른 전선을 걷어 내면 여전히 모두 이어져 있고 비용은 늘지 않습니다. 지금의 싼 선택이 나중의 선택을 망치지 않는 것입니다.

[[kruskal-algorithm|크러스컬 알고리즘]]은 그래프 전체에서 가벼운 변부터 보며 여러 조각을 키우다가 합칩니다. 프림의 알고리즘은 조각 하나만 키웁니다. 둘 다 (2)가 허락하는 변을 더해 갑니다.

[[dijkstra-algorithm|데이크스트라의 알고리즘]]과는 모양이 거의 같습니다. 둘 다 집합 $S$를 한 꼭짓점씩 키우고, $S$ 밖의 꼭짓점마다 수 하나를 적어 두고, 그 수가 가장 작은 것을 데려옵니다. 다른 것은 적는 수입니다. 데이크스트라는 시작점부터의 무게 $t(u) + w(u, v)$를, 프림은 마지막 변의 무게 $w(\{u, v\})$만 적습니다. 그래서 답도 다릅니다. 또 프림의 알고리즘은 음의 무게를 꺼리지 않습니다.

## 증명

:::idea
가장 가벼운 생성나무 $T$에 $e$가 없으면, $T$에서 $e$의 두 끝을 잇는 경로가 어딘가에서 $S$를 가로지른다. 그 변을 $e$로 바꾼다.
:::

:::hint
바꾼 것이 생성나무임은 연결이라는 것과 변의 개수로 확인하라.
:::

:::hint
(3)에서는 "지금의 $F$를 포함하는 가장 가벼운 생성나무가 있다"를 지켜라.
:::

:::proof
[[characterizations-of-trees|나무의 여러 조건]]의 (ii)에 의해 $F \subseteq E$가 생성나무인 것은 정확히 $(V, F)$가 연결이고 $|F| = n - 1$일 때이다. 이것을 "나무 판정"이라 부른다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다. "앞선다"는 서로 다른 두 변 가운데 정확히 하나가 다른 것보다 앞서고 추이적이므로, 공집합이 아닌 변의 집합에는 가장 앞선 것이 하나 있고 그 무게는 그 집합에서 가장 작다.

**(1)** $G$가 연결이므로 [[spanning-tree|생성나무]]의 (1)에 의해 생성나무가 있다. $E$의 부분집합은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)에 의해 유한 개이므로 무게가 가장 작은 생성나무가 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 생성나무의 변은 모두 $n - 1$개이므로 무게마다 $c$를 더하면 모든 생성나무의 무게가 똑같이 $(n - 1)c$만큼 바뀐다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)).

**(2)** $a \in S$와 $b \in V - S$를 잡는다. 연결인 그래프 $(V, F)$에서 $x \in S$로부터 $y \in V - S$로 가는 걸음에는 $S$에 속하지 않는 첫 꼭짓점이 있고, 그 바로 앞의 꼭짓점은 $S$에 속하므로 그 사이의 변은 $S$를 가로지른다. 이것을 (가)라 하자. $G$와 $a$, $b$에 쓰면 $S$를 가로지르는 변이 있다.

$e = \{x, y\}$를 그 가운데 무게가 가장 작은 것이라 하고 $x \in S$, $y \in V - S$라 하자. $T \supseteq F_0$을 가장 가벼운 생성나무라 하자. $e \in T$이면 $T$가 찾는 것이다. $e \notin T$라 하자. $(V, T)$에서 $x$로부터 $y$로 가는 경로 $\pi$를 잡으면([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (3)) (가)에 의해 $\pi$가 지나는 변 가운데 $S$를 가로지르는 $f$가 있다. $F_0$에는 그런 변이 없으므로 $f \notin F_0$이고, $e$를 고른 방법에 의해 $w(e) \le w(f)$이다.
$$
T' = (T - \{f\}) \cup \{e\}
$$
라 하자. $f \in T$이고 $e \notin T$이므로 $|T'| = |T| = n - 1$이다. $(V, T \cup \{e\})$는 연결이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (i)). 경로 $\pi$는 $f$를 한 번만 지나므로(그래프의 걸음과 경로의 (4)), $f$의 한 끝에서 $\pi$를 따라 $x$나 $y$까지 가고 $e$를 건너 나머지를 따라가면 $f$의 다른 끝에 이른다. 이 걸음은 $f$를 지나지 않으므로 $f$의 두 끝은 $(V, T')$에서 이어져 있고, 같은 항목의 (7)의 (ii)에 의해 $(V, T')$은 연결이다. 나무 판정에 의해 $T'$은 생성나무이고
$$
\begin{aligned}
w(T') &= w(T) - w(f) + w(e) \\
&\le w(T)
\end{aligned}
$$
이므로 가장 가볍다. $f \notin F_0$이므로 $F_0 \cup \{e\} \subseteq T'$이다.

**(3)** $S \ne V$이고 $1 \in S$이면 (2)의 첫 부분에 의해 가로지르는 변이 있으므로 걸음을 갈 수 있다. 걸음마다 $|S|$가 $1$ 늘어 $n - |S|$가 $1$씩 주므로 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 (1)에 의해 멈추고, 걸음 수는 꼭 $n - 1$이다. 다음이 불변식임을 보인다: $1 \in S$이고 $|F| = |S| - 1$이며, $F$의 변의 두 끝은 모두 $S$에 속하고, $F$를 포함하는 가장 가벼운 생성나무가 있다.

처음에는 (1)에 의해 성립한다. 성립하는 상태에서 $e$를 골랐다고 하자. $F$의 변은 두 끝이 모두 $S$에 있으므로 $S$를 가로지르지 않고, $e$는 가로지르는 변 가운데 무게가 가장 작다. (2)에 의해 $F \cup \{e\}$를 포함하는 가장 가벼운 생성나무가 있다. $e \notin F$이므로 개수의 등식이 남고, $e$의 두 끝은 새 $S$에 속한다.

끝난 상태에서 $|F| = n - 1$이고 $F$를 포함하는 가장 가벼운 생성나무 $T$도 변이 $n - 1$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $F = T$이다.

**(4)** $S$를 가로지르는 가장 앞선 변은 $S$ 밖의 꼭짓점마다 적어 둔 변들 가운데 가장 앞선 것이다. $y$가 $S$에 들어간 뒤 새로 생기는 가로지르는 변은 $y$에 붙은 변뿐이므로, $y$의 목록의 칸 $v \notin S$마다 $\{y, v\}$를 $v$에 적어 둔 변과 견주거나(적은 것이 없으면 그냥 적는다) 하면 기록이 맞게 유지된다. 시작할 때는 $1$의 목록을 읽는다. 끝날 때까지 모든 꼭짓점이 $S$에 한 번 들어가므로 읽는 칸은 인접 목록의 (5)와 (1)에 의해 $2|E|$개이다. 변 $\{y, v\}$는 먼저 $S$에 들어간 쪽의 목록을 읽을 때만 견주므로 고쳐 적느라 견주는 일은 $|E|$번 이하이다.

$|S| = i$인 상태($1 \le i \le n - 1$)에서 적어 둔 변은 $n - i$개 이하이고 하나 이상이므로 가장 앞선 것을 $n - i - 1$번 이하로 견주어 찾는다. 모두 더하면
$$
\sum_{i=1}^{n-1} (n - i - 1) = \frac{(n-1)(n-2)}{2}
$$
이다($n = 1$이면 양쪽이 $0$이다). 변 $\{a, b\}$($a < b$)의 개수는 $n(n-1)/2$ 이하이므로 합은 $(n-1)(n-2)/2 + n(n-1)/2 = (n-1)^2$ 이하이고, 따라서 $n^2$ 이하이다.
:::

## 예시와 반례

:::example[꼭짓점이 여섯인 그래프]
변과 무게가
$$
\begin{gathered}
\{1,2\} : 4,\ \{1,3\} : 2,\ \{2,3\} : 1, \\
\{2,4\} : 5,\ \{3,4\} : 8,\ \{3,5\} : 10, \\
\{4,5\} : 2,\ \{4,6\} : 6,\ \{5,6\} : 3
\end{gathered}
$$
이라 합시다. 줄마다 $S$와 $S$를 가로지르는 변의 무게, 그리고 고른 변입니다. 변 $\{a, b\}$를 $ab$로 줄여 적었습니다.

| $S$ | 가로지르는 변 | 고른 변 |
|---|---|---|
| $1$ | $12{:}4$, $13{:}2$ | $13$ |
| $1,3$ | $12{:}4$, $23{:}1$, $34{:}8$, $35{:}10$ | $23$ |
| $1,2,3$ | $24{:}5$, $34{:}8$, $35{:}10$ | $24$ |
| $1,2,3,4$ | $35{:}10$, $45{:}2$, $46{:}6$ | $45$ |
| $1,\dots,5$ | $46{:}6$, $56{:}3$ | $56$ |

고른 변의 무게는 $2, 1, 5, 2, 3$이고 합은 $13$입니다. 고른 무게가 커지는 차례가 아니라는 것도 보입니다. 한쪽에 갇혀 있다가 무게 $5$인 다리를 건너고 나면 그 너머의 가벼운 변을 쓸 수 있게 됩니다.
:::

:::example[무게가 같은 변과 음수인 변]
꼭짓점이 $1, 2, 3$인 완전그래프에서 모든 변의 무게가 $-1$이면 생성나무 셋이 모두 무게 $-2$로 가장 가볍습니다. 알고리즘은 $\{1, 2\}$를 먼저 고릅니다. 이어서 $\{1, 3\}$과 $\{2, 3\}$ 가운데 앞선 $\{1, 3\}$을 고릅니다. (2)는 이때 $\{2, 3\}$을 골라도 된다고 말합니다. 무게가 음수라고 해서 변을 더 넣지는 않습니다. 생성나무의 변은 $n - 1$개로 정해져 있습니다.
:::

:::counterexample[가로지르는 가장 가벼운 변이 아니어도 나무에 들 수 있다]
꼭짓점이 $1, 2, 3$이고 변과 무게가 $\{1, 2\} : 1$, $\{1, 3\} : 2$뿐인 그래프에서 $S = \{1\}$을 가로지르는 가장 가벼운 변은 $\{1, 2\}$입니다. 그러나 생성나무는 두 변을 모두 갖습니다. (2)는 가장 가벼운 변을 더해도 된다고 말할 뿐, 다른 가로지르는 변을 버려도 된다고 말하지 않습니다.
:::

:::counterexample[이미 고른 변이 $S$를 가로지르면]
(2)에서 $F_0$의 변이 $S$를 가로지르지 않는다는 가정을 뺄 수 없습니다. 꼭짓점이 $1, 2, 3$인 완전그래프에서 모든 변의 무게가 $1$이라 하고 $F_0 = \{\{1, 2\}, \{2, 3\}\}$, $S = \{1\}$로 두면 $\{1, 3\}$은 $S$를 가로지르는 무게가 가장 작은 변입니다. 그러나 $F_0 \cup \{\{1, 3\}\}$은 사이클이므로 어떤 생성나무에도 들어 있지 않습니다.
:::

## 역사와 맥락

출처(Erickson, p.263)에 따르면 이 알고리즘은 체코의 수학자 야르니크가 1929년 보루프카에게 보낸 편지에 처음 적고 이듬해 발표했습니다. 크러스컬이 1956년, 프림이 1957년, 로버먼과 와인버거가 1957년, 데이크스트라가 1958년에 다시 찾았습니다. 크러스컬은 같은 논문에서 다른 알고리즘 둘을 함께 적었기 때문에 이 알고리즘에는 보통 프림의 이름이 붙습니다.

## 확인 질문

:::check[시작 꼭짓점을 $1$이 아닌 다른 것으로 잡으면 결과의 무게가 달라질 수 있나요?]
달라지지 않습니다. 증명은 시작 꼭짓점이 무엇이든 그대로 통하므로 늘 가장 가벼운 생성나무가 나오고, 가장 작은 무게는 하나뿐입니다. 무게가 같은 변이 있으면 고르는 변은 달라질 수 있습니다.
:::

:::check[$G$가 연결 그래프가 아니면 알고리즘은 어디서 막히나요?]
$S$가 $1$을 포함하는 연결 성분이 되면 가로지르는 변이 없어서 다음 걸음을 갈 수 없습니다. 그때까지 고른 변은 그 연결 성분의 생성나무를 이룹니다. 애초에 생성나무는 연결 그래프에만 있습니다.
:::
