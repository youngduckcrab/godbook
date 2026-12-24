---
title: 대칭 무게가 정하는 두 사상
title_en: Two Operators Defined by a Symmetric Weight
aliases: [대칭 무게, 인접 사상, 라플라스 사상, 그래프의 라플라스 사상, 지시함수로 읽는 이차형식, symmetric weight, adjacency operator, Laplacian operator]
kind: definition
field: combinatorics
msc: ["05C50", "15A63"]
level: undergrad
summary: 유한집합의 두 자리마다 실수를 대칭으로 준 대칭 무게를 정의하고, 무게로 이웃의 값을 더하는 사상과 이웃과의 차를 더하는 사상을 정한다. 두 사상이 자기수반이라는 것과 그 이차식, 그래프와 회로망의 경우, 부분집합으로 줄이기, 점의 이름 바꾸기, 무게에 대한 선형성을 증명한다.
requires: [set-operations, set, function, function-composition, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, sum-over-a-finite-set, finite-sum-of-vectors, vector-space, basis, dimension, basis-over-a-field, dimension-over-a-field, function-space-on-a-finite-set, subspace, linear-map, kernel-and-range, isomorphism-and-bases, linear-maps-form-a-vector-space, matrix, matrix-vector-product, trace, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, standard-inner-product, orthonormal-list, orthonormal-basis, self-adjoint-map, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, laplacian-matrix-of-a-graph, weighted-network, harmonic-function-on-a-network, greens-identity-on-a-network]
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 Adjacency and laplacian eigenvalues, 식 (3)과 (4), pp.46–47; Theorem 8.1 과 그 증명, p.48"
    checked: original
    note: "출처는 그래프마다 꼭짓점으로 번호를 매긴 인접행렬 A 와 라플라스 행렬 L 을 두고, 꼭짓점 집합 위의 복소수값 함수 전체에 켤레를 쓴 내적을 주어 두 행렬을 사상으로도 본다. 사상의 식은 이 항목의 (4)의 (i)에서 이웃의 합으로 쓴 두 식과 같고, 식 (3)과 (4)가 이 항목의 (3)의 그래프의 경우이다. L 의 상수함수에서의 값이 0 이라는 것은 Theorem 8.1 의 증명의 첫 줄이다. 이 항목은 스칼라를 실수로만 두고, 그래프의 0 과 1 대신 두 자리마다 아무 실수를 대칭으로 준 무게에서 시작한다. 출처는 1절에서 이 글의 그래프가 연결이고 꼭짓점이 3개 이상이라고 정해 두지만 이 항목은 그런 가정을 두지 않는다. 출처의 첨자 u ∼ v 인 합은 순서쌍마다 더하는 합이고 {u, v} ∈ E 인 합은 변마다 더하는 합이다."
  - ref: mathlib4-spectral-graphs
    loc: "adjMatrix_mulVec_apply, AdjMatrix.lean:351; lapMatrix_mulVec_apply', LapMatrix.lean:123; lapMatrix_mulVec_one_eq_zero, LapMatrix.lean:128; dotProduct_mulVec_adjMatrix, AdjMatrix.lean:416; Iso.reindex_adjMatrix, AdjMatrix.lean:289; lapMatrix_toLinearMap₂', LapMatrix.lean:174; posSemidef_lapMatrix, LapMatrix.lean:189; lapMatrix_toLinearMap₂'_apply'_eq_zero_iff_forall_adj, LapMatrix.lean:196"
    checked: original
    note: "차례로 이 항목의 (4)의 (i)의 두 식, (2)의 (i)의 둘째 등식의 그래프의 경우, (3)의 (i)의 그래프의 경우, (6)의 그래프의 경우, (3)의 (ii)의 그래프의 경우, 그 값이 0 이상이라는 것, 그 값이 0 인 함수의 판정에 해당하는 형식 증명이다. 그래프마다 행렬로 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $V$가 유한집합일 때 $\mathbb{R}^V$와 그 연산, 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 체를 $\mathbb{R}$로 둔 것이다. 내적은 [[inner-product-space|내적과 내적공간]], 노름은 [[norm-in-inner-product-space|내적공간의 노름]], 자기수반은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 대각합 $\operatorname{tr}$은 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 것이고, $i$는 [[inverse-function|항등함수]]이다.

**대칭 무게.** $V$가 공집합이 아닌 유한집합이라 하자. 함수 $a : V \times V \to \mathbb{R}$가 모든 $x, y \in V$에서 $a(x, y) = a(y, x)$이면 $a$를 $V$ 위의 **대칭 무게**(symmetric weight)라 한다. 값은 음수여도 되고, $a(x, x)$가 $0$이 아니어도 된다. $x \in V$와 $S, T \subseteq V$에 대하여
$$
\begin{aligned}
a_x &= \sum_{y \in V} a(x, y), \\
a(S, T) &= \sum_{x \in S} \sum_{y \in T} a(x, y)
\end{aligned}
$$
로 쓴다.

**지시함수.** $S \subseteq V$에 대하여 $S$ 위에서 값이 $1$이고 $V - S$ 위에서 값이 $0$인 함수를 $e_S \in \mathbb{R}^V$로 쓴다. $e_{\{x\}} = e_x$이고, $e_V$는 모든 값이 $1$인 함수, $e_\emptyset$은 영벡터이다. 아래첨자가 $V$의 원소인지 부분집합인지는 늘 밝히고 쓴다.

