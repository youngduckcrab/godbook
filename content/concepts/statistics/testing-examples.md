---
title: 한쪽 검정과 양쪽 검정의 예
title_en: Examples of One-Sided and Two-Sided Tests
aliases: [이항 검정, 포아송 검정, 지수분포의 검정, 한쪽 검정, 양쪽 검정, 단측 검정, 양측 검정, one-sided test, two-sided test, binomial test]
kind: theorem
field: statistics
msc: ["62F03"]
level: undergrad
summary: 이항분포와 포아송분포의 한쪽 가설에서 유의수준을 꼭 맞추는 균일최강력검정을 적고, 임의화하지 않으면 맞출 수 없는 유의수준이 있음을 보인다. 지수분포와 정규분포의 한쪽 가설에서는 임의화 없이 균일최강력검정이 정해지고 검정력도 식으로 나온다. 정규분포의 평균에 관한 양쪽 가설에는 균일최강력검정이 없다.
requires: [statistical-test, statistical-model, neyman-pearson-lemma, karlin-rubin-theorem, likelihood-ratio-test, exponential-family, binomial-distribution, poisson-distribution, sums-of-binomial-poisson-geometric, properties-of-probability, chi-squared-distribution, gamma-and-beta-densities, quantiles-and-exact-confidence-intervals, normal-distribution, standard-normal-cumulative-function, upper-normal-quantile, integral-on-an-open-set]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "14.2절 Proposition 14.6 (p.117), 14.3절 Example 14.8 (p.118), 14.7절 Exercise 14.1 (p.121)"
    checked: original
    note: "Proposition 14.6 이 (5)이다. 출처와 같이 두 방향의 한쪽 검정이 서로 다르다는 것과 네이만–피어슨 보조정리의 필요조건을 쓰고, 이 항목은 영집합을 빼고 적분을 견주는 단계를 적는다. Example 14.8 은 지수밀도에서 비율이 크다는 대립가설을 다루고, (3)은 반대 방향인 비율이 작다는 대립가설을 다룬다. Exercise 14.1 은 포아송 표본에서 임의화한 균일최강력검정을 만들라는 문제로, (2)의 (ii)와 같은 상황이다."
  - ref: guney-theory-of-statistics
    loc: "13.4절 Example 13.18 (p.109), Example 13.19 (p.109–110)"
    checked: original
    note: "Example 13.18 의 표본 크기의 식이 (4)의 (iii)에 대응한다. Example 13.19 는 포아송 표본의 두 단순가설에서 임의화한 최강력검정을 셈하고, 예시 '포아송 표본에서 유의수준 1/20 맞추기'가 같은 방법을 다른 수로 쓴다."
  - ref: guney-theory-of-statistics
    loc: "13.4절 Example 13.17 (p.109); 13.5.2절 (p.111–112); 13.8절 Exercise 13.2 (p.114, 풀이 p.229); 14.3절 Example 14.9 (p.118); 14.4.2절 (p.119), Figure 14.1 (p.120)"
    checked: original
    note: "Example 13.17 은 분산을 아는 정규표본의 한쪽 검정과 그 검정력의 식을 구하고, (4)의 (i)이 이것이다. Example 14.9 와 Exercise 13.2 는 이항분포의 한쪽 검정과 임의화를 다루고, (2)의 (i)과 같은 상황이다. 13.5.2절은 임의화한 포아송 검정의 크기를 수로 확인한다. 14.4.2절과 Figure 14.1 은 정규평균에서 한쪽 z검정과 양쪽 z검정의 검정력을 견주고, 예시 '양쪽 z검정이 치르는 값'이 같은 비교를 다른 수로 한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 2절 Example 1 의 이어지는 부분 (p.4); 9강 Example 1 (p.2, 4), Example 3 (p.3, 4), Example 4 (p.5)"
    checked: original
    note: "9강의 Example 1 이 (4)의 한쪽 z검정, Example 3 이 (2)의 베르누이 표본의 임의화한 검정, Example 4 가 (5)의 양쪽 가설이다. 8강의 Example 1 은 한쪽 z검정의 임계값을 유의수준에 맞춘다."
  - ref: statproofbook
    loc: "P/ug-ttest1power (Power analysis, minimum detectable effect and minimum required sample size for a one-sample t-test)"
    checked: original
    note: "한쪽 검정의 검정력과 필요한 표본의 크기를 표준정규분포의 분위수로 적은 식이 (4)의 (i), (iii)과 같은 꼴이다. 출처는 σ 를 모르는 t검정의 식으로 적고, 이 항목은 σ 를 아는 z검정을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 크기, 유의수준, 균일최강력검정은 [[statistical-test|가설과 검정]]의 것이고, 단조 우도비와 문턱 꼴 검정 $\tau_{c,\gamma}$는 [[karlin-rubin-theorem|카를린–루빈 정리]]의 것이며, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]이고, $z_\alpha$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 것이며, $\chi^2_{k,\alpha}$는 [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 것이다. 표본에서 $S_n = X_1 + \cdots + X_n$으로 쓴다. $\alpha$는 $0 < \alpha < 1$인 실수이다.

