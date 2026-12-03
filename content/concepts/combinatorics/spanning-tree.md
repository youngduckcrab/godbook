---
title: 생성나무
title_en: Spanning Tree
aliases: [생성 숲, 신장 나무, 걸침 나무, spanning tree, spanning forest, every connected graph has a spanning tree]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 그래프의 생성 부분그래프로서 나무인 것을 생성나무라 한다. 그래프가 생성나무를 갖는 것은 정확히 연결 그래프일 때이고, 연결인 생성 부분그래프 가운데 변이 가장 적은 것이 생성나무이다. 생성나무의 변은 꼭짓점의 개수보다 하나 적다. 모든 그래프는 연결 성분을 바꾸지 않는 생성 숲을 갖고, 꼭짓점이 둘 이상인 연결 그래프에는 지워도 연결이 유지되는 꼭짓점이 둘 이상 있다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, leaves-of-a-tree, edges-of-a-tree]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, 소절 Spanning Trees, 문단 414, Definition 2.2.7 (source/sec_gt-trees.ptx:417–430), Theorem 2.2.8 (436–442), 문단 446 과 450, Example 2.2.9 (453–503); Practice Problems 의 1, 3번(웹판의 WeBWorK 문제 ww-gt-treeTF, ww-gt-spanning-tree — 원본 source/practice/gt-trees.ptx 에는 문제 파일 이름만 있다), Additional Exercises 5번 (source/exercises/gt-trees.ptx:203–215), 12번 (397–452), 13–15번 (454–510), 16번 (512–526)"
    checked: original
    note: "Definition 2.2.7 은 연결 그래프 G 에 대하여 G 의 모든 꼭짓점을 포함하는 부분그래프로서 나무인 것을 spanning tree 라 한다. 이 사이트는 아무 그래프에서 생성나무를 정의하고, 생성나무가 있는 것이 정확히 연결 그래프일 때임을 (1)로 보인다. Theorem 2.2.8 은 모든 연결 그래프가 spanning tree 를 갖는다고 진술하고 증명 블록이 없다. 446 은 사이클이 있는 동안 사이클 위의 변을 하나씩 지우는 방법을 적고, 지운 그래프 G₁ = G − e 를 'This tree is still connected' 라고 부르는데 G₁ 에는 사이클이 남아 있을 수 있어 나무가 아닐 수 있다. 그 방법이 끝나는 까닭은 지울 변이 유한 개라는 것이다. 이 사이트의 (2)는 이 반복 대신 정렬 원리로 변이 가장 적은 연결인 생성 부분그래프를 잡는다. 450 은 빈 그래프에서 시작해 사이클을 만들지 않는 변을 더해 가는 방법도 적는다. Example 2.2.9 는 꼭짓점 일곱 개인 그래프의 서로 다른 생성나무 둘을 찾는다. Additional Exercises 12번은 한 그래프의 생성나무들이 모두 동형인지, 변의 개수가 같은지, 잎의 개수가 같은지 묻고, 풀이는 K₄ 의 생성나무로 path 와 star 를 들며 변의 개수는 같다고 답한다. (3)이 그 둘째 물음이다. 예시 '사각형에 대각선 하나를 더한 그래프의 두 생성나무'는 이 풀이와 같은 발상(경로 모양과 별 모양의 두 생성나무)이다. 5번의 실마리(212)는 생성나무를 생각해 보라고 한다. 16번은 모든 생성나무에 들어가는 변을 묻고, 그런 변을 지우면 그래프가 연결이 아니게 된다고 적는다. 13번은 주어진 그래프의 생성나무를 모두 찾아 세라 하고, 14번은 생성나무가 정확히 7 개인 그래프를, 15번은 나무가 아닌 연결 그래프에 생성나무가 셋 이상 있음을 보이라 한다. 확인 질문 'K₃ 의 생성나무는 몇 개인가?'는 13번과 같은 종류의 셈이고, 그 답 3 은 15번의 하한과 같다. Practice Problems 1번의 첫 보기는 생성나무가 정확히 하나인 연결 그래프가 있는지 묻는다. 확인 질문 '나무 G 의 생성나무는 무엇인가?'가 그런 그래프(나무)를 보인다. 3번은 꼭짓점 12 개, 변 17 개인 연결 그래프에서 생성나무를 얻으려고 지우는 변의 개수를 묻는다((3))."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Definition 5.5.7, Theorem 5.5.8 과 그 증명과 뒤 문단, p.106; Corollary 5.5.9 와 그 증명, p.106–107; Definition 5.5.11, Theorem 5.5.12 와 그 증명, p.107"
    checked: original
    note: "Definition 5.5.7 은 꼭짓점이 n 개인 연결 그래프의 부분그래프로서 꼭짓점이 n 개인 나무를 spanning tree 라 한다. Theorem 5.5.8 은 모든 연결 그래프가 spanning tree 를 갖는다고 진술하고, 변의 개수에 대한 귀납법으로 사이클 위의 변 하나를 지운 그래프에 기대어 증명한다. 그 증명은 G 가 나무이면 G 자신이 spanning tree 라고 적는다(확인 질문 '나무 G 의 생성나무는 무엇인가?'는 그것이 하나뿐임을 묻는다). 뒤 문단은 생성나무가 하나로 정해지지 않을 수 있고 pendant edge 와 bridge 는 모든 생성나무에 들어간다고 적는다. Corollary 5.5.9 의 증명은 생성나무를 써서 연결 그래프의 변이 n − 1 개 이상임을 보인다. Definition 5.5.11 은 지우면 연결이 끊기는 꼭짓점을 cutpoint 라 하고, Theorem 5.5.12 는 모든 연결 그래프에 cutpoint 가 아닌 꼭짓점이 있다고 진술하며 증명은 생성나무의 pendant vertex 를 지우라는 한 문장이다. 이 사이트의 (5)는 꼭짓점이 둘 이상인 연결 그래프에서 그런 꼭짓점이 둘 이상이라고 진술하고, 생성나무에서 지운 그래프가 원래 그래프에서 지운 그래프의 생성 부분그래프라는 것으로 증명을 채운다. 꼭짓점이 하나인 그래프에서는 G − v 가 정의되지 않는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(잎·생성나무 없이 변의 수에 대한 귀납, 정렬 원리로 잡은 가장 작은 연결 생성 변 집합). 자기 검토에서 메모의 블록 가리킴 1건, 메모 안 링크 1건, 예고 2곳, 끝나지 않던 확인 질문 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 부분그래프, 생성 부분그래프, $G - e$, $G - v$는 [[subgraph|부분그래프]]의 것이다. 이어져 있다, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이며, 숲, 나무, 잎은 [[tree|나무와 숲]]의 것이다.

