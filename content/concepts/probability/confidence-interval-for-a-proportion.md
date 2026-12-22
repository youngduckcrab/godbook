---
title: 비율의 근사 신뢰구간
title_en: Asymptotic Confidence Intervals for a Proportion
aliases: [성공 확률의 신뢰구간, 비율의 신뢰구간, 여론조사의 신뢰구간, confidence interval for a proportion, Wald interval]
kind: corollary
field: probability
msc: ["62F25", "60F05"]
level: undergrad
summary: "성공 확률이 p 인 독립 시행에서 성공의 비율을 가운데 두고 그 비율만으로 폭을 정한 구간은, 0 < p < 1 인 p 를 고정하면 p 를 포함할 확률이 1 − α 로 수렴한다. 이 수렴은 p 에 대해 고르지 않다. n 이 무엇이든 p 를 충분히 작게 잡으면 포함할 확률은 0 에 가깝고, n = 100, p = 0.05 에서도 목표가 0.95 인 구간이 p 를 포함할 확률은 0.9 보다 작다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sequence, bernoulli-inequality, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, binomial-coefficient, expectation, variance, expectations-of-standard-distributions, variances-of-standard-distributions, cumulative-distribution-function, convergence-in-probability, central-limit-theorem, sample-variance, studentized-central-limit-theorem, upper-normal-quantile, asymptotic-confidence-interval]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1절 Law of Large Numbers for Discrete Random Variables, 소절 Historical Remarks (p.310–311); 9.1절 Central Limit Theorem for Bernoulli Trials, 소절 Applications to Statistics 의 Example 9.4 와 Figure 9.5, 9.6 (p.333–336), 연습문제 11 (p.339)"
    checked: original
    note: "Example 9.4 는 여론조사에서 p̄ = Sₙ/n 과 q̄ = 1 − p̄ 로 구간 (p̄ − 2√(p̄q̄)/√n, p̄ + 2√(p̄q̄)/√n) 을 만들고 'the 95 percent confidence interval' 이라 부른다. (1)은 2 대신 z_{α/2} 를 쓰고 닫힌구간으로 한 것의 극한이다. 출처는 확률을 ≈ .954 로 적고, Figure 9.5 의 모의실험은 p = .54, n = 1200 에서 p̄ 이 p 의 3% 안에 든 것이 표본 10,000개 가운데 9648개였다고 적는다. 같은 n, p 에서 이항분포로 셈한 확률은 약 .9655 이다. 연습문제 11 은 p = .3 인 베르누이 시행 10,000번으로 95% 신뢰구간을 만드는 일을 100번 되풀이해 .3 이 든 횟수를 세게 한다. 예시 'n 과 p 에 따른 실제 확률'이 p = 0.3 의 다른 n 에서 같은 것을 확률로 셈한다. Example 9.4 가 전체 인구에 비해 표본이 작으면 초기하분포를 이항분포로 어림한다고 한 단계는 이 항목에 없고, 처음부터 독립 시행을 가정한다. 8.1절의 Historical Remarks 는 베르누이가 모르는 확률 p 를 시행을 되풀이해 얻은 비율 p̄ 로 어림하는 문제를 다루었다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것, 베르누이 분포는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것, $z_{\alpha/2}$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 것이다.

$0 \le p \le 1$이고 $q = 1 - p$라 하자. 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 이들은 서로 독립이며 모두 성공 확률이 $p$인 베르누이 분포를 따르고 값은 모두 $0$이나 $1$이라 하자. $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$은 성공의 비율이고 그 값은 $0$ 이상 $1$ 이하이다. $0 < \alpha < 1$, $z = z_{\alpha/2}$로 두고, $\omega \in \Omega_n$에서
$$
\begin{aligned}
&\operatorname{CP}_n(\omega) = \Bigl\{x \in \mathbb{R} : |x - \overline{S}_n(\omega)| \\
&\quad \le z\sqrt{\overline{S}_n(\omega)\bigl(1 - \overline{S}_n(\omega)\bigr)/n}\Bigr\}
\end{aligned}
$$
로 둔다. $\overline{S}_n(\omega)$가 $0$도 $1$도 아니면 닫힌구간이고, $0$이나 $1$이면 그 수 하나만 갖는 집합이다. $\operatorname{CP}_n$은 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다. $p$는 고정된 실수이고 $\omega$에 따라 달라지는 것은 $\operatorname{CP}_n(\omega)$이며, $P_n(p \in \operatorname{CP}_n)$은 사건 $\{\omega \in \Omega_n : p \in \operatorname{CP}_n(\omega)\}$의 확률이다.

