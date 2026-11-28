---
title: 완전 비연결 공간
title_en: Totally Disconnected Spaces
aliases: [완전 비연결, 완전불연결, 완전 불연결 공간, totally disconnected space, totally disconnected]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 연결 성분이 모두 한 점 집합인 위상공간을 완전 비연결 공간이라 한다. 이것은 연결 부분집합이 많아야 한 점을 갖는다는 것과 같다. 이산공간, 정수, 유리수, 무리수, 아래끝 위상의 실수는 완전 비연결이고, 그 가운데 유리수와 무리수와 아래끝 위상은 이산공간이 아니다. 완전 비연결 공간의 부분공간도 완전 비연결이다.
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, rational-and-irrational-numbers, rationals-are-dense, interval, topology-examples, subspace-topology, open-and-closed-sets-of-reals, metric-subspace-topology, lower-limit-topology, connected-space, connected-subsets-of-reals, connected-component, connected-components-examples]
sources:
  - ref: stacks-project-topology
    loc: "Connected components 절: Definition 04MC 와 그 뒤 문단 (topology.tex:785–794)"
    checked: original
    note: "정의는 출처 Definition 04MC(연결 성분이 모두 한 점 집합)와 같다. 출처는 연결공간이 공집합이 아니기를 요구하지만, 연결 성분은 출처의 뜻으로도 이 사이트의 뜻으로도 같은 집합이므로(이 사이트의 connected-component (6)과 그 메모) 정의가 달라지지 않는다. (3)의 이산공간과 (5)의 ℚ 가 이산공간이 아닌 완전 비연결 공간이라는 것은 출처의 뒤 문단(791–794)이 증명 없이 적는 것이다."
  - ref: fuglede-basic-topology
    loc: "연습문제 2.12 (content/exercises.tex:90); Definitions and first examples 절의 예 two-point-topologies (content/topological-spaces.tex:18–28); Proofs of lifting lemmas 절, Lemma homotopy-lifting-lemma 의 증명 (content/homotopy.tex:479)"
    checked: original
    note: "출처 연습문제 2.12 는 '공집합이 아닌 연결 부분공간이 한 점 집합뿐인 공간'을 totally disconnected 라 부르고, 이산위상이면 그렇다는 것을 보이게 하고 그 역을 묻는다. 출처의 이 정의는 이 항목의 (1)의 (b)와 같다. 이 항목의 (3)이 출처의 첫 물음이고, (5)의 ℚ 가 역이 성립하지 않는 예이다. 예시 '두 점 위의 연결인 위상'의 위상 {∅, {a}, X} 는 출처의 예 two-point-topologies(topological-spaces.tex:18–28)의 𝒯₂ 이다. 출처는 올림 보조정리의 증명(homotopy.tex:479)에서 이산공간인 올의 연결 성분이 한 점이라고 증명 없이 쓰고, 이것은 (3)과 같은 내용이다."
  - ref: lebl-basic-analysis
    loc: "7.2.4절 연습문제 7.2.5 (p.272)"
    checked: original
    note: "출처는 ℚ 의 서로 다른 두 점마다 그 두 점을 가르는 분리가 있다는 성질을 totally separated 라 부른다. 이것은 이 항목의 완전 비연결과 다른 이름이고 다른 성질의 이름이다. 서로 다른 두 점을 가르는 분리가 있으면 두 점을 함께 품는 연결 부분집합이 없으므로(연결 부분집합은 분리의 한쪽에 든다) totally separated 인 공간은 완전 비연결이다. 이 항목은 그 반대 방향을 다루지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. 이산위상은 [[topology-examples]]의 것이고, 부분공간 위상 $\mathcal{T}|_Y$는 [[subspace-topology]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**완전 비연결 공간.** $X$가 **완전 비연결**(totally disconnected)인 것은 정확히 $X$의 모든 점 $x$에서 $x$를 포함하는 연결 성분이 $\{x\}$일 때, 곧 $X$의 연결 성분이 모두 한 점 집합일 때이다. 이때 $X$를 **완전 비연결 공간**이라 한다.

