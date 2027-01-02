---
title: 위험측도의 예
title_en: Examples of Risk Measures
aliases: [위험측도의 예, 독립인 손실과 최대예상손실, 초과복제 비용과 위험측도, examples of risk measures]
kind: proposition
field: mathematical-finance
msc: ["91G70", "91G20"]
level: undergrad
summary: 사건 하나의 손실에서 최대예상손실과 기대부족액을 확률의 식으로 구하고, 서로 독립인 사건 여러 개의 손실을 더하면 최대예상손실의 준가법이 깨지는 수준의 범위를 정한다. 보수가 일정한 포트폴리오가 있는 시장의 초과복제 비용을 그 포트폴리오의 비용으로 나눈 것이 정합 위험측도라는 것도 보인다.
requires: [coherent-risk-measure, value-at-risk, expected-shortfall, dual-form-of-expected-shortfall, representation-of-coherent-risk-measures, superhedging-duality, one-period-market, fundamental-theorem-one-period, matrix-game, discrete-probability-space, random-variable-and-its-distribution, mutually-independent-events, expectation, finite-product-of-reals, finite-sum-of-reals, componentwise-order-on-rn, power-of-a-real-number]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/VaRSuperadditivity.lean, valueAtRisk_of_bernoulli 99행, valueAtRisk_sum_bernoulli_superadditive_iff 164행, valueAtRisk_sum_bernoulli_of_card_two 193행; MathFinLib/Risk/ExpectedShortfall.lean, expectedShortfall_eq_inv_mul_integral_of_nonneg 260행; MathFinLib/Risk/DiscreteVaR.lean, finiteVaR_one_bond 319행, finiteVaR_two_halves 380행, finiteVaR_subadditivity_fails 403행, finiteES_one_bond 424행; MathFinLib/Risk/Superhedging.lean, isCoherentRiskMeasure_superhedgingPrice 288행"
    checked: original
    note: "99행은 (1)의 최대예상손실, 164행은 (2)의 둘째 문장이고 193행은 사건이 둘인 경우이다. 260행은 드물게만 양수인 손실의 기대부족액이며 (1)에서 P(A) ≤ 1 − α 인 경우를 포함한다. DiscreteVaR.lean 은 부도 확률이 1/25 인 채권 하나와 반씩 나눈 서로 독립인 채권 둘을 수준 19/20 에서 견주며, (3)의 표와 같은 대상이다. 출처의 손실은 (3)의 것의 50배이다. 288행은 여러 거래의 할인된 이득으로 적은 시장의 초과복제 가격이 정합 위험측도라는 것이며, 마팅게일 확률벡터들의 기댓값의 상한이라는 표현에서 얻는다. 이 항목의 (4)는 초과복제의 쌍대성 항목의 (4)에서 네 조건을 직접 확인한다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1.1 Value-at-Risk, Example 2, pp.2–3"
    checked: original
    note: "부도 확률이 2% 인 서로 독립인 채권 100 개를 하나에 몰아 둔 경우와 고루 나눈 경우의 최대예상손실을 견준다. (3)은 사건 두 개로 같은 견줌을 하며, 기대부족액도 함께 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $m \in \operatorname{Mix}_n$, $0 < \alpha < 1$이라 하자. 손실은 [[coherent-risk-measure|정합 위험측도]] 항목의 것이고, 이산 확률공간 $(\{1, \dots, n\}, m)$의 확률 $P$와 $\operatorname{VaR}_\alpha$는 [[value-at-risk|최대예상손실]], $\operatorname{ES}_\alpha$는 [[expected-shortfall|기대부족액]]의 것이다. 사건 $A \subseteq \{1, \dots, n\}$의 지시확률변수 $\chi_A$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 상태 $k$에서의 값을 $k$번째 값으로 하는 손실로도 본다. 사건의 서로 독립은 [[mutually-independent-events|여러 사건의 독립]]의 것이다. 다음이 성립한다.

