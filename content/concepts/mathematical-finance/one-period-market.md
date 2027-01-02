---
title: 한 시기의 유한 시장과 차익거래
title_en: One-Period Finite Market and Arbitrage
aliases: [한 시기의 시장, 차익거래, 무차익, 무차익 조건, 포트폴리오, 보수행렬, 한 가격의 법칙, arbitrage, no-arbitrage, payoff matrix, portfolio, law of one price]
kind: definition
field: mathematical-finance
msc: ["91G10", "91G20"]
level: undergrad
summary: 자산의 지금 가격과 상태마다의 보수를 벡터와 행렬로 적은 한 시기의 유한 시장을 정하고, 비용이 0 이하이고 보수가 0 이상이면서 둘이 모두 0 은 아닌 포트폴리오를 차익거래라 한다. 상태의 확률은 쓰지 않는다. 차익거래를 행렬 하나의 조건으로 적고, 차익거래가 없으면 보수의 대소가 비용의 대소로 옮겨진다는 것과 비용이 꼭 0 인 차익거래만 보면 되는 조건을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, standard-basis, standard-inner-product, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, discrete-probability-space]
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 1.1 Notation and Definitions, Linear Pricing, Definition 1, 3, p.2; Definition 4, p.3; 1.2 Pricing in Single-Period Models, Remark 3, p.5. for_swap_fut-options.pdf, 4.2 The 1-Period Binomial Model, Definition 4, 5, p.12"
    checked: original
    note: "MartingalePricingDiscreteModels.pdf 의 Definition 4 는 차익거래를 두 종류로 나눈다. A 형은 비용이 음수이고 보수가 모든 상태에서 0 인 것, B 형은 비용이 0 이하이고 보수가 0 이상이면서 0 이 아닌 것이다. for_swap_fut-options.pdf 의 Definition 4 는 A 형을 비용이 음수이고 보수가 0 이상인 것으로 적는다. 이 항목의 차익거래는 뒤의 A 형과 B 형을 합친 것이다. 출처는 상태마다 실제 확률이 양수로 정해져 있다고 하고(p.1) 이 항목은 확률을 두지 않는다. p.2 는 A 형의 차익거래가 없으면 가격이 보수에 관해 선형이라고 적는다. (2)의 (iii)과 같은 발상이다. Remark 3 은 실제 확률이 모든 상태에서 양수라는 것 말고는 거의 쓰이지 않는다고 적는다. 주의 '상태의 확률과 차익거래'와 같은 내용이다."
  - ref: riedel-finance-without-probabilistic-prior
    loc: "2.1 The Topological Model of Finance, Definition 2.1, p.5; Theorem 2.4 앞의 설명, p.9"
    checked: original
    note: "출처는 확률을 미리 정하지 않고, 비용이 0 이하이고 모든 상태에서 보수가 0 이상이며 어떤 상태에서 보수가 양수인 포트폴리오를 차익거래라 한다. 출처의 시장에는 가격과 보수가 1 인 자산이 들어 있다. 이 항목은 그런 자산을 가정하지 않으므로 비용이 음수이고 보수가 0 인 포트폴리오도 정의에 넣는다. p.9 는 차익거래가 없으면 보수가 같은 두 포트폴리오의 값이 같다고 적는다. (2)의 (iii)이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "2.9 Bounds for European options 의 첫머리, p.32; 2.14 Exercises, Exercise 2.4, p.40"
    checked: original
    note: "출처는 시각 T 의 값이 다른 포트폴리오의 값 이상인 포트폴리오는 그 전의 값도 그 이상이라는 것을 차익거래가 없다는 가정의 결론으로 적고 뒤의 논증에 쓴다. 이것이 (2)의 (i)이다. Exercise 2.4 는 이 대소가 어긋날 때 처음 비용이 0 인 거래 전략을 만들라고 한다. 남는 돈을 채권에 넣는 것이 (3)과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$, $n$이 자연수라 하자. 행렬과 그 행은 [[matrix|행렬]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이며 영벡터는 $0$으로 쓴다. 특히 $u > 0$은 $u$의 모든 성분이 양수라는 뜻이다.

