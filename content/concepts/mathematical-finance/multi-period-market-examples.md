---
title: 여러 시기의 시장의 예
title_en: Examples of Multi-Period Markets
aliases: [완비가 아닌 두 시기의 나무, 두 배 걸기, 배로 거는 전략, doubling strategy, incomplete tree, completing a market]
kind: proposition
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 한 마디가 세 갈래인 두 시기의 나무에서 위험중립 확률 전체를 구하고, 콜옵션 하나의 무차익 가격의 구간과 양 끝을 주는 전략을 계산한다. 그 옵션을 시장에 더하면 완비 시장이 되는 것을 보이고, 질 때마다 판돈을 두 배로 올리는 전략이 유한 시각에서는 차익거래가 아님을 확인한다.
requires: [multi-period-market, fundamental-theorem-multi-period, arbitrage-free-price-process, complete-multi-period-market, superhedging-in-several-periods, geometric-series]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 3 Examples 의 Example 10 (An Incomplete Market) (p.17–18)"
    checked: original
    note: "출처의 예는 상태 아홉, 자산 셋인 두 시기의 나무이다. 마디마다 상태가격을 찾아 한 마디에서 찾을 수 없으므로 차익거래가 있다고 하고, 한 마디의 보수행렬의 계수가 4 보다 작으므로 완비가 아니라고 답한다. 이 항목의 나무는 다른 것이며 수도 다르다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.2.1절 The trinomial model as an example (p.71–72), 4.2.2절과 Example 4.2.3 (p.73–75), 4.2.3절 Example 4.2.6 (p.76–77)"
    checked: original
    note: "출처는 한 시기의 세 갈래 모형에서 위험중립 확률이 매개변수 하나로 적히고 복제할 수 없는 옵션이 있음을 보인 뒤, 그 매개변수에 걸친 상한으로 초과복제 비용을 적는다. (1)과 (2)는 세 갈래가 둘째 시기의 한 역사에만 있는 나무에서 같은 일을 한다. 4.2.2절은 옵션 하나의 가격이 주어지면 매개변수가 정해지고 그 옵션을 더한 시장이 완비가 된다고 적는다. (3)과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장, 거래 전략, 가치는 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, $\mathcal{M}$은 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]], 차익거래가 없는 가격 과정은 [[arbitrage-free-price-process|차익거래가 없는 가격 과정]], 완비 시장은 [[complete-multi-period-market|여러 시기의 완비 시장]], 초과복제 비용 $u(H)$와 아래쪽 값 $l(H)$는 [[superhedging-in-several-periods|여러 시기의 초과복제]]의 것이다.

**세 갈래가 있는 나무.** (1)–(3)에서 시장은 다음과 같다. $\Omega = \{1, 2, 3, 4, 5\}$, $N = 2$, $d = 1$이고 시각 $1$에는 $\omega \le 3$인지만, 시각 $2$에는 $\omega$가 드러난다. $S^0_t = \mathbf{1}$이고
$$
\begin{aligned}
S^1_0 &= 4, \\
S^1_1 &= (6, 6, 6, 3, 3), \\
S^1_2 &= (9, 6, 3, 5, 2)
\end{aligned}
$$
이다. $H = (4, 1, 0, 0, 0)$은 시각 $2$에 $\max\{S^1_2 - 5, 0\}$을 주는 청구권이다.

1. (위험중립 확률) $\mathcal{M}$은 $0 < a < 1/6$인 실수 $a$에 대한
   $$
   q_a = \Bigl(a,\ \tfrac{1}{3} - 2a,\ a,\ \tfrac{2}{9},\ \tfrac{4}{9}\Bigr)
   $$
   전체의 집합이다. 이 시장에는 차익거래가 없고 완비 시장이 아니다.
