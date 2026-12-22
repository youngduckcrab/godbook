---
title: 표본의 크기
title_en: Choosing a Sample Size
aliases: [표본 크기, 오차 한계, 여론조사의 표본 크기, sample size, margin of error]
kind: proposition
field: probability
msc: ["62F25", "60F05"]
level: undergrad
summary: "p(1 − p) 가 1/4 이하이므로, 비율의 오차를 e 이하로 하려는 표본의 크기는 p 를 몰라도 z²/(4e²) 이상으로 잡으면 된다는 셈이 나온다. e = 0.03 에 95% 이면 이 수는 1057 과 1079 사이의 자연수이다. 이 셈은 극한에 기댄 어림이지 보장이 아니어서 틀리는 예가 있고, 체비쇼프 부등식은 모든 p 에서 통하는 보장을 주지만 5556 을 요구한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, archimedean-property, limit-of-sequence, well-ordering-principle, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, binomial-coefficient, variance, expectations-of-standard-distributions, variances-of-standard-distributions, weak-law-of-large-numbers, law-of-large-numbers-for-bernoulli-trials, standard-normal-cumulative-function, cumulative-distribution-function, central-limit-theorem, upper-normal-quantile, asymptotic-confidence-interval, confidence-interval-for-a-proportion]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.1절 Simulation of Discrete Probabilities, 연습문제 2 (p.12); 8.1절 Law of Large Numbers for Discrete Random Variables, 연습문제 6, 7 (p.312); 9.1절 Central Limit Theorem for Bernoulli Trials, 소절 Applications to Statistics 의 Example 9.4 (p.334–335), 연습문제 4 (p.338), 14 (b) (p.339), 17 (p.340); 9.3절 Central Limit Theorem for Continuous Independent Trials, Example 9.9 (p.358–359), 연습문제 10 (p.363)"
    checked: original
    note: "Example 9.4 는 z 자리에 2 를 쓰고 p̄q̄ ≤ 1/4 로 1/√n ≤ .03 을 얻은 뒤 n ≥ 1111 과 같다고 적는다. (1)의 식에 z = 2, e = 0.03 을 넣으면 z²/(4e²) = 10000/9 = 1111.1… 이므로 조건을 만족하는 가장 작은 자연수는 1112 이다. 출처는 이어서 n = 1200 이면 구간이 20번 가운데 19번 참값을 포함할 것이라고 적고, 신문이 이것을 3% 의 오차 한계로 적는다고 설명하며, 필요한 표본의 크기가 전체 인구의 크기와 상관없어 보인다는 것을 'somewhat surprising' 이라 한다. 연습문제 17 은 오차 .01, 확률 .95 일 때 표본의 크기를 정하게 하고, 예시 '오차를 0.01 로 줄이기'가 같은 수를 다룬다. 연습문제 14 (b)는 비율이 0.19 와 0.21 사이에 들 확률이 95% 가 되는 손님의 수를 묻는데, p = 0.2 를 아는 경우이다. 연습문제 4 는 동전 1,000,000번에서 체비쇼프 부등식과 중심극한정리의 어림을 견주게 하고, (4)와 (3)의 비교가 같은 두 방법을 표본의 크기로 견준다. 8.1절 연습문제 6, 7 은 체비쇼프 부등식과 p(1 − p) 의 최댓값으로 비율과 p 의 차가 ε 이상일 확률이 1/(4nε²) 이하임을 모든 p 에서 보이게 하는데, (4)가 쓰는 어림이다. 9.3절의 Example 9.9 는 필요한 측정 횟수를 체비쇼프 부등식으로는 80, 정규 근사로는 16 으로 구하고, n = 16 이 정규 근사를 쓰기에 충분히 큰지는 중심극한정리가 말해 주지 않는다고 적는다. (4)와 (3)의 비교, 그리고 (5)의 요점과 같은 발상이다. 9.3절 연습문제 10 도 두 방법으로 표본의 크기를 구하게 한다. 1.1절 연습문제 2 는 앞면의 비율이 .4 와 .6 사이에 드는 일이 100번에 95번쯤 되려면 n 이 얼마나 커야 하는지를 모의실험으로 찾게 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$, $q$와 자연수 $n$마다의 $(\Omega_n, m_n)$, $P_n$, $X_{n,1}, \dots, X_{n,n}$, 성공의 비율 $\overline{S}_n$은 [[confidence-interval-for-a-proportion|비율의 근사 신뢰구간]]의 것이다. 곧 $0 \le p \le 1$이고, $n$마다 $X_{n,i}$는 서로 독립이며 성공 확률이 $p$인 베르누이 분포를 따른다. $\alpha$는 $0 < \alpha < 1$인 실수이고 $z = z_{\alpha/2}$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 것이며, $e$는 양의 실수이다($e$는 허용하는 오차이고 자연로그의 밑이 아니다).

