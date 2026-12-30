---
title: 열린집합 조건
title_en: The Open Set Condition
aliases: [열린집합 조건, 모란의 열린집합 조건, open set condition, OSC]
kind: definition
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "닮음사상들이 어떤 유계인 열린집합을 그 안의 서로소인 조각들로 보낼 때 열린집합 조건을 만족한다고 한다. 이때 크기가 비슷한 조각 가운데 작은 집합 하나와 만나는 것의 개수는 크기와 상관없는 수로 눌린다. 강한 분리 조건보다 약해서 조각들이 맞닿는 시에르핀스키 삼각형과 코흐 곡선도 이 조건을 만족한다."
requires: [similarity-of-rn, iterated-function-system, attractor-of-an-iterated-function-system, similarity-exponent, strongly-separated-attractors, digit-sets-as-attractors, sierpinski-triangle, koch-curve, rn-identifications-and-concatenation, complex-plane-as-metric-space, box-dimension, covering-number-at-a-scale, hausdorff-measure, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, probability-on-infinite-sequences, interior-and-closure, homeomorphism, open-set-in-metric-space, open-ball, compact-space, heine-borel-in-rn, compact-metric-closed-and-bounded, distance-to-a-set, diameter, closed-box-in-rn, jordan-measurable-set, jordan-measurable-set-operations, set-of-content-zero, operator-norm, euclidean-metric-on-rn, geometric-sequence-limit]
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2), 4절의 strong separation condition 의 정의 (p.8)"
    checked: original
    note: "출처는 공집합이 아닌 열린집합 O 가 있어 모든 i 에서 f_i(O) 가 O 에 포함되고 f_i(O) 들이 서로소인 것을 open set condition 이라 한다. 유계라는 말은 적지 않는다. 이 항목은 유계를 함께 요구한다. 출처는 이 조건이 조각의 겹침을 어떤 뜻에서 무시할 만하게 한다고 말로 적는다. (4)의 개수가 그 말을 수로 쓴 것이고, 진술과 증명은 이 사이트에서 썼다. 반례 '같은 사상이 두 번 나오는 경우'와 '지수가 공간의 차원보다 큰 경우'는 출처가 하우스도르프 차원이 similarity dimension 보다 작아지는 까닭으로 드는 (2)와 (1)의 경우이다. 강한 분리 조건이 이 조건보다 강하다는 (6)의 말은 출처의 p.8 에 증명 없이 적혀 있다."
  - ref: michelucci-hausdorff-examples
    loc: "Definition 3.6 (p.12), 3.5절과 3.6절 (p.12–13)"
    checked: original
    note: "정의는 유계를 포함해 이 항목의 것과 같다. 출처는 정사각형과 칸토어 집합에서 열린 정사각형 (0, 1) × (0, 1) 과 열린구간 (0, 1) 로 조건을 확인한다. (8)의 (i)이 이것을 자릿수로 정한 집합 전체로 넓힌 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 준다. $E$는 $\mathbb{R}^n$이거나, $\mathbb{R}$이거나, $\mathbb{C}$이다. $E = \mathbb{R}$이면 $n = 1$로, $E = \mathbb{C}$이면 $n = 2$로 둔다. $\mathbb{R}^n$과 $\mathbb{C}$의 닮음사상과 닮음비는 [[similarity-of-rn|ℝⁿ 의 닮음사상]]의 것이고, $\mathbb{R}$에서는 모든 $x, y \in \mathbb{R}$에서 $|f(x) - f(y)| = r|x - y|$인 $f : \mathbb{R} \to \mathbb{R}$를 닮음비가 $r > 0$인 닮음사상이라 한다.

$N$은 자연수이고 $S = \{1, \dots, N\}$이며, $f_1, \dots, f_N$은 닮음비가 차례로 $r_1, \dots, r_N$인 $E$의 닮음사상이고 모든 $i$에서 $r_i < 1$이다. 이들을 축소 상수 $r_1, \dots, r_N$의 [[iterated-function-system|축소사상계]]로 보고, 그 [[attractor-of-an-iterated-function-system|끌개]]를 $K$로 쓴다. $f_u$는 낱말의 합성이고, $r_u$, $r_{\min}$, 지수, 멈춤 낱말의 집합 $W_\delta$는 [[similarity-exponent|축소비의 지수]]의 것이다. 낱말 $v$가 $u$로 시작한다는 말은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다.

