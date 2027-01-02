---
title: 최대우도추정의 일치성
title_en: Consistency of Maximum Likelihood Estimation
aliases: [최대우도추정량의 일치성, 바타차리야 계수, 우도 비교의 어림, consistency of the MLE, Bhattacharyya coefficient]
kind: theorem
field: statistics
msc: ["62F12"]
level: undergrad
summary: 식별가능한 통계모형에서 표본이 커질 때 최대우도추정값이 참 모수로 모이는 것을 세 경우에 증명한다. 모수가 유한 개인 경우, 우도가 모수의 연속함수일 때 참 모수 가까이에 우도의 극대점이 있는 것, 로그우도가 오목한 경우이다. 참이 아닌 모수의 우도가 참 모수의 우도 이상일 확률이 1 보다 작은 수의 거듭제곱들의 합 이하라는 어림 하나에서 모두 나온다. 모수 집합이 크면 식별가능한 것만으로는 모자란다는 반례를 든다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, fisher-information, maximum-likelihood-estimator, extended-nonnegative-reals, integral-on-an-open-set, probability-density-on-an-open-set, square-root-exists, power-function-is-continuous, finite-product-of-reals, finite-sum-of-reals, geometric-sequence-limit, extreme-value-theorem, interior-extremum, interval, continuous-function, convex-function, slope-inequalities-for-convex-functions, natural-logarithm, laws-of-logarithm, binomial-distribution, gamma-and-beta-densities, geometric-series, minimum-of-a-convex-function]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "12.2절 Consistency, Lemma 12.4 (p.90–91), Theorem 12.5 (p.91); 11.5절 Comments and Notes, Remark 11.16 (p.87)"
    checked: original
    note: "Theorem 12.5 는 식별가능하고 모수 집합이 콤팩트이며 로그우도가 모수에 관해 연속이고 그 절댓값의 상한의 기댓값이 유한할 때, 하나의 공간 위의 표본에서 최대우도추정량이 거의 확실하게 참 모수로 수렴한다는 것을 증명한다. 증명은 Lemma 12.4 의 로그우도의 평균에 관한 부등식과 강한 큰 수의 법칙, 유한 부분덮개를 쓴다. 이 항목은 그 정리를 증명하지 않는다. 이 항목에서는 표본의 크기마다 확률공간이 따로 있고 하나의 공간 위의 무한 독립열을 쓰지 않으므로 확률수렴의 꼴로 바꾸고, 로그 대신 제곱근을 써서 로그우도의 적분가능성을 가정하지 않는 세 경우를 증명한다. 출처의 두 절은 우도의 비의 로그의 평균을 쓰고, 이 항목의 (1)은 우도의 비의 제곱근의 평균인 바타차리야 계수를 쓴다. Remark 11.16 은 우도가 유계가 아니거나 모수의 개수가 표본과 함께 늘 때 최대우도추정이 실패하는 예를 든다. 이 항목의 반례에서는 모수 집합이 표본의 크기와 상관없이 정해져 있다."
  - ref: guney-theory-of-statistics
    loc: "11.3절 Example 11.11, 11.15 (p.85); 11.5절 Remark 11.17 (p.88); 11.7절 Exercise 11.4 (p.89, 풀이 p.227)"
    checked: original
    note: "Example 11.11 은 앞면이 한 번도 나오지 않은 자료에서 열린구간 위의 최대우도추정값이 없음을 말하고, 예시 '최대우도추정값이 없는 자료가 있어도 됩니다'가 같은 현상을 다룬다. Example 11.15 는 코시 밀도의 우도에 극대점이 여럿일 수 있다고 적고, 확인 질문 '(3)에서 찾은 극대점은 최대우도추정값인가요?'가 이와 이어진다. Remark 11.17 은 로그우도의 평균의 차가 쿨백–라이블러 발산이고 0 이상이라고 적는다. Exercise 11.4 는 모수의 개수가 표본과 함께 느는 네이만–스콧 모형에서 분산의 최대우도추정량이 분산의 절반으로 가는 것을 모의실험으로 보게 한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "6강 1절 Consistency and asymptotic normality, Theorem 1 (p.2), Example 2 (p.3), Example 5 (p.4–5)"
    checked: original
    note: "Theorem 1 은 식별가능성, 연속성, 콤팩트인 모수 집합과 적분가능성 아래 최대우도추정량이 확률수렴의 뜻으로 일치함을 적고 증명의 개요를 준다. Example 2 는 지수분포의 비율의 최대우도추정량이 표본평균의 역수임을 구하고, 예시 '지수분포의 비율'이 같은 추정량을 다룬다. Example 5 는 모수의 개수가 표본과 함께 늘어 일치하지 않는 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 사건, $P_\theta$, 식별가능, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $P_\theta^{(n)}$, $x(i)$, 모형의 합 $\int_{\mathcal{X}}$는 [[statistical-model|통계모형과 통계량]]의 것이다. 추정량과 일치한다는 말은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 우도함수와 최대우도추정량은 [[maximum-likelihood-estimator|최대우도추정량]]의 것이고, 크기 $n$인 표본의 모형에서 $x \in \mathcal{X}^n$에서의 최대우도추정값 전체의 집합을 $M_n(x)$로 쓴다. 극대는 [[interior-extremum|극값에서 미분계수는 0 이다]]의 것이고, 오목은 [[convex-function|볼록함수]]의 것이다. $(p_\theta)$는 통계모형이고 $\theta_0 \in \Theta$이다.

