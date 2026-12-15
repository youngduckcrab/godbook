---
title: 육색 정리
title_en: Six Color Theorem
aliases: [6색 정리, 평면 그래프의 육색 정리, six colour theorem, 6-color theorem]
kind: theorem
field: combinatorics
msc: ["05C15", "05C10"]
level: undergrad
summary: 평면 회전계를 갖는 그래프는 색 여섯으로 올바르게 칠할 수 있다. 곧 채색수가 6 이하이다. 차수가 5 이하인 꼭짓점을 지우고 꼭짓점의 개수에 대한 귀납으로 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, mathematical-induction, prime-number, well-ordering-principle, graph, degree-and-handshake-lemma, subgraph, graph-coloring, bounds-for-chromatic-number, kempe-chain, planar-rotation-system, k5-and-k33-have-no-planar-rotation-system, low-degree-vertex-in-planar-rotation-system]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Additional Exercises 의 8번과 9번 (source/exercises/gt-coloring.ptx:354–399); 2.5 Coloring, The Four Color Theorem 과 뒤 문단 (source/sec_gt-coloring.ptx:315–343); 2.8 Chapter Summary 의 Chapter Review 14번 (source/exercises/gt-conc.ptx:566–580)"
    checked: original
    note: "연습문제 8번은 육색 정리(모든 평면 그래프의 채색수가 6 이하)를 증명하라고 하고, 사색 정리를 쓰지 말되 모든 평면 그래프에 차수가 5 이하인 꼭짓점이 있다는 사실은 받아들여도 된다고 적는다. 풀이는 싣지 않는다. 이 항목은 그 사실을 '평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점'의 (1)로 증명해 쓴다. The Four Color Theorem(315–327)은 평면 그래프의 채색수가 4 이하라고 진술하고, 뒤 문단(329–343)은 이 정리를 증명하지 않으며 지금 알려진 증명은 컴퓨터로 633 개의 reducible configuration 을 확인해야 한다고 적는다. Chapter Review 14번은 K_7 의 채색수가 7 이라 하고 사색 정리의 대우로 K_7 이 평면 그래프가 아니라고 답한다(575–577). 반례 '$K_7$'과 같은 대상이고, 이 항목은 평면 회전계가 없다는 것을 'K₅와 K₃,₃은 평면 회전계를 갖지 않는다'의 (2)로 얻는다. 2.5절 연습문제 9번의 풀이는 오각형의 다섯 꼭짓점을 가운데 꼭짓점에 모두 이은 바퀴 그래프가 채색수 4 라고 그린다(377–396). 예시 '꼭짓점 $0$을 사이클에 이은 그래프에서 증명을 따라가기'의 그래프와 같고, 그 예시도 색 넷을 쓴다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, 사색 정리의 역사 문단 p.126 (cgt.txt:5807–5812); Theorem 5.10.6 의 증명 첫 문단, pp.127–128 (cgt.txt:5861–5870); 5.8 Graph Coloring, Corollary 5.8.11 뒤 문단 p.121 (cgt.txt:5567–5570)"
    checked: original
    note: "5.10절 첫머리는 사색 정리가 1976 년에 증명되었고, 1879 년 Kempe 의 증명에 1890 년 Heawood 가 오류를 찾았으며 Heawood 가 그 증명을 고쳐 다섯 색이면 충분하다는 것을 보였다고 적는다. 육색 정리는 따로 진술하지 않는다. Theorem 5.10.6(오색 정리)의 증명 첫 문단은 차수 5 이하인 꼭짓점 v 를 잡고 G − v 를 귀납 가정으로 칠한 뒤, v 의 이웃이 색을 네 가지 이하만 쓰면 v 를 남는 색으로 칠한다. 이 항목의 증명은 이 단계만으로 색이 여섯일 때 끝난다. 5.8절(p.121)은 K_n 에서 ∆ = n − 1, χ = n 이라 적는다. 반례 '$K_7$'은 그 n = 7 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, $G - v$는 [[subgraph|부분그래프]]의 것이며, $k$-색칠, 올바른 색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다. 평면 회전계를 갖는 그래프는 [[planar-rotation-system|평면 회전계]]의 것이다.

$G$가 평면 회전계를 갖는 그래프이면 $G$의 올바른 $6$-색칠이 있다. 따라서 $\chi(G) \le 6$이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을 쓴다.
:::

:::english
Graphs, vertices and the neighborhood $\Gamma_G(v)$ are as in the entry on graphs, $G - v$ is as in the entry on subgraphs, and $k$-colorings, proper colorings and the chromatic number $\chi(G)$ are as in the entry on vertex colorings. Graphs with a planar rotation system are as in the entry on planar rotation systems.

If $G$ is a graph with a planar rotation system, then $G$ has a proper $6$-coloring. Hence $\chi(G) \le 6$.

The proof uses, for the order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry.
:::

## 직관

평면 회전계를 갖는 그래프에는 차수가 $5$ 이하인 꼭짓점 $v$가 있습니다. $v$를 지운 그래프도 평면 회전계를 가지므로, 꼭짓점이 하나 적은 그래프로서 먼저 색 여섯으로 칠할 수 있다고 해 봅니다. $v$의 이웃은 다섯 이하라서 색을 많아야 다섯 가지 쓰고, 여섯째 색이 남습니다. 그 색으로 $v$를 칠하면 됩니다.

