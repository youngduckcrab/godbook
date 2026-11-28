---
title: 국소 경로연결 공간
title_en: Locally Path-Connected Spaces
aliases: [국소 경로연결, 국소경로연결, locally path-connected space, locally path-connected, locally path-connected at a point]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 점의 모든 근방 안에 그 점의 경로연결인 근방이 있을 때 공간이 그 점에서 국소 경로연결이라 하고, 모든 점에서 그러면 국소 경로연결 공간이라 한다. 국소 경로연결인 것은 모든 열린집합의 경로 성분이 열린집합이라는 것과 같고, 그래서 국소 경로연결 공간의 경로 성분은 열린집합이면서 닫힌집합이다. 열린 부분공간도 국소 경로연결이고, 국소 경로연결이면 국소 연결이다.
requires: [set, subset, set-operations, power-set, family-of-sets, topological-space, topology-examples, neighborhood, closed-set, interior-and-closure, subspace-topology, metric-subspace-topology, continuous-map, connected-space, totally-disconnected-space, locally-connected-space, continuous-path, path-connected-space, continuous-image-of-path-connected, path-component]
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절: Definition (content/connectedness.tex:193–195); Connected components and path-connected components 절: Lemma 와 증명 (273–278); Definitions 절의 근방의 정의 (content/topological-spaces.tex:575); 연습문제 2.2 (content/exercises.tex:76)"
    checked: original
    note: "정의는 출처 Definition(193–195: x 의 모든 근방이 x 의 경로연결인 근방을 포함하면 x 에서 locally path-connected, 모든 점에서 그러면 locally path-connected)과 같고, 출처의 근방도 x 를 포함하는 열린집합이다(topological-spaces.tex:575). 출처 Lemma(273–278)는 국소 경로연결이면 경로 성분이 모두 열려 있다고 진술하고, 증명(277)에서 x 의 경로연결인 근방 U 를 하나 잡아 U 가 x 의 경로 성분에 든다는 것으로 x ∈ Int P 를 보인다. 이 항목의 (1)은 그것을 열린집합 W 의 경로 성분으로 넓힌 것이고, 증명은 같은 길이다. (1)의 '닫혀 있다', (2)의 (b)이면 (a), (3), (4)는 출처에 명제로 없다(검색어 'locally path', 'locally (path-)connected', 'open subset', 'neighbourhood' 로 connectedness.tex 와 exercises.tex 전체를 찾고, exercises.tex 의 Set #2 를 처음부터 끝까지 읽었다). 예시 '두 덩어리로 된 네 점 공간'의 위상은 출처 연습문제 2.2(exercises.tex:76: {a, b, c} 위의 위상 {∅, {a, b}, {c}, X} 가 연결인지, 경로연결인지 묻는다)와 같이 두 열린 덩어리로 나뉜 위상이고, 덩어리 하나가 밀착위상이라 경로연결이라는 발상이 같다."
  - ref: stacks-project-topology
    loc: "Connected components 절: Definition 04MD (topology.tex:813–817)"
    checked: original
    note: "출처는 국소 연결만 정의하고(Definition 04MD) 경로와 국소 경로연결은 다루지 않는다(topology.tex 전체에서 'path' 로 찾으면 0건). 이 항목의 정의는 위상수학 2 의 locally-connected-space 의 정의에서 '연결'을 '경로연결'로 바꾼 꼴이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 근방은 [[neighborhood]]의 것이며, 닫힌집합은 [[closed-set]]의 것이다. 부분공간 위상 $\mathcal{T}|_W$와 "$W$에서 열린"은 [[subspace-topology]]의 것이다. 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 경로 성분과 "$W$에서 $x$를 포함하는 경로 성분"은 [[path-component|경로 성분]]의 것이다. 국소 연결은 [[locally-connected-space|국소 연결 공간]]의 것이고, 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이며, 이산위상과 밀착위상은 [[topology-examples]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**국소 경로연결.** $x \in X$라 하자. $X$가 **$x$에서 국소 경로연결**(locally path-connected at $x$)인 것은 정확히 $x$의 모든 근방 $U$에 대하여 $V \subseteq U$이고 $X$의 경로연결 부분집합인 $x$의 근방 $V$가 있을 때이다. $X$가 **국소 경로연결**(locally path-connected)인 것은 정확히 $X$의 모든 점에서 국소 경로연결일 때이고, 이때 $X$를 **국소 경로연결 공간**이라 한다.

