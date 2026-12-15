---
title: 해밀턴 사이클의 필요조건
title_en: Necessary Conditions for Hamiltonian Cycles
aliases: [해밀턴 경로의 필요조건, 꼭짓점을 지운 그래프의 연결 성분, 이분 그래프의 해밀턴 사이클, necessary condition for a Hamiltonian cycle, necessary condition for a Hamiltonian path]
kind: theorem
field: combinatorics
msc: ["05C45"]
level: undergrad
summary: 해밀턴 사이클이 있는 그래프에서 공집합도 전체도 아닌 꼭짓점 집합 S 를 지우면 남은 그래프의 연결 성분은 S 의 원소 수 이하이고, 해밀턴 경로가 있으면 그 수에 1을 더한 것 이하이다. 해밀턴 사이클이 있으면 모든 차수가 2 이상이고, 해밀턴 경로가 있으면 차수가 1인 꼭짓점은 둘 이하이다. 이분 그래프에 해밀턴 사이클이 있으면 두 쪽의 꼭짓점 수가 같고, 해밀턴 경로가 있으면 그 차가 1 이하이다. 이 조건들은 해밀턴 사이클이 없음을 보이는 데 쓰지만, 만족한다고 해서 해밀턴 사이클이 있지는 않다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, bipartite-graph, hamiltonian-cycle]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.3 A necessary criterion, Proposition 2.14.6 과 그 뒤 문단, p.69–70 (g.txt:3191–3228); 그 증명과 뒤 문단, p.70–71 (3229–3256); 2.14.1 Basics, Example 2.14.3 의 그래프 E, p.65–66"
    checked: original
    note: "Proposition 2.14.6 은 G ∖ S 를 V ∖ S 위의 유도 부분그래프, conn(H) 를 H 의 연결 성분의 개수로 두고, (a) hamc 가 있으면 공집합이 아닌 모든 S ⊆ V 에서 conn(G ∖ S) ≤ |S| 이고 (b) hamp 가 있으면 모든 S ⊆ V 에서 conn(G ∖ S) ≤ |S| + 1 이라고 진술한다. 출처의 진술은 S = V 를 빼지 않는다(그때 V ∖ S 는 공집합이다). 이 사이트의 그래프는 꼭짓점이 하나 이상이고 G[S] 는 S 가 공집합이 아닐 때만 정의되므로 (1), (2)는 S ≠ V 로 진술한다. 출처의 증명은 사이클에서 꼭짓점 |S| 개를 잘라 내면 많아야 |S| 개의 path 로 나뉜다는 것을 그림으로 보이고, hamc 의 남은 변만으로도 성분이 |S| 개 이하이며 다른 변은 성분의 수를 줄일 뿐이라고 적고, (b)는 (a)와 비슷하다(analogous)고 적는다. 이 사이트의 증명은 성분마다 사이클이 처음 들어가는 번호와 그 뒤 처음 S 로 돌아오는 꼭짓점을 대응시킨 단사로 센다. 진술 뒤 문단은 Example 2.14.3 의 그래프 E 에 S = {3, 6} 을 써서 conn(G ∖ S) = 3 > 2 이므로 hamc 가 없다고 보인다. 예시 '꼭짓점 하나를 나눠 가진 두 삼각형'과 확인 질문 '두 삼각형이 만나는 꼭짓점에 꼭짓점 하나를 더 매단 그래프에 해밀턴 경로가 있는가?'는 같은 쓰임이다. 증명 뒤 문단은 이 명제의 역이 거짓이고, 피터슨 그래프가 (a)의 조건을 만족하지만 hamc 가 없다고 적는다. 반례 '(1)의 조건을 모두 만족하지만 해밀턴 사이클이 없는 그래프'는 같은 역할을 꼭짓점 7개인 그래프로 하고, 조건은 꼭짓점 하나를 지운 그래프의 해밀턴 경로와 (2)로 확인한다."
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, 소절 Hamilton Paths 의 예 (source/sec_gt-paths.ptx:483–552); 2.4 Additional Exercises 11번 (source/exercises/gt-paths.ptx:393–415), 12번 (417–466)"
    checked: original
    note: "소절 Hamilton Paths 의 예는 K_5 의 꼭짓점마다 꼭짓점 하나씩을 매단 그래프에는 바깥 꼭짓점 하나를 방문하는 순간 막히므로 Hamilton path 가 없다고 적는다. 이 그래프는 차수가 1 인 꼭짓점이 다섯이므로 (3)의 (ii)로도 같은 결론이 나온다. Additional Exercises 11번은 Hamilton path 가 있는 그래프에서 차수가 1 인 꼭짓점이 많아야 몇 개인지 묻고, 차수가 1 인 꼭짓점이 없지만 Hamilton path 가 없는 그래프를 찾으라고 한다. (3)의 (ii)의 '2개 이하'가 앞 물음의 상한이다. 12번은 주어진 그래프가 이분 그래프인지와 두 쪽의 꼭짓점 수를 묻고((b)), 그 답으로 Hamilton cycle 이 없음을 보이라고 하며((c)), 한 쪽이 다른 쪽보다 꼭짓점이 둘 이상 많은 이분 그래프에 Hamilton path 가 없음을 증명하라고 한다((d)). (4)의 (i)과 (ii)가 (c)와 (d)의 일반형이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Corollary 5.4.3 의 증명 뒤 문단과 K_{m,n} 의 문단, p.104 (cgt.txt:4839–4854); Exercises 5.3 의 3번, p.103"
    checked: original
    note: "이 문단은 이분 그래프의 cycle 은 두 쪽의 꼭짓점을 번갈아 지나므로, 두 쪽이 X, Y 인 이분 그래프에 Hamilton cycle 이 있으면 |X| = |Y| ≥ 2 라고 적는다. (4)의 (i)이 앞의 등식이고, 이 사이트는 이것을 (1)에서 이끌어 낸다. |X| ≥ 2 는 (3)의 (i)의 n ≥ 3 에서 나온다. 같은 쪽의 마지막 문단은 완전 이분 그래프 K_{m,n} 가운데 Hamilton cycle 이 있는 것은 m = n 인 것뿐이라고 적는다. 반례 '모든 차수가 2 이상이지만 해밀턴 사이클이 없는 그래프'의 K_{2,3} 은 그 m = 2, n = 3 경우이다. Exercises 5.3 의 3번은 피터슨 그래프에 Hamilton cycle 과 Hamilton path 가 있는지 묻는다. 반례 '(1)의 조건을 모두 만족하지만 해밀턴 사이클이 없는 그래프'의 끝에 든 Grinberg 의 예가 이 그래프이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G[S]$는 [[subgraph|부분그래프]]의 것이다. 걸음, 길이, 지나는 꼭짓점, 경로, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, 연결 성분, $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다. 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이고, 해밀턴 경로와 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다. $S \subseteq V$이고 $S \ne V$이면 $V - S$는 공집합이 아니므로 $G[V - S]$가 정의된다. 이것은 $G$에서 $S$의 꼭짓점과 그것에 붙은 변을 모두 지운 그래프이다.

