---
title: 이항 모형의 예
title_en: Examples of the Binomial Model
aliases: [세 시기의 이항 모형, three-period binomial model]
kind: proposition
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 처음 가격이 8 이고 한 시기에 두 배나 절반이 되는 세 시기의 이항 모형에서, 콜과 풋의 가격과 복제하는 전략을 모든 마디에서 구한다. 이자가 없을 때에는 장벽이 있는 콜과, 지금까지의 최고가와 마지막 가격의 차를 주는 청구권을 모든 마디에서 계산한다.
requires: [binomial-model, pricing-in-the-binomial-model, path-dependent-claims, barrier-and-lookback-options, put-call-parity-and-bounds, real-number-arithmetic]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, 4.3 The Multi-Period Binomial Model (p.14–15)"
    checked: original
    note: "출처는 세 시기의 모형에서 콜의 가격을 마디마다 거꾸로 셈해 그림으로 적고, 복제하는 전략은 질문으로 남긴다(p.15). 이 항목은 다른 수로 같은 계산을 하고 복제하는 전략까지 적는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Example 3.2.2 (p.51–52); 3.3 Exercises, Exercise 3.11 (p.64–65); 11.1절 Parity Relations (p.150)"
    checked: original
    note: "Example 3.2.2 는 두 시기의 콜의 가격과 주식의 양을 마디마다 구한다. (1)이 같은 방법이다. (4)에서 넉인 청구권의 가격을 얻는 마지막 셈은 식 (11.1)을 쓴 것이다. (1)–(3)의 u, d, R 는 출처의 Exercise 3.11 과 같고 처음 가격, 시기의 수, 보수가 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[binomial-model|이항 모형]]에서 $S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $N = 3$이라 하자. 주식의 가격은 시각 $1$에 $16$, $4$, 시각 $2$에 $32$, $8$, $2$, 시각 $3$에 $64$, $16$, $4$, $1$ 가운데 하나이다. 가격과 복제는 [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 것이고, $v_t$와 $\Delta_t$는 그 항목의 (2)의 것이다. $\Delta_t(s)$는 시각 $t$의 주식 가격이 $s$일 때 시각 $t$부터 $t + 1$까지 갖는 주식의 양이다.

(1)–(3)에서는 $R = \frac{5}{4}$이고 $\hat{p} = \frac{1}{2}$이다.

1. (**콜**) 보수가 $(S_3 - 10)^+$인 청구권에서
   $$
   \begin{aligned}
   v_2(32) &= 24, & v_2(8) &= \tfrac{12}{5}, \\
   v_2(2) &= 0, \\
   v_1(16) &= \tfrac{264}{25}, & v_1(4) &= \tfrac{24}{25}, \\
   v_0(8) &= \tfrac{576}{125}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   \Delta_0(8) &= \tfrac{4}{5}, \\
   \Delta_1(16) &= \tfrac{9}{10}, & \Delta_1(4) &= \tfrac{2}{5}, \\
   \Delta_2(32) &= 1, & \Delta_2(8) &= \tfrac{1}{2}, \\
   \Delta_2(2) &= 0
   \end{aligned}
   $$
   이다.
2. (풋) 보수가 $(10 - S_3)^+$인 청구권에서
   $$
   \begin{aligned}
   v_2(32) &= 0, & v_2(8) &= \tfrac{12}{5}, \\
   v_2(2) &= 6, \\
   v_1(16) &= \tfrac{24}{25}, & v_1(4) &= \tfrac{84}{25}, \\
   v_0(8) &= \tfrac{216}{125}
   \end{aligned}
   $$
   이고, 모든 마디에서 풋의 $\Delta_t$는 콜의 $\Delta_t$에서 $1$을 뺀 것이다.
3. (두 확률) $\tilde{p} = \hat{p}u/R = \frac{4}{5}$이고
   $$
   \begin{aligned}
   P_{\tilde{p}}(S_3 > 10) &= \tfrac{112}{125}, \\
   P_{\hat{p}}(S_3 > 10) &= \tfrac{1}{2}
   \end{aligned}
   $$
   이다. 여기서 $P_p$는 이항 모형의 가격과 복제의 (4)의 것이다. 따라서 콜의 가격은 $8 \cdot \frac{112}{125} - 10 \cdot \frac{64}{125} \cdot \frac{1}{2} = \frac{576}{125}$이다.

