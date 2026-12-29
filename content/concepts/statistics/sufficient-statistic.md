---
title: 충분통계량
title_en: Sufficient Statistics
aliases: [충분통계량, 충분성, 공통 조건부 확률, sufficient statistic, sufficiency]
kind: definition
field: statistics
msc: ["62B05"]
level: undergrad
summary: 이산형 통계모형에서 통계량의 값을 알고 난 뒤의 조건부 확률이 모수에 따라 달라지지 않으면 그 통계량을 충분통계량이라 한다. 나눗셈 없는 등식으로 판정하는 법과 모든 모수에 공통인 조건부 확률을 정하고, 베르누이 표본과 포아송 표본의 합이 충분통계량임을 보인다. 관측이 둘 이상이면 첫 관측 하나만으로는 충분하지 않다.
requires: [statistical-model, conditional-probability, conditional-expectation, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, binomial-coefficient, factorial-from-zero, power-of-a-real-number, injective-surjective-bijective, binomial-distribution, poisson-distribution, properties-of-probability, product-probability-space, finite-product-of-reals, laws-of-exponential-function, sums-of-binomial-poisson-geometric]
sources:
  - ref: guney-theory-of-statistics
    loc: "9.1절 Definitions, Definition 9.1 (p.70); 9.3절 Worked Examples, Example 9.10 (p.72), Example 9.14 (p.73)"
    checked: original
    note: "Definition 9.1 은 T = t 가 주어졌을 때 X 의 조건부 분포가 θ 와 상관없으면 T 를 θ 에 대한 충분통계량이라 한다. 이 항목은 이산형만 다루고, 조건부 확률을 쓸 수 없는 θ, 곧 T = t 의 확률이 0 인 θ 를 정의에서 드러내어 뺀다. Example 9.10 은 베르누이 표본의 합에서 조건부 확률이 1/C(n, t) 임을 보인다. (6)이 이것이다. Example 9.14 는 포아송 표본의 합 T 가 주어졌을 때 첫 관측의 조건부 분포가 시행 t 번, 성공 확률 1/n 의 이항분포임을 쓴다. (7)은 표본 전체의 조건부 확률을 적는다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 1절, Definition 1, Remark 1 (p.1), Example 1 (p.2); 2절 (p.4)"
    checked: original
    note: "Definition 1 의 충분통계량은 조건부 분포로 정한 같은 뜻이다. Remark 1 은 통계량이 표본공간의 분할을 정한다고 본다. 직관의 설명이 이 관점을 쓴다. Example 1 은 크기 3 인 베르누이 표본에서 합이 만드는 분할과 조건부 확률 1/3 을 적으며, (6)의 n = 3 인 경우이다. p.4 는 충분통계량의 일대일 함수도 충분하다고 적는다. (4)의 (i)이 이것이고, 이 항목은 통계량의 값의 집합 위에서만 단사이면 된다고 적는다. p.4 는 자료 자신이 충분하고, 충분통계량에 다른 통계량을 덧붙여도 충분하다고도 적는다. 뒤의 것은 셋째 확인 질문과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$, $\mathbb{E}_\theta$, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $P_\theta^{(n)}$은 [[statistical-model|통계모형과 통계량]]의 것이다. 조건부 확률과 조건부 기댓값은 [[conditional-probability|조건부 확률]]과 [[conditional-expectation|조건부 기댓값]]의 것이고, 집합 위의 합은 [[sum-of-nonnegative-terms-over-a-set]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. 이항계수 $C(n, t)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다. 계승 $t!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이고, 거듭제곱($0^0 = 1$)은 [[power-of-a-real-number]]의 것이다. 아래에서 $(p_\theta)$는 이산형 통계모형이고 $T : \mathcal{X} \to S$는 통계량이다.

$t \in S$마다
$$
\Theta_t = \{\theta \in \Theta : P_\theta(T = t) > 0\}
$$
로 둔다. $\Theta_t$는 $T = t$가 주어졌을 때의 조건부 확률을 쓸 수 있는 모수 전체의 집합이고, 공집합일 수 있다.

