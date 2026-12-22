---
title: 점과 닫힌 볼록집합의 분리
title_en: Separation of a Point and a Closed Convex Set
aliases: [볼록집합 밖의 점의 분리, separation of a point from a closed convex set]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 닫힌 볼록집합과 그 밖의 점 하나는 초평면으로 엄격하게 분리된다. 분리하는 벡터는 가장 가까운 점에서 그 점으로 가는 벡터로 잡을 수 있고, 단위벡터로 잡으면 두 쪽의 내적 값의 간격이 점과 집합 사이의 거리이다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, projection-onto-a-closed-convex-set, distance-to-a-set, half-space, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Corollary 3.10 과 증명의 개요, p.30; Lemma 3.11 의 증명, p.31"
    checked: original
    note: "출처의 Corollary 3.10 은 서로소인 두 닫힌 볼록집합 가운데 하나가 콤팩트이면 엄격하게 분리된다는 것이고, 이 항목은 콤팩트 집합이 한 점인 경우이다. 출처의 'strictly' 는 두 열린 반공간에 하나씩 든다는 뜻이다. 출처의 증명은 두 집합을 조금 부풀려 열린 볼록집합의 분리로 옮긴다. 이 항목은 가장 가까운 점의 판정에서 바로 얻는다. Lemma 3.11 의 증명은 유한 개의 점의 볼록 껍질과 그 밖의 한 점에 Corollary 3.10 을 쓴다. 이 항목의 (1)에서 닫힌 볼록집합이 그런 볼록 껍질인 경우이다."
  - ref: kager-farkas-closed-cones
    loc: "Proof of Farkas' lemma, p.2"
    checked: original
    note: "출처는 유한생성 볼록 뿔과 그 밖의 점 b 에 대하여, b 에 가장 가까운 뿔의 점 v 를 잡고 벡터 v − b 로 분리한다. 이 항목의 (1)은 닫힌 볼록집합에서 부호를 바꾼 벡터 x − w 로 같은 일을 한다."
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Proposition 3.12 와 증명, p.31"
    checked: original
    note: "출처는 꼭짓점이 원점인 닫힌 볼록 뿔과 그 밖의 점을 원점을 지나는 초평면으로 분리한다. 사분면을 다루는 '사분면과 밖의 점'에서 엄격한 분리의 앞쪽 초평면이 원점을 지난다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $K$는 $\mathbb{R}^n$의 공집합이 아닌 닫힌 [[convex-set|볼록집합]]이고 $x \in \mathbb{R}^n$, $x \notin K$라 하자. 가장 가까운 점 $\operatorname{near}_K(x)$는 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 것이고, $\operatorname{dist}(x, K)$는 [[distance-to-a-set]]의 것이며, "엄격하게 분리한다"는 [[half-space|초평면과 반공간]]의 것이다. 다음이 성립한다.

1. (가장 가까운 점이 정하는 벡터) $w = \operatorname{near}_K(x)$, $a = x - w$로 두면 $a \ne 0_{\mathbb{R}^n}$이고, 모든 $y \in K$에서
   $$
   \begin{aligned}
   \langle a, y \rangle &\le \langle a, w \rangle \\
   &= \langle a, x \rangle - \lVert a \rVert^2 \\
   &< \langle a, x \rangle
   \end{aligned}
   $$
   이다. 따라서 $a$는 $K$와 $\{x\}$를 엄격하게 분리한다.
2. (단위벡터) $\lVert u \rVert = 1$이고 모든 $y \in K$에서
   $$
   \langle u, y \rangle \le \langle u, x \rangle - \operatorname{dist}(x, K)
   $$
   인 $u \in \mathbb{R}^n$이 있다. 여기서 $\operatorname{dist}(x, K) > 0$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. Let $K$ be a nonempty closed convex subset of $\mathbb{R}^n$ and let $x \in \mathbb{R}^n$, $x \notin K$. The nearest point $\operatorname{near}_K(x)$ is as in the entry on projection onto a closed convex set, $\operatorname{dist}(x, K)$ is the distance from a point to a set, and "strictly separates" is as in the entry on hyperplanes and half-spaces. The following hold.

1. (The vector given by the nearest point) Put $w = \operatorname{near}_K(x)$ and $a = x - w$. Then $a \ne 0_{\mathbb{R}^n}$, and for all $y \in K$
   $$
   \begin{aligned}
   \langle a, y \rangle &\le \langle a, w \rangle \\
   &= \langle a, x \rangle - \lVert a \rVert^2 \\
   &< \langle a, x \rangle.
   \end{aligned}
   $$
   Hence $a$ strictly separates $K$ and $\{x\}$.
2. (Unit vector) There is $u \in \mathbb{R}^n$ with $\lVert u \rVert = 1$ such that for all $y \in K$
   $$
   \langle u, y \rangle \le \langle u, x \rangle - \operatorname{dist}(x, K).
   $$
   Here $\operatorname{dist}(x, K) > 0$.
:::

## 직관

볼록집합 밖에 서서 가장 가까운 점 $w$를 바라봅시다. $w$를 지나고 시선에 수직인 벽을 세우면, 볼록집합의 점은 모두 벽 위나 벽 너머에 있습니다. 벽의 이쪽으로 튀어나온 점이 있다면 $w$에서 그 점 쪽으로 조금 움직여 나에게 더 가까운 점을 얻게 되기 때문입니다. $a = x - w$가 벽에 수직인 벡터이고, $\langle a, y \rangle \le \langle a, w \rangle$가 "벽 위나 벽 너머에 있다"는 말입니다.