**열린집합 조건.** $E$의 공집합이 아니고 유계인 열린집합 $V$가 있어 다음 두 조건이 모두 성립하면, $f_1, \dots, f_N$이 $V$로 **열린집합 조건**(open set condition)을 만족한다고 한다.

- (가) 모든 $i \in S$에서 $f_i(V) \subseteq V$이다.
- (나) $i \ne j$인 모든 $i, j \in S$에서 $f_i(V) \cap f_j(V) = \emptyset$이다.

**세 공간을 한꺼번에 다루기.** 거리를 보존하는 전단사 $h : E \to \mathbb{R}^n$을 다음과 같이 정한다. $E = \mathbb{R}^n$이면 $h$는 항등사상이고, $E = \mathbb{R}$이면 $h(t) = te_1$이며, $E = \mathbb{C}$이면 $h(a + bi) = (a, b)$이다. $\mathbb{C}$의 공집합이 아닌 유계인 부분집합 $A$의 아래·위 상자 차원과 상자 차원은 $h(A) \subseteq \mathbb{R}^2$의 [[box-dimension|상자 차원]]으로 정한다.

다음이 성립한다. (2)–(4)에서는 $f_1, \dots, f_N$이 $V$로 열린집합 조건을 만족한다고 한다.

1. (옮기기) $g_i = h \circ f_i \circ h^{-1}$는 닮음비가 $r_i$인 $\mathbb{R}^n$의 닮음사상이다. $g_1, \dots, g_N$의 끌개는 $h(K)$이고, 모든 낱말 $u$에서 $g_u = h \circ f_u \circ h^{-1}$이다. $f_1, \dots, f_N$이 $V$로 열린집합 조건을 만족하는 것은 정확히 $g_1, \dots, g_N$이 $h(V)$로 만족할 때이다. $A \subseteq E$이면 $A$와 $h(A)$는 [[hausdorff-measure|하우스도르프 측도]]와 [[hausdorff-dimension|하우스도르프 차원]]이 같고, $A$가 공집합이 아니고 유계이면 지름, 아래 상자 차원, 위 상자 차원도 같다.
2. (끌개와 $V$) 모든 낱말 $u$에서 $f_u(V) \subseteq V$이고 $f_u(K) \subseteq f_u(\overline{V})$이다. 특히 $K \subseteq \overline{V}$이다.
3. (서로소인 조각) $u$, $v$가 낱말이고 어느 쪽도 다른 쪽으로 시작하지 않으면 $f_u(V) \cap f_v(V) = \emptyset$이다.
4. (작은 집합과 만나는 조각의 개수) 변의 길이가 모두 $\ell > 0$이고 $h(V)$에 포함되는 [[closed-box-in-rn|닫힌 상자]]가 있다. 그런 $\ell$을 하나 잡고 $b = \operatorname{diam} V$라 하여
   $$
   q = \left(\frac{2(1 + b)}{r_{\min}\,\ell}\right)^n
   $$
   로 두자. $0 < \delta < 1$이고 $A \subseteq E$가 공집합이 아니고 유계이며 $\operatorname{diam} A \le \delta$이면, $f_u(\overline{V}) \cap A \ne \emptyset$인 $u \in W_\delta$는 많아야 $q$개이다. $q$는 $\delta$와 $A$에 상관없다.
5. (지수의 한계) $f_1, \dots, f_N$이 어떤 $V$로 열린집합 조건을 만족하면 $r_1, \dots, r_N$의 지수 $s$는 $s \le n$이다.
6. (강한 분리 조건과의 관계) $f_1, \dots, f_N$이 [[strongly-separated-attractors|강한 분리 조건]]을 만족하면 어떤 $V$로 열린집합 조건을 만족한다. $N = 1$이면 언제나 그렇다.
7. (콤팩트 집합으로 판정하기) $C$가 $E$의 콤팩트 부분집합이고 $\operatorname{Int} C \ne \emptyset$이라 하자. 모든 $i$에서 $f_i(C) \subseteq C$이고 $i \ne j$인 모든 $i$, $j$에서 $f_i(C) \cap f_j(C)$의 내부가 공집합이면, $f_1, \dots, f_N$은 $V = \operatorname{Int} C$로 열린집합 조건을 만족한다.
8. (앞의 예) 다음은 모두 열린집합 조건을 만족한다.
   - (i) [[digit-sets-as-attractors|자릿수로 정한 집합]] $K_D$를 정하는 사상들. 수직선에서는 $V = (0, 1)$로, 평면에서는 $(0, 0)$과 $(1, 1)$이 정하는 열린 상자로 만족한다.
   - (ii) [[sierpinski-triangle|시에르핀스키 삼각형]]을 정하는 세 사상. $V$는 무게중심좌표가 모두 양수인 점 전체의 집합이다.
   - (iii) [[koch-curve|코흐 곡선]]을 정하는 네 사상. $V$는 $0$, $1$, $\frac12 + \frac{\sqrt3}{6}i$를 꼭짓점으로 하는 닫힌 삼각형의 내부이다.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the Euclidean metric, $\mathbb{R}$ the usual metric, and $\mathbb{C}$ the metric of the complex plane. Let $E$ be $\mathbb{R}^n$, $\mathbb{R}$, or $\mathbb{C}$, and put $n = 1$ if $E = \mathbb{R}$ and $n = 2$ if $E = \mathbb{C}$. Similarities of $\mathbb{R}^n$ and $\mathbb{C}$ and their ratios are as in the entry on similarities; on $\mathbb{R}$, a similarity of ratio $r > 0$ is a function $f : \mathbb{R} \to \mathbb{R}$ with $|f(x) - f(y)| = r|x - y|$ for all $x, y \in \mathbb{R}$.

