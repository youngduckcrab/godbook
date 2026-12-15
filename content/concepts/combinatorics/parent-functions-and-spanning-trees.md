---
title: 부모 함수와 생성나무
title_en: Parent Functions and Spanning Trees
aliases: [뿌리가 있는 생성나무, 뿌리 쪽 이웃, r을 뿌리로 하는 부모 함수, rooted spanning tree, spanning arborescence, parent pointer]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 그래프 G의 꼭짓점 r을 정하고 r이 아닌 꼭짓점마다 이웃 하나를 대응시킨 함수를 r을 뿌리로 하는 부모 함수라 한다. 순환이 없는 부모 함수 f의 변 {v, f(v)}를 모으면 생성나무가 되고, 거꾸로 생성나무에서 v마다 r로 가는 경로의 다음 꼭짓점을 잡으면 순환이 없는 부모 함수가 된다. 두 대응은 서로 역이므로 순환이 없는 부모 함수의 개수는 생성나무의 개수와 같다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, number-of-functions, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, unique-paths-in-a-tree, characterizations-of-trees, edges-of-a-tree, spanning-tree, determinant-of-parent-function-matrix]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.13 Spanning arborescences, Proposition 5.13.1 과 그 증명, p.222–227 (g.txt:10429–10612); 5.14.1 Introduction, Example 5.14.1, p.227–228 (10621–10675); 5.14.6 Preparations for the proof, Lemma 5.14.10 과 그 증명, p.235–236 (11041–11096); 5.14.7 The Matrix-Tree Theorem: proof, Lemma 5.14.11 (a) 와 그 증명, p.237 (11129–11147); Lemma 5.14.13 의 둘째 증명 Case 2 와 Claim 0 의 증명, p.242–243 (11396–11434)"
    checked: original
    note: "Proposition 5.13.1 은 다중그래프 G 와 꼭짓점 r 에 대하여, 변마다 두 방향의 화살을 둔 방향 그래프 G^bidir 의 r 로 가는 spanning arborescence 에서 화살을 변으로 돌린 것이 G 의 생성나무이고, 이 대응이 전단사라고 진술한다. r 로 가는 arborescence 에서는 r 이 아닌 꼭짓점마다 나가는 화살이 하나이므로, 그 화살의 끝을 대응시키면 이 항목의 r 을 뿌리로 하는 부모 함수가 된다. 이 항목은 방향 그래프를 두지 않고 함수로 같은 대응을 진술한다. 출처의 증명은 (a)를 arborescence 의 여러 동치 조건(Theorem 5.10.5)으로 보이고, 전사성은 생성나무의 변을 r 쪽으로 향하게 한 방향 그래프(Lemma 5.7.7)로 보인다. 단사성의 증명은 나무에서 s 에서 r 로 가는 경로가 변 e = {s, t} 로 시작하면 그 첫 변을 뗀 것이 t 에서 r 로 가는 경로여서 d(t, r) = d(s, r) − 1 이라는 것을 쓴다. (3)의 k_{f_T(v)} = k_v − 1 이 같은 생각이다. 이 항목은 방향 그래프의 동치 조건 대신 '나무의 판정' 항목의 (ii)와 '나무의 경로의 유일성' 항목의 (3)으로 증명한다. Lemma 5.14.10 은 사이클이 없고 r 에서 나가는 화살이 없으며 r 이 아닌 꼭짓점마다 나가는 화살이 하나인 방향 그래프가 r 로 가는 arborescence 라는 것을, u 에서 시작하는 가장 긴 경로를 잡아 그 끝이 r 임을 보여 증명한다. (2)의 연결성은 가장 긴 경로 대신 r 과 이어져 있지 않은 꼭짓점의 집합이 f 로 닫혀 있다는 것으로 보인다. Lemma 5.14.13 의 둘째 증명(p.242–243)은 r 로 가는 경로가 없는 꼭짓점의 집합 S 를 두고, 출발점이 S 에 있는 화살은 끝점도 S 에 있다는 것(Claim 0)을 쓴다. 이것이 같은 생각이다. Lemma 5.14.11 (a) 는 같은 가정에서 그 방향 그래프의 r 로 가는 spanning arborescence 가 자기 자신뿐임을 화살의 개수 |V| − 1 로 보이고, (4)의 T_{f_T} = T 의 증명이 같은 셈을 쓴다. Example 5.14.1(p.227–228)은 K₃ 의 생성나무 3 개를 그림으로 보인다. 예 'K₃의 부모 함수 네 개' 의 세 생성나무가 이것들이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 생성 부분그래프는 [[subgraph|부분그래프]]의 것이다. 걸음, 길이, 경로, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 나무는 [[tree|나무와 숲]]의 것이고, 생성나무는 [[spanning-tree|생성나무]]의 것이다. 부모 함수, 그 정의역, "순환이 없다"는 [[determinant-of-parent-function-matrix|부모 함수의 행렬의 행렬식]]의 것이다. 상, 전단사, 역함수, 원소의 개수 $|A|$는 [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[number-of-elements-is-unique]]의 것이다.

