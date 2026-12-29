---
title: 그래프의 그림
title_en: Drawings of a Graph in the Plane
aliases: [평면에 그리기, 평면에 그릴 수 있는 그래프, 꼭짓점의 자리, 변의 호, planar graph, plane graph, embedding of a graph in the plane, drawing without crossings]
kind: definition
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 그래프의 꼭짓점을 복소평면의 서로 다른 점에, 변을 두 끝을 잇는 단순 호에 대응시키고, 호들이 공통의 끝점 말고는 만나지 않게 한 것을 그래프의 그림이라 한다. 그림은 부분그래프와 동형인 그래프로 옮겨지고, 꼭짓점과 변을 하나씩 더할 수 있다. 그래프의 경로는 그림에서 단순 호가 되고 사이클은 단순 닫힌 곡선이 된다.
requires: [graph, complex-plane-as-metric-space, arcs-do-not-separate-the-plane, simple-closed-curve, subgraph, graph-isomorphism, walk-and-path-in-a-graph, cycle-in-a-graph, compact-space, continuous-path, mathematical-induction, complex-exponential-function]
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Definition 5.10.1 과 Figure 5.10.2 (p.126)"
    checked: original
    note: "출처는 변이 서로 가로지르지 않게 평면에 그릴 수 있는 그래프를 planar 라 하고, 변을 무엇으로 그리는지는 정하지 않는다. 이 항목은 변을 단순 호로 정하고 두 호가 만날 수 있는 점을 조건 (다)로 적는다. Figure 5.10.2 는 K_4 를 두 가지로 그려, 변이 가로지르는 그림이 있어도 가로지르지 않는 그림이 있으면 planar 라는 것을 보인다. (6)의 (i)과 반례 '정사각형의 두 대각선'이 이 두 그림과 같은 내용이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Section Preview, source/sec_gt-planar.ptx:38–41, 62–77; K_4 의 두 그림, :151–189"
    checked: original
    note: "출처는 변이 가로지르지 않게 그릴 수 있는 그래프를 planar 라 한다. 정의에 'it is possible to' 라는 말이 들어 있어서 그렇게 보이지 않는 그래프도 planar 일 수 있다는 말을 덧붙인다. 이 항목이 '그림이 있다'로 정의하는 것과 같은 뜻이다. 반례 '정사각형의 두 대각선'은 출처가 face 를 세는 법을 설명하며 견주는 K_4 의 두 그림 가운데 두 대각선이 가운데에서 엇갈리는 그림과 같다."
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:43–58 (Description, K_4 의 그림), :62–76 (Definition)"
    checked: original
    note: "출처는 다양체 위의 그래프를 그래프의 위상공간에서 다양체로 가는, 상 위로의 위상동형사상으로 정의하고, 평면에 그런 사상이 있는 그래프를 planar graph 라 한다. 이 항목은 그래프의 위상공간을 만들지 않고 자리와 단순 호로 정의한다. K_4 의 그림은 (6)의 (i)과 같은 모양이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:22, 32–38"
    checked: original
    note: "출처는 graph 의 drawing 을 꼭짓점에 평면의 점을, 변에 그 두 점을 끝으로 하는 단순한 꺾은선 호(simple polygonal arc)를 대응시키는 것으로 정하고, 두 변의 호가 두 변에 함께 붙은 꼭짓점의 점에서만 만나는 것을 planar drawing, 그런 그림이 있는 그래프를 planar 라 한다. 조건 (다)가 이것과 같은 말이다. 이 항목은 호를 꺾은선으로 한정하지 않고, 변의 호가 다른 꼭짓점의 자리를 지나지 않는다는 조건 (나)를 따로 적는다. 출처도 (6)의 (i)의 K_4 를 엇갈리지 않게 그려 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이다. $V$는 공집합이 아닌 유한집합이고 변은 원소를 $2$개 갖는 $V$의 부분집합이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을 준다. 단순 호와 그 끝점, 양 끝을 뺀 호는 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 것이고, 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]]의 것이다. 부분그래프, $G - e$, $G + e$는 [[subgraph|부분그래프]], 동형사상은 [[graph-isomorphism|그래프의 동형]], 경로와 그것이 지나는 변은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다.

