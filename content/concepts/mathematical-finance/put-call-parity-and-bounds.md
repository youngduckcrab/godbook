---
title: 풋–콜 패리티와 가격의 범위
title_en: Put–Call Parity and Price Bounds
aliases: [풋콜 패리티, 콜옵션, 풋옵션, 유럽형 옵션, 행사가격, put-call parity, call option, put option, European option, strike price]
kind: theorem
field: mathematical-finance
msc: ["91G20", "26A51"]
level: undergrad
summary: 콜옵션과 풋옵션의 보수를 정하고, 보수가 일정한 채권과 주식과 옵션들이 거래되는 한 시기의 유한 시장에 차익거래가 없을 때 가격이 지켜야 할 관계를 구한다. 행사가격이 같은 콜과 풋의 가격 차이는 주식의 가격에서 할인한 행사가격을 뺀 것이고, 콜의 가격은 행사가격이 커지면 늘지 않으며 행사가격에 대해 볼록하다. 상태의 확률도 주식의 모형도 쓰지 않는다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, finite-set, convex-function, standard-basis, standard-inner-product, componentwise-order-on-rn, matrix-game, one-period-market]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, 4 Introduction to Options, Definition 2, p.11; 4.1 절의 Put-Call Parity, 식 (7), pp.11–12; 식 (9), p.12"
    checked: original
    note: "출처의 (7)이 (1)이다. 출처는 배당이 없는 주식의 유럽형 옵션에 대해 거래 전략의 현금흐름을 적어 증명한다. 이 항목은 한 시기의 유한 시장에서 보수벡터의 등식으로 증명한다. 출처는 할인 인자 d(t, T) 로 할인하고 이 항목은 채권의 보수 R 로 나눈다. 식 (9)는 (7)에서 얻는 콜 가격의 아래쪽 한계로, (2)의 콜의 아래쪽 한계에 해당한다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "2.8 Factors that affect Call and Put Prices, p.31; 2.9절의 Theorem 2.9.1, 2.9.2, p.32; 2.10절의 Theorem 2.10.1, p.33; 2.12 Examples of arbitrage, Example 2.12.1, 2.12.2, p.34; 2.13절의 Example 2.13.4, p.38; 2.14 Exercises, Exercise 2.6, pp.40–41"
    checked: original
    note: "출처의 Theorem 2.9.1 과 2.9.2 가 (2)의 위쪽과 아래쪽 한계이고 Theorem 2.10.1 이 (1)이다. Example 2.12.1 은 (3)의 왼쪽 부등식이 어긋날 때의 차익거래이고, Exercise 2.6 은 (4)를 콜에 대해 (a)와 (b)로, 풋에 대해 (c)로 묻는다. 2.8절은 행사가격이 커지면 콜의 가격은 커지지 않고 풋의 가격은 작아지지 않는다고 적는다. Example 2.13.4 는 이자율이 0 이고 행사가격이 주식의 지금 가격일 때 콜과 풋의 가격의 차가 0 이라는 것을 쓴다. 확인 질문 '행사가격이 같은 콜과 풋의 가격이 같은 것은 언제입니까?'의 한 경우이다. '콜과 풋의 가격 차이가 어긋난 시장'은 Example 2.12.2 와 같은 발상이고 수가 다르다. 출처는 연속복리의 이자율로 할인한다. 이 항목은 한 시기의 유한 시장에서 모두 보수의 부등식으로 증명한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/NoArbitrageDerivations.lean, putCall_parity_from_no_arbitrage (92–98줄); MathFinLib/Pricing/ConvexPricingFunctional.lean, callPrice_finiteState_convexOn_K (82–85줄)"
    checked: original
    note: "출처는 상태가 유한 개인 시장에서 가격을 상태가격으로 매긴 합으로 두고, 풋–콜 패리티와 콜 가격이 행사가격의 볼록함수라는 것을 증명한다. (1)과 콜에 관한 (4)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
실수 $x$에 대하여 $x^+ = \max\{x, 0\}$으로 쓴다. 실수 $K$와 $Y \in \mathbb{R}^m$에 대하여 $(Y - K)^+$와 $(K - Y)^+$는 $j$번째 성분이 각각 $(Y_j - K)^+$와 $(K - Y_j)^+$인 $\mathbb{R}^m$의 벡터이다. 벡터의 순서는 [[componentwise-order-on-rn|성분별 순서]]이고 $\mathbf{1}_m$은 모든 성분이 $1$인 벡터([[matrix-game|행렬 게임과 혼합 전략]])이다.

