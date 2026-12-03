---
title: 영집합과 부피가 0 인 집합
title_en: Null Sets and Sets of Content Zero
aliases: [부피가 0 이면 영집합, 콤팩트 영집합, 비퇴화 상자는 영집합이 아니다, null sets and content zero, compact null set has content zero]
kind: theorem
field: real-analysis
msc: ["28A75", "26B15"]
level: undergrad
summary: "ℝⁿ 의 부분집합이 부피가 0 이면 ℝⁿ 의 영집합이고, 그 상자 덮개열을 균등 분할의 작은 상자로 식으로 정할 수 있다. 콤팩트 부분집합은 영집합인 것과 부피가 0 인 것이 같은 말이다. 비퇴화 닫힌 상자는 영집합이 아니므로 영집합은 비퇴화 닫힌 상자를 품지 않고 내부가 공집합이며, ℝⁿ 자신은 영집합이 아니다."
requires: [set, subset, set-operations, function, finite-set, natural-numbers-are-infinite, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, rationals-are-dense, maximum-of-finite-set, power-of-a-real-number, geometric-series, sum-over-a-finite-set, real-function-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, topology-examples, closed-set, interior-and-closure, compact-space, closed-box-in-rn, partition-of-a-box, subboxes-and-covering-boxes, set-of-content-zero, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, null-set-in-rn]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.3.2 소절, Example 10.3.6 (p.111–112), Proposition 10.3.7 과 그 증명 (p.112); 10.3.4 소절, Exercise 10.3.4, Exercise 10.3.5 (p.115); 10.5.1 소절, Proposition 10.5.3 (p.124)"
    checked: original
    note: "출처 Proposition 10.3.7(p.112)은 'Suppose E ⊂ ℝⁿ is a compact set of measure zero. Then for every ε > 0, there exist finitely many open rectangles R_1, R_2, …, R_k such that E ⊂ R_1 ∪ R_2 ∪ ⋯ ∪ R_k and Σ V(R_j) < ε' 이고, 증명은 열린 직사각형의 열로 덮은 뒤 'By compactness, there are finitely many of these rectangles that still contain E' 에서 'there is some k such that E ⊂ R_1 ∪ R_2 ∪ ⋯ ∪ R_k' 로 넘어간다. 이 항목의 (2)는 같은 결론을 닫힌 상자의 유한족으로 진술하고, 유한 부분덮개에서 번호 K 로 가는 단계를 집합족 𝒦 와 compact-space (1)의 (i)로 한다. 출처는 '부피가 0 인 집합'(content zero)이라는 이름을 쓰지 않는다(책 전체에서 'content' 는 목차의 'Contents' 2건뿐이고 'zero content', 'Jordan content', 'volume zero' 는 0건). 출처 Proposition 10.5.3(p.124)의 'If S ⊂ ℝⁿ is Jordan measurable, then V(S) = m*(S)' 는 V(S) = 0 인 경우에 (1)과 같은 결론을 준다. 출처의 정의(ε 마다 열린 직사각형의 열)에서는 유한 개의 직사각형 덮개가 그대로 그 열이 되지만, 이 항목의 영집합은 ε 마다의 덮개가 아니라 하나의 상자 덮개열로 정의하므로 (1)은 그 덮개열을 균등 분할의 작은 상자로 만든다. (3)의 첫 문장은 출처 Example 10.3.6(p.111–112, m*([a, b]) = b − a, 1차원)과 Exercise 10.3.4(p.115, 'm*(R) = V(R)' 을 보여라)의 한 방향에 해당하는 사실이다. 반례 '한 성분이 유리수인 단위 상자의 점'의 집합은 출처 Exercise 10.3.5(p.115, 폐포가 ℝⁿ 인 영집합의 예를 들어라)와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Lebl II 의 content zero 이름 검색, ⇐ 증명의 ρ 상수와 덮는 상자 (4)(iii) 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$, $x_k$, 닫힌 상자, 비퇴화, 퇴화, 부피 $\operatorname{vol}$은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이고, $m$등분 균등 분할과 작은 상자는 [[partition-of-a-box|상자의 분할]]의 것이다. 유한 상자 덮개, 부피가 $0$인 집합, $\sigma(\mathbf{P}, E)$는 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, $\mathbb{R}^n$의 영집합, 상자 덮개열과 그 총부피, 그리고 $\theta_m$, $C_l$은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 주고, 콤팩트 부분집합은 [[compact-space]]의 것이며, 내부 $\operatorname{Int}$와 폐포는 [[interior-and-closure]]의 것이다.

