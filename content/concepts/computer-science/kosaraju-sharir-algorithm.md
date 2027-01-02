---
title: 강한 연결 성분을 찾는 알고리즘
title_en: The Kosaraju–Sharir Algorithm
aliases: [코사라주–샤리르 알고리즘, 코사라주 알고리즘, 강한 연결 성분 찾기, Kosaraju algorithm, Kosaraju–Sharir algorithm, finding strong components]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "05C40"]
level: undergrad
summary: 깊이 우선 탐색을 한 번 하고, 화살표를 모두 뒤집은 유향그래프를 늦게 나온 꼭짓점부터 고르며 다시 탐색한다. 두 번째 탐색의 나무 하나하나가 강한 연결 성분이다. 읽는 칸은 모두 화살표의 개수의 세 배이다.
requires: [codes-of-graphs-and-reachability, algorithm-and-step-count, adjacency-list, depth-first-search, nesting-of-dfs-intervals, strongly-connected-components, topological-sort, mathematical-induction, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6.6절 Strong Components in Linear Time, p.239 (Figure 6.15); 소절 Kosaraju and Sharir's Algorithm, p.240–241 (Lemma 6.3 과 각주 4 p.240, Figure 6.16 p.241)"
    checked: original
    note: "출처는 먼저 rev(G)를 깊이 우선 탐색하고 그 나온 때를 뒤집은 차례로 G 를 훑는다. 이 항목은 D 를 먼저, D^r 을 나중에 탐색한다. 두 유향그래프의 성분이 같으므로 어느 쪽을 먼저 해도 된다. 출처의 Lemma 6.3 은 나온 때가 가장 늦은 꼭짓점이 들어오는 화살표가 없는 성분에 속한다는 것이고, 들어간 때와 나온 때를 견주어 증명한다. 이 항목은 흰 경로 정리로 (1)을 증명하고, 남은 꼭짓점이 성분의 합집합이라는 것을 지키며 되풀이한다. 성분을 하나 찾아 지우는 일을 되풀이하는 틀은 Figure 6.15 에 있다. 출처는 나가는 화살표가 없는 성분부터 지우고, (2)는 들어오는 화살표가 없는 성분부터 지운다. 출처는 두 번째 단계를 'whatever-first traversal' 이라 적으며, 너비 우선으로 바꾸는 확인 질문의 답과 같다. 각주 4 는 rev(G)의 나온 때를 뒤집은 차례가 G 의 나온 차례와 같지 않다고 적고, 반례 '뒤집지 않고 가장 먼저 나온 꼭짓점부터 탐색하면 안 되는 예'와 이어진다. 역사 서술은 p.240 을 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이다. [[adjacency-list|거꾸로 한 유향그래프]] $D^r$, [[strongly-connected-components|강한 연결 성분]], [[depth-first-search|깊이 우선 탐색]]과 그 고르는 차례, 뿌리, 자손은 앞 항목들의 것이다. 비용은 읽은 칸의 개수이다.

$D$를 아무 고르는 차례로 끝까지 깊이 우선 탐색하고, 그 나온 때를 $\mathrm{post}$라 하자. 공집합이 아닌 $U \subseteq V$에 대하여 $U$에서 $\mathrm{post}$가 가장 큰 꼭짓점을 $r(U)$로 쓴다. $x \in U$ 가운데 꼭짓점이 모두 $U$에 속하고 $x$에서 $r(U)$로 가는 $D$의 걸음이 있는 것 전체의 집합을 $C(U)$라 하자. 다음이 성립한다.

1. (하나 떼어 내기) $U$가 $D$의 강한 연결 성분 몇 개의 합집합이면 $C(U)$는 $r(U)$가 속한 강한 연결 성분이다.
2. (모두 떼어 내기) $U_1 = V$라 하고, $U_i \ne \emptyset$인 동안 $C_i = C(U_i)$, $U_{i+1} = U_i - C_i$로 정한다. $D$의 강한 연결 성분의 개수를 $m$이라 하면 $U_{m+1} = \emptyset$이고, $C_1, \dots, C_m$은 강한 연결 성분을 한 번씩 늘어놓은 것이다. $u \in C_i$, $v \in C_j$, $i \ne j$이고 $(u, v) \in E$이면 $i < j$이다.
3. (두 번 탐색하기) $\mathrm{post}$가 줄어드는 차례를 고르는 차례로 하여 $D^r$을 깊이 우선 탐색하면, 뿌리는 들어간 차례로 $r(U_1), \dots, r(U_m)$이고 $r(U_i)$의 자손 전체는 $C_i$이다.
4. (비용) $D$의 탐색, $D^r$의 인접 목록 만들기, $D^r$의 탐색에서 읽는 칸은 모두 $3|E|$개이다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, and let $D = (V, E)$ be a directed graph. The reversal $D^r$, strongly connected components, depth-first search and its order of choice, roots and descendants are those of the preceding entries. The cost is the number of cells read.

Carry out a depth-first search of $D$ to the end with any order of choice, and let $\mathrm{post}$ be its exit times. For nonempty $U \subseteq V$ write $r(U)$ for the vertex of $U$ with the largest $\mathrm{post}$, and $C(U)$ for the set of all $x \in U$ such that $D$ has a walk from $x$ to $r(U)$ all of whose vertices belong to $U$. The following hold.

1. (Removing one) If $U$ is a union of some strongly connected components of $D$, then $C(U)$ is the strongly connected component containing $r(U)$.
2. (Removing all) Let $U_1 = V$, and while $U_i \ne \emptyset$ put $C_i = C(U_i)$ and $U_{i+1} = U_i - C_i$. If $m$ is the number of strongly connected components of $D$, then $U_{m+1} = \emptyset$ and $C_1, \dots, C_m$ lists each strongly connected component once. If $u \in C_i$, $v \in C_j$, $i \ne j$ and $(u, v) \in E$, then $i < j$.
3. (Searching twice) If $D^r$ is searched depth-first with the decreasing order of $\mathrm{post}$ as the order of choice, the roots, in the order of entry, are $r(U_1), \dots, r(U_m)$, and the set of all descendants of $r(U_i)$ is $C_i$.
4. (Cost) In the search of $D$, the construction of the adjacency lists of $D^r$, and the search of $D^r$, $3|E|$ cells are read in total.
:::

## 직관

강한 연결 성분을 정의대로 찾으려면 꼭짓점마다 갈 수 있는 곳을 모두 조사해야 할 것 같습니다. 그러나 탐색을 어디서 시작할지만 잘 고르면 두 번으로 끝납니다.

압축한 지도에서 들어오는 길이 없는 성분을 생각해 봅시다. 그런 성분의 꼭짓점에서 화살표를 거꾸로 따라가면 그 성분 밖으로 나갈 수 없습니다. 그러니 거꾸로 탐색해 닿는 곳이 꼭 그 성분입니다. 그것을 지우고 나면 남은 것에서 또 들어오는 길이 없는 성분을 찾으면 됩니다.

문제는 그런 성분의 꼭짓점을 어떻게 아느냐입니다. 첫 번째 탐색의 나온 때가 알려 줍니다. 가장 늦게 나온 꼭짓점은 마지막 뿌리이고, 다른 성분에서 이리로 들어오는 길이 있었다면 그쪽이 더 늦게 나왔을 것입니다. 성분을 떼어 낸 뒤에도 남은 것 가운데 가장 늦게 나온 것을 고르면 되고, 탐색을 다시 하지 않아도 됩니다.

## 증명

:::idea
$x$에서 $r$로 가는 걸음에서 가장 먼저 들어간 꼭짓점 $y$를 보면 흰 경로 정리에 의해 $r$의 구간이 $y$의 구간 안에 있다. $r$이 가장 늦게 나왔으므로 $y = r$이고, 그러면 $x$의 구간이 $r$의 구간 안에 있어 $r$에서 $x$로 갈 수 있다.
:::

:::hint
(1)에서 걸음의 꼭짓점이 모두 $U$에 속한다는 조건은 $\mathrm{post}(y) \le \mathrm{post}(r)$을 얻는 데 쓴다.
:::

:::hint
(3)은 두 번째 탐색에 흰 경로 정리를 쓴다. $r(U_i)$를 고를 때 들어가지 않은 꼭짓점 전체가 $U_i$라는 것을 귀납법으로 보인다.
:::

:::proof
[[depth-first-search|깊이 우선 탐색]]의 번호는 "DF", [[nesting-of-dfs-intervals|깊이 우선 탐색의 괄호 구조]]의 번호는 "NI", [[strongly-connected-components|강한 연결 성분]]의 번호는 "SC"를 붙여 인용한다. $\mathrm{pre}$와 구간 $I(v)$는 $D$의 탐색의 것이다. DF (2)에 의해 $\mathrm{post}$의 값은 서로 다르므로 $r(U)$는 하나로 정해진다.

**(1)** $r = r(U)$라 하고 $r$이 속한 성분을 $[r]$이라 하자. $U$는 성분의 합집합이므로 $[r] \subseteq U$이다.

$x \in [r]$이면 $x$에서 $r$로 가는 걸음이 있고, SC (2)에 의해 그 꼭짓점은 모두 $[r] \subseteq U$에 속한다. 따라서 $x \in C(U)$이다.

거꾸로 $x \in C(U)$이고 $w$가 $x$에서 $r$로 가며 꼭짓점이 모두 $U$에 속하는 걸음이라 하자. $w$의 꼭짓점 가운데 $\mathrm{pre}$가 가장 작은 것을 $y$라 하자. $w$에서 $y$부터 끝까지는 $y$에서 $r$로 가는 걸음이고 그 위의 모든 꼭짓점의 $\mathrm{pre}$가 $\mathrm{pre}(y)$ 이상이다. NI (3)에 의해 $I(r) \subseteq I(y)$이므로 $\mathrm{post}(r) \le \mathrm{post}(y)$이다. $y \in U$이고 $r$은 $U$에서 $\mathrm{post}$가 가장 크므로 $y = r$이다. 따라서 $\mathrm{pre}(r) \le \mathrm{pre}(x)$이고, $x \in U$이므로 $\mathrm{post}(x) \le \mathrm{post}(r)$이다. 곧 $I(x) \subseteq I(r)$이다. NI (1)의 (ii)에 의해 $r$에서 $x$에 도달할 수 있다. $w$에 의해 $x$에서 $r$에 도달할 수 있으므로 $x \in [r]$이다.

**(2)** $i$에 대한 [[mathematical-induction|귀납법]]으로 $U_i$는 강한 연결 성분 $m - i + 1$개의 합집합이다($1 \le i \le m + 1$). $U_1 = V$는 $m$개의 합집합이다. $i \le m$이고 $U_i$가 그렇다면 성분은 공집합이 아니므로 $U_i \ne \emptyset$이고, (1)에 의해 $C_i$는 $U_i$에 포함되는 성분 하나이다. 서로 다른 성분은 만나지 않으므로 $U_{i+1}$은 나머지 $m - i$개의 합집합이다. 따라서 $U_{m+1} = \emptyset$이고 $C_1, \dots, C_m$은 서로 다른 성분 $m$개, 곧 모든 성분이다.

$(u, v) \in E$, $u \in C_i$, $v \in C_j$이고 $j < i$라 하자. $U_i \subseteq U_j$이므로 $u \in U_j$이다. $v \in C(U_j)$이므로 꼭짓점이 모두 $U_j$에 속하고 $v$에서 $r(U_j)$로 가는 걸음이 있다. 앞에 $(u, v)$를 이으면 $u \in C(U_j) = C_j$이다. $C_i \cap C_j = \emptyset$이므로 모순이다.

**(3)** 두 번째 탐색의 들어간 때를 $\mathrm{pre}'$으로 쓰고, 그 뿌리를 들어간 차례로 $s_1, \dots, s_l$이라 하자. $1 \le i \le m$에 대한 귀납법으로 $i \le l$이고 $s_i = r(U_i)$이며 $s_i$의 자손 전체가 $C_i$임을 보인다. $i$보다 작은 번호에서 성립한다고 하자.

먼저 $U_i$는 $C_1, \dots, C_{i-1}$과 만나지 않으므로 $U_i$의 꼭짓점은 $s_1, \dots, s_{i-1}$의 자손이 아니다. DF (4)에 의해 모든 꼭짓점에는 조상인 뿌리가 있고 $U_i \ne \emptyset$이므로 $s_i$가 있다. $s_i$를 고르기 직전에 이미 들어간 꼭짓점이 꼭 $C_1 \cup \cdots \cup C_{i-1}$임을 보이자. 그때 들어간 꼭짓점 $x$의 조상인 뿌리 $s_j$에서는 $\mathrm{pre}'(s_j) \le \mathrm{pre}'(x) < \mathrm{pre}'(s_i)$이므로 $j < i$이고 $x \in C_j$이다. 거꾸로 $x \in C_j$이고 $j < i$이면 $x$는 $s_j$의 자손이고, 조상인 뿌리는 하나뿐이므로 $s_i$의 자손이 아니다. 쌓아 둔 열이 비어 있으므로 $s_j$는 그때 이미 나온 꼭짓점이고, DF (4)에 의해 $x$에는 $s_j$에서 나오기 전에 들어갔다.

따라서 그때 들어가지 않은 꼭짓점 전체는 $U_i$이고, 고르는 차례가 $\mathrm{post}$가 줄어드는 차례이므로 $s_i = r(U_i)$이다. 또 $\mathrm{pre}'(x) \ge \mathrm{pre}'(s_i)$인 것은 정확히 $x \in U_i$일 때이다. NI (1)의 (ii)와 (3)을 $D^r$의 탐색에 쓰면, $x$가 $s_i$의 자손인 것은 정확히 $D^r$에 $s_i$에서 $x$로 가고 꼭짓점이 모두 $U_i$에 속하는 걸음이 있을 때이다. [[adjacency-list|인접 목록]]의 (3)에 의해 이것은 $D$에 $x$에서 $s_i$로 가고 꼭짓점이 모두 $U_i$에 속하는 걸음이 있다는 것, 곧 $x \in C_i$라는 것이다.

$i = m$까지 마치면 $s_1, \dots, s_m$의 자손이 $V$ 전체이다. 뿌리의 조상인 뿌리는 자기 자신뿐이므로 다른 뿌리는 없고 $l = m$이다.

**(4)** DF (1)에 의해 두 탐색은 각각 $|E|$개의 칸을 읽는다($D^r$의 화살표도 $|E|$개이다). 인접 목록의 (2)에 의해 $D^r$의 목록을 만들 때 $|E|$개를 읽는다. 읽은 칸의 개수를 비용으로 세는 것은 [[algorithm-and-step-count|알고리즘과 걸음 수]]의 뜻이다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프의 성분 찾기]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,3)$, $(4,6)$, $(5,6)$, $(7,5)$인 $D_0$을 번호가 작은 것부터 고르며 탐색하면 나온 때가 줄어드는 차례는 다음과 같습니다.

