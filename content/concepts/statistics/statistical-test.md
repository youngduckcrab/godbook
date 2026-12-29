---
title: 가설과 검정
title_en: Hypotheses and Tests
aliases: [가설 검정, 검정, 귀무가설, 대립가설, 단순가설, 복합가설, 기각역, 채택역, 임의화 검정, 제1종 오류, 제2종 오류, 검정력, 검정력 함수, 유의수준, 검정의 크기, 최강력검정, 균일최강력검정, 일률최강력검정, hypothesis test, test function, rejection region, power function, size, significance level, most powerful test, uniformly most powerful test, UMP]
kind: definition
field: statistics
msc: ["62F03"]
level: undergrad
summary: 검정은 표본의 점마다 귀무가설을 기각할 확률을 정한 함수이다. 귀무가설이 맞을 때 기각할 확률의 상한을 크기라 하고, 대립가설이 맞을 때 기각할 확률을 검정력이라 한다. 크기가 유의수준을 넘지 않는 검정 가운데 대립가설의 모든 모수에서 검정력이 가장 큰 것을 균일최강력검정이라 한다.
requires: [statistical-model, discrete-probability-space, conditional-probability, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, indicator-function, upper-bound-and-supremum, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, sufficient-statistic, rao-blackwell-theorem, binomial-distribution, gamma-and-beta-densities]
sources:
  - ref: guney-theory-of-statistics
    loc: "13.1절 Definitions, Definition 13.1–13.5 (p.106)"
    checked: original
    note: "Definition 13.1 은 Θ 를 서로소인 Θ₀ 과 Θ₁ 의 합집합으로 나눈다. 이 항목은 서로소이기만 하면 합집합이 Θ 가 아니어도 되게 한다. 출처의 가측함수라는 조건을 이산형에서는 두지 않고 연속형에서는 상자마다 적분가능하다는 조건으로 바꾸었다."
  - ref: guney-theory-of-statistics
    loc: "13.2절 Corollary 13.9 (p.107), 14.1절 Definition 14.1 (p.116), 14.2절 Proposition 14.6 (p.117)"
    checked: original
    note: "Definition 14.1 이 균일최강력검정의 정의이다. Corollary 13.9 는 단순가설의 최강력검정이 충분통계량만으로 정해진다고 하고, 이 항목의 (5)는 이산형에서 모든 검정에 대하여 검정력 함수가 같은 검정을 충분통계량으로 만든다. 반례 '모든 대립가설에서 한꺼번에 가장 좋은 검정은 없을 수 있다'는 정규평균을 다룬 Proposition 14.6 과 같은 발상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 1절 Hypotheses, 2절 Testing (p.1–3)"
    checked: original
    note: "1절이 단순가설과 복합가설을, 2절이 두 가지 오류와 검정력 함수, 크기, 유의수준을 정한다. 2절의 검정은 값이 0 과 1 뿐인 함수로 시작한다."
  - ref: guney-theory-of-statistics
    loc: "13.2절 Corollary 13.8 (p.107); 13.6절 Remark 13.22, 13.24 (p.114)"
    checked: original
    note: "Remark 13.22 는 귀무가설을 기각하지 못한 것이 귀무가설이 맞다는 뜻이 아니며 검정력이 낮은 검정은 자주 기각하지 못한다고 적는다. 확인 질문 '첫째 예의 기각역이 {3} 인 검정에서 앞면이 두 번 나와 기각하지 않았습니다. 동전이 치우치지 않았다고 결론지어도 되나요?'가 이와 같은 내용이다. Remark 13.24 는 p값이 귀무가설이 맞을 확률이 아니라고 적고, 확인 질문 '유의수준 1/20 인 검정에서 기각했다면 귀무가설이 맞을 확률은 1/20 이하인가요?'가 이와 같은 발상이다. Corollary 13.8 의 증명은 값이 유의수준으로 일정한 검정과 견준다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 1절 Example 1, 2 (p.1), 2.1절의 번호 붙은 목록 (p.5); 9강 1절 (p.1), 3절 Example 4 (p.5)"
    checked: original
    note: "9강의 1절은 기각할 확률을 값으로 하는 임의화한 검정을 정한다. Example 4 는 정규평균의 양쪽 대립가설에 균일최강력검정이 없음을 보이고, 반례 '모든 대립가설에서 한꺼번에 가장 좋은 검정은 없을 수 있다'가 이와 같은 발상이다. 8강 p.5 의 목록은 p값과 유의수준을 귀무가설이 맞을 확률로 읽는 오해를 든다."
  - ref: statproofbook
    loc: "D/test (Statistical hypothesis test); D/size (Size of a statistical test); D/power (Power of a statistical test); D/hyp-simp (Simple and composite hypothesis)"
    checked: original
    note: "귀무가설과 대립가설, 단순가설과 복합가설, 검정의 크기와 검정력의 정의이다. D/size 는 복합 귀무가설의 크기를 상한으로 정하고, 이 항목의 정의가 이와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$, $\mathbb{E}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 상한 $\sup$은 [[upper-bound-and-supremum]]의 것이다. 연속형에서 쓰는 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 같은 확률을 주는 밀도는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다. 이산형의 충분통계량과 공통 조건부 확률 $q_T(x \mid t)$는 [[sufficient-statistic|충분통계량]]의 것이다. 아래에서 $(p_\theta)$는 모수 집합이 $\Theta$이고 표본공간이 $\mathcal{X}$인 통계모형이다.

