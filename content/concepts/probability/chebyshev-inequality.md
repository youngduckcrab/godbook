---
title: 체비쇼프 부등식
title_en: Chebyshev's Inequality
aliases: [비에네메–체비쇼프 부등식, Chebyshev's inequality, Chebyshev inequality, Bienaymé–Chebyshev inequality]
kind: theorem
field: probability
msc: ["60E15"]
level: undergrad
summary: 이산 확률공간 위의 분산이 있는 확률변수 X 와 양의 실수 ε 에서 X 가 기댓값 μ 로부터 ε 이상 떨어질 확률은 분산을 ε² 으로 나눈 것 이하이다. 표준편차의 k배로 쓴 꼴과, 등호가 되는 것은 X 가 확률 1 로 μ − ε, μ, μ + ε 가운데 하나일 때뿐이라는 것을 함께 다룬다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, extended-nonnegative-reals, discrete-probability-space, properties-of-probability, uniform-distribution, random-variable-and-its-distribution, expectation, variance, markov-inequality-for-random-variables]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 8.1절 Law of Large Numbers for Discrete Random Variables, 소절 Chebyshev Inequality 의 Theorem 8.1 과 그 증명 (p.305–306), Example 8.1 (p.306), 등호 예 (p.306), 소절 Historical Remarks (p.310), 연습문제 1, 5 (p.312), 12 (p.313); 8.2절 Law of Large Numbers for Continuous Random Variables, Theorem 8.3 (p.316), 연습문제 1, 2 (p.320–321), 8, 9 (p.322)
    checked: original
    note: "출처 Theorem 8.1(p.305)은 기댓값이 µ 인 이산 확률변수 X 와 양수 ε 에 대해 P(|X − µ| ≥ ε) ≤ V(X)/ε² 을 진술하고, 분산이 유한하다는 가정은 적지 않는다. 이 사이트는 분산을 𝔼(X²) < ∞ 일 때만 정의하므로 이 항목은 분산이 있는 확률변수에만 진술한다. 출처의 증명(p.305–306)은 분산의 합 Σ (x − µ)² m(x) 를 |x − µ| ≥ ε 인 x 로 줄이며 'since all the summands are positive' 라고 쓰는데, 항 (x − µ)² m(x) 는 x = µ 이거나 m(x) = 0 이면 0 이므로 0 이상일 뿐이다. 합을 줄여도 커지지 않는 데는 0 이상이면 충분하다. 이 항목은 출처의 합을 쓰지 않고 markov-inequality-for-random-variables 의 (3)을 X − µ 와 k = 2 에 써서 증명한다. (2)는 출처 Example 8.1(p.306)이고, 출처 8.1절 연습문제 1(p.312)은 동전 100 번에서 (2)를 k = 3 으로 쓰게 하고, 연습문제 5(p.312)는 E(X) = 0, V(X) = 1 일 때 P(|X| ≥ k) ≤ .01 이 되는 k 를 묻고, 8.2절 연습문제 8 의 (a)(p.322)는 연속 확률변수의 표준화 X* 에 대한 같은 꼴 P(|X*| ≥ a) ≤ 1/a² 을 보이게 한다. 출처 p.306 은 −ε 과 ε 에 확률 1/2 씩을 주는 X 에서 Theorem 8.1 이 등호가 된다는 예를 들며, 이것은 (3)이 말하는 확률변수의 하나이고 예시 '−1, 0, 1 에서 등호가 되는 확률변수' 의 일반형에서 v = ε² 인 경우이다. 확인 질문 '$\\mathbb{E}(X) = 10$, $\\operatorname{Var}(X) = 4$인 확률변수에서 $P(6 < X < 14)$는 적어도 얼마인가?'는 출처 8.2절 연습문제 9 의 (a)(p.322)가 [0, 20] 에서 고르게 고른 X 가 8 과 12 사이에 있을 확률의 아래 어림을 체비쇼프 부등식으로 구하게 하는 것과 같은 발상이다. 출처 p.310 의 Historical Remarks 는 체비쇼프가 일반형의 큰 수의 법칙(8.1절 연습문제 12)을 증명하려고 이 부등식을 만들었고, 부등식은 그보다 먼저 비에네메(Bienaymé)의 글에 나왔으며 오랫동안 Bienaymé-Chebyshev 부등식이라 불렸다는 Maistrov 의 말을 옮긴다. 연속 확률변수에 대한 같은 부등식은 출처 Theorem 8.3(p.316)이다. 예시 '1 부터 5 까지에서 고르게 뽑은 수'는 체비쇼프 부등식의 어림과 정확한 확률을 몇 개의 ε 에서 견주는데, 출처 8.2절 연습문제 1, 2(p.320–321)가 [0, 20] 위에서 고르게 분포한 X 로 같은 비교를 시킨다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(등호 조건 (3)을 마르코프 등호로 다시 따짐, Thm 8.1 증명의 'positive' 원문 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$와 그 확률 $P(X \in B)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값 $\mathbb{E}$, $|X|$, $\{X \ge c\}$와 $P(X \ge c)$는 [[expectation|기댓값]]의 것이고, 분산이 있다는 것, $\operatorname{Var}(X)$, $X - \mu$, $(X - \mu)^2$은 [[variance|분산]]의 것이며, $|X|^k$는 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이다.