**두 사상.** $a$가 $V$ 위의 대칭 무게일 때 함수 $\mathrm{M}_a, \mathrm{L}_a : \mathbb{R}^V \to \mathbb{R}^V$를, 모든 $f \in \mathbb{R}^V$와 $x \in V$에서
$$
\begin{aligned}
\mathrm{M}_a f(x) &= \sum_{y \in V} a(x, y) f(y), \\
\mathrm{L}_a f(x) &= \sum_{y \in V} a(x, y) \bigl(f(x) - f(y)\bigr)
\end{aligned}
$$
로 정한다. $\mathrm{M}_a$를 $a$의 **인접 사상**(adjacency operator), $\mathrm{L}_a$를 $a$의 **라플라스 사상**(Laplacian operator)이라 한다.

다음이 성립한다. 아래에서 $V$는 공집합이 아닌 유한집합, $a$는 $V$ 위의 대칭 무게이고 $f, g \in \mathbb{R}^V$이다.

1. (내적) $\langle f, g \rangle = \sum_{x \in V} f(x) g(x)$는 $\mathbb{R}^V$ 위의 내적이다. $\mathbb{R}^V$를 내적공간으로 볼 때는 언제나 이 내적을 쓴다.
   - (i) $\langle f, e_x \rangle = f(x)$이고 $\langle f, e_V \rangle = \sum_{x \in V} f(x)$이다. $S, T \subseteq V$이면 $\langle e_S, e_T \rangle = |S \cap T|$이고, 특히 $\lVert e_S \rVert^2 = |S|$이다.
   - (ii) $n = |V|$이고 $h : \{1, \dots, n\} \to V$가 전단사이면 $e_{h(1)}, \dots, e_{h(n)}$은 $\mathbb{R}^V$의 정규직교 기저이다. 특히 $\dim \mathbb{R}^V = |V|$이다.
   - (iii) $V = \{1, \dots, n\}$이면 이 내적공간은 [[standard-inner-product|표준내적]]을 준 $\mathbb{R}^n$이다.
2. (자기수반) $\mathrm{M}_a$와 $\mathrm{L}_a$는 자기수반인 선형사상이고, 모든 $x, y \in V$에서
   $$
   \begin{aligned}
   (\mathrm{M}_a e_y)(x) &= a(x, y), \\
   \mathrm{L}_a f(x) &= a_x f(x) - \mathrm{M}_a f(x)
   \end{aligned}
   $$
   이다.
   - (i) $\mathrm{M}_a e_V(x) = a_x$이고 $\mathrm{L}_a e_V = 0$이다.
   - (ii) $d$가 실수이고 모든 $x \in V$에서 $a_x = d$이면 $\mathrm{M}_a e_V = d\, e_V$이고 $\mathrm{L}_a = d\, i - \mathrm{M}_a$이다.
   - (iii) $\mathrm{L}_a$는 $a(x, x)$의 값들에 따라 달라지지 않는다. 곧 $b$도 $V$ 위의 대칭 무게이고 $x \ne y$인 모든 $x, y \in V$에서 $a(x, y) = b(x, y)$이면 $\mathrm{L}_a = \mathrm{L}_b$이다.
3. (이차식)
   - (i) $\langle \mathrm{M}_a f, g \rangle = \sum_{x \in V} \sum_{y \in V} a(x, y) f(x) g(y)$이다. $S, T \subseteq V$이면 $\langle \mathrm{M}_a e_S, e_T \rangle = a(S, T)$이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &\langle \mathrm{L}_a f, f \rangle \\
     &= \frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y) \\
     &\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
     \end{aligned}
     $$
     $S \subseteq V$이면 $\langle \mathrm{L}_a e_S, e_S \rangle = a(S, V - S)$이다.
   - (iii) 모든 $x, y \in V$에서 $a(x, y) \ge 0$이면 $\langle \mathrm{L}_a f, f \rangle \ge 0$이다. 이때 $\langle \mathrm{L}_a f, f \rangle = 0$인 것은 정확히 $a(x, y) > 0$인 모든 $x, y$에서 $f(x) = f(y)$일 때이다.
4. (그래프와 회로망) 그래프와 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다.
   - (i) $G = (V, E)$가 그래프라 하자. $\{x, y\} \in E$이면 $a^G(x, y) = 1$, 아니면 $a^G(x, y) = 0$으로 정하면 $a^G$는 $V$ 위의 대칭 무게이고, 모든 $x$에서 $a^G(x, x) = 0$, $a^G_x = \deg_G(x)$이며
     $$
     \begin{aligned}
     &\mathrm{M}_{a^G} f(x) = \sum_{y \in \Gamma_G(x)} f(y), \\
     &\mathrm{L}_{a^G} f(x) \\
     &= \sum_{y \in \Gamma_G(x)} \bigl(f(x) - f(y)\bigr)
     \end{aligned}
     $$
     이다. 또 $\langle \mathrm{L}_{a^G} f, f \rangle = \sum_{\{x, y\} \in E} \bigl(f(x) - f(y)\bigr)^2$이다. 오른쪽은 변 $\{x, y\}$에서의 값이 $(f(x) - f(y))^2$인 함수 $E \to \mathbb{R}$의 합이다.
   - (ii) $V = \{1, \dots, n\}$이고 $A$가 $(x, y)$ 성분이 $a(x, y)$인 $n \times n$ [[matrix|행렬]]이면 $\mathrm{M}_a$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 사상 $T_A$이다. $G$가 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프이고 $L_G$가 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]이면 $\mathrm{L}_{a^G} = T_{L_G}$이다.
   - (iii) $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$에서 $c$는 $V$ 위의 대칭 무게이고, $c_x$는 두 항목에서 같은 수이며, $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 $\mathrm{L}_c$와 같다. 모든 꼭짓점의 차수가 $1$ 이상인 그래프 $G$에서 회로망과 전도도의 (5)의 $c^G$는 $a^G$와 같다.