**바타차리야 계수.** $\theta, \theta' \in \Theta$에 대하여
$$
\rho(\theta, \theta') = \int_{\mathcal{X}} \sqrt{p_\theta\,p_{\theta'}}
$$
을 $\theta$와 $\theta'$의 **바타차리야 계수**(Bhattacharyya coefficient)라 한다. 연속형에서 $\sqrt{p_\theta\,p_{\theta'}}$은 상자마다 적분가능하다(아래 증명). $\rho(\theta, \theta') = \rho(\theta', \theta)$이다.

다음이 성립한다. $n$은 자연수이다.

1. (우도 비교의 어림)
   - (i) $0 \le \rho(\theta, \theta') \le 1$이고, $\rho(\theta, \theta') = 1$인 것은 정확히 $P_\theta = P_{\theta'}$일 때이다.
   - (ii) 크기 $n$인 표본의 모형에서 $\theta$와 $\theta'$의 바타차리야 계수는 $\rho(\theta, \theta')^n$이다.
   - (iii) $F$가 $\Theta - \{\theta_0\}$의 유한 부분집합이고 $A \subseteq \mathcal{X}^n$가 사건이라 하자. 모든 $x \in A$에 대하여 $p_\theta^{(n)}(x) \ge p_{\theta_0}^{(n)}(x)$인 $\theta \in F$가 있으면
     $$
     P_{\theta_0}^{(n)}(A) \le \sum_{\theta \in F} \rho(\theta, \theta_0)^n
     $$
     이다.
2. (모수가 유한 개인 경우) $\Theta$가 유한집합이고 모형이 식별가능하다고 하자.
   - (i) $A$가 $\{x \in \mathcal{X}^n : M_n(x) \ne \{\theta_0\}\}$에 포함되는 사건이면
     $$
     P_{\theta_0}^{(n)}(A) \le \sum_{\theta \in \Theta - \{\theta_0\}} \rho(\theta, \theta_0)^n
     $$
     이고, 오른쪽은 $n$이 커질 때 $0$으로 수렴한다.
   - (ii) $u : \Theta \to \mathbb{R}$가 함수이고, 자연수 $n$마다 크기 $n$인 표본의 모형의 최대우도추정량 $\hat\theta_n$이 정해져 있다고 하자. 연속형에서는 $u \circ \hat\theta_n$이 모두 추정량이라고 한다. 그러면 $(u \circ \hat\theta_n)$은 $u$에 일치한다.
3. (참 모수 가까이의 극대점) $\Theta$가 $\mathbb{R}$의 열린구간이고, 모든 $x \in \mathcal{X}$에서 $\theta$에서의 값이 $p_\theta(x)$인 함수가 연속이며, 모형이 식별가능하다고 하자. $\varepsilon > 0$이고 $\theta_0 - \varepsilon, \theta_0 + \varepsilon \in \Theta$라 하고 $J = (\theta_0 - \varepsilon, \theta_0 + \varepsilon)$으로 두자. 크기 $n$인 표본의 모형의 우도함수가 $J$의 어떤 점에서 극대이고 그 점에서 값이 양수인 $x$ 전체의 집합을 $G$라 하자. $A$가 $\mathcal{X}^n - G$에 포함되는 사건이면
   $$
   \begin{aligned}
   P_{\theta_0}^{(n)}(A) &\le \rho(\theta_0 - \varepsilon, \theta_0)^n \\
   &\quad + \rho(\theta_0 + \varepsilon, \theta_0)^n
   \end{aligned}
   $$
   이고 오른쪽은 $n$이 커질 때 $0$으로 수렴한다. 모형에 [[fisher-information|점수]] $(s_\theta)$가 있으면, $x \in G$일 때 $s_\theta(x(1)) + \cdots + s_\theta(x(n)) = 0$인 $\theta \in J$가 있다.
