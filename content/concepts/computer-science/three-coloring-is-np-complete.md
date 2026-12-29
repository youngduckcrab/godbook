---
title: 3-색칠 문제
title_en: The 3-Coloring Problem
aliases: [3색칠 문제, 그래프의 3-색칠 문제, 세 가지 색으로 칠하기, 3COL, 3-colorability, graph 3-coloring problem, 3-coloring is NP-complete]
kind: theorem
field: computer-science
msc: ["68Q17", "05C15"]
level: undergrad
summary: 이웃한 꼭짓점의 색이 다르게 세 가지 색으로 칠할 수 있는 그래프의 언어는 NP 완전이다. 논리곱 표준형의 변수마다 꼭짓점 둘을, 절마다 여섯 개짜리 부품을 두고, 절의 리터럴 가운데 하나가 참의 색일 때만 부품이 칠해지게 한다. 두 가지 색으로 칠할 수 있는 그래프의 언어는 P 에 속한다.
requires: [three-sat-is-np-complete, cnf-formula, np-complete-language, polynomial-time-reduction, class-np, codes-of-graphs-and-reachability, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, truth-assignment, graph, graph-coloring, bipartite-graph]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/Coloring.lean:198 (KColoring.mem_NP), 209–250 (toThreeColoring), 491 (toThreeColoring_mem_iff), 822 (polyTimeReducible_ThreeSAT_ThreeColoring), 846 (ThreeColoring_npComplete), 862 (KColoring_npComplete)"
    checked: original
    note: "세 색을 정하는 삼각형, 변수마다의 삼각형, 절마다의 부품으로 된 환원의 짜임이 이 항목과 같다. 출처의 부품은 꼭짓점 하나에서 시작해 리터럴마다 삼각형 하나를 잇는 사슬이어서 절의 길이가 얼마여도 되고, 이 항목의 부품은 길이가 3 인 절에 맞춘 삼각형 두 개이다. 출처는 3 이상인 모든 k 에서 k-색칠 문제가 NP 완전이라는 것까지 보인다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1643–1701 (3-Färbbarkeit 의 정의와 NP 완전성)"
    checked: original
    note: "출처는 3SAT 가 아니라, 절마다 참인 리터럴과 거짓인 리터럴이 모두 있어야 하는 문제 NAE-SAT 에서 환원하고 절마다 삼각형 하나만 둔다. 변수마다 두 꼭짓점을 두고 둘을 공통의 꼭짓점 하나에 잇는 부분은 이 항목과 같다. 출처는 삼각형의 꼭짓점을 반대인 리터럴의 꼭짓점에 잇는다. 반례 '절마다 삼각형 하나만 두면'은 비슷한 부품을 3SAT 에 쓴 것이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:25194–25223 (3COL 이 NP 에 속한다는 풀이 예), 3765–3808 (이분 그래프인지 색칠로 정하는 풀이 예), 30742–30747 (연습문제)"
    checked: original
    note: "색칠을 증명서로 삼아 3COL 이 NP 에 속한다는 것을 보인다. 두 색을 번갈아 칠해 이분 그래프인지 정하는 풀이 예는 (5)와 같은 대상을 다룬다. 출처의 연습문제는 2-색칠 문제의 여집합을 비결정적 로그 공간에서 판정하는 것을 묻는다."
  - ref: barak-introduction-tcs
    loc: "lec_10_efficient_alg.md:529–531 (연습문제)"
    checked: original
    note: "이분 그래프인지 판정하는 문제가 다항 시간에 풀린다는 사실을 주고, 꼭짓점을 클리크 둘로 나누는 문제에 쓰게 하는 연습문제이다. 주어진 사실이 (5)와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]], 올바른 $k$-색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 그래프의 부호 $\langle G \rangle$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]], 리터럴, 절, CNF, $m(C)$, 부호 $\langle C \rangle \in U^*$, $\mathrm{3SAT}$는 [[cnf-formula|논리곱 표준형과 그 부호]], 할당은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다.

