---
title: 생성나무와 두 조각 숲의 무게
title_en: Weights of Spanning Trees and Two-Component Forests
aliases: [생성나무의 무게, 무게에 비례하는 무작위 생성나무, 두 조각 숲, 무작위 생성나무, weighted spanning tree, random spanning tree, two-component spanning forest]
kind: definition
field: combinatorics
msc: ["05C05", "05C22", "60C05"]
level: undergrad
summary: 유한한 연결 회로망의 생성나무마다 변의 전도도를 곱한 수를 무게로 주고, 무게에 비례하는 확률로 고른 무작위 생성나무를 정의한다. 두 점을 서로 다른 조각에 두는 두 조각 숲에도 같은 무게를 주고, 생성나무에서 두 점을 잇는 경로 위의 변 하나를 지우는 것과 숲에 변 하나를 더하는 것이 서로 거꾸로임을 증명한다.
requires: [weighted-network, graph, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, unique-paths-in-a-tree, spanning-tree, edges-of-a-tree, finite-set, subset-of-finite-set, number-of-elements-is-unique, number-of-functions, injective-surjective-bijective, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, ring-examples, product-over-a-finite-set-in-a-commutative-ring, discrete-probability-space, uniform-distribution, expectation]
sources:
  - ref: cibulka-et-al-rayleigh-monotonicity
    loc: "첫 문단 (p.1), Theorem 1 앞의 X(G; e, f) 의 정의 (p.2)"
    checked: original
    note: "출처 p.1 은 양수 전도도가 붙은 연결 그래프에서 생성나무의 변의 전도도를 곱해 모든 생성나무에 대해 더한 것을 'tree-generating polynomial' 이라 하고 T(G; y) 로 쓴다. 이 항목의 W_c 이다. 출처의 그래프는 고리와 겹친 변을 허락하고, 이 항목의 고리는 G_c 의 변이 아니어서 생성나무에 들지 않는다. p.2 는 서로 다른 두 변 e, f 를 하나씩 더하면 모두 생성나무가 되는 숲 F 의 집합을 X(G; e, f) 로 쓴다. 이런 F 는 e 의 두 끝을 가르는 두 조각 숲이면서 f 의 두 끝도 가르는 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.19.1 Definitions, 첫 문단 (p.278), Definition 5.19.1 (c) (p.279); 5.4절의 Example 5.4.4 (p.167–168)"
    checked: original
    note: "출처는 방향 다중그래프의 화살마다 가환환의 원소를 무게로 주고, 부분 방향 그래프의 무게를 그 화살의 무게의 곱으로 정한다. 이 항목의 w(H) 는 방향이 없는 그래프에서 같은 것을 한 것이다. 무게가 모두 1 이면 무게의 합이 개수가 된다는 말은 같은 절의 첫 문단(p.278)에 있다. Example 5.4.4 는 꼭짓점 n개인 사이클 그래프에서 변을 하나 지운 것들이 생성나무 전체라는 것이고, 예시 '둘러선 네 점의 두 조각 숲'의 생성나무 네 개가 n = 4 인 경우이다."
  - ref: kozdron-richards-stroock-wilson-algorithm
    loc: "1. Introduction (p.1–2)"
    checked: original
    note: "출처는 고리가 없는 그래프에서 생성나무 하나하나의 확률이 모두 같은 경우만 다룬다. (2)의 끝 문장의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 전도도, 고리, 단순 경로, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, 그래프 $G_c = (V, E_c)$는 그 (5)의 (ii)의 것이다. $E_c$의 원소는 $x \ne y$이고 $c(x, y) > 0$인 집합 $\{x, y\}$이다. 고리는 $G_c$의 변이 아니다. 생성 부분그래프, $H - e$, $H + e$는 [[subgraph|부분그래프]], 그래프의 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 이어져 있다와 $[x]_H$, $\mathcal{C}_H$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 숲과 나무는 [[tree|나무와 숲]], 생성나무는 [[spanning-tree|생성나무]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 유한집합 위의 곱 $\prod$는 실수의 환([[ring-examples|환의 예]]의 2)에서 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. 공집합 위의 곱은 $1$이다.