1. (사건 하나의 손실) $A$가 사건이고 $b > 0$이 실수라 하자. $P(A) \le 1 - \alpha$이면 $\operatorname{VaR}_\alpha(b\chi_A) = 0$이고, $P(A) > 1 - \alpha$이면 $\operatorname{VaR}_\alpha(b\chi_A) = b$이다. 또
   $$
   \operatorname{ES}_\alpha(b\chi_A) = b\min\Bigl\{\frac{P(A)}{1 - \alpha},\, 1\Bigr\}
   $$
   이다.
2. (서로 독립인 사건들의 손실) $N$이 자연수이고 $0 \le p \le 1$이며 $A_1, \dots, A_N$이 서로 독립인 사건이고 모든 $i$에서 $P(A_i) = p$라 하자. $S = \chi_{A_1} + \cdots + \chi_{A_N}$으로 두면, $\operatorname{VaR}_\alpha(S) = 0$인 것은 정확히 $\alpha \le (1 - p)^N$일 때이고 그렇지 않으면 $\operatorname{VaR}_\alpha(S) \ge 1$이다. 따라서
   $$
   \operatorname{VaR}_\alpha(S) > \sum_{i=1}^{N} \operatorname{VaR}_\alpha(\chi_{A_i})
   $$
   인 것은 정확히 $(1 - p)^N < \alpha \le 1 - p$일 때이다.
3. (수로 견주기) (2)에서 $N = 2$, $p = \frac{1}{25}$이고 $\alpha = \frac{19}{20}$이면 다음과 같다.

   | 손실 | 평균 | $\operatorname{VaR}_\alpha$ | $\operatorname{ES}_\alpha$ |
   |---|---|---|---|
   | $\chi_{A_1}$ | $\frac{1}{25}$ | $0$ | $\frac{4}{5}$ |
   | $2\chi_{A_1}$ | $\frac{2}{25}$ | $0$ | $\frac{8}{5}$ |
   | $\chi_{A_1} + \chi_{A_2}$ | $\frac{2}{25}$ | $1$ | $\frac{129}{125}$ |

4. (초과복제 비용) $d$가 자연수이고 $(S_0, D)$가 상태가 $n$개, 자산이 $d$개인 [[one-period-market|한 시기의 유한 시장]]이며 차익거래가 없다고 하자. $D\eta = \mathbf{1}_n$인 포트폴리오 $\eta \in \mathbb{R}^d$가 있으면 $s = \langle S_0, \eta \rangle$는 양수이다. [[superhedging-duality|초과복제의 쌍대성]]의 초과복제 비용 $u$에 대하여, $L$에서의 값이
   $$
   \varrho(L) = \frac{u(L)}{s}
   $$
   인 함수 $\varrho : \mathbb{R}^n \to \mathbb{R}$는 정합 위험측도이다.
:::

:::english
Let $n$ be a natural number, $m \in \operatorname{Mix}_n$ and $0 < \alpha < 1$. Losses are as in the item on coherent risk measures; the probability $P$ of the discrete probability space $(\{1, \dots, n\}, m)$ and $\operatorname{VaR}_\alpha$ are those of the item on value at risk, and $\operatorname{ES}_\alpha$ is that of the item on expected shortfall. The indicator random variable $\chi_A$ of an event $A \subseteq \{1, \dots, n\}$ is also regarded as the loss whose $k$-th value is its value in state $k$. Mutual independence of events is as in its own item. The following hold.

1. (A loss from one event) Let $A$ be an event and $b > 0$ a real number. If $P(A) \le 1 - \alpha$, then $\operatorname{VaR}_\alpha(b\chi_A) = 0$; if $P(A) > 1 - \alpha$, then $\operatorname{VaR}_\alpha(b\chi_A) = b$. Moreover
   $$
   \operatorname{ES}_\alpha(b\chi_A) = b\min\Bigl\{\frac{P(A)}{1 - \alpha},\, 1\Bigr\} .
   $$
2. (Losses from mutually independent events) Let $N$ be a natural number, $0 \le p \le 1$, and let $A_1, \dots, A_N$ be mutually independent events with $P(A_i) = p$ for all $i$. Put $S = \chi_{A_1} + \cdots + \chi_{A_N}$. Then $\operatorname{VaR}_\alpha(S) = 0$ if and only if $\alpha \le (1 - p)^N$, and otherwise $\operatorname{VaR}_\alpha(S) \ge 1$. Hence
   $$
   \operatorname{VaR}_\alpha(S) > \sum_{i=1}^{N} \operatorname{VaR}_\alpha(\chi_{A_i})
   $$
   if and only if $(1 - p)^N < \alpha \le 1 - p$.