**한 시기의 유한 시장.** $S \in \mathbb{R}^n$과 $m \times n$ 행렬 $D$의 순서쌍 $(S, D)$를 **한 시기의 유한 시장**(one-period finite market)이라 한다. 줄여서 시장이라고도 한다. 번호 $i \in \{1, \dots, n\}$을 **자산**(asset), 번호 $j \in \{1, \dots, m\}$을 **상태**(state)라 한다. $S_i$를 자산 $i$의 지금의 **가격**(price)이라 하고, $D$의 $(j, i)$ 성분을 상태 $j$에서 자산 $i$의 **보수**(payoff)라 한다. $D$를 **보수행렬**이라 한다. 가격과 보수는 음수여도 된다.

**포트폴리오.** $\theta \in \mathbb{R}^n$을 **포트폴리오**(portfolio)라 한다. $\theta_i$는 자산 $i$를 갖는 양이고, 음수여도 되며 정수가 아니어도 된다. 실수 $\langle S, \theta \rangle$를 $\theta$의 **비용**(cost), $D\theta \in \mathbb{R}^m$을 $\theta$의 **보수**라 한다.

**차익거래.** 포트폴리오 $\theta$가 **차익거래**(arbitrage)인 것은 정확히 다음 셋이 모두 성립할 때이다.

- $\langle S, \theta \rangle \le 0$이다.
- $D\theta \ge 0$이다.
- $\langle S, \theta \rangle < 0$이거나 $D\theta \ne 0$이다.

차익거래인 포트폴리오가 하나도 없으면 시장에 **차익거래가 없다**(no arbitrage)고 한다.

다음이 성립한다.

1. (행렬 하나로 적기) $D$의 행들 아래에 행 $-S$를 놓은 [[polyhedron|쌓은 행렬]] $M = \begin{pmatrix} D \\ -S \end{pmatrix}$에 대하여, $\theta \in \mathbb{R}^n$이 차익거래인 것은 정확히 $M\theta \ge 0$이고 $M\theta \ne 0$일 때이다.
2. (보수의 대소와 비용의 대소) 시장에 차익거래가 없는 것은 정확히 모든 $\theta, \eta \in \mathbb{R}^n$에서 다음 (i)과 (ii)가 성립할 때이다.
   - (i) $D\theta \ge D\eta$이면 $\langle S, \theta \rangle \ge \langle S, \eta \rangle$이다.
   - (ii) $D\theta \ge D\eta$이고 $D\theta \ne D\eta$이면 $\langle S, \theta \rangle > \langle S, \eta \rangle$이다.

   따라서 차익거래가 없으면 다음도 성립한다.
   - (iii) (한 가격의 법칙) $D\theta = D\eta$이면 $\langle S, \theta \rangle = \langle S, \eta \rangle$이다.
   - (iv) $b \in \mathbb{R}^n$이 $Db > 0$이면 $\langle S, b \rangle > 0$이다.
3. (비용이 $0$인 차익거래) $Db > 0$이고 $\langle S, b \rangle > 0$인 $b \in \mathbb{R}^n$이 있다고 하자. 차익거래가 있는 것은 정확히 $\langle S, \theta \rangle = 0$, $D\theta \ge 0$, $D\theta \ne 0$인 $\theta \in \mathbb{R}^n$이 있을 때이다.
:::

:::english
Let $m$, $n$ be natural numbers. $\langle \cdot, \cdot \rangle$ is the standard inner product, $\le$ and $<$ between vectors refer to the componentwise order, and $0$ also denotes the zero vector. In particular $u > 0$ means that every component of $u$ is positive.

**One-period finite market.** An ordered pair $(S, D)$ of $S \in \mathbb{R}^n$ and an $m \times n$ matrix $D$ is called a **one-period finite market**, or simply a market. The indices $i \in \{1, \dots, n\}$ are the **assets** and the indices $j \in \{1, \dots, m\}$ are the **states**. $S_i$ is the present **price** of asset $i$, and the $(j, i)$ entry of $D$ is the **payoff** of asset $i$ in state $j$. $D$ is the **payoff matrix**. Prices and payoffs may be negative.

