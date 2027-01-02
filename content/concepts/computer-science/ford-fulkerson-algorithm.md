---
title: 포드–풀커슨 방법과 정수 흐름
title_en: The Ford–Fulkerson Method and Integral Flows
aliases: [포드 풀커슨 알고리즘, 포드-풀커슨, 정수 흐름 정리, 늘리는 경로 알고리즘, Ford-Fulkerson algorithm, integrality theorem, augmenting path algorithm]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "90C35"]
level: undergrad
summary: 영 흐름에서 시작해 늘리는 경로가 없을 때까지 늘린다. 용량이 정수이면 많아야 최소 절단의 용량만큼 늘린 뒤에 멈추고, 값이 모두 정수인 최대 흐름을 얻는다. 용량이 유리수여도 멈춘다. 경로를 잘못 고르면 꼭짓점이 넷뿐이어도 늘리는 횟수가 용량만큼 커진다.
requires: [flow-network, cut-in-a-flow-network, residual-network, max-flow-min-cut-theorem, algorithm-and-step-count, breadth-first-search, distance-in-a-digraph, rational-and-irrational-numbers, mathematical-induction, order-properties-of-reals, even-and-odd]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.4절 Ford and Fulkerson's augmenting-path algorithm, p.334–336 (Integrality Theorem, p.334; Figure 10.7, p.334; Figure 10.8, p.335)"
    checked: original
    note: "(2)의 q = 1 인 경우가 출처의 Integrality Theorem 과 그 뒤의 횟수의 어림이다. 유리수 용량에서도 멈춘다는 것은 p.335 에서 말로 적는다. (3)의 네트워크는 Figure 10.7 의 것이다. 무리수 용량에서 끝나지 않는 예는 p.335–336 에 있다. 이 항목은 그 예를 증명하지 않고 직관에서 소개만 한다."
  - ref: keller-trotter-applied-combinatorics
    loc: "소절 Caution on Augmenting Paths, source/s_networkflow_augmenting.ptx:76–96; Integer Solutions of Linear Programming Problems, source/s_networkflow_integer-programming.ptx:23"
    checked: original
    note: "(3)과 같은 네트워크에서 두 경로를 번갈아 고르면 2M 번 늘리게 된다고 이야기로 적고, 두 변짜리 경로 둘을 고르면 두 번이면 된다고 덧붙인다(94행). 용량이 정수이면 정수인 최대 흐름이 있다는 것도 적는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Theorem 5.11.7 과 그 증명, p.132–133"
    checked: original
    note: "용량이 정수일 때 한 번에 1 씩 늘린다. 정리의 진술에 정수인 최대 흐름이 있다는 것이 들어 있고, 이것이 (2)의 (i)에 해당한다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "9.5절 Graph Optimization, 알고리즘 The Ford and Fulkerson Algorithm, src/S95.xml:290–320; Notes on the Ford and Fulkerson Algorithm, src/S95.xml:322–330"
    checked: original
    note: "영 흐름에서 시작해 늘리는 경로가 없을 때까지 늘리는 것으로 적고, 끝나지 않는 네트워크가 알려져 있고 그런 예에는 모두 무리수 용량이 들어 있다고 적는다. 용량이 모두 양의 정수이면 유한 번에 끝난다는 것도 증명 없이 적는다(327행)."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(V, s, t, c)$는 [[flow-network|흐름 네트워크]]이다. $n = |V|$라 하고, 꼭짓점에 번호를 하나 매겨 두어 $V = \{1, \dots, n\}$으로 본다. 절단은 [[cut-in-a-flow-network|절단과 그 용량]], 늘리는 경로와 늘리기, $D_f$는 [[residual-network|남은 용량과 늘리는 경로]], 상태와 걸음 수는 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 것이다. $C$는 최소 절단의 용량이다.

**경로를 고르는 규칙.** 늘리는 경로가 있는 흐름 $f$마다 그 늘리는 경로 하나 $P(f)$를 정하는 함수 $P$를 **규칙**이라 한다. 예를 들어 $D_f$에서 $s$에서 시작한 [[breadth-first-search|너비 우선 탐색]]이 $t$를 만났을 때, $t, p(t), p(p(t)), \dots$를 거꾸로 적은 걸음을 $P(f)$로 정할 수 있다. 이것을 **너비 우선 규칙**이라 한다.

