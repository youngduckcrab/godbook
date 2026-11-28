---
title: 경로연결 공간
title_en: Path-Connected Spaces
aliases: [경로연결, 경로연결 부분집합, 경로연결 집합, path-connected space, path-connected set, path-connected subset, arcwise connected]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 모든 두 점 사이에 연속 경로가 있는 공간을 경로연결 공간이라 하고, 부분공간 위상으로 경로연결인 부분집합을 경로연결 부분집합이라 한다. 부분집합은 상이 그 안에 드는 바깥 공간의 연속 경로로 판정하고, 공집합이 아닌 공간은 한 점에서 모든 점으로 연속 경로가 있으면 경로연결이며, 경로연결이면 연결이다. 점이 하나 이하인 공간, 밀착위상, 이산위상의 경우와 연속 경로의 상이 경로연결이라는 것을 보인다.
requires: [set, subset, function, image-and-preimage, recursion-theorem, real-number-arithmetic, order-properties-of-reals, interval, topological-space, topology-examples, subspace-topology, metric-subspace-topology, continuous-map, subspace-and-continuity, connected-space, connected-subsets-of-reals, continuous-path]
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절의 Definition (content/connectedness.tex:152–154), Proposition path-connected-implies-connected 와 증명 (156–162), 그 뒤의 두 예 (163–178); Definitions and first examples 절의 예 two-point-topologies 와 밀착위상(trivial topology)의 정의 (content/topological-spaces.tex:18–34); 연습문제 2.2 (content/exercises.tex:76)"
    checked: original
    note: "경로연결의 정의는 출처 Definition(connectedness.tex:152–154: 모든 두 점 x, y 에 x 에서 y 로 가는 path 가 있으면 path-connected)과 같다. 출처는 공간에 대해 정의하고 부분집합에는 부분공간 위상(subspace)으로 쓴다. 출처의 경로 절(149–200)은 공집합을 따로 말하지 않는다. 이 정의에서는 따질 두 점이 없어 공집합이 경로연결이고, 이것은 위상수학 입문의 connected-space 가 공집합을 연결공간으로 보는 것과 맞는다. (3)은 출처 Proposition path-connected-implies-connected(156–162)이고 증명도 같은 길이다. 출처는 분리 X = U ∪ V 가 있으면 경로의 상이 연결이어서 U 나 V 의 한쪽에 들어가므로 U 의 점에서 V 의 점으로 가는 경로가 없다고 적는다(161). 이 항목은 연속 경로의 상이 연결이라는 것을 continuous-path 의 (6)으로 인용한다. (1)의 '상이 A 에 드는 바깥 공간의 연속 경로로 판정'과 (2)의 '한 점에서 모든 점으로'는 출처가 볼록집합의 예(170–178)에서 경로의 상이 A 에 든다는 것으로 경로연결을 보이는 방식과 같은 판정을 쓴다. (4)의 (ii) 밀착위상에 관해서는 출처가 밀착위상을 trivial topology 로 정의한다(topological-spaces.tex:30–34). 예시 '한 점만 열린 두 점 공간'의 위상은 출처의 예 two-point-topologies(topological-spaces.tex:18–28)의 𝒯₂ = {∅, {a}, X} 와 같다. 확인 질문 '$X = \\{a, b, c\\}$(세 점은 서로 다르다)에 위상 $\\{\\emptyset, \\{a, b\\}, \\{c\\}, X\\}$를 주면 $X$는 경로연결인가? 부분집합 $\\{a, b\\}$는 경로연결인가?'는 출처 연습문제 2.2(exercises.tex:76: X = {a, b, c} 에 위상 {∅, {a, b}, {c}, X} 를 주면 연결인가, 경로연결인가)와 같은 공간, 같은 물음이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence 의 경로연결의 정의와 각주 (p.83), 연습문제 9.3.4, 9.3.8 (b), 9.3.9 (p.89)"
    checked: original
    note: "이 출처는 ℝⁿ 의 열린집합 U 에 대해서만, 두 점 사이에 조각마다 매끄러운 경로가 있을 때 path connected 라 정의하고(p.83), 각주에서 보통은 연속인 경로로 정의하며 열린집합에서는 두 정의가 같다고 적고 이것을 연습문제 9.3.9(p.89)로 둔다. 이 항목은 모든 위상공간에 연속 경로로 정의한다. 연습문제 9.3.8 (b)(p.89: 열린 경로연결 집합은 연결임을 보이라)는 (3)을 ℝⁿ 의 열린집합에 쓴 것과 같은 물음이다. 연습문제 9.3.4(p.89: ℝⁿ 의 별 모양 영역, 곧 한 점 p 에서 모든 점으로 가는 선분이 안에 드는 열린집합은 path connected 임을 보이라)는 (2)의 '한 점에서 모든 점으로'와 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절의 Theorem connbysegments, source/sec_topologyintro.ptx:365–376"
    checked: original
    note: "Theorem connbysegments 의 첫 문장(G ⊆ ℂ 의 두 점이 G 안의 path 로 이어지면 G 는 연결)은 (3)을 ℂ 의 부분집합에 쓴 것과 같은 내용이다. 이 출처의 path 는 닫힌구간 [a, b] 위의 연속함수이고, continuous-path 의 (7)로 이 사이트의 연속 경로와 잇는다. 출처는 증명을 적지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간은 [[topological-space]]의 것이고, 이산위상과 밀착위상은 [[topology-examples]]의 것이며, 부분공간 위상 $\mathcal{T}|_A$는 [[subspace-topology]]의 것이다. 연속 경로와 그 시작점, 끝점, 상, 이은 연속 경로 $\gamma \ast \delta$, 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path|연속 경로]]의 것이다. 연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**경로연결 공간.** $(X, \mathcal{T})$가 **경로연결 공간**(path-connected space)인 것은 정확히 $X$의 모든 점 $x$, $y$에 대하여 $x$에서 $y$로 가는 $X$의 연속 경로가 있을 때이다. 이것을 "$X$는 **경로연결**이다"라고도 한다. 이 정의에서 $X = \emptyset$이면 따질 점이 없으므로 공집합은 경로연결 공간이다. 이것은 [[connected-space|연결공간]]이 공집합을 연결공간으로 보는 것과 맞는다.

