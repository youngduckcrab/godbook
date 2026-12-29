---
title: 우도비 검정과 t검정
title_en: Likelihood Ratio Tests and the t-Test
aliases: [우도비 검정, 우도비 통계량, t검정, t 검정, z검정, 가능도비 검정, likelihood ratio test, LRT, t-test, z-test]
kind: theorem
field: statistics
msc: ["62F03"]
level: undergrad
summary: 우도비 통계량은 귀무가설 안에서 얻을 수 있는 가장 큰 우도를 모든 모수에서 얻을 수 있는 가장 큰 우도로 나눈 것이고, 이 값이 작을 때 기각하는 것이 우도비 검정이다. 두 단순가설에서는 네이만–피어슨 꼴과 같아진다. 정규분포의 평균에 관한 양쪽 가설에서는 분산을 알 때 z검정, 모를 때 t검정이 나오고, t검정을 뒤집으면 t 구간이 된다.
requires: [statistical-test, statistical-model, neyman-pearson-lemma, tests-and-confidence-sets, extended-nonnegative-reals, laws-of-exponential-function, natural-logarithm, normal-distribution, upper-normal-quantile, normal-sample-theorem, quantiles-and-exact-confidence-intervals, binomial-distribution]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "15.1절 Definitions (p.122), 15.2절 Proposition 15.3 (p.122–123), Proposition 15.4 (p.123), 15.3절 Example 15.9 (p.124)"
    checked: original
    note: "Proposition 15.4 가 이 항목의 (2)에, Proposition 15.3 이 (3)에, Example 15.9 가 (5)에 대응한다. Definition 15.1 은 상한의 비를 두 최대우도추정값에서의 우도의 비로도 적고, Example 15.9 는 뒤의 꼴로 셈한다. 출처의 우도비 검정은 Λ ≤ k 일 때 기각하고, 이 항목은 Λ 가 임계값과 같은 점의 값을 묻지 않는다. 이 항목은 상한으로 정의하여 부등식 1 + x ≤ exp(x) 로 셈한다. 표본의 값이 모두 같은 점에서는 우도의 상한이 ∞ 이므로 우도비 통계량을 정하지 않는다."
  - ref: guney-theory-of-statistics
    loc: "16.3절 Theorem 16.7 (p.133), 16.4절 Example 16.10 (p.134)"
    checked: original
    note: "Theorem 16.7 의 대응을 t검정에 쓴 것이 (5)의 (iii)이고, 거기서 나오는 구간이 Example 16.10 의 t 구간이다."
  - ref: guney-theory-of-statistics
    loc: "14.2절 Theorem 14.7 (p.117–118); 14.5절 Remark 14.12 (p.120); 16.5.1절 (p.135)"
    checked: original
    note: "Theorem 14.7 은 지수족의 양쪽 가설에서 양쪽 꼬리로 기각하는 검정을 다루고, 끝에서 정규평균의 양쪽 z검정을 든다. (4)의 (ii)가 같은 꼴의 검정이다. Remark 14.12 는 분산을 모르는 정규평균처럼 다른 모수가 끼면 균일최강력검정이 없는 것이 보통이고, 그때 우도비 검정을 쓴다고 적는다. 16.5.1절은 σ 를 모르는데 t 대신 z 의 임계값을 쓴 구간이 참값을 포함하는 비율이 신뢰수준보다 낮음을 모의실험으로 본다. 확인 질문 'σ 를 아는데도 t검정을 쓰면 크기가 틀리나요?'는 반대쪽 경우를 묻는다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 3절 Example 4 (p.6–7); 10강 1절 (p.1–2), Example 1 (p.2–3); 11강 1절 Example 2 (p.3)"
    checked: original
    note: "10강의 1절이 우도의 상한의 비로 검정을 정하고, Example 1 은 σ 를 아는 정규표본에서 그 로그의 −2 배가 표준화한 표본평균의 제곱임을 셈한다. (4)이다. 8강의 Example 4 는 t 통계량으로 하는 검정이고 (5)의 (ii)의 검정과 같다. 11강의 Example 2 는 t검정을 뒤집어 평균의 구간을 얻으며, (5)의 (iii)이 이것이다."
  - ref: statproofbook
    loc: "D/lr (Likelihood ratio); P/ugkv-ztest1 (One-sample z-test for independent observations); P/ug-ttest1 (One-sample t-test for independent observations)"
    checked: original
    note: "D/lr 은 두 모형의 우도의 최댓값의 비이다. P/ugkv-ztest1 과 P/ug-ttest1 은 귀무가설 아래 z 통계량이 표준정규분포를, t 통계량이 자유도 n − 1 의 t분포를 따름을 보인다. (4)와 (5)의 크기를 정할 때 쓰는 분포이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 크기, 유의수준, 기각역, 최강력검정은 [[statistical-test|가설과 검정]]의 것이고, 네이만–피어슨 꼴은 [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 것이며, 신뢰집합은 [[tests-and-confidence-sets|검정과 신뢰집합]]의 것이고, $z_{\alpha/2}$와 $t_{n-1,\alpha/2}$는 [[upper-normal-quantile|표준정규의 상위 α 분위수]]와 [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 것이다. 통계모형과 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, $[0, \infty]$와 그 상한은 [[extended-nonnegative-reals]]의 것이며, $\ln$은 [[natural-logarithm|자연로그]]이다.

