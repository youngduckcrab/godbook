---
title: 지수족
title_en: Exponential Families
aliases: [지수분포족, 지수형 분포족, 자연모수, 자연통계량, 자연모수 집합, 정규화 함수, 자연 꼴의 지수족, exponential family, natural parameter, log-partition function]
kind: definition
field: statistics
msc: ["62B05", "62E10"]
level: undergrad
summary: 확률이 h(x) exp(⟨η(θ), T(x)⟩ − K(η(θ))) 꼴로 쓰이는 통계모형을 지수족이라 한다. 모수와 표본은 내적 한 자리에서만 만난다. 표본의 모형도 지수족이고 T 의 합이 T 의 자리를 맡는다. 한 모수일 때 기댓값은 모수에 대해 무한 번 미분가능하고, K 의 미분이 T 의 평균과 분산이다. 이항, 포아송, 기하, 정규, 감마 분포가 지수족이다.
requires: [statistical-model, factorization-theorem, sufficient-statistic, sufficiency-with-densities, exponential-integrals-determine-a-function, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, decreasing-limits-of-integrals, null-set-in-rn, expectation, variance, covariance-and-correlation, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, extended-nonnegative-reals, binomial-distribution, binomial-coefficient, poisson-distribution, geometric-distribution, factorial-from-zero, normal-distribution, gamma-and-beta-densities, gamma-function, exponential-function, laws-of-exponential-function, natural-logarithm, laws-of-logarithm, real-power, power-of-a-real-number, finite-product-of-reals, finite-sum-of-reals, standard-inner-product, euclidean-metric-on-rn, continuity-of-maps-into-rn, interval, derivative, derivative-rules, chain-rule, higher-derivative, derivative-and-monotonicity, mathematical-induction, square-root-exists]
sources:
  - ref: guney-theory-of-statistics
    loc: "9.1절 Definitions, Definition 9.4 (p.70); 9.2절 Theorem 9.7 (p.71); 9.3절 Example 9.13 (p.73)"
    checked: original
    note: "Definition 9.4 는 h(x)c(θ) 에 지수함수를 곱한 꼴로 k모수 지수족을 정하고, 새 모수로 고쳐 쓴 꼴을 natural (canonical) form, 그 함수 A 를 log-partition function 이라 한다. 이 항목은 A 를 K 로 쓴다. (3)과 (2)의 합이 충분통계량이라는 부분은 Theorem 9.7 의 앞 문장이다. Example 9.13 의 표는 이항, 포아송, 지수, 정규, 감마, 베타 분포의 자연모수와 통계량을 적는다. 표에는 h 의 칸이 없다. 감마 분포에서 표는 자연모수의 첫 성분을 α − 1 로 쓰고, 이 항목은 h(x) = 1/x 로 두어 첫 성분을 a 로 쓴다. 두 꼴은 같은 밀도를 준다. 그 자리에는 받침이 모수에 따라 달라지는 분포가 지수족이 아니라는 말도 있고 구간 (0, θ) 위의 균등분포를 예로 든다. 반례 '받침이 모수에 따라 달라지는 균등분포' 와 같은 대상이다."
  - ref: guney-theory-of-statistics
    loc: "11.2절 Theorem 11.8 (p.84)"
    checked: original
    note: "자연 꼴의 지수족에서 최대우도추정량이 있으면 하나뿐이라는 정리이고, 그 증명은 적분 안에서 미분해 A 의 도함수가 통계량의 기댓값, 이계도함수가 공분산임을 쓴다. (4)의 (i)는 한 모수에서 이 사실을 진술로 올린 것이다. 이 항목은 적분 안에서 미분해도 되는 까닭을 앞 항목의 나머지의 어림으로 보이고, 일반의 함수 W 의 기댓값까지 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모형의 합 $\int_{\mathcal{X}} f$, 통계량, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, 식별가능, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이다. $\operatorname{Cov}_\theta$는 이산형에서 [[covariance-and-correlation|공분산과 상관계수]], 연속형에서 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 상자마다 적분가능과, 실수의 열린집합을 $\mathbb{R}^1$의 열린집합으로 읽는 약속은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $\ln$은 [[natural-logarithm]], $e^u$와 양수의 실수 거듭제곱은 [[real-power]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]]이다. $k$와 $n$은 자연수이다.

**자연모수 집합과 정규화 함수.** $\mathcal{X}$는 통계모형의 표본공간이고, $h : \mathcal{X} \to \mathbb{R}$는 값이 $0$ 이상인 함수, $T : \mathcal{X} \to \mathbb{R}^k$는 함수라 하자. 연속형에서는 $h$가 상자마다 적분가능하고 $T$가 연속이라고 둔다. $\eta \in \mathbb{R}^k$에 대하여
$$
\begin{gathered}
Z(\eta) = \int_{\mathcal{X}} h\,e^{\langle \eta, T \rangle} \in [0, \infty], \\
\mathcal{N}(h, T) = \{\eta \in \mathbb{R}^k : 0 < Z(\eta) < \infty\}
\end{gathered}
$$
로 둔다. $\mathcal{N}(h, T)$를 $(h, T)$의 **자연모수 집합**(natural parameter set)이라 하고, $\eta \in \mathcal{N}(h, T)$에서 $K(\eta) = \ln Z(\eta)$로 정한 $K : \mathcal{N}(h, T) \to \mathbb{R}$를 **정규화 함수**(log-partition function)라 한다.

**지수족.** 표본공간이 $\mathcal{X}$인 통계모형 $(p_\theta)$에 대하여, 이런 $h$, $T$와 함수 $\eta : \Theta \to \mathcal{N}(h, T)$가 있어 모든 $\theta \in \Theta$와 $x \in \mathcal{X}$에서
$$
\begin{aligned}
p_\theta(x) &= h(x)\exp\bigl(\langle \eta(\theta), T(x) \rangle \\
&\qquad\qquad - K(\eta(\theta))\bigr)
\end{aligned}
$$
일 때 $(p_\theta)$를 $k$모수 **지수족**(exponential family)이라 한다. 이때 $(h, T, \eta)$를 그 **지수족 표현**, $T$를 **자연통계량**, $\eta(\theta)$를 **자연모수**(natural parameter)라 한다. $\Theta \subseteq \mathcal{N}(h, T)$이고 $\eta(\theta) = \theta$이면 **자연 꼴**(natural form)이라 하고, 모수를 $\eta$로, 확률을 $p_\eta$, $P_\eta$로 쓴다. $k = 1$이면 $\mathbb{R}^1$ 대신 $\mathbb{R}$를 써서 $\eta$와 $T(x)$를 실수로, $\langle \eta, T(x) \rangle$를 곱 $\eta\,T(x)$로 읽는다. 표현은 하나로 정해지지 않는다.

