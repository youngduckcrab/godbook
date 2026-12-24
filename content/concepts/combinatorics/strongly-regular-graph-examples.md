---
title: 강한 정칙 그래프의 예
title_en: Examples of Strongly Regular Graphs
aliases: [페테르센 그래프, 룩 그래프, 삼각 그래프, 오각형 그래프, Petersen graph, rook's graph, triangular graph, pentagon graph]
kind: proposition
field: combinatorics
msc: ["05E30", "05C50", "05C45"]
level: undergrad
summary: 꼭짓점 다섯의 사이클, 페테르센 그래프, 룩 그래프, 삼각 그래프, 양쪽의 크기가 같은 완전 이분 그래프가 강한 정칙임을 보이고 매개변수와 고윳값을 구한다. 꼭짓점 다섯의 사이클이 자신의 여그래프와 동형이라는 것과, 페테르센 그래프에 해밀턴 사이클이 없다는 것을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, graph, graph-isomorphism, graph-homogeneous-set, graph-coloring, girth, hamiltonian-cycle, number-of-subsets-of-given-size, bipartite-graph, cartesian-product-of-graphs, spanning-tree-count-examples, strongly-regular-graph, spectra-of-complete-graphs-and-complements, spectrum-closed-walks-and-diameter, degree-and-handshake-lemma, eigenvalues-of-strongly-regular-graphs, hoffman-ratio-bound, cycle-in-a-graph, subgraph, symmetric-weight-operators, ordered-eigenvalues, spectra-of-cycles-and-paths, periodicity-of-trigonometric-functions, cosine-and-sine, square-root-exists, weyl-inequalities-for-eigenvalues]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "1절 Notions, pp.4–6; 2절의 두 표, pp.9–10; Example 3.8, pp.15–16; Example 4.1–4.4, pp.20–21; 8절 Example 8.15, pp.51–52; Example 9.14, p.55; Example 11.15 와 그 표, pp.80–81"
    checked: original
    note: "Example 4.1–4.4 가 차례로 이 항목의 (2), (1), (5), (3)의 그래프를 강한 정칙이라고 적는다. 페테르센 그래프의 정의는 p.5, 두 완전그래프의 곱을 체스의 룩의 움직임으로 읽는 말은 p.6 의 것이다. p.9 와 p.10 의 표에 페테르센 그래프의 채색수 3, 안정집합의 크기 4, 안둘레 5 가 있다. Example 9.14 가 (2)의 고윳값이다. Example 4.2 는 강한 정칙인 사이클이 꼭짓점이 넷이거나 다섯인 것뿐이라고 적고, 확인 질문 '꼭짓점이 $n \\ge 6$개인 사이클 그래프는 강한 정칙 그래프인가?'와 같은 내용이다. Example 4.4 는 두 그래프의 곱 가운데 강한 정칙인 것이 룩 그래프뿐이라고 적고, 반례 '크기가 다른 두 완전그래프의 곱'이 그 가운데 한 경우이다. Example 11.15 는 페테르센 그래프에 해밀턴 사이클이 없다는 것을, 변을 지울 때 고윳값이 움직이는 범위의 정리로 k = 6 과 k = 7 에서 어긋남을 보여 증명한다. (2)의 (iv)는 k = 7 에서 바일 부등식을 바로 쓴다. Example 3.8 은 정팔면체 그래프를 케일리 그래프로 나타내고, 꼭짓점 여섯의 4-정칙 그래프가 그것뿐이라고 적는다. 예시 '삼각 그래프 가운데 가장 작은 것'의 그래프이다. Example 8.15 에서 양쪽의 크기가 같은 경우가 (5)의 고윳값이다."
  - ref: sason-strongly-regular-friendship
    loc: "Example 2.1 의 (1), p.7; Example 3.1, p.14; Example 3.2, p.15; Example 5.2, p.25"
    checked: original
    note: "Example 2.1 의 (1)이 페테르센 그래프의 매개변수와 α = 4, ω = 2, χ = 3 이고, 이 매개변수를 갖는 그래프가 이것뿐이라고도 적는다. Example 5.2 가 삼각 그래프의 매개변수이고 이 항목의 (4)이다. 출처는 삼각 그래프를 완전그래프의 선 그래프로 정하고, 이 항목은 같은 그래프를 원소가 둘인 부분집합으로 적는다. Example 3.1 은 K₄ 두 개의 곱의 매개변수와 α, ω, χ 가 모두 4 라는 것을 적고, (3)에서 m = 4 인 경우이다. Example 3.2 도 삼각 그래프의 매개변수이다."
  - ref: lavi-sason-shannon-capacity
    loc: "Example 2.1, p.5; Example 2.2, p.17"
    checked: original
    note: "Example 2.1 은 꼭짓점 다섯의 사이클이 자신의 여그래프와 동형이라고 적고, 이 항목의 (1)의 (iii)이다. Example 2.2 는 페테르센 그래프의 α 가 4 라고 적는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.6.3. Kneser graphs, Example 2.6.4, pp. 30–31; Example 2.14.3 의 풀이의 그래프 H, p. 66; 2.14.3절의 끝, p. 71; Example 6.1.6, p. 295; Example 8.6.4 와 8.6.5, p. 355"
    checked: original
    note: "Example 2.6.4 가 (2)의 정의와 같은 정의이다. p.71 은 페테르센 그래프에 해밀턴 사이클이 없지만, 꼭짓점을 지운 뒤의 연결 성분의 개수로 하는 필요조건은 만족한다고 적는다. Example 8.6.5 는 (2)에서 모든 차수가 3 이라는 것의 일반형이다. p.66 은 해밀턴 경로 하나를 적고 해밀턴 사이클은 없다고 하며, 그 까닭은 밖의 글에 돌린다. 예시 '페테르센 그래프의 해밀턴 경로'와 같은 사실이다. Example 6.1.6 은 색 셋으로 칠할 수 있다고 하고 색칠은 독자에게 맡긴다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.1 The Basics, Exercises 5.1 의 1, p.95; 5.3 Hamilton Cycles and Paths, Exercises 5.3 의 3, p.103"
    checked: original
    note: "Exercises 5.3 의 3 은 페테르센 그래프에 해밀턴 사이클이 있는지와 해밀턴 경로가 있는지를 묻는다. (2)의 (iv)와 예시 '페테르센 그래프의 해밀턴 경로'가 그 답이다. Exercises 5.1 의 1 은 꼭짓점이 5개이고 자신의 여그래프와 동형인 그래프를 찾으라는 문제이고, (1)의 (iii)이 답의 하나이다."
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, 소절 Hamilton Paths 의 예 (source/sec_gt-paths.ptx:483–552); 2.5 Coloring, Additional Exercises 3번 (source/exercises/gt-coloring.ptx:40–119)"
    checked: original
    note: "앞의 예는 페테르센 그래프의 해밀턴 경로를 그림으로 보이고, 예시 '페테르센 그래프의 해밀턴 경로'와 같은 사실이다. 뒤의 연습문제의 다섯째 그래프가 페테르센 그래프이고 답이 채색수 3 이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Eulerian and Hamiltonian Graphs, source/s_graphs_eulerham.ptx:248–254; 활동지 Hamiltonian or Not? 의 Proof the Petersen Graph is not hamiltonian, source/worksheets/graphs.ptx:320–343"
    checked: original
    note: "앞의 문단은 페테르센 그래프에 해밀턴 사이클이 없다고 증명 없이 적는다. 활동지의 증명은 해밀턴 사이클에 들지 않은 변 다섯을 사이클의 현으로 보고, 어떻게 놓여도 길이가 3 이나 4 인 사이클이 생긴다는 것을 보인다. (2)의 (iv)의 다른 증명이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 이웃 집합 $\Gamma_G(x)$, 완전그래프 $K_m$은 [[graph|그래프]], 그래프의 동형은 [[graph-isomorphism|그래프의 동형]], 여그래프 $\overline{G}$와 $\omega(G)$, $\alpha(G)$, 안정집합은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 안둘레는 [[girth|그래프의 안둘레]], 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이다. 원소가 둘인 부분집합 전체의 집합 $\mathscr{P}_2(X)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], 완전 이분 그래프 $K_{m,m}$은 [[bipartite-graph|이분 그래프]], 데카르트 곱 $\mathbin{\square}$는 [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]], 꼭짓점 $n$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이다. 강한 정칙 그래프와 그 매개변수는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이고, 크기순 고윳값에서 어떤 수가 $r$번 나온다는 말은 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 뜻이다. $G$의 고윳값은 인접 사상 $\mathrm{M}_{a^G}$의 고윳값이고, $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

