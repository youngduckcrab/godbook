---
title: 카를린–루빈 정리
title_en: Karlin–Rubin Theorem
aliases: [카를린 루빈 정리, 단조 우도비, 문턱 꼴 검정, 한쪽 검정, 한쪽 가설, Karlin-Rubin theorem, monotone likelihood ratio, MLR, one-sided test, threshold test]
kind: theorem
field: statistics
msc: ["62F03"]
level: undergrad
summary: 모수가 실수이고 큰 모수와 작은 모수의 우도비가 통계량 T 의 값을 따라 커지기만 하는 모형에서는, T 가 문턱보다 클 때 기각하는 검정의 검정력이 모수를 따라 커지기만 한다. 이 검정은 모수가 어떤 수 이하라는 귀무가설과 그보다 크다는 대립가설에서 균일최강력검정이다.
requires: [neyman-pearson-lemma, statistical-test, statistical-model, properties-of-probability, indicator-function, extended-nonnegative-reals, upper-bound-and-supremum, infimum-exists, derivative-and-monotonicity, integral-on-an-open-set, probability-density-on-an-open-set, density-of-a-statistic, exponential-function, laws-of-exponential-function, binomial-distribution, normal-distribution, upper-normal-quantile, standard-normal-cumulative-function, student-t-and-f-distributions, independence-and-samples-with-densities]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "14.1절 Definition 14.2 (p.116), 14.2절 Proposition 14.4 (p.116), Theorem 14.5 (p.117)"
    checked: original
    note: "Theorem 14.5 의 증명은 네 단계이고, 이 항목의 (2)와 (3)도 그 순서를 따른다. 출처는 검정력 함수가 1 보다 작은 모든 점에서 순증가한다고 적는다. 검정력이 0 인 모수가 이어지거나 두 모수의 확률이 같으면 순증가하지 않으므로, 이 항목의 (2)의 (iii)은 검정력이 0 과 1 사이이고 두 확률이 다르다는 조건을 둔다. Proposition 14.4 는 지수족에서 단조 우도비를 얻는 것이고 (1)의 (ii)에 대응한다. Theorem 14.5 의 끝은 부등호의 방향이 반대인 가설에서 기각의 방향도 뒤집힌다고 적는다."
  - ref: guney-theory-of-statistics
    loc: "14.3절 Example 14.9–14.11 (p.118), 13.4절 Example 13.17 (p.109)"
    checked: original
    note: "예 '이항분포의 성공 확률에 관한 한쪽 검정'은 Example 14.9 와, 예 '번호표의 최댓값'은 균등분포를 다룬 Example 14.10 과, 예 '정규표본의 평균에 관한 한쪽 검정'은 Example 13.17 과 같은 발상이다. 코시분포를 쓴 반례는 Example 14.11 과 같은 대상을 다룬다."
  - ref: kolesar-eco517-lecture-notes
    loc: "9강 2절, Definition 1, Theorem 2 와 그 증명 (p.3–4)"
    checked: original
    note: "Theorem 2 는 다른 모수가 다른 확률을 준다고 두고, 검정력이 0 과 1 사이인 곳에서 검정력 함수가 순증가함을 네이만–피어슨 보조정리의 필요조건으로 보인다. 이 항목은 네이만–피어슨 보조정리의 (5)로 보인다. p.4 의 Example 1 과 3 의 이어지는 부분이 정규평균과 이항분포의 한쪽 검정을 다루고, 이 항목의 두 예와 같은 발상이다."
  - ref: guney-theory-of-statistics
    loc: "14.2절 Proposition 14.6 (p.117); 14.4.1절 (p.118–119), 14.4.3절 (p.120)"
    checked: original
    note: "Proposition 14.6 은 정규평균의 양쪽 대립가설에 균일최강력검정이 없음을 증명하고, 확인 질문 '정규평균의 예에서 H₀ : μ = μ₀ 대 H₁ : μ ≠ μ₀ 에도 이 정리를 쓸 수 있나요?'가 이와 같은 내용이다. 14.4.1절은 지수분포의 비율에 관한 한쪽 검정의 검정력을, 14.4.3절은 균등분포의 검정을 수로 살펴본다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 2절, Example 1 의 이어지는 부분 (p.4); 9강 3절 Example 4 (p.5)"
    checked: original
    note: "8강의 Example 1 은 분산을 아는 정규표본에서 한쪽 검정의 임계값을 유의수준에 맞춘다. 예 '정규표본의 평균에 관한 한쪽 검정'과 같은 검정이다. 9강의 Example 4 는 양쪽 대립가설에서 두 방향의 한쪽 검정이 서로 다른 곳에서 가장 좋음을 본다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 검정력 함수, 크기, 유의수준, 균일최강력검정은 [[statistical-test|가설과 검정]]의 것이고, 우도비 $\operatorname{LR}$과 네이만–피어슨 꼴은 [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 것이다. 통계모형, 이산형, 연속형, 통계량, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, $[0, \infty]$의 순서는 [[extended-nonnegative-reals]]의 것이다. 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고 순증가가 아니어도 된다. 연속형의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다.

