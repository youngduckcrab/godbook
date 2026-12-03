---
title: 이분 그래프
title_en: Bipartite Graph
aliases: [이분할, 완전 이분 그래프, 두 부분 그래프, bipartite graph, bipartition, complete bipartite graph]
kind: definition
field: combinatorics
msc: ["05C99"]
level: undergrad
summary: 꼭짓점 집합을 서로소인 두 집합 A, B 로 나누어 모든 변이 A 의 꼭짓점 하나와 B 의 꼭짓점 하나를 잇게 할 수 있는 그래프를 이분 그래프라 한다. 이분할의 판정, 변의 개수의 상한 |A||B|, 걸음이 A 와 B 를 번갈아 지난다는 것, 부분그래프와 동형사상에 대한 성질, 완전 이분 그래프와 이분 그래프인 완전그래프를 다룬다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, image-and-preimage, injective-surjective-bijective, recursion-theorem, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, double-counting, sum-over-a-finite-set, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 소절 What is a Graph?, 이분 그래프 문단 source/sec_gt-intro.ptx:1232–1246, Named Graphs 의 K_{m,n} (1280–1293), 용어집 Graph Theory Definitions 의 Bipartite graph(1422–1433)와 Complete bipartite graph(1435–1449); 2.1 Additional Exercises 의 6, 7, 8, 10번 (source/exercises/gt-intro.ptx:217–339, 437–500); 2.3 Planar Graphs, source/sec_gt-planar.ptx:645–650; 2.4 Euler Trails and Circuits, Additional Exercises 의 12번 (source/exercises/gt-paths.ptx:417–466); 2.5 Coloring, source/sec_gt-coloring.ptx:280–284; 2.6 Relations and Graphs, source/sec_gt-relations.ptx:276–301; 2.7 Matching in Bipartite Graphs, source/sec_gt-matchings.ptx:69, 166, 199"
    checked: original
    note: "출처 1240–1245 는 꼭짓점을 두 집합 A, B 로 나누어 A 의 두 꼭짓점이 인접하지 않고 B 의 두 꼭짓점이 인접하지 않게 할 수 있는 그래프를 bipartite 라 하고, A 의 모든 꼭짓점이 B 의 모든 꼭짓점과 인접하면 complete bipartite graph 라 하여 |A| = m, |B| = n 일 때 K_{m,n} 으로 쓴다. 용어집 1429–1432 는 '두 서로소인 집합으로 나누어 같은 집합의 두 꼭짓점 사이에 변이 없게 할 수 있는 그래프' 라고 적는다. 출처는 두 집합이 공집합이어도 되는지를 말하지 않는다. 이 사이트는 공집합을 허락하므로 변이 없는 그래프도 이분 그래프이다. 이 사이트의 이분할 (A, B) 는 순서쌍이고, (1)에 의해 출처의 조건과 같다. 이 사이트의 K_{m,n} 은 꼭짓점 집합이 {1, …, m + n} 이고 A = {1, …, m} 인 것 하나이다. 2.6절 276–301 은 학생과 수업 사이의 관계를 이분 그래프로 그리는 예를 들고(직관의 학생과 과목의 비유는 이와 같은 발상이다), 두 집합 A, B 사이의 관계를 이분 그래프로 그리고, G = ((A, B), E) 로 써서 변을 A × B 의 원소로 보면 방향이 생긴다고 적는다(Note 2.6.2). (2)의 상한은 2.1절 Additional Exercises 6번 둘째 물음(꼭짓점 10 개인 이분 그래프의 변의 최대 개수, 힌트에 K_{5,5} 와 K_{1,9})과 같은 물음이다. (4)의 부분그래프에 관한 문장은 Additional Exercises 10번 셋째('이분 그래프의 부분그래프는 이분 그래프', 풀이 True)와 같다. (3)(걸음이 A 와 B 를 번갈아 지난다)은 출처에 명제로 없다. 2.4절 Additional Exercises 12번의 (c), (d)(이분 그래프의 두 쪽의 꼭짓점 수로 해밀턴 사이클이 없음을 보이고, 한 쪽이 다른 쪽보다 꼭짓점이 둘 이상 많으면 해밀턴 경로가 없음을 보이라는 물음)는 경로가 두 쪽을 번갈아 지난다는 것을 쓰게 하는 물음이다. 검색어: 'bipartite'(원본 전체의 모든 건을 읽었다), 'alternat', 'even length', 'odd cycle'. 2.3절 649–650 은 K_{3,3} 이 이분 그래프이므로 변 3 개인 사이클이 없다고 적고, 2.5절 282–284 는 K_{2,3} 이 이분 그래프이므로 두 색으로 칠할 수 있다고 적는다. 확인 질문 '꼭짓점이 5개인 이분 그래프의 변은 최대 몇 개인가?'는 Additional Exercises 6번 둘째 물음과 같은 발상이다. 예시 '꼭짓점 여섯인 사이클 모양 그래프의 이분할'의 그래프는 Additional Exercises 8번의 C_n 에서 n = 6 인 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(K_n 의 이분 판정 경계, 성분 수의 변화). 자기 검토에서 증명 속 이름을 근거로 쓴 곳 2건, 근거 없던 예시 문장, 예고 2건, 부정 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상과 부분그래프는 [[graph-isomorphism|그래프의 동형]]과 [[subgraph|부분그래프]]의 것이고, 걸음과 길이는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 곱집합과 원소의 개수는 [[cartesian-product|곱집합]], [[number-of-elements-is-unique]]의 것이고, 짝수와 홀수는 [[even-and-odd]]의 것이다.

