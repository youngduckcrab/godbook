---
title: 실현의 경로 성분
title_en: Path Components of a Realization
aliases: [실현의 연결 성분, 실현의 경로연결, 볼록집합 안의 선분 경로, path components of a realization, connected components of a polytope]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 공집합이 아닌 단체 복합체 K 의 실현 X_K 의 경로 성분은 정확히 K 의 그래프의 연결 성분 C 마다 C 가 유도하는 부분 복합체의 실현이고, 이것들은 X_K 의 열린집합이면서 닫힌집합이며 연결 성분과도 같다. 그래서 실현의 경로 성분의 개수는 그래프의 연결 성분의 개수, 곧 정수 계수 H_0(K) 의 자유 계수이고, 실현이 경로연결인 것은 K 가 빈 복합체이거나 연결된 복합체일 때이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, maximum-of-finite-set, equivalence-relation, real-function-space, euclidean-metric-on-rn, standard-topology-on-reals, interval, topology-examples, subspace-topology, closed-set, continuous-map, subspace-and-continuity, continuity-of-maps-into-rn, convex-set, continuous-path, path-connected-space, connected-space, connected-component, path-component, graph, walk-and-path-in-a-graph, components-of-a-graph, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, rank-of-free-module-over-a-domain, simplicial-homology, zeroth-homology-and-components, geometric-simplex, geometric-realization, realization-is-compact-hausdorff]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Theorem 4.1.9 와 그 뒤 문단, p.58"
    checked: original
    note: "출처 Theorem 4.1.9 는 |K| 의 연결 성분마다 꼭짓점 하나를 모은 것의 호몰로지류가 H_0(K) 의 기저라고 진술하고, 뒤 문단의 증명 개요는 |K| 의 같은 성분에 있는 두 꼭짓점이 1-단체 [v, a_1], [a_1, a_2], …, [a_{n−1}, w] 의 길로 이어진다는 것과 한 단체는 한 성분에만 놓인다는 것을 근거로 쓴다. 출처는 이 두 근거를 실현의 위상으로 증명하지 않는다. 이 항목의 (3)이 그 다리이다. 실현의 경로 성분과 연결 성분이 그래프 G_K 의 연결 성분과 하나씩 맞는다는 것을 (3), (4)에서 증명하고, 그 개수가 H_0(K) 의 자유 계수라는 것은 G_K 로 증명한 0차 호몰로지와 연결 성분 항목의 (7)에서 (5)로 옮긴다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:452, 457"
    checked: original
    note: "출처는 0번째 베티 수가 공간의 경로연결 성분의 개수를 센다고 적는다. 이 항목의 (5)가 단체 복합체의 실현에서의 그 사실이다. 457행은 단체 복합체가 연결 성분 N 개로 나뉘면 H_0 이 계수군 N 개의 직합과 동형이라고 적는다. (5)의 H_0(K) 의 자유 계수가 그 N 이다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4 Convexity, 정의와 그 뒤 문단, p.16; 8.1.5 Exercises, Exercise 8.1.17, p.19; 9.3.3 Exercises, Exercise 9.3.8, p.89"
    checked: original
    note: "출처는 볼록집합을 두 점을 잇는 선분 (1 − t)x + ty 를 품는 집합으로 정의하고, ℝ 에서는 볼록집합이 구간, 곧 연결집합과 같지만 두 차원 이상에서는 볼록이 아닌 연결집합이 많다고 ℝ² − {0} 을 예로 든다. 이 항목의 (1)은 그 선분이 연속 경로라는 것이다. Exercise 8.1.17 은 ℝⁿ 의 볼록집합이 연결임을 보이게 하고, (1)은 볼록집합이 경로연결임을 진술한다. Exercise 9.3.8 은 ℝⁿ 의 열린집합에서 연결과 (조각마다 매끄러운 경로로 정한) 경로연결이 같다는 것을 보이게 한다. (4)와 (6)은 실현에서 경로 성분과 연결 성분이 같다는 같은 꼴의 사실이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 직선 호모토피의 연속 증명을 통독하고 출처 Example 4.1.7 이 연속을 보이지 않는다는 것을 확인"
