---
title: 최대 매칭과 증가 경로
title_en: Maximum Matchings and Augmenting Paths
aliases: [최대 매칭, 극대 매칭, 매칭의 크기, 매칭이 덮는 꼭짓점, 교대 경로, 증가 경로, 대칭차, maximum matching, maximal matching, alternating path, augmenting path, symmetric difference]
kind: definition
field: combinatorics
msc: ["05C70"]
level: undergrad
summary: 매칭의 변의 개수를 크기라 하고, 크기가 가장 큰 매칭을 최대 매칭, 변을 하나 더 넣을 수 없는 매칭을 극대 매칭이라 한다. 최대 매칭은 늘 있고 극대 매칭이지만, 거꾸로는 성립하지 않는다. 매칭 M 이 덮는 꼭짓점은 정확히 2|M| 개이다. M 밖의 변과 M 의 변이 번갈아 나오는 경로를 M-교대 경로, 두 끝이 M 으로 덮이지 않은 길이 1 이상의 M-교대 경로를 M-증가 경로라 하며, 증가 경로의 길이는 홀수이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, counting-by-fibres, prime-number, well-ordering-principle, even-and-odd, graph, walk-and-path-in-a-graph, bipartite-graph, matching-and-hall-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.1 Introduction, Definition 8.1.1, Example 8.1.5 (c), Example 8.1.6, p.337–340 (g.txt:16300–16460); 8.10 Further exercises on matchings, Exercise 8.8, p.367 (g.txt:17740–17754); 10.4절 각주 164, p.443 (g.txt:21561–21565)"
    checked: original
    note: "Definition 8.1.1 은 공통인 끝점을 갖는 서로 다른 두 변이 없는 변의 부분집합을 matching 이라 하고, M-edge 의 끝점인 꼭짓점을 matched in M(또는 saturated in M)이라 하며, 그런 M-edge 가 하나뿐이라고 적는다. 이 사이트의 'M 이 v 를 덮는다'가 matched in M 이다(이 사이트는 '홀의 정리' 항목에서 이미 'A 를 덮는다'를 썼다). 출처는 모든 꼭짓점이 matched 인 매칭을 perfect, A 의 모든 꼭짓점이 matched 인 매칭을 A-complete 라 한다. Example 8.1.5 (c)는 매칭의 각 변이 꼭짓점을 정확히 2 개 덮으므로 꼭짓점이 홀수 개인 그래프에는 완전 매칭이 없다고 적고, Example 8.1.6 은 그 예의 그래프가 루프가 없으므로 '어느 매칭 M 도 정확히 2·|M| 개의 꼭짓점을 matched 로 만든다'고 적는다. (2)와 같은 내용이고, 예시 '완전그래프 $K_3$의 매칭'은 같은 발상이다. Example 8.1.6 은 다섯 꼭짓점의 사이클에 두 꼭짓점을 매단 그래프에서 매칭 {12, 34} 가 변을 더할 수 없지만 크기 3 인 매칭 {12, 37, 45} 가 있다는 것을 보이고, 이어지는 문단은 변을 더할 수 없을 때까지 더하는 것만으로는 maximum-size 매칭을 얻지 못할 수 있다고 적는다. 반례 '극대 매칭이지만 최대 매칭이 아닌 것'은 같은 발상이다. 출처는 이 둘을 maximum-size 와 non-improvable 로 부르고, 이 사이트는 최대 매칭과 극대 매칭으로 부른다. Exercise 8.8 은 길이 k 가 홀수이고 짝수 번째 변이 M 에, 홀수 번째 변이 E∖M 에 있으며 시작점과 끝점이 matched 가 아닌 경로를 augmenting path for M 이라 정의한다. 이 사이트의 M-증가 경로는 교대 조건을 길이 k 의 홀짝과 떼어 정의하고, 길이가 홀수라는 것을 (3)의 (ii)로 증명한다. Exercise 8.8 의 힌트는 대칭차를 (M ∪ M′)∖(M ∩ M′) 로 적고, 10.4절 각주 164 는 기호 X △ Y 를 (X ∪ Y)∖(X ∩ Y) = (X∖Y) ∪ (Y∖X) 로 정의한다. (4)의 (i)과 같은 식이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.5 Matchings, 첫 문단 (p.84, cgt.txt:3985–4008), maximal matching 의 문단과 Figure 4.5.2, Definition 4.5.1 과 Figure 4.5.3 (p.85, cgt.txt:4014–4043)"
    checked: original
    note: "4.5절 첫 문단은 끝점을 공유하지 않는 변들의 모임을 이분 그래프가 아닌 그래프에서도 matching 이라 부르고, maximum matching 의 크기를 sdr 의 최대 크기로 구할 수 있다고 적는다. p.85 는 변을 하나 더하는 것만으로는 더 크게 만들 수 없는 매칭을 maximal matching 이라 부르고, 끝점을 공유하지 않는 변을 더할 수 없을 때까지 고르면 얻는다고 적는다. 이 사이트의 극대 매칭과 같은 뜻이고, (1)의 (iii)의 판정은 이 문단의 '더할 수 없을 때까지'를 'M 이 덮지 않는 꼭짓점 둘을 잇는 변이 없다'로 바꾼 것이다. Definition 4.5.1 은 꼭짓점의 열 v₁, w₁, …, v_k, w_k 에서 v₁ 과 w_k 에 M 의 변이 붙어 있지 않고 v_i 와 w_i 는 M 밖의 변으로, w_i 와 v_{i+1} 은 M 의 변으로 이어진 것을 alternating chain 이라 한다. 출처의 정의는 꼭짓점을 2k 개 늘어놓아 길이 2k − 1 이 홀수가 되게 하고, 열의 꼭짓점이 서로 다르다는 것을 따로 적지 않는다. 이 사이트의 M-증가 경로는 경로(단사인 걸음)로 정의하므로 같은 꼭짓점을 두 번 지나지 않는다. Figure 4.5.2 의 maximal matching 에 Figure 4.5.3 의 alternating chain 이 있다는 것은 반례 '극대 매칭이지만 최대 매칭이 아닌 것'과 같은 발상이다."
  - ref: levin-discrete-mathematics
    loc: "2.7 Matching in Bipartite Graphs, Additional Exercises 2번 (source/exercises/gt-matchings.ptx:121–163), 3번 (165–236), 6번 (338–371)"
    checked: original
    note: "Additional Exercises 2번은 어느 꼭짓점도 두 변 이상에 속하지 않는 변들의 집합을 partial matching 이라 하고(이 사이트의 매칭), 친구가 '쓰지 않은 변은 모두 이미 짝지어진 꼭짓점에 붙어 있으므로 변을 더할 수 없다'며 가장 큰 partial matching 을 찾았다고 하는 주장이 맞는지 묻는다. (1)의 (iii)이 그 주장이 말하는 조건(극대 매칭)이고, 반례 '극대 매칭이지만 최대 매칭이 아닌 것'과 같은 물음이다. 3번은 매칭에 든 변과 들지 않은 변이 번갈아 나오는 이웃한 변의 열(같은 변을 두 번 쓰지 않는다)을 alternating path 라 하고, 매칭에 들지 않은 변으로 시작하고 끝나는 alternating path 를 augmenting path 라 한다. 출처의 augmenting path 의 정의는 두 끝이 짝지어지지 않았다는 조건을 적지 않는다. 3번 첫 문장은 partial matching 이 가장 큰지 보려고 alternating path 를 만든다고 하면서 그것을 maximal 이라 부른다. 이 사이트는 크기가 가장 큰 것을 최대 매칭이라 하고 극대 매칭과 나눈다. 이 사이트의 M-교대 경로는 첫 변이 M 밖에 있어야 하는 경로로 정의하고, M-증가 경로는 두 끝이 M 으로 덮이지 않는 것까지 요구한다. 6번은 이분 그래프가 아닌 그래프의 matching(이 절에서는 모든 꼭짓점을 덮는 것)을 다루며, 완전그래프 K_n 에 matching 이 있는 n 을 묻고 matching 이 있으면 |V| 가 짝수임을 증명하라고 한다. (2)의 마지막 문장과 같은 내용이고, 예시 '완전그래프 $K_3$의 매칭'은 같은 물음의 n = 3 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(교대 경로 정의와 (3)(iv) 대조, E = ∅ 경계, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 이분할은 [[bipartite-graph|이분 그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 경로, 거꾸로 간 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 매칭, "$M$이 $A$를 덮는다", 완전 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 짝수와 홀수는 [[even-and-odd]]의 것이다.