다음이 성립한다. $h$, $T$, $Z$, $K$는 위와 같다.

1. (정규화 함수는 저절로 정해진다)
   - (i) $\Theta$가 공집합이 아닌 집합이고 $\eta : \Theta \to \mathcal{N}(h, T)$이면, 위의 식으로 정한 $(p_\theta)$는 통계모형이고 따라서 지수족이다.
   - (ii) $(p_\theta)$가 통계모형이고, 함수 $\eta : \Theta \to \mathbb{R}^k$와 $B : \Theta \to \mathbb{R}$가 있어 모든 $\theta$와 $x$에서 $p_\theta(x) = h(x)\,e^{\langle \eta(\theta), T(x) \rangle - B(\theta)}$이면, 모든 $\theta$에서 $\eta(\theta) \in \mathcal{N}(h, T)$이고 $B(\theta) = K(\eta(\theta))$이다. 따라서 $(p_\theta)$는 지수족이다.
   - (iii) $\eta, \eta' \in \mathcal{N}(h, T)$이고 $0 \le \lambda \le 1$이면 $(1 - \lambda)\eta + \lambda\eta' \in \mathcal{N}(h, T)$이다.
   - (iv) $(p_\theta)$가 지수족이면 모든 $\theta$에서 $\{p_\theta > 0\} = \{h > 0\}$이다. 또 사건 $A$에 대하여, 어떤 $\theta$에서 $P_\theta(A) = 0$이면 모든 $\theta$에서 $P_\theta(A) = 0$이다.
2. (표본) $(p_\theta)$가 $(h, T, \eta)$로 표현되는 지수족이면 크기 $n$인 표본의 모형 $(p_\theta^{(n)})$은 $(h_n, T_n, \eta)$로 표현되는 지수족이다. 여기서 $x \in \mathcal{X}^n$에 대하여
   $$
   \begin{aligned}
   h_n(x) &= h(x(1)) \cdots h(x(n)), \\
   T_n(x) &= \sum_{i=1}^{n} T(x(i))
   \end{aligned}
   $$
   이다. $\mathcal{N}(h, T) \subseteq \mathcal{N}(h_n, T_n)$이고, $\mathcal{N}(h, T)$ 위에서 $(h_n, T_n)$의 정규화 함수는 $nK$이다.
3. (충분통계량) 이산형 지수족에서 자연통계량 $T$는 충분통계량이다. 연속형 지수족에서는 다음이 성립한다. $l$이 자연수이고 $\mathcal{X}$가 $\mathbb{R}^{k+l}$의 열린집합이며, $V_1 = T(\mathcal{X})$가 열린집합이고 $T : \mathcal{X} \to V_1$의 보충 좌표 $Y$가 있다고 하자. $h$와 $Y$로 정한 $c : V_1 \to \mathbb{R}$가 [[sufficiency-with-densities|연속형의 충분통계량]]의 (2)의 가정을 만족하면 $T$는 충분하고, 모든 $\theta$에서
   $$
   \begin{aligned}
   q_\theta(t) = c(t)\exp\bigl(&\langle \eta(\theta), t \rangle \\
   &- K(\eta(\theta))\bigr)
   \end{aligned}
   $$
   로 정한 $q_\theta : V_1 \to \mathbb{R}$는 $p_\theta$에 관한 $T$의 밀도이다. (2)에 의해 두 문장을 표본의 모형과 $T_n$에도 쓸 수 있다. 특히 이산형에서 $T_n$은 표본의 모형의 충분통계량이다.
