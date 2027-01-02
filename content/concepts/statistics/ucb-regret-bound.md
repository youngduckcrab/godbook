---
title: 상한 신뢰한계 알고리즘의 후회
title_en: Regret Bound for the Upper Confidence Bound Algorithm
aliases: [UCB 정책, 상한 신뢰한계 정책, UCB1, upper confidence bound algorithm, optimism in the face of uncertainty]
kind: theorem
field: statistics
msc: ["68T05", "62L05"]
level: undergrad
summary: 팔마다 표본평균에 덜 당긴 팔일수록 큰 여유를 더한 수를 견주어 가장 큰 팔을 당기는 정책의 후회가, 팔의 차이를 정해 놓으면 시간 지평의 로그의 상수배이고 팔의 차이와 관계없이 시간 지평의 제곱근에 로그의 제곱근을 곱한 크기임을 증명한다.
requires: [stochastic-bandit-and-regret, hoeffding-inequality, independent-random-variables, properties-of-probability, linearity-of-expectation, cauchy-schwarz-inequality, natural-logarithm, laws-of-logarithm, laws-of-exponential-function, finite-sum-of-reals]
proof: full
sources:
  - ref: slivkins-multi-armed-bandits
    loc: "1.3.1절의 clean event (pp.8–9), Theorem 1.10, 1.11, Remark 1.13 (pp.11–12), 1.3.3절 Optimism under uncertainty, Algorithm 1.5, Theorem 1.15 (p.12), 11.6절의 The greedy algorithm (p.157)"
    checked: original
    note: "표의 모든 칸까지의 표본평균이 한꺼번에 기댓값에 가까운 사건을 먼저 떼어 놓는 것과, 그 사건에서 팔의 차이를 여유의 두 배로 묶는 식 (1.14)가 출처와 같다. 여유도 같다. 출처는 상수를 O 로 숨기므로 여기의 상수는 이 증명에서 셈한 것이다. 평균에 바로 회프딩 부등식을 쓸 수 없는 까닭을 묻는 둘째 확인 질문은 출처 p.8 의 설명과 같은 내용이다. 반례 '여유를 더하지 않는 정책'은 좋은 팔의 처음 보상이 0 이면 그 팔을 다시 고르지 않는다는 출처 p.157 의 논증과 같은 발상이다."
  - ref: orabona-online-learning
    loc: "9.2.3절 Upper Confidence Bound Algorithm, Algorithm 9.5 (p.162), Theorem 9.13 (pp.162–164), Theorem 9.14 (pp.164–165)"
    checked: original
    note: "Theorem 9.13 은 (2)와, Theorem 9.14 는 (3)과 같은 꼴의 한계이다. 출처의 여유는 시각마다 달라지고 시간 지평을 쓰지 않으며, 상수가 다르다."
  - ref: liang-statistical-learning-theory
    loc: "5.15절 Stochastic bandits: upper confidence bound (UCB), Algorithm 9 (pp.187–188), Theorem 40 (p.188)"
    checked: original
    note: "같은 정책에서 여유의 ln T 자리에 ln t 를 쓴다. Theorem 40 은 가장 작은 차이로 적은 한계이고, 증명은 윤곽만 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
팔, 밴딧 $\nu$, 기댓값 $m_a$, 차이 $\Delta_a$, 보상표 $X_{a,j}$, 정책, 당긴 횟수 $N_a$와 후회 $\operatorname{Reg}$는 [[stochastic-bandit-and-regret|확률적 밴딧과 후회]]의 것이다. $K$와 $T$는 $K \le T$인 자연수이다.

**상한 신뢰한계 정책.** 시각 $t \le K$에는 팔 $t$를 당긴다. $K < t \le T$이면, 시각 $t - 1$까지 팔 $a$를 당긴 횟수를 $j_a$, 거기서 본 보상의 평균을 $q_a$라 하고
$$
U_a = q_a + \sqrt{\frac{2 \ln T}{j_a}}
$$
가 가장 큰 팔을 당긴다. 그런 팔이 여럿이면 번호가 가장 작은 팔을 당긴다. $t > K$이면 모든 팔에서 $j_a \ge 1$이므로 $U_a$가 정해진다. 이 정책을 $\pi$라 하자. $\pi$는 $K$와 $T$를 쓰지만 $\nu$는 쓰지 않는다.

