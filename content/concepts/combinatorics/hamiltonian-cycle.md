---
title: 해밀턴 사이클과 해밀턴 경로
title_en: Hamiltonian Cycles and Paths
aliases: [해밀턴 사이클, 해밀턴 경로, 해밀턴 회로, Hamiltonian cycle, Hamiltonian path, Hamilton cycle, Hamilton path]
kind: definition
field: combinatorics
msc: ["05C45", "05C38"]
level: undergrad
summary: 그래프의 모든 꼭짓점을 지나는 경로를 해밀턴 경로, 모든 꼭짓점을 지나는 사이클을 해밀턴 사이클이라 한다. 해밀턴 경로의 길이는 꼭짓점의 개수보다 1 작고 해밀턴 사이클의 길이는 꼭짓점의 개수와 같으므로, 꼭짓점이 1개나 2개인 그래프에는 해밀턴 사이클이 없다. 해밀턴 사이클에서 마지막 변을 떼면 해밀턴 경로가 되고, 꼭짓점이 3개 이상이고 해밀턴 경로의 두 끝이 인접하면 해밀턴 사이클로 닫을 수 있으며, 해밀턴 경로가 있는 그래프는 연결 그래프이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, function-composition, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.3 Hamilton Cycles and Paths, 첫 두 문단과 Definition 5.3.1 과 그 뒤 문단, p.100; Figure 5.3.1, p.101; 5.5 Trees, Exercises 5.5 의 5번, p.108"
    checked: original
    note: "5.3 첫 문단은 도시를 모두 정확히 한 번씩 들르는 여행으로 문제를 소개하고, 그래프의 cycle 과 path 가 부분그래프라는 것을 다시 적으며, 고리는 Hamilton cycle 이나 path 에 쓰일 수 없고(꼭짓점이 하나인 그래프는 예외) 두 꼭짓점 사이의 변은 많아야 하나만 쓰일 수 있다고 적은 뒤 단순 그래프만 다룬다. Definition 5.3.1 은 그래프의 모든 꼭짓점을 정확히 한 번씩 쓰는 cycle 을 Hamilton cycle, path 를 Hamilton path 라 한다. 이 사이트는 경로와 사이클을 꼭짓점의 열(함수)로 정의하므로, 지나는 꼭짓점 전체의 집합이 V 라는 것으로 정의한다. 정의 뒤 문단은 Hamilton path 와 cycle 을 갖는 그래프의 좋은 특징짓기(good characterization)가 없다고 적고, Hamilton cycle 이 있으면 Hamilton path 도 있다고 적는다. (3)의 (i)이 뒤의 문장이다. Figure 5.3.1 의 왼쪽 그래프는 Hamilton path 는 있지만 Hamilton cycle 은 없는 그래프이고, 예시 '꼭짓점 넷인 경로 모양의 그래프'는 같은 종류의 예이다. 5.5 의 연습문제 5번(p.108)은 Hamilton path 를 갖는 나무가 어떤 것인지 묻는다. 예시 '꼭짓점 넷인 경로 모양의 그래프'의 그래프와 반례 '모든 꼭짓점을 지나지만 경로가 아닌 걸음'의 그래프는 둘 다 나무이고, 앞의 것에는 해밀턴 경로가 있고 뒤의 것에는 없다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.1 Basics, 첫 문단, p.63–64 (g.txt:2918–2933); Definition 2.14.1, Convention 2.14.2, p.64 (2934–2951); Example 2.14.3, p.65–66 (2955–3024); 2.10 Closed walks and cycles, Definition 2.10.1, p.47 (2191–2199); 2.6.2 Path and cycle graphs, Definition 2.6.2, p.29 (1356–1363); 2.14.4 Hypercubes, Theorem 2.14.9 의 증명 끝, p.73 (3375–3378)"
    checked: original
    note: "Definition 2.14.1 은 그래프의 각 꼭짓점을 정확히 한 번 담는 walk 를 Hamiltonian path 라 하고(그것이 path 라는 것은 명백하다고 적는다), cycle (v_0, …, v_k) 가운데 그래프의 각 꼭짓점이 v_0, …, v_{k−1} 에 정확히 한 번 나오는 것을 Hamiltonian cycle 이라 한다. 출처의 cycle 은 Definition 2.10.1 (b)에서 k ≥ 3 이고 w_0, …, w_{k−1} 이 서로 다른 닫힌 walk 이므로, 이 사이트의 정의와 같은 대상을 가리킨다. 정의 뒤 문장은 hamc 의 마지막 꼭짓점을 떼면 hamp 가 된다고 적는다. (3)의 (i)이 이것이다. Convention 2.14.2 는 줄임말 hamp, hamc 를 정한다. Example 2.14.3 은 여덟 그래프에 hamp 와 hamc 가 있는지 묻고, 연결이 아닌 그래프 D 에 대하여 연결 그래프만 hamp 를 가질 수 있다고 적는다. (4)가 이것이다. 그래프 B 와 C 는 hamp 는 있지만 hamc 는 없는 예이고, 예시 '꼭짓점 넷인 경로 모양의 그래프'는 같은 종류의 예이다. 2.14.1 의 첫 문단은 모든 꼭짓점을 담는 닫힌 walk 가 있는 것은 정확히 그래프가 연결일 때라고 적고, 'path' 나 'cycle' 로 바꾸면 물음이 어려워진다고 적는다. 반례 '모든 꼭짓점을 지나지만 경로가 아닌 걸음'은 이 차이를 보이는 예이다. 예시 '꼭짓점 넷인 경로 모양의 그래프'의 그래프는 Definition 2.6.2 의 path graph P_4 이다. Theorem 2.14.9 의 증명 끝은 두 끝이 인접한 hamp 의 끝에 시작점을 다시 붙여 hamc 를 만든다. (3)의 (ii)가 이 단계이다."
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, 소절 Hamilton Paths, source/sec_gt-paths.ptx:473–566; 2.4 Additional Exercises 3번 (source/exercises/gt-paths.ptx:94–147), 6번 (170–179), 9번 (230–264)"
    checked: original
    note: "소절 Hamilton Paths 의 480 은 모든 꼭짓점을 정확히 한 번 방문하는 path 를 Hamilton path(또는 Hamiltonian path)라 하고, 시작과 끝이 같은 Hamilton path 를 Hamilton cycle 이라 부른다고 적는다. 이 사이트는 해밀턴 사이클을 사이클로 정의하고, 그 0 부터 n − 1 까지의 부분이 해밀턴 경로라는 것을 (3)의 (i)로 진술한다. 예(483–552)는 피터슨 그래프의 Hamilton path 를 보이고, K_5 의 각 꼭짓점에 꼭짓점 하나씩을 매단 그래프에는 바깥 꼭짓점 하나를 방문하는 순간 막히므로 Hamilton path 가 없다고 적는다. 반례 '모든 꼭짓점을 지나지만 경로가 아닌 걸음'의 그래프(꼭짓점 하나에 셋이 매달린 것)에 해밀턴 경로가 없다는 논증은 같은 발상이다. 554–566 은 Hamilton path 가 있는지 판정하는 간단한 방법이 알려져 있지 않고 이 문제가 NP-complete 라고 적는다. Additional Exercises 6번은 K_n 에 Hamilton path 와 Hamilton cycle 이 있는 n 을 묻고, 확인 질문 'K₂ 에 해밀턴 사이클이 있는가?'는 그 n = 2, n = 1 경우이다. 3번의 둘째 물음(집의 방을 모두 한 번씩 들르는 여행)과 9번(모든 학생이 두 친구 사이에 앉도록 둥근 탁자에 앉히기)은 각각 해밀턴 경로와 해밀턴 사이클이 있는지를 묻는 것과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 부분그래프, 생성 부분그래프, $G + e$는 [[subgraph|부분그래프]]의 것이고, 동형사상은 [[graph-isomorphism|그래프의 동형]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 지나는 꼭짓점과 변, 경로, 거꾸로 간 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클과 시작점을 옮긴 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다.

