---
title: 그릴 수 없는 그래프와 오색 정리
title_en: Graphs That Cannot Be Drawn and the Five Colour Theorem
aliases: ["K5 와 K3,3 은 평면에 그릴 수 없다", 평면에 그릴 수 있는 그래프의 오색 정리, 변 위에 꼭짓점 더하기, "K5 and K3,3 are not planar", five colour theorem for planar graphs, subdivision]
kind: corollary
field: combinatorics
msc: ["05C10", "05C15"]
level: undergrad
summary: 평면에 그릴 수 있다는 것이 평면 회전계를 갖는다는 것과 같은 조건이므로, 회전계로 증명한 정리들이 그림에 대한 정리가 된다. 꼭짓점이 다섯인 완전그래프와 세 꼭짓점씩의 완전 이분 그래프는 평면에 그릴 수 없고, 평면에 그릴 수 있는 그래프는 변이 적고 차수가 5 이하인 꼭짓점을 가지며 다섯 색으로 칠할 수 있다. 변 위에 꼭짓점을 더하거나 빼는 것은 그릴 수 있는지를 바꾸지 않는다.
requires: [graph, subgraph, graph-isomorphism, bipartite-graph, degree-and-handshake-lemma, graph-coloring, drawing-of-a-graph, arcs-do-not-separate-the-plane, planar-rotation-systems-can-be-drawn, planar-rotation-system, k5-and-k33-have-no-planar-rotation-system, edge-bound-for-planar-rotation-systems, low-degree-vertex-in-planar-rotation-system, five-color-theorem]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Lemma 5.10.3, Theorem 5.10.4, Lemma 5.10.5, Theorem 5.10.6 (pp.127–128), Exercises 5.10 의 1번 (p.128); 1.1 Examples (p.10), Exercises 1.1 의 9번, 10번 (p.11)"
    checked: original
    note: "출처의 네 진술이 차례로 (3)의 앞 문장, (2)의 n = 5 인 경우, (4)의 앞 문장, (5)이다. 출처의 Lemma 5.10.3 은 연결 그래프에 대한 것이고 이 항목의 (3)은 연결 그래프가 아니어도 된다. 연습문제 1번은 K_{3,3} 이 planar 가 아님을 보이고 그 채색수를 구하라고 하며, 이분 그래프에 대해 Lemma 5.10.3 과 같은 보조정리를 증명하라는 도움말을 붙인다. (3)의 뒤 문장이 그 보조정리이다. 1.1절은 K_5 를 변이 가로지르지 않게 그릴 수 없다는 것을 몇 분 그려 보면 납득할 것이라고 적고, 연습문제 1.1 의 9번과 10번은 K_5 와 K_{3,3} 을 가로지르는 곳이 한 쌍뿐이게 그리라고 한다. 출처의 오색 정리의 증명은 번갈아 칠해진 경로와 v 가 이루는 사이클의 안과 밖에 v 의 이웃 v_2 와 v_4 가 하나씩 있다고 하며, 그 까닭은 따로 적지 않는다. 이 항목은 그 부분을 회전계로 증명한 강의 '그래프 이론 2'의 정리를 인용한다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs, source/sec_gt-planar.ptx:480–517, 548–591, 610–661; 같은 절의 K_{2,3} 의 두 그림 :70–134, 정육면체의 그림 :726–745; Additional Exercises 12번, 13번, source/exercises/gt-planar.ptx:233–271; 2.5 Coloring, 소절 Coloring Vertices, source/sec_gt-coloring.ptx:315–343; 2.5 Additional Exercises, source/exercises/gt-coloring.ptx:183–216, 354–364; 2.8 Chapter Summary 의 Chapter Review, source/exercises/gt-conc.ptx:530–621"
    checked: original
    note: "출처는 K_5 와 K_{3,3} 이 planar 가 아님을 오일러 공식으로 증명한다. 어떤 m, n 에서 K_n 과 K_{m,n} 이 planar 인지 묻는 물음(515)의 답이 (2)이다. 예시 '세 집과 세 공급원'은 출처가 K_{3,3} 이 planar 가 아니라는 것이 그 답이라고 적는 퍼즐(610–613)이다. 출처는 K_{2,3} 을 변이 엇갈리지 않게 다시 그려 보인다((2)의 K_{2,n} 에서 n = 3 인 경우). 연습문제 12번은 e ≤ 3v − 6 을, 13번은 차수가 5 이하인 꼭짓점이 있음을 증명하라고 한다((3)과 (4)의 앞 문장). 출처는 (5)보다 강한 사색 정리를 증명 없이 진술하고, 2.5절의 연습문제는 채색수가 6 이하임을 증명하라고 한다. Chapter Review 의 풀이는 K_{n,n} 이 planar 인 것은 n < 3 일 때뿐이라 하고, K_{3,4} 는 K_{3,3} 을 부분그래프로 가지므로 planar 가 아니라고 한다((2)와 (1)). 확인 질문 '정육면체의 꼭짓점과 모서리로 만든 그래프에 변을 더해, 평면에 그릴 수 있는 이분 그래프로 남게 할 수 있는가?'의 그래프는 출처가 작은 정사각형을 큰 정사각형 안에 넣어 그리고(726–745), 2.5절의 연습문제가 두 색으로 칠해 이분 그래프라고 하는 것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:3, 90–128, 148–161; 장 Graph Theory 의 첫머리, source/ch_graphs.ptx:9; Exercises, source/s_graphs_exercises.ptx:467–494, 573–577"
    checked: original
    note: "출처는 세 집에 물, 전기, 가스를 선이 가로지르지 않게 잇는 문제로 장을 시작하고 그 그래프가 K_{3,3} 이라고 한다. 예시 '세 집과 세 공급원'과 같은 문제이다. 이어 m ≤ 3n − 6 을 증명하고, 그것으로 K_5 가, 따라서 n ≥ 5 인 K_n 이 planar 가 아니라고 한다. K_{3,3} 은 이 부등식을 만족하지만 planar 가 아니라는 것도 적는다(105–108). 반례 '변이 적은데 그릴 수 없는 그래프'와 같은 대상, 같은 결론이다. (6)의 바꾼 그래프를 출처는 elementary subdivision 이라 하고(114), planar 가 아닌 그래프의 elementary subdivision 은 planar 가 아니라고 증명 없이 말한다(117). 쿠라토프스키 정리는 증명 없이 진술한다. 연습문제의 한 풀이는 차수가 4 이상인 꼭짓점이 다섯 개가 되지 않아 K_5 의 세분이 없다고 한다. 반례 '변 위에 꼭짓점을 하나 더한 $K_{3,3}$'에서 K_5 를 제외하는 까닭과 같은 논법이다. 다른 연습문제는 K_5 에서 변 하나를 뺀 그래프를 그리라고 하고, 차수가 5 이하인 꼭짓점이 있음을 보이라고 한다. 예시 '세 집과 세 공급원'은 K_{3,3} 에서 변 하나를 뺀 그래프를 그린다. 출처는 Heawood 가 모든 planar 그래프의 채색수가 5 이하임을 보였다고 적고, 증명은 하지 않는다."
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:49–58 (Description); 05C10-KuratowskisTheorem.tex:29"
    checked: original
    note: "출처는 K_4 보다 큰 완전그래프는 planar 가 아니라고 증명 없이 적고 K_4 의 그림을 보인다((2)의 첫 문장). 쿠라토프스키 정리의 진술은 K_5 나 K_{3,3} 과 동형인 부분그래프뿐 아니라 그 세분인 부분그래프도 말한다. 반례 '변 위에 꼭짓점을 하나 더한 $K_{3,3}$'은 (1)의 조건만으로는 모자라 세분까지 보아야 하는 경우이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.2 Drawing graphs, Example 2.2.2 의 (c), pp. 13–14; 6.8 Some recent results, p. 319"
    checked: original
    note: "출처는 K_5 를 두 곡선이 한 번만 만나게 그린 뒤 만나는 곳을 모두 없앨 수 있느냐고 묻고, 답은 'no' 이며 평면에 그린 곡선에 관한 위상수학의 문제라고 적는다. 증명은 다른 책을 가리킨다. (2)의 n = 5 인 경우가 그 답이다. 6.8절은 사색 정리를 증명 없이 소개한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이다. 완전그래프 $K_n$은 [[graph|그래프]], 이분 그래프와 $K_{m,n}$은 [[bipartite-graph|이분 그래프]], 부분그래프와 $G - e$는 [[subgraph|부분그래프]], 동형은 [[graph-isomorphism|그래프의 동형]], 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이고, "평면에 그릴 수 있다"는 [[drawing-of-a-graph|그래프의 그림]]의 것이다. 다음이 성립한다.

