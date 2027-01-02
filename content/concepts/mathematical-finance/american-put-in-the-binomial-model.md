---
title: 이항 모형의 미국형 풋
title_en: The American Put in the Binomial Model
aliases: [미국형 풋, 행사 경계, American put, exercise boundary]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G40"]
level: undergrad
summary: 이항 모형에서 미국형 풋의 가격을 지금의 주식 가격의 함수로 거꾸로 셈한다. 이 함수가 볼록이고 단조감소이며 남은 시기가 많을수록 작지 않다는 것을 보이고, 이자가 있으면 시기마다 행사 경계가 하나 있어 가격이 그 이하일 때 행사하는 것이 최적임을 증명한다.
requires: [american-option-price, early-exercise, binomial-model, pricing-in-the-binomial-model, snell-envelope, optimal-stopping-in-finite-time, finite-martingale, conditional-expectation-as-a-function, convex-function, continuous-function, composition-of-continuous-functions, continuity-of-sum-and-product, derivative-and-monotonicity, least-upper-bound-property, upper-bound-and-supremum, interval, mathematical-induction, absolute-value]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Example 14 (p.26)"
    checked: original
    note: "출처는 세 시기의 이항 모형에서 미국형 풋의 가격을 거꾸로 셈해 표로 적고, 어떤 마디에서 일찍 행사하는 것이 최적임을 본다. 이 항목은 일반의 시기에서 가격 함수의 모양과 행사 경계를 증명한다. 출처의 수는 쓰지 않는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 3.2.3, 식 (3.13), Example 3.2.4 (p.56–57)"
    checked: original
    note: "출처도 이항 모형에서 미국형 옵션의 값을 거꾸로 셈하는 식을 쓰고 두 시기의 풋을 계산한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/AmericanPutPremium.lean, americanPutPrice_eq_intrinsic_of_deep_in_the_money (166행)"
    checked: original
    note: "주식의 가격이 충분히 낮으면 미국형 풋의 가격이 바로 행사한 보수와 같다는 것을 진술한다. (4)는 그런 가격 전체가 (0, b_t] 꼴의 구간임을 보인다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, Section 4.3 의 미국형 풋 (p.15)"
    checked: original
    note: "세 시기의 미국형 풋의 가격을 같은 꼴의 거꾸로 셈하는 식으로 계산한다. 바로 행사할 때의 보수를 K − S 로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[binomial-model|이항 모형]]의 $N$(시기의 수), $S_0 > 0$(처음 가격), $0 < d < u$(내리고 오르는 비율), $R$(한 시기의 이자를 붙인 비율)이 $d < R < u$를 만족한다고 하자. 그러면 차익거래가 없고 완비이다. $S_t$는 시각 $t$의 주식 가격, $\hat p = \frac{R - d}{u - d}$이다. 미국형 청구권의 가격 $\Pi_t$와 $\tau_0$은 [[american-option-price|미국형 옵션의 가격]]의 것이다. $K > 0$이고 $a^+ = \max\{a, 0\}$이다.

**풋의 가격 함수.** 함수 $v_0, \dots, v_N : (0, \infty) \to \mathbb{R}$를 $v_N(s) = (K - s)^+$와, $t = N - 1, \dots, 0$의 차례로
$$
\begin{aligned}
k_t(s) &= \frac{\hat p\,v_{t+1}(us) + (1 - \hat p)\,v_{t+1}(ds)}{R}, \\
v_t(s) &= \max\{K - s,\ k_t(s)\}
\end{aligned}
$$
로 정한다. $K - s$는 바로 행사할 때의 보수이고 $k_t(s)$는 기다리는 값이다.

다음이 성립한다.

