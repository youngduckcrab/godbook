---
title: 여러 시기의 초과복제
title_en: Superhedging in Several Periods
aliases: [초과복제 전략, 초과복제 비용, 무차익 가격의 구간, superhedging strategy, superhedging price, no-arbitrage bounds]
kind: theorem
field: mathematical-finance
msc: ["91G20", "90C05"]
level: undergrad
summary: 마지막 가치가 청구권 이상인 자기조달 거래 전략의 처음 비용 가운데 가장 작은 것이 있고, 그것이 할인한 보수의 평균을 위험중립 확률과 그 경계에서 가장 크게 한 값과 같음을 증명한다. 이것은 모든 시기를 모은 한 시기의 시장에 초과복제의 쌍대성을 쓴 것이다. 복제할 수 없는 청구권의 시각 0 의 무차익 가격 전체는 아래쪽 값과 위쪽 값 사이의 열린구간이 된다.
requires: [multi-period-market, fundamental-theorem-multi-period, arbitrage-free-price-process, superhedging-duality, conditional-expectation-as-a-function]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2.3절 Answer 2: Super-hedging, Definition 4.2.4 (p.75), Theorem 4.2.5 (p.76)"
    checked: original
    note: "Theorem 4.2.5 가 (1)에 해당한다. 출처는 증명하지 않고 뜻만 설명한다고 적으며, 값이 모두 양수인 위험중립 확률에 걸친 상한으로 적는다. 이 항목은 값이 0 이어도 되는 확률까지 넣어 최댓값으로 적고, (3)에서 양수인 것만의 값의 집합을 정한다. 출처는 무차익 가격의 범위를 양 끝이 하한과 상한인 열린구간으로 적는다(p.76). (3)에 의해 복제할 수 없을 때 양 끝은 들어가지 않는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/DynamicSuperhedging.lean, dynamicSuperhedgingPrice_isLUB_martingale (100–106줄), exists_dynamicSuperhedge_at_price (202–206줄); MathFinLib/Pricing/FTAP/AttainabilityPrices.lean, emmPriceRange_eq_Ioo_of_not_predictablyReplicates (144–150줄)"
    checked: original
    note: "출처는 상태가 유한 개일 때 할인한 청구권의 초과복제에 드는 돈의 하한이 값이 0 이어도 되는 마팅게일 확률들에 관한 평균의 상한과 같고, 그 돈으로 초과복제하는 전략이 있다고 증명한다. (1)에 해당한다. 셋째 정리는 복제할 수 없는 청구권의 위험중립 기댓값 전체가 하한과 상한 사이의 열린구간이라는 것으로 (3)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장과 자기조달 거래 전략, 그 가치 $V_t(\theta)$는 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, $\mathcal{M}$, $\overline{\mathcal{M}}$, $\mathbb{E}_q$는 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]], 청구권과 복제, 차익거래가 없는 가격 과정은 [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 것이다. 시장에 차익거래가 없다고 하고, $H$를 청구권이라 하자.

**초과복제.** $V_N(\theta) \ge H$인 자기조달 거래 전략 $\theta$를 $H$의 **초과복제 전략**(superhedging strategy)이라 한다.

다음이 성립한다.

1. (**초과복제의 쌍대성**) $H$의 초과복제 전략의 처음 가치 가운데 가장 작은 것이 있다. 이것을 $u(H)$로 쓰고 $H$의 **초과복제 비용**이라 하면
   $$
   \begin{aligned}
   u(H) &= \min\{V_0(\theta) : V_N(\theta) \ge H\} \\
   &= S^0_0\max_{q \in \overline{\mathcal{M}}} \mathbb{E}_q\Bigl(\frac{H}{S^0_N}\Bigr)
   \end{aligned}
   $$
   이다. 여기서 $\theta$는 자기조달 거래 전략이다.
2. (아래쪽 값) $l(H) = -u(-H)$로 두면
   $$
   \begin{aligned}
   l(H) &= \max\{V_0(\theta) : V_N(\theta) \le H\} \\
   &= S^0_0\min_{q \in \overline{\mathcal{M}}} \mathbb{E}_q\Bigl(\frac{H}{S^0_N}\Bigr)
   \end{aligned}
   $$
   이고 $l(H) \le u(H)$이다. 등호가 성립하는 것은 정확히 $H$를 복제할 수 있을 때이다.
3. (시각 $0$의 가격의 집합) $H$의 차익거래가 없는 가격 과정 $W_0, \dots, W_N$의 시각 $0$의 값 $W_0$으로 나타나는 수 전체의 집합은, $H$를 복제할 수 있으면 $\{u(H)\}$이고 복제할 수 없으면 열린구간 $(l(H), u(H))$이다.
4. (중간 시각) $\theta$가 $H$의 초과복제 전략이고 $W_0, \dots, W_N$이 $H$의 차익거래가 없는 가격 과정이면, $0 \le t \le N$인 모든 $t$에서 $V_t(\theta) \ge W_t$이다.
:::

