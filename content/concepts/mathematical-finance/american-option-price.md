---
title: 미국형 옵션의 가격
title_en: The Price of an American Option
aliases: [미국형 옵션, 미국형 청구권, American option, American claim, 조기 행사]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G40"]
level: undergrad
summary: 행사할 때를 가진 사람이 정하는 계약을 미국형 청구권이라 한다. 차익거래가 없는 완비 시장에서, 할인한 보수의 스넬 포락의 처음 값이 어느 때 행사해도 보수를 내줄 수 있는 전략의 가장 작은 비용이고, 가격이 이 값과 다르면 한쪽이 잃지 않고 얻는 거래가 있음을 증명한다.
requires: [multi-period-market, fundamental-theorem-multi-period, arbitrage-free-price-process, complete-multi-period-market, snell-envelope, optimal-stopping-in-finite-time, finite-supermartingale, finite-martingale, optional-stopping-theorem, conditional-expectation-as-a-function, expectation, linearity-of-expectation]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 15 의 (b)와 그 증명 (p.25–26)"
    checked: original
    note: "출처는 완비 시장에서 미국형 증권의 가격이 할인한 보수의 최적 정지의 값이라고 진술하고, 가격이 다르면 차익거래가 된다는 것을 말로 설명한 뒤 자세한 것을 연습문제로 남긴다. 두브 분해의 마팅게일 부분을 복제한다는 착상이 출처에 있다. 이 항목은 파는 쪽과 사는 쪽의 거래를 나누어 진술하고 증명한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/AmericanHedge.lean, bermudanPrice_isLeast_exerciseSuperhedge (166행), americanPrice_isLeast_exerciseSuperhedge (194행); MathFinLib/Pricing/ExerciseSuperhedge.lean, exists_exerciseSuperhedge_of_isCompleteMarket (170행)"
    checked: original
    note: "194행은 이항 모형의 미국형 풋에서, 166행은 이항 모형의 일반의 보수와 행사할 수 있는 시각의 집합에서 가격이 가장 싼 대비의 비용이라고 진술하며 (1)에 해당한다. 170행은 완비 시장에서 처음 만나는 시각까지 꺼내 쓰는 돈이 없는 대비가 있다는 것으로 (1)의 (i)에 해당한다. 출처의 대비는 도중에 돈을 꺼내 쓰는 것을 허용하고, 이 항목의 대비는 자기조달 거래 전략이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 3.2.3, 식 (3.14), (3.15), Example 3.2.5 (p.58–59)"
    checked: original
    note: "이항 모형에서 미국형 옵션을 판 사람의 거래를 적고, 가진 사람이 행사하지 않으면 판 사람에게 돈이 남는 것을 두 시기의 풋으로 계산한다. 예시 '두 시기의 풋'과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장, 상태의 집합 $\Omega$, 역사의 자료 $Z_0, \dots, Z_N$, 가격 $S^i_t$, 자기조달 거래 전략 $\theta$와 그 가치 $V_t(\theta)$는 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, 완비 시장은 [[complete-multi-period-market|여러 시기의 완비 시장]]의 것이다. 시장에 차익거래가 없고 완비라고 하자. 완비 시장의 정의에서처럼 서로 다른 상태는 마지막 역사가 다르다. 이때 위험중립 확률은 하나뿐이고 그것을 $q$로, $(\Omega, q)$ 위의 기댓값을 $\mathbb{E}_q$로 쓴다([[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]). 모든 상태에서 $q > 0$이다.

