---
title: 매끄러운 다양체
title_en: "Smooth Manifolds"
aliases: ["추상 다양체", "추상적인 매끄러운 다양체", "매끄러운 차트", "매끄러운 아틀라스", "매끄러운 구조", "좌표 공", "abstract manifold", "smooth atlas", "smooth structure", "second countable"]
kind: definition
field: low-dimensional-topology
msc: ["57R05", "58A05"]
level: grad
summary: "하우스도르프 공간에, 둘씩 매끄럽게 맞고 가산 개만으로도 공간을 덮는 차트들의 극대 아틀라스를 준 것을 매끄러운 다양체라 한다. 극대 아틀라스, 열린 부분집합과 곱과 서로소 합집합, 좌표 공으로 만든 가산 기저, 차원을 다룬다."
requires: [smooth-map-on-a-subset, euclidean-metric-on-rn, rn-identifications-and-concatenation, hausdorff-space, hausdorff-subspace-and-product, homeomorphism, subspace-and-continuity, subspace-topology, product-topology, topological-space, basis-of-a-given-topology, countably-infinite-set, operations-on-countable-sets, rationals-are-countable, rationals-are-dense, open-ball, heine-borel-in-rn, compact-space, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, interior-and-closure, locally-path-connected-space, path-components-equal-components, connected-component, convex-set, chain-rule-for-total-derivative, isomorphism, matrix-space-metric, unit-sphere-in-rn, metric-space-is-hausdorff, reals-are-not-countably-infinite, smooth-manifold-in-rn]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Topological manifolds, 1-manifolds.tex:119–174; Differentiable manifolds, 1-manifolds.tex:193–325 과 407–409; Smooth maps and differentiability, 1-manifolds.tex:768–774"
    checked: original
    note: "출처는 다양체를 하우스도르프이고 둘째 가산이며 국소적으로 유클리드 공간과 위상동형인 공간으로 정의하고(119–127행), 매끄러운 구조를 아틀라스의 동치류 또는 극대 아틀라스로 정의한다(256–286행). 이 항목은 둘째 가산 대신 가산 개의 차트로 덮인다는 조건을 정의에 두고 둘째 가산을 (3)에서 증명한다. 둘의 관계는 (4)에 적었다. 가산 아틀라스가 있다는 것과 열린 부분집합, 유한차원 벡터공간의 구조는 출처에서 연습문제이고(305–325행), 곱은 407–409행의 예이다. 가산이 아닌 이산공간이 다양체가 아니라는 말은 143–146행, 원점이 둘인 직선은 153–174행의 연습문제, x³ 으로 만든 구조는 768–774행에 있다. 차원이 정해지지 않을 수 있다는 물음에는 출처가 영역 불변성을 들지만(191행), 매끄러운 구조에서는 연쇄법칙으로 충분하다(221–228행의 연습문제). (6)의 (iii)의 구면의 차트는 원의 경우에 356–372행의 예이다."
  - ref: chua-differential-geometry
    loc: "Manifolds, dg.tex:174–289"
    checked: original
    note: "차원에 관한 (5)의 증명은 271–285행의 보조정리의 증명과 같은 생각이다. 출처는 성분마다 차원이 다른 것을 허락하지만 이 항목은 차원 m 을 먼저 정한다. (6)의 (iii)의 차트는 2차원 구면의 경우에 174–188행의 예이고, 반례 '원점이 둘인 직선'은 201–215행의 예와 같은 대상이다."
  - ref: benedetti-differential-topology
    loc: "Definition 6.1, Remarks 6.2, p. 125–126"
    checked: original
    note: "출처는 하우스도르프이고 가산인 기저를 갖는 공간의 아틀라스로 정의한다. Remarks 6.2 의 (3)은 이산위상을 준 ℝ 을 ℝᵐ 에 곱한 공간과, 반직선을 따라 두 직선을 붙인 하우스도르프가 아닌 공간을 든다. 반례 '이산위상을 준 실수 전체'와 반례 '원점이 둘인 직선'이 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $m$, $\ell$은 $0$ 이상인 정수이고, $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린 공 $B(c, r)$와 닫힌 공 $C(c, r)$는 [[open-ball|열린 공]]의 것이고, $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]], 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

