---
title: 행렬-나무 정리
title_en: Matrix-Tree Theorem
aliases: [키르히호프의 행렬-나무 정리, 생성나무의 개수와 라플라스 행렬, matrix-tree theorem, Kirchhoff's theorem]
kind: theorem
field: combinatorics
msc: ["05C30", "05C05", "05C50"]
level: undergrad
summary: 꼭짓점 집합이 {1, …, n}(n ≥ 2)인 그래프 G와 꼭짓점 r에 대하여, G의 생성나무의 개수는 라플라스 행렬 L_G에서 r번째 행과 r번째 열을 지운 소행렬의 행렬식과 같다. 따라서 이 행렬식은 r에 따라 달라지지 않는 0 이상인 정수이고, 0이 아닌 것은 정확히 G가 연결 그래프일 때이다. 꼭짓점이 하나인 그래프의 생성나무는 하나이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, function-composition, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, real-number-arithmetic, real-function-space, matrix, standard-basis, minor-matrix, determinant, sum-over-a-finite-set, graph, subgraph, components-of-a-graph, tree, spanning-tree, laplacian-matrix-of-a-graph, determinant-with-row-sums, determinant-of-parent-function-matrix, parent-functions-and-spanning-trees]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.14.4 The Matrix-Tree Theorem: statement, Theorem 5.14.7 과 그 뒤의 첫째·둘째 참고, p.231 (g.txt:10796–10826); 5.14.7 The Matrix-Tree Theorem: proof, Proof of Theorem 5.14.7, p.245–248 (11562–11761); 5.15.1 The theorem, Theorem 5.15.1 (a) 와 그 증명, p.252–253 (11926–11937, 11962–11972); 5.14.4 첫 문단, p.230–231 (10797–10805); 5.14.1 Introduction, Example 5.14.1, p.227–228 (10621–10678); 5.16.3 Counting de Bruijn sequences, Theorem 5.16.5 (a) 와 그 증명, p.269–270 (12812–12821, 12857–12862); 5.12 의 Corollary 5.12.1, p.221 (10371–10373); 4.7 의 Proposition 4.7.4, p.132 (6129–6134); 5.4.3 Spanning forests 첫 문단, p.168 (7871–7877); Theorem 5.4.6, p.169 (7903)"
    checked: original
    note: "Theorem 5.14.7 은 꼭짓점 집합이 {1, 2, …, n}(n 은 양의 정수)인 방향 다중그래프 D 와 꼭짓점 r 에 대하여 r 로 가는 spanning arborescence 의 개수가 det(L_{∼r,∼r}) 와 같다고 진술한다. L_{∼r,∼r} 는 Definition 5.14.3 의 기호로 r 번째 행과 r 번째 열을 지운 행렬이고, 이 사이트의 소행렬 (L_G)^{(r,r)} 이다. 무방향 판 Theorem 5.15.1 (a) 는 다중그래프 G 에서 '(# of spanning trees of G) = det(L_{∼r,∼r})' 라고 진술하고, 증명은 Proposition 5.13.1 (b) 의 전단사(G^bidir 의 r 로 가는 spanning arborescence 와 G 의 생성나무)와 Theorem 5.14.7 을 잇는다. 출처의 진술은 양의 정수 n 전체에 대한 것이다. 이 사이트에서는 1 × 1 행렬의 소행렬을 정의하지 않으므로 (1)은 n ≥ 2 로 두고 n = 1 은 (2)로 따로 둔다. Theorem 5.14.7 의 증명은 화살의 개수에 대한 강한 귀납이다. 먼저 'rename the vertices r, r + 1, r + 2, …, n as n, r, r + 1, …, n − 1' 로 r = n 이 되게 놓는다. r 이 아닌 꼭짓점의 나가는 차수가 모두 1 이하이면 Lemma 5.14.13 을 쓴다. 그렇지 않으면 나가는 차수가 2 이상인 꼭짓점 v 의 화살을 빨강과 파랑으로 나눠, 두 부분 그래프의 Laplacian 의 소행렬식의 합이 D 의 것과 같다는 행의 덧셈성으로 귀납한다. 이 항목은 귀납 대신 '행마다 합인 행렬의 행렬식' 항목의 (2)로 모든 행을 한꺼번에 이웃마다의 조각으로 나눈다. 그러면 조각을 하나씩 고르는 일이 r 을 뿌리로 하는 부모 함수가 되고, 각 항은 '부모 함수의 행렬의 행렬식' 항목의 (4)로 0 이나 1 이 된다. 번호를 바꾸는 대신 소행렬의 번호 s_r 로 옮긴다. (4)의 r 에 무관함은 Theorem 5.15.1 (a) 의 'For any vertex r of G' 가 말하는 것과 같고, 출처에 진술로도 있다: Theorem 5.16.5 (a)(balanced Matrix-Tree Theorem)는 균형 잡힌 방향 다중그래프에서 r 로 가는 spanning arborescence 의 개수가 det(L_{∼r,∼r}) 이고 'Moreover, this number does not depend on r' 라고 진술하며, 증명은 Corollary 5.12.1(균형 잡힌 D 에서 그 개수가 r 에 무관하다)을 쓴다. Proposition 4.7.4 는 G^bidir 가 균형 잡혀 있다고 진술하므로, 이것과 Corollary 5.12.1, Theorem 5.15.1 (a) 를 이으면 (4)가 된다. (3)은 출처에 명제로 진술되어 있지 않다(검색어 'spanning tree if and only if', det 와 'nonzero'·'≠ 0', 'no spanning trees'). 그 두 재료는 출처에 있다: Theorem 5.4.6 은 연결 다중그래프에 생성나무가 있다고 진술하고, 5.4.3 소절 첫 문단은 G 가 연결이 아니면 생성나무가 없다고 적는다. 5.14.4 첫 문단은 Proposition 5.14.6 때문에 Laplacian 의 행렬식은 흥미롭지 않고 0 이 아닌 가장 큰 소행렬식이 정보를 담는다고 적는다. 반례 '소행렬 대신 L_G 의 행렬식'은 같은 발상이다. 예시 'K₃ 의 소행렬'은 5.14.5 의 계산의 n = 3 경우이고, 그 값 3 은 Example 5.14.1 이 그린 K₃ 의 생성나무 셋의 개수이다. 출처 p.231 의 둘째 참고는 꼭짓점의 번호를 1, …, n 으로 다시 매기면 아무 방향 그래프에나 정리를 쓸 수 있다고 적는다. 이 사이트의 라플라스 행렬은 꼭짓점 집합이 {1, …, n} 인 그래프에만 정의된다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 생성나무는 [[spanning-tree|생성나무]]의 것이다. 라플라스 행렬 $L_G$는 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 것이고, $s_r$과 소행렬 $A^{(r,r)}$은 [[minor-matrix|소행렬]]의 것이며, 행렬식 $\det$는 [[determinant|행렬식]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**생성나무의 개수.** $G$가 그래프이면 [[parent-functions-and-spanning-trees|부모 함수와 생성나무]]의 (1)에 의해 $G$의 생성나무 전체의 집합은 유한집합이다. 그 원소의 개수를 $G$의 **생성나무의 개수**라 한다. 이것은 $0$ 이상인 정수이고, [[real-number-arithmetic]]의 (K7)에 의해 실수로도 본다. 이 개수에는 기호를 두지 않는다.

