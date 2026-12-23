---
title: 두 색의 램지 수
title_en: Ramsey Numbers for Two Colors
aliases: [램지 수, 그래프의 램지 정리, 램지 정리, 램지 수의 점화식, Ramsey number, Ramsey's theorem for graphs, Erdős–Szekeres recurrence]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55"]
level: undergrad
summary: "자연수 s, t 마다, 꼭짓점이 n 개인 모든 그래프에 서로 인접한 꼭짓점 s 개나 서로 인접하지 않은 꼭짓점 t 개가 있게 되는 n 이 있다. 그 가장 작은 n 을 램지 수 R(s, t) 라 한다. 대칭성과 단조성, R(1, t) = 1 과 R(2, t) = t, 점화식 R(s, t) ≤ R(s − 1, t) + R(s, t − 1), 두 색으로 칠한 쌍에 대한 꼴을 증명한다."
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, disjoint-union-count, number-of-subsets-of-given-size, pigeonhole-examples, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, graph-homogeneous-set]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "A First Taste of Ramsey Theory, Theorem (Ramsey's Theorem for Graphs), source/ch_probmeth.ptx:43–71; 같은 절의 첫 Lemma 와 증명, 22–35"
    checked: original
    note: "출처의 정리는 꼭짓점이 R(m, n) 개 이상인 그래프에 크기 m 인 complete subgraph 나 크기 n 인 independent set 이 있게 되는 가장 작은 양의 정수 R(m, n) 이 있다는 것이다. 이 항목의 (2)와 같다. 출처의 증명은 한 꼭짓점의 이웃과 이웃이 아닌 꼭짓점으로 나누어 m + n 에 대한 귀납으로 상한 C(m + n − 2, m − 1) 을 바로 보인다. 이 항목은 같은 나눔으로 존재와 점화식 (4)를 먼저 증명하고, 이항계수의 상한은 항목 '램지 수의 이항계수 상한'에 둔다. 22–35 의 Lemma 는 m = n = 3 이고 꼭짓점이 여섯 이상인 경우를 같은 나눔으로 증명한다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.2; 2.1 Complete graphs, p.3–4"
    checked: original
    note: "p.2 는 r(s, t) 를 K_N 의 변의 모든 빨강·파랑 색칠에 빨간 K_s 나 파란 K_t 가 있는 가장 작은 N 으로 정의한다. (5)의 꼴이다. p.3 은 r(s, t) ≤ r(s, t − 1) + r(s − 1, t) 를 'simple inequality' 라 부르며 증명한다. 색칠을 r(s, t) − 1 개의 꼭짓점 위에 잡고 빨간 차수가 많아야 r(s − 1, t) − 1, 파란 차수가 많아야 r(s, t − 1) − 1 임을 보인다. (4)의 (i)이 이 어림이고 (ii)가 이 부등식이다. p.2 는 Erdős 와 Szekeres 가 램지 수의 'reasonable estimate' 를 처음 주었다고 말하고, 두 사람이 증명한 것으로 이항계수 상한을 적는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Proposition 2.3.1 과 증명, p.14–17; Proposition 2.3.5 와 뒤 문단, p.18–19"
    checked: original
    note: "Proposition 2.3.1 은 꼭짓점이 6개 이상인 경우이고 증명은 한 꼭짓점의 이웃이 셋 이상인 경우와 그렇지 않은 경우로 나눈다. p.18 은 Proposition 2.3.5 의 이항계수 자리에 올 수 있는 가장 작은 수를 R(r, s) 라 정의하고, 모든 r 과 s 에서 R(r, s) = R(s, r) 이 'easy to see' 라 한다((3)의 (i)). 같은 자리의 괄호 안 문장은 R(1, s) = 1 과, s ≥ 2 에서 R(2, s) = s + 1 을 적는데, Proposition 2.3.5 에 r = 2 를 넣으면 C(s, 1) = s 이므로 R(2, s) ≤ s 이다. 이 항목은 (3)의 (ii)에서 R(1, t) = 1 과 R(2, t) = t 를 증명한다. 뒤 문단은 그래프를 두 색으로 칠한 완전그래프로 바꾸어 읽는 것을 설명한다((5))."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.6 The Pigeonhole Principle, Example 1.6.8, p.33–34 와 뒤 문단, p.34"
    checked: original
    note: "출처는 R(i, j) 를 K_n 의 변을 두 색 C_1, C_2 로 칠할 때 색 C_1 의 K_i 나 색 C_2 의 K_j 가 있는 가장 작은 n 으로 정의하고, 그런 n 이 있다는 것은 Ramsey 가 증명했다고만 적는다. Example 1.6.8 은 꼭짓점 여섯인 경우를 한 꼭짓점에서 나가는 다섯 변에 비둘기집 원리를 써서 보이고, 꼭짓점 다섯인 색칠을 그림으로 준다. 예시 '점화식으로 얻는 R(3, 3) 의 상한'과 같은 값이다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Ramsey_Bounds/Ramsey_Bounds.thy:263–266, 305–309, 325–345, 364–396, 502–507"
    checked: original
    note: "형식 증명이다. 263 은 단조성, 308 은 대칭성, 325 와 343 은 한 인수가 1 인 값, 364 와 394 는 한 인수가 2 인 값, 502 는 점화식이다. (3)과 (4)의 (ii)의 진술이 모두 여기에 있다. 출처는 인수에 0 도 허락하고 그때의 값을 0 으로 둔다. 이 항목의 인수는 자연수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. $\omega(G)$, $\alpha(G)$, 안정집합, 쌍의 색칠과 "색 $j$로 동질"은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이고, $\mathscr{P}_2(V)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다.

