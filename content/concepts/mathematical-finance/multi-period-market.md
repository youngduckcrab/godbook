---
title: 여러 시기의 유한 시장
title_en: Multi-Period Finite Market
aliases: [거래 전략, 자기조달, 자기조달 전략, 할인가격, 할인 이득, 여러 시기의 차익거래, trading strategy, self-financing strategy, discounted price, discounted gain, multi-period model]
kind: definition
field: mathematical-finance
msc: ["91G20", "91G15"]
level: undergrad
summary: 유한한 상태의 집합과 시각마다 드러나는 역사, 자산의 가격을 놓아 여러 시기의 유한 시장을 정한다. 거래 전략은 그때까지의 역사만 보고 다음 시기에 가질 양을 정하고, 중간에 돈을 넣거나 빼지 않으면 자기조달이라 한다. 할인한 가치가 처음의 값에 할인가격의 증분을 더한 것임을 보이고, 차익거래를 이득의 부분공간의 조건으로 바꾸어 한 시기의 시장 하나로 모은다.
requires: [componentwise-order-on-rn, sum-over-a-finite-set, finite-martingale, linear-combination-and-span, one-period-market, telescoping-sum, matrix-vector-product]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 2.1 Notation and Definitions (p.9–11), Definition 10–13, 식 (6) (p.10), Definition 14 (p.11); Definition 6 (p.3)"
    checked: original
    note: "출처는 자산의 번호를 0, …, N, 시기의 수를 T 로 쓴다. 이 항목의 d, N 이 각각 출처의 N, T 이다. 출처의 predictable 이 시각 t − 1 까지로 정해진다는 것이고, 거래 전략(Definition 11), 가치(Definition 12), 자기조달(Definition 13)은 같은 것이다. 출처의 식 (6)은 할인하지 않은 가치의 증분의 식이고 (1)의 (iii)은 가격이 늘 양수인 자산 0 으로 나눈 꼴이다. Definition 14 는 비용이 음수이고 마지막 가치가 0 인 A 형과, 처음 가치가 0 이고 마지막 가치가 0 이상이면서 실제 확률에 관한 평균이 양수인 B 형을 차익거래라 한다. 이 항목은 확률을 두지 않고, 비용이 음수이고 마지막 가치가 0 이상인 것도 차익거래에 넣는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "4.1절 1st Fundamental Theorem of Asset Pricing, Definition 4.1.1 (p.67)"
    checked: original
    note: "출처는 확률이 있는 시장에서 처음 값이 0 이고 어떤 시각 T 의 값이 확률 1 로 0 이상이며 양수일 확률이 양수인 포트폴리오를 차익거래라 한다. 이것이 (4)의 (나)에 해당한다. 이 항목은 시각을 마지막 시각 N 으로 고정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 원소가 $m \ge 1$개인 유한집합, $N$과 $d$는 자연수이다. $\Omega$의 원소를 $\omega_1, \dots, \omega_m$으로 늘어놓아 두고, 함수 $Y : \Omega \to \mathbb{R}$를 $\mathbb{R}^m$의 벡터 $(Y(\omega_1), \dots, Y(\omega_m))$으로도 본다. 함수의 합과 곱과 몫은 값마다의 것이고, 함수 사이의 $\le$와 $>$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이다. 곧 $Y \ge 0$은 모든 $\omega$에서 $Y(\omega) \ge 0$이라는 뜻이고 $Y > 0$은 모든 $\omega$에서 $Y(\omega) > 0$이라는 뜻이다. 모든 값이 $1$인 함수를 $\mathbf{1}$로 쓰고, $\chi_E$는 집합 $E \subseteq \Omega$의 원소에서 $1$이고 다른 곳에서 $0$인 함수이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]과 실수의 유한 합이다.

역사의 자료 $Z_0, \dots, Z_N$, 시각 $t$까지의 역사 $Z_{\le t}$, "시각 $t$까지로 정해진다"는 [[finite-martingale|유한 시각의 마팅게일]]의 것이다. 이 셋의 정의와 그 항목의 (1)은 $\Omega$ 위의 확률을 쓰지 않는다.

