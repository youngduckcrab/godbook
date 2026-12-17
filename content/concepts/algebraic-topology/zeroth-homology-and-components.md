---
title: 0차 호몰로지와 연결 성분
title_en: Zeroth Homology and Connected Components
aliases: [0번째 호몰로지, H_0 과 연결 성분, 걸음의 사슬, 0-경계의 판정, zeroth homology, H_0 and components, chain of a walk]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체의 그래프에서 걸음을 따라 변의 방향 기호를 더한 1-사슬의 경계는 끝점에서 시작점을 뺀 것이다. 이것으로 0-사슬이 0-경계인 것은 정확히 연결 성분마다 꼭짓점의 계수의 합이 0 일 때라는 것과, 두 꼭짓점이 호몰로그한 것은 정확히 같은 연결 성분에 있을 때라는 것을 보인다. 그래서 0번째 호몰로지는 연결 성분 전체의 집합 위의 자유 가군과 동형이고, 성분마다 꼭짓점 하나의 류를 모은 것이 기저이다. 연결된 복합체의 0번째 호몰로지는 계수환과 동형이고, 빈 복합체의 것은 영가군이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, recursion-theorem, maximum-of-finite-set, abstract-simplicial-complex, simplicial-complex-examples, ordered-simplex-symbol, graph, walk-and-path-in-a-graph, components-of-a-graph, graph-of-a-simplicial-complex, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, integral-domain, rank-of-free-module-over-a-domain, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, homology-vanishes-above-dimension]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Theorem 4.1.9 와 그 뒤 문단, p.58"
    checked: original
    note: "출처 Theorem 4.1.9 는 H_0(K) 가 자유 아벨군이고, |K| 의 연결 성분마다 꼭짓점 하나를 모은 것의 호몰로지류가 H_0(K) 의 기저이며, 특히 |K| 가 연결이면 H_0(K) ≅ ℤ 라고 진술한다. 뒤 문단은 증명의 생각으로, 같은 성분의 두 꼭짓점 v, w 가 변의 경로 [v, a_1], …, [a_{n−1}, w] 로 이어지고 그 1-사슬의 경계가 w − v 라는 것과, 한 단체는 한 성분에만 들므로 Σ n_α v_α 꼴의 사슬은 경계가 될 수 없다는 것을 적는다. 출처는 성분을 실현 |K| 의 연결 성분으로 말하고, 이 항목은 성분을 복합체의 그래프 G_K 의 연결 성분으로 둔다. 이 항목의 (1)의 (ii)가 경로의 1-사슬의 경계이고, (4)가 Theorem 4.1.9 에 해당한다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:54–55"
    checked: original
    note: "출처는 ∂_0 = 0 으로 두면 H_0(Δ; R) ≅ R 인 것은 정확히 Δ 가 연결일 때라고 적는다. 이 항목은 연결이면 H_0(K; R) ≅ R 이라는 방향을 모든 R 에서 (5)로, 역방향을 R 가 정역일 때 (7)로 진술한다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:452, 457–458"
    checked: original
    note: "출처는 0번째 베티 수가 경로연결 성분의 개수를 센다고 적고(452), 복합체에 연결 성분이 N 개 있으면 H_0 이 계수군 N 개의 직합과 동형이라고 성질 목록에 적는다(457–458). 이 항목의 (4)와 (7)이 이에 해당한다."
  - ref: mishra-simplicial-homology
    loc: "Homology Groups 절, 호몰로지 군의 해석 표, 5HomologyGroups.tex:1297"
    checked: original
    note: "출처의 표는 H_0(K) 가 단체 복합체 K 의 연결 성분의 개수를 센다고 적고, 예로 H_0(K) ≅ ℤ^2 이면 K 가 두 조각으로 나뉜다고 적는다. 이 항목의 (7)이 R = ℤ 에서 이 개수를 자유 계수로 진술한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Joswig·Postol 근거 줄과 그래프 H1 의 귀납 증명을 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 그래프의 복합체 $K(G)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이다. 복합체의 그래프 $G_K$와 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이고, 걸음과 그 길이, 시작점, 끝점, 지나는 변은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것, "이어져 있다", 연결 성분 $[v]_G$, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, 열의 합 $\sum_{i=1}^{k}$는 그 항목의 것이다. $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]]의 것, 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것이다. $R^X$, $e_x$, 나열과 유한집합 위의 합 $\sum_{x \in X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, 방향 기호 $[w_0, \dots, w_p]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$, 호몰로지류, 호몰로그는 [[simplicial-homology|단체 호몰로지]]의 것이다.