**페테르센 그래프.** 꼭짓점 집합이 $\mathscr{P}_2(\{1, 2, 3, 4, 5\})$이고, 두 꼭짓점이 정확히 서로소일 때 인접한 그래프를 **페테르센 그래프**(Petersen graph)라 한다.

**룩 그래프.** $m \ge 2$가 정수일 때 $K_m \mathbin{\square} K_m$을 **룩 그래프**(rook's graph)라 한다. 꼭짓점은 $1 \le x, x' \le m$인 순서쌍 $(x, x')$이고, 서로 다른 두 꼭짓점은 정확히 첫째 성분이나 둘째 성분이 같을 때 인접한다.

**삼각 그래프.** $m \ge 4$가 정수일 때, 꼭짓점 집합이 $\mathscr{P}_2(\{1, \dots, m\})$이고 서로 다른 두 꼭짓점이 정확히 원소 하나를 나누어 가질 때 인접한 그래프를 $m$의 **삼각 그래프**(triangular graph)라 한다.

다음이 성립한다.

1. (꼭짓점 다섯의 사이클) $G$가 꼭짓점 $5$개인 사이클 그래프라 하자.
   - (i) $G$는 매개변수 $(5, 2, 0, 1)$인 강한 정칙 그래프이다. 고윳값은 $2$가 한 번, $\frac{-1 + \sqrt{5}}{2}$가 두 번, $\frac{-1 - \sqrt{5}}{2}$가 두 번 나온다.
   - (ii) $\omega(G) = \alpha(G) = 2$이고 $\chi(G) = 3$이다.
   - (iii) $1, 2, 3, 4, 5$를 차례로 $1, 3, 5, 2, 4$로 보내는 함수는 $G$에서 $\overline{G}$로의 동형사상이다. 따라서 $G \cong \overline{G}$이다.
2. (페테르센 그래프) $G$가 페테르센 그래프라 하자.
   - (i) $G$는 매개변수 $(10, 3, 0, 1)$인 강한 정칙 그래프이다. 고윳값은 $3$이 한 번, $1$이 다섯 번, $-2$가 네 번 나온다.
   - (ii) $\omega(G) = 2$, $\alpha(G) = 4$, $\chi(G) = 3$이다. $1$을 원소로 갖는 네 꼭짓점의 집합은 안정집합이다.
   - (iii) $G$에는 사이클이 있고 안둘레는 $5$이다.
   - (iv) $G$에는 해밀턴 사이클이 없다.
3. (룩 그래프) $m \ge 2$이고 $G = K_m \mathbin{\square} K_m$이면, $G$는 매개변수
   $$
   (m^2,\ 2(m - 1),\ m - 2,\ 2)
   $$
   인 강한 정칙 그래프이다. 고윳값은 $2(m - 1)$이 한 번, $m - 2$가 $2(m - 1)$번, $-2$가 $(m - 1)^2$번 나온다. $\omega(G) = \alpha(G) = \chi(G) = m$이다.
4. (삼각 그래프) $m \ge 4$이고 $G$가 $m$의 삼각 그래프이면, $G$는 매개변수
   $$
   \begin{aligned}
   \Bigl(&\frac{m(m - 1)}{2},\ 2(m - 2), \\
   &\ m - 2,\ 4\Bigr)
   \end{aligned}
   $$
   인 강한 정칙 그래프이다. 고윳값은 $2(m - 2)$가 한 번, $m - 4$가 $m - 1$번, $-2$가 $\frac{m(m - 3)}{2}$번 나온다. $5$의 삼각 그래프는 페테르센 그래프의 여그래프이다.
5. (완전 이분 그래프) $m \ge 2$이면 $K_{m,m}$은 매개변수 $(2m, m, 0, m)$인 강한 정칙 그래프이다. 고윳값은 $m$이 한 번, $0$이 $2m - 2$번, $-m$이 한 번 나온다.
:::

:::english
Graphs, neighbourhoods, complete graphs, isomorphism, the complement $\overline{G}$, the numbers $\omega(G)$ and $\alpha(G)$, stable sets, the chromatic number $\chi(G)$, girth, and Hamiltonian cycles are as defined in the corresponding entries, as are the set $\mathscr{P}_2(X)$ of two-element subsets, the complete bipartite graph $K_{m,m}$, the Cartesian product $\mathbin{\square}$, and the cycle graph on $n$ vertices. Strongly regular graphs and their parameters are those of "Strongly Regular Graphs", and the phrase "occurs $r$ times" among the ordered eigenvalues is that of "Spectra of Complete Graphs and Complements". The eigenvalues of $G$ are the eigenvalues of its adjacency operator $\mathrm{M}_{a^G}$, and $\lambda^\downarrow_k(G)$ is as in "Closed Walks, Diameter, and the Spectrum".

**The Petersen graph.** The graph with vertex set $\mathscr{P}_2(\{1, 2, 3, 4, 5\})$ in which two vertices are adjacent if and only if they are disjoint is called the **Petersen graph**.

**Rook's graphs.** For an integer $m \ge 2$, the graph $K_m \mathbin{\square} K_m$ is called a **rook's graph**. Its vertices are the ordered pairs $(x, x')$ with $1 \le x, x' \le m$, and two distinct vertices are adjacent if and only if their first components or their second components agree.

**Triangular graphs.** For an integer $m \ge 4$, the graph with vertex set $\mathscr{P}_2(\{1, \dots, m\})$ in which two distinct vertices are adjacent if and only if they share one element is called the **triangular graph** of $m$.

The following hold.

1. (The cycle on five vertices) Let $G$ be the cycle graph on $5$ vertices.
   - (i) $G$ is strongly regular with parameters $(5, 2, 0, 1)$. Its eigenvalues are $2$, occurring once, $\frac{-1 + \sqrt{5}}{2}$, occurring twice, and $\frac{-1 - \sqrt{5}}{2}$, occurring twice.
   - (ii) $\omega(G) = \alpha(G) = 2$ and $\chi(G) = 3$.
   - (iii) The function sending $1, 2, 3, 4, 5$ to $1, 3, 5, 2, 4$, respectively, is an isomorphism from $G$ to $\overline{G}$. Hence $G \cong \overline{G}$.
2. (The Petersen graph) Let $G$ be the Petersen graph.
   - (i) $G$ is strongly regular with parameters $(10, 3, 0, 1)$. Its eigenvalues are $3$, occurring once, $1$, occurring five times, and $-2$, occurring four times.
   - (ii) $\omega(G) = 2$, $\alpha(G) = 4$ and $\chi(G) = 3$. The set of the four vertices having $1$ as an element is a stable set.
   - (iii) $G$ has a cycle, and its girth is $5$.
   - (iv) $G$ has no Hamiltonian cycle.
3. (Rook's graphs) If $m \ge 2$ and $G = K_m \mathbin{\square} K_m$, then $G$ is strongly regular with parameters $(m^2,\ 2(m - 1),\ m - 2,\ 2)$. Its eigenvalues are $2(m - 1)$, occurring once, $m - 2$, occurring $2(m - 1)$ times, and $-2$, occurring $(m - 1)^2$ times. Moreover $\omega(G) = \alpha(G) = \chi(G) = m$.
4. (Triangular graphs) If $m \ge 4$ and $G$ is the triangular graph of $m$, then $G$ is strongly regular with parameters $\bigl(\frac{m(m - 1)}{2},\ 2(m - 2),\ m - 2,\ 4\bigr)$. Its eigenvalues are $2(m - 2)$, occurring once, $m - 4$, occurring $m - 1$ times, and $-2$, occurring $\frac{m(m - 3)}{2}$ times. The triangular graph of $5$ is the complement of the Petersen graph.
5. (Complete bipartite graphs) If $m \ge 2$, then $K_{m,m}$ is strongly regular with parameters $(2m, m, 0, m)$. Its eigenvalues are $m$, occurring once, $0$, occurring $2m - 2$ times, and $-m$, occurring once.
:::

## 직관

[[strongly-regular-graph|강한 정칙 그래프]]의 정의는 까다로워 보이지만, 대칭이 많은 방법으로 그래프를 만들면 저절로 만족되는 일이 잦습니다. 페테르센 그래프에서 두 꼭짓점 사이의 관계는 "같다", "서로소이다", "원소 하나를 나누어 갖는다"의 세 가지뿐이고, 다섯 원소의 이름을 바꾸면 같은 관계에 있는 어느 두 쌍도 서로 옮겨집니다. 그러니 공통 이웃의 수는 관계만으로 정해집니다. 룩 그래프도 비슷합니다. 체스의 룩은 가로줄이나 세로줄을 따라 움직이고, 한 번에 갈 수 없는 두 칸 사이에는 꺾는 자리가 늘 둘 있습니다.

매개변수를 알면 고윳값은 [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 식으로 나옵니다. 룩 그래프와 삼각 그래프에서 가장 작은 고윳값이 $m$과 상관없이 $-2$라는 것이 눈에 띕니다.

페테르센 그래프에 해밀턴 사이클이 없다는 것은 경우를 나누어 따져도 보일 수 있지만, 여기서는 고윳값을 씁니다. 해밀턴 사이클이 있다면 그 변 열 개를 빼고 남는 다섯 변은 꼭짓점을 둘씩 짝짓습니다. 짝짓기 하나가 고윳값을 움직이는 폭은 $1$을 넘지 못합니다. 페테르센 그래프의 고윳값 $-2$는 네 번이나 나오므로 사이클의 고윳값 가운데 $-1$ 이하인 것이 넷은 있어야 하는데, 꼭짓점 열 개인 사이클에는 그런 고윳값이 셋뿐입니다.

## 증명

:::idea
매개변수는 두 꼭짓점의 관계마다 공통 이웃을 적어 센다. 고윳값과 그 겹침은 강한 정칙 그래프의 고윳값의 (1)과 (3)에서 나온다. (2)의 (iv)는 해밀턴 사이클의 변을 뺀 나머지가 $1$-정칙 그래프라는 것과 바일 부등식을 쓴다.
:::

:::hint
$\{i, j\}$와 $\{i, l\}$에 모두 이웃한 꼭짓점을, $i$를 품는 것과 품지 않는 것으로 나누어 세어 보십시오.
:::

:::hint
$1$-정칙 그래프의 인접 사상을 두 번 하면 무엇이 됩니까? 그러면 고윳값의 절댓값은 얼마입니까?
:::

:::proof
강한 정칙 그래프의 조건 (i)의 $k \le n - 2$는, $k$-정칙 그래프에서 어떤 꼭짓점과 다르고 인접하지 않은 꼭짓점이 있다는 것과 같다. $m$이 자연수이면 $\mathscr{P}_2(\{1, \dots, m\})$은 $K_m$의 변 집합이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 원소를 $\frac{m(m - 1)}{2}$개 갖는다.

**(1).** (i) $G$의 이웃 집합은
$$
\begin{gathered}
\Gamma_G(1) = \{2, 5\}, \quad \Gamma_G(2) = \{1, 3\}, \\
\Gamma_G(3) = \{2, 4\}, \quad \Gamma_G(4) = \{3, 5\}, \\
\Gamma_G(5) = \{1, 4\}
\end{gathered}
$$
이다. 인접한 두 꼭짓점의 쌍 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$에서 이웃 집합의 교집합은 모두 공집합이다. 나머지 쌍 $\{1, 3\}$, $\{1, 4\}$, $\{2, 4\}$, $\{2, 5\}$, $\{3, 5\}$에서 교집합은 차례로 $\{2\}$, $\{5\}$, $\{3\}$, $\{1\}$, $\{4\}$이다. 그러므로 매개변수가 $(5, 2, 0, 1)$이다. [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 기호로 $D = 1 + 4 = 5$, $N = 4 - 4 = 0$이므로 그 항목의 (4)의 (ii)와 (3)에 의해 고윳값은 $2$가 한 번, $\frac{-1 + \sqrt{5}}{2}$와 $\frac{-1 - \sqrt{5}}{2}$가 $m_r = m_s = 2$번씩 나온다.

(iii) 적힌 함수를 $f$라 하면 $f$는 전단사이고, 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$의 상은 차례로 $\{1, 3\}$, $\{3, 5\}$, $\{5, 2\}$, $\{2, 4\}$, $\{4, 1\}$이다. 이것은 위에서 적은 인접하지 않은 다섯 쌍이고, 곧 $\overline{G}$의 변 전체이다. 두 그래프의 변이 다섯 개씩이므로 그래프의 동형의 (2)에 의해 $f$는 $G$에서 $\overline{G}$로의 동형사상이다.

(ii) $G$에 변이 있으므로 $\omega(G) \ge 2$이고, 인접한 두 꼭짓점의 공통 이웃이 없으므로 서로 인접한 꼭짓점 셋은 없다. 그러므로 $\omega(G) = 2$이다. 동질 부분집합과 ω(G), α(G)의 (3)과 (4)의 (i), 그리고 (iii)에 의해 $\alpha(G) = \omega(\overline{G}) = \omega(G) = 2$이다. 같은 항목의 (5)에 의해 $5 \le 2\chi(G)$이므로 $\chi(G) \ge 3$이다. $1, 2, 3, 4, 5$에 차례로 색 $1, 2, 1, 2, 3$을 주면 올바른 $3$-색칠이므로 $\chi(G) = 3$이다.

**(2).** (i) 꼭짓점은 $\frac{5 \cdot 4}{2} = 10$개이다. $e$가 꼭짓점이면 $\{1, \dots, 5\} - e$는 원소가 셋이고, $e$의 이웃은 이 집합의 원소가 둘인 부분집합 $\frac{3 \cdot 2}{2} = 3$개이다. $e$와 $e'$이 서로소이면 둘 모두와 서로소인 집합은 원소가 하나인 $\{1, \dots, 5\} - (e \cup e')$에 들어야 하므로 공통 이웃이 없다. $e \ne e'$이고 서로소가 아니면 $e \cup e'$은 원소가 셋이고, 공통 이웃은 나머지 두 원소로 된 집합 하나이다. $3 \le 10 - 2$이므로 매개변수가 $(10, 3, 0, 1)$이다. $D = 1 + 8 = 9$, $N = 6 - 9 = -3$이므로 $r = 1$, $s = -2$이고 $m_r = \frac{1}{2}(9 + 1) = 5$, $m_s = \frac{1}{2}(9 - 1) = 4$이다.

(ii) $G$에 변이 있고 인접한 두 꼭짓점의 공통 이웃이 없으므로 (1)의 (ii)에서처럼 $\omega(G) = 2$이다. $1$을 원소로 갖는 꼭짓점은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{1, 5\}$의 넷이고 어느 둘도 서로소가 아니므로 안정집합이다. 가장 작은 고윳값이 $-2$이므로 [[hoffman-ratio-bound|호프만의 안정집합 한계]]의 (3)의 (ii)에 의해
$$
\alpha(G) \le \frac{2}{3 + 2} \cdot 10 = 4
$$
이다. 그러므로 $\alpha(G) = 4$이다. $10 \le \chi(G) \cdot 4$이므로 $\chi(G) \ge 3$이다. $1$을 품는 꼭짓점에 색 $1$, $1$을 품지 않고 $2$를 품는 꼭짓점에 색 $2$, 나머지에 색 $3$을 준다. 앞의 두 색에서는 같은 색의 두 꼭짓점이 원소를 나누어 갖는다. 색 $3$인 꼭짓점은 $\{3, 4, 5\}$의 원소가 둘인 부분집합이고, 원소가 셋인 집합의 그런 두 부분집합은 서로소일 수 없다. 그러므로 이 색칠은 올바르고 $\chi(G) = 3$이다.

(iii) 길이가 $3$인 사이클의 세 꼭짓점은 서로 인접하므로 $\omega(G) = 2$에 의해 그런 사이클은 없다. $w$가 길이 $4$인 사이클이면 $w(0) \ne w(2)$이고 $w(1) \ne w(3)$이며, $w(1)$과 $w(3)$은 모두 $w(0)$과 $w(2)$의 공통 이웃이다. 이것은 서로 다른 두 꼭짓점의 공통 이웃이 많아야 하나라는 것에 어긋난다. $\{1, 2\}$, $\{3, 4\}$, $\{1, 5\}$, $\{2, 3\}$, $\{4, 5\}$, $\{1, 2\}$를 차례로 값으로 갖는 걸음은 길이 $5$인 사이클이다. 그러므로 안둘레는 $5$이다.

(iv) $G = (V, E)$에 해밀턴 사이클 $w$가 있다고 가정하자. 해밀턴 사이클과 해밀턴 경로의 (2)에 의해 $w$의 길이는 $10$이다. $w$가 지나는 변 전체의 집합을 $F$라 하고 $H = (V, F)$, $H' = (V, E - F)$라 하자. [[cycle-in-a-graph|그래프의 사이클]]의 (1)과 (2)에 의해 $|F| = 10$이고 $H$의 모든 꼭짓점의 차수는 $2$이다. 부분그래프의 변을 지울 때의 차수([[subgraph|부분그래프]]의 (5)의 (i))에 의해 $H'$의 모든 꼭짓점의 차수는 $3 - 2 = 1$이다.

$1 \le j \le 10$인 $j$를 $w(j)$로 보내는 함수는 $\{1, \dots, 10\}$에서 $V$로의 전단사이다($w(10) = w(0)$이다). 이 함수는 꼭짓점 $10$개인 사이클 그래프의 변 $\{j, j + 1\}$과 $\{10, 1\}$을 $w$가 지나는 변으로 보내고, 두 그래프의 변의 개수는 $10$으로 같다. 그래프의 동형의 (2)에 의해 $H$는 꼭짓점 $10$개인 사이클 그래프와 동형이고, 동형인 두 그래프의 크기순 고윳값은 같다([[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (6)과 [[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (ii)). [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (1)의 (ii)에서 $j = 3$으로 두면
$$
\begin{aligned}
\lambda^\downarrow_7(H) &= 2\cos\Bigl(\frac{3\pi}{5}\Bigr) \\
&= -2\cos\Bigl(\frac{2\pi}{5}\Bigr) \\
&= -\frac{\sqrt{5} - 1}{2}
\end{aligned}
$$
이다. 둘째 등식은 $\frac{3\pi}{5} = -\frac{2\pi}{5} + \pi$와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2), [[cosine-and-sine|코사인과 사인]]의 (3)에서 나오고, 셋째 등식은 사이클 그래프와 경로 그래프의 스펙트럼의 (6)의 $\alpha$의 값이다. $5 < 9$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{5} < 3$이고, 따라서 $\lambda^\downarrow_7(H) > -1$이다.

한편 $T = \mathrm{M}_{a^{H'}}$이라 하자. $H'$에서 $x \in V$의 하나뿐인 이웃을 $x'$이라 하면 $(x')' = x$이고 모든 $f \in \mathbb{R}^V$에서 $Tf(x) = f(x')$이다. 그러므로 $T(Tf) = f$이고, $Tf = \mu f$, $f \ne 0$이면 $\mu^2 = 1$이다. $T$의 고윳값은 모두 $1$이나 $-1$이다. 따라서 크기순 고윳값의 (4)의 (ii)에 의해 $\lambda^\downarrow_1(-T) = -\lambda^\uparrow_1(T) \le 1$이다. $E$는 서로소인 $F$와 $E - F$의 합집합이므로 $a^G = a^H + a^{H'}$이고, 대칭 무게가 정하는 두 사상의 (7)에 의해 $\mathrm{M}_{a^H} = \mathrm{M}_{a^G} + (-T)$이다. (i)에 의해 $\lambda^\downarrow_7(G) = -2$이므로 [[weyl-inequalities-for-eigenvalues|고윳값의 바일 부등식]]의 (2)의 (i)에 의해
$$
\begin{aligned}
\lambda^\downarrow_7(H) &\le \lambda^\downarrow_7(G) + \lambda^\downarrow_1(-T) \\
&\le -2 + 1 = -1
\end{aligned}
$$
이다. 이것은 $\lambda^\downarrow_7(H) > -1$에 어긋난다.

**(3).** 꼭짓점은 $m^2$개이고, 데카르트 곱의 (1)에 의해 모든 차수는 $2(m - 1)$이다. $(1, 1)$과 $(2, 2)$는 서로 다르고 인접하지 않는다. 인접한 두 꼭짓점이 둘째 성분을 나누어 갖는다고 하고 $(x, x')$, $(y, x')$이라 쓰자($x \ne y$). $(z, z')$이 둘의 공통 이웃이고 $z' \ne x'$이면 $z = x$이고 $z = y$여야 하므로 모순이다. 그러므로 $z' = x'$이고, 공통 이웃은 $z \ne x, y$인 $(z, x')$ 전체로 $m - 2$개이다. 첫째 성분을 나누어 가질 때도 두 성분을 바꾸어 같다. 서로 다르고 인접하지 않은 두 꼭짓점 $(x, x')$, $(y, y')$에서는 $x \ne y$이고 $x' \ne y'$이다. $(z, z')$이 공통 이웃이면 $z = x$이거나 $z' = x'$이고, 또 $z = y$이거나 $z' = y'$이므로 $(z, z')$은 $(x, y')$이거나 $(y, x')$이고, 이 둘은 서로 다르고 둘 다 공통 이웃이다. 그러므로 매개변수가 적힌 것과 같다.

완전그래프와 여그래프의 스펙트럼의 (2)의 (i)에 의해 $K_m$의 고윳값은 $m - 1$이 한 번, $-1$이 $m - 1$번 나온다. 데카르트 곱의 (3)의 (iii)에 의해 $G$의 크기순 고윳값은 이런 두 수의 합 $m^2$개를 늘어놓은 것이다. $(m - 1) + (m - 1)$이 한 번, $(m - 1) + (-1) = m - 2$가 $2(m - 1)$번, $-2$가 $(m - 1)^2$번이고, $m \ge 2$이므로 이 세 수는 서로 다르다.

둘째 성분이 $1$인 꼭짓점 $m$개는 서로 인접하므로 $\omega(G) \ge m$이다. $(x, x')$에 $x + x'$을 $m$으로 나눈 나머지에 $1$을 더한 색을 준다. 인접한 두 꼭짓점의 성분의 합의 차는 $0$이 아니고 절댓값이 $m$보다 작으므로 색이 다르다. 그러므로 $\chi(G) \le m$이고, $\omega(G) \le \chi(G)$이므로 $\omega(G) = \chi(G) = m$이다. 안정집합의 서로 다른 두 꼭짓점은 첫째 성분이 다르므로 $\alpha(G) \le m$이고, $1 \le x \le m$인 $(x, x)$ 전체는 안정집합이므로 $\alpha(G) = m$이다.

**(4).** 꼭짓점은 $n = \frac{m(m - 1)}{2}$개이다. $e = \{i, j\}$의 이웃은 $h \notin e$인 $h$에 대한 $\{i, h\}$와 $\{j, h\}$이고 모두 서로 다르므로 $2(m - 2)$개이다. $m \ge 4$이므로 $e$와 서로소인 꼭짓점이 있다. 인접한 두 꼭짓점을 $\{i, j\}$, $\{i, l\}$이라 하자($i$, $j$, $l$은 서로 다르다). 공통 이웃 가운데 $i$를 품는 것은 $h \ne i, j, l$인 $\{i, h\}$ 전체로 $m - 3$개이고, $i$를 품지 않는 것은 $j$와 $l$을 모두 품어야 하므로 $\{j, l\}$ 하나이다. 모두 $m - 2$개이다. 서로 다르고 인접하지 않은 두 꼭짓점은 서로소인 $\{i, j\}$, $\{h, l\}$이고, 공통 이웃은 둘에서 원소를 하나씩 뽑은 $\{i, h\}$, $\{i, l\}$, $\{j, h\}$, $\{j, l\}$의 넷이다. 그러므로 매개변수가 적힌 것과 같다.

강한 정칙 그래프의 고윳값의 기호로 $r + s = (m - 2) - 4 = m - 6$이고 $rs = 4 - 2(m - 2) = -2(m - 4)$이다. $m - 4$와 $-2$는 합과 곱이 이 값인 두 수이고 $m - 4 > -2$이므로 $r = m - 4$, $s = -2$이다. $m_r + m_s = n - 1 = \frac{(m - 2)(m + 1)}{2}$이고
$$
2(m - 2) + (m - 4)m_r - 2m_s = 0
$$
이다. 첫 식의 두 배를 둘째 식에 더하면
$$
\begin{aligned}
(m - 2)m_r &= (m - 2)(m + 1) \\
&\quad - 2(m - 2) \\
&= (m - 2)(m - 1)
\end{aligned}
$$
이므로 $m_r = m - 1$이고
$$
\begin{aligned}
m_s &= \frac{m^2 - m - 2}{2} - (m - 1) \\
&= \frac{m(m - 3)}{2}
\end{aligned}
$$
이다. $m \ge 4$이므로 $2(m - 2) > m - 4$이고 세 고윳값은 서로 다르다.

$m = 5$이면 서로 다른 두 꼭짓점이 원소 하나를 나누어 갖는 것은 정확히 서로소가 아닐 때이므로, $5$의 삼각 그래프의 변은 정확히 페테르센 그래프의 변이 아닌 쌍이다.

**(5).** $K_{m,m}$은 꼭짓점이 $2m$개이고 이분 그래프의 (5)의 (ii)에 의해 $m$-정칙이다. 같은 쪽의 서로 다른 두 꼭짓점이 있고($m \ge 2$) 이들은 인접하지 않으며, 공통 이웃은 다른 쪽의 $m$개 전체이다. 인접한 두 꼭짓점은 서로 다른 쪽에 있고 이웃 집합이 서로소이므로 공통 이웃이 없다. 고윳값은 완전그래프와 여그래프의 스펙트럼의 (3)의 (i)이다.
:::

## 예시와 반례

:::example[삼각 그래프 가운데 가장 작은 것]
$m = 4$이면 매개변수는 $(6, 4, 2, 4)$이고, 고윳값은 $4$가 한 번, $0$이 세 번, $-2$가 두 번 나옵니다. 합은 $4 - 4 = 0$입니다. 꼭짓점 여섯 개는 $\{1, 2\}$와 $\{3, 4\}$, $\{1, 3\}$과 $\{2, 4\}$, $\{1, 4\}$와 $\{2, 3\}$으로 짝지어지고, 짝이 아닌 두 꼭짓점은 모두 인접합니다. 정팔면체의 꼭짓점과 모서리를 옮긴 그래프입니다.
:::

:::example[두 가지로 나타나는 네 꼭짓점의 그래프]
$m = 2$인 룩 그래프의 매개변수는 $(4, 2, 0, 2)$이고, (5)에서 $m = 2$로 둔 $K_{2,2}$의 매개변수도 $(4, 2, 0, 2)$입니다. 룩 그래프의 $(1, 1)$, $(2, 2)$를 $1$, $2$로, $(1, 2)$, $(2, 1)$을 $3$, $4$로 보내면 $K_{2,2}$로의 동형사상이 됩니다. (3)의 고윳값 $2$, $0$ 두 번, $-2$와 (5)의 고윳값도 같습니다.
:::

:::example[페테르센 그래프의 해밀턴 경로]
$ij$로 $\{i, j\}$를 줄여 쓰면
$$
\begin{aligned}
&12,\ 34,\ 15,\ 23,\ 45, \\
&13,\ 24,\ 35,\ 14,\ 25
\end{aligned}
$$
는 이웃한 두 항이 늘 서로소이고 열 꼭짓점을 한 번씩 지나므로 해밀턴 경로입니다. 끝의 $25$와 처음의 $12$는 $2$를 나누어 가져서 사이클로 이어지지 않고, (2)의 (iv)에 의해 다른 해밀턴 경로를 골라도 그렇습니다. 꼭짓점 하나를 지우면 달라집니다. $45$를 지운 그래프에는 $12, 34, 15, 23, 14, 25, 13, 24, 35, 12$라는 해밀턴 사이클이 있습니다.
:::

:::counterexample[크기가 다른 두 완전그래프의 곱]
$K_2 \mathbin{\square} K_3$은 꼭짓점이 여섯이고 모든 차수가 $1 + 2 = 3$입니다. 인접한 $(1, 1)$과 $(2, 1)$은 공통 이웃이 없고, 인접한 $(1, 1)$과 $(1, 2)$는 $(1, 3)$을 공통 이웃으로 갖습니다. 그래서 강한 정칙 그래프가 아닙니다. 두 인수의 크기가 같을 때에는 두 방향의 변이 서로 구별되지 않아 이런 일이 없습니다.
:::

## 확인 질문

:::check[페테르센 그래프의 여그래프에서 $-2$는 고윳값으로 몇 번 나오는가?]
여그래프는 $5$의 삼각 그래프이므로 (4)에서 $\frac{5 \cdot 2}{2} = 5$번입니다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (5)의 (iii)으로도 확인할 수 있습니다. 페테르센 그래프에서 $1$이 다섯 번 나오고 $-1 - 1 = -2$입니다.
:::

:::check[꼭짓점이 $n \ge 6$개인 사이클 그래프는 강한 정칙 그래프인가?]
아닙니다. $1$과 $3$은 인접하지 않고 $2$를 공통 이웃으로 갖습니다. $1$의 이웃은 $2$와 $n$이고 $4$의 이웃은 $3$과 $5$인데 $n \ge 6$이라 겹치지 않습니다. 그래서 $1$과 $4$는 인접하지 않으면서 공통 이웃이 없습니다.
:::