5. (부분집합으로 줄이기) $S$가 $V$의 공집합이 아닌 부분집합이라 하자. $a|_{S \times S}$는 $S$ 위의 대칭 무게이다. $g \in \mathbb{R}^S$에 대하여 $S$ 위에서 $g$와 같고 $V - S$ 위에서 $0$인 함수를 $\hat{g} \in \mathbb{R}^V$로 쓰고, $V - S$ 위에서 $0$인 $f \in \mathbb{R}^V$ 전체의 집합을 $\mathbb{R}^V_S$로 쓴다.
   - (i) $\mathbb{R}^V_S$는 $\mathbb{R}^V$의 부분공간이고 차원이 $|S|$이다. $g$를 $\hat{g}$로 보내는 함수 $\mathbb{R}^S \to \mathbb{R}^V_S$는 전단사인 선형사상이고, $g, k \in \mathbb{R}^S$이면 $\langle \hat{g}, \hat{k} \rangle = \langle g, k \rangle$이다.
   - (ii) $b = a|_{S \times S}$라 하면, $g, k \in \mathbb{R}^S$와 $x \in S$에서 $\mathrm{M}_b g(x) = \mathrm{M}_a \hat{g}(x)$이고 $\langle \mathrm{M}_b g, k \rangle = \langle \mathrm{M}_a \hat{g}, \hat{k} \rangle$이다.
   - (iii) $G = (V, E)$가 그래프이면 $a^G|_{S \times S} = a^{G[S]}$이다. $G[S]$는 [[subgraph|부분그래프]]의 유도 부분그래프이다.
6. (점의 이름 바꾸기) $\varphi : V \to V'$이 전단사라 하자. $a'(\varphi(x), \varphi(y)) = a(x, y)$로 정하면 $a'$은 $V'$ 위의 대칭 무게이다. $R f' = f' \circ \varphi$인 함수 $R : \mathbb{R}^{V'} \to \mathbb{R}^V$는 전단사인 선형사상이고 내적을 보존하며, $R \circ \mathrm{M}_{a'} = \mathrm{M}_a \circ R$이고 $R \circ \mathrm{L}_{a'} = \mathrm{L}_a \circ R$이다. $\varphi$가 그래프 $G$에서 그래프 $G'$으로의 [[graph-isomorphism|동형사상]]이고 $a = a^G$이면 $a' = a^{G'}$이다.
7. (무게에 대한 선형성) $b$도 $V$ 위의 대칭 무게이고 $s$, $t$가 실수이면 $sa + tb$는 $V$ 위의 대칭 무게이고
   $$
   \begin{aligned}
   \mathrm{M}_{sa + tb} &= s\, \mathrm{M}_a + t\, \mathrm{M}_b, \\
   \mathrm{L}_{sa + tb} &= s\, \mathrm{L}_a + t\, \mathrm{L}_b
   \end{aligned}
   $$
   이다. 또 $\operatorname{tr} \mathrm{M}_a = \sum_{x \in V} a(x, x)$이고 $\operatorname{tr} \mathrm{L}_a = \sum_{x \in V} \bigl(a_x - a(x, x)\bigr)$이다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on uniqueness of the number of elements, and the sum over a finite set $\sum_{x \in A}$ is as in the entry on sums over a finite set. For a finite set $V$, the space $\mathbb{R}^V$ with its operations and the functions $e_x$ of one point are those of the entry on function spaces on a finite set, with field $\mathbb{R}$. Inner products, norms, self-adjoint maps, orthonormal bases and the trace $\operatorname{tr}$ are as in the entries on those notions, and $i$ is the identity map.

**Symmetric weights.** Let $V$ be a nonempty finite set. A function $a : V \times V \to \mathbb{R}$ with $a(x, y) = a(y, x)$ for all $x, y \in V$ is called a **symmetric weight** on $V$. Its values may be negative, and $a(x, x)$ need not be $0$. For $x \in V$ and $S, T \subseteq V$ we write
$$
\begin{aligned}
a_x &= \sum_{y \in V} a(x, y), \\
a(S, T) &= \sum_{x \in S} \sum_{y \in T} a(x, y).
\end{aligned}
$$

**Indicator functions.** For $S \subseteq V$ we write $e_S \in \mathbb{R}^V$ for the function with value $1$ on $S$ and value $0$ on $V - S$. We have $e_{\{x\}} = e_x$; the function $e_V$ is constant with value $1$, and $e_\emptyset$ is the zero vector. We always say whether the subscript is an element or a subset of $V$.

**The two operators.** For a symmetric weight $a$ on $V$ we define functions $\mathrm{M}_a, \mathrm{L}_a : \mathbb{R}^V \to \mathbb{R}^V$ by
$$
\begin{aligned}
\mathrm{M}_a f(x) &= \sum_{y \in V} a(x, y) f(y), \\
\mathrm{L}_a f(x) &= \sum_{y \in V} a(x, y) \bigl(f(x) - f(y)\bigr)
\end{aligned}
$$
for all $f \in \mathbb{R}^V$ and $x \in V$. We call $\mathrm{M}_a$ the **adjacency operator** and $\mathrm{L}_a$ the **Laplacian operator** of $a$.