4. (로그우도가 오목한 경우) $\Theta$가 $\mathbb{R}$의 열린구간이고 모형이 식별가능하며, 모든 $x \in \mathcal{X}$에 대하여 다음 둘 가운데 하나가 성립한다고 하자. 모든 $\theta$에서 $p_\theta(x) = 0$이다. 또는 모든 $\theta$에서 $p_\theta(x) > 0$이고 $\theta$에서의 값이 $\ln p_\theta(x)$인 함수가 오목하다.
   - (i) $\varepsilon$, $J$가 (3)에서와 같고, $A$가 $M_n(x) = \emptyset$이거나 $M_n(x) \not\subseteq J$인 $x$ 전체의 집합에 포함되는 사건이면, (3)의 부등식이 성립한다.
   - (ii) 자연수 $n$마다 크기 $n$인 표본의 모형에서 추정량 $W_n$이 정해져 있고, $M_n(x) \ne \emptyset$인 모든 $x$에서 $W_n(x) \in M_n(x)$라 하자. $M_n(x) = \emptyset$인 $x$에서 $W_n(x)$는 아무 실수여도 된다. 그러면 $(W_n)$은 $u(\theta) = \theta$에 일치한다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, events, $P_\theta$, identifiability, the sample model with $\mathcal{X}^n$, $p_\theta^{(n)}$, $P_\theta^{(n)}$, $x(i)$, and the model sum $\int_{\mathcal{X}}$ are those of the entry on statistical models. Estimators and consistency are those of the entry on bias and mean squared error. Likelihood functions and maximum likelihood estimators are those of the entry on the maximum likelihood estimator, and in the model of samples of size $n$ the set of all maximum likelihood estimates at $x \in \mathcal{X}^n$ is written $M_n(x)$. Local maxima are those of the entry on interior extrema, and concavity is that of the entry on convex functions. $(p_\theta)$ is a statistical model and $\theta_0 \in \Theta$.

**The Bhattacharyya coefficient.** For $\theta, \theta' \in \Theta$,
$$
\rho(\theta, \theta') = \int_{\mathcal{X}} \sqrt{p_\theta\,p_{\theta'}}
$$
is called the **Bhattacharyya coefficient** of $\theta$ and $\theta'$. For continuous type $\sqrt{p_\theta\,p_{\theta'}}$ is integrable on every box (see the proof below). We have $\rho(\theta, \theta') = \rho(\theta', \theta)$.

The following hold. Here $n$ is a natural number.

1. (Estimates for comparing likelihoods)
   - (i) $0 \le \rho(\theta, \theta') \le 1$, and $\rho(\theta, \theta') = 1$ exactly when $P_\theta = P_{\theta'}$.
   - (ii) In the model of samples of size $n$ the Bhattacharyya coefficient of $\theta$ and $\theta'$ is $\rho(\theta, \theta')^n$.
   - (iii) Let $F$ be a finite subset of $\Theta - \{\theta_0\}$ and $A \subseteq \mathcal{X}^n$ an event. If for every $x \in A$ there is $\theta \in F$ with $p_\theta^{(n)}(x) \ge p_{\theta_0}^{(n)}(x)$, then
     $$
     P_{\theta_0}^{(n)}(A) \le \sum_{\theta \in F} \rho(\theta, \theta_0)^n.
     $$
2. (Finitely many parameters) Let $\Theta$ be a finite set and the model identifiable.
   - (i) If $A$ is an event contained in $\{x \in \mathcal{X}^n : M_n(x) \ne \{\theta_0\}\}$, then
     $$
     P_{\theta_0}^{(n)}(A) \le \sum_{\theta \in \Theta - \{\theta_0\}} \rho(\theta, \theta_0)^n,
     $$
     and the right-hand side converges to $0$ as $n$ grows.
   - (ii) Let $u : \Theta \to \mathbb{R}$ be a function, and for each natural number $n$ let a maximum likelihood estimator $\hat\theta_n$ of the model of samples of size $n$ be given. For continuous type suppose that all $u \circ \hat\theta_n$ are estimators. Then $(u \circ \hat\theta_n)$ is consistent for $u$.
3. (A local maximum near the true parameter) Let $\Theta$ be an open interval of $\mathbb{R}$, let the function with value $p_\theta(x)$ at $\theta$ be continuous for every $x \in \mathcal{X}$, and let the model be identifiable. Let $\varepsilon > 0$ with $\theta_0 - \varepsilon, \theta_0 + \varepsilon \in \Theta$, and put $J = (\theta_0 - \varepsilon, \theta_0 + \varepsilon)$. Let $G$ be the set of all $x$ such that the likelihood function of the model of samples of size $n$ has a local maximum at some point of $J$ with a positive value there. If $A$ is an event contained in $\mathcal{X}^n - G$, then
   $$
   \begin{aligned}
   P_{\theta_0}^{(n)}(A) &\le \rho(\theta_0 - \varepsilon, \theta_0)^n \\
   &\quad + \rho(\theta_0 + \varepsilon, \theta_0)^n,
   \end{aligned}
   $$
   and the right-hand side converges to $0$ as $n$ grows. If the model has a score $(s_\theta)$, then for $x \in G$ there is $\theta \in J$ with $s_\theta(x(1)) + \cdots + s_\theta(x(n)) = 0$.
