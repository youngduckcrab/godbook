---
title: 포트폴리오와 효용의 계산 예
title_en: Worked Examples on Portfolios and Utility
aliases: [효율적 투자선의 계산, 확실성 등가의 계산, worked portfolio example]
kind: proposition
field: mathematical-finance
msc: ["91G10", "91B16"]
level: undergrad
summary: 서로 상관없는 세 자산에서 최소분산 비중, 접점 포트폴리오와 베타를 구하고, 상대 위험회피도가 다른 네 효용함수의 확실성 등가를 견주며, 상태가 둘인 시장에서 로그 효용의 최적 금액과 그것을 만드는 포트폴리오를 구한다.
requires: [efficient-frontier, tangency-portfolio, capm-equation, certainty-equivalent, arrow-pratt-risk-aversion, utility-maximization-in-a-finite-market, multi-period-market, complete-multi-period-market, fundamental-theorem-multi-period, one-period-market, matrix, natural-logarithm, real-power]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MeanVariance-CAPM.pdf, (1), Exercise 1, p.2; (3), (4), p.3; (5), p.6"
    checked: original
    note: "(1)에 쓰는 식의 출처이다. 수는 이 항목에서 정했다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Utility/RiskAversion.lean, crraUtility 86행; MathFinLib/Choice/Utility/FiniteLogUtility.lean, isMaxOn_logUtility_of_complete 146행"
    checked: original
    note: "(2)의 효용함수와 (3)의 최적 금액의 식이다. 수는 이 항목에서 정했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
1. (세 자산) $\mathsf{C} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 4 \end{pmatrix}$, $\mu = (1, 2, 3)$이라 하자.
   - (i) [[efficient-frontier|효율적 투자선]]의 기호로 $a = \frac{7}{4}$, $b = \frac{11}{4}$, $c = \frac{21}{4}$, $\Delta = \frac{13}{8}$이다. 모든 비중 가운데 분산이 가장 작은 것은 $w_0 = \left(\frac{4}{7}, \frac{2}{7}, \frac{1}{7}\right)$이고 그 평균은 $\frac{11}{7}$, 분산은 $\frac{4}{7}$이다.
   - (ii) 모든 실수 $e$에서 $V(e) = \frac{1}{13}(14e^2 - 44e + 42)$이다. $w(2) = \left(\frac{4}{13}, \frac{5}{13}, \frac{4}{13}\right)$이고 $V(2) = \frac{10}{13}$이다.
   - (iii) 무위험자산의 수익이 $f = \frac{1}{2}$이면 [[tangency-portfolio|접점 포트폴리오]]는 $t = \left(\frac{4}{15}, \frac{2}{5}, \frac{1}{3}\right)$이고 그 평균은 $\frac{31}{15}$, 분산은 $\frac{188}{225}$이며, 샤프 비율의 가장 큰 값은 $\sqrt{\frac{47}{16}}$이다.
   - (iv) $t$에 관한 세 자산의 [[capm-equation|베타]]는 $\frac{15}{47}$, $\frac{45}{47}$, $\frac{75}{47}$이고, 세 자산의 초과수익 $\frac{1}{2}$, $\frac{3}{2}$, $\frac{5}{2}$는 각각 베타에 $t$의 초과수익 $\frac{47}{30}$을 곱한 것이다.
2. (확실성 등가) $X$가 $1$과 $4$를 확률 $\frac{1}{2}$씩으로 갖는다고 하자. [[arrow-pratt-risk-aversion|애로–프랫 위험회피도]]의 (4)의 효용함수 $L_\gamma$에 대한 $X$의 [[certainty-equivalent|확실성 등가]]는 $\gamma = 0, \frac{1}{2}, 1, 2$에서 차례로 $\frac{5}{2}$, $\frac{9}{4}$, $2$, $\frac{8}{5}$이다.
3. (로그 효용의 최적 금액) 시기가 하나이고 상태와 자산이 둘씩인 시장에서, 두 자산의 처음 가격이 모두 $1$이고 마지막 가격이 자산 $0$은 두 상태에서 모두 $1$, 자산 $1$은 두 상태에서 차례로 $2$, $\frac{1}{2}$이라 하자. 이 시장은 차익거래가 없는 [[complete-multi-period-market|완비 시장]]이고 위험중립 확률은 $q = \left(\frac{1}{3}, \frac{2}{3}\right)$이다. 상태의 확률이 $p = \left(\frac{1}{2}, \frac{1}{2}\right)$이고 처음 금액이 $1$이며 효용이 $\ln$이면, [[utility-maximization-in-a-finite-market|기대효용의 최대화]]의 최적인 벡터는 $W^* = \left(\frac{3}{2}, \frac{3}{4}\right)$이고 최댓값은 $\frac{1}{2}\ln\frac{9}{8}$이다. $W^*$은 두 자산을 $\frac{1}{2}$씩 갖는 포트폴리오의 보수이다.
:::

