---
title: 그래프의 걸음과 경로
title_en: Walks and Paths in a Graph
aliases: [걸음, 그래프의 경로, 걸음의 길이, 경로의 길이, 걸음에서 경로 얻기, walk, path in a graph, length of a walk, every walk contains a path]
kind: definition
field: combinatorics
msc: ["05C38"]
level: undergrad
summary: 그래프의 걸음은 0 부터 k 까지의 정수에서 꼭짓점 집합으로 가는 함수로서 이웃한 두 값이 늘 변으로 이어진 것이고, 경로는 단사인 걸음이다. 걸음을 거꾸로 가기, 잇기, 부분을 떼어 내기를 정의하고, u 에서 v 로 가는 걸음이 있으면 그 걸음의 꼭짓점과 변만 지나는 u 에서 v 로 가는 경로가 있다는 것을 보인다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, composition-preserves-injectivity-and-surjectivity, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, graph-isomorphism]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, 소절 Section Preview, source/sec_gt-paths.ptx:75–95; 2.1 Problems and Definitions, 미리보기 활동 'Paths and cycles' (source/sec_gt-intro.ptx:320–386, 그 머리글 348–352), 연결 그래프 문단 1057–1065, 용어집 Graph Theory Definitions 의 Path(1561–1577)와 Walk(1644–1664); 2.4, 소절 Hamilton Paths, source/sec_gt-paths.ptx:473–482; 2.2 Trees, Proposition 2.2.5 의 증명 source/sec_gt-trees.ptx:338, Additional Exercises 2번 셋째의 풀이 source/exercises/gt-trees.ptx:132; 2.1 Practice Problems 의 5번 (source/practice/gt-intro.ptx:196–248)"
    checked: original
    note: "출처 2.4절 75–95 는 걸음(walk)을 '각 꼭짓점이 열에서 앞뒤의 꼭짓점과 인접한 꼭짓점의 열'로 정의한다. 이 사이트는 열을 0 부터 k 까지의 정수에서 꼭짓점 집합으로 가는 함수로 쓰고, 이웃한 두 값을 잇는 변이 있다는 것을 정의의 조건으로 둔다. 출처의 용어집 Walk(1644–1664)는 변을 되풀이하지 않는 걸음을 trail, 처음과 끝 말고는 꼭짓점을 되풀이하지 않는 trail 을 path 라 하고, 용어집 Path(1561–1577)는 '처음과 끝 말고는 꼭짓점(또는 변)을 되풀이하지 않는 걸음'을 path 라 하며 처음과 끝이 같은 path 를 cycle 이라 부른다. 이 사이트의 경로는 단사인 걸음이어서 처음과 끝이 같을 수 없고(길이 0 인 것 말고), 처음과 끝이 같은 것은 사이클 항목에서 따로 정의한다. trail 은 정의하지 않는다. 출처는 길이를 'length 4 path'(gt-trees 연습 132), 'a path in T of longest possible length'(sec_gt-trees.ptx:338)처럼 변의 개수의 뜻으로 쓴다. 2.4절 473–482 는 Hamilton path 를 모든 꼭짓점을 정확히 한 번씩 지나는 path 로 설명한다. 2.1절 1057–1065 는 연결 그래프를 '어느 꼭짓점에서 다른 꼭짓점으로 변의 path 를 따라 갈 수 있는 것'으로 설명한다. (3)(걸음에서 경로를 얻는 것)은 출처에 명제로 없다. 검색어: 'shortest', 'shorter', 'repeat', 'trail', 'contains a path'(원본 전체), 2.1, 2.2, 2.4 절의 Additional Exercises 를 처음부터 읽었다. 확인 질문 '꼭짓점이 5개인 그래프에 길이 5인 경로가 있을 수 있는가?'는 2.1절 Practice Problems 5번 첫째(P_n 이 K_5 의 부분그래프가 되는 가장 큰 n 은 4 — 힌트는 P_n 이 변 n 개, 꼭짓점 n + 1 개의 경로라고 적는다)와 같은 발상이다. 이 사이트의 '그래프의 경로'는 위상수학 2 의 연속 경로, 복소해석의 C¹ 경로와 다른 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(K_n 의 이분 판정 경계, 성분 수의 변화). 자기 검토에서 증명 속 이름을 근거로 쓴 곳 2건, 근거 없던 예시 문장, 예고 2건, 부정 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 부분그래프, $G[S]$, 동형사상은 [[graph|그래프]], [[subgraph|부분그래프]], [[graph-isomorphism|그래프의 동형]]의 것이다. 함수, 상, 단사, 전단사, 합성은 [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[function-composition|함수의 합성]]의 것이고, 유한집합, $\{1, \dots, n\}$, 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다.