1. (그릴 수 없는 그래프) $n \ge 5$인 $K_n$이나 $m, n \ge 3$인 $K_{m,n}$과 동형인 부분그래프를 $G$가 가지면 $G$를 평면에 그릴 수 없다.
2. (완전그래프와 완전 이분 그래프) 자연수 $n$에 대하여 $K_n$을 평면에 그릴 수 있는 것은 정확히 $n \le 4$일 때이다. 자연수 $m$, $n$에 대하여 $K_{m,n}$을 평면에 그릴 수 있는 것은 정확히 $m \le 2$이거나 $n \le 2$일 때이다. 특히 $K_5$와 $K_{3,3}$은 평면에 그릴 수 없다.
3. (변의 개수) $G$를 평면에 그릴 수 있고 $|V| \ge 3$이면 $|E| \le 3|V| - 6$이다. $G$가 이분 그래프이기도 하면 $|E| \le 2|V| - 4$이다.
4. (차수가 작은 꼭짓점) $G$를 평면에 그릴 수 있으면 $\deg_G(v) \le 5$인 $v \in V$가 있다. $G$가 이분 그래프이기도 하면 $\deg_G(v) \le 3$인 $v \in V$가 있다.
5. (오색 정리) $G$를 평면에 그릴 수 있으면 $\chi(G) \le 5$이다.
6. (변 위에 꼭짓점 더하기) $e = \{x, y\} \in E$이고 $w \notin V$라 하자. $e$를 지우고 $w$를 지나는 두 변으로 바꾼 그래프
   $$
   \begin{aligned}
   \bigl(&V \cup \{w\}, \\
   &(E - \{e\}) \cup \{\{x, w\}, \{w, y\}\}\bigr)
   \end{aligned}
   $$
   를 평면에 그릴 수 있는 것은 정확히 $G$를 평면에 그릴 수 있을 때이다.