팔이 $K$개인 모든 확률적 밴딧 $\nu$에서 다음이 성립한다.

1. (나쁜 팔을 당긴 횟수) $\Delta_a > 0$인 모든 팔 $a$에서
   $$
   \mathbb{E}(N_a) \le \frac{8 \ln T}{\Delta_a^2} + 1 + \frac{2}{T}
   $$
   이다.
2. (차이로 쓴 한계) $\Delta_a > 0$인 팔 $a$ 전체에 걸친 합으로
   $$
   \begin{aligned}
   &\operatorname{Reg}(\pi, \nu) \\
   &\quad \le \sum_{\Delta_a > 0} \Bigl(\frac{8 \ln T}{\Delta_a} + \Delta_a\Bigr) + \frac{2}{T}
   \end{aligned}
   $$
   이다.
3. (차이와 관계없는 한계)
   $$
   \begin{aligned}
   &\operatorname{Reg}(\pi, \nu) \\
   &\quad \le \sqrt{8KT \ln T} + K + \frac{2}{T}
   \end{aligned}
   $$
   이다.
:::

:::english
Arms, the bandit $\nu$, the expectations $m_a$, the gaps $\Delta_a$, the reward table $X_{a,j}$, policies, the numbers of pulls $N_a$ and the regret $\operatorname{Reg}$ are as in the entry on stochastic bandits and regret. $K$ and $T$ are natural numbers with $K \le T$.

**The upper confidence bound policy.** At time $t \le K$ pull arm $t$. If $K < t \le T$, let $j_a$ be the number of pulls of arm $a$ up to time $t - 1$ and $q_a$ the average of the rewards seen from it, and pull the arm with the largest
$$
U_a = q_a + \sqrt{\frac{2 \ln T}{j_a}}.
$$
If there are several such arms, pull the one with the smallest number. For $t > K$ every arm has $j_a \ge 1$, so $U_a$ is defined. Call this policy $\pi$. It uses $K$ and $T$ but not $\nu$.

For every stochastic bandit $\nu$ with $K$ arms the following hold.

1. (Number of pulls of a bad arm) For every arm $a$ with $\Delta_a > 0$
   $$
   \mathbb{E}(N_a) \le \frac{8 \ln T}{\Delta_a^2} + 1 + \frac{2}{T}.
   $$
2. (Bound in terms of the gaps) With the sum over all arms $a$ with $\Delta_a > 0$,
   $$
   \begin{aligned}
   &\operatorname{Reg}(\pi, \nu) \\
   &\quad \le \sum_{\Delta_a > 0} \Bigl(\frac{8 \ln T}{\Delta_a} + \Delta_a\Bigr) + \frac{2}{T}.
   \end{aligned}
   $$
3. (Bound independent of the gaps)
   $$
   \begin{aligned}
   &\operatorname{Reg}(\pi, \nu) \\
   &\quad \le \sqrt{8KT \ln T} + K + \frac{2}{T}.
   \end{aligned}
   $$
:::

## 직관

팔을 몇 번 당겨 얻은 평균은 진짜 기댓값과 어느 정도 다를 수 있습니다. 적게 당겼을수록 더 다를 수 있습니다. 이 정책은 팔마다 "이 팔이 가장 좋다면 이 정도까지는 좋을 수 있다"는 낙관적인 수 $U_a$를 계산하고, 그 수가 가장 큰 팔을 고릅니다.

$U_a$가 클 수 있는 까닭은 둘입니다. 평균이 높거나, 아직 적게 당겨 여유가 큰 것입니다. 앞의 경우에는 좋은 팔을 당기는 것이고, 뒤의 경우에는 당기면서 여유가 줄어들어 잘못된 낙관이 바로잡힙니다. 그래서 시험해 보는 일과 좋은 팔을 쓰는 일을 따로 나누지 않아도 됩니다.

차이가 $\Delta_a$인 팔은 여유가 $\Delta_a$의 절반보다 커야만 뽑힐 수 있습니다. 여유는 $j$번 당기면 $\sqrt{2 \ln T / j}$이므로 $j$는 $8 \ln T / \Delta_a^2$보다 작습니다. (2)는 이것에 한 번의 손해 $\Delta_a$를 곱한 것입니다. 차이가 아주 작으면 이 한계는 커지지만, 그런 팔은 당겨도 손해가 작습니다. 이 두 사실을 함께 쓴 것이 (3)입니다.

