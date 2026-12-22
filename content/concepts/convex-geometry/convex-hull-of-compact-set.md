---
title: 콤팩트 집합과 열린집합의 볼록 껍질
title_en: Convex Hulls of Compact and Open Sets
aliases: [콤팩트 집합의 볼록 껍질, 닫힌집합의 볼록 껍질, convex hull of a compact set]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 콤팩트 집합의 볼록 껍질은 콤팩트이고, 유계인 집합의 볼록 껍질은 유계이며, 열린집합의 볼록 껍질은 열려 있다. 그러나 닫힌집합의 볼록 껍질은 닫혀 있지 않을 수 있다. 콤팩트의 경우는 카라테오도리의 정리로 점의 개수를 n + 1 이하로 묶고, 점을 하나씩 더해 가는 귀납으로 증명한다.
requires: [set, subset, function, image-and-preimage, finite-set, image-of-finite-set, adding-or-removing-an-element, mathematical-induction, order-properties-of-reals, maximum-of-finite-set, absolute-value, square-root-exists, finite-preimages-lemma, real-function-space, standard-basis, sum-over-a-finite-set-in-an-abelian-group, vector-space-over-a-field, open-ball, open-set-in-metric-space, metric-space-examples, topology-examples, euclidean-metric-on-rn, open-and-closed-sets-of-reals, closed-set, continuity-criteria, composition-of-continuous-maps, product-topology, maps-into-a-product, max-metric-and-product-topology, continuity-of-maps-into-rn, compact-space, closed-interval-is-compact, product-of-compact-spaces, continuous-image-of-compact, compact-metric-closed-and-bounded, heine-borel-in-rn, convex-set, convex-hull-of-a-set, caratheodory-theorem-for-convex-hulls]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Corollary 3.2 뒤의 주의 문단, p.25; Lemma 3.11 의 증명, p.31"
    checked: original
    note: "출처는 닫힌집합의 볼록 껍질이 닫혀 있지 않을 수 있다고 하고 예는 '(Find a counter-example.)' 라는 말로 독자에게 맡긴다. 콤팩트 집합의 볼록 껍질이 콤팩트라는 것은 'it can be shown that' 이라고만 적고 증명하지 않는다. 이 항목은 콤팩트의 경우를 카라테오도리의 정리로 증명하고, 닫히지 않는 예를 (3)에 식으로 든다. Lemma 3.11 의 증명은 유한 개의 점의 볼록 껍질이 'obviously closed' 라고만 적는다. 유한집합은 콤팩트이므로 (1)이 그 경우를 포함한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$와 그 거리위상을 준다. 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이고, 닫힌 공 $C(p, r)$는 [[open-ball|열린 공]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이며, 열린집합과 닫힌집합은 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 것이다. 다음이 성립한다.

1. (콤팩트 집합) $K \subseteq \mathbb{R}^n$이 콤팩트이면 $\operatorname{conv} K$는 콤팩트이다.
2. (유계 집합) $p \in \mathbb{R}^n$, $r > 0$이고 $S \subseteq C(p, r)$이면 $\operatorname{conv} S \subseteq C(p, r)$이다. 따라서 $S \subseteq \mathbb{R}^n$이 유계이면 $\operatorname{conv} S$도 유계이다.
3. (닫힌집합의 볼록 껍질은 닫혀 있지 않을 수 있다) $\mathbb{R}^2$에서
   $$
   F = \Bigl\{x \in \mathbb{R}^2 : x_2 \ge \frac{1}{1 + x_1^2}\Bigr\}
   $$
   는 닫힌집합이지만 $\operatorname{conv} F = \{x \in \mathbb{R}^2 : x_2 > 0\}$이고, 이것은 닫힌집합이 아니다.
4. (열린집합) $U \subseteq \mathbb{R}^n$이 열린집합이면 $\operatorname{conv} U$는 열린집합이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric $d$ and its metric topology. The convex hull $\operatorname{conv} S$ is as in the entry on convex hulls of subsets, and the closed ball $C(p, r)$ is as in the entry on open balls. Compact subsets are as in the entry on compact spaces, bounded sets as in the entry on boundedness and compactness in metric spaces, and open and closed sets as in the entry on open and closed sets of metric spaces. The following hold.