**매칭의 크기, 최대 매칭, 극대 매칭.** $G = (V, E)$가 그래프이고 $M$이 $G$의 매칭이라 하자. $M$은 유한집합 $E$의 부분집합이므로 유한집합이고, 그 원소의 개수 $|M|$을 $M$의 **크기**(size)라 한다. $G$의 모든 매칭 $N$에서 $|N| \le |M|$이면 $M$을 $G$의 **최대 매칭**(maximum matching)이라 한다. $M \cup \{e\}$가 매칭인 $e \in E - M$이 없으면 $M$을 $G$의 **극대 매칭**(maximal matching)이라 한다.

**매칭이 덮는 꼭짓점.** $M$이 $G$의 매칭이고 $v \in V$일 때, $v$가 $M$의 어떤 변에 속하면 $M$이 $v$를 **덮는다**(covers $v$)고 하고, 그렇지 않으면 $M$이 $v$를 덮지 않는다고 한다. $M$이 덮는 꼭짓점 전체의 집합, 곧 $M$의 어떤 변에 속하는 꼭짓점 전체의 집합을 $V_M$으로 쓴다. 정의에 의해, $(A, B)$가 $G$의 이분할일 때 $M$이 $A$를 덮는 것은 정확히 $A \subseteq V_M$일 때이고, $M$이 완전 매칭인 것은 정확히 $V_M = V$일 때이다.

