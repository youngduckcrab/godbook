---
title: 지수족의 완비성
title_en: Completeness in Exponential Families
aliases: [지수족의 자연통계량의 완비성, 자연통계량의 완비성, 정규표본의 완비통계량, completeness of exponential families, complete sufficient statistic of an exponential family]
kind: theorem
field: statistics
msc: ["62B05", "62E10"]
level: undergrad
summary: 자연모수의 값 전체가 공집합이 아닌 열린집합을 포함하는 지수족에서 자연통계량은 완비이다. 이산형에서는 언제나 그렇고 충분하기도 하다. 연속형에서는 자연통계량이 밀도를 가질 때 그러하며, 밀도는 모수 하나에서만 확인하면 된다. 크기 2 이상인 정규표본에서 표본평균과 표본분산의 쌍이 완비라는 것이 따라 나온다.
requires: [exponential-family, complete-statistic, exponential-integrals-determine-a-function, statistical-model, sufficient-statistic, sufficiency-with-densities, integral-on-an-open-set, probability-density-on-an-open-set, density-of-a-statistic, independence-and-samples-with-densities, estimator-bias-and-mean-squared-error, gamma-and-beta-densities, normal-distribution, normal-sample-theorem, absolutely-summable-function, sum-of-nonnegative-terms-over-a-set, continuously-differentiable-map, invertible-linear-maps, geometric-distribution, cosine-and-sine]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "10.2절 Main Theorems and Proofs, Theorem 10.7 과 'Idea of proof' (p.78)"
    checked: original
    note: "Theorem 10.7 은 자연모수의 값 전체가 공집합이 아닌 열린집합을 포함하는 k모수 지수족에서 뽑은 표본에서 통계량의 합이 완비이고 충분하다는 것이다. 출처는 라플라스 변환의 유일성으로 가는 증명의 뼈대만 적고 자세한 것은 다른 책에 맡긴다. 이 항목은 앞의 항목 '지수함수를 곱한 적분이 함수를 정한다' 로 끝까지 증명한다. 연속형에서는 통계량이 밀도를 가진다고 가정하고, 충분하다는 것은 이산형에서만 진술한다."
  - ref: guney-theory-of-statistics
    loc: "10.3절 Worked Examples, Example 10.14 (p.79)"
    checked: original
    note: "정규표본에서 합과 제곱의 합의 쌍, 따라서 표본평균과 표본분산의 쌍이 완비이고 충분하다는 것을 Theorem 10.7 에서 얻는다. (4)는 그 가운데 완비성을, 모든 관측값이 같은 점을 뺀 표본공간에서 말한다."
  - ref: guney-theory-of-statistics
    loc: "10.7절 Exercises, Exercise 10.1, Exercise 10.3 (p.82)과 부록 B 의 풀이 (p.227)"
    checked: original
    note: "Exercise 10.3 은 평균이 θ, 분산이 θ² 인 정규표본에서 표본평균과 표본분산의 쌍이 최소충분이지만 완비가 아님을 보이는 문제이다. 풀이는 반례 '표준편차가 평균과 같은 정규분포' 와 같은 함수를 쓰고, 자연모수가 평면의 곡선을 그려 열린집합을 포함하지 않는다고 적는다. Exercise 10.1 의 풀이는 지수표본의 합이 감마분포를 따르는 완비 충분통계량이라는 데서 시작한다. 예시 '지수밀도의 표본' 과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
지수족, 표현 $(h, T, \eta)$, 자연통계량, 자연모수, 정규화 함수 $K$, 표본의 모형의 표현 $(h_n, T_n, \eta)$은 [[exponential-family|지수족]]의 것이다. 완비와 완비 충분통계량은 [[complete-statistic|완비 통계량]]의 것이다. 통계모형, 이산형, 연속형, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이며, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $k$와 $n$은 자연수이다. $(p_\theta)$는 모수 집합이 $\Theta$, 표본공간이 $\mathcal{X}$이고 $(h, T, \eta)$로 표현되는 $k$모수 지수족이며, $\eta(\Theta) = \{\eta(\theta) : \theta \in \Theta\} \subseteq \mathbb{R}^k$로 쓴다. $S \subseteq \mathbb{R}^k$는 $T(\mathcal{X}) \subseteq S$인 집합이고, 연속형에서는 열린집합이라고 둔다. $T$를 $\mathcal{X}$에서 $S$로의 함수로 본다.

