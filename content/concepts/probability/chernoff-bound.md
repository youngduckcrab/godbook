---
title: 체르노프 부등식 (곱셈 꼴)
title_en: Chernoff Bound (Multiplicative Form)
aliases: [체르노프 부등식, 체르노프 한계, Chernoff bound, multiplicative Chernoff bound]
kind: theorem
field: probability
msc: ["60E15"]
level: undergrad
summary: 값이 0 이나 1 이고 서로 독립인 확률변수 n 개의 합 S 의 평균을 μ 라 할 때, S 가 (1 + δ)μ 이상일 확률은 exp(−δ²μ/3) 이하이고 (1 − δ)μ 이하일 확률은 exp(−δ²μ/2) 이하이다(0 < δ ≤ 1). exp(λS) 의 기댓값을 어림하고 마르코프 부등식을 써서 증명한다. 각 확률변수가 1 일 확률은 서로 달라도 된다.
requires: [discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, finite-sum-of-reals, exponential-function, natural-logarithm, laws-of-exponential-function, finite-product-of-reals, order-properties-of-reals, mathematical-induction, expectation-of-product-of-independent, derivative-rules, chain-rule, derivative-and-monotonicity, markov-inequality-for-random-variables, properties-of-probability, chebyshev-inequality]
proof: full
sources:
  - ref: mulzer-five-proofs-of-chernoff
    loc: 2절 The Basic Bound, Theorem 2.1 (p. 2); 3.1절 The Moment Method (p. 2–3); 4.2절 Multiplicative Version, Corollary 4.2 (p. 10); 4.3절 Useful Variants, Corollary 4.3 (p. 10–11), Corollary 4.4, 4.5 (p. 11); 5.1절 Hoeffding Extension, Theorem 5.1 (p. 12–13)
    checked: original
    note: "출처 Theorem 2.1(p. 2)은 값이 0 이나 1 이고 1 일 확률이 모두 같은 수 p 인 독립인 확률변수들의 합에 대한 다른 꼴의 어림이고, 3.1절(p. 2–3)은 그것을 exp(λX) 의 기댓값과 마르코프 부등식으로 증명한다. 이 항목의 증명은 이 길을 따르되, 1 일 확률이 서로 다른 것을 처음부터 허락하고 1 + x ≤ exp(x) 로 𝔼(exp(λS)) 를 먼저 어림한다. 출처의 곱셈 꼴은 Corollary 4.2(p. 10)이고, 이 항목의 (3)과 같은 식이다(거기서는 확률이 모두 p 이고 δ ≥ 0). 출처는 그것을 Theorem 2.1 에서 이끌어 낸다. (5)는 출처 Corollary 4.3(p. 10–11, 0 < δ < 1)과 같은 어림이다. 출처는 ln(1 − δ) 의 멱급수로, 이 항목은 도함수의 부호로 필요한 부등식을 보인다. 이 항목은 δ = 1 도 넣었다. 위쪽 꼬리의 간단한 꼴은 출처 Corollary 4.4(p. 11)에서 exp(−min{δ², δ}μ/4)(δ ≥ 0)이고, 이 항목의 (4)는 0 < δ ≤ 1 에서 상수 3 을 쓴다. 양쪽을 합친 꼴은 출처 Corollary 4.5(p. 11)이다. 확률변수마다 평균이 다른 경우는 출처 Theorem 5.1(p. 12)이 값이 [0, 1] 에 있는 확률변수에 대해 다룬다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Central Tendency, 소절 Variance and Standard Deviation, source/s_probability_central-tendency.ptx:137–151"
    checked: original
    note: "공정한 동전을 10,000번 던질 때 앞면이 7,500번 이상 나오는 일을 체비쇼프 부등식으로 어림하고, 정확한 확률이 얼마나 작은지 계산해 보라고 권한다. 예시 '공정한 동전을 100번 던져 앞면이 75번 이상 나올 확률'은 같은 비율 3/4 을 100번에서 보고 체비쇼프 부등식의 어림과 (3), (4)의 어림을 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 $P(X = c)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 기댓값 $\mathbb{E}$와 $\{X \ge c\}$, $P(X \ge c)$는 [[expectation|기댓값]]의 것이고, 확률변수의 합은 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 확률변수 $X$와 실수 $c$에 대하여 $\{X \le c\} = \{\omega \in \Omega : X(\omega) \le c\}$로 쓰고 그 확률을 $P(X \le c)$로 쓴다. 사건 $\{|X - c| \ge \varepsilon\}$도 같은 뜻이다. 유한 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals]], 지수함수 $\exp$는 [[exponential-function|지수함수]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$n$을 자연수라 하고, $X_1, \dots, X_n$을 이산 확률공간 $(\Omega, m)$ 위의 서로 독립인 확률변수로서 모든 $i$와 모든 $\omega \in \Omega$에서 $X_i(\omega) \in \{0, 1\}$인 것이라 하자. $p_i = P(X_i = 1)$로 두고