:::

:::english
Let $G = (V, E)$ be a graph. Complete graphs $K_n$ are as in the entry on graphs, bipartite graphs and $K_{m,n}$ as in the entry on bipartite graphs, subgraphs and $G - e$ as in the entry on subgraphs, isomorphism as in the entry on isomorphism of graphs, the degree $\deg_G(v)$ as in the entry on degrees, and the chromatic number $\chi(G)$ as in the entry on vertex colourings; the phrase "can be drawn in the plane" is as in the entry on drawings of a graph. The following hold.

1. (Graphs that cannot be drawn) If $G$ has a subgraph isomorphic to $K_n$ with $n \ge 5$ or to $K_{m,n}$ with $m, n \ge 3$, then $G$ cannot be drawn in the plane.
2. (Complete and complete bipartite graphs) For a natural number $n$, the graph $K_n$ can be drawn in the plane if and only if $n \le 4$. For natural numbers $m$, $n$, the graph $K_{m,n}$ can be drawn in the plane if and only if $m \le 2$ or $n \le 2$. In particular $K_5$ and $K_{3,3}$ cannot be drawn in the plane.
3. (Number of edges) If $G$ can be drawn in the plane and $|V| \ge 3$, then $|E| \le 3|V| - 6$. If $G$ is also bipartite, then $|E| \le 2|V| - 4$.
4. (Vertices of small degree) If $G$ can be drawn in the plane, then there is $v \in V$ with $\deg_G(v) \le 5$. If $G$ is also bipartite, then there is $v \in V$ with $\deg_G(v) \le 3$.
5. (Five colour theorem) If $G$ can be drawn in the plane, then $\chi(G) \le 5$.
6. (Adding a vertex on an edge) Let $e = \{x, y\} \in E$ and $w \notin V$. The graph obtained by deleting $e$ and replacing it by two edges through $w$,
   $$
   \begin{aligned}
   \bigl(&V \cup \{w\}, \\
   &(E - \{e\}) \cup \{\{x, w\}, \{w, y\}\}\bigr),
   \end{aligned}
   $$
   can be drawn in the plane if and only if $G$ can be drawn in the plane.
:::

## 직관