| $v$ | $\mathrm{post}$ | $D_0^r$의 목록 |
|---|---|---|
| $7$ | $14$ | $\varepsilon$ |
| $1$ | $12$ | $\varepsilon$ |
| $2$ | $11$ | $1, 3$ |
| $4$ | $10$ | $2$ |
| $3$ | $9$ | $1, 4$ |
| $5$ | $8$ | $3, 7$ |
| $6$ | $7$ | $4, 5$ |

이 차례로 고르며 $D_0^r$을 탐색합니다. 줄마다 뿌리 하나에서 시작해 쌓아 둔 열이 빌 때까지입니다.

| 뿌리 | 적은 기록 | 성분 |
|---|---|---|
| $7$ | $(_7\ )_7$ | $\{7\}$ |
| $1$ | $(_1\ )_1$ | $\{1\}$ |
| $2$ | $(_2\ (_3\ (_4\ )_4\ )_3\ )_2$ | $\{2, 3, 4\}$ |
| $5$ | $(_5\ )_5$ | $\{5\}$ |
| $6$ | $(_6\ )_6$ | $\{6\}$ |

$2$에서는 $1$을 읽지만 이미 들어간 꼭짓점이고, $3$을 읽어 들어갑니다. $3$에서는 $1$을 지나치고 $4$로 들어가며, $4$에서 읽은 $2$는 이미 들어간 꼭짓점입니다. $5$에서 읽는 $3$과 $7$, $6$에서 읽는 $4$와 $5$도 모두 이미 들어간 꼭짓점입니다. 읽은 칸은 $9 + 9 + 9 = 27$개입니다.