## 증명

:::idea
보상표의 모든 줄의 모든 앞부분에서 평균이 여유 안에 있는 사건을 $G$라 한다. 회프딩 부등식으로 $G$의 여사건의 확률을 $2/T^2$ 이하로 묶고, $G$에서는 나쁜 팔을 많이 당길 수 없음을 보인다.
:::

:::hint
당긴 횟수는 우연에 따라 달라지지만, 평균 $\bar{X}_{a,j} = \frac{1}{j}(X_{a,1} + \cdots + X_{a,j})$는 정책과 관계없이 정해진다. $KT$개의 평균을 한꺼번에 묶으라.
:::

:::hint
$G$에서 나쁜 팔 $a$가 가장 좋은 팔을 제치고 뽑혔다면 $m_* < U_a$이고 $q_a$는 $m_a$와 여유의 합보다 작다.
:::

:::proof
$a \in \{1, \dots, K\}$와 $j \in \{1, \dots, T\}$에 대하여 $\bar{X}_{a,j} = \frac{1}{j}(X_{a,1} + \cdots + X_{a,j})$, $r_j = \sqrt{2 \ln T / j}$라 하자.

**좋은 사건.** 모든 $a$, $j$에서 $|\bar{X}_{a,j} - m_a| < r_j$인 사건을 $G$라 하자. $X_{a,1}, \dots, X_{a,j}$는 서로 독립이고 값이 $[0, 1]$에 들며 기댓값이 모두 $m_a$이므로, [[hoeffding-inequality|회프딩 부등식]]의 (4)에 의해
$$
\begin{aligned}
&P\bigl(|\bar{X}_{a,j} - m_a| \ge r_j\bigr) \\
&\quad \le 2 \exp(-2 j r_j^2) \\
&\quad = 2 \exp(-4 \ln T) = \frac{2}{T^4}
\end{aligned}
$$
이다. 칸은 $KT \le T^2$개이므로 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 $P(\Omega - G) \le \frac{2}{T^2}$이다.

**$G$에서 나쁜 팔을 당긴 횟수.** $G$의 한 결과를 잡고 $\Delta_a > 0$이라 하자. $N_a \ge 2$이면 팔 $a$를 마지막으로 당긴 시각 $t$는 $K$보다 크고, 그때 $j_a = N_a - 1 \ge 1$이다. $b$를 $m_b = m_*$인 팔이라 하자. 시각 $t$에 $q_a = \bar{X}_{a,j_a}$이고 $q_b = \bar{X}_{b,j_b}$이다. 팔 $a$가 뽑혔으므로 $U_b \le U_a$이고, $G$의 정의에 의해
$$
\begin{aligned}
m_* &< q_b + r_{j_b} = U_b \le U_a \\
&= q_a + r_{j_a} < m_a + 2 r_{j_a}
\end{aligned}
$$
이다. 그러므로 $\Delta_a < 2 r_{j_a}$이고, 제곱하여 정리하면
$$
N_a - 1 < \frac{8 \ln T}{\Delta_a^2}
$$
이다. $N_a = 1$이면 왼쪽이 $0$이므로, $G$에서는 언제나
$$
N_a - 1 \le \frac{8 \ln T}{\Delta_a^2}
$$
이다. 이것을 (가)라 부르자. $K \le T$이므로 $N_a \ge 1$이다.

**(1).** $G$의 결과에서는 (가)를, 그 밖에서는 $N_a \le T$를 쓰면 모든 결과에서
$$
N_a \le \frac{8 \ln T}{\Delta_a^2} + 1 + T \chi_{\Omega - G}
$$
이다. 기댓값을 취하면 마지막 항은 $T \cdot \frac{2}{T^2} = \frac{2}{T}$ 이하이다.

**(2).** $L = \sum_{a=1}^{K} \Delta_a N_a$라 하면 $\mathbb{E}(L) = \operatorname{Reg}(\pi, \nu)$이다. 모든 결과에서 $L \le \sum_{a=1}^{K} N_a = T$이고, $G$에서는 (가)에 의해 $L \le \sum_{\Delta_a > 0} \bigl(\frac{8 \ln T}{\Delta_a} + \Delta_a\bigr)$이다. (1)에서와 같이 기댓값을 취한다.

