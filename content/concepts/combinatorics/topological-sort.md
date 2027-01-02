---
title: 위상 정렬
title_en: Topological Sort
aliases: [위상 차례, 위상 순서, 비순환 유향그래프의 차례, topological sort, topological order, topological ordering]
kind: theorem
field: combinatorics
msc: ["05C20", "68W40", "06A05"]
level: undergrad
summary: 모든 화살표가 앞에서 뒤로 가도록 꼭짓점을 한 줄로 늘어놓은 것을 위상 차례라 한다. 위상 차례가 있는 것은 순환이 없을 때이고, 깊이 우선 탐색에서 늦게 나온 것부터 늘어놓으면 얻는다. 들어오는 화살표가 없는 꼭짓점을 하나씩 떼어 내도 된다.
requires: [codes-of-graphs-and-reachability, adjacency-list, depth-first-search, cycle-detection-by-dfs, well-ordering-principle, mathematical-induction, number-of-elements-is-unique]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6.3절 Topological Sort, p.232–233 (Figure 6.9 p.233; 들어오는 화살표가 없는 꼭짓점은 6.2절, p.231)"
    checked: original
    note: "출처는 모든 화살표 u→v 에서 u 가 v 앞에 오는 전체 순서로 위상 차례를 정하고, 순환이 있으면 없다는 것과 나온 때를 뒤집은 차례가 위상 차례라는 것을 적는다. Figure 6.9 는 나올 때마다 배열을 뒤에서부터 채우는 알고리즘이다. 비순환 유향그래프에 들어오는 화살표가 없는 꼭짓점이 있다는 것은 p.231 에 증명 없이 적혀 있고, (3)의 마지막 문장에서 W = V 인 경우이다. 이 항목은 차례를 1, …, n 에서 꼭짓점 전체로 가는 전단사로 적는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Linear Extensions of Partially Ordered Sets, source/s_posets_sorting.ptx:2–53"
    checked: original
    note: "유한한 부분순서집합의 선형 확장을 다루고, 선형 확장을 'topological sort' 라고도 부른다고 적는다. 유한한 부분순서집합에 언제나 선형 확장이 있는지를 독자에게 묻는다(34–40줄). 이 항목의 직관에 적은, 도달할 수 있다는 관계의 선형 확장이 위상 차례라는 말과 견줄 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이다. 도달할 수 있다는 것은 그 항목의 것이고, 순환과 비순환 유향그래프는 [[cycle-detection-by-dfs|순환의 판정]]의 것이다.

**위상 차례.** 전단사 $\tau : \{1, \dots, n\} \to V$가 다음을 만족하면 $\tau$를 $D$의 **위상 차례**(topological order)라 한다.
$$
(\tau(i), \tau(j)) \in E \text{이면 } i < j \text{이다.}
$$
위상 차례를 찾는 것을 **위상 정렬**이라 한다.

다음이 성립한다.

1. (있을 조건) $D$에 위상 차례가 있는 것은 정확히 $D$가 비순환 유향그래프일 때이다.
2. (나온 때로 찾기) $D$가 비순환 유향그래프이고 아무 고르는 차례로 [[depth-first-search|깊이 우선 탐색]]을 끝까지 했다고 하자. 꼭짓점을 $\mathrm{post}$가 줄어드는 차례로 늘어놓은 것은 위상 차례이다. 탐색이 읽는 칸은 $|E|$개이고, 이 차례는 기록에서 $)_v$들을 뒤에서부터 읽은 것이다.
3. (하나씩 떼어 내기) $W = V$에서 시작해, $W$가 공집합이 아닌 동안 다음을 되풀이한다. $u \in W$이고 $(u, v) \in E$인 $u$가 없는 $v \in W$ 가운데 번호가 가장 작은 것을 차례의 끝에 적고 $W$에서 뺀다. 그런 $v$가 없으면 멈추고 "막혔다"고 한다.
   - (i) 막히지 않고 끝나면 적은 차례는 위상 차례이다.
   - (ii) 막히는 것은 정확히 $D$에 순환이 있을 때이다.

   특히 $D$가 비순환 유향그래프이면 공집합이 아닌 모든 $W \subseteq V$에 $W$의 꼭짓점에서 들어오는 화살표가 없는 꼭짓점이 있다.
4. (도달과 차례) $\tau$가 위상 차례이고 $\tau(i)$에서 $\tau(j)$에 도달할 수 있으면 $i \le j$이다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, and let $D = (V, E)$ be a directed graph. Reachability is as in "codes of graphs and the reachability problem", and cycles and directed acyclic graphs are those of "detecting cycles".

**Topological orders.** A bijection $\tau : \{1, \dots, n\} \to V$ is called a **topological order** of $D$ if it satisfies the following.
$$
\text{If } (\tau(i), \tau(j)) \in E, \text{ then } i < j.
$$
Finding a topological order is called **topological sorting**.

The following hold.