**$0$차원의 약속.** $\mathbb{R}^0 = \{0\}$은 한 점 공간이고 $0$의 노름은 $0$이다. $\mathbb{R}^0$의 부분집합에서 나가는 함수와 $\mathbb{R}^0$의 부분집합으로 들어오는 함수는 모두 매끄럽다고 한다. $x \in \mathbb{R}^m$이면 $x \frown 0 = 0 \frown x = x$로 둔다. 부분집합 위의 매끄러운 사상의 (2)–(7)은 이 약속 아래에서도 성립한다.

**차트.** $M$이 [[hausdorff-space|하우스도르프 공간]]이라 하자. $U \subseteq M$이 열린집합이고 $x : U \to \mathbb{R}^m$의 상 $x(U)$가 $\mathbb{R}^m$의 열린집합이며 $x : U \to x(U)$가 [[homeomorphism|위상동형사상]]일 때, 순서쌍 $(U, x)$를 $M$의 $m$차원 **차트**(chart)라 한다. 두 $m$차원 차트 $(U, x)$, $(V, y)$가 **매끄럽게 맞는다**(smoothly compatible)는 것은
$$
\begin{aligned}
&y \circ x^{-1} : \\
&\quad x(U \cap V) \to y(U \cap V)
\end{aligned}
$$
가 매끄러운 미분동형이라는 뜻이다. $U \cap V = \emptyset$이면 늘 맞는다.

**아틀라스와 매끄러운 구조.** $m$차원 차트의 집합 $\mathcal{A}$의 원소가 둘씩 매끄럽게 맞고 그 정의역의 합집합이 $M$일 때 $\mathcal{A}$를 $M$의 $m$차원 **아틀라스**(atlas)라 한다. 가산집합인 아틀라스를 **가산 아틀라스**라 한다. 아틀라스 $\mathcal{S}$의 모든 원소와 매끄럽게 맞는 $m$차원 차트가 모두 $\mathcal{S}$에 들 때 $\mathcal{S}$는 **극대**(maximal)이다. 가산 아틀라스를 부분집합으로 갖는 극대 아틀라스를 $M$의 $m$차원 **매끄러운 구조**(smooth structure)라 한다.

**매끄러운 다양체.** 하우스도르프 공간 $M$과 그 $m$차원 매끄러운 구조 $\mathcal{S}$의 쌍 $(M, \mathcal{S})$를 $m$차원 **매끄러운 다양체**(smooth manifold)라 하고, 짧게 $m$차원 다양체 $M$이라 쓴다. 이때 $M$의 차트라는 말은 $\mathcal{S}$의 원소를 뜻한다. 공집합은 모든 $m$에서 $m$차원 다양체이다. $\mathbb{R}^N$의 부분집합에 대한 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]와 구별할 때에는 **추상 다양체**라 한다.

**좌표 공.** $M$이 $m$차원 다양체, $(U, x)$가 $M$의 차트이고 $c \in x(U)$, $r > 0$이 $C(c, r) \subseteq x(U)$를 만족할 때, $x^{-1}(B(c, r))$를 $(U, x)$의 중심 $c$, 반지름 $r$인 **좌표 공**이라 한다.

다음이 성립한다. (1)에서 $M$은 하우스도르프 공간이고, (2), (3)에서 $M$은 $m$차원 다양체, $L$은 $\ell$차원 다양체이다.

1. (아틀라스가 정하는 구조) $\mathcal{A}$가 $M$의 $m$차원 아틀라스이면, $\mathcal{A}$의 모든 원소와 매끄럽게 맞는 $m$차원 차트 전체의 집합 $\widehat{\mathcal{A}}$는 $\mathcal{A}$를 포함하는 극대 아틀라스이고, 그런 극대 아틀라스는 $\widehat{\mathcal{A}}$뿐이다. 따라서 가산 아틀라스마다 그것을 포함하는 매끄러운 구조가 꼭 하나 있다. 또 $(U, x) \in \widehat{\mathcal{A}}$이면 다음이 성립한다.
   - (i) $O \subseteq U$가 열린집합이면 $(O, x|_O) \in \widehat{\mathcal{A}}$이다.
   - (ii) $\varphi$가 $x(U)$에서 $\mathbb{R}^m$의 열린집합으로 가는 매끄러운 미분동형이면 $(U, \varphi \circ x) \in \widehat{\mathcal{A}}$이다.
