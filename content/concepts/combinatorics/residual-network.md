---
title: 남은 용량과 늘리는 경로
title_en: Residual Capacities and Augmenting Paths
aliases: [잔여 용량, 잔여 네트워크, 잔여 그래프, 증가 경로 (흐름), 흐름 늘리기, residual capacity, residual graph, residual network, augmenting path, augmentation]
kind: theorem
field: combinatorics
msc: ["05C21", "90B10", "90C35"]
level: undergrad
summary: 흐름이 있을 때 두 꼭짓점 사이에 더 보낼 수 있는 양은 비어 있는 용량에 반대쪽으로 흐르던 것을 물릴 수 있는 양을 더한 것이다. 이 남은 용량이 양수인 쌍만 따라 원천에서 도착점으로 가는 경로가 있으면, 그 경로의 가장 작은 남은 용량만큼 흐름의 값을 늘릴 수 있다.
requires: [flow-network, codes-of-graphs-and-reachability, sum-over-a-finite-set, maximum-of-finite-set, image-of-finite-set, order-properties-of-reals, even-and-odd]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "10.3절 The Maxflow-Mincut Theorem, p.331–333; 10장 Exercises 4, p.344–345"
    checked: original
    note: "출처는 두 꼭짓점 사이에 화살표가 많아야 한 방향으로만 있다고 가정하고(그렇지 않으면 화살표의 가운데에 꼭짓점을 넣어 그렇게 만든다) 남은 용량을 경우로 나누어 적는다. 이 항목은 양쪽 화살표를 그대로 두고 식 하나로 적는다. 그래서 늘릴 때 반대쪽 흐름을 먼저 줄이고 모자란 만큼 앞으로 보낸다. 한쪽에만 화살표가 있으면 출처의 늘리기와 같다. 연습문제 4 는 마주 보는 두 화살표의 용량을 작은 쪽만큼 줄여 한 방향만 남기는 방법을 다룬다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Augmenting Paths, source/s_networkflow_augmenting.ptx:2–72 (명제 45–57)"
    checked: original
    note: "출처는 비어 있는 용량을 쓰는 앞으로 가는 변과 흐름을 줄이는 뒤로 가는 변을 섞은 꼭짓점의 열을 늘리는 경로라 하고, 늘린 결과가 흐름이라는 명제의 증명은 연습문제로 둔다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "9.5절 Graph Optimization, 소절 Networks and the Maximum Flow Problem, 정의 Flow Augmenting Path 와 예 Augmenting City Water Flow, src/S95.xml:275–287; 알고리즘 The Ford and Fulkerson Algorithm, src/S95.xml:290–320; 예 A flow augmenting path going against the flow, src/S95.xml:353–375"
    checked: original
    note: "앞으로 가는 변과 거꾸로 가는 변을 섞은 경로로 적는다. 예시 '두 번 늘려 최대 흐름에 이르기'의 첫째 늘리기는 화살표를 거꾸로 지나는 경로로 늘리는 353–375행의 예와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$(V, s, t, c)$가 [[flow-network|흐름 네트워크]]이고 $f$가 그 흐름이라 하자. 걸음, 그 길이, 도달할 수 있다는 것은 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다.

**남은 용량.** $u, v \in V$에 대하여
$$
r_f(u, v) = c(u, v) - f(u, v) + f(v, u)
$$
를 $f$에서 $u$에서 $v$로 가는 **남은 용량**(residual capacity)이라 한다. 유향그래프 $D_f = (V, \{(u, v) : r_f(u, v) > 0\})$를 $f$의 **잔여 그래프**(residual graph)라 한다.

**늘리는 경로.** $D_f$에서 $s$에서 $t$로 가는 단사인 걸음 $\gamma$를 $f$의 **늘리는 경로**(augmenting path)라 한다. 그 길이를 $k$라 하면 $s \ne t$이므로 $k \ge 1$이다. $1 \le i \le k$인 $i$에 대한 쌍 $(\gamma(i - 1), \gamma(i))$를 $\gamma$의 화살표라 하고, 그 남은 용량 가운데 가장 작은 것을 $\eta$라 한다. $\eta > 0$이다.

