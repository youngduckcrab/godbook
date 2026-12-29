---
title: 최대우도추정량
title_en: The Maximum Likelihood Estimator
aliases: [우도, 우도함수, 로그우도, 최대우도추정값, 최대우도추정, 최대가능도추정량, 최우추정량, 우도방정식, likelihood function, maximum likelihood estimator, maximum likelihood estimate, MLE, invariance of the MLE]
kind: definition
field: statistics
msc: ["62F10"]
level: undergrad
summary: 자료를 정해 두고 그 확률이나 밀도를 모수의 함수로 읽은 것을 우도함수라 하고, 우도함수가 최댓값을 갖는 모수를 최대우도추정값이라 한다. 최댓값을 갖는 모수는 없을 수도 있고 여럿일 수도 있다. 있음과 하나뿐임에 대한 조건, 모수를 바꾸거나 함수를 씌울 때의 불변성, 인수분해와의 관계를 증명하고, 이항분포, 정규표본, 균등분포에서 최대우도추정값 전체의 집합을 구한다.
requires: [statistical-model, fisher-information, estimator-bias-and-mean-squared-error, factorization-theorem, maximum-of-finite-set, upper-bound-and-supremum, extended-nonnegative-reals, extreme-value-theorem, interior-extremum, interval, continuous-function, derivative, natural-logarithm, laws-of-logarithm, finite-product-of-reals, finite-sum-of-reals, square-root-exists, injective-surjective-bijective, binomial-distribution, normal-distribution, integral-on-an-open-set, probability-density-on-an-open-set]
sources:
  - ref: guney-theory-of-statistics
    loc: "11.1절 Definitions, Definition 11.1–11.4 (p.83); 11.2절 Main Theorems and Proofs, Theorem 11.5 (p.83–84), Proposition 11.7 (p.84); 11.3절, Example 11.9–11.12 (p.85)"
    checked: original
    note: "Definition 11.1 이 우도함수와 로그우도, Definition 11.3 이 최대우도추정량이다. 출처의 정의는 모든 자료에서 최댓값을 갖는 통계량을 말하고, 이 항목은 최댓값을 갖는 모수가 없는 자료를 빼고 정의역을 정할 수 있게 한다. Definition 11.4 와 Theorem 11.5 가 일대일이 아닌 함수에 대한 유도된 우도와 불변성이고 (2)의 (ii)이다. Proposition 11.7 이 (3)이다. 출처는 충분통계량이고 최댓값을 갖는 모수가 하나뿐이라고 가정한다. 이 항목은 인수분해의 식만 가정하고 최댓값을 갖는 모수 전체의 집합으로 적는다. Example 11.9 는 정규표본을 미분과 헤세 행렬로 다루고, 이 항목은 로그의 부등식으로 다룬다. Example 11.10 이 (6), Example 11.11 이 (5)의 끝값에서 생기는 문제이다. Example 11.12 는 최댓값을 갖는 모수가 여럿인 다른 예이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "5강 1절 Maximum likelihood (p.1–3), Remark 3 과 그 아래의 문단, Example 1 (p.2–3), Example 2 (p.3)"
    checked: original
    note: "p.2 가 최대우도추정량과 로그우도, 점수를 정하고, Remark 3 이 충분통계량과의 관계를 말한다. 그 아래의 문단은 길이가 1 인 구간의 균등분포에서 최댓값을 갖는 모수가 구간 하나를 채우는 것을 적는다. 이 항목의 예시는 구간을 다르게 잡은 같은 모형이다. Example 1 이 정규표본, Example 2 가 균등분포이다. p.3 은 모수의 함수의 최대우도추정량이 최대우도추정량을 그 함수에 넣은 것이라는 불변성을 적고 변동계수에 쓴다. (2)가 이것이다."
  - ref: guney-theory-of-statistics
    loc: "11.1절 Remark 11.2 (p.83); 11.2절 Remark 11.6 (p.84); 11.3절 Example 11.11, 11.13 (p.85); 11.7절 Exercise 11.1 (p.88, 풀이 p.227); 9.7절 Exercise 9.2 (p.75, 풀이 p.226)"
    checked: original
    note: "Remark 11.6 은 분산의 최대우도추정량의 제곱근이 표준편차의 최대우도추정량이라고 적고, 예시 '정규표본의 표준편차와 분산'이 같은 내용이다. Example 11.11 은 앞면이 한 번도 나오지 않으면 열린구간 (0, 1) 에 최대우도추정값이 없다고 적고, 반례 '모두 뒷면일 때 열린구간에서 찾기'가 같은 대상이다. Example 11.13 은 정규분포의 꼬리 확률과 베르누이 분포의 오즈에 불변성을 쓴다. Exercise 11.1 은 포아송 표본에서 값이 0 일 확률의 최대우도추정량을 묻고, 확인 질문 '포아송분포의 모수가 λ 이고 최대우도추정값이 3 이면, 값이 0 일 확률의 최대우도추정값은 무엇인가요?'가 같은 물음이다. Remark 11.2 는 우도가 모수의 확률분포가 아니며 비만 뜻을 가진다고 적는다. Exercise 9.2 의 모형은 길이가 1 인 구간의 균등분포로, 예시 '최대우도추정값이 구간을 채우는 모형'과 같은 종류이다."
  - ref: statproofbook
    loc: "D/mle (Maximum likelihood estimation); P/bin-mle (Maximum likelihood estimation for binomial observations); P/ug-mle (Maximum likelihood estimation for the univariate Gaussian); P/ugkv-mle (Maximum likelihood estimation for the univariate Gaussian with known variance); P/mle-bias (Maximum likelihood estimation can result in biased estimates)"
    checked: original
    note: "P/ug-mle 와 P/ugkv-mle 가 (4), P/bin-mle 가 (5)의 추정값을 로그우도를 미분해 얻는다. P/mle-bias 는 정규표본에서 분산의 최대우도추정량이 불편추정량이 아님을 예로 든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, $P_\theta$, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$는 [[statistical-model|통계모형과 통계량]]의 것이다. 최댓값을 갖는다는 말은 [[extreme-value-theorem|최대·최소 정리]]의 것이고, $\mathbb{R}$의 부분집합이 아닌 집합 위의 실숫값 함수에도 같은 뜻으로 쓴다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $(p_\theta)$는 통계모형이고, (1)의 (iii)–(v)와 (4)–(6)에서 따로 정하는 때를 빼면 $\Theta$는 아무 집합이다.

