---
title: 변의 두 쪽
title_en: The Two Sides of an Edge
aliases: [변과 영역의 경계, 변에 닿는 영역, 영역의 경계에 있는 변, sides of an edge, boundary of a face]
kind: proposition
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 그래프의 그림에서 변의 호는 그래프의 사이클이 지나는 변이면 정확히 두 영역의 경계에 통째로 들고, 어떤 사이클도 지나지 않는 변이면 정확히 한 영역의 경계에 통째로 든다. 영역의 경계는 몇 개의 변의 호와 고립된 꼭짓점의 자리의 합집합이고, 변이 있는 그래프의 그림에서는 모든 영역의 경계가 어떤 변의 호를 품는다.
requires: [graph, drawing-of-a-graph, complement-of-a-drawing, cycle-in-a-graph, rotation-system, boundary, adding-an-arc-to-a-plane-set, separation-by-a-compact-plane-set, tree, distance-to-a-set, maximum-of-finite-set, polygonal-connectedness-of-open-sets, plane-and-complex-plane, connected-space, simple-closed-curve, jordan-curve-theorem]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Lemma 5.10.3 의 증명 (p.127)"
    checked: original
    note: "출처는 변마다 양쪽에 영역이 하나씩 있고, 같은 영역이 양쪽에 있는 변은 두 번 센다고 하며, 영역에 닿는 변을 그 영역의 boundary edge 라 부른다. 증명은 하지 않는다. 이 항목의 (1)은 두 영역인 경우와 한 영역인 경우를 사이클로 가른다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs, source/sec_gt-planar.ptx:571–583, 672–676"
    checked: original
    note: "출처는 K_5 의 증명에서 변마다 경계로 정확히 두 번 쓰인다고 하고, face 를 둘러싼 변이 사이클을 이룬다고 증명 없이 말한다. 이 항목은 영역의 경계가 사이클이라는 말을 하지 않는다. 반례 '영역의 경계가 사이클의 상이 아닌 그림'은 경계가 한 사이클이 지나는 변의 호로만 이루어지지 않는 경우이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:90, 108"
    checked: original
    note: "출처는 변의 개수를 3n − 6 으로 어림하면서 변 하나가 경계가 되는 face 는 하나이거나 둘이라고 증명 없이 말한다. (1)의 (i)과 (ii)가 그 두 경우를 사이클로 가른다. K_{3,3} 이 planar 가 아니라는 증명에서는 변마다 두 face 의 경계에 들고 face 가 사이클로 둘러싸인다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\mathfrak{s}$는 $G$의 [[drawing-of-a-graph|그림]]이다. $\mathfrak{s}$의 영역은 [[complement-of-a-drawing|그림의 영역]]의 것이다. 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 차수가 $0$인 꼭짓점을 고립된 꼭짓점이라 하는 것은 [[rotation-system|다트와 회전계]]의 것이다. 경계 $\partial O$는 [[boundary|경계]]의 것이다. 다음이 성립한다.

1. (변에 닿는 영역) $e \in E$라 하자.
   - (i) $e$가 $G$의 어떤 사이클이 지나는 변이면, $\mathfrak{s}(e)$를 경계에 포함하는 영역이 정확히 둘 있다.
   - (ii) $e$가 $G$의 어떤 사이클도 지나지 않는 변이면, $\mathfrak{s}(e)$를 경계에 포함하는 영역이 정확히 하나 있다.
   - (iii) $\mathfrak{s}(e)$의 두 끝점이 아닌 점이 영역 $O$의 경계에 들면 $\mathfrak{s}(e) \subseteq \partial O$이다.
2. (영역의 경계) $O$가 영역이면 $\partial O$는 $\mathfrak{s}(e) \subseteq \partial O$인 변 $e$의 호 전부와, $\partial O$에 드는 고립된 꼭짓점의 자리 전부의 합집합이다.
3. (영역마다 변이 있다) $E \ne \emptyset$이면 모든 영역 $O$에 대하여 $\mathfrak{s}(e) \subseteq \partial O$인 $e \in E$가 있다.
:::