2. (새 다양체 만들기)
   - (i) $O \subseteq M$이 열린집합이면, 정의역이 $O$에 포함되는 $M$의 차트 전체는 $O$의 $m$차원 매끄러운 구조이다.
   - (ii) $(U, x)$가 $M$의, $(V, y)$가 $L$의 차트일 때 $(p, q)$에서의 값이 $x(p) \frown y(q)$인 사상을 $x \times y : U \times V \to \mathbb{R}^{m+\ell}$로 쓰자. 이런 $(U \times V, x \times y)$ 전체는 곱위상을 준 $M \times L$의 $m + \ell$차원 아틀라스이고 가산 아틀라스를 포함한다.
   - (iii) $K \subseteq \mathbb{N}$이고 $k \in K$마다 $m$차원 다양체 $M_k$와 그 가산 아틀라스 $(U_{k,n}, x_{k,n})_{n \in A_k}$, $A_k \subseteq \mathbb{N}$이 주어졌다고 하자. $M_k$의 서로소 합집합 $\{(k, p) : k \in K,\ p \in M_k\}$에는, $\{k\} \times M_k$가 모두 열린집합이고 $(k, p)$를 $x_{k,n}(p)$로 보내는 사상이 모두 차트가 되는 $m$차원 매끄러운 구조가 꼭 하나 있다. $K$가 유한집합이면 아틀라스가 주어지지 않아도 된다.
3. (좌표 공과 가산 기저) $(U_n, x_n)_{n \in A}$, $A \subseteq \mathbb{N}$이 $M$의 가산 아틀라스라 하자. $n \in A$, $c \in \mathbb{Q}^m$이고 $r$이 양의 유리수이며 $C(c, r) \subseteq x_n(U_n)$인 $(n, c, r)$ 전체의 집합을 $J$라 하자.
   - (i) $J$는 가산이고, 좌표 공 $x_n^{-1}(B(c, r))$, $(n, c, r) \in J$ 전체는 $M$의 위상의 기저이다. 따라서 $M$의 위상은 가산인 기저를 갖는다.
   - (ii) $M$의 아무 차트 $(U, x)$에서도 $C(c, r) \subseteq x(U)$이면 $x^{-1}(C(c, r))$는 콤팩트하고 $M$에서 닫혀 있으며 $x^{-1}(B(c, r))$의 폐포이다. 따라서 $p \in O$이고 $O \subseteq M$이 열린집합이면 $p \in V$이고 $\overline{V}$가 $O$에 포함되는 콤팩트 집합인 열린집합 $V$가 있다.
   - (iii) $M$은 [[locally-path-connected-space|국소 경로연결 공간]]이다. $M$의 연결 성분은 경로 성분과 같고 열린집합이며, 그 전체의 집합은 가산이다.