**경로연결 부분집합.** $A \subseteq X$가 $X$의 **경로연결 부분집합**(path-connected subset)인 것은 정확히 부분공간 위상을 준 $(A, \mathcal{T}|_A)$가 경로연결 공간일 때이다. 이것을 "$A$는 경로연결이다", "$A$는 **경로연결 집합**이다"라고도 한다.

다음이 성립한다.

1. (부분집합의 판정) $A \subseteq X$가 $X$의 경로연결 부분집합인 것은 정확히 $A$의 모든 점 $x$, $y$에 대하여 $x$에서 $y$로 가는 $X$의 연속 경로 가운데 상이 $A$의 부분집합인 것이 있을 때이다. 또 $A \subseteq Y \subseteq X$이면, $A$가 위상공간 $(Y, \mathcal{T}|_Y)$의 경로연결 부분집합인 것은 정확히 $A$가 $X$의 경로연결 부분집합일 때이다. $X$가 $X$ 자신의 경로연결 부분집합인 것은 정확히 $(X, \mathcal{T})$가 경로연결 공간일 때이다.
2. (한 점에서 모든 점으로) $X \ne \emptyset$이라 하자. $X$가 경로연결 공간인 것은 정확히 $X$의 어떤 점 $p$에서 $X$의 모든 점으로 가는 연속 경로가 있을 때이다. 이때 $X$의 모든 점 $p$가 이 성질을 갖는다.
3. (경로연결이면 연결) 경로연결 공간은 연결공간이다. 따라서 $X$의 경로연결 부분집합은 $X$의 연결 부분집합이다.
4. (예)
   - (i) $X$에 서로 다른 두 점이 없으면, 곧 $X$의 모든 점 $x$, $y$에서 $x = y$이면, $(X, \mathcal{T})$는 경로연결 공간이다. 특히 모든 위상공간 $X$에서 $\emptyset$과, 점 $p \in X$의 한 점 집합 $\{p\}$는 $X$의 경로연결 부분집합이다.
   - (ii) 밀착위상 $\{\emptyset, X\}$를 준 $X$는 경로연결 공간이다.
   - (iii) $\mathcal{T}$가 이산위상 $\mathscr{P}(X)$이면, $A \subseteq X$가 $X$의 경로연결 부분집합인 것은 정확히 $A$에 서로 다른 두 점이 없을 때이다. 특히 $X$에 서로 다른 두 점이 있으면 이산위상을 준 $X$는 경로연결 공간이 아니다.