**3-색칠 문제.** $m \ge 1$이고 $G$가 꼭짓점이 $1, \dots, m$이며 올바른 $3$-색칠이 있는 그래프일 때의 부호 $\langle G \rangle$ 전체의 언어를 $\mathrm{3COL} \subseteq \{0, 1, \#\}^*$로 쓴다. 매듭 다이어그램의 $3$-색칠과는 다른 말이다.

**정리.** $\mathrm{3COL}$은 NP 완전이다.

**절에서 그래프로.** $C$가 절이 차례로 $K_1, \dots, K_J$($J \ge 0$)이고 모든 절의 길이가 $3$인 CNF라 하고 $M = m(C)$로 두자. 그래프 $H_C$의 꼭짓점은 $1, \dots, 3 + 2M + 6J$이고, 다음과 같이 이름을 붙인다. $1 \le i \le M$, $1 \le j \le J$, $1 \le s \le 6$이다.

| 꼭짓점 | 번호 |
|---|---|
| 중립 꼭짓점, 참 꼭짓점, 거짓 꼭짓점 | $1$, $2$, $3$ |
| 리터럴 $(\mathtt{+}, i)$의 꼭짓점 $\eta(\mathtt{+}, i)$ | $2i + 2$ |
| 리터럴 $(\mathtt{-}, i)$의 꼭짓점 $\eta(\mathtt{-}, i)$ | $2i + 3$ |
| $j$번째 절의 부품의 꼭짓점 $g_{j,s}$ | $3 + 2M + 6(j - 1) + s$ |

$H_C$의 변은 다음 표의 것이 전부이다. 부품의 줄에서 $K_j$의 리터럴은 차례로 $l_1$, $l_2$, $l_3$이다. $C$에 나오지 않는 번호 $i \le M$에도 두 꼭짓점과 세 변을 둔다.

| 부분 | 변 |
|---|---|
| 바탕 | $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ |
| 번호 $i$마다 | $\{\eta(\mathtt{+}, i), \eta(\mathtt{-}, i)\}$, $\{1, \eta(\mathtt{+}, i)\}$, $\{1, \eta(\mathtt{-}, i)\}$ |
| 절 $K_j$마다, 앞의 삼각형 | $\{g_{j,1}, g_{j,2}\}$, $\{g_{j,1}, g_{j,3}\}$, $\{g_{j,2}, g_{j,3}\}$ |
| 뒤의 삼각형 | $\{g_{j,4}, g_{j,5}\}$, $\{g_{j,4}, g_{j,6}\}$, $\{g_{j,5}, g_{j,6}\}$ |
| 두 삼각형 사이 | $\{g_{j,3}, g_{j,4}\}$ |
| 리터럴과 잇는 변 | $\{\eta(l_1), g_{j,1}\}$, $\{\eta(l_2), g_{j,2}\}$, $\{\eta(l_3), g_{j,5}\}$ |
| 바탕과 잇는 변 | $\{g_{j,6}, 1\}$, $\{g_{j,6}, 3\}$ |

다음이 성립한다. $C$와 $H_C$는 위와 같다.

1. (부품)
   - (i) $a, b, q \in \{1, 2, 3\}$이라 하자. $x \ne a$, $y \ne b$이고 $x$, $y$, $q$가 서로 다른 $x, y \in \{1, 2, 3\}$이 있는 것은 정확히 $a \ne b$이거나 $q = a$일 때이다.
   - (ii) $\{n, t, f\} = \{1, 2, 3\}$이고 $a_1, a_2, a_3 \in \{t, f\}$라 하자. 다음 네 조건을 모두 만족하는 $x_1, \dots, x_6 \in \{1, 2, 3\}$이 있는 것은 정확히 $a_1$, $a_2$, $a_3$ 가운데 $t$가 있을 때이다: $x_1$, $x_2$, $x_3$은 서로 다르고 $x_4$, $x_5$, $x_6$도 서로 다르다; $x_3 \ne x_4$이다; $x_1 \ne a_1$, $x_2 \ne a_2$, $x_5 \ne a_3$이다; $x_6 \ne n$이고 $x_6 \ne f$이다.
2. (색칠과 할당)
   - (i) $c$가 $H_C$의 올바른 $3$-색칠이면 $c(1)$, $c(2)$, $c(3)$은 서로 다르고, $1 \le i \le M$일 때 $c(\eta(\mathtt{+}, i))$와 $c(\eta(\mathtt{-}, i))$ 가운데 하나는 $c(2)$, 다른 하나는 $c(3)$이다. $1 \le i \le M$에서 "$v(p_i) = 1$인 것은 정확히 $c(\eta(\mathtt{+}, i)) = c(2)$일 때이다"인 할당 $v$는 모두 $C$를 만족한다.
   - (ii) 할당 $v$가 $C$를 만족하면, $c(1) = 1$, $c(2) = 2$, $c(3) = 3$이고 번호가 $M$ 이하인 리터럴 $l$마다 $v$가 $l$을 만족하면 $c(\eta(l)) = 2$, 아니면 $c(\eta(l)) = 3$인 $H_C$의 올바른 $3$-색칠 $c$가 있다.
   - (iii) $C$가 만족가능한 것은 정확히 $H_C$에 올바른 $3$-색칠이 있을 때이다.
3. (환원) $z \in U^*$가 모든 절의 길이가 $3$인 CNF $C$의 부호이면 값이 $\langle H_C \rangle$이고, 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이고 $\mathrm{3SAT}$를 $\mathrm{3COL}$로 다항 시간에 환원한다.
4. (큰 물음과의 관계) $\mathrm{3COL} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
5. (두 가지 색) 그래프에 올바른 $2$-색칠이 있는 것은 정확히 이분 그래프일 때이다. 꼭짓점이 $1, \dots, m$($m \ge 1$)이고 올바른 $2$-색칠이 있는 그래프의 부호 전체의 언어는 $\mathsf{P}$에 속한다.
6. (채색수) $C$가 만족가능하면 $\chi(H_C) = 3$이고, 만족가능하지 않으면 $\chi(H_C) = 4$이다.
:::

:::english
Graphs, vertices and edges are as in "Graph", proper $k$-colorings and the chromatic number $\chi(G)$ are as in "Vertex Coloring and Chromatic Number", and bipartite graphs are as in "Bipartite Graph". The code $\langle G \rangle$ of a graph is as in "Codes of Graphs and the Reachability Problem"; literals, clauses, CNFs, $m(C)$, codes $\langle C \rangle \in U^*$ and $\mathrm{3SAT}$ are as in "Conjunctive Normal Forms and Their Codes"; assignments are as in "Truth Assignment and the Truth Value of a Formula". $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ is as in "Certificates and the Class NP", polynomial-time reductions are as in "Polynomial-Time Reduction", and NP-completeness is as in "NP-Complete Languages". The values of assignments are written $1$ and $0$.

**The 3-coloring problem.** The language of the codes $\langle G \rangle$ of all graphs $G$ that have vertices $1, \dots, m$ for some $m \ge 1$ and have a proper $3$-coloring is written $\mathrm{3COL} \subseteq \{0, 1, \#\}^*$. This is different from a $3$-coloring of a knot diagram.

**Theorem.** $\mathrm{3COL}$ is NP-complete.

**From clauses to a graph.** Let $C$ be a CNF with clauses $K_1, \dots, K_J$ ($J \ge 0$) in order, all of length $3$, and put $M = m(C)$. The vertices of the graph $H_C$ are $1, \dots, 3 + 2M + 6J$, and they are named as follows. Here $1 \le i \le M$, $1 \le j \le J$ and $1 \le s \le 6$.

| Vertex | Number |
|---|---|
| The neutral vertex, the true vertex, the false vertex | $1$, $2$, $3$ |
| The vertex $\eta(\mathtt{+}, i)$ of the literal $(\mathtt{+}, i)$ | $2i + 2$ |
| The vertex $\eta(\mathtt{-}, i)$ of the literal $(\mathtt{-}, i)$ | $2i + 3$ |
| The vertex $g_{j,s}$ of the gadget of the $j$-th clause | $3 + 2M + 6(j - 1) + s$ |

The edges of $H_C$ are exactly those in the following table. In the rows for the gadget, the literals of $K_j$ are $l_1$, $l_2$, $l_3$ in order. Two vertices and three edges are present also for indices $i \le M$ that do not occur in $C$.

| Part | Edges |
|---|---|
| Base | $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ |
| For each index $i$ | $\{\eta(\mathtt{+}, i), \eta(\mathtt{-}, i)\}$, $\{1, \eta(\mathtt{+}, i)\}$, $\{1, \eta(\mathtt{-}, i)\}$ |
| For each clause $K_j$, the first triangle | $\{g_{j,1}, g_{j,2}\}$, $\{g_{j,1}, g_{j,3}\}$, $\{g_{j,2}, g_{j,3}\}$ |
| The second triangle | $\{g_{j,4}, g_{j,5}\}$, $\{g_{j,4}, g_{j,6}\}$, $\{g_{j,5}, g_{j,6}\}$ |
| Between the two triangles | $\{g_{j,3}, g_{j,4}\}$ |
| Edges to the literals | $\{\eta(l_1), g_{j,1}\}$, $\{\eta(l_2), g_{j,2}\}$, $\{\eta(l_3), g_{j,5}\}$ |
| Edges to the base | $\{g_{j,6}, 1\}$, $\{g_{j,6}, 3\}$ |

The following hold, with $C$ and $H_C$ as above.

1. (The gadget)
   - (i) Let $a, b, q \in \{1, 2, 3\}$. There are $x, y \in \{1, 2, 3\}$ with $x \ne a$, $y \ne b$ and $x$, $y$, $q$ distinct if and only if $a \ne b$ or $q = a$.
   - (ii) Let $\{n, t, f\} = \{1, 2, 3\}$ and $a_1, a_2, a_3 \in \{t, f\}$. There are $x_1, \dots, x_6 \in \{1, 2, 3\}$ satisfying all of the following four conditions if and only if $t$ is among $a_1$, $a_2$, $a_3$: $x_1$, $x_2$, $x_3$ are distinct, and so are $x_4$, $x_5$, $x_6$; $x_3 \ne x_4$; $x_1 \ne a_1$, $x_2 \ne a_2$ and $x_5 \ne a_3$; $x_6 \ne n$ and $x_6 \ne f$.
2. (Colorings and assignments)
   - (i) If $c$ is a proper $3$-coloring of $H_C$, then $c(1)$, $c(2)$, $c(3)$ are distinct, and for $1 \le i \le M$ one of $c(\eta(\mathtt{+}, i))$ and $c(\eta(\mathtt{-}, i))$ is $c(2)$ and the other is $c(3)$. Every assignment $v$ such that, for $1 \le i \le M$, $v(p_i) = 1$ if and only if $c(\eta(\mathtt{+}, i)) = c(2)$, satisfies $C$.
   - (ii) If an assignment $v$ satisfies $C$, then $H_C$ has a proper $3$-coloring $c$ with $c(1) = 1$, $c(2) = 2$, $c(3) = 3$ and, for every literal $l$ of index at most $M$, $c(\eta(l)) = 2$ if $v$ satisfies $l$ and $c(\eta(l)) = 3$ otherwise.
   - (iii) $C$ is satisfiable if and only if $H_C$ has a proper $3$-coloring.
3. (The reduction) The function whose value at $z \in U^*$ is $\langle H_C \rangle$ if $z$ is the code of a CNF $C$ in which all clauses have length $3$, and $\varepsilon$ otherwise, is an element of $\mathsf{FP}$ and reduces $\mathrm{3SAT}$ to $\mathrm{3COL}$ in polynomial time.
4. (Relation to the big question) $\mathrm{3COL} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
5. (Two colors) A graph has a proper $2$-coloring if and only if it is bipartite. The language of the codes of all graphs that have vertices $1, \dots, m$ ($m \ge 1$) and have a proper $2$-coloring belongs to $\mathsf{P}$.
6. (Chromatic number) If $C$ is satisfiable, then $\chi(H_C) = 3$, and if $C$ is not satisfiable, then $\chi(H_C) = 4$.
:::

## 직관

색칠은 "이웃과 다르게"라는 조건뿐입니다. 이 조건만으로 "또는"을 말할 수 있을까요? 먼저 서로 이어진 세 꼭짓점을 둡니다. 셋의 색은 모두 다르므로, 그 색을 각각 중립의 색, 참의 색, 거짓의 색이라 부를 수 있습니다. 변수마다 꼭짓점 둘을 두고 둘을 서로, 그리고 중립 꼭짓점과 잇습니다. 그러면 둘 가운데 하나는 참의 색, 다른 하나는 거짓의 색이 되어 변수의 값을 하나 고른 것과 같습니다.

남은 것은 절입니다. 삼각형 하나를 문지기라고 생각합시다. 두 꼭짓점에는 손님의 색이 하나씩 들어오고, 셋째 꼭짓점의 색이 문지기의 답입니다. 두 손님의 색이 같으면 두 꼭짓점은 그 색을 쓰지 못하고, 남은 셋째 꼭짓점이 바로 그 색이 됩니다. 두 손님의 색이 다르면 답은 어느 색이든 될 수 있습니다. 그래서 둘 다 거짓의 색이면 답은 거짓의 색뿐이고, 참의 색이 하나라도 있으면 답을 참의 색으로 할 수 있습니다. 이것이 (1)의 (i)입니다.

문지기 둘을 이으면 손님 셋을 받습니다. 첫째 문지기의 답과 셋째 리터럴이 둘째 문지기에게 들어갑니다. 둘째 문지기의 답을 중립 꼭짓점과 거짓 꼭짓점에 이어 두면 답은 참의 색이어야 합니다. 셋 다 거짓의 색일 때만 부품을 칠할 수 없습니다.

색이 두 가지뿐이면 사정이 다릅니다. 꼭짓점 하나의 색을 정하면 이웃의 색이 정해지고, 그 이웃의 색도 정해집니다. 고를 것이 거의 없으므로 모순이 생기는지만 보면 됩니다. (5)가 말하는 대로 올바른 $2$-색칠이 있는 그래프의 언어는 $\mathsf{P}$에 속합니다. 색을 하나 늘리면 NP 완전인 문제가 됩니다.

## 증명

:::idea
삼각형의 두 꼭짓점에 색 하나씩을 금지했을 때 셋째 꼭짓점이 어떤 색이 될 수 있는지를 먼저 본다. 이것을 두 번 쓰면 부품을 칠할 수 있는 조건이 "세 리터럴 가운데 하나가 참의 색"이 된다. 서로 다른 절의 부품은 꼭짓점을 함께 쓰지 않고 부품끼리 잇는 변도 없으므로 하나씩 따로 칠할 수 있다.
:::

:::hint[1. 삼각형 하나]
$x$, $y$, $q$가 서로 다르면 $\{x, y\}$는 $q$가 아닌 두 색이다. $x$와 $y$에 두 색을 나누어 주는 두 방법이 모두 막히는 것은 언제인가?
:::

:::hint[2. 삼각형 둘]
조건에서 $x_6 = t$이다. $x_3$을 $q$로 두고 (1)의 (i)을 앞의 삼각형과 뒤의 삼각형에 한 번씩 써 보자.
:::

:::hint[3. 부호를 만들기]
$u$와 $w$가 인접하는지는 표의 줄마다 "이런 $i$가 있다", "이런 $j$가 있다"로 적을 수 있다. $i$와 $j$는 어디까지 보면 되는가?
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 번호는 "GR", [[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[np-complete-language|NP 완전 언어]]의 번호는 "NC", [[graph-coloring|꼭짓점 색칠과 채색수]]의 번호는 "CO"를 붙여 인용한다.

*$H_C$는 그래프이다.* 표의 번호는 $1$, $2$, $3$, 그리고 $4$부터 $2M + 3$까지, 그리고 $2M + 4$부터 $3 + 2M + 6J$까지의 정수를 한 번씩 준다. $K_j$의 리터럴의 번호는 $1$ 이상 $M$ 이하이므로 $\eta(l_1)$, $\eta(l_2)$, $\eta(l_3)$은 꼭짓점이다. 변의 표에서 한 변의 두 끝은 이름이 다르므로 서로 다른 꼭짓점이다.

**(1)** (i) $q$가 아닌 두 색을 $h$, $h'$이라 하자. $x$, $y$, $q$가 서로 다른 것은 정확히 $(x, y)$가 $(h, h')$이거나 $(h', h)$일 때이다. $(h, h')$을 쓸 수 없는 것은 $h = a$이거나 $h' = b$일 때이고, $(h', h)$를 쓸 수 없는 것은 $h' = a$이거나 $h = b$일 때이다. $h \ne h'$이므로 $h = a$와 $h' = a$는 함께 성립하지 않고, $h' = b$와 $h = b$도 그렇다. 따라서 둘 다 쓸 수 없는 것은 정확히 $h = a = b$이거나 $h' = a = b$일 때, 곧 $a = b$이고 $a \ne q$일 때이다. 이 조건의 부정이 진술의 조건이다.

(ii) $x_6 \ne n$이고 $x_6 \ne f$인 것은 $x_6 = t$라는 것이다. $x_3 = q$로 두면, $x_1$과 $x_2$를 잡을 수 있는 것은 (i)에 의해 정확히
$$
a_1 \ne a_2 \ \text{이거나}\ q = a_1
$$
일 때이다. $x_4 \ne q$, $x_5 \ne a_3$이고 $x_4$, $x_5$, $t$가 서로 다른 $x_4$, $x_5$를 잡을 수 있는 것은, (i)을 $a$, $b$, $q$ 대신 $q$, $a_3$, $t$에 쓰면 정확히
$$
q \ne a_3 \ \text{이거나}\ q = t
$$
일 때이다. 그러므로 두 조건을 함께 만족하는 $q$가 있는지를 보면 된다. $a_1 = a_2 = a_3 = f$이면 첫째 조건에서 $q = f$인데, $f = a_3$이고 $f \ne t$이므로 둘째 조건이 성립하지 않는다. $a_1$이나 $a_2$가 $t$이면 $q = t$로 둔다. $a_1 \ne a_2$이거나 $a_1 = a_2 = t$이므로 첫째 조건이 성립하고, 둘째 조건도 성립한다. $a_3 = t$이면 $q = a_1$로 둔다. 첫째 조건이 성립하고, $q \ne t = a_3$이거나 $q = t$이므로 둘째 조건도 성립한다.

**(2)** (i) 바탕의 세 변에 의해 $c(1)$, $c(2)$, $c(3)$은 서로 다르다. $\eta(\mathtt{+}, i)$와 $\eta(\mathtt{-}, i)$의 색은 $c(1)$과 다르고 서로 다르므로 하나는 $c(2)$, 다른 하나는 $c(3)$이다. $v$가 진술과 같은 할당이라 하자. 그러면 번호가 $M$ 이하인 리터럴 $l$에서, $v$가 $l$을 만족하는 것은 정확히 $c(\eta(l)) = c(2)$일 때이다. $l = (\mathtt{+}, i)$이면 정한 것이고, $l = (\mathtt{-}, i)$이면 $v(p_i) = 0$인 것은 $c(\eta(\mathtt{+}, i)) \ne c(2)$, 곧 $c(\eta(\mathtt{-}, i)) = c(2)$인 것과 같다.

$1 \le j \le J$이고 $K_j$의 리터럴이 차례로 $l_1$, $l_2$, $l_3$이라 하자. $n = c(1)$, $t = c(2)$, $f = c(3)$, $a_r = c(\eta(l_r))$, $x_s = c(g_{j,s})$로 두면 $a_r \in \{t, f\}$이고, 변의 표에서 부품의 줄들이 (1)의 (ii)의 네 조건을 준다. 따라서 $c(\eta(l_r)) = c(2)$인 $r$이 있고 $v$는 $l_r$를 만족한다. 그러므로 $v$는 $C$를 만족한다.

(ii) $c$를 꼭짓점 $1, 2, 3$과 $\eta(l)$에서 진술과 같이 정한다. $v$는 $(\mathtt{+}, i)$와 $(\mathtt{-}, i)$ 가운데 정확히 하나를 만족하므로 바탕의 변과 번호 $i$마다의 변에서 두 끝의 색이 다르다. $j$마다 $n = 1$, $t = 2$, $f = 3$, $a_r = c(\eta(l_r))$로 두면, $v$가 $K_j$를 만족하므로 $a_1$, $a_2$, $a_3$ 가운데 $t$가 있다. (1)의 (ii)의 조건을 만족하는 $(x_1, \dots, x_6)$ 가운데 앞의 수부터 견주어 가장 작은 것을 잡아 $c(g_{j,s}) = x_s$로 둔다. 네 조건은 $K_j$의 줄들에 있는 열두 변에서 두 끝의 색이 다르다는 것이다. 부품의 꼭짓점이 들어 있는 변은 모두 그 부품의 줄에 있으므로 $c$는 올바른 $3$-색칠이다.

(iii) $H_C$에 올바른 $3$-색칠 $c$가 있으면 (i)의 할당 $v$가 있다($i > M$이면 $v(p_i) = 0$으로 둔다). 거꾸로는 (ii)이다.

**(3)** *환원.* $z$가 모든 절의 길이가 $3$인 CNF $C$의 부호이면, $z \in \mathrm{3SAT}$인 것은 $C$가 만족가능하다는 것이고 (2)의 (iii)에 의해 $\langle H_C \rangle \in \mathrm{3COL}$과 같다. $C$가 빈 CNF이면 $H_C$는 꼭짓점이 $1$, $2$, $3$인 완전그래프이고 이 경우도 (2)에 들어 있다. 다른 $z$는 $\mathrm{3SAT}$에 속하지 않고, $\varepsilon$은 그래프의 부호가 아니므로 $\mathrm{3COL}$에 속하지 않는다.

*다항 시간.* 상수, 합성, 경우 나누기, 논리 연산, 대입은 [[polynomial-time-function|다항 시간 함수]]의 (6)과 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1)–(4)에 의하며 다시 적지 않는다. CF (1)의 (iii)에 의해 두 경우는 $\mathsf{P}$에 속하는 조건으로 나뉜다. $z = \langle C \rangle$라 하자. CF (2)의 (i)이 $1^M$과 $1^J$을 준다. 정해진 수를 곱하고 더하는 것은 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (i)을 되풀이한 것이므로, $1^{3 + 2M + 6J}$과 $1 \le s \le 6$에서 $(1^{j-1}, z)$의 값이 $1^{3 + 2M + 6(j-1) + s}$인 함수는 $\mathsf{FP}$의 원소이다. CF (2)의 (iii)이 $K_j$의 $r$번째 리터럴의 글자와 번호 $1^i$을 주고, 글자가 $\mathtt{+}$인지 $\mathtt{-}$인지에 따라 $1^{2i+2}$이나 $1^{2i+3}$을 값으로 하면 $(1^{j-1}, z)$에서 $1^{\eta(l_r)}$을 얻는다.