다음이 성립한다.

1. (같은 말) 다음 셋은 서로 같은 말이다.
   - (a) $X$는 완전 비연결이다.
   - (b) $X$의 연결 부분집합은 많아야 한 점을 갖는다. 곧 $A$가 $X$의 연결 부분집합이고 $x$, $y \in A$이면 $x = y$이다.
   - (c) $x$, $y$가 $X$의 서로 다른 점이면 $x$와 $y$를 둘 다 원소로 갖는 $X$의 연결 부분집합이 없다.
2. (공집합과 한 점) $X = \emptyset$이거나 어떤 대상 $p$에 대하여 $X = \{p\}$이면 $X$는 완전 비연결이다.
3. (이산위상) $\mathcal{T}$가 이산위상이면 $X$는 완전 비연결이다.
4. (부분공간) $X$가 완전 비연결이고 $Y \subseteq X$이면 부분공간 위상을 준 $Y$도 완전 비연결이다.
5. (예) $\mathbb{R}$의 부분집합에 보통 위상의 부분공간 위상을 줄 때, 정수 전체 $\mathbb{Z}$, 유리수 전체 $\mathbb{Q}$, 무리수 전체 $\mathbb{R} - \mathbb{Q}$는 완전 비연결이다. 아래끝 위상의 $\mathbb{R}_l$([[lower-limit-topology]])도 완전 비연결이다. $\mathbb{Z}$의 위상은 이산위상이고, $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$, $\mathbb{R}_l$의 위상은 이산위상이 아니다. 따라서 (3)의 거꾸로는 성립하지 않을 수 있다.
6. (연결공간과 함께) $X$가 연결공간이면서 완전 비연결이면 $X$에는 서로 다른 두 점이 없다. 따라서 서로 다른 두 점을 가진 연결공간, 예컨대 $\mathbb{R}$과 서로 다른 두 점을 가진 집합 위의 밀착위상은 완전 비연결이 아니다.
:::

:::english
Connected spaces and connected subsets are as in the entry on connected spaces, and connected components are as in the entry on connected components. The discrete topology is as in the entry on examples of topologies, and the subspace topology $\mathcal{T}|_Y$ is as in the entry on the subspace topology. Below, $(X, \mathcal{T})$ is a topological space.

**Totally disconnected spaces.** $X$ is **totally disconnected** exactly when, for every point $x$ of $X$, the connected component containing $x$ is $\{x\}$, that is, when all connected components of $X$ are one-point sets. Such an $X$ is called a **totally disconnected space**.

The following hold.

1. (Equivalent conditions) The following three are equivalent.
   - (a) $X$ is totally disconnected.
   - (b) Every connected subset of $X$ has at most one point. That is, if $A$ is a connected subset of $X$ and $x, y \in A$, then $x = y$.
   - (c) If $x$ and $y$ are distinct points of $X$, then no connected subset of $X$ has both $x$ and $y$ as elements.
2. (Empty and one-point spaces) If $X = \emptyset$, or $X = \{p\}$ for some object $p$, then $X$ is totally disconnected.
3. (Discrete topology) If $\mathcal{T}$ is the discrete topology, then $X$ is totally disconnected.
4. (Subspaces) If $X$ is totally disconnected and $Y \subseteq X$, then $Y$ with the subspace topology is also totally disconnected.
5. (Examples) When subsets of $\mathbb{R}$ are given the subspace topology of the standard topology, the set $\mathbb{Z}$ of integers, the set $\mathbb{Q}$ of rationals and the set $\mathbb{R} - \mathbb{Q}$ of irrationals are totally disconnected. $\mathbb{R}_l$ with the lower limit topology is also totally disconnected. The topology of $\mathbb{Z}$ is discrete, and the topologies of $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$ and $\mathbb{R}_l$ are not discrete. Hence the converse of (3) can fail.
6. (Together with connectedness) If $X$ is both a connected space and totally disconnected, then $X$ has no two distinct points. Hence a connected space with two distinct points, for example $\mathbb{R}$ or the indiscrete topology on a set with two distinct points, is not totally disconnected.
:::

