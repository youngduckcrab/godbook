---
title: 강한 정칙 그래프
title_en: Strongly Regular Graphs
aliases: [강한 정칙 그래프의 매개변수, strongly regular graph, SRG, parameters of a strongly regular graph]
kind: definition
field: combinatorics
msc: ["05E30", "05C50"]
level: undergrad
summary: 차수가 일정하고, 인접한 두 꼭짓점의 공통 이웃의 수와 인접하지 않은 두 꼭짓점의 공통 이웃의 수가 저마다 일정한 그래프를 정의한다. 네 매개변수 사이의 관계와 여그래프의 매개변수, 인접 사상의 제곱으로 하는 판정, 연결 그래프가 아닌 경우의 모양을 증명한다.
requires: [set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, double-counting, function-space-on-a-finite-set, linear-map, inner-product-space, graph, degree-and-handshake-lemma, graph-isomorphism, graph-homogeneous-set, subgraph, components-of-a-graph, symmetric-weight-operators, adjacency-matrix-and-walks, spectrum-closed-walks-and-diameter]
sources:
  - ref: nica-spectral-graph-theory
    loc: "4절 가운데 Strongly regular graphs, 정의와 Example 4.1–4.3, p.20, Example 4.4–4.5, Proposition 4.6 과 4.7, p.21; 9절 Theorem 9.11 의 증명의 첫 문단, p.55"
    checked: original
    note: "정의와 매개변수의 차례 (n, d, a, c), Proposition 4.6 이 이 항목의 정의와 (1)이다. 이 항목은 차수를 k 로 쓴다. 출처의 증명도 한 꼭짓점의 이웃과 나머지 사이의 변을 두 가지로 센다. 출처는 완전그래프를 빼는 것이 관례의 문제라고 적고 뺀다. 출처의 그래프는 연결이라는 관례 아래에 있어 c > 0 이고, 지름이 2 라는 Proposition 4.7 은 이 항목의 (4)의 (i)이다. 인접행렬의 제곱의 식은 p.55 에 있고 이 항목의 (3)의 첫 식이다. Example 4.1 의 페테르센 그래프와 Example 4.2 의 꼭짓점 넷의 사이클이 이 항목의 예시에 나온다. Example 4.2 는 강한 정칙인 사이클이 꼭짓점이 넷이거나 다섯인 것뿐이라고 적고, 반례 '꼭짓점 여섯의 사이클'이 그 바깥의 한 경우이다."
  - ref: sason-strongly-regular-friendship
    loc: "2절 Preliminaries, Definition 2.5 와 Proposition 2.1, p.5; 3.3절, Proposition 3.1 의 (1)과 그 증명, p.11; 5절 Theorem 5.2 의 (6), p.21"
    checked: original
    note: "Proposition 2.1 이 이 항목의 (2)이고, Proposition 3.1 의 (1)이 이 항목의 (1)이다. Theorem 5.2 의 (6)은 연결이 아닌 강한 정칙 그래프가 같은 크기의 완전그래프들을 나란히 놓은 것이라는 진술로, 이 항목의 (4)의 (ii)이다. 출처는 공통 이웃의 수를 λ 와 μ 로 쓴다. Definition 2.5 에는 완전그래프를 빼는 말이 없고, p.10 의 증명에서 강한 정칙 그래프에 완전그래프를 넣지 않는다고 적는다."
  - ref: mathlib4-spectral-graphs
    loc: "IsSRGWith, StronglyRegular.lean:50; bot_strongly_regular, StronglyRegular.lean:60; IsSRGWith.ediam_eq_two, StronglyRegular.lean:69; IsSRGWith.top, StronglyRegular.lean:86; IsSRGWith.compl, StronglyRegular.lean:159; IsSRGWith.param_eq, StronglyRegular.lean:168; IsSRGWith.matrix_eq, StronglyRegular.lean:205"
    checked: original
    note: "차례로 정의, 변이 없는 그래프, 지름, 완전그래프, 여그래프((2)), 매개변수의 관계((1)), 인접행렬의 제곱((3)의 첫 식)의 형식 증명이다. 그 정의는 변이 없는 그래프와 완전그래프도 강한 정칙으로 치고, 그때 두 공통 이웃의 수 가운데 하나는 아무 값이어도 된다. 이 항목은 둘을 뺀다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 이웃 집합 $\Gamma_G(x)$, 완전그래프, 변이 없는 그래프는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 여그래프 $\overline{G}$와 서로 인접한 꼭짓점의 집합은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 유도 부분그래프 $G[C]$는 [[subgraph|부분그래프]], 연결 그래프와 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 지름 $\operatorname{diam}(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. 두 꼭짓점 $x$, $y$의 **공통 이웃**은 $\Gamma_G(x) \cap \Gamma_G(y)$의 원소이다. $k$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 것이다. $G$의 인접 사상 $\mathrm{M} = \mathrm{M}_{a^G}$와 $e_V$, 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이고, $i$는 항등함수이다.