**Portfolios.** A vector $\theta \in \mathbb{R}^n$ is called a **portfolio**. $\theta_i$ is the amount held of asset $i$; it may be negative and need not be an integer. The real number $\langle S, \theta \rangle$ is the **cost** of $\theta$ and $D\theta \in \mathbb{R}^m$ is the **payoff** of $\theta$.

**Arbitrage.** A portfolio $\theta$ is an **arbitrage** exactly when all three of the following hold.

- $\langle S, \theta \rangle \le 0$.
- $D\theta \ge 0$.
- $\langle S, \theta \rangle < 0$ or $D\theta \ne 0$.

If no portfolio is an arbitrage, the market is said to have **no arbitrage**.

The following hold.

1. (One matrix) Let $M = \begin{pmatrix} D \\ -S \end{pmatrix}$ be the stacked matrix with the row $-S$ below the rows of $D$. Then $\theta \in \mathbb{R}^n$ is an arbitrage exactly when $M\theta \ge 0$ and $M\theta \ne 0$.
2. (Comparing payoffs and comparing costs) The market has no arbitrage exactly when (i) and (ii) below hold for all $\theta, \eta \in \mathbb{R}^n$.
   - (i) If $D\theta \ge D\eta$, then $\langle S, \theta \rangle \ge \langle S, \eta \rangle$.
   - (ii) If $D\theta \ge D\eta$ and $D\theta \ne D\eta$, then $\langle S, \theta \rangle > \langle S, \eta \rangle$.

   Hence, if there is no arbitrage, the following hold as well.
   - (iii) (Law of one price) If $D\theta = D\eta$, then $\langle S, \theta \rangle = \langle S, \eta \rangle$.
   - (iv) If $b \in \mathbb{R}^n$ satisfies $Db > 0$, then $\langle S, b \rangle > 0$.
3. (Arbitrage of cost zero) Suppose that there is $b \in \mathbb{R}^n$ with $Db > 0$ and $\langle S, b \rangle > 0$. Then an arbitrage exists exactly when there is $\theta \in \mathbb{R}^n$ with $\langle S, \theta \rangle = 0$, $D\theta \ge 0$ and $D\theta \ne 0$.
:::

## 직관

시각이 둘뿐인 세계입니다. 지금 자산을 사고팔고, 한 시기 뒤에 $m$개의 상태 가운데 하나가 나타납니다. 어느 상태가 나타날지는 모르지만 상태마다 자산이 얼마를 주는지는 표로 알고 있습니다. 그 표가 $D$입니다. 행 하나가 상태 하나이고 열 하나가 자산 하나입니다. $\theta_i$가 음수라는 것은 자산 $i$를 지금 팔고 나중에 그 보수를 내주기로 한 것입니다.

차익거래는 내는 것 없이 받기만 하는 거래입니다. 복권에 빗대면, 공짜로 얻었고 꽝이어도 잃는 것이 없으며 당첨되는 경우가 하나라도 있는 복권이 $\langle S, \theta \rangle \le 0$, $D\theta \ge 0$, $D\theta \ne 0$에 해당합니다. 지금 돈을 받고 나중에 아무것도 내주지 않는 거래도 여기에 듭니다. 셋째 조건은 아무 일도 하지 않는 $\theta = 0$을 빼기 위한 것입니다.

이 정의는 모형 안의 말입니다. 가격 $S$와 보수 $D$는 주어진 수이고, 이 수들이 어디서 왔는지는 묻지 않습니다. 거래에 드는 비용이나 살 수 있는 양의 한계도 넣지 않았습니다.

(2)는 차익거래가 없다는 조건을 계산에 쓰는 방법입니다. 두 포트폴리오의 보수를 상태마다 비교하면 비용도 비교됩니다. 확률을 몰라도 가격 사이의 부등식이 나오는 까닭이 여기에 있습니다.

## 증명

:::proof
성분별 순서의 번호를 "순서의 (2)"처럼 쓴다.