## 직관

완전 비연결 공간은 공간을 성분으로 나누었을 때 조각이 모두 한 점인 공간입니다. 어떤 두 점도 한 덩어리로 묶을 수 없다는 뜻이어서, (1)의 (b)처럼 "연결 부분집합은 많아야 한 점"이라고 말해도 같습니다. 정의를 성분으로 하든 연결 부분집합으로 하든 같은 것은, 두 점을 함께 품는 연결 부분집합이 있으면 두 점이 같은 성분에 들기 때문입니다([[connected-component]]의 (3)).

비유하자면 모래알로만 된 해변입니다. 모래알 하나하나는 따로 떨어져 있어서, 어떤 두 알도 한 덩어리를 이루지 않습니다. "모래알 하나"가 한 점 성분에, "두 알을 한 덩어리로 집어 들 수 없다"가 (1)의 (c)에 맞습니다. 그러나 모래알은 서로 아주 가까이 붙어 있을 수 있습니다. $\mathbb{Q}$에서는 한 유리수의 어떤 근방에도 다른 유리수가 있어서 한 점 집합이 열려 있지 않습니다. 그래서 완전 비연결은 이산위상보다 약한 성질입니다((5)).

## 성질의 증명

:::proof
아래에서 "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이고, "연결 (5)"처럼 쓴 것은 [[connected-space]]의 번호이며, "예 (1)"처럼 쓴 것은 [[connected-components-examples]]의 번호이다.

**(1).** (a)이면 (b). $A$가 연결 부분집합이고 $x$, $y \in A$라 하자. 성분 (1)에 의해 $A$는 $x$를 포함하는 성분에 포함되고, (a)에 의해 그 성분은 $\{x\}$이므로 $y \in \{x\}$, 곧 $y = x$이다.

(b)이면 (c). $x \ne y$인데 $x$와 $y$를 둘 다 원소로 갖는 연결 부분집합 $A$가 있으면 (b)에 의해 $x = y$가 되어 모순이다.

(c)이면 (a). $x \in X$이고 $C$가 $x$를 포함하는 성분이라 하자. 성분 (1)에 의해 $x \in C$이고 $C$는 연결 부분집합이다. $y \in C$이고 $y \ne x$이면 $C$는 $x$와 $y$를 둘 다 원소로 갖는 연결 부분집합이어서 (c)에 어긋난다. 따라서 $C$의 모든 원소는 $x$이고 $C = \{x\}$이다.

**(2).** 어느 경우에도 $X$에는 서로 다른 두 점이 없으므로 (1)의 (c)가 성립한다(따질 두 점이 없다). (1)에 의해 $X$는 완전 비연결이다.

**(3).** 예 (1)에 의해 모든 $x \in X$에서 $x$를 포함하는 성분은 $\{x\}$이다.

**(4).** $A$가 $(Y, \mathcal{T}|_Y)$의 연결 부분집합이고 $x$, $y \in A$라 하자. 연결 (3)에 의해 $A$는 $X$의 연결 부분집합이므로, $X$에 대한 (1)의 (b)에 의해 $x = y$이다. 따라서 $Y$에 대하여 (1)의 (b)가 성립하고, (1)에 의해 $Y$는 완전 비연결이다.

**(5).** 예 (4), (5), (6)에 의해 $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R} - \mathbb{Q}$, $\mathbb{R}_l$에서 모든 점 $x$를 포함하는 성분은 $\{x\}$이므로 넷 다 완전 비연결이다. [[metric-subspace-topology]]의 (4)의 (i)에 의해 $\mathbb{Z}$의 위상은 이산위상이다. 세 공간에는 점이 있다. $0 \in \mathbb{Q}$이고 $0 \in \mathbb{R}_l$이며, [[open-and-closed-sets-of-reals]]의 (6)의 (i)에 의해 $0 < z < 1$인 무리수 $z$가 있어 $z \in \mathbb{R} - \mathbb{Q}$이다. 예 (5)와 (6)에 의해 이 세 공간에서 그 점 $x$의 한 점 집합 $\{x\}$는 열린집합이 아니므로, 세 공간의 위상은 이산위상이 아니다. 이산위상에서는 모든 부분집합이 열린집합이기 때문이다([[topology-examples]]의 (1)).