**그림.** $G$의 **그림**(drawing) $\mathfrak{s}$는 $V$에서 $\mathbb{C}$로 가는 함수 하나와, 변마다 $\mathbb{C}$의 부분집합을 하나씩 정하는 함수 하나로 이루어지고 아래 (가), (나), (다)를 만족하는 것이다. 꼭짓점 $v$에서 앞 함수의 값을 $\mathfrak{s}(v)$로 쓰고 $v$의 **자리**라 하며, 변 $e$에서 뒤 함수의 값을 $\mathfrak{s}(e)$로 쓰고 $e$의 **호**라 한다.

- (가) 서로 다른 꼭짓점의 자리는 서로 다르고, $e = \{u, v\} \in E$이면 $\mathfrak{s}(e)$는 끝점이 $\mathfrak{s}(u)$, $\mathfrak{s}(v)$인 단순 호이다.
- (나) $e \in E$, $v \in V$이고 $v \notin e$이면 $\mathfrak{s}(v) \notin \mathfrak{s}(e)$이다.
- (다) $e$와 $e'$이 서로 다른 변이고 $x \in \mathfrak{s}(e) \cap \mathfrak{s}(e')$이면 $x = \mathfrak{s}(w)$인 $w \in e \cap e'$이 있다.

모든 자리와 모든 변의 호의 합집합을 $|\mathfrak{s}|$로 쓰고 그림 $\mathfrak{s}$의 **상**이라 한다. 절댓값이나 원소의 개수가 아니라 $\mathbb{C}$의 부분집합이다.

**평면에 그릴 수 있는 그래프.** $G$의 그림이 있으면 $G$를 **평면에 그릴 수 있다**고 한다. 문헌은 이런 그래프를 planar graph 라 부른다.

아래에서 $\mathfrak{s}$는 $G$의 그림이다. 다음이 성립한다.

1. (만나는 점)
   - (i) $|\mathfrak{s}|$는 공집합이 아닌 콤팩트 집합이다.
   - (ii) 변 $e$의 호에서 양 끝을 뺀 것은 다른 변의 호와 만나지 않고 어떤 꼭짓점의 자리도 품지 않는다.
   - (iii) $e$와 $e'$이 서로 다른 변이면 $\mathfrak{s}(e) \cap \mathfrak{s}(e')$은 $e \cap e'$의 원소의 자리 전체의 집합이고, 점을 많아야 하나 갖는다.
2. (부분그래프와 동형)
   - (i) $H$가 $G$의 부분그래프이면, $\mathfrak{s}$의 두 함수를 $H$의 꼭짓점과 변으로 제한한 것은 $H$의 그림이다. 이것을 $\mathfrak{s}|_H$로 쓴다. $|\mathfrak{s}|_H| \subseteq |\mathfrak{s}|$이다.
   - (ii) $f$가 $G$에서 그래프 $G'$으로의 동형사상이면, $f(v)$의 자리를 $\mathfrak{s}(v)$로, $f(e)$의 호를 $\mathfrak{s}(e)$로 정한 것은 $G'$의 그림이고 상은 $|\mathfrak{s}|$이다.

   따라서 평면에 그릴 수 있는 그래프의 부분그래프와, 평면에 그릴 수 있는 그래프와 동형인 그래프는 평면에 그릴 수 있다.