1. (지운 뒤의 연결 성분: 사이클) $G$에 해밀턴 사이클이 있고 $S$가 $V$의 공집합이 아닌 부분집합이며 $S \ne V$이면
   $$
   |\mathcal{C}_{G[V - S]}| \le |S|
   $$
   이다.
2. (지운 뒤의 연결 성분: 경로) $G$에 해밀턴 경로가 있고 $S \subseteq V$, $S \ne V$이면($S = \emptyset$이어도 된다)
   $$
   |\mathcal{C}_{G[V - S]}| \le |S| + 1
   $$
   이다.
3. (차수)
   - (i) $G$에 해밀턴 사이클이 있으면 $n \ge 3$이고 모든 $v \in V$에서 $\deg_G(v) \ge 2$이다.
   - (ii) $n \ge 2$이고 $p$가 $G$의 해밀턴 경로이면 모든 $v \in V$에서 $\deg_G(v) \ge 1$이고, 차수가 $1$인 꼭짓점은 모두 $\{p(0), p(n - 1)\}$에 있다. 따라서 차수가 $1$인 꼭짓점은 $2$개 이하이다.
4. (이분 그래프) $(A, B)$가 $G$의 이분할이라 하자.
   - (i) $G$에 해밀턴 사이클이 있으면 $|A| = |B|$이다.
   - (ii) $G$에 해밀턴 경로가 있으면 $|A| \le |B| + 1$이고 $|B| \le |A| + 1$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, the neighbourhood $\Gamma_G(v)$ and edgeless graphs are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; $G[S]$ is as in the entry on subgraphs. Walks, lengths, the vertices a walk passes through, paths and parts of walks are as in the entry on walks and paths in a graph; being joined, connected components, $[v]_G$, $\mathcal{C}_G$ and connected graphs are as in the entry on connected graphs and components; cycles are as in the entry on cycles in a graph. Bipartitions and bipartite graphs are as in the entry on bipartite graphs, and Hamiltonian paths and cycles are as in the entry on Hamiltonian cycles and paths.