**포드–풀커슨 방법.** 규칙 $P$를 정한다. 상태는 흐름이고, 늘리는 경로가 없는 흐름이 끝난 상태이며, 그 밖의 흐름 $f$의 다음 상태는 $f$를 $P(f)$를 따라 늘린 흐름이다. 걸음의 비용은 $1$로 둔다. 영 흐름에서 시작한다. 걸음 수는 늘린 횟수이다.

다음이 성립한다.

1. (멈추면 최대이다) 너비 우선 규칙은 규칙이다. 어느 규칙이든, 멈추면 멈춘 상태는 최대 흐름이고 그 값은 $C$이다.
2. (정수와 유리수) $q \ge 1$이 정수이고 모든 $u, v \in V$에서 $q\,c(u, v)$가 정수라 하자. 그러면 어느 규칙이든 $qC$번 이하로 늘린 뒤에 멈추고, 멈춘 상태는 모든 $q f(u, v)$가 정수인 최대 흐름이다. 따라서
   - (i) 용량이 모두 정수이면 $C$번 이하로 늘린 뒤에 멈추고, 값 $f(u, v)$가 모두 정수인 최대 흐름이 있다.
   - (ii) 용량이 모두 유리수이면 어느 규칙이든 멈추고, 최대 흐름이 있다.
3. (나쁜 규칙) $X \ge 1$이 정수이고 $V = \{s, a, b, t\}$이며
   $$
   \begin{gathered}
   c(s, a) = c(s, b) = X, \\
   c(a, t) = c(b, t) = X, \\
   c(a, b) = 1
   \end{gathered}
   $$
   이고 나머지 용량은 $0$이라 하자. 이때 $C = 2X$이다. 꼭 $2X$번 늘려야 멈추는 규칙이 있고, 너비 우선 규칙으로는 두 번 늘리면 멈춘다.
:::

:::english
Let $(V, s, t, c)$ be a flow network, let $n = |V|$, and fix a numbering of the vertices, so that $V = \{1, \dots, n\}$. Cuts are as in "cuts and their capacities", augmenting paths, augmentation and $D_f$ as in "residual capacities and augmenting paths", and states and numbers of steps as in "algorithms and step counts". Let $C$ be the capacity of a minimum cut.

**Rules for choosing a path.** A function $P$ that assigns to every flow $f$ having an augmenting path one of its augmenting paths $P(f)$ is called a **rule**. For example, when breadth-first search from $s$ in $D_f$ meets $t$, one may take as $P(f)$ the walk obtained by writing $t, p(t), p(p(t)), \dots$ backwards. This is called the **breadth-first rule**.

**The Ford–Fulkerson method.** Fix a rule $P$. The states are the flows, the final states are the flows without augmenting paths, and the next state of any other flow $f$ is the flow obtained by augmenting $f$ along $P(f)$. Every step costs $1$. Start from the zero flow. The number of steps is the number of augmentations.

The following hold.

1. (Halting gives a maximum) The breadth-first rule is a rule. For any rule, if the method halts, the final state is a maximum flow and its value is $C$.
2. (Integers and rationals) Let $q \ge 1$ be an integer such that $q\,c(u, v)$ is an integer for all $u, v \in V$. Then for any rule the method halts after at most $qC$ augmentations, and the final state is a maximum flow $f$ for which all $q f(u, v)$ are integers. Hence
   - (i) if all capacities are integers, the method halts after at most $C$ augmentations, and there is a maximum flow all of whose values $f(u, v)$ are integers;
   - (ii) if all capacities are rational, the method halts for any rule, and a maximum flow exists.
3. (A bad rule) Let $X \ge 1$ be an integer, $V = \{s, a, b, t\}$,
   $$
   \begin{gathered}
   c(s, a) = c(s, b) = X, \\
   c(a, t) = c(b, t) = X, \\
   c(a, b) = 1,
   \end{gathered}
   $$
   and let all other capacities be $0$. Then $C = 2X$. There is a rule for which exactly $2X$ augmentations are needed before halting, while with the breadth-first rule the method halts after two augmentations.
:::

## 직관

길을 하나 찾아 보낼 수 있는 만큼 보내고, 남은 용량을 고쳐 적고, 다시 길을 찾습니다. 더는 길이 없으면 [[max-flow-min-cut-theorem|최대 흐름 최소 절단 정리]]에 의해 끝입니다. 물리는 화살표가 있으므로 처음에 어느 길을 골랐든 답을 망치지 않습니다.