:::english
1. (Three assets) Let $\mathsf{C} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 4 \end{pmatrix}$ and $\mu = (1, 2, 3)$.
   - (i) In the notation of the item on the efficient frontier, $a = \frac{7}{4}$, $b = \frac{11}{4}$, $c = \frac{21}{4}$ and $\Delta = \frac{13}{8}$. The weights of least variance among all weights are $w_0 = \left(\frac{4}{7}, \frac{2}{7}, \frac{1}{7}\right)$, with mean $\frac{11}{7}$ and variance $\frac{4}{7}$.
   - (ii) For all real $e$ one has $V(e) = \frac{1}{13}(14e^2 - 44e + 42)$. Also $w(2) = \left(\frac{4}{13}, \frac{5}{13}, \frac{4}{13}\right)$ and $V(2) = \frac{10}{13}$.
   - (iii) If the risk-free asset has the return $f = \frac{1}{2}$, the tangency portfolio is $t = \left(\frac{4}{15}, \frac{2}{5}, \frac{1}{3}\right)$, with mean $\frac{31}{15}$ and variance $\frac{188}{225}$, and the greatest Sharpe ratio is $\sqrt{\frac{47}{16}}$.
   - (iv) The betas of the three assets with respect to $t$ are $\frac{15}{47}$, $\frac{45}{47}$, $\frac{75}{47}$, and their excess returns $\frac{1}{2}$, $\frac{3}{2}$, $\frac{5}{2}$ are the betas times the excess return $\frac{47}{30}$ of $t$.
2. (Certainty equivalents) Let $X$ take the values $1$ and $4$ with probability $\frac{1}{2}$ each. For the utility functions $L_\gamma$ of (4) of the item on Arrow–Pratt risk aversion, the certainty equivalent of $X$ is $\frac{5}{2}$, $\frac{9}{4}$, $2$ and $\frac{8}{5}$ for $\gamma = 0, \frac{1}{2}, 1, 2$, in this order.
3. (Optimal amount for logarithmic utility) In a market with one period, two states and two assets, let both initial prices be $1$, let the final price of asset $0$ be $1$ in both states and that of asset $1$ be $2$ and $\frac{1}{2}$ in the two states, in this order. This market is complete and has no arbitrage, and its risk-neutral probability is $q = \left(\frac{1}{3}, \frac{2}{3}\right)$. If the states have the probabilities $p = \left(\frac{1}{2}, \frac{1}{2}\right)$, the initial amount is $1$ and the utility is $\ln$, then the optimal vector in the item on expected utility maximization is $W^* = \left(\frac{3}{2}, \frac{3}{4}\right)$ and the maximum is $\frac{1}{2}\ln\frac{9}{8}$. The vector $W^*$ is the payoff of the portfolio that holds $\frac{1}{2}$ of each asset.
:::

## 직관

(1)의 세 자산은 평균이 클수록 분산도 큽니다. 서로 상관없으므로 $\mathsf{C}^{-1}$은 분산의 역수를 늘어놓은 행렬이고, $w_0$의 비중은 분산의 역수 $1 : \frac{1}{2} : \frac{1}{4}$에 비례합니다. 시끄러운 소리일수록 작게 섞는 것과 같습니다. 접점 포트폴리오는 여기에 초과수익을 곱한 $\frac{1}{2} : \frac{3}{4} : \frac{5}{8}$에 비례하므로 둘째와 셋째 자산의 비중이 커집니다.

(1)의 (iv)에서 베타는 $1 : 3 : 5$의 비이고 초과수익도 같은 비입니다. 접점 포트폴리오를 기준으로 삼았기 때문입니다.

(2)는 상대 위험회피도 $\gamma$가 커질수록 같은 $X$의 확실성 등가가 작아지는 것을 보입니다. $\gamma = 0$이면 평균 그대로입니다.

(3)은 상태마다 $\frac{p_k}{q_k}$배를 하는 규칙을 실제의 포트폴리오로 옮긴 것입니다.

세 계산의 수는 모두 이 항목에서 정한 것이며, 어떤 실제 자산의 수도 아닙니다.

## 증명

:::idea
앞 항목들의 식에 수를 넣습니다. (3)에서는 이득의 공간을 직접 구합니다.
:::