**교대 경로와 증가 경로.** $M$이 $G$의 매칭이고 $p$가 $G$의 길이 $k$인 경로라 하자($k \ge 0$). $1 \le i \le k$인 모든 정수 $i$에서
$$
\begin{aligned}
&\{p(i - 1), p(i)\} \in M\text{인 것은} \\
&\quad \text{정확히 } i\text{가 짝수일 때}
\end{aligned}
$$
이면 $p$를 **$M$-교대 경로**($M$-alternating path)라 한다. 곧 $p$가 지나는 첫째 변은 $M$에 없고, 그 뒤로 $M$에 있는 변과 없는 변이 번갈아 나온다. $M$-교대 경로 $p$의 길이 $k$가 $1$ 이상이고 $M$이 $p(0)$도 $p(k)$도 덮지 않으면 $p$를 **$M$-증가 경로**($M$-augmenting path)라 한다.

**대칭차.** 두 집합 $X$, $Y$에 대하여
$$
X \mathbin{\triangle} Y = (X - Y) \cup (Y - X)
$$
를 $X$와 $Y$의 **대칭차**(symmetric difference)라 한다. 최대 차수 $\Delta(G)$와 다른 기호이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (최대 매칭과 극대 매칭)
   - (i) $\emptyset$은 $G$의 매칭이고, 매칭의 부분집합은 매칭이다. 매칭 $M$에서 $|M| \le |E|$이다.
   - (ii) $G$의 최대 매칭이 있다. $M$과 $M'$이 최대 매칭이면 $|M| = |M'|$이다.
   - (iii) 매칭 $M$이 극대 매칭인 것은 정확히 모든 $e \in E$에서 $e \cap V_M \ne \emptyset$일 때, 곧 $M$이 덮지 않는 두 꼭짓점을 잇는 변이 없을 때이다.
   - (iv) 최대 매칭은 극대 매칭이다.