5. (연속 경로의 상) $\gamma$가 $X$의 연속 경로이면 그 상 $\gamma([0, 1])$은 $X$의 경로연결 부분집합이다.
:::

:::english
Topological spaces are as in the entry on topological spaces, the discrete and indiscrete topologies as in the entry on examples of topologies, and the subspace topology $\mathcal{T}|_A$ as in the entry on the subspace topology. Paths, their initial and terminal points and images, the concatenation $\gamma \ast \delta$ and the reverse $\gamma^-$ are as in the entry on paths. Connected spaces and connected subsets are as in the entry on connected spaces. Below, $(X, \mathcal{T})$ is a topological space.

**Path-connected spaces.** $(X, \mathcal{T})$ is a **path-connected space** exactly when for all points $x$, $y$ of $X$ there is a path in $X$ from $x$ to $y$. We also say that "$X$ is **path-connected**". Under this definition, if $X = \emptyset$ there are no points to check, so the empty set is a path-connected space. This agrees with the entry on connected spaces, which regards the empty set as a connected space.

**Path-connected subsets.** $A \subseteq X$ is a **path-connected subset** of $X$ exactly when $(A, \mathcal{T}|_A)$, with the subspace topology, is a path-connected space. We also say that "$A$ is path-connected" or that "$A$ is a **path-connected set**".

The following hold.

1. (Criterion for subsets) $A \subseteq X$ is a path-connected subset of $X$ exactly when for all points $x$, $y$ of $A$ some path in $X$ from $x$ to $y$ has image contained in $A$. Moreover, if $A \subseteq Y \subseteq X$, then $A$ is a path-connected subset of the topological space $(Y, \mathcal{T}|_Y)$ exactly when $A$ is a path-connected subset of $X$. $X$ is a path-connected subset of itself exactly when $(X, \mathcal{T})$ is a path-connected space.
2. (From one point to all points) Suppose $X \ne \emptyset$. $X$ is a path-connected space exactly when there is a point $p$ of $X$ from which there is a path to every point of $X$. In that case every point $p$ of $X$ has this property.
3. (Path-connected implies connected) A path-connected space is a connected space. Hence a path-connected subset of $X$ is a connected subset of $X$.
4. (Examples)
   - (i) If $X$ has no two distinct points, that is, if $x = y$ for all points $x$, $y$ of $X$, then $(X, \mathcal{T})$ is a path-connected space. In particular, in every topological space $X$, $\emptyset$ and the one-point set $\{p\}$ of a point $p \in X$ are path-connected subsets of $X$.
   - (ii) $X$ with the indiscrete topology $\{\emptyset, X\}$ is a path-connected space.
   - (iii) If $\mathcal{T}$ is the discrete topology $\mathscr{P}(X)$, then $A \subseteq X$ is a path-connected subset of $X$ exactly when $A$ has no two distinct points. In particular, if $X$ has two distinct points, then $X$ with the discrete topology is not a path-connected space.
5. (Images of paths) If $\gamma$ is a path in $X$, then its image $\gamma([0, 1])$ is a path-connected subset of $X$.
:::

## 직관

연결은 "공간을 두 열린 조각으로 가를 수 없다"는 부정의 꼴로 한 덩어리를 말합니다. 경로연결은 "어느 두 점이든 공간 안에서 걸어서 오갈 수 있다"는 긍정의 꼴로 한 덩어리를 말합니다. 비유하자면 섬들로 이루어진 나라에서 다리를 놓아 모든 마을을 걸어서 오갈 수 있으면 경로연결입니다. "모든 두 마을"이 정의의 "모든 점 $x$, $y$"에, "걸어서 오가는 길"이 연속 경로에 맞습니다.