**$0$부터 $k$까지의 정수.** $k \ge 0$인 정수 $k$에 대하여 $\{0, \dots, k\} = \{i \in \mathbb{Z} : 0 \le i \le k\}$로 쓴다.

**걸음.** $G = (V, E)$가 그래프이고 $k \ge 0$이 정수라 하자. 함수 $w : \{0, \dots, k\} \to V$가 $G$의 **길이 $k$인 걸음**(walk of length $k$)인 것은 정확히 $1 \le i \le k$인 모든 정수 $i$에서 $\{w(i - 1), w(i)\} \in E$일 때이다. $w(0)$을 걸음 $w$의 **시작점**, $w(k)$를 **끝점**이라 하고, $w(0) = u$, $w(k) = v$인 걸음을 $u$에서 $v$로 가는 걸음이라 한다. 상 $w(\{0, \dots, k\})$의 원소를 $w$가 **지나는 꼭짓점**이라 하고, $1 \le i \le k$인 정수 $i$에 대한 변 $\{w(i - 1), w(i)\}$를 $w$가 **지나는 변**이라 한다.

**경로.** 단사인 걸음을 $G$의 **경로**(path)라 한다. 이 경로는 꼭짓점의 열이고, 위상수학의 연속 경로나 복소해석의 $C^1$ 경로와 다른 대상이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (길이와 짧은 걸음)
   - (i) $\{0, \dots, k\}$는 원소를 $k + 1$개 갖는다. 따라서 걸음의 길이는 걸음(함수)에서 하나로 정해진다.
   - (ii) $u \in V$이면 $0$에서의 값이 $u$인 함수 $\{0\} \to V$는 $u$에서 $u$로 가는 길이 $0$인 걸음이고 경로이다. 길이 $0$인 걸음은 이것뿐이다.
   - (iii) $u, v \in V$에 대하여 $u$에서 $v$로 가는 길이 $1$인 걸음이 있는 것은 정확히 $\{u, v\} \in E$일 때이다.
   - (iv) $w$가 길이 $k$인 걸음이고 $1 \le i \le k$이면 $w(i - 1) \ne w(i)$이다.
2. (거꾸로 가기, 잇기, 떼어 내기) $w$가 $u$에서 $v$로 가는 길이 $k$인 걸음이라 하자.
   - (i) $i$에서의 값이 $w(k - i)$인 함수 $\{0, \dots, k\} \to V$는 $v$에서 $u$로 가는 길이 $k$인 걸음이다. 이것을 $w$를 **거꾸로 간 걸음**이라 한다. 지나는 꼭짓점과 지나는 변은 $w$의 것과 같고, $w$가 경로이면 이것도 경로이다.
   - (ii) $w'$이 $v$에서 $x$로 가는 길이 $k'$인 걸음이면, $0 \le i \le k$에서 값이 $w(i)$이고 $k \le i \le k + k'$에서 값이 $w'(i - k)$인 함수 $\{0, \dots, k + k'\} \to V$가 있고(두 범위가 겹치는 $i = k$에서 $w(k) = v = w'(0)$), 이것은 $u$에서 $x$로 가는 길이 $k + k'$인 걸음이다. 이것을 $w$와 $w'$을 **이은 걸음**이라 한다. 그 지나는 꼭짓점 전체는 $w$와 $w'$이 지나는 꼭짓점 전체의 합집합이고, 지나는 변도 그렇다.
   - (iii) $a$, $b$가 $0 \le a \le b \le k$인 정수이면, $i$에서의 값이 $w(a + i)$인 함수 $\{0, \dots, b - a\} \to V$는 $w(a)$에서 $w(b)$로 가는 길이 $b - a$인 걸음이다. 이것을 $w$의 **$a$부터 $b$까지의 부분**이라 한다. 그 지나는 꼭짓점과 지나는 변은 모두 $w$가 지나는 꼭짓점과 변이고, $w$가 경로이면 이것도 경로이다.