3. (A numerical comparison) If $N = 2$, $p = \frac{1}{25}$ and $\alpha = \frac{19}{20}$ in (2), then the following values hold.

   | Loss | Mean | $\operatorname{VaR}_\alpha$ | $\operatorname{ES}_\alpha$ |
   |---|---|---|---|
   | $\chi_{A_1}$ | $\frac{1}{25}$ | $0$ | $\frac{4}{5}$ |
   | $2\chi_{A_1}$ | $\frac{2}{25}$ | $0$ | $\frac{8}{5}$ |
   | $\chi_{A_1} + \chi_{A_2}$ | $\frac{2}{25}$ | $1$ | $\frac{129}{125}$ |

4. (Superhedging costs) Let $d$ be a natural number and let $(S_0, D)$ be a one-period finite market with $n$ states and $d$ assets and without arbitrage. If there is a portfolio $\eta \in \mathbb{R}^d$ with $D\eta = \mathbf{1}_n$, then $s = \langle S_0, \eta \rangle$ is positive. For the superhedging cost $u$ of the item on superhedging duality, the function $\varrho : \mathbb{R}^n \to \mathbb{R}$ whose value at $L$ is
   $$
   \varrho(L) = \frac{u(L)}{s}
   $$
   is a coherent risk measure.
:::

## 직관

(1)은 일어나거나 일어나지 않거나 둘 중 하나인 손실입니다. 최대예상손실은 확률 $P(A)$가 $1 - \alpha$를 넘는 순간 $0$에서 $b$로 뜁니다. 기대부족액은 $P(A)$가 커짐에 따라 비례해서 커지다가 $b$에서 멈춥니다. 뛰는 것과 천천히 오르는 것의 차이입니다.

(2)에서는 이 뜀이 문제를 만듭니다. $0 < p < 1$이고 꺼질 확률이 $p$인 전구를 여러 개 달면, 하나하나가 꺼질 확률은 그대로여도 어느 하나라도 꺼질 확률 $1 - (1 - p)^N$은 전구의 수 $N$과 함께 커집니다. 전구 하나가 사건 하나에 해당합니다. 사건 하나의 확률은 $1 - \alpha$ 이하인데 어느 하나라도 일어날 확률은 $1 - \alpha$를 넘는 수준에서, 따로 잰 값은 모두 $0$이고 합의 값은 $1$ 이상입니다.

(3)의 표에서 둘째 줄과 셋째 줄은 평균이 같습니다. 두 배의 손실을 사건 하나에 몰아 둔 것과 서로 독립인 두 사건에 나눈 것입니다. 최대예상손실은 나눈 쪽이 크고, 기대부족액은 나눈 쪽이 작습니다. 어느 쪽 순서로 견주는 것이 옳은지는 이 표가 정해 주지 않습니다. 표가 보이는 것은 두 방법이 서로 다른 순서를 줄 수 있다는 것뿐입니다.

(4)는 둘째 단원의 [[superhedging-duality|초과복제]]를 다시 읽은 것입니다. 모든 상태에서 손실 $L$ 이상을 받게 해 주는 포트폴리오의 가장 작은 비용을, 모든 상태에서 $1$을 주는 포트폴리오의 비용을 단위로 하여 잰 수가 네 조건을 모두 만족합니다. 여기에는 상태의 확률이 쓰이지 않습니다.

## 증명

:::idea
(1)과 (2)의 최대예상손실은 손실이 $0$일 확률을 $\alpha$와 견주면 나옵니다. (4)는 초과복제 비용의 성질 네 가지를 정합 위험측도의 네 조건과 하나씩 맞춘 것입니다.
:::

:::hint
$S = 0$인 것은 어느 사건도 일어나지 않는다는 뜻입니다. 여사건들도 서로 독립입니다.
:::

