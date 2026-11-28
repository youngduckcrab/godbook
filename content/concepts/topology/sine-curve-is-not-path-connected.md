---
title: 사인곡선은 경로연결이 아니다
title_en: The Topologist's Sine Curve Is Not Path-Connected
aliases: [연결이지만 경로연결이 아닌 공간, 위상수학자의 사인곡선의 경로 성분, topologist's sine curve is not path-connected]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 위상수학자의 사인곡선에서 세로 선분의 점과 곡선 부분의 점을 잇는 연속 경로는 없다. 그래서 사인곡선은 연결이지만 경로연결이 아니고, 그 경로 성분은 곡선 부분과 선분 부분 둘이며, 곡선 부분은 닫혀 있지 않은 경로 성분이다. 사인곡선은 선분 부분의 어느 점에서도 국소 경로연결이 아니고, 경로연결 집합의 폐포가 경로연결이 아닌 예이다.
requires: [set, subset, set-operations, function, image-and-preimage, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, interval, continuous-function, intermediate-value-theorem, definition-of-pi, periodicity-of-trigonometric-functions, topological-space, closed-set, interior-and-closure, closure-by-neighborhoods, neighborhood, subspace-topology, continuous-map, composition-of-continuous-maps, continuity-criteria, standard-topology-on-reals, metric-subspace-topology, open-and-closed-sets-of-reals, continuity-agrees-with-analysis, heine-borel-on-reals, path-connected-subsets-of-reals, product-topology, maps-into-a-product, max-metric-and-product-topology, connected-space, connected-component, continuous-path, path-connected-space, path-component, locally-path-connected-space, path-components-equal-components, topologists-sine-curve]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절의 예 (content/connectedness.tex:179–191)"
    checked: original
    note: "출처의 예는 '연결공간이 경로연결일 필요는 없다'(180)는 것의 반례로 위상수학자의 사인곡선을 들고, 자세한 것은 다른 책(Munkres §24)에 미룬다. 출처는 사인곡선이 연결이고 경로연결이 아니라는 것을 증명하지 않는다. 이 항목의 (1)의 증명은 연속 경로가 선분 부분을 마지막으로 떠나는 시각 t₀ 을 닫힌 유계 집합의 최댓값(heine-borel-on-reals)으로 잡고, t₀ 바로 뒤에서 둘째 좌표가 1 과 −1 을 모두 취한다는 것을 사잇값 정리로 보여 t₀ 에서의 연속에 어긋나게 한다. (3), (4), (5)는 출처에 없다(검색어 'sine', 'closure', 'locally path', 'path-connected component' 로 connectedness.tex 와 exercises.tex 전체를 찾고, exercises.tex 의 Set #2 를 처음부터 끝까지 읽었다). (6)은 출처가 이 집합을 그래프의 폐포라고 적는 것(184)과 (2)를 합친 것이다."
  - ref: lebl-basic-analysis
    loc: "3.1.3절 Example 3.1.8 (p.116–117)"
    checked: original
    note: "출처 Example 3.1.8(p.116–117)은 0 으로 가는 수열 1/(πn + π/2) 에서 sin(1/x) 가 1 과 −1 을 번갈아 취해 0 에서의 극한이 없다는 것을 보인다. 이 항목의 (1)의 증명에서 t₀ 바로 뒤의 짧은 구간에 첫 좌표가 1/(π/2 + 2πn), 1/(3π/2 + 2πn) 인 점이 있어 둘째 좌표가 1 과 −1 이 된다는 단계는 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절, Theorem connbysegments 뒤의 문단 (source/sec_topologyintro.ptx:409–420)"
    checked: original
    note: "출처는 위상수학자의 사인곡선이 연결이지만 그 안의 어떤 경로로도 이을 수 없는 점들을 가진 ℂ 의 부분집합이라고 적고(416–420), 증명은 적지 않는다. 이 항목의 (1), (2)가 그 내용이다. 출처는 같은 문단 첫머리(410–411)에서 Theorem connbysegments 의 둘째 부분(열린 연결집합의 두 점은 그 안의 가로·세로 선분의 사슬로 이어진다)이 열린집합이 아니면 일반적으로 성립하지 않는다고 적고, 사인곡선을 그보다 더한 예로 든다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상수학자의 사인곡선 $S$와 그 곡선 부분 $G$, 선분 부분 $J$, 집합 $P = \{x \in \mathbb{R} : 0 < x\}$는 [[topologists-sine-curve|위상수학자의 사인곡선]]의 것이다. $\mathbb{R} \times \mathbb{R}$에는 보통 위상을 주고 그 부분집합에는 부분공간 위상을 주며, 폐포 $\overline{A}$는 $\mathbb{R} \times \mathbb{R}$에서의 것이다. 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이며, 경로 성분은 [[path-component|경로 성분]]의 것이고, 국소 경로연결은 [[locally-path-connected-space|국소 경로연결 공간]]의 것이다. 연결공간과 연결 성분은 [[connected-space|연결공간]]과 [[connected-component|연결 성분]]의 것이다.

1. (선분에서 곡선으로 가는 연속 경로는 없다) $p \in J$이고 $q \in G$이면 $p$에서 $q$로 가는 $S$의 연속 경로는 없다.
2. (연결이지만 경로연결이 아니다) $S$는 연결공간이지만 경로연결 공간이 아니다.
3. (경로 성분) $S$의 경로 성분은 정확히 $G$와 $J$ 둘이다. 곧 $S$의 경로 성분 전체의 집합은 $\{G, J\}$이고 $G \ne J$이다. 경로 성분 $G$는 $S$에서 열려 있지만 닫혀 있지 않고, 경로 성분 $J$는 $S$에서 닫혀 있지만 열려 있지 않다.
4. (연결 성분과 다르다) $S$의 연결 성분은 $S$ 하나뿐이다. 따라서 $S$의 점 $x$를 포함하는 경로 성분은 $x$를 포함하는 연결 성분 $S$와 다르다.
5. (국소 경로연결이 아니다) $S$는 $J$의 어느 점에서도 국소 경로연결이 아니다. 따라서 $S$는 국소 경로연결 공간이 아니다.
6. (폐포) $G$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이지만, 그 폐포 $\overline{G} = S$는 경로연결 부분집합이 아니다.
:::

:::english
The topologist's sine curve $S$, its curve part $G$, its segment part $J$, and the set $P = \{x \in \mathbb{R} : 0 < x\}$ are as in the entry on the topologist's sine curve. $\mathbb{R} \times \mathbb{R}$ carries its standard topology, its subsets carry the subspace topology, and the closure $\overline{A}$ is taken in $\mathbb{R} \times \mathbb{R}$. Paths are as in the entry on paths, path-connected spaces and path-connected subsets are as in the entry on path-connected spaces, path components are as in the entry on path components, and local path-connectedness is as in the entry on locally path-connected spaces. Connected spaces and connected components are as in the entries on connected spaces and connected components.

1. (No path from the segment to the curve) If $p \in J$ and $q \in G$, then there is no path in $S$ from $p$ to $q$.
2. (Connected but not path-connected) $S$ is a connected space but not a path-connected space.
3. (Path components) The path components of $S$ are exactly the two sets $G$ and $J$. That is, the set of all path components of $S$ is $\{G, J\}$, and $G \ne J$. The path component $G$ is open in $S$ but not closed in $S$, and the path component $J$ is closed in $S$ but not open in $S$.
4. (Different from the components) The only connected component of $S$ is $S$. Hence, for every point $x$ of $S$, the path component containing $x$ differs from the connected component $S$ containing $x$.
5. (Not locally path-connected) $S$ is not locally path-connected at any point of $J$. Hence $S$ is not a locally path-connected space.
6. (Closure) $G$ is a path-connected subset of $\mathbb{R} \times \mathbb{R}$, but its closure $\overline{G} = S$ is not a path-connected subset.
:::

## 직관

선분 부분의 점에서 곡선 부분의 점으로 걸어간다고 해 봅시다. 걷는 사람은 어느 순간 선분을 마지막으로 떠나야 합니다. 그 순간 그 사람은 선분 위의 어느 높이에 있고, 연속이므로 그 직후에도 높이가 거의 같아야 합니다. 그런데 선분을 떠난 직후 곡선 부분에 들어서면, 원점 쪽으로 무한히 촘촘해지는 물결 때문에 아주 짧은 시간 안에 높이 $1$과 높이 $-1$을 모두 지나야 합니다. 높이가 거의 같으면서 $1$과 $-1$을 모두 지날 수는 없으므로 그런 길은 없습니다.

증명은 이 이야기를 그대로 옮깁니다. "선분을 마지막으로 떠나는 순간"은 첫 좌표가 $0$인 시각 전체의 최댓값 $t_0$이고, 이 집합이 $[0, 1]$의 닫힌 부분집합이라서 최댓값이 있습니다. "직후에 높이가 거의 같다"는 둘째 좌표의 $t_0$에서의 연속을 $\varepsilon = 1/2$로 쓴 것입니다. "짧은 시간 안에 $1$과 $-1$을 지난다"는 첫 좌표에 사잇값 정리를 써서, 첫 좌표가 정확히 $1/(\pi/2 + 2\pi n)$, $1/(3\pi/2 + 2\pi n)$이 되는 시각을 찾는 것입니다.

그래서 이 곡선은 연결과 경로연결이 다르다는 것을 보여 줍니다. [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]은 국소 경로연결이면 경로 성분과 연결 성분이 같다고 했는데, 이 곡선에서는 연결 성분이 하나이고 경로 성분이 둘이므로 국소 경로연결이 아닙니다. 연결 성분은 늘 닫혀 있지만([[connected-component|연결 성분]]의 (5)) 경로 성분은 $G$처럼 닫혀 있지 않을 수 있습니다.

## 증명

:::idea
연속 경로가 선분 부분을 마지막으로 떠나는 시각 $t_0$을 최댓값으로 잡는다. $t_0$ 바로 뒤에서 첫 좌표는 $0$에서 양수로 가므로 사잇값 정리로 둘째 좌표가 $1$과 $-1$이 되는 시각이 있고, 이것은 $t_0$에서 둘째 좌표가 연속이라는 것에 어긋난다.
:::

:::hint
연속 경로 $\gamma$의 첫 좌표를 $a(t)$, 둘째 좌표를 $b(t)$라 하면 둘 다 $[0, 1]$ 위의 연속인 실함수입니다. $a(t) = 0$인 $t$ 전체는 $[0, 1]$의 닫힌 부분집합입니다.
:::

:::hint
$t_0$보다 큰 $t$에서는 $\gamma(t)$가 곡선 부분에 있으므로 $b(t) = \sin(1/a(t))$입니다. $a(t_0) = 0$이고 $a(t_1) > 0$인 $t_1$을 $t_0$에 아주 가깝게 잡아, 그 사이에서 $a$가 지나는 값을 봅니다.
:::

:::proof
아래에서 "사인곡선 (1)"처럼 쓴 것은 [[topologists-sine-curve]]의 번호이고, "경로 성분 (5)"처럼 쓴 것은 [[path-component]]의 번호이다.

**(1).** $p = (0, y_p) \in J$이고 $q = (x_q, y_q) \in G$라 하고, $p$에서 $q$로 가는 $S$의 연속 경로 $\gamma$가 있다고 하자. [[continuous-path]]의 (5)에 의해 $\gamma$는 $\mathbb{R} \times \mathbb{R}$의 연속 경로이기도 하다. $a = \pi_1 \circ \gamma$, $b = \pi_2 \circ \gamma$로 두면, [[maps-into-a-product]]의 (1)의 (i)과 [[composition-of-continuous-maps|위상공간의 연속함수의 합성]]에 의해 $a, b : [0, 1] \to \mathbb{R}$는 연속이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과의 일치]]의 (3)에 의해 해석학 입문의 뜻으로도 연속함수이다. 모든 $t \in [0, 1]$에서 $\gamma(t) = (a(t), b(t)) \in S$이므로, 사인곡선 (1)에 의해 $\gamma(t) \in J$인 것은 정확히 $a(t) = 0$일 때이고, $\gamma(t) \in G$인 것은 정확히 $0 < a(t)$일 때이며, 그때 $b(t) = \sin(1/a(t))$이다.

