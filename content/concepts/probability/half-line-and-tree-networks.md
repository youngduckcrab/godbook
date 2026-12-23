---
title: 반직선, 나무, 치우친 걷기
title_en: Half-Lines, Trees and Biased Walks
aliases: [반직선 회로망의 되돌아옴, 나무 위의 무작위 걷기, 치우친 걷기, 치우친 무작위 걷기, random walk on a tree, biased random walk on the integers, half-line network]
kind: proposition
field: probability
msc: ["60J10", "31C20", "05C05"]
level: undergrad
summary: 층으로 나누어 절단의 어림에서 등호가 성립하는 무한 회로망에서 무한까지의 유효저항을 정확히 구한다. 반직선은 저항을 차례로 더한 급수가 발산할 때 정확히 되돌아오고, 점마다 둘 이상으로 갈라지는 나무는 되돌아오지 않으며, 오른쪽으로 p, 왼쪽으로 q 의 확률로 움직이는 정수 위의 걷기가 돌아오지 않을 확률은 p 와 q 의 차이다.
requires: [weighted-network, examples-of-networks, path-space-of-a-network, harmonic-function-on-a-network, effective-conductance, cut-bound-for-effective-resistance, recurrent-network, renewal-equation-for-returns, escape-to-infinity, sum-over-a-finite-set, series-indexed-from-zero, power-of-a-real-number, limit-of-sum-and-product, absolute-value]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.1.4, Exercise 1.1.3 (p.6); 2.1.7 One Dimension is easy, but what about higher dimensions? (p.70–72), Exercise 2.1.5, 2.1.6 (p.72); 2.2.5 Trees are easy to analyze (p.77–80), Exercise 2.2.3 (p.80); 2.2.7–2.2.8 (p.81–87), Exercise 2.2.4 (p.85); 2.3.2 Simple random walk in one dimension (p.94–95), Exercise 2.3.3 (p.95)"
    checked: original
    note: "(1)은 Exercise 2.1.6(p.72)이 묻는 것이다. 그 문제는 0 이상인 정수 위에서 n 에서 n + 1 로 갈 확률이 p_n 인 걷기를 주는 회로망과, p_n 으로 쓴 되돌아옴의 판정을 묻고 답은 적지 않는다. 이 항목은 판정을 전도도로 적었다. (2)는 p.77–80 이 두 갈래로 갈라지는 나무(이 사이트의 이진 나무)에서 한 계산이다. 출처는 같은 세대의 점들의 전위가 대칭에 의해 같다고 하고 그 점들을 묶어 R_n = 1/2 + 1/4 + … + 1/2^n = 1 − 1/2^n 과 R_∞ = 1 을 얻으며, 점마다 이웃이 셋인 나무의 무한까지의 저항이 2/3 이라고 적는다. 이 항목은 대칭 대신 절단의 어림의 등호 조건을 썼다. Exercise 2.2.3(p.80)은 이진 나무의 저항을 나무 안에 같은 나무가 들어 있다는 것으로 구하게 한다. (4)의 걷기는 Exercise 2.3.3(p.95)의 것이다. 그 문제는 p > 1/2 일 때 x 에서 0 에 닿을 확률이 x ≥ 0 이면 (q/p)^x, x < 0 이면 1 임을 보이고 transient 임을 보이라고 한다. p = 2/3 인 경우는 Exercise 2.1.5(p.72)의 회로망, 곧 n 과 n + 1 사이의 저항이 1/2^n 인 직선이다. 예 '오른쪽으로 두 배 자주 가는 걷기'의 h 는 Exercise 2.3.3 의 식에서 x = 1 로 둔 q/p 이다. Exercise 1.1.3(p.6)은 유한한 구간에서 치우친 걷기에 맞는 저항을 묻는다. p.81 부터는 가지가 드문드문 갈라지는 나무 NT2, NT3 을 만들고, p.85 는 무한까지의 저항이 NT2 에서는 무한대이고 NT3 에서는 아니라고 적는다. Exercise 2.2.4(p.85)는 두 저항을 구하게 한다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.2절 Gambler's Ruin, 소절 Infinitely Rich Adversaries (p.489), 연습문제 6 (p.491)"
    checked: original
    note: "p.489 는 재산 z 에서 시작해 언젠가 0 이 될 확률이 q < p 이면 (q/p)^z, q ≥ p 이면 1 임을 벽이 둘인 경우의 극한으로 얻는다. (4)의 걷기에서 오른쪽의 점 z 에서 0 에 닿을 확률이고, 예 '오른쪽으로 두 배 자주 가는 걷기'의 h 가 z = 1 인 경우이다. 연습문제 6 의 첫 문장은 q < p 이면 0 에서 시작해 원점으로 돌아오지 않을 확률이 양수라고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 전도도, $c_x$, $D_r(o)$는 [[weighted-network|회로망과 전도도]]의 것이고, 전도도 $\gamma_k$의 반직선 회로망과 직선 회로망, 나무 $\mathsf{T}_{a,b}$와 깊이 $|t|$는 [[examples-of-networks|회로망의 예]]의 것이다. 전이확률 $p(x, y)$는 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이고, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. $F(o)$와 되돌아오는 회로망, 되돌아오지 않는 회로망은 [[recurrent-network|되돌아오는 회로망]]의 것이고, $\operatorname{Ceff}_r(o)$, $\operatorname{Ceff}_\infty(o)$, $\operatorname{Reff}_\infty(o)$는 [[escape-to-infinity|무한으로 벗어날 확률과 유효 전도도]]의 것이다. $\sum_{k=0}^{r}$과 $0$부터 번호가 붙은 수열의 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. $r$은 $0$ 이상인 정수이고, $1 - F(o)$는 $N$걸음 안에 $o$로 돌아오지 않을 확률의 극한이다.

