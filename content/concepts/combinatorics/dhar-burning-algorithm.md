---
title: 다르의 불태우기
title_en: Dhar's Burning Algorithm
aliases: [다르의 불태우기, 다르의 알고리즘, 불태우기 알고리즘, Dhar's algorithm, burning algorithm]
kind: theorem
field: combinatorics
msc: ["05C57", "05C85"]
level: undergrad
summary: 칩 배치가 줄인 배치인지를 부분집합을 모두 살피지 않고 알아내는 방법이다. 기준점에 불을 붙이고, 놓인 칩의 수보다 많은 변에서 불이 다가온 점을 태운다. 모든 점이 타면 줄인 배치이고, 타지 않은 점이 남으면 그 점들을 빚 없이 함께 발사할 수 있다. 타는 순서는 줄인 배치를 점의 순서로 적는 방법도 준다.
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, prime-number, mathematical-induction, sum-over-a-finite-set, weighted-network, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, reduced-chip-configurations]
proof: full
sources:
  - ref: baker-shokrieh-chip-firing
    loc: "5.1절과 Algorithm 1 (p.11–12), 5.3절과 Algorithm 4 (p.14–16)"
    checked: original
    note: "출처의 알고리즘은 한 번에 한 점씩 태우고, 태울 점이 여럿이면 아무 점이나 고른다. 여기서는 고르지 않도록 태울 수 있는 점을 한 번에 모두 태운다. 불이 변을 따라 번진다는 그림은 출처의 것이다. 출처는 알고리즘이 옳다는 것을 말로 설명한다. 5.3절은 타지 않은 점들을 한꺼번에 발사해도 q 밖에 빚이 생기지 않는다는 것((3)의 뒷부분)과, 이것을 되풀이하면 유한 번 만에 줄인 배치에 이른다는 것을 적는다. (2)와 (3)의 증명은 이 사이트에서 적었다."
  - ref: baker-norine-riemann-roch
    loc: "3.2절, Theorem 3.3 의 증명 (p.15)"
    checked: original
    note: "(4)의 순서는 이 증명이 줄인 배치에서 점을 하나씩 늘어놓는 방법과 같다. 출처는 조건을 만족하는 점을 하나씩 고르고, 여기서는 타는 단계와 정해 둔 번호로 순서를 정한다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "2.4절, Theorem 2.28 앞의 문단 (p.9)"
    checked: original
    note: "출처는 같은 이름의 알고리즘을 recurrent 배치를 판정하는 꼴로 적는다. sink 를 발사한 뒤 안정될 때까지 점마다 정확히 한 번씩 발사하는지를 본다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, $c(x, A)$, 칩 배치, 발사, $\chi_A$, $\mathrm{L}_c$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, $q$ 밖에 빚이 없다는 것과 $q$-줄인 배치는 [[reduced-chip-configurations|줄인 칩 배치]]의 것이다. $(V, c)$는 정수 회로망이고 $n = |V|$, $q \in V$이며 $\xi$는 $q$ 밖에 빚이 없는 칩 배치라 하자.

**불태우기.** $B_0 = \{q\}$로 두고, $0$ 이상인 정수 $i$에 대하여 차례로
$$
\begin{aligned}
B_{i+1} = B_i \cup \{x \in V - B_i : {}& \\
\xi(x) < c(x, B_i)&\}
\end{aligned}
$$
로 정한다. $B_i$를 $i$단계까지 **탄 점**의 집합이라 한다. $c(x, B_i)$는 $x$로 다가온 불의 수이고, $x$에 놓인 칩보다 불이 많으면 $x$가 탄다. $B = B_{n-1}$로 쓴다.

$V - \{q\}$의 부분집합 $A$를 $\xi$에서 **빚 없이 발사할 수 있다**는 것은 정확히 모든 $x \in A$에서 $\xi(x) \ge c(x, V - A)$일 때를 말한다.

다음이 성립한다.

