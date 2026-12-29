---
title: 그림의 영역
title_en: Regions of a Drawing
aliases: [그림의 면, 그림의 여집합의 성분, 그림의 상의 연결 성분, faces of a plane graph, regions of a plane graph]
kind: proposition
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 그래프의 그림을 평면에서 뺀 나머지의 성분을 그림의 영역이라 한다. 그림의 상의 연결 성분은 그래프의 연결 성분마다 하나씩이고, 영역은 유한 개이며 유계가 아닌 것이 정확히 하나이다. 변 하나를 그려 넣으면 영역 하나만 바뀌는데, 변의 두 끝이 이미 이어져 있으면 그 영역이 정확히 둘로 갈라지고 이어져 있지 않으면 갈라지지 않는다.
requires: [graph, drawing-of-a-graph, components-of-a-graph, subgraph, separation-by-a-compact-plane-set, adding-an-arc-to-a-plane-set, arcs-do-not-separate-the-plane, connected-component, compact-space, compact-metric-closed-and-bounded, subspace-topology, connected-space, mathematical-induction]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, source/sec_gt-planar.ptx:136–149; Preview Activity, :195–230; 소절 Euler's Formula for Planar Graphs, :413–461"
    checked: original
    note: "출처는 변이 가로지르지 않게 그린 그림이 평면을 나눈 조각을 face 라 하고, 바깥 조각도 센다. 오일러 공식의 설명에서 새 꼭짓점과 함께 변을 붙이면 face 의 수가 그대로이고 있던 두 꼭짓점을 이으면 하나 는다고 증명 없이 말한다. 이 항목의 (3)이 그 둘을 증명한다. 출처의 그래프는 연결 그래프이고, 이 항목의 (3)의 (ii)는 두 연결 성분을 잇는 변까지 다룬다. 예시 '정사각형에 대각선 긋기'와 '안쪽에 매단 변'은 출처가 네 꼭짓점의 그래프에 변을 하나 더해 보이는 두 그림(:424–450)과 같은 종류이다. Preview Activity 도 연결 그래프에 변 하나를, 이어서 새 꼭짓점으로 가는 변 하나를 더하며 face 의 수를 묻는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.2 와 그 증명 (pp.126–127)"
    checked: original
    note: "출처는 그림이 평면을 나눈 조각을 region 이라 하고, 사이클 위의 변 하나를 지우면 region 이 하나 준다는 것을 증명 없이 쓴다. 이 항목의 (3)의 (i)이 그 사실이다."
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:43–47 (Description)"
    checked: original
    note: "출처는 그림이 나눈 조각을 face 또는 country 라 하고, 평면에 그렸을 때 그림 바깥을 모두 차지하는 것 하나를 outer country 라 한다. 이 항목의 (2)의 유계가 아닌 영역이 그것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:22–25, Euler's Formula 의 증명 :64–87"
    checked: original
    note: "출처는 그림이 나눈 조각을 face 라 하고 유계가 아닌 것도 센다. 오일러 공식의 증명에서 변 e 를 지운 그래프가 연결이면 두 face 가 하나로 합쳐지고, 연결이 아니면 두 부분의 face 의 수의 합에서 1 을 뺀 것이 원래의 face 의 수라고 따로 증명하지 않고 쓴다. 이 항목의 (3)의 (i)과 (ii)가 이 두 경우이다. 출처는 뒤의 경우에 e 가 유계가 아닌 face 의 경계에 든다고 적는다. 예시 '안쪽에 매단 변'에서 더한 변은 지우면 그래프가 연결이 아니게 되지만 유계인 영역 안에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $\mathfrak{s}$는 $G$의 [[drawing-of-a-graph|그림]]이다. 자리 $\mathfrak{s}(v)$, 변의 호 $\mathfrak{s}(e)$, 상 $|\mathfrak{s}|$, 부분그래프로 제한한 그림 $\mathfrak{s}|_H$는 그 항목의 것이다. 이어져 있다, 그래프의 연결 성분 $[v]_G$와 그 전체의 집합 $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, $G[C]$와 $G - e$는 [[subgraph|부분그래프]]의 것이다. 콤팩트 집합 $K$에 대한 $\mathbb{C} - K$의 성분과 "유계가 아닌 성분"은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이다.

**그림의 영역.** $|\mathfrak{s}|$는 콤팩트이다. $\mathbb{C} - |\mathfrak{s}|$의 성분을 그림 $\mathfrak{s}$의 **영역**(region)이라 한다. 문헌은 면(face)이라고도 부른다. $C \in \mathcal{C}_G$이면 $\mathfrak{s}|_{G[C]}$를 $\mathfrak{s}_C$로 쓴다.

