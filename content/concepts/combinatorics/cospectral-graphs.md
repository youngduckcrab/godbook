---
title: 스펙트럼이 같은 그래프
title_en: Cospectral Graphs
aliases: [동스펙트럼 그래프, 슈리칸데 그래프, 스펙트럼이 정하는 성질, cospectral graphs, isospectral graphs, Shrikhande graph]
kind: definition
field: combinatorics
msc: ["05C50", "05E30"]
level: undergrad
summary: 크기순 고윳값이 모두 같은 두 그래프를 다룬다. 변의 수, 삼각형의 수, 이분 그래프인지, 정칙인지, 강한 정칙 그래프의 매개변수는 스펙트럼이 정하지만, 일반 그래프가 연결인지는 정하지 못한다. 매개변수까지 같으면서 동형이 아닌 두 강한 정칙 그래프를 준다.
requires: [real-number-arithmetic, order-properties-of-reals, graph, graph-isomorphism, spectrum-closed-walks-and-diameter, adjacency-matrix-and-walks, mantel-theorem, bipartite-graph, components-of-a-graph, strongly-regular-graph, cayley-graph, cartesian-product-of-graphs, graph-homogeneous-set, integers-modulo-n, external-direct-product, symmetric-weight-operators, ordered-eigenvalues, spectral-characterization-of-bipartite-graphs, largest-eigenvalue-and-degrees, laplacian-eigenvalues-of-a-graph, degree-and-handshake-lemma, eigenvalues-of-strongly-regular-graphs, graphs-with-three-eigenvalues, spectra-of-complete-graphs-and-complements, strongly-regular-graph-examples, hoffman-singleton-theorem, spectra-of-cycles-and-paths]
sources:
  - ref: nica-spectral-graph-theory
    loc: "Example 3.5, pp.14–15; 3절의 꼭짓점 추이적 그래프의 문단, p.19; Example 4.5, p.21, Corollary 4.9, p.22; 8절의 스펙트럼이 같은 그래프의 문단, p.47, Theorem 8.1 뒤의 문단, 식 (5), Theorem 8.3, p.48, Example 8.15, pp.51–52; 9절 가운데 Strongly regular graphs, Example 9.13 과 Example 9.14 뒤의 문단, p.55; Theorem 10.6 뒤의 문단, p.64; Exercise 10.8, p.65"
    checked: original
    note: "p.47 은 스펙트럼이 같다는 말을 정칙 그래프에만 쓰고, 이 항목은 모든 그래프에 쓴다. (2)의 (ii)와, 매개변수가 같은 두 그래프가 스펙트럼이 같으면서 동형이 아닐 수 있다는 것이 p.55 에 있다. (4)의 두 그래프는 Example 3.5 가 쌍둥이라고 부르는 것이고, 그 매개변수가 Example 4.5, 고윳값이 Example 9.13 이다. p.19 는 한 꼭짓점의 이웃들이 유도하는 그래프가 하나는 길이 3인 사이클 두 개, 다른 하나는 길이 6인 사이클이라는 것으로 둘이 동형이 아님을 보이고, 이 항목은 같은 길이 6인 사이클에서 ω 를 구한다. Exercise 10.8 은 고윳값이 −2, 1, 3 인 그래프가 페테르센 그래프임을 보이라는 것이며, 확인 질문 '페테르센 그래프와 스펙트럼이 같은 그래프는 페테르센 그래프와 동형인가?'와 닿아 있다. 확인 질문은 나오는 횟수까지 같다고 가정한다. (1)의 (i)은 식 (5), (ii)는 Theorem 8.3, (iii)의 정칙이라는 것은 p.64 의 문단에 있다. p.48 은 인접행렬의 스펙트럼으로는 일반적으로 연결인지를 알 수 없다고 적고, (3)이 그런 그래프를 준다. (3)의 고윳값은 Example 8.15 에 있다. Corollary 4.9 는 매개변수가 같고 서로 동형이 아닌 강한 정칙 그래프를 몇 개든 만든다."
  - ref: sason-strongly-regular-friendship
    loc: "Remark 2.1, p.6; Example 2.1 의 (1), p.7; Example 3.1, p.14; Example 4.1 뒤의 문단, p.18; Example 5.2, p.25"
    checked: original
    note: "Example 3.1 이 (4)의 두 그래프의 매개변수와 ω 의 값 3, 4 를 적는다. p.18 의 문단은 매개변수가 같은 강한 정칙 그래프가 스펙트럼이 같다고 적으며, (2)의 (ii)이다. 같은 말이 Remark 2.1 에도 있다. Example 2.1 의 (1)은 페테르센 그래프가 그 매개변수를 갖는 하나뿐인 그래프라고 적고, 확인 질문 '페테르센 그래프와 스펙트럼이 같은 그래프는 페테르센 그래프와 동형인가?'의 답과 같은 사실이다. Example 5.2 는 m 이 4 이상이고 8 이 아니면 m 의 삼각 그래프가 스펙트럼으로 정해진다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 완전그래프, 변이 없는 그래프는 [[graph|그래프]], 동형은 [[graph-isomorphism|그래프의 동형]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]], 닫힌 걸음과 $k$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 삼각형은 [[mantel-theorem|만텔 정리]], 이분 그래프와 완전 이분 그래프는 [[bipartite-graph|이분 그래프]], 연결 성분은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 강한 정칙 그래프는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이다. $\operatorname{Cay}(H, S)$는 [[cayley-graph|케일리 그래프]], $K_4 \mathbin{\square} K_4$는 [[cartesian-product-of-graphs|그래프의 데카르트 곱과 스펙트럼]], $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], $\mathbb{Z}_4$는 [[integers-modulo-n|법 n의 정수]], 두 군의 직곱은 [[external-direct-product|두 군의 직곱]]의 것이다.

