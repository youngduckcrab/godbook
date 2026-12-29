---
title: 채색다항식
title_en: The Chromatic Polynomial
aliases: [채색다항식, 그래프의 채색다항식, chromatic polynomial]
kind: definition
field: combinatorics
msc: ["05C31", "05C15", "05B35"]
level: undergrad
summary: 변의 집합의 부분집합마다 부호와 연결 성분의 개수를 적어 더한 다항식이 그래프의 채색다항식이다. 자연수 k 를 넣은 값이 올바른 k-색칠의 개수이고, 그래프 매트로이드의 특성다항식에 부정원의 거듭제곱을 곱한 것과 같다. 여기서 계수의 부호와 채색수와의 관계, 변 하나를 지우고 두 끝을 합치는 점화식을 얻는다.
requires: [graph, subgraph, components-of-a-graph, graph-isomorphism, graph-coloring, bipartite-graph, graphic-matroid, characteristic-polynomial-of-a-matroid, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, prime-power-divisors, sum-over-a-finite-set-in-an-abelian-group, finite-set, prime-number, well-ordering-principle, number-of-functions, inclusion-exclusion-principle, factor-theorem-for-polynomials, integral-domain, signs-of-the-mobius-function, loops-and-parallel-elements, bounds-for-chromatic-number]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.5 Theorem 6.5.1 p.308, Lemma 6.5.3 p.309, Lemma 6.5.7 p.310–311, 증명 p.312–313, Definition 6.5.9 p.314; 6.5 Exercise 6.10 p.317; 6.8 Theorem 6.8.2 p.319"
    checked: original
    note: "Theorem 6.5.1 이 같은 합으로 정한 다항식이고 (1)의 (i)이다. 부분집합의 변마다 두 끝의 색이 같은 색칠을 세는 것(Lemma 6.5.7)이 여기의 증명과 같다. 이 책은 부호의 합을 직접 바꾸어 더하고, 여기서는 포함배제의 원리를 인용한다. 이 책의 그래프는 다중그래프이다. Theorem 6.8.2 는 계수의 부호가 번갈아 바뀐다는 것 등을 적고 (3)과 겹친다. Exercise 6.10 은 일차항의 계수가 홀수인 것이 연결된 이분 그래프인 것과 같다는 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.9 The Chromatic Polynomial, p.124–125 (Theorem 5.9.3 과 Exercises 5.9 의 1–4, p.125)"
    checked: original
    note: "색칠의 개수를 세는 함수로 정하고, 변 하나를 지운 그래프와 두 끝을 합친 그래프의 색칠을 견주어 그것이 다항식임을 보인다. (6)의 증명의 생각이 이것이다. 이 항목은 다항식을 먼저 정하고 (6)을 정리로 증명한다. 연습문제 1–4 가 최고차계수, 연결 성분마다의 곱, 상수항과 일차항의 계수, 변의 개수에 관한 것으로 (3), (5), (1)의 (ii)와 겹친다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "3 Theorem 3.1, Definition 3.2, Theorem 3.4, p.20; 8.2 Example 8.18, p.82"
    checked: original
    note: "색칠의 개수를 값으로 갖는 단 하나의 다항식으로 정하고, 여기서 정의로 삼은 합을 정리로 적는다. (1)에 해당한다. Example 8.18 은 (2)의 식이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.7.2 Graphs, p.123; 6.3.3 Theorem 6.3.5, p.99"
    checked: original
    note: "채색다항식이 그래프 매트로이드의 터트 다항식에서 나온다는 것을 적는다. (2)는 같은 관계를 특성다항식으로 쓴 것이다. Theorem 6.3.5 는 채색다항식이 그래프에서 얻는 초평면 배치의 특성다항식과 같다는 것이고, 색칠을 유한체 위의 점으로 세어 증명한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "7.1 p.25–26, Proposition 7.1 p.26"
    checked: original
    note: "Proposition 7.1 이 (2)이다. 삭제와 축약의 점화식으로 증명한다고 적고, 여기서는 두 합을 항마다 견준다. p.25 는 색칠을 세어 삭제와 축약의 식을 설명하며 (6)의 증명과 같은 생각이다. 출처는 변과 두 끝을 한 꼭짓점으로 줄인 그래프로 적고, (6)의 합친 그래프는 겹친 변을 하나로 본 것이다."
  - ref: ardila-geometry-of-geometries
    loc: "3 Enumerative invariants, p.4 (Graphs)"
    checked: original
    note: "연결 그래프에서 매트로이드의 특성다항식에 변수를 한 번 곱한 것이 채색다항식이라고 증명 없이 적는다. (2)에서 연결 성분이 하나인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]], $G - e$와 생성 부분그래프는 [[subgraph|부분그래프]], 이어져 있다와 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 동형인 그래프는 [[graph-isomorphism|그래프의 동형]], 올바른 $k$-색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]], 특성다항식 $\operatorname{Ch}_M$은 [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 것이다. 다항식환 $\mathbb{Z}[X]$와 계수는 [[polynomial-ring|다항식환]], 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 정수 $k$를 대입한 값 $f(k)$는 [[evaluation-homomorphism|대입 준동형]]의 것이고, 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $G = (V, E)$는 그래프이다.

