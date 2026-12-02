---
title: 열린 연결 부분집합은 경로연결이다
title_en: Open Connected Sets Are Path-Connected
aliases: [열린 연결집합은 경로연결, 열린집합의 연결과 경로연결, open connected sets are path-connected, open connected subsets of the plane]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 모든 열린 공이 경로연결인 거리공간은 국소 경로연결이고, 그래서 그 열린집합은 연결인 것과 경로연결인 것이 같다. 실수와 그 구간, 평면 ℝ × ℝ, 복소평면이 그런 거리공간이므로, 평면과 복소평면의 열린집합은 연결이면 경로연결이고, 열린집합의 연결 성분은 경로 성분과 같으며 열린집합이다.
requires: [set, subset, interval, open-and-closed-sets-of-reals, topological-space, topology-examples, neighborhood, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, standard-topology-on-reals, metric-subspace-topology, connected-subsets-of-reals, product-topology, maps-into-a-product, max-metric-and-product-topology, connected-space, locally-connected-space, connected-component, continuous-path, path-connected-space, path-connected-subsets-of-reals, product-of-path-connected-spaces, path-component, locally-path-connected-space, path-components-equal-components, complex-plane-as-metric-space]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절: 볼록집합의 예 (content/connectedness.tex:170–178); Connected components and path-connected components 절: 예 (279–281)"
    checked: original
    note: "출처 예(279–281)는 ℝⁿ 의 열린 부분집합이 모두 국소 경로연결이고 그래서 ℝⁿ 의 열린 부분집합에서 연결과 경로연결이 같다고 증명 없이 적는다. 이 강의와 그 선행 강의에는 일반 ℝⁿ 이 없으므로, 이 항목은 (1)의 거리공간 꼴로 증명하고 ℝ, ℝ × ℝ, ℂ 에 쓴다. 출처의 볼록집합 예(170–178)는 ℝⁿ 의 공 B(x, r) 이 볼록이라 경로연결이라고 적는다. 이 항목의 (3)은 공을 최대 거리 d_max 의 공, 곧 두 열린구간의 곱으로 잡아 경로연결을 얻는다(product-of-path-connected-spaces 의 (4)). 유클리드 거리의 공이 경로연결이라는 것은 이 항목이 쓰지 않는다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4절 Convexity 의 첫 문단 (p.16); 9.3절 Path independence 의 path connected 의 정의와 각주 (p.83), 연습문제 9.3.8, 9.3.9 (p.89)"
    checked: original
    note: "출처는 ℝⁿ 의 열린집합 U 에 대해서만, 두 점 사이에 조각마다 매끄러운 경로가 있을 때 path connected 라 정의하고, 연결인 열린집합이 path connected 라는 것을 연습문제로 남긴다고 적는다(p.83). 연습문제 9.3.8 (a)(p.89)가 그것이고, 이 항목의 (3)을 ℝⁿ 의 열린집합에 쓴 것과 같은 물음이다. 출처의 경로는 조각마다 매끄러운 경로이고 이 항목은 연속 경로를 쓴다. 출처 연습문제 9.3.9(p.89)는 열린집합에서 두 정의가 같다는 것을 보이게 한다. 출처 8.1.4절(p.16)은 표준 거리의 ℝⁿ 의 공이 볼록이라고 적는다. Fuglede 의 볼록집합 예와 같은 내용이고, 이 항목의 (3)은 그 대신 최대 거리의 공을 쓴다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절: connected 와 region 의 정의 (source/sec_topologyintro.ptx:195–200), Theorem connbysegments (365–376), 그 뒤의 예와 문단 (387–420)"
    checked: original
    note: "출처는 연결인 열린집합을 region 이라 부르고(199–200), Theorem connbysegments(365–376)의 뒷부분에서 ℂ 의 열린 연결집합의 두 점은 그 안의 가로·세로 선분의 사슬로 이어진다고 증명 없이 진술한다. 출처의 path 는 닫힌구간 [a, b] 위의 연속함수이다. 이 항목의 (4)는 그 가운데 '연속 경로로 이어진다'는 부분과 같은 내용이고, 선분의 사슬은 다루지 않는다. 그 뒤의 예(387–408)는 열린 단위원판의 두 점이 선분 두 개 이하의 사슬로 이어져 원판이 연결이고, 중심을 뺀 원판도 열린 연결집합이지만 선분이 더 필요할 수 있다고 적는다. 출처는 그 뒤 문단(409–420)에서 Theorem connbysegments 의 둘째 부분이 G 가 열려 있지 않으면 일반적으로 성립하지 않는다고 적고, 선분의 사슬로 두 점을 이을 수 없는 원과, 어떤 경로로도 이을 수 없는 점이 있는 위상수학자의 사인곡선을 예로 든다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
