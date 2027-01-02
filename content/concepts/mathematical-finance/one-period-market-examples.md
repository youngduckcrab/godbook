---
title: 한 시기의 시장의 예
title_en: Examples of One-Period Markets
aliases: [한 시기의 이항 모형, 한 시기의 삼항 모형, one-period binomial model, one-period trinomial model]
kind: proposition
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 주식이 두 갈래로 움직이는 시장은 채권의 보수가 두 배율 사이에 있을 때만 차익거래가 없고, 그때 완비 시장이다. 주식이 그대로인 셋째 상태를 더하면 완비 시장이 아니게 되어 콜의 가격이 구간으로만 정해진다. 그 콜을 구간 안의 가격으로 시장에 더하면 다시 완비 시장이 되고, 구간 밖의 가격으로 더하면 차익거래가 생긴다.
requires: [real-number-arithmetic, order-properties-of-reals, interval, matrix, standard-inner-product, componentwise-order-on-rn, one-period-market, fundamental-theorem-one-period, replication-and-completeness, superhedging-duality, put-call-parity-and-bounds]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, 4.2 The 1-Period Binomial Model, Theorem 1, pp.12–13; 식 (10)–(12), p.13"
    checked: original
    note: "출처의 Theorem 1 과 식 (10)–(12)가 (1)이다. 출처는 상태의 확률 p 와 1 − p 를 두고 차익거래가 없을 조건과 가격이 p 에 관계없다는 것을 설명한다. 이 항목은 확률을 두지 않는다. 증명은 한 시기의 자산가격 기본정리를 쓴다. 출처의 Theorem 1 의 증명은 R < d 일 때와 R > u 일 때의 차익거래를 적는다. 예시 '$R$이 $d$ 이하이거나 $u$ 이상인 두 상태의 시장'의 거래와 같다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2.1 The trinomial model as an example, pp.71–72; 4.2.2절과 Example 4.2.3, pp.73–75; Example 4.2.6, pp.76–77; 4.3 Exercises, Exercise 4.6, pp.83–85 (풀이는 pp.184–186)"
    checked: original
    note: "출처의 Example 4.2.6 은 한 삼항 모형에서 콜의 무차익 가격의 범위를 수로 구하고 Example 4.2.3 은 콜의 가격이 주어졌을 때 위험중립 확률이 정해지는 것을 보인다. 이 항목의 (2)와 (3)은 가운데 배율이 1 이고 채권의 보수가 1 인 경우를 문자로 계산하고, 초과복제 포트폴리오와 차익거래를 식으로 적는다. 4.2.2절은 옵션 하나를 더하면 삼항 모형이 완비가 된다고 적는다. (3)이 그 경우이다. Exercise 4.6 은 u = 1.2, d = 0.7 인 같은 꼴의 시장에서 콜과 풋의 무차익 가격의 범위, 두 범위가 같은 까닭, 초과복제 비용, 콜의 가격이 주어진 뒤의 가격을 묻는다. (2), (3)과 확인 질문 '(2)의 시장에서 풋–콜 패리티는 콜의 가격을 정하지 못합니까?'와 같은 내용이고 수가 다르다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/Model.lean, replicating_portfolio_cost (176–180줄); MathFinLib/Models/Binomial/ReplicatingUniqueness.lean, binomial_replicatingPortfolio_unique (71–75줄)"
    checked: original
    note: "출처는 현금의 배율을 exp(r) 로 적고, 두 상태의 보수를 맞추는 주식과 채권의 양이 하나뿐이라는 것과 그 비용이 위험중립 확률로 적은 가격과 같다는 것을 증명한다. (1)의 복제 포트폴리오와 가격이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
시장, 포트폴리오, 차익거래는 [[one-period-market|한 시기의 유한 시장과 차익거래]]의 것이고, 위험중립 확률과 상태가격 벡터는 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]], 완비 시장과 무차익 가격은 [[replication-and-completeness|복제와 완비 시장]]의 것이다. $s > 0$은 주식의 지금의 가격이다. 포트폴리오 $(\theta_1, \theta_2)$에서 $\theta_1$은 가격이 $1$인 채권을, $\theta_2$는 주식을 갖는 양이다.

1. (상태가 둘인 시장) $0 < d < u$이고 $R > 0$이라 하자.
   $$
   S = (1, s), \quad D = \begin{pmatrix} R & su \\ R & sd \end{pmatrix}
   $$
   인 시장에 차익거래가 없는 것은 정확히 $d < R < u$일 때이다. 이때 시장은 완비 시장이고, 위험중립 확률은
   $$
   q = (\hat{p}, 1 - \hat{p}), \quad \hat{p} = \frac{R - d}{u - d}
   $$
   하나이다. 청구권 $H = (H_1, H_2)$의 복제 포트폴리오는
   $$
   \theta_1 = \frac{uH_2 - dH_1}{R(u - d)}, \quad \theta_2 = \frac{H_1 - H_2}{s(u - d)}
   $$
   이고 무차익 가격은 $R^{-1}(\hat{p}H_1 + (1 - \hat{p})H_2)$이다.