3. (평면에서 옮기기) $X$가 $|\mathfrak{s}|$를 포함하는 $\mathbb{C}$의 부분집합이고 $h : X \to \mathbb{C}$가 단사인 연속함수이면, $v$의 자리를 $h(\mathfrak{s}(v))$로, $e$의 호를 $h(\mathfrak{s}(e))$로 정한 것은 $G$의 그림이고 상은 $h(|\mathfrak{s}|)$이다.
4. (더 그려 넣기)
   - (i) $z \in \mathbb{C} - |\mathfrak{s}|$이고 $w \notin V$이면, $\mathfrak{s}$에 $w$의 자리 $z$를 더한 것은 $(V \cup \{w\}, E)$의 그림이다.
   - (ii) $x$, $y$가 $V$의 서로 다른 원소이고 $e = \{x, y\} \notin E$이며, $A$가 끝점이 $\mathfrak{s}(x)$, $\mathfrak{s}(y)$인 단순 호이고 $A \cap |\mathfrak{s}| = \{\mathfrak{s}(x), \mathfrak{s}(y)\}$라 하자. 그러면 $\mathfrak{s}$에 $e$의 호 $A$를 더한 것은 $G + e$의 그림이다. 거꾸로 $\mathfrak{t}$가 $G + e$의 그림이면 $\mathfrak{t}(e) \cap |\mathfrak{t}|_G| = \{\mathfrak{t}(x), \mathfrak{t}(y)\}$이다.
   - (iii) $G' = (V', E')$이 $V \cap V' = \emptyset$인 그래프이고 $\mathfrak{s}'$이 $|\mathfrak{s}| \cap |\mathfrak{s}'| = \emptyset$인 $G'$의 그림이면, 두 그림을 합한 것은 그래프 $(V \cup V', E \cup E')$의 그림이다.
5. (경로와 사이클)
   - (i) $p$가 $u$에서 $v$로 가는 길이가 $1$ 이상인 $G$의 경로이면, $p$가 지나는 변의 호 전부의 합집합은 끝점이 $\mathfrak{s}(u)$, $\mathfrak{s}(v)$인 단순 호이다.
   - (ii) $w$가 $G$의 사이클이면, $w$가 지나는 변의 호 전부의 합집합은 단순 닫힌 곡선이다.
6. (예) 다음 그래프는 평면에 그릴 수 있고, 모든 변의 호가 선분인 그림이 있다.
   - (i) 완전그래프 $K_4$.
   - (ii) $n \ge 3$일 때 $\{1, \dots, n\}$을 꼭짓점 집합으로 하고 $1 \le k < n$인 정수 $k$마다 변 $\{k, k + 1\}$, 그리고 변 $\{1, n\}$을 갖는 그래프.
   - (iii) 자연수 $n$에 대하여 꼭짓점 집합이 $\{-1, 0, 1, \dots, n\}$이고 $1 \le j \le n$인 정수 $j$마다 변 $\{0, j\}$와 $\{-1, j\}$를 갖는 그래프.
:::

:::english
Let $G = (V, E)$ be a graph. The set $V$ is finite and nonempty, and edges are two-element subsets of $V$. The plane $\mathbb{C}$ carries the metric topology of its usual distance. Simple arcs, their endpoints and arcs without their endpoints are as in the entry on arcs, and simple closed curves are as in their entry. Subgraphs, $G - e$ and $G + e$, isomorphisms, paths and the edges they traverse, and cycles are as in the corresponding entries on graphs.

**Drawing.** A **drawing** $\mathfrak{s}$ of $G$ consists of one function from $V$ to $\mathbb{C}$ and one function assigning to each edge a subset of $\mathbb{C}$, subject to (a), (b), (c) below. The value of the first function at a vertex $v$ is written $\mathfrak{s}(v)$ and called the **position** of $v$. The value of the second function at an edge $e$ is written $\mathfrak{s}(e)$ and called the **arc** of $e$.

- (a) Distinct vertices have distinct positions, and if $e = \{u, v\} \in E$, then $\mathfrak{s}(e)$ is a simple arc with endpoints $\mathfrak{s}(u)$, $\mathfrak{s}(v)$.
- (b) If $e \in E$, $v \in V$ and $v \notin e$, then $\mathfrak{s}(v) \notin \mathfrak{s}(e)$.
- (c) If $e$ and $e'$ are distinct edges and $x \in \mathfrak{s}(e) \cap \mathfrak{s}(e')$, then $x = \mathfrak{s}(w)$ for some $w \in e \cap e'$.

The union of all the positions and all the arcs of edges is written $|\mathfrak{s}|$ and called the **image** of the drawing $\mathfrak{s}$. It is a subset of $\mathbb{C}$, not an absolute value or a number of elements.

**Graphs that can be drawn in the plane.** If $G$ has a drawing, we say that $G$ **can be drawn in the plane**. In the literature such a graph is called a planar graph.

Below, $\mathfrak{s}$ is a drawing of $G$. The following hold.