**충분통계량.** $T$가 **충분통계량**(sufficient statistic)인 것은 정확히 모든 $t \in S$, 모든 $x \in \mathcal{X}$, 모든 $\theta, \theta' \in \Theta_t$에서
$$
P_\theta(\{x\} \mid T = t) = P_{\theta'}(\{x\} \mid T = t)
$$
일 때이다. 이때 "$T$는 충분하다"고도 한다. $\Theta_t$의 원소가 하나 이하인 $t$에서는 이 조건이 저절로 성립한다.

**공통 조건부 확률.** $T$가 충분통계량이고 $x \in \mathcal{X}$, $t \in S$라 하자. $\Theta_t \ne \emptyset$이면 집합 $\{P_\theta(\{x\} \mid T = t) : \theta \in \Theta_t\}$의 원소는 정확히 하나이다. 그 원소를 $q_T(x \mid t)$로 쓰고, $\Theta_t = \emptyset$이면 $q_T(x \mid t) = 0$으로 정한다. $q_T(x \mid t)$를 $T$의 **공통 조건부 확률**이라 한다. 이것은 $\theta$를 하나 골라 정한 것이 아니다.

다음이 성립한다.

1. (나눗셈 없는 판정) $T$가 충분통계량인 것은 정확히 모든 $x \in \mathcal{X}$와 모든 $\theta, \theta' \in \Theta$에서
   $$
   \begin{aligned}
   &p_\theta(x)\,P_{\theta'}(T = T(x)) \\
   &\quad = p_{\theta'}(x)\,P_\theta(T = T(x))
   \end{aligned}
   $$
   일 때이다.
2. (공통 조건부 확률의 성질) $T$가 충분통계량이라 하자.
   - (i) 모든 $x$, $t$에서 $q_T(x \mid t) \ge 0$이고, $T(x) \ne t$이면 $q_T(x \mid t) = 0$이다.
   - (ii) $\theta \in \Theta_t$이고 $A \subseteq \mathcal{X}$이면 $P_\theta(A \mid T = t) = \sum_{x \in A} q_T(x \mid t)$이다. 특히 $\Theta_t \ne \emptyset$이면 $\sum_{x \in \mathcal{X}} q_T(x \mid t) = 1$이다.
   - (iii) 모든 $\theta \in \Theta$와 $x \in \mathcal{X}$에서 $p_\theta(x) = P_\theta(T = T(x))\,q_T(x \mid T(x))$이다.
3. (조건부 기댓값) $T$가 충분통계량이고 $W : \mathcal{X} \to \mathbb{R}$이며 $\Theta_t \ne \emptyset$이라 하자.
   - (i) $W$의 값이 $0$ 이상이면 모든 $\theta \in \Theta_t$에서 $\mathbb{E}_\theta(W \mid T = t) = \sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t)$이고, 이것은 $[0, \infty]$의 원소이다.
   - (ii) 어떤 $\theta \in \Theta_t$에서 $W$가 $T = t$가 주어졌을 때 조건부 기댓값이 있으면 모든 $\theta \in \Theta_t$에서 그렇고, 그 값은 모두 $\sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t)$이다. 어떤 $\theta \in \Theta_t$에서 $\mathbb{E}_\theta(|W|) < \infty$이면 이 가정이 성립한다.
4. (단사인 함수)
   - (i) $T$가 충분통계량이고 $\varphi : S \to S'$이 $T(\mathcal{X})$ 위에서 [[injective-surjective-bijective|단사]]이면 $\varphi \circ T$도 충분통계량이다.
   - (ii) $T$가 단사이면 충분통계량이다. 특히 $x$에서의 값이 $x$인 통계량은 충분하다.
5. (상수인 통계량과 모수가 하나인 모형)
   - (i) $T$의 값이 모든 점에서 같으면, $T$가 충분통계량인 것은 정확히 모든 $\theta, \theta' \in \Theta$에서 $p_\theta = p_{\theta'}$일 때이다.
   - (ii) $\Theta$의 원소가 하나뿐이면 모든 통계량이 충분하다.
6. (베르누이 표본의 합) $\Theta \subseteq [0, 1]$이고 $p_\theta$가 $\mathcal{X} = \{0, 1\}$ 위의 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]라 하자. 크기 $n$인 표본의 모형에서 $k(x) = x(1) + \cdots + x(n)$은 충분통계량이다. $t \in \{0, \dots, n\}$이고 $\Theta_t \ne \emptyset$이면, $k(x) = t$인 모든 $x$에서
   $$
   q_k(x \mid t) = \frac{1}{C(n, t)}
   $$
   이다.
