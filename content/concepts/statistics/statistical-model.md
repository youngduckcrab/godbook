---
title: 통계모형과 통계량
title_en: Statistical Models and Statistics
aliases: [통계모형, 통계적 모형, 통계량, 모수 집합, 식별가능, 표본의 모형, statistical model, statistic, parameter space, identifiable]
kind: definition
field: statistics
msc: ["62A01", "62B05"]
level: undergrad
summary: 통계모형은 한 표본공간 위의 확률 분포를 모수마다 하나씩 정한 것이다. 표본공간이 가산이면 확률 질량 함수를, 유클리드 공간의 열린집합이면 밀도를 쓴다. 통계량은 모수를 쓰지 않고 표본만으로 정한 함수이고, 모수가 다르면 확률도 다른 모형을 식별가능하다고 한다. 두 경우를 함께 다루려고 합과 적분을 한 기호로 쓰는 약속을 둔다.
requires: [discrete-probability-space, random-variable-and-its-distribution, expectation, variance, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, indicator-function, finite-product-of-reals, euclidean-metric-on-rn, operations-on-countable-sets, product-probability-space, independent-random-variables, joint-distribution, binomial-distribution, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities]
sources:
  - ref: guney-theory-of-statistics
    loc: "7장 첫머리와 7.1절 Definitions, Definition 7.1 (p.54)"
    checked: original
    note: "7장 첫머리는 표본이 모수족 {f(·;θ) : θ ∈ Θ} 의 한 분포에서 나온다고 두고, Definition 7.1 은 모르는 모수에 의존하지 않는 표본의 가측함수를 통계량이라 한다. 이 항목은 측도를 쓰지 않으므로, 이산형에서는 표본공간 위의 모든 함수를 통계량이라 하고 연속형에서는 확률을 말할 때마다 사건인지를 따로 묻는다. 진술의 번호는 이 사이트의 이산 확률공간과 밀도에 관한 항목들로 증명한다."
  - ref: guney-theory-of-statistics
    loc: "12.2절 Consistency, Lemma 12.4 (p.90)"
    checked: original
    note: "Lemma 12.4 는 참 모수 θ₀ 과 다른 θ 의 확률이 P_θ₀ 과 다르다는 가정에 'identifiability' 라는 말을 붙인다. 이 항목은 이것을 모든 두 모수에 대해 요구하여 식별가능을 정의한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "3강 1절과 Remark 1 (p.2); 4강 1절 (p.1)"
    checked: original
    note: "3강은 통계적 모형(statistical model)과 모수공간을 정하고, Remark 1 에서 독립이고 분포가 같은 표본의 밀도를 곱으로 적는다. 4강은 통계량을 자료의 함수라 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{T \in B\}$, $\{T = t\}$와 분포, 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값과 분산은 [[expectation|기댓값]]과 [[variance|분산]]의 것이다. $[0, \infty]$는 [[extended-nonnegative-reals]]의 것이고, 집합 위의 합과 절대합가능은 [[sum-of-nonnegative-terms-over-a-set]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이고, 길이 $n$인 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $k$와 $n$은 자연수이고, $\mathbb{R}^k$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다.

연속형에서 쓰는 상자마다 적분가능, $\int_U f$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 밀도, 사건, 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이며, 기댓값과 분산은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 이 적분은 리만 적분의 상한이고 르베그 적분을 쓰지 않는다.

**통계모형.** $\Theta$를 공집합이 아닌 집합, $\mathcal{X}$를 집합, $(\theta, x) \in \Theta \times \mathcal{X}$에 실수 $p_\theta(x)$를 짝짓는 함수가 정해져 있다고 하자. 다음 둘 가운데 하나가 성립할 때 이것을 **통계모형**(statistical model)이라 한다.

- (**이산형**) $\mathcal{X}$는 가산집합이고, 모든 $\theta \in \Theta$에서 $(\mathcal{X}, p_\theta)$는 이산 확률공간이다.
- (**연속형**) $\mathcal{X}$는 $\mathbb{R}^k$의 공집합이 아닌 열린집합이고, 모든 $\theta \in \Theta$에서 $p_\theta$는 $\mathcal{X}$ 위의 밀도이다.