4. (Concave log-likelihoods) Let $\Theta$ be an open interval of $\mathbb{R}$, let the model be identifiable, and suppose that for every $x \in \mathcal{X}$ one of the following two holds. Either $p_\theta(x) = 0$ for all $\theta$, or $p_\theta(x) > 0$ for all $\theta$ and the function with value $\ln p_\theta(x)$ at $\theta$ is concave.
   - (i) Let $\varepsilon$ and $J$ be as in (3), and let $A$ be an event contained in the set of all $x$ with $M_n(x) = \emptyset$ or $M_n(x) \not\subseteq J$. Then the inequality of (3) holds.
   - (ii) For each natural number $n$ let an estimator $W_n$ in the model of samples of size $n$ be given with $W_n(x) \in M_n(x)$ for every $x$ with $M_n(x) \ne \emptyset$. At points $x$ with $M_n(x) = \emptyset$ the value $W_n(x)$ may be any real number. Then $(W_n)$ is consistent for $u(\theta) = \theta$.
:::

## 직관

동전 두 개가 있고 앞면 확률이 하나는 $4/5$, 하나는 $1/5$이라고 합시다. 하나를 골라 여러 번 던지고, 우도가 더 큰 동전을 답으로 고릅니다. 몇 번만 던지면 틀릴 수 있습니다. $4/5$짜리 동전도 뒷면이 연달아 나올 수 있기 때문입니다. 그러나 틀린 동전의 우도가 참 동전의 우도를 따라잡으려면 자료 전체가 한쪽으로 크게 치우쳐야 하고, 던지는 횟수가 늘수록 그런 일은 빠르게 드물어집니다.

바타차리야 계수 $\rho$는 두 확률이 겹치는 정도를 $0$과 $1$ 사이의 수로 나타냅니다. 두 확률이 같으면 $1$이고, 겹치는 곳이 전혀 없으면 $0$입니다. 독립인 관측을 $n$번 하면 겹침은 $\rho^n$으로 줄어듭니다. 한 번의 관측에서는 두 동전이 많이 겹쳐 보여도 여러 번 보면 거의 겹치지 않습니다. 틀린 모수가 이기는 자료에서는 참 모수의 확률이 두 확률의 기하평균 이하이므로, 그런 자료의 확률을 모두 더해도 $\rho^n$을 넘지 못합니다.

모수가 유한 개이면 틀린 모수마다 이 어림을 더하면 됩니다. 모수가 구간을 채우면 틀린 모수가 무한히 많아서 하나씩 더할 수 없습니다. (3)은 양쪽의 두 점만 이기면 그 사이에 봉우리가 하나 있다는 것을 씁니다. 다른 곳에 더 높은 봉우리가 있을 가능성은 (3)만으로 막지 못합니다. (4)처럼 로그우도가 오목하면 한 번 내려가기 시작한 우도는 다시 올라가지 않으므로, 양쪽의 두 점만 이겨도 그 바깥 전체를 이깁니다.

마지막 반례는 틀린 모수가 무한히 많을 때 무슨 일이 생기는지를 보여 줍니다. 틀린 모수 하나하나는 점점 지지만, 자료마다 그 자료에 꼭 맞춘 틀린 모수가 새로 나타나 이길 수 있습니다.

## 증명

:::idea
$p_\theta^{(n)}(x) \ge p_{\theta_0}^{(n)}(x)$이면 $p_{\theta_0}^{(n)}(x) \le \sqrt{p_\theta^{(n)}(x)\,p_{\theta_0}^{(n)}(x)}$입니다. 오른쪽을 모든 자료에 걸쳐 더하면 표본의 바타차리야 계수이고, 독립이므로 $\rho^n$입니다. 식별가능하면 $\rho < 1$입니다. 나머지는 틀리는 자료마다 이기는 틀린 모수를 유한 개의 후보 안에서 찾는 일입니다.
:::