4. (한 모수의 미분) $k = 1$이고 $J \subseteq \mathcal{N}(h, T)$가 유계이거나 유계가 아닌 열린구간이며, $(p_\eta)$가 모수 집합이 $J$인 자연 꼴의 지수족이라 하자. $W : \mathcal{X} \to \mathbb{R}$라 하고, 연속형에서는 $W$가 상자마다 적분가능하다고 하자.
   - (i) 모든 $\eta \in J$와 $0$ 이상인 모든 정수 $j$에서 $\mathbb{E}_\eta(|T|^j) < \infty$이다. $K$는 $J$에서 무한 번 미분가능하고
     $$
     \begin{aligned}
     K'(\eta) &= \mathbb{E}_\eta(T), \\
     K''(\eta) &= \operatorname{Var}_\eta(T)
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $\eta \in J$에서 $\mathbb{E}_\eta(|W|) < \infty$이면, 모든 $\eta \in J$에서 $\mathbb{E}_\eta(|W|\,|T|) < \infty$이고 $m(\eta) = \mathbb{E}_\eta(W)$로 정한 $m : J \to \mathbb{R}$는 무한 번 미분가능하며
     $$
     \begin{aligned}
     &m'(\eta) \\
     &\quad = \mathbb{E}_\eta\bigl(W\,(T - K'(\eta))\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) 모든 $\eta \in J$에서 $W$의 분산이 있으면 (ii)의 가정이 성립하고 $m'(\eta) = \operatorname{Cov}_\eta(W, T)$이다.
   - (iv) 어떤 $\eta \in J$에서 $\operatorname{Var}_\eta(T) = 0$이면 모든 $\eta, \eta' \in J$에서 $P_\eta = P_{\eta'}$이다. 그렇지 않으면 모든 $\eta \in J$에서 $K''(\eta) > 0$이고, $K'$은 순증가이며, $(p_\eta)$는 식별가능하다.
5. (이산형의 예) 다음은 한 모수 지수족이다. $\eta$는 자연모수이고, 그 값 전체의 집합은 끝에 적은 열린구간이다.
   - (i) (이항) $\mathcal{X} = \{0, 1, \dots, n\}$, $\Theta = (0, 1)$이고 $p_\theta$가 이항분포 $b_{n,\theta}$이면 $h(x) = C(n, x)$, $T(x) = x$, $\eta = \ln\bigl(\theta/(1 - \theta)\bigr)$, $K(\eta) = n\ln(1 + e^\eta)$이고 $\eta$의 값 전체는 $\mathbb{R}$이다.
   - (ii) (포아송) $\mathcal{X} = \mathbb{Z}_{\ge 0}$, $\Theta = (0, \infty)$이고 $p_\lambda$가 포아송 분포 $\psi_\lambda$이면 $h(x) = 1/x!$, $T(x) = x$, $\eta = \ln \lambda$, $K(\eta) = e^\eta$이고 $\eta$의 값 전체는 $\mathbb{R}$이다.
   - (iii) (기하) $\mathcal{X} = \mathbb{N}$, $\Theta = (0, 1)$이고 $p_\theta$가 기하분포 $g_\theta$이면 $h(x) = 1$, $T(x) = x$, $\eta = \ln(1 - \theta)$, $K(\eta) = \eta - \ln(1 - e^\eta)$이고 $\eta$의 값 전체는 $(-\infty, 0)$이다.
6. (연속형의 예) 다음 식은 밀도를 정하고, 그 통계모형은 지수족이다. $\eta$의 값 전체의 집합은 적은 대로이고 $\mathbb{R}^k$의 열린집합이다.
   - (i) (정규) $\mathcal{X} = \mathbb{R}$이고 모수는 $\mu \in \mathbb{R}$, $\sigma > 0$인 $(\mu, \sigma)$이며 $p_{\mu,\sigma}$가 [[normal-distribution|정규밀도]] $\varphi_{\mu,\sigma^2}$, 곧
     $$
     \begin{aligned}
     &p_{\mu,\sigma}(x) \\
     &\ = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x - \mu)^2/(2\sigma^2)}
     \end{aligned}
     $$
     이면 $k = 2$, $h(x) = 1$, $T(x) = (x, x^2)$, $\eta = \bigl(\mu/\sigma^2, -1/(2\sigma^2)\bigr)$이고
     $$
     \begin{aligned}
     K(\eta) &= -\frac{\eta_1^2}{4\eta_2} \\
     &\quad + \frac{1}{2}\ln\Bigl(\frac{\pi}{-\eta_2}\Bigr)
     \end{aligned}
     $$
     이다. $\eta$의 값 전체는 $\{\eta \in \mathbb{R}^2 : \eta_2 < 0\}$이다.
   - (ii) (퍼진 정도를 아는 정규) (i)에서 $\sigma > 0$를 하나로 정해 두고 모수를 $\mu \in \mathbb{R}$로 하면 $k = 1$, $h(x) = p_{0,\sigma}(x)$, $T(x) = x$, $\eta = \mu/\sigma^2$, $K(\eta) = \sigma^2\eta^2/2$이다. $\eta$의 값 전체는 $\mathbb{R}$이다.
   - (iii) (감마) $\mathcal{X} = (0, \infty)$이고 모수는 $a > 0$, $\lambda > 0$인 $(a, \lambda)$이며 $p_{a,\lambda}$가 [[gamma-and-beta-densities|감마밀도]]
     $$
     \gamma_{a,\lambda}(x) = \frac{\lambda^a}{\Gamma(a)}\,x^{a-1}\,e^{-\lambda x}
     $$
     이면($\Gamma$는 [[gamma-function|감마함수]]) $k = 2$, $h(x) = 1/x$, $T(x) = (\ln x, x)$, $\eta = (a, -\lambda)$, $K(\eta) = \ln \Gamma(\eta_1) - \eta_1\ln(-\eta_2)$이다. $\eta$의 값 전체는 $\{\eta \in \mathbb{R}^2 : \eta_1 > 0,\ \eta_2 < 0\}$이다.
:::

:::english
Statistical models, the discrete and continuous types, the sum over the model $\int_{\mathcal{X}} f$, statistics, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, identifiability and the model of a sample are those of the entry on statistical models. $\operatorname{Cov}_\theta$ is that of the entry on covariance in the discrete type and that of the entry on densities in the continuous type. Integrability on every box, the convention of reading open subsets of $\mathbb{R}$ as open subsets of $\mathbb{R}^1$, $\ln$, $e^u$, real powers of positive numbers, and the standard inner product $\langle \cdot, \cdot \rangle$ are those of the corresponding entries. The numbers $k$ and $n$ are natural numbers.

**Natural parameter set and log-partition function.** Let $\mathcal{X}$ be the sample space of a statistical model, $h : \mathcal{X} \to \mathbb{R}$ a function with nonnegative values, and $T : \mathcal{X} \to \mathbb{R}^k$ a function. In the continuous type $h$ is assumed integrable on every box and $T$ continuous. For $\eta \in \mathbb{R}^k$ put
$$
\begin{gathered}
Z(\eta) = \int_{\mathcal{X}} h\,e^{\langle \eta, T \rangle} \in [0, \infty], \\
\mathcal{N}(h, T) = \{\eta \in \mathbb{R}^k : 0 < Z(\eta) < \infty\}.
\end{gathered}
$$
The set $\mathcal{N}(h, T)$ is called the **natural parameter set** of $(h, T)$, and the function $K : \mathcal{N}(h, T) \to \mathbb{R}$ given by $K(\eta) = \ln Z(\eta)$ is called the **log-partition function**.

**Exponential family.** A statistical model $(p_\theta)$ with sample space $\mathcal{X}$ is a $k$-parameter **exponential family** if there are such $h$, $T$ and a function $\eta : \Theta \to \mathcal{N}(h, T)$ with
$$
\begin{aligned}
p_\theta(x) &= h(x)\exp\bigl(\langle \eta(\theta), T(x) \rangle \\
&\qquad\qquad - K(\eta(\theta))\bigr)
\end{aligned}
$$
for all $\theta \in \Theta$ and $x \in \mathcal{X}$. Then $(h, T, \eta)$ is a **representation** of the exponential family, $T$ is the **natural statistic**, and $\eta(\theta)$ is the **natural parameter**. If $\Theta \subseteq \mathcal{N}(h, T)$ and $\eta(\theta) = \theta$, the family is in **natural form**, and we write $\eta$ for the parameter and $p_\eta$, $P_\eta$ for the probabilities. If $k = 1$, we use $\mathbb{R}$ in place of $\mathbb{R}^1$, regard $\eta$ and $T(x)$ as real numbers, and read $\langle \eta, T(x) \rangle$ as the product $\eta\,T(x)$. A representation is not unique.

The following hold, with $h$, $T$, $Z$, $K$ as above.

