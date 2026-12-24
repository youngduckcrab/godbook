---
title: 케일리 그래프
title_en: Cayley Graphs
aliases: [케일리 그래프, 군의 케일리 그래프, 복소숫값 함수에서 고윳값 찾기, Cayley graph, connection set, vertex-transitive graph]
kind: definition
field: combinatorics
msc: ["05C25", "05C50"]
level: undergrad
summary: 유한군의 원소를 꼭짓점으로 하고 정해진 부분집합의 원소를 오른쪽에서 곱해 닿는 점끼리 이은 그래프가 케일리 그래프이다. 차수, 왼쪽 곱이 주는 자기동형사상, 연결 성분을 구하고 인접 사상을 군의 원소에 대한 합으로 쓴다. 군의 지표를 고유함수로 쓸 수 있도록, 복소숫값 함수에서 찾은 고유함수로도 크기순 고윳값을 정할 수 있다는 것을 증명한다.
requires: [lagrange-theorem, order-of-an-element, roots-of-unity, set-operations, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, group, group-basic-properties, finite-product-in-a-group, subgroup, left-coset, subgroup-generated-by-a-subset, integers-modulo-n, number-groups, symmetric-group, cycle-permutation, finite-direct-product, complex-field, function-space-on-a-finite-set, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, eigenvalue-over-a-field, inner-product-space, orthonormal-basis, linear-independence, graph, degree-and-handshake-lemma, graph-isomorphism, walk-and-path-in-a-graph, components-of-a-graph, spanning-tree-count-examples, symmetric-weight-operators, ordered-eigenvalues, spectra-of-complete-graphs-and-complements, hypercube-graph]
sources:
  - ref: nica-spectral-graph-theory
    loc: "3절 Regular graphs I 의 Cayley graphs: 정의와 Example 3.1–3.3, p.14; Vertex-transitive graphs, Proposition 3.10, Exercise 3.11, p.17; 9절 Eigenvalue computations 의 Theorem 9.1, p.52"
    checked: original
    note: "정의는 p.14 이다. 출처는 S 가 G 를 생성한다는 것을 정의에 넣어 연결 그래프만 다루고, 이 항목은 그 조건을 빼고 (3)에서 연결 성분을 구한다. Example 3.1, 3.2, 3.3 이 (6)의 (i), (ii), (iii)이고, Proposition 3.10 이 (2)이다. Exercise 3.11 은 모든 오른쪽 곱이 자기동형사상인 것과 S 가 켤레에 닫힌 것이 같음을 보이라는 문제이고, 반례 '오른쪽 곱은 변을 지키지 않을 수 있다'가 그 한 경우이다. 군의 이름은 그래프의 이름과 겹치지 않게 G 대신 H 로 바꿨다. 출처는 인접 사상을 처음부터 복소숫값 함수 위의 사상으로 보므로(p.46) Theorem 9.1 에서 복소숫값 고유함수를 바로 쓴다. 이 항목은 실숫값 함수 위의 인접 사상에서 시작하므로 (5)로 둘을 잇는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
군, 항등원, 역원은 [[group|군]], 왼쪽 잉여류 $x K$는 [[left-coset|잉여류]], 부분집합 $S$로 생성한 부분군 $\langle S \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]], 직곱 $\prod_{i=1}^{n} G_i$는 [[finite-direct-product|여러 군의 직곱]]의 것이다. 그래프와 완전그래프는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 동형사상은 [[graph-isomorphism|그래프의 동형]], 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이다. 대칭 무게 $a$와 $a_x$, $\mathrm{M}_a$, 지시함수 $e_S$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], 늘어놓은 것이라는 말은 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 것이다. $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]], $\mathbb{C}^V$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다.