**스펙트럼이 같은 그래프.** 두 그래프 $G$, $H$의 꼭짓점의 개수가 같은 수 $n$이고 $1 \le j \le n$인 모든 $j$에서 $\lambda^\downarrow_j(G) = \lambda^\downarrow_j(H)$일 때 $G$와 $H$는 **스펙트럼이 같다**(cospectral)고 한다. 인접 사상의 고윳값에 관한 말이고, 라플라스 사상의 고윳값에는 쓰지 않는다.

**슈리칸데 그래프.** 덧셈으로 쓰는 군 $\mathbb{Z}_4 \times \mathbb{Z}_4$와
$$
\begin{aligned}
S = \{&([1], [0]), ([3], [0]), ([0], [1]), \\
&([0], [3]), ([1], [1]), ([3], [3])\}
\end{aligned}
$$
에 대하여 $\operatorname{Cay}(\mathbb{Z}_4 \times \mathbb{Z}_4, S)$를 **슈리칸데 그래프**(Shrikhande graph)라 한다.

다음이 성립한다.

1. (스펙트럼이 정하는 것) 동형인 두 그래프는 스펙트럼이 같다. $G$와 $H$의 스펙트럼이 같으면 다음이 성립한다.
   - (i) $G$와 $H$는 변의 개수가 같고, 삼각형의 개수가 같고, $0$ 이상인 정수 $j$마다 길이 $j$인 닫힌 걸음의 개수가 같다.
   - (ii) $G$가 이분 그래프이면 $H$도 이분 그래프이다.
   - (iii) $G$가 $k$-정칙이면 $H$도 $k$-정칙이고, 두 그래프의 연결 성분의 개수가 같다.
   - (iv) $G$가 완전그래프이면 $H$도 완전그래프이고, $G$가 변이 없는 그래프이면 $H$도 변이 없는 그래프이다.
2. (강한 정칙 그래프)
   - (i) $G$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이고 $H$와 스펙트럼이 같으면, $H$도 매개변수 $(n, k, a, c)$인 강한 정칙 그래프이다.
   - (ii) 매개변수가 같은 두 강한 정칙 그래프는 스펙트럼이 같다.