The following hold. Below, $V$ is a nonempty finite set, $a$ is a symmetric weight on $V$, and $f, g \in \mathbb{R}^V$.

1. (Inner product) $\langle f, g \rangle = \sum_{x \in V} f(x) g(x)$ is an inner product on $\mathbb{R}^V$. Whenever $\mathbb{R}^V$ is regarded as an inner product space, this inner product is used.
   - (i) $\langle f, e_x \rangle = f(x)$ and $\langle f, e_V \rangle = \sum_{x \in V} f(x)$. If $S, T \subseteq V$, then $\langle e_S, e_T \rangle = |S \cap T|$; in particular $\lVert e_S \rVert^2 = |S|$.
   - (ii) If $n = |V|$ and $h : \{1, \dots, n\} \to V$ is a bijection, then $e_{h(1)}, \dots, e_{h(n)}$ is an orthonormal basis of $\mathbb{R}^V$. In particular $\dim \mathbb{R}^V = |V|$.
   - (iii) If $V = \{1, \dots, n\}$, this inner product space is $\mathbb{R}^n$ with the standard inner product.
2. (Self-adjointness) $\mathrm{M}_a$ and $\mathrm{L}_a$ are self-adjoint linear maps, and for all $x, y \in V$
   $$
   \begin{aligned}
   (\mathrm{M}_a e_y)(x) &= a(x, y), \\
   \mathrm{L}_a f(x) &= a_x f(x) - \mathrm{M}_a f(x).
   \end{aligned}
   $$
   - (i) $\mathrm{M}_a e_V(x) = a_x$ and $\mathrm{L}_a e_V = 0$.
   - (ii) If $d$ is a real number and $a_x = d$ for all $x \in V$, then $\mathrm{M}_a e_V = d\, e_V$ and $\mathrm{L}_a = d\, i - \mathrm{M}_a$.
   - (iii) $\mathrm{L}_a$ does not depend on the values $a(x, x)$: if $b$ is also a symmetric weight on $V$ and $a(x, y) = b(x, y)$ for all $x, y \in V$ with $x \ne y$, then $\mathrm{L}_a = \mathrm{L}_b$.
3. (Quadratic expressions)
   - (i) $\langle \mathrm{M}_a f, g \rangle = \sum_{x \in V} \sum_{y \in V} a(x, y) f(x) g(y)$. If $S, T \subseteq V$, then $\langle \mathrm{M}_a e_S, e_T \rangle = a(S, T)$.
   - (ii) We have
     $$
     \begin{aligned}
     &\langle \mathrm{L}_a f, f \rangle \\
     &= \frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y) \\
     &\qquad \cdot \bigl(f(x) - f(y)\bigr)^2 .
     \end{aligned}
     $$
     If $S \subseteq V$, then $\langle \mathrm{L}_a e_S, e_S \rangle = a(S, V - S)$.
   - (iii) If $a(x, y) \ge 0$ for all $x, y \in V$, then $\langle \mathrm{L}_a f, f \rangle \ge 0$. In that case $\langle \mathrm{L}_a f, f \rangle = 0$ exactly when $f(x) = f(y)$ for all $x, y$ with $a(x, y) > 0$.
4. (Graphs and networks) Graphs and $\Gamma_G(x)$ are as in the entry on graphs, and degrees are as in the entry on degree and the handshake lemma.
   - (i) Let $G = (V, E)$ be a graph. Put $a^G(x, y) = 1$ if $\{x, y\} \in E$ and $a^G(x, y) = 0$ otherwise. Then $a^G$ is a symmetric weight on $V$ with $a^G(x, x) = 0$ and $a^G_x = \deg_G(x)$ for all $x$, and
     $$
     \begin{aligned}
     &\mathrm{M}_{a^G} f(x) = \sum_{y \in \Gamma_G(x)} f(y), \\
     &\mathrm{L}_{a^G} f(x) \\
     &= \sum_{y \in \Gamma_G(x)} \bigl(f(x) - f(y)\bigr).
     \end{aligned}
     $$
     Moreover $\langle \mathrm{L}_{a^G} f, f \rangle = \sum_{\{x, y\} \in E} \bigl(f(x) - f(y)\bigr)^2$, where the right-hand side is the sum of the function $E \to \mathbb{R}$ with value $(f(x) - f(y))^2$ at the edge $\{x, y\}$.
   - (ii) If $V = \{1, \dots, n\}$ and $A$ is the $n \times n$ matrix with $(x, y)$ entry $a(x, y)$, then $\mathrm{M}_a$ is the map $T_A$ of the entry on the matrix-vector product. If $G$ is a graph with vertex set $\{1, \dots, n\}$ and $L_G$ is its Laplacian matrix, then $\mathrm{L}_{a^G} = T_{L_G}$.
   - (iii) For a network $(V, c)$ with $V$ finite, $c$ is a symmetric weight on $V$, the number $c_x$ is the same in both entries, and $\mathrm{L}_c$ is the same as the $\mathrm{L}_c$ of the entry on harmonic functions on a network. For a graph $G$ in which every vertex has degree at least $1$, the $c^G$ of item (5) of the entry on networks and conductances equals $a^G$.
