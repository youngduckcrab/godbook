---
title: 최대 흐름과 최소 절단의 예
title_en: Examples of Maximum Flows and Minimum Cuts
aliases: [최대 흐름 예제, 최소 절단 예제, 일 나누기와 흐름, examples of maximum flow, max-flow examples]
kind: proposition
field: combinatorics
msc: ["05C21", "05C70", "90B10"]
level: undergrad
summary: 작은 네트워크 넷에서 최대 흐름과 최소 절단을 손으로 구한다. 병목이 가운데에 있는 경우, 앞서 보낸 흐름을 물려야만 하는 경우, 최대 흐름은 무한히 많은데 최소 절단은 하나인 경우, 사람에게 일을 나누어 주는 경우이다.
requires: [flow-network, cut-in-a-flow-network, residual-network, max-flow-min-cut-theorem, ford-fulkerson-algorithm, edmonds-karp-algorithm, bipartite-matching-by-max-flow, maximum-matching-and-augmenting-path]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10장 Exercises 5(d), p.345; Exercises 15, p.348; Exercises 17(a), p.349; 10.4절, Figure 10.7, p.334"
    checked: original
    note: "(3)은 최대 흐름이 하나가 아닌데 최소 절단은 하나인 네트워크를 묻는 5(d)의 답이 되는 예이다. (2)는 물리지 않고 늘리기만 하면 최대 흐름을 얻지 못할 수 있음을 보이라는 17(a)와 같은 생각이고, 반례 '비어 있는 용량만 따라 늘릴 때'가 그 답이 되는 예이다. (2)의 네트워크는 Figure 10.7 에서 X = 1 로 둔 것이다. 확인 질문 '(1)에서 $c(a, b)$를 $1$에서 $4$로 늘리면 최대 흐름의 값은 얼마인가요?'는 용량을 늘리면 최대 흐름이 커지는 화살표를 다루는 연습문제 15 와 같은 발상이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Matchings in Bipartite Graphs, source/s_flowapplications_bip-match.ptx:2–107; 소절 Caution on Augmenting Paths, source/s_networkflow_augmenting.ptx:76–96"
    checked: original
    note: "(4)처럼 이분 그래프를 네트워크로 바꾸어 매칭을 늘리는 예를 그림과 함께 푼다. (2)의 네트워크와 두 경로는 76–96행의 것에서 M = 1 로 둔 것이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "9.5절 Graph Optimization, 소절 Networks and the Maximum Flow Problem, src/S95.xml:265–272; Exercises 8, src/S95.xml:533–574"
    checked: original
    note: "출처는 원천에서 나가는 용량의 합이나 도착점으로 들어가는 용량의 합에 최대 흐름이 이르지 못할 수 있다고 적는다(267–269행). (1)이 그런 예이다. 최대 흐름이 무한히 많은 네트워크의 예를 들고(270–272행), 최대 흐름이 둘이면 무한히 많음을 연습문제로 묻는다. (3)이 이와 같은 현상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[flow-network|흐름 네트워크]], [[cut-in-a-flow-network|절단]], [[residual-network|늘리는 경로]]는 앞 항목들의 것이고, $S_f$는 [[max-flow-min-cut-theorem|최대 흐름 최소 절단 정리]]의 것이다. 적지 않은 쌍의 용량은 모두 $0$이다.

1. (가운데의 병목) $V = \{s, a, b, t\}$이고
   $$
   \begin{gathered}
   c(s, a) = 10,\quad c(s, b) = 2, \\
   c(a, b) = 1, \\
   c(a, t) = 3,\quad c(b, t) = 9
   \end{gathered}
   $$
   이면 최대 흐름의 값은 $6$이고 최소 절단은 $\{s, a\}$ 하나뿐이다.