3. (걸음에서 경로를 얻는다) $w$가 $u$에서 $v$로 가는 길이 $k$인 걸음이면, $u$에서 $v$로 가는 경로 $p$로서 길이가 $k$ 이하이고 $p$가 지나는 꼭짓점과 변이 모두 $w$가 지나는 꼭짓점과 변인 것이 있다. 또 $u$에서 $v$로 가는 걸음이 있으면 그 가운데 길이가 가장 작은 것이 있고, 길이가 가장 작은 걸음은 모두 경로이다. 특히 $u$에서 $v$로 가는 걸음이 있는 것은 정확히 $u$에서 $v$로 가는 경로가 있을 때이다.
4. (경로의 꼭짓점과 변의 개수) $p$가 길이 $k$인 경로이면 $p$가 지나는 꼭짓점은 $k + 1$개이고, $1 \le i \le k$인 $i$에 변 $\{p(i - 1), p(i)\}$를 대응시키는 함수는 $\{1, \dots, k\}$에서 $p$가 지나는 변 전체의 집합으로의 전단사이므로 지나는 변은 $k$개이다. 또 $k \le |V| - 1$이다.
5. (부분그래프와 동형사상)
   - (i) $H = (V', E')$이 $G$의 부분그래프이면 $H$의 걸음과 경로는 $G$의 걸음과 경로이다(길이, 시작점, 끝점이 같다). 거꾸로 $G$의 걸음 $w$가 지나는 꼭짓점이 모두 $V'$에 있고 지나는 변이 모두 $E'$에 있으면, 공역을 $V'$으로 선언한 $w$는 $H$의 걸음이다. 특히 $S$가 $V$의 공집합이 아닌 부분집합이고 $w$가 지나는 꼭짓점이 모두 $S$에 있으면 $w$는 $G[S]$의 걸음이다.
   - (ii) $f : V \to V'$이 $G$에서 그래프 $G' = (V', E')$으로의 동형사상이고 $w$가 $G$의 $u$에서 $v$로 가는 길이 $k$인 걸음이면, $f \circ w$는 $G'$의 $f(u)$에서 $f(v)$로 가는 길이 $k$인 걸음이고, $w$가 경로이면 $f \circ w$도 경로이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z8), (L1)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, subgraphs, $G[S]$ and isomorphisms are as in the entries on graphs, subgraphs and isomorphisms of graphs. Functions, images, injections, bijections and composition are as in the entries on functions, images and preimages, injections, surjections and bijections, and composition of functions; finite sets, $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements.

**Integers from $0$ to $k$.** For an integer $k \ge 0$ we write $\{0, \dots, k\} = \{i \in \mathbb{Z} : 0 \le i \le k\}$.

**Walks.** Let $G = (V, E)$ be a graph and $k \ge 0$ an integer. A function $w : \{0, \dots, k\} \to V$ is a **walk of length $k$** in $G$ exactly when $\{w(i - 1), w(i)\} \in E$ for every integer $i$ with $1 \le i \le k$. We call $w(0)$ the **start** and $w(k)$ the **end** of the walk $w$, and a walk with $w(0) = u$ and $w(k) = v$ is called a walk from $u$ to $v$. The elements of the image $w(\{0, \dots, k\})$ are the vertices **visited** by $w$, and for integers $i$ with $1 \le i \le k$ the edges $\{w(i - 1), w(i)\}$ are the edges **traversed** by $w$.