(2)와 (3)에서는 $0 < d < 1 < u$이고
$$
\kappa = \frac{s(u - 1)(1 - d)}{u - d}
$$
로 둔다. $\kappa > 0$이다.

2. (상태가 셋인 시장)
   $$
   S = (1, s), \quad D = \begin{pmatrix} 1 & su \\ 1 & s \\ 1 & sd \end{pmatrix}
   $$
   인 시장에는 차익거래가 없고, 이 시장은 완비 시장이 아니다. 행사가격이 $s$인 [[put-call-parity-and-bounds|콜]]의 보수는 $H = (s(u - 1), 0, 0)$이고, $H$를 새 자산으로 더해도 차익거래가 생기지 않는 가격은 정확히 $0 < c < \kappa$인 $c$이다. $H$의 [[superhedging-duality|초과복제 비용]]은 $\kappa$이고
   $$
   \theta = \left( -\frac{sd(u - 1)}{u - d},\ \frac{u - 1}{u - d} \right)
   $$
   의 비용이 $\kappa$이며 보수는 $(s(u - 1), \kappa, 0)$이다.
3. (콜을 더한 시장) (2)의 시장에 행사가격이 $s$이고 가격이 $c$인 콜을 더하자. $0 < c < \kappa$이면 차익거래가 없고 완비 시장이며, 위험중립 확률은
   $$
   \begin{aligned}
   q_1 &= \frac{c}{s(u - 1)}, \\
   q_2 &= 1 - \frac{c}{\kappa}, \\
   q_3 &= \frac{c}{s(1 - d)}
   \end{aligned}
   $$
   인 $q = (q_1, q_2, q_3)$ 하나이다. $c \le 0$이면 콜을 하나 사는 것이 차익거래이고, $c \ge \kappa$이면 콜을 하나 팔고 (2)의 $\theta$를 사는 것이 차익거래이다.
:::

:::english
$s > 0$ is the present price of the stock. In a portfolio $(\theta_1, \theta_2)$, $\theta_1$ is the amount held of a bond with price $1$ and $\theta_2$ the amount held of the stock.

1. (Two states) Let $0 < d < u$ and $R > 0$. The market with
   $$
   S = (1, s), \quad D = \begin{pmatrix} R & su \\ R & sd \end{pmatrix}
   $$
   has no arbitrage exactly when $d < R < u$. In that case the market is complete and the only risk-neutral probability is
   $$
   q = (\hat{p}, 1 - \hat{p}), \quad \hat{p} = \frac{R - d}{u - d}.
   $$
   The replicating portfolio of a claim $H = (H_1, H_2)$ is
   $$
   \theta_1 = \frac{uH_2 - dH_1}{R(u - d)}, \quad \theta_2 = \frac{H_1 - H_2}{s(u - d)}
   $$
   and its no-arbitrage price is $R^{-1}(\hat{p}H_1 + (1 - \hat{p})H_2)$.

In (2) and (3) let $0 < d < 1 < u$ and put
$$
\kappa = \frac{s(u - 1)(1 - d)}{u - d}.
$$
Then $\kappa > 0$.

2. (Three states) The market with
   $$
   S = (1, s), \quad D = \begin{pmatrix} 1 & su \\ 1 & s \\ 1 & sd \end{pmatrix}
   $$
   has no arbitrage and is not complete. The call with strike $s$ has payoff $H = (s(u - 1), 0, 0)$, and the prices at which $H$ can be added as a new asset without creating an arbitrage are exactly the $c$ with $0 < c < \kappa$. The superhedging cost of $H$ is $\kappa$, and
   $$
   \theta = \left( -\frac{sd(u - 1)}{u - d},\ \frac{u - 1}{u - d} \right)
   $$
   has cost $\kappa$ and payoff $(s(u - 1), \kappa, 0)$.
3. (Adding the call) Add to the market of (2) a call with strike $s$ and price $c$. If $0 < c < \kappa$, there is no arbitrage, the market is complete, and the only risk-neutral probability is $q = (q_1, q_2, q_3)$ with
   $$
   \begin{aligned}
   q_1 &= \frac{c}{s(u - 1)}, \\
   q_2 &= 1 - \frac{c}{\kappa}, \\
   q_3 &= \frac{c}{s(1 - d)}.
   \end{aligned}
   $$
   If $c \le 0$, buying one call is an arbitrage, and if $c \ge \kappa$, selling one call and buying the $\theta$ of (2) is an arbitrage.