$(p_\theta)$는 모수 집합이 $\Theta$, 표본공간이 $\mathcal{X}$인 통계모형이고, $\Theta_0$은 $\Theta$의 부분집합으로 $\Theta_0 \ne \emptyset$, $\Theta_0 \ne \Theta$이다. 가설은 $H_0 : \theta \in \Theta_0$ 대 $H_1 : \theta \in \Theta - \Theta_0$이다.

**우도비 통계량.** 공집합이 아닌 $S \subseteq \Theta$와 $x \in \mathcal{X}$에 대하여 $M_S(x) = \sup\{p_\theta(x) : \theta \in S\} \in [0, \infty]$로 둔다. $0 < M_\Theta(x) < \infty$인 점 $x$ 전체의 집합을 $D$라 하고, $x \in D$에서
$$
\Lambda(x) = \frac{M_{\Theta_0}(x)}{M_\Theta(x)}
$$
로 정한다. $\Lambda : D \to \mathbb{R}$를 **우도비 통계량**(likelihood ratio statistic)이라 한다. 두 모수의 우도비 $\operatorname{LR}$은 클수록 귀무가설에 불리하지만 $\Lambda$는 작을수록 귀무가설에 불리하다. 연속형에서 $\Lambda$는 확률만이 아니라 고른 밀도 $p_\theta$에도 따른다.

**우도비 검정.** $0 \le c \le 1$이라 하자. 검정 $\tau$가 $\Lambda(x) < c$인 모든 $x \in D$에서 $\tau(x) = 1$이고 $\Lambda(x) > c$인 모든 $x \in D$에서 $\tau(x) = 0$일 때, $\tau$를 임계값이 $c$인 **우도비 검정**(likelihood ratio test)이라 한다. $\Lambda(x) = c$인 점과 $D$ 밖의 점에서는 값을 묻지 않는다.

다음이 성립한다.