Let $N$ be a natural number, $S = \{1, \dots, N\}$, and let $f_1, \dots, f_N$ be similarities of $E$ with ratios $r_1, \dots, r_N$, all less than $1$. Regard them as an iterated function system with contraction constants $r_1, \dots, r_N$ and write $K$ for its attractor. The maps $f_u$ are the compositions along words, and $r_u$, $r_{\min}$, the exponent, and the set $W_\delta$ of stopping words are those of the entry on the similarity exponent. "A word $v$ begins with $u$" is as in the entry on probabilities on spaces of infinite sequences.

**Open set condition.** If there is a nonempty bounded open set $V$ of $E$ such that both of the following hold, we say that $f_1, \dots, f_N$ satisfy the **open set condition** with $V$.

- (a) $f_i(V) \subseteq V$ for every $i \in S$.
- (b) $f_i(V) \cap f_j(V) = \emptyset$ for all $i, j \in S$ with $i \ne j$.

**Treating the three spaces together.** Define a distance-preserving bijection $h : E \to \mathbb{R}^n$ as follows: $h$ is the identity if $E = \mathbb{R}^n$, $h(t) = te_1$ if $E = \mathbb{R}$, and $h(a + bi) = (a, b)$ if $E = \mathbb{C}$. For a nonempty bounded subset $A$ of $\mathbb{C}$, the lower and upper box dimensions and the box dimension of $A$ are defined to be those of $h(A) \subseteq \mathbb{R}^2$.

The following hold. In (2)–(4) we assume that $f_1, \dots, f_N$ satisfy the open set condition with $V$.

1. (Transfer) $g_i = h \circ f_i \circ h^{-1}$ is a similarity of $\mathbb{R}^n$ of ratio $r_i$. The attractor of $g_1, \dots, g_N$ is $h(K)$, and $g_u = h \circ f_u \circ h^{-1}$ for every word $u$. The maps $f_1, \dots, f_N$ satisfy the open set condition with $V$ if and only if $g_1, \dots, g_N$ satisfy it with $h(V)$. If $A \subseteq E$, then $A$ and $h(A)$ have the same Hausdorff measures and the same Hausdorff dimension, and if $A$ is nonempty and bounded they also have the same diameter, lower box dimension, and upper box dimension.
2. (The attractor and $V$) $f_u(V) \subseteq V$ and $f_u(K) \subseteq f_u(\overline{V})$ for every word $u$. In particular $K \subseteq \overline{V}$.
3. (Disjoint pieces) If $u$, $v$ are words and neither begins with the other, then $f_u(V) \cap f_v(V) = \emptyset$.
4. (The number of pieces meeting a small set) There is a closed box contained in $h(V)$ all of whose sides have the same length $\ell > 0$. Fix such an $\ell$, let $b = \operatorname{diam} V$, and put
   $$
   q = \left(\frac{2(1 + b)}{r_{\min}\,\ell}\right)^n.
   $$
   If $0 < \delta < 1$ and $A \subseteq E$ is nonempty and bounded with $\operatorname{diam} A \le \delta$, then at most $q$ words $u \in W_\delta$ satisfy $f_u(\overline{V}) \cap A \ne \emptyset$. The number $q$ does not depend on $\delta$ or $A$.
