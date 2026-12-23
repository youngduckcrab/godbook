---
title: 완전그래프와 여그래프의 스펙트럼
title_en: Spectra of Complete Graphs and Complements
aliases: [완전그래프의 고윳값, 완전 이분 그래프의 고윳값, 여그래프의 고윳값, 연결 성분과 고윳값, 고윳값을 늘어놓기, spectrum of the complete graph, spectrum of the complete bipartite graph, spectrum of the complement]
kind: theorem
field: combinatorics
msc: ["05C50"]
level: undergrad
summary: 고유벡터로 된 기저를 하나 찾으면 그 고윳값을 큰 것부터 늘어놓은 것이 크기순 고윳값임을 확인하고, 완전그래프와 완전 이분 그래프의 인접 사상과 라플라스 사상의 고윳값을 모두 구한다. 서로 이어지지 않은 조각으로 나뉜 그래프의 고윳값은 조각의 고윳값을 모은 것이고, 여그래프의 라플라스 고윳값은 꼭짓점의 개수에서 원래의 것을 빼서 얻는다.
requires: [set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, square-root-exists, sum-over-a-finite-set, finite-sum-of-vectors, function-space-on-a-finite-set, linear-independence, basis, dimension, independent-and-spanning-bounds, subspace, linear-map, kernel-and-range, linear-maps-form-a-vector-space, eigenvalue-and-eigenvector, inner-product-space, orthonormal-list, orthonormal-basis, self-adjoint-map, graph, degree-and-handshake-lemma, bipartite-graph, subgraph, components-of-a-graph, graph-homogeneous-set, symmetric-weight-operators, ordered-eigenvalues, spectrum-closed-walks-and-diameter]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First examples: Example 8.7, p.50; Rule 8.11, Exercise 8.12, p.51; Exercise 8.13, p.51; Example 8.15, pp.51–52; 3절 Regular graphs I 의 Example 3.8, p.15"
    checked: original
    note: "Example 8.7 이 (2)이고 Example 8.15 가 (3)의 인접 사상 쪽이다. 출처는 8.15 에서 인접행렬을 제곱해 고윳값을 읽고, 이 항목은 고유함수를 하나씩 적는다. Rule 8.11 이 (4)이다. Exercise 8.12 의 (i)은 (5)의 (ii)를 구하라는 문제이고 풀이는 적혀 있지 않다. 그 (ii)는 조각이 여럿인 완전 다분 그래프의 라플라스 스펙트럼을 묻고, 확인 질문 '꼭짓점 여섯 개를 둘씩 세 조각으로 나누고 다른 조각의 점끼리만 이은 그래프의 $\\mathrm{L}$의 고윳값은?'이 그 특수한 경우이다. 그 확인 질문의 그래프는 Example 3.8(p.15)의 정팔면체의 그래프이다. 예시 '별 그래프'의 고윳값은 Exercise 8.13 의 (iii)이 묻는 것 가운데 하나이다. 출처는 고윳값을 집합으로 적고 겹친 정도를 말로 덧붙이는데, 이 항목은 겹친 것을 되풀이한 열로 진술한다."
  - ref: haemers-hoffman-ratio-bound
    loc: "3절 History, p.2"
    checked: original
    note: "강한 정칙 그래프의 여그래프의 차수가 n − k − 1 이고 가장 작은 고윳값이 −λ_2 − 1 이라고 적는다. (5)의 (iii)에서 j = 2 인 고윳값이다."
  - ref: sason-strongly-regular-friendship
    loc: "5절, Theorem 5.2 의 (6), p.21"
    checked: original
    note: "꼭짓점이 r개인 완전그래프 m개를 나란히 놓은 그래프의 인접 고윳값이 r − 1 이 m번, −1 이 m(r − 1)번이라고 적는다. (2)와 (4)를 합친 것이다."
  - ref: mathlib4-spectral-graphs
    loc: "adjMatrix_add_compl_adjMatrix_eq_adjMatrix_completeGraph, AdjMatrix.lean:300; lapMatrix_top, LapMatrix.lean:158"
    checked: original
    note: "첫째 것은 인접행렬과 그 여행렬(여그래프의 인접행렬)의 합이 완전그래프의 인접행렬이라는 것으로, (5)의 (i)의 바탕이 되는 등식의 인접행렬 쪽이다. 둘째 것은 완전그래프의 라플라스 행렬을 n 배의 단위행렬에서 모든 성분이 1 인 행렬을 뺀 것으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 완전그래프, $K_n$, 변이 없는 그래프는 [[graph|그래프]], 완전 이분 그래프와 $K_{m,n}$은 [[bipartite-graph|이분 그래프]], 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]], 연결 성분과 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 대칭 무게 $a$와 $\mathrm{M}_a$, $\mathrm{L}_a$, $a^G$, 지시함수 $e_S$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. $i$는 항등함수이다.