1. (Compact sets) If $K \subseteq \mathbb{R}^n$ is compact, then $\operatorname{conv} K$ is compact.
2. (Bounded sets) If $p \in \mathbb{R}^n$, $r > 0$ and $S \subseteq C(p, r)$, then $\operatorname{conv} S \subseteq C(p, r)$. Hence, if $S \subseteq \mathbb{R}^n$ is bounded, then so is $\operatorname{conv} S$.
3. (The convex hull of a closed set may fail to be closed) In $\mathbb{R}^2$, the set
   $$
   F = \Bigl\{x \in \mathbb{R}^2 : x_2 \ge \frac{1}{1 + x_1^2}\Bigr\}
   $$
   is closed, but $\operatorname{conv} F = \{x \in \mathbb{R}^2 : x_2 > 0\}$, which is not closed.
4. (Open sets) If $U \subseteq \mathbb{R}^n$ is open, then $\operatorname{conv} U$ is open.
:::

## 직관

점이 유한 개이면 볼록 껍질이 콤팩트라는 것은 이미 압니다. 무게들의 집합이 콤팩트이고, 무게에서 무게중심으로 가는 함수가 연속이기 때문입니다. 무한집합 $K$에서는 한 점을 나타내는 데 점을 몇 개나 쓰는지가 문제입니다. 개수에 한계가 없으면 무게와 점을 함께 담을 콤팩트 집합 하나가 바로 보이지 않습니다. 카라테오도리의 정리가 바로 이 한계를 줍니다. $n + 1$개 이하면 충분하므로, 점 하나에서 시작해 점을 하나씩 더하는 일을 $n$번만 하면 볼록 껍질이 다 채워지고, 한 번 더할 때마다 콤팩트성이 보존됩니다.

(3)의 $F$는 $x_1$축에 한없이 가까워지는 언덕 $x_2 = (1 + x_1^2)^{-1}$의 위쪽입니다. 언덕은 축에 닿지 않지만, 아주 먼 왼쪽과 아주 먼 오른쪽의 낮은 점을 이으면 그 선분은 축 바로 위를 지납니다. 그래서 볼록 껍질은 축 위쪽의 모든 점을 얻지만 축 위의 점은 하나도 얻지 못합니다. (1)에서는 $K$가 유계이므로 이렇게 한없이 먼 점들을 이을 수 없습니다.

(4)에서는 점들을 조금씩 함께 움직입니다. $x$가 $U$의 점 몇 개의 무게중심이면, 그 점들을 모두 같은 만큼 옮기면 무게중심도 그만큼 옮겨집니다. 점이 유한 개이므로 모두가 $U$를 벗어나지 않는 공통의 작은 거리가 있습니다.

## 증명

:::idea
(1)은 원소가 $k$개 이하인 유한집합으로 얻는 점의 집합 $H_k$를 두고, $H_{k+1}$이 콤팩트 집합 $[0, 1] \times (H_k \times K)$의 연속 상임을 보여 귀납한다. $H_{n+1} = \operatorname{conv} K$가 카라테오도리의 정리이다. (2)는 닫힌 공이 볼록이라는 것이고, (3)은 직접 계산이며, (4)는 유한 개의 반지름의 최솟값을 쓴다.
:::

:::hint
(1)에서 $H_{k+1}$의 점 $z$가 원소가 둘 이상인 $A$의 볼록 결합이면, $A$의 한 점 $y$를 떼어 내 $z = (1 - t)x + ty$로 쓸 수 있습니다. 여기서 $x$는 나머지 점들의 볼록 결합이므로 $H_k$에 듭니다.
:::

:::hint
(3)에서 $x_2 > 0$인 점 $x$가 주어지면, 충분히 큰 $R$에 대하여 $(-R, x_2)$와 $(R, x_2)$가 $F$에 들고 $x$가 그 둘을 잇는 선분 위에 있도록 $R$을 식으로 정해 봅니다.
:::

