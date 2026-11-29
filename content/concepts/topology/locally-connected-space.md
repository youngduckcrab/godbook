---
title: 국소 연결 공간
title_en: Locally Connected Spaces
aliases: [국소 연결, 국소연결, locally connected space, locally connected, locally connected at a point]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 점의 모든 근방 안에 그 점의 연결인 근방이 있을 때 공간이 그 점에서 국소 연결이라 하고, 모든 점에서 그러면 국소 연결 공간이라 한다. 국소 연결인 것은 모든 열린집합의 연결 성분이 열린집합이라는 것과 같고, 국소 연결 공간의 열린 부분공간도 국소 연결이다. 실수와 평면은 국소 연결이고, 완전 비연결 공간은 이산일 때만 국소 연결이며, 실수의 열린집합의 연결 성분은 열린구간이나 열린 반직선이나 실수 전체이다.
requires: [set, subset, set-operations, closed-set, continuous-map, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, least-upper-bound-property, infimum-exists, interval, open-ball, topological-space, topology-examples, neighborhood, interior-and-closure, subspace-topology, open-and-closed-sets-of-reals, standard-topology-on-reals, max-metric-and-product-topology, connected-space, connected-subsets-of-reals, product-of-connected-spaces, connected-component, connected-components-examples, totally-disconnected-space]
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절: Definition (content/connectedness.tex:193–195); Connected components and path-connected components 절: Lemma 와 증명 (273–278), 예 (279–281); 연습문제 1.2, 2.9, 2.10 (content/exercises.tex:13, 87, 88); Introduction to homotopy theory 절의 Covering spaces and fundamental groups of spheres 소절, Theorem fundamental-group-of-spheres 의 증명 문장 (content/homotopy.tex:301)"
    checked: original
    note: "정의는 출처 Definition(193–195: x 의 모든 근방이 x 의 연결인 근방을 포함하면 x 에서 국소 연결, 모든 점에서 그러면 국소 연결)과 같고, 출처의 근방도 x 를 포함하는 열린집합이다(topological-spaces.tex:575). 출처 Lemma(273–278)는 국소 연결이면 연결 성분이 모두 열려 있다고 진술하고, 증명은 국소 경로연결 쪽만 쓰고 국소 연결 쪽을 연습문제 2.10(exercises.tex:88)으로 남긴다. 이 항목의 (1)이 그 연습문제를 열린집합 W 의 성분으로 넓힌 것이고, 증명은 출처의 국소 경로연결 쪽 증명(277: 점의 경로연결인 근방이 그 성분에 든다)과 같은 길이다. 출처 예(279–281)는 ℝⁿ 의 열린집합이 국소 경로연결이라고 증명 없이 적는다. (4)의 (ii), (iii)은 그 가운데 ℝ 과 ℝ × ℝ 의 열린집합에 대한 국소 연결을 증명한 것이다. (6)은 출처가 구면의 기본군에 관한 Theorem fundamental-group-of-spheres 의 증명에서 '(0, 1) 의 열린집합은 서로소인 열린구간 (a_i, b_i) 의 합집합'이라고 증명 없이 쓰는 사실(homotopy.tex:301)과 같은 대상이다. 이 항목은 성분이 몇 개인지는 다루지 않는다. 예시 '세 점 위의 국소 연결인 위상'의 위상은 출처 연습문제 1.2(exercises.tex:13: 세 점 위의 위상을 모두 구하라)가 묻는 위상 가운데 하나이다. 반례 '연속인 전단사가 국소 연결을 옮기지 않는 예'는 출처 연습문제 2.9(exercises.tex:87: X 가 국소 연결이면 몫사상 p : X → Y 의 Y 도 국소 연결임을 보이라)와 같이 국소 연결이 사상을 따라 옮겨지는지를 묻고, 몫사상 대신 연속인 전단사를 본 것이다."
  - ref: stacks-project-topology
    loc: "Basic notions 절의 목록 (topology.tex:69–72, 94–96); Connected components 절: Definition 04MD (813–817), Lemma 04ME 와 증명 (819–846)"
    checked: original
    note: "출처의 근방은 x 를 포함하는 열린집합을 포함하는 집합이고(69–72), 열린집합이 아니어도 된다. 출처 Definition 04MD 는 모든 점이 연결인 근방들의 fundamental system 을 가질 때 국소 연결이라 하고, fundamental system of neighbourhoods 라는 말은 Basic notions 절의 목록(94–96)에 정의 없이 든다. 그 말을 'x 의 모든 근방이 그 가운데 하나를 포함한다'로 읽으면 출처의 정의는 이 항목의 (2)의 (c)와 같고, (2)는 그것이 이 사이트의 정의와 같다는 것을 증명한다. 출처 Lemma 04ME 의 (1)(열린 부분집합도 국소 연결)은 (3)이고, (2)(연결 성분이 열려 있다)와 뒤 문장(열린 부분집합의 연결 성분도 열려 있다)은 (1)이며, 마지막 문장(모든 점이 열려 있고 연결인 근방들의 fundamental system 을 갖는다)은 (2)의 (c)에서 (a)로 가는 방향과 같은 내용이다. 출처의 (2)의 증명(840–845)은 x 의 연결인 근방이 x 의 성분에 든다는 것으로, 이 항목의 (1)의 증명과 같은 길이다. 출처는 연결공간이 공집합이 아니기를 요구하지만, 연결인 근방은 점 x 를 품으므로 공집합이 아니어서 이 정의에서는 차이가 생기지 않는다."
  - ref: lebl-basic-analysis
    loc: "1.4.1절 연습문제 1.4.7 (p.43)"
    checked: original
    note: "출처 연습문제 1.4.7 은 서로소인 열린구간들의 집합이 가산임을 보이게 한다. (6)은 ℝ 의 열린집합이 그 연결 성분, 곧 서로소인 열린구간·열린 반직선·ℝ 의 합집합이라는 데까지만 진술하고, 가산성은 다루지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 열린집합의 국소 판정은 [[topological-space]]의 것이고, 근방은 [[neighborhood]]의 것이다. 내부 $\operatorname{Int} E$는 [[interior-and-closure]]의 것이고, 부분공간 위상 $\mathcal{T}|_W$와 "$W$에서 열린"은 [[subspace-topology]]의 것이다. 연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분과 "$W$에서 $x$를 포함하는 연결 성분"은 [[connected-component|연결 성분]]의 것이며, 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이다. 이산위상과 밀착위상은 [[topology-examples]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**국소 연결.** $x \in X$라 하자. $X$가 **$x$에서 국소 연결**(locally connected at $x$)인 것은 정확히 $x$의 모든 근방 $U$에 대하여 $V \subseteq U$이고 $X$의 연결 부분집합인 $x$의 근방 $V$가 있을 때이다. $X$가 **국소 연결**(locally connected)인 것은 정확히 $X$의 모든 점에서 국소 연결일 때이고, 이때 $X$를 **국소 연결 공간**이라 한다.