다음이 성립한다.

1. (상의 연결 성분)
   - (i) $C \in \mathcal{C}_G$마다 $|\mathfrak{s}_C|$는 공집합이 아닌 연결인 콤팩트 집합이고, $C \ne C'$이면 $|\mathfrak{s}_C| \cap |\mathfrak{s}_{C'}| = \emptyset$이며, 이 집합 전부의 합집합은 $|\mathfrak{s}|$이다.
   - (ii) 부분공간 $|\mathfrak{s}|$의 연결 성분은 정확히 $C \in \mathcal{C}_G$에 대한 $|\mathfrak{s}_C|$들이고, 그 개수는 $|\mathcal{C}_G|$이다. 특히 $|\mathfrak{s}|$가 연결인 것은 정확히 $G$가 연결 그래프일 때이다.
2. (영역의 기본 성질) 영역은 공집합이 아니고 $\mathbb{C}$의 열린집합이며 경로연결이다. 유계가 아닌 영역은 정확히 하나이다. 영역 $O$의 경계는 $|\mathfrak{s}|$에 포함되고, $O$와 다른 영역의 점은 $O$의 폐포에 들지 않는다.
3. (변 하나를 더할 때) $e = \{x, y\} \in E$이고 $\mathfrak{t} = \mathfrak{s}|_{G - e}$라 하자. $\mathfrak{s}(e)$에서 양 끝을 뺀 것은 $\mathfrak{t}$의 영역 하나에 포함된다. 그 영역을 $U$라 하면, $\mathfrak{s}$의 영역은 $U$가 아닌 $\mathfrak{t}$의 영역 전부와 $U - \mathfrak{s}(e)$의 연결 성분 전부이다.
   - (i) $x$와 $y$가 $G - e$에서 이어져 있으면 $U - \mathfrak{s}(e)$의 연결 성분은 정확히 둘이고, $\mathfrak{s}(e)$의 모든 점은 두 연결 성분 각각의 경계에 든다.
   - (ii) $x$와 $y$가 $G - e$에서 이어져 있지 않으면 $U - \mathfrak{s}(e)$는 연결이다.
4. (유한 개) 영역은 유한 개이고 많아야 $|E| + 1$개이다. $E = \emptyset$이면 영역은 $\mathbb{C} - |\mathfrak{s}|$ 하나이다.
5. (꼭짓점 하나를 더할 때) $w \notin V$이고 $z$가 $\mathfrak{s}$의 영역 $O$의 점이면, $\mathfrak{s}$에 $w$의 자리 $z$를 더한 $(V \cup \{w\}, E)$의 그림의 영역은 $O - \{z\}$와, $O$가 아닌 $\mathfrak{s}$의 영역 전부이다.
:::

:::english
Let $G = (V, E)$ be a graph and let $\mathfrak{s}$ be a drawing of $G$. Positions $\mathfrak{s}(v)$, arcs $\mathfrak{s}(e)$ of edges, the image $|\mathfrak{s}|$ and the restriction $\mathfrak{s}|_H$ to a subgraph are as in the entry on drawings. Being joined, the components $[v]_G$ of a graph and the set $\mathcal{C}_G$ of all of them, and connected graphs are as in the entry on components of a graph, and $G[C]$ and $G - e$ are as in the entry on subgraphs. For a compact set $K$, the components of $\mathbb{C} - K$ and the unbounded component are as in the entry on the components of the complement of a compact plane set.

**Regions of a drawing.** The set $|\mathfrak{s}|$ is compact. A component of $\mathbb{C} - |\mathfrak{s}|$ is called a **region** of the drawing $\mathfrak{s}$. The literature also calls it a face. For $C \in \mathcal{C}_G$ we write $\mathfrak{s}_C$ for $\mathfrak{s}|_{G[C]}$.

The following hold.

1. (Components of the image)
   - (i) For each $C \in \mathcal{C}_G$ the set $|\mathfrak{s}_C|$ is nonempty, connected and compact. If $C \ne C'$, then $|\mathfrak{s}_C| \cap |\mathfrak{s}_{C'}| = \emptyset$. The union of all these sets is $|\mathfrak{s}|$.
   - (ii) The connected components of the subspace $|\mathfrak{s}|$ are exactly the sets $|\mathfrak{s}_C|$ for $C \in \mathcal{C}_G$, and there are $|\mathcal{C}_G|$ of them. In particular, $|\mathfrak{s}|$ is connected if and only if $G$ is a connected graph.
