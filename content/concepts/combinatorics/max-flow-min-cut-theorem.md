---
title: 최대 흐름 최소 절단 정리
title_en: The Max-Flow Min-Cut Theorem
aliases: [최대흐름 최소절단, max-flow min-cut theorem, maxflow-mincut theorem]
kind: theorem
field: combinatorics
msc: ["05C21", "90B10", "90C35"]
level: undergrad
summary: 흐름이 최대인 것, 늘리는 경로가 없는 것, 값과 용량이 같은 절단이 있는 것은 서로 같은 조건이다. 늘리는 경로가 없으면 잔여 그래프에서 원천으로부터 도달할 수 있는 꼭짓점 전체가 최소 절단이다. 최대 흐름이 있으면 그 값은 최소 절단의 용량이다.
requires: [flow-network, cut-in-a-flow-network, residual-network, codes-of-graphs-and-reachability, order-properties-of-reals]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.3절 The Maxflow-Mincut Theorem, p.331–333; 10장 Exercises 3, p.344, 5(c), p.345, 15, p.348, 17(a), p.349"
    checked: original
    note: "잔여 그래프에서 도달할 수 있는 꼭짓점의 집합을 절단으로 잡는 증명은 출처의 것이다. 출처는 모든 네트워크에서 최대 흐름의 값과 최소 절단의 용량이 같다고 적는다. 그 증명은 아무 흐름이나 늘릴 수 있거나 최대임을 보이는 것이고, 최대 흐름이 있다는 것을 따로 증명하지 않는다. 이 항목은 (1)–(3)을 그 증명이 주는 만큼만 적고, 있다는 것은 주장하지 않는다. 역사 서술도 p.331 을 따랐다. 연습문제 3 은 두 최소 절단의 교집합과 합집합도 최소 절단임을 보이라고 하며, (4)의 가장 작은 최소 절단과 관련이 있다. 예시 '최소 절단이 둘인 네트워크'는 최대 흐름은 하나이고 최소 절단은 하나가 아닌 네트워크를 묻는 5(c)의 답이 되는 예이다. 반례 '네트워크의 화살표만 따라가서 막혔을 때'는 17(a)와, 확인 질문 '위의 첫 예에서 $(s, a)$의 용량을 $5$에서 $100$으로 늘리면 최대 흐름의 값이 커지나요?'는 용량을 늘리면 최대 흐름이 커지는 화살표를 다루는 15 와 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Theorem 5.11.7, p.132–133"
    checked: original
    note: "용량이 정수인 네트워크에서만 증명한다. 용량이 양의 실수일 때도 참이지만 증명에 극한이 든다고 적는다(p.133)."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Ford-Fulkerson Labeling Algorithm, source/s_networkflow_labeling-algorithm.ptx:12–18, 59–61"
    checked: original
    note: "표를 붙이는 알고리즘이 멈췄을 때 표가 붙은 꼭짓점의 집합으로 절단을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(V, s, t, c)$가 [[flow-network|흐름 네트워크]]이고 $f$가 그 흐름이라 하자. 절단과 그 용량, 최소 절단은 [[cut-in-a-flow-network|절단과 그 용량]]의 것이고, 잔여 그래프 $D_f$와 늘리는 경로는 [[residual-network|남은 용량과 늘리는 경로]]의 것이다.
$D_f$에서 $s$에서 도달할 수 있는 꼭짓점 $v \in V$ 전체의 집합을 $S_f$로 쓴다.

1. (세 조건) 다음 셋은 서로 같은 조건이다.
   - (i) $f$는 최대 흐름이다.
   - (ii) $f$의 늘리는 경로가 없다.
   - (iii) $\operatorname{val}(f) = \operatorname{cap}(S)$인 절단 $S$가 있다.
2. (절단을 읽어 내기) $f$의 늘리는 경로가 없으면 $S_f$는 최소 절단이고 $\operatorname{val}(f) = \operatorname{cap}(S_f)$이다.
3. (값과 용량) 최대 흐름이 있으면 그 값은 최소 절단의 용량과 같다. 이때 최대 흐름 $f$와 절단 $S$에 대하여, $S$가 최소 절단인 것은 정확히 $\operatorname{val}(f) = \operatorname{cap}(S)$일 때이다.
4. (가장 작은 최소 절단) $f$가 최대 흐름이고 $S$가 최소 절단이면 $S_f \subseteq S$이다. 따라서 $S_f$는 어느 최대 흐름 $f$로 구해도 같은 집합이다.

