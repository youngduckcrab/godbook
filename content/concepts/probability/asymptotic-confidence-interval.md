---
title: 평균의 근사 신뢰구간
title_en: Asymptotic Confidence Intervals for the Mean
aliases: [신뢰구간, 근사 신뢰구간, 평균의 신뢰구간, "95% 신뢰구간", confidence interval, asymptotic confidence interval]
kind: theorem
field: probability
msc: ["62F25", "60F05"]
level: undergrad
summary: "같은 분포를 따르는 서로 독립인 확률변수 n 개의 표본평균을 가운데 두고 표본표준편차로 폭을 정한 구간을 만든다. 구간은 결과마다 달라지고 기댓값 μ 는 고정된 수이다. 그 구간이 μ 를 포함하는 사건의 확률은 n 이 커질 때 1 − α 로 수렴한다. 표본분산이 0 인 결과에서는 구간 대신 점 하나이고, 분산이 0 이면 그 확률은 언제나 1 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, interval, limit-of-sequence, basic-limits, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-probability, sums-of-random-signs, central-limit-theorem, sample-variance, studentized-central-limit-theorem, upper-normal-quantile]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, 소절 Applications to Statistics 의 Example 9.4 (p.333–336), 연습문제 14, 18 (p.339–340); 9.3절 Central Limit Theorem for Continuous Independent Trials, 소절 Estimating the Mean 의 Example 9.10 (p.359), 소절 Sample Mean 과 Sample Variance (p.360), 연습문제 14 (p.363–364)"
    checked: original
    note: "Example 9.4 는 비율 p 에 대한 구간을 만들고 'the 95 percent confidence interval' 이라 부르며, 같은 방법을 많은 표본에 쓰면 그 가운데 약 95% 에서 참값 p 가 구간에 들 것이라고 이름의 까닭을 적는다. Figure 9.6 은 표본 100개로 만든 구간 100개를 그려 96개가 참값을 포함했다고 적는다. 이 항목이 결과 ω 마다 구간이 달라진다고 하는 것이 이 그림의 뜻이다. 9.3절은 분산을 아는 경우의 표본평균의 구간을 99.7% 신뢰구간이라 부르고, 분산을 모르면 표본분산을 대신 쓸 수 있다고 적는다. (2)와 (1)이 각각 그 두 경우의 극한이다. 출처의 구간은 열린구간이고 이 항목은 닫힌구간으로 쓴다. 연습문제 18 은 '95% confident' 라는 말과 '19 out of 20 cases' 라는 말이 같은 뜻인지를 묻는데, 확인 질문 '셈한 구간 하나가 정해진 뒤에 μ 가 거기 들 확률은 0.95 인가?'가 같은 물음을 다룬다. 연습문제 14 (a)는 식당에서 팔릴 파이의 개수가 들 범위를 95 percent confidence interval 이라 부르는데, 고정된 수가 아니라 확률변수의 값이 들 범위여서 이 항목의 신뢰구간과 쓰임이 다르다. 9.3절 연습문제 14 는 분산이 16 인 정규분포를 따르는 측정값의 평균으로 95% 신뢰구간을 만들고 아홉 번의 측정에서 구간을 셈하게 한 뒤, (c)에서 참값이 셈한 구간에 있을 확률이 .95 라고 말하지 않는 까닭을 묻는다. 확인 질문 '셈한 구간 하나가 정해진 뒤에 μ 가 거기 들 확률은 0.95 인가?'와 같은 물음이다. (d)는 99% 구간으로 하려면 무엇을 바꾸어야 하는지 묻고, 확인 질문 'α 를 줄이면 구간은 어떻게 되는가?'와 같은 발상이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. 표본평균 $\overline{S}_n$과 표본분산 $V_n$은 [[sample-variance|표본분산]]의 것이고 $V_n$은 $n \ge 2$일 때만 쓴다. $z_{\alpha/2}$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 것이다. 닫힌구간은 [[interval|구간]]의 것이다.

[[central-limit-theorem|중심극한정리]]의 가정을 둔다. 곧 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 모두 $(T, \nu)$를 따르며, $\mu$와 $v$는 그 분포의 기댓값과 분산이고 $\sigma = \sqrt{v}$이다. $v = 0$이어도 된다. $\alpha$는 $0 < \alpha < 1$인 실수이고 $z = z_{\alpha/2}$로 둔다. $z > 0$이다.