updated: 2026-12-17
---

:::statement
단체 복합체, $V(K)$, $K^{(1)}$은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 유도된 부분 복합체 $K[W]$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 복합체의 그래프 $G_K$와 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이고, 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것, 연결 성분 $[v]_G$와 $\mathcal{C}_G$는 [[components-of-a-graph|그래프의 연결 성분]]의 것이다. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. 볼록은 [[convex-set]]의 것이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을, 그 부분집합에는 부분공간 위상을 준다. 연속 경로는 [[continuous-path|연속 경로]]의 것, 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것, 경로 성분은 [[path-component|경로 성분]]의 것이고, 연결공간은 [[connected-space|연결공간]]의 것, 연결 성분은 [[connected-component|연결 성분]]의 것이다. $H_0(K)$는 [[simplicial-homology|단체 호몰로지]]의 정수 계수 호몰로지 가군이고, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고, $K \ne \emptyset$이면 $\mathcal{C} = \mathcal{C}_{G_K}$로 쓴다.

1. (볼록집합 안의 선분) $n$이 자연수이고 $S \subseteq \mathbb{R}^n$이 볼록이며 $a, b \in S$이면, $s \in [0, 1]$에서의 값이 $(1 - s)a + sb$인 함수 $[0, 1] \to S$는 $a$에서 $b$로 가는 $S$의 연속 경로이다. 따라서 $S$는 $\mathbb{R}^n$의 경로연결 부분집합이다. 특히 $K \ne \emptyset$이고 $\sigma \in K$이면 $\operatorname{conv}_K \sigma$는 $X_K$의 경로연결 부분집합이다.
2. (그래프 성분의 실현) $K \ne \emptyset$이고 $C \in \mathcal{C}$라 하자.
   - (i) $x \in X_K$가 $X_K(K[C])$에 드는 것은 정확히 $\operatorname{car}_K(x) \subseteq C$일 때이다. $v \in C$이면 $e_{K,v} \in X_K(K[C])$이고, 따라서 $X_K(K[C]) \ne \emptyset$이다.
   - (ii) $X_K$의 모든 점 $x$에 대하여 $x \in X_K(K[C'])$인 $C' \in \mathcal{C}$가 정확히 하나 있다. 곧 집합 $X_K(K[C'])$($C' \in \mathcal{C}$)는 서로 다른 $C'$끼리 만나지 않고 그 합집합은 $X_K$이다. 또 $X_K - X_K(K[C]) = X_K(K[V(K) - C])$이다.
   - (iii) $X_K(K[C])$는 $X_K$의 열린집합이면서 닫힌집합이다.
3. (경로 성분) $K \ne \emptyset$이고 $x \in X_K$이며 $C \in \mathcal{C}$가 $\operatorname{car}_K(x) \subseteq C$인 것이라 하자(그런 $C$는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (2)에 의해 정확히 하나 있다). 그러면 $X_K$에서 $x$를 포함하는 경로 성분은 $X_K(K[C])$이다. 따라서 $X_K$의 경로 성분은 정확히 $X_K(K[C])$($C \in \mathcal{C}$)의 꼴인 집합이고, $C$에 $X_K(K[C])$를 대응시키는 함수는 $\mathcal{C}$에서 $X_K$의 경로 성분 전체의 집합으로의 전단사이다. 특히 $u, v \in V(K)$이면, $e_{K,u}$와 $e_{K,v}$가 $X_K$의 같은 경로 성분에 드는 것은 정확히 $[u]_{G_K} = [v]_{G_K}$일 때이다.
4. (연결 성분) $x \in X_K$이면 $X_K$에서 $x$를 포함하는 경로 성분과 $x$를 포함하는 연결 성분은 같다. 따라서 $X_K$의 연결 성분 전체의 집합은 경로 성분 전체의 집합과 같다.
5. (개수와 $H_0$) $X_K$의 경로 성분 전체의 집합은 유한집합이고, 그 원소의 개수는 $K \ne \emptyset$이면 $|\mathcal{C}|$, $K = \emptyset$이면 $0$이다. 이 수는 $X_K$의 연결 성분의 개수와 같고, 자유 가군 $H_0(K)$의 자유 계수와 같다.
6. (경로연결과 연결) 다음 셋은 서로 같은 말이다.
   - (a) $X_K$는 경로연결 공간이다.
   - (b) $X_K$는 연결공간이다.
   - (c) $K = \emptyset$이거나 $K$는 연결된 복합체이다.

   빈 복합체는 연결된 복합체가 아니지만 그 실현 $X_\emptyset = \emptyset$은 경로연결 공간이고 연결공간이다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(1)}$ are as in the entry on simplicial complexes, induced subcomplexes $K[W]$ as in the entry on subcomplexes and skeleta, the graph $G_K$ of a complex and connected complexes as in the entry on the graph of a simplicial complex, walks as in the entry on walks and paths in a graph, and connected components $[v]_G$ and $\mathcal{C}_G$ as in the entry on components of a graph. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, the realization $X_K$, the carrier $\operatorname{car}_K$ and the realization $X_K(L)$ of a subcomplex are as in the entry on geometric realizations, and realizations carry the topology of that entry. Convexity is as in the entry on convex sets; $\mathbb{R}^n$ carries the Euclidean metric and its metric topology, and its subsets carry the subspace topology. Paths are as in the entry on continuous paths, path-connected spaces and path-connected subsets as in the entry on path-connected spaces, path components as in the entry on path components, connected spaces as in the entry on connected spaces, and connected components as in the entry on connected components. $H_0(K)$ is the homology module with integer coefficients of the entry on simplicial homology, and the rank is as in the entry on the rank of a free module over a domain.

The following hold, where $K$ is a simplicial complex, and $\mathcal{C} = \mathcal{C}_{G_K}$ when $K \ne \emptyset$.

1. (Segments in convex sets) If $n$ is a natural number, $S \subseteq \mathbb{R}^n$ is convex and $a, b \in S$, then the function $[0, 1] \to S$ whose value at $s \in [0, 1]$ is $(1 - s)a + sb$ is a path in $S$ from $a$ to $b$. Hence $S$ is a path-connected subset of $\mathbb{R}^n$. In particular, if $K \ne \emptyset$ and $\sigma \in K$, then $\operatorname{conv}_K \sigma$ is a path-connected subset of $X_K$.
2. (Realizations of graph components) Let $K \ne \emptyset$ and $C \in \mathcal{C}$.
   - (i) A point $x \in X_K$ lies in $X_K(K[C])$ exactly when $\operatorname{car}_K(x) \subseteq C$. If $v \in C$, then $e_{K,v} \in X_K(K[C])$; hence $X_K(K[C]) \ne \emptyset$.
   - (ii) For every point $x$ of $X_K$ there is exactly one $C' \in \mathcal{C}$ with $x \in X_K(K[C'])$. That is, the sets $X_K(K[C'])$ ($C' \in \mathcal{C}$) are pairwise disjoint for distinct $C'$ and their union is $X_K$. Moreover $X_K - X_K(K[C]) = X_K(K[V(K) - C])$.
   - (iii) $X_K(K[C])$ is both open and closed in $X_K$.
3. (Path components) Let $K \ne \emptyset$, $x \in X_K$, and let $C \in \mathcal{C}$ be such that $\operatorname{car}_K(x) \subseteq C$ (by (2) of the entry on the graph of a simplicial complex there is exactly one such $C$). Then the path component of $X_K$ containing $x$ is $X_K(K[C])$. Hence the path components of $X_K$ are exactly the sets of the form $X_K(K[C])$ ($C \in \mathcal{C}$), and the function sending $C$ to $X_K(K[C])$ is a bijection from $\mathcal{C}$ onto the set of all path components of $X_K$. In particular, for $u, v \in V(K)$, the points $e_{K,u}$ and $e_{K,v}$ lie in the same path component of $X_K$ exactly when $[u]_{G_K} = [v]_{G_K}$.
4. (Connected components) If $x \in X_K$, the path component of $X_K$ containing $x$ equals the connected component containing $x$. Hence the set of connected components of $X_K$ equals the set of its path components.
5. (Number and $H_0$) The set of path components of $X_K$ is finite, and its number of elements is $|\mathcal{C}|$ if $K \ne \emptyset$ and $0$ if $K = \emptyset$. This number equals the number of connected components of $X_K$ and the rank of the free module $H_0(K)$.
6. (Path-connectedness and connectedness) The following three statements are equivalent.
   - (a) $X_K$ is a path-connected space.
   - (b) $X_K$ is a connected space.
   - (c) $K = \emptyset$ or $K$ is a connected complex.

   The empty complex is not a connected complex, but its realization $X_\emptyset = \emptyset$ is a path-connected space and a connected space.
:::

## 직관

실현 안에서 움직이는 길과 그래프 위의 걸음은 같은 것을 셉니다. 한쪽 방향은 쉽습니다. 기하적 단체는 볼록이므로 그 안의 점은 선분을 따라 꼭짓점으로 갈 수 있고, 변 $\{u, v\}$의 기하적 단체는 $e_{K,u}$와 $e_{K,v}$를 잇는 선분이므로 그래프의 걸음을 따라 꼭짓점에서 꼭짓점으로 건너갈 수 있습니다. 그래서 그래프의 한 연결 성분 $C$가 유도하는 조각 $X_K(K[C])$의 점은 모두 서로 이어져 있습니다.

다른 방향은 위상의 일입니다. 한 단체의 꼭짓점은 늘 그래프의 한 성분 안에 있으므로, 실현은 성분마다의 조각들로 겹치지 않게 나뉩니다. 조각마다 실현의 닫힌집합이고 개수가 유한하므로, 한 조각의 여집합은 나머지 조각들의 합집합이어서 역시 닫혀 있습니다. 그래서 각 조각은 열린집합이면서 닫힌집합이고, 연속 경로의 상은 연결이므로 한 조각을 벗어날 수 없습니다. 같은 까닭으로 연결 성분도 조각을 벗어나지 못하므로 연결 성분과 경로 성분이 같습니다.

이렇게 실현의 위상적 성분이 복합체의 그래프 성분과 하나씩 맞으므로, 3단원에서 그래프로 셈한 $H_0(K)$의 자유 계수가 실현의 "조각의 개수"가 됩니다((5)). 다만 빈 복합체는 경계 경우입니다. 위상수학 입문은 공집합을 연결공간으로 보고, 이 강의는 빈 복합체를 연결된 복합체로 보지 않으므로 (6)에 $K = \emptyset$을 따로 적습니다.

## 증명

:::idea
조각 $X_K(K[C])$가 경로 성분 $P$를 품는다는 것은 볼록인 기하적 단체와 그래프의 걸음으로 보이고, $P$가 조각 안에 든다는 것은 조각이 열린집합이면서 닫힌집합이라는 것과 경로 성분이 연결이라는 것으로 보인다.
:::

:::hint
$X_K(K[C])$의 여집합을 $X_K(K[V(K) - C])$로 쓸 수 있으면, 둘 다 닫힌 부분 복합체의 실현이므로 둘 다 닫혀 있고, 그래서 둘 다 열려 있습니다.
:::

:::proof
**(1)의 증명.** [[real-function-space|실숫값 함수의 공간]]의 계산에 의해 $(1 - s)a + sb = a + s(b - a)$이다. [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (ii)에 의해 $s$에서의 값이 $a + s(b - a)$인 함수 $\mathbb{R} \to \mathbb{R}^n$은 연속이고, $\mathbb{R}$의 보통 위상은 [[standard-topology-on-reals]]의 (5)에 의해 보통 거리의 거리위상이다. [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 그 함수의 $[0, 1]$로의 제한은 연속이고, [[convex-set]]의 볼록의 정의에 의해 그 값은 모두 $S$에 드므로 같은 항목의 (3)의 (i)에 의해 $[0, 1]$에서 $S$로의 함수로 본 것도 연속이다. [[convex-set]]의 (1)에 의해 $s = 0$, $s = 1$에서의 값은 $a$, $b$이다. 따라서 이것은 $a$에서 $b$로 가는 $S$의 연속 경로이고, [[continuous-path|연속 경로]]의 (5)에 의해 상이 $S$에 드는 $\mathbb{R}^n$의 연속 경로이므로 [[path-connected-space|경로연결 공간]]의 (1)에 의해 $S$는 $\mathbb{R}^n$의 경로연결 부분집합이다. $\operatorname{conv}_K \sigma$는 [[geometric-simplex|기하적 단체]]의 (1)의 (i)에 의해 볼록이고 $X_K \subseteq \mathbb{R}^{n_K}$의 부분집합이므로, [[path-connected-space|경로연결 공간]]의 (1)의 둘째 문장에 의해 $X_K$의 경로연결 부분집합이다.

**(2)의 증명.** $K \ne \emptyset$이다. (i) [[geometric-realization|기하적 실현]]의 (2)의 (i)과 (4)의 (i)에 의해 $x \in X_K$가 $X_K(K[C])$에 드는 것은 정확히 $\operatorname{car}_K(x) \in K[C]$일 때이고, $\operatorname{car}_K(x) \in K$이므로 $K[C]$의 정의에 의해 이것은 $\operatorname{car}_K(x) \subseteq C$와 같다. $v \in C$이면 같은 항목의 (2)의 (iv)에 의해 $e_{K,v} \in X_K$이고 $\operatorname{car}_K(e_{K,v}) = \{v\} \subseteq C$이다. [[components-of-a-graph|그래프의 연결 성분]]의 (2)에 의해 $\mathcal{C}$는 $V(K)$의 분할이므로 $C \ne \emptyset$이다.

(ii) $x \in X_K$이면 $\operatorname{car}_K(x) \in K$이고 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (2)에 의해 $\operatorname{car}_K(x) \subseteq C'$인 $C' \in \mathcal{C}$가 정확히 하나 있으므로 (i)에서 첫 문장이 따른다. $W = V(K) - C$로 두자. $x \in X_K$이고 $\operatorname{car}_K(x) \subseteq C'$일 때, $C' = C$이면 $x \in X_K(K[C])$이다. $C' \ne C$이면 분할이므로 $C' \cap C = \emptyset$이어서 $\operatorname{car}_K(x) \subseteq W$이고, 같은 방식으로 $x \in X_K(K[W])$이다. 또 운반 집합은 공집합이 아니므로 $\operatorname{car}_K(x) \subseteq W$이면 $\operatorname{car}_K(x) \not\subseteq C$이다. 따라서 $X_K - X_K(K[C]) = X_K(K[W])$이다.

(iii) [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (4)의 (i)에 의해 $K[C]$와 $K[W]$는 $K$의 부분 복합체이므로, [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (ii)에 의해 $X_K(K[C])$와 $X_K(K[W])$는 $X_K$에서 닫혀 있다. (ii)에 의해 $X_K(K[C])$는 닫힌집합 $X_K(K[W])$의 여집합이므로 [[closed-set]]의 (5)에 의해 $X_K$의 열린집합이다.

**(3)의 증명.** $Y = X_K(K[C])$로 두고, $P$를 $X_K$에서 $x$를 포함하는 경로 성분이라 하자. (2)의 (i)에 의해 $x \in Y$이다.

*$P \subseteq Y$이다.* [[path-component|경로 성분]]의 (4)에 의해 $P$는 경로연결 부분집합이고 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결 부분집합이다. (2)의 (iii)에 의해 $Y$와 $X_K - Y$는 서로 만나지 않고 합집합이 $X_K$인 $X_K$의 열린집합이므로, [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $P \subseteq Y$이거나 $P \subseteq X_K - Y$이다. $x \in P \cap Y$이므로 $P \subseteq Y$이다.

*$Y \subseteq P$이다.* 먼저 $C$의 모든 꼭짓점 $v$에서 $e_{K,v} \in P$임을 보인다. $\sigma = \operatorname{car}_K(x)$, $u = \min \sigma$로 두면 $u \in \sigma \subseteq C$이다. [[geometric-realization|기하적 실현]]의 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \sigma$이고 [[geometric-simplex|기하적 단체]]의 (1)의 (i)에 의해 $e_{K,u} \in \operatorname{conv}_K \sigma$이다. (1)에 의해 $\operatorname{conv}_K \sigma$는 $P$와 만나는($x$에서) 경로연결 부분집합이므로 [[path-component|경로 성분]]의 (5)에 의해 $\operatorname{conv}_K \sigma \subseteq P$이고, $e_{K,u} \in P$이다. $v \in C$이면 [[components-of-a-graph|그래프의 연결 성분]]의 (2)에 의해 $[u]_{G_K} = C = [v]_{G_K}$이므로 $u$에서 $v$로 가는 $G_K$의 걸음 $w : \{0, \dots, k\} \to V(K)$가 있다. $i$에 대한 귀납으로 $e_{K,w(i)} \in P$를 보인다. $i = 0$이면 $w(0) = u$이다. $1 \le i \le k$이고 $e_{K,w(i-1)} \in P$이면, 걸음의 정의에 의해 $\tau = \{w(i - 1), w(i)\} \in K^{(1)} \subseteq K$이고 $e_{K,w(i-1)}$, $e_{K,w(i)}$는 $\operatorname{conv}_K \tau$에 든다. (1)과 [[path-component|경로 성분]]의 (5)에 의해 $\operatorname{conv}_K \tau \subseteq P$이므로 $e_{K,w(i)} \in P$이다. 따라서 $e_{K,v} = e_{K,w(k)} \in P$이다. 이제 $y \in Y$이면 (2)의 (i)에 의해 $\rho = \operatorname{car}_K(y) \subseteq C$이고, $v = \min \rho$에서 $e_{K,v} \in P \cap \operatorname{conv}_K \rho$이며 $y \in \operatorname{conv}_K \rho$이므로, 같은 논법으로 $\operatorname{conv}_K \rho \subseteq P$이고 $y \in P$이다.

*나머지.* $X_K$의 경로 성분은 어떤 점 $x$를 포함하는 경로 성분이므로 앞의 것에 의해 $X_K(K[C])$의 꼴이다. 거꾸로 $C \in \mathcal{C}$이고 $v \in C$이면 $\operatorname{car}_K(e_{K,v}) = \{v\} \subseteq C$이므로 $X_K(K[C])$는 $e_{K,v}$를 포함하는 경로 성분이다. 따라서 그 함수는 전사이다. $C \ne C'$이면 (2)의 (i), (ii)에 의해 $X_K(K[C])$와 $X_K(K[C'])$는 공집합이 아니고 서로 만나지 않으므로 다르다. 따라서 단사이다. $e_{K,u}$를 포함하는 경로 성분은 $X_K(K[[u]_{G_K}])$이므로 마지막 문장은 단사에서 따른다.

**(4)의 증명.** $x$, $C$, $Y$, $P$를 (3)의 증명에서와 같이 두고 $Q$를 $x$를 포함하는 연결 성분이라 하자. [[path-component|경로 성분]]의 (9)에 의해 $P \subseteq Q$이다. [[connected-component|연결 성분]]의 (1)에 의해 $Q$는 $x$를 품는 연결 부분집합이므로, (3)의 증명의 첫 부분과 같이 [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $Q \subseteq Y = P$이다. 따라서 $Q = P$이다. $X_K$의 경로 성분과 연결 성분은 각각 어떤 점을 포함하는 것이므로 두 집합족은 같다($K = \emptyset$이면 둘 다 공집합이다).

**(5)의 증명.** $K \ne \emptyset$이면 [[components-of-a-graph|그래프의 연결 성분]]의 (2)에 의해 $\mathcal{C}$는 유한집합이고, (3)의 전단사에 의해 경로 성분 전체의 집합은 유한집합이며 원소의 개수가 $|\mathcal{C}|$이다([[number-of-elements-is-unique]]). $K = \emptyset$이면 $X_\emptyset = \emptyset$이므로 [[path-component|경로 성분]]의 (3)에 의해 경로 성분 전체의 집합은 $\emptyset$이다. 연결 성분의 개수는 (4)에 의해 같다. [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (7)에 의해 정수 계수 $H_0(K)$는 자유 가군이고 그 자유 계수는 $K \ne \emptyset$이면 $|\mathcal{C}|$, $K = \emptyset$이면 $0$이다.

**(6)의 증명.** $K = \emptyset$이면 $X_\emptyset = \emptyset$은 [[path-connected-space|경로연결 공간]]과 [[connected-space|연결공간]]의 정의에 의해 둘 다이고, (c)도 성립한다. 빈 복합체가 연결된 복합체가 아니라는 것은 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 정의이다. $K \ne \emptyset$이라 하자. [[path-component|경로 성분]]의 (7)에 의해 (a)는 $X_K$ 자신이 경로 성분이라는 것과 같다. $|\mathcal{C}| = 1$이고 $\mathcal{C} = \{C\}$이면 (2)의 (ii)에 의해 $X_K(K[C]) = X_K$이므로 $X_K$는 경로 성분이다. 거꾸로 $X_K$가 경로 성분이면 (3)에 의해 어떤 $C$에서 $X_K = X_K(K[C])$이고, $C' \ne C$인 $C' \in \mathcal{C}$가 있었다면 공집합이 아닌 $X_K(K[C'])$가 $X_K(K[C])$와 만나지 않으면서 그 안에 들어야 하므로 $\mathcal{C} = \{C\}$이다. 따라서 (a)는 $|\mathcal{C}| = 1$과 같고, 이것은 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (i)에 의해 (c)와 같다. [[connected-component|연결 성분]]의 (7)에 의해 (b)는 $X_K$ 자신이 연결 성분이라는 것과 같고, (4)에 의해 연결 성분과 경로 성분은 같으므로 (b)는 (a)와 같다.
:::

## 예시와 반례

:::example[선분 하나와 떨어진 점 하나]
$K = \{\{0\}, \{1\}, \{0, 1\}, \{3\}\}$이면 $m_K = 0$, $n_K = 4$이고 $X_K$는 $\mathbb{R}^4$에서 선분 $\operatorname{conv}\{e_1, e_2\}$와 점 $e_4$의 합집합입니다. $G_K$의 연결 성분은 $\{0, 1\}$과 $\{3\}$이고, (3)에 의해 $X_K$의 경로 성분은 $X_K(K[\{0, 1\}]) = \operatorname{conv}\{e_1, e_2\}$와 $X_K(K[\{3\}]) = \{e_4\}$ 둘입니다. (5)에 의해 $H_0(K)$의 자유 계수는 $2$입니다. 빈 정수 $2$의 자리인 셋째 좌표는 $X_K$의 모든 점에서 $0$입니다.
:::

:::example[삼각형의 테두리]
$K$가 $\{0, 1, 2\}$ 위의 단체의 둘레이면 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (ii)에 의해 연결된 복합체이므로, (6)에 의해 $X_K$는 경로연결 공간입니다. 예컨대 $e_1$에서 $e_3$으로는 변 $\operatorname{conv}_K\{0, 2\}$를 따라 곧바로 갈 수도 있고, $\operatorname{conv}_K\{0, 1\}$과 $\operatorname{conv}_K\{1, 2\}$를 차례로 따라 $e_2$를 거쳐 갈 수도 있습니다. 가운데가 비어 있어도 경로연결이라는 데는 상관이 없습니다. 구멍은 $H_0$이 아니라 $H_1$이 봅니다.
:::

:::counterexample[빈 복합체: 실현은 연결이지만 연결된 복합체가 아니다]
"$X_K$가 연결공간인 것은 정확히 $K$가 연결된 복합체일 때"라고 (6)에서 $K = \emptyset$인 경우를 빼고 적으면 $K = \emptyset$에서 거짓입니다. $X_\emptyset = \emptyset$은 분리가 없으므로 연결공간이고 경로연결 공간이지만, 빈 복합체는 정의에 의해 연결된 복합체가 아닙니다. 그래서 (6)의 (c)는 "$K = \emptyset$이거나"를 품고 있습니다. 개수로 보면 둘 다 경로 성분이 $0$개여서 (5)와는 어긋나지 않습니다.
:::

## 확인 질문

:::check[무게중심에서 꼭짓점으로 가는 길]
$K$가 $\{0, 1\}$ 위의 꽉 찬 단체이고 $x = (1/2, 1/2)$이면, (3)의 증명에서 $x$를 $e_{K,0}$에 잇는 연속 경로는 무엇입니까?

---

$\operatorname{car}_K(x) = \{0, 1\}$이고 그 최솟값은 $0$이므로 (1)의 선분, 곧 $s \in [0, 1]$에서의 값이 $(1 - s)x + s e_1 = \bigl((1 + s)/2,\ (1 - s)/2\bigr)$인 연속 경로입니다. $s = 0$에서 $x$이고 $s = 1$에서 $e_1 = e_{K,0}$이며, 모든 $s$에서 좌표가 $0$ 이상이고 합이 $1$이어서 $X_K$ 안에 머뭅니다.
:::

:::check[그래프의 복합체의 경로 성분]
$G$가 꼭짓점 $\{1, 2, 3, 4, 5\}$와 변 $\{1, 2\}$, $\{2, 3\}$, $\{4, 5\}$의 그래프이면 $K(G)$의 실현의 경로 성분은 몇 개입니까?

---

[[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (1)에 의해 $G_{K(G)} = G$이고, $G$의 연결 성분은 $\{1, 2, 3\}$과 $\{4, 5\}$ 둘입니다. (3)과 (5)에 의해 경로 성분도 $2$개이고, 각각 꺾은선 $\operatorname{conv}\{e_1, e_2\} \cup \operatorname{conv}\{e_2, e_3\}$과 선분 $\operatorname{conv}\{e_4, e_5\}$입니다($m = 1$이므로 꼭짓점 $v$의 자리는 $v$입니다).
:::

:::check[조각이 열려 있는 까닭]
(2)의 (iii)에서 $X_K(K[C])$가 열린집합이라는 것을 보일 때 복합체가 유한하다는 것은 어디에 쓰였습니까?

---

$X_K(K[V(K) - C])$가 닫혀 있다는 것을 [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (ii)에서 가져왔는데, 그 증명은 부분 복합체의 단체가 유한 개여서 닫힌 기하적 단체의 유한 합집합이 닫혀 있다는 것을 씁니다. 여집합을 하나의 부분 복합체의 실현으로 쓴 것도 그것을 한 번에 쓰기 위해서입니다.
:::
