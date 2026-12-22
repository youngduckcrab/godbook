---
title: 서로소인 볼록집합의 분리
title_en: Separation of Disjoint Convex Sets
aliases: [볼록집합의 분리 정리, 민코프스키 분리 정리, 초평면 분리 정리, hyperplane separation theorem, separation of convex sets]
kind: corollary
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 공집합이 아닌 서로소인 두 볼록집합은 초평면으로 분리된다. 닫혀 있거나 유계라는 가정은 필요 없다. 하나가 열려 있으면 그쪽 부등식은 엄격하다. 두 집합의 점의 차 전체에 받침 초평면 정리를 쓴다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, half-space, strict-separation-theorem, supporting-hyperplane-theorem]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, 첫 문단 p.23, Corollary 3.8 과 증명 pp.28–29, Corollary 3.9 p.29, Theorem 3.15 와 증명 pp.32–33"
    checked: original
    note: "출처의 Theorem 3.15 가 (1)이다. 출처는 먼저 한 집합의 내부가 공집합이 아닌 경우를 두 집합의 차 A − B 와 한–바나흐 정리로 보이고(Corollary 3.8), 일반의 경우는 A 의 차원에 대한 내려가는 귀납으로 앞의 경우에 옮긴다. 이 항목은 차의 집합을 같은 방법으로 쓰되, 내부에 대한 가정이 없는 받침 초평면 정리의 (2)를 써서 귀납 없이 마친다. 둘 다 열려 있으면 두 열린 반공간에 하나씩 든다는 Corollary 3.9 는 (2)를 두 집합에 함께 쓴 것이다. 3.1절의 첫 문단은 서로소인 두 볼록집합이 두 열린 반평면에 하나씩 들지 않을 수 있지만, 둘 다 열려 있거나 분리의 뜻을 약하게 하면 결론이 성립한다고 적는다. 예시 '두 열린 원판'은 둘 다 열려 있는 경우이다."
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Theorem 2.9 와 Figure 2.3, p.19"
    checked: original
    note: "출처는 한 집합이 열려 있을 때 두 집합의 점의 내적 값 사이에 엄격한 부등식이 성립한다고 진술하고 증명은 적지 않는다. (2)는 엄격한 부등식을 β 와의 비교로 진술한다. Figure 2.3 은 볼록이 아니면 분리가 안 될 수 있다는 그림이고, 반례 '하나가 볼록이 아닐 때'가 그런 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 볼록집합은 [[convex-set]]의 것이고, 초평면과 "분리한다"는 [[half-space|초평면과 반공간]]의 것이다. $A$, $B$가 $\mathbb{R}^n$의 공집합이 아닌 볼록집합이고 $A \cap B = \emptyset$이라 하자. 다음이 성립한다.

1. (분리) $A$와 $B$를 분리하는 벡터 $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이 있다. 곧 모든 $x \in A$와 모든 $y \in B$에서 $\langle a, x \rangle \le \beta \le \langle a, y \rangle$인 $a \ne 0_{\mathbb{R}^n}$과 실수 $\beta$가 있다.
2. (하나가 열린집합인 경우) $A$가 열린집합이면, (1)을 만족하는 모든 $a$와 $\beta$에 대하여 모든 $x \in A$에서 $\langle a, x \rangle < \beta$이다. $B$가 열린집합이면 모든 $y \in B$에서 $\beta < \langle a, y \rangle$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. The open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in the entry on open balls. Convex sets are as in their own entry, and hyperplanes and "separates" are as in the entry on hyperplanes and half-spaces. Let $A$, $B$ be nonempty convex subsets of $\mathbb{R}^n$ with $A \cap B = \emptyset$. The following hold.

1. (Separation) There is a vector $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$, that separates $A$ and $B$. That is, there are $a \ne 0_{\mathbb{R}^n}$ and a real number $\beta$ with $\langle a, x \rangle \le \beta \le \langle a, y \rangle$ for all $x \in A$ and all $y \in B$.
2. (One set open) If $A$ is open, then for all $a$ and $\beta$ as in (1), $\langle a, x \rangle < \beta$ for all $x \in A$. If $B$ is open, then $\beta < \langle a, y \rangle$ for all $y \in B$.
:::

## 직관

두 집합을 한꺼번에 다루는 대신, $A$의 점에서 $B$의 점을 뺀 벡터를 모두 모은 집합 $G$를 봅니다. $A$와 $B$가 만나지 않는다는 것은 $G$에 영벡터가 없다는 것과 같은 말입니다. $G$도 볼록이므로, 영벡터를 지나고 $G$를 한쪽에 두는 초평면이 있습니다. "모든 차 $x - y$에서 $\langle a, x - y \rangle \le 0$"을 풀어 쓰면 분리입니다. 두 집합의 문제가 집합 하나와 점 하나의 문제로 바뀌었습니다.

[[strict-separation-theorem|콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리]]와 비교하면, 가정은 훨씬 적고 결론은 약합니다. 여기서는 두 집합이 초평면에 닿을 수도 있고, 사이에 두께가 있는 띠를 끼우지 못할 수도 있습니다.

## 증명

:::idea
$G = \{x - y : x \in A,\ y \in B\}$는 볼록이고 영벡터를 품지 않으므로, 받침 초평면 정리의 (2)를 $G$와 점 $0_{\mathbb{R}^n}$에 쓴다. (2)는 열린집합의 점을 $a$ 방향으로 조금 움직여도 집합을 벗어나지 않는다는 것이다.
:::