색이 다섯뿐이면 이 논법은 이웃 다섯이 색 다섯을 모두 쓰는 경우에서 막힙니다. 그 경우를 켐페 사슬로 푸는 것이 오색 정리입니다.

## 증명

:::idea
꼭짓점의 개수에 대한 귀납. 차수가 $5$ 이하인 꼭짓점 $v$를 지운 그래프를 칠하면, $v$의 이웃이 쓰는 색은 다섯 이하이므로 남는 색이 있다.
:::

:::hint
$d$가 $G - v$의 올바른 $6$-색칠이면 $|d(\Gamma_G(v))| \le |\Gamma_G(v)|$입니다. 이것이 $6$보다 작으면 무엇을 할 수 있나요?
:::

:::proof
자연수 $n$마다 다음 명제를 생각한다: 꼭짓점이 $n$개이고 평면 회전계를 갖는 모든 그래프에 올바른 $6$-색칠이 있다. 이것을 [[mathematical-induction|수학적 귀납법]]으로 증명한다.

$n = 1$이면 $G = (V, E)$에서 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)에 의해 $\chi(G) \le |V| = 1 \le 6$이므로, 같은 항목의 (2)에 의해 $G$의 올바른 $6$-색칠이 있다.

$n$에 대하여 명제가 참이라 하고, $G = (V, E)$가 꼭짓점이 $n + 1$개이고 평면 회전계를 갖는 그래프라 하자. [[low-degree-vertex-in-planar-rotation-system|평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점]]의 (1)에 의해 $\deg_G(v) \le 5$인 $v \in V$가 있다. $|V| = n + 1 \ge 2$이므로 $V \ne \{v\}$이고, [[subgraph|부분그래프]]의 (6)에 의해 $G - v$는 꼭짓점이 $n$개이며, [[planar-rotation-system|평면 회전계]]의 (3)에 의해 평면 회전계를 갖는 그래프이다. 귀납 가정에 의해 $G - v$의 올바른 $6$-색칠 $d$가 있다.

[[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해
$$
|d(\Gamma_G(v))| \le |\Gamma_G(v)| = \deg_G(v) \le 5
$$
이다. $d(\Gamma_G(v)) = \{1, \dots, 6\}$이라면 이 집합의 원소가 $6$개여서 어긋난다. $d(\Gamma_G(v)) \subseteq \{1, \dots, 6\}$이고 두 집합이 같지 않으므로 $l \in \{1, \dots, 6\}$이면서 $l \notin d(\Gamma_G(v))$인 $l$이 있다. [[kempe-chain|켐페 사슬과 맞바꾸기]]의 (4)에 의해 $v$에서의 값이 $l$이고 $V - \{v\}$에서 $d$와 같은 함수는 $G$의 올바른 $6$-색칠이다. 귀납이 끝났다.

꼭짓점 집합은 공집합이 아닌 유한집합이므로 모든 그래프의 꼭짓점의 개수는 자연수이고, 따라서 평면 회전계를 갖는 모든 그래프에 올바른 $6$-색칠이 있다. 꼭짓점 색칠과 채색수의 (2)에 의해 $\chi(G) \le 6$이다.
:::

## 예시와 반례

:::example[꼭짓점 $0$을 사이클에 이은 그래프에서 증명을 따라가기]
[[low-degree-vertex-in-planar-rotation-system|평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점]]의 예시 '$K_4$와 꼭짓점 $0$을 사이클에 이은 그래프'의 그래프에서 차수가 $5$인 꼭짓점 $0$을 지우면 사이클 $1, 2, 3, 4, 5, 1$이 남습니다. 이것을 $1, 2, 1, 2, 3$으로 칠하면 올바르고, 꼭짓점 $0$의 이웃이 쓰는 색은 $\{1, 2, 3\}$이므로 $0$에 색 $4$를 주면 $G$의 올바른 $6$-색칠(실제로는 색 넷만 쓴 것)이 됩니다.
:::

:::counterexample[$K_7$]
$K_7$은 모든 꼭짓점의 차수가 $6$이고, [[bounds-for-chromatic-number|채색수의 어림]]의 (2)에 의해 $\chi(K_7) = 7$입니다. 차수가 $5$ 이하인 꼭짓점이 없으므로 이 증명의 첫 단계가 시작되지 않고, 실제로 색 여섯으로 칠할 수 없습니다. [[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)에 의해 $K_7$은 평면 회전계를 갖지 않으므로 이 정리와 어긋나지 않습니다.
:::

## 확인 질문

:::check[증명에서 $G - v$가 평면 회전계를 갖는다는 것은 무엇으로 아는가?]
[[planar-rotation-system|평면 회전계]]의 (3)입니다. 평면 회전계를 부분그래프로 내리면 평면 회전계이고, $V \ne \{v\}$일 때 $G - v$는 $G$의 부분그래프입니다. 이것이 없으면 귀납 가정을 $G - v$에 쓸 수 없습니다.
:::

:::check[같은 논법으로 색 다섯이면 어디서 막히는가?]
$|d(\Gamma_G(v))| \le 5$에서 $d(\Gamma_G(v)) = \{1, \dots, 5\}$일 수 있습니다. 곧 $v$의 차수가 $5$이고 이웃 다섯이 색 다섯을 모두 쓰면 남는 색이 없습니다.
:::
