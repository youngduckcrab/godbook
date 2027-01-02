---
title: 기대부족액
title_en: Expected Shortfall
aliases: [기대부족액, ES, 조건부 최대예상손실, CVaR, expected shortfall, conditional value at risk, 록카펠러–우랴세프 공식]
kind: theorem
field: mathematical-finance
msc: ["91G70", "90C25"]
level: undergrad
summary: 실수 c 에 c 를 넘는 손실의 평균을 1 − α 로 나눈 것을 더한 값의 최솟값을 수준 α 의 기대부족액이라 한다. 최솟값은 최대예상손실에서 나오고, 그것을 넘는 손실에 경계의 몫을 더해 1 − α 로 나눈 평균과 같으며, α 이상인 수준에서의 최대예상손실의 평균과도 같다.
requires: [value-at-risk, coherent-risk-measure, matrix-game, discrete-probability-space, expectation, linearity-of-expectation, cumulative-distribution-function, random-variable-and-its-distribution, maximum-of-finite-set, absolute-value, riemann-integral, additivity-of-the-integral, changing-finitely-many-values, increasing-listing-of-finite-set, sum-over-a-finite-set, finite-sum-of-reals, interval]
proof: full
sources:
  - ref: acerbi-tasche-coherence-of-expected-shortfall
    loc: "Definition 2.5, p.4; Definition 2.6, p.5; Proposition 3.2 와 증명, p.6; (3.3), p.7; Proposition 4.1, p.8; Proposition 4.2, Corollary 4.3, p.10"
    checked: original
    note: "얻는 양 X 를 변수로 하고 α 를 나쁜 쪽의 확률로 쓰므로, L = −X 로 두고 α 를 1 − α 로 바꾸면 이 항목의 것이 된다. 출처는 (3)에 해당하는 식을 기대부족액의 정의로 두고(Definition 2.6), 최솟값 꼴은 CVaR 의 정의로 두어(Definition 2.5) Corollary 4.3 에서 둘이 같음을 적는다. 이 항목은 최솟값 꼴을 정의로 둔다. Proposition 4.2 는 (1)의 최소점의 집합을 적고 증명은 다른 책에 맡긴다. 이 항목은 두 점에서의 값을 직접 견주어 보인다. Proposition 3.2 는 (4)이고 출처의 증명은 균등 분포를 따르는 확률변수를 쓴다. Proposition 4.1 은 독립 표본에서 작은 쪽의 평균이 수렴한다는 극한정리이며, (5)는 표본의 크기가 정해진 유한한 꼴이다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1.2 Expected Shortfall, Definition 3, (3), (4), p.4"
    checked: original
    note: "Definition 3 은 (4)의 적분 꼴을 정의로 둔다. 같은 쪽의 (3)은 최대예상손실의 평균이라는 것이고 (4)는 누적분포함수가 연속일 때 조건부 기댓값과 같다는 것이다. 기대부족액이 최대예상손실 이상이라는 것도 (3)에 이어 적는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/ExpectedShortfall.lean, rockafellarUryasev_valueAtRisk 154행, isLeast_rockafellarUryasev 173행, expectedShortfall_eq_acerbiTasche 234행, integral_le_expectedShortfall 322행; MathFinLib/Risk/ValueAtRisk.lean, valueAtRisk_le_expectedShortfall 183행; MathFinLib/Risk/DiscreteVaR.lean, finiteES_one_bond 424행, condTailMean_one_bond 464행"
    checked: original
    note: "적분으로 정의한 기대부족액이 최솟값 꼴과 같다는 것, 그 최솟값이 최대예상손실에서 나온다는 것, (3)의 식, 평균 이상이라는 것을 적분가능한 손실에서 형식 증명으로 둔다. 424행과 464행은 채권 하나의 손실에서 기대부족액과, 최대예상손실 이상이라는 조건 아래의 평균이 다르다는 것을 수로 보이며, 반례 '최대예상손실 이상이라는 조건 아래의 평균과 다르다'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $m \in \operatorname{Mix}_n$, $0 < \alpha < 1$이라 하자. 이산 확률공간 $(\{1, \dots, n\}, m)$과 그 확률 $P$, 손실 $L \in \mathbb{R}^n$, $P(L \le x)$ 꼴의 기호와 $\operatorname{VaR}_\alpha(L)$은 [[value-at-risk|최대예상손실]]의 것이다. $\mathbb{E}$는 이 확률공간 위의 [[expectation|기댓값]]이다. 곧 $\mathbb{E}(L) = \langle m, L \rangle$이다. 실수 $c$에 대하여 $k$번째 값이 $\max\{L_k - c, 0\}$인 손실을 $(L - c)^+$로 쓴다.

