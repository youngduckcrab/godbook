---
title: 확률적 밴딧과 후회
title_en: Stochastic Bandits and Regret
aliases: [여러 팔 밴딧, 보상표, 유사 후회, 밴딧 정책, stochastic multi-armed bandit, pseudo-regret, reward table, bandit policy]
kind: definition
field: statistics
msc: ["68T05", "62L05", "91A60"]
level: undergrad
summary: 여러 팔 가운데 하나를 골라 그 팔의 보상만 보는 일을 되풀이하는 문제를 이산확률로 정하고, 가장 좋은 팔만 당긴 경우와의 차이를 후회로 정의한다. 후회를 팔마다 당긴 횟수의 기댓값으로 쓰고, 본 보상의 결합분포를 곱으로 적는다.
requires: [discrete-probability-space, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, expectation-from-distribution, expectation-of-product-of-independent, finite-sum-of-reals, finite-product-of-reals]
sources:
  - ref: slivkins-multi-armed-bandits
    loc: "1.1절 Model and examples (pp.4–6), 1.3.1절의 reward tape (pp.8–9), 1.2절의 Explore-first (p.6), 2.3절과 2.4절의 rewards table (pp.20, 23), 2.6절 (p.24)"
    checked: original
    note: "팔마다 j번째로 당겼을 때의 보상을 미리 적어 둔 표를 쓰는 것은 출처 p.8 의 reward tape 이다. 여기서는 그 표를 모형의 정의로 삼는다. 출처의 후회는 기댓값을 취하지 않은 확률변수이고, 여기의 후회는 그 기댓값이다. 예시 '한 팔만 당기는 정책'은 늘 팔 1 을 당기는 출처 p.24 의 알고리즘과 같은 대상이다. 예시 '한 번씩 시험하고 정하는 정책'은 팔마다 한 번씩 시험하는 Explore-first 이다. 반례 '당긴 팔의 평균으로 어림한 기댓값'은 당긴 횟수가 앞의 보상에 달려 있으면 표본이 독립이 아닐 수 있다는 출처 p.8 의 예와 같은 발상이다."
  - ref: orabona-online-learning
    loc: "9.2절 Stochastic Bandits (p.157), Algorithm 9.4 와 Lemma 9.10 (p.160)"
    checked: original
    note: "후회를 당긴 횟수의 기댓값과 팔의 차이로 쓴 식이다. 출처는 손실을 쓰고 여기서는 보상을 쓴다. 출처에서는 이것이 보조정리이고 여기서는 정의이며, 출처의 정의에 해당하는 식이 (2)이다. 예시 '한 번씩 시험하고 정하는 정책'은 Algorithm 9.4 에서 m = 1 로 둔 것이다."
  - ref: liang-statistical-learning-theory
    loc: "5.15절 Stochastic bandits: upper confidence bound (UCB), 식 (633), (634) (pp.186–187)"
    checked: original
    note: "기댓값으로 적은 후회를 당긴 횟수의 기댓값과 팔의 차이의 곱의 합으로 쓴다. 출처도 보상을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 분포를 따른다는 말은 [[random-variable-and-its-distribution|확률변수와 그 분포]], 서로 독립은 [[independent-random-variables|독립인 확률변수]], 기댓값은 [[expectation|기댓값]]의 것이다. $K$와 $T$는 자연수이다.

**밴딧.** $a \in \{1, \dots, K\}$를 **팔**(arm)이라 한다. 팔마다 $S_a \subseteq [0, 1]$인 이산 확률공간 $(S_a, \nu_a)$를 하나씩 정한 것을 팔이 $K$개인 **확률적 밴딧**(stochastic bandit)이라 하고 $\nu$로 쓴다. $y \in [0, 1] - S_a$이면 $\nu_a(y) = 0$으로 쓴다. $(S_a, \nu_a)$를 따르는 확률변수의 기댓값을 $m_a$라 하고
$$
\begin{aligned}
&m_* = \max\{m_1, \dots, m_K\}, \\
&\Delta_a = m_* - m_a
\end{aligned}
$$
라 하자. $T$를 **시간 지평**(horizon)이라 한다.