1. (정수 값 통계량의 한쪽 검정) $(p_\theta)$가 모수 집합 $\Theta$가 $\mathbb{R}$의 부분집합인 이산형 통계모형이고, $T$에 관한 단조 우도비를 가지며, $T$의 값이 모두 $0$ 이상인 정수라 하자. $\theta_0 \in \Theta$이고 $\theta > \theta_0$인 $\theta \in \Theta$가 있다고 하자.
   - (i) $P_{\theta_0}(T > c) \le \alpha < P_{\theta_0}(T \ge c)$인 $0$ 이상인 정수 $c$가 정확히 하나 있다. 이때 $P_{\theta_0}(T = c) > 0$이고,
     $$
     \gamma = \frac{\alpha - P_{\theta_0}(T > c)}{P_{\theta_0}(T = c)}
     $$
     로 두면 $0 \le \gamma < 1$이며, $\tau_{c,\gamma}$는 $H_0 : \theta \le \theta_0$ 대 $H_1 : \theta > \theta_0$의 유의수준 $\alpha$인 균일최강력검정이고 크기가 $\alpha$이다.
   - (ii) (i)에서 $\gamma > 0$이면, 어떤 실수 $a$에 대해서도 기각역이 $\{T \ge a\}$인 검정의 $H_0 : \theta \le \theta_0$에 대한 크기는 $\alpha$가 아니다.
2. (이항분포와 포아송분포) 다음 두 모형은 (1)의 가정을 만족한다.
   - (i) $n$이 자연수이고 $\Theta = (0, 1)$이며 $p_\theta$가 이항분포 $b_{n,\theta}$이고 $T(x) = x$인 모형.
   - (ii) $\Theta = (0, \infty)$이고 포아송분포 $\psi_\lambda$에서 크기 $n$인 표본을 뽑는 모형과 $T = S_n$. 이때 $\lambda$에서 $S_n$은 포아송분포 $\psi_{n\lambda}$를 따른다.
3. (지수밀도) $\Theta = (0, \infty)$이고 $(0, \infty)$ 위의 지수밀도 $\gamma_{1,\lambda}$에서 크기 $n$인 표본을 뽑는 모형을 생각하자. $\lambda_0 > 0$이면 기각역이
   $$
   \Bigl\{S_n > \frac{\chi^2_{2n,\alpha}}{2\lambda_0}\Bigr\}
   $$
   인 검정은 $H_0 : \lambda \ge \lambda_0$ 대 $H_1 : \lambda < \lambda_0$의 유의수준 $\alpha$인 균일최강력검정이고 크기가 $\alpha$이다. $\lambda$에서 이 검정이 기각할 확률은, $\chi^2_{2n}$을 따르는 통계량이 $(\lambda/\lambda_0)\,\chi^2_{2n,\alpha}$보다 클 확률이다.