**강한 정칙 그래프.** $G = (V, E)$가 그래프이고 $n$, $k$, $a$, $c$가 $0$ 이상인 정수라 하자. $G$가 **매개변수 $(n, k, a, c)$인 강한 정칙 그래프**(strongly regular graph)인 것은 정확히 다음이 모두 성립할 때이다.

- (i) $|V| = n$이고 $1 \le k \le n - 2$이다.
- (ii) $G$는 $k$-정칙 그래프이다.
- (iii) 인접한 모든 $x, y \in V$에서 $|\Gamma_G(x) \cap \Gamma_G(y)| = a$이다.
- (iv) 서로 다르고 인접하지 않은 모든 $x, y \in V$에서 $|\Gamma_G(x) \cap \Gamma_G(y)| = c$이다.

어떤 $(n, k, a, c)$에서 이것이 성립하는 그래프를 강한 정칙 그래프라 한다. (ii)가 성립할 때 (i)의 $1 \le k \le n - 2$는 $G$가 변이 없는 그래프도 완전그래프도 아니라는 것이다. 수 $a$는 무게 $a^G$와 다른 것이다.

다음이 성립한다. (1), (2), (4), (5)에서 $G = (V, E)$는 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이다.

1. (매개변수의 관계) $a \le k - 1$이고 $c \le k$이며
   $$
   k(k - a - 1) = (n - k - 1)\,c
   $$
   이다. $c = 0$인 것은 정확히 $a = k - 1$일 때이다.
2. (여그래프) $\overline{G}$는 매개변수가
   $$
   \begin{aligned}
   (n,\ & n - k - 1, \\
   & n - 2 - 2k + c,\ n - 2k + a)
   \end{aligned}
   $$
   인 강한 정칙 그래프이다.
3. (인접 사상의 제곱) $J : \mathbb{R}^V \to \mathbb{R}^V$를 $Jf = \langle f, e_V \rangle e_V$인 선형사상이라 하자. $G$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이면
   $$
   \mathrm{M}^2 = k\, i + a\, \mathrm{M} + c\,(J - i - \mathrm{M})
   $$
   이다. 거꾸로 $G = (V, E)$가 변이 없는 그래프도 완전그래프도 아니고, 실수 $k$, $a$, $c$에 대하여 이 등식이 성립하면, $k$, $a$, $c$는 $0$ 이상인 정수이고 $G$는 매개변수 $(|V|, k, a, c)$인 강한 정칙 그래프이다.
4. (연결 그래프인지)
   - (i) $c \ge 1$이면 $G$는 연결 그래프이고 $\operatorname{diam}(G) = 2$이다.
   - (ii) $c = 0$이면 모든 연결 성분 $C$에서 $|C| = k + 1$이고 $G[C]$는 완전그래프이다. 연결 성분은 $2$개 이상이고, 따라서 $G$는 연결 그래프가 아니다.
   - (iii) 거꾸로 $l \ge 2$, $m \ge 2$가 정수이고, $H$가 연결 성분이 $l$개이며 모든 연결 성분 $C$에서 $|C| = m$이고 $H[C]$가 완전그래프인 그래프이면, $H$는 매개변수 $(lm, m - 1, m - 2, 0)$인 강한 정칙 그래프이다.
5. (그래프가 매개변수를 정한다) $G$가 매개변수 $(n', k', a', c')$인 강한 정칙 그래프이기도 하면 $(n', k', a', c') = (n, k, a, c)$이다. $G$와 동형인 그래프도 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이다.
:::