1. (끝난다) $B_0 \subseteq B_1 \subseteq B_2 \subseteq \cdots$이고, $i \ge n - 1$이면 $B_i = B$이다.
2. (남은 점) $V - B$는 $\xi$에서 빚 없이 발사할 수 있고, $\xi$에서 빚 없이 발사할 수 있는 $V - \{q\}$의 부분집합은 모두 $V - B$에 포함된다.
3. (판정) $\xi$가 $q$-줄인 배치인 것은 정확히 $B = V$일 때이다. $B \ne V$이면 $V - B$를 한꺼번에 발사한 배치 $\xi - \mathrm{L}_c \chi_{V - B}$는 $\xi$와 동치이고 $q$ 밖에 빚이 없다.
4. (점의 순서) $\xi$가 $q$-줄인 배치인 것은 정확히 다음을 만족하는 전단사 $o : V \to \{1, \dots, n\}$이 있을 때이다. $o(q) = 1$이고, 모든 $x \in V - \{q\}$에서
   $$
   \begin{aligned}
   \xi(x) < c(x, \{y \in V : {}& \\
   o(y) < o(x)&\})
   \end{aligned}
   $$
   이다.
:::

:::english
Integral networks $(V, c)$, the numbers $c(x, A)$, chip configurations, firing, $\chi_A$, $\mathrm{L}_c$, "no debt outside $q$" and $q$-reduced configurations are as in the earlier items. Let $(V, c)$ be an integral network, $n = |V|$, $q \in V$, and let $\xi$ be a configuration with no debt outside $q$.

**Burning.** Put $B_0 = \{q\}$ and, for integers $i \ge 0$ in turn, let $B_{i+1}$ be the union of $B_i$ and the set of $x \in V - B_i$ with $\xi(x) < c(x, B_i)$. We call $B_i$ the set of points **burnt** by stage $i$. The number $c(x, B_i)$ counts the fires approaching $x$, and $x$ burns if there are more fires than chips at $x$. Write $B = B_{n-1}$.

A subset $A$ of $V - \{q\}$ **can be fired without debt** from $\xi$ if and only if $\xi(x) \ge c(x, V - A)$ for all $x \in A$.

The following hold.

1. (Termination) $B_0 \subseteq B_1 \subseteq B_2 \subseteq \cdots$, and $B_i = B$ for $i \ge n - 1$.
2. (The remaining points) $V - B$ can be fired without debt from $\xi$, and every subset of $V - \{q\}$ that can be fired without debt from $\xi$ is contained in $V - B$.
3. (The test) $\xi$ is $q$-reduced if and only if $B = V$. If $B \ne V$, then the configuration $\xi - \mathrm{L}_c \chi_{V - B}$ obtained by firing $V - B$ at once is equivalent to $\xi$ and has no debt outside $q$.
4. (Orders of the points) $\xi$ is $q$-reduced if and only if there is a bijection $o : V \to \{1, \dots, n\}$ with $o(q) = 1$ and $\xi(x) < c(x, \{y \in V : o(y) < o(x)\})$ for all $x \in V - \{q\}$.
:::

## 직관

줄인 배치의 정의를 그대로 확인하려면 $q$를 뺀 점들의 부분집합 $2^{n-1} - 1$개를 모두 살펴야 합니다. 점이 서른 개만 되어도 손을 댈 수 없습니다. 불태우기는 길어야 $n - 1$단계로 끝납니다.

$q$에서 난 불이 변을 따라 번진다고 합시다. 점 $x$에 놓인 칩은 물 한 통씩이고, 한 통으로 변 하나에서 오는 불을 끕니다. 다가온 불이 물통보다 많으면 $x$가 타고, $x$에 닿은 다른 변으로 불이 번집니다. 불이 더 번지지 않을 때 타지 않은 점들은 모두 탄 쪽에서 오는 불을 막아 낸 점입니다. 이들은 탄 쪽으로 난 변마다 칩을 하나씩 내보내도 모자라지 않습니다. 바로 함께 발사할 수 있는 모임입니다.

거꾸로 함께 발사할 수 있는 모임이 있으면 그 안에서 처음 타는 점이 있을 수 없습니다. 처음 타는 순간에 다가온 불은 모두 모임 바깥에서 온 것인데, 그만큼의 칩은 가지고 있기 때문입니다.

## 증명

:::idea
빚 없이 발사할 수 있는 모임은 불에 타지 않고, 타지 않고 남은 점들은 빚 없이 발사할 수 있다.
:::