4. (정규분포의 평균, 한쪽) $\sigma > 0$을 정해 두고, 모수를 $\mu \in \mathbb{R}$로 하여 정규밀도 $\varphi_{\mu,\sigma^2}$에서 크기 $n$인 표본을 뽑는 모형을 생각하자. $\mu_0 \in \mathbb{R}$이라 하고 $\delta(\mu) = \sqrt{n}(\mu - \mu_0)/\sigma$로 두자.
   - (i) 기각역이 $R^+ = \{\overline{X}_n > \mu_0 + z_\alpha\sigma/\sqrt{n}\}$인 검정은 $H_0 : \mu \le \mu_0$ 대 $H_1 : \mu > \mu_0$의 유의수준 $\alpha$인 균일최강력검정이고 크기가 $\alpha$이다. $\mu$에서 기각할 확률은 $\Phi(\delta(\mu) - z_\alpha)$이다.
   - (ii) 기각역이 $R^- = \{\overline{X}_n < \mu_0 - z_\alpha\sigma/\sqrt{n}\}$인 검정은 $H_0 : \mu \ge \mu_0$ 대 $H_1 : \mu < \mu_0$의 유의수준 $\alpha$인 균일최강력검정이고 크기가 $\alpha$이다. $\mu$에서 기각할 확률은 $\Phi(-\delta(\mu) - z_\alpha)$이다.
   - (iii) (표본의 크기) $\mu_1 > \mu_0$이고 $0 < \beta < 1$이라 하자. (i)의 검정의 $\mu_1$에서의 검정력이 $1 - \beta$ 이상인 것은 정확히 $\sqrt{n}(\mu_1 - \mu_0)/\sigma \ge z_\alpha + z_\beta$일 때이다.
5. (정규분포의 평균, 양쪽) (4)의 모형에서 $H_0 : \mu = \mu_0$ 대 $H_1 : \mu \ne \mu_0$의 유의수준 $\alpha$인 균일최강력검정은 없다.
:::

:::english
Tests, size, level and uniformly most powerful (UMP) tests, monotone likelihood ratio and the threshold tests $\tau_{c,\gamma}$, models of samples, $\Phi$, $z_\alpha$ and $\chi^2_{k,\alpha}$ are those of the corresponding entries. For samples write $S_n = X_1 + \cdots + X_n$. Let $0 < \alpha < 1$.

1. Let $(p_\theta)$ be a discrete statistical model with $\Theta \subseteq \mathbb{R}$ and monotone likelihood ratio in $T$, where all values of $T$ are nonnegative integers. Let $\theta_0 \in \Theta$, and suppose some $\theta \in \Theta$ satisfies $\theta > \theta_0$. (i) There is exactly one nonnegative integer $c$ with $P_{\theta_0}(T > c) \le \alpha < P_{\theta_0}(T \ge c)$. Then $P_{\theta_0}(T = c) > 0$, and with $\gamma = (\alpha - P_{\theta_0}(T > c))/P_{\theta_0}(T = c)$ we have $0 \le \gamma < 1$, and $\tau_{c,\gamma}$ is a UMP test at level $\alpha$ for $H_0 : \theta \le \theta_0$ against $H_1 : \theta > \theta_0$, of size $\alpha$. (ii) If $\gamma > 0$ in (i), then for no real $a$ does the test with rejection region $\{T \ge a\}$ have size $\alpha$ for $H_0 : \theta \le \theta_0$.
2. The following models satisfy the assumptions of (1): (i) $\Theta = (0, 1)$, $p_\theta$ the binomial distribution $b_{n,\theta}$, and $T(x) = x$; (ii) samples of size $n$ from the Poisson distribution $\psi_\lambda$ with $\Theta = (0, \infty)$ and $T = S_n$, where $S_n$ follows $\psi_{n\lambda}$ at $\lambda$.
3. Consider samples of size $n$ from the exponential density $\gamma_{1,\lambda}$ on $(0, \infty)$ with $\Theta = (0, \infty)$, and let $\lambda_0 > 0$. The test with rejection region $\{S_n > \chi^2_{2n,\alpha}/(2\lambda_0)\}$ is a UMP test at level $\alpha$ for $H_0 : \lambda \ge \lambda_0$ against $H_1 : \lambda < \lambda_0$, of size $\alpha$. At $\lambda$ it rejects with the probability that a statistic following $\chi^2_{2n}$ exceeds $(\lambda/\lambda_0)\,\chi^2_{2n,\alpha}$.
4. Fix $\sigma > 0$ and consider samples of size $n$ from $\varphi_{\mu,\sigma^2}$ with parameter $\mu \in \mathbb{R}$. Let $\mu_0 \in \mathbb{R}$ and $\delta(\mu) = \sqrt{n}(\mu - \mu_0)/\sigma$. (i) The test with rejection region $R^+ = \{\overline{X}_n > \mu_0 + z_\alpha\sigma/\sqrt{n}\}$ is UMP at level $\alpha$ for $H_0 : \mu \le \mu_0$ against $H_1 : \mu > \mu_0$, of size $\alpha$, and rejects at $\mu$ with probability $\Phi(\delta(\mu) - z_\alpha)$. (ii) The test with rejection region $R^- = \{\overline{X}_n < \mu_0 - z_\alpha\sigma/\sqrt{n}\}$ is UMP at level $\alpha$ for $H_0 : \mu \ge \mu_0$ against $H_1 : \mu < \mu_0$, of size $\alpha$, and rejects at $\mu$ with probability $\Phi(-\delta(\mu) - z_\alpha)$. (iii) Let $\mu_1 > \mu_0$ and $0 < \beta < 1$. The test in (i) has power at least $1 - \beta$ at $\mu_1$ if and only if $\sqrt{n}(\mu_1 - \mu_0)/\sigma \ge z_\alpha + z_\beta$.
5. In the model of (4) there is no UMP test at level $\alpha$ for $H_0 : \mu = \mu_0$ against $H_1 : \mu \ne \mu_0$.
:::