4. (둘째 가산으로 쓴 정의) $M$이 하우스도르프 공간이고 $\mathcal{S}$가 $M$의 극대 아틀라스이며 $\mathcal{B}$가 $M$의 위상의 가산인 기저라 하자. $\mathcal{B}$의 원소 가운데 $\mathcal{S}$의 어떤 차트의 정의역에 포함되는 것 전체를 $\mathcal{B}'$이라 하자. $B \in \mathcal{B}'$마다 $B$를 포함하는 정의역을 갖는 차트 $\Theta(B) \in \mathcal{S}$를 주는 함수 $\Theta$가 있으면 $\mathcal{S}$는 매끄러운 구조이다.
5. (차원) 공집합이 아닌 열린집합 $V \subseteq \mathbb{R}^m$과 $W \subseteq \mathbb{R}^\ell$ 사이에 매끄러운 미분동형이 있으면 $m = \ell$이다.
6. (표준 구조)
   - (i) $O \subseteq \mathbb{R}^m$이 열린집합이면 항등사상 하나가 $O$의 아틀라스이다. $\mathbb{R}$에는 $t$를 $te_1$로 보내는 차트 하나를 준다.
   - (ii) $E$가 $m$차원 실벡터공간이면, 선형 동형사상 $\varphi : E \to \mathbb{R}^m$을 위상동형사상으로 하는 위상과, $\varphi$를 차트로 갖는 매끄러운 구조는 $\varphi$에 따르지 않는다. 행렬의 공간 $M_{k \times l}(\mathbb{R})$의 차트로는 [[matrix-space-metric|성분을 늘어놓는 사상]] $\operatorname{vec}$을 쓸 수 있다.
   - (iii) $n \ge 0$, $i \in \{1, \dots, n+1\}$, $\varepsilon \in \{1, -1\}$이라 하자. [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$의 $\{z \in \mathbb{S}^n : \varepsilon z_i > 0\}$ 위에서 $z$의 $i$번째 좌표를 지우는 사상을 $h_i^\varepsilon$이라 하면, $2(n+1)$개의 $h_i^\varepsilon$은 $\mathbb{S}^n$의 $n$차원 아틀라스이다.
   따로 밝히지 않으면 이 공간들에는 이 구조를 준다.
:::

:::english
Let $m, \ell \ge 0$. Put $\mathbb{R}^0 = \{0\}$; every function from or to a subset of $\mathbb{R}^0$ counts as smooth. Let $M$ be a Hausdorff space. An $m$-dimensional **chart** is a pair $(U, x)$ with $U \subseteq M$ open and $x$ a homeomorphism of $U$ onto an open subset of $\mathbb{R}^m$. Charts $(U, x)$, $(V, y)$ are **smoothly compatible** if $y \circ x^{-1} : x(U \cap V) \to y(U \cap V)$ is a smooth diffeomorphism. An **atlas** is a set of pairwise compatible charts whose domains cover $M$; it is **maximal** if it contains every chart compatible with all its members. A **smooth structure** is a maximal atlas containing a countable atlas, and a **smooth manifold** of dimension $m$ is a Hausdorff space with such a structure; its charts are the members of the structure. If $C(c, r) \subseteq x(U)$, the set $x^{-1}(B(c, r))$ is a **coordinate ball**.

1. (Structure from an atlas) For an atlas $\mathcal{A}$, the set $\widehat{\mathcal{A}}$ of all charts compatible with every member of $\mathcal{A}$ is the unique maximal atlas containing $\mathcal{A}$. It is closed under restricting a chart to an open subset and under composing a chart with a smooth diffeomorphism onto an open subset of $\mathbb{R}^m$.
2. (New manifolds) (i) For open $O \subseteq M$, the charts of $M$ with domain in $O$ form a smooth structure on $O$. (ii) The maps $(p, q) \to x(p) \frown y(q)$ on $U \times V$ form an atlas of $M \times L$ of dimension $m + \ell$ containing a countable one. (iii) If manifolds $M_k$ of dimension $m$ with countable atlases are given for $k \in K \subseteq \mathbb{N}$, their disjoint union has a unique smooth structure in which each $M_k$ is open and the given charts are charts. For finite $K$ the atlases need not be given.
3. (Coordinate balls and a countable basis) Let $(U_n, x_n)_{n \in A}$, $A \subseteq \mathbb{N}$, be a countable atlas and $J$ the set of $(n, c, r)$ with $c \in \mathbb{Q}^m$, $r > 0$ rational and $C(c, r) \subseteq x_n(U_n)$. (i) $J$ is countable and the sets $x_n^{-1}(B(c, r))$ form a basis of the topology. (ii) For any chart with $C(c, r) \subseteq x(U)$, the set $x^{-1}(C(c, r))$ is compact, closed in $M$, and the closure of $x^{-1}(B(c, r))$; so every point of an open $O$ has an open neighbourhood with compact closure inside $O$. (iii) $M$ is locally path-connected; its components are the path components, they are open, and there are countably many.
4. (The definition by second countability) Let $\mathcal{S}$ be a maximal atlas of a Hausdorff space whose topology has a countable basis $\mathcal{B}$, and let $\mathcal{B}'$ consist of the members of $\mathcal{B}$ lying in the domain of some chart of $\mathcal{S}$. If a function assigns to every $B \in \mathcal{B}'$ a chart in $\mathcal{S}$ whose domain contains $B$, then $\mathcal{S}$ is a smooth structure.
5. (Dimension) If nonempty open sets $V \subseteq \mathbb{R}^m$ and $W \subseteq \mathbb{R}^\ell$ are smoothly diffeomorphic, then $m = \ell$.
6. (Standard structures) (i) The identity is an atlas of an open $O \subseteq \mathbb{R}^m$, and $t \to te_1$ one of $\mathbb{R}$. (ii) On an $m$-dimensional real vector space the topology and smooth structure making a linear isomorphism onto $\mathbb{R}^m$ a chart do not depend on the isomorphism. (iii) The $2(n + 1)$ maps deleting the $i$th coordinate on $\{z \in \mathbb{S}^n : \varepsilon z_i > 0\}$ form an atlas of $\mathbb{S}^n$.
:::

## 직관

[[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]는 $\mathbb{R}^N$의 부분집합입니다. 그래서 매끄럽다는 말을 둘레의 공간에서 빌려 옵니다. 직선들의 집합이나 몫공간처럼 둘레의 공간이 주어지지 않은 대상에서는 그럴 수 없습니다. 이 정의는 둘레의 공간 대신 차트를 줍니다. 차트는 $M$의 한 조각을 $\mathbb{R}^m$의 열린집합으로 옮긴 지도이고, 두 지도가 겹치는 곳에서 한 지도를 다른 지도로 바꾸는 함수가 매끄러우면 어느 지도로 재어도 매끄럽다는 말의 뜻이 같습니다.

새로운 점은 위상에 관한 두 조건이 따로 필요하다는 것입니다. $\mathbb{R}^N$의 부분집합에서는 하우스도르프라는 것과 가산인 기저가 있다는 것이 저절로 따라왔습니다. 여기서는 앞의 것을 공간의 조건으로, 뒤의 것을 차트의 개수의 조건으로 둡니다. 책에서는 흔히 뒤의 조건을 "위상에 가산인 기저가 있다"로 적습니다. (3)은 이 항목의 정의에서 그것이 나온다는 것이고, (4)는 거꾸로 가려면 무엇이 더 있으면 되는지를 말합니다. 기저의 원소마다 차트를 하나씩 정해 주는 함수이면 됩니다. 가산 아틀라스를 하나 잡아 두면, 그 뒤에 점마다 차트나 좌표 공이 필요할 때 조건에 맞는 것 가운데 번호가 가장 작은 것을 쓸 수 있습니다.

## 증명

:::idea
(1)은 매끄러움이 국소적인 성질이라는 것에서 나온다. 두 차트가 겹치는 점마다 아틀라스의 차트 하나를 사이에 끼우면 된다. (3)은 $\mathbb{R}^m$에서 유리점을 중심으로 하고 반지름이 유리수인 공이 기저라는 사실을 차트로 옮긴 것이다.
:::

:::hint
(1)에서 $(V, y)$, $(W, z)$가 $\mathcal{A}$의 모든 원소와 맞는다고 하자. $p \in V \cap W$이고 $(U, x) \in \mathcal{A}$가 $p \in U$인 차트이면 $y(U \cap V \cap W)$ 위에서 $z \circ y^{-1}$을 두 매끄러운 사상의 합성으로 써라.
:::

:::proof
**(1).** $(V, y)$, $(W, z) \in \widehat{\mathcal{A}}$이고 $p \in V \cap W$라 하자. $p \in U$인 $(U, x) \in \mathcal{A}$가 있다. $O = U \cap V \cap W$는 열린집합이고 $y : V \to y(V)$가 위상동형사상이므로 $y(O)$는 $y(p)$를 품는 열린집합이다. $y(O)$ 위에서
$$
z \circ y^{-1} = (z \circ x^{-1}) \circ (x \circ y^{-1})
$$
이고 오른쪽의 두 사상은 가정에 의해 매끄럽다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (5), (7)에 의해 $z \circ y^{-1}$은 $y(V \cap W)$에서 매끄럽다. $y$와 $z$를 바꾸면 그 역함수도 매끄러우므로 $(V, y)$와 $(W, z)$는 맞는다. $\mathcal{A}$의 원소는 둘씩 맞으므로 $\mathcal{A} \subseteq \widehat{\mathcal{A}}$이고, 따라서 $\widehat{\mathcal{A}}$는 아틀라스이다. $\widehat{\mathcal{A}}$의 모든 원소와 맞는 차트는 $\mathcal{A}$의 모든 원소와 맞으므로 $\widehat{\mathcal{A}}$에 든다. 곧 $\widehat{\mathcal{A}}$는 극대이다. $\mathcal{S}$가 $\mathcal{A}$를 포함하는 극대 아틀라스이면 $\mathcal{S}$의 원소는 $\mathcal{A}$의 모든 원소와 맞으므로 $\mathcal{S} \subseteq \widehat{\mathcal{A}}$이고, $\widehat{\mathcal{A}}$의 원소는 $\mathcal{S}$의 모든 원소와 맞으므로 $\mathcal{S}$의 극대성에 의해 $\widehat{\mathcal{A}} \subseteq \mathcal{S}$이다.

(i), (ii)의 두 쌍은 차트이고([[subspace-and-continuity|부분공간 위상과 연속]]의 (5)), $\mathcal{A}$의 차트와의 좌표 바꾸기는 $(U, x)$와의 좌표 바꾸기를 제한하거나 $\varphi$와 합성한 것이므로 매끄러운 미분동형이다.

**(2).** (i) [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱]]의 (1)에 의해 $O$는 하우스도르프 공간이다. $M$의 가산 아틀라스의 차트를 $O$와의 교집합으로 제한하면 (1)의 (i)에 의해 $O$의 가산 아틀라스 $\mathcal{A}_O$를 얻고 그 원소는 $M$의 차트이다. $O$의 차트 $(V, y)$가 $\mathcal{A}_O$의 모든 원소와 맞으면 $V \subseteq O$이므로 $M$의 가산 아틀라스의 모든 원소와 맞고, 따라서 $M$의 차트이다. 거꾸로 $V \subseteq O$인 $M$의 차트는 $\mathcal{A}_O$의 모든 원소와 맞는다. 그러므로 $\widehat{\mathcal{A}_O}$는 진술의 집합이다.

(ii) $M \times L$은 같은 인용의 (2)에 의해 하우스도르프 공간이다. 이어 붙이기 사상이 곱위상을 준 $\mathbb{R}^m \times \mathbb{R}^\ell$에서 $\mathbb{R}^{m+\ell}$로 가는 위상동형사상이므로([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (v). $m = 0$이거나 $\ell = 0$이면 약속에 의해 그렇다) $x \times y$는 열린집합 위로 가는 위상동형사상이다. $(U, x)$, $(U', x')$이 $M$의, $(V, y)$, $(V', y')$이 $L$의 차트이면 좌표 바꾸기는 $a \frown b$를
$$
(x' \circ x^{-1})(a) \frown (y' \circ y^{-1})(b)
$$
로 보낸다. $a \frown b$를 $a$와 $b$로 보내는 사상은 선형사상의 제한이므로 부분집합 위의 매끄러운 사상의 (3)–(5)에 의해 이것은 매끄럽고, 역함수도 같은 꼴이다. $M$과 $L$의 가산 아틀라스의 차트만 쓴 것은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2), (3)에 의해 가산이고 $M \times L$을 덮는다.

(iii) 서로소 합집합 $X$의 부분집합 $W$는 모든 $k \in K$에서 $\{p \in M_k : (k, p) \in W\}$가 열린집합일 때 열린집합이라 하자. 이것은 위상이고, $\{k\} \times M_k$가 모두 열린집합이며 $p$를 $(k, p)$로 보내는 사상 $M_k \to \{k\} \times M_k$가 모두 위상동형사상인 위상은 이것뿐이다. 다른 두 점은 같은 $M_k$에서 오면 $M_k$에서 가르고, 다른 $M_k$에서 오면 $\{k\} \times M_k$들로 가른다. 진술의 사상들은 차트이고, $k$가 다르면 정의역이 서로소이므로 둘씩 맞는다. 번호의 집합 $\{(k, n) : k \in K, n \in A_k\}$는 $\mathbb{N} \times \mathbb{N}$의 부분집합이므로 이것은 가산 아틀라스이고, (1)에 의해 구조가 하나로 정해진다. $K$가 유한집합이면 $M_k$의 가산 아틀라스를 유한 번 잡으면 된다.

**(3).** (i) $\mathbb{Q}^m$은 $\{1, \dots, m\}$에서 $\mathbb{Q}$로의 함수 전체의 집합이다. $\mathbb{Q}$는 가산이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)) 가산집합의 부분집합·상·곱집합의 (1), (3), (4)에 의해 $\mathbb{Q}^m$과 $J$는 가산이다($m = 0$이면 $\mathbb{Q}^0 = \mathbb{R}^0$이다). $O \subseteq M$이 열린집합이고 $p \in O$라 하자. $p \in U_n$인 $n \in A$를 잡으면 $x_n(O \cap U_n)$은 $a = x_n(p)$를 품는 열린집합이므로 $B(a, 3r) \subseteq x_n(O \cap U_n)$인 양의 유리수 $r$이 있다. [[rationals-are-dense|유리수의 조밀성]]을 좌표마다 쓰면 $\lVert c - a \rVert < r$인 $c \in \mathbb{Q}^m$이 있다. 그러면 $a \in B(c, r)$이고 $C(c, r) \subseteq B(a, 3r)$이므로 $(n, c, r) \in J$이고 $p \in x_n^{-1}(B(c, r)) \subseteq O$이다. 좌표 공은 열린집합이므로 [[basis-of-a-given-topology|주어진 위상의 기저 판정]]의 (1)에 의해 이들은 기저이다.