1. (The log-partition function is forced)
   - (i) If $\Theta$ is a nonempty set and $\eta : \Theta \to \mathcal{N}(h, T)$, then $(p_\theta)$ given by the formula above is a statistical model, and hence an exponential family.
   - (ii) Let $(p_\theta)$ be a statistical model and suppose functions $\eta : \Theta \to \mathbb{R}^k$ and $B : \Theta \to \mathbb{R}$ satisfy $p_\theta(x) = h(x)\,e^{\langle \eta(\theta), T(x) \rangle - B(\theta)}$ for all $\theta$ and $x$. Then $\eta(\theta) \in \mathcal{N}(h, T)$ and $B(\theta) = K(\eta(\theta))$ for every $\theta$. Hence $(p_\theta)$ is an exponential family.
   - (iii) If $\eta, \eta' \in \mathcal{N}(h, T)$ and $0 \le \lambda \le 1$, then $(1 - \lambda)\eta + \lambda\eta' \in \mathcal{N}(h, T)$.
   - (iv) If $(p_\theta)$ is an exponential family, then $\{p_\theta > 0\} = \{h > 0\}$ for every $\theta$. Moreover, if $A$ is an event with $P_\theta(A) = 0$ for some $\theta$, then $P_\theta(A) = 0$ for every $\theta$.
2. (Samples) If $(p_\theta)$ is an exponential family represented by $(h, T, \eta)$, then the model $(p_\theta^{(n)})$ of a sample of size $n$ is an exponential family represented by $(h_n, T_n, \eta)$, where for $x \in \mathcal{X}^n$
   $$
   \begin{aligned}
   h_n(x) &= h(x(1)) \cdots h(x(n)), \\
   T_n(x) &= \sum_{i=1}^{n} T(x(i)).
   \end{aligned}
   $$
   We have $\mathcal{N}(h, T) \subseteq \mathcal{N}(h_n, T_n)$, and on $\mathcal{N}(h, T)$ the log-partition function of $(h_n, T_n)$ is $nK$.
3. (Sufficiency) In an exponential family of discrete type the natural statistic $T$ is a sufficient statistic. In an exponential family of continuous type the following holds. Let $l$ be a natural number, let $\mathcal{X}$ be an open subset of $\mathbb{R}^{k+l}$, and suppose that $V_1 = T(\mathcal{X})$ is open and that $T : \mathcal{X} \to V_1$ has complementary coordinates $Y$. If the function $c : V_1 \to \mathbb{R}$ determined by $h$ and $Y$ satisfies the assumptions of (2) of the entry on sufficiency with densities, then $T$ is sufficient, and for every $\theta$ the function $q_\theta : V_1 \to \mathbb{R}$ given by
   $$
   \begin{aligned}
   q_\theta(t) = c(t)\exp\bigl(&\langle \eta(\theta), t \rangle \\
   &- K(\eta(\theta))\bigr)
   \end{aligned}
   $$
   is a density of $T$ with respect to $p_\theta$. By (2), both statements apply to the model of a sample and $T_n$. In particular, in the discrete type $T_n$ is a sufficient statistic for the model of a sample.
