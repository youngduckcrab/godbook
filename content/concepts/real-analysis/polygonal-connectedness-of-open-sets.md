---
title: 열린집합의 꺾은선 연결
title_en: Polygonal Connectedness of Open Sets
aliases: [꺾은선 연결, 꺾은선 연결 집합, polygonally connected, polygonal connectedness, 열린 연결집합은 경로연결, open connected sets are path connected]
kind: theorem
field: real-analysis
msc: ["54D05", "26B99"]
level: undergrad
summary: "ℝⁿ 의 부분집합의 모든 두 점이 그 안의 꺾은선으로 이어질 때 꺾은선 연결이라 한다. 곡선열로 이어지는 두 점은 연속 경로로도 이어지고, 꺾은선 연결이면 경로연결이며 연결이다. ℝⁿ 의 열린 공은 경로연결이어서 ℝⁿ 의 열린집합에서는 연결, 꺾은선 연결, 곡선열로 이어짐, 경로연결이 모두 같고, 한 점과 꺾은선으로 이어지는 점 전체가 그 점을 포함하는 연결 성분이다."
requires: [function, interval, mathematical-induction, order-properties-of-reals, real-number-arithmetic, real-function-space, standard-basis, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, metric-subspace-topology, continuity-of-maps-into-rn, convex-set, curve-on-a-closed-interval, chain-of-curves, connected-space, continuous-image-of-connected, connected-subsets-of-reals, connected-component, continuous-path, path-connected-space, path-component, open-connected-sets-are-path-connected, power-function-is-continuous, continuously-differentiable, zero-derivative-on-connected-open-set]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, Theorem 5.1.20 앞의 문단과 Theorem 5.1.20 및 증명, 증명 뒤 문단 (trench_real_analysis.tex:21010–21094); Exercise 5.1.29 (trench_real_analysis.tex:21464–21465); Example 5.1.8 (trench_real_analysis.tex:20987–20990), Example 5.1.10 (trench_real_analysis.tex:21109–21133)"
    checked: original
    note: "출처는 모든 두 점이 S 안의 꺾은선(polygonal path)으로 이어지는 집합을 polygonally connected 라 하고(tex:21019–21022), Theorem 5.1.20 으로 'ℝⁿ 의 열린집합 S 가 연결인 것은 정확히 꺾은선 연결일 때'라고 한다. 출처의 필요조건 증명은 X₀ 와 꺾은선으로 이어지는 점의 집합 A 와 그렇지 않은 점의 집합 B 가 열려 있음을 공 안의 선분(Lemma 5.1.12)으로 보이는 것으로, (4)와 (5)의 (가)⇒(나)의 증명과 같은 길이다. 출처의 충분조건 증명은 분리 S = A ∪ B 에서 한 선분 위의 ρ = sup{τ : …} 를 잡아 X_ρ ∈ Ā ∩ B̄ 를 얻는 것이고, '꺾은선의 어떤 선분이 A 의 점과 B 의 점을 함께 품는다'는 단계를 따로 증명하지 않는다. 이 항목은 그 길을 따르지 않고, 꺾은선을 곡선열로 보아 곡선열에서 연속 경로를 만들고(1) 경로연결이면 연결이라는 것으로 보인다(2). 출처는 증명 뒤 문단(tex:21088–21094)에서 충분조건의 증명이 열린집합이라는 가정을 쓰지 않으므로 꺾은선 연결인 집합은 모두 연결이라고 적는데, 이것은 (2)와 같은 내용이다. 같은 문단은 열린집합이 아니면 연결이어도 꺾은선 연결이 아닐 수 있다고 적고 Exercise 5.1.29 에서 그 예를 묻는다. 반례 '포물선의 호'는 그 물음에 답하는 예이다. 출처의 증명에는 tex:21045 의 tY_2 가 굵은 글자가 아니고 tex:21078 의 N_ε(Y₀) ∈ B 가 ⊂ 여야 하는 조판 오식이 있다. 이름 '꺾은선 연결'은 출처의 polygonally connected 를 옮긴 것이다. 확인 질문 '한 점 집합 $\\{p\\}$는 꺾은선 연결인가? 그것은 $\\mathbb{R}^n$의 열린집합인가?'의 한 점 집합은 출처 Example 5.1.8(tex:20987–20990)이 연결이라고 적는 집합이다. 반례 '두 공의 합집합'은 출처 Example 5.1.10(tex:21109–21133)이 연결이 아니라고 적는 집합 {(x, y) : x² + y² ≤ 1 또는 x² + y² ≥ 4} 와 같은 종류(서로 떨어진 두 조각의 합집합)의 예이다."
  - ref: lebl-basic-analysis-2
    loc: "9.3절 Path independence, 9.3.1소절 Path independent integrals 의 path connected 정의와 각주 (p.83); Definition 9.3.5 앞 문단 (p.86); 9.3.3소절 Exercises, Exercise 9.3.4, Exercise 9.3.8 과 각주, Exercise 9.3.9 (p.89)"
    checked: original
    note: "출처는 ℝⁿ 의 열린집합 U 에 대해서만, 모든 두 점 사이에 조각마다 매끄러운 경로(piecewise smooth path — Definition 9.2.1 에서 각 조각의 도함수가 어디서도 0 이 아닌 것)가 있을 때 path connected 라 하고, 각주에서 보통은 연속인 경로로 정의하며 열린집합에서는 두 정의가 같다고 적는다. Exercise 9.3.8 은 연결 열린집합이 이 뜻으로 path connected 이고 그 역도 성립함을, Exercise 9.3.9 는 연속 경로판과 조각마다 매끄러운 경로판이 열린집합에서 같음을 보이라고 한다. (5)는 이 두 연습문제와 같은 내용을 '곡선열로 이어진다'(도함수가 0 인 곡선을 허락한다)와 위상수학의 경로연결로 진술한 것이다. Exercise 9.3.8 의 힌트(x 에서 갈 수 있는 점의 집합 U_x 와 U ∖ U_x 가 열려 있다)는 (4)의 증명과 같은 발상이다. Exercise 9.3.8 (b)의 각주(p.89)는 path connected 를 연속 경로로 정의하면 (b)에 열린집합이라는 가정이 필요 없다고 적는데, 이것은 (2)의 '(라)이면 (가)'와 같은 내용이다. (3)(열린 공은 경로연결)은 출처 Exercise 9.3.4(별 모양 영역은 path connected)에 출처가 9.3.1소절 Definition 9.3.5 앞 문단(p.86)에서 적는 '공은 별 모양'을 넣은 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Trench 의 줄 인용을 원문에서 대조해 어긋난 두 곳을 돌려보냈고, 작성자가 모든 줄 인용을 다시 대조해 넷을 고쳤다. 잘린 평면의 기준점 판정을 표본 확인했다."
