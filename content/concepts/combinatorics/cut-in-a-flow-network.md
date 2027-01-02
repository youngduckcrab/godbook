---
title: 절단과 그 용량
title_en: Cuts and Their Capacities
aliases: [네트워크의 절단, s-t 절단, 최소 절단, 절단의 용량, cut, s-t cut, minimum cut, capacity of a cut]
kind: theorem
field: combinatorics
msc: ["05C21", "90B10"]
level: undergrad
summary: 원천을 포함하고 도착점을 포함하지 않는 꼭짓점의 집합을 절단이라 하고, 안에서 밖으로 가는 용량의 합을 그 용량이라 한다. 어느 절단에서 재어도 흐름의 값은 같고 절단의 용량을 넘지 않는다. 등호가 성립하는 흐름과 절단을 찾으면 둘 다 가장 좋은 것이다.
requires: [flow-network, codes-of-graphs-and-reachability, sum-over-a-finite-set, number-of-functions, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, order-properties-of-reals, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.2절 Cuts, p.329–331 (Lemma 10.1, p.330); 10장 Exercises 11, p.347"
    checked: original
    note: "출처의 절단은 꼭짓점 집합을 둘로 나눈 것 (S, T) 이다. 이 항목은 그 앞쪽 S 만 적는다. (1)과 (2)의 증명은 S 의 순유출을 더하는 Lemma 10.1 의 증명과 같은 방법이다. 연습문제 11 은 절단을 화살표의 집합으로 정하는 것과 꼭짓점 집합으로 정하는 것을 견주며, 11(a)가 (5)와 같은 내용이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Flows and Cuts, source/s_networkflow_flows-cuts.ptx:2–77"
    checked: original
    note: "값이 절단의 용량 이하라는 것을 정리로 두고 같은 방법으로 증명한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Theorem 5.11.3 의 증명, p.130–131; Definition 5.11.5, Lemma 5.11.6, p.131–132"
    checked: original
    note: "출처의 절단은 꼭짓점의 집합이 아니라, s 에서 t 로 가는 모든 경로가 그 가운데 하나를 쓰는 화살표의 집합이다. 꼭짓점 집합 U 에서 나가는 화살표 전체가 그런 절단이라는 것이 이 항목의 (5)이고, 극소인 절단이 모두 그 꼴이라는 것이 Lemma 5.11.6 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(V, s, t, c)$가 [[flow-network|흐름 네트워크]]라 하자. 흐름, 값 $\operatorname{val}(f)$, 최대 흐름, $D_c$는 그 항목의 것이다.

**절단.** $s \in S$이고 $t \notin S$인 $V$의 부분집합 $S$를 이 네트워크의 **절단**(cut)이라 한다.
$$
\operatorname{cap}(S) = \sum_{u \in S} \sum_{v \in V - S} c(u, v)
$$
를 절단 $S$의 **용량**(capacity)이라 한다. $S$의 안에서 밖으로 가는 용량만 더하고, 밖에서 안으로 오는 용량은 더하지 않는다. 모든 절단 $T$에서 $\operatorname{cap}(S) \le \operatorname{cap}(T)$인 절단 $S$를 **최소 절단**(minimum cut)이라 한다.

다음이 성립한다. $f$는 흐름이고 $S$는 절단이다.

1. (어디서 재어도 같다)
   $$
   \begin{aligned}
   \operatorname{val}(f) &= \sum_{u \in S} \sum_{v \in V - S} f(u, v) \\
   &\quad - \sum_{u \in S} \sum_{v \in V - S} f(v, u)
   \end{aligned}
   $$
2. (값은 용량을 넘지 않는다) $\operatorname{val}(f) \le \operatorname{cap}(S)$이다. 등호가 성립하는 것은 정확히 모든 $u \in S$와 $v \in V - S$에서 $f(u, v) = c(u, v)$이고 $f(v, u) = 0$일 때이다.
3. (등호이면 둘 다 가장 좋다) $\operatorname{val}(f) = \operatorname{cap}(S)$이면 $f$는 최대 흐름이고 $S$는 최소 절단이다.
4. (최소 절단은 있다) 절단은 유한 개이고 하나 이상 있다. 따라서 최소 절단이 있다.
5. (절단을 지나는 걸음) $w$가 $V$를 꼭짓점 집합으로 하는 유향그래프에서 $s$에서 $t$로 가는 길이 $k$인 걸음이면, $1 \le i \le k$이고 $w(i - 1) \in S$, $w(i) \notin S$인 $i$가 있다.
:::

:::english
Let $(V, s, t, c)$ be a flow network. Flows, the value $\operatorname{val}(f)$, maximum flows, and $D_c$ are as in "flow networks and flows".

**Cuts.** A subset $S$ of $V$ with $s \in S$ and $t \notin S$ is called a **cut** of the network. The number
$$
\operatorname{cap}(S) = \sum_{u \in S} \sum_{v \in V - S} c(u, v)
$$
is called the **capacity** of the cut $S$. Only capacities from inside $S$ to outside are added; capacities from outside to inside are not. A cut $S$ with $\operatorname{cap}(S) \le \operatorname{cap}(T)$ for every cut $T$ is called a **minimum cut**.

The following hold, where $f$ is a flow and $S$ is a cut.

1. (Every cut measures the same value)
   $$
   \begin{aligned}
   \operatorname{val}(f) &= \sum_{u \in S} \sum_{v \in V - S} f(u, v) \\
   &\quad - \sum_{u \in S} \sum_{v \in V - S} f(v, u)
   \end{aligned}
   $$
2. (The value does not exceed the capacity) $\operatorname{val}(f) \le \operatorname{cap}(S)$. Equality holds if and only if $f(u, v) = c(u, v)$ and $f(v, u) = 0$ for all $u \in S$ and $v \in V - S$.
3. (Equality makes both optimal) If $\operatorname{val}(f) = \operatorname{cap}(S)$, then $f$ is a maximum flow and $S$ is a minimum cut.
4. (A minimum cut exists) There are finitely many cuts and at least one. Hence a minimum cut exists.
5. (Walks across a cut) If $w$ is a walk of length $k$ from $s$ to $t$ in a directed graph with vertex set $V$, then there is $i$ with $1 \le i \le k$, $w(i - 1) \in S$ and $w(i) \notin S$.
:::

## 직관

강의 이쪽에 정수장이 있고 저쪽에 마을이 있으며, 강을 건너는 다리마다 관이 하나씩 지난다고 합시다. 강을 건너는 관의 용량을 모두 더한 것보다 많은 물을 마을로 보낼 수는 없습니다. 강을 어디에 긋든 같은 말을 할 수 있습니다. 지도에서 $s$ 쪽과 $t$ 쪽을 나누는 금 하나가 절단 하나입니다. 금마다 한계를 하나씩 주고, 그 가운데 가장 작은 한계가 병목입니다.

값을 잴 때는 강을 건너간 양에서 되돌아온 양을 빼야 합니다. (1)이 그것입니다. 그러나 용량을 잴 때는 되돌아오는 관을 세지 않습니다. 보낼 수 있는 양의 한계를 구하는 것이므로, 되돌아오는 것이 하나도 없는 가장 좋은 경우를 생각하면 됩니다.

(3)은 쓸모가 많은 말입니다. 누가 "이것이 최대 흐름이다"라고 주장할 때 모든 흐름과 견줄 필요가 없습니다. 값과 같은 용량을 가진 절단을 하나 보여 주면 끝납니다. 그런 절단이 언제나 있는지는 이 항목에서 말하지 않습니다.

## 증명

:::idea
절단 $S$의 꼭짓점들의 순유출을 모두 더한다. $s$의 것만 남으므로 합은 값이고, 두 끝이 모두 $S$에 있는 쌍은 한 번 더해지고 한 번 빼져 지워진다.
:::

:::hint
$u \in S$마다 $V$ 위의 합을 $S$ 위의 합과 $V - S$ 위의 합으로 나누어 보라.
:::

:::hint
(2)의 등호는 두 부등식이 모두 등호일 때이다. $0$ 이상인 수들의 합이 $0$이면 그 수들은 모두 $0$이다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호는 "SF"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**(1)** $S$에는 $t$가 없으므로 $S$의 꼭짓점 가운데 $s$가 아닌 것의 순유출은 $0$이다. SF (5)의 (iii)에 의해 $\operatorname{val}(f) = \sum_{u \in S} \operatorname{net}_f(u)$이다. $\operatorname{net}_f(u)$의 두 합을 SF (5)의 (ii)에 의해 $S$ 위의 것과 $V - S$ 위의 것으로 나누면
$$
\begin{aligned}
\operatorname{val}(f) &= \sum_{u \in S} \sum_{v \in S} f(u, v) \\
&\quad - \sum_{u \in S} \sum_{v \in S} f(v, u) \\
&\quad + \sum_{u \in S} \sum_{v \in V - S} f(u, v) \\
&\quad - \sum_{u \in S} \sum_{v \in V - S} f(v, u)
\end{aligned}
$$
이다. 처음 두 줄의 합은 SF (7)에 의해 모두 $S \times S$ 위의 $f$의 합이므로 서로 지워진다.

**(2)** $u \in S$, $v \in V - S$에 대하여 $e(u, v) = (c(u, v) - f(u, v)) + f(v, u)$라 하자. 괄호와 $f(v, u)$가 모두 $0$ 이상이므로 $e(u, v) \ge 0$이다. (1)에 의해
$$
\begin{aligned}
&\operatorname{cap}(S) - \operatorname{val}(f) \\
&\quad = \sum_{u \in S} \sum_{v \in V - S} e(u, v) \ge 0
\end{aligned}
$$
이다. 오른쪽은 SF (7)에 의해 $S \times (V - S)$ 위의 합이다. 모든 $e(u, v)$가 $0$이면 합은 $0$이다. 어떤 쌍에서 $e(u, v) > 0$이면 SF (5)의 (iii)에 의해 합은 그 항 하나 이상이므로 양수이다. 따라서 등호는 정확히 모든 $e(u, v)$가 $0$일 때이고, $0$ 이상인 두 수의 합이 $0$인 것은 둘 다 $0$일 때이므로 진술의 조건과 같다.

**(3)** $g$가 흐름이면 (2)에 의해 $\operatorname{val}(g) \le \operatorname{cap}(S) = \operatorname{val}(f)$이다. $T$가 절단이면 (2)에 의해 $\operatorname{cap}(S) = \operatorname{val}(f) \le \operatorname{cap}(T)$이다.

**(4)** $V$의 부분집합 전체는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 유한집합이므로, [[subset-of-finite-set|그 부분집합]]인 절단 전체의 집합도 유한집합이다. $s \ne t$이므로 $\{s\}$는 절단이다. 절단의 용량 전체의 집합은 [[image-of-finite-set|유한집합의 상]]으로서 공집합이 아닌 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값이 있다. 용량이 그 값인 절단이 최소 절단이다.

**(5)** $w(k) = t \notin S$이므로 $w(i) \notin S$인 $i$가 있다. [[well-ordering-principle|정렬 원리]]의 3에 의해 그런 $i$ 가운데 가장 작은 것이 있고, $w(0) = s \in S$이므로 $i \ge 1$이다. $i$가 가장 작으므로 $w(i - 1) \in S$이다.
:::

## 예시와 반례

:::example[꼭짓점이 넷인 네트워크의 네 절단]
$V = \{s, a, b, t\}$이고 용량과 흐름 $f$가 다음과 같다고 합시다. 적지 않은 쌍은 모두 $0$입니다.

| 화살표 | 용량 $c$ | $f$ |
|---|---|---|
| $(s, a)$ | $4$ | $3$ |
| $(s, b)$ | $3$ | $2$ |
| $(a, b)$ | $2$ | $1$ |
| $(b, a)$ | $1$ | $0$ |
| $(a, t)$ | $3$ | $2$ |
| $(b, t)$ | $5$ | $3$ |

$a$와 $b$를 넣을지 뺄지 정하면 되므로 절단은 넷입니다. 절단마다 용량, $f$가 나가는 양, 들어오는 양을 적으면 다음과 같습니다.

| $S$ | $\operatorname{cap}(S)$ | 나감 | 들어옴 |
|---|---|---|---|
| $\{s\}$ | $4 + 3 = 7$ | $5$ | $0$ |
| $\{s, a\}$ | $3 + 2 + 3 = 8$ | $5$ | $0$ |
| $\{s, b\}$ | $4 + 1 + 5 = 10$ | $6$ | $1$ |
| $\{s, a, b\}$ | $3 + 5 = 8$ | $5$ | $0$ |

나감에서 들어옴을 빼면 네 줄 모두 $5$입니다. 가장 작은 용량은 $7$이므로 이 네트워크의 어떤 흐름도 값이 $7$을 넘지 못합니다.

값이 $7$인 흐름이 실제로 있습니다. $(s, a)$에 $4$, $(s, b)$에 $3$, $(a, b)$에 $1$, $(a, t)$에 $3$, $(b, t)$에 $4$를 보내면 $a$에서 $4 = 1 + 3$, $b$에서 $3 + 1 = 4$입니다. (3)에 의해 이것은 최대 흐름이고 $\{s\}$는 최소 절단입니다.
:::

:::counterexample[되돌아오는 양을 빼지 않고 잴 때]
위의 표에서 $\{s, b\}$의 나가는 양은 $3 + 0 + 3 = 6$이고 값 $5$와 다릅니다. $a$에서 $b$로 간 $1$은 $s$에서 $a$로 나갈 때와 $b$에서 $t$로 나갈 때 두 번 세어졌습니다. $b$로 되돌아 들어온 $1$을 빼야 $5$가 됩니다.
:::

:::counterexample[안으로 들어오는 용량까지 더할 때]
$V = \{s, t\}$이고 $c(s, t) = 2$, $c(t, s) = 9$이면 $\operatorname{cap}(\{s\}) = 2$입니다. 들어오는 용량 $9$를 더한 $11$도 값의 상한이기는 하지만, 값이 $11$인 흐름은 없습니다. 용량을 나가는 쪽만 세기 때문에 $2$라는 더 좋은 한계를 얻습니다.
:::

## 확인 질문

:::check[꼭짓점이 $n$개인 네트워크의 절단은 몇 개인가요?]
$2^{n-2}$개입니다. $s$는 반드시 넣고 $t$는 반드시 빼며, 나머지 $n - 2$개는 넣거나 뺍니다. $n = 2$이면 $\{s\}$ 하나뿐입니다.
:::

:::check[$D_c$에서 $s$에서 $t$에 도달할 수 없으면 최소 절단의 용량은 얼마인가요?]
$0$입니다. $D_c$에서 $s$에서 도달할 수 있는 꼭짓점 전체를 $S$라 하면 $S$는 절단입니다. $u \in S$이고 $v \notin S$인데 $c(u, v) > 0$이면 $v$에도 도달할 수 있어야 하므로 그런 쌍은 없습니다. 그래서 $\operatorname{cap}(S) = 0$이고 용량은 음수가 될 수 없습니다. (2)에 의해 어떤 흐름의 값도 $0$을 넘지 못합니다.
:::
