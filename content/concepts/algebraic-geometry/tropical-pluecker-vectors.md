---
title: 열대 플뤼커 벡터와 나무
title_en: Tropical Plücker Vectors and Trees
aliases: [열대 플뤼커 벡터, 열대 플뤼커 관계, 열대 그라스만, tropical Plücker vector, tropical Grassmannian of lines, three-term tropical Plücker relation]
kind: theorem
field: algebraic-geometry
msc: ["14T15", "05C05", "14M15"]
level: undergrad
summary: 두 원소 부분집합마다 실수를 준 벡터가 네 원소마다 세 합의 최솟값이 두 번 나온다는 조건을 만족하면 열대 플뤼커 벡터라 한다. 이런 벡터는 정확히 나무 거리의 부호를 바꾸고 원소마다 상수를 더한 것이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, maximum-of-finite-set, absolute-value, tree-metric, four-point-theorem]
proof: full
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "4절 Phylogenetics, 식 (4), p.10, Fact 6, p.11"
    checked: original
    note: "출처는 거리 D 가 나무 거리인 것과 −D 가 열대 그라스만의 점인 것이 같다고 적는다. 이 항목의 (2)는 거리가 아닌 벡터도 다루려고 원소마다 상수를 더하는 것을 허락한 꼴이다."
  - ref: speyer-sturmfels-tropical-grassmannian
    loc: "3절, φ 의 정의와 Example 3.2, Theorem 3.4, p.6; 4절, B_σ 와 Theorem 4.2, p.9–10, Theorem 3.4 의 증명, p.10–12"
    checked: original
    note: "세 항으로 된 플뤼커 관계와 네 점 조건을 잇는 출처이다. φ 의 상을 더하는 것은 원소마다 상수를 더하는 것이고, B_σ 는 −w 가 나무가 주는 거리인 벡터에 φ 의 상을 더한 집합이다. (2)와 같은 꼴이다. 출처가 말하는 열대 그라스만의 복합체 구조는 이 항목에서 다루지 않는다."
  - ref: pachter-sturmfels-phylogenomics
    loc: "7절 Phylogenetic Combinatorics, p.31"
    checked: original
    note: "출처는 나무 거리 전체의 공간이 열대 그라스만 Gr_{2,n} 이라고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 2$인 자연수이고 $X = \{1, \dots, n\}$이다. $i \ne j$인 $i, j \in X$마다 실수 $w_{ij}$가 정해져 있고 $w_{ij} = w_{ji}$일 때 $w = (w_{ij})$를 $X$의 두 원소 부분집합 위의 벡터라 한다. 나무 거리는 [[tree-metric|나무 거리와 네 점 조건]]의 것이다.

**열대 플뤼커 벡터.** 서로 다른 모든 $i, j, k, l \in X$에 대하여 세 수
$$
w_{ij} + w_{kl}, \quad w_{ik} + w_{jl}, \quad w_{il} + w_{jk}
$$
의 최솟값이 두 번 이상 나올 때 $w$를 **열대 플뤼커 벡터**(tropical Plücker vector)라 한다.

1. (기본 성질)
   - (i) $w$가 열대 플뤼커 벡터이고 $a \in \mathbb{R}^n$이면 $w'_{ij} = w_{ij} + a_i + a_j$로 정한 $w'$도 열대 플뤼커 벡터이다.
   - (ii) $n = 2$이거나 $n = 3$이면 모든 $w$가 열대 플뤼커 벡터이다.
2. (나무와의 대응) $w$가 열대 플뤼커 벡터인 것은 정확히, $X$ 위의 나무 거리 $\delta$와 $a \in \mathbb{R}^n$이 있어 $i \ne j$인 모든 $i, j \in X$에서
   $$
   w_{ij} = a_i + a_j - \delta(i, j)
   $$
   일 때이다. $w$가 열대 플뤼커 벡터이고 $M$이 모든 $|w_{ij}|$ 이상인 실수이면, $a_i = 2M$이고 $\delta(i, j) = 4M - w_{ij}$ ($i \ne j$), $\delta(i, i) = 0$으로 둘 수 있다.
:::

:::english
Let $n \ge 2$, $X = \{1, \dots, n\}$, and let real numbers $w_{ij} = w_{ji}$ be given for $i \ne j$ in $X$. The vector $w = (w_{ij})$ is a **tropical Plücker vector** if for all distinct $i, j, k, l \in X$ the minimum of $w_{ij} + w_{kl}$, $w_{ik} + w_{jl}$, $w_{il} + w_{jk}$ is attained at least twice. (1) (i) If $w$ is a tropical Plücker vector and $a \in \mathbb{R}^n$, then so is $w'_{ij} = w_{ij} + a_i + a_j$. (ii) If $n = 2$ or $n = 3$, every $w$ is a tropical Plücker vector. (2) $w$ is a tropical Plücker vector if and only if there are a tree metric $\delta$ on $X$ and $a \in \mathbb{R}^n$ with $w_{ij} = a_i + a_j - \delta(i, j)$ for all $i \ne j$. If $w$ is a tropical Plücker vector and $M$ is a real number with $M \ge |w_{ij}|$ for all $i \ne j$, one may take $a_i = 2M$, $\delta(i, j) = 4M - w_{ij}$ for $i \ne j$, and $\delta(i, i) = 0$.
:::

## 직관

$2 \times n$ 행렬에서 두 열을 골라 만든 $2 \times 2$ 행렬식 $p_{ij}$들은 아무 수나 될 수 없습니다. 넷을 고를 때마다 $p_{ij}p_{kl} - p_{ik}p_{jl} + p_{il}p_{jk} = 0$이라는 식이 성립합니다. 이것이 플뤼커 관계입니다. 곱을 합으로, 합을 최솟값으로 바꾸고 "$0$이 된다"를 "최솟값이 두 번 나온다"로 바꾸면 열대 플뤼커 벡터의 조건이 됩니다.