**(6).** $X$가 연결공간이라 하자. $X = \emptyset$이면 할 일이 없다. $X \ne \emptyset$이면 성분 (7)에 의해 $X$ 자신이 $X$의 연결 성분이다. $X$의 점 $x$를 잡으면 성분 (4)에 의해 $X$는 $x$를 포함하는 성분이고, 완전 비연결이므로 $X = \{x\}$이다. 따라서 $X$에는 서로 다른 두 점이 없다. [[connected-subsets-of-reals]]의 (3)에 의해 $\mathbb{R}$은 연결공간이고 [[real-number-arithmetic]]의 (K4)에 의해 $0 \ne 1$이며, 연결 (5)의 (ii)에 의해 밀착위상을 준 집합은 연결공간이므로, 서로 다른 두 점이 있으면 완전 비연결이 아니다.
:::

## 예시와 반례

:::example[두 점 위의 연결인 위상]
완전 비연결이 아닌 공간에서는 두 점을 함께 품는 연결 부분집합이 있습니다. 서로 다른 두 점 $a$, $b$와 $X = \{a, b\}$ 위의 위상 $\{\emptyset, \{a\}, X\}$를 보면, 닫힌집합은 $X$, $\{b\}$, $\emptyset$이므로 열린집합이면서 닫힌집합인 것은 $\emptyset$과 $X$뿐이고, [[connected-space]]의 (1)에 의해 $X$는 연결입니다. $X$가 $a$와 $b$를 함께 품으므로 (1)의 (c)가 성립하지 않고, $X$는 완전 비연결이 아닙니다. 한편 한 점 집합 $\{a\}$는 열린집합입니다. 한 점 집합이 열려 있느냐와 완전 비연결이냐는 따로 따져야 합니다.
:::

:::counterexample[완전 비연결이지만 이산이 아닌 예]
(5)의 $\mathbb{Q}$가 그 예입니다. $\mathbb{Q}$의 연결 성분은 모두 한 점이지만, $0$을 품는 $\mathbb{Q}$의 열린집합은 [[metric-subspace-topology]]의 (3)에 의해 어떤 열린구간 $(a, b) \ni 0$과 $\mathbb{Q}$의 교집합을 포함하고, 그 안에는 [[rationals-are-dense|유리수의 조밀성]]의 (2)가 주는 $0 < r < b$인 유리수 $r$, 곧 $0$과 다른 유리수가 있습니다. 그래서 $\{0\}$은 열려 있지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$의 부분집합 $\{1/n : n \in \mathbb{N}\}$은 완전 비연결인가?]
그렇습니다. 이 집합을 $A$라 하면 $A \subseteq \mathbb{Q}$이므로, (5)에 의해 $\mathbb{Q}$가 완전 비연결이고 (4)에 의해 그 부분공간 $A$도 완전 비연결입니다($\mathbb{Q}$의 부분공간 위상을 $A$에 주는 것과 $\mathbb{R}$의 부분공간 위상을 주는 것은 [[subspace-topology]]의 (4)에 의해 같습니다).
:::

:::check[완전 비연결인 공간에서 연결 성분은 늘 닫힌집합인가? 늘 열린집합인가?]
늘 닫힌집합이고, 늘 열린집합은 아닙니다. [[connected-component]]의 (5)에 의해 어느 공간에서나 성분은 닫힌집합이므로, 완전 비연결이면 한 점 집합은 모두 닫힌집합입니다. 그러나 (5)의 $\mathbb{Q}$에서 성분 $\{0\}$은 열린집합이 아닙니다.
:::
