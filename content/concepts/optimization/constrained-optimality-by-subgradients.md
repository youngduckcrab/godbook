---
title: 볼록집합 위의 최소점의 판정
title_en: Constrained Optimality by Subgradients
aliases: [볼록집합 위의 최소점의 판정, 부분기울기로 하는 최적성 조건, constrained optimality condition, subgradient optimality condition]
kind: theorem
field: optimization
msc: ["90C25", "90C46"]
level: undergrad
summary: 볼록함수의 정의역의 점 가운데 볼록집합에 드는 것만 볼 때, 어떤 점이 최소점인 것은 그 점의 부분기울기 가운데 부호를 바꾼 것이 법선 뿔에 드는 것이 있을 때이다. 한쪽 방향은 늘 성립하고, 다른 쪽은 한 집합의 내부가 다른 집합과 만난다는 조건 아래 성립한다. 판정은 가장 가까운 점의 등식으로도 적을 수 있다.
requires: [standard-inner-product, euclidean-metric-on-rn, convex-set, subgradient, first-order-optimality-and-normal-cone, interior-and-closure, minimizers-of-closed-convex-functions, convex-function, projection-onto-a-closed-convex-set, open-ball, subgradient-sum-and-chain-rule]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Theorem 3.17 p.37"
    checked: original
    note: "Theorem 3.17 은 정의역의 내부와 제약 집합의 내부가 만난다고 가정하고 (2)의 판정을 증명 없이 적는다. 이 항목은 한쪽의 내부만 쓰는 조건으로 적고 합의 규칙에서 증명한다."
  - ref: khademi-azarshab-duality-zoo
    loc: "5.3 Subdifferential calculus, Property 5.8 다음 문단 p.14, 8.3 Supergradients and inexact subproblems, Property 8.6 p.27"
    checked: original
    note: "Property 8.6 은 유한 개의 아핀 함수의 최솟값인 오목함수를 닫힌 볼록집합 위에서 최대로 만드는 점을, 부분기울기에 해당하는 집합이 법선 뿔과 만난다는 것으로 판정한다. 부호를 바꾸면 (2)의 특수한 경우이다. (4)의 두 집합은 Property 5.8 다음 문단의 두 원판과 좌표의 순서만 다르다. 출처는 교집합의 법선 뿔이 두 법선 뿔의 합과 다르다는 예로 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D$와 $K$는 $\mathbb{R}^n$의 [[convex-set|볼록집합]]이고 $f : D \to \mathbb{R}$는 함수이며 $p \in D \cap K$이다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고 $N_K(p)$는 [[first-order-optimality-and-normal-cone|법선 뿔]]이다. 내부 $\operatorname{Int} K$는 [[interior-and-closure|내부와 폐포]]의 것이다. $p$가 $D \cap K$에서 $f$의 최소점이라는 것은 $p$가 제한 $f|_{D \cap K}$의 [[minimizers-of-closed-convex-functions|최소점]]이라는 뜻이다. 다음 조건을 생각한다.

- (가) $p$는 $D \cap K$에서 $f$의 최소점이다.
- (나) $-z \in N_K(p)$인 $z \in \partial f(p)$가 있다. 곧 어떤 $z \in \partial f(p)$가 모든 $x \in K$에서 $\langle z, x - p \rangle \ge 0$이다.

다음이 성립한다.

1. (늘 성립하는 쪽) (나)이면 (가)이다. $f$가 볼록이라고 가정하지 않는다.
2. (판정) $f$가 [[convex-function|볼록]]이고, $\operatorname{Int} D \cap K \ne \emptyset$이거나 $D \cap \operatorname{Int} K \ne \emptyset$이라 하자. 그러면 (가)와 (나)는 서로 같은 말이다. 특히 $D$가 열린집합이면 이 조건은 저절로 성립하고, $K$의 내부는 공집합이어도 된다.
3. (가장 가까운 점으로 적기) $K$가 닫힌집합이고 $\alpha > 0$이라 하자. $z \in \mathbb{R}^n$에 대하여 $-z \in N_K(p)$인 것은 정확히 $p = \operatorname{near}_K(p - \alpha z)$일 때이다. $\operatorname{near}_K$는 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다. 따라서 (나)는 $p = \operatorname{near}_K(p - \alpha z)$인 $z \in \partial f(p)$가 있다는 것과 같다.
4. (조건을 뺀 경우) $\mathbb{R}^2$에서 $K$와 $D$를 반지름이 $1$이고 중심이 각각 $(0, 1)$, $(0, -1)$인 [[open-ball|닫힌 공]]이라 하고 $f : D \to \mathbb{R}$를 $f(x) = x_1$로 정하자. $f$는 볼록이고 $p = 0_{\mathbb{R}^2}$은 $D \cap K$에서 $f$의 최소점이며 $\partial f(p) \ne \emptyset$이지만 (나)는 거짓이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. Let $D$ and $K$ be convex subsets of $\mathbb{R}^n$, $f : D \to \mathbb{R}$ a function and $p \in D \cap K$. $\partial f(p)$ is the set of all subgradients and $N_K(p)$ is the normal cone. The interior $\operatorname{Int} K$ is as defined earlier. To say that $p$ is a minimizer of $f$ on $D \cap K$ means that $p$ is a minimizer of the restriction $f|_{D \cap K}$. Consider the following conditions.

