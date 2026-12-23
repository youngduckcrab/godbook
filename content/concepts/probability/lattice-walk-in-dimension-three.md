---
title: 3차원 격자의 걷기
title_en: Random Walk on the Three-Dimensional Lattice
aliases: [공간 격자의 걷기, 3차원 격자는 되돌아오지 않는다, transience in space, simple random walk on Z^3, transience of the three-dimensional lattice]
kind: theorem
field: probability
msc: ["60J10", "60G50", "31C20"]
level: undergrad
summary: 3차원 격자의 원점에서 무한으로 가는 단위 흐름을 좌표의 식으로 적고, 그 에너지가 정확히 4분의 3 임을 층마다의 합으로 구한다. 따라서 3차원 격자의 무작위 걷기는 되돌아오지 않으며, 출발점으로 돌아오지 않을 확률은 9분의 2 이상이다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, greens-identity-on-a-network, recurrent-network, escape-to-infinity, flow-to-infinity, sum-over-a-finite-set, finite-sum-of-reals, series-indexed-from-zero, linearity-and-order-of-finite-sums, sum-of-integers-and-squares, telescoping-sum, counting-by-fibres, mathematical-induction, upper-bound-and-supremum, absolute-value, lattice-walks-in-dimension-one-and-two]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.4.7 A proof, using flows, that simple random walk in three dimensions is transient (p.112–115); 2.2.9 But does NT3 fit in the three-dimensional lattice?, Exercise 2.2.5 (p.92); 2.3.4 Simple random walk in three dimensions (p.96–97), Exercise 2.3.8 (p.97); 2.3.5 The probability of return in three dimensions: exact calculations (p.98–99)"
    checked: original
    note: "흐름은 p.114 의 것이다. 출처는 첫 팔분공간의 점 (x, y, z) 에서 x + y + z = n 일 때 세 방향으로 2(x + 1)/((n + 3)(n + 2)(n + 1)) 꼴의 양을 내보내고, 들어오는 양과 나가는 양이 모두 2/((n + 2)(n + 1)) 임을 보인다. (1)의 증명이 이것이다. 에너지는 p.115 가 변마다의 값을 2/(n + 1)² 이하, n 번째 층에서 나가는 변의 개수를 3(n + 1)² 이하로 어림해 E ≤ 12 Σ 1/(n + 1)² < ∞ 로 적는다. 이 항목은 층마다의 합 1/((n + 1)(n + 3)) 을 정확히 구해 에너지가 3/4 임을 보였다. Exercise 2.2.5(p.92)는 절단과 묶기로 돌아오지 않을 확률의 어림을 구하는 문제로, 저항이 1 이하라는 것에서 1/6 이상, 더 나아가 1/3 이상임을 보이게 하고 정확한 값이 약 .66 이라고 적는다. 예 '여덟 팔분공간에 나누어 보낸 흐름'의 4/9 는 이것들보다 크다. p.96–97 은 시각 2n 에 원점에 있을 확률이 K/n^(3/2) 이하라는 어림으로 급수의 수렴을 보인다. 그 끝의 문장은 인쇄본에 'in three dimensions is recurrent' 라고 되어 있는데 앞의 계산이 보이는 것은 transient 이다. p.99 는 돌아올 확률이 .340537329544… 라고 적는다. p.98 은 원점에 있는 횟수의 기댓값을 1.516386… 이라 적는데 (3)의 마지막 급수의 합이 이 수이고, 어림 9/2 는 그보다 크다. Exercise 2.3.8(p.97)은 이 기댓값의 위 어림에서 돌아오지 않을 확률의 아래 어림을 얻게 한다. 반례 '평면에 같은 방법으로 만든 흐름'은 p.112–114 의 2차원 흐름으로, 출처도 그 에너지가 무한대라고 적는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.1절 Random Walks in Euclidean Space, Example 12.2 (Eventual Return in R^m) (p.476–478)"
    checked: original
    note: "p.478 은 스털링 공식으로 원점에 있을 확률의 급수가 3차원에서 수렴함을 말하고, 돌아올 확률이 1 보다 작으며 약 .34 라고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$3$차원 격자 $(\mathbb{Z}^3, c)$와 $\|x\|_1$, $e_i$는 [[examples-of-networks|회로망의 예]]의 것이고, $D_N(0)$은 [[weighted-network|회로망과 전도도]]의 것이다. 나가는 양 $\operatorname{net}_\theta(x)$는 [[greens-identity-on-a-network|회로망의 부분합 공식]]의 것이고, 무한으로 가는 흐름, 단위 흐름, 에너지 $\operatorname{En}_K(\theta)$, $\operatorname{En}_\infty(\theta)$는 [[flow-to-infinity|무한으로 가는 흐름]]의 것이다. $F(0)$과 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]], $\operatorname{Ceff}_\infty(0)$, $\operatorname{Reff}_\infty(0)$은 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 것이고, $p_n(0, 0)$은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다.