## 직관

한쪽 물음에서는 의심하는 방향이 정해져 있습니다. 성공 확률이 $\theta_0$보다 큰지 묻는다면 성공이 많을수록 의심이 커지고, 그 순서는 대립가설의 어느 모수를 떠올려도 같습니다. 그래서 문턱 하나로 모든 모수에 가장 좋은 검정이 됩니다.

양쪽 물음에서는 떠올리는 모수에 따라 의심스러운 쪽이 반대입니다. 평균이 $\mu_0$보다 크다고 의심하면 표본평균이 큰 쪽만 기각역에 담는 것이 가장 좋고, 작다고 의심하면 작은 쪽만 담는 것이 가장 좋습니다. 검정 하나가 두 가지를 다 할 수는 없습니다. 양쪽을 나누어 담는 z검정은 어느 쪽에서도 으뜸은 아니지만 양쪽 모두에서 쓸 만합니다.

이산형에서는 확률이 덩어리로 붙어 있어 문턱을 한 칸 옮길 때마다 기각할 확률이 훌쩍 뜁니다. 유의수준이 두 값 사이에 있으면 경계의 점에서 임의화하여 맞추거나, 한 칸 물러나 유의수준보다 작은 크기로 만족해야 합니다.

## 증명

:::idea
한쪽 검정은 모두 단조 우도비를 확인하고 카를린–루빈 정리를 쓰는 일입니다. 남는 것은 $\theta_0$에서의 확률을 이미 아는 분포로 셈하여 문턱을 정하는 일입니다. (5)는 균일최강력검정이 있다면 $\overline{X}_n$이 아주 큰 곳에서 한 방향의 요구로는 거의 $1$, 반대 방향의 요구로는 거의 $0$이어야 한다는 모순에서 나옵니다.
:::

:::hint[힌트 1]
(3)에서 $\lambda$가 커지면 $S_n$은 작아지는 쪽으로 움직입니다. $T = -S_n$으로 두면 카를린–루빈 정리의 어느 번호를 쓸 수 있나요?
:::

:::hint[힌트 2]
(5)에서 $\mu_1 > \mu_0$과 $\mu_2 < \mu_0$을 하나씩 골라, 두 단순가설의 최강력검정에 관한 필요조건을 두 번 쓰세요.
:::

:::proof
**1의 증명.** (i): $c = 0, 1, 2, \dots$에 대하여 $a_c = P_{\theta_0}(T \ge c)$로 두면 $a_0 = 1$이고 $a_{c+1} = P_{\theta_0}(T > c) \le a_c$이다. 사건 $\{T \ge c\}$는 $c$가 커지면 줄어들고 교집합이 공집합이므로 [[properties-of-probability|확률의 기본 성질]]의 (8)에 의해 $a_c$는 $0$으로 수렴한다. 따라서 $\alpha < a_c$인 $c$는 $0$을 포함하고 유한 개이다. 진술의 조건은 $a_{c+1} \le \alpha < a_c$이고, $a_c$가 단조감소이므로 이것은 $c$가 $\alpha < a_c$인 가장 큰 정수라는 것과 같다. $P_{\theta_0}(T = c) = a_c - a_{c+1} > 0$이고 $0 \le \alpha - a_{c+1} < a_c - a_{c+1}$이므로 $0 \le \gamma < 1$이다. $\mathbb{E}_{\theta_0}(\tau_{c,\gamma}) = a_{c+1} + \gamma P_{\theta_0}(T = c) = \alpha > 0$이므로 카를린–루빈 정리의 (3)의 (i)을 쓰면 된다.