:::hint
(1)에서 $\mathsf{C}^{-1}\mathbf{1}_3 = \left(1, \frac{1}{2}, \frac{1}{4}\right)$와 $\mathsf{C}^{-1}\mu = \left(1, 1, \frac{3}{4}\right)$를 먼저 구하세요.
:::

:::proof
**(1)의 (i).** $\mathsf{C}$는 대칭행렬이고 $x \ne 0$이면 $\langle \mathsf{C}x, x \rangle = x_1^2 + 2x_2^2 + 4x_3^2 > 0$이므로 양의 정부호이다. $\mu$는 $\mathbf{1}_3$의 실수배가 아니다. $\mathsf{C}^{-1}\mathbf{1}_3 = \left(1, \frac{1}{2}, \frac{1}{4}\right)$이고 $\mathsf{C}^{-1}\mu = \left(1, 1, \frac{3}{4}\right)$이므로
$$
\begin{aligned}
a &= 1 + \tfrac{1}{2} + \tfrac{1}{4} = \tfrac{7}{4}, \\
b &= 1 + 1 + \tfrac{3}{4} = \tfrac{11}{4}, \\
c &= 1 + 2 + \tfrac{9}{4} = \tfrac{21}{4}, \\
\Delta &= \tfrac{147}{16} - \tfrac{121}{16} = \tfrac{13}{8}
\end{aligned}
$$
이다. 효율적 투자선의 (2)에 의해 $w_0 = \frac{4}{7}\left(1, \frac{1}{2}, \frac{1}{4}\right)$이고 평균은 $\frac{b}{a} = \frac{11}{7}$, 분산은 $\frac{1}{a} = \frac{4}{7}$이다.

**(1)의 (ii).** 효율적 투자선의 (1)에 의해 $V(e) = \frac{8}{13}\left(\frac{7}{4}e^2 - \frac{11}{2}e + \frac{21}{4}\right) = \frac{1}{13}(14e^2 - 44e + 42)$이고 $V(2) = \frac{56 - 88 + 42}{13} = \frac{10}{13}$이다. $e = 2$이면 $c - be = -\frac{1}{4}$, $ae - b = \frac{3}{4}$이므로 두 계수는 $-\frac{2}{13}$와 $\frac{6}{13}$이고
$$
\begin{aligned}
w(2) &= -\tfrac{2}{13}\left(1, \tfrac{1}{2}, \tfrac{1}{4}\right) + \tfrac{6}{13}\left(1, 1, \tfrac{3}{4}\right) \\
&= \left(\tfrac{4}{13}, \tfrac{5}{13}, \tfrac{4}{13}\right)
\end{aligned}
$$
이다.

**(1)의 (iii).** $\nu = \left(\frac{1}{2}, \frac{3}{2}, \frac{5}{2}\right)$이고 $\mathsf{C}^{-1}\nu = \left(\frac{1}{2}, \frac{3}{4}, \frac{5}{8}\right)$이므로 $\delta = \frac{15}{8}$, $\kappa = \frac{1}{4} + \frac{9}{8} + \frac{25}{16} = \frac{47}{16}$이다. 접점 포트폴리오의 (3)에 의해 $t = \frac{8}{15}\left(\frac{1}{2}, \frac{3}{4}, \frac{5}{8}\right) = \left(\frac{4}{15}, \frac{2}{5}, \frac{1}{3}\right)$이고, 초과수익은 $\frac{\kappa}{\delta} = \frac{47}{30}$, 평균은 $\frac{1}{2} + \frac{47}{30} = \frac{31}{15}$, 분산은 $\frac{\kappa}{\delta^2} = \frac{47}{16} \cdot \frac{64}{225} = \frac{188}{225}$이다. 그 항목의 (1)에 의해 샤프 비율의 가장 큰 값은 $\sqrt{\kappa}$이다.

**(1)의 (iv).** $\mathsf{C}t = \frac{8}{15}\nu = \left(\frac{4}{15}, \frac{4}{5}, \frac{4}{3}\right)$이므로 베타는 이것을 $\frac{188}{225}$로 나눈 $\left(\frac{15}{47}, \frac{45}{47}, \frac{75}{47}\right)$이다. 여기에 $\frac{47}{30}$을 곱하면 $\left(\frac{1}{2}, \frac{3}{2}, \frac{5}{2}\right) = \nu$이다.