**걸음의 사슬.** $K$가 빈 복합체가 아닌 단체 복합체이고 $w : \{0, \dots, k\} \to V(K)$가 $G_K$의 길이 $k$인 걸음이라 하자. 아래 (1)의 (i)에 의해 $1 \le i \le k$이면 $\{w(i - 1), w(i)\} \in K^{(1)}$이고 $(w(i - 1), w(i))$는 그 꼭짓점 열이므로, 방향 기호 $[w(i - 1), w(i)] \in C_1(K; R)$가 정해진다.
$$
c_w = \sum_{i=1}^{k} [w(i - 1), w(i)]
$$
를 걸음 $w$의 **사슬**이라 한다. $k = 0$이면 $c_w$는 빈 합 $0$이다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이고, $K \ne \emptyset$이면 $\mathcal{C} = \mathcal{C}_{G_K}$로 쓴다.

1. (걸음의 사슬) $K \ne \emptyset$이고 $w$가 $G_K$의 $u$에서 $v$로 가는 길이 $k$인 걸음이라 하자.
   - (i) $1 \le i \le k$이면 $w(i - 1) \ne w(i)$이고 $\{w(i - 1), w(i)\} \in K^{(1)}$이며, $[w(i - 1), w(i)]$는 $e_{\{w(i - 1), w(i)\}}$이거나 $-e_{\{w(i - 1), w(i)\}}$이다.
   - (ii) $\partial_1(c_w) = e_{\{v\}} - e_{\{u\}}$이다.
   - (iii) $\tau \in K^{(1)}$이 $w$가 지나는 변이 아니면 $c_w(\tau) = 0$이다.
2. ($0$-경계의 판정) $K \ne \emptyset$이고 $c \in C_0(K; R)$이면, $c$가 $0$-경계인 것은 정확히 모든 $C \in \mathcal{C}$에서
   $$
   \sum_{v \in C} c(\{v\}) = 0
   $$
   일 때이다.
3. (같은 성분의 꼭짓점) $K \ne \emptyset$이고 $u, v \in V(K)$이면, $e_{\{u\}}$와 $e_{\{v\}}$가 호몰로그한 것은 정확히 $u$와 $v$가 $G_K$에서 이어져 있을 때, 곧 $[u]_{G_K} = [v]_{G_K}$일 때이다.
4. ($H_0$과 연결 성분) $K \ne \emptyset$이라 하자.
   - (i) 모든 $v \in V(K)$에서 $\Phi(e_{\{v\}}) = e_{[v]_{G_K}}$인 $R$-준동형 $\Phi : C_0(K; R) \to R^{\mathcal{C}}$가 정확히 하나 있고, 모든 $c \in C_0(K; R)$와 $C \in \mathcal{C}$에서 $\Phi(c)(C) = \sum_{v \in C} c(\{v\})$이다. $\Phi$는 전사이고 $\operatorname{Ker} \Phi = B_0(K; R)$이다.
   - (ii) 함수 $H_0(K; R) \to R^{\mathcal{C}}$로서 모든 $c \in C_0(K; R)$에서 $c + B_0(K; R)$를 $\Phi(c)$로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다.
   - (iii) $\xi : \mathcal{C} \to V(K)$가 모든 $C \in \mathcal{C}$에서 $\xi(C) \in C$인 함수이면, (ii)의 동형사상의 역사상은 모든 $C$에서 $e_C$를 $e_{\{\xi(C)\}} + B_0(K; R)$로 보낸다. 따라서 $n = |\mathcal{C}|$이고 $h$가 $\mathcal{C}$의 나열이면
     $$
     \begin{aligned}
     &e_{\{\xi(h(1))\}} + B_0(K; R), \\
     &\quad \dots, e_{\{\xi(h(n))\}} + B_0(K; R)
     \end{aligned}
     $$
     는 $H_0(K; R)$의 기저이고, $H_0(K; R)$는 자유 가군이며 $H_0(K; R) \cong R^n$이다. 그런 $\xi$로 $\xi(C) = \min C$인 함수가 있다.
