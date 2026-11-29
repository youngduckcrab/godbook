---
title: 열려 있고 닫혀 있는 집합과 연결 성분
title_en: Clopen Sets and Connected Components
aliases: [열린닫힌집합과 성분, 유한 개의 성분은 열려 있다, clopen sets and components]
kind: proposition
field: topology
msc: ["54D05"]
level: undergrad
summary: 열린집합이면서 닫힌집합인 부분집합은 그 점의 연결 성분을 통째로 포함하므로 연결 성분들의 합집합이다. 공간을 서로소이고 공집합이 아니며 열려 있는 연결집합들로 나누면 그 조각들이 바로 연결 성분이다. 연결 성분 전체의 집합이 유한이면 연결 성분은 모두 열린집합이고, 그래서 유리수의 연결 성분 전체의 집합은 유한집합이 아니다.
requires: [set, subset, set-operations, family-of-sets, finite-set, subset-of-finite-set, natural-numbers-are-infinite, interval, subspace-topology, open-and-closed-sets-of-reals, connected-subsets-of-reals, topological-space, closed-set, connected-space, connected-component, connected-components-examples]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connected components and path-connected components 절: 예 (content/connectedness.tex:235–241)"
    checked: original
    note: "(4)는 출처 예의 첫 문장(236: 성분이 유한 개뿐이면 열려 있다는 것이 Proposition props-of-conn-components 에서 나온다)이고, 출처는 증명을 적지 않는다. 이 항목은 나머지 성분들의 합집합이 닫힌집합들의 유한 합집합이라 닫혀 있다는 것으로 증명한다. (5)는 같은 예의 뒤 부분(236–240: ℚ 의 성분은 한 점 집합이고 열려 있지 않다)에 (4)의 대우를 쓴 것이다. 출처는 ℚ 의 성분이 유한 개가 아니라는 것을 따로 적지 않는다. (1), (2), (3)은 출처에 명제로 없다(검색어 'open and closed', 'clopen', 'component' 로 connectedness.tex 와 exercises.tex 전체를 찾았다)."
  - ref: stacks-project-topology
    loc: "Connected components 절: Remark 0FIY (topology.tex:705–718), Lemma 07VB 와 증명 (763–783); Profinite spaces 절 (Section 08ZW): Lemma 0900 의 증명 (4253–4255)"
    checked: original
    note: "출처 Remark 0FIY 는 점 x 를 포함하는 열려 있고 닫힌 부분집합 전체의 교집합 E 가 x 의 연결 성분 Z 를 포함한다는 것을 'It is clear' 라 하고, 일반적으로 Z ≠ E 임을 보이는 예를 증명 없이 든다. (1)은 x 를 포함하는 열려 있고 닫힌 부분집합마다 Z 를 포함한다는 것이므로, 출처의 Z ⊆ E 와 같은 내용이다. 이 항목은 E 와 그 예(준성분)를 다루지 않는다. 출처 Lemma 07VB(763–772)는 연결 성분이 유한 개라는 것을 보인 뒤 'Hence' 로 각 연결 성분이 열려 있고 닫혀 있다고 적고, 이것은 (4)와 같은 단계이다. 출처 Lemma 0900 의 증명(4253–4255)은 열려 있고 닫힌 부분집합이 자기가 포함하는 연결 성분들의 합집합이라고 증명 없이 쓰고, 이것은 (2)와 같은 내용이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합, 위상의 조건 (i)–(iii)은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이며, 집합족과 그 합집합은 [[family-of-sets]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분과 연결 성분 전체의 집합은 [[connected-component|연결 성분]]의 것이며, 유한집합은 [[finite-set]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

1. (성분을 통째로 포함한다) $U \subseteq X$가 열린집합이면서 닫힌집합이면, $X$의 모든 연결 성분 $C$는 $C \subseteq U$이거나 $C \subseteq X - U$이다. 따라서 $x \in U$이면 $x$를 포함하는 연결 성분은 $U$에 포함된다.
2. (성분들의 합집합) $U \subseteq X$가 열린집합이면서 닫힌집합이면
   $$
   \begin{aligned} & U = \bigcup \{C \in \mathscr{P}(X) : C \text{는 } X \text{의} \\ & \quad \text{연결 성분이고 } C \subseteq U\} \end{aligned}
   $$
   이다.
