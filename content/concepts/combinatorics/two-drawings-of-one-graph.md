---
title: 한 그래프의 두 그림
title_en: Two Drawings of One Graph
aliases: [본질적으로 다른 두 그림, 면의 길이가 다른 두 그림, inequivalent embeddings, different plane embeddings of a graph]
kind: proposition
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 한 그래프를 평면에 어떻게 그려도 영역의 개수와 면의 길이의 합은 같다. 그러나 면의 길이 하나하나는 그리는 방법에 따라 달라질 수 있다. 삼각형의 두 꼭짓점에 변을 하나씩 매단 그래프에는 면의 길이가 3과 7인 그림과 5와 5인 그림이 있고, 평면의 위상동형사상으로 한 그림을 다른 그림으로 옮길 수 없다.
requires: [graph, graph-isomorphism, degree-and-handshake-lemma, drawing-of-a-graph, complement-of-a-drawing, euler-formula-for-drawings, polygonal-drawing, rotation-system, faces-of-a-rotation-system, rotation-system-of-a-drawing, faces-and-regions, homeomorphism, boundary, connected-component, compact-subsets-of-complex-plane, continuous-image-of-connected]
proof: full
sources:
  - ref: planetmath-plane-topology
    loc: "example of planar graph with two different embeddings into the plane, 05C10-ExampleOfPlanarGraphWithTwoDifferentEmbeddingsIntoThePlane.tex:46–57; 05C10-PlanarGraph.tex:45–47 (Description)"
    checked: original
    note: "출처는 그림 파일로 준 두 plane graph G_1, G_2 가 같은 multigraph 를 갖지만 동형이 아니라고 하고, 까닭으로 G_1 에서는 모든 face 가 가운데 영역과 이웃하는데 G_2 에는 다른 모든 face 와 이웃하는 face 가 없다는 것을 든다. 받은 원본에는 그림 파일이 없어 어떤 그래프인지는 확인하지 못했다. 이 항목의 (3)은 같은 현상의 예이고, 구별하는 데 이웃한 영역 대신 영역의 경계에 포함되는 변의 개수를 쓴다. 다른 항목 05C10-PlanarGraph 는 face 의 수를 꼭짓점, 변, 연결 성분의 개수로 적는다((1)의 (i)). 또 구면에 그리면 바깥 영역이 특별하지 않게 된다고 적는다. 예시 '둘 다 안쪽에 매단 그림'과 반례 '면의 길이가 같은데 옮길 수 없는 두 그림'은 평면에서 유계인 영역과 유계가 아닌 영역이 구별되기 때문에 두 그림이 달라지는 경우이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Section Preview, source/sec_gt-planar.ptx:136–149"
    checked: original
    note: "출처는 변이 가로지르지 않게 그리는 한 face 의 수가 그리는 방법과 상관없이 같다고 적는다. (1)의 (i)이 그 사실이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, Euler's Formula 의 진술, source/s_graphs_planar.ptx:52–61"
    checked: original
    note: "출처는 연결 그래프의 모든 planar drawing 에서 face 의 수가 n − m + f = 2 로 정해진다고 진술한다. 연결 그래프일 때의 (1)의 (i)의 영역의 개수이다."
  - ref: przytycki-graphs-and-links
    loc: "V장 1절, Fig. 1.6 과 각주 11, p. 16"
    checked: original
    note: "출처는 연결 그래프를 평면에 다르게 매장하면 쌍대그래프가 달라질 수 있다고 하고 Fig. 1.6 에 두 예를 그린다. 하나는 한 꼭짓점에 고리 셋이 붙은 그래프이고, 다른 하나는 겹친 변이 있는 그래프이다. (3)은 같은 현상을 고리도 겹친 변도 없는 그래프에서 보인다. 출처는 3-연결인 planar 그래프에서는 쌍대그래프가 하나로 정해진다고도 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고, $G$에서 $G$로의 동형사상은 [[graph-isomorphism|그래프의 동형]]의 것이다. 그림, 자리, 변의 호, 상은 [[drawing-of-a-graph|그래프의 그림]], 영역은 [[complement-of-a-drawing|그림의 영역]], 꺾은선 그림은 [[polygonal-drawing|꺾은선 그림]], 회전계 $\rho_{\mathfrak{s}}$는 [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의 것이고, 면과 그 길이, 면의 개수 $F(G, \rho)$는 [[faces-of-a-rotation-system|회전계의 면]]의 것이다. 위상동형사상은 [[homeomorphism|위상동형사상]], 경계 $\partial P$는 [[boundary|경계]]의 것이다. 다음이 성립한다.