$P$를 $x(1), x(2), x(3) \ge 0$인 $x \in \mathbb{Z}^3$ 전체의 집합이라 하자. $x \in P$이고 $n = \|x\|_1 = x(1) + x(2) + x(3)$이며 $i \in \{1, 2, 3\}$일 때
$$
\begin{aligned}
&\theta(x, x + e_i) \\
&\quad = \frac{2(x(i) + 1)}{(n + 1)(n + 2)(n + 3)}, \\
&\theta(x + e_i, x) = -\theta(x, x + e_i)
\end{aligned}
$$
로 두고, 나머지 순서쌍에서 $\theta = 0$으로 둔다. 다음이 성립한다.

1. (흐름) $\theta$는 $0$에서 무한으로 가는 단위 흐름이다. $x \in P$이고 $\|x\|_1 = n$이면 $\theta(x, x + e_1) + \theta(x, x + e_2) + \theta(x, x + e_3) = \dfrac{2}{(n + 1)(n + 2)}$이다.
2. (에너지) $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\operatorname{En}_{D_N(0)}(\theta) \\
   &\ = \sum_{n=0}^{N} \frac{1}{(n + 1)(n + 3)} \\
   &\ = \frac{1}{2} \Bigl( \frac{3}{2} - \frac{1}{N + 2} \\
   &\qquad\qquad - \frac{1}{N + 3} \Bigr)
   \end{aligned}
   $$
   이다. 따라서 $\theta$의 에너지는 유한하고 $\operatorname{En}_\infty(\theta) = \frac{3}{4}$이다.
3. (되돌아오지 않는다) $\mathbb{Z}^3$은 되돌아오지 않는 회로망이고
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(0) \le \frac{3}{4}, \\
   \operatorname{Ceff}_\infty(0) \ge \frac{4}{3}, \\
   1 - F(0) \ge \frac{2}{9}, \\
   \sum_{n=0}^{\infty} p_n(0, 0) \le \frac{9}{2}
   \end{gathered}
   $$
   이다. $1 - F(0)$은 $N$걸음 안에 $0$으로 돌아오지 않을 확률의 $N$에 대한 극한이다.
:::

:::english
The three-dimensional lattice $(\mathbb{Z}^3, c)$, $\|x\|_1$ and $e_i$ are those of the entry on examples of networks, and $D_N(0)$ is that of the entry on networks and conductances. The net flow $\operatorname{net}_\theta(x)$ is that of the entry on summation by parts on a network, and flows to infinity, unit flows and the energies $\operatorname{En}_K(\theta)$, $\operatorname{En}_\infty(\theta)$ are those of the entry on flows to infinity. $F(0)$ and transient networks are those of the entry on recurrent networks, $\operatorname{Ceff}_\infty(0)$ and $\operatorname{Reff}_\infty(0)$ are those of the entry on escape to infinity and effective conductance, and $p_n(0, 0)$ is that of the entry on walks and path spaces on a network.

Let $P$ be the set of all $x \in \mathbb{Z}^3$ with $x(1), x(2), x(3) \ge 0$. For $x \in P$, $n = \|x\|_1 = x(1) + x(2) + x(3)$ and $i \in \{1, 2, 3\}$ put
$$
\begin{aligned}
&\theta(x, x + e_i) \\
&\quad = \frac{2(x(i) + 1)}{(n + 1)(n + 2)(n + 3)}, \\
&\theta(x + e_i, x) = -\theta(x, x + e_i),
\end{aligned}
$$
and put $\theta = 0$ on all other ordered pairs. The following hold.

