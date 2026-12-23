---
title: 회로망의 최대 원리와 유일성
title_en: Maximum Principle and Uniqueness on a Network
aliases: [회로망의 최대 원리, 이산 최대 원리, 회로망의 비교 원리, discrete maximum principle, uniqueness principle on a network, comparison principle on a network]
kind: theorem
field: probability
msc: ["31C20", "60J45"]
level: undergrad
summary: 연결 회로망에서 유한하고 전체가 아닌 집합에서 조화인 함수의 값은 바깥 이웃에서의 최솟값과 최댓값 사이에 있고, 바깥 이웃에서의 값이 함수를 하나로 정하며, 바깥 이웃에서 더 작은 함수는 안에서도 더 작다는 것을 증명한다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, harmonic-function-on-a-network, function, set-operations, image-of-finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.5 Harmonic functions in one dimension; the Uniqueness Principle, Maximum Principle 과 Uniqueness Principle (p.7); 1.2.2 (p.13–14)"
    checked: original
    note: "출처 p.7 은 한 줄의 점 0, 1, …, N 에서 두 원리를 진술하고 증명한다. 최대 원리의 증명은 안쪽 점에서 최댓값 M 을 가지면 이웃에서도 M 이라는 것을 되풀이해 끝점까지 가는 것이고, 유일성의 증명은 두 해의 차에 최대 원리를 쓰는 것이다. 1.2.2(p.13–14)는 평면 격자의 유한한 점의 모임에서 최대 원리를 이웃에서 남쪽으로 되풀이해 가는 논법으로 보이고, 유일성의 증명은 앞과 같다고 한다. 이 항목은 아무 연결 회로망의 유한 집합에서, 두 함수를 견주는 (3)을 먼저 증명하고 거기서 (1)과 (2)를 얻는다. 끝점까지 걸어가는 대신 최댓값을 갖는 점의 집합에 바깥 이웃이 있어야 한다는 것을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 이웃, $\operatorname{nb}(x)$, $n$걸음 경로, 연결 회로망과 바깥 이웃의 집합 $\partial D$는 [[weighted-network|회로망과 전도도]]의 것이고, $\mathrm{L}_c$와 "$D$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. $(V, c)$가 연결 회로망이고 $D$가 $V$의 유한 부분집합이며 $D \ne \emptyset$, $D \ne V$라 하자. $V$는 무한집합이어도 된다. $u$, $v$는 $D \cup \partial D$ 위의 실숫값 함수라 하자. 이때 $\partial D$는 공집합이 아닌 유한집합이고, 다음이 성립한다. $v$의 $\partial D$에서의 최댓값과 최솟값은 $\{v(b) : b \in \partial D\}$의 최댓값과 최솟값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]])을 뜻한다.

1. (최대 원리) $v$가 $D$에서 조화이면 모든 $x \in D \cup \partial D$에서
   $$
   \min_{b \in \partial D} v(b) \le v(x) \le \max_{b \in \partial D} v(b)
   $$
   이다.
2. (유일성) $u$와 $v$가 $D$에서 조화이고 모든 $b \in \partial D$에서 $u(b) = v(b)$이면 $u = v$이다.
3. (비교) 모든 $x \in D$에서 $\mathrm{L}_c u(x) \le \mathrm{L}_c v(x)$이고 모든 $b \in \partial D$에서 $u(b) \le v(b)$이면, 모든 $x \in D$에서 $u(x) \le v(x)$이다. 특히 $u$와 $v$가 $D$에서 조화이고 $\partial D$에서 $u \le v$이면 $D$에서도 $u \le v$이다.
4. (안에서 끝값을 가질 때) $v$가 $D$에서 조화이고 $x_0 \in D$이며 $M = \max_{b \in \partial D} v(b)$에 대하여 $v(x_0) = M$이라 하자. $y \in D$이고, 값이 모두 $D$에 드는 $x_0$에서 $y$로 가는 $n$걸음 경로가 있는 $n$이 있으면, $v(y) = M$이고 $y$의 모든 이웃 $z$에서 $v(z) = M$이다. $\max$를 $\min$으로 바꾸어도 같다.
:::

:::english
Networks, neighbours, $\operatorname{nb}(x)$, $n$-step paths, connected networks and the set $\partial D$ of outer neighbours are as in the entry on networks and conductances, and $\mathrm{L}_c$ and "harmonic on $D$" are as in the entry on harmonic functions on a network. Let $(V, c)$ be a connected network and let $D$ be a finite subset of $V$ with $D \ne \emptyset$ and $D \ne V$. The set $V$ may be infinite. Let $u$, $v$ be real-valued functions on $D \cup \partial D$. Then $\partial D$ is a nonempty finite set, and the following hold. The maximum and the minimum of $v$ on $\partial D$ mean the maximum and the minimum of $\{v(b) : b \in \partial D\}$ as in the entry on the maximum and minimum of a finite set.

1. (Maximum principle) If $v$ is harmonic on $D$, then for every $x \in D \cup \partial D$
   $$
   \min_{b \in \partial D} v(b) \le v(x) \le \max_{b \in \partial D} v(b).
   $$