**옵션.** $Y \in \mathbb{R}^m$이 상태마다의 주식의 보수이고 $K \ge 0$이 실수일 때, 보수가 $(Y - K)^+$인 자산을 이 주식의 행사가격 $K$인 **콜옵션**(call option) 또는 콜, 보수가 $(K - Y)^+$인 자산을 행사가격 $K$인 **풋옵션**(put option) 또는 풋이라 한다. $K$를 **행사가격**(strike price)이라 한다.

**시장.** $(S, D)$가 상태가 $m$개인 [[one-period-market|한 시기의 유한 시장]]이고 차익거래가 없다고 하자. 그 자산 가운데 다음이 있다고 한다.

- 가격이 $1$이고 모든 상태에서 보수가 $R$인 자산(**채권**). 여기서 $R > 0$은 실수이다.
- 가격이 $s$이고 보수가 $Y \ge 0$인 자산(**주식**).
- 공집합이 아닌 유한집합 $\mathcal{K}$의 원소인 실수 $K \ge 0$마다, 행사가격이 $K$이고 가격이 $c(K)$인 콜과 가격이 $p(K)$인 풋.

다음이 성립한다. $K, K', K_1, K_2, K_3$은 $\mathcal{K}$의 원소이다.

1. (**풋–콜 패리티**) $c(K) - p(K) = s - K/R$이다.
2. (가격의 범위)
   $$
   \begin{aligned}
   (s - K/R)^+ &\le c(K) \le s, \\
   (K/R - s)^+ &\le p(K) \le K/R
   \end{aligned}
   $$
   이다.
3. (행사가격에 따른 변화) $K < K'$이면
   $$
   \begin{aligned}
   0 &\le c(K) - c(K') \le (K' - K)/R, \\
   0 &\le p(K') - p(K) \le (K' - K)/R
   \end{aligned}
   $$
   이다.
4. (행사가격에 대한 볼록성) $0 < t < 1$이고 $K_2 = (1 - t)K_1 + tK_3$이면
   $$
   \begin{aligned}
   c(K_2) &\le (1 - t)c(K_1) + t\,c(K_3), \\
   p(K_2) &\le (1 - t)p(K_1) + t\,p(K_3)
   \end{aligned}
   $$
   이다.
5. (가격이 $0$인 옵션) $c(K) = 0$인 것은 정확히 모든 상태 $j$에서 $Y_j \le K$일 때이고, $p(K) = 0$인 것은 정확히 모든 상태 $j$에서 $Y_j \ge K$일 때이다.
:::

:::english
For a real number $x$ we write $x^+ = \max\{x, 0\}$. For a real number $K$ and $Y \in \mathbb{R}^m$, $(Y - K)^+$ and $(K - Y)^+$ are the vectors of $\mathbb{R}^m$ whose $j$-th components are $(Y_j - K)^+$ and $(K - Y_j)^+$. Vectors are compared in the componentwise order, and $\mathbf{1}_m$ is the vector all of whose components are $1$.

**Options.** Let $Y \in \mathbb{R}^m$ be the payoff of a stock in each state and $K \ge 0$ a real number. An asset with payoff $(Y - K)^+$ is called a **call option**, or call, on this stock with strike $K$, and an asset with payoff $(K - Y)^+$ is called a **put option**, or put, with strike $K$. $K$ is the **strike price**.

**The market.** Let $(S, D)$ be a one-period finite market with $m$ states and no arbitrage. Assume that its assets include the following.

- An asset with price $1$ and payoff $R$ in every state (the **bond**), where $R > 0$ is a real number.
- An asset with price $s$ and payoff $Y \ge 0$ (the **stock**).
- For each element $K$ of a nonempty finite set $\mathcal{K}$ of real numbers $K \ge 0$, a call with strike $K$ and price $c(K)$ and a put with strike $K$ and price $p(K)$.

The following hold, where $K, K', K_1, K_2, K_3$ are elements of $\mathcal{K}$.

1. (**Put–call parity**) $c(K) - p(K) = s - K/R$.
2. (Price bounds)
   $$
   \begin{aligned}
   (s - K/R)^+ &\le c(K) \le s, \\
   (K/R - s)^+ &\le p(K) \le K/R.
   \end{aligned}
   $$
3. (Dependence on the strike) If $K < K'$, then
   $$
   \begin{aligned}
   0 &\le c(K) - c(K') \le (K' - K)/R, \\
   0 &\le p(K') - p(K) \le (K' - K)/R.
   \end{aligned}
   $$
