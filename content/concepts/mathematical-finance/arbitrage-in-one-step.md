---
title: 한 걸음의 차익거래
title_en: Arbitrage in One Step
aliases: [역사마다의 한 시기 시장, 마디마다의 차익거래, 국소 차익거래, embedded one-period market, one-step arbitrage]
kind: theorem
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 여러 시기의 유한 시장에 차익거래가 있으면 어느 한 역사에서 한 시기만 거래하는 차익거래가 이미 있음을 증명한다. 따라서 차익거래가 없는지는 역사마다의 한 시기 시장을 따로 보아 판정할 수 있다. 위험자산이 하나일 때는 다음 할인가격의 가장 작은 값과 가장 큰 값 사이에 지금 값이 있는지를 보면 된다.
requires: [multi-period-market, one-period-market, well-ordering-principle, fundamental-theorem-one-period]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 2.1 의 Figure 1 뒤의 설명 (p.9), 2.2 의 Theorem 10 의 증명 (i) (p.12), 3 Examples 의 Example 10 의 Q1 (p.17)"
    checked: original
    note: "출처는 여러 시기의 모형이 한 시기의 모형들로 이루어졌다고 적고, 여러 시기에 차익거래가 없으면 그 안의 어느 한 시기의 모형에도 차익거래가 없다는 것을 말로 적는다. 이것이 (1)의 한 방향이다. 다른 방향은 출처에서 위험중립 확률을 거쳐 나오고, 이 항목은 할인 이득이 처음으로 0 이상이면서 0 이 아니게 되는 시각을 잡아 직접 보인다. Example 10 의 Q1 은 한 마디의 한 시기 시장에 차익거래가 있으므로 모형에 차익거래가 있다고 답한다. 예시 '한 역사에만 숨은 차익거래'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$시기의 유한 시장, 상태의 집합 $\Omega$, 역사 $Z_{\le t}$, 할인가격 $X^i_t$, $h$의 다음 역사의 집합 $C(h)$, 역사 $k$에서의 값 $X^i_t(k)$, 차익거래는 [[multi-period-market|여러 시기의 유한 시장]]의 것이다.

**역사마다의 한 시기 시장.** $1 \le t \le N$이고 $h \in Z_{\le t-1}(\Omega)$라 하자. $C(h)$의 원소를 늘어놓아 상태로 삼고, 자산이 $d + 1$개이며 가격이
$$
S_h = (1, X^1_{t-1}(h), \dots, X^d_{t-1}(h))
$$
이고 다음 역사 $k \in C(h)$의 행이 $(1, X^1_t(k), \dots, X^d_t(k))$인 행렬 $D_h$를 보수행렬로 하는 [[one-period-market|한 시기의 유한 시장]] $(S_h, D_h)$를 **역사 $h$에서의 한 시기 시장**이라 한다.

다음이 성립한다.

1. (**한 걸음의 판정**) 다음 셋은 서로 같은 말이다.
   - (가) 여러 시기의 시장에 차익거래가 없다.
   - (나) $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$에서, 역사 $h$에서의 한 시기 시장에 차익거래가 없다.
   - (다) $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$에서, 모든 $k \in C(h)$에서
     $$
     \sum_{i=1}^{d} a_i\bigl(X^i_t(k) - X^i_{t-1}(h)\bigr) \ge 0
     $$
     이고 어떤 $k \in C(h)$에서 진짜 부등식인 $a \in \mathbb{R}^d$가 없다.
2. (역사마다의 확률) 여러 시기의 시장에 차익거래가 없는 것은 정확히 $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$에서, 값이 모두 양수이고 합이 $1$이며 $1 \le i \le d$인 모든 $i$에서
   $$
   \sum_{k \in C(h)} w(k)\,X^i_t(k) = X^i_{t-1}(h)
   $$
   인 함수 $w : C(h) \to \mathbb{R}$가 있을 때이다.
3. (위험자산이 하나일 때) $d = 1$이라 하자. 여러 시기의 시장에 차익거래가 없는 것은 정확히 $1 \le t \le N$인 모든 $t$와 모든 $h \in Z_{\le t-1}(\Omega)$에서 다음 가운데 하나가 성립할 때이다.
   - 모든 $k \in C(h)$에서 $X^1_t(k) = X^1_{t-1}(h)$이다.
   - $\min_{k \in C(h)} X^1_t(k) < X^1_{t-1}(h) < \max_{k \in C(h)} X^1_t(k)$이다.
:::

:::english
We use the notation of multi-period finite markets with $N$ periods: states $\Omega$, histories $Z_{\le t}$, discounted prices $X^i_t$, the set $C(h)$ of next histories of $h$, values $X^i_t(k)$ at a history $k$, and arbitrage.