5. (A bound on the exponent) If $f_1, \dots, f_N$ satisfy the open set condition with some $V$, then the exponent $s$ of $r_1, \dots, r_N$ satisfies $s \le n$.
6. (Relation to strong separation) If $f_1, \dots, f_N$ satisfy the strong separation condition, then they satisfy the open set condition with some $V$. This is always the case when $N = 1$.
7. (A test with a compact set) Let $C$ be a compact subset of $E$ with $\operatorname{Int} C \ne \emptyset$. If $f_i(C) \subseteq C$ for every $i$ and $f_i(C) \cap f_j(C)$ has empty interior for all $i \ne j$, then $f_1, \dots, f_N$ satisfy the open set condition with $V = \operatorname{Int} C$.
8. (Earlier examples) All of the following satisfy the open set condition.
   - (i) The maps defining a digit set $K_D$: on the line with $V = (0, 1)$, and in the plane with the open box determined by $(0, 0)$ and $(1, 1)$.
   - (ii) The three maps defining the Sierpiński triangle, where $V$ is the set of points all of whose barycentric coordinates are positive.
   - (iii) The four maps defining the Koch curve, where $V$ is the interior of the closed triangle with vertices $0$, $1$, $\frac12 + \frac{\sqrt3}{6}i$.
:::

## 직관

$[0, 1]$은 자신을 반으로 줄인 것 둘로 이루어집니다. 두 조각 $\left[0, \frac12\right]$과 $\left[\frac12, 1\right]$은 한 점에서 만나므로 강한 분리 조건은 성립하지 않습니다. 그래도 두 조각이 겹친다고 말하기는 어색합니다. 맞닿았을 뿐이기 때문입니다. 끝점을 뺀 열린구간 $(0, 1)$로 보면 두 조각은 $\left(0, \frac12\right)$과 $\left(\frac12, 1\right)$이고, 만나지 않습니다. 열린집합 조건은 이 생각을 그대로 적은 것입니다. $V$를 타일로 여기면, 조각 $f_i(V)$들은 $V$ 안에 겹치지 않게 놓인 작은 타일입니다.

타일이 겹치지 않으면 셀 수 있습니다. 크기가 모두 $\delta$ 안팎인 타일들을 생각합시다. 타일 하나하나에는 부피가 $\delta^n$에 비례하는 정육면체가 들어 있습니다. 지름이 $\delta$인 집합과 만나는 타일은 모두 반지름이 $\delta$의 몇 배인 상자 안에 들어야 하고, 그 상자의 부피도 $\delta^n$에 비례합니다. 그래서 타일의 개수는 $\delta$와 상관없는 수로 눌립니다. 이것이 (4)이고, 뒤에서 자기닮음 집합의 측도를 아래에서 받칠 때 쓰는 것은 이 셈입니다.

$V$는 끌개가 아니라 우리가 고르는 집합입니다. 끌개를 포함할 필요도 없습니다. $K$는 $V$의 폐포에 들 뿐이고((2)), $V$의 경계에 놓일 수도 있습니다.

$V$의 모양에도 아무 제한이 없습니다. 열린집합은 부피를 말할 수 없을 만큼 복잡할 수 있으므로, 증명에서는 $V$ 자체의 부피를 쓰지 않고 $V$ 안의 작은 정육면체의 부피만 씁니다.

## 성질의 증명

:::proof
$f_i(V)$ 등에 쓰는 집합과 함수의 말은 진술의 것이다. $E$의 닮음사상은 $E$에서 $E$로의 전단사이고 역함수도 닮음사상이다. $E = \mathbb{R}^n$이면 [[similarity-of-rn|ℝⁿ 의 닮음사상]]의 (2)이고, 나머지 두 경우에는 아래 (1)의 첫 문장으로 $\mathbb{R}^n$의 것에서 얻는다. 닮음사상과 그 역함수는 립시츠 사상이므로 연속이고, 따라서 닮음사상은 $E$에서 $E$로의 [[homeomorphism|위상동형사상]]이다. 특히 열린집합의 상은 열린집합이다.