**해밀턴 경로와 해밀턴 사이클.** $G = (V, E)$가 그래프라 하자. $G$의 경로 $p$가 $G$의 **해밀턴 경로**(Hamiltonian path)인 것은 정확히 $p$가 지나는 꼭짓점 전체의 집합이 $V$일 때이다. $G$의 사이클 $c$가 $G$의 **해밀턴 사이클**(Hamiltonian cycle)인 것은 정확히 $c$가 지나는 꼭짓점 전체의 집합이 $V$일 때이다. 사이클의 길이는 $3$ 이상이다. 선형대수의 케일리–해밀턴 정리의 "해밀턴"과는 관계가 없는 이름이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (해밀턴 경로의 길이) $p$가 $G$의 길이 $k$인 경로이면, $p$가 해밀턴 경로인 것은 정확히 $k = n - 1$일 때이다.
2. (해밀턴 사이클의 길이) $c$가 $G$의 길이 $k$인 사이클이면, $c$가 해밀턴 사이클인 것은 정확히 $k = n$일 때이다. 따라서 $G$에 해밀턴 사이클이 있으면 $n \ge 3$이다.
3. (경로와 사이클 사이)
   - (i) $c$가 $G$의 해밀턴 사이클이면 $c$의 $0$부터 $n - 1$까지의 부분은 $c(0)$에서 $c(n - 1)$로 가는 $G$의 해밀턴 경로이고, $\{c(n - 1), c(0)\} \in E$이다. 특히 해밀턴 사이클이 있는 그래프에는 해밀턴 경로가 있다.
   - (ii) 거꾸로 $n \ge 3$이고 $p$가 $u$에서 $v$로 가는 $G$의 해밀턴 경로이며 $\{v, u\} \in E$이면, $0 \le i \le n - 1$에서 값이 $p(i)$이고 $n$에서 값이 $u$인 함수 $\{0, \dots, n\} \to V$는 $G$의 해밀턴 사이클이다.
   - (iii) $c$가 $G$의 해밀턴 사이클이고 $v \in V$이면, 시작점이 $v$인 $G$의 해밀턴 사이클이 있다. 또 $c$가 지나는 변 $d$마다, 마지막 변 $\{c'(n - 1), c'(n)\}$이 $d$인 $G$의 해밀턴 사이클 $c'$이 있다.