2. (덮이는 꼭짓점의 개수) $M$이 $G$의 매칭이면 $V_M$은 원소를 $2|M|$개 갖는다. 따라서 $2|M| \le |V|$이고, $G$에 완전 매칭이 있으면 $|V|$는 짝수이다.
3. (교대 경로와 증가 경로) $M$이 $G$의 매칭이고 $p$가 길이 $k$인 $M$-교대 경로라 하자.
   - (i) $0 \le t \le k$인 정수 $t$에 대하여 $p$의 $0$부터 $t$까지의 부분은 길이 $t$인 $M$-교대 경로이다. 길이가 $0$인 경로는 모두 $M$-교대 경로이다.
   - (ii) $p$가 $M$-증가 경로이면 $k$는 홀수이고, 첫째 변 $\{p(0), p(1)\}$과 마지막 변 $\{p(k - 1), p(k)\}$는 $M$에 없다. $1 \le t \le k - 1$인 정수 $t$에서 $M$은 $p(t)$를 덮는다.
   - (iii) $p$가 $M$-증가 경로이면 $p$를 거꾸로 간 경로도 $M$-증가 경로이다.
   - (iv) (한 꼭짓점 늘이기) $y \in V$가 $p(0), \dots, p(k)$ 가운데 어느 것과도 다르고 $\{p(k), y\} \in E$이며, $\{p(k), y\} \in M$인 것이 정확히 $k + 1$이 짝수일 때라 하자. 그러면 $0 \le i \le k$에서 값이 $p(i)$이고 $k + 1$에서 값이 $y$인 함수 $\{0, \dots, k + 1\} \to V$는 길이 $k + 1$인 $M$-교대 경로이다.
4. (대칭차) $X$, $Y$가 집합이라 하자.
   - (i) $X \mathbin{\triangle} Y = Y \mathbin{\triangle} X = (X \cup Y) - (X \cap Y)$이다. 곧 대상 $z$가 $X \mathbin{\triangle} Y$에 속하는 것은 정확히 $z$가 $X$와 $Y$ 가운데 하나에만 속할 때이다. $X \mathbin{\triangle} \emptyset = X$이다.
   - (ii) $X$, $Y$가 유한집합이면 $X \mathbin{\triangle} Y$는 유한집합이고
     $$
     \begin{aligned}
     |X \mathbin{\triangle} Y| &= |X - Y| \\
     &\quad + |Y - X|
     \end{aligned}
     $$
     이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; bipartitions are as in the entry on bipartite graphs. $\{0, \dots, k\}$, walks, lengths, paths, reverses and parts of walks are as in the entry on walks and paths in a graph; matchings, "$M$ covers $A$" and perfect matchings are as in the entry on matchings and Hall's theorem. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements, and even and odd integers are as in the entry on even and odd integers.

**Size of a matching; maximum and maximal matchings.** Let $G = (V, E)$ be a graph and $M$ a matching of $G$. Since $M$ is a subset of the finite set $E$, it is finite, and the number $|M|$ of its elements is called the **size** of $M$. If $|N| \le |M|$ for every matching $N$ of $G$, then $M$ is called a **maximum matching** of $G$. If there is no $e \in E - M$ for which $M \cup \{e\}$ is a matching, then $M$ is called a **maximal matching** of $G$.

**Vertices covered by a matching.** Let $M$ be a matching of $G$ and $v \in V$. If $v$ belongs to some edge of $M$, we say that $M$ **covers** $v$; otherwise $M$ does not cover $v$. The set of vertices covered by $M$, that is, the set of vertices belonging to some edge of $M$, is written $V_M$. By definition, if $(A, B)$ is a bipartition of $G$, then $M$ covers $A$ exactly when $A \subseteq V_M$, and $M$ is a perfect matching exactly when $V_M = V$.

**Alternating and augmenting paths.** Let $M$ be a matching of $G$ and $p$ a path of length $k$ in $G$ ($k \ge 0$). If for every integer $i$ with $1 \le i \le k$
$$
\begin{aligned}
&\{p(i - 1), p(i)\} \in M \\
&\quad \text{exactly when } i \text{ is even},
\end{aligned}
$$
then $p$ is called an **$M$-alternating path**. Thus the first edge traversed by $p$ is not in $M$, and after it the edges in $M$ and the edges not in $M$ alternate. If an $M$-alternating path $p$ has length $k \ge 1$ and $M$ covers neither $p(0)$ nor $p(k)$, then $p$ is called an **$M$-augmenting path**.

**Symmetric difference.** For two sets $X$ and $Y$, the set
$$
X \mathbin{\triangle} Y = (X - Y) \cup (Y - X)
$$
is called the **symmetric difference** of $X$ and $Y$. It is a different symbol from the maximum degree $\Delta(G)$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Maximum and maximal matchings)
   - (i) $\emptyset$ is a matching of $G$, and every subset of a matching is a matching. For a matching $M$, $|M| \le |E|$.
   - (ii) $G$ has a maximum matching. If $M$ and $M'$ are maximum matchings, then $|M| = |M'|$.
   - (iii) A matching $M$ is maximal exactly when $e \cap V_M \ne \emptyset$ for every $e \in E$, that is, when no edge joins two vertices not covered by $M$.
   - (iv) Every maximum matching is maximal.
