---
title: 단체 복합체의 예
title_en: Examples of Simplicial Complexes
aliases: [꽉 찬 단체, 단체의 둘레, 그래프의 복합체, 뿔, 꼭짓점 하나를 더한 뿔, 대각선으로 나눈 정사각형, full simplex, boundary of a simplex, complex of a graph, cone, cone on a complex, square divided by a diagonal]
kind: proposition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 정수의 유한집합 V 의 공집합이 아닌 부분집합 전체(꽉 찬 단체)와 V 자신을 뺀 것(단체의 둘레), 그래프의 꼭짓점과 변으로 이루어진 1차원 복합체, 복합체에 새 꼭짓점 w 를 붙인 뿔 Cone_w(K), 대각선으로 나눈 정사각형과 그 둘레가 단체 복합체임을 보이고, 각각의 꼭짓점 집합과 p-단체의 개수를 센다. 뿔의 단체는 원래 복합체의 단체, {w}, 원래 단체에 w 를 더한 것 가운데 정확히 하나라는 것도 진술한다.
requires: [set, subset, set-operations, power-set, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, binomial-coefficient, number-of-subsets-of-given-size, graph, abstract-simplicial-complex, subcomplex-and-skeleton]
proof: full
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Example 4.1.2, p.55; Example 4.1.4 와 Example 4.1.5, p.57; Definition 4.1.15 뒤의 뿔 문단, p.58"
    checked: original
    note: "출처는 복합체 K 와 점 w 에서 뿔 w ∗ K 를, K 의 단체 σ = [a_0, …, a_p] 마다 [w, a_0, …, a_p] 와 그 모든 부분을 넣어 만든다고 적고, 차원이 p > 0 인 단체는 차원이 p − 1 인 단체의 뿔로 얻을 수 있다고 적는다. (4)는 w 가 K 의 꼭짓점이 아니라는 조건을 두고 이 구성을 집합으로 정의해 단체 복합체임을 보이며, (4)의 (iv)의 '꽉 찬 단체의 뿔은 꽉 찬 단체' 가 뒤 문장의 집합판이다. 이 사이트는 기호 ∗ 를 쓰지 않고 Cone_w(K) 로 쓴다. Example 4.1.2(p.55)는 그래프(hypergraph 의 경우)를 꼭짓점과 변으로 된 복합체로 보는 예이고(출처는 고리를 허락한다), (3)의 그래프의 복합체와 같은 발상이다. Example 4.1.4(p.57)의 정사각형의 둘레(변 e_1, …, e_4)는 (5)의 P 와, Example 4.1.5 의 대각선 e_5 로 나눈 속 찬 정사각형은 (5)의 Q 와 같은 꼴이다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Example 'Homology Group of Boundary of Triangle', 5HomologyGroups.tex:1377–1472; Example 'Homology Group of Boundary of Square', :1474–1580; Example 'Homology Group of Triangulated Boundary of Square', :1582–1743"
    checked: original
    note: "(2)의 |V| = 3 인 단체의 둘레는 Example 'Homology Group of Boundary of Triangle' 이 1412 에 적은 복합체(꼭짓점 셋과 변 셋)와 같은 꼴이다. (5)의 둘레 P 는 Example 'Homology Group of Boundary of Square' 가 1521–1527 에 적은 복합체(꼭짓점 넷과 변 넷)와 같은 꼴이다. (5)의 Q 는 Example 'Homology Group of Triangulated Boundary of Square' 가 1628–1650 에 적은 복합체(대각선 {a_0, a_2} 와 2-단체 둘)와 같은 꼴이다. 그 예의 제목과 그림의 제목(1625)은 'Triangulated Boundary of Square' 이지만 본문(1628)은 대각선으로 두 삼각형으로 나눈 정사각형을 다룬다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:34–37"
    checked: original
    note: "출처는 꼭짓점 집합을 [n] 으로 두는 유한 단체 복합체를 다룬다. (1)의 꽉 찬 단체에서 V = {1, …, n} 으로 두면 그 꼴이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, 복합체의 차원, 생성하는 단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 $q$-뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이다. 멱집합 $\mathscr{P}(V)$, 원소가 $k$개인 부분집합 전체 $\mathscr{P}_k(V)$와 이항계수 $C(n, k)$는 [[power-set|멱집합]], [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], [[binomial-coefficient|이항계수]]의 것이다.

**뿔.** $K$가 단체 복합체이고 $w \in \mathbb{Z}$이며 $w \notin V(K)$일 때
$$
\begin{aligned}
\operatorname{Cone}_w(K) = K &\cup \{\sigma \cup \{w\} : \sigma \in K\} \\
&\cup \{\{w\}\}
\end{aligned}
$$
를 $K$ 위의 꼭짓점 $w$의 **뿔**(cone)이라 한다.