$s$, $t$, $n$이 자연수일 때, $n$이 **$(s, t)$ 성질**을 갖는다는 것은 정확히 꼭짓점이 $n$개인 모든 그래프 $G$에서 $\omega(G) \ge s$이거나 $\alpha(G) \ge t$라는 것이다. 곧 꼭짓점이 $n$개인 그래프에는 늘 서로 인접한 꼭짓점 $s$개나 서로 인접하지 않은 꼭짓점 $t$개가 있다는 것이다.

다음이 성립한다. 아래에서 $s$, $t$, $n$은 자연수이다.

1. (위로 이어진다) $n$이 $(s, t)$ 성질을 갖고 $m \ge n$인 정수 $m$이면 $m$도 $(s, t)$ 성질을 갖는다.
2. (램지 수) $(s, t)$ 성질을 갖는 자연수가 있다. 그 가운데 가장 작은 것을 **램지 수**(Ramsey number) $\operatorname{R}(s, t)$라 한다. $n$이 $(s, t)$ 성질을 갖는 것은 정확히 $n \ge \operatorname{R}(s, t)$일 때이다. 따라서
   - (i) 꼭짓점이 $\operatorname{R}(s, t)$개 이상인 그래프 $G$에서는 $\omega(G) \ge s$이거나 $\alpha(G) \ge t$이다.
   - (ii) 꼭짓점이 $n$개이고 $\omega(G) < s$, $\alpha(G) < t$인 그래프 $G$가 있는 것은 정확히 $n < \operatorname{R}(s, t)$일 때이다. 이때 그런 그래프 가운데 꼭짓점 집합이 $\{1, \dots, n\}$인 것이 있다.
3. (대칭, 작은 값, 단조성)
   - (i) $\operatorname{R}(s, t) = \operatorname{R}(t, s)$이다.
   - (ii) $\operatorname{R}(1, t) = 1$이고 $\operatorname{R}(2, t) = t$이다.
   - (iii) $s'$, $t'$이 자연수이고 $s \le s'$, $t \le t'$이면 $\operatorname{R}(s, t) \le \operatorname{R}(s', t')$이다.
4. (차수와 점화식) $s \ge 2$이고 $t \ge 2$라 하자.
   - (i) $G = (V, E)$가 $\omega(G) < s$이고 $\alpha(G) < t$인 그래프이면 모든 $v \in V$에서
     $$
     \begin{aligned}
     \deg_G(v) &\le \operatorname{R}(s - 1, t) - 1, \\
     |V| - 1 &- \deg_G(v) \\
     &\le \operatorname{R}(s, t - 1) - 1
     \end{aligned}
     $$
     이다.
   - (ii) $\operatorname{R}(s, t) \le \operatorname{R}(s - 1, t) + \operatorname{R}(s, t - 1)$이다.