:::proof
**(1)의 증명.** $b\chi_A$의 값은 $0$이거나 $b$이고, $P(b\chi_A \le 0) = 1 - P(A)$, $P(b\chi_A < 0) = 0$이다. $P(A) \le 1 - \alpha$이면 $0 < \alpha \le P(b\chi_A \le 0)$이므로 [[value-at-risk|최대예상손실]]의 (1)에 의해 값은 $0$이다. $P(A) > 1 - \alpha$이면 $P(b\chi_A < b) = 1 - P(A) < \alpha \le 1 = P(b\chi_A \le b)$이므로 값은 $b$이다.

$v = \operatorname{VaR}_\alpha(b\chi_A)$로 두자. $P(A) \le 1 - \alpha$이면 $v = 0$이므로 [[expected-shortfall|기대부족액]]의 (3)에 의해 $\operatorname{ES}_\alpha(b\chi_A) = \frac{b\,P(A)}{1 - \alpha}$이다. $P(A) > 1 - \alpha$이면 $v = b$이고, 기대부족액의 (2)에 의해 $b \le \operatorname{ES}_\alpha(b\chi_A) \le b$이다. 두 경우를 한 식으로 적은 것이 (1)의 식이다.

**(2)의 증명.** $S$의 값은 $0$ 이상인 정수이고 $S = 0$인 것은 어느 $A_i$도 일어나지 않을 때이다. 여러 사건의 독립의 (4)에 의해, 여사건들의 교집합의 확률은 $P(S \le 0) = (1 - p)^N$이다. $P(S < 0) = 0 < \alpha$이므로, 최대예상손실의 (1)에 의해 $\operatorname{VaR}_\alpha(S) = 0$인 것은 정확히 $\alpha \le (1 - p)^N$일 때이다. 최대예상손실은 $S$의 값 가운데 하나이므로 $0$이 아니면 $1$ 이상이다.

(1)에 의해 $\alpha \le 1 - p$이면 모든 $\operatorname{VaR}_\alpha(\chi_{A_i})$가 $0$이고, $\alpha > 1 - p$이면 모두 $1$이다. 앞의 경우 적은 부등식은 $\operatorname{VaR}_\alpha(S) > 0$, 곧 $(1 - p)^N < \alpha$와 같은 말이다. 뒤의 경우 오른쪽은 $N$이고, 모든 상태에서 $S \le N$이므로 $P(S \le N) = 1$이고 최대예상손실의 (2)에 의해 $\operatorname{VaR}_\alpha(S) \le N$이어서 부등식은 성립하지 않는다.

**(3)의 증명.** $1 - \alpha = \frac{1}{20}$이고 $p = \frac{1}{25} \le \frac{1}{20}$이므로 처음 두 줄의 최대예상손실과 기대부족액은 (1)에서 나온다. 곧 $20 \cdot \frac{1}{25} = \frac{4}{5}$와 그 두 배이다. 평균은 지시확률변수의 기댓값과 기댓값의 선형성에서 나온다.

셋째 줄을 보자. $S = \chi_{A_1} + \chi_{A_2}$라 하면 $P(S = 0) = \left(\frac{24}{25}\right)^2 = \frac{576}{625}$이고 $P(S = 2) = P(A_1 \cap A_2) = \frac{1}{625}$이므로 $P(S = 1) = \frac{48}{625}$이다. $\frac{576}{625} < \frac{19}{20} \le \frac{624}{625}$이므로 $\operatorname{VaR}_\alpha(S) = 1$이다. 기대부족액의 (3)에 의해
$$
\begin{aligned}
&\operatorname{ES}_\alpha(S) \\
&= 20\Bigl(\frac{2}{625} + \frac{624}{625} - \frac{19}{20}\Bigr) \\
&= \frac{20 \cdot 626}{625} - 19 \\
&= \frac{129}{125}
\end{aligned}
$$
이다.

**(4)의 증명.** $D\eta = \mathbf{1}_n > 0$이고 차익거래가 없으므로 [[superhedging-duality|초과복제의 쌍대성]]의 가정이 포트폴리오 $\eta$로 성립한다. 그 항목의 (4)의 (iii)과 (iv)에 의해
$$
\begin{aligned}
u(\mathbf{1}_n) &= u(0 + D\eta) \\
&= u(0) + \langle S_0, \eta \rangle = s
\end{aligned}
$$
이고, (v)에 의해 $u(\mathbf{1}_n) > 0$이므로 $s > 0$이다.