**그래프의 복합체.** $G = (V, E)$가 그래프이고 $V \subseteq \mathbb{Z}$일 때 $K(G) = \{\{v\} : v \in V\} \cup E$로 쓰고, 이것을 그래프 $G$의 **복합체**라 한다.

다음이 성립한다. $n = |V|$이다.

1. (꽉 찬 단체) $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 $\mathscr{P}(V) - \{\emptyset\}$은 단체 복합체이다. 이것을 $V$ 위의 **꽉 찬 단체**(full simplex)라 한다. 그 꼭짓점 집합은 $V$이고, 극대 단체는 $V$ 하나뿐이며, 차원은 $n - 1$이다. 모든 정수 $p$에서 그 $p$-단체 전체는 $\mathscr{P}_{p+1}(V)$이고 그 개수는 $C(n, p + 1)$이다. 원소가 하나인 $V = \{v\}$이면 $\mathscr{P}(V) - \{\emptyset\} = \{\{v\}\}$이고, 이것을 **점 복합체**라 한다. 또 $w \in V$이면 꽉 찬 단체의 모든 단체 $\tau$에서 $\tau \cup \{w\}$도 그 단체이다. $K$가 단체 복합체이고 $\sigma \in K$이면 $\sigma$ 위의 꽉 찬 단체는 $K$의 부분 복합체이고, $\{\sigma\}$가 생성하는 단체 복합체와 같다.
2. (단체의 둘레) $V$가 $\mathbb{Z}$의 유한 부분집합이고 $n \ge 2$이면 $\mathscr{P}(V) - \{\emptyset, V\}$는 단체 복합체이다. 이것을 $V$ 위의 **단체의 둘레**(boundary of a simplex)라 한다. 그 꼭짓점 집합은 $V$이고, 꽉 찬 단체의 부분 복합체이며, 차원은 $n - 2$이다. 정수 $p \ne n - 1$에서 그 $p$-단체 전체는 꽉 찬 단체의 것과 같고, $(n-1)$-단체는 없다. 꽉 찬 단체는 단체의 둘레에 $V$ 하나를 더한 것이다.
3. (그래프의 복합체) $G = (V, E)$가 그래프이고 $V \subseteq \mathbb{Z}$라 하자.
   - (i) $K(G)$는 단체 복합체이고, $V(K(G)) = V$, $K(G)^{(0)} = \{\{v\} : v \in V\}$, $K(G)^{(1)} = E$이며, $p \ge 2$인 모든 $p$에서 $K(G)^{(p)} = \emptyset$이다. $K(G)$의 차원은 $E \ne \emptyset$이면 $1$, $E = \emptyset$이면 $0$이다.
   - (ii) 원소를 $2$개 갖는 집합 $e$의 공집합이 아닌 부분집합은 $e$와, $e$의 두 원소 $u$, $u'$에 대한 $\{u\}$, $\{u'\}$뿐이다.
   - (iii) 거꾸로 $K$가 빈 복합체가 아니고 $p \ge 2$인 모든 $p$에서 $K^{(p)} = \emptyset$인 단체 복합체이면 $(V(K), K^{(1)})$은 그래프이고, 이 그래프를 $G$라 하면 $K = K(G)$이다.
4. (뿔) $K$가 단체 복합체이고 $w \in \mathbb{Z} - V(K)$이며 $C = \operatorname{Cone}_w(K)$라 하자.
   - (i) $C$는 단체 복합체이고 $V(C) = V(K) \cup \{w\}$이며, $K$는 $C$의 부분 복합체이다.
   - (ii) $C$의 단체 $\tau$는 다음 셋 가운데 정확히 하나이다: $w \notin \tau$이고 $\tau \in K$, $\tau = \{w\}$, 어떤 $\sigma \in K$에 대하여 $\tau = \sigma \cup \{w\}$. 이때 $\sigma = \tau - \{w\}$이다. 특히 $C$의 단체 가운데 $w$를 원소로 갖지 않는 것은 정확히 $K$의 단체이다.
   - (iii) $\sigma \in K$에 $\sigma \cup \{w\}$를 대응시키는 함수는 $K$에서 $\{\tau \in C : w \in \tau,\ \tau \ne \{w\}\}$로의 전단사이고, $|\sigma \cup \{w\}| = |\sigma| + 1$이다. 따라서 $p \ge 1$이면 이 함수는 $K^{(p-1)}$에서 $\{\tau \in C^{(p)} : w \in \tau\}$로의 전단사이고, $C^{(p)}$는 서로소인 두 집합 $K^{(p)}$와 $\{\sigma \cup \{w\} : \sigma \in K^{(p-1)}\}$의 합집합이다. $C^{(0)} = K^{(0)} \cup \{\{w\}\}$이다.
   - (iv) $C$의 모든 단체 $\tau$에서 $\tau \cup \{w\} \in C$이다. $\operatorname{Cone}_w(\emptyset) = \{\{w\}\}$이다. $L$이 $K$의 부분 복합체이면 $\operatorname{Cone}_w(L)$은 $C$의 부분 복합체이다. $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이고 $w \notin V$이면, $V$ 위의 꽉 찬 단체의 뿔은 $V \cup \{w\}$ 위의 꽉 찬 단체이다.
