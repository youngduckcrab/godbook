---
title: 사후분포와 켤레 사전밀도
title_en: Posterior Densities and Conjugate Priors
aliases: [사전밀도, 사후밀도, 사전분포, 사후분포, 켤레 사전분포, 켤레족, 베이즈 추론, 베타-이항 모형, 감마-포아송 모형, 정규-정규 모형, prior density, posterior density, prior distribution, posterior distribution, conjugate prior, conjugate family, beta-binomial, gamma-Poisson, normal-normal, Bayesian inference]
kind: theorem
field: statistics
msc: ["62F15", "62C10"]
level: undergrad
summary: 모수 집합 위에 밀도를 하나 두고, 자료를 본 뒤 그 밀도를 베이즈 정리로 고친 것을 사후밀도라 한다. 표본공간이 가산집합일 때와 열린집합일 때에 자료의 주변분포와 사후밀도가 정해지는 조건을 적고, 모수에 관한 적분과 표본에 관한 합이나 적분의 순서를 바꾸어도 됨을 증명한다. 이항분포와 베타밀도, 포아송분포와 감마밀도, 분산을 아는 정규분포와 정규밀도에서 사후밀도가 같은 꼴로 남음을 계산하고, 사후평균이 사전평균과 표본평균의 가중평균임을 보인다.
requires: [statistical-model, integral-on-an-open-set, decreasing-limits-of-integrals, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, gamma-and-beta-densities, normal-distribution, binomial-distribution, poisson-distribution, discrete-probability-space, bayes-theorem, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, countably-infinite-set, gamma-function, factorization-theorem]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "19.1절, Definition 19.1, 19.2 (p.161); 19.2절, Theorem 19.8, Corollary 19.9, Theorem 19.11 (p.162), Theorem 19.13 (p.163)"
    checked: original
    note: "Definition 19.1 이 사전밀도, 사후밀도, 주변우도를, Definition 19.2 가 켤레족을 정한다. Theorem 19.8 과 Corollary 19.9 가 (6), Theorem 19.11 이 (8), Theorem 19.13 이 (7)이다. 출처의 증명은 모수에 관계없는 인수나 항을 버리고 적는다. 이 항목은 주변질량도 적고, 적분이 정해지는 조건과 순서를 바꾸는 근거를 (1)–(3)에 따로 적는다."
  - ref: statproofbook
    loc: "P/bin-post (Posterior distribution for binomial observations); P/poiss-post (Posterior distribution for Poisson-distributed data); P/ugkv-post (Posterior distribution for the univariate Gaussian with known variance)"
    checked: original
    note: "세 켤레 관계를 하나씩 계산한다. (6), (7), (8)의 사후밀도와 같은 결과이다. 정규분포의 증명은 분산 대신 그 역수인 정밀도로 적는다."
  - ref: guney-theory-of-statistics
    loc: "19.1절 Definition 19.6 (p.162); 19.2절 Remark 19.12 (p.163); 19.3절 Example 19.21 (p.164), Example 19.24 (p.165); 19.7절 Exercise 19.1 (p.172, 풀이 p.233–234), Exercise 19.6 (p.173, 풀이 p.234); 부록 A.5 (p.219)"
    checked: original
    note: "Example 19.21 은 이항 자료에서 사후평균이 사전평균과 표본의 비율의 가중평균임을 수로 보이고, 예시 '동전을 여섯 번 던진 자료'가 같은 계산을 다른 수로 한다. Remark 19.12 는 사후밀도의 정밀도가 사전밀도와 자료의 정밀도의 합이고 사후평균이 정밀도로 무게를 준 평균이라고 적으며, Example 19.24 는 그 수치 예이다. (8)이 이것이다. Exercise 19.1 은 (7)의 사후평균을 가중평균으로 적게 하고, Exercise 19.6 은 관측이 하나일 때 (7)의 주변질량이 음이항분포임을 보이게 한다. Definition 19.6 은 적분이 무한대인 사전 무게도 사후밀도가 정해지면 쓴다고 적는다. 반례 '적분이 유한하지 않은 사전 무게'가 사후밀도도 정해지지 않는 경우를 든다. 부록 A.5 는 켤레 관계의 표이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "7강 2절 Bayesian updating (p.1–3), 2.1절과 Example 2 (p.3–4), Remark 1 (p.4), 2.2절 Conjugate Classes (p.4–5)"
    checked: original
    note: "p.2 가 주변밀도와 사후밀도의 식이고, 2.2절이 켤레족의 정의이다. Example 1 은 균등한 사전밀도에서 베르누이 표본의 사후밀도가 베타밀도임을 셈하고, 사후평균을 표본의 비율과 사전평균의 가중평균으로 적는다. (6)의 a = b = 1 인 경우이다. Example 2 는 정규–정규의 사후밀도를 제곱을 완성해 얻고, 표본이 커지면 사전밀도의 영향이 사라진다고 적는다. (8)과 확인 질문 '(8)에서 표본이 커지면 사후밀도는 어떻게 되나요?'가 이것이다. Remark 1 은 사전분포가 0 을 준 모수의 집합에는 자료가 아무리 커도 사후분포가 0 을 준다고 적고, 예시 '균등분포의 모수와 사후밀도가 없는 관측값'이 같은 사실을 쓴다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.2절 Continuous Conditional Probability, Example 4.23 (p.168–170)"
    checked: original
    note: "약의 효과가 있을 확률에 베타밀도를 주고 이항 자료를 본 뒤의 밀도를 셈한다. (6)의 사후밀도와 주변질량, 사후평균이 여기에 있다. 출처는 사전밀도, 사후밀도라는 말 대신 실험 전과 후의 밀도로 적는다."
  - ref: statproofbook
    loc: "D/prior-conj (Conjugate and non-conjugate prior distribution)"
    checked: original
    note: "사후분포가 사전분포와 같은 족에 들면 그 사전분포를 켤레라고 부른다는 정의이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$는 [[statistical-model|통계모형과 통계량]]의 것이다. 상자마다 적분가능과 $\int_\Theta f$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 단면 조건과 $x \frown \theta$, $\mathcal{X} \frown \Theta$는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이다. 밀도와 $\Theta$의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 밀도의 평균은 항등함수의 [[expectation-with-respect-to-a-density|기댓값]]이다. 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이고, $[0, \infty]$는 [[extended-nonnegative-reals]]의 것이다. $\gamma_{a,\lambda}$, $\beta_{a,b}$, $\operatorname{Beta}(a, b)$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것, $\varphi_{\mu,\sigma^2}$는 [[normal-distribution|정규분포]]의 것, $b_{n,\theta}$는 [[binomial-distribution|이항분포]]의 것, $\psi_\theta$는 [[poisson-distribution|포아송분포]]의 것, $\Gamma$는 [[gamma-function|감마함수]]의 것이다.