다음이 성립한다.

1. ($p$를 몰라도 되는 폭) 모든 자연수 $n$과 $0 \le x \le 1$인 모든 실수 $x$에서
   $$
   z\sqrt{\frac{x(1 - x)}{n}} \le \frac{z}{2\sqrt{n}}
   $$
   이다. $\dfrac{z}{2\sqrt{n}} \le e$인 것은 정확히 $n \ge \dfrac{z^2}{4e^2}$일 때이다. 특히 이런 $n$에서는 어느 $\omega$에서도 [[confidence-interval-for-a-proportion|비율의 근사 신뢰구간]] $\operatorname{CP}_n(\omega)$의 모든 원소와 $\overline{S}_n(\omega)$의 차가 $e$ 이하이다.
2. (극한에서의 뜻) $0 \le p \le 1$이고 $\delta$가 양의 실수이면, 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &P_n\Bigl(|\overline{S}_n - p| \le \frac{z}{2\sqrt{n}}\Bigr) \\
   &\quad \ge 1 - \alpha - \delta
   \end{aligned}
   $$
   이다. 여기서 $N$은 $p$와 $\delta$, $\alpha$마다 정해진다.
3. (오차 $0.03$, $\alpha = 0.05$) $\alpha = 1/20$, $e = 3/100$이면 $\dfrac{z^2}{4e^2}$ 이상인 가장 작은 자연수 $n_0$은 $1057 \le n_0 \le 1079$이다.
4. (모든 $p$에서 통하는 보장) $n \ge \dfrac{1}{4e^2\alpha}$이면 $0 \le p \le 1$인 모든 $p$에서
   $$
   P_n(|\overline{S}_n - p| < e) \ge 1 - \alpha
   $$
   이다. $\alpha = 1/20$, $e = 3/100$이면 이 조건은 $n \ge 5556$이다.
5. ((1)의 셈은 보장이 아니다) $\alpha = 1/20$, $e = 3/10$, $n = 11$이면 $n \ge \dfrac{z^2}{4e^2}$이지만, $p = 1/2$에서
   $$
   \begin{aligned}
   &P_{11}(|\overline{S}_{11} - p| \le e) = \frac{957}{1024} \\
   &\quad < \frac{19}{20} = 1 - \alpha
   \end{aligned}
   $$
   이다.
:::

:::english
The numbers $p$, $q$, and, for every natural number $n$, the space $(\Omega_n, m_n)$ with $P_n$, the random variables $X_{n,1}, \dots, X_{n,n}$ and the proportion of successes $\overline{S}_n$ are those of the entry on confidence intervals for a proportion: $0 \le p \le 1$, and for each $n$ the $X_{n,i}$ are mutually independent and follow the Bernoulli distribution with success probability $p$. Let $0 < \alpha < 1$, let $z = z_{\alpha/2}$ be the quantile of its entry, and let $e$ be a positive real number (the admitted error, not the base of the natural logarithm).

The following hold.