5. (두 색으로 칠한 쌍) $p$와 $q$가 서로 다른 두 대상이라 하자. $V$가 $|V| \ge \operatorname{R}(s, t)$인 유한집합이고 $c : \mathscr{P}_2(V) \to \{p, q\}$가 쌍의 색칠이면, $|A| = s$이고 색 $p$로 동질인 $A \subseteq V$가 있거나 $|A| = t$이고 색 $q$로 동질인 $A \subseteq V$가 있다. $n < \operatorname{R}(s, t)$이면 $\{1, \dots, n\}$의 쌍의 색칠 $c : \mathscr{P}_2(\{1, \dots, n\}) \to \{p, q\}$ 가운데 그런 두 종류의 $A$가 모두 없는 것이 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 2를 쓴다.
:::

:::english
Graphs and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs, and the degree $\deg_G(v)$ as in the entry on degree and the handshake lemma. The numbers $\omega(G)$, $\alpha(G)$, stable sets, colorings of pairs and "homogeneous of color $j$" are as in the entry on homogeneous sets, and $\mathscr{P}_2(V)$ as in the entry on the number of subsets of a given size.

For natural numbers $s$, $t$, $n$, we say that $n$ has the **$(s, t)$ property** exactly when every graph $G$ with $n$ vertices satisfies $\omega(G) \ge s$ or $\alpha(G) \ge t$; that is, every graph with $n$ vertices has $s$ pairwise adjacent vertices or $t$ pairwise nonadjacent vertices.

The following hold. Below, $s$, $t$, $n$ are natural numbers.

1. (Upward closure) If $n$ has the $(s, t)$ property and $m \ge n$ is an integer, then $m$ has the $(s, t)$ property.
2. (Ramsey numbers) There is a natural number with the $(s, t)$ property. The least one is called the **Ramsey number** $\operatorname{R}(s, t)$. The number $n$ has the $(s, t)$ property exactly when $n \ge \operatorname{R}(s, t)$. Hence
   - (i) every graph $G$ with at least $\operatorname{R}(s, t)$ vertices satisfies $\omega(G) \ge s$ or $\alpha(G) \ge t$;
   - (ii) there is a graph $G$ with $n$ vertices, $\omega(G) < s$ and $\alpha(G) < t$ exactly when $n < \operatorname{R}(s, t)$, and in that case there is such a graph with vertex set $\{1, \dots, n\}$.
3. (Symmetry, small values, monotonicity)
   - (i) $\operatorname{R}(s, t) = \operatorname{R}(t, s)$.
   - (ii) $\operatorname{R}(1, t) = 1$ and $\operatorname{R}(2, t) = t$.
   - (iii) If $s'$, $t'$ are natural numbers with $s \le s'$ and $t \le t'$, then $\operatorname{R}(s, t) \le \operatorname{R}(s', t')$.
4. (Degrees and the recurrence) Let $s \ge 2$ and $t \ge 2$.
   - (i) If $G = (V, E)$ is a graph with $\omega(G) < s$ and $\alpha(G) < t$, then for every $v \in V$
     $$
     \begin{aligned}
     \deg_G(v) &\le \operatorname{R}(s - 1, t) - 1, \\
     |V| - 1 &- \deg_G(v) \\
     &\le \operatorname{R}(s, t - 1) - 1.
     \end{aligned}
     $$
   - (ii) $\operatorname{R}(s, t) \le \operatorname{R}(s - 1, t) + \operatorname{R}(s, t - 1)$.
5. (Two-colored pairs) Let $p$ and $q$ be two different objects. If $V$ is a finite set with $|V| \ge \operatorname{R}(s, t)$ and $c : \mathscr{P}_2(V) \to \{p, q\}$ is a coloring of the pairs, then there is $A \subseteq V$ with $|A| = s$ that is homogeneous of color $p$, or there is $A \subseteq V$ with $|A| = t$ that is homogeneous of color $q$. If $n < \operatorname{R}(s, t)$, then some coloring of the pairs $c : \mathscr{P}_2(\{1, \dots, n\}) \to \{p, q\}$ has neither kind of set $A$.