이 정리는 최대 흐름이 있다고 말하지 않는다.
:::

:::english
Let $(V, s, t, c)$ be a flow network and let $f$ be a flow in it. Cuts, their capacities and minimum cuts are as in "cuts and their capacities"; the residual graph $D_f$ and augmenting paths are as in "residual capacities and augmenting paths". Write $S_f$ for the set of all vertices $v \in V$ that are reachable from $s$ in $D_f$.

1. (Three conditions) The following are equivalent.
   - (i) $f$ is a maximum flow.
   - (ii) There is no augmenting path for $f$.
   - (iii) There is a cut $S$ with $\operatorname{val}(f) = \operatorname{cap}(S)$.
2. (Reading off a cut) If there is no augmenting path for $f$, then $S_f$ is a minimum cut and $\operatorname{val}(f) = \operatorname{cap}(S_f)$.
3. (Value and capacity) If a maximum flow exists, its value equals the capacity of a minimum cut. In that case, for a maximum flow $f$ and a cut $S$, the cut $S$ is minimum if and only if $\operatorname{val}(f) = \operatorname{cap}(S)$.
4. (The smallest minimum cut) If $f$ is a maximum flow and $S$ is a minimum cut, then $S_f \subseteq S$. Hence $S_f$ is the same set for every maximum flow $f$.

This theorem does not assert that a maximum flow exists.
:::

## 직관

더 보낼 길이 없다는 것을 어떻게 확인할까요? $s$에서 출발해 남은 용량이 있는 쪽으로만 갈 수 있는 데까지 가 봅니다. $t$에 닿으면 그 길로 더 보낼 수 있습니다. 닿지 못하면 지금까지 가 본 곳과 못 가 본 곳 사이에 금을 그어 봅시다. 금을 넘어가는 관은 모두 꽉 차 있고, 금을 넘어 되돌아오는 것은 하나도 없습니다. 그렇지 않으면 금을 넘어 더 갈 수 있었을 것이기 때문입니다.

그러면 지금 흐르는 양은 이 금을 넘는 관의 용량을 모두 더한 것과 같습니다. 어떤 흐름도 그보다 많이 보낼 수는 없으므로 지금의 흐름이 최대입니다. 길을 찾는 데 실패한 자리가 그대로 "더는 안 된다"는 증거가 되는 것입니다.

이 정리에는 조심해서 읽을 곳이 있습니다. (1)은 눈앞에 있는 흐름이 최대인지 알아보는 법이고, 최대 흐름이 있다는 말이 아닙니다. 늘리는 일을 되풀이하다가 언젠가 멈춘다면 멈춘 곳이 최대 흐름이지만, 멈추지 않을 수도 있다는 걱정이 남습니다. 용량이 실수여도 반드시 멈추게 하는 방법이 [[edmonds-karp-algorithm|에드먼즈–카프 알고리즘]]이고, 최대 흐름이 언제나 있다는 것은 거기서 증명합니다.

:::figure{name="max-flow-min-cut-theorem" alt="위에는 꼭짓점 s, a, b, t의 네트워크에 최대 흐름 하나와 용량이 적혀 있고, s와 a가 칠해져 있으며 초록 점선이 이 둘을 b, t와 가른다. 점선을 건너는 세 화살표는 굵고 꽉 차 있다. 아래에는 네 절단의 용량 12, 6, 19, 12가 막대로 그려져 있고 6이 최대 흐름의 값과 같다."}
[[max-flow-examples|최대 흐름의 예]] (1)의 네트워크에서 두 용량 $c(a, b)$와 $c(s, b)$를 바꾸어 봅니다. 화살표 옆의 수는 최대 흐름 하나의 (흐름)/(용량)이고, 채운 꼭짓점이 $S_f$입니다. 초록 점선을 건너 $S_f$에서 나가는 굵은 화살표는 모두 꽉 차 있습니다. 아래의 세로 점선은 최대 흐름의 값입니다. 어느 절단의 용량도 이 값보다 작지 않고, 최소 절단에서 꼭 같습니다. 최소 절단이 여럿이면 $S_f$는 그 가운데 가장 작습니다.
:::

## 증명

