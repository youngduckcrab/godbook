---
title: 회로망의 리만–로흐 정리에서 나오는 것
title_en: Consequences of the Riemann–Roch Theorem for Networks
aliases: [표준 칩 배치의 랭크, 그래프의 클리퍼드 정리, 달러 게임의 승리 조건, Clifford's theorem for graphs, dollar game]
kind: theorem
field: combinatorics
msc: ["05C57"]
level: undergrad
summary: 회로망의 리만–로흐 정리에서 표준 칩 배치의 랭크가 종수에서 1을 뺀 수라는 것, 칩이 종수만큼 있으면 언제나 빚을 없앨 수 있고 그보다 적으면 그렇지 않은 배치가 있다는 것, 칩이 많으면 랭크가 칩의 수로 정해진다는 것, 랭크가 칩의 수의 절반을 넘지 않는다는 클리퍼드의 부등식을 이끌어 낸다.
requires: [function, finite-set, tree, sum-over-a-finite-set, weighted-network, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, rank-of-a-chip-configuration, configurations-from-vertex-orders, riemann-roch-for-networks]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "Theorem 1.9 (p.6), Remark 1.13 (p.7–8), Remark 2.4 (p.9–10), 3.3절 Corollary 3.5 (p.16), 4.1절 (p.17)"
    checked: original
    note: "(1)은 Remark 2.4 의 r(K) = g − 1, (2)는 Theorem 1.9, (4)는 Corollary 3.5 이다. 출처의 클리퍼드 정리는 D 에 빚이 없고 K − D 의 빚을 없앨 수 있을 때의 것이고, 여기서는 칩의 수가 0 이상 2g 이하인 모든 배치로 적었다. Corollary 3.5 다음 문단은 K − D 의 빚을 없앨 수 없으면 랭크가 칩의 수로 정해진다고 적으며, (3)은 그 특별한 경우이다. (6)의 표준 칩 배치의 랭크는 Remark 1.13 의 첫 예이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, 칩 배치, $\deg$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, "빚을 없앨 수 있다"는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], 랭크 $\operatorname{rk}$는 [[rank-of-a-chip-configuration|칩 배치의 랭크]], 회로망의 종수와 표준 칩 배치 $K_G$는 [[configurations-from-vertex-orders|점의 순서가 주는 칩 배치]]의 것이다. $(V, c)$는 정수 회로망이고 $g$는 그 종수, $\xi$는 칩 배치라 하자.

다음이 성립한다.

1. (표준 칩 배치의 랭크) $\operatorname{rk} K_G = g - 1$이다.
2. (빚을 언제나 없앨 수 있는 칩의 수) $\deg \xi \ge g$이면 $\xi$의 빚을 없앨 수 있다. $d \le g - 1$인 정수 $d$마다 칩의 수가 $d$이고 빚을 없앨 수 없는 칩 배치가 있다.
3. (칩이 많을 때) $\deg \xi > 2g - 2$이면 $\operatorname{rk} \xi = \deg \xi - g$이다.
4. (클리퍼드의 부등식) $0 \le \deg \xi \le 2g$이면 $2 \operatorname{rk} \xi \le \deg \xi$이다.
5. (종수가 작을 때) $g = 0$이면 $\deg \xi \ge 0$인 모든 $\xi$에서 $\operatorname{rk} \xi = \deg \xi$이다. $g = 1$이면 $K_G \sim 0$이고, $\deg \xi \ge 1$인 모든 $\xi$에서 $\operatorname{rk} \xi = \deg \xi - 1$이다.
6. (두 점과 변 $m$개) $V = \{1, 2\}$이고 $c(1, 2) = m$이면 $g = m - 1$이고, 표준 칩 배치는 두 점에서의 값이 모두 $m - 2$이며 랭크는 $m - 2$이다. $m \ge 2$이면 두 점에 칩을 하나씩 놓은 배치의 랭크는 $1$이다.
:::

:::english
Integral networks $(V, c)$, chip configurations, $\deg$, "the debt can be removed", the rank $\operatorname{rk}$, the genus of a network and the canonical configuration $K_G$ are as in the earlier items. Let $(V, c)$ be an integral network of genus $g$ and $\xi$ a chip configuration.

The following hold.

1. (Rank of the canonical configuration) $\operatorname{rk} K_G = g - 1$.
2. (How many chips always suffice) If $\deg \xi \ge g$, then the debt of $\xi$ can be removed. For every integer $d \le g - 1$ there is a configuration of degree $d$ whose debt cannot be removed.
3. (Many chips) If $\deg \xi > 2g - 2$, then $\operatorname{rk} \xi = \deg \xi - g$.
4. (Clifford's inequality) If $0 \le \deg \xi \le 2g$, then $2 \operatorname{rk} \xi \le \deg \xi$.
5. (Small genus) If $g = 0$, then $\operatorname{rk} \xi = \deg \xi$ for every $\xi$ with $\deg \xi \ge 0$. If $g = 1$, then $K_G \sim 0$, and $\operatorname{rk} \xi = \deg \xi - 1$ for every $\xi$ with $\deg \xi \ge 1$.
6. (Two points and $m$ edges) If $V = \{1, 2\}$ and $c(1, 2) = m$, then $g = m - 1$, the canonical configuration has value $m - 2$ at both points, and its rank is $m - 2$. If $m \ge 2$, the configuration with one chip at each of the two points has rank $1$.
:::

## 직관

(2)는 놀이의 규칙으로 읽을 수 있습니다. 사람들이 저마다 돈이나 빚을 가지고 시작하고, 발사와 거두기로 모두의 빚을 없애면 이깁니다. 전체 금액이 종수 $g$ 이상이면 처음에 어떻게 나누어 가졌든 이길 수 있습니다. 전체가 $g - 1$ 이하이면 나누어 가진 모양에 따라 이길 수 없는 판이 있습니다. 통로가 복잡하게 얽힐수록 $g$가 커지고, 언제나 이기기 위해 필요한 돈도 늘어납니다.

칩의 수를 가로축, 랭크를 세로축에 놓고 보면 세 구간이 보입니다. 칩의 수가 음수이면 랭크는 $-1$입니다. $2g - 2$를 넘으면 랭크는 기울기 $1$인 직선 위에 있습니다. 그 사이에서는 같은 칩의 수에서도 랭크가 여러 값을 가질 수 있고, (4)는 그 값이 기울기 $\frac12$인 직선 위로 올라가지 못한다고 말합니다. 표준 칩 배치는 칩이 $2g - 2$개이고 랭크가 $g - 1$이므로 바로 그 직선 위에 있습니다.

## 증명

:::idea
$\xi = K_G$를 넣어 (1)을 얻고, 칩의 수가 음수인 배치의 랭크가 $-1$이라는 것으로 (3)을 얻는다. (4)는 두 랭크의 합이 $\operatorname{rk} K_G$ 이하라는 것과 리만–로흐 정리를 더한 것이다.
:::

:::hint
$\operatorname{rk} \xi \ge 0$이고 $\operatorname{rk}(K_G - \xi) \ge 0$이면 $\operatorname{rk} \xi + \operatorname{rk}(K_G - \xi) \le \operatorname{rk} K_G$입니다. 둘 가운데 하나가 $-1$인 경우는 따로 봅니다.
:::

:::proof
회로망의 리만–로흐 정리의 (n)을 "리만–로흐의 (n)", 칩 배치의 랭크의 (n)을 "랭크의 (n)", 점의 순서가 주는 칩 배치의 (n)을 "순서의 (n)"으로 쓴다. 순서의 (1)에 의해 $\deg K_G = 2g - 2$이고 $g \ge 0$이다.

**(1)의 증명.** 랭크의 (2)에 의해 $\operatorname{rk} 0 = 0$이다. 리만–로흐의 (1)에 $\xi = K_G$를 넣으면 $\operatorname{rk} K_G - 0 = 2g - 2 - g + 1 = g - 1$이다.

**(2)의 증명.** $\deg \xi \ge g$이면 리만–로흐의 (2)에 의해 $\operatorname{rk} \xi \ge 0$이다. $d \le g - 1$이면 순서 $o$와 점 $q$를 하나씩 잡고 $\xi = \nu_o - (g - 1 - d)\chi_q$라 하자. 순서의 (1)에 의해 칩의 수는 $d$이다. 이 배치의 빚을 없앨 수 있으면 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]]의 (4)의 (ii)에 의해 $\nu_o$의 빚도 없앨 수 있어 순서의 (2)에 모순이다.