관계 $Q(1^u, 1^w, z)$를 "변의 표에 $\{u, w\}$가 $u$를 앞에, $w$를 뒤에 적은 꼴로 있다"로 둔다. 바탕의 줄은 정해진 단어와 견주는 것이고, 번호 $i$마다의 줄은 "$i' < M$이 있어 $i = i' + 1$에서 그 꼴이다", 절마다의 줄은 "$j' < J$가 있어 $j = j' + 1$에서 그 꼴이다"이다. 단어가 같은지는 $\mathsf{P}$에 속하는 관계이므로 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (4)의 (i)에 의해 $Q$는 $\mathsf{P}$에 속한다. $R(1^u, 1^w, z)$를 "$Q(1^u, 1^w, z)$이거나 $Q(1^w, 1^u, z)$이다"로 두면, $1 \le u, w \le 3 + 2M + 6J$에서 $R(1^u, 1^w, z)$인 것은 $\{u, w\}$가 $H_C$의 변이라는 것이다. $H_C$가 그래프이므로 GR (2)의 (iv)의 뒷부분의 가정이 성립하고, $\mu(z) = 1^{3 + 2M + 6J}$과 $R$에 이것을 쓰면 $\langle H_C \rangle$를 얻는다.

**정리의 증명.** [[class-np|증명서와 NP]]의 (7)의 (ii)를 $k = 3$에 쓰면 $\mathrm{3COL} \in \mathsf{NP}$이다. [[three-sat-is-np-complete|3SAT 의 NP 완전성]]에 의해 $\mathrm{3SAT}$는 NP 완전이고, (3)과 NC (2)의 (i)에 의해 $\mathrm{3COL}$은 NP 완전이다.