$$
\begin{aligned}
S &= X_1 + \cdots + X_n, \\
\mu &= \sum_{i=1}^{n} p_i
\end{aligned}
$$
로 둔다. $p_i$는 서로 달라도 되고 $0$이나 $1$이어도 된다. 실수 $\lambda$에 대하여 $\omega$에서의 값이 $\exp(\lambda S(\omega))$인 확률변수를 $\exp(\lambda S)$로 쓴다. 다음이 성립한다.

1. (평균) $S$의 기댓값이 있고 $\mathbb{E}(S) = \mu$이다. $0 \le \mu \le n$이다.
2. (지수함수의 기댓값) 모든 실수 $\lambda$에서 $\exp(\lambda S)$의 기댓값이 있고
   $$
   \begin{aligned}
   &\mathbb{E}(\exp(\lambda S)) \\
   &\quad \le \exp\bigl(\mu(\exp(\lambda) - 1)\bigr)
   \end{aligned}
   $$
   이다.
3. (위쪽 꼬리) $\delta > 0$이면
   $$
   \begin{aligned}
   &P(S \ge (1 + \delta)\mu) \\
   &\le \exp\bigl(\mu\delta - \mu(1 + \delta)\ln(1 + \delta)\bigr)
   \end{aligned}
   $$
   이다.
4. (위쪽 꼬리의 간단한 꼴) $0 < \delta \le 1$이면
   $$
   P(S \ge (1 + \delta)\mu) \le \exp\Bigl(-\frac{\delta^2 \mu}{3}\Bigr)
   $$
   이다.
5. (아래쪽 꼬리) $0 < \delta \le 1$이면
   $$
   P(S \le (1 - \delta)\mu) \le \exp\Bigl(-\frac{\delta^2 \mu}{2}\Bigr)
   $$
   이다.
6. (양쪽 꼬리) $0 < \delta \le 1$이면
   $$
   \begin{aligned}
   &P(|S - \mu| \ge \delta\mu) \\
   &\quad \le 2\exp\Bigl(-\frac{\delta^2 \mu}{3}\Bigr)
   \end{aligned}
   $$
   이다.

$\mu = 0$이어도 된다. 이때 (3)–(5)의 오른쪽은 $1$이고 (6)의 오른쪽은 $2$여서 네 부등식은 새로 알려 주는 것이 없다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; random variables and $P(X = c)$ are as in the entry on random variables and their distributions, and mutual independence is as in the entry on independent random variables. The expectation $\mathbb{E}$, $\{X \ge c\}$, and $P(X \ge c)$ are as in the entry on expected value, and sums of random variables are as in the entry on linearity of expectation. For a random variable $X$ and a real number $c$ we write $\{X \le c\} = \{\omega \in \Omega : X(\omega) \le c\}$ and write $P(X \le c)$ for its probability. The event $\{|X - c| \ge \varepsilon\}$ is understood in the same way. The finite sum $\sum_{i=1}^{n}$, the exponential function $\exp$, and the natural logarithm $\ln$ are as in the entries on them.

