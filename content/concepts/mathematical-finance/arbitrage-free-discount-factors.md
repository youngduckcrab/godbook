---
title: 채권 시장의 할인 인자
title_en: Discount Factors from Arbitrage-Free Bond Prices
aliases: [채권 시장의 무차익 조건, 할인 인자의 존재, existence of discount factors, arbitrage-free bond prices]
kind: corollary
field: mathematical-finance
msc: ["91G30", "91G20"]
level: undergrad
summary: 지급이 미리 정해진 채권들의 시장을 시각을 상태로 보아 한 시기의 시장으로 읽는다. 차익거래가 없다는 것은 모든 채권의 가격을 한꺼번에 설명하는 할인 인자가 있다는 것과 같다. 그 할인 인자가 하나뿐인 것은 정확히 모든 현금흐름을 채권으로 복제할 수 있을 때이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, splitting-and-shifting-finite-sums, standard-inner-product, rank-of-a-matrix, one-period-market, fundamental-theorem-one-period, replication-and-completeness, present-value, discount-factors-and-forward-rates]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "DeterministicCashFlows.pdf, 3.1 The Term Structure, Discount Factors and Present Values, Example 8, p.10; Example 9, Exercise 5, p.11"
    checked: original
    note: "출처의 Example 8 은 이표만 다른 두 채권에서 무이표채의 가격을 얻는다. Example 9 와 Exercise 5 는 현물이율이 나중에 평행하게만 움직인다고 하면 차익거래가 생기는 예로, 나중의 이율이 나타나는 점에서 이 항목의 시장과 다르다. 이 항목은 한 시기의 자산가격 기본정리를 시각을 상태로 읽어 쓴 것이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Rates/YieldCurve.lean, eq_stripDiscount_iff (130–131줄), existsUnique_discount_of_couponBonds (148–150줄)"
    checked: original
    note: "만기가 차례로 긴 채권들의 값을 모두 맞추는 수의 열이 하나뿐이라는 정리이며, (3)의 앞부분에 해당한다. 둘째 정리의 설명은 그 수의 부호에 대해서는 말하지 않는다고 적는다. (3)은 그 수가 모두 양수인 것을 차익거래가 없는 것과 잇는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$이 자연수라 하자. 채권 $n$개가 있고, 채권 $i$의 지금의 가격이 $S_i$이며 시각 $k \in \{1, \dots, m\}$에 $a_{k,i}$를 준다고 하자. $S_i$와 $a_{k,i}$는 실수이고 지급은 미리 정해져 있다. $S = (S_1, \dots, S_n)$으로 두고 $(k, i)$ 성분이 $a_{k,i}$인 $m \times n$ 행렬을 $D$라 하자. 시각을 상태로 보아 $(S, D)$를 [[one-period-market|한 시기의 유한 시장]]으로 읽는다. 포트폴리오 $\theta \in \mathbb{R}^n$의 보수 $D\theta$의 $k$번째 성분은 시각 $k$에 받는 금액이고, 차익거래의 정의를 그대로 쓴다. [[discount-factors-and-forward-rates|할인 인자]] $(d_0, \dots, d_m)$은 $d_0 = 1$이고 $d_1, \dots, d_m$이 양수인 것이다.

1. (할인 인자가 있을 조건) 차익거래가 없는 것은 정확히 모든 $i \in \{1, \dots, n\}$에서
   $$
   S_i = \sum_{k=1}^{m} a_{k,i}d_k
   $$
   인 할인 인자 $(d_0, \dots, d_m)$이 있을 때이다.
2. (할인 인자가 하나일 조건) 차익거래가 없다고 하자. (1)의 할인 인자가 하나뿐인 것은 정확히 $\operatorname{rank} D = m$일 때이고, 이것은 모든 현금흐름 $(0, h_1, \dots, h_m)$을 포트폴리오의 지급으로 나타낼 수 있다는 것과 같다. 이때 그런 포트폴리오의 비용은 $\sum_{k=1}^{m} h_kd_k$이다.
3. (만기가 차례로 긴 채권) $n = m$이고, 모든 $i$에서 $a_{i,i} \ne 0$이며 $k > i$인 모든 $k$에서 $a_{k,i} = 0$이라 하자. 그러면 $\sum_{k=1}^{i} a_{k,i}x_k = S_i$ $(1 \le i \le m)$인 실수 $x_1, \dots, x_m$은 정확히 하나 있고, 차익거래가 없는 것은 정확히 $x_1, \dots, x_m$이 모두 양수일 때이다. 이때 (1)의 할인 인자는 $(1, x_1, \dots, x_m)$ 하나이다.
:::