2. (가격의 구간) $l(H) = 1/3$, $u(H) = 2/3$이고, $H$의 차익거래가 없는 가격 과정의 시각 $0$의 값 전체는 $(1/3, 2/3)$이다. 처음 가치가 $2/3$이고, 처음 시기에 자산 $1$을 $2/3$만큼 갖고 시각 $1$의 가격이 $6$이면 그대로 $2/3$만큼, $3$이면 $0$만큼 갖는 자기조달 거래 전략은 $H$의 초과복제 전략이다.
3. (자산을 더해 완비로 만들기) $0 < a < 1/6$이라 하고, $q_a$가 주는 $H$의 가격 과정
   $$
   \begin{aligned}
   W_0 &= \tfrac{1}{3} + 2a, \\
   W_1 &= (1 + 6a)(1, 1, 1, 0, 0), \\
   W_2 &= H
   \end{aligned}
   $$
   를 가격으로 하는 자산을 시장에 더하자. 이 시장에는 차익거래가 없고, 완비 시장이며, 위험중립 확률은 $q_a$ 하나이다.
4. (두 배 걸기) $N$이 자연수이고 $\Omega = \{1, -1\}^N$, $d = 1$이라 하자. $Z_0 = 0$, $1 \le t \le N$에서 $Z_t(\omega) = \omega_t$이고 $S^0_t = \mathbf{1}$, $S^1_t(\omega) = \omega_1 + \cdots + \omega_t$라 하자. 이 시장에는 차익거래가 없다. 처음 가치가 $0$이고, $\omega_1 = \cdots = \omega_{t-1} = -1$이면 $\theta^1_t = 2^{t-1}$, 아니면 $\theta^1_t = 0$인 자기조달 거래 전략의 마지막 가치는 $\omega = (-1, \dots, -1)$에서 $-(2^N - 1)$이고 다른 모든 $\omega$에서 $1$이다.
:::

:::english
We use multi-period finite markets, strategies and values, the set $\mathcal{M}$, arbitrage-free price processes, complete markets, the superhedging cost $u(H)$ and the lower value $l(H)$.

**A tree with a threefold branching.** In (1)–(3) the market is as follows. $\Omega = \{1, 2, 3, 4, 5\}$, $N = 2$, $d = 1$; at time $1$ only whether $\omega \le 3$ is revealed, at time $2$ the state $\omega$. $S^0_t = \mathbf{1}$, $S^1_0 = 4$, $S^1_1 = (6, 6, 6, 3, 3)$ and $S^1_2 = (9, 6, 3, 5, 2)$. The claim $H = (4, 1, 0, 0, 0)$ pays $\max\{S^1_2 - 5, 0\}$ at time $2$.

1. (Risk-neutral probabilities) $\mathcal{M}$ is the set of all $q_a = (a, 1/3 - 2a, a, 2/9, 4/9)$ with $0 < a < 1/6$. The market has no arbitrage and is not complete.
2. (Interval of prices) $l(H) = 1/3$, $u(H) = 2/3$, and the values at time $0$ of the arbitrage-free price processes of $H$ form the interval $(1/3, 2/3)$. The self-financing strategy with initial value $2/3$ that holds $2/3$ units of asset $1$ in the first period and, in the second period, $2/3$ units if the price at time $1$ is $6$ and $0$ units if it is $3$, is a superhedging strategy for $H$.
3. (Completing by an additional asset) Let $0 < a < 1/6$ and add to the market an asset whose prices are the price process of $H$ given by $q_a$: $W_0 = 1/3 + 2a$, $W_1 = (1 + 6a)(1, 1, 1, 0, 0)$, $W_2 = H$. This market has no arbitrage, is complete, and $q_a$ is its only risk-neutral probability.
4. (Doubling the stake) Let $N$ be a natural number, $\Omega = \{1, -1\}^N$ and $d = 1$. Let $Z_0 = 0$, $Z_t(\omega) = \omega_t$ for $1 \le t \le N$, $S^0_t = \mathbf{1}$ and $S^1_t(\omega) = \omega_1 + \cdots + \omega_t$. This market has no arbitrage. The self-financing strategy with initial value $0$ and $\theta^1_t = 2^{t-1}$ if $\omega_1 = \cdots = \omega_{t-1} = -1$, and $\theta^1_t = 0$ otherwise, has final value $-(2^N - 1)$ at $\omega = (-1, \dots, -1)$ and $1$ at all other $\omega$.
:::