:::english
Let $G = (V, E)$ be a graph and let $\mathfrak{s}$ be a drawing of $G$. The regions of $\mathfrak{s}$ are as in the entry on regions of a drawing. Cycles are as in their entry, and calling a vertex of degree $0$ an isolated vertex is as in the entry on darts and rotation systems. The boundary $\partial O$ is as in the entry on the boundary. The following hold.

1. (Regions touching an edge) Let $e \in E$.
   - (i) If some cycle of $G$ traverses $e$, then there are exactly two regions whose boundary contains $\mathfrak{s}(e)$.
   - (ii) If no cycle of $G$ traverses $e$, then there is exactly one region whose boundary contains $\mathfrak{s}(e)$.
   - (iii) If a point of $\mathfrak{s}(e)$ other than its two endpoints lies in the boundary of a region $O$, then $\mathfrak{s}(e) \subseteq \partial O$.
2. (The boundary of a region) If $O$ is a region, then $\partial O$ is the union of the arcs of all edges $e$ with $\mathfrak{s}(e) \subseteq \partial O$ and the positions of all isolated vertices lying in $\partial O$.
3. (Every region has an edge) If $E \ne \emptyset$, then for every region $O$ there is $e \in E$ with $\mathfrak{s}(e) \subseteq \partial O$.
:::

## 직관

논에 둑이 놓여 있고, 둑으로 나뉜 물 한 덩어리가 영역이라고 합시다. 둑 위에 서서 왼쪽 물과 오른쪽 물을 내려다봅니다. 둑이 고리의 일부이면 두 물은 고리의 안과 밖이라 서로 다릅니다. 둑이 어떤 고리에도 들지 않으면, 그 둑을 끝까지 따라가 돌거나 둑에 이어진 다른 둑들을 돌아 반대편으로 갈 수 있으므로 두 물은 같은 물입니다. 어느 쪽이든 둑의 중간에서 닿는 물이 바뀌지는 않습니다. 이것이 (1)입니다.

(2)는 물가를 따라가 보면 둑이 토막 나지 않고 통째로 나온다는 말입니다. 둑이 붙지 않은 말뚝 하나가 물 가운데 서 있으면 그 말뚝도 물가의 일부입니다.

변의 호는 연속일 뿐이라 접선이 없을 수 있고, 그래서 "왼쪽"과 "오른쪽"이라는 말은 이 항목의 진술에 나오지 않습니다. 몇 개의 영역에 닿는지만 셉니다.

## 증명

:::idea
(1)은 변 $e$를 지운 그림에 $\mathfrak{s}(e)$를 다시 더할 때 갈라지거나 갈라지지 않는 영역 하나를 보는 것입니다. 다른 영역은 $e$의 호의 속에 닿지 않습니다. (2)는 고립되지 않은 꼭짓점의 자리가 경계에 있으면 거기에 붙은 어떤 변의 호도 경계에 있다는 것을 보이면 됩니다. 자리 하나를 뺀 작은 원판은 연결이라는 것을 씁니다.
:::

:::hint
(2)에서 꼭짓점 $v$에 붙은 변의 호가 하나도 $\partial O$에 포함되지 않는다면, $\mathfrak{s}(v)$를 중심으로 하는 작은 원판에서 중심을 뺀 것과 $O$는 어떤 관계입니까?
:::

:::proof
"영역 (1)"은 [[complement-of-a-drawing|그림의 영역]]의, "호 더하기 (1)"은 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의, "여집합 (1)"은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 번호이다. 영역은 열린집합이고 $|\mathfrak{s}|$와 만나지 않으므로, $|\mathfrak{s}|$의 점이 영역의 폐포에 드는 것과 경계에 드는 것은 같다.