**$r$을 뿌리로 하는 부모 함수.** $G = (V, E)$가 그래프이고 $r \in V$라 하자. 함수 $f : V - \{r\} \to V$가 모든 $v \in V - \{r\}$에서 $f(v) \in \Gamma_G(v)$를 만족할 때, $f$를 **$r$을 뿌리로 하는 $G$의 부모 함수**라 한다. [[graph|그래프]]의 (2)의 (i)에 의해 $v \notin \Gamma_G(v)$이므로 $f(v) \ne v$이고, 따라서 $f$는 정의역이 $V - \{r\}$인 $V$ 위의 부모 함수이다. "$f$가 순환이 없다"는 이 부모 함수가 순환이 없다는 뜻이다. $V = \{r\}$이면 $r$을 뿌리로 하는 부모 함수는 빈 함수 하나뿐이다.

**부모 함수의 나무와 나무의 부모 함수.** $f$가 $r$을 뿌리로 하는 $G$의 부모 함수이면
$$
\begin{gathered}
E_f = \bigl\{ \{v, f(v)\} : v \in V - \{r\} \bigr\}, \\
T_f = (V, E_f)
\end{gathered}
$$
로 둔다. $T$가 $G$의 생성나무이고 $v \in V - \{r\}$이면, [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 $T$에서 $v$에서 $r$로 가는 경로가 정확히 하나 있다. 이것을 $p_v$라 하고 그 길이를 $k_v$라 하면 $v \ne r$이므로 $k_v \ge 1$이다. $v$에 $p_v(1)$을 대응시키는 함수 $V - \{r\} \to V$를 $f_T$로 쓴다. 곧 $f_T(v)$는 $T$에서 $v$에서 $r$로 가는 경로가 $v$ 다음에 지나는 꼭짓점이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $r \in V$이다.

1. (유한) $r$을 뿌리로 하는 $G$의 부모 함수 전체의 집합과 $G$의 생성나무 전체의 집합은 유한집합이다.
2. (부모 함수에서 생성나무로) $f$가 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수이면, $v$에 $\{v, f(v)\}$를 대응시키는 함수 $V - \{r\} \to E_f$는 전단사이고 $|E_f| = |V| - 1$이며, $T_f$는 $G$의 생성나무이다.
3. (생성나무에서 부모 함수로) $T$가 $G$의 생성나무이면 $f_T$는 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수이고, 모든 $v \in V - \{r\}$에서 $\{v, f_T(v)\}$는 $T$의 변이다. 또 $v \in V - \{r\}$이고 $f_T(v) \ne r$이면 $p_{f_T(v)}$는 $p_v$의 $1$부터 $k_v$까지의 부분이고 $k_{f_T(v)} = k_v - 1$이다.
4. (전단사) $f$가 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수이면 $f_{T_f} = f$이고, $T$가 $G$의 생성나무이면 $T_{f_T} = T$이다. 따라서 $f$에 $T_f$를 대응시키는 함수는 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수 전체의 집합에서 $G$의 생성나무 전체의 집합으로의 전단사이고, 그 역은 $T$에 $f_T$를 대응시키는 함수이다. 특히 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수의 개수는 $G$의 생성나무의 개수와 같고, 이 수는 $r$에 따라 달라지지 않는다. $G$가 연결 그래프인 것은 정확히 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수가 있을 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs, and spanning subgraphs are as in the entry on subgraphs. Walks, lengths, paths and parts of walks are as in the entry on walks and paths in a graph; being joined and connected graphs are as in the entry on connected graphs and components of a graph; trees are as in the entry on trees and forests; and spanning trees are as in the entry on spanning trees. Parent functions, their domains and acyclicity are as in the entry on the determinant of the matrix of a parent function. Images, bijections, inverse functions and the number of elements $|A|$ are as in the corresponding entries.

**Parent functions rooted at $r$.** Let $G = (V, E)$ be a graph and $r \in V$. A function $f : V - \{r\} \to V$ with $f(v) \in \Gamma_G(v)$ for all $v \in V - \{r\}$ is called a **parent function of $G$ rooted at $r$**. Since $v \notin \Gamma_G(v)$, we have $f(v) \ne v$, so $f$ is a parent function on $V$ with domain $V - \{r\}$; "$f$ is acyclic" means that this parent function is acyclic. If $V = \{r\}$, the only parent function rooted at $r$ is the empty function.

**The tree of a parent function and the parent function of a tree.** If $f$ is a parent function of $G$ rooted at $r$, put $E_f = \{ \{v, f(v)\} : v \in V - \{r\} \}$ and $T_f = (V, E_f)$. If $T$ is a spanning tree of $G$ and $v \in V - \{r\}$, there is exactly one path in $T$ from $v$ to $r$; call it $p_v$ and its length $k_v$, so $k_v \ge 1$ since $v \ne r$. Write $f_T$ for the function $V - \{r\} \to V$ sending $v$ to $p_v(1)$. Thus $f_T(v)$ is the vertex visited right after $v$ by the path in $T$ from $v$ to $r$.

The following hold. Below, $G = (V, E)$ is a graph and $r \in V$.

1. (Finiteness) The set of parent functions of $G$ rooted at $r$ and the set of spanning trees of $G$ are finite.
2. (From parent functions to spanning trees) If $f$ is an acyclic parent function of $G$ rooted at $r$, then the map $V - \{r\} \to E_f$ sending $v$ to $\{v, f(v)\}$ is a bijection, $|E_f| = |V| - 1$, and $T_f$ is a spanning tree of $G$.
3. (From spanning trees to parent functions) If $T$ is a spanning tree of $G$, then $f_T$ is an acyclic parent function of $G$ rooted at $r$, and $\{v, f_T(v)\}$ is an edge of $T$ for every $v \in V - \{r\}$. Moreover, if $v \in V - \{r\}$ and $f_T(v) \ne r$, then $p_{f_T(v)}$ is the part of $p_v$ from $1$ to $k_v$, and $k_{f_T(v)} = k_v - 1$.
4. (Bijection) If $f$ is an acyclic parent function of $G$ rooted at $r$, then $f_{T_f} = f$; if $T$ is a spanning tree of $G$, then $T_{f_T} = T$. Hence the map sending $f$ to $T_f$ is a bijection from the set of acyclic parent functions of $G$ rooted at $r$ onto the set of spanning trees of $G$, and its inverse sends $T$ to $f_T$. In particular, the number of acyclic parent functions of $G$ rooted at $r$ equals the number of spanning trees of $G$, and this number does not depend on $r$. $G$ is connected exactly when there is an acyclic parent function of $G$ rooted at $r$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1), (L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted fact that differences of integers are integers.
:::

## 직관

생성나무에 뿌리 $r$을 정하면, $r$이 아닌 꼭짓점마다 "뿌리 쪽으로 한 걸음 가면 닿는 이웃"이 하나씩 정해집니다. 그 이웃을 부모라 부르면 생성나무는 부모를 가리키는 화살표의 모음이 되고, 부모를 따라가면 언젠가 뿌리에 닿으므로 순환이 없습니다((3)).

거꾸로 꼭짓점마다 이웃 하나를 부모로 정했을 때 부모를 따라가다 제자리로 돌아오는 고리만 없으면, 모든 꼭짓점이 부모를 따라 뿌리에 닿고 변 $\{v, \text{부모}\}$는 꼭짓점보다 하나 적은 $|V| - 1$개여서 생성나무가 됩니다((2)). 두 방향은 서로를 되돌리므로((4)) 생성나무를 세는 일은 순환이 없는 부모 함수를 세는 일과 같습니다. 부모 함수는 꼭짓점마다 이웃 하나를 따로따로 고르는 것이어서 행렬의 행마다 조각을 하나씩 고르는 셈과 잘 맞고, 그것이 행렬-나무 정리가 쓰는 길입니다.

## 증명

:::idea
(2)는 변 $\{v, f(v)\}$가 서로 다르다는 것(같으면 $v$와 $f(v)$가 서로를 가리켜 순환이 생긴다)과, $r$과 이어져 있지 않은 꼭짓점 전체의 집합이 $f$로 닫혀 있어 비어야 한다는 것이다. 그러면 연결이고 변이 $|V| - 1$개이므로 나무이다. (3)은 $p_v$의 꼬리가 $f_T(v)$에서 $r$로 가는 경로이므로 길이가 하나 줄어든다는 것이고, 닫힌 집합에서 길이가 가장 짧은 꼭짓점을 잡으면 어긋난다. (4)의 $T_{f_T} = T$는 변의 개수로, $f_{T_f} = f$는 둘이 다른 꼭짓점 전체의 집합이 $f$로 닫혀 있다는 것으로 보인다.
:::

:::hint
(2)에서 $D$를 $T_f$에서 $r$과 이어져 있지 않은 꼭짓점 전체의 집합이라 하십시오. $v \in D$이면 $v$와 $f(v)$는 $T_f$에서 인접하므로 $f(v)$도 $r$과 이어져 있을 수 없습니다.
:::

:::hint
(4)에서 $h = f_{T_f}$라 하면 $T_h = T_f$이므로 $E_h = E_f$입니다. $h(v) \ne f(v)$이면 변 $\{v, f(v)\}$가 $E_h$의 어떤 $\{w, h(w)\}$와 같은데, $w = v$일 수는 없습니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을 뜻한다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $V - \{r\}$은 원소를 $|V| - 1$개 갖는다. 함수 $f$가 $V$ 위의 부모 함수로서 순환이 없다는 것은, $f(C) \subseteq C$인 $V - \{r\}$의 공집합이 아닌 부분집합 $C$가 없다는 것이다.

**(1)의 증명.** [[number-of-functions|함수의 개수]]의 (3)에 의해 $V - \{r\}$에서 $V$로의 함수 전체의 집합은 유한집합이고, 부모 함수 전체의 집합은 그 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $G$의 생성나무는 $F \subseteq E$인 $(V, F)$ 꼴이다. $(V, F)$가 $G$의 생성나무인 $F$ 전체의 집합 $\Phi$는 $\mathscr{P}(E)$의 부분집합이고, [[graph|그래프]]의 (2)의 (iv)와 함수의 개수의 (5)의 (ii)에 의해 $\mathscr{P}(E)$는 유한집합이므로 $\Phi$도 유한집합이다. $G$의 생성나무 전체의 집합은 $F$에 $(V, F)$를 대응시키는 함수에 의한 $\Phi$의 상이므로, [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다.

**(2)의 증명.** $f$가 순환이 없다고 하자. $v \in V - \{r\}$이면 $f(v) \in \Gamma_G(v)$이므로 $\{v, f(v)\} = \{f(v), v\} \in E$이다. 따라서 $E_f \subseteq E$이고, $E_f$의 원소는 $V$의 부분집합이므로 [[subgraph|부분그래프]]의 (1)에 의해 $T_f = (V, E_f)$는 $G$의 생성 부분그래프이다.

$v$에 $\{v, f(v)\}$를 대응시키는 함수는 $E_f$의 정의에 의해 전사이다. 단사임을 보이려고 $v \ne w$이고 $\{v, f(v)\} = \{w, f(w)\}$라 하자. $w \in \{v, f(v)\}$이고 $w \ne v$이므로 $w = f(v)$이고, 같은 까닭으로 $v = f(w)$이다. 그러면 $C = \{v, w\}$는 $V - \{r\}$의 공집합이 아닌 부분집합이고 $f(C) = \{w, v\} \subseteq C$이므로 $f$가 순환이 없다는 것에 어긋난다. 따라서 이 함수는 전단사이고, [[number-of-elements-is-unique]]의 2에 의해 $|E_f| = |V - \{r\}| = |V| - 1$이다.

$D$를 $T_f$에서 $r$과 이어져 있지 않은 꼭짓점 전체의 집합이라 하자. 걸음의 (1)의 (ii)에 의해 $r$은 $r$과 이어져 있으므로 $D \subseteq V - \{r\}$이다. $v \in D$라 하자. $\{v, f(v)\} \in E_f$이므로 걸음의 (1)의 (iii)에 의해 $v$와 $f(v)$는 $T_f$에서 이어져 있다. $f(v) \notin D$이면 $f(v)$와 $r$이 이어져 있으므로, 성분의 (1)(이음 관계가 동치관계라는 것)에 의해 $v$와 $r$이 이어져 있어 $v \in D$에 어긋난다. 따라서 $f(D) \subseteq D$이다. $f$가 순환이 없으므로 $D = \emptyset$이다. 곧 모든 꼭짓점이 $T_f$에서 $r$과 이어져 있고, 성분의 (1)에 의해 모든 두 꼭짓점이 이어져 있으므로 $T_f$는 연결 그래프이다. $T_f$는 연결 그래프이고 변이 $|V| - 1$개이므로 [[characterizations-of-trees|나무의 판정]]의 (ii)에서 (i)로 나무이고, 따라서 $G$의 생성나무이다.

**(3)의 증명.** $T = (V, F)$가 $G$의 생성나무라 하자. $v \in V - \{r\}$이면 $p_v$는 $T$의 걸음이므로 $\{p_v(0), p_v(1)\} = \{v, f_T(v)\} \in F$이고, 따라서 $\{v, f_T(v)\}$는 $T$의 변이다. $F \subseteq E$이므로 $f_T(v) \in \Gamma_G(v)$이고, $f_T$는 $r$을 뿌리로 하는 $G$의 부모 함수이다.

$v \in V - \{r\}$이고 $u = f_T(v) \ne r$이라 하자. 걸음의 (2)의 (iii)에 의해 $p_v$의 $1$부터 $k_v$까지의 부분은 $T$에서 $p_v(1) = u$에서 $p_v(k_v) = r$로 가는 길이 $k_v - 1$인 경로이다. $T$에서 $u$에서 $r$로 가는 경로는 $p_u$ 하나뿐이므로 $p_u$는 이 부분이고, 걸음의 (1)의 (i)에 의해 $k_u = k_v - 1$이다.

$f_T(C) \subseteq C$인 $V - \{r\}$의 공집합이 아닌 부분집합 $C$가 있다고 하자. $\{k_v : v \in C\}$는 공집합이 아니고 $0$으로 아래로 유계인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소가 있고, 그 값을 갖는 $v \in C$를 잡자. $u = f_T(v) \in C \subseteq V - \{r\}$이므로 $u \ne r$이고, 위에서 보인 것에 의해 $k_u = k_v - 1 < k_v$이다. 이것은 $k_v$가 최소라는 것에 어긋난다. 따라서 $f_T$는 순환이 없다.

**(4)의 증명.** $T = (V, F)$가 $G$의 생성나무라 하자. (3)에 의해 $f_T$는 순환이 없고 모든 $v$에서 $\{v, f_T(v)\} \in F$이므로 $E_{f_T} \subseteq F$이다. (2)에 의해 $|E_{f_T}| = |V| - 1$이고, [[spanning-tree|생성나무]]의 (3)에 의해 $|F| = |V| - 1$이다. 유한집합의 부분집합의 2에 의해 $E_{f_T} = F$이므로 $T_{f_T} = (V, F) = T$이다.

$f$가 $r$을 뿌리로 하는 $G$의 순환이 없는 부모 함수라 하자. (2)에 의해 $T_f$는 $G$의 생성나무이므로 $h = f_{T_f}$가 정해지고, (3)에 의해 $h$는 순환이 없는 부모 함수이다. 방금 보인 것을 $T_f$에 쓰면 $T_h = T_{f_{T_f}} = T_f$이므로 $E_h = E_f$이다. $B = \{v \in V - \{r\} : h(v) \ne f(v)\}$로 두고 $B \ne \emptyset$이라 하자. $v \in B$이면 $\{v, f(v)\} \in E_f = E_h$이므로 $\{v, f(v)\} = \{w, h(w)\}$인 $w \in V - \{r\}$이 있다. $w = v$이면 $f(v) \ne v$, $h(v) \ne v$이므로 [[graph|그래프]]의 (1)의 (iii)에 의해 $f(v) = h(v)$가 되어 $v \in B$에 어긋난다. 따라서 $w \ne v$이고, $w \in \{v, f(v)\}$이므로 $w = f(v)$, $v \in \{w, h(w)\}$이므로 $h(w) = v$이다. 곧 $f(v) \in V - \{r\}$이고 $h(f(v)) = v$이다. $f(f(v)) = v$라면 $C = \{v, f(v)\}$는 $V - \{r\}$의 공집합이 아닌 부분집합이고 $f(C) \subseteq C$이므로 $f$가 순환이 없다는 것에 어긋난다. 따라서 $f(f(v)) \ne v = h(f(v))$이고 $f(v) \in B$이다. 곧 $f(B) \subseteq B$인데 $f$는 순환이 없으므로 $B = \emptyset$이어야 하고, 이것은 가정에 어긋난다. 따라서 $B = \emptyset$이고, 두 함수는 정의역 $V - \{r\}$의 모든 점에서 값이 같으므로 $h = f$이다.

순환이 없는 부모 함수 전체의 집합을 $\mathcal{A}$, 생성나무 전체의 집합을 $\mathcal{T}$라 하고, (2)와 (3)에 의해 정해지는 함수 $\alpha : \mathcal{A} \to \mathcal{T}$, $\alpha(f) = T_f$와 $\beta : \mathcal{T} \to \mathcal{A}$, $\beta(T) = f_T$를 생각하자. 위에서 보인 것은 모든 $f \in \mathcal{A}$에서 $\beta(\alpha(f)) = f$이고 모든 $T \in \mathcal{T}$에서 $\alpha(\beta(T)) = T$라는 것이다. 따라서 [[inverse-function|역관계와 역함수]]에 의해 $\alpha$는 전단사이고 그 역은 $\beta$이다. (1)에 의해 두 집합은 유한집합이므로 [[number-of-elements-is-unique]]의 2에 의해 $|\mathcal{A}| = |\mathcal{T}|$이다. $|\mathcal{T}|$는 $r$과 상관없이 정해지는 수이다. 마지막으로 [[spanning-tree|생성나무]]의 (1)에 의해 $G$가 연결 그래프인 것은 정확히 $\mathcal{T} \ne \emptyset$일 때이고, 이것은 $\mathcal{A} \ne \emptyset$과 같다.
:::

## 예시와 반례

:::example[K₃의 부모 함수 네 개]
$K_3$에서 $r = 1$로 정하면 $1$을 뿌리로 하는 부모 함수 $f$는 $f(2) \in \{1, 3\}$, $f(3) \in \{1, 2\}$를 골라 정하므로 $2 \cdot 2 = 4$개입니다.

- $f(2) = 1$, $f(3) = 1$: 변이 $\{2, 1\}$, $\{3, 1\}$인 생성나무.
- $f(2) = 1$, $f(3) = 2$: 변이 $\{2, 1\}$, $\{3, 2\}$인 생성나무.
- $f(2) = 3$, $f(3) = 1$: 변이 $\{2, 3\}$, $\{3, 1\}$인 생성나무.
- $f(2) = 3$, $f(3) = 2$: $C = \{2, 3\}$에서 $f(C) = C$이므로 순환이 없지 않습니다. 이때 $E_f = \{\{2, 3\}\}$은 변이 하나뿐이어서 $T_f$는 생성나무가 아닙니다.

순환이 없는 것은 셋이므로 (4)에 의해 $K_3$의 생성나무는 이 세 개뿐이고, $r = 2$나 $r = 3$으로 바꾸어 세어도 $3$개입니다.
:::

:::example[나무에서 부모 함수 읽기]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{2, 4\}$인 나무 $T$에서 $r = 3$이라 합시다. $3$으로 가는 경로는 $1, 2, 3$과 $2, 3$과 $4, 2, 3$이므로 $f_T(1) = 2$, $f_T(2) = 3$, $f_T(4) = 2$입니다. $p_1$의 $1$부터 $2$까지의 부분 $2, 3$이 $p_2$이고, (3)대로 길이가 $2$에서 $1$로 줄었습니다. $E_{f_T} = \{\{1, 2\}, \{2, 3\}, \{4, 2\}\}$는 $T$의 변 집합 그대로입니다.
:::

:::counterexample[연결 그래프가 아닐 때]
$V = \{1, 2, 3\}$이고 변이 $\{2, 3\}$ 하나인 그래프에서 $r = 1$이면, 부모 함수는 $f(2) = 3$, $f(3) = 2$ 하나뿐이고 순환이 없지 않습니다. 이 그래프는 연결 그래프가 아니어서 생성나무가 없고, (4)대로 순환이 없는 부모 함수도 없습니다. $r = 2$로 바꾸면 $\Gamma(1) = \emptyset$이어서 $f(1)$을 고를 수 없으므로 $2$를 뿌리로 하는 부모 함수는 아예 없습니다.
:::

## 확인 질문

:::check[G 가 나무이면 r 을 뿌리로 하는 순환이 없는 부모 함수는 몇 개인가?]
하나입니다. $G$의 생성나무 $(V, F)$는 [[spanning-tree|생성나무]]의 (3)에 의해 변이 $|V| - 1$개이고, $G$도 나무이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|E| = |V| - 1$입니다. $F \subseteq E$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $F = E$, 곧 생성나무는 $G$ 자신뿐이고, (4)에 의해 순환이 없는 부모 함수는 $f_G$ 하나입니다.
:::

:::check[앞 예의 나무 T 에서 r = 1 로 바꾸면 f_T 는 무엇인가?]
$1$로 가는 경로는 $2, 1$과 $3, 2, 1$과 $4, 2, 1$이므로 $f_T(2) = 1$, $f_T(3) = 2$, $f_T(4) = 2$입니다. 정의역이 $\{1, 2, 4\}$에서 $\{2, 3, 4\}$로 바뀌고 $2$의 값도 $3$에서 $1$로 바뀌지만, 변 $\{v, f_T(v)\}$를 모은 집합은 둘 다 $T$의 변 집합입니다.
:::