**1의 증명.** $h$가 거리를 보존하는 전단사라는 것은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응]]의 (2), (3)과 [[complex-plane-as-metric-space|복소평면의 거리]]의 (1)이다. $x, y \in \mathbb{R}^n$이면
$$
\begin{aligned}
&\lVert g_i(x) - g_i(y) \rVert \\
&\quad = d\bigl(f_i(h^{-1}(x)), f_i(h^{-1}(y))\bigr) \\
&\quad = r_i\, d(h^{-1}(x), h^{-1}(y)) \\
&\quad = r_i \lVert x - y \rVert
\end{aligned}
$$
이다($d$는 $E$의 거리). 따라서 $g_i$는 닮음비가 $r_i$인 닮음사상이다. 합성에서 이웃한 $h^{-1} \circ h$가 지워지므로 $g_u = h \circ f_u \circ h^{-1}$이다. $h(K)$는 공집합이 아닌 콤팩트 집합이고(같은 항목의 (1)의 (iv)) $g_i(h(K)) = h(f_i(K))$들의 합집합은 $h(K)$이므로, [[attractor-of-an-iterated-function-system|끌개]]의 (1)에 의해 $h(K)$는 $g_1, \dots, g_N$의 끌개이다.

$h$는 위상동형사상이고(같은 항목의 (1)의 (iii)) 거리를 보존하므로, $V$가 공집합이 아니고 유계인 열린집합인 것은 정확히 $h(V)$가 그럴 때이다. $g_i(h(V)) = h(f_i(V))$이므로 (가)와 (나)도 서로 옮겨진다.

$h$를 $A$에 제한한 것은 $A$에서 $h(A)$로의 거리를 보존하는 전단사이다. 지름은 거리만으로 정해지므로 같고, 하우스도르프 측도와 차원은 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 같다. 상자 차원은 $E = \mathbb{R}$이면 [[box-dimension|상자 차원]]의 (5)에 의해 같고, $E = \mathbb{C}$이면 정의에 의해 같다. 이때 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (1)의 (iv)에 의해 $\operatorname{cvn}_k(A) = \operatorname{cvn}_k(h(A))$이므로, $\mathbb{C}$에서도 상자 차원은 $A$ 자신의 덮개 수로 같은 식을 써서 얻는 값이다.

**2의 증명.** $u$의 길이에 대한 귀납법을 쓴다. 빈 낱말이면 $f_u(V) = V$이다. $u = iw$이면 $f_u(V) = f_i(f_w(V)) \subseteq f_i(V) \subseteq V$이다.

$\overline{V}$는 유계인 닫힌집합이므로 콤팩트이다([[diameter]]의 (6)과 [[heine-borel-in-rn|하이네–보렐 정리]]를 (1)로 옮긴다). $f_i$는 위상동형사상이므로 $f_i(x) \in \overline{V}$인 $x \in E$ 전체의 집합은 닫힌집합이고([[homeomorphism|위상동형사상]]의 (2)의 (i)) $V$를 포함한다. 따라서 이 집합은 $\overline{V}$를 포함하고([[interior-and-closure|내부와 폐포]]의 (2)), $f_i(\overline{V}) \subseteq \overline{V}$이다. 끌개의 (4)를 $\overline{V}$에 쓰면 $K \subseteq \overline{V}$이고, $f_u$를 적용하면 $f_u(K) \subseteq f_u(\overline{V})$이다.

**3의 증명.** 어느 쪽도 다른 쪽으로 시작하지 않으므로 두 낱말은 처음으로 글자가 다른 자리를 갖는다. 곧 $u = w i u'$, $v = w j v'$이고 $i \ne j$인 낱말 $w$, $u'$, $v'$과 글자 $i$, $j$가 있다. (2)에 의해 $f_{iu'}(V) \subseteq f_i(V)$이고 $f_{jv'}(V) \subseteq f_j(V)$이므로 둘은 서로소이다. $f_w$는 단사이므로 $f_u(V) = f_w(f_{iu'}(V))$와 $f_v(V) = f_w(f_{jv'}(V))$도 서로소이다.

**4의 증명.** (1)에 의해 $E = \mathbb{R}^n$이라 해도 된다. $x_0 \in V$를 하나 잡으면 $B(x_0, \rho) \subseteq V$인 $\rho > 0$이 있다. $x_0$을 중심으로 하고 변의 길이가 모두 $\ell = \rho/\sqrt{n}$인 닫힌 상자의 점은 $x_0$에서 거리가 $\sqrt{n}\,\ell/2 < \rho$ 이하이므로 이 상자는 $V$에 포함된다. 따라서 진술의 $\ell$이 있다.

