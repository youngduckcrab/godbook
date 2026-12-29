---
title: 그림의 오일러 공식
title_en: Euler's Formula for Drawings
aliases: [평면에 그린 그래프의 오일러 공식, 영역의 개수, Euler's formula for planar graphs, number of faces]
kind: theorem
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 그래프의 그림에서 영역의 개수는 변의 개수에서 꼭짓점의 개수를 빼고 그래프의 연결 성분의 개수와 1을 더한 수이다. 연결 그래프이면 꼭짓점의 개수에서 변의 개수를 빼고 영역의 개수를 더한 값이 언제나 2이다. 따라서 영역의 개수는 그리는 방법과 상관이 없고, 영역이 하나인 것은 그래프가 숲인 것과 같다.
requires: [graph, drawing-of-a-graph, complement-of-a-drawing, components-of-a-graph, cycle-in-a-graph, tree, subgraph, number-of-elements-is-unique, mathematical-induction, edges-of-a-tree]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.2 와 그 증명 (pp.126–127)"
    checked: original
    note: "출처는 연결 그래프를 변이 가로지르지 않게 그렸을 때 r = m − n + 2 임을 변의 개수에 대한 귀납으로 증명한다. 나무이면 영역이 하나라는 것과 사이클 위의 변을 지우면 영역이 하나 준다는 것은 따로 증명하지 않는다. 이 항목의 귀납은 변이 없는 그래프에서 시작하고, 변 하나마다 영역의 개수가 어떻게 바뀌는지는 그림의 영역 항목의 (3)에서 가져온다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Euler's Formula for Planar Graphs, source/sec_gt-planar.ptx:371–474; 소절 Section Preview, :146–148; Practice Problems, source/practice/gt-planar.ptx:117–133; Additional Exercises, source/exercises/gt-planar.ptx:151–174, 184–195"
    checked: original
    note: "출처는 v − e + f = 2 를 연결 그래프에서 진술하고, 그래프를 한 변씩 만들어 가는 설명을 준 뒤 그 설명에 빈틈이 있다고 적는다. 연습문제의 풀이는 사이클 위의 변을 지우는 최소 반례 논법이다. 다른 연습문제는 연결 성분이 k개일 때 v − e + f 의 값을 묻는다. 이 항목의 (1)이 그 답이다. Practice Problems 에도 연결 성분의 수를 정해 주고 v − e + f 를 묻는 문제가 있다. (3)은 출처가 Section Preview 에서 변이 가로지르지 않는 한 어떻게 그려도 face 의 수가 같다고 증명 없이 적는 것이다. 예시 '정육면체의 겨냥도를 눌러 편 그림'처럼 작은 정사각형을 큰 정사각형 안에 넣고 꼭짓점끼리 이은 정육면체의 그림과 8 − 12 + 6 = 2 는 출처의 :726–745 에도 있다. 확인 질문 '꼭짓점이 7개, 변이 9개인 그래프를 영역이 3개가 되게 그릴 수 있는가?'는 꼭짓점 7개, 변 10개인 연결 그래프로 face 4개를 만들 수 있는지를 묻는 연습문제(source/exercises/gt-planar.ptx:48–59), 꼭짓점 10개, 변 14개인 그래프의 face 수를 묻는 Reading Question(source/sec_gt-planar.ptx:953–958)과 같은 종류이다. 예시 '몇 가지 그림의 영역 세기'의 K_4 의 영역이 4개라는 것은 출처의 :151–189 에도 있다."
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:47 (Description)"
    checked: original
    note: "출처는 변이 m개, 꼭짓점이 n개, 연결 성분이 k개일 때 face 의 수가 m − n + k + 1 이라고 증명 없이 적는다. (1)과 같은 식이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, Euler's Formula 와 그 증명, source/s_graphs_planar.ptx:52–88; K_4 의 그림, :32–43"
    checked: original
    note: "출처는 꼭짓점이 n개, 변이 m개인 연결 그래프를 평면에 그린 모든 그림에서 face 의 수 f 가 n − m + f = 2 를 만족한다고 진술한다((2), 연결 그래프에서의 (3)). 증명은 변의 개수에 대한 귀납이고, 변 하나를 지운 그래프가 연결일 때와 아닐 때로 나눈다. (4)의 두 경우와 같은 나눔이다. 이 항목은 연결이 아닌 그래프까지 (1)로 한꺼번에 세므로 연결 성분 둘에 귀납 가정을 따로 쓰지 않는다. 예시 '몇 가지 그림의 영역 세기'의 K_4 의 영역이 4개라는 것과 4 − 6 + 4 = 2 는 출처에도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\mathfrak{s}$는 $G$의 [[drawing-of-a-graph|그림]]이다. $\mathfrak{s}$의 영역은 [[complement-of-a-drawing|그림의 영역]]의 것이고 유한 개이다. 영역의 개수를 $N$이라 하자. $\mathcal{C}_G$는 $G$의 연결 성분 전체의 집합이고, $\mathcal{C}_G$와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 사이클은 [[cycle-in-a-graph|그래프의 사이클]], 숲과 나무는 [[tree|나무와 숲]], $G - e$는 [[subgraph|부분그래프]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 다음이 성립한다.

1. (영역의 개수) $N = |E| - |V| + |\mathcal{C}_G| + 1$이다.
2. (연결 그래프) $G$가 연결 그래프이면 $|V| - |E| + N = 2$이다.
3. (그리는 방법과 무관하다) $\mathfrak{s}'$도 $G$의 그림이면 $\mathfrak{s}'$의 영역의 개수도 $N$이다.
4. (변 하나를 지울 때) $e \in E$라 하자. $e$가 $G$의 어떤 사이클이 지나는 변이면 $\mathfrak{s}|_{G - e}$의 영역은 $N - 1$개이고, $e$가 $G$의 어떤 사이클도 지나지 않는 변이면 $N$개이다.
5. (영역이 하나인 경우) $N = 1$인 것은 정확히 $G$가 숲일 때이다. 따라서 $G$가 나무인 것은 정확히 $G$가 연결 그래프이고 $N = 1$일 때이다.
:::

:::english
Let $G = (V, E)$ be a graph and let $\mathfrak{s}$ be a drawing of $G$. The regions of $\mathfrak{s}$ are as in the entry on regions of a drawing, and there are finitely many. Let $N$ be the number of regions. The set $\mathcal{C}_G$ of all components of $G$ and connected graphs are as in the entry on components of a graph. Cycles, forests and trees, $G - e$, and the number of elements $|A|$ are as in the corresponding entries. The following hold.

1. (Number of regions) $N = |E| - |V| + |\mathcal{C}_G| + 1$.
2. (Connected graphs) If $G$ is a connected graph, then $|V| - |E| + N = 2$.
3. (Independence of the drawing) If $\mathfrak{s}'$ is also a drawing of $G$, then $\mathfrak{s}'$ also has $N$ regions.
4. (Deleting an edge) Let $e \in E$. If some cycle of $G$ traverses $e$, then $\mathfrak{s}|_{G - e}$ has $N - 1$ regions. If no cycle of $G$ traverses $e$, it has $N$ regions.
5. (One region) $N = 1$ if and only if $G$ is a forest. Hence $G$ is a tree if and only if $G$ is connected and $N = 1$.
:::

## 직관

그물을 물에 담가 두고 그물코의 수를 센다고 합시다. 매듭만 띄워 놓으면 물은 한 덩어리입니다. 실을 한 가닥씩 묶을 때마다 둘 중 하나가 일어납니다. 떨어져 있던 두 뭉치가 하나로 묶이거나, 이미 한 뭉치인 곳에 고리가 하나 닫힙니다. 앞의 경우에는 뭉치가 하나 줄고 물은 그대로이며, 뒤의 경우에는 뭉치는 그대로이고 물이 하나 더 갈라집니다. 어느 쪽이든 실의 수에서 뭉치의 감소와 물의 증가를 셈하면 맞아떨어집니다.

매듭이 $|V|$개이면 처음의 뭉치는 $|V|$개이고 끝의 뭉치는 $|\mathcal{C}_G|$개입니다. 그래서 $|E|$가닥 가운데 $|V| - |\mathcal{C}_G|$가닥이 뭉치를 줄이는 데 쓰였고, 나머지가 물을 하나씩 더 갈랐습니다. 이것이 (1)입니다.

## 증명

:::idea
변의 개수에 대한 귀납입니다. 변 $e$를 지웠다가 다시 그려 넣을 때 영역의 개수가 하나 느는지 그대로인지는 두 끝이 $G - e$에서 이어져 있는지로 정해지고, 연결 성분의 개수도 같은 조건으로 정해집니다. 두 변화의 합이 언제나 $1$입니다.
:::

:::hint
변 $e$의 두 끝이 $G - e$에서 이어져 있을 때와 아닐 때, $|\mathcal{C}_{G - e}|$와 $|\mathcal{C}_G|$는 어떻게 다릅니까?
:::

:::proof
"영역 (1)"은 [[complement-of-a-drawing|그림의 영역]]의, "나무 (1)"은 [[tree|나무와 숲]]의 번호이다.

**(4).** $e = \{x, y\}$라 하자. 나무 (1)의 (i)에 의해, $e$가 $G$의 어떤 사이클이 지나는 변인 것은 $x$와 $y$가 $G - e$에서 이어져 있는 것과 같다. $\mathfrak{t} = \mathfrak{s}|_{G - e}$의 영역의 개수를 $N'$이라 하자. 영역 (3)에 의해 $\mathfrak{s}$의 영역은 $\mathfrak{t}$의 영역에서 하나를 빼고, 두 끝이 이어져 있으면 둘을, 아니면 하나를 더한 것이다. 들어오는 것은 빠진 영역의 부분집합이므로 남아 있는 영역과 다르다. 따라서 앞의 경우 $N = N' + 1$, 뒤의 경우 $N = N'$이다.

**(1).** $|E|$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $E = \emptyset$이면 영역 (4)에 의해 $N = 1$이고, 연결 성분은 꼭짓점마다 하나씩이므로 $|\mathcal{C}_G| = |V|$이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)). 식이 성립한다.