- (a) $p$ is a minimizer of $f$ on $D \cap K$.
- (b) There is $z \in \partial f(p)$ with $-z \in N_K(p)$. That is, some $z \in \partial f(p)$ satisfies $\langle z, x - p \rangle \ge 0$ for all $x \in K$.

The following hold.

1. (The direction that always holds) (b) implies (a). Convexity of $f$ is not assumed.
2. (Criterion) Let $f$ be convex, and let $\operatorname{Int} D \cap K \ne \emptyset$ or $D \cap \operatorname{Int} K \ne \emptyset$. Then (a) and (b) are equivalent. In particular, if $D$ is open the condition holds automatically, and the interior of $K$ may be empty.
3. (In terms of nearest points) Let $K$ be closed and $\alpha > 0$. For $z \in \mathbb{R}^n$ one has $-z \in N_K(p)$ if and only if $p = \operatorname{near}_K(p - \alpha z)$, where $\operatorname{near}_K$ is the nearest point. Hence (b) is equivalent to the existence of $z \in \partial f(p)$ with $p = \operatorname{near}_K(p - \alpha z)$.
4. (Without the condition) In $\mathbb{R}^2$ let $K$ and $D$ be the closed balls of radius $1$ with centers $(0, 1)$ and $(0, -1)$, and define $f : D \to \mathbb{R}$ by $f(x) = x_1$. Then $f$ is convex, $p = 0_{\mathbb{R}^2}$ is a minimizer of $f$ on $D \cap K$ and $\partial f(p) \ne \emptyset$, but (b) is false.
:::

## 직관

울타리 $K$ 안에서 가장 낮은 곳을 찾는다고 합시다. 매끈한 땅이라면 내려가고 싶은 방향은 $-\operatorname{grad} f(p)$ 하나이고, 그 방향이 울타리를 똑바로 밀고 있으면 더 갈 데가 없습니다. 땅이 꺾여 있으면 받치는 판이 여럿이고 판마다 내려가는 방향이 다릅니다. 이 가운데 하나라도 울타리를 똑바로 밀면 그 자리가 가장 낮다는 것이 (1)입니다. 판 하나가 울타리 안의 모든 점에서 $p$보다 낮지 않고, 땅은 그 판 위에 있기 때문입니다.

(2)는 거꾸로 가장 낮은 곳에는 그런 판이 반드시 있다고 말합니다. 여기에는 조건이 필요합니다. $f$의 정의역과 울타리가 가장자리에서만 닿으면, 갈 수 있는 점이 거의 없어서 최소점이 되기는 쉽지만 그 까닭을 판 하나와 울타리 하나로 나누어 설명할 수 없을 때가 있습니다.

(3)은 이 판정을 계산할 수 있는 꼴로 바꿉니다. $p$에서 $-z$ 쪽으로 한 걸음 나갔다가 울타리 안의 가장 가까운 점으로 돌아왔을 때 제자리이면 최소점입니다. 다만 $z$를 아무렇게나 골라서는 안 되고, 알맞은 $z$가 있다는 말입니다.

## 증명

:::idea
$K$에서 값이 $0$인 함수를 $f$에 더하면 $f|_{D \cap K}$이고, 더한 함수의 $p$에서의 부분기울기 전체는 $N_K(p)$이다. 최소점이라는 것은 영벡터가 부분기울기라는 것이므로, 합의 규칙이 영벡터를 두 몫으로 나누어 준다.
:::

:::hint
$K$에서 값이 $0$인 함수의 부분기울기는 [[subgradient|부분기울기]]의 (7)의 (i)에 있다.
:::

:::hint
(3)은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (5)에 $x = p - \alpha z$, $w = p$를 넣는다.
:::

:::proof
**(1).** $x \in D \cap K$이면 $f(x) \ge f(p) + \langle z, x - p \rangle \ge f(p)$이다.

**(2).** (1)에 의해 (가)이면 (나)인 것만 보이면 된다. $o : K \to \mathbb{R}$를 값이 $0$인 함수라 하자. $f + o : D \cap K \to \mathbb{R}$는 $f|_{D \cap K}$이고, 부분기울기의 (2)의 (i)에 의해 (가)는 $0_{\mathbb{R}^n} \in \partial(f + o)(p)$라는 것이다. $f$와 $o$는 볼록이고 가정이 [[subgradient-sum-and-chain-rule|부분기울기의 계산 법칙]]의 (2)의 (ii)의 조건이므로, $0_{\mathbb{R}^n} = z + w$인 $z \in \partial f(p)$와 $w \in \partial o(p)$가 있다. 부분기울기의 (7)의 (i)에 의해 $\partial o(p) = N_K(p)$이므로 $-z = w \in N_K(p)$이다. $D$가 열린집합이면 $p \in \operatorname{Int} D \cap K$이다.