2. (물려야 하는 흐름) $V = \{s, a, b, t\}$이고 $(s, a)$, $(s, b)$, $(a, b)$, $(a, t)$, $(b, t)$의 용량이 모두 $1$이라 하자. $s, a, b, t$로 $1$을 보낸 흐름을 $f$라 하면, $f$의 늘리는 경로는 $s, b, a, t$ 하나뿐이고, 이것을 따라 늘린 흐름은 $(a, b)$에서 값이 $0$인 최대 흐름이며 그 값은 $2$이다.
3. (최대 흐름은 많고 최소 절단은 하나) $V = \{s, a, b, t\}$이고 $(s, a)$, $(a, b)$, $(b, t)$, $(a, t)$의 용량이 모두 $1$이라 하자. 최대 흐름의 값은 $1$이고 최소 절단은 $\{s\}$ 하나뿐이다. 최대 흐름은 정확히 $0 \le x \le 1$인 실수 $x$마다 하나씩 있는
   $$
   \begin{gathered}
   f_x(s, a) = 1, \\
   f_x(a, b) = f_x(b, t) = x, \\
   f_x(a, t) = 1 - x
   \end{gathered}
   $$
   이고 나머지에서 $0$인 흐름 $f_x$이다. 값이 모두 정수인 것은 $f_0$과 $f_1$ 둘뿐이다.
4. (일 나누기) 사람 $1, 2, 3$과 일 $4, 5, 6$이 있고, $1$은 $4$와 $5$를, $2$와 $3$은 $4$만 할 수 있다. 한 사람이 일을 많아야 하나 맡고 한 일을 많아야 한 사람이 맡을 때, 일을 맡는 사람은 많아야 둘이고 둘인 나누기가 있다. 곧 변이 $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{3, 4\}$인 그래프의 [[maximum-matching-and-augmenting-path|최대 매칭]]의 크기는 $2$이다.
:::

:::english
Flow networks, cuts and augmenting paths are as in the earlier entries, and $S_f$ is as in "the max-flow min-cut theorem". Pairs not mentioned have capacity $0$.

1. (A bottleneck in the middle) If $V = \{s, a, b, t\}$ and
   $$
   \begin{gathered}
   c(s, a) = 10,\quad c(s, b) = 2, \\
   c(a, b) = 1, \\
   c(a, t) = 3,\quad c(b, t) = 9,
   \end{gathered}
   $$
   then the value of a maximum flow is $6$ and $\{s, a\}$ is the only minimum cut.
2. (A flow that must be cancelled) Let $V = \{s, a, b, t\}$ and let $(s, a)$, $(s, b)$, $(a, b)$, $(a, t)$, $(b, t)$ all have capacity $1$. Let $f$ be the flow sending $1$ along $s, a, b, t$. Then $s, b, a, t$ is the only augmenting path for $f$, and augmenting along it gives a maximum flow with value $0$ on $(a, b)$; the value of this flow is $2$.
3. (Many maximum flows, one minimum cut) Let $V = \{s, a, b, t\}$ and let $(s, a)$, $(a, b)$, $(b, t)$, $(a, t)$ all have capacity $1$. The value of a maximum flow is $1$ and $\{s\}$ is the only minimum cut. The maximum flows are exactly the flows $f_x$, one for each real number $x$ with $0 \le x \le 1$, given by
   $$
   \begin{gathered}
   f_x(s, a) = 1, \\
   f_x(a, b) = f_x(b, t) = x, \\
   f_x(a, t) = 1 - x
   \end{gathered}
   $$
   and $0$ elsewhere. Only the two flows $f_0$ and $f_1$ have integer values throughout.
4. (Assigning jobs) There are persons $1, 2, 3$ and jobs $4, 5, 6$; person $1$ can do jobs $4$ and $5$, and persons $2$ and $3$ can do only job $4$. If each person takes at most one job and each job is taken by at most one person, then at most two persons get jobs, and there is an assignment with two. That is, the maximum matchings of the graph with edges $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{3, 4\}$ have size $2$.
:::

## 직관

네 예를 푸는 법은 같습니다. 흐름을 하나 내놓고, 값과 용량이 같은 절단을 하나 내놓습니다. 그러면 둘 다 가장 좋은 것이라는 증거가 됩니다. 절단을 찾는 요령은 더 늘릴 수 없게 되었을 때 $s$에서 남은 용량을 따라 갈 수 있는 곳을 모으는 것입니다.