added: 2026-12-03
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상([[topology-examples]]의 (4))을 준다. 열린 공 $B(c, r)$는 [[open-ball]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{R}^n, d)$에서의 것이다. 선분과 볼록집합은 [[convex-set|볼록집합]]의 것이다. 연속미분가능한 곡선과 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열과 그 시작점, 끝점, 상, "$S$ 안의", "$x$에서 $y$로 가는", 이은 곡선열, 꺾은선은 [[chain-of-curves|곡선열]]의 것이다. 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 경로연결 부분집합과 국소 경로연결은 [[path-connected-space|경로연결 공간]]과 [[open-connected-sets-are-path-connected|열린 연결집합과 경로연결]]의 것이다. 연결 성분은 [[connected-component|연결 성분]]의 것이고, 경로 성분은 [[path-component|경로 성분]]의 것이다.

**꺾은선 연결.** $S \subseteq \mathbb{R}^n$이라 하자. $x$, $y \in S$에 대하여 $x$에서 $y$로 가는 $S$ 안의 꺾은선이 있으면 "$x$와 $y$는 **$S$ 안의 꺾은선으로 이어진다**"고 한다. $S$가 **꺾은선 연결**(polygonally connected)인 것은 정확히 $S$의 모든 점 $x$, $y$가 $S$ 안의 꺾은선으로 이어질 때이다. 이 정의에서 $S = \emptyset$이면 따질 점이 없으므로 공집합은 꺾은선 연결이다.

다음이 성립한다.

1. (곡선열에서 연속 경로로) $\Gamma$가 $x$에서 $y$로 가는 곡선열이면, $x$에서 $y$로 가는 $\mathbb{R}^n$의 연속 경로 가운데 그 상이 $\Gamma$의 상과 같은 것이 있다.
2. (아무 부분집합) $S \subseteq \mathbb{R}^n$에 대하여 다음 조건을 생각하자.
   - (가) $S$는 $\mathbb{R}^n$의 연결 부분집합이다.
   - (나) $S$는 꺾은선 연결이다.
   - (다) $S$의 모든 점 $x$, $y$에 대하여 $x$에서 $y$로 가는 $S$ 안의 곡선열이 있다.
   - (라) $S$는 $\mathbb{R}^n$의 경로연결 부분집합이다.

   그러면 (나)이면 (다)이고, (다)이면 (라)이며, (라)이면 (가)이다.
