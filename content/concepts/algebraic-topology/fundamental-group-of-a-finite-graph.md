---
title: 유한 그래프의 기본군
title_en: The Fundamental Group of a Finite Graph
aliases: [그래프의 기본군, 연결 그래프의 기본군, 그래프의 기본군의 랭크, fundamental group of a graph, fundamental group of a finite connected graph]
kind: theorem
field: algebraic-topology
msc: ["57M05", "20E05", "57M15"]
level: undergrad
summary: 연결 그래프의 실현의 기본군은 자유군이고, 생성나무에 없는 변 하나하나가 자유 기저의 원소 하나를 준다. 랭크는 변의 개수에서 꼭짓점의 개수를 빼고 1 을 더한 수이다. 그래서 연결 그래프가 나무인 것은 정확히 그 실현이 단일연결일 때이다.
requires: [set, function, injective-surjective-bijective, number-of-elements-is-unique, group-isomorphism, cyclic-subgroup, order-of-an-element, integral-domain, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, edges-of-a-tree, unique-paths-in-a-tree, spanning-tree, simplicial-complex-examples, graph-of-a-simplicial-complex, geometric-realization, homology-of-a-graph, fundamental-group, simply-connected-space, homotopy-equivalence, homotopy-equivalence-induces-isomorphism, free-basis-of-a-group, rank-of-a-free-group, elements-of-a-free-group, edge-path-group, edge-path-group-theorem]
proof: full
sources:
  - ref: robins-algebraic-topology
    loc: "Examples 소절(Homotopy Theory 절), arxiv_version.tex:219, 238–240"
    checked: original
    note: "출처는 꼭짓점이 v 개, 변이 e 개인 연결 그래프의 기본군이 생성원 n = e − (v − 1) 개의 자유군이라고 적고, n 을 'the number of edges in excess of a spanning tree' 라고 설명하며, 그래서 기본군이 아벨군이 아닐 수 있다고 덧붙인다. (1)과 (4)의 내용이다. 219 줄은 연결인 나무의 기본군이 자명하다고 적는다. (2)의 한 방향이다. 출처에 증명은 없다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Lemma 6.1, p.12–13, Lemma 8.2, p.20"
    checked: original
    note: "출처는 위상공간 대신 방향과 이름표가 있는 접힌 그래프 Γ 에서, 꼭짓점 v 에서의 닫힌 경로가 읽는 원소들의 부분군을 다룬다. 생성나무 T 에 없는 변 e 마다 p_e = [v, o(e)]_T e [t(e), v]_T 로 두면 이들이 읽는 원소가 자유 기저라는 것이 Lemma 6.1 이고, T 에 없는 변의 개수가 변의 개수에서 꼭짓점의 개수를 빼고 1 을 더한 수라는 것이 Lemma 8.2 의 진술이다. 증명은 나무에서 꼭짓점의 개수가 변의 개수보다 하나 많다는 것((2)의 (다))을 쓴다. (1)의 자유 기저가 같은 꼴이다. 이 항목은 변 경로군에서 얻는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "9.2 The Fundamental Group 절, p.192; 8.3 Cup Products 절, Example 8.3.2, p.175"
    checked: original
    note: "출처는 8자 꼴의 기본군이 두 원소가 생성하는 비가환 자유군이라고 적는다. 예시 '꼭짓점 하나를 함께 쓰는 두 삼각형'과 같은 발상이다. Example 8.3.2 의 복합체에서 두 원에 해당하는 부분은 꼭짓점 a 를 함께 쓰는 두 삼각형 둘레 [a, b] + [b, c] + [c, a] 와 [a, d] + [d, e] + [e, a] 이고, 이 예시의 그래프와 같은 모양이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 나무는 [[tree|나무와 숲]], 사이클은 [[cycle-in-a-graph|그래프의 사이클]], 생성나무는 [[spanning-tree|생성나무]]의 것이다. 꼭짓점이 정수인 그래프 $G$의 복합체 $K(G)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 것이고, 실현 $X_{K(G)}$와 $e_{K(G),v}$는 [[geometric-realization|기하적 실현]]의 것이다. 기본군 $\pi_1(X, x_0)$은 [[fundamental-group|기본군]], 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. 변 경로, $\tau_u$, $w \cdot w'$, $\overline{w}$는 [[edge-path-group|변 경로군]]의 것이고, 변 경로를 따라가는 연속 경로 $\lambda_w$는 [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 것이다. 자유 기저는 [[free-basis-of-a-group|자유 기저]], 랭크는 [[rank-of-a-free-group|자유군의 랭크]]의 것이다.