1. (이산형) $(p_\theta)$가 이산형이고 $\eta(\Theta)$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합을 포함하면 $T$는 완비 충분통계량이다.
2. (연속형) $(p_\theta)$가 연속형이라 하자.
   - (i) (밀도는 한 모수에서 정해진다) $\theta_0 \in \Theta$이고 $q_0$이 $p_{\theta_0}$에 관한 $T$의 밀도이면, 모든 $\theta \in \Theta$에서
     $$
     \begin{aligned}
     q_\theta(t) &= q_0(t)\,e^{\langle \eta(\theta) - \eta(\theta_0),\, t \rangle} \\
     &\quad \cdot e^{K(\eta(\theta_0)) - K(\eta(\theta))}
     \end{aligned}
     $$
     로 정한 $q_\theta : S \to \mathbb{R}$는 $p_\theta$에 관한 $T$의 밀도이다.
   - (ii) $T$가 $p_{\theta_0}$에 관한 밀도를 가지는 $\theta_0 \in \Theta$가 있고 $\eta(\Theta)$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합을 포함하면 $T$는 완비이다.
3. (표본) $\eta(\Theta)$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합을 포함한다고 하고, 크기 $n$인 표본의 모형에서 $T_n(x) = T(x(1)) + \cdots + T(x(n))$을 생각하자. 이산형이면 $T_n$은 완비 충분통계량이다. 연속형이고 $T_n(\mathcal{X}^n) \subseteq S_n$인 열린집합 $S_n \subseteq \mathbb{R}^k$이 있어 $T_n : \mathcal{X}^n \to S_n$이 어떤 $\theta_0 \in \Theta$에서 $p_{\theta_0}^{(n)}$에 관한 밀도를 가지면, $T_n$은 완비이다.
4. (정규표본) $n \ge 2$이고 $\Theta = \mathbb{R} \times (0, \infty)$이며 $p_{\mu,\sigma}$가 [[normal-distribution|정규밀도]] $\varphi_{\mu,\sigma^2}$라 하자. $\mathbb{R}^n$에서 모든 성분이 같은 점 전체의 집합을 $N$이라 하면 $N$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이고, $p_{\mu,\sigma}^{(n)}$을 $\mathbb{R}^n - N$으로 제한한 것들은 표본공간이 $\mathbb{R}^n - N$인 연속형 통계모형이다. $S_n = \{t \in \mathbb{R}^2 : t_1^2 < n\,t_2\}$로 두자. 이 모형에서 다음 두 통계량은 적은 집합의 값을 가지며 완비이다.
   $$
   \begin{aligned}
   T_n(x) &= \Bigl(\sum_{i=1}^{n} x_i,\ \sum_{i=1}^{n} x_i^2\Bigr) \\
   &\in S_n, \\
   A_n(x) &= \bigl(\overline{X}_n(x), V_n(x)\bigr) \\
   &\in \mathbb{R} \times (0, \infty)
   \end{aligned}
   $$
   여기서 $\overline{X}_n$은 표본평균이고 $V_n = \tfrac{1}{n-1}\sum_{i=1}^{n} (x_i - \overline{X}_n)^2$이며, 순서쌍은 $\mathbb{R}^2$의 원소로 읽는다.
:::