3. (열린 공) $c \in \mathbb{R}^n$이고 $r > 0$이면 열린 공 $B(c, r)$는 $\mathbb{R}^n$의 경로연결 부분집합이다. 따라서 거리공간 $(\mathbb{R}^n, d)$는 [[open-connected-sets-are-path-connected|열린 연결집합과 경로연결]]의 (1)의 가정을 만족하고, 다음이 성립한다.
   - (i) $\mathbb{R}^n$은 국소 경로연결 공간이다.
   - (ii) $U$가 $\mathbb{R}^n$의 열린집합이면, $U$가 연결 부분집합인 것은 정확히 $U$가 경로연결 부분집합일 때이다. 또 모든 $x \in U$에서 $U$에서 $x$를 포함하는 경로 성분은 $U$에서 $x$를 포함하는 연결 성분과 같고, 그것은 $\mathbb{R}^n$의 열린집합이다.
4. (꺾은선으로 닿는 점) $U$가 $\mathbb{R}^n$의 열린집합이고 $x \in U$라 하자. 조건으로 정한 $U$의 부분집합
   $$
   \begin{aligned}
   A_x = \{&y \in U : x \text{와 } y \text{는 } U \text{ 안의} \\
   &\text{꺾은선으로 이어진다}\}
   \end{aligned}
   $$
   에 대하여 $x \in A_x$이고, $A_x$와 $U - A_x$는 둘 다 $\mathbb{R}^n$의 열린집합이다.
5. (열린집합) $U$가 $\mathbb{R}^n$의 열린집합이면 (2)의 (가), (나), (다), (라)는 $S = U$에 대하여 서로 같은 말이다.
6. (연결 성분) (4)의 $U$, $x$, $A_x$에 대하여, $A_x$는 $U$에서 $x$를 포함하는 연결 성분과 같고, (3)의 (ii)에 의해 $U$에서 $x$를 포함하는 경로 성분과도 같다.

(4)의 글자 $A_x$는 (4)와 (6)에서만 쓰는 이름이다.
:::

:::english
For a natural number $n$, $\mathbb{R}^n$ carries the euclidean metric $d$ and its metric topology. Open balls, open sets, segments, convex sets, segment curves $\sigma_{p,q}$, chains of curves (with their initial and terminal points, images, "in $S$", "from $x$ to $y$", joined chains and polygonal chains), continuous paths, connected subsets, path-connected subsets, local path-connectedness, connected components and path components are those of the cited entries.

**Polygonal connectedness.** Let $S \subseteq \mathbb{R}^n$. Points $x, y \in S$ are **joined by a polygonal chain in $S$** if there is a polygonal chain in $S$ from $x$ to $y$. The set $S$ is **polygonally connected** if every two points of $S$ are joined by a polygonal chain in $S$. In particular the empty set is polygonally connected.

The following hold.

1. (From chains to continuous paths) If $\Gamma$ is a chain of curves from $x$ to $y$, then there is a continuous path in $\mathbb{R}^n$ from $x$ to $y$ whose image equals the image of $\Gamma$.
2. (Arbitrary subsets) For $S \subseteq \mathbb{R}^n$ consider: (a) $S$ is a connected subset of $\mathbb{R}^n$; (b) $S$ is polygonally connected; (c) for all $x, y \in S$ there is a chain of curves in $S$ from $x$ to $y$; (d) $S$ is a path-connected subset of $\mathbb{R}^n$. Then (b) implies (c), (c) implies (d), and (d) implies (a).
3. (Open balls) Every open ball $B(c, r)$ is a path-connected subset of $\mathbb{R}^n$. Hence the metric space $(\mathbb{R}^n, d)$ satisfies the hypothesis of (1) of the entry on open connected sets and path-connectedness, and: (i) $\mathbb{R}^n$ is locally path-connected; (ii) an open set $U \subseteq \mathbb{R}^n$ is connected if and only if it is path-connected, and for every $x \in U$ the path component of $U$ containing $x$ equals the connected component of $U$ containing $x$ and is open in $\mathbb{R}^n$.
4. (Points reached by polygonal chains) Let $U \subseteq \mathbb{R}^n$ be open and $x \in U$, and let $A_x$ be the set of $y \in U$ such that $x$ and $y$ are joined by a polygonal chain in $U$. Then $x \in A_x$, and both $A_x$ and $U - A_x$ are open in $\mathbb{R}^n$.
5. (Open sets) If $U \subseteq \mathbb{R}^n$ is open, then conditions (a), (b), (c), (d) of (2) for $S = U$ are equivalent.
6. (Connected components) With $U$, $x$, $A_x$ as in (4), $A_x$ equals the connected component of $U$ containing $x$, and by (3)(ii) also the path component of $U$ containing $x$.

