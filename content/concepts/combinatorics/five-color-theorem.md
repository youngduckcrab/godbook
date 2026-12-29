---
title: 오색 정리
title_en: Five Color Theorem
aliases: [5색 정리, 히우드의 오색 정리, five colour theorem, 5-color theorem, Heawood's five color theorem]
kind: theorem
field: combinatorics
msc: ["05C15", "05C10"]
level: undergrad
summary: 평면 회전계를 갖는 그래프는 색 다섯으로 올바르게 칠할 수 있다. 곧 채색수가 5 이하이다. 차수가 5 이하인 꼭짓점을 지우는 귀납에서, 이웃 다섯이 색을 모두 다르게 쓰는 경우는 켐페 사슬의 맞바꿈과 끼어드는 경로 보조정리로 해결한다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, mathematical-induction, prime-number, well-ordering-principle, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, graph-coloring, bounds-for-chromatic-number, kempe-chain, rotation-system, planar-rotation-system, k5-and-k33-have-no-planar-rotation-system, low-degree-vertex-in-planar-rotation-system, six-color-theorem, crossing-paths-lemma]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.6 (Five Color Theorem)과 그 증명, Figure 5.10.4, pp.127–128 (cgt.txt:5859–5903); 사색 정리의 역사 문단 p.126 (cgt.txt:5807–5812); 5.8 Graph Coloring, Corollary 5.8.11 뒤 문단 p.121 (cgt.txt:5567–5570)"
    checked: original
    note: "Theorem 5.10.6 은 모든 평면 그래프를 색 5 개로 칠할 수 있다고 진술한다. 증명은 꼭짓점의 개수 n 에 대한 귀납이고 n ≤ 5 이면 자명하다고 한다. 차수 5 이하인 꼭짓점 v 를 잡아 G − v 를 칠하고, 이웃이 색을 네 가지 이하만 쓰면 남는 색으로 v 를 칠한다. 이웃 다섯이 모두 다른 색이면 v_1 에서 v_3 으로 가는 빨강–초록 경로가 있는지로 나눈다. 있으면 그 경로와 v 가 이루는 사이클의 안과 밖에 v_2 와 v_4 가 하나씩 있으므로 v_2 에서 v_4 로 가는 보라–파랑 경로가 없다고 하고, 사이클 안쪽의 보라와 파랑을 맞바꾼다. 없으면 v_1 에서 시작해 빨강과 초록을 충돌이 없어질 때까지 바꾼다. 이 항목은 사이클의 안과 밖 대신 '끼어드는 경로 보조정리'의 (1)을 쓰고, 맞바꾸는 범위를 사이클의 안쪽이 아니라 켐페 사슬 하나로 한다. 출처의 둘째 경우의 바꿈은 v_1 이 든 빨강–초록 켐페 사슬에서의 맞바꿈과 같은 것이다. 이웃이 v 의 둘레에 v_1, …, v_5 의 차례로 놓인다는 것은 출처에서는 그림이고, 이 항목에서는 '끼어드는 경로 보조정리'의 (2)로 회전계에서 정한다. 5.10절 첫머리(5807–5812)는 Kempe 가 1879 년에 사색 정리의 증명을 냈고 1890 년에 Heawood 가 그 오류를 찾아 증명을 고쳐 다섯 색이면 충분하다는 것을 보였으며 사색 정리는 1976 년에 증명되었다고 적는다. 5.8절(p.121)은 K_n 에서 ∆ = n − 1, χ = n 이라 적는다. 예시 '$K_4$는 색 넷이 필요하다'와 반례 '$K_6$'은 그 n = 4, 6 경우이다."
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Vertices 의 Example 과 뒤 문단 (source/sec_gt-coloring.ptx:204–296), The Four Color Theorem 과 뒤 문단 (315–343); 2.5 Additional Exercises 의 2번, 9번 (source/exercises/gt-coloring.ptx:23–38, 366–399); 2.8 Chapter Summary 의 Chapter Review 17번 (source/exercises/gt-conc.ptx:623–699)"
    checked: original
    note: "The Four Color Theorem 은 평면 그래프의 채색수가 4 이하라고 진술하고, 뒤 문단은 이 정리를 증명하지 않으며 지금 알려진 증명은 컴퓨터로 633 개의 reducible configuration 을 확인해야 한다고 적는다. 이 사이트는 사색 정리를 싣지 않는다. 소절 Coloring Vertices 의 Example 은 K_6 의 채색수가 6 이라 하고(250–253), 2.5절 연습문제 2번의 풀이는 채색수가 6 인 그래프로 K_6 을 들고 사색 정리에 의해 평면 그래프가 아니라고 한다(33–35). 반례 '$K_6$'과 같은 대상이다. 뒤 문단(289–291)은 K_n 의 채색수가 n 이라 적는다(예시 '$K_4$는 색 넷이 필요하다'의 n = 4 경우). 2.5절 연습문제 9번의 풀이는 오각형의 다섯 꼭짓점을 가운데 꼭짓점에 모두 이은 바퀴 그래프가 바깥의 홀수 사이클에 색 셋, 가운데에 색 하나가 더 들어 채색수 4 라 하고(377–396), Chapter Review 17번의 풀이도 이 5-바퀴를 쓴다(661). 예시 '꼭짓점 $0$을 오각형에 이은 그래프에서 맞바꾸기'의 그래프와 같은 대상이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.8 Some recent results, p.319 (g.txt:15366–15371)"
    checked: original
    note: "사색 정리를 '모든 평면 그래프(두 변이 만나지 않게 실평면에 매장할 수 있는 그래프)에 올바른 4-색칠이 있다'로 소개하고, Guthrie 가 1852 년에 추측했고 Appel 과 Haken 이 1976 년에 컴퓨터를 쓴 긴 경우 분석으로 증명했다고 적는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, $G - v$는 [[subgraph|부분그래프]]의 것이며, $k$-색칠, 올바른 색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다. 평면 회전계를 갖는 그래프는 [[planar-rotation-system|평면 회전계]]의 것이다.