:::idea
늘리는 경로가 있으면 값을 늘릴 수 있으므로 최대가 아니다. 없으면 도달할 수 있는 꼭짓점의 집합 $S_f$에서 나가는 남은 용량이 모두 $0$이고, 이것이 바로 절단의 부등식에서 등호가 성립하는 조건이다.
:::

:::hint
$u \in S_f$이고 $v \notin S_f$이면 $r_f(u, v)$는 얼마인가?
:::

:::hint
(4)에서는 최소 절단 $S$의 안에서 밖으로 가는 $D_f$의 화살표가 있는지 보라.
:::

:::proof
[[cut-in-a-flow-network|절단과 그 용량]]의 번호는 "CU", [[residual-network|남은 용량과 늘리는 경로]]의 번호는 "RE"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**(1)의 (i)에서 (ii).** 늘리는 경로가 있으면 RE (2)에 의해 값이 $\operatorname{val}(f) + \eta > \operatorname{val}(f)$인 흐름이 있으므로 $f$는 최대 흐름이 아니다.

**(1)의 (ii)에서 (iii)과 (2).** 늘리는 경로가 없다고 하자. $D_f$에서 $s$에서 $t$에 도달할 수 있으면 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (ii)에 의해 단사인 걸음, 곧 늘리는 경로가 있으므로 모순이다. 따라서 $t \notin S_f$이다. 같은 항목의 (1)의 (i)에 의해 $s \in S_f$이므로 $S_f$는 절단이다.

$u \in S_f$이고 $v \in V - S_f$라 하자. $r_f(u, v) > 0$이면 $(u, v)$가 $D_f$의 화살표이므로 $s$에서 $u$로 가는 걸음에 이것을 이어 $v$에 도달할 수 있고, $v \notin S_f$에 어긋난다. 따라서 RE (1)에 의해 $r_f(u, v) = 0$이고, $f(u, v) = c(u, v)$이며 $f(v, u) = 0$이다. CU (2)의 등호 조건에 의해 $\operatorname{val}(f) = \operatorname{cap}(S_f)$이고, CU (3)에 의해 $S_f$는 최소 절단이다.

**(1)의 (iii)에서 (i).** CU (3)이다.

**(3)** $f$가 최대 흐름이라 하자. (1)에 의해 늘리는 경로가 없고, (2)에 의해 $\operatorname{val}(f)$는 최소 절단 $S_f$의 용량이다. 최소 절단의 용량은 모두 같으므로 첫 문장이 나온다. $S$가 최소 절단이면 $\operatorname{cap}(S) = \operatorname{cap}(S_f) = \operatorname{val}(f)$이고, 거꾸로 $\operatorname{val}(f) = \operatorname{cap}(S)$이면 CU (3)에 의해 $S$는 최소 절단이다.

**(4)** (3)에 의해 $\operatorname{val}(f) = \operatorname{cap}(S)$이므로 CU (2)에 의해 모든 $u \in S$, $v \in V - S$에서 $f(u, v) = c(u, v)$이고 $f(v, u) = 0$이다. RE (1)에 의해 이때 $r_f(u, v) = 0$이므로, $S$의 안에서 밖으로 가는 $D_f$의 화살표가 없다. $v \in S_f$이고 $w$가 $D_f$에서 $s$에서 $v$로 가는 걸음이면 $w(0) = s \in S$이고, $w(i - 1) \in S$이면 $w(i) \in S$이므로 차례로 모든 $w(i)$가 $S$에 속한다. 따라서 $v \in S$이다.

$f$, $g$가 모두 최대 흐름이면 (1)과 (2)에 의해 $S_f$와 $S_g$는 모두 최소 절단이므로 $S_f \subseteq S_g$이고 $S_g \subseteq S_f$이다.
:::

## 예시와 반례

:::example[도달할 수 있는 곳에서 최소 절단 읽기]
$V = \{s, a, b, d, t\}$이고 용량과 흐름 $f$가 다음과 같다고 합시다.

| $(u, v)$ | $c$ | $f$ | $r_f(u, v)$ | $r_f(v, u)$ |
|---|---|---|---|---|
| $(s, a)$ | $5$ | $3$ | $2$ | $3$ |
| $(s, b)$ | $3$ | $3$ | $0$ | $3$ |
| $(a, b)$ | $2$ | $1$ | $1$ | $1$ |
| $(a, d)$ | $2$ | $2$ | $0$ | $2$ |
| $(b, d)$ | $3$ | $3$ | $0$ | $4$ |
| $(d, b)$ | $1$ | $0$ | $4$ | $0$ |
| $(b, t)$ | $1$ | $1$ | $0$ | $1$ |
| $(d, t)$ | $6$ | $5$ | $1$ | $5$ |