1. (Common points)
   - (i) $|\mathfrak{s}|$ is a nonempty compact set.
   - (ii) The arc of an edge $e$ without its endpoints does not meet the arc of any other edge and contains no position of a vertex.
   - (iii) If $e$ and $e'$ are distinct edges, then $\mathfrak{s}(e) \cap \mathfrak{s}(e')$ is the set of positions of the elements of $e \cap e'$, and it has at most one point.
2. (Subgraphs and isomorphisms)
   - (i) If $H$ is a subgraph of $G$, then restricting the two functions of $\mathfrak{s}$ to the vertices and edges of $H$ gives a drawing of $H$. It is written $\mathfrak{s}|_H$. We have $|\mathfrak{s}|_H| \subseteq |\mathfrak{s}|$.
   - (ii) If $f$ is an isomorphism from $G$ to a graph $G'$, then taking $\mathfrak{s}(v)$ as the position of $f(v)$ and $\mathfrak{s}(e)$ as the arc of $f(e)$ gives a drawing of $G'$ with image $|\mathfrak{s}|$.

   Hence subgraphs of a graph that can be drawn in the plane, and graphs isomorphic to such a graph, can be drawn in the plane.
3. (Moving in the plane) If $X$ is a subset of $\mathbb{C}$ containing $|\mathfrak{s}|$ and $h : X \to \mathbb{C}$ is an injective continuous function, then taking $h(\mathfrak{s}(v))$ as the position of $v$ and $h(\mathfrak{s}(e))$ as the arc of $e$ gives a drawing of $G$ with image $h(|\mathfrak{s}|)$.
4. (Adding to a drawing)
   - (i) If $z \in \mathbb{C} - |\mathfrak{s}|$ and $w \notin V$, then $\mathfrak{s}$ together with the position $z$ for $w$ is a drawing of $(V \cup \{w\}, E)$.
   - (ii) Let $x$, $y$ be distinct elements of $V$ with $e = \{x, y\} \notin E$, and let $A$ be a simple arc with endpoints $\mathfrak{s}(x)$, $\mathfrak{s}(y)$ such that $A \cap |\mathfrak{s}| = \{\mathfrak{s}(x), \mathfrak{s}(y)\}$. Then $\mathfrak{s}$ together with the arc $A$ for $e$ is a drawing of $G + e$. Conversely, if $\mathfrak{t}$ is a drawing of $G + e$, then $\mathfrak{t}(e) \cap |\mathfrak{t}|_G| = \{\mathfrak{t}(x), \mathfrak{t}(y)\}$.
   - (iii) If $G' = (V', E')$ is a graph with $V \cap V' = \emptyset$ and $\mathfrak{s}'$ is a drawing of $G'$ with $|\mathfrak{s}| \cap |\mathfrak{s}'| = \emptyset$, then the two drawings together form a drawing of the graph $(V \cup V', E \cup E')$.
5. (Paths and cycles)
   - (i) If $p$ is a path of $G$ from $u$ to $v$ of length at least $1$, then the union of the arcs of all the edges traversed by $p$ is a simple arc with endpoints $\mathfrak{s}(u)$, $\mathfrak{s}(v)$.
   - (ii) If $w$ is a cycle of $G$, then the union of the arcs of all the edges traversed by $w$ is a simple closed curve.
6. (Examples) The following graphs can be drawn in the plane, and each has a drawing in which the arc of every edge is a line segment.
   - (i) The complete graph $K_4$.
   - (ii) For $n \ge 3$, the graph with vertex set $\{1, \dots, n\}$, the edge $\{k, k + 1\}$ for each integer $k$ with $1 \le k < n$, and the edge $\{1, n\}$.
   - (iii) For a natural number $n$, the graph with vertex set $\{-1, 0, 1, \dots, n\}$ and the edges $\{0, j\}$ and $\{-1, j\}$ for each integer $j$ with $1 \le j \le n$.
:::

## 직관

회로 기판을 떠올려 봅시다. 단자는 기판 위의 서로 다른 점에 박혀 있고, 두 단자를 잇는 도선은 기판 위에 인쇄됩니다. 도선은 얼마든지 구불거려도 되지만 다른 단자를 밟거나 다른 도선과 닿으면 합선이 됩니다. 두 도선이 닿아도 되는 곳은 둘이 함께 쓰는 단자뿐입니다. 단자가 꼭짓점의 자리, 도선이 변의 호이고, 합선이 없다는 것이 (나)와 (다)입니다.