**여러 시기의 유한 시장.** 다음 자료를 $N$시기의 **유한 시장**(finite market with $N$ periods)이라 한다.

- $\Omega$ 위의 역사의 자료 $Z_0, \dots, Z_N$. $Z_0$은 상수함수이다.
- $0 \le i \le d$와 $0 \le t \le N$마다 시각 $t$까지로 정해지는 함수 $S^i_t : \Omega \to \mathbb{R}$. 모든 $t$에서 $S^0_t > 0$이다.

$\Omega$의 원소를 **상태**라 하고, $S^i_t$를 시각 $t$의 자산 $i$의 **가격**이라 한다. $X^i_t = S^i_t/S^0_t$를 **할인가격**(discounted price)이라 한다. $X^0_t = \mathbf{1}$이다. 시각 $0$까지로 정해지는 함수는 $Z_0$이 상수함수이므로 상수함수이고, 그 값인 실수와 같은 것으로 본다.

**다음 역사.** $1 \le t \le N$이고 $h$가 시각 $t - 1$까지의 역사, 곧 $h \in Z_{\le t-1}(\Omega)$일 때 $C(h) = \{Z_{\le t}(\omega) : \omega \in \Omega,\ Z_{\le t-1}(\omega) = h\}$의 원소를 $h$의 **다음 역사**라 한다. $Y$가 시각 $t$까지로 정해지는 함수이고 $k \in Z_{\le t}(\Omega)$이면 $Z_{\le t}(\omega) = k$인 모든 $\omega$에서 $Y(\omega)$가 같으므로 그 값을 $Y(k)$로 쓴다.

**거래 전략.** $0 \le i \le d$와 $1 \le t \le N$마다 시각 $t - 1$까지로 정해지는 함수 $\theta^i_t : \Omega \to \mathbb{R}$가 있을 때, 이 함수들의 모임 $\theta$를 **거래 전략**(trading strategy)이라 한다. $\theta^i_t$는 시각 $t - 1$부터 $t$까지 자산 $i$를 갖는 양이고 음수여도 된다. $\theta$의 **가치**(value)를
$$
\begin{aligned}
V_0(\theta) &= \sum_{i=0}^{d} \theta^i_1S^i_0, \\
V_t(\theta) &= \sum_{i=0}^{d} \theta^i_tS^i_t \quad (1 \le t \le N)
\end{aligned}
$$
로 정한다. $1 \le t < N$인 모든 $t$에서
$$
\sum_{i=0}^{d} \theta^i_tS^i_t = \sum_{i=0}^{d} \theta^i_{t+1}S^i_t
$$
이면 $\theta$가 **자기조달**(self-financing)이라 한다. 거래 전략 $\theta$와 $0 \le t \le N$에 대하여
$$
G_t(\theta) = \sum_{s=1}^{t} \sum_{i=1}^{d} \theta^i_s(X^i_s - X^i_{s-1})
$$
을 시각 $t$까지의 **할인 이득**(discounted gain)이라 한다. $G_0(\theta) = 0$이다. 마지막 할인 이득 $G_N(\theta)$ 전체의 집합을 $\mathcal{G}$로 쓴다.

**차익거래.** 자기조달 거래 전략 $\theta$가 **차익거래**(arbitrage)인 것은 정확히 $V_0(\theta) \le 0$이고 $V_N(\theta) \ge 0$이며, $V_0(\theta) < 0$이거나 $V_N(\theta) \ne 0$일 때이다. 차익거래가 하나도 없으면 시장에 차익거래가 없다고 한다.

다음이 성립한다.

