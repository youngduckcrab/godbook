---
title: 확률공간과 확률변수
title_en: "Probability Spaces and Random Variables"
aliases: ["측도론적 확률공간", "𝓕-가측 확률변수", "거의 확실한 수렴", "확률변수로의 확률수렴", "상관없는 확률변수", "probability space", "random variable", "almost sure convergence", "convergence in probability to a random variable", "uncorrelated"]
kind: definition
field: probability
msc: ["60A10", "60A05", "28A20"]
level: grad
summary: "전체의 측도가 1 인 측도공간을 확률공간, 그 위의 가측인 실숫값 함수를 확률변수라 하고 기댓값과 분산을 적분으로 정한다. 이산 확률공간의 뜻과 일치하는 것, 거의 확실한 수렴과 확률수렴의 관계, 정해진 부분수열의 거의 확실한 수렴, 체비쇼프 부등식을 증명한다."
requires: [measure, sigma-algebra, sequence-of-sets, properties-of-measures, measure-zero-and-almost-everywhere, borel-cantelli-lemma, measurable-function, extended-measurable-function, operations-on-measurable-functions, integral-of-nonnegative-measurable-function, additivity-of-nonnegative-integral, termwise-integration-of-nonnegative-series, markov-inequality-and-null-integral, integrable-function-for-a-measure, linearity-of-the-measure-integral, series-in-extended-nonnegative-reals, discrete-probability-space, discrete-probability-space-is-a-measure-space, expectation, variance, covariance-and-correlation, convergence-in-probability, sum-over-a-finite-set, countably-infinite-set, indicator-function, subsequence, recursion-theorem, well-ordering-principle, limit-of-sequence, squeeze-lemma, geometric-series, archimedean-property, absolute-value]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "Definition 2.1 (p.14); Definition 1.1 (p.25), Definition 1.3 (p.26); Definition 3.1, Remark 3.2 (p.34), Proposition 3.3, Remark 3.4, Definition 3.5 (p.35); 7.1절 Definition 7.1, Definition 7.3 (p.50), Propositions 7.4–7.5 (p.51); 8절 Proposition 8.1 (p.54)"
    checked: original
    note: "출처의 번호는 장마다 다시 시작하므로 쪽을 함께 적었다. 출처는 값이 아무 가측공간에 드는 것까지 확률변수라 하고(p.25), 이 항목은 실숫값인 것만 확률변수라 한다. 출처는 확률수렴을 거리 E[|X − Y| ∧ 1] 로 다룬다(p.51). 거의 확실히 수렴하는 부분수열은 Proposition 7.5 의 진술에 있고, 그 증명은 거의 확실한 수렴과 Lᵖ 수렴에서 확률수렴을 얻는 쪽만 적는다. 이웃한 항의 거리가 2^{−k} 이하인 부분수열을 잡는 논증은 Proposition 7.4 의 완비성 증명에 있다. 이 항목은 거리를 쓰지 않고, 부분수열의 번호를 가장 작은 것으로 정해 보렐–칸텔리 보조정리로 바로 증명한다. 확률의 합이 유한하면 거의 확실히 수렴한다는 것은 Proposition 8.1(p.54)에도 있다. 둘째 확인 질문은 출처 Remark 3.2(p.34)와 같은 사실이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Definition 1.2.1 (p.3), Definition 1.4.1 (p.7); Definitions 2.2.11–2.2.13 (p.24); Example 6.1.1 (p.83–84), Definition 6.2.1 (p.84–85), Theorem 6.3.1 (p.87), Lemma 6.3.4 (p.88); Example 6.8.1 (p.97–98)"
    checked: original
    note: "확률공간, 확률변수, 분산과 공분산, 네 가지 수렴의 정의와 그 사이의 함의를 견주었다. 상관없다는 말의 정의는 p.24 의 것과 같다. 반례 '모든 점에서 0 으로 가지만 기댓값은 1 인 열'은 출처 Example 6.8.1(p.97–98)과 같은 발상이다. 출처는 [0, 1] 에서 n1_{[0,1/n]} 을 든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
측도와 측도공간은 [[measure|측도와 측도공간]]의 것이고, $\mu$-거의 어디서나는 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 것이다. 실숫값 함수의 연산과 $\mathcal{M}$-가측은 [[measurable-function|가측함수]]의 것이다. $0$ 이상인 함수의 적분은 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]], 그 밖의 적분과 적분가능은 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 것이다. 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다.