**채색다항식.** $F \subseteq E$이면 $(V, F)$는 $G$의 생성 부분그래프이고 $|\mathcal{C}_{(V, F)}| \ge 1$이다. $\mathbb{Z}[X]$의 원소
$$
\operatorname{Chr}_G = \sum_{F \subseteq E} (-1)^{|F|} X^{|\mathcal{C}_{(V, F)}|}
$$
를 $G$의 **채색다항식**(chromatic polynomial)이라 한다. 합은 $\mathscr{P}(E)$ 위의 합이다.

**합친 그래프.** $e = \{x, y\} \in E$라 하자. $w : V \to V - \{y\}$를 $w(y) = x$이고 $v \ne y$이면 $w(v) = v$인 함수라 하고
$$
\begin{aligned}
&V' = V - \{y\}, \\
&E' = \{w(f) : f \in E - \{e\}\}
\end{aligned}
$$
라 하자. $w(f)$는 상이다. $(V', E')$은 그래프이고, 이것을 $G$에서 **$y$를 $x$에 합친 그래프**라 한다.

다음이 성립한다.

1. (색칠의 개수)
   - (i) $k$가 자연수이면 $\operatorname{Chr}_G(k)$는 $G$의 올바른 $k$-색칠의 개수이다.
   - (ii) $\operatorname{Chr}_G(0) = 0$이다.
   - (iii) $f \in \mathbb{Z}[X]$이고 모든 자연수 $k$에서 $f(k)$가 $G$의 올바른 $k$-색칠의 개수이면 $f = \operatorname{Chr}_G$이다.
