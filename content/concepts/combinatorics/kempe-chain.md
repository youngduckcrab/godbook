---
title: 켐페 사슬과 맞바꾸기
title_en: Kempe Chains and Swaps
aliases: [켐페 사슬, 켐페 맞바꾸기, "(i, j)-부분그래프", 두 색의 맞바꿈, 색 다시 칠하기, Kempe chain, Kempe swap, Kempe change]
kind: definition
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 올바른 색칠에서 두 색 i, j로 칠한 꼭짓점들이 유도하는 부분그래프의 연결 성분을 켐페 사슬이라 하고, 켐페 사슬 하나 안에서만 두 색을 서로 바꾼 색칠이 다시 올바르다는 것을 보인다. 맞바꾼 뒤에도 i, j로 칠한 꼭짓점의 집합과 그 부분그래프, 켐페 사슬은 그대로이다. 이웃이 쓰지 않은 색으로 꼭짓점 하나를 칠하거나 다시 칠해도 올바른 색칠이라는 것도 함께 진술한다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, number-of-elements-is-unique, partition, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, graph-coloring]
proof: full
sources:
  - ref: cranston-rabern-brooks-theorem
    loc: "2. Kempe chains, 첫 문단, pp.3–4 (cr.txt:139–150); Proof 2 of Brooks’ Theorem 앞 문단, p.4 (cr.txt:173–176)"
    checked: original
    note: "173–176 은 올바른 색칠에서 (i, j)-Kempe chain 을 색 i 와 j 의 꼭짓점이 유도하는 부분그래프의 연결 성분으로 정의하고, 켐페 사슬 H 에서의 swap 을 H 의 색 i 인 꼭짓점을 j 로, 색 j 인 꼭짓점을 i 로 바꾸는 것으로 정한 뒤 'Such a swap yields another proper coloring' 이라 적는다. 이 항목의 정의와 (2)의 (i)이 그것이다. 출처는 이 문장에 증명을 붙이지 않는다. 이 항목의 (2)의 증명은 변의 두 끝이 사슬의 안과 밖에 하나씩 있는 경우를 (1)의 (iii)으로 처리한다. 139–150 은 Kempe 가 1879년에 사색 정리의 증명을 발표했고 Heawood 가 1890년에 그 결함을 지적한 뒤 Kempe 의 생각을 살려 오색 정리를 증명했으며, 그 핵심 도구를 지금 Kempe chain 이라 부른다고 적는다. 같은 문단(148–150)은 이 방법으로 모든 이분 그래프에 올바른 Δ-변 색칠이 있다는 것을 짧게 증명할 수 있다고 적는다. '쾨니그의 변 채색 정리' 항목의 증명이 두 색으로 칠해진 경로에서 색을 맞바꾸는 것이 그 방법이다. 출처는 (i, j)-부분그래프에 기호를 두지 않는다. 기호 G^c_{i,j} 는 이 사이트가 붙인 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Figure 5.10.2 뒤 문단, p.126 (cgt.txt:5806–5813); Theorem 5.10.6 (Five Color Theorem)의 증명, pp.127–128 (cgt.txt:5859–5903)"
    checked: original
    note: "오색 정리의 증명은 v 의 이웃 v_1 에서 v_3 으로 가는, 꼭짓점이 빨강과 초록으로 번갈아 칠해진 경로를 red-green alternating path 라 부른다(5890–5891). 그런 경로가 없으면 v_1 을 초록으로 바꾸고 초록인 이웃을 빨강으로 바꾸는 일을 충돌이 없어질 때까지 이어 가 새 올바른 색칠을 얻고, v_3 의 색은 바뀌지 않는다고 적는다(5898–5903). 이렇게 색이 바뀌는 꼭짓점들이 이 항목의 v_1 의 (빨강, 초록)-켐페 사슬이고((1)의 (iv)), 얻은 색칠이 (2)의 맞바꾼 색칠이다. 출처는 그 색칠이 올바르다는 것을 따로 보이지 않고, 이 항목의 (2)의 (i)이 그것을 보인다. 경로가 있는 경우(5891–5897)에는 사이클 안쪽의 보라와 파랑을 바꾸는데, 그 단계는 이 항목이 다루지 않는 그림(사이클의 안과 밖)을 쓴다. 5.10절의 Figure 5.10.2 뒤 문단(5809–5812)은 Kempe 가 1879년에 낸 사색 정리의 증명이 틀렸고 1890년에 Heawood 가 그것을 알아채고 증명을 고쳐 오색 정리를 보였다고 적는다. Cranston–Rabern 139–150 과 같은 역사이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(브룩스 보조정리 (2)의 (마)·(사) 통독, 출처 반례 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, $G[S]$, $G - v$, 부분그래프는 [[subgraph|부분그래프]]의 것이며, 걸음과 경로, 지나는 꼭짓점은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, 연결 성분, $[v]_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $k$-색칠, 올바른 색칠, 색은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이고, 상 $c(A)$와 역상 $c^{-1}(B)$는 [[image-and-preimage|상과 역상]]의 것이며, 분할은 [[partition]]의 것이다.