(1)에서는 $s$에서 나가는 관도 $t$로 들어가는 관도 넉넉한데 $6$밖에 보내지 못합니다. $s$와 $a$를 한쪽에 두고 나머지와 나누면 그 사이의 관은 $3$, $1$, $2$뿐입니다. (4)에서는 $2$와 $3$이 같은 일 하나를 놓고 다툽니다. 이 두 사람이 바로 절단에서 읽히는 병목입니다.

## 증명

:::idea
네트워크마다 절단 넷의 용량을 모두 적고, 가장 작은 것과 값이 같은 흐름을 찾는다.
:::

:::hint
꼭짓점이 $s, a, b, t$이면 절단은 $\{s\}$, $\{s, a\}$, $\{s, b\}$, $\{s, a, b\}$의 넷이다.
:::

:::proof
[[cut-in-a-flow-network|절단과 그 용량]]의 번호는 "CU"를 붙여 인용한다.

**(1)** 네 절단의 용량은 다음과 같다.

| 절단 | 용량 |
|---|---|
| $\{s\}$ | $10 + 2 = 12$ |
| $\{s, a\}$ | $2 + 1 + 3 = 6$ |
| $\{s, b\}$ | $10 + 9 = 19$ |
| $\{s, a, b\}$ | $3 + 9 = 12$ |

따라서 최소 절단은 $\{s, a\}$ 하나이다. $(s, a)$에 $4$, $(s, b)$에 $2$, $(a, b)$에 $1$, $(a, t)$에 $3$, $(b, t)$에 $3$을 보내면 $a$에서 $4 = 1 + 3$, $b$에서 $2 + 1 = 3$이고 용량을 넘지 않으므로 흐름이다. 값은 $6$이므로 CU (3)에 의해 최대 흐름이다.

**(2)** $f$의 남은 용량이 양수인 쌍은 $(a, s)$, $(s, b)$, $(b, a)$, $(a, t)$, $(t, b)$이고 모두 $1$이다. $s$에서 나가는 것은 $(s, b)$뿐이고, $b$에서 나가는 것은 $(b, a)$뿐이며, $a$에서 나가는 것은 $(a, s)$와 $(a, t)$이다. 단사인 걸음은 $s$로 돌아올 수 없으므로 늘리는 경로는 $s, b, a, t$ 하나이고 $\eta = 1$이다. $(b, a)$에서는 $f(a, b) = 1$을 물린다. 늘린 흐름은 $(s, a)$, $(s, b)$, $(a, t)$, $(b, t)$에서 $1$, $(a, b)$에서 $0$이고 값은 $2$이다. 절단 $\{s\}$의 용량이 $2$이므로 CU (3)에 의해 최대 흐름이다.

**(3)** $\{s\}$, $\{s, a\}$, $\{s, b\}$, $\{s, a, b\}$의 용량은 차례로 $1$, $2$, $2$, $2$이다. $f_x$는 $a$에서 $1 = x + (1 - x)$, $b$에서 $x = x$이므로 값이 $1$인 흐름이고, CU (3)에 의해 최대 흐름이다. 최소 절단은 용량이 $1$인 $\{s\}$뿐이다.

거꾸로 $f$가 최대 흐름이면 $\operatorname{val}(f) = f(s, a) = 1$이다. $x = f(a, b)$라 하면 용량에서 $0 \le x \le 1$이고, $b$에서의 보존에서 $f(b, t) = x$, $a$에서의 보존에서 $f(a, t) = 1 - x$이므로 $f = f_x$이다. $f_x(a, b) = x$이므로 $x$가 다르면 흐름도 다르다. $0 \le x \le 1$인 정수는 $0$과 $1$뿐이다.