**우도함수.** $x \in \mathcal{X}$를 정하고 $\theta \in \Theta$에서의 값이
$$
L_x(\theta) = p_\theta(x)
$$
인 함수 $L_x : \Theta \to [0, \infty)$를 $x$에서의 **우도함수**(likelihood function)라 하고, 그 값을 **우도**(likelihood)라 한다. 우도는 $\theta$의 확률이 아니다. $\theta$에 걸쳐 더하거나 적분해 $1$이 될 까닭이 없다.

**최대우도추정값.** $L_x$가 최댓값을 갖는 $\theta$ 전체의 집합을
$$
\begin{aligned}
&M(x) = \{\theta \in \Theta : \text{모든 } \theta' \in \Theta \text{에서} \\
&\qquad\qquad p_{\theta'}(x) \le p_\theta(x)\}
\end{aligned}
$$
로 쓰고, 그 원소를 $x$에서의 **최대우도추정값**(maximum likelihood estimate)이라 한다. $M(x)$는 공집합일 수도 있고 원소가 여럿일 수도 있다. 연속형에서 $M(x)$는 확률뿐 아니라 고른 밀도 $p_\theta$에도 따른다((6)).

**최대우도추정량.** $D \subseteq \mathcal{X}$라 하자. 함수 $\hat\theta : D \to \Theta$가 모든 $x \in D$에서 $\hat\theta(x) \in M(x)$를 만족할 때 $\hat\theta$를 $D$ 위의 **최대우도추정량**(maximum likelihood estimator)이라 한다. $D = \mathcal{X}$이면 $D$를 적지 않는다. $M(x)$가 공집합인 $x$는 $D$에 들 수 없다. $u : \Theta \to \mathbb{R}$가 있고 $D = \mathcal{X}$이면 $u \circ \hat\theta$는 실숫값 통계량인데, 연속형에서 이것을 [[estimator-bias-and-mean-squared-error|추정량]]이라 부르려면 상자마다 적분가능한지 따로 보아야 한다.

다음이 성립한다. $x \in \mathcal{X}$이다.

1. (있음과 하나뿐임)
   - (i) 모든 $x \in D$에서 $M(x)$의 원소가 하나뿐이면 $D$ 위의 최대우도추정량은 정확히 하나 있다.
   - (ii) $\Theta$가 유한집합이면 $M(x) \ne \emptyset$이다.
   - (iii) $a < b$가 실수이고 $\Theta = [a, b]$이며 $L_x$가 연속이면, $M(x)$는 공집합이 아니고 가장 작은 원소를 갖는다.
   - (iv) $\Theta \subseteq \mathbb{R}$이고 모든 $x \in D$에서 $M(x)$가 가장 작은 원소를 가지면, $\hat\theta(x) = \min M(x)$로 정한 함수는 $D$ 위의 최대우도추정량이다.
   - (v) (우도방정식) $\Theta$가 $\mathbb{R}$의 열린구간이고 $L_x$가 미분가능하며 $\theta \in M(x)$이면 $L_x'(\theta) = 0$이다. 이에 더해 $(p_\theta)$에 [[fisher-information|점수]] $(s_\theta)$가 있고 $p_\theta(x) > 0$이면 $s_\theta(x) = 0$이다.
   - (vi) (로그우도) $\Theta_x = \{\theta \in \Theta : p_\theta(x) > 0\}$이 공집합이 아니면, $M(x)$는 $\theta$에서의 값이 $\ln p_\theta(x)$인 함수 $\Theta_x \to \mathbb{R}$가 최댓값을 갖는 $\theta$ 전체의 집합이다. $\Theta_x = \emptyset$이면 $M(x) = \Theta$이다.
2. (불변성)
   - (i) (모수를 바꾸기) $\phi : \Lambda \to \Theta$가 전단사이고 $q_\lambda = p_{\phi(\lambda)}$이면, 모형 $(q_\lambda)$에서 $x$에서의 최대우도추정값 전체의 집합은 $\{\lambda \in \Lambda : \phi(\lambda) \in M(x)\}$이다.
   - (ii) (모수의 함수) $g : \Theta \to \Lambda$가 함수라 하고, $\lambda \in g(\Theta)$에서
     $$
     \begin{aligned}
     &L_x^g(\lambda) \\
     &\quad = \sup\{p_\theta(x) : g(\theta) = \lambda\}
     \end{aligned}
     $$
     로 둔다. 상한은 $[0, \infty]$에서 잡는다. $L_x^g$를 $g$가 **유도한 우도**(induced likelihood)라 한다. $\theta \in M(x)$이면 모든 $\lambda \in g(\Theta)$에서
     $$
     L_x^g(\lambda) \le L_x^g(g(\theta)) = p_\theta(x)
     $$
     이다. 이 뜻에서 $g(\theta)$를 $x$에서의 $g$의 최대우도추정값이라 한다. $g$는 단사가 아니어도 된다.
3. (인수분해와의 관계) $T : \mathcal{X} \to S$가 통계량이고, 함수 $g : \Theta \times S \to [0, \infty)$와 $h : \mathcal{X} \to [0, \infty)$가 모든 $\theta$와 $x$에서 $p_\theta(x) = g(\theta, T(x))\,h(x)$를 만족한다고 하자. $h(x) > 0$이면 $M(x)$는 $\theta$에서의 값이 $g(\theta, T(x))$인 함수가 최댓값을 갖는 $\theta$ 전체의 집합이다. 따라서 $T(x) = T(y)$, $h(x) > 0$, $h(y) > 0$이면 $M(x) = M(y)$이다.
4. (정규표본) $n$은 자연수이고, $x = (x_1, \dots, x_n) \in \mathbb{R}^n$에서 $\bar{x} = \tfrac1n(x_1 + \cdots + x_n)$, $v(x) = \tfrac1n\sum_{i=1}^{n} (x_i - \bar{x})^2$으로 둔다.
   - (i) $\sigma > 0$을 정하고 모수를 $\mu \in \mathbb{R}$로 하여 [[normal-distribution|정규밀도]] $\varphi_{\mu,\sigma^2}$에서 크기 $n$인 표본을 뽑는 모형에서, 모든 $x$에서 $M(x) = \{\bar{x}\}$이다.
   - (ii) 모수를 $\mu \in \mathbb{R}$과 $\sigma > 0$의 순서쌍 $(\mu, \sigma)$로 하면, $v(x) > 0$일 때 $M(x) = \{(\bar{x}, \sqrt{v(x)})\}$이고 $v(x) = 0$일 때 $M(x) = \emptyset$이다. $n = 1$이면 늘 뒤의 경우이다. $n \ge 2$이면 $\{x \in \mathbb{R}^n : v(x) = 0\}$은 모든 $(\mu, \sigma)$에서 확률이 $0$인 사건이다.
5. (이항분포) $m$은 자연수이고 $p_\theta$가 [[binomial-distribution|이항분포]] $b_{m,\theta}$라 하자. $\Theta = [0, 1]$이면 모든 $x \in \{0, \dots, m\}$에서 $M(x) = \{x/m\}$이다. $\Theta = (0, 1)$이면 $0 < x < m$에서 $M(x) = \{x/m\}$이고 $M(0) = M(m) = \emptyset$이다. 성공 확률이 $\theta$인 베르누이 분포에서 뽑은 크기 $m$인 표본의 모형에서도, $x$를 $x(1) + \cdots + x(m)$으로 바꾸면 같은 말이 성립한다.
6. (균등분포) $\Theta = \mathcal{X} = (0, \infty)$이고 크기 $n$인 표본의 모형을 생각하자. $x \in (0, \infty)^n$의 성분 가운데 가장 큰 수를 $x_{\max}$로 쓴다.
   - (i) $t \le \theta$이면 $p_\theta(t) = 1/\theta$, $t > \theta$이면 $p_\theta(t) = 0$일 때 모든 $x$에서 $M(x) = \{x_{\max}\}$이다.
   - (ii) $t < \theta$이면 $p_\theta(t) = 1/\theta$, $t \ge \theta$이면 $p_\theta(t) = 0$일 때 모든 $x$에서 $M(x) = \emptyset$이다. 두 모형은 모든 $\theta$에서 같은 확률을 준다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, $P_\theta$, and the sample model with $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$ are those of the entry on statistical models. Attaining a maximum is meant as in the entry on the extreme value theorem, and the phrase is used in the same sense for real-valued functions on sets that are not subsets of $\mathbb{R}$. The natural logarithm $\ln$ is that of the entry on it. $(p_\theta)$ is a statistical model, and $\Theta$ is an arbitrary set except where it is specified in (1)(iii)–(v) and (4)–(6).

**The likelihood function.** Fix $x \in \mathcal{X}$. The function $L_x : \Theta \to [0, \infty)$ whose value at $\theta \in \Theta$ is
$$
L_x(\theta) = p_\theta(x)
$$
is called the **likelihood function** at $x$, and its values are called **likelihoods**. The likelihood is not a probability of $\theta$. There is no reason for it to sum or integrate to $1$ over $\theta$.

**Maximum likelihood estimates.** The set of all $\theta$ at which $L_x$ attains its maximum is written
$$
\begin{aligned}
&M(x) = \{\theta \in \Theta : p_{\theta'}(x) \le p_\theta(x) \\
&\qquad\qquad \text{for all } \theta' \in \Theta\},
\end{aligned}
$$
and its elements are called **maximum likelihood estimates** at $x$. The set $M(x)$ may be empty and may have several elements. For continuous type $M(x)$ depends not only on the probabilities but also on the chosen densities $p_\theta$ (see (6)).

**Maximum likelihood estimators.** Let $D \subseteq \mathcal{X}$. A function $\hat\theta : D \to \Theta$ with $\hat\theta(x) \in M(x)$ for every $x \in D$ is called a **maximum likelihood estimator** on $D$. If $D = \mathcal{X}$, we do not mention $D$. A point $x$ with $M(x)$ empty cannot belong to $D$. If $u : \Theta \to \mathbb{R}$ is given and $D = \mathcal{X}$, then $u \circ \hat\theta$ is a real-valued statistic, but for continuous type one must check separately that it is integrable on every box before calling it an estimator.

The following hold. Here $x \in \mathcal{X}$.

1. (Existence and uniqueness)
   - (i) If $M(x)$ has exactly one element for every $x \in D$, there is exactly one maximum likelihood estimator on $D$.
   - (ii) If $\Theta$ is a finite set, then $M(x) \ne \emptyset$.
   - (iii) If $a < b$ are real numbers, $\Theta = [a, b]$ and $L_x$ is continuous, then $M(x)$ is nonempty and has a least element.
   - (iv) If $\Theta \subseteq \mathbb{R}$ and $M(x)$ has a least element for every $x \in D$, then the function defined by $\hat\theta(x) = \min M(x)$ is a maximum likelihood estimator on $D$.
   - (v) (The likelihood equation) If $\Theta$ is an open interval of $\mathbb{R}$, $L_x$ is differentiable and $\theta \in M(x)$, then $L_x'(\theta) = 0$. If moreover $(p_\theta)$ has a score $(s_\theta)$ and $p_\theta(x) > 0$, then $s_\theta(x) = 0$.
   - (vi) (The log-likelihood) If $\Theta_x = \{\theta \in \Theta : p_\theta(x) > 0\}$ is nonempty, then $M(x)$ is the set of all $\theta$ at which the function $\Theta_x \to \mathbb{R}$ with value $\ln p_\theta(x)$ at $\theta$ attains its maximum. If $\Theta_x = \emptyset$, then $M(x) = \Theta$.
2. (Invariance)
   - (i) (Changing the parameter) If $\phi : \Lambda \to \Theta$ is a bijection and $q_\lambda = p_{\phi(\lambda)}$, then in the model $(q_\lambda)$ the set of all maximum likelihood estimates at $x$ is $\{\lambda \in \Lambda : \phi(\lambda) \in M(x)\}$.
   - (ii) (Functions of the parameter) Let $g : \Theta \to \Lambda$ be a function, and for $\lambda \in g(\Theta)$ put
     $$
     \begin{aligned}
     &L_x^g(\lambda) \\
     &\quad = \sup\{p_\theta(x) : g(\theta) = \lambda\},
     \end{aligned}
     $$
     the supremum being taken in $[0, \infty]$. We call $L_x^g$ the likelihood **induced** by $g$. If $\theta \in M(x)$, then for every $\lambda \in g(\Theta)$
     $$
     L_x^g(\lambda) \le L_x^g(g(\theta)) = p_\theta(x).
     $$
     In this sense $g(\theta)$ is called a maximum likelihood estimate of $g$ at $x$. The function $g$ need not be injective.
3. (Relation to factorizations) Let $T : \mathcal{X} \to S$ be a statistic, and suppose functions $g : \Theta \times S \to [0, \infty)$ and $h : \mathcal{X} \to [0, \infty)$ satisfy $p_\theta(x) = g(\theta, T(x))\,h(x)$ for all $\theta$ and $x$. If $h(x) > 0$, then $M(x)$ is the set of all $\theta$ at which the function with value $g(\theta, T(x))$ at $\theta$ attains its maximum. Hence, if $T(x) = T(y)$, $h(x) > 0$ and $h(y) > 0$, then $M(x) = M(y)$.
4. (Normal samples) Let $n$ be a natural number, and for $x = (x_1, \dots, x_n) \in \mathbb{R}^n$ put $\bar{x} = \tfrac1n(x_1 + \cdots + x_n)$ and $v(x) = \tfrac1n\sum_{i=1}^{n} (x_i - \bar{x})^2$.
   - (i) In the model of samples of size $n$ from the normal density $\varphi_{\mu,\sigma^2}$ with $\sigma > 0$ fixed and parameter $\mu \in \mathbb{R}$, we have $M(x) = \{\bar{x}\}$ for every $x$.
   - (ii) If the parameter is the ordered pair $(\mu, \sigma)$ of $\mu \in \mathbb{R}$ and $\sigma > 0$, then $M(x) = \{(\bar{x}, \sqrt{v(x)})\}$ when $v(x) > 0$, and $M(x) = \emptyset$ when $v(x) = 0$. For $n = 1$ the latter is always the case. If $n \ge 2$, then $\{x \in \mathbb{R}^n : v(x) = 0\}$ is an event of probability $0$ for every $(\mu, \sigma)$.
5. (Binomial distributions) Let $m$ be a natural number and $p_\theta$ the binomial distribution $b_{m,\theta}$. If $\Theta = [0, 1]$, then $M(x) = \{x/m\}$ for every $x \in \{0, \dots, m\}$. If $\Theta = (0, 1)$, then $M(x) = \{x/m\}$ for $0 < x < m$, and $M(0) = M(m) = \emptyset$. The same holds, with $x$ replaced by $x(1) + \cdots + x(m)$, in the model of samples of size $m$ from the Bernoulli distribution with success probability $\theta$.
6. (Uniform distributions) Let $\Theta = \mathcal{X} = (0, \infty)$ and consider the model of samples of size $n$. Write $x_{\max}$ for the largest component of $x \in (0, \infty)^n$.
   - (i) If $p_\theta(t) = 1/\theta$ for $t \le \theta$ and $p_\theta(t) = 0$ for $t > \theta$, then $M(x) = \{x_{\max}\}$ for every $x$.
   - (ii) If $p_\theta(t) = 1/\theta$ for $t < \theta$ and $p_\theta(t) = 0$ for $t \ge \theta$, then $M(x) = \emptyset$ for every $x$. The two models give the same probabilities for every $\theta$.
:::

## 직관

용의자가 여럿 있고 현장에 발자국이 하나 남았다고 합시다. 각 용의자가 범인일 때 그런 발자국이 남을 법한 정도를 따져, 가장 그럴 법한 사람을 고릅니다. 최대우도추정도 이렇게 합니다. 용의자는 모수 $\theta$이고 발자국은 자료 $x$이며, 그럴 법한 정도가 우도 $p_\theta(x)$입니다. 같은 식 $p_\theta(x)$를 확률론에서는 $\theta$를 정하고 $x$의 함수로 읽었고, 여기서는 $x$를 정하고 $\theta$의 함수로 읽습니다.

우도가 가장 큰 용의자가 범인일 확률이 가장 높다는 말은 아닙니다. 우도는 자료를 잘 설명하는 순서를 매길 뿐이고, 모수 자신의 확률은 이 모형 안에 없습니다. 그래서 우도에 $\theta$와 상관없는 양수를 곱해도 달라지는 것이 없고, (3)은 이것을 씁니다. (3)의 식은 [[factorization-theorem|인수분해 정리]]에 나온 인수분해와 같은 꼴입니다.

가장 큰 값을 갖는 모수가 늘 있는 것은 아닙니다. 동전을 다섯 번 던져 모두 뒷면이면 앞면 확률이 작을수록 우도가 커지는데, 모수를 $0 < \theta < 1$에서만 찾기로 했다면 가장 작은 $\theta$가 없습니다. 정규표본에서 관측이 하나뿐이면, 평균을 그 점에 두고 폭 $\sigma$를 좁힐수록 그 점의 밀도가 끝없이 높아집니다. 반대로 최댓값을 갖는 모수가 여럿이면 하나를 고르는 규칙을 따로 정해야 합니다. 이 항목이 최대우도추정값 전체의 집합 $M(x)$를 먼저 정하고, 추정량의 정의역 $D$를 적게 하는 까닭입니다.

(2)는 최대우도추정이 모수를 재는 눈금에 매이지 않는다는 말입니다. 표준편차로 재든 분산으로 재든 같은 정규밀도를 고릅니다. 불편추정량은 이렇지 않습니다. 제곱을 하면 편향이 생길 수 있기 때문입니다.

## 성질의 증명

:::proof
**1의 증명.** (i): $D$에서 $\Theta$로의 함수로서 $x$에서의 값이 $M(x)$의 하나뿐인 원소인 것은 정확히 하나 있다.

(ii): $\Theta$는 공집합이 아니므로 $\{p_\theta(x) : \theta \in \Theta\}$는 공집합이 아닌 유한집합이고 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값을 갖는다.

(iii): [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $M(x) \ne \emptyset$이다. $c$를 $L_x$의 최댓값이라 하고, $t = \inf M(x)$라 하자([[upper-bound-and-supremum|상한과 하한]]). $M(x) \subseteq [a, b]$이므로 $t \in [a, b]$이다. $t \notin M(x)$라면 $L_x(t) < c$이고, [[continuous-function|연속함수]]의 (7)에 의해 양수 $\delta$가 있어 $|\theta - t| < \delta$인 모든 $\theta \in [a, b]$에서 $L_x(\theta) < c$이다. 그러면 $M(x)$의 원소는 모두 $t + \delta$ 이상이고, 이것은 $t$가 $M(x)$의 가장 큰 하계라는 것에 어긋난다. 따라서 $t \in M(x)$이고 $t$가 가장 작은 원소이다.

(iv): 가장 작은 원소는 하나뿐이므로 $\hat\theta$는 $x$에 따라 정해지는 함수이고, $\hat\theta(x) \in M(x)$이다.

(v): [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1), (3)에 의해 $L_x'(\theta) = 0$이다. 점수가 있으면 $L_x'(\theta) = s_\theta(x)\,p_\theta(x)$이므로 $p_\theta(x) > 0$일 때 $s_\theta(x) = 0$이다.

(vi): $\Theta_x = \emptyset$이면 $L_x$의 값은 모두 $0$이므로 모든 $\theta$에서 최댓값을 갖는다. $\Theta_x \ne \emptyset$이면 $M(x)$의 원소에서 $L_x$의 값은 양수이므로 $M(x) \subseteq \Theta_x$이고, $\Theta_x$ 밖에서 $L_x$의 값은 $0$이므로 $\Theta_x$ 안에서만 견주면 된다. $\ln$은 순증가이므로([[natural-logarithm|자연로그]]의 (3)) $p_{\theta'}(x) \le p_\theta(x)$인 것은 정확히 $\ln p_{\theta'}(x) \le \ln p_\theta(x)$일 때이다.

**2의 증명.** (i): $\lambda$가 $(q_\lambda)$의 최대우도추정값이라는 것은 모든 $\lambda' \in \Lambda$에서 $p_{\phi(\lambda')}(x) \le p_{\phi(\lambda)}(x)$라는 것이다. $\phi$가 전사이므로 $\phi(\lambda')$은 $\Theta$의 모든 원소를 지나고, 이 조건은 $\phi(\lambda) \in M(x)$와 같다. 전사라는 것만 썼다. 전단사이면 $M(x)$의 원소와 이 집합의 원소가 하나씩 짝지어진다.

(ii): $\lambda \in g(\Theta)$이면 $g(\theta') = \lambda$인 모든 $\theta'$에서 $p_{\theta'}(x) \le p_\theta(x)$이므로 $L_x^g(\lambda) \le p_\theta(x)$이다. $\theta$ 자신은 $g(\theta') = g(\theta)$인 $\theta'$ 가운데 하나이므로 $p_\theta(x) \le L_x^g(g(\theta))$이다. 앞의 부등식을 $\lambda = g(\theta)$에 쓰면 $L_x^g(g(\theta)) = p_\theta(x)$이다.

**3의 증명.** $h(x) > 0$이면 $p_{\theta'}(x) \le p_\theta(x)$인 것은 정확히 $g(\theta', T(x)) \le g(\theta, T(x))$일 때이다. 뒤의 조건은 $x$를 $T(x)$를 거쳐서만 쓴다.

**4의 증명.** $a = v(x) \ge 0$으로 쓴다. $x_i - \mu = (x_i - \bar{x}) + (\bar{x} - \mu)$를 제곱해 더하면 $x_i - \bar{x}$의 합이 $0$이므로
$$
\sum_{i=1}^{n} (x_i - \mu)^2 = na + n(\bar{x} - \mu)^2
$$
이다. 우도는 모두 양수이고, [[laws-of-logarithm|로그의 성질]]의 (1), (2)와 지수함수의 정의에 의해
$$
\begin{aligned}
&\ln p_{(\mu,\sigma)}^{(n)}(x) \\
&\quad = -n\ln\bigl(\sigma\sqrt{2\pi}\bigr) \\
&\qquad - \frac{n\bigl(a + (\bar{x} - \mu)^2\bigr)}{2\sigma^2}
\end{aligned}
$$
이다. (1)의 (vi)에 의해 이 값이 가장 큰 모수를 찾으면 된다.

(i): $\sigma$가 정해져 있으면 이 값은 정확히 $(\bar{x} - \mu)^2$이 가장 작은 $\mu = \bar{x}$에서만 가장 크다.

(ii): $a > 0$이라 하자. $\hat\sigma = \sqrt{a}$로 두고, 모수 $(\mu, \sigma)$에 대하여 $t = a/\sigma^2$으로 두면, $(\mu, \sigma)$에서의 로그우도에서 $(\bar{x}, \hat\sigma)$에서의 로그우도를 뺀 것은
$$
\begin{aligned}
&\frac{n}{2}\ln t - \frac{n}{2}(t - 1) \\
&\quad - \frac{n(\bar{x} - \mu)^2}{2\sigma^2}
\end{aligned}
$$
이다. $-n\ln\sigma + n\ln\hat\sigma = \tfrac{n}{2}\ln(a/\sigma^2)$이고 $-na/(2\sigma^2) + na/(2a) = -\tfrac{n}{2}(t - 1)$이기 때문이다. 자연로그의 (6)에 의해 $\ln t \le t - 1$이고 등호는 $t = 1$에서만 성립하므로, 이 차는 $0$ 이하이고 $0$인 것은 정확히 $t = 1$이고 $\mu = \bar{x}$일 때, 곧 $(\mu, \sigma) = (\bar{x}, \hat\sigma)$일 때이다.

$a = 0$이라 하자. 아무 모수 $(\mu, \sigma)$에 대하여
$$
\begin{aligned}
&\ln p_{(\mu,\sigma)}^{(n)}(x) \le -n\ln\bigl(\sigma\sqrt{2\pi}\bigr) \\
&\quad < -n\ln\Bigl(\frac{\sigma}{2}\sqrt{2\pi}\Bigr) \\
&\quad = \ln p_{(\bar{x},\sigma/2)}^{(n)}(x)
\end{aligned}
$$
이므로 $(\mu, \sigma) \notin M(x)$이다. 따라서 $M(x) = \emptyset$이다.

$n = 1$이면 $\bar{x} = x_1$이고 $a = 0$이다. $n \ge 2$라 하자. $v(x) = 0$인 것은 정확히 $x_1 = \cdots = x_n$일 때이다. $\{x : x_1 - x_i = 0\}$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이고 확률이 $0$인 사건이다([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (4)의 (ii), (3)의 (iii), (5)의 (iii)). $\{x : v(x) = 0\}$은 $i = 2, \dots, n$에서의 이 사건들의 교집합이므로 사건이고(같은 항목의 (3)의 (i)) 확률이 $0$이다.

**5의 증명.** $b_{m,\theta}(x) = C(m, x)\,\theta^x(1 - \theta)^{m-x}$이고 $C(m, x) > 0$이므로 $\ell(\theta) = \theta^x(1 - \theta)^{m-x}$이 가장 큰 $\theta$를 찾으면 된다.

$0 < x < m$이라 하고 $t = x/m$으로 두자. $\ell(0) = \ell(1) = 0 < \ell(t)$이다. $0 < \theta < 1$이면 자연로그의 (6)에 의해
$$
\begin{aligned}
&\ln \ell(\theta) - \ln \ell(t) \\
&\quad = x\ln\frac{\theta}{t} + (m - x)\ln\frac{1 - \theta}{1 - t} \\
&\quad \le x\Bigl(\frac{\theta}{t} - 1\Bigr) \\
&\qquad + (m - x)\Bigl(\frac{1 - \theta}{1 - t} - 1\Bigr)
\end{aligned}
$$
이고 등호는 $\theta = t$에서만 성립한다. $x/t = m$이고 $(m - x)/(1 - t) = m$이므로 오른쪽은 $(m\theta - x) + \bigl(m(1 - \theta) - (m - x)\bigr) = 0$이다. 따라서 $\Theta$가 $[0, 1]$이든 $(0, 1)$이든 $M(x) = \{t\}$이다.

$x = 0$이면 $\ell(\theta) = (1 - \theta)^m$은 $\theta$가 커질수록 작아지므로, $[0, 1]$에서는 $0$에서만 최댓값을 갖고 $(0, 1)$에서는 최댓값을 갖지 않는다. $\theta \in (0, 1)$이면 $\theta/2$에서의 값이 더 크기 때문이다. $x = m$이면 $\ell(\theta) = \theta^m$이고, $\theta$를 $1 - \theta$로 바꾸면 앞의 경우이다.

베르누이 표본에서 $r = x(1) + \cdots + x(m)$이라 하면 $p_\theta^{(m)}(x) = \theta^r(1 - \theta)^{m-r}$이다. $x(i) = 1$인 $i$가 $r$개이기 때문이다. 이것은 $x$ 대신 $r$을 넣은 $\ell(\theta)$이다.

**6의 증명.** 두 모형의 $p_\theta$는 $(0, \infty)$ 위의 밀도이다. 유계이고 불연속점이 $t = \theta$ 하나뿐이므로 상자마다 적분가능하고([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)), 적분은 길이가 $\theta$인 구간 위의 $1/\theta$의 적분이어서 $1$이다. (i): $p_\theta^{(n)}(x)$는 $\theta \ge x_{\max}$이면 $\theta^{-n}$이고 $\theta < x_{\max}$이면 $0$이다. $\theta^{-n}$은 $\theta$가 커질수록 작아지므로 $\theta = x_{\max}$에서만 최댓값을 갖는다.

(ii): $p_\theta^{(n)}(x)$는 $\theta > x_{\max}$이면 $\theta^{-n}$이고 $\theta \le x_{\max}$이면 $0$이다. 우도가 양수인 $\theta$가 있으므로 $M(x)$의 원소는 $x_{\max}$보다 크다. 그런데 $\theta > x_{\max}$이면 $x_{\max}$와 $\theta$ 사이의 $\theta'$에서 우도가 더 크다. 따라서 $M(x) = \emptyset$이다. $\theta$를 정하자. 두 모형의 $p_\theta^{(n)}(x)$는 $x$의 성분이 모두 $\theta$ 이하이고 그 가운데 $\theta$인 것이 있을 때에만 다르다. 그런 $x$에서 $\theta$인 성분을 조금 키우면 두 값은 모두 $0$이고, 조금 줄이면 두 값은 모두 $\theta^{-n}$이므로 둘 다 $x$에서 연속이 아니다. 따라서 [[statistical-model|통계모형과 통계량]]의 (4)의 (ii)에 의해 같은 확률을 준다.
:::

## 예시와 반례

:::example[동전 다섯 번에서 앞면 두 번]
베르누이 표본에서 $m = 5$이고 앞면이 $2$번이면 우도는 $\theta^2(1 - \theta)^3$입니다. (5)에 의해 $\theta = 2/5$에서 가장 크고 값은 $\tfrac{4}{25} \cdot \tfrac{27}{125} = \tfrac{108}{3125}$, 약 $0.0346$입니다. 공정한 동전 $\theta = 1/2$에서는 $1/32$, 약 $0.0313$입니다. 두 우도의 비는 약 $1.1$이므로 이 자료는 두 모수를 거의 가려 내지 못합니다.

$g(\theta) = \theta(1 - \theta)$, 곧 베르누이 분포의 분산의 최대우도추정값은 (2)의 (ii)에 의해 $\tfrac25 \cdot \tfrac35 = \tfrac{6}{25}$입니다. $g$는 단사가 아니어서 $\theta = 3/5$에서도 같은 값입니다. $3/5$에서의 우도는 $\tfrac{9}{25} \cdot \tfrac{8}{125} = \tfrac{72}{3125}$이고, 유도한 우도는 둘 가운데 큰 $\tfrac{108}{3125}$을 씁니다.
:::

:::example[정규표본의 표준편차와 분산]
(4)의 (ii)에서 $x = (1, 3, 8)$이면 $\bar{x} = 4$이고 $v(x) = \tfrac13(9 + 1 + 16) = \tfrac{26}{3}$입니다. 모수를 $(\mu, \sigma)$로 적으면 최대우도추정값은 $(4, \sqrt{26/3})$이고, 모수를 $(\mu, \sigma^2)$으로 적으면 (2)의 (i)에 의해 $(4, 26/3)$입니다. $n - 1 = 2$로 나눈 표본분산은 $13$입니다. 최대우도추정값은 $n$으로 나눈 값이고, [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (3)의 (ii)에 의해 분산의 추정량으로서 편향이 $-\sigma^2/n$입니다. 가장 그럴 법한 모수를 고르는 일과 평균해서 치우치지 않게 하는 일은 다른 일입니다.
:::

:::example[최대우도추정값이 구간을 채우는 모형]
$\Theta = \mathcal{X} = \mathbb{R}$이고 $\theta \le t \le \theta + 1$이면 $p_\theta(t) = 1$, 아니면 $0$이라 합시다. 크기 $n$인 표본 $x$의 가장 작은 성분을 $x_{\min}$, 가장 큰 성분을 $x_{\max}$라 하면, 우도는 $x_{\max} - 1 \le \theta \le x_{\min}$일 때 $1$이고 아니면 $0$입니다. $x_{\max} - x_{\min} \le 1$이면 $M(x)$는 $x_{\max} - 1$ 이상 $x_{\min}$ 이하인 실수 전체입니다. $x = (0.2, 0.9)$이면 $-0.1 \le \theta \le 0.2$인 $\theta$가 모두 최대우도추정값입니다. 이런 자료에서는 (1)의 (iv)처럼 가장 작은 $x_{\max} - 1$을 골라 함수 하나를 정할 수 있습니다. $x_{\max} - x_{\min} > 1$이면 우도가 모두 $0$이고 $M(x) = \Theta$입니다. 이런 $x$는 모든 $\theta$에서 밀도가 $0$인 점입니다.
:::

:::counterexample[모두 뒷면일 때 열린구간에서 찾기]
앞면 확률의 후보를 $\Theta = (0, 1)$로 두고 다섯 번 던져 모두 뒷면이 나왔다고 합시다. 우도는 $(1 - \theta)^5$이고, 상한은 $1$이지만 어떤 $\theta \in (0, 1)$에서도 $1$이 되지 않습니다. 최대우도추정값은 없습니다. 후보를 $[0, 1]$로 넓히면 $\theta = 0$이 하나뿐인 최대우도추정값입니다. 앞면이 절대로 나오지 않는 동전이라는 답이고, 다섯 번의 자료로 믿기에는 지나친 말입니다.
:::

:::counterexample[밀도를 한 점에서 바꾸면 추정값이 사라지는 경우]
(6)의 두 모형은 모든 사건에 같은 확률을 줍니다. 그런데 앞의 모형에서는 최댓값 $x_{\max}$가 하나뿐인 최대우도추정값이고, 뒤의 모형에는 최대우도추정값이 없습니다. 연속형의 최대우도추정은 확률만으로 정해지지 않고 밀도를 어떻게 골랐는지에 기댑니다.
:::

## 확인 질문

:::check[우도방정식을 푼 값은 늘 최대우도추정값인가요?]
아닙니다. (1)의 (v)는 한 방향입니다. 미분계수가 $0$인 점은 최솟값이나 극값이 아닌 점일 수도 있습니다. 또 최대우도추정값이 모수 집합의 끝점이거나 우도가 미분가능하지 않은 점이면 우도방정식으로는 찾을 수 없습니다. (6)의 (i)이 그런 경우입니다.
:::

:::check[포아송분포의 모수가 λ 이고 최대우도추정값이 3 이면, 값이 0 일 확률의 최대우도추정값은 무엇인가요?]
값이 $0$일 확률은 $g(\lambda) = \exp(-\lambda)$이므로 (2)의 (ii)에 의해 $\exp(-3)$입니다.
:::

:::check[모수 집합이 원소 하나이면 최대우도추정량은 무엇인가요?]
$\Theta = \{\theta_0\}$이면 모든 $x$에서 $M(x) = \{\theta_0\}$이므로 값이 늘 $\theta_0$인 함수 하나뿐입니다. 고를 것이 없으므로 자료도 쓰이지 않습니다.
:::