5. (대각선으로 나눈 정사각형) $Q$를 $\{\{0, 1, 2\}, \{0, 2, 3\}\}$이 생성하는 단체 복합체라 하자. 그러면 $V(Q) = \{0, 1, 2, 3\}$이고
   $$
   \begin{aligned}
   Q^{(1)} = \{&\{0, 1\}, \{1, 2\}, \{2, 3\}, \\
   &\{0, 3\}, \{0, 2\}\}, \\
   Q^{(2)} = \{&\{0, 1, 2\}, \{0, 2, 3\}\}
   \end{aligned}
   $$
   이며 $p \ge 3$에서 $Q^{(p)} = \emptyset$이다. 따라서 $|Q^{(0)}| = 4$, $|Q^{(1)}| = 5$, $|Q^{(2)}| = 2$이고 $Q$의 차원은 $2$이다. 꼭짓점 집합이 $\{0, 1, 2, 3\}$이고 변 집합이 $\{\{0, 1\}, \{1, 2\}, \{2, 3\}, \{0, 3\}\}$인 그래프를 $C_\square$라 하면, 그 복합체 $P = K(C_\square)$는 $Q$의 부분 복합체이고 $Q^{\le 1} = P \cup \{\{0, 2\}\}$이다. $P$를 정사각형의 **둘레**라 한다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$, $K^{(p)}$, the dimension of a complex and generated simplicial complexes are as in the entry on simplicial complexes, and subcomplexes and the $q$-skeleton $K^{\le q}$ are as in the entry on subcomplexes and skeleta. Graphs, vertices and edges are as in the entry on graphs. The power set $\mathscr{P}(V)$, the set $\mathscr{P}_k(V)$ of all subsets with $k$ elements and the binomial coefficient $C(n, k)$ are as in the entries on power sets, on the number of subsets of a given size and on binomial coefficients.

**Cones.** For a simplicial complex $K$ and $w \in \mathbb{Z}$ with $w \notin V(K)$,
$$
\begin{aligned}
\operatorname{Cone}_w(K) = K &\cup \{\sigma \cup \{w\} : \sigma \in K\} \\
&\cup \{\{w\}\}
\end{aligned}
$$
is called the **cone** on $K$ with apex $w$.

**The complex of a graph.** For a graph $G = (V, E)$ with $V \subseteq \mathbb{Z}$, write $K(G) = \{\{v\} : v \in V\} \cup E$ and call it the **complex** of the graph $G$.

The following hold, where $n = |V|$.

