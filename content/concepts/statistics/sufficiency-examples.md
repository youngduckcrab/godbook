---
title: 포아송 표본, 균등분포의 최댓값, 순서통계량
title_en: Examples of Sufficiency and Rao–Blackwell
aliases: [충분통계량의 예, 순서통계량, 도수 함수, 균등분포의 최댓값, 라오–블랙웰 정리의 예, order statistics, maximum of a uniform sample]
kind: proposition
field: statistics
msc: ["62B05", "62F10"]
level: undergrad
summary: 충분통계량과 라오–블랙웰 정리를 세 자리에서 끝까지 셈한다. 포아송 표본에서 값이 0 일 확률의 불편추정량을 합으로 고쳐 분산을 견주고, 균등분포의 표본에서 최댓값이 충분함을 보여 첫 관측의 두 배를 최댓값의 상수배로 고친다. 이산형의 표본에서는 뽑힌 순서를 잊은 도수 함수와 순서통계량이 언제나 충분함을 증명한다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, sufficient-statistic, factorization-theorem, sufficiency-with-densities, rao-blackwell-theorem, poisson-distribution, sums-of-binomial-poisson-geometric, independent-random-variables, generating-functions-of-standard-distributions, expectation-from-distribution, conditional-expectation, variance, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, probability-density-on-an-open-set, density-of-a-statistic, expectation-with-respect-to-a-density, independence-and-samples-with-densities, finite-product-of-reals, power-of-a-real-number, maximum-of-finite-set, determinant, determinant-of-triangular-matrix]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "4.1절, Definition 4.6 (p.26); 7.3절, Example 7.16 (p.58); 8.3절, Example 8.15 (p.66); 9.3절 Worked Examples, Example 9.12 (p.72), Example 9.14, Example 9.15 (p.73); 9.4.2절 (p.74), 9.4.3절 (p.74–75); 10.3절, Example 10.13 (p.79)"
    checked: original
    note: "Example 9.14 는 포아송 표본에서 첫 관측이 0 인지를 보는 추정량을 합으로 고친다. (1)이 이것이고, 이 항목은 마지막 관측을 쓰며 n = 1 과 모수 0 을 포함한다. Example 9.12 는 균등분포의 최댓값이 충분하다는 것을 지시함수를 넣은 인수분해로 보이고, Example 9.15 는 첫 관측의 두 배를 최댓값으로 고친다. (2)가 이것이다. 이 항목은 최댓값에 보충 좌표를 더해 연속형의 정의로 충분함을 증명한다. Example 7.16 은 균등분포의 여러 추정량의 평균제곱오차를 적는다. 거기 있는 최댓값의 기댓값 nθ/(n + 1) 은 반례 '최댓값을 그대로 추정량으로 쓰기'의 값이다. 고친 추정량의 분산 θ²/(n(n + 2)) 은 Example 8.15(p.66), 9.4.3절, Example 10.13(p.79)에 있고 (2)의 (iii)에 해당한다. 9.4.2절(p.74)은 (1)의 포아송 표본의 추정량을 모의실험으로 견준다. Definition 4.6 이 순서통계량을 정한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 2절, Example 4 (p.4); 3절, Example 5 (p.5)"
    checked: original
    note: "Example 4 는 순서통계량의 기호를 정하고 [θ, 1 + θ] 위의 균등분포에서 최솟값과 최댓값의 쌍이 충분하다는 것을 보인다. Example 5 는 코시표본에서 순서통계량 전체가 최소충분이라고 한다. (3)은 이산형의 표본에서 이것을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $X_i$, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 불편추정량은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 이산형의 충분통계량은 [[sufficient-statistic|충분통계량]]의 것이고, 연속형에서 보충 좌표, 공통 조건부 밀도, 충분하다는 것은 [[sufficiency-with-densities|연속형의 충분통계량]]의 것이다. 추정량 $W$를 충분통계량 $T$로 고친 $\delta(T)$는 이산형과 연속형 모두 [[rao-blackwell-theorem|라오–블랙웰 정리]]의 것이다. 포아송분포는 [[poisson-distribution|포아송분포]]의 것이고, 거듭제곱($0^0 = 1$)은 [[power-of-a-real-number]]의 것이며, 유한집합의 가장 큰 원소는 [[maximum-of-finite-set|유한집합의 최댓값]]의 것이다. $n$은 자연수이고, 표본의 모형에서의 확률, 기댓값, 분산도 $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$로 쓴다.

