---
title: 나무와 숲
title_en: Trees and Forests
aliases: [나무, 숲, 잎, 비순환 그래프, tree, forest, leaf, acyclic graph]
kind: definition
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 사이클이 없는 그래프를 숲, 연결 그래프인 숲을 나무, 차수가 1 인 꼭짓점을 잎이라 한다. 변이 어떤 사이클 위에 있는 것은 정확히 그 변을 지운 그래프에서 두 끝이 이어져 있을 때이고, 사이클 위에 있지 않은 변을 지우면 연결 성분이 하나 늘어난다. 숲의 부분그래프는 숲이고, 숲의 연결 성분이 유도하는 부분그래프는 나무이며, 그래프에 변을 더한 것이 숲인 것은 정확히 원래 그래프가 숲이고 그 변의 두 끝이 이어져 있지 않았을 때이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, Definition 2.2.2 (source/sec_gt-trees.ptx:85–101), 잎을 부르는 문단 323, 소절 Spanning Trees 의 문단 446 과 450, Reading Questions 1번 (649–685), Additional Exercises 1번 (source/exercises/gt-trees.ptx:6–71)과 7번 (234–268); 2.1 Problems and Definitions, 용어집 Graph Theory Definitions 의 Tree (source/sec_gt-intro.ptx:1609–1628), Additional Exercises 10번 (source/exercises/gt-intro.ptx:437–500)"
    checked: original
    note: "Definition 2.2.2 는 사이클이 없는 연결 그래프를 tree, 사이클이 없는 그래프를 forest 라 하고 연결인 forest 는 tree 라고 적는다. 이 사이트의 정의와 같다. 출처는 차수가 1 인 꼭짓점을 leaves 라 부르는데 용어집(1626–1627)은 나무의 차수 1 인 꼭짓점을 leaves 라 하고, 323 은 모든 나무에 leaves, 곧 차수 1 인 꼭짓점이 있다고 적는다. 이 사이트는 아무 그래프의 차수 1 인 꼭짓점을 잎이라 한다. 446 은 사이클 위의 변 e 를 지운 그래프가 여전히 연결인 까닭을 그 변의 두 끝 사이에 path 가 둘 이상 있었기 때문이라고 적는다. (1)의 (i)의 한 방향은 이 문장이다. 450 은 변을 하나씩 더하되 사이클을 만들지 않는 변만 더해 생성나무를 얻는 방법을 적는다. Reading Questions 1번은 꼭짓점이 10 개인 나무에 대하여 '어느 변을 지워도 연결이 아니다'와 '인접하지 않은 두 꼭짓점을 잇는 변을 더하면 사이클이 생긴다'를 반드시 참인 보기로 둔다. 앞의 것은 (5)의 나무에 관한 문장이고, 뒤의 것은 나무가 연결 그래프이므로 (6)에서 따라 나온다. 2.1 절 Additional Exercises 10번의 넷째 물음은 '나무의 부분그래프는 모두 나무이다'의 참·거짓을 묻고 풀이는 거짓이라 한다. 반례 '나무의 연결이 아닌 부분그래프'는 이 물음과 같은 발상이다. 2.2 절 Additional Exercises 7번은 숲이 나무들의 합집합인 까닭을 설명하라고 한다. (3)은 이것을 연결 성분으로 진술한 것이다. 예시 '연결 성분이 둘인 숲'의 그래프는 Additional Exercises 1번의 넷째 그래프(변 셋, 연결 성분 둘인 숲)와 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Definition 5.5.1, Definition 5.5.3, p.105; Theorem 5.5.8 의 증명과 그 뒤 문단, p.106; Exercises 5.5 의 2번 p.107, 3번 p.108"
    checked: original
    note: "Definition 5.5.1 은 사이클이 없는(acyclic) 연결 그래프를 tree, 사이클이 없는 그래프를 forest 라 한다. 출처의 그래프는 고리와 다중변을 허락하며(5.1 절), 출처는 이 정의에서 나무에 고리나 다중변이 없다는 것이 따라 나온다고 적는다. 이 사이트의 그래프에는 처음부터 고리와 다중변이 없다. Definition 5.5.3 은 차수가 1 인 꼭짓점을 pendant vertex 라 부른다. 이 사이트는 Levin 을 따라 '잎'이라 한다. Theorem 5.5.8 의 증명은 변이 없는 연결 그래프는 꼭짓점 하나뿐이어서 이미 나무라고 적는다. (4)의 둘째 문장이 이것이다. 그 뒤 문단은 지우면 그래프가 연결이 아니게 되는 변을 bridge 라 부르고, Exercises 5.5 의 2번은 나무의 모든 변이 bridge 임을 보이라 한다. (5)의 나무에 관한 문장이 이것이다. 확인 질문 '그래프 G 의 꼭짓점이 1, 2, 3, 4, 5 이고 변이 {1, 2}, {2, 3}, {3, 4}, {4, 2}, {4, 5} 일 때 어떤 사이클도 지나지 않는 변은 무엇인가?'의 G 는 연결 그래프이고, 답의 두 변은 이 문단의 bridge 이다. 3번은 G 가 나무인 것이 정확히 사이클이 없고 새 변을 더하면 사이클이 정확히 하나인 그래프가 될 때임을 보이라 한다. (6)은 그 가운데 '사이클이 생긴다'는 쪽을 숲에 대하여 진술한 것이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우: 꼭짓점 하나인 나무, 변이 없는 숲). 자기 검토에서 출처를 틀리게 옮긴 메모 3건, 주석 처리된 출처 위치 1건, 인용 번호 1건, 경계 경우에서 거짓이던 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이고, 부분그래프, 생성 부분그래프, $G[S]$, $G - e$, $G + e$는 [[subgraph|부분그래프]]의 것이다. 걸음, 길이, 경로, 지나는 꼭짓점과 변은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클과 "사이클이 있다"는 [[cycle-in-a-graph|그래프의 사이클]]의 것이다.