**(4)** $A = \{1, 2, 3\}$, $B = \{4, 5, 6\}$은 이 그래프의 이분할이다. $\{\{1, 5\}, \{2, 4\}\}$는 크기가 $2$인 매칭이다. [[bipartite-matching-by-max-flow|최대 흐름으로 이분 매칭 찾기]]의 네트워크에서 절단 $\{s, 2, 3, 4\}$를 보자. 안에서 밖으로 가는 화살표는 $(s, 1)$과 $(4, t)$뿐이므로 용량은 $2$이다. 그 항목의 (2)에 의해 최대 매칭의 크기는 최소 절단의 용량이므로 $2$ 이하이다.
:::

## 예시와 반례

:::example[가운데의 병목을 알고리즘으로 찾기]
(1)의 네트워크에서 $s, a, b, t$에 번호 $1, 2, 3, 4$를 매기고 [[edmonds-karp-algorithm|에드먼즈–카프 알고리즘]]을 쓰면 다음과 같습니다.

| 고른 경로 | 남은 용량 | $\eta$ | 값 |
|---|---|---|---|
| $s, a, t$ | $10, 3$ | $3$ | $3$ |
| $s, b, t$ | $2, 9$ | $2$ | $5$ |
| $s, a, b, t$ | $7, 1, 7$ | $1$ | $6$ |

세 번째까지 늘린 뒤 $s$에서 $a$로는 남은 용량 $6$이 있지만, $a$에서 $b$와 $t$로는 $0$이고 $s$에서 $b$로도 $0$입니다. 도달할 수 있는 곳은 $\{s, a\}$이고, 이것이 최소 절단입니다.
:::

:::example[일 나누기를 알고리즘으로 찾기]
(4)에서 매칭이 없는 데서 시작해 번호가 작은 쪽부터 찾아봅시다.

| 늘리는 경로 | 늘린 뒤의 매칭 |
|---|---|
| $s, 1, 4, t$ | $1$–$4$ |
| $s, 2, 4, 1, 5, t$ | $2$–$4$, $1$–$5$ |

두 번째에서는 $2$가 $4$를 달라고 하고, $4$를 맡고 있던 $1$이 $5$로 옮깁니다. 이제 $s$에서 일이 없는 $3$으로 가고, $3$에서 $4$로, $4$에서 그 일을 맡은 $2$로 갑니다. $2$는 다른 일을 할 수 없으므로 더 갈 곳이 없습니다. 도달할 수 있는 곳은 $\{s, 2, 3, 4\}$이고, 증명에서 쓴 절단이 바로 이것입니다. 사람 $2$와 $3$이 할 수 있는 일이 $4$ 하나뿐이라는 말과 같습니다.
:::

:::counterexample[비어 있는 용량만 따라 늘릴 때]
(2)에서 $s, a, b, t$로 보낸 뒤 물리는 화살표를 쓰지 않으면, $s$에서 $b$로 갈 수는 있지만 $b$에서 $t$로 가는 관이 차 있어 멈춥니다. 값은 $1$이고 최대 흐름의 값 $2$에 미치지 못합니다. 처음에 $s, a, t$를 골랐으면 물릴 일이 없었을 것입니다. 물리는 화살표는 처음에 길을 잘못 골랐어도 답을 얻게 합니다.
:::

## 확인 질문

:::check[(1)에서 $c(a, b)$를 $1$에서 $4$로 늘리면 최대 흐름의 값은 얼마인가요?]
$9$입니다. 네 절단의 용량은 $12$, $2 + 4 + 3 = 9$, $19$, $12$가 되므로 최소 절단의 용량은 $9$입니다. 늘린 $3$이 모두 값에 더해졌습니다. $c(a, b)$를 $100$으로 늘리면 $\{s, a\}$의 용량은 $105$가 되고 가장 작은 것은 $12$이므로 값은 $12$에서 멈춥니다.
:::

:::check[(4)에서 $3$이 $6$도 할 수 있게 되면 세 사람이 모두 일을 맡을 수 있나요?]
맡을 수 있습니다. $1$은 $5$, $2$는 $4$, $3$은 $6$을 맡으면 됩니다. 위의 마지막 상태에서 보면 $3$에서 $6$으로, $6$에서 $t$로 가는 늘리는 경로가 새로 생깁니다.
:::