**보상표.** 이산 확률공간 $(\Omega, m)$ 위의 확률변수 $X_{a,j} : \Omega \to [0, 1]$($1 \le a \le K$, $1 \le j \le T$)가 모두 합쳐 서로 독립이고, 모든 $a$, $j$에서 $X_{a,j}$가 $(S_a, \nu_a)$를 따르면 이것을 $\nu$의 **보상표**(reward table)라 한다. $X_{a,j}$는 팔 $a$를 $j$번째로 당겼을 때의 보상이다. $KT$개의 확률공간의 [[product-probability-space|곱 확률공간]]의 좌표 함수가 보상표를 이루므로 보상표는 언제나 있다.

**정책.** 시각 $t \in \{1, \dots, T\}$마다 앞의 보상 $t - 1$개에서 팔을 고르는 함수 $\pi_t : [0, 1]^{t-1} \to \{1, \dots, K\}$를 정한 것을 **정책**(policy)이라 하고 $\pi$로 쓴다. $\pi_1$은 팔 하나이다. 고른 팔은 앞의 보상으로 정해지므로 따로 적지 않아도 된다.

**경기의 진행.** 보상표와 정책이 주어지면 $t = 1, \dots, T$의 차례로 다음과 같이 정한다.
$$
\begin{aligned}
&A_t = \pi_t(Y_1, \dots, Y_{t-1}), \\
&Y_t = X_{A_t, j}
\end{aligned}
$$
여기서 $j$는 $u \le t$이고 $A_u = A_t$인 $u$의 개수이다. $A_t$는 시각 $t$에 당긴 팔, $Y_t$는 그때 본 보상이다. $A_t = a$인 $t \in \{1, \dots, T\}$의 개수를 $N_a$라 한다.

**후회.** 정책 $\pi$의 밴딧 $\nu$에서의 **후회**(regret)를
$$
\operatorname{Reg}(\pi, \nu) = \sum_{a=1}^{K} \Delta_a\, \mathbb{E}(N_a)
$$
로 정한다.

다음이 성립한다.

1. (값의 범위) $\sum_{a=1}^{K} \mathbb{E}(N_a) = T$이고 $0 \le \operatorname{Reg}(\pi, \nu) \le T \max_a \Delta_a \le T$이다.
2. (받은 보상으로 쓴 후회)
   $$
   \begin{aligned}
   &\mathbb{E}(Y_1 + \cdots + Y_T) \\
   &\quad = \sum_{a=1}^{K} m_a\, \mathbb{E}(N_a)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Reg}(\pi, \nu) = T m_* - \mathbb{E}(Y_1 + \cdots + Y_T)$이다.
3. (본 보상의 분포) $y = (y_1, \dots, y_T) \in [0, 1]^T$에 대하여 $a_t(y) = \pi_t(y_1, \dots, y_{t-1})$로 쓰면
   $$
   \begin{aligned}
   &P(Y_1 = y_1, \dots, Y_T = y_T) \\
   &\quad = \prod_{t=1}^{T} \nu_{a_t(y)}(y_t)
   \end{aligned}
   $$
   이다. $N_a$는 $a_t(Y_1, \dots, Y_T) = a$인 $t$의 개수이다. 따라서 $\mathbb{E}(N_a)$와 후회는 $\nu$와 $\pi$만으로 정해지고, 보상표를 무엇으로 잡아도 같다.
:::

:::english
Discrete probability spaces, following a distribution, mutual independence and expectation are as in the entries on them. $K$ and $T$ are natural numbers.

**Bandits.** An element $a \in \{1, \dots, K\}$ is called an **arm**. A choice, for each arm, of a discrete probability space $(S_a, \nu_a)$ with $S_a \subseteq [0, 1]$ is called a **stochastic bandit** with $K$ arms and is written $\nu$. For $y \in [0, 1] - S_a$ we write $\nu_a(y) = 0$. Let $m_a$ be the expectation of a random variable following $(S_a, \nu_a)$ and let
$$
\begin{aligned}
&m_* = \max\{m_1, \dots, m_K\}, \\
&\Delta_a = m_* - m_a.
\end{aligned}
$$
$T$ is called the **horizon**.