$\ell$을 진술의 것이라 하고, 변의 길이가 모두 $\ell$이며 $V$에 포함되는 닫힌 상자를 $Q$라 하자. $u_1, \dots, u_M$이 $f_{u_j}(\overline{V}) \cap A \ne \emptyset$인 $W_\delta$의 서로 다른 낱말이라 하고, $x \in A$를 하나 잡는다. $j$마다 $f_{u_j}(\overline{V}) \cap A$의 점 $a_j$가 있다. $y \in f_{u_j}(Q)$이면 $y$와 $a_j$는 $f_{u_j}(\overline{V})$의 점이고, 그 지름은 $r_{u_j} \operatorname{diam} \overline{V} = r_{u_j} b \le \delta b$이다. $r_{u_j} \le \delta$는 [[similarity-exponent|축소비의 지수]]의 (2)의 (ii)이다. 따라서
$$
\begin{aligned}
\lVert y - x \rVert &\le \lVert y - a_j \rVert + \lVert a_j - x \rVert \\
&\le \delta b + \delta = (1 + b)\delta
\end{aligned}
$$
이고, $f_{u_j}(Q)$는 $x$를 중심으로 하고 변의 길이가 모두 $2(1 + b)\delta$인 닫힌 상자 $R$에 포함된다.

$W_\delta$의 서로 다른 두 낱말은 어느 쪽도 다른 쪽으로 시작하지 않으므로(축소비의 지수의 (2)의 (i)), (3)에 의해 $f_{u_1}(Q), \dots, f_{u_M}(Q)$는 서로소이다. 닮음사상의 (3)에 의해 이들은 조르당 가측이고 부피는 $r_{u_j}^n \ell^n$이며, 이 값은 축소비의 지수의 (2)의 (ii)에 의해 $(r_{\min}\,\delta\,\ell)^n$보다 크다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)와 [[jordan-measurable-set|조르당 가측 집합]]의 (6)에 의해
$$
\begin{aligned}
&M (r_{\min}\,\delta\,\ell)^n \\
&\quad \le \sum_{j=1}^{M} \operatorname{vol}(f_{u_j}(Q)) \\
&\quad \le \operatorname{vol}(R) = \bigl(2(1 + b)\delta\bigr)^n
\end{aligned}
$$
이다. 나누면 $M \le q$이다. $W_\delta$는 유한집합이므로 이런 낱말 전체를 $u_1, \dots, u_M$으로 잡을 수 있다.

**5의 증명.** (1)에 의해 $E = \mathbb{R}^n$이라 해도 된다. $Q$를 (4)의 증명의 상자라 하고, $V$는 유계이므로 $V$를 포함하는 닫힌 상자 $R$를 잡는다. $m$이 자연수이면 길이가 $m$인 서로 다른 두 낱말은 어느 쪽도 다른 쪽으로 시작하지 않으므로, (3)과 (2)에 의해 $f_u(Q)$($u \in S^m$)들은 $R$에 포함되는 서로소인 집합이다. (4)의 증명에서와 같이 부피를 더하면
$$
\begin{aligned}
\Bigl(\sum_{i=1}^{N} r_i^n\Bigr)^m \ell^n &= \sum_{u \in S^m} r_u^n\, \ell^n \\
&\le \operatorname{vol}(R)
\end{aligned}
$$
이다. 이 부등식이 모든 $m$에서 성립하므로 $\sum_i r_i^n \le 1$이다. $1$보다 크면 $m$제곱의 수열이 유계가 아니기 때문이다([[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (3)). 합이 $1$이면 축소비의 지수의 (1)의 (i)에 의해 $s = n$이고, $1$보다 작으면 (1)의 (ii)에 의해 $n > s$이다.

**6의 증명.** $N \ge 2$이면 [[strongly-separated-attractors|강한 분리]]의 (1)의 (iii)에 의해 실수 $\eta > 0$이 있어 $i \ne j$이고 $p \in f_i(K)$, $p' \in f_j(K)$이면 $d(p, p') \ge \eta$이다. $N = 1$이면 $\eta = 1$로 둔다. 이때는 비교할 두 조각이 없다. $K$까지의 [[distance-to-a-set|거리]]를 써서
$$
V = \{x \in E : \operatorname{dist}(x, K) < \eta/2\}
$$
로 정하자. 거리함수는 연속이므로(같은 항목의 (3)) $V$는 열린집합이고, $K \subseteq V$이므로 공집합이 아니며, $K$가 유계이므로 $V$도 유계이다.

$y \in f_i(V)$라 하고 $y = f_i(x)$, $x \in V$라 하자. $d(x, a) < \eta/2$인 $a \in K$가 있다(같은 항목의 (2)). 그러면 $f_i(a) \in f_i(K) \subseteq K$이고 $d(y, f_i(a)) = r_i d(x, a) < \eta/2$이다. 이것으로 $y \in V$이고 (가)가 성립한다. $i \ne j$이고 $y \in f_i(V) \cap f_j(V)$이면 $y$에서 거리가 $\eta/2$보다 작은 $p \in f_i(K)$와 $p' \in f_j(K)$가 있어 $d(p, p') < \eta$이다. 이것은 $\eta$를 잡은 것에 어긋나므로 (나)가 성립한다.