:::english
Graphs, adjacency, neighbourhoods $\Gamma_G(x)$, complete and edgeless graphs, degrees, the complement $\overline{G}$, sets of pairwise adjacent vertices, induced subgraphs $G[C]$, connected graphs and components, and the diameter $\operatorname{diam}(G)$ are as defined in the corresponding entries. A **common neighbour** of two vertices $x$, $y$ is an element of $\Gamma_G(x) \cap \Gamma_G(y)$. A $k$-regular graph is that of "Adjacency Matrix and the Number of Walks". The adjacency operator $\mathrm{M} = \mathrm{M}_{a^G}$ of $G$, the function $e_V$ and the inner product are those of "Two Operators Defined by a Symmetric Weight", and $i$ is the identity.

**Strongly regular graphs.** Let $G = (V, E)$ be a graph and let $n$, $k$, $a$, $c$ be nonnegative integers. The graph $G$ is a **strongly regular graph with parameters $(n, k, a, c)$** if and only if all of the following hold.

- (i) $|V| = n$ and $1 \le k \le n - 2$.
- (ii) $G$ is $k$-regular.
- (iii) $|\Gamma_G(x) \cap \Gamma_G(y)| = a$ for all adjacent $x, y \in V$.
- (iv) $|\Gamma_G(x) \cap \Gamma_G(y)| = c$ for all distinct nonadjacent $x, y \in V$.

A graph for which this holds for some $(n, k, a, c)$ is called strongly regular. When (ii) holds, the condition $1 \le k \le n - 2$ in (i) says that $G$ is neither edgeless nor complete. The number $a$ is not to be confused with the weight $a^G$.

The following hold. In (1), (2), (4) and (5), $G = (V, E)$ is a strongly regular graph with parameters $(n, k, a, c)$.

1. (Relation between the parameters) $a \le k - 1$, $c \le k$, and $k(k - a - 1) = (n - k - 1)c$. Moreover $c = 0$ if and only if $a = k - 1$.
2. (Complement) $\overline{G}$ is a strongly regular graph with parameters $(n,\ n - k - 1,\ n - 2 - 2k + c,\ n - 2k + a)$.
3. (Square of the adjacency operator) Let $J : \mathbb{R}^V \to \mathbb{R}^V$ be the linear map $Jf = \langle f, e_V \rangle e_V$. If $G$ is a strongly regular graph with parameters $(n, k, a, c)$, then $\mathrm{M}^2 = k\, i + a\, \mathrm{M} + c\,(J - i - \mathrm{M})$. Conversely, if $G = (V, E)$ is neither edgeless nor complete and this identity holds for real numbers $k$, $a$, $c$, then $k$, $a$, $c$ are nonnegative integers and $G$ is a strongly regular graph with parameters $(|V|, k, a, c)$.
4. (Connectedness)
   - (i) If $c \ge 1$, then $G$ is connected and $\operatorname{diam}(G) = 2$.
   - (ii) If $c = 0$, then $|C| = k + 1$ and $G[C]$ is complete for every component $C$. There are at least $2$ components, and hence $G$ is not connected.
   - (iii) Conversely, if $l \ge 2$ and $m \ge 2$ are integers and $H$ is a graph with $l$ components such that $|C| = m$ and $H[C]$ is complete for every component $C$, then $H$ is a strongly regular graph with parameters $(lm, m - 1, m - 2, 0)$.
5. (The graph determines the parameters) If $G$ is also a strongly regular graph with parameters $(n', k', a', c')$, then $(n', k', a', c') = (n, k, a, c)$. Every graph isomorphic to $G$ is a strongly regular graph with parameters $(n, k, a, c)$.
:::

## 직관

그래프의 두 꼭짓점은 같거나, 인접하거나, 서로 다르고 인접하지 않습니다. 정칙 그래프는 첫째 경우에 "공통 이웃의 수", 곧 자기 이웃의 수가 일정한 그래프입니다. 강한 정칙 그래프는 나머지 두 경우에도 공통 이웃의 수가 일정한 그래프입니다. 어느 꼭짓점에 서서 보아도 두 걸음까지의 개수가 똑같다는 뜻이지만, 그래프 자신을 옮기는 대칭이 있다는 뜻은 아닙니다.

네 수는 마음대로 고를 수 없습니다. 꼭짓점 $x$ 하나를 잡고 나머지를 이웃 $k$개와 이웃이 아닌 $n - k - 1$개로 나누면, 두 무리 사이의 변의 개수를 이웃 쪽에서도, 이웃이 아닌 쪽에서도 셀 수 있습니다. 두 값이 같다는 것이 (1)입니다.