1. (가치와 이득)
   - (i) 모든 거래 전략 $\theta$와 $0 \le t \le N$에서 $V_t(\theta)$와 $G_t(\theta)$는 시각 $t$까지로 정해진다.
   - (ii) $\theta$, $\eta$가 자기조달이고 $\alpha$, $\beta$가 실수이면 $\alpha\theta^i_t + \beta\eta^i_t$로 된 거래 전략도 자기조달이고, 그 가치는 모든 $t$에서 $\alpha V_t(\theta) + \beta V_t(\eta)$이다.
   - (iii) $\theta$가 자기조달이면 $0 \le t \le N$인 모든 $t$에서
     $$
     \frac{V_t(\theta)}{S^0_t} = \frac{V_0(\theta)}{S^0_0} + G_t(\theta)
     $$
     이다.
2. (자산 $0$으로 맞추기) $v$가 실수이고, $1 \le i \le d$와 $1 \le t \le N$마다 시각 $t - 1$까지로 정해지는 함수 $\theta^i_t$가 있다고 하자. 그러면 이 함수들에 더해 $\theta$를 $V_0(\theta) = v$인 자기조달 거래 전략이 되게 하는 $\theta^0_1, \dots, \theta^0_N$이 정확히 하나 있다.
3. (이득의 공간) $1 \le t \le N$, $1 \le i \le d$, $h \in Z_{\le t-1}(\Omega)$마다
   $$
   g_{t,i,h} = \chi_{\{Z_{\le t-1} = h\}}(X^i_t - X^i_{t-1})
   $$
   로 둔다. 이런 함수는 유한 개이고, $\mathcal{G}$는 이 함수들의 [[linear-combination-and-span|생성]]이다. 특히 $\mathcal{G}$는 $\mathbb{R}^m$의 부분공간이다. 또 실수 $v$에 대하여, $V_0(\theta) = v$인 자기조달 거래 전략 $\theta$의 $V_N(\theta)/S^0_N$ 전체의 집합은 $\{(v/S^0_0)\mathbf{1} + G : G \in \mathcal{G}\}$이다.
4. (차익거래의 판정) 다음 셋은 서로 같은 말이다.
   - (가) 차익거래가 있다.
   - (나) $V_0(\theta) = 0$, $V_N(\theta) \ge 0$, $V_N(\theta) \ne 0$인 자기조달 거래 전략 $\theta$가 있다.
   - (다) $G \ge 0$이고 $G \ne 0$인 $G \in \mathcal{G}$가 있다.
5. (한 시기일 때) $N = 1$이라 하자. 자산을 $0, \dots, d$의 순서로 세어 $S = (S^0_0, \dots, S^d_0) \in \mathbb{R}^{d+1}$로 두고, $(j, i + 1)$ 성분이 $S^i_1(\omega_j)$인 $m \times (d + 1)$ 행렬을 $D$라 하자. 거래 전략은 벡터 $\theta = (\theta^0_1, \dots, \theta^d_1) \in \mathbb{R}^{d+1}$과 같은 것이고 모두 자기조달이며, $V_0(\theta) = \langle S, \theta \rangle$, $V_1(\theta) = D\theta$이다. 차익거래는 [[one-period-market|한 시기의 유한 시장과 차익거래]]의 시장 $(S, D)$의 차익거래와 같은 것이다.
6. (한 시기의 시장 하나로 모으기) (3)의 함수들을 $g_1, \dots, g_r$로 늘어놓자. 첫째 열이 $\mathbf{1}$이고 나머지 열이 차례로 $g_1, \dots, g_r$인 $m \times (r + 1)$ 행렬을 $\bar{D}$라 하고 $\bar{S} = (1, 0, \dots, 0) \in \mathbb{R}^{r+1}$로 두자. 비용이 $v$인 $(\bar{S}, \bar{D})$의 포트폴리오의 보수 전체의 집합은 $\{v\mathbf{1} + G : G \in \mathcal{G}\}$이다. 여러 시기의 시장에 차익거래가 없는 것은 정확히 한 시기의 시장 $(\bar{S}, \bar{D})$에 차익거래가 없을 때이다.
:::