**7의 증명.** $C$는 콤팩트이므로 유계이고, $V = \operatorname{Int} C$는 공집합이 아니고 유계인 열린집합이다. $f_i(V)$는 열린집합이고 $f_i(C) \subseteq C$의 부분집합이므로 $f_i(V) \subseteq \operatorname{Int} C = V$이다. $i \ne j$이면 $f_i(V) \cap f_j(V)$는 $f_i(C) \cap f_j(C)$에 포함되는 열린집합이므로 그 내부에 포함되고, 따라서 공집합이다.

**8의 증명.** (i) 수직선에서 $C = [0, 1]$이라 하자. $f_i(C)$는 $\left[\frac{\delta_i}{b}, \frac{\delta_i + 1}{b}\right] \subseteq C$이고, $i \ne j$이면 $\delta_i$와 $\delta_j$는 서로 다른 정수이므로 두 구간은 많아야 한 점에서 만난다. 수직선의 한 점 집합의 내부는 공집합이므로 (7)을 쓴다. $\operatorname{Int} C = (0, 1)$이다. 평면에서는 $C = Q$로 둔다. [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (7)을 $n = 1$로 쓰면 $f_i(Q) \cap f_j(Q)$는 부피가 $0$이고, [[set-of-content-zero|부피가 0 인 집합]]의 (5)에 의해 내부가 공집합이다. $f_i(Q) \subseteq Q$는 $f_i$의 식에서 바로 나온다. $\operatorname{Int} Q$는 [[closed-box-in-rn|닫힌 상자]]의 (5)에 의해 열린 상자이다.

(ii) $\lambda_2(y)$와 $\lambda_3(y)$는 $y - v_1$을 일차독립인 두 벡터 $v_2 - v_1$, $v_3 - v_1$로 나타낸 계수이므로, $y - v_1$에 선형사상을 적용해 얻는 값이다. 선형사상은 연속이고([[operator-norm|연산자 노름]]의 (2)) $\lambda_1 = 1 - \lambda_2 - \lambda_3$이므로 세 좌표는 모두 $y$의 연속함수이다. 따라서 $V$는 열린집합이다. $V$는 $\frac13(v_1 + v_2 + v_3)$을 원소로 갖고, 콤팩트 집합 $\Delta$의 부분집합이므로 유계이다. $y \in V$이면 $f_i(y) = \frac12 y + \frac12 v_i$의 무게중심좌표는 $i$번째가 $\frac{\lambda_i(y) + 1}{2} > \frac12$이고 나머지 둘이 $\frac{\lambda_k(y)}{2} > 0$이다. 그러므로 $f_i(V) \subseteq V$이다. 합이 $1$인 양수 셋 가운데 $\frac12$보다 큰 것은 많아야 하나이므로 $i \ne j$이면 $f_i(V) \cap f_j(V) = \emptyset$이다.

(iii) 닫힌 삼각형을 $C$라 하자. $C$는 콤팩트이고 [[koch-curve|코흐 곡선]]의 (5)에 의해 $f_i(C) \subseteq C$이며, $i \ne j$이면 $f_i(C) \cap f_j(C)$는 공집합이거나 한 점 집합이라 내부가 공집합이다. $C$의 내부가 공집합이 아님을 보이면 (7)을 쓸 수 있다. $z = x + yi$에 대하여 $\mu = 2\sqrt3\,y$, $\lambda = x - \frac{\mu}{2}$로 두면 $z = \lambda \cdot 1 + \mu\left(\frac12 + \frac{\sqrt3}{6}i\right)$이므로, $\lambda$, $\mu$, $1 - \lambda - \mu$가 모두 $0$ 이상이면 $z \in C$이다. $z_0 = \frac12 + \frac{\sqrt3}{12}i$에서 이 셋은 $\frac14$, $\frac12$, $\frac14$이다. $|z - z_0| < \frac{1}{20}$이면 $\mu$는 $\frac{2\sqrt3}{20} < \frac15$보다 적게 변하고 $\lambda$와 $1 - \lambda - \mu = 1 - x - \frac{\mu}{2}$는 각각 $\frac{1}{20} + \frac{1}{10} < \frac14$보다 적게 변하므로 셋은 여전히 양수이다. 따라서 $z_0 \in \operatorname{Int} C$이다.
:::

## 예시와 반례

:::example[끌개가 $V$ 밖에 있는 경우]
$\mathbb{R}$에서 사상 하나 $f_1(x) = \frac{x}{2}$를 봅시다. $V = (0, 1)$로 두면 $f_1(V) = \left(0, \frac12\right) \subseteq V$이므로 열린집합 조건을 만족합니다. 끌개는 $\{0\}$이고 $V$의 점이 아닙니다. (2)가 말하는 대로 $\overline{V}$의 점이기는 합니다. $V = (-1, 1)$로 잡으면 끌개가 $V$에 듭니다. 이처럼 조건을 만족하는 $V$는 하나로 정해지지 않습니다.
:::

:::example[시에르핀스키 삼각형에서 개수 세기]
세 비가 모두 $\frac12$이므로 $\delta = 2^{-m}$의 멈춤 낱말은 길이가 $m$인 낱말 전체입니다. 이때 $f_u(\overline{V})$는 크기가 $2^{-m}$배로 줄어든 삼각형 $3^m$개입니다. 지름이 $2^{-m}$ 이하인 집합 하나와 만나는 삼각형의 개수는 $m$이 아무리 커도 (4)의 $q$를 넘지 않습니다. 전체 개수 $3^m$은 한없이 커지지만, 한곳에 몰릴 수 있는 개수는 눌려 있습니다. 강한 분리 조건은 이 예에서 성립하지 않습니다. 두 조각이 변의 중점에서 만나기 때문입니다.
:::

:::counterexample[같은 사상이 두 번 나오는 경우]
$f_1 = f_2$이면 어떤 공집합이 아닌 $V$에서도 $f_1(V) \cap f_2(V) = f_1(V) \ne \emptyset$이므로 (나)가 성립하지 않습니다. 끌개만 보면 $f_2$를 빼도 달라지는 것이 없습니다. 열린집합 조건은 끌개라는 집합의 성질이 아니라 사상들의 성질입니다.
:::

:::counterexample[지수가 공간의 차원보다 큰 경우]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x}{2} + \frac14$, $f_3(x) = \frac{x + 1}{2}$을 봅시다. 비가 $\frac12$인 사상이 셋이므로 지수는 $\frac{\ln 3}{\ln 2}$이고 $1$보다 큽니다. (5)에 의해 이 셋은 어떤 $V$로도 열린집합 조건을 만족하지 않습니다. 후보 $V$를 하나하나 따지지 않고 지수만으로 알 수 있습니다.
:::

