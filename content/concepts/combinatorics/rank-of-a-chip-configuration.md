---
title: 칩 배치의 랭크
title_en: The Rank of a Chip Configuration
aliases: [칩 배치의 랭크, 인자의 랭크, 선형계의 차원, rank of a divisor on a graph, dimension of a linear system]
kind: definition
field: combinatorics
msc: ["05C57"]
level: undergrad
summary: 칩 배치의 랭크는 어디에서 칩을 몇 개까지 빼앗겨도 빚을 없앨 수 있는지를 잰다. 처음부터 빚을 없앨 수 없으면 −1이다. 랭크가 동치류로 정해지고 칩의 수를 넘지 않으며, 칩을 하나 빼면 많아야 1만큼 줄어든다는 것과, 줄인 배치로 랭크를 셈하는 법을 보인다.
requires: [set, function, finite-set, well-ordering-principle, prime-number, mathematical-induction, sum-over-a-finite-set, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations, reduced-chip-configurations]
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.6절 (p.7), Remark 1.10 (p.7), Remark 1.13 (ii) (p.7–8), 2절 Lemma 2.1 과 그 앞 (p.9)"
    checked: original
    note: "출처는 배치의 빚이 없는 동치류의 원소 전체를 선형계라 하고 랭크를 그 dimension 이라 부른다. 여기서는 랭크라 부른다. (3)은 Lemma 2.1 이고, 출처의 증명은 칩을 늘어놓아 둘로 나눈다. (2)의 칩의 수가 음수이거나 0 인 경우는 출처가 쉽게 보인다고 적은 것이다. 출처는 정수 s ≥ 0 마다 랭크가 s 이상일 조건을 적어 랭크를 정하는데, 이 조건을 만족하는 s 가 끊이지 않고 이어진다는 것을 (1)에서 증명했다. (5)는 줄인 배치로 다시 적은 것이다. Remark 1.13 (ii)는 칩이 두 개이고 랭크가 0 인 배치를 든다. 반례 '칩이 있어도 랭크가 0 인 배치'와 같은 생각이다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "7.1절 (p.29–30)"
    checked: original
    note: "출처는 같은 랭크를 방향이 없는 그래프에서 정의한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, 칩 배치, $\deg$, $\chi_x$, $\xi \ge 0$은 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, 동치 $\sim$과 "빚을 없앨 수 있다"는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]], $\operatorname{red}_q \xi$는 [[reduced-chip-configurations|줄인 칩 배치]]의 것이다. $(V, c)$는 정수 회로망이다.

**랭크.** $\xi$가 칩 배치이고 $k$가 $0$ 이상인 정수라 하자. $\eta \ge 0$이고 $\deg \eta = k$인 모든 칩 배치 $\eta$에 대하여 $\xi - \eta$의 빚을 없앨 수 있을 때, $\xi$가 **칩 $k$개를 견딘다**고 한다. $\xi$가 칩 $0$개를 견딘다는 것은 $\xi$의 빚을 없앨 수 있다는 말이다. $\xi$의 빚을 없앨 수 없으면 $\operatorname{rk} \xi = -1$로 두고, 없앨 수 있으면 $\xi$가 칩 $k$개를 견디는 $0$ 이상인 정수 $k$ 가운데 가장 큰 것을 $\operatorname{rk} \xi$로 둔다. 이 정수 $\operatorname{rk} \xi$를 $\xi$의 **랭크**(rank)라 한다. 가장 큰 것이 있다는 것은 아래 (1)이다.

다음이 성립한다. 아래에서 $\xi$, $\eta$는 칩 배치이다.

1. (뜻이 정해진다) $\xi$가 칩 $k$개를 견디면 $k \le \deg \xi$이고, $0 \le j \le k$인 모든 정수 $j$에서 $\xi$는 칩 $j$개를 견딘다. 따라서 $0$ 이상인 정수 $k$에 대하여 $\operatorname{rk} \xi \ge k$인 것은 정확히 $\xi$가 칩 $k$개를 견딜 때이다.
2. (칩의 수와 견주기) $\xi \sim \eta$이면 $\operatorname{rk} \xi = \operatorname{rk} \eta$이다. $\operatorname{rk} \xi \ge 0$이면 $\operatorname{rk} \xi \le \deg \xi$이다. $\deg \xi < 0$이면 $\operatorname{rk} \xi = -1$이다. $\deg \xi = 0$이면 $\xi \sim 0$일 때 $\operatorname{rk} \xi = 0$이고, 아니면 $\operatorname{rk} \xi = -1$이다.
3. (합) $\operatorname{rk} \xi \ge 0$이고 $\operatorname{rk} \eta \ge 0$이면
   $$
   \operatorname{rk}(\xi + \eta) \ge \operatorname{rk} \xi + \operatorname{rk} \eta
   $$
   이다.