1. (반직선) $0$ 이상인 정수 전체 $J$ 위의 전도도 $\gamma_k$의 반직선 회로망에서
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{0\}, J - D_r(0)) \\
   &\quad = \sum_{k=0}^{r} \frac{1}{\gamma_k}
   \end{aligned}
   $$
   이다. 이 회로망이 되돌아오는 회로망인 것은 정확히 $k$에서의 값이 $\frac{1}{\gamma_k}$인 급수가 발산할 때이다. 급수가 수렴하면
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(0) = \sum_{k=0}^{\infty} \frac{1}{\gamma_k}, \\
   1 - F(0) = \frac{1}{\gamma_0 \operatorname{Reff}_\infty(0)}
   \end{gathered}
   $$
   이다.
2. (나무) $a$, $b$가 자연수라 하자. $T = \mathsf{T}_{a,b}$에서
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{\emptyset\}, T - D_r(\emptyset)) \\
   &\quad = \sum_{k=0}^{r} \frac{1}{a\, b^k}
   \end{aligned}
   $$
   이다. $b = 1$이면 $T$는 되돌아오는 회로망이다. $b \ge 2$이면 $T$는 되돌아오지 않는 회로망이고
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(\emptyset) = \frac{b}{a(b - 1)}, \\
   F(\emptyset) = \frac{1}{b}
   \end{gathered}
   $$
   이다. $F(\emptyset)$은 $a$에 따라 달라지지 않는다.
3. (직선) 전도도 $\gamma_k$ ($k \in \mathbb{Z}$)의 직선 회로망에서
   $$
   \begin{gathered}
   R^+_r = \sum_{k=0}^{r} \frac{1}{\gamma_k}, \\
   R^-_r = \sum_{k=0}^{r} \frac{1}{\gamma_{-k-1}}
   \end{gathered}
   $$
   로 두면
   $$
   \operatorname{Ceff}_r(0) = \frac{1}{R^+_r} + \frac{1}{R^-_r}
   $$
   이다. 이 회로망이 되돌아오는 회로망인 것은 정확히 두 급수, 곧 $k$에서의 값이 $\frac{1}{\gamma_k}$인 급수와 $\frac{1}{\gamma_{-k-1}}$인 급수가 모두 발산할 때이다.
4. (치우친 걷기) $0 < p < 1$이고 $q = 1 - p$라 하자. $k \ge 0$이면 $\gamma_k = \left(\frac{p}{q}\right)^k$, $k \ge 1$이면 $\gamma_{-k} = \left(\frac{q}{p}\right)^k$인 직선 회로망에서, 모든 정수 $k$에 대하여 $p(k, k + 1) = p$이고 $p(k, k - 1) = q$이다. $p = q$이면 되돌아오는 회로망이다. $p \ne q$이면 되돌아오지 않는 회로망이고
   $$
   \begin{gathered}
   1 - F(0) = |p - q|, \\
   F(0) = 2 \min\{p, q\}
   \end{gathered}
   $$
   이다.