3. (완전 이분 그래프와 고립된 꼭짓점) $l$, $m$, $l'$, $m'$이 자연수이고 $lm = l'm'$, $l + m \ge l' + m'$이라 하자. $G$는 양쪽의 원소가 $l$개와 $m$개인 완전 이분 그래프이고, $H$는 양쪽의 원소가 $l'$개와 $m'$개인 완전 이분 그래프에 이웃이 없는 꼭짓점 $(l + m) - (l' + m')$개를 더한 그래프라 하자. $G$와 $H$는 스펙트럼이 같다.
4. (매개변수가 같고 동형이 아닌 두 그래프) 슈리칸데 그래프와 $K_4 \mathbin{\square} K_4$는 모두 매개변수 $(16, 6, 2, 2)$인 강한 정칙 그래프이다. 따라서 스펙트럼이 같고, 고윳값은 $6$이 한 번, $2$가 여섯 번, $-2$가 아홉 번 나온다. 슈리칸데 그래프에서 $\omega$의 값은 $3$이고 $K_4 \mathbin{\square} K_4$에서는 $4$이므로 두 그래프는 동형이 아니다.
:::

:::english
Graphs, complete graphs, edgeless graphs, isomorphism, $\lambda^\downarrow_k(G)$, closed walks, $k$-regular graphs, triangles, bipartite and complete bipartite graphs, connected components, strongly regular graphs, Cayley graphs $\operatorname{Cay}(H, S)$, the Cartesian product $K_4 \mathbin{\square} K_4$, the number $\omega(G)$, the integers modulo $4$, and the direct product of two groups are as defined in the corresponding entries.

**Cospectral graphs.** Two graphs $G$ and $H$ are called **cospectral** if they have the same number $n$ of vertices and $\lambda^\downarrow_j(G) = \lambda^\downarrow_j(H)$ for all $j$ with $1 \le j \le n$. The term refers to the eigenvalues of the adjacency operator and is not used for those of the Laplacian.

**Shrikhande graph.** For the additively written group $\mathbb{Z}_4 \times \mathbb{Z}_4$ and
$$
\begin{aligned}
S = \{&([1], [0]), ([3], [0]), ([0], [1]), \\
&([0], [3]), ([1], [1]), ([3], [3])\},
\end{aligned}
$$
the graph $\operatorname{Cay}(\mathbb{Z}_4 \times \mathbb{Z}_4, S)$ is called the **Shrikhande graph**.

The following hold.

1. (What the spectrum determines) Isomorphic graphs are cospectral. If $G$ and $H$ are cospectral, then the following hold.
   - (i) $G$ and $H$ have the same number of edges, the same number of triangles, and, for each nonnegative integer $j$, the same number of closed walks of length $j$.
   - (ii) If $G$ is bipartite, then so is $H$.
   - (iii) If $G$ is $k$-regular, then so is $H$, and the two graphs have the same number of connected components.
   - (iv) If $G$ is a complete graph, then so is $H$, and if $G$ is edgeless, then so is $H$.
2. (Strongly regular graphs)
   - (i) If $G$ is strongly regular with parameters $(n, k, a, c)$ and is cospectral with $H$, then $H$ is also strongly regular with parameters $(n, k, a, c)$.
   - (ii) Two strongly regular graphs with the same parameters are cospectral.
3. (Complete bipartite graphs and isolated vertices) Let $l$, $m$, $l'$, $m'$ be natural numbers with $lm = l'm'$ and $l + m \ge l' + m'$. Let $G$ be a complete bipartite graph with sides of $l$ and $m$ elements, and let $H$ be a complete bipartite graph with sides of $l'$ and $m'$ elements together with $(l + m) - (l' + m')$ further vertices having no neighbours. Then $G$ and $H$ are cospectral.
4. (Two nonisomorphic graphs with the same parameters) The Shrikhande graph and $K_4 \mathbin{\square} K_4$ are both strongly regular with parameters $(16, 6, 2, 2)$. Hence they are cospectral, and their eigenvalues are $6$, occurring once, $2$, occurring six times, and $-2$, occurring nine times. The value of $\omega$ is $3$ for the Shrikhande graph and $4$ for $K_4 \mathbin{\square} K_4$, so the two graphs are not isomorphic.
:::

## 직관

