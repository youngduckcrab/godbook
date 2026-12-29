---
title: 완비 통계량
title_en: Complete Statistics
aliases: [완비 충분통계량, 완비성, 분포족의 완비성, complete statistic, complete sufficient statistic, completeness of a statistic]
kind: definition
field: statistics
msc: ["62B05", "62F10"]
level: undergrad
summary: 통계량 T 의 함수 가운데 기댓값이 모든 모수에서 0 인 것이 사실상 0 뿐일 때 T 를 완비라 한다. T 만으로 만든 두 함수의 기댓값이 모든 모수에서 같으면 두 함수는 확률 1 로 같다. 완비인지는 T 의 분포만으로 정해지고, 연속형에서 T 의 밀도를 어떻게 골라도 결론이 같다. 이항분포와 포아송 분포, 균등분포의 최댓값에서 직접 확인한다.
requires: [statistical-model, sufficient-statistic, sufficiency-with-densities, integral-on-an-open-set, decreasing-limits-of-integrals, null-set-in-rn, closed-box-in-rn, probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, indicator-function, continuously-differentiable-map, invertible-linear-maps, k-times-differentiable-inverse-function-theorem, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, expectation, expectation-from-distribution, random-variable-and-its-distribution, injective-surjective-bijective, binomial-distribution, binomial-coefficient, poisson-distribution, factorial-from-zero, uniform-distribution, power-of-a-real-number, polynomial-function, roots-of-polynomial-function, coefficients-of-polynomial-function, power-series, radius-of-convergence, series-indexed-from-zero, uniqueness-of-power-series-coefficients, exponential-function]
sources:
  - ref: guney-theory-of-statistics
    loc: "10.1절 Definitions, Definition 10.1, Remark 10.2 (p.77)"
    checked: original
    note: "Definition 10.1 은 모든 가측함수 g 에 대하여, 모든 θ 에서 g(T) 의 기댓값이 0 이면 모든 θ 에서 g(T) = 0 일 확률이 1 이라는 것으로 완비를 정의하고, 유계인 g 에만 요구하는 것을 boundedly complete 라 한다. 이 항목은 측도를 쓰지 않으므로, 이산형에서는 모든 함수 g 를, 연속형에서는 T 가 밀도를 가진다고 두고 상자마다 적분가능한 g 를 쓰며, 결론을 |g(T)| 의 기댓값의 식이 0 이라는 것으로 적는다. Remark 10.2 는 완비를 T 의 분포족이 충분히 많다는 뜻으로 풀이한다."
  - ref: guney-theory-of-statistics
    loc: "10.3절 Worked Examples, Example 10.11, Example 10.13 (p.79), Example 10.15 (p.80); 10.4.3 Checking the Characterisation of the UMVUE (p.81)"
    checked: original
    note: "(5)의 (i)은 Example 10.11 처럼 성공과 실패의 확률의 비를 변수로 하는 다항식을 쓰고, 모수의 값이 n + 1 개 이상인 것이 완비일 필요충분조건이라고 진술한다. (5)의 (iii)은 Example 10.13 의 최댓값의 완비성이다. 출처는 르베그의 미분정리를 쓰고, 이 항목은 두 끝점의 적분의 차를 모든 구간에서 견준다. Example 10.15 는 구간 (θ, θ + 1) 위의 균등분포에서 최솟값과 최댓값의 쌍이 완비가 아니라는 것을 범위의 평균으로 보인다. 반례 '이웃한 두 정수 위의 균등 분포' 는 정수 위의 비슷한 모형에서 부호가 번갈아 바뀌는 함수를 쓴다. 10.4.3 은 베르누이 표본에서 처음 두 관측값의 차가 0 의 불편추정량이라는 것을 쓴다. 예시 '동전을 두 번 던진 기록과 앞면의 횟수' 의 g 와 같은 함수이다."
  - ref: guney-theory-of-statistics
    loc: "10.2절 Main Theorems and Proofs, Theorem 10.5 의 증명의 Uniqueness 부분 (p.77)"
    checked: original
    note: "T 의 함수인 두 불편추정량의 차의 기댓값이 모든 모수에서 0 이므로 완비에 의해 두 함수가 확률 1 로 같다는 것이다. (2)와 같은 논증이다."
  - ref: guney-theory-of-statistics
    loc: "7.7절 Exercises, Exercise 7.2 (p.61)와 부록 B 의 풀이 (p.224–225)"
    checked: original
    note: "포아송 관측값 하나에서 불편추정량이 하나뿐이라는 것을 멱급수의 계수가 하나로 정해진다는 것으로 보인다. (5)의 (ii)의 증명과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모형의 합 $\int_{\mathcal{X}} f$, 통계량, $P_\theta$, $\mathbb{E}_\theta$, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이다. 상자마다 적분가능과 실수의 열린집합을 $\mathbb{R}^1$의 열린집합으로 읽는 약속은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, "상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이다. 통계량의 밀도는 [[density-of-a-statistic|연속인 통계량의 밀도]]의 것이고, 두 함수가 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $(p_\theta)$는 모수 집합이 $\Theta$이고 표본공간이 $\mathcal{X}$인 통계모형이고, $k$와 $n$은 자연수이다. $g(T)$는 $x$에서의 값이 $g(T(x))$인 함수이다.