4. (연결) $G$에 해밀턴 경로가 있으면 $G$는 연결 그래프이다. 따라서 해밀턴 사이클이 있는 그래프도 연결 그래프이다.
5. (꼭짓점이 $1$개나 $2$개인 그래프)
   - (i) $n = 1$이고 $V = \{a\}$이면 $0$에서의 값이 $a$인 길이 $0$인 경로가 $G$의 해밀턴 경로이고, $G$에는 사이클이 없으므로 해밀턴 사이클도 없다.
   - (ii) $n = 2$이고 $V = \{a, b\}$이면, $G$에 해밀턴 경로가 있는 것은 정확히 $\{a, b\} \in E$일 때이고, $G$에는 사이클이 없으므로 해밀턴 사이클도 없다.
6. (부분그래프와 동형사상)
   - (i) $H$가 $G$의 생성 부분그래프이면 $H$의 해밀턴 경로는 $G$의 해밀턴 경로이고, $H$의 해밀턴 사이클은 $G$의 해밀턴 사이클이다. 특히 $e$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$이면 $G$의 해밀턴 경로와 해밀턴 사이클은 $G + e$의 해밀턴 경로와 해밀턴 사이클이다.
   - (ii) $f : V \to V'$이 $G$에서 그래프 $G' = (V', E')$으로의 동형사상이고 $p$가 $G$의 해밀턴 경로이면 $f \circ p$는 $G'$의 해밀턴 경로이고, $c$가 $G$의 해밀턴 사이클이면 $f \circ c$는 $G'$의 해밀턴 사이클이다. 따라서 동형인 두 그래프 가운데 하나에 해밀턴 경로(해밀턴 사이클)가 있는 것은 정확히 다른 하나에 해밀턴 경로(해밀턴 사이클)가 있을 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; subgraphs, spanning subgraphs and $G + e$ are as in the entry on subgraphs; isomorphisms are as in the entry on graph isomorphism. $\{0, \dots, k\}$, walks, lengths, the vertices and edges a walk passes through, paths, reverses and parts of walks are as in the entry on walks and paths in a graph; being joined and connected graphs are as in the entry on connected graphs and components; cycles and cycles with a shifted starting point are as in the entry on cycles in a graph.