다음이 성립한다.

1. (열린집합의 경로 성분은 열려 있다) $X$가 국소 경로연결이고 $W$가 $X$의 열린집합이면, 부분공간 위상을 준 $W$의 경로 성분은 모두 $X$의 열린집합이다. 특히 ($W = X$로 두면) $X$의 경로 성분은 모두 $X$의 열린집합이고, 또 $X$의 닫힌집합이다. 곧 열린집합이면서 닫힌집합이다.
2. (판정) 다음 둘은 서로 같은 말이다.
   - (a) $X$는 국소 경로연결이다.
   - (b) $X$의 모든 열린집합 $W$에 대하여, 부분공간 위상을 준 $W$의 경로 성분은 모두 $X$의 열린집합이다.
3. (열린 부분공간) $X$가 국소 경로연결이고 $W$가 $X$의 열린집합이면, 부분공간 위상을 준 $W$도 국소 경로연결이다.
4. (국소 연결) $x \in X$이고 $X$가 $x$에서 국소 경로연결이면 $X$는 $x$에서 국소 연결이다. 따라서 국소 경로연결 공간은 국소 연결 공간이다.
5. (예)
   - (i) $X = \emptyset$이면 $X$는 국소 경로연결이다. 이산위상이나 밀착위상을 준 $X$는 국소 경로연결이다.
   - (ii) $X$가 완전 비연결이고 $x \in X$이며 $\{x\}$가 $X$의 열린집합이 아니면, $X$는 $x$에서 국소 경로연결이 아니다. 특히 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$와 $\mathbb{R} - \mathbb{Q}$, 그리고 아래끝 위상의 $\mathbb{R}_l$은 어느 점에서도 국소 경로연결이 아니다.
:::

:::english
Topological spaces, open sets and the local criterion for open sets are as in the entry on topological spaces, neighborhoods are as in the entry on neighborhoods, and closed sets are as in the entry on closed sets. The subspace topology $\mathcal{T}|_W$ and "open in $W$" are as in the entry on the subspace topology. Path-connected subsets are as in the entry on path-connected spaces, and path components and "the path component of $W$ containing $x$" are as in the entry on path components. Local connectedness is as in the entry on locally connected spaces, total disconnectedness is as in the entry on totally disconnected spaces, and the discrete and indiscrete topologies are as in the entry on examples of topologies. Below, $(X, \mathcal{T})$ is a topological space.

**Local path-connectedness.** Let $x \in X$. $X$ is **locally path-connected at $x$** exactly when for every neighborhood $U$ of $x$ there is a neighborhood $V$ of $x$ with $V \subseteq U$ that is a path-connected subset of $X$. $X$ is **locally path-connected** exactly when it is locally path-connected at every point of $X$, and then $X$ is called a **locally path-connected space**.

The following hold.

1. (Path components of open sets are open) If $X$ is locally path-connected and $W$ is an open subset of $X$, then every path component of $W$, with the subspace topology, is an open subset of $X$. In particular (taking $W = X$), every path component of $X$ is an open subset of $X$, and it is also a closed subset of $X$; that is, it is both open and closed.
2. (Criterion) The following two are equivalent.
   - (a) $X$ is locally path-connected.
   - (b) For every open subset $W$ of $X$, every path component of $W$, with the subspace topology, is an open subset of $X$.