**Paths.** An injective walk is called a **path** in $G$. Such a path is a sequence of vertices and is a different object from a continuous path in topology or a $C^1$ path in complex analysis.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Lengths and short walks)
   - (i) $\{0, \dots, k\}$ has $k + 1$ elements. Hence the length of a walk is determined by the walk (the function).
   - (ii) If $u \in V$, then the function $\{0\} \to V$ with value $u$ at $0$ is a walk of length $0$ from $u$ to $u$, and it is a path. These are the only walks of length $0$.
   - (iii) For $u, v \in V$ there is a walk of length $1$ from $u$ to $v$ exactly when $\{u, v\} \in E$.
   - (iv) If $w$ is a walk of length $k$ and $1 \le i \le k$, then $w(i - 1) \ne w(i)$.
2. (Reversing, joining, cutting out) Let $w$ be a walk of length $k$ from $u$ to $v$.
   - (i) The function $\{0, \dots, k\} \to V$ whose value at $i$ is $w(k - i)$ is a walk of length $k$ from $v$ to $u$. It is called the **reverse** of $w$. It visits the same vertices and traverses the same edges as $w$, and if $w$ is a path, so is its reverse.
   - (ii) If $w'$ is a walk of length $k'$ from $v$ to $x$, then there is a function $\{0, \dots, k + k'\} \to V$ with value $w(i)$ for $0 \le i \le k$ and value $w'(i - k)$ for $k \le i \le k + k'$ (at $i = k$, where the two ranges overlap, $w(k) = v = w'(0)$), and it is a walk of length $k + k'$ from $u$ to $x$. It is called the **concatenation** of $w$ and $w'$. The set of vertices it visits is the union of the sets of vertices visited by $w$ and by $w'$, and likewise for the traversed edges.
   - (iii) If $a$ and $b$ are integers with $0 \le a \le b \le k$, then the function $\{0, \dots, b - a\} \to V$ whose value at $i$ is $w(a + i)$ is a walk of length $b - a$ from $w(a)$ to $w(b)$. It is called the **part of $w$ from $a$ to $b$**. Every vertex it visits and every edge it traverses is visited, respectively traversed, by $w$, and if $w$ is a path, so is this part.
3. (Every walk contains a path) If $w$ is a walk of length $k$ from $u$ to $v$, then there is a path $p$ from $u$ to $v$ of length at most $k$ such that every vertex visited and every edge traversed by $p$ is visited, respectively traversed, by $w$. Moreover, if there is a walk from $u$ to $v$, then among such walks there is one of least length, and every walk of least length is a path. In particular, there is a walk from $u$ to $v$ exactly when there is a path from $u$ to $v$.
4. (Numbers of vertices and edges of a path) If $p$ is a path of length $k$, then $p$ visits $k + 1$ vertices, and the function sending $i$ with $1 \le i \le k$ to the edge $\{p(i - 1), p(i)\}$ is a bijection from $\{1, \dots, k\}$ to the set of edges traversed by $p$, so $p$ traverses $k$ edges. Moreover $k \le |V| - 1$.
5. (Subgraphs and isomorphisms)
   - (i) If $H = (V', E')$ is a subgraph of $G$, then walks and paths in $H$ are walks and paths in $G$ (with the same length, start and end). Conversely, if a walk $w$ in $G$ visits only vertices in $V'$ and traverses only edges in $E'$, then $w$, with codomain declared to be $V'$, is a walk in $H$. In particular, if $S$ is a nonempty subset of $V$ and $w$ visits only vertices in $S$, then $w$ is a walk in $G[S]$.
   - (ii) If $f : V \to V'$ is an isomorphism from $G$ to a graph $G' = (V', E')$ and $w$ is a walk of length $k$ in $G$ from $u$ to $v$, then $f \circ w$ is a walk of length $k$ in $G'$ from $f(u)$ to $f(v)$, and if $w$ is a path, so is $f \circ w$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z8), (L1) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

걸음은 그래프의 그림 위에서 연필을 떼지 않고 변을 따라 움직인 기록입니다. 출발한 꼭짓점을 $0$번, 변 하나를 건너 도착한 꼭짓점을 $1$번, … 으로 번호를 붙여 적으면 $0$부터 $k$까지의 정수에서 꼭짓점으로 가는 함수가 되고, 건넌 변의 개수 $k$가 길이입니다. 같은 꼭짓점을 여러 번 지나도 되고 같은 변을 여러 번 건너도 됩니다. 경로는 같은 꼭짓점을 두 번 지나지 않는 걸음입니다.

