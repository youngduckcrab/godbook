---
title: 나무의 판정
title_en: Characterizations of Trees
aliases: [나무의 동치 조건, 최소 연결 그래프, 최대 비순환 그래프, characterization of trees, equivalent conditions for a tree, minimally connected graph, maximal acyclic graph]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 꼭짓점이 n 개인 그래프에서 다음 여섯은 서로 같은 조건이다. 나무이다. 연결 그래프이고 변이 n − 1 개이다. 숲이고 변이 n − 1 개이다. 모든 두 꼭짓점 사이에 경로가 정확히 하나이다. 연결 그래프이고 어느 변을 지워도 연결 그래프가 아니다. 숲이고 인접하지 않은 두 꼭짓점을 잇는 변을 더하면 숲이 아니다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, unique-paths-in-a-tree, edges-of-a-tree]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, Investigate! (source/sec_gt-trees.ptx:36–73), 문단 251–257, 미리보기 활동 1번 (175–239), Reading Questions 1번 (649–685), Practice Problems 의 1, 2번(웹판의 WeBWorK 문제 ww-gt-treeTF, ww-gt-forest-components — 원본 source/practice/gt-trees.ptx 에는 문제 파일 이름만 있다), Additional Exercises 4번 (source/exercises/gt-trees.ptx:188–201)과 6번 (217–232)"
    checked: original
    note: "251–257 은 나무와 같은 다른 조건, 곧 모든 나무가 갖고 나무만 갖는 성질을 알고 싶다고 적는다. Investigate! 와 미리보기 활동 1번은 연결이 되게 하는 가장 적은 변의 생성 부분그래프와 사이클이 없게 하는 가장 많은 변의 생성 부분그래프를 찾게 하고 변의 개수가 같은지 묻는다. (v)와 (vi)이 이 두 극단을 나무의 조건으로 적은 것이다. Reading Questions 1번은 꼭짓점이 10 개인 나무에서 '모든 두 꼭짓점 사이에 path 가 하나뿐이다', '어느 변을 지워도 연결이 아니다', '인접하지 않은 두 꼭짓점을 잇는 변을 더하면 사이클이 생긴다'를 반드시 참인 보기로 둔다. 이 셋이 (i)에서 (iv), (v), (vi)로 가는 방향이다. Additional Exercises 4번은 v = e + 1 인 그래프가 나무인지 묻고, 6번은 연결이고 v < e + 1 인 그래프에 사이클이 있는지 묻는다. 반례 '조건 하나를 뺀 판정'의 마지막 그래프(꼭짓점 넷, 변 셋, 사이클이 있음)는 4번의 물음에 아니라고 답하는 예이고, Practice Problems 1번의 참·거짓 보기 '변보다 꼭짓점이 하나 많은 그래프는 나무이다'도 같은 물음이다. 확인 질문 '꼭짓점이 6 개이고 변이 5 개인 연결 그래프에서 변 하나를 지운 그래프는 연결 그래프일 수 있는가?'는 Reading Questions 1번의 둘째 보기와, '꼭짓점이 7 개이고 변이 6 개인 숲은 연결 그래프인가?'는 Practice Problems 2번(숲의 꼭짓점과 변의 개수로 연결 성분의 개수를 묻는다)과 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Corollary 5.5.9, p.106–107; Theorem 5.5.10, p.107; Exercises 5.5 의 2번 p.107, 3번 p.108"
    checked: original
    note: "Corollary 5.5.9 는 연결 그래프의 변이 정확히 n − 1 개인 것이 정확히 나무일 때라고 진술하고(이 사이트의 (i)과 (ii)), 생성나무로 증명한다. Theorem 5.5.10 은 (i)과 (iv)가 같다는 것이다. Exercises 5.5 의 2번은 나무의 모든 변이 지우면 연결이 끊기는 변(bridge)임을 보이라 하고((i)에서 (v)로), 3번은 G 가 나무인 것이 정확히 사이클이 없고 새 변을 더하면 사이클이 정확히 하나인 그래프가 될 때임을 보이라 한다. 이 사이트의 (vi)은 '사이클이 정확히 하나' 대신 '숲이 아니다', 곧 사이클이 있다로 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(잎·생성나무 없이 변의 수에 대한 귀납, 정렬 원리로 잡은 가장 작은 연결 생성 변 집합). 자기 검토에서 메모의 블록 가리킴 1건, 메모 안 링크 1건, 예고 2곳, 끝나지 않던 확인 질문 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접은 [[graph|그래프]]의 것이고, $G - e$와 $G + e$는 [[subgraph|부분그래프]]의 것이다. 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 숲과 나무는 [[tree|나무와 숲]]의 것이다. "경로가 정확히 하나이다"는 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 뜻이다.

