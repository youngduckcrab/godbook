---
title: 차익거래가 없는 가격 과정
title_en: Arbitrage-Free Price Process
aliases: [청구권, 복제, 복제 전략, 위험중립 가격, 여러 시기의 복제 판정, contingent claim, replication, attainable claim, risk-neutral pricing, arbitrage-free price]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 마지막 시각에 정해진 금액을 주는 청구권을 시장에 새로 들일 때 차익거래가 생기지 않는 가격 과정이 무엇인지를 정한다. 그것은 위험중립 확률로 할인한 보수의 조건부 기댓값을 취한 것 전체이다. 자기조달 전략으로 복제할 수 있는 청구권에서는 가격 과정이 하나뿐이고 복제하는 전략의 가치와 같으며, 복제할 수 있는지는 모든 위험중립 확률의 평균이 같은지로 판정한다.
requires: [multi-period-market, fundamental-theorem-multi-period, conditional-expectation-as-a-function, replication-and-completeness, finite-martingale]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 2.1 의 Definition 15, 16 (p.11), 2.2 의 Proposition 8, Remark 4 (p.11–12)"
    checked: original
    note: "Definition 15, 16 이 청구권과 복제이다. Remark 4 는 복제할 수 있는 증권의 할인한 가격을 마지막 할인한 값의 위험중립 기댓값으로 계산할 수 있다고 적고, (2)가 그것을 모든 시각에서 쓴 것이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.1절, Theorem 4.1.2 뒤의 식 (4.3) (p.69)"
    checked: original
    note: "출처는 식 (4.3)으로 값을 정하면 시장에 차익거래를 들이지 않는다고 말로 적는다. (3)은 이 방향과 그 역이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/AttainableClaims.lean, isAttainableClaim_iff_emmPrice_eq (192–195줄)"
    checked: original
    note: "상태가 유한 개인 여러 시기의 시장에서, 할인한 청구권을 복제할 수 있는 것과 모든 위험중립 확률에서 그 평균이 같은 것이 서로 같은 말이라는 정리이다. (1)의 둘째 판정에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장과 그 역사의 자료 $Z_0, \dots, Z_N$, 가격 $S^i_t$, 자기조달 거래 전략과 그 가치, 공간 $\mathcal{G}$, 모든 값이 $1$인 함수 $\mathbf{1}$은 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, 위험중립 확률의 집합 $\mathcal{M}$과 기댓값 $\mathbb{E}_q$는 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 것이다. $q \in \mathcal{M}$일 때 $\mathbb{E}_q(Y \mid Z_{\le t})$는 $(\Omega, q)$ 위의 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]이다. $q > 0$이므로 $\omega$에서의 값은 언제나 사건 $\{Z_{\le t} = Z_{\le t}(\omega)\}$가 주어졌을 때의 조건부 기댓값이다. 시장에 차익거래가 없다고 하자. 따라서 $\mathcal{M} \ne \emptyset$이다.

**청구권과 복제.** 시각 $N$까지로 정해지는 함수 $H : \Omega \to \mathbb{R}$를 **청구권**(contingent claim)이라 한다. 상태 $\omega$에서 시각 $N$에 $H(\omega)$를 준다는 뜻이고, 음수여도 된다. 자기조달 거래 전략 $\theta$가 $V_N(\theta) = H$이면 $\theta$가 $H$를 **복제한다**(replicates)고 하고, 그런 $\theta$가 있으면 $H$를 **복제할 수 있다**(attainable)고 한다. $N = 1$이고 $Z_1$이 모든 상태를 구별하면 [[replication-and-completeness|복제와 완비 시장]]의 복제와 같은 것이다.

**가격 과정을 더한 시장.** $H$가 청구권이고, $0 \le t \le N$마다 시각 $t$까지로 정해지는 함수 $W_t : \Omega \to \mathbb{R}$가 있어 $W_N = H$라 하자. 시장에 가격이 $W_0, \dots, W_N$인 자산을 번호 $d + 1$로 더한 것도 유한 시장이다. 이 시장에 차익거래가 없으면 $W_0, \dots, W_N$을 $H$의 **차익거래가 없는 가격 과정**(arbitrage-free price process)이라 한다.

다음이 성립한다. $H$는 청구권이다.