In the proofs we use, for the arithmetic and the order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7), (L1)–(L3) and item 2 of the statement of the well-ordering principle.
:::

## 직관

여섯 사람 가운데에는 서로 아는 셋이나 서로 모르는 셋이 있습니다. "셋"을 "$s$명"과 "$t$명"으로 바꾸어도, 사람이 충분히 많기만 하면 같은 일이 일어난다는 것이 이 정리입니다. 얼마나 많아야 충분한지를 재는 수가 $\operatorname{R}(s, t)$입니다.

증명은 한 사람 $v$를 세워 놓고 나머지를 $v$가 아는 쪽과 모르는 쪽으로 가릅니다. 아는 쪽이 $\operatorname{R}(s - 1, t)$명 이상이면 그 안에 서로 아는 $s - 1$명이나 서로 모르는 $t$명이 있습니다. 앞의 경우에는 $v$를 더해 서로 아는 $s$명을 만들고, 뒤의 경우는 이미 끝났습니다. 모르는 쪽이 $\operatorname{R}(s, t - 1)$명 이상일 때도 마찬가지입니다. 그러므로 두 쪽이 모두 모자랄 때만 실패할 수 있고, 그 한계가 (4)의 (i)입니다. 전체가 두 수의 합만큼 되면 두 쪽이 모두 모자랄 수는 없습니다.

$n < \operatorname{R}(s, t)$라는 것은 꼭짓점이 $n$개인 그래프 가운데 두 무리가 모두 없는 것이 **하나라도** 있다는 말입니다((2)의 (ii)). 그래서 $\operatorname{R}(s, t)$를 아래에서 받치려면 그런 그래프 하나를 보이면 되고, 위에서 누르려면 모든 그래프를 한꺼번에 다루어야 합니다.

$s = 2$이면 서로 인접한 두 꼭짓점, 곧 변 하나를 찾는 일입니다. 변이 하나도 없으면 모든 꼭짓점이 안정집합을 이루므로 $t$개면 충분하고, $t - 1$개로는 변이 없는 그래프가 반례가 됩니다. 이것이 $\operatorname{R}(2, t) = t$입니다.

## 증명

:::idea
(1)은 꼭짓점 $n$개가 유도하는 부분그래프로 옮긴다. (2)의 존재는 $s + t$에 대한 귀납법이고, 귀납 단계는 $a$가 $(s - 1, t)$ 성질을, $b$가 $(s, t - 1)$ 성질을 가지면 $a + b$가 $(s, t)$ 성질을 갖는다는 것이다. 이 단계의 차수 어림이 그대로 (4)가 된다. (3)의 대칭은 여그래프로, (5)는 색칠과 그래프의 대응으로 얻는다.
:::

:::hint
한 꼭짓점 $v$를 뺀 나머지는 서로소인 두 집합 $\Gamma_G(v)$와 $(V - \{v\}) - \Gamma_G(v)$로 나뉩니다. 앞의 집합에 원소가 $a$개 이상이면 그 집합이 유도하는 부분그래프에 $(s - 1, t)$ 성질을 쓸 수 있습니다.
:::

:::proof
이 증명에서 "동질의 (n)"은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (n)을 뜻한다.

**(1)의 증명.** $G = (V, E)$를 꼭짓점이 $m$개인 그래프라 하자. $\{1, \dots, n\}$에서 $V$로의 단사가 있으므로([[number-of-elements-is-unique]]의 3) 그 상 $S \subseteq V$는 원소가 $n$개이고, $n \ge 1$이므로 $S \ne \emptyset$이다. $G[S]$는 꼭짓점이 $n$개인 그래프이므로 $\omega(G[S]) \ge s$이거나 $\alpha(G[S]) \ge t$이고, 동질의 (4)의 (ii)에 의해 $\omega(G) \ge s$이거나 $\alpha(G) \ge t$이다.

