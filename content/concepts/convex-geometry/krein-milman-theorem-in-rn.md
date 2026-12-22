---
title: ℝⁿ 의 크레인–밀만 정리
title_en: Krein–Milman Theorem in ℝⁿ
aliases: [크레인-밀만 정리, 크레인 밀만 정리, Krein-Milman theorem, Minkowski-Carathéodory theorem]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 유클리드 공간의 콤팩트 볼록집합은 그 극점들의 볼록 껍질이다. 따라서 공집합이 아닌 콤팩트 볼록집합에는 극점이 있고, 각 점은 많아야 n + 1 개의 극점의 볼록 결합이다. 볼록집합의 차원에 대한 귀납으로 증명하고, 유계라는 가정과 닫혀 있다는 가정을 빼면 극점이 하나도 없을 수 있다는 것을 보인다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, strong-induction, order-properties-of-reals, subspace, dimension, standard-basis, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-complement, open-ball, euclidean-metric-on-rn, interior-and-closure, closure-in-a-metric-space, continuous-map, continuity-criteria, continuity-of-maps-into-rn, compact-space, compact-metric-closed-and-bounded, closed-subset-of-compact, heine-borel-on-reals, heine-borel-in-rn, geometric-simplex, convex-set, convex-hull-of-a-set, caratheodory-theorem-for-convex-hulls, half-space, supporting-hyperplane-theorem, extreme-point, direction-space-of-a-convex-set]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Lemma 2.4, Theorem 2.5 와 증명, 뒤의 Remark, pp.17–18"
    checked: original
    note: "출처는 n 차원 아핀공간의 공집합이 아닌 콤팩트 볼록집합 A 가 극점 전체의 볼록 껍질과 같다고 진술한다(Theorem 2.5). (1)이 그 진술이다. 출처의 증명은 전체 공간의 차원에 대한 귀납으로, A 의 점을 지나는 직선과 A 의 교집합의 두 끝점이 경계에 든다는 것(Lemma 2.4), 경계의 점에서의 받침 초평면 H 와 A 의 교집합의 극점이 A 의 극점이라는 것을 쓴다. 이 항목은 볼록집합의 차원에 대한 귀납으로 바꾸어, 내부가 공집합인 볼록집합도 같은 단계에서 다루고, 받침 초평면의 벡터를 방향공간 안에서 얻는다. 출처는 Remark 에서 극점이 있다는 것이 이 정리에서 따라 나온다는 것과, 국소 볼록인 무한차원 공간에서도 정리가 성립한다는 것을 적는다."
  - ref: mathlib4-convexity
    loc: "Analysis/Convex/KreinMilman.lean:12–52, 62–91, 93–106"
    checked: original
    note: "출처는 국소 볼록인 위상 벡터공간의 콤팩트 볼록집합이 극점 전체의 볼록 껍질의 폐포라는 것을 초른 보조정리로 극점의 존재를 얻어 증명한다. 머리 주석은 유한차원에서는 폐포를 뺄 수 있고 그 정리를 Minkowski-Carathéodory theorem 이라 부른다고 적으며, 받은 판의 mathlib 에는 그 정리가 아직 없다고 적는다. 이 항목의 (1)이 폐포를 뺀 꼴이고, (2)는 카라테오도리 정리를 더한 꼴이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[euclidean-metric-on-rn|유클리드 거리]], 그 거리위상을 준다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 볼록집합은 [[convex-set]]의 것이며, 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. 볼록집합 $K$의 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]]의 것이고, 기하적 독립은 [[geometric-simplex]]의 것이다.

$K \subseteq \mathbb{R}^n$이 콤팩트 볼록집합이면 다음이 성립한다.