다음이 성립한다. 아래에서 $E$는 $\mathbb{R}^n$의 부분집합이다.

1. (부피가 $0$이면 영집합) $E$가 부피가 $0$이면 $E$는 $\mathbb{R}^n$의 영집합이다. 더 자세히, 다음과 같이 $E$만으로 정해지는 총부피 $1$ 이하의 $E$의 상자 덮개열이 있다.
   - (i) $E$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r$인 자연수 $r$이 있다. 그런 $r$ 가운데 가장 작은 것을 $r_0$이라 하고, 모든 자리의 값이 $-r_0$인 점과 $r_0$인 점이 정하는 닫힌 상자를 $Q$라 하면 $Q$는 비퇴화이고 $E \subseteq Q$이다.
   - (ii) 자연수 $m$마다 $Q$의 $m$등분 균등 분할을 $\mathbf{P}_m$이라 하자. 자연수 $p$마다 $\sigma(\mathbf{P}_m, E) < (1/2)^p$인 자연수 $m$이 있고, 그 가운데 가장 작은 것을 $m_p$라 한다.
   - (iii) $\mathbf{Q}_p = \mathbf{P}_{m_p}$의 작은 상자를 $R^{[p]}_\alpha$로 쓰고 $\Gamma_p = \{\alpha \in \Lambda(\mathbf{Q}_p) : R^{[p]}_\alpha \cap E \ne \emptyset\}$로 두면, $R = Q$, $(m_p)$, $(\Gamma_p)$로 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (6)의 (ii)에서 정한 닫힌 상자열 $(C_l)$은 총부피가 $1$ 이하인 $E$의 상자 덮개열이다.
2. (콤팩트 영집합) $E$가 $\mathbb{R}^n$의 콤팩트 부분집합이고 $\mathbb{R}^n$의 영집합이면 $E$는 부피가 $0$이다. 더 자세히, $(B_j)$가 총부피가 $\varepsilon/2$보다 작은 $E$의 상자 덮개열이고($\varepsilon$은 양수) $(C_j)$가 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (1)의 (ii)에서 $(B_j)$로 정한 닫힌 상자열이면, $0$ 이상인 정수 $K$가 있어 $E \subseteq \bigcup_{j=1}^{K} \operatorname{Int} C_j$이고, $\{1, \dots, K\}$를 첨수로 하는 유한족 $(C_j)$는 부피의 합이 $\varepsilon$보다 작은 $E$의 유한 상자 덮개이다. 따라서 $E$가 $\mathbb{R}^n$의 콤팩트 부분집합이면, $E$가 $\mathbb{R}^n$의 영집합인 것은 정확히 $E$가 부피가 $0$일 때이다.
3. (비퇴화 상자는 영집합이 아니다) 비퇴화 닫힌 상자는 $\mathbb{R}^n$의 영집합이 아니다. 따라서
   - (i) 닫힌 상자 $B$가 $\mathbb{R}^n$의 영집합인 것은 정확히 $B$가 퇴화일 때, 곧 $\operatorname{vol}(B) = 0$일 때이다.
   - (ii) $E$가 $\mathbb{R}^n$의 영집합이면 $E$는 비퇴화 닫힌 상자를 부분집합으로 갖지 않고, $\operatorname{Int} E = \emptyset$이다.
   - (iii) $\mathbb{R}^n$은 $\mathbb{R}^n$의 영집합이 아니다.
:::

:::english
$n$ is a natural number. $\mathbb{R}^n$, $x_k$, closed boxes, nondegenerate and degenerate boxes and the volume $\operatorname{vol}$ are as in the entry on closed boxes in $\mathbb{R}^n$; uniform partitions into $m$ parts and subboxes are as in the entry on partitions of a box. Finite box covers, sets of content zero and $\sigma(\mathbf{P}, E)$ are as in the entry on sets of content zero, and null sets in $\mathbb{R}^n$, box cover sequences with their total volume, and $\theta_m$, $C_l$ are as in the entry on null sets in $\mathbb{R}^n$. $\mathbb{R}^n$ carries the euclidean metric and its metric topology; compact subsets are as in the entry on compact spaces, and the interior $\operatorname{Int}$ and closure are as in the entry on interior and closure.

