---
title: 그래프의 호몰로지
title_en: Homology of a Graph
aliases: [그래프의 1번째 호몰로지, 그래프의 순환 가군, 변 하나를 지울 때의 1-순환, homology of a graph, cycle module of a graph]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "05C38"]
level: undergrad
summary: 그래프의 복합체에서 1번째 호몰로지는 1-순환의 가군과 같고, 그것은 길이가 변의 개수 빼기 꼭짓점의 개수 더하기 연결 성분의 개수인 기저를 갖는 자유 가군이다. 변 하나를 지울 때, 두 끝점이 남은 그래프에서 이어져 있으면 그 변에서의 값이 1 인 순환이 있어 순환의 가군이 남은 그래프의 것과 그 순환이 생성하는 부분가군의 내부 직합이 되고, 이어져 있지 않으면 순환의 가군은 그대로이다. 그래프가 숲인 것은 1-순환이 0 뿐인 것과 같다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, mathematical-induction, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, edges-of-a-tree, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, ordered-simplex-symbol, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, integral-domain, rank-of-free-module-over-a-domain, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, homology-vanishes-above-dimension, homology-of-small-complexes, zeroth-homology-and-components, augmentation-and-reduced-homology]
sources:
  - ref: joswig-computing-invariants
    loc: "Homology 절, Examples 소절, invariants-body.tex:137–139"
    checked: original
    note: "출처는 꼭짓점 n 개, 변 e 개인 연결 그래프 Γ 에서 H_1(Γ) ≅ ℤ^{e−n+1} 이 곧바로 나온다고 적고, 근거로 변 n − 1 개인 생성나무를 잡으면 나무에 들지 않는 변 e − (n − 1) 개가 저마다 서로 다른 자유 생성원에 대응한다는 한 문장만 둔다. 이 항목의 (4)와 (6)이 이에 해당하고, 이 항목은 생성나무 대신 변의 개수에 대한 귀납으로 증명하며 연결이 아닌 그래프와 모든 R 에서 진술한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Example 4.1.4, p.57"
    checked: original
    note: "출처 Example 4.1.4 는 정사각형의 둘레(변 e_1, …, e_4)에서 1-사슬 Σ n_i e_i 가 순환이려면 꼭짓점마다의 조건에서 n_1 = n_2 = n_3 = n_4 이어야 하므로 Z_1(K) ≅ ℤ 가 e_1 + e_2 + e_3 + e_4 로 생성되고, 2-단체가 없어 B_1(K) = 0 이므로 H_1(K) = Z_1(K) = ℤ 라고 계산한다. 이 항목의 예 '정사각형의 둘레'가 같은 복합체를 (3)으로 계산한다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, 5HomologyGroups.tex:1377–1580"
    checked: original
    note: "출처의 Example 'Homology Group of Boundary of Triangle'(1377–)과 Example 'Homology Group of Boundary of Square'(1474–1580)는 삼각형과 정사각형의 둘레에서 ker ∂_1 을 연립방정식으로 구해 H_1(K) ≅ ℤ 를 얻는다. 정사각형의 예는 x_1 = x_2 = x_3 = x_4 에서 ker ∂_1 = ℤ([a_0, a_1] + [a_1, a_2] + [a_2, a_3] + [a_3, a_0]) 를 얻고 C_2(K) = 0 이므로 im ∂_2 = 0 이라고 적는다. 이 항목의 예 '정사각형의 둘레'와 같은 계산이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Joswig·Postol 근거 줄과 그래프 H1 의 귀납 증명을 확인"
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, $G - e$는 [[subgraph|부분그래프]]의 것이다. 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것, 숲은 [[tree|나무와 숲]]의 것이다. 단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것, 부분 복합체와 뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것, 그래프의 복합체 $K(G)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것, $G_K$는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. 방향 기호 $[a, b]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형과 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 영가군은 [[module|가군]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. 영으로 넓히기 $j_{Y, X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 $\pi_B$는 [[simplicial-homology|단체 호몰로지]]의 것이고, 걸음의 사슬 $c_w$는 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 $V \subseteq \mathbb{Z}$인 그래프이다. $e \in E$이면 $G - e$도 그래프이고 $K(G - e)$는 $K(G)$의 부분 복합체이며, 이때 $j_e = j_{K(G - e)^{(1)}, K(G)^{(1)}} : C_1(K(G - e); R) \to C_1(K(G); R)$로 쓴다.

1. (차원) $p \notin \{0, 1\}$이면 $H_p(K(G); R)$는 영가군이다. $B_1(K(G); R) = \{0\}$이고, $\pi_{B_1(K(G); R)} : Z_1(K(G); R) \to H_1(K(G); R)$는 동형사상이다.
2. (지운 변에서 $0$인 순환) $e \in E$이면
   $$
   \begin{aligned}
   &j_e\bigl(Z_1(K(G - e); R)\bigr) \\
   &\quad = \{z \in Z_1(K(G); R) :{} \\
   &\qquad\quad z(e) = 0\}
   \end{aligned}
   $$
   이다.
3. (변 하나를 지울 때) $e = \{x, y\} \in E$이고 $x < y$라 하자.
   - (i) $z \in Z_1(K(G); R)$이고 $z(e) = 1$이면, $Z_1(K(G); R)$는 부분가군 $j_e(Z_1(K(G - e); R))$와 $\{rz : r \in R\}$의 내부 직합이고, $r$을 $rz$로 보내는 함수 $R \to Z_1(K(G); R)$는 단사인 $R$-준동형이다.
   - (ii) $x$와 $y$가 $G - e$에서 이어져 있으면 $z(e) = 1$인 $z \in Z_1(K(G); R)$가 있다. 더 자세히, $w$가 $G - e$의 $y$에서 $x$로 가는 걸음이면 $w$는 $G$의 걸음이고, $z = [x, y] + c_w$는 $K(G)$의 $1$-순환이며 $z(e) = 1$이다. 여기서 $c_w$는 $K(G)$의 걸음 $w$의 사슬이다.
   - (iii) $x$와 $y$가 $G - e$에서 이어져 있지 않으면 모든 $z \in Z_1(K(G); R)$에서 $z(e) = 0$이고, 따라서 $Z_1(K(G); R) = j_e(Z_1(K(G - e); R))$이다.
4. (기저의 길이) $Z_1(K(G); R)$에는 길이 $|E| - |V| + |\mathcal{C}_G|$인 기저가 있다. 따라서 $Z_1(K(G); R)$와 $H_1(K(G); R)$는 자유 가군이고 $H_1(K(G); R) \cong R^{|E| - |V| + |\mathcal{C}_G|}$이다.
5. (숲과 나무) $G$가 숲인 것은 정확히 $Z_1(K(G); R) = \{0\}$일 때이고, 또 정확히 $H_1(K(G); R)$가 영가군일 때이다. $K(G)$가 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 뜻에서 $R$ 계수로 비순환인 것은 정확히 $G$가 나무일 때이다.
6. (자유 계수) $R$가 [[integral-domain|정역]]이면 $H_1(K(G); R)$의 자유 계수는 $|E| - |V| + |\mathcal{C}_G|$이다. 특히 $G$가 연결 그래프이면 $|E| - |V| + 1$이다.
7. (아무 복합체의 $1$-순환) $K$가 빈 복합체가 아닌 단체 복합체이면 $K^{\le 1} = K(G_K)$이고 $Z_1(K; R) = Z_1(K^{\le 1}; R)$이다. 따라서 $Z_1(K; R)$에는 길이 $|K^{(1)}| - |V(K)| + |\mathcal{C}_{G_K}|$인 기저가 있다.

증명에서 정수의 계산에 관하여 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, $G - e$, walks, being joined, $\mathcal{C}_G$, cycles, forests, simplicial complexes, subcomplexes, skeleta $K^{\le q}$, the complex $K(G)$ of a graph, the graph $G_K$, orientation symbols, modules, internal direct sums, bases, free modules, rank, the extension by zero $j_{Y,X}$, chain groups, boundary maps, cycles, boundaries, homology and the chain $c_w$ of a walk are as in the items cited in the Korean statement. $R$ is a commutative ring with identity.

Below, $G = (V, E)$ is a graph with $V \subseteq \mathbb{Z}$. For $e \in E$, $G - e$ is a graph and $K(G - e)$ is a subcomplex of $K(G)$; write $j_e = j_{K(G - e)^{(1)}, K(G)^{(1)}}$.

1. (Dimension) $H_p(K(G); R)$ is the zero module for $p \notin \{0, 1\}$. $B_1(K(G); R) = \{0\}$, and $\pi_{B_1(K(G); R)} : Z_1(K(G); R) \to H_1(K(G); R)$ is an isomorphism.
2. (Cycles vanishing on a deleted edge) For $e \in E$, $j_e(Z_1(K(G - e); R)) = \{z \in Z_1(K(G); R) : z(e) = 0\}$.
3. (Deleting an edge) Let $e = \{x, y\} \in E$ with $x < y$.
   - (i) If $z \in Z_1(K(G); R)$ and $z(e) = 1$, then $Z_1(K(G); R)$ is the internal direct sum of $j_e(Z_1(K(G - e); R))$ and $\{rz : r \in R\}$, and sending $r$ to $rz$ is an injective $R$-homomorphism $R \to Z_1(K(G); R)$.
   - (ii) If $x$ and $y$ are joined in $G - e$, there is $z \in Z_1(K(G); R)$ with $z(e) = 1$. More precisely, if $w$ is a walk in $G - e$ from $y$ to $x$, then $w$ is a walk in $G$, and $z = [x, y] + c_w$ is a $1$-cycle of $K(G)$ with $z(e) = 1$, where $c_w$ is the chain of the walk $w$ in $K(G)$.
   - (iii) If $x$ and $y$ are not joined in $G - e$, then $z(e) = 0$ for every $z \in Z_1(K(G); R)$, so $Z_1(K(G); R) = j_e(Z_1(K(G - e); R))$.
4. (Length of a basis) $Z_1(K(G); R)$ has a basis of length $|E| - |V| + |\mathcal{C}_G|$. Hence $Z_1(K(G); R)$ and $H_1(K(G); R)$ are free and $H_1(K(G); R) \cong R^{|E| - |V| + |\mathcal{C}_G|}$.
5. (Forests and trees) $G$ is a forest exactly when $Z_1(K(G); R) = \{0\}$, and exactly when $H_1(K(G); R)$ is the zero module. $K(G)$ is acyclic over $R$ in the sense of [[augmentation-and-reduced-homology|augmentation and reduced homology]] exactly when $G$ is a tree.
6. (Rank) If $R$ is an integral domain, the rank of $H_1(K(G); R)$ is $|E| - |V| + |\mathcal{C}_G|$; for a connected graph it is $|E| - |V| + 1$.
7. (1-cycles of any complex) If $K$ is a nonempty simplicial complex, then $K^{\le 1} = K(G_K)$ and $Z_1(K; R) = Z_1(K^{\le 1}; R)$. Hence $Z_1(K; R)$ has a basis of length $|K^{(1)}| - |V(K)| + |\mathcal{C}_{G_K}|$.

In the proofs we use the accepted laws of integer arithmetic of the entry on the well-ordering principle and the accepted fact that sums and differences of integers are integers.
:::

## 직관

그래프의 복합체에는 $2$-단체가 없으므로 경계가 될 $1$-사슬이 $0$뿐이고, $1$번째 호몰로지는 $1$-순환 그 자체입니다. 순환은 "꼭짓점마다 들어오는 양과 나가는 양이 같은" 변의 계수 배정입니다.

변 $e$ 하나를 지워 보면 두 경우가 있습니다. 두 끝점이 남은 그래프에서도 이어져 있으면, $e$를 지나고 남은 그래프를 따라 돌아오는 순환이 하나 생기고, 모든 순환은 그것의 배수를 빼면 $e$를 쓰지 않는 순환이 됩니다. 그래서 순환의 가군의 기저가 지운 그래프의 것보다 하나 깁니다. 두 끝점이 이어져 있지 않으면 $e$를 지나는 흐름은 돌아올 길이 없으므로, 어떤 순환도 $e$에 값을 줄 수 없습니다. 이때는 변이 하나 줄어도 연결 성분이 하나 늘어서 $|E| - |V| + |\mathcal{C}_G|$가 그대로입니다. 두 경우 모두 이 수가 순환의 가군의 기저의 길이와 함께 움직이므로, 변을 하나씩 지우는 귀납으로 기저의 길이가 나옵니다.

그래프 이론에서는 사이클이 없는 그래프, 곧 숲을 "비순환 그래프"라고도 부릅니다. 이 강의의 비순환은 복합체에 대한 말이고, 그래프의 복합체 $K(G)$가 비순환인 것은 $G$가 숲일 때가 아니라 나무일 때입니다. 숲의 연결 성분이 둘 이상이면 $\tilde{H}_0$이 남기 때문입니다.

## 증명

:::idea
(2)와 (3)이 핵심입니다. $z(e) = 1$인 순환 $z$가 있으면 모든 순환 $c$를 $(c - c(e)z) + c(e)z$로 나누어, 앞의 것은 $e$에서 $0$이므로 $G - e$의 순환입니다. 그런 $z$는 $e$의 방향 기호와 돌아오는 걸음의 사슬을 더해 만듭니다. 두 끝점이 이어져 있지 않으면, 순환에서 $e$의 몫을 뺀 나머지의 경계가 $G - e$에서 $0$-경계가 되어야 하는데, $x$가 있는 연결 성분에서 계수의 합이 $z(e)$이므로 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (2)에 의해 $z(e) = 0$입니다. 기저의 길이는 변의 개수에 대한 귀납으로 셉니다.
:::

:::proof
[[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (i)에 의해 $K(G)$는 단체 복합체이고 $V(K(G)) = V$, $K(G)^{(0)} = \{\{v\} : v \in V\}$, $K(G)^{(1)} = E$이며 $p \ge 2$에서 $K(G)^{(p)} = \emptyset$이다. $e \in E$이면 [[subgraph|부분그래프]]에 의해 $G - e = (V, E - \{e\})$는 그래프이고, $K(G - e) = \{\{v\} : v \in V\} \cup (E - \{e\}) \subseteq K(G)$이므로 $K(G - e)$는 $K(G)$의 부분 복합체이다([[subcomplex-and-skeleton|부분 복합체와 뼈대]]). [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (8)에 의해 $G_{K(G)} = G$이고 $G_{K(G - e)} = G - e$이다. $K(G)$와 $K(G - e)$의 $0$-단체 전체는 같으므로 [[chain-group|사슬군]]의 (5)에 의해 $j_{K(G - e)^{(0)}, K(G)^{(0)}}$는 항등함수이다.

**(1)의 증명.** $p < 0$이거나 $p \ge 2$이면 $K(G)^{(p)} = \emptyset$이므로 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $H_p(K(G); R)$는 영가군이다. $K(G)^{(2)} = \emptyset$이므로 그 항목의 (2)에 의해 $B_1(K(G); R) = \{0\}$이고 $\pi_{B_1(K(G); R)}$는 동형사상이다.

**(2)의 증명.** $c \in Z_1(K(G - e); R)$이면 [[cycles-and-boundaries|순환과 경계]]의 (5)에 의해 $j_e(c) \in Z_1(K(G); R)$이고, 사슬군의 (5)에 의해 $j_e(c)$는 $E - (E - \{e\}) = \{e\}$의 원소에서 값이 $0$이므로 $j_e(c)(e) = 0$이다. 거꾸로 $z \in Z_1(K(G); R)$이고 $z(e) = 0$이면, $z$는 $K(G)^{(1)} - K(G - e)^{(1)} = \{e\}$의 모든 단체에서 값이 $0$이므로 사슬군의 (5)에 의해 $z = j_e(c)$인 $c \in C_1(K(G - e); R)$가 있고, 순환과 경계의 (5)에 의해 $c \in Z_1(K(G - e); R)$이다.

**(3)의 증명.** $N = j_e(Z_1(K(G - e); R))$로 쓰자. $j_e$를 $Z_1(K(G - e); R)$로 제한한 것은 $R$-준동형이므로([[module-homomorphism|가군 준동형과 동형사상]]의 (5)의 (i)) $N$은 $C_1(K(G); R)$의 부분가군이고([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]), (2)에 의해 $N \subseteq Z_1(K(G); R)$이다.

(i) [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)에 의해 $c$를 $c(e)$로 보내는 함수 $C_1(K(G); R) \to R$는 $R$-준동형이다. $r$을 $rz$로 보내는 함수는 [[module|가군]]의 공리에 의해 $R$-준동형이고 그 값은 [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $Z_1(K(G); R)$에 속하며, $(rz)(e) = r z(e) = r$이므로 단사이다. 따라서 $L = \{rz : r \in R\}$은 부분가군이다. $c \in Z_1(K(G); R)$이면 $c - c(e)z \in Z_1(K(G); R)$이고 $(c - c(e)z)(e) = c(e) - c(e) = 0$이므로 (2)에 의해 $c - c(e)z \in N$이고, $c = (c - c(e)z) + c(e)z \in N + L$이다. $rz \in N$이면 (2)에 의해 $r = (rz)(e) = 0$이므로 $N \cap L = \{0\}$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $Z_1(K(G); R)$는 $N$과 $L$의 내부 직합이다.

(ii) [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)에 의해 $w$는 $G$의 $y$에서 $x$로 가는 걸음이고, $w$가 지나는 변은 모두 $G - e$의 변이므로 $e$가 아니다. $G = G_{K(G)}$이므로 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (1)의 (ii)에 의해 $\partial_1(c_w) = e_{\{x\}} - e_{\{y\}}$이고, 그 항목의 (1)의 (iii)에 의해 $c_w(e) = 0$이다. $x < y$이므로 [[chain-group|사슬군]]의 (3)에 의해 $[x, y] = e_e$이고 $[x] = e_{\{x\}}$, $[y] = e_{\{y\}}$이며, [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\partial_1([x, y]) = e_{\{y\}} - e_{\{x\}}$이다. 따라서
$$
\begin{aligned}
\partial_1(z) &= (e_{\{y\}} - e_{\{x\}}) + (e_{\{x\}} - e_{\{y\}}) \\
&= 0
\end{aligned}
$$
이고 $z(e) = e_e(e) + c_w(e) = 1 + 0 = 1$이다.

(iii) $z \in Z_1(K(G); R)$이고 $t = z(e)$라 하자. $d = z - t e_e$로 두면 $d(e) = t - t = 0$이므로, 사슬군의 (5)에 의해 $d = j_e(d')$인 $d' \in C_1(K(G - e); R)$가 있다. 경계 사상의 (6)과 위에서 본 것($0$-사슬의 영으로 넓히기는 항등함수)에 의해 $\partial^{K(G)}_1(d) = \partial^{K(G - e)}_1(d')$이고, $\partial_1(z) = 0$과 (ii)의 계산에 의해
$$
\begin{aligned}
\partial^{K(G - e)}_1(d') &= -t\,\partial_1(e_e) \\
&= t e_{\{x\}} - t e_{\{y\}}
\end{aligned}
$$
이다. 따라서 $t e_{\{x\}} - t e_{\{y\}} \in B_0(K(G - e); R)$이다. $C = [x]_{G - e}$로 두면 $x$와 $y$가 $G - e$에서 이어져 있지 않으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)에 의해 $y \notin C$이다. $0$-사슬 $t e_{\{x\}} - t e_{\{y\}}$의 $\{v\}$에서의 값은 $v = x$이면 $t$, $v \in C - \{x\}$이면 $0$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 $C$ 위의 합은 $t$이다. [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (2)를 $K(G - e)$에 쓰면($G_{K(G - e)} = G - e$) 이 합은 $0$이어야 하므로 $t = 0$이다. 그러면 (2)에 의해 모든 $1$-순환이 $N$에 속하고, $N \subseteq Z_1(K(G); R)$이므로 $Z_1(K(G); R) = N$이다.

**(4)의 증명.** $0$ 이상인 정수 $m$마다 명제 $\Psi_m$을 "$V \subseteq \mathbb{Z}$이고 $|E| = m$인 모든 그래프 $G = (V, E)$에서 $Z_1(K(G); R)$에 길이 $m - |V| + |\mathcal{C}_G|$인 기저가 있다"로 두고, [[mathematical-induction|수학적 귀납법]]으로 모든 $m \ge 0$에서 $\Psi_m$을 보인다.

$m = 0$이면 $E = \emptyset$이므로 $K(G)^{(1)} = \emptyset$이고 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $Z_1(K(G); R)$는 영가군이며, 길이 $0$인 열이 그 기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (i)). [[tree|나무와 숲]]의 (4)에 의해 변이 없는 그래프는 숲이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $|V| - 0 = |\mathcal{C}_G|$, 곧 $0 - |V| + |\mathcal{C}_G| = 0$이다.

$\Psi_m$이 성립한다고 하고 $|E| = m + 1$인 그래프 $G = (V, E)$, $V \subseteq \mathbb{Z}$를 보자. $E \ne \emptyset$이므로 $e \in E$가 있고, $e = \{x, y\}$, $x < y$로 쓴다. $G - e$는 변이 $m$개인 그래프이므로 $\Psi_m$에 의해 $Z_1(K(G - e); R)$에는 길이 $k = m - |V| + |\mathcal{C}_{G - e}|$인 기저 $b_1, \dots, b_k$가 있다. $j_e$를 $Z_1(K(G - e); R) \to N$으로 본 것은 단사이고(사슬군의 (5)) 전사인 $R$-준동형이므로 동형사상이고, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (6)의 (iv)에 의해 $j_e(b_1), \dots, j_e(b_k)$는 $N$의 기저이다.

경우 1: $x$와 $y$가 $G - e$에서 이어져 있다. (3)의 (ii)에 의해 $z(e) = 1$인 $z \in Z_1(K(G); R)$가 있고, (3)의 (i)에 의해 $Z_1(K(G); R)$는 $N$과 $L = \{rz : r \in R\}$의 내부 직합이다. $(rz)(e) = r$이므로 $rz = 0$이면 $r = 0$이고, 길이 $1$인 열 $z$는 $L$의 기저이다(가군의 일차독립과 기저의 (4)의 (ii)와 (7)). 그 항목의 (8)의 (ii)에 의해 $j_e(b_1), \dots, j_e(b_k), z$는 $Z_1(K(G); R)$의 기저이고 그 길이는 $k + 1$이다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (ii)에 의해 $\mathcal{C}_{G - e} = \mathcal{C}_G$이므로 $k + 1 = (m + 1) - |V| + |\mathcal{C}_G|$이다.

경우 2: $x$와 $y$가 $G - e$에서 이어져 있지 않다. (3)의 (iii)에 의해 $Z_1(K(G); R) = N$이므로 $j_e(b_1), \dots, j_e(b_k)$가 그 기저이다. [[tree|나무와 숲]]의 (1)의 (i)에 의해 $e$는 $G$의 어떤 사이클도 지나지 않는 변이므로, 그 항목의 (1)의 (ii)에 의해 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이고 $k = (m + 1) - |V| + |\mathcal{C}_G|$이다.

두 경우 모두 $\Psi_{m+1}$이 성립한다. 따라서 모든 그래프에서 $Z_1(K(G); R)$에 길이 $|E| - |V| + |\mathcal{C}_G|$인 기저가 있다. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $Z_1(K(G); R)$는 자유 가군이고 $R^{|E| - |V| + |\mathcal{C}_G|} \cong Z_1(K(G); R)$이며, (1)의 동형사상과 가군 준동형과 동형사상의 (4)의 (iii)에 의해 $H_1(K(G); R)$도 그렇다.

**(5)의 증명.** $G$가 숲이면 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 $|E| - |V| + |\mathcal{C}_G| = 0$이므로 (4)에 의해 $Z_1(K(G); R)$에는 길이 $0$인 기저가 있고, 가군의 일차독립과 기저의 (4)의 (i)에 의해 영가군이다. $G$가 숲이 아니면 $G$에 사이클이 있고, 그 사이클이 지나는 변 $e = \{x, y\}$($x < y$)를 하나 잡으면 [[tree|나무와 숲]]의 (1)의 (i)에 의해 $x$와 $y$는 $G - e$에서 이어져 있다. (3)의 (ii)에 의해 $z(e) = 1$인 $1$-순환 $z$가 있고, $1 \ne 0$이므로 $z \ne 0$이다. 따라서 $G$가 숲인 것은 정확히 $Z_1(K(G); R) = \{0\}$일 때이다. (1)의 동형사상에 의해 이것은 $H_1(K(G); R)$가 영가군인 것과 같다.

나무. 첨가 사상과 축약 호몰로지의 (4)에 의해 $K(G)$가 $R$ 계수로 비순환인 것은 정확히 $K(G)$가 연결된 복합체이고 $p \ge 1$에서 $H_p(K(G); R)$가 영가군일 때이다. (1)에 의해 $p \ge 2$에서는 늘 영가군이고, 위에서 본 것에 의해 $H_1(K(G); R)$가 영가군인 것은 정확히 $G$가 숲일 때이다. [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (4)의 (i)과 $G_{K(G)} = G$, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $K(G)$가 연결된 복합체인 것은 정확히 $G$가 연결 그래프일 때이다($K(G) \ne \emptyset$). 따라서 $K(G)$가 $R$ 계수로 비순환인 것은 정확히 $G$가 연결 그래프이고 숲, 곧 나무일 때이다.

**(6)의 증명.** (4)와 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 자유 계수는 $|E| - |V| + |\mathcal{C}_G|$이다. $G$가 연결 그래프이면 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $|\mathcal{C}_G| = 1$이다.

**(7)의 증명.** $L = K^{\le 1}$로 두자. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (3)의 (i)과 (ii)에 의해 $L$은 $K$의 부분 복합체이고 $V(L) = V(K) \ne \emptyset$이며, $L^{(1)} = K^{(1)}$이고 $p \ge 2$에서 $L^{(p)} = \emptyset$이다. $L \ne \emptyset$이므로 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (iii)에 의해 $(V(L), L^{(1)}) = (V(K), K^{(1)}) = G_K$는 그래프이고 $L = K(G_K)$이다. [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (3)의 (iii)에 의해 $Z_1(L; R) = Z_1(K; R)$이고, (4)를 $G_K$에 쓰면 된다. $V(K) \subseteq \mathbb{Z}$는 [[abstract-simplicial-complex|단체 복합체]]의 정의에서 나온다.
:::

## 예시와 반례

:::example[정사각형의 둘레]
꼭짓점 집합이 $\{0, 1, 2, 3\}$이고 변 집합이 $\{\{0, 1\}, \{1, 2\}, \{2, 3\}, \{0, 3\}\}$인 그래프를 $G$라 합시다. $G$는 연결 그래프이므로 (6)에 의해 $H_1(K(G); \mathbb{Z})$의 자유 계수는 $4 - 4 + 1 = 1$입니다.

순환을 직접 만들어 봅시다. $e = \{0, 3\}$이고 $x = 0$, $y = 3$입니다. $G - e$에서 $3, 2, 1, 0$을 차례로 지나는 걸음 $w$가 $3$에서 $0$으로 가므로, (3)의 (ii)에 의해
$$
z = [0, 3] + [3, 2] + [2, 1] + [1, 0]
$$
은 $1$-순환이고 $z(\{0, 3\}) = 1$입니다. $w$가 네 꼭짓점을 모두 지나므로 $G - e$는 연결 그래프이고, 꼭짓점이 넷, 변이 셋이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 숲이며, (5)에 의해 $Z_1(K(G - e); \mathbb{Z}) = \{0\}$입니다. 따라서 (3)의 (i)에 의해 $Z_1(K(G); \mathbb{Z}) = \{rz : r \in \mathbb{Z}\}$이고, (1)에 의해 $H_1(K(G); \mathbb{Z})$는 $z$의 호몰로지류로 생성되며 $\mathbb{Z}$와 동형입니다. $z$는 $[0, 1] + [1, 2] + [2, 3] + [3, 0]$의 $-1$배입니다.
:::

:::counterexample[꽉 찬 삼각형에서는 1-순환이 경계가 된다]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 합시다. $G_T$는 꼭짓점 셋과 변 셋의 연결 그래프이므로 (7)에 의해 $Z_1(T; R)$에는 길이 $3 - 3 + 1 = 1$인 기저가 있습니다. 그러나 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (4)에 의해 $Z_1(T; R) = B_1(T; R)$이고 $H_1(T; R)$는 영가군입니다. (4)의 $H_1(K(G); R) \cong R^{|E| - |V| + |\mathcal{C}_G|}$는 $2$-단체가 없는 복합체 $K(G)$에 대한 것이고, $2$-단체가 있는 복합체에서는 (7)이 $1$-순환의 가군만 셉니다.
:::

## 확인 질문

:::check[$G$가 나무이면 $H_1(K(G); R)$는 무엇인가?]
나무는 숲이므로 (5)에 의해 $H_1(K(G); R)$는 영가군입니다. (4)로 보면 [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|E| = |V| - 1$이고 $|\mathcal{C}_G| = 1$이므로 기저의 길이는 $(|V| - 1) - |V| + 1 = 0$입니다.
:::

:::check[꼭짓점 $\{0, 1, 2, 3\}$ 위의 모든 두 점을 변으로 잇는 그래프 $G$에서 $H_1(K(G); \mathbb{Z})$의 자유 계수는 얼마인가?]
변은 $6$개, 꼭짓점은 $4$개이고 $G$는 연결 그래프이므로 (6)에 의해 $6 - 4 + 1 = 3$입니다.
:::