다음이 성립한다.

1. (포함할 확률의 극한) $0 < p < 1$이면 $n$번째 항이 $P_n(p \in \operatorname{CP}_n)$인 수열은 $1 - \alpha$로 수렴한다. 정의의 $\le$를 $<$로 바꾸어도 같다.
2. (양 끝) $p = 0$이거나 $p = 1$이면 모든 자연수 $n$에서 $P_n(p \in \operatorname{CP}_n) = 1$이다.
3. ($p$에 대해 고르지 않다) $0 < p < 1$이면 모든 자연수 $n$에서
   $$
   P_n(p \in \operatorname{CP}_n) \le 1 - q^n \le np
   $$
   이다. 따라서 $n$이 어떤 자연수이든, 모든 양의 실수 $\varepsilon$에 대하여 $0 < p < 1$이고 이 확률이 $\varepsilon$ 이하인 $p$가 있다. 곧 $\varepsilon < 1 - \alpha$이면, $0 < p < 1$인 모든 $p$에서 $|P_n(p \in \operatorname{CP}_n) - (1 - \alpha)| \le \varepsilon$이 되게 하는 $n$은 하나도 없다.
4. ($n = 100$, $p = 1/20$) $n = 100$, $p = 1/20$, $\alpha = 1/20$이면
   $$
   P_{100}(p \in \operatorname{CP}_{100}) < \frac{9}{10}
   $$
   이다. $1 - \alpha = 19/20$이다.
:::

:::english
The phrase "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $P_n$, mutual independence, the Bernoulli distribution, and the quantile $z_{\alpha/2}$ are those of the corresponding entries.

Let $0 \le p \le 1$ and $q = 1 - p$. For every natural number $n$ let random variables $X_{n,1}, \dots, X_{n,n}$ on $(\Omega_n, m_n)$ be given which are mutually independent, all follow the Bernoulli distribution with success probability $p$, and take only the values $0$ and $1$. The proportion of successes is $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$, and its values lie between $0$ and $1$. Let $0 < \alpha < 1$ and $z = z_{\alpha/2}$, and for $\omega \in \Omega_n$ put
$$
\begin{aligned}
&\operatorname{CP}_n(\omega) = \Bigl\{x \in \mathbb{R} : |x - \overline{S}_n(\omega)| \\
&\quad \le z\sqrt{\overline{S}_n(\omega)\bigl(1 - \overline{S}_n(\omega)\bigr)/n}\Bigr\}.
\end{aligned}
$$
This is a closed interval if $\overline{S}_n(\omega)$ is neither $0$ nor $1$, and otherwise it is the set whose only element is that number. The name $\operatorname{CP}_n$ is used in this entry and where it is cited. The real number $p$ is fixed; what varies with $\omega$ is $\operatorname{CP}_n(\omega)$, and $P_n(p \in \operatorname{CP}_n)$ is the probability of the event $\{\omega \in \Omega_n : p \in \operatorname{CP}_n(\omega)\}$.

The following hold.

1. (Limit of the coverage probability) If $0 < p < 1$, the sequence with $n$th term $P_n(p \in \operatorname{CP}_n)$ converges to $1 - \alpha$. The same holds if $\le$ is replaced by $<$ in the definition.
2. (The two ends) If $p = 0$ or $p = 1$, then $P_n(p \in \operatorname{CP}_n) = 1$ for every natural number $n$.
3. (Not uniform in $p$) If $0 < p < 1$, then for every natural number $n$
   $$
   P_n(p \in \operatorname{CP}_n) \le 1 - q^n \le np.
   $$
   Hence, whatever the natural number $n$ is, for every positive real $\varepsilon$ there is $p$ with $0 < p < 1$ for which this probability is at most $\varepsilon$. So if $\varepsilon < 1 - \alpha$, there is no $n$ for which $|P_n(p \in \operatorname{CP}_n) - (1 - \alpha)| \le \varepsilon$ for all $p$ with $0 < p < 1$.