1. (A width that does not need $p$) For every natural number $n$ and every real $x$ with $0 \le x \le 1$
   $$
   z\sqrt{\frac{x(1 - x)}{n}} \le \frac{z}{2\sqrt{n}}.
   $$
   Moreover $\dfrac{z}{2\sqrt{n}} \le e$ exactly when $n \ge \dfrac{z^2}{4e^2}$. In particular, for such $n$ and every $\omega$, every element of the asymptotic confidence interval $\operatorname{CP}_n(\omega)$ for a proportion differs from $\overline{S}_n(\omega)$ by at most $e$.
2. (Meaning in the limit) If $0 \le p \le 1$ and $\delta$ is a positive real number, there is a natural number $N$ such that for all natural numbers $n \ge N$
   $$
   \begin{aligned}
   &P_n\Bigl(|\overline{S}_n - p| \le \frac{z}{2\sqrt{n}}\Bigr) \\
   &\quad \ge 1 - \alpha - \delta.
   \end{aligned}
   $$
   Here $N$ is determined for each $p$, $\delta$ and $\alpha$.
3. (Error $0.03$, $\alpha = 0.05$) If $\alpha = 1/20$ and $e = 3/100$, the least natural number $n_0$ with $n_0 \ge \dfrac{z^2}{4e^2}$ satisfies $1057 \le n_0 \le 1079$.
4. (A guarantee for all $p$) If $n \ge \dfrac{1}{4e^2\alpha}$, then for all $p$ with $0 \le p \le 1$
   $$
   P_n(|\overline{S}_n - p| < e) \ge 1 - \alpha.
   $$
   For $\alpha = 1/20$ and $e = 3/100$ the condition is $n \ge 5556$.
5. (The computation in (1) is not a guarantee) If $\alpha = 1/20$, $e = 3/10$ and $n = 11$, then $n \ge \dfrac{z^2}{4e^2}$, but for $p = 1/2$
   $$
   \begin{aligned}
   &P_{11}(|\overline{S}_{11} - p| \le e) = \frac{957}{1024} \\
   &\quad < \frac{19}{20} = 1 - \alpha.
   \end{aligned}
   $$
:::

## 직관

여론조사를 하기 전에 몇 명에게 물을지 정하려 합니다. 비율의 근사 신뢰구간의 폭에는 표본의 비율이 들어 있는데, 아직 아무에게도 묻지 않았으니 그 값을 모릅니다. 다행히 $x(1 - x)$는 $x = 1/2$에서 가장 크고 그 값이 $1/4$이므로, 가장 나쁜 경우로 셈하면 $p$를 몰라도 됩니다. 이렇게 얻은 것이 $n \ge z^2/(4e^2)$입니다. 오차를 반으로 줄이려면 표본을 네 배로 늘려야 한다는 것도 이 식에서 보입니다. 식에는 사람 전체의 수가 나오지 않습니다. 처음부터 서로 독립인 시행을 가정했기 때문입니다.

이 셈을 "그만큼 물으면 $95\%$ 이상 맞는다"로 읽으면 안 됩니다. $z$는 극한 $\Phi$에서 온 수이고, $n$ 하나에서의 실제 확률은 $1 - \alpha$보다 조금 작을 수 있습니다. (5)는 작은 $n$에서 정확히 셈한 예입니다. 정말 보장이 필요하면 [[law-of-large-numbers-for-bernoulli-trials|체비쇼프 부등식에서 나온 어림]]을 쓸 수 있습니다. (4)가 그것이고, $p$가 무엇이든 통하는 대신 더 큰 표본을 요구합니다. $\alpha = 0.05$이면 다섯 배쯤입니다. 체비쇼프 부등식이 분산만 쓰고 분포의 모양을 쓰지 않기 때문입니다.

## 증명

:::idea
(1)은 $4x(1 - x) = 1 - (2x - 1)^2 \le 1$이다. (2)는 분산을 아는 경우의 극한에 (1)을 겹친다. (4)는 약한 큰 수의 법칙의 $n$ 하나에서의 어림이다.
:::