**One-period market at a history.** Let $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$. Take the elements of $C(h)$, in some order, as states. The one-period finite market $(S_h, D_h)$ with $d + 1$ assets, prices $S_h = (1, X^1_{t-1}(h), \dots, X^d_{t-1}(h))$ and payoff matrix $D_h$ whose row for $k \in C(h)$ is $(1, X^1_t(k), \dots, X^d_t(k))$ is called the **one-period market at the history $h$**.

1. (**One-step criterion**) The following are equivalent: (a) the multi-period market has no arbitrage; (b) for all $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$ the one-period market at $h$ has no arbitrage; (c) for all $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$ there is no $a \in \mathbb{R}^d$ with $\sum_{i=1}^{d} a_i\bigl(X^i_t(k) - X^i_{t-1}(h)\bigr) \ge 0$ for all $k \in C(h)$ and strict inequality for some $k \in C(h)$.
2. (Probabilities at the histories) The multi-period market has no arbitrage exactly when for all $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$ there is a function $w : C(h) \to \mathbb{R}$ with positive values and sum $1$ such that $\sum_{k \in C(h)} w(k)\,X^i_t(k) = X^i_{t-1}(h)$ for all $1 \le i \le d$.
3. (One risky asset) Let $d = 1$. The multi-period market has no arbitrage exactly when for all $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$ one of the following holds: $X^1_t(k) = X^1_{t-1}(h)$ for all $k \in C(h)$; or $\min_{k \in C(h)} X^1_t(k) < X^1_{t-1}(h) < \max_{k \in C(h)} X^1_t(k)$.
:::

## 직관

여러 시기에 걸친 교묘한 거래로만 얻을 수 있는 공짜 이득이 있을까요? 유한 시장에서는 없습니다. 공짜 이득이 있는 전략의 재산을 시각마다 따라가 봅니다. 재산은 $0$에서 시작해 $0$ 이상이면서 $0$이 아닌 것으로 끝납니다. 처음으로 그렇게 된 시각의 바로 앞에서는 재산이 모두 $0$이거나 어느 역사에서는 마이너스였습니다. 모두 $0$이었다면 마지막 한 걸음이 공짜 이득을 준 것이고, 마이너스였다면 그 역사에서 마지막 한 걸음이 손해를 모두 메우고도 마이너스가 아닌 곳까지 올라온 것입니다. 어느 쪽이든 그 한 걸음만 떼어 내면 한 시기의 차익거래입니다.

(3)은 저울을 떠올리면 됩니다. 다음 가격들이 모두 지금보다 크거나 같고 하나라도 더 크면 사면 되고, 거꾸로이면 팔면 됩니다. 지금 값이 다음 값들의 사이에 있을 때에만 어느 쪽으로도 공짜 이득이 없습니다. 이 그림은 위험자산이 하나일 때의 것이고, 여럿이면 지금 값의 벡터가 다음 값의 벡터들의 양의 가중평균이라는 (2)가 그 자리를 대신합니다.

## 증명

:::idea
한 걸음의 차익거래에서 여러 시기의 차익거래를 만드는 것은 그 역사에서만 거래하는 것이다. 거꾸로는 할인 이득이 처음으로 $0$ 이상이면서 $0$이 아닌 시각을 본다.
:::

:::hint
$G_t$가 그 시각이면 $G_{t-1}$은 $0$이거나 음수인 값을 갖는다. 두 경우에 어느 역사를 잡으면 되는가?
:::

:::proof
**(1)** (나)와 (다). $b = (1, 0, \dots, 0) \in \mathbb{R}^{d+1}$은 $(S_h, D_h)$에서 비용이 $1$이고 모든 보수가 $1$이다. [[one-period-market|한 시기의 유한 시장과 차익거래]]의 (3)에 의해 $(S_h, D_h)$에 차익거래가 있는 것은 정확히 비용이 $0$이고 보수가 $0$ 이상이며 $0$이 아닌 포트폴리오 $(a_0, a_1, \dots, a_d)$가 있을 때이다. 비용이 $0$이면 $a_0 = -\sum_{i=1}^{d} a_iX^i_{t-1}(h)$이고, 이때 $k$에서의 보수는 (다)의 합이다. 따라서 둘은 같은 말이다.

(가)이면 (다)이다. (다)를 어기는 $t$, $h$, $a$가 있다고 하자. 여러 시기의 유한 시장의 (3)의 함수 $g_{t,i,h}$로 $G = \sum_{i=1}^{d} a_ig_{t,i,h}$를 두면 $G \in \mathcal{G}$이다. $G$는 $\{Z_{\le t-1} = h\}$에서 (다)의 합이고 밖에서 $0$이므로 $G \ge 0$, $G \ne 0$이다. [[multi-period-market|여러 시기의 유한 시장]]의 (4)에 의해 차익거래가 있다.

