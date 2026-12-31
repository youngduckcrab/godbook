---
title: 초거리와 뿌리에서 같은 거리에 있는 나무
title_en: Ultrametrics and Equidistant Rooted Trees
aliases: [초거리의 나무 표현, 등거리 나무, equidistant tree, ultrametric tree, dendrogram]
kind: theorem
field: combinatorics
msc: ["05C05", "54E35", "92D15"]
level: undergrad
summary: 유한집합 위의 대칭 함수가 초거리 부등식을 만족하는 것은 정확히 모든 이름표가 뿌리에서 같은 거리에 있는 나무에서 나올 때이다. 이때 두 이름표의 거리는 갈림길에서 이름표까지 내려가는 길이의 두 배이다.
requires: [real-number-arithmetic, order-properties-of-reals, metric-space, ultrametric-space, tree, tree-metric, four-point-theorem]
proof: full
sources:
  - ref: pachter-sturmfels-phylogenomics
    loc: "7절 Phylogenetic Combinatorics, p.27–28 (나무가 주는 거리와 Theorem 13)"
    checked: original
    note: "나무가 주는 거리와 네 점 조건의 출처이다. 뿌리에서 같은 거리에 있는 나무와 초거리 부등식에 관한 (1)–(3)의 진술과 증명은 네 점 정리에서 이끌어 이 사이트에서 적은 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $X = \{1, \dots, n\}$이며 $\delta : X \times X \to \mathbb{R}$는 대칭이고 모든 $i \in X$에서 $\delta(i, i) = 0$이다. 이름표 나무 $(T, \nu, \ell)$, $d_T$, $(u \mid v)_\rho$, 마지막 공통 꼭짓점은 [[tree-metric|나무 거리와 네 점 조건]]의 것이다.

1. (나무로 나타내기) 모든 $i, j, k \in X$에서
   $$
   \delta(i, k) \le \max\{\delta(i, j),\ \delta(j, k)\}
   $$
   인 것은 정확히, $\delta$를 주는 이름표 나무 $(T, \nu, \ell)$과 그 꼭짓점 $\rho$와 실수 $R$이 있어 모든 $i \in X$에서 $d_T(\rho, \nu(i)) = R$일 때이다. 이때 $2R \ge \max_{i,j} \delta(i, j)$이고, 거꾸로 이 부등식을 만족하는 모든 실수 $R$에 대하여 그런 나무와 $\rho$가 있다.
2. (갈림길의 높이) (1)의 $(T, \nu, \ell)$, $\rho$, $R$에 대하여, $\rho$에서 $\nu(i)$와 $\nu(j)$로 가는 두 경로의 마지막 공통 꼭짓점을 $m$이라 하면
   $$
   \delta(i, j) = 2\bigl(R - d_T(\rho, m)\bigr)
   $$
   이다.
3. (초거리) (1)의 부등식을 만족하는 $\delta$는 나무 거리이고 $\delta \ge 0$이다. $i \ne j$일 때 $\delta(i, j) > 0$이라는 조건까지 만족하는 것은 정확히 $(X, \delta)$가 [[ultrametric-space|초거리 공간]]일 때이다.
:::

:::english
Let $X = \{1, \dots, n\}$ and let $\delta : X \times X \to \mathbb{R}$ be symmetric with $\delta(i, i) = 0$ for all $i$. (1) One has $\delta(i, k) \le \max\{\delta(i, j), \delta(j, k)\}$ for all $i, j, k \in X$ if and only if there are a labelled tree $(T, \nu, \ell)$ giving $\delta$, a vertex $\rho$ and a real number $R$ with $d_T(\rho, \nu(i)) = R$ for all $i \in X$. Then $2R \ge \max_{i,j} \delta(i, j)$, and conversely such a tree and $\rho$ exist for every real $R$ with this property. (2) For $(T, \nu, \ell)$, $\rho$, $R$ as in (1), if $m$ is the last common vertex of the paths from $\rho$ to $\nu(i)$ and $\nu(j)$, then $\delta(i, j) = 2(R - d_T(\rho, m))$. (3) A $\delta$ satisfying the inequality in (1) is a tree metric with $\delta \ge 0$. It also satisfies $\delta(i, j) > 0$ for $i \ne j$ if and only if $(X, \delta)$ is an ultrametric space.
:::

## 직관

가계도에서 뿌리는 공통 조상이고 이름표는 지금 살아 있는 종입니다. 변의 길이가 흐른 시간이라면, 지금 살아 있는 모든 종은 조상에서 똑같은 시간만큼 떨어져 있습니다. 그러면 두 종 사이의 거리는 둘이 갈라진 뒤로 흐른 시간의 두 배입니다. (2)가 이 말입니다.

이런 나무에서 세 종 $i$, $j$, $k$를 보면, 셋 가운데 가장 먼저 갈라져 나간 하나가 있고 나머지 둘은 나중에 갈라집니다. 먼저 갈라진 것에서 나머지 둘까지의 거리는 같고, 그것이 가장 깁니다. 이것이 초거리 부등식입니다. $p$진수에서 만난 부등식이 가계도에서도 나오는 까닭은 둘 다 갈라진 뒤 다시 만나지 않는 구조이기 때문입니다.

증명은 네 점 정리에 맡깁니다. 뿌리를 모든 이름표에서 거리 $R$만큼 떨어진 새 이름표로 넣고, 그 이름표를 밑점으로 삼습니다.

## 증명

:::idea
뿌리를 밑점으로 하면 $(i \mid j) = R - \tfrac12 \delta(i, j)$이다. 초거리 부등식과 네 점 정리의 (iv)는 이 식으로 서로 바뀐다.
:::