실수 $c$에 대하여
$$
\begin{aligned}
&h_L(c) \\
&= c + \frac{1}{1 - \alpha}\,\mathbb{E}\bigl((L - c)^+\bigr)
\end{aligned}
$$
로 두자. 다음 (1)에 의해 함수 $h_L : \mathbb{R} \to \mathbb{R}$는 최솟값을 갖는다.

**기대부족액.** 이 최솟값을 손실 $L$의 수준 $\alpha$의 **기대부족액**(expected shortfall, ES)이라 하고
$$
\operatorname{ES}_\alpha(L) = \min_{c \in \mathbb{R}} h_L(c)
$$
로 쓴다. 수준 $\alpha$는 늘 아래첨자로 쓴다.

$v = \operatorname{VaR}_\alpha(L)$로 두면 다음이 성립한다.

1. (최소점) $h_L$은 최솟값을 갖고, $h_L$이 $c$에서 최솟값을 갖는 것은 정확히
   $$
   P(L < c) \le \alpha \le P(L \le c)
   $$
   일 때이다. 이런 $c$ 가운데 가장 작은 것은 $v$이므로 $\operatorname{ES}_\alpha(L) = h_L(v)$이다. $\alpha < P(L \le v)$이면 이런 $c$는 $v$ 하나이다. $\alpha = P(L \le v)$이면 $w = \min\{L_k : m_k > 0,\ L_k > v\}$가 있고 이런 $c$ 전체는 $[v, w]$이다.
2. (크기) $v \le \operatorname{ES}_\alpha(L)$이고 $\mathbb{E}(L) \le \operatorname{ES}_\alpha(L)$이며, $\operatorname{ES}_\alpha(L) \le \max\{L_k : m_k > 0\}$이다.
3. (넘는 손실의 평균)
   $$
   \begin{aligned}
   &\operatorname{ES}_\alpha(L) \\
   &= \frac{1}{1 - \alpha}\sum_{k : L_k > v} m_k L_k \\
   &\quad + \frac{v}{1 - \alpha}\bigl(P(L \le v) - \alpha\bigr)
   \end{aligned}
   $$
   이다. 합은 $L_k > v$인 상태 $k$ 전체에서의 유한 합이다.
4. (최대예상손실의 평균) $\alpha \le u < 1$이면 $V(u) = \operatorname{VaR}_u(L)$, $V(1) = \max\{L_k : m_k > 0\}$으로 정한 함수 $V : [\alpha, 1] \to \mathbb{R}$는 [[riemann-integral|적분가능]]하고
   $$
   \operatorname{ES}_\alpha(L) = \frac{1}{1 - \alpha}\int_\alpha^1 V(u)\,du
   $$
   이다.
