---
title: 짧은 사이클이 없고 채색수가 큰 그래프
title_en: Graphs without Short Cycles and with Large Chromatic Number
aliases: [안둘레와 채색수가 모두 큰 그래프, 에르되시의 안둘레와 채색수 정리, girth and chromatic number, Erdős theorem on girth and chromatic number]
kind: theorem
field: combinatorics
msc: ["05C15", "05C38", "05C80", "05D40"]
level: undergrad
summary: "길이가 g 이하인 사이클이 없으면서 채색수가 k 보다 큰 그래프가 모든 g, k 에 대하여 있다는 에르되시의 정리를 증명한다. 무작위 그래프에서 짧은 사이클마다 꼭짓점을 지우는 증명이고, 꼭짓점의 개수를 얼마로 잡으면 되는지를 식으로 밝힌다."
requires: [set, subset, set-operations, number-of-elements-is-unique, disjoint-union-count, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, archimedean-property, square-root-exists, power-of-a-real-number, sum-over-a-finite-set, binomial-coefficient, factorial, combinations-and-permutations, number-of-injections, number-of-subsets-of-given-size, graph, subgraph, cycle-in-a-graph, bipartite-iff-no-odd-cycle, graph-coloring, bounds-for-chromatic-number, graph-homogeneous-set, caro-wei-theorem, girth, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, limits-of-exponential-logarithm-and-powers, markov-inequality-for-random-variables, random-graph, first-moment-principle]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "The Probabilistic Method, source/s_ramsey_girth.ptx:6–53; Graph Coloring, 소절 Cliques and Chromatic Number, source/s_graphs_color.ptx:200–268"
    checked: original
    note: "12–20 의 정리가 g ≥ 3 과 t 에 대하여 채색수가 t 보다 크고 안둘레가 g 보다 큰 그래프가 있다는 것이고, (2)가 이것이다. 증명의 길(안정집합의 개수와 짧은 사이클의 개수를 어림하고, 짧은 사이클마다 꼭짓점을 하나 지운다)은 21–44 의 것이다. 출처는 p = n^{1/g−1}/10, s = 2 ln n/p 로 두고, 이 항목은 p = n^{1/(2g)−1} 과 s = 3 ln n/p 이상인 가장 작은 정수를 쓴다. 출처는 32 에서 (1−p)^{C(s,2)} 을 e^{−ps²/2} 으로 누르는데, C(s,2) = s(s−1)/2 이므로 1 − p ≤ e^{−p} 만으로는 e^{−ps(s−1)/2} 까지만 나온다. s = 2 ln n/p 를 넣으면 n^s·e^{−ps²/2} 은 1/4 보다 작은 수가 아니라 1 이다. 이 항목은 s − 1 을 그대로 두고 계산한다. 출처는 필요한 n 을 n^{1/g}/(40 ln n) > t 로 적고, 이 항목의 (1)은 ln 이 없는 조건으로 적는다. 49–53 은 값을 어떻게 짐작하는지를 말한다. s_graphs_color.ptx:200 의 명제는 모든 t ≥ 3 에 대하여 채색수가 t 이고 ω 가 2 인 그래프가 있다는 것으로 (4)를 품고, 무작위 없이 그래프를 만들어 증명한다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Girth_Chromatic/Girth_Chromatic.thy:301–443, 525–735"
    checked: original
    note: "525 의 girth_chromatic 이 형식화된 정리이고, 하나의 수 l 에 대하여 안둘레와 채색수가 모두 l 보다 큰 그래프가 있다고 진술한다. 이 항목의 지수 1/(2g) 는 530–531 의 ε = 1/(2k) 과 p(n) = n^{ε−1} 과 같고, ln n 을 n 의 작은 거듭제곱으로 누르는 것도 같은 증명에 있다. 형식화된 증명은 충분히 큰 n 을 극한으로 얻고, 이 항목은 n 의 조건을 식으로 적는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, p. 119"
    checked: original
    note: "채색수도 안둘레도 얼마든지 큰 그래프가 있다는 것을 에르되시가 1959년에 보였다고 적는다. '역사와 맥락'의 근거이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]]의 것이고, 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고 안둘레는 [[girth|그래프의 안둘레]]의 것이다. 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이고, $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. $g \ge 3$과 $k \ge 1$이 정수라 하자. 다음이 성립한다.