**숲과 나무.** $G = (V, E)$가 그래프라 하자. $G$가 **숲**(forest)인 것은 정확히 $G$에 사이클이 없을 때이다. $G$가 **나무**(tree)인 것은 정확히 $G$가 연결 그래프이고 숲일 때이다.

**잎.** $G = (V, E)$가 그래프이고 $v \in V$라 하자. $v$가 $G$의 **잎**(leaf)인 것은 정확히 $\deg_G(v) = 1$일 때이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (사이클 위의 변) $e = \{x, y\} \in E$라 하자.
   - (i) $e$가 $G$의 어떤 사이클이 지나는 변인 것은 정확히 $x$와 $y$가 $G - e$에서 이어져 있을 때이다.
   - (ii) $e$가 $G$의 어떤 사이클이 지나는 변이면 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다. $e$가 $G$의 어떤 사이클도 지나지 않는 변이면 $x$와 $y$는 $G - e$에서 이어져 있지 않고 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다.
2. (부분그래프와 동형사상) $H$가 $G$의 부분그래프라 하자. $G$가 숲이면 $H$도 숲이다. $G$가 나무이고 $H$가 연결 그래프이면 $H$는 나무이다. 또 $G$가 그래프 $G'$과 동형이면, $G$가 숲인 것은 정확히 $G'$이 숲일 때이고 $G$가 나무인 것은 정확히 $G'$이 나무일 때이다.
3. (숲의 연결 성분) $G$가 숲인 것은 정확히 모든 $C \in \mathcal{C}_G$에서 $G[C]$가 나무일 때이다.
4. (작은 예) 변이 없는 그래프는 숲이다. 꼭짓점이 하나인 그래프는 나무이다. $a$, $b$가 서로 다른 대상이면 $(\{a, b\}, \{\{a, b\}\})$는 나무이다.
5. (숲의 변) $G$가 숲이고 $e = \{x, y\} \in E$이면 $x$와 $y$는 $G - e$에서 이어져 있지 않고 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다. 특히 $G$가 나무이면 $G - e$는 연결 그래프가 아니고 $\mathcal{C}_{G - e} = \{[x]_{G - e}, [y]_{G - e}\}$이며 $[x]_{G - e} \ne [y]_{G - e}$이다.
6. (변을 더할 때) $e = \{x, y\}$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$라 하자. $G + e$가 숲인 것은 정확히 $G$가 숲이고 $x$와 $y$가 $G$에서 이어져 있지 않을 때이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)를, 정수끼리의 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$ and edgeless graphs are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; isomorphisms and $\cong$ are as in the entry on isomorphisms of graphs; subgraphs, spanning subgraphs, $G[S]$, $G - e$ and $G + e$ are as in the entry on subgraphs. Walks, lengths, paths, visited vertices and traversed edges are as in the entry on walks and paths in a graph; being joined, $[v]_G$, $\mathcal{C}_G$ and connected graphs are as in the entry on connected graphs and components of a graph; cycles and "having a cycle" are as in the entry on cycles in a graph.