**(3)의 증명.** $\deg(K_G - \xi) < 0$이므로 랭크의 (2)에 의해 $K_G - \xi$의 빚을 없앨 수 없고, 리만–로흐의 (2)의 등호가 성립한다.

**(4)의 증명.** $\operatorname{rk} \xi = -1$이면 $-2 \le \deg \xi$이므로 참이다. $\operatorname{rk}(K_G - \xi) = -1$이면 리만–로흐의 (2)에 의해 $2\operatorname{rk} \xi = 2\deg \xi - 2g$이고, $\deg \xi \le 2g$이므로 이것은 $\deg \xi$ 이하이다. 두 랭크가 모두 $0$ 이상이라 하자. 랭크의 (3)과 (1)에 의해
$$
\begin{aligned}
&\operatorname{rk} \xi + \operatorname{rk}(K_G - \xi) \\
&\quad \le \operatorname{rk} K_G = g - 1
\end{aligned}
$$
이다. 리만–로흐의 (1)의 등식을 더하면 $2 \operatorname{rk} \xi \le \deg \xi$이다.

**(5)의 증명.** $g = 0$이면 $2g - 2 = -2$이므로 (3)에서 나온다. $g = 1$이면 $\deg K_G = 0$이고 (1)에 의해 $\operatorname{rk} K_G = 0$이므로 랭크의 (2)에 의해 $K_G \sim 0$이다. $\deg \xi \ge 1 > 2g - 2$이면 (3)에서 나온다.