$\Theta$를 **모수 집합**(parameter space), 그 원소를 **모수**(parameter), $\mathcal{X}$를 **표본공간**이라 한다.

**확률과 기댓값.** 이산형에서 $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 이산 확률공간 $(\mathcal{X}, p_\theta)$의 확률, 기댓값, 분산이고, $\mathcal{X}$의 모든 부분집합이 사건이다. 연속형에서 이 기호들은 밀도 $p_\theta$에 관한 확률, 기댓값, 분산이다. 곧 $\chi_A : \mathcal{X} \to \mathbb{R}$가 상자마다 적분가능한 $A \subseteq \mathcal{X}$만 사건이고 $P_\theta(A) = \int_{\mathcal{X}} \chi_A\,p_\theta$이며, 사건인지는 $\theta$에 따라 달라지지 않는다. 기댓값과 분산은 상자마다 적분가능한 $h : \mathcal{X} \to \mathbb{R}$에만 쓰고, $h$의 값이 $0$ 이상이거나 $\mathbb{E}_\theta(|h|) < \infty$일 때 $\mathbb{E}_\theta(h) = \int_{\mathcal{X}} h\,p_\theta$이다.

**통계량.** 집합 $S$로 가는 함수 $T : \mathcal{X} \to S$를 **통계량**(statistic)이라 한다. $T$는 함수 하나이고 $\theta$마다 다른 함수가 아니다. 연속형에서는 $\{T \in B\}$가 사건일 때만 $P_\theta(T \in B)$를 쓴다.

**식별가능.** 통계모형이 **식별가능**(identifiable)한 것은 정확히 $\theta \ne \theta'$인 모든 $\theta, \theta' \in \Theta$에서 $P_\theta \ne P_{\theta'}$일 때이다. 곧 $P_\theta(A) \ne P_{\theta'}(A)$인 사건 $A$가 있다는 것이다.

**표본의 모형.** 통계모형 $(p_\theta)$의 크기 $n$인 **표본의 모형**을 다음과 같이 정한다. 이산형이면 $\mathcal{X}^n = \operatorname{Seq}(\mathcal{X}, \dots, \mathcal{X})$, 곧 $\{1, \dots, n\}$에서 $\mathcal{X}$로의 함수 전체의 집합([[operations-on-countable-sets|가산집합의 연산]])으로 둔다. 연속형이면 $x \in \mathbb{R}^{kn}$과 $1 \le i \le n$에 대하여 $x(i) = (x_{(i-1)k+1}, \dots, x_{ik}) \in \mathbb{R}^k$로 쓰고, 모든 $i$에서 $x(i) \in \mathcal{X}$인 $x \in \mathbb{R}^{kn}$ 전체의 집합을 $\mathcal{X}^n$으로 둔다. 두 경우 모두 $x \in \mathcal{X}^n$에서
$$
p_\theta^{(n)}(x) = p_\theta(x(1)) \cdots p_\theta(x(n))
$$
으로 정하고, $x$에서의 값이 $x(i)$인 통계량을 $X_i$로 쓴다. 연속형에서 이것은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]에서 정한, $p_\theta$에서 뽑은 크기 $n$인 표본이다.

다음이 성립한다. (1)–(4)에서 $(p_\theta)$는 표본공간이 $\mathcal{X}$인 통계모형이다.