:::

:::english
Networks, conductances, $c_x$ and $D_r(o)$ are those of the entry on networks and conductances; the half-line and line networks with conductances $\gamma_k$, the tree $\mathsf{T}_{a,b}$ and the depth $|t|$ are those of the entry on examples of networks. The transition probabilities $p(x, y)$ are those of the entry on walks and path spaces on a network, and $\operatorname{Reff}$ is that of the entry on effective conductance and effective resistance. $F(o)$, recurrent networks and transient networks are those of the entry on recurrent networks, and $\operatorname{Ceff}_r(o)$, $\operatorname{Ceff}_\infty(o)$, $\operatorname{Reff}_\infty(o)$ are those of the entry on escape to infinity and effective conductance. The sums $\sum_{k=0}^{r}$ and the series of sequences indexed from $0$ are those of the entry on sums of sequences indexed from $0$. Here $r$ is an integer with $r \ge 0$, and $1 - F(o)$ is the limit of the probability of not returning to $o$ within $N$ steps.

1. (Half-lines) In the half-line network with conductances $\gamma_k$ on the set $J$ of all integers $\ge 0$,
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{0\}, J - D_r(0)) \\
   &\quad = \sum_{k=0}^{r} \frac{1}{\gamma_k}.
   \end{aligned}
   $$
   This network is recurrent if and only if the series whose value at $k$ is $\frac{1}{\gamma_k}$ diverges. If the series converges, then
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(0) = \sum_{k=0}^{\infty} \frac{1}{\gamma_k}, \\
   1 - F(0) = \frac{1}{\gamma_0 \operatorname{Reff}_\infty(0)}.
   \end{gathered}
   $$
2. (Trees) Let $a$ and $b$ be natural numbers. In $T = \mathsf{T}_{a,b}$,
   $$
   \begin{aligned}
   &\operatorname{Reff}(\{\emptyset\}, T - D_r(\emptyset)) \\
   &\quad = \sum_{k=0}^{r} \frac{1}{a\, b^k}.
   \end{aligned}
   $$
   If $b = 1$, then $T$ is a recurrent network. If $b \ge 2$, then $T$ is a transient network and
   $$
   \begin{gathered}
   \operatorname{Reff}_\infty(\emptyset) = \frac{b}{a(b - 1)}, \\
   F(\emptyset) = \frac{1}{b}.
   \end{gathered}
   $$
   The number $F(\emptyset)$ does not depend on $a$.
3. (Lines) In the line network with conductances $\gamma_k$ ($k \in \mathbb{Z}$), put
   $$
   \begin{gathered}
   R^+_r = \sum_{k=0}^{r} \frac{1}{\gamma_k}, \\
   R^-_r = \sum_{k=0}^{r} \frac{1}{\gamma_{-k-1}}.
   \end{gathered}
   $$
   Then
   $$
   \operatorname{Ceff}_r(0) = \frac{1}{R^+_r} + \frac{1}{R^-_r}.
   $$
   This network is recurrent if and only if both series, the one whose value at $k$ is $\frac{1}{\gamma_k}$ and the one whose value at $k$ is $\frac{1}{\gamma_{-k-1}}$, diverge.
4. (Biased walks) Let $0 < p < 1$ and $q = 1 - p$. In the line network with $\gamma_k = \left(\frac{p}{q}\right)^k$ for $k \ge 0$ and $\gamma_{-k} = \left(\frac{q}{p}\right)^k$ for $k \ge 1$, we have $p(k, k + 1) = p$ and $p(k, k - 1) = q$ for every integer $k$. If $p = q$, the network is recurrent. If $p \ne q$, the network is transient and
   $$
   \begin{gathered}
   1 - F(0) = |p - q|, \\
   F(0) = 2 \min\{p, q\}.
   \end{gathered}
   $$
:::

## 직관

반직선에서 $0$과 먼 곳 사이의 길은 하나뿐이라 저항을 차례로 더하면 됩니다. 더한 값이 끝없이 커지면 전류가 $0$으로 줄고, 걷기는 되돌아옵니다. 더한 값이 어떤 수를 넘지 못하면 전류가 남고, 그만큼은 돌아오지 않습니다. 멀리 갈수록 전도도가 충분히 빨리 커져야 저항의 합이 유계로 남습니다.

