---
title: 경로연결 집합의 합집합
title_en: Unions of Path-Connected Sets
aliases: [경로연결 집합의 합집합, 공통점이 있는 경로연결 집합, union of path-connected sets]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 한 점을 함께 품는 경로연결 부분집합들의 합집합은 경로연결이고, 특히 만나는 두 경로연결 부분집합의 합집합은 경로연결이다. 공통점이 없으면 합집합은 경로연결이 아닐 수 있다.
requires: [set, subset, set-operations, family-of-sets, real-number-arithmetic, order-properties-of-reals, interval, topological-space, subspace-topology, metric-subspace-topology, topology-examples, continuous-path, path-connected-space, path-connected-subsets-of-reals]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Theorem unions-connected 와 그 증명 (content/connectedness.tex:59–65); Connected components and path-connected components 절의 Proposition prop-path-connected-components 와 그 앞 문장 (261–265)"
    checked: original
    note: "(1)과 (2)는 출처 Theorem unions-connected(59–65: 공통점이 있는 연결집합들의 합집합은 연결)의 경로연결판이다. 출처의 경로 절(149–200)과 성분 절(203–284)에서 union, intersect, common 으로 찾았을 때 경로연결판은 명제로 적혀 있지 않았고, 연습문제 Set #2 와 Set #4(exercises.tex:73–94, 141–160)를 처음부터 읽은 범위에서도 같은 물음은 없었다. 출처는 Proposition prop-path-connected-components(262–265)를 연결 성분의 명제와 증명이 비슷하다며 증명 없이 적는다(261). 증명은 이 사이트가 썼다. 출처의 연결판 증명은 합집합의 분리를 가정해 모순을 끌어내고(64), 이 항목은 공통점을 거쳐 가는 두 연속 경로를 잇는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간은 [[topological-space]]의 것이고, 집합족과 그 합집합 $\bigcup \mathcal{C}$, 교집합 $\bigcap \mathcal{C}$는 [[family-of-sets]]의 것이다. 연속 경로와 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path|연속 경로]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

1. (공통점이 있는 집합족) $\mathcal{C}$가 $X$의 집합족이고 $\mathcal{C}$의 원소가 모두 $X$의 경로연결 부분집합이라 하자. $X$의 점 $p$가 모든 $C \in \mathcal{C}$에 속하면 $\bigcup \mathcal{C}$는 $X$의 경로연결 부분집합이다. $\mathcal{C} = \emptyset$이어도 성립한다($\bigcup \emptyset = \emptyset$).
2. (만나는 두 경로연결 집합) $A$, $B$가 $X$의 경로연결 부분집합이고 $A \cap B \ne \emptyset$이면 $A \cup B$는 $X$의 경로연결 부분집합이다.
3. (공통점이 없는 경우) 보통 위상의 $\mathbb{R}$에서 $(-1, 0)$과 $(0, 1)$은 경로연결 부분집합이고 $(-1, 0) \cap (0, 1) = \emptyset$이며, $(-1, 0) \cup (0, 1)$은 경로연결 부분집합이 아니다.
:::

:::english
Topological spaces are as in the entry on topological spaces, and families of sets with their unions $\bigcup \mathcal{C}$ and intersections $\bigcap \mathcal{C}$ are as in the entry on families of sets. Paths and the concatenation $\gamma \ast \delta$ are as in the entry on paths, and path-connected subsets are as in the entry on path-connected spaces. Below, $(X, \mathcal{T})$ is a topological space.

1. (Families with a common point) Let $\mathcal{C}$ be a family of subsets of $X$ all of whose members are path-connected subsets of $X$. If a point $p$ of $X$ belongs to every $C \in \mathcal{C}$, then $\bigcup \mathcal{C}$ is a path-connected subset of $X$. This also holds when $\mathcal{C} = \emptyset$ ($\bigcup \emptyset = \emptyset$).
2. (Two path-connected sets that meet) If $A$, $B$ are path-connected subsets of $X$ and $A \cap B \ne \emptyset$, then $A \cup B$ is a path-connected subset of $X$.
3. (Without a common point) In $\mathbb{R}$ with the standard topology, $(-1, 0)$ and $(0, 1)$ are path-connected subsets with $(-1, 0) \cap (0, 1) = \emptyset$, and $(-1, 0) \cup (0, 1)$ is not a path-connected subset.
:::

## 직관