1. (The flow) $\theta$ is a unit flow from $0$ to infinity. If $x \in P$ and $\|x\|_1 = n$, then $\theta(x, x + e_1) + \theta(x, x + e_2) + \theta(x, x + e_3) = \dfrac{2}{(n + 1)(n + 2)}$.
2. (The energy) For every integer $N \ge 0$,
   $$
   \begin{aligned}
   &\operatorname{En}_{D_N(0)}(\theta) \\
   &\ = \sum_{n=0}^{N} \frac{1}{(n + 1)(n + 3)} \\
   &\ = \frac{1}{2} \Bigl( \frac{3}{2} - \frac{1}{N + 2} \\
   &\qquad\qquad - \frac{1}{N + 3} \Bigr).
   \end{aligned}
   $$
   Hence $\theta$ has finite energy and $\operatorname{En}_\infty(\theta) = \frac{3}{4}$.
3. (Transience) $\mathbb{Z}^3$ is a transient network, and
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(0) \le \frac{3}{4}, \\
   \operatorname{Ceff}_\infty(0) \ge \frac{4}{3}, \\
   1 - F(0) \ge \frac{2}{9}, \\
   \sum_{n=0}^{\infty} p_n(0, 0) \le \frac{9}{2}.
   \end{gathered}
   $$
   Here $1 - F(0)$ is the limit, as $N$ grows, of the probability of not returning to $0$ within $N$ steps.
:::

## 직관

되돌아오지 않는다는 것을 보이려면 원점에서 무한으로 가는 에너지가 유한한 흐름을 하나만 찾으면 됩니다. 원점에서 한 방향으로 곧게 흘려보내면 변마다 $1$씩 흘러 에너지가 끝없이 쌓입니다. 멀어질수록 여러 변에 나누어 흘려야 합니다.

위의 $\theta$는 세 좌표가 모두 $0$ 이상인 쪽만 씁니다. 원점에서 $n$걸음 떨어진 층에는 점이 $\frac{(n + 1)(n + 2)}{2}$개 있고, 어느 점이나 똑같은 양이 지나갑니다. 이렇게 고르게 흐르게 하려면 좌표가 큰 방향으로 더 많이 내보내야 하고, 그 비율이 $x(i) + 1$입니다.

에너지는 양의 제곱을 더한 것입니다. $n$번째 층에서는 변이 $n^2$ 정도의 개수이고 변마다 흐르는 양이 $\frac{1}{n^2}$ 정도이므로 층의 에너지는 $\frac{1}{n^2}$ 정도이고, 이것은 모두 더해도 유한합니다. 정확히 셈하면 $\frac{1}{(n+1)(n+3)}$이고 합이 $\frac{3}{4}$이 됩니다. 평면에서는 층의 변의 개수가 $n$ 정도라 층의 에너지가 $\frac{1}{n}$ 정도이고 합이 유한하지 않습니다.

$\frac{2}{9}$는 정확한 확률이 아니라 아래 어림입니다. 이 항목의 두 출처는 돌아올 확률이 약 $0.34$라고 적습니다. 이 사이트는 그 값을 증명하지 않습니다.

## 증명

:::idea
층마다 들어오는 양과 나가는 양이 같다는 것을 식으로 확인하고, 층마다의 에너지를 좌표의 값으로 나누어 더해 망원 합으로 만든다.
:::

:::hint
$x$로 들어오는 양은 $x(i) \ge 1$인 $i$에서 $\theta(x - e_i, x)$를 더한 것입니다. $x - e_i$는 층 $n - 1$의 점이므로 분모가 $n(n + 1)(n + 2)$입니다.
:::

:::hint
층 $n$에서 $x(1) + 1 = j$인 점은 몇 개인지 세면 $(x(1) + 1)^2$의 합을 $\sum_{j} j^2 (n + 2 - j)$로 적을 수 있습니다.
:::