확률변수 $Y$와 실수 $c$, 양의 실수 $\varepsilon$에 대하여
$$
\begin{aligned}
&\{|Y - c| \ge \varepsilon\} \\
&\quad = \{\omega \in \Omega : |Y(\omega) - c| \ge \varepsilon\}, \\
&\{|Y - c| < \varepsilon\} \\
&\quad = \{\omega \in \Omega : |Y(\omega) - c| < \varepsilon\}
\end{aligned}
$$
로 쓰고, 그 확률을 $P(|Y - c| \ge \varepsilon)$, $P(|Y - c| < \varepsilon)$로 쓴다. 앞의 것은 [[expectation|기댓값]]의 기호로 확률변수 $|Y - c|$의 사건 $\{|Y - c| \ge \varepsilon\}$와 같다.

아래에서 $X$는 분산이 있는 확률변수이고 $\mu = \mathbb{E}(X)$이며, $\varepsilon$은 양의 실수이다.

1. (체비쇼프 부등식)
   $$
   \varepsilon^2\,P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X)
   $$
   이고, 따라서 $P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X)/\varepsilon^2$이다. 또 $\{|X - \mu| < \varepsilon\} = \Omega - \{|X - \mu| \ge \varepsilon\}$이고
   $$
   \begin{aligned}
   &P(|X - \mu| < \varepsilon) \\
   &\quad = 1 - P(|X - \mu| \ge \varepsilon) \\
   &\quad \ge 1 - \frac{\operatorname{Var}(X)}{\varepsilon^2}
   \end{aligned}
   $$
   이다.
2. (표준편차의 배수) $\operatorname{Var}(X) > 0$이고 $\sigma = \sqrt{\operatorname{Var}(X)}$이며 $k$가 양의 실수이면 $k\sigma$는 양수이고
   $$
   P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}
   $$
   이다.
3. (등호) $\varepsilon^2\,P(|X - \mu| \ge \varepsilon) = \operatorname{Var}(X)$인 것은 정확히 $P(X \in \{\mu - \varepsilon, \mu, \mu + \varepsilon\}) = 1$일 때이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the event $\{X \in B\}$ determined by a function and its probability $P(X \in B)$ are as in the entry on random variables and their distributions. The expectation $\mathbb{E}$, $|X|$, $\{X \ge c\}$, and $P(X \ge c)$ are as in the entry on expected value; having a variance, $\operatorname{Var}(X)$, $X - \mu$, and $(X - \mu)^2$ are as in the entry on variance; and $|X|^k$ is as in (3) of the entry on Markov's inequality for random variables. Below, $(\Omega, m)$ is a discrete probability space, $P$ is its probability, and $\mathbb{E}$ is the expectation on it.

For a random variable $Y$, a real number $c$, and a positive real number $\varepsilon$ we write
$$
\begin{aligned}
&\{|Y - c| \ge \varepsilon\} \\
&\quad = \{\omega \in \Omega : |Y(\omega) - c| \ge \varepsilon\}, \\
&\{|Y - c| < \varepsilon\} \\
&\quad = \{\omega \in \Omega : |Y(\omega) - c| < \varepsilon\},
\end{aligned}
$$
and $P(|Y - c| \ge \varepsilon)$, $P(|Y - c| < \varepsilon)$ for their probabilities. The former is the event $\{|Y - c| \ge \varepsilon\}$ of the random variable $|Y - c|$ in the notation of the entry on expected value.

