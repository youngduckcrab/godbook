---
title: 연결집합의 1차원 측도
title_en: Connected Sets and One-Dimensional Hausdorff Measure
aliases: [연결집합의 하우스도르프 차원, Hausdorff measure of connected sets, diameter bound for connected sets]
kind: theorem
field: measure-theory
msc: ["28A78", "54D05"]
level: undergrad
summary: "연결집합의 1차원 하우스도르프 측도는 그 안의 두 점의 거리 이상이다. 그래서 서로 다른 두 점을 가진 연결집합의 차원은 1 이상이고, 1차원 측도가 0 인 집합은 완전 비연결이다. 거꾸로 완전 비연결이면서 1차원 측도가 양수인 집합도 있다."
requires: [absolute-value, metric-space, metric-space-examples, compact-metric-closed-and-bounded, diameter, lipschitz-map, metric-subspace-topology, connected-space, continuous-image-of-connected, connected-subsets-of-reals, totally-disconnected-space, extended-nonnegative-reals, rationals-are-countable, hausdorff-measure, hausdorff-measure-of-unions, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "18절 (18.1)–(18.4), 19절 마지막 문단 (p.18), 24절 (24.1)–(24.4) (p.21–22)"
    checked: original
    note: "출처는 한 점까지의 거리 함수가 1-립시츠이고 연결집합의 상이 구간이라는 것에서 diam A ≤ H^1(A) 를 얻는다. (1)의 증명은 이것을 두 점마다 적은 것이다. (2)와 (3)은 (1)에서 바로 나오는 결론이다. 24절은 H^1 이 0 인 거리공간의 위상 차원이 0 이라는, (2)와 비슷한 결론을 같은 거리 함수로 얻는다. (4)는 [0, 1] - ℚ 를 예로 든다. 출처는 19절 끝(p.18)에서 르베그 측도가 양수인 Cantor set 이 직선에 있다고 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간은 [[metric-space]]의 것이고 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이며, 지름 $\operatorname{diam}$은 [[diameter]]의 것이다. 연결 부분집합(연결집합)은 [[connected-space|연결공간]]의 것이고 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이다. 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. 아래에서 $(X, d)$는 거리위상을 준 거리공간이고 $E \subseteq X$이며, $E$를 공간으로 볼 때는 부분공간 위상을 준다.

1. (연결집합의 측도와 거리) $E$가 $X$의 연결 부분집합이라 하자.
   - (i) $p, q \in E$이면 $d(p, q) \le \mathscr{H}^1(E)$이다.
   - (ii) $E$가 공집합이 아니고 유계이면 $\operatorname{diam} E \le \mathscr{H}^1(E)$이다. $E$가 유계가 아니면 $\mathscr{H}^1(E) = \infty$이다.
2. (측도가 $0$이면 완전 비연결) $\mathscr{H}^1(E) = 0$이면 $E$는 완전 비연결이다. 특히 $\dim_{\mathrm H} E < 1$이면 그렇다.
3. (연결집합의 차원) $E$가 연결 부분집합이고 서로 다른 두 점을 가지면 $1 \le \dim_{\mathrm H} E$이다.
4. (거꾸로는 성립하지 않는다) $\mathbb{R}$의 부분집합 $[0, 1] - \mathbb{Q}$는 완전 비연결이지만 $\mathscr{H}^1$의 값과 하우스도르프 차원이 모두 $1$이다.
:::

:::english
Metric spaces are as in the entry on metric spaces, bounded sets are as in the entry on boundedness and compactness in metric spaces, and the diameter $\operatorname{diam}$ is as in the entry on diameters. Connected subsets (connected sets) are as in the entry on connected spaces, and totally disconnected spaces are as in the entry on them. The Hausdorff measure $\mathscr{H}^s$ and the Hausdorff dimension $\dim_{\mathrm H}$ are as in their entries. Below, $(X, d)$ is a metric space with the metric topology, $E \subseteq X$, and $E$ carries the subspace topology when regarded as a space.

1. (Measure and distance in connected sets) Let $E$ be a connected subset of $X$.
   - (i) If $p, q \in E$, then $d(p, q) \le \mathscr{H}^1(E)$.
   - (ii) If $E$ is nonempty and bounded, then $\operatorname{diam} E \le \mathscr{H}^1(E)$. If $E$ is not bounded, then $\mathscr{H}^1(E) = \infty$.
2. (Measure $0$ implies totally disconnected) If $\mathscr{H}^1(E) = 0$, then $E$ is totally disconnected. In particular this holds if $\dim_{\mathrm H} E < 1$.
3. (Dimension of connected sets) If $E$ is a connected subset with two distinct points, then $1 \le \dim_{\mathrm H} E$.
4. (The converse fails) The subset $[0, 1] - \mathbb{Q}$ of $\mathbb{R}$ is totally disconnected, but its $\mathscr{H}^1$ and its Hausdorff dimension are both $1$.
:::

## 직관

연결된 집합을 따라 $p$에서 $q$로 가려면 $p$에서 잰 거리가 $0$에서 $d(p, q)$까지 모든 값을 거쳐야 합니다. 어떤 값을 건너뛰면 그 값보다 가까운 점들과 먼 점들로 집합이 갈라져 버립니다. 그래서 "$p$까지의 거리"라는 자를 대면 연결집합의 눈금은 길이 $d(p, q)$인 구간을 다 채웁니다. 이 자는 두 점 사이의 거리를 늘리지 않으므로 $1$차원 측도도 늘리지 않습니다. 눈금이 차지한 길이가 $d(p, q)$ 이상이니 원래 집합의 $1$차원 측도도 그 이상입니다.

구불구불한 집합일수록 $\mathscr{H}^1$은 두 점의 거리보다 훨씬 커질 수 있습니다. 정리는 아무리 아껴도 직선거리만큼은 든다는 것만 말합니다.

거꾸로 차원이 $1$보다 작은 집합에는 이어진 조각이 한 점짜리밖에 없습니다. 먼지 같은 집합이라는 뜻입니다. 그러나 먼지 같다고 해서 차원이 작은 것은 아닙니다. 무리수만 모은 집합은 조각조각 끊겨 있는데도 $1$차원 측도가 구간과 같습니다.

## 증명

:::idea
$r(x) = d(x, p)$는 거리를 늘리지 않으므로 $\mathscr{H}^1(r(E)) \le \mathscr{H}^1(E)$이고, 연결집합의 상 $r(E)$는 $0$과 $d(p, q)$ 사이를 모두 갖는다.
:::

:::hint
$[0, d(p, q)]$의 $\mathscr{H}^1$은 길이 $d(p, q)$이다.
:::

:::proof
**(1).** (i) $l = d(p, q)$로 둔다. $l = 0$이면 분명하다. $0 < l$이라 하고 $E$의 점 $x$에서 $r(x) = d(x, p)$로 정한 함수 $r : E \to \mathbb{R}$를 생각한다. [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (6)의 (iii)에 의해 모든 $x, y \in E$에서 $|r(x) - r(y)| \le d(x, y)$이고, 그 항목의 (3)에 의해 $r$는 부분공간 거리를 준 $E$에서 연속이다. 이 거리의 위상은 $E$의 부분공간 위상이다([[metric-subspace-topology|거리공간의 부분공간 위상]]의 (1)). $E$는 연결이므로 [[continuous-image-of-connected]]의 1에 의해 $r(E)$는 $\mathbb{R}$의 연결 부분집합이고, $r(p) = 0$과 $r(q) = l$을 원소로 갖는다. [[connected-subsets-of-reals]]의 1에 의해 $[0, l] \subseteq r(E)$이다. [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1), [[hausdorff-measure]]의 (3), [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (2)($L = 1$)에 의해
$$
\begin{aligned}
l &= \mathscr{H}^1([0, l]) \\
&\le \mathscr{H}^1(r(E)) \le \mathscr{H}^1(E)
\end{aligned}
$$
이다.

(ii) $\mathscr{H}^1(E) = \infty$이면 분명하다. $\mathscr{H}^1(E)$가 실수이면 (i)에 의해 이 수는 $E$의 두 점의 거리 전체의 집합의 상계이다. 따라서 [[diameter]]의 (1)과 (2)의 (iii)에 의해 $E$는 유계이고, 공집합이 아니면 $\operatorname{diam} E \le \mathscr{H}^1(E)$이다(공집합은 유계이다). 그러므로 $E$가 유계가 아니면 $\mathscr{H}^1(E) = \infty$이다.

**(2).** $A$를 $E$의 연결 부분집합이라 하고 $p, q \in A$라 하자. [[connected-space|연결공간]]의 (3)에 의해 $A$는 $X$의 연결 부분집합이므로 (1)에 의해 $d(p, q) \le \mathscr{H}^1(A) \le \mathscr{H}^1(E) = 0$이고 $p = q$이다. [[totally-disconnected-space|완전 비연결 공간]]의 (1)에 의해 $E$는 완전 비연결이다. $\dim_{\mathrm H} E < 1$이면 [[hausdorff-dimension]]의 (1)에 의해 $\mathscr{H}^1(E) = 0$이다.

**(3).** 서로 다른 두 점 $p, q \in E$에서 $0 < d(p, q) \le \mathscr{H}^1(E)$이므로 [[hausdorff-dimension]]의 (2)의 (iii)에 의해 $1 \le \dim_{\mathrm H} E$이다.

**(4).** $T = [0, 1] - \mathbb{Q}$로 둔다. $T \subseteq \mathbb{R} - \mathbb{Q}$이므로 [[totally-disconnected-space|완전 비연결 공간]]의 (5)와 (4)에 의해 완전 비연결이다. $\mathbb{Q} \cap [0, 1]$은 가산이므로([[rationals-are-countable|유리수의 가산성]]의 (5)와 (3)) [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (3)에 의해 $\mathscr{H}^1$이 $0$이고, 그 항목의 (1)에 의해 $\mathscr{H}^1(T) = \mathscr{H}^1([0, 1]) = 1$이다. [[hausdorff-dimension]]의 (2)의 (i)에 의해 $\dim_{\mathrm H} T = 1$이다.
:::

## 예시와 반례

:::example[ㄴ자 모양의 집합]
$\mathbb{R}^2$에서 $E = \{(t, 0) : 0 \le t \le 1\} \cup \{(0, t) : 0 \le t \le 1\}$은 원점을 함께 갖는 두 선분의 합집합이므로 연결집합이고 지름은 $\sqrt{2}$입니다. (1)은 $\sqrt{2} \le \mathscr{H}^1(E)$를 줍니다. 실제 값은 두 선분의 길이의 합 $2$입니다. 위쪽은 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (1)에서 나옵니다. 아래쪽은 $0 < \eta < 1$에 대하여 두 선분에서 $t < \eta$인 부분을 버리면 남은 두 조각이 $\eta$ 이상 떨어져 있어 그 항목의 (4)에 의해 측도의 합이 $2(1 - \eta)$이고, $\eta$는 얼마든지 작게 잡을 수 있기 때문입니다.
:::

:::example[등호가 성립하는 경우]
$E = [a, b] \subseteq \mathbb{R}$이면 $\operatorname{diam} E = b - a = \mathscr{H}^1(E)$이므로 (1)의 (ii)에서 등호가 성립합니다. 한 점 집합에서도 양쪽이 $0$입니다.
:::

:::counterexample[연결이라는 가정을 뺀 부등식]
(1)에서 연결을 빼면 거짓입니다. $E = \{0, 1\} \subseteq \mathbb{R}$는 두 점의 거리가 $1$이지만 가산이므로 $\mathscr{H}^1(E) = 0$입니다.
:::

## 확인 질문

:::check[차원이 $\frac12$인 집합이 $\mathbb{R}^2$의 선분을 포함할 수 있는가?]
없습니다. 서로 다른 두 점을 잇는 선분은 두 점을 가진 연결집합이므로 (3)에 의해 차원이 $1$ 이상이고, 포함하는 집합의 차원은 그 이상이어야 합니다([[hausdorff-dimension]]의 (3)의 (i)).
:::

:::check[$1 \le \dim_{\mathrm H} E$이면 $E$는 완전 비연결이 아니라고 할 수 있는가?]
없습니다. (4)의 $[0, 1] - \mathbb{Q}$가 차원이 $1$이면서 완전 비연결입니다. (2)는 차원이 $1$보다 작을 때에만 완전 비연결이라는 결론을 줍니다.
:::