*마지막으로 선분을 떠나는 시각.* $T = \{t \in [0, 1] : a(t) = 0\} = a^{-1}(\{0\})$으로 두자. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $\{0\}$은 $\mathbb{R}$의 닫힌집합이므로 [[continuity-criteria]]의 (1)에 의해 $T$는 $[0, 1]$에서 닫혀 있다. 또 같은 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 닫힌집합이므로 [[subspace-topology]]의 (3)의 (iii)에 의해 $T$는 $\mathbb{R}$의 닫힌집합이다. $T \subseteq [0, 1]$이므로 $T$는 유계이고, $a(0) = 0$이므로 $0 \in T$이다. [[heine-borel-on-reals]]의 (1)에 의해 $T$는 콤팩트 부분집합이고, (2)에 의해 최댓값 $t_0 = \max T$가 있다. $a(1) = x_q$이고 사인곡선 (1)에 의해 $0 < x_q$이므로 $1 \notin T$이고, $t_0 \le 1$이며 $t_0 \ne 1$이므로 $t_0 < 1$이다. $t_0 < t \le 1$이면 $t_0$이 최댓값이므로 $t \notin T$이고, 위에서 $0 < a(t)$이며 $b(t) = \sin(1/a(t))$이다. 이것을 (가)라 부른다.

