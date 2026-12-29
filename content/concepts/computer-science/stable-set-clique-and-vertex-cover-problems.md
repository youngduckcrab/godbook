---
title: 안정집합, 클리크, 꼭짓점 덮개 문제
title_en: The Stable Set, Clique and Vertex Cover Problems
aliases: [안정집합 문제, 독립집합 문제, 클리크 문제, 꼭짓점 덮개 문제, STABLE, CLIQUE, VC, independent set problem, stable set problem, clique problem, vertex cover problem]
kind: theorem
field: computer-science
msc: ["68Q17", "05C69"]
level: undergrad
summary: 그래프와 수 k 를 받아 원소가 k 개인 안정집합이 있는지, 서로 인접한 꼭짓점 k 개가 있는지, 원소가 k 개 이하인 꼭짓점 덮개가 있는지를 묻는 세 언어는 모두 NP 완전이다. 3SAT 를 안정집합 문제로 환원하고, 나머지 둘은 여그래프와 여집합으로 옮긴다. k 를 미리 정해 두면 세 문제는 모두 P 에 속한다.
requires: [three-sat-is-np-complete, cnf-formula, np-complete-language, polynomial-time-reduction, class-np, codes-of-graphs-and-reachability, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, time-and-space-of-a-turing-machine, truth-assignment, string-of-symbols, graph, graph-homogeneous-set, vertex-cover, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, division-theorem]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "The independent set problem, lec_12_NP.md:420 (#isetnpc), 460–512 (증명); Some exercises and anatomy of a reduction, 524–542 (#vertexcoverex), 548–561 (#iscliqueex)"
    checked: original
    note: "절마다 삼각형을 두고 서로 반대인 리터럴을 잇는 환원, 여집합과 여그래프로 옮기는 환원이 이 항목과 같다. 출처의 안정집합 문제는 원소가 k 개 이상인 것을 묻는데, 원소가 정확히 k 개인 것을 묻는 것과 같다. 이 항목은 절이 없는 식과 k 가 꼭짓점의 개수보다 큰 경우를 따로 적고, 환원이 다항 시간 함수라는 것을 앞 항목의 번호로 보인다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/IndependentSet.lean:112 (toIndependentSet), 167 (exists_card_add_countUnsat_le), 237 (toIndependentSet_mem_iff), 345 (IndependentSet_npComplete), 370 (le_indepNum_iff); Complexity/Computability/Complexity/Problems/Clique.lean:189 (polyTimeReducible_IndependentSet_Clique), 198 (Clique_npComplete); Complexity/Computability/Complexity/Problems/VertexCover.lean:130 (toVertexCover), 314 (polyTimeReducible_IndependentSet_VertexCover), 325 (VertexCover_npComplete)"
    checked: original
    note: "출처는 절의 길이에 제한이 없는 SAT 에서 환원하고, 이 항목은 3SAT 에서 환원한다. 세 언어 사이의 환원은 같다. k 가 꼭짓점의 개수 n 보다 클 때 출처의 toVertexCover 는 수를 n + 1 로 바꾸고, 이 항목은 언어에 속하지 않는 빈 단어로 보낸다. 식 (k ≤ α(G))는 le_indepNum_iff 와 같다. 확인 질문 '만족시킬 수 있는 절의 개수와 α(G_C) 는 어떤 관계일까요?'의 한쪽 부등식은 exists_card_add_countUnsat_le 과 같은 내용이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:27393 (thm:3sat-clique@c13), 27513 (thm:clique-is@c13), 27525–27566 (풀이 예), 27578 (thm:3sat-vc@c13), 27722–27727 (절 안의 변에 대한 주의), 27738–27800 (연습문제), 28615–28618 (thm:fpt@c13), 28794–28797, 28804–28807 (연습문제), 25960–26017, 26501–26553 (풀이 예), 26664–26670 (연습문제)"
    checked: original
    note: "출처는 3SAT 에서 클리크 문제로 먼저 환원하고, 그 그래프는 이 항목의 G_C 의 여그래프이다. 꼭짓점 덮개 문제로는 변수마다 변 하나를 더 두는 다른 환원을 쓴다. 한 절에 같은 리터럴이 겹친 경우는 출처의 연습문제에도 있다. 반례 '같은 절 안의 변을 빼면'은 절 안의 세 꼭짓점을 잇느냐를 틀리게 한 출처의 연습문제와 주의와 같은 발상이다. 안정집합의 여집합이 꼭짓점 덮개라는 것은 출처의 연습문제에 있다. 예시 '한 그래프를 세 가지로 보기'는 꼭짓점 다섯 개의 그래프와 그 여그래프에서 클리크, 안정집합, 꼭짓점 덮개를 찾는 출처의 풀이 예, 연습문제와 같은 발상이고 그래프가 다르다. k 를 정해 두면 다항 시간에 풀린다는 (5)의 (iii)을 꼭짓점 덮개에 대하여는 출처가 다른 알고리즘, 곧 2^k n 의 상수배 시간의 알고리즘으로 보인다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "Komplexität, 02_komplexitaet.tex:1476–1526 (VC 의 정의와 NP 완전성)"
    checked: original
    note: "출처는 이 항목의 G_C 와 같은 그래프를 만들어, 3SAT 를 원소가 2m 개인 꼭짓점 덮개로 바로 환원한다(m 은 절의 개수). 이 항목에서는 (2)와 (3)의 환원을 이은 것이 된다."
  - ref: poly-reductions-isabelle
    loc: "Karp21/Three_Sat_To_Set_Cover.thy:66 (is_reduction_is_vc), 111 (is_reduction_sat_is); Karp21/CNF_SAT_To_Clique/CNF_SAT_To_Clique.thy:22 (cnf_sat_to_clique), 425 (is_reduction_cnf_sat_to_clique)"
    checked: original
    note: "3SAT 에서 안정집합으로, 안정집합에서 꼭짓점 덮개로 가는 환원의 길이 이 항목과 같다. 출처의 3SAT 에서는 절이 서로 다른 리터럴 세 개의 집합이고, 이 항목에서는 겹친 리터럴을 허락한다. 클리크 문제로는 출처가 절의 길이에 제한이 없는 식에서 바로 환원하며, 그 그래프는 서로 다른 절에 놓이고 반대가 아닌 리터럴을 이은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 변, 인접, 완전그래프 $K_m$은 [[graph|그래프]]의 것이고, 안정집합, 서로 인접한 꼭짓점의 집합, 여그래프 $\overline{G}$, 수 $\alpha(G)$와 $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 꼭짓점 덮개는 [[vertex-cover|꼭짓점 덮개]]의 것이다. 그래프의 부호 $\langle G \rangle$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]], 리터럴, 절, CNF, 부호 $\langle C \rangle \in U^*$, $\mathrm{3SAT}$는 [[cnf-formula|논리곱 표준형과 그 부호]], 할당은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]], NP 완전은 [[np-complete-language|NP 완전 언어]]의 것이다. 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]에서처럼 $0$ 이상인 정수이고, 원소의 개수 $|S|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 할당의 값은 $1$과 $0$으로 적는다.