**확률공간.** $P(\Omega) = 1$인 측도공간 $(\Omega, \mathcal{F}, P)$를 **확률공간**(probability space)이라 한다. $\mathcal{F}$의 원소를 **사건**이라 하고 $P(A)$를 사건 $A$의 **확률**이라 한다. $\Omega$의 원소에 관한 문장이 $P$-거의 어디서나 성립할 때 **거의 확실히**(almost surely) 성립한다고 한다.

**확률변수.** $\mathcal{F}$-가측인 함수 $X : \Omega \to \mathbb{R}$를 $(\Omega, \mathcal{F}, P)$ 위의 **확률변수**(random variable)라 한다. 보렐 집합 $B$에 대하여 $\{X \in B\} = X^{-1}(B)$로 쓰고 그 확률을 $P(X \in B)$로 쓴다. $P(X \le c)$, $P(|X - Y| > \varepsilon)$처럼 괄호 안에 조건을 적은 것도 그 조건을 만족하는 $\omega$ 전체의 확률이다. 모든 항이 확률변수인 $\Omega$ 위의 실숫값 함수열 $(X_n)$을 **확률변수열**이라 한다.

**기댓값과 분산.** 확률변수 $X$가 $P$-적분가능하거나 모든 값이 $0$ 이상이면 $\mathbb{E}(X) = \int X\,dP$를 $X$의 **기댓값**(expected value)이라 하고, 사건 $A$에서 $\mathbb{E}(X; A) = \int_A X\,dP$로 쓴다. 적분가능하면 이 값들은 실수이고, $X \ge 0$이면 $[0, \infty]$의 원소이다. $\mathbb{E}(X^2) < \infty$일 때 $X$의 **분산이 있다**고 한다. $X$, $Y$의 분산이 있을 때
$$
\begin{aligned}
&\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mathbb{E}(X))^2\bigr), \\
&\operatorname{Cov}(X, Y) \\
&\quad = \mathbb{E}\bigl((X - \mathbb{E}(X))(Y - \mathbb{E}(Y))\bigr)
\end{aligned}
$$
를 **분산**과 **공분산**이라 하고, $\operatorname{Cov}(X, Y) = 0$이면 $X$와 $Y$가 **상관없다**고 한다. 이 수들이 정해진다는 것은 아래 (5)에 있다.

**두 가지 수렴.** $(X_n)$이 확률변수열, $X$가 확률변수라 하자. 실수열 $(X_n(\omega))$가 $X(\omega)$로 수렴한다는 것이 거의 확실히 성립할 때 $(X_n)$이 $X$로 **거의 확실히 수렴한다**고 한다. 모든 $\varepsilon > 0$에서 수열 $P(|X_n - X| > \varepsilon)$이 $0$으로 수렴할 때 $(X_n)$이 $X$로 **확률수렴한다**(converges in probability)고 한다.

다음이 성립한다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $X$, $Y$는 확률변수, $(X_n)$, $(Y_n)$은 확률변수열, $A$는 사건이다.

1. (기본 성질)
   - (i) $\Omega \ne \emptyset$이고 $0 \le P(A) \le 1$, $P(\Omega - A) = 1 - P(A)$이다.
   - (ii) 어떤 문장이 성립하는 $\omega$ 전체가 사건이면, 그 문장이 거의 확실히 성립하는 것은 정확히 그 확률이 $1$일 때이다. 확률이 $1$인 사건의 열의 교집합은 확률이 $1$이다.
   - (iii) 값이 $c$인 상수함수의 기댓값은 $c$이고 $\mathbb{E}(\chi_A) = P(A)$이다. $X$가 적분가능하거나 $X \ge 0$이면 $\mathbb{E}(X; A) = \mathbb{E}(X\chi_A)$이다.