1. (약속 (O)) $\int_{\mathcal{X}} f$를 **모형의 합**이라 하고, 이산형에서는 합 $\sum_{x \in \mathcal{X}} f(x)$, 연속형에서는 열린집합 위의 적분을 뜻하게 한다. 연속형에서는 상자마다 적분가능한 $f$에만 쓴다. $f$의 값이 모두 $0$ 이상이면 $\int_{\mathcal{X}} f$는 $[0, \infty]$의 원소로 늘 정해진다. 그렇지 않은 $f$에는 $\int_{\mathcal{X}} |f| < \infty$일 때만 쓰고, 이때 $\int_{\mathcal{X}} f$는 실수이다.
2. (모형의 합의 성질) $f$, $g$, $w$는 $\mathcal{X}$ 위의 실숫값 함수이고, 연속형에서는 모두 상자마다 적분가능하다고 하자.
   - (i) $f$, $g$의 값이 $0$ 이상이고 $c \ge 0$이 실수이면 $[0, \infty]$에서 $\int_{\mathcal{X}} (cf + g) = c\int_{\mathcal{X}} f + \int_{\mathcal{X}} g$이다. 이에 더해 모든 점에서 $f \le g$이면 $\int_{\mathcal{X}} f \le \int_{\mathcal{X}} g$이다.
   - (ii) $\int_{\mathcal{X}} w < \infty$이고 모든 점에서 $|f| \le w$이면 $\int_{\mathcal{X}} |f| < \infty$이다.
   - (iii) $\int_{\mathcal{X}} |f| < \infty$, $\int_{\mathcal{X}} |g| < \infty$이고 $c$가 실수이면 $\int_{\mathcal{X}} |cf + g| < \infty$이고 $\int_{\mathcal{X}} (cf + g) = c\int_{\mathcal{X}} f + \int_{\mathcal{X}} g$이다. $\bigl|\int_{\mathcal{X}} f\bigr| \le \int_{\mathcal{X}} |f|$이고, 모든 점에서 $f \le g$이면 $\int_{\mathcal{X}} f \le \int_{\mathcal{X}} g$이다.
   - (iv) $f$의 값이 $0$ 이상이고 $\int_{\mathcal{X}} f = 0$이면, 이산형에서는 모든 점에서 $f(x) = 0$이고 연속형에서는 $f$가 연속인 모든 점 $x$에서 $f(x) = 0$이다.