**$(i, j)$-부분그래프와 켐페 사슬.** $G = (V, E)$가 그래프이고 $k$가 자연수이며 $c$가 $G$의 올바른 $k$-색칠이라 하자. $i, j \in \{1, \dots, k\}$이고 $i \ne j$이며 역상 $c^{-1}(\{i, j\})$가 공집합이 아닐 때,
$$
G^c_{i,j} = G\bigl[c^{-1}(\{i, j\})\bigr]
$$
를 $c$의 **$(i, j)$-부분그래프**라 하고, $G^c_{i,j}$의 연결 성분을 $c$의 **$(i, j)$-켐페 사슬**($(i, j)$-Kempe chain)이라 한다. $\{i, j\} = \{j, i\}$이므로 $G^c_{i,j} = G^c_{j,i}$이고, $(i, j)$-켐페 사슬과 $(j, i)$-켐페 사슬은 같은 것이다. $x \in c^{-1}(\{i, j\})$이면 $x$를 포함하는 $(i, j)$-켐페 사슬은 $[x]_{G^c_{i,j}}$이다.

**맞바꾸기.** 위와 같고 $K$가 $c$의 $(i, j)$-켐페 사슬일 때, 함수 $c' : V \to \{1, \dots, k\}$를 다음과 같이 정한다.

- $x \in K$이고 $c(x) = i$이면 $c'(x) = j$이다.
- $x \in K$이고 $c(x) = j$이면 $c'(x) = i$이다.
- $x \notin K$이면 $c'(x) = c(x)$이다.

$K \subseteq c^{-1}(\{i, j\})$이고 $i \ne j$이므로 $V$의 모든 점은 이 세 경우 가운데 정확히 하나에 든다. 이 $c'$을 $c$의 **$K$에서 $i$와 $j$를 맞바꾼 색칠**이라 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고, $k$는 자연수이며, $c$는 $G$의 올바른 $k$-색칠이다. (1)–(3)에서 $i, j \in \{1, \dots, k\}$, $i \ne j$, $c^{-1}(\{i, j\}) \ne \emptyset$이고 $H = G^c_{i,j}$이다.

1. (켐페 사슬)
   - (i) $c$의 $(i, j)$-켐페 사슬 전체의 집합은 $c^{-1}(\{i, j\})$의 분할이다.
   - (ii) $x \in V$이고 $c(x) = i$이면 $\Gamma_H(x) = \Gamma_G(x) \cap c^{-1}(\{j\})$이다. $c(x) = j$이면 $\Gamma_H(x) = \Gamma_G(x) \cap c^{-1}(\{i\})$이다.
   - (iii) $K$가 $c$의 $(i, j)$-켐페 사슬이고 $x \in K$, $y \in \Gamma_G(x)$, $c(y) \in \{i, j\}$이면 $y \in K$이다.
   - (iv) $x, y \in c^{-1}(\{i, j\})$일 때, $y \in [x]_H$인 것은 정확히 $G$에 $x$에서 $y$로 가는 경로로서 지나는 꼭짓점이 모두 $c^{-1}(\{i, j\})$에 있는 것이 있을 때이다.
2. (맞바꾼 색칠) $K$가 $c$의 $(i, j)$-켐페 사슬이고 $c'$이 $c$의 $K$에서 $i$와 $j$를 맞바꾼 색칠이라 하자.
   - (i) $c'$은 $G$의 올바른 $k$-색칠이다.
   - (ii) $x \notin K$이면 $c'(x) = c(x)$이고, $x \in K$이면 $c'(x) \in \{i, j\}$이고 $c'(x) \ne c(x)$이다.
   - (iii) $l \in \{1, \dots, k\} - \{i, j\}$이면 $c'^{-1}(\{l\}) = c^{-1}(\{l\})$이다. 또 $c'^{-1}(\{i, j\}) = c^{-1}(\{i, j\})$이다.