:::hint[힌트 1]
$\int_{\mathcal{X}} (\sqrt{p_\theta} - \sqrt{p_{\theta'}})^2$을 전개해 보세요. $\rho$로 어떻게 적히나요?
:::

:::hint[힌트 2]
$c = \rho(\theta, \theta') > 0$이면 $\sqrt{p_\theta\,p_{\theta'}}/c$는 그 자체로 확률 질량 함수나 밀도입니다. 이것의 크기 $n$인 표본을 생각해 보세요.
:::

:::hint[힌트 3]
(4)에서 로그우도가 $\theta_0 + \varepsilon$에서 $\theta_0$에서보다 작다고 합시다. 오목하면 $\theta_0 + \varepsilon$보다 큰 $\theta$에서는 어떻게 되나요?
:::

:::proof
[[statistical-model|통계모형과 통계량]]을 "모형 항목"이라 부른다. $q_\theta = \sqrt{p_\theta}$로 쓴다. 연속형에서 $p_\theta$는 상자마다 적분가능하고 $\mathcal{X}$에 포함되는 닫힌 상자에서 유계이므로 $q_\theta$도 그런 상자에서 유계이다. 제곱근은 $[0, \infty)$에서 연속이므로([[power-function-is-continuous|거듭제곱 함수와 제곱근 함수는 연속이다]]의 (2)) [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (v)에 의해 $q_\theta$는 상자마다 적분가능하고, $\sqrt{p_\theta\,p_{\theta'}} = q_\theta q_{\theta'}$도 그렇다([[square-root-exists|제곱근]]의 (2)).

**1의 증명.** (i): 모든 점에서
$$
\begin{aligned}
&p_\theta + p_{\theta'} \\
&\quad = 2q_\theta q_{\theta'} + (q_\theta - q_{\theta'})^2
\end{aligned}
$$
이다. 모두 $0$ 이상이므로 모형 항목의 (2)의 (i)에 의해 $2 = 2\rho(\theta, \theta') + \int_{\mathcal{X}} (q_\theta - q_{\theta'})^2$이다. 따라서 $0 \le \rho(\theta, \theta') \le 1$이고, $\rho(\theta, \theta') = 1$인 것은 정확히 $\int_{\mathcal{X}} (q_\theta - q_{\theta'})^2 = 0$일 때이다.

이 적분이 $0$이라 하자. 모형 항목의 (2)의 (iv)에 의해 이산형에서는 모든 점에서 $q_\theta = q_{\theta'}$이고, 제곱하면 $p_\theta = p_{\theta'}$이다. 연속형에서는 $p_\theta$와 $p_{\theta'}$이 모두 연속인 점에서 $(q_\theta - q_{\theta'})^2$도 연속이므로, 그런 모든 점에서 $p_\theta(x) = p_{\theta'}(x)$이다. 모형 항목의 (4)의 (i), (ii)에 의해 두 경우 모두 $P_\theta = P_{\theta'}$이다.

거꾸로 $P_\theta = P_{\theta'}$이라 하자. 이산형에서는 $p_\theta = p_{\theta'}$이므로 적분은 $0$이다. 연속형에서는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (7)의 (i)에 의해 $p_\theta(x) \ne p_{\theta'}(x)$인 $x$ 전체의 집합이 $\mathcal{X}$의 상자마다 영집합이고, 열린집합 위의 적분의 (6)의 (iv)에 의해 $(q_\theta - q_{\theta'})^2$의 적분은 상수 $0$의 적분과 같다.

(ii): $f = q_\theta q_{\theta'}$, $c = \int_{\mathcal{X}} f = \rho(\theta, \theta')$로 쓴다. 제곱근의 (2)를 되풀이해 쓰면 모든 $x \in \mathcal{X}^n$에서
$$
\begin{aligned}
&\sqrt{p_\theta^{(n)}(x)\,p_{\theta'}^{(n)}(x)} \\
&\quad = f(x(1)) \cdots f(x(n))
\end{aligned}
$$
이다([[finite-product-of-reals|실수의 유한 곱]]의 (3)). 이것의 표본의 모형에서의 합을 셈하면 된다.

$c > 0$이면 $f/c$는 이산형에서 확률 질량 함수이고 연속형에서 밀도이다. 모수가 하나뿐이고 확률이 $f/c$인 통계모형에 모형 항목의 (5)를 쓰면, $x$에서의 값이 $f(x(1)) \cdots f(x(n))/c^n$인 함수의 합은 $1$이다. 따라서 얻을 값은 $c^n$이다.

$c = 0$이라 하자. 양수 $\eta$에 대하여 $f_\eta = f + \eta p_\theta$로 두면 $\int_{\mathcal{X}} f_\eta = \eta > 0$이다. $f_\eta/\eta$에 앞의 논증을 쓰면 $f_\eta(x(1)) \cdots f_\eta(x(n))$의 합은 $\eta^n$이다. $0 \le f \le f_\eta$이므로 $f(x(1)) \cdots f(x(n))$의 합은 $\eta^n$ 이하이다. $\eta$는 아무 양수이므로 이 합은 $0 = c^n$이다.

(iii): $x \in A$이면 어떤 $\theta \in F$에서 $p_{\theta_0}^{(n)}(x) \le p_\theta^{(n)}(x)$이다. 양변에 $p_{\theta_0}^{(n)}(x)$를 곱하고 제곱근을 잡으면 $p_{\theta_0}^{(n)}(x) \le \sqrt{p_\theta^{(n)}(x)\,p_{\theta_0}^{(n)}(x)}$이다. 다른 $\theta \in F$의 항도 $0$ 이상이므로 $\mathcal{X}^n$의 모든 점에서
$$
\chi_A\,p_{\theta_0}^{(n)} \le \sum_{\theta \in F} \sqrt{p_\theta^{(n)}\,p_{\theta_0}^{(n)}}
$$
이다. 표본의 모형의 합을 잡고(모형 항목의 (2)의 (i), (3)) (ii)를 쓰면 결론을 얻는다. $F = \emptyset$이면 가정에서 $A = \emptyset$이고 두 쪽이 모두 $0$이다.

**2의 증명.** (i): $F = \Theta - \{\theta_0\}$으로 둔다. $\Theta$가 유한집합이므로 $M_n(x) \ne \emptyset$이다([[maximum-likelihood-estimator|최대우도추정량]]의 (1)의 (ii)). $M_n(x) \ne \{\theta_0\}$이면 $\theta \ne \theta_0$인 $\theta \in M_n(x)$가 있고 $p_\theta^{(n)}(x) \ge p_{\theta_0}^{(n)}(x)$이다. (1)의 (iii)을 쓴다. 식별가능하므로 $\theta \ne \theta_0$이면 $P_\theta \ne P_{\theta_0}$이고 (1)의 (i)에 의해 $0 \le \rho(\theta, \theta_0) < 1$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $\rho(\theta, \theta_0)^n$은 $0$으로 수렴하고, 유한 개의 합도 그렇다.

(ii): $\varepsilon > 0$이고 $A$가 $\{|u \circ \hat\theta_n - u(\theta_0)| \ge \varepsilon\}$에 포함되는 사건이라 하자. $x \in A$이면 $\hat\theta_n(x) \ne \theta_0$이므로 $M_n(x) \ne \{\theta_0\}$이다. (i)의 오른쪽은 $A$에 따르지 않고 $0$으로 수렴한다. $\theta_0$은 아무 모수여도 되므로 일치한다.

**3의 증명.** $L(\theta) = p_\theta^{(n)}(x)$로 쓴다. $L$은 연속함수의 유한 곱이므로 연속이다. $F = \{\theta_0 - \varepsilon, \theta_0 + \varepsilon\}$으로 둔다. $L(\theta_0 - \varepsilon) < L(\theta_0)$이고 $L(\theta_0 + \varepsilon) < L(\theta_0)$이면 $x \in G$임을 보이자. 그러면 $A$의 모든 점에서 $F$의 어떤 $\theta$가 $L(\theta) \ge L(\theta_0)$을 만족하므로 (1)의 (iii)이 부등식을 준다. 수렴은 2의 증명에서와 같다.

[[extreme-value-theorem|최대·최소 정리]]의 (3)에 의해 $[\theta_0 - \varepsilon, \theta_0 + \varepsilon]$의 점 $c$가 있어 이 구간의 모든 $\theta$에서 $L(\theta) \le L(c)$이다. $L(c) \ge L(\theta_0)$이므로 $c$는 두 끝점이 아니고 $c \in J$이다. $J$는 $c$를 포함하는 열린구간이므로 $L$은 $c$에서 극대이고, $L(c) \ge L(\theta_0) > L(\theta_0 + \varepsilon) \ge 0$이다. 따라서 $x \in G$이다.

점수가 있다고 하고 $x \in G$라 하자. $c \in J$에서 $L$이 극대이고 $L(c) > 0$이면 극값에서 미분계수는 0 이다의 (3)에 의해 $L'(c) = 0$이다. [[fisher-information|점수와 피셔 정보량]]의 (3)의 (i)에 의해 $L'(c) = \bigl(s_c(x(1)) + \cdots + s_c(x(n))\bigr)L(c)$이다. $L(c) > 0$이므로 괄호 안의 합이 $0$이다.

**4의 증명.** (i): (3)의 증명에서와 같이, $L(\theta_0 - \varepsilon) < L(\theta_0)$이고 $L(\theta_0 + \varepsilon) < L(\theta_0)$이면 $M_n(x) \ne \emptyset$이고 $M_n(x) \subseteq J$임을 보이면 된다. $L(\theta_0) > 0$이므로 모든 $i$에서 $p_{\theta_0}(x(i)) > 0$이다. 가정에 의해 모든 $i$와 모든 $\theta$에서 $p_\theta(x(i)) > 0$이고 $\ln p_\theta(x(i))$는 $\theta$에 관해 오목하다. 따라서 $\ell(\theta) = \ln L(\theta)$는 오목한 함수의 유한 합이고([[laws-of-logarithm|로그의 성질]]의 (1)), 볼록함수의 (2)의 (i)에 의해 오목하다. $\ell(\theta_0 \pm \varepsilon) < \ell(\theta_0)$이다.

$\theta > \theta_0 + \varepsilon$인 $\theta \in \Theta$를 잡고 $t = \varepsilon/(\theta - \theta_0)$으로 두면 $0 < t < 1$이고 $\theta_0 + \varepsilon = (1 - t)\theta_0 + t\theta$이다. 오목하므로 $(1 - t)\ell(\theta_0) + t\ell(\theta) \le \ell(\theta_0 + \varepsilon) < \ell(\theta_0)$이고, 정리하면 $\ell(\theta) < \ell(\theta_0)$이다. $\theta < \theta_0 - \varepsilon$일 때도 같다. 따라서 $J$ 밖의 모든 $\theta \in \Theta$에서 $L(\theta) < L(\theta_0)$이고, $M_n(x) \subseteq J$이다.

$-\ell$은 볼록하므로 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (4)에 의해 $\ell$은 열린구간 $\Theta$에서 연속이다. 따라서, 최대·최소 정리의 (3)에 의해 $[\theta_0 - \varepsilon, \theta_0 + \varepsilon]$에서 $\ell$이 가장 큰 값을 갖는 점 $c$가 있다. $\ell(c) \ge \ell(\theta_0)$이고, 이 구간 밖의 값은 $\ell(\theta_0)$보다 작으므로 $c \in M_n(x)$이다.

(ii): $\varepsilon_0 > 0$이고 $A$가 $\{|W_n - \theta_0| \ge \varepsilon_0\}$에 포함되는 사건이라 하자. $\Theta$는 열린구간이므로 $0 < \varepsilon \le \varepsilon_0$이고 $\theta_0 \pm \varepsilon \in \Theta$인 $\varepsilon$을 잡을 수 있다. $\varepsilon$은 $n$과 $A$에 따르지 않는다. $x \in A$이고 $M_n(x) \ne \emptyset$이면 $W_n(x) \in M_n(x)$이고 $W_n(x) \notin J$이므로 $M_n(x) \not\subseteq J$이다. 따라서 (i)을 $A$에 쓸 수 있고, 오른쪽은 $A$에 따르지 않으며 $0$으로 수렴한다. $\theta_0$은 아무 모수여도 된다.
:::

## 예시와 반례

:::example[두 동전 가려내기]
$\Theta = \{1/5, 4/5\}$이고 $p_\theta$가 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]라 합시다. 두 모수의 바타차리야 계수는
$$
\begin{aligned}
\rho &= \sqrt{\tfrac15 \cdot \tfrac45} + \sqrt{\tfrac45 \cdot \tfrac15} \\
&= \tfrac25 + \tfrac25 = \tfrac45
\end{aligned}
$$
입니다. (2)의 (i)에 의해, $n$번 던져 참 동전만 고르는 데 실패할 확률은 $(4/5)^n$ 이하입니다. $n = 30$이면 약 $0.0012$입니다. $n = 1$이면 실제로 실패할 확률은 $1/5$이고 어림은 $4/5$입니다. 어림은 넉넉하게 잡은 것이지만 거듭제곱의 꼴로 줄어든다는 것을 보여 줍니다.
:::

:::example[지수분포의 비율]
$\Theta = \mathcal{X} = (0, \infty)$이고 $p_\lambda$가 비율이 $\lambda$인 [[gamma-and-beta-densities|지수밀도]] $\gamma_{1,\lambda}$라 합시다. $\ln p_\lambda(x) = \ln\lambda - \lambda x$는 $\lambda$에 관해 오목합니다. $\lambda < \lambda'$이면 두 밀도는 연속인 서로 다른 함수이므로 모형은 식별가능합니다. 바타차리야 계수는
$$
\begin{aligned}
\rho(\lambda, \lambda') &= \sqrt{\lambda\lambda'}\int_0^\infty e^{-(\lambda + \lambda')x/2}\,dx \\
&= \frac{2\sqrt{\lambda\lambda'}}{\lambda + \lambda'}
\end{aligned}
$$
입니다. 크기 $n$인 표본의 로그우도는 $n\ln\lambda - n\lambda\bar{x}$이고($\bar{x}$는 표본평균), $t = \lambda\bar{x}$로 쓰면 $n(\ln t - t) - n\ln\bar{x}$입니다. [[natural-logarithm|자연로그]]의 (6)에 의해 $t = 1$에서만 가장 크므로 $M_n(x) = \{1/\bar{x}\}$입니다. $1/\bar{x}$는 연속함수이므로 추정량이고, (4)의 (ii)에 의해 $\lambda$에 일치합니다. $1/\bar{x}$의 평균이나 분산은 셈하지 않아도 됩니다.
:::

:::example[최대우도추정값이 없는 자료가 있어도 됩니다]
$\Theta = (0, 1)$이고 베르누이 표본을 뽑으면, 모두 앞면이거나 모두 뒷면인 자료에서는 $M_n(x) = \emptyset$이고 나머지에서는 표본평균이 하나뿐인 최대우도추정값입니다([[maximum-likelihood-estimator|최대우도추정량]]의 (5)). $\ln\theta$와 $\ln(1 - \theta)$는 오목하므로 (4)를 쓸 수 있습니다. 최대우도추정값이 없는 자료의 확률은 $\theta^n + (1 - \theta)^n$이고 $0$으로 수렴합니다. 그런 자료에서 $W_n$의 값을 $1/2$로 정하든 $0$으로 정하든 $(W_n)$은 $\theta$에 일치합니다.
:::

:::counterexample[자료에 꼭 맞춘 모수가 언제나 이기는 모형]
$\mathcal{X} = \mathbb{N}$이고, 모수 집합 $\Theta$의 원소는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합 전부와 $\mathbb{N}$ 자신이라 합시다. $S \in \Theta$에 대하여 $w(S) = \sum_{a \in S} 2^{-a}$으로 두고($w(\mathbb{N}) = 1$입니다. [[geometric-series|등비급수]]), $a \in S$이면 $p_S(a) = 2^{-a}/w(S)$, $a \notin S$이면 $p_S(a) = 0$이라 합니다. $p_S$의 값이 양수인 점 전체가 $S$이므로 모형은 식별가능합니다.

크기 $n$인 표본 $x$의 값 전체의 집합을 $V = \{x(1), \dots, x(n)\}$이라 합시다. $V \not\subseteq S$이면 우도는 $0$이고, $V \subseteq S$이면 우도는 $2^{-x(1)} \cdots 2^{-x(n)}/w(S)^n$입니다. $V \subseteq S$이고 $S \ne V$이면 $w(S) > w(V)$이므로 $M_n(x) = \{V\}$입니다. 최대우도추정량 $\hat\theta_n$은 하나뿐이고 그 값은 늘 유한집합입니다.

$u(\mathbb{N}) = 1$이고 유한집합 $S$에서 $u(S) = 0$이라 합시다. 참 모수가 $\mathbb{N}$이면 $u \circ \hat\theta_n$의 값은 늘 $0$이므로 $|u \circ \hat\theta_n - u(\mathbb{N})| = 1$일 확률이 모든 $n$에서 $1$입니다. $(u \circ \hat\theta_n)$은 $u$에 일치하지 않습니다. (2)에서 $\Theta$가 유한집합이라는 가정을 빼면 결론은 거짓입니다. 정해 둔 유한집합 $S$ 하나가 $\mathbb{N}$을 이길 확률은 $n$이 커질 때 $0$으로 갑니다. 그러나 자료가 바뀔 때마다 이기는 유한집합도 바뀝니다.
:::

## 확인 질문

:::check[식별가능하지 않으면 (2)의 결론은 어떻게 되나요?]
$\theta \ne \theta_0$이고 $P_\theta = P_{\theta_0}$이면 $\rho(\theta, \theta_0) = 1$이므로 어림의 오른쪽은 $1$ 이상이고 아무것도 말해 주지 않습니다. 이산형에서는 두 우도가 모든 자료에서 같아서, $\theta_0 \in M_n(x)$이면 $\theta$도 $M_n(x)$에 듭니다. 자료로는 두 모수를 가려 낼 수 없습니다.
:::

:::check[바타차리야 계수가 0 이면 어떤 모형인가요?]
이산형에서 $\rho(\theta, \theta') = 0$이면 모든 점에서 $p_\theta(x)\,p_{\theta'}(x) = 0$입니다. 한 모수에서 나올 수 있는 결과는 다른 모수에서 나올 수 없습니다. (1)의 (iii)에 의해 관측 하나만으로도 두 모수를 확률 $1$로 가려 냅니다.
:::

:::check[(3)에서 찾은 극대점은 최대우도추정값인가요?]
그렇다고 말할 수 없습니다. (3)은 참 모수 가까이에 봉우리가 하나 있다는 것만 말하고, 멀리에 더 높은 봉우리가 있는지는 말하지 않습니다. 참 모수를 모르는 사람은 여러 봉우리 가운데 어느 것이 이 봉우리인지도 알 수 없습니다. (4)의 가정이 있으면 이런 걱정이 없습니다. [[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (1)에 의해 오목한 함수가 극대인 점에서는 그 함수가 최댓값을 갖기 때문입니다.
:::