3. (확률과 기댓값을 한 꼴로) 모든 $\theta \in \Theta$에서 $\int_{\mathcal{X}} p_\theta = 1$이다. $A$가 사건이면 $P_\theta(A) = \int_{\mathcal{X}} \chi_A\,p_\theta$이고 $0 \le P_\theta(A) \le 1$이다. $h : \mathcal{X} \to \mathbb{R}$의 값이 $0$ 이상이거나 $h$의 기댓값이 있으면 $\mathbb{E}_\theta(h) = \int_{\mathcal{X}} h\,p_\theta$이다(연속형에서는 $h$가 상자마다 적분가능하다고 둔다).
4. (같은 확률) $\theta, \theta' \in \Theta$라 하자.
   - (i) 이산형에서 $P_\theta = P_{\theta'}$인 것은 정확히 $p_\theta = p_{\theta'}$일 때이다.
   - (ii) 연속형에서 $P_\theta = P_{\theta'}$인 것은 정확히 $p_\theta$와 $p_{\theta'}$이 모두 연속인 모든 점 $x \in \mathcal{X}$에서 $p_\theta(x) = p_{\theta'}(x)$일 때이다.
   - (iii) $\Theta$의 원소가 하나뿐이면 통계모형은 식별가능하다.
5. (표본의 모형) $(p_\theta^{(n)})$은 모수 집합이 $\Theta$이고 표본공간이 $\mathcal{X}^n$인 통계모형이고, $(p_\theta)$와 같은 형이다. 그 확률을 $P_\theta^{(n)}$으로 쓰자.
   - (i) 이산형이면 $(\mathcal{X}^n, p_\theta^{(n)})$은 $(\mathcal{X}, p_\theta)$ $n$개의 [[product-probability-space|곱 확률공간]]이고, 그 위에서 $X_1, \dots, X_n$은 [[independent-random-variables|서로 독립]]이고 모두 $(\mathcal{X}, p_\theta)$를 따른다.
   - (ii) 이산형이고, 이산 확률공간 $(\Omega, m)$ 위의 함수 $Y_1, \dots, Y_n : \Omega \to \mathcal{X}$가 서로 독립이고 모두 $(\mathcal{X}, p_\theta)$를 따른다고 하자. $\vec{Y}$가 그 [[joint-distribution|결합 함수]]이고 $P$가 $(\Omega, m)$의 확률이면 모든 $B \subseteq \mathcal{X}^n$에서 $P(\vec{Y} \in B) = P_\theta^{(n)}(B)$이다. 따라서 $\mathcal{X}^n$ 위의 모든 통계량 $T$에서 $T(\vec{Y})$와 $T$는 같은 분포를 갖는다.
   - (iii) $n = 1$이면 $x \in \mathcal{X}^1$에 $x(1)$을 짝짓는 함수는 $\mathcal{X}^1$에서 $\mathcal{X}$로의 전단사이고 $p_\theta^{(1)}(x) = p_\theta(x(1))$이다.
:::

:::english
Discrete probability spaces, events, probability, the events $\{T \in B\}$ and $\{T = t\}$ given by a function, distributions, expected value and variance, $[0, \infty]$, sums over a set, absolutely summable functions, the indicator function $\chi_A$, and products of finite sequences of real numbers are those of the corresponding entries. The numbers $k$ and $n$ are natural numbers, and $\mathbb{R}^k$ carries the Euclidean metric.

In the continuous type, integrability on every box and $\int_U f$ are those of the entry on integrals over open sets, and densities, events, probability, expected value and variance are those of the entries on densities. This integral is a supremum of Riemann integrals; the Lebesgue integral is not used.

**Statistical model.** Let $\Theta$ be a nonempty set and $\mathcal{X}$ a set, and let a function assigning a real number $p_\theta(x)$ to each $(\theta, x) \in \Theta \times \mathcal{X}$ be given. It is called a **statistical model** if one of the following holds.

- (**Discrete type**) $\mathcal{X}$ is countable, and $(\mathcal{X}, p_\theta)$ is a discrete probability space for every $\theta \in \Theta$.
- (**Continuous type**) $\mathcal{X}$ is a nonempty open subset of $\mathbb{R}^k$, and $p_\theta$ is a density on $\mathcal{X}$ for every $\theta \in \Theta$.

The set $\Theta$ is the **parameter space**, its elements are **parameters**, and $\mathcal{X}$ is the **sample space**.

**Probability and expected value.** In the discrete type, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$ are the probability, expected value and variance of the discrete probability space $(\mathcal{X}, p_\theta)$, and every subset of $\mathcal{X}$ is an event. In the continuous type, these symbols denote probability, expected value and variance with respect to the density $p_\theta$. That is, only sets $A \subseteq \mathcal{X}$ for which $\chi_A : \mathcal{X} \to \mathbb{R}$ is integrable on every box are events, and $P_\theta(A) = \int_{\mathcal{X}} \chi_A\,p_\theta$; being an event does not depend on $\theta$. Expected value and variance are used only for $h : \mathcal{X} \to \mathbb{R}$ integrable on every box, and $\mathbb{E}_\theta(h) = \int_{\mathcal{X}} h\,p_\theta$ when $h$ has nonnegative values or $\mathbb{E}_\theta(|h|) < \infty$.

**Statistic.** A function $T : \mathcal{X} \to S$ into a set $S$ is called a **statistic**. It is one function, not a different function for each $\theta$. In the continuous type $P_\theta(T \in B)$ is written only when $\{T \in B\}$ is an event.

**Identifiable.** A statistical model is **identifiable** exactly when $P_\theta \ne P_{\theta'}$ for all $\theta, \theta' \in \Theta$ with $\theta \ne \theta'$, that is, when there is an event $A$ with $P_\theta(A) \ne P_{\theta'}(A)$.

**Model of a sample.** The **model of a sample** of size $n$ from a statistical model $(p_\theta)$ is defined as follows. In the discrete type, $\mathcal{X}^n = \operatorname{Seq}(\mathcal{X}, \dots, \mathcal{X})$ is the set of all functions from $\{1, \dots, n\}$ to $\mathcal{X}$. In the continuous type, for $x \in \mathbb{R}^{kn}$ and $1 \le i \le n$ write $x(i) = (x_{(i-1)k+1}, \dots, x_{ik}) \in \mathbb{R}^k$, and let $\mathcal{X}^n$ be the set of all $x \in \mathbb{R}^{kn}$ with $x(i) \in \mathcal{X}$ for all $i$. In both cases, for $x \in \mathcal{X}^n$,
$$
p_\theta^{(n)}(x) = p_\theta(x(1)) \cdots p_\theta(x(n)),
$$
and $X_i$ denotes the statistic whose value at $x$ is $x(i)$. In the continuous type this is the sample of size $n$ from $p_\theta$ defined in the entry on independence and samples with densities.

The following hold. In (1)–(4), $(p_\theta)$ is a statistical model with sample space $\mathcal{X}$.

1. (Convention (O)) $\int_{\mathcal{X}} f$ is called the **sum over the model**; it means the sum $\sum_{x \in \mathcal{X}} f(x)$ in the discrete type and the integral over an open set in the continuous type. In the continuous type it is used only for $f$ integrable on every box. If all values of $f$ are nonnegative, $\int_{\mathcal{X}} f$ is always defined as an element of $[0, \infty]$. For other $f$ it is used only when $\int_{\mathcal{X}} |f| < \infty$, and then $\int_{\mathcal{X}} f$ is a real number.
2. (Properties of the sum over the model) Let $f$, $g$, $w$ be real-valued functions on $\mathcal{X}$, all integrable on every box in the continuous type.
   - (i) If $f$ and $g$ have nonnegative values and $c \ge 0$ is a real number, then $\int_{\mathcal{X}} (cf + g) = c\int_{\mathcal{X}} f + \int_{\mathcal{X}} g$ in $[0, \infty]$. If moreover $f \le g$ at every point, then $\int_{\mathcal{X}} f \le \int_{\mathcal{X}} g$.
   - (ii) If $\int_{\mathcal{X}} w < \infty$ and $|f| \le w$ at every point, then $\int_{\mathcal{X}} |f| < \infty$.
   - (iii) If $\int_{\mathcal{X}} |f| < \infty$, $\int_{\mathcal{X}} |g| < \infty$ and $c$ is a real number, then $\int_{\mathcal{X}} |cf + g| < \infty$ and $\int_{\mathcal{X}} (cf + g) = c\int_{\mathcal{X}} f + \int_{\mathcal{X}} g$. Also $\bigl|\int_{\mathcal{X}} f\bigr| \le \int_{\mathcal{X}} |f|$, and if $f \le g$ at every point then $\int_{\mathcal{X}} f \le \int_{\mathcal{X}} g$.
   - (iv) If $f$ has nonnegative values and $\int_{\mathcal{X}} f = 0$, then $f(x) = 0$ at every point in the discrete type, and $f(x) = 0$ at every point $x$ where $f$ is continuous in the continuous type.
3. (Probability and expected value in one form) $\int_{\mathcal{X}} p_\theta = 1$ for every $\theta \in \Theta$. If $A$ is an event, then $P_\theta(A) = \int_{\mathcal{X}} \chi_A\,p_\theta$ and $0 \le P_\theta(A) \le 1$. If $h : \mathcal{X} \to \mathbb{R}$ has nonnegative values or has an expected value, then $\mathbb{E}_\theta(h) = \int_{\mathcal{X}} h\,p_\theta$ (in the continuous type $h$ is assumed integrable on every box).
4. (Equal probabilities) Let $\theta, \theta' \in \Theta$.
   - (i) In the discrete type, $P_\theta = P_{\theta'}$ exactly when $p_\theta = p_{\theta'}$.
   - (ii) In the continuous type, $P_\theta = P_{\theta'}$ exactly when $p_\theta(x) = p_{\theta'}(x)$ at every point $x \in \mathcal{X}$ where both $p_\theta$ and $p_{\theta'}$ are continuous.
   - (iii) If $\Theta$ has only one element, the statistical model is identifiable.
5. (Model of a sample) $(p_\theta^{(n)})$ is a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}^n$, of the same type as $(p_\theta)$. Write $P_\theta^{(n)}$ for its probability.
   - (i) In the discrete type $(\mathcal{X}^n, p_\theta^{(n)})$ is the product probability space of $n$ copies of $(\mathcal{X}, p_\theta)$, and on it $X_1, \dots, X_n$ are mutually independent and all follow $(\mathcal{X}, p_\theta)$.
   - (ii) In the discrete type, let functions $Y_1, \dots, Y_n : \Omega \to \mathcal{X}$ on a discrete probability space $(\Omega, m)$ be mutually independent and all follow $(\mathcal{X}, p_\theta)$. If $\vec{Y}$ is their joint function and $P$ is the probability of $(\Omega, m)$, then $P(\vec{Y} \in B) = P_\theta^{(n)}(B)$ for every $B \subseteq \mathcal{X}^n$. Hence $T(\vec{Y})$ and $T$ are identically distributed for every statistic $T$ on $\mathcal{X}^n$.
   - (iii) If $n = 1$, the function sending $x \in \mathcal{X}^1$ to $x(1)$ is a bijection from $\mathcal{X}^1$ to $\mathcal{X}$, and $p_\theta^{(1)}(x) = p_\theta(x(1))$.
:::

## 직관

확률론의 문제는 확률공간 하나를 주고 시작합니다. 통계학의 문제에서는 확률공간의 후보가 여럿이고, 그 가운데 어느 것에서 자료가 나왔는지를 모릅니다. 후보마다 이름표 $\theta$를 붙여 모아 둔 것이 통계모형입니다. 동전의 앞면 확률을 모르면 $0$ 이상 $1$ 이하인 모든 수가 이름표가 됩니다.

통계량은 자료를 보고 계산할 수 있는 양입니다. $\theta$를 모르는 사람도 값을 구할 수 있어야 하므로, 정의에 $\theta$가 들어가서는 안 됩니다. 다만 통계량의 분포는 $\theta$에 따라 달라질 수 있습니다. 달라진다면 통계량의 값이 $\theta$에 대해 무엇인가를 말해 줍니다.

식별가능이라는 조건은 물음이 뜻을 갖기 위한 조건입니다. 두 이름표가 모든 사건에 같은 확률을 준다면, 자료를 아무리 모아도 둘을 가려낼 수 없습니다. 정의에서 $p_\theta$가 아니라 $P_\theta$를 비교한 까닭은 연속형에 있습니다. 밀도는 점 하나에서 값을 바꾸어도 확률이 그대로이므로, 함수로서 다르다는 것만으로는 확률이 다르다고 할 수 없습니다.

약속 (O)는 같은 증명을 두 번 쓰지 않으려는 것입니다. 많은 증명이 합의 선형성과 단조성만 쓰고, 그 점에서는 이산형과 연속형이 같습니다. 두 형이 갈라지는 곳은 (2)의 (iv)와 (4)입니다. $0$ 이상인 함수의 합이 $0$이면 모든 값이 $0$이지만, 적분이 $0$이면 연속인 점에서만 $0$이라고 말할 수 있습니다. (4)에서도 연속형은 연속인 점의 값만 비교합니다.

## 성질의 증명

:::proof
**1의 증명.** 이산형에서 $f$의 값이 $0$ 이상이면 합은 [[sum-of-nonnegative-terms-over-a-set]]의 정의에 의해 $[0, \infty]$의 원소이고, $\int_{\mathcal{X}} |f| < \infty$이면 $f$는 절대합가능하므로 합이 실수이다. 값이 $0$ 이상이고 합이 유한한 $f$에서 두 정의가 같은 수를 준다는 것은 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (1)의 (ii)이다. 연속형에서는 [[integral-on-an-open-set|열린집합 위의 적분]]의 정의 그대로이다.

**2의 증명.** 이산형에서 (i)은 [[sum-of-nonnegative-terms-over-a-set]]의 (3)과 (4)이고, (ii)는 절대합가능한 함수의 (4)의 (iii), (iii)은 그 항목의 (3)과 (4)의 (i), (ii)이며, (iv)는 [[sum-of-nonnegative-terms-over-a-set]]의 (5)이다. 연속형에서 (i)은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i), (ii)는 (4)의 (iii), (iii)은 (4)의 (ii), (iv)는 (7)의 (i)이다.