그래프를 다 보지 않고 고윳값의 목록만 받았다고 합시다. 고윳값의 거듭제곱의 합은 닫힌 걸음의 수이므로, 걸음을 세어 알 수 있는 것은 목록에서 읽힙니다. 변의 수와 삼각형의 수가 그렇고, 홀수 길이의 닫힌 걸음이 없다는 것으로 이분 그래프인지도 읽힙니다. 정칙인지는 가장 큰 고윳값이 차수의 평균과 같은지로 읽힙니다.

읽히지 않는 것도 있습니다. (3)에서 $l = 1$, $m = 4$, $l' = m' = 2$로 두면, 연결 그래프와 연결이 아닌 그래프의 목록이 같습니다. (4)는 그보다 심합니다. 두 그래프는 차수도, 공통 이웃의 수도 어디서나 똑같습니다. 차이는 공통 이웃끼리 인접하는지에서야 드러납니다. $K_4 \mathbin{\square} K_4$에서는 한 줄의 네 꼭짓점이 서로 인접하지만, 슈리칸데 그래프에서는 한 꼭짓점의 이웃 여섯이 사이클 하나로 이어져 있어 서로 인접한 넷이 생기지 않습니다.

## 성질의 증명

:::proof
**(1).** 동형인 두 그래프의 인접 사상은 꼭짓점의 이름만 다르므로 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (6)과 [[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (ii)에 의해 크기순 고윳값이 같다. 이제 $G$와 $H$의 스펙트럼이 같고 꼭짓점이 $n$개씩이라 하자.

(i) 닫힌 걸음, 지름과 스펙트럼의 (2)에 의해 길이 $j$인 닫힌 걸음의 개수, 변의 개수의 $2$배, 삼각형의 개수의 $6$배는 모두 고윳값의 거듭제곱의 합이다.

(ii) [[spectral-characterization-of-bipartite-graphs|이분 그래프의 스펙트럼 판정]]의 (2)는 이분 그래프라는 것을 크기순 고윳값만의 조건으로 나타낸다.

(iii) $G$가 $k$-정칙이라 하고 $H$의 변의 개수를 $e$라 하자. (i)에 의해 $G$의 변도 $e$개이므로 [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (2)의 (i)에 의해 $\lambda^\downarrow_1(H) = \lambda^\downarrow_1(G) = \frac{2e}{n} = k$이다. 같은 (2)의 (i)을 $H$에 쓰면 $H$의 모든 차수가 같고 그 값은 $k$이다. 연결 성분의 개수를 보자. $G$는 $k$-정칙이므로 라플라스 사상은 $k i - \mathrm{M}_{a^G}$이고(대칭 무게가 정하는 두 사상의 (2)의 (ii)), 그 핵은 $\operatorname{Ker}(\mathrm{M}_{a^G} - k i)$이다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (1)에 의해 $G$의 연결 성분의 개수는 이 핵의 차원이고, 크기순 고윳값의 (2)의 (i)에 의해 $\lambda^\downarrow_j(G) = k$인 $j$의 개수이다. $H$에서도 같다.

(iv) $G$가 완전그래프이면 변이 $\frac{n(n - 1)}{2}$개이므로 (i)에 의해 $H$의 변도 그만큼이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $H$는 완전그래프이다. 변이 없는 경우는 (i)에서 바로 나온다.

**(2).** (ii) [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 (3)이 매개변수로 크기순 고윳값을 모두 적는다.

(i) (1)의 (iii)에 의해 $H$는 $k$-정칙이고, $H$가 연결 그래프인 것은 정확히 $G$가 연결 그래프일 때이다. $G$가 연결 그래프이면 [[graphs-with-three-eigenvalues|고윳값이 세 개인 정칙 그래프]]의 (1)에 의해 $G$, 따라서 $H$의 서로 다른 고윳값은 셋이고 $H$는 강한 정칙 그래프이다. 그 항목의 (2)에 의해 $G$와 $H$의 매개변수는 같은 세 고윳값에서 같은 식으로 나오므로 서로 같다. $G$가 연결 그래프가 아니면 그 항목의 (3)에 의해 두 그래프의 서로 다른 고윳값은 둘이고 $H$도 강한 정칙 그래프이다. 이때 두 그래프의 연결 성분은 모두 원소가 $k + 1$개인 완전그래프이므로, 강한 정칙 그래프의 (4)의 (iii)과 (5)에 의해 두 그래프의 매개변수는 모두 $(n, k, k - 1, 0)$이다.

**(3).** [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (3)의 (i)에 의해 $G$의 고윳값은 $\sqrt{lm}$과 $-\sqrt{lm}$이 한 번씩, $0$이 $l + m - 2$번 나온다. 그 항목의 (4)를 $H$의 연결 성분에 쓴다. 이웃이 없는 꼭짓점 하나로 된 성분의 고윳값은 $0$ 하나이므로, $H$의 고윳값은 $\sqrt{l'm'}$과 $-\sqrt{l'm'}$이 한 번씩, $0$이
$$
\begin{aligned}
&(l' + m' - 2) \\
&\quad + (l + m) - (l' + m') \\
&= l + m - 2
\end{aligned}
$$
번 나온다. $lm = l'm'$이므로 두 목록은 같다.

**(4).** $K_4 \mathbin{\square} K_4$의 매개변수와 고윳값, $\omega = 4$는 [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (3)에서 $m = 4$인 경우이다.

$G$가 슈리칸데 그래프라 하고 군의 원소를 $ij = ([i], [j])$로 줄여 쓰자. $S = \{10, 30, 01, 03, 11, 33\}$은 $00$을 품지 않고 $-10 = 30$, $-01 = 03$, $-11 = 33$이므로 케일리 그래프가 정해지고 모든 차수는 $6$이다. 꼭짓점 $x \ne y$의 공통 이웃 $z$는 $s = z - x$, $t = y - z$가 모두 $S$의 원소인 것이다($S = -S$). 그러므로 공통 이웃의 개수는 $s + t = y - x$인 $(s, t) \in S \times S$의 개수이다. 순서쌍 $36$개 가운데 $t = -s$인 $6$개의 합은 $00$이다. $t = s$인 $6$개의 합은 $20$, $02$, $22$가 두 번씩이다. 나머지 $24$개는 순서를 무시한 $12$쌍이고 그 합은 다음과 같다.
$$
\begin{aligned}
&10 + 01 = 11, && 10 + 03 = 13, \\
&10 + 11 = 21, && 10 + 33 = 03, \\
&30 + 01 = 31, && 30 + 03 = 33, \\
&30 + 11 = 01, && 30 + 33 = 23, \\
&01 + 11 = 12, && 01 + 33 = 30, \\
&03 + 11 = 10, && 03 + 33 = 32
\end{aligned}
$$
오른쪽의 $12$개는 서로 다르고 $00$, $20$, $02$, $22$를 뺀 원소 전체이다. 그러므로 $00$이 아닌 모든 원소는 $S \times S$의 순서쌍 정확히 $2$개의 합이고, $G$는 매개변수 $(16, 6, 2, 2)$인 강한 정칙 그래프이다. (2)의 (ii)에 의해 두 그래프는 스펙트럼이 같다.

$00$의 이웃 집합은 $S$이다. $S$의 원소를 $10$, $11$, $01$, $30$, $33$, $03$의 차례로 늘어놓으면 이웃한 두 항의 차(마지막과 처음도 이웃한 것으로 본다)는 $01$, $30$, $33$, $03$, $10$, $11$로 모두 $S$에 든다. $00$과 $S$의 원소 하나는 인접하므로 공통 이웃이 정확히 $2$개이고, 따라서 $S$의 원소는 저마다 $S$ 안에서 이 차례의 바로 앞과 바로 뒤의 둘하고만 인접한다. 여섯 항을 돌아가며 늘어놓았을 때 바로 앞의 것과 바로 뒤의 것은 이웃한 두 항이 아니므로 인접하지 않는다. 그러므로 $S$ 안에 서로 인접한 세 꼭짓점은 없고, $00$을 원소로 갖는 서로 인접한 꼭짓점의 집합은 원소가 $3$개 이하이다. [[cayley-graph|케일리 그래프]]의 (2)에 의해 어느 꼭짓점이든 $00$으로 보내는 $G$에서 $G$로의 동형사상이 있으므로 $\omega(G) \le 3$이고, $\{00, 10, 11\}$이 서로 인접하므로 $\omega(G) = 3$이다. 동형인 두 그래프의 $\omega$는 같으므로(동질 부분집합과 ω(G), α(G)의 (4)의 (i)) 두 그래프는 동형이 아니다.
:::

## 예시와 반례

:::example[스펙트럼만 보고 알아내는 꼭짓점 다섯의 사이클]
그래프 $H$의 크기순 고윳값이 $2$, $\frac{\sqrt{5} - 1}{2}$ 두 번, $-\frac{\sqrt{5} + 1}{2}$ 두 번이라 합시다. 꼭짓점 $5$개인 사이클 그래프와 스펙트럼이 같으므로 (2)의 (i)에 의해 $H$는 매개변수 $(5, 2, 0, 1)$인 강한 정칙 그래프입니다. [[hoffman-singleton-theorem|호프만–싱글턴 정리]]의 (1)과 (4)의 (i)에 의해 $H$는 꼭짓점 $5$개인 사이클 그래프와 동형입니다. 스펙트럼이 그래프를 하나로 정하는 경우입니다.
:::

:::example[꼭짓점 일곱의 두 그래프]
(3)에서 $l = 1$, $m = 6$, $l' = 2$, $m' = 3$으로 두면 $6 = 2 \cdot 3$이고 $7 \ge 5$입니다. 한 꼭짓점과 나머지 여섯을 이은 그래프와, $K_{2,3}$에 이웃이 없는 꼭짓점 두 개를 더한 그래프의 고윳값은 모두 $\sqrt{6}$, $0$ 다섯 번, $-\sqrt{6}$입니다. 가장 큰 차수는 $6$과 $3$이고 연결 성분은 $1$개와 $3$개입니다. 스펙트럼은 가장 큰 차수도 정하지 못합니다.
:::

:::counterexample[변의 수와 삼각형의 수가 같은 것으로는 모자라는 두 그래프]
꼭짓점 $4$개인 경로 그래프와, 한 꼭짓점을 나머지 셋과 이은 그래프는 꼭짓점이 $4$개, 변이 $3$개이고 삼각형이 없으며 둘 다 이분 그래프입니다. 그러나 뒤의 것의 가장 큰 고윳값은 $\sqrt{3}$이고, 앞의 것은 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (3)에 의해 $2\cos\frac{\pi}{5}$입니다. $\cos\frac{\pi}{5} = -\cos\frac{4\pi}{5}$이므로 그 항목의 (6)에 의해 이 값은 $\frac{\sqrt{5} + 1}{2}$이고, 제곱하면 $\frac{3 + \sqrt{5}}{2} < 3$입니다. 그래서 두 그래프의 스펙트럼은 다릅니다.
:::

## 확인 질문

:::check[페테르센 그래프와 스펙트럼이 같은 그래프는 페테르센 그래프와 동형인가?]
그렇습니다. [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 (2)의 (i)과 이 항목의 (2)의 (i)에 의해 매개변수가 $(10, 3, 0, 1)$인 강한 정칙 그래프이고, [[hoffman-singleton-theorem|호프만–싱글턴 정리]]의 (1), (4)의 (ii)에 의해 그런 그래프는 페테르센 그래프와 동형입니다.
:::

:::check[두 그래프의 스펙트럼이 같으면 여그래프의 스펙트럼도 같은가?]
정칙 그래프에서는 그렇습니다. (1)의 (iii)과 [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (5)의 (iii)에 의해 여그래프의 고윳값이 차수와 스펙트럼으로 정해지기 때문입니다. 정칙이 아니면 그렇지 않을 수 있습니다. (3)에서 $l = 1$, $m = 4$, $l' = m' = 2$로 둔 두 그래프의 여그래프를 보면, 앞의 것은 이웃이 없는 꼭짓점 하나와 $K_4$라 삼각형이 $4$개입니다. 뒤의 것은 이웃이 없던 꼭짓점이 나머지 넷과 이어지고 그 넷 사이에 변이 $2$개 있어 삼각형이 $2$개입니다. (1)의 (i)에 의해 여그래프의 스펙트럼은 다릅니다.
:::