5. (Restriction to a subset) Let $S$ be a nonempty subset of $V$. Then $a|_{S \times S}$ is a symmetric weight on $S$. For $g \in \mathbb{R}^S$ we write $\hat{g} \in \mathbb{R}^V$ for the function equal to $g$ on $S$ and to $0$ on $V - S$, and we write $\mathbb{R}^V_S$ for the set of all $f \in \mathbb{R}^V$ that are $0$ on $V - S$.
   - (i) $\mathbb{R}^V_S$ is a subspace of $\mathbb{R}^V$ of dimension $|S|$. The function $\mathbb{R}^S \to \mathbb{R}^V_S$ sending $g$ to $\hat{g}$ is a bijective linear map, and $\langle \hat{g}, \hat{k} \rangle = \langle g, k \rangle$ for $g, k \in \mathbb{R}^S$.
   - (ii) With $b = a|_{S \times S}$ we have $\mathrm{M}_b g(x) = \mathrm{M}_a \hat{g}(x)$ and $\langle \mathrm{M}_b g, k \rangle = \langle \mathrm{M}_a \hat{g}, \hat{k} \rangle$ for $g, k \in \mathbb{R}^S$ and $x \in S$.
   - (iii) If $G = (V, E)$ is a graph, then $a^G|_{S \times S} = a^{G[S]}$, where $G[S]$ is the induced subgraph of the entry on subgraphs.
6. (Renaming the points) Let $\varphi : V \to V'$ be a bijection. Putting $a'(\varphi(x), \varphi(y)) = a(x, y)$ defines a symmetric weight $a'$ on $V'$. The function $R : \mathbb{R}^{V'} \to \mathbb{R}^V$ with $R f' = f' \circ \varphi$ is a bijective linear map preserving inner products, and $R \circ \mathrm{M}_{a'} = \mathrm{M}_a \circ R$ and $R \circ \mathrm{L}_{a'} = \mathrm{L}_a \circ R$. If $\varphi$ is an isomorphism from a graph $G$ to a graph $G'$ and $a = a^G$, then $a' = a^{G'}$.
7. (Linearity in the weight) If $b$ is also a symmetric weight on $V$ and $s$, $t$ are real numbers, then $sa + tb$ is a symmetric weight on $V$ and
   $$
   \begin{aligned}
   \mathrm{M}_{sa + tb} &= s\, \mathrm{M}_a + t\, \mathrm{M}_b, \\
   \mathrm{L}_{sa + tb} &= s\, \mathrm{L}_a + t\, \mathrm{L}_b .
   \end{aligned}
   $$
   Moreover $\operatorname{tr} \mathrm{M}_a = \sum_{x \in V} a(x, x)$ and $\operatorname{tr} \mathrm{L}_a = \sum_{x \in V} \bigl(a_x - a(x, x)\bigr)$.
:::

## 직관

꼭짓점마다 수를 하나씩 적어 둔 것이 함수 $f$입니다. 그래프에서 $\mathrm{M}_{a^G}$는 각 꼭짓점의 수를 이웃들의 수의 합으로 바꿔 적는 사상이고, $\mathrm{L}_{a^G}$는 자기 수에서 이웃의 수를 뺀 차를 이웃마다 모두 더해 적는 사상입니다((4)의 (i)). 이웃과 값이 모두 같은 곳에서는 $\mathrm{L}_{a^G} f$가 $0$이고, 이웃이 있고 어느 이웃보다도 값이 큰 곳에서는 양수입니다.

두 사상이 가진 정보는 이차식으로 보면 잘 드러납니다. $\langle \mathrm{L}_{a^G} f, f \rangle$는 변마다 양 끝의 값의 차를 제곱해 더한 것입니다. 그러니 이 값이 작은 $f$는 변을 따라 천천히 변하는 함수입니다. $f$가 지시함수 $e_S$이면 양 끝의 값이 다른 변만 남으므로, 이차식은 $S$와 그 바깥을 잇는 변의 개수가 됩니다. 이렇게 "변의 개수"가 "사상의 이차식"으로 바뀌고, 이차식은 고윳값으로 어림할 수 있습니다. 이 강의의 많은 증명이 이 두 걸음입니다.

그래프 대신 대칭 무게에서 시작한 까닭은 고리나 겹친 변, 음의 부호를 붙인 인접행렬까지 한 번에 다루려는 것입니다. 자기수반이라는 데에는 $a(x, y) = a(y, x)$만 쓰이고 부호는 쓰이지 않습니다. 부호가 필요한 곳은 $\langle \mathrm{L}_a f, f \rangle \ge 0$, 곧 (3)의 (iii)입니다.

모든 $a_x$가 같은 수 $d$이면 $\mathrm{L}_a = d\, i - \mathrm{M}_a$이므로 두 사상은 같은 정보를 담습니다. $a_x$가 점마다 다르면 그런 관계가 없어서 둘을 따로 봅니다.

## 성질의 증명

:::proof
아래에서 (S1)–(S8)은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)–(8)이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (1), (8)에 의해 $\mathbb{R}^V$는 벡터공간이고, 그 연산은 [[real-function-space|실숫값 함수의 공간]]의 것이다. $\mathbb{R}$ 위의 기저와 차원이 [[basis|기저]], [[dimension|차원]]의 것과 같다는 것은 [[basis-over-a-field|체 위의 기저와 좌표]]의 (7)과 [[dimension-over-a-field|체 위의 차원]]의 (7)이다.

**(1).** 대칭은 $f(x)g(x) = g(x)f(x)$이고, 첫째 자리에 대한 선형성은 (S4)의 (i)이다. $f(x)f(x) \ge 0$이므로 (S4)의 (ii)에 의해 $\langle f, f \rangle \ge 0$이다. $\langle f, f \rangle = 0$이면 모든 $x$에서 (S5)의 (iii)에 의해 $0 \le f(x)f(x) \le \langle f, f \rangle = 0$이므로 $f(x) = 0$이다. 거꾸로 $f = 0$이면 $\langle f, f \rangle = 0$이다.