**(2)의 증명.** $\gamma = 0$이면 $L_0(x) = x$이므로 확실성 등가는 평균 $\frac{5}{2}$이다. $\gamma = \frac{1}{2}$이면 $L_{1/2}(x) = 2\sqrt{x}$이고 기대효용은 $\frac{1}{2}(2 + 4) = 3$이므로 $2\sqrt{c} = 3$에서 $c = \frac{9}{4}$이다. $\gamma = 1$이면 $\ln c = \frac{1}{2}(\ln 1 + \ln 4) = \ln 2$이므로 $c = 2$이다. $\gamma = 2$이면 $L_2(x) = -\frac{1}{x}$이고 기대효용은 $-\frac{1}{2}\left(1 + \frac{1}{4}\right) = -\frac{5}{8}$이므로 $c = \frac{8}{5}$이다.

**(3)의 증명.** 자산 $0$의 가격이 늘 $1$이므로 할인가격은 가격과 같다. 시기가 하나이므로 [[multi-period-market|여러 시기의 유한 시장]]의 (3)에 의해 $\mathcal{G}$는 자산 $1$의 가격의 변화 $\left(1, -\frac{1}{2}\right)$의 실수배 전체이다. $0$이 아닌 실수배는 두 성분의 부호가 다르므로 $G \ge 0$이고 $G \ne 0$인 $G \in \mathcal{G}$가 없고, 그 항목의 (4)에 의해 차익거래가 없다. 두 상태의 마지막 가격이 다르므로 마지막 역사가 다르다. $(1, 1)$과 $\left(1, -\frac{1}{2}\right)$는 $\mathbb{R}^2$의 모든 벡터를 일차결합으로 나타내므로 여러 시기의 완비 시장의 (1)에 의해 완비 시장이다.

위험중립 확률 $q$는 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (1)의 (나)에 의해 $q_1 - \frac{1}{2}q_2 = 0$이고 $q_1 + q_2 = 1$이므로 $\left(\frac{1}{3}, \frac{2}{3}\right)$이다. 기대효용의 최대화의 (3)과 (4)에 의해 $W^*_k = \frac{p_k}{q_k}$, 곧 $W^* = \left(\frac{3}{2}, \frac{3}{4}\right)$이고 최댓값은 $\frac{1}{2}\ln\frac{3}{2} + \frac{1}{2}\ln\frac{3}{4} = \frac{1}{2}\ln\frac{9}{8}$이다.

두 자산을 $\frac{1}{2}$씩 가지면 비용은 $\frac{1}{2} + \frac{1}{2} = 1$이고 보수는 $\left(\frac{1}{2} + 1, \frac{1}{2} + \frac{1}{4}\right) = \left(\frac{3}{2}, \frac{3}{4}\right)$이다.
:::

## 예시와 반례

:::example[두 펀드로 $w(1)$ 만들기]
(1)에서 $w(1) = (1 - t)w_0 + tw(2)$인 $t$를 찾아봅시다. 평균을 견주면 $\frac{11}{7} + \frac{3}{7}t = 1$이므로 $t = -\frac{4}{3}$입니다. 따라서 $w(1) = \frac{7}{3}w_0 - \frac{4}{3}w(2) = \left(\frac{12}{13}, \frac{2}{13}, -\frac{1}{13}\right)$입니다. 평균이 $1$이고 자산 $1$에 모두 넣은 비중보다 분산이 작습니다. 분산은 $V(1) = \frac{12}{13}$입니다.
:::

:::counterexample[로그 효용의 최적과 다른 포트폴리오]
(3)에서 금액 $1$을 모두 자산 $1$에 넣으면 보수는 $\left(2, \frac{1}{2}\right)$이고 기대효용은 $\frac{1}{2}\ln 2 + \frac{1}{2}\ln\frac{1}{2} = 0$입니다. 보수의 평균은 $\frac{5}{4}$로 $W^*$의 평균 $\frac{9}{8}$보다 크지만 로그 효용의 기댓값은 $\frac{1}{2}\ln\frac{9}{8} \approx 0.0589$보다 작습니다.
:::

## 확인 질문

:::check[(1)의 접점 포트폴리오 $t$는 $w(e)$ 가운데 어느 것인가요?]
평균이 $\frac{31}{15}$이므로 접점 포트폴리오의 (4)에 의해 $t = w\left(\frac{31}{15}\right)$입니다. $\frac{31}{15}$은 $\frac{11}{7}$보다 크므로 효율적인 비중입니다.
:::

:::check[(3)에서 $p = \left(\frac{1}{3}, \frac{2}{3}\right)$이면 최적인 벡터는 무엇인가요?]
$p = q$이므로 $W^* = (1, 1)$이고, 자산 $0$만 하나 갖는 포트폴리오의 보수입니다. 최댓값은 $\ln 1 = 0$입니다.
:::