4. (Convexity in the strike) If $0 < t < 1$ and $K_2 = (1 - t)K_1 + tK_3$, then
   $$
   \begin{aligned}
   c(K_2) &\le (1 - t)c(K_1) + t\,c(K_3), \\
   p(K_2) &\le (1 - t)p(K_1) + t\,p(K_3).
   \end{aligned}
   $$
5. (Options of price $0$) $c(K) = 0$ exactly when $Y_j \le K$ for every state $j$, and $p(K) = 0$ exactly when $Y_j \ge K$ for every state $j$.
:::

## 직관

콜은 나중에 주식을 $K$에 살 수 있는 권리이고 풋은 $K$에 팔 수 있는 권리입니다. 권리이므로 손해가 되면 쓰지 않습니다. 그래서 보수가 $Y - K$가 아니라 $(Y - K)^+$입니다.

콜을 하나 갖고 풋을 하나 내주면, 주식이 $K$보다 비싸든 싸든 결국 주식을 $K$에 사게 됩니다. 이것은 지금 주식을 사고 나중에 $K$를 갚기로 빚을 낸 것과 보수가 같습니다. 두 묶음의 비용이 같아야 한다는 것이 풋–콜 패리티입니다.

나머지도 모두 같은 방식입니다. 보수를 상태마다 비교하면 비용의 부등식이 나옵니다. 주식이 어떤 값을 얼마나 자주 갖는지는 쓰이지 않습니다. 이 항목의 식들이 콜의 가격이 얼마인지 알려 주는 것은 아닙니다. 가격들이 서로 어긋나지 않으려면 지켜야 할 조건을 알려 줍니다.

## 증명

:::idea
옵션, 주식, 채권의 보수 사이의 등식과 부등식을 성분마다 확인하고 [[one-period-market|한 시기의 유한 시장과 차익거래]]의 (2)로 비용의 등식과 부등식으로 바꾼다.
:::

:::hint
모든 실수 $x$에서 $x^+ - (-x)^+ = x$입니다. $x = Y_j - K$로 두어 보세요.
:::

:::proof
시장 항목의 (2)를 쓴다. 자산 하나를 하나 갖는 포트폴리오는 표준기저의 벡터이고, 그 비용과 보수는 그 자산의 가격과 보수이다. 모든 상태에서 $1$을 주는 포트폴리오는 채권을 $1/R$만큼 갖는 것이고 그 비용은 $1/R$이다. 비용과 보수는 포트폴리오에 대해 선형이므로, 아래에서 보수벡터 사이의 부등식은 같은 계수의 비용 사이의 부등식이 된다.

**(1)의 증명.** 실수 $x$가 $x \ge 0$이면 $x^+ = x$, $(-x)^+ = 0$이고 $x < 0$이면 $x^+ = 0$, $(-x)^+ = -x$이므로 언제나 $x^+ - (-x)^+ = x$이다. 따라서
$$
(Y - K)^+ - (K - Y)^+ = Y - K\mathbf{1}_m
$$
이고, 시장 항목의 (2)의 (iii)에 의해 $c(K) - p(K) = s - K/R$이다.

**(2)의 증명.** $(Y - K)^+ \ge Y - K\mathbf{1}_m$이고 $(Y - K)^+ \ge 0$이므로 $c(K) \ge s - K/R$이고 $c(K) \ge 0$이다. $Y \ge 0$이고 $K \ge 0$이므로 모든 $j$에서 $Y_j - K \le Y_j$이고 $0 \le Y_j$, 곧 $(Y - K)^+ \le Y$이다. 따라서 $c(K) \le s$이다. 마찬가지로 $(K - Y)^+ \ge K\mathbf{1}_m - Y$, $(K - Y)^+ \ge 0$이고 $(K - Y)^+ \le K\mathbf{1}_m$이므로 풋의 부등식을 얻는다.