7. (포아송 표본의 합) $\Theta \subseteq [0, \infty)$이고 $p_\theta$가 $\mathcal{X} = \{j \in \mathbb{Z} : 0 \le j\}$ 위의 모수가 $\theta$인 [[poisson-distribution|포아송분포]]라 하자. 크기 $n$인 표본의 모형에서 $R(x) = x(1) + \cdots + x(n)$은 충분통계량이다. $t \in \mathcal{X}$이고 $\Theta_t \ne \emptyset$이면, $R(x) = t$인 모든 $x$에서
   $$
   q_R(x \mid t) = \frac{t!}{x(1)! \cdots x(n)!}\,\Bigl(\frac1n\Bigr)^t
   $$
   이다.
8. (첫 관측만으로는 부족하다) (6)의 모형에서 $n \ge 2$이고 $\Theta$가 서로 다른 두 양수를 원소로 가지면, 통계량 $X_1(x) = x(1)$은 충분하지 않다.
:::

:::english
Statistical models of discrete type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $P_\theta$, $\mathbb{E}_\theta$, and the model of a sample $\mathcal{X}^n$, $p_\theta^{(n)}$, $P_\theta^{(n)}$ are those of the entry on statistical models. Conditional probability, conditional expectation, sums over a set, binomial coefficients $C(n, t)$ (regarded as real numbers), factorials with $0! = 1$, and powers with $0^0 = 1$ are those of the corresponding entries. Below, $(p_\theta)$ is a statistical model of discrete type and $T : \mathcal{X} \to S$ is a statistic.

For $t \in S$ let
$$
\Theta_t = \{\theta \in \Theta : P_\theta(T = t) > 0\}.
$$
This is the set of all parameters for which the conditional probability given $T = t$ is available; it may be empty.