**다루는 통계량과 함수.** 이산형에서는 $S$가 집합이고 $T : \mathcal{X} \to S$가 통계량이라 하며, 함수 $S \to \mathbb{R}$ 전체의 집합을 $\mathcal{G}(S)$로 쓴다. 연속형에서는 $S$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합이고, $T : \mathcal{X} \to S$는 연속이며, 모든 $\theta \in \Theta$에서 $T$가 $p_\theta$에 관한 밀도를 가진다고 하고, $S$에서 상자마다 적분가능한 함수 $S \to \mathbb{R}$ 전체의 집합을 $\mathcal{G}(S)$로 쓴다. 연속형에서 $g \in \mathcal{G}(S)$이면 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (1)의 (i)에 의해 $g(T)\,p_\theta$는 $\mathcal{X}$에서 상자마다 적분가능하다.

**완비.** $T$가 $(p_\theta)$에 대하여 **완비**(complete)인 것은 정확히, 모든 $\theta \in \Theta$에서
$$
\begin{gathered}
\int_{\mathcal{X}} |g(T)|\,p_\theta < \infty, \\
\int_{\mathcal{X}} g(T)\,p_\theta = 0
\end{gathered}
$$
인 모든 $g \in \mathcal{G}(S)$가, 모든 $\theta \in \Theta$에서
$$
\int_{\mathcal{X}} |g(T)|\,p_\theta = 0
$$
일 때이다. 완비인 $T$를 **완비 통계량**(complete statistic)이라 하고, 완비이면서 충분한 $T$를 **완비 충분통계량**(complete sufficient statistic)이라 한다. 충분하다는 것은 이산형에서는 [[sufficient-statistic|충분통계량]]의 뜻이고, 연속형에서는 [[sufficiency-with-densities|연속형의 충분통계량]]의 뜻이다. 뒤의 정의는 보충 좌표가 있는 통계량에만 쓴다. 따라서 연속형에서 완비 충분통계량이라는 말은, 자연수 $l$이 있어 $\mathcal{X}$가 $\mathbb{R}^{k+l}$의 열린집합이고, $S = T(\mathcal{X})$이며, $T$의 보충 좌표가 있을 때에만 쓴다. 이런 $T$가 충분하면 모든 $\theta$에서 $T$가 밀도를 가진다는 위의 조건은 저절로 성립한다(연속형의 충분통계량의 (1)의 (i)). $g(T)$의 기댓값을 쓸 수 있으면(이산형에서는 늘 그렇고, 연속형에서는 $g(T)$가 상자마다 적분가능할 때이다) 위의 세 식은 $\mathbb{E}_\theta(|g(T)|) < \infty$, $\mathbb{E}_\theta(g(T)) = 0$, $\mathbb{E}_\theta(|g(T)|) = 0$이다. 완비는 $T$ 하나가 아니라 $T$와 모형 $(p_\theta)$의 성질이고, 거리공간의 완비와는 이름만 같다.

다음이 성립한다. $T : \mathcal{X} \to S$는 위에서 다룬 통계량이고 $g \in \mathcal{G}(S)$이다.

1. (결론을 읽는 법과 밀도의 선택) $\theta \in \Theta$라 하자.
   - (i) 이산형에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta = 0$인 것은 정확히 $P_\theta(T = t) > 0$인 모든 $t \in S$에서 $g(t) = 0$일 때이고, 또 정확히 $P_\theta(g(T) = 0) = 1$일 때이다.
   - (ii) 연속형에서 $q$가 $p_\theta$에 관한 $T$의 밀도이면 $[0, \infty]$에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta = \int_S |g|\,q$이고, 이것이 유한하면 $\int_{\mathcal{X}} g(T)\,p_\theta = \int_S g\,q$이다. 오른쪽의 두 값은 밀도 $q$를 어떻게 골라도 같다.
   - (iii) (ii)의 $q$에 대하여 다음 셋은 서로 같다. (가) $\int_{\mathcal{X}} |g(T)|\,p_\theta = 0$이다. (나) $\{t \in S : g(t)\,q(t) \ne 0\}$은 $S$의 상자마다 영집합이다. (다) $gq$가 연속인 모든 점 $t \in S$에서 $g(t)\,q(t) = 0$이다. 특히 이때 $g$와 $q$가 모두 $t$에서 연속이고 $q(t) > 0$이면 $g(t) = 0$이다.