그래프와 그림은 다른 대상입니다. 그래프는 누가 누구와 이어지는지만 적은 것이고, 한 그래프를 그리는 방법은 여럿입니다. 어떤 배치에서 도선이 엇갈린다고 해서 엇갈리지 않는 배치가 없는 것은 아닙니다. "평면에 그릴 수 있다"는 그런 배치가 하나라도 있다는 뜻입니다.

변의 호에는 연속이고 자기 자신과 만나지 않는다는 것만 요구합니다. 그래서 (5)처럼 여러 변을 이어 붙인 길도 다시 단순 호가 되고, 그래프의 사이클은 조르당 곡선 정리를 쓸 수 있는 단순 닫힌 곡선이 됩니다.

## 성질의 증명

:::idea
(1)–(4)는 세 조건을 하나씩 확인하는 일입니다. (5)는 변을 하나씩 붙이는 귀납입니다. 새 변의 호가 앞의 호들과 만나는 점은 조건 (다)에 의해 공통의 꼭짓점의 자리인데, 경로는 꼭짓점을 되풀이하지 않으므로 그런 꼭짓점은 바로 앞의 것 하나입니다. 사이클은 마지막 변만 떼면 경로입니다.
:::

:::hint
(5)의 (i)에서 $p$의 $i + 1$번째 변의 두 끝 가운데 앞의 변들에 붙은 것은 어느 것입니까?
:::

:::hint
(5)의 (ii)에서 마지막 변의 호와 나머지 변의 호의 합집합은 어떤 점에서 만납니까?
:::

:::proof
"호 (1)"은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 번호이다.

**(1).** (i) $V \ne \emptyset$이므로 $|\mathfrak{s}| \ne \emptyset$이다. 한 점 집합은 콤팩트이고([[compact-space]]의 (8)의 (ii)) 단순 호도 콤팩트이며(호 (1)의 (i)), $V$와 $E$는 유한집합이다([[graph|그래프]]의 (2)의 (iv)). 유한 개의 콤팩트 집합의 합집합은 콤팩트이다([[compact-space]]의 (6)).

(ii) $e = \{u, v\}$라 하고, $x$가 $\mathfrak{s}(e)$의 점이며 두 끝점 $\mathfrak{s}(u)$, $\mathfrak{s}(v)$와 다르다고 하자. $x$가 다른 변의 호에도 들면 (다)에 의해 $x$는 $e$의 어떤 원소의 자리이고, $x$가 꼭짓점 $w$의 자리이면 (나)에 의해 $w \in e$이다. 두 경우 모두 $x$가 끝점이 되어 어긋난다.

(iii) $w \in e \cap e'$이면 (가)에 의해 $\mathfrak{s}(w)$는 두 호의 끝점이므로 교집합에 든다. 거꾸로는 (다)이다. $e \ne e'$이고 둘 다 원소를 $2$개 가지므로 $e \cap e'$의 원소는 많아야 하나이다.

**(2).** (i) $H$의 꼭짓점과 변은 $G$의 꼭짓점과 변이고, 세 조건은 꼭짓점과 변의 집합을 줄여도 그대로 성립한다. (ii) $f$는 꼭짓점의 전단사이고 $e$에 $f(e)$를 대응시키는 함수는 변 집합 사이의 전단사이므로([[graph-isomorphism|그래프의 동형]]의 (1)) 자리와 호가 하나씩 정해진다. $v \in e$인 것과 $f(v) \in f(e)$인 것이 같고 $w \in e \cap e'$인 것과 $f(w) \in f(e) \cap f(e')$인 것이 같으므로 세 조건이 옮겨진다.