4. (칩 하나 빼기) $x \in V$이고 $\operatorname{rk} \xi \ge 0$이면
   $$
   \begin{aligned}
   \operatorname{rk} \xi - 1 &\le \operatorname{rk}(\xi - \chi_x) \\
   &\le \operatorname{rk} \xi
   \end{aligned}
   $$
   이고, $\operatorname{rk}(\xi - \chi_x) = \operatorname{rk} \xi - 1$인 $x \in V$가 있다.
5. (줄인 배치로 셈하기) $q \in V$이면, $\operatorname{rk} \xi \ge 0$인 것은 정확히 $(\operatorname{red}_q \xi)(q) \ge 0$일 때이다. $\operatorname{rk} \xi \ge 1$인 것은 정확히 모든 $q \in V$에서 $(\operatorname{red}_q \xi)(q) \ge 1$일 때이다.
:::

:::english
Integral networks $(V, c)$, chip configurations, $\deg$, $\chi_x$, $\xi \ge 0$, the equivalence $\sim$, "the debt can be removed" and $\operatorname{red}_q \xi$ are as in the earlier items. Let $(V, c)$ be an integral network.

**Rank.** Let $\xi$ be a configuration and $k \ge 0$ an integer. We say that $\xi$ **withstands the loss of $k$ chips** if, for every configuration $\eta \ge 0$ with $\deg \eta = k$, the debt of $\xi - \eta$ can be removed. Withstanding the loss of $0$ chips means that the debt of $\xi$ can be removed. If the debt of $\xi$ cannot be removed, put $\operatorname{rk} \xi = -1$; otherwise let $\operatorname{rk} \xi$ be the largest integer $k \ge 0$ such that $\xi$ withstands the loss of $k$ chips. The integer $\operatorname{rk} \xi$ is called the **rank** of $\xi$. That there is a largest one is (1) below.

The following hold, where $\xi$ and $\eta$ are configurations.

1. (The rank is well defined) If $\xi$ withstands the loss of $k$ chips, then $k \le \deg \xi$, and $\xi$ withstands the loss of $j$ chips for every integer $j$ with $0 \le j \le k$. Hence, for an integer $k \ge 0$, $\operatorname{rk} \xi \ge k$ if and only if $\xi$ withstands the loss of $k$ chips.
2. (Comparison with the degree) If $\xi \sim \eta$ then $\operatorname{rk} \xi = \operatorname{rk} \eta$. If $\operatorname{rk} \xi \ge 0$ then $\operatorname{rk} \xi \le \deg \xi$. If $\deg \xi < 0$ then $\operatorname{rk} \xi = -1$. If $\deg \xi = 0$, then $\operatorname{rk} \xi = 0$ when $\xi \sim 0$, and $\operatorname{rk} \xi = -1$ otherwise.
3. (Sums) If $\operatorname{rk} \xi \ge 0$ and $\operatorname{rk} \eta \ge 0$, then $\operatorname{rk}(\xi + \eta) \ge \operatorname{rk} \xi + \operatorname{rk} \eta$.
4. (Removing one chip) If $x \in V$ and $\operatorname{rk} \xi \ge 0$, then $\operatorname{rk} \xi - 1 \le \operatorname{rk}(\xi - \chi_x) \le \operatorname{rk} \xi$, and there is $x \in V$ with $\operatorname{rk}(\xi - \chi_x) = \operatorname{rk} \xi - 1$.
5. (Computing with reduced configurations) If $q \in V$, then $\operatorname{rk} \xi \ge 0$ if and only if $(\operatorname{red}_q \xi)(q) \ge 0$. We have $\operatorname{rk} \xi \ge 1$ if and only if $(\operatorname{red}_q \xi)(q) \ge 1$ for every $q \in V$.
:::

## 직관

빚을 없앨 수 있는 배치라도 얼마나 넉넉한지는 다릅니다. 심술궂은 상대가 칩 $k$개를 아무 데서나 빼 간다고 합시다. 상대가 어떻게 빼더라도 발사를 해서 다시 빚을 없앨 수 있는 가장 큰 $k$가 랭크입니다. 상대가 고르는 자리마다 막아 낼 수 있어야 하므로 "모든 $\eta$에 대하여"가 들어갑니다.

칩의 수가 크다고 랭크가 큰 것은 아닙니다. 칩이 한 점에 몰려 있고 그곳에서 다른 곳으로 옮기기 어려우면, 먼 점에서 하나만 빼도 막지 못합니다. 그래도 랭크가 칩의 수를 넘지는 못합니다. 있는 것보다 많이 빼앗기면 전체가 음수가 되기 때문입니다.

