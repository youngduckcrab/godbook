---
title: 네 점 정리
title_en: Four-Point Theorem
aliases: [나무 거리의 판정, 네 점 조건 정리, tree-metric theorem, four-point condition theorem]
kind: theorem
field: combinatorics
msc: ["05C05", "05C12", "92D15"]
level: undergrad
summary: 유한집합 위의 대칭 함수가 나무 거리인 것은 정확히 네 점 조건을 만족할 때이다. 밑점 하나를 정해 부등식 하나만 확인해도 되고, 그때 나무를 직접 만들어 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, equivalence-relation, graph, walk-and-path-in-a-graph, components-of-a-graph, characterizations-of-trees, tree-metric]
proof: full
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "4절 Phylogenetics, Fact 6 과 그 뒤의 문단, p.11"
    checked: original
    note: "출처는 이 정리를 진술만 하고, 잎에만 이름표가 붙는 나무로 말한다."
  - ref: pachter-sturmfels-phylogenomics
    loc: "7절 Phylogenetic Combinatorics, Theorem 13, p.28"
    checked: original
    note: "출처는 변의 길이가 0 이상인 나무로 진술하고 증명은 책 [49] 를 가리킨다. 이 항목의 증명은 밑점에서 본 곱의 값들로 나무의 꼭짓점을 만드는 것이며 이 사이트에서 적은 것이다."
  - ref: pachter-speyer-subtree-weights
    loc: "1절 Introduction, Tree-Metric Theorem, p.1–2"
    checked: original
    note: "겹치는 원소를 허락하는 진술의 출처이다."
  - ref: develin-sturmfels-tropical-convexity
    loc: "5절, Theorem 28, p.17"
    checked: original
    note: "출처는 나무 거리라는 것과 네 점 조건이 같다는 것을 정리의 (1)과 (5)로 넣고 Buneman 과 Zaretsky 의 것으로 돌린다."
  - ref: speyer-sturmfels-tropical-grassmannian
    loc: "4절, 식 (6), p.9"
    checked: original
    note: "출처는 네 점 조건을 문헌에서 인용하고, 나무를 되찾는 방법으로 Additive Linkage Algorithm 을 든다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $X = \{1, \dots, n\}$이며 $\delta : X \times X \to \mathbb{R}$는 대칭이고 모든 $i \in X$에서 $\delta(i, i) = 0$이다. 나무 거리, 네 점 조건, $(i \mid j)_r$는 [[tree-metric|나무 거리와 네 점 조건]]의 것이다. 다음은 서로 동치이다.

- (i) $\delta$는 나무 거리이다.
- (ii) $\delta$는 네 점 조건을 만족한다.
- (iii) 모든 $r \in X$와 모든 $i, j, k \in X$에서 $(i \mid k)_r \ge \min\bigl((i \mid j)_r,\ (j \mid k)_r\bigr)$이다.
- (iv) 어떤 $r \in X$가 있어 모든 $i, j, k \in X$에서 $(i \mid k)_r \ge \min\bigl((i \mid j)_r,\ (j \mid k)_r\bigr)$이다.
:::

:::english
Let $X = \{1, \dots, n\}$ and let $\delta : X \times X \to \mathbb{R}$ be symmetric with $\delta(i, i) = 0$ for all $i$. The following are equivalent. (i) $\delta$ is a tree metric. (ii) $\delta$ satisfies the four-point condition. (iii) For every $r \in X$ and all $i, j, k \in X$, $(i \mid k)_r \ge \min((i \mid j)_r, (j \mid k)_r)$. (iv) There is an $r \in X$ such that $(i \mid k)_r \ge \min((i \mid j)_r, (j \mid k)_r)$ for all $i, j, k \in X$.
:::

## 직관

나무가 있으면 네 점 조건이 성립한다는 것은 그림에서 보입니다. 이 정리의 알맹이는 거꾸로, 수의 표가 조건을 만족하면 나무를 만들어 낼 수 있다는 것입니다.

만드는 방법은 이렇습니다. $r$에서 출발해 다른 이름표로 가는 사람들을 상상합니다. $i$로 가는 사람의 여정은 길이 $\delta(r, i)$인 줄입니다. 줄을 $n$개 늘어놓고, $i$의 줄과 $j$의 줄을 출발점에서 $(i \mid j)_r$만큼 풀로 붙입니다. 이렇게 붙인 것이 나무가 됩니다.