2. (이산 확률공간) $(\Omega, m)$이 [[discrete-probability-space|이산 확률공간]]이고 $P$가 그 확률이면 $(\Omega, \mathscr{P}(\Omega), P)$는 확률공간이고 $\Omega$ 위의 모든 실숫값 함수는 확률변수이다. 이때 기댓값이 있다는 것과 그 값, $0$ 이상인 확률변수의 기댓값은 [[expectation|기댓값]]의 뜻과 같고, 분산이 있다는 것과 그 값, 공분산은 [[variance|분산]]과 [[covariance-and-correlation|공분산과 상관계수]]의 뜻과 같다.
3. (극한) $(X_n(\omega))$가 수렴하는 $\omega$ 전체 $C$는 사건이고, $C$에서는 $\lim_{n \to \infty} X_n(\omega)$, $\Omega - C$에서는 $0$을 값으로 하는 함수는 확률변수이다. $P(C) = 1$이면 $(X_n)$은 이 확률변수로 거의 확실히 수렴한다.
4. (확률수렴)
   - (i) $(X_n)$이 $X$로 거의 확실히 수렴하면 확률수렴한다.
   - (ii) $(X_n)$이 $X$로 확률수렴하면 거의 확실히 $X$로 수렴하는 부분수열 $(X_{k_j})$가 있다. 첨자열로는 $k_1 = \min K_1$, $k_{j+1} = \min\{k \in K_{j+1} : k > k_j\}$를 쓸 수 있다. 여기서 $K_j$는 $P(|X_k - X| > 2^{-j}) < 2^{-j}$인 자연수 $k$ 전체이다.
   - (iii) $(X_n)$이 $X$로 확률수렴하는 것은 정확히 $(X_n)$의 모든 부분수열이 거의 확실히 $X$로 수렴하는 부분수열을 가질 때이다.
   - (iv) $(X_n)$이 $X$로 확률수렴할 때, $Y$로도 확률수렴하는 것은 정확히 거의 확실히 $X = Y$일 때이다.
   - (v) 모든 $X_n - X$가 적분가능하고 $\mathbb{E}(|X_n - X|)$가 $0$으로 수렴하면 $(X_n)$은 $X$로 확률수렴한다.
   - (vi) $(X_n)$이 $X$로, $(Y_n)$이 $Y$로 확률수렴하고 $a$, $b$가 실수이면 $(aX_n + bY_n)$은 $aX + bY$로 확률수렴한다.
   - (vii) (2)의 확률공간에서 $X$가 값이 $c$인 상수함수이면, $(X_n)$이 $X$로 확률수렴한다는 것은 [[convergence-in-probability|확률수렴]]의 뜻으로 $X_n$이 $c$로 확률수렴한다는 것과 같다.
5. (분산) $X$, $Y$의 분산이 있고 $a$, $b$가 실수이며 $\varepsilon > 0$이라 하자.
   - (i) $X$, $Y$, $XY$는 적분가능하고 $aX + bY$의 분산이 있다.
   - (ii) $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$이고 $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y)$이다.
   - (iii) $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$이고
     $$
     \begin{aligned}
     &\operatorname{Var}(X + Y) \\
     &\quad = \operatorname{Var}(X) + \operatorname{Var}(Y) \\
     &\qquad + 2\operatorname{Cov}(X, Y)
     \end{aligned}
     $$
     이다.
   - (iv) (체비쇼프 부등식) $\varepsilon^2\,P(|X - \mathbb{E}(X)| \ge \varepsilon) \le \operatorname{Var}(X)$이다.
:::

:::english
A **probability space** is a measure space $(\Omega, \mathcal{F}, P)$ with $P(\Omega) = 1$. Elements of $\mathcal{F}$ are **events**, and $P(A)$ is the **probability** of $A$. A statement about points of $\Omega$ holds **almost surely** if it holds $P$-almost everywhere. A **random variable** is an $\mathcal{F}$-measurable function $X : \Omega \to \mathbb{R}$; we write $\{X \in B\} = X^{-1}(B)$ for Borel $B$ and $P(X \in B)$ for its probability, and similarly $P(X \le c)$ and so on. A sequence of real functions on $\Omega$ all of whose terms are random variables is a **sequence of random variables**. If $X$ is integrable or nonnegative, its **expected value** is $\mathbb{E}(X) = \int X\,dP$, and $\mathbb{E}(X; A) = \int_A X\,dP$; these are real numbers in the first case and elements of $[0, \infty]$ in the second. We say that $X$ **has a variance** if $\mathbb{E}(X^2) < \infty$. If $X$ and $Y$ have variances, $\operatorname{Var}(X) = \mathbb{E}((X - \mathbb{E}(X))^2)$ and $\operatorname{Cov}(X, Y) = \mathbb{E}((X - \mathbb{E}(X))(Y - \mathbb{E}(Y)))$ are the **variance** and the **covariance**, and $X$, $Y$ are **uncorrelated** if $\operatorname{Cov}(X, Y) = 0$. The sequence $(X_n)$ converges to $X$ **almost surely** if $X_n(\omega) \to X(\omega)$ holds almost surely, and **in probability** if $P(|X_n - X| > \varepsilon) \to 0$ for every $\varepsilon > 0$.