2. (기댓값이 같은 두 함수) $T$가 완비이고, $g_1, g_2 \in \mathcal{G}(S)$가 모든 $\theta \in \Theta$에서 $\int_{\mathcal{X}} |g_i(T)|\,p_\theta < \infty$($i = 1, 2$)이고 $\int_{\mathcal{X}} g_1(T)\,p_\theta = \int_{\mathcal{X}} g_2(T)\,p_\theta$를 만족하면, 모든 $\theta \in \Theta$에서 $\int_{\mathcal{X}} |g_1(T) - g_2(T)|\,p_\theta = 0$이다. 이산형에서는 모든 $\theta$에서 $P_\theta(g_1(T) = g_2(T)) = 1$이라는 뜻이다.
3. (분포만으로 정해진다) $(p'_\theta)$가 모수 집합이 같은 $\Theta$이고 표본공간이 $\mathcal{X}'$인 같은 형의 통계모형이며 $T' : \mathcal{X}' \to S$라 하자. 모든 $\theta \in \Theta$에서, 이산형이면 $T$와 $T'$이 같은 분포를 갖고, 연속형이면 $T'$이 연속이며 $S$ 위의 밀도 하나가 $p_\theta$에 관한 $T$의 밀도이면서 $p'_\theta$에 관한 $T'$의 밀도라고 하자. 그러면 $T$가 $(p_\theta)$에 대하여 완비인 것은 정확히 $T'$이 $(p'_\theta)$에 대하여 완비일 때이다.
4. (통계량을 바꾸기)
   - (i) 이산형에서 $T$가 완비이고 $\varphi : S \to S'$이 함수이면 $\varphi \circ T$도 완비이다. $\varphi$가 단사이면 거꾸로 $\varphi \circ T$가 완비일 때 $T$도 완비이다.
   - (ii) 연속형에서 $\varphi : S \to \mathbb{R}^k$가 [[continuously-differentiable-map|연속미분가능]]하고 단사이며 모든 점에서 전미분이 [[invertible-linear-maps|가역]]이라 하고 $S' = \varphi(S)$로 두자. $S'$에 포함되는 모든 닫힌 상자 $R$에서 $\{\varphi \circ T \in R\}$이 사건이면, $\varphi \circ T : \mathcal{X} \to S'$은 모든 $\theta$에서 밀도를 가지고, $\varphi \circ T$가 완비인 것은 정확히 $T$가 완비일 때이다. $T(x) = x$이거나 모든 $p_\theta$가 연속이고 값이 양수이면 사건이라는 가정은 저절로 성립한다.
5. (직접 확인하는 예)
   - (i) (이항분포) $\Theta \subseteq (0, 1)$이 공집합이 아니고 $T$가 모든 $p \in \Theta$에서 이항분포 $b_{n,p}$를 따르며 $S = \{0, 1, \dots, n\}$이라 하자. $T$가 완비인 것은 정확히 $\Theta$가 $n + 1$개 이상의 원소를 가질 때이다.
   - (ii) (포아송 분포) $\Theta \subseteq (0, \infty)$이고 $(0, \delta) \subseteq \Theta$인 $\delta > 0$이 있으며, $T$가 모든 $\lambda \in \Theta$에서 포아송 분포 $\psi_\lambda$를 따르고 $S = \mathbb{Z}_{\ge 0}$이라 하자. 그러면 $T$는 완비이다.
   - (iii) (균등분포의 최댓값) $\Theta = (0, \infty)$이고 $p_\theta$는 $(0, \theta)$에서 $1/\theta$, $[\theta, \infty)$에서 $0$인 $(0, \infty)$ 위의 밀도라 하자. 크기 $n$인 표본의 모형에서 $T(x) = \max\{x(1), \dots, x(n)\}$으로 정한 $T : (0, \infty)^n \to (0, \infty)$는, $0 < t < \theta$이면 $n\,t^{n-1}/\theta^n$이고 $t \ge \theta$이면 $0$인 함수 $q_\theta$를 밀도로 가지며 완비이다.
6. (끝의 경우)
   - (i) 이산형에서 $T$가 상수함수이면 $T$는 완비이다.
   - (ii) $\Theta = \{\theta\}$이면, 이산형에서 $T$가 완비인 것은 정확히 $P_\theta(T = t) = 1$인 $t \in S$가 있을 때이고, 연속형에서는 $T$가 완비가 아니다.
:::

:::english
Statistical models, the discrete and continuous types, the sum over the model $\int_{\mathcal{X}} f$, statistics, $P_\theta$, $\mathbb{E}_\theta$ and the model of a sample are those of the entry on statistical models. Integrability on every box, the convention of reading open subsets of $\mathbb{R}$ as open subsets of $\mathbb{R}^1$, sets null on every box, densities of a statistic, and identically distributed functions are those of the corresponding entries. Let $(p_\theta)$ be a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$, and let $k$ and $n$ be natural numbers. We write $g(T)$ for the function whose value at $x$ is $g(T(x))$.

**Statistics and functions considered.** In the discrete type, $S$ is a set, $T : \mathcal{X} \to S$ is a statistic, and $\mathcal{G}(S)$ denotes the set of all functions $S \to \mathbb{R}$. In the continuous type, $S$ is a nonempty open subset of $\mathbb{R}^k$, $T : \mathcal{X} \to S$ is continuous and is assumed to have a density with respect to $p_\theta$ for every $\theta \in \Theta$, and $\mathcal{G}(S)$ denotes the set of all functions $S \to \mathbb{R}$ integrable on every box of $S$. In the continuous type, if $g \in \mathcal{G}(S)$, then $g(T)\,p_\theta$ is integrable on every box of $\mathcal{X}$ by (1)(i) of the entry on densities of a statistic.

**Complete.** $T$ is **complete** with respect to $(p_\theta)$ exactly when every $g \in \mathcal{G}(S)$ satisfying
$$
\begin{gathered}
\int_{\mathcal{X}} |g(T)|\,p_\theta < \infty, \\
\int_{\mathcal{X}} g(T)\,p_\theta = 0
\end{gathered}
$$
for every $\theta \in \Theta$ also satisfies
$$
\int_{\mathcal{X}} |g(T)|\,p_\theta = 0
$$
for every $\theta \in \Theta$. A complete $T$ is called a **complete statistic**, and a complete $T$ that is also sufficient is called a **complete sufficient statistic**. Sufficient is meant in the sense of the entry on sufficient statistics in the discrete type and in the sense of the entry on sufficiency with densities in the continuous type. The latter definition applies only to statistics having complementary coordinates. Hence in the continuous type we speak of a complete sufficient statistic only when $\mathcal{X}$ is an open subset of $\mathbb{R}^{k+l}$ for some natural number $l$, $S = T(\mathcal{X})$, and $T$ has complementary coordinates. If such a $T$ is sufficient, then the condition above that $T$ have a density for every $\theta$ holds automatically, by (1)(i) of the entry on sufficiency with densities. When the expected value of $g(T)$ may be written (always in the discrete type, and in the continuous type when $g(T)$ is integrable on every box), the three formulas above are $\mathbb{E}_\theta(|g(T)|) < \infty$, $\mathbb{E}_\theta(g(T)) = 0$ and $\mathbb{E}_\theta(|g(T)|) = 0$. Completeness is a property of $T$ together with the model $(p_\theta)$, not of $T$ alone, and shares only its name with completeness of metric spaces.