5. (같은 확률의 상태) 모든 $k$에서 $m_k = \frac{1}{n}$이고 $j$가 $1 \le j < n$인 자연수이며 $\alpha = 1 - \frac{j}{n}$이라 하자. $L$의 성분을 큰 것부터 겹치는 만큼 되풀이하여 늘어놓은 것을 $\ell_1 \ge \ell_2 \ge \dots \ge \ell_n$이라 하면
   $$
   \operatorname{ES}_\alpha(L) = \frac{\ell_1 + \cdots + \ell_j}{j}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $m \in \operatorname{Mix}_n$ and $0 < \alpha < 1$. The discrete probability space $(\{1, \dots, n\}, m)$ with its probability $P$, losses $L \in \mathbb{R}^n$, expressions such as $P(L \le x)$, and $\operatorname{VaR}_\alpha(L)$ are those of the item on value at risk. $\mathbb{E}$ is the expectation on this probability space, that is, $\mathbb{E}(L) = \langle m, L \rangle$. For real $c$, $(L - c)^+$ denotes the loss whose $k$-th value is $\max\{L_k - c, 0\}$.

For real $c$ put
$$
\begin{aligned}
&h_L(c) \\
&= c + \frac{1}{1 - \alpha}\,\mathbb{E}\bigl((L - c)^+\bigr) .
\end{aligned}
$$
By (1) below the function $h_L : \mathbb{R} \to \mathbb{R}$ has a minimum.

**Expected shortfall.** This minimum is called the **expected shortfall** (ES) of the loss $L$ at level $\alpha$ and is written
$$
\operatorname{ES}_\alpha(L) = \min_{c \in \mathbb{R}} h_L(c) .
$$
The level $\alpha$ is always written as a subscript.

Put $v = \operatorname{VaR}_\alpha(L)$. The following hold.

1. (Minimisers) $h_L$ has a minimum, and it is attained at $c$ if and only if
   $$
   P(L < c) \le \alpha \le P(L \le c) .
   $$
   The smallest such $c$ is $v$, so $\operatorname{ES}_\alpha(L) = h_L(v)$. If $\alpha < P(L \le v)$, then $v$ is the only such $c$. If $\alpha = P(L \le v)$, then $w = \min\{L_k : m_k > 0,\ L_k > v\}$ exists and the set of all such $c$ is $[v, w]$.
2. (Size) $v \le \operatorname{ES}_\alpha(L)$ and $\mathbb{E}(L) \le \operatorname{ES}_\alpha(L)$, and $\operatorname{ES}_\alpha(L) \le \max\{L_k : m_k > 0\}$.
3. (Average of the losses beyond)
   $$
   \begin{aligned}
   &\operatorname{ES}_\alpha(L) \\
   &= \frac{1}{1 - \alpha}\sum_{k : L_k > v} m_k L_k \\
   &\quad + \frac{v}{1 - \alpha}\bigl(P(L \le v) - \alpha\bigr) .
   \end{aligned}
   $$
   The sum is the finite sum over all states $k$ with $L_k > v$.
4. (Average of values at risk) The function $V : [\alpha, 1] \to \mathbb{R}$ defined by $V(u) = \operatorname{VaR}_u(L)$ for $\alpha \le u < 1$ and $V(1) = \max\{L_k : m_k > 0\}$ is integrable, and
   $$
   \operatorname{ES}_\alpha(L) = \frac{1}{1 - \alpha}\int_\alpha^1 V(u)\,du .
   $$
5. (Equally likely states) Let $m_k = \frac{1}{n}$ for all $k$, let $j$ be a natural number with $1 \le j < n$, and let $\alpha = 1 - \frac{j}{n}$. If $\ell_1 \ge \ell_2 \ge \dots \ge \ell_n$ are the components of $L$ arranged in decreasing order with repetitions, then
   $$
   \operatorname{ES}_\alpha(L) = \frac{\ell_1 + \cdots + \ell_j}{j} .
   $$
:::

## 직관

[[value-at-risk|최대예상손실]]은 손실이 그 수를 넘을 확률이 $1 - \alpha$ 이하라는 것만 말하고, 넘었을 때 얼마나 잃는지는 말하지 않습니다. 기대부족액은 그 부분을 평균으로 적습니다. (5)의 경우가 가장 읽기 쉽습니다. 학생 백 명의 지각 시간을 늘어놓고 가장 늦은 다섯 명의 평균을 낸 것이 수준 $0.95$의 기대부족액입니다. 학생이 상태에, 지각 시간이 손실에, 다섯 명이 $1 - \alpha$의 몫에 해당합니다.