3. (Open subspaces) If $X$ is locally path-connected and $W$ is an open subset of $X$, then $W$ with the subspace topology is also locally path-connected.
4. (Local connectedness) If $x \in X$ and $X$ is locally path-connected at $x$, then $X$ is locally connected at $x$. Hence a locally path-connected space is a locally connected space.
5. (Examples)
   - (i) If $X = \emptyset$, then $X$ is locally path-connected. $X$ with the discrete or the indiscrete topology is locally path-connected.
   - (ii) If $X$ is totally disconnected, $x \in X$ and $\{x\}$ is not an open subset of $X$, then $X$ is not locally path-connected at $x$. In particular, $\mathbb{Q}$ and $\mathbb{R} - \mathbb{Q}$ with the subspace topology of the standard topology, and $\mathbb{R}_l$ with the lower limit topology, are locally path-connected at no point.
:::

## 직관

[[locally-connected-space|국소 연결]]이 "점 가까이를 아무리 좁게 보아도 한 덩어리인 열린 조각이 있다"는 것이었다면, 국소 경로연결은 "점 가까이를 아무리 좁게 보아도 그 안에서 걸어서 오갈 수 있는 열린 조각이 있다"는 것입니다. 비유하자면 어디에 서 있든, 아무리 작은 울타리를 쳐도 울타리 안에 내가 선 자리를 품고 안에서 어디로든 걸어갈 수 있는 마당이 있는 땅입니다. "어디에 서 있든"이 모든 점 $x$에, "아무리 작은 울타리"가 $x$의 모든 근방 $U$에, "마당"이 $U$ 안의 경로연결인 근방 $V$에 맞습니다.

국소 경로연결이 쓸모 있는 까닭은 (1)입니다. 경로 성분의 점 $y$마다 경로연결인 근방이 있고, 그 근방은 $y$와 함께 걸어서 오갈 수 있으므로 $y$의 경로 성분에 통째로 들어갑니다([[path-component|경로 성분]]의 (5)). 그래서 경로 성분은 열린집합이 됩니다. 나머지 경로 성분들도 열려 있으므로 그 합집합인 여집합도 열려 있고, 경로 성분은 닫힌집합이기도 합니다.

경로연결이면 연결이므로 국소 경로연결이면 국소 연결입니다((4)). 거꾸로는 이 항목이 다루지 않습니다.

## 성질의 증명

:::proof
아래에서 "경로 성분 (5)"처럼 쓴 것은 [[path-component]]의 번호이고, "경로연결 (1)"처럼 쓴 것은 [[path-connected-space]]의 번호이다.

**(1).** $P$가 $W$의 경로 성분이고 $y \in P$라 하자. $W$는 열린집합이고 $y \in W$이므로 $W$는 $y$의 근방이다. $X$가 $y$에서 국소 경로연결이므로 $V \subseteq W$이고 $X$의 경로연결 부분집합인 $y$의 근방 $V$가 있다. 경로연결 (1)의 둘째 문장에 의해 $V$는 $(W, \mathcal{T}|_W)$의 경로연결 부분집합이고, $y \in V \cap P$이므로 공간 $W$에서 경로 성분 (5)의 둘째 문장에 의해 $V \subseteq P$이다. 곧 $P$의 모든 점 $y$에 대하여 $y \in V$이고 $V \subseteq P$인 $X$의 열린집합 $V$가 있으므로, [[topological-space]]의 (3)에 의해 $P$는 $X$의 열린집합이다.

$W = X$이면 [[subspace-topology]]의 (7)의 (i)에 의해 $\mathcal{T}|_X = \mathcal{T}$이므로 $W$의 경로 성분은 $X$의 경로 성분이고, 방금 보인 것에 의해 열린집합이다. $P$가 $X$의 경로 성분이라 하고
$$
\begin{aligned} & \mathcal{U} = \{Q \in \mathscr{P}(X) : Q \text{는 } X \text{의} \\ & \quad \text{경로 성분이고 } Q \ne P\} \end{aligned}
$$
로 두자. 이것은 조건으로 정한 집합족이고 원소가 모두 열린집합이므로 위상의 조건 (ii)에 의해 $\bigcup \mathcal{U}$는 열린집합이다. $X - P = \bigcup \mathcal{U}$임을 보인다. $z \in X - P$이면 경로 성분 (3)에 의해 $z$를 원소로 갖는 경로 성분 $Q$가 있고, $z \notin P$이므로 $Q \ne P$이며 $z \in \bigcup \mathcal{U}$이다. 거꾸로 $z \in Q \in \mathcal{U}$이면 경로 성분 (3)에 의해 서로 다른 두 경로 성분 $Q$와 $P$는 만나지 않으므로 $z \notin P$이다. 따라서 $X - P$는 열린집합이고, [[closed-set]]의 정의에 의해 $P$는 닫힌집합이다.