1. (Full simplex) If $V$ is a nonempty finite subset of $\mathbb{Z}$, then $\mathscr{P}(V) - \{\emptyset\}$ is a simplicial complex, called the **full simplex** on $V$. Its vertex set is $V$, its only maximal simplex is $V$, and its dimension is $n - 1$. For every integer $p$ its set of $p$-simplices is $\mathscr{P}_{p+1}(V)$, which has $C(n, p + 1)$ elements. If $V = \{v\}$ has one element, then $\mathscr{P}(V) - \{\emptyset\} = \{\{v\}\}$, called a **point complex**. If $w \in V$, then $\tau \cup \{w\}$ is a simplex of the full simplex for every simplex $\tau$ of it. If $K$ is a simplicial complex and $\sigma \in K$, then the full simplex on $\sigma$ is a subcomplex of $K$ and equals the simplicial complex generated by $\{\sigma\}$.
2. (Boundary of a simplex) If $V$ is a finite subset of $\mathbb{Z}$ with $n \ge 2$, then $\mathscr{P}(V) - \{\emptyset, V\}$ is a simplicial complex, called the **boundary of the simplex** on $V$. Its vertex set is $V$, it is a subcomplex of the full simplex, and its dimension is $n - 2$. For integers $p \ne n - 1$ its $p$-simplices are those of the full simplex, and it has no $(n-1)$-simplex. The full simplex is the boundary of the simplex with the single simplex $V$ added.
3. (Complex of a graph) Let $G = (V, E)$ be a graph with $V \subseteq \mathbb{Z}$.
   - (i) $K(G)$ is a simplicial complex, $V(K(G)) = V$, $K(G)^{(0)} = \{\{v\} : v \in V\}$, $K(G)^{(1)} = E$, and $K(G)^{(p)} = \emptyset$ for all $p \ge 2$. The dimension of $K(G)$ is $1$ if $E \ne \emptyset$ and $0$ if $E = \emptyset$.
   - (ii) The nonempty subsets of a set $e$ with $2$ elements are $e$ and $\{u\}$, $\{u'\}$ for the two elements $u$, $u'$ of $e$.
   - (iii) Conversely, if $K$ is a nonempty simplicial complex with $K^{(p)} = \emptyset$ for all $p \ge 2$, then $(V(K), K^{(1)})$ is a graph, and if $G$ denotes this graph, then $K = K(G)$.
4. (Cones) Let $K$ be a simplicial complex, $w \in \mathbb{Z} - V(K)$ and $C = \operatorname{Cone}_w(K)$.
   - (i) $C$ is a simplicial complex, $V(C) = V(K) \cup \{w\}$, and $K$ is a subcomplex of $C$.
   - (ii) Every simplex $\tau$ of $C$ is exactly one of the following: $w \notin \tau$ and $\tau \in K$; $\tau = \{w\}$; $\tau = \sigma \cup \{w\}$ for some $\sigma \in K$, in which case $\sigma = \tau - \{w\}$. In particular, the simplices of $C$ not containing $w$ are exactly the simplices of $K$.
   - (iii) The function sending $\sigma \in K$ to $\sigma \cup \{w\}$ is a bijection from $K$ onto $\{\tau \in C : w \in \tau,\ \tau \ne \{w\}\}$, and $|\sigma \cup \{w\}| = |\sigma| + 1$. Hence for $p \ge 1$ this function is a bijection from $K^{(p-1)}$ onto $\{\tau \in C^{(p)} : w \in \tau\}$, and $C^{(p)}$ is the union of the disjoint sets $K^{(p)}$ and $\{\sigma \cup \{w\} : \sigma \in K^{(p-1)}\}$. $C^{(0)} = K^{(0)} \cup \{\{w\}\}$.
   - (iv) $\tau \cup \{w\} \in C$ for every simplex $\tau$ of $C$. $\operatorname{Cone}_w(\emptyset) = \{\{w\}\}$. If $L$ is a subcomplex of $K$, then $\operatorname{Cone}_w(L)$ is a subcomplex of $C$. If $V$ is a nonempty finite subset of $\mathbb{Z}$ and $w \notin V$, then the cone on the full simplex on $V$ is the full simplex on $V \cup \{w\}$.
5. (Square divided by a diagonal) Let $Q$ be the simplicial complex generated by $\{\{0, 1, 2\}, \{0, 2, 3\}\}$. Then $V(Q) = \{0, 1, 2, 3\}$,
   $$
   \begin{aligned}
   Q^{(1)} = \{&\{0, 1\}, \{1, 2\}, \{2, 3\}, \\
   &\{0, 3\}, \{0, 2\}\}, \\
   Q^{(2)} = \{&\{0, 1, 2\}, \{0, 2, 3\}\},
   \end{aligned}
   $$
   and $Q^{(p)} = \emptyset$ for $p \ge 3$. Hence $|Q^{(0)}| = 4$, $|Q^{(1)}| = 5$, $|Q^{(2)}| = 2$, and $Q$ has dimension $2$. If $C_\square$ denotes the graph with vertex set $\{0, 1, 2, 3\}$ and edge set $\{\{0, 1\}, \{1, 2\}, \{2, 3\}, \{0, 3\}\}$, then its complex $P = K(C_\square)$ is a subcomplex of $Q$, and $Q^{\le 1} = P \cup \{\{0, 2\}\}$. $P$ is called the **perimeter** of the square.
:::

## 직관

꽉 찬 단체는 꼭짓점 $n$개를 모두 써서 만든 조각 하나와 그 가장자리 전체입니다. $n = 2$이면 선분, $n = 3$이면 속 찬 삼각형, $n = 4$이면 속 찬 사면체입니다. 단체의 둘레는 거기서 가장 큰 조각 하나($V$ 자신)만 떼어 낸 것으로, $n = 3$이면 삼각형의 둘레(원과 같은 모양), $n = 4$이면 사면체의 겉면(구면과 같은 모양)입니다. $n = 2$이면 선분의 속을 떼어 점 두 개만 남습니다.

꼭짓점이 정수인 그래프는 꼭짓점과 변만 있는 도형이라 그대로 차원이 $1$ 이하인 복합체가 되고, 거꾸로 차원이 $1$ 이하인 복합체는 그래프로 읽힙니다((3)). 다만 그래프는 꼭짓점이 하나 이상이어야 하므로 빈 복합체는 그래프가 아닙니다.

뿔은 복합체 $K$ 바깥에 점 $w$를 하나 찍고, $K$의 모든 조각을 $w$와 이어 한 차원 높은 조각을 만드는 것입니다. 선분을 뿔로 만들면 삼각형이 되고, 삼각형의 둘레를 뿔로 만들면 삼각형 세 개가 꼭대기 $w$에서 만나는 우산 모양, 곧 원뿔의 옆면(원판과 같은 모양)이 됩니다. $w$가 $K$의 꼭짓점이 아니어야 $\sigma \cup \{w\}$가 $\sigma$보다 정확히 꼭짓점 하나가 많아서 차원이 하나 올라갑니다((4)의 (iii)).

## 증명

:::idea
모두 [[abstract-simplicial-complex|단체 복합체]]의 정의의 세 조건을 확인하고 원소의 개수를 세는 것이다. 개수는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)로 센다. 뿔의 단체가 세 종류로 나뉘는 것은 $w$가 $K$의 어느 단체에도 들어 있지 않다는 데서 나온다.
:::