다음이 성립한다.

1. (열린집합의 성분은 열려 있다) $X$가 국소 연결이고 $W$가 $X$의 열린집합이면, 부분공간 위상을 준 $W$의 연결 성분은 모두 $X$의 열린집합이다. 특히 ($W = X$로 두면) $X$의 연결 성분은 모두 $X$의 열린집합이고, 따라서 열린집합이면서 닫힌집합이다.
2. (판정) 다음 셋은 서로 같은 말이다.
   - (a) $X$는 국소 연결이다.
   - (b) $X$의 모든 열린집합 $W$에 대하여, 부분공간 위상을 준 $W$의 연결 성분은 모두 $X$의 열린집합이다.
   - (c) $X$의 모든 점 $x$와 $x$의 모든 근방 $U$에 대하여, $x \in \operatorname{Int} E$이고 $E \subseteq U$인 $X$의 연결 부분집합 $E$가 있다. 여기서 $E$는 열린집합이 아니어도 된다.
3. (열린 부분공간) $X$가 국소 연결이고 $W$가 $X$의 열린집합이면, 부분공간 위상을 준 $W$도 국소 연결이다.
4. (예)
   - (i) $X = \emptyset$이면 $X$는 국소 연결이다. 이산위상이나 밀착위상을 준 $X$는 국소 연결이다.
   - (ii) 보통 위상의 $\mathbb{R}$([[standard-topology-on-reals]]의 (5))과 $\mathbb{R} \times \mathbb{R}$([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2))은 국소 연결이다.
   - (iii) 따라서 $\mathbb{R}$이나 $\mathbb{R} \times \mathbb{R}$의 열린집합에 부분공간 위상을 주면 국소 연결이다. 예컨대 $\mathbb{R} - \{0\}$은 국소 연결이지만 연결이 아니다.