**(2).** (a)이면 (b)는 (1)이다.

(b)이면 (a). $x \in X$이고 $U$가 $x$의 근방이라 하자. $U$는 열린집합이므로, $U$에서 $x$를 포함하는 경로 성분을 $E$라 하면 (b)에 의해 $E$는 $X$의 열린집합이다. 경로 성분 (4)에 의해 $x \in E$이고 $E$는 $U$의 경로연결 부분집합이며, 경로연결 (1)의 둘째 문장에 의해 $X$의 경로연결 부분집합이다. 또 $E \subseteq U$이다. 곧 $E$는 $E \subseteq U$이고 $X$의 경로연결 부분집합인 $x$의 근방이다. 따라서 $X$는 $x$에서 국소 경로연결이고, $x$는 아무 점이었으므로 국소 경로연결이다.

**(3).** $x \in W$이고 $U$가 $(W, \mathcal{T}|_W)$에서 $x$의 근방이라 하자. $W$는 $X$에서 열려 있으므로 [[subspace-topology]]의 (3)의 (ii)에 의해 $U$는 $X$의 열린집합이고, $X$에서 $x$의 근방이다. $X$가 $x$에서 국소 경로연결이므로 $V \subseteq U$이고 $X$의 경로연결 부분집합인 $X$에서의 $x$의 근방 $V$가 있다. $V \subseteq U \subseteq W$이고 $V$는 $X$에서 열려 있으므로, [[subspace-topology]]의 (3)의 (i)에 의해 $W$에서 열려 있고 $W$에서 $x$의 근방이다. 경로연결 (1)의 둘째 문장에 의해 $V$는 $W$의 경로연결 부분집합이다. 따라서 $W$는 $x$에서 국소 경로연결이다.

**(4).** $U$가 $x$의 근방이면 $V \subseteq U$이고 $X$의 경로연결 부분집합인 $x$의 근방 $V$가 있고, 경로연결 (3)에 의해 $V$는 $X$의 연결 부분집합이다. 따라서 $X$는 $x$에서 국소 연결이다. 둘째 문장은 이것을 모든 점에서 쓴 것이다.

**(5).** (i) $X = \emptyset$이면 따질 점이 없다. 이산위상이면 $x \in X$와 $x$의 근방 $U$에 대하여 $\{x\}$는 열린집합이고 $\{x\} \subseteq U$이며, 경로연결 (4)의 (i)에 의해 경로연결 부분집합이다. 밀착위상이면 [[neighborhood]]의 (5)에 의해 $x$의 근방은 $X$뿐이고, 경로연결 (4)의 (ii)와 (1)의 셋째 문장에 의해 $X$는 $X$의 경로연결 부분집합이므로 $V = X$로 두면 된다.

(ii) $X$가 $x$에서 국소 경로연결이라면 (4)에 의해 $x$에서 국소 연결이고, [[locally-connected-space]]의 (5)의 첫 문장에 의해 $\{x\}$는 열린집합이다. 이것은 가정에 어긋난다. 세 공간은 [[locally-connected-space]]의 (5)의 셋째 문장에 의해 어느 점에서도 국소 연결이 아니므로, (4)의 대우에 의해 어느 점에서도 국소 경로연결이 아니다.
:::

## 예시와 반례