:::proof
$n \ge 0$에 대하여 $P_n = \{x \in P : \|x\|_1 = n\}$으로 쓴다. $P_n$은 유한집합이고, $x \in P_n$이면 $x + e_i \in P_{n+1}$이다. $\theta(x, y) \ne 0$이면 $x$와 $y$는 모두 $P$의 점이다.

**(1)의 증명.** 정의에서 $\theta(x, x + e_i)$ 꼴의 값을 정한 순서쌍과 $\theta(x + e_i, x)$ 꼴의 값을 정한 순서쌍은 $\|\cdot\|_1$이 늘어나는지 줄어드는지로 구별되므로 겹치지 않고, 순서쌍은 $x$와 $i$를 정한다. 따라서 $\theta$가 정해지고, $\theta(y, x) = -\theta(x, y)$이며, 이웃이 아닌 두 점에서는 $0$이다. 곧 $\theta$는 $(\mathbb{Z}^3, c)$ 위의 반대칭 함수이다.

$x \notin P$이면 $\operatorname{net}_\theta(x) = 0$이다. $x \in P_n$이라 하자. 나가는 쪽의 합은
$$
\begin{aligned}
&\sum_{i=1}^{3} \theta(x, x + e_i) \\
&\ = \frac{2(x(1) + x(2) + x(3) + 3)}{(n + 1)(n + 2)(n + 3)} \\
&\ = \frac{2}{(n + 1)(n + 2)}
\end{aligned}
$$
이다. 이웃 $x - e_i$는 $x(i) \ge 1$일 때만 $P$에 든다. $n \ge 1$이고 $x(i) \ge 1$이면 $x - e_i \in P_{n-1}$이고
$$
\begin{aligned}
&\theta(x - e_i, x) \\
&\quad = \frac{2 x(i)}{n(n + 1)(n + 2)}
\end{aligned}
$$
이다. $x(i) = 0$이면 $\theta(x - e_i, x) = 0$이고 오른쪽도 $0$이므로 이 등식은 모든 $i$에서 성립한다. 세 $i$에서 더하면 $\frac{2n}{n(n+1)(n+2)} = \frac{2}{(n+1)(n+2)}$이다. 따라서 $n \ge 1$이면
$$
\begin{aligned}
&\operatorname{net}_\theta(x) \\
&\ = \sum_{i=1}^{3} \theta(x, x + e_i) \\
&\qquad - \sum_{i=1}^{3} \theta(x - e_i, x) = 0
\end{aligned}
$$
이다. $x = 0$이면 $x - e_i \notin P$이므로 $\operatorname{net}_\theta(0) = \frac{2}{1 \cdot 2} = 1$이다.