:::english
Let $\Omega$ be a finite set with $m \ge 1$ elements, and $N$, $d$ natural numbers. We list the elements of $\Omega$ as $\omega_1, \dots, \omega_m$ and also regard a function $Y : \Omega \to \mathbb{R}$ as the vector $(Y(\omega_1), \dots, Y(\omega_m)) \in \mathbb{R}^m$. Operations on functions are valuewise; $Y \ge 0$ and $Y > 0$ mean that all values are $\ge 0$ and $> 0$, respectively. The function with all values $1$ is written $\mathbf{1}$, and $\chi_E$ is the function equal to $1$ on $E \subseteq \Omega$ and $0$ elsewhere. History data $Z_0, \dots, Z_N$, the history $Z_{\le t}$ and "determined by time $t$" are as for finite martingales; these notions do not use a probability on $\Omega$.

**Multi-period finite market.** A **finite market with $N$ periods** consists of history data $Z_0, \dots, Z_N$ on $\Omega$ with $Z_0$ constant, and, for $0 \le i \le d$ and $0 \le t \le N$, functions $S^i_t : \Omega \to \mathbb{R}$ determined by time $t$, with $S^0_t > 0$ for all $t$. Elements of $\Omega$ are **states**, $S^i_t$ is the **price** of asset $i$ at time $t$, and $X^i_t = S^i_t/S^0_t$ is the **discounted price**; $X^0_t = \mathbf{1}$. A function determined by time $0$ is constant and is identified with its value.

**Next histories.** For $1 \le t \le N$ and $h \in Z_{\le t-1}(\Omega)$, the elements of $C(h) = \{Z_{\le t}(\omega) : \omega \in \Omega,\ Z_{\le t-1}(\omega) = h\}$ are the **next histories** of $h$. If $Y$ is determined by time $t$ and $k \in Z_{\le t}(\Omega)$, we write $Y(k)$ for the common value of $Y$ on $\{Z_{\le t} = k\}$.

**Trading strategy.** A **trading strategy** $\theta$ is a family of functions $\theta^i_t : \Omega \to \mathbb{R}$, $0 \le i \le d$, $1 \le t \le N$, with $\theta^i_t$ determined by time $t - 1$; $\theta^i_t$ is the amount of asset $i$ held from time $t - 1$ to $t$ and may be negative. Its **value** is $V_0(\theta) = \sum_{i=0}^{d} \theta^i_1S^i_0$ and $V_t(\theta) = \sum_{i=0}^{d} \theta^i_tS^i_t$ for $1 \le t \le N$. It is **self-financing** if $\sum_{i=0}^{d} \theta^i_tS^i_t = \sum_{i=0}^{d} \theta^i_{t+1}S^i_t$ for all $1 \le t < N$. Its **discounted gain** up to time $t$ is $G_t(\theta) = \sum_{s=1}^{t} \sum_{i=1}^{d} \theta^i_s(X^i_s - X^i_{s-1})$, so $G_0(\theta) = 0$. The set of all final gains $G_N(\theta)$ is denoted by $\mathcal{G}$.

**Arbitrage.** A self-financing strategy $\theta$ is an **arbitrage** if $V_0(\theta) \le 0$, $V_N(\theta) \ge 0$, and $V_0(\theta) < 0$ or $V_N(\theta) \ne 0$. If there is none, the market has no arbitrage.

1. (Value and gain)
   - (i) For every strategy $\theta$ and $0 \le t \le N$, $V_t(\theta)$ and $G_t(\theta)$ are determined by time $t$.
   - (ii) If $\theta$, $\eta$ are self-financing and $\alpha, \beta \in \mathbb{R}$, the strategy $\alpha\theta^i_t + \beta\eta^i_t$ is self-financing with value $\alpha V_t(\theta) + \beta V_t(\eta)$ at every $t$.
   - (iii) If $\theta$ is self-financing, then $V_t(\theta)/S^0_t = V_0(\theta)/S^0_0 + G_t(\theta)$ for all $0 \le t \le N$.