The following hold. Here $T : \mathcal{X} \to S$ is a statistic as considered above and $g \in \mathcal{G}(S)$.

1. (Reading the conclusion, and the choice of density) Let $\theta \in \Theta$.
   - (i) In the discrete type, $\int_{\mathcal{X}} |g(T)|\,p_\theta = 0$ exactly when $g(t) = 0$ for every $t \in S$ with $P_\theta(T = t) > 0$, and also exactly when $P_\theta(g(T) = 0) = 1$.
   - (ii) In the continuous type, if $q$ is a density of $T$ with respect to $p_\theta$, then $\int_{\mathcal{X}} |g(T)|\,p_\theta = \int_S |g|\,q$ in $[0, \infty]$, and if this is finite then $\int_{\mathcal{X}} g(T)\,p_\theta = \int_S g\,q$. The two values on the right are the same for every choice of the density $q$.
   - (iii) For $q$ as in (ii) the following three are equivalent. (a) $\int_{\mathcal{X}} |g(T)|\,p_\theta = 0$. (b) $\{t \in S : g(t)\,q(t) \ne 0\}$ is null on every box of $S$. (c) $g(t)\,q(t) = 0$ at every point $t \in S$ where $gq$ is continuous. In particular, in this case $g(t) = 0$ whenever $g$ and $q$ are both continuous at $t$ and $q(t) > 0$.
2. (Two functions with equal expected values) Let $T$ be complete, and let $g_1, g_2 \in \mathcal{G}(S)$ satisfy $\int_{\mathcal{X}} |g_i(T)|\,p_\theta < \infty$ ($i = 1, 2$) and $\int_{\mathcal{X}} g_1(T)\,p_\theta = \int_{\mathcal{X}} g_2(T)\,p_\theta$ for every $\theta \in \Theta$. Then $\int_{\mathcal{X}} |g_1(T) - g_2(T)|\,p_\theta = 0$ for every $\theta \in \Theta$. In the discrete type this means $P_\theta(g_1(T) = g_2(T)) = 1$ for every $\theta$.
3. (Determined by the distributions) Let $(p'_\theta)$ be a statistical model of the same type with the same parameter space $\Theta$ and with sample space $\mathcal{X}'$, and let $T' : \mathcal{X}' \to S$. Suppose that for every $\theta \in \Theta$, in the discrete type $T$ and $T'$ are identically distributed, and in the continuous type $T'$ is continuous and some single density on $S$ is both a density of $T$ with respect to $p_\theta$ and a density of $T'$ with respect to $p'_\theta$. Then $T$ is complete with respect to $(p_\theta)$ exactly when $T'$ is complete with respect to $(p'_\theta)$.
4. (Changing the statistic)
   - (i) In the discrete type, if $T$ is complete and $\varphi : S \to S'$ is a function, then $\varphi \circ T$ is complete. If $\varphi$ is injective, then conversely $T$ is complete whenever $\varphi \circ T$ is.
   - (ii) In the continuous type, let $\varphi : S \to \mathbb{R}^k$ be continuously differentiable and injective with invertible total derivative at every point, and put $S' = \varphi(S)$. If $\{\varphi \circ T \in R\}$ is an event for every closed box $R$ contained in $S'$, then $\varphi \circ T : \mathcal{X} \to S'$ has a density for every $\theta$, and $\varphi \circ T$ is complete exactly when $T$ is complete. The assumption on events holds automatically if $T(x) = x$, or if every $p_\theta$ is continuous with positive values.
5. (Examples checked directly)
   - (i) (Binomial distribution) Let $\Theta \subseteq (0, 1)$ be nonempty, let $T$ follow the binomial distribution $b_{n,p}$ for every $p \in \Theta$, and let $S = \{0, 1, \dots, n\}$. Then $T$ is complete exactly when $\Theta$ has at least $n + 1$ elements.
   - (ii) (Poisson distribution) Let $\Theta \subseteq (0, \infty)$ with $(0, \delta) \subseteq \Theta$ for some $\delta > 0$, let $T$ follow the Poisson distribution $\psi_\lambda$ for every $\lambda \in \Theta$, and let $S = \mathbb{Z}_{\ge 0}$. Then $T$ is complete.
   - (iii) (Maximum from uniform distributions) Let $\Theta = (0, \infty)$ and let $p_\theta$ be the density on $(0, \infty)$ equal to $1/\theta$ on $(0, \theta)$ and $0$ on $[\theta, \infty)$. In the model of a sample of size $n$, the statistic $T : (0, \infty)^n \to (0, \infty)$ given by $T(x) = \max\{x(1), \dots, x(n)\}$ has as a density the function $q_\theta$ equal to $n\,t^{n-1}/\theta^n$ for $0 < t < \theta$ and $0$ for $t \ge \theta$, and it is complete.