The following hold. Below, $G = (V, E)$ is a graph and $n = |V|$. If $S \subseteq V$ and $S \ne V$, then $V - S$ is nonempty, so $G[V - S]$ is defined; it is the graph obtained from $G$ by deleting the vertices of $S$ and all edges incident to them.

1. (Components after deletion: cycles) If $G$ has a Hamiltonian cycle and $S$ is a nonempty subset of $V$ with $S \ne V$, then
   $$
   |\mathcal{C}_{G[V - S]}| \le |S|.
   $$
2. (Components after deletion: paths) If $G$ has a Hamiltonian path, $S \subseteq V$ and $S \ne V$ ($S = \emptyset$ is allowed), then
   $$
   |\mathcal{C}_{G[V - S]}| \le |S| + 1.
   $$
3. (Degrees)
   - (i) If $G$ has a Hamiltonian cycle, then $n \ge 3$ and $\deg_G(v) \ge 2$ for every $v \in V$.
   - (ii) If $n \ge 2$ and $p$ is a Hamiltonian path of $G$, then $\deg_G(v) \ge 1$ for every $v \in V$, and every vertex of degree $1$ lies in $\{p(0), p(n - 1)\}$. Hence there are at most $2$ vertices of degree $1$.
4. (Bipartite graphs) Let $(A, B)$ be a bipartition of $G$.
   - (i) If $G$ has a Hamiltonian cycle, then $|A| = |B|$.
   - (ii) If $G$ has a Hamiltonian path, then $|A| \le |B| + 1$ and $|B| \le |A| + 1$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

해밀턴 사이클을 고리 모양의 끈이라고 생각해 봅시다. 끈 위의 꼭짓점 $s$개($s \ge 1$)를 잘라 내면 끈은 많아야 $s$토막으로 나뉩니다. 하나도 잘라 내지 않으면 고리 하나가 그대로 남으므로 $s = 0$은 빼야 합니다. 남은 그래프에는 끈의 토막들 말고도 다른 변이 있을 수 있지만, 그 변들은 토막들을 더 이어 줄 뿐이므로 남은 그래프의 연결 성분은 토막의 수 $s$ 이하입니다((1)). 끈이 고리가 아니라 양 끝이 열린 해밀턴 경로이면 꼭짓점 $s$개를 잘라 낼 때 토막이 $s + 1$개까지 생길 수 있습니다((2)).