Let $(\Omega, \mathcal{F}, P)$ be a probability space, $X, Y$ random variables, $(X_n), (Y_n)$ sequences of random variables, and $A$ an event.

1. (i) $\Omega \ne \emptyset$, $0 \le P(A) \le 1$ and $P(\Omega - A) = 1 - P(A)$. (ii) If the set where a statement holds is an event, the statement holds almost surely if and only if that event has probability $1$; the intersection of a sequence of events of probability $1$ has probability $1$. (iii) The constant $c$ has expected value $c$, and $\mathbb{E}(\chi_A) = P(A)$. If $X$ is integrable or nonnegative, $\mathbb{E}(X; A) = \mathbb{E}(X\chi_A)$.
2. If $(\Omega, m)$ is a discrete probability space with probability $P$, then $(\Omega, \mathscr{P}(\Omega), P)$ is a probability space and every real function on $\Omega$ is a random variable. Existence and value of expectations, expectations of nonnegative random variables, existence and value of variances, and covariances agree with those defined for discrete probability spaces.
3. The set $C$ of all $\omega$ for which $(X_n(\omega))$ converges is an event, and the function equal to $\lim_n X_n(\omega)$ on $C$ and to $0$ on $\Omega - C$ is a random variable. If $P(C) = 1$, then $(X_n)$ converges almost surely to it.
4. (i) Almost sure convergence implies convergence in probability. (ii) If $(X_n)$ converges to $X$ in probability, some subsequence $(X_{k_j})$ converges to $X$ almost surely. One may take $k_1 = \min K_1$ and $k_{j+1} = \min\{k \in K_{j+1} : k > k_j\}$, where $K_j$ is the set of all $k$ with $P(|X_k - X| > 2^{-j}) < 2^{-j}$. (iii) $(X_n)$ converges to $X$ in probability if and only if every subsequence of $(X_n)$ has a subsequence converging to $X$ almost surely. (iv) If $(X_n)$ converges to $X$ in probability, it converges to $Y$ in probability if and only if $X = Y$ almost surely. (v) If all $X_n - X$ are integrable and $\mathbb{E}(|X_n - X|) \to 0$, then $(X_n)$ converges to $X$ in probability. (vi) If $(X_n)$ and $(Y_n)$ converge in probability to $X$ and $Y$, then $(aX_n + bY_n)$ converges in probability to $aX + bY$ for real $a$, $b$. (vii) On the space of (2), if $X$ is the constant $c$, convergence of $(X_n)$ to $X$ in probability is the same as convergence of $X_n$ to $c$ in probability in the sense of the discrete theory.
5. Let $X$, $Y$ have variances, $a, b \in \mathbb{R}$ and $\varepsilon > 0$. (i) $X$, $Y$ and $XY$ are integrable and $aX + bY$ has a variance. (ii) $\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2$ and $\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)$. (iii) $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$ and $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$. (iv) (Chebyshev) $\varepsilon^2 P(|X - \mathbb{E}(X)| \ge \varepsilon) \le \operatorname{Var}(X)$.
:::

## 직관

이산 확률공간에서는 결과 하나하나의 확률을 먼저 정하고 그것을 더해 사건의 확률을 얻었습니다. 확률공간은 순서를 바꿉니다. 사건의 확률이 먼저이고, 결과 하나의 확률은 모두 $0$이어도 됩니다. 저울에 모래를 달 때 알갱이 하나의 무게는 읽히지 않아도 한 줌의 무게는 읽히는 것과 비슷합니다. 대신 무게를 달 수 있는 줌이 어떤 것인지를 $\mathcal{F}$로 적어 둡니다.

$\mathcal{F}$는 확률을 줄 집합의 목록이면서, 이 강의에서는 알고 있는 정보의 목록 노릇도 합니다. 확률변수가 $\mathcal{F}$-가측이라는 조건은 $X \le c$인지 아닌지를 그 목록 안에서 답할 수 있다는 뜻입니다.

