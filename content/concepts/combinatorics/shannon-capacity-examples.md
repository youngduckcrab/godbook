---
title: 섀넌 용량의 예와 5-사이클
title_en: Examples of Shannon Capacity and the 5-Cycle
aliases: [5-사이클의 섀넌 용량, 오각형의 섀넌 용량, 페일리 그래프의 섀넌 용량, 사이클 그래프의 섀넌 용량, 여그래프와 동형인 그래프의 섀넌 용량, Shannon capacity of the pentagon, Shannon capacity of self-complementary graphs]
kind: theorem
field: combinatorics
msc: ["05C50", "05C69", "94A15"]
level: undergrad
summary: 여그래프와 동형인 강한 정칙 그래프의 섀넌 용량이 꼭짓점 개수의 제곱근임을 증명하고, 5-사이클의 섀넌 용량이 √5라는 것과 페일리 그래프의 섀넌 용량을 얻는다. 페테르센 그래프, 룩 그래프, 초입방체, 짝수 사이클에서는 안정집합의 크기가 곧 섀넌 용량임을 보이고, 홀수 사이클에서는 위아래의 어림을 적는다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, cosine-and-sine, definition-of-pi, integers-modulo-n, squares-in-a-finite-field, graph, graph-isomorphism, graph-homogeneous-set, graph-coloring, bipartite-graph, number-of-subsets-of-given-size, spanning-tree-count-examples, adjacency-matrix-and-walks, spectrum-closed-walks-and-diameter, spectra-of-cycles-and-paths, hypercube-graph, hoffman-ratio-bound, strongly-regular-graph, strongly-regular-graph-examples, paley-graph, strong-product-of-graphs, shannon-capacity-of-a-graph, lovasz-theta-bound, theta-bound-for-regular-graphs]
proof: full
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "1절 Introduction, p.2; Theorem 2.7, p.10; Theorem 2.23, p.16; Theorem 2.25, p.16; Corollary 2.1, Example 2.2, p.17; 식 (113), (114), (120), p.26; 5절의 첫머리, pp.28–29; Example 5.3, p.33"
    checked: original
    note: "Theorem 2.25 가 (5)의 두 경우의 값이고, 출처는 홀수 사이클에서 로바스 수의 값을 적는다. 이 항목은 그 값이 어림이라는 것만 쓴다. pp.28–29 는 5-사이클의 섀넌 용량이 √5 이고 독립수가 2 라는 것과, 여그래프와 동형인 강한 정칙 그래프의 섀넌 용량이 둘째 강한 거듭제곱의 독립수의 제곱근이라는 것을 꼭짓점의 개수가 제곱수가 아니라는 단서와 함께 적는다. 뒤의 것이 (1)의 (ii)에 해당하고, 이 항목은 그 단서를 두지 않는다. 페일리 그래프가 여그래프와 동형인 강한 정칙 그래프라는 것은 Theorem 2.7 이다. Theorem 2.23 은 크네저 그래프의 독립수, 섀넌 용량, 로바스 수와 여그래프의 로바스 수를 적고, (4)의 (i)과 (ii)의 증명에 나오는 두 로바스 수는 원소가 둘인 부분집합의 경우이다. Example 2.2 가 페테르센 그래프이고, Corollary 2.1 에 의해 그 분수 독립수가 독립수보다 크다고 적는다. 예시 '페테르센 그래프와 여그래프의 색칠'이 말하는 여그래프의 채색수 5 는 Theorem 2.23 의 σ(G) 의 식 (56)의 n = 5, r = 2 인 경우이다. 확인 질문 '꼭짓점 $7$개인 사이클 그래프에서 (5)는 무엇을 말하는가?'의 두 어림은 식 (114)의 k = 7 인 경우이고, 식 (120)은 다섯째 거듭제곱으로 얻는 더 큰 아래 어림도 쓴다. Example 5.3 은 페일리 그래프들의 서로소인 합을 다룬다. '역사와 맥락'은 p.2 와 p.26 의 말이다."
  - ref: sason-strongly-regular-friendship
    loc: "Theorem 2.2, Corollary 2.1, p.6; Corollary 2.2, Example 2.1, pp.7–8"
    checked: original
    note: "강한 정칙 그래프와 그 여그래프의 로바스 수의 곱이 꼭짓점의 개수라는 Corollary 2.1 을 (1)의 증명이 쓴다(이 사이트에서는 정칙 그래프의 로바스 수의 한계의 (5)). Example 2.1 의 (1)은 페테르센 그래프에서 독립수의 한계가 등호라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], $\cong$과 동형사상은 [[graph-isomorphism|그래프의 동형]], 안정집합과 $\omega(G)$, $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 강한 곱 $G \boxtimes G'$과 강한 거듭제곱 $G^{\boxtimes k}$은 [[strong-product-of-graphs|그래프의 강한 곱]], 섀넌 용량 $\Theta(G)$는 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]], 로바스 수 $\vartheta(G)$는 [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 것이다. 강한 정칙 그래프는 [[strongly-regular-graph|강한 정칙 그래프]], 페테르센 그래프와 룩 그래프, 삼각 그래프는 [[strongly-regular-graph-examples|강한 정칙 그래프의 예]], 페일리 그래프는 [[paley-graph|페일리 그래프]], 초입방체 $\mathsf{Cu}_n$은 [[hypercube-graph|초입방체 그래프]], 꼭짓점 $n$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이다. $\cos$과 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]]의 것이다.

