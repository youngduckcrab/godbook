---
title: 마진과 볼록 껍질까지의 거리
title_en: The Margin and the Distance to the Convex Hull
aliases: [서포트 벡터, 마진의 쌍대, support vectors, dual of the maximal margin problem, minimum norm point of a convex hull]
kind: theorem
field: optimization
msc: ["68T05", "90C46", "52A20"]
level: undergrad
summary: 점에 라벨을 곱해 얻은 점들의 볼록 껍질에서 원점까지의 거리가 얻을 수 있는 가장 큰 마진과 같다. 목록이 분리 가능한 것은 볼록 껍질이 원점을 담지 않는 것과 같고, 이때 원점에 가장 가까운 점의 방향이 마진을 가장 크게 한다. 그 점을 나타내는 데 쓰이는 점은 경계에 가장 가까운 점, 곧 서포트 벡터뿐이다.
requires: [linear-classifier-and-margin, maximal-margin-separator, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, convex-hull-of-a-set, matrix-game, closest-point-in-a-hilbert-space, cantor-complete-metric-space, continuous-image-of-compact, lipschitz-map, distance-to-a-set, maximum-of-finite-set, finite-sum-of-reals, finite-sum-of-vectors, linearity-and-order-of-finite-sums, standard-inner-product]
proof: full
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "4.2 The Support Vector Machine pp.34–35, (4.4) 와 그 아래 문단 p.35"
    checked: original
    note: "벡터를 나타내는 데 실제로 쓰이는 점을 서포트 벡터라 부르고, 그것이 경계의 점이거나 마진이 모자란 점임을 KKT 조건에서 읽는다. 그 문제에는 절편과 어긋남을 허락하는 변수가 있다. 여기서는 절편이 없고 모든 점을 분리하는 경우를 다루며, 볼록 껍질의 가장 가까운 점으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 실수 위의 [[inner-product-space|내적공간]]이고 $n$은 자연수이며, $(x_1, y_1), \dots, (x_n, y_n)$은 $V$의 라벨이 붙은 점의 목록이다. 분리 가능과 마진 $\operatorname{mar}$는 [[linear-classifier-and-margin|선형 분류기와 마진]]의 것이고, 볼록 껍질과 볼록 계수는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]], $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. $z_i = y_ix_i$로 두고
$$
\begin{aligned}
K &= \operatorname{conv}\{z_1, \dots, z_n\}, \\
d &= \operatorname{dist}(0_V, K)
\end{aligned}
$$
라 하자. $\{1, \dots, n\}$ 위의 볼록 계수를 $\alpha_1, \dots, \alpha_n$으로 쓴다. 다음이 성립한다.

1. (원점에 가장 가까운 점) 모든 $q \in K$에서 $\lVert p \rVert \le \lVert q \rVert$인 $p \in K$가 정확히 하나 있고, $\lVert p \rVert = d$이다. $q \in K$가 $p$인 것은 정확히 모든 $i$에서 $\langle q, z_i \rangle \ge \lVert q \rVert^2$일 때이다.
2. (쌍대 등식) $\lVert w \rVert \le 1$인 모든 $w \in V$에서 $\min_i y_i\langle w, x_i \rangle \le d$이고, 등호가 성립하는 그런 $w$가 있다. 곧
   $$
   \max_{\lVert w \rVert \le 1}\, \min_{1 \le i \le n} y_i\langle w, x_i \rangle = d
   $$
   이다.
3. (분리 가능의 판정) 목록이 분리 가능한 것은 정확히 $0_V \notin K$일 때, 곧 $d > 0$일 때이다.
4. (가장 좋은 방향) $d > 0$이라 하자. (2)의 최댓값을 주는 $w$는 $\lVert p \rVert^{-1}p$ 하나뿐이다. $w \ne 0_V$인 모든 $w \in V$에서 $\operatorname{mar}(w) \le d$이고, [[maximal-margin-separator|최대 마진 분리]]의 $w_*$는 $\lVert p \rVert^{-2}p$이다.
5. (서포트 벡터) $d > 0$이고 $p = \alpha_1z_1 + \cdots + \alpha_nz_n$인 볼록 계수를 아무렇게나 잡자. $\alpha_i > 0$인 모든 $i$에서 $\langle p, z_i \rangle = \lVert p \rVert^2$이다. 곧 이런 $x_i$는 $y_i\langle w_*, x_i \rangle = 1$을 만족하고, 목록의 점 가운데 초평면 $\{p\}^\perp$에 가장 가깝다.
:::

