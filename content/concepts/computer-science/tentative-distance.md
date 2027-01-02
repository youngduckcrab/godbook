---
title: 잠정 거리와 완화
title_en: Tentative Distances and Relaxation
aliases: [변 완화, 완화, 잠정 무게, 줄일 수 있는 화살표, 포드의 방법, relaxation, relaxing an edge, tense edge, tentative distance]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "05C12"]
level: undergrad
summary: 지금까지 찾은 걸음의 무게를 꼭짓점마다 적어 두고, 화살표 하나로 더 줄일 수 있으면 고쳐 적는 일을 완화라 한다. 더 줄일 화살표가 없으면 적힌 수가 최단 무게이다. 음수 순환에 도달할 수 없으면 어떤 차례로 완화해도 언젠가 그렇게 되고, 도달할 수 있으면 끝나지 않는다.
requires: [codes-of-graphs-and-reachability, weighted-digraph-and-shortest-walks, number-of-elements-is-unique, number-of-functions, sum-over-a-finite-set, order-properties-of-reals, mathematical-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.3절 The Only SSSP Algorithm, p.276–278; 8장 Exercises 8(a), p.299, Exercises 10, p.300"
    checked: original
    note: "출처는 아직 만나지 못한 꼭짓점에 ∞ 를 적고, dist(u) + w(u→v) < dist(v) 인 화살표를 tense 라 부르며, 그것을 없애는 일을 relax 라 한다. p.277 은 (1)–(4)에 해당하는 네 주장을 증명의 실마리와 함께 적고 나머지 증명을 연습문제로 남긴다. 이 항목은 ∞ 대신 만난 꼭짓점의 집합 B 를 두고, 부모를 거슬러 가면 늘 시작점에 이른다는 것까지 모두 증명한다. 연습문제 8(a)는 시작점의 앞 꼭짓점 pred(s) 가 처음 상태 뒤에 바뀌면 시작점을 지나는 음수 순환이 있음을 보이라고 한다. 확인 질문 '완화를 하다 보니 $t(s)$가 음수가 되었습니다. 무엇을 알 수 있나요?'가 이것과 같은 발상이다. 연습문제 10 은 음수 순환이 없으면 완화가 O(2^V)번 이하임을 보이라고 하며, (3)의 (i)이 완화의 횟수를 단사인 걸음의 개수로 누르는 것에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이고 $w : E \to \mathbb{R}$이며 $s \in V$이다. 걸음 $\gamma$의 무게 $w(\gamma)$, 음수 순환, 최단 걸음, $\delta(s, v)$는 [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 것이다. $R$은 $s$에서 도달할 수 있는 꼭짓점 전체의 집합이다.

**잠정 거리.** $s \in B \subseteq V$이고 $t : B \to \mathbb{R}$, $p : B - \{s\} \to B$가 함수일 때 $(B, t, p)$를 $s$에서의 **잠정 거리**(tentative distance)라 한다. $B$는 지금까지 만난 꼭짓점, $t(v)$는 지금까지 찾은 걸음의 무게, $p(v)$는 그 걸음에서 $v$의 바로 앞 꼭짓점이라는 뜻으로 쓴다. 처음 잠정 거리는 $B = \{s\}$, $t(s) = 0$이고 $p$는 정의역이 공집합인 것이다.

**완화.** 화살표 $(u, v) \in E$는 $u \in B$이고, $v \notin B$이거나 $t(u) + w(u, v) < t(v)$일 때 **줄일 수 있다**고 한다. 줄일 수 있는 $(u, v)$를 **완화한다**(relax)는 것은 $v$를 $B$에 넣고(이미 있으면 그대로) $t(v)$를 $t(u) + w(u, v)$로, $v \ne s$이면 $p(v)$를 $u$로 고쳐 적는 것이다. 나머지는 그대로 둔다. 처음 잠정 거리에서 줄일 수 있는 화살표를 완화하는 일을 $0$번 이상 되풀이해 얻는 것을 **얻을 수 있는** 잠정 거리라 한다.

다음이 성립한다.

1. (적힌 수는 걸음의 무게) $(B, t, p)$가 얻을 수 있는 잠정 거리이면 $B \subseteq R$이고 $t(s) \le 0$이며, $v \in B$마다 $s$에서 $v$로 가는 무게가 $t(v)$인 걸음이 있다. 따라서 $\delta(s, v)$가 정해지면 $\delta(s, v) \le t(v)$이다.
2. (끝났는지 알아보기) $(B, t, p)$가 얻을 수 있는 잠정 거리라 하자. 줄일 수 있는 화살표가 없는 것은 정확히 다음 셋이 모두 성립할 때이다: $s$에서 도달할 수 있는 음수 순환이 없다; $B = R$이다; 모든 $v \in R$에서 $t(v) = \delta(s, v)$이다.
3. (언젠가 끝나는가)
   - (i) $s$에서 도달할 수 있는 음수 순환이 없다고 하자. 얻을 수 있는 잠정 거리 $(B, t, p)$에서 늘 $t(s) = 0$이고, $v \in B$마다 $s$에서 $v$로 가는 무게가 $t(v)$인 **단사인** 걸음이 있다. $s$에서 시작하는 단사인 걸음의 개수를 $M$이라 하면, 어떤 차례로 완화하든 완화는 $M - 1$번을 넘지 않는다. 따라서 줄일 수 있는 화살표가 있는 동안 아무 것이나 완화하면 $t$가 $\delta(s, \cdot)$가 되어 끝난다.
   - (ii) $s$에서 도달할 수 있는 음수 순환이 있으면, 얻을 수 있는 모든 잠정 거리에 줄일 수 있는 화살표가 있다.
4. (거슬러 가기) $s$에서 도달할 수 있는 음수 순환이 없고 $(B, t, p)$가 얻을 수 있는 잠정 거리라 하자.
   - (i) $v \in B$이고 $v \ne s$이면 $(p(v), v) \in E$이고 $t(p(v)) + w(p(v), v) \le t(v)$이다.
   - (ii) $v \in B$이면 $v, p(v), p(p(v)), \dots$는 $|B| - 1$번 안에 $s$에 이른다. 이것을 거꾸로 적으면 $s$에서 $v$로 가는 단사인 걸음 $\gamma_v$이고 $w(\gamma_v) \le t(v)$이다.
   - (iii) $t(v) = \delta(s, v)$이면 $\gamma_v$는 최단 걸음이다. 이때 $v \ne s$이면 $t(p(v)) = \delta(s, p(v))$이고 $\delta(s, v) = \delta(s, p(v)) + w(p(v), v)$이다.
:::

:::english
Let $D = (V, E)$ be a directed graph, $w : E \to \mathbb{R}$, and $s \in V$. The weight $w(\gamma)$ of a walk $\gamma$, negative cycles, shortest walks and $\delta(s, v)$ are those of "weighted directed graphs and shortest walks". Let $R$ be the set of all vertices reachable from $s$.

**Tentative distances.** If $s \in B \subseteq V$ and $t : B \to \mathbb{R}$, $p : B - \{s\} \to B$ are functions, then $(B, t, p)$ is called a **tentative distance** from $s$. Here $B$ is meant as the set of vertices met so far, $t(v)$ as the weight of the walk found so far, and $p(v)$ as the vertex just before $v$ on that walk. The initial tentative distance has $B = \{s\}$, $t(s) = 0$, and $p$ with empty domain.

**Relaxation.** An arc $(u, v) \in E$ is said to be **reducible** if $u \in B$ and either $v \notin B$ or $t(u) + w(u, v) < t(v)$. To **relax** a reducible arc $(u, v)$ is to put $v$ into $B$ (if it is not there already), to replace $t(v)$ by $t(u) + w(u, v)$ and, if $v \ne s$, to replace $p(v)$ by $u$. Everything else is left unchanged. A tentative distance obtained from the initial one by relaxing reducible arcs zero or more times is called **obtainable**.

The following hold.

1. (The recorded numbers are weights of walks) If $(B, t, p)$ is an obtainable tentative distance, then $B \subseteq R$, $t(s) \le 0$, and for each $v \in B$ there is a walk from $s$ to $v$ of weight $t(v)$. Hence $\delta(s, v) \le t(v)$ whenever $\delta(s, v)$ is defined.
2. (Recognizing the end) Let $(B, t, p)$ be an obtainable tentative distance. There is no reducible arc if and only if all three of the following hold: no negative cycle is reachable from $s$; $B = R$; $t(v) = \delta(s, v)$ for all $v \in R$.
3. (Does it end?)
   - (i) Suppose that no negative cycle is reachable from $s$. For every obtainable tentative distance $(B, t, p)$ we have $t(s) = 0$, and for each $v \in B$ there is an **injective** walk from $s$ to $v$ of weight $t(v)$. If $M$ is the number of injective walks starting at $s$, then, in whatever order arcs are relaxed, there are at most $M - 1$ relaxations. Hence relaxing any reducible arc as long as there is one ends with $t$ equal to $\delta(s, \cdot)$.
   - (ii) If a negative cycle is reachable from $s$, every obtainable tentative distance has a reducible arc.
4. (Going back) Suppose that no negative cycle is reachable from $s$ and that $(B, t, p)$ is an obtainable tentative distance.
   - (i) If $v \in B$ and $v \ne s$, then $(p(v), v) \in E$ and $t(p(v)) + w(p(v), v) \le t(v)$.
   - (ii) If $v \in B$, then $v, p(v), p(p(v)), \dots$ arrives at $s$ within $|B| - 1$ steps. Written backwards, this is an injective walk $\gamma_v$ from $s$ to $v$, and $w(\gamma_v) \le t(v)$.
   - (iii) If $t(v) = \delta(s, v)$, then $\gamma_v$ is a shortest walk. In this case, if $v \ne s$, then $t(p(v)) = \delta(s, p(v))$ and $\delta(s, v) = \delta(s, p(v)) + w(p(v), v)$.
:::

## 직관

여행자가 수첩에 도시마다 "여기까지 오는 데 든 가장 적은 비용"을 적습니다. 처음에는 출발지에 $0$만 적혀 있습니다. 도시 $u$에서 $v$로 가는 길을 살펴보다가, $u$에 적힌 수에 그 길의 비용을 더한 것이 $v$에 적힌 수보다 작으면 $v$의 수를 고치고 "직전 도시는 $u$"라고 적습니다. 이 한 번의 고침이 완화입니다. 적힌 수는 늘 실제로 다녀올 수 있는 길의 비용이므로 참값보다 작아지는 일은 없습니다. 고칠수록 위에서 참값으로 내려갑니다.

언제 그만두어도 될까요? 고칠 곳이 하나도 없을 때입니다. (2)는 길 하나하나를 보아 고칠 데가 없으면, 길을 여럿 이은 어떤 여행도 적힌 수보다 싸지 않다고 말합니다. 가까운 곳만 살펴보고 전체의 답을 확인하는 셈입니다.

수첩에는 잠깐 어긋나는 곳이 생길 수 있습니다. $v$의 수가 고쳐지면 $v$를 거쳐 가던 도시의 수는 낡은 것이 됩니다. 그래서 직전 도시를 거슬러 간 길의 비용은 적힌 수보다 작을 수 있습니다. (4)의 (ii)의 부등호가 그것이고, 다 고치고 나면 등호가 됩니다.

이 항목은 어떤 화살표를 먼저 완화할지 정하지 않습니다. 차례를 어떻게 잡느냐에 따라 일의 양이 크게 달라지고, 뒤의 세 항목 [[dijkstra-algorithm|데이크스트라의 알고리즘]], [[bellman-ford-algorithm|벨만–포드 알고리즘]], [[shortest-walks-in-an-acyclic-digraph|비순환 유향그래프의 최단 걸음과 최장 걸음]]이 저마다 좋은 차례를 고릅니다.

## 증명

:::idea
줄일 수 있는 화살표가 없으면 모든 화살표에서 $t(v) \le t(u) + w(u, v)$이고, 이것을 걸음을 따라 더하면 어떤 걸음도 $t$보다 가볍지 않다. 완화할 때 순환이 생긴다면 그 순환의 무게는 음수이다.
:::

:::hint
(3)의 (i)에서는 $t(v)$를 준 걸음 $P_v$를 함께 기억하라. $P_u$가 이미 $v$를 지나는데 $(u, v)$를 줄일 수 있다면, $v$에서 $u$를 거쳐 $v$로 돌아오는 닫힌 걸음의 무게는 얼마인가?
:::

:::hint
(4)의 (ii)도 같다. 새로 적은 $p(v) = u$ 때문에 거슬러 가기가 제자리를 돌게 되었다면 $u$에서 $v$로 거슬러 가는 길이 이미 있었다는 뜻이다.
:::

:::proof
[[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 번호는 "SW"를 붙여 인용한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)–(3)을 쓴다. 완화하면 $t(v)$ 하나만 바뀌고, $v \in B$였다면 $t(v)$는 작아진다. 아래의 귀납법은 모두 완화한 횟수에 대한 [[mathematical-induction|귀납법]]이다.

**(1)** 처음에는 길이 $0$인 걸음이 있고 $t(s) = 0$이다. $(u, v)$를 완화하면, $u \in B$로 가는 무게가 $t(u)$인 걸음에 화살표 $(u, v)$를 이은 것이 $v$로 가는 무게가 $t(u) + w(u, v)$인 걸음이다(SW (1)의 (i)). 따라서 $v \in R$이다. 나머지 꼭짓점에서는 바뀌는 것이 없고, $t(s)$는 바뀌더라도 작아지므로 $t(s) \le 0$이다.

**(2)** 줄일 수 있는 화살표가 없다고 하자. $\gamma$가 $s$에서 $v$로 가는 길이 $k$인 걸음이면 $0 \le i \le k$인 $i$마다 $\gamma(i) \in B$이고 $t(\gamma(i))$는 $\gamma(0), \dots, \gamma(i)$의 무게 이하임을 $i$에 대한 귀납법으로 보인다. $i = 0$이면 $s \in B$이고 $t(s) \le 0$이다. $i$에서 참이고 $i < k$라 하자. $(\gamma(i), \gamma(i+1))$은 줄일 수 없고 $\gamma(i) \in B$이므로 $\gamma(i+1) \in B$이고
$$
\begin{aligned}
&t(\gamma(i+1)) \\
&\quad \le t(\gamma(i)) + w(\gamma(i), \gamma(i+1))
\end{aligned}
$$
이다. 귀납 가정을 쓰면 $i + 1$에서도 참이다. $i = k$에서 $v \in B$이고 $t(v) \le w(\gamma)$이다. 따라서 $R \subseteq B$이고 (1)과 함께 $B = R$이다. 또 (1)에 의해 $t(v)$는 어떤 걸음의 무게이므로 $s$에서 $v$로 가는 걸음의 무게의 최솟값, 곧 $\delta(s, v)$이다. 모든 $v \in R$에서 $\delta(s, v)$가 정해졌으므로 SW (3)에 의해 $s$에서 도달할 수 있는 음수 순환이 없다.

거꾸로 세 조건이 성립하고 $u \in B$, $(u, v) \in E$라 하자. $v \in R = B$이고 SW (5)에 의해 $t(v) \le t(u) + w(u, v)$이므로 $(u, v)$는 줄일 수 없다.

**(3)** (ii)는 (2)에서 나온다. (i)을 보이자. 얻을 수 있는 잠정 거리마다 $v \in B$에 단사인 걸음 $P_v$를 정하되 다음이 성립하게 한다.

- (가) $P_v$는 $s$에서 $v$로 가는 단사인 걸음이고 무게는 $t(v)$이며, $B$의 꼭짓점만 지난다.
- (나) $P_v$가 지나는 꼭짓점 $x$마다, $P_v$의 시작부터 $x$까지의 무게는 $t(x)$ 이상이다.

처음에는 $P_s$를 길이 $0$인 걸음으로 둔다. 두 조건이 성립하는 상태에서 $(u, v)$를 완화한다고 하자. 먼저 $P_u$가 $v$를 지나지 않음을 보인다. 지난다면 $v \in B$이고, $P_u$의 시작부터 $v$까지의 무게를 $b$라 하면 (나)에 의해 $b \ge t(v) > t(u) + w(u, v)$이다. $P_u$의 $v$부터 $u$까지의 토막에 $(u, v)$를 이은 것은 길이가 $1$ 이상인 닫힌 걸음이고 무게는
$$
(t(u) - b) + w(u, v) < 0
$$
이다. 이 걸음의 꼭짓점은 모두 $R$에 속하므로 SW (1)의 (iii)에 의해 $s$에서 도달할 수 있는 음수 순환이 있게 되어 가정에 어긋난다. ($u = v$인 경우도 들어 있다. 이때 토막의 길이는 $0$이다.)

$P_u$는 $s$를 지나므로 $v \ne s$이다. 따라서 $s$의 값은 바뀌지 않고 늘 $t(s) = 0$이다. 새 $P_v$를 $P_u$에 $(u, v)$를 이은 것으로 두고 나머지는 그대로 둔다. 새 $P_v$는 단사이고 무게는 새 $t(v)$이며 새 $B$의 꼭짓점만 지난다. (나)를 보자. 새 $P_v$의 $v$가 아닌 꼭짓점까지의 무게는 $P_u$에서와 같고 그 $t$도 그대로이다. $v$까지의 무게는 새 $t(v)$와 같다. 다른 $P_y$가 $v$를 지나면 $v \in B$였고, 거기까지의 무게는 옛 $t(v)$ 이상이므로 더 작은 새 $t(v)$ 이상이다.

횟수를 세자. 단사인 걸음의 길이는 $|V| - 1$ 이하이므로(원소가 $k + 1$개인 집합에서 $V$로의 단사가 있으면 [[number-of-elements-is-unique|원소의 개수]]의 3에 의해 $k + 1 \le |V|$이다) [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $M$은 유한하다. $v \ne s$인 꼭짓점 $v$로 가는 화살표를 완화할 때마다 $t(v)$는 처음 정해지거나 작아지고, 그 값은 모두 $s$에서 $v$로 가는 단사인 걸음의 무게이다. 그래서 $v$의 값을 적는 횟수는 그런 걸음의 개수 이하이다. $v \ne s$인 모든 $v$에 걸쳐 더하면 $s$에서 시작하는 단사인 걸음 가운데 길이 $0$인 것을 뺀 개수 $M - 1$ 이하이다. 더 완화할 수 없게 되면 (2)에 의해 $t(v) = \delta(s, v)$이다.

**(4)** (3)의 증명에서 $s$의 값은 바뀌지 않고, 완화되는 $(u, v)$에서 $u \ne v$이다.

(i) $(u, v)$를 완화한 직후 $p(v) = u$이고 $t(v) = t(u) + w(u, v)$이므로 $v$에서는 등호가 성립한다. $p(y) = v$인 $y$에서는 왼쪽의 $t(v)$만 작아지므로 부등식이 남는다. 나머지에서는 바뀌는 것이 없다.

(ii) $B$의 모든 꼭짓점에서 $p$를 따라가면 $s$에 이른다는 것이 완화한 뒤에도 남음을 보인다. $(u, v)$를 완화한 뒤 $x$에서 새 $p$를 따라간다고 하자. 도중에 $v$를 만나지 않으면 완화하기 전과 같으므로 $s$에 이른다. $v$를 만나면 다음은 $u$이고, $u$에서 옛 $p$를 따라가면 $s$에 이른다. 그 길이 $v$를 지나지 않으면 새 $p$로도 같은 길이므로 $s$에 이른다. 지난다고 하자. 그러면 $v \in B$였고, 옛 $p$로 $u = y_0$, $y_1 = p(y_0)$, …, $y_m = v$ ($m \ge 1$)이다. 완화하기 전의 (i)을 $y_0, \dots, y_{m-1}$에서 더하면
$$
t(v) + w(y_m, y_{m-1}, \dots, y_0) \le t(u)
$$
이다. $t(u) + w(u, v) < t(v)$와 더하면, $v = y_m, \dots, y_0 = u, v$인 닫힌 걸음의 무게가 음수이다. (1)에 의해 이 꼭짓점들은 $R$에 속하므로 SW (1)의 (iii)에 의해 가정에 어긋난다.

$s$에 이르기 전에 같은 꼭짓점이 두 번 나오면 그 사이를 끝없이 되풀이하게 되어 $s$에 이르지 못한다. 따라서 나오는 꼭짓점은 서로 다르고 $|B| - 1$번 안에 $s$에 이르며, 거꾸로 적은 $\gamma_v$는 (i)에 의해 $D$의 단사인 걸음이다. (i)을 이 걸음을 따라 더하면 $t(s) + w(\gamma_v) \le t(v)$이고 $t(s) = 0$이다.

(iii) $\delta(s, v) \le w(\gamma_v) \le t(v) = \delta(s, v)$이므로 $\gamma_v$는 최단 걸음이다. $v \ne s$이면 (1), (i), SW (5)에 의해
$$
\begin{aligned}
\delta(s, v) &\le \delta(s, p(v)) + w(p(v), v) \\
&\le t(p(v)) + w(p(v), v) \\
&\le t(v) = \delta(s, v)
\end{aligned}
$$
이므로 모두 등호이다.
:::

## 예시와 반례

:::example[손으로 완화하기]
$V = \{1, 2, 3, 4\}$이고 무게가 $(1, 2) : 4$, $(1, 3) : 5$, $(3, 2) : -3$, $(2, 4) : 2$, $(4, 3) : 2$이며 $s = 1$이라 합시다. 줄일 수 있는 화살표를 아무 것이나 골라 완화합니다. 칸에는 $t(v)$를 적고 아직 만나지 않은 꼭짓점은 비워 둡니다.

| 완화한 것 | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| 처음 | $0$ | | | |
| $(1, 2)$ | $0$ | $4$ | | |
| $(2, 4)$ | $0$ | $4$ | | $6$ |
| $(1, 3)$ | $0$ | $4$ | $5$ | $6$ |
| $(3, 2)$ | $0$ | $2$ | $5$ | $6$ |
| $(2, 4)$ | $0$ | $2$ | $5$ | $4$ |

마지막 줄에서 다섯 화살표를 모두 살펴봅시다. $0 + 4 \ge 2$, $0 + 5 \ge 5$, $5 - 3 \ge 2$, $2 + 2 \ge 4$, $4 + 2 \ge 5$이므로 줄일 수 있는 것이 없습니다. (2)에 의해 마지막 줄이 $\delta(1, v)$이고, 음수 순환이 없다는 것도 함께 확인되었습니다.

$(3, 2)$를 완화한 직후를 봅시다. $p(4) = 2$, $p(2) = 3$, $p(3) = 1$이므로 $4$에서 거슬러 가면 걸음 $1, 3, 2, 4$가 나오고 그 무게는 $5 - 3 + 2 = 4$입니다. 그때 적힌 $t(4)$는 아직 $6$입니다. (4)의 (ii)에서 부등호가 참으로 필요한 순간입니다.

$1$에서 시작하는 단사인 걸음은 길이 $0$인 것까지 $7$개이므로 (3)의 (i)이 준 상한은 $6$번이고, 여기서는 $5$번 완화했습니다.
:::

:::example[음수 순환이 있을 때 끝나지 않는 완화]
위에서 $(4, 3)$의 무게를 $0$으로 바꾸면 순환 $3, 2, 4, 3$의 무게가 $-1$입니다. 표의 마지막 줄에서 $4 + 0 < 5$이므로 $(4, 3)$을 줄일 수 있습니다. 완화하면 $t(3) = 4$이고, 이어서 $t(2) = 1$, $t(4) = 3$, $t(3) = 3$, …으로 순환을 돌 때마다 모두 $1$씩 줄어듭니다. 이때 $p(3) = 4$, $p(4) = 2$, $p(2) = 3$이므로 거슬러 가도 $1$에 이르지 못합니다. (4)에서 음수 순환이 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[값이 같을 때도 고쳐 적으면 거슬러 가기가 제자리를 돌 수 있다]
줄일 수 있다는 정의의 부등호 $<$를 $\le$로 바꿔 봅시다. 무게가 $(1, 2) : 1$, $(2, 3) : 0$, $(3, 2) : 0$이면 $(1, 2)$와 $(2, 3)$을 완화한 뒤 $t(2) = t(3) = 1$이고 $p(3) = 2$입니다. 바꾼 규칙으로는 $t(3) + 0 \le t(2)$이므로 $p(2) = 3$으로 고쳐 적을 수 있습니다. 그러면 $2$와 $3$이 서로를 가리키고 $1$에 이르지 못합니다. $t$의 값은 맞는데 길을 잃은 것입니다.
:::

## 확인 질문

:::check[완화를 하다 보니 $t(s)$가 음수가 되었습니다. 무엇을 알 수 있나요?]
$s$에서 도달할 수 있는 음수 순환이 있습니다. 없다면 (3)의 (i)에 의해 늘 $t(s) = 0$이기 때문입니다. 더 바로 보면, (1)에 의해 $s$에서 $s$로 가는 무게가 음수인 닫힌 걸음이 있습니다.
:::

:::check[줄일 수 있는 화살표가 아직 있으면 어떤 $v$에서든 $t(v) > \delta(s, v)$인가요?]
아닙니다. 어떤 $v$에서는 이미 맞을 수 있습니다. 첫 예시의 셋째 완화 뒤에 $(3, 2)$를 줄일 수 있지만 $t(1) = 0$과 $t(3) = 5$는 이미 최단 무게입니다. 음수 순환에 도달할 수 없을 때 (2)가 말하는 것은, 줄일 수 있는 화살표가 있으면 아직 만나지 못했거나 $t(v) > \delta(s, v)$인 $v \in R$가 적어도 하나 있다는 것입니다.
:::