4. ($n = 100$, $p = 1/20$) If $n = 100$, $p = 1/20$ and $\alpha = 1/20$, then
   $$
   P_{100}(p \in \operatorname{CP}_{100}) < \frac{9}{10},
   $$
   while $1 - \alpha = 19/20$.
:::

## 직관

많은 사람 가운데 $n$명에게 찬반을 묻고 찬성의 비율로 전체의 찬성 비율 $p$를 어림하는 상황입니다. 값이 $0$과 $1$뿐이면 분산이 $pq$로, 기댓값 $p$ 하나로 정해집니다. 그래서 표본분산을 따로 셈하지 않고 $p$ 자리에 표본의 비율을 넣은 $\overline{S}_n(1 - \overline{S}_n)$을 분산의 어림으로 씁니다. [[sample-variance|표본분산]]의 (1)의 (iii)에 의해 이것은 표본분산의 $(n-1)/n$배이므로, $\operatorname{CP}_n(\omega)$는 [[asymptotic-confidence-interval|평균의 근사 신뢰구간]]의 $\operatorname{CI}_n(\omega)$에 포함되고 $n$이 크면 거의 같습니다. $n = 1$에서도 정의할 수 있다는 점만 다릅니다.

(3)과 (4)는 조심할 곳을 보여 줍니다. $p$가 아주 작으면 $n$번 모두 실패하기 쉽습니다. 그러면 비율은 $0$이고 어림한 분산도 $0$이어서, 구간은 $0$ 한 점으로 오그라들고 $p$를 놓칩니다. $p$를 고정하고 $n$을 키우면 언젠가 이런 일이 드물어지지만, "언젠가"가 언제인지는 $p$에 달려 있습니다. $n$을 먼저 정하면 거기서 실패하는 $p$가 늘 있습니다. 그런데 $p$는 바로 우리가 모르는 수입니다.

## 증명

:::idea
(1)은 표본분산으로 나눈 중심극한정리의 (4)를 $D_n = \sqrt{\overline{S}_n(1 - \overline{S}_n)}$에 쓴다. (3)은 모두 실패한 결과에서 구간이 $\{0\}$이라는 것만 본다. (4)는 성공이 두 번 이하인 결과를 센다.
:::

:::hint
(4)에서는 $z < 2$만 쓰면 됩니다. $n = 100$에서 $p \in \operatorname{CP}_{100}(\omega)$를 성공의 횟수 $k$로 바꾸면 $100(k - 5)^2 \le z^2k(100 - k)$입니다.
:::