**(3).** $e = \{u, v\}$이고 $\alpha$가 $\mathfrak{s}(e)$의 매개화이면 $h \circ \alpha$는 단사인 연속 경로이므로([[continuous-path]]의 (4)와 (5)) $h(\mathfrak{s}(e))$는 끝점이 $h(\mathfrak{s}(u))$, $h(\mathfrak{s}(v))$인 단순 호이다. $h$가 단사이므로 서로 다른 자리는 서로 다른 점으로 가고, $h(\mathfrak{s}(v)) \in h(\mathfrak{s}(e))$이면 $\mathfrak{s}(v) \in \mathfrak{s}(e)$이며, $h(\mathfrak{s}(e)) \cap h(\mathfrak{s}(e')) = h(\mathfrak{s}(e) \cap \mathfrak{s}(e'))$이다. 따라서 세 조건이 옮겨진다.

**(4).** (i) $z$는 다른 자리와 다르고 어떤 변의 호에도 들지 않는다. $w$에 붙은 변은 없다.

(ii) (가)는 $A$의 가정이다. $v \notin e$이면 $\mathfrak{s}(v)$는 $|\mathfrak{s}|$의 점이고 $\mathfrak{s}(x)$, $\mathfrak{s}(y)$와 다르므로 $A$에 들지 않는다. $e' \in E$이고 $z \in A \cap \mathfrak{s}(e')$이면 $z$는 $\mathfrak{s}(x)$이거나 $\mathfrak{s}(y)$이다. $z = \mathfrak{s}(w)$인 $w \in e$를 잡으면 $\mathfrak{s}(w) \in \mathfrak{s}(e')$이므로 $\mathfrak{s}$에 대한 (나)에 의해 $w \in e'$이다. 나머지 조건은 $\mathfrak{s}$의 것이다. 거꾸로 $\mathfrak{t}$가 $G + e$의 그림이면, (1)의 (ii)에 의해 $\mathfrak{t}(e)$에서 양 끝을 뺀 것은 $G$의 자리와 변의 호를 만나지 않고, 두 끝점은 자리이므로 $|\mathfrak{t}|_G|$에 든다.

(iii) 두 상이 만나지 않으므로 $V$의 꼭짓점의 자리와 $V'$의 꼭짓점의 자리는 다르고, 한 그림의 자리나 호는 다른 그림의 호와 만나지 않는다. 한 그림 안의 조건은 이미 성립한다.

**(5).** (i) $p$의 길이를 $k$라 하고 $1 \le i \le k$에서 $d_i = \{p(i - 1), p(i)\}$로 둔다. 이 변들은 서로 다르다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)). $A_i$를 $d_1, \dots, d_i$의 호의 합집합이라 하고, $A_i$가 끝점이 $\mathfrak{s}(p(0))$, $\mathfrak{s}(p(i))$인 단순 호라는 것을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 1$이면 (가)이다. $1 \le i < k$이고 $i$에서 성립한다고 하자. $x \in A_i \cap \mathfrak{s}(d_{i+1})$이면 $x \in \mathfrak{s}(d_j)$인 $j \le i$가 있고, (다)에 의해 $x = \mathfrak{s}(w)$인 $w \in d_j \cap d_{i+1}$이 있다. $d_{i+1} = \{p(i), p(i + 1)\}$이고, $p$는 단사이므로 $p(i + 1)$은 $d_j = \{p(j - 1), p(j)\}$의 원소가 아니다. 따라서 $w = p(i)$이고 $x = \mathfrak{s}(p(i))$이다. 이 점은 $A_i$와 $\mathfrak{s}(d_{i+1})$의 공통의 끝점이므로 두 호의 교집합은 이 한 점이다. 호 (4)의 (iii)에 의해 $A_{i+1} = A_i \cup \mathfrak{s}(d_{i+1})$은 끝점이 $\mathfrak{s}(p(0))$, $\mathfrak{s}(p(i + 1))$인 단순 호이다.