**Sufficient statistic.** $T$ is a **sufficient statistic** exactly when for all $t \in S$, all $x \in \mathcal{X}$ and all $\theta, \theta' \in \Theta_t$
$$
P_\theta(\{x\} \mid T = t) = P_{\theta'}(\{x\} \mid T = t).
$$
We also say that $T$ is sufficient. The condition holds automatically for every $t$ for which $\Theta_t$ has at most one element.

**Common conditional probability.** Let $T$ be a sufficient statistic, $x \in \mathcal{X}$ and $t \in S$. If $\Theta_t \ne \emptyset$, the set $\{P_\theta(\{x\} \mid T = t) : \theta \in \Theta_t\}$ has exactly one element. That element is written $q_T(x \mid t)$, and $q_T(x \mid t) = 0$ if $\Theta_t = \emptyset$. We call $q_T(x \mid t)$ the **common conditional probability** of $T$. It is not defined by choosing some $\theta$.

The following hold.

1. (Criterion without division) $T$ is a sufficient statistic exactly when for all $x \in \mathcal{X}$ and all $\theta, \theta' \in \Theta$
   $$
   \begin{aligned}
   &p_\theta(x)\,P_{\theta'}(T = T(x)) \\
   &\quad = p_{\theta'}(x)\,P_\theta(T = T(x)).
   \end{aligned}
   $$
2. (Properties of the common conditional probability) Let $T$ be a sufficient statistic.
   - (i) $q_T(x \mid t) \ge 0$ for all $x$, $t$, and $q_T(x \mid t) = 0$ if $T(x) \ne t$.
   - (ii) If $\theta \in \Theta_t$ and $A \subseteq \mathcal{X}$, then $P_\theta(A \mid T = t) = \sum_{x \in A} q_T(x \mid t)$. In particular $\sum_{x \in \mathcal{X}} q_T(x \mid t) = 1$ if $\Theta_t \ne \emptyset$.
   - (iii) $p_\theta(x) = P_\theta(T = T(x))\,q_T(x \mid T(x))$ for all $\theta \in \Theta$ and $x \in \mathcal{X}$.
3. (Conditional expectation) Let $T$ be a sufficient statistic, $W : \mathcal{X} \to \mathbb{R}$, and $\Theta_t \ne \emptyset$.
   - (i) If $W$ has nonnegative values, then $\mathbb{E}_\theta(W \mid T = t) = \sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t)$ for every $\theta \in \Theta_t$, and this is an element of $[0, \infty]$.
   - (ii) If for some $\theta \in \Theta_t$ the function $W$ has a conditional expectation given $T = t$, then it does so for every $\theta \in \Theta_t$, and all these values are $\sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t)$. The assumption holds if $\mathbb{E}_\theta(|W|) < \infty$ for some $\theta \in \Theta_t$.
4. (Injective functions)
   - (i) If $T$ is a sufficient statistic and $\varphi : S \to S'$ is injective on $T(\mathcal{X})$, then $\varphi \circ T$ is also a sufficient statistic.
   - (ii) If $T$ is injective, it is a sufficient statistic. In particular the statistic whose value at $x$ is $x$ is sufficient.
5. (Constant statistics and models with one parameter)
   - (i) If $T$ takes the same value at every point, then $T$ is a sufficient statistic exactly when $p_\theta = p_{\theta'}$ for all $\theta, \theta' \in \Theta$.
   - (ii) If $\Theta$ has only one element, every statistic is sufficient.
6. (Sum of a Bernoulli sample) Let $\Theta \subseteq [0, 1]$ and let $p_\theta$ be the Bernoulli distribution on $\mathcal{X} = \{0, 1\}$ with success probability $\theta$. In the model of a sample of size $n$, $k(x) = x(1) + \cdots + x(n)$ is a sufficient statistic. If $t \in \{0, \dots, n\}$ and $\Theta_t \ne \emptyset$, then for every $x$ with $k(x) = t$
   $$
   q_k(x \mid t) = \frac{1}{C(n, t)}.
   $$
7. (Sum of a Poisson sample) Let $\Theta \subseteq [0, \infty)$ and let $p_\theta$ be the Poisson distribution with parameter $\theta$ on $\mathcal{X} = \{j \in \mathbb{Z} : 0 \le j\}$. In the model of a sample of size $n$, $R(x) = x(1) + \cdots + x(n)$ is a sufficient statistic. If $t \in \mathcal{X}$ and $\Theta_t \ne \emptyset$, then for every $x$ with $R(x) = t$
   $$
   q_R(x \mid t) = \frac{t!}{x(1)! \cdots x(n)!}\,\Bigl(\frac1n\Bigr)^t.
   $$
8. (The first observation alone is not enough) In the model of (6), if $n \ge 2$ and $\Theta$ has two different positive elements, then the statistic $X_1(x) = x(1)$ is not sufficient.
:::

## 직관

동전을 $n$번 던진 기록을 가지고 있는데, 친구에게는 앞면이 나온 횟수만 알려 준다고 합시다. 친구는 앞면 확률 $\theta$에 대해 우리보다 덜 알게 될까요? (6)은 그렇지 않다고 말합니다. 횟수가 $t$라는 것을 알고 나면, 앞면이 나온 자리는 $C(n, t)$가지가 모두 같은 확률이고 그 확률에는 $\theta$가 들어 있지 않습니다. 친구가 기록이 필요하면 $C(n, t)$가지 가운데 하나를 고르게 뽑으면 됩니다. 그렇게 만든 기록은 원래 기록과 같은 분포를 갖습니다. (2)의 (iii)이 이 말을 식으로 쓴 것입니다.

통계량은 표본공간을 값이 같은 점끼리 묶어 조각으로 나눕니다. 충분하다는 것은 한 조각 안에서 확률이 나뉘는 비율이 $\theta$에 따라 달라지지 않는다는 뜻입니다. $\theta$는 어느 조각이 나올지만 정하고, 조각 안의 어느 점이 나올지에는 관여하지 않습니다.

정의에 $\Theta_t$가 나오는 까닭은 확률이 $0$인 사건을 조건으로 쓸 수 없기 때문입니다. 앞면 확률이 $0$인 동전에서 "앞면이 두 번 나왔을 때"라는 조건은 뜻이 없습니다. (1)은 나눗셈을 없애서 이런 경우를 따로 살피지 않아도 되게 합니다.

## 성질의 증명

:::proof
$x \in \mathcal{X}$, $t \in S$, $\theta \in \Theta_t$이면 조건부 확률의 정의에 의해, $T(x) = t$일 때 $\{x\} \cap \{T = t\} = \{x\}$이므로
$$
P_\theta(\{x\} \mid T = t) = \frac{p_\theta(x)}{P_\theta(T = t)}
$$
이고, $T(x) \ne t$일 때 $P_\theta(\{x\} \mid T = t) = 0$이다. 이것을 식 (가)라 하자. 또 $\{x\} \subseteq \{T = T(x)\}$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 $p_\theta(x) \le P_\theta(T = T(x))$이다. 따라서 $\theta \notin \Theta_{T(x)}$이면 $p_\theta(x) = 0$이다. 이것을 사실 (나)라 하자.

**1의 증명.** $T$가 충분하다고 하고 $x$, $\theta$, $\theta'$을 잡아 $t = T(x)$로 두자. $\theta, \theta' \in \Theta_t$이면 정의와 (가)에 의해 $p_\theta(x)/P_\theta(T = t) = p_{\theta'}(x)/P_{\theta'}(T = t)$이고, 분모를 곱하면 (1)의 식이다. $\theta \notin \Theta_t$이면 (나)에 의해 $p_\theta(x) = 0$이고 $P_\theta(T = t) = 0$이므로 두 쪽이 모두 $0$이다. $\theta' \notin \Theta_t$일 때도 같다.

거꾸로 (1)의 식이 늘 성립한다고 하고 $t \in S$, $x \in \mathcal{X}$, $\theta, \theta' \in \Theta_t$를 잡자. $T(x) \ne t$이면 (가)에 의해 두 조건부 확률이 모두 $0$이다. $T(x) = t$이면 (1)의 식을 양수 $P_\theta(T = t)\,P_{\theta'}(T = t)$로 나누어 두 조건부 확률이 같음을 얻는다.

**2의 증명.** (i)은 $\Theta_t = \emptyset$이면 정의이고, 아니면 (가)이다. (ii)에서 $\theta \in \Theta_t$이면 모든 $x$에서 $q_T(x \mid t) = P_\theta(\{x\} \mid T = t)$이고, 이것은 $T = t$가 주어졌을 때의 조건부 확률 질량 함수의 $x$에서의 값이므로 [[conditional-probability|조건부 확률]]의 (1)에 의해 성립한다. $A = \mathcal{X}$이면 왼쪽이 $1$이다. (iii)에서 $t = T(x)$로 두자. $\theta \in \Theta_t$이면 (가)에 $P_\theta(T = t)$를 곱한 것이고, $\theta \notin \Theta_t$이면 (나)에 의해 두 쪽이 모두 $0$이다.

**3의 증명.** $\theta \in \Theta_t$이면 $\mathbb{E}_\theta(\cdot \mid T = t)$는 확률 질량 함수가 $x$에서 $q_T(x \mid t)$인 이산 확률공간 위의 기댓값이다. $W$의 값이 $0$ 이상이면 (i)은 그 정의이다. (ii)에서 조건부 기댓값이 있다는 것은 $\sum_{x \in \mathcal{X}} |W(x)|\,q_T(x \mid t) < \infty$라는 것이고, 이 조건과 기댓값의 식에는 $\theta$가 나오지 않는다. 마지막 문장은 [[conditional-expectation|조건부 기댓값]]의 (1)의 (ii)이다.

**4의 증명.** (i) $U = \varphi \circ T$라 하자. $\varphi$가 $T(\mathcal{X})$ 위에서 단사이므로 모든 $x$에서 $\{U = U(x)\} = \{T = T(x)\}$이다. 따라서 (1)의 식은 $T$에 대한 것과 $U$에 대한 것이 같은 식이다. (ii) $T$가 단사이면 $\{T = T(x)\} = \{x\}$이므로 (1)의 식은 $p_\theta(x)\,p_{\theta'}(x) = p_{\theta'}(x)\,p_\theta(x)$이다.

**5의 증명.** (i)에서 모든 $x$와 $\theta$에서 $\{T = T(x)\} = \mathcal{X}$이고 그 확률은 $1$이므로 (1)의 식은 $p_\theta(x) = p_{\theta'}(x)$이다. (ii)에서는 $\theta = \theta'$인 경우만 있으므로 (1)의 식이 성립한다.

**6의 증명.** 표본의 모형은 성공 확률이 $\theta$인 $n$번의 베르누이 시행이고, [[binomial-distribution|베르누이 분포와 이항분포]]의 (2)의 (i)에 의해 $k(x)$는 성공 횟수이다. $k(x) = t$라 하자. [[product-probability-space|곱 확률공간]]의 (5)의 (ii)와 이항분포의 (2)의 (ii)에 의해
$$
\begin{aligned}
p_\theta^{(n)}(x) &= \theta^t(1 - \theta)^{n - t}, \\
P_\theta^{(n)}(k = t) &= C(n, t)\,\theta^t(1 - \theta)^{n - t}
\end{aligned}
$$
이다. 곧 $P_\theta^{(n)}(k = t) = C(n, t)\,p_\theta^{(n)}(x)$이고 $C(n, t)$는 $\theta$와 상관없으므로 (1)의 식의 두 쪽은 모두 $C(n, t)\,p_\theta^{(n)}(x)\,p_{\theta'}^{(n)}(x)$이다. 따라서 $k$는 충분하다. $\theta \in \Theta_t$이면 $p_\theta^{(n)}(x) = P_\theta^{(n)}(k = t)/C(n, t)$를 (가)에 넣어 $q_k(x \mid t) = 1/C(n, t)$를 얻는다.

**7의 증명.** $R(x) = t$라 하고 $D(x) = x(1)! \cdots x(n)!$로 두자. $D(x)$는 양수이다. [[finite-product-of-reals|실수의 유한 곱]]의 (3)과 (4), 지수법칙에 의해
$$
\begin{aligned}
p_\theta^{(n)}(x) &= \exp(-\theta)^n\,\frac{\theta^{x(1)} \cdots \theta^{x(n)}}{D(x)} \\
&= \exp(-n\theta)\,\frac{\theta^t}{D(x)}
\end{aligned}
$$
이다. 여기서 $\exp(-\theta)^n = \exp(-n\theta)$는 [[laws-of-exponential-function|지수함수의 성질]]의 (3)이고, $\theta^{x(1)} \cdots \theta^{x(n)} = \theta^t$는 [[power-of-a-real-number]]의 (2)의 (i)을 되풀이해 쓴 것이다. 표본의 모형에서 $X_1, \dots, X_n$은 서로 독립이고 모두 모수가 $\theta$인 포아송분포를 따르므로, [[sums-of-binomial-poisson-geometric|이항분포·포아송분포·기하분포의 합]]의 (2)에 의해 $R$는 모수가 $n\theta$인 포아송분포를 따른다. 곧
$$
P_\theta^{(n)}(R = t) = \exp(-n\theta)\,\frac{n^t\,\theta^t}{t!}
$$
이다. 두 식에서 $P_\theta^{(n)}(R = t) = \dfrac{n^t D(x)}{t!}\,p_\theta^{(n)}(x)$이고, 앞의 수는 $\theta$와 상관없는 양수이다. (6)에서와 같이 (1)에 의해 $R$는 충분하고, $\theta \in \Theta_t$이면 (가)에 의해 $q_R(x \mid t) = \dfrac{t!}{n^t D(x)}$이다.

**8의 증명.** $\theta, \theta' \in \Theta$가 $0 < \theta < \theta'$이라 하자. 모든 $i$에서 $x(i) = 1$인 $x$를 잡으면 $p_\theta^{(n)}(x) = \theta^n$이고, $X_1$이 성공 확률이 $\theta$인 베르누이 분포를 따르므로 $P_\theta^{(n)}(X_1 = 1) = \theta$이다. $\theta'$에서도 같다. $X_1$이 충분하면 (1)에 의해 $\theta^n\theta' = \theta'^n\theta$이고, $\theta\theta' > 0$으로 나누면 $\theta^{n-1} = \theta'^{n-1}$이다. $n - 1 \ge 1$이고 $0 < \theta < \theta'$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 어긋난다.
:::

## 예시와 반례

:::example[관측이 두 개인 포아송 표본]
(7)에서 $n = 2$라 합시다. 합이 $3$이라는 것을 알면 가능한 표본 $(x(1), x(2))$는 $(0, 3)$, $(1, 2)$, $(2, 1)$, $(3, 0)$이고, 공통 조건부 확률은 차례로
$$
\frac18,\quad \frac38,\quad \frac38,\quad \frac18
$$
입니다. 예를 들어 $(1, 2)$에서는 $\dfrac{3!}{1!\,2!} \cdot \dfrac1{2^3} = \dfrac38$입니다. 합이 $1$입니다. 모수 $\theta$가 양수이면 무엇이든 이 네 수는 같습니다. $\theta = 0$이면 합이 $3$일 확률이 $0$이므로 $0 \notin \Theta_3$입니다.

첫 관측의 조건부 분포는 시행 횟수가 $3$이고 성공 확률이 $1/2$인 이항분포와 같습니다. 이항분포에서와 달리 조각 안의 점들이 모두 같은 확률은 아닙니다. 충분하다는 것은 조건부 확률이 고르다는 뜻이 아니라 $\theta$와 상관없다는 뜻입니다.
:::

:::counterexample[동전을 두 번 던졌을 때 앞면이 있었는지만 알려 주기]
(6)에서 $n = 2$, $\Theta = [0, 1]$이라 하고, $T(x)$를 $x(1)$과 $x(2)$ 가운데 크거나 같은 수라 합시다. $T(x) = 1$은 앞면이 적어도 한 번 나왔다는 뜻입니다. $P_\theta^{(2)}(T = 0) = (1 - \theta)^2$이므로 $\theta > 0$이면
$$
\begin{aligned}
&P_\theta^{(2)}(\{(1, 1)\} \mid T = 1) \\
&\quad = \frac{\theta^2}{1 - (1 - \theta)^2} = \frac{\theta}{2 - \theta}
\end{aligned}
$$
입니다. $\theta = 1/2$이면 $1/3$, $\theta = 1$이면 $1$이므로 $T$는 충분하지 않습니다. 앞면이 있었다는 것을 안 뒤에도 앞면이 한 번이었는지 두 번이었는지가 $\theta$에 대해 더 말해 줍니다.
:::

:::counterexample[상수인 통계량]
값이 늘 $0$인 통계량은 아무것도 알려 주지 않습니다. (5)의 (i)에 의해 이것이 충분한 것은 $p_\theta$가 모두 같을 때, 곧 처음부터 알아낼 것이 없을 때뿐입니다. 식별가능한 모형에서 $\Theta$의 원소가 둘 이상이면 상수인 통계량은 충분하지 않습니다.
:::

## 확인 질문

:::check[베르누이 표본에서 n = 4 이고 합이 2 임을 알 때, 특정한 표본 (1, 1, 0, 0) 의 조건부 확률은?]
$C(4, 2) = 6$이므로 (6)에 의해 $1/6$입니다. $0 < \theta < 1$인 모든 $\theta$에서 같습니다. $\theta = 0$이나 $\theta = 1$에서는 합이 $2$일 확률이 $0$이라 이 조건부 확률을 쓰지 않습니다.
:::

:::check[T 가 모수 집합 Θ 에서 충분통계량이면, Θ 를 공집합이 아닌 부분집합으로 줄인 모형에서도 충분한가요? 거꾸로는 어떤가요?]
줄여도 충분합니다. (1)의 식이 더 적은 $\theta$, $\theta'$에서만 필요하기 때문입니다. 거꾸로는 성립하지 않습니다. $\Theta$를 원소 하나로 줄이면 (5)의 (ii)에 의해 모든 통계량이 충분해지지만, (8)의 $X_1$은 원래 모형에서 충분하지 않습니다.
:::

:::check[베르누이 표본에서 통계량 (x(1), k(x)) 는 충분한가요?]
충분합니다. $(x(1), k(x)) = (a, t)$라는 조건은 $k(x) = t$라는 조건보다 좁은 집합을 정하고, 그 집합의 점은 모두 같은 확률 $\theta^t(1 - \theta)^{n-t}$을 갖습니다. 그래서 그 조건부 확률은 그 집합의 원소의 개수의 역수이고 $\theta$와 상관없습니다. 충분통계량에 정보를 덧붙여도 충분합니다.
:::
