---
title: 베르누이 시행의 큰 수의 법칙
title_en: Law of Large Numbers for Bernoulli Trials
aliases: [베르누이의 큰 수의 법칙, 성공의 비율의 큰 수의 법칙, Bernoulli's law of large numbers, law of large numbers for Bernoulli trials]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: 성공 확률이 p 인 n 번의 베르누이 시행에서 성공 횟수는 좌표 함수의 합이고, 성공의 비율이 p 에서 ε 이상 벗어날 확률은 pq/(nε²) 이하이며 p 가 무엇이든 1/(4nε²) 이하이다. 따라서 그 확률은 n 이 커지면 0 으로 수렴하고, p 를 몰라도 1/(4ε²δ) 번 이상 시행하면 δ 이하이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, squeeze-lemma, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, binomial-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, covariance-and-correlation, variances-of-standard-distributions, variance-examples, chebyshev-inequality, weak-law-of-large-numbers]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 8.1절 Law of Large Numbers for Discrete Random Variables, 소절 Law of Averages 의 베르누이 시행 문단 (p.308), 소절 Coin Tossing 과 Figure 8.1 (p.308–309), Example 8.3 (p.310), 소절 Historical Remarks (p.310–312), 연습문제 6, 7 (p.312), 8 (p.313)
    checked: original
    note: "출처 p.308 은 성공 확률이 p 인 베르누이 시행에서 Xj 를 j번째가 성공이면 1, 실패이면 0 으로 두고 Sn = X1 + ⋯ + Xn 을 n 번 가운데 성공 횟수라 한 뒤, Theorem 8.2 를 써서 모든 ε > 0 에서 P(|Sn/n − p| < ε) → 1 이라고 적는다. 이 항목의 (1)은 곱 확률공간에서 원소의 개수로 정의한 성공 횟수 k 가 그 좌표 함수의 합 Z1 + ⋯ + Zn 과 같다는 것으로, 출처가 Sn 을 성공 횟수라 부르는 것을 이 사이트의 정의로 확인한 것이다. (2)의 첫 부등식은 출처 8.1절 연습문제 6(p.312), 둘째 부등식과 'p 가 무엇이든' 이라는 것은 연습문제 7(p.312: p(1 − p) 의 최댓값을 구해 P(|Sn/n − p| ≥ ε) ≤ 1/(4nε²) 이 모든 p 에서 성립함을 보이라)이다. 출처 Example 8.3(p.310)은 p = .3 에서 같은 어림 .21/(nε²) 을 n = 100, 1000 에 넣어 실제 확률과 견준다. 출처 p.310–312 의 Historical Remarks 는 큰 수의 법칙을 야코프 베르누이(James Bernoulli)가 Ars Conjectandi(1713)에서 처음 증명했다고 적고, 베르누이가 모르는 p 를 실험을 되풀이해 사건이 일어난 비율로 어림하면서 n 을 충분히 크게 잡으면 원하는 정확도와 신뢰도를 얻을 수 있음을 보였다고 적는다(p.311). (4)는 그런 n 을 체비쇼프 부등식으로 구하는 꼴이다. 반례 '성공의 비율이 정확히 p 가 될 확률'은 출처 8.1절 연습문제 8(p.313)이 공평한 동전을 많이 던질 때 앞면의 수가 n/2 에서 100 넘게 벗어나지 않을 확률이 .99 를 넘는다고 큰 수의 법칙이 보장하는지 묻는 것과 같이, 비율과 개수의 차이를 짚는 물음이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 정확한 이항 확률 셋, 충분한 시행 횟수 2000·720·234 재계산, Historical Remarks 인용 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
곱 확률공간, 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간, 성공 횟수 $k$, $i$번째 시행의 성공 $S_i$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이고, 성공의 비율 $\overline{k} = \tfrac{1}{n} k$는 [[variance-examples|분산의 예]]의 (3)의 것이다. 확률변수, 지시확률변수 $\chi_E$, 베르누이 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]와 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 서로 독립과 좌표 함수는 [[independent-random-variables|독립인 확률변수]]의 것이며, 확률변수의 합 $Z_1 + \cdots + Z_n$은 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. $\{|Y - c| \ge \varepsilon\}$, $\{|Y - c| < \varepsilon\}$과 그 확률은 [[chebyshev-inequality|체비쇼프 부등식]]의 것이고, 수열, 수렴과 $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이다.