:::hint
(2)에서 $\tau \subseteq \sigma \subseteq V$이고 $\sigma \ne V$일 때 $\tau = V$라면 $V \subseteq \sigma$이므로 $\sigma = V$가 됩니다.
:::

:::hint
(4)의 (i)에서 조건 (ii)를 볼 때, $\sigma \cup \{w\}$의 공집합이 아닌 부분집합 $\tau$는 $w$를 원소로 갖는지에 따라 나눕니다. $w \in \tau$이면 $\tau - \{w\} \subseteq \sigma$입니다.
:::

:::proof
단체 복합체의 정의의 세 조건을 (i), (ii), (iii)으로, [[abstract-simplicial-complex|단체 복합체]]의 번호 붙은 성질을 "복합체의 (1)" 등으로 부른다.

**(1)의 증명.** $S = \mathscr{P}(V) - \{\emptyset\}$으로 두자. 조건 (i)은 정의 그대로이다. $\sigma \in S$이고 $\tau$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau \subseteq V$이므로 $\tau \in S$이다. $v \in V$이면 $\{v\}$는 $V$의 공집합이 아닌 부분집합이다. 따라서 $S$는 단체 복합체이고 복합체의 (1)에 의해 $V(S) = V$이다.

$V \ne \emptyset$이므로 $V \in S$이다. $\sigma \in S$이면 $\sigma \subseteq V$이므로 $\sigma$가 극대 단체이면 $\sigma = V$이고, 거꾸로 $V \subseteq \tau \in S$이면 $\tau \subseteq V$이므로 $\tau = V$이어서 $V$는 극대 단체이다. $p$-단체는 원소가 $p + 1$개인 $V$의 공집합이 아닌 부분집합인데, $p + 1 \ge 1$이면 원소가 $p + 1$개인 집합은 공집합이 아니고, $p + 1 \le 0$이면 그런 단체도 $\mathscr{P}_{p+1}(V)$의 원소도 없다(원소의 개수가 $p + 1 < 0$인 집합은 없고, 원소가 $0$개인 집합은 공집합이다). 따라서 $S^{(p)} = \mathscr{P}_{p+1}(V)$이고, 원소의 개수가 정해진 부분집합의 개수의 (1)에 의해 그 개수는 $C(n, p + 1)$이다. 특히 $S^{(n-1)} = \{V\}$는 공집합이 아니고, $p > n - 1$이면 $p + 1 > n$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, p + 1) = 0$, 곧 $S^{(p)} = \emptyset$이다. 복합체의 (4)에 의해 차원은 $n - 1$이다. $V = \{v\}$이면 $\{v\}$의 공집합이 아닌 부분집합은 $\{v\}$뿐이다. $w \in V$이고 $\tau \in S$이면 $\tau \cup \{w\}$는 $V$의 부분집합이고 $\tau$를 품어 공집합이 아니므로 $S$의 원소이다.

$K$가 단체 복합체이고 $\sigma \in K$라 하자. 복합체의 (1)에 의해 $\sigma$는 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이므로 $\sigma$ 위의 꽉 찬 단체 $S_\sigma$가 있다. $S_\sigma$의 원소는 $\sigma$의 공집합이 아닌 부분집합이므로 단체 복합체의 조건 (ii)에 의해 $K$의 원소이고, $S_\sigma \subseteq K$이므로 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 정의에 의해 $S_\sigma$는 $K$의 부분 복합체이다. $\{\sigma\}$가 생성하는 단체 복합체는 생성하는 단체 복합체의 정의에 의해 $\sigma$의 공집합이 아닌 부분집합 전체이므로 $S_\sigma$와 같다.