:::english
Let $V$ be a real inner product space, let $n$ be a natural number, and let $(x_1, y_1), \dots, (x_n, y_n)$ be a list of labelled points of $V$. Separable lists and the margin $\operatorname{mar}$ are as in the entry on linear classifiers and margins; convex hulls, convex coefficients and the distance from a point to a set are as in their entries. Put $z_i = y_ix_i$ and
$$
\begin{aligned}
K &= \operatorname{conv}\{z_1, \dots, z_n\}, \\
d &= \operatorname{dist}(0_V, K).
\end{aligned}
$$
Convex coefficients on $\{1, \dots, n\}$ are written $\alpha_1, \dots, \alpha_n$. The following hold.

1. (The point closest to the origin) There is exactly one $p \in K$ with $\lVert p \rVert \le \lVert q \rVert$ for every $q \in K$, and $\lVert p \rVert = d$. An element $q \in K$ is $p$ exactly when $\langle q, z_i \rangle \ge \lVert q \rVert^2$ for every $i$.
2. (Dual equality) For every $w \in V$ with $\lVert w \rVert \le 1$ we have $\min_i y_i\langle w, x_i \rangle \le d$, and equality holds for some such $w$. That is,
   $$
   \max_{\lVert w \rVert \le 1}\, \min_{1 \le i \le n} y_i\langle w, x_i \rangle = d.
   $$
3. (Criterion for separability) The list is separable exactly when $0_V \notin K$, that is, when $d > 0$.
4. (The best direction) Let $d > 0$. The only $w$ attaining the maximum in (2) is $\lVert p \rVert^{-1}p$. For every $w \in V$ with $w \ne 0_V$ we have $\operatorname{mar}(w) \le d$, and the vector $w_*$ of the entry on the maximal margin separator is $\lVert p \rVert^{-2}p$.
5. (Support vectors) Let $d > 0$ and take any convex coefficients with $p = \alpha_1z_1 + \cdots + \alpha_nz_n$. Then $\langle p, z_i \rangle = \lVert p \rVert^2$ for every $i$ with $\alpha_i > 0$. So such an $x_i$ satisfies $y_i\langle w_*, x_i \rangle = 1$, and among the points of the list it is at the smallest distance from the hyperplane $\{p\}^\perp$.
:::

## 직관

라벨이 $-1$인 점을 원점에 대하여 뒤집어 $z_i = y_ix_i$로 바꾸면, 목록을 분리하는 일은 "모든 $z_i$를 한쪽에 두는 초평면 찾기"가 됩니다. 원점을 지나는 초평면의 한쪽에 점들이 모두 있으면 그 볼록 껍질 $K$도 그쪽에 있으므로 원점은 $K$에 들 수 없습니다. 거꾸로 원점이 $K$ 밖에 있으면, 원점에서 $K$의 가장 가까운 점 $p$로 가는 방향이 $K$ 전체를 한쪽에 둡니다. 이것이 (3)입니다.

(2)는 여기에 크기까지 더한 것입니다. 왼쪽은 방향을 골라 가장 나쁜 점의 값을 크게 하는 문제이고, 오른쪽은 점들을 섞어 원점에 가까이 가려는 문제입니다. 한쪽에서 아무 $w$를, 다른 쪽에서 아무 $q \in K$를 가져와도 $\min_i\langle w, z_i \rangle \le \langle w, q \rangle \le \lVert q \rVert$이므로 왼쪽은 늘 오른쪽 이하입니다. 두 값이 만난다는 것이 정리의 내용이고, 그래서 어떤 $w$가 가장 좋다는 것을 $\lVert q \rVert$가 같은 $q \in K$ 하나를 보여 확인할 수 있습니다.

원점에서 $K$로 다가가는 풍선을 떠올리면 (5)가 보입니다. 풍선은 $K$의 어느 면에 닿고, 닿은 점은 그 면의 꼭짓점들만으로 나타낼 수 있습니다. 면에서 떨어져 뒤쪽에 있는 점은 쓰이지 않습니다. 경계를 정하는 것은 경계에 가장 가까운 몇 점뿐이라는 뜻이고, 그 점들이 경계를 떠받친다고 해서 서포트 벡터라고 부릅니다.

## 증명

:::idea
$K$는 콤팩트이므로 원점에 가장 가까운 점 $p$가 있다. 가장 가까운 점의 내적 판정이 $\langle p, z_i \rangle \ge \lVert p \rVert^2$을 주고, 이것이 나머지를 모두 준다.
:::

:::hint
볼록 계수로 쓴 $q = \sum_i \alpha_iz_i$에 대하여 $\min_i\langle w, z_i \rangle$과 $\langle w, q \rangle$를 견주어 봅시다.
:::

:::hint
(5)에서는 $\lVert p \rVert^2 = \langle p, p \rangle$를 $\sum_i \alpha_i\langle p, z_i \rangle$로 쓰고, 각 항의 $\langle p, z_i \rangle$가 $\lVert p \rVert^2$ 이상이라는 것을 씁니다.
:::

