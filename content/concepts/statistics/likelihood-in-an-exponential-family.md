---
title: 한 모수 지수족의 최대우도추정
title_en: Maximum Likelihood in a One-Parameter Exponential Family
aliases: [지수족의 최대우도추정량, 지수족의 우도방정식, 이론 평균과 표본평균 맞추기, maximum likelihood in exponential families, likelihood equation in an exponential family]
kind: theorem
field: statistics
msc: ["62F10", "62F12"]
level: undergrad
summary: 한 모수 지수족에서 최대우도추정값은 자연통계량의 이론 평균이 표본평균과 같아지는 모수이고, 그런 모수가 있으면 하나뿐이며 없으면 최대우도추정값도 없다. 우도의 차를 정규화 함수로 정확히 적고, 모수를 바꾼 꼴과 바타차리야 계수의 식을 구해 일치성과 틀릴 확률의 어림을 얻는다. 포아송, 기하, 지수 표본에서 최대우도추정값과 그것이 없을 확률을 계산한다.
requires: [exponential-family, maximum-likelihood-estimator, consistency-of-maximum-likelihood, statistical-model, estimator-bias-and-mean-squared-error, convexity-by-derivatives, convex-function, derivative-and-monotonicity, derivative-of-inverse-function, inverse-of-strictly-monotone-function, intermediate-value-theorem, taylor-theorem, natural-logarithm, laws-of-logarithm, derivative-rules, poisson-distribution, geometric-distribution, gamma-and-beta-densities, minimum-variance-examples]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "11.2절 Main Theorems and Proofs, Theorem 11.8 (p.84); 11.3절, Example 11.15 (p.85)"
    checked: original
    note: "Theorem 11.8 은 자연모수 집합이 열린집합인 자연 꼴의 지수족(모수가 여럿이어도 된다)에서 로그우도가 순오목이고, 최대우도추정량이 있으면 하나뿐이며, 우도방정식이 자연통계량의 이론 평균과 표본평균을 같게 놓는 식이라는 것을 증명한다. 이 항목은 모수가 하나인 경우만 다루고, 그 식의 해가 없으면 최대우도추정값도 없다는 것과 우도의 차의 식 (1)의 (iii)을 더한다. Example 11.15 는 코시 밀도의 우도에 봉우리가 여럿 있을 수 있다는 것을 말한다."
  - ref: guney-theory-of-statistics
    loc: "8.3절 Example 8.14 (p.66); 11.3절 Example 11.11 (p.85); 11.4.3절 (p.87–88); 12.11절 Exercise 12.1 (p.104); 15.3절 Example 15.8 (p.124)"
    checked: original
    note: "Example 15.8 은 포아송 표본에서 로그우도의 차의 두 배를 표본평균으로 적고, 표본평균이 0 일 때의 값도 적는다. (1)의 (iii)을 포아송분포에 쓴 식이고, 예시 '로그우도가 얼마나 낮은지 재기'가 같은 양을 셈한다. Example 11.11 은 베르누이 표본에서 앞면이 한 번도 나오지 않으면 열린구간에 최대우도추정값이 없다고 적는다. 11.4.3절은 코시 밀도의 로그우도에 극대점이 둘 이상 있는 자료를 수로 보이고, 반례 '지수족이 아니면 최대우도추정값이 둘일 수 있습니다'가 이와 같은 현상을 다룬다. Example 8.14 와 Exercise 12.1 은 (4)의 (iii)의 지수분포를 다룬다."
  - ref: kolesar-eco517-lecture-notes
    loc: "6강 1절, Example 2 (p.3); 10강 1절, Example 2 (p.3)"
    checked: original
    note: "6강의 Example 2 는 지수분포의 비율의 최대우도추정량이 표본평균의 역수임을 구한다. (4)의 (iii)이다. 10강의 Example 2 는 포아송 표본의 로그우도의 차의 두 배를 적는다. (1)의 (iii)을 포아송분포에 쓴 식이다."
  - ref: statproofbook
    loc: "P/poiss-mle (Maximum likelihood estimation for Poisson-distributed data)"
    checked: original
    note: "포아송분포의 최대우도추정값이 표본평균임을 로그우도를 미분해 얻는다. (4)의 (i)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 사건, 표본의 모형 $\mathcal{X}^n$, $p^{(n)}$, $x(i)$는 [[statistical-model|통계모형과 통계량]]의 것이다. 지수족, 자연모수 집합 $\mathcal{N}(h, T)$, 정규화 함수 $K$, 자연 꼴은 [[exponential-family|지수족]]의 것이다. 최대우도추정값은 [[maximum-likelihood-estimator|최대우도추정량]]의 것이고, 바타차리야 계수 $\rho$는 [[consistency-of-maximum-likelihood|최대우도추정의 일치성]]의 것이다. 추정량과 일치한다는 말은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다.