**늘어놓은 열.** $n$이 자연수이고 $I$가 원소를 $n$개 갖는 집합이며 $\mu : I \to \mathbb{R}$가 함수라 하자. $T$가 차원이 $n$인 내적공간 위의 자기수반사상일 때, $T$의 크기순 고윳값이 $\mu(j)$($j \in I$)를 **늘어놓은 것**이라는 것은 정확히 모든 실수 $\nu$에서 $\lambda^\downarrow_k(T) = \nu$인 $k \in \{1, \dots, n\}$의 개수가 $\mu(j) = \nu$인 $j \in I$의 개수와 같을 때이다. 이때 $\mu(j) = \nu$인 $j$가 $r$개이면 $T$의 고윳값 $\nu$가 **$r$번 나온다**고 한다.

다음이 성립한다. (4)와 (5)에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (고유벡터를 찾아 늘어놓기) $E_0$이 내적공간이고 $n = \dim E_0 \ge 1$이며 $T : E_0 \to E_0$이 자기수반이라 하자. $I$는 원소를 $n$개 갖는 집합이고, 함수 $u : I \to E_0$과 $\mu : I \to \mathbb{R}$가 모든 $j \in I$에서 $Tu(j) = \mu(j) u(j)$를 만족하며, 어떤 전단사 $h : \{1, \dots, n\} \to I$에서 열 $u(h(1)), \dots, u(h(n))$이 일차독립이라 하자. 그러면 $T$의 크기순 고윳값은 $\mu(j)$($j \in I$)를 늘어놓은 것이다. $u(j)$들이 모두 영벡터가 아니고 서로 다른 $j$의 것끼리 직교하면 일차독립이라는 가정은 저절로 성립한다.
2. (완전그래프) $G$가 원소가 $n$개인 집합 $V$ 위의 완전그래프이면 다음과 같다.
   - (i) $\lambda^\downarrow_1(G) = n - 1$이고, $2 \le k \le n$이면 $\lambda^\downarrow_k(G) = -1$이다.
   - (ii) $\lambda^\uparrow_1(\mathrm{L}_{a^G}) = 0$이고, $2 \le k \le n$이면 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = n$이다.
3. (완전 이분 그래프) $m$, $n$이 자연수이고 $G$가 $|A| = m$, $|B| = n$인 서로소인 두 집합 $A$, $B$ 위의 완전 이분 그래프라 하자.
   - (i) $\mathrm{M}_{a^G}$의 고윳값은 $\sqrt{mn}$이 한 번, $-\sqrt{mn}$이 한 번, $0$이 $m + n - 2$번 나온다.
   - (ii) $\mathrm{L}_{a^G}$의 크기순 고윳값은 $0$과 $m + n$ 하나씩, $m - 1$개의 $n$, $n - 1$개의 $m$을 늘어놓은 것이다($m = n$이면 $n$이 모두 $2n - 2$번 나온다). $m \le n$이고 $m + n \ge 3$이면 $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = m$이다.
