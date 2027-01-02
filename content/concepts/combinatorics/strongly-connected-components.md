---
title: 강한 연결 성분
title_en: Strongly Connected Components
aliases: [강연결 성분, 강한 성분, 압축 유향그래프, 서로 도달할 수 있다, strong component, strongly connected component, condensation, SCC]
kind: theorem
field: combinatorics
msc: ["05C20", "05C40"]
level: undergrad
summary: 유향그래프에서 서로 도달할 수 있는 꼭짓점끼리 묶은 것을 강한 연결 성분이라 한다. 성분 하나를 점 하나로 줄이면 비순환 유향그래프가 되고, 어디에서 어디로 갈 수 있는지는 줄인 유향그래프에서도 같다.
requires: [codes-of-graphs-and-reachability, adjacency-list, cycle-detection-by-dfs, components-of-a-graph, equivalence-relation, equivalence-class, equivalence-classes-form-a-partition, mathematical-induction]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6.5절 Strong Connectivity, p.237–238; 6.6절 Lemma 6.2 의 증명, p.238; 6장 Exercises 0(b)–(d), p.244"
    checked: original
    note: "강한 연결 성분을 서로 도달할 수 있다는 동치관계의 동치류로 정하고, 성분을 점으로 줄인 유향그래프 scc(G)가 비순환이라고 적는다. 줄인 것이 비순환이라는 것, 뒤집은 것의 줄인 것이 줄인 것의 뒤집은 것이라는 것, 도달이 줄인 것에서도 같다는 것은 연습문제 0 의 (b), (c), (d)에서 증명하라고 한다. (2)는 Lemma 6.2 의 증명의 첫 문단에 있다. 성분들을 위상 차례로 늘어놓을 수 있다는 것도 p.238 에 있고 직관에 적은 것과 같다. p.237 은 비순환인 것과 성분이 모두 한 꼭짓점인 것이 같다고 적는데, 이 사이트의 유향그래프는 고리를 허용하므로 (4)에는 고리가 없다는 조건을 더했다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "Connectivity Terminology, src/S93.xml:19–23"
    checked: original
    note: "두 꼭짓점이 양쪽 방향으로 모두 경로로 이어지면 강하게 연결되었다고 하고, 무향 그래프에서는 강하게 연결된 것과 연결된 것이 같다고 적는다. (6)이 이것을 성분으로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이다. 걸음, 고리, 도달할 수 있다는 것, $D_G$는 그 항목의 것이고, 순환과 비순환 유향그래프는 [[cycle-detection-by-dfs|순환의 판정]]의 것이다. $u, v \in V$에 대하여 $u$에서 $v$에도, $v$에서 $u$에도 도달할 수 있을 때 $u \approx v$로 쓰고 $u$와 $v$가 **서로 도달할 수 있다**고 한다. 다음이 성립한다.

