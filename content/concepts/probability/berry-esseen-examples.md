---
title: 베리–에센 어림의 예
title_en: Examples of the Berry–Esseen Bound
aliases: [베리–에센 어림의 수치, 성공 확률이 서로 다른 시행의 성공 횟수, Poisson-binomial counts and the Berry–Esseen bound]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "주사위 n 개의 눈의 합과 Φ 의 차는 8.32/√n 이하이고, 성공 확률이 서로 다른 독립인 시행의 성공 횟수에서는 8/s 이하이다. s 는 성공 횟수의 표준편차이다. 성공 확률이 1/n 인 시행 n 번에서는 s 가 커지지 않고, 표준화한 성공 횟수는 Φ 에 가까워지지 않는다. 어림과 실제 차를 수치로 견준다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, linearity-and-order-of-finite-sums, properties-of-probability, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, variance-of-a-sum, standard-normal-cumulative-function, cumulative-distribution-function, central-limit-theorem, central-limit-theorem-examples, berry-esseen-theorem, berry-esseen-for-identical-summands]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, 소절 Poisson Distribution p.187–189; 6.2 Variance of Discrete Random Variables, 연습문제 24 p.267; 9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.3 뒤의 문단 p.342, Example 9.5 p.343, 연습문제 1 p.354"
    checked: original
    note: "출처의 예는 주사위를 420번 던져 눈의 합이 1400 이상 1550 이하일 확률을 정규 근사로 구하고, μ = 7/2, σ² = 35/12, σ(S₄₂₀) = 35 를 적는다. (1)과 그 예시는 같은 합의 근사 오차를 어림한다. 예시 '주사위 100개와 420개'의 420번이 이 예의 횟수와 같다. Theorem 9.3 뒤의 문단은 주사위 6번과 24번에서 합이 한 값일 확률을 실제 값과 정규 근사로 견주고, 9.2절 연습문제 1 은 24번 던진 합의 확률을 어림하게 한다. 6.2절 연습문제 24 는 성공 확률이 p_j 로 서로 다른 독립 시행의 성공 횟수를 다루며 (2)와 같은 대상이다. 5.1절은 성공 확률이 λ/n 인 시행 n번에서 성공이 없을 확률 (1 − λ/n)ⁿ 과 포아송 분포로의 어림을 적는다. (3)과 예시 '성공 확률이 1/n 인 시행의 실제 차'는 λ = 1 인 경우이다."
  - ref: vershynin-berry-esseen
    loc: "Theorem 0.1 p.1; 10 Preparing the induction, 식 (10.3) 과 그 뒤의 계산 p.14"
    checked: original
    note: "출처는 항 하나가 분산의 절반을 넘으면 셋째 적률의 합이 1/3 보다 커서 정리가 자명하다고 적는다. 이 항목의 (3)은 항마다 분산이 작은데도 셋째 적률의 합이 0 으로 가지 않는 예이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간과 서로 독립은 [[discrete-probability-space|이산 확률공간]]과 [[independent-random-variables|독립인 확률변수]]의 것이고, 균등 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $\operatorname{Var}$는 [[variance|분산]]의 것이고 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $n$은 자연수이고 $x$는 실수이다.