:::proof
부분집합의 볼록 껍질의 (3)의 (i), (ii)를 $i$에서의 값이 $z_i$인 함수에 쓰면, $K$는 볼록 계수 $\alpha$에 대한 $\alpha_1z_1 + \cdots + \alpha_nz_n$ 전체의 집합이다.

**(1).** $\operatorname{Mix}_n$을 성분이 모두 $0$ 이상이고 합이 $1$인 $\mathbb{R}^n$의 벡터 전체라 하자. [[matrix-game|행렬 게임과 혼합 전략]]의 (1)의 (ii)에 의해 $\operatorname{Mix}_n$은 콤팩트 집합이다. $F(\alpha) = \alpha_1z_1 + \cdots + \alpha_nz_n$으로 정한 $F : \mathbb{R}^n \to V$는
$$
\begin{aligned}
\lVert F(\alpha) - F(\beta) \rVert &\le \sum_{i=1}^{n} |\alpha_i - \beta_i|\,\lVert z_i \rVert \\
&\le \lVert \alpha - \beta \rVert\sum_{i=1}^{n} \lVert z_i \rVert
\end{aligned}
$$
를 만족하므로 [[lipschitz-map|립시츠 사상]]이고 연속이다. $K = F(\operatorname{Mix}_n)$이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $K$는 콤팩트이고, [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (6)에 의해 칸토어 완비이다. $K$는 공집합이 아닌 볼록집합이다(부분집합의 볼록 껍질의 (2)의 (i)). [[closest-point-in-a-hilbert-space|가장 가까운 점]]의 (2)를 $x = 0_V$에 쓰면 $p$가 정확히 하나 있고 $\lVert p \rVert = d$이다.

같은 항목의 (3)에 의해 $q \in K$가 $p$인 것은 정확히 모든 $v \in K$에서 $\langle -q, v - q \rangle \le 0$, 곧 $\langle q, v \rangle \ge \lVert q \rVert^2$일 때이다. $z_i \in K$이므로 이때 모든 $i$에서 $\langle q, z_i \rangle \ge \lVert q \rVert^2$이다. 거꾸로 모든 $i$에서 그렇고 $v = \sum_i \alpha_iz_i \in K$이면 $\langle q, v \rangle = \sum_i \alpha_i\langle q, z_i \rangle \ge \sum_i \alpha_i\lVert q \rVert^2 = \lVert q \rVert^2$이다.

**(2).** $y_i\langle w, x_i \rangle = \langle w, z_i \rangle$이다. $\lVert w \rVert \le 1$이고 $m = \min_i \langle w, z_i \rangle$이라 하자. $p = \sum_i \alpha_iz_i$인 볼록 계수를 잡으면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
m &= \sum_{i=1}^{n} \alpha_im \le \sum_{i=1}^{n} \alpha_i\langle w, z_i \rangle \\
&= \langle w, p \rangle \le \lVert w \rVert\,\lVert p \rVert \le d
\end{aligned}
$$
이다. $d = 0$이면 $w = 0_V$에서 최솟값이 $0$이므로 등호가 성립한다. $d > 0$이면 $w = \lVert p \rVert^{-1}p$의 노름은 $1$이고, (1)에 의해 모든 $i$에서 $\langle w, z_i \rangle \ge \lVert p \rVert = d$이므로 등호가 성립한다.

**(3).** $d = \lVert p \rVert$이고 $p$는 $K$에서 노름이 가장 작은 점이므로 $d > 0$과 $0_V \notin K$는 같은 말이다. $d > 0$이면 위의 $w$가 목록을 분리한다. 거꾸로 $w$가 목록을 분리하면 $\lVert w \rVert^{-1}w$에서의 최솟값이 양수이므로 (2)에 의해 $d > 0$이다.

**(4).** $\lVert w \rVert \le 1$이고 $\min_i\langle w, z_i \rangle = d$이면 (2)의 부등식이 모두 등호이므로 $\langle w, p \rangle = \lVert p \rVert$이다. $u = \lVert p \rVert^{-1}p$라 하면
$$
\begin{aligned}
\lVert w - u \rVert^2 &= \lVert w \rVert^2 - 2\langle w, u \rangle + 1 \\
&\le 1 - 2 + 1 = 0
\end{aligned}
$$
이므로 $w = u$이다. $w \ne 0_V$이면 $\operatorname{mar}(w) = \min_i\langle \lVert w \rVert^{-1}w, z_i \rangle \le d$이고, $\operatorname{mar}(p) = d$이다. 최대 마진 분리의 (3)에 의해 $p = cw_*$인 $c > 0$이 있고 $\lVert w_* \rVert = \tfrac{1}{d}$이다. 노름을 견주면 $d = \tfrac{c}{d}$이므로 $c = d^2$이고 $w_* = d^{-2}p$이다.

**(5).** (1)에 의해 모든 $i$에서 $\alpha_i(\langle p, z_i \rangle - \lVert p \rVert^2) \ge 0$이고, 이 수들의 합은
$$
\begin{aligned}
&\sum_{i=1}^{n} \alpha_i\langle p, z_i \rangle - \lVert p \rVert^2 \\
&\quad = \langle p, p \rangle - \lVert p \rVert^2 = 0
\end{aligned}
$$
이다. $0$ 이상인 수의 합이 $0$이면 항이 모두 $0$이므로([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)), $\alpha_i > 0$이면 $\langle p, z_i \rangle = \lVert p \rVert^2$이다. (4)에 의해 $y_i\langle w_*, x_i \rangle = \lVert p \rVert^{-2}\langle p, z_i \rangle = 1$이다. 선형 분류기와 마진의 (3)에 의해 $x_j$와 $\{p\}^\perp$ 사이의 거리는 $\langle p, z_j \rangle / \lVert p \rVert$이고, (1)에 의해 이것은 모든 $j$에서 $\lVert p \rVert$ 이상이며 $j = i$에서 $\lVert p \rVert$이다.
:::

## 예시와 반례

:::example[점 셋의 볼록 껍질]
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 주고 목록을 $((1, 2), 1)$, $((2, 0), 1)$, $((-1, 1), -1)$이라 합시다. $z_1 = (1, 2)$, $z_2 = (2, 0)$, $z_3 = (1, -1)$입니다. $q = (1, 0)$은 $\tfrac{1}{3}z_1 + \tfrac{2}{3}z_3$이므로 $K$의 점이고, $\langle q, z_i \rangle$은 차례로 $1$, $2$, $1$이라 모두 $\lVert q \rVert^2 = 1$ 이상입니다. (1)에 의해 $p = (1, 0)$이고 가장 큰 마진은 $1$입니다. $z_2$의 계수는 $0$이고, 서포트 벡터는 첫째와 셋째 점입니다.
:::

:::example[하나뿐이 아닌 볼록 계수]
$\mathbb{R}$에서 목록이 $(1, 1)$, $(-1, -1)$이면 $z_1 = z_2 = 1$이고 $p = 1$입니다. $\alpha_1 + \alpha_2 = 1$인 볼록 계수는 모두 $p$를 나타냅니다. $p$와 $w_*$는 하나로 정해지지만 계수는 그렇지 않을 수 있습니다.
:::

:::counterexample[서포트 벡터의 역]
(5)의 역은 성립하지 않을 수 있습니다. $\mathbb{R}^2$에서 $z_1 = (1, 1)$, $z_2 = (1, -1)$, $z_3 = (1, 3)$이라 합시다(라벨은 모두 $1$). $p = (1, 0) = \tfrac{1}{2}z_1 + \tfrac{1}{2}z_2$이고 $\langle p, z_3 \rangle = 1 = \lVert p \rVert^2$이라 셋째 점도 경계에 가장 가깝지만, 이 표현에서 $\alpha_3 = 0$입니다.
:::

:::counterexample[라벨을 곱하지 않은 볼록 껍질]
라벨이 $1$인 점들의 볼록 껍질과 라벨이 $-1$인 점들의 볼록 껍질이 만나지 않는다는 것은 여기의 분리 가능보다 약한 조건입니다. $\mathbb{R}$에서 $(1, 1)$, $(2, -1)$이면 두 볼록 껍질 $\{1\}$과 $\{2\}$는 만나지 않지만, $z_1 = 1$과 $z_2 = -2$의 볼록 껍질은 $0$을 담습니다. 이 목록을 나누려면 절편이 필요합니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)는 무엇을 말합니까?]
$K = \{y_1x_1\}$이고 $d = \lVert x_1 \rVert$입니다. 곧 $\lVert w \rVert \le 1$일 때 $\langle w, y_1x_1 \rangle$의 최댓값이 $\lVert x_1 \rVert$라는 말이고, 코시–슈바르츠 부등식과 그 등호의 경우입니다.
:::

:::check[분리 가능하지 않은 목록에서 (2)의 최댓값을 $\lVert w \rVert = 1$인 $w$로 줄 수 있습니까?]
줄 수 있을 때도 있고 없을 때도 있습니다. $\mathbb{R}$에서 $z_1 = 1$, $z_2 = -1$이면 $w = \pm 1$에서 최솟값이 $-1$이므로 $0$은 $w = 0$에서만 나옵니다. $\mathbb{R}^2$에서 $z_1 = (1, 0)$, $z_2 = (-1, 0)$이면 $w = (0, 1)$에서 최솟값이 $0$입니다.
:::