**Hamiltonian paths and cycles.** Let $G = (V, E)$ be a graph. A path $p$ of $G$ is a **Hamiltonian path** of $G$ if the set of all vertices it passes through is $V$. A cycle $c$ of $G$ is a **Hamiltonian cycle** of $G$ if the set of all vertices it passes through is $V$. Cycles have length at least $3$. The name has nothing to do with the "Hamilton" of the Cayley–Hamilton theorem of linear algebra.

The following hold. Below, $G = (V, E)$ is a graph and $n = |V|$.

1. (Length of a Hamiltonian path) If $p$ is a path of $G$ of length $k$, then $p$ is a Hamiltonian path if and only if $k = n - 1$.
2. (Length of a Hamiltonian cycle) If $c$ is a cycle of $G$ of length $k$, then $c$ is a Hamiltonian cycle if and only if $k = n$. Hence if $G$ has a Hamiltonian cycle, then $n \ge 3$.
3. (Between paths and cycles)
   - (i) If $c$ is a Hamiltonian cycle of $G$, then the part of $c$ from $0$ to $n - 1$ is a Hamiltonian path of $G$ from $c(0)$ to $c(n - 1)$, and $\{c(n - 1), c(0)\} \in E$. In particular, a graph with a Hamiltonian cycle has a Hamiltonian path.
   - (ii) Conversely, if $n \ge 3$, $p$ is a Hamiltonian path of $G$ from $u$ to $v$ and $\{v, u\} \in E$, then the function $\{0, \dots, n\} \to V$ taking the value $p(i)$ for $0 \le i \le n - 1$ and the value $u$ at $n$ is a Hamiltonian cycle of $G$.
   - (iii) If $c$ is a Hamiltonian cycle of $G$ and $v \in V$, then $G$ has a Hamiltonian cycle starting at $v$. Moreover, for each edge $d$ that $c$ passes through, $G$ has a Hamiltonian cycle $c'$ whose last edge $\{c'(n - 1), c'(n)\}$ is $d$.
4. (Connectedness) If $G$ has a Hamiltonian path, then $G$ is connected. Hence a graph with a Hamiltonian cycle is connected too.
5. (Graphs with one or two vertices)
   - (i) If $n = 1$ and $V = \{a\}$, then the path of length $0$ with value $a$ at $0$ is a Hamiltonian path of $G$, and $G$ has no cycle, hence no Hamiltonian cycle.
   - (ii) If $n = 2$ and $V = \{a, b\}$, then $G$ has a Hamiltonian path if and only if $\{a, b\} \in E$, and $G$ has no cycle, hence no Hamiltonian cycle.
6. (Subgraphs and isomorphisms)
   - (i) If $H$ is a spanning subgraph of $G$, then Hamiltonian paths of $H$ are Hamiltonian paths of $G$, and Hamiltonian cycles of $H$ are Hamiltonian cycles of $G$. In particular, if $e$ is a two-element subset of $V$ with $e \notin E$, then Hamiltonian paths and cycles of $G$ are Hamiltonian paths and cycles of $G + e$.
   - (ii) If $f : V \to V'$ is an isomorphism from $G$ to a graph $G' = (V', E')$ and $p$ is a Hamiltonian path of $G$, then $f \circ p$ is a Hamiltonian path of $G'$; if $c$ is a Hamiltonian cycle of $G$, then $f \circ c$ is a Hamiltonian cycle of $G'$. Hence one of two isomorphic graphs has a Hamiltonian path (cycle) if and only if the other does.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

여러 도시를 잇는 도로망에서 모든 도시를 꼭 한 번씩 들르는 여행을 생각해 봅시다. 도시를 꼭짓점, 도로를 변으로 두면, 출발한 도시로 돌아오지 않아도 되는 여행이 해밀턴 경로이고 돌아와야 하는 여행이 해밀턴 사이클입니다. 오일러 회로가 "모든 변을 한 번씩"이었다면 해밀턴 사이클은 "모든 꼭짓점을 한 번씩"입니다.