인접행렬의 말로는 제곱의 성분이 세 가지뿐이라는 것입니다. $\mathrm{M}^2$의 $(x, y)$ 자리는 공통 이웃의 수이므로, 대각에 $k$, 변의 자리에 $a$, 나머지에 $c$가 놓입니다. (3)은 이것을 사상의 등식으로 적은 것이고, 공통 이웃을 세는 문제를 이차방정식으로 바꾸어 줍니다. 거꾸로 이런 등식이 있으면 상수들이 실수라고만 알아도 개수를 센 값이므로 정수가 됩니다.

$c = 0$인 경우는 완전그래프 여러 개를 나란히 놓은 것뿐입니다. $c \ge 1$이면 인접하지 않은 두 점도 공통 이웃을 거쳐 두 걸음이면 닿습니다. 완전그래프와 변이 없는 그래프는 $c$나 $a$를 셀 두 점이 아예 없어서 수가 정해지지 않으므로 정의에서 뺐습니다. 책에 따라 빼지 않기도 합니다.

## 성질의 증명

:::proof
$G$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이면 $k \ge 1$이므로 인접한 두 꼭짓점이 있고, $n - k - 1 \ge 1$이므로 모든 $x \in V$에 $x$와 다르고 $x$와 인접하지 않은 꼭짓점이 있다.

**(1).** $x$, $y$가 인접하면 $\Gamma_G(x) \cap \Gamma_G(y) \subseteq \Gamma_G(x) - \{y\}$이므로 $a \le k - 1$이고, $x$, $y$가 서로 다르고 인접하지 않으면 $\Gamma_G(x) \cap \Gamma_G(y) \subseteq \Gamma_G(x)$이므로 $c \le k$이다.

$x \in V$를 하나 잡고 $N = \Gamma_G(x)$, $N' = V - (N \cup \{x\})$라 하자. $|N| = k$이고 $|N'| = n - k - 1$이다. $y \in N$, $z \in N'$이고 $\{y, z\} \in E$인 순서쌍 $(y, z)$를 센다. $y \in N$이면 $\Gamma_G(y)$는 $\{x\}$와 $\Gamma_G(y) \cap N$과 $\Gamma_G(y) \cap N'$의 서로소인 합집합이고, 가운데 집합은 $x$와 $y$의 공통 이웃 전체라 원소가 $a$개이다. 그러므로 $|\Gamma_G(y) \cap N'| = k - 1 - a$이다. $z \in N'$이면 $\Gamma_G(z) \cap N$은 $x$와 $z$의 공통 이웃 전체이므로 원소가 $c$개이다. [[double-counting|두 가지로 세기]]의 (5)에 의해 $k(k - 1 - a) = (n - k - 1)c$이다. $k \ge 1$이고 $n - k - 1 \ge 1$이므로 $c = 0$인 것은 정확히 $a = k - 1$일 때이다.

**(2).** $x \in V$이면 $\Gamma_{\overline{G}}(x) = V - (\Gamma_G(x) \cup \{x\})$이므로 $\overline{G}$는 $(n - k - 1)$-정칙이고, $1 \le n - k - 1 \le n - 2$이다. $x \ne y$라 하자. $x$와 $y$의 $\overline{G}$에서의 공통 이웃 전체는 $V - (\{x, y\} \cup \Gamma_G(x) \cup \Gamma_G(y))$이다. $\overline{G}$에서 인접하면 $G$에서 인접하지 않으므로, $\Gamma_G(x) \cup \Gamma_G(y)$는 원소가 $2k - c$개이고 $x$도 $y$도 품지 않는다. 따라서 공통 이웃은 $n - 2 - (2k - c)$개이다. $\overline{G}$에서 인접하지 않으면 $G$에서 인접하므로, $\Gamma_G(x) \cup \Gamma_G(y)$는 원소가 $2k - a$개이고 $y \in \Gamma_G(x)$, $x \in \Gamma_G(y)$를 이미 품는다. 따라서 공통 이웃은 $n - (2k - a)$개이다.