2. (Basic properties of regions) A region is a nonempty open subset of $\mathbb{C}$ and is path-connected. Exactly one region is unbounded. The boundary of a region $O$ is contained in $|\mathfrak{s}|$, and no point of a region other than $O$ lies in the closure of $O$.
3. (Adding one edge) Let $e = \{x, y\} \in E$ and $\mathfrak{t} = \mathfrak{s}|_{G - e}$. The arc $\mathfrak{s}(e)$ without its endpoints is contained in one region of $\mathfrak{t}$. If $U$ is that region, then the regions of $\mathfrak{s}$ are all the regions of $\mathfrak{t}$ other than $U$ together with all the connected components of $U - \mathfrak{s}(e)$.
   - (i) If $x$ and $y$ are joined in $G - e$, then $U - \mathfrak{s}(e)$ has exactly two connected components, and every point of $\mathfrak{s}(e)$ lies in the boundary of each of them.
   - (ii) If $x$ and $y$ are not joined in $G - e$, then $U - \mathfrak{s}(e)$ is connected.
4. (Finitely many) There are finitely many regions, at most $|E| + 1$. If $E = \emptyset$, then $\mathbb{C} - |\mathfrak{s}|$ is the only region.
5. (Adding one vertex) If $w \notin V$ and $z$ is a point of a region $O$ of $\mathfrak{s}$, then the regions of the drawing of $(V \cup \{w\}, E)$ obtained from $\mathfrak{s}$ by adding the position $z$ for $w$ are $O - \{z\}$ and all the regions of $\mathfrak{s}$ other than $O$.
:::

## 직관

눈 덮인 들판에 울타리를 친다고 합시다. 말뚝이 꼭짓점이고 말뚝 사이의 울타리가 변입니다. 울타리를 넘지 않고 걸어서 오갈 수 있는 땅 한 덩어리가 영역입니다. 울타리를 한 칸 새로 칠 때 땅이 갈라지는지는 새 울타리의 두 말뚝이 이미 울타리로 이어져 있었는지에 달려 있습니다. 이어져 있었다면 고리가 닫히면서 땅 하나가 둘이 됩니다((3)의 (i)). 이어져 있지 않았다면 두 말뚝에 딸린 울타리 무리 가운데 한쪽을 빙 돌아 새 울타리의 반대편으로 갈 수 있습니다((3)의 (ii)).

"이어져 있다"는 그래프의 말이고 "갈라진다"는 평면의 말입니다. 이 항목은 앞의 것만 보면 뒤의 것을 안다고 말합니다. 울타리가 얼마나 구불거리는지는 상관이 없습니다.

## 증명

:::idea
(1)은 한 연결 성분 안의 두 자리가 경로의 호로 이어지고, 다른 연결 성분의 그림과는 조건 (다) 때문에 만나지 않는다는 것입니다. (3)은 $\mathfrak{t}$의 상에 단순 호 $\mathfrak{s}(e)$를 더한다고 보고 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]를 씁니다. 두 끝이 이어져 있으면 경로의 호가 두 끝점을 잇는 다른 단순 호를 주고, 아니면 두 끝점은 상의 서로 떨어진 조각에 듭니다.
:::

:::hint
(3)에서 $x$와 $y$가 $G - e$에서 이어져 있지 않을 때, $|\mathfrak{t}|$를 $\mathfrak{s}(x)$를 품는 콤팩트 집합과 $\mathfrak{s}(y)$를 품는 콤팩트 집합으로 어떻게 나눕니까?
:::

:::proof
"그림 (1)"은 [[drawing-of-a-graph|그래프의 그림]]의, "호 더하기 (1)"은 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의, "여집합 (1)"은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 번호이다.

