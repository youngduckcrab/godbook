---
title: 국소 경로연결 공간의 경로 성분과 연결 성분
title_en: Path Components and Components of a Locally Path-Connected Space
aliases: [국소 경로연결이면 경로 성분은 연결 성분이다, 연결이고 국소 경로연결이면 경로연결, path components equal components]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 국소 경로연결 공간에서는 모든 점의 경로 성분이 그 점의 연결 성분과 같다. 따라서 연결이고 국소 경로연결인 공간은 경로연결이고, 국소 경로연결 공간의 열린집합은 연결인 것과 경로연결인 것이 같다.
requires: [set, subset, topological-space, topology-examples, subspace-topology, connected-space, connected-component, clopen-sets-and-components, path-connected-space, path-component, locally-path-connected-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절: Theorem path-connected-vs-connected (content/connectedness.tex:197–200); Connected components and path-connected components 절: Theorem 과 그 뒤 문장, 증명 (266–272), Lemma (273–278); 연습문제 2.2 (content/exercises.tex:76)"
    checked: original
    note: "(1)은 출처의 Theorem(266–268: 국소 경로연결이면 연결 성분과 경로 성분이 같다)이고, (2)는 출처 Theorem path-connected-vs-connected(197–200)이며, 출처는 (2)가 (1)의 특수한 경우라고 적는다(269). 출처의 (1)의 증명(270–272)은 연결 성분 C 와 그 안의 경로 성분 P 에 대해, P 가 아닌 경로 성분 가운데 C 와 만나는 것 전체의 합집합 Q 를 만들어 C = P ∪ Q 가 서로소이고 공집합이 아닌 두 열린집합으로 갈린다는 모순을 낸다. 이 항목은 Q 를 만들지 않고, 경로 성분이 열려 있고 닫혀 있다는 것(locally-path-connected-space 의 (1))과 열려 있고 닫혀 있는 집합이 성분을 통째로 포함한다는 것(clopen-sets-and-components 의 (1))으로 연결 성분 ⊆ 경로 성분을 얻는다. (3)은 출처에 명제로 없다(검색어 'open subset', 'locally path', 'path-connected' 로 connectedness.tex 와 exercises.tex 전체를 찾았다). 출처의 예(279–281)가 ℝⁿ 의 열린집합에 대해 연결과 경로연결이 같다고 적는 것은 (3)을 ℝⁿ 의 열린집합에 쓴 것과 같은 내용이다. 예시 '세 조각으로 나뉜 다섯 점 공간'은 출처 연습문제 2.2(exercises.tex:76: {a, b, c} 위의 위상 {∅, {a, b}, {c}, X})와 같이 공간을 서로소인 열린 조각으로 나눈 위상이고, 조각을 셋으로 하고 성분을 구한 것이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 연습문제 9.3.8 (a) (p.89)"
    checked: original
    note: "출처 연습문제 9.3.8 (a)(p.89)는 ℝⁿ 의 연결인 열린집합 U 에서 x 로부터 경로로 갈 수 있는 점 전체 U_x 와 U − U_x 가 둘 다 열려 있음을 보여 U_x = U 를 얻으라는 힌트를 준다. 이 출처의 경로는 조각마다 매끄러운 경로이다. 이 항목의 (1)의 증명에서 경로 성분과 그 여집합이 둘 다 열려 있다는 것을 쓰는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
---

:::statement
연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이며, 국소 경로연결은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 부분집합에는 부분공간 위상을 준다. 아래에서 $(X, \mathcal{T})$는 국소 경로연결 공간이다.

1. (경로 성분 = 연결 성분) 모든 $x \in X$에서 $x$를 포함하는 경로 성분은 $x$를 포함하는 연결 성분과 같다. 따라서 $X$의 경로 성분 전체의 집합은 $X$의 연결 성분 전체의 집합과 같다.
2. (연결이면 경로연결) $X$가 연결공간이면 $X$는 경로연결 공간이다.
3. (열린집합) $W$가 $X$의 열린집합이면, $W$가 $X$의 연결 부분집합인 것은 정확히 $W$가 $X$의 경로연결 부분집합일 때이다. 또 모든 $x \in W$에서 $W$에서 $x$를 포함하는 경로 성분은 $W$에서 $x$를 포함하는 연결 성분과 같고, 그것은 $X$의 열린집합이다.
:::

:::english
Connected spaces and connected subsets are as in the entry on connected spaces, and connected components are as in the entry on connected components. Path-connected spaces and path-connected subsets are as in the entry on path-connected spaces, path components are as in the entry on path components, and local path-connectedness is as in the entry on locally path-connected spaces. Subsets carry the subspace topology. Below, $(X, \mathcal{T})$ is a locally path-connected space.

1. (Path components = components) For every $x \in X$, the path component containing $x$ equals the connected component containing $x$. Hence the set of all path components of $X$ equals the set of all connected components of $X$.
2. (Connected implies path-connected) If $X$ is a connected space, then $X$ is a path-connected space.
3. (Open sets) If $W$ is an open subset of $X$, then $W$ is a connected subset of $X$ exactly when $W$ is a path-connected subset of $X$. Moreover, for every $x \in W$, the path component of $W$ containing $x$ equals the connected component of $W$ containing $x$, and it is an open subset of $X$.
:::

## 직관

경로 성분은 늘 연결 성분 안에 듭니다([[path-component|경로 성분]]의 (9)). 국소 경로연결이면 거꾸로도 성립해 둘이 같아집니다. 까닭은 경로 성분이 열려 있고 닫혀 있다는 데 있습니다([[locally-path-connected-space|국소 경로연결 공간]]의 (1)). 연결 성분은 한 덩어리이므로, 그 점을 품는 열려 있고 닫혀 있는 집합으로 쪼갤 수 없고 그 안에 통째로 들어갑니다([[clopen-sets-and-components|열려 있고 닫혀 있는 집합과 연결 성분]]의 (1)). 그래서 연결 성분이 경로 성분 안에 들고, 두 포함을 합치면 같습니다.

비유하자면, 어디서나 발밑이 걸어 다닐 수 있게 이어진 땅에서는 "한 덩어리인 땅"과 "걸어서 닿는 땅"이 같습니다. 걸어서 닿는 영역의 어느 점에 서도 발밑의 작은 마당이 통째로 걸어서 닿으므로 그 영역은 열려 있습니다. 그 바깥도 같은 이유로 열려 있어서, 한 덩어리인 땅은 그 영역과 바깥으로 갈라질 수 없고 통째로 그 영역 안에 있습니다.

(2)는 (1)의 특수한 경우입니다. 공집합이 아닌 연결공간은 연결 성분이 공간 전체 하나이므로, 경로 성분도 공간 전체 하나입니다. (3)은 국소 경로연결이 열린 부분공간으로 물려진다는 것([[locally-path-connected-space|국소 경로연결 공간]]의 (3))과 (1), (2)를 합친 것입니다.

## 증명

:::idea
경로 성분은 열려 있고 닫혀 있으므로 그 점의 연결 성분을 통째로 포함한다. 경로 성분은 늘 연결 성분 안에 드므로 둘은 같다.
:::

:::hint
$x$를 포함하는 경로 성분 $P$와 연결 성분 $C$에 대하여 $P \subseteq C$는 국소 경로연결 없이도 성립합니다. 거꾸로를 보이려면 $P$가 어떤 집합인지를 따집니다.
:::

:::hint
열려 있고 닫혀 있는 집합 $U$가 점 $x$를 품으면 $x$를 포함하는 연결 성분은 $U$에 포함됩니다.
:::

:::proof
아래에서 "경로 성분 (9)"처럼 쓴 것은 [[path-component]]의 번호이고, "국소 (1)"처럼 쓴 것은 [[locally-path-connected-space]]의 번호이며, "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이다.

**(1).** $x \in X$이고 $P$, $C$가 각각 $x$를 포함하는 경로 성분과 연결 성분이라 하자. 경로 성분 (9)에 의해 $P \subseteq C$이다. 국소 (1)에 의해 $P$는 $X$의 열린집합이면서 닫힌집합이고, 경로 성분 (4)에 의해 $x \in P$이다. [[clopen-sets-and-components]]의 (1)의 둘째 문장에 의해 $C \subseteq P$이다. 따라서 $P = C$이다.

둘째 문장. $P$가 $X$의 경로 성분이면 $P$가 $x$를 포함하는 경로 성분인 $x \in X$가 있고, 첫 문장에 의해 $P$는 $x$를 포함하는 연결 성분이므로 $X$의 연결 성분이다. 거꾸로 $C$가 $X$의 연결 성분이면 $C$가 $x$를 포함하는 연결 성분인 $x \in X$가 있고, 첫 문장에 의해 $C$는 $x$를 포함하는 경로 성분이므로 $X$의 경로 성분이다. 따라서 두 집합족은 같은 원소를 갖고, 같은 집합이다.

**(2).** $X = \emptyset$이면 [[path-connected-space]]의 정의에 의해 $X$는 경로연결 공간이다. $X \ne \emptyset$이면 성분 (7)에 의해 $X$ 자신이 $X$의 연결 성분이다. (1)의 둘째 문장에 의해 $X$는 $X$의 경로 성분이고, 경로 성분 (7)에 의해 $X$는 경로연결 공간이다.

**(3).** 국소 (3)에 의해 부분공간 위상을 준 $W$는 국소 경로연결 공간이다. $W$가 $X$의 연결 부분집합이면 위상공간 $(W, \mathcal{T}|_W)$는 연결공간이므로, (2)를 공간 $W$에 쓰면 $W$는 경로연결 공간이고, 이것이 $W$가 $X$의 경로연결 부분집합이라는 뜻이다. 거꾸로 $W$가 $X$의 경로연결 부분집합이면 [[path-connected-space]]의 (3)에 의해 $X$의 연결 부분집합이다. 둘째 문장의 앞부분은 (1)을 공간 $W$에 쓴 것이고, 그것이 $X$의 열린집합이라는 것은 국소 (1)이다.
:::

## 예시와 반례

:::example[세 조각으로 나뉜 다섯 점 공간]
서로 다른 다섯 점의 $X = \{a, b, c, d, e\}$에서 $A = \{a, b\}$, $B = \{c\}$, $D = \{d, e\}$로 두고, 이 셋 가운데 몇 개(없어도 된다)의 합집합 전체를 $\mathcal{T}$라 합시다. 곧 $\mathcal{T}$는 $\emptyset$, $A$, $B$, $D$, $A \cup B$, $A \cup D$, $B \cup D$, $X$의 여덟 집합입니다. 세 조각이 서로소이므로 이 집합들끼리의 합집합과 교집합은 다시 세 조각 가운데 몇 개의 합집합이어서 $\mathcal{T}$는 위상입니다. $A$와 $D$의 부분공간 위상은 각각 $\{\emptyset, A\}$, $\{\emptyset, D\}$, 곧 밀착위상이므로 [[path-connected-space]]의 (4)의 (ii)에 의해 경로연결이고, $B$는 (4)의 (i)에 의해 경로연결입니다. 한 점의 근방은 그 점이 속한 조각을 품으므로 $X$는 국소 경로연결이고, (1)에 의해 경로 성분과 연결 성분이 같습니다.

실제로 세 조각은 공집합이 아니고 열린집합이며, [[path-connected-space]]의 (3)에 의해 연결 부분집합이고, 서로소이며 합집합이 $X$이므로, [[clopen-sets-and-components]]의 (3)에 의해 연결 성분 전체의 집합은 $\{A, B, D\}$입니다. (1)의 둘째 문장에 의해 이것이 경로 성분 전체의 집합이기도 합니다.
:::

:::counterexample[거꾸로가 성립하지 않는 예]
경로 성분과 연결 성분이 같다고 해서 국소 경로연결인 것은 아닙니다. 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$에서 모든 점 $x$의 경로 성분은 $\{x\}$이고([[path-component]]의 (11)의 (ii)) 연결 성분도 $\{x\}$입니다([[totally-disconnected-space]]의 (5)). 그러나 $\mathbb{Q}$는 [[locally-path-connected-space|국소 경로연결 공간]]의 (5)의 (ii)에 의해 어느 점에서도 국소 경로연결이 아닙니다.
:::

## 확인 질문

:::check[국소 경로연결 공간 $X$의 연결 성분 전체의 집합이 원소를 셋 갖는다면 경로 성분 전체의 집합은 원소를 몇 개 갖는가?]
셋입니다. (1)의 둘째 문장에 의해 두 집합은 같은 집합이기 때문입니다. 국소 경로연결을 가정하지 않으면 [[path-component]]의 (9)의 포함, 곧 연결 성분마다 그 안의 경로 성분들의 합집합이라는 것만 쓸 수 있습니다.
:::

:::check[국소 경로연결 공간 $X$가 연결이 아니면, $X$를 서로소이고 공집합이 아닌 두 열린집합의 합집합으로 쓸 때 각 조각은 경로 성분들의 합집합인가?]
그렇습니다. 두 조각 $U$, $V$는 [[connected-space]]의 (1)에 의해 열린집합이면서 닫힌집합입니다. $x \in U$이면 [[clopen-sets-and-components]]의 (1)에 의해 $x$를 포함하는 연결 성분은 $U$에 포함되고, (1)에 의해 그것은 $x$를 포함하는 경로 성분입니다. 그래서 $U$는 그 점들의 경로 성분의 합집합이고, $V$도 같습니다. 이 사실은 [[clopen-sets-and-components]]의 (2)와 (1)을 합친 것이기도 합니다.
:::