$J \subseteq \mathcal{N}(h, T)$는 $\mathbb{R}$의 열린구간이고 $(p_\eta)$는 모수 집합이 $J$인 자연 꼴의 한 모수 지수족
$$
p_\eta(x) = h(x)\,e^{\eta T(x) - K(\eta)}
$$
이며, 모든 $\eta \in J$에서 $K''(\eta) > 0$이라 하자. 지수족의 (4)에 의해 $K$는 $J$에서 무한 번 미분가능하고 $K'(\eta) = \mathbb{E}_\eta(T)$, $K''(\eta) = \operatorname{Var}_\eta(T)$이며, $K''$의 값이 모두 양수라는 가정은 모든 $P_\eta$가 같은 경우만 뺀다. $n$은 자연수이고 $x \in \mathcal{X}^n$에서
$$
\overline{T}_n(x) = \frac{T(x(1)) + \cdots + T(x(n))}{n}
$$
으로 쓴다. $M_n(x)$는 크기 $n$인 표본의 모형에서 $x$에서의 최대우도추정값 전체의 집합이다.

**역함수.** $V = K'(J)$로 둔다. $V$는 열린구간이고 $K' : J \to V$는 순증가하는 전단사이다. 그 역함수를 $\hat\eta : V \to J$로 쓴다. 곧 $t \in V$이면 $\hat\eta(t)$는 $K'(\eta) = t$인 하나뿐인 $\eta \in J$이다. $\hat\eta$는 미분가능하고 $\hat\eta'(t) = 1/K''(\hat\eta(t))$이다.

다음이 성립한다.