나무에서는 같은 깊이의 점들이 모두 같은 처지입니다. 깊이 $k$와 $k + 1$ 사이에는 변이 $a b^k$개 있고, 전류는 이 변들에 똑같이 나뉘어 흐릅니다. 그래서 나무의 저항은 전도도가 $a b^k$인 반직선의 저항과 같습니다. $b \ge 2$이면 변의 수가 등비로 늘어나므로 저항의 합이 유계입니다. 점마다 이웃의 수가 $b + 1$ 이하이거나 $a$여서 정해진 수를 넘지 않는데도 되돌아오지 않습니다.

직선에는 멀어지는 길이 둘입니다. 어느 한쪽이라도 저항의 합이 유계이면 그쪽으로 전류가 빠져나갑니다. 치우친 걷기는 치우친 쪽으로 갈수록 전도도가 등비로 커지는 직선입니다. 처음 한 걸음의 치우침 $p - q$가 그대로 돌아오지 않을 확률이 됩니다.

## 증명

:::idea
(1)과 (2)는 층마다 전류가 고르게 나뉘므로 절단의 어림에서 등호가 성립한다. 직선에서는 전압을 양쪽으로 나누어 직접 적는다. 그다음 $r$을 키운다.
:::

:::hint
반직선에서는 $\lambda(k) = k$, 나무에서는 $\lambda(t) = |t|$를 층으로 잡고 [[cut-bound-for-effective-resistance|절단으로 하는 유효저항의 어림]]의 (3)의 등호 조건을 살펴봅니다.
:::

:::hint
직선의 전압은 $0$에서 $1$이고, $0$에서 멀어지면서 지나온 저항에 비례해 줄어듭니다. $0 \le k \le r + 1$에서 $u(k) = 1 - \frac{(0\text{과 } k\text{ 사이의 저항의 합})}{R^+_r}$로 두고 조화인지 확인해 봅니다.
:::

:::proof
$0 \le k \le r$인 정수 $k$ 전체의 집합 $\{0, \dots, r\}$ 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (3)에 의해 $\sum_{k=0}^{r}$과 같은 수이다. 무한으로 벗어날 확률과 유효 전도도를 "무한의 항목"으로 줄여 부른다.

**급수와 되돌아옴.** (1)과 (2)에서 쓸 사실을 먼저 적는다. $V$가 무한집합인 연결 회로망 $(V, c)$와 $o \in V$, 그리고 $0$ 이상인 정수 $k$마다 양의 실수 $s_k$가 있어 모든 $r$에서
$$
\operatorname{Reff}(\{o\}, V - D_r(o)) = \sum_{k=0}^{r} s_k
$$
라 하자. $k$에서의 값이 $s_k$인 급수가 발산하면, 항이 양수이므로 0부터 번호가 붙은 수열의 합의 (10)의 (ii)에 의해 모든 실수 $M$에 대하여 $\sum_{k=0}^{r} s_k > M$인 $r$이 있고, 무한의 항목의 (3)의 (iii)에 의해 $(V, c)$는 되돌아오는 회로망이다. 급수가 수렴하고 합이 $S$이면 $S \ge s_0 > 0$이고, $\operatorname{Ceff}_r(o)$는 부분합의 역수이므로 [[limit-of-sum-and-product]]의 (4)에 의해 $\operatorname{Ceff}_\infty(o) = \frac{1}{S} > 0$이다. 무한의 항목의 (3)의 (iii)과 (4)에 의해 되돌아오지 않는 회로망이고, $\operatorname{Reff}_\infty(o) = S$, $1 - F(o) = \frac{1}{c_o S}$이다.

**(1)의 증명.** 회로망의 예의 (2)의 (iii)에 의해 $D_r(0) = \{0, \dots, r\}$이다. $\lambda(k) = k$는 절단으로 하는 유효저항의 어림의 층의 조건을 만족하고, 거기서 $A = \{0\}$, $B = J - D_r(0)$이다. $\mathbf{P}_k = \{(k, k + 1)\}$이므로 $S_k = \gamma_k$이다. $1 \le k \le r$이면 $c^+(k) = \gamma_k$이고 $c^-(k) = \gamma_{k-1}$이므로 등호 조건의 양변이 모두 $1$이다. 같은 항목의 (3)에 의해 유효저항은 $\sum_{k=0}^{r} \frac{1}{\gamma_k}$이다. $s_k = \frac{1}{\gamma_k}$로 앞의 사실을 쓰고, 회로망의 예의 (2)의 (ii)의 $c_0 = \gamma_0$을 쓴다.