**차수의 어림.** 다음을 먼저 보인다.

(가) $s \ge 2$, $t \ge 2$이고 자연수 $a$가 $(s - 1, t)$ 성질을, 자연수 $b$가 $(s, t - 1)$ 성질을 갖는다고 하자. $G = (V, E)$가 $\omega(G) < s$이고 $\alpha(G) < t$인 그래프이면 모든 $v \in V$에서 $\deg_G(v) \le a - 1$이고 $|V| - 1 - \deg_G(v) \le b - 1$이다.

$S = \Gamma_G(v)$, $T = (V - \{v\}) - S$라 하자. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|S| = \deg_G(v)$이다. [[graph|그래프]]의 (2)의 (iv)에 의해 $S \subseteq V - \{v\}$이고 $V - \{v\}$는 원소를 $|V| - 1$개 가지므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $|T| = |V| - 1 - \deg_G(v)$이다.

$|S| \ge a$라고 가정하자. $a \ge 1$이므로 $S \ne \emptyset$이고, (1)에 의해 $|S|$는 $(s - 1, t)$ 성질을 가지므로 $\omega(G[S]) \ge s - 1$이거나 $\alpha(G[S]) \ge t$이다. 앞이면 동질의 (4)의 (iii)에 의해 $\omega(G) \ge \omega(G[S]) + 1 \ge s$이고, 뒤이면 동질의 (4)의 (ii)에 의해 $\alpha(G) \ge t$이다. 둘 다 가정에 어긋나므로 $|S| < a$, 곧 (Z1)에 의해 $|S| \le a - 1$이다.

$|T| \ge b$라고 가정하자. 같은 방법으로 $\omega(G[T]) \ge s$이거나 $\alpha(G[T]) \ge t - 1$이다. 앞이면 $\omega(G) \ge s$이고, 뒤이면 동질의 (4)의 (iii)에 의해 $\alpha(G) \ge \alpha(G[T]) + 1 \ge t$이다. 둘 다 어긋나므로 $|T| \le b - 1$이다.

(나) (가)의 $a$, $b$에 대하여 $a + b$는 $(s, t)$ 성질을 갖는다. 그렇지 않으면 꼭짓점이 $a + b$개이고 $\omega(G) < s$, $\alpha(G) < t$인 그래프 $G = (V, E)$가 있다. $V \ne \emptyset$이므로 $v \in V$가 있고, (가)의 두 부등식을 더하면 $a + b - 1 = |V| - 1 \le (a - 1) + (b - 1) = a + b - 2$가 되어 (L3), (L1)에 어긋난다.

**(2)의 증명.** $N \ge 2$인 정수 $N$에 대하여 "$s + t = N$인 모든 자연수 $s$, $t$에 대하여 $(s, t)$ 성질을 갖는 자연수가 있다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. 먼저 $s = 1$이거나 $t = 1$이면 동질의 (1)의 (ii)에 의해 모든 그래프에서 $\omega(G) \ge 1$이고 $\alpha(G) \ge 1$이므로 $1$이 $(s, t)$ 성질을 갖는다. $N = 2$이면 $s = t = 1$이므로 성립한다. $N$에서 성립한다고 하고 $s + t = N + 1$이라 하자. $s \ge 2$이고 $t \ge 2$인 경우만 남았다. $(s - 1) + t = s + (t - 1) = N$이므로 귀납 가정에 의해 $(s - 1, t)$ 성질을 갖는 자연수 $a$와 $(s, t - 1)$ 성질을 갖는 자연수 $b$가 있고, (나)에 의해 $a + b$가 $(s, t)$ 성질을 갖는다.