**케일리 그래프.** $H$가 유한군이고 $e$가 그 항등원이며, $S \subseteq H$가 $e \notin S$이고 모든 $s \in S$에서 $s^{-1} \in S$를 만족한다고 하자. 꼭짓점 집합이 $H$이고, $x$와 $y$가 인접한 것이 정확히 $x^{-1} y \in S$일 때인 그래프를 $H$의 $S$에 대한 **케일리 그래프**(Cayley graph)라 하고 $\operatorname{Cay}(H, S)$로 쓴다. $S$가 $H$를 생성할 필요는 없고 $S = \emptyset$이어도 된다. $H$를 덧셈 표기로 쓰면 인접의 조건은 $-x + y \in S$, 아벨군이면 $y - x \in S$이다.

**군 위의 무게.** 함수 $c : H \to \mathbb{R}$가 모든 $h \in H$에서 $c(h^{-1}) = c(h)$이면 $H$ 위의 대칭 무게 $a^c$를 $a^c(x, y) = c(x^{-1} y)$로 정한다.

**복소숫값 함수로 넓힌 인접 사상.** $V$가 공집합이 아닌 유한집합이고 $a$가 $V$ 위의 대칭 무게일 때, 함수 $\mathrm{M}_a^{\mathbb{C}} : \mathbb{C}^V \to \mathbb{C}^V$를 모든 $\varphi \in \mathbb{C}^V$와 $x \in V$에서
$$
\mathrm{M}_a^{\mathbb{C}} \varphi(x) = \sum_{y \in V} \iota(a(x, y))\, \varphi(y)
$$
로 정한다.

다음이 성립한다. (1)–(4)에서 $H$, $S$, $c$는 위와 같다.

1. (그래프와 차수) $\operatorname{Cay}(H, S)$는 그래프이다. $x$의 이웃 집합은 $\{xs : s \in S\}$이고, 모든 꼭짓점의 차수는 $|S|$이다.
2. (왼쪽 곱) $h \in H$이면 $x$를 $hx$로 보내는 함수는 $\operatorname{Cay}(H, S)$에서 자신으로의 동형사상이다. 따라서 모든 $x, y \in H$에서 $x$를 $y$로 보내는 이런 동형사상이 있다.
3. (연결 성분) $x \in H$를 품는 연결 성분은 왼쪽 잉여류 $x \langle S \rangle$이다. $\operatorname{Cay}(H, S)$가 연결 그래프인 것은 정확히 $\langle S \rangle = H$일 때이다.
4. (군의 합으로 쓴 인접 사상) $a^c$는 대칭 무게이고, 모든 $x \in H$에서 $a^c_x = \sum_{h \in H} c(h)$이며, 모든 $f \in \mathbb{R}^H$와 $\varphi \in \mathbb{C}^H$에서
   $$
   \begin{aligned}
   \mathrm{M}_{a^c} f(x) &= \sum_{h \in H} c(h)\, f(xh), \\
   \mathrm{M}_{a^c}^{\mathbb{C}} \varphi(x) &= \sum_{h \in H} \iota(c(h))\, \varphi(xh)
   \end{aligned}
   $$
   이다. $c = e_S$이면 $a^c = a^{\operatorname{Cay}(H, S)}$이고, 두 합은 $s \in S$에 대한 $f(xs)$와 $\varphi(xs)$의 합이다.
5. (복소숫값 고유함수로 찾기) $V$가 공집합이 아닌 유한집합, $n = |V|$, $a$가 $V$ 위의 대칭 무게라 하자.
   - (i) $\mathrm{M}_a^{\mathbb{C}}$는 $\mathbb{C}$-선형사상이고, $f \in \mathbb{R}^V$이면 $\mathrm{M}_a^{\mathbb{C}}(\iota \circ f) = \iota \circ (\mathrm{M}_a f)$이다.
   - (ii) $I$가 원소를 $n$개 갖는 집합이고, 함수 $\Phi : I \to \mathbb{C}^V$와 $\theta : I \to \mathbb{C}$가 모든 $j \in I$에서 $\mathrm{M}_a^{\mathbb{C}} \Phi(j) = \theta(j) \Phi(j)$를 만족하며, 어떤 전단사 $h : \{1, \dots, n\} \to I$에서 $\Phi(h(1)), \dots, \Phi(h(n))$이 $\mathbb{C}$ 위에서 일차독립이라 하자. 그러면 모든 $\theta(j)$는 실수인 복소수이고, $\mathrm{M}_a$의 크기순 고윳값은 $\operatorname{Re} \theta(j)$($j \in I$)를 늘어놓은 것이다.