**(3).** 내적의 첫째 자리에 대한 선형성에 의해 $J$는 선형사상이다. $y \in V$이면 $\langle e_y, e_V \rangle = 1$이므로 $Je_y = e_V$이다. $x, y \in V$에 대하여
$$
\begin{aligned}
&R(x, y) \\
&= k\, e_y(x) + a\, (\mathrm{M} e_y)(x) \\
&\quad + c\, \bigl(1 - e_y(x) - (\mathrm{M} e_y)(x)\bigr)
\end{aligned}
$$
라 하면, 이것은 등식의 오른쪽 사상의 $e_y$에서의 값의 $x$에서의 값이다. $(\mathrm{M} e_y)(x)$는 $x$, $y$가 인접하면 $1$, 아니면 $0$이므로 $R(x, y)$는 $x = y$이면 $k$, 인접하면 $a$, 서로 다르고 인접하지 않으면 $c$이다. 한편 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 (2)에 의해 $(\mathrm{M}^2 e_y)(x)$는 $x = y$이면 $\deg_G(x)$이고 $x \ne y$이면 $|\Gamma_G(x) \cap \Gamma_G(y)|$이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)에 의해, 두 선형사상이 같은 것은 정확히 모든 $e_y$에서의 값이 같을 때이다. 따라서 등식이 성립하는 것은 정확히 모든 $x$에서 $\deg_G(x) = k$이고, 인접한 모든 두 점의 공통 이웃이 $a$개, 서로 다르고 인접하지 않은 모든 두 점의 공통 이웃이 $c$개일 때이다. 이것으로 첫 주장이 나온다.

거꾸로를 보자. $G$가 변이 없는 그래프도 완전그래프도 아니면 인접한 두 점과, 서로 다르고 인접하지 않은 두 점이 있다. 그러므로 등식이 성립하면 $k$, $a$, $c$는 모두 어떤 유한집합의 원소의 개수이고 $0$ 이상인 정수이다. $G$는 $k$-정칙이고, 변이 있으므로 $k \ge 1$이며, 서로 다르고 인접하지 않은 두 점이 있으므로 $k \le |V| - 2$이다. 그러므로 정의의 (i)–(iv)가 성립한다.

**(4).** (i) $c \ge 1$이면 서로 다른 두 꼭짓점은 인접하거나 공통 이웃을 가지므로 길이 $2$ 이하인 걸음으로 이어진다. 그러므로 $G$는 연결 그래프이고 $\operatorname{diam}(G) \le 2$이다. $G$는 완전그래프가 아니므로 닫힌 걸음, 지름과 스펙트럼의 (1)의 (iv)에 의해 $\operatorname{diam}(G) \ge 2$이다.

(ii) $c = 0$이면 (1)에 의해 $a = k - 1$이다. $x \in V$이고 $C = \{x\} \cup \Gamma_G(x)$라 하자. $y \in \Gamma_G(x)$이면 $\Gamma_G(x) \cap \Gamma_G(y)$는 $\Gamma_G(x) - \{y\}$의 부분집합이고 두 집합의 원소가 모두 $k - 1$개이므로 같다([[subset-of-finite-set|유한집합의 부분집합]]의 2). 그러므로 $y$는 $C$의 다른 모든 원소와 인접한다. 곧 $C$의 서로 다른 두 원소는 모두 인접하고 $G[C]$는 완전그래프이다. $C$의 원소 $w$마다 $C - \{w\} \subseteq \Gamma_G(w)$이고 두 집합의 원소가 모두 $k$개이므로 $\Gamma_G(w) = C - \{w\} \subseteq C$이다. $G[C]$가 연결 그래프이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $C$는 연결 성분이다. 모든 연결 성분은 어떤 $x$의 연결 성분이므로 이런 꼴이다. $k + 1 \le n - 1$이므로 연결 성분은 $2$개 이상이다.

(iii) 연결 성분들은 $H$의 꼭짓점 집합의 분할이므로 꼭짓점은 $lm$개이다. $x$가 연결 성분 $C$의 원소이면 이웃은 모두 $C$에 있고(같은 항목의 (3)의 (i)) $H[C]$가 완전그래프이므로 $\Gamma_H(x) = C - \{x\}$이다. 그러므로 $H$는 $(m - 1)$-정칙이고 $1 \le m - 1 \le lm - 2$이다. 인접한 두 점은 같은 $C$에 있고 공통 이웃은 $C$의 나머지 $m - 2$개이다. 서로 다르고 인접하지 않은 두 점은 서로 다른 연결 성분에 있으므로 공통 이웃이 없다.

**(5).** $n = |V|$이고 $k$는 꼭짓점의 차수이다. 인접한 두 점과, 서로 다르고 인접하지 않은 두 점이 있으므로 그 공통 이웃의 수로 $a$와 $c$가 정해진다. 동형사상 $\varphi$는 이웃 집합을 이웃 집합으로 옮기는 전단사이므로([[graph-isomorphism|그래프의 동형]]의 (4)) $\varphi(\Gamma_G(x) \cap \Gamma_G(y))$가 $\varphi(x)$와 $\varphi(y)$의 공통 이웃 전체이고, 정의의 (i)–(iv)가 그대로 옮겨진다.
:::