$a$에서 $3 = 1 + 2$, $b$에서 $3 + 1 = 3 + 1$, $d$에서 $2 + 3 = 5$이므로 흐름이고 값은 $6$입니다. $s$에서 남은 용량을 따라가면 $a$에 가고, $a$에서 $b$에 갑니다. $a$에서 $d$로, $b$에서 $d$와 $t$로는 남은 용량이 없습니다. 그래서 $S_f = \{s, a, b\}$입니다.

이 절단의 용량은 $c(a, d) + c(b, d) + c(b, t) = 2 + 3 + 1 = 6$이고 값과 같습니다. 밖에서 안으로 들어오는 화살표 $(d, b)$가 있지만 그 용량은 세지 않고, 그 위의 흐름은 $0$입니다. 따라서 $f$는 최대 흐름입니다. $s$에서 나가는 용량은 $8$이고 $t$로 들어오는 용량은 $7$이지만 병목은 가운데에 있습니다.
:::

:::example[최소 절단이 둘인 네트워크]
$V = \{s, a, t\}$이고 $c(s, a) = c(a, t) = 1$이면 $\{s\}$와 $\{s, a\}$의 용량이 모두 $1$이므로 둘 다 최소 절단입니다. 최대 흐름은 두 화살표에 $1$씩 보내는 것이고, 그때 $s$에서 나가는 남은 용량이 없으므로 $S_f = \{s\}$입니다. (4)대로 둘 가운데 작은 쪽입니다.
:::

:::counterexample[네트워크의 화살표만 따라가서 막혔을 때]
용량이 $c(s, a) = c(s, b) = c(a, b) = c(a, t) = c(b, t) = 1$이고 나머지가 $0$인 네트워크에서 $s, a, b, t$로 $1$을 보낸 흐름을 봅시다. 비어 있는 용량만 따라가면 $s$에서 $b$로 갈 수 있지만 $b$에서 $t$로 가는 관이 찼으므로 거기서 막힙니다. 그러나 이 흐름의 값은 $1$이고 최대가 아닙니다. 잔여 그래프에는 $(a, b)$의 흐름을 물리는 화살표 $(b, a)$가 있어서 $s, b, a, t$가 늘리는 경로입니다. (1)의 (ii)는 물리는 화살표까지 넣은 $D_f$에서 길이 없다는 뜻입니다.
:::

## 역사와 맥락

출처(Erickson, p.331)에 따르면 이 정리는 레스터 포드와 델버트 풀커슨이 1954년에 처음 증명했고, 피터 일라이어스, 아미엘 파인스타인, 클로드 섀넌이 1956년에 따로 증명했습니다.

그래프에서 서로 만나지 않는 경로의 최대 개수와 가르는 집합의 최소 크기가 같다는 [[local-menger-theorem|멩거의 정리]], 이분 그래프의 매칭과 덮개에 관한 [[konig-matching-theorem|쾨니그의 정리]]도 "가장 큰 것과 가장 작은 것이 만난다"는 같은 모양의 정리입니다.

## 확인 질문

:::check[최대 흐름의 값이 $0$이면 $D_c$에서 $s$에서 $t$에 도달할 수 있나요?]
없습니다. 값이 $0$인 영 흐름이 최대 흐름이므로 (1)에 의해 영 흐름의 늘리는 경로가 없습니다. 영 흐름의 남은 용량은 $c(u, v)$ 그대로이므로 영 흐름의 잔여 그래프는 $D_c$입니다. 따라서 $D_c$에서 $s$에서 $t$로 가는 걸음이 없습니다.
:::

:::check[위의 첫 예에서 $(s, a)$의 용량을 $5$에서 $100$으로 늘리면 최대 흐름의 값이 커지나요?]
커지지 않습니다. $f$는 여전히 흐름이고 절단 $\{s, a, b\}$의 용량은 $(s, a)$를 세지 않으므로 그대로 $6$입니다. (1)의 (iii)에 의해 $f$는 새 네트워크에서도 최대 흐름입니다. 최소 절단을 건너지 않는 화살표를 키워도 그 절단의 한계는 그대로입니다.
:::