:::english
Exponential families, representations $(h, T, \eta)$, natural statistics, natural parameters, the log-partition function $K$ and the representation $(h_n, T_n, \eta)$ of the model of a sample are those of the entry on exponential families. Complete statistics and complete sufficient statistics, statistical models and their two types, the model of a sample, densities of a statistic, and negligible sets are those of the corresponding entries. Let $k$ and $n$ be natural numbers. Let $(p_\theta)$ be a $k$-parameter exponential family with parameter space $\Theta$ and sample space $\mathcal{X}$, represented by $(h, T, \eta)$, and write $\eta(\Theta) = \{\eta(\theta) : \theta \in \Theta\} \subseteq \mathbb{R}^k$. Let $S \subseteq \mathbb{R}^k$ be a set with $T(\mathcal{X}) \subseteq S$, assumed open in the continuous type. We regard $T$ as a function from $\mathcal{X}$ to $S$.

1. (Discrete type) If $(p_\theta)$ is of discrete type and $\eta(\Theta)$ contains a nonempty open subset of $\mathbb{R}^k$, then $T$ is a complete sufficient statistic.
2. (Continuous type) Let $(p_\theta)$ be of continuous type.
   - (i) (The density is determined at one parameter) If $\theta_0 \in \Theta$ and $q_0$ is a density of $T$ with respect to $p_{\theta_0}$, then for every $\theta \in \Theta$ the function $q_\theta : S \to \mathbb{R}$ given by
     $$
     \begin{aligned}
     q_\theta(t) &= q_0(t)\,e^{\langle \eta(\theta) - \eta(\theta_0),\, t \rangle} \\
     &\quad \cdot e^{K(\eta(\theta_0)) - K(\eta(\theta))}
     \end{aligned}
     $$
     is a density of $T$ with respect to $p_\theta$.
   - (ii) If $T$ has a density with respect to $p_{\theta_0}$ for some $\theta_0 \in \Theta$ and $\eta(\Theta)$ contains a nonempty open subset of $\mathbb{R}^k$, then $T$ is complete.
3. (Samples) Suppose that $\eta(\Theta)$ contains a nonempty open subset of $\mathbb{R}^k$, and consider $T_n(x) = T(x(1)) + \cdots + T(x(n))$ in the model of a sample of size $n$. In the discrete type $T_n$ is a complete sufficient statistic. In the continuous type, if there is an open set $S_n \subseteq \mathbb{R}^k$ with $T_n(\mathcal{X}^n) \subseteq S_n$ such that $T_n : \mathcal{X}^n \to S_n$ has a density with respect to $p_{\theta_0}^{(n)}$ for some $\theta_0 \in \Theta$, then $T_n$ is complete.
4. (Normal samples) Let $n \ge 2$, let $\Theta = \mathbb{R} \times (0, \infty)$, and let $p_{\mu,\sigma}$ be the normal density $\varphi_{\mu,\sigma^2}$. Let $N$ be the set of all points of $\mathbb{R}^n$ whose components are all equal. Then $N$ is negligible in $\mathbb{R}^n$, and the restrictions of $p_{\mu,\sigma}^{(n)}$ to $\mathbb{R}^n - N$ form a statistical model of continuous type with sample space $\mathbb{R}^n - N$. Put $S_n = \{t \in \mathbb{R}^2 : t_1^2 < n\,t_2\}$. In this model the following two statistics take values in the indicated sets and are complete:
   $$
   \begin{aligned}
   T_n(x) &= \Bigl(\sum_{i=1}^{n} x_i,\ \sum_{i=1}^{n} x_i^2\Bigr) \\
   &\in S_n, \\
   A_n(x) &= \bigl(\overline{X}_n(x), V_n(x)\bigr) \\
   &\in \mathbb{R} \times (0, \infty).
   \end{aligned}
   $$
   Here $\overline{X}_n$ is the sample mean, $V_n = \tfrac{1}{n-1}\sum_{i=1}^{n} (x_i - \overline{X}_n)^2$, and pairs are read as elements of $\mathbb{R}^2$.
:::

## 직관

완비인지를 묻는 것은 모수를 바꾸어 가며 $g(T)$의 평균을 재는 시험입니다. 지수족에서 모수를 바꾸는 일은 $T$의 값마다 무게 $e^{\langle \eta, t \rangle}$를 다시 매기는 일입니다. 무게를 어느 방향으로든 조금씩 바꿀 수 있으면, 그 많은 평균이 모두 $0$이면서 $0$이 아닌 $g$는 숨을 곳이 없습니다.