The symbol $A_x$ is used only in (4) and (6).
:::

## 직관

벽과 기둥이 있는 방에서 두 지점을 실로 잇는다고 생각해 봅시다. 실을 곧게 당겨 벽에 닿지 않으면 선분 하나로 됩니다. 벽에 걸리면 중간에 못을 몇 개 박아 실을 꺾어 돌아가면 됩니다. 못이 꺾은선의 꼭짓점 $q_1, \dots, q_{m-1}$이고, 실의 각 토막이 선분 곡선입니다. 꺾은선 연결은 "어느 두 지점이든 못 몇 개로 실을 이을 수 있다"는 뜻입니다.

방이 열린집합이면 이것은 "방이 한 덩어리"와 같은 말입니다((5)). 한 지점 $y$에서 실이 닿는다면, $y$ 둘레의 작은 공 안의 점에는 $y$에서 곧게 실을 한 토막 더 이어 닿을 수 있습니다. 공은 볼록이기 때문입니다. 그래서 $x$에서 실이 닿는 곳 $A_x$도, 닿지 않는 곳도 열린집합이고, 방이 연결이면 닿지 않는 곳은 비어 있습니다((4)). 이 논법에는 각 점 둘레에 방 안의 공이 있다는 것, 곧 $U$가 열린집합이라는 것이 쓰입니다.

거꾸로 방향(꺾은선 연결이면 연결)은 열린집합이 아니어도 됩니다((2)). 반례 '포물선의 호'는 열린집합이 아닌 연결 부분집합에서 꺾은선 연결이 깨지는 것을 보입니다. 위상수학 2 강의는 ℝ × ℝ 과 ℂ 의 열린집합이 연결이면 경로연결임을 증명했고, (3)은 같은 것을 $\mathbb{R}^n$에서 말합니다.

## 증명

:::idea
곡선열의 곡선마다 $[0, 1]$ 위의 연속 경로를 만들어 차례로 이으면 (1)이 되고, 그러면 (2)는 "경로연결이면 연결"로 끝납니다. 열린집합에서 연결이면 꺾은선 연결이라는 것은, 한 점에서 꺾은선으로 닿는 점 전체와 닿지 않는 점 전체가 둘 다 열린집합이라는 것에서 나옵니다.
:::

:::hint
(1)은 곡선열의 곡선의 개수 $k$에 대한 귀납입니다. 앞의 $k$개로 된 곡선열도 곡선열이고, 그 끝점이 $(k+1)$번째 곡선의 시작점입니다.
:::

:::hint
(4)에서 $y \in U - A_x$이고 $B(y, r) \subseteq U$인데 $B(y, r)$의 점 $z$가 $A_x$에 있다면, $x$에서 $z$로 가는 꺾은선 뒤에 $\sigma_{z,y}$를 이어 봅니다.
:::

:::proof
"곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], "곡선열 (n)"은 [[chain-of-curves|곡선열]], "연속 경로 (n)"은 [[continuous-path|연속 경로]], "경로연결 (n)"은 [[path-connected-space|경로연결 공간]], "연결 (n)"은 [[connected-space|연결공간]]의 번호이다. 구간 $[a, b]$($a < b$)에 주는 위상은 두 항목에서 같다. 곡선 항목은 보통 거리의 부분공간 거리의 거리위상을, 연속 경로 항목은 보통 위상의 부분공간 위상을 주고, [[metric-subspace-topology]]의 (2)에 의해 둘은 같은 위상이다.

**1의 증명.** 자연수 $k$에 대하여 $P(k)$를 다음 명제라 하자: "곡선의 개수가 $k$인 곡선열 $\Gamma$마다, $\Gamma$의 시작점에서 끝점으로 가는 $\mathbb{R}^n$의 연속 경로 가운데 상이 $\Gamma$의 상과 같은 것이 있다." [[mathematical-induction|수학적 귀납법]]으로 모든 $k$에서 $P(k)$를 보인다.