상태의 확률이 고르지 않으면 가장 큰 손실부터 확률을 모아 갈 때 꼭 $1 - \alpha$가 되는 자리에서 끊기지 않을 수 있습니다. (3)의 둘째 항은 그 자리에 있는 손실 $v$를 모자라는 확률만큼만 넣는다는 뜻입니다. 모자라는 확률은 $(1 - \alpha) - P(L > v) = P(L \le v) - \alpha$이고 (1)에 의해 $0$ 이상입니다.

정의의 식 $h_L(c)$는 이렇게 읽을 수 있습니다. 미리 $c$를 마련해 두고, 손실이 $c$를 넘으면 넘은 만큼을 $\frac{1}{1 - \alpha}$배로 물기로 합니다. $c$를 조금 늘이면 그만큼 비용이 들고, 넘을 확률 $P(L > c)$에 $\frac{1}{1 - \alpha}$을 곱한 만큼 물 돈의 평균이 줍니다. 둘이 맞먹는 자리, 곧 넘을 확률이 $1 - \alpha$ 언저리인 자리가 최소점입니다. 이것이 최대예상손실이 나오는 까닭입니다.

$\operatorname{ES}_\alpha(L)$이 $L \ge v$라는 조건 아래의 평균 $\mathbb{E}(L\,\chi_{\{L \ge v\}})/P(L \ge v)$와 늘 같은 것은 아닙니다. (1)의 $P(L < v) < \alpha$에 의해 $P(L \ge v)$는 $1 - \alpha$보다 큽니다. 그래서 $P(L > v) > 0$이면 이 조건부 평균은 $v$를 (3)보다 큰 비율로 넣습니다. $P(L > v) = 0$이면 두 값은 모두 $v$입니다.

## 증명

:::idea
$L_k > c$, $L_k = c$, $L_k < c$로 나누어 $\max\{L_k - d, 0\}$을 $\max\{L_k - c, 0\}$과 견주면 $h_L(d) - h_L(c)$의 아래쪽 한계가 나옵니다. $c$가 두 부등식을 만족하면 그 한계를 $0$으로 만들 수 있습니다. (3)은 $h_L(v)$를 풀어 쓴 것이고, (4)와 (5)는 그 식을 다시 읽은 것입니다.
:::

:::hint
$0 \le s \le 1$이면 모든 실수 $d$에서 $\max\{c - d, 0\} \ge (c - d)s$입니다. $L_k = c$인 상태에 이것을 쓰고, $s$를 전체의 합이 상쇄되게 고르세요.
:::

:::hint
$c$가 (1)의 조건을 만족하지 않으면 $P(L \le c) < \alpha$이거나 $P(L < c) > \alpha$입니다. 앞의 경우 $c$보다 조금 큰 $d$, 뒤의 경우 조금 작은 $d$에서 $h_L$의 값을 구해 보세요.
:::

:::proof
$\beta = (1 - \alpha)^{-1}$로 쓰자. $\beta > 1$이다.

**(1)의 증명.** *조건을 만족하면 최소점이다.* 실수 $c$가 $P(L < c) \le \alpha \le P(L \le c)$를 만족한다고 하자. 그러면 $P(L > c) \le 1 - \alpha \le P(L \ge c)$이므로, $0 \le s \le 1$이고
$$
P(L > c) + s\,P(L = c) = 1 - \alpha
$$
인 실수 $s$가 있다. 실제로 $P(L = c) > 0$이면 $s = (1 - \alpha - P(L > c))/P(L = c)$로 두고, $P(L = c) = 0$이면 $P(L > c) = P(L \ge c) = 1 - \alpha$이므로 $s = 0$으로 둔다.