1. (꼭짓점의 개수를 밝힌 꼴) $n$이 $n \ge (24gk)^{4g}$인 자연수이면, 꼭짓점이 $n/2$개보다 많고 $n$개 이하이며, 길이가 $g$ 이하인 사이클이 없고 $\chi(G) > k$인 그래프 $G$가 있다.
2. (에르되시의 정리) 길이가 $g$ 이하인 사이클이 없고 $\chi(G) > k$인 그래프 $G$가 있다. $k \ge 2$이면 그런 $G$에는 사이클이 있고 그 안둘레는 $g$보다 크다.
3. (작은 부분은 두 색으로 칠해진다) $G = (V, E)$가 길이가 $g$ 이하인 사이클이 없는 그래프이고 $S \subseteq V$가 $1 \le |S| \le g$이면, $G[S]$에는 사이클이 없고 $\chi(G[S]) \le 2$이다.
4. (서로 인접한 세 꼭짓점이 없는 경우) $\omega(G) = 2$이고 $\chi(G) > k$인 그래프 $G$가 있다.
:::

:::english
Graphs are as in the entry on graphs, induced subgraphs $G[S]$ as in the entry on subgraphs, cycles as in the entry on cycles in a graph, and the girth as in its entry. The chromatic number $\chi(G)$ is as in the entry on vertex colorings, and $\omega(G)$ as in the entry on homogeneous sets. Let $g \ge 3$ and $k \ge 1$ be integers. The following hold.

