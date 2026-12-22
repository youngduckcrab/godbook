---
title: 표본분산
title_en: The Sample Variance
aliases: [표본평균과 표본분산, 불편 표본분산, 표본표준편차, sample variance, unbiased sample variance]
kind: definition
field: probability
msc: ["62F10", "60F05"]
level: undergrad
summary: "확률변수 n 개의 표본분산은 표본평균과의 차의 제곱을 더해 n − 1 로 나눈 확률변수이고, n 이 2 이상일 때만 정한다. 쌍마다 상관없고 기댓값과 분산이 같으면 그 기댓값이 바로 그 분산이다. 같은 분포를 따르는 쌍마다 독립인 항에서는 분산만 있으면 표본분산이 분산으로 확률수렴한다. 표본분산은 0 일 수 있고, 분산이 양수이면 그 확률은 0 으로 간다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, limit-of-sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, continuous-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, covariance-and-correlation, variance-of-a-sum, weak-law-of-large-numbers, cumulative-distribution-function, convergence-in-probability, law-of-large-numbers-with-finite-mean]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.2절 Variance of Discrete Random Variables, 연습문제 10 (p.264), 17, 18 (p.265–266); 9.3절 Central Limit Theorem for Continuous Independent Trials, 소절 Sample Mean 과 Sample Variance (p.360)"
    checked: original
    note: "6.2절 연습문제 17 은 표본평균 x̄ 와 표본분산 s² 을 정하는데 나누는 수가 n 이고, 많은 통계학자가 1/n 대신 1/(n−1) 을 쓰며 그러면 기댓값이 σ² 과 같다고 덧붙인다. 이 항목은 1/(n−1) 꼴을 정의로 한다. 연습문제 18 은 (c)에서 n 으로 나눈 꼴의 기댓값이 (n−1)σ²/n 임을, (d)에서 n − 1 로 나눈 꼴의 기댓값이 σ² 임을 보이게 하고, 기댓값이 어림하려는 수와 같은 것을 'unbiased' 라 부른다. (2)가 (d)이다. 연습문제 18 의 힌트는 제곱을 참 평균 µ 를 중심으로 펴고, 이 항목은 0 을 중심으로 편 (1)의 (i)을 쓴다. 9.3절은 표본분산을 다시 1/n 꼴로 정하고, 큰 수의 법칙을 확률변수 (Xᵢ − µ̄)² 에 써서 n 이 크면 σ² 에 가깝다고 설명한다. 이 확률변수들은 모두 같은 µ̄ 를 담고 있다. (3)의 증명은 큰 수의 법칙을 Xᵢ² 과 Xᵢ 에 따로 쓴다. 6.2절 연습문제 10 은 확률변수에 상수를 더해도 표준편차가 그대로이고 c 를 곱하면 |c| 배가 됨을 보이게 하는데, 확인 질문 '모든 값에 같은 수를 더하면 표본분산은 어떻게 되는가?'가 표본분산에서 같은 것을 묻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값은 [[expectation|기댓값]]의 것, 분산이 있다는 것과 $\operatorname{Var}$는 [[variance|분산]]의 것, 쌍마다 상관없다는 것은 [[covariance-and-correlation|공분산과 상관계수]]의 것, 쌍마다 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 확률수렴과 그것을 말하는 확률공간의 열은 [[convergence-in-probability|확률수렴]]과 [[cumulative-distribution-function|누적분포함수]]의 것이다.

**표본평균과 표본분산.** $n$이 자연수이고 $X_1, \dots, X_n$이 이산 확률공간 $(\Omega, m)$ 위의 확률변수라 하자. 확률변수
$$
\overline{S} = \frac{1}{n}(X_1 + \cdots + X_n)
$$
을 $X_1, \dots, X_n$의 **표본평균**(sample mean)이라 한다. $n \ge 2$일 때 $\omega \in \Omega$에서의 값이
$$
V(\omega) = \frac{1}{n - 1}\sum_{i=1}^{n}\bigl(X_i(\omega) - \overline{S}(\omega)\bigr)^2
$$
인 확률변수 $V$를 $X_1, \dots, X_n$의 **표본분산**(sample variance)이라 한다. $n = 1$이면 $n - 1 = 0$이므로 표본분산을 정하지 않는다. 표본평균과 표본분산은 실수가 아니라 확률변수이다. 기댓값 $\mathbb{E}(X_i)$나 분산 $\operatorname{Var}(X_i)$는 하나의 실수이고 $\overline{S}$, $V$와 다른 것이다.