강의 "그래프 이론 2"는 평면 회전계를 갖는 그래프에 대해 변의 개수의 상한, 차수가 작은 꼭짓점, 오색 정리를 증명했습니다. 그 정리들은 다트의 순열에 관한 말이었고, 종이에 그린 그림에 대해서는 아무 말도 하지 않았습니다. 앞 항목에서 두 조건이 같다는 것을 보였으므로 이제 같은 결론이 그림에 대해 성립합니다. $K_5$의 그림이 없다는 것은 아무리 구불구불한 단순 호를 써도 없다는 뜻입니다.

(6)은 조금 다른 이야기입니다. 실 가운데에 구슬을 하나 끼워도 실이 지나는 자리는 그대로입니다. 그래서 그릴 수 있는지는 변 위에 차수가 $2$인 꼭짓점을 얼마나 더했는지와 상관이 없습니다. 그런데 구슬을 끼우면 $K_{3,3}$을 부분그래프로 갖던 그래프가 더는 갖지 않게 될 수 있습니다. 그래서 (1)의 조건은 그릴 수 없는 그래프를 모두 찾아내지 못합니다.

## 증명

:::idea
(1)부터 (5)까지는 앞 항목의 판정으로 "평면에 그릴 수 있다"를 "평면 회전계를 갖는다"로 바꾸고 강의 "그래프 이론 2"의 정리를 인용합니다. (6)은 단순 호를 가운데 점에서 자르거나, 끝점을 함께하는 두 단순 호를 잇는 것입니다.
:::

:::hint
$K_{1,n}$은 어떤 그릴 수 있는 그래프의 부분그래프와 동형입니까?
:::

:::hint
(6)에서 $w$의 두 변의 호는 어떤 점에서 만납니까? 두 호를 합친 것은 단순 호입니까?
:::

:::proof
[[planar-rotation-systems-can-be-drawn|평면 회전계는 그려진다]]의 (4)에 의해, 그래프를 평면에 그릴 수 있는 것은 그 그래프가 평면 회전계를 갖는 것과 같다. "그림 (2)"는 [[drawing-of-a-graph|그래프의 그림]]의 번호이다.

