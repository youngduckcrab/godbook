---
title: 줄인 칩 배치
title_en: Reduced Chip Configurations
aliases: [줄인 칩 배치, 줄인 인자, 주차 함수, 초안정 배치, reduced divisor, q-reduced divisor, G-parking function, superstable configuration]
kind: theorem
field: combinatorics
msc: ["05C57"]
level: undergrad
summary: 한 점 q를 정하면 칩 배치의 동치류마다 q-줄인 배치가 꼭 하나 있다. q 밖에는 빚이 없고, q를 뺀 점들의 어떤 모임도 빚 없이 함께 발사할 수 없는 배치이다. 이 배치는 같은 동치류에서 q에 칩이 가장 많으므로, 빚을 없앨 수 있는지는 q의 칩의 수가 음수인지만 보면 된다.
requires: [set, set-operations, function, finite-set, prime-number, well-ordering-principle, mathematical-induction, maximum-of-finite-set, sum-over-a-finite-set, weighted-network, chip-configuration-on-a-network, linear-equivalence-of-chip-configurations]
proof: full
sources:
  - ref: baker-norine-riemann-roch
    loc: "3.1절, (P1), (P2), Proposition 3.1 과 그 증명 (p.12–14)"
    checked: original
    note: "정의와 (3)은 출처의 것이다. 출처의 증명은 빚의 합과 층마다의 칩의 합을 사전식 순서로 가장 크게 하는 배치를 잡는다. (3)의 존재는 둘째 부분을 따르되, 층의 합을 하나씩 차례로 가장 크게 하는 것으로 풀어 최댓값이 있는 까닭을 적었다. (2)를 위해 출처는 점을 한 줄로 늘어놓고 끝에서부터 앞에 있는 이웃이 칩을 내주게 하는 방법을 예로 든다(p.12). 여기서는 거리마다 발사의 횟수를 식으로 정해 한 번에 적었다. 유일성의 논증은 출처의 것과 같다."
  - ref: baker-shokrieh-chip-firing
    loc: "4.3절, Definition (p.9), Lemma 4.10, Lemma 4.11 (p.9–10), Corollary 4.13 (p.10), 6.3절 (2) (p.21)"
    checked: original
    note: "Lemma 4.10 은 (2)이고, 점을 한 줄로 늘어놓고 끝에서부터 빚을 없애는 방법으로 증명한다. 출처는 존재를 에너지를 가장 작게 하는 배치로 보인다. (4)의 증명에 나오는, 발사의 횟수가 q 에서 가장 크다는 것은 Lemma 4.11 (a)와 같은 말이다. 6.3절 (2)는 줄인 배치로 빚을 없앨 수 있는지를 판정하며 (4)에 해당한다. 출처의 각주 5 는 이 배치가 G-parking function, superstable configuration 과 본질에서 같다고 적는다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "2.3절, Definition 2.23, 2.24 와 그 앞의 예 (p.8)"
    checked: original
    note: "출처의 superstable 배치는 한 점(sink)의 칩을 세지 않고, 발사의 횟수를 자연수로 여러 번까지 허락해 정한다. 두 점이 혼자서는 발사하지 못하지만 함께는 발사하는 출처의 예는 예시 '혼자서는 못 하지만 함께는 되는 발사'와 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
정수 회로망 $(V, c)$, $c(x, A)$, 칩 배치, 발사, $\chi_A$, $\mathrm{L}_c$는 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 것이고, 동치 $\sim$과 "빚을 없앨 수 있다"는 [[linear-equivalence-of-chip-configurations|칩 배치의 동치와 야코비 군]]의 것이다. $(V, c)$는 정수 회로망이고 $q \in V$라 하자.

**줄인 칩 배치.** 칩 배치 $\xi$가 $q$**-줄인 배치**($q$-reduced configuration)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) 모든 $x \in V - \{q\}$에서 $\xi(x) \ge 0$이다.
- (ii) $V - \{q\}$의 공집합이 아닌 모든 부분집합 $A$에 대하여 $\xi(x) < c(x, V - A)$인 $x \in A$가 있다.

조건 (i)만 성립할 때 $\xi$는 $q$ **밖에 빚이 없다**고 한다.

다음이 성립한다.