**Reward tables.** Random variables $X_{a,j} : \Omega \to [0, 1]$ ($1 \le a \le K$, $1 \le j \le T$) on a discrete probability space $(\Omega, m)$ that are all together mutually independent and such that $X_{a,j}$ follows $(S_a, \nu_a)$ for all $a$, $j$ are called a **reward table** of $\nu$. $X_{a,j}$ is the reward of the $j$th pull of arm $a$. The coordinate functions of the product of $KT$ probability spaces form a reward table, so a reward table always exists.

**Policies.** A choice, for each time $t \in \{1, \dots, T\}$, of a function $\pi_t : [0, 1]^{t-1} \to \{1, \dots, K\}$ selecting an arm from the previous $t - 1$ rewards is called a **policy** and is written $\pi$. $\pi_1$ is a single arm. The arms chosen are determined by the previous rewards, so they need not be listed.

**The course of play.** Given a reward table and a policy, define in the order $t = 1, \dots, T$
$$
\begin{aligned}
&A_t = \pi_t(Y_1, \dots, Y_{t-1}), \\
&Y_t = X_{A_t, j},
\end{aligned}
$$
where $j$ is the number of $u \le t$ with $A_u = A_t$. $A_t$ is the arm pulled at time $t$ and $Y_t$ the reward seen then. The number of $t \in \{1, \dots, T\}$ with $A_t = a$ is written $N_a$.

**Regret.** The **regret** of the policy $\pi$ in the bandit $\nu$ is defined as
$$
\operatorname{Reg}(\pi, \nu) = \sum_{a=1}^{K} \Delta_a\, \mathbb{E}(N_a).
$$

The following hold.

1. (Range) $\sum_{a=1}^{K} \mathbb{E}(N_a) = T$ and $0 \le \operatorname{Reg}(\pi, \nu) \le T \max_a \Delta_a \le T$.
2. (Regret in terms of the rewards received)
   $$
   \begin{aligned}
   &\mathbb{E}(Y_1 + \cdots + Y_T) \\
   &\quad = \sum_{a=1}^{K} m_a\, \mathbb{E}(N_a).
   \end{aligned}
   $$
   Hence $\operatorname{Reg}(\pi, \nu) = T m_* - \mathbb{E}(Y_1 + \cdots + Y_T)$.
3. (Distribution of the rewards seen) For $y = (y_1, \dots, y_T) \in [0, 1]^T$ write $a_t(y) = \pi_t(y_1, \dots, y_{t-1})$. Then
   $$
   \begin{aligned}
   &P(Y_1 = y_1, \dots, Y_T = y_T) \\
   &\quad = \prod_{t=1}^{T} \nu_{a_t(y)}(y_t).
   \end{aligned}
   $$
   $N_a$ is the number of $t$ with $a_t(Y_1, \dots, Y_T) = a$. Hence $\mathbb{E}(N_a)$ and the regret are determined by $\nu$ and $\pi$ alone and are the same for every reward table.
:::

## 직관

여러 약 가운데 어느 것이 잘 듣는지 모르는 채로 환자에게 차례로 약을 준다고 합시다. 한 환자에게는 약 하나만 줄 수 있고, 주지 않은 약의 결과는 볼 수 없습니다. 잘 들었던 약만 계속 쓰면 더 좋은 약을 놓칠 수 있고, 모든 약을 골고루 시험하면 나쁜 약을 너무 많이 씁니다. 밴딧은 이 사이에서 고르는 문제입니다. 이름은 슬롯머신의 별명인 "외팔이 강도"에서 왔습니다.

후회는 처음부터 가장 좋은 팔을 알고 그것만 당긴 경우에 견주어 얼마나 잃었는지를 기댓값으로 잰 것입니다. 나쁜 팔 $a$를 한 번 당길 때마다 기댓값으로 $\Delta_a$를 잃으므로 당긴 횟수만 알면 됩니다.

보상표는 보상을 미리 모두 적어 둔 종이입니다. 팔 $a$를 당기면 그 팔의 줄에서 아직 보지 않은 첫 칸을 엽니다. 정책이 무엇을 하든 종이에 적힌 수는 바뀌지 않으므로, 당긴 횟수가 우연에 따라 달라지는 복잡함을 정해진 칸들의 문제로 바꿀 수 있습니다.