Below, $X$ is a random variable that has a variance, $\mu = \mathbb{E}(X)$, and $\varepsilon$ is a positive real number.

1. (Chebyshev's inequality)
   $$
   \varepsilon^2\,P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X),
   $$
   and hence $P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X)/\varepsilon^2$. Moreover $\{|X - \mu| < \varepsilon\} = \Omega - \{|X - \mu| \ge \varepsilon\}$ and
   $$
   \begin{aligned}
   &P(|X - \mu| < \varepsilon) \\
   &\quad = 1 - P(|X - \mu| \ge \varepsilon) \\
   &\quad \ge 1 - \frac{\operatorname{Var}(X)}{\varepsilon^2}.
   \end{aligned}
   $$
2. (Multiples of the standard deviation) If $\operatorname{Var}(X) > 0$, $\sigma = \sqrt{\operatorname{Var}(X)}$, and $k$ is a positive real number, then $k\sigma$ is positive and
   $$
   P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}.
   $$
3. (Equality) $\varepsilon^2\,P(|X - \mu| \ge \varepsilon) = \operatorname{Var}(X)$ exactly when $P(X \in \{\mu - \varepsilon, \mu, \mu + \varepsilon\}) = 1$.
:::

## 직관

분산은 $X$가 기댓값 $\mu$에서 벗어난 거리의 제곱을 평균한 것입니다. 기댓값에서 $\varepsilon$ 이상 떨어진 결과는 그 제곱이 $\varepsilon^2$ 이상이므로, 그런 결과의 확률이 $p$이면 그것만으로도 분산에 $\varepsilon^2 p$ 이상을 보탭니다. 제곱은 음수가 아니어서 나머지 결과가 분산을 깎아 내리지 못하므로 $\varepsilon^2 p \le \operatorname{Var}(X)$입니다. 이것은 $0$ 이상인 확률변수 $(X - \mu)^2$에 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]을 쓴 것과 같습니다.

(2)는 거리를 표준편차를 단위로 잰 꼴입니다. 어떤 분포이든 분산이 양수이기만 하면, 기댓값에서 표준편차의 $2$배 이상 떨어질 확률은 $1/4$ 이하이고 $3$배 이상 떨어질 확률은 $1/9$ 이하입니다. $k \le 1$이면 어림이 $1$ 이상이어서 아무것도 알려 주지 않습니다. 마찬가지로 (1)도 $\varepsilon^2 \le \operatorname{Var}(X)$이면 쓸모가 없습니다.

등호는 분산에 보탠 양이 남김없이 $\varepsilon^2 p$일 때, 곧 $\mu$에서 떨어진 결과가 모두 정확히 $\varepsilon$만큼 떨어져 있고 나머지 결과가 모두 $\mu$에 있을 때만 됩니다((3)). 확률이 $0$인 결과는 어디에 있어도 상관없습니다.

## 증명

:::idea
$X - \mu$에 마르코프 부등식의 (3)을 $a = \varepsilon$, $k = 2$로 쓰면 $\varepsilon^2\,P(|X - \mu| \ge \varepsilon) \le \mathbb{E}(|X - \mu|^2)$이고, $|X - \mu|^2 = (X - \mu)^2$이므로 오른쪽이 분산이다. 등호는 마르코프 부등식의 (2)를 $(X - \mu)^2$과 $\varepsilon^2$에 쓴다.
:::

:::hint
실수 $t$에서 $|t|^2 = t^2$입니다. $|t|^2 = \varepsilon^2$은 $t = \varepsilon$이거나 $t = -\varepsilon$인 것과 같습니다.
:::