**생성나무와 생성 숲.** $G = (V, E)$가 그래프라 하자. $G$의 생성 부분그래프로서 나무인 것을 $G$의 **생성나무**(spanning tree)라 한다. $G$의 생성 부분그래프 $H$로서 숲이고 $\mathcal{C}_H = \mathcal{C}_G$인 것을 $G$의 **생성 숲**(spanning forest)이라 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (존재) $G$가 생성나무를 갖는 것은 정확히 $G$가 연결 그래프일 때이다.
2. (변이 가장 적은 연결인 생성 부분그래프) $G$가 연결 그래프이고 $F_0 \subseteq E$이며 $(V, F_0)$이 연결 그래프라 하자. 그러면 $F \subseteq F_0$인 $G$의 생성나무 $(V, F)$가 있다. 더 자세히, $F \subseteq F_0$이고 $(V, F)$가 연결 그래프인 $F$ 가운데 $|F|$가 가장 작은 것이 있고, 그런 $F$마다 $(V, F)$는 $G$의 생성나무이다.
3. (변의 개수) $G$의 생성나무의 변은 $|V| - 1$개이다.
4. (생성 숲) $G$는 생성 숲을 갖는다. $G$의 생성 숲의 변은 $|V| - |\mathcal{C}_G|$개이다.
5. (지워도 연결인 꼭짓점) $G$가 연결 그래프이고 $|V| \ge 2$이면, $G - v$가 연결 그래프인 $v \in V$가 둘 이상 있다. 더 자세히, $T$가 $G$의 생성나무이면 $T$의 잎 $v$마다 $G - v$는 연결 그래프이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; subgraphs, spanning subgraphs, $G - e$ and $G - v$ are as in the entry on subgraphs. Being joined, $\mathcal{C}_G$ and connected graphs are as in the entry on connected graphs and components of a graph; cycles are as in the entry on cycles in a graph; forests, trees and leaves are as in the entry on trees and forests.