1. (포아송 표본에서 값이 $0$일 확률) $\Theta \subseteq [0, \infty)$가 양수를 적어도 하나 원소로 가지고 $p_\theta$가 모수가 $\theta$인 포아송분포라 하자. 크기 $n$인 표본의 모형에서 $x(n) = 0$이면 $W(x) = 1$, 아니면 $W(x) = 0$으로 두고, $R(x) = x(1) + \cdots + x(n)$이라 하자.
   - (i) $W$는 $\exp(-\theta)$의 불편추정량이고 $\operatorname{Var}_\theta(W) = \exp(-\theta)(1 - \exp(-\theta))$이다.
   - (ii) $W$를 충분통계량 $R$로 고친 추정량은 $0$ 이상인 모든 정수 $t$에서
     $$
     \delta(t) = \Bigl(1 - \frac1n\Bigr)^t
     $$
     이다. $n = 1$이면 $\delta(R) = W$이다.
   - (iii) $\delta(R)$는 $\exp(-\theta)$의 불편추정량이고
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(\delta(R)) \\
     &\quad = \exp(-2\theta) \\
     &\qquad \cdot \Bigl(\exp\Bigl(\frac{\theta}{n}\Bigr) - 1\Bigr)
     \end{aligned}
     $$
     이다. $n \ge 2$이고 $\theta > 0$이면 이것은 $\operatorname{Var}_\theta(W)$보다 작다.
2. (균등분포의 최댓값) $\Theta = \mathcal{X} = (0, \infty)$이고, $x < \theta$이면 $p_\theta(x) = 1/\theta$, $x \ge \theta$이면 $p_\theta(x) = 0$이라 하자. 크기 $n$인 표본의 모형의 표본공간은 $(0, \infty)^n$이다. $M(x)$를 $x_1, \dots, x_n$ 가운데 가장 큰 수라 하자.
   - (i) $0 < t < \theta$이면 $q_\theta(t) = nt^{n-1}/\theta^n$, $t \ge \theta$이면 $q_\theta(t) = 0$인 함수 $q_\theta$는 $M$의 밀도이다.
   - (ii) $n \ge 2$라 하고, $x_i = x_j = M(x)$이고 $i \ne j$인 $i$, $j$가 있는 $x \in (0, \infty)^n$ 전체의 집합을 $N$이라 하자. $N$은 $(0, \infty)^n$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이다. $p_\theta^{(n)}$을 $\mathcal{X}_0 = (0, \infty)^n - N$으로 제한한 것들은 표본공간이 $\mathcal{X}_0$인 연속형 통계모형이고, 이 모형에서 $M$은 보충 좌표를 가지며 충분하다.
   - (iii) $2X_1$은 $\theta$의 불편추정량이고 분산은 $\theta^2/3$이다. $n \ge 2$일 때 (ii)의 모형에서 $2X_1$을 $M$으로 고친 추정량은
     $$
     \delta(M) = \frac{n + 1}{n}M
     $$
     이다. 모든 $n$에서 $\tfrac{n+1}{n}M$은 $\theta$의 불편추정량이고 분산은 $\theta^2/(n(n + 2))$이다.
3. (순서를 잊기) $(p_\theta)$를 아무 이산형 통계모형이라 하고 크기 $n$인 표본의 모형을 생각하자. $x \in \mathcal{X}^n$에 대하여 $a \in \mathcal{X}$에서의 값이
   $$
   N_x(a) = |\{i : x(i) = a\}|
   $$
   인 함수를 $x$의 **도수 함수**라 한다($i$는 $\{1, \dots, n\}$의 원소이다).
   - (i) $N_x = N_y$이면 모든 $\theta$에서 $p_\theta^{(n)}(x) = p_\theta^{(n)}(y)$이다. $x$에 $N_x$를 짝짓는 통계량은 충분통계량이다.
   - (ii) $\mathcal{X} \subseteq \mathbb{R}$라 하자. $i \in \{1, \dots, n\}$에 대하여, $\{x(1), \dots, x(n)\}$의 원소 $a$ 가운데 $x(j) \le a$인 $j$가 $i$개 이상인 것 중 가장 작은 것을 $x_{(i)}$로 쓴다. $x$에 $(x_{(1)}, \dots, x_{(n)})$을 짝짓는 통계량을 **순서통계량**(order statistics)이라 한다. $x_{(1)} \le \cdots \le x_{(n)}$이고 순서통계량은 충분통계량이다.