(3)은 돌아가는 길을 줄이는 일입니다. 걸음이 같은 꼭짓점을 두 번 지나면, 처음 그 꼭짓점에 닿은 때부터 다시 닿은 때까지의 고리를 잘라 내도 여전히 같은 곳에서 같은 곳으로 가는 걸음이고 길이는 짧아집니다. 길이가 가장 작은 걸음에는 잘라 낼 고리가 없으므로 경로입니다. 증명은 이 "가장 작은" 걸음을 정렬 원리로 잡습니다.

길이 $0$인 걸음은 한 꼭짓점에 머문 기록입니다. 그래서 모든 꼭짓점에서 자기 자신으로 가는 경로가 있고, 이것이 다음 항목에서 "이어져 있다"는 관계가 반사적인 까닭입니다.

## 증명

:::idea
(1), (2), (4), (5)는 정의를 풀어 쓴 것이다. (3)은 조건을 만족하는 걸음의 길이 가운데 가장 작은 것을 잡고, 그 걸음이 같은 꼭짓점을 두 번 지나면 그 사이를 잘라 내어 더 짧은 걸음을 만들어 모순을 얻는다.
:::

:::hint
(3)에서 $q(a) = q(b)$, $a < b$이면 $q$의 $0$부터 $a$까지의 부분과 $b$부터 $l$까지의 부분을 이어 봅니다. 길이는 $l - (b - a)$입니다.
:::

:::proof
**(1)의 증명.** (i) $0 \le i \le k$인 정수 $i$에 $i + 1$을 대응시키는 함수 $\{0, \dots, k\} \to \{1, \dots, k + 1\}$은 (Z7)에 의해 값이 공역에 있고, $j$를 $j - 1$로 보내는 함수가 그 역함수이므로 전단사이다. [[finite-set]]의 (F2)와 (F3), (F4)에 의해 $\{0, \dots, k\}$는 원소를 $k + 1$개 갖는다. 함수 $w$가 길이 $k$인 걸음이고 길이 $k'$인 걸음이기도 하면 정의역 $\{0, \dots, k\}$와 $\{0, \dots, k'\}$이 같으므로 [[number-of-elements-is-unique]]의 1에 의해 $k + 1 = k' + 1$, 곧 $k = k'$이다.

(ii) $\{0, \dots, 0\} = \{0\}$이고 $1 \le i \le 0$인 정수는 없으므로((Z6), (Z8), (L1)) 걸음의 조건은 저절로 성립한다. 정의역의 원소가 하나뿐이므로 단사이다. 정의역이 $\{0\}$인 함수는 $0$에서의 값으로 정해진다.

(iii) 길이 $1$인 걸음 $w$는 $\{w(0), w(1)\} \in E$를 만족하는 함수 $\{0, 1\} \to V$이다. 따라서 $u$에서 $v$로 가는 것이 있으면 $\{u, v\} \in E$이다. 거꾸로 $\{u, v\} \in E$이면 $\{(0, u), (1, v)\}$는 그런 걸음이다.

(iv) $\{w(i - 1), w(i)\} \in E$이므로 [[graph|그래프]]의 (2)의 (i)에 의해 $w(i - 1) \ne w(i)$이다.

**(2)의 증명.** (i) $0 \le i \le k$이면 (Z7)에 의해 $0 \le k - i \le k$이므로 함수 $r$, $r(i) = w(k - i)$가 있다([[recursion-theorem|재귀 정리]]의 (1)). $1 \le i \le k$이면 $j = k - i + 1$은 $1 \le j \le k$이고 $\{r(i - 1), r(i)\} = \{w(j), w(j - 1)\} \in E$이다. $r(0) = w(k) = v$, $r(k) = w(0) = u$이다. $i$가 $\{0, \dots, k\}$를 다 돌면 $k - i$도 다 돌고 $i$가 $\{1, \dots, k\}$를 다 돌면 $j$도 다 돌므로 지나는 꼭짓점과 변은 같다. $w$가 단사이고 $r(i) = r(i')$이면 $k - i = k - i'$이므로 $i = i'$이다.

(ii) $0 \le i \le k + k'$이면 (Z5)에 의해 $i \le k$이거나 $k \le i$이고(둘 다이면 $i = k$에서 두 값이 같다), $k \le i$이면 $0 \le i - k \le k'$이므로 함수 $c$가 정해진다. $1 \le i \le k$이면 $\{c(i - 1), c(i)\} = \{w(i - 1), w(i)\} \in E$이고, $k + 1 \le i \le k + k'$이면 $i - 1 \ge k$이므로 $\{c(i - 1), c(i)\} = \{w'(i - 1 - k), w'(i - k)\} \in E$이다. $c(0) = w(0) = u$, $c(k + k') = w'(k') = x$이다. 지나는 꼭짓점과 변에 관한 문장은 두 범위를 따로 보면 된다.