**(1).** $e = \{x, y\}$라 하고 $\mathfrak{t} = \mathfrak{s}|_{G - e}$, $A = \mathfrak{s}(e)$라 하자. $U$를 $A$에서 양 끝을 뺀 것을 포함하는 $\mathfrak{t}$의 영역이라 하자. 영역 (3)에 의해 $\mathfrak{s}$의 영역은 $U$가 아닌 $\mathfrak{t}$의 영역과 $U - A$의 연결 성분이다. $z$를 $A$의 두 끝점이 아닌 점이라 하자. 호 더하기 (1)의 (ii)를 $K = |\mathfrak{t}|$에 쓰면, $z$는 $U$가 아닌 $\mathfrak{t}$의 영역의 폐포에 들지 않고 $U - A$의 경계에 든다. $e$가 $G$의 어떤 사이클이 지나는 변인 것은 $x$와 $y$가 $G - e$에서 이어져 있는 것과 같다([[tree|나무와 숲]]의 (1)의 (i)).

$e$가 $G$의 어떤 사이클이 지나는 변이라 하자. 영역 (3)의 (i)에 의해 $U - A$의 연결 성분은 정확히 둘이고 $A$의 모든 점은 둘 각각의 경계에 든다. $z$를 경계에 갖는 영역은 이 둘뿐이고 두 영역 모두 $A$를 경계에 포함한다.

$e$가 어떤 사이클도 지나지 않는 변이라 하자. 영역 (3)의 (ii)에 의해 $U - A$는 연결이고 $\mathfrak{s}$의 영역이다. $z$를 경계에 갖는 영역은 $U - A$ 하나뿐이다. $A$에서 양 끝을 뺀 것은 $\partial (U - A)$에 포함되고, 경계는 닫힌집합이며 $A$의 두 끝점은 양 끝을 뺀 호의 폐포에 든다. 따라서 $A \subseteq \partial (U - A)$이다.

두 경우 모두 $\mathfrak{s}(e)$를 경계에 포함하는 영역은 $z$를 경계에 갖는 영역과 같다. $z$는 두 끝점이 아닌 아무 점이었으므로 (iii)도 성립한다.

**(2).** $\partial O \subseteq |\mathfrak{s}|$이다(영역 (2)). $z \in \partial O$라 하자. $z$가 어떤 변의 호의 두 끝점이 아닌 점이면 (1)의 (iii)에 의해 그 변의 호는 $\partial O$에 포함된다. 아니면 $z = \mathfrak{s}(v)$인 $v \in V$가 있다. $v$가 고립된 꼭짓점이면 더 볼 것이 없다. $v$가 고립된 꼭짓점이 아닐 때, $v$에 붙은 변 가운데 호가 $\partial O$에 포함되는 것이 있음을 보이면 된다.

그런 변이 없다고 하자. $v \notin e$인 변 $e$에 대한 수 $\operatorname{dist}(z, \mathfrak{s}(e))$와 $v$와 다른 꼭짓점 $w$에 대한 수 $|z - \mathfrak{s}(w)|$는 유한 개이고 모두 양수이다([[distance-to-a-set|점과 집합 사이의 거리]]의 (5)). $v$에 이웃이 있으므로 이런 수가 적어도 하나 있고, 그 최솟값을 $r$이라 한다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (5)). $B = B(z, r)$에 든 $|\mathfrak{s}|$의 점은 $z$이거나, $v$에 붙은 변의 호의 두 끝점이 아닌 점이다. 뒤의 점은 가정과 (1)의 (iii)에 의해 $\partial O$에 들지 않는다. 따라서 $\partial O \cap (B - \{z\}) = \emptyset$이다.