성분 사이의 화살표는 $\{1\}$에서 $\{2, 3, 4\}$로, $\{2, 3, 4\}$에서 $\{5\}$와 $\{6\}$으로, $\{5\}$에서 $\{6\}$으로, $\{7\}$에서 $\{5\}$로 갑니다. 모두 표의 위에서 아래로 가므로 (2)의 마지막 문장과 맞습니다.
:::

:::counterexample[나온 때가 가장 작은 꼭짓점부터 고르면 안 되는 예]
화살표가 $(1, 2)$ 하나이면 기록은 $(_1\ (_2\ )_2\ )_1$이고 나온 때가 가장 작은 꼭짓점은 $2$입니다. $2$로 갈 수 있는 꼭짓점을 모으면 $\{1, 2\}$가 되지만 성분은 $\{1\}$과 $\{2\}$입니다.
:::

:::counterexample[뒤집지 않고 가장 먼저 나온 꼭짓점부터 탐색하면 안 되는 예]
가장 늦게 나온 꼭짓점이 들어오는 길이 없는 성분에 있다면, 가장 먼저 나온 꼭짓점은 나가는 길이 없는 성분에 있고 $D$를 그대로 탐색해도 될 것 같습니다. 그렇지 않습니다. 화살표가 $(1, 2)$, $(2, 1)$, $(1, 3)$이면 기록은 $(_1\ (_2\ )_2\ (_3\ )_3\ )_1$이고 가장 먼저 나온 것은 $2$입니다. $D$에서 $2$에서 갈 수 있는 꼭짓점은 $1, 2, 3$ 모두이지만 성분은 $\{1, 2\}$와 $\{3\}$입니다.
:::

## 역사와 맥락

출처(Erickson, p.240)에 따르면 이 알고리즘은 1978년에 라오 코사라주가 발견했으나 발표하지 않았고, 1981년에 미카 샤리르가 독립적으로 다시 발견했습니다.

## 확인 질문

:::check[$D$가 비순환 유향그래프이면 두 번째 탐색의 뿌리는 몇 개이고 어떤 차례로 나오나요?]
성분이 모두 꼭짓점 하나이므로 뿌리는 $n$개입니다. 뿌리의 차례는 나온 때가 줄어드는 차례이고, 이것은 [[topological-sort|위상 정렬]]의 (2)의 위상 차례입니다.
:::

:::check[두 번째 탐색을 너비 우선 탐색으로 바꾸어도 되나요?]
됩니다. 남은 꼭짓점 $U_i$ 안에서 $D^r$의 화살표를 따라 $r(U_i)$에서 도달할 수 있는 것을 모두 모으기만 하면 되고, 그것이 $C(U_i)$입니다. 첫 번째 탐색은 나온 때가 필요하므로 깊이 우선이어야 합니다.
:::