1. (값) 모든 $x \in D$에서 $0 \le \Lambda(x) \le 1$이다. 이산형이면 $D$는 $p_\theta(x) > 0$인 $\theta$가 있는 점 $x$ 전체의 집합이고, 모든 $\theta \in \Theta$에서 $P_\theta(D) = 1$이다.
2. (두 단순가설) $\Theta = \{\theta_0, \theta_1\}$, $\theta_0 \ne \theta_1$, $\Theta_0 = \{\theta_0\}$이고 $0 < c < 1$이라 하자. 검정이 임계값이 $c$인 우도비 검정인 것은 정확히 $p_0 = p_{\theta_0}$, $p_1 = p_{\theta_1}$에 대하여 문턱이 $1/c$인 네이만–피어슨 꼴일 때이다. 따라서 이런 우도비 검정 $\tau$는 유의수준 $\mathbb{E}_{\theta_0}(\tau)$인 최강력검정이다.
3. (통계량만으로 정해진다) $T : \mathcal{X} \to S$가 통계량이고 함수 $g : \Theta \times S \to [0, \infty)$와 $h : \mathcal{X} \to [0, \infty)$가 모든 $\theta$와 $x$에서 $p_\theta(x) = g(\theta, T(x))\,h(x)$를 만족하면, $T(x) = T(y)$인 모든 $x, y \in D$에서 $\Lambda(x) = \Lambda(y)$이다.
4. (분산을 아는 정규표본) $\sigma > 0$을 정해 두고, 모수를 $\mu \in \mathbb{R}$로 하여 [[normal-distribution|정규밀도]] $\varphi_{\mu,\sigma^2}$에서 크기 $n$인 표본을 뽑는 모형을 생각하자. $\mu_0 \in \mathbb{R}$이고 $H_0 : \mu = \mu_0$ 대 $H_1 : \mu \ne \mu_0$이라 하자.
   - (i) $D = \mathbb{R}^n$이고
     $$
     \Lambda = \exp\Bigl(-\frac{n(\overline{X}_n - \mu_0)^2}{2\sigma^2}\Bigr)
     $$
     이다.
   - (ii) $0 < \alpha < 1$이면 기각역이 $\bigl\{|\overline{X}_n - \mu_0| > z_{\alpha/2}\,\sigma/\sqrt{n}\bigr\}$인 검정은 크기가 $\alpha$인 우도비 검정이다. 이것을 양쪽 **z검정**이라 한다.
