---
title: 해밀턴 사이클 문제
title_en: The Hamiltonian Cycle Problem
aliases: [해밀턴 회로 문제, 방향이 없는 해밀턴 회로 문제, Hamiltonian cycle problem, Hamiltonian circuit problem, undirected Hamiltonian cycle, HC]
kind: theorem
field: computer-science
msc: ["68Q17", "05C45"]
level: undergrad
summary: 해밀턴 사이클이 있는 그래프의 언어는 NP 완전이다. 유향그래프의 꼭짓점 하나를 들어오는 꼭짓점, 가운데 꼭짓점, 나가는 꼭짓점의 셋으로 나누고 화살표를 나가는 꼭짓점과 들어오는 꼭짓점을 잇는 변으로 바꾸면, 가운데 꼭짓점의 이웃이 둘뿐이어서 변만으로도 화살표의 방향을 지키게 된다.
requires: [directed-hamiltonian-cycle-problem, hamiltonian-cycle, cycle-in-a-graph, ore-theorem, graph, degree-and-handshake-lemma, codes-of-graphs-and-reachability, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, mathematical-induction]
proof: full
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Problems/Hamiltonian.lean:117 (HamCycle), 643 (HamCycle.mem_NP); Complexity/Computability/Complexity/Problems/Hamiltonian/Undirected.lean:17–38 (구성의 설명), 80 (Graph.split), 456 (Graph.split_mem_HamCycle_iff), 584 (polyTimeReducible_DirHamCycle_HamCycle), 602 (HamCycle_npComplete)"
    checked: original
    note: "꼭짓점을 셋으로 나누는 같은 환원이다. 출처는 고리도 변으로 옮긴다. 출처의 정의에서는 고리가 있는 꼭짓점 하나짜리 유향그래프가 해밀턴 사이클을 갖고 그 상이 삼각형이므로 맞는다. 이 항목의 정의에서는 갖지 않으므로 고리를 버린다. 출처는 NP 에 속한다는 것을 검증기를 만들어 보이고, 이 항목은 (1)의 (i)로 방향이 있는 문제에서 끌어낸다."
  - ref: poly-reductions-isabelle
    loc: "Karp21/HC_To_UHC/Definitions_UHC.thy:14–21 (is_uhc, uhc), 30–44 (hc_to_uhc); Karp21/HC_To_UHC/HC_To_UHC.thy:40 (is_reduction_hc_uhc)"
    checked: original
    note: "꼭짓점을 셋으로 나누고 고리를 버리는 것이 이 항목과 같다. 출처는 꼭짓점이 1 개 이하인 그래프를 모두 언어에 넣으므로 그 경우를 따로 다룬다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:28058 (thm:uham), 28116–28154 (풀이 예), 28327–28335 (방향에 대한 주의), 28351–28355, 28357–28361, 28388–28392 (연습문제)"
    checked: original
    note: "두 꼭짓점을 정해 둔 해밀턴 경로에 대한 같은 방법의 환원이고, 시작과 끝의 꼭짓점은 셋으로 나누지 않고 하나씩만 둔다. 반례 '화살표의 방향만 지우면'은 방향을 지우면 거꾸로 지나는 길이 생긴다는 출처의 주의와 같은 발상이고, 반례 '가운데 꼭짓점을 두지 않으면'은 가운데 꼭짓점의 이웃이 둘인 것이 하는 일을 묻는 출처의 연습문제와 같은 발상이다. (1)처럼 변마다 두 방향의 화살표를 두는 것도 출처의 연습문제에 있는데, 거기서는 환원의 방향을 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유향그래프, 고리, $D_G$, 부호 $\langle D \rangle$와 $\langle G \rangle$은 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이고, 방향이 있는 해밀턴 사이클과 $\mathrm{DHC}$는 [[directed-hamiltonian-cycle-problem|방향이 있는 해밀턴 사이클 문제]]의 것이다. 그래프와 변은 [[graph|그래프]], 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이다. NP 완전은 [[np-complete-language|NP 완전 언어]], 다항 시간에 환원한다는 것은 [[polynomial-time-reduction|다항 시간 환원]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이다.