**Spanning trees and spanning forests.** Let $G = (V, E)$ be a graph. A spanning subgraph of $G$ that is a tree is called a **spanning tree** of $G$. A spanning subgraph $H$ of $G$ that is a forest with $\mathcal{C}_H = \mathcal{C}_G$ is called a **spanning forest** of $G$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Existence) $G$ has a spanning tree exactly when $G$ is connected.
2. (Connected spanning subgraphs with fewest edges) Let $G$ be connected, $F_0 \subseteq E$, and suppose $(V, F_0)$ is connected. Then there is a spanning tree $(V, F)$ of $G$ with $F \subseteq F_0$. More precisely, among the sets $F \subseteq F_0$ for which $(V, F)$ is connected there is one with $|F|$ smallest, and for every such $F$ the graph $(V, F)$ is a spanning tree of $G$.
3. (Number of edges) A spanning tree of $G$ has $|V| - 1$ edges.
4. (Spanning forests) $G$ has a spanning forest. A spanning forest of $G$ has $|V| - |\mathcal{C}_G|$ edges.
5. (Vertices whose removal keeps connectivity) If $G$ is connected and $|V| \ge 2$, then there are at least two vertices $v \in V$ for which $G - v$ is connected. More precisely, if $T$ is a spanning tree of $G$, then $G - v$ is connected for every leaf $v$ of $T$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1), (L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted fact that differences of integers are integers.
:::

## 직관

연결 그래프에서 변을 하나씩 빼되 끊어지지 않게 빼 나가면, 더는 뺄 수 없을 때 남는 것은 모든 꼭짓점을 잇는 뼈대입니다. 고리가 남아 있다면 그 고리 위의 변 하나는 빼도 끊어지지 않으므로 아직 뺄 수 있었을 것이고, 그래서 뼈대에는 고리가 없습니다((2)). 이 뼈대가 생성나무이고, 어떻게 빼 나갔든 변은 꼭짓점보다 하나 적게 남습니다((3)).

연결 그래프가 아니면 덩어리마다 뼈대를 따로 남길 수 있고, 그것이 생성 숲입니다((4)). 생성나무의 잎은 뼈대의 가지 끝이어서, 그 꼭짓점을 원래 그래프에서 지워도 나머지는 뼈대의 나머지로 여전히 이어져 있습니다((5)).

## 증명

:::idea
(2)는 연결을 유지하는 $F \subseteq F_0$ 가운데 $|F|$가 가장 작은 것을 정렬 원리로 잡는 것이다. $(V, F)$에 사이클이 있으면 [[cycle-in-a-graph|그래프의 사이클]]의 (5)에 의해 그 위의 변 하나를 더 지워도 연결이므로 $|F|$가 가장 작다는 것에 어긋난다. (4)는 같은 논법을 "연결 성분이 그대로"인 생성 부분그래프에 쓴다. (5)는 생성나무에서 잎을 지운 나무가 $G - v$의 생성 부분그래프라는 것이다.
:::

:::hint
$F \subseteq E$이면 $(V, F)$는 $G$의 생성 부분그래프이고, $d \in F$이면 $(V, F) - d = (V, F - \{d\})$입니다.
:::

:::hint
(5)에서 $T = (V, F)$의 잎 $v$를 지운 $T - v$와 $G - v$는 꼭짓점 집합이 둘 다 $V - \{v\}$입니다. 변 집합을 비교하십시오.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "사이클의 (n)"은 [[cycle-in-a-graph|그래프의 사이클]]의 (n)을 뜻한다. 부분그래프의 (5)의 (i)에 의해 $F \subseteq E$이면 $(V, F)$는 $G$의 생성 부분그래프이고, $G$의 생성 부분그래프는 모두 이 꼴이다. 부분그래프의 (5)의 (ii)에 의해 $d \in F$이면 $(V, F) - d = (V, F - \{d\})$의 변은 $|F| - 1$개이다. [[graph|그래프]]의 (2)의 (iv)에 의해 $E$와 그 부분집합은 유한집합이다.

**(2)의 증명.** $A$를 $F \subseteq F_0$이고 $(V, F)$가 연결 그래프인 $F$에 대한 $|F|$ 전체의 집합이라 하자. $F = F_0$이 조건을 만족하므로 $A$는 공집합이 아니고, $0$으로 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $a$가 있다. 따라서 $|F|$가 가장 작은 $F$가 있다.

$F \subseteq F_0$이고 $(V, F)$가 연결 그래프이며 $|F| = a$라 하자. $(V, F)$에 사이클이 있다고 하고 그것이 지나는 변 $d$를 하나 잡자(길이가 $3$ 이상이므로 지나는 변이 있다). 사이클의 (5)를 그래프 $(V, F)$와 $d$에 쓰면 $(V, F) - d = (V, F - \{d\})$는 연결 그래프이다. $F - \{d\} \subseteq F_0$이므로 $|F| - 1 \in A$인데, (L3)에 의해 $|F| - 1 < a$이므로 $a$가 최소 원소라는 것과 (L1)에 어긋난다. 따라서 $(V, F)$는 숲이고, 연결 그래프이므로 나무이다. $F \subseteq E$이므로 $(V, F)$는 $G$의 생성나무이다.

**(1)의 증명.** $G$가 연결 그래프이면 (2)를 $F_0 = E$에 쓴다. $(V, E) = G$는 연결 그래프이므로 $G$의 생성나무가 있다. 거꾸로 $T$가 $G$의 생성나무이면 $T$는 연결 그래프인 $G$의 생성 부분그래프이므로 성분의 (7)의 (i)에 의해 $G$는 연결 그래프이다.

**(3)의 증명.** 생성나무 $T = (V, F)$는 나무이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|F| = |V| - 1$이다.

**(4)의 증명.** $B$를 $F \subseteq E$이고 $\mathcal{C}_{(V, F)} = \mathcal{C}_G$인 $F$에 대한 $|F|$ 전체의 집합이라 하자. $F = E$가 조건을 만족하므로 $B$는 공집합이 아니고, 정렬 원리의 3에 의해 최소 원소 $b$가 있다. $\mathcal{C}_{(V, F)} = \mathcal{C}_G$이고 $|F| = b$인 $F$를 잡고 $H = (V, F)$라 하자. $H$에 사이클이 있다면 그것이 지나는 변 $d$에 대하여 사이클의 (5)에 의해 $\mathcal{C}_{H - d} = \mathcal{C}_H = \mathcal{C}_G$이고 $H - d = (V, F - \{d\})$이므로 $|F| - 1 \in B$가 되어 (2)의 증명과 같이 어긋난다. 따라서 $H$는 $G$의 생성 숲이다.

$H = (V, F)$가 $G$의 생성 숲이면 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $|V| - |F| = |\mathcal{C}_H| = |\mathcal{C}_G|$이므로 $|F| = |V| - |\mathcal{C}_G|$이다.

**(5)의 증명.** $G$가 연결 그래프이고 $|V| \ge 2$라 하자. (1)에 의해 생성나무 $T = (V, F)$가 있고, [[leaves-of-a-tree|나무의 잎]]의 (2)의 (ii)에 의해 $T$에는 서로 다른 잎이 둘 이상 있다. 따라서 둘째 문장을 보이면 첫 문장이 따라 나온다.

$T = (V, F)$가 $G$의 생성나무이고 $v$가 $T$의 잎이라 하자. $T$는 꼭짓점이 $|V| \ge 2$개인 나무이므로 [[leaves-of-a-tree|나무의 잎]]의 (3)에 의해 $V \ne \{v\}$이고 $T - v$는 나무, 따라서 연결 그래프이다. 부분그래프의 (6)에 의해 $T - v$와 $G - v$는 꼭짓점 집합이 둘 다 $V - \{v\}$이고, 변 집합은 각각 $\{f \in F : v \notin f\}$와 $\{e \in E : v \notin e\}$이다. $F \subseteq E$이므로 앞의 것은 뒤의 것의 부분집합이고, $T - v$는 그래프이므로 $G - v$의 생성 부분그래프이다. 성분의 (7)의 (i)에 의해 $G - v$는 연결 그래프이다.
:::

## 예시와 반례

:::example[사각형에 대각선 하나를 더한 그래프의 두 생성나무]
꼭짓점 집합이 $\{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 1\}$, $\{1, 3\}$의 다섯인 그래프 $G$에서 (2)의 증명처럼 변을 줄여 봅시다. $1, 2, 3, 1$이 사이클이므로 $\{1, 3\}$을 지워도 연결이고, 남은 그래프에서 $1, 2, 3, 4, 1$이 사이클이므로 $\{4, 1\}$을 지워도 연결입니다. 남은 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$의 생성 부분그래프는 연결 그래프이고 변이 $3 = 4 - 1$개이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲, 곧 생성나무입니다. 처음에 $\{2, 3\}$(사이클 $1, 2, 3, 1$ 위)을 지우고 이어서 $\{3, 4\}$(남은 그래프의 사이클 $1, 3, 4, 1$ 위)를 지웠다면 변 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$의 생성나무가 남습니다. 두 생성나무는 모양이 다르지만(앞의 것은 잎이 $1$과 $4$의 둘, 뒤의 것은 $2$, $3$, $4$의 셋) (3)대로 변은 둘 다 $3$개입니다. 앞의 생성나무의 잎 $1$과 $4$를 $G$에서 지워도 (5)대로 $G - 1$, $G - 4$는 연결 그래프입니다.
:::

:::counterexample[연결 그래프가 아닌 그래프의 생성 숲]
꼭짓점 집합이 $\{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 1\}$의 셋인 그래프 $G$는 연결 그래프가 아니므로 (1)에 의해 생성나무가 없습니다. $4$에는 $G$에서 이웃이 없으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[4]_G = \{4\}$입니다. 그러나 (4)대로 생성 숲은 있습니다. 변 $\{1, 2\}$, $\{2, 3\}$의 생성 부분그래프는 연결 성분이 $\{1, 2, 3\}$과 $\{4\}$로 $G$와 같고 숲이며, 변의 개수는 $|V| - |\mathcal{C}_G| = 4 - 2 = 2$입니다.
:::

## 확인 질문

:::check[나무 G 의 생성나무는 무엇인가?]
$G$ 자신뿐입니다. $G$는 나무이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|E| = |V| - 1$입니다. 생성나무 $(V, F)$의 변은 (3)에 의해 $|V| - 1 = |E|$개이고 $F \subseteq E$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $F = E$입니다.
:::

:::check[K₃ 의 생성나무는 몇 개인가?]
$3$개입니다. 생성나무의 변은 (3)에 의해 $2$개이므로 세 변 가운데 하나를 뺀 세 생성 부분그래프만 후보이고, 각각은 한 꼭짓점에서 다른 두 꼭짓점으로 변이 있는 연결 그래프이며 변이 $3 - 1 = 2$개이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲, 곧 나무입니다.
:::