확률수렴은 번호마다 어긋난 결과의 확률이 작다는 말이고, 거의 확실한 수렴은 결과를 하나 붙잡고 끝까지 따라가도 어긋나지 않는다는 말입니다. 번호마다 어긋나는 결과가 달라질 수 있어서 앞의 것이 뒤의 것보다 약합니다. 그러나 어긋날 확률이 아주 빨리 줄어드는 번호들만 골라내면 보렐–칸텔리 보조정리가 둘을 이어 줍니다.

## 증명

:::idea
(1), (3), (5)는 측도와 적분의 성질을 $P(\Omega) = 1$에 쓴 것이다. (2)는 함수를 한 점에서만 $0$이 아닌 조각들의 합으로 쓰고 항별로 적분한다. (4)에서는 $|X_n - X| > \varepsilon$인 일이 끝없이 일어나는 사건을 본다. 거의 확실히 수렴하면 이 사건의 확률이 $0$이고, 거꾸로 예외의 확률의 합이 유한한 부분수열에서는 보렐–칸텔리 보조정리가 수렴을 준다.
:::

:::hint
(4)의 (i)에서는 $\{|X_n - X| > \varepsilon\}$ 하나가 아니라 $n$ 이후의 것을 모두 합친 사건을 보라. 이 사건들은 감소한다.
:::

:::hint
(4)의 (iii)에서 확률수렴하지 않는다고 하면, 어떤 $\varepsilon$과 $\delta > 0$에서 $P(|X_n - X| > \varepsilon) \ge \delta$인 번호가 끝없이 많다. 그 번호를 크기순으로 모은 부분수열을 보라.
:::

:::proof
**(1)** $P(\emptyset) = 0 \ne 1 = P(\Omega)$이므로 $\Omega \ne \emptyset$이다. (i)의 나머지는 [[measure|측도와 측도공간]]의 (2)이다. (ii)의 첫 문장은 (i)과 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 (2)의 (i)이다. 사건 $A_n$의 확률이 모두 $1$이면 $\Omega - A_n$의 확률은 $0$이고, [[sequence-of-sets|집합열]]의 (4)에 의해 $\Omega - \bigcap_{n=1}^{\infty} A_n$은 이들의 합집합이므로 그 항목의 (1)의 (ii)에 의해 확률이 $0$이다. (iii)의 처음 둘은 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (6)의 (i)이고, 마지막 등식은 $X \ge 0$일 때 가측집합 위의 적분의 정의, 적분가능할 때 그 항목의 (5)의 (i)이다.

**(2)** [[discrete-probability-space-is-a-measure-space|이산 확률공간과 측도공간]]의 (1)에 의해 $(\Omega, \mathscr{P}(\Omega), P)$는 $P(\Omega) = 1$인 측도공간이고, $\Omega$의 모든 부분집합이 사건이므로 모든 실숫값 함수가 가측이다. $X \ge 0$이라 하자. $\omega \in \Omega$이면 $X\chi_{\{\omega\}}$의 적분은 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]]의 (5)에 의해 $X(\omega)\,P(\{\omega\}) = X(\omega)\,m(\omega)$이다. $\Omega$가 가산 무한이면 전단사 $e : \mathbb{N} \to \Omega$를 하나 잡는다. 점마다 $X = \sum_{k=1}^{\infty} X\chi_{\{e(k)\}}$이므로 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해
$$
\int X\,dP = \sum_{k=1}^{\infty} X(e(k))\,m(e(k))
$$
이고, 오른쪽은 [[expectation|기댓값]]의 (3)의 (i)에 의해 그 항목의 $\mathbb{E}(X)$이다. $\Omega$가 유한집합이면 원소를 $e(1), \dots, e(N)$으로 늘어놓고 [[additivity-of-nonnegative-integral|0 이상인 함수의 적분의 덧셈]]의 (3)과 기댓값의 (3)의 (iii)을 쓰면 같은 결론을 얻는다. 일반적인 $X$에서는 이것을 $|X|$, $X^+$, $X^-$에 쓴다. 기댓값이 있다는 두 뜻은 모두 $\mathbb{E}(|X|) < \infty$이고, 값은 둘 다 $\mathbb{E}(X^+) - \mathbb{E}(X^-)$이다(기댓값의 (2)). 분산이 있다는 두 뜻은 모두 $\mathbb{E}(X^2) < \infty$이고, 분산과 공분산은 같은 식의 기댓값이므로 일치한다.

