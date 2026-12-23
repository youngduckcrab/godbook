---
title: 윌프의 채색수 상한
title_en: Wilf's Bound on the Chromatic Number
aliases: [윌프의 정리, 가장 큰 고윳값에 의한 채색수의 상한, Wilf's theorem, Wilf bound]
kind: theorem
field: combinatorics
msc: ["05C50", "05C15"]
level: undergrad
summary: 그래프의 채색수는 가장 큰 고윳값에 1 을 더한 수를 넘지 않는다. 이 한계는 최대 차수에 1 을 더한 것보다 나쁘지 않고, 연결 그래프에서 차수가 모두 같지 않으면 더 좋다. 연결 그래프에서 등호가 성립하는 것은 정확히 완전그래프이거나 길이가 홀수인 사이클로 이루어진 그래프일 때이다.
requires: [set-operations, finite-set, number-of-elements-is-unique, well-ordering-principle, order-properties-of-reals, real-number-arithmetic, sum-over-a-finite-set, graph, degree-and-handshake-lemma, subgraph, components-of-a-graph, graph-coloring, bounds-for-chromatic-number, kempe-chain, brooks-theorem-for-connected-graphs, spectrum-closed-walks-and-diameter, largest-eigenvalue-and-degrees, perron-theorem-for-symmetric-weights]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 가운데 Chromatic number and independence number, Theorem 12.1 과 그 증명, 바로 뒤의 문단, p.81; 12절의 Notes, p.83; 2절 가운데 Chromatic number and independence number, Proposition 2.2 와 바로 뒤의 문장, Theorem 2.3 과 Exercise 2.4, p.10, 같은 소절의 표, p.9; 8절 Example 8.15, pp.51–52"
    checked: original
    note: "Theorem 12.1 이 이 항목의 (2)이다. 출처의 증명은 차수가 가장 작은 꼭짓점을 지우는 귀납이고, 이 항목은 채색수가 같은 가장 작은 유도 부분그래프를 잡아 차수의 평균과 견준다. 두 증명 모두 차수의 평균이 가장 큰 고윳값 이하라는 것과 가장 큰 고윳값이 부분그래프로 갈 때 커지지 않는다는 것을 쓴다. p.81 의 문단은 차수의 평균에 1 을 더한 것은 상한이 되지 못한다고 하고, 완전그래프의 꼭짓점마다 변을 하나씩 매단 그래프를 든다. 반례 '차수의 평균에 1을 더하면'은 같은 사실을 꼭짓점 넷의 완전그래프에 고립된 꼭짓점 하나를 더한 그래프로 보인다. Proposition 2.2 뒤의 문장은 완전그래프와 홀수 사이클에서 채색수가 최대 차수에 1 을 더한 것과 같다고 하고, Theorem 2.3 은 브룩스 정리이다. (4)의 두 경우가 이 그래프들이다. Exercise 2.4 는 정칙이 아닌 그래프에서 채색수가 최대 차수 이하임을 보이라는 문제이다. p.9 의 표는 양쪽의 크기가 같은 완전 이분 그래프의 채색수가 2 라고 적고, 확인 질문 '$\\lambda^\\downarrow_1(G) + 1$과 $\\chi(G)$의 차이는 얼마든지 커질 수 있는가?'의 그래프이다. Example 8.15 의 완전 이분 그래프의 고윳값에서 한쪽의 원소가 하나인 경우가 예시 '별 모양 그래프'의 고윳값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], 차수 $\deg_G(x)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $k$-색칠, 올바른 색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]], 사이클로 이루어진 그래프는 [[brooks-theorem-for-connected-graphs|연결 그래프의 브룩스 정리]], $\lambda^\downarrow_1(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

$G = (V, E)$가 그래프라 하자. 다음이 성립한다.

1. (차수가 큰 유도 부분그래프) $V$의 공집합이 아닌 부분집합 $S$가 있어, $\chi(G[S]) = \chi(G)$이고 $G[S]$의 모든 꼭짓점의 차수가 $\chi(G) - 1$ 이상이다.
2. (**윌프의 정리**, Wilf's theorem) $\chi(G) \le \lambda^\downarrow_1(G) + 1$이다. 따라서 $k$가 자연수이고 $\lambda^\downarrow_1(G) < k$이면 $G$의 올바른 $k$-색칠이 있다.
3. (최대 차수의 한계와 견주기) $\lambda^\downarrow_1(G) + 1 \le \Delta(G) + 1$이다. $G$가 연결 그래프이고 차수가 다른 두 꼭짓점이 있으면 $\lambda^\downarrow_1(G) + 1 < \Delta(G) + 1$이다.
4. (연결 그래프의 등호) $G$가 연결 그래프라 하자. $\chi(G) = \lambda^\downarrow_1(G) + 1$인 것은 정확히 $G$가 $V$ 위의 완전그래프이거나 길이가 홀수인 사이클로 이루어질 때이다.
:::

:::english
Graphs, degrees $\deg_G(x)$, induced subgraphs $G[S]$ and connected graphs are as defined in the corresponding entries. A $k$-coloring, a proper coloring and the chromatic number $\chi(G)$ are those of "Vertex Coloring and the Chromatic Number", the maximum degree $\Delta(G)$ is that of "Bounds for the Chromatic Number", a graph consisting of a cycle is that of "Brooks' Theorem for Connected Graphs", and $\lambda^\downarrow_1(G)$ is that of "Closed Walks, Diameter, and the Spectrum".

Let $G = (V, E)$ be a graph. Then the following hold.

1. (An induced subgraph of large degrees) There is a nonempty subset $S$ of $V$ such that $\chi(G[S]) = \chi(G)$ and every vertex of $G[S]$ has degree at least $\chi(G) - 1$.
2. (Wilf's theorem) $\chi(G) \le \lambda^\downarrow_1(G) + 1$. Hence if $k$ is a positive integer with $\lambda^\downarrow_1(G) < k$, then $G$ has a proper $k$-coloring.
3. (Comparison with the bound by the maximum degree) $\lambda^\downarrow_1(G) + 1 \le \Delta(G) + 1$. If $G$ is connected and has two vertices of different degrees, then $\lambda^\downarrow_1(G) + 1 < \Delta(G) + 1$.
4. (Equality for connected graphs) Let $G$ be connected. Then $\chi(G) = \lambda^\downarrow_1(G) + 1$ if and only if $G$ is the complete graph on $V$ or $G$ consists of a cycle of odd length.
:::

## 직관

색이 많이 필요한 그래프에는 저마다 이웃이 많은 꼭짓점들이 모인 곳이 있어야 합니다. 이웃이 적은 꼭짓점은 다른 꼭짓점을 다 칠한 뒤에 남는 색으로 칠할 수 있으니, 색의 수를 정하는 데 쓸모가 없기 때문입니다. 그런 꼭짓점을 걷어 내고 남은 부분그래프에서는 모든 차수가 $\chi(G) - 1$ 이상입니다. (1)이 이것을 말합니다.

그 부분그래프의 차수의 평균도 $\chi(G) - 1$ 이상이고, 가장 큰 고윳값은 차수의 평균보다 작지 않습니다. 그리고 가장 큰 고윳값은 부분그래프로 갈 때 커지지 않습니다. 그래서 $G$ 전체의 가장 큰 고윳값이 $\chi(G) - 1$ 이상입니다.

차수의 평균도 $G$ 전체에서 재면 이 논법이 되지 않습니다. 걷어 낸 꼭짓점들이 평균을 끌어내릴 수 있기 때문입니다. 최대 차수는 부분그래프로 갈 때 커지지 않으므로 같은 논법이 통하지만, 가장 큰 고윳값보다 작지 않아서 더 나은 한계를 주지는 못합니다.

## 증명

:::idea
채색수가 $\chi(G)$인 유도 부분그래프 가운데 꼭짓점이 가장 적은 것을 잡는다. 차수가 $\chi(G) - 2$ 이하인 꼭짓점이 있으면 그것을 지워도 채색수가 같아서 모순이다. 나머지는 가장 큰 고윳값과 차수의 (1), (2), (4)를 잇는 것이다. (4)는 그 부등식들이 모두 등호일 때 부분그래프가 $G$ 자신이고 차수가 모두 같다는 것에서 연결 그래프의 브룩스 정리로 간다.
:::

:::hint
$\chi(G[S]) = \chi(G)$인 $S$ 가운데 원소가 가장 적은 것을 잡고, $G[S]$에 차수가 $\chi(G) - 2$ 이하인 꼭짓점이 있다고 해 보십시오.
:::

:::hint
(4)에서 $\chi(G) - 1 = \lambda^\downarrow_1(G)$이면 (2)의 증명에 나온 부등식이 모두 등호입니다. 연결 그래프에서 부분그래프의 가장 큰 고윳값이 줄지 않으면 그 부분그래프는 무엇이어야 합니까?
:::

:::proof
$q = \chi(G)$라 하자.

**(1).** $\chi(G[S]) = q$이고 공집합이 아닌 $S \subseteq V$를 생각한다. $G[V] = G$이므로 $S = V$가 그런 집합이고, 그런 $S$의 원소의 개수 가운데 가장 작은 것이 있다([[well-ordering-principle]]의 2). 원소의 개수가 가장 작은 $S$를 하나 잡고 $H = G[S]$라 하자.

$H$에 $\deg_H(v) \le q - 2$인 꼭짓점 $v$가 있다고 하자. 그러면 $q \ge 2$이다. $S = \{v\}$이면 $H$에는 변이 없어서 [[bounds-for-chromatic-number|채색수의 어림]]의 (3)에 의해 $\chi(H) = 1 < q$이므로 모순이다. $S \ne \{v\}$이면 [[subgraph|부분그래프]]의 (3)에 의해 $H - v = G[S - \{v\}]$이다. 채색수의 어림의 (1)에 의해 $\chi(H - v) \le q$이고, $S - \{v\}$는 $S$보다 원소가 적으므로 $\chi(H - v) \ne q$이다. 그러므로 $\chi(H - v) \le q - 1$이고, [[graph-coloring|꼭짓점 색칠과 채색수]]의 (2)에 의해 $H - v$의 올바른 $(q - 1)$-색칠 $c$가 있다. $v$의 이웃은 $q - 2$개 이하이므로 $\{1, \dots, q - 1\}$에 $v$의 이웃들이 쓰지 않는 색이 있다. [[kempe-chain|켐페 사슬과 맞바꾸기]]의 (4)에 의해 $v$에 그 색을 주면 $H$의 올바른 $(q - 1)$-색칠이 된다. 이것은 $\chi(H) = q$에 어긋난다. 따라서 $H$의 모든 꼭짓점의 차수는 $q - 1$ 이상이다.

**(2).** (1)의 $S$를 잡고 $H = G[S]$, $m = |S|$라 하고 $H$의 변의 개수를 $r$이라 하자. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해 $2r$은 $H$의 차수를 모두 더한 것이므로 $2r \ge m(q - 1)$이다. [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)과 (4)에 의해
$$
\begin{aligned}
q - 1 &\le \frac{2r}{m} \le \lambda^\downarrow_1(H) \\
&\le \lambda^\downarrow_1(G)
\end{aligned}
\qquad (*)
$$
이다. $k$가 자연수이고 $\lambda^\downarrow_1(G) < k$이면 $q - 1 < k$이고 두 수가 정수이므로 $q \le k$이다. 꼭짓점 색칠과 채색수의 (2)에 의해 올바른 $k$-색칠이 있다.

**(3).** 가장 큰 고윳값과 차수의 (1)과 (2)의 (ii)이다.

**(4).** $q - 1 = \lambda^\downarrow_1(G)$라 하자. $(*)$의 부등식이 모두 등호이다. $G$가 연결 그래프이고 $\lambda^\downarrow_1(H) = \lambda^\downarrow_1(G)$이므로 가장 큰 고윳값과 차수의 (4)에 의해 $H = G$이다. 그러면 $\frac{2|E|}{|V|} = \lambda^\downarrow_1(G)$이고, 같은 항목의 (2)의 (i)에 의해 $G$의 모든 꼭짓점의 차수는 $\lambda^\downarrow_1(G) = q - 1$이다. 곧 $\Delta(G) = q - 1$이고 $\chi(G) = \Delta(G) + 1$이다. [[brooks-theorem-for-connected-graphs|연결 그래프의 브룩스 정리]]의 (3)에 의해 $G$는 $V$ 위의 완전그래프이거나 길이가 홀수인 사이클로 이루어진다.

거꾸로 $G$가 그 둘 가운데 하나이면 같은 정리에 의해 $\chi(G) = \Delta(G) + 1$이다. $V$ 위의 완전그래프의 차수는 모두 $|V| - 1$이고, 사이클로 이루어진 그래프의 차수는 연결 그래프의 브룩스 정리의 (2)에 의해 모두 $2$이다. 어느 쪽이든 모든 차수가 $\Delta(G)$이므로 가장 큰 고윳값과 차수의 (2)의 (i)에 의해 $\lambda^\downarrow_1(G) = \Delta(G)$이고, $\chi(G) = \lambda^\downarrow_1(G) + 1$이다.
:::

## 예시와 반례

:::example[별 모양 그래프]
꼭짓점 $0$이 $1, \dots, m$과 인접하고 다른 변이 없는 그래프에서, $0$에 $\sqrt{m}$을, 나머지에 $1$을 적은 함수는 $\sqrt{m}$에 속하는 고유벡터이고 값이 모두 양수입니다. 그래서 [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (3)에 의해 $\lambda^\downarrow_1(G) = \sqrt{m}$입니다. $m = 100$이면 최대 차수는 색 $101$개를, (2)는 색 $11$개를 상한으로 줍니다. 실제 채색수는 $2$입니다. (2)가 훨씬 낫지만 채색수에 가깝지는 않습니다.
:::

:::example[삼각형에 꼭짓점 하나를 매단 그래프]
변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프에서 [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (5)는 $\lambda^\downarrow_1(G)^2 \le 8 \cdot \frac{3}{4} = 6$을 줍니다. $\sqrt{6} < 3$이므로 (2)에 의해 올바른 $3$-색칠이 있습니다. 삼각형이 있으므로 채색수는 $3$입니다. 최대 차수가 $3$이라 $\Delta(G) + 1$은 $4$입니다. 고윳값을 정확히 몰라도 어림만으로 색의 수를 알아낸 경우입니다.
:::

:::counterexample[차수의 평균에 1을 더하면]
서로 다른 두 꼭짓점이 모두 인접한 꼭짓점 넷에, 어느 것과도 인접하지 않은 꼭짓점 하나를 더한 그래프를 $G$라 합시다. 변은 $6$개이고 차수의 평균은 $\frac{12}{5}$입니다. 채색수는 $4$이고 $4 > \frac{12}{5} + 1$이므로, (2)의 $\lambda^\downarrow_1(G)$를 차수의 평균으로 바꾼 부등식은 이 그래프에서 거짓입니다. 이 그래프의 가장 큰 고윳값은 $3$입니다.
:::

:::counterexample[연결 그래프가 아닐 때의 (4)]
위의 반례의 그래프에서는 $\chi(G) = 4 = \lambda^\downarrow_1(G) + 1$입니다. 그러나 $G$는 완전그래프가 아니고 사이클로 이루어지지도 않습니다. (4)에서 $G$가 연결 그래프라는 가정은 $\lambda^\downarrow_1(H) = \lambda^\downarrow_1(G)$에서 $H = G$를 얻는 데 쓰입니다. 여기서 (1)의 $S$는 서로 인접한 네 꼭짓점입니다.
:::

## 역사와 맥락

Nica 의 글에 따르면 (2)는 윌프가 1967년에 그래프의 고윳값과 채색수에 관한 논문에서 증명한 것입니다. 이 글은 이것을 스펙트럼 그래프 이론의 가장 이른 결과 가운데 하나로 소개합니다.

## 확인 질문

:::check[$\lambda^\downarrow_1(G) < 2$인 그래프에 길이가 홀수인 사이클이 있을 수 있는가?]
없습니다. (2)에 의해 올바른 $2$-색칠이 있으므로 $\chi(G) \le 2$이고, [[bounds-for-chromatic-number|채색수의 어림]]의 (4)에 의해 길이가 홀수인 사이클이 있으면 $\chi(G) \ge 3$이어야 합니다.
:::

:::check[$\lambda^\downarrow_1(G) + 1$과 $\chi(G)$의 차이는 얼마든지 커질 수 있는가?]
그렇습니다. 원소가 $d$개씩인 두 쪽 사이의 변을 모두 이은 이분 그래프는 모든 차수가 $d$이므로 $\lambda^\downarrow_1(G) + 1 = d + 1$인데, 변이 있는 이분 그래프라 채색수는 $2$입니다.
:::