$k = 1$: $\Gamma = (\gamma_1)$이고 $\gamma_1 : [a_1, b_1] \to \mathbb{R}^n$이라 하자. 곡선 (1)에 의해 $\gamma_1$은 연속이다. 연속 경로 (7)을 $X = \mathbb{R}^n$, $\varphi = \gamma_1$에 쓰면 $\gamma_1(a_1)$에서 $\gamma_1(b_1)$로 가는 연속 경로가 있고 그 상은 $\gamma_1([a_1, b_1])$이다. 곡선열 (1)에 의해 이것은 $\Gamma$의 시작점, 끝점, 상이다.

$P(k)$를 가정하고 $\Gamma = (\gamma_1, \dots, \gamma_{k+1})$을 곡선의 개수가 $k + 1$인 곡선열이라 하자. $\gamma_j$의 정의역을 $[a_j, b_j]$라 한다. $\{1, \dots, k\}$에서 $j$를 $\gamma_j$로 보내는 함수 $\Gamma'$은 곡선열이다: $1 \le j < k$이면 $1 \le j < k + 1$이므로 $\Gamma$가 곡선열이라는 것에서 $\gamma_j(b_j) = \gamma_{j+1}(a_{j+1})$이다. $P(k)$에 의해 $\gamma_1(a_1)$에서 $\gamma_k(b_k)$로 가는 연속 경로 $\alpha$로서 상이 $\Gamma'$의 상 $\bigcup \{\gamma_j([a_j, b_j]) : j \in \{1, \dots, k\}\}$와 같은 것이 있다. $k = 1$의 경우를 곡선열 $(\gamma_{k+1})$에 쓰면 $\gamma_{k+1}(a_{k+1})$에서 $\gamma_{k+1}(b_{k+1})$로 가는 연속 경로 $\beta$로서 상이 $\gamma_{k+1}([a_{k+1}, b_{k+1}])$인 것이 있다. $\Gamma$가 곡선열이므로 $\alpha(1) = \gamma_k(b_k) = \gamma_{k+1}(a_{k+1}) = \beta(0)$이다. 연속 경로 (3)에 의해 $\alpha \ast \beta$는 $\gamma_1(a_1)$에서 $\gamma_{k+1}(b_{k+1})$로 가는 연속 경로이고, 그 상은 $\alpha$의 상과 $\beta$의 상의 합집합이다. 어떤 점이 이 합집합에 드는 것은 정확히 어떤 $j \le k$에서 $\gamma_j$의 상에 들거나 $\gamma_{k+1}$의 상에 들 때, 곧 어떤 $j \in \{1, \dots, k + 1\}$에서 $\gamma_j$의 상에 들 때이므로, 이 합집합은 $\Gamma$의 상이다. 따라서 $P(k + 1)$이 성립한다.

**2의 증명.** (나)이면 (다): 꺾은선은 곡선열이므로 $x$에서 $y$로 가는 $S$ 안의 꺾은선은 $x$에서 $y$로 가는 $S$ 안의 곡선열이다.

(다)이면 (라): $x$, $y \in S$라 하고 $\Gamma$를 $x$에서 $y$로 가는 $S$ 안의 곡선열이라 하자. (1)에 의해 $x$에서 $y$로 가는 $\mathbb{R}^n$의 연속 경로로서 상이 $\Gamma$의 상과 같은 것이 있고, $\Gamma$가 $S$ 안의 곡선열이므로 그 상은 $S$의 부분집합이다. 경로연결 (1)에 의해 $S$는 $\mathbb{R}^n$의 경로연결 부분집합이다.

(라)이면 (가): 경로연결 (3)이다.

**3의 증명.** $y$, $z \in B(c, r)$라 하자. [[convex-set|볼록집합]]의 (3)에 의해 $B(c, r)$는 볼록이므로, 곡선 (3)에 의해 $\sigma_{y,z}$는 $B(c, r)$ 안의 연속미분가능한 곡선이고 시작점은 $y$, 끝점은 $z$이다. 곡선 (1)에 의해 $\sigma_{y,z}$는 연속이고, 연속 경로 (7)을 $[a, b] = [0, 1]$, $\varphi = \sigma_{y,z}$에 쓰면 $\gamma(t) = \sigma_{y,z}(0 + t(1 - 0)) = \sigma_{y,z}(t)$인 $\gamma$는 $y$에서 $z$로 가는 $\mathbb{R}^n$의 연속 경로이고 상은 $\sigma_{y,z}([0, 1]) \subseteq B(c, r)$이다. 경로연결 (1)에 의해 $B(c, r)$는 $\mathbb{R}^n$의 경로연결 부분집합이다. $c$와 $r$이 아무것이었으므로 $(\mathbb{R}^n, d)$의 모든 열린 공이 거리위상에서 경로연결이고, 이것이 [[open-connected-sets-are-path-connected|열린 연결집합과 경로연결]]의 (1)의 가정이다. (i)과 (ii)는 그 (1)의 (i)과 (ii)를 $(X, d) = (\mathbb{R}^n, d)$에 쓴 것이다.

