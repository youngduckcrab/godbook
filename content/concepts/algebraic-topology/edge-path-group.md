---
title: 변 경로군
title_en: The Edge-Path Group of a Simplicial Complex
aliases: [변 경로, 닫힌 변 경로, 변 경로의 값, 변 경로군의 표시, edge path, edge-path group, edgepath group]
kind: definition
field: algebraic-topology
msc: ["57M05", "20F05"]
level: undergrad
summary: 연결된 단체 복합체와 그 그래프의 생성나무로 정하는 군이다. 단체에 함께 드는 꼭짓점의 순서쌍마다 생성원을 하나씩 두고, 단체에 함께 드는 세 꼭짓점마다 관계를 하나씩 두며, 나무의 변은 1 로 둔다. 나무에 없는 변만 생성원으로, 삼각형마다 하나씩만 관계로 두는 줄인 표시를 갖는다.
requires: [set, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, group, power-in-a-group, group-homomorphism, group-isomorphism, subgroup-generated-by-a-subset, finite-product-in-a-group, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, unique-paths-in-a-tree, tree, spanning-tree, edges-of-a-tree, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, free-group, universal-property-of-free-groups, free-basis-of-a-group, rank-of-a-free-group, normal-closure, group-presentation, changing-a-presentation]
sources:
  - ref: joswig-computing-invariants
    loc: "Fundamental Group 절, invariants-body.tex:556–562"
    checked: original
    note: "출처는 연결된 유한 단체 복합체 Δ 와 생성나무의 변 집합 S 에 대하여, S 에 없는 변을 생성원으로 하고 2-단체 w₀w₁w₂ 마다 (w₀w₁)(w₁w₂)(w₀w₂)⁻¹ = 1 을 관계로 하는 유한 표시 군을 E(Δ, S) 라 한다. S 에 드는 변의 자리는 항등원으로 읽는다. (4)의 줄인 표시가 이것이다. 이 항목은 꼭짓점의 순서쌍을 모두 생성원으로 두는 표시로 정의하고, 줄인 표시와 동형임을 (4)에서 증명한다. 출처의 E 대신 Edg 를 쓴다."
  - ref: robins-algebraic-topology
    loc: "The fundamental group of a simplicial complex 소절, arxiv_version.tex:812–846"
    checked: original
    note: "출처는 'edge-path group' 이라는 이름을 쓴다. 생성나무 T 에 없는 변 ⟨x_i, x_j⟩ 마다 닫힌 경로 g_ij 를 두고 g_ji = g_ij⁻¹ 로 적으며(823–824), 삼각형마다 g_ij g_jk g_ki = id 를, T 의 변에서는 g_ij = id 를 관계로 두어 유한 표시 군 G(C, T) 를 정한다(835–838). 여기의 x_{uv} 가 g_ij 에 해당한다. 기본군이 2-뼈대로만 정해진다는 문장(816)은 (5)의 (ii)와 같은 내용을 공간 쪽에서 말한 것이다. 841–845 는 나무 대신 모든 꼭짓점을 품는 축약가능한 부분 복합체를 써서 생성원을 더 줄이는 방법을 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
단체 복합체, 단체, 꼭짓점 집합 $V(K)$, $p$-단체 전체 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $2$-뼈대 $K^{\le 2}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 복합체의 그래프 $G_K = (V(K), K^{(1)})$과 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 생성나무는 [[spanning-tree|생성나무]], 걸음과 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 표시 $\langle S \mid R \rangle$, 관계 "$g = h$", "관계를 지킨다", 유한 표시는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, $\kappa_S$는 [[free-group|자유군]], 군의 원소의 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다.

아래에서 $K$는 연결된 복합체이고 $\mathsf{T}$는 $G_K$의 생성나무이다. [[spanning-tree|생성나무]]의 (1)에 의해 그런 $\mathsf{T}$가 있다. $\mathsf{T}$의 변은 $K$의 $1$-단체이다.

**변 경로군.** 집합
$$
\begin{aligned}
A_K = \{&(u, v) \in V(K) \times V(K) : \\
&\{u, v\} \in K\}
\end{aligned}
$$
를 생성원의 집합으로 하고($u = v$여도 된다), 생성원 $(u, v)$를 $x_{uv}$로 쓴다. 관계는 다음 두 가지이다.

- $\{u, v, w\} \in K$인 모든 $u, v, w \in V(K)$에 대한 "$x_{uv}x_{vw} = x_{uw}$". $u$, $v$, $w$ 가운데 같은 것이 있어도 된다.
- $\{u, v\}$가 $\mathsf{T}$의 변인 모든 $(u, v) \in A_K$에 대한 "$x_{uv} = 1$".

이 표시로 정한 군을 $\operatorname{Edg}(K, \mathsf{T})$로 쓰고 $K$와 $\mathsf{T}$의 **변 경로군**(edge-path group)이라 한다. $\{u, v, w\} \in K$이면 $\{u, v\}$, $\{v, w\}$, $\{u, w\}$도 $K$의 단체이므로 첫째 관계의 세 생성원은 모두 있다. $x_{uv}$의 $\operatorname{Edg}(K, \mathsf{T})$에서의 류도 $x_{uv}$로 쓰고, 그 항등원을 $1$로 쓴다. $x_{uv}$가 나오는 등식은 따로 밝히지 않으면 $\operatorname{Edg}(K, \mathsf{T})$에서의 등식이다. 꼭짓점이 한 자리 수가 아니면 $x_{10, 11}$처럼 쉼표를 넣는다.