3. (열린 연결 조각으로 나누기) $\mathcal{A}$가 $X$의 집합족이고 다음을 만족한다고 하자. $\mathcal{A}$의 원소는 모두 공집합이 아니고 $X$의 열린집합이며 $X$의 연결 부분집합이다. $\mathcal{A}$의 서로 다른 두 원소는 만나지 않는다. $\bigcup \mathcal{A} = X$이다. 그러면 $\mathcal{A}$는 $X$의 연결 성분 전체의 집합과 같다. 특히 $\mathcal{A}$의 원소는 모두 열린집합이면서 닫힌집합이다.
4. (유한 개의 성분) $X$의 연결 성분 전체의 집합이 유한집합이면, $X$의 연결 성분은 모두 열린집합이고, 따라서 열린집합이면서 닫힌집합이다.
5. (열려 있지 않은 성분) 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$의 연결 성분은 열린집합이 아니다. 따라서 $\mathbb{Q}$의 연결 성분 전체의 집합은 유한집합이 아니다.
:::

:::english
Topological spaces, open sets and the conditions (i)–(iii) for a topology are as in the entry on topological spaces, closed sets are as in the entry on closed sets, and families of sets with their unions are as in the entry on families of sets. Connected subsets are as in the entry on connected spaces, connected components and the set of all connected components are as in the entry on connected components, and finite sets are as in the entry on finite sets. Below, $(X, \mathcal{T})$ is a topological space.

1. (Containing whole components) If $U \subseteq X$ is both open and closed, then every connected component $C$ of $X$ satisfies $C \subseteq U$ or $C \subseteq X - U$. Hence if $x \in U$, the connected component containing $x$ is contained in $U$.
2. (Unions of components) If $U \subseteq X$ is both open and closed, then
   $$
   \begin{aligned} & U = \bigcup \{C \in \mathscr{P}(X) : C \text{ is a} \\ & \quad \text{connected component of } X \\ & \quad \text{and } C \subseteq U\}. \end{aligned}
   $$
3. (Splitting into open connected pieces) Let $\mathcal{A}$ be a family of subsets of $X$ satisfying the following. Every member of $\mathcal{A}$ is nonempty, open in $X$, and a connected subset of $X$. Two distinct members of $\mathcal{A}$ do not meet. $\bigcup \mathcal{A} = X$. Then $\mathcal{A}$ equals the set of all connected components of $X$. In particular, every member of $\mathcal{A}$ is both open and closed.
4. (Finitely many components) If the set of all connected components of $X$ is finite, then every connected component of $X$ is open, and hence both open and closed.
5. (Components that are not open) The connected components of $\mathbb{Q}$, with the subspace topology of the standard topology, are not open. Hence the set of all connected components of $\mathbb{Q}$ is not finite.
:::

## 직관

열린집합이면서 닫힌집합인 $U$가 있으면 $(U, X - U)$로 공간을 두 쪽으로 가를 수 있습니다(둘 다 공집합이 아닐 때). 연결 성분은 한 덩어리이므로 이 가르기의 한쪽에 통째로 들어갑니다. 그래서 $U$는 성분을 쪼개지 않고, 성분 몇 개를 통째로 모은 것입니다((1), (2)). 비유하자면 섬들을 두 무리로 나누는 선을 그을 때, 그 선은 바다로만 지나가고 섬을 가로지르지 않습니다.

거꾸로, 공간을 열려 있고 연결인 조각들로 겹치지 않게 나누었다면 그 조각들이 곧 성분입니다((3)). 각 조각은 연결이라 한 성분 안에 들고, 나머지 조각들의 합집합이 열려 있어 그 조각은 열려 있고 닫혀 있으므로 성분이 조각 밖으로 나갈 수 없습니다.

성분은 늘 닫혀 있지만 열려 있지 않을 수 있습니다. 성분이 유한 개이면 한 성분의 여집합이 다른 성분들, 곧 닫힌집합 유한 개의 합집합이어서 닫혀 있고, 그래서 성분이 열려 있습니다((4)). 닫힌집합의 무한 합집합은 닫혀 있지 않을 수 있으므로 성분이 무한히 많으면 이 논법이 통하지 않습니다. $\mathbb{Q}$가 그 경우이고, 거꾸로 $\mathbb{Q}$의 성분이 열려 있지 않다는 것에서 성분이 유한 개가 아니라는 것이 나옵니다((5)).

## 증명