"어느 방향으로든 조금씩"이 $\eta(\Theta)$가 열린집합을 포함한다는 조건입니다. 모수가 무한히 많아도 $\eta(\theta)$가 띄엄띄엄 놓이거나 곡선 위에만 있으면 시험하지 않는 방향이 남고, 그 방향을 이용해 평균이 늘 $0$인 함수를 만들 수 있을 때가 있습니다. 아래의 두 반례가 그런 경우입니다.

이항분포에서는 다항식의 근을 세고 포아송 분포에서는 멱급수의 계수를 견주어 완비를 보였습니다. 이 정리는 그 계산들을 한 번에 대신합니다. 연속형에서는 $T$의 밀도가 있다는 것을 먼저 확인해야 하지만, 모수 하나에서만 확인하면 됩니다. 정규표본이라면 표준정규분포에서만 따지면 됩니다.

## 증명

:::idea
$g(T)$의 기댓값이 $0$이라는 식에서 모수만의 인수를 떼어 내면, 어떤 함수에 $e^{\langle \eta, t \rangle}$을 곱한 합이나 적분이 $0$이라는 식이 됩니다. 이것이 $\eta$의 열린집합 전체에서 성립하므로 지수함수를 곱한 적분이 함수를 정한다는 정리를 씁니다.
:::

:::hint[힌트 1]
이산형에서 $f(x) = g(T(x))\,h(x)$로 두어 보세요. $\{T = t\}$ 위에서 $f$를 더하면 무엇이 되나요?
:::

:::hint[힌트 2]
연속형에서는 $\mathcal{X}$가 아니라 $S$에서 적분하세요. 모든 $q_\theta$는 하나의 함수에 $e^{\langle \eta(\theta), t \rangle}$과 상수를 곱한 것입니다.
:::

:::proof
[[exponential-integrals-determine-a-function|지수함수를 곱한 적분이 함수를 정한다]]를 "유일성 정리"라 부른다. $H$를 $\eta(\Theta)$에 포함되는 공집합이 아닌 열린집합이라 하자.

**1의 증명.** $g : S \to \mathbb{R}$가 모든 $\theta$에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta < \infty$이고 $\int_{\mathcal{X}} g(T)\,p_\theta = 0$이라 하자. $f(x) = g(T(x))\,h(x)$로 두면 $g(T)\,p_\theta = e^{-K(\eta(\theta))}\,f\,e^{\langle \eta(\theta), T \rangle}$이다. 양의 상수 $e^{K(\eta(\theta))}$을 곱하면 모든 $\eta \in H$에서 $\int_{\mathcal{X}} |f|\,e^{\langle \eta, T \rangle} < \infty$이고 $\int_{\mathcal{X}} f\,e^{\langle \eta, T \rangle} = 0$이다. 유일성 정리의 (4)의 (i)에 의해 모든 $t \in S$에서 $f$는 $\{T = t\}$ 위에서 절대합가능하고 그 합은 $0$이다.

$g(t) \ne 0$인 $t \in S$를 잡자. $\{T = t\}$ 위에서 $f = g(t)\,h$이므로 $h$도 $\{T = t\}$ 위에서 [[absolutely-summable-function|절대합가능]]하고 그 합은 $0$이다. $h$의 값은 $0$ 이상이므로 [[sum-of-nonnegative-terms-over-a-set]]의 (5)에 의해 $T(x) = t$인 모든 $x$에서 $h(x) = 0$이고, 모든 $\theta$에서 $P_\theta(T = t) = 0$이다. 곧 $P_\theta(T = t) > 0$이면 $g(t) = 0$이다. [[complete-statistic|완비 통계량]]의 (1)의 (i)에 의해 $T$는 완비이다. $T$가 [[sufficient-statistic|충분통계량]]이라는 것은 [[exponential-family|지수족]]의 (3)이다.