2. (특성다항식과의 관계) $\operatorname{Chr}_G = X^{|\mathcal{C}_G|} \operatorname{Ch}_{M(G)}$이다.
3. (계수) $\operatorname{Chr}_G$는 차수가 $|V|$인 모닉 다항식이고, $X^{|V| - 1}$의 계수는 $-|E|$이다. $0$ 이상인 정수 $i$에 대하여 $X^i$의 계수를 $c_i$라 하면, $|\mathcal{C}_G| \le i \le |V|$일 때 $(-1)^{|V| - i} c_i > 0$이고 그 밖의 $i$에서는 $c_i = 0$이다.
4. (채색수) 자연수 $k$에 대하여 $\operatorname{Chr}_G(k) \ne 0$인 것은 정확히 $k \ge \chi(G)$일 때이다. 따라서 $\chi(G)$는 $\operatorname{Chr}_G(k) \ne 0$인 가장 작은 자연수 $k$이다. 특히 $G$가 이분 그래프인 것은 정확히 $\operatorname{Chr}_G(2) \ne 0$일 때이다.
5. (서로소인 합집합과 동형) $G_1 = (V_1, E_1)$과 $G_2 = (V_2, E_2)$가 $V_1 \cap V_2 = \emptyset$인 그래프이고 $H = (V_1 \cup V_2, E_1 \cup E_2)$이면 $\operatorname{Chr}_H = \operatorname{Chr}_{G_1} \operatorname{Chr}_{G_2}$이다. 동형인 두 그래프의 채색다항식은 같다.
6. (변을 지우기와 합치기) $e = \{x, y\} \in E$이고 $G'$이 $G$에서 $y$를 $x$에 합친 그래프이면
   $$
   \operatorname{Chr}_G = \operatorname{Chr}_{G - e} - \operatorname{Chr}_{G'}
   $$
   이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, $G - e$ and spanning subgraphs as in the entry on subgraphs, being joined and the set $\mathcal{C}_G$ of all connected components as in the entry on connected graphs and components, isomorphic graphs as in the entry on graph isomorphisms, proper $k$-colorings and the chromatic number $\chi(G)$ as in the entry on vertex colorings, and bipartite graphs as in their entry. The graphic matroid $M(G)$ is as in its entry, and the characteristic polynomial $\operatorname{Ch}_M$ as in the entry on the characteristic polynomial of a matroid. The polynomial ring $\mathbb{Z}[X]$ and coefficients are as in the entry on polynomial rings, degrees and monic polynomials as in the entry on the degree of a polynomial, the value $f(k)$ at an integer $k$ as in the entry on evaluation homomorphisms, integer powers as in the entry on divisors of prime powers, and sums over finite sets as in the entry on sums over a finite set with values in an abelian group. Write $|A|$ for the number of elements of a finite set $A$. Below, $G = (V, E)$ is a graph.

**The chromatic polynomial.** If $F \subseteq E$, then $(V, F)$ is a spanning subgraph of $G$ and $|\mathcal{C}_{(V, F)}| \ge 1$. The element
$$
\operatorname{Chr}_G = \sum_{F \subseteq E} (-1)^{|F|} X^{|\mathcal{C}_{(V, F)}|}
$$
of $\mathbb{Z}[X]$ is called the **chromatic polynomial** of $G$. The sum is over $\mathscr{P}(E)$.

**The merged graph.** Let $e = \{x, y\} \in E$. Let $w : V \to V - \{y\}$ be the function with $w(y) = x$ and $w(v) = v$ for $v \ne y$, and let
$$
\begin{aligned}
&V' = V - \{y\}, \\
&E' = \{w(f) : f \in E - \{e\}\}.
\end{aligned}
$$
Here $w(f)$ is an image. $(V', E')$ is a graph, and it is called the **graph obtained from $G$ by merging $y$ into $x$**.

The following hold.

1. (The number of colorings)
   - (i) If $k$ is a natural number, then $\operatorname{Chr}_G(k)$ is the number of proper $k$-colorings of $G$.
   - (ii) $\operatorname{Chr}_G(0) = 0$.
   - (iii) If $f \in \mathbb{Z}[X]$ and $f(k)$ is the number of proper $k$-colorings of $G$ for every natural number $k$, then $f = \operatorname{Chr}_G$.
2. (Relation to the characteristic polynomial) $\operatorname{Chr}_G = X^{|\mathcal{C}_G|} \operatorname{Ch}_{M(G)}$.
3. (Coefficients) $\operatorname{Chr}_G$ is a monic polynomial of degree $|V|$, and the coefficient of $X^{|V| - 1}$ is $-|E|$. For an integer $i$ that is at least $0$, let $c_i$ be the coefficient of $X^i$; then $(-1)^{|V| - i} c_i > 0$ if $|\mathcal{C}_G| \le i \le |V|$, and $c_i = 0$ for the other $i$.
4. (The chromatic number) For a natural number $k$, $\operatorname{Chr}_G(k) \ne 0$ if and only if $k \ge \chi(G)$. Hence $\chi(G)$ is the least natural number $k$ with $\operatorname{Chr}_G(k) \ne 0$. In particular, $G$ is bipartite if and only if $\operatorname{Chr}_G(2) \ne 0$.
5. (Disjoint unions and isomorphisms) If $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are graphs with $V_1 \cap V_2 = \emptyset$ and $H = (V_1 \cup V_2, E_1 \cup E_2)$, then $\operatorname{Chr}_H = \operatorname{Chr}_{G_1} \operatorname{Chr}_{G_2}$. Isomorphic graphs have the same chromatic polynomial.
6. (Deleting an edge and merging) If $e = \{x, y\} \in E$ and $G'$ is the graph obtained from $G$ by merging $y$ into $x$, then
   $$
   \operatorname{Chr}_G = \operatorname{Chr}_{G - e} - \operatorname{Chr}_{G'}.
   $$

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

색이 $k$개 있을 때 그래프를 올바르게 칠하는 방법이 몇 가지인지 세는 문제입니다. 색을 아무렇게나 칠하는 방법에서 시작해, 어떤 변의 두 끝이 같은 색인 것을 빼고, 두 변에서 그런 것을 다시 더하는 식으로 포함배제를 합니다. 변의 모임 $F$의 모든 변에서 두 끝이 같은 색이라는 조건은 $F$로 이어진 꼭짓점들이 모두 같은 색이라는 조건이므로, 그런 색칠은 이어진 덩어리마다 색을 하나씩 정하는 것이고 $k^{|\mathcal{C}_{(V, F)}|}$개입니다. 이 합에서 $k$ 자리에 $X$를 놓은 것이 정의의 다항식입니다.

처음부터 색칠의 개수로 정의하지 않은 까닭은, 개수를 세는 함수가 다항식이라는 것이 저절로 보이지 않기 때문입니다. 합으로 정의하면 다항식인 것은 분명하고, 개수를 센다는 것이 정리가 됩니다.

또 (2)를 보면 채색다항식은 거의 매트로이드만의 것입니다. 그래프에 대해 더 아는 것은 연결 성분의 개수뿐이고, 그것은 $X$를 몇 번 곱하는지에만 나타납니다.

## 증명

:::idea
(1)은 변마다 "두 끝의 색이 같은 색칠"의 집합을 놓고 포함배제를 쓴다. (2)는 그래프 매트로이드의 랭크 공식을 지수에 넣는 것이다. (3)은 (2)와 특성다항식의 부호에서 나온다. (5)와 (6)은 색칠의 개수를 세고 (1)의 (iii)으로 다항식의 등식으로 옮긴다.
:::

:::hint
$F$의 모든 변에서 두 끝의 색이 같은 $k$-색칠은 $\mathcal{C}_{(V, F)}$에서 $\{1, \dots, k\}$로의 함수와 어떻게 짝지어집니까?
:::

:::hint
$G - e$의 올바른 $k$-색칠 $c$를 $c(x) \ne c(y)$인 것과 $c(x) = c(y)$인 것으로 나누어 보십시오.
:::

:::proof
**합친 그래프.** $x \in V'$이므로 $V'$은 공집합이 아니다. $f \in E - \{e\}$라 하자. $f$의 서로 다른 두 원소의 $w$에서의 값이 같으려면 두 원소가 $x$와 $y$이어야 하고 그러면 $f = e$이다. 따라서 $w(f)$는 원소를 $2$개 갖고, $(V', E')$은 그래프이다.

**(1)의 증명.** (i): $n = |E|$라 하고 전단사 $h : \{1, \dots, n\} \to E$를 잡는다. $k$-색칠 전체의 집합을 $S$라 하고, $1 \le i \le n$이고 $h(i) = \{u, v\}$일 때 $A_i = \{c \in S : c(u) = c(v)\}$라 하자. 올바른 색칠은 어느 $A_i$에도 속하지 않는 색칠이다. $J \subseteq \{1, \dots, n\}$이고 $F = h(J)$라 하자. 모든 $j \in J$에서 $A_j$에 속하는 색칠은 모든 $\{u, v\} \in F$에서 $c(u) = c(v)$인 색칠이다. 이런 $c$는 $(V, F)$의 걸음을 따라 값이 변하지 않으므로 $(V, F)$의 연결 성분마다 상수이고, 거꾸로 연결 성분마다 상수이면 변의 두 끝은 한 연결 성분에 속하므로 이 조건을 만족한다. 연결 성분마다 상수인 색칠은 $\mathcal{C}_{(V, F)}$에서 $\{1, \dots, k\}$로의 함수와 하나씩 짝지어지므로 $k^{|\mathcal{C}_{(V, F)}|}$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). [[inclusion-exclusion-principle|포함배제 원리]]의 (3)의 (i)에 의해 올바른 $k$-색칠의 개수는
$$
\begin{aligned}
&\sum_{J \subseteq \{1, \dots, n\}} (-1)^{|J|}\, k^{|\mathcal{C}_{(V, h(J))}|} \\
&\quad = \sum_{F \subseteq E} (-1)^{|F|}\, k^{|\mathcal{C}_{(V, F)}|}
\end{aligned}
$$
이다. 등식은 $J$를 $h(J)$로 보내는 것이 전단사이고 $|h(J)| = |J|$이기 때문이다. 정수를 실수로 보고 더한 것과 정수에서 더한 것은 같다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (ii)와 (5)의 (i)). $k$를 대입하는 것은 환 준동형이므로([[evaluation-homomorphism|대입 준동형]]의 (2)) 오른쪽은 $\operatorname{Chr}_G(k)$이다.