:::

:::english
Statistical models, discrete type, continuous type, sample models with $\mathcal{X}^n$, $p_\theta^{(n)}$, $X_i$, and $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$ are those of the entry on statistical models, and unbiased estimators are those of the entry on bias and mean squared error. Sufficient statistics for discrete type are those of the entry on sufficient statistics, and for continuous type complementary coordinates, common conditional densities and sufficiency are those of the entry on sufficiency with densities. The estimator $\delta(T)$ obtained by improving $W$ with a sufficient statistic $T$ is, for both types, that of the entry on the Rao–Blackwell theorem. The Poisson distribution, powers (with $0^0 = 1$) and the largest element of a finite set are those of the corresponding entries. Let $n$ be a natural number; probabilities, expectations and variances in the sample model are also written $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$.

1. (The probability of the value $0$ in a Poisson sample) Let $\Theta \subseteq [0, \infty)$ contain at least one positive number and let $p_\theta$ be the Poisson distribution with parameter $\theta$. In the model of samples of size $n$ let $W(x) = 1$ if $x(n) = 0$ and $W(x) = 0$ otherwise, and let $R(x) = x(1) + \cdots + x(n)$.
   - (i) $W$ is an unbiased estimator of $\exp(-\theta)$ and $\operatorname{Var}_\theta(W) = \exp(-\theta)(1 - \exp(-\theta))$.
   - (ii) The estimator obtained by improving $W$ with the sufficient statistic $R$ is
     $$
     \delta(t) = \Bigl(1 - \frac1n\Bigr)^t
     $$
     for every integer $t \ge 0$. If $n = 1$, then $\delta(R) = W$.
   - (iii) $\delta(R)$ is an unbiased estimator of $\exp(-\theta)$ and
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(\delta(R)) \\
     &\quad = \exp(-2\theta) \\
     &\qquad \cdot \Bigl(\exp\Bigl(\frac{\theta}{n}\Bigr) - 1\Bigr).
     \end{aligned}
     $$
     If $n \ge 2$ and $\theta > 0$, this is smaller than $\operatorname{Var}_\theta(W)$.
2. (The maximum of a uniform sample) Let $\Theta = \mathcal{X} = (0, \infty)$, with $p_\theta(x) = 1/\theta$ if $x < \theta$ and $p_\theta(x) = 0$ if $x \ge \theta$. The sample space of the model of samples of size $n$ is $(0, \infty)^n$. Let $M(x)$ be the largest of $x_1, \dots, x_n$.
   - (i) The function $q_\theta$ with $q_\theta(t) = nt^{n-1}/\theta^n$ for $0 < t < \theta$ and $q_\theta(t) = 0$ for $t \ge \theta$ is a density of $M$.
   - (ii) Let $n \ge 2$ and let $N$ be the set of all $x \in (0, \infty)^n$ for which there are $i \ne j$ with $x_i = x_j = M(x)$. Then $N$ is a negligible relatively closed subset of $(0, \infty)^n$. The restrictions of $p_\theta^{(n)}$ to $\mathcal{X}_0 = (0, \infty)^n - N$ form a statistical model of continuous type with sample space $\mathcal{X}_0$, and in this model $M$ has complementary coordinates and is sufficient.
   - (iii) $2X_1$ is an unbiased estimator of $\theta$ with variance $\theta^2/3$. If $n \ge 2$, the estimator obtained by improving $2X_1$ with $M$ in the model of (ii) is
     $$
     \delta(M) = \frac{n + 1}{n}M.
     $$
     For every $n$, $\tfrac{n+1}{n}M$ is an unbiased estimator of $\theta$ with variance $\theta^2/(n(n + 2))$.