다음이 성립한다.

1. (행렬-나무 정리) $n \ge 2$가 자연수이고 $G = (V, E)$가 $V = \{1, \dots, n\}$인 그래프이며 $r \in V$이면
   $$
   \begin{aligned}
   &(G\text{의 생성나무의 개수}) \\
   &\quad = \det (L_G)^{(r,r)}
   \end{aligned}
   $$
   이다.
2. (꼭짓점이 하나인 그래프) $G$가 꼭짓점이 하나인 그래프이면 $G$의 생성나무의 개수는 $1$이다.
3. (연결 판정) (1)의 가정에서 $\det (L_G)^{(r,r)}$은 $0$ 이상인 정수이고, $\det (L_G)^{(r,r)} \ne 0$인 것은 정확히 $G$가 연결 그래프일 때이다.
4. (지우는 번호에 무관함) (1)의 가정에서 모든 $r$, $r' \in V$에 대하여 $\det (L_G)^{(r,r)} = \det (L_G)^{(r',r')}$이다.
:::

:::english
Graphs, vertices, edges and neighbourhoods $\Gamma_G(v)$ are as in the entry on graphs; connected graphs are as in the entry on connected graphs and components; spanning trees are as in the entry on spanning trees. The Laplacian matrix $L_G$ is as in the entry on the Laplacian matrix of a graph; $s_r$ and the minor matrix $A^{(r,r)}$ are as in the entry on minor matrices; $\det$ is as in the entry on determinants; and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**The number of spanning trees.** For a graph $G$, the set of all spanning trees of $G$ is finite by (1) of the entry on parent functions and spanning trees. The number of its elements is called the **number of spanning trees** of $G$. It is a nonnegative integer, and by (K7) we also regard it as a real number. We use no symbol for it.