$d$는 자연수, $\Theta$는 $\mathbb{R}^d$의 공집합이 아닌 열린집합이고, $(p_\theta)$는 모수 집합이 $\Theta$이고 표본공간이 $\mathcal{X}$인 통계모형이다. $\Theta$가 $\mathbb{R}$의 열린집합이면 열린집합 위의 적분 항목의 약속대로 $\mathbb{R}^1$의 열린집합으로 읽는다.

**사전밀도와 적분 조건.** $\Theta$ 위의 밀도 $\rho$를 모수의 분포로 보고 쓸 때 **사전밀도**(prior density)라 한다. 다음이 성립할 때 $\rho$가 $(p_\theta)$에 대한 **적분 조건**을 만족한다고 하자. 이 이름은 이 항목에서 쓰려고 정한 것이다.

- 이산형이면, 모든 $x \in \mathcal{X}$에서 $\theta$에서의 값이 $p_\theta(x)$인 함수가 $\Theta$에서 상자마다 적분가능하다.
- 연속형이면, $x \frown \theta$에서의 값이 $p_\theta(x)\rho(\theta)$인 함수 $j : \mathcal{X} \frown \Theta \to \mathbb{R}$가 단면 조건을 만족한다.

**주변값과 사후밀도.** $\rho$가 적분 조건을 만족하면 $x \in \mathcal{X}$마다
$$
m(x) = \int_\Theta p_\theta(x)\rho(\theta)\,d\theta
$$
는 $0$ 이상인 실수이다. $m$을 $\rho$에 대한 **주변질량**(이산형) 또는 **주변밀도**(연속형)라 한다. $m(x) > 0$인 $x$에서
$$
\rho_x(\theta) = \frac{p_\theta(x)\rho(\theta)}{m(x)}
$$
로 정한 함수 $\rho_x : \Theta \to \mathbb{R}$를 $x$를 본 뒤의 **사후밀도**(posterior density)라 한다. $m(x) = 0$인 $x$에는 사후밀도를 정하지 않는다. $\Theta$ 위의 밀도들의 집합 $\mathcal{P}$가 $(p_\theta)$에 대한 **켤레족**(conjugate family)이라는 것은, 모든 $\rho \in \mathcal{P}$가 적분 조건을 만족하고 $m(x) > 0$인 모든 $x$에서 $\rho_x \in \mathcal{P}$라는 뜻이다.

다음이 성립한다. (1), (2), (4), (5)에서 $\rho$는 적분 조건을 만족하는 사전밀도이다.

1. (사후밀도) $m(x) > 0$이면 $\rho_x$는 $\Theta$ 위의 밀도이다. $\rho(\theta) = 0$이면 $\rho_x(\theta) = 0$이다. 모든 $\theta$에서 $p_\theta(x) > 0$이면 $m(x) > 0$이다.
2. (적분의 순서)
   - (i) 이산형이라 하자. $f : \mathcal{X} \times \Theta \to [0, \infty)$에 대하여, 모든 $x$에서 $\theta$에서의 값이 $f(x, \theta)$인 함수가 상자마다 적분가능하고, 모든 $\theta$에서 $\sum_{x \in \mathcal{X}} f(x, \theta) < \infty$이며, 이 합을 값으로 하는 $\theta$의 함수도 상자마다 적분가능하면, $[0, \infty]$에서
     $$
     \begin{aligned}
     &\sum_{x \in \mathcal{X}} \int_\Theta f(x, \theta)\,d\theta \\
     &\quad = \int_\Theta \sum_{x \in \mathcal{X}} f(x, \theta)\,d\theta
     \end{aligned}
     $$
     이다.
   - (ii) 이산형이면 $(\mathcal{X}, m)$은 [[discrete-probability-space|이산 확률공간]]이다.
   - (iii) 연속형이면 $j$는 $\mathcal{X} \frown \Theta$ 위의 밀도이고, $m$과 $\rho$는 그 두 주변밀도이다. 특히 $m$은 $\mathcal{X}$ 위의 밀도이다.
3. (적분 조건의 확인)
   - (i) 이산형이고 모든 $x$에서 $p_\theta(x)$가 $\theta$에 관해 연속이면, $\Theta$ 위의 모든 밀도가 적분 조건을 만족한다.
   - (ii) 연속형이고, $x \frown \theta$에서의 값이 $p_\theta(x)$인 함수가 $\mathcal{X} \frown \Theta$에서 연속이라 하자. $\mathcal{X}$의 모든 점 $q$에 대하여, $q \in \operatorname{Int} B$이고 $B \subseteq \mathcal{X}$인 비퇴화 닫힌 상자 $B$와 실수 $C$가 있어 모든 $x \in B$와 $\theta \in \Theta$에서 $p_\theta(x) \le C$라 하자. 그러면 $\Theta$ 위의 모든 밀도가 적분 조건을 만족한다. 더욱이 $\rho$가 연속이면 $m$은 연속이다.