2. (Adjusting with asset $0$) Given $v \in \mathbb{R}$ and functions $\theta^i_t$, $1 \le i \le d$, $1 \le t \le N$, determined by time $t - 1$, there is exactly one choice of $\theta^0_1, \dots, \theta^0_N$ that makes $\theta$ a self-financing strategy with $V_0(\theta) = v$.
3. (Space of gains) For $1 \le t \le N$, $1 \le i \le d$ and $h \in Z_{\le t-1}(\Omega)$ put $g_{t,i,h} = \chi_{\{Z_{\le t-1} = h\}}(X^i_t - X^i_{t-1})$. These are finitely many functions, and $\mathcal{G}$ is their span; in particular $\mathcal{G}$ is a subspace of $\mathbb{R}^m$. For real $v$, the set of all $V_N(\theta)/S^0_N$ with $\theta$ self-financing and $V_0(\theta) = v$ is $\{(v/S^0_0)\mathbf{1} + G : G \in \mathcal{G}\}$.
4. (Criterion for arbitrage) The following are equivalent: (a) there is an arbitrage; (b) there is a self-financing $\theta$ with $V_0(\theta) = 0$, $V_N(\theta) \ge 0$ and $V_N(\theta) \ne 0$; (c) there is $G \in \mathcal{G}$ with $G \ge 0$ and $G \ne 0$.
5. (One period) Let $N = 1$. Counting the assets in the order $0, \dots, d$, put $S = (S^0_0, \dots, S^d_0) \in \mathbb{R}^{d+1}$ and let $D$ be the $m \times (d + 1)$ matrix with entries $S^i_1(\omega_j)$ in position $(j, i + 1)$. Strategies are the same as vectors $\theta = (\theta^0_1, \dots, \theta^d_1) \in \mathbb{R}^{d+1}$, all are self-financing, and $V_0(\theta) = \langle S, \theta \rangle$, $V_1(\theta) = D\theta$. An arbitrage is the same as an arbitrage in the one-period finite market $(S, D)$.
6. (Collecting into one one-period market) List the functions of (3) as $g_1, \dots, g_r$. Let $\bar{D}$ be the $m \times (r + 1)$ matrix with first column $\mathbf{1}$ and remaining columns $g_1, \dots, g_r$, and $\bar{S} = (1, 0, \dots, 0) \in \mathbb{R}^{r+1}$. The set of payoffs of portfolios of $(\bar{S}, \bar{D})$ with cost $v$ is $\{v\mathbf{1} + G : G \in \mathcal{G}\}$. The multi-period market has no arbitrage exactly when the one-period market $(\bar{S}, \bar{D})$ has no arbitrage.
:::

## 직관

상태 $\omega$ 하나는 처음부터 끝까지의 이야기 하나입니다. 시각 $t$에는 이야기의 앞부분 $Z_{\le t}(\omega)$만 드러나 있고, 앞부분이 같은 이야기들은 아직 구별할 수 없습니다. 가지를 쳐 나가는 나무로 그리면 역사는 마디이고, 다음 역사는 그 마디에서 나가는 가지의 끝입니다.

거래 전략에서 $\theta^i_t$가 시각 $t$가 아니라 $t - 1$까지로 정해진다는 조건이 중요합니다. 시각 $t$의 가격을 보고 나서 시각 $t - 1$에 샀다고 할 수는 없기 때문입니다.

자기조달은 지갑을 더 열지 않는다는 뜻입니다. 시각 $t$에 가진 것을 모두 팔아 얻은 돈이 새로 사는 데 드는 돈과 같습니다. 그러면 재산이 변하는 까닭은 가격의 변화뿐입니다. 자산 $0$의 가격을 단위로 삼아 재면 자산 $0$은 늘 $1$이므로 재산의 변화에 끼어들지 않고, 나머지 자산의 할인가격의 증분만 남습니다. 이것이 (1)의 (iii)이고, (2)는 남는 돈과 모자라는 돈을 자산 $0$이 흡수하므로 나머지 양은 자유롭게 정해도 된다는 말입니다.