The following hold. Below, $E$ is a subset of $\mathbb{R}^n$.

1. (Content zero implies null) If $E$ has content zero, then $E$ is a null set in $\mathbb{R}^n$. More precisely, there is a box cover sequence of $E$ with total volume at most $1$, determined by $E$ alone, as follows.
   - (i) There is a natural number $r$ with $|x_k| \le r$ for every point $x$ of $E$ and every $k$. Let $r_0$ be the least such $r$, and let $Q$ be the closed box determined by the point all of whose values are $-r_0$ and the point all of whose values are $r_0$; then $Q$ is nondegenerate and $E \subseteq Q$.
   - (ii) For each natural number $m$ let $\mathbf{P}_m$ be the uniform partition of $Q$ into $m$ parts. For each natural number $p$ there is a natural number $m$ with $\sigma(\mathbf{P}_m, E) < (1/2)^p$; let $m_p$ be the least one.
   - (iii) Write $R^{[p]}_\alpha$ for the subboxes of $\mathbf{Q}_p = \mathbf{P}_{m_p}$ and put $\Gamma_p = \{\alpha \in \Lambda(\mathbf{Q}_p) : R^{[p]}_\alpha \cap E \ne \emptyset\}$. Then the sequence of closed boxes $(C_l)$ defined in (6)(ii) of the entry on null sets in $\mathbb{R}^n$ from $R = Q$, $(m_p)$ and $(\Gamma_p)$ is a box cover sequence of $E$ with total volume at most $1$.
2. (Compact null sets) If $E$ is a compact subset of $\mathbb{R}^n$ and a null set in $\mathbb{R}^n$, then $E$ has content zero. More precisely, if $(B_j)$ is a box cover sequence of $E$ with total volume less than $\varepsilon/2$ ($\varepsilon$ positive) and $(C_j)$ is the sequence of closed boxes defined from $(B_j)$ in (1)(ii) of the entry on null sets in $\mathbb{R}^n$, then there is an integer $K \ge 0$ with $E \subseteq \bigcup_{j=1}^{K} \operatorname{Int} C_j$, and the finite family $(C_j)$ indexed by $\{1, \dots, K\}$ is a finite box cover of $E$ whose volumes sum to less than $\varepsilon$. Hence, if $E$ is a compact subset of $\mathbb{R}^n$, then $E$ is a null set in $\mathbb{R}^n$ exactly when $E$ has content zero.
3. (Nondegenerate boxes are not null) A nondegenerate closed box is not a null set in $\mathbb{R}^n$. Hence
   - (i) a closed box $B$ is a null set in $\mathbb{R}^n$ exactly when $B$ is degenerate, that is, when $\operatorname{vol}(B) = 0$;
   - (ii) if $E$ is a null set in $\mathbb{R}^n$, then $E$ has no nondegenerate closed box as a subset, and $\operatorname{Int} E = \emptyset$;
   - (iii) $\mathbb{R}^n$ is not a null set in $\mathbb{R}^n$.
:::

## 직관

부피가 $0$인 집합은 "유한 개의 상자로 부피를 얼마든지 작게 덮을 수 있는 집합"이고, 영집합은 "끝없는 상자의 열로 그렇게 할 수 있는 집합"입니다. 유한 개로 되면 끝없는 열로도 되리라는 것은 짐작이 가지만, $\varepsilon = 1/2, 1/4, 1/8, \dots$마다 덮개를 하나씩 마련해 이어 붙이려면 덮개를 어떻게 마련하는지가 정해져 있어야 합니다. (1)은 그것을 정해 줍니다. $E$를 품는 상자 $Q$를 가장 작은 자연수 $r_0$으로 정하고, $Q$를 $m$등분했을 때 $E$와 만나는 작은 상자들의 부피 합이 $(1/2)^p$보다 작아지는 가장 작은 $m$을 고르면, 덮개가 $E$만으로 정해집니다.