4. (Differentiation with one parameter) Let $k = 1$, let $J \subseteq \mathcal{N}(h, T)$ be a bounded or unbounded open interval, and let $(p_\eta)$ be the exponential family in natural form with parameter space $J$. Let $W : \mathcal{X} \to \mathbb{R}$, integrable on every box in the continuous type.
   - (i) $\mathbb{E}_\eta(|T|^j) < \infty$ for every $\eta \in J$ and every integer $j \ge 0$. The function $K$ is infinitely differentiable on $J$, and
     $$
     \begin{aligned}
     K'(\eta) &= \mathbb{E}_\eta(T), \\
     K''(\eta) &= \operatorname{Var}_\eta(T).
     \end{aligned}
     $$
   - (ii) If $\mathbb{E}_\eta(|W|) < \infty$ for every $\eta \in J$, then $\mathbb{E}_\eta(|W|\,|T|) < \infty$ for every $\eta \in J$, the function $m : J \to \mathbb{R}$ given by $m(\eta) = \mathbb{E}_\eta(W)$ is infinitely differentiable, and
     $$
     \begin{aligned}
     &m'(\eta) \\
     &\quad = \mathbb{E}_\eta\bigl(W\,(T - K'(\eta))\bigr).
     \end{aligned}
     $$
   - (iii) If $W$ has a variance for every $\eta \in J$, then the assumption of (ii) holds and $m'(\eta) = \operatorname{Cov}_\eta(W, T)$.
   - (iv) If $\operatorname{Var}_\eta(T) = 0$ for some $\eta \in J$, then $P_\eta = P_{\eta'}$ for all $\eta, \eta' \in J$. Otherwise $K''(\eta) > 0$ for every $\eta \in J$, $K'$ is strictly increasing, and $(p_\eta)$ is identifiable.
5. (Examples of discrete type) The following are one-parameter exponential families. Here $\eta$ is the natural parameter, and the set of all its values is the open interval stated last.
   - (i) (Binomial) If $\mathcal{X} = \{0, 1, \dots, n\}$, $\Theta = (0, 1)$ and $p_\theta$ is the binomial distribution $b_{n,\theta}$, then $h(x) = C(n, x)$, $T(x) = x$, $\eta = \ln\bigl(\theta/(1 - \theta)\bigr)$, $K(\eta) = n\ln(1 + e^\eta)$, and the set of values of $\eta$ is $\mathbb{R}$.
   - (ii) (Poisson) If $\mathcal{X} = \mathbb{Z}_{\ge 0}$, $\Theta = (0, \infty)$ and $p_\lambda$ is the Poisson distribution $\psi_\lambda$, then $h(x) = 1/x!$, $T(x) = x$, $\eta = \ln \lambda$, $K(\eta) = e^\eta$, and the set of values of $\eta$ is $\mathbb{R}$.
   - (iii) (Geometric) If $\mathcal{X} = \mathbb{N}$, $\Theta = (0, 1)$ and $p_\theta$ is the geometric distribution $g_\theta$, then $h(x) = 1$, $T(x) = x$, $\eta = \ln(1 - \theta)$, $K(\eta) = \eta - \ln(1 - e^\eta)$, and the set of values of $\eta$ is $(-\infty, 0)$.
6. (Examples of continuous type) The following formulas define densities, and the resulting statistical models are exponential families. The set of all values of $\eta$ is as stated and is an open subset of $\mathbb{R}^k$.
   - (i) (Normal) If $\mathcal{X} = \mathbb{R}$, the parameters are the pairs $(\mu, \sigma)$ with $\mu \in \mathbb{R}$, $\sigma > 0$, and $p_{\mu,\sigma}$ is the normal density $\varphi_{\mu,\sigma^2}$, that is,
     $$
     \begin{aligned}
     &p_{\mu,\sigma}(x) \\
     &\ = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-(x - \mu)^2/(2\sigma^2)},
     \end{aligned}
     $$
     then $k = 2$, $h(x) = 1$, $T(x) = (x, x^2)$, $\eta = \bigl(\mu/\sigma^2, -1/(2\sigma^2)\bigr)$ and
     $$
     \begin{aligned}
     K(\eta) &= -\frac{\eta_1^2}{4\eta_2} \\
     &\quad + \frac{1}{2}\ln\Bigl(\frac{\pi}{-\eta_2}\Bigr).
     \end{aligned}
     $$
     The set of values of $\eta$ is $\{\eta \in \mathbb{R}^2 : \eta_2 < 0\}$.
   - (ii) (Normal with known spread) If in (i) a single $\sigma > 0$ is fixed and the parameter is $\mu \in \mathbb{R}$, then $k = 1$, $h(x) = p_{0,\sigma}(x)$, $T(x) = x$, $\eta = \mu/\sigma^2$, $K(\eta) = \sigma^2\eta^2/2$. The set of values of $\eta$ is $\mathbb{R}$.
   - (iii) (Gamma) If $\mathcal{X} = (0, \infty)$, the parameters are the pairs $(a, \lambda)$ with $a > 0$, $\lambda > 0$, and $p_{a,\lambda}$ is the gamma density
     $$
     \gamma_{a,\lambda}(x) = \frac{\lambda^a}{\Gamma(a)}\,x^{a-1}\,e^{-\lambda x}
     $$
     (where $\Gamma$ is the gamma function), then $k = 2$, $h(x) = 1/x$, $T(x) = (\ln x, x)$, $\eta = (a, -\lambda)$, $K(\eta) = \ln \Gamma(\eta_1) - \eta_1\ln(-\eta_2)$. The set of values of $\eta$ is $\{\eta \in \mathbb{R}^2 : \eta_1 > 0,\ \eta_2 < 0\}$.
:::

## 직관

확률의 식에서 모수와 표본이 어떻게 얽히는지 보세요. 지수족에서는 둘이 내적 $\langle \eta(\theta), T(x) \rangle$ 한 자리에서만 만납니다. $h$는 표본만의 몫이고 $K$는 모수만의 몫입니다. 표본을 여러 번 뽑으면 확률을 곱하므로 지수가 더해지고, 모수와 만나는 것은 $T$의 합뿐입니다. 자료가 아무리 많아도 $k$개의 수만 남기면 되는 까닭입니다.

$K$는 전체 확률을 $1$로 맞추려고 넣은 수의 로그이지만 그 이상의 일을 합니다. 모수를 조금 옮기면 $e^{\eta T}$가 $T$가 큰 점을 더 무겁게 만들고, 맞추는 수가 얼마나 빨리 커지는지는 $T$가 평균으로 얼마나 큰지에 달려 있습니다. 그래서 $K' = \mathbb{E}_\eta(T)$이고, 한 번 더 미분하면 $T$가 퍼진 정도, 곧 분산이 나옵니다. $W$의 기댓값을 미분한 것은 $W$가 $T$와 함께 커지는 정도입니다.

기하분포처럼 $h = 1$인 것도 있고 포아송 분포처럼 $h$가 있어야 하는 것도 있습니다. $h$를 두는 까닭은 모수와 상관없는 인수를 지수에 억지로 넣지 않기 위해서입니다. 같은 모형을 여러 $h$, $T$, $\eta$로 쓸 수 있습니다. 이를테면 $T$를 $2T$로, $\eta$를 $\eta/2$로 함께 바꾸어도 확률은 그대로입니다.

## 성질의 증명

:::proof
[[statistical-model|통계모형과 통계량]]의 (2)를 (O2)로 쓴다. 연속형에서 $T$의 연속함수는 상자마다 적분가능하고 상자마다 적분가능한 함수의 합과 곱도 그러하므로([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (ii), (iv)), 아래에서 적분하는 함수는 모두 상자마다 적분가능하다.

**$0$이 되는 곳.** 먼저 다음을 보인다. (가) 연속형에서 $u : \mathcal{X} \to \mathbb{R}$가 상자마다 적분가능하고 $0$ 이상일 때, $\int_{\mathcal{X}} u = 0$인 것은 정확히 $\{u \ne 0\}$이 $\mathcal{X}$의 [[decreasing-limits-of-integrals|상자마다 영집합]]일 때이다. $\int_{\mathcal{X}} u = 0$이면 (O2)의 (iv)에 의해 $\{u \ne 0\}$은 $u$가 불연속인 점의 집합에 포함되고, 이것은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 상자마다 영집합이다. 상자마다 영집합의 부분집합도 그렇다([[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)). 거꾸로는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)를 $u$와 $0$에 쓴다. 이산형에서는 $\int_{\mathcal{X}} u = 0$인 것이 정확히 $u$의 값이 모두 $0$일 때이다([[sum-of-nonnegative-terms-over-a-set]]의 (5)).

(나) $v : \mathcal{X} \to \mathbb{R}$가 $0$ 이상이고 연속형에서 상자마다 적분가능하다고 하자. $\eta, \eta' \in \mathbb{R}^k$이면, $\int_{\mathcal{X}} v\,h\,e^{\langle \eta, T \rangle} = 0$인 것과 $\int_{\mathcal{X}} v\,h\,e^{\langle \eta', T \rangle} = 0$인 것은 같은 말이다. 지수함수의 값은 양수이므로 두 함수가 $0$이 아닌 점의 집합은 모두 $\{vh \ne 0\}$이기 때문이다. 특히 $v = 1$로 두면, $Z(\eta) = 0$인 $\eta$가 하나라도 있으면 모든 $\eta$에서 $Z(\eta) = 0$이다.

**1의 증명.** (i) $\eta(\theta) \in \mathcal{N}(h, T)$이므로 $p_\theta = h\,e^{\langle \eta(\theta), T \rangle}/Z(\eta(\theta))$이고, 이것은 $0$ 이상이며 $\int_{\mathcal{X}} p_\theta = 1$이다. 따라서 이산형에서 $(\mathcal{X}, p_\theta)$는 이산 확률공간이고 연속형에서 $p_\theta$는 밀도이다.

(ii) $p_\theta\,e^{B(\theta)} = h\,e^{\langle \eta(\theta), T \rangle}$의 모형의 합을 구하면 $e^{B(\theta)} = Z(\eta(\theta))$이다. 왼쪽은 양의 실수이므로 $\eta(\theta) \in \mathcal{N}(h, T)$이고 $B(\theta) = \ln Z(\eta(\theta)) = K(\eta(\theta))$이다.

(iii) $\zeta = (1 - \lambda)\eta + \lambda\eta'$으로 두자. 실수 $\langle \zeta, T(x) \rangle = (1 - \lambda)\langle \eta, T(x) \rangle + \lambda\langle \eta', T(x) \rangle$는 $\langle \eta, T(x) \rangle$과 $\langle \eta', T(x) \rangle$ 가운데 크거나 같은 쪽 이하이다. 따라서 $e^{\langle \zeta, T \rangle} \le e^{\langle \eta, T \rangle} + e^{\langle \eta', T \rangle}$이고 $Z(\zeta) \le Z(\eta) + Z(\eta') < \infty$이다. $Z(\eta) > 0$이므로 (나)에 의해 $Z(\zeta) > 0$이다.

(iv) 지수함수의 값은 양수이므로 첫 문장이 성립한다. $A$가 사건이면 $\chi_A$는 연속형에서 상자마다 적분가능하고 $P_\theta(A) = e^{-K(\eta(\theta))} \int_{\mathcal{X}} \chi_A\,h\,e^{\langle \eta(\theta), T \rangle}$이다. (나)를 $v = \chi_A$에 쓴다.

**2의 증명.** $\theta \in \Theta$, $x \in \mathcal{X}^n$이면
$$
\begin{aligned}
p_\theta^{(n)}(x) &= \prod_{i=1}^{n} p_\theta(x(i)) \\
&= h_n(x)\exp\bigl(\langle \eta(\theta), T_n(x) \rangle \\
&\qquad\qquad - nK(\eta(\theta))\bigr)
\end{aligned}
$$
이다. 연속형에서 $x$를 $x(i)$로 보내는 함수는 연속이므로 $T_n$은 연속이다([[continuity-of-maps-into-rn]]의 (1), (3)). $\eta \in \mathcal{N}(h, T)$를 하나 잡고, 원소가 하나인 모수 집합 $\{\eta\}$의 자연 꼴의 지수족에 위의 식을 쓰면
$$
\begin{aligned}
h_n(x) &= p_\eta^{(n)}(x) \\
&\quad \cdot \exp\bigl(nK(\eta) - \langle \eta, T_n(x) \rangle\bigr)
\end{aligned}
$$
이다. $p_\eta^{(n)}$은 [[statistical-model|통계모형과 통계량]]의 (5)에 의해 연속형에서 밀도이므로, 연속함수를 곱한 $h_n$은 상자마다 적분가능하다. 같은 (5)에 의해 $p_\eta^{(n)}$의 모형의 합은 $1$이고, (1)의 (ii)를 이 모형에 쓰면 $\eta \in \mathcal{N}(h_n, T_n)$이고 $(h_n, T_n)$의 정규화 함수의 $\eta$에서의 값은 $nK(\eta)$이다. 이것과 첫 식에서 (2)의 모든 주장이 나온다.

**3의 증명.** $t \in \mathbb{R}^k$에서 $g(\theta, t) = \exp(\langle \eta(\theta), t \rangle - K(\eta(\theta)))$로 두면 $p_\theta(x) = g(\theta, T(x))\,h(x)$이다. 이산형에서는 [[factorization-theorem|인수분해 정리]]의 (1)에 의해 $T$가 충분통계량이다. 연속형에서는 $\theta$를 정할 때마다 $g(\theta, t)$가 $t$의 연속함수이므로 $V_1$에서 상자마다 적분가능하고, $h$는 가정에 의해 $\mathcal{X}$에서 상자마다 적분가능하다. 따라서 [[sufficiency-with-densities|연속형의 충분통계량]]의 (2)를 쓸 수 있고, 그 결론이 $T$가 충분하다는 것과 $g(\theta, t)\,c(t)$가 $T$의 밀도라는 것이다. 표본의 모형에서는 (2)의 지수족에 이것을 쓴다.

**4의 증명.** 모든 $\eta \in J$에서 $\mathbb{E}_\eta(|W|) < \infty$인 $W$(연속형에서는 상자마다 적분가능한 것)를 $J$에서 **알맞다**고 하고 $m_W(\eta) = \mathbb{E}_\eta(W)$로 쓰자. 이 말은 이 증명에서만 쓴다. $W$가 알맞으면
$$
\begin{aligned}
\int_{\mathcal{X}} |hW|\,e^{\eta T} &= Z(\eta)\,\mathbb{E}_\eta(|W|) \\
&< \infty
\end{aligned}
$$
이므로 [[exponential-integrals-determine-a-function|지수함수를 곱한 적분이 함수를 정한다]]의 (2)를 $w = hW$, $S = T$에 쓸 수 있다. 그 결과로 $0$ 이상인 모든 정수 $j$에서 $WT^j$도 알맞고, $G_W(\eta) = \int_{\mathcal{X}} hW\,e^{\eta T} = Z(\eta)\,m_W(\eta)$는 미분가능하며 $G_W'(\eta) = Z(\eta)\,m_{WT}(\eta)$이다.

상수 $1$은 알맞으므로 모든 $T^j$가 알맞고, $Z = G_1$은 미분가능하며 $Z' = Z\,m_T$이다. [[chain-rule]]의 (2)와 [[natural-logarithm]]의 (2)에 의해 $K = \ln Z$는 미분가능하고 $K' = Z'/Z = m_T$이다. 알맞은 $W$에서는 $m_W = G_W/Z$이므로 [[derivative-rules|미분 규칙]]의 (5), (6)에 의해
$$
\begin{aligned}
m_W' &= \frac{G_W'\,Z - G_W\,Z'}{Z^2} \\
&= m_{WT} - m_W\,m_T
\end{aligned}
$$
이다. $K'(\eta) = m_T(\eta)$는 $\eta$를 정하면 상수이므로 오른쪽의 $\eta$에서의 값은 $\mathbb{E}_\eta(W(T - K'(\eta)))$이다.