**(4)** $\mathrm{3COL}$이 NP 완전이므로 NC (3)의 (ii)이다.

**(5)** $G = (V, E)$가 그래프라 하자. $c$가 $G$의 올바른 $2$-색칠이면 $A = c^{-1}(\{1\})$, $B = c^{-1}(\{2\})$는 $A \cup B = V$, $A \cap B = \emptyset$을 만족하고, CO (3)에 의해 $e \subseteq A$인 변도 $e \subseteq B$인 변도 없다. [[bipartite-graph|이분 그래프]]의 (1)에 의해 $(A, B)$는 $G$의 이분할이다. 거꾸로 $(A, B)$가 이분할이면 $A$에서 $1$, $B$에서 $2$를 값으로 하는 $c$는 같은 두 번호에 의해 올바른 $2$-색칠이다. 그러므로 물은 언어는 이분 그래프의 부호 전체이고, GR (4)에 의해 $\mathsf{P}$에 속한다.

**(6)** *아래쪽.* $k \le 2$이고 $H_C$에 올바른 $k$-색칠 $c$가 있으면, CO (2)에 의해 $c$는 올바른 $3$-색칠이기도 하므로 (2)의 (i)에 의해 $c(1)$, $c(2)$, $c(3)$이 서로 다르다. 그런데 이 셋은 $\{1, 2\}$의 원소이므로 모순이다. 따라서 $\chi(H_C) \ge 3$이고, (2)의 (iii)에 의해 $\chi(H_C) = 3$인 것은 정확히 $C$가 만족가능할 때이다.