**(3).** 일계 최적성 조건과 법선 뿔의 (5)에 의해 $p = \operatorname{near}_K(p - \alpha z)$인 것은 정확히 $(p - \alpha z) - p = -\alpha z \in N_K(p)$일 때이다. $N_K(p)$는 볼록 뿔이고 $\alpha > 0$이므로, 이것은 $-z \in N_K(p)$와 같다.

**(4).** $x \in K \cap D$이면 $x_1^2 + (x_2 - 1)^2 \le 1$과 $x_1^2 + (x_2 + 1)^2 \le 1$을 더해 $2x_1^2 + 2x_2^2 \le 0$을 얻으므로 $D \cap K = \{0_{\mathbb{R}^2}\}$이고, $p$는 $D \cap K$에서 $f$의 최소점이다. $f$는 $\mathbb{R}^2$에서 정의한 일차함수의 제한이므로 볼록이고, 부분기울기의 (3)의 (ii)에 의해 $\partial f(p) = \{e_1 + w : w \in N_D(p)\}$이다.

$z \in N_K(p)$이면 $z_1 = 0$이다. $K$의 원소 $(0, 1) + v$($\lVert v \rVert \le 1$)에서 $z_2 + \langle z, v \rangle \le 0$이고, $z \ne 0_{\mathbb{R}^2}$일 때 $v = \lVert z \rVert^{-1}z$를 넣으면 $z_2 + \lVert z \rVert \le 0$, 곧 $\lVert z \rVert \le -z_2$이기 때문이다. $D$는 $K$를 $x$에서 $-x$로 옮긴 것이므로 $N_D(p)$의 원소도 첫째 성분이 $0$이다. 따라서 $\partial f(p)$의 모든 원소는 첫째 성분이 $1$이고, 그 부호를 바꾼 것은 $N_K(p)$에 들지 않는다.
:::

## 예시와 반례

:::example[꺾인 함수를 반직선 위에서 최소로]
$D = \mathbb{R}$에서 $f(x) = |x - 1|$이고 $K = \{x \in \mathbb{R} : x \ge 2\}$라 합시다. $p = 2$에서 $\partial f(2) = \{1\}$이고 $N_K(2) = \{w : w \le 0\}$입니다. $-1 \in N_K(2)$이므로 $2$는 $K$에서 $f$의 최소점입니다. $\alpha = 1$로 (3)을 확인하면 $\operatorname{near}_K(2 - 1) = 2$입니다.
:::

:::example[모든 부분기울기가 되는 것은 아니다]
$\mathbb{R}^2$에서 $f(x) = |x_1| + x_2$이고 $K = \{x : x_2 \ge 0\}$이라 합시다. $p = 0_{\mathbb{R}^2}$에서 $\partial f(p) = \{(m, 1) : -1 \le m \le 1\}$이고 $N_K(p) = \{(0, s) : s \le 0\}$입니다. $z = (0, 1)$이 (나)를 만족하므로 $p$는 $K$에서 $f$의 최소점입니다. 그러나 $z = (1, 1)$로는 $\operatorname{near}_K(p - z) = (-1, 0)$이어서 제자리로 돌아오지 않습니다. (나)와 (3)은 알맞은 $z$가 하나 있다는 말입니다.
:::

:::counterexample[부분기울기가 없는 최소점]
$D = \{x \in \mathbb{R} : x \ge 0\}$에서 $f(x) = -\sqrt{x}$이고 $K = \{x \in \mathbb{R} : x \le 0\}$이라 합시다. $D \cap K = \{0\}$이므로 $0$은 최소점이지만, 부분기울기의 (7)의 (ii)에 의해 $\partial f(0) = \emptyset$이어서 (나)는 거짓입니다. $\operatorname{Int} D \cap K$와 $D \cap \operatorname{Int} K$는 모두 공집합입니다.
:::

## 확인 질문

:::check[울타리가 없을 때]
$K = \mathbb{R}^n$이면 (2)는 무엇이 됩니까?

---

$N_{\mathbb{R}^n}(p) = \{0_{\mathbb{R}^n}\}$이므로 (나)는 $0_{\mathbb{R}^n} \in \partial f(p)$이고, 부분기울기의 (2)의 (i)의 판정입니다. $D$가 공집합이 아니므로 조건은 저절로 성립합니다.
:::

:::check[울타리가 한 점일 때]
$K = \{p\}$이고 $D$가 열린집합이면 (나)를 만족하는 $z$는 무엇입니까?

---

$\partial f(p)$의 모든 원소입니다. $N_{\{p\}}(p) = \mathbb{R}^n$이기 때문입니다. $f$가 볼록이면 $p$는 정의역의 내부의 점이므로 $\partial f(p)$는 공집합이 아닙니다.
:::