**이분할과 이분 그래프.** $G = (V, E)$가 그래프라 하자. $V$의 두 부분집합의 순서쌍 $(A, B)$가 $G$의 **이분할**(bipartition)인 것은 정확히 다음 세 조건이 성립할 때이다.

- (i) $A \cup B = V$이고 $A \cap B = \emptyset$이다.
- (ii) 모든 $e \in E$에서 $e \cap A$는 원소를 $1$개 갖는다.
- (iii) 모든 $e \in E$에서 $e \cap B$는 원소를 $1$개 갖는다.

$A$나 $B$는 공집합이어도 된다. $G$가 **이분 그래프**(bipartite graph)인 것은 정확히 $G$의 이분할이 있을 때이다.

**완전 이분 그래프.** $A$, $B$가 서로소인 유한집합이고 $A \cup B \ne \emptyset$일 때
$$
\begin{aligned}
\Bigl(A \cup B,\ \bigl\{\{a, b\} :{} & a \in A, \\
& b \in B\bigr\}\Bigr)
\end{aligned}
$$
를 $A$와 $B$ 위의 **완전 이분 그래프**(complete bipartite graph)라 한다(그래프라는 것은 아래 (5)). 자연수 $m$, $n$에 대하여 $A = \{1, \dots, m\}$, $B = \{i \in \mathbb{Z} : m + 1 \le i \le m + n\}$ 위의 완전 이분 그래프를 $K_{m,n}$으로 쓴다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (이분할의 판정) $A$, $B$가 $A \cup B = V$, $A \cap B = \emptyset$인 $V$의 부분집합이라 하자. 다음 셋은 서로 같은 조건이다: $(A, B)$가 $G$의 이분할이다; $e \subseteq A$인 $e \in E$도 $e \subseteq B$인 $e \in E$도 없다; 모든 $\{u, v\} \in E$에서 $u \in A$인 것은 정확히 $v \in B$일 때이다. 또 $(A, B)$가 이분할이면 $(B, A)$도 이분할이다.
2. (변의 개수의 상한) $(A, B)$가 $G$의 이분할이면 $e \in E$에 순서쌍 ($e \cap A$의 원소, $e \cap B$의 원소)를 대응시키는 함수 $E \to A \times B$는 단사이다. 따라서 $|E| \le |A| \cdot |B|$이다.
3. (걸음은 두 쪽을 번갈아 지난다) $(A, B)$가 $G$의 이분할이고 $w$가 $G$의 길이 $k$인 걸음이며 $w(0) \in A$라 하자. $0 \le i \le k$인 정수 $i$에 대하여, $i$가 짝수이면 $w(i) \in A$이고 $i$가 홀수이면 $w(i) \in B$이다. 따라서 $A$의 꼭짓점에서 $A$의 꼭짓점으로 가는 걸음의 길이는 짝수이고, $A$의 꼭짓점에서 $B$의 꼭짓점으로 가는 걸음의 길이는 홀수이다.
4. (부분그래프와 동형사상) $(A, B)$가 $G$의 이분할이라 하자.
   - (i) $H = (V', E')$이 $G$의 부분그래프이면 $(A \cap V', B \cap V')$은 $H$의 이분할이다. 따라서 이분 그래프의 부분그래프는 이분 그래프이다.
   - (ii) $f : V \to V'$이 $G$에서 그래프 $G'$으로의 동형사상이면 $(f(A), f(B))$는 $G'$의 이분할이다. 따라서 이분 그래프와 동형인 그래프는 이분 그래프이다.