차수의 조건도 같은 그림에서 나옵니다. 고리 모양의 끈 위에서는 모든 꼭짓점에 끈이 두 가닥 붙어 있으므로 모든 차수가 $2$ 이상이고, 꼭짓점이 $2$개 이상인 열린 끈에서는 양 끝만 한 가닥입니다((3)). 이분 그래프에서는 변이 늘 두 쪽을 오가므로 끈 위의 꼭짓점이 두 쪽에 번갈아 놓입니다. 고리를 한 바퀴 돌면 두 쪽의 꼭짓점이 같은 수만큼 나오고, 열린 끈에서는 한 쪽이 하나 더 많을 수 있습니다((4)).

이 조건들은 "있으면 반드시 성립하는 것"이라서, 하나라도 깨지면 해밀턴 사이클이 없다는 것을 보여 줍니다. 그러나 모두 성립해도 해밀턴 사이클이 없을 수 있습니다(아래 반례).

## 증명

:::idea
해밀턴 사이클 $c$의 시작점을 $S$의 꼭짓점으로 옮겨 둔다. 지운 그래프의 연결 성분 $C$마다 $c$가 $C$에 처음 들어가는 번호 $a_C$를 잡고, 그 뒤 $c$가 처음 $S$로 돌아오는 꼭짓점을 $C$에 대응시킨다. $c$가 $a_C$부터 그 번호 직전까지 지나는 꼭짓점은 모두 $C$에 있으므로, 서로 다른 성분은 서로 다른 꼭짓점에 대응한다. 해밀턴 경로이면 $S$로 돌아오지 않는 성분이 하나 생길 수 있어서 $1$을 더한다. (4)는 $S$를 이분할의 한 쪽으로 잡는다.
:::

:::hint
(1)에서 성분 $C$와 $D$가 $S$의 같은 꼭짓점 $c(m)$에 대응하고 $a_C \le a_D$이면, $c(a_D)$는 $a_C$부터 $m - 1$까지 사이의 번호에서의 값이므로 $C$에 있습니다.
:::

:::hint
(4)에서 $G[A]$에는 변이 없으므로 연결 성분은 꼭짓점 하나짜리 집합들이고, 그 개수는 $|A|$입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "해밀턴의 (n)"은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (n)을 뜻한다. $S \subseteq V$, $S \ne V$일 때 $T = V - S$, $H = G[T]$로 쓴다. $T = \emptyset$이면 $V \subseteq S$이어서 $S = V$이므로 $T \ne \emptyset$이다. 성분의 (2)에 의해 $\mathcal{C}_H$는 $T$의 분할이고 유한집합이며, $C \in \mathcal{C}_H$이고 $x \in C$이면 $C = [x]_H$이다.

먼저 다음을 보인다.

(★) $w$가 $G$의 길이 $k$인 걸음이고 $a$, $b$가 $0 \le a \le b \le k$인 정수이며, $a \le j \le b$인 모든 정수 $j$에서 $w(j) \in T$라 하자. 그러면 $a \le j \le b$인 모든 $j$에서 $w(j) \in [w(a)]_H$이다.

$a \le j \le b$라 하자. 걸음의 (2)의 (iii)에 의해 $w$의 $a$부터 $j$까지의 부분은 $w(a)$에서 $w(j)$로 가는 $G$의 걸음이고, 지나는 꼭짓점은 $w(a), \dots, w(j)$로서 모두 $T$에 있다. 걸음의 (5)의 (i)에 의해 이것은 $H$의 걸음이므로 $w(a)$와 $w(j)$는 $H$에서 이어져 있고 $w(j) \in [w(a)]_H$이다.

**(1)의 증명.** 해밀턴의 (2)와 (3)의 (iii)에 의해, $S$의 한 꼭짓점 $s$를 잡으면 시작점이 $s$인 길이 $n$인 해밀턴 사이클 $c$가 있다. 곧 $c(0) = c(n) = s \in S$이다. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $c$의 $\{0, \dots, n - 1\}$로의 제한은 단사이고 그 상은 $c$가 지나는 꼭짓점 전체, 곧 $V$이다. $c$의 $\{1, \dots, n\}$으로의 제한도 단사이다. $1 \le i < j \le n$이면, $j \le n - 1$일 때는 앞의 사실에서 $c(i) \ne c(j)$이고, $j = n$일 때는 $i \ne 0$이므로 $c(i) \ne c(0) = c(n)$이기 때문이다.