1. (발사로 읽기) $q$ 밖에 빚이 없는 $\xi$가 $q$-줄인 배치인 것은 정확히, $V - \{q\}$의 공집합이 아닌 어떤 부분집합 $A$를 한꺼번에 발사해도 $A$의 어떤 점이 빚을 지게 될 때이다. $\xi$가 $q$-줄인 배치이고 $t$가 정수이면 $\xi + t\chi_q$도 $q$-줄인 배치이다.
2. ($q$에 빚을 모으기) 모든 칩 배치 $\xi$에 대하여, $\xi \sim \eta$이고 $q$ 밖에 빚이 없는 $\eta$가 있다.
3. (하나로 정해진다) 모든 칩 배치 $\xi$에 대하여, $\xi$와 동치인 $q$-줄인 배치가 정확히 하나 있다. 이것을 $\operatorname{red}_q \xi$로 쓴다. $\xi \sim \eta$인 것은 정확히 $\operatorname{red}_q \xi = \operatorname{red}_q \eta$일 때이다.
4. ($q$에 칩이 가장 많다) $\eta \sim \xi$이고 $\eta$가 $q$ 밖에 빚이 없으면 $\eta(q) \le (\operatorname{red}_q \xi)(q)$이다. 따라서 $\xi$의 빚을 없앨 수 있는 것은 정확히 $(\operatorname{red}_q \xi)(q) \ge 0$일 때이다.
:::

:::english
Integral networks $(V, c)$, the numbers $c(x, A)$, chip configurations, firing, $\chi_A$, $\mathrm{L}_c$, the equivalence $\sim$ and "the debt can be removed" are as in the earlier items. Let $(V, c)$ be an integral network and $q \in V$.

**Reduced configurations.** A configuration $\xi$ is **$q$-reduced** if and only if the following two conditions hold.

- (i) $\xi(x) \ge 0$ for all $x \in V - \{q\}$.
- (ii) For every nonempty subset $A$ of $V - \{q\}$ there is $x \in A$ with $\xi(x) < c(x, V - A)$.

If only (i) is required we say that $\xi$ has **no debt outside** $q$.

The following hold.

1. (In terms of firing) A configuration $\xi$ with no debt outside $q$ is $q$-reduced if and only if, whichever nonempty subset $A$ of $V - \{q\}$ is fired at once, some point of $A$ goes into debt. If $\xi$ is $q$-reduced and $t$ is an integer, then $\xi + t\chi_q$ is $q$-reduced.
2. (Collecting the debt at $q$) For every configuration $\xi$ there is $\eta$ with $\xi \sim \eta$ and no debt outside $q$.
3. (Uniqueness) For every configuration $\xi$ there is exactly one $q$-reduced configuration equivalent to $\xi$. It is written $\operatorname{red}_q \xi$. We have $\xi \sim \eta$ if and only if $\operatorname{red}_q \xi = \operatorname{red}_q \eta$.
4. (Most chips at $q$) If $\eta \sim \xi$ and $\eta$ has no debt outside $q$, then $\eta(q) \le (\operatorname{red}_q \xi)(q)$. Hence the debt of $\xi$ can be removed if and only if $(\operatorname{red}_q \xi)(q) \ge 0$.
:::

## 직관

동치류에는 배치가 무한히 많습니다. 두 배치가 동치인지 알아보려면 동치류마다 대표를 하나씩 정해 두고 대표끼리 견주는 것이 편합니다. 정수를 $m$으로 나눈 나머지가 하는 일을 여기서는 $q$-줄인 배치가 합니다.

$q$를 은행이라고 생각해 봅시다. 먼저 은행이 칩을 넉넉히 풀어 다른 사람들의 빚을 모두 떠안습니다. 이것이 (2)입니다. 그다음에는 남는 칩을 은행 쪽으로 되돌립니다. 은행을 뺀 몇 사람이 함께 발사해도 아무도 빚을 지지 않는다면 그렇게 합니다. 더는 그럴 수 없을 때가 줄인 배치입니다.

한 사람씩 보아서는 부족하고 모임마다 보아야 합니다. 혼자 발사하면 빚을 지지만 옆 사람과 함께 발사하면 서로 주고받아 괜찮은 일이 있기 때문입니다. (4)는 은행에 되돌릴 수 있는 칩을 다 되돌렸다고 말합니다. 그래도 은행이 빚을 지고 있다면 이 동치류에는 빚이 없는 배치가 없습니다.