5. (연결된 복합체) $K$가 연결된 복합체이면, 모든 $v \in V(K)$에서 $r \in R$를 $r e_{\{v\}} + B_0(K; R)$로 보내는 함수 $R \to H_0(K; R)$는 동형사상이다. $K \ne \emptyset$이고 $K$가 연결된 복합체가 아니면 $|\mathcal{C}| \ge 2$이다.
6. (빈 복합체) $K = \emptyset$이면 $H_0(K; R)$는 영가군이다.
7. (정역 계수) $R$가 [[integral-domain|정역]]이면 $H_0(K; R)$는 자유 가군이고, 그 자유 계수는 $K \ne \emptyset$이면 $|\mathcal{C}|$, $K = \emptyset$이면 $0$이다. 따라서 $K$가 연결된 복합체인 것은 정확히 $H_0(K; R)$의 자유 계수가 $1$일 때이다. 특히 $H_0(K)$는 자유 계수가 연결 성분의 개수인 자유 가군이다.
8. (그래프의 복합체) $G = (V, E)$가 그래프이고 $V \subseteq \mathbb{Z}$이면 $G_{K(G)} = G$이고, 따라서 $H_0(K(G); R) \cong R^{\mathcal{C}_G}$이다.
:::

:::english
The complex and its vertex set, the graph $G_K$, walks, connectedness and the components $[v]_G$, $\mathcal{C}_G$, chain groups, direction symbols, boundary maps and homology are as in the items cited in the Korean statement. $R$ is a commutative ring with identity.

**Chain of a walk.** Let $K$ be a nonempty simplicial complex and $w : \{0, \dots, k\} \to V(K)$ a walk of length $k$ in $G_K$. By (1)(i) below, for $1 \le i \le k$ we have $\{w(i - 1), w(i)\} \in K^{(1)}$ with vertex sequence $(w(i - 1), w(i))$, so the direction symbol $[w(i - 1), w(i)] \in C_1(K; R)$ is defined. We call $c_w = \sum_{i=1}^{k} [w(i - 1), w(i)]$ the **chain** of the walk $w$; for $k = 0$ it is the empty sum $0$.

The following hold. Here $K$ is a simplicial complex, and when $K \ne \emptyset$ we write $\mathcal{C} = \mathcal{C}_{G_K}$.