**(2)의 증명.** $B = \mathscr{P}(V) - \{\emptyset, V\}$로 두자. 조건 (i)은 정의 그대로이다. $\sigma \in B$이고 $\tau$가 $\sigma$의 공집합이 아닌 부분집합이면 $\tau \subseteq V$이다. $\tau = V$라면 $V \subseteq \sigma \subseteq V$이므로 $\sigma = V$가 되어 $\sigma \in B$에 어긋난다. 따라서 $\tau \in B$이다. $v \in V$이면 $\{v\}$는 원소를 $1$개 갖고 $V$는 원소를 $n \ge 2$개 가지므로 [[number-of-elements-is-unique]]에 의해 $\{v\} \ne V$이고, $\{v\} \in B$이다. 따라서 $B$는 단체 복합체이고 $V(B) = V$이며, $B \subseteq S$이므로 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 정의에 의해 $S$의 부분 복합체이다.

$V$의 부분집합 $\sigma$가 $\sigma = V$인 것은 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 정확히 $|\sigma| = n$일 때이다. 따라서 $p \ne n - 1$이면 $S^{(p)}$의 원소는 $V$와 달라서 $B^{(p)} = S^{(p)}$이고, $p = n - 1$이면 $S^{(n-1)} = \{V\}$이므로 $B^{(n-1)} = \emptyset$이다. $n - 2 \ge 0$이고 $n - 2 \ne n - 1$이므로 $|B^{(n-2)}| = C(n, n - 1) = C(n, 1) = n \ge 2$이다(이항계수의 (2), (3)). $p > n - 2$이면 $p = n - 1$이거나 $p > n - 1$이므로 $B^{(p)} = \emptyset$이다. 복합체의 (4)에 의해 $B$의 차원은 $n - 2$이다. 마지막으로 $S = B \cup \{V\}$는 $B$와 $S$의 정의에서 바로 나온다.

**(3)의 증명.** (ii) $e$가 원소를 $2$개 가지면 [[graph|그래프]]의 (1)의 (ii)에 의해 서로 다른 $u$, $u'$으로 $e = \{u, u'\}$이다. $\tau$가 $e$의 공집합이 아닌 부분집합이면 유한집합의 부분집합의 1에 의해 $1 \le |\tau| \le 2$이다. $|\tau| = 2$이면 같은 2에 의해 $\tau = e$이다. $|\tau| = 1$이면 $\tau = \{x\}$인 $x \in e$가 있고 $x = u$이거나 $x = u'$이다. 거꾸로 $e$, $\{u\}$, $\{u'\}$은 $e$의 공집합이 아닌 부분집합이다.

(i) [[graph|그래프]]의 정의에 의해 $V$는 공집합이 아닌 유한집합이고 $E \subseteq \mathscr{P}(V)$의 원소는 모두 원소를 $2$개 갖는다. $K(G)$의 원소는 $\{v\}$($v \in V$)이거나 변으로서 $V$의 공집합이 아닌 부분집합이다(조건 (i)). $\{v\}$의 공집합이 아닌 부분집합은 $\{v\}$뿐이고, 변 $e$의 공집합이 아닌 부분집합은 (ii)에 의해 $e$와 $e$의 원소 $u$에 대한 $\{u\}$뿐인데, $e \subseteq V$이므로 $\{u\} \in K(G)$이다(조건 (ii)). 조건 (iii)은 정의 그대로이다. 따라서 $K(G)$는 단체 복합체이고 복합체의 (1)에 의해 $V(K(G)) = V$이다. 원소가 $1$개인 원소는 $\{v\}$ 꼴이고(변은 원소가 $2$개이다), 원소가 $2$개인 원소는 정확히 변이며, 원소가 $3$개 이상인 원소는 없다. 차원은 $E \ne \emptyset$이면 $K(G)^{(1)} \ne \emptyset$이고 $p \ge 2$에서 $K(G)^{(p)} = \emptyset$이므로 $1$이고, $E = \emptyset$이면 $K(G) = K(G)^{(0)} \ne \emptyset$이므로 $0$이다(복합체의 (4)).

(iii) 복합체의 (1)에 의해 $V(K)$는 $\mathbb{Z}$의 유한 부분집합이고 $K \ne \emptyset$이므로 공집합이 아니다. $K^{(1)}$의 원소는 $V(K)$의 부분집합이고 원소를 $2$개 가지므로 $(V(K), K^{(1)})$은 그래프이다. 복합체의 (2)에 의해 $K$의 단체는 어떤 $p \ge 0$에서 $p$-단체이고, 가정에 의해 $p \in \{0, 1\}$이다. 따라서 $K = K^{(0)} \cup K^{(1)} = \{\{v\} : v \in V(K)\} \cup K^{(1)} = K(G)$이다(복합체의 (2)의 $K^{(0)}$).

**(4)의 증명.** 먼저 $\sigma \in K$이면 복합체의 (1)에 의해 $\sigma \subseteq V(K)$이고 $w \notin V(K)$이므로 $w \notin \sigma$이다. 따라서 원소 하나를 더하거나 빼기의 (a)에 의해 $|\sigma \cup \{w\}| = |\sigma| + 1$이고, $(\sigma \cup \{w\}) - \{w\} = \sigma$이다.