## 직관

세 갈래인 마디에서는 미지수가 셋인데 식은 합과 평균의 둘뿐입니다. 그래서 $a$ 하나가 자유롭게 남고, 이 자유가 가격의 구간의 길이를 만듭니다. 아래쪽 가지는 두 갈래이므로 확률이 꼭 정해집니다.

(3)에서는 시장이 $H$의 가격을 하나 정해 주면 $a$가 정해집니다. 모자라던 식 하나를 새 자산이 채운 것입니다. 어느 $a$로 정해지는지는 본래의 두 자산의 가격에 들어 있지 않은 정보입니다.

(4)는 질 때마다 판돈을 두 배로 올려 한 번이라도 이기면 $1$을 남기는 방법입니다. $N$이 크면 이기는 결과가 훨씬 많지만, 모두 지는 결과 하나에서 잃는 금액이 그만큼 큽니다. $N$을 아무리 크게 정해 두어도 그 결과는 남아 있고, 기본정리는 이런 꾀를 모두 한꺼번에 막습니다.

## 증명

:::idea
마팅게일의 조건을 연립방정식으로 적어 푼다. 나머지는 앞의 정리에 이 답을 넣는다.
:::

:::hint
(3)에서는 더한 시장의 위험중립 확률이 본래의 $\mathcal{M}$의 원소이면서 $W$도 마팅게일로 만드는 것임을 쓴다.
:::

:::proof
**(1)** $q > 0$이 확률 질량 함수라 하자. $S^0_t = \mathbf{1}$이므로 할인가격은 가격이고, 마팅게일의 조건은 시각 $0$에서 $6(q_1 + q_2 + q_3) + 3(q_4 + q_5) = 4$, 시각 $1$의 두 역사에서
$$
\begin{aligned}
9q_1 + 6q_2 + 3q_3 &= 6(q_1 + q_2 + q_3), \\
5q_4 + 2q_5 &= 3(q_4 + q_5)
\end{aligned}
$$
이다. 첫 조건과 합이 $1$이라는 것에서 $q_1 + q_2 + q_3 = 1/3$이다. 둘째 줄에서 $q_1 = q_3$이고, 셋째 줄에서 $q_5 = 2q_4$이므로 $q_4 = 2/9$, $q_5 = 4/9$이다. $a = q_1$로 두면 $q = q_a$이고, 모든 값이 양수인 것은 정확히 $0 < a < 1/6$일 때이다. 거꾸로 이런 $q_a$는 모든 조건을 만족한다. $\mathcal{M}$이 공집합이 아니므로 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]]의 (2)에 의해 차익거래가 없다. 마지막 시각에 상태가 모두 구별되고 $\mathcal{M}$의 원소가 여럿이므로 [[complete-multi-period-market|여러 시기의 완비 시장]]의 (1)에 의해 완비 시장이 아니다.

**(2)** $\mathbb{E}_{q_a}(H) = 4a + 1/3 - 2a = 1/3 + 2a$이다. $a$가 $(0, 1/6)$을 움직이면 이 값은 $(1/3, 2/3)$ 전체를 움직이고, [[arbitrage-free-price-process|차익거래가 없는 가격 과정]]의 (3)에 의해 이것이 시각 $0$의 값 전체이다. 이 집합은 원소가 하나가 아니므로 [[superhedging-in-several-periods|여러 시기의 초과복제]]의 (3)에 의해 $(l(H), u(H))$와 같다. 따라서 $l(H) = 1/3$, $u(H) = 2/3$이다.

적은 전략의 시각 $1$의 가치는 가격이 $6$이면 $2/3 + 2/3 \cdot 2 = 2$이고 $3$이면 $2/3 - 2/3 = 0$이다. 마지막 가치는 상태 $1$, $2$, $3$에서 $2 + 2/3 \cdot 3 = 4$, $2$, $2 - 2/3 \cdot 3 = 0$이고 상태 $4$, $5$에서 $0$이다. $(4, 2, 0, 0, 0) \ge (4, 1, 0, 0, 0)$이므로 초과복제 전략이다.