경로는 같은 꼭짓점을 두 번 지나지 않으므로, 꼭짓점 $n$개를 모두 지나는 경로는 꼭짓점을 정확히 $n$개 늘어놓은 것이고 변은 $n - 1$개 지납니다((1)). 사이클은 마지막에 처음 꼭짓점으로 돌아오는 변이 하나 더 있어서 길이가 $n$입니다((2)). 사이클은 길이가 $3$ 이상이므로 꼭짓점이 $1$개나 $2$개인 그래프에는 해밀턴 사이클이 없습니다. 꼭짓점이 $2$개이고 둘이 인접하더라도 그 변을 갔다가 되돌아오는 걸음은 길이가 $2$여서 사이클이 아니고, 길이가 $3$ 이상인 닫힌 걸음은 같은 꼭짓점을 두 번 지나므로 역시 사이클이 아닙니다((5)).

해밀턴 사이클에서 마지막 변 하나를 떼면 해밀턴 경로가 남고, 꼭짓점이 $3$개 이상일 때 해밀턴 경로의 두 끝이 인접하면 그 변으로 닫아 해밀턴 사이클을 얻습니다((3)). Guichard 는 오일러 회로의 문제와 달리 해밀턴 경로와 해밀턴 사이클을 갖는 그래프에는 좋은 특징짓기(good characterization)가 없다고 적습니다. 이 단원의 다음 항목들은 해밀턴 사이클이 있으려면 꼭 성립해야 하는 조건과, 변이 충분히 많으면 해밀턴 사이클이 있다는 오레 정리와 디랙 정리를 다룹니다.

## 증명

:::idea
(1)과 (2)는 경로가 지나는 꼭짓점이 $k + 1$개이고 사이클이 지나는 꼭짓점이 $k$개라는 것을 $V$의 원소의 개수와 비교한다. (3)–(6)은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]와 [[cycle-in-a-graph|그래프의 사이클]]의 진술에 지나는 꼭짓점의 집합이 $V$라는 조건을 덧붙인 것이다.
:::

:::hint
(4)에서 두 꼭짓점은 해밀턴 경로 $p$ 위의 $p(i)$와 $p(j)$입니다. $i \le j$이면 $p$의 $i$부터 $j$까지의 부분이 그 둘을 잇습니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "사이클의 (n)"은 [[cycle-in-a-graph|그래프의 사이클]]의 (n)을 뜻한다.

**(1)의 증명.** $P$를 $p$가 지나는 꼭짓점 전체의 집합이라 하자. 걸음의 (4)에 의해 $P$는 원소를 $k + 1$개 갖고, $P \subseteq V$이다. $p$가 해밀턴 경로이면 $P = V$이므로 [[number-of-elements-is-unique]]에 의해 $k + 1 = n$, 곧 $k = n - 1$이다. 거꾸로 $k = n - 1$이면 $P$는 $V$의 부분집합이면서 원소를 $n$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $P = V$이다.

**(2)의 증명.** 사이클의 (1)에 의해 $c$가 지나는 꼭짓점 전체의 집합은 원소를 $k$개 갖는 $V$의 부분집합이다. (1)의 증명과 같이 이 집합이 $V$인 것은 정확히 $k = n$일 때이다. 해밀턴 사이클이 있으면 그 길이 $n$은 사이클의 길이이므로 $3$ 이상이다.

**(3)의 증명.** (i) (2)에 의해 $c$의 길이는 $n$이다. 사이클의 (4)의 (i)에 의해 $c$의 $0$부터 $n - 1$까지의 부분은 $c(0)$에서 $c(n - 1)$로 가는 길이 $n - 1$인 경로이고 $\{c(n - 1), c(0)\} \in E$이다. 이 경로는 $G$의 길이 $n - 1$인 경로이므로 (1)에 의해 해밀턴 경로이다.

(ii) (1)에 의해 $p$의 길이는 $n - 1$이고, $n \ge 3$이므로 (Z7)에 의해 $n - 1 \ge 2$이다. 사이클의 (4)의 (ii)에 의해 주어진 함수는 길이 $n$인 사이클이므로 (2)에 의해 해밀턴 사이클이다.