1. (크레인–밀만 정리) $K = \operatorname{conv}(\operatorname{ext} K)$이다. 따라서 $K \ne \emptyset$이면 $\operatorname{ext} K \ne \emptyset$이다.
2. (극점의 개수) $x \in K$이면, $x \in \operatorname{conv} A$이고 $|A| \le n + 1$이며 기하적으로 독립인 공집합이 아닌 유한집합 $A \subseteq \operatorname{ext} K$가 있다.
3. (볼록 껍질이 $K$인 집합) $S \subseteq K$라 하자. $\operatorname{conv} S = K$인 것은 정확히 $\operatorname{ext} K \subseteq S$일 때이다.

콤팩트라는 가정에 대해서는 다음이 성립한다.

4. (가정을 뺀 경우) $\mathbb{R}^n$은 닫힌 볼록집합이고 유계가 아니며, 열린 공 $B(0_{\mathbb{R}^n}, 1)$은 유계인 볼록집합이고 닫힌집합이 아니다. 둘 다 공집합이 아니지만 극점이 없다. 따라서 두 집합 모두 자신의 극점 전체의 볼록 껍질이 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the Euclidean metric and its metric topology. Compact subsets, convex sets, the convex hull $\operatorname{conv} S$, the set $\operatorname{ext} K$ of all extreme points of a convex set $K$, and geometric independence are as in the entries on these notions.

If $K \subseteq \mathbb{R}^n$ is a compact convex set, then the following hold.

1. (Krein–Milman theorem) $K = \operatorname{conv}(\operatorname{ext} K)$. Hence $\operatorname{ext} K \ne \emptyset$ if $K \ne \emptyset$.
2. (Number of extreme points) For $x \in K$ there is a nonempty finite set $A \subseteq \operatorname{ext} K$ that is geometrically independent, with $|A| \le n + 1$ and $x \in \operatorname{conv} A$.
3. (Sets whose convex hull is $K$) Let $S \subseteq K$. Then $\operatorname{conv} S = K$ exactly when $\operatorname{ext} K \subseteq S$.

Concerning the assumption of compactness, the following holds.

4. (Dropping an assumption) $\mathbb{R}^n$ is a closed convex set that is not bounded, and the open ball $B(0_{\mathbb{R}^n}, 1)$ is a bounded convex set that is not closed. Both are nonempty but have no extreme points. Hence neither of them is the convex hull of the set of its own extreme points.
:::

## 직관

다각형은 꼭짓점만 알면 다시 그릴 수 있습니다. 꼭짓점에 고무줄을 두르면 됩니다. 정리는 이 일이 평평한 면이 없는 둥근 모양에서도, 어느 차원에서도 된다고 말합니다. 콤팩트 볼록집합은 자신의 극점만으로 복원됩니다. (3)은 복원에 극점이 빠짐없이 필요하고, 극점이 다 있으면 충분하다는 말입니다.

증명은 집합을 한 겹씩 납작하게 만들며 내려갑니다. $K$의 한 점 $x$를 지나는 직선을 $K$ 안에서 움직일 수 있는 방향으로 그으면, 직선은 $K$를 두 끝점 $y$, $z$에서 빠져나갑니다. $x$는 두 끝점 사이에 있으므로 $y$와 $z$를 극점으로 만들 수 있으면 됩니다. 끝점 $z$에서는 $K$를 한쪽에 두는 벽이 서고, 벽에 닿은 부분 $F$는 $K$보다 차원이 낮은 콤팩트 볼록집합입니다. 차원이 낮은 집합에서 이미 알고 있는 결과를 쓰면 $z$는 $F$의 극점들로 만들어지고, $F$의 극점은 $K$의 극점입니다.

한 가지 조심할 것이 있습니다. $K$가 공간 속의 종이처럼 처음부터 납작하면, 벽이 종이와 나란히 서서 종이 전체가 벽에 닿아 버릴 수 있습니다. 그러면 차원이 줄지 않습니다. 그래서 증명은 $K$에 수직인 방향을 모두 더한 집합 $K'$에 벽을 세웁니다. $K'$의 벽은 수직인 방향을 모두 품어야 하므로 종이를 가로질러 섭니다.