다음이 성립한다. (1)과 (2)에서는 $n \ge 2$이다.

1. (계산 공식과 값이 $0$인 경우)
   - (i) 모든 $\omega \in \Omega$에서
     $$
     \begin{aligned}
     &(n - 1)\,V(\omega) \\
     &\quad = \sum_{i=1}^{n} X_i(\omega)^2 - n\,\overline{S}(\omega)^2
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $\omega$에서 $V(\omega) \ge 0$이다. $V(\omega) = 0$인 것은 정확히 $X_1(\omega) = \cdots = X_n(\omega)$일 때이다.
   - (iii) 모든 $i$와 $\omega$에서 $X_i(\omega) \in \{0, 1\}$이면
     $$
     V = \frac{n}{n - 1}\,\overline{S}\,(1 - \overline{S})
     $$
     이다.
2. (기댓값은 분산) $X_1, \dots, X_n$의 분산이 있고 쌍마다 상관없으며(쌍마다 독립이면 그렇다), 실수 $\mu$, $v$가 있어 모든 $i$에서 $\mathbb{E}(X_i) = \mu$, $\operatorname{Var}(X_i) = v$이면 $V$의 기댓값이 있고 $\mathbb{E}(V) = v$이다.

(3)–(5)에서는 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)의 가정을 둔다. 곧 $(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$, $\sum_{t \in T} t^2\,\nu(t) < \infty$이며, 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 $X_{n,1}, \dots, X_{n,n}$은 쌍마다 독립이고 모두 $(T, \nu)$를 따른다. $\mu$와 $v$는 $(T, \nu)$를 따르는 확률변수의 기댓값과 분산이고 $\sigma = \sqrt{v}$이다. $\overline{S}_n$은 $X_{n,1}, \dots, X_{n,n}$의 표본평균이고, $2$ 이상인 $n$에서 $V_n$은 그 표본분산이다.

3. (표본분산의 큰 수의 법칙) $V_n$은 $v$로 확률수렴한다.
4. (제곱근과 표본표준편차) $d$가 $0$ 이상인 실수이고, 자연수 $n$마다 정해진 $0$ 이상인 확률변수 $D_n$이 $d$로 확률수렴하면 $\sqrt{D_n}$은 $\sqrt{d}$로 확률수렴한다. 특히 $\sqrt{V_n}$은 $\sigma$로 확률수렴한다.
5. (값이 $0$일 확률) $v > 0$이면 $n$번째 항이 $P_n(V_n = 0)$인 수열은 $0$으로 수렴한다. $v = 0$이면 $2$ 이상인 모든 $n$에서 $P_n(V_n = 0) = 1$이다.
:::

:::english
Discrete probability spaces, random variables, expected value, variance, pairwise uncorrelated and pairwise independent random variables, finite sums, and convergence in probability for sequences of probability spaces are those of the corresponding entries.

**Sample mean and sample variance.** Let $n$ be a natural number and let $X_1, \dots, X_n$ be random variables on a discrete probability space $(\Omega, m)$. The random variable
$$
\overline{S} = \frac{1}{n}(X_1 + \cdots + X_n)
$$
is called the **sample mean** of $X_1, \dots, X_n$. If $n \ge 2$, the random variable $V$ whose value at $\omega \in \Omega$ is
$$
V(\omega) = \frac{1}{n - 1}\sum_{i=1}^{n}\bigl(X_i(\omega) - \overline{S}(\omega)\bigr)^2
$$
is called the **sample variance** of $X_1, \dots, X_n$. If $n = 1$, then $n - 1 = 0$ and the sample variance is not defined. The sample mean and the sample variance are random variables, not real numbers. The expected value $\mathbb{E}(X_i)$ and the variance $\operatorname{Var}(X_i)$ are single real numbers and are different from $\overline{S}$ and $V$.

The following hold. In (1) and (2), $n \ge 2$.

1. (Computation, and the value $0$)
   - (i) For every $\omega \in \Omega$
     $$
     \begin{aligned}
     &(n - 1)\,V(\omega) \\
     &\quad = \sum_{i=1}^{n} X_i(\omega)^2 - n\,\overline{S}(\omega)^2.
     \end{aligned}
     $$
   - (ii) $V(\omega) \ge 0$ for every $\omega$, and $V(\omega) = 0$ exactly when $X_1(\omega) = \cdots = X_n(\omega)$.
   - (iii) If $X_i(\omega) \in \{0, 1\}$ for all $i$ and $\omega$, then
     $$
     V = \frac{n}{n - 1}\,\overline{S}\,(1 - \overline{S}).
     $$
2. (The expected value is the variance) If $X_1, \dots, X_n$ have variances and are pairwise uncorrelated (as they are when pairwise independent), and if there are real numbers $\mu$, $v$ with $\mathbb{E}(X_i) = \mu$ and $\operatorname{Var}(X_i) = v$ for all $i$, then $V$ has an expected value and $\mathbb{E}(V) = v$.

In (3)–(5) the assumptions of (3) of the weak law of large numbers are made: $(T, \nu)$ is a discrete probability space with $T \subseteq \mathbb{R}$ and $\sum_{t \in T} t^2\,\nu(t) < \infty$, and for every natural number $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ on $(\Omega_n, m_n)$ are pairwise independent and all follow $(T, \nu)$. The numbers $\mu$ and $v$ are the expected value and the variance of a random variable following $(T, \nu)$, and $\sigma = \sqrt{v}$. The sample mean of $X_{n,1}, \dots, X_{n,n}$ is $\overline{S}_n$, and for $n \ge 2$ their sample variance is $V_n$.

3. (Law of large numbers for the sample variance) $V_n$ converges in probability to $v$.
4. (Square roots, and the sample standard deviation) If $d \ge 0$ is a real number and nonnegative random variables $D_n$, given for every natural number $n$, converge in probability to $d$, then $\sqrt{D_n}$ converges in probability to $\sqrt{d}$. In particular $\sqrt{V_n}$ converges in probability to $\sigma$.
5. (Probability of the value $0$) If $v > 0$, the sequence with $n$th term $P_n(V_n = 0)$ converges to $0$. If $v = 0$, then $P_n(V_n = 0) = 1$ for every $n \ge 2$.
:::

## 직관

분포를 모르고 거기서 나온 값 $n$개만 보고 있다고 합시다. 기댓값 $\mu$를 어림하려면 값들의 평균을 냅니다. 분산은 "$\mu$에서 떨어진 정도의 제곱의 평균"이므로 값마다 $\mu$를 빼고 제곱해 평균을 내고 싶지만, $\mu$를 모릅니다. 그래서 $\mu$ 자리에 표본평균을 넣은 것이 표본분산입니다.

$n$이 아니라 $n - 1$로 나누는 까닭은 (2)에 있습니다. 표본평균은 바로 그 값들로 만든 것이라, 차의 제곱의 합은 $\mu$를 뺄 때보다 표본평균을 뺄 때 더 커지는 일이 없습니다. 줄어든 양은 $n(\overline{S} - \mu)^2$이고 그 기댓값이 정확히 $v$ 하나만큼이어서, 제곱의 합의 기댓값은 $nv$가 아니라 $(n - 1)v$입니다. $n$이 커지면 $n/(n - 1)$은 $1$로 가므로 어느 쪽으로 나누든 (3)의 극한은 같습니다.

(5)는 표본분산으로 나누려 할 때 살펴야 할 곳을 가리킵니다. 분산이 양수여도 값 $n$개가 우연히 모두 같을 수 있고, 그때 표본분산은 $0$입니다. 그럴 확률이 $0$으로 간다는 것이지, $n$ 하나에서 $0$이라는 말은 아닙니다.

## 성질의 증명

:::proof
**1의 증명.** $\omega$를 하나 정하고 $x_i = X_i(\omega)$, $s = \overline{S}(\omega)$로 쓰면 $\sum_{i=1}^{n} x_i = ns$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]에 의해
$$
\begin{aligned}
\sum_{i=1}^{n}(x_i - s)^2 &= \sum_{i=1}^{n} x_i^2 \\
&\quad - 2s \cdot ns + ns^2 \\
&= \sum_{i=1}^{n} x_i^2 - ns^2
\end{aligned}
$$
이다. 이것이 (i)이다. $n - 1 > 0$이고 제곱은 $0$ 이상이므로 $V(\omega) \ge 0$이다. $V(\omega) = 0$이면 $0$ 이상인 수의 유한 합이 $0$이므로 모든 $i$에서 $(x_i - s)^2 = 0$, 곧 $x_i = s$이다. 거꾸로 $x_1 = \cdots = x_n$이면 그 값은 $s$와 같고 $V(\omega) = 0$이다. 이것이 (ii)이다. 모든 $x_i$가 $0$이나 $1$이면 $x_i^2 = x_i$이므로 (i)의 오른쪽은 $ns - ns^2 = ns(1 - s)$이다. 이것이 (iii)이다.

