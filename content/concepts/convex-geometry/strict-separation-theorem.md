---
title: 콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리
title_en: Strict Separation of a Compact and a Closed Convex Set
aliases: [엄격한 분리 정리, 강한 분리, strict separation theorem, strong separation]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 서로소인 두 닫힌 볼록집합 가운데 하나가 콤팩트이면, 두께가 있는 띠를 사이에 끼울 수 있다는 뜻으로 엄격하게 분리된다. 두 집합 사이의 거리를 주는 두 점을 잇는 벡터가 분리한다. 둘 다 닫혀 있기만 하면 엄격한 분리가 안 될 수 있다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, compact-space, half-space, separation-of-a-point-and-a-closed-convex-set, distance-to-a-set, subspace-and-continuity, heine-borel-in-rn, projection-onto-a-closed-convex-set, continuity-of-maps-into-rn, open-and-closed-sets-of-reals, continuity-criteria, archimedean-property]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, 첫 문단, p.23; Corollary 3.9 뒤의 주의와 Corollary 3.10, 증명의 개요, pp.29–30"
    checked: original
    note: "출처는 (1)과 (2)의 경우를 Corollary 3.10 으로 진술하고 증명의 개요를 적는다. 두 집합 사이의 거리를 주는 두 점이 있다는 것까지는 이 항목과 같고, 그 뒤 출처는 두 집합을 거리의 절반보다 작은 ε 만큼 부풀린 열린 볼록집합을 분리한다. 이 항목은 두 점을 잇는 벡터가 분리한다는 것을 가장 가까운 점의 판정으로 보인다. 출처는 닫힌 볼록집합에서는 엄격한 분리가 안 될 수 있다고 주의하고 예는 들지 않는다. (3)이 그 예이다. 3.1절의 첫 문단은 서로소인 두 볼록집합이 두 열린 반평면에 하나씩 들지 않을 수 있고, 둘 다 닫혀 있고 유계가 아닐 때 그런 일이 있다고 하며 예는 '(find an example)' 로 독자에게 맡긴다."
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Theorem 2.9, p.19"
    checked: original
    note: "출처는 둘 다 닫혀 있고 하나가 콤팩트이면 두 집합의 내적 값 사이에 양수 ε 만큼의 간격이 있게 분리된다고 진술하고 증명은 적지 않는다. 이 간격이 이 사이트의 엄격한 분리의 뜻이다. Figure 2.3 은 볼록이 아니면 분리가 안 될 수 있다는 그림이다. 반례 '볼록이 아닌 콤팩트 집합'이 같은 현상을 직선 위의 두 점과 가운데 점으로 보인다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 볼록집합은 [[convex-set]]의 것이고, 콤팩트 부분집합은 [[compact-space]]의 것이며, "분리한다"와 "엄격하게 분리한다"는 [[half-space|초평면과 반공간]]의 것이다. 다음이 성립한다.

1. (엄격한 분리) $A$, $B$가 $\mathbb{R}^n$의 공집합이 아닌 볼록집합이고 $A \cap B = \emptyset$이며, $A$는 콤팩트이고 $B$는 닫힌집합이라 하자. 그러면 모든 $x \in A$와 모든 $y \in B$에서 $\lVert p - q \rVert \le \lVert x - y \rVert$인 $p \in A$와 $q \in B$가 있다. 이런 $p$, $q$를 하나씩 잡고 $a = q - p$로 두면 $a \ne 0_{\mathbb{R}^n}$이고, 모든 $x \in A$와 모든 $y \in B$에서
   $$
   \begin{aligned}
   \langle a, x \rangle &\le \langle a, p \rangle \\
   &< \langle a, p \rangle + \lVert a \rVert^2 \\
   &= \langle a, q \rangle \le \langle a, y \rangle
   \end{aligned}
   $$
   이다. 따라서 $a$는 $A$와 $B$를 엄격하게 분리한다.