Let $n$ be a natural number, and let $X_1, \dots, X_n$ be mutually independent random variables on a discrete probability space $(\Omega, m)$ such that $X_i(\omega) \in \{0, 1\}$ for every $i$ and every $\omega \in \Omega$. Put $p_i = P(X_i = 1)$ and
$$
\begin{aligned}
S &= X_1 + \cdots + X_n, \\
\mu &= \sum_{i=1}^{n} p_i.
\end{aligned}
$$
The $p_i$ may differ from one another and may be $0$ or $1$. For a real number $\lambda$, write $\exp(\lambda S)$ for the random variable whose value at $\omega$ is $\exp(\lambda S(\omega))$. The following hold.

1. (Mean) $S$ has an expectation and $\mathbb{E}(S) = \mu$. Moreover $0 \le \mu \le n$.
2. (Expectation of the exponential) For every real $\lambda$ the random variable $\exp(\lambda S)$ has an expectation, and
   $$
   \begin{aligned}
   &\mathbb{E}(\exp(\lambda S)) \\
   &\quad \le \exp\bigl(\mu(\exp(\lambda) - 1)\bigr).
   \end{aligned}
   $$
3. (Upper tail) If $\delta > 0$, then
   $$
   \begin{aligned}
   &P(S \ge (1 + \delta)\mu) \\
   &\le \exp\bigl(\mu\delta - \mu(1 + \delta)\ln(1 + \delta)\bigr).
   \end{aligned}
   $$
4. (Simple form of the upper tail) If $0 < \delta \le 1$, then
   $$
   P(S \ge (1 + \delta)\mu) \le \exp\Bigl(-\frac{\delta^2 \mu}{3}\Bigr).
   $$
5. (Lower tail) If $0 < \delta \le 1$, then
   $$
   P(S \le (1 - \delta)\mu) \le \exp\Bigl(-\frac{\delta^2 \mu}{2}\Bigr).
   $$
6. (Two-sided tail) If $0 < \delta \le 1$, then
   $$
   \begin{aligned}
   &P(|S - \mu| \ge \delta\mu) \\
   &\quad \le 2\exp\Bigl(-\frac{\delta^2 \mu}{3}\Bigr).
   \end{aligned}
   $$

The case $\mu = 0$ is allowed. Then the right-hand sides of (3)–(5) are $1$ and that of (6) is $2$, so the four inequalities say nothing new.
:::

## 직관

동전을 많이 던지면 앞면의 개수는 평균 근처에 모입니다. 체비쇼프 부등식도 이것을 말해 주지만, 거기서 나오는 어림은 평균에서 벗어난 거리의 제곱에 반비례할 뿐입니다. 체르노프 부등식의 어림은 지수함수 꼴로 줄어듭니다. $\delta$를 그대로 두고 던지는 횟수를 두 배로 늘리면 $\mu$가 두 배가 되고, (4)의 오른쪽은 제곱이 됩니다. $1$보다 작은 수는 제곱할수록 빠르게 작아집니다.

이렇게 되는 까닭은 곱에 있습니다. $S$ 대신 $\exp(\lambda S)$를 보면 합이 곱으로 바뀌고, 서로 독립인 확률변수의 곱의 기댓값은 기댓값의 곱입니다. 그래서 $n$개의 작은 어림을 곱해 하나의 어림을 얻을 수 있습니다. 여기에 [[markov-inequality-for-random-variables|마르코프 부등식]]을 쓰고 $\lambda$를 알맞게 고르면 끝납니다. $\lambda$가 양수이면 큰 $S$가, 음수이면 작은 $S$가 $\exp(\lambda S)$를 키우므로, 위쪽 꼬리에는 양수를, 아래쪽 꼬리에는 음수를 씁니다.

$X_i$들이 서로 독립이라는 가정은 기댓값을 곱으로 나누는 한 곳에서 쓰입니다. 마르코프 부등식과 마지막의 미적분에는 이 가정이 필요하지 않습니다.

## 증명

:::idea
$\exp(\lambda X_i) = 1 + (\exp(\lambda) - 1)X_i$의 기댓값을 $1 + x \le \exp(x)$로 어림하고 $n$개를 곱해 (2)를 얻는다. 마르코프 부등식을 $\exp(\lambda S)$에 쓰고, 위쪽은 $\lambda = \ln(1 + \delta)$, 아래쪽은 $\lambda = \ln(1 - \delta)$로 둔다. 남은 부등식은 도함수의 부호로 보인다.
:::