3. (Forgetting the order) Let $(p_\theta)$ be any statistical model of discrete type and consider the model of samples of size $n$. For $x \in \mathcal{X}^n$, the function whose value at $a \in \mathcal{X}$ is
   $$
   N_x(a) = |\{i : x(i) = a\}|
   $$
   is called the **count function** of $x$ (here $i$ ranges over $\{1, \dots, n\}$).
   - (i) If $N_x = N_y$, then $p_\theta^{(n)}(x) = p_\theta^{(n)}(y)$ for every $\theta$. The statistic assigning $N_x$ to $x$ is a sufficient statistic.
   - (ii) Let $\mathcal{X} \subseteq \mathbb{R}$. For $i \in \{1, \dots, n\}$ write $x_{(i)}$ for the smallest among the elements $a$ of $\{x(1), \dots, x(n)\}$ for which there are at least $i$ indices $j$ with $x(j) \le a$. The statistic assigning $(x_{(1)}, \dots, x_{(n)})$ to $x$ is called the **order statistics**. We have $x_{(1)} \le \cdots \le x_{(n)}$, and the order statistics form a sufficient statistic.
:::

## 직관

책 한 쪽에 있는 오타의 수가 포아송분포를 따르고, 오타가 하나도 없는 쪽이 나올 확률을 알고 싶다고 합시다. $n$쪽을 읽고 마지막 쪽에 오타가 없었는지만 보고 답하면, 답은 언제나 $0$ 아니면 $1$입니다. (1)은 이것을 $n$쪽에 있는 오타의 총수 $t$로 고칩니다. 총수가 $t$였다는 것만 알면, 오타 하나하나는 $n$쪽 가운데 한 쪽에 고르게 떨어진 것과 같습니다. 그래서 마지막 쪽을 $t$개가 모두 피했을 확률이 $(1 - 1/n)^t$입니다.

(2)에서는 $\theta$가 자료의 울타리 노릇을 합니다. 가장 큰 관측값 $M$이 울타리에 가장 가깝고, $M$을 알고 나면 나머지 관측은 $0$과 $M$ 사이에 고르게 흩어져 있을 뿐이어서 울타리에 관해 더 알려 주는 것이 없습니다. 첫 관측 $X_1$은 확률 $1/n$로 최댓값 자신이고, 나머지 확률로는 $0$과 $M$ 사이에 고르게 있어 평균이 $M/2$입니다. 두 배 해서 평균하면
$$
2\Bigl(\frac1n M + \frac{n-1}{n} \cdot \frac{M}{2}\Bigr) = \frac{n+1}{n}M
$$
입니다. 분산은 $n$이 커질 때 $1/n$보다 빠르게, $1/n^2$ 정도로 줄어듭니다.

(3)은 같은 분포에서 독립으로 뽑은 관측이면 어떤 모형에서든 뽑힌 순서를 버려도 된다고 말합니다. 확률이 관측마다의 확률의 곱이고, 곱은 순서를 바꾸어도 같기 때문입니다.

## 증명

:::idea
(1)은 조건부 확률을 직접 셈하고 분산은 포아송분포의 생성함수에 $z = (1 - 1/n)^2$을 넣어 구합니다. (2)는 어느 좌표가 최댓값인지에 따라 표본공간을 $n$조각으로 나누고, 최댓값에 대한 나머지 좌표의 비율을 보충 좌표로 씁니다. (3)은 두 점의 비교로 충분함을 판정하는 인수분해 정리의 (5)를 씁니다.
:::

:::hint[힌트 1]
$n \ge 2$일 때 사건 $\{X_n = 0,\ R = t\}$를 $X_n$과 $X_1 + \cdots + X_{n-1}$로 쓰세요. 두 함수는 독립입니다.
:::

:::hint[힌트 2]
최댓값이 $j$번째 좌표에 있는 조각에서 $x_i/x_j$($i \ne j$)는 $(0, 1)$의 어떤 값이든 될 수 있습니다. $n$개의 조각에서 나온 비율들이 겹치지 않게 하려면 어떻게 하면 될까요?
:::

:::hint[힌트 3]
(3)의 (ii)에서는 순서통계량으로부터 도수 함수를 되찾으면 됩니다. $x_{(i)} \le a$인 $i$는 몇 개인가요?
:::

:::proof
**1의 증명.** (i): 표본의 모형에서 $X_n$은 $p_\theta$를 따르므로 $\mathbb{E}_\theta(W) = P_\theta(X_n = 0) = p_\theta(0) = \exp(-\theta)$이다. $W^2 = W$이므로 [[variance|분산]]의 (2)에 의해 $\operatorname{Var}_\theta(W) = \exp(-\theta) - \exp(-\theta)^2$이다.