**3의 증명.** 연속형에서 $\int_{\mathcal{X}} p_\theta = 1$은 밀도의 정의이고 나머지 두 식은 확률과 기댓값의 정의이다. 이산형에서 $\int_{\mathcal{X}} p_\theta = 1$은 이산 확률공간의 정의이고, $\mathbb{E}_\theta(h) = \int_{\mathcal{X}} h\,p_\theta$는 기댓값의 정의이다. $A \subseteq \mathcal{X}$이면 $\chi_A\,p_\theta$는 $A$ 밖에서 $0$이므로 [[sum-of-nonnegative-terms-over-a-set]]의 (3)에 의해
$$
\begin{aligned}
\sum_{x \in \mathcal{X}} \chi_A(x)\,p_\theta(x) &= \sum_{x \in A} p_\theta(x) \\
&= P_\theta(A)
\end{aligned}
$$
이다. 두 형 모두 $0 \le \chi_A\,p_\theta \le p_\theta$이므로 (2)의 (i)에 의해 $0 \le P_\theta(A) \le 1$이다.

**4의 증명.** (i)은 [[discrete-probability-space|이산 확률공간]]의 (5)이다. (iii)은 $\theta \ne \theta'$인 $\theta, \theta' \in \Theta$가 없으므로 성립한다. (ii)는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (7)의 (i)에서 (가)와 (라)가 같다는 것이다.