6. (예) 다음이 성립한다.
   - (i) $\operatorname{Cay}(H, H - \{e\})$는 $H$ 위의 완전그래프이고, $\operatorname{Cay}(H, \emptyset)$은 변이 없는 그래프이다.
   - (ii) $n \ge 3$이면 $k$를 $[k]$로 보내는 함수는 꼭짓점 $n$개인 사이클 그래프에서 $\operatorname{Cay}(\mathbb{Z}_n, \{[1], [-1]\})$로의 동형사상이다.
   - (iii) $n$이 자연수이고 $H = \prod_{i=1}^{n} \mathbb{Z}_2$이며 $S$가 꼭 한 성분만 $[1]$이고 나머지 성분은 $[0]$인 $n$개의 원소의 집합이면, $x$를 $i$번째 성분이 $[x_i]$인 원소로 보내는 함수는 [[hypercube-graph|초입방체 그래프]]의 $\mathsf{Cu}_n$에서 $\operatorname{Cay}(H, S)$로의 동형사상이다.
:::

:::english
Groups, identities, inverses, the left cosets $x K$, the subgroup $\langle S \rangle$ generated by a subset $S$, $\mathbb{Z}_n$ and the direct product $\prod_{i=1}^{n} G_i$ are as in the entries on those notions, and so are graphs, complete graphs, degrees, isomorphisms, connected components and cycle graphs. A symmetric weight $a$ with $a_x$, the operator $\mathrm{M}_a$ and the indicator function $e_S$ are those of the entry on the two operators defined by a symmetric weight, and the word listing is that of the entry on the spectra of complete graphs and complements. The function $\iota : \mathbb{R} \to \mathbb{C}$ is that of the entry on the field of complex numbers, and $\mathbb{C}^V$ is that of the entry on function spaces on a finite set.

**Cayley graph.** Let $H$ be a finite group with identity $e$, and let $S \subseteq H$ satisfy $e \notin S$ and $s^{-1} \in S$ for every $s \in S$. The graph with vertex set $H$ in which $x$ and $y$ are adjacent exactly when $x^{-1} y \in S$ is called the **Cayley graph** of $H$ with respect to $S$ and is written $\operatorname{Cay}(H, S)$. The set $S$ need not generate $H$, and $S = \emptyset$ is allowed. If $H$ is written additively, the condition for adjacency is $-x + y \in S$, which for an abelian group is $y - x \in S$.

**Weights on a group.** If a function $c : H \to \mathbb{R}$ satisfies $c(h^{-1}) = c(h)$ for every $h \in H$, define the symmetric weight $a^c$ on $H$ by $a^c(x, y) = c(x^{-1} y)$.

**The adjacency operator extended to complex-valued functions.** For a symmetric weight $a$ on a nonempty finite set $V$, define the function $\mathrm{M}_a^{\mathbb{C}} : \mathbb{C}^V \to \mathbb{C}^V$ by
$$
\mathrm{M}_a^{\mathbb{C}} \varphi(x) = \sum_{y \in V} \iota(a(x, y))\, \varphi(y)
$$
for all $\varphi \in \mathbb{C}^V$ and $x \in V$.

The following hold. In (1)–(4), $H$, $S$ and $c$ are as above.