(6)은 여러 시기의 거래를 비용이 $0$인 표들의 묶음으로 봅니다. 표 $g_{t,i,h}$는 역사 $h$가 나타나면 시각 $t - 1$에 자산 $i$를 한 단위 사서 시각 $t$에 파는 거래의 할인 이득입니다. 모든 전략의 할인 이득은 이 표들을 섞은 것이므로, 여러 시기의 문제를 한 시기의 문제로 바꿀 수 있습니다.

이 정의에는 상태의 확률이 없습니다. 상태가 얼마나 자주 나타나는지는 차익거래가 있는지를 정하는 데 쓰이지 않습니다.

## 증명

:::idea
자기조달의 조건을 자산 $0$의 가격으로 나누면 할인가격의 등식이 되고, 이것으로 이웃한 두 시각의 할인한 가치의 차를 계산한다. 나머지는 $\theta^i_t$를 역사마다의 값으로 나누어 적는 것이다.
:::

:::hint
$V_{t-1}(\theta)/S^0_{t-1} = \sum_{i=0}^{d} \theta^i_tX^i_{t-1}$이 $1 \le t \le N$인 모든 $t$에서 성립하는지 본다.
:::

:::hint
시각 $t - 1$까지로 정해지는 함수는 $\chi_{\{Z_{\le t-1} = h\}}$들의 일차결합이다.
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 (1)을 쓴다. 그 항목의 (1)의 (iii)에 의해 $X^i_t$는 시각 $t$까지로 정해진다.

**(1)** (i) $t \ge 1$이면 $\theta^i_t$는 시각 $t - 1$까지로 정해지므로 시각 $t$까지로도 정해지고, $S^i_t$와의 곱과 그 합도 그렇다. $t = 0$이면 $\theta^i_1$과 $S^i_0$이 시각 $0$까지로 정해진다. $G_t(\theta)$의 각 항은 시각 $s \le t$까지로 정해지는 함수의 곱이다.

(ii) 시각 $t - 1$까지로 정해지는 함수의 일차결합은 시각 $t - 1$까지로 정해진다. 자기조달의 식과 가치의 식은 $\theta$에 대해 일차이므로 나머지가 나온다.

(iii) $1 \le t \le N$이면
$$
\frac{V_{t-1}(\theta)}{S^0_{t-1}} = \sum_{i=0}^{d} \theta^i_tX^i_{t-1}
$$
이다. $t = 1$이면 $V_0(\theta)$의 정의이고, $t \ge 2$이면 시각 $t - 1$의 자기조달의 식을 $S^0_{t-1}$로 나눈 것이다. 또 $V_t(\theta)/S^0_t = \sum_{i=0}^{d} \theta^i_tX^i_t$이다. 빼면 $X^0_t - X^0_{t-1} = 0$이므로
$$
\begin{aligned}
&\frac{V_t(\theta)}{S^0_t} - \frac{V_{t-1}(\theta)}{S^0_{t-1}} \\
&\quad = \sum_{i=1}^{d} \theta^i_t(X^i_t - X^i_{t-1})
\end{aligned}
$$
이다. $1$부터 $t$까지 더하면 [[telescoping-sum|망원 합]]의 (1)에 의해 결론이 나온다. $t = 0$이면 두 쪽이 같다.

**(2)** 먼저 하나뿐임을 보인다. $\theta$가 $V_0(\theta) = v$인 자기조달 거래 전략이면 (1)의 (iii)의 증명의 첫 식과 (iii)에 의해 $1 \le t \le N$에서
$$
\begin{aligned}
\theta^0_t &= \frac{V_{t-1}(\theta)}{S^0_{t-1}} - \sum_{i=1}^{d} \theta^i_tX^i_{t-1} \\
&= \frac{v}{S^0_0} + G_{t-1}(\theta) - \sum_{i=1}^{d} \theta^i_tX^i_{t-1}
\end{aligned}
$$
이다. $G_{t-1}(\theta)$는 $i \ge 1$인 $\theta^i_s$로만 정해지므로 오른쪽은 주어진 것으로 정해진다.