5. (완전 비연결 공간) $X$가 완전 비연결이고 $x \in X$이면, $X$가 $x$에서 국소 연결인 것은 정확히 $\{x\}$가 $X$의 열린집합일 때이다. 따라서 완전 비연결인 $X$가 국소 연결인 것은 정확히 $\mathcal{T}$가 이산위상일 때이다. 특히 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$와 $\mathbb{R} - \mathbb{Q}$, 그리고 아래끝 위상의 $\mathbb{R}_l$은 어느 점에서도 국소 연결이 아니다.
6. (실수의 열린집합의 성분) $U$가 보통 위상에서 $\mathbb{R}$의 열린집합이고 $C$가 부분공간 위상을 준 $U$의 연결 성분이면, $C$는 다음 넷 가운데 하나이다.
   - $a < b$인 실수 $a$, $b$에 대한 열린구간 $(a, b)$
   - 실수 $a$에 대한 $\{x \in \mathbb{R} : a < x\}$
   - 실수 $b$에 대한 $\{x \in \mathbb{R} : x < b\}$
   - $\mathbb{R}$

   또 $U$는 그 연결 성분 전체의 집합의 합집합이고, $U$의 서로 다른 두 연결 성분은 만나지 않는다.
:::

:::english
Topological spaces, open sets and the local criterion for open sets are as in the entry on topological spaces, and neighborhoods are as in the entry on neighborhoods. The interior $\operatorname{Int} E$ is as in the entry on interior and closure, and the subspace topology $\mathcal{T}|_W$ and "open in $W$" are as in the entry on the subspace topology. Connected spaces and connected subsets are as in the entry on connected spaces, connected components and "the connected component of $W$ containing $x$" are as in the entry on connected components, and total disconnectedness is as in the entry on totally disconnected spaces. The discrete and indiscrete topologies are as in the entry on examples of topologies. Below, $(X, \mathcal{T})$ is a topological space.

**Local connectedness.** Let $x \in X$. $X$ is **locally connected at $x$** exactly when for every neighborhood $U$ of $x$ there is a neighborhood $V$ of $x$ with $V \subseteq U$ that is a connected subset of $X$. $X$ is **locally connected** exactly when it is locally connected at every point of $X$, and then $X$ is called a **locally connected space**.

The following hold.

1. (Components of open sets are open) If $X$ is locally connected and $W$ is an open subset of $X$, then every connected component of $W$, with the subspace topology, is an open subset of $X$. In particular (taking $W = X$), every connected component of $X$ is an open subset of $X$, and hence is both open and closed.
2. (Criterion) The following three are equivalent.
   - (a) $X$ is locally connected.
   - (b) For every open subset $W$ of $X$, every connected component of $W$, with the subspace topology, is an open subset of $X$.
   - (c) For every point $x$ of $X$ and every neighborhood $U$ of $x$, there is a connected subset $E$ of $X$ with $x \in \operatorname{Int} E$ and $E \subseteq U$. Here $E$ need not be open.
3. (Open subspaces) If $X$ is locally connected and $W$ is an open subset of $X$, then $W$ with the subspace topology is also locally connected.
4. (Examples)
   - (i) If $X = \emptyset$, then $X$ is locally connected. $X$ with the discrete or the indiscrete topology is locally connected.
   - (ii) $\mathbb{R}$ with the standard topology and $\mathbb{R} \times \mathbb{R}$ with its standard topology are locally connected.
   - (iii) Hence an open subset of $\mathbb{R}$ or of $\mathbb{R} \times \mathbb{R}$, with the subspace topology, is locally connected. For example, $\mathbb{R} - \{0\}$ is locally connected but not connected.