$p$는 $0 \le p \le 1$인 실수이고 $q = 1 - p$이며, $\varepsilon$은 양의 실수이다. 자연수 $n$에 대하여 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간을 $(\Omega, m)$, 그 확률을 $P$라 하고, $1 \le i \le n$인 $i$마다 $\omega$에서의 값이 $\omega(i)$인 함수를 $Z_i : \Omega \to \mathbb{R}$로 쓴다.

1. (성공 횟수는 좌표 함수의 합) $Z_1, \dots, Z_n$은 확률변수이고 모든 $i$에서 $Z_i = \chi_{S_i}$이다. $Z_1, \dots, Z_n$은 서로 독립이고 모두 성공 확률이 $p$인 베르누이 분포를 따르며,
   $$
   \begin{gathered}
   k = Z_1 + \cdots + Z_n, \\
   \overline{k} = \tfrac{1}{n}(Z_1 + \cdots + Z_n)
   \end{gathered}
   $$
   이다.
2. ($n$ 하나에서의 어림)
   $$
   \begin{aligned}
   P(|\overline{k} - p| \ge \varepsilon) &\le \frac{pq}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}, \\
   P(|\overline{k} - p| < \varepsilon) &\ge 1 - \frac{1}{4n\varepsilon^2}
   \end{aligned}
   $$
   이다.
3. (베르누이 시행의 큰 수의 법칙) 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간의 확률을 $P_n$, 그 위의 성공의 비율을 $\overline{k}_n$으로 쓰면
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(|\overline{k}_n - p| \ge \varepsilon) &= 0, \\
   \lim_{n \to \infty} P_n(|\overline{k}_n - p| < \varepsilon) &= 1
   \end{aligned}
   $$
   이다. 두 수열은 [[sequence]]의 (1)로 정한 것이다.
4. ($p$를 모를 때의 시행 횟수) $\delta$가 양의 실수이고 $n \ge \dfrac{1}{4\varepsilon^2\delta}$이면, $0 \le p \le 1$인 모든 $p$에서 $P(|\overline{k} - p| \ge \varepsilon) \le \delta$이다.
:::

:::english
Product probability spaces, the probability space of $n$ Bernoulli trials with success probability $p$, the number of successes $k$, and the success $S_i$ on the $i$th trial are as in the entry on product probability spaces and Bernoulli trials, and the proportion of successes $\overline{k} = \tfrac{1}{n} k$ is as in (3) of the entry on examples of variance. Random variables, indicator random variables $\chi_E$, and following a Bernoulli distribution are as in the entries on random variables and their distributions and on Bernoulli and binomial distributions; mutual independence and coordinate functions are as in the entry on independent random variables; and the sum $Z_1 + \cdots + Z_n$ of random variables is as in the entry on linearity of expectation. $\{|Y - c| \ge \varepsilon\}$, $\{|Y - c| < \varepsilon\}$ and their probabilities are as in the entry on Chebyshev's inequality, and sequences, convergence, and $\lim_{n \to \infty}$ are as in the entries on sequences, limits of sequences, and uniqueness of limits.

Let $p$ be a real number with $0 \le p \le 1$, $q = 1 - p$, and $\varepsilon$ a positive real number. For a natural number $n$, let $(\Omega, m)$ be the probability space of $n$ Bernoulli trials with success probability $p$ and $P$ its probability, and for each $1 \le i \le n$ write $Z_i : \Omega \to \mathbb{R}$ for the function whose value at $\omega$ is $\omega(i)$.

1. (The number of successes is the sum of the coordinate functions) $Z_1, \dots, Z_n$ are random variables and $Z_i = \chi_{S_i}$ for all $i$. They are mutually independent, all follow the Bernoulli distribution with success probability $p$, and
   $$
   \begin{gathered}
   k = Z_1 + \cdots + Z_n, \\
   \overline{k} = \tfrac{1}{n}(Z_1 + \cdots + Z_n)
   \end{gathered}.
   $$