1. (주사위 눈의 합) $X_1, \dots, X_n$이 이산 확률공간 위의 서로 독립인 확률변수이고 모두 $\{1, 2, 3, 4, 5, 6\}$ 위의 균등 분포를 따르며 $S = X_1 + \cdots + X_n$이라 하자. [[berry-esseen-for-identical-summands|같은 분포일 때의 베리–에센 어림과 그 차수]]의 $L$은
   $$
   L^2 = \frac{70227}{42875}, \qquad L < \frac{32}{25}
   $$
   를 만족하고
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - \frac{7}{2}n}{\sqrt{35n/12}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{208}{25\sqrt{n}}
   \end{aligned}
   $$
   이다.
2. (성공 확률이 서로 다른 시행) $0 \le p_i \le 1$이고 $q_i = 1 - p_i$이며, $Y_1, \dots, Y_n$이 이산 확률공간 위의 서로 독립인 확률변수로서 $P(Y_i = 1) = p_i$, $P(Y_i = 0) = q_i$라 하자. $S = Y_1 + \cdots + Y_n$, $M = \sum_{i=1}^{n}p_i$, $s^2 = \sum_{i=1}^{n}p_iq_i$라 하고 $s > 0$이라 하자. 그러면 $\mathbb{E}(S) = M$, $\operatorname{Var}(S) = s^2$이고
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\le \frac{8}{s^3}\sum_{i=1}^{n}p_iq_i(p_i^2 + q_i^2) \\
   &\le \frac{8}{s}
   \end{aligned}
   $$
   이다.
3. (드문 성공) $n \ge 2$이고 (2)에서 모든 $i$에 대하여 $p_i = \frac{1}{n}$이면 $M = 1$, $s^2 = 1 - \frac{1}{n}$이고, $-1 < x < 0$인 모든 $x$에서
   $$
   \begin{aligned}
   &P\Bigl(\frac{S - 1}{s} \le x\Bigr) \\
   &\quad = \Bigl(1 - \frac{1}{n}\Bigr)^n
   \end{aligned}
   $$
   이다. 따라서 $-1 < x < y < 0$이면 $x$와 $y$ 가운데 적어도 하나를 $t$로 두었을 때
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - 1}{s} \le t\Bigr) - \Phi(t)\Bigr| \\
   &\quad \ge \frac{1}{2}\,(\Phi(y) - \Phi(x))
   \end{aligned}
   $$
   이다. 오른쪽은 양수이고 $n$에 따라 달라지지 않는다.
:::

:::english
Discrete probability spaces, mutual independence, and following a uniform distribution are those of the corresponding entries. $\operatorname{Var}$ is the variance and $\Phi$ is the standard normal cumulative distribution function. Here $n$ is a natural number and $x$ is a real number.

1. (Sums of dice) Let $X_1, \dots, X_n$ be mutually independent random variables on a discrete probability space, all following the uniform distribution on $\{1, 2, 3, 4, 5, 6\}$, and let $S = X_1 + \cdots + X_n$. The number $L$ of the entry on the Berry–Esseen bound for identically distributed summands satisfies
   $$
   L^2 = \frac{70227}{42875}, \qquad L < \frac{32}{25},
   $$
   and
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - \frac{7}{2}n}{\sqrt{35n/12}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{208}{25\sqrt{n}}.
   \end{aligned}
   $$
2. (Trials with different success probabilities) Let $0 \le p_i \le 1$, $q_i = 1 - p_i$, and let $Y_1, \dots, Y_n$ be mutually independent random variables on a discrete probability space with $P(Y_i = 1) = p_i$, $P(Y_i = 0) = q_i$. Put $S = Y_1 + \cdots + Y_n$, $M = \sum_{i=1}^{n}p_i$, $s^2 = \sum_{i=1}^{n}p_iq_i$ and suppose $s > 0$. Then $\mathbb{E}(S) = M$, $\operatorname{Var}(S) = s^2$ and
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - M}{s} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\le \frac{8}{s^3}\sum_{i=1}^{n}p_iq_i(p_i^2 + q_i^2) \\
   &\le \frac{8}{s}.
   \end{aligned}
   $$
3. (Rare successes) If $n \ge 2$ and $p_i = \frac{1}{n}$ for every $i$ in (2), then $M = 1$, $s^2 = 1 - \frac{1}{n}$, and for every $x$ with $-1 < x < 0$
   $$
   \begin{aligned}
   &P\Bigl(\frac{S - 1}{s} \le x\Bigr) \\
   &\quad = \Bigl(1 - \frac{1}{n}\Bigr)^n.
   \end{aligned}
   $$
   Hence if $-1 < x < y < 0$, then for $t = x$ or for $t = y$
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - 1}{s} \le t\Bigr) - \Phi(t)\Bigr| \\
   &\quad \ge \frac{1}{2}\,(\Phi(y) - \Phi(x)).
   \end{aligned}
   $$
   The right side is positive and does not depend on $n$.
:::

## 직관

베리–에센 정리의 상수는 증명이 주는 대로 적은 것이라 큽니다. 이 항목은 그 어림이 실제로 어떤 수를 내는지 세 가지 합에서 봅니다.

주사위에서는 어림이 $n$이 $100$쯤 되어도 $1$에 가깝습니다. 실제 차는 $0.012$ 정도입니다. 이 정리의 값어치는 작은 $n$에서의 수치보다, 오차가 $1/\sqrt{n}$의 상수배를 넘지 않는다는 보장이 모든 $n$과 모든 $x$에서 한꺼번에 나온다는 데 있습니다.