(ii) $C(c, r)$는 콤팩트하므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) $D = x^{-1}(C(c, r))$는 연속 상으로서 콤팩트하고([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)), $M$이 하우스도르프 공간이므로 닫혀 있다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)). 따라서 $E = x^{-1}(B(c, r))$의 폐포는 $D$에 포함된다. 거꾸로 $q \in D$이고 $W$가 $q$를 품는 열린집합이면 $x(W \cap U)$는 $x(q) \in C(c, r)$를 품는 열린집합이고, $x(q)$에서 $c$ 쪽으로 조금 움직인 점은 $B(c, r)$에 들므로 $W \cap E \ne \emptyset$이다($x(q) = c$이면 $q \in E$이다). 그러므로 $D$는 $E$의 폐포이다. 둘째 문장은 $x(O \cap U)$에 포함되는 닫힌 공 $C(x(p), r)$를 잡아 $V = x^{-1}(B(x(p), r))$로 둔 것이다.

(iii) (i)에 의해 $p$의 근방은 $p$를 품는 좌표 공을 포함하고, 좌표 공은 볼록집합 $B(c, r)$와 위상동형이므로 경로연결이다. 그래서 $M$은 국소 경로연결 공간이다. [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]의 (1), (3)에 의해 연결 성분은 경로 성분과 같고 열린집합이다. $(n, c, r) \in J$의 좌표 공은 공집합이 아니고 연결이므로 꼭 하나의 연결 성분에 포함된다([[connected-component|연결 성분]]의 (2), (4)). $(n, c, r)$를 그 성분으로 보내는 함수는 $J$에서 연결 성분 전체의 집합으로 가는 전사이다. 성분은 공집합이 아닌 열린집합이므로 (i)에 의해 좌표 공을 포함하기 때문이다. 따라서 연결 성분 전체의 집합은 가산이다.