아래에서 $G = (V, E)$는 $V \subseteq \mathbb{Z}$인 연결 그래프이고 $X = X_{K(G)}$이며, $v \in V$에 대하여 $e_v = e_{K(G),v}$로 쓴다. $G$의 걸음은 $K(G)$의 변 경로이다.

1. (자유군) $\mathsf{T} = (V, F)$가 $G$의 생성나무이고 $v_0 \in V$라 하자. $u < v$이고 $\{u, v\} \in E - F$인 $(u, v)$에 대하여
   $$
   g_{uv} = [\lambda_w], \quad w = \tau_u \cdot (u, v) \cdot \overline{\tau_v}
   $$
   로 둔다. 서로 다른 $(u, v)$는 서로 다른 $g_{uv}$를 주고, 이 $g_{uv}$ 전체는 $\pi_1(X, e_{v_0})$의 자유 기저이다. 따라서 모든 $x \in X$에서 $\pi_1(X, x)$는 랭크가
   $$
   |E| - |V| + 1
   $$
   인 자유군이다. $R$가 정역([[integral-domain|영인자와 정역]])이면 이 랭크는 [[homology-of-a-graph|그래프의 호몰로지]]의 (6)의 $H_1(K(G); R)$의 자유 계수와 같은 수이다.
2. (나무) 다음 세 조건은 서로 같다.
   - (가) $G$는 나무이다.
   - (나) $X$는 단일연결이다.
   - (다) $|E| = |V| - 1$이다.
3. (사이클) $w$가 $G$의 모든 꼭짓점과 모든 변을 지나는 $G$의 사이클이고 $v_0 = w(0)$이면, $\pi_1(X, e_{v_0})$은 $[\lambda_w]$가 생성하는 순환군이고 $(\mathbb{Z}, +)$와 동형이다.
4. (랭크가 작은 경우) $x \in X$라 하자. $\pi_1(X, x) \cong (\mathbb{Z}, +)$인 것은 정확히 $|E| = |V|$일 때이다. $\pi_1(X, x)$가 아벨군인 것은 정확히 $|E| \le |V|$일 때이다.
5. (두 그래프) $G' = (V', E')$도 $V' \subseteq \mathbb{Z}$인 연결 그래프이고 $X' = X_{K(G')}$이며 $x \in X$, $x' \in X'$이라 하자. $\pi_1(X, x) \cong \pi_1(X', x')$인 것은 정확히 $|E| - |V| = |E'| - |V'|$일 때이다. 따라서 $X$와 $X'$이 [[homotopy-equivalence|호모토피 동치]]이면 $|E| - |V| = |E'| - |V'|$이다.

(5)의 뒤의 말의 역은 이 항목에서 다루지 않는다.
:::

:::english
Graphs, vertices, edges, connected graphs, trees, cycles, and spanning trees are as in the corresponding entries. For a graph $G$ whose vertices are integers, the complex $K(G)$ is that of (3) of the entry on examples of simplicial complexes, and $X_{K(G)}$ and $e_{K(G),v}$ are as in the entry on the geometric realization. The fundamental group $\pi_1(X, x_0)$, simply connected spaces, edge paths, $\tau_u$, $w \cdot w'$, $\overline{w}$, the path $\lambda_w$ along an edge path, free bases, and rank are as in the corresponding entries.