1. (강한 연결 성분) $\approx$는 $V$ 위의 [[equivalence-relation|동치관계]]이다. 그 [[equivalence-class|동치류]]를 $D$의 **강한 연결 성분**(strongly connected component)이라 하고, $v$가 속한 것을 $[v]$로 쓴다. 강한 연결 성분 전체 $\mathcal{C}$는 $V$의 분할이다.
2. (성분 안의 걸음) $C \in \mathcal{C}$이고 $u, v \in C$이면, $u$에서 $v$로 가는 모든 걸음의 꼭짓점은 모두 $C$에 속한다.
3. (줄인 유향그래프) 성분을 꼭짓점으로 하고, $C \ne C'$이며 $(u, v) \in E$인 $u \in C$, $v \in C'$이 있는 순서쌍 $(C, C')$ 전체를 화살표로 하는 유향그래프를 $D$의 **압축 유향그래프**(condensation)라 하고 $\overline{D}$로 쓴다.
   - (i) $\overline{D}$는 비순환 유향그래프이다.
   - (ii) $D$에서 $u$에서 $v$에 도달할 수 있는 것은 정확히 $\overline{D}$에서 $[u]$에서 $[v]$에 도달할 수 있을 때이다.
4. (비순환과 성분) $D$가 비순환 유향그래프인 것은 정확히 $D$에 고리가 없고 모든 강한 연결 성분이 꼭짓점 하나로 되어 있을 때이다.
5. (거꾸로 하기) $D^r$이 [[adjacency-list|거꾸로 한 유향그래프]]이면 $D^r$의 강한 연결 성분은 $D$의 강한 연결 성분과 같고, $\overline{D^r} = (\overline{D})^r$이다.
6. (그래프) $G$가 그래프이면 $D_G$의 강한 연결 성분은 $G$의 [[components-of-a-graph|연결 성분]]과 같다.
:::

:::english
Let $D = (V, E)$ be a directed graph. Walks, loops, reachability and $D_G$ are as in "codes of graphs and the reachability problem", and cycles and directed acyclic graphs are those of "detecting cycles". For $u, v \in V$ we write $u \approx v$ and say that $u$ and $v$ are **mutually reachable** if $v$ is reachable from $u$ and $u$ is reachable from $v$. The following hold.

1. (Strong components) $\approx$ is an equivalence relation on $V$. Its equivalence classes are called the **strongly connected components** of $D$, and the one containing $v$ is written $[v]$. The set $\mathcal{C}$ of all strongly connected components is a partition of $V$.
2. (Walks inside a component) If $C \in \mathcal{C}$ and $u, v \in C$, then all vertices of every walk from $u$ to $v$ belong to $C$.
3. (Contracted graph) The directed graph whose vertices are the components and whose arcs are the ordered pairs $(C, C')$ with $C \ne C'$ for which there are $u \in C$, $v \in C'$ with $(u, v) \in E$ is called the **condensation** of $D$ and is written $\overline{D}$.
   - (i) $\overline{D}$ is a directed acyclic graph.
   - (ii) $v$ is reachable from $u$ in $D$ if and only if $[v]$ is reachable from $[u]$ in $\overline{D}$.
4. (Acyclicity and components) $D$ is a directed acyclic graph if and only if $D$ has no loops and every strongly connected component consists of one vertex.
5. (Reversal) If $D^r$ is the reversal of $D$, then the strongly connected components of $D^r$ are the same as those of $D$, and $\overline{D^r} = (\overline{D})^r$.
6. (Graphs) If $G$ is a graph, the strongly connected components of $D_G$ are the same as the connected components of $G$.
:::

## 직관

일방통행 도로만 있는 도시에서, 갔다가 돌아올 수 있는 곳끼리 한 동네로 묶는다고 합시다. 이 동네가 강한 연결 성분입니다. 동네 안에서는 어디서든 어디로든 갈 수 있습니다. 동네를 한번 떠나면 돌아오지 못합니다. 돌아올 수 있었다면 떠나서 들른 곳도 같은 동네였을 것입니다.

그래서 동네 하나를 점 하나로 줄여 그린 지도에는 순환이 없습니다. 어떤 유향그래프이든 두 겹으로 볼 수 있다는 뜻입니다. 안쪽 겹은 서로 오갈 수 있는 성분이고, 바깥 겹은 한쪽으로만 흐르는 비순환 유향그래프입니다. 순환이 있는 유향그래프에는 [[topological-sort|위상 차례]]가 없지만, 줄인 것은 꼭짓점에 번호를 붙이면 위상 차례로 늘어놓을 수 있습니다.

그래프의 변은 양쪽으로 다닐 수 있으므로 갈 수 있으면 돌아올 수도 있습니다. 그래서 그래프에서는 동네가 보통의 연결 성분이고, 동네 사이에는 길이 없습니다.

## 증명

:::idea
걸음은 이을 수 있으므로 서로 도달할 수 있다는 것은 동치관계이다. 성분에서 나갔다가 돌아오는 걸음이 있으면 도중의 꼭짓점도 모두 서로 도달할 수 있어 같은 성분에 든다.
:::

:::hint
(3)의 (i)은 $\overline{D}$의 순환의 첫 화살표 $(C_0, C_1)$을 보고, $C_1$에서 $C_0$으로 돌아오는 길이 있다는 것을 써라.
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (i)에 의해 모든 꼭짓점은 자기 자신에 도달할 수 있고, 걸음은 이을 수 있다. 이것을 "걸음 잇기"라 부른다.

**(1)** $v \approx v$는 길이 $0$인 걸음에서 나온다. $u \approx v$이면 $v \approx u$인 것은 정의가 두 꼭짓점에 대해 대칭이기 때문이다. $u \approx v$, $v \approx x$이면 걸음 잇기에 의해 $u$에서 $x$에, $x$에서 $u$에 도달할 수 있다. 분할이라는 것은 [[equivalence-classes-form-a-partition|동치류 전체가 분할이라는 정리]]이다.

**(2)** $w$가 $u$에서 $v$로 가는 걸음이고 $x$가 그 위의 꼭짓점이라 하자. $w$의 앞부분으로 $u$에서 $x$에 가고, 뒷부분으로 $x$에서 $v$에 간 뒤 $v$에서 $u$에 간다. 따라서 $x \approx u$이고 $x \in C$이다.

**(3)** (ii) $D$에 $u$에서 $v$로 가는 길이 $k$인 걸음 $w$가 있다고 하자. $i$에 대한 [[mathematical-induction|귀납법]]으로 $\overline{D}$에서 $[u]$에서 $[w(i)]$에 도달할 수 있다. $i = 0$이면 같은 꼭짓점이다. $i - 1$에서 성립하면, $[w(i)] = [w(i-1)]$이거나 $([w(i-1)], [w(i)])$가 $\overline{D}$의 화살표이므로 $i$에서도 성립한다.

거꾸로 $(C, C')$이 $\overline{D}$의 화살표이면 모든 $x \in C$에서 모든 $y \in C'$에 $D$에서 도달할 수 있다. $(u', v') \in E$인 $u' \in C$, $v' \in C'$을 잡아 $x$에서 $u'$으로, $v'$으로, $y$로 이으면 된다. 같은 성분의 두 꼭짓점 사이에도 도달할 수 있다. 따라서 $\overline{D}$의 걸음의 길이에 대한 귀납법과 걸음 잇기에 의해, $\overline{D}$에서 $[u]$에서 $[v]$에 도달할 수 있으면 $D$에서 $u$에서 $v$에 도달할 수 있다.

(i) $\overline{D}$에 길이 $k \ge 1$인 순환 $C_0, C_1, \dots, C_k = C_0$이 있다고 하자. $(C_0, C_1)$이 화살표이므로 $C_0 \ne C_1$이다. $u \in C_0$, $v \in C_1$을 잡자. $\overline{D}$에서 $C_0$에서 $C_1$에 도달할 수 있고, 걸음 $C_1, \dots, C_k$로 $C_1$에서 $C_0$에 도달할 수 있다. (ii)에 의해 $u \approx v$이므로 $C_0 = C_1$이다. 모순이다.

**(4)** $D$가 비순환이면 고리는 순환이므로 없고, 순환의 판정의 (1)의 (ii)에 의해 $u \approx v$이면 $u = v$이다. 거꾸로 고리가 없고 성분이 모두 꼭짓점 하나라 하고, $c$가 길이 $k \ge 1$인 순환이라 하자. $c(0)$에서 $c(1)$에, $c(1)$에서 $c(k) = c(0)$에 도달할 수 있으므로 $c(0) \approx c(1)$이고 $c(0) = c(1)$이다. 그러면 $(c(0), c(0)) \in E$가 고리이므로 모순이다.

**(5)** [[adjacency-list|인접 목록]]의 (3)에 의해 $D^r$에서 $u$에서 $v$에 도달할 수 있는 것은 정확히 $D$에서 $v$에서 $u$에 도달할 수 있을 때이다. 따라서 두 유향그래프의 $\approx$가 같고 성분이 같다. $C \ne C'$일 때 $(C, C')$이 $\overline{D^r}$의 화살표인 것은 정확히 $(v, u) \in E$인 $u \in C$, $v \in C'$이 있을 때, 곧 $(C', C)$가 $\overline{D}$의 화살표일 때이다.

**(6)** 그래프의 부호와 도달 문제의 (1)의 (iii)에 의해 $D_G$의 걸음은 $G$의 걸음이다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]에서 이어져 있다는 것은 걸음이 있다는 것이고 대칭이므로, $D_G$에서 $u \approx v$인 것은 정확히 $G$에서 $u$와 $v$가 이어져 있을 때이다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프의 성분]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,3)$, $(4,6)$, $(5,6)$, $(7,5)$인 $D_0$에는 순환 $2, 4, 3, 2$가 있으므로 $2, 3, 4$는 서로 도달할 수 있습니다. $1$과 $7$로는 들어오는 화살표가 없고, $6$에서는 나가는 화살표가 없습니다. $5$에서는 $6$으로만 갑니다. 그래서 성분은 다섯입니다.
$$
\{1\},\quad \{2, 3, 4\},\quad \{5\},\quad \{6\},\quad \{7\}
$$
$S = \{2, 3, 4\}$로 쓰면 압축 유향그래프의 화살표는 다음과 같습니다.