1. (복제의 판정) $H$를 복제할 수 있는 것은 정확히 어떤 실수 $a$와 $G \in \mathcal{G}$에서 $H/S^0_N = a\mathbf{1} + G$일 때이고, 또 정확히 $\mathbb{E}_q(H/S^0_N)$이 모든 $q \in \mathcal{M}$에서 같은 수일 때이다.
2. (복제하는 전략의 가치) $\theta$가 $H$를 복제하면 모든 $q \in \mathcal{M}$과 $0 \le t \le N$에서
   $$
   V_t(\theta) = S^0_t\,\mathbb{E}_q\Bigl(\frac{H}{S^0_N} \Bigm| Z_{\le t}\Bigr)
   $$
   이다. 따라서 $H$를 복제하는 모든 전략은 모든 시각에 가치가 같다.
3. (가격 과정의 모양) $H$의 차익거래가 없는 가격 과정은 정확히, $q \in \mathcal{M}$에 대하여
   $$
   W_t = S^0_t\,\mathbb{E}_q\Bigl(\frac{H}{S^0_N} \Bigm| Z_{\le t}\Bigr)
   $$
   를 $0 \le t \le N$에서 정한 것들이다. 특히 시각 $0$의 값 $W_0$으로 나타나는 수 전체의 집합은 $\{S^0_0\,\mathbb{E}_q(H/S^0_N) : q \in \mathcal{M}\}$이다.
4. (하나뿐인 경우) $H$의 차익거래가 없는 가격 과정이 하나뿐인 것은 정확히 $H$를 복제할 수 있을 때이다. 이때 그 가격 과정은 $H$를 복제하는 전략의 가치이다.
:::

:::english
We use the notation of multi-period finite markets (history data $Z_0, \dots, Z_N$, prices $S^i_t$, self-financing strategies and their values, the space $\mathcal{G}$, the constant function $\mathbf{1}$) and the set $\mathcal{M}$ of risk-neutral probabilities with expectations $\mathbb{E}_q$. For $q \in \mathcal{M}$, $\mathbb{E}_q(Y \mid Z_{\le t})$ is the conditional expectation as a function on $(\Omega, q)$; since $q > 0$, its value at $\omega$ is always the conditional expectation given the event $\{Z_{\le t} = Z_{\le t}(\omega)\}$. Assume that the market has no arbitrage, so that $\mathcal{M} \ne \emptyset$.

**Claims and replication.** A function $H : \Omega \to \mathbb{R}$ determined by time $N$ is called a **contingent claim**; it pays $H(\omega)$ at time $N$ in state $\omega$, and may be negative. A self-financing strategy $\theta$ with $V_N(\theta) = H$ **replicates** $H$, and $H$ is **attainable** if such a $\theta$ exists. If $N = 1$ and $Z_1$ distinguishes all states, this is replication in the one-period market.

**Adding a price process.** Let $H$ be a claim and $W_t : \Omega \to \mathbb{R}$, $0 \le t \le N$, functions determined by time $t$ with $W_N = H$. Adding to the market an asset with number $d + 1$ and prices $W_0, \dots, W_N$ gives again a finite market. If it has no arbitrage, $W_0, \dots, W_N$ is called an **arbitrage-free price process** of $H$.

Let $H$ be a claim.

1. (Criterion for replication) $H$ is attainable exactly when $H/S^0_N = a\mathbf{1} + G$ for some real $a$ and $G \in \mathcal{G}$, and also exactly when $\mathbb{E}_q(H/S^0_N)$ is the same number for all $q \in \mathcal{M}$.
2. (Value of a replicating strategy) If $\theta$ replicates $H$, then $V_t(\theta) = S^0_t\,\mathbb{E}_q(H/S^0_N \mid Z_{\le t})$ for all $q \in \mathcal{M}$ and $0 \le t \le N$. Hence all strategies replicating $H$ have the same value at all times.
3. (Form of the price processes) The arbitrage-free price processes of $H$ are exactly the processes $W_t = S^0_t\,\mathbb{E}_q(H/S^0_N \mid Z_{\le t})$, $0 \le t \le N$, with $q \in \mathcal{M}$. In particular the set of values $W_0$ at time $0$ that occur is $\{S^0_0\,\mathbb{E}_q(H/S^0_N) : q \in \mathcal{M}\}$.
4. (Uniqueness) $H$ has only one arbitrage-free price process exactly when $H$ is attainable. In that case this process is the value of a strategy replicating $H$.
:::