**변 경로.** $m \ge 0$이 정수이고 $w : \{0, \dots, m\} \to V(K)$가 함수라 하자. $1 \le j \le m$인 모든 $j$에서 $\{w(j-1), w(j)\} \in K$이면 $w$를 $w(0)$에서 $w(m)$으로 가는 $K$의 길이 $m$인 **변 경로**(edge path)라 하고, $(w(0), w(1), \dots, w(m))$으로 적는다. $w(j-1) = w(j)$여도 된다. $w(0) = w(m) = v_0$이면 $v_0$에서의 **닫힌 변 경로**라 한다. $G_K$의 걸음은 이웃한 두 꼭짓점이 늘 다른 변 경로이다. 변 경로는 정수의 유한 열이고, 단사인 걸음인 그래프의 경로나 위상공간의 연속 경로와 다른 대상이다. $w$가 $u$에서 $v$로 가는 길이 $m$인 변 경로이고 $w'$이 $v$에서 $y$로 가는 길이 $m'$인 변 경로이면
$$
\begin{aligned}
&(w(0), \dots, w(m), \\
&\quad w'(1), \dots, w'(m'))
\end{aligned}
$$
을 둘을 **이은 변 경로**라 하고 $w \cdot w'$으로 쓴다. $(w(m), \dots, w(0))$을 $w$를 **거꾸로 간 변 경로**라 하고 $\overline{w}$로 쓴다.

**변 경로의 값.** 변 경로 $w$에 대하여 $j$번째 항이 $x_{w(j-1)w(j)}$인 길이 $m$인 열의 곱
$$
\begin{aligned}
x[w] = {}&x_{w(0)w(1)}\,x_{w(1)w(2)} \\
&\cdots x_{w(m-1)w(m)}
\end{aligned}
$$
을 $w$의 **값**이라 한다. $\operatorname{Edg}(K, \mathsf{T})$의 원소이고, $m = 0$이면 $1$이다.

$v_0, u \in V(K)$에 대하여 $\mathsf{T}$에서 $v_0$에서 $u$로 가는 경로는 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 정확히 하나이다. 이것을 $\tau_u$로 쓴다($v_0$은 문맥에서 정해 둔다). $\tau_{v_0}$은 길이가 $0$이다.

다음이 성립한다.

1. (기본 등식)
   - (i) $u \in V(K)$이면 $x_{uu} = 1$이다.
   - (ii) $(u, v) \in A_K$이면 $(v, u) \in A_K$이고 $x_{vu} = x_{uv}^{-1}$이다.
2. (변 경로의 값) $w$와 $w'$이 $K$의 변 경로라 하자.
   - (i) $w$의 끝점이 $w'$의 시작점이면 $x[w \cdot w'] = x[w]\,x[w']$이다. $x[\overline{w}] = x[w]^{-1}$이다.
   - (ii) $1 \le j \le m$인 모든 $j$에서 $w(j-1) = w(j)$이거나 $\{w(j-1), w(j)\}$가 $\mathsf{T}$의 변이면 $x[w] = 1$이다. 특히 $x[\tau_u] = 1$이다.
   - (iii) $1 \le j \le m - 1$이고 $\{w(j-1), w(j), w(j+1)\} \in K$이면, $w$에서 $w(j)$를 뺀 열도 변 경로이고 값이 $x[w]$와 같다.
   - (iv) $v_0 \in V(K)$라 하자. $(u, v) \in A_K$이면 $\tau_u \cdot (u, v) \cdot \overline{\tau_v}$는 $v_0$에서의 닫힌 변 경로이고 그 값은 $x_{uv}$이다. $\operatorname{Edg}(K, \mathsf{T})$의 모든 원소는 $v_0$에서의 어떤 닫힌 변 경로의 값이다.
3. (준동형) $G$가 군이고 $e_G$가 그 항등원이며 $\varphi : A_K \to G$가 함수라 하자. 모든 $(u, v) \in A_K$에서 $f(x_{uv}) = \varphi(u, v)$인 준동형 $f : \operatorname{Edg}(K, \mathsf{T}) \to G$가 있는 것은 정확히 다음 두 조건이 성립할 때이다.
   - (a) $\{u, v, w\} \in K$이면 $\varphi(u, v)\varphi(v, w) = \varphi(u, w)$이다.
   - (b) $\{u, v\}$가 $\mathsf{T}$의 변이면 $\varphi(u, v) = e_G$이다.

   그때 이런 $f$는 하나뿐이다.
4. (줄인 표시) 나무에 없는 변을 작은 꼭짓점부터 적은 순서쌍 전체를
   $$
   \begin{aligned}
   S = \{&(u, v) \in A_K : u < v, \\
   &\{u, v\} \text{는 } \mathsf{T} \text{의} \\
   &\text{변이 아니다}\}
   \end{aligned}
   $$
   라 하고, $(u, v) \in A_K$에 대하여 $y_{uv} \in F(S)$를 다음과 같이 정한다. $(u, v) \in S$이면 $y_{uv} = \kappa_S(u, v)$, $(v, u) \in S$이면 $y_{uv} = \kappa_S(v, u)^{-1}$, 둘 다 아니면, 곧 $u = v$이거나 $\{u, v\}$가 $\mathsf{T}$의 변이면 $y_{uv} = \varepsilon$이다. 또
   $$
   \begin{aligned}
   Q = \{&y_{uv}\,y_{vw}\,y_{uw}^{-1} : \\
   &\{u, v, w\} \in K^{(2)}, \\
   &u < v < w\}
   \end{aligned}
   $$
   라 하자. 그러면 모든 $(u, v) \in A_K$에서 $x_{uv}$를 $y_{uv}$의 류로 보내는 동형사상
   $$
   \operatorname{Edg}(K, \mathsf{T}) \to \langle S \mid Q \rangle
   $$
   가 정확히 하나 있다. 그 역은 $(u, v) \in S$의 류를 $x_{uv}$로 보낸다. $S$의 원소는 $|K^{(1)}| - |V(K)| + 1$개이고 $Q$의 원소는 $|K^{(2)}|$개 이하이다.
5. (유한 표시와 $2$-뼈대)
   - (i) $\operatorname{Edg}(K, \mathsf{T})$는 유한 표시를 갖는 군이다.
   - (ii) $K^{\le 2}$는 연결된 복합체이고 $G_{K^{\le 2}} = G_K$이다. 따라서 $\mathsf{T}$는 $G_{K^{\le 2}}$의 생성나무이고, $\operatorname{Edg}(K^{\le 2}, \mathsf{T}) = \operatorname{Edg}(K, \mathsf{T})$이다.
6. (삼각형이 없을 때) $K^{(2)} = \emptyset$이면 $(u, v) \in S$에 $x_{uv}$를 대응시키는 함수는 단사이고, 그 상 $\{x_{uv} : (u, v) \in S\}$는 $\operatorname{Edg}(K, \mathsf{T})$의 [[free-basis-of-a-group|자유 기저]]이다. 따라서 이때 $\operatorname{Edg}(K, \mathsf{T})$는 랭크가 $|K^{(1)}| - |V(K)| + 1$인 자유군이다. 여기서 랭크는 [[rank-of-a-free-group|자유군의 랭크]]의 것이다.
:::

:::english
Simplicial complexes, simplices, the vertex set $V(K)$, the set $K^{(p)}$ of $p$-simplices, the $2$-skeleton $K^{\le 2}$, the graph $G_K = (V(K), K^{(1)})$ of a complex, connected complexes, spanning trees, walks and paths in graphs, presentations $\langle S \mid R \rangle$, relations "$g = h$", "respects the relations", finite presentations, $\kappa_S$, and products of finite sequences in a group are as in the corresponding entries.

Below, $K$ is a connected complex and $\mathsf{T}$ is a spanning tree of $G_K$. Such a $\mathsf{T}$ exists by (1) of the entry on spanning trees. The edges of $\mathsf{T}$ are $1$-simplices of $K$.

**Edge-path group.** Take as set of generators $A_K = \{(u, v) \in V(K) \times V(K) : \{u, v\} \in K\}$, where $u = v$ is allowed, and write $x_{uv}$ for the generator $(u, v)$. There are two kinds of relations: "$x_{uv}x_{vw} = x_{uw}$" for all $u, v, w \in V(K)$ with $\{u, v, w\} \in K$, where some of $u$, $v$, $w$ may be equal; and "$x_{uv} = 1$" for all $(u, v) \in A_K$ such that $\{u, v\}$ is an edge of $\mathsf{T}$. The group given by this presentation is written $\operatorname{Edg}(K, \mathsf{T})$ and called the **edge-path group** of $K$ and $\mathsf{T}$. If $\{u, v, w\} \in K$ then $\{u, v\}$, $\{v, w\}$, $\{u, w\}$ are simplices of $K$ as well, so the three generators in a relation of the first kind all exist. The class of $x_{uv}$ in $\operatorname{Edg}(K, \mathsf{T})$ is also written $x_{uv}$, and the identity element is written $1$. Unless stated otherwise, an equation involving $x_{uv}$ is an equation in $\operatorname{Edg}(K, \mathsf{T})$. If the vertices are not one-digit numbers, a comma is inserted, as in $x_{10, 11}$.

**Edge paths.** Let $m \ge 0$ be an integer and $w : \{0, \dots, m\} \to V(K)$ a function. If $\{w(j-1), w(j)\} \in K$ for all $1 \le j \le m$, then $w$ is called an **edge path** of length $m$ in $K$ from $w(0)$ to $w(m)$, written $(w(0), w(1), \dots, w(m))$. It is allowed that $w(j-1) = w(j)$. If $w(0) = w(m) = v_0$, it is called a **closed edge path** at $v_0$. A walk in $G_K$ is an edge path in which consecutive vertices are always different. An edge path is a finite sequence of integers; it is a different object from a path in a graph, which is an injective walk, and from a continuous path in a topological space. If $w$ is an edge path of length $m$ from $u$ to $v$ and $w'$ is an edge path of length $m'$ from $v$ to $y$, then $(w(0), \dots, w(m), w'(1), \dots, w'(m'))$ is called their **concatenation** and written $w \cdot w'$. The edge path $(w(m), \dots, w(0))$ is called the **reverse** of $w$ and written $\overline{w}$.

**Value of an edge path.** For an edge path $w$, the product $x[w] = x_{w(0)w(1)}\,x_{w(1)w(2)} \cdots x_{w(m-1)w(m)}$ of the sequence of length $m$ whose $j$th term is $x_{w(j-1)w(j)}$ is called the **value** of $w$. It is an element of $\operatorname{Edg}(K, \mathsf{T})$, and it is $1$ if $m = 0$.

For $v_0, u \in V(K)$ there is exactly one path in $\mathsf{T}$ from $v_0$ to $u$, by (3) of the entry on the uniqueness of paths in a tree. It is written $\tau_u$, where $v_0$ is fixed by the context. The length of $\tau_{v_0}$ is $0$.

The following hold.

1. (Basic equations) (i) If $u \in V(K)$, then $x_{uu} = 1$. (ii) If $(u, v) \in A_K$, then $(v, u) \in A_K$ and $x_{vu} = x_{uv}^{-1}$.
2. (Values of edge paths) Let $w$ and $w'$ be edge paths in $K$. (i) If $w$ ends where $w'$ starts, then $x[w \cdot w'] = x[w]\,x[w']$. Also $x[\overline{w}] = x[w]^{-1}$. (ii) If for every $1 \le j \le m$ either $w(j-1) = w(j)$ or $\{w(j-1), w(j)\}$ is an edge of $\mathsf{T}$, then $x[w] = 1$. In particular $x[\tau_u] = 1$. (iii) If $1 \le j \le m - 1$ and $\{w(j-1), w(j), w(j+1)\} \in K$, then the sequence obtained from $w$ by omitting $w(j)$ is again an edge path and has the same value $x[w]$. (iv) Let $v_0 \in V(K)$. If $(u, v) \in A_K$, then $\tau_u \cdot (u, v) \cdot \overline{\tau_v}$ is a closed edge path at $v_0$ with value $x_{uv}$. Every element of $\operatorname{Edg}(K, \mathsf{T})$ is the value of some closed edge path at $v_0$.
3. (Homomorphisms) Let $G$ be a group with identity element $e_G$ and $\varphi : A_K \to G$ a function. There is a homomorphism $f : \operatorname{Edg}(K, \mathsf{T}) \to G$ with $f(x_{uv}) = \varphi(u, v)$ for all $(u, v) \in A_K$ exactly when the following two conditions hold: (a) if $\{u, v, w\} \in K$, then $\varphi(u, v)\varphi(v, w) = \varphi(u, w)$; (b) if $\{u, v\}$ is an edge of $\mathsf{T}$, then $\varphi(u, v) = e_G$. In that case there is only one such $f$.
4. (Reduced presentation) Let $S = \{(u, v) \in A_K : u < v,\ \{u, v\} \text{ is not an edge of } \mathsf{T}\}$ be the set of edges outside the tree, written with the smaller vertex first. For $(u, v) \in A_K$ define $y_{uv} \in F(S)$ as follows: $y_{uv} = \kappa_S(u, v)$ if $(u, v) \in S$; $y_{uv} = \kappa_S(v, u)^{-1}$ if $(v, u) \in S$; and $y_{uv} = \varepsilon$ if neither holds, that is, if $u = v$ or $\{u, v\}$ is an edge of $\mathsf{T}$. Let $Q = \{y_{uv}\,y_{vw}\,y_{uw}^{-1} : \{u, v, w\} \in K^{(2)},\ u < v < w\}$. Then there is exactly one isomorphism $\operatorname{Edg}(K, \mathsf{T}) \to \langle S \mid Q \rangle$ that sends $x_{uv}$ to the class of $y_{uv}$ for all $(u, v) \in A_K$. Its inverse sends the class of $(u, v) \in S$ to $x_{uv}$. The set $S$ has $|K^{(1)}| - |V(K)| + 1$ elements and $Q$ has at most $|K^{(2)}|$ elements.
5. (Finite presentation and the $2$-skeleton) (i) $\operatorname{Edg}(K, \mathsf{T})$ is a finitely presented group. (ii) $K^{\le 2}$ is a connected complex and $G_{K^{\le 2}} = G_K$. Hence $\mathsf{T}$ is a spanning tree of $G_{K^{\le 2}}$, and $\operatorname{Edg}(K^{\le 2}, \mathsf{T}) = \operatorname{Edg}(K, \mathsf{T})$.
6. (No triangles) If $K^{(2)} = \emptyset$, then the function sending $(u, v) \in S$ to $x_{uv}$ is injective and its image $\{x_{uv} : (u, v) \in S\}$ is a free basis of $\operatorname{Edg}(K, \mathsf{T})$. Hence in this case $\operatorname{Edg}(K, \mathsf{T})$ is a free group of rank $|K^{(1)}| - |V(K)| + 1$, where rank is as in the entry on the rank of a free group.
:::

## 직관

꼭짓점에서 꼭짓점으로 변을 따라 걷는 사람을 생각합니다. $x_{uv}$는 "$u$에서 $v$로 한 걸음"의 기록이고, 걸음을 이으면 기록을 곱합니다. 관계 $x_{uv}x_{vw} = x_{uw}$는 삼각형 $\{u, v, w\}$가 채워져 있으면 두 변을 돌아가나 한 변을 곧장 가나 같은 기록으로 친다는 뜻입니다. 채워지지 않은 삼각형에는 이런 관계가 없으므로, 그 둘레를 한 바퀴 돈 기록이 지워지지 않고 남을 수 있습니다.

나무의 변을 $1$로 두는 것은 출발점으로 돌아오는 길을 정해 두는 일입니다. 한 꼭짓점 $v_0$에서 출발해 돌아오는 기록만 보고 싶은데, 변 $\{u, v\}$ 하나를 걷는 것은 닫힌 걸음이 아닙니다. 그래서 나무를 따라 $v_0$에서 $u$로 갔다가, 변을 건너고, 다시 나무를 따라 $v$에서 $v_0$으로 돌아오는 닫힌 걸음을 $x_{uv}$로 읽습니다. 나무 안에서는 오간 길이 지워지므로 나무의 변은 아무것도 기록하지 않습니다. (2)의 (iv)가 이 읽는 법입니다.

정의에서 $u = v$인 생성원과 같은 꼭짓점이 섞인 관계까지 허락한 것은 뒤의 증명을 편하게 하려는 것입니다. 군은 커지지 않습니다. $x_{uu} = 1$이고 $x_{vu} = x_{uv}^{-1}$이라는 것이 관계에서 저절로 나오고, 실제로 계산할 때는 (4)처럼 나무에 없는 변마다 생성원 하나, 삼각형마다 관계 하나만 적으면 됩니다. 여섯 가지 순서로 적은 관계는 모두 하나에서 따라 나옵니다.

(5)의 (ii)는 관계에 나오는 꼭짓점이 많아야 셋이라는 것뿐입니다. 사면체나 그보다 높은 차원의 단체를 채우거나 비워도 이 군은 그대로입니다.

## 증명

:::idea
(1)은 같은 꼭짓점을 되풀이한 관계 $\{u, u, u\}$와 $\{u, v, u\}$에서 나온다. (2)의 (iv)는 생성원 하나를 나무의 두 경로 사이에 끼우는 것이다. (4)에서는 $S$에 들지 않는 생성원을 모두 지운다. 지운 뒤에 남는 관계는 세 꼭짓점 가운데 같은 것이 있으면 $\varepsilon$이고, 셋이 다르면 삼각형 하나의 여섯 순서가 서로 켤레이거나 역원의 켤레이다.
:::

:::hint
$\{u, v\} \in K$이면 $\{u, v, u\} = \{u, v\}$도 $K$의 단체이다. 이 세 꼭짓점에 대한 관계는 무엇인가?
:::

:::hint
(4)에서 $r(a, b, c) = y_{ab}\,y_{bc}\,y_{ca}$로 두고 $r(b, c, a)$와 $r(a, c, b)$를 $r(a, b, c)$로 나타낼 수 있는가?
:::

:::proof
아래에서 "표시 (3)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호, "바꾸기 (4)"는 [[changing-a-presentation|표시를 바꾸는 방법]]의 번호, "유한 곱 (3)"은 [[finite-product-in-a-group|군의 유한 곱]]의 번호이다. $\mathsf{T} = (V(K), F)$로 쓰고, 정의의 관계 전체의 집합을 $R \subseteq F(A_K)$라 한다. 표시 (1)에 의해 "$g = h$"가 관계이면 $\operatorname{Edg}(K, \mathsf{T})$에서 $g$와 $h$의 류는 같다.

**(1)의 증명.** (i) $\{u, u, u\} = \{u\} \in K$이므로 $x_{uu}x_{uu} = x_{uu}$이고, 양변에 $x_{uu}^{-1}$을 곱하면 $x_{uu} = 1$이다.

(ii) $\{v, u\} = \{u, v\} \in K$이므로 $(v, u) \in A_K$이다. $\{u, v, u\} = \{u, v\} \in K$이므로 $x_{uv}x_{vu} = x_{uu} = 1$이다. 따라서 $x_{vu} = x_{uv}^{-1}$이다.

**(2)의 증명.** (i) $w \cdot w'$의 이웃한 두 꼭짓점은 $w$나 $w'$의 이웃한 두 꼭짓점이므로 $w \cdot w'$은 변 경로이고, 그 값은 두 열을 이어 붙인 열의 곱이다. 유한 곱 (3)에 의해 $x[w \cdot w'] = x[w]\,x[w']$이다. $\overline{w}$의 $j$번째 항은 $x_{w(m-j+1)w(m-j)}$이고 (1)의 (ii)에 의해 $x_{w(m-j)w(m-j+1)}^{-1}$이다. 유한 곱 (5)에 의해 그 곱은 $x[w]^{-1}$이다.

(ii) (1)의 (i)과 둘째 관계에 의해 곱의 항이 모두 $1$이다. $\tau_u$는 $\mathsf{T}$의 걸음이므로 이웃한 두 꼭짓점이 $\mathsf{T}$의 변을 이룬다.

(iii) $\{w(j-1), w(j+1)\}$은 $\{w(j-1), w(j), w(j+1)\}$의 공집합이 아닌 부분집합이므로 $K$의 단체이고, $w(j)$를 뺀 열은 변 경로이다. 첫째 관계에 의해
$$
\begin{aligned}
&x_{w(j-1)w(j)}\,x_{w(j)w(j+1)} \\
&\quad = x_{w(j-1)w(j+1)}
\end{aligned}
$$
이므로 두 곱은 같다.

(iv) $\{u, v\} \in K$이므로 $\tau_u \cdot (u, v) \cdot \overline{\tau_v}$는 $v_0$에서 $v_0$으로 가는 변 경로이다. (i)과 (ii)에 의해 그 값은 $1 \cdot x_{uv} \cdot 1^{-1} = x_{uv}$이다.

$g \in \operatorname{Edg}(K, \mathsf{T})$라 하자. 표시 (2)에 의해 $g$는 $x_{uv}$나 $x_{uv}^{-1}$ 꼴의 원소 $n$개($n \ge 0$)의 곱이고, (1)의 (ii)에 의해 $x_{uv}^{-1} = x_{vu}$이므로 $g = x_{u_1v_1} \cdots x_{u_nv_n}$으로 쓸 수 있다. $n = 0$이면 $g$는 길이 $0$인 변 경로 $(v_0)$의 값이다. $n \ge 1$이면 닫힌 변 경로 $\tau_{u_i} \cdot (u_i, v_i) \cdot \overline{\tau_{v_i}}$를 $i = 1, \dots, n$의 차례로 이은 것은 $v_0$에서의 닫힌 변 경로이고, (i)에 의해 그 값은 $g$이다.

**(3)의 증명.** 표시 (3)에 의해 그런 $f$가 있는 것은 정확히 $\varphi$가 $R$의 관계를 지킬 때이고, 그때 $f$는 하나뿐이다. "$x_{uv}x_{vw} = x_{uw}$"를 지킨다는 것은 (a)의 등식이고 "$x_{uv} = 1$"을 지킨다는 것은 (b)의 등식이다.

**(4)의 증명.** *$y$의 성질.* $u \ne v$이고 $\{u, v\} \notin F$인 $(u, v) \in A_K$에서는 $(u, v)$와 $(v, u)$ 가운데 정확히 하나가 $S$에 든다. 따라서 $y_{uv}$는 모든 $(u, v) \in A_K$에서 하나로 정해지고, 정의에서 바로
$$
y_{uu} = \varepsilon, \qquad y_{vu} = y_{uv}^{-1}
$$
이다. 또 $\{u, v\} \in F$이면 $y_{uv} = \varepsilon$이다.

*생성원 지우기.* $T' = A_K - S$로 두고, $(a, b) \in T'$을 $y_{ab} \in F(S)$로 보내는 함수를 $h : T' \to F(S)$라 하자. $\operatorname{Edg}(K, \mathsf{T})$에서 $x_{ab}$는 $y_{ab}$의 류와 같다. 실제로 $a = b$이면 (1)의 (i)에 의해, $\{a, b\} \in F$이면 둘째 관계에 의해 $x_{ab} = 1$이고, 나머지 경우에는 $(b, a) \in S$이고 (1)의 (ii)에 의해 $x_{ab} = x_{ba}^{-1}$이다. 그러므로 바꾸기 (4)를 생성원의 집합 $S \cup T' = A_K$와 함수 $h$에 쓸 수 있다. $(a, b) \in A_K$를 $y_{ab}$로 보내는 준동형을 $\theta : F(A_K) \to F(S)$라 하면, 모든 $(u, v) \in A_K$에서 $x_{uv}$를 $y_{uv}$의 류로 보내는 동형사상
$$
\operatorname{Edg}(K, \mathsf{T}) \to \langle S \mid \theta(R) \rangle
$$
가 있고, 그 역은 $(u, v) \in S$의 류를 $x_{uv}$로 보낸다.

*관계 줄이기.* $\langle S \mid \theta(R) \rangle = \langle S \mid Q \rangle$임을 보인다. 둘째 관계의 $\theta$에서의 값은 $\varepsilon$이다. $\{a, b, c\} \in K$인 $a, b, c$에 대하여
$$
\begin{aligned}
r(a, b, c) &= y_{ab}\,y_{bc}\,y_{ac}^{-1} \\
&= y_{ab}\,y_{bc}\,y_{ca}
\end{aligned}
$$
로 두면 첫째 관계의 $\theta$에서의 값은 $r(a, b, c)$이다. 따라서 $\theta(R)$의 원소는 $\varepsilon$이거나 $r(a, b, c)$ 꼴이고, $Q \subseteq \theta(R)$이다. $N = \operatorname{Ncl}_{F(S)}(Q)$라 하고 모든 $r(a, b, c)$가 $N$에 속함을 보인다. $a$, $b$, $c$ 가운데 같은 것이 있으면
$$
\begin{aligned}
r(a, a, c) &= \varepsilon\,y_{ac}\,y_{ca} = \varepsilon, \\
r(a, b, b) &= y_{ab}\,\varepsilon\,y_{ba} = \varepsilon, \\
r(a, b, a) &= y_{ab}\,y_{ba}\,\varepsilon = \varepsilon
\end{aligned}
$$
이다. 셋이 서로 다르면 $\{a, b, c\} \in K^{(2)}$이다. 이때
$$
\begin{aligned}
r(b, c, a) &= y_{ab}^{-1}\,r(a, b, c)\,y_{ab}, \\
r(a, c, b) &= y_{ac}\,y_{cb}\,y_{ba} \\
&= r(a, b, c)^{-1}
\end{aligned}
$$
이고 $N$은 정규부분군이므로, $r(a, b, c) \in N$이면 $r(b, c, a)$와 $r(a, c, b)$도 $N$에 속한다. $\{a, b, c\}$의 세 원소를 크기순으로 $p < q < s$라 하면 $r(p, q, s) \in Q \subseteq N$이다. 첫째 식을 두 번 쓰면 $r(q, s, p), r(s, p, q) \in N$이고, 이 셋에 둘째 식을 쓰면 $r(p, s, q), r(q, p, s), r(s, q, p) \in N$이다. 이로써 여섯 순서가 모두 $N$에 속한다. 그러므로 $\theta(R) \subseteq N$이고, [[normal-closure|정규닫힘]]의 (5)에 의해 $\operatorname{Ncl}_{F(S)}(\theta(R)) = N$이다. 바꾸기 (1)에 의해 두 표시는 같은 군을 준다.

*하나뿐이다.* 표시 (2)에 의해 $x_{uv}$들이 $\operatorname{Edg}(K, \mathsf{T})$를 생성하므로 그 값이 정해진 준동형은 하나뿐이다.

*개수.* $(u, v) \in S$에 $\{u, v\}$를 대응시키는 함수는 $S$에서 $K^{(1)} - F$로의 전단사이다. [[spanning-tree|생성나무]]의 (3)에 의해 $|F| = |V(K)| - 1$이므로 $|S| = |K^{(1)}| - |V(K)| + 1$이다. $Q$는 $K^{(2)}$의 원소마다 $F(S)$의 원소 하나를 대응시키는 함수의 상이므로 원소가 $|K^{(2)}|$개 이하이다.

**(5)의 증명.** (i) $S$와 $Q$는 유한집합이므로 $\langle S \mid Q \rangle$은 유한 표시이고, (4)에 의해 $\operatorname{Edg}(K, \mathsf{T})$는 이 표시를 갖는다.

(ii) [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)에 의해 $V(K^{\le 2}) = V(K)$이고 $(K^{\le 2})^{(1)} = K^{(1)}$이다. 따라서 $G_{K^{\le 2}} = G_K$이고 $K^{\le 2}$는 연결된 복합체이다. $u, v, w \in V(K)$이면 $\{u, v\}$와 $\{u, v, w\}$의 원소는 $3$개 이하이므로, 이 집합이 $K$에 드는 것은 정확히 $K^{\le 2}$에 들 때이다. 그러므로 $A_{K^{\le 2}} = A_K$이고 두 표시의 관계도 같다. 생성원과 관계가 같으므로 두 군은 같다.

**(6)의 증명.** $K^{(2)} = \emptyset$이면 $Q = \emptyset$이고, 표시 (7)에 의해 $\langle S \mid Q \rangle$에서 $F(S)$로 $g$의 류를 $g$로 보내는 동형사상이 있다. 이것을 (4)의 동형사상과 합성하면 $(u, v) \in S$에서 $x_{uv}$를 $\kappa_S(u, v)$로 보내는 동형사상 $\operatorname{Edg}(K, \mathsf{T}) \to F(S)$를 얻는다. 그 역은 $\kappa_S(u, v)$를 $x_{uv}$로 보내므로, $(u, v)$에서의 값이 $x_{uv}$인 함수 $\varphi : S \to \operatorname{Edg}(K, \mathsf{T})$가 정하는 준동형 $\widehat{\varphi}$이다. [[free-basis-of-a-group|자유 기저]]의 (3)에 의해 $\varphi$는 단사이고 $\varphi(S)$는 $\operatorname{Edg}(K, \mathsf{T})$의 자유 기저이다. 랭크는 그 원소의 개수 $|S|$이다.
:::

## 예시와 반례

:::example[채운 삼각형에 변 두 개를 붙인 복합체]
$\{1, 2, 3\}$, $\{2, 4\}$, $\{3, 4\}$가 생성하는 복합체 $K$를 봅시다. 변은 다섯, 꼭짓점은 넷, 삼각형은 하나입니다. 생성나무 $\mathsf{T}$의 변을 $\{1, 2\}$, $\{1, 3\}$, $\{2, 4\}$로 잡으면 나무에 없는 변은 $\{2, 3\}$과 $\{3, 4\}$이므로 $S = \{(2, 3), (3, 4)\}$이고, 개수는 $5 - 4 + 1 = 2$로 맞습니다.

삼각형 $\{1, 2, 3\}$이 주는 관계는 $y_{12}\,y_{23}\,y_{13}^{-1} = y_{23}$ 하나입니다. 곧 $x_{23} = 1$이고, 남은 생성원 $x_{34}$에는 관계가 없습니다. (4)에 의해 이 군은 $\langle (2, 3), (3, 4) \mid (2, 3) \rangle$과 동형이고, 이것은 [[changing-a-presentation|표시를 바꾸는 방법]]의 (4)로 $(2, 3)$을 지우면 원소 하나로 생성되는 자유군, 곧 $(\mathbb{Z}, +)$와 동형입니다.

닫힌 변 경로의 값도 계산해 봅시다. $(1, 2, 4, 3, 1)$의 값은
$$
x_{12}\,x_{24}\,x_{43}\,x_{31} = x_{43} = x_{34}^{-1}
$$
이고, 채운 삼각형을 도는 $(1, 2, 3, 1)$의 값은 $x_{12}\,x_{23}\,x_{31} = x_{23} = 1$입니다.
:::

:::example[뿔의 변 경로군]
$L$이 단체 복합체이고 $w \in \mathbb{Z} - V(L)$이며 $K = \operatorname{Cone}_w(L)$이라 합시다. [[simplicial-complex-examples|단체 복합체의 예]]의 (4)에 의해 $w$는 $K$의 다른 모든 꼭짓점과 변으로 이어져 있습니다. $w$에 붙은 변만 모으면 연결 그래프이고 변이 $|V(K)| - 1$개이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲이고, 따라서 생성나무입니다. 이것을 $\mathsf{T}$로 잡습니다. $\{u, v\}$가 $w$를 품지 않는 변이면 $\{w, u, v\}$는 $K$의 단체이고
$$
x_{uv} = x_{wu}\,x_{uv} = x_{wv} = 1
$$
입니다. 따라서 $\operatorname{Edg}(K, \mathsf{T})$는 원소가 하나인 군입니다.
:::

:::counterexample[나무에 없는 두 변이 같은 생성원을 주는 경우]
$\{1, 2, 3\}$과 $\{1, 3, 4\}$가 생성하는 복합체에서 생성나무의 변을 $\{1, 2\}$, $\{2, 3\}$, $\{1, 4\}$로 잡으면 나무에 없는 변은 $\{1, 3\}$과 $\{3, 4\}$입니다. 첫 삼각형에서 $x_{13} = x_{12}\,x_{23} = 1$이고, 둘째 삼각형에서 $x_{34} = x_{13}\,x_{34} = x_{14} = 1$입니다. 그러므로 서로 다른 두 생성원이 같은 원소를 나타냅니다. (6)에서 $S$로부터의 함수가 단사라는 것은 삼각형이 없을 때의 결론이고, 삼각형이 있으면 이렇게 깨질 수 있습니다.
:::

:::counterexample[연결이 아닌 복합체]
$K = \{\{1\}, \{2\}\}$의 그래프는 변이 없고 연결 그래프가 아니므로 생성나무가 없습니다. 이 $K$에는 변 경로군을 정의하지 않습니다. 연결 성분마다 따로 보아야 하고, 한 성분의 닫힌 변 경로는 다른 성분을 지나지 않습니다.
:::

## 확인 질문

:::check[$K$의 꼭짓점이 하나이면 $\operatorname{Edg}(K, \mathsf{T})$는 무엇인가?]
$V(K) = \{v\}$이면 $K = \{\{v\}\}$이고 $\mathsf{T}$는 변이 없는 그래프입니다. 생성원은 $x_{vv}$ 하나이고 관계 $x_{vv}x_{vv} = x_{vv}$에서 $x_{vv} = 1$이므로 원소가 하나인 군입니다. (4)로 보면 $S = \emptyset$이고 개수는 $0 - 1 + 1 = 0$입니다.
:::

:::check[$(1, 1, 2)$는 변 경로인가, 걸음인가?]
$\{1, 2\} \in K$이면 변 경로입니다. $\{1, 1\} = \{1\}$도 $K$의 단체이기 때문입니다. 그러나 $\{1\}$은 변이 아니므로 $G_K$의 걸음은 아닙니다. 값은 $x_{11}\,x_{12} = x_{12}$로, 머문 한 걸음은 값을 바꾸지 않습니다.
:::

:::check[삼각형 $\{u, v, w\}$에서 $x_{vw}\,x_{wu}\,x_{uv} = 1$도 성립하는가?]
성립합니다. $x_{uv}\,x_{vw} = x_{uw} = x_{wu}^{-1}$이므로 $x_{uv}\,x_{vw}\,x_{wu} = 1$이고, 왼쪽에 $x_{uv}^{-1}$, 오른쪽에 $x_{uv}$를 곱하면 $x_{vw}\,x_{wu}\,x_{uv} = 1$입니다. 어느 꼭짓점에서 돌기 시작해도 같은 관계입니다.
:::
