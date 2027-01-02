---
title: 무게가 있는 유향그래프와 최단 걸음
title_en: Weighted Directed Graphs and Shortest Walks
aliases: [최단 경로, 최단 걸음, 가중 그래프, 걸음의 무게, 음수 순환, 최단 무게, weighted digraph, shortest path, shortest walk, negative cycle]
kind: theorem
field: combinatorics
msc: ["05C12", "05C20", "05C22"]
level: undergrad
summary: 화살표마다 실수의 무게가 적힌 유향그래프에서 지나는 무게의 합이 가장 작은 걸음을 최단 걸음이라 한다. 갈 수 있는 곳인데도 최단 걸음이 없게 만드는 것은 무게의 합이 음수인 순환뿐이고, 그런 순환이 끼지 않으면 꼭짓점을 되풀이하지 않는 최단 걸음이 있다. 최단 걸음의 토막은 다시 최단 걸음이다.
requires: [codes-of-graphs-and-reachability, distance-in-a-digraph, cycle-detection-by-dfs, number-of-functions, number-of-elements-is-unique, sum-over-a-finite-set, maximum-of-finite-set, archimedean-property, order-properties-of-reals, well-ordering-principle, strong-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8장 Shortest Paths, 8.1절 Shortest Path Trees, p.274; 8.2절 Negative Edges, p.274–276 (Figure 8.3 과 각주 2, p.275; Figure 8.4, p.276); 8.5절 Directed Acyclic Graphs: Depth-First Search, p.282; 8장 Exercises 11, p.300"
    checked: original
    note: "출처는 음수 순환에 닿는 경로가 있으면 최단 경로가 없고, 없으면 있다고 적으며(p.275), 정확히는 경로가 아니라 걸음의 이야기라고 각주 2 에 밝힌다. 이 항목은 처음부터 걸음으로 적고, 그 판정을 꼭짓점마다 나누어 (2)로 증명한다. 최단 경로의 부분 경로가 최단 경로라는 것은 p.274 에 있다. (5)의 식은 p.282 의 점화식과 같다. 반례 '단사인 걸음의 토막이 가장 가볍지 않은 경우'는 무방향 그래프에 음수인 변이 있으면 최단 경로의 부분 경로가 최단 경로가 아닐 수 있다는 p.275–276 의 말과 Figure 8.4 와 같은 발상이다. 확인 질문 '모든 화살표의 무게가 $-1$인 유향그래프에서 $\\delta(s, v)$가 $s$에서 도달할 수 있는 모든 $v$에서 정해지는 것은 언제인가요?'는 모든 무게가 음수인 유향그래프를 다루는 연습문제 11 과 같은 발상이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Correctness of Dijkstra's Algorithm, source/s_graphalgorithms_shortest-paths.ptx:226–236"
    checked: original
    note: "무게가 0 이상인 정수인 경우에 (4)와 같은 명제를 증명 없이 진술한다(231–236행)."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유향그래프 $D = (V, E)$, 화살표, 고리, 걸음과 그 길이, 도달할 수 있다는 것은 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이고, 닫힌 걸음과 순환은 [[cycle-detection-by-dfs|순환의 판정]]의 것이다. 고리는 길이가 $1$인 순환이다. $n = |V|$이고 $s, u, v \in V$이다.

**무게.** 함수 $w : E \to \mathbb{R}$를 정하고 $w(u, v)$를 화살표 $(u, v)$의 **무게**(weight)라 한다. 걸음은 $\gamma$로 쓴다. 길이 $k$인 걸음 $\gamma$의 무게는
$$
w(\gamma) = \sum_{i=1}^{k} w(\gamma(i-1), \gamma(i))
$$
이다. 길이가 $0$이면 무게는 $0$이다. 무게가 음수인 순환을 **음수 순환**(negative cycle)이라 한다. $s$에서 $c(0)$에 도달할 수 있으면 순환 $c$에 도달할 수 있다고 하고, $c(0)$에서 $v$에 도달할 수 있으면 $c$에서 $v$에 도달할 수 있다고 한다. $c$의 꼭짓점끼리는 서로 도달할 수 있으므로 $c(0)$ 대신 $c$의 어느 꼭짓점으로 말해도 같다.

**최단 걸음.** $s$에서 $v$로 가는 걸음의 무게 전체의 집합에 최솟값이 있으면 그 수를 $\delta(s, v)$로 쓰고, $s$에서 $v$로 가는 무게가 $\delta(s, v)$인 걸음을 **최단 걸음**(shortest walk)이라 한다. 최솟값이 없거나 $s$에서 $v$에 도달할 수 없으면 $\delta(s, v)$를 정하지 않는다. 최단은 무게에 대한 말이다. 길이가 가장 작은 걸음은 "가장 짧은 걸음"이라 하고 그 길이는 [[distance-in-a-digraph|거리]] $d(s, v)$이다.

다음이 성립한다.

1. (잇기와 떼기)
   - (i) $u$에서 $v$로 가는 걸음 $\gamma$와 $v$에서 시작하는 걸음 $\gamma'$을 이은 걸음의 무게는 $w(\gamma) + w(\gamma')$이다.
   - (ii) $\gamma$가 길이 $k$인 걸음이고 $0 \le a < b \le k$, $\gamma(a) = \gamma(b)$라 하자. $\gamma(a), \dots, \gamma(b)$는 닫힌 걸음이다. 이것을 $\beta$라 하면 $\gamma(0), \dots, \gamma(a), \gamma(b+1), \dots, \gamma(k)$는 시작과 끝이 $\gamma$와 같은 길이 $k - (b - a)$인 걸음이고 그 무게는 $w(\gamma) - w(\beta)$이다.
   - (iii) 길이가 $1$ 이상인 닫힌 걸음 $\gamma$에 대하여, $\gamma$의 꼭짓점만 지나는 순환 $c_1, \dots, c_r$ ($r \ge 1$)이 있어 $w(\gamma) = w(c_1) + \cdots + w(c_r)$이다. 특히 $w(\gamma) < 0$이면 그 가운데 음수 순환이 있다.