(2)에서는 시행마다 성공 확률이 다릅니다. 그래서 성공 확률이 하나로 정해진 이항분포를 다루는 드무아브르–라플라스 정리를 그대로 쓸 수 없습니다. 그래도 어림에 필요한 것은 성공 횟수의 표준편차 $s$ 하나뿐입니다. $s$가 크면 $\Phi$에 가깝습니다.

(3)은 $s$가 커지지 않으면 어떻게 되는지 보여 줍니다. 성공 확률이 $\frac{1}{n}$인 시행을 $n$번 하면 성공은 평균 한 번입니다. 시행이 아무리 많아도 성공 횟수는 대개 $0$, $1$, $2$이고, 표준화해도 뛰는 폭이 큰 계단 모양이 남습니다. 항의 개수가 많다는 것만으로는 부족합니다.

## 증명

:::idea
(1)과 (2)는 셋째 절대 적률을 계산해 앞의 두 항목에 넣는다. (3)에서는 $-1 < x < 0$일 때 사건이 "성공이 한 번도 없다"가 됨을 보인다.
:::

:::hint
주사위 눈에서 $|t - \frac72|$의 값은 $\frac12$, $\frac32$, $\frac52$이고 저마다 두 번씩 나옵니다.
:::

:::hint
$0 < s < 1$이고 $-1 < x < 0$이면 $1 + xs$는 $0$과 $1$ 사이에 있습니다.
:::

:::proof
**1의 증명.** [[central-limit-theorem-examples|중심극한정리의 예]]의 (1)에서처럼 $\mu = \frac72$, $\sigma^2 = \frac{35}{12}$이다. 값 $\frac12$, $\frac32$, $\frac52$를 두 번씩 더하면
$$
\begin{aligned}
&\frac{1}{6}\sum_{t=1}^{6}\Bigl|t - \frac72\Bigr|^3 \\
&= \frac{1}{3}\cdot\frac{1 + 27 + 125}{8} = \frac{51}{8}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
L^2 &= \Bigl(\frac{51}{8}\Bigr)^2\Bigl(\frac{12}{35}\Bigr)^3 \\
&= \frac{2601\cdot 27}{42875} = \frac{70227}{42875}
\end{aligned}
$$
이다. $\bigl(\frac{32}{25}\bigr)^2 = \frac{1024}{625}$이고 $1024\cdot 42875 = 43904000$, $70227\cdot 625 = 43891875$이므로 $L^2 < \bigl(\frac{32}{25}\bigr)^2$이고, 두 수가 양수이므로 $L < \frac{32}{25}$이다. $\sigma\sqrt{n} = \sqrt{35n/12}$이므로 같은 분포일 때의 베리–에센 어림의 (1)에 의해 차는 $\frac{13}{2}\cdot\frac{32}{25\sqrt{n}} = \frac{208}{25\sqrt{n}}$ 이하이다.