:::english
We use finite markets, self-financing strategies and their values $V_t(\theta)$, the sets $\mathcal{M}$, $\overline{\mathcal{M}}$ with $\mathbb{E}_q$, claims, replication and arbitrage-free price processes. Assume that the market has no arbitrage and let $H$ be a claim.

**Superhedging.** A self-financing strategy $\theta$ with $V_N(\theta) \ge H$ is called a **superhedging strategy** for $H$.

1. (**Superhedging duality**) Among the initial values of superhedging strategies for $H$ there is a smallest one. We denote it by $u(H)$ and call it the **superhedging cost** of $H$; then $u(H) = \min\{V_0(\theta) : V_N(\theta) \ge H\} = S^0_0\max_{q \in \overline{\mathcal{M}}} \mathbb{E}_q(H/S^0_N)$, where $\theta$ runs over the self-financing strategies.
2. (Lower value) For $l(H) = -u(-H)$ we have $l(H) = \max\{V_0(\theta) : V_N(\theta) \le H\} = S^0_0\min_{q \in \overline{\mathcal{M}}} \mathbb{E}_q(H/S^0_N)$ and $l(H) \le u(H)$. Equality holds exactly when $H$ is attainable.
3. (Set of prices at time $0$) The set of values $W_0$ at time $0$ of arbitrage-free price processes $W_0, \dots, W_N$ of $H$ is $\{u(H)\}$ if $H$ is attainable, and the open interval $(l(H), u(H))$ otherwise.
4. (Intermediate times) If $\theta$ is a superhedging strategy for $H$ and $W_0, \dots, W_N$ is an arbitrage-free price process of $H$, then $V_t(\theta) \ge W_t$ for all $0 \le t \le N$.
:::

## 직관

복제할 수 없는 보수를 내주기로 했다면, 딱 맞추는 대신 모자라지 않게 준비하는 길이 있습니다. 어느 상태에서나 $H$ 이상을 갖게 되는 전략들 가운데 처음에 가장 적게 드는 것이 초과복제 비용입니다. 옷감에 비유하면, 꼭 맞는 크기로 팔지 않을 때 모자라지 않는 것 가운데 가장 작은 것을 사는 셈입니다.

쌍대성은 이 비용을 확률의 쪽에서 봅니다. 위험중립 확률마다 $H$에 값을 하나씩 매기는데, 그 가운데 가장 비싸게 매긴 값이 초과복제 비용입니다. 가장 큰 값은 어떤 상태의 확률이 $0$인 경계의 확률에서 나타날 수 있으므로 $\mathcal{M}$이 아니라 $\overline{\mathcal{M}}$에서 최댓값을 찾습니다.

(3)에서 양 끝이 빠지는 것은 거래로도 볼 수 있습니다. 복제할 수 없는 새 계약의 가격이 꼭 $u(H)$이면, 계약을 팔고 그 돈으로 초과복제 전략을 쓰면 비용 없이 시작해 손해가 없고 어떤 상태에서는 남습니다.

## 증명

:::idea
모든 시기를 한 시기의 시장으로 모으면 한 시기의 초과복제의 쌍대성이 그대로 결론이 된다.
:::

:::hint
$V_0(\theta) = v$인 전략의 $V_N(\theta)/S^0_N$ 전체는 모은 시장에서 비용이 $v/S^0_0$인 포트폴리오의 보수 전체와 같다.
:::