**층의 제곱의 합.** $i \in \{1, 2, 3\}$일 때
$$
\begin{aligned}
&\sum_{x \in P_n} (x(i) + 1)^2 \\
&\ = \frac{(n + 1)(n + 2)^2(n + 3)}{12}
\end{aligned}
$$
임을 보이자. $1 \le j \le n + 1$일 때, $x(i) + 1 = j$인 $x \in P_n$은 나머지 두 좌표의 합이 $n + 1 - j$인 것이고 $n + 2 - j$개이다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 왼쪽은 $\sum_{j=1}^{n+1} j^2 (n + 2 - j)$이다. $m = n + 2$로 두면, $j = m$인 항은 $0$이므로 이것은 $U(m) = \sum_{j=1}^{m} j^2 (m - j)$이다. 자연수 $m$에 대한 귀납으로
$$
U(m) = \frac{m^2 (m^2 - 1)}{12}
$$
을 보인다. $U(1) = 0$이다. $U(m + 1)$에서 $j = m + 1$인 항은 $0$이고 나머지 항은 $U(m)$의 항보다 $j^2$만큼 크므로, [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (2)에 의해
$$
\begin{aligned}
&U(m + 1) - U(m) \\
&\ = \sum_{j=1}^{m} j^2 = \frac{m(m + 1)(2m + 1)}{6}
\end{aligned}
$$
이다. 한편
$$
\begin{aligned}
&(m + 1)^2 \bigl((m + 1)^2 - 1\bigr) \\
&\qquad - m^2 (m^2 - 1) \\
&\ = m(m + 1) \\
&\qquad \cdot \bigl((m + 1)(m + 2) \\
&\qquad\qquad - m(m - 1)\bigr) \\
&\ = 2m(m + 1)(2m + 1)
\end{aligned}
$$
이고 이것을 $12$로 나누면 위의 차와 같으므로 귀납이 끝난다. $m = n + 2$에서 $m^2 - 1 = (n + 1)(n + 3)$이다.

**(2)의 증명.** 회로망의 예의 (3)의 (iii)에 의해 $D_N(0) = \{x : \|x\|_1 \le N\}$이다. $\theta(x, y) \ne 0$인 순서쌍은 $x \in P_n$에 대한 $(x, x + e_i)$와 $(x + e_i, x)$이고, 이것이 $\mathbf{E}(D_N(0))$에 드는 것은 정확히 $n \le N$일 때이다. 두 순서쌍의 제곱은 같고 전도도는 $1$이므로
$$
\begin{aligned}
&\operatorname{En}_{D_N(0)}(\theta) \\
&\ = \sum_{n=0}^{N} \sum_{i=1}^{3} \sum_{x \in P_n} \theta(x, x + e_i)^2
\end{aligned}
$$
이다. 층의 제곱의 합에 의해 $n$번째 항은
$$
\begin{aligned}
&\frac{3 \cdot 4}{(n + 1)^2 (n + 2)^2 (n + 3)^2} \\
&\qquad \cdot \frac{(n + 1)(n + 2)^2 (n + 3)}{12} \\
&\ = \frac{1}{(n + 1)(n + 3)}
\end{aligned}
$$
이다. 이것은
$$
\begin{aligned}
&\frac{1}{2} \Bigl( \Bigl( \frac{1}{n + 1} + \frac{1}{n + 2} \Bigr) \\
&\qquad - \Bigl( \frac{1}{n + 2} + \frac{1}{n + 3} \Bigr) \Bigr)
\end{aligned}
$$
과 같으므로 [[telescoping-sum|망원 합]]의 (2)에 의해 $0 \le n \le N$에서 더하면 진술의 식이 된다. 이 수는 $\frac{3}{4}$보다 작다. $K$가 $\mathbb{Z}^3$의 유한 부분집합이면 회로망과 전도도의 (3)에 의해 $K \subseteq D_N(0)$인 $N$이 있고 $\operatorname{En}_K(\theta) \le \operatorname{En}_{D_N(0)}(\theta) < \frac{3}{4}$이다. 따라서 에너지는 유한하다. $N$을 키우면 $\operatorname{En}_{D_N(0)}(\theta)$는 $\frac{3}{4}$에 얼마든지 가까워지므로 상한은 $\frac{3}{4}$이다.

**(3)의 증명.** $\mathbb{Z}^3$은 연결 회로망이고 무한집합이며 $c_0 = 6$이다(회로망의 예의 (3)). 무한으로 가는 흐름의 (2)를 단위 흐름 $\theta$와 $H = \frac{3}{4}$에 쓰면 되돌아오지 않는 회로망이고, $\operatorname{Reff}_\infty(0) \le \frac{3}{4}$이며
$$
1 - F(0) \ge \frac{1}{6 \cdot \frac{3}{4}} = \frac{2}{9}
$$
이다. $\operatorname{Ceff}_\infty(0)$은 $\operatorname{Reff}_\infty(0)$의 역수이다. 무한으로 벗어날 확률과 유효 전도도의 (4)에 의해 급수의 합은 $6 \operatorname{Reff}_\infty(0) \le \frac{9}{2}$이다.
:::

## 예시와 반례

:::example[처음 두 층의 흐름]
원점에서는 $e_1$, $e_2$, $e_3$으로 $\frac{1}{3}$씩 나갑니다. $e_1$에서는 $2e_1$로 $\frac{2 \cdot 2}{2 \cdot 3 \cdot 4} = \frac{1}{6}$, $e_1 + e_2$와 $e_1 + e_3$으로 $\frac{1}{12}$씩 나갑니다. 합은 $\frac{1}{3}$이라 들어온 양과 같습니다. 층 $0$의 에너지는 $3 \cdot \frac{1}{9} = \frac{1}{3}$이고 층 $1$의 에너지는 $3\left(\frac{1}{36} + \frac{2}{144}\right) = \frac{1}{8}$로, 식 $\frac{1}{(n+1)(n+3)}$과 맞습니다.
:::

:::example[여덟 팔분공간에 나누어 보낸 흐름]
좌표의 부호를 바꾸는 방법은 여덟 가지이고, 그것마다 $\theta$를 옮긴 단위 흐름이 있습니다. 여덟 흐름의 평균 $\bar\theta$도 단위 흐름입니다. $\theta$가 흐르는 변 $\{x, x + e_i\}$에서 나머지 두 좌표 가운데 $0$인 것이 $z$개이면, 그 변에는 여덟 흐름 가운데 $\mu = 2^z \le 4$개가 흐르고 $\bar\theta$의 값은 $\frac{\mu}{8}\theta$입니다. 부호를 바꾸어 얻는 변은 $\frac{8}{\mu}$개이므로 이 변들의 에너지는 $\frac{8}{\mu} \cdot \left(\frac{\mu}{8}\right)^2 \theta^2 = \frac{\mu}{8} \theta^2 \le \frac{1}{2} \theta^2$입니다. 따라서 $\bar\theta$의 에너지는 $\frac{3}{8}$ 이하이고, [[flow-to-infinity|무한으로 가는 흐름]]의 (2)에서 $1 - F(0) \ge \frac{1}{6 \cdot 3/8} = \frac{4}{9}$를 얻습니다. 흐름을 고르게 나눌수록 어림이 좋아집니다.
:::

:::counterexample[평면에 같은 방법으로 만든 흐름]
$\mathbb{Z}^2$의 두 좌표가 $0$ 이상인 점 $x$에서 $n = \|x\|_1$일 때 $x + e_i$로 $\frac{x(i) + 1}{(n + 1)(n + 2)}$을 보내면 원점에서 무한으로 가는 단위 흐름이 됩니다. $n$번째 층의 에너지는
$$
\begin{aligned}
&\frac{2 \sum_{j=1}^{n+1} j^2}{(n + 1)^2 (n + 2)^2} \\
&\quad = \frac{1}{3} \Bigl( \frac{1}{n + 1} + \frac{1}{n + 2} \Bigr)
\end{aligned}
$$
이고, 이것을 더하면 끝없이 커집니다. 에너지가 유한하지 않으므로 (3)의 논법을 쓸 수 없습니다. $\mathbb{Z}^2$은 [[lattice-walks-in-dimension-one-and-two|1차원과 2차원 격자의 걷기]]의 (2)에 의해 되돌아오므로, 어떤 단위 흐름을 만들어도 에너지가 유한할 수 없습니다.
:::

## 확인 질문

:::check[원점이 아닌 점에서 출발해도 돌아오지 않을 확률이 $\frac{2}{9}$ 이상인가?]
그렇습니다. $a \in \mathbb{Z}^3$이면 $x$를 $x + a$로 보내는 전단사가 전도도를 그대로 두므로([[examples-of-networks|회로망의 예]]의 (3)의 (ii)), [[recurrent-network|되돌아오는 회로망]]의 (2)에 의해 $F(a) = F(0)$입니다.
:::

:::check[$\theta$ 의 에너지가 $\frac{3}{4}$ 이라는 것에서 $\operatorname{Reff}_\infty(0) = \frac{3}{4}$ 을 얻을 수 있는가?]
없습니다. 유효저항은 단위 흐름의 에너지 가운데 가장 작은 것이므로 $\frac{3}{4}$은 위 어림입니다. 여덟 팔분공간에 나누어 보낸 흐름의 에너지가 $\frac{3}{8}$ 이하이므로 유효저항은 실제로 $\frac{3}{8}$ 이하입니다.
:::

:::check[$1 - F(0) \ge \frac{2}{9}$ 는 끝없이 긴 경로에 관한 말인가?]
아닙니다. 모든 $N$에서 $N$걸음 안에 원점으로 돌아올 확률이 $\frac{7}{9}$ 이하라는 말입니다. $F_N(0)$은 $N$에 대하여 줄지 않고 $F(0)$은 그 극한이기 때문입니다.
:::