1. (최대우도추정값) $x \in \mathcal{X}^n$이고 모든 $i$에서 $h(x(i)) > 0$이라 하자. $t = \overline{T}_n(x)$로 쓴다.
   - (i) $t \in V$이면 $M_n(x) = \{\hat\eta(t)\}$이다. 곧 최대우도추정값은 하나뿐이고, $\mathbb{E}_\eta(T) = t$인 $\eta$이다.
   - (ii) $t \notin V$이면 $M_n(x) = \emptyset$이다.
   - (iii) (우도의 차) $t \in V$이고 $\hat\eta = \hat\eta(t)$로 쓰면 모든 $\eta \in J$에서
     $$
     \begin{aligned}
     &\ln p_{\hat\eta}^{(n)}(x) - \ln p_\eta^{(n)}(x) \\
     &\ = n\bigl(K(\eta) - K(\hat\eta) \\
     &\qquad - K'(\hat\eta)(\eta - \hat\eta)\bigr)
     \end{aligned}
     $$
     이다. $\eta \ne \hat\eta$이면 $\eta$와 $\hat\eta$ 사이의 $\xi$가 있어 이 값은 $\tfrac{n}{2}K''(\xi)(\eta - \hat\eta)^2$이다.

   어떤 $i$에서 $h(x(i)) = 0$인 $x$ 전체의 집합은 이산형에서 확률이 $0$이고, 그런 $x$에서는 우도가 모두 $0$이며 $M_n(x) = J$이다.
2. (다른 모수) $\phi : \Lambda \to J$가 전단사이고 $q_\lambda = p_{\phi(\lambda)}$라 하자. (1)의 $x$에서, 모형 $(q_\lambda)$의 최대우도추정값은 $t \in V$이면 $\phi(\lambda) = \hat\eta(t)$인 $\lambda$ 하나뿐이고 $t \notin V$이면 없다. 특히 모수를 자연통계량의 기댓값 $\tau = K'(\eta) \in V$로 적으면 최대우도추정값은 $t \in V$일 때 $t$ 자신이다.
3. (바타차리야 계수와 일치성)
   - (i) 모든 $\eta, \eta' \in J$에서
     $$
     \begin{aligned}
     &\rho(\eta, \eta') = \exp\Bigl(K\Bigl(\frac{\eta + \eta'}{2}\Bigr) \\
     &\qquad\quad - \frac{K(\eta) + K(\eta')}{2}\Bigr)
     \end{aligned}
     $$
     이고, $\eta \ne \eta'$이면 $\rho(\eta, \eta') < 1$이다.
   - (ii) $\eta_0 \in J$이고 $\varepsilon > 0$이며 $\eta_0 - \varepsilon, \eta_0 + \varepsilon \in J$라 하자. $\overline{T}_n(x) \notin V$이거나 $|\hat\eta(\overline{T}_n(x)) - \eta_0| \ge \varepsilon$인 $x \in \mathcal{X}^n$ 전체의 집합에 포함되는 모든 사건 $A$에서
     $$
     \begin{aligned}
     P_{\eta_0}^{(n)}(A) &\le \rho(\eta_0 - \varepsilon, \eta_0)^n \\
     &\quad + \rho(\eta_0 + \varepsilon, \eta_0)^n
     \end{aligned}
     $$
     이다.
   - (iii) 자연수 $n$마다 크기 $n$인 표본의 모형에서 추정량 $W_n$이 정해져 있고, $\overline{T}_n(x) \in V$인 모든 $x$에서 $W_n(x) = \hat\eta(\overline{T}_n(x))$라 하자. $\overline{T}_n(x) \notin V$인 $x$에서의 값은 무엇이어도 된다. 그러면 $(W_n)$은 $u(\eta) = \eta$에 일치한다.
4. (예) $\bar{x} = \tfrac1n(x(1) + \cdots + x(n))$으로 쓴다.
   - (i) (포아송) $\Theta = (0, \infty)$이고 $p_\lambda$가 [[poisson-distribution|포아송분포]] $\psi_\lambda$이면, $\bar{x} > 0$일 때 $\lambda$의 최대우도추정값은 $\bar{x}$ 하나뿐이고, $\bar{x} = 0$일 때는 없다. 최대우도추정값이 없을 확률은 $e^{-n\lambda}$이다.
   - (ii) (기하) $\Theta = (0, 1)$이고 $p_\theta$가 [[geometric-distribution|기하분포]] $g_\theta$이면, $\bar{x} > 1$일 때 $\theta$의 최대우도추정값은 $1/\bar{x}$ 하나뿐이고, $\bar{x} = 1$일 때는 없다. 최대우도추정값이 없을 확률은 $\theta^n$이다.
   - (iii) (지수) $\Theta = \mathcal{X} = (0, \infty)$이고 $p_\lambda$가 비율이 $\lambda$인 [[gamma-and-beta-densities|지수밀도]] $\gamma_{1,\lambda}$이면, 모든 $x$에서 $\lambda$의 최대우도추정값은 $1/\bar{x}$ 하나뿐이다.
:::

:::english
Statistical models, discrete type, continuous type, events, and the sample model with $\mathcal{X}^n$, $p^{(n)}$, $x(i)$ are those of the entry on statistical models. Exponential families, the natural parameter set $\mathcal{N}(h, T)$, the log-partition function $K$ and the natural form are those of the entry on exponential families. Maximum likelihood estimates are those of the entry on the maximum likelihood estimator, and the Bhattacharyya coefficient $\rho$ is that of the entry on consistency of maximum likelihood estimation. Estimators and consistency are those of the entry on bias and mean squared error.

Let $J \subseteq \mathcal{N}(h, T)$ be an open interval of $\mathbb{R}$ and $(p_\eta)$ the one-parameter exponential family in natural form
$$
p_\eta(x) = h(x)\,e^{\eta T(x) - K(\eta)}
$$
with parameter space $J$, and let $K''(\eta) > 0$ for all $\eta \in J$. By (4) of the entry on exponential families, $K$ is infinitely differentiable on $J$ with $K'(\eta) = \mathbb{E}_\eta(T)$ and $K''(\eta) = \operatorname{Var}_\eta(T)$, and the assumption that all values of $K''$ are positive excludes only the case in which all $P_\eta$ are equal. Let $n$ be a natural number, and for $x \in \mathcal{X}^n$ write
$$
\overline{T}_n(x) = \frac{T(x(1)) + \cdots + T(x(n))}{n}.
$$
The set of all maximum likelihood estimates at $x$ in the model of samples of size $n$ is $M_n(x)$.

**The inverse function.** Put $V = K'(J)$. Then $V$ is an open interval and $K' : J \to V$ is a strictly increasing bijection. We write its inverse as $\hat\eta : V \to J$. That is, for $t \in V$, $\hat\eta(t)$ is the unique $\eta \in J$ with $K'(\eta) = t$. The function $\hat\eta$ is differentiable with $\hat\eta'(t) = 1/K''(\hat\eta(t))$.

The following hold.

1. (Maximum likelihood estimates) Let $x \in \mathcal{X}^n$ with $h(x(i)) > 0$ for all $i$. Write $t = \overline{T}_n(x)$.
   - (i) If $t \in V$, then $M_n(x) = \{\hat\eta(t)\}$. That is, there is exactly one maximum likelihood estimate, and it is the $\eta$ with $\mathbb{E}_\eta(T) = t$.
   - (ii) If $t \notin V$, then $M_n(x) = \emptyset$.
   - (iii) (Differences of likelihoods) If $t \in V$ and we write $\hat\eta = \hat\eta(t)$, then for every $\eta \in J$
     $$
     \begin{aligned}
     &\ln p_{\hat\eta}^{(n)}(x) - \ln p_\eta^{(n)}(x) \\
     &\ = n\bigl(K(\eta) - K(\hat\eta) \\
     &\qquad - K'(\hat\eta)(\eta - \hat\eta)\bigr).
     \end{aligned}
     $$
     If $\eta \ne \hat\eta$, there is $\xi$ between $\eta$ and $\hat\eta$ such that this value is $\tfrac{n}{2}K''(\xi)(\eta - \hat\eta)^2$.

   The set of all $x$ with $h(x(i)) = 0$ for some $i$ has probability $0$ for discrete type, and at such $x$ all likelihoods are $0$ and $M_n(x) = J$.
2. (Other parameters) Let $\phi : \Lambda \to J$ be a bijection and $q_\lambda = p_{\phi(\lambda)}$. At the points $x$ of (1), the model $(q_\lambda)$ has exactly one maximum likelihood estimate, the $\lambda$ with $\phi(\lambda) = \hat\eta(t)$, if $t \in V$, and none if $t \notin V$. In particular, if the parameter is taken to be the expected value $\tau = K'(\eta) \in V$ of the natural statistic, the maximum likelihood estimate is $t$ itself when $t \in V$.
3. (Bhattacharyya coefficients and consistency)
   - (i) For all $\eta, \eta' \in J$
     $$
     \begin{aligned}
     &\rho(\eta, \eta') = \exp\Bigl(K\Bigl(\frac{\eta + \eta'}{2}\Bigr) \\
     &\qquad\quad - \frac{K(\eta) + K(\eta')}{2}\Bigr),
     \end{aligned}
     $$
     and $\rho(\eta, \eta') < 1$ if $\eta \ne \eta'$.
   - (ii) Let $\eta_0 \in J$ and $\varepsilon > 0$ with $\eta_0 - \varepsilon, \eta_0 + \varepsilon \in J$. For every event $A$ contained in the set of all $x \in \mathcal{X}^n$ with $\overline{T}_n(x) \notin V$ or $|\hat\eta(\overline{T}_n(x)) - \eta_0| \ge \varepsilon$,
     $$
     \begin{aligned}
     P_{\eta_0}^{(n)}(A) &\le \rho(\eta_0 - \varepsilon, \eta_0)^n \\
     &\quad + \rho(\eta_0 + \varepsilon, \eta_0)^n.
     \end{aligned}
     $$
   - (iii) For each natural number $n$ let an estimator $W_n$ in the model of samples of size $n$ be given with $W_n(x) = \hat\eta(\overline{T}_n(x))$ for every $x$ with $\overline{T}_n(x) \in V$. Its values at $x$ with $\overline{T}_n(x) \notin V$ may be anything. Then $(W_n)$ is consistent for $u(\eta) = \eta$.
4. (Examples) Write $\bar{x} = \tfrac1n(x(1) + \cdots + x(n))$.
   - (i) (Poisson) If $\Theta = (0, \infty)$ and $p_\lambda$ is the Poisson distribution $\psi_\lambda$, then $\bar{x}$ is the only maximum likelihood estimate of $\lambda$ when $\bar{x} > 0$, and there is none when $\bar{x} = 0$. The probability that there is no maximum likelihood estimate is $e^{-n\lambda}$.
   - (ii) (Geometric) If $\Theta = (0, 1)$ and $p_\theta$ is the geometric distribution $g_\theta$, then $1/\bar{x}$ is the only maximum likelihood estimate of $\theta$ when $\bar{x} > 1$, and there is none when $\bar{x} = 1$. The probability that there is no maximum likelihood estimate is $\theta^n$.
   - (iii) (Exponential) If $\Theta = \mathcal{X} = (0, \infty)$ and $p_\lambda$ is the exponential density $\gamma_{1,\lambda}$ with rate $\lambda$, then $1/\bar{x}$ is the only maximum likelihood estimate of $\lambda$ for every $x$.
:::

## 직관

지수족에서 자료와 모수가 만나는 곳은 $\eta T(x)$ 한 자리뿐입니다. 크기 $n$인 표본의 로그우도에서 $\eta$에 따라 변하는 부분은 $n(\eta\,t - K(\eta))$이고, 자료는 표본평균 $t$ 하나로만 들어옵니다. $K$는 아래로 볼록하므로 $\eta\,t - K(\eta)$는 봉우리가 많아야 하나인 곡선입니다. 봉우리가 있으면 그 꼭대기에서 기울기가 $0$이고, 그 식이 $K'(\eta) = t$입니다.

$K'(\eta)$는 모수가 $\eta$일 때 $T$의 이론 평균입니다. 따라서 가장 그럴 법한 모수를 고르는 일은 이론 평균이 자료의 평균과 같아지는 모수를 고르는 일이 됩니다. 앞면이 $60$퍼센트 나왔으면 앞면 확률이 $0.6$인 동전을 고르는 것과 같은 일입니다.

이론 평균이 될 수 있는 값 전체가 $V$입니다. 자료의 평균이 $V$ 밖에 떨어지면 맞출 모수가 없고, 우도는 구간 $J$의 한쪽 끝으로 갈수록 계속 커지기만 합니다. 포아송 표본의 값이 모두 $0$이면 $\lambda$를 $0$으로 줄일수록 우도가 커지는데 $0$은 모수가 아닙니다. 이런 자료가 나올 확률은 표본이 커지면 $0$으로 갑니다.

(1)의 (iii)은 꼭대기에서 떨어진 모수의 로그우도가 얼마나 낮은지를 정확히 적습니다. $K$와 그 접선 사이의 틈에 $n$을 곱한 만큼 낮고, 꼭대기 가까이에서는 거리의 제곱에 비례합니다. 봉우리는 $n$이 커질수록 뾰족해집니다.

## 증명

:::idea
$g(\eta) = \eta t - K(\eta)$의 도함수는 $t - K'(\eta)$이고 순감소합니다. 이 도함수가 $0$이 되는 점이 있으면 그곳이 하나뿐인 꼭대기이고, 없으면 $g$는 열린구간에서 순증가하거나 순감소하므로 꼭대기가 없습니다. 일치성은 로그우도가 오목한 경우의 앞 정리를 그대로 쓴 것입니다.
:::

:::hint[힌트 1]
$\ln p_\eta^{(n)}(x)$에서 $\eta$에 따라 변하는 부분만 남겨 보세요.
:::

:::hint[힌트 2]
$t \notin V$이면 $t - K'(\eta)$는 $J$에서 $0$이 되지 않습니다. 연속함수가 구간에서 $0$이 되지 않으면 부호는 어떻게 되나요?
:::

:::hint[힌트 3]
(3)의 (i)에서 $\sqrt{p_\eta\,p_{\eta'}}$은 다시 $h\,e^{\zeta T}$에 상수를 곱한 꼴입니다. $\zeta$는 무엇인가요?
:::

:::proof
**역함수의 준비.** $K'$은 미분가능하고 $K'' > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $J$에서 순증가이고 연속이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2), (4)에 의해 $V = K'(J)$는 구간이고 $K' : J \to V$의 역함수가 있다. $J$에 가장 큰 원소와 가장 작은 원소가 없고 $K'$이 순증가이므로 $V$에도 없다. 따라서 $V$는 열린구간이다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)에 의해 $\hat\eta$는 미분가능하고 도함수는 적은 대로이다.

**1의 증명.** [[exponential-family|지수족]]의 (2)에 의해, $h_n(x) = h(x(1)) \cdots h(x(n))$으로 쓰면
$$
\begin{aligned}
&\ln p_\eta^{(n)}(x) \\
&\quad = \ln h_n(x) + n\bigl(\eta t - K(\eta)\bigr)
\end{aligned}
$$
이다. $g(\eta) = \eta t - K(\eta)$로 두면, 모든 우도가 양수이므로 $M_n(x)$는 $g$가 최댓값을 갖는 $\eta \in J$ 전체의 집합이다([[maximum-likelihood-estimator|최대우도추정량]]의 (1)의 (vi)). $g'(\eta) = t - K'(\eta)$이다.

(i), (iii): $t \in V$라 하고 $\hat\eta = \hat\eta(t)$로 쓰자. $K'(\hat\eta) = t$이므로
$$
\begin{aligned}
&g(\hat\eta) - g(\eta) \\
&\ = K(\eta) - K(\hat\eta) - K'(\hat\eta)(\eta - \hat\eta)
\end{aligned}
$$
이고, $n$을 곱하면 (iii)의 식이다. $K$는 두 번 미분가능하므로 $\eta \ne \hat\eta$이면 [[taylor-theorem|테일러 정리]]의 (3)에 의해 $\eta$와 $\hat\eta$ 사이의 $\xi$가 있어 오른쪽은 $\tfrac12K''(\xi)(\eta - \hat\eta)^2$이고 양수이다. 따라서 $g$는 $\hat\eta$에서만 최댓값을 갖는다.

(ii): $t \notin V$이면 연속함수 $g'$은 $J$에서 $0$이 되지 않는다. [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $g'$의 값은 모두 양수이거나 모두 음수이고, $g$는 순증가이거나 순감소이다. $J$는 열린구간이므로 어느 $\eta \in J$에 대해서도 양쪽에 $J$의 원소가 있고, 한쪽에서 $g$의 값이 더 크다. 따라서 $M_n(x) = \emptyset$이다.

마지막 문장: $h(x(i)) = 0$이면 모든 $\eta$에서 $p_\eta^{(n)}(x) = 0$이므로 $M_n(x) = J$이다. 이산형에서 확률이 $0$인 점들의 집합은 확률이 $0$이다.

**2의 증명.** 최대우도추정량의 (2)의 (i)에 의해 $(q_\lambda)$의 최대우도추정값 전체의 집합은 $\phi(\lambda) \in M_n(x)$인 $\lambda$ 전체이고, $\phi$는 전단사이다. $\Lambda = V$, $\phi = \hat\eta$로 두면 $\tau = K'(\phi(\tau))$가 모수이고 $\phi(\tau) = \hat\eta(t)$인 $\tau$는 $t$이다.

**3의 증명.** (i): $\zeta = (\eta + \eta')/2$는 $J$의 원소이고, 모든 점에서
$$
\begin{aligned}
&\sqrt{p_\eta\,p_{\eta'}} \\
&\quad = h\,e^{\zeta T}\,e^{-(K(\eta) + K(\eta'))/2}
\end{aligned}
$$
이다. 모형의 합을 잡으면 $\int_{\mathcal{X}} h\,e^{\zeta T} = e^{K(\zeta)}$이므로 식을 얻는다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $K$는 순볼록이므로 $\eta \ne \eta'$이면 지수가 음수이다.

(ii): [[consistency-of-maximum-likelihood|최대우도추정의 일치성]]의 (4)의 가정을 확인한다. $h(x) = 0$이면 모든 $\eta$에서 $p_\eta(x) = 0$이고, $h(x) > 0$이면 모든 $\eta$에서 $p_\eta(x) > 0$이며 $\ln p_\eta(x) = \ln h(x) + \eta T(x) - K(\eta)$의 $\eta$에 관한 이계도함수는 $-K''(\eta) < 0$이므로 오목하다(도함수로 보는 볼록의 (4)). 지수족의 (4)의 (iv)에 의해 모형은 식별가능하다. $I_\varepsilon = (\eta_0 - \varepsilon, \eta_0 + \varepsilon)$으로 쓰자. $x \in A$라 하자. 모든 $i$에서 $h(x(i)) > 0$이면 (1)에 의해 $M_n(x)$는 공집합이거나 $\hat\eta(\overline{T}_n(x)) \notin I_\varepsilon$ 하나로 이루어진다. 어떤 $i$에서 $h(x(i)) = 0$이면 $M_n(x) = J$이고 $\eta_0 + \varepsilon \in J$이므로 $M_n(x) \not\subseteq I_\varepsilon$이다. 따라서 $A$는 그 정리의 (4)의 (i)의 가정을 만족한다.

(iii): $\varepsilon_0 > 0$이고 $A$가 $\{|W_n - \eta_0| \ge \varepsilon_0\}$에 포함되는 사건이라 하자. $0 < \varepsilon \le \varepsilon_0$이고 $\eta_0 \pm \varepsilon \in J$인 $\varepsilon$을 $n$, $A$와 상관없이 잡는다. $x \in A$이면 $\overline{T}_n(x) \notin V$이거나 $|\hat\eta(\overline{T}_n(x)) - \eta_0| \ge \varepsilon$이므로 (ii)를 쓸 수 있고, (i)에 의해 오른쪽은 $A$에 따르지 않으며 $0$으로 수렴한다.

**4의 증명.** (i): 지수족의 (5)의 (ii)에 의해 $T(x) = x$, $\eta = \phi(\lambda) = \ln\lambda$, $J = \mathbb{R}$, $K(\eta) = e^\eta$이다. $K'(\eta) = K''(\eta) = e^\eta > 0$이고 $V = (0, \infty)$이며 $K'(\phi(\lambda)) = \lambda$이므로, $\bar{x} > 0$이면 (2)에 의해 $\lambda = \bar{x}$이다. $h(x) = 1/x! > 0$이므로 모든 $x$에 (1)을 쓸 수 있다. $\bar{x} = 0$인 것은 모든 $x(i)$가 $0$인 것이고 그 확률은 $(e^{-\lambda})^n$이다.

(ii): 지수족의 (5)의 (iii)에 의해 $T(x) = x$, $\eta = \phi(\theta) = \ln(1 - \theta)$, $J = (-\infty, 0)$, $K(\eta) = \eta - \ln(1 - e^\eta)$이다. $K'(\eta) = 1 + e^\eta/(1 - e^\eta) = 1/(1 - e^\eta)$이고 $K''(\eta) = e^\eta/(1 - e^\eta)^2 > 0$이다. $1 - e^\eta$는 $(0, 1)$의 값을 모두 지나므로 $V = (1, \infty)$이고, $K'(\phi(\theta)) = 1/\theta$이다. 따라서 $\bar{x} > 1$이면 $\theta = 1/\bar{x}$이다. $h(x) = 1$이고 $x(i) \ge 1$이므로 $\bar{x} = 1$인 것은 모든 $x(i)$가 $1$인 것이며 그 확률은 $\theta^n$이다.

(iii): $\gamma_{1,\lambda}(x) = e^{-\lambda x + \ln\lambda}$이므로 지수족의 (1)의 (ii)에 의해 $h(x) = 1$, $T(x) = x$, $\eta = \phi(\lambda) = -\lambda$, $K(\eta) = -\ln(-\eta)$인 지수족이고 $J = (-\infty, 0)$이다. $K'(\eta) = -1/\eta$, $K''(\eta) = 1/\eta^2 > 0$이고 $V = (0, \infty)$이며 $K'(\phi(\lambda)) = 1/\lambda$이다. 모든 $x \in (0, \infty)^n$에서 $\bar{x} \in V$이므로 $\lambda = 1/\bar{x}$이다.
:::

## 예시와 반례

:::example[기다린 횟수로 성공 확률 추정하기]
성공할 때까지 던진 횟수를 네 번 재어 $3, 1, 6, 2$를 얻었다고 합시다. $\bar{x} = 3$이므로 (4)의 (ii)에 의해 성공 확률의 최대우도추정값은 $1/3$입니다. 던진 횟수를 모두 더하면 $12$이고 그 가운데 성공이 $4$번이니, 성공의 비율과 같은 답입니다. 네 번 모두 첫 번에 성공했다면 $\bar{x} = 1$이고 최대우도추정값이 없습니다. $\theta = 1/2$이면 그럴 확률은 $1/16$입니다.
:::

:::example[로그우도가 얼마나 낮은지 재기]
포아송 표본에서 $n = 10$이고 $\bar{x} = 2$라 합시다. $\hat\lambda = 2$이고, $\lambda = 3$의 로그우도는 (1)의 (iii)에 의해 최댓값보다
$$
\begin{aligned}
&10\bigl(3 - 2 - 2(\ln 3 - \ln 2)\bigr) \\
&\quad = 10\bigl(1 - 2\ln\tfrac32\bigr)
\end{aligned}
$$
만큼 낮습니다. 약 $1.891$이고, 우도의 비로는 약 $6.6$배입니다. $\eta = \ln\lambda$이고 $K(\eta) = \lambda$, $K'(\hat\eta) = \hat\lambda$인 것을 넣은 것입니다. $n = 100$이고 $\bar{x} = 2$이면 차는 열 배인 약 $18.91$이고, 우도의 비는 $1$억 배가 넘습니다.
:::

:::example[포아송분포에서 두 모수가 겹치는 정도]
(3)의 (i)에 $K(\eta) = e^\eta$를 넣으면, $\lambda = e^\eta$, $\lambda' = e^{\eta'}$일 때
$$
\begin{aligned}
\rho &= \exp\Bigl(\sqrt{\lambda\lambda'} - \frac{\lambda + \lambda'}{2}\Bigr) \\
&= \exp\Bigl(-\frac{(\sqrt{\lambda} - \sqrt{\lambda'})^2}{2}\Bigr)
\end{aligned}
$$
입니다. $\lambda = 1$, $\lambda' = 4$이면 $e^{-1/2}$, 약 $0.607$입니다. $\lambda = 100$, $\lambda' = 103$은 차이가 똑같이 $3$이지만 $\rho$는 약 $0.989$여서 훨씬 가려내기 어렵습니다.
:::

:::counterexample[지수족이 아니면 최대우도추정값이 둘일 수 있습니다]
코시 밀도 $p_\theta(x) = \tfrac{1}{\pi(1 + (x - \theta)^2)}$에서 관측 두 개 $x = (-2, 2)$를 얻었다고 합시다. 우도는 $\pi^{-2}$을
$$
\begin{aligned}
&\bigl(1 + (2 + \theta)^2\bigr)\bigl(1 + (2 - \theta)^2\bigr) \\
&\quad = (5 + \theta^2)^2 - 16\theta^2 \\
&\quad = (\theta^2 - 3)^2 + 16
\end{aligned}
$$
으로 나눈 것입니다. 분모는 $\theta = \sqrt{3}$과 $\theta = -\sqrt{3}$에서만 가장 작으므로 최대우도추정값이 둘입니다. 우도를 미분해 $0$으로 놓으면 $\theta = 0$도 나오지만 그곳은 두 봉우리 사이의 골짜기입니다. (1)은 로그우도가 $\eta t - K(\eta)$의 꼴이라는 데서 나온 것입니다.
:::

## 확인 질문

:::check[(1)에서 J 가 닫힌구간이면 무엇이 달라지나요?]
$J = [a, b]$이고 $K$가 이것을 포함하는 열린구간에서 위의 가정을 만족한다고 합시다. $t > K'(b)$이면 $g'$이 $J$에서 양수이므로 $g$는 $b$에서 최댓값을 갖습니다. 최대우도추정값은 늘 하나 있지만, $t$가 $K'([a, b])$ 밖이면 끝점이고 그곳에서는 이론 평균과 표본평균이 같지 않습니다.
:::

:::check[최대우도추정값은 충분통계량의 함수인가요?]
$h(x(i))$가 모두 양수인 자료에서는 그렇습니다. (1)에 의해 $\overline{T}_n(x)$만으로 정해지고, $\overline{T}_n$은 [[exponential-family|지수족]]의 (2)의 자연통계량 $T_n$을 $n$으로 나눈 것입니다. 이산형에서 $T_n$은 그 항목의 (3)에 의해 충분통계량입니다.
:::

:::check[자연통계량의 기댓값을 모수로 쓰면 최대우도추정량은 불편추정량인가요?]
$\overline{T}_n$ 자체는 $\tau = K'(\eta)$의 불편추정량입니다. 모든 자료에서 $\overline{T}_n(x) \in V$이면 이것이 최대우도추정량입니다. 다른 모수로 적으면 대개 그렇지 않습니다. 지수표본에서 $n \ge 2$일 때 $\lambda$의 최대우도추정량 $1/\bar{x}$의 기댓값은 $\tfrac{n}{n-1}\lambda$입니다([[minimum-variance-examples|최소분산 불편추정량의 계산]]의 (4)의 (ii)).
:::