1. (가격) 미국형 풋 $Y_t = (K - S_t)^+$의 가격은 $0 \le t \le N$에서 $\Pi_t = v_t(S_t)$이다.
2. (가격 함수의 모양) $v_t$는 볼록이고 연속이며 단조감소이고 값이 $0$ 이상이다. $s$에서의 값이 $v_t(s) + s$인 함수는 단조증가이다. 따라서 $0 < s \le s'$이면
   $$
   0 \le v_t(s) - v_t(s') \le s' - s
   $$
   이다.
3. (남은 시기) $0 \le t < N$이면 모든 $s > 0$에서 $v_t(s) \ge v_{t+1}(s)$이다.
4. (**행사 경계**) $R \ge 1$이라 하자. $0 \le t \le N$마다 $0 < b_t \le K$인 실수 $b_t$가 정확히 하나 있어
   $$
   \begin{aligned}
   &\{s > 0 : v_t(s) = K - s\} \\
   &\quad = (0, b_t]
   \end{aligned}
   $$
   이다. 또 $b_0 \le b_1 \le \dots \le b_N = K$이고, $0 \le t < N$이면 $b_{t+1}/u \le b_t$이다. $t < N$일 때, $S_t \le b_t$이면 시각 $t$에 바로 행사한 보수가 가격과 같다. $S_t > b_t$이면 기다리는 값 $k_t(S_t)$가 가격과 같고, 여기에 더해 $S_t < K$이면 바로 행사한 보수는 가격보다 작다.
5. (이자가 없을 때) $R = 1$이면 모든 $t$에서 미국형 풋의 가격은 유럽형 풋의 가격과 같다.
:::

:::english
In the binomial model let $N$ (the number of periods), $S_0 > 0$ (the initial price), $0 < d < u$ (the down and up ratios), and $R$ (the one-period gross interest ratio) satisfy $d < R < u$. Then the model has no arbitrage and is complete. $S_t$ is the stock price at time $t$, and $\hat p = \frac{R - d}{u - d}$. The price $\Pi_t$ of an American claim and $\tau_0$ are as in the entry on the price of an American option. Let $K > 0$ and $a^+ = \max\{a, 0\}$.

**The price functions of the put.** Define functions $v_0, \dots, v_N : (0, \infty) \to \mathbb{R}$ by $v_N(s) = (K - s)^+$ and, for $t = N - 1, \dots, 0$ in this order,
$$
\begin{aligned}
k_t(s) &= \frac{\hat p\,v_{t+1}(us) + (1 - \hat p)\,v_{t+1}(ds)}{R}, \\
v_t(s) &= \max\{K - s,\ k_t(s)\}.
\end{aligned}
$$
$K - s$ is the payoff of exercising at once, and $k_t(s)$ is the value of waiting.

The following hold.

1. (Price) The price of the American put $Y_t = (K - S_t)^+$ is $\Pi_t = v_t(S_t)$ for $0 \le t \le N$.
2. (Shape of the price functions) $v_t$ is convex, continuous, decreasing, and nonnegative. The function whose value at $s$ is $v_t(s) + s$ is increasing. Hence if $0 < s \le s'$, then
   $$
   0 \le v_t(s) - v_t(s') \le s' - s.
   $$
3. (Remaining periods) If $0 \le t < N$, then $v_t(s) \ge v_{t+1}(s)$ for all $s > 0$.
4. (**The exercise boundary**) Let $R \ge 1$. For each $t$ with $0 \le t \le N$ there is exactly one real number $b_t$ with $0 < b_t \le K$ such that
   $$
   \begin{aligned}
   &\{s > 0 : v_t(s) = K - s\} \\
   &\quad = (0, b_t].
   \end{aligned}
   $$
   Moreover $b_0 \le b_1 \le \dots \le b_N = K$, and $b_{t+1}/u \le b_t$ for $0 \le t < N$. Let $t < N$. If $S_t \le b_t$, the payoff of exercising at time $t$ equals the price. If $S_t > b_t$, the value of waiting $k_t(S_t)$ equals the price, and if moreover $S_t < K$, the payoff of exercising at once is less than the price.
5. (Without interest) If $R = 1$, the price of the American put equals the price of the European put at every $t$.
:::

## 직관

이자가 있는 경우($R > 1$)를 떠올립시다. 각 마디에서 비교하는 것은 두 수뿐입니다. 지금 행사해 $K - s$를 받거나, 한 시기를 더 기다리는 값 $k_t(s)$를 갖습니다. 주식의 가격이 아주 낮으면 앞으로 더 내려가도 얻을 것이 거의 없고, $K$를 빨리 받아 이자를 붙이는 편이 낫습니다. 가격이 높으면 지금 행사해 얻는 것이 작거나 음수이므로 기다립니다. 두 구역이 경계 하나로 나뉜다는 것이 (4)입니다.

경계가 하나뿐인 까닭은 (2)에 있습니다. $v_t(s) + s$가 단조증가이므로 이 함수가 최솟값 $K$에 머무는 곳은 왼쪽 끝의 한 구간입니다. $s$가 $1$만큼 오를 때 풋의 가격은 많아야 $1$만큼 내려간다고 읽어도 됩니다.

만기가 가까워지면 경계는 내려가지 않습니다. 기다릴 시기가 적을수록 기다리는 값이 크지 않아서, 같은 가격에서 행사하는 쪽으로 기울기 때문입니다.

## 증명

:::idea
모든 성질을 $v_N$에서 시작해 거꾸로 가는 귀납법으로 보입니다. 열쇠는 $\hat pu + (1 - \hat p)d = R$입니다.
:::

:::hint
$v_t(s) + s = \max\{K,\ k_t(s) + s\}$이고, $s = \frac{\hat p\,us + (1 - \hat p)\,ds}{R}$입니다.
:::

:::hint
(4)에서는 $us \le b_{t+1}$일 때 기다리는 값이 얼마인지 계산해 보세요.
:::

:::proof
$\hat p$의 정의에서 $\hat pu + (1 - \hat p)d = R$이고 $0 < \hat p < 1$이다. 귀납법은 모두 $t = N$에서 시작해 $t + 1$에서 $t$로 내려간다.

**2의 증명.** $v_N$은 아핀 함수 $K - s$와 $0$의 최댓값이므로 볼록이고 연속이며 단조감소이고 $0$ 이상이다. $v_N(s) + s = \max\{K, s\}$는 단조증가이다. $v_{t+1}$이 이 성질들을 갖는다고 하자. $s$에서의 값이 $v_{t+1}(us)$, $v_{t+1}(ds)$인 함수도 볼록이고 연속이며 단조감소이고 $0$ 이상이므로, 음이 아닌 계수로 더한 $k_t$도 그렇다([[convex-function|볼록함수]]의 (2)). $v_t$는 $K - s$와 $k_t(s)$의 최댓값이므로 볼록이고 연속이며 단조감소이고, $v_t \ge k_t \ge 0$이다. 또
$$
\begin{aligned}
&v_t(s) + s = \max\{K,\ k_t(s) + s\}, \\
&k_t(s) + s = \frac1R\Bigl(\hat p\bigl(v_{t+1}(us) + us\bigr) \\
&\qquad\quad + (1 - \hat p)\bigl(v_{t+1}(ds) + ds\bigr)\Bigr)
\end{aligned}
$$
이고 둘째 식은 단조증가인 함수를 양의 계수로 더한 것이므로 $v_t(s) + s$는 단조증가이다. 마지막 부등식은 두 단조성을 옮겨 적은 것이다.

**1의 증명.** $t < N$이면 $v_t \ge 0$이므로 $v_t(s) = \max\{(K - s)^+, k_t(s)\}$이다. 이 모형의 하나뿐인 위험중립 확률을 $q$라 하자. $(\Omega, q)$ 위에서 $Y_t/R^t$의 [[snell-envelope|스넬 포락]]을 $U_0, \dots, U_N$이라 하고 $R^tU_t = v_t(S_t)$를 보인다. $t = N$이면 맞다. $t + 1$에서 맞다고 하자. 시각 $t$까지의 역사가 주어졌을 때 다음 가격은 확률 $\hat p$로 $uS_t$, 확률 $1 - \hat p$로 $dS_t$이므로([[binomial-model|이항 모형]]의 (3))
$$
\begin{aligned}
&R^t\,\mathbb{E}_q(U_{t+1} \mid Z_{\le t}) \\
&\quad = \frac1R\,\mathbb{E}_q\bigl(v_{t+1}(S_{t+1}) \mid Z_{\le t}\bigr) \\
&\quad = k_t(S_t)
\end{aligned}
$$
이다. 따라서 $R^tU_t = \max\{(K - S_t)^+, k_t(S_t)\} = v_t(S_t)$이다. 현금의 시각 $t$의 가격이 $R^t$이므로 $\Pi_t = R^tU_t$이다.

**3의 증명.** $t = N - 1$이면 $v_{N-1}(s) \ge K - s$이고 $v_{N-1}(s) \ge 0$이므로 $v_{N-1} \ge v_N$이다. $t < N - 1$이고 $v_{t+1} \ge v_{t+2}$이면 $k_t \ge k_{t+1}$이므로 $v_t \ge v_{t+1}$이다.

**4의 증명.** $D_t = \{s > 0 : v_t(s) = K - s\}$로 두자. $t < N$이면 정의에서, $t = N$이면 $(K - s)^+ \ge K - s$에서, 모든 $s$에서 $v_t(s) + s \ge K$이다. 그래서 $D_t$는 단조증가인 연속함수 $v_t(s) + s$의 값이 $K$ 이하인 곳이다. 따라서 $s \in D_t$이고 $0 < s' < s$이면 $s' \in D_t$이다. 또 $v_t \ge 0$이므로 $s \in D_t$이면 $s \le K$이다.

$D_t$가 공집합이 아님을 보인다. $D_N = (0, K]$이므로 $b_N = K$이다. $t < N$이고 $D_{t+1} = (0, b_{t+1}]$, $b_{t+1} > 0$이라 하자. $0 < s \le b_{t+1}/u$이면 $us$와 $ds$가 모두 $D_{t+1}$에 들므로
$$
\begin{aligned}
k_t(s) &= \frac{\hat p(K - us) + (1 - \hat p)(K - ds)}{R} \\
&= \frac KR - s \le K - s
\end{aligned}
$$
이다. 그래서 $s \in D_t$이다. $D_t$는 공집합이 아니고 위로 유계이므로 [[least-upper-bound-property|상한]] $b_t$가 있고, $b_{t+1}/u \le b_t \le K$이다. $0 < s' < b_t$이면 $s'$보다 큰 $D_t$의 원소가 있으므로 $s' \in D_t$이다. $v_t(s) + s$가 연속이므로 $b_t$에서의 값도 $K$이고 $b_t \in D_t$이다. 따라서 $D_t = (0, b_t]$이고 이런 $b_t$는 하나뿐이다.

$t < N$이고 $s \in D_t$이면 (3)에 의해 $K - s = v_t(s) \ge v_{t+1}(s) \ge K - s$이므로 $s \in D_{t+1}$이다. 따라서 $b_t \le b_{t+1}$이다.

$t < N$이고 $S_t \le b_t$이면 $S_t \le K$이므로 $(K - S_t)^+ = K - S_t = v_t(S_t)$이다. $S_t > b_t$이면 $v_t(S_t) \ne K - S_t$이므로 $v_t(S_t) = k_t(S_t) > K - S_t$이고, $S_t < K$일 때 오른쪽은 바로 행사한 보수이다.

**5의 증명.** $R = 1$이면 현금의 가격이 모든 시각에 $1$이므로 [[early-exercise|조기 행사]]의 (3)이다.
:::

## 예시와 반례

:::example[세 시기의 풋을 거꾸로 셈하기]
$N = 3$, $S_0 = 8$, $u = 2$, $d = \tfrac12$, $R = \tfrac54$, $K = 10$이면 $\hat p = \tfrac12$입니다. 유럽형은 [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (2)로 셈한 것입니다. 표에서 굵은 수는 바로 행사한 보수가 가격과 같고 기다리는 값보다 큰 마디입니다.

| 시각 | 주식의 가격 | 미국형 | 유럽형 |
|---|---|---|---|
| $3$ | $64$ / $16$ / $4$ / $1$ | $0$ / $0$ / $6$ / $9$ | $0$ / $0$ / $6$ / $9$ |
| $2$ | $32$ / $8$ / $2$ | $0$ / $\tfrac{12}{5}$ / **8** | $0$ / $\tfrac{12}{5}$ / $6$ |
| $1$ | $16$ / $4$ | $\tfrac{24}{25}$ / **6** | $\tfrac{24}{25}$ / $\tfrac{84}{25}$ |
| $0$ | $8$ | $\tfrac{348}{125}$ | $\tfrac{216}{125}$ |

가격이 $4$인 시각 $1$에서 기다리는 값은 $\tfrac45 \cdot \tfrac12\bigl(\tfrac{12}{5} + 8\bigr) = \tfrac{104}{25} < 6$입니다.
:::

:::example[위의 모형의 행사 경계]
같은 모형에서 $b_3 = 10$입니다. $5 \le s \le 20$이면 $k_2(s) = \tfrac25\bigl(10 - \tfrac s2\bigr) = 4 - \tfrac s5$이고, $4 - \tfrac s5 = 10 - s$를 풀면 $b_2 = \tfrac{15}{2}$입니다. 같은 방법으로 $b_1 = b_0 = \tfrac{55}{8}$을 얻습니다. 경계는 늘어나지만 이웃한 두 시각에서 같을 수도 있습니다. 시각 $2$의 마디 $8$은 경계보다 높고 $2$는 낮으며, 시각 $1$의 마디 $4$도 낮아서 앞의 표와 맞습니다.
:::

:::counterexample[이자가 음수일 때의 행사 경계]
(4)의 $R \ge 1$은 뺄 수 없습니다. $N = 1$이고 $R < 1$이면 $(K - x)^+ \ge K - x$에서 $k_0(s) \ge \frac{K}{R} - s > K - s$입니다($\hat pu + (1 - \hat p)d = R$을 썼습니다). 그래서 $v_0(s) = K - s$인 $s$가 하나도 없고, $b_0$을 정할 수 없습니다. $R = 1$이면 $b_0 = K/u$가 있지만, $s \le b_0$에서 기다리는 값도 $K - s$입니다. 경계 아래에서 일찍 행사해도 손해가 없을 뿐 더 얻는 것은 없습니다.
:::

## 확인 질문

:::check[가격 함수의 어느 마디에서 미국형과 유럽형이 처음으로 달라지는가?]
거꾸로 셈할 때 바로 행사한 보수가 기다리는 값보다 큰 마디가 처음 나오는 곳입니다. 위의 표에서는 시각 $2$의 가격 $2$입니다. 그 앞의 마디 가운데 이 마디로 이어질 수 있는 곳은 모두 미국형이 더 큽니다.
:::

:::check[주식의 가격이 1만큼 오르면 미국형 풋의 가격은 얼마까지 내려갈 수 있는가?]
많아야 $1$입니다. (2)의 부등식에서 $s' = s + 1$로 두면 됩니다. 두 가격이 모두 경계 이하이면 정확히 $1$만큼 내려갑니다.
:::