(ii) $w$의 길이를 $k \ge 3$이라 하고 $d_i = \{w(i - 1), w(i)\}$로 둔다. $d_1, \dots, d_k$는 서로 다르고([[cycle-in-a-graph|그래프의 사이클]]의 (1)), $w$의 $0$부터 $k - 1$까지의 부분은 $w(0)$에서 $w(k - 1)$로 가는 경로이다(같은 항목의 (4)의 (i)). (i)에 의해 $d_1, \dots, d_{k-1}$의 호의 합집합 $A$는 끝점이 $a = \mathfrak{s}(w(0))$, $b = \mathfrak{s}(w(k - 1))$인 단순 호이다. $w(k) = w(0)$이므로 $B = \mathfrak{s}(d_k)$도 끝점이 $a$, $b$인 단순 호이다. $x \in A \cap B$이면 (다)에 의해 $x$는 $d_k = \{w(k - 1), w(0)\}$의 원소의 자리이므로 $a$나 $b$이다. 따라서 $A \cap B = \{a, b\}$이고, [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (ii)에 의해 $A \cup B$는 단순 닫힌 곡선이다.

**(6).** 선분은 단순 호이다(호 (5)).

(i) $1$, $2$, $3$, $4$의 자리를 $0$, $3$, $3i$, $1 + i$로 두고 모든 변의 호를 선분으로 한다. 점 $x + yi$에 세 실수 $(x, y, 3 - x - y)$를 대응시키자. $0$, $3$, $3i$를 잇는 세 선분에서는 세 수가 모두 $0$ 이상이고, $0$과 $3$을 잇는 선분에서는 $y = 0$, $0$과 $3i$를 잇는 선분에서는 $x = 0$, $3$과 $3i$를 잇는 선분에서는 $3 - x - y = 0$이다. 세 선분 가운데 둘에 드는 점은 세 수 가운데 둘이 $0$이므로 $0$, $3$, $3i$ 가운데 하나이고, 그것은 두 선분의 공통의 끝점이다. 또 자리 하나는 마주 보는 선분에 들지 않는다.

$1 + i$에서 $0$, $3$, $3i$로 가는 선분의 점에 대응하는 세 수는 $0 \le t \le 1$에 대하여 차례로 $(1 - t, 1 - t, 1 + 2t)$, $(1 + 2t, 1 - t, 1 - t)$, $(1 - t, 1 + 2t, 1 - t)$이다. $t < 1$이면 세 수가 모두 양수이므로 앞의 세 선분에 들지 않고, $t = 1$이면 $0$, $3$, $3i$이다. $t > 0$이면 가장 큰 수의 자리가 선분마다 다르므로 이 세 선분은 둘씩 $1 + i$에서만 만난다.

(ii) $k$의 자리를 $k + k^2 i$로 두고 변의 호를 선분으로 한다. $1 \le k < n$일 때 $\{k, k + 1\}$의 호는 실수부가 $[k, k + 1]$에 드는 점들로 이루어지고, 실수부가 $k$인 점과 $k + 1$인 점은 끝점뿐이다. 따라서 이 $n - 1$개의 호는 (나)와 (다)를 만족한다. $\{1, n\}$의 호에서 실수부가 $x$인 점의 허수부는 $(n + 1)x - n$이고, 실수부가 $k$인 점에서 이 수와 $k^2$의 차는 $(n - k)(k - 1) \ge 0$이다. 이것은 $k = 1$이거나 $k = n$일 때만 $0$이다. $\{k, k + 1\}$의 호의 점의 허수부는 양 끝 값 사이를 실수부의 일차식으로 가므로, 실수부가 $k + t$($0 \le t \le 1$)인 두 점의 허수부의 차는
$$
\begin{aligned}
&(1 - t)(n - k)(k - 1) \\
&\quad + t(n - k - 1)k
\end{aligned}
$$
이다. $n \ge 3$이므로 두 항의 계수 $(n - k)(k - 1)$과 $(n - k - 1)k$는 함께 $0$일 수 없고, 이 차는 $k = 1$, $t = 0$이거나 $k + 1 = n$, $t = 1$일 때만 $0$이다. 따라서 $\{1, n\}$의 호는 다른 자리를 품지 않고, 다른 호와는 $1$이나 $n$의 자리에서만 만나며, 그 꼭짓점은 두 변에 함께 든다.

(iii) $0$의 자리를 $i$, $-1$의 자리를 $-i$, $1 \le j \le n$일 때 $j$의 자리를 $j$로 두고 변의 호를 선분으로 한다. $\{0, j\}$의 호의 점은 $tj + (1 - t)i$, $\{-1, j\}$의 호의 점은 $tj - (1 - t)i$($0 \le t \le 1$)이다. $tj + (1 - t)i = t'j' + (1 - t')i$이면 $t = t'$이고 $t(j - j') = 0$이므로, $j \ne j'$이면 $t = 0$이고 그 점은 $i$이다. $\{-1, j\}$와 $\{-1, j'\}$도 같다. $\{0, j\}$의 호의 점은 허수부가 $0$ 이상이고 $\{-1, j'\}$의 호의 점은 $0$ 이하이므로 공통점의 허수부는 $0$이고, 그 점은 $j$이면서 $j'$이다. 이때 $j = j'$이고 이 꼭짓점은 두 변에 함께 든다. 같은 식에서 호가 품는 자리는 자기 끝점뿐이다.
:::

## 예시와 반례

:::example[나선 두 개로 그린 경로]
꼭짓점이 $1$, $2$, $3$이고 변이 $\{1, 2\}$, $\{2, 3\}$인 그래프를 생각합시다. $0 < t \le 1$에서 $\alpha(t) = t\,\exp(i/t)$, $\alpha(0) = 0$으로 두면 $|\alpha(t)| = t$이므로 $\alpha$는 연속이고 단사입니다($\exp$는 [[complex-exponential-function|복소 지수함수]]입니다). $2$의 자리를 $0$으로, $\{1, 2\}$의 호를 $\alpha$의 상으로, $\{2, 3\}$의 호를 $-\alpha$의 상으로 둡니다. 두 호가 만나는 점에서는 $\alpha(t) = -\alpha(t')$인데 절댓값이 같으므로 $t = t'$이고, 따라서 그 점은 $0$입니다. 이것은 그림입니다. 두 호는 $0$ 둘레를 한없이 감으므로 $0$에서 나가는 방향을 말할 수 없습니다. 그래도 (5)의 (i)에 의해 두 호의 합집합은 단순 호입니다.
:::

:::counterexample[정사각형의 두 대각선]
$1$, $2$, $3$, $4$의 자리를 $0$, $1$, $1 + i$, $i$로 두고 $K_4$의 변을 모두 선분으로 그으면 $\{1, 3\}$과 $\{2, 4\}$의 선분이 $\frac{1 + i}{2}$에서 만납니다. 두 변은 꼭짓점을 함께하지 않으므로 (다)가 깨지고, 이것은 $K_4$의 그림이 아닙니다. 그러나 (6)의 (i)의 자리로는 그릴 수 있으므로 $K_4$는 평면에 그릴 수 있는 그래프입니다.
:::

:::counterexample[다른 자리를 밟는 변]
꼭짓점이 $1$, $2$, $3$이고 변이 $\{1, 3\}$ 하나뿐인 그래프에서 세 자리를 $1$, $2$, $3$으로 두고 $\{1, 3\}$의 호를 $1$과 $3$을 잇는 선분으로 두면, $2$의 자리가 그 선분에 들어 (나)가 깨집니다. $2$의 자리를 $2 + i$로 옮기면 그림이 됩니다.
:::

## 확인 질문

:::check[변이 없는 그래프는 모두 평면에 그릴 수 있는가?]
그렇습니다. 꼭짓점의 개수를 $n$이라 하면 그 그래프는 $\{1, \dots, n\}$ 위의 변이 없는 그래프와 동형입니다. $j$의 자리를 실수 $j$로 두면 따질 변이 없으므로 (가), (나), (다)가 성립하고, (2)의 (ii)로 옮깁니다. 꼭짓점이 하나이면 그림의 상은 한 점입니다.
:::

:::check[그림의 상 $|\mathfrak{s}|$만 보고 그래프를 되찾을 수 있는가?]
없습니다. 자리가 $0$과 $2$이고 변의 호가 $0$과 $2$를 잇는 선분인 그림과, 자리가 $0$, $1$, $2$이고 두 변의 호가 $0$과 $1$, $1$과 $2$를 잇는 선분인 그림은 상이 같습니다. 앞의 그래프는 꼭짓점이 둘, 뒤의 그래프는 셋입니다. 그림은 점의 집합만이 아니라 자리와 호를 정하는 두 함수까지 포함합니다.
:::