**근사 신뢰구간.** $n \ge 2$이고 $\omega \in \Omega_n$일 때
$$
\begin{aligned}
&\operatorname{CI}_n(\omega) \\
&\quad = \Bigl\{x \in \mathbb{R} : |x - \overline{S}_n(\omega)| \\
&\qquad\qquad \le z\sqrt{V_n(\omega)/n}\Bigr\}
\end{aligned}
$$
로 둔다. $V_n(\omega) > 0$이면 이것은 양 끝이 $\overline{S}_n(\omega) \pm z\sqrt{V_n(\omega)/n}$인 닫힌구간이고, $V_n(\omega) = 0$이면 $\{\overline{S}_n(\omega)\}$이다. $\omega$에서의 값이 $\operatorname{CI}_n(\omega)$인 함수를 $\mu$에 대한 수준 $1 - \alpha$의 **근사 신뢰구간**(asymptotic confidence interval)이라 한다. $\operatorname{CI}_n$은 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다.

$\mu$는 분포 $(T, \nu)$가 정하는 하나의 실수이고 $\omega$에 따라 달라지지 않는다. $\omega$에 따라 달라지는 것은 집합 $\operatorname{CI}_n(\omega)$이다. 아래의 확률은 모두 $\Omega_n$의 사건
$$
\{\omega \in \Omega_n : \mu \in \operatorname{CI}_n(\omega)\}
$$
의 확률이고, 이것을 $P_n(\mu \in \operatorname{CI}_n)$으로 쓴다. "$\mu$가 어떤 값일 확률"은 여기에 나오지 않는다.

다음이 성립한다.

1. (포함할 확률의 극한) $v > 0$이면 $n$번째 항이 $P_n(\mu \in \operatorname{CI}_n)$인 수열은 $1 - \alpha$로 수렴한다. 정의의 $\le$를 $<$로 바꾸어도 같다.
2. (분산을 아는 경우) $v > 0$이면 $n$번째 항이
   $$
   P_n\Bigl(|\overline{S}_n - \mu| \le \frac{z\sigma}{\sqrt{n}}\Bigr)
   $$
   인 수열은 $1 - \alpha$로 수렴한다. $\le$를 $<$로 바꾸어도 같다.
3. (분산이 $0$인 경우) $v = 0$이면 $2$ 이상인 모든 $n$에서 $P_n(\operatorname{CI}_n = \{\mu\}) = 1$이고, 따라서 $P_n(\mu \in \operatorname{CI}_n) = 1$이다.
4. (폭은 줄어든다) $z\sqrt{V_n/n}$은 $0$으로 확률수렴한다.
:::

:::english
The phrase "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $P_n$, the sample mean $\overline{S}_n$, the sample variance $V_n$ (used only for $n \ge 2$), the quantile $z_{\alpha/2}$, and closed intervals are those of the corresponding entries.

Make the assumptions of the central limit theorem: for every natural number $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ on $(\Omega_n, m_n)$ are mutually independent and all follow $(T, \nu)$, the numbers $\mu$ and $v$ are the expected value and the variance of that distribution, and $\sigma = \sqrt{v}$. The case $v = 0$ is allowed. Let $0 < \alpha < 1$ and put $z = z_{\alpha/2}$, so $z > 0$.

**Asymptotic confidence interval.** For $n \ge 2$ and $\omega \in \Omega_n$ put
$$
\begin{aligned}
&\operatorname{CI}_n(\omega) \\
&\quad = \Bigl\{x \in \mathbb{R} : |x - \overline{S}_n(\omega)| \\
&\qquad\qquad \le z\sqrt{V_n(\omega)/n}\Bigr\}.
\end{aligned}
$$
If $V_n(\omega) > 0$, this is the closed interval with endpoints $\overline{S}_n(\omega) \pm z\sqrt{V_n(\omega)/n}$; if $V_n(\omega) = 0$, it is $\{\overline{S}_n(\omega)\}$. The function whose value at $\omega$ is $\operatorname{CI}_n(\omega)$ is called the **asymptotic confidence interval** for $\mu$ at level $1 - \alpha$. The name $\operatorname{CI}_n$ is used in this entry and where it is cited.

The number $\mu$ is a single real number determined by $(T, \nu)$ and does not vary with $\omega$. What varies with $\omega$ is the set $\operatorname{CI}_n(\omega)$. All probabilities below are probabilities of the event
$$
\{\omega \in \Omega_n : \mu \in \operatorname{CI}_n(\omega)\}
$$
of $\Omega_n$, written $P_n(\mu \in \operatorname{CI}_n)$. No "probability that $\mu$ has some value" occurs here.

The following hold.