**늘리기.** $f$를 $\gamma$를 따라 **늘린다**(augment)는 것은 $\gamma$의 화살표 $(u, v)$마다 $m = \min\{\eta, f(v, u)\}$로 두고 $f(v, u)$를 $m$만큼 줄이고 $f(u, v)$를 $\eta - m$만큼 늘리는 것이다. 다른 쌍의 값은 그대로 둔다. 이렇게 얻은 함수를 $f'$이라 한다.

다음이 성립한다.

1. (남은 용량의 성질) 모든 $u, v \in V$에서 $r_f(u, v) \ge 0$이고 $r_f(v, v) = 0$이다. $r_f(u, v) = 0$인 것은 정확히 $f(u, v) = c(u, v)$이고 $f(v, u) = 0$일 때이다. $r_f(u, v) > 0$이면 $c(u, v) > 0$이거나 $c(v, u) > 0$이다.
2. (늘리면 흐름이다) $f'$은 하나로 정해지는 흐름이고 $\operatorname{val}(f') = \operatorname{val}(f) + \eta$이다.
3. (남은 용량의 변화) $(u, v)$가 $\gamma$의 화살표이면
   $$
   \begin{aligned}
   r_{f'}(u, v) &= r_f(u, v) - \eta, \\
   r_{f'}(v, u) &= r_f(v, u) + \eta
   \end{aligned}
   $$
   이고, $(u, v)$도 $(v, u)$도 $\gamma$의 화살표가 아니면 $r_{f'}(u, v) = r_f(u, v)$이다. 따라서
   - (i) $D_f$의 화살표인데 $D_{f'}$의 화살표가 아닌 것은 정확히 $r_f(u, v) = \eta$인 $\gamma$의 화살표 $(u, v)$이고, 하나 이상 있다.
   - (ii) $(u, v)$가 $D_{f'}$의 화살표인데 $D_f$의 화살표가 아니면 $(v, u)$는 $\gamma$의 화살표이다.
4. (정숫값) $q \ge 1$이 정수이고 모든 $u, v$에서 $q\,c(u, v)$와 $q f(u, v)$가 정수이면, $q\eta$는 $1$ 이상인 정수이고 모든 $q f'(u, v)$도 정수이다. 특히 용량과 흐름의 값들이 정수이면 늘린 뒤에도 정수이다.
:::

:::english
Let $(V, s, t, c)$ be a flow network and let $f$ be a flow in it. Walks, their lengths and reachability are as in "codes of graphs and the reachability problem".

**Residual capacities.** For $u, v \in V$, the number
$$
r_f(u, v) = c(u, v) - f(u, v) + f(v, u)
$$
is called the **residual capacity** from $u$ to $v$ for $f$. The directed graph $D_f = (V, \{(u, v) : r_f(u, v) > 0\})$ is called the **residual graph** of $f$.

**Augmenting paths.** An injective walk $\gamma$ from $s$ to $t$ in $D_f$ is called an **augmenting path** for $f$. If its length is $k$, then $k \ge 1$ since $s \ne t$. The pairs $(\gamma(i - 1), \gamma(i))$ for $1 \le i \le k$ are called the arcs of $\gamma$, and the smallest of their residual capacities is denoted by $\eta$. We have $\eta > 0$.

**Augmentation.** To **augment** $f$ along $\gamma$ is to do the following for every arc $(u, v)$ of $\gamma$: put $m = \min\{\eta, f(v, u)\}$, decrease $f(v, u)$ by $m$ and increase $f(u, v)$ by $\eta - m$. The values on other pairs are unchanged. The resulting function is denoted by $f'$.

The following hold.

1. (Properties of residual capacities) For all $u, v \in V$ we have $r_f(u, v) \ge 0$ and $r_f(v, v) = 0$. We have $r_f(u, v) = 0$ if and only if $f(u, v) = c(u, v)$ and $f(v, u) = 0$. If $r_f(u, v) > 0$, then $c(u, v) > 0$ or $c(v, u) > 0$.
2. (Augmenting gives a flow) $f'$ is a uniquely determined flow, and $\operatorname{val}(f') = \operatorname{val}(f) + \eta$.
3. (Change of residual capacities) If $(u, v)$ is an arc of $\gamma$, then
   $$
   \begin{aligned}
   r_{f'}(u, v) &= r_f(u, v) - \eta, \\
   r_{f'}(v, u) &= r_f(v, u) + \eta,
   \end{aligned}
   $$
   and if neither $(u, v)$ nor $(v, u)$ is an arc of $\gamma$, then $r_{f'}(u, v) = r_f(u, v)$. Hence
   - (i) the arcs of $D_f$ that are not arcs of $D_{f'}$ are exactly the arcs $(u, v)$ of $\gamma$ with $r_f(u, v) = \eta$, and there is at least one;
   - (ii) if $(u, v)$ is an arc of $D_{f'}$ but not of $D_f$, then $(v, u)$ is an arc of $\gamma$.
4. (Integrality) If $q \ge 1$ is an integer and $q\,c(u, v)$ and $q f(u, v)$ are integers for all $u, v$, then $q\eta$ is an integer at least $1$ and all $q f'(u, v)$ are integers. In particular, if the capacities and the values of the flow are integers, they remain integers after augmentation.
:::

## 직관

관 $(u, v)$의 용량이 $2$인데 지금 $1$이 흐르고 있다면 $u$에서 $v$로 $1$을 더 보낼 수 있습니다. 반대로 $v$에서 $u$로도 $1$을 보낼 수 있습니다. 반대쪽 관이 없어도 됩니다. $u$에서 $v$로 가던 $1$을 보내지 않으면, $v$에는 $1$이 모자라고 $u$에는 $1$이 남아 $v$에서 $u$로 $1$을 보낸 것과 결과가 같기 때문입니다. 남은 용량은 이 두 가지, 비어 있는 자리 $c(u, v) - f(u, v)$와 물릴 수 있는 양 $f(v, u)$를 더한 것입니다.

이미 보낸 것을 물릴 수 있다는 점이 중요합니다. 처음에 길을 잘못 골라도 나중에 고칠 수 있습니다. 늘리는 경로에 뒤로 가는 화살표가 들어 있으면, 그 자리에서는 앞서 보낸 것을 다른 쪽으로 돌리는 것입니다.

늘릴 때는 물리는 일부터 합니다. $\eta$가 반대쪽에 흐르던 양보다 크면 다 물리고 남은 만큼을 앞으로 보냅니다. 경로의 가운데 꼭짓점에서는 $\eta$가 들어오고 $\eta$가 나가는 것과 같으므로 보존이 깨지지 않습니다.

## 증명

:::idea
늘리기 전후의 차 $h = f' - f$를 본다. $\gamma$의 화살표 $(u, v)$에서는 $h(u, v) - h(v, u) = \eta$이고, $\gamma$와 상관없는 쌍에서는 $0$이다. 순유출과 남은 용량이 모두 이 차만으로 바뀐다.
:::

:::hint
$\gamma$가 단사이면 $(u, v)$와 $(v, u)$가 모두 $\gamma$의 화살표일 수 없다. 왜 그런가?
:::

:::hint
$\eta - m > 0$이면 $m = f(v, u)$이다. 이때 $\eta \le r_f(u, v)$를 풀어 써 보라.
:::

:::proof
실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. 화살표의 남은 용량 전체는 [[image-of-finite-set|유한집합의 상]]으로서 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값 $\eta$가 있고, 모두 양수이므로 (5)에 의해 $\eta > 0$이다.

**(1)** $c(u, v) - f(u, v) \ge 0$이고 $f(v, u) \ge 0$이므로 합은 $0$ 이상이고, 합이 $0$인 것은 정확히 둘 다 $0$일 때이다. $c(v, v) = 0$이므로 $f(v, v) = 0$이고 $r_f(v, v) = 0$이다. $c(u, v) = 0$이고 $c(v, u) = 0$이면 $f(u, v) = f(v, u) = 0$이므로 $r_f(u, v) = 0$이다.

**화살표는 겹치지 않는다.** $\gamma$가 단사이므로 $\gamma$의 화살표 $(u, v)$에서는 $u = \gamma(i - 1)$인 $i$가 하나뿐이고 $v = \gamma(i)$이다. $(v, u)$도 $\gamma$의 화살표라 하고 $v = \gamma(j - 1)$, $u = \gamma(j)$라 하자. 그러면 $j - 1 = i$이고 $j = i - 1$이므로 모순이다. 따라서 $f$의 값을 한 쌍에서 두 번 고치는 일이 없고, 늘리는 차례와 상관없이 $f'$이 하나로 정해진다.

**(2)** 용량 조건을 보자. $(u, v)$가 $\gamma$의 화살표이면 $0 \le m \le f(v, u)$이므로
$$
0 \le f'(v, u) = f(v, u) - m \le c(v, u)
$$
이다. $f'(u, v) = f(u, v) + (\eta - m)$이고 $\eta - m \ge 0$이다. $m = \eta$이면 $f'(u, v) = f(u, v)$이다. $m < \eta$이면 $m = f(v, u)$이고 $\eta \le r_f(u, v)$이므로
$$
\begin{aligned}
\eta - m &\le r_f(u, v) - f(v, u) \\
&= c(u, v) - f(u, v)
\end{aligned}
$$
이다. 어느 쪽이든 $0 \le f'(u, v) \le c(u, v)$이다.

$h = f' - f$라 하자. $\gamma$의 화살표 $(u, v)$에서 $h(u, v) - h(v, u) = (\eta - m) + m = \eta$이다. 따라서 모든 $u, v \in V$에서 $h(u, v) - h(v, u)$는 $(u, v)$가 $\gamma$의 화살표이면 $\eta$, $(v, u)$가 $\gamma$의 화살표이면 $-\eta$, 둘 다 아니면 $0$이다. 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{net}_{f'}(v) - \operatorname{net}_f(v) \\
&\quad = \sum_{u \in V} \bigl(h(v, u) - h(u, v)\bigr)
\end{aligned}
$$
이므로, 이 차는 $\eta$에 $v$에서 나가는 $\gamma$의 화살표의 개수를 곱한 것에서 $\eta$에 $v$로 들어오는 $\gamma$의 화살표의 개수를 곱한 것을 뺀 것이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii), (iii)과 (4)의 (iv)). $\gamma$가 지나지 않는 꼭짓점에는 둘 다 없다. $v = \gamma(i)$이면 $\gamma$가 단사이므로 나가는 것은 $i < k$일 때 하나이고 $i = k$이면 없으며, 들어오는 것은 $i > 0$일 때 하나이고 $i = 0$이면 없다. $k \ge 1$이므로 차는 $s = \gamma(0)$에서 $\eta$, $t = \gamma(k)$에서 $-\eta$, 그 밖의 꼭짓점에서 $0$이다. 따라서 $f'$은 보존을 만족하고 $\operatorname{val}(f') = \operatorname{val}(f) + \eta$이다.

**(3)** $r_{f'}(u, v) = r_f(u, v) - (h(u, v) - h(v, u))$이므로 세 등식은 위에서 구한 $h(u, v) - h(v, u)$의 값에서 나온다.

(i) $r_f(u, v) > 0$이고 $r_{f'}(u, v) = 0$이면 남은 용량이 줄었으므로 $(u, v)$는 $\gamma$의 화살표이고 $r_f(u, v) = \eta$이다. 거꾸로 $\gamma$의 화살표이고 $r_f(u, v) = \eta$이면 $D_f$의 화살표이고 $r_{f'}(u, v) = 0$이다. $\eta$는 최솟값이므로 그런 화살표가 있다.

(ii) $r_f(u, v) = 0$이고 $r_{f'}(u, v) > 0$이면 남은 용량이 늘었으므로 $(v, u)$가 $\gamma$의 화살표이다.

**(4)** [[even-and-odd|정수끼리 더하거나 뺀 것은 정수]]이므로 모든 $q\,r_f(u, v)$는 정수이다. $\eta$는 그 가운데 하나에서 얻은 것이므로 $q\eta$는 정수이고, 양수이므로 $1$ 이상이다. $m$은 $\eta$이거나 $f(v, u)$이므로 $qm$도 정수이고, $f'$의 값은 $f$의 값에서 $m$을 빼거나 $\eta - m$을 더한 것이므로 $q f'(u, v)$는 정수이다. 특히는 $q = 1$인 경우이다.
:::

## 예시와 반례

:::example[두 번 늘려 최대 흐름에 이르기]
$V = \{s, a, b, t\}$에서 용량과 흐름 $f$가 아래 표의 둘째, 셋째 세로줄과 같다고 합시다. 적지 않은 쌍의 용량은 $0$입니다. $f$의 값은 $5$입니다. 오른쪽 두 세로줄은 화살표 쪽의 남은 용량과 그 반대쪽의 남은 용량입니다.

| $(u, v)$ | $c$ | $f$ | $r_f(u, v)$ | $r_f(v, u)$ |
|---|---|---|---|---|
| $(s, a)$ | $4$ | $3$ | $1$ | $3$ |
| $(s, b)$ | $3$ | $2$ | $1$ | $2$ |
| $(a, b)$ | $2$ | $1$ | $1$ | $2$ |
| $(a, t)$ | $3$ | $2$ | $1$ | $2$ |
| $(b, t)$ | $5$ | $3$ | $2$ | $3$ |

$(b, a)$의 용량은 $1$이고 $f(b, a) = 0$입니다. 그래서 $r_f(b, a) = 1 - 0 + 1 = 2$입니다. 비어 있는 자리 $1$과 물릴 수 있는 $1$을 더한 것입니다.

$s, b, a, t$는 늘리는 경로이고 남은 용량은 $1, 2, 1$이므로 $\eta = 1$입니다. $(b, a)$에서는 $m = \min\{1, f(a, b)\} = 1$이므로 $f(a, b)$를 $1$ 줄이고 $f(b, a)$는 그대로 둡니다. 결과는 $(s, a)$에 $3$, $(s, b)$에 $3$, $(a, t)$에 $3$, $(b, t)$에 $3$이고 값은 $6$입니다.

이 흐름에서 $s, a, b, t$의 남은 용량은 $1, 2, 2$이므로 다시 $\eta = 1$만큼 늘릴 수 있습니다. 이번에는 물릴 것이 없어 $(a, b)$에 $1$을 새로 보냅니다. 값은 $7$이고, $s$에서 나가는 남은 용량은 모두 $0$이 됩니다.
:::

:::counterexample[단사가 아닌 걸음을 따라 늘리려 할 때]
용량이 $c(s, a) = c(a, b) = c(b, a) = c(a, t) = 1$이고 나머지가 $0$인 네트워크의 영 흐름에서 $s, a, b, a, t$는 $D_f$의 걸음이지만 단사가 아닙니다. 여기에 늘리기의 규칙을 차례로 쓰면 $(a, b)$에 $1$을 보냈다가 $(b, a)$를 볼 때 그 $1$을 물립니다. 물리는 양 $m$이 처음의 $f$에서 정해지지 않고 늘리는 도중의 값에 따라 달라집니다. 늘리는 경로를 단사로 정했으므로 이런 일이 없습니다. 이 네트워크에서는 가운데의 되돌이를 뺀 $s, a, t$를 쓰면 됩니다.
:::

## 확인 질문

:::check[$c(u, v) = 3$, $f(u, v) = 0$, $c(v, u) = 2$, $f(v, u) = 1$이고 $(u, v)$가 늘리는 경로의 화살표이며 $\eta = 3$이면 두 값은 어떻게 바뀌나요?]
$r_f(u, v) = 3 - 0 + 1 = 4$이므로 $\eta = 3$은 가능합니다. $m = \min\{3, 1\} = 1$이므로 $f(v, u)$는 $0$이 되고 $f(u, v)$는 $3 - 1 = 2$가 됩니다. 남은 용량은 $u$에서 $v$로 $3 - 2 + 0 = 1$이고, $4 - 3 = 1$과 맞습니다.
:::

:::check[$r_f(u, v) + r_f(v, u)$는 흐름에 따라 달라지나요?]
달라지지 않습니다. 더하면 $f$의 항이 모두 지워져 $c(u, v) + c(v, u)$입니다. 한쪽으로 더 보내면 그만큼 반대쪽으로 물릴 수 있는 양이 늘어납니다.
:::