그런데 언젠가 끝나기는 할까요? 용량이 모두 정수라면 한 번 늘릴 때마다 값이 $1$ 이상 커지고, 값은 최소 절단의 용량을 넘지 못합니다. 그래서 끝납니다. 이 증명에서 덤으로 얻는 것이 있습니다. 시작도 정수이고 늘리는 양도 늘 정수이므로 마지막 흐름도 정수입니다. 사람이나 상자처럼 나눌 수 없는 것을 보내는 문제를 흐름으로 풀 수 있는 까닭이 이것입니다.

횟수의 한계 $C$는 용량의 크기에 달려 있습니다. (3)의 네트워크는 꼭짓점이 넷뿐인데도 길을 서투르게 고르면 $X = 1000$일 때 $2000$번을 늘립니다. 가운데의 좁은 화살표 $(a, b)$를 지나갔다 물렸다 하기 때문입니다. 짧은 길부터 고르면 두 번이면 됩니다.

용량이 실수이면 이 항목은 멈춘다고 말하지 않습니다. 늘리는 양이 점점 작아질 수 있기 때문입니다. 실제로 출처(Erickson, p.335–336)에는 무리수 용량이 든 꼭짓점 여섯 개짜리 네트워크에서, 경로를 나쁘게 고르면 끝없이 늘리면서 값이 최대 흐름의 값에 가까이 가지도 못하는 예가 나옵니다. 여기서는 그 예를 증명하지 않습니다. 어떤 실수 용량에서도 멈추게 하려면 규칙을 잘 골라야 합니다.

:::figure{name="ford-fulkerson-algorithm" alt="위에는 X가 3인 네트워크에서 한 번 늘린 흐름이 적혀 있고, 다음 경로 s, b, a, t가 굵은 주황으로 a에서 b로 가는 흐름을 물린다. 아래 그래프에서 너비 우선 규칙의 값은 두 번 만에 6에 이르고, 나쁜 규칙의 값은 한 번 늘려 1이다."}
(3)의 네트워크에서 나쁜 규칙으로 늘려 가는 모습입니다. 화살표 옆의 수는 (흐름)/(용량)이고, 주황은 다음에 고를 경로입니다. 늘린 횟수를 하나씩 올리면 가운데의 $1$을 보냈다 물렸다 하며 값이 $1$씩만 늘어납니다. 용량 $X$를 키우면 나쁜 규칙의 횟수 $2X$는 함께 커지지만 너비 우선 규칙(초록 네모)은 늘 두 번입니다. 늘린 횟수의 막대를 $2X$보다 크게 해도 그림은 멈춘 상태 그대로입니다.
:::

## 증명

:::idea
값에 $q$를 곱한 것은 늘릴 때마다 $1$ 이상 커지는 정수이고 $qC$를 넘지 못한다.
:::

:::hint
$qC$가 정수인 까닭은 무엇인가? 최소 절단 하나의 용량을 식으로 적어 보라.
:::

:::hint
(3)에서는 $s, a, b, t$와 $s, b, a, t$를 번갈아 고르게 하는 규칙을 $f$만 보고 정할 수 있는지 생각하라.
:::

:::proof
[[residual-network|남은 용량과 늘리는 경로]]의 번호는 "RE", [[algorithm-and-step-count|알고리즘과 걸음 수]]의 번호는 "AS"를 붙여 인용한다.

**(1)** $f$의 늘리는 경로가 있으면 $D_f$에서 $s$에서 $t$에 도달할 수 있으므로 너비 우선 탐색의 (2)에 의해 탐색은 $t$를 만난다. 너비 우선 탐색의 (3)에 의해 거꾸로 적은 것은 $D_f$에서 $s$에서 $t$로 가는 길이 $d(s, t)$인 걸음이고, [[distance-in-a-digraph|유향그래프의 거리]]의 (4)에 의해 단사이다. 따라서 늘리는 경로이고, 탐색의 결과가 $D_f$에서 하나로 정해지므로 너비 우선 규칙은 규칙이다.

RE (2)에 의해 늘린 것은 흐름이므로 다음 상태가 정해진다. 멈춘 상태에는 늘리는 경로가 없으므로 [[max-flow-min-cut-theorem|최대 흐름 최소 절단 정리]]의 (1)에 의해 최대 흐름이고 (3)에 의해 그 값은 $C$이다.