**(1)의 증명.** [[polyhedron|다면체]]의 (1)의 (ii)에 의해 $M\theta = D\theta \frown (-\langle S, \theta \rangle)e_1$이다. 순서의 (7)에 의해 $M\theta \ge 0$인 것은 정확히 $D\theta \ge 0$이고 $-\langle S, \theta \rangle \ge 0$일 때, 곧 $D\theta \ge 0$이고 $\langle S, \theta \rangle \le 0$일 때이다. 이것이 정의의 처음 두 조건이다. [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 정의에 의해 $M\theta \ne 0$인 것은 정확히 $D\theta \ne 0$이거나 $\langle S, \theta \rangle \ne 0$일 때이고, $\langle S, \theta \rangle \le 0$이면 $\langle S, \theta \rangle \ne 0$은 $\langle S, \theta \rangle < 0$과 같은 말이다. 따라서 처음 두 조건이 성립할 때 셋째 조건은 $M\theta \ne 0$과 같은 말이다.

**(2)의 증명.** 차익거래가 없다고 하고 $D\theta \ge D\eta$라 하자. $\zeta = \theta - \eta$로 두면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)와 순서의 (2)의 (iii)에 의해 $D\zeta = D\theta - D\eta \ge 0$이고, $\langle S, \zeta \rangle = \langle S, \theta \rangle - \langle S, \eta \rangle$이다. $\langle S, \zeta \rangle < 0$이면 $\zeta$는 차익거래이므로 $\langle S, \zeta \rangle \ge 0$이다. 이것이 (i)이다. 여기에 $D\theta \ne D\eta$이면 $D\zeta \ne 0$이고, $\langle S, \zeta \rangle \le 0$이면 $\zeta$가 차익거래이므로 $\langle S, \zeta \rangle > 0$이다. 이것이 (ii)이다.

거꾸로 모든 $\theta$, $\eta$에서 (i)과 (ii)가 성립한다고 하고 $\theta$가 차익거래라 하자. $\eta = 0$으로 두면 $D\eta = 0$이고 $\langle S, \eta \rangle = 0$이다. $D\theta \ge 0$이므로 (i)에 의해 $\langle S, \theta \rangle \ge 0$이고, 차익거래의 첫 조건과 합하면 $\langle S, \theta \rangle = 0$이다. 그러면 셋째 조건에 의해 $D\theta \ne 0$이고, (ii)에 의해 $\langle S, \theta \rangle > 0$이므로 모순이다. 따라서 차익거래가 없다.

이제 차익거래가 없다고 하자. $D\theta = D\eta$이면 $D\theta \ge D\eta$이고 $D\eta \ge D\theta$이므로 (i)을 두 번 써서 (iii)을 얻는다. $Db > 0$이면 $m \ge 1$이므로 $Db \ge 0$이고 $Db \ne 0$이다(순서의 (1)의 (iii)). (ii)를 $\theta = b$, $\eta = 0$에 쓰면 (iv)이다.

**(3)의 증명.** 조건을 만족하는 $\theta$는 정의에 의해 차익거래이다. 거꾸로 $\theta$가 차익거래라 하자. $c = -\langle S, \theta \rangle / \langle S, b \rangle$로 두면 $c \ge 0$이다. $\theta' = \theta + cb$의 비용은
$$
\langle S, \theta' \rangle = \langle S, \theta \rangle + c\langle S, b \rangle = 0
$$
이고 보수는 $D\theta' = D\theta + c\,Db$이다. $\langle S, \theta \rangle = 0$이면 $c = 0$이고 $\theta' = \theta$이며, 차익거래의 셋째 조건에 의해 $D\theta' \ne 0$이다. $D\theta' \ge 0$은 둘째 조건이다. $\langle S, \theta \rangle < 0$이면 $c > 0$이므로 $c\,Db > 0$이고, $D\theta \ge 0$이므로 순서의 (2)의 (iv)에 의해 $D\theta' > 0$이다. 이때에도 $D\theta' \ge 0$이고 $D\theta' \ne 0$이다.
:::

## 예시와 반례