**4의 증명.** 곡선열 (5)의 (i)에 의해 $(\sigma_{x,x})$는 $x$, $x$를 차례로 잇는 꺾은선이고, 그 상은 $x$와 $x$를 잇는 선분 $\{x\}$([[convex-set|볼록집합]]의 (1))이므로 $U$ 안에 있다. 따라서 $x \in A_x$이다.

$A_x$가 열린집합이다: $y \in A_x$라 하자. $U$가 열린집합이므로 $B(y, r) \subseteq U$인 실수 $r > 0$이 있다. $z \in B(y, r)$라 하자. $y \in A_x$이므로 어떤 자연수 $m$과 $q_0 = x$, $q_m = y$인 점 $q_0, \dots, q_m$을 차례로 잇는 꺾은선 $\Pi$가 $U$ 안에 있다. $y$, $z \in B(y, r)$이고([[open-ball]]의 (1)) $B(y, r)$가 볼록이므로 곡선 (3)에 의해 $\sigma_{y,z}$의 상은 $B(y, r)$, 따라서 $U$의 부분집합이다. 곡선열 (5)의 (i)에 의해 $(\sigma_{y,z})$는 $y$, $z$를 차례로 잇는 꺾은선이고, $\Pi$의 끝점 $q_m = y$가 그 시작점이므로 곡선열 (5)의 (iii)에 의해 둘을 이은 곡선열은 $q_0, \dots, q_m, z$를 차례로 잇는 꺾은선이다. 곡선열 (3)에 의해 그 시작점은 $x$, 끝점은 $z$이고 상은 $\Pi$의 상과 $\sigma_{y,z}$의 상의 합집합이므로 $U$ 안에 있다. 따라서 $z \in A_x$이고, $B(y, r) \subseteq A_x$이다.

$U - A_x$가 열린집합이다: $y \in U - A_x$라 하고 $B(y, r) \subseteq U$인 $r > 0$을 잡는다. $z \in B(y, r) \cap A_x$인 $z$가 있다고 하자. $z \in A_x$이므로 $x$에서 $z$로 가는 $U$ 안의 꺾은선 $\Pi'$이 있다. $z$, $y \in B(y, r)$이고 $B(y, r)$가 볼록이므로 곡선 (3)에 의해 $\sigma_{z,y}$의 상은 $B(y, r) \subseteq U$에 든다. 곡선열 (5)의 (i), (iii)과 곡선열 (3)에 의해 $\Pi'$과 $(\sigma_{z,y})$를 이은 곡선열은 $x$에서 $y$로 가는 $U$ 안의 꺾은선이므로 $y \in A_x$이고, 이것은 $y \notin A_x$와 어긋난다. 따라서 $B(y, r) \cap A_x = \emptyset$, 곧 $B(y, r) \subseteq U - A_x$이다.

**5의 증명.** (2)에 의해 (나)이면 (다), (다)이면 (라), (라)이면 (가)이므로, (가)이면 (나)임을 보이면 된다. $U$가 연결 부분집합이라 하고 $x$, $y \in U$라 하자. (4)에 의해 $A_x$와 $U - A_x$는 $\mathbb{R}^n$의 열린집합이고, $U \subseteq A_x \cup (U - A_x)$이며 $A_x \cap (U - A_x) \cap U = \emptyset$이다. 연결 (4)의 (i)을 $C = U$에 쓰면 $U \subseteq A_x$이거나 $U \subseteq U - A_x$이다. 뒤의 것이면 $x \in U - A_x$가 되어 (4)의 $x \in A_x$와 어긋난다. 따라서 $U \subseteq A_x$이고 $y \in A_x$, 곧 $x$와 $y$는 $U$ 안의 꺾은선으로 이어진다. ($U = \emptyset$이면 따질 $x$, $y$가 없어 $U$는 꺾은선 연결이다.)

**6의 증명.** $C$를 $U$에서 $x$를 포함하는 연결 성분이라 하자. $U$에 부분공간 위상을 준 공간에 [[connected-component|연결 성분]]의 (1)을 쓰면 $x \in C$이고 $C$는 $U$의 연결 부분집합이며, 연결 (3)에 의해 $\mathbb{R}^n$의 연결 부분집합이다.