여러 동네가 모두 한 광장 $p$에 닿아 있고 각 동네 안에서는 어디든 걸어갈 수 있다면, 이 동네들을 합친 곳에서도 어디든 걸어갈 수 있습니다. 한 동네의 $x$에서 광장까지 걷고, 광장에서 다른 동네의 $y$까지 걸으면 됩니다. "광장"이 공통점 $p$에, "두 번 걷기"가 [[continuous-path|연속 경로]]의 이음에 맞습니다. 두 길은 각자의 동네 안에 머무르므로 이은 길은 합집합을 벗어나지 않습니다.

광장이 없으면 이 논법은 쓸 수 없고, 실제로 두 동네가 떨어져 있으면 합친 곳은 경로연결이 아닙니다. (3)의 두 열린구간은 폐포가 $0$에서 만나지만, 합집합에 $0$이 없으므로 $-\tfrac{1}{2}$에서 $\tfrac{1}{2}$로 건너갈 수 없습니다.

## 증명

:::idea
$x \in C$, $y \in D$이면 $C$ 안에서 $x$에서 $p$로, $D$ 안에서 $p$에서 $y$로 가는 두 연속 경로를 이은 것이 합집합 안에서 $x$와 $y$를 잇는다.
:::

:::hint
[[path-connected-space]]의 (1)의 첫 문장은 "상이 부분집합 안에 드는 바깥 공간의 연속 경로"로 경로연결 부분집합을 판정합니다. 이은 연속 경로의 상은 [[continuous-path]]의 (3)에 의해 두 상의 합집합입니다.
:::

:::proof
아래에서 "경로연결 (1)"처럼 쓴 것은 [[path-connected-space]]의 번호이고, "경로 (3)"처럼 쓴 것은 [[continuous-path]]의 번호이다.

**(1).** $\mathcal{C} = \emptyset$이면 $\bigcup \mathcal{C} = \emptyset$이고 경로연결 (4)의 (i)에 의해 경로연결 부분집합이다. 일반의 경우, $x$, $y$를 $\bigcup \mathcal{C}$의 점이라 하자. 합집합의 정의에 의해 $x \in C$인 $C \in \mathcal{C}$와 $y \in D$인 $D \in \mathcal{C}$가 있다. 가정에 의해 $p \in C$이고 $p \in D$이다. $C$가 경로연결 부분집합이므로 경로연결 (1)의 첫 문장에 의해 $x$에서 $p$로 가며 상이 $C$의 부분집합인 $X$의 연속 경로 $\alpha$가 있고, 같은 방식으로 $p$에서 $y$로 가며 상이 $D$의 부분집합인 $X$의 연속 경로 $\beta$가 있다. $\alpha(1) = p = \beta(0)$이므로 경로 (3)에 의해 $\alpha \ast \beta$는 $x$에서 $y$로 가는 $X$의 연속 경로이고, 그 상은 $\alpha([0, 1]) \cup \beta([0, 1]) \subseteq C \cup D$이다. $C$와 $D$는 $\mathcal{C}$의 원소이므로 $C \cup D \subseteq \bigcup \mathcal{C}$이다. 따라서 $\bigcup \mathcal{C}$의 모든 두 점이 상이 $\bigcup \mathcal{C}$에 드는 연속 경로로 이어지고, 경로연결 (1)의 첫 문장에 의해 $\bigcup \mathcal{C}$는 경로연결 부분집합이다.

**(2).** $A \cap B \ne \emptyset$이므로 $p \in A \cap B$가 있다. $\mathcal{C} = \{A, B\}$는 $X$의 집합족이고 원소가 모두 경로연결 부분집합이며, $p$는 $A$와 $B$에 모두 속한다. $z \in \bigcup \mathcal{C}$인 것은 $z \in A$이거나 $z \in B$인 것이므로 $\bigcup \mathcal{C} = A \cup B$이다. (1)에 의해 $A \cup B$는 경로연결 부분집합이다.

**(3).** $-1 < 0 < 1$([[order-properties-of-reals]]의 (5)의 (ii)와 (3)의 (ii))이므로 $(-1, 0)$과 $(0, 1)$은 열린구간이고, [[path-connected-subsets-of-reals]]의 (2)에 의해 경로연결 부분집합이다. 실수 $x$가 두 집합에 모두 속하면 $x < 0$이고 $0 < x$가 되어 [[order-properties-of-reals]]의 (1)의 (i)에 어긋나므로 교집합은 공집합이다. 합집합 $S$는 $-\tfrac{1}{2}$과 $\tfrac{1}{2}$을 갖고([[order-properties-of-reals]]의 (8)에 의해 $-1 < -\tfrac{1}{2} < 0$이고 $0 < \tfrac{1}{2} < 1$), $-\tfrac{1}{2} < 0 < \tfrac{1}{2}$이지만 $0 \notin S$이다. 따라서 $S$는 사이의 점을 모두 갖지 않고, [[path-connected-subsets-of-reals]]의 (1)에 의해 경로연결 부분집합이 아니다.
:::