5. (Totally disconnected spaces) If $X$ is totally disconnected and $x \in X$, then $X$ is locally connected at $x$ exactly when $\{x\}$ is an open subset of $X$. Hence a totally disconnected $X$ is locally connected exactly when $\mathcal{T}$ is the discrete topology. In particular, $\mathbb{Q}$ and $\mathbb{R} - \mathbb{Q}$ with the subspace topology of the standard topology, and $\mathbb{R}_l$ with the lower limit topology, are locally connected at no point.
6. (Components of open subsets of the reals) If $U$ is an open subset of $\mathbb{R}$ in the standard topology and $C$ is a connected component of $U$ with the subspace topology, then $C$ is one of the following four.
   - an open interval $(a, b)$ for real numbers $a < b$
   - $\{x \in \mathbb{R} : a < x\}$ for a real number $a$
   - $\{x \in \mathbb{R} : x < b\}$ for a real number $b$
   - $\mathbb{R}$

   Moreover, $U$ is the union of the set of all its connected components, and two distinct connected components of $U$ do not meet.
:::

## 직관

연결은 공간 전체가 한 덩어리라는 성질이고, 국소 연결은 점 가까이를 아무리 좁게 들여다보아도 그 점 둘레에 한 덩어리인 열린 조각이 있다는 성질입니다. 국소 연결이라고 연결인 것은 아닙니다. $\mathbb{R} - \{0\}$은 두 조각으로 나뉘어 연결이 아니지만 점마다 작은 열린구간이 있어 국소 연결이고((4)의 (iii)), $\mathbb{Q}$는 연결도 국소 연결도 아닙니다((5)).

비유하자면 국소 연결은 "어디에 서 있든 발밑의 땅이 끊기지 않은" 지형입니다. 섬이 여럿이어도 각 섬 안에서는 어디서나 발밑이 이어져 있습니다. "어디에 서 있든"이 모든 점 $x$에, "아무리 좁게 보아도"가 $x$의 모든 근방 $U$에, "발밑의 땅"이 $U$ 안의 연결인 근방 $V$에 맞습니다. 모래알만 있는 해변은 어디에 서도 발밑이 모래알 하나뿐이어서 국소 연결이 아닙니다. 다만 모래알 하나하나가 모두 열린집합이면, 곧 이산위상이면 그 모래알 하나가 연결인 근방이 됩니다((5)).

국소 연결이 쓸모 있는 까닭은 (1)입니다. 점 $x$의 연결인 근방은 $x$의 성분 안에 통째로 들어가므로, 성분의 모든 점이 성분 안에 근방을 갖고 성분은 열린집합이 됩니다. 연결 성분은 일반적으로 닫혀 있을 뿐 열려 있지 않을 수 있는데, 국소 연결이면 열려 있습니다.

## 성질의 증명

:::proof
아래에서 "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이고, "연결 (3)"처럼 쓴 것은 [[connected-space]]의 번호이다.

**(1).** $C$가 $W$의 연결 성분이고 $y \in C$라 하자. $W$는 열린집합이고 $y \in W$이므로 $W$는 $y$의 근방이다. $X$가 $y$에서 국소 연결이므로 $V \subseteq W$이고 $X$의 연결 부분집합인 $y$의 근방 $V$가 있다. 연결 (3)에 의해 $V$는 $(W, \mathcal{T}|_W)$의 연결 부분집합이고, $y \in V \cap C$이므로 공간 $W$에서 성분 (2)에 의해 $V \subseteq C$이다. 곧 $C$의 모든 점 $y$에 대하여 $y \in V$이고 $V \subseteq C$인 $X$의 열린집합 $V$가 있으므로, [[topological-space]]의 (3)에 의해 $C$는 $X$의 열린집합이다.