4. (조각으로 나누기) $a$가 공집합이 아닌 유한집합 $V$ 위의 대칭 무게이고 $J$가 유한집합이며 $p : V \to J$가 전사이고, $p(x) \ne p(y)$인 모든 $x, y \in V$에서 $a(x, y) = 0$이라 하자. $j \in J$마다 $V_j = \{x \in V : p(x) = j\}$, $a_j = a|_{V_j \times V_j}$로 둔다. 모든 실수 $\nu$에서 $\mathrm{M}_a$의 고윳값 $\nu$가 나오는 횟수는 $\mathrm{M}_{a_j}$의 고윳값 $\nu$가 나오는 횟수를 $j \in J$에 대하여 더한 것이고, $\mathrm{L}_a$와 $\mathrm{L}_{a_j}$에서도 같다. 특히 $G$의 크기순 고윳값은 연결 성분 $C \in \mathcal{C}_G$마다 $G[C]$의 고윳값을 적어 모두 모은 것을 늘어놓은 것이고, 라플라스 사상에서도 같다.
5. (여그래프) $\mathrm{L} = \mathrm{L}_{a^G}$, $\overline{\mathrm{L}} = \mathrm{L}_{a^{\overline{G}}}$라 하자.
   - (i) 모든 $f \in \mathbb{R}^V$에서 $\mathrm{L} f + \overline{\mathrm{L}} f = n f - \langle f, e_V \rangle e_V$이다.
   - (ii) $\lambda^\uparrow_1(\overline{\mathrm{L}}) = 0$이고, $2 \le k \le n$이면 $\lambda^\uparrow_k(\overline{\mathrm{L}}) = n - \lambda^\uparrow_{n + 2 - k}(\mathrm{L})$이다. 따라서 모든 $k$에서 $0 \le \lambda^\uparrow_k(\mathrm{L}) \le n$이다.
   - (iii) $d$가 $0$ 이상인 정수이고 $G$의 모든 꼭짓점의 차수가 $d$이면, $\overline{G}$의 모든 꼭짓점의 차수는 $n - 1 - d$이고, $\overline{G}$의 크기순 고윳값은 $n - 1 - d$와 $-1 - \lambda^\downarrow_j(G)$($2 \le j \le n$)를 늘어놓은 것이다.
:::

:::english
Graphs, complete graphs, $K_n$, edgeless graphs, complete bipartite graphs and $K_{m,n}$, induced subgraphs $G[S]$, connected components and $\mathcal{C}_G$, and the complement $\overline{G}$ are as in the entries on those notions. A symmetric weight $a$, the operators $\mathrm{M}_a$, $\mathrm{L}_a$, the weight $a^G$ and the indicator functions $e_S$ are those of the entry on the two operators defined by a symmetric weight; $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$ are those of the entry on ordered eigenvalues, and $\lambda^\downarrow_k(G)$ is that of the entry on closed walks, diameter, and the spectrum. The identity function is $i$.

**Listings.** Let $n$ be a natural number, let $I$ be a set with $n$ elements, and let $\mu : I \to \mathbb{R}$ be a function. If $T$ is a self-adjoint map on an inner product space of dimension $n$, we say that the ordered eigenvalues of $T$ are a **listing** of the $\mu(j)$ ($j \in I$) exactly when, for every real number $\nu$, the number of $k \in \{1, \dots, n\}$ with $\lambda^\downarrow_k(T) = \nu$ equals the number of $j \in I$ with $\mu(j) = \nu$. If there are $r$ elements $j$ with $\mu(j) = \nu$, we say that the eigenvalue $\nu$ of $T$ **occurs $r$ times**.

The following hold. In (4) and (5), $G = (V, E)$ is a graph and $n = |V|$.

1. (Finding eigenvectors and listing) Let $E_0$ be an inner product space with $n = \dim E_0 \ge 1$ and let $T : E_0 \to E_0$ be self-adjoint. Let $I$ be a set with $n$ elements, let the functions $u : I \to E_0$ and $\mu : I \to \mathbb{R}$ satisfy $Tu(j) = \mu(j) u(j)$ for every $j \in I$, and suppose that the sequence $u(h(1)), \dots, u(h(n))$ is linearly independent for some bijection $h : \{1, \dots, n\} \to I$. Then the ordered eigenvalues of $T$ are a listing of the $\mu(j)$ ($j \in I$). If no $u(j)$ is the zero vector and those for different $j$ are orthogonal, the assumption of linear independence holds automatically.
2. (Complete graphs) If $G$ is the complete graph on a set $V$ with $n$ elements, the following hold.
   - (i) $\lambda^\downarrow_1(G) = n - 1$, and $\lambda^\downarrow_k(G) = -1$ for $2 \le k \le n$.
   - (ii) $\lambda^\uparrow_1(\mathrm{L}_{a^G}) = 0$, and $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = n$ for $2 \le k \le n$.