(i) $V' = V(K) \cup \{w\}$는 같은 (a)에 의해 $\mathbb{Z}$의 유한 부분집합이다. $C$의 원소는 $V(K) \subseteq V'$의 공집합이 아닌 부분집합이거나, $\sigma \cup \{w\}$ 꼴이거나 $\{w\}$로서 $V'$의 공집합이 아닌 부분집합이다(조건 (i)). 조건 (ii)를 보이려고 $\rho \in C$이고 $\tau$가 $\rho$의 공집합이 아닌 부분집합이라 하자. $\rho \in K$이면 $\tau \in K$이다. $\rho = \{w\}$이면 $\tau = \{w\}$이다. $\rho = \sigma \cup \{w\}$($\sigma \in K$)이고 $w \notin \tau$이면 $\tau \subseteq \sigma$이므로 $\tau \in K$이다. $w \in \tau$이면 $\tau - \{w\} \subseteq \sigma$이고, $\tau - \{w\} = \emptyset$이면 $\tau = \{w\}$이며, 그렇지 않으면 $\tau - \{w\} \in K$이고 $\tau = (\tau - \{w\}) \cup \{w\}$이다. 어느 경우든 $\tau \in C$이다. 조건 (iii)은 $v \in V(K)$이면 $\{v\} \in K$이고 $\{w\} \in C$인 것이다. 따라서 $C$는 단체 복합체이고 $V(C) = V'$이며, $K \subseteq C$이므로 $K$는 $C$의 부분 복합체이다.

(ii) $\tau \in C$는 정의에 의해 세 꼴 가운데 하나이다. $K$의 단체는 $w$를 원소로 갖지 않고, $\{w\}$와 $\sigma \cup \{w\}$는 $w$를 원소로 가지므로 첫째 꼴은 다른 두 꼴과 겹치지 않는다. $\{w\} = \sigma \cup \{w\}$이면 $\sigma = (\sigma \cup \{w\}) - \{w\} = \emptyset$이 되어 $\sigma \in K$에 어긋나므로 둘째와 셋째도 겹치지 않는다. 셋째 꼴에서 $\sigma = \tau - \{w\}$는 앞에서 보였다. 마지막 문장은 첫째 꼴만 $w$를 원소로 갖지 않는다는 것이다.

(iii) $\sigma \cup \{w\}$는 $w$를 원소로 갖고 (ii)에 의해 $\{w\}$와 다르다. $\sigma \cup \{w\} = \sigma' \cup \{w\}$이면 $w$를 빼서 $\sigma = \sigma'$이므로 이 함수는 단사이다. $w \in \tau \in C$이고 $\tau \ne \{w\}$이면 (ii)에 의해 $\tau$는 셋째 꼴이므로 전사이다. $p \ge 1$이면 $\{w\}$는 원소가 $1 < p + 1$개이므로 $C^{(p)}$에 들지 않고, $|\sigma \cup \{w\}| = p + 1$인 것은 정확히 $|\sigma| = p$, 곧 $\sigma \in K^{(p-1)}$일 때이다. 따라서 이 함수를 $K^{(p-1)}$로 제한하면 $\{\tau \in C^{(p)} : w \in \tau\}$로의 전단사이다. (ii)에 의해 $C^{(p)}$의 원소는 $w$를 갖지 않으면 $K^{(p)}$의 원소이고, 가지면 방금의 집합의 원소이며, 두 집합은 서로소이다. $p = 0$이면 원소가 $1$개인 $C$의 단체는 $K^{(0)}$의 원소이거나 $\{w\}$이다($\sigma \cup \{w\}$는 원소가 $2$개 이상이다).

(iv) $\tau \in C$이면 (ii)에 의해 $\tau \in K$이거나 $w \in \tau$이다. 앞의 경우 $\tau \cup \{w\} \in C$는 정의 그대로이고, 뒤의 경우 $\tau \cup \{w\} = \tau \in C$이다. $K = \emptyset$이면 정의의 앞의 두 집합이 공집합이다. $L$이 $K$의 부분 복합체이면 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $V(L) \subseteq V(K)$이므로 $w \notin V(L)$이고, $\operatorname{Cone}_w(L) \subseteq C$이다. 마지막으로 $S = \mathscr{P}(V) - \{\emptyset\}$이고 $w \notin V$라 하자. (1)에 의해 $V(S) = V$이다. $\operatorname{Cone}_w(S)$의 원소는 $V \cup \{w\}$의 공집합이 아닌 부분집합이다. 거꾸로 $\tau$가 $V \cup \{w\}$의 공집합이 아닌 부분집합이면, $w \notin \tau$일 때 $\tau \subseteq V$이므로 $\tau \in S$이고, $w \in \tau$일 때 $\tau - \{w\} \subseteq V$이므로 $\tau - \{w\} = \emptyset$이면 $\tau = \{w\}$, 아니면 $\tau = (\tau - \{w\}) \cup \{w\}$이고 $\tau - \{w\} \in S$이다.