2. (차례를 바꾼 경우) $A$, $B$가 $\mathbb{R}^n$의 공집합이 아닌 서로소인 닫힌 볼록집합이고 둘 가운데 적어도 하나가 콤팩트이면, $A$와 $B$를 엄격하게 분리하는 벡터가 있다.
3. (콤팩트를 빼면) $\mathbb{R}^2$에서 $L = \{x : x_2 \le 0\}$과 $D = \{x : x_1 > 0,\ x_1 x_2 \ge 1\}$은 공집합이 아닌 서로소인 닫힌 볼록집합이고 $e_2 = (0, 1)$은 $L$과 $D$를 분리하지만, $L$과 $D$를 엄격하게 분리하는 벡터는 없다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. The open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in the entry on open balls. Convex sets and compact subsets are as in their own entries, and "separates" and "strictly separates" are as in the entry on hyperplanes and half-spaces. The following hold.

1. (Strict separation) Let $A$, $B$ be nonempty convex subsets of $\mathbb{R}^n$ with $A \cap B = \emptyset$, where $A$ is compact and $B$ is closed. Then there are $p \in A$ and $q \in B$ with $\lVert p - q \rVert \le \lVert x - y \rVert$ for all $x \in A$ and all $y \in B$. For any such $p$ and $q$ put $a = q - p$. Then $a \ne 0_{\mathbb{R}^n}$, and for all $x \in A$ and all $y \in B$
   $$
   \begin{aligned}
   \langle a, x \rangle &\le \langle a, p \rangle \\
   &< \langle a, p \rangle + \lVert a \rVert^2 \\
   &= \langle a, q \rangle \le \langle a, y \rangle.
   \end{aligned}
   $$
   Hence $a$ strictly separates $A$ and $B$.
2. (Either order) If $A$, $B$ are nonempty disjoint closed convex subsets of $\mathbb{R}^n$ and at least one of them is compact, then there is a vector that strictly separates $A$ and $B$.
3. (Without compactness) In $\mathbb{R}^2$, the sets $L = \{x : x_2 \le 0\}$ and $D = \{x : x_1 > 0,\ x_1 x_2 \ge 1\}$ are nonempty disjoint closed convex sets and $e_2 = (0, 1)$ separates $L$ and $D$, but no vector strictly separates $L$ and $D$.
:::

## 직관

두 집합 사이의 가장 짧은 다리 $p$–$q$를 놓습니다. 다리의 양 끝에 다리와 수직인 벽을 하나씩 세우면, $A$는 $p$ 쪽 벽을, $B$는 $q$ 쪽 벽을 넘어 다리 쪽으로 나오지 않습니다. $p$는 $A$에서 $q$에 가장 가까운 점이고 $q$는 $B$에서 $p$에 가장 가까운 점이라, 두 벽 모두 [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]에서 본 벽이기 때문입니다. 두 벽 사이의 거리는 다리의 길이이고, 두 집합이 서로소이므로 그 길이는 양수입니다.

콤팩트라는 가정은 가장 짧은 다리가 있다는 데 쓰입니다. (3)의 두 집합은 오른쪽으로 갈수록 한없이 가까워지기만 하고 만나지 않습니다. 가장 짧은 다리가 없고, 띠를 끼울 자리도 없습니다.

## 증명

:::idea
$x$와 $B$ 사이의 거리는 $x$의 연속함수이므로 콤팩트 집합 $A$의 어떤 점 $p$에서 최소이다. $q = \operatorname{near}_B(p)$로 두면 $p = \operatorname{near}_A(q)$이기도 하다. 양쪽에 가장 가까운 점의 판정을 쓴다. (3)은 두 집합에 거리가 얼마든지 작은 점의 쌍이 있다는 것을 보인다.
:::

:::hint
$p \in A$, $q \in B$가 거리를 가장 작게 하면, $B$를 잊고 $q$를 고정했을 때 $p$는 $A$의 점 가운데 어떤 점입니까? 거꾸로 $p$를 고정하면 $q$는 어떤 점입니까?
:::