## 증명

(1)–(3)을 증명합니다.

:::idea
(2)는 팔 $a$의 $j$번째 칸을 열지 말지가 그 칸에 적힌 수와 독립이라는 데서 나온다. (3)은 정해진 보상의 열 $y$가 나오는 사건이 서로 다른 $T$개의 칸의 값을 지정하는 사건이기 때문이다.
:::

:::hint
칸 $(a, j)$를 열 것인지는 그 칸을 열기 전에 본 보상으로 정해진다. 그 칸의 수만 바꾸면 $\{N_a \ge j\}$가 달라지는가?
:::

:::hint
$N_a = \sum_{j=1}^{T} \chi_{\{N_a \ge j\}}$이다.
:::

:::proof
**(1).** 시각마다 팔을 하나 당기므로 $N_1 + \cdots + N_K = T$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)에 의해 $\sum_{a=1}^{K} \mathbb{E}(N_a) = T$이다. $0 \le \Delta_a \le \max_b \Delta_b$이고, 모든 $m_a$가 $[0, 1]$에 드므로 $\Delta_a \le 1$이다.

**(2).** 사건 $G_{a,j} = \{N_a \ge j\}$를 생각한다. 이것은 팔 $a$의 $j$번째 칸을 여는 사건이므로
$$
Y_1 + \cdots + Y_T = \sum_{a=1}^{K} \sum_{j=1}^{T} X_{a,j}\, \chi_{G_{a,j}}
$$
이다.

$\omega, \omega' \in \Omega$에서 $(a, j)$가 아닌 모든 칸의 값이 같다고 하고 $\omega \in G_{a,j}$라 하자. $\omega$에서 팔 $a$를 $j$번째로 당긴 시각을 $t$라 하면, 시각 $1, \dots, t - 1$에 연 칸은 모두 $(a, j)$가 아니다. $u = 1, \dots, t - 1$의 차례로 보면, 앞의 보상이 같으므로 당기는 팔이 같고, 여는 칸과 그 값도 같다. 따라서 시각 $t$에 당기는 팔도 같고 $\omega' \in G_{a,j}$이다. 두 결과를 바꾸어도 같으므로, $\chi_{G_{a,j}}$의 값은 $(a, j)$가 아닌 칸들의 값으로 정해진다. 칸이 둘 이상이면 독립인 확률변수의 (5)를 칸 $(a, j)$를 마지막에 놓고 쓰면 $\chi_{G_{a,j}}$와 $X_{a,j}$는 독립이다. 칸이 하나뿐이면 $G_{1,1} = \Omega$이므로 역시 독립이다.