## 예시와 반례

:::example[구간 여럿이 한 점에서 만나는 경우]
보통 위상의 $\mathbb{R}$에서 자연수 $n$마다 $I_n = (-1, n)$이라 하고, 식으로 정한 집합족 $\mathcal{C} = \{I_n : n \in \mathbb{N}\}$을 봅시다. [[order-properties-of-reals]]의 (10)에 의해 자연수 $n$은 양의 실수이므로 $-1 < 0 < n$이고, $I_n$은 열린구간이며 [[path-connected-subsets-of-reals]]의 (2)에 의해 경로연결입니다. 모든 $I_n$이 $0$을 품으므로 (1)에 의해 $\bigcup \mathcal{C}$는 경로연결입니다. 합집합이 어떤 집합인지 계산하지 않고도 이 결론을 얻습니다.
:::

:::counterexample[두 경로연결 집합의 교집합]
경로연결 부분집합 둘의 교집합은 (1)이나 (2)와 달리 경로연결이 아닐 수 있습니다. 서로 다른 네 점의 $X = \{a, b, c, e\}$에 위상 $\mathcal{T} = \{\emptyset, \{a\}, \{c\}, \{a, c\}, X\}$를 줍시다(원소끼리의 합집합과 교집합이 다시 $\mathcal{T}$에 들어 위상입니다). $A = \{a, b, c\}$의 부분공간 위상은 $\{\emptyset, \{a\}, \{c\}, \{a, c\}, A\}$입니다. $0 \le t < 1$이면 값이 $a$, $t = 1$이면 값이 $b$인 함수 $[0, 1] \to A$의 역상은 $\emptyset$, $\{t \in [0, 1] : t < 1\}$, $[0, 1]$ 가운데 하나이고, 가운데 것은 열린구간 $(-1, 1)$과 $[0, 1]$의 교집합이므로([[metric-subspace-topology]]의 (3)) 이 함수는 $a$에서 $b$로 가는 연속 경로입니다. 같은 꼴로 $c$에서 $b$로 가는 연속 경로가 있으므로, [[continuous-path]]의 (2), (3)과 [[path-connected-space]]의 (2)에 의해 $A$는 $b$에서 모든 점으로 가는 연속 경로가 있어 경로연결입니다. 같은 이유로 $B = \{a, e, c\}$도 경로연결입니다. 그러나 $A \cap B = \{a, c\}$의 부분공간 위상은 이산위상이므로 [[path-connected-space]]의 (4)의 (iii)에 의해 경로연결이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R}$의 경로연결 부분집합 $[0, 1]$과 $\{x \in \mathbb{R} : 1 < x\}$는 공통점이 없다. 합집합은 경로연결인가?]
경로연결입니다. 두 집합은 만나지 않으므로 (2)는 쓸 수 없지만, 합집합은 $\{x \in \mathbb{R} : 0 \le x\}$이고([[order-properties-of-reals]]의 (1)의 (iii)에 의해 $0 \le x$인 $x$는 $x \le 1$이거나 $1 < x$입니다) 이것은 [[interval]]의 (2)에 의해 구간이므로 [[path-connected-subsets-of-reals]]의 (2)에 의해 경로연결입니다. (3)이 말하는 것은 공통점이 없으면 경로연결이 아닐 수 있다는 것이지, 늘 경로연결이 아니라는 것이 아닙니다.
:::

:::check[$X$의 경로연결 부분집합 $A$, $B$, $D$가 $A \cap B \ne \emptyset$, $B \cap D \ne \emptyset$을 만족하면 $A \cup B \cup D$는 경로연결인가?]
그렇습니다. (2)에 의해 $A \cup B$는 경로연결입니다. $B \cap D \ne \emptyset$이므로 $B \cap D$의 점은 $(A \cup B) \cap D$의 점이기도 하고, 다시 (2)를 $A \cup B$와 $D$에 쓰면 $(A \cup B) \cup D$가 경로연결입니다. $A$와 $D$가 만날 필요는 없습니다.
:::