3. (맞바꾼 뒤의 켐페 사슬) (2)와 같으면 $G^{c'}_{i,j} = G^c_{i,j}$이고, $c'$의 $(i, j)$-켐페 사슬은 정확히 $c$의 $(i, j)$-켐페 사슬이다. 특히 $K$는 $c'$의 $(i, j)$-켐페 사슬이고, $c'$의 $K$에서 $i$와 $j$를 맞바꾼 색칠은 $c$이다.
4. (빠진 색으로 칠하기) $v \in V$, $V \ne \{v\}$이고 $d$가 $G - v$의 올바른 $k$-색칠이며 $l \in \{1, \dots, k\}$이고 $l \notin d(\Gamma_G(v))$라 하자($\Gamma_G(v) \subseteq V - \{v\}$이다). 그러면 $v$에서의 값이 $l$이고 $V - \{v\}$의 점에서의 값이 $d$의 값과 같은 함수 $V \to \{1, \dots, k\}$는 $G$의 올바른 $k$-색칠이다.
5. (한 꼭짓점 다시 칠하기) $u \in V$, $l \in \{1, \dots, k\}$이고 $l \notin c(\Gamma_G(u))$이면, $u$에서의 값이 $l$이고 $V - \{u\}$의 점에서의 값이 $c$의 값과 같은 함수 $V \to \{1, \dots, k\}$는 $G$의 올바른 $k$-색칠이다.
:::

:::english
Graphs, vertices, edges, adjacency and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; $G[S]$, $G - v$ and subgraphs are as in the entry on subgraphs; walks, paths and the vertices a walk passes through are as in the entry on walks and paths in a graph; being joined, components and $[v]_G$ are as in the entry on connected graphs and components of a graph. $k$-colorings, proper colorings and colors are as in the entry on vertex coloring and the chromatic number; images $c(A)$ and preimages $c^{-1}(B)$ are as in the entry on images and preimages; partitions are as in the entry on partitions.

**$(i, j)$-subgraphs and Kempe chains.** Let $G = (V, E)$ be a graph, $k$ a natural number and $c$ a proper $k$-coloring of $G$. If $i, j \in \{1, \dots, k\}$, $i \ne j$ and the preimage $c^{-1}(\{i, j\})$ is nonempty, then
$$
G^c_{i,j} = G\bigl[c^{-1}(\{i, j\})\bigr]
$$
is called the **$(i, j)$-subgraph** of $c$, and the components of $G^c_{i,j}$ are called the **$(i, j)$-Kempe chains** of $c$. Since $\{i, j\} = \{j, i\}$, we have $G^c_{i,j} = G^c_{j,i}$, and $(i, j)$-Kempe chains are the same as $(j, i)$-Kempe chains. If $x \in c^{-1}(\{i, j\})$, the $(i, j)$-Kempe chain containing $x$ is $[x]_{G^c_{i,j}}$.

**Swaps.** With the above, let $K$ be an $(i, j)$-Kempe chain of $c$. Define $c' : V \to \{1, \dots, k\}$ as follows.

- If $x \in K$ and $c(x) = i$, then $c'(x) = j$.
- If $x \in K$ and $c(x) = j$, then $c'(x) = i$.
- If $x \notin K$, then $c'(x) = c(x)$.

Since $K \subseteq c^{-1}(\{i, j\})$ and $i \ne j$, every point of $V$ falls under exactly one of the three cases. This $c'$ is called the coloring obtained from $c$ by **swapping $i$ and $j$ on $K$**.

The following hold. Below, $G = (V, E)$ is a graph, $k$ is a natural number and $c$ is a proper $k$-coloring of $G$. In (1)–(3), $i, j \in \{1, \dots, k\}$, $i \ne j$, $c^{-1}(\{i, j\}) \ne \emptyset$ and $H = G^c_{i,j}$.

1. (Kempe chains)
   - (i) The set of all $(i, j)$-Kempe chains of $c$ is a partition of $c^{-1}(\{i, j\})$.
   - (ii) If $x \in V$ and $c(x) = i$, then $\Gamma_H(x) = \Gamma_G(x) \cap c^{-1}(\{j\})$. If $c(x) = j$, then $\Gamma_H(x) = \Gamma_G(x) \cap c^{-1}(\{i\})$.
   - (iii) If $K$ is an $(i, j)$-Kempe chain of $c$, $x \in K$, $y \in \Gamma_G(x)$ and $c(y) \in \{i, j\}$, then $y \in K$.
   - (iv) For $x, y \in c^{-1}(\{i, j\})$, we have $y \in [x]_H$ exactly when $G$ has a path from $x$ to $y$ all of whose vertices lie in $c^{-1}(\{i, j\})$.
2. (The swapped coloring) Let $K$ be an $(i, j)$-Kempe chain of $c$ and $c'$ the coloring obtained from $c$ by swapping $i$ and $j$ on $K$.
   - (i) $c'$ is a proper $k$-coloring of $G$.
   - (ii) If $x \notin K$, then $c'(x) = c(x)$; if $x \in K$, then $c'(x) \in \{i, j\}$ and $c'(x) \ne c(x)$.
   - (iii) If $l \in \{1, \dots, k\} - \{i, j\}$, then $c'^{-1}(\{l\}) = c^{-1}(\{l\})$. Moreover $c'^{-1}(\{i, j\}) = c^{-1}(\{i, j\})$.
3. (Kempe chains after a swap) In the situation of (2), $G^{c'}_{i,j} = G^c_{i,j}$, and the $(i, j)$-Kempe chains of $c'$ are exactly those of $c$. In particular $K$ is an $(i, j)$-Kempe chain of $c'$, and swapping $i$ and $j$ on $K$ in $c'$ gives back $c$.
4. (Coloring with a missing color) Let $v \in V$ with $V \ne \{v\}$, let $d$ be a proper $k$-coloring of $G - v$, and let $l \in \{1, \dots, k\}$ with $l \notin d(\Gamma_G(v))$ (note $\Gamma_G(v) \subseteq V - \{v\}$). Then the function $V \to \{1, \dots, k\}$ taking the value $l$ at $v$ and agreeing with $d$ on $V - \{v\}$ is a proper $k$-coloring of $G$.
5. (Recoloring one vertex) If $u \in V$, $l \in \{1, \dots, k\}$ and $l \notin c(\Gamma_G(u))$, then the function $V \to \{1, \dots, k\}$ taking the value $l$ at $u$ and agreeing with $c$ on $V - \{u\}$ is a proper $k$-coloring of $G$.
:::

## 직관

색 $i$와 $j$만 보고 나머지 색의 꼭짓점은 지운 그림을 떠올려 봅시다. 남은 그래프는 몇 덩어리로 나뉘는데, 그 한 덩어리가 켐페 사슬입니다. 한 덩어리 안에서 두 색을 통째로 바꾸어도 문제가 생기지 않는 까닭은 둘입니다. 덩어리 안의 변은 $i$와 $j$를 잇는 변이므로 바꾼 뒤에도 두 끝의 색이 다릅니다. 덩어리의 꼭짓점에서 밖으로 나가는 변은, 다른 끝의 색이 $i$나 $j$였다면 그 끝도 같은 덩어리에 들었을 것이므로((1)의 (iii)), 다른 끝의 색이 $i$도 $j$도 아닙니다. 그래서 바꾼 뒤에도 두 끝의 색이 다릅니다.

이 둘째 까닭이 덩어리를 통째로 바꾸어야 하는 이유입니다. 덩어리의 일부에서만 바꾸면 바꾼 꼭짓점과 바꾸지 않은 꼭짓점 사이의 변에서 두 끝의 색이 같아질 수 있습니다(반례 '켐페 사슬의 일부에서만 맞바꾼 경우'). 맞바꾸기는 $i$와 $j$로 칠한 꼭짓점의 집합을 바꾸지 않으므로 $(i, j)$-부분그래프와 그 켐페 사슬은 그대로이지만((3)), 다른 두 색의 켐페 사슬은 바뀔 수 있습니다(반례 '다른 두 색의 켐페 사슬').

## 증명

:::idea
(1)은 $(i, j)$-부분그래프의 연결 성분과 유도 부분그래프의 이웃 집합에 관한 사실을 옮겨 적은 것이다. (2)는 변을 두 끝이 사슬의 안에 있는가로 세 경우로 나누고, 두 끝이 안과 밖에 하나씩 있으면 밖의 끝의 색이 $i$도 $j$도 아니라는 것을 (1)의 (iii)으로 보인다. (4)와 (5)는 새로 칠한 꼭짓점에 붙은 변과 그렇지 않은 변을 나누어 본다.
:::

:::hint
(2)의 (i)에서 변 $\{x, y\}$의 $x$만 $K$에 있다고 합시다. $c(y)$가 $i$나 $j$이면 (1)의 (iii)이 무엇을 말하는지 보십시오.
:::

:::hint
(3)에서 $c'^{-1}(\{i, j\}) = c^{-1}(\{i, j\})$이면 두 $(i, j)$-부분그래프는 같은 집합이 유도하는 부분그래프입니다.
:::

:::proof
이 증명에서 "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을 뜻한다. $S = c^{-1}(\{i, j\})$로 두면 $H = G[S]$이고 $H$의 꼭짓점 집합은 $S$이다. $c$가 올바르므로 $\{x, y\} \in E$이면 $c(x) \ne c(y)$이다.

**(1)의 증명.** (i): 성분의 (2)에 의해 $H$의 연결 성분 전체의 집합 $\mathcal{C}_H$는 $H$의 꼭짓점 집합 $S$의 분할이다.

(ii): $c(x) = i$라 하자. 그러면 $x \in S$이고, 부분그래프의 (4)의 (ii)에 의해 $\Gamma_H(x) = \Gamma_G(x) \cap S$이다. $y \in \Gamma_G(x)$이면 $\{x, y\} \in E$이므로 $c(y) \ne c(x) = i$이고, 따라서 $y \in S$인 것은 정확히 $c(y) = j$일 때이다. 그러므로 $\Gamma_G(x) \cap S = \Gamma_G(x) \cap c^{-1}(\{j\})$이다. $c(x) = j$인 경우는 $i$와 $j$를 바꾸어 같다.

(iii): $K$는 $\mathcal{C}_H$의 원소이고 $x \in K$이므로, 성분의 (2)에 의해 $K = [x]_H$이다($x \in [x]_H$이고 $\mathcal{C}_H$는 분할이다). $c(y) \in \{i, j\}$이므로 $y \in S$이고, 부분그래프의 (4)의 (ii)에 의해 $y \in \Gamma_G(x) \cap S = \Gamma_H(x)$이다. 성분의 (3)의 (i)에 의해 $\Gamma_H(x) \subseteq [x]_H = K$이므로 $y \in K$이다.

(iv): $y \in [x]_H$이면 $x$와 $y$는 $H$에서 이어져 있으므로, 연결 성분의 정의와 걸음의 (3)에 의해 $H$에 $x$에서 $y$로 가는 경로 $p$가 있다. 걸음의 (5)의 (i)에 의해 $p$는 $G$의 경로이고, $p$가 지나는 꼭짓점은 $H$의 꼭짓점이므로 모두 $S$에 있다. 거꾸로 $G$의 $x$에서 $y$로 가는 경로 $p$가 지나는 꼭짓점이 모두 $S$에 있으면, 걸음의 (5)의 (i)에 의해 $p$는 $G[S] = H$의 걸음이므로 $x$와 $y$는 $H$에서 이어져 있고 $y \in [x]_H$이다.

**(2)의 증명.** (ii): $x \notin K$이면 정의에 의해 $c'(x) = c(x)$이다. $x \in K$이면 $c(x) \in \{i, j\}$이고, $c(x) = i$이면 $c'(x) = j \ne i$, $c(x) = j$이면 $c'(x) = i \ne j$이다.

(i): $c'$이 $V$에서 $\{1, \dots, k\}$로의 함수라는 것은 정의에서 바로 나온다. $\{x, y\} \in E$라 하고 $c'(x) \ne c'(y)$임을 보이자.

- $x \notin K$이고 $y \notin K$이면 $c'(x) = c(x) \ne c(y) = c'(y)$이다.
- $x \in K$이고 $y \in K$이면 $c(x)$와 $c(y)$는 $\{i, j\}$의 서로 다른 원소이므로, 하나는 $i$이고 다른 하나는 $j$이다. 맞바꾼 뒤에도 하나는 $j$이고 다른 하나는 $i$이므로 $c'(x) \ne c'(y)$이다.
- $x \in K$이고 $y \notin K$이면, $y \in \Gamma_G(x)$이므로 (1)의 (iii)에 의해 $c(y) \in \{i, j\}$일 수 없다. 따라서 $c'(y) = c(y) \notin \{i, j\}$이고, (ii)에 의해 $c'(x) \in \{i, j\}$이므로 $c'(x) \ne c'(y)$이다. $x \notin K$이고 $y \in K$인 경우는 $x$와 $y$를 바꾸어 같다.

(iii): $l \notin \{i, j\}$라 하자. $c'(x) = l$이면 (ii)에 의해 $x \notin K$이고 $c(x) = c'(x) = l$이다. 거꾸로 $c(x) = l$이면 $x \notin S$이고 $K \subseteq S$이므로 $x \notin K$이며 $c'(x) = c(x) = l$이다. 따라서 $c'^{-1}(\{l\}) = c^{-1}(\{l\})$이다. 또 $x \in K$이면 $x \in S$이고 (ii)에 의해 $c'(x) \in \{i, j\}$이며, $x \notin K$이면 $c'(x) = c(x)$이므로 $c'(x) \in \{i, j\}$인 것은 정확히 $c(x) \in \{i, j\}$일 때이다. 따라서 $c'^{-1}(\{i, j\}) = c^{-1}(\{i, j\})$이다.

**(3)의 증명.** (2)의 (i)에 의해 $c'$은 올바른 $k$-색칠이고, (2)의 (iii)에 의해 $c'^{-1}(\{i, j\}) = S$는 공집합이 아니므로 $G^{c'}_{i,j}$가 정해지며 $G^{c'}_{i,j} = G[S] = G^c_{i,j}$이다. 두 그래프가 같으므로 연결 성분도 같고, 따라서 $c'$의 $(i, j)$-켐페 사슬은 정확히 $c$의 $(i, j)$-켐페 사슬이다. 특히 $K$는 $c'$의 $(i, j)$-켐페 사슬이다. $c''$을 $c'$의 $K$에서 $i$와 $j$를 맞바꾼 색칠이라 하자. $x \notin K$이면 $c''(x) = c'(x) = c(x)$이다. $x \in K$이면 (2)의 (ii)에 의해 $c(x)$와 $c'(x)$는 $\{i, j\}$의 서로 다른 원소이다. $c'(x) = i$이면 $c(x) = j$이고 $c''(x) = j = c(x)$이며, $c'(x) = j$이면 $c(x) = i$이고 $c''(x) = i = c(x)$이다. 따라서 $c'' = c$이다.

**(4)의 증명.** 그 함수를 $\bar{d}$라 하자. $\{x, y\} \in E$라 하자. $v \notin \{x, y\}$이면 부분그래프의 (6)에 의해 $\{x, y\}$는 $G - v$의 변이므로 $\bar{d}(x) = d(x) \ne d(y) = \bar{d}(y)$이다. $v \in \{x, y\}$이면, 필요하면 $x$와 $y$를 바꾸어 $x = v$라 해도 된다. 그러면 $y \in \Gamma_G(v)$이고 [[graph|그래프]]의 (2)의 (i)에 의해 $y \ne v$이므로 $\bar{d}(y) = d(y) \in d(\Gamma_G(v))$이다. $l \notin d(\Gamma_G(v))$이므로 $\bar{d}(x) = l \ne \bar{d}(y)$이다.

**(5)의 증명.** 그 함수를 $\bar{c}$라 하자. $\{x, y\} \in E$라 하자. $u \notin \{x, y\}$이면 $\bar{c}(x) = c(x) \ne c(y) = \bar{c}(y)$이다. $u \in \{x, y\}$이면 필요하면 $x$와 $y$를 바꾸어 $x = u$라 해도 되고, $y \in \Gamma_G(u)$, $y \ne u$이므로 $\bar{c}(y) = c(y) \in c(\Gamma_G(u))$이다. $l \notin c(\Gamma_G(u))$이므로 $\bar{c}(x) = l \ne \bar{c}(y)$이다.
:::

## 예시와 반례

:::example[경로 위의 켐페 사슬]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$인 그래프 $G$와, 꼭짓점 $1, \dots, 5$에 차례로 색 $1, 2, 1, 3, 1$을 주는 올바른 $3$-색칠 $c$를 봅시다.

- $c^{-1}(\{1, 2\}) = \{1, 2, 3, 5\}$이고 $G^c_{1,2}$의 변은 $\{1, 2\}$, $\{2, 3\}$입니다. $(1, 2)$-켐페 사슬은 $\{1, 2, 3\}$과 $\{5\}$입니다.
- $\{1, 2, 3\}$에서 $1$과 $2$를 맞바꾸면 색이 차례로 $2, 1, 2, 3, 1$인 색칠이 되고, 네 변의 두 끝의 색이 모두 다릅니다. 색 $3$인 꼭짓점은 여전히 $4$뿐입니다((2)의 (iii)).
- $c^{-1}(\{1, 3\}) = \{1, 3, 4, 5\}$이고 $(1, 3)$-켐페 사슬은 $\{1\}$과 $\{3, 4, 5\}$입니다. $\{3, 4, 5\}$에서 $1$과 $3$을 맞바꾸면 색이 차례로 $1, 2, 3, 1, 3$인 올바른 색칠이 됩니다.
:::

:::counterexample[켐페 사슬의 일부에서만 맞바꾼 경우]
앞의 예 '경로 위의 켐페 사슬'의 $c$에서 $(1, 2)$-켐페 사슬 $\{1, 2, 3\}$ 가운데 꼭짓점 $1$의 색만 $2$로 바꾸면 색이 차례로 $2, 2, 1, 3, 1$이 되어 변 $\{1, 2\}$의 두 끝의 색이 같습니다. $\{1\}$은 $(1, 2)$-부분그래프의 연결 성분이 아니고, 꼭짓점 $1$의 이웃 $2$의 색이 $2$여서 (1)의 (iii)이 말하는 "사슬 밖으로 나가는 변의 다른 끝의 색은 $i$도 $j$도 아니다"가 $\{1\}$에서는 성립하지 않습니다.
:::

:::counterexample[다른 두 색의 켐페 사슬]
(3)은 맞바꾼 두 색 $i$, $j$의 켐페 사슬에 대한 진술입니다. 앞의 예 '경로 위의 켐페 사슬'의 $c$에서 $\{1, 2, 3\}$에서 $1$과 $2$를 맞바꾼 색칠 $c'$(색이 차례로 $2, 1, 2, 3, 1$)을 봅시다. $c'^{-1}(\{1, 3\}) = \{2, 4, 5\}$이고 $c'$의 $(1, 3)$-켐페 사슬은 $\{2\}$와 $\{4, 5\}$입니다. $c$의 $(1, 3)$-켐페 사슬은 $\{1\}$과 $\{3, 4, 5\}$였으므로, 색 $1$과 $3$의 켐페 사슬은 바뀌었습니다.
:::

## 확인 질문

:::check[완전그래프 $K_3$의 꼭짓점 $1, 2, 3$에 차례로 색 $1, 2, 3$을 준 올바른 $3$-색칠에서 $(1, 2)$-켐페 사슬과 그것에서 맞바꾼 색칠은?]
$c^{-1}(\{1, 2\}) = \{1, 2\}$이고 $G^c_{1,2}$는 변 $\{1, 2\}$ 하나를 가지므로 $(1, 2)$-켐페 사슬은 $\{1, 2\}$ 하나뿐입니다. 거기서 $1$과 $2$를 맞바꾸면 꼭짓점 $1, 2, 3$의 색이 차례로 $2, 1, 3$이 되고, 이것도 올바른 색칠입니다. 꼭짓점 $3$은 사슬 밖이고 색 $3$은 $\{1, 2\}$에 들지 않으므로 그대로입니다.
:::

:::check[(4)에서 $l \notin d(\Gamma_G(v))$라는 가정을 빼면 어떻게 되는가?]
$K_2$, 곧 꼭짓점 $1, 2$와 변 $\{1, 2\}$인 그래프에서 $v = 1$이라 하면 $G - v$는 꼭짓점이 $2$ 하나인 그래프이고, $d(2) = 1$은 그 올바른 $1$-색칠입니다. $d(\Gamma_G(1)) = \{1\}$이므로 $l = 1$은 가정을 만족하지 않고, $1$에 색 $1$을 주면 변 $\{1, 2\}$의 두 끝의 색이 같아집니다. 가정은 $v$에 붙은 변에서 색이 겹치지 않게 하는 데 쓰입니다.
:::