| $\overline{D_0}$의 화살표 | 온 곳 |
|---|---|
| $(\{1\}, S)$ | $(1,2)$, $(1,3)$ |
| $(S, \{5\})$ | $(3,5)$ |
| $(S, \{6\})$ | $(4,6)$ |
| $(\{5\}, \{6\})$ | $(5,6)$ |
| $(\{7\}, \{5\})$ | $(7,5)$ |

$D_0$의 화살표 가운데 $(2,4)$, $(3,2)$, $(4,3)$은 $S$ 안에 있어 사라졌습니다. 남은 것에는 순환이 없습니다.
:::

:::counterexample[성분이 모두 한 점인데 순환이 있는 예]
$V = \{1\}$이고 $E = \{(1, 1)\}$이면 성분은 $\{1\}$ 하나입니다. 그러나 고리는 길이 $1$인 순환이므로 비순환 유향그래프가 아닙니다. (4)에서 고리가 없다는 조건을 뺄 수 없습니다. 압축 유향그래프에는 이 고리가 남지 않습니다.
:::

:::counterexample[화살표로 이어져 있어도 한 성분이 아닌 예]
화살표가 $(1, 2)$ 하나이면 $1$에서 $2$로 갈 수 있지만 돌아올 수 없으므로 성분은 $\{1\}$과 $\{2\}$입니다. 방향을 잊고 그래프로 보면 연결 성분은 하나입니다.
:::

## 확인 질문

:::check[화살표 하나를 더하면 강한 연결 성분의 개수는 어떻게 바뀌나요?]
그대로이거나 줄어듭니다. 도달할 수 있던 것은 여전히 도달할 수 있으므로 성분들이 합쳐질 뿐입니다. 한꺼번에 여럿이 합쳐질 수도 있습니다. 화살표가 $(1, 2)$, $(2, 3)$이면 성분이 셋인데, $(3, 1)$을 더하면 하나가 됩니다.
:::

:::check[꼭짓점이 둘 이상인 성분에는 언제나 순환이 있나요?]
있습니다. 다른 두 꼭짓점 $u$, $v$를 오가는 걸음을 이으면 길이가 $1$ 이상인 닫힌 걸음이고, [[cycle-detection-by-dfs|순환의 판정]]의 (1)의 (i)에 의해 그 안에 순환이 있습니다. (2)에 의해 그 순환의 꼭짓점은 모두 그 성분에 속합니다.
:::