열린 공 $B$는 연결인 열린집합이므로([[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)과 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)) $B - \{z\}$도 연결인 열린집합이다(여집합 (7)). $B - \{z\}$의 점은 $O$의 점이거나 $O$의 폐포의 여집합의 점이고, 둘은 서로소인 열린집합이다. $z \in \partial O$이고 $z \notin O$이므로 $O$는 $B - \{z\}$와 만난다. [[connected-space|연결공간]]의 (4)의 (i)에 의해 $B - \{z\} \subseteq O$이다. 그런데 $v$에 붙은 변 $e$의 호는 $z$에서 시작하는 연속 경로의 상이므로 $B - \{z\}$의 점을 갖고, 그 점은 $|\mathfrak{s}|$에 들어 $O$에 들지 않는다. 어긋난다.

거꾸로 진술에 적힌 합집합은 정의에 의해 $\partial O$에 포함된다.

**(3).** 그런 변이 없는 영역 $O$가 있다고 하자. (2)에 의해 $\partial O$는 고립된 꼭짓점의 자리들의 집합이고 유한집합이다. $W = \mathbb{C} - \partial O$는 연결인 열린집합이다(여집합 (7)을 $\mathbb{C}$에 쓴다). $W$의 점은 $O$의 점이거나 $O$의 폐포의 여집합의 점이고 $O \subseteq W$는 공집합이 아니므로, 앞에서와 같이 $W \subseteq O$이다. 변 $e$를 하나 잡으면 $\mathfrak{s}(e)$에서 두 끝점을 뺀 것은 공집합이 아니고 자리를 품지 않으므로 $W$에 포함된다. 그러면 $|\mathfrak{s}|$의 점이 $O$에 들어 어긋난다.
:::

## 예시와 반례

:::example[꼬리가 달린 삼각형]
자리가 $0$, $4$, $4i$인 삼각형과, 자리가 $1 + i$인 꼭짓점과 $0$을 잇는 선분으로 이루어진 그림을 봅시다. 삼각형의 세 변은 사이클이 지나는 변이고, 저마다 안쪽 영역과 바깥 영역 둘의 경계에 듭니다. $0$과 $1 + i$를 잇는 변은 어떤 사이클도 지나지 않고, 안쪽 영역 하나의 경계에만 듭니다. 안쪽 영역의 경계는 네 변의 호의 합집합이고, 바깥 영역의 경계는 세 변의 호의 합집합입니다.
:::

:::example[고립된 꼭짓점이 있는 그림]
자리가 $0$, $4$, $4i$인 삼각형 안에 자리가 $1 + i$인 고립된 꼭짓점을 더하면, 안쪽 영역의 경계는 세 변의 호와 점 $1 + i$의 합집합입니다. 바깥 영역의 경계에는 $1 + i$가 들지 않습니다.
:::

:::counterexample[영역의 경계가 사이클의 상이 아닌 그림]
자리가 $0$, $1$, $i$인 삼각형과 자리가 $0$, $-1$, $-i$인 삼각형이 $0$에서 꼭짓점 하나를 함께하는 그림을 봅시다. 바깥 영역의 경계는 여섯 변의 호의 합집합입니다. 이 집합에서 $0$을 빼면 연결이 아니므로 [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (iii)에 의해 단순 닫힌 곡선이 아니고, 따라서 한 사이클이 지나는 변의 호의 합집합이 아닙니다. (2)는 경계가 변의 호들로 이루어진다고만 말합니다.
:::

## 확인 질문

:::check[나무의 그림에서 변의 호를 경계에 포함하는 영역은 몇 개인가?]
하나입니다. 나무에는 사이클이 없으므로 (1)의 (ii)에 의해 변마다 정확히 하나입니다. 이 영역은 모든 변에 대하여 같습니다. 나무의 그림의 영역은 하나뿐이기 때문입니다.
:::

:::check[두 영역의 경계가 같은 집합이면 두 영역은 같은가?]
아닙니다. 삼각형 하나의 그림에서 안쪽 영역과 바깥 영역의 경계는 둘 다 세 변의 호의 합집합입니다. [[jordan-curve-theorem|조르당 곡선 정리]]에서 단순 닫힌 곡선의 모든 점이 안쪽과 바깥쪽 둘 다의 경계에 드는 것과 같습니다.
:::