---

:::statement
거리공간과 그 예(보통 거리, 부분공간 거리, 최대 거리 $d_{\max}$)는 [[metric-space]], [[metric-space-examples]]의 것이고, 열린 공 $B(x, r)$는 [[open-ball]]의 것이며, "사이의 점을 모두 갖는다"는 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 것이고, 거리위상 $\mathcal{T}_d$는 [[topology-examples]]의 것이다. $\mathbb{R}$의 보통 위상은 [[standard-topology-on-reals]]의 (5)의 것이고, $\mathbb{R} \times \mathbb{R}$의 보통 위상은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)의 것이며, $\mathbb{C}$의 거리 $d(z, w) = |z - w|$는 [[complex-plane-as-metric-space|거리공간으로서의 복소평면]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이다. 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이며, 국소 경로연결은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 부분집합에는 부분공간 위상을 준다.

1. (열린 공이 경로연결인 거리공간) $(X, d)$가 거리공간이고 $X$에 거리위상 $\mathcal{T}_d$를 준다고 하자. $X$의 모든 점 $x$와 모든 실수 $r > 0$에 대하여 열린 공 $B(x, r)$가 $(X, \mathcal{T}_d)$의 경로연결 부분집합이면 다음이 성립한다.
   - (i) $(X, \mathcal{T}_d)$는 국소 경로연결 공간이다.
   - (ii) $U$가 $(X, \mathcal{T}_d)$의 열린집합이면, $U$가 연결 부분집합인 것은 정확히 $U$가 경로연결 부분집합일 때이다. 또 모든 $x \in U$에서 $U$에서 $x$를 포함하는 경로 성분은 $U$에서 $x$를 포함하는 연결 성분과 같고, 그것은 $X$의 열린집합이다.
2. (실수와 그 구간) $\mathbb{R}$의 보통 거리는 (1)의 가정을 만족한다. 따라서 보통 위상의 $\mathbb{R}$은 국소 경로연결 공간이다. 또 $I \subseteq \mathbb{R}$이 사이의 점을 모두 갖는 집합(예컨대 구간)이면, $I$에 보통 거리의 부분공간 거리를 준 거리공간도 (1)의 가정을 만족하고, 보통 위상의 부분공간 위상을 준 $I$는 국소 경로연결 공간이다.
3. (평면) $\mathbb{R} \times \mathbb{R}$ 위의 최대 거리 $d_{\max}$는 (1)의 가정을 만족한다. 따라서 보통 위상의 $\mathbb{R} \times \mathbb{R}$은 국소 경로연결 공간이고, $\mathbb{R} \times \mathbb{R}$의 열린집합 $U$에 대하여 (1)의 (ii)가 성립한다. 곧 $U$가 연결인 것은 정확히 경로연결일 때이고, $U$의 경로 성분은 $U$의 연결 성분과 같으며 $\mathbb{R} \times \mathbb{R}$의 열린집합이다.
4. (복소평면) $\mathbb{C}$에 거리 $d(z, w) = |z - w|$의 거리위상을 주면, $\mathbb{C}$의 열린집합 $U$에 대하여 (3)과 같은 것이 성립한다. 곧 $U$가 연결인 것은 정확히 경로연결일 때이고, $U$의 경로 성분은 $U$의 연결 성분과 같으며 $\mathbb{C}$의 열린집합이다.
:::

:::english
Metric spaces and their examples (the usual metric, the subspace metric, the maximum metric $d_{\max}$) are as in the entries on metric spaces and examples of metric spaces, open balls $B(x, r)$ are as in the entry on open balls, "contains every point between any two of its points" is as in the entry on connected subsets of the reals, and the metric topology $\mathcal{T}_d$ is as in the entry on examples of topologies. The standard topology on $\mathbb{R}$ is as in (5) of the entry on the standard topology on the reals, the standard topology on $\mathbb{R} \times \mathbb{R}$ is as in (2) of the entry on the maximum metric and the product topology, and the metric $d(z, w) = |z - w|$ on $\mathbb{C}$ is as in the entry on the complex plane as a metric space. Connected subsets are as in the entry on connected spaces, and connected components are as in the entry on connected components. Path-connected subsets are as in the entry on path-connected spaces, path components are as in the entry on path components, and local path-connectedness is as in the entry on locally path-connected spaces. Subsets carry the subspace topology.

1. (Metric spaces whose open balls are path-connected) Let $(X, d)$ be a metric space with the metric topology $\mathcal{T}_d$. If for every point $x$ of $X$ and every real number $r > 0$ the open ball $B(x, r)$ is a path-connected subset of $(X, \mathcal{T}_d)$, then the following hold.
   - (i) $(X, \mathcal{T}_d)$ is a locally path-connected space.
   - (ii) If $U$ is an open subset of $(X, \mathcal{T}_d)$, then $U$ is a connected subset exactly when $U$ is a path-connected subset. Moreover, for every $x \in U$, the path component of $U$ containing $x$ equals the connected component of $U$ containing $x$, and it is an open subset of $X$.
2. (The reals and their intervals) The usual metric on $\mathbb{R}$ satisfies the hypothesis of (1). Hence $\mathbb{R}$ with the standard topology is a locally path-connected space. Moreover, if $I \subseteq \mathbb{R}$ contains every point between any two of its points (for example, an interval), then the metric space obtained by giving $I$ the subspace metric of the usual metric also satisfies the hypothesis of (1), and $I$ with the subspace topology of the standard topology is a locally path-connected space.
3. (The plane) The maximum metric $d_{\max}$ on $\mathbb{R} \times \mathbb{R}$ satisfies the hypothesis of (1). Hence $\mathbb{R} \times \mathbb{R}$ with the standard topology is a locally path-connected space, and (ii) of (1) holds for every open subset $U$ of $\mathbb{R} \times \mathbb{R}$. That is, $U$ is connected exactly when it is path-connected, and the path components of $U$ equal the connected components of $U$ and are open subsets of $\mathbb{R} \times \mathbb{R}$.
4. (The complex plane) If $\mathbb{C}$ carries the metric topology of the metric $d(z, w) = |z - w|$, then the same as in (3) holds for every open subset $U$ of $\mathbb{C}$. That is, $U$ is connected exactly when it is path-connected, and the path components of $U$ equal the connected components of $U$ and are open subsets of $\mathbb{C}$.
:::

## 직관

경로연결이면 연결입니다([[path-connected-space|경로연결 공간]]의 (3)). 이 항목은 평면처럼 열린 공이 경로연결인 거리공간에서는 열린집합에 대해 거꾸로도 성립한다는 것을 보입니다. 그런 공간에서 열린집합의 점은 그 둘레의 작은 공을 통째로 품고, 공 안에서는 어디로든 걸어갈 수 있습니다. 그래서 공간과 그 열린집합은 [[locally-path-connected-space|국소 경로연결]]이고, [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]에 의해 연결이면 경로연결입니다.

비유하자면, 물이 고인 땅(열린집합)은 어느 점에서나 사방으로 조금씩 물이 퍼져 있어서, 한 덩어리로 고여 있기만 하면 어느 두 점 사이든 물속으로 헤엄쳐 갈 수 있습니다. "사방으로 조금씩"이 점마다 공이 들어간다는 것에, "헤엄쳐 간다"가 공 안의 연속 경로에 맞습니다.

(1)의 가정은 국소 경로연결을 위한 충분조건일 뿐입니다. 열린 공이 경로연결이 아니어도 국소 경로연결일 수 있습니다(아래 반례). (3)에서 평면의 공을 최대 거리로 잡는 것은, 그 공이 두 열린구간의 곱이어서 경로연결이라는 것을 이미 알기 때문입니다([[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (4)). 세 거리가 같은 위상을 주므로 어느 거리로 보든 열린집합은 같습니다.

## 증명

:::idea
점의 근방은 그 점을 중심으로 하는 열린 공을 품고, 그 공은 경로연결인 근방이다. 그래서 공간은 국소 경로연결이고, 국소 경로연결 공간의 열린집합에서는 연결과 경로연결이 같다.
:::

:::hint
거리위상에서 점 $x$의 근방 $U$에는 $B(x, r) \subseteq U$인 $r > 0$이 있습니다.
:::

:::hint
$\mathbb{R} \times \mathbb{R}$의 최대 거리의 공은 두 열린구간의 곱입니다.
:::

:::proof
아래에서 "같음 (3)"처럼 쓴 것은 [[path-components-equal-components]]의 번호이다.

**(1).** (i) $x \in X$이고 $U$가 $(X, \mathcal{T}_d)$에서 $x$의 근방이라 하자. [[neighborhood]]의 (4)의 (b)에 의해 $B(x, r) \subseteq U$인 실수 $r > 0$이 있고, (4)의 (a)에 의해 $B(x, r)$는 $x$의 근방이다. 가정에 의해 $B(x, r)$는 경로연결 부분집합이다. 따라서 $X$는 $x$에서 국소 경로연결이고, $x$는 아무 점이었으므로 국소 경로연결 공간이다.

(ii) (i)에 의해 $(X, \mathcal{T}_d)$는 국소 경로연결 공간이므로 같음 (3)을 쓰면 된다.

**(2).** [[standard-topology-on-reals]]의 (5)에 의해 $\mathbb{R}$의 보통 위상은 보통 거리의 거리위상이다. 실수 $x$와 $r > 0$에 대하여 [[open-ball]]의 (5)에 의해 $B(x, r)$는 열린구간 $(x - r, x + r)$이고, [[path-connected-subsets-of-reals]]의 (2)에 의해 $\mathbb{R}$의 경로연결 부분집합이다. 따라서 (1)의 가정이 성립하고, (1)의 (i)에 의해 $\mathbb{R}$은 국소 경로연결이다.

$I$가 사이의 점을 모두 갖는다고 하고, $I$에 부분공간 거리 $d_I$를 주자. [[metric-subspace-topology]]의 (2)에 의해 $d_I$의 거리위상은 보통 위상의 부분공간 위상이다. $x \in I$이고 $r > 0$이면 [[open-ball]]의 (7)과 (5)에 의해 $B_I(x, r) = (x - r, x + r) \cap I$이다. 이 집합의 두 점 $y < z$ 사이의 실수 $w$는, $(x - r, x + r)$가 구간이므로([[interval]]의 (1)과 구간의 정의의 (ii)) $(x - r, x + r)$에 속하고, $I$가 사이의 점을 모두 가지므로 $I$에 속한다. 곧 $B_I(x, r)$는 사이의 점을 모두 갖고, [[path-connected-subsets-of-reals]]의 (1)에 의해 $\mathbb{R}$의 경로연결 부분집합이며, [[path-connected-space]]의 (1)의 둘째 문장에 의해 $I$의 경로연결 부분집합이다. 따라서 (1)의 가정이 성립하고, (1)의 (i)에 의해 $I$는 국소 경로연결이다.

**(3).** [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $\mathbb{R} \times \mathbb{R}$의 보통 위상은 $d_{\max}$의 거리위상이다. [[product-of-path-connected-spaces]]의 (4)에 의해 $\mathbb{R} \times \mathbb{R}$의 모든 점 $p$와 $r > 0$에 대하여 $B_{d_{\max}}(p, r)$는 보통 위상의 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. 따라서 (1)의 가정이 성립하고, 나머지는 (1)의 (i), (ii)이다.

**(4).** [[complex-plane-as-metric-space]]의 (1)에 의해 $\mathbb{C}$는 곱집합 $\mathbb{R} \times \mathbb{R}$ 그 자체이고, (2)에 의해 거리 $d$의 거리위상은 $\mathbb{R} \times \mathbb{R}$의 보통 위상과 같다. 따라서 위상공간 $\mathbb{C}$는 보통 위상의 $\mathbb{R} \times \mathbb{R}$과 같은 위상공간이고, (4)는 (3)과 같은 진술이다.
:::

## 예시와 반례

:::example[세로축을 뺀 평면]
$U = (\mathbb{R} \times \mathbb{R}) - (\{0\} \times \mathbb{R})$, 곧 첫 좌표가 $0$이 아닌 점 전체를 봅시다. $H_+ = \{x \in \mathbb{R} : 0 < x\} \times \mathbb{R}$와 $H_- = \{x \in \mathbb{R} : x < 0\} \times \mathbb{R}$로 두면 $U = H_+ \cup H_-$입니다. 두 반직선은 [[open-and-closed-sets-of-reals]]의 (1)에 의해 열린집합이므로 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 $H_+$, $H_-$는 열린집합이고, [[topological-space]]의 (1)에 의해 $U$도 열린집합입니다. 두 반직선과 $\mathbb{R}$은 [[path-connected-subsets-of-reals]]의 (2)에 의해 경로연결이므로 [[product-of-path-connected-spaces]]의 (3)에 의해 $H_+$, $H_-$는 경로연결입니다.

$a < 0$이고 $(1, 0)$에서 $(a, b) \in H_-$로 가는 $U$의 연속 경로 $\gamma$가 있다면, [[continuous-path]]의 (5), (4)와 사영 $\pi_1$의 연속([[maps-into-a-product]]의 (1)의 (i))에 의해 $\pi_1 \circ \gamma$는 $1$에서 $a$로 가는 $\mathbb{R}$의 연속 경로이고, $a < 0 < 1$이므로 [[path-connected-subsets-of-reals]]의 (4)에 의해 첫 좌표가 $0$인 $\gamma(t)$가 있어 $\gamma(t) \notin U$가 됩니다. 그래서 $(1, 0)$을 포함하는 $U$의 경로 성분은 $H_-$와 만나지 않고, [[path-component]]의 (5)에 의해 $H_+$를 포함하므로 $H_+$입니다. 같은 방법으로 $(-1, 0)$을 포함하는 경로 성분은 $H_-$이고, $U$의 모든 점이 둘 가운데 하나에 속하므로 경로 성분은 이 둘뿐입니다. (3)에 의해 $U$의 연결 성분도 정확히 $H_+$와 $H_-$입니다. 연결 성분을 직접 구하지 않고 연속 경로로 구한 것입니다.
:::

:::counterexample[열린 공이 경로연결이 아닌 국소 경로연결 공간]
서로 다른 두 점 이상을 가진 집합 $X$에 이산 거리 $d$를 줍시다. [[open-ball]]의 (6)에 의해 $B(x, 2) = X$이고, [[open-set-in-metric-space]]의 (4)의 (iii)에 의해 $X$의 모든 부분집합이 열린집합이므로 거리위상은 이산위상입니다. [[path-connected-space]]의 (4)의 (iii)에 의해 $X$는 경로연결이 아니므로 공 $B(x, 2)$는 경로연결이 아니고, (1)의 가정이 성립하지 않습니다. 그래도 $X$는 이산위상이므로 [[locally-path-connected-space|국소 경로연결 공간]]의 (5)의 (i)에 의해 국소 경로연결입니다. 반지름이 $1$ 이하인 공은 [[open-ball]]의 (6)에 의해 한 점이어서 경로연결이고, 작은 공만으로 국소 경로연결이 나온 것입니다.
:::

## 확인 질문

:::check[거리공간 $(X, d)$에서 모든 열린 공이 연결 부분집합이면 $X$는 국소 연결인가?]
그렇습니다. (1)의 (i)의 증명에서 "경로연결"을 "연결"로 바꾸면 됩니다. 점 $x$의 근방 $U$에는 $B(x, r) \subseteq U$인 $r > 0$이 있고([[neighborhood]]의 (4)의 (b)), 이 공은 $x$의 근방이며 가정에 의해 연결이므로, [[locally-connected-space|국소 연결 공간]]의 정의를 만족합니다.
:::

:::check[$\mathbb{R} \times \mathbb{R}$의 열린집합 $U$와 그 경로 성분 $P$에 대하여 $U - P$는 $\mathbb{R} \times \mathbb{R}$의 열린집합인가?]
그렇습니다. (3)에 의해 $U$의 경로 성분은 모두 $\mathbb{R} \times \mathbb{R}$의 열린집합입니다. [[path-component]]의 (3)을 공간 $U$에 쓰면 $U - P$는 $P$가 아닌 $U$의 경로 성분 전체의 합집합이므로, 위상의 조건 (ii)([[topological-space]])에 의해 열린집합입니다.
:::