이제 무한 번 미분가능함을 보인다. $W$를 알맞은 함수라 하고, $WT^j$와 $T^j$ 꼴의 함수 $V$($j$는 $0$ 이상인 정수)에 대한 $m_V$를 유한 개 곱한 것들의 유한 일차결합으로 쓰이는 함수 $J \to \mathbb{R}$ 전체의 집합을 $\mathcal{M}$이라 하자. $V$가 이 꼴이면 $VT$도 이 꼴이고 $m_V' = m_{VT} - m_V m_T \in \mathcal{M}$이다. 합과 곱의 미분 규칙([[derivative-rules|미분 규칙]]의 (6))에 의해 $\mathcal{M}$의 모든 원소는 미분가능한 함수이고 그 도함수도 $\mathcal{M}$의 원소이다. $0$ 이상인 정수 $r$에 대하여 $\mathcal{M}$의 모든 원소가 $r$번 미분가능하면, $\mathcal{M}$의 모든 원소는 도함수가 $r$번 미분가능하므로 [[higher-derivative|고계 도함수]]의 (4)에 의해 $r + 1$번 미분가능하다. [[mathematical-induction]]에 의해 $\mathcal{M}$의 원소는 모두 무한 번 미분가능하다. $m_W \in \mathcal{M}$이므로 (ii)가 모두 증명되었다. $K' = m_T$도 무한 번 미분가능하므로 $K$도 그렇다(같은 항목의 (4)). $K'' = m_T' = m_{T^2} - m_T^2 = \operatorname{Var}_\eta(T)$이다([[variance|분산]]의 (2), [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (i)). (i)도 증명되었다.