다음이 성립한다.

1. (여그래프와 동형인 그래프) $G = (V, E)$가 $G \cong \overline{G}$인 그래프이고 $n = |V|$라 하자.
   - (i) $\alpha(G^{\boxtimes 2}) \ge n$이고 $\Theta(G) \ge \sqrt{n}$이다.
   - (ii) $G$가 강한 정칙 그래프이기도 하면
     $$
     \Theta(G) = \vartheta(G) = \sqrt{n}
     $$
     이고, 모든 자연수 $l$에서 $\alpha(G^{\boxtimes 2l}) = n^l$이다.
2. (**5-사이클의 섀넌 용량**) $G$가 꼭짓점 $5$개인 사이클 그래프이면
   $$
   \Theta(G) = \vartheta(G) = \sqrt{5}
   $$
   이다. $\alpha(G) = 2$이고 $\alpha(G^{\boxtimes 2}) = 5$이며, 다섯 순서쌍
   $$
   (1, 1),\ (2, 3),\ (3, 5),\ (4, 2),\ (5, 4)
   $$
   의 집합은 $G \boxtimes G$의 안정집합이다.
3. (페일리 그래프) $F$가 유한체이고 $q = |F|$가 자연수 $h$에 대하여 $q = 4h + 1$ 꼴이며 $G$가 $F$의 페일리 그래프라 하자.
   - (i) $\Theta(G) = \vartheta(G) = \sqrt{q}$이고 $\alpha(G^{\boxtimes 2}) = q$이다. $r \in F$가 $0$이 아니고 제곱도 아니면 $\{(x, rx) : x \in F\}$는 원소가 $q$개인 $G \boxtimes G$의 안정집합이다.
   - (ii) $q$가 자연수의 제곱이 아니면 $\alpha(G) < \Theta(G)$이다.