The following hold.

1. (Matrix-tree theorem) If $n \ge 2$ is a natural number, $G = (V, E)$ is a graph with $V = \{1, \dots, n\}$ and $r \in V$, then the number of spanning trees of $G$ equals $\det (L_G)^{(r,r)}$.
2. (Graphs with one vertex) If $G$ is a graph with exactly one vertex, then $G$ has exactly one spanning tree.
3. (Connectedness) Under the hypotheses of (1), $\det (L_G)^{(r,r)}$ is a nonnegative integer, and $\det (L_G)^{(r,r)} \ne 0$ if and only if $G$ is connected.
4. (Independence of the deleted index) Under the hypotheses of (1), $\det (L_G)^{(r,r)} = \det (L_G)^{(r',r')}$ for all $r$, $r' \in V$.
:::

## 직관

라플라스 행렬의 $v$번째 행은 $v$의 이웃 $u$마다의 조각 $e_v - e_u$를 더한 것입니다. 뿌리 $r$의 행과 열을 지운 소행렬에서도 행마다 이런 조각의 합이므로, 행렬식은 "행마다 조각 하나를 고른 행렬"의 행렬식을 모두 더한 것이 됩니다. 행마다 조각을 하나 고르는 것은 $r$이 아닌 꼭짓점마다 이웃 하나를 부모로 정하는 것, 곧 $r$을 뿌리로 하는 부모 함수 하나입니다.