거꾸로는 콤팩트성이 끝없는 열을 유한 개로 줄여 줍니다((2)). 상자를 조금 넓혀 그 내부로 $E$를 덮으면 열린집합의 덮개가 되고, 콤팩트 집합은 그 가운데 유한 개로 덮입니다. 콤팩트가 아니면 이것이 성립하지 않습니다. 아래 반례가 그 예입니다.

(3)은 영집합이 "작은" 집합이라는 것을 확인해 줍니다. 비퇴화 상자는 콤팩트이므로, 영집합이라면 (2)에 의해 부피가 $0$이어야 하는데 그렇지 않습니다.

## 증명

:::idea
(1)은 [[set-of-content-zero|부피가 0 인 집합]]의 (4)의 균등 분할 판정과 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (6)으로 덮개열을 만든다. (2)는 덮개를 넓혀 열린 상자로 덮고, "앞의 $K$개의 내부로 덮이는 집합"의 족이 두 집합의 합집합에 닫혀 있다는 것과 콤팩트성으로 $K$를 얻는다. (3)은 (2)와 [[set-of-content-zero|부피가 0 인 집합]]의 (5)이다.
:::

:::proof
"상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]], "부피 0 ($n$)"은 [[set-of-content-zero]], "영집합 ($n$)"은 [[null-set-in-rn]], "합 항목 ($n$)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 번호이다. 등비급수 $\sum_{p=1}^{\infty} (1/2)^p$의 합은 영집합 항목의 증명 머리에서 본 것처럼 $1$이다.

**1의 증명.** (i) 부피 0 (3)의 (i)에 의해 $E$의 모든 점 $x$와 모든 $k$에서 $|x_k| \le r'$인 양의 실수 $r'$이 있고, [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $r' < r$인 자연수 $r$이 있으므로 조건을 만족하는 자연수가 있다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 가장 작은 $r_0$이 하나로 정해진다. $1 \le r_0$이므로 $-r_0 < r_0$이고 상자 (6)에 의해 $Q$는 비퇴화이며, $Q$는 모든 $k$에서 $-r_0 \le x_k \le r_0$인 점 $x$ 전체이므로([[absolute-value]]의 (8)) $E \subseteq Q$이다.

(ii) $E$는 부피가 $0$이고 $E \subseteq Q$이므로 부피 0 (4)의 (i)에서 (iii)으로 가는 방향을 $\varepsilon = (1/2)^p$에 쓰면, 자연수 $N$이 있어 $N \le m$인 모든 $m$에서 $\sigma(\mathbf{P}_m, E) < (1/2)^p$이다. 특히 $m = N$이 조건을 만족하므로, 정렬 원리의 (2)에 의해 가장 작은 $m_p$가 하나로 정해진다. 따라서 자연수 $p$마다 $m_p$가 식으로 정해진다.

(iii) $\Gamma_p$는 $\Lambda(\mathbf{Q}_p)$의 부분집합이고 $Q$, $E$, $m_p$로 정해진다. 따라서 영집합 (6)의 (ii)가 쓰이고, 그 등식과 $\sigma$의 정의에 의해
$$
\begin{aligned}
\sum_{l=1}^{\infty} \operatorname{vol}(C_l) &= \sum_{p=1}^{\infty} \sigma(\mathbf{Q}_p, E) \\
&\le \sum_{p=1}^{\infty} \left(\frac{1}{2}\right)^p = 1
\end{aligned}
$$
이다(합 항목의 (5)). $x \in E$와 자연수 $M$이 주어지면 $p = M$으로 둔다. 분할 (3)에 의해 $x \in R^{[p]}_\alpha$인 $\alpha \in \Lambda(\mathbf{Q}_p)$가 있고, 그 작은 상자는 $x$를 품으므로 $E$와 만나 $\alpha \in \Gamma_p$이다. 그래서 $x$는 영집합 (6)의 (iii)의 조건을 만족하고, 영집합 (6)의 (iv)에 의해 $(C_l)$은 $E$의 상자 덮개열이다.

**2의 증명.** 영집합 (1)의 (ii)에 의해 모든 $j$에서 $C_j$는 비퇴화 닫힌 상자이고, $E \subseteq \bigcup_{j=1}^{\infty} \operatorname{Int} C_j$이며, 모든 자연수 $K$에서 $\sum_{j=1}^{K} \operatorname{vol}(C_j) < \varepsilon$이다. 상자 (5)에 의해 $\operatorname{Int} C_j$는 $\mathbb{R}^n$에서 열린집합이고, [[topology-examples]]의 (4)에 의해 거리위상의 열린집합이다.

$\mathbb{R}^n$의 부분집합 $T$ 가운데 "$T \subseteq \bigcup_{j=1}^{K} \operatorname{Int} C_j$인 $0$ 이상의 정수 $K$가 있다"를 만족하는 것 전체의 집합족을 $\mathcal{K}$라 하자. 여기서 $K = 0$이면 합집합은 $\emptyset$이다([[sequence-of-sets|집합열]]의 (3)).
- $\emptyset \in \mathcal{K}$이다($K = 0$).
- $T$, $T' \in \mathcal{K}$이고 $K$, $K'$이 각각의 정수이면, $K$와 $K'$ 가운데 작지 않은 것을 $K''$라 하면 집합열 (2)에 의해 $T \cup T' \subseteq \bigcup_{j=1}^{K''} \operatorname{Int} C_j$이므로 $T \cup T' \in \mathcal{K}$이다.
- $\mathcal{K}$의 원소의 부분집합은 $\mathcal{K}$의 원소이다.
- 모든 $j$에서 $\operatorname{Int} C_j \in \mathcal{K}$이다($K = j$, 집합열 (2)).

$\mathcal{V} = \{\operatorname{Int} C_j : j \in \mathbb{N}\}$은 열린집합들의 집합족이고 $E \subseteq \bigcup \mathcal{V}$이다. $E$가 콤팩트 부분집합이므로 [[compact-space]]의 (3)에 의해 $E \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다. $\mathcal{F} \subseteq \mathcal{V} \subseteq \mathcal{K}$이므로 [[compact-space]]의 (1)의 (i)에 의해 $\bigcup \mathcal{F} \in \mathcal{K}$이고, 따라서 $E \in \mathcal{K}$이다. 곧 $E \subseteq \bigcup_{j=1}^{K} \operatorname{Int} C_j$인 $0$ 이상의 정수 $K$가 있다.

[[interior-and-closure]]의 (1)에 의해 $\operatorname{Int} C_j \subseteq C_j$이므로 $\{1, \dots, K\}$를 첨수로 하는 유한족 $(C_j)$는 $E$의 유한 상자 덮개이다. 그 부피의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 $\sum_{j=1}^{K} \operatorname{vol}(C_j)$이고, $K = 0$이면 $0$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (ii)). 어느 경우나 $\varepsilon$보다 작다.