(ii): 실수 $a$에 대하여 $T \ge a$인 것은 $a$ 이상이고 $0$ 이상인 가장 작은 정수 $m$에 대하여 $T \ge m$인 것과 같다. $\{T \ge m\}$의 지시함수는 $\tau_{m,1}$이고, 같은 정리의 (2)의 (ii)에 의해 검정력 함수가 단조증가이므로 크기는 $\theta_0$에서의 값 $a_m$이다. $\gamma > 0$이면 $a_{c+1} < \alpha < a_c$이므로, $m \le c$이면 $a_m > \alpha$이고 $m \ge c + 1$이면 $a_m < \alpha$이다.

**2의 증명.** [[exponential-family|지수족]]의 (5)에 의해 [[binomial-distribution|이항분포]]는 $\eta = \ln(\theta/(1 - \theta))$, [[poisson-distribution|포아송분포]]는 $\eta = \ln\lambda$를 자연모수로 하고 $T(x) = x$를 자연통계량으로 하는 지수족이다. 두 $\eta$는 모두 모수에 관해 단조증가이다. 따라서 카를린–루빈 정리의 (1)의 (ii)에 의해 (i)의 모형은 $x$에 관한, (ii)의 모형은 $S_n$에 관한 단조 우도비를 갖는다. $S_n$의 분포는 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)이다. $\Theta$는 가장 큰 원소가 없는 열린구간이므로 $\theta_0$보다 큰 모수가 있다.

**3의 증명.** $x > 0$에서 [[gamma-and-beta-densities|감마밀도]] $\gamma_{1,\lambda}(x)$는 $\lambda\exp\bigl(\lambda \cdot (-x)\bigr)$이므로, 카를린–루빈 정리의 (1)의 (ii)에 의해 표본의 모형은 $T = -S_n$에 관한 단조 우도비를 갖는다. [[chi-squared-distribution|카이제곱분포]]의 (4)의 (ii)에 의해 $\lambda$에서 $2\lambda S_n$은 $\chi^2_{2n}$을 따른다. $b = \chi^2_{2n,\alpha}$로 두면 기각역은 $c = -b/(2\lambda_0)$에 대한 $\{T < c\}$이다. $\lambda$에서 이것은 $2\lambda S_n > (\lambda/\lambda_0)\,b$인 사건이고, $\lambda = \lambda_0$에서 그 확률은 분위수와 정확한 신뢰구간의 (1)의 (ii)에 의해 $\alpha$이다. $\{T = c\}$는 $\{S_n \ge -c\}$에서 $\{S_n > -c\}$를 뺀 사건이다. 따라서 카를린–루빈 정리의 (3)의 (ii)를 $\gamma = 0$으로 쓰면 된다.

**4의 증명.** [[normal-distribution|정규분포]]의 (4)와 (2)에 의해 $\mu$에서 $\overline{X}_n$은 $N(\mu, \sigma^2/n)$을 따르고
$$
Z_\mu = \frac{\sqrt{n}(\overline{X}_n - \mu)}{\sigma}
$$
는 $N(0, 1)$을 따른다. $\sqrt{n}(\overline{X}_n - \mu_0)/\sigma = Z_\mu + \delta(\mu)$이다.

(i): $x \in R^+$인 것은 $Z_\mu > z_\alpha - \delta(\mu)$일 때이므로 그 확률은 $1 - \Phi(z_\alpha - \delta(\mu)) = \Phi(\delta(\mu) - z_\alpha)$이다. $\mu = \mu_0$에서는 $1 - \Phi(z_\alpha) = \alpha$이다. 지수족의 (6)의 (ii)에 의해 관측값 하나의 모형은 $\eta = \mu/\sigma^2$과 $T(x) = x$로 표현되는 지수족이므로, 표본의 모형은 $S_n$에 관한 단조 우도비를 갖는다. $S_n = n\overline{X}_n$이므로 두 통계량은 점들을 같은 순서로 늘어놓고, 따라서 $\overline{X}_n$에 관해서도 그렇다. $\overline{X}_n$이 정해진 실수와 같다는 것은 사건이므로 카를린–루빈 정리의 (3)의 (i)을 $\gamma = 0$으로 쓰면 된다.

(ii): $x \in R^-$인 것은 $Z_\mu < -z_\alpha - \delta(\mu)$일 때이고, $\Phi$가 연속이므로 그 확률은 $\Phi(-\delta(\mu) - z_\alpha)$이다. $\mu = \mu_0$에서는 $\Phi(-z_\alpha) = \alpha$이다. 같은 정리의 (3)의 (ii)를 쓰면 된다.