:::example[차익거래가 없는 시장]
상태가 둘, 자산이 둘이고
$$
S = (1, 2), \quad D = \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix}
$$
이라 합시다. 자산 $1$은 지금 $1$이고 어느 상태에서나 $1$을 줍니다. 자산 $2$는 지금 $2$이고 첫째 상태에서 $3$, 둘째 상태에서 $1$을 줍니다. $\theta = (a, c)$의 보수는 $(a + 3c, a + c)$이고 비용은
$$
a + 2c = \tfrac{1}{2}(a + 3c) + \tfrac{1}{2}(a + c)
$$
입니다. 보수의 두 성분이 모두 $0$ 이상이면 비용도 $0$ 이상이고, 비용이 $0$이면 두 성분이 모두 $0$입니다. 따라서 차익거래가 없습니다.
:::

:::example[자산 $2$의 가격을 $3$으로 올린 시장]
위의 시장에서 자산 $2$의 가격만 $3$으로 올려 $S = (1, 3)$이라 합시다. 자산 $2$를 하나 팔고 자산 $1$을 셋 사는 $\theta = (3, -1)$은 비용이 $3 - 3 = 0$이고 보수가 $(0, 2)$이므로 차익거래입니다.
:::

:::counterexample[한 가격의 법칙만으로는 모자라는 시장]
바로 위의 $S = (1, 3)$인 시장에서 $D\theta = D\eta$이면 $(a + 3c, a + c)$가 같으므로 $\theta = \eta$이고 비용도 같습니다. 곧 (2)의 (iii)이 성립하지만 차익거래가 있습니다. (iii)은 차익거래가 없다는 것보다 약한 조건입니다.
:::

:::counterexample[(3)에서 $\langle S, b \rangle > 0$을 뺀 경우]
$m = n = 1$이고 $S = -e_1$, $D = \begin{pmatrix} 1 \end{pmatrix}$이라 합시다. 가격이 $-1$이고 보수가 $1$인 자산 하나입니다. $b = e_1$은 $Db > 0$이고 $\langle S, b \rangle = -1$입니다. $e_1$은 비용이 음수이고 보수가 $0$ 이상이므로 차익거래입니다. 그런데 비용이 $0$인 포트폴리오는 $0$뿐이고 그 보수는 $0$이므로, 비용이 $0$인 차익거래는 없습니다.
:::

:::remark[상태의 확률과 차익거래]
정의에 상태의 확률이 나오지 않습니다. 상태의 집합 $\{1, \dots, m\}$에 모든 값이 양수인 확률 질량 함수를 주어 [[discrete-probability-space|이산 확률공간]]으로 만들고 그 확률을 $P$라 합시다. 그 항목의 (2)에 의해 확률이 $0$인 사건은 공집합뿐입니다. 따라서 $D\theta \ge 0$은 "보수가 $0$ 이상일 확률이 $1$이다"와 같고, $D\theta \ge 0$일 때 $D\theta \ne 0$은 "보수가 양수일 확률이 양수이다"와 같습니다. 값이 모두 양수인 한 어떤 확률 질량 함수를 주어도 차익거래인 포트폴리오는 달라지지 않습니다.
:::

## 확인 질문

:::check[두 자산의 보수가 모든 상태에서 같고 가격이 다르면 차익거래가 있습니까?]
있습니다. 자산 $1$과 $2$가 그런 자산이고 $S_1 < S_2$라 하면 $\theta = e_1 - e_2$의 보수는 $0$이고 비용은 $S_1 - S_2 < 0$입니다. 보수가 $0$이어도 비용이 음수이므로 차익거래입니다.
:::

:::check[보수행렬이 영행렬인 시장에 차익거래가 없는 것은 언제입니까?]
$S = 0$일 때뿐입니다. 모든 포트폴리오의 보수가 $0$이므로, 차익거래는 비용이 음수인 포트폴리오입니다. $S \ne 0$이면 $\theta = -S$의 비용이 $-\langle S, S \rangle < 0$입니다. $S = 0$이면 모든 비용이 $0$이므로 차익거래가 없습니다.
:::