마지막 문장: $E$가 영집합이고 $\varepsilon$이 양수이면, $E$의 상자 덮개열에 영집합 (1)의 (i)을 $\varepsilon/2$에 써서 총부피가 $\varepsilon/2$보다 작은 상자 덮개열을 얻고, 위의 결론을 쓴다. 그래서 모든 양수 $\varepsilon$에 대하여 부피의 합이 $\varepsilon$보다 작은 유한 상자 덮개가 있고, $E$는 부피가 $0$이다. 거꾸로 부피가 $0$이면 (1)에 의해 영집합이다.

**3의 증명.** 비퇴화 닫힌 상자 $B$가 영집합이라 하자. 상자 (3)에 의해 $B$는 $\mathbb{R}^n$의 콤팩트 부분집합이므로 (2)에 의해 부피가 $0$이고, $B \subseteq B$이므로 부피 0 (5)에 어긋난다.

(i) 퇴화 닫힌 상자 $B$는 부피 0 (1)의 (iv)에 의해 부피가 $0$이고 (1)에 의해 영집합이다. 비퇴화이면 위에서 영집합이 아니다. 상자 (2)의 (ii)에 의해 퇴화인 것은 정확히 $\operatorname{vol}(B) = 0$일 때이다.

(ii) 비퇴화 닫힌 상자 $C$가 $C \subseteq E$이면 영집합 (2)에 의해 $C$가 영집합이므로 첫 문장에 어긋난다. $x \in \operatorname{Int} E$라 하면, 부피 0 (5)의 증명의 둘째 문단과 같이 $C \subseteq \operatorname{Int} E \subseteq E$인 비퇴화 닫힌 상자 $C$가 있다: [[interior-and-closure]]의 (1)과 [[topology-examples]]의 (4)에 의해 $\operatorname{Int} E$는 거리공간의 열린집합이므로 $B(x, \rho) \subseteq \operatorname{Int} E$인 양수 $\rho$가 있고([[open-set-in-metric-space]]의 정의), $s = \rho/(2n)$이면 $k$에서의 값이 $x_k - s$인 점과 $x_k + s$인 점이 정하는 닫힌 상자 $C$의 점 $y$는 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (iii)에 의해 $\lVert y - x \rVert \le ns < \rho$를 만족한다. 이것은 앞 문장에 어긋나므로 $\operatorname{Int} E = \emptyset$이다.