$W = X$이면 [[subspace-topology]]의 (7)의 (i)에 의해 $\mathcal{T}|_X = \mathcal{T}$이므로 $W$의 성분은 $X$의 성분이다. 따라서 $X$의 성분은 열린집합이고, 성분 (5)에 의해 닫힌집합이기도 하다.

**(2).** (a)이면 (b)는 (1)이다.

(b)이면 (c). $x \in X$이고 $U$가 $x$의 근방이라 하자. $U$는 열린집합이므로, $U$에서 $x$를 포함하는 성분을 $E$라 하면 (b)에 의해 $E$는 $X$의 열린집합이다. 성분 (1)에 의해 $x \in E$이고 $E$는 $U$의 연결 부분집합이며, 연결 (3)에 의해 $X$의 연결 부분집합이다. [[interior-and-closure]]의 (3)에 의해 $\operatorname{Int} E = E$이므로 $x \in \operatorname{Int} E$이고, $E \subseteq U$이다.

(c)이면 (a). $x \in X$이고 $U$가 $x$의 근방이라 하자. $U$에서 $x$를 포함하는 성분을 $E'$이라 한다. $E'$이 $X$의 열린집합임을 보인다. $y \in E'$이라 하자. $E' \subseteq U$이므로 $y \in U$이고 $U$는 $y$의 근방이다. (c)에 의해 $y \in \operatorname{Int} E_1$이고 $E_1 \subseteq U$인 $X$의 연결 부분집합 $E_1$이 있다. 연결 (3)에 의해 $E_1$은 $U$의 연결 부분집합이고, [[interior-and-closure]]의 (1)에 의해 $y \in \operatorname{Int} E_1 \subseteq E_1$이므로 $y \in E_1 \cap E'$이다. 공간 $U$에서 성분 (2)에 의해 $E_1 \subseteq E'$이다. 그러면 $\operatorname{Int} E_1$은 열린집합이고([[interior-and-closure]]의 (1)) $y \in \operatorname{Int} E_1 \subseteq E'$이다. $E'$의 모든 점에서 그러므로 [[topological-space]]의 (3)에 의해 $E'$은 $X$의 열린집합이다. 성분 (1)에 의해 $x \in E'$이고 $E'$은 $U$의 연결 부분집합이므로 연결 (3)에 의해 $X$의 연결 부분집합이다. 곧 $E'$은 $E' \subseteq U$이고 $X$의 연결 부분집합인 $x$의 근방이다. 따라서 $X$는 $x$에서 국소 연결이고, $x$는 아무 점이었으므로 국소 연결이다.

**(3).** $x \in W$이고 $U$가 $(W, \mathcal{T}|_W)$에서 $x$의 근방이라 하자. $W$는 $X$에서 열려 있으므로 [[subspace-topology]]의 (3)의 (ii)에 의해 $U$는 $X$의 열린집합이고, $X$에서 $x$의 근방이다. $X$가 $x$에서 국소 연결이므로 $V \subseteq U$이고 $X$의 연결 부분집합인 $X$에서의 $x$의 근방 $V$가 있다. $V \subseteq U \subseteq W$이고 $V$는 $X$에서 열려 있으므로, [[subspace-topology]]의 (3)의 (i)에 의해 $W$에서 열려 있고 $W$에서 $x$의 근방이다. 연결 (3)에 의해 $V$는 $W$의 연결 부분집합이다. 따라서 $W$는 $x$에서 국소 연결이다.

**(4).** (i) $X = \emptyset$이면 따질 점이 없다. 이산위상이면 $x \in X$와 $x$의 근방 $U$에 대하여 $\{x\}$는 열린집합이고 $\{x\} \subseteq U$이며, 연결 (5)의 (i)에 의해 연결 부분집합이다. 밀착위상이면 [[neighborhood]]의 (5)에 의해 $x$의 근방은 $X$뿐이고, 연결 (5)의 (ii)에 의해 $X$는 연결 부분집합이므로 $V = X$로 두면 된다.