*위쪽.* $H_C$에는 늘 올바른 $4$-색칠 $c$가 있다. $c(1) = 1$, $c(2) = 2$, $c(3) = 3$, $c(\eta(\mathtt{+}, i)) = 2$, $c(\eta(\mathtt{-}, i)) = 3$으로 둔다. 바탕의 변과 번호 $i$마다의 변에서 두 끝의 색은 다르다. $K_j$의 리터럴 가운데 양의 리터럴이 있으면 부품을 (2)의 (ii)에서와 같이 색 $1$, $2$, $3$으로 칠한다. 세 리터럴이 모두 음의 리터럴이면 $\eta(l_1)$, $\eta(l_2)$, $\eta(l_3)$의 색은 모두 $3$이다. 이때 $g_{j,1}, \dots, g_{j,6}$의 색을 차례로 $1, 2, 3, 1, 2, 4$로 둔다. 앞의 삼각형의 색은 $1$, $2$, $3$, 뒤의 삼각형의 색은 $1$, $2$, $4$로 서로 다르고, $g_{j,3}$과 $g_{j,4}$의 색은 $3$과 $1$이다. $g_{j,1}$, $g_{j,2}$, $g_{j,5}$의 색 $1$, $2$, $2$는 $3$과 다르고, $g_{j,6}$의 색 $4$는 $1$, $3$과 다르다. 따라서 $\chi(H_C) \le 4$이다.
:::