$G$가 평면 회전계를 갖는 그래프이면 $G$의 올바른 $5$-색칠이 있다. 따라서 $\chi(G) \le 5$이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을 쓴다.
:::

:::english
Graphs, vertices and the neighborhood $\Gamma_G(v)$ are as in the entry on graphs, $G - v$ is as in the entry on subgraphs, and $k$-colorings, proper colorings and the chromatic number $\chi(G)$ are as in the entry on vertex colorings. Graphs with a planar rotation system are as in the entry on planar rotation systems.

If $G$ is a graph with a planar rotation system, then $G$ has a proper $5$-coloring. Hence $\chi(G) \le 5$.

The proof uses, for the order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry.
:::

## 직관

[[six-color-theorem|육색 정리]]와 같이 차수가 $5$ 이하인 꼭짓점 $v$를 지운 그래프를 먼저 칠합니다. $v$의 이웃이 색 다섯을 모두 쓰는 경우만 남는데, 그때는 이웃의 색 하나를 바꾸어 자리를 비웁니다.

$v$의 둘레를 도는 차례로 이웃을 $y_1, \dots, y_5$, 그 색을 $c_1, \dots, c_5$라 합시다. $y_1$이 든 $(c_1, c_3)$-켐페 사슬에 $y_3$이 없으면, 그 사슬 안에서 두 색을 맞바꿉니다. $y_1$은 $c_3$이 되고 $y_3$은 그대로 $c_3$이므로 색 $c_1$이 비고, 그 색으로 $v$를 칠합니다. $y_3$이 그 사슬에 있으면 $y_1$에서 $y_3$으로 색 $c_1$, $c_3$만 지나는 경로가 있습니다. 이번에는 $y_2$와 $y_4$, 색 $c_2$, $c_4$로 같은 것을 시도합니다. 두 시도가 모두 막히려면 $y_1$–$y_3$ 경로와 $y_2$–$y_4$ 경로가 둘 다 있어야 하는데, 색이 겹치지 않으므로 두 경로는 꼭짓점을 함께 지나지 않고, 이것은 [[crossing-paths-lemma|끼어드는 경로 보조정리]]가 금하는 일입니다.