$C \subseteq A_x$: (3)의 (ii)에 의해 $C$는 $\mathbb{R}^n$의 열린집합이다. (5)를 열린집합 $C$에 쓰면 $C$는 꺾은선 연결이다. $y \in C$이면 $x$에서 $y$로 가는 $C$ 안의 꺾은선이 있고, $C \subseteq U$이므로 그것은 $U$ 안의 꺾은선이다. 따라서 $y \in A_x$이다.

$A_x \subseteq C$: $y \in A_x$이고 $\Pi$가 $x$에서 $y$로 가는 $U$ 안의 꺾은선이라 하자. 곡선열 (2)에 의해 $\Pi$의 상 $K$는 $\mathbb{R}^n$의 연결 부분집합이고 $x$, $y \in K$이다. $K \subseteq U$이므로 연결 (3)에 의해 $K$는 $U$의 연결 부분집합이고, 연결 성분의 (1)에 의해 $K \subseteq C$이다. 따라서 $y \in C$이다.

그러므로 $A_x = C$이고, (3)의 (ii)에 의해 $C$는 $U$에서 $x$를 포함하는 경로 성분과 같다. $\blacksquare$
:::

## 예시와 반례

:::example[선분을 뺀 평면에서 세 번 꺾기]
$L = \{(0, t) : -1 \le t \le 1\}$로 두고 $U = \mathbb{R}^2 - L$이라 하겠습니다. $\mathbb{R}^2$의 원소 $(c_1, c_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것으로, $1$에서의 값이 $c_1$, $2$에서의 값이 $c_2$인 함수입니다. $x = (-1, 0)$과 $y = (1, 0)$은 $U$의 점이지만 선분 곡선 $\sigma_{x,y}$는 $\sigma_{x,y}(1/2) = (0, 0) \in L$이므로 $U$ 안의 곡선이 아닙니다.

$q_0 = (-1, 0)$, $q_1 = (-1, 2)$, $q_2 = (1, 2)$, $q_3 = (1, 0)$을 차례로 잇는 꺾은선은 $U$ 안에 있습니다. $0 \le t \le 1$에서 $\sigma_{q_0, q_1}(t) = (-1, 2t)$와 $\sigma_{q_2, q_3}(t) = (1, 2 - 2t)$는 첫째 좌표가 $0$이 아니고, $\sigma_{q_1, q_2}(t) = (-1 + 2t, 2)$는 둘째 좌표가 $2$여서 $-1$과 $1$ 사이에 있지 않으므로, 세 곡선의 상은 $L$과 만나지 않습니다. 그래서 $x$와 $y$는 $U$ 안의 꺾은선으로 이어집니다.
:::

:::counterexample[두 공의 합집합]
$e_1$을 $\mathbb{R}^n$의 [[standard-basis|표준기저]]의 첫째 원소라 하고 $V = B(0_{\mathbb{R}^n}, 1) \cup B(3e_1, 1)$이라 하겠습니다. [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 인 사상]]의 (5)에 의해 $V$는 $\mathbb{R}^n$의 열린집합이고 연결 부분집합이 아닙니다. 그래서 (5)에 의해 $V$는 꺾은선 연결이 아니고, $V$ 안의 곡선열로 이어지지 않는 두 점이 있습니다. 두 공은 각각 볼록이라서 같은 공 안의 두 점은 선분 하나로 이어지므로, 그런 두 점은 서로 다른 공에서 나옵니다.

(6)으로 보면, $x = 0_{\mathbb{R}^n}$일 때 $A_x$는 $V$에서 $x$를 포함하는 연결 성분이고, [[connected-component|연결 성분]]의 (1)에 의해 연결 부분집합입니다. $B(0_{\mathbb{R}^n}, 1)$의 모든 점은 그 공 안의 선분 하나로 $x$와 이어지므로 $B(0_{\mathbb{R}^n}, 1) \subseteq A_x$입니다. $3e_1 \in A_x$라면, $B(3e_1, 1)$의 점 $z$마다 $x$에서 $3e_1$로 가는 $V$ 안의 꺾은선 뒤에 공 안의 선분 곡선 $\sigma_{3e_1, z}$를 이어 $z \in A_x$가 되므로 $A_x = V$이고, $V$가 연결이 되어 어긋납니다. 그래서 $3e_1 \notin A_x$입니다.
:::

:::counterexample[포물선의 호]
$u : [0, 1] \to \mathbb{R}$를 $u(x) = x^2$, 곧 [[power-function-is-continuous|거듭제곱 함수의 연속]]의 (1)의 $p_2$를 $[0, 1]$로 제한한 함수라 하고, $P = \{(x, x^2) : 0 \le x \le 1\} \subseteq \mathbb{R}^2$라 하겠습니다. $P$는 연결이고 경로연결이지만 꺾은선 연결이 아닙니다. 그래서 (5)는 열린집합이 아닌 집합에서 성립하지 않을 수 있습니다.