$C \in \mathcal{C}_H$라 하자. $C$는 공집합이 아닌 $V$의 부분집합이므로 $\{j \in \{0, \dots, n - 1\} : c(j) \in C\}$는 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $a_C$가 있다. $c(0) \in S$이고 $C \subseteq T$이므로 $a_C \ne 0$이다. 다음으로
$$
\begin{aligned}
M_C = \{i \in \mathbb{Z} :{} & a_C < i \le n, \\
& c(i) \in S\}
\end{aligned}
$$
로 두면 (L3)에 의해 $a_C \le n - 1 < n$이고 $c(n) \in S$이므로 $n \in M_C$이다. 정렬 원리의 3에 의해 최소 원소 $m_C$가 있다. $a_C < j < m_C$이면 $j \le n$이고 $j \notin M_C$이므로 $c(j) \notin S$, 곧 $c(j) \in T$이다. $c(a_C) \in C \subseteq T$이기도 하므로 (★)에 의해
$$
c(j) \in [c(a_C)]_H = C \quad (a_C \le j \le m_C - 1)
$$
이다. $\varphi(C) = c(m_C)$로 두면 $\varphi$는 $\mathcal{C}_H$에서 $S$로의 함수이다.

$\varphi$가 단사임을 보이자. $C, D \in \mathcal{C}_H$이고 $c(m_C) = c(m_D)$라 하자. $m_C$, $m_D$는 $\{1, \dots, n\}$에 있으므로 $m_C = m_D$이다. 이것을 $m$이라 하자. (Z5)에 의해 $a_C \le a_D$이거나 $a_D < a_C$이다. $a_C \le a_D$이면 $a_C \le a_D < m$이므로 위의 사실에 의해 $c(a_D) \in C$이고, $c(a_D) \in D$이기도 하다. $C$와 $D$는 분할 $\mathcal{C}_H$의 원소이고 공통 원소를 가지므로 $C = D$이다. $a_D < a_C$이면 $C$와 $D$를 바꾸어 같은 결론을 얻는다. 따라서 $\varphi$는 단사이고 [[number-of-elements-is-unique]]에 의해 $|\mathcal{C}_H| \le |S|$이다.

**(2)의 증명.** $p$를 해밀턴 경로라 하면 해밀턴의 (1)에 의해 그 길이는 $n - 1$이고, $p$는 단사이며 그 상은 $V$이다. $C \in \mathcal{C}_H$마다 (1)의 증명과 같이 $\{j \in \{0, \dots, n - 1\} : p(j) \in C\}$의 최소 원소 $a_C$를 잡고
$$
\begin{aligned}
M_C = \{i \in \mathbb{Z} :{} & a_C < i \le n - 1, \\
& p(i) \in S\}
\end{aligned}
$$
로 둔다. $\mathcal{C}_1 = \{C \in \mathcal{C}_H : M_C \ne \emptyset\}$, $\mathcal{C}_0 = \mathcal{C}_H - \mathcal{C}_1$이라 하자.

$C \in \mathcal{C}_1$이면 $M_C$의 최소 원소 $m_C$를 잡는다. (1)의 증명과 같이 (★)에 의해 $a_C \le j \le m_C - 1$인 모든 $j$에서 $p(j) \in C$이고, $C$에 $p(m_C) \in S$를 대응시키는 함수 $\mathcal{C}_1 \to S$는 단사이다($p$가 단사이므로 $p(m_C) = p(m_D)$이면 $m_C = m_D$이고, 그 뒤는 (1)의 증명과 같다). 따라서 $|\mathcal{C}_1| \le |S|$이다.