**5의 증명.** 이산형이라 하자. $(\mathcal{X}^n, p_\theta^{(n)})$은 정의 그대로 $(\mathcal{X}, p_\theta)$ $n$개의 곱 확률공간이고, [[product-probability-space|곱 확률공간]]의 (3)에 의해 이산 확률공간이다. $\mathcal{X}^n$은 $\theta$에 따라 달라지지 않으므로 $(p_\theta^{(n)})$은 이산형 통계모형이다. $X_i$는 $i$번째 좌표 함수이므로 (i)은 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)이다. (ii)의 가정 아래에서 같은 항목의 (6)의 (ii)에 의해 $\vec{Y}$는 $(\mathcal{X}^n, p_\theta^{(n)})$을 따르고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 모든 $B \subseteq \mathcal{X}^n$에서 $P(\vec{Y} \in B) = \sum_{x \in B} p_\theta^{(n)}(x) = P_\theta^{(n)}(B)$이다. $T : \mathcal{X}^n \to S$이고 $t \in S$이면 $B = \{T = t\}$로 두어 $P(T(\vec{Y}) = t) = P_\theta^{(n)}(T = t)$이다.

연속형이라 하자. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (1)에 의해 $\mathcal{X}^n$은 $\mathbb{R}^{kn}$의 공집합이 아닌 열린집합이고 $p_\theta^{(n)}$은 그 위의 밀도이다. $\mathcal{X}^n$은 $\theta$에 따라 달라지지 않으므로 $(p_\theta^{(n)})$은 연속형 통계모형이다.