5. (예)
   - (i) 변이 없는 그래프 $(V, \emptyset)$은 이분 그래프이고 $(V, \emptyset)$이 그 이분할이다.
   - (ii) $A$, $B$가 서로소인 유한집합이고 $A \cup B \ne \emptyset$이면 $A$와 $B$ 위의 완전 이분 그래프는 그래프이고, $(A, B)$가 그 이분할이며, 변은 $|A| \cdot |B|$개이고, $a \in A$의 차수는 $|B|$, $b \in B$의 차수는 $|A|$이다. 특히 $K_{m,n}$은 꼭짓점이 $m + n$개, 변이 $mn$개이다.
   - (iii) 자연수 $n$에 대하여 $K_n$이 이분 그래프인 것은 정확히 $n \le 2$일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)를, 정수끼리의 합이 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, edgeless and complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; isomorphisms and subgraphs are as in the entries on isomorphisms of graphs and on subgraphs; and walks and their lengths are as in the entry on walks and paths in a graph. Cartesian products and the number of elements are as in the entries on Cartesian products and on the uniqueness of the number of elements, and even and odd integers are as in the entry on even and odd numbers.

**Bipartitions and bipartite graphs.** Let $G = (V, E)$ be a graph. An ordered pair $(A, B)$ of subsets of $V$ is a **bipartition** of $G$ exactly when the following three conditions hold.

- (i) $A \cup B = V$ and $A \cap B = \emptyset$.
- (ii) For every $e \in E$, $e \cap A$ has $1$ element.
- (iii) For every $e \in E$, $e \cap B$ has $1$ element.

$A$ or $B$ may be empty. $G$ is a **bipartite graph** exactly when $G$ has a bipartition.

**Complete bipartite graphs.** If $A$ and $B$ are disjoint finite sets with $A \cup B \ne \emptyset$, then
$$
\begin{aligned}
\Bigl(A \cup B,\ \bigl\{\{a, b\} :{} & a \in A, \\
& b \in B\bigr\}\Bigr)
\end{aligned}
$$
is called the **complete bipartite graph** on $A$ and $B$ (that it is a graph is (5) below). For natural numbers $m$ and $n$, the complete bipartite graph on $A = \{1, \dots, m\}$ and $B = \{i \in \mathbb{Z} : m + 1 \le i \le m + n\}$ is written $K_{m,n}$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Criterion for bipartitions) Let $A$ and $B$ be subsets of $V$ with $A \cup B = V$ and $A \cap B = \emptyset$. The following three conditions are equivalent: $(A, B)$ is a bipartition of $G$; there is no $e \in E$ with $e \subseteq A$ and no $e \in E$ with $e \subseteq B$; for every $\{u, v\} \in E$, $u \in A$ exactly when $v \in B$. Moreover, if $(A, B)$ is a bipartition, so is $(B, A)$.
2. (Upper bound for the number of edges) If $(A, B)$ is a bipartition of $G$, then the function $E \to A \times B$ sending $e \in E$ to the ordered pair (the element of $e \cap A$, the element of $e \cap B$) is injective. Hence $|E| \le |A| \cdot |B|$.
3. (Walks alternate between the two sides) Let $(A, B)$ be a bipartition of $G$, let $w$ be a walk of length $k$ in $G$, and let $w(0) \in A$. For every integer $i$ with $0 \le i \le k$, if $i$ is even then $w(i) \in A$, and if $i$ is odd then $w(i) \in B$. Hence a walk from a vertex of $A$ to a vertex of $A$ has even length, and a walk from a vertex of $A$ to a vertex of $B$ has odd length.
4. (Subgraphs and isomorphisms) Let $(A, B)$ be a bipartition of $G$.
   - (i) If $H = (V', E')$ is a subgraph of $G$, then $(A \cap V', B \cap V')$ is a bipartition of $H$. Hence subgraphs of bipartite graphs are bipartite.
   - (ii) If $f : V \to V'$ is an isomorphism from $G$ to a graph $G'$, then $(f(A), f(B))$ is a bipartition of $G'$. Hence a graph isomorphic to a bipartite graph is bipartite.