따라서 $(s, t)$ 성질을 갖는 자연수 전체의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $\operatorname{R}(s, t)$가 있다. $n$이 $(s, t)$ 성질을 가지면 $n \ge \operatorname{R}(s, t)$이고, 거꾸로 $n \ge \operatorname{R}(s, t)$이면 (1)에 의해 $n$이 $(s, t)$ 성질을 갖는다. (i)은 이것을 꼭짓점의 개수에 쓴 것이다. $n$이 $(s, t)$ 성질을 갖지 않는다는 것은 꼭짓점이 $n$개이고 $\omega(G) < s$, $\alpha(G) < t$인 그래프 $G$가 있다는 것이므로 (ii)의 첫 문장이 따른다. 그런 $G$는 [[graph-isomorphism|그래프의 동형]]의 (5)에 의해 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프 $G'$과 동형이고, 동질의 (4)의 (i)에 의해 $\omega(G') < s$, $\alpha(G') < t$이다.

**(3)의 증명.** (i) $n = \operatorname{R}(t, s)$라 하고 $G$를 꼭짓점이 $n$개인 그래프라 하자. 여그래프 $\overline{G}$도 꼭짓점이 $n$개이므로 $\omega(\overline{G}) \ge t$이거나 $\alpha(\overline{G}) \ge s$이다. 동질의 (3)에 의해 이것은 $\alpha(G) \ge t$이거나 $\omega(G) \ge s$라는 것이다. 따라서 $n$은 $(s, t)$ 성질을 갖고 $\operatorname{R}(s, t) \le \operatorname{R}(t, s)$이다. $s$와 $t$를 바꾸면 거꾸로 된 부등식이 나오므로 (L2)에 의해 같다.

(ii) (2)의 증명에서 본 것처럼 $1$이 $(1, t)$ 성질을 갖고, 자연수는 $1$ 이상이므로 $\operatorname{R}(1, t) = 1$이다. $G = (V, E)$를 꼭짓점이 $t$개인 그래프라 하자. $E \ne \emptyset$이면 동질의 (1)의 (ii)와 (iv)에 의해 $\omega(G) \ge 2$이고, $E = \emptyset$이면 같은 (iv)에 의해 $\alpha(G) = |V| = t$이다. 따라서 $t$는 $(2, t)$ 성질을 갖고 $\operatorname{R}(2, t) \le t$이다. $t = 1$이면 $\operatorname{R}(2, 1) \ge 1$이므로 같다. $t \ge 2$이면 $t - 1$은 자연수이고, $\{1, \dots, t - 1\}$ 위의 변이 없는 그래프에서는 같은 (iv)에 의해 $\omega = 1 < 2$이고 $\alpha = t - 1 < t$이다. (2)의 (ii)에 의해 $t - 1 < \operatorname{R}(2, t)$이고 (Z1)에 의해 $t \le \operatorname{R}(2, t)$이다.

(iii) $n = \operatorname{R}(s', t')$이라 하자. 꼭짓점이 $n$개인 그래프 $G$에서 $\omega(G) \ge s' \ge s$이거나 $\alpha(G) \ge t' \ge t$이므로 $n$은 $(s, t)$ 성질을 갖는다.

**(4)의 증명.** (2)에 의해 $a = \operatorname{R}(s - 1, t)$는 $(s - 1, t)$ 성질을, $b = \operatorname{R}(s, t - 1)$은 $(s, t - 1)$ 성질을 갖는다. (i)은 (가)이고, (ii)는 (나)와 램지 수가 가장 작은 수라는 것이다.

**(5)의 증명.** $s$, $t$가 자연수이므로 첫 문장에서 $V \ne \emptyset$이다. $c(e) = p$이면 $c'(e) = 1$, $c(e) = q$이면 $c'(e) = 0$으로 $c' : \mathscr{P}_2(V) \to \{0, 1\}$을 정하면, $A \subseteq V$가 $c$에 대하여 색 $p$로(색 $q$로) 동질인 것은 정확히 $c'$에 대하여 색 $1$로(색 $0$으로) 동질일 때이다. 동질의 (2)의 그래프 $G_{c'}$은 꼭짓점이 $|V| \ge \operatorname{R}(s, t)$개이므로 (2)의 (i)에 의해 $\omega(G_{c'}) \ge s$이거나 $\alpha(G_{c'}) \ge t$이다. 동질의 (1)의 (iii)에 의해 원소가 $s$개인 서로 인접한 꼭짓점의 집합이나 원소가 $t$개인 안정집합이 있고, 동질의 (2)에 의해 이것이 구하는 $A$이다.

$n < \operatorname{R}(s, t)$이면 (2)의 (ii)의 그래프 $G = (\{1, \dots, n\}, E)$에 대하여 $e \in E$이면 $c(e) = p$, 아니면 $c(e) = q$로 둔다. 같은 대응에 의해 색 $p$로 동질인 집합은 $G$의 서로 인접한 꼭짓점의 집합이어서 원소가 $s$개 미만이고, 색 $q$로 동질인 집합은 안정집합이어서 원소가 $t$개 미만이다.
:::

## 예시와 반례

:::example[점화식으로 얻는 R(3, 3) 의 상한]
(4)의 (ii)와 (3)에 의해
$$
\begin{aligned}
\operatorname{R}(3, 3) &\le \operatorname{R}(2, 3) + \operatorname{R}(3, 2) \\
&= 3 + 3 = 6
\end{aligned}
$$
입니다. 이것은 [[pigeonhole-examples|비둘기집 원리의 예]]의 (3), 곧 원소가 $6$개 이상인 집합의 쌍을 두 색으로 칠하면 세 쌍의 색이 모두 같은 세 원소가 있다는 것과 같은 내용입니다. 그 항목의 (4)는 원소가 $5$개일 때 그렇지 않은 색칠을 보여 주므로 (5)에 의해 $\operatorname{R}(3, 3) > 5$이고, 따라서 $\operatorname{R}(3, 3) = 6$입니다.
:::

:::example[변이 하나뿐인 그래프]
꼭짓점이 $4$개이고 변이 하나뿐인 그래프 $G$에서는 $\omega(G) = 2$이고, 변의 한 끝을 뺀 세 꼭짓점이 안정집합이므로 $\alpha(G) = 3$입니다. $\omega(G) < 3$이고 $\alpha(G) < 4$이므로 (2)의 (ii)에 의해 $\operatorname{R}(3, 4) > 4$입니다. 그래프 하나로 얻는 어림이므로, 이것만으로는 $\operatorname{R}(3, 4)$가 실제로 얼마나 큰지 알 수 없습니다.
:::

:::counterexample[꼭짓점이 1000개인 두 그래프]
(2)의 (i)은 "서로 인접한 $s$개가 있거나 서로 인접하지 않은 $t$개가 있다"는 말이고, 꼭짓점이 아무리 많아도 앞의 것이 꼭 있다는 말이 아닙니다. 꼭짓점이 $1000$개인 변이 없는 그래프에는 서로 인접한 두 꼭짓점도 없습니다. 꼭짓점이 $1000$개인 완전그래프에는 원소가 $2$개인 안정집합도 없습니다.
:::

## 확인 질문

:::check[R(1, 1) 은 얼마인가?]
$1$입니다. (3)의 (ii)에 $t = 1$을 넣은 것입니다. 꼭짓점이 $1$개인 그래프는 $\omega(G) = \alpha(G) = 1$이므로 두 조건을 모두 만족합니다.
:::

:::check[꼭짓점이 R(s, t) − 1 개인 그래프에는 두 무리가 모두 없는가?]
그렇지 않을 수 있습니다. $\operatorname{R}(s, t) - 1 \ge 1$일 때 (2)의 (ii)는 두 무리가 모두 없는 그래프가 적어도 하나 있다는 것만 말합니다. $s = t = 3$이면 $\operatorname{R}(3, 3) - 1 = 5$인데, 꼭짓점이 $5$개인 완전그래프에는 서로 인접한 꼭짓점 $3$개가 있습니다.
:::

:::check[s 와 t 가 2 이상이면 R(s, t) 는 s 와 t 이상인가?]
그렇습니다. (3)의 (iii)과 (ii)에 의해 $\operatorname{R}(s, t) \ge \operatorname{R}(2, t) = t$이고, (i)까지 쓰면 $\operatorname{R}(s, t) = \operatorname{R}(t, s) \ge \operatorname{R}(2, s) = s$입니다. $s = 1$이면 $\operatorname{R}(1, t) = 1$이므로 $t \ge 2$일 때 성립하지 않습니다.
:::