3. (Complete bipartite graphs) Let $m$, $n$ be natural numbers and let $G$ be the complete bipartite graph on two disjoint sets $A$, $B$ with $|A| = m$, $|B| = n$.
   - (i) As eigenvalues of $\mathrm{M}_{a^G}$, $\sqrt{mn}$ occurs once, $-\sqrt{mn}$ occurs once, and $0$ occurs $m + n - 2$ times.
   - (ii) The ordered eigenvalues of $\mathrm{L}_{a^G}$ are a listing of $0$ and $m + n$ once each, $m - 1$ copies of $n$, and $n - 1$ copies of $m$ (if $m = n$, then $n$ occurs $2n - 2$ times in all). If $m \le n$ and $m + n \ge 3$, then $\lambda^\uparrow_2(\mathrm{L}_{a^G}) = m$.
4. (Splitting into pieces) Let $a$ be a symmetric weight on a nonempty finite set $V$, let $J$ be a finite set, let $p : V \to J$ be surjective, and suppose that $a(x, y) = 0$ for all $x, y \in V$ with $p(x) \ne p(y)$. For $j \in J$ put $V_j = \{x \in V : p(x) = j\}$ and $a_j = a|_{V_j \times V_j}$. For every real number $\nu$, the number of times the eigenvalue $\nu$ of $\mathrm{M}_a$ occurs is the sum over $j \in J$ of the numbers of times the eigenvalue $\nu$ of $\mathrm{M}_{a_j}$ occurs, and the same holds for $\mathrm{L}_a$ and the $\mathrm{L}_{a_j}$. In particular, the ordered eigenvalues of $G$ are a listing of all the eigenvalues of the graphs $G[C]$, written down for each connected component $C \in \mathcal{C}_G$ and put together, and the same holds for the Laplacian operator.
5. (Complements) Let $\mathrm{L} = \mathrm{L}_{a^G}$ and $\overline{\mathrm{L}} = \mathrm{L}_{a^{\overline{G}}}$.
   - (i) $\mathrm{L} f + \overline{\mathrm{L}} f = n f - \langle f, e_V \rangle e_V$ for every $f \in \mathbb{R}^V$.
   - (ii) $\lambda^\uparrow_1(\overline{\mathrm{L}}) = 0$, and $\lambda^\uparrow_k(\overline{\mathrm{L}}) = n - \lambda^\uparrow_{n + 2 - k}(\mathrm{L})$ for $2 \le k \le n$. Hence $0 \le \lambda^\uparrow_k(\mathrm{L}) \le n$ for every $k$.
   - (iii) If $d$ is a nonnegative integer and every vertex of $G$ has degree $d$, then every vertex of $\overline{G}$ has degree $n - 1 - d$, and the ordered eigenvalues of $\overline{G}$ are a listing of $n - 1 - d$ and the numbers $-1 - \lambda^\downarrow_j(G)$ ($2 \le j \le n$).
:::

## 직관

고윳값을 구할 때 특성다항식을 푸는 일은 드뭅니다. 그래프가 고르게 생겼으면 고유함수를 눈으로 찾을 수 있고, 일차독립인 것을 꼭짓점의 개수만큼 찾으면 더 찾을 것이 없습니다. (1)이 그 말입니다. 크기순으로 늘어놓는 일은 마지막에 하면 됩니다.

완전그래프에서 $x$의 이웃의 값을 더한 것은 전체의 합에서 $f(x)$를 뺀 것입니다. 그래서 합이 $0$인 함수는 모두 고윳값 $-1$에 속합니다. 완전 이분 그래프에서는 한쪽의 값이 다른 쪽의 합으로만 정해지므로, 두 쪽에서 따로 합이 $0$인 함수는 인접 사상이 $0$으로 보냅니다. 남는 것은 쪽마다 값이 일정한 함수의 $2$차원뿐이고 거기서 $\pm\sqrt{mn}$이 나옵니다.

여그래프에는 라플라스 사상이 잘 맞습니다. 서로 다른 두 점은 $G$와 $\overline{G}$ 가운데 꼭 한 곳에서 이어지므로 두 라플라스 사상의 합은 완전그래프의 것입니다. 합이 $0$인 함수 위에서 그것은 $n$배이고, 그래서 두 고윳값의 합이 $n$입니다. 인접 사상에서는 차수가 모두 같을 때만 이 이야기를 옮길 수 있습니다.

## 증명

:::idea
(1)은 고윳값 $\nu$의 고유공간이 $\mu(j) = \nu$인 $u(j)$들로 생성된다는 것이다. (2)와 (3)은 고유함수를 적어 (1)을 쓴다. (4)는 조각마다의 고유함수를 밖에서 $0$으로 넓힌다. (5)는 (i)의 등식에 $e_V$와 직교하는 고유함수를 넣는다.
:::