**(4).** $p \in M$이면 $p \in U$인 $(U, x) \in \mathcal{S}$가 있고, $\mathcal{B}$가 기저이므로 $p \in B \subseteq U$인 $B \in \mathcal{B}$가 있다. $B \in \mathcal{B}'$이므로 $p$는 $\Theta(B)$의 정의역에 든다. 그러므로 $\{\Theta(B) : B \in \mathcal{B}'\}$은 $\mathcal{S}$에 포함되는 아틀라스이고, 가산집합의 상이므로 가산이다.

**(5).** $f : V \to W$가 매끄러운 미분동형이고 $g$가 그 역함수이며 $p \in V$라 하자. $m = 0$이면 $W$는 한 점 집합이고 $\mathbb{R}^\ell$의 열린집합이므로 $\ell = 0$이다. $\ell = 0$일 때도 같다. $m, \ell \ge 1$이면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $Dg(f(p)) \circ Df(p)$와 $Df(p) \circ Dg(f(p))$는 항등사상이므로 $Df(p) : \mathbb{R}^m \to \mathbb{R}^\ell$은 [[isomorphism|동형사상]]이고 $m = \ell$이다.

**(6).** (i) $\mathbb{R}^m$과 $\mathbb{R}$은 [[metric-space-is-hausdorff|거리공간]]이므로 하우스도르프 공간이고, 차트 하나는 늘 아틀라스이다. (ii) $\varphi, \psi : E \to \mathbb{R}^m$이 선형 동형사상이면 $\psi \circ \varphi^{-1}$은 $\mathbb{R}^m$의 선형 동형사상이므로 매끄러운 미분동형이다. 그래서 $\varphi$로 옮긴 위상과 $\psi$로 옮긴 위상이 같고, 두 차트는 매끄럽게 맞는다. (iii) $h = h_i^\varepsilon$의 상은 $\{y \in \mathbb{R}^n : \lVert y \rVert < 1\}$이고, $y$에서의 역함수의 값은 $i$번째 자리에 $\varepsilon\sqrt{1 - \lVert y \rVert^2}$을 끼운 벡터이다($n = 0$이면 $\varepsilon e_1$이다). 둘 다 매끄러운 사상의 제한이므로 $h$는 차트이고, 두 차트의 좌표 바꾸기는 이 역함수에 좌표를 지우는 선형사상을 합성한 것이므로 매끄럽다. $z \in \mathbb{S}^n$이면 $z_i \ne 0$인 $i$가 있으므로 정의역들은 $\mathbb{S}^n$을 덮는다.
:::