**(3)** [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)의 (i)과 (iii)이다. 마지막 문장은 $C$의 점에서 수렴한다는 것과 (1)의 (ii)에서 나온다.

**(4)** (i) $\varepsilon > 0$이라 하고 $B_n = \bigcup_{k=n}^{\infty} \{|X_k - X| > \varepsilon\}$로 두자. $(B_n)$은 감소하고, $\bigcap_{n=1}^{\infty} B_n$의 점에서는 $|X_k(\omega) - X(\omega)| > \varepsilon$인 $k$가 끝없이 많아 $(X_n(\omega))$가 $X(\omega)$로 수렴하지 않는다. 따라서 이 교집합의 확률은 $0$이고, [[properties-of-measures|측도의 연속성]]의 (2)의 (ii)에 의해 $P(B_n)$은 $0$으로 수렴한다. $0 \le P(|X_n - X| > \varepsilon) \le P(B_n)$이므로 [[squeeze-lemma|조임 정리]]로 끝난다.

(ii) 확률수렴하므로 각 $K_j$는 어떤 번호 이상의 자연수를 모두 원소로 갖는다. 그래서 최소 원소로 적은 $k_1$, $k_{j+1}$이 정해지고, [[recursion-theorem|재귀 정리]]로 얻은 $(k_j)$는 첨자열이다. $E_j = \{|X_{k_j} - X| > 2^{-j}\}$로 두면 $\sum_{j=1}^{\infty} P(E_j) \le \sum_{j=1}^{\infty} 2^{-j} = 1$이다. [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)의 (ii)에 의해 거의 확실히, 어떤 $M$ 이상의 모든 $j$에서 $|X_{k_j}(\omega) - X(\omega)| \le 2^{-j}$이다. 이런 $\omega$에서 $(X_{k_j}(\omega))$는 $X(\omega)$로 수렴한다.

(iii) 확률수렴하는 열의 부분수열은 [[subsequence|부분수열]]의 (3)을 수열 $P(|X_n - X| > \varepsilon)$에 써서 다시 확률수렴하므로 (ii)를 쓰면 된다. 거꾸로 확률수렴하지 않는다고 하자. 그러면 $\varepsilon, \delta > 0$이 있어 $P(|X_n - X| > \varepsilon) \ge \delta$인 $n$이 끝없이 많다. 그런 $n$을 작은 것부터 늘어놓은 첨자열을 $(n_i)$라 하면, $(X_{n_i})$의 어떤 부분수열도 $X$로 확률수렴하지 않고, (i)에 의해 거의 확실히 수렴하지도 않는다.

(iv) 거의 확실히 $X = Y$이면 $\{|X_n - X| > \varepsilon\}$과 $\{|X_n - Y| > \varepsilon\}$은 확률이 $0$인 집합 밖에서 같으므로 확률이 같다. 거꾸로 $Y$로도 확률수렴한다고 하자. $\varepsilon > 0$이면 모든 $n$에서
$$
\begin{aligned}
&\{|X - Y| > 2\varepsilon\} \subseteq \{|X_n - X| > \varepsilon\} \\
&\qquad \cup \{|X_n - Y| > \varepsilon\}
\end{aligned}
$$
이므로 $P(|X - Y| > 2\varepsilon) = 0$이다. $\varepsilon = 1/(2k)$로 두고 모든 자연수 $k$에 대한 합집합을 취하면 $P(X \ne Y) = 0$이다.