이름은 대수곡선의 이론에서 온 말을 옮긴 것입니다. 이 강의는 그 이론을 쓰지 않고, 칩 배치에 대한 정의와 증명만으로 진행합니다.

## 성질의 증명

:::proof
칩 배치의 동치와 야코비 군의 (n)을 "동치의 (n)"으로 쓴다.

**(1)의 증명.** $\xi$가 칩 $k$개를 견딘다고 하고 $q \in V$를 하나 잡는다. $k\chi_q \ge 0$의 칩의 수가 $k$이므로 $\xi - k\chi_q$의 빚을 없앨 수 있고, 동치의 (4)의 (iii)에 의해 $\deg \xi - k \ge 0$이다. $0 \le j \le k$이고 $\eta \ge 0$, $\deg \eta = j$이면 $\eta + (k - j)\chi_q \ge 0$의 칩의 수가 $k$이므로 $\xi - \eta - (k - j)\chi_q$의 빚을 없앨 수 있다. 여기에 $(k - j)\chi_q \ge 0$을 더한 $\xi - \eta$의 빚도 없앨 수 있다(동치의 (4)의 (ii)). 따라서 견디는 $k$ 전체의 집합은 위로 유계이고, 공집합이 아니면 가장 큰 원소가 있다([[well-ordering-principle|정렬 원리]]). 견디는 수보다 작은 $0$ 이상인 정수는 모두 견디는 수이므로 마지막 문장이 나온다.

**(2)의 증명.** $\xi \sim \xi'$이면 $\xi - \eta \sim \xi' - \eta$이므로 두 배치가 견디는 $k$는 같다. 둘째 문장은 (1)이다. $\deg \xi < 0$이거나, $\deg \xi = 0$이고 $\xi \sim 0$이 아니면 동치의 (4)의 (iii)에 의해 빚을 없앨 수 없다. $\deg \xi = 0$이고 $\xi \sim 0$이면 빚을 없앨 수 있으므로 $0 \le \operatorname{rk} \xi \le \deg \xi = 0$이다.

**(3)의 증명.** 먼저 $\theta \ge 0$이고 $0 \le a \le \deg \theta$이면 $\alpha \ge 0$, $\theta - \alpha \ge 0$, $\deg \alpha = a$인 $\alpha$가 있음을 $a$에 대한 귀납법으로 보인다. $a = 0$이면 $\alpha = 0$이다. $a < \deg \theta$에서 $\alpha$가 있으면 $\deg(\theta - \alpha) > 0$이고 $\theta - \alpha \ge 0$이므로 $\theta - \alpha$의 값이 $1$ 이상인 점 $x$가 있고 $\alpha + \chi_x$가 $a + 1$에서 원하는 배치이다. 이제 $a = \operatorname{rk} \xi$, $b = \operatorname{rk} \eta$라 하고 $\theta \ge 0$, $\deg \theta = a + b$라 하자. 위의 $\alpha$를 잡고 $\beta = \theta - \alpha$로 두면 $\beta \ge 0$, $\deg \beta = b$이다. $\xi - \alpha$와 $\eta - \beta$의 빚을 없앨 수 있으므로 그 합 $\xi + \eta - \theta$의 빚도 없앨 수 있다. 따라서 $\xi + \eta$는 칩 $a + b$개를 견딘다.

**(4)의 증명.** $k = \operatorname{rk} \xi$라 하자. $\xi - \chi_x$가 칩 $j$개를 견디면 $\xi = (\xi - \chi_x) + \chi_x$도 동치의 (4)의 (ii)에 의해 $j$개를 견디므로 $\operatorname{rk}(\xi - \chi_x) \le k$이다. $k = 0$이면 첫째 부등식은 $-1$ 이상이라는 말이다. $k \ge 1$이고 $\eta \ge 0$, $\deg \eta = k - 1$이면 $\eta + \chi_x$의 칩의 수는 $k$이므로 $(\xi - \chi_x) - \eta$의 빚을 없앨 수 있고, $\operatorname{rk}(\xi - \chi_x) \ge k - 1$이다. $\xi$는 칩 $k + 1$개를 견디지 못하므로 $\eta \ge 0$, $\deg \eta = k + 1$이고 $\xi - \eta$의 빚을 없앨 수 없는 $\eta$가 있다. $\eta(x) \ge 1$인 $x$를 잡으면 $\eta - \chi_x \ge 0$의 칩의 수는 $k$이고 $(\xi - \chi_x) - (\eta - \chi_x)$의 빚을 없앨 수 없으므로 $\xi - \chi_x$는 $k$개를 견디지 못한다. 따라서 $\operatorname{rk}(\xi - \chi_x) = k - 1$이다.