:::idea
열린집합이면서 닫힌집합인 $U$와 그 여집합은 서로소이고 합집합이 전체인 두 열린집합이므로, 연결인 성분은 그 한쪽에 든다. 유한 개의 성분에서는 여집합이 닫힌집합의 유한 합집합이 된다.
:::

:::hint
(1)에서 $U$와 $X - U$가 둘 다 열린집합이라는 것을 확인하고 [[connected-space]]의 (4)의 (ii)를 보세요.
:::

:::hint
(4)에서 성분 $C$의 여집합 $X - C$를 $C$와 다른 성분들의 합집합으로 쓰세요. 그 집합족은 유한집합의 부분집합입니다.
:::

:::proof
아래에서 "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이고, "집합족 (1)"처럼 쓴 것은 [[family-of-sets]]의 번호이다.

**(1).** $U$는 열린집합이고, $U$가 닫힌집합이므로 [[closed-set]]의 정의에 의해 $X - U$도 열린집합이다. $U \cap (X - U) = \emptyset$이고 $U \cup (X - U) = X$이다. $C$가 $X$의 성분이면 성분 (1)에 의해 $C$는 연결 부분집합이므로, [[connected-space]]의 (4)의 (ii)에 의해 $C \subseteq U$이거나 $C \subseteq X - U$이다. 둘째 문장. $C$가 $x$를 포함하는 성분이면 성분 (1)에 의해 $x \in C$이다. $C \subseteq X - U$이면 $x \in U \cap (X - U) = \emptyset$이 되어 모순이므로 $C \subseteq U$이다.

**(2).** 오른쪽 집합족을 $\mathcal{K}_U$라 하자. 그 원소는 모두 $U$에 포함되므로 집합족 (2)의 (i)에 의해 $\bigcup \mathcal{K}_U \subseteq U$이다. 거꾸로 $x \in U$이고 $C$가 $x$를 포함하는 성분이면 (1)에 의해 $C \subseteq U$이므로 $C \in \mathcal{K}_U$이고, 성분 (1)에 의해 $x \in C$이므로 $x \in \bigcup \mathcal{K}_U$이다.

**(3).** $A \in \mathcal{A}$라 하자. 먼저 $A$가 닫힌집합임을 보인다. $\mathcal{A}' = \{B \in \mathcal{A} : B \ne A\}$로 두면 $X - A = \bigcup \mathcal{A}'$이다. 실제로 $y \in X - A$이면 $\bigcup \mathcal{A} = X$이므로 $y \in B$인 $B \in \mathcal{A}$가 있고, $y \notin A$이므로 $B \ne A$이다. 거꾸로 $B \in \mathcal{A}'$이면 $B \cap A = \emptyset$이므로 $B \subseteq X - A$이고, 집합족 (2)의 (i)에 의해 $\bigcup \mathcal{A}' \subseteq X - A$이다. $\mathcal{A}'$의 원소는 모두 열린집합이므로 [[topological-space]]의 조건 (ii)에 의해 $X - A$는 열린집합이고, [[closed-set]]의 정의에 의해 $A$는 닫힌집합이다. $A$는 가정에 의해 열린집합이기도 하다.

$A \ne \emptyset$이므로 $x \in A$인 점 $x$가 있다. $K$를 $x$를 포함하는 성분이라 하면, $A$는 $x$를 품는 연결 부분집합이므로 성분 (1)에 의해 $A \subseteq K$이고, (1)에 의해 $K \subseteq A$이다. 따라서 $A = K$는 연결 성분이다.

거꾸로 $K$가 $X$의 성분이면 성분 (4)에 의해 $K \ne \emptyset$이고, $K$가 $y$를 포함하는 성분인 점 $y$가 있다. $\bigcup \mathcal{A} = X$이므로 $y \in A$인 $A \in \mathcal{A}$가 있고, 위에서 보인 것에 의해 $A$는 $y$를 포함하는 성분, 곧 $K$이다. 따라서 $K \in \mathcal{A}$이다. 두 방향을 합치면 $\mathcal{A}$는 성분 전체의 집합과 같다.