4. (베이즈 정리) $x \in \mathcal{X}$이고 $m(x) > 0$이라 하자. $N$이 자연수이고 $B_1, \dots, B_N$이 서로소이며 합집합이 $\Theta$인 $\Theta$의 사건이고, 모든 $i$에서 $w_i = \int_\Theta \chi_{B_i}\rho > 0$이라 하자. $\rho_x$에 관한 $B_k$의 확률은
   $$
   \begin{gathered}
   \frac{w_k\,m_k(x)}{\sum_{i=1}^{N} w_i\,m_i(x)}, \\
   m_i(x) = \int_\Theta \frac{\chi_{B_i}(\theta)}{w_i}p_\theta(x)\rho(\theta)d\theta
   \end{gathered}
   $$
   이다. 이산형이면 이것은 $(i, y)$에서의 값이 $w_i\,m_i(y)$인 $\{1, \dots, N\} \times \mathcal{X}$ 위의 이산 확률공간에서, 둘째 자리가 $x$라는 사건이 주어졌을 때 첫째 자리가 $k$일 조건부 확률이다.
5. (인수분해) $S$가 집합이고, $T : \mathcal{X} \to S$, $g : \Theta \times S \to [0, \infty)$, $h : \mathcal{X} \to [0, \infty)$가 있어 모든 $\theta$와 $x$에서 $p_\theta(x) = g(\theta, T(x))\,h(x)$라 하자. $m(x) > 0$, $m(y) > 0$이고 $T(x) = T(y)$이면 $\rho_x = \rho_y$이다. 이산형에서 이런 $(g, h)$는 [[factorization-theorem|인수분해 정리]]의 인수분해이다.
6. (이항분포와 베타밀도) $n$이 자연수이고 $\Theta = (0, 1)$, $\mathcal{X} = \{0, \dots, n\}$, $p_\theta = b_{n,\theta}$라 하자. $a$, $b$가 양의 실수이고 $\rho = \beta_{a,b}$이면, 모든 $x$에서
   $$
   \begin{aligned}
   &m(x) = \frac{C(n, x)}{\operatorname{Beta}(a, b)} \\
   &\qquad\quad \cdot \operatorname{Beta}(a + x, b + n - x), \\
   &\rho_x = \beta_{a+x,\,b+n-x}
   \end{aligned}
   $$
   이다. 사후밀도의 평균은
   $$
   \begin{aligned}
   &\frac{a + x}{a + b + n} \\
   &\quad = \frac{a + b}{a + b + n}\cdot\frac{a}{a + b} \\
   &\qquad + \frac{n}{a + b + n}\cdot\frac{x}{n}
   \end{aligned}
   $$
   이다. 베르누이 분포의 크기 $n$인 표본의 모형에서는, $s = x(1) + \cdots + x(n)$으로 두면 $\rho_x = \beta_{a+s,\,b+n-s}$이다.
7. (포아송분포와 감마밀도) $\Theta = (0, \infty)$이고, 포아송분포 $\psi_\theta$의 크기 $n$인 표본의 모형을 생각하자. $a$, $\lambda$가 양의 실수이고 $\rho = \gamma_{a,\lambda}$이면, 모든 $x$에서 $s = x(1) + \cdots + x(n)$으로 두어
   $$
   \begin{gathered}
   m(x) = \frac{\lambda^a\,\Gamma(a+s)}{\Gamma(a)\,(\lambda+n)^{a+s}\,D}, \\
   D = x(1)! \cdots x(n)!, \\
   \rho_x = \gamma_{a+s,\,\lambda+n}
   \end{gathered}
   $$
   이다. 사후밀도의 평균은
   $$
   \begin{aligned}
   &\frac{a + s}{\lambda + n} \\
   &\quad = \frac{\lambda}{\lambda + n}\cdot\frac{a}{\lambda} + \frac{n}{\lambda + n}\cdot\frac{s}{n}
   \end{aligned}
   $$
   이다.
8. (분산을 아는 정규분포와 정규밀도) $\sigma$, $\tau$가 양의 실수, $\mu_0$이 실수이고 $\Theta = \mathbb{R}$라 하자. 정규밀도 $\varphi_{\theta,\sigma^2}$의 크기 $n$인 표본의 모형에서 $\rho = \varphi_{\mu_0,\tau^2}$이면, $\rho$는 적분 조건을 만족하고 $m$은 연속이며 값이 모두 양수이다. $x \in \mathbb{R}^n$의 성분의 평균을 $\bar{x}$로 쓰고
   $$
   \begin{gathered}
   \frac{1}{\kappa^2} = \frac{1}{\tau^2} + \frac{n}{\sigma^2}, \\
   \mu_x = \kappa^2\Bigl(\frac{\mu_0}{\tau^2} + \frac{n\bar{x}}{\sigma^2}\Bigr)
   \end{gathered}
   $$
   로 양수 $\kappa$와 실수 $\mu_x$를 정하면 $\rho_x = \varphi_{\mu_x,\kappa^2}$이다. $\kappa$는 $x$에 따르지 않고, 사후밀도의 평균 $\mu_x$는 $\mu_0$과 $\bar{x}$의 가중평균이다.

(6)–(8)에 의해 베타밀도 전체, 감마밀도 전체, 정규밀도 전체는 각각 그 모형에 대한 켤레족이다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, and the sample model with $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$ are those of the entry on statistical models. Integrable on every box and $\int_\Theta f$ are those of the entry on the integral on an open set; the section condition, $x \frown \theta$ and $\mathcal{X} \frown \Theta$ are those of the entry on iterated integrals on open sets. Densities and the events of $\Theta$ are those of the entry on probability densities on an open set, and the mean of a density is the expectation of the identity function. Sums of nonnegative terms over a set are those of the entry of that name, and $[0, \infty]$ is the set of extended nonnegative reals. The symbols $\gamma_{a,\lambda}$, $\beta_{a,b}$, $\operatorname{Beta}(a, b)$ are those of the entry on gamma and beta densities, $\varphi_{\mu,\sigma^2}$ that of the entry on the normal distribution, $b_{n,\theta}$ and $\psi_\theta$ those of the entries on the binomial and the Poisson distribution, and $\Gamma$ is the gamma function.