(iii) 분산이 있으면 기댓값이 있으므로([[variance|분산]]의 (1)의 (i), [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (i)) $W$는 알맞다. $T$의 분산은 (i)에 의해 있고, $m_{WT} - m_W m_T$는 [[covariance-and-correlation|공분산과 상관계수]]의 (2)와 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (5)의 (i)에 의해 $\operatorname{Cov}_\eta(W, T)$이다.

(iv) $\eta_0 \in J$에서 $\operatorname{Var}_{\eta_0}(T) = 0$이라 하고 $t_0 = \mathbb{E}_{\eta_0}(T)$로 두자. $\int_{\mathcal{X}} (T - t_0)^2\,h\,e^{\eta_0 T} = 0$이므로 (가)에 의해, $h(x) > 0$이면서 $T(x) \ne t_0$인 점은 이산형에서는 없고 연속형에서는 그 전체의 집합 $E$가 상자마다 영집합이다(이산형에서는 $E = \emptyset$으로 둔다). $E$ 밖의 모든 점과 모든 $\eta \in J$에서 $h\,e^{\eta T} = h\,e^{\eta t_0}$이므로, $H_0 = \int_{\mathcal{X}} h$로 두면 $Z(\eta) = e^{\eta t_0} H_0$이다(연속형에서는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)). 따라서 $0 < H_0 < \infty$이고 $E$ 밖에서 $p_\eta = h/H_0$이다. 오른쪽에는 $\eta$가 없으므로 모든 $\eta, \eta' \in J$에서 $P_\eta = P_{\eta'}$이다(연속형에서는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (7)의 (i)).

그런 $\eta_0$이 없으면 모든 $\eta \in J$에서 $K''(\eta) > 0$이고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $K'$은 순증가이다. $\eta \ne \eta'$이면 $\mathbb{E}_\eta(T) \ne \mathbb{E}_{\eta'}(T)$이다. 같은 확률을 주는 두 확률 질량 함수는 같고, 같은 확률을 주는 두 밀도는 같은 기댓값을 주므로([[statistical-model|통계모형과 통계량]]의 (4)의 (i), [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (2)의 (ii)) $P_\eta \ne P_{\eta'}$이다.

**5의 증명.** (1)의 (ii)에 의해 각 $p_\theta$를 $h\,e^{\eta(\theta) T - B(\theta)}$ 꼴로 쓰고 $B(\theta)$를 $\eta$로 나타내면 된다. 세 분포가 이산 확률공간을 이루는 것은 각각 [[binomial-distribution|이항분포]]의 (2)의 (iii), [[poisson-distribution|포아송 분포]]의 (1), [[geometric-distribution|기하분포]]의 (1)이다.

(i) $\theta^x(1 - \theta)^{n-x} = \bigl(\theta/(1 - \theta)\bigr)^x (1 - \theta)^n$이므로 $B(\theta) = -n\ln(1 - \theta)$이다. $e^\eta = \theta/(1 - \theta)$이면 $1 + e^\eta = 1/(1 - \theta)$이므로 $B(\theta) = n\ln(1 + e^\eta)$이다. 모든 실수 $\eta$에서 $\theta = e^\eta/(1 + e^\eta) \in (0, 1)$이 자연모수가 $\eta$인 모수이다.

(ii) $\psi_\lambda(x) = e^{-\lambda}\lambda^x/x! = (1/x!)\,e^{x\ln\lambda - \lambda}$이므로 $B(\lambda) = \lambda = e^\eta$이다. $\ln$은 $(0, \infty)$에서 $\mathbb{R}$로의 전단사이다([[exponential-function]]의 (1)).

(iii) $g_\theta(x) = (1 - \theta)^{x-1}\theta = \exp\bigl(x\ln(1 - \theta) - \ln((1 - \theta)/\theta)\bigr)$이다. $e^\eta = 1 - \theta$이므로 $B(\theta) = \ln(1 - \theta) - \ln\theta = \eta - \ln(1 - e^\eta)$이다. $\theta$가 $(0, 1)$을 움직이면 $\eta = \ln(1 - \theta)$는 $(-\infty, 0)$의 모든 값을 갖는다.

**6의 증명.** (i)의 함수와 (iii)의 함수가 밀도라는 것은 [[normal-distribution|정규분포]]의 (1)과 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (3)이다. 각 밀도를 $h\,e^{\langle \eta, T \rangle - B}$ 꼴로 쓰고 (1)의 (ii)를 쓴다. 이때 $h$는 연속이고 $0$ 이상이므로 상자마다 적분가능하다.