상태 $k$에서 $s_k$를 $L_k > c$이면 $1$, $L_k = c$이면 $s$, $L_k < c$이면 $0$으로 정하자. 모든 실수 $d$에서
$$
\begin{aligned}
&\max\{L_k - d, 0\} \\
&\quad \ge \max\{L_k - c, 0\} + (c - d)s_k
\end{aligned}
$$
이다. $L_k > c$이면 오른쪽은 $L_k - d$이다. $L_k = c$이면 오른쪽은 $(c - d)s$인데, $c \ge d$이면 $(c - d)s \le c - d$이고 $c < d$이면 $(c - d)s \le 0$이므로 왼쪽을 넘지 않는다. $L_k < c$이면 오른쪽은 $0$이다.

양변에 $m_k$를 곱해 더하면 $\sum_k m_k s_k = P(L > c) + s\,P(L = c) = 1 - \alpha$이므로 기댓값의 선형성과 단조성에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((L - d)^+\bigr) \\
&\quad \ge \mathbb{E}\bigl((L - c)^+\bigr) + (c - d)(1 - \alpha)
\end{aligned}
$$
이다. $\beta$를 곱하고 $d$를 더하면 $h_L(d) \ge h_L(c)$이다. 따라서 $h_L$은 $c$에서 최솟값을 갖는다.

최대예상손실의 (1)에 의해 $P(L < v) < \alpha \le P(L \le v)$이므로 $v$는 조건을 만족한다. 그러므로 $h_L$은 최솟값을 갖고 $\operatorname{ES}_\alpha(L) = h_L(v)$이다.

*최소점이면 조건을 만족한다.* 먼저 $P(L \le c) < \alpha$라 하자. 그러면 $P(L > c) > 1 - \alpha$이고, 특히 $L_k > c$인 상태가 있다. 그런 $L_k$ 가운데 가장 작은 것을 $d$라 하자. $L_k > c$이면 $\max\{L_k - d, 0\} = L_k - d = \max\{L_k - c, 0\} - (d - c)$이고, $L_k \le c$이면 둘 다 $0$이다. 따라서
$$
\begin{aligned}
&h_L(d) - h_L(c) \\
&\quad = (d - c)\bigl(1 - \beta P(L > c)\bigr) < 0
\end{aligned}
$$
이므로 $c$는 최소점이 아니다.

다음으로 $P(L < c) > \alpha$라 하자. $L_k < c$인 상태가 있다. 그런 $L_k$ 가운데 가장 큰 것을 $d$라 하자. $L_k \ge c$이면 $\max\{L_k - d, 0\} = \max\{L_k - c, 0\} + (c - d)$이고, $L_k < c$이면 $L_k \le d$이므로 둘 다 $0$이다. 따라서
$$
\begin{aligned}
&h_L(d) - h_L(c) \\
&\quad = (c - d)\bigl(\beta P(L \ge c) - 1\bigr) < 0
\end{aligned}
$$
이다. 마지막 부등식은 $P(L \ge c) = 1 - P(L < c) < 1 - \alpha$에서 나온다. 따라서 이때도 $c$는 최소점이 아니다.

*최소점 전체.* 조건을 만족하는 $c$는 $\alpha \le P(L \le c)$이므로 최대예상손실의 (2)에 의해 $v \le c$이다. $v < c$라 하자. $\{L \le v\} \subseteq \{L < c\}$이므로 $\alpha \le P(L \le v) \le P(L < c)$이고, 조건 $P(L < c) \le \alpha$는 정확히 $P(L < c) = P(L \le v) = \alpha$일 때 성립한다. 이때 $\alpha \le P(L \le c)$도 성립한다. 따라서 $\alpha < P(L \le v)$이면 조건을 만족하는 수는 $v$뿐이다. $\alpha = P(L \le v)$이면 $P(L > v) = 1 - \alpha > 0$이므로 $m_k > 0$이고 $L_k > v$인 상태가 있어 $w$가 있고, $v < c$인 $c$에서 $P(L < c) = P(L \le v)$인 것은 정확히 $m_k > 0$이고 $v < L_k < c$인 상태가 없을 때, 곧 $c \le w$일 때이다.