(ii) $\mathbb{R}$. [[standard-topology-on-reals]]의 (5)에 의해 보통 위상은 보통 거리 $d$의 거리위상이다. $x \in \mathbb{R}$이고 $U$가 $x$의 근방이면 [[neighborhood]]의 (4)의 (b)에 의해 $B(x, r) \subseteq U$인 실수 $r > 0$이 있다. [[open-ball]]의 (5)에 의해 $B(x, r)$는 열린구간 $(x - r, x + r)$이고, [[interval]]의 (1)에 의해 구간이므로 [[connected-subsets-of-reals]]의 (2)에 의해 연결 부분집합이다. [[neighborhood]]의 (4)의 (a)에 의해 $B(x, r)$는 $x$의 근방이다.

$\mathbb{R} \times \mathbb{R}$. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $\mathbb{R} \times \mathbb{R}$의 보통 위상은 최대 거리 $d_{\max}$의 거리위상이고 곱위상 $\mathcal{T}_d \otimes \mathcal{T}_d$이다. $p = (p_1, p_2)$이고 $U$가 $p$의 근방이면 [[neighborhood]]의 (4)의 (b)에 의해 $B_{d_{\max}}(p, r) \subseteq U$인 $r > 0$이 있고, (4)의 (a)에 의해 이 공은 $p$의 근방이다. [[open-ball]]의 (8)에 의해 이 공은 $I \times J$이고, 여기서 $I = (p_1 - r, p_1 + r)$, $J = (p_2 - r, p_2 + r)$는 열린구간이다. [[product-of-connected-spaces]]의 (3)에 의해 $I \times J$는 $\mathbb{R} \times \mathbb{R}$의 연결 부분집합이다.

(iii) 첫 문장은 (ii)와 (3)이다. $\mathbb{R} - \{0\} = \{x : x < 0\} \cup \{x : 0 < x\}$이고([[real-order-axioms]]의 (W1)) 두 반직선은 [[open-and-closed-sets-of-reals]]의 (1)에 의해 열린집합이므로, [[topological-space]]의 (1)에 의해 $\mathbb{R} - \{0\}$은 열린집합이고 국소 연결이다. [[connected-components-examples]]의 (3)의 (iii)과 (i)에 의해 $\mathbb{R} - \{0\}$은 연결이 아니다.

**(5).** $X$가 $x$에서 국소 연결이라 하자. [[neighborhood]]의 (1)에 의해 $X$는 $x$의 근방이므로, $X$의 연결 부분집합인 $x$의 근방 $V$가 있다. [[totally-disconnected-space]]의 (1)의 (b)에 의해 $V$의 원소는 모두 $x$이고 $x \in V$이므로 $V = \{x\}$이다. 따라서 $\{x\}$는 열린집합이다. 거꾸로 $\{x\}$가 열린집합이면, $x$의 근방 $U$에 대하여 $\{x\} \subseteq U$이고 $\{x\}$는 연결 (5)의 (i)에 의해 연결 부분집합인 $x$의 근방이다.

둘째 문장. $\mathcal{T}$가 이산위상이면 (4)의 (i)에 의해 국소 연결이다. 거꾸로 $X$가 국소 연결이면 첫 문장에 의해 모든 $x \in X$에서 $\{x\}$는 열린집합이다. $A \subseteq X$이면 $A$의 모든 점 $a$에서 $a \in \{a\}$이고 $\{a\} \subseteq A$이므로 [[topological-space]]의 (3)에 의해 $A$는 열린집합이다. 따라서 $\mathcal{T} = \mathscr{P}(X)$이다.

셋째 문장. [[totally-disconnected-space]]의 (5)에 의해 세 공간은 완전 비연결이고, [[connected-components-examples]]의 (5), (6)에 의해 세 공간의 모든 점 $x$에서 $\{x\}$는 열린집합이 아니다. 첫 문장에 의해 세 공간은 어느 점에서도 국소 연결이 아니다.