1. (Existence) $D$ has a topological order if and only if $D$ is a directed acyclic graph.
2. (Finding one by exit times) Let $D$ be a directed acyclic graph and suppose that a depth-first search with any order of choice has been carried out to the end. Listing the vertices in decreasing order of $\mathrm{post}$ gives a topological order. The search reads $|E|$ cells, and this order is obtained by reading the symbols $)_v$ in the record from the back.
3. (Removing one at a time) Start with $W = V$ and repeat the following while $W$ is nonempty. Among the $v \in W$ for which there is no $u$ with $u \in W$ and $(u, v) \in E$, write the one with the smallest number at the end of the order and remove it from $W$. If there is no such $v$, stop and say "stuck".
   - (i) If the procedure ends without getting stuck, the order written is a topological order.
   - (ii) The procedure gets stuck if and only if $D$ has a cycle.

   In particular, if $D$ is a directed acyclic graph, every nonempty $W \subseteq V$ contains a vertex with no arc coming in from a vertex of $W$.
4. (Reachability and order) If $\tau$ is a topological order and $\tau(j)$ is reachable from $\tau(i)$, then $i \le j$.
:::

## 직관

옷을 입는 차례를 생각해 봅시다. 양말은 신발보다 먼저, 셔츠는 겉옷보다 먼저입니다. 양말과 셔츠 사이에는 정해진 것이 없습니다. "먼저 해야 한다"를 화살표로 그리면 할 일을 한 줄로 세우는 문제가 됩니다. 모든 화살표가 앞에서 뒤로 가게 세운 것이 위상 차례이고, 대개 여러 가지가 있습니다.

순환이 있으면 세울 수 없습니다. 서로가 서로보다 먼저여야 하는 일들이 있으니까요. 정리는 막는 것이 그것뿐이라고 말합니다.

차례를 찾는 길은 둘입니다. 하나는 지금 바로 할 수 있는 일, 곧 앞서 할 일이 남지 않은 일을 하나 하고 지우는 것입니다. 앞에서부터 차례를 채웁니다. 다른 하나는 깊이 우선 탐색을 하고 늦게 나온 것부터 적는 것입니다. 순환이 없으면 꼭짓점에서 나오는 때는 거기서 화살표로 갈 수 있는 곳에서 모두 나온 뒤이므로, 먼저 나온 것일수록 뒤에 와야 합니다.

비순환 유향그래프에서는 도달할 수 있다는 관계가 [[partial-order|부분순서]]입니다. 도달할 수 있는 쪽을 뒤로 보면, 위상 차례는 이 부분순서의 [[linear-extension|선형 확장]]과 같은 것입니다. 위상 정렬이라는 이름의 "위상"은 위상공간과 상관이 없습니다.

## 증명

:::idea
비순환이면 모든 화살표에서 나온 때가 줄어든다는 것을 이미 안다. 그래서 나온 때가 줄어드는 차례가 곧 위상 차례이다. 거꾸로 위상 차례가 있으면 걸음을 따라 자리가 커지기만 하므로 제자리로 돌아올 수 없다.
:::

:::hint
(3)에서 $W$ 안에 떼어 낼 꼭짓점이 있다는 것은, 위상 차례에서 $W$의 원소 가운데 맨 앞의 것을 보면 나온다.
:::

:::proof
[[cycle-detection-by-dfs|순환의 판정]]의 번호는 "CD"를 붙여 인용한다.

**(2)** [[depth-first-search|깊이 우선 탐색]]의 (2)에 의해 $\mathrm{post}$의 값은 서로 다르므로 줄어드는 차례로 늘어놓은 전단사 $\tau$가 있다. $(\tau(i), \tau(j)) \in E$이면 CD (2)에 의해 $\mathrm{post}(\tau(j)) < \mathrm{post}(\tau(i))$이므로 $i < j$이다. 읽는 칸의 개수는 깊이 우선 탐색의 (1)이다. $\mathrm{post}(v)$는 기록에서 $)_v$의 자리이므로 뒤에서부터 읽으면 이 차례이다.

**(4)** $w$가 $\tau(i)$에서 $\tau(j)$로 가는 길이 $k$인 걸음이고 $w(l) = \tau(i_l)$이라 하자. $1 \le l \le k$이면 $(w(l - 1), w(l)) \in E$이므로 $i_{l-1} < i_l$이다. $l$에 대한 [[mathematical-induction|귀납법]]으로 $i_0 + l \le i_l$이고, 특히 $i = i_0 \le i_k = j$이며 $k \ge 1$이면 $i < j$이다.

**(1)** 비순환이면 (2)에 의해 위상 차례가 있다. 거꾸로 위상 차례 $\tau$가 있고 길이 $k \ge 1$인 순환 $c$가 있다고 하자. $c(0) = c(k) = \tau(i)$라 하면 (4)의 증명의 마지막 말에 의해 $i < i$가 되어 모순이다.

**(3)** 한 번 되풀이할 때마다 $W$의 원소가 하나 줄므로 많아야 $n$번 만에 끝나거나 막힌다.

(i) 막히지 않고 끝나면 모든 꼭짓점을 한 번씩 적었으므로 차례 $\tau$는 전단사이다. $(\tau(i), \tau(j)) \in E$라 하자. $\tau(j)$를 적을 때의 $W$에는 $\tau(j)$로 들어오는 화살표의 시작점이 없으므로 $\tau(i) \notin W$이다. 곧 $\tau(i)$는 그 전에 뺀 꼭짓점이고 $i < j$이다.

