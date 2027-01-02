---
title: 밀만의 역정리
title_en: Milman's Partial Converse to the Krein–Milman Theorem
aliases: [크레인–밀만 정리의 부분적 역, 극점을 포함하는 가장 작은 닫힌집합, 콤팩트 볼록집합들의 합집합의 볼록 껍질, Milman's theorem, partial converse of Krein–Milman]
kind: theorem
field: functional-analysis
msc: ["46A55", "52A07"]
level: grad
summary: 하우스도르프 국소볼록공간의 콤팩트 볼록집합이 부분집합의 볼록 껍질의 폐포이면, 극점은 모두 그 부분집합의 폐포에 든다. 여기에는 정렬이나 선택에 관한 가정이 없다. 크레인–밀만 정리와 합치면 극점의 폐포는 볼록집합을 되살리는 가장 작은 닫힌집합이다.
requires: [krein-milman-theorem, extreme-point, convex-set, convex-hull-of-a-set, locally-convex-topology, sublinear-functional-and-seminorm, compact-space, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, product-of-compact-spaces, product-topology, closed-interval-is-compact, choice-function, closure-by-neighborhoods, interior-and-closure, vector-space, hausdorff-space, lp-space-on-a-set, normed-space, well-ordered-set]
proof: full
sources:
  - ref: bachir-krein-milman-ky-fan
    loc: "1절 서론 (p.2)"
    checked: original
    note: "국소볼록공간에서 (2)의 진술이 증명 없이 있고 밀만의 정리라고 부른다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/Convex/KreinMilman.lean:95 (closure_convexHull_extremePoints)"
    checked: original
    note: "(3)에서 쓰는 크레인–밀만 정리의 형식 증명이다."
  - ref: bachir-daniilidis-trace-convexity
    loc: "Definition 22 다음의 단락 (p.16)"
    checked: original
    note: "국소볼록공간의 콤팩트 볼록집합에서 (2)의 진술이 증명 없이 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]], 국소볼록공간은 [[locally-convex-topology|반노름이 정하는 위상]], 정렬할 수 있다는 말은 [[well-ordered-set|정렬집합]]의 것이다. $V$는 스칼라가 $\mathbb{R}$인 국소볼록공간이고 하우스도르프라 하자. 다음이 성립한다.

1. (합집합의 볼록 껍질) $n \ge 0$이 정수이고 $K_1, \dots, K_n$이 $V$의 콤팩트 볼록집합이면 $\operatorname{conv}(K_1 \cup \dots \cup K_n)$은 콤팩트이다.
2. (**밀만의 역정리**) $K$가 $V$의 콤팩트 볼록집합이고 $S \subseteq K$라 하자. $K = \overline{\operatorname{conv} S}$이면 $\operatorname{ext} K \subseteq \overline{S}$이다.
3. (되살리는 집합의 판정) $V$의 위상이 정렬할 수 있는 선형범함수의 집합이 정하는 위상이고, $K$가 $V$의 콤팩트 볼록집합이며 $S \subseteq K$라 하자. $K = \overline{\operatorname{conv} S}$인 것은 정확히 $\operatorname{ext} K \subseteq \overline{S}$일 때이다. 따라서 $\overline{\operatorname{ext} K}$는 $K = \overline{\operatorname{conv} S}$인 닫힌집합 $S \subseteq K$ 가운데 포함 관계로 가장 작은 것이다.
:::

:::english
The convex hull $\operatorname{conv} S$, the set $\operatorname{ext} K$ of extreme points and locally convex spaces are as in their entries. Let $V$ be a Hausdorff locally convex space over $\mathbb{R}$. The following hold.

1. (Convex hulls of unions) If $n \ge 0$ is an integer and $K_1, \dots, K_n$ are compact convex subsets of $V$, then $\operatorname{conv}(K_1 \cup \dots \cup K_n)$ is compact.
2. (**Milman's partial converse**) Let $K$ be a compact convex subset of $V$ and $S \subseteq K$. If $K = \overline{\operatorname{conv} S}$, then $\operatorname{ext} K \subseteq \overline{S}$.
3. (Criterion for generating sets) Suppose that the topology of $V$ is defined by a well-orderable set of linear functionals. Let $K$ be a compact convex subset of $V$ and $S \subseteq K$. Then $K = \overline{\operatorname{conv} S}$ if and only if $\operatorname{ext} K \subseteq \overline{S}$. Hence $\overline{\operatorname{ext} K}$ is the smallest, under inclusion, of the closed sets $S \subseteq K$ with $K = \overline{\operatorname{conv} S}$.
:::

## 직관

크레인–밀만 정리는 극점이 재료로 충분하다고 말합니다. 이 정리는 극점이 꼭 필요한 재료라고 말합니다. 물감을 섞어 여러 색을 만든다고 합시다. 다른 두 색을 섞어서는 만들 수 없는 색이 있다면, 그 색은 처음부터 물감통에 있어야 합니다. 극점이 그런 색입니다.

유한 번만 섞는다면 이것은 극점의 정의에서 바로 나옵니다. 여기서는 극한도 허용하므로 결론도 조금 약해집니다. 극점이 재료 $S$ 안에 꼭 있지는 않아도 되고, $S$의 점으로 얼마든지 다가갈 수 있으면 됩니다.

증명은 $S$를 작은 볼록한 조각 유한 개로 덮습니다. 콤팩트한 조각이 유한 개이면 섞은 결과를 다 모아도 이미 닫혀 있으므로 극한이 새 점을 만들지 못합니다. 그러면 극점은 조각 가운데 하나에 들어 있어야 하고, 조각이 작으므로 $S$의 점과 가깝습니다.

## 증명

:::idea
$x \in \operatorname{ext} K$가 $\overline{S}$에 없다고 하고, $S$를 $x$를 피하는 유한 개의 콤팩트 볼록집합으로 덮는다. (1)에 의해 그 합집합의 볼록 껍질이 $K$ 전체이다.
:::

:::hint
$x$의 기본 근방 $U(x; F, \varepsilon)$이 $S$와 만나지 않는다. $s \in S$를 중심으로 반지름이 $\varepsilon/2$인 닫힌 볼록 근방에는 $x$가 들어갈 수 있는가?
:::

:::proof
**(1).** $K_i$ 가운데 공집합은 빼도 된다. 남은 것이 없으면 $\operatorname{conv} \emptyset = \emptyset$이다. $A$, $B$가 공집합이 아닌 콤팩트 볼록집합이면 볼록집합의 점들의 볼록 결합을 $A$의 점끼리, $B$의 점끼리 모아
$$
\begin{aligned}
&\operatorname{conv}(A \cup B) \\
&\quad = \{(1 - t)a + tb : \\
&\quad\qquad t \in [0, 1],\ a \in A,\ b \in B\}
\end{aligned}
$$
임을 안다. 오른쪽은 콤팩트인 $[0, 1] \times (A \times B)$([[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (4))의 연속 상이므로 콤팩트이다. 연속인 것은 반노름이 정하는 위상의 (1)의 (ii)이다. $\operatorname{conv}(K_1 \cup \dots \cup K_n)$은 $\operatorname{conv}(K_1 \cup \dots \cup K_{n-1})$과 $K_n$의 합집합의 볼록 껍질이므로 $n$에 대한 귀납법으로 콤팩트이다.

**(2).** $V$의 위상을 정하는 반노름의 집합을 $\mathcal{P}$라 하자. $x \in \operatorname{ext} K$이고 $x \notin \overline{S}$라 하자. 유한집합 $F \subseteq \mathcal{P}$와 $\varepsilon > 0$이 있어 $U(x; F, \varepsilon) \cap S = \emptyset$이다. $\overline{S} \subseteq K$는 콤팩트 집합의 닫힌 부분집합이므로 콤팩트이고, $s \in S$에 대한 열린집합 $U(s; F, \varepsilon/2)$들은 $\overline{S}$를 덮는다. $\overline{S}$의 점의 모든 근방이 $S$와 만나기 때문이다. 따라서 그 가운데 유한 개가 $\overline{S}$를 덮고, 그 집합마다 중심을 하나씩 잡아([[choice-function|선택함수]]의 (5)) $s_1, \dots, s_m \in S$라 하자.
$$
\begin{aligned}
&K_i = \{y \in K : \\
&\quad \text{모든 } p \in F \text{에서 } p(y - s_i) \le \tfrac{\varepsilon}{2}\}
\end{aligned}
$$
는 $K$의 닫힌 볼록 부분집합이므로 콤팩트 볼록집합이고 $S \subseteq K_1 \cup \dots \cup K_m$이다. (1)에 의해 $\operatorname{conv}(K_1 \cup \dots \cup K_m)$은 콤팩트이므로 닫힌집합이고 $\operatorname{conv} S$를 포함한다. 따라서 $K = \operatorname{conv}(K_1 \cup \dots \cup K_m)$이다.

볼록집합의 극점의 (5)의 (i)에 의해 $x$는 어떤 $K_i$의 원소이다. 그러면 모든 $p \in F$에서 $p(s_i - x) \le \varepsilon/2 < \varepsilon$이므로 $s_i \in U(x; F, \varepsilon) \cap S$이다. 모순이다.

**(3).** (2)에 의해 한쪽이 성립한다. $\operatorname{ext} K \subseteq \overline{S}$라 하자. $\overline{\operatorname{conv} S}$는 닫힌 볼록집합이고 $\overline{S}$를 포함하므로 $\operatorname{conv}(\operatorname{ext} K)$를, 따라서 그 폐포를 포함한다. $V$가 하우스도르프이므로 위상을 정하는 범함수의 집합은 점을 가르고, [[krein-milman-theorem|크레인–밀만 정리]]의 (1)에 의해 그 폐포는 $K$이다. $K$는 닫힌 볼록집합이고 $S$를 포함하므로 $\overline{\operatorname{conv} S} \subseteq K$이다. 마지막 문장은 $S = \overline{\operatorname{ext} K} \subseteq K$가 조건을 만족하고, 조건을 만족하는 닫힌집합 $S$는 $\operatorname{ext} K$를, 따라서 $\overline{\operatorname{ext} K}$를 포함한다는 것이다.
:::

## 예시와 반례

:::example[극점이 재료에 없는 경우]
$K = [0, 1] \subseteq \mathbb{R}$이고 $S = (0, 1)$이면 $\overline{\operatorname{conv} S} = K$입니다. 극점 $0$과 $1$은 $S$에 없지만 $\overline{S}$에는 있습니다.
:::

:::example[극점 전체가 닫힌집합이 아닌 경우]
$\mathbb{R}^3$에서 중심이 $(0, 0, 0)$이고 반지름이 $1$인 $x_3 = 0$ 평면의 닫힌 원판과 두 점 $(1, 0, 1)$, $(1, 0, -1)$의 합집합의 볼록 껍질을 $K$라 합시다. 원의 점 가운데 $(1, 0, 0)$만은 두 점의 중점이므로 극점이 아니고, 원의 다른 점은 모두 극점입니다. $\operatorname{ext} K$는 닫힌집합이 아니고, $K$를 되살리는 가장 작은 닫힌집합은 $(1, 0, 0)$까지 포함합니다.
:::

:::counterexample[볼록집합이 콤팩트가 아닌 경우]
$\ell^2(\mathbb{N})$에 노름의 위상을 주고 $S = \{e_n : n \in \mathbb{N}\}$이라 합시다. $\overline{\operatorname{conv} S}$는 모든 $k$에서 $0 \le x(k)$이고 $\sum_k x(k) \le 1$인 $x$ 전체의 집합 $K$입니다. 예를 들어 $e_1, \dots, e_n$의 평균은 노름이 $1/\sqrt{n}$이므로 $0 \in K$입니다. 좌표가 모두 $0$ 이상이므로 $0$은 $K$의 극점입니다. 그러나 $S$는 닫힌집합이고 $0$을 원소로 갖지 않습니다. $K$는 노름의 위상에서 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[$S = \emptyset$이면 (2)는 무엇을 말하는가?]
$\overline{\operatorname{conv} \emptyset} = \emptyset$이므로 $K = \emptyset$이고 결론은 $\emptyset \subseteq \emptyset$입니다.
:::

:::check[(2)와 (3)의 가정은 무엇이 다른가?]
(2)에는 정렬에 관한 가정이 없습니다. 이미 있는 극점이 어디에 있는지만 말하기 때문입니다. (3)은 극점이 넉넉히 있다는 크레인–밀만 정리를 쓰므로 범함수의 집합을 정렬할 수 있다는 가정을 둡니다.
:::