## 직관

새 계약을 시장에 들이는 일을 생각합니다. 계약은 시각 $N$에 $H$를 줍니다. 그 사이의 가격을 아무렇게나 적으면, 계약과 이미 있는 자산을 섞어 차익거래를 만들 수 있을지 모릅니다. 어떤 가격이 이것을 막는지가 이 항목의 물음입니다.

기본정리를 늘어난 시장에 쓰면 답이 바로 나옵니다. 차익거래가 없으려면 모든 자산의 할인가격을, 새 계약까지 포함해 한꺼번에 마팅게일로 만드는 확률이 있어야 합니다. 마팅게일은 마지막 값이 정해지면 앞의 값이 모두 조건부 평균으로 정해집니다. 그러므로 확률 $q$ 하나를 정할 때마다 가격 과정이 하나씩 나옵니다.

복제할 수 있는 계약은 재료를 이미 다 가지고 있는 요리와 같습니다. 똑같은 것을 만드는 데 드는 돈이 정해져 있으니 어느 $q$로 계산해도 값이 같습니다. 복제할 수 없으면 $q$에 따라 값이 달라지고, 차익거래가 없다는 조건만으로는 그 가운데 어느 것인지 정해지지 않습니다.

## 증명

:::idea
(1)은 모든 시기를 모은 한 시기의 시장에서 한 시기의 복제 판정을 쓴 것이다. (3)은 늘어난 시장에 기본정리를 쓴 것이다.
:::

:::hint
마지막 값이 $Y$인 마팅게일의 시각 $t$의 값은 $Y$의 조건부 기댓값이다.
:::

:::proof
$Y = H/S^0_N$으로 둔다. $q \in \mathcal{M}$이면 $q > 0$이므로 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 집합 $\Omega_{Z_{\le t}}$는 $\Omega$ 전체이다.