1. (그리는 방법과 무관한 것) $\mathfrak{s}$와 $\mathfrak{t}$가 $G$의 꺾은선 그림이라 하자.
   - (i) 두 그림의 영역의 개수는 같고, $F(G, \rho_{\mathfrak{s}}) = F(G, \rho_{\mathfrak{t}})$이며, 면의 길이를 모두 더한 값은 둘 다 $2|E|$이다.
   - (ii) $G$의 모든 꼭짓점의 차수가 $2$ 이하이면 $\rho_{\mathfrak{s}} = \rho_{\mathfrak{t}}$이다.
2. (평면의 위상동형사상으로 옮길 때) $\mathfrak{s}$와 $\mathfrak{t}$가 $G$의 그림이고, $h : \mathbb{C} \to \mathbb{C}$가 위상동형사상이며, $f$가 $G$에서 $G$로의 동형사상이라 하자. 모든 $v \in V$에서 $h(\mathfrak{s}(v)) = \mathfrak{t}(f(v))$이고 모든 $e \in E$에서 $h(\mathfrak{s}(e)) = \mathfrak{t}(f(e))$이면, $P$에 $h(P)$를 대응시키는 함수는 $\mathfrak{s}$의 영역 전체에서 $\mathfrak{t}$의 영역 전체로의 전단사이다. 이 전단사는 유계인 영역을 유계인 영역으로 보내고, $\mathfrak{s}(e) \subseteq \partial P$인 것은 정확히 $\mathfrak{t}(f(e)) \subseteq \partial h(P)$일 때이다.
3. (다른 두 그림) $V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 5\}$인 그래프 $G$의 자리를
   $$
   \begin{array}{c|ccccc}
   & 1 & 2 & 3 & 4 & 5 \\ \hline
   \mathfrak{s} & 0 & 6 & 6i & -1 & 7 \\
   \mathfrak{t} & 0 & 6 & 6i & 1 + i & 7
   \end{array}
   $$
   로 정하고 변의 호를 모두 선분으로 정한 $\mathfrak{s}$와 $\mathfrak{t}$는 $G$의 꺾은선 그림이다.
   - (i) $(G, \rho_{\mathfrak{s}})$의 면은 둘이고 길이는 $3$과 $7$이다. $(G, \rho_{\mathfrak{t}})$의 면은 둘이고 길이는 둘 다 $5$이다.
   - (ii) $\mathfrak{s}$의 두 영역의 경계에 포함되는 변의 호는 $3$개와 $5$개이고, $\mathfrak{t}$에서는 두 영역 모두 $4$개이다.
   - (iii) (2)의 조건을 만족하는 $h$와 $f$는 없다.
:::

:::english
Let $G = (V, E)$ be a graph; isomorphisms from $G$ to $G$ are as in the entry on isomorphism of graphs. Drawings, positions, arcs of edges and images are as in the entry on drawings of a graph, regions as in the entry on regions of a drawing, polygonal drawings as in the entry of that name, the rotation system $\rho_{\mathfrak{s}}$ as in the entry on the rotation system of a polygonal drawing, and faces, their lengths and the number of faces $F(G, \rho)$ as in the entry on faces of a rotation system. Homeomorphisms and the boundary $\partial P$ are as in the entries of those names. The following hold.

1. (What does not depend on the drawing) Let $\mathfrak{s}$ and $\mathfrak{t}$ be polygonal drawings of $G$.
   - (i) The two drawings have the same number of regions, $F(G, \rho_{\mathfrak{s}}) = F(G, \rho_{\mathfrak{t}})$, and the sum of the lengths of all faces is $2|E|$ for both.
   - (ii) If all vertices of $G$ have degree at most $2$, then $\rho_{\mathfrak{s}} = \rho_{\mathfrak{t}}$.