(iii) $0 \le i \le b - a$이면 (Z7)에 의해 $a \le a + i \le b \le k$이므로 함수 $s$, $s(i) = w(a + i)$가 있다. $1 \le i \le b - a$이면 $1 \le a + i \le k$이고 $\{s(i - 1), s(i)\} = \{w(a + i - 1), w(a + i)\} \in E$이다. $s(0) = w(a)$, $s(b - a) = w(b)$이다. 지나는 꼭짓점과 변이 $w$의 것이라는 것은 이 계산이 보인다. $w$가 단사이면 $s(i) = s(i')$에서 $a + i = a + i'$, 곧 $i = i'$이다.

**(3)의 증명.** $X$를 $w$가 지나는 꼭짓점 전체, $Y$를 $w$가 지나는 변 전체의 집합이라 하자. 정수의 집합
$$
\begin{aligned}
T = \{l \ge 0 :{} & u\text{에서 } v\text{로 가는} \\
& \text{길이 } l\text{인 걸음 중} \\
& X, Y\text{만 지나는 것이} \\
& \text{있다}\}
\end{aligned}
$$
는 $k$를 원소로 가지므로 공집합이 아니고 $0$으로 아래로 유계이다. [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $l$이 있다. $l \le k$이다. $u$에서 $v$로 가는 길이 $l$인 걸음 $q$로서 지나는 꼭짓점이 $X$에, 지나는 변이 $Y$에 있는 것을 하나 잡자.

$q$가 단사가 아니라고 하자. 그러면 $q(a) = q(b)$이고 $a \ne b$인 $a, b \in \{0, \dots, l\}$이 있고, (Z5)에 의해 이름을 바꾸어 $a < b$로 둘 수 있다. (2)의 (iii)에 의해 $q$의 $0$부터 $a$까지의 부분은 $u$에서 $q(a)$로 가는 길이 $a$인 걸음이고, $b$부터 $l$까지의 부분은 $q(b) = q(a)$에서 $v$로 가는 길이 $l - b$인 걸음이다. (2)의 (ii)에 의해 둘을 이은 걸음은 $u$에서 $v$로 가는 길이 $a + (l - b)$인 걸음이고, 그것이 지나는 꼭짓점과 변은 $q$의 것이므로 $X$, $Y$에 있다. 따라서 $l - (b - a) \in T$이다. 그런데 $b - a \ge 1$((Z1))이므로 $l - (b - a) < l$이어서 $l$이 최소 원소라는 것에 어긋난다. 그러므로 $q$는 단사, 곧 경로이고 $p = q$로 두면 된다.

둘째 문장. $u$에서 $v$로 가는 걸음의 길이 전체의 집합은 공집합이 아니고 $0$으로 아래로 유계이므로 정렬 원리의 3에 의해 최소 원소 $m$이 있다. 길이 $m$인 걸음 $q$가 단사가 아니면 위와 같이 잘라 낸 걸음이 길이가 $m$보다 작은 $u$에서 $v$로 가는 걸음이 되어 어긋난다. 셋째 문장은 첫 문장과 경로가 걸음이라는 것에서 나온다.

**(4)의 증명.** $p$는 원소를 $k + 1$개 갖는 집합 $\{0, \dots, k\}$((1)의 (i)) 위에서 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 상은 원소를 $k + 1$개 갖는다. $i$에 $\{p(i - 1), p(i)\}$를 대응시키는 함수 $\{1, \dots, k\} \to Y$($Y$는 $p$가 지나는 변 전체)는 $Y$의 정의에 의해 전사이다. 단사임을 보이자. $1 \le i < j \le k$이고 $\{p(i - 1), p(i)\} = \{p(j - 1), p(j)\}$라 하면 $p(i - 1) = p(j - 1)$이거나 $p(i - 1) = p(j)$이고, $p$가 단사이므로 $i - 1 = j - 1$이거나 $i - 1 = j$이다. 그런데 $i - 1 < i < j$이고 $i - 1 < j - 1$이므로((Z6), (Z7)) 둘 다 (Z5)에 어긋난다. 따라서 이 함수는 전단사이고 (F2), (F4)에 의해 $|Y| = k$이다. 상은 $V$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $k + 1 \le |V|$, 곧 $k \le |V| - 1$이다.

**(5)의 증명.** (i) $H$의 걸음 $w : \{0, \dots, k\} \to V'$은 $V' \subseteq V$이므로 $V$로의 함수이기도 하고, 지나는 변은 $E' \subseteq E$에 있다. 단사는 공역과 상관없다. 거꾸로 $w$의 값이 모두 $V'$에 있으면 $w$는 $V'$으로의 함수이고, 지나는 변이 $E'$에 있으면 $H$의 걸음의 조건이 성립한다. $G[S]$의 경우, $w$가 지나는 변 $\{w(i - 1), w(i)\}$는 $E$의 원소이고 두 원소가 $S$에 있으므로 $G[S]$의 변이다.

(ii) $1 \le i \le k$이면 $\{w(i - 1), w(i)\} \in E$이므로 동형사상의 조건 (ii)에 의해 $\{f(w(i - 1)), f(w(i))\} \in E'$이다. $w$가 단사이면 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 1에 의해 $f \circ w$도 단사이다.
:::

## 예시와 반례

:::example[꼭짓점을 되풀이하는 걸음에서 경로 얻기]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 2\}, \{4, 5\}\}$인 그래프에서 $w(0), \dots, w(6)$이 차례로 $1, 2, 3, 4, 2, 4, 5$인 함수 $w$를 봅시다. 이웃한 쌍 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 2\}$, $\{2, 4\}$, $\{4, 5\}$가 모두 $E$의 원소이므로 $1$에서 $5$로 가는 길이 $6$인 걸음입니다. 이 걸음은 $w(1) = w(4) = 2$이므로 경로가 아닙니다. (3)의 증명대로 $1$번부터 $4$번까지의 고리를 잘라 내면 $1, 2, 4, 5$가 되고, 이것은 지나는 변이 모두 원래 걸음이 지나는 변인 길이 $3$인 경로입니다.
:::