2. (Estimate for a single $n$)
   $$
   \begin{aligned}
   P(|\overline{k} - p| \ge \varepsilon) &\le \frac{pq}{n\varepsilon^2} \le \frac{1}{4n\varepsilon^2}, \\
   P(|\overline{k} - p| < \varepsilon) &\ge 1 - \frac{1}{4n\varepsilon^2}.
   \end{aligned}
   $$
3. (Law of large numbers for Bernoulli trials) For each natural number $n$, let $P_n$ be the probability of the space of $n$ Bernoulli trials with success probability $p$ and $\overline{k}_n$ the proportion of successes on it. Then
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(|\overline{k}_n - p| \ge \varepsilon) &= 0, \\
   \lim_{n \to \infty} P_n(|\overline{k}_n - p| < \varepsilon) &= 1.
   \end{aligned}
   $$
   The two sequences are defined by (1) of the entry on sequences.
4. (Number of trials when $p$ is unknown) If $\delta$ is a positive real number and $n \ge \dfrac{1}{4\varepsilon^2\delta}$, then $P(|\overline{k} - p| \ge \varepsilon) \le \delta$ for every $p$ with $0 \le p \le 1$.
:::

## 직관

동전을 많이 던지면 앞면의 비율이 앞면의 확률 가까이에 온다는, 확률을 "오래 되풀이할 때의 비율"로 읽는 생각을 수학의 정리로 옮긴 것입니다. (1)에 의해 성공 횟수는 서로 독립이고 같은 베르누이 분포를 따르는 좌표 함수들의 합이므로, 이 정리는 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에서 값이 $0$과 $1$인 경우와 같습니다. 증명은 그쪽을 거치지 않고, 이미 구한 성공의 비율의 분산 $pq/n$에 [[chebyshev-inequality|체비쇼프 부등식]]을 바로 씁니다.

(2)의 둘째 부등식은 $pq = p(1 - p)$가 $p = 1/2$에서 가장 커서 $1/4$ 이하라는 데서 옵니다. 그래서 $p$를 모르고 $\overline{k}$로 $p$를 어림하려 할 때도, 몇 번 시행하면 어림이 $\varepsilon$ 안에 들 확률이 충분히 큰지를 미리 정할 수 있습니다((4)). $p$가 $0$이나 $1$이면 $pq = 0$이어서 $\overline{k}$는 확률 $1$로 $p$이고, 어림도 $0$입니다.

이 정리가 말하는 것은 비율 $\overline{k}$가 $p$ 가까이 올 확률이고, 비율이 $p$와 같아지거나 성공 횟수 $k$가 $np$ 가까이 온다는 것이 아닙니다. 아래 반례가 그 차이를 보입니다.

## 증명

:::idea
성공 횟수는 정의에서 $\omega$의 항 가운데 $1$인 것의 개수이고, 이것은 항들의 합이다. 성공의 비율의 기댓값 $p$와 분산 $pq/n \le 1/(4n)$에 체비쇼프 부등식을 쓰고, 극한은 조임 정리로 얻는다.
:::

:::hint
$\omega(i)$는 $0$이나 $1$이므로 $\omega(i) = \chi_{S_i}(\omega)$입니다. (4)는 (2)의 $1/(4n\varepsilon^2)$이 $\delta$ 이하가 되는 $n$을 찾는 계산입니다.
:::