**(3)의 증명.** $L_k > v$인 상태의 확률의 합은 $P(L > v)$이므로
$$
\begin{aligned}
&\mathbb{E}\bigl((L - v)^+\bigr) \\
&= \sum_{k : L_k > v} m_k L_k - v\,P(L > v)
\end{aligned}
$$
이다. $\operatorname{ES}_\alpha(L) = h_L(v) = \beta\bigl((1 - \alpha)v + \mathbb{E}((L - v)^+)\bigr)$이고 $(1 - \alpha)v - v\,P(L > v) = v(P(L \le v) - \alpha)$이므로 (3)의 식을 얻는다.

**(2)의 증명.** $\mathbb{E}((L - v)^+) \ge 0$이므로 $\operatorname{ES}_\alpha(L) = h_L(v) \ge v$이다. 또 모든 $k$에서 $\max\{L_k - v, 0\} \ge L_k - v$이고 $\beta > 1$이며 $\mathbb{E}((L - v)^+) \ge 0$이므로
$$
\begin{aligned}
h_L(v) &\ge v + \mathbb{E}\bigl((L - v)^+\bigr) \\
&\ge v + \mathbb{E}(L) - v = \mathbb{E}(L)
\end{aligned}
$$
이다. $M = \max\{L_k : m_k > 0\}$으로 두면 $m_k > 0$인 모든 $k$에서 $\max\{L_k - M, 0\} = 0$이므로 $\operatorname{ES}_\alpha(L) \le h_L(M) = M$이다.

**(4)의 증명.** $\{L_k : m_k > 0\}$의 원소를 [[increasing-listing-of-finite-set|크기순으로 나열]]한 것을 $x_1 < \dots < x_r$이라 하고, $s_0 = 0$, $s_i = P(L \le x_i)$로 두자. $s_r = 1$이고, $s_i - s_{i-1} = P(L = x_i) > 0$이며 $P(L < x_i) = s_{i-1}$이다. 최대예상손실의 (1)에 의해 $0 < u < 1$이고 $s_{i-1} < u \le s_i$이면 $\operatorname{VaR}_u(L) = x_i$이다. $v = x_a$라 하면 $s_{a-1} < \alpha \le s_a$이다.

$a < i \le r$이면 $V$는 $[s_{i-1}, s_i]$에서 점 $s_{i-1}$을 뺀 곳에서 값이 $x_i$이다($i = r$이면 $V(1) = x_r$이다). 따라서 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)와 리만 적분의 (5)에 의해 $V$는 이 구간에서 적분가능하고 적분은 $x_i(s_i - s_{i-1})$이다. $\alpha < s_a$이면 $V$는 $[\alpha, s_a]$에서 값이 $x_a$인 상수함수이고 적분은 $x_a(s_a - \alpha)$이다. $\alpha = s_a$이면 이 구간은 없고 이 수는 $0$이다. 점 $\alpha$, $s_a, \dots, s_r$ 가운데 서로 다른 것은 $[\alpha, 1]$의 분할을 이루므로, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $V$는 적분가능하고
$$
\begin{aligned}
&\int_\alpha^1 V(u)\,du \\
&= x_a(s_a - \alpha) \\
&\quad + \sum_{i=a+1}^{r} x_i(s_i - s_{i-1})
\end{aligned}
$$
이다. 첫 항은 $v(P(L \le v) - \alpha)$이고, $x_i(s_i - s_{i-1}) = x_i P(L = x_i)$는 $L_k = x_i$인 상태 $k$에서의 $m_k L_k$의 합이므로 둘째 합은 $L_k > v$인 상태에서의 $m_k L_k$의 합이다. (3)에 의해 이 값은 $(1 - \alpha)\operatorname{ES}_\alpha(L)$이다.