:::proof
**(1)의 증명.** $K = \emptyset$이면 $\operatorname{conv} K = \emptyset$이고 [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (i)에 의해 콤팩트이다. $K \ne \emptyset$이라 하자. 자연수 $k$마다 $H_k$를, 원소가 $k$개 이하이고 $x \in \operatorname{conv} A$인 공집합이 아닌 유한집합 $A \subseteq K$가 있는 점 $x \in \mathbb{R}^n$ 전체의 집합으로 정한다.

$\mathbb{R} \times (\mathbb{R}^n \times \mathbb{R}^n)$에 [[product-topology|곱위상]]을 두 번 주고 $\Phi(t, (x, y)) = (1 - t)x + ty$로 함수 $\Phi : \mathbb{R} \times (\mathbb{R}^n \times \mathbb{R}^n) \to \mathbb{R}^n$을 정한다. $\Phi$는 연속이다. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)을 두 번 쓰면 이 곱위상은 최대 거리로 만든 거리공간의 거리위상이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]을 쓸 수 있다. $(t, (x, y))$를 $t$, $x$, $y$로 보내는 함수는 사영들의 합성이므로 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)과 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. ℝᵐ 값 함수의 연속의 (2)에 의해 $1 - t = 1 + (-1)t$로 보내는 함수가 연속이고, (3)에 의해 $(1 - t)x$, $ty$와 그 합으로 보내는 함수가 연속이다.