Let $d$ be a natural number, $\Theta$ a nonempty open subset of $\mathbb{R}^d$, and $(p_\theta)$ a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$. If $\Theta$ is an open subset of $\mathbb{R}$, it is read as an open subset of $\mathbb{R}^1$, following the convention of the entry on the integral on an open set.

**Prior densities and the integrability condition.** A density $\rho$ on $\Theta$ that is used as a distribution of the parameter is called a **prior density**. We say that $\rho$ satisfies the **integrability condition** for $(p_\theta)$ if the following holds. The name is chosen for use in this entry.

- For discrete type: for every $x \in \mathcal{X}$ the function whose value at $\theta$ is $p_\theta(x)$ is integrable on every box in $\Theta$.
- For continuous type: the function $j : \mathcal{X} \frown \Theta \to \mathbb{R}$ whose value at $x \frown \theta$ is $p_\theta(x)\rho(\theta)$ satisfies the section condition.

**Marginals and posterior densities.** If $\rho$ satisfies the integrability condition, then for each $x \in \mathcal{X}$
$$
m(x) = \int_\Theta p_\theta(x)\rho(\theta)\,d\theta
$$
is a nonnegative real number. We call $m$ the **marginal mass function** (discrete type) or the **marginal density** (continuous type) for $\rho$. For $x$ with $m(x) > 0$, the function $\rho_x : \Theta \to \mathbb{R}$ given by
$$
\rho_x(\theta) = \frac{p_\theta(x)\rho(\theta)}{m(x)}
$$
is called the **posterior density** after observing $x$. No posterior density is defined for $x$ with $m(x) = 0$. A set $\mathcal{P}$ of densities on $\Theta$ is a **conjugate family** for $(p_\theta)$ if every $\rho \in \mathcal{P}$ satisfies the integrability condition and $\rho_x \in \mathcal{P}$ for every $x$ with $m(x) > 0$.

The following hold. In (1), (2), (4) and (5), $\rho$ is a prior density satisfying the integrability condition.

1. (Posterior density) If $m(x) > 0$, then $\rho_x$ is a density on $\Theta$. If $\rho(\theta) = 0$, then $\rho_x(\theta) = 0$. If $p_\theta(x) > 0$ for every $\theta$, then $m(x) > 0$.
2. (Order of integration)
   - (i) Let the model be of discrete type. Let $f : \mathcal{X} \times \Theta \to [0, \infty)$ be such that for every $x$ the function whose value at $\theta$ is $f(x, \theta)$ is integrable on every box, $\sum_{x \in \mathcal{X}} f(x, \theta) < \infty$ for every $\theta$, and this sum, as a function of $\theta$, is also integrable on every box. Then in $[0, \infty]$
     $$
     \begin{aligned}
     &\sum_{x \in \mathcal{X}} \int_\Theta f(x, \theta)\,d\theta \\
     &\quad = \int_\Theta \sum_{x \in \mathcal{X}} f(x, \theta)\,d\theta.
     \end{aligned}
     $$
   - (ii) For discrete type, $(\mathcal{X}, m)$ is a discrete probability space.
   - (iii) For continuous type, $j$ is a density on $\mathcal{X} \frown \Theta$, and $m$ and $\rho$ are its two marginal densities. In particular $m$ is a density on $\mathcal{X}$.
3. (Checking the integrability condition)
   - (i) If the model is of discrete type and $p_\theta(x)$ is continuous in $\theta$ for every $x$, then every density on $\Theta$ satisfies the integrability condition.
   - (ii) Let the model be of continuous type and let the function whose value at $x \frown \theta$ is $p_\theta(x)$ be continuous on $\mathcal{X} \frown \Theta$. Suppose that for every point $q$ of $\mathcal{X}$ there are a nondegenerate closed box $B \subseteq \mathcal{X}$ with $q \in \operatorname{Int} B$ and a real number $C$ such that $p_\theta(x) \le C$ for all $x \in B$ and $\theta \in \Theta$. Then every density on $\Theta$ satisfies the integrability condition. If moreover $\rho$ is continuous, then $m$ is continuous.