(3)은 걸어서 오갈 수 있으면 갈라져 있지 않다는 것입니다. 공간이 두 열린 조각으로 갈라져 있다면, 한 조각에서 다른 조각으로 가는 연속 경로의 상은 연결이므로 한쪽 조각에 통째로 들어가야 하는데, 시작점과 끝점이 서로 다른 조각에 있으니 그럴 수 없습니다. 이 항목은 (3)의 거꾸로, 곧 "연결이면 경로연결인가"를 다루지 않습니다.

(2)는 확인할 일을 줄여 줍니다. 한 점 $p$에서 모든 점으로 갈 수 있으면, 두 점 $x$, $y$ 사이는 "$x$에서 $p$로 되돌아간 뒤 $p$에서 $y$로" 가면 됩니다. 이것이 [[continuous-path|연속 경로]]의 거꾸로 가기와 잇기입니다.

## 성질의 증명

:::proof
아래에서 "경로 (5)"처럼 쓴 것은 [[continuous-path]]의 번호이다.

**(1).** 첫 문장. $A$가 경로연결 부분집합이라 하고 $x$, $y \in A$라 하자. 정의에 의해 $x$에서 $y$로 가는 $(A, \mathcal{T}|_A)$의 연속 경로 $\beta$가 있고, 경로 (5)에 의해 같은 집합 $\beta$는 상이 $A$의 부분집합인 $X$의 연속 경로이며 시작점과 끝점이 같다. 거꾸로 $A$의 모든 점 $x$, $y$에 대하여 $x$에서 $y$로 가며 상이 $A$의 부분집합인 $X$의 연속 경로 $\gamma$가 있다고 하자. 경로 (5)에 의해 같은 집합 $\gamma$는 $x$에서 $y$로 가는 $A$의 연속 경로이므로 $A$는 경로연결 부분집합이다.

둘째 문장. [[subspace-topology]]의 (4)에 의해 $(\mathcal{T}|_Y)|_A = \mathcal{T}|_A$이다. 따라서 "$A$가 $(Y, \mathcal{T}|_Y)$의 경로연결 부분집합"과 "$A$가 $X$의 경로연결 부분집합"은 둘 다 위상공간 $(A, \mathcal{T}|_A)$가 경로연결 공간이라는 같은 말이다.

셋째 문장. [[subspace-topology]]의 (7)의 (i)에 의해 $\mathcal{T}|_X = \mathcal{T}$이므로 $(X, \mathcal{T}|_X)$와 $(X, \mathcal{T})$는 같은 위상공간이다.

**(2).** $X$가 경로연결이면, $X \ne \emptyset$이므로 점 $p \in X$가 있고 정의에 의해 $p$에서 모든 점으로 가는 연속 경로가 있다. 거꾸로 $p \in X$에서 $X$의 모든 점으로 가는 연속 경로가 있다고 하자. $x$, $y \in X$이면 $p$에서 $x$로 가는 연속 경로 $\alpha$와 $p$에서 $y$로 가는 연속 경로 $\beta$가 있다. 경로 (2)에 의해 $\alpha^-$는 $x$에서 $p$로 가는 연속 경로이고, $\alpha^-(1) = p = \beta(0)$이므로 경로 (3)에 의해 $\alpha^- \ast \beta$는 $x$에서 $y$로 가는 연속 경로이다. 따라서 $X$는 경로연결이다. 마지막 문장은 $X$가 경로연결이면 정의에 의해 어느 점에서나 모든 점으로 연속 경로가 있다는 것이다.

**(3).** $X$가 경로연결 공간인데 연결공간이 아니라고 하자. 분리 $(U, V)$가 있고 $U \ne \emptyset$, $V \ne \emptyset$이므로 $x \in U$와 $y \in V$가 있다. $x$에서 $y$로 가는 연속 경로 $\gamma$가 있고, 경로 (6)에 의해 $C = \gamma([0, 1])$은 $X$의 연결 부분집합이다. $U$, $V$는 $U \cap V = \emptyset$, $U \cup V = X$인 열린집합이므로 [[connected-space]]의 (4)의 (ii)에 의해 $C \subseteq U$이거나 $C \subseteq V$이다. $C \subseteq U$이면 $y = \gamma(1) \in C \subseteq U$이므로 $y \in U \cap V = \emptyset$이 되어 모순이고, $C \subseteq V$이면 같은 방식으로 $x \in U \cap V$가 되어 모순이다. 따라서 $X$는 연결공간이다.