**(1).** (i) $C \in \mathcal{C}_G$라 하자. 그림 (1)의 (i)에 의해 $|\mathfrak{s}_C|$는 공집합이 아닌 콤팩트 집합이다. $v \in C$를 하나 잡는다. $u \in C$이면 $G[C]$는 연결 그래프이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (ii)) $v$에서 $u$로 가는 $G[C]$의 경로가 있다. $u \ne v$이면 그 길이는 $1$ 이상이고, 그림 (5)의 (i)에 의해 그 변의 호의 합집합은 $\mathfrak{s}(v)$와 $\mathfrak{s}(u)$를 품고 $|\mathfrak{s}_C|$에 포함되는 단순 호이다. 단순 호는 연결이다([[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (1)의 (i)). 따라서 자리 $\mathfrak{s}(u)$는 모두 $|\mathfrak{s}_C|$에서 $\mathfrak{s}(v)$와 같은 연결 성분에 든다([[connected-component|연결 성분]]의 (3)). $G[C]$의 변의 호는 연결집합이고 끝점의 자리를 품으므로 같은 연결 성분에 포함된다(같은 항목의 (2)). 그래서 $|\mathfrak{s}_C|$의 연결 성분은 하나이고, $|\mathfrak{s}_C|$는 연결이다(같은 항목의 (7)).

$C \ne C'$이고 $z \in |\mathfrak{s}_C| \cap |\mathfrak{s}_{C'}|$라 하자. $z$가 $\mathfrak{s}_C$에서도 $\mathfrak{s}_{C'}$에서도 자리이면 두 꼭짓점은 (가)에 의해 같은데 $C \cap C' = \emptyset$이므로 어긋난다. $z$가 한쪽에서는 꼭짓점 $u$의 자리이고 다른 쪽에서는 변 $e$의 호의 점이면 (나)에 의해 $u \in e$이므로 $u \in C \cap C'$이 되어 어긋난다. $z$가 $G[C]$의 변 $e$와 $G[C']$의 변 $e'$의 호에 들면, $e \subseteq C$이고 $e' \subseteq C'$이므로 $e \ne e'$이고 (다)에 의해 $e \cap e' \ne \emptyset$이 되어 어긋난다. 따라서 두 집합은 만나지 않는다. 모든 꼭짓점과 변은 어떤 $G[C]$의 것이므로(같은 그래프 항목의 (2)와 (3)의 (ii)) 합집합은 $|\mathfrak{s}|$이다.

(ii) $C \in \mathcal{C}_G$라 하자. $\mathcal{C}_G$는 유한집합이므로 $|\mathfrak{s}| - |\mathfrak{s}_C|$는 유한 개의 콤팩트 집합의 합집합이고 콤팩트이다([[compact-space]]의 (6)). 콤팩트 집합은 $\mathbb{C}$에서 닫혀 있으므로([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)) $|\mathfrak{s}_C|$와 $|\mathfrak{s}| - |\mathfrak{s}_C|$는 부분공간 $|\mathfrak{s}|$의 닫힌집합이고([[subspace-topology|부분공간 위상]]의 (3)의 (i)), 따라서 둘 다 그 열린집합이다. $D$가 $|\mathfrak{s}_C|$와 만나는 $|\mathfrak{s}|$의 연결 성분이면 $|\mathfrak{s}_C| \subseteq D$이고([[connected-component|연결 성분]]의 (2)), [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $D \subseteq |\mathfrak{s}_C|$이므로 $D = |\mathfrak{s}_C|$이다. 모든 점은 어떤 $|\mathfrak{s}_C|$에 들므로 연결 성분은 이것이 전부이고, $C \ne C'$이면 $|\mathfrak{s}_C| \ne |\mathfrak{s}_{C'}|$이다. $G$가 연결 그래프인 것은 $|\mathcal{C}_G| = 1$인 것과 같고([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)), $|\mathfrak{s}| \ne \emptyset$이 연결인 것은 연결 성분이 하나인 것과 같다([[connected-component|연결 성분]]의 (7)).

**(2).** 연결 성분은 공집합이 아니고, 나머지는 여집합 (1), (2), (3)이다.

**(3).** $K = |\mathfrak{t}|$, $A = \mathfrak{s}(e)$, $p = \mathfrak{s}(x)$, $q = \mathfrak{s}(y)$로 둔다. $(G - e) + e = G$이므로([[subgraph|부분그래프]]의 (2)의 (ii)) 그림 (4)의 (ii)에 의해 $A \cap K = \{p, q\}$이고, $K \cup A = |\mathfrak{s}|$이다. 따라서 호 더하기의 가정이 성립하고, 첫 두 주장은 그 진술의 머리말과 (1)의 (i)이다.

(i) $x \ne y$이므로 $G - e$에 $x$에서 $y$로 가는 길이가 $1$ 이상인 경로가 있다. 그림 $\mathfrak{t}$에 그림 (5)의 (i)을 쓰면 끝점이 $p$, $q$이고 $K$에 포함되는 단순 호가 있다. 호 더하기 (4)를 쓴다.

(ii) $C = [x]_{G - e}$라 하고 $K_1 = |\mathfrak{t}_C|$라 하자. $K_2$를 $C$가 아닌 $C' \in \mathcal{C}_{G - e}$에 대한 $|\mathfrak{t}_{C'}|$ 전부의 합집합이라 하자. (1)을 $\mathfrak{t}$에 쓰면 $K_1$과 $K_2$는 서로소인 콤팩트 집합이고 합집합이 $K$이다. $p \in K_1$이고, $y \notin C$이므로 $q \in K_2$이다. 따라서 $p \notin K_2$이고 $q \notin K_1$이며, 호 더하기 (2)에 의해 $U - A$는 연결이다.