(ii): [[sufficient-statistic|충분통계량]]의 (7)에 의해 $R$는 충분통계량이고, [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)에 의해 $R$는 모수가 $n\theta$인 포아송분포를 따른다. $R(x) = 0$인 $x$는 모든 자리가 $0$인 점 하나이고 거기에서 $W = 1$이다. $P_\theta(R = 0) > 0$이므로 $\delta(0) = 1$이다. $t \ge 1$이라 하자. $P_\theta(R = t) > 0$인 것은 정확히 $\theta > 0$일 때이고, 그런 $\theta \in \Theta$가 있다. 라오–블랙웰 정리의 (1)과 [[conditional-expectation|조건부 기댓값]]의 (3)에 의해 $\delta(t) = P_\theta(X_n = 0 \mid R = t)$이다. $n = 1$이면 $R = X_1$이므로 이 값은 $0 = (1 - 1/1)^t$이다. $n \ge 2$이면 [[independent-random-variables|독립인 확률변수]]의 (5)에 의해 $X_1 + \cdots + X_{n-1}$과 $X_n$은 독립이고, 앞의 것은 모수가 $(n - 1)\theta$인 포아송분포를 따른다. 따라서
$$
\begin{aligned}
&P_\theta(X_n = 0,\ R = t) \\
&\quad = \exp(-\theta) \\
&\qquad \cdot \frac{\exp(-(n - 1)\theta)\,((n - 1)\theta)^t}{t!} \\
&\quad = \frac{\exp(-n\theta)\,((n - 1)\theta)^t}{t!}
\end{aligned}
$$
이다. $P_\theta(R = t) = \exp(-n\theta)\,(n\theta)^t/t!$로 나누면 $\delta(t) = \bigl((n - 1)/n\bigr)^t$이다. $n = 1$이면 $\delta(0) = 1$이고 $t \ge 1$에서 $\delta(t) = 0$이므로 $\delta(R) = W$이다.

(iii): 불편추정량이라는 것은 라오–블랙웰 정리의 (2)이다. $z = (1 - 1/n)^2$이라 하면 $\delta(t)^2 = z^t$이므로, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (i)과 [[generating-functions-of-standard-distributions|여러 분포의 생성함수]]의 (3)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}_\theta(\delta(R)^2) &= \sum_{t=0}^{\infty} z^t\,\frac{\exp(-n\theta)(n\theta)^t}{t!} \\
&= \exp\bigl(n\theta(z - 1)\bigr) \\
&= \exp\Bigl(-2\theta + \frac{\theta}{n}\Bigr)
\end{aligned}
$$
이다. 여기서 $\exp(-\theta)^2 = \exp(-2\theta)$를 빼면 진술의 식이다. $n \ge 2$이고 $\theta > 0$이면 $\exp(\theta/n) < \exp(\theta)$이므로 이 값은 $\exp(-2\theta)(\exp(\theta) - 1) = \operatorname{Var}_\theta(W)$보다 작다.

**2의 증명.** "열린 적분", "밀도", "통계량"은 차례로 [[integral-on-an-open-set]], [[probability-density-on-an-open-set]], [[density-of-a-statistic]]를 가리킨다. $p_\theta$는 $\theta$에서만 불연속이고 유계이므로 상자마다 적분가능하고(밀도 (1)) 적분은 $1$이다. $q_\theta$도 같은 까닭으로 상자마다 적분가능하고 $\int_0^\theta nt^{n-1}/\theta^n\,dt = 1$이므로 밀도이다. $g(\theta, t)$를 $t < \theta$이면 $1/\theta^n$, $t \ge \theta$이면 $0$으로 두면, 모든 $x_i$가 $\theta$보다 작은 것은 정확히 $M(x) < \theta$일 때이므로
$$
p_\theta^{(n)}(x) = g(\theta, M(x))
$$
이다.