$(p_\theta)$는 모수 집합 $\Theta$가 $\mathbb{R}$의 공집합이 아닌 부분집합이고 표본공간이 $\mathcal{X}$인 통계모형이며, $T : \mathcal{X} \to \mathbb{R}$는 통계량이다.

**단조 우도비.** $\theta < \theta'$인 모든 $\theta, \theta' \in \Theta$와 $T(x) \le T(y)$인 모든 $x, y \in \mathcal{X}$에서
$$
p_{\theta'}(x)\,p_\theta(y) \le p_\theta(x)\,p_{\theta'}(y)
$$
일 때, $(p_\theta)$가 $T$에 관한 **단조 우도비**(monotone likelihood ratio)를 갖는다고 한다. 연속형에서도 부등식을 모든 점에서 요구한다. 따라서 이것은 확률만이 아니라 고른 밀도 $p_\theta$에 관한 조건이다.

**문턱 꼴 검정.** $c$가 실수이고 $0 \le \gamma \le 1$일 때 $T(x) > c$이면 $1$, $T(x) = c$이면 $\gamma$, $T(x) < c$이면 $0$을 값으로 하는 함수를 $\tau_{c,\gamma}$로 쓴다. 연속형에서는 $\{T > c\}$와 $\{T = c\}$가 사건인 $c$에만 이 기호를 쓴다. $\tau_{c,\gamma}$는 검정이고, $T$가 클 때 기각하는 **문턱 꼴** 검정이라 한다.

다음이 성립한다. (2)와 (3)에서 $(p_\theta)$는 $T$에 관한 단조 우도비를 갖는다.