$G = (V, E)$가 그래프이고 $n = |V|$라 하자. 다음 여섯은 서로 같은 조건이다.

- (i) $G$는 나무이다.
- (ii) $G$는 연결 그래프이고 $|E| = n - 1$이다.
- (iii) $G$는 숲이고 $|E| = n - 1$이다.
- (iv) 모든 $u, v \in V$에 대하여 $u$에서 $v$로 가는 $G$의 경로가 정확히 하나이다.
- (v) $G$는 연결 그래프이고, 모든 $e \in E$에서 $G - e$는 연결 그래프가 아니다.
- (vi) $G$는 숲이고, $G$에서 인접하지 않은 서로 다른 두 꼭짓점 $x$, $y$마다 $G + \{x, y\}$는 숲이 아니다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)를, 정수끼리의 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and adjacency are as in the entry on graphs, and $G - e$ and $G + e$ are as in the entry on subgraphs. Paths are as in the entry on walks and paths in a graph; being joined and connected graphs are as in the entry on connected graphs and components of a graph; forests and trees are as in the entry on trees and forests. "There is exactly one path" has the meaning given in the entry on uniqueness of paths in a tree.

Let $G = (V, E)$ be a graph and $n = |V|$. The following six conditions are equivalent.

- (i) $G$ is a tree.
- (ii) $G$ is connected and $|E| = n - 1$.
- (iii) $G$ is a forest and $|E| = n - 1$.
- (iv) For all $u, v \in V$ there is exactly one path in $G$ from $u$ to $v$.
- (v) $G$ is connected, and $G - e$ is not connected for every $e \in E$.
- (vi) $G$ is a forest, and for any two distinct vertices $x$, $y$ that are not adjacent in $G$, the graph $G + \{x, y\}$ is not a forest.

In the proofs we use the accepted laws of integer arithmetic and (Z5) of the entry on the well-ordering principle, and the accepted fact that differences of integers are integers.
:::

## 직관

나무는 "연결"과 "고리 없음"의 두 조건으로 정의되는데, 변의 개수 $n - 1$이 둘 가운데 하나를 대신할 수 있습니다((ii), (iii)). 연결 그래프는 변이 $n - 1$개 이상이고 숲은 $n - 1$개 이하이므로, 개수가 정확히 $n - 1$이면 한쪽 조건에서 다른 쪽이 따라 나옵니다.

(v)와 (vi)은 나무를 두 극단으로 봅니다. 나무는 연결을 유지하는 데 꼭 필요한 변만 가진 그래프여서 어느 변을 빼도 끊어지고, 고리 없이 가질 수 있는 변을 모두 가진 그래프여서 어느 변을 더해도 고리가 생깁니다. 변이 남아도는 연결 그래프에는 고리가 있고, 변이 모자란 숲은 여러 덩어리로 나뉘어 있습니다.

## 증명

:::idea
(i)과 (ii), (iii)은 [[edges-of-a-tree|나무의 변의 개수]]의 숲의 공식으로, (i)과 (iv)는 [[unique-paths-in-a-tree|나무의 경로의 유일성]]으로, (i)과 (v), (vi)은 [[tree|나무와 숲]]의 (5), (6)과 [[cycle-in-a-graph|그래프의 사이클]]의 (5)로 잇는다.
:::

:::hint
(ii)에서 (i)로 갈 때는 $|V| - |E| = 1 = |\mathcal{C}_G|$를 숲의 공식에 넣으십시오.
:::

:::hint
(vi)에서 (i)로 갈 때 $G$가 연결 그래프가 아니라면, 이어져 있지 않은 두 꼭짓점 $x$, $y$는 서로 다르고 인접하지도 않습니다. [[tree|나무와 숲]]의 (6)으로 $G + \{x, y\}$가 숲임을 보이십시오.
:::