(i): $M$은 연속이다. $c > 0$이면 $\{M \le c\}$의 지시함수는 $x_i \le c$인 것의 지시함수를 좌표마다 곱한 것이다. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (1)의 (ii)에 의해 $\{M \le c\}$는 사건이고 그 확률은 $\int_0^c p_\theta$의 $n$제곱, 곧 $c \le \theta$이면 $(c/\theta)^n$, $c > \theta$이면 $1$이다. 이것은 $\int_0^c q_\theta$와 같다. $\{M < c\}$도 같은 방법으로 사건이다. 통계량 (7)의 (ii)에 의해 $q_\theta$는 $M$의 밀도이다.

(ii): $j \in \{1, \dots, n\}$에 대하여 $O_j$를 $i \ne j$인 모든 $i$에서 $x_i < x_j$인 $x \in (0, \infty)^n$ 전체의 집합이라 하자. $O_1, \dots, O_n$은 서로소인 열린집합이고 그 합집합은 $\mathcal{X}_0$이다. $N$은 $x_i = x_j$($i \ne j$)인 점들의 집합 유한 개의 합집합에 포함된다. 이 합집합은 밀도 (4)의 (ii)와 열린 적분 (6)의 (i)에 의해 뺄 수 있는 집합이므로 비퇴화 닫힌 상자와의 교집합은 부피가 $0$이고, 그 부분집합인 $N$도 그렇다. $\mathcal{X}_0$이 열린집합이므로 $N$은 뺄 수 있는 집합이다. 밀도 (8)의 (i)에 의해 제한한 함수들은 $\mathcal{X}_0$ 위의 밀도이다.