## 예시와 반례

:::example[꼭짓점 넷의 사이클과 그 여그래프]
$V = \{0, 1, 2, 3\}$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 0\}$인 그래프는 매개변수 $(4, 2, 0, 2)$인 강한 정칙 그래프입니다. 인접한 두 점은 공통 이웃이 없고, $0$과 $2$의 공통 이웃은 $1$과 $3$입니다. (1)은 $2 \cdot 1 = 1 \cdot 2$입니다. 여그래프의 변은 $\{0, 2\}$와 $\{1, 3\}$뿐이고, (2)의 매개변수는 $(4, 1, 0, 0)$입니다. $c = 0$이므로 (4)의 (ii)대로 연결 성분 둘이 저마다 꼭짓점 둘의 완전그래프입니다. 원래 그래프는 연결 그래프이지만 여그래프는 그렇지 않습니다.
:::

:::example[페테르센 그래프]
$\{1, 2, 3, 4, 5\}$의 원소가 둘인 부분집합 열 개를 꼭짓점으로 하고 서로소인 둘을 변으로 이은 그래프는 매개변수 $(10, 3, 0, 1)$인 강한 정칙 그래프입니다. $\{1, 2\}$의 이웃은 $\{3, 4\}$, $\{3, 5\}$, $\{4, 5\}$로 셋입니다. 서로소인 두 꼭짓점과 모두 서로소이려면 남은 원소가 하나뿐이라 공통 이웃이 없습니다. 원소 하나를 나누어 갖는 두 꼭짓점의 합집합은 원소가 셋이고, 나머지 두 원소로 된 꼭짓점이 하나뿐인 공통 이웃입니다. (1)은 $3 \cdot 2 = 6 \cdot 1$입니다. 여그래프의 매개변수는 (2)에 의해 $(10, 6, 3, 4)$입니다.
:::

:::counterexample[꼭짓점 여섯의 사이클]
$V = \{0, 1, 2, 3, 4, 5\}$이고 $0$, $1$, $2$, $3$, $4$, $5$를 차례로 잇고 $5$와 $0$을 이은 그래프는 $2$-정칙이고 인접한 두 점의 공통 이웃은 늘 $0$개입니다. 그러나 $0$과 $2$의 공통 이웃은 $1$ 하나이고 $0$과 $3$의 공통 이웃은 없어서 (iv)가 성립하지 않습니다. 정칙 그래프라고 강한 정칙은 아닙니다.
:::

:::counterexample[한 점과 나머지를 이은 그래프]
$V = \{0, 1, 2, 3\}$이고 변이 $\{0, 1\}$, $\{0, 2\}$, $\{0, 3\}$인 그래프에서는 인접한 두 점의 공통 이웃이 늘 $0$개, 서로 다르고 인접하지 않은 두 점의 공통 이웃이 늘 $1$개입니다. (iii)과 (iv)는 성립하지만 차수가 $3$과 $1$이라 (ii)가 성립하지 않습니다.
:::

## 확인 질문

:::check[매개변수가 $(n, k, a, c)$인 강한 정칙 그래프가 삼각형을 갖지 않는 것은 언제인가?]
$a = 0$일 때입니다. 삼각형은 인접한 두 점과 그 공통 이웃이고, $k \ge 1$이라 인접한 두 점이 있기 때문입니다. 삼각형이 없으면 (1)에서 $k(k - 1) = (n - k - 1)c$입니다.
:::

:::check[매개변수가 $(8, 3, 1, 1)$인 강한 정칙 그래프가 있는가?]
없습니다. (1)의 왼쪽은 $3 \cdot 1 = 3$이고 오른쪽은 $4 \cdot 1 = 4$입니다.
:::

:::check[$G$와 $\overline{G}$가 둘 다 연결 그래프인 강한 정칙 그래프의 매개변수는 어떤 조건을 만족하는가?]
(4)에 의해 $c \ge 1$이고, 여그래프에 대해서 $n - 2k + a \ge 1$입니다. $n - 2k + a = 0$이면 $\overline{G}$가 완전그래프들을 나란히 놓은 것이고, 꼭짓점 넷의 사이클이 그런 예입니다.
:::
