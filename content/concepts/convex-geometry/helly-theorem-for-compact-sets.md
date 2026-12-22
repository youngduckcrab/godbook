---
title: 콤팩트 볼록집합의 헬리 정리
title_en: Helly's Theorem for Compact Convex Sets
aliases: [무한 개의 볼록집합에 대한 헬리 정리, 콤팩트 헬리 정리, Helly theorem for infinite families]
kind: corollary
field: convex-geometry
msc: ["52A35", "52A20"]
level: undergrad
summary: ℝⁿ 의 닫힌 볼록집합들의 집합족에서 적어도 하나가 콤팩트이고 어느 n + 1 개도 공통점이 있으면, 집합이 무한 개여도 전체에 공통점이 있다. 특히 콤팩트 볼록집합들의 집합족에서 성립한다. 콤팩트성으로 유한 개의 경우로 줄여 헬리의 정리를 쓴다.
requires: [set, subset, set-operations, function, image-and-preimage, family-of-sets, finite-set, image-of-finite-set, disjoint-union-count, subset-of-finite-set, order-properties-of-reals, archimedean-property, open-ball, open-set-in-metric-space, topology-examples, closed-set, euclidean-metric-on-rn, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, convex-set, helly-theorem]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Convex/Radon.lean:21–23 (머리말), 185–210 (helly_theorem_compact'), 212–221 (helly_theorem_compact), 236–244 (helly_theorem_set_compact'), 257–267 (helly_theorem_set_compact)"
    checked: original
    note: "출처는 유한차원 공간의 콤팩트 볼록집합들의 가족이나 집합에 대하여, 무한 개여도 d + 1 개마다 만나면 전체가 만난다고 진술하고, 유한 개의 경우를 모든 유한 부분가족에 쓴 뒤 콤팩트 집합의 유한 교집합 성질로 마친다. 이 항목의 증명도 유한 개로 줄이는 같은 길이고, 여집합의 덮개로 적었다. 출처의 네 정리는 집합이 모두 콤팩트라고 가정한다. 이 항목의 (1)은 모두 닫혀 있고 하나만 콤팩트이면 된다는 꼴이고, (2)가 출처의 꼴이다. 머리말은 콤팩트라는 가정이 없으면 무한 개에서 거짓이 되는 예로 Set.Ioo 0 (1 / n) 을 든다. 반례 '0 으로 줄어드는 열린구간'이 그 예이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. 볼록집합은 [[convex-set|볼록집합]]의 것, 닫힌집합은 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 것, 콤팩트 부분집합은 [[compact-space]]의 것이다. $\mathcal{K}$는 $\mathbb{R}^n$의 볼록집합들로 이루어진 [[family-of-sets|집합족]]이고, 원소가 $n + 1$개인 부분집합을 갖는다고 하자. $\mathcal{K}$는 무한집합이어도 된다. 또 원소가 $n + 1$개인 모든 $\mathcal{J} \subseteq \mathcal{K}$에서 $\bigcap \mathcal{J} \ne \emptyset$이라 하자. 다음이 성립한다.

1. $\mathcal{K}$의 원소가 모두 닫힌집합이고 $\mathcal{K}$에 콤팩트 집합이 적어도 하나 있으면 $\bigcap \mathcal{K} \ne \emptyset$이다.
2. 특히 $\mathcal{K}$의 원소가 모두 콤팩트이면 $\bigcap \mathcal{K} \ne \emptyset$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric and its metric topology. Convex sets are as in the entry on convex sets, closed sets as in the entry on open and closed sets of metric spaces, and compact subsets as in the entry on compact spaces. Let $\mathcal{K}$ be a family of convex subsets of $\mathbb{R}^n$ that has a subset with $n + 1$ members. The family $\mathcal{K}$ may be infinite. Suppose further that $\bigcap \mathcal{J} \ne \emptyset$ for every $\mathcal{J} \subseteq \mathcal{K}$ with $n + 1$ members. The following hold.