[[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}(X_{a,j}\, \chi_{G_{a,j}}) = m_a P(N_a \ge j)$이다. $N_a$는 $0$ 이상 $T$ 이하인 정수이므로 $N_a = \sum_{j=1}^{T} \chi_{G_{a,j}}$이고 $\mathbb{E}(N_a) = \sum_{j=1}^{T} P(N_a \ge j)$이다. 모두 더하면 첫 등식이다. (1)에 의해 $T m_* = \sum_{a=1}^{K} m_*\, \mathbb{E}(N_a)$이므로 둘째 등식이 나온다.

**(3).** $y \in [0, 1]^T$라 하자. $t$마다 $u \le t$이고 $a_u(y) = a_t(y)$인 $u$의 개수를 $j_t$라 하고 칸 $c_t = (a_t(y), j_t)$를 생각한다. $c_1, \dots, c_T$는 서로 다르다. 다음 두 사건은 같다.
$$
\begin{aligned}
&\{Y_1 = y_1, \dots, Y_T = y_T\}, \\
&\{X_{c_1} = y_1, \dots, X_{c_T} = y_T\}
\end{aligned}
$$
어느 사건에서든 $t$에 대한 귀납으로, $Y_u = y_u$가 모든 $u < t$에서 성립하면 $A_u = a_u(y)$가 모든 $u \le t$에서 성립하고 따라서 $Y_t = X_{c_t}$이기 때문이다. 서로 독립인 확률변수의 일부도 서로 독립이므로(독립인 확률변수의 (4)의 (i)) 이 확률은 $P(X_{c_t} = y_t) = \nu_{a_t(y)}(y_t)$들의 곱이다.

$A_t = a_t(Y_1, \dots, Y_T)$이므로 $N_a$는 $(Y_1, \dots, Y_T)$의 함수이다. 그 기댓값은 $(Y_1, \dots, Y_T)$의 분포로 정해지고([[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)), 분포는 앞의 식에 의해 $\nu$와 $\pi$로 정해진다.
:::

## 예시와 반례

:::example[한 팔만 당기는 정책]
모든 $t$에서 $\pi_t$의 값이 늘 팔 $1$이면 $N_1 = T$이고 후회는 $T \Delta_1$입니다. 팔 $1$이 가장 좋은 밴딧에서는 후회가 $0$이지만, $\Delta_1 > 0$인 밴딧에서는 시간에 비례하여 커집니다. 정책은 밴딧을 모르는 채로 정해야 하므로, 한 밴딧에서의 후회만 보고 정책이 좋다고 말할 수 없습니다.
:::

:::example[한 번씩 시험하고 정하는 정책]
팔이 둘이고, 팔 $1$의 보상은 확률 $\frac{1}{2}$씩 $0$과 $1$이며, 팔 $2$의 보상은 늘 $\frac{1}{4}$이라 합시다. $T \ge 2$이고, 두 팔을 한 번씩 당긴 뒤 첫 보상이 큰 팔만 계속 당깁니다. $m_1 = \frac{1}{2}$, $\Delta_2 = \frac{1}{4}$입니다. 팔 $1$의 첫 보상이 $1$이면 $N_2 = 1$이고 $0$이면 $N_2 = T - 1$이므로 $\mathbb{E}(N_2) = \frac{T}{2}$이고, 후회는 $\frac{T}{8}$입니다. 운이 나쁜 첫 보상 하나 때문에 좋은 팔을 영영 버리는 일이 확률 $\frac{1}{2}$로 일어납니다.
:::

:::counterexample[당긴 팔의 평균으로 어림한 기댓값]
앞의 예에서 $T = 3$이라 하고, 끝난 뒤 팔 $1$에서 본 보상의 평균을 $Q$라 합시다. 첫 보상이 $0$이면 팔 $1$을 다시 당기지 않으므로 $Q = 0$입니다. 첫 보상이 $1$이면 한 번 더 당기므로 $Q$는 확률 $\frac{1}{2}$씩 $\frac{1}{2}$과 $1$입니다. 그래서 $\mathbb{E}(Q) = \frac{1}{2} \cdot \frac{3}{4} = \frac{3}{8}$이고 $m_1 = \frac{1}{2}$보다 작습니다. 당긴 횟수가 본 보상에 따라 달라지면 평균의 기댓값은 $m_a$가 아닐 수 있습니다. 합에 대해서는 (2)의 증명대로 $\mathbb{E}(N_1 Q) = m_1 \mathbb{E}(N_1)$이 성립하고, 여기서는 두 쪽이 모두 $\frac{3}{4}$입니다.
:::

## 확인 질문

:::check[$T m_* - (Y_1 + \cdots + Y_T)$는 음수가 될 수 있는가? 후회는 어떤가?]
앞의 것은 될 수 있습니다. 팔이 하나이고 보상이 확률 $\frac{1}{2}$씩 $0$과 $1$이며 $T = 1$이면 $m_* = \frac{1}{2}$인데, 보상이 $1$이면 그 값은 $-\frac{1}{2}$입니다. 후회는 그 기댓값이고 (1)에 의해 $0$ 이상입니다. 이 예에서는 $0$입니다.
:::

:::check[후회가 $0$인 것은 정확히 언제인가?]
$\Delta_a > 0$인 모든 팔 $a$에서 $\mathbb{E}(N_a) = 0$일 때, 곧 확률 $1$로 가장 좋은 팔만 당길 때입니다. 가장 좋은 팔이 여럿이면 그 가운데 어느 것을 당겨도 됩니다.
:::