부호를 바꾸면 최솟값은 최댓값이 되고, 조건은 네 점 조건과 똑같아집니다. 그래서 평면 속의 $n$개의 방향이라는 대수의 대상과, 이름표가 $n$개인 나무라는 조합론의 대상이 같은 식을 만족합니다.

차이는 하나뿐입니다. 나무 거리는 $0$ 이상이어야 하고 삼각부등식을 만족해야 하는데, 열대 플뤼커 벡터에는 그런 조건이 없습니다. 원소마다 상수 $a_i$를 더하는 것은 나무에서 이름표 $i$가 달린 끝 가지를 늘이거나 줄이는 것에 해당합니다. 끝 가지를 충분히 길게 늘이면 모든 조건이 맞추어집니다.

## 증명

:::idea
$a_i + a_j$를 더하면 세 합이 똑같이 $a_i + a_j + a_k + a_l$만큼 변한다. 부호를 바꾸고 큰 상수를 더하면 삼각부등식이 저절로 성립한다.
:::

:::hint
$\delta(i, j)$가 모두 $3M$과 $5M$ 사이에 있으면 삼각부등식은 왜 성립할까요?
:::

:::proof
**(1)** (i) 세 수가 모두 $a_i + a_j + a_k + a_l$만큼 변하므로 최솟값이 나오는 자리는 같다. (ii) 서로 다른 네 원소가 없다.

**(2)** $\delta$가 나무 거리이고 $w_{ij} = a_i + a_j - \delta(i, j)$라 하자. 서로 다른 $i, j, k, l$에서
$$
\begin{aligned}
w_{ij} + w_{kl} = {}& (a_i + a_j + a_k + a_l) \\
&- \bigl(\delta(i, j) + \delta(k, l)\bigr)
\end{aligned}
$$
이고 다른 두 수도 같은 꼴이다. 나무 거리의 항목의 (4)에 의해 $\delta$의 세 합의 최댓값이 두 번 이상 나오므로 $w$의 세 합의 최솟값이 두 번 이상 나온다.

거꾸로 $w$가 열대 플뤼커 벡터이고 $M \ge |w_{ij}|$라 하자. $\delta(i, j) = 4M - w_{ij}$ ($i \ne j$), $\delta(i, i) = 0$으로 두면 $\delta$는 대칭이고, $i \ne j$에서 $3M \le \delta(i, j) \le 5M$이다. $M \ge 0$이므로 $\delta \ge 0$이다. 삼각부등식 $\delta(i, j) \le \delta(i, k) + \delta(k, j)$를 확인한다. $i = j$이면 왼쪽이 $0$이고, $k = i$이거나 $k = j$이면 양쪽이 같다. $i, j, k$가 서로 다르면 왼쪽은 $5M$ 이하이고 오른쪽은 $6M$ 이상이다. 서로 다른 $i, j, k, l$에서 $\delta$의 세 합은 $8M$에서 $w$의 세 합을 뺀 것이므로 최댓값이 두 번 이상 나온다. 나무 거리의 항목의 (1)의 (ii)에 의해 $\delta$는 네 점 조건을 만족하고, [[four-point-theorem|네 점 정리]]에 의해 나무 거리이다. $a_i = 2M$이면 $a_i + a_j - \delta(i, j) = w_{ij}$이다.
:::

## 예시와 반례

:::example[열대 플뤼커 벡터에서 나무 읽기]
$n = 4$이고 $w_{12} = 1$, $w_{34} = 2$이며 나머지 $w_{ij}$는 $0$이라 합시다. 세 합은 $3$, $0$, $0$이므로 열대 플뤼커 벡터입니다. $M = 2$로 두면 $\delta(1, 2) = 7$, $\delta(3, 4) = 6$이고 나머지는 $8$입니다. 이 거리를 주는 나무는 길이가 $\tfrac32$인 가운데 변의 한쪽 끝에 $1$과 $2$가 길이 $\tfrac72$인 변으로, 다른 쪽 끝에 $3$과 $4$가 길이 $3$인 변으로 붙은 것입니다. 가운데 변의 길이 $\tfrac32$은 세 합의 차 $3$의 절반입니다.
:::

:::counterexample[열대 플뤼커 벡터가 아닌 것]
$n = 4$이고 $w_{13} = 1$, $w_{14} = 2$이며 나머지가 $0$이면 세 합은 $w_{12} + w_{34} = 0$, $w_{13} + w_{24} = 1$, $w_{14} + w_{23} = 2$입니다. 최솟값이 한 번만 나오므로 열대 플뤼커 벡터가 아니고, $a_i + a_j - \delta(i, j)$ 꼴로 쓸 수 없습니다.
:::

## 확인 질문

:::check[(2)의 $\delta$는 $w$에서 하나로 정해지는가?]
아닙니다. 양수 $c$에 대하여 $a_i$마다 $c$를 더하고, $i \ne j$인 $\delta(i, j)$마다 $2c$를 더해도 같은 $w$를 줍니다. 새 $\delta$는 이름표마다 길이 $c$인 변을 더 붙인 나무의 거리입니다.
:::

:::check[$w$와 $w'$이 열대 플뤼커 벡터이면 $w + w'$도 그러한가?]
일반적으로 아닙니다. $n = 4$에서 $w_{12} = 1$이고 나머지가 $0$인 것과 $w'_{13} = 2$이고 나머지가 $0$인 것은 세 합이 $(1, 0, 0)$과 $(0, 2, 0)$이므로 열대 플뤼커 벡터이지만, 합의 세 합은 $(1, 2, 0)$이어서 최솟값이 한 번만 나옵니다.
:::