**(2)의 증명.** 회로망의 예의 (4)의 (ii)에 의해 $D_r(\emptyset) = \{t \in T : |t| \le r\}$이다. $\lambda(t) = |t|$로 둔다. $D_r(\emptyset)$은 유한집합이고, $|\emptyset| = 0$이며 깊이가 $r + 1$인 점이 있고, 이웃한 두 점의 깊이의 차는 $1$이다. 따라서 $\lambda$는 층의 조건을 만족하고 $A = \{\emptyset\}$, $B = T - D_r(\emptyset)$이다. $\mathbf{P}_k$는 $|t| = k$인 $t$와 그 끝에 자연수 하나를 덧붙인 $t'$의 순서쌍 $(t, t')$ 전체이다. $t'$은 깊이가 $k + 1$인 아무 점이고 $t$는 $t'$의 끝항을 뗀 것으로 하나로 정해지므로, $\mathbf{P}_k$의 원소의 개수는 깊이가 $k + 1$인 점의 개수 $a\, b^k$이다. 전도도가 모두 $1$이므로 $S_k = a\, b^k$이다. $1 \le |t| \le r$이면 $c^+(t) = b$, $c^-(t) = 1$이고, $k = |t|$에서
$$
\begin{aligned}
\frac{c^+(t)}{S_k} &= \frac{b}{a\, b^k} = \frac{1}{a\, b^{k-1}} \\
&= \frac{c^-(t)}{S_{k-1}}
\end{aligned}
$$
이므로 등호가 성립한다.

$b = 1$이면 $s_k = \frac{1}{a}$이고 부분합 $\frac{r + 1}{a}$은 위로 유계가 아니므로 급수가 발산한다. $b \ge 2$이면 $s_k = \frac{1}{a} \left(\frac{1}{b}\right)^k$이고 $0 < \frac{1}{b} < 1$이므로 0부터 번호가 붙은 수열의 합의 (13)의 (ii)에 의해 급수는 수렴하고 합은
$$
\frac{1/a}{1 - 1/b} = \frac{b}{a(b - 1)}
$$
이다. $c_\emptyset = a$이므로 $1 - F(\emptyset) = \frac{b - 1}{b}$이다.

**(3)의 증명.** $D_r(0) = \{k \in \mathbb{Z} : |k| \le r\}$이다. $R^+_{-1} = R^-_{-1} = 0$으로 쓰고 함수 $u : \mathbb{Z} \to \mathbb{R}$를 다음으로 정한다. $0 \le k \le r + 1$이면
$$
\begin{gathered}
u(k) = 1 - \frac{R^+_{k-1}}{R^+_r}, \\
u(-k) = 1 - \frac{R^-_{k-1}}{R^-_r}
\end{gathered}
$$
이고, $|k| > r + 1$이면 $u(k) = 0$이다. $k = 0$에서 두 식의 값은 모두 $1$이다. $u(0) = 1$이고 $|k| \ge r + 1$이면 $u(k) = 0$이다. $0 \le k \le r$에서 $R^+_k - R^+_{k-1} = \frac{1}{\gamma_k}$이고 $R^-_k - R^-_{k-1} = \frac{1}{\gamma_{-k-1}}$이므로
$$
\begin{gathered}
\gamma_k \bigl(u(k) - u(k + 1)\bigr) = \frac{1}{R^+_r}, \\
\gamma_{-k-1} \bigl(u(-k) - u(-k - 1)\bigr) = \frac{1}{R^-_r}
\end{gathered}
$$
이다. $1 \le k \le r$이면 첫 식을 $k$와 $k - 1$에 써서
$$
\begin{aligned}
&\mathrm{L}_c u(k) \\
&\ = \gamma_k \bigl(u(k) - u(k + 1)\bigr) \\
&\qquad - \gamma_{k-1} \bigl(u(k - 1) - u(k)\bigr) \\
&\ = 0
\end{aligned}
$$
이고, 둘째 식에서 같은 방법으로 $\mathrm{L}_c u(-k) = 0$이다. 여기서 $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 것이다. 따라서 $u$는 $D_r(0) - \{0\}$에서 조화이고, 유효 전도도와 유효저항의 전압의 정의에 의해 $\{0\}$과 $\mathbb{Z} - D_r(0)$ 사이의 전압이다. 그러므로
$$
\begin{aligned}
&\operatorname{Ceff}_r(0) = \mathrm{L}_c u(0) \\
&\ = \gamma_0 \bigl(u(0) - u(1)\bigr) \\
&\qquad + \gamma_{-1} \bigl(u(0) - u(-1)\bigr) \\
&\ = \frac{1}{R^+_r} + \frac{1}{R^-_r}
\end{aligned}
$$
이다.