(ii): 모든 $F$에서 $|\mathcal{C}_{(V, F)}| \ge 1$이므로 각 항에 $0$을 대입한 값이 $0$이다.

(iii): 정수 $m \ge 0$을 $f$와 $\operatorname{Chr}_G$가 각각 $0$이거나 차수가 $m$ 이하이도록 잡는다. 두 다항식은 $1, 2, \dots, m + 1$에서 값이 같으므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)에 의해 같다. $\mathbb{Z}$는 [[integral-domain|정역]]이다.

**(2)의 증명.** $F \subseteq E$이면 그래프 매트로이드의 (1)에 의해
$$
\begin{aligned}
&r_{M(G)}(E) - r_{M(G)}(F) \\
&\quad = |\mathcal{C}_{(V, F)}| - |\mathcal{C}_G|
\end{aligned}
$$
이다. 따라서 $\operatorname{Ch}_{M(G)}$의 $F$의 항에 $X^{|\mathcal{C}_G|}$를 곱하면 $\operatorname{Chr}_G$의 $F$의 항이다.

**(3)의 증명.** $r = r(M(G)) = |V| - |\mathcal{C}_G|$라 하자. $M(G)$는 단순하므로(그래프 매트로이드의 (2)의 (iii)) 고리가 없다. $\operatorname{Ch}_{M(G)}$는 차수가 $r$인 모닉 다항식이고, $0 \le j \le r$에서 $X^{r - j}$의 계수에 $(-1)^j$를 곱하면 양수이다([[signs-of-the-mobius-function|기하 순서격자의 뫼비우스 함수의 부호]]의 (2)). (2)에 의해 $\operatorname{Chr}_G$에서 이 계수는 $X^{|V| - j}$의 계수이고, $i = |V| - j$로 두면 $|\mathcal{C}_G| \le i \le |V|$이고 $j = |V| - i$이다. 그 밖의 계수는 $0$이다.