:::proof
이 증명에서 "변의 개수의 (n)"은 [[edges-of-a-tree|나무의 변의 개수]]의 (n)을, "나무의 (n)"은 [[tree|나무와 숲]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을 뜻한다. 성분의 (5)에 의해 $G$가 연결 그래프인 것은 정확히 $|\mathcal{C}_G| = 1$일 때이다. 각 조건이 (i)과 같다는 것을 보인다.

**(i)과 (ii).** (i)이면 $G$는 연결 그래프이고 변의 개수의 (3)에 의해 $|E| = n - 1$이다. (ii)이면 $|V| - |E| = 1 = |\mathcal{C}_G|$이므로 변의 개수의 (2)에 의해 $G$는 숲이고, 연결 그래프이므로 나무이다.

**(i)과 (iii).** (i)이면 $G$는 숲이고 변의 개수의 (3)에 의해 $|E| = n - 1$이다. (iii)이면 변의 개수의 (2)에 의해 $|\mathcal{C}_G| = |V| - |E| = 1$이므로 $G$는 연결 그래프이고, 숲이므로 나무이다.

**(i)과 (iv).** [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)이다.

**(i)과 (v).** (i)이면 $G$는 연결 그래프이고, 모든 $e \in E$에서 나무의 (5)에 의해 $G - e$는 연결 그래프가 아니다. (v)라 하고 $G$에 길이 $k$인 사이클 $w$가 있다고 하자. $k \ge 3$이므로 $d = \{w(0), w(1)\}$은 $w$가 지나는 변이고 $d \in E$이다. [[cycle-in-a-graph|그래프의 사이클]]의 (5)에 의해 $G - d$는 연결 그래프이므로 (v)에 어긋난다. 따라서 $G$는 숲이고, 연결 그래프이므로 나무이다.

**(i)과 (vi).** (i)이라 하자. $G$는 숲이다. $x$, $y$가 $G$에서 인접하지 않은 서로 다른 두 꼭짓점이면 [[graph|그래프]]의 (1)의 (i)에 의해 $e = \{x, y\}$는 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$이다. $G$는 연결 그래프이므로 $x$와 $y$는 $G$에서 이어져 있고, 나무의 (6)에 의해 $G + e$는 숲이 아니다.

(vi)이라 하고 $G$가 연결 그래프가 아니라고 하자. 연결 그래프의 정의에 의해 $G$에서 이어져 있지 않은 두 꼭짓점 $x$, $y$가 있다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (1)의 (ii)에 의해 $x$는 $x$와 이어져 있으므로 $x \ne y$이고, 같은 항목의 (1)의 (iii)에 의해 $\{x, y\} \in E$이면 길이 $1$인 걸음이 있어 이어져 있게 되므로 $\{x, y\} \notin E$, 곧 $x$와 $y$는 인접하지 않는다. (vi)에 의해 $G + \{x, y\}$는 숲이 아니다. 그런데 $G$는 숲이고 $x$와 $y$는 $G$에서 이어져 있지 않으므로 나무의 (6)에 의해 $G + \{x, y\}$는 숲이다. 이것은 어긋나므로 $G$는 연결 그래프이고, 숲이므로 나무이다.
:::

## 예시와 반례

:::example[변의 개수로 판정한 나무]
꼭짓점 집합이 $\{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$의 넷인 그래프 $G$는 꼭짓점 $3$에서 $2$, $4$, $5$로, $2$에서 $1$로 변이 있으므로 모든 꼭짓점이 $3$과 이어져 있는 연결 그래프입니다. 변이 $4 = 5 - 1$개이므로 (ii)에 의해 나무입니다. 그러면 (v)에 의해 예컨대 $G - \{2, 3\}$은 연결 그래프가 아니고(연결 성분 $\{1, 2\}$와 $\{3, 4, 5\}$), (vi)에 의해 예컨대 $G + \{1, 5\}$는 숲이 아닙니다. 실제로 $1, 2, 3, 5, 1$이 그 사이클입니다.
:::

:::counterexample[조건 하나를 뺀 판정]
(v)와 (vi)의 두 조건은 하나만으로는 나무를 판정하지 못합니다. 꼭짓점이 $1$, $2$이고 변이 없는 그래프에서는 지울 변이 없으므로 "모든 $e \in E$에서 $G - e$는 연결 그래프가 아니다"가 참이지만, 이 그래프는 연결 그래프가 아니어서 나무가 아닙니다. 또 $K_3$에서는 인접하지 않은 서로 다른 두 꼭짓점이 없으므로 "그런 $x$, $y$마다 $G + \{x, y\}$는 숲이 아니다"가 참이지만, $1, 2, 3, 1$이 사이클이어서 나무가 아닙니다. 마찬가지로 $|E| = n - 1$만으로도 판정하지 못합니다. 꼭짓점 $\{1, 2, 3, 4\}$ 위에 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 1\}$을 둔 그래프는 변이 $3 = 4 - 1$개이지만 연결 그래프도 숲도 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 6 개이고 변이 5 개인 연결 그래프에서 변 하나를 지운 그래프는 연결 그래프일 수 있는가?]
없습니다. 이 그래프는 (ii)에 의해 나무이므로 (v)에 의해 어느 변을 지워도 연결 그래프가 아닙니다.
:::

:::check[꼭짓점이 7 개이고 변이 6 개인 숲은 연결 그래프인가?]
그렇습니다. (iii)에 의해 나무이므로 연결 그래프입니다. [[edges-of-a-tree|나무의 변의 개수]]의 (2)로 직접 보면 연결 성분의 개수가 $7 - 6 = 1$입니다.
:::