(iii) 모든 자리의 값이 $0$인 점과 $1$인 점이 정하는 닫힌 상자는 비퇴화이고 $\mathbb{R}^n$의 부분집합이므로 (ii)에 의해 $\mathbb{R}^n$은 영집합이 아니다.
:::

## 예시와 반례

:::counterexample[한 성분이 유리수인 단위 상자의 점]
모든 자리의 값이 $0$인 점과 $1$인 점이 정하는 닫힌 상자를 $R_0$이라 하고
$$
E = \{x \in R_0 : x_1 \text{은 유리수}\}
$$
라 합시다. $E$는 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (3)의 (iii)의 집합 $\{x \in \mathbb{R}^n : x_1 \text{은 유리수}\}$의 부분집합이므로, 그 항목의 (2)에 의해 $\mathbb{R}^n$의 영집합입니다.

그런데 $E$는 부피가 $0$이 아닙니다. $y \in R_0$이고 $\rho$가 양수라 합시다. $t$를 $\rho$와 $1$ 가운데 작은 것의 절반이라 하면, $y_1 \le 1/2$일 때는 $y_1 < q < y_1 + t$인 유리수 $q$가, $y_1 > 1/2$일 때는 $y_1 - t < q < y_1$인 유리수 $q$가 있습니다([[rationals-are-dense]]의 (2)). 어느 쪽이든 $0 \le q \le 1$입니다. 첫째 성분이 $q$이고 나머지 성분이 $y$와 같은 점 $z$는 $E$의 원소이고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (ii)에 의해 $\lVert z - y \rVert \le |q - y_1| < \rho$입니다. 그래서 $y$를 중심으로 하는 모든 열린 공이 $E$와 만나고, [[set-of-content-zero|부피가 0 인 집합]]의 반례 '0 과 1 사이의 유리수 점'과 같은 논법으로 $R_0$은 $E$의 폐포에 포함됩니다. $E$가 부피가 $0$이라면 그 항목의 (3)의 (ii)에 의해 폐포도 부피가 $0$이고, 그 부분집합인 비퇴화 닫힌 상자 $R_0$도 부피가 $0$이어서 그 항목의 (5)에 어긋납니다.

따라서 (2)의 "콤팩트" 가정은 빠질 수 없습니다. $E$는 영집합이지만 부피가 $0$이 아니고, $E$는 닫힌집합이 아니므로 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[(1)의 $r_0$을 "가장 작은 자연수"가 아니라 "그런 자연수 하나"로 두면 무엇이 달라지는가?]
결론은 그대로이지만, 덮개열이 $E$만으로 정해진다는 말이 성립하지 않습니다. 조건을 만족하는 자연수는 하나가 아니라 끝없이 많으므로(하나가 조건을 만족하면 그보다 큰 것도 만족합니다), "하나"로는 어느 것인지 정해지지 않습니다. $m_p$도 같습니다. 가장 작은 것을 잡으면 정렬 원리가 하나로 정해 줍니다.
:::

:::check[$E = \emptyset$이면 (1)의 덮개열은 무엇인가?]
$\emptyset$의 모든 점에 대한 조건은 비어 있으므로 $r_0 = 1$이고 $Q$는 모든 자리의 값이 $-1$인 점과 $1$인 점이 정하는 상자입니다. $\sigma(\mathbf{P}_m, \emptyset)$는 빈 합 $0$이므로 모든 $p$에서 $m_p = 1$이고, $\Gamma_p = \emptyset$입니다. 그래서 모든 $C_l$은 한 점 $\{(-1, \dots, -1)\}$인 퇴화 상자이고 총부피는 $0$입니다.
:::