**(6).** (4)의 (ii)에 의해 $\mathbb{R}$은 국소 연결이므로 (1)에 의해 $C$는 $\mathbb{R}$의 열린집합이다. 성분 (4)에 의해 $C \ne \emptyset$이다. 성분 (1)에 의해 $C$는 $U$의 연결 부분집합이고 연결 (3)에 의해 $\mathbb{R}$의 연결 부분집합이므로, [[connected-subsets-of-reals]]의 (1)에 의해 $C$는 사이의 점을 모두 갖는다. 이것을 (가)라 부른다. 또 $c \in C$이면 [[neighborhood]]의 (4)의 (b)와 [[open-ball]]의 (5)에 의해 $(c - r, c + r) \subseteq C$인 실수 $r > 0$이 있다. 이것을 (나)라 부른다.

실수 $y$가 $C$의 하계가 아니면 [[upper-bound-and-supremum]]의 하계의 정의와 [[order-properties-of-reals]]의 (1)의 (iii)에 의해 $c_1 < y$인 $c_1 \in C$가 있고, $C$의 상계가 아니면 $y < c_2$인 $c_2 \in C$가 있다. 둘 다이면 $c_1 < y < c_2$이고 (가)에 의해 $y \in C$이다. 이것을 (다)라 부른다.

$C$가 위로 유계라 하자. [[least-upper-bound-property]]의 (U)에 의해 $s = \sup C$가 있다. $s \in C$라면 (나)에 의해 $(s - r, s + r) \subseteq C$인 $r > 0$이 있다. [[order-properties-of-reals]]의 (8)에 의해 $0 < r/2 < r$이고 (2)의 (ii)에 의해 $s < s + r/2 < s + r$이므로 $s + r/2 \in C$인데, $s$는 상계이므로 $s + r/2 \le s$가 되어 (1)의 (i)에 어긋난다. 따라서 $s \notin C$이고, $C$의 모든 원소 $c$는 $c \le s$, $c \ne s$이므로 $c < s$이다. 또 $y < s$이면 [[upper-bound-and-supremum]]의 (4)에 의해 $y$는 $C$의 상계가 아니다.

$C$가 아래로 유계라 하자. [[infimum-exists]]의 (4)에 의해 $t = \inf C$가 있다. $t \in C$라면 (나)의 $r$에 대하여 같은 계산으로 $t - r < t - r/2 < t$이므로 $t - r/2 \in C$인데, $t$는 하계이므로 $t \le t - r/2$가 되어 모순이다. 따라서 $C$의 모든 원소 $c$는 $t < c$이다. 또 $t < y$이면 [[upper-bound-and-supremum]]의 (4)에 의해 $y$는 $C$의 하계가 아니다.

네 경우로 나눈다.

- $C$가 위로도 아래로도 유계인 경우. $C \ne \emptyset$의 원소 $c$에 대하여 $t < c < s$이므로 [[real-order-axioms]]의 (W2)에 의해 $t < s$이다. 위에서 $C \subseteq (t, s)$이다. 거꾸로 $t < y < s$이면 $y$는 하계도 상계도 아니므로 (다)에 의해 $y \in C$이다. 따라서 $C = (t, s)$이다.
- $C$가 위로 유계이고 아래로 유계가 아닌 경우. 위에서 $C \subseteq \{x : x < s\}$이다. $y < s$이면 $y$는 상계가 아니고, $C$에는 하계가 없으므로 $y$는 하계도 아니다. (다)에 의해 $y \in C$이고 $C = \{x \in \mathbb{R} : x < s\}$이다.
- $C$가 아래로 유계이고 위로 유계가 아닌 경우. 같은 방법으로 $C = \{x \in \mathbb{R} : t < x\}$이다.
- 어느 쪽으로도 유계가 아닌 경우. 모든 실수 $y$는 하계도 상계도 아니므로 (다)에 의해 $y \in C$이고 $C = \mathbb{R}$이다.

마지막 문장은 성분 (4)를 공간 $U$에 쓴 것이다. $U$의 모든 점은 어떤 성분에 속하고 성분은 $U$의 부분집합이므로 $U$는 성분 전체의 집합의 합집합이고, 서로 다른 두 성분은 만나지 않는다.
:::

## 예시와 반례