(iii)에서 $\{1\}$에서 $\mathcal{X}$로의 함수는 $1$에서의 값으로 정해지고 그 값은 아무것이나 될 수 있다. 연속형에서는 $\mathcal{X}^1 = \mathcal{X}$이고 $x(1) = x$이다. 항이 하나인 곱은 그 항이다.
:::

## 예시와 반례

:::example[동전 던지기의 표본]
$\mathcal{X} = \{0, 1\}$, $\Theta = [0, 1]$이고 $p_\theta(1) = \theta$, $p_\theta(0) = 1 - \theta$라 합시다. $(\mathcal{X}, p_\theta)$는 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]이고, $\theta \ne \theta'$이면 $p_\theta(1) \ne p_{\theta'}(1)$이므로 이 모형은 식별가능합니다.

크기 $n$인 표본의 모형은 성공 확률이 $\theta$인 $n$번의 베르누이 시행입니다. $k(x) = x(1) + \cdots + x(n)$으로 두면 곱 확률공간의 (5)의 (ii)에 의해
$$
p_\theta^{(n)}(x) = \theta^{k(x)}(1 - \theta)^{n - k(x)}
$$
입니다. $k$는 통계량이고, 성공의 비율 $k/n$도 통계량입니다. $x$에서의 값이 $k(x)/n - \theta$인 것은 통계량이 아닙니다. 값을 구하려면 $\theta$를 알아야 하고, $\theta$마다 다른 함수이기 때문입니다.
:::