**(5)의 증명.** $c = \ell_j$로 두자. $L_k < c$인 상태의 개수는 $n - j$ 이하이고 $L_k \le c$인 상태의 개수는 $n - j + 1$ 이상이므로
$$
\begin{aligned}
P(L < c) &\le \frac{n - j}{n} = \alpha \\
&\le P(L \le c)
\end{aligned}
$$
이다. (1)에 의해 $\operatorname{ES}_\alpha(L) = h_L(c)$이다. $i \le j$이면 $\ell_i \ge c$이고 $i > j$이면 $\ell_i \le c$이므로 $\mathbb{E}((L - c)^+) = \frac{1}{n}\sum_{i=1}^{j}(\ell_i - c)$이다. $1 - \alpha = \frac{j}{n}$이므로
$$
h_L(c) = c + \frac{1}{j}\sum_{i=1}^{j}(\ell_i - c) = \frac{1}{j}\sum_{i=1}^{j}\ell_i
$$
이다.
:::

## 예시와 반례

:::example[상태가 넷인 손실]
$m = \left(\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}\right)$, $L = (-1, 0, 2, 10)$이고 $\alpha = \frac{4}{5}$라 합시다. $\operatorname{VaR}_\alpha(L) = 2$이고 $P(L \le 2) = \frac{7}{8}$이므로 (3)에 의해
$$
\begin{aligned}
\operatorname{ES}_\alpha(L) &= 5\Bigl(\frac{10}{8} + 2\Bigl(\frac{7}{8} - \frac{4}{5}\Bigr)\Bigr) \\
&= 5 \cdot \frac{7}{5} = 7
\end{aligned}
$$
입니다. 평균은 $-\frac{1}{2} + \frac{1}{4} + \frac{5}{4} = 1$이므로 (2)의 $2 \le 7$, $1 \le 7 \le 10$을 볼 수 있습니다.
:::

:::example[최소점이 구간인 경우]
같은 $m$과 $L$에서 $\alpha = \frac{3}{4}$이면 $v = 0$이고 $P(L \le 0) = \frac{3}{4} = \alpha$입니다. (1)에 의해 최소점은 $0 \le c \le 2$인 모든 $c$입니다. 실제로 이 범위에서
$$
\begin{aligned}
h_L(c) &= c + 4\Bigl(\frac{2 - c}{8} + \frac{10 - c}{8}\Bigr) \\
&= 6
\end{aligned}
$$
으로 일정하고, (3)으로 구해도 $4 \cdot \left(\frac{2}{8} + \frac{10}{8}\right) = 6$입니다.
:::

:::counterexample[최대예상손실 이상이라는 조건 아래의 평균과 다르다]
첫 예시의 $\alpha = \frac{4}{5}$에서 $L \ge 2$인 상태는 $3$과 $4$이고, 그 조건 아래의 평균은 $\left(\frac{2}{8} + \frac{10}{8}\right) / \frac{1}{4} = 6$입니다. 기대부족액 $7$보다 작습니다. 조건부 평균은 확률 $\frac{1}{4}$인 사건 전체에서 평균을 내지만, 기대부족액은 확률 $\frac{1}{5}$의 몫만 세기 때문입니다.
:::

## 확인 질문

:::check[상태 다섯 개의 확률이 모두 $\frac{1}{5}$이고 $L = (3, -2, 7, 0, 3)$일 때 $\operatorname{ES}_{3/5}(L)$과 $\operatorname{ES}_{4/5}(L)$을 구하세요.]
$\frac{3}{5} = 1 - \frac{2}{5}$이므로 (5)에서 $j = 2$입니다. 큰 것부터 $7, 3, 3, 0, -2$이므로 $\operatorname{ES}_{3/5}(L) = \frac{7 + 3}{2} = 5$입니다. $\frac{4}{5}$에서는 $j = 1$이므로 $\operatorname{ES}_{4/5}(L) = 7$입니다.
:::

:::check[모든 상태에서 손실이 같은 수 $a$이면 $\operatorname{ES}_\alpha(L)$은 얼마인가요?]
(2)에 의해 $a = \mathbb{E}(L) \le \operatorname{ES}_\alpha(L) \le a$이므로 모든 $\alpha$에서 $a$입니다.
:::