(i) $\langle f, e_T \rangle = \sum_{x \in V} f(x) e_T(x)$에서 $x \in V - T$인 항은 $0$이므로 (S5)의 (iii)에 의해 $\langle f, e_T \rangle = \sum_{x \in T} f(x)$이다. $T = \{x\}$와 $T = V$로 처음 두 식을 얻는다. $f = e_S$이면 $\sum_{x \in T} e_S(x) = \sum_{x \in S \cap T} 1 = |S \cap T|$이다((S4)의 (iv)).

(ii) (i)에 의해 $\langle e_{h(j)}, e_{h(k)} \rangle$는 $j = k$이면 $1$, $j \ne k$이면 $0$이므로 이 열은 [[orthonormal-list|정규직교 열]]이다. 유한집합 위의 함수 공간의 (4)에 의해 이 열은 $\mathbb{R}^V$의 기저이고 $\dim \mathbb{R}^V = |V|$이다.

(iii) 유한집합 위의 함수 공간의 (5), (8)에 의해 두 벡터공간이 같고, (S2)의 (ii)에 의해 $\sum_{x \in V} f(x)g(x) = f(1)g(1) + \cdots + f(n)g(n)$이다.

**(2).** $\mathrm{M}_a$와 $\mathrm{L}_a$가 선형이라는 것은 $x$마다 (S4)의 (i)을 쓰면 나온다. 또 $\mathrm{M}_a e_y(x) = \sum_{z \in V} a(x, z) e_y(z)$에서 $z \ne y$인 항은 $0$이므로 $\mathrm{M}_a e_y(x) = a(x, y)$이다. (S4)의 (i)에 의해
$$
\begin{aligned}
\mathrm{L}_a f(x) &= f(x) \sum_{y \in V} a(x, y) \\
&\quad - \sum_{y \in V} a(x, y) f(y) \\
&= a_x f(x) - \mathrm{M}_a f(x)
\end{aligned}
$$
이다. 이제
$$
\begin{aligned}
\langle \mathrm{M}_a f, g \rangle &= \sum_{x \in V} \sum_{y \in V} a(x, y) f(y) g(x) \\
&= \sum_{y \in V} \sum_{x \in V} a(y, x) f(y) g(x) \\
&= \langle f, \mathrm{M}_a g \rangle
\end{aligned}
$$
이다. 첫 등호와 마지막 등호는 (S4)의 (i)이고, 가운데는 (S7)과 $a(x, y) = a(y, x)$이다. 그러므로 [[self-adjoint-map|자기수반사상과 대칭행렬]]의 (1)에 의해 $\mathrm{M}_a$는 자기수반이다. $f$를 $x$에서의 값이 $a_x f(x)$인 함수로 보내는 사상 $D$는 선형이고 $\langle Df, g \rangle = \sum_{x \in V} a_x f(x) g(x) = \langle f, Dg \rangle$이므로 자기수반이다. $\mathrm{L}_a = D - \mathrm{M}_a$이므로 같은 항목의 (4)에 의해 $\mathrm{L}_a$도 자기수반이다.

(i) $f = e_V$이면 $\mathrm{M}_a e_V(x) = \sum_{y \in V} a(x, y) = a_x$이고, $\mathrm{L}_a e_V(x)$의 항은 모두 $a(x, y)(1 - 1) = 0$이다. (ii)는 (i)과 $\mathrm{L}_a f(x) = d f(x) - \mathrm{M}_a f(x)$이다. (iii) $\mathrm{L}_a f(x)$에서 $y = x$인 항은 $a(x, x)(f(x) - f(x)) = 0$이므로 $a(x, x)$의 값은 $\mathrm{L}_a f(x)$에 영향을 주지 않는다.

**(3).** (i) $\mathrm{M}_a$가 자기수반이므로
$$
\begin{aligned}
\langle \mathrm{M}_a f, g \rangle &= \langle f, \mathrm{M}_a g \rangle \\
&= \sum_{x \in V} f(x) \sum_{y \in V} a(x, y) g(y)
\end{aligned}
$$
이고, (S4)의 (i)로 $f(x)$를 안쪽 합에 넣으면 된다. $f = e_S$, $g = e_T$이면 $x \in S$이고 $y \in T$인 항만 남으므로 (S5)의 (iii)에 의해 $a(S, T)$이다.

(ii) $(f(x) - f(y))^2 = f(x)(f(x) - f(y)) + f(y)(f(y) - f(x))$이다. 양변에 $a(x, y)$를 곱해 모든 $x$, $y$에서 더하면, 첫째 항의 합은
$$
\begin{aligned}
&\sum_{x \in V} f(x) \sum_{y \in V} a(x, y)(f(x) - f(y)) \\
&\quad = \langle f, \mathrm{L}_a f \rangle
\end{aligned}
$$
이다. 둘째 항의 합은 (S7)로 순서를 바꾸고 $a(x, y) = a(y, x)$를 쓰면 첫째 항의 합에서 $x$와 $y$의 이름을 바꾼 것이므로 같은 수이다. 따라서 $\sum_{x \in V} \sum_{y \in V} a(x, y)(f(x) - f(y))^2 = 2 \langle \mathrm{L}_a f, f \rangle$이다.