5. (Examples)
   - (i) The edgeless graph $(V, \emptyset)$ is bipartite, with bipartition $(V, \emptyset)$.
   - (ii) If $A$ and $B$ are disjoint finite sets with $A \cup B \ne \emptyset$, then the complete bipartite graph on $A$ and $B$ is a graph, $(A, B)$ is a bipartition of it, it has $|A| \cdot |B|$ edges, every $a \in A$ has degree $|B|$ and every $b \in B$ has degree $|A|$. In particular $K_{m,n}$ has $m + n$ vertices and $mn$ edges.
   - (iii) For a natural number $n$, $K_n$ is bipartite exactly when $n \le 2$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5) of the entry on the well-ordering principle, and the accepted facts that sums of integers are integers and that every integer is even or odd but not both.
:::

## 직관

이분 그래프는 꼭짓점을 두 편으로 갈라, 모든 변이 편을 가로지르게 할 수 있는 그래프입니다. 학생과 과목처럼 두 종류의 대상이 있고 다른 종류끼리만 관계가 있는 상황을 그리면 이분 그래프가 됩니다. 같은 편끼리는 변이 없어야 하므로, 꼭짓점 셋이 서로 모두 인접하면 셋 가운데 둘은 같은 편에 있게 되어 이분할이 될 수 없습니다. $K_n$($n \ge 3$)이 이분 그래프가 아닌 까닭이 이것입니다((5)의 (iii)).

변을 따라 한 걸음 갈 때마다 편이 바뀌므로, 걸음은 두 편을 번갈아 지납니다((3)). 그래서 같은 편으로 돌아오려면 짝수 번 걸어야 합니다.

이분할은 하나로 정해지지 않을 수 있습니다. $(A, B)$와 $(B, A)$는 둘 다 이분할이고((1)), 변이 없는 꼭짓점은 어느 편에 넣어도 됩니다. 한 편이 비어 있는 것도 허락하므로 변이 없는 그래프는 이분 그래프입니다.

## 증명

:::idea
변 $e = \{u, v\}$($u \ne v$)의 두 끝은 각각 $A$와 $B$ 가운데 정확히 한 곳에 있으므로, "둘 다 $A$", "둘 다 $B$", "하나씩"의 세 경우뿐이다. (3)은 걸음의 번호에 대한 귀납법이다.
:::

:::hint
(1)에서 $e \cap A$가 원소를 $1$개 갖는 것은 $u$, $v$ 가운데 정확히 하나가 $A$에 있을 때입니다.
:::

:::hint
(5)의 (iii)에서 $n \ge 3$이면 꼭짓점 $1$, $2$, $3$이 서로 인접합니다. $1$과 $2$가 다른 편이면 $3$은 둘 가운데 하나와 같은 편입니다.
:::

:::proof
**(1)의 증명.** $e = \{u, v\} \in E$, $u \ne v$([[graph|그래프]]의 (1)의 (ii))라 하자. $A \cup B = V$, $A \cap B = \emptyset$이므로 $u$, $v$는 각각 $A$와 $B$ 가운데 정확히 한 곳에 있다. 세 경우가 있다. 첫째로 $u, v \in A$이면 $e \subseteq A$, $e \cap A = e$는 원소를 $2$개 갖고 $e \cap B = \emptyset$이다. 둘째로 $u, v \in B$이면 같은 방법으로 $e \subseteq B$이고 $e \cap A = \emptyset$이다. 셋째로 하나가 $A$에, 다른 하나가 $B$에 있으면 $e \cap A$와 $e \cap B$는 각각 그 하나만을 원소로 가져 원소를 $1$개 갖는다. 원소의 개수의 유일성([[number-of-elements-is-unique]]의 1)과 $1 \ne 0$, $1 \ne 2$에 의해 조건 (ii)와 (iii)이 $e$에서 성립하는 것은 정확히 셋째 경우일 때이다. 첫째 경우는 $e \subseteq A$, 둘째 경우는 $e \subseteq B$와 같고, 셋째 경우는 "$u \in A$인 것은 정확히 $v \in B$일 때"와 같다($u \in A$이고 $v \in A$이면 $v \notin B$이고, $u \in B$이고 $v \in B$이면 $u \notin A$이다). 이로써 세 조건이 같다. 마지막 문장은 정의가 $A$와 $B$에 대해 대칭이라는 것이다.