1. (A graph, and its degrees) $\operatorname{Cay}(H, S)$ is a graph. The neighbour set of $x$ is $\{xs : s \in S\}$, and every vertex has degree $|S|$.
2. (Left multiplication) For $h \in H$, the function sending $x$ to $hx$ is an isomorphism from $\operatorname{Cay}(H, S)$ to itself. Hence for all $x, y \in H$ there is such an isomorphism sending $x$ to $y$.
3. (Connected components) The connected component containing $x \in H$ is the left coset $x \langle S \rangle$. The graph $\operatorname{Cay}(H, S)$ is connected exactly when $\langle S \rangle = H$.
4. (The adjacency operator as a sum over the group) $a^c$ is a symmetric weight, $a^c_x = \sum_{h \in H} c(h)$ for every $x \in H$, and for all $f \in \mathbb{R}^H$ and $\varphi \in \mathbb{C}^H$
   $$
   \begin{aligned}
   \mathrm{M}_{a^c} f(x) &= \sum_{h \in H} c(h)\, f(xh), \\
   \mathrm{M}_{a^c}^{\mathbb{C}} \varphi(x) &= \sum_{h \in H} \iota(c(h))\, \varphi(xh).
   \end{aligned}
   $$
   If $c = e_S$, then $a^c = a^{\operatorname{Cay}(H, S)}$, and the two sums are the sums of $f(xs)$ and of $\varphi(xs)$ over $s \in S$.
5. (Using complex-valued eigenfunctions) Let $V$ be a nonempty finite set, $n = |V|$, and let $a$ be a symmetric weight on $V$.
   - (i) $\mathrm{M}_a^{\mathbb{C}}$ is a $\mathbb{C}$-linear map, and $\mathrm{M}_a^{\mathbb{C}}(\iota \circ f) = \iota \circ (\mathrm{M}_a f)$ for $f \in \mathbb{R}^V$.
   - (ii) Let $I$ be a set with $n$ elements, let the functions $\Phi : I \to \mathbb{C}^V$ and $\theta : I \to \mathbb{C}$ satisfy $\mathrm{M}_a^{\mathbb{C}} \Phi(j) = \theta(j) \Phi(j)$ for every $j \in I$, and suppose that $\Phi(h(1)), \dots, \Phi(h(n))$ are linearly independent over $\mathbb{C}$ for some bijection $h : \{1, \dots, n\} \to I$. Then every $\theta(j)$ is a real complex number, and the ordered eigenvalues of $\mathrm{M}_a$ are a listing of the numbers $\operatorname{Re} \theta(j)$ ($j \in I$).
6. (Examples) The following hold.
   - (i) $\operatorname{Cay}(H, H - \{e\})$ is the complete graph on $H$, and $\operatorname{Cay}(H, \emptyset)$ is a graph without edges.
   - (ii) If $n \ge 3$, the function sending $k$ to $[k]$ is an isomorphism from the cycle graph with $n$ vertices to $\operatorname{Cay}(\mathbb{Z}_n, \{[1], [-1]\})$.
   - (iii) If $n$ is a natural number, $H = \prod_{i=1}^{n} \mathbb{Z}_2$, and $S$ is the set of the $n$ elements with exactly one component equal to $[1]$ and all other components equal to $[0]$, then the function sending $x$ to the element whose $i$th component is $[x_i]$ is an isomorphism from the hypercube $\mathsf{Cu}_n$ to $\operatorname{Cay}(H, S)$.
:::

## 직관

$S$를 허용된 움직임의 목록으로 보십시오. 군의 원소 $x$에 서 있으면 $S$의 원소를 하나 골라 오른쪽에서 곱한 자리로 옮길 수 있습니다. 목록은 어디에 서 있든 같으므로 그래프는 어느 점에서 보아도 똑같이 생겼고, 이것이 (2)입니다. 움직임을 이어 붙여 닿는 곳은 $S$의 원소들의 곱으로 나타나는 곳이라 연결 성분은 $S$가 생성하는 부분군이 정합니다. $S$가 역원에 닫혀 있다는 조건은 온 길을 되돌아갈 수 있다는 뜻이고, $e \notin S$는 제자리걸음을 빼는 조건입니다.

인접 사상은 "$S$의 움직임을 모두 해 보고 값을 더하기"입니다. 그래서 군의 곱셈을 값의 곱셈으로 바꾸는 함수가 있으면 고유함수가 됩니다. 그런 함수는 대개 복소숫값입니다. 실수 행렬의 고윳값을 복소수의 도움으로 구해도 되는지가 걱정이지만, 대칭 무게의 고윳값은 처음부터 실수이고 겹친 정도도 달라지지 않습니다. (5)가 그것을 확인합니다.