4. (안정집합의 크기가 섀넌 용량인 그래프)
   - (i) $m \ge 4$가 정수이고 $G$가 꼭짓점 집합이 $\mathscr{P}_2(\{1, \dots, m\})$이며 두 꼭짓점이 정확히 서로소일 때 인접한 그래프이면
     $$
     \begin{aligned}
     \alpha(G) &= \Theta(G) \\
     &= \vartheta(G) = m - 1
     \end{aligned}
     $$
     이다. 특히 페테르센 그래프의 섀넌 용량은 $4$이다.
   - (ii) $m \ge 4$가 짝수이고 $G$가 $m$의 삼각 그래프이면 $\alpha(G) = \Theta(G) = \vartheta(G) = \frac{m}{2}$이다.
   - (iii) $m \ge 2$가 정수이고 $G$가 룩 그래프 $K_m \mathbin{\square} K_m$이면 $\alpha(G) = \Theta(G) = \vartheta(G) = m$이고, $\overline{G}$에서도 세 수가 모두 $m$이다.
   - (iv) $n$이 자연수이면 $\alpha(\mathsf{Cu}_n) = \Theta(\mathsf{Cu}_n) = \vartheta(\mathsf{Cu}_n) = 2^{n-1}$이다.
5. (사이클 그래프) $n \ge 3$이 정수이고 $G$가 꼭짓점 $n$개인 사이클 그래프라 하자.
   - (i) $n$이 짝수이면 $\alpha(G) = \Theta(G) = \vartheta(G) = \frac{n}{2}$이다.
   - (ii) $n$이 홀수이면 $\alpha(G) = \frac{n - 1}{2}$이고
     $$
     \begin{aligned}
     \frac{n - 1}{2} &\le \Theta(G) \le \vartheta(G) \\
     &\le \frac{n \cos(\pi / n)}{1 + \cos(\pi / n)} < \frac{n}{2}
     \end{aligned}
     $$
     이다.
:::

:::english
The following hold.

1. (Graphs isomorphic to their complements) Let $G = (V, E)$ be a graph with $G \cong \overline{G}$ and let $n = |V|$.
   - (i) $\alpha(G^{\boxtimes 2}) \ge n$ and $\Theta(G) \ge \sqrt{n}$.
   - (ii) If $G$ is also strongly regular, then
     $$
     \Theta(G) = \vartheta(G) = \sqrt{n},
     $$
     and $\alpha(G^{\boxtimes 2l}) = n^l$ for every natural number $l$.
2. (**Shannon capacity of the 5-cycle**) If $G$ is the cycle graph on $5$ vertices, then
   $$
   \Theta(G) = \vartheta(G) = \sqrt{5}.
   $$
   Moreover $\alpha(G) = 2$ and $\alpha(G^{\boxtimes 2}) = 5$, and the set of the five ordered pairs
   $$
   (1, 1),\ (2, 3),\ (3, 5),\ (4, 2),\ (5, 4)
   $$
   is a stable set of $G \boxtimes G$.
3. (Paley graphs) Let $F$ be a finite field such that $q = |F|$ has the form $q = 4h + 1$ with $h$ a natural number, and let $G$ be the Paley graph of $F$.
   - (i) $\Theta(G) = \vartheta(G) = \sqrt{q}$ and $\alpha(G^{\boxtimes 2}) = q$. If $r \in F$ is neither $0$ nor a square, then $\{(x, rx) : x \in F\}$ is a stable set of $G \boxtimes G$ with $q$ elements.
   - (ii) If $q$ is not the square of a natural number, then $\alpha(G) < \Theta(G)$.
4. (Graphs whose Shannon capacity is the size of a stable set)
   - (i) Let $m \ge 4$ be an integer and let $G$ be the graph with vertex set $\mathscr{P}_2(\{1, \dots, m\})$ in which two vertices are adjacent exactly when they are disjoint. Then
     $$
     \begin{aligned}
     \alpha(G) &= \Theta(G) \\
     &= \vartheta(G) = m - 1.
     \end{aligned}
     $$
     In particular the Shannon capacity of the Petersen graph is $4$.
   - (ii) If $m \ge 4$ is even and $G$ is the triangular graph of $m$, then $\alpha(G) = \Theta(G) = \vartheta(G) = \frac{m}{2}$.
   - (iii) If $m \ge 2$ is an integer and $G$ is the rook's graph $K_m \mathbin{\square} K_m$, then $\alpha(G) = \Theta(G) = \vartheta(G) = m$, and all three numbers are $m$ for $\overline{G}$ as well.
   - (iv) If $n$ is a natural number, then $\alpha(\mathsf{Cu}_n) = \Theta(\mathsf{Cu}_n) = \vartheta(\mathsf{Cu}_n) = 2^{n-1}$.