**2의 증명.** (i) $e(t) = \exp(\langle \eta(\theta) - \eta(\theta_0), t \rangle - K(\eta(\theta)) + K(\eta(\theta_0)))$로 두면 $e : S \to \mathbb{R}$는 연속이고 값이 양수이며, 모든 $x \in \mathcal{X}$에서 $p_\theta(x) = e(T(x))\,p_{\theta_0}(x)$이다. $q_\theta = e\,q_0$은 $0$ 이상이고 상자마다 적분가능하다. [[density-of-a-statistic|연속인 통계량의 밀도]]의 (1)의 (ii)를 $p_{\theta_0}$과 $e$에 쓰면 $\int_S e\,q_0 = \int_{\mathcal{X}} p_\theta = 1$이므로 $q_\theta$는 밀도이다.

$R$가 $S$에 포함되는 닫힌 상자라 하자. $T$가 $p_{\theta_0}$에 관한 밀도를 가지므로 $\{T \in R\}$은 사건이다. 사건인지는 밀도에 따르지 않는다. 같은 (ii)를 $\chi_R\,e$에 쓰면
$$
\begin{aligned}
P_\theta(T \in R) &= \int_{\mathcal{X}} \chi_R(T)\,e(T)\,p_{\theta_0} \\
&= \int_S \chi_R\,e\,q_0 = \int_R q_\theta
\end{aligned}
$$
이다. 마지막 등호는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)이다. 따라서 $q_\theta$는 $p_\theta$에 관한 $T$의 밀도이다.

(ii) (i)에 의해 모든 $\theta$에서 $T$의 밀도 $q_\theta$가 있으므로 완비인지를 물을 수 있다. $g : S \to \mathbb{R}$가 상자마다 적분가능하고, 모든 $\theta$에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta < \infty$이고 $\int_{\mathcal{X}} g(T)\,p_\theta = 0$이라 하자. 완비 통계량의 (1)의 (ii)에 의해 모든 $\theta$에서 $\int_S |g|\,q_\theta < \infty$이고 $\int_S g\,q_\theta = 0$이다.
$$
f(t) = g(t)\,q_0(t)\,e^{-\langle \eta(\theta_0), t \rangle}
$$
으로 정한 $f : S \to \mathbb{R}$는 상자마다 적분가능하고, $g\,q_\theta$는 $f\,e^{\langle \eta(\theta), t \rangle}$에 양의 상수를 곱한 것이다. 따라서 모든 $\eta \in H$에서 $\int_S |f|\,e^{\langle \eta, t \rangle}\,dt < \infty$이고 $\int_S f\,e^{\langle \eta, t \rangle}\,dt = 0$이다.

유일성 정리의 (4)의 (ii)를 표본공간이 $S$이고 통계량이 $S$의 항등함수인 경우에 쓰면 $\{f \ne 0\}$은 $S$의 상자마다 영집합이다. 지수함수의 값은 양수이므로 모든 $\theta$에서 $\{g\,q_\theta \ne 0\} = \{f \ne 0\}$이다. 완비 통계량의 (1)의 (iii)에 의해 모든 $\theta$에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta = 0$이고, $T$는 완비이다.

**3의 증명.** 지수족의 (2)에 의해 표본의 모형은 $(h_n, T_n, \eta)$로 표현되는 지수족이고 $\eta : \Theta \to \mathbb{R}^k$는 그대로이다. (1)과 (2)의 (ii)를 이 지수족에 쓴다.

**4의 증명.** $x$의 성분이 모두 같은 것은 정확히 $V_n(x) = 0$일 때이므로, [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)에 의해 $N$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이다. 제한한 것이 밀도라는 것은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (8)의 (i)이다. $x \in \mathbb{R}^n - N$이면
$$
\begin{aligned}
&\sum_{i=1}^{n} x_i^2 - \frac{1}{n}\Bigl(\sum_{i=1}^{n} x_i\Bigr)^2 \\
&\quad = \sum_{i=1}^{n} (x_i - \overline{X}_n(x))^2 \\
&\quad = (n - 1)V_n(x) > 0
\end{aligned}
$$
이므로 $T_n(x) \in S_n$이고 $A_n(x) \in \mathbb{R} \times (0, \infty)$이다. $S_n$은 $\mathbb{R}^2$의 열린집합이다.