4. (Bayes' theorem) Let $x \in \mathcal{X}$ with $m(x) > 0$. Let $N$ be a natural number and let $B_1, \dots, B_N$ be pairwise disjoint events of $\Theta$ with union $\Theta$ such that $w_i = \int_\Theta \chi_{B_i}\rho > 0$ for every $i$. The probability of $B_k$ with respect to $\rho_x$ is
   $$
   \begin{gathered}
   \frac{w_k\,m_k(x)}{\sum_{i=1}^{N} w_i\,m_i(x)}, \\
   m_i(x) = \int_\Theta \frac{\chi_{B_i}(\theta)}{w_i}p_\theta(x)\rho(\theta)d\theta.
   \end{gathered}
   $$
   For discrete type this is the conditional probability that the first coordinate is $k$ given that the second is $x$, in the discrete probability space on $\{1, \dots, N\} \times \mathcal{X}$ whose value at $(i, y)$ is $w_i\,m_i(y)$.
5. (Factorization) Let $S$ be a set and let $T : \mathcal{X} \to S$, $g : \Theta \times S \to [0, \infty)$, $h : \mathcal{X} \to [0, \infty)$ satisfy $p_\theta(x) = g(\theta, T(x))\,h(x)$ for all $\theta$ and $x$. If $m(x) > 0$, $m(y) > 0$ and $T(x) = T(y)$, then $\rho_x = \rho_y$. For discrete type such a pair $(g, h)$ is a factorization in the sense of the entry on the factorization theorem.
6. (Binomial distribution and beta densities) Let $n$ be a natural number, $\Theta = (0, 1)$, $\mathcal{X} = \{0, \dots, n\}$ and $p_\theta = b_{n,\theta}$. If $a$, $b$ are positive real numbers and $\rho = \beta_{a,b}$, then for every $x$
   $$
   \begin{aligned}
   &m(x) = \frac{C(n, x)}{\operatorname{Beta}(a, b)} \\
   &\qquad\quad \cdot \operatorname{Beta}(a + x, b + n - x), \\
   &\rho_x = \beta_{a+x,\,b+n-x}.
   \end{aligned}
   $$
   The mean of the posterior density is
   $$
   \begin{aligned}
   &\frac{a + x}{a + b + n} \\
   &\quad = \frac{a + b}{a + b + n}\cdot\frac{a}{a + b} \\
   &\qquad + \frac{n}{a + b + n}\cdot\frac{x}{n}.
   \end{aligned}
   $$
   In the sample model of size $n$ of the Bernoulli distribution, $\rho_x = \beta_{a+s,\,b+n-s}$ with $s = x(1) + \cdots + x(n)$.
7. (Poisson distribution and gamma densities) Let $\Theta = (0, \infty)$ and consider the sample model of size $n$ of the Poisson distribution $\psi_\theta$. If $a$, $\lambda$ are positive real numbers and $\rho = \gamma_{a,\lambda}$, then for every $x$, with $s = x(1) + \cdots + x(n)$,
   $$
   \begin{gathered}
   m(x) = \frac{\lambda^a\,\Gamma(a+s)}{\Gamma(a)\,(\lambda+n)^{a+s}\,D}, \\
   D = x(1)! \cdots x(n)!, \\
   \rho_x = \gamma_{a+s,\,\lambda+n}.
   \end{gathered}
   $$
   The mean of the posterior density is
   $$
   \begin{aligned}
   &\frac{a + s}{\lambda + n} \\
   &\quad = \frac{\lambda}{\lambda + n}\cdot\frac{a}{\lambda} + \frac{n}{\lambda + n}\cdot\frac{s}{n}.
   \end{aligned}
   $$
8. (Normal distribution with known variance and normal densities) Let $\sigma$, $\tau$ be positive real numbers, $\mu_0$ a real number and $\Theta = \mathbb{R}$. In the sample model of size $n$ of the normal density $\varphi_{\theta,\sigma^2}$, the prior $\rho = \varphi_{\mu_0,\tau^2}$ satisfies the integrability condition, and $m$ is continuous with all values positive. Write $\bar{x}$ for the mean of the coordinates of $x \in \mathbb{R}^n$ and define a positive number $\kappa$ and a real number $\mu_x$ by
   $$
   \begin{gathered}
   \frac{1}{\kappa^2} = \frac{1}{\tau^2} + \frac{n}{\sigma^2}, \\
   \mu_x = \kappa^2\Bigl(\frac{\mu_0}{\tau^2} + \frac{n\bar{x}}{\sigma^2}\Bigr).
   \end{gathered}
   $$
   Then $\rho_x = \varphi_{\mu_x,\kappa^2}$. Here $\kappa$ does not depend on $x$, and the mean $\mu_x$ of the posterior density is a weighted average of $\mu_0$ and $\bar{x}$.

By (6)–(8), the beta densities, the gamma densities and the normal densities are conjugate families for the respective models.
:::

## 직관

동전의 앞면이 나올 확률을 모른다고 합시다. 던져 보기 전에도 어떤 값이 그럴듯한지에 관한 생각은 있을 수 있습니다. 그 생각을 $(0, 1)$ 위의 밀도로 적은 것이 사전밀도입니다. 동전을 던져 자료 $x$를 얻으면, $x$가 나올 확률이 큰 모수에는 무게를 더 주고 작은 모수에는 덜 줍니다. 곧 $\rho(\theta)$에 우도 $p_\theta(x)$를 곱하고, 전체 적분이 $1$이 되도록 나눕니다. 이것이 사후밀도입니다.

모수를 유한 개의 조각으로 나누어 보면 이것은 [[bayes-theorem|베이즈 정리]] 그대로입니다((4)). 다만 모수 하나하나의 확률은 $0$이므로, 조각 대신 밀도로 적습니다.

사후밀도를 구할 때 어려운 것은 보통 나누는 수 $m(x)$입니다. 우도와 사전밀도를 $\theta$의 함수로 보았을 때 꼴이 같으면 곱해도 꼴이 그대로이고, 나누는 수도 이미 아는 적분이 됩니다. $\theta^x(1-\theta)^{n-x}$에 $\theta^{a-1}(1-\theta)^{b-1}$을 곱하면 지수만 더해집니다. 켤레족은 이렇게 자료를 보는 일이 몇 개의 수를 고치는 일로 바뀌는 사전밀도의 모임입니다.

(6)–(8)의 사후평균은 사전평균과 자료의 평균을 섞은 것입니다. 베타밀도에서 $a + b$는 사전밀도가 표본 몇 개만큼의 무게를 갖는지를 나타내고, 표본이 커지면 자료 쪽의 무게가 $1$에 가까워집니다.

## 증명

:::idea
사후밀도가 밀도인 것은 $m(x)$로 나눈 까닭이다. 주변질량의 합이 $1$이라는 것은 합과 적분의 순서를 바꾸는 일이고, 부분합이 늘어나는 함수열이므로 단조인 열의 극한으로 바꾼다. 연속형에서는 좌표 묶음의 순서를 바꾼 함수의 단면 적분이 $\rho(\theta)$로 저절로 정해진다. 켤레 관계는 곱을 정리해 $\theta$에 따르지 않는 수와 이미 아는 밀도의 곱으로 적은 뒤 적분하면 나온다.
:::

:::hint[힌트 1]
$\mathcal{X}$가 가산 무한이면 원소를 한 줄로 늘어놓고 처음 $N$개의 합을 $F_N(\theta)$라 하자. $F_N$은 $N$에 관해 단조증가이다.
:::

:::hint[힌트 2]
(6)–(8)에서는 $m(x)$를 먼저 계산하지 않아도 된다. $p_\theta(x)\rho(\theta) = c(x)q_x(\theta)$이고 $q_x$가 밀도이면 $m(x) = c(x)$이다.
:::

:::hint[힌트 3]
(8)에서는 $A(\theta - \mu_0)^2 + B(\theta - \bar{x})^2$을 $\theta$에 관해 완전제곱으로 적는다.
:::

:::proof
$m(x)$가 실수임을 먼저 본다. 이산형에서는 $0 \le p_\theta(x) \le 1$이고 $p_\theta(x)\rho(\theta)$는 상자마다 적분가능한 두 함수의 곱이므로 상자마다 적분가능하고, 그 적분은 $\int_\Theta \rho = 1$ 이하이다. 연속형에서는 단면 조건에 의해 $x$에서의 단면이 절대적분가능하다.

**1의 증명.** $\rho_x$는 상자마다 적분가능한 함수에 양수 $1/m(x)$를 곱한 것이고 값이 $0$ 이상이며 적분은 $m(x)/m(x) = 1$이다. 둘째 문장은 정의에서 나온다.

모든 $\theta$에서 $p_\theta(x) > 0$인데 $m(x) = 0$이라 하자. $f(\theta) = p_\theta(x)\rho(\theta)$로 두면 $0 \le f$이고 $\int_\Theta f = 0$이므로, [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $f$가 연속인 모든 점에서 $f(\theta) = 0$이고 따라서 $\rho(\theta) = 0$이다. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 $f$가 불연속인 점 전체는 $\Theta$의 상자마다 영집합이다. 열린집합 위의 적분의 (6)의 (iv)를 $\rho$와 상수함수 $0$에 쓰면 $\int_\Theta \rho = 0$이 되어 모순이다.

**2의 증명.** (i) $\mathcal{X}$가 유한집합이면 [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i)을 거듭 쓴 것이다. $\mathcal{X}$가 [[countably-infinite-set|가산 무한 집합]]이면 전단사 $e : \mathbb{N} \to \mathcal{X}$를 하나 정하고
$$
F_N(\theta) = \sum_{i=1}^{N} f(e(i), \theta)
$$
로 두자. $F_N$은 상자마다 적분가능하고 $0 \le F_N \le F_{N+1}$이다. [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (iv)와 (ii)에 의해 모든 $\theta$에서 $F_N(\theta)$는 $F(\theta) = \sum_{x \in \mathcal{X}} f(x, \theta)$로 수렴한다. $F$가 상자마다 적분가능하다고 가정했으므로 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)에 의해 $\int_\Theta F_N$은 $[0, \infty]$에서 단조증가하며 $\int_\Theta F$로 간다. 한편 $\int_\Theta F_N = \sum_{i=1}^{N} \int_\Theta f(e(i), \theta)\,d\theta$이고, 이것의 극한은 같은 항목의 (10)의 (iv)에 의해 $\sum_{x \in \mathcal{X}} \int_\Theta f(x, \theta)\,d\theta$이다.

(ii) $f(x, \theta) = p_\theta(x)\rho(\theta)$로 두면 $\sum_{x \in \mathcal{X}} f(x, \theta) = \rho(\theta)$이므로 (i)의 가정이 성립하고 $\sum_{x \in \mathcal{X}} m(x) = \int_\Theta \rho = 1$이다.

(iii) $\theta \frown x$에서의 값이 $j(x \frown \theta)$인 함수를 $j^\sigma : \Theta \frown \mathcal{X} \to \mathbb{R}$로 쓴다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (i)에 의해 $j^\sigma$는 상자마다 적분가능하다. $\theta$에서의 단면은 $x$에서의 값이 $p_\theta(x)\rho(\theta)$인 함수이고, $p_\theta$가 $\mathcal{X}$ 위의 밀도이므로 그 적분은 $\rho(\theta)$이다. $\rho$는 상자마다 적분가능하므로 $j^\sigma$는 단면 조건을 만족한다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)의 (ii)에 의해 $\int j^\sigma = \int_\Theta \rho = 1$이고, 변수 바꾸기의 (6)의 (i)에 의해 $\int j = 1$이다. 따라서 $j$는 밀도이다. $j$와 $j^\sigma$가 모두 단면 조건을 만족하므로 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (5)에 의해 $m$과 $\rho$는 $j$의 주변밀도이다.

**3의 증명.** (i) 연속함수는 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)).