(v) [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (1)에 의해 $\varepsilon\,P(|X_n - X| > \varepsilon) \le \mathbb{E}(|X_n - X|)$이다.

(vi) $\varepsilon > 0$이라 하고 $t = \varepsilon/(|a| + |b| + 1)$로 두자. $|X_n - X| \le t$이고 $|Y_n - Y| \le t$인 점에서는 $|aX_n + bY_n - aX - bY| \le (|a| + |b|)t < \varepsilon$이다. 따라서 $P(|aX_n + bY_n - aX - bY| > \varepsilon)$은 $P(|X_n - X| > t) + P(|Y_n - Y| > t)$ 이하이고 $0$으로 수렴한다.

(vii) 그 항목의 정의는 $P(|X_n - c| \ge \varepsilon)$을 쓰는데, 그 항목의 (1)의 (i)에 의해 $\ge$를 $>$로 바꾸어도 같은 뜻이다.

**(5)** 모든 점에서 $|X| \le 1 + X^2$, $|XY| \le X^2 + Y^2$이고
$$
(aX + bY)^2 \le 2a^2X^2 + 2b^2Y^2
$$
이다. 오른쪽은 모두 적분가능하므로 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (3)의 (ii)에 의해 (i)이 성립한다. 상수함수는 분산이 있으므로 $X - \mathbb{E}(X)$와 $aX + b$도 분산이 있고, 분산과 공분산은 실수로 정해진다. $\mu = \mathbb{E}(X)$, $\nu = \mathbb{E}(Y)$로 두면 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (1), (2)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((X - \mu)(Y - \nu)\bigr) \\
&\quad = \mathbb{E}(XY) - \nu\mu - \mu\nu + \mu\nu \\
&\quad = \mathbb{E}(XY) - \mu\nu
\end{aligned}
$$
이다. $Y = X$로 두면 분산의 식이다. (iii)은 $aX + b - \mathbb{E}(aX + b) = a(X - \mu)$와 $X + Y - \mathbb{E}(X + Y) = (X - \mu) + (Y - \nu)$를 제곱해 기댓값을 취한 것이다. (iv)는 $(X - \mu)^2$과 $t = \varepsilon^2$에 마르코프 부등식을 쓴 것이다. 두 사건 $\{|X - \mu| \ge \varepsilon\}$과 $\{(X - \mu)^2 \ge \varepsilon^2\}$은 같다.
:::

## 예시와 반례

:::counterexample[홀짝만 아는 확률공간에서 확률변수가 아닌 주사위의 눈]
$\Omega = \{1, \dots, 6\}$, $\mathcal{F} = \{\emptyset, \{1, 3, 5\}, \{2, 4, 6\}, \Omega\}$이고 두 가운데 집합의 확률이 $1/2$인 확률공간을 생각합시다. 눈을 그대로 적은 $X(\omega) = \omega$는 $\{X \le 1\} = \{1\}$이 $\mathcal{F}$의 원소가 아니므로 확률변수가 아닙니다. 홀수이면 $1$, 짝수이면 $0$인 함수는 확률변수이고 그 기댓값은 $1/2$입니다. 같은 집합 위의 함수라도 $\mathcal{F}$에 따라 확률변수인지가 달라집니다.
:::

:::counterexample[모든 점에서 0 으로 가지만 기댓값은 1 인 열]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$인 이산 확률공간에서 $X_n = 2^n\chi_{\{n\}}$이라 합시다. $\omega$를 정하면 $n > \omega$인 모든 $n$에서 $X_n(\omega) = 0$이므로 $(X_n)$은 모든 점에서, 따라서 거의 확실히 $0$으로 수렴하고, (4)의 (i)에 의해 확률수렴도 합니다. 그러나 (1)의 (iii)에 의해 $\mathbb{E}(X_n) = 2^n \cdot 2^{-n} = 1$입니다. (4)의 (v)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$\Omega$가 가산이고 $\mathcal{F} = \mathscr{P}(\Omega)$이면 확률수렴하는 열은 거의 확실히 수렴하는가?]
그렇습니다. $P(\{\omega\}) = p > 0$인 점 $\omega$를 봅시다. $\varepsilon > 0$이면 어떤 번호부터 $P(|X_n - X| > \varepsilon) < p$이므로 $\omega$는 그 사건에 들지 않고, $|X_n(\omega) - X(\omega)| \le \varepsilon$입니다. 따라서 이런 점에서는 모두 수렴합니다. $P(\{\omega\}) = 0$인 점은 가산 개이므로 그 전체의 확률은 $0$입니다.
:::

:::check[$\operatorname{Var}(X) = 0$이면 $X$는 상수함수인가?]
거의 확실히 상수일 뿐입니다. (5)의 (iv)에 의해 모든 $\varepsilon > 0$에서 $P(|X - \mathbb{E}(X)| \ge \varepsilon) = 0$이므로 거의 확실히 $X = \mathbb{E}(X)$입니다. 확률이 $0$인 점에서는 다른 값을 가져도 됩니다. 이를테면 $\Omega = \{1, 2\}$, $P(\{1\}) = 1$, $P(\{2\}) = 0$에서 $X(\omega) = \omega$의 분산은 $0$입니다.
:::