(iii) (2)에 의해 $c$의 길이는 $n$이다. 사이클의 (1)에 의해 $c$가 지나는 꼭짓점은 $c(0), \dots, c(n - 1)$이므로 $v = c(s)$인 $s \in \{0, \dots, n - 1\}$이 있다. 사이클의 (3)의 (i)과 (iii)에 의해 $c$의 시작점을 $c(s) = v$로 옮긴 사이클은 길이 $n$인 사이클이고 지나는 꼭짓점이 $c$의 것, 곧 $V$이므로 해밀턴 사이클이다. 뒤의 주장은 사이클의 (3)의 (iii)이 주는 사이클 $c'$이 길이 $n$이고 지나는 꼭짓점이 $c$의 것과 같다는 것이다.

**(4)의 증명.** $p$를 해밀턴 경로라 하면 (1)에 의해 그 길이는 $n - 1$이다. $x, y \in V$라 하자. $p$가 지나는 꼭짓점 전체가 $V$이므로 $x = p(i)$, $y = p(j)$인 $i, j \in \{0, \dots, n - 1\}$이 있다. (Z5)에 의해 $i \le j$이거나 $j < i$이다. $i \le j$이면 걸음의 (2)의 (iii)에 의해 $p$의 $i$부터 $j$까지의 부분은 $x$에서 $y$로 가는 걸음이다. $j < i$이면 같은 방법으로 $y$에서 $x$로 가는 걸음이 있고, 걸음의 (2)의 (i)에 의해 그것을 거꾸로 간 걸음은 $x$에서 $y$로 가는 걸음이다. 따라서 $x$와 $y$는 $G$에서 이어져 있고 $G$는 연결 그래프이다. 해밀턴 사이클이 있으면 (3)의 (i)에 의해 해밀턴 경로가 있으므로 $G$는 연결 그래프이다.

**(5)의 증명.** (i) 걸음의 (1)의 (ii)에 의해 주어진 함수는 길이 $0$인 경로이고, 지나는 꼭짓점 전체의 집합은 $\{a\} = V$이므로 해밀턴 경로이다. 사이클의 (1)에 의해 길이 $k$인 사이클이 있으면 $k \le n$인데, 사이클의 길이는 $3$ 이상이고 $n \le 2$이므로 (Z6)에 의해 $3 \le 2$인데, (L3)에 의해 $2 < 3$이므로 (L1)에 어긋난다. 따라서 $n \le 2$이면 $G$에는 사이클이 없다.

(ii) 사이클이 없다는 것은 (i)의 증명에서 보였다. (1)에 의해 해밀턴 경로는 정확히 길이 $1$인 경로이다. $\{a, b\} \in E$이면 걸음의 (1)의 (iii)에 의해 $a$에서 $b$로 가는 길이 $1$인 걸음이 있고, $0$과 $1$에서의 값 $a$와 $b$가 다르므로 이것은 단사인 걸음, 곧 길이 $1$인 경로이다. 거꾸로 길이 $1$인 경로 $p$가 있으면 $\{p(0), p(1)\} \in E$이고 $p(0) \ne p(1)$이므로 $\{p(0), p(1)\} = \{a, b\}$이다. 따라서 $\{a, b\} \in E$이다.

**(6)의 증명.** (i) 걸음의 (5)의 (i)과 사이클의 (7)에 의해 $H$의 경로와 사이클은 $G$의 경로와 사이클이고, 지나는 꼭짓점은 같은 함수의 상이므로 바뀌지 않는다. $H$의 꼭짓점 집합은 $V$이므로 $H$의 해밀턴 경로와 해밀턴 사이클은 $G$의 해밀턴 경로와 해밀턴 사이클이다. [[subgraph|부분그래프]]의 (2)의 (ii)에 의해 $G$는 $G + e$의 생성 부분그래프이므로 뒤의 주장은 앞의 주장의 한 경우이다.