두 급수가 모두 발산하면, 부분합 $R^+_r$과 $R^-_r$은 $r$에 대하여 늘고 위로 유계가 아니므로 모든 양의 실수 $\varepsilon$에 대하여 어떤 번호부터 두 역수가 모두 $\varepsilon$보다 작다. 따라서 $\operatorname{Ceff}_\infty(0) = 0$이다. 한 급수, 이를테면 $k$에서의 값이 $\frac{1}{\gamma_k}$인 급수가 수렴하고 합이 $S$이면 모든 $r$에서 $R^+_r \le S$이므로 $\operatorname{Ceff}_r(0) \ge \frac{1}{S}$이고 $\operatorname{Ceff}_\infty(0) \ge \frac{1}{S} > 0$이다. 다른 급수일 때도 같다. 무한의 항목의 (3)의 (iii)을 쓴다.

**(4)의 증명.** $\rho = \frac{p}{q}$라 하면 $\frac{q}{p} = \frac{1}{\rho}$이다. $k \ge 1$이면 $\gamma_k = \rho\, \gamma_{k-1}$이고, $k = 0$이면 $\gamma_0 = 1 = \rho \cdot \frac{1}{\rho} = \rho\, \gamma_{-1}$이다. $m \ge 1$이고 $k = -m$이면 $\gamma_{-m} = \rho \left(\frac{1}{\rho}\right)^{m+1} = \rho\, \gamma_{-m-1}$이다. 곧 모든 정수 $k$에서 $\gamma_k = \rho\, \gamma_{k-1}$이다. 회로망의 예의 (2)의 (ii)에 의해 $c_k = \gamma_{k-1} + \gamma_k = (1 + \rho) \gamma_{k-1}$이고, $1 + \rho = \frac{1}{q}$이므로
$$
\begin{gathered}
p(k, k - 1) = \frac{\gamma_{k-1}}{c_k} = q, \\
p(k, k + 1) = \frac{\rho\, \gamma_{k-1}}{c_k} = p
\end{gathered}
$$
이다. $p = q$이면 모든 전도도가 $1$이고 $R^+_r = R^-_r = r + 1$이므로 (3)에 의해 되돌아오는 회로망이다.

$p > q$라 하자. $\frac{1}{\gamma_k} = \left(\frac{q}{p}\right)^k$이고 $\frac{q}{p} < 1$이므로 0부터 번호가 붙은 수열의 합의 (13)의 (ii)에 의해 $R^+_r$은 $\frac{1}{1 - q/p} = \frac{p}{p - q}$로 수렴한다. $\frac{1}{\gamma_{-k-1}} = \rho^{k+1} \ge 1$이므로 $R^-_r \ge r + 1$이고 $\frac{1}{R^-_r}$은 $0$으로 수렴한다. (3)에 의해 $\operatorname{Ceff}_\infty(0) = \frac{p - q}{p}$이다. $c_0 = \gamma_{-1} + \gamma_0 = \frac{q}{p} + 1 = \frac{1}{p}$이므로 무한의 항목의 (3)의 (ii)에 의해 $1 - F(0) = p - q$이다.

$p < q$라 하자. $\frac{1}{\gamma_k} = \left(\frac{q}{p}\right)^k \ge 1$이므로 $\frac{1}{R^+_r}$은 $0$으로 수렴한다. $R^-_r = \sum_{k=0}^{r} \rho \cdot \rho^k$은 $\frac{\rho}{1 - \rho} = \frac{p}{q - p}$로 수렴한다. 따라서 $\operatorname{Ceff}_\infty(0) = \frac{q - p}{p}$이고 $1 - F(0) = q - p$이다.