2. (Number of covered vertices) If $M$ is a matching of $G$, then $V_M$ has $2|M|$ elements. Hence $2|M| \le |V|$, and if $G$ has a perfect matching, then $|V|$ is even.
3. (Alternating and augmenting paths) Let $M$ be a matching of $G$ and $p$ an $M$-alternating path of length $k$.
   - (i) For every integer $t$ with $0 \le t \le k$, the part of $p$ from $0$ to $t$ is an $M$-alternating path of length $t$. Every path of length $0$ is an $M$-alternating path.
   - (ii) If $p$ is an $M$-augmenting path, then $k$ is odd, and neither the first edge $\{p(0), p(1)\}$ nor the last edge $\{p(k - 1), p(k)\}$ is in $M$. For every integer $t$ with $1 \le t \le k - 1$, $M$ covers $p(t)$.
   - (iii) If $p$ is an $M$-augmenting path, then the reverse of $p$ is also an $M$-augmenting path.
   - (iv) (Extending by one vertex) Suppose $y \in V$ differs from each of $p(0), \dots, p(k)$, $\{p(k), y\} \in E$, and $\{p(k), y\} \in M$ exactly when $k + 1$ is even. Then the function $\{0, \dots, k + 1\} \to V$ whose value is $p(i)$ for $0 \le i \le k$ and $y$ at $k + 1$ is an $M$-alternating path of length $k + 1$.
4. (Symmetric difference) Let $X$ and $Y$ be sets.
   - (i) $X \mathbin{\triangle} Y = Y \mathbin{\triangle} X = (X \cup Y) - (X \cap Y)$. That is, an object $z$ belongs to $X \mathbin{\triangle} Y$ exactly when $z$ belongs to exactly one of $X$ and $Y$. Also $X \mathbin{\triangle} \emptyset = X$.
   - (ii) If $X$ and $Y$ are finite, then $X \mathbin{\triangle} Y$ is finite and
     $$
     \begin{aligned}
     |X \mathbin{\triangle} Y| &= |X - Y| \\
     &\quad + |Y - X|.
     \end{aligned}
     $$

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the accepted facts that sums and differences of integers are integers and that every integer is even or odd but not both.
:::

## 직관

매칭은 꼭짓점들을 둘씩 짝짓는 방법이고, 크기는 짝의 수입니다. 짝을 가장 많이 지은 것이 최대 매칭입니다. 반면 극대 매칭은 "지금 남은 꼭짓점끼리는 더 짝지을 수 없는" 상태일 뿐이어서, 이미 지은 짝을 풀고 다시 지으면 짝이 늘어날 수 있습니다(반례 '극대 매칭이지만 최대 매칭이 아닌 것').

이미 지은 짝을 다시 짓는 방법이 증가 경로입니다. 짝이 없는 꼭짓점에서 출발해 짝이 아닌 변, 짝인 변, 짝이 아닌 변, …을 번갈아 따라가다 짝이 없는 꼭짓점에 닿으면, 그 길 위의 짝을 모두 풀고 짝이 아니던 변으로 새로 짝을 지을 수 있습니다. 짝이 아닌 변이 짝인 변보다 하나 많으므로 짝이 하나 늘어납니다. 짝이 아닌 변으로 시작해서 짝이 아닌 변으로 끝나야 하므로 길이는 홀수입니다((3)의 (ii)). 짝을 푸는 변의 집합과 새로 짓는 변의 집합을 한꺼번에 바꾸는 일을 집합으로 쓴 것이 대칭차입니다(반례 '극대 매칭이지만 최대 매칭이 아닌 것'의 마지막 식).

## 증명

:::idea
최대 매칭은 "매칭의 크기" 전체가 $0$ 이상 $|E|$ 이하인 정수의 집합이라는 것으로 정렬 원리의 최대 원소로 얻는다. 덮이는 꼭짓점의 셈은 꼭짓점마다 그것을 덮는 매칭의 변이 하나뿐이라는 것으로 섬유를 센다. 교대 경로에 관한 사실은 변의 번호의 짝홀만 따지고, 늘이기는 걸음을 잇는 것이다.
:::