:::hint
(5)에서 $|k/11 - 1/2| \le 3/10$인 정수 $k$는 $3$부터 $8$까지입니다.
:::

:::proof
**1의 증명.** $4x(1 - x) = 1 - (2x - 1)^2 \le 1$이므로 $x(1 - x)/n \le 1/(4n)$이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{x(1 - x)/n} \le 1/(2\sqrt{n})$이다. $z > 0$을 곱한다. $z/(2\sqrt{n}) \le e$는 $\sqrt{n} \ge z/(2e)$와 같고, 양쪽이 양수이므로 $n \ge z^2/(4e^2)$과 같다. 마지막 문장은 $x = \overline{S}_n(\omega)$로 두고 $\operatorname{CP}_n(\omega)$의 정의에 넣은 것이다.

**2의 증명.** $0 < p < 1$이라 하자. 베르누이 분포의 기댓값은 $p$, 분산은 $pq > 0$이므로([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1), [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)) [[asymptotic-confidence-interval|평균의 근사 신뢰구간]]의 (2)를 $\mu = p$, $\sigma = \sqrt{pq}$에 쓸 수 있다. $n$번째 항이 $P_n(|\overline{S}_n - p| \le z\sqrt{pq/n})$인 수열은 $1 - \alpha$로 수렴하므로, 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 이 확률은 $1 - \alpha - \delta$보다 크다. (1)을 $x = p$에 쓰면 $z\sqrt{pq/n} \le z/(2\sqrt{n})$이므로
$$
\begin{aligned}
&\Bigl\{|\overline{S}_n - p| \le z\sqrt{pq/n}\Bigr\} \\
&\quad \subseteq \Bigl\{|\overline{S}_n - p| \le \frac{z}{2\sqrt{n}}\Bigr\}
\end{aligned}
$$
이고, [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 오른쪽 사건의 확률도 그렇다. $p = 0$이거나 $p = 1$이면 분산이 $0$이므로 [[central-limit-theorem|중심극한정리]]의 (5)에 의해 $P_n(\overline{S}_n = p) = 1$이고 $N = 1$로 두면 된다.

**3의 증명.** $4e^2 = 36/10000$이다. 상위 분위수의 (4)에 의해 $1.95 < z < 1.97$이므로
$$
\begin{aligned}
1056.25 &= \frac{1.95^2 \cdot 10000}{36} \\
&< \frac{z^2}{4e^2} \\
&< \frac{1.97^2 \cdot 10000}{36} < 1079
\end{aligned}
$$
이다. 마지막 부등식은 $38809 < 38844 = 1079 \cdot 36$이다. [[archimedean-property|아르키메데스 성질]]과 [[well-ordering-principle|정렬 원리]]에 의해 $z^2/(4e^2)$ 이상인 가장 작은 자연수 $n_0$이 있다. $n_0 > 1056.25$이므로 $n_0 \ge 1057$이고, $1079$가 조건을 만족하므로 $n_0 \le 1079$이다.

**4의 증명.** (1)을 $x = p$에 쓴 $pq \le 1/4$에 의해 모든 $i$에서 $X_{n,i}$의 분산은 $1/4$ 이하이다. 서로 독립이면 쌍마다 상관없으므로 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (1)을 $R = 1/4$, $\varepsilon = e$에 쓰면
$$
P_n(|\overline{S}_n - p| < e) \ge 1 - \frac{1}{4ne^2}
$$
이다. $n \ge 1/(4e^2\alpha)$이면 $1/(4ne^2) \le \alpha$이다. $\alpha = 1/20$, $e = 3/100$이면 $1/(4e^2\alpha) = 50000/9$이고 $5555 \cdot 9 = 49995 < 50000 < 50004 = 5556 \cdot 9$이므로 자연수 $n$에서 이 조건은 $n \ge 5556$과 같다.

**5의 증명.** $4e^2 = 36/100$이고 $z < 1.97$이므로 $z^2/(4e^2) < 388.09/36 < 11$이다. $11\overline{S}_{11}$은 [[binomial-distribution|베르누이 분포와 이항분포]]의 (4)에 의해 이항분포 $b_{11,1/2}$를 따른다. 정수 $k$에서 $|k/11 - 1/2| \le 3/10$은 $|k - 5.5| \le 3.3$, 곧 $2.2 \le k \le 8.8$과 같고, 이것은 $3 \le k \le 8$이다. $C(11, 0) + C(11, 1) + C(11, 2) = 1 + 11 + 55 = 67$이고 $C(11, k) = C(11, 11 - k)$이므로 나머지 $k$의 확률의 합은 $2 \cdot 67/2^{11} = 67/1024$이다. 따라서 구하는 확률은 $957/1024$이다. $957 \cdot 20 = 19140 < 19456 = 1024 \cdot 19$이므로 $19/20$보다 작다.
:::

## 예시와 반례

:::example[z 를 약 1.96 으로 두면]
$z$는 약 $1.960$이므로 (3)의 $z^2/(4e^2)$은 약 $1067.1$이고 $n_0$은 $1068$입니다. $z$ 자리에 $2$를 쓰면 $1112$입니다. 오차를 $3\%$로 하려면 천 명 남짓이면 된다는 셈입니다.
:::

:::example[오차를 0.01 로 줄이기]
$\alpha = 0.05$이고 $e = 0.01$이면 $z^2/(4e^2)$은 약 $9603.6$이고, (4)의 조건은 $n \ge 50000$입니다. 오차를 $0.03$에서 $1/3$로 줄였으므로 둘 다 아홉 배가 되었습니다.
:::

:::example[p 가 한쪽으로 치우친 경우]
$n = 1068$이고 $p = 0.1$이면 비율과 $p$의 차가 $0.03$ 이하일 확률은 약 $0.999$입니다. $p = 1/2$이면 약 $0.953$입니다. $1/4$로 셈한 것은 $p$가 $1/2$에 가까울 때 맞추어져 있어서, $p$가 멀리 있으면 표본이 필요 이상으로 큽니다.
:::

:::counterexample[식을 만족하는 큰 n 에서 확률이 0.95 에 못 미치는 경우]
(5)와 같은 일이 큰 $n$에서도 일어납니다. $n = 1079$는 (3)에 의해 $e = 0.03$, $\alpha = 0.05$의 식을 만족하지만, $p = 1/2$에서 차가 $0.03$ 이하일 확률은 약 $0.9487$입니다. $n = 1068$에서의 약 $0.9533$보다 작습니다. 비율은 $1/n$의 배수만 값으로 가지므로 $n$이 바뀔 때 차가 $0.03$ 이하인 값의 개수가 고르지 않게 바뀝니다.
:::

## 확인 질문

:::check[오차를 절반으로 줄이려면 표본은 몇 배가 되어야 하는가?]
네 배입니다. $z^2/(4e^2)$에서 $e$를 $e/2$로 바꾸면 $4$배가 됩니다. (4)의 $1/(4e^2\alpha)$도 그렇습니다.
:::

:::check[(2)의 N 이 p 에 따라 정해진다는 것은 왜 적어 두었는가?]
증명이 $p$마다 극한을 쓰기 때문입니다. $p$를 모르는 채로 "이 $n$이면 충분하다"고 말하려면 모든 $p$에 함께 통하는 어림이 필요하고, (4)가 그런 어림입니다.
:::

:::check[p 가 0.2 이하라는 것을 미리 안다면 (1)의 셈을 어떻게 줄일 수 있는가?]
$0 \le p \le 0.2$에서 $p(1 - p) \le 0.16$이므로 $z\sqrt{p(1-p)/n} \le 0.4z/\sqrt{n}$이고, 이것이 $e$ 이하가 되려면 $n \ge 0.16z^2/e^2$이면 됩니다. $1/4$ 자리에 $0.16$이 들어가 표본이 $0.64$배로 줄어듭니다.
:::