고른 행렬은 그 부모 함수의 행렬에서 $r$의 행과 열을 지운 것이고, 그 행렬식은 순환이 없으면 $1$, 있으면 $0$입니다. 그래서 행렬식은 순환이 없는 부모 함수를 센 수이고, 순환이 없는 부모 함수는 생성나무와 일대일로 대응합니다. $L_G$ 전체의 행렬식은 늘 $0$이므로([[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (3)) 한 행과 한 열을 지워야 뜻있는 수가 남습니다.

## 증명

:::idea
소행렬의 행을 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (2)로 이웃마다의 조각의 합으로 쓰고 [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (2)를 쓴다. 조각을 고르는 열 $g$는 $s_r$을 거쳐 $r$을 뿌리로 하는 부모 함수 $f$와 일대일로 대응하고, 고른 행렬은 $(M_f)^{(r,r)}$이어서 [[determinant-of-parent-function-matrix|부모 함수의 행렬의 행렬식]]의 (4)로 행렬식이 $0$이나 $1$이다. $1$인 항의 개수는 순환이 없는 부모 함수의 개수이고, [[parent-functions-and-spanning-trees|부모 함수와 생성나무]]의 (4)로 생성나무의 개수와 같다.
:::

:::hint
$g(i) = r$인 경우를 보십시오. 그 조각 $e_{s_r(i)} - e_r$에서 $r$번째 값은 소행렬에서 지워지므로, 고른 행의 $-1$은 사라지고 $1$ 하나만 남습니다. 부모 함수의 행렬에서 $r$의 열을 지운 것과 같습니다.
:::

:::proof
이 증명에서 "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을, "소행렬의 (n)"은 [[minor-matrix|소행렬]]의 (n)을 뜻한다. 같은 크기의 두 행렬은 [[matrix|행렬]]의 (2)에 의해 모든 성분이 같을 때 같다.

**(1)의 증명.** $m = n - 1$로 두면 $m$은 자연수이다. $L = L_G$, $A = L^{(r,r)}$이라 하자. 소행렬의 정의에 의해 $i$, $l \in \{1, \dots, m\}$에서 $a_{i,l} = L_{s_r(i), s_r(l)}$이고, [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (2)에 의해
$$
\begin{aligned}
a_{i,l} = \sum_{u \in \Gamma_G(s_r(i))} \bigl(&e_{s_r(i)}(s_r(l)) \\
&- e_u(s_r(l))\bigr)
\end{aligned}
$$
이다. $i \in \{1, \dots, m\}$마다 $S_i = \Gamma_G(s_r(i))$로 두면 $S_i$는 유한집합 $V$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $u \in S_i$마다 $l \in \{1, \dots, m\}$에서의 값이 $e_{s_r(i)}(s_r(l)) - e_u(s_r(l))$인 $\mathbb{R}^m$의 원소를 $a_i(u)$라 하자([[real-function-space|(G)]]). 그러면 모든 $i$, $l$에서 $a_{i,l} = \sum_{u \in S_i} a_i(u)(l)$이다. [[determinant-with-row-sums|행마다 합인 행렬의 행렬식]]의 (2)를 $X = V$에 쓰자. $g \in V^{\{1, \dots, m\}}$이고 모든 $i$에서 $g(i) \in S_i$인 $g$ 전체의 집합을 $\mathcal{S}$, $i$번째 행이 $a_i(g(i))$인 $m \times m$ 행렬을 $A_g$라 하면
$$
\det A = \sum_{g \in \mathcal{S}} \det A_g
$$
이다.

$r$을 뿌리로 하는 $G$의 부모 함수 전체의 집합을 $F$, 그 가운데 순환이 없는 것 전체의 집합을 $F_0$이라 하자. 소행렬의 (1)에 의해 $s_r$의 값은 $r$이 아니고, $v \in V - \{r\}$마다 $s_r(i) = v$인 $i \in \{1, \dots, m\}$이 정확히 하나 있다. 이 $i$를 $i_v$로 쓴다. 공역을 $V - \{r\}$로 선언한 함수 $\sigma : \{1, \dots, m\} \to V - \{r\}$, $\sigma(i) = s_r(i)$를 두자.

$f \in F$이면 $i \in \{1, \dots, m\}$에서 $(f \circ \sigma)(i) = f(s_r(i)) \in \Gamma_G(s_r(i)) = S_i$이므로 $f \circ \sigma \in \mathcal{S}$이다. $f$에 $f \circ \sigma$를 대응시키는 함수를 $\Psi : F \to \mathcal{S}$라 하자. $\Psi$는 단사이다: $f \circ \sigma = f' \circ \sigma$이고 $v \in V - \{r\}$이면 $f(v) = f(s_r(i_v)) = f'(s_r(i_v)) = f'(v)$이다. $\Psi$는 전사이다: $g \in \mathcal{S}$이면 $v \in V - \{r\}$마다 $f_g(v) = g(i_v)$로 정한 함수 $f_g : V - \{r\} \to V$는 $f_g(v) \in S_{i_v} = \Gamma_G(s_r(i_v)) = \Gamma_G(v)$이므로 $F$의 원소이고, $i \in \{1, \dots, m\}$이면 $i_{s_r(i)} = i$이므로 $(f_g \circ \sigma)(i) = g(i)$이다. 따라서 $\Psi$는 전단사이고, $g \in \mathcal{S}$에 대하여 $f_g$는 $\Psi(f) = g$인 하나뿐인 $f \in F$이다.

$g \in \mathcal{S}$이고 $f = f_g$라 하자. $f$는 정의역이 $P = V - \{r\}$인 $\{1, \dots, n\}$ 위의 부모 함수이고([[parent-functions-and-spanning-trees|부모 함수와 생성나무]]의 정의), $M_f$는 그 행렬이다. $i$, $l \in \{1, \dots, m\}$이라 하자. $s_r(i) \in P$이고 $f(s_r(i)) = g(i)$이므로 $M_f$의 정의에 의해
$$
\begin{aligned}
&\bigl((M_f)^{(r,r)}\bigr)_{i,l} \\
&\quad = (M_f)_{s_r(i), s_r(l)} \\
&\quad = e_{s_r(i)}(s_r(l)) - e_{g(i)}(s_r(l)) \\
&\quad = a_i(g(i))(l) = (A_g)_{i,l}
\end{aligned}
$$
이다. 곧 $A_g = (M_f)^{(r,r)}$이다. $n \ge 2$이고 $r \notin P$이므로 [[determinant-of-parent-function-matrix|부모 함수의 행렬의 행렬식]]의 (4)에 의해 $\det A_g$는 $f$가 순환이 없으면 $1$, 아니면 $0$이다.

$\mathcal{A} = \{ g \in \mathcal{S} : f_g \in F_0 \}$로 두자. 합의 (5)의 (ii)를 $\mathcal{S}$의 부분집합 $\mathcal{A}$에 쓰고, $\mathcal{A}$ 위에서 $\det A_g = 1$, $\mathcal{S} - \mathcal{A}$ 위에서 $\det A_g = 0$이므로 합의 (4)의 (iv)를 쓰면
$$
\det A = \sum_{g \in \mathcal{A}} 1 + \sum_{g \in \mathcal{S} - \mathcal{A}} 0 = |\mathcal{A}|
$$
이다. $\Psi$를 $F_0$으로 제한하고 공역을 $\mathcal{A}$로 선언한 함수는 단사이다. $f \in F_0$이면 $f_{\Psi(f)} = f$이므로 $\Psi(f) \in \mathcal{A}$이고, $g \in \mathcal{A}$이면 $f_g \in F_0$이고 $\Psi(f_g) = g$이므로 이 함수는 전사이다. 따라서 [[number-of-elements-is-unique]]의 2에 의해 $|\mathcal{A}| = |F_0|$이다. [[parent-functions-and-spanning-trees|부모 함수와 생성나무]]의 (4)에 의해 $F_0$에서 $G$의 생성나무 전체의 집합으로의 전단사가 있으므로, 다시 같은 항목의 2에 의해 $|F_0|$은 $G$의 생성나무의 개수이다. 따라서 $\det A$는 $G$의 생성나무의 개수이다.

**(2)의 증명.** $G = (\{v\}, E)$라 하자. $r = v$로 두면 $V - \{r\} = \emptyset$이므로 $r$을 뿌리로 하는 $G$의 부모 함수는 빈 함수 하나뿐이고([[parent-functions-and-spanning-trees|부모 함수와 생성나무]]의 정의 뒤의 문장), 그 정의역이 공집합이므로 [[determinant-of-parent-function-matrix|부모 함수의 행렬의 행렬식]]의 (1)의 (i)에 의해 순환이 없다. 따라서 순환이 없는 부모 함수의 개수는 $1$이고, 부모 함수와 생성나무의 (4)에 의해 $G$의 생성나무의 개수는 $1$이다.

**(3)의 증명.** (1)에 의해 $\det (L_G)^{(r,r)}$은 유한집합의 원소의 개수이므로 $0$ 이상인 정수이다. 이것이 $0$이 아닌 것은 생성나무 전체의 집합이 공집합이 아닐 때, 곧 $G$가 생성나무를 가질 때이고, [[spanning-tree|생성나무]]의 (1)에 의해 이것은 정확히 $G$가 연결 그래프일 때이다.

**(4)의 증명.** (1)에 의해 두 행렬식은 모두 $G$의 생성나무의 개수와 같다.
:::

## 예시와 반례

:::example[K₃ 의 소행렬]
$K_3$의 라플라스 행렬은 대각성분이 $2$이고 나머지가 $-1$입니다([[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (4)). 어느 $r$을 지워도
$$
(L_{K_3})^{(r,r)} = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}
$$
이고 행렬식은 $2 \cdot 2 - (-1)(-1) = 3$입니다. 실제로 $K_3$의 생성나무는 세 변 가운데 둘을 고른 세 개입니다. 생성나무의 변은 $2$개이고([[spanning-tree|생성나무]]의 (3)), 세 변 가운데 어느 둘을 골라도 세 꼭짓점을 잇는 경로가 되기 때문입니다.
:::

:::example[경로 1–2–3 에서 지우는 번호를 바꾸기]
변이 $\{1, 2\}$, $\{2, 3\}$인 그래프의 라플라스 행렬 $\begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}$에서
$$
\begin{aligned}
\det \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} &= 2 - 1 = 1, \\
\det \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} &= 1, \\
\det \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} &= 2 - 1 = 1
\end{aligned}
$$
은 차례로 $r = 1, 2, 3$의 소행렬식입니다. 셋이 같은 것이 (4)입니다. 생성나무의 변은 $2$개이고([[spanning-tree|생성나무]]의 (3)) 이 그래프의 변도 $2$개이므로 생성나무가 될 수 있는 것은 그래프 자신뿐이며, 이것은 나무이므로 생성나무는 하나입니다.
:::

:::counterexample[소행렬 대신 L_G 의 행렬식]
$K_2$의 생성나무는 변이 $1$개이므로 $K_2$ 자신 하나뿐이지만 $\det L_{K_2} = 1 \cdot 1 - (-1)(-1) = 0$입니다. $L_G$ 전체의 행렬식은 늘 $0$이므로([[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]]의 (3)) 생성나무의 개수를 주지 않고, 행과 열을 하나씩 지운 소행렬이 필요합니다. $K_2$에서 $(L_{K_2})^{(1,1)} = (1)$의 행렬식은 $1$입니다.
:::

:::counterexample[변이 둘인 연결이 아닌 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$이면
$$
(L_G)^{(4,4)} = \begin{pmatrix} 1 & -1 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
의 첫째 행과 둘째 행을 더하면 영벡터이고 행렬식은 $0$입니다. $G$는 연결 그래프가 아니어서 생성나무가 없으므로 (3)과 맞습니다. 대각성분이 모두 $0$이 아닌데도 행렬식이 $0$일 수 있습니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 그래프에 (1)을 쓸 수 있는가?]
쓸 수 없습니다. 꼭짓점이 하나이면 $L_G$는 $1 \times 1$ 행렬 $(0)$이고, [[minor-matrix|소행렬]]은 $1 \times 1$ 행렬에는 정의되지 않습니다. 그래서 그 경우는 (2)로 따로 두었고, 생성나무는 그래프 자신 하나입니다.
:::

:::check[det (L_G)^{(r,r)} 가 음수일 수 있는가?]
없습니다. (1)에 의해 이 행렬식은 생성나무 전체의 집합의 원소의 개수이므로 $0$ 이상인 정수입니다((3)). 행렬식이 늘 $0$ 이상이라는 것은 행렬을 보고 바로 알기 어렵지만, 세는 수와 같다는 것에서 따라 나옵니다.
:::