**(5)의 증명.** 첫째 문장은 [[reduced-chip-configurations|줄인 칩 배치]]의 (4)이다. $\eta \ge 0$이고 $\deg \eta = 1$인 $\eta$는 $\chi_q$($q \in V$)뿐이므로, $\operatorname{rk} \xi \ge 1$인 것은 정확히 모든 $q$에서 $\xi - \chi_q$의 빚을 없앨 수 있을 때이다. 줄인 칩 배치의 (1)에 의해 $\operatorname{red}_q \xi - \chi_q$는 $\xi - \chi_q$와 동치인 $q$-줄인 배치이므로, 이것은 $(\operatorname{red}_q \xi)(q) - 1 \ge 0$이라는 말이다.
:::

## 예시와 반례

:::example[네 점 사이클의 마주 보는 두 점]
점 $1, 2, 3, 4$를 이 순서로 둥글게 이은 전도도 $1$인 사이클에서 $\xi = (1, 0, 1, 0)$이라 합시다. $1$이나 $3$에서 칩을 하나 빼면 빚이 없습니다. $\{1, 3, 4\}$를 한꺼번에 발사하면 $(0, 2, 0, 0)$이 되므로 $2$에서 하나 빼도 괜찮고, $\{1, 2, 3\}$을 발사하면 $(0, 0, 0, 2)$가 되므로 $4$에서 빼도 괜찮습니다. 따라서 $\operatorname{rk} \xi \ge 1$입니다.

$\operatorname{rk} \xi \ge 2$이면 $\xi - 2\chi_1 = (-1, 0, 1, 0)$의 빚을 없앨 수 있어야 하고, 칩의 수가 $0$이므로 $0$과 동치여야 합니다. $\mathrm{L}_c f = (-1, 0, 1, 0)$이라 합시다. 점 $2$와 $4$에서의 값이 $0$이므로 $2f(2) = f(1) + f(3) = 2f(4)$이고 $f(2) = f(4)$입니다. 그러면 점 $1$에서의 값은 $2f(1) - 2f(2)$로 짝수여서 $-1$이 될 수 없습니다. 따라서 $\operatorname{rk} \xi = 1$입니다.
:::

:::counterexample[칩이 있어도 랭크가 0 인 배치]
전도도가 모두 $1$인 삼각형에서 $\xi = \chi_1 = (1, 0, 0)$이면 빚이 없으므로 $\operatorname{rk} \xi \ge 0$입니다. $2$에서 하나를 빼면 $(1, -1, 0)$이고 칩의 수가 $0$입니다. 이것이 $\mathrm{L}_c f$이면 $1$과 $2$에서의 값의 차 $2$가 $3(f(1) - f(2))$여야 하므로 $0$과 동치가 아닙니다. 따라서 $\operatorname{rk} \xi = 0$이고, 칩의 수 $1$보다 작습니다.
:::

:::counterexample[합의 랭크가 랭크의 합보다 큰 경우]
같은 삼각형에서 $\chi_1$과 $\chi_2$의 랭크는 모두 $0$이지만 $\chi_1 + \chi_2 = (1, 1, 0)$의 랭크는 $1$입니다. $\{1, 2\}$를 한꺼번에 발사하면 $(0, 0, 2)$가 되어 어느 점에서 하나를 빼도 괜찮고, $(1, 1, 0) - 2\chi_1 = (-1, 1, 0)$은 앞의 반례와 같은 까닭으로 $0$과 동치가 아니기 때문입니다. (3)의 부등식은 등식이 아닐 수 있습니다.
:::

## 확인 질문

:::check[ξ 의 랭크가 0 이상이고 칩의 수와 같으면, 칩의 수가 같은 빚 없는 배치는 모두 ξ 와 동치인가?]
그렇습니다. $k = \operatorname{rk} \xi = \deg \xi$라 하고 $\eta \ge 0$, $\deg \eta = k$라 하면 $\xi - \eta$의 빚을 없앨 수 있고 칩의 수가 $0$이므로 $\xi - \eta \sim 0$입니다.
:::

:::check[랭크가 3 인 배치에서 칩 다섯 개를 빼면 랭크는 얼마까지 줄어들 수 있는가?]
칩을 하나 뺄 때마다 랭크가 $0$ 이상이면 많아야 $1$이 줄어듭니다. 네 개를 빼면 $-1$까지 줄 수 있고, 랭크는 $-1$보다 작아지지 않으므로 다섯 개를 빼도 $-1$이 가장 작은 값입니다. (4)의 끝 문장을 네 번 쓰면 실제로 $-1$이 되도록 뺄 수 있습니다.
:::