거꾸로 마지막 식으로 $\theta^0_t$를 정하자. 오른쪽은 시각 $t - 1$까지로 정해진다. $t = 1$에서 $\sum_{i=0}^{d} \theta^i_1X^i_0 = v/S^0_0$이므로 $V_0(\theta) = v$이다. $1 \le t \le N$에서
$$
\begin{aligned}
\sum_{i=0}^{d} \theta^i_tX^i_{t-1} &= \frac{v}{S^0_0} + G_{t-1}(\theta), \\
\sum_{i=0}^{d} \theta^i_tX^i_t &= \frac{v}{S^0_0} + G_t(\theta)
\end{aligned}
$$
이다. 둘째 식은 첫째 식에 $\sum_{i=1}^{d} \theta^i_t(X^i_t - X^i_{t-1})$을 더한 것이다. $1 \le t < N$일 때 $t$에서의 둘째 식과 $t + 1$에서의 첫째 식을 견주고 $S^0_t$를 곱하면 자기조달의 식이다.

**(3)** $\Omega$가 유한집합이므로 $Z_{\le t-1}(\Omega)$도 유한집합이고, $g_{t,i,h}$는 유한 개이다. 거래 전략 $\theta$에서 $\theta^i_t$는 시각 $t - 1$까지로 정해지므로
$$
\theta^i_t = \sum_{h \in Z_{\le t-1}(\Omega)} \theta^i_t(h)\,\chi_{\{Z_{\le t-1} = h\}}
$$
이고, 따라서 $G_N(\theta)$는 모든 $t$, $i$, $h$에 걸친 $\theta^i_t(h)\,g_{t,i,h}$의 합이다. 거꾸로 실수 $c_{t,i,h}$가 주어지면 위의 식에서 $\theta^i_t(h)$의 자리에 $c_{t,i,h}$를 넣어 $\theta^i_t$($i \ge 1$)를 정한다. 이것은 시각 $t - 1$까지로 정해진다. $\theta^0_t = 0$으로 두면 거래 전략이고 그 마지막 할인 이득은 $c_{t,i,h}\,g_{t,i,h}$의 합이다. 따라서 $\mathcal{G}$는 $g_{t,i,h}$들의 생성이고, 생성은 부분공간이다([[linear-combination-and-span|일차결합과 생성]]의 (N1)).

마지막 말은 (1)의 (iii)과 (2)에서 나온다. $G \in \mathcal{G}$이면 $G = G_N(\theta)$인 $\theta$의 $i \ge 1$인 부분을 그대로 두고 $\theta^0$만 (2)로 바꾸어도 $G_N$은 그대로이다.

**(4)** (나)이면 (가)이다. (가)를 가정하고 $\theta$가 차익거래라 하자. $G = G_N(\theta) = V_N(\theta)/S^0_N - V_0(\theta)/S^0_0$이다. $V_0(\theta) < 0$이면 $G > 0$이다. $V_0(\theta) = 0$이면 $G = V_N(\theta)/S^0_N \ge 0$이고 $V_N(\theta) \ne 0$이므로 $G \ne 0$이다. 어느 쪽이든 (다)이다. (다)를 가정하면 (3)에 의해 $V_0(\theta) = 0$이고 $V_N(\theta) = S^0_NG$인 자기조달 거래 전략이 있고, $S^0_N > 0$이므로 (나)이다.

**(5)** $N = 1$이면 $\theta^i_1$은 시각 $0$까지로 정해지므로 상수이고, 자기조달의 조건은 $1 \le t < 1$인 $t$가 없으므로 비어 있다. $V_0(\theta) = \langle S, \theta \rangle$와 $V_1(\theta) = D\theta$는 정의이다([[matrix-vector-product|행렬과 벡터의 곱]]의 (1)). 두 차익거래의 조건은 글자 그대로 같다.