1. (단조 우도비의 판정)
   - (i) $(p_\theta)$가 $T$에 관한 단조 우도비를 갖는 것은 정확히, $\theta < \theta'$인 모든 $\theta, \theta' \in \Theta$에서 $p_\theta$에 대한 $p_{\theta'}$의 우도비 $\operatorname{LR}$이 다음을 만족할 때이다. $\operatorname{LR}$이 정해진 두 점 $x$, $y$에서 $T(x) \le T(y)$이면 $\operatorname{LR}(x) \le \operatorname{LR}(y)$이다. 이때 $T(x) = T(y)$이면 $\operatorname{LR}(x) = \operatorname{LR}(y)$이다.
   - (ii) 함수 $a : \Theta \to [0, \infty)$, $h : \mathcal{X} \to [0, \infty)$와 단조증가인 $w : \Theta \to \mathbb{R}$가 있어 모든 $\theta$와 $x$에서
     $$
     \begin{aligned}
     p_\theta(x) = {}&a(\theta)\,h(x) \\
     &\cdot \exp\bigl(w(\theta)\,T(x)\bigr)
     \end{aligned}
     $$
     이면 $(p_\theta)$는 $T$에 관한 단조 우도비를 갖는다. 이때 크기 $n$인 표본의 모형 $(p_\theta^{(n)})$은 $x$에서의 값이 $T(x(1)) + \cdots + T(x(n))$인 통계량에 관한 단조 우도비를 갖는다.
   - (iii) (방향 뒤집기) $(p_\theta)$가 $T$에 관한 단조 우도비를 가지면, $-\eta \in \Theta$인 실수 $\eta$ 전체의 집합을 모수 집합으로 하고 $q_\eta = p_{-\eta}$인 통계모형은 $-T$에 관한 단조 우도비를 갖는다.
2. (검정력의 단조성) $\theta, \theta' \in \Theta$, $\theta < \theta'$이고 $\tau = \tau_{c,\gamma}$라 하자.
   - (i) $\mathbb{E}_\theta(\tau) > 0$이면 실수 $k \ge 0$이 있어, $\tau$는 $p_0 = p_\theta$, $p_1 = p_{\theta'}$인 문제에서 문턱이 $k$인 네이만–피어슨 꼴이다.
   - (ii) $\mathbb{E}_\theta(\tau) \le \mathbb{E}_{\theta'}(\tau)$이다. 곧 $\tau$의 검정력 함수는 단조증가이다.
   - (iii) $0 < \mathbb{E}_\theta(\tau) < 1$이고 $P_\theta \ne P_{\theta'}$이면 $\mathbb{E}_\theta(\tau) < \mathbb{E}_{\theta'}(\tau)$이다.
3. (카를린–루빈 정리) $\theta_0 \in \Theta$이고, $\Theta_0 \subseteq \{\theta \in \Theta : \theta \le \theta_0\}$는 $\theta_0$을 원소로 가지며, $\Theta_1 \subseteq \{\theta \in \Theta : \theta > \theta_0\}$는 공집합이 아니라고 하자.
   - (i) $\alpha = \mathbb{E}_{\theta_0}(\tau_{c,\gamma}) > 0$이면, $\tau_{c,\gamma}$의 크기는 $\alpha$이고 $\tau_{c,\gamma}$는 $H_0 : \theta \in \Theta_0$ 대 $H_1 : \theta \in \Theta_1$의 유의수준 $\alpha$인 균일최강력검정이다. 특히 $H_0 : \theta \le \theta_0$ 대 $H_1 : \theta > \theta_0$에서 그렇다.
   - (ii) (반대 방향) $\Theta_0' \subseteq \{\theta \in \Theta : \theta \ge \theta_0\}$가 $\theta_0$을 원소로 갖고 $\Theta_1' \subseteq \{\theta \in \Theta : \theta < \theta_0\}$가 공집합이 아니라고 하자. $T(x) < c$이면 $1$, $T(x) = c$이면 $\gamma$, $T(x) > c$이면 $0$을 값으로 하는 검정 $\tau'$에서 $\alpha = \mathbb{E}_{\theta_0}(\tau') > 0$이면, $\tau'$의 크기는 $\alpha$이고 $\tau'$은 $H_0 : \theta \in \Theta_0'$ 대 $H_1 : \theta \in \Theta_1'$의 유의수준 $\alpha$인 균일최강력검정이다. 연속형에서는 $\{T < c\}$와 $\{T = c\}$가 사건이라고 둔다.
4. (문턱의 존재) $\theta_0 \in \Theta$이고 $0 < \alpha < 1$이라 하자. 이 번호에서는 단조 우도비를 가정하지 않는다.
   - (i) 이산형이거나, 연속형이고 모든 실수 $c$에서 $\{T > c\}$와 $\{T = c\}$가 사건이면, $\mathbb{E}_{\theta_0}(\tau_{c,\gamma}) = \alpha$인 실수 $c$와 $0 \le \gamma \le 1$인 $\gamma$가 있다.
   - (ii) 연속형이고, $T$가 열린구간 $J$로 가는 연속함수이며 $p_{\theta_0}$에 관해 $J$ 위의 밀도를 가지면([[density-of-a-statistic|연속인 통계량의 밀도]]), (i)의 가정이 성립하고 모든 실수 $c$에서 $P_{\theta_0}(T = c) = 0$이다. 따라서 $P_{\theta_0}(T > c) = \alpha$인 실수 $c$가 있고, 기각역이 $\{T > c\}$인 검정의 $\theta_0$에서의 기각 확률은 $\alpha$이다.
:::

:::english
Tests, power functions, size, level and uniformly most powerful tests are those of the entry on hypotheses and tests; the likelihood ratio $\operatorname{LR}$ and Neyman–Pearson form are those of the Neyman–Pearson lemma. Increasing functions need not be strictly increasing. Let $(p_\theta)$ be a statistical model whose parameter space $\Theta$ is a nonempty subset of $\mathbb{R}$, with sample space $\mathcal{X}$, and let $T : \mathcal{X} \to \mathbb{R}$ be a statistic.

**Monotone likelihood ratio.** The model has **monotone likelihood ratio** in $T$ if $p_{\theta'}(x)\,p_\theta(y) \le p_\theta(x)\,p_{\theta'}(y)$ for all $\theta < \theta'$ in $\Theta$ and all $x, y$ with $T(x) \le T(y)$. In the continuous type the inequality is also required at every point, so this is a condition on the chosen densities.

**Threshold tests.** For real $c$ and $0 \le \gamma \le 1$, let $\tau_{c,\gamma}$ be the function with value $1$ where $T > c$, $\gamma$ where $T = c$, and $0$ where $T < c$. In the continuous type the symbol is used only when $\{T > c\}$ and $\{T = c\}$ are events. It is a test, called a **threshold test** rejecting for large $T$.

The following hold. In (2) and (3), $(p_\theta)$ has monotone likelihood ratio in $T$.

1. (i) The model has monotone likelihood ratio in $T$ if and only if, for all $\theta < \theta'$ in $\Theta$, the likelihood ratio of $p_{\theta'}$ to $p_\theta$ satisfies $\operatorname{LR}(x) \le \operatorname{LR}(y)$ whenever it is defined at $x$ and $y$ and $T(x) \le T(y)$. Then $T(x) = T(y)$ implies $\operatorname{LR}(x) = \operatorname{LR}(y)$. (ii) If $p_\theta(x) = a(\theta)\,h(x)\exp(w(\theta)\,T(x))$ for all $\theta$, $x$ with $a : \Theta \to [0, \infty)$, $h : \mathcal{X} \to [0, \infty)$ and an increasing $w : \Theta \to \mathbb{R}$, then the model has monotone likelihood ratio in $T$, and the model of samples of size $n$ has monotone likelihood ratio in $T(x(1)) + \cdots + T(x(n))$. (iii) If $(p_\theta)$ has monotone likelihood ratio in $T$, then the model $q_\eta = p_{-\eta}$, with $\eta$ ranging over the real numbers such that $-\eta \in \Theta$, has monotone likelihood ratio in $-T$.
2. Let $\theta < \theta'$ in $\Theta$ and $\tau = \tau_{c,\gamma}$. (i) If $\mathbb{E}_\theta(\tau) > 0$, there is a real $k \ge 0$ such that $\tau$ is of Neyman–Pearson form with threshold $k$ for $p_0 = p_\theta$, $p_1 = p_{\theta'}$. (ii) $\mathbb{E}_\theta(\tau) \le \mathbb{E}_{\theta'}(\tau)$; that is, the power function of $\tau$ is increasing. (iii) If $0 < \mathbb{E}_\theta(\tau) < 1$ and $P_\theta \ne P_{\theta'}$, then $\mathbb{E}_\theta(\tau) < \mathbb{E}_{\theta'}(\tau)$.
3. (Karlin–Rubin theorem) Let $\theta_0 \in \Theta$, let $\Theta_0 \subseteq \{\theta \in \Theta : \theta \le \theta_0\}$ contain $\theta_0$, and let $\Theta_1 \subseteq \{\theta \in \Theta : \theta > \theta_0\}$ be nonempty. (i) If $\alpha = \mathbb{E}_{\theta_0}(\tau_{c,\gamma}) > 0$, then $\tau_{c,\gamma}$ has size $\alpha$ and is uniformly most powerful at level $\alpha$ for $H_0 : \theta \in \Theta_0$ against $H_1 : \theta \in \Theta_1$; in particular for $H_0 : \theta \le \theta_0$ against $H_1 : \theta > \theta_0$. (ii) Let $\Theta_0' \subseteq \{\theta \in \Theta : \theta \ge \theta_0\}$ contain $\theta_0$ and let $\Theta_1' \subseteq \{\theta \in \Theta : \theta < \theta_0\}$ be nonempty. Let $\tau'$ be the test with value $1$ where $T < c$, $\gamma$ where $T = c$, and $0$ where $T > c$ (in the continuous type, $\{T < c\}$ and $\{T = c\}$ are assumed to be events). If $\alpha = \mathbb{E}_{\theta_0}(\tau') > 0$, then $\tau'$ has size $\alpha$ and is uniformly most powerful at level $\alpha$ for $H_0 : \theta \in \Theta_0'$ against $H_1 : \theta \in \Theta_1'$.
4. Let $\theta_0 \in \Theta$ and $0 < \alpha < 1$; monotone likelihood ratio is not assumed here. (i) In the discrete type, or in the continuous type when $\{T > c\}$ and $\{T = c\}$ are events for every real $c$, there are a real $c$ and $\gamma \in [0, 1]$ with $\mathbb{E}_{\theta_0}(\tau_{c,\gamma}) = \alpha$. (ii) In the continuous type, if $T$ is a continuous function into an open interval $J$ and has a density on $J$ with respect to $p_{\theta_0}$, then the assumption of (i) holds and $P_{\theta_0}(T = c) = 0$ for every real $c$. Hence there is a real $c$ with $P_{\theta_0}(T > c) = \alpha$, and the test with rejection region $\{T > c\}$ rejects with probability $\alpha$ at $\theta_0$.
:::