2. (최단 걸음이 있을 조건) $s$에서 $v$에 도달할 수 있다고 하자.
   - (i) $s$에서 도달할 수 있고 $v$에 도달할 수 있는 음수 순환이 없으면, $s$에서 $v$로 가는 걸음마다 무게가 그 이하인 단사인 걸음이 있다. 이때 $\delta(s, v)$가 정해지고, 단사인 최단 걸음이 있다. 그 길이는 $n - 1$ 이하이다.
   - (ii) 그런 음수 순환이 있으면 $s$에서 $v$로 가는 걸음의 무게 전체는 아래로 유계가 아니고, $\delta(s, v)$는 정해지지 않는다.
3. (모든 꼭짓점에서) $s$에서 도달할 수 있는 모든 $v$에서 $\delta(s, v)$가 정해지는 것은 정확히 $s$에서 도달할 수 있는 음수 순환이 없을 때이다. 이때 $\delta(s, s) = 0$이다.
4. (토막) $\gamma$가 $s$에서 $v$로 가는 길이 $k$인 최단 걸음이고 $0 \le a \le b \le k$이면 $\gamma(a), \dots, \gamma(b)$는 $\gamma(a)$에서 $\gamma(b)$로 가는 최단 걸음이다.
5. (마지막 화살표) $s$에서 도달할 수 있는 음수 순환이 없다고 하자. $s$에서 $u$에 도달할 수 있고 $(u, v) \in E$이면
   $$
   \delta(s, v) \le \delta(s, u) + w(u, v)
   $$
   이다. $v \ne s$이고 $s$에서 $v$에 도달할 수 있으면 등호가 성립하는 그런 $u$가 있다. 곧 $\delta(s, v)$는 $s$에서 도달할 수 있고 $(u, v) \in E$인 $u$에 걸친 $\delta(s, u) + w(u, v)$의 최솟값이다.
6. (음수가 없을 때) 모든 무게가 $0$ 이상이면 음수 순환이 없고, 정해지는 $\delta(s, v)$는 모두 $0$ 이상이다. 모든 무게가 $1$이면 $s$에서 도달할 수 있는 $v$마다 $\delta(s, v) = d(s, v)$이다.
:::

:::english
Directed graphs $D = (V, E)$, arcs, loops, walks and their lengths, and reachability are those of "codes of graphs and the reachability problem"; closed walks and cycles are those of "detecting cycles". A loop is a cycle of length $1$. Let $n = |V|$ and $s, u, v \in V$.