$|E| \ge 1$이고 변이 $|E| - 1$개인 모든 그래프의 모든 그림에서 식이 성립한다고 하자. $e \in E$를 하나 잡고 (4)의 증명의 $\mathfrak{t}$, $N'$을 쓴다. $G - e$의 꼭짓점은 $|V|$개, 변은 $|E| - 1$개이므로([[subgraph|부분그래프]]의 (5)의 (ii)) 귀납 가정에 의해
$$
N' = |E| - 1 - |V| + |\mathcal{C}_{G - e}| + 1
$$
이다. $e$가 $G$의 어떤 사이클이 지나는 변이면 (4)에 의해 $N = N' + 1$이고, 나무 (1)의 (ii)에 의해 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G|$이다. 아니면 $N = N'$이고 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다. 두 경우 모두
$$
N = |E| - |V| + |\mathcal{C}_G| + 1
$$
이다.

**(2).** $G$가 연결 그래프이면 $|\mathcal{C}_G| = 1$이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)). (1)에 넣는다.

**(3).** (1)의 오른쪽은 $G$만으로 정해진다.

**(5).** (1)에 의해 $N = 1$인 것은 $|V| - |E| = |\mathcal{C}_G|$인 것과 같고, [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 이것은 $G$가 숲인 것과 같다. 나무는 연결 그래프인 숲이다.
:::

## 예시와 반례

:::example[몇 가지 그림의 영역 세기]
[[drawing-of-a-graph|그래프의 그림]]의 (6)의 그래프에서 세어 봅시다. $K_4$는 꼭짓점이 $4$개, 변이 $6$개이므로 어떻게 그려도 영역은 $6 - 4 + 1 + 1 = 4$개입니다. (ii)의 그래프는 꼭짓점도 변도 $n$개이고 연결 그래프이므로 영역은 $2$개입니다. (iii)의 그래프는 꼭짓점이 $n + 2$개, 변이 $2n$개이고 연결 그래프이므로 영역은 $n$개입니다. $n = 1$이면 나무이고 영역은 하나입니다.
:::

:::example[정육면체의 겨냥도를 눌러 편 그림]
자리가 $\pm 1 \pm i$인 정사각형과 자리가 $\pm 3 \pm 3i$인 정사각형의 둘레를 선분으로 그리고, 부호가 같은 자리끼리 선분으로 이읍시다. 이 그림의 꼭짓점은 $8$개, 변은 $12$개이고 그래프는 연결 그래프이므로 영역은 $12 - 8 + 2 = 6$개입니다. 안쪽 정사각형 하나, 사다리꼴 넷, 바깥 하나이고, 정육면체의 면의 수와 같습니다.
:::

:::counterexample[연결 그래프가 아닐 때의 $|V| - |E| + N$]
서로 떨어진 두 삼각형을 함께 그린 그림은 꼭짓점이 $6$개, 변이 $6$개, 연결 성분이 $2$개이므로 영역은 $6 - 6 + 2 + 1 = 3$개입니다. $|V| - |E| + N = 3$이고 $2$가 아닙니다. (2)에서 연결 그래프라는 가정을 빼면 성립하지 않습니다.
:::

## 확인 질문

:::check[영역의 개수가 변의 개수보다 많은 그림은 어떤 그래프의 그림인가?]
변이 없는 그래프의 그림입니다. $N > |E|$는 (1)에 의해 $|V| - |\mathcal{C}_G| < 1$, 곧 $|V| \le |\mathcal{C}_G|$와 같습니다. $|\mathcal{C}_G| \le |V|$는 언제나 성립하므로 $|\mathcal{C}_G| = |V|$이고, 그러면 연결 성분마다 꼭짓점이 하나뿐이어서 변이 없습니다. 거꾸로 변이 없으면 $N = 1 > 0$입니다.
:::

:::check[꼭짓점이 7개, 변이 9개인 그래프를 영역이 3개가 되게 그릴 수 있는가?]
없습니다. (1)에 의해 $N = 9 - 7 + |\mathcal{C}_G| + 1 \ge 4$입니다. 그래프가 무엇이든, 어떻게 그리든 영역은 $4$개 이상입니다.
:::