먼저 $\mu = 0$, $\sigma = 1$일 때 $T_n$의 밀도가 있음을 보인다. 정규표본의 표본평균과 표본분산의 (3)에 의해 제한한 밀도에 관해 $\overline{X}_n$과 $V_n$은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립]]이다. 그 정의에 의해 $A_n = (\overline{X}_n, V_n)$은 $\mathbb{R} \times (0, \infty)$ 위의 밀도를 가진다. $\psi(a, v) = (na,\ (n - 1)v + na^2)$으로 정한 $\psi : \mathbb{R} \times (0, \infty) \to S_n$은 [[continuously-differentiable-map|연속미분가능]]한 전단사이고, 역함수는
$$
\rho(t) = \Bigl(\frac{t_1}{n},\ \frac{t_2 - t_1^2/n}{n - 1}\Bigr)
$$
이다. $\psi$의 야코비 행렬의 행렬식은 $n(n - 1)$이고 $\rho$의 것은 $1/(n(n - 1))$이므로, 두 사상의 전미분은 모든 점에서 [[invertible-linear-maps|가역]]이다. $T_n = \psi \circ A_n$이고 제한한 밀도는 연속이고 값이 양수이므로, 연속인 통계량의 밀도의 (4)와 (6)의 (i)에 의해 $T_n$은 밀도를 가진다.

지수족의 (6)의 (i)과 (2)에 의해, 제한한 모형의 밀도는 $x \in \mathbb{R}^n - N$에서 $\exp(\langle \eta, T_n(x) \rangle - nK(\eta))$이고 $\eta$의 값 전체는 열린집합 $\{\eta \in \mathbb{R}^2 : \eta_2 < 0\}$이다. 지수족의 (1)의 (ii)에 의해 이 모형은 자연통계량이 $T_n$인 지수족이므로 (2)의 (ii)에 의해 $T_n$은 완비이다.

$A_n = \rho \circ T_n$이고 제한한 모형의 모든 밀도는 연속이고 값이 양수이므로, 완비 통계량의 (4)의 (ii)에 의해 $A_n$은 완비이다.
:::

## 예시와 반례

:::example[기하분포의 표본]
$\Theta = (0, 1)$이고 $p_\theta$가 [[geometric-distribution|기하분포]] $g_\theta$이면 자연모수 $\ln(1 - \theta)$의 값 전체는 열린구간 $(-\infty, 0)$입니다([[exponential-family|지수족]]의 (5)의 (iii)). 따라서 크기 $n$인 표본에서 합 $x(1) + \cdots + x(n)$은 완비 충분통계량입니다. 합의 분포를 구하지 않고 얻은 결론입니다. $\Theta$를 $(1/3, 1/2)$로 줄여도 자연모수의 값 전체가 여전히 열린구간이므로 결론은 같습니다.
:::