1. If all members of $\mathcal{K}$ are closed and $\mathcal{K}$ has at least one compact member, then $\bigcap \mathcal{K} \ne \emptyset$.
2. In particular, if all members of $\mathcal{K}$ are compact, then $\bigcap \mathcal{K} \ne \emptyset$.
:::

## 직관

헬리의 정리는 집합이 유한 개일 때의 정리입니다. 무한 개이면 유한 개씩은 늘 만나는데도 전체의 공통점이 없을 수 있습니다. 집합들이 점점 멀리 달아나는 경우(아래 반례 '한없이 멀어지는 반직선')나, 집합에 들지 않는 경계의 점으로 줄어드는 경우(반례 '0 으로 줄어드는 열린구간')가 있습니다. 집합이 닫혀 있으면 뒤의 일이 막히고, 하나가 콤팩트이면 앞의 일이 막힙니다.

콤팩트성은 여기서 "무한 개의 공통점이 없다면 이미 유한 개에서 공통점이 없다"는 꼴로 쓰입니다. 공통점이 없다는 말은 콤팩트 집합 $K_0$의 점마다 그 점을 품지 않는 집합이 있다는 말이고, 그 집합들의 여집합이 $K_0$을 덮습니다. 유한 개로 덮을 수 있으므로 유한 개만으로 공통점이 없어지는데, 이것은 유한 개의 헬리 정리에 어긋납니다.

## 증명

:::idea
공통점이 없다고 하고 $\mathcal{K}$의 콤팩트 원소 $K_0$을 나머지의 여집합으로 덮는다. 유한 부분덮개에서 나온 유한 개의 집합에 $K_0$과 $n + 1$개를 더 넣어 원소의 개수를 $n + 1$ 이상으로 맞춘 뒤 헬리의 정리를 쓴다.
:::

:::hint
유한 부분족에서 나온 집합이 $n + 1$개보다 적을 수 있으므로 그대로는 헬리의 정리를 쓸 수 없습니다. 집합을 더 넣어도 "공통점이 없다"는 성질은 그대로 남습니다.
:::

:::proof
**(1)의 증명.** $\bigcap \mathcal{K} = \emptyset$이라 하고 모순을 얻는다. $K_0 \in \mathcal{K}$를 콤팩트인 원소라 하자. $\mathcal{V} = \{\mathbb{R}^n - K : K \in \mathcal{K}\}$는 원소가 모두 열린집합인 집합족이고, [[family-of-sets|집합족의 합집합과 교집합]]의 (5)에 의해 $\bigcup \mathcal{V} = \mathbb{R}^n - \bigcap \mathcal{K} = \mathbb{R}^n$이므로 $K_0 \subseteq \bigcup \mathcal{V}$이다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (3)에 의해 $K_0 \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다.

$\mathcal{G} = \{\mathbb{R}^n - V : V \in \mathcal{F}\}$로 두자. $\mathcal{G}$는 $\mathcal{F}$의 원소 $V$를 $\mathbb{R}^n - V$로 보내는 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고, $\mathbb{R}^n - (\mathbb{R}^n - K) = K$이므로 $\mathcal{G} \subseteq \mathcal{K}$이다. 가정에 의해 원소가 $n + 1$개인 $\mathcal{J}_0 \subseteq \mathcal{K}$가 있다. $\mathcal{M} = \mathcal{G} \cup \{K_0\} \cup \mathcal{J}_0$은 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 유한집합이고, $\mathcal{J}_0 \subseteq \mathcal{M}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 원소가 $n + 1$개 이상이다. $\mathcal{M} \subseteq \mathcal{K}$이므로 원소가 $n + 1$개인 $\mathcal{J} \subseteq \mathcal{M}$마다 $\bigcap \mathcal{J} \ne \emptyset$이고, [[helly-theorem|헬리의 정리]]의 (2)에 의해 $x \in \bigcap \mathcal{M}$인 점 $x$가 있다.

$x \in K_0 \subseteq \bigcup \mathcal{F}$이므로 $x \in V$인 $V \in \mathcal{F}$가 있다. 그런데 $\mathbb{R}^n - V \in \mathcal{G} \subseteq \mathcal{M}$이므로 $x \in \mathbb{R}^n - V$이다. 이것은 모순이다. 따라서 $\bigcap \mathcal{K} \ne \emptyset$이다.

