---
title: 점의 순서가 주는 칩 배치
title_en: Chip Configurations from Orderings of the Points
aliases: [점의 순서가 주는 칩 배치, 회로망의 종수, 표준 칩 배치, 표준 인자, canonical divisor of a graph, non-special divisor, genus of a graph]
kind: theorem
field: combinatorics
msc: ["05C57"]
level: undergrad
summary: 점을 한 줄로 늘어놓고, 점마다 앞에 온 점과 잇는 변의 수에서 1을 뺀 만큼 칩을 놓는다. 이 배치는 빚을 없앨 수 없고, 빚을 없앨 수 없는 배치는 모두 이런 배치에서 칩을 덜어 낸 것과 동치이다. 여기에서 랭크를 최솟값으로 적는 식을 얻는다. 회로망의 종수와 표준 칩 배치도 정한다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, well-ordering-principle, prime-number, even-and-odd, sum-over-a-finite-set, graph, tree, weighted-network, weighted-spanning-trees, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, reduced-chip-configurations, dhar-burning-algorithm, rank-of-a-chip-configuration]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.4절의 종수의 정의와 각주 1 (p.5), 식 (1.11) (p.7), 2절 Lemma 2.7 (p.10–11), 3.2절 Lemma 3.2 (p.14–15), Theorem 3.3, Corollary 3.4 (p.15), Theorem 1.12 의 증명의 둘째 부분 (p.15–16)"
    checked: original
    note: "출처는 칩의 수가 g−1 이고 빚을 없앨 수 없는 배치의 집합 N 에 대한 조건 (RR1), (RR2)를 추상적으로 다룬 뒤(2절) 그래프에서 확인한다. 여기서는 순서가 주는 배치만으로 바로 진행한다. (2)는 Lemma 3.2, (4)는 Theorem 3.3, (6)은 Corollary 3.4 이고, (5)는 Lemma 2.7 에서 N 대신 순서가 주는 배치를 쓴 것이다. (1)에서 종수가 0 이상인 까닭과 0 인 경우의 판정을 더했다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "2.3절, Theorem 2.25 (p.8), 7.1절 (p.29–30)"
    checked: original
    note: "출처는 순서 대신 순환이 없는 방향 주기를 쓰고, 들어오는 화살이 없는 점이 sink 하나뿐일 때 점으로 들어오는 화살의 수에서 1을 뺀 배치가 칩이 가장 많은 초안정 배치라고 적는다. 순서를 정하면 앞에서 뒤로 가는 방향이 정해지고, 그 방향에서 들어오는 화살의 수는 앞에 오는 이웃과 잇는 변의 수이다. 7.1절에는 종수와 표준 배치의 정의가 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, $c(x, A)$, $c_x$, 칩 배치, $\deg$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, 동치 $\sim$과 "빚을 없앨 수 있다"는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], 랭크 $\operatorname{rk}$는 [[rank-of-a-chip-configuration|칩 배치의 랭크]]의 것이며, 그래프 $G_c$는 [[weighted-network|회로망과 전도도]]의 (5)의 것이다. $(V, c)$는 정수 회로망이고 $n = |V|$라 하자.

**종수와 표준 칩 배치.**
$$
\begin{gathered}
\mathrm{e}_c = \frac12 \sum_{x \in V} c_x, \\
g = \mathrm{e}_c - |V| + 1
\end{gathered}
$$
로 쓴다. $\mathrm{e}_c$는 겹친 변까지 센 **변의 수**이고, $g$를 $(V, c)$의 **회로망의 종수**(genus)라 한다. $x$에서의 값이 $c_x - 2$인 칩 배치를 $(V, c)$의 **표준 칩 배치**(canonical configuration)라 하고 $K_G$로 쓴다. 아래첨자 $G$는 이름의 일부이고, 라플라스 행렬 $\mathsf{K}_c$와는 다른 것이다.