**(2)의 증명.** $e \in E$이면 $e \cap A$와 $e \cap B$는 원소를 하나씩만 가지므로 그 원소들은 $e$에서 하나로 정해지고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $\varphi : E \to A \times B$가 있다. $\varphi(e) = (a, b)$이면 $a$, $b$는 $e$의 서로 다른 두 원소이고($a \in A$, $b \in B$, $A \cap B = \emptyset$) $e$는 원소를 $2$개 가지므로 $e = \{a, b\}$이고, 따라서, $\varphi(e) = \varphi(e')$이면 $e = e'$이다. $A$, $B$는 유한집합 $V$의 부분집합이므로 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 1), [[double-counting|두 가지로 세기]]의 (4)에 의해 $|A \times B| = |A| \cdot |B|$이다. [[image-of-finite-set|유한집합의 상]]의 2와 유한집합의 부분집합의 1에 의해 $|E| = |\varphi(E)| \le |A| \cdot |B|$이다.

**(3)의 증명.** $i$에 대한 귀납법(시작점 $0$, [[mathematical-induction|수학적 귀납법]])으로 "$i \le k$이면 $i$가 짝수일 때 $w(i) \in A$, 홀수일 때 $w(i) \in B$"를 보인다. $i = 0 = 2 \cdot 0$은 짝수이고 $w(0) \in A$이다. $i < k$에서 성립한다고 하자. $\{w(i), w(i + 1)\} \in E$이므로 (1)에 의해 $w(i) \in A$인 것은 정확히 $w(i + 1) \in B$일 때이다. $i = 2c$이면 $w(i) \in A$이므로 $w(i + 1) \in B$이고 $i + 1 = 2c + 1$은 홀수이다. $i = 2c + 1$이면 $w(i) \in B$이고 $A \cap B = \emptyset$이므로 $w(i) \notin A$, 따라서 $w(i + 1) \notin B$이어서 $A \cup B = V$에 의해 $w(i + 1) \in A$이고 $i + 1 = 2(c + 1)$은 짝수이다. [[even-and-odd]]에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이므로 모든 $i$가 다루어졌다.

마지막 문장: $w(k) \in A$인데 $k$가 홀수이면 $w(k) \in B$가 되어 $A \cap B = \emptyset$에 어긋나므로 $k$는 홀수가 아니고, 따라서 짝수이다. $w(k) \in B$이면 같은 방법으로 $k$는 홀수이다.

**(4)의 증명.** (i) $(A \cap V') \cup (B \cap V') = (A \cup B) \cap V' = V'$이고 두 집합은 서로소이다. $e \in E'$이면 $e \in E$이고 $e \subseteq V'$이므로 $e \cap (A \cap V') = e \cap A$는 원소를 $1$개 갖고, $B$에 대해서도 같다.

(ii) $f : V \to V'$이 전단사이므로 $f(A) \cup f(B) = f(V) = V'$이고, $f(a) = f(b)$($a \in A$, $b \in B$)이면 $a = b \in A \cap B$가 되어 어긋나므로 $f(A) \cap f(B) = \emptyset$이다. $e' \in E'$이면 [[graph-isomorphism|그래프의 동형]]의 (1)에 의해 $e' = f(e)$인 $e = \{a, b\} \in E$가 있고 (1)에 의해 $a \in A$, $b \in B$로 둘 수 있다. 그러면 $e' = \{f(a), f(b)\}$이고 $f(a) \in f(A)$, $f(b) \in f(B)$이므로, (1)을 $G'$에 쓰면 $(f(A), f(B))$는 이분할이다.

**(5)의 증명.** (i) 변이 없으므로 조건 (ii), (iii)은 저절로 성립하고, $V \cup \emptyset = V$, $V \cap \emptyset = \emptyset$이다.

(ii) $W = A \cup B$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iv)에 의해 유한집합이고 가정에 의해 공집합이 아니다. $a \in A$, $b \in B$이면 $A \cap B = \emptyset$이므로 $a \ne b$이고 [[graph|그래프]]의 (1)의 (i)에 의해 $\{a, b\}$는 원소를 $2$개 갖는 $W$의 부분집합이다. 따라서 그래프이다. 각 변 $\{a, b\}$는 하나씩 $A$와 $B$에 있으므로 (1)에 의해 $(A, B)$는 이분할이다. $(a, b)$에 $\{a, b\}$를 대응시키는 함수 $A \times B \to E$는 정의에 의해 전사이고, $\{a, b\} = \{a', b'\}$이면 $a \in \{a', b'\}$, $a \notin B$이므로 $a = a'$이고 같은 방법으로 $b = b'$이어서 단사이다. 두 가지로 세기의 (4)에 의해 변은 $|A| \cdot |B|$개이다. $a \in A$의 이웃 집합은 $B$이고 $b \in B$의 이웃 집합은 $A$이므로, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 차수는 각각 $|B|$, $|A|$이다. $K_{m,n}$에서는 $|\{1, \dots, m\}| = m$이고, $m + 1 \le i \le m + n$인 $i$에 $i - m$을 대응시키는 함수가 $B$에서 $\{1, \dots, n\}$으로의 전단사이므로 $|B| = n$이며, $A \cup B = \{1, \dots, m + n\}$이다.