1. (Chain of a walk) Let $K \ne \emptyset$ and let $w$ be a walk of length $k$ in $G_K$ from $u$ to $v$. (i) For $1 \le i \le k$, $w(i - 1) \ne w(i)$, $\{w(i - 1), w(i)\} \in K^{(1)}$, and $[w(i - 1), w(i)]$ is $\pm e_{\{w(i - 1), w(i)\}}$. (ii) $\partial_1(c_w) = e_{\{v\}} - e_{\{u\}}$. (iii) If $\tau \in K^{(1)}$ is not an edge traversed by $w$, then $c_w(\tau) = 0$.
2. (Criterion for 0-boundaries) Let $K \ne \emptyset$ and $c \in C_0(K; R)$. Then $c$ is a $0$-boundary exactly when $\sum_{v \in C} c(\{v\}) = 0$ for every $C \in \mathcal{C}$.
3. (Vertices in one component) Let $K \ne \emptyset$ and $u, v \in V(K)$. Then $e_{\{u\}}$ and $e_{\{v\}}$ are homologous exactly when $u$ and $v$ are connected in $G_K$, i.e. $[u]_{G_K} = [v]_{G_K}$.
4. ($H_0$ and components) Let $K \ne \emptyset$. (i) There is exactly one $R$-homomorphism $\Phi : C_0(K; R) \to R^{\mathcal{C}}$ with $\Phi(e_{\{v\}}) = e_{[v]_{G_K}}$ for all $v \in V(K)$; it satisfies $\Phi(c)(C) = \sum_{v \in C} c(\{v\})$, it is surjective, and $\operatorname{Ker} \Phi = B_0(K; R)$. (ii) There is exactly one function $H_0(K; R) \to R^{\mathcal{C}}$ sending $c + B_0(K; R)$ to $\Phi(c)$ for all $c$, and it is an isomorphism. (iii) If $\xi : \mathcal{C} \to V(K)$ is a function with $\xi(C) \in C$ for all $C$, the inverse of this isomorphism sends $e_C$ to $e_{\{\xi(C)\}} + B_0(K; R)$. Hence for $n = |\mathcal{C}|$ and a listing $h$ of $\mathcal{C}$ the classes $e_{\{\xi(h(k))\}} + B_0(K; R)$, $k = 1, \dots, n$, form a basis of $H_0(K; R)$, so $H_0(K; R)$ is free and $H_0(K; R) \cong R^n$. The function $\xi(C) = \min C$ is such a function.
5. (Connected complexes) If $K$ is a connected complex, then for every $v \in V(K)$ the function $R \to H_0(K; R)$ sending $r$ to $r e_{\{v\}} + B_0(K; R)$ is an isomorphism. If $K \ne \emptyset$ is not a connected complex, then $|\mathcal{C}| \ge 2$.
6. (Empty complex) If $K = \emptyset$, then $H_0(K; R)$ is the zero module.
7. (Domain coefficients) If $R$ is an integral domain, then $H_0(K; R)$ is free of rank $|\mathcal{C}|$ when $K \ne \emptyset$ and of rank $0$ when $K = \emptyset$. Hence $K$ is a connected complex exactly when $H_0(K; R)$ has rank $1$. In particular $H_0(K)$ is free of rank equal to the number of components.
8. (Complex of a graph) If $G = (V, E)$ is a graph with $V \subseteq \mathbb{Z}$, then $G_{K(G)} = G$ and hence $H_0(K(G); R) \cong R^{\mathcal{C}_G}$.
:::

## 직관

변 $\{a, b\}$의 경계는 두 끝점의 차이므로, 변으로 이어진 두 꼭짓점은 같은 호몰로지류를 줍니다. 걸음을 따라 변을 하나씩 이으면 중간의 꼭짓점이 모두 지워져(망원 합) 시작점과 끝점만 남으므로, 같은 연결 성분의 꼭짓점은 모두 같은 류를 줍니다.

거꾸로 경계는 연결 성분을 넘어가지 못합니다. 변의 두 끝점은 늘 같은 성분에 있으므로 변의 경계 $e_{\{b\}} - e_{\{a\}}$는 성분마다 계수를 더하면 $0$입니다. 그래서 "성분마다 계수의 합"이 $0$-사슬의 류를 정확히 기록하는 좌표가 되고, $H_0$은 성분마다 $R$를 하나씩 둔 자유 가군이 됩니다. 성분이 하나뿐이면 $R$ 하나이고, 꼭짓점이 없으면 영가군입니다.

## 증명

:::idea
걸음의 사슬의 경계를 망원 합으로 계산해 같은 성분의 꼭짓점이 호몰로그함을 보인다. 꼭짓점 $v$를 그 성분 $[v]$의 한 점의 함수 $e_{[v]}$로 보내는 준동형 $\Phi$가 경계를 $0$으로 보내므로 $H_0$에서 $R^{\mathcal{C}}$로 가는 준동형을 주고, 성분마다 꼭짓점 하나의 류로 가는 준동형이 그 역사상이라는 것을 기저에서 확인한다.
:::

:::proof
[[chain-group|사슬군]]의 (3)과 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)에 의해 $p = 0$에서 $[x] = e_{\{x\}}$이다. $K \ne \emptyset$이면 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 (1)에 의해 $G_K$는 그래프이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)에 의해 $\mathcal{C}$는 $V(K)$의 분할인 유한집합이며 $v \in [v]_{G_K}$이다. 아래에서 $[v]$는 $[v]_{G_K}$를 뜻하고 $B = B_0(K; R)$로 쓴다. [[simplicial-homology|단체 호몰로지]]의 (5)에 의해 $H_0(K; R) = C_0(K; R)/B$이다.