마지막 문장을 먼저 보이자. $D$가 비순환 유향그래프이고 $W \subseteq V$가 공집합이 아니라 하자. (1)에 의해 위상 차례 $\tau$가 있다. [[well-ordering-principle|정렬 원리]]의 3에 의해 $\tau(j) \in W$인 가장 작은 $j$가 있다. $u = \tau(i) \in W$이고 $(u, \tau(j)) \in E$이면 $i < j$인데, 이것은 $j$가 가장 작다는 것에 모순이다. 따라서 $\tau(j)$로 들어오는 화살표 가운데 $W$에서 시작하는 것은 없다.

(ii) $D$에 순환이 없으면 방금 보인 것에 의해 막히지 않는다. 순환이 있으면 (1)에 의해 위상 차례가 없으므로 (i)에 의해 막히지 않고 끝날 수 없다.
:::

## 예시와 반례

:::example[나온 때로 차례 세우기]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,6)$, $(5,6)$, $(7,5)$인 비순환 유향그래프 $D_1$을 번호가 작은 것부터 고르며 탐색하면 기록은 $(_1 (_2 (_4 (_6\, )_6\, )_4\, )_2 (_3 (_5\, )_5\, )_3\, )_1 (_7\, )_7$입니다. 닫는 괄호를 뒤에서부터 읽습니다.

| 자리 $i$ | $\tau(i)$ | $\mathrm{post}$ |
|---|---|---|
| $1$ | $7$ | $14$ |
| $2$ | $1$ | $12$ |
| $3$ | $3$ | $11$ |
| $4$ | $5$ | $10$ |
| $5$ | $2$ | $7$ |
| $6$ | $4$ | $6$ |
| $7$ | $6$ | $5$ |

화살표를 확인합니다. $(7, 5)$는 자리 $1$에서 $4$로, $(1, 3)$은 $2$에서 $3$으로, $(3, 2)$는 $3$에서 $5$로, $(5, 6)$은 $4$에서 $7$로 갑니다. 나머지 $(1,2)$, $(2,4)$, $(3,5)$, $(4,6)$도 모두 앞에서 뒤로 갑니다.
:::

:::example[하나씩 떼어 내며 차례 세우기]
같은 $D_1$에 (3)을 씁니다. 가운데 칸은 $W$의 꼭짓점에서 들어오는 화살표가 없는 것입니다.

| $W$ | 뺄 수 있는 것 | 뺀 것 |
|---|---|---|
| $1, 2, 3, 4, 5, 6, 7$ | $1, 7$ | $1$ |
| $2, 3, 4, 5, 6, 7$ | $3, 7$ | $3$ |
| $2, 4, 5, 6, 7$ | $2, 7$ | $2$ |
| $4, 5, 6, 7$ | $4, 7$ | $4$ |
| $5, 6, 7$ | $7$ | $7$ |
| $5, 6$ | $5$ | $5$ |
| $6$ | $6$ | $6$ |

차례는 $1, 3, 2, 4, 7, 5, 6$입니다. 위의 것과 다르지만 둘 다 위상 차례입니다.
:::

:::counterexample[순환이 있어 막히는 예]
$D_1$에 화살표 $(4, 3)$을 더한 $D_0$에는 순환 $2, 4, 3, 2$가 있습니다. (3)을 쓰면 $1$을 빼고, 다음으로 $7$을 뺍니다. 남은 $2, 3, 4, 5, 6$에서는 $2$로 $3$이, $3$으로 $4$가, $4$로 $2$가, $5$로 $3$이, $6$으로 $4$와 $5$가 들어오므로 막힙니다. 막힌 꼭짓점이 모두 순환에 들어 있는 것은 아닙니다. $5$와 $6$은 순환 위에 없습니다.
:::

:::counterexample[들어간 때가 커지는 차례는 위상 차례가 아닐 수 있다]
위의 $D_1$에서 들어간 차례는 $1, 2, 4, 6, 3, 5, 7$입니다. 화살표 $(3, 2)$가 뒤에서 앞으로 가므로 위상 차례가 아닙니다.
:::

## 확인 질문

:::check[위상 차례가 꼭 하나인 유향그래프에서 이웃한 자리의 두 꼭짓점 사이에는 반드시 화살표가 있나요?]
있습니다. $(\tau(i), \tau(i + 1)) \notin E$라고 합시다. 두 자리를 맞바꾸어도 다른 화살표의 앞뒤는 바뀌지 않고, 위상 차례이므로 $(\tau(i + 1), \tau(i))$도 화살표가 아닙니다. 그래서 맞바꾼 것도 위상 차례이고, 위상 차례가 둘이 됩니다.
:::

:::check[화살표가 없는 유향그래프의 위상 차례는 몇 개인가요?]
조건이 비어 있으므로 모든 전단사가 위상 차례이고, $n!$개입니다. (3)의 방법은 그 가운데 $1, 2, \dots, n$을 줍니다.
:::