두 경우 모두 $1 - F(0) = |p - q| > 0$이므로 되돌아오지 않는 회로망이다([[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)의 (i)). $p + q = 1$이므로 $1 - |p - q| = 2 \min\{p, q\}$이다.
:::

## 예시와 반례

:::example[이진 나무와 이웃이 셋인 나무]
$\mathsf{T}_{2,2}$에서 $\operatorname{Reff}_\infty(\emptyset) = 1$이고, 뿌리에 가지를 하나 더 단 $\mathsf{T}_{3,2}$에서는 $\frac{2}{3}$입니다. 저항은 줄었지만 뿌리의 전도도의 합이 $2$에서 $3$으로 늘어, 돌아올 확률은 둘 다 $\frac{1}{2}$입니다. $b$가 클수록 뿌리로 돌아올 확률이 작습니다. $b = 10$이면 $F(\emptyset) = \frac{1}{10}$입니다.
:::

:::example[오른쪽으로 두 배 자주 가는 걷기]
$p = \frac{2}{3}$, $q = \frac{1}{3}$이면 $F(0) = \frac{2}{3}$입니다. 첫걸음으로 나누어 확인할 수 있습니다. 왼쪽으로 간 걷기는 돌아올 확률이 $1$이고, 오른쪽으로 간 걷기가 돌아올 확률을 $h$라 하면 $\frac{1}{3} + \frac{2}{3} h = \frac{2}{3}$에서 $h = \frac{1}{2} = \frac{q}{p}$입니다. 이때 $\gamma_k = 2^k$이고, 음의 쪽에서는 $\gamma_{-1} = \frac{1}{2}$, $\gamma_{-2} = \frac{1}{4}$입니다.
:::

:::counterexample[다음 걸음의 확률이 모두 절반으로 다가가는 두 반직선]
$\gamma_k = k + 1$이면 $k$에서 오른쪽으로 갈 확률은 $\frac{k + 1}{2k + 1}$이고, $\gamma_k = (k + 1)(k + 2)$이면 $\frac{k + 2}{2k + 2}$입니다. 둘 다 $k$가 커지면 $\frac{1}{2}$로 갑니다. 앞의 저항의 급수는 조화급수라 발산하므로 되돌아옵니다. 뒤의 것은
$$
\sum_{k=0}^{r} \frac{1}{(k + 1)(k + 2)} = 1 - \frac{1}{r + 2}
$$
이라 수렴하므로 되돌아오지 않고, $\operatorname{Reff}_\infty(0) = 1$, $\gamma_0 = 2$에서 $F(0) = \frac{1}{2}$입니다. 먼 곳의 확률의 극한만으로는 되돌아오는지 알 수 없습니다.
:::

:::counterexample[한 점에서만 갈라지는 나무]
$\mathsf{T}_{100,1}$은 뿌리에서 반직선 $100$개가 뻗어 나온 회로망입니다. 뿌리에서 갈라지는 가지가 많아도 (2)에 의해 되돌아옵니다. $r$층 밖까지의 저항은 $\frac{r + 1}{100}$이라 천천히 커지지만 유계가 아닙니다.
:::

## 확인 질문

:::check[$k \ge 0$ 에서 $\gamma_k = 2^k$ 이고 $k \lt 0$ 에서 $\gamma_k = 1$ 인 직선에서 $F(0)$ 은 얼마인가?]
$R^+_r$은 $2$로 수렴하고 $R^-_r = r + 1$입니다. (3)에 의해 $\operatorname{Ceff}_\infty(0) = \frac{1}{2}$이고, $c_0 = \gamma_{-1} + \gamma_0 = 2$이므로 $F(0) = 1 - \frac{1}{4} = \frac{3}{4}$입니다. 처음에 오른쪽으로 가야만 돌아오지 않을 수 있습니다.
:::

:::check[(1)의 회로망에서 $1 - F(0)$ 은 왜 $1$ 이 될 수 없는가?]
급수의 합은 첫 항 $\frac{1}{\gamma_0}$보다 크므로 $\gamma_0 \operatorname{Reff}_\infty(0) > 1$입니다. 걷기로 보면 $0$에서 $1$로 간 뒤 곧바로 $0$으로 돌아올 확률 $\frac{\gamma_0}{\gamma_0 + \gamma_1}$이 양수입니다.
:::

:::check[나무에서 $F$ 는 모든 점에서 $\frac{1}{b}$ 인가?]
(2)는 뿌리에 대해서만 말합니다. $a = b = 2$인 이진 나무에서는 뿌리의 이웃이 둘이고 다른 점의 이웃이 셋이라 점마다 사정이 다릅니다. 되돌아오지 않는다는 것은 모든 점에서 같습니다([[renewal-equation-for-returns|돌아올 확률의 갱신 등식]]의 (5)).
:::