:::hint
$0_{\mathbb{R}^n} \notin G$이면 $0_{\mathbb{R}^n}$은 $G$의 내부에도 들지 않습니다. $G$가 닫혀 있는지는 몰라도 됩니까?
:::

:::proof
**(1)의 증명.** $G = \{x - y : x \in A,\ y \in B\}$로 두자. [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (4)에 의해 $G$는 볼록이다. $A \cap B = \emptyset$이므로 $0_{\mathbb{R}^n} \notin G$이고, $\operatorname{Int} G \subseteq G$이므로 $0_{\mathbb{R}^n} \notin \operatorname{Int} G$이다. 받침 초평면 정리의 (2)를 $G$와 $p = 0_{\mathbb{R}^n}$에 쓰면, 모든 $g \in G$에서 $\langle a, g \rangle \le \langle a, 0_{\mathbb{R}^n} \rangle = 0$인 $a \ne 0_{\mathbb{R}^n}$이 있다. 곧 모든 $x \in A$, $y \in B$에서 $\langle a, x \rangle \le \langle a, y \rangle$이므로 $a$는 $A$와 $B$를 분리한다. $\beta$는 초평면과 반공간의 (4)의 (i)이 준다.

**(2)의 증명.** $A$가 열린집합이고 $x \in A$라 하자. $B(x, r) \subseteq A$인 실수 $r > 0$이 있고, $x' = x + \tfrac{r}{2}\lVert a \rVert^{-1}a$는 $A$의 점이다. 따라서
$$
\langle a, x \rangle < \langle a, x \rangle + \tfrac{r}{2}\lVert a \rVert = \langle a, x' \rangle \le \beta
$$
이다. $B$가 열린집합이면, 앞의 결과를 $B$, $A$와 $-a$, $-\beta$에 써서 모든 $y \in B$에서 $\langle -a, y \rangle < -\beta$를 얻는다.
:::

## 예시와 반례

:::example[두 열린 원판]
$\mathbb{R}^2$에서 $A = B((-1, 0), 1)$과 $B = B((1, 0), 1)$은 서로소인 볼록집합입니다. $a = (1, 0)$, $\beta = 0$이 둘을 분리하고, 둘 다 열려 있으므로 (2)에 의해 모든 $x \in A$, $y \in B$에서 $x_1 < 0 < y_1$입니다. 그러나 $(-\varepsilon, 0) \in A$와 $(\varepsilon, 0) \in B$($0 < \varepsilon < 1$)의 거리가 $2\varepsilon$이므로, 초평면과 반공간의 (4)의 (ii)에 의해 엄격하게 분리되지는 않습니다.
:::

:::example[열린집합이 아닌 경우의 등호]
$\mathbb{R}^2$에서 $A = \{x : x_2 < 0\} \cup \{x : x_1 \le 0,\ x_2 = 0\}$과 $B = \{x : x_2 > 0\} \cup \{x : x_1 > 0,\ x_2 = 0\}$은 서로소인 볼록집합이고 합집합은 $\mathbb{R}^2$입니다. $a = (0, 1)$과 $\beta = 0$이 둘을 분리하고, $A$와 $B$ 모두 초평면 $x_2 = 0$ 위의 점을 갖습니다. (1)의 두 부등식은 이처럼 양쪽에서 등호가 될 수 있습니다.
:::

:::counterexample[하나가 볼록이 아닐 때]
$\mathbb{R}^2$에서 $A = \{x : \lVert x \rVert = 1\}$과 $B = \{0_{\mathbb{R}^2}\}$은 서로소이지만 분리되지 않습니다. $a \ne 0_{\mathbb{R}^2}$이면 $\lVert a \rVert^{-1}a$가 $A$의 점이고 $\langle a, \lVert a \rVert^{-1}a \rangle = \lVert a \rVert > 0 = \langle a, 0_{\mathbb{R}^2} \rangle$이므로 $a$는 $A$와 $B$를 분리하지 않습니다. $A$가 볼록이 아닙니다.
:::

## 확인 질문

:::check[거꾸로는 성립하는가]
볼록집합 $A$, $B$를 분리하는 벡터가 있으면 $A \cap B = \emptyset$입니까?

---

아닙니다. $\mathbb{R}^2$에서 $A = \{x : x_2 \le 0\}$과 $B = \{x : x_2 \ge 0\}$은 $(0, 1)$이 분리하지만 직선 $x_2 = 0$에서 만납니다. 적어도 하나가 열린집합이면 (2)의 증명과 같은 논법으로 그쪽 부등식이 엄격해지므로 두 집합은 만나지 않습니다.
:::

:::check[영벡터가 차의 집합의 경계에 있을 때]
두 열린 원판의 예에서 $0_{\mathbb{R}^2}$은 $G$의 폐포에 듭니까? 그것은 두 집합이 엄격하게 분리되지 않는다는 것과 어떤 관계입니까?

---

듭니다. $(-\varepsilon, 0) - (\varepsilon, 0) = (-2\varepsilon, 0)$이 $G$의 점이고 $\varepsilon$은 얼마든지 작게 잡을 수 있습니다. 두 집합이 엄격하게 분리되면 초평면과 반공간의 (4)의 (ii)에 의해 $G$의 모든 점의 노름이 어떤 $\delta > 0$ 이상이므로 $0_{\mathbb{R}^2}$은 $G$의 폐포에 들 수 없습니다.
:::