:::example[두 덩어리로 된 네 점 공간]
서로 다른 네 점의 $X = \{a, b, c, d\}$에 $\mathcal{T} = \{\emptyset, \{a, b\}, \{c, d\}, X\}$를 줍시다. 원소끼리의 합집합과 교집합이 다시 $\mathcal{T}$의 원소이고 $\emptyset, X \in \mathcal{T}$이므로 위상입니다. $\{a, b\}$의 부분공간 위상은 원소마다 $\{a, b\}$와의 교집합을 구한 $\{\emptyset, \{a, b\}\}$, 곧 밀착위상이므로 [[path-connected-space]]의 (4)의 (ii)에 의해 $\{a, b\}$는 경로연결 부분집합이고, 같은 까닭으로 $\{c, d\}$도 그렇습니다. 점 $a$의 근방은 $\{a, b\}$와 $X$이고 둘 다 경로연결인 근방 $\{a, b\}$를 품으므로 $X$는 $a$에서 국소 경로연결입니다. $b$, $c$, $d$에서도 같은 방법으로 국소 경로연결입니다.

경로 성분은 $\{a, b\}$와 $\{c, d\}$입니다. [[path-component]]의 (5)에 의해 $\{a, b\}$는 $a$를 포함하는 경로 성분 $P$에 들어갑니다. $P$가 $c$를 품는다면 $a$에서 $c$로 가는 연속 경로가 있고, 그 상은 연결이므로([[continuous-path]]의 (6)) [[connected-space]]의 (4)의 (ii)에 의해 서로소이고 합집합이 $X$인 두 열린집합 $\{a, b\}$, $\{c, d\}$ 가운데 한쪽에 들어가야 하는데, $a$와 $c$를 함께 품는 쪽이 없습니다. $d$도 같으므로 $P = \{a, b\}$이고, 같은 방법으로 $c$를 포함하는 경로 성분은 $\{c, d\}$입니다. (1)이 말하듯 둘 다 열린집합이면서 닫힌집합입니다.
:::

:::counterexample[연속인 전단사가 국소 경로연결을 옮기지 않는 예]
$\mathbb{Q}$에 이산위상을 준 공간에서 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$로 가는 항등함수는, 정의역이 이산위상이므로 연속이고([[continuous-map|위상공간 사이의 연속함수]]의 (3)) 전단사입니다. 정의역은 (5)의 (i)에 의해 국소 경로연결이지만, 공역은 (5)의 (ii)에 의해 어느 점에서도 국소 경로연결이 아닙니다. 경로연결은 연속함수의 상으로 옮겨지지만([[continuous-image-of-path-connected]]의 (1)) 국소 경로연결은 그렇지 않을 수 있습니다.
:::

## 확인 질문

:::check[보통 위상의 부분공간 위상을 준 정수 전체 $\mathbb{Z}$는 국소 경로연결인가?]
국소 경로연결입니다. [[metric-subspace-topology]]의 (4)의 (i)에 의해 $\mathbb{Z}$의 위상은 이산위상이므로 (5)의 (i)를 씁니다. $\mathbb{Q}$와 $\mathbb{Z}$는 둘 다 완전 비연결이지만([[totally-disconnected-space]]의 (5)), 한 점 집합이 열려 있는지가 달라서 (5)의 (i)과 (ii)의 서로 다른 쪽에 놓입니다.
:::

:::check[$X$가 점 $x$에서 국소 경로연결이면 $x$는 $x$를 포함하는 경로 성분의 내부에 속하는가?]
속합니다. [[neighborhood]]의 (1)에 의해 $X$는 $x$의 근방이므로, 정의에 의해 $X$의 경로연결 부분집합인 $x$의 근방 $V$가 있습니다. $x \in V$이므로 [[path-component]]의 (5)에 의해 $V$는 $x$를 포함하는 경로 성분 $P$에 들어가고, $V$는 열린집합이므로 [[interior-and-closure]]의 (2)에 의해 $V \subseteq \operatorname{Int} P$, 따라서 $x \in \operatorname{Int} P$입니다. (1)은 이것을 모든 점에서 써서 $P$가 열려 있다는 것을 얻습니다.
:::