**Forests and trees.** Let $G = (V, E)$ be a graph. $G$ is a **forest** exactly when $G$ has no cycle. $G$ is a **tree** exactly when $G$ is a connected graph and a forest.

**Leaves.** Let $G = (V, E)$ be a graph and $v \in V$. $v$ is a **leaf** of $G$ exactly when $\deg_G(v) = 1$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Edges on cycles) Let $e = \{x, y\} \in E$.
   - (i) $e$ is traversed by some cycle of $G$ exactly when $x$ and $y$ are joined in $G - e$.
   - (ii) If $e$ is traversed by some cycle of $G$, then $\mathcal{C}_{G - e} = \mathcal{C}_G$. If $e$ is traversed by no cycle of $G$, then $x$ and $y$ are not joined in $G - e$ and $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$.
2. (Subgraphs and isomorphisms) Let $H$ be a subgraph of $G$. If $G$ is a forest, so is $H$. If $G$ is a tree and $H$ is connected, then $H$ is a tree. Moreover, if $G$ is isomorphic to a graph $G'$, then $G$ is a forest exactly when $G'$ is a forest, and $G$ is a tree exactly when $G'$ is a tree.
3. (Components of a forest) $G$ is a forest exactly when $G[C]$ is a tree for every $C \in \mathcal{C}_G$.
4. (Small examples) An edgeless graph is a forest. A graph with one vertex is a tree. If $a$ and $b$ are distinct objects, then $(\{a, b\}, \{\{a, b\}\})$ is a tree.
5. (Edges of a forest) If $G$ is a forest and $e = \{x, y\} \in E$, then $x$ and $y$ are not joined in $G - e$ and $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$. In particular, if $G$ is a tree, then $G - e$ is not connected, $\mathcal{C}_{G - e} = \{[x]_{G - e}, [y]_{G - e}\}$ and $[x]_{G - e} \ne [y]_{G - e}$.
6. (Adding an edge) Let $e = \{x, y\}$ be a two-element subset of $V$ with $e \notin E$. $G + e$ is a forest exactly when $G$ is a forest and $x$ and $y$ are not joined in $G$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5) of the entry on the well-ordering principle, and the accepted fact that differences of integers are integers.
:::

## 직관

숲은 고리가 하나도 없는 그래프이고, 나무는 한 덩어리로 이어진 숲입니다. 나무를 그림으로 그리면 한 꼭짓점에서 가지가 갈라져 나가기만 하고 다시 만나지 않는 모양이 되고, 숲은 그런 나무 여러 그루가 따로 서 있는 모양입니다((3)). 가지 끝에 매달린 꼭짓점, 곧 변이 하나만 붙은 꼭짓점이 잎입니다.