## 확인 질문

:::check[칸토어의 삼분 집합의 두 사상은 (0, 1) 말고 다른 열린집합으로도 열린집합 조건을 만족할까?]
$f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$에서 $V = (-1, 2)$이면 어떻습니까?

---

$f_1(V) = \left(-\frac13, \frac23\right)$, $f_2(V) = \left(\frac13, \frac43\right)$은 $V$에 포함되지만 서로 만나므로 이 $V$로는 안 됩니다. 조금 줄여 $V = \left(-\frac14, \frac54\right)$로 잡으면 $f_1(V) = \left(-\frac{1}{12}, \frac{5}{12}\right)$, $f_2(V) = \left(\frac{7}{12}, \frac{13}{12}\right)$이고 조건이 성립합니다. 두 조각이 떨어져 있으므로 $V$를 끌개보다 조금 크게 잡을 여유가 있습니다. (6)의 증명이 이렇게 $V$를 만듭니다.
:::

:::check[(4)에서 유계라는 조건은 어디에 쓰이는가?]
$V$의 지름 $b$가 $q$의 식에 들어갑니다. 유계가 아닌 $V$를 허락하면 무슨 일이 생길까요?

---

$b$가 정해지지 않으므로 $f_u(\overline{V})$가 $x$ 가까이에 있다고 말할 수 없고, 개수를 부피로 누르지 못합니다. $\overline{V}$가 콤팩트라는 것도 쓸 수 없어서 (2)의 $K \subseteq \overline{V}$를 끌개의 정리에서 바로 얻지 못합니다.
:::