:::proof
**1의 증명.** 베르누이 분포의 기댓값은 $p$이고([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)) 분산은 $pq$이며([[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)) $0 < pq$이므로, $X_{n,1}, \dots, X_{n,n}$은 [[central-limit-theorem|중심극한정리]]의 가정을 $\mu = p$, $v = pq > 0$으로 만족한다. $B_n = \overline{S}_n(1 - \overline{S}_n) = \overline{S}_n - \overline{S}_n^2$으로 두면 값은 모두 $0$ 이상이다. [[convergence-in-probability|확률수렴]]의 (6), (5), (3)에 의해 $B_n$은 $p - p^2 = pq$로 확률수렴하고, [[sample-variance|표본분산]]의 (4)에 의해 $D_n = \sqrt{B_n}$은 $\sqrt{pq} = \sigma$로 확률수렴한다. $p \in \operatorname{CP}_n(\omega)$인 것은 정확히
$$
|\overline{S}_n(\omega) - p| \le \frac{z\,D_n(\omega)}{\sqrt{n}}
$$
일 때이다. [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 (4)와 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (3)에 의해 그 확률의 수열은 $\Phi(z) - \Phi(-z) = 1 - \alpha$로 수렴한다. $<$로 바꾼 것도 같다.

**2의 증명.** $p = 0$이거나 $p = 1$이면 베르누이 분포의 분산 $pq$는 $0$이고 기댓값은 $p$이다. 중심극한정리의 (5)에 의해 $P_n(\overline{S}_n = p) = 1$이다. $\overline{S}_n(\omega) = p$이면 $|p - \overline{S}_n(\omega)| = 0$이므로 $p \in \operatorname{CP}_n(\omega)$이다.

**3의 증명.** $K_n = X_{n,1} + \cdots + X_{n,n}$으로 두자. [[binomial-distribution|베르누이 분포와 이항분포]]의 (4)와 (1)에 의해 $P_n(K_n = 0) = q^n$이다. $K_n(\omega) = 0$이면 $\overline{S}_n(\omega) = 0$이고 $\operatorname{CP}_n(\omega) = \{0\}$이다. $p > 0$이므로 이런 $\omega$는 사건 $\{p \in \operatorname{CP}_n\}$에 들지 않는다. 따라서 $P_n(p \in \operatorname{CP}_n) \le 1 - q^n$이다. $-p > -1$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해 $q^n = (1 - p)^n \ge 1 - np$이다. 이것이 부등식이다. $n$과 $\varepsilon$이 주어지면 $p$를 $\tfrac12$과 $\tfrac{\varepsilon}{n}$ 가운데 크지 않은 쪽으로 두면 $0 < p < 1$이고 $np \le \varepsilon$이다. 마지막 문장을 보자. $\varepsilon < 1 - \alpha$이면 $1 - \alpha - \varepsilon$보다 작은 양의 실수 $\varepsilon'$을 잡아 방금 보인 것을 쓴다. 확률이 $\varepsilon'$ 이하인 $p$에서 그 확률과 $1 - \alpha$의 차는 $1 - \alpha - \varepsilon'$ 이상이고, 이것은 $\varepsilon$보다 크다.

**4의 증명.** $z = z_{1/40}$이고 상위 분위수의 (4)에 의해 $0 < z < 1.97 < 2$이다. $K = K_{100}$으로 두고 $\overline{S}_{100}(\omega) = k/100$이라 하자. $p \in \operatorname{CP}_{100}(\omega)$이면
$$
\begin{aligned}
\Bigl|\frac{k}{100} - \frac{5}{100}\Bigr| &\le z\sqrt{\frac{k(100 - k)}{10^6}} \\
&= \frac{z\sqrt{k(100 - k)}}{1000}
\end{aligned}
$$
이고, 양쪽에 $1000$을 곱해 제곱하면
$$
\begin{aligned}
100(k - 5)^2 &\le z^2\,k(100 - k) \\
&\le 4k(100 - k)
\end{aligned}
$$
이다. $k = 0$이면 $2500 \le 0$, $k = 1$이면 $1600 \le 396$, $k = 2$이면 $900 \le 784$가 되어 모두 거짓이다. 그러므로 $K(\omega) \le 2$인 $\omega$는 사건 $\{p \in \operatorname{CP}_{100}\}$에 들지 않고, 이 사건의 확률은 $1 - P_{100}(K \le 2)$ 이하이다.

$K$는 이항분포 $b_{100,1/20}$을 따른다. $\theta = (19/20)^{100}$으로 두면 $C(100, 1) = 100$, $C(100, 2) = 4950$이므로
$$
\begin{aligned}
&P_{100}(K \le 2) \\
&\quad = \theta\Bigl(1 + \frac{100}{19} + \frac{4950}{361}\Bigr) \\
&\quad = \theta\cdot\frac{7211}{361} > 19\,\theta
\end{aligned}
$$
이다. $\theta$를 아래에서 어림한다. $0.95^4 = 0.81450625 > 0.814$이고, 차례로 제곱해
$$
\begin{aligned}
0.95^8 &> 0.814^2 > 0.6625, \\
0.95^{16} &> 0.6625^2 > 0.4389, \\
0.95^{32} &> 0.4389^2 > 0.1926, \\
0.95^{64} &> 0.1926^2 > 0.03709
\end{aligned}
$$
이다. $100 = 64 + 32 + 4$이므로 $\theta > 0.03709 \cdot 0.1926 \cdot 0.814 > 0.0058$이다. 따라서 $P_{100}(K \le 2) > 19 \cdot 0.0058 = 0.1102 > \tfrac{1}{10}$이고, $P_{100}(p \in \operatorname{CP}_{100}) < \tfrac{9}{10}$이다.
:::

## 예시와 반례

:::example[천 명에게 물은 결과 하나]
$n = 1000$이고 어떤 결과에서 찬성이 $520$명이면 비율은 $0.52$입니다. $\alpha = 0.05$일 때 $z\sqrt{0.52 \cdot 0.48/1000}$은 약 $0.031$이므로 이 결과의 구간은 약 $[0.489, 0.551]$입니다. $p$가 이 구간에 있는지는 이 결과만으로는 알 수 없습니다.
:::

:::example[n 과 p 에 따른 실제 확률]
$\alpha = 0.05$일 때 $P_n(p \in \operatorname{CP}_n)$을 이항분포로 셈한 값입니다. 모두 소수 넷째 자리에서 반올림한 근삿값입니다.

| | $n = 50$ | $n = 100$ | $n = 1000$ |
|---|---|---|---|
| $p = 0.3$ | $0.935$ | $0.950$ | $0.950$ |
| $p = 0.05$ | $0.920$ | $0.877$ | $0.942$ |

$p = 0.05$에서 $n$을 $50$에서 $100$으로 늘렸는데 확률은 줄었습니다. (1)은 극한만 말하고 확률이 늘어나며 다가간다고 하지 않습니다.
:::

:::counterexample[n = 100 에서 p = 1/1000]
$n = 100$, $\alpha = 0.05$로 두고 $p = 1/1000$이면 (3)에 의해 구간이 $p$를 포함할 확률은 $np = 1/10$ 이하이고, 실제로 약 $0.095$입니다. 열 번 가운데 아홉 번은 성공이 하나도 없어 구간이 $\{0\}$입니다.
:::

:::counterexample[성공이 하나도 없을 때의 구간]
$100$번 가운데 성공이 없었다면 $\operatorname{CP}_{100}(\omega) = \{0\}$이고, 이 방법은 폭이 $0$인 답을 내놓습니다. $p = 0$이 확실하다는 뜻이 아닙니다. $p = 0.01$이어도 이런 결과의 확률은 $0.99^{100}$, 약 $0.366$입니다.
:::

## 확인 질문

:::check[(1)과 (3)은 서로 어긋나지 않는가?]
어긋나지 않습니다. (1)은 $p$를 먼저 정하고 $n$을 키우고, (3)은 $n$을 먼저 정하고 $p$를 고릅니다. $n$이 충분히 큰지가 $p$에 따라 달라질 뿐입니다.
:::

:::check[p 가 1 에 가까우면 어떻게 되는가?]
같은 일이 일어납니다. 성공과 실패를 바꾸면 $1 - \overline{S}_n$이 실패의 비율이고 구간은 $\tfrac12$에 대하여 뒤집힙니다. $0 < p < 1$이면 모두 성공할 확률이 $p^n$이고 그때 구간은 $\{1\}$이므로, $P_n(p \in \operatorname{CP}_n)$은 $1 - p^n$ 이하이기도 합니다.
:::

:::check[(4)의 확률이 약 0.877 이라면 19/20 과의 차는 얼마이고, 어느 결과들이 구간 밖으로 p 를 밀어내는가?]
차는 약 $0.073$입니다. $z$에 (4)의 어림 $1.95 < z < 1.97$을 넣으면 성공이 $3$번 이상 $11$번 이하일 때만 $p = 0.05$가 구간에 듭니다. 놓치는 결과의 대부분은 성공이 $2$번 이하인 쪽이고 그 확률은 약 $0.118$입니다.
:::