:::counterexample[고리를 잘라 내면 빠지는 꼭짓점]
(3)이 주는 경로가 원래 걸음이 지나는 꼭짓점을 모두 지나는 것은 아닙니다. 위의 길이 $6$인 걸음은 꼭짓점 $3$을 지나지만, 잘라 낸 경로 $1, 2, 4, 5$는 $3$을 지나지 않습니다. (3)이 말하는 것은 경로가 지나는 꼭짓점이 걸음이 지나는 꼭짓점 가운데 있다는 한 방향뿐입니다.
:::

## 확인 질문

:::check[$K_3$에서 꼭짓점 $1$에서 $1$로 가는 길이 $2$인 걸음은 몇 개인가?]
$2$개입니다. 길이 $2$인 걸음은 $w(0) = 1$, $w(2) = 1$이고 $\{1, w(1)\}$이 변인 함수이므로 $w(1)$은 $1$의 이웃 $2$ 또는 $3$입니다. 두 걸음 모두 $w(0) = w(2)$이어서 경로는 아닙니다.
:::

:::check[꼭짓점이 5개인 그래프에 길이 5인 경로가 있을 수 있는가?]
없습니다. (4)에 의해 경로의 길이는 $|V| - 1 = 4$ 이하입니다. 길이 $5$인 경로는 서로 다른 꼭짓점을 $6$개 지나야 합니다.
:::