:::proof
**(1)의 증명.** [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 $x \in A$에서의 값이 $\operatorname{dist}(x, B)$인 함수는 연속이다. $A$는 공집합이 아닌 콤팩트 집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해, 모든 $x \in A$에서 $\operatorname{dist}(p, B) \le \operatorname{dist}(x, B)$인 $p \in A$가 있다. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (1)을 $B$와 $p$에 써서 $q = \operatorname{near}_B(p)$로 두면, 점과 집합 사이의 거리의 (1)에 의해 모든 $x \in A$, $y \in B$에서
$$
\begin{aligned}
\lVert p - q \rVert &= \operatorname{dist}(p, B) \\
&\le \operatorname{dist}(x, B) \le \lVert x - y \rVert
\end{aligned}
$$
이다.

이제 $p \in A$와 $q \in B$가 모든 $x \in A$, $y \in B$에서 $\lVert p - q \rVert \le \lVert x - y \rVert$를 만족하는 점이라 하고 $a = q - p$로 두자. $A \cap B = \emptyset$이므로 $a \ne 0_{\mathbb{R}^n}$이다. $x = p$로 두면 모든 $y \in B$에서 $\lVert p - q \rVert \le \lVert p - y \rVert$이므로 $q = \operatorname{near}_B(p)$이다. 하이네–보렐 정리의 (3)에 의해 $A$는 닫힌집합이고, $y = q$로 두면 모든 $x \in A$에서 $\lVert q - p \rVert \le \lVert q - x \rVert$이므로 $p = \operatorname{near}_A(q)$이다. 닫힌 볼록집합으로의 사영의 (2)에 의해 모든 $y \in B$에서 $\langle p - q, y - q \rangle \le 0$, 곧 $\langle a, q \rangle \le \langle a, y \rangle$이고, 모든 $x \in A$에서 $\langle q - p, x - p \rangle \le 0$, 곧 $\langle a, x \rangle \le \langle a, p \rangle$이다. $q = p + a$이므로 $\langle a, q \rangle = \langle a, p \rangle + \lVert a \rVert^2 > \langle a, p \rangle$이다. $\beta_1 = \langle a, p \rangle$, $\beta_2 = \langle a, q \rangle$로 두면 엄격한 분리의 정의가 성립한다.

**(2)의 증명.** $A$가 콤팩트이면 (1)이다. $B$가 콤팩트이면 (1)에 의해 $B$와 $A$를 엄격하게 분리하는 벡터 $a$가 있고, 초평면과 반공간의 정의의 마지막 문장에 의해 $-a$는 $A$와 $B$를 엄격하게 분리한다.

**(3)의 증명.** $0_{\mathbb{R}^2} \in L$이고 $(1, 1) \in D$이다. $L$은 닫힌 반공간이므로 초평면과 반공간의 (1)에 의해 닫힌 볼록집합이다. $x \in D$이면 $x_2 \ge x_1^{-1} > 0$이므로 $L \cap D = \emptyset$이다. $x_1 = 0$이면 $x_1 x_2 = 0 < 1$이므로
$$
\begin{aligned}
D = {}&\{x : x_1 \ge 0\} \\
&\cap \{x : x_1 x_2 \ge 1\}
\end{aligned}
$$
이다. 앞의 것은 닫힌 반공간이다. $x$에서의 값이 $x_1 x_2$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이므로, [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (2)와 [[continuity-criteria|연속의 판정]]의 (1)에 의해 뒤의 것도 닫힌집합이다. 따라서 $D$는 닫힌집합이다.

$D$는 볼록이다. $x, y \in D$이고 $0 \le t \le 1$이라 하고 $z = (1 - t)x + ty$로 두자. $1 - t$와 $t$는 $0$ 이상이고 적어도 하나는 양수이므로 $z_1 = (1 - t)x_1 + ty_1 > 0$이다. $s = x_1 y_1^{-1} > 0$으로 두면 $x_2 \ge x_1^{-1}$이고 $y_2 \ge y_1^{-1}$이므로
$$
\begin{aligned}
x_1 y_2 + y_1 x_2 &\ge s + s^{-1} \\
&= 2 + s^{-1}(s - 1)^2 \ge 2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
z_1 z_2 = {}&(1 - t)^2 x_1 x_2 + t^2 y_1 y_2 \\
&+ t(1 - t)(x_1 y_2 + y_1 x_2) \\
\ge {}&(1 - t)^2 + t^2 + 2t(1 - t) = 1
\end{aligned}
$$
이고 $z \in D$이다.

$x \in L$, $y \in D$이면 $\langle e_2, x \rangle = x_2 \le 0 < y_2 = \langle e_2, y \rangle$이므로 $e_2$는 $L$과 $D$를 분리한다. 모든 자연수 $k$에서 $(k, 0) \in L$이고 $(k, \tfrac{1}{k}) \in D$이며 두 점 사이의 거리는 $\tfrac{1}{k}$이다. [[archimedean-property|아르키메데스 성질]]에 의해 실수 $\delta > 0$마다 $\tfrac{1}{k} < \delta$인 자연수 $k$가 있으므로, 초평면과 반공간의 (4)의 (ii)에 의해 $L$과 $D$를 엄격하게 분리하는 벡터는 없다.
:::

## 예시와 반례

:::example[원판과 직선]
$\mathbb{R}^2$에서 $A = C(0_{\mathbb{R}^2}, 1)$과 $B = \{y : 3y_1 + 4y_2 = 10\}$을 봅시다. $A$는 콤팩트이고 $B$는 닫혀 있지만 유계가 아닙니다. $B$에서 원점에 가장 가까운 점은 $q = \bigl(\tfrac{6}{5}, \tfrac{8}{5}\bigr)$이고 $\lVert q \rVert = 2$입니다. $p = \tfrac{1}{2}q = \bigl(\tfrac{3}{5}, \tfrac{4}{5}\bigr)$로 두면 $a = q - p = \bigl(\tfrac{3}{5}, \tfrac{4}{5}\bigr)$이고, 모든 $x \in A$, $y \in B$에서 $\langle a, x \rangle \le 1 < 2 = \langle a, y \rangle$입니다. $a$가 단위벡터이므로 $\lVert x - y \rVert \ge \langle a, y - x \rangle \ge 1 = \lVert p - q \rVert$이고, $p$와 $q$는 (1)의 두 점입니다.
:::

:::example[가장 가까운 쌍이 여럿인 경우]
$\mathbb{R}^2$에서 $A = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$과 $B = \{x : 2 \le x_1 \le 3,\ 0 \le x_2 \le 1\}$은 둘 다 콤팩트입니다. $0 \le s \le 1$인 모든 $s$에서 $p = (1, s)$, $q = (2, s)$가 (1)의 조건을 만족합니다. $p$와 $q$는 하나로 정해지지 않지만 $a = q - p = (1, 0)$은 모두 같습니다.
:::

:::counterexample[볼록이 아닌 콤팩트 집합]
$\mathbb{R}^1$에서 $A = \{-e_1, e_1\}$과 $B = \{0_{\mathbb{R}^1}\}$은 서로소인 콤팩트 집합이지만, 영벡터가 아닌 $a = a_1 e_1$에 대하여 $\langle a, e_1 \rangle$과 $\langle a, -e_1 \rangle$ 가운데 하나는 양수이고 하나는 음수입니다. 그래서 $A$와 $B$를 분리하는 벡터조차 없습니다. $A$가 볼록이 아닙니다.
:::

## 확인 질문

:::check[두 쌍이 주는 벡터]
(1)의 조건을 만족하는 $p$, $q$와 $p'$, $q'$이 있으면 $q - p = q' - p'$입니까?

---

그렇습니다. $a = q - p$, $a' = q' - p'$이면 $\lVert a \rVert = \lVert a' \rVert$입니다. $x = p'$, $y = q'$을 (1)의 부등식에 넣으면 $\langle a, a' \rangle = \langle a, q' \rangle - \langle a, p' \rangle \ge \lVert a \rVert^2$입니다. 따라서 $\lVert a - a' \rVert^2 = 2\lVert a \rVert^2 - 2\langle a, a' \rangle \le 0$이고 $a = a'$입니다.
:::

:::check[닫혀 있지 않은 상대]
$A$가 콤팩트이고 $B$가 닫혀 있지 않은 볼록집합이면, $A$와 $B$가 서로소이더라도 엄격한 분리가 안 될 수 있습니까?

---

안 될 수 있습니다. $\mathbb{R}^1$에서 $A = \{0_{\mathbb{R}^1}\}$, $B = \{te_1 : t > 0\}$이면 $\tfrac{1}{k}e_1 \in B$와 $0_{\mathbb{R}^1}$ 사이의 거리가 $\tfrac{1}{k}$이므로 초평면과 반공간의 (4)의 (ii)에 의해 엄격하게 분리되지 않습니다. $e_1$은 $A$와 $B$를 분리합니다.
:::