**Weights.** Fix a function $w : E \to \mathbb{R}$ and call $w(u, v)$ the **weight** of the arc $(u, v)$. Walks are written $\gamma$. The weight of a walk $\gamma$ of length $k$ is
$$
w(\gamma) = \sum_{i=1}^{k} w(\gamma(i-1), \gamma(i)).
$$
It is $0$ if the length is $0$. A cycle of negative weight is called a **negative cycle**. We say that a cycle $c$ is reachable from $s$ if $c(0)$ is, and that $v$ is reachable from $c$ if $v$ is reachable from $c(0)$. Since the vertices of $c$ are reachable from each other, any vertex of $c$ may be used in place of $c(0)$.

**Shortest walks.** If the set of weights of walks from $s$ to $v$ has a minimum, that number is written $\delta(s, v)$, and a walk from $s$ to $v$ of weight $\delta(s, v)$ is called a **shortest walk**. If there is no minimum or $v$ is not reachable from $s$, then $\delta(s, v)$ is not defined. "Shortest" refers to weight. A walk of least length is called a walk of minimum length, and its length is the distance $d(s, v)$.

The following hold.

1. (Joining and removing)
   - (i) The weight of the concatenation of a walk $\gamma$ from $u$ to $v$ and a walk $\gamma'$ starting at $v$ is $w(\gamma) + w(\gamma')$.
   - (ii) Let $\gamma$ be a walk of length $k$, $0 \le a < b \le k$, and $\gamma(a) = \gamma(b)$. Then $\gamma(a), \dots, \gamma(b)$ is a closed walk; call it $\beta$. The sequence $\gamma(0), \dots, \gamma(a), \gamma(b+1), \dots, \gamma(k)$ is a walk of length $k - (b - a)$ with the same start and end as $\gamma$, and its weight is $w(\gamma) - w(\beta)$.
   - (iii) For a closed walk $\gamma$ of length at least $1$ there are cycles $c_1, \dots, c_r$ ($r \ge 1$), passing only through vertices of $\gamma$, such that $w(\gamma) = w(c_1) + \cdots + w(c_r)$. In particular, if $w(\gamma) < 0$, one of them is a negative cycle.
2. (Existence of shortest walks) Suppose that $v$ is reachable from $s$.
   - (i) If there is no negative cycle that is reachable from $s$ and from which $v$ is reachable, then for every walk from $s$ to $v$ there is an injective walk from $s$ to $v$ of at most the same weight. In this case $\delta(s, v)$ is defined and there is an injective shortest walk. Its length is at most $n - 1$.
   - (ii) If there is such a negative cycle, the set of weights of walks from $s$ to $v$ is not bounded below, and $\delta(s, v)$ is not defined.
3. (At all vertices) $\delta(s, v)$ is defined for every $v$ reachable from $s$ if and only if no negative cycle is reachable from $s$. In this case $\delta(s, s) = 0$.
4. (Pieces) If $\gamma$ is a shortest walk from $s$ to $v$ of length $k$ and $0 \le a \le b \le k$, then $\gamma(a), \dots, \gamma(b)$ is a shortest walk from $\gamma(a)$ to $\gamma(b)$.
5. (The last arc) Suppose that no negative cycle is reachable from $s$. If $u$ is reachable from $s$ and $(u, v) \in E$, then
   $$
   \delta(s, v) \le \delta(s, u) + w(u, v).
   $$
   If $v \ne s$ and $v$ is reachable from $s$, there is such a $u$ for which equality holds. That is, $\delta(s, v)$ is the minimum of $\delta(s, u) + w(u, v)$ over the $u$ that are reachable from $s$ and satisfy $(u, v) \in E$.
6. (No negative weights) If all weights are at least $0$, there is no negative cycle, and every $\delta(s, v)$ that is defined is at least $0$. If all weights are $1$, then $\delta(s, v) = d(s, v)$ for every $v$ reachable from $s$.
:::

## 직관

도로마다 통행료가 적힌 지도를 생각해 봅시다. 교차로 $s$에서 $v$까지 가는 길은 여럿이고, 도로를 많이 지나더라도 통행료의 합은 적을 수 있습니다. 화살표가 $1 \to 2$(무게 $5$), $1 \to 3$(무게 $1$), $3 \to 2$(무게 $2$)이면 $1$에서 $2$로 바로 가는 것보다 $3$을 거치는 것이 쌉니다. 그래서 $\delta(1, 2) = 3$이고, 이때 가장 짧은 걸음의 길이 $d(1, 2)$는 $1$입니다. 길이와 무게는 따로 세는 수입니다.