(ii) $\rho$가 $\Theta$ 위의 밀도라 하자. $x \frown \theta$에서의 값이 $1 \cdot \rho(\theta)$인 함수는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 상자마다 적분가능하고, 연속함수를 곱한 $j$도 그렇다. $x$를 정하면 $p_\theta(x)$는 $\theta$에 관해 연속이므로 단면 $j_x$도 상자마다 적분가능하다. 가정의 $B$와 $C$에 대하여 $B \frown \Theta$에서 $0 \le j(x \frown \theta) \le C\rho(\theta)$이고 $\int_\Theta C\rho = C < \infty$이다($p_\theta$의 값이 $0$ 이상이므로 $C \ge 0$이다). 같은 항목의 (3)에 의해 $j$는 단면 조건을 만족하고, $\rho$가 연속이면 $j$가 연속이므로 $m$은 연속이다.

**4의 증명.** $\chi_{B_i}$는 상자마다 적분가능하므로 $m_i(x)$가 정해지고 $0 \le w_i\,m_i(x) \le m(x)$이다. $\chi_{B_1} + \cdots + \chi_{B_N} = 1$이므로 $\sum_{i=1}^{N} w_i\,m_i(x) = m(x)$이다. $\rho_x$에 관한 $B_k$의 확률은
$$
\begin{aligned}
&\int_\Theta \chi_{B_k}\rho_x \\
&\quad = \frac{1}{m(x)}\int_\Theta \chi_{B_k}(\theta)\,p_\theta(x)\rho(\theta)\,d\theta \\
&\quad = \frac{w_k\,m_k(x)}{m(x)}
\end{aligned}
$$
이다.