1. (Limit of the coverage probability) If $v > 0$, the sequence with $n$th term $P_n(\mu \in \operatorname{CI}_n)$ converges to $1 - \alpha$. The same holds if $\le$ is replaced by $<$ in the definition.
2. (Known variance) If $v > 0$, the sequence with $n$th term
   $$
   P_n\Bigl(|\overline{S}_n - \mu| \le \frac{z\sigma}{\sqrt{n}}\Bigr)
   $$
   converges to $1 - \alpha$. The same holds with $<$ in place of $\le$.
3. (Zero variance) If $v = 0$, then $P_n(\operatorname{CI}_n = \{\mu\}) = 1$ for every $n \ge 2$, and hence $P_n(\mu \in \operatorname{CI}_n) = 1$.
4. (The width shrinks) $z\sqrt{V_n/n}$ converges in probability to $0$.
:::

## 직관

과녁이 벽에 고정되어 있고, 고리를 던져 과녁의 한가운데 점을 두르려 한다고 합시다. 점은 움직이지 않습니다. 던질 때마다 달라지는 것은 고리가 떨어지는 자리와 고리의 크기입니다. "고리가 점을 두를 확률이 약 $0.95$"라는 말은 던지기에 관한 말입니다. 이미 떨어진 고리 하나를 두고 보면 점은 그 안에 있거나 없거나 둘 중 하나입니다. 비유와 다른 점은, 표본을 얻은 사람은 $\mu$를 모르므로 두 경우 가운데 어느 쪽인지 볼 수 없다는 것입니다.

여기서 점이 $\mu$이고 고리가 $\operatorname{CI}_n(\omega)$입니다. 표본평균은 $\mu$ 둘레에 $\sigma/\sqrt{n}$ 정도로 흩어지고, 중심극한정리는 그 흩어진 모양을 $\Phi$로 어림하게 해 줍니다. $\mu$에서 표본평균까지의 거리가 $z\sigma/\sqrt{n}$ 이하라는 말과, 표본평균을 가운데 두고 같은 거리만큼 벌린 구간이 $\mu$를 포함한다는 말은 같은 말입니다. $\sigma$를 모르므로 표본표준편차를 넣은 것이 (1)이고, 그래도 된다는 것이 [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]입니다.

"근사"라는 말을 붙인 까닭은 (1)이 극한만 말하기 때문입니다. $n$ 하나를 정했을 때 $P_n(\mu \in \operatorname{CI}_n)$이 $1 - \alpha$ 이상이라는 말은 없고, 실제로 더 작을 수 있습니다. 얼마나 다른지는 $n$과 처음 분포에 달려 있습니다.

## 증명

:::idea
$\mu \in \operatorname{CI}_n(\omega)$는 $|\overline{S}_n(\omega) - \mu| \le z\sqrt{V_n(\omega)}/\sqrt{n}$과 같은 말이다. 표본분산으로 나눈 중심극한정리의 (4)를 쓴다.
:::

:::hint
$|x - \overline{S}_n(\omega)|$에 $x = \mu$를 넣어 보세요.
:::