통행료 대신 돈을 받는 도로도 있다고 합시다. 무게가 음수인 화살표입니다. 음수가 있다는 것만으로는 문제가 없습니다. 문제는 한 바퀴 돌 때마다 돈이 남는 순환입니다. 가는 길에 그런 순환에 들를 수 있으면 돌수록 이득이므로 가장 싼 길이 없습니다. (2)는 갈 수 있는 곳인데 최단 걸음이 없는 까닭은 이것 하나뿐이라고 말합니다. 그런 순환이 지도의 다른 구석에 있어 들렀다 올 수 없으면 아무 상관이 없습니다.

보통은 최단 경로라고 부릅니다. 이 강의가 걸음이라고 쓰는 까닭은 꼭짓점을 되풀이하는 것까지 모두 놓고 견주기 때문입니다. 음수 순환에 도달할 수 없으면 (2)에 의해 꼭짓점을 되풀이하지 않는 최단 걸음이 있으므로, 어느 쪽으로 말해도 가장 작은 무게는 같습니다.

무게를 표로 적어 열대 행렬로 보면 (1)과 (2)는 [[tropical-matrix-powers-and-walks|열대 행렬의 거듭제곱과 걸음]]의 이야기가 됩니다. 화살표가 없는 자리에 $\infty$를 적은 행렬의 거듭제곱이 길이마다의 최솟값을 줍니다.

## 증명

:::idea
단사가 아닌 걸음에는 순환이 들어 있다. 그 무게가 $0$ 이상이면 떼어 내도 손해가 없으므로 단사인 걸음만 견주면 되고, 단사인 걸음은 유한 개뿐이다. 무게가 음수이면 되풀이해 돌아 얼마든지 작게 만든다.
:::

:::hint
(2)의 (i)에서, 주어진 걸음보다 무겁지 않은 걸음 가운데 길이가 가장 작은 것을 보라.
:::

:::hint
(4)는 토막보다 가벼운 걸음이 있으면 바꿔 끼워 보라.
:::

:::proof
걸음을 잇고 단사인 걸음으로 바꾸는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (i), (ii)를 "걸음 (i)", "걸음 (ii)"로, [[cycle-detection-by-dfs|순환의 판정]]의 (1)의 (i)을 "순환 찾기"로 인용한다. 무게의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다.

**(1)** (i) 두 걸음의 길이를 $k$, $l$이라 하자. 이은 걸음의 무게는 첨자의 집합 $\{1, \dots, k + l\}$을 $\{1, \dots, k\}$와 나머지로 나누어 더한 것과 같고(유한집합 위의 합의 (5)의 (i)), 나머지의 첨자에서 $k$를 빼면 $\gamma'$의 무게가 된다(같은 항목의 (3)). (ii) $\gamma$는 $\gamma(0), \dots, \gamma(a)$와 $\beta$와 $\gamma(b), \dots, \gamma(k)$를 이은 것이다. $\gamma(a) = \gamma(b)$이므로 첫째와 셋째를 이을 수 있고, 그것이 진술의 걸음이다. (i)을 두 번 쓰면 무게가 나온다.

(iii) 길이 $k \ge 1$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 길이가 $k$보다 작은 경우에 참이라 하자. $\gamma(0) = \gamma(k)$이므로 $\gamma$는 단사가 아니고, 순환 찾기에 의해 $c = (\gamma(a), \dots, \gamma(b))$가 순환인 $0 \le a < b \le k$가 있다. (ii)로 $c$를 떼어 내면 시작과 끝이 같은, 길이가 $k - (b - a) < k$인 닫힌 걸음이 남고 그 무게는 $w(\gamma) - w(c)$이다. 남은 길이가 $0$이면 무게가 $0$이므로 $w(\gamma) = w(c)$이고 $r = 1$이다. $1$ 이상이면 귀납 가정이 준 순환들에 $c$를 더한다. 어느 순환도 $\gamma$의 꼭짓점만 지난다. 무게가 $0$ 이상인 수들의 합은 $0$ 이상이므로 $w(\gamma) < 0$이면 음수 순환이 들어 있다.