:::hint
$X_i$의 값은 $0$과 $1$뿐이다. $\exp(\lambda X_i)$를 $X_i$의 일차식으로 써 보라.
:::

:::hint
$\lambda > 0$이면 $S \ge c$인 것은 정확히 $\exp(\lambda S) \ge \exp(\lambda c)$일 때이다. 오른쪽 사건에 마르코프 부등식을 쓰면 어떤 식이 나오는가? 그 식을 가장 작게 하는 $\lambda$는 무엇인가?
:::

:::hint
(4)에는 $0 \le t \le 1$에서 $(1 + t)\ln(1 + t) - t \ge t^2/3$이 필요하다. 먼저 $\ln(1 + t) \ge \frac{2t}{2 + t}$를 보여라.
:::

:::proof
[[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호를 "지수의 (1)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼, [[finite-product-of-reals|실수의 유한 곱]]의 번호를 "유한 곱의 (1)"처럼 쓴다. 부등식의 계산은 [[order-properties-of-reals]]의 것이다.

**(가) 곱의 어림.** $a_1, \dots, a_n$과 $c_1, \dots, c_n$이 실수의 열이고 모든 $i$에서 $0 \le a_i \le \exp(c_i)$이면
$$
0 \le a_1 \cdots a_n \le \exp\Bigl(\sum_{i=1}^{n} c_i\Bigr)
$$
이고, 모든 $i$에서 $a_i = \exp(c_i)$이면 둘째 부등호는 등호이다. $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 1$이면 가정이다. $n$에서 참이면, 유한 곱의 (1)에 의해 $a_1 \cdots a_{n+1} = (a_1 \cdots a_n)a_{n+1}$이고 두 인수가 $0$ 이상이므로 곱은 $\exp\bigl(\sum_{i=1}^{n} c_i\bigr)\exp(c_{n+1})$ 이하이다. 지수의 (1)과 [[finite-sum-of-reals]]의 (3)에 의해 이것은 $\exp\bigl(\sum_{i=1}^{n+1} c_i\bigr)$이다. 등호도 같은 식에서 나온다.

**1의 증명.** $X_i$의 값이 $0$과 $1$뿐이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)에 의해 $X_i$는 사건 $\{X_i = 1\}$의 지시확률변수이고, [[expectation|기댓값]]의 (4)에 의해 기댓값이 있으며 $\mathbb{E}(X_i) = p_i$이다. 선형성의 (5)의 (ii)에 의해 $\mathbb{E}(S) = \mu$이다. $0 \le p_i \le 1$이므로 $0 \le \mu \le n$이다.

**2의 증명.** $\lambda$를 실수라 하고 $u = \exp(\lambda) - 1$로 두자. $\omega$에서의 값이 $\exp(\lambda X_i(\omega))$인 확률변수를 $Y_i$라 하자. $X_i(\omega) = 0$이면 $Y_i(\omega) = 1$이고 $X_i(\omega) = 1$이면 $Y_i(\omega) = \exp(\lambda) = 1 + u$이므로 $Y_i = uX_i + 1$이다. 선형성의 (2)에 의해 $Y_i$의 기댓값이 있고 $\mathbb{E}(Y_i) = 1 + up_i$이다. 이것은 $(1 - p_i) + p_i\exp(\lambda)$이므로 $0$ 이상이고, 지수의 (4)에 의해 $\exp(up_i)$ 이하이다.

(가)의 등호에 의해 모든 $\omega$에서 $\exp(\lambda S(\omega)) = Y_1(\omega) \cdots Y_n(\omega)$이다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $Y_1, \dots, Y_n$은 서로 독립이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (3)에 의해 $\exp(\lambda S)$의 기댓값이 있고 그것은 $\mathbb{E}(Y_1) \cdots \mathbb{E}(Y_n)$이다. (가)를 $a_i = \mathbb{E}(Y_i)$, $c_i = up_i$에 쓰면 이 곱은 $\exp\bigl(\sum_{i=1}^{n} up_i\bigr) = \exp(u\mu)$ 이하이다.

**(나) 두 부등식.** 다음을 보인다.

- (i) $0 \le t \le 1$이면 $(1 + t)\ln(1 + t) - t \ge t^2/3$이다.
- (ii) $0 \le t < 1$이면 $(1 - t)\ln(1 - t) + t \ge t^2/2$이다.

도함수는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]과 [[chain-rule|연쇄 법칙]], [[natural-logarithm|자연로그]]의 (2)로 구한다. $[0, 1]$에서 $a(t) = \ln(1 + t) - \frac{2t}{2 + t}$로 두면 $a(0) = 0$이고
$$
\begin{aligned}
a'(t) &= \frac{1}{1 + t} - \frac{4}{(2 + t)^2} \\
&= \frac{t^2}{(1 + t)(2 + t)^2} \ge 0
\end{aligned}
$$
이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $a$는 단조증가이므로 $a(t) \ge 0$이고, $2 + t \le 3$이므로 $\ln(1 + t) \ge \frac{2t}{2 + t} \ge \frac{2t}{3}$이다. 이제 $[0, 1]$에서 $b(t) = (1 + t)\ln(1 + t) - t - \frac{t^2}{3}$으로 두면 $b(0) = 0$이고 $b'(t) = \ln(1 + t) - \frac{2t}{3} \ge 0$이므로 같은 까닭으로 $b(t) \ge 0$이다. 이것이 (i)이다.