뒤 항목들이 거듭 쓰는 것은 (1)의 (i)입니다. 변 $e$가 어떤 고리 위에 있으면 $e$를 끊어도 두 끝은 고리의 나머지를 돌아 이어져 있고, 거꾸로 $e$를 끊고도 두 끝이 다른 길로 이어져 있으면 그 길에 $e$를 붙여 고리가 생깁니다. 그래서 숲에서는 어느 변을 끊어도 그 두 끝이 갈라져 연결 성분이 하나 늘어나고((5)), 숲에 변을 하나 더할 때 고리가 생기는 것은 정확히 그 두 끝이 이미 이어져 있었을 때입니다((6)).

## 증명

:::idea
(1)의 (i)의 한 방향은 [[cycle-in-a-graph|그래프의 사이클]]의 (5)이고, 다른 방향은 $G - e$의 $x$에서 $y$로 가는 경로에 $e$를 붙여 사이클을 만든다. (1)의 (ii)는 $G = (G - e) + e$로 보고 연결 성분이 바뀌는 셈을 쓴다. (5)와 (6)은 (1)을 숲과 $G + e$에 쓴 것이다.
:::

:::hint
(1)의 (i)에서 $G - e$의 $x$에서 $y$로 가는 경로의 길이는 $0$도 $1$도 아닙니다. 길이가 $1$이면 그 경로가 지나는 변은 $\{x, y\} = e$입니다.
:::