(4)와 (5)에서는 $R = 1$이고 $\hat{p} = \frac{1}{3}$이다.

4. (**장벽이 있는 콜**) 장벽이 $16$이고 보수가 $(s - 1)^+$인 [[barrier-and-lookback-options|넉아웃 청구권]]을 생각하자. 아직 $16$에 닿지 않은 마디에서 가격은, 시각 $2$의 주식 가격이 $8$일 때 $2$, $2$일 때 $1$, 시각 $1$의 주식 가격이 $4$일 때 $\frac{4}{3}$, 시각 $0$에 $\frac{8}{9}$이다. 이 마디에서 복제하는 전략이 갖는 주식의 양은 차례로 $-\frac{1}{4}$, $1$, $\frac{1}{6}$, $-\frac{1}{9}$이다. 넉인 청구권의 시각 $0$의 가격은 $\frac{55}{9}$이고 보수가 $(S_3 - 1)^+$인 청구권의 시각 $0$의 가격은 $7$이다.
5. (**최고가와 마지막 가격의 차**) 보수가 $\max\{S_t : 0 \le t \le 3\} - S_3$인 청구권의 시각 $t$의 가격은 $x = S_t$와 지금까지의 최고가 $y$의 함수 $w_t(x, y)$이고
   $$
   \begin{aligned}
   w_2(32, 32) &= \tfrac{32}{3}, & w_2(8, 16) &= 8, \\
   w_2(8, 8) &= \tfrac{8}{3}, & w_2(2, 8) &= 6, \\
   w_1(16, 16) &= \tfrac{80}{9}, & w_1(4, 8) &= \tfrac{44}{9}, \\
   w_0(8, 8) &= \tfrac{56}{9}
   \end{aligned}
   $$
   이다. 처음에 갖는 주식의 양은 $\frac{1}{3}$이다.
:::

:::english
In the binomial model let $S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $N = 3$. The stock price is one of $16$, $4$ at time $1$, one of $32$, $8$, $2$ at time $2$, and one of $64$, $16$, $4$, $1$ at time $3$. Prices, replication, and the functions $v_t$ and $\Delta_t$ are those of the entry on pricing and replication in the binomial model. $\Delta_t(s)$ is the amount of stock held from time $t$ to $t + 1$ when the stock price at time $t$ is $s$.

In (1)–(3), $R = \frac{5}{4}$ and $\hat{p} = \frac{1}{2}$.

1. (**Call**) For the claim with payoff $(S_3 - 10)^+$,
   $$
   \begin{aligned}
   v_2(32) &= 24, & v_2(8) &= \tfrac{12}{5}, \\
   v_2(2) &= 0, \\
   v_1(16) &= \tfrac{264}{25}, & v_1(4) &= \tfrac{24}{25}, \\
   v_0(8) &= \tfrac{576}{125}
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   \Delta_0(8) &= \tfrac{4}{5}, \\
   \Delta_1(16) &= \tfrac{9}{10}, & \Delta_1(4) &= \tfrac{2}{5}, \\
   \Delta_2(32) &= 1, & \Delta_2(8) &= \tfrac{1}{2}, \\
   \Delta_2(2) &= 0.
   \end{aligned}
   $$
2. (Put) For the claim with payoff $(10 - S_3)^+$,
   $$
   \begin{aligned}
   v_2(32) &= 0, & v_2(8) &= \tfrac{12}{5}, \\
   v_2(2) &= 6, \\
   v_1(16) &= \tfrac{24}{25}, & v_1(4) &= \tfrac{84}{25}, \\
   v_0(8) &= \tfrac{216}{125},
   \end{aligned}
   $$
   and at every node the put's $\Delta_t$ is the call's $\Delta_t$ minus $1$.