## 예시와 반례

:::example[절 하나를 칠하기]
$C$의 절이 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{-}, 2)$ 하나라고 합시다. $M = 2$, $J = 1$이므로 꼭짓점은 $3 + 4 + 6 = 13$개, 변은 $3 + 6 + 12 = 21$개입니다. $p_1$과 $p_2$가 모두 거짓이면 $(\mathtt{-}, 2)$가 맞습니다. 이 할당에서 다음 색칠을 얻습니다.

| 꼭짓점 | 번호 | 색 |
|---|---|---|
| 중립, 참, 거짓 | $1$, $2$, $3$ | $1$, $2$, $3$ |
| $\eta(\mathtt{+}, 1)$, $\eta(\mathtt{-}, 1)$ | $4$, $5$ | $3$, $2$ |
| $\eta(\mathtt{+}, 2)$, $\eta(\mathtt{-}, 2)$ | $6$, $7$ | $3$, $2$ |
| $g_{1,1}$, $g_{1,2}$, $g_{1,3}$ | $8$, $9$, $10$ | $1$, $2$, $3$ |
| $g_{1,4}$, $g_{1,5}$, $g_{1,6}$ | $11$, $12$, $13$ | $1$, $3$, $2$ |

첫 두 리터럴이 거짓의 색 $3$이므로 $g_{1,3}$은 $3$일 수밖에 없습니다. 셋째 리터럴이 참의 색 $2$여서 $g_{1,5}$는 $3$을 쓸 수 있고, $g_{1,4}$가 $1$, $g_{1,6}$이 $2$가 됩니다.
:::