**(2)** 모든 $q f(u, v)$가 정수인 흐름 $f$ 전체의 집합을 $Q$라 하자. 영 흐름은 $Q$에 속하고 RE (4)에 의해 $Q$의 흐름을 늘린 것도 $Q$에 속하므로, $Q$는 AS (2)의 불변식이다. $C$는 용량 몇 개의 합이므로 $qC$는 정수 몇 개의 합이고, [[even-and-odd|정수의 합은 정수]]이므로 정수이다. $f \in Q$이면 $q \operatorname{val}(f)$도 정수이고 [[cut-in-a-flow-network|절단과 그 용량]]의 (2)에 의해 $qC$ 이하이다. 그러므로 $f \in Q$에서 $\mu(f) = qC - q\operatorname{val}(f)$, 다른 흐름에서 $\mu(f) = 0$으로 정한 $\mu$의 값은 $0$ 이상인 정수이다. $Q$의 흐름을 한 번 늘리면 RE (2)와 (4)에 의해 $q \operatorname{val}(f)$가 $q\eta \ge 1$만큼 커지므로 $\mu$는 줄어든다. AS (1)과 (2)에 의해 멈추고, 걸음 수는 영 흐름에서의 값 $\mu = qC$ 이하이며, 멈춘 상태는 $Q$에 속한다. (1)에 의해 최대 흐름이다.

(i)은 $q = 1$인 경우이다. 규칙은 (1)에 의해 하나 이상 있다.

(ii) $V \times V$는 유한집합이므로, 유한 개의 [[rational-and-irrational-numbers|유리수]]에 대하여 곱하면 모두 정수가 되는 정수 $q \ge 1$이 있다는 것을 보이면 된다. 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다. 하나도 없으면 $q = 1$이다. 앞의 유리수들에 $q'$이 맞고 새 유리수가 $x / y$($x$, $y$는 정수, $y \ne 0$)이면, $y$와 $-y$ 가운데 양수인 것을 $y'$이라 할 때 $q = q'y'$이 맞다. 앞의 것들은 정수에 $y'$을 곱한 것이 되고, $y' x / y$는 $x$이거나 $-x$이기 때문이다.

**(3)** 절단 $\{s\}$의 용량은 $2X$이다. $(s, a)$, $(s, b)$, $(a, t)$, $(b, t)$에 $X$씩 보내고 $(a, b)$에 $0$을 보낸 것은 값이 $2X$인 흐름이므로, 절단과 그 용량의 (3)에 의해 $C = 2X$이다.

**나쁜 규칙.** $s, a, b, t$가 늘리는 경로이면 그것을 고르고, 그렇지 않고 $s, b, a, t$가 늘리는 경로이면 그것을 고르며, 둘 다 아니면 너비 우선 규칙을 따른다. 정수 $0 \le j \le X$에 대하여 $g_j$를 $(s, a)$, $(s, b)$, $(a, t)$, $(b, t)$에서 $j$이고 나머지에서 $0$인 흐름이라 하자. $g_0$은 영 흐름이다. $j < X$라 하자. $g_j$에서
$$
\begin{gathered}
r(s, a) = X - j \ge 1, \\
r(a, b) = 1, \quad r(b, t) = X - j
\end{gathered}
$$
이므로 $s, a, b, t$가 늘리는 경로이고 $\eta = 1$이다. 늘리면 $(s, a)$와 $(b, t)$에서 $j + 1$, $(a, b)$에서 $1$, $(s, b)$와 $(a, t)$에서 $j$인 흐름이 된다. 여기서는 $r(a, b) = 0$이므로 $s, a, b, t$는 늘리는 경로가 아니다. 한편
$$
\begin{gathered}
r(s, b) = X - j \ge 1, \\
r(b, a) = 0 - 0 + 1 = 1, \\
r(a, t) = X - j
\end{gathered}
$$
이므로 $s, b, a, t$가 늘리는 경로이고 $\eta = 1$이다. 늘리면 $(a, b)$의 $1$을 물리므로 $g_{j+1}$이 된다. 따라서 두 번 늘릴 때마다 $g_j$에서 $g_{j+1}$로 가고, $2X$번 만에 $g_X$에 이른다. $g_X$의 값은 $C$이므로 최대 흐름이고 늘리는 경로가 없다. 그 앞의 흐름들에는 늘리는 경로가 있었으므로 늘린 횟수는 꼭 $2X$이다.