2. (Uniqueness) If $u$ and $v$ are harmonic on $D$ and $u(b) = v(b)$ for every $b \in \partial D$, then $u = v$.
3. (Comparison) If $\mathrm{L}_c u(x) \le \mathrm{L}_c v(x)$ for every $x \in D$ and $u(b) \le v(b)$ for every $b \in \partial D$, then $u(x) \le v(x)$ for every $x \in D$. In particular, if $u$ and $v$ are harmonic on $D$ and $u \le v$ on $\partial D$, then $u \le v$ on $D$ as well.
4. (When the extreme value is taken inside) Let $v$ be harmonic on $D$, let $x_0 \in D$, and suppose that $v(x_0) = M$, where $M = \max_{b \in \partial D} v(b)$. If $y \in D$ and for some $n$ there is an $n$-step path from $x_0$ to $y$ all of whose values lie in $D$, then $v(y) = M$ and $v(z) = M$ for every neighbour $z$ of $y$. The same holds with $\max$ replaced by $\min$.
:::

## 직관

조화인 점의 높이는 이웃들의 높이의 평균입니다. 그 점이 이웃 모두보다 높거나 같다면, 평균이 자기와 같으려면 이웃이 모두 자기와 같은 높이여야 합니다. 그러면 그 이웃도 가장 높은 점이고, 그 이웃의 이웃도 그렇습니다. 연결 회로망에서 $D$가 전체가 아니면 이렇게 번져 나가다 언젠가 $D$ 밖으로 나갑니다. 그래서 안쪽 점이 바깥 이웃 모두보다 높을 수는 없습니다.

$D$가 유한하다는 것은 가장 높은 점이 있다는 데에 쓰입니다. 점이 무한히 많으면 한없이 올라가며 최댓값에 이르지 않는 함수가 있어서 유일성이 깨집니다. $D \ne V$와 연결은 가장 높은 점들의 모임이 $D$ 밖에 닿는다는 데에 쓰입니다.

(3)에서 $\mathrm{L}_c u \le \mathrm{L}_c v$라는 가정은 $u - v$가 $D$의 점마다 이웃의 평균보다 크지 않다는 뜻입니다. 둘 다 조화이면 이 가정은 등호로 성립합니다.

## 증명

:::idea
$w = u - v$가 $D$에서 양수인 최댓값 $M$을 가진다고 하고, 그 값을 갖는 $D$의 점의 집합 $A$를 본다. $A$의 점의 이웃은 모두 값이 $M$이어야 하는데, $\partial D$에서는 $w \le 0$이므로 이웃이 모두 $A$에 든다. 그러면 $\partial A = \emptyset$이어서 연결이라는 것과 어긋난다.
:::

:::hint
(1)은 (3)에서 한쪽을 상수함수로 둔 것이고, (2)는 (3)을 두 방향으로 쓴 것입니다. (4)는 한 점에서 이웃으로 번지는 단계만 경로를 따라 되풀이합니다.
:::

:::proof
회로망과 전도도의 (4)와 (1)의 (iii)에 의해 $\partial D$는 공집합이 아닌 유한집합이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $\{v(b) : b \in \partial D\}$는 공집합이 아닌 유한집합이므로 최댓값과 최솟값이 있다.

**보조정리.** $w : D \cup \partial D \to \mathbb{R}$이고 $x \in D$, $\mathrm{L}_c w(x) \le 0$이며 모든 $y \in \operatorname{nb}(x)$에서 $w(y) \le w(x)$라 하자. 그러면 모든 $y \in \operatorname{nb}(x)$에서 $w(y) = w(x)$이다.

증명. $\mathrm{L}_c w(x) = \sum_{y \in \operatorname{nb}(x)} c(x, y)(w(x) - w(y))$의 항은 모두 $0$ 이상이다. 어떤 $y$에서 $w(y) < w(x)$이면 $c(x, y) > 0$이므로 그 항은 양수이고, 유한집합 위의 합의 (5)의 (iii)에 의해 합은 그 항 이상이어서 양수이다([[sum-over-a-finite-set|유한집합 위의 합]]). 이것은 $\mathrm{L}_c w(x) \le 0$과 어긋난다.

**(3)의 증명.** $w = u - v$로 두면 회로망 위의 조화함수의 (2)에 의해 $D$에서 $\mathrm{L}_c w \le 0$이고, $\partial D$에서 $w \le 0$이다. $D$는 공집합이 아닌 유한집합이므로 $M = \max\{w(x) : x \in D\}$가 있다. $M > 0$이라 하자. $A = \{x \in D : w(x) = M\}$은 공집합이 아니고 $D$의 부분집합이므로 $V$와 다르다. $x \in A$라 하자. $\operatorname{nb}(x) \subseteq D \cup \partial D$이고, $D$에서 $w \le M$, $\partial D$에서 $w \le 0 < M$이므로 보조정리를 쓸 수 있다. 따라서 모든 $y \in \operatorname{nb}(x)$에서 $w(y) = M > 0$이고, 그래서 $y \notin \partial D$, 곧 $y \in D$이며 $y \in A$이다. 이것이 모든 $x \in A$에서 성립하므로 $\partial A = \emptyset$이다. 회로망과 전도도의 (4)에 의해 이것은 불가능하다. 따라서 $M \le 0$이고 $D$에서 $u \le v$이다. $u$와 $v$가 $D$에서 조화이면 $\mathrm{L}_c u(x) = 0 = \mathrm{L}_c v(x)$이다.