## 예시와 반례

:::example[실직선의 다른 구조]
$\mathbb{R}$에서 $t$를 $t^3e_1$로 보내는 사상 $x$는 $\mathbb{R}^1$ 위로 가는 위상동형사상이므로 그것 하나로 아틀라스가 됩니다. 표준 구조의 차트 $y(t) = te_1$과 견주면 $y \circ x^{-1}$은 $se_1$을 $\sqrt[3]{s}\,e_1$로 보내고, 이것은 $s = 0$에서 미분가능하지 않습니다. 두 차트는 맞지 않으므로 같은 위상공간 위의 서로 다른 매끄러운 구조입니다.
:::

:::counterexample[원점이 둘인 직선]
$M = (\mathbb{R} - \{0\}) \cup \{a, b\}$라 하고, $a$, $b$는 실수가 아닌 서로 다른 두 대상이라 합시다. $M_a = (\mathbb{R} - \{0\}) \cup \{a\}$에서 $t \ne 0$을 $te_1$로, $a$를 $0$으로 보내는 전단사 $x_a$와, 같은 식의 $x_b$를 둡니다. $x_a(W \cap M_a)$와 $x_b(W \cap M_b)$가 모두 열린집합인 $W$를 열린집합이라 하면 $x_a$, $x_b$는 열린집합 $\mathbb{R}^1$ 위로 가는 위상동형사상이고, 겹치는 곳에서 좌표 바꾸기는 항등사상입니다. 그러나 $a$의 근방과 $b$의 근방은 $0$에 충분히 가까운 $t \ne 0$을 함께 품으므로 $M$은 하우스도르프 공간이 아니고, 이 정의의 다양체가 아닙니다.
:::