6. (Extreme cases)
   - (i) In the discrete type a constant function $T$ is complete.
   - (ii) If $\Theta = \{\theta\}$, then in the discrete type $T$ is complete exactly when $P_\theta(T = t) = 1$ for some $t \in S$, and in the continuous type $T$ is not complete.
:::

## 직관

앞면 확률 $p$를 모르는 동전을 $n$번 던져 앞면의 횟수 $T$를 얻었습니다. $T$로 만든 어떤 수 $g(T)$의 평균이 $p$가 무엇이든 $0$이라면 $g$는 어떤 함수일까요? 평균은 $p$에 대한 식이고, 그것이 $p$의 모든 값에서 $0$이 되려면 $g$의 값이 하나하나 $0$이어야 합니다. 모수를 바꾸어 가며 시험하는 저울이 충분히 많아서, 숨을 수 있는 $g$가 없다는 뜻입니다. 이것이 완비입니다.

쓸모는 (2)에 있습니다. 어떤 수를 치우침 없이 추정하는 방법을 $T$의 함수 가운데에서 찾았다면, 완비일 때는 그런 함수가 사실상 하나뿐입니다. $T$의 함수끼리는 더 견줄 것이 없습니다.

통계량이 자료를 덜 줄였으면 완비가 되기 어렵습니다. 동전을 두 번 던진 기록을 그대로 남기면 $x(1) - x(2)$의 평균이 언제나 $0$입니다. 순서처럼 모수와 상관없는 정보가 남아 있으면 그것으로 평균이 $0$인 함수를 만들 수 있기 때문입니다. 반대로 상수로 다 줄여 버리면 완비이지만 남은 정보가 없습니다. 충분하면서 완비인 것이 알맞게 줄인 통계량입니다.

연속형에서 결론을 "$g = 0$"이라고 적지 않은 까닭은 두 가지입니다. 확률이 $0$인 곳의 값은 적분에 나타나지 않고, 밀도 자체도 그런 곳에서 바꿀 수 있습니다. $|g(T)|$의 적분이 $0$이라고 적으면 밀도를 고르는 방법에 매이지 않습니다.

## 성질의 증명

:::proof
[[statistical-model|통계모형과 통계량]]의 (2)를 (O2)로 쓴다.

**1의 증명.** (i) 이산형에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta$는 확률변수 $|g(T)|$의 기댓값이고, [[expectation|기댓값]]의 (1)의 (ii)에 의해 이것이 $0$인 것은 정확히 $P_\theta(|g(T)| > 0) = 0$, 곧 $P_\theta(g(T) = 0) = 1$일 때이고, 또 정확히 $p_\theta(x) > 0$인 모든 $x$에서 $g(T(x)) = 0$일 때이다. $P_\theta(T = t) > 0$인 것은 정확히 $T(x) = t$이고 $p_\theta(x) > 0$인 $x$가 있을 때이므로 마지막 조건은 $P_\theta(T = t) > 0$인 모든 $t$에서 $g(t) = 0$이라는 것과 같다.

(ii) [[density-of-a-statistic|연속인 통계량의 밀도]]의 (1)의 (ii)를 $|g|$에, (iii)을 $g$에 쓰면 두 식을 얻는다. 왼쪽에는 $q$가 나오지 않으므로 오른쪽의 값은 $q$를 고르는 방법에 따르지 않는다.

(iii) $\int_S |g|\,q = 0$이면 (O2)의 (iv)를 표본공간이 $S$인 모형에 써서 $|g|q$가 연속인 모든 점에서 그 값이 $0$이다. $gq$가 연속인 점에서 $|g|q = |gq|$도 연속이므로 (다)가 성립한다. (다)가 성립하면 $\{gq \ne 0\}$은 $gq$가 불연속인 점의 집합에 포함되고, 이것은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 $S$의 상자마다 영집합이다. 영집합의 부분집합은 영집합이므로([[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)) (나)가 성립한다. (나)가 성립하면 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)를 $|g|q$와 $0$에 써서 $\int_S |g|\,q = 0$이다. (ii)에 의해 이것은 (가)와 같다. 마지막 문장은 (다)에서 나온다.

**2의 증명.** $g = g_1 - g_2$는 $\mathcal{G}(S)$의 원소이다. (O2)의 (iii)에 의해 모든 $\theta$에서 $\int_{\mathcal{X}} |g(T)|\,p_\theta < \infty$이고 $\int_{\mathcal{X}} g(T)\,p_\theta = 0$이므로 완비의 정의를 $g$에 쓴다. 이산형의 말은 (1)의 (i)이다.

**3의 증명.** $\mathcal{G}(S)$는 두 통계량에 공통이다. 이산형에서는 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해 모든 $\theta$에서 $|g(T)|$의 기댓값과 $|g(T')|$의 기댓값이 같고, 그것이 유한하면 $g(T)$와 $g(T')$의 기댓값도 같다. 연속형에서는 가정의 밀도 $q$에 (1)의 (ii)를 두 모형에서 쓰면 같은 결론을 얻는다. 따라서 완비의 조건과 결론이 두 통계량에서 같은 말이다.