:::example[두 열린구간과 한 반직선의 합집합]
$U = (0, 1) \cup (1, 2) \cup \{x : 5 < x\}$는 세 열린집합의 합집합이므로 $\mathbb{R}$의 열린집합입니다. (6)에 의해 $U$의 성분은 열린구간이나 열린 반직선이고, 실제로 $(0, 1)$, $(1, 2)$, $\{x : 5 < x\}$입니다. 예컨대 $1 \notin U$이므로 $U \cap \{x : x < 1\}$과 $U \cap \{x : 1 < x\}$는 $U$에서 열려 있고 서로소이며 합집합이 $U$입니다. $1/2$를 포함하는 성분은 연결인 $(0, 1)$을 포함하고, [[connected-space]]의 (4)의 (ii)에 의해 그 앞쪽 $U \cap \{x : x < 1\} = (0, 1)$에 갇히므로 $(0, 1)$입니다. 점 $1$ 하나가 빠진 것만으로 $(0, 2)$가 두 성분으로 갈렸습니다.
:::

:::example[세 점 위의 국소 연결인 위상]
$X = \{1, 2, 3\}$에 위상 $\{\emptyset, \{1\}, \{1, 2\}, X\}$([[topology-examples]]의 (8)의 (i))를 줍니다. 점 $1$의 근방은 $\{1\}$, $\{1, 2\}$, $X$이고 $\{1\}$은 연결이므로 $1$에서 국소 연결입니다. 점 $2$의 근방은 $\{1, 2\}$와 $X$인데, $\{1, 2\}$의 부분공간 위상 $\{\emptyset, \{1\}, \{1, 2\}\}$에서 열린집합이면서 닫힌집합인 것은 $\emptyset$과 $\{1, 2\}$뿐이므로 $\{1, 2\}$는 연결이고, $2$에서도 국소 연결입니다. 점 $3$의 근방은 $X$뿐이고 $X$의 열린집합이면서 닫힌집합인 것은 $\emptyset$과 $X$뿐이므로 $X$는 연결입니다. 따라서 $X$는 국소 연결입니다.
:::

:::counterexample[연속인 전단사가 국소 연결을 옮기지 않는 예]
$\mathbb{Q}$에 이산위상을 준 공간에서 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$로 가는 항등함수는, 정의역이 이산위상이므로 연속이고([[continuous-map|위상공간 사이의 연속함수]]의 (3)) 전단사입니다. 정의역은 (4)의 (i)에 의해 국소 연결이지만, 공역은 (5)에 의해 어느 점에서도 국소 연결이 아닙니다. 연결은 연속함수의 상으로 옮겨지지만 국소 연결은 그렇지 않을 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$의 부분집합 $[0, 1]$은 국소 연결인가?]
국소 연결입니다. $[0, 1]$은 $\mathbb{R}$의 열린집합이 아니므로 (3)을 쓸 수 없고 직접 따집니다. $x \in [0, 1]$이고 $U$가 $[0, 1]$에서 $x$의 근방이면 $U = O \cap [0, 1]$인 $\mathbb{R}$의 열린집합 $O$가 있고, (4)의 (ii)의 증명처럼 $(x - r, x + r) \subseteq O$인 $r > 0$이 있습니다. $V = (x - r, x + r) \cap [0, 1]$은 $[0, 1]$에서 열려 있고 $x \in V \subseteq U$입니다. $V$의 두 점 $y < z$ 사이의 실수 $w$는 두 구간에 모두 들므로 $V$는 사이의 점을 모두 갖고, [[connected-subsets-of-reals]]의 (1)에 의해 연결입니다.
:::

:::check[국소 연결 공간 $X$의 연결 성분 $C$에 대하여 $X - C$는 열린집합인가?]
그렇습니다. [[connected-component]]의 (5)에 의해 $C$는 닫힌집합이므로 [[closed-set]]의 정의에 의해 $X - C$는 열린집합입니다. 이것은 국소 연결이 아니어도 성립합니다. 국소 연결이면 (1)에 의해 $C$ 자신도 열린집합이므로, $X$는 $C$와 $X - C$로 갈리는 두 열린집합의 합집합이 됩니다.
:::