:::counterexample[이산위상을 준 실수 전체]
$\mathbb{R}$에 이산위상을 주면 하우스도르프 공간이고, 한 점 집합마다 $\mathbb{R}^0$으로 가는 차트가 있으며 그 전체는 아틀라스입니다. 그러나 $0$차원 차트의 정의역은 한 점 집합이거나 공집합이므로, 가산 아틀라스가 있다면 $\mathbb{R}$은 가산일 것입니다. [[reals-are-not-countably-infinite|실수 집합은 가산 무한이 아니므로]] 이 공간은 $0$차원 다양체가 아닙니다. 이산위상을 준 가산집합은 $0$차원 다양체입니다.
:::

## 확인 질문

:::check[정의역이 공집합인 차트를 아틀라스에 더하면 매끄러운 구조가 달라지는가?]
달라지지 않습니다. $U = \emptyset$이면 모든 차트와 매끄럽게 맞으므로 극대 아틀라스에는 이미 $(\emptyset, \emptyset)$이 들어 있습니다. $M = \emptyset$이면 이것 하나가 매끄러운 구조의 전부입니다.
:::

:::check[같은 집합 $\mathbb{R}$ 위의 표준 구조와 $t^3$으로 만든 구조에서, 가산 기저를 만드는 (3)의 좌표 공은 서로 다른 위상을 주는가?]
아닙니다. (3)의 (i)은 이미 주어진 위상의 기저를 만듭니다. 두 구조는 모두 $\mathbb{R}$의 보통 위상에서 차트가 위상동형사상이므로, 좌표 공의 모양은 달라도 만드는 위상은 보통 위상 하나입니다.
:::
