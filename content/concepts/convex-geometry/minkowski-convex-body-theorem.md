---
title: 민코프스키 볼록체 정리
title_en: Minkowski's Convex Body Theorem
aliases: [민코프스키 정리, 민코프스키 격자점 정리, 볼록체 정리, Minkowski's theorem, Minkowski lattice point theorem]
kind: theorem
field: convex-geometry
msc: ["11H06", "52C07"]
level: undergrad
summary: "원점에 대해 대칭이고 볼록이며 부피를 잴 수 있는 집합의 부피가 격자의 여부피의 2ⁿ 배보다 크면 그 집합에는 0 이 아닌 격자의 점이 있다. 집합이 콤팩트이면 부피가 꼭 2ⁿ 배일 때에도 그렇다. 콤팩트라는 가정 없이는 같을 때 결론이 성립하지 않을 수 있다."
proof: full
requires: [set, subset, function, image-and-preimage, finite-set, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, archimedean-property, real-function-space, vector-space, norm-in-inner-product-space, matrix, matrix-of-a-linear-map, determinant, invertible-linear-maps, convex-set, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, closed-box-in-rn, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map, lattice-in-rn, blichfeldt-principle, dirichlet-approximation-theorem]
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, 볼록과 대칭의 정의 (pp.79–80), Lemma 7.1.5 와 그 증명 (p.80)"
    checked: original
    note: "출처는 S 가 유계인 닫힌 볼록집합이고 원점에 대해 대칭이며 Vol(S) ≥ 2ⁿVol(V/L) 이라는 (2)의 꼴 하나로 진술하고, 부피가 더 클 때를 증명 안에서 먼저 보인다. 이 항목은 S 가 조르당 가측이라는 것을 가정에 적는다. 같을 때의 증명에서 출처는 모든 ε > 0 에 대하여 (1 + ε)S 안의 0 이 아닌 격자의 점 Q_ε 를 잡고 그것이 유한 개뿐이라는 것에서 작은 ε 마다 통하는 점 하나를 얻는다. 이 항목은 점의 모임을 고르지 않으려고, 2S 안의 0 이 아닌 격자의 점마다 그것을 품지 않는 (1 + 1/k)S 의 가장 작은 k 를 정하고 그 최댓값을 쓴다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Minkowski's theorem 절, alg-NT/classgrp.tex:414–453, 정리와 그 뒤의 물음과 증명 개요"
    checked: original
    note: "Napkin 은 부피가 2ⁿd 를 넘는 (a)와, 같고 S 가 콤팩트인 (b)로 나누어 진술한다. 이 항목의 (1), (2)와 같은 나눔이다. 바로 뒤의 물음이 0 이 S 의 원소라는 것을 가정하지 않아도 되는 까닭을 묻는다. (b)의 증명 개요는 (1 + ε)S 에 (a)를 써서 그 안의 0 이 아닌 격자의 점의 집합 S_ε 이 공집합이 아닌 유한집합임을 얻고, 모든 ε 에서 S_ε 에 드는 점이 있어 그 점이 S 에 든다고 한다. 그런 점이 있는 까닭은 '(why?)' 라고 적어 독자에게 묻는다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/MeasureTheory/Group/GeometryOfNumbers.lean, exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure (65줄부터), exists_ne_zero_mem_lattice_of_measure_mul_two_pow_le_measure (91줄부터)"
    checked: original
    note: "앞의 선언이 (1), 뒤의 선언이 (2)이다. (1)의 증명은 이 항목과 같이 ½S 에 블리히펠트 원리를 쓴다. (2)의 증명은 0 으로 줄어드는 수열 u_n 에 대한 (1 + u_n)S 안의 0 이 아닌 격자의 점들의 집합이 공집합이 아닌 콤팩트 집합의 줄어드는 열이라는 것에서 교집합의 점을 얻는다. 이 항목의 (2)는 콤팩트 집합의 교집합 대신 유한집합의 최댓값을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$의 격자 $\mathfrak{L}$과 여부피 $\operatorname{covol}(\mathfrak{L})$은 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 것이고, 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. 볼록집합은 [[convex-set|볼록집합]], 콤팩트는 [[compact-space|콤팩트 공간]]의 것이다. $S \subseteq \mathbb{R}^n$이 **원점에 대해 대칭**(symmetric about the origin)인 것은 정확히 모든 $x \in S$에서 $-x \in S$일 때이다.

$\mathfrak{L}$이 $\mathbb{R}^n$의 격자이고, $S \subseteq \mathbb{R}^n$이 조르당 가측이고 볼록이며 원점에 대해 대칭이라 하자.

1. (부피가 더 클 때) $\operatorname{vol}(S) > 2^n \operatorname{covol}(\mathfrak{L})$이면 $S$에 $0$이 아닌 $\mathfrak{L}$의 점이 있다.
2. (콤팩트일 때) $S$가 콤팩트이고 $\operatorname{vol}(S) \ge 2^n \operatorname{covol}(\mathfrak{L})$이면 $S$에 $0$이 아닌 $\mathfrak{L}$의 점이 있다.
3. (같을 때) $W = \{x \in \mathbb{R}^n : \text{모든 } k \text{에서 } |x_k| < 1\}$은 조르당 가측이고 볼록이며 원점에 대해 대칭이고 $\operatorname{vol}(W) = 2^n \operatorname{covol}(\mathbb{Z}^n)$이지만, $W$에 드는 $\mathbb{Z}^n$의 점은 $0$뿐이다. 곧 (2)에서 콤팩트라는 가정을 뺄 수 없고, (1)의 $2^n$을 더 작은 수로 바꿀 수 없다.
:::

:::english
$n$ is a natural number. Lattices $\mathfrak{L}$ in $\mathbb{R}^n$, the covolume, Jordan measurability, $\operatorname{vol}$, convex sets and compactness are as in the corresponding entries. $S \subseteq \mathbb{R}^n$ is **symmetric about the origin** if and only if $-x \in S$ for every $x \in S$.

Let $\mathfrak{L}$ be a lattice in $\mathbb{R}^n$ and let $S \subseteq \mathbb{R}^n$ be Jordan measurable, convex and symmetric about the origin.

1. (Larger volume) If $\operatorname{vol}(S) > 2^n \operatorname{covol}(\mathfrak{L})$, then $S$ contains a nonzero point of $\mathfrak{L}$.
2. (Compact case) If $S$ is compact and $\operatorname{vol}(S) \ge 2^n \operatorname{covol}(\mathfrak{L})$, then $S$ contains a nonzero point of $\mathfrak{L}$.
3. (Equality) $W = \{x \in \mathbb{R}^n : |x_k| < 1 \text{ for every } k\}$ is Jordan measurable, convex and symmetric about the origin, and $\operatorname{vol}(W) = 2^n \operatorname{covol}(\mathbb{Z}^n)$, but $0$ is the only point of $\mathbb{Z}^n$ in $W$. Thus the assumption of compactness in (2) cannot be dropped, and $2^n$ in (1) cannot be replaced by a smaller number.
:::

## 직관

원점을 가운데 둔 풍선을 불어 격자의 점에 닿지 않게 키워 봅시다. 풍선이 대칭이고 볼록이면 부피에 한계가 있습니다. 풍선을 어떤 모양으로 늘이더라도, 부피가 $2^n \operatorname{covol}(\mathfrak{L})$을 넘으면 $0$이 아닌 격자의 점을 이미 품고 있습니다.

증명은 풍선을 절반으로 줄여서 봅니다. $\frac{1}{2}S$의 부피는 $S$의 $2^{-n}$배이므로 여전히 여부피보다 큽니다. 그러면 [[blichfeldt-principle|블리히펠트 원리]]가 $\frac{1}{2}S$ 안에서 차가 격자의 점인 두 점 $x$, $y$를 줍니다. 그 차 $x - y$는 $S$의 두 점 $2x$와 $-2y$의 중점입니다. $-2y$가 $S$에 들려면 대칭이, 중점이 $S$에 들려면 볼록이 필요합니다. 두 가정은 여기서 한 번씩 쓰입니다.

이 정리는 격자의 점이 어디 있는지 알려 주지 않습니다. 있다는 것만 부피로 보장합니다. 대신 $S$의 모양을 마음대로 고를 수 있으므로, 원하는 부등식을 만족하는 점들의 집합을 $S$로 잡으면 그 부등식의 격자점 해가 나옵니다.

:::figure{name="minkowski-convex-body-theorem" alt="정수 격자 위에 원점을 가운데 둔 기울어진 직사각형 S가 있고 그 안에 0이 아닌 격자점이 들어 있다. S를 절반으로 줄인 것과 그것을 격자점 g만큼 옮긴 것이 겹친다."}
격자가 $\mathbb{Z}^2$이고 $S$가 닫힌 직사각형인 경우입니다. 넓이가 $4$ 이상이면 어떻게 늘이고 기울여도 $0$이 아닌 격자점 $g$가 들어 있고, $\frac{1}{2}S$와 그것을 $g$만큼 옮긴 것이 만납니다. $a$와 $b$가 모두 $1$보다 작고 기울기가 $0^\circ$이면 격자점이 없습니다.
:::

## 증명

:::idea
(1)은 $\frac{1}{2}S$에 블리히펠트 원리를 씁니다. (2)는 $S$를 아주 조금 늘여 (1)을 쓰는 것입니다. $2S$ 안의 격자의 점은 유한 개이므로, $S$ 밖에 있는 것들을 모두 여전히 밖에 두면서 늘일 수 있습니다.
:::

:::hint
(2)에서 $v \notin S$이면 $v \notin \bigl(1 + \frac{1}{k}\bigr)S$인 자연수 $k$가 있습니다. $S$가 닫혀 있다는 것을 쓰십시오.
:::

:::proof
실수 $c > 0$에 대하여 $cS = \{cx : x \in S\}$로 쓴다. $x$를 $cx$로 보내는 $\mathbb{R}^n$의 선형사상은 행렬이 $cI_n$이고 $\det(cI_n) = c^n$이므로, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $cS$는 조르당 가측이고 $\operatorname{vol}(cS) = c^n \operatorname{vol}(S)$이다. [[convex-set|볼록집합]]의 (2)의 (iii)에 의해 $cS$는 볼록이고, $S$가 원점에 대해 대칭이므로 $cS$도 그렇다.

**1의 증명.** $\operatorname{vol}\bigl(\frac{1}{2}S\bigr) = 2^{-n}\operatorname{vol}(S) > \operatorname{covol}(\mathfrak{L})$이다. [[blichfeldt-principle|블리히펠트 원리]]의 (2)에 의해 $x - y \in \mathfrak{L}$인 서로 다른 $x, y \in \frac{1}{2}S$가 있다. $2x \in S$, $2y \in S$이고 $S$가 원점에 대해 대칭이므로 $-2y \in S$이다. $S$가 볼록이므로
$$
x - y = \tfrac{1}{2}(2x) + \tfrac{1}{2}(-2y) \in S
$$
이다. $x - y$는 $0$이 아닌 $\mathfrak{L}$의 점이다.

**2의 증명.** $\operatorname{vol}(S) \ge 2^n \operatorname{covol}(\mathfrak{L}) > 0$이므로 $S$는 공집합이 아니다. $x \in S$를 하나 잡으면 $-x \in S$이고 $0 = \frac{1}{2}x + \frac{1}{2}(-x) \in S$이다. $0 < c \le c'$이면 $cS \subseteq c'S$이다. $x \in S$에 대하여 $\frac{c}{c'}x = \frac{c}{c'}x + \bigl(1 - \frac{c}{c'}\bigr)0 \in S$이고 $cx = c' \cdot \frac{c}{c'}x$이기 때문이다.

$S$에 $0$이 아닌 $\mathfrak{L}$의 점이 없다고 하자. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $S$는 닫혀 있고 유계이다. $2S$도 유계이므로 [[lattice-in-rn|ℝⁿ 의 격자]]의 (3)에 의해 $E = \{v \in \mathfrak{L} : v \ne 0,\ v \in 2S\}$는 유한집합이다.

$v \in E$라 하자. 가정에 의해 $v \notin S$이고 $S$는 닫힌집합이므로, $B(v, r) \cap S = \emptyset$인 실수 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $k > \lVert v \rVert / r$인 자연수 $k$를 잡자. $v \in \bigl(1 + \frac{1}{k}\bigr)S$라면 $v = \bigl(1 + \frac{1}{k}\bigr)s$인 $s \in S$가 있고, $v = \frac{k + 1}{k}s$이므로 $v - s = \frac{1}{k}s = \frac{1}{k + 1}v$이다. 그러면
$$
\lVert v - s \rVert = \frac{\lVert v \rVert}{k + 1} < r
$$
이 되어 $s \in B(v, r) \cap S$이므로 모순이다. 따라서 $v \notin \bigl(1 + \frac{1}{k}\bigr)S$인 자연수 $k$가 있다. [[well-ordering-principle|정렬 원리]]의 2에 의해 그런 $k$ 가운데 가장 작은 것을 $k(v)$라 하자.

$E \ne \emptyset$이면 $v \in E$에 대한 $k(v)$들의 최댓값을 $k_0$이라 하고, $E = \emptyset$이면 $k_0 = 1$로 둔다. $S_0 = \bigl(1 + \frac{1}{k_0}\bigr)S$는 조르당 가측이고 볼록이며 원점에 대해 대칭이고
$$
\begin{aligned}
\operatorname{vol}(S_0) &= \Bigl(1 + \frac{1}{k_0}\Bigr)^{n} \operatorname{vol}(S) \\
&> 2^n \operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. (1)에 의해 $S_0$에 $0$이 아닌 $\mathfrak{L}$의 점 $v$가 있다. $1 + \frac{1}{k_0} \le 2$이므로 $v \in 2S$이고, 곧 $v \in E$이다. 그런데 $k(v) \le k_0$이므로 $v \in S_0 \subseteq \bigl(1 + \frac{1}{k(v)}\bigr)S$가 되어 $k(v)$를 정한 방법과 어긋난다.

**3의 증명.** $W$는 모든 성분이 $-1$인 점과 $1$인 점이 정하는 닫힌 상자의 내부이고([[closed-box-in-rn|ℝⁿ 의 닫힌 상자]]의 (5)), 그 상자의 부피는 $2^n$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)와 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2), (5)에 의해 $W$는 조르당 가측이고 부피가 $2^n$이다. $\operatorname{covol}(\mathbb{Z}^n) = 1$이다. $|-t| = |t|$이므로 $W$는 원점에 대해 대칭이다. $x, y \in W$이고 $0 \le t \le 1$이면 모든 $k$에서 $|(1 - t)x_k + ty_k| \le (1 - t)|x_k| + t|y_k| < 1$이므로 $W$는 볼록이다. 절댓값이 $1$보다 작은 정수는 $0$뿐이므로 $W$에 드는 $\mathbb{Z}^n$의 점은 $0$뿐이다. $c < 2^n$이면 $\operatorname{vol}(W) > c \operatorname{covol}(\mathbb{Z}^n)$이므로 (1)의 $2^n$을 $c$로 바꾼 말은 거짓이다.
:::

## 예시와 반례

:::example[실수에 가까운 분수]
$\alpha$가 실수이고 $N \ge 2$가 정수라 합시다. $(1, \alpha)$, $(0, -1)$을 열로 하는 행렬의 행렬식은 $-1$이므로 $\mathfrak{L} = \{(q, q\alpha - p) : p, q \in \mathbb{Z}\}$는 여부피가 $1$인 $\mathbb{R}^2$의 격자입니다. 닫힌 상자 $S = \{x : |x_1| \le N,\ |x_2| \le \frac{1}{N}\}$는 콤팩트이고 볼록이며 원점에 대해 대칭이고, 넓이는 $2N \cdot \frac{2}{N} = 4$입니다. (2)에 의해 $|q| \le N$이고 $|q\alpha - p| \le \frac{1}{N}$이며 둘 다 $0$은 아닌 정수 $p$, $q$가 있습니다. $q = 0$이면 $|p| \le \frac{1}{N} < 1$에서 $p = 0$이 되므로 $q \ne 0$이고, 부호를 함께 바꾸어 $1 \le q \le N$으로 잡을 수 있습니다. 비둘기집 원리로 얻는 [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 (1)은 $\frac{1}{N}$ 대신 $\frac{1}{N + 1}$로 조금 더 좋은 어림을 줍니다.
:::

:::counterexample[볼록이 아닌 대칭 집합]
$\mathbb{R}^1$에서 $k = -3, -2, -1, 0, 1, 2$에 대한 여섯 선분 $\{te_1 : k + \frac{1}{4} \le t \le k + \frac{3}{4}\}$의 합집합을 $S$라 합시다. $S$는 원점에 대해 대칭이고 콤팩트이며 길이가 $3$으로 $2^1 \operatorname{covol}(\mathbb{Z}^1) = 2$보다 큽니다. 그러나 $S$에는 정수점이 없습니다. 볼록이 아니어서 두 점의 중점이 $S$를 벗어납니다.
:::

:::counterexample[대칭이 아닌 볼록집합]
$\mathbb{R}^2$에서 $S = \{x : \frac{1}{4} \le x_1 \le \frac{3}{4},\ 0 \le x_2 \le 10\}$은 콤팩트이고 볼록이며 넓이가 $5$로 $2^2 \operatorname{covol}(\mathbb{Z}^2) = 4$보다 큽니다. 첫째 성분이 정수일 수 없으므로 $S$에는 정수점이 없습니다. 대칭이라는 가정을 빼면 부피를 아무리 키워도 결론을 얻지 못합니다.
:::

## 확인 질문

:::check[$S$에 $0$이 아닌 격자의 점이 있으면 그런 점은 적어도 몇 개인가?]
적어도 둘입니다. $v$가 $S$에 드는 $0$이 아닌 격자의 점이면 대칭에 의해 $-v$도 그렇고, $v \ne -v$입니다. $\mathbb{R}^1$에서 $S = \{te_1 : -1 \le t \le 1\}$과 $\mathbb{Z}^1$을 보면 부피가 꼭 $2$이고 $0$이 아닌 정수점은 $e_1$과 $-e_1$ 둘뿐입니다. $n = 1$일 때는 셋 이상을 보장할 수 없습니다.
:::

:::check[(2)의 증명에서 콤팩트라는 가정은 어디에 쓰이는가?]
$S$가 닫혀 있다는 것에만 쓰입니다. 조르당 가측인 집합은 이미 유계입니다. $S$ 밖의 격자의 점 $v$의 둘레에 $S$와 만나지 않는 공이 있어야 $S$를 조금 늘여도 $v$가 여전히 밖에 있습니다. (3)의 $W$에서는 이것이 깨집니다. $e_1$은 $W$ 밖에 있지만 $c > 1$이면 언제나 $e_1 \in cW$입니다.
:::