$X^{|V| - 1}$이 나오는 항은 $|\mathcal{C}_{(V, F)}| = |V| - 1$, 곧 $r_{M(G)}(F) = 1$인 $F$의 항이다. $F$가 이러하고 $f \in F$이면, $M(G)$가 단순하므로 $\{f\}$는 랭크가 $1$인 플랫이고([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (4)), $g \in F$이면 $r_{M(G)}(\{f, g\}) = 1$이므로 $g \in \{f\}$이다. 따라서 $F = \{f\}$이다. 거꾸로 변이 하나인 $F$의 랭크는 $1$이다. 이런 $F$는 $|E|$개이고 부호는 모두 $-1$이다.

**(4)의 증명.** (1)의 (i)에 의해 $\operatorname{Chr}_G(k) \ne 0$인 것은 $G$의 올바른 $k$-색칠이 있는 것이고, 꼭짓점 색칠과 채색수의 (2)에 의해 이것은 $k \ge \chi(G)$인 것이다. $k = 2$이면 [[bounds-for-chromatic-number|채색수의 어림]]의 (4)의 (i)에 의해 $G$가 이분 그래프인 것과 같다.

**(5)의 증명.** $k$가 자연수라 하자. $H$의 변은 모두 $V_1$이나 $V_2$ 가운데 하나에 들어 있으므로, $H$의 $k$-색칠 $c$가 올바른 것은 $c|_{V_1}$과 $c|_{V_2}$가 각각 $G_1$과 $G_2$의 올바른 색칠인 것이다. $c$에 두 제한의 쌍을 대응시키는 것은 전단사이므로 $H$의 올바른 $k$-색칠의 개수는 $\operatorname{Chr}_{G_1}(k) \operatorname{Chr}_{G_2}(k)$이다. 이것은 곱 $\operatorname{Chr}_{G_1} \operatorname{Chr}_{G_2}$의 $k$에서의 값이므로 (1)의 (iii)에 의해 등식이 성립한다. $g$가 $G$에서 $G''$으로의 동형사상이면 $c$에 $c \circ g$를 대응시키는 것은 두 그래프의 올바른 $k$-색칠 사이의 전단사이다(꼭짓점 색칠과 채색수의 (4)를 $g$와 그 역함수에 쓴다). 따라서 (1)의 (iii)에 의해 채색다항식이 같다.

**(6)의 증명.** $k$가 자연수라 하자. $G - e$의 올바른 $k$-색칠 $c$ 가운데 $c(x) \ne c(y)$인 것은 정확히 $G$의 올바른 $k$-색칠이다. $c(x) = c(y)$인 것과 $G'$의 올바른 $k$-색칠이 하나씩 짝지어지는 것을 보인다. $c' : V' \to \{1, \dots, k\}$에 $c' \circ w$를 대응시키는 것은 $c(x) = c(y)$인 $k$-색칠 $c$ 전체로의 전단사이고, 그 역은 $c$를 $V'$으로 제한하는 것이다. $f = \{u, v\} \in E - \{e\}$이면 $w(f) = \{w(u), w(v)\}$이므로, $c' \circ w$의 값이 $f$의 두 끝에서 다른 것은 $c'$의 값이 $w(f)$의 두 끝에서 다른 것이다. $E'$은 이런 $w(f)$ 전체이므로 $c' \circ w$가 $G - e$의 올바른 색칠인 것은 정확히 $c'$이 $G'$의 올바른 색칠일 때이다. 그러므로
$$
\begin{aligned}
&\operatorname{Chr}_{G - e}(k) \\
&\quad = \operatorname{Chr}_G(k) + \operatorname{Chr}_{G'}(k)
\end{aligned}
$$
이고, (1)의 (iii)에 의해 $\operatorname{Chr}_G = \operatorname{Chr}_{G - e} - \operatorname{Chr}_{G'}$이다.
:::

## 예시와 반례

:::example[변이 하나인 그래프]
꼭짓점이 $1$, $2$이고 변이 $\{1, 2\}$ 하나이면 부분집합은 $\emptyset$과 $E$이고 연결 성분은 각각 $2$개와 $1$개입니다. 채색다항식은 $X^2 - X = X(X - 1)$입니다. 첫 꼭짓점의 색은 $k$가지, 둘째 꼭짓점의 색은 나머지 $k - 1$가지라는 것과 맞습니다. $1$을 넣으면 $0$이고 $2$를 넣으면 $2$이므로 채색수는 $2$입니다.
:::

:::counterexample[합친 그래프의 매트로이드는 축약과 다를 수 있다]
삼각형의 그래프 $K_3$에서 $e = \{1, 2\}$를 골라 $2$를 $1$에 합치면, 나머지 두 변 $\{1, 3\}$과 $\{2, 3\}$이 모두 $\{1, 3\}$이 되어 변이 하나인 그래프가 됩니다. 한편 $M(K_3)/\{e\}$는 바탕 집합의 원소가 둘이고 그 둘이 평행한 매트로이드입니다. 이 사이트의 그래프에는 겹친 변이 없어서 이런 차이가 생깁니다. 그래도 두 매트로이드의 특성다항식은 모두 $X - 1$로 같습니다.
:::

:::counterexample[채색수가 같아도 채색다항식은 다르다]
꼭짓점이 $1$, $2$, $3$인 두 그래프 가운데 변이 $\{1, 2\}$ 하나인 것과 변이 $\{1, 2\}$, $\{2, 3\}$인 것은 채색수가 모두 $2$입니다. $X^2$의 계수가 각각 $-1$과 $-2$이므로 채색다항식은 다릅니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 그래프의 채색다항식은?]
$X$입니다. 변이 없으므로 $F = \emptyset$의 항 하나뿐이고 연결 성분이 하나입니다. 색이 $k$개이면 칠하는 방법이 $k$가지라는 것과 맞습니다.
:::

:::check[채색다항식에서 그래프의 연결 성분의 개수를 어떻게 읽는가?]
계수가 $0$이 아닌 가장 작은 지수입니다. (3)에 의해 $X^i$의 계수는 $i$가 $|\mathcal{C}_G|$ 이상 $|V|$ 이하일 때만 $0$이 아닙니다. 차수에서 꼭짓점의 개수를, $X^{|V| - 1}$의 계수에서 변의 개수도 읽을 수 있습니다.
:::