네 조건을 확인하자. 단조는 (i)이고 준가법은 (ii)이며 양의 동차는 (iii)이다. 모두 양수 $s$로 나누어도 유지된다. 실수 $c$에 대하여 (iv)를 $c\eta$에 쓰면
$$
\begin{aligned}
u(L + c\mathbf{1}_n) &= u(L + D(c\eta)) \\
&= u(L) + cs
\end{aligned}
$$
이므로 $\varrho(L + c\mathbf{1}_n) = \varrho(L) + c$이다.
:::

## 예시와 반례

:::example[상태 넷으로 적은 두 사건]
(3)의 확률공간을 하나 만들어 봅시다. $n = 4$이고 $m = \left(\frac{1}{625}, \frac{24}{625}, \frac{24}{625}, \frac{576}{625}\right)$, $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$이라 합시다. $P(A_1) = P(A_2) = \frac{25}{625} = \frac{1}{25}$이고 $P(A_1 \cap A_2) = \frac{1}{625}$이므로 두 사건은 독립입니다. $S = (2, 1, 1, 0)$입니다.

[[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (2)로 셋째 줄을 다시 구해 봅시다. $q_1 = 20 \cdot \frac{1}{625} = \frac{4}{125}$를 상태 $1$에 두고 나머지 $\frac{121}{125}$를 상태 $2$와 $3$에 똑같이 나누면 $\mathbb{E}_q(S) = \frac{8}{125} + \frac{121}{125} = \frac{129}{125}$입니다.
:::

:::example[두 갈래의 시장]
상태가 둘이고 자산이 둘인 시장에서 $S_0 = (1, 1)$, $D = \begin{pmatrix} 1 & 2 \\ 1 & \frac{1}{2} \end{pmatrix}$라 합시다. 첫째 자산은 어느 상태에서도 $1$을 주므로 $\eta = e_1$이고 $s = 1$입니다. $D^T\psi = S_0$은 $\psi_1 + \psi_2 = 1$, $2\psi_1 + \frac{1}{2}\psi_2 = 1$이고 그 해는 $\psi = \left(\frac{1}{3}, \frac{2}{3}\right)$ 하나입니다. 성분이 모두 양수이므로 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 차익거래가 없고, 초과복제의 쌍대성의 (1)에 의해 $\varrho(L) = \frac{1}{3}L_1 + \frac{2}{3}L_2$입니다. 이 시장에서는 위험측도가 기댓값 하나가 됩니다.
:::

:::counterexample[독립을 빼면 (2)의 식이 달라진다]
$A_1 = A_2 = A$이고 $P(A) = \frac{1}{25}$이면 $S = 2\chi_A$입니다. $P(S \le 0) = \frac{24}{25}$이지 $\left(\frac{24}{25}\right)^2$이 아닙니다. $\alpha = \frac{19}{20}$에서 $\operatorname{VaR}_\alpha(S) = 0$이므로 (2)의 부등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $p = \frac{1}{2}$이고 $N = 3$이면 준가법이 깨지는 수준의 범위는 어디인가요?]
$\left(\frac{1}{2}\right)^3 < \alpha \le \frac{1}{2}$, 곧 $\frac{1}{8} < \alpha \le \frac{1}{2}$입니다. $N = 1$이면 $(1 - p)^1 < \alpha \le 1 - p$인 $\alpha$가 없으므로 깨지지 않습니다. 손실이 하나이면 합이 그 손실 자신이기 때문입니다.
:::

:::check[(1)에서 $P(A) = 1 - \alpha$이면 두 값은 각각 얼마인가요?]
$P(A) \le 1 - \alpha$이므로 $\operatorname{VaR}_\alpha(b\chi_A) = 0$이고, $\frac{P(A)}{1 - \alpha} = 1$이므로 $\operatorname{ES}_\alpha(b\chi_A) = b$입니다. 최대예상손실은 $0$인데 기대부족액은 일어날 수 있는 가장 큰 손실입니다.
:::