## 직관

[[neyman-pearson-lemma|네이만–피어슨 보조정리]]는 두 모수 $\theta_0$과 $\theta_1$을 정해 두면 가장 좋은 검정을 알려 줍니다. 그런데 그 검정은 $\theta_1$에 따라 달라질 수 있습니다. 대립가설에 모수가 여럿이면 어느 모수를 겨냥해 검정을 만들어야 할지 알 수 없습니다.

단조 우도비는 이 걱정을 없애는 조건입니다. $T$의 값이 큰 점일수록 큰 모수 쪽을 더 편든다는 것이 언제나 성립하면, 어떤 $\theta_1 > \theta_0$을 겨냥하더라도 $T$가 큰 점부터 기각역에 담게 됩니다. 어디까지 담을지는 $\theta_0$에서의 확률만으로 정하므로 $\theta_1$은 답에 들어오지 않습니다. 검정 하나가 모든 $\theta_1$에서 한꺼번에 최강력입니다.

귀무가설이 $\theta_0$ 하나가 아니라 $\theta \le \theta_0$ 전체여도 되는 것은 (2) 덕분입니다. 검정력 함수가 단조증가이므로 귀무가설 가운데 기각할 확률이 가장 큰 곳은 끝점 $\theta_0$이고, 그곳에서만 크기를 맞추면 됩니다.

## 증명

:::idea
단조 우도비를 우도비 $\operatorname{LR}$의 말로 바꾸면, 문턱 꼴 검정은 두 모수를 어떻게 고르든 네이만–피어슨 꼴입니다. 그러면 네이만–피어슨 보조정리의 (5)가 검정력의 단조성을 주고, (2)가 최강력임을 줍니다. 문턱의 존재는 네이만–피어슨 보조정리의 (3)과 같은 방법으로 보입니다.
:::