**(5)의 증명.** $M = \{\{0, 1, 2\}, \{0, 2, 3\}\} \subseteq \mathscr{P}(\{0, 1, 2, 3\}) - \{\emptyset\}$이므로 복합체의 (5)의 (i)에 의해 $Q$는 단체 복합체이고 $V(Q) = \{0, 1, 2\} \cup \{0, 2, 3\} = \{0, 1, 2, 3\}$이다. $Q$의 원소는 $\{0, 1, 2\}$나 $\{0, 2, 3\}$의 공집합이 아닌 부분집합이다. 원소가 $2$개인 것은 앞의 집합에서 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$, 뒤의 집합에서 $\{0, 2\}$, $\{0, 3\}$, $\{2, 3\}$이고, 겹치는 $\{0, 2\}$를 한 번 세면 다섯 개이다. 원소가 $3$개인 것은 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 두 집합 자신뿐이고, 원소가 $4$개 이상인 것은 같은 1에 의해 없다. 복합체의 (4)에 의해 차원은 $2$이다.

$C_\square$는 꼭짓점 집합 $\{0, 1, 2, 3\}$이 공집합이 아니고 네 변이 원소를 $2$개씩 갖는 그 부분집합이므로 그래프이고, (3)의 (i)에 의해 $P = K(C_\square)$는 단체 복합체이다. $P$의 원소는 $Q$의 $0$-단체 넷과 $Q^{(1)}$의 원소 넷이므로 $P \subseteq Q$이고, $P$는 $Q$의 부분 복합체이다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (ii)에 의해 $Q^{\le 1} = Q^{(0)} \cup Q^{(1)}$이고, 이것은 $P$에 $\{0, 2\}$를 더한 것이다.
:::

## 예시와 반례

:::example[사면체의 겉면]
$V = \{0, 1, 2, 3\}$이면 $n = 4$이고, 꽉 찬 단체는 $p = 0, 1, 2, 3$에서 각각 $C(4, 1) = 4$, $C(4, 2) = 6$, $C(4, 3) = 4$, $C(4, 4) = 1$개의 $p$-단체를 갖습니다. 단체의 둘레는 $3$-단체 $\{0, 1, 2, 3\}$ 하나만 빠져 $4$, $6$, $4$개이고 차원은 $2$입니다. 이것이 사면체의 겉면 네 삼각형과 그 변 여섯, 꼭짓점 넷입니다.
:::

:::example[선분의 뿔은 삼각형]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$은 $\{0, 1\}$ 위의 꽉 찬 단체이고, $2 \notin V(K)$이므로
$$
\begin{aligned}
\operatorname{Cone}_2(K) = \{&\{0\}, \{1\}, \{0, 1\}, \{0, 2\}, \\
&\{1, 2\}, \{0, 1, 2\}, \{2\}\}
\end{aligned}
$$
입니다. 이것은 (4)의 (iv)대로 $\{0, 1, 2\}$ 위의 꽉 찬 단체입니다. (4)의 (iii)의 개수를 확인하면 $C^{(1)}$은 $K^{(1)}$의 원소 하나와 $K^{(0)}$의 원소에 $2$를 더한 둘을 합쳐 세 개입니다.
:::

:::counterexample[변이 모두 있어도 속이 차지 않은 삼각형]
$\{0, 1, 2\}$ 위의 단체의 둘레는 꼭짓점 셋과 변 셋을 모두 갖지만 $\{0, 1, 2\}$는 그 단체가 아닙니다. 단체 복합체에서는 가장자리가 모두 있어도 속 조각이 저절로 생기지 않으므로, 둘레와 꽉 찬 단체는 서로 다른 복합체입니다. 그 차이가 (2)의 마지막 문장의 $V$ 하나입니다.
:::

## 확인 질문

:::check[$V = \{0, 1, 2, 3, 4\}$ 위의 꽉 찬 단체에는 $2$-단체가 몇 개 있는가?]
$C(5, 3) = 10$개입니다. (1)에 의해 $2$-단체 전체는 원소가 $3$개인 $V$의 부분집합 전체 $\mathscr{P}_3(V)$입니다.
:::

:::check[$K = \{\{0\}, \{1\}\}$(점 두 개)의 뿔 $\operatorname{Cone}_5(K)$는 무엇인가?]
$\{\{0\}, \{1\}, \{0, 5\}, \{1, 5\}, \{5\}\}$입니다. 꼭짓점 $5$에서 두 점으로 가는 변 두 개로 이루어진 꺾인 선이고, $K$에 $1$-단체가 없으므로 뿔에는 $2$-단체가 없습니다.
:::