**2의 증명.** [[variance|분산]]의 (2)에 의해 $\mathbb{E}(X_i^2) = v + \mu^2$이다. [[variance-of-a-sum|합의 분산]]의 (4)와 그 (iii)에 의해 $\overline{S}$의 분산이 있고 $\mathbb{E}(\overline{S}) = \mu$, $\operatorname{Var}(\overline{S}) = v/n$이므로 $\mathbb{E}(\overline{S}^2) = v/n + \mu^2$이다. (1)의 (i)과 [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)에 의해 $V$의 기댓값이 있고
$$
\begin{aligned}
&(n - 1)\,\mathbb{E}(V) \\
&\quad = n(v + \mu^2) - n\Bigl(\frac{v}{n} + \mu^2\Bigr) \\
&\quad = (n - 1)\,v
\end{aligned}
$$
이다. $n - 1$로 나누면 된다. 분산이 있고 쌍마다 독립이면 쌍마다 상관없다는 것은 [[covariance-and-correlation|공분산과 상관계수]]의 (4)이다.

**3의 증명.** $A_n = \tfrac1n(X_{n,1}^2 + \cdots + X_{n,n}^2)$으로 둔다. 먼저 $A_n$이 $v + \mu^2$으로 확률수렴함을 보인다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)와 (6)에 의해 모든 $X_{n,i}^2$은 $X_{1,1}^2$과 같은 분포를 갖는다. $T' = X_{1,1}^2(\Omega_1)$로, $\nu'$을 $X_{1,1}^2$의 분포로 두면 같은 항목의 (2)에 의해 $(T', \nu')$은 이산 확률공간이고, (5)의 (i)에 의해 모든 $X_{n,i}^2$은 $(T', \nu')$을 따른다. $T'$의 원소는 $0$ 이상이고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (3)과 분산의 (2)에 의해
$$
\begin{aligned}
\sum_{s \in T'} |s|\,\nu'(s) &= \mathbb{E}_1(X_{1,1}^2) \\
&= v + \mu^2 < \infty
\end{aligned}
$$
이다. [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 $X_{n,1}^2, \dots, X_{n,n}^2$은 쌍마다 독립이다. 따라서 [[law-of-large-numbers-with-finite-mean|기댓값만 있을 때의 큰 수의 법칙]]의 (3)을 $(T', \nu')$과 $X_{n,i}^2$에 쓸 수 있고, $A_n$은 $v + \mu^2$으로 확률수렴한다. $X_{1,1}^2$의 분산이 있는지는 묻지 않아도 된다.

[[convergence-in-probability|확률수렴]]의 (6)에 의해 $\overline{S}_n$은 $\mu$로, (5)에 의해 $\overline{S}_n^2$은 $\mu^2$으로, (3)에 의해 $A_n - \overline{S}_n^2$은 $v$로 확률수렴한다. (1)의 (i)에 의해 $2$ 이상인 $n$에서
$$
V_n = \frac{n}{n - 1}\,(A_n - \overline{S}_n^2)
$$
이다. $n/(n - 1) = 1 + 1/(n - 1)$은 [[basic-limits|기본적인 극한]]의 (2)에 의해 $1$로 수렴하므로, 값이 이 수인 상수 확률변수는 확률수렴의 (1)의 (iv)에 의해 $1$로 확률수렴한다. 확률수렴의 (5)에 의해 $V_n$은 $v$로 확률수렴한다.

**4의 증명.** $E = \{x \in \mathbb{R} : 0 \le x\}$로 두고 $x \in E$에서의 값이 $\sqrt{x}$인 함수를 $g : E \to \mathbb{R}$라 하자. $g$는 $d$에서 연속이다. $d > 0$이면 모든 $x \in E$에서
$$
\begin{aligned}
|\sqrt{x} - \sqrt{d}| &= \frac{|x - d|}{\sqrt{x} + \sqrt{d}} \\
&\le \frac{|x - d|}{\sqrt{d}}
\end{aligned}
$$
이므로 양의 실수 $\varepsilon$에 대하여 $\delta = \varepsilon\sqrt{d}$로 두면 된다. $d = 0$이면 $\delta = \varepsilon^2$으로 두면 된다([[square-root-exists|제곱근의 존재]]의 (2)). $D_n$의 값은 모두 $E$에 드므로 확률수렴의 (4)에 의해 $\sqrt{D_n} = g(D_n)$은 $\sqrt{d}$로 확률수렴한다. (1)의 (ii)에 의해 $V_n$은 $0$ 이상이므로 (3)과 함께 이것을 $D_n = V_n$, $d = v$에 쓴다.

**5의 증명.** $v > 0$이면 $V_n(\omega) = 0$인 $\omega$에서 $|V_n(\omega) - v| = v \ge v$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 $0 \le P_n(V_n = 0) \le P_n(|V_n - v| \ge v)$이고, (3)에 의해 오른쪽의 수열은 $0$으로 수렴한다. [[squeeze-lemma|조임 정리]]를 쓴다. $v = 0$이면 (2)에 의해 $\mathbb{E}_n(V_n) = 0$이고 $V_n$은 $0$ 이상이므로 [[expectation|기댓값]]의 (1)의 (ii)에 의해 $P_n(V_n > 0) = 0$이다. 곧 $P_n(V_n = 0) = 1$이다.
:::

## 예시와 반례

:::example[값 네 개로 셈하기]
어떤 결과 $\omega$에서 네 확률변수의 값이 $2, 4, 4, 6$이라 합시다. 표본평균의 값은 $4$이고 표본분산의 값은 $\tfrac13(4 + 0 + 0 + 4) = \tfrac83$입니다. (1)의 (i)로 셈하면 $4 + 16 + 16 + 36 - 4 \cdot 16 = 8$이고 $3$으로 나누어 같은 값입니다. 다른 결과에서는 다른 값이 나옵니다.
:::

:::example[공정한 동전 두 번]
서로 독립인 $X_1$, $X_2$가 값 $0$, $1$을 확률 $1/2$씩 갖는다고 합시다. 분산은 $1/4$입니다. 두 값이 같으면 $V = 0$, 다르면 $\overline{S} = 1/2$이고 (1)의 (iii)에 의해 $V = 2 \cdot \tfrac14 = \tfrac12$입니다. 각각의 확률이 $1/2$이므로 $\mathbb{E}(V) = 1/4$이고, (2)와 맞습니다. $V$가 $1/4$이라는 값을 갖는 결과는 하나도 없습니다.
:::

:::counterexample[n 으로 나눈 꼴의 기댓값]
같은 동전 두 번에서 $n - 1 = 1$ 대신 $n = 2$로 나누면 그 확률변수의 기댓값은 $1/8$로, 분산 $1/4$의 절반입니다. 일반으로 (2)의 가정에서 $n$으로 나눈 꼴의 기댓값은 $\tfrac{n-1}{n}v$이고, $v > 0$이면 $v$보다 작습니다.
:::

:::counterexample[표본표준편차의 기댓값]
$V$의 기댓값이 $v$라고 해서 $\sqrt{V}$의 기댓값이 $\sqrt{v}$인 것은 아닙니다. 동전 두 번에서 $\mathbb{E}(\sqrt{V}) = \tfrac12\sqrt{1/2} = \tfrac{\sqrt2}{4}$는 약 $0.354$이고 $\sqrt{v} = 1/2$입니다. (4)는 $n$이 커질 때의 확률수렴만 말합니다.
:::

## 확인 질문

:::check[(3)의 증명에서 약한 큰 수의 법칙을 X² 에 바로 쓰지 않은 까닭은?]
약한 큰 수의 법칙의 (3)을 $X_{n,i}^2$에 쓰려면 $X_{n,i}^2$의 분산, 곧 $X_{n,i}$의 넷째 적률이 있어야 합니다. 이 항목은 $X_{n,i}$의 분산만 가정하므로 $X_{n,i}^2$에 대해서는 기댓값이 있다는 것만 압니다.
:::

:::check[모든 값에 같은 수를 더하면 표본분산은 어떻게 되는가?]
바뀌지 않습니다. 모든 $X_i$에 실수 $a$를 더하면 $\overline{S}$도 $a$만큼 커지고 차 $X_i - \overline{S}$는 그대로입니다. 모든 값에 $a$를 곱하면 표본분산은 $a^2$배가 됩니다.
:::

:::check[표본분산이 0 이면 분산도 0 인가?]
아닙니다. 공정한 동전 두 번에서 분산은 $1/4$이지만 표본분산이 $0$일 확률은 $1/2$입니다.
:::