:::proof
[[chebyshev-inequality|체비쇼프 부등식]]의 번호를 "체비쇼프의 (1)"처럼, [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (4)"처럼 쓴다. 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)와 뺄셈·나눗셈의 정의를 쓴다. $0 < \varepsilon$이므로 [[power-of-a-real-number]]의 (6)의 (i)에 의해 $0 < \varepsilon^2$이고, 순서의 (6)의 (i)에 의해 $0 < (\varepsilon^2)^{-1}$이다.

**(1)의 증명.** 베르누이 시행의 확률공간에서 $\Omega$의 원소는 $\{1, \dots, n\}$에서 $\{0, 1\}$로의 함수이므로 $Z_i(\omega) = \omega(i) \in \{0, 1\} \subseteq \mathbb{R}$이고, $Z_i$는 확률변수이다. $S_i = \{\omega \in \Omega : \omega(i) = 1\}$이므로 $\omega \in S_i$이면 $Z_i(\omega) = 1 = \chi_{S_i}(\omega)$이고, $\omega \notin S_i$이면 $\omega(i) = 0$이어서 $Z_i(\omega) = 0 = \chi_{S_i}(\omega)$이다. 따라서 $Z_i = \chi_{S_i}$이다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (iii)에 의해 $P(S_i) = p$이고 사건의 열 $S_1, \dots, S_n$은 서로 독립이므로, [[independent-random-variables|독립인 확률변수]]의 (7)에 의해 $\chi_{S_1}, \dots, \chi_{S_n}$은 서로 독립이고, [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 각 $\chi_{S_i}$는 성공 확률이 $P(S_i) = p$인 베르누이 분포를 따른다. 베르누이 분포와 이항분포의 (2)의 (i)에 의해 모든 $\omega$에서
$$
k(\omega) = \sum_{i=1}^{n} \omega(i) = \sum_{i=1}^{n} Z_i(\omega)
$$
이고, 오른쪽은 [[linearity-of-expectation|기댓값의 선형성]]의 정의에 의해 $(Z_1 + \cdots + Z_n)(\omega)$이다. 두 함수는 모든 $\omega$에서 값이 같으므로 $k = Z_1 + \cdots + Z_n$이고, 따라서 $\overline{k} = \tfrac{1}{n}(Z_1 + \cdots + Z_n)$이다.

**(2)의 증명.** [[variance-examples|분산의 예]]의 (3)에 의해 $\overline{k}$의 분산이 있고 $\mathbb{E}(\overline{k}) = p$, $\operatorname{Var}(\overline{k}) = pq/n \le 1/(4n)$이다. 체비쇼프의 (1)을 $\overline{k}$와 $\mu = p$에 쓰면
$$
\begin{aligned}
P(|\overline{k} - p| \ge \varepsilon) &\le \frac{\operatorname{Var}(\overline{k})}{\varepsilon^2} \\
&= \frac{pq/n}{\varepsilon^2} = \frac{pq}{n\varepsilon^2}
\end{aligned}
$$
이다. $pq/n \le 1/(4n)$의 양변에 $0 < (\varepsilon^2)^{-1}$을 곱하면 순서의 (4)의 (iii)에 의해 $pq/(n\varepsilon^2) \le 1/(4n\varepsilon^2)$이다. 체비쇼프의 (1)에 의해 $P(|\overline{k} - p| < \varepsilon) = 1 - P(|\overline{k} - p| \ge \varepsilon)$이고, 앞의 부등식에 순서의 (3)의 (iii)과 (2)의 (i)을 쓰면 이것은 $1 - 1/(4n\varepsilon^2)$ 이상이다.

**(3)의 증명.** $a_n = P_n(|\overline{k}_n - p| \ge \varepsilon)$, $c = (4\varepsilon^2)^{-1}$로 둔다. $a_n$은 확률이므로 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le a_n$이고, (2)에 의해 모든 자연수 $n$에서 $0 \le a_n \le 1/(4n\varepsilon^2) = c\,n^{-1}$이다. [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $n$번째 항이 $c\,n^{-1}$인 수열은 $c \cdot 0 = 0$으로 수렴하고, 모든 항이 $0$인 수열은 기본적인 극한의 (1)에 의해 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(a_n)$은 $0$으로 수렴한다. 체비쇼프의 (1)에 의해 $P_n(|\overline{k}_n - p| < \varepsilon) = 1 + (-1)\,a_n$이므로, 합과 곱의 극한의 (5)를 두 번 쓰면 이 수열은 $1 + (-1) \cdot 0 = 1$로 수렴한다.

**(4)의 증명.** $d = 4\varepsilon^2\delta$로 두면 $0 < 4$, $0 < \varepsilon^2$, $0 < \delta$이므로 순서의 (4)의 (i)을 두 번 쓰면 $0 < d$이다. 가정 $d^{-1} \le n$의 양변에 $d$를 곱하면 순서의 (4)의 (iii)에 의해 $1 \le dn = (4n\varepsilon^2)\,\delta$이다. $0 < 4n\varepsilon^2$이므로 순서의 (6)의 (i)에 의해 $0 < (4n\varepsilon^2)^{-1}$이고, 양변에 이것을 곱하면 순서의 (4)의 (iii)에 의해 $1/(4n\varepsilon^2) \le \delta$이다. (2)에 의해 모든 $p$에서 $P(|\overline{k} - p| \ge \varepsilon) \le 1/(4n\varepsilon^2) \le \delta$이다(순서의 (1)의 (v)).
:::

## 예시와 반례

:::example[공평한 동전 네 번]
$p = 1/2$, $n = 4$, $\varepsilon = 1/2$이라 합시다. $|\overline{k} - \tfrac{1}{2}| \ge \tfrac{1}{2}$인 것은 정확히 $|k - 2| \ge 2$, 곧 $k = 0$이거나 $k = 4$일 때입니다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (ii)에 의해 모든 결과의 확률이 $(1/2)^4 = 1/16$이고 그런 결과는 모두 $0$인 열과 모두 $1$인 열 둘뿐이므로, 확률은 $2/16 = 1/8$입니다. (2)의 어림은 $\dfrac{1/4}{4 \cdot 1/4} = \dfrac{1}{4}$입니다.
:::

:::counterexample[성공의 비율이 정확히 p 가 될 확률]
(3)은 $\overline{k}_n$이 $p$ 가까이 올 확률이 $1$로 간다는 것이지, $\overline{k}_n = p$일 확률이 $1$로 간다는 것이 아닙니다. $p = 1/2$이고 $n$이 홀수이면, $k(\omega)$는 정수이고 $n/2$는 정수가 아니므로 $\overline{k}_n(\omega) = 1/2$인 결과가 없어 $P_n(\overline{k}_n = \tfrac{1}{2}) = 0$입니다. 그래서 $n$번째 항이 $P_n(\overline{k}_n = \tfrac{1}{2})$인 수열은 홀수 번째 항이 모두 $0$이어서 $1$로 수렴하지 않습니다. (3)은 성공 횟수 $k$가 $np$ 가까이 온다는 것도 말하지 않습니다. 비율의 차이 $|\overline{k} - p|$가 $\varepsilon$보다 작다는 것은 $|k - np| < n\varepsilon$이라는 것이고, $n\varepsilon$은 $n$과 함께 커지기 때문입니다.
:::

## 확인 질문

:::check[성공 확률이 $1/3$인 베르누이 시행을 $50$번 할 때, 성공의 비율이 $1/3$에서 $1/10$ 이상 벗어날 확률에 대한 (2)의 두 어림은?]
$pq = \tfrac{1}{3} \cdot \tfrac{2}{3} = \tfrac{2}{9}$이고 $n\varepsilon^2 = 50 \cdot \tfrac{1}{100} = \tfrac{1}{2}$이므로 첫 어림은 $\tfrac{2}{9} \cdot 2 = \tfrac{4}{9}$이고, 둘째 어림은 $\tfrac{1}{4} \cdot 2 = \tfrac{1}{2}$입니다.
:::

:::check[$p$를 모르는 동전의 앞면의 비율이 $p$에서 $1/100$ 이상 벗어날 확률을 (4)로 $1/100$ 이하라고 보장하려면 몇 번 던지면 되는가?]
$\varepsilon = \delta = 1/100$이므로 $n \ge \dfrac{1}{4 \cdot \frac{1}{10000} \cdot \frac{1}{100}} = 250000$이면 됩니다. (4)의 조건이 이것이고, $n < 250000$이면 (2)의 둘째 어림 $1/(4n\varepsilon^2) = 2500/n$이 $1/100$보다 큽니다.
:::