5. (Cycle graphs) Let $n \ge 3$ be an integer and let $G$ be the cycle graph on $n$ vertices.
   - (i) If $n$ is even, then $\alpha(G) = \Theta(G) = \vartheta(G) = \frac{n}{2}$.
   - (ii) If $n$ is odd, then $\alpha(G) = \frac{n - 1}{2}$ and
     $$
     \begin{aligned}
     \frac{n - 1}{2} &\le \Theta(G) \le \vartheta(G) \\
     &\le \frac{n \cos(\pi / n)}{1 + \cos(\pi / n)} < \frac{n}{2}.
     \end{aligned}
     $$
:::

## 직관

섀넌 용량을 정하려면 두 가지가 필요합니다. 아래에서는 안전한 낱말을 많이 찾고, 위에서는 어떤 길이에서도 그보다 많을 수 없음을 보입니다. 두 수가 만나면 끝입니다. 이 항목은 두 수가 만나는 그래프를 모은 것입니다.

만나는 방법이 둘입니다. (4)와 짝수 사이클에서는 글자 하나만 쓸 때 이미 만납니다. 안정집합의 크기가 고윳값의 한계와 같아서, 낱말을 길게 써도 이득이 없습니다.

5-사이클은 다릅니다. 글자 하나로는 둘까지만 안전하게 쓸 수 있지만, 글자를 둘씩 묶으면 스물다섯 낱말 가운데 다섯을 쓸 수 있습니다. 첫 글자가 이웃해서 헷갈리는 두 낱말은 둘째 글자를 멀리 떼어 놓은 것입니다. 글자 하나의 몫은 $2$에서 $\sqrt{5} \approx 2.236$으로 늘어납니다. 그리고 로바스 수가 정확히 $\sqrt{5}$이므로 더 긴 낱말로도 이보다 나아질 수 없습니다.

이 우연 같은 일치에는 까닭이 있습니다. 5-사이클은 여그래프와 모양이 같습니다. 그래서 이웃을 이웃이 아닌 것으로 보내는 함수가 있고, 그 함수의 그래프가 둘째 거듭제곱의 안정집합이 되어 아래에서 $\sqrt{n}$을 줍니다. 한편 두 로바스 수의 곱이 $n$이고 두 수가 같으므로 위에서도 $\sqrt{n}$이 나옵니다. 앞의 것은 여그래프와 동형이라는 가정만 쓰고, 뒤의 것은 강한 정칙이라는 가정도 씁니다.

## 증명

:::idea
(1)에서는 $\vartheta(G) = \vartheta(\overline{G})$이고 두 수의 곱이 $n$이라는 것을 쓴다. (2)와 (3)은 (1)에 두 그래프를 넣은 것이다. (4)와 (5)에서는 가장 작은 고윳값으로 얻은 로바스 수의 한계와 안정집합 하나의 크기를 견준다.
:::

:::hint
$G \cong \overline{G}$이고 $\vartheta(G)\,\vartheta(\overline{G}) = n$이면 $\vartheta(G)$는 얼마입니까?
:::

:::hint
(4)의 (i)에서는 $1$을 원소로 갖는 꼭짓점을 모으고, (ii)에서는 $\{1, 2\}, \{3, 4\}, \dots$를 모으십시오.
:::