$C \in \mathcal{C}_0$이면 $a_C < i \le n - 1$인 모든 $i$에서 $p(i) \notin S$, 곧 $p(i) \in T$이므로 (★)에 의해 $a_C \le j \le n - 1$인 모든 $j$에서 $p(j) \in C$이다. $C, D \in \mathcal{C}_0$이고 $a_C \le a_D$이면 $p(a_D) \in C \cap D$이므로 $C = D$이고, $a_D < a_C$이어도 같다. 따라서 $\mathcal{C}_0$은 공집합이거나, 그 원소 $C$를 하나 잡으면 $\mathcal{C}_0 = \{C\}$이다. 어느 쪽이든 $|\mathcal{C}_0| \le 1$이다.

$\mathcal{C}_H$는 서로소인 $\mathcal{C}_0$과 $\mathcal{C}_1$의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $|\mathcal{C}_H| = |\mathcal{C}_0| + |\mathcal{C}_1| \le 1 + |S|$이다.

**(3)의 증명.** (i) 해밀턴의 (2)에 의해 $n \ge 3$이다. 해밀턴 사이클 $c$가 지나는 변 전체의 집합을 $F$라 하면, [[cycle-in-a-graph|그래프의 사이클]]의 (2)에 의해 $(V, F)$는 $G$의 생성 부분그래프이고 $c$가 지나는 꼭짓점, 곧 모든 $v \in V$에서 $\deg_{(V, F)}(v) = 2$이다. [[subgraph|부분그래프]]의 (4)의 (i)에 의해 $\deg_G(v) \ge 2$이다.

(ii) 해밀턴의 (1)에 의해 $p$의 길이는 $n - 1 \ge 1$이다. $v \in V$이면 $v = p(j)$인 $j \in \{0, \dots, n - 1\}$이 있다. $j \ge 1$이면 $\{p(j - 1), v\} \in E$이므로 $p(j - 1) \in \Gamma_G(v)$이고, $j \le n - 2$이면 같은 방법으로 $p(j + 1) \in \Gamma_G(v)$이다. $j \ge 1$이 아니면 $j = 0 \le n - 2$이므로 둘 가운데 적어도 하나가 성립하고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\deg_G(v) = |\Gamma_G(v)| \ge 1$이다. $1 \le j \le n - 2$이면 둘 다 성립하고, $j - 1 \ne j + 1$이며 $p$가 단사이므로 $p(j - 1) \ne p(j + 1)$이어서 $\deg_G(v) \ge 2$이다. 따라서 $\deg_G(v) = 1$이면 $j = 0$이거나 $j = n - 1$이다. 집합 $\{p(0), p(n - 1)\}$은 원소를 $2$개 이하 가지므로 차수가 $1$인 꼭짓점은 $2$개 이하이다.

**(4)의 증명.** 먼저 다음을 본다. $A \ne \emptyset$이면 $B \ne V$이고 $V - B = A$이며, $G[A]$에는 변이 없다. 실제로 [[bipartite-graph|이분 그래프]]의 이분할의 조건 (i)에 의해 $V - B = A$이고, 같은 항목의 (1)에 의해 $e \subseteq A$인 변 $e$가 없으므로 $G[A]$의 변 집합 $\{e \in E : e \subseteq A\}$는 공집합이다. 그러면 성분의 (5)에 의해 $G[A]$의 모든 꼭짓점 $a$에서 $[a]_{G[A]} = \{a\}$이므로, $a$에 $\{a\}$를 대응시키는 함수는 $A$에서 $\mathcal{C}_{G[A]}$로의 전단사이고 $|\mathcal{C}_{G[A]}| = |A|$이다. 이분 그래프의 (1)에 의해 $(B, A)$도 이분할이므로 $A$와 $B$를 바꾸어도 같다.