*$t_0$에서의 연속.* $b$는 $t_0$에서 연속이므로, [[continuous-function]]의 정의를 $\varepsilon = 1/2$로 쓰면 실수 $\delta > 0$이 있어, $t \in [0, 1]$이고 $|t - t_0| < \delta$인 모든 $t$에서 $|b(t) - b(t_0)| < 1/2$이다. 이것을 (나)라 부른다. $t_1 = \min\{t_0 + \delta/2, 1\}$로 두면 [[absolute-value]]의 (10)에 의해 $t_1 \le t_0 + \delta/2$이고 $t_1 \le 1$이며, $t_0 < t_0 + \delta/2$와 $t_0 < 1$에서 $t_0 < t_1$이다($t_1$은 두 수 가운데 하나이다). 따라서 $t_1 \in [0, 1]$, $t_0 < t_1$이고 $t_1 - t_0 \le \delta/2 < \delta$이다([[order-properties-of-reals]]의 (8)). (가)에 의해 $x_1 = a(t_1)$은 $0 < x_1$이다.

*$1$과 $-1$을 지나는 시각.* [[definition-of-pi]]의 (1)에 의해 $0 < \pi$이므로 $0 < 2\pi$이고, [[archimedean-property]]의 (2)에 의해 $1/x_1 < 2\pi n$인 자연수 $n$이 있다. $c_+ = \pi/2 + 2\pi n$, $c_- = 3\pi/2 + 2\pi n$으로 두면 $0 < 1/x_1 < 2\pi n < c_+ < c_-$이므로, [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $u_+ = 1/c_+$, $u_- = 1/c_-$는 $0 < u_- < u_+ < x_1$을 만족한다. $a$는 $[0, 1]$에서 연속이고 $a(t_0) = 0 < u_+ < x_1 = a(t_1)$이므로, [[intermediate-value-theorem]]의 (3)과 (1)에 의해 $t_0 < s_+ < t_1$이고 $a(s_+) = u_+$인 $s_+$가 있다. 같은 방법으로 $t_0 < s_- < t_1$이고 $a(s_-) = u_-$인 $s_-$가 있다. (가)와 [[periodicity-of-trigonometric-functions]]의 (2)(정수 $k = n$), (1)에 의해
$$
\begin{aligned}
b(s_+) &= \sin(1/u_+) = \sin c_+ \\
&= \sin(\pi/2) = 1, \\
b(s_-) &= \sin(1/u_-) = \sin c_- \\
&= \sin(3\pi/2) = -1
\end{aligned}
$$
이다.

*모순.* $0 < s_\pm - t_0 < t_1 - t_0 < \delta$이므로 (나)에 의해 $|b(s_+) - b(t_0)| < 1/2$이고 $|b(s_-) - b(t_0)| < 1/2$이다. [[triangle-inequality]]의 (4)와 [[absolute-value]]의 (3)에 의해
$$
\begin{aligned}
2 &= |b(s_+) - b(s_-)| \\
&\le |b(s_+) - b(t_0)| + |b(t_0) - b(s_-)| \\
&< \tfrac{1}{2} + \tfrac{1}{2} = 1
\end{aligned}
$$
이 되어 모순이다. 따라서 그런 연속 경로 $\gamma$는 없다.

**(2).** 사인곡선 (5)에 의해 $S$는 연결공간이다. $(0, 0) \in J$이고 $(1, \sin 1) \in G$이므로, (1)에 의해 $(0, 0)$에서 $(1, \sin 1)$로 가는 $S$의 연속 경로가 없다. 따라서 $S$는 경로연결 공간이 아니다.

**(3).** 사인곡선 (2), (3)에 의해 $G$와 $J$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이고, [[path-connected-space]]의 (1)의 둘째 문장에 의해 $S$의 경로연결 부분집합이다.

$p \in J$를 포함하는 $S$의 경로 성분을 $Q_p$라 하자. 경로 성분 (5)에 의해 $J \subseteq Q_p$이다. $Q_p$가 $G$의 점 $q$를 원소로 갖는다면 경로 성분 (2)에 의해 $p$에서 $q$로 가는 $S$의 연속 경로가 있어 (1)에 어긋난다. 따라서 $Q_p \subseteq S - G = J$이고([[topologists-sine-curve]]의 (1)) $Q_p = J$이다. $q \in G$를 포함하는 경로 성분 $Q_q$도 경로 성분 (5)에 의해 $G \subseteq Q_q$이고, $Q_q$가 $J$의 점 $p$를 품는다면 경로 성분 (3)에 의해 $Q_q = Q_p = J$가 되어 $q \in J$, 곧 $q \in G \cap J = \emptyset$이 되므로 모순이다. 따라서 $Q_q \subseteq S - J = G$이고 $Q_q = G$이다. $S$의 모든 점은 $G$나 $J$에 속하므로 경로 성분 전체의 집합은 $\{G, J\}$이고, $(0, 0) \in J - G$이므로 $G \ne J$이다. 열림과 닫힘에 관한 문장은 사인곡선 (3)과 (4)의 (iii)이다.

**(4).** $S \ne \emptyset$이고 사인곡선 (5)에 의해 $S$는 연결공간이므로, [[connected-component]]의 (7)에 의해 $S$의 연결 성분 전체의 집합은 $\{S\}$이다. $x \in S$를 포함하는 경로 성분은 (3)에 의해 $G$나 $J$이고, $(0, 0) \in S - G$, $(1, \sin 1) \in S - J$이므로 어느 쪽도 $S$가 아니다.

**(5).** $p \in J$에서 $S$가 국소 경로연결이라 하자. [[neighborhood]]의 (1)에 의해 $S$는 $S$에서 $p$의 근방이므로, $S$의 경로연결 부분집합인 $S$에서의 $p$의 근방 $V$가 있다. 사인곡선 (4)의 (ii)에 의해 $p$는 $G$의 $S$에서의 폐포에 속하므로, [[closure-by-neighborhoods]]의 (1)을 공간 $S$에 쓰면 $V \cap G \ne \emptyset$이다. $q \in V \cap G$라 하면 $V$는 $p$와 $q$를 둘 다 원소로 갖는 $S$의 경로연결 부분집합이므로, 경로 성분 (2)에 의해 $p$에서 $q$로 가는 $S$의 연속 경로가 있어 (1)에 어긋난다. 따라서 $S$는 $p$에서 국소 경로연결이 아니고, $J \ne \emptyset$이므로 국소 경로연결 공간이 아니다.

**(6).** 사인곡선 (2)에 의해 $G$는 경로연결 부분집합이고, 사인곡선 (6)에 의해 $\overline{G} = S$이다. (2)에 의해 $S$는 경로연결 공간이 아니므로 경로연결 부분집합이 아니다.
:::

## 예시와 반례

:::example[곡선 부분 안의 연속 경로]
곡선 부분의 두 점은 곡선을 따라 이을 수 있습니다. $0 < x_1 < x_2$이면 $\lambda(t) = x_1 + t(x_2 - x_1)$은 [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)에 의해 $x_1$에서 $x_2$로 가는 연속 경로이고 값이 $x_1$과 $x_2$ 사이에 있어 $P$에 들므로, [[continuous-path]]의 (5)에 의해 $P$의 연속 경로입니다. [[topologists-sine-curve]]의 (2)의 연속함수 $h$와 합성한 $h \circ \lambda$는 [[continuous-path]]의 (4)에 의해 $(x_1, \sin(1/x_1))$에서 $(x_2, \sin(1/x_2))$로 가는 연속 경로이고, 그 상은 $h(P) = G$에 듭니다. 예컨대 $x_1 = 1/(2\pi)$, $x_2 = 1/\pi$이면 $(1/(2\pi), 0)$에서 $(1/\pi, 0)$으로 가는 길이고, $1/(2\pi) < 2/(3\pi) < 1/\pi$이며 [[periodicity-of-trigonometric-functions]]의 (1)에 의해 $\sin(3\pi/2) = -1$이므로 도중에 높이 $-1$인 점 $(2/(3\pi), -1)$을 지납니다. (1)이 막는 것은 이런 길을 선분 부분까지 늘이는 것입니다.
:::

:::counterexample[연결이지만 경로연결이 아닌 공간]
[[path-connected-space|경로연결 공간]]의 (3)은 경로연결이면 연결이라고 말합니다. 그 거꾸로는 성립하지 않을 수 있습니다. 사인곡선 $S$는 연결이지만 (2)에 의해 경로연결이 아니고, [[path-components-equal-components|국소 경로연결 공간의 경로 성분과 연결 성분]]의 (2)("연결이고 국소 경로연결이면 경로연결")에서 국소 경로연결이라는 가정을 뺄 수 없다는 것도 보여 줍니다. $S$는 (5)에 의해 국소 경로연결이 아닙니다.
:::

## 확인 질문

:::check[$S$의 선분 부분 $J$에서 한 점 $(0, 0)$을 빼고 곡선 부분을 함께 둔 $S - \{(0, 0)\}$은 경로연결인가?]
아닙니다. $(0, 1)$과 $(1, \sin 1)$을 잇는 $S - \{(0, 0)\}$의 연속 경로가 있다면, [[continuous-path]]의 (5)에 의해 상이 $S - \{(0, 0)\}$에 드는 $\mathbb{R} \times \mathbb{R}$의 연속 경로이고, 같은 (5)에 의해 $S$의 연속 경로이기도 합니다. $(0, 1) \in J$이고 $(1, \sin 1) \in G$이므로 이것은 (1)에 어긋납니다.
:::

:::check[$S$의 부분집합 $A$가 $J$의 점과 $G$의 점을 함께 품으면 $A$는 경로연결일 수 있는가?]
없습니다. $A$가 경로연결이고 $J$의 점 $p$와 $G$의 점 $q$를 함께 품는다면, [[path-component]]의 (2)에 의해 $p$에서 $q$로 가는 $S$의 연속 경로가 있어 (1)에 어긋납니다. 그래서 $S$의 경로연결 부분집합은 모두 $G$에 들거나 $J$에 듭니다. 이것은 (3)을 [[path-component]]의 (5)로 다시 읽은 것이기도 합니다.
:::