(ii) 걸음의 (5)의 (ii)와 사이클의 (7)에 의해 $f \circ p$는 $G'$의 경로이고 $f \circ c$는 $G'$의 사이클이다. 동형사상은 전단사이므로 $f \circ p$가 지나는 꼭짓점 전체의 집합은 $f(V) = V'$이고, $f \circ c$의 것도 그렇다. 따라서 둘은 해밀턴 경로와 해밀턴 사이클이다. [[graph-isomorphism|그래프의 동형]]의 (3)의 (ii)에 의해 동형사상의 역함수는 $G'$에서 $G$로의 동형사상이므로, 같은 논증을 거꾸로 하면 뒤의 주장이 나온다.
:::

## 예시와 반례

:::example[꼭짓점 넷인 경로 모양의 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}\}$인 그래프 $G$를 생각합시다. $p(t) = t + 1$($0 \le t \le 3$)로 정한 함수 $p$는 길이 $3 = |V| - 1$인 경로이므로 (1)에 의해 해밀턴 경로입니다. 그러나 $G$에는 해밀턴 사이클이 없습니다. 해밀턴 사이클 $c$가 있다면 (2)에 의해 길이가 $4$이고, $c$가 지나는 변 전체의 집합을 $F$라 하면 [[cycle-in-a-graph|그래프의 사이클]]의 (2)에 의해 생성 부분그래프 $(V, F)$에서 꼭짓점 $1$의 차수가 $2$입니다. 그런데 [[subgraph|부분그래프]]의 (4)의 (i)에 의해 그 차수는 $\deg_G(1) = 1$ 이하여야 하므로 어긋납니다. 두 끝 $1$과 $4$가 인접하지 않아서 (3)의 (ii)처럼 닫을 수 없습니다.
:::

:::example[삼각형]
$K_3$에서 $c(0) = 1$, $c(1) = 2$, $c(2) = 3$, $c(3) = 1$로 정한 함수 $c$는 길이 $3$인 사이클이고 지나는 꼭짓점이 $\{1, 2, 3\}$이므로 해밀턴 사이클입니다. (3)의 (i)대로 그 $0$부터 $2$까지의 부분 $1, 2, 3$은 해밀턴 경로이고, 두 끝 $1$과 $3$은 인접합니다.
:::

:::counterexample[모든 꼭짓점을 지나지만 경로가 아닌 걸음]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}\}$인 그래프 $G$(꼭짓점 $1$에 나머지 셋이 매달린 모양)에서 $w(0) = 2$, $w(1) = 1$, $w(2) = 3$, $w(3) = 1$, $w(4) = 4$로 정한 걸음 $w$는 모든 꼭짓점을 지나지만 꼭짓점 $1$을 두 번 지나므로 경로가 아닙니다. 이 $G$에는 해밀턴 경로가 없습니다. 해밀턴 경로 $p$가 있다면 (1)에 의해 길이가 $3$이고, $p(1)$과 $p(2)$는 각각 경로 위의 두 꼭짓점과 인접합니다($p(1)$은 $p(0)$, $p(2)$와, $p(2)$는 $p(1)$, $p(3)$과). $p$는 단사이므로 이 두 이웃은 서로 다르고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\deg_G(p(1)) \ge 2$이고 $\deg_G(p(2)) \ge 2$입니다. 그런데 차수가 $2$ 이상인 꼭짓점은 $1$ 하나뿐이므로 $p(1) = 1 = p(2)$가 되어 $p$가 단사라는 것에 어긋납니다. 이 $G$처럼 모든 꼭짓점을 지나는 걸음이 있어도 해밀턴 경로는 없을 수 있습니다.
:::

## 확인 질문

:::check[꼭짓점이 n개인 그래프의 해밀턴 사이클은 변을 몇 개 지나는가?]
$n$개입니다. (2)에 의해 해밀턴 사이클의 길이는 $n$이고, [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 길이 $n$인 사이클은 변을 $n$개 지납니다. 해밀턴 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)에 의해 변을 $n - 1$개 지납니다.
:::

:::check[K₂ 에 해밀턴 사이클이 있는가?]
없습니다. $K_2$는 꼭짓점이 $2$개이므로 (5)의 (ii)에 의해 사이클이 없습니다. $K_2$의 두 꼭짓점은 인접하므로 해밀턴 경로는 있습니다. 꼭짓점이 $1$개인 $K_1$에는 길이 $0$인 해밀턴 경로가 있고 해밀턴 사이클은 없습니다.
:::