:::example[지수밀도의 표본]
$\Theta = (0, \infty)$이고 $p_\lambda(x) = \lambda e^{-\lambda x}$가 $(0, \infty)$ 위의 지수밀도라 합시다. 자연통계량은 $x$, 자연모수는 $-\lambda$입니다. 크기 $n$인 표본의 합 $T_n$은 감마밀도 $\gamma_{n,\lambda}$를 가지므로([[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (7)의 (ii)) (3)에 의해 완비입니다. $n \ge 2$이면 $T_n$은 충분하기도 합니다([[sufficiency-with-densities|연속형의 충분통계량]]의 (5)). 곧 완비 충분통계량입니다.

감마밀도의 식으로 (2)의 (i)을 확인할 수도 있습니다. $\theta_0 = 1$로 두면 $K(\eta) = -\ln(-\eta)$이고 표본에서는 그 $n$배이므로
$$
\begin{aligned}
q_\lambda(t) &= \frac{t^{n-1}e^{-t}}{(n-1)!}\,e^{(1 - \lambda)t + n\ln\lambda} \\
&= \frac{\lambda^n\,t^{n-1}e^{-\lambda t}}{(n-1)!}
\end{aligned}
$$
입니다.
:::

:::counterexample[평균이 정수인 정규분포]
분산이 $1$이고 평균이 정수라는 것만 안다고 합시다. $\Theta = \mathbb{Z}$이고 $p_m = \varphi_{m,1}$이며, 자연통계량은 $T(x) = x$, 자연모수는 $m$입니다. $T$는 밀도 $p_m$을 가집니다. $g(x) = \sin(2\pi x)$로 두면 $x = m + y$로 옮겨
$$
\begin{aligned}
&\mathbb{E}_m(g(T)) \\
&\quad = \int_{\mathbb{R}} \sin(2\pi(m + y))\,\varphi(y)\,dy \\
&\quad = \int_{\mathbb{R}} \sin(2\pi y)\,\varphi(y)\,dy = 0
\end{aligned}
$$
입니다. 여기서 $\varphi = \varphi_{0,1}$입니다. [[cosine-and-sine|사인]]은 $2\pi$를 주기로 갖고, 마지막은 홀함수의 적분이기 때문입니다. $g$는 $0$이 아니고 $g$와 밀도가 연속이므로 $T$는 완비가 아닙니다. 모수는 무한히 많지만 $\eta(\Theta) = \mathbb{Z}$는 공집합이 아닌 열린집합을 포함하지 않습니다.
:::

:::counterexample[표준편차가 평균과 같은 정규분포]
$n \ge 2$라 하고 (4)의 모형에서 모수를 $\mu = \sigma = \theta > 0$인 것으로 줄여 봅시다. 자연모수는 $(1/\theta, -1/(2\theta^2))$이고 포물선 $\eta_2 = -\eta_1^2/2$ 위에만 있으므로 정리의 가정이 성립하지 않습니다. 표본평균의 분산은 $\theta^2/n$이므로 $\overline{X}_n^2$의 기댓값은 $\theta^2 + \theta^2/n$이고, $V_n$의 기댓값은 $\theta^2$입니다([[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (3)). 따라서
$$
g(A_n) = \frac{n}{n+1}\,\overline{X}_n^2 - V_n
$$
의 기댓값은 모든 $\theta$에서 $0$입니다. $x = (1, 0, \dots, 0)$에서 이 값은 $\tfrac{1}{n(n+1)} - \tfrac{1}{n} \ne 0$이고, 함수와 밀도가 연속이므로 $A_n$은 이 모형에서 완비가 아닙니다.
:::

## 확인 질문

:::check[η(Θ) 가 열린집합을 포함하지 않으면 자연통계량은 언제나 완비가 아닌가요?]
아닙니다. 조건은 충분조건일 뿐입니다. 이항분포 $b_{n,\theta}$에서 $\Theta = \{1/2, 1/3, 1/4, \dots\}$이면 자연모수의 값 전체는 공집합이 아닌 열린집합을 포함하지 않지만, 원소가 $n + 1$개 이상이므로 [[complete-statistic|완비 통계량]]의 (5)의 (i)에 의해 자연통계량은 완비입니다.
:::

:::check[(4)에서 n = 1 이면 무엇이 달라지나요?]
$T_1(x) = (x, x^2)$의 값은 모두 포물선 위에 있고, $T_1$은 밀도를 가질 수 없습니다. $q$가 밀도라 하고 닫힌 상자 $R$를 잘게 나누어 봅시다. 포물선과 만나지 않는 작은 상자 위에서 $q$의 적분은 $0$이고, 만나는 작은 상자들의 부피의 합은 얼마든지 작게 할 수 있습니다. $q$는 $R$에서 유계이므로 $\int_R q = 0$입니다. 모든 $R$에서 그렇다면 $q$의 적분은 $1$이 아닙니다. 그래서 $n = 1$에서는 연속형의 완비를 정의대로 물을 수조차 없습니다.
:::