콤팩트라는 가정은 직선이 $K$를 빠져나가는 곳에 실제로 $K$의 점이 있게 하는 데 쓰입니다. 유계가 아니면 빠져나가지 않을 수 있고, 닫혀 있지 않으면 끝점이 $K$에 들지 않을 수 있습니다.

## 증명

:::idea
$\dim K$에 대한 강한 귀납을 한다. $x \in K$를 지나는 직선과 $K$의 교집합의 두 끝점 $y$, $z$를 잡는다. $L = \operatorname{Dir} K$라 하고 $z$에서 $\{k + u : k \in K,\ u \in L^\perp\}$에 받침 초평면 정리의 (2)를 쓰면, 얻는 벡터 $a$가 저절로 $L$에 든다. 그러면 $\langle a, k \rangle$가 가장 큰 $k \in K$ 전체의 집합 $F$는 차원이 더 작고 $z$를 품는다. $F$의 극점은 $K$의 극점이다.
:::

:::hint
$K$가 한 점이 아니면 $\operatorname{Dir} K$에 영벡터가 아닌 $v$가 있습니다. $x + sv \in K$인 실수 $s$ 전체의 집합은 어떤 모양입니까? 그 최댓값 $\beta$에 대해 $z = x + \beta v$에서는 $v$ 방향으로 더 갈 수 없습니다.
:::

:::hint
모든 $k \in K$와 $u \in L^\perp$에서 $\langle a, k + u \rangle \le \langle a, z \rangle$라 합시다. $k = z$로 두고 $u$와 $-u$를 넣으면 $a$와 $L^\perp$에 대해 무엇을 알 수 있습니까?
:::

:::proof
**(1)의 증명.** $\operatorname{ext} K \subseteq K$이고 $K$는 볼록이므로 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv}(\operatorname{ext} K) \subseteq K$이다. $K = \emptyset$이면 등호가 성립한다. $K \ne \emptyset$일 때 $K \subseteq \operatorname{conv}(\operatorname{ext} K)$임을 보인다. 정수 $d \ge 0$에 대하여 다음 명제를 $R_d$라 하자.

"$K \subseteq \mathbb{R}^n$이 공집합이 아닌 콤팩트 볼록집합이고 $\dim K = d$이면 $K \subseteq \operatorname{conv}(\operatorname{ext} K)$이다."

여기서 $\dim K$는 [[direction-space-of-a-convex-set|볼록집합의 차원]]이다. $\mathbb{R}^n$의 공집합이 아닌 볼록집합의 차원은 $0$ 이상인 정수이므로 모든 $d \ge 0$에서 $R_d$를 보이면 된다. $d$에 대한 [[strong-induction|강한 귀납법]]을 쓴다.

*기초 단계.* $\dim K = 0$이면 볼록집합의 차원의 (2)의 (ii)에 의해 $K = \{x\}$이다. 극점의 (2)에 의해 $\operatorname{ext} K = \{x\}$이고 볼록 껍질의 (1)의 (ii)에 의해 $\operatorname{conv}\{x\} = \{x\} = K$이다.

*귀납 단계.* $d \ge 1$이고 $R_0, \dots, R_{d-1}$이 참이라 하자. $K$를 공집합이 아닌 콤팩트 볼록집합으로 $\dim K = d$인 것이라 하고 $L = \operatorname{Dir} K$로 두자. $\dim L = d \ge 1$이므로 $L \ne \{0_{\mathbb{R}^n}\}$이고, $v \in L$, $v \ne 0_{\mathbb{R}^n}$을 하나 잡는다. $x \in K$라 하자.