:::hint
(6)에서 $G + e$의 사이클이 $e$를 지나지 않으면, 그 사이클이 지나는 변은 모두 $G$의 변입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "사이클의 (n)"은 [[cycle-in-a-graph|그래프의 사이클]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을 뜻한다. 두 꼭짓점이 이어져 있다는 것은 정의에 의해 그 사이에 걸음이 있다는 것이고, 걸음의 (3)에 의해 경로가 있다는 것과 같다.

**(1)의 증명.** (i) $e$를 지나는 $G$의 사이클이 있으면 사이클의 (5)에 의해 $x$와 $y$는 $G - e$에서 이어져 있다. 거꾸로 $x$와 $y$가 $G - e$에서 이어져 있다고 하고, $G - e$의 $x$에서 $y$로 가는 경로 $p$와 그 길이 $l$을 잡자. $e$는 원소를 $2$개 가지므로 [[graph|그래프]]의 (1)의 (i)에 의해 $x \ne y$이다. 길이 $0$인 걸음은 시작점과 끝점이 같으므로(걸음의 (1)의 (ii)) $l \ne 0$이다. $l = 1$이면 $p$가 지나는 변 $\{p(0), p(1)\} = \{x, y\} = e$가 $G - e$의 변 집합 $E - \{e\}$의 원소여야 하므로 $l \ne 1$이다. $l \ge 0$이므로 (Z5)와 (Z1)에 의해 $l \ge 2$이다. 부분그래프의 (2)의 (i)에 의해 $G - e$는 $G$의 부분그래프이므로 걸음의 (5)의 (i)에 의해 $p$는 $G$의 $x$에서 $y$로 가는 길이 $l$인 경로이다. $\{y, x\} = e \in E$이므로 사이클의 (4)의 (ii)에 의해, $0 \le i \le l$에서 값이 $p(i)$이고 $l + 1$에서 값이 $x$인 함수 $c$는 $G$의 길이 $l + 1$인 사이클이다. $c$가 지나는 변 $\{c(l), c(l + 1)\} = \{y, x\}$는 $e$이다.

(ii) $e$를 지나는 사이클이 있으면 사이클의 (5)에 의해 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다. 그런 사이클이 없다고 하자. (i)에 의해 $x$와 $y$는 $G - e$에서 이어져 있지 않다. 부분그래프의 (2)의 (i), (ii)에 의해 $G - e$는 그래프이고, $e$는 원소를 $2$개 갖는 $V$의 부분집합으로서 $G - e$의 변 집합 $E - \{e\}$에 속하지 않으며, $(G - e) + e = G$이다. 성분의 (7)의 (iii)을 그래프 $G - e$와 $e$에 쓰면 $|\mathcal{C}_G| = |\mathcal{C}_{G - e}| - 1$, 곧 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다.

**(2)의 증명.** $G$가 숲이라 하자. $H$에 사이클이 있으면 사이클의 (7)에 의해 그것은 $G$의 사이클이므로 어긋난다. 따라서 $H$는 숲이다. $G$가 나무이면 숲이므로 $H$는 숲이고, $H$가 연결 그래프이면 $H$는 나무이다.

$f : V \to V'$이 $G$에서 $G' = (V', E')$으로의 동형사상이라 하자. [[graph-isomorphism|그래프의 동형]]의 (3)의 (ii)에 의해 $f^{-1}$은 $G'$에서 $G$로의 동형사상이다. $G'$의 사이클 $w'$이 있으면 사이클의 (7)에 의해 $f^{-1} \circ w'$은 $G$의 사이클이고, $G$의 사이클 $w$가 있으면 $f \circ w$는 $G'$의 사이클이다. 따라서 $G$에 사이클이 있는 것은 정확히 $G'$에 사이클이 있을 때이고, 숲에 관한 주장이 성립한다. 성분의 (6)에 의해 $G$가 연결 그래프인 것은 정확히 $G'$이 연결 그래프일 때이므로 나무에 관한 주장도 성립한다.

**(3)의 증명.** $G$가 숲이고 $C \in \mathcal{C}_G$라 하자. 부분그래프의 (2)의 (i)에 의해 $G[C]$는 $G$의 부분그래프이므로 (2)에 의해 숲이고, 성분의 (4)의 (ii)에 의해 연결 그래프이다. 따라서 $G[C]$는 나무이다.

거꾸로 모든 $C \in \mathcal{C}_G$에서 $G[C]$가 나무라 하자. $G$에 길이 $k$인 사이클 $w$가 있다고 하고 $C = [w(0)]_G$라 하자. 성분의 (2)에 의해 $C \in \mathcal{C}_G$이고 $w(0) \in C$이며, 성분의 (4)의 (ii)에 의해 모든 $v \in C$에서 $\Gamma_G(v) \subseteq C$이다. 성분의 (4)의 (i)에 의해 시작점이 $C$에 있는 걸음 $w$가 지나는 꼭짓점은 모두 $C$에 있다. 걸음의 (5)의 (i)에 의해 공역을 $C$로 선언한 $w$는 $G[C]$의 길이 $k$인 걸음이다. $w(0) = w(k)$이고 $w$의 $\{0, \dots, k - 1\}$로의 제한이 단사라는 것은 공역과 상관없으므로 이것은 $G[C]$의 사이클이다. 이것은 $G[C]$가 나무라는 것에 어긋나므로 $G$는 숲이다.

**(4)의 증명.** $G$의 사이클 $w$가 있으면 그 길이 $k$는 $3$ 이상이므로 $\{w(0), w(1)\} \in E$이다. 따라서 $E = \emptyset$인 그래프에는 사이클이 없다. 꼭짓점 집합이 $\{a\}$인 그래프는 [[graph|그래프]]의 (3)에 의해 변이 없으므로 숲이고, 성분의 (5)에 의해 연결 그래프이므로 나무이다.

$a \ne b$이면 [[graph|그래프]]의 (1)의 (i)에 의해 $\{a, b\}$는 원소를 $2$개 가지므로 $G_2 = (\{a, b\}, \{\{a, b\}\})$는 그래프이다. 걸음의 (1)의 (iii)에 의해 $a$에서 $b$로 가는 길이 $1$인 걸음이 있으므로 $b \in [a]_{G_2}$이고, $a \in [a]_{G_2}$이므로 $[a]_{G_2} = \{a, b\}$이다. 성분의 (5)에 의해 $G_2$는 연결 그래프이다. $G_2$에 길이 $k$인 사이클이 있으면 사이클의 (1)에 의해 $3 \le k \le 2$가 되어 어긋나므로 $G_2$는 숲이다.

**(5)의 증명.** $G$가 숲이면 $e$를 지나는 사이클이 없으므로 (1)의 (ii)에 의해 앞 문장이 성립한다. $G$가 나무이면 성분의 (5)에 의해 $|\mathcal{C}_G| = 1$이므로 $|\mathcal{C}_{G - e}| = 2$이고, 다시 성분의 (5)에 의해 $G - e$는 연결 그래프가 아니다. $x$와 $y$가 $G - e$에서 이어져 있지 않으므로 성분의 (2)에 의해 $[x]_{G - e}$와 $[y]_{G - e}$는 $\mathcal{C}_{G - e}$의 서로 다른 두 원소이다. 원소를 $2$개 갖는 집합 $\{[x]_{G - e}, [y]_{G - e}\}$([[graph|그래프]]의 (1)의 (i))가 원소를 $2$개 갖는 $\mathcal{C}_{G - e}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 둘은 같다.

**(6)의 증명.** 부분그래프의 (2)의 (ii)에 의해 $G + e$는 그래프이고, $G$는 $G + e$의 생성 부분그래프이며, $(G + e) - e = G$이다. $e$는 $G + e$의 변이다.

$G + e$가 숲이라 하자. (2)에 의해 $G$는 숲이다. $x$와 $y$가 $G = (G + e) - e$에서 이어져 있다면 (1)의 (i)을 그래프 $G + e$와 그 변 $e$에 써서 $e$를 지나는 $G + e$의 사이클이 생기므로 어긋난다. 따라서 $x$와 $y$는 $G$에서 이어져 있지 않다.

거꾸로 $G$가 숲이고 $x$와 $y$가 $G$에서 이어져 있지 않다고 하자. $G + e$에 길이 $k$인 사이클 $w$가 있다고 하자. $w$가 $e$를 지나면 (1)의 (i)에 의해 $x$와 $y$가 $(G + e) - e = G$에서 이어져 있게 되어 어긋난다. $w$가 $e$를 지나지 않으면 $w$가 지나는 변은 모두 $G + e$의 변 집합에서 $e$를 뺀 $(G + e) - e = G$의 변 집합 $E$의 원소이고, $w$가 지나는 꼭짓점은 $V$의 원소이다. 걸음의 (5)의 (i)에 의해 $w$는 $G$의 길이 $k$인 걸음이고, $w(0) = w(k)$와 제한의 단사성은 그대로이므로 $G$의 사이클이다. 이것은 $G$가 숲이라는 것에 어긋난다. 따라서 $G + e$는 숲이다.
:::

## 예시와 반례

:::example[연결 성분이 둘인 숲]
$V = \{1, 2, 3, 4, 5, 6\}$, $E = \{\{1, 2\}, \{2, 3\}, \{2, 4\}, \{5, 6\}\}$인 그래프 $G$를 봅시다. 꼭짓점 $1$, $3$, $4$, $5$, $6$의 차수는 $1$이고 꼭짓점 $2$의 차수는 $3$이므로 잎은 $1$, $3$, $4$, $5$, $6$의 다섯입니다. 두 집합 $\{1, 2, 3, 4\}$와 $\{5, 6\}$은 저마다 그 꼭짓점의 이웃을 모두 품고, $G[\{1, 2, 3, 4\}]$에서는 $2$에서 $1$, $3$, $4$로, $G[\{5, 6\}]$에서는 $5$에서 $6$으로 길이 $1$인 걸음이 있어 둘 다 연결 그래프이므로, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 이 둘이 $G$의 연결 성분입니다. 변이 셋인 $G[\{1, 2, 3, 4\}]$에 사이클이 있다면 길이가 $3$ 이상이어서 차수가 $2$ 이상인 꼭짓점을 셋 이상 지나야 하는데([[cycle-in-a-graph|그래프의 사이클]]의 (1), (2)와 [[subgraph|부분그래프]]의 (4)의 (i)) 차수가 $2$ 이상인 꼭짓점은 $2$ 하나뿐이므로 나무입니다. $G[\{5, 6\}]$는 (4)의 셋째 그래프이므로 나무입니다. (3)에 의해 $G$는 숲이고, 연결 그래프가 아니므로 나무가 아닙니다.

$4$와 $5$는 $G$에서 이어져 있지 않으므로 (6)에 의해 $G + \{4, 5\}$는 숲이고, 그 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (iii)에 의해 하나뿐이므로 나무입니다. 한편 $1$과 $3$은 $1, 2, 3$으로 이어져 있으므로 (6)에 의해 $G + \{1, 3\}$은 숲이 아닙니다. 실제로 $1, 2, 3, 1$이 그 사이클입니다.
:::

:::counterexample[나무의 연결이 아닌 부분그래프]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$인 그래프 $P$는 $2$에서 $1$과 $3$으로 길이 $1$인 걸음이 있으므로 $[2]_P = V$인 연결 그래프이고([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)), 사이클이 있다면 [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 길이 $3$인 사이클이 서로 다른 변 셋을 지나야 하는데 변이 둘뿐이므로 나무입니다. 그 생성 부분그래프 $H = (\{1, 2, 3\}, \{\{1, 2\}\})$는 (2)에 의해 숲이지만, 꼭짓점 $3$에는 이웃이 없으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[3]_H = \{3\}$이어서 연결 그래프가 아니고, 따라서 나무가 아닙니다. (2)에서 "$H$가 연결 그래프이면"을 뺄 수 없습니다. $H$는 $P$에서 변 $\{2, 3\}$을 지운 그래프이기도 해서, (5)가 말하는 대로 연결 성분이 $\{1, 2\}$와 $\{3\}$의 둘입니다.
:::

## 확인 질문

:::check[그래프 G 의 꼭짓점이 1, 2, 3, 4, 5 이고 변이 {1, 2}, {2, 3}, {3, 4}, {4, 2}, {4, 5} 일 때 어떤 사이클도 지나지 않는 변은 무엇인가?]
$\{1, 2\}$와 $\{4, 5\}$입니다. $2, 3, 4, 2$는 사이클이므로 $\{2, 3\}$, $\{3, 4\}$, $\{4, 2\}$는 사이클이 지나는 변입니다. $G - \{1, 2\}$에서 꼭짓점 $1$에는 이웃이 없으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[1] = \{1\}$이고 $1$과 $2$는 이어져 있지 않습니다. (1)의 (i)에 의해 $\{1, 2\}$는 어떤 사이클도 지나지 않는 변이고, (1)의 (ii)에 의해 지우면 연결 성분이 $1$개에서 $2$개가 됩니다. $\{4, 5\}$도 꼭짓점 $5$로 같은 논법을 씁니다.
:::

:::check[꼭짓점 집합이 {1, 2, 3} 인 나무는 몇 개인가?]
$3$개입니다. 변 집합은 $\{\{1, 2\}, \{1, 3\}, \{2, 3\}\}$의 부분집합입니다([[graph|그래프]]의 (4)의 (ii)). 세 변을 모두 가지면 $1, 2, 3, 1$이 사이클입니다. 변이 하나 이하이면 어떤 꼭짓점에는 이웃이 없어 그 꼭짓점 하나가 연결 성분이 되므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)) 연결 그래프가 아닙니다. 변이 둘인 세 경우에는 두 변에 함께 들어 있는 꼭짓점에서 다른 두 꼭짓점으로 길이 $1$인 걸음이 있으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 연결 그래프이고, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 서로 다른 변 셋을 지나야 하므로 없습니다. 따라서 나무는 변을 둘 갖는 세 그래프입니다.
:::