**세 언어.** $m \ge 1$이고 $G$가 꼭짓점이 $1, \dots, m$인 그래프, $k$가 수일 때, $\{0, 1, \#\}$ 위의 단어 $\langle G \rangle 1^k \#$을 이 항목에서 **쌍 $(G, k)$의 부호**라 한다. 다음 세 언어는 모두 $\{0, 1, \#\}^*$의 부분집합이고, 쌍의 부호 $\langle G \rangle 1^k \#$ 가운데 표의 조건을 만족하는 것 전체이다.

| 언어 | $\langle G \rangle 1^k \#$이 속할 조건 |
|---|---|
| $\mathrm{STABLE}$ | 원소가 $k$개인 $G$의 안정집합이 있다 |
| $\mathrm{CLIQUE}$ | 원소가 $k$개인, $G$의 서로 인접한 꼭짓점의 집합이 있다 |
| $\mathrm{VC}$ | 원소가 $k$개 이하인 $G$의 꼭짓점 덮개가 있다 |

서로 인접한 꼭짓점의 집합을 **클리크**라고도 부른다.

**정리.** $\mathrm{STABLE}$, $\mathrm{CLIQUE}$, $\mathrm{VC}$는 모두 NP 완전이다.

**절에서 그래프로.** $C$가 절이 차례로 $K_1, \dots, K_J$이고 $J \ge 1$이며 모든 절의 길이가 $3$인 CNF라 하자. $1 \le u \le 3J$인 정수 $u$는 $1 \le j \le J$, $1 \le r \le 3$인 정수 $j$, $r$에 의해 $u = 3(j - 1) + r$로 한 가지로 쓰인다. 이때 $K_j$의 $r$번째 리터럴을 $l_u$로 쓰고, $u$가 $j$번째 절에 놓여 있다고 한다. 꼭짓점이 $1, \dots, 3J$인 그래프 $G_C$에서 서로 다른 $u$와 $u'$이 인접하는 것은 정확히 다음 가운데 하나가 성립할 때로 정한다.

- $u$와 $u'$이 같은 절에 놓여 있다.
- $l_u$와 $l_{u'}$은 번호가 같고, 하나는 양의 리터럴, 다른 하나는 음의 리터럴이다.

다음이 성립한다.

1. (NP에 속한다)
   - (i) 쌍의 부호 전체의 언어는 $\mathsf{P}$에 속하고, $G$와 $k$는 쌍 $(G, k)$의 부호에서 하나로 정해진다. $w \in \{0, 1, \#\}^*$가 꼭짓점이 $1, \dots, m$인 $G$와 $k$의 쌍의 부호이면 값이 각각 $\langle G \rangle$, $1^m$, $1^k$이고, 쌍의 부호가 아니면 값이 $\varepsilon$인 세 함수는 $\mathsf{FP}$의 원소이다.
   - (ii) $\mathrm{STABLE}$, $\mathrm{CLIQUE}$, $\mathrm{VC}$는 $\mathsf{NP}$에 속한다.
2. ($\mathrm{3SAT} \le_{\mathrm{p}} \mathrm{STABLE}$) $C$와 $G_C$는 위와 같다.
   - (i) 할당 $v$가 $C$를 만족하면, 절마다 $v$가 만족하는 첫째 리터럴의 꼭짓점을 모은 집합은 원소가 $J$개인 $G_C$의 안정집합이다.
   - (ii) $S$가 $G_C$의 안정집합이면 $|S| \le J$이고, 모든 $u \in S$에서 $l_u$를 만족하는 할당이 있다. $|S| = J$이면 그런 할당은 모두 $C$를 만족한다. 따라서 $C$가 만족가능한 것은 정확히 $\alpha(G_C) = J$일 때이다.
   - (iii) $z \in U^*$에서의 값이 다음과 같은 함수는 $\mathsf{FP}$의 원소이고 $\mathrm{3SAT}$를 $\mathrm{STABLE}$로 다항 시간에 환원한다. $z$가 위와 같은 $C$의 부호이면 $\langle G_C \rangle 1^J \#$이다. $z = \varepsilon$, 곧 빈 CNF의 부호이면 $\langle K_1 \rangle \#$이다. 다른 $z$에서는 $\langle K_1 \rangle 1^2 \#$이다.
3. (세 언어 사이의 환원) 다음 표의 함수는 모두 $\mathsf{FP}$의 원소이고, 왼쪽의 언어를 가운데의 언어로 다항 시간에 환원한다. $m$은 $G$의 꼭짓점의 개수이고, 쌍의 부호가 아닌 단어에서는 네 함수 모두 값을 $\varepsilon$으로 정한다.

   | 에서 | 으로 | $\langle G \rangle 1^k \#$에서의 값 |
   |---|---|---|
   | $\mathrm{STABLE}$ | $\mathrm{CLIQUE}$ | $\langle \overline{G} \rangle 1^k \#$ |
   | $\mathrm{CLIQUE}$ | $\mathrm{STABLE}$ | $\langle \overline{G} \rangle 1^k \#$ |
   | $\mathrm{STABLE}$ | $\mathrm{VC}$ | $k \le m$이면 $\langle G \rangle 1^{m-k} \#$, $k > m$이면 $\varepsilon$ |
   | $\mathrm{VC}$ | $\mathrm{STABLE}$ | $k \le m$이면 $\langle G \rangle 1^{m-k} \#$, $k > m$이면 $\langle G \rangle \#$ |

4. (NP 완전) $\mathrm{STABLE}$, $\mathrm{CLIQUE}$, $\mathrm{VC}$는 NP 완전이다. 셋의 각각에 대하여, 그 언어가 $\mathsf{P}$에 속하는 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
5. ($k$의 크기) $G$는 꼭짓점이 $1, \dots, m$인 그래프이다.
   - (i) $\langle G \rangle 1^k \#$이 $\mathrm{STABLE}$에 속하는 것은 정확히 $k \le \alpha(G)$일 때, $\mathrm{CLIQUE}$에 속하는 것은 정확히 $k \le \omega(G)$일 때, $\mathrm{VC}$에 속하는 것은 정확히 $m - \alpha(G) \le k$일 때이다.
   - (ii) $\langle G \rangle \#$, 곧 $k = 0$일 때의 단어는 늘 $\mathrm{STABLE}$과 $\mathrm{CLIQUE}$에 속하고, $\mathrm{VC}$에 속하는 것은 정확히 $G$에 변이 없을 때이다. $k > m$이면 $\langle G \rangle 1^k \#$은 $\mathrm{STABLE}$에도 $\mathrm{CLIQUE}$에도 속하지 않는다. $k \ge m - 1$이면 늘 $\mathrm{VC}$에 속한다.
   - (iii) 수 $k$를 정해 두면, $\langle G \rangle 1^k \# \in \mathrm{STABLE}$인 $\langle G \rangle$ 전체의 언어는 $\mathsf{P}$에 속한다. $\mathrm{STABLE}$을 $\mathrm{CLIQUE}$나 $\mathrm{VC}$로 바꾸어도 그렇다.
:::

:::english
Graphs, edges, adjacency and the complete graph $K_m$ are as in "Graph"; stable sets, sets of pairwise adjacent vertices, the complement $\overline{G}$ and the numbers $\alpha(G)$ and $\omega(G)$ are as in "Homogeneous Sets and the Numbers ω(G) and α(G)"; vertex covers are as in "Vertex Covers". The code $\langle G \rangle$ of a graph is as in "Codes of Graphs and the Reachability Problem"; literals, clauses, CNFs, codes $\langle C \rangle \in U^*$ and $\mathrm{3SAT}$ are as in "Conjunctive Normal Forms and Their Codes"; assignments are as in "Truth Assignment and the Truth Value of a Formula". $\mathsf{FP}$ and $\mathsf{P}$ are as in "Polynomial-Time Functions and the Class P", $\mathsf{NP}$ is as in "Certificates and the Class NP", $\le_{\mathrm{p}}$ is as in "Polynomial-Time Reduction", and NP-completeness is as in "NP-Complete Languages". A number is an integer that is at least $0$, and $|S|$ denotes the number of elements of $S$. The values of assignments are written $1$ and $0$.

**The three languages.** For $m \ge 1$, a graph $G$ with vertices $1, \dots, m$ and a number $k$, the word $\langle G \rangle 1^k \#$ over $\{0, 1, \#\}$ is called in this entry the **code of the pair** $(G, k)$. The following three languages are subsets of $\{0, 1, \#\}^*$, and each consists of all codes of pairs $\langle G \rangle 1^k \#$ satisfying the condition in the table.

| Language | Condition for $\langle G \rangle 1^k \#$ to belong to it |
|---|---|
| $\mathrm{STABLE}$ | $G$ has a stable set with $k$ elements |
| $\mathrm{CLIQUE}$ | $G$ has a set of pairwise adjacent vertices with $k$ elements |
| $\mathrm{VC}$ | $G$ has a vertex cover with at most $k$ elements |

A set of pairwise adjacent vertices is also called a **clique**.

**Theorem.** $\mathrm{STABLE}$, $\mathrm{CLIQUE}$ and $\mathrm{VC}$ are all NP-complete.

**From clauses to a graph.** Let $C$ be a CNF with clauses $K_1, \dots, K_J$ in order, where $J \ge 1$ and all clauses have length $3$. Every integer $u$ with $1 \le u \le 3J$ can be written in exactly one way as $u = 3(j - 1) + r$ with integers $1 \le j \le J$ and $1 \le r \le 3$. We then write $l_u$ for the $r$-th literal of $K_j$ and say that $u$ lies in the $j$-th clause. Let $G_C$ be the graph with vertices $1, \dots, 3J$ in which distinct $u$ and $u'$ are adjacent if and only if one of the following holds.

- $u$ and $u'$ lie in the same clause.
- $l_u$ and $l_{u'}$ have the same index, and one of them is a positive literal and the other a negative literal.

The following hold.

1. (Membership in NP)
   - (i) The language of all codes of pairs belongs to $\mathsf{P}$, and $G$ and $k$ are uniquely determined by the code of the pair $(G, k)$. The three functions whose values at $w \in \{0, 1, \#\}^*$ are $\langle G \rangle$, $1^m$ and $1^k$, respectively, if $w$ is the code of the pair of $G$, with vertices $1, \dots, m$, and $k$, and $\varepsilon$ if $w$ is not the code of a pair, are elements of $\mathsf{FP}$.
   - (ii) $\mathrm{STABLE}$, $\mathrm{CLIQUE}$ and $\mathrm{VC}$ belong to $\mathsf{NP}$.
2. ($\mathrm{3SAT} \le_{\mathrm{p}} \mathrm{STABLE}$) Let $C$ and $G_C$ be as above.
   - (i) If an assignment $v$ satisfies $C$, then the set formed by taking, for each clause, the vertex of the first literal satisfied by $v$ is a stable set of $G_C$ with $J$ elements.
   - (ii) If $S$ is a stable set of $G_C$, then $|S| \le J$, and there is an assignment satisfying $l_u$ for all $u \in S$. If $|S| = J$, every such assignment satisfies $C$. Hence $C$ is satisfiable if and only if $\alpha(G_C) = J$.
   - (iii) The function with the following values at $z \in U^*$ is an element of $\mathsf{FP}$ and reduces $\mathrm{3SAT}$ to $\mathrm{STABLE}$ in polynomial time. If $z$ is the code of a $C$ as above, the value is $\langle G_C \rangle 1^J \#$. If $z = \varepsilon$, that is, $z$ is the code of the empty CNF, the value is $\langle K_1 \rangle \#$. For all other $z$ the value is $\langle K_1 \rangle 1^2 \#$.
3. (Reductions among the three languages) All functions in the following table are elements of $\mathsf{FP}$ and reduce the language on the left to the language in the middle in polynomial time. Here $m$ is the number of vertices of $G$, and at words that are not codes of pairs all four functions have the value $\varepsilon$.

   | From | To | Value at $\langle G \rangle 1^k \#$ |
   |---|---|---|
   | $\mathrm{STABLE}$ | $\mathrm{CLIQUE}$ | $\langle \overline{G} \rangle 1^k \#$ |
   | $\mathrm{CLIQUE}$ | $\mathrm{STABLE}$ | $\langle \overline{G} \rangle 1^k \#$ |
   | $\mathrm{STABLE}$ | $\mathrm{VC}$ | $\langle G \rangle 1^{m-k} \#$ if $k \le m$, and $\varepsilon$ if $k > m$ |
   | $\mathrm{VC}$ | $\mathrm{STABLE}$ | $\langle G \rangle 1^{m-k} \#$ if $k \le m$, and $\langle G \rangle \#$ if $k > m$ |

4. (NP-completeness) $\mathrm{STABLE}$, $\mathrm{CLIQUE}$ and $\mathrm{VC}$ are NP-complete. Each of the three belongs to $\mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
5. (The size of $k$) Let $G$ be a graph with vertices $1, \dots, m$.
   - (i) $\langle G \rangle 1^k \#$ belongs to $\mathrm{STABLE}$ if and only if $k \le \alpha(G)$, to $\mathrm{CLIQUE}$ if and only if $k \le \omega(G)$, and to $\mathrm{VC}$ if and only if $m - \alpha(G) \le k$.
   - (ii) $\langle G \rangle \#$, the word for $k = 0$, always belongs to $\mathrm{STABLE}$ and $\mathrm{CLIQUE}$, and it belongs to $\mathrm{VC}$ if and only if $G$ has no edges. If $k > m$, then $\langle G \rangle 1^k \#$ belongs neither to $\mathrm{STABLE}$ nor to $\mathrm{CLIQUE}$. If $k \ge m - 1$, it always belongs to $\mathrm{VC}$.
   - (iii) For a fixed number $k$, the language of all $\langle G \rangle$ with $\langle G \rangle 1^k \# \in \mathrm{STABLE}$ belongs to $\mathsf{P}$. The same holds with $\mathrm{CLIQUE}$ or $\mathrm{VC}$ in place of $\mathrm{STABLE}$.
:::

## 직관

손님 여럿을 한 상에 앉히려는데 사이가 나쁜 사람들이 있다고 합시다. 사이가 나쁜 두 사람을 변으로 이으면, 다툼 없이 앉힐 수 있는 사람들의 모임이 안정집합입니다. "$k$명을 앉힐 수 있는가?"가 $\mathrm{STABLE}$의 물음입니다. 누가 명단을 내밀면 두 사람씩 확인하면 되므로 $\mathsf{NP}$에 속합니다.

이 물음이 논리식의 물음만큼 어렵다는 것을 보려면 절을 손님 셋으로 바꿉니다. 절 $(l_1, l_2, l_3)$의 세 손님은 저마다 "이 절은 내가 맞춘다"고 말합니다. 한 절에서는 한 사람만 부르기로 하고 셋을 서로 잇습니다. "$p_1$이 참이라서 맞춘다"는 손님과 "$p_1$이 거짓이라서 맞춘다"는 손님은 함께 부를 수 없으므로 잇습니다. 절이 $J$개일 때 $J$명을 부를 수 있다면 절마다 한 사람씩 온 것이고, 그들의 말은 서로 어긋나지 않습니다. 그 말대로 변수의 값을 정하면 모든 절이 맞습니다.

세 문제는 같은 것을 세 방향에서 본 것입니다. 변과 변이 아닌 것을 맞바꾸면 안정집합이 서로 인접한 꼭짓점의 집합이 됩니다. 안정집합에 들지 않은 꼭짓점을 모으면, 어느 변도 두 끝이 모두 안정집합에 있지는 않으므로 모든 변을 덮습니다. 그래서 하나가 어려우면 나머지도 어렵습니다.

(5)의 (iii)은 $k$를 입력으로 받는다는 것이 중요하다고 말해 줍니다. $k = 3$처럼 수를 미리 정해 두면 꼭짓점 셋을 고르는 방법을 모두 보면 됩니다. 꼭짓점이 $m$개일 때 $m^3$가지를 넘지 않습니다. $k$에 제한을 두지 않으면 이 방법이 보는 가짓수 $m^k$는 어떤 다항식으로도 묶이지 않습니다.

## 증명

:::idea
절마다 꼭짓점 셋을 서로 이어 두면 안정집합은 절마다 많아야 하나를 고른다. 서로 반대인 리터럴도 이어 두면 고른 리터럴을 한꺼번에 참으로 만들 수 있다. 원소가 절의 개수만큼인 안정집합은 절마다 하나씩 고른 것이므로 만족하는 할당을 준다. 나머지 두 언어는 여그래프와 여집합으로 옮긴다.
:::

:::hint[1. 많아야 하나]
같은 절에 놓인 두 꼭짓점은 인접한다. 안정집합의 원소에 그것이 놓인 절의 번호를 대응시키는 함수는 단사인가?
:::

:::hint[2. 할당을 읽기]
$S$가 안정집합일 때 $(\mathtt{+}, i)$가 놓인 꼭짓점이 $S$에 있으면 $p_i$를 참으로, 없으면 거짓으로 두자. $(\mathtt{-}, i)$가 놓인 꼭짓점도 $S$에 있으면 어떤 일이 생기는가?
:::

:::hint[3. 꼭 k 개와 k 개 이하]
원소가 $m - k$개 이하인 꼭짓점 덮개의 여집합은 원소가 $k$개 이상인 안정집합이다. 안정집합의 부분집합은 안정집합인가?
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 번호는 "GR", [[cnf-formula|논리곱 표준형과 그 부호]]의 번호는 "CF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[np-complete-language|NP 완전 언어]]의 번호는 "NC", [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 번호는 "HS"를 붙여 인용한다. 상수, 이어 붙이기, 공역의 제한은 [[polynomial-time-function|다항 시간 함수]]의 (4)와 (6)에, 합성, 경우 나누기, 논리 연산, 대입은 CL (1)–(4)에 의하며 다시 적지 않는다.

**(1)** (i) $\langle G \rangle 1^k \#$은 $1^m$, $a$, $1^k$을 항으로 하고 $\#$으로 끝맺은 목록 $1^m \# a \# 1^k \#$이다. 여기서 $1^m \# a \# = \langle G \rangle$이다. 따라서 $w$가 쌍의 부호인 것은 정확히, $w$가 항이 $3$개인 목록이고 처음 두 항의 목록이 그래프의 부호이며 셋째 항에 $0$이 나오지 않을 때이다. LO (1)의 (i), (ii), (iii), (v)와 GR (2)의 (ii), BF (1)의 (iv)에 의해 이것은 $\mathsf{P}$에 속하는 조건이다. LO (1)의 (i)과 GR (2)의 (i)에 의해 $G$와 $k$는 하나로 정해진다. 쌍의 부호에서 $\langle G \rangle$는 처음 두 항의 목록이고 $1^k$은 셋째 항이므로 LO (1)의 (v)와 (iii)이 주고, $1^m$은 $\langle G \rangle$에서 GR (2)의 (iii)이 준다. 쌍의 부호인지에 따라 경우를 나누면 세 함수는 $\mathsf{FP}$의 원소이다.

(ii) $y \in \{0, 1\}^*$의 길이가 $m$일 때 $S_y = \{i : 1 \le i \le m,\ y(i) = 1\}$로 두자. $\{1, \dots, m\}$의 부분집합마다 그것이 $S_y$가 되는 길이 $m$인 $y$가 하나씩 있다. [[string-of-symbols|기호열]]의 (8)에 의해 $|S_y|$는 $y$에 $1$이 나오는 횟수 $|y|_1$이다. 세 언어마다 관계 $R(w, y)$를 "$w$는 쌍 $(G, k)$의 부호이고 $|y| = m$이며 다음이 성립한다"로 둔다.

- $\mathrm{STABLE}$: $|y|_1 = k$이고, $i, i' < m$인 모든 $i$, $i'$에서 $i + 1$과 $i' + 1$이 $G$에서 인접하면 $y(i + 1) = y(i' + 1) = 1$은 아니다.
- $\mathrm{CLIQUE}$: $|y|_1 = k$이고, $i, i' < m$, $i \ne i'$인 모든 $i$, $i'$에서 $y(i + 1) = y(i' + 1) = 1$이면 $i + 1$과 $i' + 1$이 $G$에서 인접한다.
- $\mathrm{VC}$: $|y|_1 \le k$이고, $i, i' < m$인 모든 $i$, $i'$에서 $i + 1$과 $i' + 1$이 $G$에서 인접하면 $y(i + 1) = 1$이거나 $y(i' + 1) = 1$이다.

(i)이 $\langle G \rangle$, $1^m$, $1^k$을 주고, 인접은 GR (2)의 (iii), $1^{|y|_1}$은 BF (1)의 (iv), 글자 $y(i + 1)$은 BF (3)의 (ii), 길이의 견주기는 BF (4)의 (i), "모든 $i, i' < m$에서"는 LO (4)의 (i)을 두 번 쓴 것이므로 세 관계는 $\mathsf{P}$에 속한다. $R(w, y)$인 것은 차례로 $S_y$가 원소가 $k$개인 안정집합, 원소가 $k$개인 서로 인접한 꼭짓점의 집합, 원소가 $k$개 이하인 꼭짓점 덮개라는 것이다. $R(w, y)$이면 $|y| = m \le |w|$이므로 [[class-np|증명서와 NP]]의 (2)의 (iii)에 의해 세 언어는 $\mathsf{NP}$에 속한다.

**(2)** $u = 3(j - 1) + r$로 한 가지로 쓰이는 것은 $u - 1$을 $3$으로 나눈 몫이 $j - 1$, 나머지가 $r - 1$이라는 것이므로 [[division-theorem|나눗셈 정리]]에 의한다. 인접의 두 조건은 $u$와 $u'$을 맞바꾸어도 같으므로 $G_C$가 그래프로 정해진다.

(i) $v$가 $C$를 만족하면 절마다 $v$가 만족하는 리터럴이 있다. $j$번째 절에서 $v$가 $l_u$를 만족하는 가장 작은 $u$를 $u_j$라 하고 $S = \{u_1, \dots, u_J\}$로 둔다. 서로 다른 $j$에서 $u_j$는 다른 절에 놓여 있으므로 서로 다르고 $|S| = J$이다. $j \ne j'$이면 $u_j$와 $u_{j'}$은 같은 절에 놓여 있지 않다. $l_{u_j}$와 $l_{u_{j'}}$이 번호가 같고 하나는 양, 하나는 음의 리터럴이면 $v$가 둘을 함께 만족할 수 없으므로 이 경우도 없다. 따라서 $S$는 안정집합이다.

(ii) $S$가 안정집합이면 서로 다른 두 원소는 같은 절에 놓여 있지 않다. 따라서 $u \in S$에 $u$가 놓인 절의 번호를 대응시키는 함수 $S \to \{1, \dots, J\}$는 단사이고, [[number-of-elements-is-unique|원소의 개수의 유일성]]의 3에 의해 $|S| \le J$이다. 할당 $v$를, $l_u = (\mathtt{+}, i)$인 $u \in S$가 있으면 $v(p_i) = 1$, 없으면 $v(p_i) = 0$으로 정한다. $u \in S$라 하자. $l_u = (\mathtt{+}, i)$이면 $v$는 $l_u$를 만족한다. $l_u = (\mathtt{-}, i)$이면, $l_{u'} = (\mathtt{+}, i)$인 $u' \in S$가 있을 때 $u' \ne u$이고 $u$와 $u'$이 인접하여 $S$가 안정집합이라는 것에 어긋난다. 그러므로 $v(p_i) = 0$이고 $v$는 $l_u$를 만족한다.

$|S| = J$라 하고 $v$가 모든 $u \in S$에서 $l_u$를 만족하는 할당이라 하자. 위의 단사의 치역은 원소가 $J$개인 $\{1, \dots, J\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\{1, \dots, J\}$이다. 곧 절마다 그 절에 놓인 $u \in S$가 있고 $v$가 $l_u$를 만족하므로 $v$는 $C$를 만족한다. $\alpha(G_C)$는 안정집합의 원소의 개수 가운데 가장 큰 수이므로, 앞에서 보인 $|S| \le J$와 (i)에 의해 마지막 말이 나온다.

(iii) *환원.* $z$가 $J \ge 1$인 $C$의 부호이면 $z \in \mathrm{3SAT}$인 것은 $C$가 만족가능하다는 것이고, (i)과 (ii)에 의해 원소가 $J$개인 $G_C$의 안정집합이 있다는 것과 같다. $z = \varepsilon$이면 빈 CNF에는 길이가 $3$이 아닌 절이 없고 모든 할당이 이것을 만족하므로 $z \in \mathrm{3SAT}$이다. $\emptyset$은 원소가 $0$개인 $K_1$의 안정집합이므로 $\langle K_1 \rangle \# \in \mathrm{STABLE}$이다. 다른 $z$는 모든 절의 길이가 $3$인 CNF의 부호가 아니므로 $z \notin \mathrm{3SAT}$이다. $K_1$의 꼭짓점은 하나뿐이어서 원소가 $2$개인 안정집합이 없으므로 $\langle K_1 \rangle 1^2 \# \notin \mathrm{STABLE}$이다.

*다항 시간.* CF (1)의 (iii)에 의해 세 경우는 $\mathsf{P}$에 속하는 조건으로 나뉜다. $z = \langle C \rangle$일 때 CF (2)의 (i)이 $1^J$을 주고 BF (2)의 (i)에 의해 $1^{3J}$을 얻는다. $1^u$($u \ge 1$)에서 BF (1)의 (ii)로 $1^{u-1}$을, BF (2)의 (v)로 $u - 1$을 $3$으로 나눈 몫과 나머지를 얻으므로, $u = 3(j - 1) + r$일 때의 $1^j$, $1^r$을 값으로 하는 함수가 $\mathsf{FP}$에 있다. 이것을 CF (2)의 (iii)에 넣으면 $l_u$의 부호의 글자($\mathtt{+}$ 또는 $\mathtt{-}$)와 번호 $1^i$을 얻는다. 단어가 같은지는 $\mathsf{P}$에 속하는 관계이므로, $1 \le u, u' \le 3J$에서 "$u \ne u'$이고 $u$와 $u'$이 $G_C$에서 인접한다"와 같은 관계 $R(1^u, 1^{u'}, z)$가 $\mathsf{P}$에 있다. GR (2)의 (iv)를 $\mu(z) = 1^{3J}$과 이 $R$에 쓰면 $\langle G_C \rangle$를 얻고, 뒤에 $1^J \#$을 붙인다.

**(3)** *여그래프.* 쌍의 부호 $w = \langle G \rangle 1^k \#$에서 (1)의 (i)이 $\langle G \rangle$, $1^m$, $1^k$을 준다. $\overline{G}$에서 $i$와 $i'$이 인접하는 것은 $i \ne i'$이고 $G$에서 인접하지 않는다는 것이므로, GR (2)의 (iii)과 (iv)에 의해 $\langle \overline{G} \rangle$를 값으로 하는 함수가 $\mathsf{FP}$에 있다. HS (3)에 의해 $\{1, \dots, m\}$의 부분집합이 $G$의 안정집합인 것은 정확히 $\overline{G}$의 서로 인접한 꼭짓점의 집합일 때이고, 두 말을 맞바꾸어도 그렇다. 그러므로 이 함수는 표의 처음 두 줄의 환원이다. 쌍의 부호가 아닌 단어는 어느 언어에도 속하지 않고, 쌍의 부호가 아닌 $\varepsilon$도 그렇다.

*여집합.* $V = \{1, \dots, m\}$이라 하자. 안정집합의 정의와 [[vertex-cover|꼭짓점 덮개]]의 (1)의 (ii)에 의해, $S \subseteq V$가 안정집합인 것은 $e \subseteq S$인 변 $e$가 없다는 것이고, 이것은 $V - S$가 꼭짓점 덮개라는 것과 같다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|V - S| = m - |S|$이다. $0 \le k \le m$일 때 다음이 성립한다.
$$
\begin{aligned}
&\text{원소가 } k\text{개인 안정집합이 있는 것은} \\
&\text{정확히 원소가 } m - k\text{개 이하인} \\
&\text{꼭짓점 덮개가 있을 때이다.}
\end{aligned}
$$
원소가 $k$개인 안정집합 $S$가 있으면 $V - S$는 원소가 $m - k$개인 꼭짓점 덮개이다. 거꾸로 원소가 $m - k$개 이하인 꼭짓점 덮개 $D$가 있으면 $V - D$는 원소가 $k$개 이상인 안정집합이므로 $k \le \alpha(G)$이고, HS (1)의 (iii)에 의해 원소가 $k$개인 안정집합이 있다.

셋째 줄에서 $k \le m$이면 이것이 환원의 조건이다. $k > m$이면 $V$에는 원소가 $k$개인 부분집합이 없으므로 $w \notin \mathrm{STABLE}$이고 $\varepsilon \notin \mathrm{VC}$이다. 넷째 줄에서 $k \le m$이면 위의 말을 $k$ 대신 $m - k$에 쓴다. $k > m$이면 $V$가 원소가 $k$개 이하인 꼭짓점 덮개이므로 $w \in \mathrm{VC}$이고, $\emptyset$이 안정집합이므로 $\langle G \rangle \# \in \mathrm{STABLE}$이다. $1^m$과 $1^k$에서 $k \le m$인지는 BF (4)의 (i)이, $1^{m-k}$은 BF (2)의 (iii)이 주므로 두 함수는 $\mathsf{FP}$의 원소이다.

**(4)** [[three-sat-is-np-complete|3SAT 의 NP 완전성]]에 의해 $\mathrm{3SAT}$는 NP 완전이다. (2)의 (iii)과 (1)의 (ii), NC (2)의 (i)에 의해 $\mathrm{STABLE}$은 NP 완전이다. 여기에 (3)의 첫째 줄과 셋째 줄의 환원을 써서 같은 방법으로 $\mathrm{CLIQUE}$와 $\mathrm{VC}$도 NP 완전이다. 둘째 문장은 NC (3)의 (ii)이다. 정리가 증명되었다.

**(5)** (i) 처음 둘은 HS (1)의 (iii)이다. $k \le m$이면 (3)에서 보인 것을 $m - k$에 쓰면, $\langle G \rangle 1^k \# \in \mathrm{VC}$인 것은 정확히 $m - k \le \alpha(G)$일 때이다. $k > m$이면 $V$가 원소가 $k$개 이하인 꼭짓점 덮개이므로 $\mathrm{VC}$에 속하고, $m - \alpha(G) \le m < k$이다.

(ii) HS (1)의 (ii)에 의해 $1 \le \alpha(G) \le m$이고 $1 \le \omega(G) \le m$이다. 그러므로 (i)에서 $\mathrm{STABLE}$과 $\mathrm{CLIQUE}$에 관한 말과 $k \ge m - 1$일 때의 말이 나온다. 원소가 $0$개인 꼭짓점 덮개가 있는 것은 정확히 $\emptyset$이 꼭짓점 덮개일 때이고, 꼭짓점 덮개의 (1)의 (i)에 의해 $G$에 변이 없을 때이다.

(iii) $x \in \{0, 1, \#\}^*$에 대한 다음 조건을 생각한다. $x$는 꼭짓점이 $1, \dots, m$인 그래프 $G$의 부호이고, $i_1, \dots, i_k < m$이 있어 다음이 성립한다.

- $\mathrm{STABLE}$: $i_1, \dots, i_k$가 서로 다르고, 어느 두 $i_s + 1$, $i_t + 1$도 인접하지 않는다.
- $\mathrm{CLIQUE}$: $i_1, \dots, i_k$가 서로 다르고, $s \ne t$이면 $i_s + 1$과 $i_t + 1$이 인접한다.
- $\mathrm{VC}$: $i, i' < m$인 모든 $i$, $i'$에서 $i + 1$과 $i' + 1$이 인접하면 $i$나 $i'$이 $i_1, \dots, i_k$ 가운데 하나이다.

$k = 0$이면 고를 것이 없고 조건만 남는다. $k$가 정해져 있으므로 $s$, $t$에 관한 조건은 정해진 개수의 관계를 논리 연산으로 묶은 것이다. GR (2)의 (iii)과 LO (4)의 (i)에 의해 목록의 조건은 $(1^{i_1}, \dots, 1^{i_k}, x)$에 대한 $\mathsf{P}$의 관계이고, "$i_s < m$인 $i_s$가 있다"를 붙이는 것도 LO (4)의 (i)이다. 이것을 $k$번 쓰면 세 조건은 $\mathsf{P}$에 속한다.

처음 둘은 원소가 $k$개인 안정집합, 서로 인접한 꼭짓점의 집합이 있다는 것이다. 셋째에서 $k \ge 1$이면 $\{i_1 + 1, \dots, i_k + 1\}$은 원소가 $k$개 이하인 꼭짓점 덮개이다. 거꾸로 원소가 $k$개 이하인 꼭짓점 덮개 $D$가 있으면, $D = \emptyset$일 때는 $D$ 대신 $\{1\}$을 쓰고(꼭짓점 덮개의 (1)의 (i)), $D$의 원소를 필요하면 겹쳐 적어 $i_1 + 1, \dots, i_k + 1$로 늘어놓는다. $k = 0$이면 셋째 조건은 변이 없다는 것이고 (ii)에 의한다.
:::

## 예시와 반례

:::example[절 두 개의 그래프]
$C$의 절이 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{-}, 2)$와 $(\mathtt{-}, 1), (\mathtt{+}, 2), (\mathtt{+}, 2)$라고 합시다. $J = 2$이고 $G_C$의 꼭짓점은 $1, \dots, 6$입니다. 같은 절에서 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$과 $\{4, 5\}$, $\{4, 6\}$, $\{5, 6\}$이 나옵니다. 반대인 리터럴에서 $\{1, 4\}$, $\{2, 4\}$, $\{3, 5\}$, $\{3, 6\}$이 나옵니다. 첫 절의 $(\mathtt{+}, 1)$은 두 번 적혀 있어서 꼭짓점도 둘이고, 둘은 서로 인접합니다.

꼭짓점 여섯 개의 짝 $15$개 가운데 변이 $10$개이므로 원소가 $2$개인 안정집합은 다섯입니다. $\{1, 5\}$, $\{1, 6\}$, $\{2, 5\}$, $\{2, 6\}$은 $p_1$과 $p_2$가 모두 참이라고 말하고, $\{3, 4\}$는 둘 다 거짓이라고 말합니다. $p_1$, $p_2$의 값 네 가지 가운데 $C$를 만족하는 것은 이 둘뿐입니다.
:::

:::example[한 그래프를 세 가지로 보기]
$G$의 꼭짓점이 $1, \dots, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$, $\{1, 5\}$라고 합시다. $\{2, 4, 5\}$는 안정집합입니다. 여집합 $\{1, 3\}$은 다섯 변을 모두 덮습니다. 여그래프 $\overline{G}$의 변은 $\{1, 3\}$, $\{2, 4\}$, $\{2, 5\}$, $\{3, 5\}$, $\{4, 5\}$이고, $\{2, 4, 5\}$의 세 꼭짓점은 여기에서 서로 인접합니다. 그래서 $\langle G \rangle 1^3 \# \in \mathrm{STABLE}$, $\langle G \rangle 1^2 \# \in \mathrm{VC}$, $\langle \overline{G} \rangle 1^3 \# \in \mathrm{CLIQUE}$입니다.

원소가 $4$개인 안정집합은 없습니다. 있다면 꼭짓점 하나가 변을 모두 덮어야 하는데, 변 $\{1, 2\}$와 $\{3, 4\}$에는 함께 속하는 꼭짓점이 없습니다. 따라서 $\alpha(G) = 3$이고, $\langle G \rangle 1 \#$은 $\mathrm{VC}$에 속하지 않습니다.
:::

:::counterexample[만족가능하지 않은 식]
$C$의 절이 $(\mathtt{+}, 1), (\mathtt{+}, 1), (\mathtt{+}, 1)$과 $(\mathtt{-}, 1), (\mathtt{-}, 1), (\mathtt{-}, 1)$이면 같은 절의 두 꼭짓점도, 다른 절의 두 꼭짓점도 모두 인접합니다. $G_C = K_6$이고 $\alpha(G_C) = 1 < 2$입니다. $C$를 만족하는 할당은 없습니다.
:::

:::counterexample[같은 절 안의 변을 빼면]
바로 앞의 $C$에서 반대인 리터럴만 잇고 같은 절의 꼭짓점은 잇지 않는다고 합시다. 그러면 $\{1, 2\}$가 원소가 $2$개인 안정집합이 됩니다. 두 원소가 모두 첫 절에서 왔고 둘째 절에서는 아무도 오지 않았습니다. $C$는 만족가능하지 않으므로 이렇게 만든 그래프로는 환원이 되지 않습니다. 같은 절 안의 변은 절마다 하나씩 고르게 하는 일을 합니다.
:::

## 확인 질문

:::check[만족시킬 수 있는 절의 개수와 α(G_C) 는 어떤 관계일까요?]
할당 하나가 한꺼번에 만족하는 절의 개수 가운데 가장 큰 것이 $\alpha(G_C)$입니다. 할당 $v$가 만족하는 절에서만 첫째로 맞는 리터럴의 꼭짓점을 모으면 (2)의 (i)과 같은 까닭으로 안정집합입니다. 거꾸로 안정집합 $S$가 있으면 (2)의 (ii)의 할당이 $S$의 꼭짓점이 놓인 $|S|$개의 절을 만족합니다.
:::

:::check[k = 2 이면 STABLE 의 물음은 무엇이 될까요?]
인접하지 않은 서로 다른 두 꼭짓점이 있는지를 묻는 것이므로, $G$가 완전그래프가 아닌지를 묻는 것과 같습니다. 부호에서 짝 $m^2$개를 보면 됩니다. (5)의 (iii)의 가장 작은 예 가운데 하나입니다.
:::

:::check[VC 의 조건을 원소가 정확히 k 개인 꼭짓점 덮개로 바꾸면 달라질까요?]
$k \le m$이면 달라지지 않습니다. 꼭짓점 덮개에 꼭짓점을 더해도 꼭짓점 덮개이므로, 원소가 $k$개보다 적으면 $k$개가 될 때까지 더하면 됩니다. $k > m$이면 달라집니다. 원소가 $k$개인 부분집합이 없지만, 꼭짓점 전체의 집합은 원소가 $k$개 이하인 꼭짓점 덮개입니다.
:::