(iii): (i)에 의해 검정력은 $\Phi(\delta(\mu_1) - z_\alpha)$이고 $1 - \beta = \Phi(z_\beta)$이다. $\Phi$는 순증가이므로 검정력이 $1 - \beta$ 이상인 것은 $\delta(\mu_1) - z_\alpha \ge z_\beta$와 같다.

**5의 증명.** $\tau$가 그런 균일최강력검정이라 하자. $\mu_2 < \mu_0 < \mu_1$인 $\mu_1$, $\mu_2$를 고른다. 가설과 검정의 (6)의 (ii)에 의해 $\tau$는 $H_0 : \mu = \mu_0$ 대 $H_1 : \mu = \mu_1$에서도, $H_1 : \mu = \mu_2$에서도 유의수준 $\alpha$인 최강력검정이다. $\mu$에서의 표본의 밀도를 $f_\mu$로 쓰자. [[likelihood-ratio-test|우도비 검정과 t검정]]의 (4)의 증명에 있는 식을 나누면
$$
\begin{aligned}
&\frac{f_{\mu_1}}{f_{\mu_0}} = \exp\Bigl(\frac{n(\mu_1 - \mu_0)}{\sigma^2} \\
&\quad \cdot \Bigl(\overline{X}_n - \frac{\mu_0 + \mu_1}{2}\Bigr)\Bigr)
\end{aligned}
$$
이다. 이것은 $\overline{X}_n$에 관해 순증가이므로, $\overline{X}_n = \mu_0 + z_\alpha\sigma/\sqrt{n}$일 때의 값을 $k_1$이라 하면 $R^+ = \{f_{\mu_1} > k_1 f_{\mu_0}\}$이다. 곧 $\chi_{R^+}$는 문턱이 $k_1$인 네이만–피어슨 꼴이고 $\mu_0$에서 기각할 확률이 $\alpha$이다. 마찬가지로 $\mu_2$에 대한 비는 $\overline{X}_n$에 관해 순감소이고, $\overline{X}_n = \mu_0 - z_\alpha\sigma/\sqrt{n}$일 때의 값을 $k_2$라 하면 $R^- = \{f_{\mu_2} > k_2 f_{\mu_0}\}$이다.

$m$을 $\mu_0 + z_\alpha\sigma/\sqrt{n}$과 $\mu_0 - z_\alpha\sigma/\sqrt{n}$ 가운데 작지 않은 수라 하고 $W = \{\overline{X}_n > m\}$으로 두자. $W$에서는 $\chi_{R^+} = 1$, $\chi_{R^-} = 0$이고, $f_{\mu_1} \ne k_1 f_{\mu_0}$, $f_{\mu_2} \ne k_2 f_{\mu_0}$이다. [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (4)의 (ii)에 의해 $\tau(x) \ne 1$인 $x \in W$ 전체의 집합과 $\tau(x) \ne 0$인 $x \in W$ 전체의 집합은 모두 상자마다 영집합이다. $f_{\mu_0}\chi_W\tau$는 앞의 집합 밖에서 $f_{\mu_0}\chi_W$와 같고 뒤의 집합 밖에서 $0$과 같다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)에 의해
$$
P_{\mu_0}(W) = \int_{\mathbb{R}^n} f_{\mu_0}\,\chi_W\,\tau = 0
$$
이다. 그러나 $P_{\mu_0}(W) = 1 - \Phi\bigl(\sqrt{n}(m - \mu_0)/\sigma\bigr) > 0$이므로 모순이다.
:::

## 예시와 반례

:::example[포아송 표본에서 유의수준 1/20 맞추기]
어떤 사고가 한 달에 평균 $1/2$번 일어난다고 알려져 있습니다. 넉 달을 보고 평균이 늘었는지 알아봅시다. 달마다의 횟수를 포아송분포에서 뽑은 크기 $4$인 표본으로 보고 $H_0 : \lambda \le 1/2$로 두면, $\lambda = 1/2$에서 $S_4$는 $\psi_2$를 따릅니다. 셈해 보면
$$
\begin{aligned}
P_{1/2}(S_4 \ge 6) &\approx 0.0166, \\
P_{1/2}(S_4 \ge 5) &\approx 0.0527
\end{aligned}
$$
이므로 $c = 5$이고 $\gamma$는 약 $0.926$입니다. 여섯 번 이상이면 기각하고, 꼭 다섯 번이면 확률 $0.926$으로 기각하는 것이 유의수준 $1/20$인 균일최강력검정입니다. 임의화가 싫어서 여섯 번 이상일 때만 기각하면 크기가 약 $0.0166$으로 줄고, 그만큼 검정력도 잃습니다.
:::