## 증명

:::idea
$q$에서 먼 점일수록 적게 발사하도록 횟수를 정하면 $q$ 밖의 빚이 없어진다. 그런 배치 가운데 $q$에 가까운 층부터 차례로 칩의 합을 가장 크게 한 것이 줄인 배치이다. 유일성은 발사한 횟수가 가장 큰 점들의 집합에서 나온다.
:::

:::hint
$q$에서 점 $x$까지 가는 가장 짧은 경로의 걸음 수를 $d(x)$라 합시다. 거리가 $k \ge 1$인 점에는 거리가 $k - 1$인 이웃이 있습니다.
:::

:::hint
$\eta = \xi - \mathrm{L}_c f$이고 $f$의 최댓값을 갖는 점들의 집합 $A$에 $q$가 없으면, $A$의 점은 $c(x, V - A)$개 이상 잃습니다.
:::

:::proof
칩 배치와 칩 발사의 (n)을 "발사의 (n)", 회로망과 전도도의 (n)을 "회로망의 (n)"으로 쓴다.

**거리.** $x \in V$이면 $x \in D_r(q)$인 $0$ 이상인 정수 $r$이 있다(회로망의 (3)). 그 가운데 가장 작은 것을 $d(x)$로 쓴다. $d(x) = 0$인 것은 정확히 $x = q$일 때이다. $c(x, y) > 0$이면 회로망의 (2)의 (iii)에 의해 $d(y) \le d(x) + 1$이고, 두 점을 바꾸어도 같다. $d(x) = k \ge 1$이면 $x \in D_k(q) - D_{k-1}(q)$이므로 같은 번호에 의해 $x \in \partial D_{k-1}(q)$이고, $c(x, y) > 0$이고 $d(y) \le k - 1$인 $y$가 있다. 앞의 부등식에서 $d(y) \ge k - 1$이므로 $d(y) = k - 1$이다. $d$의 값의 최댓값을 $\ell$이라 하자. $|V| \ge 2$이므로 $\ell \ge 1$이다.

**(1)의 증명.** 발사의 (1)에 의해 $A$를 한꺼번에 발사한 뒤 $x \in A$의 값은 $\xi(x) - c(x, V - A)$이다. 이것이 음수인 $x \in A$가 있다는 것이 조건 (ii)이다. 두 조건은 $\xi(q)$를 쓰지 않으므로 둘째 문장이 나온다.

**(2)의 증명.** $T$를 $|\xi(x)|$($x \in V$)의 최댓값, $M$을 $c_x$($x \in V$)의 최댓값이라 하자. 둘 다 $0$ 이상인 정수이다. $g_{\ell+1} = 0$으로 두고 $k = \ell, \ell - 1, \dots, 1$에서 차례로 $g_k = T + M g_{k+1}$로 정한다. 모두 $0$ 이상인 정수이다. $f(x) = \sum_{k = d(x)+1}^{\ell} g_k$로 두면($d(x) = \ell$이면 $0$이다), $1 \le k \le \ell$일 때 거리가 $k - 1$인 점의 값은 거리가 $k$인 점의 값보다 $g_k$만큼 크다. $\eta = \xi - \mathrm{L}_c f$라 하자.

$d(x) = k \ge 1$이라 하자. $c(x, y) > 0$이면 $d(y)$는 $k - 1$, $k$, $k + 1$ 가운데 하나이고 $f(y) - f(x)$는 차례로 $g_k$, $0$, $-g_{k+1}$이다($k = \ell$이면 마지막 경우는 없고 $g_{\ell+1} = 0$이다). $d(y) = k - 1$인 이웃이 있고 전도도는 정수이므로
$$
\begin{aligned}
\eta(x) &= \xi(x) \\
&\quad + \sum_{y \in V} c(x, y)\bigl(f(y) - f(x)\bigr) \\
&\ge -T + g_k - c_x\, g_{k+1} \\
&\ge -T + g_k - M g_{k+1} = 0
\end{aligned}
$$
이다. 따라서 $\eta$는 $q$ 밖에 빚이 없다.

