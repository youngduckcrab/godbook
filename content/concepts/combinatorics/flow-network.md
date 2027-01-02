---
title: 흐름 네트워크와 흐름
title_en: Flow Networks and Flows
aliases: [네트워크 흐름, 흐름의 값, 원천과 도착점, 소스와 싱크, 용량 함수, 순유출, flow network, feasible flow, value of a flow, source and sink, conservation law]
kind: theorem
field: combinatorics
msc: ["05C21", "90B10"]
level: undergrad
summary: 꼭짓점의 쌍마다 용량을 정하고 원천과 도착점을 고른 것이 흐름 네트워크이다. 흐름은 용량을 넘지 않고 원천과 도착점이 아닌 곳에서 들어오는 양과 나가는 양이 같은 함수이다. 원천에서 나가는 순량과 도착점으로 들어오는 순량이 같다는 것과, 두 흐름을 섞어도 흐름이라는 것을 증명한다.
requires: [codes-of-graphs-and-reachability, sum-over-a-finite-set, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.1절 Flows, p.328–329"
    checked: original
    note: "출처는 유향그래프의 변마다 정한 함수로 흐름을 정하고, 변이 없는 쌍에서는 0 으로 둔다. 용량을 넘지 않는 흐름을 feasible 이라 따로 부른다. 이 항목의 흐름은 그 feasible 인 흐름이다. (1)의 증명은 모든 꼭짓점의 순량을 더하는 출처의 것과 같다. 출처는 들어오는 합에서 나가는 합을 뺀 식을 ∂f(v) 로 쓰면서 이것을 'total net flow out of any vertex v'라 부른다(p.329). 그 식의 값은 순유출에 $-1$ 을 곱한 것이다. 이 항목은 나가는 합에서 들어오는 합을 뺀 것을 순유출로 정한다. 용량의 말도 같은 절에 있다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Definition 5.11.1, Definition 5.11.2, p.129; Theorem 5.11.3, p.130–131; Definition 5.11.4, p.131"
    checked: original
    note: "용량이 양수인 화살표만 두고, 흐름의 값을 val(f) 로 쓴다. 이 기호를 따랐다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Basic Notation and Terminology, source/s_networkflow_intro.ptx:2–33"
    checked: original
    note: "출처의 네트워크는 두 꼭짓점 사이에 화살표가 많아야 한 방향으로만 있고, 원천으로 들어오는 화살표와 도착점에서 나가는 화살표가 없다. 이 항목은 이 셋을 모두 허용하므로 흐름의 값이 음수일 수도 있다. 출처는 원천에서 나가는 양과 도착점으로 들어가는 양이 같다는 것을 흐름의 정의에 넣고(12–14행), 이 항목은 그것을 (1)로 증명한다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "9.5절 Graph Optimization, 소절 Networks and the Maximum Flow Problem, src/S95.xml:201–263"
    checked: original
    note: "원천으로 들어오는 화살표와 도착점에서 나가는 화살표가 없다고 가정하고, 둘 사이의 꼭짓점에서만 식을 더해 (1)을 얻는다. 물이 흐르는 관을 예로 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[sum-over-a-finite-set|유한집합 위의 합]]과 [[codes-of-graphs-and-reachability|유향그래프]]는 앞의 것이다.

**흐름 네트워크.** $V$가 유한집합이고 $s, t \in V$는 서로 다르며, 함수 $c : V \times V \to \mathbb{R}$가 모든 $u, v \in V$에서 $c(u, v) \ge 0$이고 $c(v, v) = 0$이라 하자. $(V, s, t, c)$를 **흐름 네트워크**(flow network)라 하고, $s$를 **원천**(source), $t$를 **도착점**(sink), $c(u, v)$를 $u$에서 $v$로 가는 **용량**(capacity)이라 한다. $c(u, v) > 0$인 쌍 $(u, v)$를 이 네트워크의 화살표라 부른다. 곧 유향그래프 $D_c = (V, \{(u, v) : c(u, v) > 0\})$의 화살표이다. $(u, v)$와 $(v, u)$가 모두 화살표여도 되고, $s$로 들어오는 화살표와 $t$에서 나가는 화살표가 있어도 된다.

**순유출.** 함수 $g : V \times V \to \mathbb{R}$와 $v \in V$에 대하여
$$
\begin{aligned}
\operatorname{net}_g(v) &= \sum_{u \in V} g(v, u) \\
&\quad - \sum_{u \in V} g(u, v)
\end{aligned}
$$
를 $v$에서 $g$의 **순유출**(net outflow)이라 한다. 나가는 것을 모두 더한 것에서 들어오는 것을 모두 더한 것을 뺀 수이다.

**흐름.** 함수 $f : V \times V \to \mathbb{R}$가 다음 둘을 만족하면 이 네트워크의 **흐름**(flow)이라 한다.

- (용량) 모든 $u, v \in V$에서 $0 \le f(u, v) \le c(u, v)$이다.
- (보존) $s$도 $t$도 아닌 모든 $v \in V$에서 $\operatorname{net}_f(v) = 0$이다.

$\operatorname{val}(f) = \operatorname{net}_f(s)$를 흐름 $f$의 **값**(value)이라 한다. 모든 흐름 $g$에서 $\operatorname{val}(g) \le \operatorname{val}(f)$인 흐름 $f$를 **최대 흐름**(maximum flow)이라 한다.

다음이 성립한다.

1. (나간 만큼 들어온다) 모든 함수 $g : V \times V \to \mathbb{R}$에서 $\sum_{v \in V} \operatorname{net}_g(v) = 0$이다. 따라서 $f$가 흐름이면
   $$
   \begin{aligned}
   \operatorname{val}(f) &= -\operatorname{net}_f(t) \\
   &= \sum_{u \in V} f(u, t) \\
   &\quad - \sum_{u \in V} f(t, u)
   \end{aligned}
   $$
   이다.
2. (영 흐름과 섞기) 모든 쌍에서 값이 $0$인 함수는 값이 $0$인 흐름이다. 이것을 **영 흐름**이라 한다. $f$, $g$가 흐름이고 $\lambda$가 $0 \le \lambda \le 1$인 실수이면 $\lambda f + (1 - \lambda) g$도 흐름이고, 그 값은 $\lambda \operatorname{val}(f) + (1 - \lambda) \operatorname{val}(g)$이다.
3. (값의 범위) $f$가 흐름이면
   $$
   \begin{aligned}
   -\sum_{u \in V} c(u, s) &\le \operatorname{val}(f) \\
   &\le \sum_{u \in V} c(s, u)
   \end{aligned}
   $$
   이다. 특히 $s$로 들어오는 화살표가 없으면 $\operatorname{val}(f) \ge 0$이다.
:::

:::english
Sums over a finite set and directed graphs are as in earlier entries.

**Flow networks.** Let $V$ be a finite set, let $s, t \in V$ be distinct, and let $c : V \times V \to \mathbb{R}$ be a function with $c(u, v) \ge 0$ and $c(v, v) = 0$ for all $u, v \in V$. Then $(V, s, t, c)$ is called a **flow network**, $s$ its **source**, $t$ its **sink**, and $c(u, v)$ the **capacity** from $u$ to $v$. A pair $(u, v)$ with $c(u, v) > 0$ is called an arc of the network; that is, it is an arc of the directed graph $D_c = (V, \{(u, v) : c(u, v) > 0\})$. Both $(u, v)$ and $(v, u)$ may be arcs, and there may be arcs entering $s$ and arcs leaving $t$.

**Net outflow.** For a function $g : V \times V \to \mathbb{R}$ and $v \in V$, the number
$$
\begin{aligned}
\operatorname{net}_g(v) &= \sum_{u \in V} g(v, u) \\
&\quad - \sum_{u \in V} g(u, v)
\end{aligned}
$$
is called the **net outflow** of $g$ at $v$. It is the sum of everything going out minus the sum of everything coming in.

**Flows.** A function $f : V \times V \to \mathbb{R}$ is called a **flow** in the network if it satisfies the following two conditions.

- (Capacity) $0 \le f(u, v) \le c(u, v)$ for all $u, v \in V$.
- (Conservation) $\operatorname{net}_f(v) = 0$ for every $v \in V$ other than $s$ and $t$.

The number $\operatorname{val}(f) = \operatorname{net}_f(s)$ is called the **value** of the flow $f$. A flow $f$ with $\operatorname{val}(g) \le \operatorname{val}(f)$ for every flow $g$ is called a **maximum flow**.

The following hold.

1. (What goes out comes in) For every function $g : V \times V \to \mathbb{R}$ we have $\sum_{v \in V} \operatorname{net}_g(v) = 0$. Hence, if $f$ is a flow,
   $$
   \begin{aligned}
   \operatorname{val}(f) &= -\operatorname{net}_f(t) \\
   &= \sum_{u \in V} f(u, t) \\
   &\quad - \sum_{u \in V} f(t, u).
   \end{aligned}
   $$
2. (Zero flow and mixtures) The function that is $0$ on all pairs is a flow of value $0$, called the **zero flow**. If $f$, $g$ are flows and $\lambda$ is a real number with $0 \le \lambda \le 1$, then $\lambda f + (1 - \lambda) g$ is a flow, and its value is $\lambda \operatorname{val}(f) + (1 - \lambda) \operatorname{val}(g)$.
3. (Range of the value) If $f$ is a flow, then
   $$
   \begin{aligned}
   -\sum_{u \in V} c(u, s) &\le \operatorname{val}(f) \\
   &\le \sum_{u \in V} c(s, u).
   \end{aligned}
   $$
   In particular, if no arc enters $s$, then $\operatorname{val}(f) \ge 0$.
:::

## 직관

정수장 $s$에서 마을 $t$까지 관이 깔려 있고, 중간에 갈림목이 몇 개 있다고 합시다. 관마다 한 시간에 지나갈 수 있는 물의 양이 정해져 있습니다. 이것이 용량입니다. 물을 계속 흘려보낼 때 관마다 한 시간에 지나는 양을 적은 것이 흐름입니다. 갈림목에는 물을 모아 둘 곳도 없고 새로 솟는 곳도 없으므로, 들어온 만큼 나가야 합니다. 이것이 보존입니다.

묻고 싶은 것은 한 시간에 $s$에서 $t$로 얼마나 보낼 수 있는가입니다. 그 양을 $s$에서 잴 수도 있고 $t$에서 잴 수도 있는데, 둘은 같습니다. 중간에서 사라지거나 생기는 것이 없기 때문입니다. (1)이 이 말입니다.

$s$로 되돌아오는 관이 있을 때는 나간 양에서 되돌아온 양을 빼야 합니다. 나가기만 한 양을 세면 $s$를 떠났다가 그대로 돌아온 물까지 세게 됩니다. 그래서 값은 나간 것의 합이 아니라 순유출입니다.

:::remark[최대 흐름이 있는가]
흐름은 무한히 많을 수 있으므로, 값이 가장 큰 흐름이 정말 있는지는 따져 보아야 할 문제입니다. (3)은 값이 어떤 수를 넘지 않는다고만 말합니다. 넘지 않는 수가 있다고 해서 가장 큰 것이 있다고 할 수는 없습니다. $1$보다 작은 실수 가운데 가장 큰 것은 없습니다. 이 항목은 최대 흐름이라는 말의 뜻만 정하고, 있다고 말하지 않습니다.
:::

## 증명

:::idea
모든 꼭짓점의 순유출을 더하면 쌍마다 그 양이 한 번은 나가는 것으로, 한 번은 들어오는 것으로 세어져 지워진다.
:::

:::hint
$\sum_{v} \sum_{u} g(v, u)$와 $\sum_{v} \sum_{u} g(u, v)$는 각각 어떤 쌍들 위의 합인가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호는 "SF", [[order-properties-of-reals|실수의 순서의 성질]]의 번호는 "OR"을 붙여 인용한다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**(1)** SF (4)의 (i)과 SF (7)에 의해
$$
\begin{aligned}
\sum_{v \in V} \operatorname{net}_g(v) &= \sum_{v \in V} \sum_{u \in V} g(v, u) \\
&\quad - \sum_{v \in V} \sum_{u \in V} g(u, v)
\end{aligned}
$$
의 오른쪽의 두 합은 모두 $\sum_{(x, y) \in V \times V} g(x, y)$와 같다. 첫째는 첫 성분부터, 둘째는 둘째 성분부터 나누어 더한 것이다. 따라서 차는 $0$이다.

$f$가 흐름이면 $s$와 $t$가 아닌 $v$에서 $\operatorname{net}_f(v) = 0$이므로 SF (5)의 (ii), (iii)에 의해 $0 = \operatorname{net}_f(s) + \operatorname{net}_f(t)$이다. $s \ne t$이므로 두 항은 서로 다른 꼭짓점의 것이다.

**(2)** 영 흐름은 $c \ge 0$이므로 용량 조건을 만족하고, 순유출은 모두 $0$이다. $h = \lambda f + (1 - \lambda) g$라 하자. $\lambda \ge 0$이고 $1 - \lambda \ge 0$이므로 OR (4)의 (iii), (iv)와 (2)의 (iii)에 의해
$$
\begin{aligned}
0 &\le h(u, v) \\
&\le \lambda c(u, v) + (1 - \lambda) c(u, v) \\
&= c(u, v)
\end{aligned}
$$
이다. SF (4)의 (i)에 의해 모든 $v$에서 $\operatorname{net}_h(v) = \lambda \operatorname{net}_f(v) + (1 - \lambda) \operatorname{net}_g(v)$이다. $v \ne s, t$이면 이것은 $0$이고, $v = s$이면 값에 관한 등식이다.

**(3)** SF (4)의 (ii)에 의해 $0 \le \sum_u f(s, u) \le \sum_u c(s, u)$이고 $0 \le \sum_u f(u, s) \le \sum_u c(u, s)$이다. 앞의 합에서 뒤의 합을 뺀 것이 $\operatorname{val}(f)$이므로 두 부등식이 나온다. $s$로 들어오는 화살표가 없으면 모든 $u$에서 $c(u, s) = 0$이므로 왼쪽 끝이 $0$이다.
:::

## 예시와 반례

:::example[꼭짓점이 넷인 네트워크와 흐름 하나]
$V = \{s, a, b, t\}$이고 화살표의 용량과 함수 $f$가 다음과 같다고 합시다. 적지 않은 쌍의 용량과 $f$의 값은 $0$입니다.

| 화살표 | 용량 $c$ | $f$ |
|---|---|---|
| $(s, a)$ | $4$ | $3$ |
| $(s, b)$ | $3$ | $2$ |
| $(a, b)$ | $2$ | $1$ |
| $(b, a)$ | $1$ | $0$ |
| $(a, t)$ | $3$ | $2$ |
| $(b, t)$ | $5$ | $3$ |

줄마다 $f$가 $c$를 넘지 않습니다. $a$로는 $3 + 0 = 3$이 들어오고 $1 + 2 = 3$이 나갑니다. $b$로는 $2 + 1 = 3$이 들어오고 $0 + 3 = 3$이 나갑니다. 그러므로 $f$는 흐름입니다. 값은 $s$에서 재면 $3 + 2 = 5$이고, $t$에서 재면 $2 + 3 = 5$입니다.

영 흐름과 $\lambda = \frac{1}{2}$로 섞으면 모든 값이 반이 되어 $\frac{3}{2}, 1, \frac{1}{2}, 0, 1, \frac{3}{2}$이고, 이것도 흐름이며 값은 $\frac{5}{2}$입니다. 흐름의 값은 정수가 아니어도 됩니다.
:::

:::counterexample[갈림목에서 물이 사라지는 함수]
위의 네트워크에서 $f(b, t)$만 $3$에서 $2$로 바꾸면 용량 조건은 그대로 성립합니다. 그러나 $b$로 $3$이 들어오는데 $2$만 나가므로 흐름이 아닙니다. 이 함수를 $g$라 하면 $s$에서는 $5$가 나가고 $t$에는 $4$만 들어옵니다. 그래도 (1)의 첫 등식은 흐름이 아닌 함수에서도 성립합니다. 순유출은 $s$에서 $5$, $a$에서 $0$, $b$에서 $-1$, $t$에서 $-4$이고 모두 더하면 $0$입니다.
:::

:::counterexample[값이 음수인 흐름]
$V = \{s, a, t\}$이고 $c(t, a) = c(a, s) = 1$, 나머지 용량이 $0$이라 합시다. 두 화살표에서 $f = 1$이면 $a$에 $1$이 들어오고 $1$이 나가므로 흐름입니다. 이 흐름의 값은 $0 - 1 = -1$입니다. 이 네트워크에서는 영 흐름이 더 큰 값을 가집니다.
:::

## 확인 질문

:::check[$V = \{s, t\}$인 네트워크에서는 어떤 함수가 흐름인가요?]
$0 \le f(s, t) \le c(s, t)$, $0 \le f(t, s) \le c(t, s)$이고 $f(s, s) = f(t, t) = 0$인 함수 모두입니다. 보존을 따질 꼭짓점이 없습니다. 값은 $f(s, t) - f(t, s)$이고, 가장 큰 값은 $f(s, t) = c(s, t)$, $f(t, s) = 0$일 때의 $c(s, t)$입니다.
:::

:::check[두 흐름의 합 $f + g$도 늘 흐름인가요?]
아닙니다. 보존은 성립하지만 용량을 넘을 수 있습니다. 위의 첫 예의 $f$에서 $f + f$는 $(s, a)$에서 $6$이고 용량은 $4$입니다. 섞기 $\lambda f + (1 - \lambda) g$는 두 수의 사이의 값이므로 용량을 넘지 않습니다.
:::