## 성질의 증명

:::idea
(3)은 걸음의 각 단계가 $S$의 원소를 오른쪽에서 곱하는 것임을 쓴다. (5)의 (ii)는 실수의 고윳값 기저를 $\iota$로 옮긴 것이 $\mathbb{C}^V$의 고유벡터로 된 기저임을 보이고, 두 기저로 고유공간의 차원을 센다.
:::

:::hint
$xs$와 $xs'$이 같으면 $s = s'$입니다. 이웃의 개수는 몇 개입니까?
:::

:::hint
(5)의 (ii)에서 복소수 계수의 일차결합 $\sum z_k (\iota \circ u_k)$가 $0$이면 값의 실수부와 허수부를 따로 보십시오.
:::

:::proof
**(1).** $x^{-1} y \in S$이면 $y^{-1} x = (x^{-1} y)^{-1} \in S$이고, $x^{-1} x = e \notin S$이다. 그러므로 인접의 조건은 두 점을 바꾸어도 같고 서로 다른 두 점에서만 성립한다. $x^{-1} y = s$인 것은 정확히 $y = xs$일 때이므로 이웃 집합은 $\{xs : s \in S\}$이고, $s$를 $xs$로 보내는 함수는 단사이므로 원소는 $|S|$개이다.

**(2).** $x$를 $hx$로 보내는 함수는 전단사이고([[group-basic-properties|군의 기본 성질]]의 (10)), $(hx)^{-1}(hy) = x^{-1} y$이다. $h = yx^{-1}$로 두면 $x$를 $y$로 보낸다.

**(3).** (1)에 의해 $x$에서 시작하는 길이 $k$인 걸음은 $x, xs_1, xs_1s_2, \dots, xs_1 \cdots s_k$($s_1, \dots, s_k \in S$) 꼴이고, 거꾸로 이런 열은 걸음이다. 따라서 $x$와 $y$가 이어져 있는 것은 정확히 $x^{-1} y$가 $S$의 원소의 열(빈 열도 된다)의 곱일 때이다. $S$는 역원에 닫혀 있으므로 $S$의 원소와 역원으로 된 열은 $S$의 원소의 열과 같고, 이런 곱 전체의 집합은 $\langle S \rangle$이다. 곧 연결 성분은 $\{y : x^{-1} y \in \langle S \rangle\} = x \langle S \rangle$이다. 이것이 $H$와 같은 것은 정확히 $\langle S \rangle = H$일 때이다.

**(4).** $c(y^{-1} x) = c\bigl((x^{-1} y)^{-1}\bigr) = c(x^{-1} y)$이므로 $a^c$는 대칭이다. $x$를 정하면 $h$를 $xh$로 보내는 함수는 $H$에서 자신으로의 전단사이고 $c(x^{-1}(xh)) = c(h)$이다. 정의의 합에서 $y = xh$로 바꾸면 두 등식과 $a^c_x$의 값을 얻는다. $c = e_S$이면 $S$가 역원에 닫혀 있으므로 $c(h^{-1}) = c(h)$이고, $a^c(x, y)$는 $x^{-1} y \in S$일 때 $1$, 아닐 때 $0$이다. 합에는 $h \in S$인 항만 남는다.

**(5).** (i) 유한 합과 곱의 계산 법칙에서 $\mathrm{M}_a^{\mathbb{C}}$는 $\mathbb{C}$-선형이다. $\iota$가 합과 곱을 보존하므로 $\sum_y \iota(a(x, y)) \iota(f(y)) = \iota\bigl(\sum_y a(x, y) f(y)\bigr)$이다.