**(가) 직선의 두 끝점.** $J = \{s \in \mathbb{R} : x + sv \in K\}$로 두면 $0 \in J$이다. $K$는 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 닫혀 있고 유계이다. $s$에서의 값이 $x + sv$인 함수 $\mathbb{R} \to \mathbb{R}^n$은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)에 의해 연속이고 $J$는 $K$의 역상이므로, [[continuity-criteria|연속의 판정]]의 (1)에 의해 $J$는 닫힌집합이다. 또 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (1)의 (ii)에 의해 $K \subseteq B(x, r)$인 $r > 0$이 있고, $s \in J$이면 $|s| \lVert v \rVert = \lVert (x + sv) - x \rVert < r$이므로 $J$는 유계이다. [[heine-borel-on-reals|ℝ 의 하이네–보렐 정리]]의 (1)과 (2)에 의해 $J$는 최솟값 $\alpha$와 최댓값 $\beta$를 갖고, $0 \in J$이므로 $\alpha \le 0 \le \beta$이다. $y = x + \alpha v$, $z = x + \beta v$로 두면 $y, z \in K$이다.

$\alpha = \beta$이면 둘 다 $0$이고 $x = z$이다. $\alpha < \beta$이면 $t = -\alpha(\beta - \alpha)^{-1}$은 $0 \le t \le 1$을 만족하고
$$
\begin{aligned}
&(1 - t)y + tz \\
&\quad = x + \bigl((1 - t)\alpha + t\beta\bigr)v = x
\end{aligned}
$$
이다. $\operatorname{conv}(\operatorname{ext} K)$는 볼록이므로 어느 경우에나 $y$와 $z$가 $\operatorname{conv}(\operatorname{ext} K)$에 든다는 것을 보이면 $x$도 여기에 든다. $z$에 대해 보인다. $v$ 대신 $-v$를 쓰면 $J$는 $\{-s : s \in J\}$로 바뀌고 그 최댓값은 $-\alpha$이므로, $y$는 $-v$에 대한 $z$이다. 따라서 $y$에 대해서도 같은 논법이 쓰인다.

**(나) $z$에서의 벡터 $a$.** [[orthogonal-complement|직교 여공간]]의 (1)에 의해 $L^\perp$는 부분공간이고, 볼록집합의 (2)의 (i)에 의해 볼록이다. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해
$$
K' = \{k + u : k \in K,\ u \in L^\perp\}
$$
은 볼록이다. $z \notin \operatorname{Int} K'$이다. $z \in \operatorname{Int} K'$이라 하면 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $B(z, r) \subseteq K'$인 $r > 0$이 있다. $\varepsilon = \tfrac{r}{2}\lVert v \rVert^{-1}$로 두면 $\lVert \varepsilon v \rVert < r$이므로 $z + \varepsilon v = k + u$인 $k \in K$와 $u \in L^\perp$가 있다. 이때
$$
u = \varepsilon v - (k - z)
$$
이고 $v \in L$, $k - z \in L$이므로 $u \in L \cap L^\perp$이다. 직교 여공간의 (2)에 의해 $u = 0_{\mathbb{R}^n}$이고 $z + \varepsilon v = k \in K$이다. 곧 $\beta + \varepsilon \in J$이고, 이것은 $\beta$가 $J$의 최댓값이라는 것에 어긋난다.

받침 초평면 정리의 (2)에 의해, 모든 $k \in K$와 $u \in L^\perp$에서 $\langle a, k + u \rangle \le \langle a, z \rangle$인 $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이 있다. $k = z$로 두면 모든 $u \in L^\perp$에서 $\langle a, u \rangle \le 0$이고, $-u \in L^\perp$이므로 $\langle a, u \rangle \ge 0$이기도 하다. 따라서 모든 $u \in L^\perp$에서 $\langle a, u \rangle = 0$, 곧 $a \in (L^\perp)^\perp$이고, 직교 여공간의 (5)에 의해 $a \in L$이다. 또 $u = 0_{\mathbb{R}^n}$으로 두면 모든 $k \in K$에서 $\langle a, k \rangle \le \langle a, z \rangle$이다.