언어 $\mathrm{HC} \subseteq \{0, 1, \#\}^*$는, $m \ge 1$이고 꼭짓점이 $1, \dots, m$이며 해밀턴 사이클이 있는 그래프 $G$의 부호 $\langle G \rangle$ 전체이다. 그래프의 해밀턴 사이클은 길이가 $3$ 이상이므로 이런 $G$에서는 $m \ge 3$이다.

**정리.** $\mathrm{HC}$는 NP 완전이다.

**꼭짓점을 셋으로 나누기.** $m \ge 1$이고 $D = (\{1, \dots, m\}, E)$가 유향그래프라 하자. 꼭짓점이 $1, \dots, 3m$인 그래프 $S(D)$를 다음으로 정한다. $1 \le v \le m$일 때 세 꼭짓점에 이름을 붙인다.

| 이름 | 번호 |
|---|---|
| $v^{\mathrm{in}}$ | $3v - 2$ |
| $v^{\mathrm{mid}}$ | $3v - 1$ |
| $v^{\mathrm{out}}$ | $3v$ |

$S(D)$의 변은 다음이 전부이다.

- $1 \le v \le m$일 때 $\{v^{\mathrm{in}}, v^{\mathrm{mid}}\}$와 $\{v^{\mathrm{mid}}, v^{\mathrm{out}}\}$.
- $(u, v) \in E$이고 $u \ne v$일 때 $\{u^{\mathrm{out}}, v^{\mathrm{in}}\}$.

$D$의 고리는 쓰지 않는다. 다음이 성립한다. $D$는 위와 같다.

1. (그래프와 유향그래프)
   - (i) $G = (V, E)$가 그래프이고 $|V| \ge 3$이라 하자. $G$의 해밀턴 사이클과 $D_G$의 방향이 있는 해밀턴 사이클은 같은 함수들이다.
   - (ii) $\mathrm{HC} \in \mathsf{NP}$이다.
2. (사이클 옮기기) $w$가 $D$의 방향이 있는 해밀턴 사이클이면, $0 \le i < m$에서
   $$
   \begin{aligned}
   c(3i) &= w(i)^{\mathrm{in}}, \\
   c(3i + 1) &= w(i)^{\mathrm{mid}}, \\
   c(3i + 2) &= w(i)^{\mathrm{out}}
   \end{aligned}
   $$
   이고 $c(3m) = w(0)^{\mathrm{in}}$인 $c$는 $S(D)$의 해밀턴 사이클이다.
3. (사이클 되돌리기) $S(D)$에 해밀턴 사이클이 있으면, $c(0) = 1^{\mathrm{mid}}$이고 $c(1) = 1^{\mathrm{out}}$인 $S(D)$의 해밀턴 사이클 $c$가 있다. 이런 $c$마다, $0 \le i \le m$에서 $c(3i) = w(i)^{\mathrm{mid}}$인 함수 $w : \{0, \dots, m\} \to \{1, \dots, m\}$이 있고, $w$는 $D$의 방향이 있는 해밀턴 사이클이다.
4. (환원) $y = \langle D \rangle$이면 $\langle S(D) \rangle$이고, $y \in \{0, 1, \#\}^*$가 유향그래프의 부호가 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이고, $\mathrm{DHC}$를 $\mathrm{HC}$로 다항 시간에 환원한다. $m = 1$일 때도 $D$에 고리가 있든 없든 $\langle D \rangle \notin \mathrm{DHC}$이고 $\langle S(D) \rangle \notin \mathrm{HC}$이다.
5. (큰 물음과의 관계) $\mathrm{HC} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
:::

:::english
Directed graphs, loops, $D_G$ and the codes $\langle D \rangle$ and $\langle G \rangle$ are as in "Codes of Graphs and the Reachability Problem", and directed Hamiltonian cycles and $\mathrm{DHC}$ are as in "The Directed Hamiltonian Cycle Problem". Graphs and edges are as in the entry on graphs, and Hamiltonian cycles as in "Hamiltonian Cycles and Paths". NP-completeness is as in "NP-Complete Languages", polynomial-time reductions as in "Polynomial-Time Reduction", $\mathsf{NP}$ as in "Certificates and the Class NP", and $\mathsf{FP}$ and $\mathsf{P}$ as in "Polynomial-Time Functions and the Class P".

The language $\mathrm{HC} \subseteq \{0, 1, \#\}^*$ consists of the codes $\langle G \rangle$ of all graphs $G$ with vertices $1, \dots, m$, $m \ge 1$, that have a Hamiltonian cycle. Since a Hamiltonian cycle of a graph has length at least $3$, such a $G$ has $m \ge 3$.

**Theorem.** $\mathrm{HC}$ is NP-complete.

**Splitting vertices into three.** Let $m \ge 1$ and let $D = (\{1, \dots, m\}, E)$ be a directed graph. Define a graph $S(D)$ with vertices $1, \dots, 3m$ as follows. For $1 \le v \le m$ we name three vertices.

| Name | Number |
|---|---|
| $v^{\mathrm{in}}$ | $3v - 2$ |
| $v^{\mathrm{mid}}$ | $3v - 1$ |
| $v^{\mathrm{out}}$ | $3v$ |

The edges of $S(D)$ are exactly the following.

- $\{v^{\mathrm{in}}, v^{\mathrm{mid}}\}$ and $\{v^{\mathrm{mid}}, v^{\mathrm{out}}\}$ for $1 \le v \le m$.
- $\{u^{\mathrm{out}}, v^{\mathrm{in}}\}$ whenever $(u, v) \in E$ and $u \ne v$.

Loops of $D$ are not used. The following hold, with $D$ as above.

1. (Graphs and directed graphs)
   - (i) Let $G = (V, E)$ be a graph with $|V| \ge 3$. The Hamiltonian cycles of $G$ and the directed Hamiltonian cycles of $D_G$ are the same functions.
   - (ii) $\mathrm{HC} \in \mathsf{NP}$.
2. (Carrying cycles over) If $w$ is a directed Hamiltonian cycle of $D$, then the function $c$ with
   $$
   \begin{aligned}
   c(3i) &= w(i)^{\mathrm{in}}, \\
   c(3i + 1) &= w(i)^{\mathrm{mid}}, \\
   c(3i + 2) &= w(i)^{\mathrm{out}}
   \end{aligned}
   $$
   for $0 \le i < m$ and $c(3m) = w(0)^{\mathrm{in}}$ is a Hamiltonian cycle of $S(D)$.
3. (Carrying cycles back) If $S(D)$ has a Hamiltonian cycle, then it has a Hamiltonian cycle $c$ with $c(0) = 1^{\mathrm{mid}}$ and $c(1) = 1^{\mathrm{out}}$. For every such $c$ there is a function $w : \{0, \dots, m\} \to \{1, \dots, m\}$ with $c(3i) = w(i)^{\mathrm{mid}}$ for $0 \le i \le m$, and $w$ is a directed Hamiltonian cycle of $D$.
4. (The reduction) The function with value $\langle S(D) \rangle$ if $y = \langle D \rangle$, and $\varepsilon$ if $y \in \{0, 1, \#\}^*$ is not the code of a directed graph, is in $\mathsf{FP}$ and reduces $\mathrm{DHC}$ to $\mathrm{HC}$ in polynomial time. For $m = 1$ too, whether or not $D$ has a loop, $\langle D \rangle \notin \mathrm{DHC}$ and $\langle S(D) \rangle \notin \mathrm{HC}$.
5. (Relation to the big question) $\mathrm{HC} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
:::

## 직관

일방통행 길이 있는 도로망을, 어느 쪽으로든 다닐 수 있는 길만으로 흉내 내려고 합니다. 화살표를 그냥 변으로 바꾸면 거꾸로 가는 여행까지 허락하게 됩니다. 그래서 도시마다 입구, 가운데, 출구의 세 방을 두고, 도시 $u$에서 $v$로 가는 길을 $u$의 출구와 $v$의 입구를 잇는 복도로 바꿉니다.

가운데 방은 자기 도시의 입구와 출구에만 이어져 있습니다. 모든 방을 한 번씩 들르려면 가운데 방도 들러야 하고, 그러려면 입구, 가운데, 출구를 이어서 지나야 합니다. 어느 도시 하나를 입구에서 출구 쪽으로 지났다고 합시다. 가운데 방은 이미 들렀으니 출구에서는 다른 도시의 입구로만 갈 수 있고, 그래서 다음 도시도 입구에서 출구 쪽으로 지납니다. 이렇게 끝까지 방향이 지켜집니다.

여행 전체를 거꾸로 돌면 모든 도시를 출구에서 입구 쪽으로 지나게 됩니다. 변에는 방향이 없으므로 이것도 해밀턴 사이클이지만, 뒤집어 읽으면 화살표를 바로 따라가는 여행이 됩니다. (3)에서 $c(1) = 1^{\mathrm{out}}$으로 맞추어 두는 것이 이 뒤집기입니다.

해밀턴 사이클이 있는지에 대해서는 [[ore-theorem|오레 정리]] 같은 충분조건이 알려져 있습니다. 이런 조건은 성립하면 답을 주지만, 성립하지 않을 때는 아무 말도 하지 않습니다. 이 정리는 모든 그래프에서 답을 주는 다항 시간의 방법이 있다면 $\mathsf{P} = \mathsf{NP}$라는 것입니다.

## 증명

:::idea
$v^{\mathrm{mid}}$의 이웃은 $v^{\mathrm{in}}$과 $v^{\mathrm{out}}$뿐이고 해밀턴 사이클은 꼭짓점마다 붙은 변을 둘씩 지나므로, 해밀턴 사이클은 $\{v^{\mathrm{in}}, v^{\mathrm{mid}}\}$와 $\{v^{\mathrm{mid}}, v^{\mathrm{out}}\}$을 모두 지난다. 한 곳에서 방향을 정하면 나머지 방향이 차례로 정해진다.
:::

:::hint[1. NP 에 속한다는 것]
꼭짓점이 $3$개 이상이면 그래프의 해밀턴 사이클은 $D_G$의 방향이 있는 해밀턴 사이클과 같다. 이미 $\mathsf{NP}$에 속한다고 아는 언어로 $\mathrm{HC}$를 나타내 보자.
:::

:::hint[2. 다음 꼭짓점 정하기]
$c(3i + 1) = v^{\mathrm{out}}$이고 바로 앞이 $v^{\mathrm{mid}}$라 하자. $c(3i + 2)$는 어떤 꼭짓점일 수 있는가? 그다음은?
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 번호는 "GR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[cycle-in-a-graph|그래프의 사이클]]의 번호는 "사이클", [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 번호는 "해밀턴", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다. 상수, 이어 붙이기, 합성, 경우 나누기, 논리 연산은 [[polynomial-time-function|다항 시간 함수]]의 (6)과 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1)–(4)에 의하며 다시 적지 않는다.

**(1)** (i) $n = |V|$라 하자. 해밀턴 (2)에 의해 $G$의 해밀턴 사이클은 길이가 $n$인 사이클, 곧 $w(n) = w(0)$이고 $\{0, \dots, n - 1\}$에서 단사인 $G$의 길이 $n$인 걸음 $w$이다. $n \ge 3$이므로 이런 걸음은 모두 사이클이다. GR (1)의 (iii)에 의해 $G$의 걸음과 $D_G$의 걸음은 같으므로, 이것은 $D_G$의 방향이 있는 해밀턴 사이클의 정의와 같다.

(ii) 꼭짓점이 $3$개 이상인 그래프의 부호 전체의 언어를 $K$라 하자. GR (2)의 (ii), (iii)과 BF (4)의 (i)에 의해 $K \in \mathsf{P}$이다. $\langle G \rangle = \langle D_G \rangle$이고 해밀턴 (2)에 의해 해밀턴 사이클이 있는 그래프는 꼭짓점이 $3$개 이상이므로, (i)에 의해 $\mathrm{HC} = \mathrm{DHC} \cap K$이다. 방향이 있는 해밀턴 사이클 문제의 (2)에 의해 $\mathrm{DHC} \in \mathsf{NP}$이고, [[class-np|증명서와 NP]]의 (4)와 (5)에 의해 $\mathrm{HC} \in \mathsf{NP}$이다.

**(2)** 방향이 있는 해밀턴 사이클이 있으므로 $m \ge 2$이고 $3m \ge 6$이다. $c(3i)$와 $c(3i + 1)$, $c(3i + 1)$과 $c(3i + 2)$는 첫째 종류의 변으로 이어져 있다. $0 \le i < m$일 때 $c(3i + 2) = w(i)^{\mathrm{out}}$과 $c(3i + 3) = w(i + 1)^{\mathrm{in}}$은, $(w(i), w(i + 1))$이 화살표이고 방향이 있는 해밀턴 사이클 문제의 (1)의 (i)에 의해 $w(i) \ne w(i + 1)$이므로 둘째 종류의 변으로 이어져 있다. $i = m - 1$일 때는 $w(m) = w(0)$을 썼다. $w(0), \dots, w(m - 1)$은 서로 다르므로 $c$는 $\{0, \dots, 3m - 1\}$에서 단사이고 $c(3m) = c(0)$이다. 그러므로 $c$는 길이 $3m$인 사이클이고, 해밀턴 (2)에 의해 해밀턴 사이클이다.

**(3)** $S(D)$에 해밀턴 사이클이 있다고 하자. 해밀턴 (3)의 (iii)에 의해 $c(0) = 1^{\mathrm{mid}}$인 해밀턴 사이클 $c$가 있다. $c(3m) = c(0)$이므로 $c(1)$과 $c(3m - 1)$은 $1^{\mathrm{mid}}$의 이웃이고, $3m - 1 \ge 2$이므로 서로 다르다. $1^{\mathrm{mid}}$의 이웃은 $1^{\mathrm{in}}$과 $1^{\mathrm{out}}$뿐이므로 둘 가운데 하나가 $1^{\mathrm{out}}$이다. $c(3m - 1) = 1^{\mathrm{out}}$이면 $c$를 거꾸로 간 걸음으로 바꾼다. 사이클 (3)의 (ii), (iii)에 의해 이것도 해밀턴 사이클이고, $0$에서의 값은 $1^{\mathrm{mid}}$, $1$에서의 값은 $1^{\mathrm{out}}$이다.

이제 $c$가 $c(0) = 1^{\mathrm{mid}}$, $c(1) = 1^{\mathrm{out}}$인 해밀턴 사이클이라 하자. $c$가 지나는 변 전체의 집합을 $F$라 하면, 사이클 (2)에 의해 $c$가 지나는 변 가운데 $v^{\mathrm{mid}}$에 붙은 것은 $2$개이다. $v^{\mathrm{mid}}$에 붙은 $S(D)$의 변은 $\{v^{\mathrm{in}}, v^{\mathrm{mid}}\}$와 $\{v^{\mathrm{mid}}, v^{\mathrm{out}}\}$의 둘뿐이므로, 모든 $v$에서 두 변이 모두 $F$에 속한다. 또 $1 \le t \le 3m - 1$이면 $\{0, \dots, 3m\}$에서 $c$의 값이 $c(t)$인 곳은 $t$ 하나이므로, $\{c(t), x\} \in F$이면 $x$는 $c(t - 1)$이나 $c(t + 1)$이다. 이것을 (★)라 하자.

$0 \le i < m$인 모든 $i$에 대하여 $c(3i) = v_i^{\mathrm{mid}}$이고 $c(3i + 1) = v_i^{\mathrm{out}}$인 $v_i$가 있고, $i \ge 1$이면 $(v_{i-1}, v_i) \in E$라는 것을 $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 $v_0 = 1$이다. $i$에서 성립하고 $i + 1 < m$이라 하자.

- $c(3i + 2)$는 $c(3i + 1) = v_i^{\mathrm{out}}$의 이웃이고 $c(3i) = v_i^{\mathrm{mid}}$와 다르다. $v_i^{\mathrm{out}}$의 이웃은 $v_i^{\mathrm{mid}}$와, $(v_i, v) \in E$, $v \ne v_i$인 $v^{\mathrm{in}}$뿐이다. 그러므로 $c(3i + 2) = v^{\mathrm{in}}$이고 $(v_i, v) \in E$인 $v$가 있다. $v_{i+1} = v$로 둔다.
- $\{v^{\mathrm{in}}, v^{\mathrm{mid}}\} \in F$이고 $c(3i + 1) = v_i^{\mathrm{out}} \ne v^{\mathrm{mid}}$이므로, (★)를 $t = 3i + 2$로 쓰면 $c(3i + 3) = v^{\mathrm{mid}}$이다.
- $3i + 3 \le 3m - 3$이다. $\{v^{\mathrm{mid}}, v^{\mathrm{out}}\} \in F$이고 $c(3i + 2) = v^{\mathrm{in}} \ne v^{\mathrm{out}}$이므로, (★)를 $t = 3i + 3$으로 쓰면 $c(3i + 4) = v^{\mathrm{out}}$이다.

끝으로 $i = m - 1$에서 $c(3m - 2) = v_{m-1}^{\mathrm{out}}$이다. 위의 첫째 줄과 같이 $c(3m - 1) = v^{\mathrm{in}}$이고 $(v_{m-1}, v) \in E$, $v \ne v_{m-1}$인 $v$가 있다. 그런데 $c(3m - 1)$은 $c(3m) = 1^{\mathrm{mid}}$의 이웃이므로 $1^{\mathrm{in}}$이나 $1^{\mathrm{out}}$이고, 따라서 $v = 1 = v_0$이다. 그러므로 $(v_{m-1}, v_0) \in E$이고 $v_{m-1} \ne v_0$이어서 $m \ge 2$이다. $0 \le i < m$에서 $w(i) = v_i$, $w(m) = v_0$으로 두면 모든 $0 \le i \le m$에서 $c(3i) = w(i)^{\mathrm{mid}}$이다. $c$가 $\{0, \dots, 3m - 1\}$에서 단사이므로 $v_0, \dots, v_{m-1}$은 서로 다르고, $w$는 $D$의 방향이 있는 해밀턴 사이클이다.

**(4)** GR (2)의 (iii)의 첫 함수를 $M$으로 쓰고, "$y$가 유향그래프의 부호이고 $(|u|, |v|)$가 그 화살표이다"를 $\operatorname{Arc}(y, u, v)$로 쓴다. $y$에서 $1^{3|M(y)|}$을 얻는 함수 $\mu$는 BF (2)의 (ii)에 의해 $\mathsf{FP}$의 원소이다. $h \in \{1\}^*$에 대하여 $|h| + 2$를 $3$으로 나눈 몫과 나머지를 $q$와 $r$라 하자. BF (2)의 (v)에 의해 $h$에서 $1^q$과 $1^r$를 얻는 함수는 $\mathsf{FP}$의 원소이다. $1 \le |h| \le 3m$이면 $1 \le q \le m$이고, 번호가 $|h|$인 꼭짓점은 $r = 0, 1, 2$일 때 차례로 $q^{\mathrm{in}}$, $q^{\mathrm{mid}}$, $q^{\mathrm{out}}$이다. $h'$에 대한 몫과 나머지를 $q'$, $r'$으로 쓰고, 관계 $R(h, h', y)$를 다음 가운데 하나가 성립하는 것으로 정한다.

- $q = q'$이고, $r$와 $r'$ 가운데 하나는 $1$이고 다른 하나는 $1$이 아니다.
- $q \ne q'$, $r = 2$, $r' = 0$이고 $\operatorname{Arc}(y, 1^q, 1^{q'})$이다.
- $q \ne q'$, $r = 0$, $r' = 2$이고 $\operatorname{Arc}(y, 1^{q'}, 1^q)$이다.

GR (2)의 (iii)에 의해 $R \in \mathsf{P}$이다. $y = \langle D \rangle$이고 $1 \le |h|, |h'| \le 3m$이면, $R(h, h', y)$인 것은 정확히 번호 $|h|$와 $|h'|$인 두 꼭짓점이 $S(D)$에서 인접할 때이다. $R(h, h, y)$는 성립하지 않고 $R(h, h', y)$이면 $R(h', h, y)$이다. 그러므로 GR (2)의 (iv)에 의해, $y = \langle D \rangle$이면 $\langle S(D) \rangle$이고 부호가 아니면($\mu(y) = \varepsilon$) $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다.

$y = \langle D \rangle$이면 (2)와 (3)에 의해 $D$에 방향이 있는 해밀턴 사이클이 있는 것은 정확히 $S(D)$에 해밀턴 사이클이 있을 때이고, 앞의 경우 $m \ge 2$이다. $m = 1$이면 정의에 의해 $\langle D \rangle \notin \mathrm{DHC}$이고, 따라서 $\langle S(D) \rangle \notin \mathrm{HC}$이다. $y$가 유향그래프의 부호가 아니면 $y \notin \mathrm{DHC}$이고, $\varepsilon$은 그래프의 부호가 아니므로 $\varepsilon \notin \mathrm{HC}$이다.

**정리의 증명.** 방향이 있는 해밀턴 사이클 문제의 정리에 의해 $\mathrm{DHC}$는 NP 완전이다. (4)에 의해 $\mathrm{DHC} \le_{\mathrm{p}} \mathrm{HC}$이고 (1)의 (ii)에 의해 $\mathrm{HC} \in \mathsf{NP}$이므로, NC (2)의 (i)에 의해 $\mathrm{HC}$는 NP 완전이다.

**(5)** $\mathrm{HC}$가 NP 완전이므로 NC (3)의 (ii)이다.
:::

## 예시와 반례

:::example[꼭짓점 둘이 서로 화살표로 이어진 유향그래프]
$D$의 꼭짓점이 $1, 2$이고 화살표가 $(1, 2)$, $(2, 1)$이면 $1, 2, 1$이 방향이 있는 해밀턴 사이클입니다. $S(D)$는 꼭짓점이 $6$개이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{4, 5\}$, $\{5, 6\}$, $\{3, 4\}$, $\{6, 1\}$이므로 $1, 2, 3, 4, 5, 6, 1$이 해밀턴 사이클입니다. 화살표 $(2, 1)$을 빼면 $1^{\mathrm{in}}$의 이웃이 $1^{\mathrm{mid}}$ 하나만 남아 해밀턴 사이클이 없어집니다.
:::

:::example[오레 조건이 성립하지 않는 그래프]
꼭짓점이 $1, \dots, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프에는 해밀턴 사이클 $1, 2, 3, 4, 5, 1$이 있습니다. 모든 꼭짓점의 [[degree-and-handshake-lemma|차수]]가 $2$이므로 인접하지 않는 $1$과 $3$의 차수의 합은 $4$이고 꼭짓점의 개수 $5$보다 작습니다. [[ore-theorem|오레 정리]]의 (6)의 가정은 해밀턴 사이클이 있기 위한 충분조건이지 필요조건이 아닙니다.
:::

:::counterexample[화살표의 방향만 지우면]
$D$의 꼭짓점이 $1, 2, 3$이고 화살표가 $(1, 2)$, $(2, 3)$, $(1, 3)$이라 합시다. $3$에서 나가는 화살표가 없으므로 방향이 있는 해밀턴 사이클은 없습니다. 방향을 지운 그래프는 삼각형이어서 해밀턴 사이클이 있습니다. $S(D)$에서는 $3^{\mathrm{out}}$의 이웃이 $3^{\mathrm{mid}}$ 하나뿐이므로 해밀턴 사이클이 없습니다.
:::

:::counterexample[가운데 꼭짓점을 두지 않으면]
꼭짓점마다 $v^{\mathrm{in}}$과 $v^{\mathrm{out}}$만 두고 $\{v^{\mathrm{in}}, v^{\mathrm{out}}\}$을 변으로 넣는다고 합시다. $D$의 꼭짓점이 $1, 2, 3$이고 화살표가 $(1, 2)$, $(2, 1)$, $(2, 3)$, $(3, 2)$이면 $D$에는 방향이 있는 해밀턴 사이클이 없습니다. $1$과 $3$에서 나가는 화살표가 모두 $2$로만 가기 때문입니다. 그런데 새 그래프에는
$$
\begin{aligned}
&1^{\mathrm{in}},\ 1^{\mathrm{out}},\ 2^{\mathrm{in}},\ 3^{\mathrm{out}}, \\
&3^{\mathrm{in}},\ 2^{\mathrm{out}},\ 1^{\mathrm{in}}
\end{aligned}
$$
이라는 해밀턴 사이클이 있습니다. $2^{\mathrm{in}}$과 $2^{\mathrm{out}}$을 이어서 지나지 않아도 되는 것이 문제입니다. $2^{\mathrm{mid}}$가 있으면 이렇게 지날 수 없습니다.
:::

## 확인 질문

:::check[꼭짓점이 1 개이고 고리가 있는 유향그래프에서 고리도 변으로 바꾸면 무엇이 잘못될까요?]
$\{1^{\mathrm{out}}, 1^{\mathrm{in}}\}$이 변이 되어 새 그래프는 삼각형이고 해밀턴 사이클이 있습니다. 꼭짓점이 $1$개인 유향그래프는 $\mathrm{DHC}$에 속하지 않으므로 환원이 틀리게 됩니다. $m \ge 2$이면 고리에서 온 변을 넣어도 답은 바뀌지 않습니다. 가운데 꼭짓점에 붙은 두 변과 $\{v^{\mathrm{out}}, v^{\mathrm{in}}\}$을 모두 지나면 길이 $3$인 사이클이 닫혀 버리기 때문입니다.
:::

:::check[그래프 G 에서 S(D_G) 를 만들면, G 의 답과 S(D_G) 의 답은 늘 같을까요?]
꼭짓점이 $3$개 이상이면 같습니다. (1)의 (i)과 (2), (3)에 의해, 두 그래프에 해밀턴 사이클이 있다는 것은 모두 $D_G$에 방향이 있는 해밀턴 사이클이 있다는 것과 같습니다. 꼭짓점이 $1$개일 때도 둘 다 없어서 같습니다. 꼭짓점이 $2$개이고 그 둘이 인접하면 다릅니다. $G$에는 해밀턴 사이클이 없지만 $D_G$에는 길이 $2$인 방향이 있는 해밀턴 사이클이 있습니다. 그래서 $S(D_G)$에는 길이 $6$인 해밀턴 사이클이 있습니다.
:::