**(4).** 변의 개수에 대한 [[mathematical-induction|귀납법]]으로 보인다. $E = \emptyset$이면 $|\mathfrak{s}|$는 유한집합이다. 호 더하기 (6)을 $K = \emptyset$에 쓰면, $\mathbb{C} - \emptyset$의 성분은 $\mathbb{C}$ 하나이므로(여집합 (2)) $\mathbb{C} - |\mathfrak{s}|$의 성분은 $\mathbb{C} - |\mathfrak{s}|$ 하나이다. $|E| \ge 1$이면 변 $e$를 하나 잡는다. $G - e$의 변은 $|E| - 1$개이므로 귀납 가정에 의해 $\mathfrak{t} = \mathfrak{s}|_{G - e}$의 영역은 유한 개이고 많아야 $|E|$개이다. (3)에 의해 영역 하나가 빠지고 하나나 둘이 들어오므로 $\mathfrak{s}$의 영역은 많아야 $|E| + 1$개이다.

**(5).** $z \notin |\mathfrak{s}|$이므로 그림 (4)의 (i)에 의해 이것은 그림이고 상은 $|\mathfrak{s}| \cup \{z\}$이다. 호 더하기 (6)을 $K = |\mathfrak{s}|$, 유한집합 $\{z\}$에 쓴다. $z$는 $O$에만 든다.
:::

## 예시와 반례

:::example[정사각형에 대각선 긋기]
자리가 $0$, $1$, $1 + i$, $i$이고 둘레의 네 선분을 변의 호로 하는 그림의 상은 단순 닫힌 곡선이므로 영역은 그 안쪽과 바깥쪽 둘입니다. $0$과 $1 + i$를 잇는 선분을 변으로 더합시다. 두 꼭짓점은 둘레를 따라 이미 이어져 있고 선분의 속은 안쪽에 있으므로, (3)의 (i)에 의해 안쪽이 둘로 갈라지고 바깥쪽은 그대로입니다. 영역은 셋이 됩니다.
:::

:::example[안쪽에 매단 변]
같은 정사각형 그림에 꼭짓점 하나를 자리 $\frac{1 + i}{2}$에 더하고, 이것과 $0$을 잇는 선분을 변으로 더합시다. 꼭짓점을 더하면 (5)에 의해 안쪽에서 점 하나가 빠질 뿐입니다. 새 꼭짓점은 $0$과 이어져 있지 않았으므로 (3)의 (ii)에 의해 변을 더해도 갈라지지 않습니다. 영역은 여전히 둘입니다.
:::

:::counterexample[떨어진 두 삼각형]
자리가 $0$, $1$, $i$인 삼각형과 자리가 $3$, $4$, $3 + i$인 삼각형을 함께 그린 그림의 영역은 셋입니다. $1$과 $3$을 잇는 선분을 변으로 더하면 이 선분은 이미 있던 두 자리를 잇지만 영역은 늘지 않습니다. 더하기 전에 두 꼭짓점이 이어져 있지 않았기 때문입니다. 두 끝이 모두 있던 꼭짓점이라는 것만으로는 (3)의 (i)의 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[영역 하나를 나누는 변을 더할 때, 다른 영역도 바뀔 수 있는가?]
없습니다. (3)에 의해 변의 호에서 양 끝을 뺀 것은 영역 $U$ 하나에 포함되고, $U$가 아닌 영역은 모두 그대로 새 그림의 영역입니다. 변의 끝점이 다른 영역의 경계에 닿아 있어도 그렇습니다.
:::

:::check[평면에서 그림의 상을 뺀 집합이 연결이면 그래프는 연결 그래프인가?]
아닙니다. 변이 없고 꼭짓점이 둘인 그래프의 그림은 상이 두 점이고, (4)에 의해 영역은 하나입니다. 그러나 이 그래프는 연결 그래프가 아닙니다. 그림의 상이 연결인지는 (1)의 (ii)에 의해 그래프가 연결 그래프인지와 같지만, 상의 여집합이 연결인지는 다른 물음입니다.
:::