:::hint[힌트 1]
(2)의 (i)에서 $k$를 찾을 때, 우도비가 정해진 점 가운데 $T(x) = c$인 것이 있으면 그 점의 우도비를 $k$로 두세요. $\mathbb{E}_\theta(\tau) > 0$은 이 값이 $\infty$가 아님을 보이는 데 쓰입니다.
:::

:::hint[힌트 2]
$H_0 : \theta \in \Theta_0$에서 유의수준 $\alpha$인 검정은 $H_0 : \theta \in \{\theta_0\}$에서도 유의수준 $\alpha$입니다. 비교할 검정이 많아져도 이긴다면 적을 때에도 이깁니다.
:::

:::proof
**1의 증명.** (i): $\theta < \theta'$을 고정하고 $D = \{p_\theta > 0\} \cup \{p_{\theta'} > 0\}$으로 두자. $D$는 $\operatorname{LR}$이 정해진 점 전체의 집합이다. $x \notin D$이거나 $y \notin D$이면 정의의 부등식의 두 쪽이 모두 $0$이다. $x, y \in D$에서 부등식 $p_{\theta'}(x)\,p_\theta(y) \le p_\theta(x)\,p_{\theta'}(y)$와 $\operatorname{LR}(x) \le \operatorname{LR}(y)$가 같은 말임을 보이면 된다. $p_\theta(x)$와 $p_\theta(y)$가 모두 양수이면 두 쪽을 $p_\theta(x)\,p_\theta(y)$로 나누면 된다. $p_\theta(y) = 0$이면 $\operatorname{LR}(y) = \infty$이고 부등식의 왼쪽은 $0$이므로 둘 다 성립한다. $p_\theta(x) = 0$이고 $p_\theta(y) > 0$이면 $p_{\theta'}(x) > 0$이므로 부등식의 왼쪽은 양수, 오른쪽은 $0$이고, $\operatorname{LR}(x) = \infty > \operatorname{LR}(y)$이므로 둘 다 성립하지 않는다. $T(x) = T(y)$이면 두 방향의 부등식이 모두 성립하므로 우도비가 같다.

(ii): $\theta < \theta'$이고 $T(x) \le T(y)$라 하자. $\bigl(w(\theta') - w(\theta)\bigr)\bigl(T(y) - T(x)\bigr) \ge 0$이므로
$$
\begin{aligned}
&w(\theta')\,T(x) + w(\theta)\,T(y) \\
&\quad \le w(\theta)\,T(x) + w(\theta')\,T(y)
\end{aligned}
$$
이다. 지수함수는 순증가이고([[exponential-function|지수함수]]의 (2)) 합을 곱으로 보내므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)), 두 쪽의 지수함수 값에 $0$ 이상인 수 $a(\theta)\,a(\theta')\,h(x)\,h(y)$를 곱하면 단조 우도비의 부등식이다. 표본의 모형에서는
$$
\begin{aligned}
p_\theta^{(n)}(x) = {}&a(\theta)^n\,h(x(1)) \cdots h(x(n)) \\
&\cdot \exp\Bigl(w(\theta)\sum_{i=1}^{n} T(x(i))\Bigr)
\end{aligned}
$$
이므로 같은 꼴이고, 방금 보인 것을 쓴다.

(iii): $\eta < \eta'$이고 $-T(x) \le -T(y)$라 하자. $\theta = -\eta'$, $\theta' = -\eta$로 두면 $\theta < \theta'$이고 $T(y) \le T(x)$이므로 $p_{\theta'}(y)\,p_\theta(x) \le p_\theta(y)\,p_{\theta'}(x)$이다. 곧 $q_{\eta'}(x)\,q_\eta(y) \le q_\eta(x)\,q_{\eta'}(y)$이다.

[[indicator-function|지시함수]]로 쓰면 $\tau_{c,\gamma} = \chi_{\{T > c\}} + \gamma\,\chi_{\{T = c\}}$이므로, 연속형에서 두 집합이 사건이면 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)에 의해 $\tau_{c,\gamma}$는 상자마다 적분가능하고 검정이다.