**순서가 주는 칩 배치.** 전단사 $o : V \to \{1, \dots, n\}$을 $V$의 **순서**라 하고, $o(y) < o(x)$이면 $y$가 $x$보다 **앞**에 있다고 한다. $x$에서의 값이
$$
\begin{aligned}
\nu_o(x) = c(x, \{y \in V : {}& \\
o(y) < o(x)&\}) - 1
\end{aligned}
$$
인 칩 배치를 $\nu_o$로 쓴다. $\bar o(x) = n + 1 - o(x)$로 정한 순서 $\bar o$를 $o$를 **뒤집은 순서**라 한다.

칩 배치 $\zeta$에 대하여 $\zeta^+$를 $x$에서의 값이 $\max\{\zeta(x), 0\}$인 칩 배치라 하고 $\deg^+ \zeta = \deg \zeta^+$로 쓴다.

다음이 성립한다.

1. (변의 수와 종수) $\mathrm{e}_c$와 $g$는 정수이고 $g \ge 0$이다. $g = 0$인 것은 정확히 $G_c$가 나무이고 모든 변의 전도도가 $1$일 때이다. 모든 순서 $o$에서 $\deg \nu_o = g - 1$이고, $\deg K_G = 2g - 2$이다.
2. (빚을 없앨 수 없다) 모든 순서 $o$에서 $\operatorname{rk} \nu_o = -1$이다.
3. (뒤집은 순서) 모든 순서 $o$에서 $\nu_o + \nu_{\bar o} = K_G$이다.
4. (둘 가운데 하나) 칩 배치 $\xi$마다 다음 가운데 정확히 하나가 성립한다.
   - (i) $\xi$의 빚을 없앨 수 있다.
   - (ii) $\nu_o - \xi$의 빚을 없앨 수 있는 순서 $o$가 있다.