:::proof
[[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 번호를 "마르코프의 (3)"처럼, [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (4)"처럼, [[power-of-a-real-number|실수의 거듭제곱]]의 번호를 "거듭제곱의 (6)"처럼 쓴다. 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)와 뺄셈·나눗셈의 정의를 쓴다. [[variance|분산]]의 정의와 그 (2)에 의해 $\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mu)^2\bigr)$는 $0$ 이상인 실수이다. $0 < \varepsilon$이므로 거듭제곱의 (6)의 (i)에 의해 $0 < \varepsilon^2$이다.

$Y = X - \mu$로 두고, $\omega$에서의 값이 $|Y(\omega)|^2$인 확률변수 $|Y|^2$을 마르코프의 (3)의 기호대로 쓴다.

**(가) $|Y|^2 = (X - \mu)^2$이다.** $\omega \in \Omega$에서 $t = X(\omega) - \mu$로 두면 거듭제곱의 (1)과 [[absolute-value|절댓값]]의 (5)에 의해 $|t|^2 = |t|\,|t| = tt = t^2$이다. 두 함수는 모든 $\omega$에서 값이 같으므로 같은 함수이고, 따라서 $\mathbb{E}(|Y|^2) = \mathbb{E}\bigl((X - \mu)^2\bigr) = \operatorname{Var}(X)$이며 이것은 실수이다.

**(1)의 증명.** 마르코프의 (3)을 $Y$, $a = \varepsilon$, $k = 2$에 쓰면 $\{|Y| \ge \varepsilon\} = \{|Y|^2 \ge \varepsilon^2\}$이고 $[0, \infty]$에서 $\varepsilon^2\,P(|Y| \ge \varepsilon) \le \mathbb{E}(|Y|^2)$이다. $\{|Y| \ge \varepsilon\}$은 $|X(\omega) - \mu| \ge \varepsilon$인 $\omega$ 전체, 곧 $\{|X - \mu| \ge \varepsilon\}$이다. (가)에 의해 오른쪽은 실수 $\operatorname{Var}(X)$이고 왼쪽은 두 실수의 곱이므로, [[extended-nonnegative-reals]]의 정의와 그 (2)의 (i)에 의해 이것은 실수의 부등식 $\varepsilon^2\,P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X)$이다. 또 $\mathbb{E}(|Y|^2) < \infty$이므로 마르코프의 (3)의 둘째 문장에 의해 $P(|X - \mu| \ge \varepsilon) \le \operatorname{Var}(X)/\varepsilon^2$이다.

$\omega \in \Omega$에서 순서의 (1)의 (iii)에 의해 "$|X(\omega) - \mu| < \varepsilon$"이 성립하는 것은 정확히 "$\varepsilon \le |X(\omega) - \mu|$"가 성립하지 않을 때이므로 $\{|X - \mu| < \varepsilon\} = \Omega - \{|X - \mu| \ge \varepsilon\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(|X - \mu| < \varepsilon) = 1 - P(|X - \mu| \ge \varepsilon)$이다. 앞의 부등식에 순서의 (3)의 (iii)을 쓰면 $-\operatorname{Var}(X)/\varepsilon^2 \le -P(|X - \mu| \ge \varepsilon)$이고, 양변에 $1$을 더하면 순서의 (2)의 (i)에 의해 $1 - \operatorname{Var}(X)/\varepsilon^2 \le 1 - P(|X - \mu| \ge \varepsilon)$이다.

**(2)의 증명.** $0 < \operatorname{Var}(X)$이므로 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $0 < \sigma$이고 $\sigma\sigma = \operatorname{Var}(X)$이다. $0 < k$이므로 순서의 (4)의 (i)을 $0 < k$와 $c = \sigma$에 쓰면 $0 = 0 \cdot \sigma < k\sigma$이다. (1)을 $\varepsilon = k\sigma$에 쓰면 $P(|X - \mu| \ge k\sigma) \le \operatorname{Var}(X)/(k\sigma)^2$이다. 거듭제곱의 (2)의 (iii)과 (1)에 의해 $(k\sigma)^2 = k^2\sigma^2 = k^2\,\sigma\sigma = k^2 \operatorname{Var}(X)$이고, $\operatorname{Var}(X) \ne 0$, $k^2 \ne 0$이므로 $\operatorname{Var}(X)/(k^2 \operatorname{Var}(X)) = 1/k^2$이다.

**(3)의 증명.** $Z = |Y|^2$은 $0$ 이상인 확률변수이고((가)와 [[variance|분산]]의 첫머리), $\varepsilon^2$은 양의 실수이다. 마르코프의 (2)를 $Z$와 $a = \varepsilon^2$에 쓰면 $\varepsilon^2\,P(Z \ge \varepsilon^2) = \mathbb{E}(Z)$인 것은 정확히 $P(Z \in \{0, \varepsilon^2\}) = 1$일 때이다. (1)의 증명에서 본 대로 $\{Z \ge \varepsilon^2\} = \{|X - \mu| \ge \varepsilon\}$이고 (가)에 의해 $\mathbb{E}(Z) = \operatorname{Var}(X)$이므로, 남은 것은 $\{Z \in \{0, \varepsilon^2\}\} = \{X \in \{\mu - \varepsilon, \mu, \mu + \varepsilon\}\}$를 보이는 것이다.

$\omega \in \Omega$에서 $t = X(\omega) - \mu$로 두면 $Z(\omega) = |t|^2$이고 $0 \le |t|$이다(절댓값의 (2)).

- $|t|^2 = 0$인 것은 정확히 $X(\omega) = \mu$일 때이다. $|t|^2 = 0 = 0^2$이면(거듭제곱의 (2)의 (iv)) 거듭제곱의 (6)의 (iii)에 의해 $|t| = 0$이고, 절댓값의 (2)에 의해 $t = 0$이다. 거꾸로 $t = 0$이면 $|t| = 0$이고 $|t|^2 = 0$이다. 그리고 $t = 0$은 $X(\omega) = \mu$와 같다.
- $|t|^2 = \varepsilon^2$인 것은 정확히 $X(\omega) = \mu + \varepsilon$이거나 $X(\omega) = \mu - \varepsilon$일 때이다. $|t|^2 = \varepsilon^2$이면 $0 \le |t|$, $0 \le \varepsilon$이므로 거듭제곱의 (6)의 (iii)에 의해 $|t| = \varepsilon$이다. $0 \le t$이면 $t = |t| = \varepsilon$이고, $t < 0$이면 $-t = |t| = \varepsilon$이므로 $t = -\varepsilon$이다. 거꾸로 $t = \varepsilon$이면 절댓값의 (1)에 의해 $|t| = \varepsilon$이고, $t = -\varepsilon$이면 절댓값의 (3)과 (1)에 의해 $|t| = |\varepsilon| = \varepsilon$이므로, 어느 쪽이든 $|t|^2 = \varepsilon^2$이다. 그리고 $t = \pm\varepsilon$은 $X(\omega) = \mu \pm \varepsilon$과 같다.

따라서 $Z(\omega) \in \{0, \varepsilon^2\}$인 것은 정확히 $X(\omega) \in \{\mu - \varepsilon, \mu, \mu + \varepsilon\}$일 때이고, 두 사건은 같다.
:::

## 예시와 반례

:::example[1 부터 5 까지에서 고르게 뽑은 수]
$\Omega = \{1, 2, 3, 4, 5\}$ 위의 [[uniform-distribution|균등 분포]]에서 $X(\omega) = \omega$라 합시다. $\Omega$가 유한하므로 [[variance|분산]]의 (1)의 (ii)에 의해 분산이 있고,
$$
\begin{aligned}
\mathbb{E}(X) &= \tfrac{1 + 2 + 3 + 4 + 5}{5} = 3, \\
\mathbb{E}(X^2) &= \tfrac{1 + 4 + 9 + 16 + 25}{5} = 11
\end{aligned}
$$
이므로 분산의 (2)에 의해 $\operatorname{Var}(X) = 11 - 9 = 2$입니다.

- $\varepsilon = 2$이면 (1)은 $P(|X - 3| \ge 2) \le 2/4 = 1/2$를 주고, 실제로는 $\{|X - 3| \ge 2\} = \{1, 5\}$여서 확률이 $2/5$입니다.
- $\varepsilon = 3$이면 어림은 $2/9$이고, $|X(\omega) - 3| \le 2$이므로 실제 확률은 $0$입니다.
- $\varepsilon = 1$이면 어림이 $2$여서 쓸모가 없고, 실제 확률은 $P(X \ne 3) = 4/5$입니다.

어느 경우에도 $X$의 값 가운데 $3 - \varepsilon$, $3$, $3 + \varepsilon$이 아닌 것이 확률 $1/5$씩을 가지므로, (3)에 의해 등호가 아닙니다.
:::

:::example[−1, 0, 1 에서 등호가 되는 확률변수]
$\Omega = \{-1, 0, 1\}$이고 $m(-1) = m(1) = 1/8$, $m(0) = 3/4$이며 $X(\omega) = \omega$라 합시다. $\mathbb{E}(X) = -\tfrac{1}{8} + \tfrac{1}{8} = 0$이고 $\mathbb{E}(X^2) = \tfrac{1}{8} + \tfrac{1}{8} = \tfrac{1}{4}$이므로 $\operatorname{Var}(X) = 1/4$입니다.

$\varepsilon = 1$이면 $1^2 \cdot P(|X| \ge 1) = 1/4 = \operatorname{Var}(X)$로 (1)이 등호입니다. (3)이 말하는 대로 $X$의 값은 $\mu - 1$, $\mu$, $\mu + 1$뿐입니다. $\varepsilon = 1/2$이면 $\tfrac{1}{4}\,P(|X| \ge \tfrac{1}{2}) = \tfrac{1}{4} \cdot \tfrac{1}{4} = \tfrac{1}{16} < \tfrac{1}{4}$이고, 이때 $P(X \in \{-\tfrac{1}{2}, 0, \tfrac{1}{2}\}) = 3/4 \ne 1$입니다.

같은 방법으로, 양의 실수 $\varepsilon$과 $0 < v \le \varepsilon^2$인 실수 $v$마다 $m(-\varepsilon) = m(\varepsilon) = v/(2\varepsilon^2)$, $m(0) = 1 - v/\varepsilon^2$로 두면 $\mathbb{E}(X) = 0$, $\operatorname{Var}(X) = v$이고 (1)이 등호입니다. 그래서 (1)의 어림 $\operatorname{Var}(X)/\varepsilon^2$은, 분산과 $\varepsilon$만 알 때 그보다 작은 수로 바꿀 수 없습니다($v \le \varepsilon^2$일 때).
:::

:::counterexample[기댓값이 아닌 점에서 잰 거리]
$\Omega = \{1\}$이고 $m(1) = 1$이며 $X(1) = 5$라 합시다. [[variance|분산]]의 (4)의 (ii)에 의해 $\mathbb{E}(X) = 5$이고 $\operatorname{Var}(X) = 0$입니다. (1)에서 $\mu$ 대신 $0$에서 잰 거리를 쓰면 $P(|X - 0| \ge 1) = 1$인데 $\operatorname{Var}(X)/1^2 = 0$이어서 부등식 $P(|X - 0| \ge 1) \le \operatorname{Var}(X)/1^2$은 거짓입니다. 분산은 기댓값에서 잰 거리의 제곱의 평균이기 때문입니다. 기댓값이 아닌 실수 $c$에서 잰 거리로는 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)을 $X - c$에 써서 $P(|X - c| \ge \varepsilon) \le \mathbb{E}\bigl(|X - c|^2\bigr)/\varepsilon^2$을 얻습니다. 여기서는 그 오른쪽이 $25$입니다.
:::

## 확인 질문

:::check[$\mathbb{E}(X) = 10$, $\operatorname{Var}(X) = 4$인 확률변수에서 $P(6 < X < 14)$는 적어도 얼마인가?]
$3/4$입니다. [[absolute-value|절댓값]]의 (8)에 의해 $6 < X(\omega) < 14$인 것은 정확히 $|X(\omega) - 10| < 4$일 때이므로 $P(6 < X < 14) = P(|X - 10| < 4)$이고, (1)에 의해 이것은 $1 - 4/16 = 3/4$ 이상입니다.
:::

:::check[확률이 양수인 결과 가운데 $X$의 값이 $\mu - \varepsilon$, $\mu$, $\mu + \varepsilon$이 아닌 것이 있으면 (1)은 등호가 될 수 있는가?]
없습니다. 그런 결과 $\omega$가 있으면 $\omega$는 사건 $\{X \in \{\mu - \varepsilon, \mu, \mu + \varepsilon\}\}$ 밖에 있고 $m(\omega) > 0$이므로, [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 그 사건의 확률은 $1$이 아닙니다. (3)에 의해 등호가 아닙니다.
:::