$K$에 대한 가정 가운데 볼록이라는 것은 벽의 이쪽으로 튀어나온 점이 없다는 데 쓰이고, 닫혀 있다는 것은 가장 가까운 점이 있다는 데 쓰입니다.

## 증명

:::idea
가장 가까운 점을 내적으로 판정하는 부등식을 $a = x - w$로 다시 적으면 (1)이다. (2)는 $a$를 그 길이로 나눈다.
:::

:::hint
$\langle x - w, y - w \rangle \le 0$에서 $\langle a, y \rangle$와 $\langle a, w \rangle$를 비교해 봅니다. $x = w + a$이므로 $\langle a, x \rangle$는 얼마입니까?
:::

:::proof
**(1)의 증명.** $w \in K$이고 $x \notin K$이므로 $a = x - w \ne 0_{\mathbb{R}^n}$이고 $\lVert a \rVert > 0$이다. $y \in K$이면 닫힌 볼록집합으로의 사영의 (2)에 의해 $\langle a, y - w \rangle \le 0$, 곧 $\langle a, y \rangle \le \langle a, w \rangle$이다. 또 $w = x - a$이므로 $\langle a, w \rangle = \langle a, x \rangle - \lVert a \rVert^2 < \langle a, x \rangle$이다. $\beta_1 = \langle a, w \rangle$, $\beta_2 = \langle a, x \rangle$로 두면 엄격한 분리의 정의가 성립한다.

**(2)의 증명.** 같은 $a$로 $u = \lVert a \rVert^{-1}a$로 두면 [[norm-in-inner-product-space|내적공간의 노름]]의 (4)에 의해 $\lVert u \rVert = 1$이다. (1)의 부등식 $\langle a, y \rangle \le \langle a, x \rangle - \lVert a \rVert^2$에 $\lVert a \rVert^{-1} > 0$을 곱하면 $\langle u, y \rangle \le \langle u, x \rangle - \lVert a \rVert$이고, 닫힌 볼록집합으로의 사영의 (1)에 의해 $\lVert a \rVert = \operatorname{dist}(x, K)$이다.
:::

## 예시와 반례

:::example[사분면과 밖의 점]
$\mathbb{R}^2$에서 $K = \{y : y_1 \le 0,\ y_2 \le 0\}$이고 $x = (3, 4)$라 합시다. $w = 0_{\mathbb{R}^2}$으로 두면 $y \in K$에서 $\langle x, y \rangle = 3y_1 + 4y_2 \le 0$이므로 $w = \operatorname{near}_K(x)$입니다. $a = (3, 4)$이고 모든 $y \in K$에서 $\langle a, y \rangle \le 0 < 25 = \langle a, x \rangle$입니다. 단위벡터로 바꾸면 $u = \bigl(\tfrac{3}{5}, \tfrac{4}{5}\bigr)$이고 $\langle u, x \rangle = 5 = \operatorname{dist}(x, K)$입니다.
:::

:::example[분리하는 다른 벡터]
앞의 예에서 $K$와 $\{x\}$를 엄격하게 분리하는 벡터는 $a$의 양수배만이 아닙니다. $b = (1, 0)$도 모든 $y \in K$에서 $\langle b, y \rangle \le 0 < 3 = \langle b, x \rangle$입니다. 단위벡터 $b$로 얻는 간격 $3$은 거리 $5$보다 작습니다.
:::

:::counterexample[닫혀 있지 않은 볼록집합]
$\mathbb{R}^1$에서 $K = \{te_1 : t < 0\}$이고 $x = 0_{\mathbb{R}^1}$이면 $x \notin K$이지만 $\operatorname{dist}(x, K) = 0$이고 $K$에 $x$와 가장 가까운 점이 없습니다. $e_1$은 $K$와 $\{x\}$를 분리하지만, 초평면과 반공간의 (4)의 (ii)에 의해 둘을 엄격하게 분리하는 벡터는 없습니다.
:::

## 확인 질문

:::check[간격이 거리보다 클 수 있는가]
단위벡터 $u$가 어떤 실수 $\delta$와 모든 $y \in K$에서 $\langle u, y \rangle \le \langle u, x \rangle - \delta$를 만족하면 $\delta$는 $\operatorname{dist}(x, K)$보다 클 수 있습니까?

---

없습니다. $y = \operatorname{near}_K(x)$를 넣으면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\delta \le \langle u, x - y \rangle \le \lVert x - y \rVert = \operatorname{dist}(x, K)$입니다. (2)의 $u$는 가장 큰 간격을 줍니다.
:::

:::check[같은 초평면의 두 쪽]
(1)에서 $\{y : \langle a, y \rangle = \langle a, w \rangle\}$와 $\{y : \langle a, y \rangle = \langle a, x \rangle\}$는 각각 어떤 점을 지납니까? $K$와 만날 수 있는 것은 어느 쪽입니까?

---

앞의 초평면은 $w$를, 뒤의 초평면은 $x$를 지납니다. $w \in K$이므로 앞의 것은 $K$와 만나고, 모든 $y \in K$에서 $\langle a, y \rangle < \langle a, x \rangle$이므로 뒤의 것은 $K$와 만나지 않습니다.
:::