1. (Form with an explicit number of vertices) If $n$ is a natural number with $n \ge (24gk)^{4g}$, there is a graph $G$ with more than $n/2$ and at most $n$ vertices, with no cycle of length at most $g$, and with $\chi(G) > k$.
2. (Erdős's theorem) There is a graph $G$ with no cycle of length at most $g$ and $\chi(G) > k$. If $k \ge 2$, such a $G$ has a cycle and its girth is greater than $g$.
3. (Small parts can be coloured with two colours) If $G = (V, E)$ is a graph with no cycle of length at most $g$ and $S \subseteq V$ satisfies $1 \le |S| \le g$, then $G[S]$ has no cycle and $\chi(G[S]) \le 2$.
4. (The case of no three pairwise adjacent vertices) There is a graph $G$ with $\omega(G) = 2$ and $\chi(G) > k$.
:::

## 직관

색이 많이 필요한 그래프라고 하면 서로 인접한 꼭짓점이 많은 그래프가 먼저 떠오릅니다. $m$개가 서로 인접하면 색이 $m$개 필요하기 때문입니다. 이 정리는 그런 곳이 전혀 없어도 색이 많이 필요할 수 있다고 말합니다. (3)이 그 대비를 보여 줍니다. 어느 꼭짓점 $g$개를 골라도 그 사이의 변만 보면 두 색으로 칠할 수 있는데, 전체를 칠하려면 $k$개로도 모자랍니다. 채색수가 큰 까닭이 작은 조각 하나에 있지 않고 그래프 전체에 퍼져 있습니다.

색이 많이 필요하다는 것은 안정집합의 크기로 보입니다. 같은 색의 꼭짓점은 안정집합을 이루므로, 안정집합이 모두 작으면 색이 많이 필요합니다. 그래서 할 일은 둘입니다. 큰 안정집합이 없게 하려면 변이 많아야 하고, 짧은 사이클이 없게 하려면 변이 적어야 합니다. $n \ge 3$일 때 길이 $3$인 사이클만이라도 평균 개수가 $1$보다 작아지도록 $p$를 잡으면 변은 평균 $n$개 이하입니다. 변이 $n$개 이하인 그래프에는 원소가 $n/3$개 이상인 안정집합이 있으므로([[caro-wei-theorem|카로–웨이 정리]]의 (2)), 이 길로는 안정집합을 작게 만들 수 없습니다.

고쳐 쓰기가 여기서 길을 엽니다. 짧은 사이클이 아예 없기를 바라지 않고 $n/2$개보다 적기만 바랍니다. 그러면 사이클마다 꼭짓점을 하나씩 지워도 절반이 넘게 남습니다. 꼭짓점을 지워도 안정집합은 커지지 않으므로 채색수의 어림은 반으로 줄 뿐입니다. 평균 차수가 $np = n^{1/(2g)}$쯤 되게 하면 짧은 사이클은 평균 $\sqrt{n}$의 $g$배보다 적고, 안정집합은 $n$에 비해 훨씬 작습니다.

## 증명

:::idea
변의 확률이 $p = n^{1/(2g) - 1}$인 무작위 그래프에서 두 가지를 피한다. 하나는 원소가 $s$개인 안정집합이 있는 것이고, 다른 하나는 길이가 $g$ 이하인 사이클이 $n/2$개 이상인 것이다. 두 확률이 모두 $1/2$보다 작으면 둘을 함께 피하는 그래프가 있다. 짧은 사이클의 꼭짓점을 지우고, 남은 꼭짓점의 개수를 안정집합의 크기로 나눈다.
:::

:::hint
짧은 사이클의 개수의 기댓값은 [[girth|그래프의 안둘레]]의 (6)으로 어림하고, $n/2$개 이상일 확률은 마르코프 부등식으로 어림하세요.
:::

:::hint
원소가 $s$개인 안정집합이 있을 확률은 $C(n, s)(1 - p)^{C(s, 2)}$ 이하입니다. $C(n, s) \le n^s$과 $1 - p \le \exp(-p)$를 쓰면 $s$를 $\ln n / p$의 몇 배로 잡아야 하는지 보입니다.
:::

:::hint
마지막에 $n^{1/(2g)}$이 $6k \ln n$보다 크다는 것이 필요합니다. $\ln n$을 $n^{1/(4g)}$의 상수배로 누르세요.
:::

:::proof
**(1)의 증명.** $n \ge (24gk)^{4g}$이라 하고
$$
\begin{aligned}
\theta &= \frac{1}{2g}, \quad L = \ln n, \\
p &= n^{\theta - 1}
\end{aligned}
$$
으로 두자. $\theta$, $L$, $p$와 아래의 $s$는 이 증명 안의 이름이다. 거듭제곱의 지수가 정수가 아닌 것은 [[real-power|양수의 실수 거듭제곱]]이고, 그 지수법칙은 그 항목의 (4)이다.

**(가) 먼저 쓸 부등식.** $24gk \ge 72$이고 $4g \ge 12$이므로 $n > 6$이다. $e < 3$이고 $\ln$은 순증가이므로(양수의 실수 거듭제곱의 (8), [[natural-logarithm|자연로그]]의 (3)) $L > \ln e = 1$이다. $\theta - 1 < 0$이고 $n > 1$이므로 $0 < p < n^0 = 1$이다(양수의 실수 거듭제곱의 (6)의 (i)). 또 $np = n^{\theta}$이고 $\theta > 0$이므로 $np > 1$이다. 가정의 양변에 $\frac{1}{4g}$제곱과 $\frac{1}{2}$제곱을 하면(양수의 실수 거듭제곱의 (6)의 (ii))
$$
\begin{aligned}
n^{\theta/2} = n^{1/(4g)} &\ge 24gk, \\
\sqrt{n} &\ge (24gk)^{2g} \\
&\ge 24g > 4g
\end{aligned}
$$
이다.

**(나) 짧은 사이클.** 꼭짓점 집합이 $V = \{1, \dots, n\}$이고 변의 확률이 $p$인 [[random-graph|무작위 그래프]]를 생각하고, $G_E$의 길이가 $g$ 이하인 사이클의 개수를 $X(E)$라 하자. $np \ge 1$이므로 [[girth|그래프의 안둘레]]의 (6)에 의해
$$
\begin{aligned}
\mathbb{E}(X) &\le (g - 2)(np)^g \\
&= (g - 2)n^{\theta g} \\
&= (g - 2)\sqrt{n} < g\sqrt{n}
\end{aligned}
$$
이다. [[markov-inequality-for-random-variables|마르코프 부등식]]의 (1)과 (가)에 의해
$$
P\Bigl(X \ge \frac{n}{2}\Bigr) \le \frac{2\,\mathbb{E}(X)}{n} < \frac{2g}{\sqrt{n}} < \frac{1}{2}
$$
이다.

**(다) 안정집합.** $\dfrac{3L}{p}$ 이상인 정수 가운데 가장 작은 것을 $s$라 하자. 그런 정수가 있다는 것은 [[archimedean-property|아르키메데스 성질]]의 1이고, 최소 원소가 있다는 것은 [[well-ordering-principle]]의 3이다. $s$의 최소성에 의해
$$
\frac{3L}{p} \le s, \qquad s - 1 < \frac{3L}{p}
$$
이다. $L > 1$이고 $p < 1$이므로 $s > 3$이다. $s$는 $n$보다 커도 된다.

$S \in \mathscr{P}_s(V)$마다 $S$가 $G_E$의 안정집합인 사건을 $\mathcal{A}_S$라 하자. 그 확률은 $(1 - p)^{C(s, 2)}$이다(무작위 그래프의 (3)). $S$는 $C(n, s)$개이므로
$$
\sum_{S \in \mathscr{P}_s(V)} P(\mathcal{A}_S) = C(n, s)(1 - p)^{C(s, 2)}
$$
이다. $s > n$이면 $\mathscr{P}_s(V) = \emptyset$이고 양변이 $0$이다.

[[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)와 안둘레의 (5)의 $P(n, s) \le n^s$에 의해 $C(n, s) \le s! \cdot C(n, s) = P(n, s) \le n^s = \exp(sL)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 < 1 - p \le \exp(-p)$이고, $2C(s, 2) = s(s - 1)$이다([[binomial-coefficient|이항계수]]의 (4)와 (2)). 따라서
$$
\begin{aligned}
&C(n, s)(1 - p)^{C(s, 2)} \\
&\quad \le \exp(sL)\exp\Bigl(-\frac{p\,s(s - 1)}{2}\Bigr) \\
&\quad = \exp\Bigl(s\Bigl(L - \frac{p(s - 1)}{2}\Bigr)\Bigr)
\end{aligned}
$$
이다. $ps \ge 3L$이고 $p < 1$이므로 $p(s - 1) = ps - p > 3L - 1$이고
$$
\begin{aligned}
L - \frac{p(s - 1)}{2} &< L - \frac{3L - 1}{2} \\
&= -\frac{L - 1}{2} < 0
\end{aligned}
$$
이다. $s \ge 2$이므로 $s$를 곱한 값은 $-(L - 1)$보다 작다. 그러므로
$$
\begin{aligned}
C(n, s)(1 - p)^{C(s, 2)} &< \exp(1 - L) \\
&= \frac{e}{n} < \frac{3}{n} < \frac{1}{2}
\end{aligned}
$$
이다. 마지막 부등호는 $n > 6$에서 나온다.

**(라) 두 가지를 모두 피하는 그래프.** $\mathcal{A}_S$ ($S \in \mathscr{P}_s(V)$)와 사건 $\{X \ge n/2\}$의 확률을 모두 더하면 (나)와 (다)에 의해 $1$보다 작다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (3)에 의해 이 사건들에 모두 들지 않는 $E$가 있다. $G' = G_E$로 두면 $G'$에는 원소가 $s$개인 안정집합이 없고, 길이가 $g$ 이하인 사이클이 $n/2$개보다 적다. 앞의 것에서 $\alpha(G') < s$, 곧 $\alpha(G') \le s - 1$이다([[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)).

**(마) 짧은 사이클 없애기.** $G'$의 길이가 $g$ 이하인 사이클의 개수를 $N$이라 하면 $N < n/2 < n$이다. 안둘레의 (4)의 (ii)에 의해 $|D| \le N$이고 $G = G'[V - D]$에 길이가 $g$ 이하인 사이클이 없는 $D \subseteq V$가 있다. $h = |V - D|$로 두면 $h \ge n - N > n/2 > 0$이고 $h \le n$이다. 따라서 $V - D$는 공집합이 아니고 $G$는 그래프이다.

$G$의 안정집합은 $G'$의 안정집합이므로 $1 \le \alpha(G) \le \alpha(G') \le s - 1 < 3L/p$이다(동질 부분집합과 ω(G), α(G)의 (4)의 (ii)와 (1)의 (ii)). 같은 항목의 (5)에 의해 $h \le \chi(G)\,\alpha(G)$이므로
$$
\begin{aligned}
\chi(G) \ge \frac{h}{\alpha(G)} &> \frac{n}{2} \cdot \frac{p}{3L} \\
&= \frac{np}{6L} = \frac{n^{\theta}}{6L}
\end{aligned}
$$
이다.

**(바) 마지막 어림.** [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)를 $q = \theta/2 = \frac{1}{4g}$로 쓰면 $L < 4g\,n^{\theta/2}$이다. (가)의 $n^{\theta/2} \ge 24gk$를 함께 쓰면
$$
\frac{n^{\theta}}{6L} > \frac{n^{\theta}}{24g\,n^{\theta/2}} = \frac{n^{\theta/2}}{24g} \ge k
$$
이다. 따라서 $\chi(G) > k$이다.

**(2)의 증명.** $n = (24gk)^{4g}$은 자연수이므로 (1)의 그래프가 있다. $k \ge 2$이고 $\chi(G) > k$이면 $\chi(G) \ge 3$이므로 $G$는 이분 그래프가 아니고([[bounds-for-chromatic-number|채색수의 어림]]의 (4)의 (i)), [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해 $G$에는 사이클이 있다. 안둘레가 $g$보다 크다는 것은 안둘레의 (1)이다.

**(3)의 증명.** $G[S]$에 길이 $l$인 사이클이 있다면 그래프의 사이클의 (1)에 의해 $l \le |S| \le g$이고, 이 사이클은 $G$의 사이클이기도 하므로(그래프의 사이클의 (7)) 가정과 어긋난다. 따라서 $G[S]$에는 사이클이, 특히 길이가 홀수인 사이클이 없으므로 $G[S]$는 이분 그래프이고 $\chi(G[S]) \le 2$이다.

**(4)의 증명.** (2)를 $g = 3$으로 쓰면 길이가 $3$인 사이클이 없고 $\chi(G) > k$인 그래프 $G$가 있다. 안둘레의 (2)에 의해 $\omega(G) \le 2$이다. $\chi(G) > 1$이므로 $G$에는 변이 있고(채색수의 어림의 (3)), 변의 두 끝은 서로 인접한 꼭짓점의 집합이므로 $\omega(G) \ge 2$이다.
:::

## 역사와 맥락

Guichard 의 *An Introduction to Combinatorics and Graph Theory* 는 채색수와 안둘레가 모두 얼마든지 큰 그래프가 있다는 것을 에르되시가 1959년에 보였다고 적습니다.

## 예시와 반례

:::example[꼭짓점이 몇 개나 필요한가]
$g = 3$, $k = 3$이면 (1)의 조건은 $n \ge 216^{12}$이고 $216^{12}$은 약 $1.03 \times 10^{28}$입니다. 이 $n$에서 $p$는 약 $4.5 \times 10^{-24}$, $np = n^{1/6} = 216^2 = 46656$이고, $n^{\theta}/(6L)$은 약 $120.6$이어서 $3$보다 훨씬 큽니다. 증명이 $L$을 넉넉하게 눌렀기 때문입니다. (1)의 식은 이만큼이면 충분하다는 것이고, 이만큼 있어야 한다는 말이 아닙니다.
:::

:::example[작은 g 와 k 에서 바로 보이는 그래프]
$g = 4$, $k = 2$이면 꼭짓점 다섯 개를 한 바퀴 도는 그래프로 충분합니다. 안둘레가 $5$이므로 길이가 $4$ 이하인 사이클이 없고, 홀수 길이의 사이클이 있으므로 채색수는 $3$ 이상입니다([[bounds-for-chromatic-number|채색수의 어림]]의 (4)의 (iii)). 같은 방법으로 $k = 2$이면 모든 $g$에서 길이가 $g$보다 큰 홀수인 사이클 하나로 됩니다.
:::

:::counterexample[차수까지 작게 묶으려는 경우]
(2)의 그래프에 모든 차수가 $2$ 이하라는 조건을 더하면 $k = 3$에서 그런 그래프가 없습니다. 모든 차수가 $2$ 이하인 그래프의 채색수는 [[bounds-for-chromatic-number|채색수의 어림]]의 (5)에 의해 $3$ 이하이므로, $k = 3$이면 안둘레가 얼마이든 $\chi(G) > 3$일 수 없습니다. 일반으로 (2)의 $G$에는 차수가 $k$ 이상인 꼭짓점이 있어야 합니다.
:::

## 확인 질문

:::check[k 가 1 일 때]
$k = 1$이면 (2)의 그래프로 무엇을 들 수 있나요? 이때 안둘레를 말할 수 있나요?

---

꼭짓점이 둘이고 변이 하나인 그래프면 됩니다. 채색수가 $2$이고 사이클이 없습니다. 사이클이 없으므로 안둘레는 정해지지 않습니다. (2)의 둘째 문장이 $k \ge 2$를 가정하는 까닭입니다.
:::

:::check[지운 뒤에 다시 살펴야 하는 것]
꼭짓점을 지운 뒤에 새로운 짧은 사이클이나 더 큰 안정집합이 생기지 않는 까닭은 무엇인가요?

---

남은 그래프는 유도 부분그래프입니다. 그 사이클은 모두 본래 그래프의 사이클이고, 그 안정집합은 모두 본래 그래프의 안정집합입니다. 지우는 일은 둘 가운데 어느 것도 늘리지 않습니다. 줄어드는 것은 꼭짓점의 개수뿐이고, 그것도 절반보다 적게 줍니다.
:::

:::check[s 가 n 보다 큰 경우]
증명에서 $s > n$이면 (다)의 어림과 $\alpha(G') \le s - 1$은 어떻게 되나요?

---

원소가 $s$개인 부분집합이 없으므로 확률의 합은 $0$이고 $1/2$보다 작습니다. $\alpha(G') \le n \le s - 1$도 참입니다. 따라서 증명은 그대로 성립합니다. 다만 (바)에 의해 $\frac{np}{6L} > k \ge 1$이므로 $3L/p < n/2$이고, (1)의 가정을 만족하는 $n$에서는 $s > n$인 일이 실제로 일어나지 않습니다. 증명이 이것을 미리 확인하지 않아도 될 뿐입니다.
:::