**2의 증명.** (i): $\operatorname{LR}$을 $p_\theta$에 대한 $p_{\theta'}$의 우도비, $D$를 그것이 정해진 점 전체의 집합이라 하자. $\mathbb{E}_\theta(\tau) > 0$이므로 $\tau(x_0)\,p_\theta(x_0) > 0$인 점 $x_0$이 있다. 모든 점에서 $\tau p_\theta = 0$이면 $\mathbb{E}_\theta(\tau) = 0$이기 때문이다. $\tau(x_0) > 0$이므로 $T(x_0) \ge c$이고, $p_\theta(x_0) > 0$이므로 $x_0 \in D$이고 $\operatorname{LR}(x_0) < \infty$이다. 실수 $k \ge 0$을 다음과 같이 정하면 $D$의 점 $x$에서 $T(x) > c$일 때 $\operatorname{LR}(x) \ge k$이고, $T(x) < c$일 때 $\operatorname{LR}(x) \le k$이며, $T(x) = c$일 때 $\operatorname{LR}(x) = k$임을 (1)의 (i)로 보이자.

- $T(x) = c$인 $x \in D$가 있을 때: 그런 점의 우도비는 (1)의 (i)에 의해 모두 같다. 그 값을 $k$로 둔다. $c \le T(x_0)$이므로 $k \le \operatorname{LR}(x_0) < \infty$이다. $T(x) > c$이거나 $T(x) < c$인 점에서의 부등식도 (1)의 (i)이다.
- 그런 점이 없을 때: $D$의 점 가운데 $T(x) < c$인 것이 없으면 $k = 0$으로 두고, 있으면 그런 점의 우도비의 [[upper-bound-and-supremum|상한]]을 $k$로 둔다. $T(x) < c \le T(x_0)$이면 $\operatorname{LR}(x) \le \operatorname{LR}(x_0)$이므로 $k$는 실수이다. $y \in D$이고 $T(y) > c$이면 $\operatorname{LR}(y)$는 이 우도비들의 상계이고 $0$ 이상이므로 $\operatorname{LR}(y) \ge k$이다.

$p_{\theta'}(x) > k\,p_\theta(x)$이면 $x \in D$이고 $\operatorname{LR}(x) > k$이므로 $T(x) > c$이고 $\tau(x) = 1$이다. $p_{\theta'}(x) < k\,p_\theta(x)$이면 $p_\theta(x) > 0$이고 $\operatorname{LR}(x) < k$이므로 $T(x) < c$이고 $\tau(x) = 0$이다. 따라서 $\tau$는 문턱이 $k$인 네이만–피어슨 꼴이다.

(ii), (iii): $\mathbb{E}_\theta(\tau) = 0$이면 (ii)는 분명하다. $\mathbb{E}_\theta(\tau) > 0$이면 (i)에 의해 $\tau$는 네이만–피어슨 꼴이므로, 두 부등식은 [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (5)이다.

**3의 증명.** (i): $\tau = \tau_{c,\gamma}$로 쓰자. $\theta \in \Theta_0$이면 $\theta \le \theta_0$이므로 (2)의 (ii)에 의해 $\mathbb{E}_\theta(\tau) \le \alpha$이고, $\theta_0 \in \Theta_0$에서 등호가 성립한다. 따라서 $\tau$의 크기는 $\alpha$이다. $\tau''$이 $\Theta_0$에 대한 유의수준 $\alpha$인 검정이고 $\theta_1 \in \Theta_1$이라 하자. $\theta_0 \in \Theta_0$이므로 $\mathbb{E}_{\theta_0}(\tau'') \le \alpha$이다. $\theta_0 < \theta_1$이고 $\alpha > 0$이므로 (2)의 (i)에 의해 $\tau$는 $p_0 = p_{\theta_0}$, $p_1 = p_{\theta_1}$인 문제에서 네이만–피어슨 꼴이다. 네이만–피어슨 보조정리의 (2)의 (i)에 의해 $\tau$는 이 문제에서 유의수준 $\alpha$인 최강력검정이므로 $\mathbb{E}_{\theta_1}(\tau'') \le \mathbb{E}_{\theta_1}(\tau)$이다.

(ii): (1)의 (iii)의 모형 $(q_\eta)$와 통계량 $-T$를 생각하자. $\tau'$은 $-T$가 $-c$보다 크면 $1$, 같으면 $\gamma$, 작으면 $0$이므로 이 모형의 문턱 꼴 검정이다. $\theta \ge \theta_0$은 $-\theta \le -\theta_0$이고 $\theta < \theta_0$은 $-\theta > -\theta_0$이므로, (i)을 이 모형과 $-\theta_0$에 쓰면 된다.

**4의 증명.** (i): 실수 $c$에서 $b(c) = P_{\theta_0}(T > c)$로 두자. $c \le c'$이면 $\{T > c'\} \subseteq \{T > c\}$이므로 $b(c') \le b(c)$이다. 자연수 $m$에 대한 사건 $\{T > m\}$은 감소하고 교집합이 $\emptyset$이며, $\{T > -m\}$은 증가하고 합집합이 $\mathcal{X}$이다. 따라서 이산형에서는 [[properties-of-probability|확률의 기본 성질]]의 (8), 연속형에서는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (6)에 의해 $b(m)$은 $0$으로, $b(-m)$은 $1$로 수렴한다. $0 < \alpha < 1$이므로 $K = \{c \in \mathbb{R} : b(c) \le \alpha\}$는 공집합이 아니고, $b(-m) > \alpha$인 자연수 $m$에 대하여 $-m$이 그 하계이다. $K$의 하한을 $c_*$라 하자([[infimum-exists|하한의 존재]]의 (4)). $b(c_* + 1/m) \le \alpha$이고 $b(c_* - 1/m) > \alpha$이다.

$\{T > c_* + 1/m\}$은 증가하고 합집합이 $\{T > c_*\}$이므로 $b(c_*) \le \alpha$이다. $\{T > c_* - 1/m\}$은 감소하고 교집합이 $\{T \ge c_*\}$이며, 이것은 사건 $\{T > c_*\}$와 $\{T = c_*\}$의 합집합이므로 사건이다. 따라서 $\alpha \le P_{\theta_0}(T \ge c_*)$이다. $r = P_{\theta_0}(T = c_*)$로 두면 $b(c_*) \le \alpha \le b(c_*) + r$이다. $r > 0$이면 $\gamma = (\alpha - b(c_*))/r$로, $r = 0$이면 $\gamma = 0$으로 두면 $0 \le \gamma \le 1$이고 $\mathbb{E}_{\theta_0}(\tau_{c_*,\gamma}) = b(c_*) + \gamma r = \alpha$이다.

(ii): $c \in J$이면 연속인 통계량의 밀도의 (7)의 (i)에 의해 $\{T \le c\}$와 $\{T = c\}$는 사건이고 $P_{\theta_0}(T = c) = 0$이다. $\{T > c\}$는 $\{T \le c\}$의 여집합이므로 사건이다. $c \notin J$이면 $J$가 구간이므로 $\{T > c\}$는 $\emptyset$이거나 $\mathcal{X}$이고, $\{T = c\} = \emptyset$이다. 어느 것이나 사건이고 $P_{\theta_0}(T = c) = 0$이다. (i)에서 얻은 $c$와 $\gamma$에 대하여 $\alpha = P_{\theta_0}(T > c) + \gamma \cdot 0 = P_{\theta_0}(T > c)$이다.
:::

## 예시와 반례

:::example[이항분포의 성공 확률에 관한 한쪽 검정]
$n$이 자연수이고 $\Theta = [0, 1]$이며 $p_\theta$가 시행 횟수 $n$, 성공 확률 $\theta$인 [[binomial-distribution|이항분포]]라 합시다. $T(x) = x$에 관한 단조 우도비를 가짐을 봅시다. $x \le y$이고 $\theta < \theta'$일 때, 두 쪽에 공통으로 든 인수를 떼면 부등식은 $d = y - x$에 대하여
$$
\begin{aligned}
&\bigl(\theta(1 - \theta')\bigr)^d \\
&\quad \le \bigl(\theta'(1 - \theta)\bigr)^d
\end{aligned}
$$
이 됩니다. $\theta(1 - \theta') \le \theta'(1 - \theta)$이므로 이것은 참입니다. 끝의 모수 $0$과 $1$도 들어 있습니다.

$n = 10$이고 $\theta_0 = 1/2$, $\alpha = 1/20$이면 네이만–피어슨 보조정리의 동전 예에서 셈한 것과 같이 $c = 8$, $\gamma = 67/75$입니다. 그 예에서는 $3/4$ 하나만 겨냥했지만, 카를린–루빈 정리에 의해 이 검정은 $H_0 : \theta \le 1/2$ 대 $H_1 : \theta > 1/2$의 유의수준 $1/20$인 균일최강력검정입니다.
:::

:::example[정규표본의 평균에 관한 한쪽 검정]
$\sigma > 0$을 정해 두고 $\Theta = \mathbb{R}$, $p_\mu = \varphi_{\mu,\sigma^2}$([[normal-distribution|정규분포]])이라 합시다.
$$
\begin{aligned}
p_\mu(t) = {}&\exp\Bigl(-\frac{\mu^2}{2\sigma^2}\Bigr) \cdot \varphi_{0,\sigma^2}(t) \\
&\cdot \exp\Bigl(\frac{\mu}{\sigma^2}\,t\Bigr)
\end{aligned}
$$
이므로 (1)의 (ii)의 꼴이고, 크기 $n$인 표본의 모형([[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]])은 합 $x(1) + \cdots + x(n)$에 관한, 따라서 표본평균 $\overline{X}_n$에 관한 단조 우도비를 갖습니다. $\overline{X}_n$은 $N(\mu, \sigma^2/n)$을 따릅니다. $H_0 : \mu \le \mu_0$ 대 $H_1 : \mu > \mu_0$에서 기각역이
$$
\Bigl\{\overline{X}_n > \mu_0 + z_\alpha\,\frac{\sigma}{\sqrt{n}}\Bigr\}
$$
인 검정은 $\mu_0$에서의 기각 확률이 $\alpha$이므로([[upper-normal-quantile|상위 α 분위수]]) 유의수준 $\alpha$인 균일최강력검정입니다. $\mu$에서의 기각 확률은 $1 - \Phi\bigl(z_\alpha - \sqrt{n}(\mu - \mu_0)/\sigma\bigr)$이고, [[standard-normal-cumulative-function|표준정규 누적함수]] $\Phi$가 순증가이므로 $\mu$를 따라 커집니다. 이 검정은 $\sigma$를 알아야 쓸 수 있습니다.
:::

:::example[번호표의 최댓값]
$\Theta$가 자연수 전체의 집합이고 $p_\theta$가 $\{1, \dots, \theta\}$의 각 점에서 $1/\theta$, 다른 자연수에서 $0$이라 합시다. $1$번부터 $\theta$번까지의 번호표 가운데 하나를 뽑는 모형입니다. $\theta < \theta'$일 때 우도비는 $x \le \theta$에서 $\theta/\theta'$이고 $\theta < x \le \theta'$에서 $\infty$이며, 그 밖에서는 정해지지 않습니다. (1)의 (i)에 의해 $T(x) = x$에 관한 단조 우도비를 갖습니다.

$H_0 : \theta \le 20$ 대 $H_1 : \theta > 20$에서 $19$보다 큰 번호가 나오면 기각하는 검정은 $\theta = 20$에서의 기각 확률이 $1/20$이고, 유의수준 $1/20$인 균일최강력검정입니다. $\theta \ge 20$에서의 기각 확률은 $1 - 19/\theta$이고, $\theta \le 19$에서는 $0$입니다. 이 검정력 함수는 단조증가이지만 $\theta \le 19$에서는 순증가가 아닙니다. (2)의 (iii)에서 검정력이 양수라는 조건을 뺄 수 없는 까닭입니다.
:::

:::counterexample[θ₀ 에서의 기각 확률이 0 이면 균일최강력이 아닐 수 있다]
번호표의 모형에서 $H_0 : \theta \le 3$ 대 $H_1 : \theta > 3$을 봅시다. $4$보다 큰 번호가 나오면 기각하는 검정은 문턱 꼴이고 크기가 $0$입니다. $3$보다 큰 번호가 나오면 기각하는 검정도 크기가 $0$입니다. $\theta = 4$에서의 검정력은 앞의 것이 $0$, 뒤의 것이 $1/4$입니다. 따라서 앞의 검정은 유의수준 $0$인 균일최강력검정이 아닙니다. (3)에서 $\alpha > 0$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[코시밀도를 옮긴 모형은 관측값에 관한 단조 우도비를 갖지 않는다]
$\Theta = \mathbb{R}$이고 $p_\theta(x) = \dfrac{1}{\pi(1 + (x - \theta)^2)}$이라 합시다. $p_0$은 자유도 $1$인 [[student-t-and-f-distributions|t분포]]의 밀도입니다. $p_0$에 대한 $p_1$의 우도비는
$$
\operatorname{LR}(x) = \frac{1 + x^2}{1 + (x - 1)^2}
$$
이고 $\operatorname{LR}(-3) = 10/17$, $\operatorname{LR}(0) = 1/2$, $\operatorname{LR}(1) = 2$입니다. $-3 < 0 < 1$에서 값이 줄었다가 커지므로 $T(x) = x$에 관해서도, $T(x) = -x$에 관해서도 단조 우도비를 갖지 않습니다. 모수가 커지면 밀도가 오른쪽으로 옮겨 간다는 것만으로는 단조 우도비가 나오지 않습니다.
:::

## 확인 질문

:::check[Θ 의 원소가 하나뿐이면 단조 우도비를 갖나요?]
네. $\theta < \theta'$인 두 모수가 없으므로 정의의 조건이 저절로 성립합니다. 다만 그때는 $\Theta_1$이 될 공집합이 아닌 집합이 없어서 (3)을 쓸 일이 없습니다.
:::

:::check[(3)의 (i)에서 귀무가설을 θ = θ₀ 하나로 바꾸면 균일최강력검정이 달라지나요?]
같은 $\tau_{c,\gamma}$를 쓰면 됩니다. (3)은 $\Theta_0$이 $\theta_0$을 원소로 갖고 $\theta_0$보다 큰 원소가 없기만 하면 성립합니다. 끝점에서 크기를 맞추면 $\theta_0$보다 작은 모수에서는 기각할 확률이 저절로 $\alpha$ 이하이기 때문입니다.
:::

:::check[정규평균의 예에서 H₀ : μ = μ₀ 대 H₁ : μ ≠ μ₀ 에도 이 정리를 쓸 수 있나요?]
쓸 수 없습니다. $\Theta_1$에 $\mu_0$보다 큰 모수와 작은 모수가 함께 들어 있기 때문입니다. $\mu_0$보다 큰 모수만 보면 표본평균이 클 때 기각하는 검정이, 작은 모수만 보면 표본평균이 작을 때 기각하는 검정이 가장 좋습니다.
:::