풀로 붙이는 일이 말이 되려면 한 가지가 필요합니다. 높이 $h$에서 $i$의 줄과 $j$의 줄이 붙어 있고 $j$의 줄과 $k$의 줄이 붙어 있으면 $i$의 줄과 $k$의 줄도 붙어 있어야 합니다. 이것이 바로 부등식 (iv)입니다. 네 점 조건은 붙은 관계가 추이적이라는 말의 다른 표현이었던 셈입니다.

(iv)가 밑점 하나만 보아도 된다고 말하는 점은 쓸모가 있습니다. 확인할 부등식의 수가 줄고, 새 점 하나를 밑점으로 더하는 논법이 가능해집니다.

## 증명

:::idea
$r$에서 본 높이가 될 수 있는 값은 $0$과 $(i \mid j)_r$들뿐이다. "$i$의 줄의 높이 $h$인 점"들을 붙인 것을 꼭짓점으로 삼고, 바로 아래 높이의 점과 변으로 잇는다.
:::

:::hint
$(i \mid i)_r = \delta(r, i)$이고 $(i \mid r)_r = 0$입니다. (iv)에 이것을 넣으면 $0 \le (i \mid j)_r \le \delta(r, i)$가 나옵니다.
:::

:::proof
**(i)에서 (ii)로.** [[tree-metric|나무 거리와 네 점 조건]]의 (4)이다.

**(ii)에서 (iii)으로.** 그 항목의 (2)에 의해 $(i \mid j)_r$, $(j \mid k)_r$, $(i \mid k)_r$의 최솟값이 두 번 이상 나온다. $(i \mid k)_r$이 나머지 둘의 최솟값보다 작으면 최솟값이 한 번만 나오므로 어긋난다.

**(iii)에서 (iv)로.** $X \ne \emptyset$이다.

**(iv)에서 (i)로.** $r$을 (iv)의 것으로 정하고 $(i \mid j) = (i \mid j)_r$, $h_i = \delta(r, i)$로 쓴다. $(i \mid i) = h_i$이고 $(i \mid r) = 0$이다. (iv)에서 $k = i$로 두면 $h_i \ge (i \mid j)$이고, $j$ 자리에 $r$을 넣으면 $(i \mid k) \ge 0$이다. 곧
$$
0 \le (i \mid j) \le \min(h_i, h_j)
$$
이다.