:::hint
$A$를 빚 없이 발사할 수 있고 $B_i \cap A = \emptyset$이면 $B_i \subseteq V - A$이므로 $c(x, B_i) \le c(x, V - A)$입니다.
:::

:::proof
전도도가 $0$ 이상이므로 $P \subseteq Q \subseteq V$이면 $c(x, P) \le c(x, Q)$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)). 이것을 (가)라 부른다.

**(1)의 증명.** 정의에서 $B_i \subseteq B_{i+1}$이다. $B_{i+1} = B_i$이면 $B_{i+2}$를 정하는 식이 $B_{i+1}$을 정하는 식과 같으므로 $B_{i+2} = B_{i+1}$이고, 귀납하면 모든 $j \ge i$에서 $B_j = B_i$이다. $0 \le i \le n - 1$인 모든 $i$에서 $B_{i+1} \ne B_i$라 하면 $|B_0| = 1$이고 단계마다 원소가 하나 이상 늘어 $|B_n| \ge n + 1$이 되어 $B_n \subseteq V$에 모순이다. 따라서 $B_{i+1} = B_i$인 $i \le n - 1$이 있고, $j \ge n - 1$이면 $B_j = B_i = B$이다.

**(2)의 증명.** $A = V - B$라 하자. $q \in B$이므로 $A \subseteq V - \{q\}$이다. (1)에 의해 $B_n = B_{n-1} = B$이므로 $x \in A$이면 $\xi(x) \ge c(x, B) = c(x, V - A)$이다. 이제 $A'$을 빚 없이 발사할 수 있는 $V - \{q\}$의 부분집합이라 하고 모든 $i$에서 $B_i \cap A' = \emptyset$임을 귀납법으로 보인다. $B_0 = \{q\}$에서는 참이다. $B_i \cap A' = \emptyset$이라 하고 $x \in A'$이라 하면 $B_i \subseteq V - A'$이므로 (가)에 의해 $\xi(x) \ge c(x, V - A') \ge c(x, B_i)$이고 $x \notin B_{i+1}$이다. 따라서 $A' \subseteq V - B$이다.