:::hint
(2)에서는 꼭짓점 $x_0$을 하나 정하고 $e_x - e_{x_0}$에 인접 사상을 써 보십시오.
:::

:::hint
(3)의 (i)에서 $\mathrm{M} e_A$와 $\mathrm{M} e_B$를 구한 다음, 둘의 일차결합 가운데 고유함수인 것을 찾으십시오.
:::

:::hint
(5)의 (ii)에서는 $e_V$를 떼어 낸 나머지에 크기순 고윳값의 (6)을 쓰십시오.
:::

:::proof
**(1).** $u_k = u(h(k))$, $\mu_k = \mu(h(k))$로 쓴다. $u_1, \dots, u_n$은 차원이 $n$인 공간의 일차독립인 길이 $n$인 열이므로 $E_0$의 기저이다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]). $\nu$가 실수라 하자. $x = \sum_{k=1}^{n} c_k u_k$이면 $Tx - \nu x = \sum_{k=1}^{n} c_k (\mu_k - \nu) u_k$이므로, $Tx = \nu x$인 것은 정확히 $\mu_k \ne \nu$인 모든 $k$에서 $c_k = 0$일 때이다. 곧 $\operatorname{Ker}(T - \nu i)$는 $\mu_k = \nu$인 $u_k$들이 생성하고, 이것들은 일차독립이므로 그 차원은 $\mu_k = \nu$인 $k$의 개수, 곧 $\mu(j) = \nu$인 $j \in I$의 개수이다. 크기순 고윳값의 (2)의 (i)에 의해 $\lambda^\downarrow_k(T) = \nu$인 $k$의 개수도 이 차원이다. 마지막 문장은 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (2)이다.

**(2).** $x_0 \in V$를 하나 정한다. $\Gamma_G(x) = V - \{x\}$이므로 모든 $f \in \mathbb{R}^V$에서 $\mathrm{M}_{a^G} f = \langle f, e_V \rangle e_V - f$이다. 따라서 $\mathrm{M}_{a^G} e_V = (n - 1) e_V$이고, $x \in V - \{x_0\}$이면 $\langle e_x - e_{x_0}, e_V \rangle = 0$이므로 $\mathrm{M}_{a^G}(e_x - e_{x_0}) = -(e_x - e_{x_0})$이다. 이 $n$개의 함수는 일차독립이다. $c\, e_V + \sum_{x \ne x_0} c_x (e_x - e_{x_0}) = 0$이면 모든 값의 합에서 $cn = 0$이고, $x \ne x_0$에서의 값에서 $c_x = 0$이다. (1)에 의해 고윳값은 $n - 1$이 한 번, $-1$이 $n - 1$번 나오고 $n - 1 > -1$이므로 (i)이다. 모든 차수가 $n - 1$이므로 크기순 고윳값의 (4)의 (iii)에 의해 $\lambda^\uparrow_k(\mathrm{L}_{a^G}) = (n - 1) - \lambda^\downarrow_k(G)$이고 이것이 (ii)이다.

**(3).** $\mathrm{M} = \mathrm{M}_{a^G}$, $\mathrm{L} = \mathrm{L}_{a^G}$로 쓴다. $x \in A$이면 $\Gamma_G(x) = B$이고 $x \in B$이면 $\Gamma_G(x) = A$이다. $x_0 \in A$, $y_0 \in B$를 하나씩 정하고, $x \in A - \{x_0\}$에서 $g_x = e_x - e_{x_0}$, $y \in B - \{y_0\}$에서 $k_y = e_y - e_{y_0}$이라 하자.

먼저 다음을 확인한다: $p$, $q$, $p'$, $q'$이 $pq' - qp' \ne 0$인 실수이면 $pe_A + qe_B$, $p'e_A + q'e_B$와 모든 $g_x$, $k_y$로 이루어진 $2 + (m - 1) + (n - 1) = m + n$개의 함수는 일차독립이다. 일차결합 $c(pe_A + qe_B) + c'(p'e_A + q'e_B) + \sum c_x g_x + \sum d_y k_y$가 $0$이면, $A$에서의 값의 합과 $B$에서의 값의 합에서 $m(cp + c'p') = 0$이고 $n(cq + c'q') = 0$이므로 $c = c' = 0$이다. 이제 $x \in A - \{x_0\}$과 $y \in B - \{y_0\}$에서의 값이 $c_x = 0$, $d_y = 0$을 준다.