**(2)** (i) $\gamma$가 $s$에서 $v$로 가는 걸음이라 하자. $s$에서 $v$로 가는 무게가 $w(\gamma)$ 이하인 걸음의 길이 전체는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소가 있다. 그 길이를 갖는 그런 걸음 $\gamma'$이 단사가 아니라고 하자. 순환 찾기에 의해 $\gamma'$의 토막인 순환 $c$가 있다. $s$에서 $c$에, $c$에서 $v$에 도달할 수 있으므로 가정에 의해 $w(c) \ge 0$이다. (1)의 (ii)로 $c$를 떼어 내면 길이는 더 작고 무게는 $w(\gamma') - w(c) \le w(\gamma)$인 걸음이 나와 길이가 가장 작다는 것에 어긋난다. 따라서 $\gamma'$은 단사이다.

단사인 걸음 $\{0, \dots, k\} \to V$는 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $k + 1 \le n$이다. $k \le n - 1$인 정수 $k$마다 함수 $\{0, \dots, k\} \to V$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한 개이므로 단사인 걸음은 모두 유한 개이다. $s$에서 $v$에 도달할 수 있으므로 걸음 (ii)에 의해 $s$에서 $v$로 가는 단사인 걸음이 있고, 그 무게의 집합은 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값 $m$이 있다. 앞 문단에 의해 모든 걸음의 무게는 어떤 단사인 걸음의 무게 이상이므로 $m$ 이상이다. 따라서 $\delta(s, v) = m$이고 무게가 $m$인 단사인 걸음이 최단 걸음이다.

(ii) $c$가 그런 음수 순환이라 하고, $\alpha$를 $s$에서 $c(0)$으로, $\beta$를 $c(0)$에서 $v$로 가는 걸음이라 하자. 자연수 $m$에 대하여 $\alpha$, $c$를 $m$번, $\beta$를 차례로 이은 것은 $s$에서 $v$로 가는 걸음이고 무게는 (1)의 (i)에 의해 $w(\alpha) + m\,w(c) + w(\beta)$이다. 실수 $M$이 주어지면 $0 < -w(c)$이므로 [[archimedean-property|아르키메데스 성질]]의 2에 의해 $w(\alpha) + w(\beta) - M < m(-w(c))$인 자연수 $m$이 있고, 그 걸음의 무게는 $M$보다 작다. 따라서 무게 전체는 아래로 유계가 아니고 최솟값이 없다.

**(3)** $s$에서 도달할 수 있는 음수 순환이 없으면 (2)의 (i)에 의해 모두 정해진다. 그런 음수 순환 $c$가 있으면 $v = c(0)$은 $s$에서 도달할 수 있고 $c$에서 $v$에 도달할 수 있으므로 (2)의 (ii)에 의해 $\delta(s, v)$가 정해지지 않는다. 음수 순환에 도달할 수 없을 때, $s$에서 $s$로 가는 길이 $0$인 걸음의 무게는 $0$이고, 길이가 $1$ 이상인 것의 무게는 (1)의 (iii)에 의해 $s$에서 도달할 수 있는 순환들의 무게의 합이므로 $0$ 이상이다. 따라서 $\delta(s, s) = 0$이다.

**(4)** $\gamma(a)$에서 $\gamma(b)$로 가는 걸음 $\beta'$의 무게가 토막 $\beta$의 무게보다 작다고 하자. $\gamma$에서 $\beta$를 $\beta'$으로 바꾼 것은 $s$에서 $v$로 가는 걸음이고 무게는 (1)의 (i)에 의해 $w(\gamma) - w(\beta) + w(\beta') < w(\gamma)$이다. 이것은 $\gamma$가 최단 걸음이라는 것에 어긋난다.

**(5)** (3)에 의해 $s$에서 도달할 수 있는 꼭짓점에서는 모두 $\delta$가 정해진다. $s$에서 $u$로 가는 최단 걸음에 화살표 $(u, v)$를 이으면 무게가 $\delta(s, u) + w(u, v)$인 걸음이므로 부등식이 성립한다. $v \ne s$이면 $s$에서 $v$로 가는 최단 걸음 $\gamma$의 길이 $k$는 $1$ 이상이다. $u = \gamma(k - 1)$로 두면 (4)에 의해 앞부분의 무게가 $\delta(s, u)$이므로 $\delta(s, v) = \delta(s, u) + w(u, v)$이다.

**(6)** 무게가 모두 $0$ 이상이면 걸음의 무게는 $0$ 이상인 수의 합이므로 $0$ 이상이다. 무게가 모두 $1$이면 걸음의 무게는 길이와 같고, 길이의 최솟값이 거리이다.
:::

## 예시와 반례

:::example[무게가 음수인 화살표가 있는 유향그래프]
$V = \{1, 2, 3, 4\}$이고 화살표와 무게가 $(1, 2) : 4$, $(1, 3) : 5$, $(3, 2) : -3$, $(2, 4) : 2$, $(4, 3) : 2$라 합시다. 순환은 $3, 2, 4, 3$ (과 시작점을 바꾼 것)뿐이고 무게는 $-3 + 2 + 2 = 1$이므로 음수 순환이 없습니다. (2)에 의해 단사인 걸음만 견주면 됩니다. $1$에서 시작하는 단사인 걸음은 다음이 전부입니다.

| 끝 | 단사인 걸음과 무게 | $\delta$ |
|---|---|---|
| $1$ | $1$: $0$ | $0$ |
| $2$ | $1,2$: $4$<br>$1,3,2$: $2$ | $2$ |
| $3$ | $1,3$: $5$<br>$1,2,4,3$: $8$ | $5$ |
| $4$ | $1,2,4$: $6$<br>$1,3,2,4$: $4$ | $4$ |

$1$에서 $4$로 가는 최단 걸음은 $1, 3, 2, 4$입니다. 그 앞부분 $1, 3, 2$와 $1, 3$은 (4)가 말하는 대로 모두 최단 걸음입니다. 가장 짧은 걸음은 $1, 2, 4$이고 이것은 최단 걸음이 아닙니다.
:::

:::example[음수 순환이 있어도 정해지는 곳]
화살표와 무게가 $(1, 2) : 5$, $(1, 3) : 1$, $(3, 3) : -1$, $(4, 4) : -1$이고 $s = 1$이라 합시다. 고리 $(3, 3)$은 $1$에서 도달할 수 있는 음수 순환입니다. 그러나 $3$에서 $2$에 도달할 수 없으므로 $\delta(1, 2) = 5$는 정해집니다. $\delta(1, 3)$은 정해지지 않습니다. $3$에서 고리를 $m$번 돌면 무게가 $1 - m$이기 때문입니다. 꼭짓점 $4$의 고리는 $1$에서 도달할 수 없으므로 다른 꼭짓점에 아무 영향이 없고, $\delta(1, 4)$는 도달할 수 없어서 정해지지 않습니다.
:::

:::counterexample[단사인 걸음의 토막이 가장 가볍지 않은 경우]
(4)는 모든 걸음 가운데 가장 가벼운 걸음에 대한 말입니다. 음수 순환이 있어서 단사인 걸음끼리만 견주면 같은 말이 거짓일 수 있습니다. 화살표와 무게가 $(1, 2) : 1$, $(2, 3) : -2$, $(3, 2) : -2$, $(1, 3) : 1$이라 합시다. $1$에서 $2$로 가는 단사인 걸음은 $1, 2$(무게 $1$)와 $1, 3, 2$(무게 $-1$)이므로 $1, 3, 2$가 가장 가볍습니다. 그런데 그 앞부분 $1, 3$은 무게가 $1$이고, 단사인 걸음 $1, 2, 3$의 무게는 $-1$입니다. 순환 $2, 3, 2$의 무게가 $-4$여서 $\delta(1, 2)$와 $\delta(1, 3)$은 정해지지 않습니다.
:::

## 확인 질문

:::check[$s$에서 $v$로 가는 최단 걸음이 무한히 많을 수 있나요?]
있습니다. 최단 걸음이 무게가 $0$인 순환의 꼭짓점을 지나면 그 순환을 몇 번 돌아도 무게가 같습니다. 화살표가 $(1, 2)$와 고리 $(2, 2)$이고 무게가 $3$과 $0$이면 $1, 2$와 $1, 2, 2$와 $1, 2, 2, 2$ 등이 모두 최단 걸음입니다. 단사인 것은 $1, 2$ 하나입니다.
:::

:::check[모든 화살표의 무게가 $-1$인 유향그래프에서 $\delta(s, v)$가 $s$에서 도달할 수 있는 모든 $v$에서 정해지는 것은 언제인가요?]
$s$에서 도달할 수 있는 순환이 없을 때입니다. 길이 $k$인 순환의 무게가 $-k < 0$이므로 모든 순환이 음수 순환이고, (3)을 쓰면 됩니다. 그때 $-\delta(s, v)$는 $s$에서 $v$로 가는 걸음의 길이 가운데 가장 큰 것입니다.
:::