**가설.** $\Theta_0$과 $\Theta_1$이 $\Theta$의 공집합이 아닌 부분집합이고 $\Theta_0 \cap \Theta_1 = \emptyset$이라 하자. $\Theta_0 \cup \Theta_1 = \Theta$일 필요는 없다. "$\theta \in \Theta_0$"을 **귀무가설**(null hypothesis), "$\theta \in \Theta_1$"을 **대립가설**(alternative hypothesis)이라 하고 $H_0 : \theta \in \Theta_0$, $H_1 : \theta \in \Theta_1$로 쓴다. $\Theta_0$의 원소가 하나뿐이면 귀무가설을, $\Theta_1$의 원소가 하나뿐이면 대립가설을 **단순가설**(simple hypothesis)이라 하고, 그렇지 않으면 **복합가설**(composite hypothesis)이라 한다.

**검정.** 모든 $x \in \mathcal{X}$에서 $0 \le \tau(x) \le 1$인 함수 $\tau : \mathcal{X} \to \mathbb{R}$를 **검정**(test)이라 한다. 연속형에서는 이에 더해 $\tau$가 상자마다 적분가능하다고 둔다. $\tau(x)$는 $x$를 관측했을 때 귀무가설을 기각할 확률로 읽는다. $\tau$의 값이 모두 $0$이거나 $1$이면 **임의화하지 않은 검정**이라 하고, 이때 $\{\tau = 1\}$을 **기각역**(rejection region), $\{\tau = 0\}$을 **채택역**(acceptance region)이라 한다.

**검정력 함수.** $\theta$에서의 값이 $\mathbb{E}_\theta(\tau)$인 함수를 $\tau$의 **검정력 함수**(power function)라 한다. $\theta \in \Theta_0$일 때 $\mathbb{E}_\theta(\tau)$를 $\theta$에서의 **제1종 오류의 확률**이라 한다. $\theta \in \Theta_1$일 때 $\mathbb{E}_\theta(\tau)$를 $\theta$에서의 **검정력**(power), $1 - \mathbb{E}_\theta(\tau)$를 $\theta$에서의 **제2종 오류의 확률**이라 한다.

**크기와 유의수준.** 검정 $\tau$의 $\Theta_0$에 대한 **크기**(size)는
$$
\sup\{\mathbb{E}_\theta(\tau) : \theta \in \Theta_0\}
$$
이다. $0 \le \alpha \le 1$인 실수 $\alpha$에 대하여 크기가 $\alpha$ 이하인 검정을 $\Theta_0$에 대한 **유의수준**(significance level) $\alpha$인 검정이라 한다. 이 두 말은 $\Theta_1$을 쓰지 않는다.