$A$가 $X$의 경로연결 부분집합이면 $(A, \mathcal{T}|_A)$는 경로연결 공간이므로 방금 보인 것에 의해 연결공간이고, 이것이 $A$가 $X$의 연결 부분집합이라는 뜻이다.

**(4).** (i) $x$, $y \in X$이면 가정에 의해 $x = y$이고, 경로 (1)에 의해 $x$의 상수 연속 경로가 $x$에서 $y$로 간다. 따라서 $X$는 경로연결이다. $\emptyset$과 $\{p\}$에는 서로 다른 두 점이 없으므로, 부분공간 위상을 준 이 집합들에 방금 보인 것을 쓰면 둘 다 경로연결 부분집합이다.

(ii) $x$, $y \in X$라 하자. $0 \le t < 1$이면 값이 $x$이고 $t = 1$이면 값이 $y$인 함수 $\gamma : [0, 1] \to X$를 [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)로 정한다([[order-properties-of-reals]]의 (1)의 (iii)에 의해 $[0, 1]$의 점 $t$마다 $t < 1$과 $t = 1$ 가운데 정확히 하나가 성립한다). [[continuous-map]]의 (4)에 의해 밀착위상으로 가는 함수는 모두 연속이므로 $\gamma$는 연속이고, $\gamma(0) = x$([[interval]]의 (3)과 [[order-properties-of-reals]]의 (5)의 (ii)에 의해 $0 \in [0, 1]$이고 $0 < 1$), $\gamma(1) = y$이다. 따라서 $X$는 경로연결이다.

(iii) $A$에 서로 다른 두 점이 없으면 (i)에 의해 경로연결 부분집합이다. 거꾸로 $A$가 경로연결 부분집합이면 (3)에 의해 연결 부분집합이고, [[connected-space]]의 (5)의 (iii)에 의해 $A$에는 서로 다른 두 점이 없다. 마지막 문장은 이것을 $A = X$에 쓰고 (1)의 셋째 문장을 쓴 것이다.

**(5).** $C = \gamma([0, 1])$의 두 점은 상의 정의에 의해 $\gamma(a)$, $\gamma(b)$($a$, $b \in [0, 1]$) 꼴이다. 경로 (8)에 의해 $\gamma$의 $a$에서 $b$까지의 부분 연속 경로는 $\gamma(a)$에서 $\gamma(b)$로 가고 상이 $C$의 부분집합이다. 따라서 (1)의 첫 문장에 의해 $C$는 경로연결 부분집합이다.
:::

## 예시와 반례

:::example[한 점만 열린 두 점 공간]
$a \ne b$이고 $X = \{a, b\}$에 위상 $\mathcal{T} = \{\emptyset, \{a\}, X\}$를 줍시다([[topology-examples]]의 (9)에서 $A = \{a\}$, $B = X$로 둔 위상). $0 \le t < 1$이면 $\gamma(t) = a$이고 $\gamma(1) = b$인 함수 $\gamma : [0, 1] \to X$의 역상은 $\gamma^{-1}(\emptyset) = \emptyset$, $\gamma^{-1}(X) = [0, 1]$, $\gamma^{-1}(\{a\}) = \{t \in [0, 1] : t < 1\}$입니다. 마지막 집합은 열린구간 $(-1, 1)$과 $[0, 1]$의 교집합이므로 [[metric-subspace-topology]]의 (3)에 의해 $[0, 1]$에서 열려 있습니다. 그래서 $\gamma$는 $a$에서 $b$로 가는 연속 경로이고, [[continuous-path]]의 (2)에 의해 $\gamma^-$는 $b$에서 $a$로 갑니다. 상수 연속 경로까지 더하면 모든 두 점 사이에 연속 경로가 있으므로 $X$는 경로연결입니다. 이 위상은 이산위상도 밀착위상도 아니고, $\{a\}$가 열려 있지만 닫혀 있지 않은 공간입니다.
:::