$C_j$를 $2j < y_1 < 2j + 1$이고 $2 \le i \le n - 1$에서 $0 < y_i < 1$인 $y \in \mathbb{R}^{n-1}$ 전체의 집합, $V_2$를 $C_1, \dots, C_n$의 합집합이라 하자. $C_1, \dots, C_n$은 서로소인 열린집합이고, 저마다 $(0, 1)^{n-1}$을 평행이동한 것이어서 부피가 $1$이다. $x \in O_j$에서 $x_i/x_j$($i \ne j$)를 $i$가 커지는 순서로 늘어놓은 $(0, 1)^{n-1}$의 점을 $r_j(x)$라 하고
$$
Y(x) = r_j(x) + 2j\,e_1 \in C_j
$$
로 두자. $t \frown y \in (0, \infty) \frown C_j$에 $j$번째 좌표가 $t$이고 나머지 좌표가 차례로 $t(y - 2j\,e_1)$의 좌표인 점을 짝지은 것을 $F(t \frown y)$라 하면, $F(t \frown y) \in O_j$이고 $F$는 $x$를 $M(x) \frown Y(x)$로 보내는 사상 $G : \mathcal{X}_0 \to (0, \infty) \frown V_2$의 역함수이다. $F$의 성분은 열린집합 $(0, \infty) \frown C_j$마다 좌표의 다항식이므로 $F$는 연속미분가능하다. $[DF(t \frown y)]$에서 $j$번째 행을 맨 위로 옮기면 첫 행은 $(1, 0, \dots, 0)$이고 나머지 행에서 첫 열을 지운 것은 $tI_{n-1}$이다. 행을 맞바꾸면 행렬식의 부호만 바뀌므로([[determinant|행렬식]]의 (5)) [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (2)와 (5)에 의해 $|\det [DF(t \frown y)]| = t^{n-1} > 0$이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 첫머리에 의해 $G$도 연속미분가능하고 전미분이 가역이다. 따라서 $Y$는 $M$의 보충 좌표이다.

연속형의 충분통계량의 (2)를 위의 $g$와 $h = 1$에 쓰자. $\tilde{h}(t \frown y) = t^{n-1}$이고 $V_2$의 부피는 $n$이므로 $c(t) = nt^{n-1}$이다. $\tilde{h}$와 $c$는 연속이고 $c$는 양수이므로 가정이 모두 성립하고, 값이 $1/n$인 상수함수가 $(M, Y)$의 공통 조건부 밀도이다. $M$은 충분하고, $g(\theta, t)\,c(t)$는 (i)의 $q_\theta(t)$이다.

(iii): 자연수 $m$에서 $\mathbb{E}_\theta(X_1^m) = \theta^m/(m + 1)$이고 $\mathbb{E}_\theta(M^m) = \int_0^\theta t^m q_\theta(t)\,dt = n\theta^m/(n + m)$이다(통계량 (2)의 (ii)). 따라서 $2X_1$의 기댓값은 $\theta$, 분산은 $4\theta^2/3 - \theta^2 = \theta^2/3$이고, $\tfrac{n+1}{n}M$의 기댓값은 $\theta$, 분산은
$$
\begin{aligned}
&\frac{(n + 1)^2}{n^2} \cdot \frac{n\theta^2}{n + 2} - \theta^2 \\
&\quad = \frac{(n + 1)^2 - n(n + 2)}{n(n + 2)}\,\theta^2 \\
&\quad = \frac{\theta^2}{n(n + 2)}
\end{aligned}
$$
이다. [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (2)의 (iii)에 의해 $\mathcal{X}_0$에서도 값은 같다.

$n \ge 2$이고 $W = 2X_1$이라 하자. $C_1$에서 $w(y) = 2$, $j \ge 2$일 때 $C_j$에서 $w(y) = 2(y_1 - 2j)$로 두면 $W(F(t \frown y)) = t\,w(y)$이다($j \ge 2$이면 $j$가 아닌 첫 번호가 $1$이다). $w$는 연속이고 유계이며 $V_2$의 부피는 유한하므로, $t\,w(y) \cdot \tfrac1n$은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 단면 조건을 만족한다. 라오–블랙웰 정리의 (5)의 $\delta$는
$$
\begin{aligned}
\delta(t) &= \frac{t}{n}\int_{V_2} w \\
&= \frac{t}{n}\Bigl(2 + (n - 1) \cdot 2 \cdot \frac12\Bigr) \\
&= \frac{n + 1}{n}\,t
\end{aligned}
$$
이다. $j \ge 2$에서 $\int_{C_j} (y_1 - 2j)\,dy = \int_0^1 s\,ds = 1/2$을 썼다.

**3의 증명.** (i): 앞의 말을 $n$에 관한 귀납법으로 보인다. $n = 1$이면 $N_x = N_y$에서 $x(1) = y(1)$이다. $n \ge 2$이고 $n - 1$에서 성립한다고 하자. $a = x(n)$이라 하면 $N_y(a) = N_x(a) \ge 1$이므로 $y(k) = a$인 $k$가 있다. 그런 $k$ 가운데 가장 작은 것을 잡자. $x$에서 $n$번째 항을, $y$에서 $k$번째 항을 지운 길이 $n - 1$인 열 $x'$, $y'$은 도수 함수가 같다(둘 다 $a$에서의 값만 하나 줄었다). 귀납 가정에 의해 $p_\theta^{(n-1)}(x') = p_\theta^{(n-1)}(y')$이고, [[finite-product-of-reals|실수의 유한 곱]]의 (6)에 의해
$$
\begin{aligned}
p_\theta^{(n)}(x) &= p_\theta^{(n-1)}(x')\,p_\theta(a) \\
&= p_\theta^{(n-1)}(y')\,p_\theta(a) \\
&= p_\theta^{(n)}(y)
\end{aligned}
$$
이다. 그러므로 $N_x = N_y$이면 모든 $\theta$, $\theta'$에서 $p_\theta^{(n)}(x)\,p_{\theta'}^{(n)}(y) = p_{\theta'}^{(n)}(x)\,p_\theta^{(n)}(y)$이고, [[factorization-theorem|인수분해 정리]]의 (5)에 의해 도수 함수를 짝짓는 통계량은 충분하다.

(ii): $x$를 잡고 $L(a) = |\{j : x(j) \le a\}|$로 두자($a \in \mathbb{R}$). $x$의 값 가운데 가장 큰 $a$에서 $L(a) = n$이므로 $x_{(i)}$가 정해진다. $i$가 커지면 $L(a) \ge i$인 $a$의 집합은 줄어들므로 $x_{(1)} \le \cdots \le x_{(n)}$이다.

모든 $i$와 실수 $a$에서 $x_{(i)} \le a$인 것은 정확히 $L(a) \ge i$일 때이다. $x_{(i)} \le a$이면 $L(a) \ge L(x_{(i)}) \ge i$이다. 거꾸로 $L(a) \ge i$이면 $x$의 값 가운데 $a$ 이하인 것이 있고, 그 가운데 가장 큰 것을 $b$라 하면 $L(b) = L(a) \ge i$이므로 $x_{(i)} \le b \le a$이다. 따라서 $x_{(i)} \le a$인 $i$의 개수는 $L(a)$이다.

$a \in \mathcal{X}$라 하자. $x(j) < a$인 $j$가 없으면 $x$의 값인 $x_{(i)}$ 가운데에도 $a$보다 작은 것이 없다. 있으면 $x$의 값 가운데 $a$보다 작은 가장 큰 것을 $b$라 할 때, $x(j) < a$인 것은 $x(j) \le b$인 것과 같고 $x_{(i)} < a$인 것은 $x_{(i)} \le b$인 것과 같으므로 두 개수는 모두 $L(b)$이다. 어느 경우에나 $x(j) < a$인 $j$의 개수와 $x_{(i)} < a$인 $i$의 개수는 같다. $L(a)$에서 이 수를 빼면
$$
N_x(a) = |\{i : x_{(i)} = a\}|
$$
이다. 곧 도수 함수는 순서통계량의 함수이다. (i)과 인수분해 정리의 (4)에 의해 순서통계량은 충분통계량이다.
:::

## 예시와 반례

:::example[다섯 쪽에 오타가 모두 세 개]
(1)에서 $n = 5$, $R(x) = 3$이면 $\delta(3) = (4/5)^3 = 64/125 = 0.512$입니다. 마지막 쪽에 오타가 있었는지와 상관없이 같은 값입니다. $\theta = 1$이라면 어림하려는 값은 $\exp(-1)$로 약 $0.368$이고, 분산은 $W$에서 약 $0.233$, $\delta(R)$에서 약 $0.030$입니다.
:::

:::example[번호표의 순서통계량]
$x = (4, 1, 4, 2)$이면 순서통계량은 $(1, 2, 4, 4)$입니다. 정의대로 보면 $x(j) \le a$인 $j$의 개수는 $a = 1, 2, 4$에서 차례로 $1, 2, 4$이므로 $x_{(3)}$과 $x_{(4)}$는 모두 $4$입니다. 도수 함수는 $1$, $2$에서 $1$, $4$에서 $2$이고 나머지에서 $0$입니다. 거꾸로 $(1, 2, 4, 4)$만 보고 도수 함수를 적을 수 있습니다. 되찾을 수 없는 것은 $4$가 첫째와 셋째에 나왔다는 순서뿐입니다.
:::

:::counterexample[순서가 정보인 경우]
(3)은 표본의 모형, 곧 관측들이 독립이고 분포가 같은 경우의 말입니다. 관측 두 개의 값이 $0$이나 $1$이고 $\Theta = \{0, 1\}$이며, $\theta = 0$이면 $(0, 1)$이, $\theta = 1$이면 $(1, 0)$이 확률 $1$로 나온다고 합시다. 두 점의 도수 함수는 같지만 순서를 보면 $\theta$를 정확히 알 수 있습니다. 도수 함수는 이 모형에서 충분통계량이 아닙니다.
:::

:::counterexample[최댓값을 그대로 추정량으로 쓰기]
(2)에서 $M$ 자신은 $\theta$의 불편추정량이 아닙니다. 기댓값이 $n\theta/(n + 1)$로 늘 $\theta$보다 작습니다. 표본은 울타리 $\theta$를 넘지 못하므로 최댓값은 확률 $1$로 $\theta$보다 작고, $\tfrac{n+1}{n}$을 곱하는 것이 그 모자람을 메웁니다.
:::

## 확인 질문

:::check[(1)에서 다른 관측, 이를테면 첫 관측이 0 인지를 보는 추정량에서 시작하면 결과가 달라지나요?]
같습니다. $R$의 값이 주어졌을 때 $X_1, \dots, X_n$은 서로 바꾸어도 조건부 확률이 같으므로, $P_\theta(X_i = 0 \mid R = t)$는 $i$에 따라 다르지 않습니다.
:::

:::check[(2)의 (ii)에서 N 을 빼지 않으면 무엇이 문제인가요?]
최댓값이 두 자리에서 나오는 점에서는 어느 조각에 넣을지 정할 수 없습니다. $M$은 그런 점에서 연속이지만 미분가능하지 않으므로, 그 점을 품은 열린집합에서는 $M$을 좌표로 하는 연속미분가능한 변수 바꾸기를 만들 수 없습니다. $N$의 확률은 $0$이므로 빼도 확률은 그대로입니다.
:::