3. (The two probabilities) $\tilde{p} = \hat{p}u/R = \frac{4}{5}$ and
   $$
   \begin{aligned}
   P_{\tilde{p}}(S_3 > 10) &= \tfrac{112}{125}, \\
   P_{\hat{p}}(S_3 > 10) &= \tfrac{1}{2}.
   \end{aligned}
   $$
   Here $P_p$ is that of (4) of that entry. Hence the price of the call is $8 \cdot \frac{112}{125} - 10 \cdot \frac{64}{125} \cdot \frac{1}{2} = \frac{576}{125}$.

In (4) and (5), $R = 1$ and $\hat{p} = \frac{1}{3}$.

4. (**A call with a barrier**) Consider the knock-out claim with barrier $16$ and payoff $(s - 1)^+$. At the nodes that have not yet touched $16$ its price is $2$ at time $2$ when the stock price is $8$, $1$ when it is $2$, $\frac{4}{3}$ at time $1$ when the stock price is $4$, and $\frac{8}{9}$ at time $0$. At these nodes the replicating strategy holds $-\frac{1}{4}$, $1$, $\frac{1}{6}$, $-\frac{1}{9}$ of the stock, in this order. The price at time $0$ of the knock-in claim is $\frac{55}{9}$, and that of the claim with payoff $(S_3 - 1)^+$ is $7$.
5. (**The highest price minus the last price**) The price at time $t$ of the claim with payoff $\max\{S_t : 0 \le t \le 3\} - S_3$ is a function $w_t(x, y)$ of $x = S_t$ and the highest price $y$ so far, and
   $$
   \begin{aligned}
   w_2(32, 32) &= \tfrac{32}{3}, & w_2(8, 16) &= 8, \\
   w_2(8, 8) &= \tfrac{8}{3}, & w_2(2, 8) &= 6, \\
   w_1(16, 16) &= \tfrac{80}{9}, & w_1(4, 8) &= \tfrac{44}{9}, \\
   w_0(8, 8) &= \tfrac{56}{9}.
   \end{aligned}
   $$
   The amount of stock held at the start is $\frac{1}{3}$.
:::

## 직관

다섯 계산이 모두 같은 일을 합니다. 마지막 시각의 보수를 적고, 한 시각 앞의 마디마다 다음 두 값을 $\hat{p}$와 $1 - \hat{p}$로 평균하고 $R$로 나눕니다. 주식의 양은 다음 두 값의 차를 다음 두 주식 가격의 차로 나눈 것입니다.

(1)의 콜에서 주식의 양은 가격이 오르면 늘고 내리면 줍니다. 장벽이 있는 콜은 다릅니다. 아직 장벽에 닿지 않았더라도 다음에 오르면 장벽에 닿는 마디에서는 오르는 쪽의 값이 $0$이므로, 내리는 쪽의 값이 양수이면 주식의 양이 음수입니다.

## 증명

:::idea
이항 모형의 가격과 복제의 (1), (2)의 식과 상태를 늘린 식을 마지막 시각부터 차례로 쓴다.
:::

:::hint
$R = \frac{5}{4}$일 때는 다음 두 값의 합에 $\frac{2}{5}$를 곱하고, $R = 1$일 때는 오른 쪽의 값과 내린 쪽의 값의 두 배를 더해 $3$으로 나눕니다.
:::

:::proof
**(1)의 증명.** $\hat{p} = (\frac{5}{4} - \frac{1}{2})/(2 - \frac{1}{2}) = \frac{1}{2}$이므로 $v_t(s) = \frac{2}{5}(v_{t+1}(2s) + v_{t+1}(s/2))$이다. 보수는 주식 가격 $64$, $16$, $4$, $1$에서 $54$, $6$, $0$, $0$이다. 따라서
$$
\begin{aligned}
v_2(32) &= \tfrac{2}{5} \cdot 60 = 24, \\
v_2(8) &= \tfrac{2}{5} \cdot 6 = \tfrac{12}{5}, \\
v_2(2) &= 0, \\
v_1(16) &= \tfrac{2}{5} \cdot \tfrac{132}{5} = \tfrac{264}{25}, \\
v_1(4) &= \tfrac{2}{5} \cdot \tfrac{12}{5} = \tfrac{24}{25}, \\
v_0(8) &= \tfrac{2}{5} \cdot \tfrac{288}{25} = \tfrac{576}{125}
\end{aligned}
$$
이다. $\Delta_t(s) = (v_{t+1}(2s) - v_{t+1}(s/2))/(\frac{3}{2}s)$이므로 $\Delta_0(8) = \frac{240/25}{12} = \frac{4}{5}$, $\Delta_1(16) = \frac{108/5}{24} = \frac{9}{10}$, $\Delta_1(4) = \frac{12/5}{6} = \frac{2}{5}$, $\Delta_2(32) = \frac{48}{48} = 1$, $\Delta_2(8) = \frac{6}{12} = \frac{1}{2}$, $\Delta_2(2) = 0$이다.