:::hint
새 원소 $n + 1$을 더하고 $\delta(i, n + 1) = R$로 두세요.
:::

:::proof
**(2)** $d_T(\rho, \nu(i)) = d_T(\rho, \nu(j)) = R$이므로 $(\nu(i) \mid \nu(j))_\rho = R - \tfrac12 \delta(i, j)$이고, 나무 거리의 항목의 (3)의 (ii)에 의해 이것은 $d_T(\rho, m)$이다.

**(1)** 나무가 있다고 하자. (2)의 증명에서 $(\nu(i) \mid \nu(j))_\rho = R - \tfrac12 \delta(i, j)$이고, 이것은 $0$ 이상이므로 $2R \ge \delta(i, j)$이다. 나무 거리의 항목의 (3)의 (iii)에 의해
$$
\begin{aligned}
R - \tfrac12 \delta(i, k) \ge \min\bigl\{&R - \tfrac12 \delta(i, j), \\
&R - \tfrac12 \delta(j, k)\bigr\}
\end{aligned}
$$
이고, 정리하면 초거리 부등식이다.

거꾸로 초거리 부등식이 성립하고 $2R \ge \max_{i,j} \delta(i, j)$라 하자. $\delta(1, 1) = 0$이므로 $R \ge 0$이다. $X' = \{1, \dots, n + 1\}$ 위의 대칭 함수 $\delta'$을 $X$ 위에서 $\delta$와 같고 $\delta'(i, n + 1) = R$ ($i \in X$), $\delta'(n + 1, n + 1) = 0$으로 정한다. $r = n + 1$을 밑점으로 하면
$$
\begin{aligned}
&(i \mid j)_r = R - \tfrac12 \delta(i, j) \ge 0 \\
&\qquad (i, j \in X), \\
&(i \mid r)_r = 0 \quad (i \in X')
\end{aligned}
$$
이다. $(i \mid k)_r \ge \min((i \mid j)_r, (j \mid k)_r)$를 확인한다. $i, j, k \in X$이면 위와 같은 계산으로 초거리 부등식에서 나온다. $i$나 $k$가 $r$이면 왼쪽은 $0$이고 오른쪽의 두 수 가운데 하나가 $0$이므로 성립한다. $j = r$이면 오른쪽은 $0$이고 왼쪽은 $0$ 이상이다. [[four-point-theorem|네 점 정리]]의 (iv)에 의해 $\delta'$을 주는 $X'$의 이름표 나무가 있다. $\rho$를 이름표 $n + 1$이 붙은 꼭짓점으로 두고 이름표를 $X$로 제한하면 $\delta$를 주는 이름표 나무이고 $d_T(\rho, \nu(i)) = \delta'(n + 1, i) = R$이다.

**(3)** $\delta$는 (1)에 의해 나무 거리이고, $d_T$는 거리이므로 $\delta \ge 0$이다. $i \ne j$에서 $\delta(i, j) > 0$이면 거리의 조건 (i), (ii), (iii)과 초거리 부등식이 성립하므로 [[ultrametric-space|초거리 공간]]의 (1)에 의해 초거리 공간이다. 거꾸로 $(X, \delta)$가 초거리 공간이면 $i \ne j$에서 $\delta(i, j) > 0$이다.
:::

## 예시와 반례

:::example[세 이름표의 가계도]
$\delta(1, 2) = 2$, $\delta(1, 3) = \delta(2, 3) = 6$이라 합시다. 최댓값 $6$이 두 번 나오므로 초거리 부등식이 성립합니다. $R = 3$으로 두면 $1$과 $2$의 갈림길의 높이는 $3 - 1 = 2$이고 $3$은 높이 $0$, 곧 뿌리에서 갈라집니다. 뿌리에서 길이 $3$인 변의 끝에 $3$이 있고, 길이 $2$인 변의 끝에서 길이 $1$인 변 둘로 갈라져 $1$과 $2$가 있습니다. $R = 5$로 두면 뿌리에서 길이 $2$인 변을 먼저 지난 뒤 같은 나무가 나옵니다.
:::

:::counterexample[나무 거리이지만 초거리 부등식을 만족하지 않는 예]
길이 $1$인 변 둘을 이은 경로에 차례로 $1$, $2$, $3$을 붙이면 $\delta(1, 3) = 2$이고 $\delta(1, 2) = \delta(2, 3) = 1$입니다. $2 \le \max\{1, 1\}$이 성립하지 않으므로, 이 $\delta$를 주는 어떤 나무에서도 세 이름표에서 같은 거리에 있는 꼭짓점은 없습니다.
:::

## 확인 질문

:::check[$n = 1$이면 (1)의 $R$로 어떤 수가 되는가?]
$\max \delta = 0$이므로 $R \ge 0$이면 됩니다. $R = 0$이면 꼭짓점 하나이고 $\rho = \nu(1)$입니다. $R > 0$이면 길이의 합이 $R$인 경로의 한 끝에 이름표를 붙이고 다른 끝을 $\rho$로 둡니다.
:::

:::check[초거리 부등식을 만족하는 $\delta$에 양의 실수를 곱하거나, $i \ne j$인 모든 값에 같은 양수 $c$를 더해도 초거리 부등식이 성립하는가?]
그렇습니다. 최댓값의 부등식은 양수를 곱해도, 양쪽에 $c$를 더해도 그대로입니다. $i$, $j$, $k$ 가운데 같은 것이 있을 때에는 $\delta \ge 0$이므로 따로 확인해도 성립합니다. 나무에서는 이름표마다 길이 $c/2$인 변을 아래에 더 붙인 것입니다.
:::