:::english
Let $m$, $n$ be natural numbers. Consider $n$ bonds such that bond $i$ has present price $S_i$ and pays $a_{k,i}$ at time $k \in \{1, \dots, m\}$. The $S_i$ and $a_{k,i}$ are real numbers, and the payments are fixed in advance. Put $S = (S_1, \dots, S_n)$ and let $D$ be the $m \times n$ matrix with $(k, i)$ entry $a_{k,i}$. Taking times as states, we read $(S, D)$ as a one-period finite market. The $k$-th component of the payoff $D\theta$ of a portfolio $\theta \in \mathbb{R}^n$ is the amount received at time $k$, and the definition of arbitrage is used as it stands. Discount factors $(d_0, \dots, d_m)$ have $d_0 = 1$ and $d_1, \dots, d_m$ positive.

1. (Existence of discount factors) There is no arbitrage exactly when there are discount factors $(d_0, \dots, d_m)$ with
   $$
   S_i = \sum_{k=1}^{m} a_{k,i}d_k
   $$
   for every $i \in \{1, \dots, n\}$.
2. (Uniqueness) Assume that there is no arbitrage. The discount factors of (1) are unique exactly when $\operatorname{rank} D = m$, which is the same as saying that every cash flow $(0, h_1, \dots, h_m)$ is the payment of some portfolio. In that case the cost of such a portfolio is $\sum_{k=1}^{m} h_kd_k$.
3. (Bonds of successive maturities) Let $n = m$, and suppose that $a_{i,i} \ne 0$ for every $i$ and $a_{k,i} = 0$ for every $k > i$. Then there is exactly one family of real numbers $x_1, \dots, x_m$ with $\sum_{k=1}^{i} a_{k,i}x_k = S_i$ $(1 \le i \le m)$, and there is no arbitrage exactly when $x_1, \dots, x_m$ are all positive. In that case the discount factors of (1) are $(1, x_1, \dots, x_m)$ only.
:::

## 직관

할인 인자를 정의할 때는 시각마다의 값 $d_k$를 그냥 주었습니다. 여기서는 그 값이 가격에서 나옵니다. 채권들을 사고팔아 공짜로 돈을 받을 길이 없다면, 모든 채권의 가격을 설명하는 시각마다의 값이 반드시 있습니다.

증명할 것이 거의 없는 까닭은 행렬의 행을 무엇이라 부르든 정리가 성립하기 때문입니다. 한 시기의 시장에서 행은 "여러 상태 가운데 하나가 나타난다"는 뜻이었고, 여기서는 "여러 시각이 차례로 모두 온다"는 뜻입니다. 뜻은 다르지만 "모든 행에서 $0$ 이상"이라는 조건은 같습니다.

이 정의에서는 시각 $k$에 받은 돈을 두었다가 나중에 쓰는 것을 거래로 치지 않습니다. 그래서 (1)의 할인 인자가 시각에 따라 줄어들 필요가 없습니다.

## 증명