모든 자연수 $k$에서
$$
H_{k+1} = \Phi\bigl([0, 1] \times (H_k \times K)\bigr)
$$
임을 보인다. $0 \le t \le 1$, $x \in H_k$, $y \in K$라 하자. $x \in \operatorname{conv} A$이고 원소가 $k$개 이하인 $A \subseteq K$를 잡으면, [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (5)에 의해 $(1 - t)x + ty \in \operatorname{conv}(A \cup \{y\})$이다. $y \in A$이면 $A \cup \{y\} = A$이고 $y \notin A$이면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해, $A \cup \{y\}$의 원소는 $k + 1$개 이하이다. 따라서 $\Phi(t, (x, y)) \in H_{k+1}$이다. 거꾸로 $z \in H_{k+1}$이라 하고, $z \in \operatorname{conv} A$이고 원소가 $k + 1$개 이하인 공집합이 아닌 $A \subseteq K$를 잡는다. $A$의 원소가 하나이고 $A = \{a\}$이면 $z = a$이고, $a \in H_k$, $a \in K$이므로 $z = \Phi(0, (a, a))$이다. $A$의 원소가 둘 이상이면 $y \in A$를 하나 잡고 $B = A - \{y\}$로 두자. $B$는 공집합이 아니고 원소가 $k$개 이하이므로 $\operatorname{conv} B \subseteq H_k$이다. 볼록 껍질의 (5)에 의해 $z = (1 - t)x + ty$인 $x \in \operatorname{conv} B$와 $0 \le t \le 1$이 있으므로 $z = \Phi(t, (x, y))$는 오른쪽에 든다.

이제 [[mathematical-induction|수학적 귀납법]]으로 모든 자연수 $k$에서 $H_k$가 콤팩트임을 보인다. 원소가 하나인 집합 $\{a\}$의 볼록 껍질은 $\{a\}$이므로 $H_1 = K$는 콤팩트이다. $H_k$가 콤팩트이면, [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]에 의해 $[0, 1]$이 콤팩트이므로 [[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (4)를 두 번 써서 $[0, 1] \times (H_k \times K)$는 콤팩트 부분집합이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $H_{k+1}$은 콤팩트이다.

끝으로 $H_{n+1} = \operatorname{conv} K$이다. $A \subseteq K$이면 볼록 껍질의 (2)의 (v)에 의해 $\operatorname{conv} A \subseteq \operatorname{conv} K$이므로 $H_{n+1} \subseteq \operatorname{conv} K$이고, 거꾸로 $\operatorname{conv} K$의 점은 [[caratheodory-theorem-for-convex-hulls|볼록 껍질의 카라테오도리 정리]]의 (2)에 의해 $H_{n+1}$에 든다. 따라서 $\operatorname{conv} K$는 콤팩트이다.

**(2)의 증명.** [[convex-set|볼록집합]]의 (3)에 의해 $C(p, r)$는 볼록이므로 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} S \subseteq C(p, r)$이다. $S$가 유계라 하자. $S = \emptyset$이면 $\operatorname{conv} S = \emptyset$은 유계이다. $S \ne \emptyset$이면 $S \subseteq B(p, r) \subseteq C(p, r)$인 $p$와 $r > 0$이 있으므로 $\operatorname{conv} S \subseteq C(p, r)$이고, 거리공간의 유계와 콤팩트의 (1)의 (iv)와 (i)에 의해 $\operatorname{conv} S$는 유계이다.

**(3)의 증명.** $1 + x_1^2 > 0$이므로 $x \in F$인 것은 정확히 $x_2(1 + x_1^2) \ge 1$일 때이다. $x$에서의 값이 $x_2(1 + x_1^2)$인 함수 $g : \mathbb{R}^2 \to \mathbb{R}$는 ℝᵐ 값 함수의 연속의 (4)의 (i)과 (2)에 의해 연속이고, $\{s \in \mathbb{R} : 1 \le s\}$는 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (2)에 의해 닫힌집합이다. 따라서 [[closed-set|위상공간의 닫힌집합]]의 (6)과 [[continuity-criteria|연속의 판정]]의 (1)에 의해 그 역상 $F$는 닫힌집합이다.

$P = \{x \in \mathbb{R}^2 : x_2 > 0\}$으로 두자. $x, y \in P$이고 $0 \le t \le 1$이면 $(1 - t)x + ty$의 둘째 성분 $(1 - t)x_2 + ty_2$는 $0$ 이상인 두 수의 합이고, $1 - t$와 $t$ 가운데 적어도 하나가 양수이므로 양수이다. 곧 $P$는 볼록이다. $x \in F$이면 $x_2 \ge (1 + x_1^2)^{-1} > 0$이므로 $F \subseteq P$이고, 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} F \subseteq P$이다. 거꾸로 $x \in P$라 하고 $R = |x_1| + 1 + x_2^{-1}$로 두자. $R > |x_1|$이고 $R \ge 1$이며 $R > x_2^{-1}$이다. $1 + R^2 > R^2 \ge R > x_2^{-1}$이므로 $(1 + R^2)^{-1} < x_2$이고, $(-R, x_2)$와 $(R, x_2)$는 $F$에 든다. $\lambda = (x_1 + R)(2R)^{-1}$로 두면 $-R < x_1 < R$이므로 $0 < \lambda < 1$이고
$$
\begin{aligned}
&(1 - \lambda)(-R, x_2) + \lambda(R, x_2) \\
&\quad = (-R + 2\lambda R,\ x_2) = x
\end{aligned}
$$
이다. 볼록 껍질의 (2)의 (i)에 의해 $\operatorname{conv} F$는 $F$를 품는 볼록집합이므로 $x \in \operatorname{conv} F$이다. 이로써 $\operatorname{conv} F = P$이다.

$P$는 닫힌집합이 아니다. $0_{\mathbb{R}^2} \notin P$이고, 모든 실수 $r > 0$에서 점 $(0, \tfrac{r}{2})$는 $P$의 점이면서 $0_{\mathbb{R}^2}$과의 거리가 $\tfrac{r}{2} < r$이므로 $B(0_{\mathbb{R}^2}, r) \cap P \ne \emptyset$이다. 거리공간의 열린집합과 닫힌집합의 (3)에 의해 $P$는 닫힌집합이 아니다.

**(4)의 증명.** $x \in \operatorname{conv} U$라 하고 $x = \sum_{a \in A} t(a)\,a$인 공집합이 아닌 유한집합 $A \subseteq U$와 $A$ 위의 볼록 계수 $t$를 잡는다. $a \in A$마다 $B(a, r) \subseteq U$인 실수 $r > 0$이 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 모든 $a \in A$에서 $\rho(a) > 0$이고 $B(a, \rho(a)) \subseteq U$인 함수 $\rho : A \to \mathbb{R}$가 있다. $\{\rho(a) : a \in A\}$는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이므로, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5에 의해 최솟값 $\delta$가 있고 $\delta > 0$이다.

$z \in B(x, \delta)$라 하고 $w = z - x$로 두자. $a \in A$마다 유클리드 거리의 (2)에 의해 $d(a, a + w) = d(0_{\mathbb{R}^n}, w) = d(x, z) < \delta \le \rho(a)$이므로 $a + w \in U$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (i)과 (6)의 (ii)에 의해([[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}^n$에 쓸 수 있다)
$$
\begin{aligned}
\sum_{a \in A} t(a)(a + w) &= x + \Bigl(\sum_{a \in A} t(a)\Bigr) w \\
&= x + w = z
\end{aligned}
$$
이다. $\operatorname{conv} U$는 볼록이고 모든 $a + w$를 원소로 가지므로 볼록 껍질의 (3)의 (iii)에 의해 $z \in \operatorname{conv} U$이다. 따라서 $B(x, \delta) \subseteq \operatorname{conv} U$이고, $\operatorname{conv} U$는 열린집합이다.
:::

## 예시와 반례

:::example[원의 볼록 껍질]
$\mathbb{R}^2$에서 $S = \{x : x_1^2 + x_2^2 = 1\}$의 볼록 껍질은 닫힌 원판 $C(0_{\mathbb{R}^2}, 1)$입니다. (2)에 의해 $\operatorname{conv} S$는 이 원판의 부분집합입니다. 거꾸로 $x_1^2 + x_2^2 \le 1$이면 $h = \sqrt{1 - x_1^2}$([[square-root-exists|제곱근의 존재]])에 대하여 $|x_2| \le h$이고 $(x_1, h)$, $(x_1, -h)$는 $S$의 점이므로, $x$는 그 두 점을 잇는 세로 선분 위에 있습니다. $S$는 콤팩트이고 볼록 껍질도 콤팩트여서 (1)과 맞습니다.
:::

:::counterexample[직선과 직선 밖의 한 점]
$\mathbb{R}^2$에서 $L = \{x : x_2 = 0\}$과 [[standard-basis|표준기저]]의 $e_2 = (0, 1)$에 대하여 $S = L \cup \{e_2\}$는 닫힌집합입니다. $L$은 볼록이므로 $\operatorname{conv} L = L$이고, [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (5)에 의해 $\operatorname{conv} S$는 $0 \le \lambda \le 1$과 실수 $s$에 대하여 $(1 - \lambda)(s, 0) + \lambda e_2 = ((1 - \lambda)s, \lambda)$의 꼴인 점 전체입니다. 따라서 $\operatorname{conv} S = \{x : 0 \le x_2 < 1\} \cup \{e_2\}$입니다. 점 $(1, 1)$은 이 집합에 들지 않지만 $0 < r$인 모든 $r$에서 $(1, 1)$과 거리가 $r$보다 작은 점 $(1, 1 - \varepsilon)$($0 < \varepsilon \le 1$, $\varepsilon < r$)이 이 집합에 들므로, $\operatorname{conv} S$는 닫혀 있지 않습니다.
:::

:::counterexample[유계이지만 닫혀 있지 않은 집합]
$n = 1$이고 $S = \{\tfrac{1}{k}e_1 : k \in \mathbb{N}\}$이면 $S$는 유계이고 (2)에 의해 볼록 껍질도 유계이지만, $\operatorname{conv} S = \{se_1 : 0 < s \le 1\}$은 닫혀 있지 않습니다. 오른쪽 집합은 $S$를 품는 볼록집합이고, $0 < s \le 1$이면 $\tfrac{1}{k} \le s$인 자연수 $k$를 잡아 $se_1$을 $\tfrac{1}{k}e_1$과 $e_1$을 잇는 선분 위에 놓을 수 있습니다. 이 예에서 $S$는 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[카라테오도리의 정리가 쓰인 자리]
(1)의 증명에서 카라테오도리의 정리를 쓰지 않으면 어디까지 말할 수 있고, 무엇이 남습니까?

---

모든 자연수 $k$에서 $H_k$가 콤팩트라는 것과 $\operatorname{conv} K$가 모든 $H_k$의 합집합이라는 것까지 말할 수 있습니다. 그러나 콤팩트 집합을 무한 개 합치면 콤팩트가 아닐 수 있으므로 결론이 나오지 않습니다. 카라테오도리의 정리는 $H_{n+1}$에서 이미 $\operatorname{conv} K$ 전체가 된다고 말해, 콤팩트 집합 하나로 끝나게 합니다.
:::

:::check[F 를 공으로 자른 집합]
(3)에서 $F$는 닫혀 있지만 유계가 아닙니다. $F$ 대신 $F \cap C(0_{\mathbb{R}^2}, 5)$의 볼록 껍질은 닫혀 있습니까?

---

닫혀 있습니다. 닫힌집합 두 개의 교집합은 닫혀 있고 $C(0_{\mathbb{R}^2}, 5)$의 부분집합이므로 유계이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트입니다. (1)에 의해 그 볼록 껍질은 콤팩트이고, 같은 정리에 의해 닫혀 있습니다.
:::