**(3)의 존재.** $\xi$와 동치이고 $q$ 밖에 빚이 없는 배치 전체의 집합을 $S$라 하자. (2)에 의해 $S \ne \emptyset$이다. $\eta \in S$이고 $0 \le k \le \ell$일 때 $d(x) = k$인 점 $x$ 전체에 걸친 $\eta(x)$의 합을 $s_k(\eta)$로 쓴다. $s_0(\eta) = \eta(q)$이고, $k \ge 1$이면 $s_k(\eta) \ge 0$이며, 모든 $s_k(\eta)$의 합은 $\deg \xi$이다. 따라서 $S$ 위에서 $s_0(\eta) \le \deg \xi$이다. $S_0$을 $S$의 원소 가운데 $s_0$의 값이 가장 큰 것 전체의 집합이라 하자. 위로 유계이고 공집합이 아닌 정수의 집합에는 최대 원소가 있으므로([[well-ordering-principle|정렬 원리]]) $S_0 \ne \emptyset$이다. $S_0$ 위에서 $s_0$은 상수이므로 $k \ge 1$이면 $s_k(\eta) \le \deg \xi - s_0(\eta)$는 위로 유계이다. $k = 1, \dots, \ell$에서 차례로 $S_k$를 $S_{k-1}$의 원소 가운데 $s_k$의 값이 가장 큰 것 전체의 집합으로 정하면 같은 까닭으로 모두 공집합이 아니다.

$\eta \in S_\ell$이라 하고 $\eta$가 $q$-줄인 배치임을 보이자. 아니라고 하면 $V - \{q\}$의 공집합이 아닌 부분집합 $A$가 있어 모든 $x \in A$에서 $\eta(x) \ge c(x, V - A)$이다. $\eta' = \eta - \mathrm{L}_c \chi_A$라 하면 발사의 (1)에 의해 $\eta'$은 $A$에서 $0$ 이상이고 $A$ 밖에서는 $\eta$보다 작지 않으므로 $\eta' \in S$이다. $A$의 점의 거리 가운데 가장 작은 것을 $k$라 하면 $k \ge 1$이다. 거리가 $k$보다 작은 점은 $A$에 없으므로 $0 \le j \le k - 1$이면 $s_j(\eta') \ge s_j(\eta)$이다. 거리가 $k$인 $x \in A$를 잡으면 $d(y) = k - 1$이고 $c(x, y) \ge 1$인 $y$가 있고, $y \notin A$이므로 $\eta'(y) \ge \eta(y) + 1$이다. 따라서 $s_{k-1}(\eta') > s_{k-1}(\eta)$이다. $s_j(\eta') > s_j(\eta)$인 가장 작은 $j$를 잡으면 $i < j$에서 $s_i(\eta') = s_i(\eta)$이므로, $j = 0$이면 $\eta' \in S$, $j \ge 1$이면 $\eta' \in S_{j-1}$이고, 이것은 $s_j(\eta)$가 가장 크다는 데 모순이다.

**발사한 횟수가 가장 큰 점.** $\xi_1$이 $q$-줄인 배치이고 $\eta$가 $q$ 밖에 빚이 없으며 $\eta = \xi_1 - \mathrm{L}_c f$($f : V \to \mathbb{Z}$)라 하자. 그러면 $f(q)$가 $f$의 값의 최댓값이라는 것을 보인다. $A$를 $f$가 최댓값을 갖는 점 전체의 집합이라 하고 $q \notin A$라 하자. $A$는 $V - \{q\}$의 공집합이 아닌 부분집합이므로 $\xi_1(x) < c(x, V - A)$인 $x \in A$가 있다. 발사의 (3)의 (i)에 의해
$$
\begin{aligned}
\eta(x) &= \xi_1(x) - \mathrm{L}_c f(x) \\
&\le \xi_1(x) - c(x, V - A) < 0
\end{aligned}
$$
이다. $x \ne q$이므로 $\eta$가 $q$ 밖에 빚이 없다는 데 모순이다.