(ii) $u_1, \dots, u_n$을 $\mathrm{M}_a$의 크기순 고윳값 기저라 하고 $\lambda_k = \lambda^\downarrow_k(\mathrm{M}_a)$로 쓴다. 먼저 $\iota \circ u_1, \dots, \iota \circ u_n$이 $\mathbb{C}$ 위에서 일차독립임을 보인다. $\sum_{k=1}^{n} z_k (\iota \circ u_k) = 0$이면 각 $x \in V$에서의 값의 실수부와 허수부에서 $\sum_k (\operatorname{Re} z_k) u_k(x) = 0$이고 $\sum_k (\operatorname{Im} z_k) u_k(x) = 0$이다. $u_1, \dots, u_n$이 $\mathbb{R}$ 위에서 일차독립이므로 모든 $z_k$가 $0$이다. $\dim_{\mathbb{C}} \mathbb{C}^V = n$이고, (i)에 의해 $\mathrm{M}_a^{\mathbb{C}}(\iota \circ u_k) = \iota(\lambda_k)(\iota \circ u_k)$이다.

이제 $\beta_1, \dots, \beta_n$이 $\mathbb{C}^V$의 일차독립인 열이고 $\mathrm{M}_a^{\mathbb{C}} \beta_k = \eta_k \beta_k$라 하자. 길이가 차원과 같으므로 이 열은 기저이다. $z \in \mathbb{C}$이고 $\varphi = \sum_k b_k \beta_k$이면 $\mathrm{M}_a^{\mathbb{C}} \varphi - z \varphi = \sum_k b_k(\eta_k - z) \beta_k$이므로, $\mathrm{M}_a^{\mathbb{C}} \varphi = z\varphi$인 것은 정확히 $\eta_k \ne z$인 모든 $k$에서 $b_k = 0$일 때이다. 따라서 $\{\varphi : \mathrm{M}_a^{\mathbb{C}} \varphi = z \varphi\}$의 차원은 $\eta_k = z$인 $k$의 개수이다. 이 차원은 열 $\beta$를 어떻게 잡았는지와 무관하므로, 열 $\iota \circ u_1, \dots, \iota \circ u_n$과 열 $\Phi(h(1)), \dots, \Phi(h(n))$에서 센 개수가 같다. 곧 모든 $z \in \mathbb{C}$에서 $\iota(\lambda_k) = z$인 $k$의 개수는 $\theta(j) = z$인 $j \in I$의 개수와 같다. $z = \theta(j)$로 두면 뒤의 개수가 $1$ 이상이므로 $\theta(j)$는 어떤 $\iota(\lambda_k)$와 같아 실수인 복소수이다. $z = \iota(\nu)$로 두면 $\lambda_k = \nu$인 $k$의 개수가 $\operatorname{Re} \theta(j) = \nu$인 $j$의 개수와 같다.

**(6).** (i) $x \ne y$인 것은 정확히 $x^{-1} y \in H - \{e\}$일 때이고, $H - \{e\}$는 역원에 닫혀 있다. $S = \emptyset$이면 인접한 두 점이 없다.

(ii) $n \ge 3$이므로 $[1]$과 $[-1]$은 $[0]$이 아니고 서로 역원이다. $k$를 $[k]$로 보내는 함수 $\{1, \dots, n\} \to \mathbb{Z}_n$은 전단사이다. $1 \le k < l \le n$이면 $1 \le l - k \le n - 1$이므로, $[l - k]$가 $[1]$이거나 $[-1]$인 것은 정확히 $l - k = 1$이거나 $l - k = n - 1$일 때이다. 뒤의 경우는 $k = 1$, $l = n$이다. 이것은 사이클 그래프의 변 $\{k, k + 1\}$과 $\{n, 1\}$이다.