:::example[받침이 모수에 따라 달라지는 균등분포]
실수를 $\mathbb{R}^1$의 점으로 보고 $\mathcal{X} = (0, \infty)$, $\Theta = (0, \infty)$라 합시다. $0 < x \le \theta$이면 $p_\theta(x) = 1/\theta$, $x > \theta$이면 $p_\theta(x) = 0$으로 정하면 연속형 통계모형입니다. 밀도가 양수인 곳은 $\theta$에 따라 달라지지만, 표본공간 $\mathcal{X}$는 모든 $\theta$에서 같은 집합으로 두었습니다.

$p_\theta$는 $\theta$에서 불연속입니다. 그래도 이 모형은 식별가능합니다. $\theta < \theta'$이면 $\theta < x < \theta'$인 점 $x$에서 두 밀도는 모두 연속이고 $p_\theta(x) = 0$, $p_{\theta'}(x) = 1/\theta'$이므로, (4)의 (ii)에 의해 $P_\theta \ne P_{\theta'}$입니다.
:::

:::counterexample[부호를 알 수 없는 모수]
$\mathcal{X} = \{0, 1\}$, $\Theta = [-1, 1]$이고 $p_\theta(1) = \theta^2$, $p_\theta(0) = 1 - \theta^2$이라 합시다. 이것도 이산형 통계모형입니다. 그런데 $p_{1/2} = p_{-1/2}$이므로 (4)의 (i)에 의해 $P_{1/2} = P_{-1/2}$이고, 이 모형은 식별가능하지 않습니다. 표본을 아무리 크게 잡아도 $p_{1/2}^{(n)} = p_{-1/2}^{(n)}$이므로 두 모수를 가려낼 수 없습니다. $\Theta$를 $[0, 1]$로 줄이면 식별가능해집니다.
:::

:::counterexample[함수로는 다르지만 확률은 같은 두 밀도]
$\mathcal{X} = (0, 1)$, $\Theta = \{1, 2\}$라 하고, $p_1$은 모든 점에서 값이 $1$, $p_2$는 $x = 1/2$에서만 값이 $2$이고 다른 점에서는 $1$이라 합시다. 점 하나에서 값을 바꾸어도 리만 적분은 달라지지 않으므로 둘 다 밀도입니다. $p_1 \ne p_2$이지만, 둘이 모두 연속인 점은 $1/2$이 아닌 점이고 거기서 값이 같으므로 (4)의 (ii)에 의해 $P_1 = P_2$입니다. 이 모형은 식별가능하지 않습니다. 이산형의 판정 (4)의 (i)을 연속형에 그대로 쓸 수 없는 까닭입니다.
:::

## 확인 질문

:::check[동전 던지기의 표본에서 첫 번째 결과 x(1) 은 통계량인가요? 언제나 값이 3 인 함수는 어떤가요?]
둘 다 통계량입니다. $\theta$를 쓰지 않고 정해지는 $\mathcal{X}^n$ 위의 함수이기만 하면 됩니다. 통계량이라는 말은 그것이 $\theta$를 알아내는 데 쓸모 있다는 뜻이 아닙니다.
:::

:::check[이산형에서 $\int_{\mathcal{X}} f = 0$이고 $f$의 값이 음수일 수 있으면 $f = 0$이라 할 수 있나요?]
없습니다. (2)의 (iv)는 값이 $0$ 이상인 함수에 대한 것입니다. $\mathcal{X} = \{0, 1\}$에서 $f(0) = 1$, $f(1) = -1$이면 합은 $0$이지만 $f$는 $0$이 아닙니다.
:::