**(3)** $\omega \le 3$인 역사에서 $q_a$에 관한 $H$의 조건부 기댓값은 $(1/3 + 2a)/(1/3) = 1 + 6a$이고 다른 역사에서는 $0$이므로, $W$는 차익거래가 없는 가격 과정의 (3)의 식으로 $q_a$가 주는 것이다. 그러므로 더한 시장에는 차익거래가 없다. 더한 시장의 위험중립 확률은 $W$도 마팅게일로 만드는 $\mathcal{M}$의 원소이다. $q_b$가 그런 것이면 $W_0 = \mathbb{E}_{q_b}(H) = 1/3 + 2b$이므로 $b = a$이다. 따라서 위험중립 확률은 $q_a$ 하나이고, 여러 시기의 완비 시장의 (1)에 의해 완비 시장이다.

**(4)** 마지막 역사는 $\omega$를 정하므로 여러 시기의 자산가격 기본정리의 (6)을 쓸 수 있다. 역사 $h$의 다음 역사는 둘이고 가격은 $h$에서의 값보다 $1$ 크거나 $1$ 작다. 모든 $k$에서 $w(k) = 1/2$로 두면 조건이 성립하므로 $\mathcal{M} \ne \emptyset$이고 차익거래가 없다.

$\theta^1_t$는 시각 $t - 1$까지로 정해지고, [[multi-period-market|여러 시기의 유한 시장]]의 (2)에 의해 처음 가치가 $0$인 자기조달 거래 전략이 하나 정해진다. 그 마지막 가치는 그 항목의 (1)의 (iii)에 의해 $\sum_{t=1}^{N} \theta^1_t\omega_t$이다. 모든 $\omega_t$가 $-1$이면 이것은 $-(1 + 2 + \cdots + 2^{N-1}) = -(2^N - 1)$이다. 아니면 $\omega_s = 1$인 가장 작은 $s$에서 $-(2^{s-1} - 1) + 2^{s-1} = 1$이고 그 뒤의 항은 $0$이다. 두 합은 [[geometric-series|등비급수]]의 (1)이다.
:::

## 예시와 반례

:::example[(1)의 나무에서 아래쪽 끝을 주는 전략]
처음 가치가 $1/3$이고 처음 시기에 자산 $1$을 $1/3$만큼 가지면 시각 $1$의 가치는 가격이 $6$일 때 $1$, $3$일 때 $0$입니다. 가격이 $6$이면 하나를, $3$이면 $0$을 갖기로 하면 마지막 가치는 $(4, 1, -2, 0, 0)$이고 모든 상태에서 $H$ 이하입니다. (2)의 $l(H) = 1/3$이 이 전략의 처음 가치입니다.
:::

:::counterexample[잃는 결과를 세지 않은 두 배 걸기]
(4)에서 $N = 10$이면 결과 $1024$개 가운데 $1023$개에서 $1$을 얻고 하나에서 $1023$을 잃습니다. 모든 결과에 $1/1024$을 주는 확률이 $\mathcal{M}$의 원소이고, 그 평균은 $(1023 - 1023)/1024 = 0$입니다.
:::

## 확인 질문

:::check[(1)의 나무에서 시각 2 에 상태 2 에서만 1 을 주는 청구권의 시각 0 의 가격은 어떤 수일까요?]
평균은 $1/3 - 2a$이고 $0 < a < 1/6$이므로 $0$과 $1/3$ 사이의 모든 수입니다. 양 끝은 들어가지 않습니다.
:::

:::check[(3)에서 더한 자산의 가격을 시각 0 에 1/3 로 정하면 어떻게 될까요?]
$1/3$은 열린구간 $(1/3, 2/3)$에 들지 않으므로 어떤 가격 과정을 써도 차익거래가 있습니다. 새 자산을 $1/3$에 사고, 예시의 전략에서 모든 양의 부호를 바꾼 것을 함께 쓰면 처음 가치가 $0$이고 상태 $3$에서 $2$가 남습니다.
:::
