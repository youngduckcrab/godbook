---
title: 변이 무작위 생성나무에 들 확률
title_en: Edge Probabilities in a Random Spanning Tree
aliases: [변의 확률과 유효저항, 무작위 생성나무의 변, 생성나무로 보는 포스터 정리, edge inclusion probability, effective resistance and spanning trees]
kind: corollary
field: probability
msc: ["60C05", "05C05", "94C05"]
level: undergrad
summary: 무게에 비례하는 무작위 생성나무에 변이 들 확률은 그 변의 전도도와 두 끝 사이의 유효저항의 곱임을 증명한다. 생성나무의 변의 개수가 일정하다는 것에서 포스터 정리가 다시 나오고, 다른 변의 전도도를 키우면 이 확률이 커지지 않는다는 것도 따라 나온다.
requires: [weighted-network, subgraph, components-of-a-graph, spanning-tree, effective-conductance, rayleigh-monotonicity, unit-current-potential, foster-theorem, changing-one-edge, weighted-spanning-trees, kirchhoff-theorem-on-currents, sum-over-a-finite-set, discrete-probability-space, expectation-by-indicators, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: cibulka-et-al-rayleigh-monotonicity
    loc: "첫 문단 (p.1), 레일리 단조성의 문단 (p.2)"
    checked: original
    note: "출처 p.1 의 공식은 변 e 를 지운 회로망의 유효 전도도를 생성나무의 무게의 합의 비로 적고, p.2 는 T(G) = T(G ∖ {e}) + y_e T(G/{e}) 로 생성나무를 e 를 갖는지에 따라 나눈다. 둘을 합치면 (1)이 나온다. 출처는 확률로 적지 않는다. p.2 는 변 f 의 전도도를 늘려도 e 의 유효 전도도가 줄지 않는다는 것을 레일리 단조성이라 하고 조합적으로 증명한다. (4)의 (i)은 이 단조성을 확률로 적은 것이고, 여기서는 에너지로 증명한 앞 항목을 쓴다."
  - ref: markowsky-palacios-sum-rules-for-effective-resistances
    loc: "2 Foster's Theorems, 식 (1) (p.4); 3절, 식 (5) (p.5), 나무에 관한 문장 (p.6)"
    checked: original
    note: "출처의 식 (1)은 변의 저항이 모두 1 인 유한 그래프에서 이웃한 순서쌍마다 유효저항을 더하면 2(n − 1) 이라는 것이다. (2)가 이 식의 다른 증명을 준다. 식 (5)는 점과 변이 모두 대칭이고 차수가 k 인 유한 그래프에서 이웃한 두 점의 유효저항이 2(n − 1)/(kn) 이라는 것이고, 변이 kn/2 개이므로 둘째 확인 질문의 평균 (|V| − 1)/m 과 같은 수이다. p.6 은 나무에서 이웃한 두 점의 유효저항이 1 이라고 적는다. (3)에서 G_c 가 나무이고 전도도가 1 인 경우이다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3절, Theorem 3, Corollary 1, Corollary 2 (p.6), Theorem 4 뒤의 예 (p.7)"
    checked: original
    note: "Theorem 3 은 저항이 모두 1 인 그래프에서, 지워도 연결이 끊기지 않는 변 ab 를 지우면 두 끝 사이의 유효저항이 R/(1 − R) 이 된다는 것이다. 증명은 변 ab 와 나머지를 병렬로 이은 두 저항으로 보는 것이고, 전도도 하나를 바꾸는 (4)의 (ii)도 같은 셈으로 적을 수 있다. 지워도 연결이 끊기지 않는다는 가정은 (3)의 확률이 1 보다 작은 경우이다. p.7 은 변이 모두 대칭인 정칙 그래프에서 이웃한 두 점의 유효저항이 (|V| − 1)/|E| 라고 적는다. 출처는 생성나무로 적지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 그래프 $G_c = (V, E_c)$는 [[weighted-network|회로망과 전도도]]의 것이고, $G_c - e$는 [[subgraph|부분그래프]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $\operatorname{Reff}(x, y)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고, $\mathsf{ST}_c$, $\mathrm{W}_c$와 무게에 비례하는 무작위 생성나무의 확률 $\mathrm{P}_c$는 [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 것이다.

$(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자. $e \in E_c$가 변인 $T \in \mathsf{ST}_c$ 전체의 사건의 확률을 $\mathrm{P}_c(e \in T)$로 쓴다. 고리는 $E_c$의 원소가 아니므로 고리에는 이 확률을 말하지 않는다.

다음이 성립한다. 아래에서 $e = \{x, y\} \in E_c$이다.

1. (변의 확률) $\mathrm{P}_c(e \in T) = c(x, y) \operatorname{Reff}(x, y)$이고, 이 수는 양수이다.
2. (합) 변마다의 확률을 모두 더하면
   $$
   \sum_{e \in E_c} \mathrm{P}_c(e \in T) = |V| - 1
   $$
   이다. 이것은 [[foster-theorem|포스터 정리]]의 (1)과 같은 등식이고, 이 항목의 증명은 포스터 정리를 쓰지 않는다.
3. (반드시 드는 변) $\mathrm{P}_c(e \in T) = 1$인 것은 정확히 $G_c - e$가 연결 그래프가 아닐 때이다.
4. (전도도를 바꿀 때)
   - (i) $(V, \tilde{c})$가 회로망이고 모든 $z, z' \in V$에서 $c(z, z') \le \tilde{c}(z, z')$이며 $\tilde{c}(x, y) = c(x, y)$이면, $(V, \tilde{c})$는 연결 회로망이고
     $$
     \mathrm{P}_{\tilde{c}}(e \in T) \le \mathrm{P}_c(e \in T)
     $$
     이다. 곧 다른 전도도를 키우면 $e$가 들 확률은 커지지 않는다.
   - (ii) $t$가 양의 실수이고 $\tilde{c}(x, y) = \tilde{c}(y, x) = t\, c(x, y)$이며 다른 순서쌍에서 $\tilde{c} = c$이면, $(V, \tilde{c})$는 연결 회로망이고 $P = \mathrm{P}_c(e \in T)$에 대하여
     $$
     \mathrm{P}_{\tilde{c}}(e \in T) = \frac{tP}{1 - P + tP}
     $$
     이다. 따라서 $t > 1$이고 $P < 1$이면 $e$가 들 확률은 커진다.
:::

:::english
Networks, the graph $G_c = (V, E_c)$, $G_c - e$, connected graphs, $\operatorname{Reff}(x, y)$, and the notation $\mathsf{ST}_c$, $\mathrm{W}_c$, $\mathrm{P}_c$ for the random spanning tree weighted by $c$ are as in the earlier items.

Let $(V, c)$ be a connected network with $V$ finite. For $e \in E_c$ write $\mathrm{P}_c(e \in T)$ for the probability of the event consisting of all $T \in \mathsf{ST}_c$ that have $e$ as an edge. Loops are not elements of $E_c$, so this probability is not defined for loops.

The following hold for $e = \{x, y\} \in E_c$.

1. (The probability of an edge) $\mathrm{P}_c(e \in T) = c(x, y) \operatorname{Reff}(x, y)$, and this number is positive.
2. (The sum) Adding these probabilities over all edges gives $\sum_{e \in E_c} \mathrm{P}_c(e \in T) = |V| - 1$. This is the same equality as (1) of Foster's theorem, and the proof given here does not use Foster's theorem.
3. (Edges that always occur) $\mathrm{P}_c(e \in T) = 1$ if and only if $G_c - e$ is not a connected graph.
4. (Changing conductances)
   - (i) If $(V, \tilde{c})$ is a network with $c(z, z') \le \tilde{c}(z, z')$ for all $z, z' \in V$ and $\tilde{c}(x, y) = c(x, y)$, then $(V, \tilde{c})$ is connected and $\mathrm{P}_{\tilde{c}}(e \in T) \le \mathrm{P}_c(e \in T)$. In other words, raising the other conductances does not increase the probability that $e$ occurs.
   - (ii) If $t$ is a positive real number, $\tilde{c}(x, y) = \tilde{c}(y, x) = t\, c(x, y)$, and $\tilde{c} = c$ at all other ordered pairs, then $(V, \tilde{c})$ is connected and, with $P = \mathrm{P}_c(e \in T)$,
     $$
     \mathrm{P}_{\tilde{c}}(e \in T) = \frac{tP}{1 - P + tP}.
     $$
     Hence if $t > 1$ and $P < 1$, the probability that $e$ occurs increases.
:::

## 직관

변 $\{x, y\}$를 바로 건너는 전류는 $x$에 단위 전류를 넣고 $y$에서 뺄 때 $c(x, y) \operatorname{Reff}(x, y)$입니다. [[kirchhoff-theorem-on-currents|전류에 관한 키르히호프 정리]]는 이것이 무작위 생성나무에서 $x$에서 $y$로 가는 경로가 그 변을 건널 확률이라고 말합니다. 그런데 변 $\{x, y\}$가 나무에 있으면 $x$에서 $y$로 가는 경로는 그 변 하나이고, 없으면 그 변을 건널 수 없습니다. 그래서 이 확률이 곧 변이 나무에 들 확률입니다.

생성나무의 변은 언제나 $|V| - 1$개입니다. 어떤 변이 들어갈 확률을 모두 더하면 변의 개수의 평균이 되므로, 합이 $|V| - 1$이라는 포스터 정리는 "늘 같은 수의 평균은 그 수이다"라는 말이 됩니다.

변끼리는 자리를 다툽니다. 다른 변의 전도도를 키우면 돌아가는 길이 좋아져 $e$는 덜 필요해지고, $e$의 전도도를 키우면 $e$를 쓰는 나무의 무게만 커집니다.

## 증명

:::idea
$e$를 변으로 갖는 생성나무의 무게의 합은 $e$의 두 끝을 가르는 두 조각 숲의 무게의 합에 전도도를 곱한 것이고, 숲의 무게의 합과 $\mathrm{W}_c$의 비가 유효저항이다.
:::

:::hint
(2)에서는 나무 $T$에서의 값이 $T$의 변의 개수인 확률변수를 지시확률변수의 합으로 씁니다.
:::

:::hint
(3)에서 $e$를 변으로 갖지 않는 $G_c$의 생성나무는 어떤 그래프의 생성나무입니까?
:::

:::proof
**(1)의 증명.** 생성나무와 두 조각 숲의 무게의 (4)의 (iv)와 [[kirchhoff-theorem-on-currents|전류에 관한 키르히호프 정리]]의 (3)에 의해
$$
\begin{aligned}
\mathrm{P}_c(e \in T) &= \frac{c(x, y)\, \mathrm{W}_c(x, y)}{\mathrm{W}_c} \\
&= c(x, y) \operatorname{Reff}(x, y)
\end{aligned}
$$
이다. $x \ne y$이므로 $\mathrm{W}_c(x, y) > 0$이다.

**(2)의 증명.** $T \in \mathsf{ST}_c$에서의 값이 $T$의 변의 개수인 확률변수는 생성나무와 두 조각 숲의 무게의 (1)의 (i)에 의해 언제나 $|V| - 1$이고, 그 기댓값도 $|V| - 1$이다. $T$의 변의 개수는 $e$가 $T$의 변인 $e \in E_c$의 개수이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 이 기댓값은 $\mathrm{P}_c(e \in T)$를 $e \in E_c$에 걸쳐 더한 것이다. (1)을 넣으면, 변 $\{x, y\}$마다 순서쌍 $(x, y)$와 $(y, x)$가 있고 $c(x, y) = 0$인 쌍과 $x = y$인 쌍의 항은 $0$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 왼쪽은
$$
\frac{1}{2} \sum_{(x, y) \in V \times V} c(x, y) \operatorname{Reff}(x, y)
$$
와 같다. 이것이 포스터 정리의 (1)의 왼쪽이다.

**(3)의 증명.** 생성나무의 무게는 모두 양수이므로 [[discrete-probability-space|이산 확률공간]]의 (2)를 여사건에 쓰면, $\mathrm{P}_c(e \in T) = 1$인 것은 정확히 $e$를 변으로 갖지 않는 $T \in \mathsf{ST}_c$가 없을 때이다. $e$를 변으로 갖지 않는 $G_c$의 생성나무는 $G_c - e$의 생성나무와 같다. [[spanning-tree|생성나무]]의 (1)에 의해 $G_c - e$가 생성나무를 갖는 것은 정확히 연결 그래프일 때이다.

**(4)의 증명.** (i) [[rayleigh-monotonicity|레일리의 단조성]]의 (2)를 $A = \{x\}$, $B = \{y\}$에 쓰면 $(V, \tilde{c})$는 연결 회로망이고, 거기서의 유효저항 $\widetilde{\operatorname{Reff}}(x, y)$는 $\operatorname{Reff}(x, y)$ 이하이다. 두 회로망에서 (1)을 쓰고 $\tilde{c}(x, y) = c(x, y)$를 넣는다.

(ii) $E_{\tilde{c}} = E_c$이므로 $(V, \tilde{c})$는 연결 회로망이다. $\varepsilon = (t - 1)\, c(x, y)$로 [[changing-one-edge|변 하나의 전도도 바꾸기]]의 (2)를 쓰면 $\varepsilon \operatorname{Reff}(x, y) = (t - 1)P$이므로
$$
\begin{aligned}
\mathrm{P}_{\tilde{c}}(e \in T) &= \frac{t\, c(x, y) \operatorname{Reff}(x, y)}{1 + \varepsilon \operatorname{Reff}(x, y)} \\
&= \frac{tP}{1 + (t - 1)P}
\end{aligned}
$$
이고, 분모는 그 항목의 (1)에 의해 양수이다. 이 수에서 $P$를 빼면 $\dfrac{(t - 1)P(1 - P)}{1 - P + tP}$이다. (1)에 의해 $P > 0$이므로 $t > 1$이고 $P < 1$이면 양수이다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 삼각형의 세 변]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이면 생성나무의 확률은 $\frac{2}{11}$, $\frac{3}{11}$, $\frac{6}{11}$입니다([[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]). 변 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$이 들 확률은 차례로 $\frac{5}{11}$, $\frac{8}{11}$, $\frac{9}{11}$이고 합은 $2 = |V| - 1$입니다. (1)로 읽으면 $\operatorname{Reff}(1, 2) = \frac{5}{11}$, $\operatorname{Reff}(2, 3) = \frac{4}{11}$, $\operatorname{Reff}(1, 3) = \frac{3}{11}$입니다.
:::

:::example[삼각형에서 변 하나의 전도도를 바꾸기]
위의 삼각형에서 $c(1, 2)$를 $1$에서 $6$으로 키우면 $t = 6$, $P = \frac{5}{11}$이고 (4)의 (ii)에 의해 새 확률은
$$
\frac{6 \cdot \frac{5}{11}}{\frac{6}{11} + 6 \cdot \frac{5}{11}} = \frac{30}{36} = \frac{5}{6}
$$
입니다. 나무의 무게로 직접 세면 $12$, $18$, $6$이고 $\frac{12 + 18}{36} = \frac{5}{6}$입니다. 그동안 $\{2, 3\}$이 들 확률은 $\frac{8}{11}$에서 $\frac{18}{36} = \frac{1}{2}$로 줄었습니다. (4)의 (i)과 맞습니다.
:::

:::counterexample[전도도가 가장 작은데 반드시 드는 변]
점이 $1, 2, 3, 4$이고 $c(1, 2) = c(2, 3) = c(1, 3) = 100$, $c(3, 4) = 1$이며 나머지가 $0$이라 합시다. $4$로 가는 변은 $\{3, 4\}$뿐이므로 이 변은 모든 생성나무에 듭니다. 삼각형의 변이 들 확률은 $\frac{2}{3}$입니다. 전도도의 크기만 견주어서는 어느 변이 더 자주 드는지 알 수 없고, 다른 길이 얼마나 있는지를 함께 보아야 합니다.
:::

:::counterexample[삼각형의 두 변이 함께 드는 사건]
전도도가 모두 $1$인 삼각형에서 변 하나가 들 확률은 $\frac{2}{3}$입니다. 두 변 $\{1, 2\}$와 $\{2, 3\}$을 모두 갖는 생성나무는 셋 가운데 하나이므로 함께 들 확률은 $\frac{1}{3}$이고, 이것은 $\frac{2}{3} \cdot \frac{2}{3} = \frac{4}{9}$가 아닙니다. (1)은 변 하나하나의 확률만 알려 줍니다.
:::

## 확인 질문

:::check[점이 하나뿐인 회로망에서 (2)는 무엇을 말하는가?]
$E_c = \emptyset$이므로 왼쪽은 빈 합 $0$이고 오른쪽은 $1 - 1 = 0$입니다. 생성나무는 변이 없는 그래프 하나입니다.
:::

:::check[변이 $m$ 개이고 전도도가 모두 $1$ 인 연결 그래프에서, 들 확률이 $\frac{|V| - 1}{m}$ 이하인 변이 있는가?]
$m \ge 1$이면 있습니다. 확률을 모두 더하면 $|V| - 1$이므로 평균이 $\frac{|V| - 1}{m}$이고, 모든 변의 확률이 평균보다 클 수는 없습니다.
:::

:::check[(4)의 (ii)에서 $t$ 를 $0$ 에 가깝게 하면 확률은 무엇에 가까워지는가?]
$P < 1$이면 $\frac{tP}{1 - P + tP}$가 $0$에 가까워집니다. $P = 1$이면 모든 $t > 0$에서 $1$입니다. 그 변이 없으면 연결이 끊기므로, 전도도가 아무리 작아도 빠질 수 없습니다.
:::