$f = e_S$이면 (2)와 (i)에 의해
$$
\begin{aligned}
\langle \mathrm{L}_a e_S, e_S \rangle &= \sum_{x \in S} a_x - a(S, S) \\
&= a(S, V) - a(S, S) \\
&= a(S, V - S)
\end{aligned}
$$
이다. 마지막 등호는 (S5)의 (ii)이다.

(iii) $a(x, y) \ge 0$이면 (ii)의 오른쪽의 항이 모두 $0$ 이상이므로 (S4)의 (ii)에 의해 합도 $0$ 이상이다. 합이 $0$이면 (S5)의 (iii)을 바깥 합과 안쪽 합에 차례로 써서 모든 $x$, $y$에서 $a(x, y)(f(x) - f(y))^2 = 0$이고, $a(x, y) > 0$이면 $f(x) = f(y)$이다. 거꾸로 $a(x, y) > 0$인 곳에서 늘 $f(x) = f(y)$이면 모든 항이 $0$이다.

**(4).** (i) $\{x, y\} = \{y, x\}$이므로 $a^G$는 대칭이고, [[graph|그래프]]의 (2)의 (i)에 의해 $\{x, x\} \notin E$이므로 $a^G(x, x) = 0$이다. $a^G(x, y) = 1$인 것은 정확히 $y \in \Gamma_G(x)$일 때이고 다른 $y$에서는 $0$이므로, (S5)의 (iii)에 의해 두 식이 성립하고 $a^G_x = |\Gamma_G(x)|$이다. 이 수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(x)$이다. 끝으로 $P = \{(x, y) \in V \times V : \{x, y\} \in E\}$라 하면 (ii)와 (S7)에 의해
$$
2 \langle \mathrm{L}_{a^G} f, f \rangle = \sum_{(x, y) \in P} (f(x) - f(y))^2
$$
이다. $(x, y)$를 $\{x, y\}$로 보내는 함수 $P \to E$에 (S6)을 쓴다. 그래프의 (1)에 의해 변 $\{u, v\}$로 가는 순서쌍은 서로 다른 $(u, v)$와 $(v, u)$ 둘이고 두 항은 같으므로, 오른쪽은 $2 \sum_{\{x, y\} \in E} (f(x) - f(y))^2$이다.

(ii) 행렬과 벡터의 곱의 (1)에 의해 $Af$의 $x$번째 값은 $a(x, 1)f(1) + \cdots + a(x, n)f(n)$이고, (S2)의 (ii)에 의해 $\mathrm{M}_a f(x)$이다. 그래프의 라플라스 행렬의 정의에서 $(L_G)_{x,y}$는 $x = y$이면 $a^G_x$이고 $x \ne y$이면 $-a^G(x, y)$이다. 따라서 $L_G f$의 $x$번째 값은 $a^G_x f(x) - \mathrm{M}_{a^G} f(x) = \mathrm{L}_{a^G} f(x)$이다($a^G(x, x) = 0$).

(iii) $c$가 대칭이라는 것은 회로망의 조건 (ii)이다. $V$가 유한집합이므로 [[weighted-network|회로망과 전도도]]의 (1)의 (ii)를 $S = V$에 쓰면, 이웃에서만 더한 $c_x$와 $\mathrm{L}_c f(x)$는 $V$에서 더한 것과 같다. $c^G$와 $a^G$는 같은 식으로 정한 함수이다.

**(5).** $a|_{S \times S}$는 $a$의 값을 그대로 가지므로 대칭이다. (i) $\hat{g}$를 만드는 함수는 값마다 보면 선형이고, $S$로의 제한이 그 역이므로 $\mathbb{R}^S$에서 $\mathbb{R}^V_S$로의 전단사이다. $\mathbb{R}^V_S$는 $\mathbb{R}^S$에서 $\mathbb{R}^V$로의 선형사상의 [[kernel-and-range|상]]이므로 부분공간이고, 전단사인 선형사상은 기저를 기저로 보내므로([[isomorphism-and-bases|동형사상과 기저]]의 (3)) (1)의 (ii)에 의해 차원이 $|S|$이다. $V - S$의 항은 $0$이므로 $\langle \hat{g}, \hat{k} \rangle = \sum_{x \in S} g(x)k(x) = \langle g, k \rangle$이다. (ii) $x \in S$이면 $\mathrm{M}_a \hat{g}(x) = \sum_{y \in S} a(x, y) g(y) = \mathrm{M}_b g(x)$이다. 이것에 $k(x)$를 곱해 $S$에서 더하면 둘째 등식이다. (iii) $x, y \in S$이면 $\{x, y\} \subseteq S$이므로, $\{x, y\}$가 $G[S]$의 변인 것은 정확히 $\{x, y\} \in E$일 때이다.