**최강력검정.** $\tau$가 유의수준 $\alpha$인 검정이고, 유의수준 $\alpha$인 모든 검정 $\tau'$과 모든 $\theta \in \Theta_1$에서 $\mathbb{E}_\theta(\tau') \le \mathbb{E}_\theta(\tau)$일 때, $\tau$를 $H_0 : \theta \in \Theta_0$ 대 $H_1 : \theta \in \Theta_1$의 유의수준 $\alpha$인 **균일최강력검정**(uniformly most powerful test)이라 한다. $\Theta_1$의 원소가 하나뿐일 때는 **최강력검정**(most powerful test)이라 한다.

다음이 성립한다. $\tau$, $\tau'$은 검정이고 $\alpha$, $s$는 $0$ 이상 $1$ 이하인 실수이다.

1. (검정의 셈)
   - (i) 모든 $\theta \in \Theta$에서 $0 \le \mathbb{E}_\theta(\tau) \le 1$이다. 크기는 $0$ 이상 $1$ 이하인 실수이고, $\tau$가 유의수준 $\alpha$인 검정이 되는 가장 작은 $\alpha$이다.
   - (ii) 모든 점에서 값이 $\alpha$인 함수는 검정이고, 모든 $\theta$에서 $\mathbb{E}_\theta(\alpha) = \alpha$이다.
   - (iii) $1 - \tau$와 $s\tau + (1-s)\tau'$은 검정이고, 모든 $\theta$에서 $\mathbb{E}_\theta(1 - \tau) = 1 - \mathbb{E}_\theta(\tau)$이며
     $$
     \begin{aligned}
     &\mathbb{E}_\theta(s\tau + (1-s)\tau') \\
     &\quad = s\,\mathbb{E}_\theta(\tau) \\
     &\qquad + (1-s)\,\mathbb{E}_\theta(\tau')
     \end{aligned}
     $$
     이다.
2. (임의화하지 않은 검정과 사건) $R$가 사건이면 $\chi_R$는 기각역이 $R$인 임의화하지 않은 검정이고 $\mathbb{E}_\theta(\chi_R) = P_\theta(R)$이다. 거꾸로 $\tau$가 임의화하지 않은 검정이면 기각역 $R = \{\tau = 1\}$은 사건이고 $\tau = \chi_R$이다.
3. (임의화의 뜻) 이산형이라 하자. $\theta \in \Theta$마다 $\mathcal{X} \times \{0, 1\}$ 위의 함수 $m_\theta$를 $m_\theta(x, 1) = p_\theta(x)\,\tau(x)$, $m_\theta(x, 0) = p_\theta(x)(1 - \tau(x))$로 정하면 $(\mathcal{X} \times \{0, 1\}, m_\theta)$는 [[discrete-probability-space|이산 확률공간]]이다. 그 확률을 $Q_\theta$로 쓰고 둘째 성분이 $1$인 순서쌍 전체의 집합을 $E$라 하면 $Q_\theta(E) = \mathbb{E}_\theta(\tau)$이다. $p_\theta(x) > 0$이면 첫째 성분이 $x$라는 사건이 주어졌을 때 $E$의 [[conditional-probability|조건부 확률]]은 $\tau(x)$이다.
4. (밀도를 고르는 방법) 연속형이고, $(\tilde{p}_\theta)$도 모수 집합이 $\Theta$, 표본공간이 $\mathcal{X}$인 연속형 통계모형이며, 모든 $\theta$에서 $\tilde{p}_\theta$와 $p_\theta$가 같은 확률을 준다고 하자. 그러면 두 모형에서 모든 검정의 검정력 함수가 같다. 따라서 크기도, 균일최강력검정인지도 같다.
5. (충분통계량) 이산형이고 $T : \mathcal{X} \to S$가 충분통계량이면, $\delta(t) = \sum_{x \in \mathcal{X}} \tau(x)\,q_T(x \mid t)$로 정한 $\delta$에 대하여 $x$에서의 값이 $\delta(T(x))$인 함수는 검정이고 $\tau$와 검정력 함수가 같다.
6. (균일최강력검정의 비교) $\tau$가 $H_0 : \theta \in \Theta_0$ 대 $H_1 : \theta \in \Theta_1$의 유의수준 $\alpha$인 검정이라 하자.
   - (i) $\tau$가 유의수준 $\alpha$인 균일최강력검정이면 모든 $\theta \in \Theta_1$에서 $\alpha \le \mathbb{E}_\theta(\tau)$이다.
   - (ii) $\tau$가 유의수준 $\alpha$인 균일최강력검정인 것은 정확히 모든 $\theta_1 \in \Theta_1$에서 $\tau$가 $H_0 : \theta \in \Theta_0$ 대 $H_1 : \theta \in \{\theta_1\}$의 유의수준 $\alpha$인 최강력검정일 때이다.
   - (iii) $\alpha = 1$이면 값이 모두 $1$인 검정이 유의수준 $1$인 균일최강력검정이다. 이산형이고 $\alpha = 0$이면, 모든 $\theta \in \Theta_0$에서 $p_\theta(x) = 0$인 점 $x$ 전체의 집합을 $R$라 할 때 $\chi_R$가 유의수준 $0$인 균일최강력검정이다.
:::

:::english
Statistical models, the discrete and the continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $P_\theta$ and $\mathbb{E}_\theta$, the indicator function $\chi_A$, suprema, integrability on every box, densities giving the same probability, sufficient statistics of the discrete type and the common conditional probability $q_T(x \mid t)$ are those of the corresponding entries. Below, $(p_\theta)$ is a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$.

**Hypotheses.** Let $\Theta_0$ and $\Theta_1$ be nonempty disjoint subsets of $\Theta$; their union need not be $\Theta$. The statement "$\theta \in \Theta_0$" is the **null hypothesis** and "$\theta \in \Theta_1$" is the **alternative hypothesis**, written $H_0 : \theta \in \Theta_0$ and $H_1 : \theta \in \Theta_1$. A hypothesis is **simple** if its set has exactly one element, and **composite** otherwise.

**Tests.** A **test** is a function $\tau : \mathcal{X} \to \mathbb{R}$ with $0 \le \tau(x) \le 1$ for all $x$; in the continuous type $\tau$ is also required to be integrable on every box. We read $\tau(x)$ as the probability of rejecting the null hypothesis when $x$ is observed. If all values of $\tau$ are $0$ or $1$, the test is **nonrandomized**, $\{\tau = 1\}$ is its **rejection region**, and $\{\tau = 0\}$ is its **acceptance region**.

**Power function.** The function with value $\mathbb{E}_\theta(\tau)$ at $\theta$ is the **power function** of $\tau$. For $\theta \in \Theta_0$, $\mathbb{E}_\theta(\tau)$ is the **probability of a type I error** at $\theta$. For $\theta \in \Theta_1$, $\mathbb{E}_\theta(\tau)$ is the **power** at $\theta$ and $1 - \mathbb{E}_\theta(\tau)$ is the **probability of a type II error** at $\theta$.

**Size and level.** The **size** of $\tau$ for $\Theta_0$ is $\sup\{\mathbb{E}_\theta(\tau) : \theta \in \Theta_0\}$. For a real number $\alpha$ with $0 \le \alpha \le 1$, a test of size at most $\alpha$ is a test of **significance level** $\alpha$ for $\Theta_0$. These two terms do not involve $\Theta_1$.

**Most powerful tests.** A test $\tau$ of level $\alpha$ is **uniformly most powerful** at level $\alpha$ for $H_0 : \theta \in \Theta_0$ against $H_1 : \theta \in \Theta_1$ if $\mathbb{E}_\theta(\tau') \le \mathbb{E}_\theta(\tau)$ for every test $\tau'$ of level $\alpha$ and every $\theta \in \Theta_1$. If $\Theta_1$ has exactly one element, $\tau$ is called **most powerful**.

The following hold, where $\tau$, $\tau'$ are tests and $\alpha$, $s$ are real numbers in $[0, 1]$.

1. (i) $0 \le \mathbb{E}_\theta(\tau) \le 1$ for all $\theta$. The size is a real number between $0$ and $1$, and it is the least $\alpha$ for which $\tau$ is a test of level $\alpha$. (ii) The function with constant value $\alpha$ is a test, and $\mathbb{E}_\theta(\alpha) = \alpha$ for all $\theta$. (iii) $1 - \tau$ and $s\tau + (1-s)\tau'$ are tests, $\mathbb{E}_\theta(1 - \tau) = 1 - \mathbb{E}_\theta(\tau)$, and $\mathbb{E}_\theta(s\tau + (1-s)\tau') = s\,\mathbb{E}_\theta(\tau) + (1-s)\,\mathbb{E}_\theta(\tau')$.
2. If $R$ is an event, then $\chi_R$ is a nonrandomized test with rejection region $R$ and $\mathbb{E}_\theta(\chi_R) = P_\theta(R)$. Conversely, if $\tau$ is nonrandomized, then $R = \{\tau = 1\}$ is an event and $\tau = \chi_R$.
3. In the discrete type, define $m_\theta$ on $\mathcal{X} \times \{0, 1\}$ by $m_\theta(x, 1) = p_\theta(x)\,\tau(x)$ and $m_\theta(x, 0) = p_\theta(x)(1 - \tau(x))$. Then $(\mathcal{X} \times \{0, 1\}, m_\theta)$ is a discrete probability space. If $Q_\theta$ is its probability and $E$ is the set of pairs with second component $1$, then $Q_\theta(E) = \mathbb{E}_\theta(\tau)$. If $p_\theta(x) > 0$, the conditional probability of $E$ given that the first component is $x$ equals $\tau(x)$.
4. In the continuous type, let $(\tilde{p}_\theta)$ be another continuous model with the same $\Theta$ and $\mathcal{X}$ such that $\tilde{p}_\theta$ and $p_\theta$ give the same probability for every $\theta$. Then every test has the same power function in both models; hence sizes, and the property of being uniformly most powerful, agree.
5. In the discrete type, if $T : \mathcal{X} \to S$ is sufficient and $\delta(t) = \sum_{x \in \mathcal{X}} \tau(x)\,q_T(x \mid t)$, then the function with value $\delta(T(x))$ at $x$ is a test with the same power function as $\tau$.
6. Let $\tau$ be a test of level $\alpha$ for $H_0 : \theta \in \Theta_0$ against $H_1 : \theta \in \Theta_1$. (i) If $\tau$ is uniformly most powerful at level $\alpha$, then $\alpha \le \mathbb{E}_\theta(\tau)$ for all $\theta \in \Theta_1$. (ii) $\tau$ is uniformly most powerful at level $\alpha$ if and only if, for every $\theta_1 \in \Theta_1$, it is most powerful at level $\alpha$ for $H_0 : \theta \in \Theta_0$ against $H_1 : \theta \in \{\theta_1\}$. (iii) If $\alpha = 1$, the test with constant value $1$ is uniformly most powerful at level $1$. If the model is discrete and $\alpha = 0$, let $R$ be the set of points $x$ with $p_\theta(x) = 0$ for all $\theta \in \Theta_0$; then $\chi_R$ is uniformly most powerful at level $0$.
:::

## 직관

동전이 앞면 쪽으로 치우쳤는지 알고 싶다고 합시다. 세 번 던져 세 번 모두 앞면이면 "치우쳤다"고 말하기로 규칙을 정합니다. 이 규칙은 틀릴 수 있습니다. 치우치지 않은 동전도 여덟 번에 한 번꼴로 세 번 모두 앞면이 나오고, 치우친 동전도 뒷면을 낼 수 있습니다. 검정은 이런 규칙이고, 이 항목은 규칙이 틀리는 두 가지 방법에 이름을 붙입니다.

두 오류를 똑같이 다루지는 않습니다. 먼저 귀무가설이 맞는데 기각할 확률을 유의수준 아래로 묶어 두고, 그 안에서 대립가설이 맞을 때 기각할 확률을 되도록 크게 만듭니다. 귀무가설에 모수가 여럿 들어 있으면 가장 나쁜 경우를 봐야 하므로 크기는 상한으로 정합니다.

검정의 값을 $0$과 $1$만으로 두지 않고 그 사이의 수도 허락하는 까닭은 (1)의 (iii)에 있습니다. 두 검정을 섞은 것도 검정이고, 섞으면 검정력도 같은 비율로 섞입니다. 표본공간이 이산이면 기각역만으로는 크기를 원하는 수에 맞추지 못할 때가 있는데, 섞으면 맞출 수 있습니다. (3)은 $\tau(x)$를 확률로 읽어도 된다는 것을 확률공간으로 보여 줍니다. $x$를 본 뒤 앞면이 나올 확률이 $\tau(x)$인 동전을 하나 더 던지는 것과 같습니다.

## 성질의 증명

:::proof
**1의 증명.** 상수함수와 $1 - \tau$, $s\tau + (1-s)\tau'$의 값은 $0$ 이상 $1$ 이하이다. 연속형에서 상수함수는 연속이고, [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii)와 (iv)에 의해 이 함수들은 상자마다 적분가능하다. 따라서 모두 검정이다. [[statistical-model|통계모형과 통계량]]의 (3)에 의해 검정 $\tau$에서 $\mathbb{E}_\theta(\tau) = \int_{\mathcal{X}} \tau\,p_\theta$이고 $\int_{\mathcal{X}} p_\theta = 1$이다. $0 \le \tau\,p_\theta \le p_\theta$이므로 같은 항목의 (2)의 (i)에 의해 $0 \le \mathbb{E}_\theta(\tau) \le 1$이다. $\Theta_0$은 공집합이 아니므로 크기는 공집합이 아니고 $0$ 이상 $1$ 이하인 수의 집합의 상한이고, 따라서 $0$ 이상 $1$ 이하인 실수이다. 크기는 유의수준 $\alpha$인 검정의 정의에 의해 그런 $\alpha$ 가운데 가장 작다.

(ii)와 (iii)의 등식은 $\int_{\mathcal{X}} \alpha\,p_\theta = \alpha$, $\int_{\mathcal{X}} \tau\,p_\theta + \int_{\mathcal{X}} (1 - \tau)\,p_\theta = \int_{\mathcal{X}} p_\theta = 1$과
$$
\begin{aligned}
&\int_{\mathcal{X}} \bigl(s\tau + (1-s)\tau'\bigr)p_\theta \\
&\quad = s\int_{\mathcal{X}} \tau\,p_\theta + (1-s)\int_{\mathcal{X}} \tau'\,p_\theta
\end{aligned}
$$
에서 나온다. 세 식은 모두 같은 항목의 (2)의 (i)이다.

**2의 증명.** $R$가 사건이면 $\chi_R$의 값은 $0$과 $1$뿐이고, 연속형에서는 사건의 정의에 의해 $\chi_R$가 상자마다 적분가능하다. $\{\chi_R = 1\} = R$이고, $\mathbb{E}_\theta(\chi_R) = \int_{\mathcal{X}} \chi_R\,p_\theta = P_\theta(R)$이다. 거꾸로 $\tau$의 값이 $0$과 $1$뿐이면 $\tau = \chi_R$이다. 이산형에서는 모든 부분집합이 사건이고, 연속형에서는 $\chi_R = \tau$가 상자마다 적분가능하므로 $R$는 사건이다.

**3의 증명.** [[operations-on-countable-sets|가산집합의 연산]]의 (3)에 의해 $\mathcal{X} \times \{0, 1\}$은 가산이다. $m_\theta$의 값은 $0$ 이상이고, [[sum-of-nonnegative-terms-over-a-set|집합 위의 합]]의 (9)에 의해
$$
\begin{aligned}
&\sum_{(x, e) \in \mathcal{X} \times \{0, 1\}} m_\theta(x, e) \\
&\quad = \sum_{x \in \mathcal{X}} \bigl(m_\theta(x, 0) + m_\theta(x, 1)\bigr) \\
&\quad = \sum_{x \in \mathcal{X}} p_\theta(x) = 1
\end{aligned}
$$
이다. 따라서 이산 확률공간이다. $x$에 $(x, 1)$을 짝짓는 함수는 $\mathcal{X}$에서 $E$로의 전단사이므로 집합 위의 합의 (7)에 의해 $Q_\theta(E) = \sum_{x \in \mathcal{X}} p_\theta(x)\,\tau(x) = \mathbb{E}_\theta(\tau)$이다. 첫째 성분이 $x$인 순서쌍은 $(x, 0)$과 $(x, 1)$뿐이므로 그 사건의 확률은 $p_\theta(x)$이고, 이 사건과 $E$의 교집합 $\{(x, 1)\}$의 확률은 $p_\theta(x)\,\tau(x)$이다. $p_\theta(x) > 0$이면 두 수의 비는 $\tau(x)$이다.

**4의 증명.** 모든 검정 $\tau$는 $0$ 이상이고 상자마다 적분가능하므로 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (2)의 (ii)에 의해 $\tilde{p}_\theta$에 관한 $\tau$의 기댓값과 $p_\theta$에 관한 기댓값은 같다. 검정이라는 것은 $\mathcal{X}$만으로 정해지고, 크기와 균일최강력검정은 검정력 함수들로 정해진다.

**5의 증명.** $t \in S$라 하고 충분통계량의 $\Theta_t$를 쓰자. $\Theta_t = \emptyset$이면 $\delta(t) = 0$이다. $\Theta_t \ne \emptyset$이면 [[sufficient-statistic|충분통계량]]의 (2)의 (i)과 (ii)에 의해 $q_T(x \mid t) \ge 0$이고 $\sum_{x \in \mathcal{X}} q_T(x \mid t) = 1$이므로 $0 \le \delta(t) \le 1$이다. 따라서 $x$에서의 값이 $\delta(T(x))$인 함수는 검정이다. $\mathbb{E}_\theta(|\tau|) \le 1$이므로 [[rao-blackwell-theorem|라오–블랙웰 정리]]의 (2)를 $W = \tau$에 쓸 수 있고, 모든 $\theta$에서 이 검정의 기댓값은 $\mathbb{E}_\theta(\tau)$이다.

**6의 증명.** (i): (1)의 (ii)에 의해 값이 모두 $\alpha$인 검정은 유의수준 $\alpha$이고 모든 점에서 기댓값이 $\alpha$이다. 균일최강력검정의 정의를 이 검정과 비교하는 데 쓴다.

(ii): 유의수준 $\alpha$인 검정이라는 말은 $\Theta_1$을 쓰지 않으므로 두 문제에서 비교하는 검정이 같다. 두 조건은 모두 유의수준 $\alpha$인 모든 검정 $\tau'$과 모든 $\theta_1 \in \Theta_1$에서 $\mathbb{E}_{\theta_1}(\tau') \le \mathbb{E}_{\theta_1}(\tau)$라는 것이다.

(iii): 값이 모두 $1$인 검정은 유의수준 $1$이고, 그 검정력 $1$보다 큰 검정력은 (1)의 (i)에 의해 없다. 이산형이고 $\alpha = 0$이라 하자. $\theta \in \Theta_0$이면 $R$의 모든 점에서 $p_\theta(x) = 0$이므로 $P_\theta(R) = 0$이고, $\chi_R$는 유의수준 $0$이다. $\tau'$이 유의수준 $0$인 검정이면 모든 $\theta \in \Theta_0$에서 $\sum_{x \in \mathcal{X}} \tau'(x)\,p_\theta(x) = 0$이므로 [[statistical-model|통계모형과 통계량]]의 (2)의 (iv)에 의해 모든 $x$에서 $\tau'(x)\,p_\theta(x) = 0$이다. $x \notin R$이면 $p_\theta(x) > 0$인 $\theta \in \Theta_0$이 있으므로 $\tau'(x) = 0$이다. 따라서 모든 점에서 $\tau' \le \chi_R$이고, 모든 $\theta$에서 $\mathbb{E}_\theta(\tau') \le \mathbb{E}_\theta(\chi_R)$이다.
:::

## 예시와 반례

:::example[동전 세 번으로 치우침 검정하기]
$\Theta = [0, 1]$이고 $p_\theta$가 시행 횟수 $3$, 성공 확률 $\theta$인 [[binomial-distribution|이항분포]]라 합시다. 표본공간은 $\{0, 1, 2, 3\}$이고 $x$는 앞면의 횟수입니다. $\Theta_0 = [0, 1/2]$, $\Theta_1 = (1/2, 1]$로 둡니다.

기각역이 $\{3\}$인 검정의 검정력 함수는 $\theta^3$입니다. $\Theta_0$에서 가장 큰 값은 $\theta = 1/2$에서의 $1/8$이므로 크기는 $1/8$입니다. $\theta = 4/5$이면 검정력은 $64/125$이고, 제2종 오류의 확률은 $61/125$입니다.

크기를 $1/5$로 맞추고 싶다면 $\tau(3) = 1$, $\tau(2) = 1/5$, $\tau(1) = \tau(0) = 0$으로 두면 됩니다. 검정력 함수는
$$
\begin{aligned}
&\theta^3 + \frac15 \cdot 3\theta^2(1 - \theta) \\
&\quad = \frac{3\theta^2 + 2\theta^3}{5}
\end{aligned}
$$
이고, 이것은 $\theta$에 관해 증가하며 $\theta = 1/2$에서 $1/5$입니다. 두 번 앞면이 나오면 다섯 번에 한 번꼴로만 기각하는 규칙입니다. 기각역만으로는 $\theta = 1/2$에서 확률이 $1/5$인 사건을 만들 수 없습니다. 그때 사건의 확률은 모두 $1/8$의 정수배이기 때문입니다.
:::

:::example[열린구간 위의 밀도로 검정하기]
$\Theta = (0, \infty)$, $\mathcal{X} = (0, 1)$이고 $p_\theta(x) = \theta x^{\theta - 1}$이라 합시다. 이것은 매개변수가 $\theta$와 $1$인 [[gamma-and-beta-densities|베타밀도]]입니다. $\Theta_0 = (0, 1]$, $\Theta_1 = (1, \infty)$로 두고, $0 < c < 1$인 $c$를 골라 $x > c$일 때 기각합시다. 기각역은 구간이므로 사건이고 검정력 함수는
$$
P_\theta(\{x : x > c\}) = 1 - c^\theta
$$
입니다. $0 < c < 1$이므로 $\theta$가 커지면 이 값도 커집니다. 따라서 크기는 $\theta = 1$에서의 값 $1 - c$입니다. 크기를 $1/10$로 하려면 $c = 9/10$로 두면 됩니다.
:::

:::counterexample[모든 대립가설에서 한꺼번에 가장 좋은 검정은 없을 수 있다]
동전을 한 번 던지고 $\Theta = \{1/4, 1/2, 3/4\}$, $p_\theta(1) = \theta$, $p_\theta(0) = 1 - \theta$라 합시다. $\Theta_0 = \{1/2\}$, $\Theta_1 = \{1/4, 3/4\}$, $\alpha = 1/2$로 둡니다. 검정 $\tau$가 유의수준 $1/2$인 것은 정확히 $\tau(0) + \tau(1) \le 1$일 때입니다.

$\theta = 3/4$에서의 검정력 $\frac{\tau(0) + 3\tau(1)}{4}$은 $\tau(1) = 1$, $\tau(0) = 0$일 때만 가장 큰 값 $3/4$이 됩니다. $\theta = 1/4$에서의 검정력은 $\tau(0) = 1$, $\tau(1) = 0$일 때만 가장 커집니다. 두 조건을 함께 만족하는 검정은 없으므로 이 문제에는 유의수준 $1/2$인 균일최강력검정이 없습니다.
:::

## 확인 질문

:::check[크기가 0 인 검정은 좋은 검정인가요?]
그것만으로는 알 수 없습니다. 값이 모두 $0$인 검정은 결코 기각하지 않으므로 크기가 $0$이지만 검정력도 모든 곳에서 $0$입니다. 크기는 유의수준을 넘지 않기만 하면 되고, 좋은 검정인지는 검정력으로 비교합니다.
:::

:::check[유의수준 1/20 인 검정에서 기각했다면 귀무가설이 맞을 확률은 1/20 이하인가요?]
그런 뜻이 아닙니다. 이 항목에서 $\theta$는 확률공간의 원소가 아니라 확률을 고르는 이름표이고, "$\theta \in \Theta_0$일 확률"은 정해져 있지 않습니다. 유의수준이 말하는 것은 $\theta \in \Theta_0$인 모든 $\theta$에서, 규칙대로 했을 때 기각하게 될 확률 $\mathbb{E}_\theta(\tau)$가 $1/20$ 이하라는 것입니다.
:::

:::check[첫째 예의 기각역이 {3} 인 검정에서 앞면이 두 번 나와 기각하지 않았습니다. 동전이 치우치지 않았다고 결론지어도 되나요?]
아닙니다. $\theta = 4/5$인 동전도 이 규칙으로 기각되지 않을 확률이 $61/125$로, 절반에 가깝습니다. 기각하지 않았다는 것은 이 규칙으로는 귀무가설을 버릴 만하지 않았다는 뜻입니다.
:::