**(3).** $G$에서 $\Delta_a > 0$이면 (가)에 의해 $\Delta_a \sqrt{N_a - 1} \le \sqrt{8 \ln T}$이므로
$$
\begin{aligned}
\Delta_a N_a &= \Delta_a + \Delta_a (N_a - 1) \\
&\le \Delta_a + \sqrt{8 \ln T} \sqrt{N_a - 1}
\end{aligned}
$$
이다. $\Delta_a = 0$이어도 이 부등식은 성립한다. $\Delta_a \le 1$이므로, 모든 팔에 걸쳐 더하고 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 쓰면 $G$에서
$$
\begin{aligned}
L &\le K + \sqrt{8 \ln T} \sum_{a=1}^{K} \sqrt{N_a - 1} \\
&\le K + \sqrt{8 \ln T} \sqrt{K \sum_{a=1}^{K} (N_a - 1)} \\
&\le K + \sqrt{8KT \ln T}
\end{aligned}
$$
이다. $G$ 밖에서는 $L \le T$이므로 기댓값을 취하면 주장이 나온다.
:::

## 예시와 반례

:::example[두 팔의 차이가 0.1일 때]
$K = 2$이고 $\Delta_2 = 0.1$이라 합시다. $T = 10^6$이면 $\ln T$는 약 $13.82$이고 (2)의 한계는 약 $1105$입니다. 나쁜 팔만 당겼을 때의 후회 $T \Delta_2 = 100000$의 약 $1\%$입니다. $T$가 $10^{12}$으로 커져도 로그는 두 배가 될 뿐이므로 한계는 약 $2211$입니다.
:::

:::example[두 한계의 비교]
$K = 2$, $T = 10000$이면 (3)의 한계는 약 $1216$입니다. $\Delta_2 = 0.1$이면 (2)의 한계는 약 $737$이므로 (2)가 낫습니다. $\Delta_2 = 0.01$이면 (2)의 한계는 약 $7368$이므로 (3)이 낫습니다. 그러나 이때는 무엇을 하든 후회가 $T \Delta_2 = 100$ 이하이므로 두 한계 모두 알려 주는 것이 없습니다.
:::

:::counterexample[여유를 더하지 않는 정책]
$U_a$ 대신 평균 $q_a$만 견주면 후회가 시간에 비례할 수 있습니다. 팔 $1$의 보상이 확률 $\frac{1}{2}$씩 $0$과 $1$이고 팔 $2$의 보상이 늘 $\frac{1}{4}$이라 합시다. 팔 $1$의 첫 보상이 $0$이면 $q_1 = 0$이고 $q_2$는 늘 $\frac{1}{4}$이므로 팔 $1$은 다시 뽑히지 않습니다. 이 일은 확률 $\frac{1}{2}$로 일어나고 그때 $N_2 = T - 1$이므로, 후회는 $\frac{1}{4} \cdot \frac{1}{2}(T - 1)$ 이상입니다.
:::

## 확인 질문

:::check[가장 좋은 팔이 둘이고 나머지 팔이 없으면 (2)는 무엇을 말하는가?]
$\Delta_a > 0$인 팔이 없으므로 합이 $0$이고 한계는 $\frac{2}{T}$입니다. 실제의 후회는 정의에 의해 $0$입니다. 두 팔을 몇 번씩 당기는지는 후회에 상관이 없습니다.
:::

:::check[증명에서 평균 $q_a$에 바로 회프딩 부등식을 쓰지 않고 $KT$개의 평균을 한꺼번에 다룬 까닭은 무엇인가?]
$q_a$는 $j_a$개의 보상의 평균인데 $j_a$ 자체가 앞에서 본 보상에 따라 달라집니다. 회프딩 부등식은 개수가 정해진 서로 독립인 확률변수의 합에 대한 것입니다. 개수가 $j$로 정해진 평균 $\bar{X}_{a,j}$를 모든 $j$에서 한꺼번에 묶어 두면, $j_a$가 어느 값이 되더라도 부등식을 쓸 수 있습니다.
:::
