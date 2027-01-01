---
title: 위상수학자의 사인곡선
title_en: The Topologist's Sine Curve
aliases: [사인곡선, 위상수학자의 사인 곡선, topologist's sine curve, sin(1/x) 의 그래프의 폐포]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 양수 x 에서의 sin(1/x) 의 그래프와 원점을 지나는 세로 선분 {0} × [−1, 1] 의 합집합을 위상수학자의 사인곡선이라 한다. 이 그래프인 곡선 부분은 경로연결이고, 원점에 아무리 가까이 가도 sin(1/x) 가 −1 과 1 사이의 모든 값을 취하므로 선분 부분은 곡선 부분의 폐포에 들어간다. 그래서 사인곡선은 연결이고, 평면의 닫힌집합이며 곡선 부분의 폐포와 같다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, intermediate-value-theorem, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, topological-space, closed-set, interior-and-closure, subspace-topology, continuous-map, composition-of-continuous-maps, continuity-criteria, subspace-and-continuity, metric-space-examples, open-ball, standard-topology-on-reals, metric-subspace-topology, open-and-closed-sets-of-reals, continuity-agrees-with-analysis, product-topology, maps-into-a-product, max-metric-and-product-topology, closure-in-a-metric-space, compact-metric-closed-and-bounded, connected-space, union-of-connected-sets, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, product-of-path-connected-spaces]
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절의 예 (content/connectedness.tex:179–191)"
    checked: original
    note: "정의는 출처의 예(181–183: S = {(x, y) ∈ ℝ² | y = sin(1/x), x > 0} ∪ {(0, y) | −1 ≤ y ≤ 1})와 같은 집합이다. 출처는 이 집합이 x > 0 에서의 sin(1/x) 의 그래프의 폐포라고 적고(184) 그림(images/sinecurve.png)을 싣고, 자세한 것은 다른 책(Munkres §24)에 미룬다. 출처는 이 예에 증명을 적지 않는다. 이 항목은 (4)의 '0 가까이에서 sin(1/x) 가 [−1, 1] 의 모든 값을 취한다'는 것, (5)의 연결, (6)의 '그래프의 폐포와 같다'를 증명한다. 출처의 ℝ² 는 이 사이트의 ℝ × ℝ(보통 위상)이다. 곡선 부분 G, 선분 부분 J 라는 이름과 글자는 이 항목이 붙인 것이다."
  - ref: lebl-basic-analysis
    loc: "3.1.3절 Example 3.1.8 (p.116–117); 3.2.2절 Example 3.2.8 (p.125); 3.3.2절 Example 3.3.12 (p.135)"
    checked: original
    note: "출처 Example 3.1.8(p.116–117)은 x_n = 1/(πn + π/2) 에서 sin(1/x_n) = (−1)ⁿ 이라 sin(1/x) 의 0 에서의 극한이 없다는 것을 보인다. 이 항목의 (4)의 (i)이 0 가까이에서 sin(1/x) 가 1 과 −1 을 취하는 점을 π/2 + 2πn, 3π/2 + 2πn 의 역수로 잡는 것, 예시 '원점에 다가가는 곡선 부분의 점'의 x = 1/(π/2 + 2πn) 은 같은 발상이다. 같은 예 뒤의 문단(p.117)은 x_n = 1/(πn) 에서 sin(1/x_n) 이 늘 0 이라는 것을 쓰고, 그 예시의 점 (1/(πn), 0) 도 같은 수열이다. 출처 Example 3.2.8(p.125)은 sin(1/x) 가 (0, ∞) 위의 연속함수라는 것을 1/x 와 sin 의 합성으로 보이고, 이 항목의 (1)의 함수 h 의 둘째 성분의 연속도 같은 길이다. 출처 Example 3.3.12(p.135)는 sin(1/x)(0 에서 0)로 정한 함수가 0 에서 연속이 아니지만 사잇값 성질을 갖는다고 적고 증명을 연습문제 3.3.4 로 둔다. 그 함수의 그래프는 이 항목의 G 에 점 (0, 0) 과 x < 0 쪽을 더한 것이다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절, Theorem connbysegments 뒤의 문단 (source/sec_topologyintro.ptx:409–420)"
    checked: original
    note: "출처는 위상수학자의 사인곡선을 연결이지만 그 안의 경로로 이을 수 없는 점이 있는 ℂ 의 부분집합으로 언급하고(416–420), 정의와 증명은 적지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
updated: 2027-01-01
---

:::statement
사인 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이며, 닫힌구간 $[-1, 1]$은 [[interval]]의 것이다. $\mathbb{R} \times \mathbb{R}$에는 보통 위상([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2))을 주고, 그 부분집합에는 부분공간 위상을 준다. 이 위상은 최대 거리 $d_{\max}$([[metric-space-examples]]의 (5))의 거리위상이고, 열린 공 $B(p, r)$는 $d_{\max}$의 것이다. 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이고, 폐포 $\overline{A}$는 $\mathbb{R} \times \mathbb{R}$에서의 것이다([[interior-and-closure]]). 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 아래에서 $P = \{x \in \mathbb{R} : 0 < x\}$이다.

**위상수학자의 사인곡선.**
$$
\begin{aligned}
G &= \{(x, y) \in \mathbb{R} \times \mathbb{R} : \\ &\qquad 0 < x \text{이고 } y = \sin(1/x)\}, \\
J &= \{0\} \times [-1, 1], \\
S &= G \cup J
\end{aligned}
$$
로 두고, $\mathbb{R} \times \mathbb{R}$의 부분집합 $S$를 **위상수학자의 사인곡선**(topologist's sine curve)이라 한다. 이 항목에서 $G$를 $S$의 **곡선 부분**, $J$를 $S$의 **선분 부분**이라 부른다.

다음이 성립한다.

1. (두 부분과 첫 좌표) $S$의 점 $(x, y)$에 대하여 $(x, y) \in G$인 것은 정확히 $0 < x$일 때이고, $(x, y) \in J$인 것은 정확히 $x = 0$일 때이다. 따라서 $G \cap J = \emptyset$이고 $S - J = G$이며, $S$의 모든 점 $(x, y)$에서 $0 \le x$이고 $-1 \le y \le 1$이다.
2. (곡선 부분) $h(x) = (x, \sin(1/x))$로 정한 함수 $h : P \to \mathbb{R} \times \mathbb{R}$는 연속이고 $h(P) = G$이다. $G$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이고, 따라서 연결 부분집합이다.
3. (선분 부분) $J$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다. $G = S \cap \pi_1^{-1}(P)$는 $S$에서 열려 있고, $J = S \cap \pi_1^{-1}(\{0\})$은 $S$에서 닫혀 있다.
4. (0 가까이의 값)
   - (i) $-1 \le y \le 1$인 모든 실수 $y$와 모든 실수 $r > 0$에 대하여, $0 < x < r$이고 $\sin(1/x) = y$인 실수 $x$가 있다.
   - (ii) $J \subseteq \overline{G}$이다. 따라서 $G \subseteq S \subseteq \overline{G}$이고, $G$의 $S$에서의 폐포는 $S$이다.
   - (iii) $G$는 $S$에서 닫혀 있지 않고, $J$는 $S$에서 열려 있지 않다.
5. (연결) $S$는 $\mathbb{R} \times \mathbb{R}$의 연결 부분집합이다. 곧 부분공간 위상을 준 $S$는 연결공간이다.
6. (그래프의 폐포) $S$는 $\mathbb{R} \times \mathbb{R}$의 닫힌집합이고 $S = \overline{G}$이다.
:::

:::english
The sine $\sin$ is as in the entry on cosine and sine, the number $\pi$ is as in the entry on pi, and the closed interval $[-1, 1]$ is as in the entry on intervals. $\mathbb{R} \times \mathbb{R}$ carries its standard topology, and its subsets carry the subspace topology. This topology is the metric topology of the maximum metric $d_{\max}$, and open balls $B(p, r)$ are those of $d_{\max}$. The projections $\pi_1$, $\pi_2$ are as in the entry on the product topology of two spaces, and the closure $\overline{A}$ is taken in $\mathbb{R} \times \mathbb{R}$. Connected subsets are as in the entry on connected spaces, and path-connected subsets are as in the entry on path-connected spaces. Below, $P = \{x \in \mathbb{R} : 0 < x\}$.

**The topologist's sine curve.** Put
$$
\begin{aligned}
G &= \{(x, y) \in \mathbb{R} \times \mathbb{R} : \\ &\qquad 0 < x \text{ and } y = \sin(1/x)\}, \\
J &= \{0\} \times [-1, 1], \\
S &= G \cup J.
\end{aligned}
$$
The subset $S$ of $\mathbb{R} \times \mathbb{R}$ is called the **topologist's sine curve**. In this entry, $G$ is called the **curve part** of $S$ and $J$ the **segment part** of $S$.

The following hold.

1. (The two parts and the first coordinate) For a point $(x, y)$ of $S$, $(x, y) \in G$ exactly when $0 < x$, and $(x, y) \in J$ exactly when $x = 0$. Hence $G \cap J = \emptyset$ and $S - J = G$, and every point $(x, y)$ of $S$ satisfies $0 \le x$ and $-1 \le y \le 1$.
2. (The curve part) The function $h : P \to \mathbb{R} \times \mathbb{R}$ defined by $h(x) = (x, \sin(1/x))$ is continuous and $h(P) = G$. $G$ is a path-connected subset of $\mathbb{R} \times \mathbb{R}$, and hence a connected subset.
3. (The segment part) $J$ is a path-connected subset of $\mathbb{R} \times \mathbb{R}$. $G = S \cap \pi_1^{-1}(P)$ is open in $S$, and $J = S \cap \pi_1^{-1}(\{0\})$ is closed in $S$.
4. (Values near $0$)
   - (i) For every real number $y$ with $-1 \le y \le 1$ and every real number $r > 0$, there is a real number $x$ with $0 < x < r$ and $\sin(1/x) = y$.
   - (ii) $J \subseteq \overline{G}$. Hence $G \subseteq S \subseteq \overline{G}$, and the closure of $G$ in $S$ is $S$.
   - (iii) $G$ is not closed in $S$, and $J$ is not open in $S$.
5. (Connectedness) $S$ is a connected subset of $\mathbb{R} \times \mathbb{R}$. That is, $S$ with the subspace topology is a connected space.
6. (Closure of the graph) $S$ is a closed subset of $\mathbb{R} \times \mathbb{R}$ and $S = \overline{G}$.
:::

## 직관

$x$가 $0$으로 다가가면 $1/x$는 한없이 커지고, $\sin(1/x)$는 $1$과 $-1$ 사이를 점점 빠르게 오르내립니다. 곡선 부분 $G$는 그렇게 원점 쪽으로 갈수록 촘촘하게 물결치는 곡선이고, 세로축의 선분 $J$에 끝없이 가까워집니다. (4)의 (i)이 그 "가까워진다"의 정확한 뜻입니다. 선분의 높이 $y$를 아무것이나 정하고 $0$에 아무리 가까운 $r$을 정해도, $0$과 $r$ 사이에 높이가 정확히 $y$인 곡선의 점이 있습니다. 그래서 선분의 모든 점은 곡선 부분의 폐포에 듭니다.

비유하자면 $G$는 빗의 이처럼 세로축 쪽으로 무한히 촘촘해지는 물결이고, $J$는 그 빗이 닿을 듯 말 듯 다가가는 막대입니다. 막대의 어느 점 둘레에 작은 창을 대어도 그 안에 물결이 지나가므로, 막대와 물결은 떼어 놓을 수 없습니다. "작은 창"이 점의 근방에, "물결이 지나간다"가 근방이 $G$와 만난다는 것에 맞습니다.

연결은 이것에서 나옵니다. 연결집합 $G$에 그 폐포의 점을 더해도 연결이므로([[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (3)) $S$는 연결입니다. 그러나 막대와 물결을 떼어 놓을 수 없다는 것은 둘 사이를 걸어갈 수 있는지까지 말해 주지는 않습니다. 그것은 이 곡선이 경로연결인지의 물음이고, 이 항목은 연결과 닫혀 있다는 것까지만 다룹니다.

:::figure{name="topologists-sine-curve" alt="위는 x가 1 이하인 부분의 사인곡선으로, 세로축의 주황 선분에 다가갈수록 물결이 촘촘하다. 아래는 x가 r 이하인 띠를 가로로 늘린 것이고, 높이가 0.5인 가로 점선이 물결과 만나는 점들이 선분 쪽으로 몰려 있다."}
주황이 선분 부분 $J$, 파랑이 곡선 부분 $G$입니다. 왼쪽 끝의 칠한 곳은 물결이 너무 촘촘해 선으로 그리지 못한 부분이고, $G$가 그곳을 채우는 것은 아닙니다. 아래는 $0 \le x \le r$을 늘린 것입니다. $r$을 아무리 줄이고 높이 $y$를 어떻게 골라도 그 안에 $\sin(1/x) = y$인 점(가로 점선 위의 점)이 있습니다. 이것이 (4)의 (i)입니다.
:::

## 성질의 증명

:::proof
아래에서 $\mathbb{R} \times \mathbb{R}$의 보통 위상이 $d_{\max}$의 거리위상이라는 것과 곱위상 $\mathcal{T}_d \otimes \mathcal{T}_d$라는 것은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)이고, $\mathbb{R}$의 부분집합에 주는 위상은 [[metric-subspace-topology]]의 (2)의 것이다.

**(1).** $G$의 정의에 의해 $(x, y) \in G$이면 $0 < x$이고, $J$의 정의에 의해 $(x, y) \in J$이면 $x = 0$이고 $-1 \le y \le 1$이다. $(x, y) \in S$이면 $G$나 $J$에 속하므로, $0 < x$이면 [[order-properties-of-reals]]의 (1)의 (i)에 의해 $x \ne 0$이어서 $(x, y) \notin J$이고 $(x, y) \in G$이며, $x = 0$이면 $0 < x$가 아니어서 $(x, y) \notin G$이고 $(x, y) \in J$이다. 따라서 첫 문장이 성립하고, $0 < 0$이 아니므로 $G \cap J = \emptyset$, $S - J = G$이다. $S$의 점은 $0 < x$이거나 $x = 0$이므로 $0 \le x$이고, $G$의 점은 $y = \sin(1/x)$이므로 [[cosine-and-sine]]의 (4)에 의해 $-1 \le y \le 1$이다.

**(2).** $P$의 모든 점 $x$에서 $x \ne 0$이므로, 항등함수 $i_P$([[real-valued-function]]의 (3))에 대하여 $1/i_P : P \to \mathbb{R}$, 곧 $x$에서의 값이 $1/x$인 함수가 [[real-valued-function]]의 (5)로 정해진다. [[continuous-function]]의 (4)에 의해 $i_P$는 연속함수이고, [[continuity-of-sum-and-product|연속함수의 합과 몫]]의 (3)에 의해 $1/i_P$도 연속함수이다. [[derivatives-of-cosine-and-sine]]의 (1)에 의해 $\sin : \mathbb{R} \to \mathbb{R}$는 연속함수이므로 [[composition-of-continuous-functions]]의 (2)에 의해 $x$에서의 값이 $\sin(1/x)$인 함수 $s : P \to \mathbb{R}$는 연속함수이다. [[continuity-agrees-with-analysis|해석학 입문의 연속과의 일치]]의 (3)에 의해 $i_P$와 $s$는 위상의 뜻으로 $P$에서 $\mathbb{R}$로의 연속함수이고, [[maps-into-a-product]]의 (4)의 (i)에 의해 $h(x) = (i_P(x), s(x))$로 정한 $h$는 연속이다. $h(P) = \{(x, \sin(1/x)) : x \in P\} = G$는 상과 $G$의 정의에서 바로 나온다.

[[path-connected-subsets-of-reals]]의 (2)에 의해 $P$는 $\mathbb{R}$의 경로연결 부분집합, 곧 부분공간 위상을 준 $P$는 경로연결 공간이다. [[continuous-image-of-path-connected]]의 (1)에 의해 $h(P) = G$는 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이고, [[path-connected-space]]의 (3)에 의해 연결 부분집합이다.

**(3).** [[path-connected-space]]의 (4)의 (i)에 의해 $\{0\}$은 $\mathbb{R}$의 경로연결 부분집합이고, [[path-connected-subsets-of-reals]]의 (2)에 의해 $[-1, 1]$도 그렇다. [[product-of-path-connected-spaces]]의 (3)에 의해 $J = \{0\} \times [-1, 1]$은 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이다.

(1)에 의해 $S$의 점이 $G$에 속하는 것은 정확히 첫 좌표가 $P$에 속할 때이므로 $G = S \cap \pi_1^{-1}(P)$이고, 같은 방법으로 $J = S \cap \pi_1^{-1}(\{0\})$이다. [[maps-into-a-product]]의 (1)의 (i)에 의해 $\pi_1$은 연속이다. [[open-and-closed-sets-of-reals]]의 (1)에 의해 $P$는 열린집합이고 (2)에 의해 $\{0\}$은 닫힌집합이므로, 연속의 정의와 [[continuity-criteria]]의 (1)에 의해 $\pi_1^{-1}(P)$는 열린집합, $\pi_1^{-1}(\{0\})$은 닫힌집합이다. 부분공간 위상의 정의와 [[subspace-topology]]의 (2)에 의해 $G$는 $S$에서 열려 있고 $J$는 $S$에서 닫혀 있다.

**(4).** (i) [[definition-of-pi]]의 (1)에 의해 $0 < \pi / 2$이므로 $0 < \pi$이고 $0 < 2\pi$이다. [[order-properties-of-reals]]의 (6)의 (i)에 의해 $0 < 1/r$이다. [[archimedean-property]]의 (2)에 의해 $1/r < 2\pi n$인 자연수 $n$이 있다. $a = \pi/2 + 2\pi n$, $b = 3\pi/2 + 2\pi n$으로 두면 $b - a = \pi > 0$이므로 $a < b$이다. [[periodicity-of-trigonometric-functions]]의 (2)(정수 $k = n$)와 (1)에 의해 $\sin a = \sin(\pi/2) = 1$이고 $\sin b = \sin(3\pi/2) = -1$이다. 따라서 $\sin b \le y \le \sin a$이고, $\sin$은 $\mathbb{R}$에서 연속이므로 [[intermediate-value-theorem]]의 (3)과 (2)에 의해 $a \le c \le b$이고 $\sin c = y$인 실수 $c$가 있다. $0 < \pi/2$이므로 $1/r < 2\pi n < a \le c$이고, $0 < 1/r < c$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $0 < 1/c < r$이다. $x = 1/c$로 두면 $0 < x < r$이고 $1/x = c$이므로 $\sin(1/x) = y$이다.

(ii) $(0, y) \in J$라 하자. $-1 \le y \le 1$이다. $r > 0$이면 (i)에 의해 $0 < x < r$이고 $\sin(1/x) = y$인 $x$가 있고, $(x, y) \in G$이다. $d_{\max}((x, y), (0, y)) = \max\{|x - 0|, |y - y|\} = x < r$([[absolute-value]]의 (1), (10))이므로 $(x, y) \in B((0, y), r) \cap G$이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $(0, y) \in \overline{G}$이다. 따라서 $J \subseteq \overline{G}$이다. [[interior-and-closure]]의 (1)에 의해 $G \subseteq \overline{G}$이므로 $S = G \cup J \subseteq \overline{G}$이다. [[subspace-topology]]의 (6)의 (i)에 의해 $G$의 $S$에서의 폐포는 $\overline{G} \cap S = S$이다.

(iii) $(0, 0) \in J$이므로 (1)에 의해 $(0, 0) \notin G$이고, $G$의 $S$에서의 폐포 $S$는 $G$와 다르다. [[interior-and-closure]]의 (3)을 공간 $S$에 쓰면 $G$는 $S$에서 닫혀 있지 않다. $J$가 $S$에서 열려 있다면 $G = S - J$가 $S$에서 닫혀 있게 되므로([[closed-set]]의 정의), $J$는 $S$에서 열려 있지 않다.

**(5).** (2)에 의해 $G$는 연결 부분집합이고 (4)의 (ii)에 의해 $G \subseteq S \subseteq \overline{G}$이므로, [[union-of-connected-sets]]의 (3)에 의해 $S$는 연결 부분집합이다.

**(6).** $(\mathbb{R} \times \mathbb{R}) - S$가 열린집합임을 [[topological-space]]의 (3)으로 보인다. $(a, b) \notin S$라 하자.

- $a < 0$인 경우. $W = \{x \in \mathbb{R} : x < 0\} \times \mathbb{R}$은 [[open-and-closed-sets-of-reals]]의 (1)과 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 열린집합이고 $(a, b)$를 원소로 갖는다. (1)에 의해 $S$의 점은 첫 좌표가 $0$ 이상이므로 $W \cap S = \emptyset$이다.
- $a = 0$인 경우. $(0, b) \notin J$이므로 $-1 \le b \le 1$이 아니고, $1 < b$이거나 $b < -1$이다. $1 < b$이면 $W = \mathbb{R} \times \{y \in \mathbb{R} : 1 < y\}$, $b < -1$이면 $W = \mathbb{R} \times \{y \in \mathbb{R} : y < -1\}$로 둔다. $W$는 같은 까닭으로 열린집합이고 $(a, b)$를 원소로 가지며, (1)에 의해 $S$의 점은 둘째 좌표가 $-1$ 이상 $1$ 이하이므로 $W \cap S = \emptyset$이다.
- $0 < a$인 경우. $(a, b) \notin G$이므로 $b \ne \sin(1/a)$이다. 열린집합 $O = P \times \mathbb{R}$([[product-topology|두 공간의 곱위상]]의 (4))에 부분공간 위상을 주고, $(x, y) \in O$에서의 값이 $y - \sin(1/x)$인 함수 $\varphi : O \to \mathbb{R}$를 생각한다. [[maps-into-a-product]]의 (1)의 (i)과 [[subspace-and-continuity]]의 (2)에 의해 $\pi_1$, $\pi_2$를 $O$로 제한한 함수는 연속이고, $O$의 점의 첫 좌표는 $P$에 속하므로 [[subspace-and-continuity]]의 (3)의 (i)에 의해 $\pi_1$을 $O$로 제한하고 공역을 $P$로 줄인 함수 $O \to P$도 연속이다. 이것과 (2)의 연속함수 $s$의 합성은 [[composition-of-continuous-maps|위상공간의 연속함수의 합성]]에 의해 연속이고, $(x, y)$에서의 값이 $\sin(1/x)$이다. 상수함수 $-1$은 [[continuous-map]]의 (2)에 의해 연속이므로, [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)(두 연속함수의 합과 곱)에 의해 $\varphi$는 연속이다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $\{0\}$은 닫힌집합이므로 [[closed-set]]의 (5)에 의해 $\mathbb{R} - \{0\}$은 열린집합이고, $W = \varphi^{-1}(\mathbb{R} - \{0\})$은 $O$에서 열려 있고, $O$가 $\mathbb{R} \times \mathbb{R}$에서 열려 있으므로 [[subspace-topology]]의 (3)의 (ii)에 의해 $\mathbb{R} \times \mathbb{R}$의 열린집합이다. $\varphi(a, b) = b - \sin(1/a) \ne 0$이므로 $(a, b) \in W$이다. $S \cap O = G$이고 $G$의 점에서 $\varphi$의 값은 $0$이므로 $W \cap S = \emptyset$이다.

[[real-order-axioms]]의 (W1)에 의해 $a < 0$, $a = 0$, $0 < a$ 가운데 하나가 성립한다. 어느 경우에나 $(a, b) \in W$이고 $W \cap S = \emptyset$인 열린집합 $W$가 있으므로 $(\mathbb{R} \times \mathbb{R}) - S$는 열린집합이고, $S$는 닫힌집합이다. [[interior-and-closure]]의 (2)에 의해 $\overline{G} \subseteq S$이고, (4)의 (ii)와 합쳐 $S = \overline{G}$이다.
:::

## 예시와 반례

:::example[원점에 다가가는 곡선 부분의 점]
[[periodicity-of-trigonometric-functions]]의 (5)에 의해 자연수 $n$마다 $\sin(\pi n) = 0$이므로 $(1/(\pi n), 0) \in G$입니다. 이 점과 원점 $(0, 0)$의 최대 거리는 $1/(\pi n)$이고, [[archimedean-property]]의 (2)에 의해 실수 $r > 0$마다 $1/r < \pi n$인 자연수 $n$이 있어 $1/(\pi n) < r$입니다. 그래서 원점의 모든 공 $B((0, 0), r)$는 $G$와 만나고, 원점은 $G$에 속하지 않지만 $\overline{G}$에 속합니다. 높이가 $1$인 점 $(0, 1)$에는 $x = 1/(\pi/2 + 2\pi n)$에서의 점 $(x, 1)$이 같은 방식으로 다가갑니다. 이것이 (4)의 (i)을 $y = 0$, $y = 1$에서 직접 계산한 것입니다.
:::

:::counterexample[선분 부분을 반만 붙인 집합은 닫혀 있지 않다]
$S' = G \cup (\{0\} \times [0, 1])$을 봅시다. $G \subseteq S' \subseteq \overline{G}$이므로 [[union-of-connected-sets]]의 (3)에 의해 $S'$도 연결입니다. 그러나 $S'$는 닫힌집합이 아닙니다. 점 $(0, -1)$은 $S'$에 속하지 않지만, (4)의 (ii)에 의해 $(0, -1) \in J \subseteq \overline{G} \subseteq \overline{S'}$이므로([[interior-and-closure]]의 (4)) [[interior-and-closure]]의 (3)에 의해 $S'$는 닫혀 있지 않습니다. 선분을 통째로 붙여야 (6)처럼 닫힌집합이 됩니다.
:::

## 확인 질문

:::check[위상수학자의 사인곡선 $S$는 $\mathbb{R} \times \mathbb{R}$의 콤팩트 부분집합인가?]
아닙니다. [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (3)에 의해 콤팩트 부분집합은 $d_{\max}$로 유계여야 하고, 그 (1)의 (ii)에 의해 유계이면 $S \subseteq B((0, 0), r)$인 실수 $r > 0$이 있어야 합니다. 그런데 [[archimedean-property]]의 (1)에 의해 $r < n$인 자연수 $n$이 있고, $(n, \sin(1/n)) \in G \subseteq S$와 원점의 최대 거리는 $\max\{n, |\sin(1/n)|\} \ge n > r$이므로 이 점은 그 공에 들지 않습니다. 그래서 $S$는 (6)에 의해 닫혀 있지만 유계가 아니어서 콤팩트가 아닙니다.
:::

:::check[$S$에서 원점 하나를 뺀 $S - \{(0, 0)\}$은 연결인가?]
연결입니다. $(0, 0) \notin G$이므로 $G \subseteq S - \{(0, 0)\} \subseteq S \subseteq \overline{G}$이고, (2)에 의해 $G$가 연결이므로 [[union-of-connected-sets]]의 (3)에 의해 $S - \{(0, 0)\}$은 연결입니다. 선분 부분에서 한 점을 빼 선분이 둘로 갈려도, 두 조각이 모두 곡선 부분의 폐포에 들어 있어 전체는 한 덩어리로 남습니다.
:::