(i) $\mathrm{M} e_A = m e_B$이고 $\mathrm{M} e_B = n e_A$이다. 따라서
$$
\begin{aligned}
&\mathrm{M}\bigl(\sqrt{n}\, e_A \pm \sqrt{m}\, e_B\bigr) \\
&= m\sqrt{n}\, e_B \pm n\sqrt{m}\, e_A \\
&= \pm\sqrt{mn}\, \bigl(\sqrt{n}\, e_A \pm \sqrt{m}\, e_B\bigr)
\end{aligned}
$$
이다(부호는 위끼리, 아래끼리). $g_x$와 $k_y$는 $A$와 $B$에서 값의 합이 각각 $0$이므로 $\mathrm{M} g_x = 0$, $\mathrm{M} k_y = 0$이다. $\sqrt{n} \cdot (-\sqrt{m}) - \sqrt{m} \cdot \sqrt{n} \ne 0$이므로 위의 확인과 (1)에서 (i)이 나온다.

(ii) $x \in A$이면 $\mathrm{L} f(x) = n f(x) - \sum_{y \in B} f(y)$이고, $x \in B$이면 $\mathrm{L} f(x) = m f(x) - \sum_{y \in A} f(y)$이다. 그러므로 $\mathrm{L} e_V = 0$이고 $\mathrm{L} g_x = n g_x$, $\mathrm{L} k_y = m k_y$이다. $w = n e_A - m e_B$이면 $A$에서 $\mathrm{L} w$의 값은 $n^2 + mn = (m + n) n$, $B$에서의 값은 $-m^2 - mn = -(m + n) m$이므로 $\mathrm{L} w = (m + n) w$이다. $e_V = e_A + e_B$이고 $1 \cdot (-m) - 1 \cdot n \ne 0$이므로 위의 확인과 (1)에서 첫 문장이 나온다. $m \le n$이고 $m + n \ge 3$이면 $n \ge 2$이므로 $m$이 한 번 이상 나온다. $0$은 한 번만 나오고 나머지는 모두 $m$ 이상이므로 $\lambda^\uparrow_2(\mathrm{L}) = m$이다.

**(4).** $j \in J$이면 $p$가 전사이므로 $V_j \ne \emptyset$이다. $n_j = |V_j|$라 하고 $\mathrm{M}_{a_j}$의 크기순 고윳값 기저 $u_{j,1}, \dots, u_{j,n_j}$를 하나씩 잡는다($J$가 유한집합이므로 하나씩 차례로 잡으면 된다). $g \in \mathbb{R}^{V_j}$를 밖에서 $0$으로 넓힌 함수를 $\hat{g} \in \mathbb{R}^V$로 쓴다. $x \in V_j$이면 대칭 무게가 정하는 두 사상의 (5)의 (ii)에 의해 $\mathrm{M}_a \hat{g}(x) = \mathrm{M}_{a_j} g(x)$이고, $x \notin V_j$이면 $a(x, y) \ne 0$인 $y$는 $V_j$에 없으므로 $\mathrm{M}_a \hat{g}(x) = 0$이다. 곧 $\mathrm{M}_a \hat{g}$은 $\mathrm{M}_{a_j} g$를 $0$으로 넓힌 것이다. 그러므로 $\hat{u}_{j,k}$는 고윳값 $\lambda^\downarrow_k(\mathrm{M}_{a_j})$에 속하는 고유벡터이다. $j$가 같으면 같은 항목의 (5)의 (i)에 의해, 다르면 $0$이 아닌 값을 갖는 자리가 겹치지 않으므로, 이 함수들은 서로 직교한다. 그 개수는 $\sum_{j \in J} n_j = |V|$이다. (1)을 쌍 $(j, k)$의 집합에 쓰면 $\mathrm{M}_a$에 대한 주장이다.

$x \in V_j$이면 $a_x = \sum_{y \in V_j} a(x, y) = (a_j)_x$이다. 따라서 $\mathrm{L}_a \hat{g}(x) = a_x \hat{g}(x) - \mathrm{M}_a \hat{g}(x)$는 $x \in V_j$에서 $\mathrm{L}_{a_j} g(x)$이고 $x \notin V_j$에서 $0$이다. 나머지는 똑같다. 마지막 문장은 $J = \mathcal{C}_G$, $p(x) = [x]_G$로 둔 것이다. 인접한 두 꼭짓점은 같은 연결 성분에 있고, $a^G|_{C \times C} = a^{G[C]}$이다(대칭 무게가 정하는 두 사상의 (5)의 (iii)).