(i) 해밀턴 사이클이 있으면 (3)의 (i)에 의해 $n \ge 3$이고 모든 차수가 $2$ 이상이므로 $E \ne \emptyset$이다. $A = \emptyset$이면 이분할의 조건 (ii)에 의해 어떤 변 $e$도 $e \cap A$가 원소를 $1$개 가질 수 없으므로 $E = \emptyset$이 되어 어긋난다. 따라서 $A \ne \emptyset$이고, 같은 방법으로 $B \ne \emptyset$이다. $S = B$는 공집합이 아니고 $V$와 다르므로 (1)과 위의 사실에 의해 $|A| = |\mathcal{C}_{G[A]}| \le |B|$이다. $A$와 $B$를 바꾸면 $|B| \le |A|$이고, (L2)에 의해 $|A| = |B|$이다.

(ii) $A = \emptyset$이면 $|A| = 0 \le |B| + 1$이다. $A \ne \emptyset$이면 $S = B$는 $V$와 다르므로(공집합일 수는 있다) (2)와 위의 사실에 의해 $|A| = |\mathcal{C}_{G[A]}| \le |B| + 1$이다. $A$와 $B$를 바꾸면 $|B| \le |A| + 1$이다.
:::

## 예시와 반례

:::example[꼭짓점 하나를 나눠 가진 두 삼각형]
$V = \{1, 2, 3, 4, 5\}$이고
$$
\begin{aligned}
E = \bigl\{ & \{1, 2\}, \{1, 3\}, \{2, 3\}, \\
& \{3, 4\}, \{3, 5\}, \{4, 5\} \bigr\}
\end{aligned}
$$
인 그래프 $G$(두 삼각형이 꼭짓점 $3$에서 만나는 모양)를 생각합시다. 모든 꼭짓점의 차수는 $2$ 이상이지만, $S = \{3\}$으로 두면 $G[\{1, 2, 4, 5\}]$의 변은 $\{1, 2\}$와 $\{4, 5\}$뿐입니다. 이 그래프에서 $\{1, 2\}$는 이웃으로 닫혀 있고 $G[\{1, 2\}]$는 연결 그래프이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 연결 성분이고, $\{4, 5\}$도 그렇습니다. 연결 성분이 $2$개이고 $|S| = 1$이므로 (1)에 의해 $G$에는 해밀턴 사이클이 없습니다. 해밀턴 경로 $1, 2, 3, 4, 5$는 있고, 이것은 (2)의 $2 \le |S| + 1 = 2$와 맞습니다.
:::