이산형이라 하자. $\chi_{B_i}\rho/w_i$는 $\Theta$ 위의 밀도이고 적분 조건을 만족하며 그 주변질량이 $m_i$이므로, (2)의 (ii)에 의해 $(\mathcal{X}, m_i)$는 이산 확률공간이다. $\sum_{i=1}^{N} w_i = 1$이므로 $(i, y)$에서의 값이 $w_i\,m_i(y)$인 함수는 가산집합 $\{1, \dots, N\} \times \mathcal{X}$ 위의 확률 질량 함수이다. $A_i = \{i\} \times \mathcal{X}$의 확률은 $w_i$이고, $E = \{1, \dots, N\} \times \{x\}$의 확률은 $m(x) > 0$이며, $A_i$가 주어졌을 때 $E$의 조건부 확률은 $m_i(x)$이다. [[bayes-theorem|베이즈 정리]]의 (3)에 의해 $E$가 주어졌을 때 $A_k$의 조건부 확률은 위의 값이다.

**5의 증명.** $t = T(x) = T(y)$라 하자. $m(x) > 0$이므로 $h(x) > 0$이고 $g(\theta, t) = p_\theta(x)/h(x)$이다. 따라서 $G = \int_\Theta g(\theta, t)\rho(\theta)\,d\theta = m(x)/h(x)$는 양의 실수이고
$$
\begin{aligned}
\rho_x(\theta) &= \frac{g(\theta, t)h(x)\rho(\theta)}{h(x)G} \\
&= \frac{g(\theta, t)\rho(\theta)}{G}
\end{aligned}
$$
이다. 오른쪽은 $t$만으로 정해지고, $y$에서도 같은 계산이 성립한다.

(6)–(8)에서는 다음을 쓴다. $\rho$가 적분 조건을 만족하고, $x$에 대하여 실수 $c > 0$과 $\Theta$ 위의 밀도 $q$가 있어 모든 $\theta$에서 $p_\theta(x)\rho(\theta) = c\,q(\theta)$이면, 적분해서 $m(x) = c$이고 $\rho_x = q$이다. 이것을 (★)라 하자.

**6의 증명.** $b_{n,\theta}(x) = C(n, x)\theta^x(1-\theta)^{n-x}$은 $\theta$에 관해 연속이므로 (3)의 (i)에 의해 적분 조건이 성립한다.
$$
\begin{aligned}
&b_{n,\theta}(x)\,\beta_{a,b}(\theta) \\
&= \frac{C(n, x)}{\operatorname{Beta}(a, b)}\,\theta^{a+x-1}(1-\theta)^{b+n-x-1}
\end{aligned}
$$
이고, 오른쪽은 진술의 $m(x)$에 $\beta_{a+x,\,b+n-x}(\theta)$를 곱한 것이다. (★)에 의해 앞의 두 식이 나온다. 평균은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (6)에 의해 $(a + x)/(a + b + n)$이고, 가중평균의 식은 통분하면 확인된다. 베르누이 분포의 표본에서는 $p_\theta^{(n)}(x) = \theta^s(1-\theta)^{n-s}$이므로 $C(n, x)$만 $1$로 바뀌고 같은 계산이 성립한다.

**7의 증명.** 표본의 모형의 확률 질량은
$$
p_\theta^{(n)}(x) = \frac{e^{-n\theta}\theta^s}{x(1)! \cdots x(n)!}
$$
이고 $\theta$에 관해 연속이므로 (3)의 (i)에 의해 적분 조건이 성립한다. 진술의 $D$로 쓰면
$$
\begin{aligned}
&p_\theta^{(n)}(x)\,\gamma_{a,\lambda}(\theta) \\
&\quad = \frac{\lambda^a}{\Gamma(a)D}\,\theta^{a+s-1}e^{-(\lambda+n)\theta}
\end{aligned}
$$
이고, 오른쪽은 진술의 $m(x)$에 $\gamma_{a+s,\,\lambda+n}(\theta)$를 곱한 것이다. (★)을 쓴다. 평균은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (4)에서 거듭제곱이 $1$인 경우로 $\Gamma(a+s+1)/(\Gamma(a+s)(\lambda+n)) = (a+s)/(\lambda+n)$이다.