**(4).** 성분 전체의 집합을 $\mathcal{K}$라 하고 $C \in \mathcal{K}$라 하자. $\mathcal{K}' = \{D \in \mathcal{K} : D \ne C\}$로 두면, 성분 (4)에 의해 $\mathcal{K}$는 $X$의 분할이므로 (3)의 증명의 첫 문단과 같은 방법으로 $X - C = \bigcup \mathcal{K}'$이다. 곧 $y \in X - C$이면 $y$를 원소로 갖는 성분 $D$가 있고 $D \ne C$이며, $D \in \mathcal{K}'$이면 $D \cap C = \emptyset$이다. $\mathcal{K}' \subseteq \mathcal{K}$이고 $\mathcal{K}$는 유한집합이므로 [[subset-of-finite-set]]의 (1)에 의해 $\mathcal{K}'$은 유한집합이다. 성분 (5)에 의해 $\mathcal{K}'$의 원소는 모두 닫힌집합이므로, [[closed-set]]의 (4)에 의해 $X - C$는 닫힌집합이다. [[closed-set]]의 (5)에 의해 $C$는 열린집합이고, 성분 (5)에 의해 닫힌집합이기도 하다.

**(5).** [[connected-components-examples]]의 (5)에 의해 $\mathbb{Q}$의 모든 점 $x$에서 $x$를 포함하는 성분은 $\{x\}$이고 $\{x\}$는 $\mathbb{Q}$에서 열린집합이 아니다. 성분 전체의 집합이 유한집합이라면 (4)에 의해 모든 성분이 열린집합이어야 하는데, $0 \in \mathbb{Q}$이므로 성분 $\{0\}$이 있고 그것이 열려 있지 않다. 따라서 성분 전체의 집합은 유한집합이 아니다.
:::

## 예시와 반례

:::example[세 조각으로 된 실수의 부분집합]
$X = \{x : x < 0\} \cup (1, 2) \cup \{x : 3 < x\}$의 세 조각은 구간이므로 연결이고([[connected-subsets-of-reals]]의 (2)), $\mathbb{R}$의 열린집합이므로 $X$에서 열려 있으며, 서로소이고 합집합이 $X$입니다. (3)에 의해 $X$의 연결 성분은 정확히 이 세 조각입니다. 조각마다 따로 가르는 열린집합을 찾지 않아도 됩니다.
:::

:::counterexample[성분이 무한히 많아도 열려 있을 수 있는 예]
(4)의 거꾸로는 성립하지 않습니다. $\mathbb{Z}$의 성분은 [[connected-components-examples]]의 (4)에 의해 한 점 집합 $\{n\}$이고 모두 열린집합입니다. 그런데 [[natural-numbers-are-infinite|자연수의 무한성]]의 (2)에 의해 $\mathbb{Z}$는 무한집합입니다. $n$을 $\{n\}$으로 보내는 함수는 $\mathbb{Z}$에서 성분 전체의 집합으로의 전단사이므로($\{n\} = \{m\}$이면 $n = m$), 성분 전체의 집합이 원소를 $k$개 갖는다면 [[finite-set]]의 (F3), (F4)에 의해 $\mathbb{Z}$도 원소를 $k$개 갖게 됩니다. 따라서 성분 전체의 집합도 유한집합이 아닙니다. (4)는 "유한이면 열려 있다"만 말하고, 성분이 열려 있는지를 개수로 판정하지 않습니다.
:::

## 확인 질문

:::check[$U$가 $X$의 열린집합이면서 닫힌집합이고 $x \in U$일 때, $x$를 포함하는 연결 성분이 $U$와 같아야 하는가?]
그렇지 않습니다. (1)은 성분이 $U$에 포함된다는 것만 말합니다. 예컨대 $X$가 이산위상을 준 $\{1, 2\}$이고 $U = X$이면 $U$는 열린집합이면서 닫힌집합이지만, $1$을 포함하는 성분은 [[connected-components-examples]]의 (1)에 의해 $\{1\}$이어서 $U$와 다릅니다.
:::

:::check[$X$의 연결 성분 전체의 집합이 원소를 $2$개 가지면 $X$의 열린집합이면서 닫힌집합인 부분집합은 몇 개인가?]
$4$개입니다. 성분을 $C$, $D$라 하면 (2)에 의해 열린집합이면서 닫힌집합인 $U$는 $C$, $D$ 가운데 $U$에 포함되는 것들의 합집합이므로 $\emptyset$, $C$, $D$, $C \cup D = X$ 가운데 하나입니다. 거꾸로 (4)에 의해 $C$와 $D$는 열린집합이면서 닫힌집합이고, $\emptyset$과 $X$도 그렇습니다. 이 넷은 서로 다릅니다. $C$, $D$는 공집합이 아니고 서로소이기 때문입니다.
:::