:::example[색의 이름이 바뀐 색칠]
같은 $H_C$의 올바른 $3$-색칠에서 $c(1) = 3$, $c(2) = 1$, $c(3) = 2$이고 $c(4) = 2$, $c(6) = 2$라고 합시다. 앞의 색칠에서 색 $1$, $2$, $3$을 차례로 $3$, $1$, $2$로 바꾸면 이런 색칠이 됩니다. 참의 색은 숫자 $2$가 아니라 꼭짓점 $2$의 색, 곧 $1$입니다. $c(4)$와 $c(6)$이 $1$이 아니므로 (2)의 (i)이 주는 할당에서 $p_1$과 $p_2$는 거짓이고, 앞의 예와 같은 할당입니다.
:::

:::counterexample[세 리터럴이 모두 거짓의 색이면]
중립, 참, 거짓의 색이 $1$, $2$, $3$이고 한 절의 세 리터럴의 꼭짓점이 모두 색 $3$이라고 합시다. $g_{j,1}$과 $g_{j,2}$는 색 $3$을 쓸 수 없으므로 $1$과 $2$를 나누어 쓰고 $g_{j,3}$은 $3$입니다. $g_{j,4}$와 $g_{j,5}$도 색 $3$을 쓸 수 없으므로 $1$과 $2$를 나누어 쓰고 $g_{j,6}$은 $3$이 되어야 합니다. 그러나 $g_{j,6}$은 거짓 꼭짓점과 이어져 있으므로 $3$일 수 없습니다. 이 부품은 세 가지 색으로 칠할 수 없습니다.
:::