**(3)의 유일성.** $\xi_1 \sim \xi_2$이고 둘 다 $q$-줄인 배치라 하고 $\xi_2 = \xi_1 - \mathrm{L}_c f$라 하자. 앞 문단에 의해 $f(q)$는 $f$의 최댓값이다. $\xi_1 = \xi_2 - \mathrm{L}_c(-f)$이므로 $-f(q)$는 $-f$의 최댓값이고, $f(q)$는 $f$의 최솟값이다. 따라서 $f$는 상수함수이고 $\mathrm{L}_c f = 0$이므로 $\xi_1 = \xi_2$이다. $\xi \sim \eta$이면 $\operatorname{red}_q \eta$는 $\xi$와 동치인 $q$-줄인 배치이므로 $\operatorname{red}_q \xi$와 같고, 역은 추이성이다.

**(4)의 증명.** $\xi_1 = \operatorname{red}_q \xi$라 하고 $\eta = \xi_1 - \mathrm{L}_c f$라 하자. $f(q)$가 최댓값이므로 발사의 (3)의 (i)에 의해 $\mathrm{L}_c f(q) \ge 0$이고 $\eta(q) \le \xi_1(q)$이다. $\xi_1(q) \ge 0$이면 $\xi_1 \ge 0$이므로 $\xi$의 빚을 없앨 수 있다. 거꾸로 $\xi \sim \eta \ge 0$이면 $\xi_1(q) \ge \eta(q) \ge 0$이다.
:::

## 예시와 반례

:::example[삼각형에서 줄이기]
$V = \{1, 2, 3\}$이고 서로 다른 두 점의 전도도가 모두 $1$이며 $q = 1$이라 합시다. $\xi = (-2, 3, 1)$은 $q$ 밖에 빚이 없습니다. $\{2, 3\}$을 한꺼번에 발사하면 각각 하나씩 잃어 $(0, 2, 0)$이 되고, $\{2\}$를 발사하면 $(1, 0, 1)$이 됩니다. 이제 $\{2\}$는 $0 < 2$, $\{3\}$은 $1 < 2$, $\{2, 3\}$은 점 $2$에서 $0 < 1$이므로 $1$-줄인 배치입니다. $1$에서의 값이 $1 \ge 0$이므로 $\xi$의 빚을 없앨 수 있습니다.
:::

:::example[혼자서는 못 하지만 함께는 되는 발사]
같은 삼각형에서 $q = 1$이고 $\xi = (0, 1, 1)$이라 합시다. 점 $2$나 점 $3$을 혼자 발사하면 $1 - 2 = -1$이 되어 빚을 집니다. $\{2, 3\}$을 한꺼번에 발사하면 $(2, 0, 0)$이 되어 아무도 빚을 지지 않습니다. 따라서 $\xi$는 $1$-줄인 배치가 아닙니다. (ii)를 원소가 하나인 $A$에만 요구하면 (3)의 유일성이 깨집니다. $(0, 1, 1)$과 $(2, 0, 0)$이 둘 다 그 조건을 만족하기 때문입니다.
:::

:::counterexample[기준점을 바꾼 삼각형]
첫 예의 $(1, 0, 1)$은 $1$-줄인 배치이지만 $2$-줄인 배치는 아닙니다. $\{1, 3\}$을 한꺼번에 발사하면 $(0, 2, 0)$이 되고 $1$과 $3$이 빚을 지지 않습니다. $(0, 2, 0)$이 $2$-줄인 배치입니다.
:::

## 확인 질문

:::check[두 점을 변 m개로 이은 회로망에서 1-줄인 배치는 어떤 것인가?]
$V - \{1\} = \{2\}$이므로 조건은 $0 \le \xi(2) < m$입니다. $\xi(1)$은 아무 정수여도 됩니다. 칩의 수를 $d$로 정하면 $1$-줄인 배치는 $(d - b, b)$, $0 \le b \le m - 1$로 $m$개이고, 이것은 $b$를 $m$으로 나눈 나머지로 고르는 것과 같습니다.
:::

:::check[칩이 하나도 없는 배치는 q-줄인 배치인가?]
그렇습니다. $A$가 $V - \{q\}$의 공집합이 아닌 부분집합이면 [[chip-configuration-on-a-network|칩 배치와 칩 발사]]의 (3)의 (ii)를 $\chi_A$에 써서 $c(x, V - A) \ge 1 > 0$인 $x \in A$가 있습니다. (1)에 의해 $t\chi_q$도 모두 $q$-줄인 배치입니다.
:::
