---
title: 방향이 있는 해밀턴 사이클 문제
title_en: The Directed Hamiltonian Cycle Problem
aliases: [방향이 있는 해밀턴 회로 문제, 유향그래프의 해밀턴 사이클, 유향 해밀턴 회로, directed Hamiltonian cycle, directed Hamiltonian circuit, DHC]
kind: theorem
field: computer-science
msc: ["68Q17", "05C20", "05C45"]
level: undergrad
summary: 화살표를 따라 모든 꼭짓점을 한 번씩 지나 처음으로 돌아올 수 있는 유향그래프의 언어는 NP 완전이다. 변마다 꼭짓점 네 개로 된 부품을 두면, 부품에 들어온 해밀턴 사이클은 들어온 쪽으로만 나갈 수 있다. 그래서 고르개라는 꼭짓점 k 개에서 나가는 화살표가 원소가 k 개 이하인 꼭짓점 덮개를 고르는 것이 된다.
requires: [stable-set-clique-and-vertex-cover-problems, vertex-cover, codes-of-graphs-and-reachability, graph, hamiltonian-cycle, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, subset-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: poly-reductions-isabelle
    loc: "Karp21/VC_To_HC/Definitions_HC.thy:11 (hc_node), 15–22 (is_hc, hc), 24–34 (next_edge, first_edge, last_edge), 36–49 (vc_hc); Karp21/VC_To_HC/VC_To_HC.thy:34 (is_reduction_vc_to_hc)"
    checked: original
    note: "꼭짓점 덮개에서 오는 환원이고, 변마다 꼭짓점 네 개로 된 부품과 고르개 k 개를 두는 것이 이 항목과 같다. 출처는 변을 목록으로 받아 그 순서로 한 꼭짓점에 붙은 변들을 잇고, 이 항목은 다른 끝의 번호 순서로 잇는다. 출처는 고르개의 고리도 화살표로 두고, k 가 변에 나오는 꼭짓점의 개수 이하일 때만 부품을 만들며, 꼭짓점이 1 개 이하인 유향그래프를 모두 언어에 넣는다. 이 항목은 고리를 두지 않고, k 가 커도 같은 구성을 쓰며, 꼭짓점이 1 개인 유향그래프를 언어에 넣지 않는다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/Hamiltonian.lean:97 (Graph.IsDirHamCycle), 107 (DirHamCycle), 572 (DirHamCycle.mem_NP); Complexity/Computability/Complexity/Problems/Hamiltonian/Directed.lean:102 (SAT.toDirHamCycle), 258 (polyTimeReducible_SAT_DirHamCycle), 272 (DirHamCycle_npComplete)"
    checked: original
    note: "같은 정리를 SAT 에서 오는 다른 환원으로 증명한다. 출처의 정의에서는 고리가 있는 꼭짓점 하나짜리 유향그래프도 해밀턴 사이클을 갖는다. 꼭짓점을 늘어놓은 것을 증명서로 삼는 것은 (2)와 같다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:27911 (def:hampath), 27920 (thm:hampath), 27924–27995 (증명)"
    checked: original
    note: "두 꼭짓점을 정해 둔 해밀턴 경로의 문제가 NP 완전이라는 것을 3SAT 에서 오는 환원으로 보인다. 이 항목은 다른 부품을 쓴다. 꼭짓점을 늘어놓은 것을 증명서로 삼는 것은 (2)와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유향그래프, 화살표, 고리, 유향그래프의 걸음, 부호 $\langle D \rangle$와 $\langle G \rangle$은 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다. 그래프, 변, 이웃은 [[graph|그래프]], 꼭짓점 덮개는 [[vertex-cover|꼭짓점 덮개]]의 것이다. $\mathrm{VC}$는 [[stable-set-clique-and-vertex-cover-problems|안정집합, 클리크, 꼭짓점 덮개 문제]]의 것으로, 꼭짓점이 $1, \dots, m$인 그래프 $G$에 원소가 $k$개 이하인 꼭짓점 덮개가 있을 때의 단어 $\langle G \rangle 1^k \#$ 전체의 언어이다($m \ge 1$, $k \ge 0$). NP 완전은 [[np-complete-language|NP 완전 언어]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이다.

**방향이 있는 해밀턴 사이클.** $D = (V, E)$가 유향그래프이고 $n = |V| \ge 2$라 하자. $D$의 길이 $n$인 걸음 $w$가 $w(n) = w(0)$이고 $\{0, \dots, n - 1\}$에서 단사이면 $w$를 $D$의 **방향이 있는 해밀턴 사이클**(directed Hamiltonian cycle)이라 한다. $|V| = 1$이면 고리가 있어도 방향이 있는 해밀턴 사이클은 없는 것으로 정한다. 그래프의 [[hamiltonian-cycle|해밀턴 사이클]]은 길이가 $3$ 이상이지만, 방향이 있는 해밀턴 사이클의 길이는 $2$일 수 있다. 언어 $\mathrm{DHC} \subseteq \{0, 1, \#\}^*$는, $m \ge 2$이고 꼭짓점이 $1, \dots, m$이며 방향이 있는 해밀턴 사이클이 있는 유향그래프 $D$의 부호 $\langle D \rangle$ 전체이다.

**정리.** $\mathrm{DHC}$는 NP 완전이다.

**유향그래프 $D_{G,k}$.** $G = (\{1, \dots, m\}, E)$가 그래프이고 $E \ne \emptyset$, $k \ge 1$이라 하자. $\{u, v\} \in E$인 순서쌍 $(u, v)$를 $u$가 작은 것부터, $u$가 같으면 $v$가 작은 것부터 늘어놓아 $(u_1, v_1), \dots, (u_N, v_N)$이라 한다. 변 하나에서 순서쌍이 둘 나오므로 $N = 2|E|$이다. $D_{G,k}$의 꼭짓점은 $1, \dots, k + 2N$이고, 다음과 같이 이름을 붙인다($1 \le j \le k$, $1 \le i \le N$).

| 이름 | 번호 |
|---|---|
| $a_j$ | $j$ |
| $(u_i, v_i, 0)$ | $k + 2i - 1$ |
| $(u_i, v_i, 1)$ | $k + 2i$ |

$a_1, \dots, a_k$를 **고르개**(selector)라 한다. $e = \{u, v\} \in E$일 때 네 꼭짓점 $(u, v, 0)$, $(u, v, 1)$, $(v, u, 0)$, $(v, u, 1)$의 집합을 $e$의 **부품**(gadget)이라 하고 $B_e$로 쓴다. $D_{G,k}$의 화살표는 다음이 전부이다.

- (가) $\{u, v\} \in E$일 때 $(u, v, 0)$에서 $(u, v, 1)$로.
- (나) $\{u, v\} \in E$일 때 $(u, v, 0)$에서 $(v, u, 0)$으로.
- (다) $\{u, v\} \in E$일 때 $(u, v, 1)$에서 $(v, u, 1)$로.
- (라) $1 \le i < N$이고 $u_{i+1} = u_i$일 때 $(u_i, v_i, 1)$에서 $(u_{i+1}, v_{i+1}, 0)$으로.
- (마) $i = 1$이거나 $u_{i-1} \ne u_i$일 때, 모든 $1 \le j \le k$에 대하여 $a_j$에서 $(u_i, v_i, 0)$으로.
- (바) $i = N$이거나 $u_{i+1} \ne u_i$일 때, 모든 $1 \le j \le k$에 대하여 $(u_i, v_i, 1)$에서 $a_j$로.
- (사) $1 \le i, j \le k$이고 $i \ne j$일 때 $a_i$에서 $a_j$로.

다음이 성립한다. (3)과 (4)에서 $G$와 $k$는 위와 같고 $E \ne \emptyset$, $k \ge 1$이다.

1. (다음 꼭짓점) $w$가 유향그래프 $D = (V, E)$의 방향이 있는 해밀턴 사이클이고 $n = |V|$라 하자.
   - (i) 모든 $x \in V$에 대하여 $x = w(i)$인 $0 \le i < n$이 꼭 하나 있다. $s(x) = w(i + 1)$로 두고 $w$에서 $x$의 **다음 꼭짓점**이라 한다. $s : V \to V$는 전단사이고, 모든 $x$에서 $(x, s(x)) \in E$이며 $s(x) \ne x$이다.
   - (ii) 모든 $x \in V$에 대하여, $w'(0) = x$이고 다음 꼭짓점의 함수가 $w$의 것과 같은 $D$의 방향이 있는 해밀턴 사이클 $w'$이 있다.
2. ($\mathsf{NP}$) $\mathrm{DHC} \in \mathsf{NP}$이다.
3. (부품을 지나는 법) $w$가 $D_{G,k}$의 방향이 있는 해밀턴 사이클이고 $s$가 그 다음 꼭짓점의 함수라 하자.
   - (i) $e = \{u, v\} \in E$라 하자. $D_{G,k}$에서 $B_e$ 밖의 꼭짓점에서 $B_e$로 가는 화살표는 모두 $(u, v, 0)$이나 $(v, u, 0)$으로 가고, $B_e$에서 $B_e$ 밖으로 가는 화살표는 모두 $(u, v, 1)$이나 $(v, u, 1)$에서 나간다.
   - (ii) $\{u, v\} \in E$, $x \notin B_{\{u, v\}}$이고 $s(x) = (u, v, 0)$이면, $w$는 $x$ 다음에 아래 둘 가운데 하나를 차례로 지나고 바로 $B_{\{u, v\}}$ 밖으로 나간다.
     - $(u, v, 0)$, $(u, v, 1)$
     - $(u, v, 0)$, $(v, u, 0)$, $(v, u, 1)$, $(u, v, 1)$

     곧 $(u, v, 0)$으로 들어오면 $(u, v, 1)$로 나간다.
   - (iii) $s(a_j) = (u, v, 0)$이라 하자. $w$가 $a_j$ 다음부터 처음으로 다시 고르개에 이르기 전까지 지나는 꼭짓점은 모두 $u$에 붙은 변의 부품에 속한다. $u$의 모든 이웃 $v'$에 대하여 $(u, v', 0)$과 $(u, v', 1)$이 그 가운데 있다.
4. (덮개와 사이클)
   - (i) $w$가 $D_{G,k}$의 방향이 있는 해밀턴 사이클이면, $s(a_j) = (u, v, 0)$인 $j$와 $v$가 있는 $u$ 전체의 집합은 $G$의 꼭짓점 덮개이고 원소가 $k$개 이하이다.
   - (ii) $G$에 원소가 $k$개 이하인 꼭짓점 덮개가 있으면 $D_{G,k}$에 방향이 있는 해밀턴 사이클이 있다.
5. (환원) 다음 값을 갖는 함수 $f : \{0, 1, \#\}^* \to \{0, 1, \#\}^*$는 $\mathsf{FP}$의 원소이고 $\mathrm{VC}$를 $\mathrm{DHC}$로 다항 시간에 환원한다. $x = \langle G \rangle 1^k \#$이고 $G = (\{1, \dots, m\}, E)$가 그래프일 때, $E = \emptyset$이면 $f(x) = 11\#0110\#$이고, $E \ne \emptyset$이고 $k \ge 1$이면 $f(x) = \langle D_{G,k} \rangle$이다. 다른 모든 $x$에서 $f(x) = \varepsilon$이다.
6. (큰 물음과의 관계) $\mathrm{DHC} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
:::

:::english
Directed graphs, arcs, loops, walks in directed graphs and the codes $\langle D \rangle$ and $\langle G \rangle$ are as in "Codes of Graphs and the Reachability Problem". Graphs, edges and neighbours are as in the entry on graphs, and vertex covers as in the entry on vertex covers. $\mathrm{VC}$ is as in the entry on the stable set, clique and vertex cover problems: it is the language of all words $\langle G \rangle 1^k \#$ where $G$ is a graph with vertices $1, \dots, m$ that has a vertex cover with at most $k$ elements ($m \ge 1$, $k \ge 0$). NP-completeness is as in "NP-Complete Languages", polynomial-time reductions as in "Polynomial-Time Reduction", $\mathsf{NP}$ as in "Certificates and the Class NP", and $\mathsf{FP}$ and $\mathsf{P}$ as in "Polynomial-Time Functions and the Class P".

**Directed Hamiltonian cycles.** Let $D = (V, E)$ be a directed graph with $n = |V| \ge 2$. A walk $w$ of length $n$ in $D$ with $w(n) = w(0)$ that is injective on $\{0, \dots, n - 1\}$ is called a **directed Hamiltonian cycle** of $D$. If $|V| = 1$, we stipulate that there is no directed Hamiltonian cycle, even if there is a loop. A Hamiltonian cycle of a graph has length at least $3$, whereas a directed Hamiltonian cycle may have length $2$. The language $\mathrm{DHC} \subseteq \{0, 1, \#\}^*$ consists of the codes $\langle D \rangle$ of all directed graphs $D$ with vertices $1, \dots, m$, $m \ge 2$, that have a directed Hamiltonian cycle.

**Theorem.** $\mathrm{DHC}$ is NP-complete.

**The directed graph $D_{G,k}$.** Let $G = (\{1, \dots, m\}, E)$ be a graph with $E \ne \emptyset$ and let $k \ge 1$. List the ordered pairs $(u, v)$ with $\{u, v\} \in E$, with smaller $u$ first and, for equal $u$, smaller $v$ first, as $(u_1, v_1), \dots, (u_N, v_N)$. Each edge gives two ordered pairs, so $N = 2|E|$. The vertices of $D_{G,k}$ are $1, \dots, k + 2N$, and they are named as follows ($1 \le j \le k$, $1 \le i \le N$).

| Name | Number |
|---|---|
| $a_j$ | $j$ |
| $(u_i, v_i, 0)$ | $k + 2i - 1$ |
| $(u_i, v_i, 1)$ | $k + 2i$ |

We call $a_1, \dots, a_k$ the **selectors**. For $e = \{u, v\} \in E$ the set of the four vertices $(u, v, 0)$, $(u, v, 1)$, $(v, u, 0)$, $(v, u, 1)$ is called the **gadget** of $e$ and written $B_e$. The arcs of $D_{G,k}$ are exactly the following.

- (가) From $(u, v, 0)$ to $(u, v, 1)$ whenever $\{u, v\} \in E$.
- (나) From $(u, v, 0)$ to $(v, u, 0)$ whenever $\{u, v\} \in E$.
- (다) From $(u, v, 1)$ to $(v, u, 1)$ whenever $\{u, v\} \in E$.
- (라) From $(u_i, v_i, 1)$ to $(u_{i+1}, v_{i+1}, 0)$ whenever $1 \le i < N$ and $u_{i+1} = u_i$.
- (마) From $a_j$ to $(u_i, v_i, 0)$ for all $1 \le j \le k$, whenever $i = 1$ or $u_{i-1} \ne u_i$.
- (바) From $(u_i, v_i, 1)$ to $a_j$ for all $1 \le j \le k$, whenever $i = N$ or $u_{i+1} \ne u_i$.
- (사) From $a_i$ to $a_j$ whenever $1 \le i, j \le k$ and $i \ne j$.

The following hold. In (3) and (4), $G$ and $k$ are as above, with $E \ne \emptyset$ and $k \ge 1$.

1. (Next vertex) Let $w$ be a directed Hamiltonian cycle of a directed graph $D = (V, E)$ and $n = |V|$.
   - (i) For every $x \in V$ there is exactly one $0 \le i < n$ with $x = w(i)$. We put $s(x) = w(i + 1)$ and call it the **next vertex** of $x$ in $w$. The function $s : V \to V$ is a bijection, and $(x, s(x)) \in E$ and $s(x) \ne x$ for all $x$.
   - (ii) For every $x \in V$ there is a directed Hamiltonian cycle $w'$ of $D$ with $w'(0) = x$ and with the same next-vertex function as $w$.
2. ($\mathsf{NP}$) $\mathrm{DHC} \in \mathsf{NP}$.
3. (How a gadget is passed) Let $w$ be a directed Hamiltonian cycle of $D_{G,k}$ and $s$ its next-vertex function.
   - (i) Let $e = \{u, v\} \in E$. In $D_{G,k}$ every arc from a vertex outside $B_e$ into $B_e$ goes to $(u, v, 0)$ or $(v, u, 0)$, and every arc from $B_e$ to a vertex outside $B_e$ starts at $(u, v, 1)$ or $(v, u, 1)$.
   - (ii) If $\{u, v\} \in E$, $x \notin B_{\{u, v\}}$ and $s(x) = (u, v, 0)$, then after $x$ the cycle $w$ passes one of the following two sequences in order and then immediately leaves $B_{\{u, v\}}$.
     - $(u, v, 0)$, $(u, v, 1)$
     - $(u, v, 0)$, $(v, u, 0)$, $(v, u, 1)$, $(u, v, 1)$

     That is, if it enters at $(u, v, 0)$, it leaves at $(u, v, 1)$.
   - (iii) Let $s(a_j) = (u, v, 0)$. All vertices that $w$ passes after $a_j$ and before it next reaches a selector belong to gadgets of edges incident to $u$. Among them are $(u, v', 0)$ and $(u, v', 1)$ for every neighbour $v'$ of $u$.
4. (Covers and cycles)
   - (i) If $w$ is a directed Hamiltonian cycle of $D_{G,k}$, then the set of all $u$ for which there are $j$ and $v$ with $s(a_j) = (u, v, 0)$ is a vertex cover of $G$ with at most $k$ elements.
   - (ii) If $G$ has a vertex cover with at most $k$ elements, then $D_{G,k}$ has a directed Hamiltonian cycle.
5. (The reduction) The function $f : \{0, 1, \#\}^* \to \{0, 1, \#\}^*$ with the following values is in $\mathsf{FP}$ and reduces $\mathrm{VC}$ to $\mathrm{DHC}$ in polynomial time. If $x = \langle G \rangle 1^k \#$ with a graph $G = (\{1, \dots, m\}, E)$, then $f(x) = 11\#0110\#$ if $E = \emptyset$, and $f(x) = \langle D_{G,k} \rangle$ if $E \ne \emptyset$ and $k \ge 1$. For all other $x$, $f(x) = \varepsilon$.
6. (Relation to the big question) $\mathrm{DHC} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
:::

## 직관

일방통행 길로 이어진 도시들을 한 번씩만 들르고 처음 도시로 돌아오는 여행을 짜려고 합니다. 이 물음이 꼭짓점 덮개 문제만큼 어렵다는 것을 보이려면, 그래프 $G$와 수 $k$를 받아 "여행을 짤 수 있다"와 "꼭짓점 $k$개 이하로 모든 변을 덮을 수 있다"가 같은 말이 되는 도로망을 만들면 됩니다.

$G$의 변마다 도시 네 개로 된 작은 동네를 하나씩 둡니다.
$$
\begin{array}{ccc}
(u, v, 0) & \rightleftarrows & (v, u, 0) \\
\downarrow & & \downarrow \\
(u, v, 1) & \rightleftarrows & (v, u, 1)
\end{array}
$$
왼쪽 줄이 $u$의 길, 오른쪽 줄이 $v$의 길입니다. 두 길은 위쪽 도시로만 들어오고 아래쪽 도시로만 나갑니다. $u$의 길로 들어온 여행자는 왼쪽 두 도시만 지나 나가거나, 오른쪽까지 네 도시를 다 돌고 나갑니다. 어느 쪽이든 나가는 곳은 $u$의 길입니다. $v$의 길로 새어 나가면 네 도시 가운데 하나가 앞이나 뒤가 막혀 들를 수 없게 됩니다. 이것이 (3)의 (ii)입니다.

꼭짓점 $u$에 붙은 변들의 동네에서 $u$의 길을 차례로 이어 긴 길 하나를 만듭니다. 동네 바깥에서 이 긴 길의 처음으로 들어오는 화살표는 고르개에서만 나오고, 긴 길의 끝에서 동네 바깥으로 나가는 화살표는 고르개로만 갑니다. 고르개는 $k$개이므로 여행은 긴 길을 많아야 $k$번 탑니다. 긴 길을 탄 꼭짓점들을 "고른 꼭짓점"이라 부르면, 모든 동네를 들렀다는 것은 모든 변에 고른 꼭짓점이 있다는 뜻입니다. 두 끝이 모두 골라졌으면 그 동네는 둘이 두 도시씩 나누어 들르고, 하나만 골라졌으면 그 하나가 네 도시를 다 돕니다.

고르개 사이의 화살표 (사)는 남는 고르개를 처리합니다. 덮개의 원소가 $k$개보다 적으면 쓰지 않는 고르개들을 줄줄이 지나가면 됩니다.

## 증명

:::idea
부품 안에서 네 꼭짓점의 앞 꼭짓점과 다음 꼭짓점이 될 수 있는 것은 몇 개 되지 않는다. 다음 꼭짓점의 함수가 전단사라는 것만으로 $(u, v, 0)$으로 들어온 사이클이 $(u, v, 1)$로 나간다는 것이 나온다. 그러면 고르개와 고르개 사이의 토막은 꼭짓점 $u$ 하나에 붙은 부품들만 지나므로, 고르개가 고른 꼭짓점들이 모든 변을 덮어야 한다.
:::

:::hint[1. 두 갈래]
$(u, v, 0)$에서 나가는 화살표는 둘뿐이다. $(u, v, 1)$로 갔다가 $(v, u, 1)$로 간다면 $(v, u, 0)$의 다음 꼭짓점은 무엇일 수 있는가?
:::

:::hint[2. 돌아서 가는 길]
$(u, v, 0)$에서 $(v, u, 0)$으로 갔다고 하자. $(v, u, 1)$에서 부품 밖으로 나가면 $(u, v, 1)$의 바로 앞 꼭짓점은 무엇일 수 있는가?
:::

:::hint[3. 덮개에서 사이클로]
덮개의 원소 $u$마다 $u$에 붙은 변의 부품을 차례로 지난다. 변의 다른 끝도 덮개에 있으면 두 꼭짓점만, 없으면 네 꼭짓점을 지난다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 번호는 "GR", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다. 상수, 사영, 이어 붙이기, 합성, 경우 나누기, 논리 연산은 PF (6)과 CL (1)–(4)에 의하며 다시 적지 않는다.

**(1)** (i) $w$는 $\{0, \dots, n - 1\}$에서 단사이므로 그 값은 $n$개이고, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $V$ 전체이다. 그러므로 $i$가 꼭 하나 있다. $w$가 걸음이므로 $(x, s(x)) \in E$이다. $w$는 $\{1, \dots, n\}$에서도 단사이다. $w(n) = w(0)$이 $w(1), \dots, w(n - 1)$과 다르기 때문이다. 따라서 $s(w(i)) = s(w(j))$, 곧 $w(i + 1) = w(j + 1)$이면 $i = j$이고 $s$는 단사이다. $w(1), \dots, w(n)$은 모두 $s$의 값이고 $V$ 전체이므로 $s$는 전사이다. $0 \le i \le n - 2$이면 $w(i + 1) \ne w(i)$이고, $n \ge 2$이므로 $w(n) = w(0) \ne w(n - 1)$이다. 그러므로 $s(x) \ne x$이다.

(ii) $x = w(r)$, $0 \le r < n$이라 하자. $0 \le i \le n - r$이면 $w'(i) = w(r + i)$, $n - r \le i \le n$이면 $w'(i) = w(r + i - n)$으로 둔다. $i = n - r$에서 두 값은 $w(n) = w(0)$으로 같다. $w'$의 이웃한 두 값은 $w$의 이웃한 두 값이고, $w'(n) = w(r) = w'(0)$이며, $w'(0), \dots, w'(n - 1)$은 $w(0), \dots, w(n - 1)$을 순서만 바꾸어 늘어놓은 것이다. 그러므로 $w'$은 방향이 있는 해밀턴 사이클이고 다음 꼭짓점의 함수도 같다.

**(2)** GR (2)의 (iii)의 첫 함수를 $M$으로 쓰고, "$x$가 유향그래프의 부호이고 $(|u|, |v|)$가 그 화살표이다"를 $\operatorname{Arc}(x, u, v)$로 쓴다. $x \in \{0, 1, \#\}^*$와 $y \in \{1, \#\}^*$에 대한 관계 $R(x, y)$를 다음이 모두 성립하는 것으로 정한다.

- $|M(x)| \ge 2$이다. $y$는 $\#$로 끝맺은 목록이고, 항의 개수가 $|M(x)|$이며, 항이 서로 다르다.
- $i < |M(x)|$인 모든 $i$에서, $i + 1 < |M(x)|$이면 $\operatorname{Arc}(x, \operatorname{item}_\#(y, 1^{i+1}), \operatorname{item}_\#(y, 1^{i+2}))$이고, $i + 1 = |M(x)|$이면 $\operatorname{Arc}(x, \operatorname{item}_\#(y, 1^{i+1}), \operatorname{item}_\#(y, 1))$이다.

GR (2)의 (iii), LO (1)의 (i)–(iii), LO (4)의 (i), LO (7)의 (ii), BF (4)의 (i)에 의해 $R \in \mathsf{P}$이다. $D = (\{1, \dots, m\}, E)$이고 $x = \langle D \rangle$라 하자. $R(x, y)$이면 $y$의 $i + 1$번째 항의 길이를 $w(i)$로($0 \le i < m$), $w(m) = w(0)$으로 둔 $w$가 방향이 있는 해밀턴 사이클이다. 항은 $1$로만 된 단어이므로 항이 다르면 길이가 다르다. 거꾸로 방향이 있는 해밀턴 사이클 $w$가 있으면 $y = [1^{w(0)}, \dots, 1^{w(m-1)}]_\#$에서 $R(x, y)$이고, GR (2)의 (i)에 의해 $|y| \le m(m + 1) \le |x|$이다. $x$가 유향그래프의 부호가 아니면 $M(x) = \varepsilon$이므로 $R(x, y)$인 $y$가 없다. [[class-np|증명서와 NP]]의 (3)을 $C = d = 1$로 쓰면 $\mathrm{DHC} \in \mathsf{NP}$이다.

**(3)** 순서쌍을 늘어놓은 순서에서 첫째 성분이 $u$인 것들은 이웃해 있고, 그 안에서는 둘째 성분이 커지는 순서이다. 그 첫 번째 것에만 (마)의 화살표가 들어오고, 마지막 것에서만 (바)의 화살표가 나간다. 서로 다른 변의 부품은 서로소이고, 고르개가 아닌 꼭짓점은 모두 어느 한 부품에 속한다.

(i) (가), (나), (다)의 화살표는 한 부품 안의 것이고, (사)의 화살표는 고르개 사이의 것이다. (라)의 화살표는 $(u_i, v_i, 1)$에서 나가 $(u_{i+1}, v_{i+1}, 0)$으로 간다. (마)의 화살표는 셋째 성분이 $0$인 꼭짓점으로 가고 (바)의 화살표는 셋째 성분이 $1$인 꼭짓점에서 나간다.

(ii) $p = (u, v, 0)$, $p' = (u, v, 1)$, $q = (v, u, 0)$, $q' = (v, u, 1)$, $B = \{p, p', q, q'\}$으로 줄여 쓴다. $B$ 안의 화살표는 $p$에서 $p'$과 $q$로, $q$에서 $q'$과 $p$로, $p'$에서 $q'$으로, $q'$에서 $p'$으로 가는 여섯 개이다. (i)에 의해 $s(p) \in \{p', q\}$, $s(q) \in \{q', p\}$이고, $s(p')$은 $q'$이거나 $B$ 밖에 있으며 $s(q')$은 $p'$이거나 $B$ 밖에 있다. 또 $s(y) = p'$이면 $y \in \{p, q'\}$이다. (1)에 의해 $s$는 전단사이고, 가정에 의해 $s(x) = p$, $x \notin B$이므로 $s(q) \ne p$이다. 따라서 $s(q) = q'$이다. 그러면 $s(p') \ne q'$이므로 $s(p')$은 $B$ 밖에 있다.

$s(p) = p'$이면 $w$는 $x$ 다음에 $p$, $p'$을 지나고 $B$ 밖으로 나간다. $s(p) = q$라 하자. $s$는 전사이므로 $s(y) = p'$인 $y$가 있고, $y \in \{p, q'\}$이며 $s(p) \ne p'$이므로 $s(q') = p'$이다. 그러므로 $w$는 $x$ 다음에 $p$, $q$, $q'$, $p'$을 지나고 $B$ 밖으로 나간다.

(iii) (마)에 의해 $(u, v)$는 첫째 성분이 $u$인 순서쌍 가운데 첫 번째 것이다. 그 순서쌍을 차례로 $(u, v_1), \dots, (u, v_r)$라 하고 $B_i$를 변 $\{u, v_i\}$의 부품이라 하자. $v_1 = v$이고, $v_1, \dots, v_r$는 $u$의 이웃 전체이며, $B_1, \dots, B_r$는 서로소이다. $1 \le i \le r$에 대하여 다음을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $w$는 $a_j$ 다음에 $B_1 \cup \dots \cup B_i$의 꼭짓점만 지나 $(u, v_i, 1)$에 이르고, 그때까지 $(u, v_1, 0), (u, v_1, 1), \dots, (u, v_i, 0), (u, v_i, 1)$을 모두 지나며, $s((u, v_i, 1))$은 $B_i$ 밖에 있다. $i = 1$이면 $a_j \notin B_1$이므로 (ii)이다. $i$에서 성립하고 $i < r$이라 하자. $(u, v_i, 1)$에서 $B_i$ 밖으로 가는 화살표는 $(u, v_{i+1}, 0)$으로 가는 (라)의 화살표뿐이다. $(u, v_i)$ 바로 뒤의 순서쌍이 $(u, v_{i+1})$이므로 (바)는 해당하지 않기 때문이다. 그러므로 $s((u, v_i, 1)) = (u, v_{i+1}, 0)$이고, $(u, v_i, 1) \notin B_{i+1}$이므로 (ii)에 의해 $i + 1$에서도 성립한다.

$i = r$이면 $(u, v_r)$는 첫째 성분이 $u$인 마지막 순서쌍이므로, $(u, v_r, 1)$에서 $B_r$ 밖으로 가는 화살표는 고르개로 가는 (바)의 화살표뿐이다. 따라서 $s((u, v_r, 1))$은 고르개이고, $a_j$ 다음부터 그 고르개 전까지 지난 꼭짓점은 $B_1 \cup \dots \cup B_r$에 속한다.

**(4)** (i) 이 집합을 $C$라 하자. $s(a_j)$가 고르개가 아닌 $j$마다 $s(a_j) = (u, v, 0)$인 $u$가 하나 정해지고 $C$는 이런 $u$ 전체이므로, $C$의 원소는 $k$개 이하이다. $e = \{u, v\} \in E$라 하자. $k \ge 1$이므로 (1)의 (ii)에 의해 $w(0) = a_1$로 두어도 된다. $w(i) = (u, v, 0)$인 $0 < i < n$을 잡고($n$은 $D_{G,k}$의 꼭짓점의 개수), $w(i')$이 고르개인 $i' < i$ 가운데 가장 큰 것을 잡아 $w(i') = a_j$라 하자. 그러면 $s(a_j) = w(i' + 1)$은 고르개가 아니므로 (마)에 의해 $(u', v', 0)$ 꼴이고 $u' \in C$이다. $w(i)$는 $a_j$ 다음부터 다시 고르개에 이르기 전에 지나는 꼭짓점이므로, (iii)에 의해 $u'$에 붙은 변의 부품에 속한다. $w(i) \in B_e$이고 부품은 서로소이므로 $e$가 바로 그 변이고 $u' \in e$이다. 따라서 $e \cap C \ne \emptyset$이고 $C$는 꼭짓점 덮개이다.

(ii) $C$가 원소가 $k$개 이하인 꼭짓점 덮개라 하고, $C$의 원소 가운데 붙은 변이 있는 것을 작은 것부터 $c_1, \dots, c_l$이라 하자. 변마다 $C$에 속하는 끝이 있고 그 끝에는 붙은 변이 있으므로, $C' = \{c_1, \dots, c_l\}$도 꼭짓점 덮개이다. $E \ne \emptyset$이므로 $1 \le l \le k$이다. $u \in C'$이고 $\{u, v\} \in E$일 때 꼭짓점의 열 $\sigma(u, v)$를 다음으로 정한다.

- $v \in C'$이면 $(u, v, 0)$, $(u, v, 1)$.
- $v \notin C'$이면 $(u, v, 0)$, $(v, u, 0)$, $(v, u, 1)$, $(u, v, 1)$.

이웃한 두 꼭짓점 사이의 화살표는 차례로, 앞의 경우 (가), 뒤의 경우 (나), (가), (다)이다. $u$의 이웃을 작은 것부터 $v_1, \dots, v_r$라 하고 $\sigma(u, v_1), \dots, \sigma(u, v_r)$를 차례로 이은 열을 $\gamma(u)$라 하자. $\gamma(u)$는 $(u, v_1, 0)$에서 시작해 $(u, v_r, 1)$에서 끝나고, 이은 곳에는 (라)의 화살표가 있다. 이제
$$
\begin{aligned}
&a_1,\ \gamma(c_1),\ a_2,\ \gamma(c_2),\ \dots,\ a_l,\ \gamma(c_l), \\
&a_{l+1},\ \dots,\ a_k,\ a_1
\end{aligned}
$$
을 차례로 늘어놓은 열을 $w$라 하자. $l = k$이면 둘째 줄은 $a_1$뿐이다. $a_j$에서 $\gamma(c_j)$로는 (마), $\gamma(c_j)$에서 다음 고르개로는 (바), $l < k$일 때 $a_{l+1}, \dots, a_k, a_1$의 이웃한 두 고르개 사이에는 (사)의 화살표가 있다. $l \ge 1$이므로 $l < k$이면 $k \ne 1$이고, $a_k$와 $a_1$은 서로 다르다. 그러므로 $w$는 걸음이다.

끝의 $a_1$을 빼고 모든 꼭짓점이 한 번씩 나오는지 본다. 고르개는 한 번씩 나온다. $\{u, v\} \in E$이고 $t \in \{0, 1\}$이라 하자. $(u, v, t)$는 $\sigma(u, v)$와 $\sigma(v, u)$에만 나올 수 있다. $u \in C'$이면 $(u, v, t)$는 $\sigma(u, v)$에 한 번 나온다. 이때 $\sigma(v, u)$는, $v \notin C'$이면 정해지지 않고 $v \in C'$이면 $(v, u, 0)$, $(v, u, 1)$뿐이므로 $(u, v, t)$가 나오지 않는다. $u \notin C'$이면 $C'$이 덮개이므로 $v \in C'$이고, $(u, v, t)$는 $\sigma(v, u)$에 한 번 나오며 $\sigma(u, v)$는 정해지지 않는다. $C'$의 원소 $u$와 그 이웃 $v$마다 $\sigma(u, v)$는 $w$에 한 번만 들어 있으므로, $w$는 모든 꼭짓점을 한 번씩 지나고 $a_1$로 돌아온다. $D_{G,k}$의 꼭짓점은 $k + 2N \ge 5$개이므로 $w$는 방향이 있는 해밀턴 사이클이다.

**(5)** *입력 읽기.* 안정집합, 클리크, 꼭짓점 덮개 문제의 (1)의 (i)에 의해, $\langle G \rangle 1^k \#$ 꼴의 단어 전체의 언어는 $\mathsf{P}$에 속하고, $G$와 $k$는 $x$에서 하나로 정해지며, $x$가 이 꼴이면 $y = \langle G \rangle$, $z = 1^k$이고 아니면 $y = z = \varepsilon$인 두 함수는 $\mathsf{FP}$의 원소이다.

*순서쌍의 목록.* $i, j < |M(y)|$인 쌍을 $i$가 작은 것부터, $i$가 같으면 $j$가 작은 것부터 늘어놓고, $\operatorname{Arc}(y, 1^{i+1}, 1^{j+1})$이면 $1^{i+1} 0 1^{j+1} \#$을, 아니면 $\varepsilon$을 이은 단어를 $\Pi$라 하자. LO (2)의 (ii)에 의해 $x$에서 $\Pi$를 얻는 함수는 $\mathsf{FP}$의 원소이다. $x$가 위의 꼴이면 $\Pi$는 $1^{u_1} 0 1^{v_1}, \dots, 1^{u_N} 0 1^{v_N}$을 항으로 하는 목록이고, $E = \emptyset$인 것은 정확히 $\Pi = \varepsilon$일 때이다. LO (1)의 (ii)가 $1^N$을 준다. $g \in \{1\}^*$일 때 $U(g)$와 $V(g)$를 $\operatorname{item}_\#(\Pi, g)$의 첫 $0$ 앞의 단어와 뒤의 단어로 둔다. LO (1)의 (iii)과 CL (7)에 의해 $\mathsf{FP}$의 원소인 함수이다. $1 \le |g| \le N$이면 $U(g) = 1^{u_{|g|}}$, $V(g) = 1^{v_{|g|}}$이고, $|g|$가 이 범위 밖이면 $U(g) = V(g) = \varepsilon$이다.

*화살표.* $h \in \{1\}^*$가 $k < |h| \le k + 2N$이면 $|h| - k + 1 = 2i + t$인 $1 \le i \le N$과 $t \in \{0, 1\}$이 하나씩 있고, 번호가 $|h|$인 꼭짓점은 $(u_i, v_i, t)$이다. $1^i$과 $1^t$은 BF (2)의 (i), (iii), (v)에 의해 $h$와 $z$에서 $\mathsf{FP}$의 원소인 함수로 얻으며, 이것을 $I(h)$, $t(h)$로 쓴다. $h, h' \in \{1\}^*$에 대한 관계 $R(h, h', x)$를 다음 가운데 하나가 성립하는 것으로 정한다.

- $|h|, |h'| > k$이고, 다음 가운데 하나이다.
  - $I(h) = I(h')$, $t(h) = \varepsilon$, $t(h') = 1$이다.
  - $U(I(h)) = V(I(h'))$, $V(I(h)) = U(I(h'))$, $t(h) = t(h')$이다.
  - $I(h') = I(h) 1$, $U(I(h)) = U(I(h'))$, $t(h) = 1$, $t(h') = \varepsilon$이다.
- $|h| \le k < |h'|$이고 $t(h') = \varepsilon$이며, $I(h')$에서 마지막 글자를 지운 단어 $g$에 대하여 $U(g) \ne U(I(h'))$이다.
- $|h'| \le k < |h|$이고 $t(h) = 1$이며 $U(I(h) 1) \ne U(I(h))$이다.
- $|h|, |h'| \le k$이고 $h \ne h'$이다.

CL (4), BF (1)의 (ii), BF (4)의 (i)에 의해 $R \in \mathsf{P}$이다. $x$가 위의 꼴이고 $E \ne \emptyset$, $k \ge 1$, $1 \le |h|, |h'| \le k + 2N$이라 하자. 첫째 조건의 세 경우는 차례로 (가), (나)와 (다), (라)이다. 둘째 조건은 (마)이다. $|I(h')| = 1$이면 $U(g) = \varepsilon \ne U(I(h'))$이므로 $i = 1$인 경우도 들어 있다. 셋째 조건은 (바)이고, $|I(h)| = N$이면 $U(I(h) 1) = \varepsilon$이므로 $i = N$인 경우도 들어 있다. 넷째 조건은 (사)이다. 그러므로 $R(h, h', x)$인 것은 정확히 $D_{G,k}$에서 번호 $|h|$에서 번호 $|h'|$으로 가는 화살표가 있을 때이다.

*환원.* $\mu(x)$를, $x$가 위의 꼴이고 $E \ne \emptyset$, $k \ge 1$이면 $1^{k + 2N}$, 아니면 $\varepsilon$으로 둔다. $\mu \in \mathsf{FP}$이므로 GR (2)의 (iv)에 의해, 앞의 경우 $\langle D_{G,k} \rangle$이고 뒤의 경우 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다. $E = \emptyset$인 경우의 값만 $11\#0110\#$으로 바꾸면 $f$이므로 $f \in \mathsf{FP}$이다.

$x \in \mathrm{VC}$인 것이 $f(x) \in \mathrm{DHC}$인 것과 같음을 본다. $x$가 $\langle G \rangle 1^k \#$ 꼴이 아니면 $x \notin \mathrm{VC}$이고 $f(x) = \varepsilon$은 부호가 아니므로 $\mathrm{DHC}$에 속하지 않는다. $x = \langle G \rangle 1^k \#$이라 하자. $E = \emptyset$이면 [[vertex-cover|꼭짓점 덮개]]의 (1)의 (i)에 의해 $\emptyset$이 덮개이므로 $x \in \mathrm{VC}$이고, $11\#0110\#$은 화살표가 $(1, 2)$와 $(2, 1)$인 유향그래프의 부호이므로 $\mathrm{DHC}$에 속한다. $E \ne \emptyset$이고 $k = 0$이면 원소가 $0$개인 $\emptyset$이 덮개가 아니므로 $x \notin \mathrm{VC}$이고, $f(x) = \varepsilon \notin \mathrm{DHC}$이다. $E \ne \emptyset$이고 $k \ge 1$이면 (4)이다.

**정리의 증명.** 안정집합, 클리크, 꼭짓점 덮개 문제의 (4)에 의해 $\mathrm{VC}$는 NP 완전이다. (5)에 의해 $\mathrm{VC} \le_{\mathrm{p}} \mathrm{DHC}$이고 (2)에 의해 $\mathrm{DHC} \in \mathsf{NP}$이므로, NC (2)의 (i)에 의해 $\mathrm{DHC}$는 NP 완전이다.

**(6)** $\mathrm{DHC}$가 NP 완전이므로 NC (3)의 (ii)이다.
:::

## 예시와 반례

:::example[변이 하나인 그래프]
$G = (\{1, 2\}, \{\{1, 2\}\})$이고 $k = 1$이라 합시다. 순서쌍은 $(1, 2)$, $(2, 1)$이고 $N = 2$이므로 $D_{G,1}$의 꼭짓점은 $5$개입니다. 번호는 $a_1$이 $1$, $(1, 2, 0)$이 $2$, $(1, 2, 1)$이 $3$, $(2, 1, 0)$이 $4$, $(2, 1, 1)$이 $5$입니다. 화살표는 부품 안의 여섯 개와, $1$에서 $2$와 $4$로 가는 두 개, $3$과 $5$에서 $1$로 가는 두 개로 모두 열 개이고 부호는
$$
11111\#0101000110100010100110100\#
$$
입니다. 방향이 있는 해밀턴 사이클은 $1$에서 시작하면 $1, 2, 4, 5, 3, 1$과 $1, 4, 2, 3, 5, 1$의 둘입니다. 앞의 것은 덮개 $\{1\}$, 뒤의 것은 덮개 $\{2\}$를 고른 것이고, 둘 다 부품을 돌아서 지납니다.
:::

:::example[꼭짓점 셋이 한 줄로 이어진 그래프]
$G = (\{1, 2, 3\}, \{\{1, 2\}, \{2, 3\}\})$이고 $k = 1$이라 합시다. 순서쌍은 $(1, 2)$, $(2, 1)$, $(2, 3)$, $(3, 2)$이고 꼭짓점은 $1 + 2 \cdot 4 = 9$개입니다. 원소가 하나인 덮개는 $\{2\}$뿐입니다. (4)의 (ii)가 만드는 사이클은
$$
\begin{aligned}
&a_1,\ (2,1,0),\ (1,2,0),\ (1,2,1),\ (2,1,1), \\
&(2,3,0),\ (3,2,0),\ (3,2,1),\ (2,3,1),\ a_1
\end{aligned}
$$
이고, 번호로 적으면 $1$, $4$, $2$, $3$, $5$, $6$, $8$, $9$, $7$, $1$입니다. $5$에서 $6$으로 가는 화살표가 $2$에 붙은 두 부품을 잇는 (라)의 화살표입니다.
:::

:::counterexample[모두 도달할 수 있지만 사이클이 없는 유향그래프]
꼭짓점이 $1, 2, 3$이고 화살표가 $(1, 2)$, $(2, 1)$, $(2, 3)$, $(3, 2)$인 유향그래프에서는 어느 꼭짓점에서든 모든 꼭짓점에 도달할 수 있습니다. 그러나 방향이 있는 해밀턴 사이클은 없습니다. $1$과 $3$의 다음 꼭짓점이 될 수 있는 것은 $2$뿐인데, (1)의 (i)에 의해 다음 꼭짓점의 함수는 단사여야 하기 때문입니다. 도달할 수 있는지는 다항 시간에 알 수 있지만, 그것만으로 이 문제에 답할 수는 없습니다.
:::

:::counterexample[고르개 사이의 화살표를 빼면]
변이 $\{1, 2\}$ 하나인 그래프와 $k = 3$에서는 $\{1, 2\}$가 원소가 $3$개 이하인 덮개입니다. (사)의 화살표를 빼면 고르개의 다음 꼭짓점은 $(1, 2, 0)$이나 $(2, 1, 0)$이어야 합니다. 고르개는 셋이고 다음 꼭짓점의 함수는 단사이므로 방향이 있는 해밀턴 사이클이 있을 수 없습니다. (사)가 있으면 $a_1$, $(1, 2, 0)$, $(1, 2, 1)$, $a_2$, $(2, 1, 0)$, $(2, 1, 1)$, $a_3$, $a_1$이 사이클입니다.
:::

## 확인 질문

:::check[K₄ 와 k = 3 에서 만든 유향그래프의 꼭짓점은 몇 개일까요?]
$K_4$의 변은 $6$개이므로 $N = 12$이고 꼭짓점은 $3 + 2 \cdot 12 = 27$개입니다. 고르개 $3$개와 부품 $6$개에 네 개씩입니다. $K_4$에서 꼭짓점 셋을 고르면 덮개이므로 이 유향그래프에는 방향이 있는 해밀턴 사이클이 있습니다. $k = 2$이면 고르지 않은 두 꼭짓점을 잇는 변이 덮이지 않으므로 사이클이 없습니다.
:::

:::check[G 에 붙은 변이 없는 꼭짓점 m + 1 을 더하면 만든 유향그래프는 어떻게 바뀔까요?]
바뀌지 않습니다. 꼭짓점과 화살표는 변에서 나온 순서쌍의 열과 $k$만으로 정해지고, 새 꼭짓점이 들어 있는 순서쌍은 없습니다. 꼭짓점 덮개 쪽에서도 붙은 변이 없는 꼭짓점은 덮개에 넣을 까닭이 없으므로 답이 바뀌지 않습니다.
:::