**(3)의 증명.** 줄인 배치의 조건 (ii)는 $V - \{q\}$의 부분집합 가운데 빚 없이 발사할 수 있는 것이 공집합뿐이라는 말이다. (2)에 의해 이것은 $V - B = \emptyset$과 같다. $B \ne V$일 때 $V - B$를 발사하면, [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 (1)에 의해 $V - B$의 점의 값은 $\xi(x) - c(x, B) \ge 0$이고 $B$의 점의 값은 작아지지 않는다. 발사한 배치는 [[linear-equivalence-of-chip-configurations|동치]]이다.

**(4)의 증명.** $\xi$가 $q$-줄인 배치라 하자. (3)에 의해 $B = V$이므로 $x \in V$마다 $x \in B_i$인 가장 작은 $i$가 있고, 이것을 $\sigma(x)$로 쓴다. $\sigma(x) = 0$인 것은 정확히 $x = q$일 때이다. $V$는 유한집합이므로 전단사 $h : V \to \{1, \dots, n\}$을 하나 잡는다. $x$보다 앞에 오는 점을, $\sigma(y) < \sigma(x)$이거나 $\sigma(y) = \sigma(x)$이고 $h(y) < h(x)$인 점 $y$로 정하고, $o(x)$를 그런 점의 개수에 $1$을 더한 수라 하자. 서로 다른 두 점은 꼭 하나가 다른 것의 앞에 오고, 앞에 온다는 관계는 추이적이다. 따라서 $y$가 $x$의 앞에 오면 $y$의 앞에 오는 점은 모두 $x$의 앞에 오고 $y$도 그러므로 $o(y) < o(x)$이다. 그러므로 $o$는 단사이고, 값이 $1$ 이상 $n$ 이하이므로 전단사이며, $o(y) < o(x)$인 것은 정확히 $y$가 $x$의 앞에 올 때이다. $q$의 앞에 오는 점은 없으므로 $o(q) = 1$이다. $x \ne q$이고 $\sigma(x) = i + 1$이면 $\xi(x) < c(x, B_i)$이고, $B_i$의 점 $y$는 $\sigma(y) \le i < \sigma(x)$이므로 $x$의 앞에 온다. (가)에 의해 원하는 부등식이 나온다.

거꾸로 그런 $o$가 있다고 하자. $A$가 $V - \{q\}$의 공집합이 아닌 부분집합이면 $A$에서 $o$의 값이 가장 작은 점 $x$를 잡는다. $o(y) < o(x)$인 $y$는 모두 $V - A$에 있으므로 (가)에 의해 $\xi(x) < c(x, V - A)$이다. $\xi$는 $q$ 밖에 빚이 없으므로 $q$-줄인 배치이다.
:::

## 예시와 반례

:::example[네 점을 도는 사이클에서 멈춘 불]
점 $1, 2, 3, 4$를 이 순서로 둥글게 이은 전도도 $1$인 사이클에서 $q = 1$, $\xi = (0, 1, 0, 1)$이라 합시다. $1$에서 난 불은 $2$와 $4$에 하나씩 다가오지만 칩이 하나씩 있어 막힙니다. $B = \{1\}$이고, 남은 $\{2, 3, 4\}$를 한꺼번에 발사하면 $2$와 $4$가 하나씩 잃어 $(2, 0, 0, 0)$이 됩니다.

다시 불을 붙이면 $2$와 $4$가 $0 < 1$로 타서 $B_1 = \{1, 2, 4\}$이고, $3$도 타서 $B_2 = V$입니다. 따라서 $(2, 0, 0, 0)$은 $1$-줄인 배치입니다. (4)의 순서로는 $1, 2, 4, 3$과 $1, 4, 2, 3$이 모두 됩니다. 순서는 하나로 정해지지 않을 수 있습니다.
:::

:::example[n−1 단계가 다 걸리는 불]
같은 사이클에서 $\xi = (0, 1, 0, 0)$이면 $2$는 처음에 버티고, $4$, $3$이 차례로 탄 뒤 $2$에 불이 두 방향에서 다가와 $1 < 2$로 탑니다. $B_1 = \{1, 4\}$, $B_2 = \{1, 3, 4\}$, $B_3 = V$로 $n - 1 = 3$단계가 걸립니다.
:::

:::counterexample[q 밖에 빚이 있는 배치에서의 불]
두 점을 변 하나로 이은 회로망에서 $q = 1$, $\xi = (0, -1)$이면 $-1 < 1$이므로 $2$가 탑니다. 모든 점이 탔지만 $\xi(2) < 0$이므로 $1$-줄인 배치가 아닙니다. 불을 붙이기 전에 $q$ 밖에 빚이 없는지 먼저 보아야 합니다.
:::

## 확인 질문

:::check[칩을 더 놓으면 타는 점이 늘어날 수 있는가?]
$q$가 아닌 점에 칩을 더 놓아 $\xi \le \xi'$이 되면 탄 점은 늘어나지 않습니다. $\xi'$에서 $i$단계까지 탄 점은 $\xi$에서도 $i$단계까지 탑니다. $\xi(x) \le \xi'(x)$이므로 $\xi'(x) < c(x, B')$이고 $B' \subseteq B_i$이면 $\xi(x) < c(x, B_i)$이기 때문입니다. 따라서 $\xi'$이 $q$-줄인 배치이고 $0 \le \xi(x) \le \xi'(x)$($x \ne q$)이면 $\xi$도 $q$-줄인 배치입니다.
:::

:::check[타지 않은 점을 발사하는 일을 되풀이하면 언젠가 모든 점이 타는가?]
그렇습니다. $q$에서 가는 가장 짧은 경로가 $k$걸음인 점들의 칩의 합을 $s_k$라 합시다. 발사하는 모임에서 $q$에 가장 가까운 점까지가 $k$걸음이면 $k \ge 1$이고, $s_0, \dots, s_{k-1}$은 줄지 않으며 $s_{k-1}$은 커집니다. 그래서 $s_0, s_1, \dots$를 앞에서부터 견주면 발사할 때마다 커집니다. $q$ 밖에는 빚이 없고 $s_0$은 줄지 않으며 전체 칩의 수가 정해져 있으므로 $s_0, s_1, \dots$의 값은 유한 가지뿐이고, 발사는 언젠가 멈춥니다.
:::