*꼭짓점.* $H = \{0\} \cup \{(i \mid j) : i, j \in X\}$는 $0$ 이상인 수의 유한집합이고 모든 $h_i$를 원소로 갖는다. $P = \{(i, h) : i \in X,\ h \in H,\ h \le h_i\}$에서 "$h = h'$이고 $h \le (i \mid j)$"일 때 $(i, h) \sim (j, h')$이라 하자. $h \le h_i = (i \mid i)$이므로 반사적이고, 분명히 대칭이며, $h \le (i \mid j)$이고 $h \le (j \mid k)$이면 (iv)에 의해 $h \le (i \mid k)$이므로 추이적이다. 따라서 [[equivalence-relation|동치관계]]이다. $(i, h)$의 동치류를 $[i, h]$로 쓰고 동치류 전체의 집합을 $V$라 하자. $V$는 공집합이 아닌 유한집합이고, $h$는 동치류 $[i, h]$에서 하나로 정해진다. 이것을 동치류의 높이라 부른다. $0 \le (i \mid j)$이므로 높이가 $0$인 동치류는 $\rho = [r, 0]$ 하나이다.

*변.* $h \in H$이고 $h > 0$이면 $h$보다 작은 $H$의 원소 가운데 가장 큰 것을 $h^-$라 하자. $h \le (i \mid j)$이면 $h^- \le (i \mid j)$이므로 $[i, h^-]$은 $[i, h]$에서 하나로 정해진다. $[i, h]$와 $[i, h^-]$을 잇는 변 전체의 집합을 $E$라 하고, 이 변의 길이를 $h - h^- > 0$으로 정한다. 변의 두 끝은 높이가 다르고, 변마다 높은 쪽 끝을 대응시키면 $E$에서 $V - \{\rho\}$로의 전단사이므로 $|E| = |V| - 1$이다. 어느 꼭짓점에서나 높이를 하나씩 낮추어 $\rho$로 가는 걸음이 있으므로 $T = (V, E)$는 연결 그래프이다. [[characterizations-of-trees|나무의 여러 판정]]의 (ii)에 의해 $T$는 나무이다.

*거리.* $\nu(i) = [i, h_i]$로 둔다. $h \in H$이고 $h \le h_i$일 때, $h$ 이하인 $H$의 원소들을 $0$부터 차례로 지나는 $[i, 0], \dots, [i, h]$는 높이가 모두 다르므로 $\rho$에서 $[i, h]$로 가는 경로이고, 변의 길이의 합은 $h$이다. 특히 $d_T(\rho, \nu(i)) = h_i$이다. $\rho$에서 $\nu(i)$로 가는 경로와 $\nu(j)$로 가는 경로에서 높이가 $h$인 점은 $[i, h]$와 $[j, h]$이고, 이 둘은 $h \le (i \mid j)$일 때 같고 $h > (i \mid j)$일 때 다르다. $(i \mid j) \in H$이므로 마지막 공통 꼭짓점의 높이는 $(i \mid j)$이다. 나무 거리의 항목의 (3)의 (ii)에 의해 $(\nu(i) \mid \nu(j))_\rho = (i \mid j)$이고
$$
\begin{aligned}
&d_T(\nu(i), \nu(j)) \\
&= h_i + h_j - 2(i \mid j) = \delta(i, j)
\end{aligned}
$$
이다. 그러므로 $\delta$는 나무 거리이다.
:::

## 예시와 반례

:::example[표에서 나무 만들기]
$n = 4$이고
$$
\begin{gathered}
\delta(1,2) = 3, \quad \delta(1,3) = 7, \\
\delta(1,4) = 5, \quad \delta(2,3) = 6, \\
\delta(2,4) = 4, \quad \delta(3,4) = 4
\end{gathered}
$$
라 합시다. $r = 1$이면 $h = (0, 3, 7, 5)$이고 $(2 \mid 3)_1 = 2$, $(2 \mid 4)_1 = 2$, $(3 \mid 4)_1 = 4$입니다. $\min$의 조건이 성립하므로 나무가 있습니다. 세 줄은 높이 $2$까지 모두 붙어 있고, $3$의 줄과 $4$의 줄은 높이 $4$까지 붙어 있습니다. 높이 $2$인 점에서 $2$의 줄이 갈라져 $1$만큼 더 가고, 높이 $4$인 점에서 $3$과 $4$의 줄이 갈라져 $3$과 $1$만큼 더 갑니다.

증명의 나무에는 높이가 $H = \{0, 2, 3, 4, 5, 7\}$인 점이 모두 꼭짓점으로 들어가므로 꼭짓점이 $8$개입니다. 이 가운데 $3$의 줄의 높이 $3$과 $5$인 점은 두 변이 만날 뿐인 이름 없는 점이어서 없애도 거리가 같습니다.
:::

:::counterexample[삼각부등식만으로는 모자라는 예]
$\delta(1,2) = \delta(2,3) = \delta(3,4) = \delta(1,4) = 1$이고 $\delta(1,3) = \delta(2,4) = 2$이면 $r = 1$에서 $(2 \mid 3)_1 = 1$, $(3 \mid 4)_1 = 1$이지만 $(2 \mid 4)_1 = 0$입니다. $2$의 줄과 $3$의 줄, $3$의 줄과 $4$의 줄은 높이 $1$까지 붙이라고 하는데 $2$의 줄과 $4$의 줄은 붙이지 말라고 하므로 나무를 만들 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$이면 증명의 나무는 무엇인가?]
$r = 1$이고 $h_1 = 0$이므로 $H = \{0\}$, $V = \{[1, 0]\}$입니다. 꼭짓점이 하나이고 변이 없는 나무입니다.
:::

:::check[원소가 셋인 집합 위의 거리는 모두 나무 거리인가?]
그렇습니다. 삼각부등식이 성립하면 네 점 조건은 서로 다른 네 원소에서만 확인하면 되는데 그런 원소가 없습니다. 가운데 점에서 $1$, $2$, $3$까지의 거리는 $(2 \mid 3)_1$, $(1 \mid 3)_2$, $(1 \mid 2)_3$이고, 이 가운데 $0$인 것이 있으면 그 이름표가 가운데 점에 붙습니다.
:::