:::

## 직관

상태가 둘이면 미지수 둘(채권과 주식의 양)에 식이 둘(두 상태의 보수)입니다. 두 상태에서 주식의 보수가 다르므로 무엇이든 복제됩니다. $d < R < u$는 주식이 언제나 채권보다 낫지도 못하지도 않다는 조건입니다.

셋째 상태를 더하면 식이 셋이 되어 모든 청구권을 복제할 수는 없습니다. 콜의 가격은 하나로 정해지지 않고 구간으로만 정해집니다. 위 끝 $\kappa$는 가운데 상태가 없는 두 상태의 시장에서 같은 콜의 가격입니다. 양 끝의 상태에만 무게를 몰아주었을 때 콜의 값이 가장 크기 때문입니다. 아래 끝 $0$은 가운데 상태에 무게를 모두 몰아준 값입니다.

콜이 구간 안의 어떤 가격으로 거래되기 시작하면 사정이 달라집니다. 자산이 셋, 상태가 셋이 되어 모든 것이 정해집니다. 콜의 가격이 위험중립 확률을 정하는 자료가 되는 것입니다.

## 증명

:::proof
**(1)의 증명.** 이 시장의 채권은 가격이 $1$이고 모든 상태에서 보수가 $R$이므로 기본정리의 (2)를 쓸 수 있다. $q = (q_1, q_2)$가 위험중립 확률인 것은 정확히 $q > 0$, $q_1 + q_2 = 1$이고 $s = R^{-1}(suq_1 + sdq_2)$일 때이다. 비용과 평균이 $\theta$에 대해 선형이므로 두 자산에서만 확인하면 되고, 채권에서는 $1 = R^{-1}R(q_1 + q_2)$이다. $q_2 = 1 - q_1$을 넣으면 마지막 식은 $R = d + (u - d)q_1$, 곧 $q_1 = (R - d)/(u - d) = \hat{p}$이다. $\hat{p} > 0$은 $R > d$와, $1 - \hat{p} = (u - R)/(u - d) > 0$은 $R < u$와 같다. 따라서 위험중립 확률이 있는 것은 정확히 $d < R < u$일 때이고, 있으면 하나뿐이다. 기본정리의 (2)에 의해 첫째 주장이 나온다. 상태가격 벡터도 하나뿐이므로 복제와 완비 시장의 (5)에 의해 완비 시장이다.

진술의 $\theta$에 대하여
$$
\begin{aligned}
&R\theta_1 + su\theta_2 \\
&\quad = \frac{uH_2 - dH_1 + uH_1 - uH_2}{u - d} = H_1, \\
&R\theta_1 + sd\theta_2 \\
&\quad = \frac{uH_2 - dH_1 + dH_1 - dH_2}{u - d} = H_2
\end{aligned}
$$
이다. $D\theta = H$의 해가 둘이면 그 차 $\zeta$는 $R\zeta_1 + su\zeta_2 = R\zeta_1 + sd\zeta_2 = 0$이고, 두 식을 빼면 $s(u - d)\zeta_2 = 0$이므로 $\zeta_2 = 0$, $\zeta_1 = 0$이다. 따라서 복제 포트폴리오는 이것 하나이다. 가격의 식은 위험중립 확률의 정의의 식이다.

**(2)의 증명.** $R = 1$이므로 상태가격 벡터와 위험중립 확률이 같다. $q = (q_1, q_2, q_3)$가 위험중립 확률인 것은 정확히 $q > 0$, $q_1 + q_2 + q_3 = 1$이고 $uq_1 + q_2 + dq_3 = 1$일 때이다. 마지막 식에서 가운데 식을 빼면 $(u - 1)q_1 = (1 - d)q_3$이다. $x = s(u - 1)q_1$로 두면
$$
\begin{aligned}
q_1 &= \frac{x}{s(u - 1)}, \quad q_3 = \frac{x}{s(1 - d)}, \\
q_2 &= 1 - \frac{x}{s} \cdot \frac{(1 - d) + (u - 1)}{(u - 1)(1 - d)} \\
&= 1 - \frac{x}{\kappa}
\end{aligned}
$$
이다. 거꾸로 실수 $x$마다 이 식으로 정한 $q$는 두 등식을 만족하고, $q > 0$인 것은 정확히 $0 < x < \kappa$일 때이다. 따라서 위험중립 확률이 있고 둘 이상이므로, 기본정리의 (2)와 복제와 완비 시장의 (5)에 의해 차익거래가 없고 완비 시장이 아니다.