출처들은 평면 그래프를 색 넷으로 칠할 수 있다는 사색 정리를 소개하지만 증명은 싣지 않고, 이 사이트도 싣지 않습니다. $K_4$는 평면 회전계를 갖고 채색수가 $4$이므로 네 색보다 적게는 줄일 수 없습니다.

## 증명

:::idea
꼭짓점의 개수에 대한 귀납. 차수가 $5$ 이하인 꼭짓점 $v$를 지운 그래프의 올바른 $5$-색칠에서 $v$의 이웃이 색 다섯을 모두 쓰면, 둘레를 도는 차례로 이웃을 $y_1, \dots, y_5$라 하고 $y_1$의 $(c_1, c_3)$-켐페 사슬이나 $y_2$의 $(c_2, c_4)$-켐페 사슬에서 색을 맞바꾸어 색 하나를 비운다. 둘 다 안 되면 두 사슬이 끼어드는 경로를 주어 보조정리와 어긋난다.
:::

:::hint
$y_3$이 $y_1$을 포함하는 $(c_1, c_3)$-켐페 사슬에 있다는 것은 [[kempe-chain|켐페 사슬과 맞바꾸기]]의 (1)의 (iv)에 의해 어떤 경로가 있다는 것입니다. 어떤 경로인가요?
:::

:::hint
$y_3$이 그 사슬에 없으면, 사슬에서 맞바꾼 뒤 $y_1, \dots, y_5$의 색은 각각 무엇인가요?
:::

:::proof
자연수 $n$마다 다음 명제를 생각한다: 꼭짓점이 $n$개이고 평면 회전계를 갖는 모든 그래프에 올바른 $5$-색칠이 있다. 이것을 [[mathematical-induction|수학적 귀납법]]으로 증명한다.

$n = 1$이면 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)에 의해 $\chi(G) \le 1 \le 5$이므로 같은 항목의 (2)에 의해 올바른 $5$-색칠이 있다.

$n$에 대하여 명제가 참이라 하고, $G = (V, E)$가 꼭짓점이 $n + 1$개이고 평면 회전계 $\rho$를 갖는 그래프라 하자. [[six-color-theorem|육색 정리]]의 증명과 같이, [[low-degree-vertex-in-planar-rotation-system|평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점]]의 (1)에 의해 $\deg_G(v) \le 5$인 $v \in V$가 있고, $V \ne \{v\}$이며, $G - v$는 꼭짓점이 $n$개이고 평면 회전계를 갖는 그래프이다([[subgraph|부분그래프]]의 (6), [[planar-rotation-system|평면 회전계]]의 (3)). 귀납 가정에 의해 $G - v$의 올바른 $5$-색칠 $d$가 있다. $B = d(\Gamma_G(v))$로 두면 $B \subseteq \{1, \dots, 5\}$이다.

*$B \ne \{1, \dots, 5\}$인 경우.* $l \in \{1, \dots, 5\} - B$인 $l$이 있고, [[kempe-chain|켐페 사슬과 맞바꾸기]]의 (4)에 의해 $v$에 $l$을 준 함수는 $G$의 올바른 $5$-색칠이다.