2. (Moving by a homeomorphism of the plane) Let $\mathfrak{s}$ and $\mathfrak{t}$ be drawings of $G$, let $h : \mathbb{C} \to \mathbb{C}$ be a homeomorphism, and let $f$ be an isomorphism from $G$ to $G$. If $h(\mathfrak{s}(v)) = \mathfrak{t}(f(v))$ for all $v \in V$ and $h(\mathfrak{s}(e)) = \mathfrak{t}(f(e))$ for all $e \in E$, then the function with value $h(P)$ at $P$ is a bijection from the set of regions of $\mathfrak{s}$ to the set of regions of $\mathfrak{t}$. This bijection sends bounded regions to bounded regions, and $\mathfrak{s}(e) \subseteq \partial P$ if and only if $\mathfrak{t}(f(e)) \subseteq \partial h(P)$.
3. (Two different drawings) Let $G$ be the graph with $V = \{1, 2, 3, 4, 5\}$ and edges $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 5\}$. Choosing the positions
   $$
   \begin{array}{c|ccccc}
   & 1 & 2 & 3 & 4 & 5 \\ \hline
   \mathfrak{s} & 0 & 6 & 6i & -1 & 7 \\
   \mathfrak{t} & 0 & 6 & 6i & 1 + i & 7
   \end{array}
   $$
   and line segments as arcs of all edges gives polygonal drawings $\mathfrak{s}$ and $\mathfrak{t}$ of $G$.
   - (i) $(G, \rho_{\mathfrak{s}})$ has two faces, of lengths $3$ and $7$. $(G, \rho_{\mathfrak{t}})$ has two faces, both of length $5$.
   - (ii) The numbers of arcs of edges contained in the boundaries of the two regions are $3$ and $5$ for $\mathfrak{s}$, and are both $4$ for $\mathfrak{t}$.
   - (iii) There are no $h$ and $f$ satisfying the conditions in (2).
:::

## 직관

영역의 개수는 그래프만으로 정해집니다. 그렇다면 그림도 사실상 하나뿐일까요? 그렇지 않습니다. 삼각형의 꼭짓점에 변을 하나 매달 때, 삼각형 안쪽으로 내밀 수도 있고 바깥쪽으로 내밀 수도 있습니다. 변 두 개를 매달면 둘을 같은 쪽에 둘 수도, 다른 쪽에 둘 수도 있습니다.

매단 변은 그것이 놓인 영역의 둘레를 $2$만큼 늘립니다. 오른손을 내밀고 울타리를 따라 걷는 사람은 매단 변을 끝까지 갔다가 돌아 나와야 하기 때문입니다. 둘을 같은 쪽에 두면 한 면의 길이만 $3 + 4$가 되고, 다른 쪽에 두면 두 면이 $3 + 2$씩이 됩니다. 합은 언제나 다트의 개수 $10$입니다. 평면을 고무판처럼 늘이고 구부려도 어느 변이 어느 영역에 닿는지는 바뀌지 않으므로, 두 그림은 서로 옮길 수 없습니다.

## 증명

:::idea
(1)은 오일러 공식에서 나옵니다. (2)는 위상동형사상이 성분과 경계를 그대로 옮긴다는 것입니다. (3)은 두 그림의 회전계를 적고 면을 직접 따라간 뒤, 면의 다트에서 영역의 경계에 있는 변을 읽습니다.
:::

:::hint
연결 그래프의 꺾은선 그림에서, 변 $e$의 호가 영역 $P$의 경계에 포함되는지를 $P$에 대응하는 면의 다트로 어떻게 알 수 있습니까?
:::

:::proof
**(1).** (i) 영역의 개수가 같다는 것은 [[euler-formula-for-drawings|그림의 오일러 공식]]의 (3)이다. [[faces-and-regions|회전계의 면과 그림의 영역]]의 (3)에 의해 $F(G, \rho_{\mathfrak{s}})$는 영역의 개수와 $|\mathcal{C}_G|$로 정해지므로 $F(G, \rho_{\mathfrak{t}})$와 같다. 길이의 합은 [[faces-of-a-rotation-system|회전계의 면]]의 (4)의 (i)이다. (ii)는 [[rotation-system|다트와 회전계]]의 (4)의 (iii)이다.