:::proof
**(1)의 증명.** [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 차익거래가 없는 것은 정확히 $\psi > 0$이고 $D^T\psi = S$인 $\psi \in \mathbb{R}^m$이 있을 때이다. $D^T\psi = S$는 모든 $i$에서 $S_i = \sum_{k=1}^{m} a_{k,i}\psi_k$라는 말이다. $d_0 = 1$이고 $1 \le k \le m$에서 $d_k = \psi_k$로 두는 것이 이런 $\psi$와 (1)의 할인 인자를 하나씩 짝짓는다.

**(2)의 증명.** 위의 짝짓기에 의해 (1)의 할인 인자가 하나뿐인 것은 상태가격 벡터가 하나뿐인 것과 같다. [[replication-and-completeness|복제와 완비 시장]]의 (5)와 (1)에 의해 이것은 시장이 완비 시장인 것과 같고, 또 $\operatorname{rank} D = m$과 같다. 완비 시장이라는 것은 모든 $h \in \mathbb{R}^m$에 $D\theta = h$인 $\theta$가 있다는 말이고, 그 비용은 그 항목의 (2)에 의해 $\langle \psi, h \rangle = \sum_{k=1}^{m} h_kd_k$이다.

**(3)의 증명.** 첫째 주장은 [[discount-factors-and-forward-rates|할인 인자와 선도이율]]의 (5)이다. $k > i$이면 $a_{k,i} = 0$이므로 $D^T\psi = S$는 모든 $i$에서 $\sum_{k=1}^{i} a_{k,i}\psi_k = S_i$라는 말이고, 그 해는 $\psi = (x_1, \dots, x_m)$ 하나이다. 따라서 (1)에 의해 차익거래가 없는 것은 정확히 이 벡터의 성분이 모두 양수일 때이고, 이때 할인 인자는 하나뿐이다.
:::

## 예시와 반례

:::example[만기가 다른 두 채권]
채권 $1$은 가격이 $96$이고 시각 $1$에 $100$을 줍니다. 채권 $2$는 가격이 $98$이고 시각 $1$에 $5$, 시각 $2$에 $105$를 줍니다. (3)의 식은 $100x_1 = 96$, $5x_1 + 105x_2 = 98$이고 해는
$$
x_1 = \frac{24}{25}, \quad x_2 = \frac{98 - 24/5}{105} = \frac{466}{525}
$$
입니다. 둘 다 양수이므로 차익거래가 없고 할인 인자는 $(1, \frac{24}{25}, \frac{466}{525})$입니다.
:::

:::example[시각에 따라 커지는 할인 인자]
시각 $1$에만 $1$을 주는 채권의 가격이 $\frac{9}{10}$, 시각 $2$에만 $1$을 주는 채권의 가격이 $\frac{19}{20}$이라 합시다. 할인 인자 $(1, \frac{9}{10}, \frac{19}{20})$이 있으므로 이 항목의 뜻으로 차익거래가 없습니다. 첫째 채권을 팔고 둘째 채권을 사면 비용이 $\frac{1}{20}$이므로 반대로 해 봅시다. 첫째를 사고 둘째를 팔면 지금 $\frac{1}{20}$을 받고, 시각 $1$에 $1$을 받고, 시각 $2$에 $1$을 냅니다. 시각 $1$의 $1$을 시각 $2$까지 둘 수 있다면 공짜 돈이 되겠지만, 이 시장의 포트폴리오에는 그런 것이 없고 시각 $2$의 지급 $-1$이 남습니다.
:::

:::counterexample[지급이 같은 비율인데 가격이 다른 비율인 채권]
채권 $1$은 가격이 $1$이고 시각 $1$, $2$에 $(1, 1)$을 주며, 채권 $2$는 가격이 $3$이고 $(2, 2)$를 준다고 합시다. $d_1 + d_2 = 1$과 $2d_1 + 2d_2 = 3$을 함께 만족하는 할인 인자가 없습니다. 채권 $1$을 둘 사고 채권 $2$를 하나 팔면 비용이 $-1$이고 지급은 모두 $0$입니다.
:::

## 확인 질문

:::check[채권이 하나뿐이고 지급이 $(1, 1)$, 가격이 $1$이면 할인 인자는 몇 개입니까?]
$d_1 + d_2 = 1$이고 $d_1, d_2 > 0$인 쌍이므로 무한히 많습니다. $\operatorname{rank} D = 1 < 2$이므로 (2)와 맞습니다. 시각 $1$에만 $1$을 주는 현금흐름은 이 채권으로 만들 수 없습니다.
:::

:::check[시각 $k$에 아무 채권도 돈을 주지 않으면 (1)은 어떻게 됩니까?]
$D$의 $k$번째 행이 $0$이므로 $d_k$는 어느 식에도 영향을 주지 않습니다. 차익거래가 없으면 (1)의 할인 인자에서 $d_k$를 다른 양수로 바꾸어도 (1)을 만족하므로 할인 인자가 하나일 수 없습니다.
:::