**(2)의 증명.** 보수는 차례로 $0$, $0$, $6$, $9$이다. 따라서 $v_2$의 값은 $0$, $\frac{2}{5} \cdot 6 = \frac{12}{5}$, $\frac{2}{5} \cdot 15 = 6$이고, $v_1(16) = \frac{2}{5} \cdot \frac{12}{5} = \frac{24}{25}$, $v_1(4) = \frac{2}{5} \cdot \frac{42}{5} = \frac{84}{25}$, $v_0(8) = \frac{2}{5} \cdot \frac{108}{25} = \frac{216}{125}$이다. 콜의 보수에서 풋의 보수를 뺀 것은 $S_3 - 10$이고, 이것은 주식 하나와 현금으로 복제된다. 복제하는 전략은 하나뿐이고 보수에 관하여 선형이므로 콜의 주식의 양에서 풋의 주식의 양을 뺀 것은 모든 마디에서 $1$이다.

**(3)의 증명.** $\tilde{p} = \frac{1}{2} \cdot 2 \cdot \frac{4}{5} = \frac{4}{5}$이다. $S_3 > 10$인 것은 정확히 두 번 이상 오른 것이므로 그 확률은 오를 확률이 $\frac{4}{5}$일 때 $3 \cdot \frac{16}{25} \cdot \frac{1}{5} + \frac{64}{125} = \frac{112}{125}$이고 $\frac{1}{2}$일 때 $\frac{3}{8} + \frac{1}{8} = \frac{1}{2}$이다. 이항 모형의 가격과 복제의 (4)에 넣으면 $\frac{896}{125} - \frac{320}{125} = \frac{576}{125}$이다.

**(4)의 증명.** $\hat{p} = (1 - \frac{1}{2})/(2 - \frac{1}{2}) = \frac{1}{3}$이다. 상태를 주식 가격과 $16$에 닿은 적이 있는지로 두면 [[path-dependent-claims|경로에 달린 청구권과 상태 늘리기]]의 (1)을 쓸 수 있다. 닿은 적이 있는 상태에서 넉아웃 청구권의 가격은 $0$이다. 닿지 않은 상태에서, 시각 $2$의 주식 가격이 $8$이면 다음에 오를 때 $0$, 내릴 때 $4 - 1 = 3$이므로 가격은 $\frac{2 \cdot 3}{3} = 2$이고 주식의 양은 $\frac{0 - 3}{16 - 4} = -\frac{1}{4}$이다. 주식 가격이 $2$이면 다음 값이 $3$과 $0$이므로 가격은 $1$이고 주식의 양은 $\frac{3}{4 - 1} = 1$이다. 시각 $1$에 $4$이면 다음 값이 $2$와 $1$이므로 가격은 $\frac{4}{3}$, 주식의 양은 $\frac{1}{8 - 2} = \frac{1}{6}$이다. 시각 $0$에는 다음 값이 $0$과 $\frac{4}{3}$이므로 가격은 $\frac{8}{9}$, 주식의 양은 $-\frac{4/3}{12} = -\frac{1}{9}$이다.

모든 상태에서 $S_3 \ge 1$이므로 $(S_3 - 1)^+ = S_3 - 1$이고 그 가격은 $8 - 1 = 7$이다. 장벽옵션과 최댓값 옵션의 (1)에 의해 넉인 청구권의 가격은 $7 - \frac{8}{9} = \frac{55}{9}$이다.