**(6)** 포트폴리오 $(a, c_1, \dots, c_r)$의 비용은 $a$이고 보수는 $a\mathbf{1} + c_1g_1 + \cdots + c_rg_r$이다. (3)에 의해 첫째 말이 나온다. 이제 $b = (1, 0, \dots, 0)$은 $\bar{D}b = \mathbf{1} > 0$이고 비용이 $1$이므로 [[one-period-market|한 시기의 유한 시장과 차익거래]]의 (3)을 쓸 수 있다. 그것에 의해 $(\bar{S}, \bar{D})$에 차익거래가 있는 것은 정확히 비용이 $0$이고 보수가 $0$ 이상이며 $0$이 아닌 포트폴리오가 있을 때, 곧 $G \ge 0$, $G \ne 0$인 $G \in \mathcal{G}$가 있을 때이다. (4)에 의해 이것은 여러 시기의 시장에 차익거래가 있다는 말이다.
:::

## 예시와 반례

:::example[두 시기의 시장과 전략 하나]
$\Omega = \{1, 2, 3, 4\}$, $N = 2$, $d = 1$이라 합시다. 시각 $1$에는 $\omega \in \{1, 2\}$인지만 드러나고 시각 $2$에는 $\omega$가 드러납니다. $S^0_t = \mathbf{1}$이고 $S^1_0 = 4$, $S^1_1 = (6, 6, 3, 3)$, $S^1_2 = (8, 5, 5, 2)$라 합시다.

시각 $1$에 가격이 $6$이면 자산 $1$을 하나 팔고($\theta^1_2 = -1$), $3$이면 갖지 않으며, 처음 시기에는 하나를 갖는다고 합시다. $V_0 = 0$으로 시작하면 $\theta^0_1 = -4$이고 $V_1 = (2, 2, -1, -1)$입니다. 이어서 $\theta^0_2 = (8, 8, -1, -1)$이고 $V_2 = (0, 3, -1, -1)$입니다. 할인 이득은 첫 시기의 $(2, 2, -1, -1)$과 둘째 시기의 $-(2, -1, 0, 0)$의 합으로 같은 수가 나옵니다.
:::

:::counterexample[미래를 보는 전략]
위의 시장에서 첫 시기의 양을 $\theta^1_1 = (1, 1, -1, -1)$로 두면 첫 시기의 이득이 $(2, 2, 1, 1)$로 모두 양수가 됩니다. 그러나 이 함수는 시각 $0$까지로 정해지지 않으므로 거래 전략이 아닙니다. 시각 $1$의 가격을 보고 시각 $0$에 살지 팔지를 정한 것이기 때문입니다.
:::

:::counterexample[시각 1 에 돈을 더 넣은 전략]
같은 시장에서 시각 $2$까지의 양을 모두 $0$으로 두되 $\theta^0_2 = 5$만 바꾸면 $V_1 = 0$인데 시각 $1$에 $5$를 새로 넣은 셈입니다. $V_2 = 5$이지만 할인 이득은 $0$이므로 (1)의 (iii)이 성립하지 않습니다. 차익거래의 정의에서 자기조달을 빼면 어느 시장에나 차익거래가 있게 됩니다.
:::

## 확인 질문

:::check[어느 역사 h 의 다음 역사가 하나뿐이면 그 자리의 g 는 어떤 함수일까요?]
역사 $h$가 나타나면 시각 $t$의 할인가격이 이미 정해져 있습니다. $g_{t,i,h}$는 $\{Z_{\le t-1} = h\}$에서 상수 $X^i_t(k) - X^i_{t-1}(h)$이고 다른 곳에서 $0$입니다. 이 상수가 $0$이 아니면 $g_{t,i,h}$나 그 $-1$배가 (4)의 (다)를 만족하므로 차익거래가 있습니다.
:::

:::check[자산 0 의 가격이 시각마다 변해도 될까요?]
됩니다. $S^0_t > 0$이고 시각 $t$까지로 정해지기만 하면 되며, 상태마다 달라도 됩니다. 할인은 그때그때의 자산 $0$의 가격으로 나누는 것입니다.
:::