*$B = \{1, \dots, 5\}$인 경우.* [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $5 = |B| \le |\Gamma_G(v)| = \deg_G(v) \le 5$이므로 $\deg_G(v) = 5$이고 $|B| = |\Gamma_G(v)|$이며, 같은 항목의 (2)에 의해 $d$는 $\Gamma_G(v)$ 위에서 단사이다. $d_0 \in D_G(v)$를 하나 잡고 [[crossing-paths-lemma|끼어드는 경로 보조정리]]의 (2)를 $k = 5$로 써서 $y_1, \dots, y_5$를 정하면 $\Gamma_G(v) = \{y_1, \dots, y_5\}$이고 $y_i$는 서로 다르다. $c_i = d(y_i)$로 두면 $c_1, \dots, c_5$는 서로 다르고 $\{c_1, \dots, c_5\} = \{1, \dots, 5\}$이다.

$G - v$의 색칠 $d$에 켐페 사슬과 맞바꾸기를 쓴다. $H_1 = (G - v)^d_{c_1, c_3}$, $H_2 = (G - v)^d_{c_2, c_4}$로 둔다($y_1 \in d^{-1}(\{c_1, c_3\})$이고 $y_2 \in d^{-1}(\{c_2, c_4\})$이므로 두 역상은 공집합이 아니다). 세 경우로 나눈다.

(가) $y_3 \notin [y_1]_{H_1}$인 경우. $K = [y_1]_{H_1}$은 $y_1$을 포함하는 $(c_1, c_3)$-켐페 사슬이다. $d'$을 $d$의 $K$에서 $c_1$과 $c_3$을 맞바꾼 색칠이라 하면, 켐페 사슬과 맞바꾸기의 (2)의 (i)에 의해 $d'$은 $G - v$의 올바른 $5$-색칠이다. 맞바꾼 색칠의 정의에 의해 $y_1 \in K$이고 $d(y_1) = c_1$이므로 $d'(y_1) = c_3$이다. $y_3 \notin K$이므로 같은 항목의 (2)의 (ii)에 의해 $d'(y_3) = d(y_3) = c_3$이다. $i \in \{2, 4, 5\}$이면 $c_i \notin \{c_1, c_3\}$이므로 $y_i \notin d^{-1}(\{c_1, c_3\})$이고, $K \subseteq d^{-1}(\{c_1, c_3\})$이므로 $y_i \notin K$이며 $d'(y_i) = c_i$이다. 따라서
$$
d'(\Gamma_G(v)) = \{c_3, c_2, c_4, c_5\}
$$
이고 $c_1$은 이 집합에 없다. 켐페 사슬과 맞바꾸기의 (4)를 $d'$과 $l = c_1$에 써서 $G$의 올바른 $5$-색칠을 얻는다.

(나) $y_4 \notin [y_2]_{H_2}$인 경우. (가)에서 $y_1, y_3, c_1, c_3, H_1$을 $y_2, y_4, c_2, c_4, H_2$로 바꾸면 $d'(\Gamma_G(v)) = \{c_1, c_4, c_3, c_5\}$이고 $c_2$가 이 집합에 없으므로, 같은 방식으로 $G$의 올바른 $5$-색칠을 얻는다.

(다) $y_3 \in [y_1]_{H_1}$이고 $y_4 \in [y_2]_{H_2}$인 경우. 켐페 사슬과 맞바꾸기의 (1)의 (iv)에 의해 $G - v$에 $y_1$에서 $y_3$으로 가는 경로 $P$로서 지나는 꼭짓점이 모두 $d^{-1}(\{c_1, c_3\})$에 있는 것과, $y_2$에서 $y_4$로 가는 경로 $Q$로서 지나는 꼭짓점이 모두 $d^{-1}(\{c_2, c_4\})$에 있는 것이 있다. $\{c_1, c_3\} \cap \{c_2, c_4\} = \emptyset$이므로 두 역상은 서로소이고, $P$와 $Q$는 꼭짓점을 함께 지나지 않는다. 한편 끼어드는 경로 보조정리의 (2)를 $(i_1, i_2, i_3, i_4) = (1, 2, 3, 4)$로 쓰면 $(x_1, x_2, x_3, x_4) = (y_1, y_2, y_3, y_4)$가 그 항목의 (1)의 네 등식을 만족하고, $\rho$는 평면 회전계이므로 같은 항목의 (1)에 의해 그런 $P$와 $Q$는 없다. 이것은 어긋나므로 (다)는 일어나지 않는다.

(가), (나), (다) 가운데 하나는 반드시 성립하고((가)도 (나)도 아니면 (다)이다), 어느 경우든 $G$의 올바른 $5$-색칠이 있다. 귀납이 끝났다.

모든 그래프의 꼭짓점의 개수는 자연수이므로 평면 회전계를 갖는 모든 그래프에 올바른 $5$-색칠이 있고, 꼭짓점 색칠과 채색수의 (2)에 의해 $\chi(G) \le 5$이다.
:::

## 예시와 반례

:::example[꼭짓점 $0$을 오각형에 이은 그래프에서 맞바꾸기]
[[low-degree-vertex-in-planar-rotation-system|평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점]]의 예시 '$K_4$와 꼭짓점 $0$을 사이클에 이은 그래프'의 평면 회전계를 쓰고, 꼭짓점 $0$을 지운 사이클 $1, 2, 3, 4, 5, 1$을 $d(i) = i$로 칠합니다. 이것은 올바른 $5$-색칠이고 $0$의 이웃이 색 다섯을 모두 쓰므로 증명의 둘째 경우입니다. $d_0 = (0, 1)$로 잡으면 $y_i = i$, $c_i = i$입니다. 색 $1$, $3$인 꼭짓점은 $1$과 $3$이고 둘은 인접하지 않으므로 $H_1$에는 변이 없고, $y_1 = 1$을 포함하는 켐페 사슬은 $\{1\}$입니다. $y_3 = 3$이 여기 없으므로 (가)이고, 꼭짓점 $1$의 색을 $3$으로 바꾸면 이웃의 색이 $\{3, 2, 4, 5\}$가 되어 $0$에 색 $1$을 줍니다. 결과는 $0, 1, 2, 3, 4, 5$에 차례로 $1, 3, 2, 3, 4, 5$이고 올바른 색칠입니다.
:::

:::example[$K_4$는 색 넷이 필요하다]
$K_4$는 [[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)에 의해 평면 회전계를 갖고, [[bounds-for-chromatic-number|채색수의 어림]]의 (2)에 의해 $\chi(K_4) = 4$입니다. 그래서 평면 회전계를 갖는 모든 그래프를 색 셋으로 칠할 수는 없습니다. 이 정리의 $5$와 이 예의 $4$ 사이에 대해 출처들은 평면 그래프의 사색 정리를 소개합니다. 이 사이트는 그것을 증명하지 않습니다. 평면 회전계를 갖는 그래프가 평면에 그릴 수 있는 그래프와 같다는 것은 강의 "조르당 곡선 정리와 평면의 위상"에서 증명합니다.
:::

:::counterexample[$K_6$]
$K_6$은 모든 꼭짓점의 차수가 $5$이고 $\chi(K_6) = 6$입니다. 이웃 다섯이 늘 색 다섯을 모두 써서 증명의 둘째 경우에 빠지는데, 아무 두 꼭짓점이 인접하므로 (가)와 (나)의 켐페 사슬은 늘 $y_3$, $y_4$를 품고 (다)가 됩니다. (다)를 막는 것이 평면 회전계였는데, $K_6$은 평면 회전계를 갖지 않으므로([[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)) 그 단계가 작동하지 않습니다.
:::

## 확인 질문

:::check[증명의 둘째 경우에서 마주 보는 두 쌍 대신 이웃한 두 쌍 $(y_1, y_2)$와 $(y_3, y_4)$의 켐페 사슬을 보면 왜 안 되는가?]
둘레의 차례에서 $y_1, y_2$와 $y_3, y_4$는 엇갈리지 않으므로, $y_1$–$y_2$ 경로와 $y_3$–$y_4$ 경로가 꼭짓점을 함께 지나지 않아도 끼어드는 경로 보조정리와 어긋나지 않습니다. 그 보조정리의 (1)은 차례가 $x_1, x_2, x_3, x_4$일 때 $x_1$–$x_3$ 경로와 $x_2$–$x_4$ 경로에 대해서만 말하므로, (다)에서 모순을 얻으려면 마주 보는 두 쌍 $(y_1, y_3)$과 $(y_2, y_4)$를 골라야 합니다.
:::

:::check[$v$의 차수가 $4$ 이하이면 증명의 어느 경우가 되는가?]
첫째 경우입니다. $|B| \le |\Gamma_G(v)| \le 4 < 5$이므로 $B \ne \{1, \dots, 5\}$이고, 남는 색으로 $v$를 칠합니다.
:::