*마지막 값이 주어진 마팅게일.* $q \in \mathcal{M}$이고 $M_0, \dots, M_N$이 $(\Omega, q)$ 위의 마팅게일이며 $M_N = Y$이면 모든 $t$에서 $M_t = \mathbb{E}_q(Y \mid Z_{\le t})$이다. 실제로 $M_t$는 시각 $t$까지로 정해지므로 $Z_{\le t}$의 함수이고, [[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (iii)에 의해 모든 $h$에서 $\mathbb{E}_q(M_t\chi_{\{Z_{\le t} = h\}}) = \mathbb{E}_q(Y\chi_{\{Z_{\le t} = h\}})$이므로, 함수로서의 조건부 기댓값의 (1)의 (ii)에 의해 그렇다. 거꾸로 그 항목의 (8)의 (i)에 의해 $\mathbb{E}_q(Y \mid Z_{\le t})$들은 마팅게일이고, $Y$가 시각 $N$까지로 정해지므로 마지막 항은 $Y$이다.

**(1)** $L = \{a\mathbf{1} + G : a \in \mathbb{R},\ G \in \mathcal{G}\}$로 두면 $L$은 $\mathbb{R}^m$의 부분공간이다. [[multi-period-market|여러 시기의 유한 시장]]의 (3)에 의해 $L$은 자기조달 거래 전략 $\theta$의 $V_N(\theta)/S^0_N$ 전체의 집합이다. 따라서 $H$를 복제할 수 있는 것은 정확히 $Y \in L$일 때이다.

여러 시기의 유한 시장의 (6)의 한 시기 시장 $(\bar{S}, \bar{D})$에는 차익거래가 없고, 그 포트폴리오의 보수 전체의 집합은 $L$이다. 곧 $Y \in L$은 $Y$를 그 시장에서 복제할 수 있다는 말이다. [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (5)에 의해 그 시장의 상태가격 벡터 전체의 집합은 $\mathcal{M}$이다. 그러므로 [[replication-and-completeness|복제와 완비 시장]]의 (3)에 의해 $Y \in L$인 것은 정확히 $\langle q, Y \rangle = \mathbb{E}_q(Y)$가 모든 $q \in \mathcal{M}$에서 같은 수일 때이다.

**(2)** $V_0(\theta)/S^0_0, \dots, V_N(\theta)/S^0_N$은 여러 시기의 자산가격 기본정리의 (1)의 (다)에 의해 마팅게일이고 마지막 항이 $Y$이다. 위의 사실에서 결론이 나온다. 오른쪽에는 $\theta$가 없으므로 복제하는 모든 전략의 가치가 같다.

**(3)** 자산을 더한 시장의 상태와 역사의 자료, 자산 $0$은 그대로이므로 그 위험중립 확률은 정확히, $W_0/S^0_0, \dots, W_N/S^0_N$이 마팅게일인 $q \in \mathcal{M}$이다. 기본정리에 의해 차익거래가 없는 것은 정확히 이런 $q$가 있을 때이고, $W_N/S^0_N = Y$이므로 위의 사실에 의해 이것은 어떤 $q \in \mathcal{M}$에서 모든 $t$에 대해 $W_t/S^0_t = \mathbb{E}_q(Y \mid Z_{\le t})$라는 말이다. 거꾸로 $q \in \mathcal{M}$으로 정한 $W_t$는 시각 $t$까지로 정해지고 $W_N = H$이다. $t = 0$이면 $Z_0$이 상수함수이므로 조건부 기댓값은 기댓값 $\mathbb{E}_q(Y)$이다.

**(4)** $H$를 복제할 수 있으면 (2)와 (3)에 의해 가격 과정은 복제하는 전략의 가치 하나뿐이다. 복제할 수 없으면 (1)에 의해 $\mathbb{E}_q(Y) \ne \mathbb{E}_{q'}(Y)$인 $q, q' \in \mathcal{M}$이 있고, (3)에 의해 시각 $0$의 값이 서로 다른 두 가격 과정이 있다.
:::

## 예시와 반례

:::example[역사마다의 가격]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega \in \{1, 2\}$인지만, 시각 $2$에는 $\omega$가 드러나며, $S^0_t = \mathbf{1}$, $S^1_0 = 4$, $S^1_1 = (6, 6, 3, 3)$, $S^1_2 = (8, 5, 5, 2)$라 합시다. 마팅게일의 조건을 풀면 $\mathcal{M}$의 원소는 $q = (1/9, 2/9, 2/9, 4/9)$ 하나입니다. 모든 평균이 이 하나로 계산되므로 (1)에 의해 모든 청구권을 복제할 수 있습니다.

$H = (4, 1, 1, 0)$이면 시각 $1$의 가격은 $\omega \in \{1, 2\}$에서 $(1/9 \cdot 4 + 2/9 \cdot 1)/(1/3) = 2$, $\omega \in \{3, 4\}$에서 $(2/9)/(2/3) = 1/3$이고, 시각 $0$의 가격은 $4/9 + 2/9 + 2/9 = 8/9$입니다.
:::

:::counterexample[복제할 수 없는 청구권]
$N = 1$, $d = 1$, $\Omega = \{1, 2, 3\}$이고 $Z_1(\omega) = \omega$라 합시다. $S^0_t = \mathbf{1}$, $S^1_0 = 2$, $S^1_1 = (1, 2, 3)$이면 $\mathcal{M}$은 $0 < a < 1/2$인 $(a, 1 - 2a, a)$ 전체입니다. $H = (0, 0, 1)$의 평균은 $a$이므로 $q$마다 다르고, $H$의 시각 $0$의 가격으로는 $0$과 $1/2$ 사이의 모든 수가 나타납니다. 양 끝의 $0$과 $1/2$은 나타나지 않습니다.
:::

## 확인 질문

:::check[청구권 H 가 상수 K 이면 시각 0 의 가격은 K 일까요?]
자산 $0$의 가격에 달려 있습니다. $S^0_0\,\mathbb{E}_q(K/S^0_N)$이므로 $S^0_N$이 상수 $R\,S^0_0$이면 $K/R$입니다. $S^0_N$이 상태에 따라 다르면 상수 $K$를 복제할 수 없을 수도 있습니다.
:::

:::check[복제할 수 있는 두 청구권의 합의 가격은 가격의 합일까요?]
그렇습니다. 두 청구권을 복제하는 전략을 더하면 합을 복제하는 자기조달 전략이 되고, 가치는 모든 시각에 더해집니다.
:::