(i) 제곱을 펼치면
$$
\begin{aligned}
p_{\mu,\sigma}(x) &= \exp\Bigl(\frac{\mu}{\sigma^2}\,x - \frac{1}{2\sigma^2}\,x^2 - B\Bigr), \\
B &= \frac{\mu^2}{2\sigma^2} + \ln\bigl(\sigma\sqrt{2\pi}\bigr)
\end{aligned}
$$
이다. $\eta_1 = \mu/\sigma^2$, $\eta_2 = -1/(2\sigma^2)$이면 $\sigma^2 = -1/(2\eta_2)$, $\mu = -\eta_1/(2\eta_2)$이고
$$
\begin{aligned}
\frac{\mu^2}{2\sigma^2} &= -\frac{\eta_1^2}{4\eta_2}, \\
\ln\bigl(\sigma\sqrt{2\pi}\bigr) &= \frac{1}{2}\ln(2\pi\sigma^2) \\
&= \frac{1}{2}\ln\Bigl(\frac{\pi}{-\eta_2}\Bigr)
\end{aligned}
$$
이다. $\eta_2 < 0$인 모든 $\eta$에서 위의 두 식으로 $\mu$와 $\sigma > 0$가 정해지므로 $\eta$의 값 전체는 $\{\eta_2 < 0\}$이다.

(ii) (i)의 식에서 $p_{\mu,\sigma}(x) = p_{0,\sigma}(x)\exp\bigl((\mu/\sigma^2)\,x - \mu^2/(2\sigma^2)\bigr)$이고, $\mu = \sigma^2\eta$이므로 $\mu^2/(2\sigma^2) = \sigma^2\eta^2/2$이다.

(iii) $x^{a-1} = x^{-1}e^{a\ln x}$이므로
$$
\begin{aligned}
\gamma_{a,\lambda}(x) &= \frac{1}{x}\exp\bigl(a\ln x - \lambda x \\
&\qquad - (\ln\Gamma(a) - a\ln\lambda)\bigr)
\end{aligned}
$$
이고, $a = \eta_1$, $\lambda = -\eta_2$를 넣으면 $K$의 식이 나온다.
:::

## 예시와 반례

:::example[동전을 여러 번 던진 기록]
$\mathcal{X} = \{0, 1\}$, $p_\theta(1) = \theta$, $p_\theta(0) = 1 - \theta$이고 $0 < \theta < 1$이라 합시다. (5)의 (i)에서 $n = 1$인 경우이므로 $h = 1$, $T(x) = x$, $K(\eta) = \ln(1 + e^\eta)$입니다. 크기 $n$인 표본의 모형에서는 $h_n = 1$이고 $T_n(x) = x(1) + \cdots + x(n)$은 앞면의 횟수이며 정규화 함수는 $n\ln(1 + e^\eta)$입니다. 이것은 (5)의 (i)의 정규화 함수와 같습니다. $n \ge 2$이면 두 모형은 표본공간이 다르지만, 앞면의 횟수가 따르는 분포는 어느 쪽에서나 $b_{n,\theta}$입니다.
:::

:::example[포아송 분포의 평균과 분산]
$K(\eta) = e^\eta$이므로 $K'(\eta) = K''(\eta) = e^\eta = \lambda$입니다. (4)의 (i)에서 평균과 분산이 모두 $\lambda$라는 것을 급수를 더하지 않고 얻습니다. $W$를 $\{0\}$의 지시함수로 두면 $m(\eta) = P_\eta(\{0\}) = \exp(-e^\eta)$이고 $m'(\eta) = -\lambda e^{-\lambda}$입니다. 공분산으로 구하면 $\mathbb{E}_\eta(WT) - \mathbb{E}_\eta(W)\,\mathbb{E}_\eta(T) = 0 - e^{-\lambda}\lambda$로 같은 값입니다.
:::

:::example[지수밀도]
감마밀도에서 $a = 1$로 정해 두면 $(0, \infty)$ 위의 밀도 $\lambda e^{-\lambda x}$입니다. $h = 1$, $T(x) = x$, $\eta = -\lambda$인 한 모수 지수족이고 $K(\eta) = -\ln(-\eta)$입니다. $K'(\eta) = -1/\eta = 1/\lambda$가 평균이고 $K''(\eta) = 1/\eta^2 = 1/\lambda^2$이 분산입니다.
:::

:::counterexample[받침이 모수에 따라 달라지는 균등분포]
$\mathcal{X} = (0, \infty)$이고 $\theta > 0$일 때 $p_\theta$가 $(0, \theta)$에서 $1/\theta$, 다른 점에서 $0$인 밀도라 합시다. 사건 $(1, 2)$의 확률은 $\theta = 1$이면 $0$이고 $\theta = 2$이면 $1/2$입니다. (1)의 (iv)에 의해 지수족에서는 이런 일이 없으므로 이 모형은 지수족이 아닙니다. 이 판단은 확률만 쓰므로 밀도를 같은 확률을 주는 다른 밀도로 바꾸어도 그대로입니다.
:::

:::counterexample[자연모수가 달라도 확률이 같은 표현]
$\mathcal{X} = \{0, 1, \dots, n\}$, $h(x) = C(n, x)$이고 $T(x) = (x, n - x)$라 합시다. $k = 2$인 자연 꼴의 지수족이고 $\mathcal{N}(h, T) = \mathbb{R}^2$입니다. $\eta$의 두 성분에 같은 수 $s$를 더하면 $\langle \eta, T(x) \rangle$에 상수 $sn$이 더해지고 $K$에도 $sn$이 더해지므로 $p_\eta$는 그대로입니다. 모수가 달라도 확률이 같으므로 이 모형은 식별가능하지 않습니다. (4)의 (iv)는 $k = 1$일 때의 말입니다.
:::

## 확인 질문

:::check[동전 던지기의 모수 집합 (0, 1) 에 0 을 더하면 지수족일까요?]
아닙니다. $\theta = 0$이면 $\{1\}$의 확률이 $0$이고 $\theta = 1/2$이면 $0$이 아닙니다. (1)의 (iv)에 의해 한 모수에서 확률이 $0$인 사건은 모든 모수에서 확률이 $0$이어야 합니다. 식으로 보아도 $\ln(\theta/(1 - \theta))$는 $\theta = 0$이면 정해지지 않습니다. $1$을 더해도 $\{0\}$의 확률 때문에 같은 일이 생깁니다.
:::

:::check[자연모수 집합이 열린집합이 아닌 예가 있을까요?]
있습니다. $\mathcal{X} = \mathbb{N}$, $h(x) = 1/x^2$, $T(x) = x$라 하면 $\sum_x e^{\eta x}/x^2$은 $\eta \le 0$이면 유한하고 $\eta > 0$이면 $\infty$입니다. 따라서 $\mathcal{N}(h, T) = (-\infty, 0]$입니다. (4)는 자연모수 집합에 포함되는 열린구간에서만 말하므로 끝점 $0$에서의 미분에 대해서는 아무 말도 하지 않습니다.
:::