[[continuously-differentiable|연속미분가능]]의 (4)와 (2)에 의해 $u$는 연속미분가능하므로, [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8)의 1에 의해 $u$의 그래프 곡선 $\beta$는 상이 $P$인 연속미분가능한 곡선입니다. (1)과 [[path-connected-space|경로연결 공간]]의 (5)에 의해 $P$는 경로연결 부분집합이고, 그 (3)에 의해 연결 부분집합입니다.

$a = (s, s^2)$와 $b = (v, v^2)$가 $P$의 점이고 $a$와 $b$를 잇는 선분이 $P$에 든다고 합시다. 그 가운데 점은 $\sigma_{a,b}(1/2) = ((s + v)/2, (s^2 + v^2)/2)$이고, 이것이 $P$에 들려면 둘째 좌표가 첫째 좌표의 제곱이어야 하므로 $(s^2 + v^2)/2 = ((s + v)/2)^2$입니다. 양변에 $4$를 곱해 정리하면 $(s - v)^2 = 0$, 곧 $s = v$이고 $a = b$입니다. 이제 $(0, 0)$에서 $(1, 1)$로 가는 $P$ 안의 꺾은선이 $q_0, \dots, q_m$을 차례로 잇는다면, [[chain-of-curves|곡선열]]의 (5)에 의해 $q_{j-1}$과 $q_j$를 잇는 선분은 모두 $P$에 들므로 모든 $j$에서 $q_{j-1} = q_j$입니다. 그러면 $q_0 = q_1 = \cdots = q_m$이 되어 $(0, 0) = (1, 1)$이어야 하는데 첫째 좌표가 다릅니다. 따라서 $(0, 0)$과 $(1, 1)$은 $P$ 안의 꺾은선으로 이어지지 않습니다.
:::

## 확인 질문

:::check[한 점 집합 $\{p\}$는 꺾은선 연결인가? 그것은 $\mathbb{R}^n$의 열린집합인가?]
꺾은선 연결입니다. 두 점은 모두 $p$이고, [[chain-of-curves|곡선열]]의 (5)의 (i)에 의해 $(\sigma_{p,p})$는 상이 $\{p\}$인 꺾은선입니다. 그러나 열린집합은 아닙니다. $e_1$을 [[standard-basis|표준기저]]의 첫째 원소라 하면 $\lVert e_1 \rVert = 1$이고, 모든 $r > 0$에서 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (2)에 의해 $d(p, p + (r/2)e_1) = (r/2)\lVert e_1 \rVert = r/2 < r$이므로 $p + (r/2)e_1$은 $B(p, r)$에 들고, $(r/2)e_1 \ne 0_{\mathbb{R}^n}$이므로 $p$와 다릅니다. 그래서 (2)의 "꺾은선 연결이면 연결"은 열린집합이 아닌 집합에도 쓰입니다.
:::

:::check[$n = 1$일 때, $S \subseteq \mathbb{R}^1$의 두 점 $x$, $y$가 $S$ 안의 꺾은선으로 이어지면 $\sigma_{x,y}$도 $S$ 안의 곡선인가?]
그렇습니다. $K$를 그 꺾은선의 상이라 하면 [[chain-of-curves|곡선열]]의 (2)에 의해 $K$는 연결 부분집합이고 $x$, $y \in K \subseteq S$입니다. 첫째 좌표 함수 $\pi$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이므로 [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)에 의해 $\pi(K)$는 $\mathbb{R}$의 연결 부분집합이고 $x_1$, $y_1$을 원소로 갖습니다. $0 \le t \le 1$이면 $w = \sigma_{x,y}(t)$의 첫째 좌표 $(1 - t)x_1 + ty_1$은 $x_1$과 $y_1$ 사이(끝 포함)에 있습니다. 그것이 $x_1$이나 $y_1$과 같으면 $\pi(K)$에 들고, 아니면 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (1)에 의해 $\pi(K)$에 듭니다. 곧 $v_1 = w_1$인 $v \in K$가 있고, $n = 1$이면 $\mathbb{R}^1$의 원소는 $1$에서의 값으로 정해지므로 $v = w$입니다. 따라서 $w \in K \subseteq S$입니다. 이 답에서는 $S$가 열린집합이라는 것을 쓰지 않았습니다.
:::