**4의 증명.** (i) $T$가 완비이고 $g' : S' \to \mathbb{R}$가 $\varphi \circ T$에 대하여 정의의 조건을 만족한다고 하자. $g = g' \circ \varphi$로 두면 $g(T) = g'(\varphi \circ T)$이므로 $g$는 $T$에 대하여 같은 조건을 만족하고, 결론도 옮겨진다. $\varphi$가 단사이고 $\varphi \circ T$가 완비라 하자. $g : S \to \mathbb{R}$에 대하여 $g'(\varphi(t)) = g(t)$이고 $S' - \varphi(S)$에서 $0$인 함수 $g' : S' \to \mathbb{R}$가 있고 $g'(\varphi \circ T) = g(T)$이므로 같은 방법으로 $T$가 완비이다.

(ii) $\theta \in \Theta$이고 $q$가 $p_\theta$에 관한 $T$의 밀도라 하자. [[density-of-a-statistic|연속인 통계량의 밀도]]의 (4)에 의해 $q$에 관한 $\varphi$의 밀도가 있고, 가정과 같은 항목의 (6)의 (i)에 의해 그것은 $p_\theta$에 관한 $\varphi \circ T$의 밀도이다.

$g' : S' \to \mathbb{R}$가 $S'$에서 상자마다 적분가능하면 $g' \circ \varphi$는 $S$에서 상자마다 적분가능하다. 같은 항목의 (2)의 (i)의 (다)를 $S$ 위의 밀도 $q$와 $\varphi$에 쓴 것이다. 또 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)에 의해 $S'$은 열린집합이고 역함수 $\varphi^{-1} : S' \to S$는 연속미분가능하며 모든 점에서 전미분이 가역이다. $\varphi^{-1}$은 단사이므로 $g : S \to \mathbb{R}$가 상자마다 적분가능하면 $g \circ \varphi^{-1}$도 $S'$에서 그렇다. 따라서 $g'$에 $g' \circ \varphi$를 짝지으면 $\mathcal{G}(S')$에서 $\mathcal{G}(S)$로의 전단사이고, $g'(\varphi \circ T) = (g' \circ \varphi)(T)$이므로 완비의 조건과 결론이 함께 옮겨진다.

마지막 문장은 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (6)의 (i)이다. $T(x) = x$이면 $\varphi \circ T = \varphi$는 그 항목의 (2)의 (다)를 만족하므로, (2)의 (iii)에 의해 $\{\varphi \in R\}$은 사건이다. $p_\theta$가 연속이고 값이 양수이면 (2)의 (나)가 성립한다.

**5의 증명.** (i) $p \in \Theta$에 대하여 $r = p/(1 - p)$로 두자. $p = r/(1 + r)$이므로 서로 다른 $p$에는 서로 다른 $r$가 짝지어진다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해 $g : S \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&\mathbb{E}_p(g(T)) \\
&\ = \sum_{j=0}^{n} g(j)\,C(n, j)\,p^j(1 - p)^{n-j} \\
&\ = (1 - p)^n \sum_{j=0}^{n} g(j)\,C(n, j)\,r^j
\end{aligned}
$$
이다. 유한 합이므로 기댓값은 늘 있다. 이것이 $0$인 것은 정확히 $r$가 다항함수 $f(t) = \sum_{j=0}^{n} g(j)\,C(n, j)\,t^j$의 근일 때이다.

$\Theta$가 $n + 1$개 이상의 원소를 가진다고 하고 모든 $p \in \Theta$에서 $\mathbb{E}_p(g(T)) = 0$이라 하자. $f$는 서로 다른 근을 $n + 1$개 가지므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 영함수이고, [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)에 의해 모든 $j$에서 $g(j)\,C(n, j) = 0$, 곧 $g(j) = 0$이다. 따라서 $T$는 완비이다.

$\Theta$의 원소가 $m \le n$개이고 거기에 짝지어진 수가 $r_1, \dots, r_m$이라 하자. $(t - r_1) \cdots (t - r_m)$을 $\sum_{j=0}^{n} a_j t^j$으로 쓰면 이것은 영함수가 아니므로 $a_j \ne 0$인 $j$가 있다. $g(j) = a_j/C(n, j)$로 두면 모든 $p \in \Theta$에서 $\mathbb{E}_p(g(T)) = 0$이다. $\Theta \subseteq (0, 1)$이므로 $P_p(T = j) = b_{n,p}(j) > 0$이고, $g(j) \ne 0$인 $j$가 있으므로 (1)의 (i)에 의해 $\mathbb{E}_p(|g(T)|) \ne 0$이다. 따라서 $T$는 완비가 아니다.