:::proof
$Y = H/S^0_N$으로 둔다. [[multi-period-market|여러 시기의 유한 시장]]의 (6)의 한 시기 시장 $(\bar{S}, \bar{D})$에는 차익거래가 없고, $b = (1, 0, \dots, 0)$의 보수는 $\mathbf{1} > 0$이므로 [[superhedging-duality|초과복제의 쌍대성]]을 쓸 수 있다. 그 항목의 $u$, $l$을 이 시장에서 $\bar{u}$, $\bar{l}$로 쓴다. [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (5)에 의해 그 항목의 $\Psi$, $\overline{\Psi}$는 이 시장에서 $\mathcal{M}$, $\overline{\mathcal{M}}$이다.

여러 시기의 유한 시장의 (3)과 (6)에 의해, 실수 $v$에 대하여 $V_0(\theta) = v$인 자기조달 거래 전략의 $V_N(\theta)/S^0_N$ 전체의 집합은 $(\bar{S}, \bar{D})$에서 비용이 $v/S^0_0$인 포트폴리오의 보수 전체의 집합과 같다. $S^0_N > 0$이므로 $V_N(\theta) \ge H$는 $V_N(\theta)/S^0_N \ge Y$와 같은 말이다.

**(1)** 따라서 처음 가치가 $v$인 초과복제 전략이 있는 것은 정확히 $(\bar{S}, \bar{D})$에 비용이 $v/S^0_0$인 $Y$의 초과복제 포트폴리오가 있을 때이다. $S^0_0 > 0$이므로 가장 작은 $v$가 있고 $S^0_0\,\bar{u}(Y)$이다. 초과복제의 쌍대성의 (1)에 의해 $\bar{u}(Y) = \max_{q \in \overline{\mathcal{M}}} \langle q, Y \rangle$이다.

**(2)** $u(-H) = S^0_0\,\bar{u}(-Y)$이므로 $l(H) = S^0_0\,\bar{l}(Y)$이다. 초과복제의 쌍대성의 (2)에서 나머지가 나온다. $Y$를 $(\bar{S}, \bar{D})$에서 복제할 수 있는 것은 위의 대응에 의해 $V_N(\theta) = H$인 자기조달 거래 전략이 있다는 말이다.

**(3)** [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 (3)에 의해 그 집합은 $\{S^0_0\langle q, Y \rangle : q \in \mathcal{M}\}$이고, 초과복제의 쌍대성의 (3)에 의해 $\{\langle q, Y \rangle : q \in \mathcal{M}\}$은 $Y$를 복제할 수 있으면 $\{\bar{u}(Y)\}$, 아니면 $(\bar{l}(Y), \bar{u}(Y))$이다.

**(4)** 차익거래가 없는 가격 과정의 (3)에 의해 모든 $t$에서 $W_t = S^0_t\,\mathbb{E}_q(Y \mid Z_{\le t})$인 $q \in \mathcal{M}$이 있다. $V_N(\theta)$는 그 자신이 $\theta$로 복제되는 청구권이므로 그 항목의 (2)에 의해 $V_t(\theta) = S^0_t\,\mathbb{E}_q(V_N(\theta)/S^0_N \mid Z_{\le t})$이다. $V_N(\theta)/S^0_N \ge Y$이므로 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (2)의 (ii)에 의해 $V_t(\theta) \ge W_t$이다.
:::

## 예시와 반례

:::example[두 시기의 초과복제]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega = 4$인지만, 시각 $2$에는 $\omega$가 드러나며, $S^0_t = \mathbf{1}$, $S^1_0 = 2$, $S^1_1 = (3, 3, 3, 0)$, $S^1_2 = (6, 3, 0, 0)$이라 합시다. $q(\{1, 2, 3\}) = 2/3$이고 $\overline{\mathcal{M}}$은 $0 \le a \le 1/3$인 $(a, 2/3 - 2a, a, 1/3)$ 전체입니다.

$H = (0, 1, 0, 0)$의 평균은 $2/3 - 2a$이므로 $u(H) = 2/3$, $l(H) = 0$입니다. 비용 $2/3$인 초과복제 전략은 처음에 자산 $1$을 $1/3$만큼 사고 시각 $1$에 모두 파는 것입니다. 시각 $1$에 가격이 $3$이면 재산은 $2/3 + 1/3 = 1$, 아니면 $0$입니다. 최댓값은 $a = 0$에서 나타나고 그 확률은 상태 $1$과 $3$에 $0$을 주므로 $\mathcal{M}$의 원소가 아닙니다.
:::

:::counterexample[비용이 가장 작은데도 중간에 남는 전략]
(4)의 부등식은 비용이 가장 작은 초과복제 전략에서도 진짜 부등식일 수 있습니다. $\Omega = \{1, 2, 3\}$, $N = 2$, $d = 1$이고 시각 $1$에 $\omega$가 모두 드러나며, $S^0_t = \mathbf{1}$, $S^1_0 = 2$, $S^1_1 = S^1_2 = (3, 2, 1)$이라 합시다. $\overline{\mathcal{M}}$은 $0 \le a \le 1/2$인 $(a, 1 - 2a, a)$ 전체입니다. $H = (0, 1, 0)$이면 $u(H) = 1$이고, $1$을 자산 $0$으로 가지고만 있는 전략이 비용이 가장 작습니다. 시각 $1$에 상태가 $1$이면 이 전략의 가치는 $1$인데 $H$의 가격은 $0$입니다.
:::

## 확인 질문

:::check[H 가 모든 상태에서 K 이하이고 자산 0 의 가격이 늘 1 이면 초과복제 비용은 K 이하일까요?]
그렇습니다. $K$를 자산 $0$으로 가지고만 있는 전략이 비용 $K$인 초과복제 전략입니다. 확률의 쪽에서 보면 모든 평균이 $K$ 이하라는 말입니다.
:::

:::check[완비 시장에서는 초과복제 비용이 무엇일까요?]
모든 청구권을 복제할 수 있으므로 $l(H) = u(H)$이고, 이것은 복제하는 전략의 처음 가치입니다.
:::