**(2)의 증명.** [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)에 의해 $\mathcal{K}$의 원소는 모두 닫힌집합이다. $\mathcal{K}$는 원소가 $n + 1 \ge 2$개인 부분집합을 가지므로 공집합이 아니고, 그 원소는 모두 콤팩트이다. 따라서 (1)을 쓸 수 있다.
:::

## 예시와 반례

:::example[모든 원소를 품는 원판의 중심]
$\mathbb{R}^2$의 부분집합 $S$의 점이 세 개 이상이고, $S$의 어느 세 점도 반지름이 $1$인 어떤 닫힌 원판에 함께 든다고 합시다. 그러면 $S$ 전체가 반지름이 $1$인 닫힌 원판 하나에 듭니다. $s \in S$마다 닫힌 공 $C(s, 1)$([[open-ball|열린 공]])을 생각하면 이것은 볼록집합의 (3)과 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트 볼록집합이고 서로 다른 점의 공은 서로 다르며, $c \in C(s, 1)$은 $s \in C(c, 1)$과 같은 말입니다. 가정은 이 원판들이 셋씩 만난다는 것이므로 (2)에 의해 모든 $C(s, 1)$에 드는 점 $c$가 있고, $S \subseteq C(c, 1)$입니다. $S$는 무한집합이어도 됩니다.
:::

:::counterexample[한없이 멀어지는 반직선]
$n = 1$에서 자연수 $k$마다 $K_k = \{x \in \mathbb{R}^1 : x_1 \ge k\}$로 두면, 이 집합들은 닫힌 볼록집합이고 유한 개씩은 늘 만나지만 전체의 공통점은 없습니다. 실수마다 그보다 큰 자연수가 있기 때문입니다([[archimedean-property|아르키메데스 성질]]의 (1)). 콤팩트인 집합이 하나도 없습니다.
:::

:::counterexample[0 으로 줄어드는 열린구간]
$n = 1$에서 자연수 $k$마다 $K_k = \{x \in \mathbb{R}^1 : 0 < x_1 < \tfrac{1}{k}\}$로 두면 이 집합들은 볼록이고 유계이며 유한 개씩은 늘 만나지만, 전체의 공통점은 없습니다. $x_1 > 0$이면 $\tfrac{1}{k} < x_1$인 자연수 $k$가 있기 때문입니다(아르키메데스 성질의 (3)). 이 집합들은 닫혀 있지 않습니다. 여기에 콤팩트 집합 $\{x \in \mathbb{R}^1 : 0 \le x_1 \le 1\}$을 하나 더해도 공통점이 없으므로, (1)에서 하나가 콤팩트라는 것만으로는 부족하고 모두 닫혀 있다는 가정도 필요합니다.
:::

## 확인 질문

:::check[닫힌 반평면들]
$\mathbb{R}^2$의 닫힌 반평면들로 이루어진 무한한 집합족이 셋씩 만나고, 여기에 닫힌 원판 하나를 더한 집합족도 셋씩 만난다고 합시다. 모두의 공통점이 있습니까?

---

있습니다. 반평면은 닫힌 볼록집합이고 원판은 콤팩트 볼록집합이므로, 원판을 더한 집합족에 (1)을 쓰면 됩니다. 원판을 더하지 않으면 $x_1 \ge k$인 반평면들처럼 공통점이 없을 수 있습니다.
:::

:::check[집합을 더 넣는 까닭]
증명에서 $\mathcal{G} \cup \{K_0\}$에 $\mathcal{J}_0$을 더한 까닭은 무엇입니까?

---

$\mathcal{G} \cup \{K_0\}$의 원소가 $n + 1$개보다 적으면 헬리의 정리를 쓸 수 없기 때문입니다. $\mathcal{J}_0$을 더하면 원소가 $n + 1$개 이상이 되고, 더한 집합도 $\mathcal{K}$의 원소이므로 $n + 1$개씩 만난다는 가정은 그대로입니다.
:::