**2의 증명.** [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해 $\mathbb{E}(Y_i) = p_i$이고, $Y_i - p_i$의 값은 확률 $p_i$로 $q_i$, 확률 $q_i$로 $-p_i$이므로
$$
\begin{aligned}
\operatorname{Var}(Y_i) &= p_iq_i^2 + q_ip_i^2 = p_iq_i, \\
\mathbb{E}(|Y_i - p_i|^3) &= p_iq_i^3 + q_ip_i^3 \\
&= p_iq_i(p_i^2 + q_i^2)
\end{aligned}
$$
이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $\mathbb{E}(S) = M$이고 $\operatorname{Var}(S) = s^2$이다. 첫째 부등식은 [[berry-esseen-theorem|베리–에센 정리]]의 (2)이다. $p_i^2 + q_i^2 \le (p_i + q_i)^2 = 1$이므로 합은 $s^2$ 이하이고 둘째 부등식이 나온다.

**3의 증명.** $M = n\cdot\frac1n = 1$이고 $s^2 = n\cdot\frac1n\bigl(1 - \frac1n\bigr) = 1 - \frac1n$이다. $n \ge 2$이므로 $0 < s < 1$이다. $-1 < x < 0$이라 하자. $\frac{S - 1}{s} \le x$인 것은 정확히 $S \le 1 + xs$일 때이고, $-1 < xs < 0$이므로 $0 < 1 + xs < 1$이다. $m(\omega) > 0$인 모든 결과 $\omega$에서 각 $Y_i(\omega)$는 $0$이거나 $1$이므로([[properties-of-probability|확률의 기본 성질]]의 (9)) $S(\omega)$는 $0$ 이상인 정수이고, $S(\omega) \le 1 + xs$인 것은 정확히 $S(\omega) = 0$, 곧 모든 $i$에서 $Y_i(\omega) = 0$일 때이다. 서로 독립이므로
$$
\begin{aligned}
&P\Bigl(\frac{S - 1}{s} \le x\Bigr) \\
&= P(Y_1 = 0, \dots, Y_n = 0) \\
&= \Bigl(1 - \frac1n\Bigr)^n
\end{aligned}
$$
이다. $-1 < x < y < 0$이고 이 값을 $r$라 하면
$$
\begin{aligned}
&\Phi(y) - \Phi(x) \\
&\quad \le |\Phi(y) - r| + |r - \Phi(x)|
\end{aligned}
$$
이므로 오른쪽 두 수 가운데 적어도 하나는 $\frac12(\Phi(y) - \Phi(x))$ 이상이다. 표준정규 누적함수는 순증가이므로(그 항목의 (4)) 이 수는 양수이다.
:::

## 예시와 반례

:::example[주사위 100개와 420개]
$n = 100$이면 (1)의 어림은 $0.832$이고, 실제 차의 최댓값은 약 $0.0117$입니다. $n = 420$이면 어림은 약 $0.406$, 실제 차의 최댓값은 약 $0.0057$입니다. 실제 값은 합의 확률을 모두 계산해 얻은 것입니다. 상수를 $\frac{13}{2}$ 대신 $8$로 쓰면 $n = 100$에서 어림이 $1$을 넘어 아무 말도 하지 않게 됩니다. 어림을 $0.1$ 이하로 하려면 $\sqrt{n} \ge 83.2$, 곧 $n \ge 6923$이어야 합니다.
:::

:::example[성공 확률이 조금씩 커지는 시행]
$p_i = \frac{i}{n + 1}$이면 $s^2 = \frac{n(n + 2)}{6(n + 1)}$이고, $n$이 크면 $\frac{n}{6}$에 가깝습니다. $n = 1000$이면 $s$는 약 $12.9$이고 (2)의 마지막 어림 $\frac{8}{s}$은 약 $0.62$, 가운데 어림은 약 $0.37$이며 실제 차의 최댓값은 약 $0.015$입니다. $n = 100$이면 가운데 어림도 약 $1.17$이어서 쓸모가 없지만, 실제 차의 최댓값은 약 $0.049$입니다.
:::

:::example[성공 확률이 1/n 인 시행의 실제 차]
(3)에서 $\bigl(1 - \frac1n\bigr)^n$은 $n = 10$일 때 약 $0.349$, $n = 1000$일 때 약 $0.368$입니다. 차의 최댓값은 $n = 10$, $100$, $1000$에서 모두 약 $0.236$입니다. (2)의 마지막 어림은 $s < 1$이므로 $8$보다 큰 수가 되어 이 사실과 어긋나지 않습니다.
:::

:::counterexample[셋째 적률이 없는 분포]
[[central-limit-theorem-examples|중심극한정리의 예]]의 (2)의 분포는 분산이 있지만 셋째 적률이 무한합니다. 이 분포를 따르는 항의 표준화한 합은 $\Phi$로 분포수렴하지만 베리–에센 정리의 가정을 만족하지 않습니다. 어림이 없다고 해서 수렴하지 않는 것은 아닙니다.
:::

## 확인 질문

:::check[(2)에서 어떤 pᵢ 가 0 이거나 1 이면 어떻게 되는가?]
$p_iq_i = 0$이므로 그 항은 $s$에도, 셋째 적률의 합에도 보태는 것이 없습니다. 확률 $1$로 상수인 항이기 때문입니다. 모든 $p_i$가 $0$이나 $1$이면 $s = 0$이어서 가정이 깨집니다.
:::

:::check[(3)에서 x = −3/4, y = −1/4 로 두면 차는 적어도 얼마인가?]
$\frac12\bigl(\Phi(-\frac14) - \Phi(-\frac34)\bigr)$이고 약 $0.087$입니다. $x$를 $-1$에, $y$를 $0$에 가깝게 잡으면 $\frac12(\Phi(0) - \Phi(-1))$, 곧 약 $0.171$에 얼마든지 가까운 아래 어림을 얻습니다.
:::