**(6).** $a'$이 $V' \times V'$ 전체에서 하나로 정해지는 것은 $\varphi$가 전단사이기 때문이고, 대칭은 $a$의 대칭이다. $R$은 값마다 보면 선형이고 $f$를 $f \circ \varphi^{-1}$로 보내는 함수가 그 역이다. (S3)에 의해
$$
\begin{aligned}
\langle Rf', Rg' \rangle &= \sum_{x \in V} f'(\varphi(x)) g'(\varphi(x)) \\
&= \langle f', g' \rangle
\end{aligned}
$$
이고, 같은 이유로
$$
\begin{aligned}
&(\mathrm{M}_a R f')(x) \\
&= \sum_{y \in V} a'(\varphi(x), \varphi(y)) f'(\varphi(y)) \\
&= \mathrm{M}_{a'} f'(\varphi(x))
\end{aligned}
$$
이다. $f'(\varphi(y))$를 $f'(\varphi(x)) - f'(\varphi(y))$로 바꾸면 $\mathrm{L}$의 식이다. $\varphi$가 동형사상이면 $\{x, y\} \in E$인 것은 정확히 $\{\varphi(x), \varphi(y)\} \in E'$일 때이므로 $a' = a^{G'}$이다.

**(7).** $sa + tb$가 대칭이라는 것은 바로 나오고, 두 등식은 $x$마다 (S4)의 (i)이다. (1)의 (ii)의 정규직교 기저 $e_{h(1)}, \dots, e_{h(n)}$에 관한 행렬의 $k$번째 대각성분은 [[orthonormal-basis|정규직교 기저]]의 (4)에 의해 $\langle \mathrm{M}_a e_{h(k)}, e_{h(k)} \rangle = a(h(k), h(k))$이다. 이것들을 더하면 (S1)에 의해 $\operatorname{tr} \mathrm{M}_a = \sum_{x \in V} a(x, x)$이다. 같은 자리에서 $\langle \mathrm{L}_a e_x, e_x \rangle = a_x - a(x, x)$이므로 둘째 등식도 성립한다.
:::

## 예시와 반례

:::example[점 하나]
$V = \{v\}$이고 $a(v, v) = r$이면 $\mathbb{R}^V$는 $1$차원이고, $\mathrm{M}_a$는 $r$을 곱하는 사상, $\mathrm{L}_a$는 영사상입니다. $a_v = r$이므로 (2)의 $\mathrm{L}_a f(v) = a_v f(v) - \mathrm{M}_a f(v)$는 $rf(v) - rf(v) = 0$입니다. 꼭짓점이 하나인 그래프는 변이 없으므로 $r = 0$이고, 두 사상이 모두 영사상입니다.
:::

:::example[꼭짓점 셋을 한 줄로 이은 그래프]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$이고 $f = (p, q, r) \in \mathbb{R}^3$이라 합시다. 이웃의 값을 더하면 $\mathrm{M}_{a^G} f = (q,\ p + r,\ q)$이고, 이웃과의 차를 더하면
$$
\mathrm{L}_{a^G} f = (p - q,\ 2q - p - r,\ r - q)
$$
입니다. 이차식은 $\langle \mathrm{L}_{a^G} f, f \rangle = (p - q)^2 + (q - r)^2$으로 변마다 항이 하나씩 있습니다. 실제로 $p(p - q) + q(2q - p - r) + r(r - q) = p^2 - 2pq + 2q^2 - 2qr + r^2$이 그 값입니다. $S = \{1, 2\}$이면 $f = e_S = (1, 1, 0)$이고 이차식의 값은 $1$입니다. $S$와 바깥을 잇는 변이 $\{2, 3\}$ 하나이기 때문입니다.
:::

:::counterexample[음의 무게가 있을 때의 라플라스 사상의 이차식]
$V = \{1, 2\}$이고 $a(1, 2) = a(2, 1) = -1$, $a(1, 1) = a(2, 2) = 0$이라 합시다. $a$는 대칭 무게이고 $\mathrm{L}_a$는 자기수반이지만, (3)의 (ii)에 의해 $\langle \mathrm{L}_a f, f \rangle = -(f(1) - f(2))^2$이어서 $f = e_1$에서 $-1$입니다. (3)의 (iii)에는 무게가 $0$ 이상이라는 가정이 필요합니다.
:::

:::counterexample[차수가 고르지 않은 그래프에서의 상수함수]
꼭짓점 셋을 한 줄로 이은 위의 그래프에서 $\mathrm{M}_{a^G} e_V = (1, 2, 1)$입니다. 이것은 $e_V$의 실수배가 아니므로 $e_V$는 $\mathrm{M}_{a^G}$의 고유벡터가 아닙니다. (2)의 (ii)에서 모든 $a_x$가 같다는 가정이 여기서 빠졌습니다. 그래도 $\mathrm{L}_{a^G} e_V = 0$은 성립합니다.
:::

## 확인 질문

:::check[대칭 무게 $a$의 고리 $a(x, x)$를 모두 $1$만큼 늘리면 두 사상은 어떻게 달라지는가?]
늘린 무게는 $a + b$이고, $b$는 $b(x, x) = 1$이고 $x \ne y$이면 $b(x, y) = 0$인 무게입니다. $\mathrm{M}_b = i$이므로 (7)에 의해 $\mathrm{M}_{a + b} = \mathrm{M}_a + i$입니다. (2)의 (iii)에 의해 $\mathrm{L}_{a + b} = \mathrm{L}_a$로 그대로입니다. $a_x$도 $1$씩 늘어나므로, $a_x f(x) - \mathrm{M}_a f(x)$에서 두 항이 모두 $f(x)$만큼 늘어 서로 지워지는 것으로도 볼 수 있습니다.
:::

:::check[그래프 $G$에서 $\langle \mathrm{M}_{a^G} e_S, e_S \rangle$는 무엇을 세는가?]
(3)의 (i)에 의해 $a^G(S, S)$, 곧 $x, y \in S$이고 $\{x, y\} \in E$인 순서쌍 $(x, y)$의 개수입니다. $S$ 안의 변마다 순서쌍이 둘 있으므로 $S$ 안에 있는 변의 개수의 $2$배입니다. $S = V$이면 $2|E|$입니다.
:::