**(1).** [[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (4)이다.

**(2).** 첫 문장은 같은 항목의 (2)이다. $m, n \ge 3$이면 (1)에 의해 $K_{m,n}$을 그릴 수 없다. $n$이 자연수일 때 그림 (6)의 (iii)의 그래프는 $\{-1, 0\}$과 $\{1, \dots, n\}$ 위의 완전 이분 그래프이고 평면에 그릴 수 있다. 두 쪽의 원소의 개수가 $2$와 $n$이므로 $K_{2,n}$과도 $K_{n,2}$와도 동형이다. 여기서 $-1$을 지운 부분그래프는 $K_{1,n}$과도 $K_{n,1}$과도 동형이다. 그림 (2)에 의해 이 그래프들은 모두 평면에 그릴 수 있다.

**(3).** [[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]의 (3)이다.

**(4).** [[low-degree-vertex-in-planar-rotation-system|평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점]]의 (1)과 (3)이다.

**(5).** [[five-color-theorem|오색 정리]]이다.

**(6).** 바꾼 그래프를 $G'$이라 하자. $G - e$는 $G$의 부분그래프이고 $G'$의 부분그래프이다.

$\mathfrak{s}$가 $G$의 그림이라 하고, $\alpha$를 $\alpha(0) = \mathfrak{s}(x)$, $\alpha(1) = \mathfrak{s}(y)$인 $\mathfrak{s}(e)$의 매개화라 하자. $p = \alpha(1/2)$로 둔다. 그림 (1)의 (ii)에 의해 $\mathfrak{s}(e)$에서 양 끝을 뺀 것은 $\mathfrak{t} = \mathfrak{s}|_{G-e}$의 상과 만나지 않는다. $\mathfrak{t}$에 $w$의 자리 $p$를 더하고, 단순 호 $\alpha([0, 1/2])$와 $\alpha([1/2, 1])$을([[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (4)의 (i)) 차례로 $\{x, w\}$와 $\{w, y\}$의 호로 더한다. $\alpha$는 단사이므로 두 호는 $p$에서만 만난다. 그림 (4)의 (i)과 (ii)에 의해 $G'$의 그림을 얻는다.

거꾸로 $\mathfrak{s}'$이 $G'$의 그림이라 하자. 두 변 $\{x, w\}$, $\{w, y\}$의 호는 $\mathfrak{s}'(w)$에서만 만나고(그림 (1)의 (iii)) 이 점은 두 호의 공통의 끝점이므로, 합집합 $A$는 끝점이 $\mathfrak{s}'(x)$, $\mathfrak{s}'(y)$인 단순 호이다(같은 항목의 (4)의 (iii)). $\mathfrak{t}' = \mathfrak{s}'|_{G-e}$라 하자. $G - e$의 변은 $w$를 품지 않으므로 $\mathfrak{s}'(w) \notin |\mathfrak{t}'|$이고, 두 호에서 양 끝을 뺀 것도 $|\mathfrak{t}'|$과 만나지 않는다. 그러므로 $A \cap |\mathfrak{t}'| = \{\mathfrak{s}'(x), \mathfrak{s}'(y)\}$이고, 그림 (4)의 (ii)에 의해 $\mathfrak{t}'$에 $e$의 호 $A$를 더한 것은 $G$의 그림이다.
:::

## 예시와 반례

:::example[세 집과 세 공급원]
집 세 채를 물, 전기, 가스의 공급원 세 곳에 저마다 선으로 이으려 합니다. 선끼리 만나지 않게 땅 위에 이을 수 있을까요? 집과 공급원을 꼭짓점으로 보면 필요한 그래프는 $K_{3,3}$이고, (2)에 의해 그릴 수 없습니다. 선 하나를 포기하면 됩니다. 집 $1$과 공급원 $4$를 잇는 선을 뺀 나머지는 꼭짓점 $1$을 $5$와 $6$의 중간에 두어 그릴 수 있습니다. 예를 들어 $5$, $6$의 자리를 $-1$, $1$로, $1$, $2$, $3$의 자리를 $0$, $i$, $-i$로 하고 $5$와 $6$을 이 셋과 선분으로 이은 다음, $4$의 자리를 $2$로 하고 $2$, $3$과 선분으로 이으면 됩니다.
:::

:::counterexample[변 위에 꼭짓점을 하나 더한 $K_{3,3}$]
$K_{3,3}$의 변 하나 위에 (6)처럼 꼭짓점 $w$를 더한 그래프는 (6)에 의해 평면에 그릴 수 없습니다. 그런데 이 그래프는 $K_5$와도 $K_{3,3}$과도 동형인 부분그래프를 갖지 않습니다. 차수가 모두 $3$ 이하이므로 차수가 $4$인 꼭짓점이 필요한 $K_5$는 없습니다. $K_{3,3}$에는 차수가 $3$인 꼭짓점 여섯이 필요한데, 차수가 $3$인 꼭짓점은 처음의 여섯뿐이고 그 사이의 변은 $8$개라 $9$개가 되지 않습니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[변이 적은데 그릴 수 없는 그래프]
$K_{3,3}$은 $|E| = 9 \le 12 = 3|V| - 6$을 만족하지만 평면에 그릴 수 없습니다. (3)의 첫 부등식은 그릴 수 있기 위한 조건으로 충분하지 않습니다.
:::

## 확인 질문

:::check[꼭짓점 하나를 지우면 평면에 그릴 수 있게 되는 그래프의 채색수에 대해 (5)는 무엇을 말해 주는가?]
$6$ 이하라는 것입니다. 지운 꼭짓점을 $v$라 하면 (5)에 의해 $G - v$를 다섯 색으로 올바르게 칠할 수 있고, $v$를 여섯째 색으로 칠하면 됩니다. $K_5$가 그런 그래프이고 채색수는 $5$입니다.
:::

:::check[정육면체의 꼭짓점과 모서리로 만든 그래프에 변을 더해, 평면에 그릴 수 있는 이분 그래프로 남게 할 수 있는가?]
없습니다. 이 그래프는 이분 그래프이고 꼭짓점이 $8$개, 변이 $12$개입니다. 평면에 그릴 수 있는 이분 그래프의 변은 (3)에 의해 $2 \cdot 8 - 4 = 12$개 이하이므로 하나도 더할 수 없습니다. 이분 그래프로 남지 않아도 된다면 (3)이 주는 상한은 $18$개입니다.
:::