Below, $G = (V, E)$ is a connected graph with $V \subseteq \mathbb{Z}$, $X = X_{K(G)}$, and $e_v = e_{K(G),v}$ for $v \in V$. Walks in $G$ are edge paths in $K(G)$.

1. (Free group) Let $\mathsf{T} = (V, F)$ be a spanning tree of $G$ and $v_0 \in V$. For $(u, v)$ with $u < v$ and $\{u, v\} \in E - F$ put $g_{uv} = [\lambda_w]$, where $w = \tau_u \cdot (u, v) \cdot \overline{\tau_v}$. Different $(u, v)$ give different $g_{uv}$, and the set of all these $g_{uv}$ is a free basis of $\pi_1(X, e_{v_0})$. Hence for every $x \in X$, $\pi_1(X, x)$ is a free group of rank $|E| - |V| + 1$. If $R$ is an integral domain, this rank is the same number as the free rank of $H_1(K(G); R)$ in (6) of the entry on the homology of a graph.
2. (Trees) The following three conditions are equivalent: (a) $G$ is a tree; (b) $X$ is simply connected; (c) $|E| = |V| - 1$.
3. (Cycles) If $w$ is a cycle in $G$ that passes through all vertices and all edges of $G$, and $v_0 = w(0)$, then $\pi_1(X, e_{v_0})$ is a cyclic group generated by $[\lambda_w]$ and is isomorphic to $(\mathbb{Z}, +)$.
4. (Small rank) Let $x \in X$. Then $\pi_1(X, x) \cong (\mathbb{Z}, +)$ exactly when $|E| = |V|$, and $\pi_1(X, x)$ is abelian exactly when $|E| \le |V|$.
5. (Two graphs) Let $G' = (V', E')$ also be a connected graph with $V' \subseteq \mathbb{Z}$, $X' = X_{K(G')}$, $x \in X$, and $x' \in X'$. Then $\pi_1(X, x) \cong \pi_1(X', x')$ exactly when $|E| - |V| = |E'| - |V'|$. Hence if $X$ and $X'$ are homotopy equivalent, then $|E| - |V| = |E'| - |V'|$.

The converse of the last statement in (5) is not treated in this entry.
:::

## 직관

그래프를 선으로 그린 공간에서 출발점으로 돌아오는 길을 생각합니다. 생성나무 안에서만 다니면 갔던 길을 되돌아와야 하므로 아무것도 남지 않습니다. 남는 것은 나무에 없는 변을 어느 방향으로, 어떤 차례로 건넜는가뿐입니다. 변마다 글자 하나를 주면 닫힌 길은 글자와 역글자를 늘어놓은 낱말이 되고, 바로 되돌아 건넌 자리만 지워집니다. 채워진 삼각형이 없으니 그 밖의 관계는 없습니다. 그래서 자유군입니다.

나무의 변은 $|V| - 1$개이므로 나무에 없는 변은 $|E| - |V| + 1$개입니다. 나무를 어떻게 잡아도 이 수는 같습니다. 자유 기저는 나무마다 달라지지만 랭크는 그래프의 것입니다. 같은 수가 $1$차 호몰로지의 자유 계수로도 나옵니다. 호몰로지는 각 변을 어느 방향으로 몇 번 건넜는지를 더해 셀 뿐이고, 기본군은 건넌 차례까지 기억합니다.

그래프의 꼭짓점을 정수로 둔 것은 실현이 정수를 꼭짓점으로 하는 복합체에 정의되어 있기 때문입니다. 꼭짓점이 정수가 아닌 그래프는 꼭짓점에 번호를 매겨 동형인 그래프로 바꾸어 읽습니다. 랭크의 식에는 꼭짓점과 변의 개수만 나오므로 번호를 어떻게 매겨도 결과가 같습니다.

## 증명

:::idea
$K(G)$에는 $2$-단체가 없으므로 변 경로군은 나무에 없는 변을 자유 기저로 갖는 자유군이다. 이것을 앞 항목의 동형사상으로 기본군에 옮긴다. 나머지는 랭크의 셈이다.
:::