$(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자. $V$가 한 점이어도 된다.

**무게.** $e = \{x, y\} \in E_c$이면 $c(e) = c(x, y)$로 쓴다. $H = (V, E_H)$가 $G_c$의 생성 부분그래프일 때
$$
w(H) = \prod_{e \in E_H} c(e)
$$
를 $H$의 **무게**(weight)라 한다.

**생성나무.** $G_c$의 생성나무 전체의 집합을 $\mathsf{ST}_c$로 쓰고
$$
\mathrm{W}_c = \sum_{T \in \mathsf{ST}_c} w(T)
$$
로 쓴다. 아래 (1)에 의해 $\mathsf{ST}_c$는 유한집합이고 $\mathrm{W}_c > 0$이다. $T \in \mathsf{ST}_c$에서의 값이 $w(T) / \mathrm{W}_c$인 함수를 확률 질량 함수로 하는 [[discrete-probability-space|이산 확률공간]]을 $(V, c)$의 **무게에 비례하는 무작위 생성나무**(random spanning tree weighted by $c$)라 한다. 그 확률을 $\mathrm{P}_c$, [[expectation|기댓값]]을 $\mathbb{E}_c$로 쓴다.

**두 조각 숲.** $a, b \in V$라 하자. $G_c$의 생성 부분그래프 $H$가 숲이고 $|\mathcal{C}_H| = 2$이며 $a$와 $b$가 $H$에서 이어져 있지 않을 때, $H$를 $a$**와** $b$**를 가르는 두 조각 숲**(two-component forest separating $a$ and $b$)이라 한다. 이런 $H$ 전체의 집합을 $\mathsf{F}(a, b)$로 쓰고
$$
\mathrm{W}_c(a, b) = \sum_{H \in \mathsf{F}(a, b)} w(H)
$$
로 쓴다. $H \in \mathsf{F}(a, b)$이면 $\mathcal{C}_H = \{[a]_H, [b]_H\}$이므로 $V$의 모든 점은 $[a]_H$와 $[b]_H$ 가운데 꼭 하나에 든다. $x \in [a]_H$이면 $x$가 $H$에서 $a$ **쪽**에 있다고 하고, $x \in [b]_H$이면 $b$ **쪽**에 있다고 한다. 생성나무 항목의 "생성 숲"은 연결 성분이 원래 그래프의 것과 같은 숲이어서, 두 조각 숲은 $G_c$의 생성 숲이 아니다.

**경로가 건너는 변.** $T \in \mathsf{ST}_c$이고 $a, b \in V$이면 $T$에 $a$에서 $b$로 가는 경로가 꼭 하나 있다([[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)). 이 경로를 $p$, 그 길이를 $k$라 하자. $p(h - 1) = x$이고 $p(h) = y$인 $1 \le h \le k$가 있을 때 이 경로가 $x$**에서** $y$**로 건넌다**고 한다.

다음이 성립한다. 아래에서 $a, b, x, y \in V$이다.

1. (유한하고 양수이다)
   - (i) $\mathsf{ST}_c$는 공집합이 아닌 유한집합이고, 그 원소의 변은 $|V| - 1$개이며 무게는 양수이다. $\mathrm{W}_c > 0$이다. $V$가 한 점이면 $\mathsf{ST}_c$의 원소는 변이 없는 그래프 하나이고 $\mathrm{W}_c = 1$이다.
   - (ii) $\mathsf{F}(a, b)$는 유한집합이고, 그 원소의 변은 $|V| - 2$개이며 무게는 양수이다. $\mathsf{F}(b, a) = \mathsf{F}(a, b)$이다. $a \ne b$이면 $\mathrm{W}_c(a, b) > 0$이고, $a = b$이면 $\mathsf{F}(a, a) = \emptyset$, $\mathrm{W}_c(a, a) = 0$이다.
2. (균등할 때) $\mathrm{P}_c$가 $\mathsf{ST}_c$ 위의 [[uniform-distribution|균등 분포]]의 확률인 것은 정확히 모든 생성나무의 무게가 같을 때이다. 특히 $E_c$의 모든 변의 전도도가 같으면 그렇다. 전도도가 모두 $1$이면 $\mathrm{W}_c$는 $G_c$의 생성나무의 개수이다.
3. (고리와 상수배)
   - (i) $(V, c')$이 회로망이고 $x \ne y$인 모든 $x$, $y$에서 $c'(x, y) = c(x, y)$이면, $(V, c')$은 연결 회로망이고 두 회로망에서 생성나무와 두 조각 숲, 그 무게가 모두 같다.
   - (ii) $\kappa$가 양의 실수이면 회로망 $(V, \kappa c)$의 생성나무와 두 조각 숲은 $(V, c)$의 것과 같고, $\mathrm{W}_{\kappa c} = \kappa^{|V| - 1}\, \mathrm{W}_c$이며 $\mathrm{P}_{\kappa c} = \mathrm{P}_c$이다. $a \ne b$이면 $\mathrm{W}_{\kappa c}(a, b) = \kappa^{|V| - 2}\, \mathrm{W}_c(a, b)$이다.
4. (변 하나를 빼고 더하기) $e = \{x, y\} \in E_c$라 하자.
   - (i) $T \in \mathsf{ST}_c$이고 $a$에서 $b$로 가는 $T$의 경로가 $x$에서 $y$로 건너면, $T - e \in \mathsf{F}(a, b)$이고 $T - e$에서 $x$는 $a$ 쪽, $y$는 $b$ 쪽에 있다.
   - (ii) $H \in \mathsf{F}(a, b)$이고 $H$에서 $x$가 $a$ 쪽, $y$가 $b$ 쪽에 있으면, $e$는 $H$의 변이 아니고 $H + e \in \mathsf{ST}_c$이며 $a$에서 $b$로 가는 $H + e$의 경로는 $x$에서 $y$로 건넌다.
   - (iii) $T$를 $T - e$로 보내는 함수는 (i)의 $T$ 전체의 집합에서 (ii)의 $H$ 전체의 집합으로의 전단사이고, 그 역은 $H$를 $H + e$로 보내는 함수이다. $w(T) = c(x, y)\, w(T - e)$이고, 따라서 (i)의 $T$ 전체에 걸친 $w(T)$의 합은 (ii)의 $H$ 전체에 걸친 $w(H)$의 합의 $c(x, y)$배이다.
   - (iv) $e$를 변으로 갖는 $T \in \mathsf{ST}_c$ 전체에 걸친 $w(T)$의 합은 $c(x, y)\, \mathrm{W}_c(x, y)$이다.
5. (점의 이름 바꾸기) $\varphi : V \to V'$과 $(V', c')$이 회로망과 전도도의 (6)의 것, 곧 $\varphi$가 전단사이고 $c'(\varphi(x), \varphi(y)) = c(x, y)$이면 $\mathrm{W}_{c'} = \mathrm{W}_c$이고 $\mathrm{W}_{c'}(\varphi(a), \varphi(b)) = \mathrm{W}_c(a, b)$이다.
:::

:::english
Networks, conductances, loops, simple paths, connected networks and the graph $G_c = (V, E_c)$ are as in the item on networks. The elements of $E_c$ are the sets $\{x, y\}$ with $x \ne y$ and $c(x, y) > 0$; loops are not edges of $G_c$. Spanning subgraphs, $H - e$, $H + e$, paths, the components $[x]_H$ and their set $\mathcal{C}_H$, forests, trees and spanning trees are as in the items on graphs. Sums and products are over finite sets, and the product over the empty set is $1$.

Let $(V, c)$ be a connected network with $V$ finite; $V$ may be a single point.

**Weight.** For $e = \{x, y\} \in E_c$ write $c(e) = c(x, y)$. The **weight** of a spanning subgraph $H = (V, E_H)$ of $G_c$ is $w(H) = \prod_{e \in E_H} c(e)$.

**Spanning trees.** Write $\mathsf{ST}_c$ for the set of spanning trees of $G_c$ and $\mathrm{W}_c = \sum_{T \in \mathsf{ST}_c} w(T)$. By (1), $\mathsf{ST}_c$ is finite and $\mathrm{W}_c > 0$. The discrete probability space on $\mathsf{ST}_c$ whose mass function is $w(T) / \mathrm{W}_c$ is called the **random spanning tree weighted by $c$**; its probability and expectation are written $\mathrm{P}_c$ and $\mathbb{E}_c$.

**Two-component forests.** Let $a, b \in V$. A spanning subgraph $H$ of $G_c$ is a **two-component forest separating $a$ and $b$** if it is a forest, $|\mathcal{C}_H| = 2$, and $a$, $b$ are not joined in $H$. Write $\mathsf{F}(a, b)$ for the set of these $H$ and $\mathrm{W}_c(a, b) = \sum_{H \in \mathsf{F}(a, b)} w(H)$. For $H \in \mathsf{F}(a, b)$ we have $\mathcal{C}_H = \{[a]_H, [b]_H\}$, so every point lies in exactly one of $[a]_H$ and $[b]_H$; we say that it is on the $a$ **side** or on the $b$ **side** of $H$. A "spanning forest" in the item on spanning trees has the same components as the original graph, so a two-component forest is not a spanning forest of $G_c$ in that sense.

**Edges crossed by a path.** For $T \in \mathsf{ST}_c$ and $a, b \in V$ there is exactly one path $p$ from $a$ to $b$ in $T$; let $k$ be its length. We say that this path **crosses from $x$ to $y$** if $p(h - 1) = x$ and $p(h) = y$ for some $1 \le h \le k$.

The following hold for $a, b, x, y \in V$.

1. (Finite and positive)
   - (i) $\mathsf{ST}_c$ is a nonempty finite set, and each of its elements has $|V| - 1$ edges and positive weight. We have $\mathrm{W}_c > 0$. If $V$ is a single point, the only element of $\mathsf{ST}_c$ is the graph without edges, and $\mathrm{W}_c = 1$.
   - (ii) $\mathsf{F}(a, b)$ is finite, and each of its elements has $|V| - 2$ edges and positive weight. We have $\mathsf{F}(b, a) = \mathsf{F}(a, b)$. If $a \ne b$ then $\mathrm{W}_c(a, b) > 0$; if $a = b$ then $\mathsf{F}(a, a) = \emptyset$ and $\mathrm{W}_c(a, a) = 0$.
2. (The uniform case) $\mathrm{P}_c$ is the probability of the uniform distribution on $\mathsf{ST}_c$ if and only if all spanning trees have the same weight. This is so in particular when all edges in $E_c$ have the same conductance. If all these conductances are $1$, then $\mathrm{W}_c$ is the number of spanning trees of $G_c$.
3. (Loops and multiples)
   - (i) If $(V, c')$ is a network with $c'(x, y) = c(x, y)$ for all $x \ne y$, then $(V, c')$ is connected, and the two networks have the same spanning trees and two-component forests, with the same weights.
   - (ii) If $\kappa$ is a positive real number, the network $(V, \kappa c)$ has the same spanning trees and two-component forests as $(V, c)$, $\mathrm{W}_{\kappa c} = \kappa^{|V| - 1}\, \mathrm{W}_c$ and $\mathrm{P}_{\kappa c} = \mathrm{P}_c$. If $a \ne b$ then $\mathrm{W}_{\kappa c}(a, b) = \kappa^{|V| - 2}\, \mathrm{W}_c(a, b)$.
4. (Removing and adding one edge) Let $e = \{x, y\} \in E_c$.
   - (i) If $T \in \mathsf{ST}_c$ and the path of $T$ from $a$ to $b$ crosses from $x$ to $y$, then $T - e \in \mathsf{F}(a, b)$, and in $T - e$ the point $x$ is on the $a$ side and $y$ is on the $b$ side.
   - (ii) If $H \in \mathsf{F}(a, b)$, $x$ is on the $a$ side and $y$ is on the $b$ side of $H$, then $e$ is not an edge of $H$, $H + e \in \mathsf{ST}_c$, and the path of $H + e$ from $a$ to $b$ crosses from $x$ to $y$.
   - (iii) The map $T \to T - e$ is a bijection from the set of all $T$ as in (i) to the set of all $H$ as in (ii), with inverse $H \to H + e$. We have $w(T) = c(x, y)\, w(T - e)$, so the sum of $w(T)$ over all $T$ as in (i) is $c(x, y)$ times the sum of $w(H)$ over all $H$ as in (ii).
   - (iv) The sum of $w(T)$ over all $T \in \mathsf{ST}_c$ that have $e$ as an edge is $c(x, y)\, \mathrm{W}_c(x, y)$.
5. (Renaming the points) If $\varphi : V \to V'$ is a bijection and $(V', c')$ is the network with $c'(\varphi(x), \varphi(y)) = c(x, y)$, then $\mathrm{W}_{c'} = \mathrm{W}_c$ and $\mathrm{W}_{c'}(\varphi(a), \varphi(b)) = \mathrm{W}_c(a, b)$.
:::

## 직관

생성나무는 모든 점을 잇는 데 꼭 필요한 만큼의 변만 남긴 것입니다. 회로망에서는 변마다 전도도가 다르므로 나무도 모두 똑같이 다루지 않고, 전도도를 곱한 무게에 비례하는 확률로 고릅니다. 어떤 변의 전도도를 두 배로 하면 그 변을 쓰는 나무의 무게가 모두 두 배가 됩니다. 전도도가 모두 $1$이면 나무마다 무게가 $1$이고, 고르는 확률은 균등합니다.

두 조각 숲은 나무에서 변 하나가 빠진 모양입니다. 두 점 $a$와 $b$를 잇는 경로 위의 변을 하나 지우면 나무는 두 조각으로 갈라지고, $a$와 $b$는 서로 다른 조각에 남습니다. 거꾸로 두 조각을 잇는 변을 하나 더하면 다시 나무가 되고, 새 변은 $a$에서 $b$로 가는 길 위에 놓입니다. (4)가 이 대응입니다. 건너는 방향까지 맞추어 적은 까닭은 전류가 방향을 가진 양이기 때문입니다. 나무를 세는 일과 숲을 세는 일을 전도도 하나를 사이에 두고 바꿀 수 있어서, 전류의 식 $c(x, y)(v(x) - v(y))$에 있는 전도도가 여기서 나옵니다.

고리는 생성나무에 들어가지 못합니다. 나무는 서로 다른 점을 잇는 변으로만 되어 있기 때문입니다.

## 성질의 증명

:::idea
(4)는 나무의 변 하나를 지우면 연결 성분이 꼭 둘로 갈라지고, 숲의 두 연결 성분 사이에 변을 더하면 하나로 합쳐진다는 그래프의 사실에 경로가 어느 쪽에 남는지를 더한 것이다. 나머지는 유한집합 위의 곱과 합의 성질이다.
:::

:::proof
이 증명에서 "곱의 (n)"은 가환환 값의 유한집합 위의 곱의 (n)을, "합의 (n)"은 유한집합 위의 합의 (n)을 뜻한다. 실수의 환은 정역이고 양수의 곱은 양수이므로, 원소의 개수에 대한 [[mathematical-induction|수학적 귀납법]]과 곱의 (1)의 (ii), (6)의 (iii)에 의해 값이 모두 양수인 함수의 유한집합 위의 곱은 양수이다. 따라서 무게는 모두 양수이다. $(V, c)$가 연결 회로망이므로 $G_c$는 연결 그래프이다(회로망과 전도도의 (5)의 (ii)).

$H \in \mathsf{F}(a, b)$이면 $[a]_H \ne [b]_H$이고 $|\mathcal{C}_H| = 2$이므로 $\mathcal{C}_H = \{[a]_H, [b]_H\}$이다. $\mathcal{C}_H$는 $V$의 분할이므로(연결 그래프와 그래프의 연결 성분의 (2)) 모든 점은 둘 가운데 꼭 하나에 든다.

**(4)의 증명.** (i) $p$를 $a$에서 $b$로 가는 $T$의 경로, $k$를 그 길이라 하고 $p(h - 1) = x$, $p(h) = y$라 하자. $e$는 $T$의 변이다. 나무와 숲의 (5)에 의해 $\mathcal{C}_{T - e} = \{[x]_{T - e}, [y]_{T - e}\}$이고 두 연결 성분은 다르다. 같은 항목의 (2)에 의해 $T - e$는 숲이다. $p$가 지나는 변 $\{p(i - 1), p(i)\}$ ($1 \le i \le k$)는 서로 다르므로(그래프의 걸음과 경로의 (4)) $i \ne h$이면 $e$가 아니다. 따라서 $p$의 $0$부터 $h - 1$까지의 부분과 $h$부터 $k$까지의 부분은 $T - e$의 걸음이고(같은 항목의 (2)의 (iii), (5)의 (i)), $a \in [x]_{T-e}$, $b \in [y]_{T - e}$이다. 그러므로 $[a]_{T - e} = [x]_{T - e} \ne [y]_{T - e} = [b]_{T - e}$이고, $T - e \in \mathsf{F}(a, b)$이며 $x$는 $a$ 쪽, $y$는 $b$ 쪽에 있다.

(ii) $[x]_H = [a]_H \ne [b]_H = [y]_H$이므로 $x$와 $y$는 $H$에서 이어져 있지 않고, $e$는 $H$의 변이 아니다. $e \in E_c$이므로 $H + e$는 $G_c$의 생성 부분그래프이다. 나무와 숲의 (6)에 의해 $H + e$는 숲이고, 연결 그래프와 그래프의 연결 성분의 (7)의 (iii)에 의해 $|\mathcal{C}_{H + e}| = 2 - 1 = 1$이다. 같은 항목의 (5)에 의해 $H + e$는 연결 그래프이고, 따라서 생성나무이다. $H$에서 $a$에서 $x$로 가는 경로를 $p_1$, $y$에서 $b$로 가는 경로를 $p_2$라 하자. $p_1$이 지나는 점은 $[a]_H$에, $p_2$가 지나는 점은 $[b]_H$에 있으므로 두 경로가 함께 지나는 점은 없다. 그러므로 $p_1$, $x$에서 $y$로 가는 길이 $1$인 걸음, $p_2$를 이은 걸음은 단사이고, $a$에서 $b$로 가는 $H + e$의 경로이다. 이런 경로는 하나뿐이고, 이것은 $x$에서 $y$로 건넌다.

(iii) (i)과 (ii)에 의해 두 함수가 정해지고, $(T - e) + e = T$, $(H + e) - e = H$이므로([[subgraph|부분그래프]]의 (2)의 (ii)) 서로 역이다. $T$의 변 집합은 $T - e$의 변 집합에 $e$를 더한 것이므로 곱의 (6)의 (iii)에 의해 $w(T) = w(T - e)\, c(e)$이다. 합의 (3)과 (4)의 (i)로 더한다.

(iv) $a = x$, $b = y$로 (iii)을 쓴다. $e$가 $T$의 변이면 $x$에서 $y$로 가는 길이 $1$인 걸음은 $T$의 경로이므로 $x$에서 $y$로 가는 $T$의 하나뿐인 경로이고, 이것은 $x$에서 $y$로 건넌다. 거꾸로 $x$에서 $y$로 건너는 경로는 $e$를 지나므로 $e$는 $T$의 변이다. 또 $H \in \mathsf{F}(x, y)$에서 $x$는 늘 $x$ 쪽에, $y$는 늘 $y$ 쪽에 있다.

**(1)의 증명.** (i) $E_c$는 유한집합이고 $G_c$의 생성 부분그래프는 변 집합으로 정해지므로, 생성 부분그래프 전체의 집합은 유한집합이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]], [[subset-of-finite-set|유한집합의 부분집합]]의 1). [[spanning-tree|생성나무]]의 (1)에 의해 $\mathsf{ST}_c \ne \emptyset$이고, 그 (3)에 의해 생성나무의 변은 $|V| - 1$개이다. $\mathrm{W}_c$는 공집합이 아닌 유한집합에서 더한 양수의 합이므로 양수이다(합의 (5)의 (iii)). $V$가 한 점이면 $E_c = \emptyset$이고 꼭짓점이 하나인 그래프는 나무이며, 그 무게는 빈 곱 $1$이다.

(ii) 유한하다는 것은 (i)과 같다. [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $H \in \mathsf{F}(a, b)$의 변은 $|V| - |\mathcal{C}_H| = |V| - 2$개이다. $a$와 $b$가 $H$에서 이어져 있지 않다는 조건은 $a$와 $b$에 대하여 대칭이다. $a = b$이면 $a$와 $b$는 언제나 이어져 있으므로 $\mathsf{F}(a, a) = \emptyset$이다. $a \ne b$이면 $T \in \mathsf{ST}_c$ 하나에서 $a$에서 $b$로 가는 경로의 길이가 $1$ 이상이다. 그 경로의 첫 변 $e$에 (4)의 (i)을 쓰면 $T - e \in \mathsf{F}(a, b)$이고, $\mathrm{W}_c(a, b) > 0$이다.

**(2)의 증명.** 앞 문장은 균등 분포의 (3)이다. 모든 변의 전도도가 $\kappa$이면 곱의 (4)의 (ii)에 의해 모든 생성나무의 무게가 $\kappa^{|V| - 1}$이다. $\kappa = 1$이면 무게가 모두 $1$이고 $\mathrm{W}_c = |\mathsf{ST}_c|$이다(합의 (4)의 (iv)).

**(3)의 증명.** (i) $E_{c'} = E_c$이므로 $G_{c'} = G_c$이고, 변의 전도도도 같다. $G_{c'}$이 연결 그래프이므로 $(V, c')$은 연결 회로망이다. (ii) $G_{\kappa c} = G_c$이다. 곱의 (4)에 의해 변이 $m$개인 $H$의 $(V, \kappa c)$에서의 무게는 $\kappa^m w(H)$이다. (1)의 변의 개수를 넣는다. $w(T) / \mathrm{W}_c$에서는 분자와 분모의 $\kappa^{|V| - 1}$이 지워진다.

**(5)의 증명.** $\varphi$는 $G_c$에서 $G_{c'}$으로의 동형사상이다([[graph-isomorphism|그래프의 동형]]). $G_c$의 생성 부분그래프 $H = (V, E_H)$에 $\varphi(H) = (V', \{\varphi(e) : e \in E_H\})$를 대응시키는 함수는 $G_{c'}$의 생성 부분그래프 전체로의 전단사이고, $\varphi$는 $H$에서 $\varphi(H)$로의 동형사상이다([[subgraph|부분그래프]]의 (7)). 나무와 숲의 (2), 연결 그래프와 그래프의 연결 성분의 (6)에 의해 $H \in \mathsf{ST}_c$인 것은 정확히 $\varphi(H) \in \mathsf{ST}_{c'}$일 때이고, $H \in \mathsf{F}(a, b)$인 것은 정확히 $\varphi(H) \in \mathsf{F}(\varphi(a), \varphi(b))$일 때이다. 곱의 (3)에 의해 무게가 같다. 합의 (3)으로 더한다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형]
$V = \{1, 2, 3\}$이고 $c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이라 합시다. 생성나무는 세 변 가운데 둘을 고른 것이고 무게는 다음과 같습니다.

- $\{1, 2\}$, $\{2, 3\}$: $1 \cdot 2 = 2$
- $\{1, 2\}$, $\{1, 3\}$: $1 \cdot 3 = 3$
- $\{2, 3\}$, $\{1, 3\}$: $2 \cdot 3 = 6$

$\mathrm{W}_c = 11$이고 세 나무가 뽑힐 확률은 차례로 $\frac{2}{11}$, $\frac{3}{11}$, $\frac{6}{11}$입니다. $1$과 $2$를 가르는 두 조각 숲은 변이 하나이고 그 변이 $\{1, 2\}$가 아닌 것이므로 $\mathrm{W}_c(1, 2) = 2 + 3 = 5$입니다. 변 $\{1, 2\}$를 갖는 나무의 무게의 합은 $2 + 3 = 1 \cdot 5$로 (4)의 (iv)와 맞습니다.
:::

:::example[둘러선 네 점의 두 조각 숲]
점이 $1, 2, 3, 4$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$이며 전도도가 모두 $1$이라 합시다. 변을 하나 지우면 생성나무이므로 $\mathrm{W}_c = 4$입니다. 두 조각 숲은 변을 둘 지운 것입니다. $1$과 $3$을 가르려면 $1$에서 $3$으로 가는 두 길에서 변을 하나씩 지워야 하므로 $\mathrm{W}_c(1, 3) = 2 \cdot 2 = 4$이고, $1$과 $2$를 가르려면 변 $\{1, 2\}$와 나머지 셋 가운데 하나를 지워야 하므로 $\mathrm{W}_c(1, 2) = 3$입니다.
:::

:::counterexample[두 점을 가르지 않는 숲에 더한 변]
둘러선 네 점에서 변이 $\{1, 2\}$, $\{2, 3\}$인 숲 $H$는 연결 성분이 $\{1, 2, 3\}$과 $\{4\}$입니다. $1$과 $3$은 같은 조각에 있어 $H \notin \mathsf{F}(1, 3)$이고, 변 $\{1, 4\}$를 더하면 나무가 되지만 $1$에서 $3$으로 가는 경로는 새 변을 지나지 않습니다. (4)의 (ii)에서 $x$와 $y$가 $a$ 쪽과 $b$ 쪽으로 갈려 있다는 조건이 하는 일입니다.
:::

:::counterexample[연결이 아닌 회로망의 무게의 합]
점이 $1, 2, 3, 4$이고 $c(1, 2) = c(3, 4) = 1$이며 나머지가 $0$이면 $G_c$는 생성나무를 갖지 않습니다. $\mathrm{W}_c$는 빈 합 $0$이 되어 무게를 나눌 수 없고, 무작위 생성나무가 정해지지 않습니다.
:::

## 확인 질문

:::check[모든 전도도를 두 배로 하면 무작위 생성나무의 분포는 달라지는가?]
달라지지 않습니다. 생성나무의 변의 개수는 모두 $|V| - 1$로 같으므로 무게가 모두 $2^{|V| - 1}$배가 되고, 비율은 그대로입니다((3)의 (ii)). 변 하나의 전도도만 두 배로 하면 그 변을 갖는 나무의 무게만 커지므로, 그 변이 모든 생성나무에 드는 경우가 아니면 분포가 달라집니다.
:::

:::check[점이 둘뿐이면 $\mathrm{W}_c$ 와 $\mathrm{W}_c(a, b)$ 는 얼마인가?]
$V = \{a, b\}$이면 생성나무는 변 $\{a, b\}$를 갖는 것 하나이고 $\mathrm{W}_c = c(a, b)$입니다. $a$와 $b$를 가르는 두 조각 숲은 변이 없는 그래프 하나이고 그 무게는 빈 곱이므로 $\mathrm{W}_c(a, b) = 1$입니다. 고리가 있어도 두 수는 같습니다.
:::