:::counterexample[절마다 삼각형 하나만 두면]
부품 대신 절마다 삼각형 하나를 두고 세 꼭짓점을 세 리터럴의 꼭짓점과 하나씩 잇는다고 합시다. 절이 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 1)$ 하나이면 이 식은 $p_1$이 참일 때 만족됩니다. 그런데 삼각형의 세 꼭짓점은 모두 $\eta(\mathtt{+}, 1)$의 색을 쓸 수 없고, 남은 두 색으로 삼각형을 칠할 수는 없습니다. 만족가능한 식이 $3$-색칠이 없는 그래프로 가므로 환원이 아닙니다.
:::

:::counterexample[리터럴의 꼭짓점을 중립 꼭짓점과 잇지 않으면]
$C$의 절이 $(\mathtt{+}, 2), (\mathtt{+}, 2), (\mathtt{-}, 1)$과 $(\mathtt{-}, 1), (\mathtt{-}, 2), (\mathtt{-}, 2)$와 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 1)$이라고 합시다. 셋째 절에서 $p_1$이 참이고, 그러면 첫 절에서 $p_2$가 참, 둘째 절에서 $p_2$가 거짓이어야 하므로 $C$는 만족가능하지 않습니다.

$H_C$에서 중립 꼭짓점과 리터럴의 꼭짓점을 잇는 네 변을 지웁니다. 중립, 참, 거짓의 색을 $1$, $2$, $3$으로 두고 $\eta(\mathtt{+}, 1)$, $\eta(\mathtt{-}, 1)$, $\eta(\mathtt{+}, 2)$, $\eta(\mathtt{-}, 2)$를 $2$, $1$, $2$, $3$으로 칠합시다. $(\mathtt{-}, 1)$이 참도 거짓도 아닌 색을 가졌습니다. 세 부품의 $g_{j,3}$을 모두 $2$로 두면 (1)의 (i)에 의해 부품이 모두 칠해집니다. 둘째 절에서는 첫 두 리터럴의 색 $1$과 $3$이 달라서 $g_{2,3}$이 $2$가 될 수 있습니다. 만족가능하지 않은 식의 그래프가 세 가지 색으로 칠해졌습니다.
:::

## 확인 질문

:::check[절이 (+,1), (+,2), (+,5) 하나이면 꼭짓점과 변은 몇 개일까요?]
$M = 5$이고 $J = 1$이므로 꼭짓점은 $3 + 10 + 6 = 19$개, 변은 $3 + 15 + 12 = 30$개입니다. 나오지 않는 번호 $3$과 $4$에도 꼭짓점이 둘씩 있습니다. 이 네 꼭짓점은 중립 꼭짓점과 자기 짝에만 이어져 있어 칠할 수 있는지에 영향을 주지 않습니다.
:::

:::check[첫 두 리터럴의 색이 다를 때 앞의 삼각형의 셋째 꼭짓점은 어떤 색이 될 수 있을까요?]
세 색이 모두 될 수 있습니다. (1)의 (i)에서 $a \ne b$이면 $q$에 아무 조건이 없기 때문입니다. 이를테면 $a = 2$, $b = 3$일 때 $q = 1$이면 $(x, y) = (3, 2)$, $q = 2$이면 $(x, y) = (3, 1)$, $q = 3$이면 $(x, y) = (1, 2)$로 칠합니다.
:::

:::check[한 절에 (+,1) 과 (−,1) 이 함께 있으면 그 부품은 언제 칠할 수 있을까요?]
언제나 칠할 수 있습니다. $\eta(\mathtt{+}, 1)$과 $\eta(\mathtt{-}, 1)$ 가운데 하나는 참의 색이므로 (1)의 (ii)의 조건이 늘 성립합니다. 이런 절은 모든 할당이 만족하는 절입니다.
:::