멈춤 시각과 멈춘 값은 [[optional-stopping-theorem|선택적 멈춤 정리]]의 것, 적응된 열과 두브 분해는 [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 것이다. 멈춤 시각 $\tau$와 $\theta$에 대하여 $V_\tau(\theta)$는 $V_0(\theta), \dots, V_N(\theta)$의 $\tau$에서의 멈춘 값이다.

**미국형 청구권.** 적응된 열 $Y_0, \dots, Y_N$을 **미국형 청구권**(American claim)이라 한다. 가진 사람이 멈춤 시각 $\tau$를 골라 시각 $\tau$에 $Y_\tau$를 받는 계약을 뜻하고, $\tau$를 고르는 것을 **행사한다**고 한다. $Y_t$는 음수여도 된다. 행사하지 않아도 되는 계약은 $Y_N$을 $0$ 이상으로 두어 나타낸다. 마지막 시각에만 행사할 수 있는 계약은 청구권 $Y_N$이고, 이것을 **유럽형**이라 한다.

$(\Omega, q)$ 위에서 $Y_0/S^0_0, \dots, Y_N/S^0_N$의 [[snell-envelope|스넬 포락]]을 $U_0, \dots, U_N$이라 하고
$$
\Pi_t = S^0_tU_t \quad (0 \le t \le N)
$$
로 둔다. $\Pi_t$를 시각 $t$까지 행사하지 않은 미국형 청구권의 시각 $t$의 **가격**이라 한다. $\Pi_0$은 실수이다. $\tau_0$은 [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 것, 곧 $U_t = Y_t/S^0_t$인 가장 작은 $t$이다.

다음이 성립한다.

1. (**가장 싼 대비**)
   - (i) $V_0(\theta^{\ast}) = \Pi_0$이고 $0 \le t \le N$인 모든 $t$에서 $V_t(\theta^{\ast}) \ge \Pi_t \ge Y_t$인 자기조달 거래 전략 $\theta^{\ast}$가 있다. 이 $\theta^{\ast}$는 $V_{\tau_0}(\theta^{\ast}) = Y_{\tau_0}$도 만족하게 잡을 수 있다.
   - (ii) 자기조달 거래 전략 $\theta$가 모든 $t$에서 $V_t(\theta) \ge Y_t$이면, 모든 $t$에서 $V_t(\theta) \ge \Pi_t$이다. 특히 $V_0(\theta) \ge \Pi_0$이다.
2. (최적 정지의 값) 모든 멈춤 시각 $\tau$에서 $S^0_0\,\mathbb{E}_q(Y_\tau/S^0_\tau) \le \Pi_0$이고, $\tau = \tau_0$에서 등호가 성립한다. 또 모든 $t$에서 $\Pi_t \ge S^0_t\,\mathbb{E}_q(Y_N/S^0_N \mid Z_{\le t})$이다. 곧 미국형의 가격은 유럽형의 가격 이상이다.
3. (**다른 가격에서의 거래**) $c$가 실수라 하자.
   - (i) $c > \Pi_0$이면, $V_0(\theta) = c$이고 모든 $t$에서 $V_t(\theta) > Y_t$인 자기조달 거래 전략 $\theta$가 있다. 곧 $c$를 받고 판 사람은 언제 행사되든 보수를 내주고 남는다.
   - (ii) $c < \Pi_0$이면, $V_0(\theta) = -c$이고 $V_{\tau_0}(\theta) + Y_{\tau_0} > 0$인 자기조달 거래 전략 $\theta$가 있다. 곧 $c$를 빌려 산 사람은 $\tau_0$에 행사해 갚고 남는다.
   - (iii) $c = \Pi_0$이면 어느 쪽에도 그런 거래가 없다. $V_0(\theta) = \Pi_0$이고 모든 $t$에서 $V_t(\theta) \ge Y_t$인 자기조달 거래 전략에서는 $V_{\tau_0}(\theta) = Y_{\tau_0}$이다. $V_0(\theta) = -\Pi_0$이고 $V_\tau(\theta) + Y_\tau \ge 0$인 자기조달 거래 전략과 멈춤 시각 $\tau$에서는 $V_\tau(\theta) + Y_\tau = 0$이다.
:::

:::english
Finite markets, the set of states $\Omega$, history data $Z_0, \dots, Z_N$, prices $S^i_t$, self-financing trading strategies $\theta$, and their values $V_t(\theta)$ are as in the entry on finite markets with several periods, and complete markets are as in the entry on complete multi-period markets. Assume that the market has no arbitrage and is complete. As in the definition of a complete market, different states have different final histories. Then there is exactly one risk-neutral probability, which we write $q$, and $\mathbb{E}_q$ denotes the expected value on $(\Omega, q)$ (see the entry on the multi-period fundamental theorem of asset pricing). We have $q > 0$ at every state.

Stopping times and stopped values are as in the entry on the optional stopping theorem; adapted sequences and the Doob decomposition are as in the entry on finite-time supermartingales and the Doob decomposition. For a stopping time $\tau$ and $\theta$, $V_\tau(\theta)$ is the stopped value of $V_0(\theta), \dots, V_N(\theta)$ at $\tau$.

**American claims.** An adapted sequence $Y_0, \dots, Y_N$ is called an **American claim**. It stands for a contract whose holder chooses a stopping time $\tau$ and receives $Y_\tau$ at time $\tau$; choosing $\tau$ is called **exercising**. $Y_t$ may be negative. A contract that need not be exercised is represented by taking $Y_N$ to be nonnegative. A contract that can be exercised only at the last time is the claim $Y_N$, and is called **European**.

Let $U_0, \dots, U_N$ be the Snell envelope of $Y_0/S^0_0, \dots, Y_N/S^0_N$ on $(\Omega, q)$ and put
$$
\Pi_t = S^0_tU_t \quad (0 \le t \le N).
$$
$\Pi_t$ is called the **price** at time $t$ of the American claim not exercised before time $t$. $\Pi_0$ is a real number. $\tau_0$ is as in the entry on optimal stopping in finite time, that is, the least $t$ with $U_t = Y_t/S^0_t$.

The following hold.

1. (**The cheapest hedge**)
   - (i) There is a self-financing trading strategy $\theta^{\ast}$ with $V_0(\theta^{\ast}) = \Pi_0$ and $V_t(\theta^{\ast}) \ge \Pi_t \ge Y_t$ for all $t$ with $0 \le t \le N$. It can be chosen so that also $V_{\tau_0}(\theta^{\ast}) = Y_{\tau_0}$.
   - (ii) If a self-financing trading strategy $\theta$ satisfies $V_t(\theta) \ge Y_t$ for all $t$, then $V_t(\theta) \ge \Pi_t$ for all $t$. In particular $V_0(\theta) \ge \Pi_0$.
2. (The value of optimal stopping) $S^0_0\,\mathbb{E}_q(Y_\tau/S^0_\tau) \le \Pi_0$ for all stopping times $\tau$, with equality for $\tau = \tau_0$. Also $\Pi_t \ge S^0_t\,\mathbb{E}_q(Y_N/S^0_N \mid Z_{\le t})$ for all $t$; that is, the American price is at least the European price.
3. (**Trades at other prices**) Let $c$ be a real number.
   - (i) If $c > \Pi_0$, there is a self-financing trading strategy $\theta$ with $V_0(\theta) = c$ and $V_t(\theta) > Y_t$ for all $t$. That is, whoever sells for $c$ can pay the reward whenever the claim is exercised and has something left.
   - (ii) If $c < \Pi_0$, there is a self-financing trading strategy $\theta$ with $V_0(\theta) = -c$ and $V_{\tau_0}(\theta) + Y_{\tau_0} > 0$. That is, whoever borrows $c$ and buys can exercise at $\tau_0$, repay, and has something left.
   - (iii) If $c = \Pi_0$, neither side has such a trade. For a self-financing trading strategy with $V_0(\theta) = \Pi_0$ and $V_t(\theta) \ge Y_t$ for all $t$, we have $V_{\tau_0}(\theta) = Y_{\tau_0}$. For a self-financing trading strategy and a stopping time $\tau$ with $V_0(\theta) = -\Pi_0$ and $V_\tau(\theta) + Y_\tau \ge 0$, we have $V_\tau(\theta) + Y_\tau = 0$.
:::

## 직관

유럽형 계약을 판 사람은 마지막 시각의 보수만 준비하면 됩니다. 미국형 계약을 판 사람은 상대가 언제 행사할지 모르므로 매 시각 보수 이상을 가지고 있어야 합니다. 그런 준비에 드는 가장 작은 돈이 $\Pi_0$입니다.

준비하는 방법은 두브 분해가 알려 줍니다. 할인한 가격 $U_t$는 상방 마팅게일이라 자기조달 전략의 할인한 가치, 곧 마팅게일로 정확히 따라갈 수 없을 때가 있습니다. 그래서 $U = M - A$의 마팅게일 부분 $M$을 따라갑니다. 그러면 할인한 금액으로 볼 때 가진 돈은 언제나 $U_t$보다 $A_t$만큼 많습니다. $A_t$는 상대가 행사하는 편이 나은 때를 지나쳤기 때문에 생긴 여유입니다. 상대가 그런 때를 지나치지 않으면 여유는 생기지 않고, $\tau_0$에 행사하면 정확히 $0$이 남습니다.

여기서 "잃지 않는다"와 "남는다"는 모형 안의 모든 상태에서 성립하는 부등식입니다.

## 증명

:::idea
완비 시장이므로 $S^0_NM_N$을 복제할 수 있고, 그 전략의 할인한 가치는 모든 시각에 $M_t$입니다. 나머지는 $U = M - A$와 선택적 멈춤 정리에서 나옵니다.
:::

:::hint
자기조달 전략의 할인한 가치는 마팅게일이므로 상방 마팅게일이기도 합니다. (1)의 (ii)에는 스넬 포락이 가장 작은 상방 마팅게일이라는 것을 쓰세요.
:::

:::proof
$U_0, \dots, U_N$의 두브 분해를 $M$, $A$라 하자. [[snell-envelope|스넬 포락]]의 (4)에 의해 $Y_t/S^0_t \le U_t \le M_t$이고 $M_0 = U_0$이다. 자기조달 거래 전략 $\theta$의 $V_t(\theta)/S^0_t$는 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (1)에 의해 $(\Omega, q)$ 위의 마팅게일이다. 그래서 [[optional-stopping-theorem|선택적 멈춤 정리]]의 (3)의 (i)에 의해 모든 멈춤 시각 $\tau$에서
$$
\mathbb{E}_q\Bigl(\frac{V_\tau(\theta)}{S^0_\tau}\Bigr) = \frac{V_0(\theta)}{S^0_0}
$$
이다. 이것을 (★)이라 하자.

**1의 증명.** (i) 시장이 완비이므로 청구권 $S^0_NM_N$을 복제하는 자기조달 거래 전략 $\theta^{\ast}$가 있다. [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 (2)와 $M$이 마팅게일이라는 것에 의해
$$
\frac{V_t(\theta^{\ast})}{S^0_t} = \mathbb{E}_q(M_N \mid Z_{\le t}) = M_t
$$
이다. 따라서 $V_0(\theta^{\ast}) = S^0_0M_0 = \Pi_0$이고 $V_t(\theta^{\ast}) = S^0_tM_t \ge S^0_tU_t = \Pi_t \ge Y_t$이다. [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 (1)의 (iii)에 의해 $\tau_0$은 최적이므로 그 (2)에 의해 $A_{\tau_0} = 0$이다. 그래서 $M_{\tau_0} = U_{\tau_0} = Y_{\tau_0}/S^0_{\tau_0}$이고 $V_{\tau_0}(\theta^{\ast}) = Y_{\tau_0}$이다.

(ii) $V_t(\theta)/S^0_t$는 마팅게일이므로 상방 마팅게일이고, 모든 $t$에서 $Y_t/S^0_t$ 이상이다. [[snell-envelope|스넬 포락]]의 (1)의 (ii)에 의해 $U_t$ 이상이고, $S^0_t > 0$을 곱하면 된다.

**2의 증명.** 첫 문장은 [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 (1)의 (iii)에 $S^0_0$을 곱한 것이다. $Z_0$이 상수함수이므로 $U_0$은 상수이고 $\mathbb{E}_q(U_0) = U_0$이다. $U$가 상방 마팅게일이므로 [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 (2)의 (ii)에 의해 $U_t \ge \mathbb{E}_q(U_N \mid Z_{\le t})$이고 $U_N = Y_N/S^0_N$이다.

**3의 증명.** 실수 $b$에 대하여 자산 $0$만 $b/S^0_0$만큼 모든 시각에 갖는 거래 전략은 자기조달이고 시각 $t$의 가치는 $bS^0_t/S^0_0$이다. 이것을 $\beta(b)$로 쓰자. 자기조달 거래 전략의 일차결합은 자기조달이고 그 가치는 가치의 일차결합이다([[multi-period-market|여러 시기의 유한 시장]]의 (1)의 (ii)).

(i) $\theta = \theta^{\ast} + \beta(c - \Pi_0)$으로 두면 $V_0(\theta) = c$이고 $V_t(\theta) = V_t(\theta^{\ast}) + (c - \Pi_0)S^0_t/S^0_0 > Y_t$이다.

(ii) $\theta = -\theta^{\ast} + \beta(\Pi_0 - c)$로 두면 $V_0(\theta) = -\Pi_0 + \Pi_0 - c = -c$이고, $V_{\tau_0}(\theta^{\ast}) = Y_{\tau_0}$이므로 $V_{\tau_0}(\theta) + Y_{\tau_0} = (\Pi_0 - c)S^0_{\tau_0}/S^0_0 > 0$이다.

(iii) 첫째 경우에 $B = (V_{\tau_0}(\theta) - Y_{\tau_0})/S^0_{\tau_0}$로 두면 $B \ge 0$이고, (★)과 (2)에 의해 $\mathbb{E}_q(B) = \Pi_0/S^0_0 - \Pi_0/S^0_0 = 0$이다. 둘째 경우에 $B = (V_\tau(\theta) + Y_\tau)/S^0_\tau$로 두면 $B \ge 0$이고 $\mathbb{E}_q(B) = -\Pi_0/S^0_0 + \mathbb{E}_q(Y_\tau/S^0_\tau) \le 0$이다. 어느 경우에나 $\mathbb{E}_q(B) = 0$이고, [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 (1)의 (v)에 의해 $B = 0$이다.
:::

## 예시와 반례

:::example[두 시기의 풋]
주식의 가격이 $8$에서 시작해 한 시기마다 두 배나 절반이 되고, 자산 $0$의 가격이 $1, \tfrac54, \tfrac{25}{16}$인 시장을 봅시다. 역사마다 다음 가격의 평균이 지금의 $\tfrac54$배가 되려면 두 갈래의 확률은 $\tfrac12$씩이어야 하고, 이 시장은 완비입니다. 행사가격이 $10$인 풋, 곧 $Y_t = (10 - S_t)^+$를 봅니다.

| 시각 | 주식의 가격 | $Y_t$ | 기다리는 값 | $\Pi_t$ |
|---|---|---|---|---|
| $2$ | $32$ / $8$ / $2$ | $0$ / $2$ / $8$ | | $0$ / $2$ / $8$ |
| $1$ | $16$ | $0$ | $\tfrac45$ | $\tfrac45$ |
| $1$ | $4$ | $6$ | $4$ | $6$ |
| $0$ | $8$ | $2$ | $\tfrac{68}{25}$ | $\tfrac{68}{25}$ |

기다리는 값은 다음 두 가격의 평균을 $\tfrac54$로 나눈 것입니다. 유럽형은 가격이 $4$인 마디에서 $6$이 아니라 $4$이므로 처음 값이 $\tfrac{48}{25}$입니다. $\theta^{\ast}$는 처음에 주식을 $(\tfrac45 - 6)/(16 - 4) = -\tfrac{13}{30}$만큼 갖습니다. 가격이 $4$가 되었는데 상대가 행사하지 않으면 $6 - 4 = 2$의 여유가 생깁니다.
:::

:::counterexample[마지막 시각의 보수만 준비하기]
위의 시장에서 유럽형 풋을 복제하는 전략은 처음에 $\tfrac{48}{25}$가 들고, 가격이 $4$가 된 시각 $1$의 가치는 $4$입니다. 그때 미국형 풋이 행사되면 $6$을 내주어야 하므로 모자랍니다. 마지막 시각의 보수를 맞추는 것만으로는 (1)의 조건 "모든 $t$에서 $V_t(\theta) \ge Y_t$"가 나오지 않습니다.
:::

:::counterexample[완비가 아닌 시장]
완비가 아니면 위험중립 확률이 여럿이어서 $\Pi_0$이 $q$마다 다를 수 있습니다. $N = 1$이고 $S^0_0 = S^0_1 = 1$이며 주식의 가격이 $2$에서 $1$, $2$, $3$ 가운데 하나로 가는 시장에서 $q$는 $(a, 1 - 2a, a)$, $0 < a < \tfrac12$입니다. $Y_0 = 0$, $Y_1 = (S_1 - 2)^+$이면 $U_0 = a$입니다.
:::

## 확인 질문

:::check[행사하지 않아도 되는 콜에서 마지막 보수를 음수가 될 수 있는 수로 두면 무엇이 달라지는가?]
이 항목의 계약은 늦어도 시각 $N$에는 $Y_N$을 받습니다. $Y_N = S_N - K$로 두면 $S_N < K$일 때 돈을 내야 하는 계약이 됩니다. 버릴 수 있는 콜은 $Y_N = (S_N - K)^+$로 나타냅니다.
:::

:::check[미국형 청구권을 판 사람이 가진 여유 V − Π 는 언제 늘어나는가?]
$V_t(\theta^{\ast}) - \Pi_t = S^0_tA_t$입니다. $A$가 늘어나는 것은 [[snell-envelope|스넬 포락]]의 (4)에 의해 행사하는 편이 기다리는 것보다 나았는데 행사되지 않은 때입니다. $A$가 그대로여도 $S^0_t$가 변하면 여유의 크기는 그 비율로 변합니다.
:::