**(5).** (i) $x, y \in V$가 서로 다르면 $a^G(x, y) + a^{\overline{G}}(x, y) = 1$이다. 그러므로
$$
\begin{aligned}
&\mathrm{L} f(x) + \overline{\mathrm{L}} f(x) \\
&= \sum_{y \in V - \{x\}} \bigl(f(x) - f(y)\bigr) \\
&= n f(x) - \langle f, e_V \rangle
\end{aligned}
$$
이다($y = x$인 항은 $0$이라 더해도 같다).

(ii) $\mathrm{L}$과 $\overline{\mathrm{L}}$은 $e_V$를 $0$으로 보내고, 무게가 $0$ 이상이므로 대칭 무게가 정하는 두 사상의 (3)의 (iii)과 크기순 고윳값의 (3)에 의해 모든 고윳값이 $0$ 이상이다. 따라서 둘의 가장 작은 고윳값은 $0$이고, $n = 1$이면 끝났다. $n \ge 2$라 하자. $u = \lVert e_V \rVert^{-1} e_V$, $U = \operatorname{span}(u)^\perp$이라 하고 $\mathrm{L}$을 $U$로 제한한 것을 $T'$이라 하자. $\lambda^\downarrow_n(\mathrm{L}) = 0$이므로 크기순 고윳값의 (6)의 (ii)를 $j = n$으로 쓰면 $1 \le k \le n - 1$에서 $\lambda^\downarrow_k(T') = \lambda^\downarrow_k(\mathrm{L})$이다. $u_1, \dots, u_{n-1}$을 $T'$의 크기순 고윳값 기저라 하자. $\langle u_k, e_V \rangle = 0$이므로 (i)에서 $\overline{\mathrm{L}} u_k = \bigl(n - \lambda^\downarrow_k(\mathrm{L})\bigr) u_k$이다. $u$와 $u_1, \dots, u_{n-1}$은 정규직교 열이므로, (1)에 의해 $\overline{\mathrm{L}}$의 크기순 고윳값은 $0$과 $n - \lambda^\downarrow_k(\mathrm{L})$($1 \le k \le n - 1$)을 늘어놓은 것이다. 모든 고윳값이 $0$ 이상이고 $n - \lambda^\downarrow_1(\mathrm{L}) \le n - \lambda^\downarrow_2(\mathrm{L}) \le \cdots$이므로, $2 \le k \le n$에서 $\lambda^\uparrow_k(\overline{\mathrm{L}}) = n - \lambda^\downarrow_{k-1}(\mathrm{L}) = n - \lambda^\uparrow_{n+2-k}(\mathrm{L})$이다. 이 값이 $0$ 이상이므로 $2 \le j \le n$에서 $\lambda^\uparrow_j(\mathrm{L}) \le n$이고, $j = 1$이면 $0 \le n$이다.

(iii) $\Gamma_{\overline{G}}(x) = (V - \{x\}) - \Gamma_G(x)$이므로 차수는 $n - 1 - d$이다. 크기순 고윳값의 (4)의 (iii)을 두 그래프에 쓰면 $\lambda^\uparrow_k(\mathrm{L}) = d - \lambda^\downarrow_k(G)$이고 $\lambda^\downarrow_k(\overline{G}) = n - 1 - d - \lambda^\uparrow_k(\overline{\mathrm{L}})$이다. (ii)를 넣으면 $\lambda^\downarrow_1(\overline{G}) = n - 1 - d$이고, $2 \le k \le n$이면 $j = n + 2 - k$로 두어
$$
\begin{aligned}
\lambda^\downarrow_k(\overline{G}) &= n - 1 - d - n + \lambda^\uparrow_j(\mathrm{L}) \\
&= -1 - \lambda^\downarrow_j(G)
\end{aligned}
$$
이다. $k$가 $2$부터 $n$까지 변하면 $j$도 $2$부터 $n$까지 한 번씩 지난다.
:::

## 예시와 반례