(iii) $\mathbb{Z}_2 = \{[0], [1]\}$이므로 적은 함수는 전단사이다. $S$의 원소는 자신이 역원이고 항등원이 아니다. $x$와 $y$를 보낸 두 원소의 차의 $i$번째 성분은 $[y_i - x_i]$이고, $x_i = y_i$이면 $[0]$, $x_i \ne y_i$이면 $[1]$이다. 그러므로 차가 $S$에 드는 것은 정확히 $x_i \ne y_i$인 $i$가 꼭 하나일 때이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$의 두 케일리 그래프]
$S = \{[2], [4]\}$이면 $\langle S \rangle = \{[0], [2], [4]\}$이므로 $\operatorname{Cay}(\mathbb{Z}_6, S)$의 연결 성분은 $\{[0], [2], [4]\}$와 $\{[1], [3], [5]\}$이고 저마다 삼각형입니다. $S = \{[1], [3], [5]\}$이면 짝홀이 다른 두 원소가 모두 이어지므로 완전 이분 그래프이고, $\langle S \rangle = \mathbb{Z}_6$이라 연결 그래프입니다.
:::

:::example[대칭군의 두 호환으로 만든 그래프]
$H$가 $\{1, 2, 3\}$의 치환 전체의 군이고 $S$가 호환 $(1\ 2)$와 $(2\ 3)$의 집합이면 모든 꼭짓점의 차수가 $2$입니다. 두 호환이 $H$를 생성하므로 (3)에 의해 연결 그래프이고, 이 그래프는 꼭짓점 여섯 개인 사이클 그래프와 동형입니다. $\mathbb{Z}_6$과 $S = \{[1], [-1]\}$로도 같은 모양이 나오므로, 서로 동형이 아닌 두 군이 동형인 케일리 그래프를 줄 수 있습니다.
:::

:::counterexample[오른쪽 곱은 변을 지키지 않을 수 있다]
바로 앞의 그래프에서 $\{e, (1\ 2)\}$는 변입니다. 두 끝에 오른쪽에서 $t = (2\ 3)$을 곱하면 $t$와 $(1\ 2)t$이고, $t^{-1}(1\ 2)t = (1\ 3)$은 $S$에 들지 않으므로 이 둘은 인접하지 않습니다. 오른쪽 곱이 늘 자기동형사상이 되려면 $S$가 켤레에 닫혀 있어야 합니다. 정의를 $yx^{-1} \in S$로 바꾸면 왼쪽과 오른쪽의 구실이 바뀝니다.
:::

:::counterexample[대칭이 아닌 행렬과 (5)의 (ii)]
대칭 무게가 아니면 복소숫값 고유함수의 고윳값이 실수라는 보장이 없습니다. $V = \mathbb{Z}_3$에서 $\varphi$를 $x$에서의 값이 $\varphi(x + [1])$인 함수로 보내는 사상은 $x$에서 $x + [1]$로만 가는 무게 $c = e_{\{[1]\}}$에 해당하고 $c(-h) = c(h)$가 깨집니다. $\varphi([k]) = \omega_3^k$이면 이 사상은 $\varphi$를 $\omega_3 \varphi$로 보내고, $\omega_3 = \exp(2\pi i / 3)$은 실수가 아닙니다.
:::

## 확인 질문

:::check[$|H|$가 홀수이면 $\operatorname{Cay}(H, S)$의 차수에 대하여 무엇을 알 수 있는가?]
차수는 $|S|$이고 짝수입니다. $s = s^{-1}$이고 $s \ne e$인 원소는 위수가 $2$인데 $|H|$가 홀수이면 [[lagrange-theorem|라그랑주 정리]]에 의해 그런 원소가 없습니다. 그러므로 $S$는 서로 다른 두 원소의 쌍 $\{s, s^{-1}\}$들로 나뉩니다. 악수 보조정리로도 알 수 있습니다. $|H| \cdot |S|$가 변의 개수의 $2$배이므로 짝수입니다.
:::

:::check[$\operatorname{Cay}(H, S)$의 연결 성분들은 서로 동형인가?]
그렇습니다. $x \langle S \rangle$와 $y \langle S \rangle$는 (2)의 $h = yx^{-1}$이 앞의 것을 뒤의 것으로 보내고 인접을 보존하므로, 두 유도 부분그래프는 동형입니다. 연결 성분의 개수는 $|H|$를 $|\langle S \rangle|$로 나눈 몫입니다.
:::