:::counterexample[연결 부분집합이 아닌 두 점]
$\mathbb{R}$에 보통 위상을 주면 $\{0, 1\}$은 $0$과 $1$ 사이의 $\tfrac{1}{2}$을 갖지 않으므로 [[connected-subsets-of-reals]]의 (1)에 의해 연결 부분집합이 아니고, (3)의 대우에 의해 경로연결 부분집합도 아닙니다. 바깥 공간 $\mathbb{R}$에서는 $0$에서 $1$로 가는 연속 경로 $\gamma(t) = t$([[continuous-map]]의 (1)의 항등함수를 [[subspace-and-continuity]]의 (2)로 $[0, 1]$에 제한한 것)가 있지만, 그 상 $[0, 1]$이 $\{0, 1\}$에 들지 않으므로 (1)의 판정을 만족하지 않습니다. 부분집합의 경로연결은 바깥 공간에서 두 점을 이을 수 있는지가 아니라 그 집합 안에서 이을 수 있는지를 묻습니다.
:::

## 확인 질문

:::check[$X = \{a, b, c\}$(세 점은 서로 다르다)에 위상 $\{\emptyset, \{a, b\}, \{c\}, X\}$를 주면 $X$는 경로연결인가? 부분집합 $\{a, b\}$는 경로연결인가?]
$X$는 경로연결이 아니고 $\{a, b\}$는 경로연결입니다. $\{a, b\}$와 $\{c\}$는 공집합이 아니고 서로소인 열린집합이며 합집합이 $X$이므로 $(\{a, b\}, \{c\})$는 분리이고, $X$는 연결이 아닙니다. (3)의 대우에 의해 $X$는 경로연결이 아닙니다. $\{a, b\}$의 부분공간 위상은 원소마다 $\{a, b\}$와의 교집합을 구한 $\{\emptyset, \{a, b\}\}$, 곧 밀착위상이므로 (4)의 (ii)에 의해 $\{a, b\}$는 경로연결 부분집합입니다.
:::

:::check[경로연결 공간 $X$와 점 $p \in X$에 대하여 $X - \{p\}$는 늘 경로연결인가?]
그렇다고 할 수 없습니다. 서로 다른 세 점의 $X = \{a, b, c\}$에 $\mathcal{T} = \{\emptyset, \{a\}, \{c\}, \{a, c\}, X\}$를 줍시다. 원소끼리의 합집합과 교집합이 모두 다시 $\mathcal{T}$의 원소이고 $\emptyset, X \in \mathcal{T}$이므로 위상의 조건 (i)–(iii)을 만족합니다. $0 \le t < 1$이면 값이 $a$이고 $t = 1$이면 값이 $b$인 함수 $\gamma : [0, 1] \to X$를 보면, 역상은 $\gamma^{-1}(\{a\}) = \gamma^{-1}(\{a, c\}) = \{t \in [0, 1] : t < 1\}$, $\gamma^{-1}(\{c\}) = \emptyset$, $\gamma^{-1}(X) = [0, 1]$입니다. $\{t \in [0, 1] : t < 1\} = (-1, 1) \cap [0, 1]$은 [[metric-subspace-topology]]의 (3)에 의해 $[0, 1]$에서 열려 있으므로 $\gamma$는 $a$에서 $b$로 가는 연속 경로입니다. $a$와 $c$의 자리를 바꾼 같은 꼴의 함수는 $c$에서 $b$로 가는 연속 경로이고, 그것을 [[continuous-path]]의 (2)로 거꾸로 하고 (3)으로 이으면 $a$에서 $c$로 갈 수 있으므로, (2)에 의해 $b$에서 모든 점으로 가는 연속 경로가 있어 $X$는 경로연결입니다. 그러나 $X - \{b\} = \{a, c\}$의 부분공간 위상은 $\{\emptyset, \{a\}, \{c\}, \{a, c\}\}$, 곧 이산위상이므로 (4)의 (iii)에 의해 경로연결이 아닙니다.
:::