5. (랭크의 식) 칩 배치 $\xi$에 대하여 $\operatorname{rk} \xi + 1$은, $\xi' \sim \xi$인 칩 배치 $\xi'$과 순서 $o$ 전체에 걸친 $\deg^+(\xi' - \nu_o)$의 최솟값이다.
6. (칩의 수가 $g - 1$일 때) $\deg \xi = g - 1$이면, $\xi$의 빚을 없앨 수 없는 것은 정확히 $\xi \sim \nu_o$인 순서 $o$가 있을 때이다.
:::

:::english
Integral networks $(V, c)$, the numbers $c(x, A)$ and $c_x$, chip configurations, $\deg$, the equivalence $\sim$, "the debt can be removed", the rank $\operatorname{rk}$ and the graph $G_c$ are as in the earlier items. Let $(V, c)$ be an integral network and $n = |V|$.

**Genus and the canonical configuration.** Put $\mathrm{e}_c = \frac12 \sum_{x \in V} c_x$ and $g = \mathrm{e}_c - |V| + 1$. The number $\mathrm{e}_c$ is the **number of edges**, counted with multiplicity, and $g$ is the **genus** of $(V, c)$. The configuration with value $c_x - 2$ at $x$ is called the **canonical configuration** of $(V, c)$ and is written $K_G$. The subscript $G$ is part of the name; $K_G$ is not the Laplacian matrix $\mathsf{K}_c$.

**Configurations from orderings.** A bijection $o : V \to \{1, \dots, n\}$ is called an **ordering** of $V$, and $y$ comes **before** $x$ if $o(y) < o(x)$. Let $\nu_o$ be the configuration with value $\nu_o(x) = c(x, \{y \in V : o(y) < o(x)\}) - 1$ at $x$. The ordering $\bar o$ with $\bar o(x) = n + 1 - o(x)$ is the **reverse** of $o$.

For a configuration $\zeta$ let $\zeta^+$ be the configuration with value $\max\{\zeta(x), 0\}$ at $x$, and write $\deg^+ \zeta = \deg \zeta^+$.

The following hold.

1. (Edges and genus) $\mathrm{e}_c$ and $g$ are integers and $g \ge 0$. We have $g = 0$ if and only if $G_c$ is a tree and every edge has conductance $1$. For every ordering $o$, $\deg \nu_o = g - 1$; and $\deg K_G = 2g - 2$.
2. (The debt cannot be removed) $\operatorname{rk} \nu_o = -1$ for every ordering $o$.
3. (Reversal) $\nu_o + \nu_{\bar o} = K_G$ for every ordering $o$.
4. (Exactly one of two) For each configuration $\xi$ exactly one of the following holds.
   - (i) The debt of $\xi$ can be removed.
   - (ii) There is an ordering $o$ such that the debt of $\nu_o - \xi$ can be removed.
5. (A formula for the rank) For a configuration $\xi$, the number $\operatorname{rk} \xi + 1$ is the minimum of $\deg^+(\xi' - \nu_o)$ over all configurations $\xi' \sim \xi$ and all orderings $o$.
6. (Degree $g - 1$) If $\deg \xi = g - 1$, then the debt of $\xi$ cannot be removed if and only if $\xi \sim \nu_o$ for some ordering $o$.
:::

## 직관

점들이 한 줄로 서서 차례로 들어온다고 합시다. 새로 들어온 점은 먼저 와 있는 점들과 변으로 이어지고, 이어진 변마다 칩을 하나씩 받은 뒤 입장료로 하나를 냅니다. 이렇게 놓인 배치가 $\nu_o$입니다. 맨 먼저 온 점은 받는 것 없이 하나를 내므로 언제나 $-1$에서 시작합니다.

이 빚은 없앨 수 없습니다. 어떻게 발사하더라도 가장 많이 발사한 점들 가운데 맨 앞에 선 점을 보면, 그보다 앞에 선 이웃들은 발사를 덜 했으므로 그쪽 변마다 칩을 하나 이상 잃습니다. 받은 것을 다 돌려주고 입장료 $1$만큼 모자란 셈입니다.

(4)는 이런 배치가 빚을 없앨 수 없는 까닭의 전부라고 말합니다. 빚을 없앨 수 없는 배치는 줄인 배치로 바꾸었을 때 어떤 $\nu_o$보다 점마다 칩이 많지 않습니다. 그 순서는 [[dhar-burning-algorithm|불태우기]]에서 점이 타는 순서입니다. (5)는 이것을 수로 적은 것입니다. $\xi$를 빚을 없앨 수 없는 배치로 만들려면 적어도 몇 개를 빼야 하는지를 $\nu_o$와의 차로 잽니다.

"종수"라는 이름은 곡면의 구멍의 수에서 온 말이지만, 여기서는 변의 수에서 생성나무의 변의 수를 뺀 것일 뿐입니다. 나무이면 $0$이고 사이클 하나이면 $1$입니다.

## 증명

:::idea
$\nu_o$에서는 최대 원리와 순서로 빚이 남는 점을 찾는다. 빚을 없앨 수 없는 배치에서는 줄인 배치를 불태우는 순서 $o$를 쓰면 $\nu_o$가 그 배치 이상이다.
:::

:::hint
(2)에서는 $f$가 최댓값을 갖는 점 가운데 $o$의 값이 가장 작은 점에서 $\nu_o - \mathrm{L}_c f$의 값을 셈합니다.
:::

:::hint
$\alpha, \beta \ge 0$이고 $\zeta = \alpha - \beta$이면 점마다 $\zeta^+(x) \le \alpha(x)$입니다.
:::

:::proof
칩 배치와 칩 발사의 (n)을 "발사의 (n)", 칩 배치의 동치와 야코비 군의 (n)을 "동치의 (n)"으로 쓴다. 랭크의 정의에 의해 $\operatorname{rk} \xi = -1$인 것은 정확히 $\xi$의 빚을 없앨 수 없을 때이다.

**(1)의 증명.** 순서 $o$를 하나 잡자. $x \ne y$인 순서쌍 $(x, y)$를 $o(y) < o(x)$인 것과 $o(x) < o(y)$인 것으로 나누면, 두 순서쌍을 바꾸는 전단사와 $c(x, y) = c(y, x)$에 의해 두 쪽의 $c(x, y)$의 합이 같다. 고리가 없으므로 $\sum_{x \in V} c_x$는 그 두 합을 더한 것이고
$$
\begin{aligned}
\mathrm{e}_c &= \sum_{x \in V} c(x, \{y : o(y) < o(x)\}) \\
&= \deg \nu_o + n
\end{aligned}
$$
이다. 따라서 $\mathrm{e}_c$는 정수이고 $\deg \nu_o = \mathrm{e}_c - n = g - 1$이다. $\deg K_G = 2\mathrm{e}_c - 2n = 2g - 2$이다. 위의 합은 변 $\{x, y\} \in E_c$마다 $c(x, y)$를 한 번씩 더한 것이다. 전도도가 양의 정수이므로 $\mathrm{e}_c \ge |E_c|$이고, 등호는 정확히 모든 변의 전도도가 $1$일 때 성립한다. [[weighted-spanning-trees|생성나무와 두 조각 숲의 무게]]의 (1)의 (i)에 의해 $G_c$에는 생성나무 $T$가 있고 그 변은 $n - 1$개이므로 $|E_c| \ge n - 1$이며, 등호이면 $E_c$는 $T$의 변 집합이고 $G_c = T$는 나무이다. 거꾸로 $G_c$가 나무이면 $G_c$ 자신이 생성나무이므로 $|E_c| = n - 1$이다. 따라서 $g = \mathrm{e}_c - (n - 1) \ge 0$이고, $g = 0$인 것은 정확히 두 등호가 함께 성립할 때이다.

**(2)의 증명.** $\eta \sim \nu_o$라 하고 $\eta = \nu_o - \mathrm{L}_c f$라 하자. $f$가 최댓값 $M$을 갖는 점 가운데 $o$의 값이 가장 작은 점을 $u$라 한다. 모든 $y$에서 $f(u) - f(y) \ge 0$이고, $o(y) < o(u)$이면 $f(y) \ne M$이므로 [[prime-number]]의 (Z1)에 의해 $f(u) - f(y) \ge 1$이다. 따라서 $\mathrm{L}_c f(u) \ge c(u, \{y : o(y) < o(u)\}) = \nu_o(u) + 1$이고 $\eta(u) \le -1$이다. $\nu_o$와 동치인 배치에는 모두 빚이 있다.

**(3)의 증명.** $\bar o(y) < \bar o(x)$인 것은 정확히 $o(x) < o(y)$일 때이다. $c(x, x) = 0$이므로 $\nu_o(x) + \nu_{\bar o}(x)$는 $x$의 앞에 있는 점과 뒤에 있는 점으로 가는 변의 수를 더한 $c_x$에서 $2$를 뺀 것이다.

**(4)의 증명.** (i)과 (ii)가 함께 성립하면 동치의 (4)의 (ii)에 의해 그 합 $\nu_o$의 빚을 없앨 수 있고, (2)에 모순이다. (i)이 성립하지 않는다고 하자. $q \in V$를 하나 잡고 $\xi_1 = \operatorname{red}_q \xi$라 하면 [[reduced-chip-configurations|줄인 칩 배치]]의 (4)에 의해 $\xi_1(q) \le -1$이다. 다르의 불태우기의 (4)에 의해 $o(q) = 1$이고 $x \ne q$이면 $\xi_1(x) < c(x, \{y : o(y) < o(x)\})$인 순서 $o$가 있다. (Z1)에 의해 $x \ne q$에서 $\xi_1(x) \le \nu_o(x)$이고, $q$의 앞에는 점이 없으므로 $\nu_o(q) = -1 \ge \xi_1(q)$이다. 따라서 $\nu_o - \xi_1 \ge 0$이고 $\nu_o - \xi \sim \nu_o - \xi_1$이므로 (ii)가 성립한다.

**(5)의 증명.** $\deg^+(\xi' - \nu_o)$는 $0$ 이상인 정수이므로 최솟값 $m$이 있다([[well-ordering-principle|정렬 원리]]). 최솟값을 주는 $\xi'$과 $o$를 잡고 $\alpha = (\xi' - \nu_o)^+$, $\beta = \alpha - (\xi' - \nu_o)$로 두면 $\alpha, \beta \ge 0$이고 $\deg \alpha = m$이다. $\xi - \alpha \sim \xi' - \alpha = \nu_o - \beta$이다. $\xi - \alpha$의 빚을 없앨 수 있으면 $\beta \ge 0$을 더한 $\nu_o$의 빚도 없앨 수 있어 (2)에 모순이다. 따라서 $\xi$는 칩 $m$개를 견디지 못하고 $\operatorname{rk} \xi \le m - 1$이다.

거꾸로 $k = \operatorname{rk} \xi$라 하자. 칩 배치의 랭크의 (1)에 의해 $\xi$는 칩 $k + 1$개를 견디지 못하므로($k = -1$이면 $\xi$의 빚을 없앨 수 없다는 말이다) $\alpha \ge 0$, $\deg \alpha = k + 1$이고 $\xi - \alpha$의 빚을 없앨 수 없는 $\alpha$가 있다. (4)에 의해 $\nu_o - \xi + \alpha \sim \beta$, $\beta \ge 0$인 순서 $o$와 $\beta$가 있다. $\xi' = \nu_o + \alpha - \beta$로 두면 $\xi' \sim \xi$이고 $\xi' - \nu_o = \alpha - \beta$이다. 점마다 $\alpha(x) - \beta(x) \le \alpha(x)$이고 $0 \le \alpha(x)$이므로 $\deg^+(\xi' - \nu_o) \le \deg \alpha = k + 1$이다. 따라서 $m \le k + 1$이고, 앞의 부등식과 합치면 $m = \operatorname{rk} \xi + 1$이다.

**(6)의 증명.** $\xi \sim \nu_o$이면 (2)에 의해 빚을 없앨 수 없다. 거꾸로 빚을 없앨 수 없으면 (4)에 의해 $\nu_o - \xi$의 빚을 없앨 수 있는 $o$가 있고, (1)에 의해 그 칩의 수는 $0$이므로 동치의 (4)의 (iii)에 의해 $\nu_o - \xi \sim 0$이다.
:::

## 예시와 반례

:::example[삼각형의 순서 1, 2, 3]
전도도가 모두 $1$인 삼각형에서 $\mathrm{e}_c = 3$, $g = 1$이고 $K_G = (0, 0, 0)$입니다. $o(i) = i$이면 $\nu_o = (-1, 0, 1)$이고 뒤집은 순서에서는 $(1, 0, -1)$입니다. 더하면 $K_G$입니다. 칩의 수가 $0 = g - 1$이고, 둘 다 $0$과 동치가 아닙니다.
:::

:::example[랭크를 최솟값으로 셈하기]
같은 삼각형에서 $\xi = (1, 1, 0)$이라 합시다. $\{1, 2\}$를 발사한 $\xi' = (0, 0, 2)$와 $\nu_o = (-1, 0, 1)$의 차는 $(1, 0, 1)$이고 $\deg^+$는 $2$입니다. $\deg(\xi' - \nu_o)$는 언제나 $2$이므로 $\deg^+$는 $2$보다 작을 수 없습니다. 따라서 $\operatorname{rk} \xi = 2 - 1 = 1$입니다.
:::

:::counterexample[점마다 1 을 빼지 않은 배치]
$\nu_o$에서 $1$을 빼지 않으면 (2)가 성립하지 않습니다. $x$에서의 값이 $c(x, \{y : o(y) < o(x)\})$인 배치에는 빚이 없습니다.
:::

## 확인 질문

:::check[두 점을 변 m개로 이은 회로망에서 순서가 주는 배치와 종수는 무엇인가?]
$\mathrm{e}_c = m$이고 $g = m - 2 + 1 = m - 1$입니다. 순서는 둘이고 배치는 $(-1, m - 1)$과 $(m - 1, -1)$입니다. 한 점이 발사하면 서로 옮겨 가므로 이 둘은 동치입니다. 합은 $(m - 2, m - 2) = K_G$입니다.
:::

:::check[종수가 0 인 회로망에서 빚을 없앨 수 없는 배치는 어떤 것인가?]
칩의 수가 음수인 배치입니다. (4)에 의해 빚을 없앨 수 없으면 $\nu_o - \xi$의 빚을 없앨 수 있으므로 $\deg \nu_o - \deg \xi \ge 0$, 곧 $\deg \xi \le g - 1 = -1$입니다. 거꾸로 칩의 수가 음수이면 빚을 없앨 수 없습니다.
:::