$[0, 1)$에서 $g(t) = (1 - t)\ln(1 - t) + t - \frac{t^2}{2}$로 두면 $g(0) = 0$이고 $g'(t) = -\ln(1 - t) - t$이다. 자연로그의 (6)에 의해 $\ln(1 - t) \le -t$이므로 $g'(t) \ge 0$이고 $g(t) \ge 0$이다. 이것이 (ii)이다.

**3의 증명.** $\lambda = \ln(1 + \delta)$로 두면 자연로그의 (3)에 의해 $\lambda > 0$이고 $\exp(\lambda) - 1 = \delta$이다. $c = (1 + \delta)\mu$라 하자. $S(\omega) \ge c$이면 $\exp$가 순증가이므로([[exponential-function|지수함수]]의 (2)) $\exp(\lambda S(\omega)) \ge \exp(\lambda c)$이다. [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)과 (2)에 의해
$$
\begin{aligned}
P(S \ge c) &\le P\bigl(\exp(\lambda S) \ge \exp(\lambda c)\bigr) \\
&\le \mathbb{E}(\exp(\lambda S))\exp(-\lambda c) \\
&\le \exp(\mu\delta - \lambda c)
\end{aligned}
$$
이고, $\lambda c = \mu(1 + \delta)\ln(1 + \delta)$이다.

**4의 증명.** (3)의 지수는 $-\mu\bigl((1 + \delta)\ln(1 + \delta) - \delta\bigr)$이다. (i)에 $t = \delta$를 넣고 $-\mu \le 0$을 곱하면 이 수는 $-\delta^2\mu/3$ 이하이고, $\exp$는 순증가이다.

**5의 증명.** 먼저 $0 < \delta < 1$이라 하자. $\lambda = \ln(1 - \delta)$로 두면 $\lambda < 0$이고 $\exp(\lambda) - 1 = -\delta$이다. $c = (1 - \delta)\mu$라 하자. $S(\omega) \le c$이면 $\lambda S(\omega) \ge \lambda c$이므로 3의 증명과 같은 계산으로 $P(S \le c) \le \exp(-\mu\delta - \lambda c)$이다. $-\mu\delta - \lambda c = -\mu\bigl((1 - \delta)\ln(1 - \delta) + \delta\bigr)$이고, (ii)에 의해 이것은 $-\delta^2\mu/2$ 이하이다.

$\delta = 1$이면 $P(S \le 0) \le \exp(-\mu/2)$를 보이면 된다. $\lambda$를 임의의 음수라 하자. $S(\omega) \le 0$이면 $\exp(\lambda S(\omega)) \ge 1$이므로 마르코프 부등식과 (2)에 의해 $P(S \le 0) \le \exp(\mu(\exp(\lambda) - 1))$이다. $\lambda = -\ln 2$로 두면 $\exp(\lambda) = 1/2$이고 오른쪽은 $\exp(-\mu/2)$이다.