**8의 증명.** [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 곱밀도이므로 표본의 밀도는
$$
\begin{aligned}
&p_\theta^{(n)}(x) \\
&= \frac{1}{(\sigma\sqrt{2\pi})^n} \\
&\quad \cdot \exp\Bigl(-\frac{1}{2\sigma^2}\sum_{i=1}^{n}(x_i - \theta)^2\Bigr)
\end{aligned}
$$
이다. 이것은 $x \frown \theta$에 관해 연속이고 $(\sigma\sqrt{2\pi})^{-n}$ 이하이므로 (3)의 (ii)에 의해 적분 조건이 성립한다. $\rho$가 연속이므로 $m$은 연속이고, 모든 값이 양수이므로 (1)에 의해 $m$의 값은 모두 양수이다.

$\sum_{i=1}^{n}(x_i - \bar{x}) = 0$이므로
$$
\begin{aligned}
&\sum_{i=1}^{n}(x_i - \theta)^2 \\
&\quad = \sum_{i=1}^{n}(x_i - \bar{x})^2 + n(\theta - \bar{x})^2
\end{aligned}
$$
이다. $A = 1/\tau^2$, $B = n/\sigma^2$으로 두면 $A + B = 1/\kappa^2$이고 $(A + B)\mu_x = A\mu_0 + B\bar{x}$이다. 양쪽을 전개하면
$$
\begin{aligned}
&A(\theta - \mu_0)^2 + B(\theta - \bar{x})^2 \\
&\quad = \frac{(\theta - \mu_x)^2}{\kappa^2} + \frac{AB}{A + B}(\bar{x} - \mu_0)^2
\end{aligned}
$$
임을 확인할 수 있다. 따라서 $p_\theta^{(n)}(x)\,\varphi_{\mu_0,\tau^2}(\theta)$는 $\theta$에 따르지 않는 양수에 $\varphi_{\mu_x,\kappa^2}(\theta)$를 곱한 것이고, (★)에 의해 $\rho_x = \varphi_{\mu_x,\kappa^2}$이다. 이 밀도의 평균은 [[normal-distribution|정규분포]]의 (1)에 의해 $\mu_x$이고, $\mu_x = \kappa^2A\mu_0 + \kappa^2B\bar{x}$에서 두 무게는 양수이고 합이 $1$이다.

(6)–(8)의 사후밀도는 각각 베타밀도, 감마밀도, 정규밀도이므로 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[동전을 여섯 번 던진 자료]
앞면이 나올 확률의 사전밀도로 $\beta_{3,3}$을 고릅시다. $1/2$을 중심으로 대칭입니다. 여섯 번 던져 앞면이 다섯 번 나오면 (6)에 의해 사후밀도는 $\beta_{8,4}$이고 그 평균은 $8/12 = 2/3$입니다. 사전평균 $1/2$과 앞면의 비율 $5/6$의 한가운데입니다. $a + b = 6$이 던진 횟수와 같아서 두 무게가 같기 때문입니다.

같은 비율로 육백 번 가운데 오백 번이 앞면이었다면 사후평균은 $503/606$으로 $0.830$쯤이고, $5/6$과 거의 같습니다.
:::

:::example[균등분포의 모수와 사후밀도가 없는 관측값]
$\Theta = \mathcal{X} = (0, 1)$이고, $p_\theta$가 $0 < x < \theta$에서 $1/\theta$, 그 밖에서 $0$인 밀도라 합시다. 사전밀도를 $\theta < 1/2$에서 $\rho(\theta) = 8\theta$, 그 밖에서 $0$으로 둡니다. $j(x \frown \theta)$는 $x < \theta < 1/2$에서 $8$이고 그 밖에서 $0$입니다. 이 함수는 유계이고 불연속점이 두 직선 $x = \theta$, $\theta = 1/2$ 위에만 있으므로 상자마다 적분가능합니다. $x$에서의 단면은 구간 위의 상수이고 그 적분은 아래의 $m(x)$로 $x$에 관해 연속이므로 적분 조건이 성립합니다.
$$
m(x) =
\begin{cases}
4 - 8x & (x < 1/2) \\
0 & (x \ge 1/2)
\end{cases}
$$
$x < 1/2$이면 사후밀도는 $x < \theta < 1/2$에서 일정한 값 $2/(1 - 2x)$이고 그 밖에서 $0$입니다. $x \ge 1/2$이면 $m(x) = 0$이어서 사후밀도가 없습니다. 이런 $x$는 모수가 $1/2$보다 커야 나올 수 있는데, 사전밀도가 그런 모수에 무게를 주지 않았습니다. (1)이 말하듯 사전밀도가 $0$인 모수는 어떤 자료를 보아도 되살아나지 않습니다.
:::

:::counterexample[대칭인 베타밀도만 모은 집합]
$n = 1$인 (6)의 모형에서 $\mathcal{P} = \{\beta_{a,a} : a > 0\}$은 켤레족이 아닙니다. $x = 1$을 보면 사후밀도는 $\beta_{a+1,a}$이고 그 평균 $(a+1)/(2a+1)$은 $1/2$보다 큽니다. $\mathcal{P}$의 밀도는 모두 평균이 $1/2$이므로 사후밀도는 $\mathcal{P}$에 들어 있지 않습니다. 켤레족은 자료가 옮겨 놓는 곳을 모두 담을 만큼 커야 합니다.
:::

:::counterexample[적분이 유한하지 않은 사전 무게]
$(0, 1)$에서 $\theta^{-1}(1-\theta)^{-1}$을 사전 무게로 쓰고 싶을 수 있습니다. (6)에서 $a$와 $b$를 $0$으로 둔 꼴입니다. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (6)의 계산이 보여 주듯 이 함수의 적분은 $\infty$이므로 밀도가 아니고, 이 항목의 정의가 적용되지 않습니다. 식만 따라가면 $1 \le x \le n - 1$일 때는 $\beta_{x,\,n-x}$가 나오지만, $x = 0$이면 $\theta^{-1}(1-\theta)^{n-1}$의 적분도 $\infty$여서 나눌 수가 없습니다.
:::

## 확인 질문

:::check[자료를 두 번에 나누어 보아도 사후밀도가 같을까요?]
네. $x$를 먼저 보아 얻은 사후밀도 $\rho_x$를 새 사전밀도로 삼고 $y$를 보면, $\theta$에서의 값은 $p_\theta(y)p_\theta(x)\rho(\theta)$를 $\theta$에 따르지 않는 수로 나눈 것입니다. $x$와 $y$를 이어 놓은 표본을 한꺼번에 볼 때도 같은 함수를 적분이 $1$이 되도록 나눕니다. 나누는 수들이 양수이고 적분이 정해지면 두 밀도는 같습니다. (7)에서 보면 $\gamma_{a,\lambda}$가 관측값 하나마다 $\gamma_{a+x(i),\,\lambda+1}$로 바뀌어 $n$번 뒤에 $\gamma_{a+s,\,\lambda+n}$이 됩니다.
:::

:::check[(8)에서 표본이 커지면 사후밀도는 어떻게 되나요?]
$\kappa^2 = (1/\tau^2 + n/\sigma^2)^{-1}$은 $\sigma^2/n$보다 작으므로 $n$이 커지면 $0$으로 갑니다. $\bar{x}$에 붙는 무게는 $\kappa^2n/\sigma^2 = n\tau^2/(\sigma^2 + n\tau^2)$이고 $1$로 갑니다. $\bar{x}$가 정해진 범위 안에 머물면 사후밀도는 $\bar{x}$ 가까이에 점점 좁게 몰리고, $\mu_0$과 $\tau$를 어떻게 골랐는지의 영향은 줄어듭니다.
:::

:::check[켤레족이기만 하면 계산이 쉬울까요?]
아닙니다. (6)의 모형에서는 (3)의 (i)과 (1)에 의해 $(0, 1)$ 위의 밀도 전체의 집합도 켤레족입니다. 이 사실은 계산에 도움이 되지 않습니다. 베타밀도가 쓸모 있는 것은 두 수 $a$, $b$로 적히고, 자료를 보는 일이 이 두 수에 $x$와 $n - x$를 더하는 일이 되기 때문입니다.
:::