5. (분산을 모르는 정규표본) $n \ge 2$이고, 모수를 $\mu \in \mathbb{R}$, $\sigma > 0$인 $(\mu, \sigma)$로 하여 $\varphi_{\mu,\sigma^2}$에서 크기 $n$인 표본을 뽑는 모형을 생각하자. $\mu_0 \in \mathbb{R}$이고 $H_0 : \mu = \mu_0$ 대 $H_1 : \mu \ne \mu_0$이라 하자. 곧 $\Theta_0$은 $\mu = \mu_0$인 $(\mu, \sigma)$ 전체의 집합이다. $V_n$은 [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 표본분산이다.
   - (i) $D = \{V_n > 0\}$이고, $D$ 위에서 $t = \dfrac{\overline{X}_n - \mu_0}{\sqrt{V_n/n}}$로 두면
     $$
     \Lambda = \Bigl(1 + \frac{t^2}{n-1}\Bigr)^{-n/2}
     $$
     이다. 여기서 양수 $a$에 대하여 $a^{-n/2} = \exp\bigl(-\tfrac n2 \ln a\bigr)$이다.
   - (ii) (t검정) $0 < \alpha < 1$이면 기각역이
     $$
     \begin{aligned}
     \bigl\{&|\overline{X}_n - \mu_0| \\
     &\quad > t_{n-1,\alpha/2}\sqrt{V_n/n}\bigr\}
     \end{aligned}
     $$
     인 검정은 우도비 검정이고, $\Theta_0$의 모든 모수에서 기각할 확률이 $\alpha$이다. 따라서 크기가 $\alpha$이다. 이것을 양쪽 **t검정**(t-test)이라 한다.
   - (iii) (t 구간과의 대응) 실수 $m$마다 $\mu_0 = m$인 (ii)의 검정을 두면, $x$에서 기각되지 않는 $m$ 전체의 집합은 양 끝이 $\overline{X}_n(x) \pm t_{n-1,\alpha/2}\sqrt{V_n(x)/n}$인 닫힌구간이다($V_n(x) = 0$이면 한 점이다). 이것은 $\mu$에 대한 신뢰수준 $1 - \alpha$인 정확한 신뢰집합이다.
:::

:::english
Tests, size, level, rejection regions and most powerful tests, Neyman–Pearson form, confidence sets, statistical models and models of samples, and suprema in $[0, \infty]$ are those of the corresponding entries. Let $(p_\theta)$ be a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$, and let $\Theta_0 \subseteq \Theta$ with $\Theta_0 \ne \emptyset$ and $\Theta_0 \ne \Theta$. The hypotheses are $H_0 : \theta \in \Theta_0$ against $H_1 : \theta \in \Theta - \Theta_0$.

**Likelihood ratio statistic.** For nonempty $S \subseteq \Theta$ let $M_S(x) = \sup\{p_\theta(x) : \theta \in S\} \in [0, \infty]$. Let $D$ be the set of $x$ with $0 < M_\Theta(x) < \infty$, and for $x \in D$ let $\Lambda(x) = M_{\Theta_0}(x)/M_\Theta(x)$. The function $\Lambda : D \to \mathbb{R}$ is the **likelihood ratio statistic**. Large values of the ratio $\operatorname{LR}$ of two parameters speak against the null hypothesis, whereas for $\Lambda$ small values do. In the continuous type $\Lambda$ depends on the chosen densities, not only on the probabilities.

**Likelihood ratio test.** Let $0 \le c \le 1$. A test $\tau$ is a **likelihood ratio test** with critical value $c$ if $\tau(x) = 1$ for all $x \in D$ with $\Lambda(x) < c$ and $\tau(x) = 0$ for all $x \in D$ with $\Lambda(x) > c$. Nothing is required where $\Lambda(x) = c$ or outside $D$.

The following hold.

1. $0 \le \Lambda(x) \le 1$ on $D$. In the discrete type, $D$ is the set of $x$ with $p_\theta(x) > 0$ for some $\theta$, and $P_\theta(D) = 1$ for all $\theta$.
2. Let $\Theta = \{\theta_0, \theta_1\}$ with $\theta_0 \ne \theta_1$, $\Theta_0 = \{\theta_0\}$ and $0 < c < 1$. A test is a likelihood ratio test with critical value $c$ if and only if it is of Neyman–Pearson form with threshold $1/c$ for $p_0 = p_{\theta_0}$, $p_1 = p_{\theta_1}$. Hence such a test $\tau$ is most powerful at level $\mathbb{E}_{\theta_0}(\tau)$.
3. If $T : \mathcal{X} \to S$ is a statistic and $p_\theta(x) = g(\theta, T(x))\,h(x)$ for all $\theta$, $x$ with $g : \Theta \times S \to [0, \infty)$ and $h : \mathcal{X} \to [0, \infty)$, then $\Lambda(x) = \Lambda(y)$ for all $x, y \in D$ with $T(x) = T(y)$.
4. Fix $\sigma > 0$ and consider samples of size $n$ from $\varphi_{\mu,\sigma^2}$ with parameter $\mu \in \mathbb{R}$, and $H_0 : \mu = \mu_0$ against $H_1 : \mu \ne \mu_0$. (i) $D = \mathbb{R}^n$ and $\Lambda = \exp(-n(\overline{X}_n - \mu_0)^2/(2\sigma^2))$. (ii) For $0 < \alpha < 1$, the test with rejection region $\{|\overline{X}_n - \mu_0| > z_{\alpha/2}\,\sigma/\sqrt{n}\}$ is a likelihood ratio test of size $\alpha$, the two-sided **z-test**.
5. Let $n \ge 2$ and consider samples of size $n$ from $\varphi_{\mu,\sigma^2}$ with parameter $(\mu, \sigma)$, $\mu \in \mathbb{R}$, $\sigma > 0$, and $H_0 : \mu = \mu_0$ against $H_1 : \mu \ne \mu_0$. (i) $D = \{V_n > 0\}$, and with $t = (\overline{X}_n - \mu_0)/\sqrt{V_n/n}$ on $D$ we have $\Lambda = (1 + t^2/(n-1))^{-n/2}$, where $a^{-n/2} = \exp(-\tfrac n2 \ln a)$ for $a > 0$. (ii) For $0 < \alpha < 1$, the test with rejection region $\{|\overline{X}_n - \mu_0| > t_{n-1,\alpha/2}\sqrt{V_n/n}\}$ is a likelihood ratio test and rejects with probability $\alpha$ at every parameter in $\Theta_0$; hence it has size $\alpha$. It is the two-sided **t-test**. (iii) Take the test of (ii) with $\mu_0 = m$ for each real $m$. The set of $m$ not rejected at $x$ is the closed interval with endpoints $\overline{X}_n(x) \pm t_{n-1,\alpha/2}\sqrt{V_n(x)/n}$ (a single point if $V_n(x) = 0$), and this is an exact confidence set for $\mu$ with level $1 - \alpha$.
:::

## 직관

[[neyman-pearson-lemma|네이만–피어슨 보조정리]]는 두 후보의 확률을 나누어 보라고 합니다. 후보가 여럿이면 무엇을 나누어야 할까요? 우도비 검정의 답은 각 편에서 자료를 가장 잘 설명하는 후보를 대표로 내세우는 것입니다. 귀무가설의 대표가 전체의 대표에 견주어 자료를 얼마나 잘 설명하는지가 $\Lambda$입니다. $\Lambda$가 $1$에 가까우면 귀무가설 안에서도 자료를 충분히 잘 설명할 수 있다는 뜻이고, $0$에 가까우면 귀무가설을 고집하느라 큰 손해를 본다는 뜻입니다.

이 방법은 균일최강력검정이 없는 문제에도 쓸 수 있습니다. 대신 언제나 가장 좋은 검정을 준다는 보장은 없습니다. 두 단순가설처럼 최강력검정과 맞아떨어지는 때도 있고, 아래 반례처럼 어떤 모수에서는 자료를 보지 않는 검정보다 못한 때도 있습니다.

정규표본에서 분산을 모르면 $\sigma$는 묻지 않은 모수이지만 확률에 끼어듭니다. 우도비 통계량은 두 대표가 저마다 $\sigma$를 맞추게 하므로 $\sigma$가 약분되어 사라지고, 남는 것은 스튜던트의 비 $t$뿐입니다.

## 증명

:::idea
(2)는 $\Lambda < c$와 $\Lambda > c$를 두 확률의 부등식으로 옮겨 적으면 됩니다. (4)와 (5)는 지수에 있는 제곱합을 $\overline{X}_n$을 중심으로 정리한 뒤 상한을 셈합니다. (5)에서 $\sigma$에 관한 상한은 부등식 $1 + x \le \exp(x)$ 하나로 나옵니다. 크기는 이미 셈해 둔 정규분포와 t분포의 확률입니다.
:::

:::hint[힌트 1]
(2)에서 $\Lambda(x) = p_0(x)/\max(p_0(x), p_1(x))$입니다. $\Lambda(x) < 1$이면 분모는 어느 쪽인가요?
:::

:::hint[힌트 2]
$A > 0$일 때 $\sigma^{-n}\exp(-nA/(2\sigma^2))$이 가장 커지는 $\sigma$를 찾으려면 $s = A/\sigma^2$으로 바꾸어 $s\exp(-s) \le \exp(-1)$을 보이세요.
:::

:::proof
**1의 증명.** $\Theta_0 \subseteq \Theta$이므로 $0 \le M_{\Theta_0}(x) \le M_\Theta(x)$이다. 이산형에서는 $p_\theta(x) \le 1$이므로 $M_\Theta(x) \le 1$이고, $M_\Theta(x) > 0$인 것은 정확히 $p_\theta(x) > 0$인 $\theta$가 있을 때이다. $D$ 밖에서는 모든 $p_\theta$가 $0$이므로 $P_\theta(D) = 1$이다.

**2의 증명.** $p_0 = p_{\theta_0}$, $p_1 = p_{\theta_1}$로 쓰면 $M_\Theta = \max(p_0, p_1)$이고 $D = \{p_0 > 0\} \cup \{p_1 > 0\}$이다. 다음 두 가지를 보이면 두 조건이 같은 말이 된다.

- $x \in D$이고 $\Lambda(x) < c$인 것은 정확히 $p_1(x) > \frac1c\,p_0(x)$일 때이다. $\Lambda(x) < c < 1$이면 $M_\Theta(x) = p_1(x)$이고 $p_0(x) < c\,p_1(x)$이다. 거꾸로 $p_0(x) < c\,p_1(x)$이면 $p_1(x) > 0$이고 $p_0(x) < p_1(x)$이므로 $x \in D$이고 $\Lambda(x) = p_0(x)/p_1(x) < c$이다.
- $x \in D$이고 $\Lambda(x) > c$인 것은 정확히 $p_1(x) < \frac1c\,p_0(x)$일 때이다. $\Lambda(x) > c$이면 $p_0(x) > c\,M_\Theta(x) \ge c\,p_1(x)$이다. 거꾸로 $p_0(x) > c\,p_1(x)$이면 $p_0(x) > 0$이므로 $x \in D$이고, $p_0(x) > c\,p_0(x)$이기도 하므로 $p_0(x) > c\,M_\Theta(x)$이다.

최강력이라는 것은 네이만–피어슨 보조정리의 (2)의 (i)이다.

**3의 증명.** $T(x) = T(y) = s$이고 $x, y \in D$라 하자. $M_\Theta(x) > 0$이므로 $h(x) > 0$이다. $G_S = \sup\{g(\theta, s) : \theta \in S\}$로 두면 $M_S(x) = h(x)\,G_S$이다. $M_\Theta(x)$가 양의 실수이므로 $G_\Theta$도 그렇고 $\Lambda(x) = G_{\Theta_0}/G_\Theta$이다. $y$에서도 같다.

**4의 증명.** (i): $\overline{X}_n(x)$를 $\bar{x}$로 쓰자. $\sum_{i=1}^{n}(x(i) - \bar{x}) = 0$이므로
$$
\begin{aligned}
&\sum_{i=1}^{n} (x(i) - \mu)^2 \\
&\quad = \sum_{i=1}^{n} (x(i) - \bar{x})^2 + n(\bar{x} - \mu)^2
\end{aligned}
$$
이다. 오른쪽 첫 항을 $q(x)$로 쓰면 $p_\mu^{(n)}(x)$는
$$
\begin{aligned}
&\Bigl(\frac{1}{\sigma\sqrt{2\pi}}\Bigr)^n \exp\Bigl(-\frac{q(x)}{2\sigma^2}\Bigr) \\
&\quad \cdot \exp\Bigl(-\frac{n(\bar{x} - \mu)^2}{2\sigma^2}\Bigr)
\end{aligned}
$$
이다. 이 값은 $\mu = \bar{x}$에서 가장 크고 그 최댓값은 양의 실수이다. $\mu = \mu_0$에서의 값을 최댓값으로 나누면 진술의 식이다.

(ii): 기각 여부는 $n(\overline{X}_n - \mu_0)^2/\sigma^2 > z_{\alpha/2}^2$인지로 정해지고, (i)에 의해 이것은 $\Lambda < c$라는 것과 같다. 여기서 $c = \exp(-z_{\alpha/2}^2/2)$이다. 기각역의 여집합은 $\mu_0$이 양 끝이 $\overline{X}_n \pm z_{\alpha/2}\,\sigma/\sqrt{n}$인 닫힌구간에 드는 점 전체의 집합이다. [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (4)의 (i)에 의해 이것은 사건이고 $\mu_0$에서 그 확률은 $1 - \alpha$이다. 따라서 기각역은 사건이고 그 확률은 $\alpha$이다.

**5의 증명.** 먼저 $A > 0$이면 모든 $\sigma > 0$에서
$$
\begin{aligned}
&\Bigl(\frac{1}{\sigma\sqrt{2\pi}}\Bigr)^n \exp\Bigl(-\frac{nA}{2\sigma^2}\Bigr) \\
&\quad \le (2\pi e A)^{-n/2}
\end{aligned}
$$
이고 $\sigma = \sqrt{A}$에서 등호가 성립함을 보인다. $s = A/\sigma^2 > 0$으로 두면 왼쪽은 $(2\pi A)^{-n/2}\bigl(s\exp(-s)\bigr)^{n/2}$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에서 $s = 1 + (s - 1) \le \exp(s - 1)$이므로 $s\exp(-s) \le \exp(-1)$이고, 등호는 $s = 1$일 때 성립한다.

(i): (4)의 $q$를 쓰면 $q(x) = (n-1)V_n(x)$이고
$$
\begin{aligned}
&p_{(\mu,\sigma)}^{(n)}(x) = \Bigl(\frac{1}{\sigma\sqrt{2\pi}}\Bigr)^n \\
&\quad \cdot \exp\Bigl(-\frac{q(x) + n(\bar{x} - \mu)^2}{2\sigma^2}\Bigr)
\end{aligned}
$$
이다. $V_n(x) = 0$이면 $\mu = \bar{x}$에서 이 값은 $(\sigma\sqrt{2\pi})^{-n}$이고 $\sigma$를 작게 하면 끝없이 커지므로 $x \notin D$이다. $V_n(x) > 0$이라 하고 $v = q(x)/n > 0$, $v_0 = v + (\bar{x} - \mu_0)^2$으로 두자. $\mu$를 정하면 위의 부등식에 의해 $\sigma$에 관한 상한은 $A = v + (\bar{x} - \mu)^2$일 때의 $(2\pi e A)^{-n/2}$이다. 이것은 $\mu = \bar{x}$에서 가장 크므로 $M_\Theta(x) = (2\pi e v)^{-n/2}$이고, $M_{\Theta_0}(x) = (2\pi e v_0)^{-n/2}$이다. 따라서 $x \in D$이고
$$
\begin{aligned}
\Lambda(x) &= \Bigl(\frac{v_0}{v}\Bigr)^{-n/2} \\
&= \Bigl(1 + \frac{(\bar{x} - \mu_0)^2}{v}\Bigr)^{-n/2}
\end{aligned}
$$
이다. $(\bar{x} - \mu_0)^2 = t^2\,V_n(x)/n$이고 $v = (n-1)V_n(x)/n$이므로 $(\bar{x} - \mu_0)^2/v = t^2/(n-1)$이다.

(ii): $b = t_{n-1,\alpha/2}$로 쓰자. 분위수와 정확한 신뢰구간의 (2)의 (i)에 의해 $b > 0$이다. $c = (1 + b^2/(n-1))^{-n/2}$으로 두면 $0 < c < 1$이다. $x \in D$에서 $\Lambda(x) < c$인 것은 (i)에 의해 정확히 $t^2 > b^2$일 때, 곧 $x$가 기각역에 들 때이다. 따라서 이 검정은 임계값이 $c$인 우도비 검정이다. 기각역의 여집합은
$$
\begin{aligned}
&\overline{X}_n - b\sqrt{V_n/n} \le \mu_0 \\
&\quad \le \overline{X}_n + b\sqrt{V_n/n}
\end{aligned}
$$
인 점 전체의 집합이다. 분위수와 정확한 신뢰구간의 (4)의 (ii)에 의해 이것은 사건이고, 모든 $(\mu_0, \sigma) \in \Theta_0$에서 그 확률은 $1 - \alpha$이다. 그러므로 기각역은 사건이고 $\Theta_0$의 모든 모수에서 확률이 $\alpha$이다.

(iii): 기각되지 않는 $m$의 조건 $|\overline{X}_n(x) - m| \le b\sqrt{V_n(x)/n}$을 $m$에 관해 풀면 진술의 구간이다. (ii)에 의해 검정과 신뢰집합의 (3)의 가정이 $u(\mu, \sigma) = \mu$에 대하여 성립하고, $\mu = m$인 모든 모수에서 기각할 확률이 $\alpha$이므로 정확하다.
:::

## 예시와 반례

:::example[관측값 셋으로 하는 t검정과 t 구간]
정규분포에서 뽑은 세 관측값이 $1$, $2$, $3$이라 하고 $H_0 : \mu = 0$을 유의수준 $1/10$에서 양쪽 t검정으로 살펴봅시다. $\overline{X}_3 = 2$, $V_3 = 1$이므로 $t = 2\sqrt{3}$이고 약 $3.46$입니다. 자유도 $2$의 분위수는 [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (3)의 식으로
$$
t_{2,1/20} = \frac{1 - 1/10}{\sqrt{2 \cdot \frac{1}{20} \cdot \frac{19}{20}}}
$$
이고 약 $2.92$입니다. $t$가 더 크므로 기각합니다. 우도비 통계량은 $(1 + 12/2)^{-3/2} = 7^{-3/2}$이고 약 $0.054$입니다.

신뢰수준 $9/10$인 구간은 $2 \pm 2.92/\sqrt{3}$, 곧 약 $[0.31, 3.69]$입니다. $0$이 구간 밖에 있다는 것과 $\mu = 0$이 기각된다는 것은 (5)의 (iii)에 의해 같은 말입니다.
:::

:::example[동전 네 번에서 공정한지 살펴보기]
$p_\theta$가 시행 횟수 $4$, 성공 확률 $\theta \in [0, 1]$인 [[binomial-distribution|이항분포]]이고 $\Theta_0 = \{1/2\}$이라 합시다. 이항계수는 약분되므로, $x$에서 $\theta^x(1-\theta)^{4-x}$의 최댓값만 셈하면 됩니다. $x = 0$과 $x = 4$에서는 $1$, $x = 1$과 $x = 3$에서는 $27/256$, $x = 2$에서는 $1/16$입니다. 이것으로 $(1/2)^4$을 나누면 $\Lambda$는 $x = 0, 1, 2, 3, 4$에서 차례로
$$
\frac{1}{16},\ \frac{16}{27},\ 1,\ \frac{16}{27},\ \frac{1}{16}
$$
입니다. 임계값이 $1/2$이면 앞면이 하나도 없거나 네 번 모두 나올 때 기각하고, 크기는 $1/8$입니다. 가운데에서 멀수록 $\Lambda$가 작으므로 우도비 검정이 저절로 양쪽 검정이 되었습니다.
:::

:::counterexample[우도비 검정의 검정력이 크기보다 작은 모수가 있을 수 있다]
$\mathcal{X} = \{1, 2, 3\}$이고 세 모수 $a$, $b$, $d$의 확률 질량이 차례로
$$
\begin{aligned}
p_a &: \tfrac{1}{10},\ \tfrac{1}{10},\ \tfrac{8}{10} \\
p_b &: \tfrac{5}{10},\ 0,\ \tfrac{5}{10} \\
p_d &: 0,\ \tfrac{2}{10},\ \tfrac{8}{10}
\end{aligned}
$$
이라 합시다. $\Theta_0 = \{a\}$이면 $\Lambda$의 값은 차례로 $1/5$, $1/2$, $1$입니다. 임계값이 $1/4$인 우도비 검정은 $1$이 나올 때 기각하고 크기는 $1/10$입니다. 이 검정은 $b$에서는 검정력이 $1/2$이지만 $d$에서는 $0$입니다. 자료를 보지 않고 확률 $1/10$로 기각하는 검정보다도 $d$에서는 못합니다. $\Lambda$는 $\Theta$ 전체에서 고른 대표 하나만 보므로, 그 대표가 아닌 모수에서의 검정력까지 살피지는 않습니다.
:::

## 확인 질문

:::check[(5)에서 n = 1 이면 어떻게 되나요?]
$n = 1$이면 $V_n$이 정해지지 않고, 모든 $x$에서 $\mu = x$로 두고 $\sigma$를 작게 하면 밀도가 끝없이 커집니다. $D = \emptyset$이므로 우도비 통계량이 정해진 점이 없습니다. 관측값 하나로는 평균이 어긋난 것인지 흩어짐이 큰 것인지 이 방법으로 가릴 수 없습니다.
:::

:::check[이산형에서 어떤 x 에서 Λ(x) = 0 이면 무엇을 뜻하나요?]
$M_{\Theta_0}(x) = 0$, 곧 귀무가설의 모든 모수에서 $p_\theta(x) = 0$이라는 뜻입니다. 귀무가설이 맞다면 나올 수 없는 관측이 나온 것입니다. 임계값 $c$가 양수인 우도비 검정은 이런 점에서 언제나 기각합니다.
:::

:::check[σ 를 아는데도 t검정을 쓰면 크기가 틀리나요?]
틀리지 않습니다. (5)의 (ii)에 의해 $\sigma$가 무엇이든 $\mu = \mu_0$에서 기각할 확률은 $\alpha$입니다. 거꾸로 $\sigma$를 모르면서 z검정에 $\sigma$ 대신 $\sqrt{V_n}$을 넣고 기준값 $z_{\alpha/2}$를 그대로 쓰면, (4)의 (ii)의 셈은 쓸 수 없습니다. 이때의 비는 정규분포가 아니라 t분포를 따르기 때문입니다.
:::