**(6)의 증명.** $c_1 = c_2 = m$이므로 변의 수는 $m$이고 $g = m - 2 + 1$이다. $K_G$의 값은 정의에서, 랭크는 (1)에서 나온다. $m \ge 2$이고 $\xi$가 두 점에 칩을 하나씩 놓은 배치라 하자. 어느 점에서 하나를 빼도 빚이 없으므로 $\operatorname{rk} \xi \ge 1$이다. $g \ge 1$이고 $\deg \xi = 2 \le 2g$이므로 (4)에 의해 $\operatorname{rk} \xi \le 1$이다.
:::

## 예시와 반례

:::example[점 네 개의 완전그래프]
서로 다른 두 점의 전도도가 모두 $1$인 네 점에서 $g = 3$, $K_G = (1, 1, 1, 1)$이고 랭크는 $2$입니다. 칩이 $3$개 이상이면 언제나 빚을 없앨 수 있습니다. 칩이 $2$개이고 빚을 없앨 수 없는 배치로는 순서 $1, 2, 3, 4$가 주는 $\nu_o = (-1, 0, 1, 2)$가 있습니다. 칩이 $5$개 이상이면 랭크는 칩의 수에서 $3$을 뺀 수입니다. 칩이 $4$개이면 $(1, 1, 1, 1)$의 랭크는 $2$이고, $K_G$와 동치가 아닌 배치의 랭크는 리만–로흐 정리에 의해 $4 - 3 + 1 - 1 = 1$입니다. $K_G - \xi$의 칩의 수가 $0$이고 $0$과 동치가 아니어서 그 랭크가 $-1$이기 때문입니다.
:::

:::example[클리퍼드의 부등식에서 등호가 성립하는 배치]
두 점을 변 $m \ge 2$개로 이은 회로망에서 $0 \le j \le m - 1$일 때 $(j, j)$의 랭크는 $j$입니다. 칩 $j$개를 어떻게 빼도 빚이 없으므로 $j$ 이상이고, $2j \le 2g$이므로 (4)에 의해 $j$ 이하입니다. 칩의 수의 꼭 절반입니다. 한편 $m \ge 3$이면 $(2, 0)$의 랭크는 $0$입니다. $2$에서 하나를 뺀 $(2, -1)$은 $(2 - tm, tm - 1)$ 꼴로만 옮겨 가는데 둘 다 $0$ 이상이 될 수 없기 때문입니다.
:::

:::counterexample[칩이 2g개보다 많을 때의 클리퍼드 부등식]
$\deg \xi = 2g + 1$이면 (3)에 의해 $\operatorname{rk} \xi = g + 1$이고 $2 \operatorname{rk} \xi = 2g + 2 > \deg \xi$입니다. (4)의 범위를 더 넓힐 수 없습니다.
:::

## 확인 질문

:::check[칩이 정확히 g − 1 개이면 빚을 없앨 수 있는 배치도 있는가?]
$g \ge 1$이면 있습니다. 한 점에 칩 $g - 1$개를 놓으면 빚이 없습니다. $g = 0$이면 칩의 수가 $-1$이므로 없습니다.
:::

:::check[랭크가 칩의 수와 같고 칩의 수가 1 이상인 배치가 있으면 종수는 얼마인가?]
$0$입니다. $d = \deg \xi \ge 1$이고 $\operatorname{rk} \xi = d$라 합시다. $d \le 2g$이면 (4)에 의해 $2d \le d$가 되어 모순입니다. $d > 2g$이면 (3)에 의해 $d = d - g$이므로 $g = 0$입니다. 그러면 회로망은 전도도가 모두 $1$인 나무입니다.
:::