**(2).** $f$는 꼭짓점과 변 위의 전단사이므로 $h(|\mathfrak{s}|) = |\mathfrak{t}|$이고, $h$를 제한한 것은 $\mathbb{C} - |\mathfrak{s}|$에서 $\mathbb{C} - |\mathfrak{t}|$로의 위상동형사상이다. 위상동형사상과 그 역함수는 연결집합을 연결집합으로 보내므로([[continuous-image-of-connected|연결공간의 연속 상]]의 2) [[connected-component|연결 성분]]을 연결 성분으로 보낸다. 따라서 $P$에 $h(P)$를 대응시키는 것은 영역 사이의 전단사이다. $P$가 유계이면 그 폐포는 콤팩트이므로([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 1) $h$에 의한 상도 콤팩트이고, 따라서 $h(P)$는 유계이다. $h$는 $\mathbb{C}$에서 $\mathbb{C}$로의 위상동형사상이므로 폐포와 내부를, 따라서 경계를 옮긴다. 곧 $\partial h(P) = h(\partial P)$이다. $h$는 단사이므로 $\mathfrak{s}(e) \subseteq \partial P$인 것은 $h(\mathfrak{s}(e)) = \mathfrak{t}(f(e)) \subseteq \partial h(P)$인 것과 같다.

**(3).** *그림이다.* 두 경우 모두 삼각형의 세 변은 꼭짓점의 자리에서만 만난다. $[6, 7]$과 $[0, -1]$의 점은 실수이고, 실수 $x$가 삼각형의 변 위에 있는 것은 $0 \le x \le 6$일 때이므로, 두 선분은 삼각형과 각각 $6$과 $0$에서만 만나고 서로 만나지 않는다. $[0, 1 + i]$의 $0$이 아닌 점 $t(1 + i)$($0 < t \le 1$)는 실수부와 허수부가 양수이고 그 합이 $2t < 6$이다. 삼각형의 변 위의 점은 실수부나 허수부가 $0$이거나 그 합이 $6$이므로 이 선분은 삼각형과 $0$에서만 만나고, 허수부를 보면 $[6, 7]$과 만나지 않는다.

(i) $\mathfrak{s}$에서 꼭짓점 $1$의 이웃 $2$, $3$, $4$로 나가는 방향은 $1$, $i$, $-1$이고, 꼭짓점 $2$의 이웃 $5$, $3$, $1$로 나가는 방향은 $1$, $\exp(3\pi i/4)$, $-1$이다. 따라서 $\rho_{\mathfrak{s}}$에서 반시계 방향의 차례는 $1$ 둘레에서 $2, 3, 4$이고 $2$ 둘레에서 $5, 3, 1$이다. $3$ 둘레에서는 두 다트를 맞바꾸고, $4$와 $5$에서는 다트가 하나씩이다. $\varphi(u, w) = \rho_{\mathfrak{s}}(w, u)$를 따라가면 면은 다음 둘이다.
$$
\begin{gathered}
(2, 1), (1, 3), (3, 2) \\[2pt]
(1, 2), (2, 5), (5, 2), (2, 3), \\
(3, 1), (1, 4), (4, 1)
\end{gathered}
$$
$\mathfrak{t}$에서는 꼭짓점 $1$의 이웃 $2$, $4$, $3$으로 나가는 방향이 $1$, $\exp(\pi i/4)$, $i$이므로 $1$ 둘레의 차례가 $2, 4, 3$이고 나머지는 $\mathfrak{s}$에서와 같다. 면은 다음 둘이다.
$$
\begin{gathered}
(2, 1), (1, 4), (4, 1), (1, 3), (3, 2) \\[2pt]
(1, 2), (2, 5), (5, 2), (2, 3), (3, 1)
\end{gathered}
$$

(ii) $G$는 연결 그래프이므로 회전계의 면과 그림의 영역의 (2)의 (ii)에 의해 면과 영역이 하나씩 짝지어진다. [[rotation-system-of-a-drawing|꺾은선 그림의 회전계]]의 (3)의 (iii)에 의해, $e$의 호가 영역 $P$의 경계에 포함되는 것은 $e$의 두 다트 가운데 적어도 하나가 $P$에 대응하는 면에 있는 것과 같다. 위의 목록에서 면마다 다트의 변을 세면 $\mathfrak{s}$에서는 $3$개와 $5$개, $\mathfrak{t}$에서는 $4$개와 $4$개이다.

(iii) 그런 $h$와 $f$가 있으면 (2)에 의해 $\mathfrak{s}$의 영역 $P$와 $\mathfrak{t}$의 영역 $h(P)$의 경계에 포함되는 변의 호의 개수가 같다. 그러나 $\mathfrak{s}$에는 $3$개인 영역이 있고 $\mathfrak{t}$에는 없다.
:::

## 예시와 반례

:::example[둘 다 안쪽에 매단 그림]
(3)의 그래프에서 $4$의 자리를 $1 + i$, $5$의 자리를 $4 + i$로 하여 둘 다 삼각형 안쪽에 두면, 매단 변이 다시 같은 쪽에 있습니다. 면의 길이는 $3$과 $7$이고, 이번에는 길이가 $3$인 면의 영역이 유계가 아닌 쪽입니다. (2)에 의해 유계인 영역은 유계인 영역으로 가야 하므로, 이 그림도 $\mathfrak{s}$에서 평면의 위상동형사상으로 옮겨 얻을 수 없습니다. 유계인 영역의 경계에 있는 변이 $\mathfrak{s}$에서는 $3$개, 여기서는 $5$개입니다.
:::

:::counterexample[면의 길이가 같은데 옮길 수 없는 두 그림]
삼각형의 꼭짓점 $1$에만 변을 매단 그래프를, 매단 변이 안쪽에 있게도 바깥쪽에 있게도 그려 봅시다. 면의 길이는 두 그림 모두 $3$과 $5$입니다. 차수가 $3$인 꼭짓점이 하나뿐이라 두 회전계는 서로 역이기까지 합니다. 그래도 (2)와 같은 $h$와 $f$는 없습니다. 유계인 영역의 경계에 포함되는 변의 호가 안쪽에 매단 그림에서는 $4$개, 바깥쪽에 매단 그림에서는 $3$개이기 때문입니다. 면의 길이가 같다는 것만으로 두 그림이 (2)처럼 옮겨진다고 할 수는 없습니다.
:::

## 확인 질문

:::check[(3)의 그래프에 꺾은선 그림을 하나 더 그렸을 때 면의 길이가 $4$와 $6$일 수 있는가?]
없습니다. 삼각형의 세 다트 $(1, 2)$, $(2, 3)$, $(3, 1)$은 한 면에, 이것들을 뒤집은 다트는 다른 면에 있고, $\{1, 4\}$의 두 다트와 $\{2, 5\}$의 두 다트는 저마다 짝끼리 한 면에 있습니다. 그래서 두 면의 길이는 $3$에 $0$, $2$, $4$ 가운데 하나를 더한 수이고 홀수입니다. 짝끼리 한 면에 있는 까닭은 $\varphi(1, 4) = \rho(4, 1) = (4, 1)$이고 $\varphi(2, 5) = (5, 2)$이기 때문입니다. 삼각형의 다트가 그렇게 나뉘는 까닭은, 어떤 차례이든 $(1, 2)$에서 $\varphi$를 되풀이하면 곧바로나 매단 변을 다녀온 뒤에 $(2, 3)$으로, 이어 $(3, 1)$로 가고, 뒤집은 다트에서도 마찬가지인데 면은 (1)의 (i)에 의해 둘이기 때문입니다.
:::

:::check[모든 꼭짓점의 차수가 2 이하인 그래프의 두 꺾은선 그림은 언제나 (2)처럼 평면의 위상동형사상으로 옮길 수 있는가?]
(1)의 (ii)에 의해 회전계는 같지만, 옮길 수 없는 경우가 있습니다. 서로 떨어진 두 삼각형을 나란히 그린 그림과 하나를 다른 하나의 안쪽에 그린 그림을 봅시다. 앞의 그림에서 유계인 영역의 경계에 포함되는 변의 호는 두 영역에서 $3$개씩입니다. 뒤의 그림에서는 두 삼각형 사이의 영역이 유계이고 $6$개를 경계에 갖습니다. 연결 그래프가 아니면 회전계는 연결 성분끼리 어떻게 놓였는지를 말해 주지 않습니다.
:::