:::proof
**1의 증명.** [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{V_n(\omega)/n} = \sqrt{V_n(\omega)}/\sqrt{n}$이다. $\operatorname{CI}_n(\omega)$의 정의에 $x = \mu$를 넣으면
$$
\begin{aligned}
&\{\omega : \mu \in \operatorname{CI}_n(\omega)\} \\
&\quad = \Bigl\{|\overline{S}_n - \mu| \le \frac{z\sqrt{V_n}}{\sqrt{n}}\Bigr\}
\end{aligned}
$$
이다. $V_n(\omega) = 0$인 $\omega$에서도 그렇다. [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 (2)에 의해 $D_n = \sqrt{V_n}$은 그 항목의 가정을 만족하므로, 그 (4)에 의해 이 확률의 수열은 $\Phi(z) - \Phi(-z)$로 수렴한다. [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (3)에 의해 이 수는 $1 - \alpha$이다. $<$로 바꾼 것도 같다.

**2의 증명.** $D_n$을 값이 $\sigma$인 상수 확률변수로 두면 [[convergence-in-probability|확률수렴]]의 (1)의 (iv)에 의해 $\sigma$로 확률수렴한다. 표본분산으로 나눈 중심극한정리의 (4)와 상위 분위수의 (3)을 쓴다.

**3의 증명.** $v = 0$이면 [[central-limit-theorem|중심극한정리]]의 (5)에 의해 $P_n(\overline{S}_n = \mu) = 1$이고, [[sample-variance|표본분산]]의 (5)에 의해 $P_n(V_n = 0) = 1$이다. [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해 두 사건의 교집합의 확률은 $1 + 1 - 1 = 1$ 이상이므로 $1$이다. 이 교집합의 $\omega$에서 $\operatorname{CI}_n(\omega) = \{\mu\}$이다.

**4의 증명.** 표본분산의 (4)에 의해 $\sqrt{V_n}$은 $\sigma$로 확률수렴한다. $n$번째 항이 $z/\sqrt{n}$인 수열은 $0$으로 수렴하므로 값이 $z/\sqrt{n}$인 상수 확률변수는 $0$으로 확률수렴한다. 확률수렴의 (5)에 의해 둘의 곱 $z\sqrt{V_n/n}$은 $\sigma \cdot 0 = 0$으로 확률수렴한다.
:::

## 예시와 반례

:::example[결과 하나에서 구간을 셈하기]
$n = 4$이고 어떤 결과에서 네 값이 $2, 4, 4, 6$이면 표본평균은 $4$, 표본분산은 $\tfrac83$입니다. $\alpha = 0.05$이면 $z$는 약 $1.96$이고 $z\sqrt{\tfrac83/4}$는 약 $1.60$이므로 이 결과의 구간은 약 $[2.40, 5.60]$입니다. 다른 결과에서는 다른 구간이 나옵니다. $n = 4$에서 이 방법으로 만든 구간이 $\mu$를 포함할 확률은 처음 분포를 알아야 셈할 수 있고, (1)은 그 값을 알려 주지 않습니다.
:::

:::example[공정한 부호에서 n = 2 와 n = 100]
$X_{n,i}$가 [[sums-of-random-signs|공정한 부호]]이면 $\mu = 0$입니다. $n = 2$일 때 두 값이 같으면 $V_2 = 0$이고 $\operatorname{CI}_2(\omega)$는 $\{1\}$이나 $\{-1\}$이어서 $0$을 포함하지 않습니다. 두 값이 다르면 $\overline{S}_2 = 0$이어서 포함합니다. 그래서 $\alpha$가 무엇이든 $P_2(0 \in \operatorname{CI}_2) = 1/2$입니다. $\alpha = 0.05$에서 $n = 100$이면 이 확률은 약 $0.943$, $n = 1000$이면 약 $0.946$입니다.
:::

:::counterexample[같은 부호 하나를 되풀이한 표본]
공정한 부호 $\zeta$ 하나를 잡아 모든 $i$에서 $X_{n,i} = \zeta$로 두면 $n \ge 2$에서 서로 독립이 아닙니다. 모든 결과에서 $V_n = 0$이고 $\operatorname{CI}_n(\omega) = \{\zeta(\omega)\}$이므로 $P_n(0 \in \operatorname{CI}_n) = 0$입니다. 값이 고르게 나왔다는 것만 보고 폭을 좁히면 이렇게 됩니다.
:::

:::counterexample[루트 n 대신 n 으로 나눈 폭]
$z\sqrt{V_n/n}$ 대신 $z\sqrt{V_n}/n$을 쓰면 폭은 더 좁아지지만 (1)은 성립하지 않습니다. $v > 0$일 때 $D_n = \sqrt{V_n}$에 대한 [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 $Q_n$으로 쓰면, $V_n > 0$인 결과에서 이 구간이 $\mu$를 포함하는 것은 $|Q_n| \le z/\sqrt{n}$일 때이고, 그 확률은 $0$으로 갑니다.
:::

## 확인 질문

:::check[셈한 구간 하나가 정해진 뒤에 μ 가 거기 들 확률은 0.95 인가?]
이 정리는 그런 확률을 말하지 않습니다. 결과 $\omega$가 정해지면 $\operatorname{CI}_n(\omega)$는 정해진 집합이고 $\mu$는 정해진 수이므로, $\mu$는 그 안에 있거나 없습니다. $0.95$는 $\omega$가 정해지기 전의 사건 $\{\mu \in \operatorname{CI}_n\}$의 확률이 $n$이 커질 때 가는 극한입니다.
:::

:::check[α 를 줄이면 구간은 어떻게 되는가?]
$\alpha$가 작아지면 $z_{\alpha/2}$가 커지므로 $V_n(\omega) > 0$인 결과에서 구간은 넓어집니다. 포함할 확률의 극한을 $1$에 가깝게 하려면 폭을 내주어야 합니다.
:::

:::check[n = 1 이면 왜 구간을 정하지 않는가?]
표본분산을 정할 수 없기 때문입니다. 값 하나에서는 흩어진 정도를 볼 수 없습니다. 분산 $v$를 안다면 (2)의 사건은 $n = 1$에서도 뜻이 있습니다.
:::