:::example[별 그래프]
가운데 점 하나와 나머지 $n$개를 이은 그래프는 $m = 1$인 완전 이분 그래프입니다. (3)에 의해 $\mathrm{M}$의 고윳값은 $\sqrt{n}$, $-\sqrt{n}$과 $n - 1$개의 $0$이고, $\mathrm{L}$의 고윳값은 $0$, $n + 1$과 $n - 1$개의 $1$입니다. $n = 4$이면 $\mathrm{M}$은 $2, 0, 0, 0, -2$이고 $\mathrm{L}$은 큰 것부터 $5, 1, 1, 1, 0$입니다. 대각합은 각각 $0$과 $8 = 2 \cdot 4$로 변의 개수 $4$와 맞습니다.
:::

:::example[완전그래프 두 개를 나란히 놓은 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 $\{1, 2, 3\}$ 안의 세 쌍과 $\{4, 5\}$가 변이면, (4)와 (2)에 의해 $\mathrm{M}$의 고윳값은 $2, -1, -1$과 $1, -1$을 모은 $2, 1, -1, -1, -1$입니다. $\mathrm{L}$의 고윳값은 $0, 3, 3$과 $0, 2$를 모은 것이고 작은 것부터 $0, 0, 2, 3, 3$입니다. 여그래프는 $\{1, 2, 3\}$과 $\{4, 5\}$ 위의 완전 이분 그래프이고, (5)의 (ii)가 주는 값 $0,\ 5 - 3,\ 5 - 3,\ 5 - 2,\ 5 - 0$, 곧 $0, 2, 2, 3, 5$는 (3)의 (ii)에서 $m = 3$, $n = 2$로 둔 것, 곧 $0$과 $5$, 두 개의 $2$, 한 개의 $3$과 같습니다.
:::

:::example[꼭짓점이 하나이거나 둘인 경우]
꼭짓점이 하나이면 $\mathrm{M}$과 $\mathrm{L}$이 영사상이라 고윳값은 $0$ 하나이고 (2)에서 $n - 1 = 0$인 값과 같습니다. 꼭짓점이 둘인 완전그래프는 $m = n = 1$인 완전 이분 그래프이기도 합니다. (2)는 $1, -1$을, (3)은 $\sqrt{1}, -\sqrt{1}$만을 주어 서로 같고, $\mathrm{L}$의 고윳값은 둘 다 $0, 2$입니다.
:::

:::counterexample[차수가 고르지 않은 그래프와 (5)의 (iii)]
$V = \{1, 2, 3\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$이면 $G$의 고윳값은 $\sqrt{2}, 0, -\sqrt{2}$입니다($m = 1$, $n = 2$인 완전 이분 그래프). 여그래프는 변이 $\{1, 3\}$ 하나뿐이라 고윳값이 $1, 0, -1$입니다. $-1 - 0 = -1$과 $-1 + \sqrt{2}$ 가운데 뒤의 것은 여그래프의 고윳값이 아닙니다. $\mathrm{M}$과 여그래프의 인접 사상은 이 경우 $e_V$를 고유함수로 갖지 않아서 (5)의 증명을 $\mathrm{M}$에 옮길 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점 여섯 개를 둘씩 세 조각으로 나누고 다른 조각의 점끼리만 이은 그래프의 $\mathrm{L}$의 고윳값은?]
여그래프는 변 세 개가 따로 떨어진 그래프이고, (4)와 (2)에 의해 그 라플라스 고윳값은 작은 것부터 $0, 0, 0, 2, 2, 2$입니다. (5)의 (ii)에 의해 원래 그래프의 것은 $0$과 $6 - 2$ 세 번, $6 - 0$ 두 번, 곧 $0, 4, 4, 4, 6, 6$입니다. 합 $24$는 변의 개수 $12$의 $2$배입니다.
:::

:::check[$\lambda^\uparrow_n(\mathrm{L}_{a^G}) = n$이고 $n \ge 2$이면 $\overline{G}$에 대하여 무엇을 알 수 있는가?]
(5)의 (ii)에서 $k = 2$로 두면 $\lambda^\uparrow_2(\mathrm{L}_{a^{\overline{G}}}) = 0$입니다. $\mathrm{L}_{a^{\overline{G}}}$의 핵이 $2$차원 이상이라는 뜻이고, 대칭 무게가 정하는 두 사상의 (3)의 (iii)에 의해 $\overline{G}$의 인접한 두 점에서 값이 같으면서 상수가 아닌 함수가 있습니다. 그러므로 $\overline{G}$는 연결 그래프가 아닙니다.
:::