**(5)의 증명.** 상태를 $(S_t, \max\{S_j : 0 \le j \le t\})$로 둔다. 다음 상태는 $x' = 2x$나 $x' = x/2$에 대하여 $(x', \max\{y, x'\})$이므로 경로에 달린 청구권과 상태 늘리기의 (1)을 쓸 수 있고, $w_3(x, y) = y - x$이다. 따라서
$$
\begin{aligned}
w_2(32, 32) &= \tfrac{1}{3}(0 + 2 \cdot 16) = \tfrac{32}{3}, \\
w_2(8, 16) &= \tfrac{1}{3}(0 + 2 \cdot 12) = 8, \\
w_2(8, 8) &= \tfrac{1}{3}(0 + 2 \cdot 4) = \tfrac{8}{3}, \\
w_2(2, 8) &= \tfrac{1}{3}(4 + 2 \cdot 7) = 6, \\
w_1(16, 16) &= \tfrac{1}{3}\bigl(\tfrac{32}{3} + 2 \cdot 8\bigr) = \tfrac{80}{9}, \\
w_1(4, 8) &= \tfrac{1}{3}\bigl(\tfrac{8}{3} + 2 \cdot 6\bigr) = \tfrac{44}{9}, \\
w_0(8, 8) &= \tfrac{1}{3}\bigl(\tfrac{80}{9} + \tfrac{88}{9}\bigr) = \tfrac{56}{9}
\end{aligned}
$$
이다. 처음에 갖는 주식의 양은 $\frac{80/9 - 44/9}{16 - 4} = \frac{1}{3}$이다.
:::

## 예시와 반례

:::example[콜을 복제하는 전략을 따라가기]
(1)에서 처음에 $\frac{576}{125}$를 가지고 주식을 $\frac{4}{5}$만큼 사면 $\frac{32}{5} = \frac{800}{125}$이 들므로 현금을 $\frac{224}{125}$만큼 빌립니다. 가격이 $16$으로 오르면 가치는 $\frac{64}{5} - \frac{224}{125} \cdot \frac{5}{4} = \frac{320}{25} - \frac{56}{25} = \frac{264}{25}$이고, $4$로 내리면 $\frac{16}{5} - \frac{56}{25} = \frac{24}{25}$입니다. 둘 다 표의 값입니다.
:::

:::example[반사 원리로 다시 계산하기]
(4)의 넉인 청구권을 장벽옵션과 최댓값 옵션의 (2)로 계산합니다. $r = \frac{1}{2}$, $b = 1$입니다. $s_3 \ge 1$인 쪽은 $63 \cdot \frac{1}{27} + 15 \cdot \frac{6}{27} = \frac{153}{27}$이고, $s_3 < -1$인 경로는 세 번 다 내린 것뿐이며 $u^2S_3 = 4$이므로 $\frac{1}{2} \cdot \frac{8}{27} \cdot 3 = \frac{12}{27}$입니다. 합은 $\frac{165}{27} = \frac{55}{9}$입니다.
:::

:::counterexample[보수가 단조증가이면 주식의 양이 늘 $0$ 이상이라는 말]
마지막 가격만의 보수에서는 맞습니다. (4)의 넉아웃 청구권은 $g(s) = (s - 1)^+$이 단조증가이지만 처음에 갖는 주식의 양이 $-\frac{1}{9}$입니다. 가격이 오르면 지급이 사라지므로 보수가 경로 전체에 달려 있기 때문입니다.
:::

## 확인 질문

:::check[(1)의 모형에서 행사가격이 $10$인 콜과 풋의 가격의 차를 표 없이 구할 수 있습니까?]
$S_0 - KR^{-3} = 8 - 10 \cdot \frac{64}{125} = \frac{360}{125}$입니다. $\frac{576}{125} - \frac{216}{125}$와 같습니다.
:::

:::check[(5)의 청구권의 보수는 음수일 수 있습니까? 가격은 어떻습니까?]
최고가에는 마지막 가격도 들어가므로 보수는 $0$ 이상입니다. 가격은 보수의 가중평균을 $R^3 = 1$로 나눈 것이므로 역시 $0$ 이상입니다.
:::