**너비 우선 규칙.** 영 흐름의 잔여 그래프의 화살표는 용량이 양수인 다섯 쌍이다. 길이 $1$인 경로는 없고 길이 $2$인 경로는 $s, a, t$와 $s, b, t$이므로, 너비 우선 규칙은 둘 가운데 하나를 고르고 $\eta = X$이다. 앞의 것을 골랐으면 $r(s, a) = 0$이 되고, $s$에서 나가는 화살표는 $(s, b)$뿐이다. $s, b, t$의 남은 용량은 $X$씩이고 길이가 $2$인 경로는 이것뿐이므로 다음에 이것을 고르며, 값이 $2X$가 되어 멈춘다. 뒤의 것을 먼저 골랐으면 같은 방법으로 $r(s, b) = 0$이 되고 $s$에서 나가는 화살표는 $(s, a)$뿐이며, 길이 $2$인 경로는 $s, a, t$뿐이고 그 남은 용량은 $X$씩이므로 다시 두 번 만에 멈춘다.
:::

## 예시와 반례

:::example[좁은 화살표를 오가며 여섯 번 늘리기]
(3)의 네트워크에서 $X = 3$이고 나쁜 규칙을 쓰면 흐름은 다음과 같이 바뀝니다. 가로줄은 그만큼 늘린 뒤의 흐름입니다.

| 늘린 횟수 | $sa$ | $sb$ | $ab$ | $at$ | $bt$ |
|---|---|---|---|---|---|
| $0$ | $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $1$ | $0$ | $1$ | $0$ | $1$ |
| $2$ | $1$ | $1$ | $0$ | $1$ | $1$ |
| $3$ | $2$ | $1$ | $1$ | $1$ | $2$ |
| $4$ | $2$ | $2$ | $0$ | $2$ | $2$ |
| $5$ | $3$ | $2$ | $1$ | $2$ | $3$ |
| $6$ | $3$ | $3$ | $0$ | $3$ | $3$ |

홀수 번째에는 $s, a, b, t$로 보내고 짝수 번째에는 $s, b, a, t$로 보내며 $ab$의 $1$을 물립니다. 값은 $sa$와 $sb$의 합이므로 한 번에 $1$씩 늘어 $6$이 됩니다. 이 네트워크에서 $C = 6$이므로 (2)의 한계와 꼭 같습니다.
:::

:::example[분수 용량을 정수로 바꾸어 세기]
$c(s, a) = \frac{1}{2}$, $c(a, t) = \frac{1}{3}$, $c(s, t) = \frac{1}{6}$이고 나머지가 $0$이라 합시다. $q = 6$을 곱하면 $3, 2, 1$로 모두 정수입니다. 절단 $\{s\}$의 용량은 $\frac{1}{2} + \frac{1}{6} = \frac{2}{3}$이고 $\{s, a\}$의 용량은 $\frac{1}{3} + \frac{1}{6} = \frac{1}{2}$이므로 $C = \frac{1}{2}$입니다. (2)는 $6 \cdot \frac{1}{2} = 3$번 이하로 멈춘다고 말합니다. 실제로는 $s, t$로 $\frac{1}{6}$, $s, a, t$로 $\frac{1}{3}$을 보내면 두 번 만에 멈춥니다.
:::

## 확인 질문

:::check[모든 용량이 짝수인 네트워크에는 모든 값이 짝수인 최대 흐름이 있나요?]
있습니다. 용량을 모두 $2$로 나눈 네트워크는 용량이 정수이므로 (2)의 (i)에 의해 정수인 최대 흐름 $g$가 있습니다. $2g$는 처음 네트워크의 흐름이고 모든 값이 짝수입니다. 처음 네트워크의 흐름 $f$가 있으면 $f/2$는 나눈 네트워크의 흐름이므로 $\operatorname{val}(f) = 2 \operatorname{val}(f/2) \le 2 \operatorname{val}(g)$이고, $2g$는 최대 흐름입니다.
:::

:::check[용량이 모두 $0$이면 몇 번 늘리나요?]
한 번도 늘리지 않습니다. 영 흐름의 잔여 그래프에 화살표가 없으므로 처음 상태가 끝난 상태입니다. $C = 0$이므로 (2)의 한계도 $0$입니다.
:::