:::counterexample[모든 차수가 2 이상이지만 해밀턴 사이클이 없는 그래프]
완전 이분 그래프 $K_{2,3}$은 꼭짓점이 $5$개이고, [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $\{1, 2\}$의 꼭짓점의 차수는 $3$, $\{3, 4, 5\}$의 꼭짓점의 차수는 $2$입니다. (3)의 (i)의 조건은 성립하지만, $(\{1, 2\}, \{3, 4, 5\})$가 이분할이고 $2 \ne 3$이므로 (4)의 (i)에 의해 해밀턴 사이클이 없습니다. (3)의 (i)의 역은 성립하지 않습니다. 이 그래프는 (1)로도 걸러집니다. $S = \{1, 2\}$를 지우면 꼭짓점 $3$, $4$, $5$가 따로 떨어져 연결 성분이 $3$개가 되기 때문입니다. 해밀턴 경로 $3, 1, 4, 2, 5$는 있습니다.
:::

:::counterexample[(1)의 조건을 모두 만족하지만 해밀턴 사이클이 없는 그래프]
$V = \{1, \dots, 7\}$이고
$$
\begin{aligned}
E = \bigl\{ & \{1, 2\}, \{2, 3\}, \{1, 3\}, \\
& \{1, 4\}, \{2, 5\}, \{3, 6\}, \\
& \{4, 7\}, \{5, 7\}, \{6, 7\} \bigr\}
\end{aligned}
$$
인 그래프 $G$(삼각형 $1, 2, 3$의 세 꼭짓점이 각각 꼭짓점 $4$, $5$, $6$을 거쳐 꼭짓점 $7$에 이어진 모양)를 생각합시다.

$G$에는 해밀턴 사이클이 없습니다. 해밀턴 사이클 $c$가 있다면, $c$가 지나는 변 전체의 집합을 $F$라 할 때 [[cycle-in-a-graph|그래프의 사이클]]의 (2)에 의해 모든 꼭짓점의 $(V, F)$에서의 차수가 $2$입니다. 꼭짓점 $4$의 $G$에서의 이웃 집합은 $\{1, 7\}$이고, $(V, F)$에서의 이웃 집합은 [[subgraph|부분그래프]]의 (4)의 (i)에 의해 그 부분집합이면서 원소를 $2$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\{1, 7\}$입니다. 따라서 $\{4, 7\} \in F$입니다. 같은 이유로 $\{5, 7\}, \{6, 7\} \in F$이어서 꼭짓점 $7$의 $(V, F)$에서의 차수가 $3$ 이상이 되어 어긋납니다.

그런데 공집합이 아니고 $V$와 다른 모든 $S$에서 $|\mathcal{C}_{G[V - S]}| \le |S|$입니다. $S = \{7\}$이면 $G[\{1, \dots, 6\}]$에서 $2$, $3$, $4$는 $1$과 인접하고 $5$, $6$은 각각 $2$, $3$과 인접하므로 모든 꼭짓점이 $1$과 이어져 있어, 연결 성분은 $1$개입니다. 그 밖의 $S$에는 $7$이 아닌 꼭짓점 $v$가 있고, $G - v$에는 다음 해밀턴 경로가 있습니다.

- $v = 1$: $4, 7, 5, 2, 3, 6$
- $v = 2$: $5, 7, 4, 1, 3, 6$
- $v = 3$: $6, 7, 4, 1, 2, 5$
- $v = 4$: $1, 2, 5, 7, 6, 3$
- $v = 5$: $2, 3, 6, 7, 4, 1$
- $v = 6$: $3, 1, 4, 7, 5, 2$

$S' = S - \{v\}$로 두면 $S' \ne V - \{v\}$이고 $(V - \{v\}) - S' = V - S$이므로, [[subgraph|부분그래프]]의 (3)에 의해 $G - v$에서 $S'$을 지운 그래프는 $G[V - S]$입니다. $G - v$에 (2)를 쓰면 $|\mathcal{C}_{G[V - S]}| \le |S'| + 1 = |S|$입니다. 이처럼 (1)의 역은 성립하지 않습니다. Grinberg 는 (1)의 역이 성립하지 않는 예로 꼭짓점이 $10$개인 피터슨 그래프를 듭니다.
:::

## 확인 질문

:::check[(1)에서 S = ∅ 를 허락하면 어떻게 되는가?]
$G[V - \emptyset] = G[V] = G$이므로 부등식은 $|\mathcal{C}_G| \le 0$이 되는데, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)에 의해 $|\mathcal{C}_G| \ge 1$이어서 늘 거짓입니다. 그래서 (1)은 $S \ne \emptyset$을 요구합니다. (2)에서는 $S = \emptyset$이면 $|\mathcal{C}_G| \le 1$, 곧 $G$가 연결 그래프라는 것이 되어 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (4)와 같은 말입니다.
:::

:::check[두 삼각형이 만나는 꼭짓점에 꼭짓점 하나를 더 매단 그래프에 해밀턴 경로가 있는가?]
예시 '꼭짓점 하나를 나눠 가진 두 삼각형'의 그래프에 꼭짓점 $6$과 변 $\{3, 6\}$을 더한 그래프를 생각합니다. 해밀턴 경로가 없습니다. 차수가 $1$인 꼭짓점은 $6$ 하나뿐이어서 (3)의 (ii)로는 걸러지지 않지만, $S = \{3\}$을 지우면 $G[\{1, 2, 4, 5, 6\}]$의 변은 $\{1, 2\}$와 $\{4, 5\}$뿐이어서 $\{1, 2\}$, $\{4, 5\}$, $\{6\}$이 연결 성분이고(예시와 같이 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)로), 그 개수 $3$이 $|S| + 1 = 2$보다 크므로 (2)에 어긋납니다.
:::