(다)이면 (가)이다. 차익거래가 있다고 하자. 그 항목의 (4)에 의해 $G_N(\theta) \ge 0$이고 $G_N(\theta) \ne 0$인 거래 전략 $\theta$가 있다. $G_t = G_t(\theta)$로 쓴다. $G_0 = 0$이므로 $G_t \ge 0$이고 $G_t \ne 0$인 가장 작은 $t$는 $1$ 이상이다([[well-ordering-principle|정렬 원리]]). $t$의 선택에 의해 $G_{t-1} = 0$이거나 $G_{t-1}$은 음수인 값을 갖는다.

$G_{t-1} = 0$이면 $G_t(\omega) > 0$인 $\omega$를 잡고 $h = Z_{\le t-1}(\omega)$로 둔다. $\{Z_{\le t-1} = h\}$에서 $G_t - G_{t-1} = G_t \ge 0$이고 $\omega$에서 양수이다. $G_{t-1}$이 음수인 값을 가지면 $G_{t-1}(\omega) < 0$인 $\omega$를 잡고 $h = Z_{\le t-1}(\omega)$로 둔다. $G_{t-1}$은 시각 $t - 1$까지로 정해지므로 $\{Z_{\le t-1} = h\}$의 모든 곳에서 같은 음수이고, $G_t \ge 0$이므로 그곳에서 $G_t - G_{t-1} > 0$이다.

어느 경우든 $a_i = \theta^i_t(h)$로 두면 $\{Z_{\le t-1} = h\}$에서
$$
G_t - G_{t-1} = \sum_{i=1}^{d} a_i(X^i_t - X^i_{t-1})
$$
이므로 (다)를 어긴다.

**(2)** (1)에 의해 차익거래가 없는 것은 모든 $(S_h, D_h)$에 차익거래가 없는 것이다. 위의 $b$로 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (2)를 $R = 1$에서 쓰면, 이것은 모든 $(S_h, D_h)$에 위험중립 확률이 있다는 것과 같다. 위험중립 확률의 조건 $\langle S_h, \eta \rangle = \mathbb{E}_w(D_h\eta)$는 양변이 $\eta$에 대해 일차이므로 표준기저의 벡터에서만 보면 된다. 첫째 자산에서는 $1 = \sum_{k} w(k)$이고 나머지 자산에서는 진술의 식이다.

**(3)** $x_k = X^1_t(k) - X^1_{t-1}(h)$로 두면 (다)는 모든 $k$에서 $a_1x_k \ge 0$이고 어떤 $k$에서 $a_1x_k > 0$인 실수 $a_1$이 없다는 것이다. 이런 $a_1 > 0$이 있는 것은 $x_k$가 모두 $0$ 이상이고 모두 $0$은 아닐 때이고, $a_1 < 0$이 있는 것은 $x_k$가 모두 $0$ 이하이고 모두 $0$은 아닐 때이다. 둘 다 아닌 것은 $x_k$가 모두 $0$이거나 양수와 음수가 모두 나타날 때이다.
:::

## 예시와 반례

:::example[한 역사에만 숨은 차익거래]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega \in \{1, 2\}$인지만, 시각 $2$에는 $\omega$가 드러나며 $S^0_t = \mathbf{1}$이라 합시다. $S^1_0 = 4$, $S^1_1 = (6, 6, 3, 3)$, $S^1_2 = (8, 6, 5, 2)$이면 시각 $0$에서는 $3 < 4 < 6$, 가격이 $3$인 역사에서는 $2 < 3 < 5$입니다. 가격이 $6$인 역사에서는 다음 값이 $8$과 $6$이므로 (3)의 조건이 깨집니다. 처음 시기에는 아무것도 하지 않고, 가격이 $6$이 되었을 때에만 자산 $1$을 하나 사면 마지막 이득이 $(2, 0, 0, 0)$입니다.
:::

:::counterexample[역사를 나누지 않고 가격의 범위만 볼 때]
바로 위의 시장에서 시각 $2$의 가격 전체의 가장 작은 값은 $2$, 가장 큰 값은 $8$이고 시각 $1$의 가격 $3$과 $6$은 모두 그 사이에 있습니다. 그런데도 차익거래가 있습니다. (3)의 가장 작은 값과 가장 큰 값은 한 역사의 다음 역사들에서만 취해야 합니다.
:::

## 확인 질문

:::check[다음 역사가 하나뿐인 역사에서 차익거래가 없으려면 할인가격이 어떠해야 할까요?]
(2)에서 $w(k) = 1$이어야 하므로 모든 $i$에서 $X^i_t(k) = X^i_{t-1}(h)$입니다. 다음 일이 이미 정해진 자리에서는 할인가격이 변하지 않습니다.
:::

:::check[(1)의 증명에서 상태마다 재산이 줄지 않는 전략을 찾은 것일까요?]
아닙니다. 찾은 것은 한 역사에서 한 시기만 거래하는 전략입니다. 본래의 전략 $\theta$의 재산은 중간에 마이너스일 수 있고, 증명은 그런 경우에 마이너스인 역사에서 한 걸음만 떼어 냅니다.
:::