(iii) $n = 1$이면 [[graph|그래프]]의 (3)에 의해 $K_1$은 변이 없는 그래프이므로 (i)에 의해 이분 그래프이다. $n = 2$이면 $K_2$의 변은 $\{1, 2\}$뿐이고 $(\{1\}, \{2\})$가 이분할이다. $n \ge 3$이라 하고 $(A, B)$가 $K_n$의 이분할이라 하자. $1$, $2$, $3$은 서로 다르고 서로 인접한다(그래프의 (4)의 (iii)). (1)에 의해 $1 \in A$이면 $2 \in B$이고 $3 \in B$이므로 $\{2, 3\} \subseteq B$가 되어 (1)에 어긋난다. $1 \in B$이면 $2, 3 \in A$가 되어 마찬가지로 어긋난다. $1 \in A \cup B$이므로 이분할은 없다.
:::

## 예시와 반례

:::example[꼭짓점 여섯인 사이클 모양 그래프의 이분할]
$V = \{1, \dots, 6\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 4\}, \\
&\{4, 5\}, \{5, 6\}, \{6, 1\}\}
\end{aligned}
$$
인 그래프에서 $A = \{1, 3, 5\}$, $B = \{2, 4, 6\}$으로 두면 여섯 변이 모두 홀수 하나와 짝수 하나를 이으므로 (1)에 의해 $(A, B)$는 이분할입니다. (2)의 상한은 $3 \cdot 3 = 9$이고 실제 변은 $6$개입니다. $1$에서 출발해 $1, 2, 3, 4, 5, 6, 1$로 돌아오는 걸음의 길이 $6$은 (3)에 맞게 짝수입니다.
:::

:::counterexample[삼각형에 꼭짓점 하나를 매단 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}, \{3, 4\}\}$인 그래프는 이분 그래프가 아닙니다. $\{1, 2, 3\}$의 부분집합인 변은 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$이므로 부분그래프 $G[\{1, 2, 3\}]$은 $K_3$인데, (4)의 (i)에 의해 이분 그래프의 부분그래프는 이분 그래프이고 (5)의 (iii)에 의해 $K_3$은 이분 그래프가 아니기 때문입니다. 꼭짓점 $4$를 어느 편에 넣든 꼭짓점 $1$, $2$, $3$을 두 편으로 나눌 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점이 5개인 이분 그래프의 변은 최대 몇 개인가?]
$6$개입니다. (2)에 의해 $|A| + |B| = 5$일 때 $|E| \le |A| \cdot |B|$이고, $|A|$가 $0$부터 $5$까지일 때 곱은 $0, 4, 6, 6, 4, 0$이므로 $6$ 이하입니다. $K_{2,3}$은 (5)의 (ii)에 의해 꼭짓점이 $5$개이고 변이 $6$개입니다.
:::

:::check[$K_{2,3}$에서 꼭짓점 $1$에서 꼭짓점 $2$로 가는 길이 3인 걸음이 있는가?]
없습니다. $1$과 $2$는 둘 다 $A = \{1, 2\}$에 있으므로 (3)에 의해 $1$에서 $2$로 가는 걸음의 길이는 짝수입니다. 예를 들어 $1, 3, 2$는 길이 $2$인 걸음입니다.
:::