주식의 보수에서 $s$를 뺀 것은 $(s(u - 1), 0, -s(1 - d))$이므로 행사가격 $s$인 콜의 보수는 $H = (s(u - 1), 0, 0)$이다. $\langle q, H \rangle = s(u - 1)q_1 = x$이므로 $q$가 위험중립 확률 전체를 움직일 때 이 값의 집합은 $\{x : 0 < x < \kappa\}$이다. 채권의 보수가 모두 양수이므로 초과복제의 쌍대성을 쓸 수 있고, 그 (3)에 의해 이 집합이 $H$를 더해도 차익거래가 생기지 않는 가격 전체이다. 값이 하나가 아니므로 $H$를 복제할 수 없고, 이 열린구간의 위 끝은 그 (3)에 의해 $u(H)$이므로 초과복제 비용은 $\kappa$이다.

$\theta$의 보수는 $\frac{u - 1}{u - d}$에 세 상태의 $su - sd$, $s - sd$, $sd - sd$를 곱한 것이므로 $(s(u - 1), \kappa, 0)$이고, 비용은 $\frac{u - 1}{u - d}(s - sd) = \kappa$이다.

**(3)의 증명.** 넓힌 시장의 위험중립 확률은 (2)의 시장의 위험중립 확률 $q$ 가운데 $\langle q, H \rangle = c$인 것, 곧 $x = c$인 것이다. $0 < c < \kappa$이면 그런 $q$가 정확히 하나 있고 진술의 식이다. 따라서 차익거래가 없고 복제와 완비 시장의 (5)에 의해 완비 시장이다.

$c \le 0$이면 콜을 하나 사는 비용 $c$는 $0$ 이하이고 보수 $H$는 $0$ 이상이며 $0$이 아니므로 차익거래이다. $c \ge \kappa$이면 콜을 하나 팔고 $\theta$를 사는 비용은 $\kappa - c \le 0$이고 보수는 $(0, \kappa, 0)$이며 $\kappa > 0$이므로 차익거래이다.
:::

## 예시와 반례

:::example[$s = 2$, $u = 2$, $d = \frac{1}{2}$인 세 상태의 시장]
주식의 보수는 $(4, 2, 1)$입니다. $\kappa = 2 \cdot 1 \cdot \frac{1}{2} / \frac{3}{2} = \frac{2}{3}$이므로 행사가격 $2$인 콜의 가격은 $0$과 $\frac{2}{3}$ 사이입니다. 초과복제 포트폴리오는 채권 $-\frac{2}{3}$과 주식 $\frac{2}{3}$이고 보수는 $(2, \frac{2}{3}, 0)$입니다.

콜이 가격 $\frac{2}{7}$로 거래되면 $q_1 = \frac{1}{7}$, $q_2 = 1 - \frac{3}{7} = \frac{4}{7}$, $q_3 = \frac{2}{7}$입니다. 이제 행사가격 $2$인 풋의 가격도 정해집니다. 보수가 $(0, 0, 1)$이므로 $\frac{2}{7}$이고, 콜의 가격과 같은 것은 행사가격이 $s$이고 $R = 1$이기 때문입니다.
:::

:::example[$R$이 $d$ 이하이거나 $u$ 이상인 두 상태의 시장]
$R \le d$이면 채권을 $s$만큼 팔고 주식을 하나 삽니다. 비용은 $0$이고 보수는 $(s(u - R), s(d - R))$입니다. 첫 성분은 양수이고 둘째는 $0$ 이상이므로 차익거래입니다. $R \ge u$이면 반대로 합니다. 보수는 $(s(R - u), s(R - d))$이고 둘째 성분이 양수입니다. $R = d$나 $R = u$일 때에도 차익거래가 있습니다.
:::

## 확인 질문

:::check[(1)에서 주식을 갖는 양 $\theta_2$가 음수인 것은 언제입니까?]
$H_1 < H_2$일 때입니다. 주식의 보수가 큰 상태에서 청구권의 보수가 작으면 주식을 팔아서 복제합니다. 행사가격 $K$가 $K > sd$인 풋이 그런 예입니다.
:::

:::check[(2)의 시장에서 풋–콜 패리티는 콜의 가격을 정하지 못합니까?]
정하지 못합니다. 패리티는 콜과 풋의 가격의 차이만 정합니다. 행사가격 $s$이고 $R = 1$이면 $c - p = 0$이므로 두 가격이 같다는 것만 알 수 있고, 공통의 값은 $0$과 $\kappa$ 사이의 아무 수나 됩니다.
:::