**(2)의 증명.** (3)을 $(u, v)$와 $(v, u)$에 쓰면 $D$에서 $u \le v$이고 $v \le u$이다. $\partial D$에서는 가정에 의해 같다.

**(1)의 증명.** $x \in \partial D$이면 최댓값과 최솟값의 정의이다. $M = \max_{b \in \partial D} v(b)$라 하고 $M$을 값으로 갖는 상수함수를 $k$라 하자. $k$는 $D$에서 조화이고 $\partial D$에서 $v \le k$이므로 (3)에 의해 $D$에서 $v \le M$이다. 최솟값을 값으로 갖는 상수함수와 $v$에 (3)을 쓰면 왼쪽 부등식을 얻는다.

**(4)의 증명.** (1)에 의해 $D \cup \partial D$의 모든 점에서 $v \le M$이다. $x \in D$이고 $v(x) = M$이면 보조정리에 의해 $x$의 모든 이웃에서 $v = M$이다. $\omega$가 값이 모두 $D$에 드는 $x_0$에서 $y$로 가는 $n$걸음 경로이면, $h$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $0 \le h \le n$에서 $v(\omega(h)) = M$이다. 그래서 $v(y) = M$이고, 다시 보조정리에 의해 $y$의 이웃에서도 $v = M$이다. $\min$에 관한 것은 $-v$에 쓴 것이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 안쪽 두 점]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $D = \{3, 4\}$로 두면 $\partial D = \{1, 2\}$입니다. $v(1) = 0$, $v(2) = 1$이고 $D$에서 조화라 합시다. $4 v(4) = 3 v(3)$이고 $5 v(3) = 1 + v(3) + 3 v(4)$이므로 $v(3) = \tfrac{4}{7}$, $v(4) = \tfrac{3}{7}$입니다. 두 값 모두 $0$과 $1$ 사이에 있고, (2)에 의해 다른 해는 없습니다.
:::

:::counterexample[끝이 없는 반직선에서 값이 0 인 점 하나]
전도도가 모두 $1$인 반직선 회로망([[examples-of-networks|회로망의 예]]의 (2))에서 $D = \{1, 2, 3, \dots\}$로 두면 $\partial D = \{0\}$입니다. $u(k) = 0$과 $v(k) = k$는 모두 $D$에서 조화이고 $0$에서 값이 $0$이지만 서로 다릅니다. $D$가 무한집합이면 (1)–(3)이 모두 거짓이 될 수 있습니다.
:::

:::counterexample[연결이 아닌 회로망에서 떨어진 덩어리]
$V = \{1, 2, 3, 4\}$, $c(1, 2) = c(3, 4) = 1$(대칭이고 나머지는 $0$)이고 $D = \{2, 3, 4\}$이면 $\partial D = \{1\}$입니다. $v(1) = v(2) = 0$, $v(3) = v(4) = 5$는 $D$에서 조화이지만 $\partial D$에서의 최댓값 $0$보다 큰 값을 갖습니다. 덩어리 $\{3, 4\}$의 값은 $\partial D$에서의 값과 아무 관계가 없습니다.
:::

:::counterexample[안쪽이 둘로 갈라진 구간]
전도도가 모두 $1$인 구간 회로망 $\{0, 1, 2, 3, 4\}$에서 $D = \{1, 3\}$, $\partial D = \{0, 2, 4\}$입니다. $v(0) = v(1) = v(2) = 1$, $v(3) = \tfrac{1}{2}$, $v(4) = 0$은 $D$에서 조화이고 안쪽 점 $1$에서 최댓값 $1$을 갖지만 상수가 아닙니다. $1$에서 $3$으로 $D$ 안의 점만 지나 가는 경로가 없으므로 (4)는 $3$에 대해 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[$D = V$ 이고 $V$ 가 유한집합이면 조화함수는 어떤 함수인가?]
$V$에서 조화인 함수는 상수함수뿐입니다. $v$가 최댓값을 갖는 점의 집합 $A$는 공집합이 아니고, 보조정리에 의해 $A$의 점의 이웃은 모두 $A$에 들어 $\partial A = \emptyset$입니다. 연결 회로망에서는 이때 $A = V$입니다. 상수를 더한 함수도 조화이므로 유일성은 성립하지 않습니다.
:::

:::check[(3)에서 $u$ 만 조화이고 $v$ 는 $\mathrm{L}_c v \ge 0$ 이면 무엇을 얻는가?]
가정 $\mathrm{L}_c u = 0 \le \mathrm{L}_c v$가 성립하므로, $\partial D$에서 $u \le v$이면 $D$에서도 $u \le v$입니다. 점마다 이웃의 평균 이상인 함수 $v$는 바깥 이웃에서 같은 값을 갖는 조화함수보다 작지 않다는 뜻입니다.
:::