**(다) 차원이 작은 집합.** $F = \{k \in K : \langle a, k \rangle = \langle a, z \rangle\}$로 두면 $z \in F$이다. $F$는 $K$와 초평면 $H(a, \langle a, z \rangle)$의 교집합이고, 초평면은 [[half-space|초평면과 반공간]]의 (1)에 의해 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $F$는 콤팩트이다. $x$에서의 값이 $\langle a, x \rangle$인 함수는 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이므로, 극점의 (4)를 $\beta$ 대신 $\langle a, z \rangle$로 쓰면 $F$는 볼록이고 $\operatorname{ext} F \subseteq \operatorname{ext} K$이다. $a \in L = \operatorname{Dir} K$이고 $a \ne 0_{\mathbb{R}^n}$이므로 볼록집합의 차원의 (4)에 의해 $\dim F < \dim K = d$이다.

$R_{\dim F}$는 귀납 가정에 의해 참이므로, 볼록 껍질의 (2)의 (v)에 의해
$$
z \in F \subseteq \operatorname{conv}(\operatorname{ext} F) \subseteq \operatorname{conv}(\operatorname{ext} K)
$$
이다. 이로써 $R_d$가 증명되고 귀납이 끝난다. $K \ne \emptyset$이면 $\operatorname{conv}(\operatorname{ext} K) \ne \emptyset$이고, 볼록 껍질의 (1)의 (ii)에 의해 $\operatorname{conv} \emptyset = \emptyset$이므로 $\operatorname{ext} K \ne \emptyset$이다.

**(2)의 증명.** (1)에 의해 $x \in \operatorname{conv}(\operatorname{ext} K)$이다. [[caratheodory-theorem-for-convex-hulls|카라테오도리 정리]]의 (2)를 $S = \operatorname{ext} K$에 쓴다.

**(3)의 증명.** $\operatorname{conv} S = K$이면 극점의 (5)의 (i)에 의해 $\operatorname{ext} K = \operatorname{ext}(\operatorname{conv} S) \subseteq S$이다. 거꾸로 $\operatorname{ext} K \subseteq S$이면 (1)과 볼록 껍질의 (2)의 (v), (ii)에 의해 $K = \operatorname{conv}(\operatorname{ext} K) \subseteq \operatorname{conv} S \subseteq K$이다.

**(4)의 증명.** $\mathbb{R}^n$은 볼록집합의 (2)의 (i)에 의해 볼록이고, 닫힌집합이다. 하이네–보렐 정리의 (3)에 의해 콤팩트가 아니므로 유계가 아니다. $\mathbb{R}^n$은 $\{0_{\mathbb{R}^n}\}$과 다른 부분공간이므로 극점의 (2)에 의해 극점이 없다. 열린 공 $B(0_{\mathbb{R}^n}, 1)$은 볼록집합의 (3)에 의해 볼록이고 유계이며 열린집합이므로 극점의 (7)에 의해 극점이 없다. 콤팩트이면 (1)에 의해 극점이 있어야 하므로 이 공은 콤팩트가 아니고, 유계이므로 하이네–보렐 정리의 (3)에 의해 닫힌집합이 아니다. 두 집합의 극점 전체의 볼록 껍질은 $\operatorname{conv} \emptyset = \emptyset$이다.
:::

## 예시와 반례

:::example[원판의 점을 극점으로 쓰기]
$K = C(0_{\mathbb{R}^2}, 1)$이면 $K$의 모든 점은 원 위의 점들의 볼록 결합입니다. 원의 점은 극점입니다. $\lVert p \rVert = 1$이면, $p$와 다른 $s \in K$에서 $\langle p, s \rangle < 1 = \langle p, p \rangle$이므로 극점의 (5)의 (ii)를 $S = K$에 쓸 수 있습니다. 부등식은 $\lVert p - s \rVert^2 = 1 - 2\langle p, s \rangle + \lVert s \rVert^2 \le 2 - 2\langle p, s \rangle$이고 왼쪽이 양수라는 데서 나옵니다. 점 $\bigl(\tfrac{3}{5}, 0\bigr)$은 극점 $\bigl(\tfrac{3}{5}, \tfrac{4}{5}\bigr)$과 $\bigl(\tfrac{3}{5}, -\tfrac{4}{5}\bigr)$의 중점입니다. 극점 두 개로 충분하므로 (2)의 $n + 1 = 3$은 상한일 뿐입니다.
:::