(ii) $g : S \to \mathbb{R}$가 모든 $\lambda \in \Theta$에서 $\mathbb{E}_\lambda(|g(T)|) < \infty$, $\mathbb{E}_\lambda(g(T)) = 0$을 만족한다고 하자. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)와 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (9)의 (iii)에 의해, $e^{\lambda}$을 곱하면 모든 $\lambda \in (0, \delta)$에서
$$
\sum_{j=0}^{\infty} \frac{g(j)}{j!}\,\lambda^j = 0
$$
이고 이 급수는 절대수렴한다. 따라서 계수가 $g(j)/j!$이고 중심이 $0$인 멱급수는 $|x| < \delta$인 모든 $x$에서 수렴한다. [[radius-of-convergence]]의 (6)의 (ii)에 의해 이 멱급수는 모든 실수에서 수렴하거나 수렴 반지름이 $\delta$ 이상이고, 그 합은 $x_i = \delta/(i + 1)$($i$는 자연수)에서 $0$이다. $x_i \ne 0$이고 $(x_i)$는 $0$으로 수렴하므로 [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (2)에 의해 모든 $j$에서 $g(j)/j! = 0$이다. 따라서 $g$의 값은 모두 $0$이고 $T$는 완비이다.

(iii) $\theta > 0$이라 하고 $c > 0$이라 하자. $T$는 유한 개의 연속함수의 최댓값이므로 연속이다. $\{T \le c\}$는 모든 $i$에서 $0 < x(i) \le c$인 $x$ 전체의 집합이고 $\{T < c\}$는 모든 $i$에서 $0 < x(i) < c$인 $x$ 전체의 집합이다. 둘은 닫힌 상자 $[0, c]^n$이나 그 내부와 $(0, \infty)^n$의 교집합이므로 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)의 (ii)에 의해 사건이다. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
P_\theta^{(n)}(T \le c) &= \Bigl(\int_{(0,\infty)} \chi_{(0,c]}\,p_\theta\Bigr)^{n} \\
&= \Bigl(\frac{\min\{c, \theta\}}{\theta}\Bigr)^{n}
\end{aligned}
$$
이다. $q_\theta$는 $0$ 이상이고 상자마다 적분가능하며, $(0, c]$에서의 $q_\theta$의 적분은 $\min\{c, \theta\}^n/\theta^n$으로 위의 값과 같다. $c = \theta$일 때 이 값이 $1$이고 $\theta$부터는 $q_\theta = 0$이므로 $q_\theta$는 밀도이다. [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (ii)에 의해 $q_\theta$는 $T$의 밀도이다.

이제 $g : (0, \infty) \to \mathbb{R}$가 상자마다 적분가능하고 정의의 조건을 만족한다고 하며 $f(t) = g(t)\,t^{n-1}$으로 두자. (1)의 (ii)에 의해 모든 $\theta > 0$에서 $\int_{(0,\infty)} |g|\,q_\theta < \infty$이고 $\int_{(0,\infty)} g\,q_\theta = 0$이므로, $n/\theta^n$으로 나누면 $\chi_{(0,\theta)}f$는 절대적분가능하고
$$
\int_{(0,\infty)} \chi_{(0,\theta)}\,f = 0
$$
이다. $0 < a < b$이면 $\theta = b$일 때의 식에서 $\theta = a$일 때의 식을 빼서 $\chi_{[a,b)}f$의 적분이 $0$임을 얻는다. 한 점 $b$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (i), (iv)에 의해 적분에 영향을 주지 않으므로 $\int_{[a,b]} f = 0$이다. 곧 $(0, \infty)$에 포함되는 모든 비퇴화 닫힌 상자 위에서 $f$와 $0$의 적분이 같다. 같은 항목의 (7)의 (ii)를 $f \le 0$과 $0 \le f$의 두 방향에 쓰면 $\{f > 0\}$과 $\{f < 0\}$은 상자마다 영집합이고, 그 합집합 $\{f \ne 0\} = \{g \ne 0\}$도 그렇다([[null-set-in-rn|ℝⁿ 의 영집합]]의 (5)). $\{g\,q_\theta \ne 0\}$은 이 집합에 포함되므로 (1)의 (iii)에 의해 모든 $\theta$에서 $\int |g(T)|\,p_\theta^{(n)} = 0$이다. 따라서 $T$는 완비이다.

**6의 증명.** (i) $T$의 값이 모두 $t_0$이면 $\mathbb{E}_\theta(g(T)) = g(t_0)$이다. 이것이 $0$이면 $|g(T)| = 0$이다.

(ii) 이산형에서 $P_\theta(T = t) = 1$이면 $\mathbb{E}_\theta(g(T)) = g(t)$이므로 (i)과 같다. 그런 $t$가 없으면 $P_\theta(T = t_1) > 0$인 $t_1$을 잡자. $\alpha = P_\theta(T = t_1)$은 $0 < \alpha < 1$이다. $g(t_1) = 1 - \alpha$이고 다른 점에서 $g(t) = -\alpha$이면 $\mathbb{E}_\theta(g(T)) = (1 - \alpha)\alpha - \alpha(1 - \alpha) = 0$이고 $g(t_1) \ne 0$이므로 $T$는 완비가 아니다.

연속형에서 $q$를 $T$의 밀도라 하자. $q$가 연속인 모든 점에서 $q$의 값이 $0$이면 (1)의 (iii)을 $g = 1$에 써서 $\int_S q = 0$이 되어 모순이므로, $q$가 $t_0$에서 연속이고 $q(t_0) > 0$인 $t_0 \in S$가 있다. $t_0$을 내부에 품고 $S$에 포함되는 비퇴화 닫힌 상자 $R$를 충분히 작게 잡으면 $R$에서 $q(t_0)/2 \le q \le 2q(t_0)$이고 $2q(t_0)\operatorname{vol}(R) < 1$이다. $\alpha = \int_R q$로 두면 $0 < \alpha < 1$이다. $g = (1 - \alpha)\chi_R - \alpha\chi_{S - R}$는 $\mathcal{G}(S)$의 원소이고 $\int_S g\,q = (1 - \alpha)\alpha - \alpha(1 - \alpha) = 0$이며 $\int_S |g|\,q = 2\alpha(1 - \alpha) > 0$이다. (1)의 (ii)에 의해 $T$는 완비가 아니다.
:::

## 예시와 반례

:::example[동전을 두 번 던진 기록과 앞면의 횟수]
$\mathcal{X} = \{0, 1\}^2$이고 $p_\theta(x) = \theta^{x(1)+x(2)}(1 - \theta)^{2-x(1)-x(2)}$, $0 < \theta < 1$이라 합시다. 앞면의 횟수 $T(x) = x(1) + x(2)$는 이항분포 $b_{2,\theta}$를 따르므로 (5)의 (i)에 의해 완비입니다. 기록 전체를 남기는 통계량 $U(x) = x$는 완비가 아닙니다. $g(x) = x(1) - x(2)$이면 모든 $\theta$에서 $\mathbb{E}_\theta(g(U)) = \theta - \theta = 0$이지만 $g(1, 0) = 1$이고 $(1, 0)$의 확률은 양수이기 때문입니다. $T = \varphi \circ U$이므로 (4)의 (i)에서 단사가 아닌 $\varphi$에 대해 거꾸로가 성립하지 않는 예이기도 합니다.
:::

:::example[모수가 적으면 완비가 깨진다]
이항분포 $b_{2,p}$에서 $\Theta = \{1/3, 1/2\}$이라 합시다. $r = p/(1 - p)$는 $1/2$과 $1$이고 $(t - 1/2)(t - 1) = 1/2 - (3/2)t + t^2$입니다. $C(2, j)$로 나누면 $g(0) = 1/2$, $g(1) = -3/4$, $g(2) = 1$이고, $p = 1/2$에서
$$
\frac{1}{4}\cdot\frac{1}{2} - \frac{1}{2}\cdot\frac{3}{4} + \frac{1}{4}\cdot 1 = 0
$$
입니다. $p = 1/3$에서도 $\frac{4}{9}\cdot\frac{1}{2} - \frac{4}{9}\cdot\frac{3}{4} + \frac{1}{9} = 0$입니다. 모수를 하나 더 넣어 세 개가 되면 이런 $g$는 $0$뿐입니다.
:::

:::counterexample[이웃한 두 정수 위의 균등 분포]
$\mathcal{X} = \Theta = \mathbb{Z}$이고 $p_\theta$가 $\{\theta, \theta + 1\}$ 위의 균등 분포라 합시다. $T(x) = x$는 아무것도 줄이지 않았으므로 충분통계량입니다. $g(x)$를 $x$가 짝수이면 $1$, 홀수이면 $-1$로 두면 이웃한 두 정수에서 부호가 반대이므로 모든 $\theta$에서 $\mathbb{E}_\theta(g(T)) = 0$입니다. $|g| = 1$이므로 $T$는 완비가 아닙니다. 모수가 무한히 많고 충분통계량이어도 완비가 아닐 수 있습니다.
:::

:::counterexample[모수가 1 이상인 균등분포]
(5)의 (iii)에서 $n = 1$로 두고 모수 집합을 $[1, \infty)$로 줄여 봅시다. $g(t)$를 $0 < t < 1/2$이면 $1$, $1/2 \le t < 1$이면 $-1$, $t \ge 1$이면 $0$으로 두면 모든 $\theta \ge 1$에서
$$
\frac{1}{\theta}\int_0^\theta g(t)\,dt = \frac{1}{\theta}\Bigl(\frac{1}{2} - \frac{1}{2}\Bigr) = 0
$$
입니다. $\int_0^\theta |g(t)|\,dt = 1$이므로 $T(x) = x$는 완비가 아닙니다. 모수가 구간을 이루어 무한히 많아도, $1$보다 작은 $\theta$가 없으면 $(0, 1)$ 안에서 $g$가 어떻게 바뀌는지 시험할 수 없습니다.
:::

## 확인 질문

:::check[모수 집합을 넓히면 완비인 통계량은 그대로 완비일까요?]
일반적으로 그렇지 않습니다. 조건을 시험하는 모수가 늘어 평균이 $0$이라는 가정은 세지지만, 결론도 새 모수에서까지 성립해야 합니다. 이를테면 이항분포 $b_{1,p}$에서 온 모형의 표본공간을 $\{0, 1, 2, 3\}$으로 보고, $2$와 $3$에 확률을 $1/2$씩 주는 모수를 하나 더 넣어 봅시다. $g(0) = g(1) = 0$, $g(2) = 1$, $g(3) = -1$이면 모든 모수에서 평균이 $0$이지만 새 모수에서 $|g|$의 평균은 $1$입니다. 이항분포 $b_{n,p}$의 $\Theta \subseteq (0, 1)$을 $(0, 1)$ 안에서 넓히는 경우처럼 확률이 $0$인 사건이 모든 모수에서 같으면 완비는 유지됩니다.
:::

:::check[완비의 결론을 "모든 t 에서 g(t) = 0" 이라고 적으면 무엇이 달라지나요?]
$T$가 갖지 않는 값이나 확률이 $0$인 값에서도 $g = 0$을 요구하게 됩니다. 이산형에서 $S$를 필요보다 크게 잡으면 그런 값이 생기므로, 확률은 그대로인데 $S$를 어떻게 잡느냐에 따라 완비인지가 달라집니다. 연속형에서는 한 점에서만 $0$이 아닌 $g$가 언제나 어긋나는 예가 됩니다. 그래서 $|g(T)|$의 평균이 $0$이라고 적습니다.
:::