**6의 증명.** $|S(\omega) - \mu| \ge \delta\mu$이면 $S(\omega) \ge (1 + \delta)\mu$이거나 $S(\omega) \le (1 - \delta)\mu$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)과 (4)에 의해 왼쪽의 확률은 (4)와 (5)의 두 확률의 합 이하이고, $\exp(-\delta^2\mu/2) \le \exp(-\delta^2\mu/3)$이다.
:::

## 예시와 반례

:::example[공정한 동전을 100번 던져 앞면이 75번 이상 나올 확률]
$p_i = 1/2$, $n = 100$이면 $\mu = 50$이고, $75 = (1 + \delta)\mu$인 $\delta$는 $1/2$입니다. (4)는 $\exp(-25/6)$, 약 $0.0155$를 줍니다. (3)은 약 $0.0045$를 줍니다. [[chebyshev-inequality|체비쇼프 부등식]]의 (1)이 주는 것은 $25/25^2 = 0.04$입니다(분산이 $25$입니다). 실제 확률은 약 $0.00000028$이므로 세 어림 모두 넉넉합니다. 던지는 횟수를 $200$으로, $75$를 $150$으로 바꾸면 (4)의 어림은 제곱이 되어 약 $0.00024$로 줄지만, 체비쇼프 부등식의 어림은 절반인 $0.02$가 됩니다.
:::

:::example[1일 확률이 서로 다른 열 개의 확률변수]
$1 \le i \le 10$에서 $p_i = i/20$이라 합시다. $\mu = 55/20 = 2.75$입니다. $S$는 정수값이므로 $S \ge 2\mu = 5.5$인 것은 $S \ge 6$인 것과 같습니다. $\delta = 1$로 두면 (3)은 약 $0.346$, (4)는 약 $0.400$을 주고, 실제 확률은 약 $0.0233$입니다. 확률이 모두 다르지만 어림에 들어가는 것은 $\mu$ 하나뿐입니다.
:::

:::counterexample[서로 독립이 아닌 확률변수]
공정한 동전을 한 번만 던져 앞면이면 $X_1, \dots, X_{100}$을 모두 $1$로, 뒷면이면 모두 $0$으로 둡니다. $p_i = 1/2$이고 $\mu = 50$이지만 $S$는 $100$이거나 $0$입니다. $P(S \ge 100) = 1/2$인데, $\delta = 1$인 (4)의 오른쪽은 $\exp(-50/3)$으로 $0.0000001$보다 작습니다. 서로 독립이라는 가정을 빼면 부등식이 깨집니다.
:::

:::counterexample[$\delta$가 1보다 큰데 (4)를 쓰는 경우]
$n = 1$, $p_1 = 1/10$, $\delta = 9$라 합시다. $(1 + \delta)\mu = 1$이고 $P(S \ge 1) = 0.1$입니다. (4)의 오른쪽에 $\delta = 9$를 넣은 $\exp(-2.7)$은 약 $0.067$이어서 $0.1$보다 작습니다. (4)는 $\delta \le 1$일 때의 부등식입니다. $\delta$에 위쪽 제한이 없는 (3)의 오른쪽은 약 $0.246$이고, 이것은 맞는 어림입니다.
:::

## 확인 질문

:::check[공정한 동전을 600번 던질 때 앞면이 240번 이하로 나올 확률을 (5)로 어림하면?]
$\mu = 300$이고 $240 = (1 - \delta)\mu$에서 $\delta = 1/5$입니다. $\delta^2\mu/2 = 6$이므로 확률은 $\exp(-6)$ 이하이고, 이것은 약 $0.0025$입니다.
:::

:::check[모든 $p_i$가 $1$이면 (4)와 (5)는 무엇을 말하는가?]
$X_i = 1$인 사건의 확률이 모두 $1$이므로 $S = n = \mu$일 확률이 $1$입니다. $\delta > 0$이고 $\mu = n > 0$이어서 $S \ge (1 + \delta)\mu$일 확률과 $S \le (1 - \delta)\mu$일 확률은 모두 $0$입니다. 두 부등식은 $0$이 양수 이하라는 말이 됩니다.
:::