**(1)의 증명.** (i) $w$는 걸음이므로 $\{w(i - 1), w(i)\}$는 $G_K$의 변이고, [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (1)의 (iv)에 의해 $w(i - 1) \ne w(i)$이다. 단체 복합체의 그래프와 연결의 (1)에 의해 $\{w(i - 1), w(i)\} \in K$이고, 원소가 $2$개이므로 $K^{(1)}$의 원소이다. $(w(i - 1), w(i))$는 이 $1$-단체의 꼭짓점 열이므로 사슬군의 (3)에 의해 $[w(i - 1), w(i)]$는 $e_{\{w(i - 1), w(i)\}}$이거나 $-e_{\{w(i - 1), w(i)\}}$이다.

(ii) $1 \le i \le k$이면 [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $\partial_1([w(i - 1), w(i)]) = e_{\{w(i)\}} - e_{\{w(i - 1)\}}$이다. $\partial_1$은 $R$-준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)과 (6)의 (vi)(망원 합)에 의해
$$
\begin{aligned}
\partial_1(c_w) &= \sum_{i=1}^{k} \bigl(e_{\{w(i)\}} - e_{\{w(i - 1)\}}\bigr) \\
&= e_{\{w(k)\}} - e_{\{w(0)\}}
\end{aligned}
$$
이다. 망원 합은 $a_j = e_{\{w(j - 1)\}}$($1 \le j \le k + 1$)로 두고 쓴 것이다. $k = 0$이면 두 변이 모두 $0$이다($w(0) = w(k)$).

(iii) $\tau$가 $w$가 지나는 변이 아니면 $1 \le i \le k$인 모든 $i$에서 $\tau \ne \{w(i - 1), w(i)\}$이므로 (i)에 의해 $[w(i - 1), w(i)](\tau) = 0$이다. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (2)에 의해 $\tau$에서의 값을 보는 함수 $C_1(K; R) \to R$는 $R$-준동형이므로, 환의 유한 합의 (7)과 (6)의 (iv)에 의해 $c_w(\tau) = \sum_{i=1}^{k} [w(i - 1), w(i)](\tau) = 0$이다.

**(3)의 한 방향.** $u$와 $v$가 $G_K$에서 이어져 있으면, 정의에 의해 $v$에서 $u$로 가는 걸음 $w$가 있고, (1)의 (ii)에 의해 $e_{\{u\}} - e_{\{v\}} = \partial_1(c_w) \in B$이다. 곧 $e_{\{u\}}$와 $e_{\{v\}}$는 호몰로그하다.

**(4)의 증명.** (i) [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $K^{(0)}$의 원소는 정확히 하나의 $v \in V(K)$에 대한 $\{v\}$이다. 그러므로 $\{v\}$에서의 값이 $e_{[v]} \in R^{\mathcal{C}}$인 함수 $y : K^{(0)} \to R^{\mathcal{C}}$가 있고, 사슬군의 (4)에 의해 모든 $v$에서 $\Phi(e_{\{v\}}) = e_{[v]}$인 $R$-준동형 $\Phi$가 정확히 하나 있으며 $\Phi(c) = \sum_{\sigma \in K^{(0)}} c(\sigma)\,y(\sigma)$이다. $C \in \mathcal{C}$에서의 값은 유한집합 위의 자유 가군의 (2)에 의해 $\Phi(c)(C) = \sum_{\sigma \in K^{(0)}} c(\sigma)\,y(\sigma)(C)$이다. $\sigma = \{v\}$이면 $\mathcal{C}$가 분할이고 $v \in [v]$이므로 $[v] = C$인 것은 정확히 $v \in C$일 때이고, 따라서 $y(\sigma)(C)$는 $v \in C$이면 $1$, 아니면 $0$이다. $E = \{\{v\} : v \in C\}$로 두면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)에 의해 이 합은 $\sum_{\sigma \in E} c(\sigma)$이고, $v$를 $\{v\}$로 보내는 전단사 $C \to E$와 그 항목의 (3)에 의해 $\sum_{v \in C} c(\{v\})$이다.

$\tau = \{a, b\} \in K^{(1)}$, $a < b$이면 경계 사상의 (2)의 (i)에 의해 $\partial_1(e_\tau) = e_{\{b\}} - e_{\{a\}}$이다. $a$와 $b$는 $G_K$에서 인접하므로 이어져 있고, 성분의 (2)에 의해 $[a] = [b]$이다. 따라서 $\Phi(\partial_1(e_\tau)) = e_{[b]} - e_{[a]} = 0$이다. 두 $R$-준동형 $\Phi \circ \partial_1$과 영 준동형 $C_1(K; R) \to R^{\mathcal{C}}$가 모든 $e_\tau$에서 같으므로 사슬군의 (4)에 의해 같고, $B = \operatorname{Ran} \partial_1 \subseteq \operatorname{Ker} \Phi$이다.

[[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)의 (i)에 의해 모든 $c$에서 $\psi(c + B) = \Phi(c)$인 함수 $\psi : H_0(K; R) \to R^{\mathcal{C}}$가 정확히 하나 있고, $\psi$는 $R$-준동형이며 $\psi \circ \pi_B = \Phi$이다. 이것이 (ii)의 함수이다.

$\xi$가 (iii)의 함수라 하자. 유한집합 위의 자유 가군의 (5)에 의해 모든 $C$에서 $\Psi(e_C) = e_{\{\xi(C)\}} + B$인 $R$-준동형 $\Psi : R^{\mathcal{C}} \to H_0(K; R)$가 있다. $\xi(C) \in C$이므로 $[\xi(C)] = C$이고, $\psi(\Psi(e_C)) = \Phi(e_{\{\xi(C)\}}) = e_C$이다. 두 $R$-준동형 $\psi \circ \Psi$와 항등함수가 모든 $e_C$에서 같으므로 유한집합 위의 자유 가군의 (5)에 의해 $\psi \circ \Psi$는 항등함수이다. 또 $v \in V(K)$이면 $\xi([v]) \in [v]$이므로 $\xi([v])$와 $v$는 이어져 있고, 위의 (3)의 한 방향과 단체 호몰로지의 (2)에 의해
$$
\begin{aligned}
\Psi(\psi(\pi_B(e_{\{v\}}))) &= \Psi(e_{[v]}) \\
&= e_{\{\xi([v])\}} + B \\
&= e_{\{v\}} + B
\end{aligned}
$$
이다. 두 $R$-준동형 $\Psi \circ \psi \circ \pi_B$와 $\pi_B$가 모든 $e_{\{v\}}$에서 같으므로 사슬군의 (4)에 의해 같다. 단체 호몰로지의 (1)에 의해 $\pi_B$는 전사이므로 $\Psi \circ \psi$는 항등함수이다. 따라서 $\psi$는 전단사인 $R$-준동형, 곧 동형사상이고 그 역사상은 $\Psi$이다. 이것으로 (ii)와 (iii)의 첫 문장이 증명되었다.

$\Phi = \psi \circ \pi_B$는 전사의 합성이므로 전사이다. $\psi$가 단사이므로 제1 동형 정리의 (1)의 (iii)에 의해 $\operatorname{Ker} \Phi = B$이다. 이것으로 (i)이 끝난다.

(iii)의 나머지. 유한집합 위의 자유 가군의 (4)에 의해 $e_{h(1)}, \dots, e_{h(n)}$은 $R^{\mathcal{C}}$의 기저이다. $\Psi$는 이 열을 $e_{\{\xi(h(1))\}} + B, \dots, e_{\{\xi(h(n))\}} + B$로 보내는 $R$-준동형이고 동형사상이므로, [[free-module|자유 가군과 기저의 보편 성질]]의 (2)에 의해 이 열은 $H_0(K; R)$의 기저이다. 자유 가군의 (1)에 의해 $H_0(K; R)$는 자유 가군이고 $R^n \cong H_0(K; R)$이다. 끝으로 $C \in \mathcal{C}$는 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값 $\min C \in C$를 갖고, $C$에서의 값이 $\min C$인 함수 $\mathcal{C} \to V(K)$가 있다([[recursion-theorem|재귀 정리]]의 (1)).

**(2)의 증명.** (4)의 (i)에 의해 $c \in B$인 것은 정확히 $\Phi(c) = 0$일 때이고, 유한집합 위의 자유 가군의 (1)에 의해 이것은 모든 $C \in \mathcal{C}$에서 $\Phi(c)(C) = \sum_{v \in C} c(\{v\}) = 0$일 때이다.

**(3)의 나머지 방향.** $e_{\{u\}} - e_{\{v\}} \in B$이면 (4)의 (i)에 의해 $0 = \Phi(e_{\{u\}} - e_{\{v\}}) = e_{[u]} - e_{[v]}$이다. 유한집합 위의 자유 가군의 (3)에 의해 $[u] \ne [v]$이면 $e_{[u]} \ne e_{[v]}$이므로 $[u] = [v]$이고, 성분의 (2)에 의해 $u$와 $v$는 이어져 있다.

**(5)의 증명.** $K$가 연결된 복합체이면 단체 복합체의 그래프와 연결의 (4)의 (i)에 의해 $\mathcal{C} = \{V(K)\}$이다. $v \in V(K)$라 하자. $r$을 $r e_{\{v\}}$로 보내는 함수 $R \to C_0(K; R)$와 $\pi_B$는 $R$-준동형이므로 그 합성 $\varphi(r) = r e_{\{v\}} + B$는 $R$-준동형이다. 아래에서 $C_0(K; R)$의 원소 $a$에 대하여 $s(a) = \sum_{x \in V(K)} a(\{x\})$로 쓴다. 아벨군 값의 유한집합 위의 합의 (4)의 (i)에 의해 $s(a - a') = s(a) - s(a')$이고, 그 항목의 (4)의 (iv)에 의해 $s(r e_{\{v\}}) = r$이다($x \ne v$이면 $(r e_{\{v\}})(\{x\}) = 0$). $\varphi(r) = B$이면 $r e_{\{v\}} \in B$이고 (2)를 유일한 성분 $C = V(K)$에 쓰면 $r = s(r e_{\{v\}}) = 0$이므로 $\varphi$는 단사이다. $c \in C_0(K; R)$이고 $t = s(c)$이면 $s(c - t e_{\{v\}}) = t - t = 0$이므로 (2)에 의해 $c - t e_{\{v\}} \in B$이고, 단체 호몰로지의 (2)에 의해 $c + B = \varphi(t)$이다. 단체 호몰로지의 (5)에 의해 $H_0(K; R)$의 모든 원소는 이런 $c + B$이므로 $\varphi$는 전사이고, 따라서 동형사상이다. $K \ne \emptyset$이고 연결된 복합체가 아니면 단체 복합체의 그래프와 연결의 (4)의 (i)에 의해 $|\mathcal{C}| \ne 1$이고, 성분의 (2)에 의해 $|\mathcal{C}| \ge 1$이므로 $|\mathcal{C}| \ge 2$이다.

**(6)의 증명.** $K = \emptyset$이면 $K^{(0)} = \emptyset$이므로 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $H_0(K; R)$는 영가군이다.

**(7)의 증명.** $K \ne \emptyset$이면 (4)의 (iii)에 의해 $H_0(K; R)$는 길이 $|\mathcal{C}|$인 기저를 갖는 자유 가군이고, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 자유 계수는 $|\mathcal{C}|$이다. $K = \emptyset$이면 (6)과 그 항목의 (4)의 (i)에 의해 자유 계수는 $0$이다. $K$가 연결된 복합체이면 $|\mathcal{C}| = 1$이다. 거꾸로 자유 계수가 $1$이면 $K \ne \emptyset$이고 $|\mathcal{C}| = 1$이므로 단체 복합체의 그래프와 연결의 (4)의 (i)에 의해 $K$는 연결된 복합체이다. $\mathbb{Z}$는 정역이다.

**(8)의 증명.** $V = \emptyset$이 아니므로([[graph|그래프]]의 정의) [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (i)에 의해 $K(G) \ne \emptyset$이고, 단체 복합체의 그래프와 연결의 (1)에 의해 $G_{K(G)} = G$이다. 나머지는 (4)의 (ii)이다.
:::

## 예시와 반례

:::example[변 하나와 떨어진 점]
$K = \{\{0\}, \{1\}, \{2\}, \{0, 1\}\}$이라 합시다. $G_K$의 변은 $\{0, 1\}$ 하나뿐이므로 $\mathcal{C} = \{\{0, 1\}, \{2\}\}$이고, (4)에 의해 $H_0(K; R) \cong R^2$이며 $e_{\{0\}} + B_0(K; R)$, $e_{\{2\}} + B_0(K; R)$가 기저입니다($\xi(C) = \min C$).

$0$-사슬 $c = 5e_{\{0\}} - 5e_{\{1\}}$은 성분 $\{0, 1\}$에서 계수의 합이 $5 - 5 = 0$이고 성분 $\{2\}$에서 $0$이므로 (2)에 의해 $0$-경계입니다. 실제로 $\partial_1(e_{\{0,1\}}) = e_{\{1\}} - e_{\{0\}}$이므로 $c = \partial_1(-5e_{\{0,1\}})$입니다. 반면 $e_{\{0\}} - e_{\{2\}}$는 성분 $\{0, 1\}$에서 계수의 합이 $1$이므로 $0$-경계가 아니고, (3)대로 $0$과 $2$는 이어져 있지 않습니다.
:::

:::example[네 꼭짓점을 도는 걸음의 사슬]
정사각형의 둘레 $P = K(C_\square)$([[simplicial-complex-examples|단체 복합체의 예]]의 (5))에서 $0, 1, 2, 3$을 차례로 지나는 길이 $3$인 걸음 $w$를 봅시다. 그 사슬은
$$
\begin{aligned}
c_w &= [0, 1] + [1, 2] + [2, 3] \\
&= e_{\{0,1\}} + e_{\{1,2\}} + e_{\{2,3\}}
\end{aligned}
$$
이고, 경계는 $(e_{\{1\}} - e_{\{0\}}) + (e_{\{2\}} - e_{\{1\}}) + (e_{\{3\}} - e_{\{2\}}) = e_{\{3\}} - e_{\{0\}}$입니다. 이 걸음은 변 $\{0, 3\}$을 지나지 않으므로 $c_w(\{0, 3\}) = 0$입니다((1)의 (iii)).
:::

:::counterexample[성분이 둘인 복합체에서 꼭짓점 하나의 류]
첫째 예의 $K$에서 $R = \mathbb{Z}$이면 $H_0(K) \cong \mathbb{Z}^2$이고, $e_{\{0\}}$의 류 하나의 정수배로는 $e_{\{2\}}$의 류를 얻을 수 없습니다. $m e_{\{0\}} - e_{\{2\}}$의 성분 $\{2\}$에서의 계수의 합이 $-1$이어서 (2)에 의해 어떤 정수 $m$에서도 $0$-경계가 아니기 때문입니다. 한 꼭짓점의 류가 $H_0$을 생성하는 것은 성분이 하나일 때뿐이고, 성분이 여럿이면 성분마다 꼭짓점이 하나씩 필요합니다.
:::

## 확인 질문

:::check[꼭짓점이 $\{0\}$, $\{1\}$, $\{2\}$뿐이고 변이 없는 복합체의 $H_0(K; R)$는 무엇과 동형인가?]
$R^3$입니다. 변이 없으므로 $G_K$의 연결 성분은 $\{0\}$, $\{1\}$, $\{2\}$ 셋이고([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)), (4)에 의해 $H_0(K; R) \cong R^3$입니다.
:::

:::check[빈 복합체의 $H_0(K; R)$는 무엇이고, $R = \mathbb{Z}$이면 그 자유 계수는 얼마인가?]
영가군이고 자유 계수는 $0$입니다((6), (7)). 빈 복합체에는 그래프도 연결 성분도 두지 않지만, 자유 계수 $0$은 "성분이 $0$개"라는 셈과 맞습니다.
:::