:::example[부품 하나의 수명으로 하는 검정]
수명이 지수밀도 $\gamma_{1,\lambda}$를 따르는 부품이 있고, 평균 수명 $1/\lambda$가 $1/\lambda_0$보다 긴지 알고 싶습니다. 관측값 하나($n = 1$)이면 $\chi^2_{2,\alpha} = -2\ln\alpha$이므로 (3)의 기각역은 $\{x > -\ln\alpha/\lambda_0\}$입니다. $\lambda$에서 기각할 확률은
$$
\exp\Bigl(\frac{\lambda}{\lambda_0}\ln\alpha\Bigr)
$$
입니다. $\alpha = 1/25$이고 평균 수명이 두 배, 곧 $\lambda = \lambda_0/2$이면 검정력은 $1/5$입니다. 부품 하나만 보고는 평균 수명이 두 배로 늘어도 다섯 번에 네 번은 알아차리지 못합니다. 그래도 관측값 하나를 쓰는 유의수준 $1/25$인 검정 가운데 이보다 나은 것은 없습니다.
:::

:::example[양쪽 z검정이 치르는 값]
(4)의 모형에서 유의수준이 $1/20$이고 $\delta(\mu) = 2$인 $\mu$를 생각합시다. 한쪽 검정 $R^+$의 검정력은 약 $0.64$이고, [[likelihood-ratio-test|양쪽 z검정]]의 검정력은 약 $0.52$입니다. $\delta(\mu) = -2$이면 양쪽 z검정의 검정력은 그대로 약 $0.52$이지만 $R^+$의 검정력은 $0.001$보다 작습니다. 양쪽 검정은 방향을 모르는 대신 어느 방향에서나 조금씩 손해를 봅니다.
:::

:::counterexample[임의화하지 않으면 맞출 수 없는 유의수준이 있다]
동전을 세 번 던지는 이항분포 $b_{3,\theta}$에서 $H_0 : \theta = 1/2$라 합시다. $\{0, 1, 2, 3\}$의 부분집합의 확률은 모두 $1/8$의 정수배입니다. 따라서 기각역을 어떻게 잡아도 크기가 꼭 $1/20$인 임의화하지 않은 검정은 없고, 크기가 $1/20$ 이하인 임의화하지 않은 검정은 결코 기각하지 않는 검정뿐입니다. (1)의 검정은 $c = 3$, $\gamma = 2/5$입니다. 세 번 모두 앞면일 때 확률 $2/5$로 기각합니다.
:::

## 확인 질문

:::check[이항분포에서 양쪽 가설의 균일최강력검정이 없다는 것도 (5)에서 나오나요?]
(5)는 정규분포에 관한 것이므로 그대로는 나오지 않습니다. 같은 생각은 쓸 수 있습니다. $\theta > \theta_0$에 가장 좋은 검정과 $\theta < \theta_0$에 가장 좋은 검정이 이산형의 필요조건으로 정해지는 점에서 서로 다른 값을 요구하는지 보면 됩니다. 이산형에서는 영집합을 뺄 필요가 없습니다.
:::

:::check[(4)에서 표본을 네 배로 늘리면 무엇이 달라지나요?]
$\delta(\mu)$가 두 배가 됩니다. 크기는 $\alpha$ 그대로이고, $\mu > \mu_0$인 모든 $\mu$에서 $R^+$의 검정력이 커집니다. $\mu_0$과의 거리가 절반인 $\mu$에서도 앞과 같은 검정력을 얻는다고 읽을 수도 있습니다.
:::

:::check[(5)의 증명에서 α 가 1/2 이상이면 무엇이 달라지나요?]
$z_\alpha \le 0$이므로 $R^+$와 $R^-$가 겹치거나($\alpha > 1/2$) 경계만 빼고 서로 여집합이 됩니다($\alpha = 1/2$). 그래도 $\overline{X}_n > m$인 곳은 $R^+$에는 들고 $R^-$에는 들지 않으므로 증명은 그대로 통합니다.
:::