:::proof
**(1)의 증명.** (i): $\emptyset$에는 서로 다른 두 변이 없으므로 매칭이다. $M$이 매칭이고 $M' \subseteq M$이면 $M'$의 서로 다른 두 변은 $M$의 서로 다른 두 변이므로 공통인 꼭짓점이 없다. $M \subseteq E$이고 $E$는 유한집합이므로([[graph|그래프]]의 (2)의 (iv)) [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|M| \le |E|$이다.

(ii): $L$을 $|N| = n$인 $G$의 매칭 $N$이 있는 정수 $n$ 전체의 집합이라 하자. (i)에 의해 $|\emptyset| = 0 \in L$이고 $L$의 원소는 모두 $|E|$ 이하이다. 따라서 [[well-ordering-principle|정렬 원리]]의 4에 의해 $L$에는 최대 원소 $n_0$이 있고, $|M| = n_0$인 매칭 $M$이 있다. 모든 매칭 $N$에서 $|N| \in L$이므로 $|N| \le n_0 = |M|$이고, $M$은 최대 매칭이다. $M$, $M'$이 최대 매칭이면 $|M'| \le |M|$이고 $|M| \le |M'|$이므로 (L2)에 의해 $|M| = |M'|$이다.

(iii): $e \in E - M$이라 하자. $M \cup \{e\}$의 서로 다른 두 변은 둘 다 $M$에 있거나 하나가 $e$이고 다른 하나가 $f \in M$이다. 따라서 $M \cup \{e\}$가 매칭인 것은 정확히 모든 $f \in M$에서 $e \cap f = \emptyset$일 때, 곧 $e$의 어느 꼭짓점도 $M$의 변에 속하지 않을 때, 곧 $e \cap V_M = \emptyset$일 때이다. 또 $e \in M$이면 $e$의 꼭짓점은 $V_M$에 있으므로 $e \cap V_M = e \ne \emptyset$이다. 그러므로 "$M \cup \{e\}$가 매칭인 $e \in E - M$이 없다"는 "모든 $e \in E$에서 $e \cap V_M \ne \emptyset$"과 같다. $e = \{u, w\}$일 때 $e \cap V_M = \emptyset$인 것은 정확히 $M$이 $u$도 $w$도 덮지 않을 때이다.

(iv): $M$이 최대 매칭이고 $e \in E - M$이며 $M \cup \{e\}$가 매칭이라 하자. $e \notin M$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $|M \cup \{e\}| = |M| + 1$이고, $M$이 최대 매칭이므로 $|M| + 1 \le |M|$이다. 이것은 (L3)과 (L1)에 어긋난다. 따라서 $M$은 극대 매칭이다.

**(2)의 증명.** $v \in V_M$이면 $v$를 포함하는 $M$의 변이 있고, [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)에 의해 그런 변은 하나뿐이다. $v$에 그 변을 대응시키는 함수를 $\pi : V_M \to M$이라 하자. $e \in M$이면 $e$의 꼭짓점 $v$는 $V_M$에 있고 $v$를 포함하는 $M$의 변은 $e$뿐이므로 $\pi(v) = e$이다. 거꾸로 $\pi(v) = e$이면 $v \in e$이다. 따라서 $e$ 위의 섬유 $\pi^{-1}(\{e\})$는 $e$이고, [[graph|그래프]]의 정의에 의해 원소를 $2$개 갖는다. $M$은 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $V_M$은 유한집합이고 $|V_M| = |M| \cdot 2 = 2|M|$이다. $V_M \subseteq V$이므로 유한집합의 부분집합의 1에 의해 $2|M| \le |V|$이다. $M$이 완전 매칭이면 $V_M = V$이므로 $|V| = 2|M|$은 짝수이다.

**(3)의 증명.** (i): $q$를 $p$의 $0$부터 $t$까지의 부분이라 하자. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (2)의 (iii)에 의해 $q$는 길이 $t$인 경로이고 $0 \le i \le t$에서 $q(i) = p(i)$이다. $1 \le i \le t$이면 $1 \le i \le k$이므로 $\{q(i - 1), q(i)\} = \{p(i - 1), p(i)\}$가 $M$에 있는 것은 정확히 $i$가 짝수일 때이다. 길이가 $0$인 경로에서는 $1 \le i \le 0$인 정수 $i$가 없으므로 조건이 저절로 성립한다.

(ii): $p$가 $M$-증가 경로라 하자. 정의에 의해 $k \ge 1$이다. $k$가 짝수라면 $i = k$에서 $\{p(k - 1), p(k)\} \in M$이고, $M$이 $p(k)$를 덮게 되어 증가 경로의 정의에 어긋난다. 모든 정수는 짝수이거나 홀수이므로 $k$는 홀수이다. $1$과 $k$가 홀수이고 짝수가 아니므로 첫째 변과 마지막 변은 $M$에 없다. $1 \le t \le k - 1$이면 $t$와 $t + 1$은 $1$ 이상 $k$ 이하이고, 둘 가운데 하나는 짝수이다($t = 2a + 1$이면 $t + 1 = 2(a + 1)$). 그것을 $j$라 하면 $\{p(j - 1), p(j)\} \in M$이고 $t \in \{j - 1, j\}$이므로 $M$은 $p(t)$를 덮는다.

(iii): $q$를 $p$를 거꾸로 간 경로라 하자. 걸음의 (2)의 (i)에 의해 $q$는 길이 $k$인 경로이고 $q(i) = p(k - i)$이다. (ii)에 의해 $k = 2r + 1$인 정수 $r$이 있다. $1 \le i \le k$이면 $j = k + 1 - i$도 $1 \le j \le k$를 만족하고
$$
\{q(i - 1), q(i)\} = \{p(j), p(j - 1)\}
$$
이다. $j = 2(r + 1) - i$이므로, $i = 2a$이면 $j = 2(r + 1 - a)$는 짝수이고, $i = 2a + 1$이면 $j = 2(r - a) + 1$은 홀수이다. 따라서 이 변이 $M$에 있는 것은 정확히 $j$가 짝수일 때, 곧 $i$가 짝수일 때이다. $q(0) = p(k)$와 $q(k) = p(0)$은 $M$이 덮지 않으므로 $q$는 $M$-증가 경로이다.

(iv): $\{p(k), y\} \in E$이므로 걸음의 (1)의 (iii)에 의해 $p(k)$에서 $y$로 가는 길이 $1$인 걸음이 있고, 그 값은 $0$에서 $p(k)$, $1$에서 $y$이다. 걸음의 (2)의 (ii)에 의해 $p$와 이 걸음을 이은 걸음 $q$는 길이 $k + 1$인 걸음이고, $0 \le i \le k$에서 $q(i) = p(i)$, $q(k + 1) = y$이다. $p$는 단사이고 $y$는 $p(0), \dots, p(k)$와 다르므로 $q$는 단사이고, 경로이다. $1 \le i \le k$이면 $\{q(i - 1), q(i)\} = \{p(i - 1), p(i)\}$가 $M$에 있는 것은 정확히 $i$가 짝수일 때이고, $i = k + 1$이면 $\{q(k), q(k + 1)\} = \{p(k), y\}$가 $M$에 있는 것은 가정에 의해 정확히 $k + 1$이 짝수일 때이다. 따라서 $q$는 $M$-교대 경로이다.

**(4)의 증명.** (i): $z \in X - Y$이면 $z \in X \cup Y$이고 $z \notin X \cap Y$이다. $z \in Y - X$일 때도 같다. 거꾸로 $z \in X \cup Y$이고 $z \notin X \cap Y$이면, $z \in X$일 때 $z \notin Y$이므로 $z \in X - Y$이고, $z \in Y$일 때 $z \in Y - X$이다. 따라서 $X \mathbin{\triangle} Y = (X \cup Y) - (X \cap Y)$이고, 오른쪽은 $X$와 $Y$를 바꾸어도 같으므로 $X \mathbin{\triangle} Y = Y \mathbin{\triangle} X$이다. $X - \emptyset = X$, $\emptyset - X = \emptyset$이므로 $X \mathbin{\triangle} \emptyset = X$이다.

(ii): $X - Y \subseteq X$, $Y - X \subseteq Y$는 유한집합이고(유한집합의 부분집합의 1), 서로소이다($X - Y$의 원소는 $Y$에 없고 $Y - X$의 원소는 $Y$에 있다). [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 합집합 $X \mathbin{\triangle} Y$는 유한집합이고 원소의 개수는 $|X - Y| + |Y - X|$이다.
:::

## 예시와 반례

:::example[완전그래프 $K_3$의 매칭]
$K_3$의 변은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이고, 어느 두 변도 꼭짓점 하나를 공유합니다. 따라서 매칭은 $\emptyset$과 변 하나짜리 매칭 셋이고, 변 하나짜리 매칭은 모두 최대 매칭입니다. (2)에 의해 $2|M| \le 3$이어서 크기가 $2$인 매칭이 없다는 것과 맞고, $|V| = 3$이 홀수이므로 완전 매칭이 없습니다. $M = \{\{1, 2\}\}$이면 $V_M = \{1, 2\}$이고, $M$이 덮지 않는 꼭짓점은 $3$ 하나뿐이어서 $M$-증가 경로가 없습니다.
:::

:::counterexample[극대 매칭이지만 최대 매칭이 아닌 것]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 경로 모양의 그래프에서 $M = \{\{2, 3\}\}$을 봅시다. $V_M = \{2, 3\}$이고 세 변이 모두 $2$나 $3$을 포함하므로, (1)의 (iii)에 의해 $M$은 극대 매칭입니다. 그러나 $N = \{\{1, 2\}, \{3, 4\}\}$는 크기가 $2$인 매칭이므로 $M$은 최대 매칭이 아닙니다. 경로 $1, 2, 3, 4$는 첫째 변 $\{1, 2\}$와 셋째 변 $\{3, 4\}$가 $M$에 없고 둘째 변 $\{2, 3\}$이 $M$에 있으며 두 끝 $1$, $4$가 $V_M$에 없으므로 $M$-증가 경로이고, $M \mathbin{\triangle} \{\{1, 2\}, \{2, 3\}, \{3, 4\}\} = N$입니다.
:::

:::counterexample[교대 경로이지만 증가 경로가 아닌 것]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$인 그래프와 매칭 $M = \{\{2, 3\}, \{4, 5\}\}$에서 경로 $1, 2, 3, 4$는 $M$-교대 경로입니다(둘째 변만 $M$에 있다). 길이 $3$은 홀수이지만 끝 $4$를 $M$이 덮으므로 $M$-증가 경로가 아닙니다. 경로 $1, 2, 3, 4, 5$는 넷째 변 $\{4, 5\}$가 $M$에 있어 $M$-교대 경로이지만, 끝 $5$를 $M$이 덮고 길이가 짝수입니다. 이 그래프에서 $|M| = 2$이고 (2)에 의해 $2|N| \le 5$인 모든 매칭 $N$의 크기는 $2$ 이하이므로 $M$은 최대 매칭입니다.
:::

## 확인 질문

:::check[빈 매칭 $\emptyset$의 증가 경로는 어떤 것인가?]
$V_\emptyset = \emptyset$이므로 두 끝에 관한 조건은 늘 성립합니다. 길이가 $2$ 이상인 경로가 $\emptyset$-교대 경로이려면 둘째 변이 $\emptyset$에 있어야 하므로 그런 경로는 없습니다. 따라서 $\emptyset$-증가 경로는 정확히 길이가 $1$인 경로, 곧 변 $\{u, w\}$에 대한 경로 $u, w$입니다. 그러므로 $G$에 변이 있으면 $\emptyset$은 최대 매칭이 아니고, 변이 없으면 $\emptyset$이 하나뿐인 매칭이자 최대 매칭입니다.
:::

:::check[길이가 $0$인 경로는 $M$-교대 경로인가? $M$-증가 경로인가?]
교대 조건은 $1 \le i \le 0$인 정수 $i$에 관한 것이므로 저절로 성립하고, 길이가 $0$인 경로는 $M$-교대 경로입니다((3)의 (i)). 증가 경로는 길이가 $1$ 이상이어야 하므로 $M$-증가 경로는 아닙니다. 그래서 "$M$이 덮지 않는 꼭짓점 하나"가 증가 경로가 되는 일은 없습니다.
:::