:::example[증명의 한 단계를 삼각형에서]
$K = \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$, $x = \bigl(\tfrac{1}{4}, \tfrac{1}{4}\bigr)$, $v = (1, 0)$으로 증명을 따라가 봅시다. $x + sv \in K$인 $s$는 $-\tfrac{1}{4} \le s \le \tfrac{1}{2}$이므로 $y = \bigl(0, \tfrac{1}{4}\bigr)$, $z = \bigl(\tfrac{3}{4}, \tfrac{1}{4}\bigr)$입니다. $\operatorname{Dir} K = \mathbb{R}^2$이므로 $K' = K$이고, $z$에서 $a = (1, 1)$로 잡으면 $F$는 $(1, 0)$과 $(0, 1)$을 잇는 선분입니다. $z = \tfrac{3}{4}(1, 0) + \tfrac{1}{4}(0, 1)$이고, $y$는 $(0, 0)$과 $(0, 1)$을 잇는 선분 위에 있습니다.
:::

:::counterexample[닫혀 있지 않은 반열린 선분]
$K = \{x \in \mathbb{R} : 0 \le x < 1\}$은 유계인 볼록집합이고 닫혀 있지 않습니다. 극점의 (6)에 의해 $\operatorname{ext} K = \{0\}$이므로 $\operatorname{conv}(\operatorname{ext} K) = \{0\} \ne K$입니다. 극점이 있어도 등식이 성립하지 않는 경우입니다.
:::

:::counterexample[납작한 집합과 나란히 선 벽]
$K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ x_2 = 0\}$, $z = (1, 0)$이라 합시다. $a = (0, 1)$은 모든 $k \in K$에서 $\langle a, k \rangle = 0 = \langle a, z \rangle$를 만족하므로 $H(a, 0)$은 $z$에서의 받침 초평면입니다. 이 $a$로 자르면 $F = K$이고 차원이 줄지 않습니다. 증명의 $K'$은 $\{x : 0 \le x_1 \le 1\}$이고, $z$에서 이 띠를 한쪽에 두는 벡터는 $(1, 0)$의 양수배뿐이므로 $F = \{z\}$가 됩니다.
:::

## 확인 질문

:::check[극점 하나를 잃어버린 경우]
$K$가 콤팩트 볼록집합이고 $p$가 $K$의 극점입니다. $S = \operatorname{ext} K - \{p\}$의 볼록 껍질이 $K$일 수 있습니까?

---

없습니다. (3)에 의해 $\operatorname{conv} S = K$이려면 $\operatorname{ext} K \subseteq S$여야 하는데 $p \notin S$입니다. 실제로 $p \in \operatorname{conv} S$이면 극점의 (3)에 의해 $S$의 어떤 점이 $p$와 같아야 합니다.
:::

:::check[극점이 하나뿐인 콤팩트 볼록집합]
$\mathbb{R}^n$의 콤팩트 볼록집합의 극점이 정확히 하나이면 그 집합은 어떤 집합입니까? 콤팩트라는 가정을 빼면 어떻게 됩니까?

---

한 점 집합입니다. $\operatorname{ext} K = \{p\}$이면 (1)에 의해 $K = \operatorname{conv}\{p\} = \{p\}$입니다. 콤팩트라는 가정을 빼면 $\{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0\}$처럼 극점이 $(0, 0)$ 하나이면서 한 점이 아닌 집합이 있습니다.
:::