:::hint
$K(G)$의 $2$-단체는 무엇인가? 그때 [[edge-path-group|변 경로군]]의 (6)은 무엇을 말하는가?
:::

:::hint
(3)에서는 사이클의 마지막 변을 뺀 나머지를 생성나무로 잡으면 $\tau_u$는 무엇인가?
:::

:::proof
아래에서 "변 경로군 (6)"은 [[edge-path-group|변 경로군]]의 번호, "정리 (2)"는 [[edge-path-group-theorem|실현의 기본군과 변 경로군]]의 번호, "랭크 (3)"은 [[rank-of-a-free-group|자유군의 랭크]]의 번호이다. $K = K(G)$라 하자. [[simplicial-complex-examples|단체 복합체의 예]]의 (3)에 의해 $V(K) = V$, $K^{(1)} = E$, $K^{(2)} = \emptyset$이고, [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (1)에 의해 $G_K = G$이다. $V \ne \emptyset$이고 $G$는 연결 그래프이므로 $K$는 연결된 복합체이다.

**(1)의 증명.** $S = \{(u, v) : u < v, \{u, v\} \in E - F\}$라 하자. 이것은 변 경로군 (4)의 $S$이다. 변 경로군 (6)에 의해 $(u, v) \in S$에 $x_{uv}$를 대응시키는 함수는 단사이고 그 상은 $\operatorname{Edg}(K, \mathsf{T})$의 자유 기저이다. $(u, v) \in S$이면 변 경로군 (2)의 (iv)에 의해 $w = \tau_u \cdot (u, v) \cdot \overline{\tau_v}$는 $v_0$에서의 닫힌 변 경로이고 $x[w] = x_{uv}$이므로, 정리 (2)의 동형사상 $\Psi$에 대하여 $\Psi(x_{uv}) = [\lambda_w] = g_{uv}$이다. $\Psi$는 단사이므로 $g_{uv}$들은 서로 다르고, [[free-basis-of-a-group|자유 기저]]의 (5)의 (iii)에 의해 그 전체는 $\pi_1(X, e_{v_0})$의 자유 기저이다. 그 원소의 개수는 변 경로군 (4)에 의해 $|E| - |V| + 1$이다. $x \in X$이면 정리 (4)에 의해 $\pi_1(X, x) \cong \operatorname{Edg}(K, \mathsf{T}) \cong \pi_1(X, e_{v_0})$이므로, 랭크 (3)의 (i)에 의해 $\pi_1(X, x)$도 랭크가 같은 자유군이다. 마지막 말은 그래프의 호몰로지의 (6)에서 $G$가 연결 그래프인 경우이다.

**(2)의 증명.** (가)와 (다): $G$는 연결 그래프이므로 $|\mathcal{C}_G| = 1$이고, $G$가 나무인 것은 정확히 $G$가 숲일 때이다. [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 이것은 정확히 $|V| - |E| = 1$일 때이다.

(나)와 (다): $v_0 \in V$를 잡는다. 정리 (7)에 의해 $X$가 단일연결인 것은 정확히 $\operatorname{Edg}(K, \mathsf{T})$의 원소가 하나뿐일 때이고, 정리 (2)에 의해 정확히 $\pi_1(X, e_{v_0})$의 원소가 하나뿐일 때이다. (1)과 랭크 (5)의 (i)에 의해 이것은 정확히 $|E| - |V| + 1 = 0$일 때이다.

**(3)의 증명.** $w$의 길이를 $k$라 하고 $1 \le i \le k$에서 $d_i = \{w(i-1), w(i)\}$라 하자. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $|V| = k$이고 $d_1, \dots, d_k$는 $E$의 원소를 한 번씩 늘어놓은 것이므로 $|E| = k$이다. $\mathsf{T} = (V, E - \{d_k\})$로 둔다. 같은 항목의 (5)에 의해 $\mathsf{T}$는 연결 그래프이고 변이 $k - 1 = |V| - 1$개이므로, 나무의 변의 개수의 (2)에 의해 숲이다. 곧 $\mathsf{T}$는 $G$의 생성나무이다.

$u = w(k-1)$이라 하자. $w$의 $0$부터 $k - 1$까지의 부분은 그래프의 사이클의 (4)의 (i)에 의해 $v_0$에서 $u$로 가는 경로이고, 지나는 변이 $d_1, \dots, d_{k-1}$이므로 $\mathsf{T}$의 경로이다. [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 이 부분은 $\tau_u$이다. $\tau_{v_0}$은 길이가 $0$이므로
$$
w = \tau_u \cdot (u, v_0) \cdot \overline{\tau_{v_0}}
$$
이고, $d_k = \{u, v_0\}$은 $\mathsf{T}$에 없는 하나뿐인 변이다. $u < v_0$이면 $[\lambda_w]$는 (1)의 $g_{uv_0}$이다. $v_0 < u$이면 $\overline{w} = \tau_{v_0} \cdot (v_0, u) \cdot \overline{\tau_u}$이므로 (1)의 $g_{v_0u}$는 $[\lambda_{\overline{w}}]$이고, 정리 (1)의 (ii)와 [[fundamental-group|기본군]]의 (3)에 의해 이것은 $[\lambda_w]^{-1}$이다. (1)에 의해 $\{[\lambda_w]\}$나 $\{[\lambda_w]^{-1}\}$이 $\pi_1(X, e_{v_0})$의 자유 기저이고, 자유 기저는 군을 생성하므로 어느 경우에나 $[\lambda_w]$가 이 군을 생성한다. 랭크가 $1$이므로 랭크 (5)의 (ii)에 의해 이 군은 $(\mathbb{Z}, +)$와 동형이다.

**(4)의 증명.** (1)에 의해 $\pi_1(X, x)$는 랭크가 $r = |E| - |V| + 1$인 자유군이다. 랭크 (5)의 (ii)에 의해 $(\mathbb{Z}, +)$와 동형인 것은 정확히 $r = 1$일 때이고, [[elements-of-a-free-group|자유군의 원소: 위수와 중심]]의 (5)의 (iii)에 의해 아벨군인 것은 정확히 $r \le 1$일 때이다.

**(5)의 증명.** (1)에 의해 두 기본군은 랭크가 유한한 자유군이고 랭크는 $|E| - |V| + 1$과 $|E'| - |V'| + 1$이다. 랭크 (3)의 (ii)에 의해 둘이 동형인 것은 정확히 두 수가 같을 때이다. $f : X \to X'$이 호모토피 동치사상이면 $x \in X$를 하나 잡을 때 [[homotopy-equivalence-induces-isomorphism|호모토피 동치는 기본군의 동형을 준다]]의 (3)에 의해 $\pi_1(X, x) \cong \pi_1(X', f(x))$이므로 앞의 말에 의해 두 수가 같다.
:::

## 예시와 반례

:::example[완전그래프와 세 집에 세 우물]
완전그래프 $K_4$는 꼭짓점이 $4$개, 변이 $6$개이므로 랭크가 $6 - 4 + 1 = 3$입니다. $K_5$는 $10 - 5 + 1 = 6$입니다. 여기서 실현은 그래프의 실현이고 삼각형은 채워지지 않습니다. 꼭짓점 $\{1, 2, 3\}$의 각각을 $\{4, 5, 6\}$의 각각과 이은 그래프는 변이 $9$개, 꼭짓점이 $6$개이므로 랭크가 $9 - 6 + 1 = 4$입니다.
:::

:::example[꼭짓점 하나를 함께 쓰는 두 삼각형]
꼭짓점이 $1, 2, 3, 4, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{1, 4\}$, $\{4, 5\}$, $\{1, 5\}$인 그래프를 봅시다. $1$에 붙은 네 변이 생성나무이고 나무에 없는 변은 $\{2, 3\}$과 $\{4, 5\}$입니다. $v_0 = 1$이면 자유 기저는 두 변 경로 $(1, 2, 3, 1)$과 $(1, 4, 5, 1)$이 주는 경로류 $a$, $b$입니다. 랭크가 $2$이므로 기본군은 아벨군이 아니고, 실제로 $ab \ne ba$입니다. 첫 삼각형을 돌고 둘째 삼각형을 도는 것과 차례를 바꾸어 도는 것은 경로 호모토픽이 아닙니다. 호몰로지에서는 이 두 닫힌 경로가 같은 원소를 줍니다.
:::

:::example[랭크가 $r$인 부채꼴 그래프]
$r \ge 0$이 정수일 때 꼭짓점을 $0, 1, \dots, r + 1$로 하고, $0$을 나머지 $r + 1$개와 잇고, $1 \le i \le r$에서 $\{i, i + 1\}$을 더합니다. 꼭짓점은 $r + 2$개, 변은 $(r + 1) + r = 2r + 1$개이므로 랭크는 $(2r + 1) - (r + 2) + 1 = r$입니다. 그래서 유한한 랭크는 모두 어떤 연결 그래프의 기본군에서 나옵니다. $r = 0$이면 변 하나짜리 나무입니다.
:::

:::counterexample[연결이 아닌 그래프에 식을 쓰면]
꼭짓점이 $1, 2, 3, 4$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$인 그래프는 $4$가 떨어져 있어 연결 그래프가 아닙니다. $|E| - |V| + 1 = 3 - 4 + 1 = 0$이지만, 밑점을 $1$에 두면 기본군은 삼각형의 둘레의 것이므로 $(\mathbb{Z}, +)$와 동형입니다. 연결이라는 가정이 없으면 (1)의 식은 맞지 않습니다.
:::

:::counterexample[기본군이 같고 동형이 아닌 두 그래프]
삼각형의 둘레와, 거기에 꼭짓점 $4$와 변 $\{3, 4\}$를 더한 그래프는 꼭짓점의 개수가 다르므로 동형이 아닙니다. 그러나 $|E| - |V|$는 둘 다 $0$이고 기본군은 둘 다 $(\mathbb{Z}, +)$와 동형입니다. 나무 모양의 꼬리는 기본군에 나타나지 않습니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 그래프에서 (1)과 (2)는 무엇을 말하는가?]
$|V| = 1$, $|E| = 0$이므로 랭크가 $0 - 1 + 1 = 0$이고 기본군의 원소는 하나입니다. $X$는 한 점이고 단일연결입니다. 꼭짓점이 하나인 그래프는 나무이므로 (2)와도 맞습니다. 이때 자유 기저는 공집합입니다.
:::

:::check[연결 그래프에 이미 있는 두 꼭짓점을 잇는 변 하나를 더하면 기본군은 어떻게 바뀌는가?]
꼭짓점의 개수는 그대로이고 변이 하나 늘어나므로 랭크가 $1$ 늘어납니다. 앞의 생성나무를 그대로 쓸 수 있고, 새 변이 자유 기저에 원소 하나를 더합니다. 새 꼭짓점과 그것을 잇는 변 하나를 함께 더하면 랭크는 그대로입니다.
:::

:::check[생성나무를 바꾸면 자유 기저가 바뀌는가?]
바뀔 수 있습니다. 삼각형의 둘레에서 $v_0 = 1$로 두면, 나무의 변이 $\{1, 2\}$, $\{1, 3\}$일 때 자유 기저의 원소는 $(1, 2, 3, 1)$이 주는 경로류이고, 나무의 변이 $\{1, 2\}$, $\{2, 3\}$일 때는 $(1, 3, 2, 1)$이 주는 경로류입니다. 둘은 서로 역원입니다. 원소의 개수는 (1)의 식으로 정해지므로 같습니다.
:::