:::proof
[[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]을 (용량), [[lovasz-theta-bound|로바스 수와 섀넌 용량]]을 (로바스), [[theta-bound-for-regular-graphs|정칙 그래프의 로바스 수의 한계]]를 (한계), [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]를 (예)라 줄여 부른다. (로바스)의 (4)에 의해 모든 그래프에서 $\alpha(G) \le \Theta(G) \le \vartheta(G)$이다.

**(1).** (i) [[strong-product-of-graphs|그래프의 강한 곱]]의 (6)과 (용량)의 (6)의 (iii)이다.

(ii) (로바스)의 (5)에 의해 $\vartheta(\overline{G}) = \vartheta(G)$이고 (한계)의 (5)에 의해 $\vartheta(G)\,\vartheta(\overline{G}) = n$이다. $\vartheta(G) \ge 1$이므로 $\vartheta(G) = \sqrt{n}$이다. (i)과 합치면 $\sqrt{n} \le \Theta(G) \le \vartheta(G) = \sqrt{n}$이다. $l$이 자연수이면 그래프의 강한 곱의 (3)의 (ii)에 의해 $\alpha(G^{\boxtimes 2l}) \ge \alpha(G^{\boxtimes 2})^l \ge n^l$이고, (로바스)의 (2)에 의해 $\alpha(G^{\boxtimes 2l}) \le \vartheta(G)^{2l} = n^l$이다.

**(2).** (예)의 (1)에 의해 $G$는 강한 정칙 그래프이고 $\alpha(G) = 2$이며 $G \cong \overline{G}$이다. $n = 5$, $l = 1$로 (1)의 (ii)를 쓴다. 다섯 순서쌍은 첫째 좌표가 모두 다르다. 두 순서쌍의 첫째 좌표가 $G$에서 인접하지 않으면 두 순서쌍은 $G \boxtimes G$에서 인접하지 않는다. 첫째 좌표가 인접하는 경우는 다섯 변에 하나씩 있고, 그때 둘째 좌표는 다음과 같다.

| 첫째 | $1, 2$ | $2, 3$ | $3, 4$ | $4, 5$ | $5, 1$ |
|---|---|---|---|---|---|
| 둘째 | $1, 3$ | $3, 5$ | $5, 2$ | $2, 4$ | $4, 1$ |

둘째 좌표는 늘 서로 다르고 $G$에서 인접하지 않으므로, 이때도 두 순서쌍은 인접하지 않는다.

**(3).** (i) [[paley-graph|페일리 그래프]]의 (2)와 (4)에 의해 $G \cong \overline{G}$이고 $G$는 꼭짓점이 $q$개인 강한 정칙 그래프이므로 (1)의 (ii)를 쓴다. $r$이 $0$이 아니고 제곱이 아니라 하자. 페일리 그래프의 (2)에 의해 $x$를 $rx$로 보내는 함수는 $G$에서 $\overline{G}$로의 동형사상이다. 그러므로 이 함수는 단사이고 $G$에서 인접하는 두 꼭짓점을 $G$에서 인접하지 않는 두 꼭짓점으로 보낸다. 그래프의 강한 곱의 (6)에 의해 $\{(x, rx) : x \in F\}$는 원소가 $q$개인 안정집합이다.

(ii) $\alpha(G) = \Theta(G) = \sqrt{q}$이면 $q = \alpha(G)^2$은 자연수의 제곱이다.

**(4).** (i) $T$를 $m$의 삼각 그래프라 하자. 원소가 둘인 서로 다른 두 부분집합은 서로소이거나 원소를 정확히 하나 나누어 가지므로 $G = \overline{T}$이다. (예)의 (4)에 의해 $T$는 꼭짓점이 $\frac{m(m-1)}{2}$개이고 차수가 $2(m - 2)$이며 가장 작은 고윳값이 $-2$인 강한 정칙 그래프이다. (한계)의 (5)에 의해
$$
\vartheta(\overline{T}) = 1 + \frac{2(m - 2)}{2} = m - 1
$$
이다. $1$을 원소로 갖는 $m - 1$개의 꼭짓점은 어느 둘도 서로소가 아니므로 $G$의 안정집합을 이룬다. 따라서 $m - 1 \le \alpha(G) \le \Theta(G) \le \vartheta(G) = m - 1$이다. $m = 5$이면 $G$는 페테르센 그래프이다.

(ii) (i)의 $T$에서 (한계)의 (5)에 의해
$$
\vartheta(T) = \frac{m(m - 1)}{2(m - 1)} = \frac{m}{2}
$$
이다. $m$이 짝수이면 $\frac{m}{2}$개의 꼭짓점 $\{1, 2\}, \{3, 4\}, \dots, \{m - 1, m\}$은 둘씩 서로소이므로 $T$의 안정집합을 이룬다.

(iii) (예)의 (3)에 의해 $G$는 꼭짓점이 $m^2$개이고 차수가 $2(m - 1)$이며 가장 작은 고윳값이 $-2$인 강한 정칙 그래프이고 $\alpha(G) = \omega(G) = m$이다. (한계)의 (5)에 의해 $\vartheta(\overline{G}) = 1 + (m - 1) = m$이고 $\vartheta(G) = \frac{m^2}{m} = m$이다. $\alpha(\overline{G}) = \omega(G) = m$이다.

(iv) [[hypercube-graph|초입방체 그래프]]의 (1)과 (3)에 의해 $\mathsf{Cu}_n$은 꼭짓점이 $2^n$개인 $n$-정칙 이분 그래프이다. [[hoffman-ratio-bound|호프만의 안정집합 한계]]의 (4)에 의해 $\alpha(\mathsf{Cu}_n) = 2^{n-1}$이고, 나머지는 (한계)의 (3)이다.

**(5).** $G$는 $2$-정칙 그래프이다. $m$을 $2m \le n$인 가장 큰 정수라 하자. $2, 4, \dots, 2m$ 가운데 서로 다른 두 수의 차는 $2$ 이상이고, $1$은 이 가운데 없으므로 두 수가 변 $\{n, 1\}$의 양 끝인 일도 없다. 따라서 이 $m$개의 꼭짓점은 안정집합을 이룬다. 호프만의 안정집합 한계의 (4)에 의해 $\alpha(G) \le \frac{n}{2}$이므로 $\alpha(G) = m$이다.

(i) $n$이 짝수이면 $\alpha(G) = \frac{n}{2}$이므로 호프만의 안정집합 한계의 (4)에 의해 $G$는 이분 그래프이고, (한계)의 (3)을 쓴다.

(ii) $n$이 홀수이면 $\alpha(G) = \frac{n - 1}{2}$이다. $\kappa = \cos(\pi / n)$이라 하자. $n \ge 3$이므로 $0 < \kappa < 1$이다. [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (1)의 (ii)에 의해 $\lambda^\downarrow_n(G) = -2\kappa$이므로 (한계)의 (2)의 (i)에 의해
$$
\vartheta(G) \le \frac{n}{1 + 2/(2\kappa)} = \frac{n\kappa}{1 + \kappa}
$$
이다. $\kappa < 1$이므로 $2\kappa < 1 + \kappa$이고, 오른쪽 수는 $\frac{n}{2}$보다 작다.
:::

## 예시와 반례

:::example[5-사이클의 거듭제곱에 있는 안정집합]
$G$가 꼭짓점 $5$개인 사이클 그래프라 합시다. (1)의 (ii)에 의해 $\alpha(G^{\boxtimes 2}) = 5$, $\alpha(G^{\boxtimes 4}) = 25$, $\alpha(G^{\boxtimes 6}) = 125$입니다. 홀수 번째에서는 값이 이렇게 바로 정해지지 않습니다. $\alpha(G^{\boxtimes 3}) \ge \alpha(G^{\boxtimes 2})\,\alpha(G) = 10$이고 $\alpha(G^{\boxtimes 3}) \le 5\sqrt{5} \approx 11.18$이므로 $10$이거나 $11$입니다.
:::

:::example[원소 13개인 체의 페일리 그래프]
$\mathbb{Z}_{13}$에서 $0$이 아닌 제곱은 $[1], [3], [4], [9], [10], [12]$입니다. $[0], [2], [7]$의 차는 $\pm[2]$, $\pm[7]$, $\pm[5]$이고 모두 제곱이 아니므로 이 셋은 안정집합입니다. $\alpha(G) \le \sqrt{13} < 4$이므로 $\alpha(G) = 3$입니다. 섀넌 용량은 $\sqrt{13} \approx 3.606$입니다. $[2]$가 제곱이 아니므로 $([x], [2x])$ 열세 개가 $G \boxtimes G$의 안정집합입니다. 글자를 하나씩 따로 고르면 두 글자에 아홉 가지입니다.
:::

:::example[페테르센 그래프와 여그래프의 색칠]
페테르센 그래프 $G$에서 $\Theta(G) = 4$입니다. [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (4)의 $\alpha(G) = \chi(\overline{G})$라는 판정으로는 이것을 얻을 수 없습니다. $\overline{G}$의 안정집합은 $G$에서 서로 인접한 꼭짓점의 집합이고 $\omega(G) = 2$이므로, 꼭짓점 $10$개를 색칠하려면 색이 $5$개 이상 필요합니다. 여기서는 고윳값이 색칠보다 나은 어림을 줍니다.
:::

:::counterexample[강한 정칙이지만 여그래프와 동형이 아닌 그래프]
(1)의 (ii)에서 $G \cong \overline{G}$를 빼면 결론이 달라집니다. 페테르센 그래프는 꼭짓점이 $10$개인 강한 정칙 그래프이지만 섀넌 용량은 $4$이고 $\sqrt{10} \approx 3.162$가 아닙니다. 차수가 $3$이고 여그래프의 차수가 $6$이어서 여그래프와 동형이 아닙니다.
:::

## 역사와 맥락

Lavi 와 Sason 의 글은 5-사이클의 섀넌 용량이 $\sqrt{5}$라는 것을 로바스의 1979년 논문을 들어 적습니다. 같은 글의 머리말은 섀넌 용량에 관한 기본적인 물음 가운데 많은 것이 풀리지 않았다고 하면서, 길이가 $5$보다 큰 홀수 사이클 그래프의 섀넌 용량을 정하는 것을 첫 예로 듭니다.

## 확인 질문

:::check[꼭짓점 $7$개인 사이클 그래프에서 (5)는 무엇을 말하는가?]
$\cos(\pi/7) \approx 0.90097$이므로
$$
3 \le \Theta(G) \le \vartheta(G) \le 3.3177
$$
입니다. $\alpha(G^{\boxtimes 2}) \le \vartheta(G)^2 < 11.01$이므로 $\alpha(G^{\boxtimes 2}) \le 11$입니다. (5)만으로는 $\Theta(G)$의 값이 정해지지 않습니다. 이 그래프의 차수는 $2$이고 여그래프의 차수는 $4$이므로 (1)도 쓸 수 없습니다.
:::

:::check[(5)의 (ii)에 $n = 5$를 넣으면 (2)의 $\sqrt{5}$가 나오는가?]
나옵니다. $\cos(\pi/5) = \frac{1 + \sqrt{5}}{4}$이므로 위쪽 어림은
$$
\frac{5(1 + \sqrt{5})}{5 + \sqrt{5}} = \sqrt{5}
$$
입니다. $\sqrt{5}(5 + \sqrt{5}) = 5\sqrt{5} + 5$이기 때문입니다. $n = 3$을 넣으면 $\frac{3/2}{3/2} = 1$이고, 완전그래프의 섀넌 용량과 맞습니다.
:::