**(3)의 증명.** $K < K'$이고 $y$가 실수라 하자. $y - K' < y - K$이므로 $(y - K')^+ \le (y - K)^+$이다. 또 $y - K = (y - K') + (K' - K) \le (y - K')^+ + (K' - K)$이고 오른쪽은 $0$ 이상이므로 $(y - K)^+ \le (y - K')^+ + (K' - K)$이다. 따라서
$$
\begin{aligned}
0 &\le (Y - K)^+ - (Y - K')^+ \\
&\le (K' - K)\mathbf{1}_m
\end{aligned}
$$
이고 첫 줄의 부등식을 얻는다. (1)에 의해 $p(K') - p(K) = c(K') - c(K) + (K' - K)/R$이므로, $d = c(K) - c(K')$로 두면 $p(K') - p(K) = (K' - K)/R - d$이고 $0 \le d \le (K' - K)/R$에서 둘째 줄이 나온다.

**(4)의 증명.** 실수 $y$에 대하여 $K$에서의 값이 $(y - K)^+ = \max\{y - K, 0\}$인 함수 $\mathbb{R} \to \mathbb{R}$는 아핀 함수 둘의 최댓값이므로 볼록하다([[convex-function|볼록함수]]의 (5)의 (i)과 (2)의 (ii)). 따라서 모든 $j$에서
$$
\begin{aligned}
(Y_j - K_2)^+ &\le (1 - t)(Y_j - K_1)^+ \\
&\quad + t(Y_j - K_3)^+
\end{aligned}
$$
이고, 콜의 부등식을 얻는다. $K_2/R = (1 - t)K_1/R + tK_3/R$이므로 (1)의 $p(K) = c(K) - s + K/R$을 넣으면 풋의 부등식을 얻는다.

**(5)의 증명.** $(Y - K)^+ \ge 0$이다. $(Y - K)^+ = 0$이면 시장 항목의 (2)의 (iii)에 의해 $c(K) = 0$이고, $(Y - K)^+ \ne 0$이면 시장 항목의 (2)의 (ii)에 의해 $c(K) > 0$이다. $(Y - K)^+ = 0$은 모든 $j$에서 $Y_j \le K$라는 말이다. 풋도 같다.
:::

## 예시와 반례

:::example[$K = 0$인 옵션]
$Y \ge 0$이므로 $(Y - 0)^+ = Y$이고 $(0 - Y)^+ = 0$입니다. 행사가격이 $0$인 콜은 주식과 보수가 같아 $c(0) = s$이고, 풋은 아무것도 주지 않아 $p(0) = 0$입니다. (2)의 위아래 한계가 이 값에서 만납니다.
:::

:::example[콜과 풋의 가격 차이가 어긋난 시장]
$R = 1$, $s = 10$이고 행사가격 $9$인 콜의 가격이 $2$, 풋의 가격이 $\frac{1}{2}$이라 합시다. (1)에 의하면 차익거래가 없을 때 $c(9) - p(9) = 1$이어야 하는데 여기서는 $\frac{3}{2}$입니다. 콜을 하나 팔고 풋을 하나 사고 주식을 하나 사고 채권을 $9$만큼 팔면 비용은
$$
-2 + \tfrac{1}{2} + 10 - 9 = -\tfrac{1}{2}
$$
이고 보수는 모든 상태에서 $-(Y - 9)^+ + (9 - Y)^+ + Y - 9 = 0$입니다. 이것이 차익거래입니다.
:::

:::counterexample[$Y \ge 0$을 뺀 경우의 (2)]
$R = 1$, 상태가 하나이고 $Y = -1$, $s = -1$이라 합시다. 행사가격 $0$인 콜의 보수는 $0$이므로 $c(0) = 0$인데 $s = -1 < 0$이므로 $c(K) \le s$가 거짓입니다. 상태가격 벡터가 $1$이므로 이 시장에는 차익거래가 없습니다. (1)은 이때에도 성립합니다. 풋의 보수가 $1$이고 $0 - 1 = -1 - 0$입니다.
:::

## 확인 질문

:::check[행사가격이 같은 콜과 풋의 가격이 같은 것은 언제입니까?]
(1)에 의해 $s = K/R$, 곧 $K = Rs$일 때입니다. 주식의 지금 가격과 같은 행사가격이 아니라 그것에 $R$을 곱한 행사가격입니다. $R = 1$이면 둘이 같습니다.
:::

:::check[(3)의 오른쪽 부등식에서 등호가 성립하는 것은 언제입니까?]
콜의 경우 모든 상태에서 $(Y_j - K)^+ - (Y_j - K')^+ = K' - K$일 때이고, 이것은 모든 상태에서 $Y_j \ge K'$이라는 뜻입니다. 두 콜이 모든 상태에서 쓰이는 경우입니다. 그렇지 않은 상태가 하나라도 있으면 시장 항목의 (2)의 (ii)에 의해 진짜 부등식입니다.
:::
