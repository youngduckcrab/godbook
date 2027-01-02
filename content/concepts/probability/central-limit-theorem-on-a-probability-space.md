---
title: 일반 확률공간의 중심극한정리
title_en: "The Central Limit Theorem on a General Probability Space"
aliases: ["중심극한정리(측도론)", "특성함수로 증명한 중심극한정리", "표준화한 합은 확률수렴하지 않는다", "central limit theorem on a probability space", "central limit theorem via characteristic functions", "Lindeberg–Lévy theorem"]
kind: theorem
field: probability
msc: ["60F05"]
level: grad
summary: "분산이 있고 독립이며 분포가 같은 확률변수의 합을 표준화하면 표준정규 누적함수로 분포수렴한다는 것을, 확률공간이 이산이라는 가정 없이 특성함수로 증명한다. 한 확률공간 위의 독립 열에서 표준화한 합의 열은 어떤 확률변수로도 확률수렴하지 않는다는 것도 보인다."
requires: [levy-continuity-theorem, characteristic-function-of-a-distribution, weak-convergence-of-distribution-functions, distribution-function-and-stieltjes-mean, law-of-a-random-variable, probability-space, independence-of-sigma-algebras, expectation-of-independent-products, markov-inequality-and-null-integral, standard-normal-cumulative-function, limit-of-compound-interest, limit-of-sequence, square-root-exists, central-limit-theorem]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Theorem 3.4.3 (p.43)"
    checked: original
    note: "(1)의 첫 주장이 출처 Theorem 3.4.3 이고 특성함수를 쓰는 길도 같다. 출처는 증명에서 셋째 절대적률이 있다고 놓았다고 스스로 적는다. 이 항목은 분산만 가정하고 특성함수 항목의 (4)의 (iii)의 어림을 쓴다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 10절 Theorem 10.1, Example 10.2 (p.61)"
    checked: original
    note: "출처는 √n(평균 − 기댓값)이 분산이 σ² 인 정규분포로 수렴한다고 적고 구간의 확률로도 쓴다. 이 항목의 (2)와 (3)에 해당한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/CentralLimitTheorem.lean:86, 131"
    checked: original
    note: "출처 86행은 기댓값 0, 분산 1 인 경우이고 131행은 표준화하지 않은 꼴이다. 131행은 분산이 0 인 경우를 함께 다룬다."
  - ref: guney-theory-of-statistics
    loc: "6.3절 Lemma 6.9, Theorem 6.10 (p.45)"
    checked: original
    note: "(1)의 첫 주장이고, 출처도 분산만 가정한다. 특성함수의 둘째 차수까지의 전개를 쓰는 것은 같고, 출처는 (1 + cₙ/n)ⁿ 의 극한을 복소로그로 구하는데 이 항목은 절댓값이 1 이하인 수들의 곱의 차를 어림한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률변수, 기댓값, 분산, 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이고 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 분포함수는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]], 분포수렴은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]], $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

$F$를 분포함수라 하고, 자연수 $n$마다 확률공간 $(\Omega_n, \mathcal{F}_n, P_n)$과 그 위의 독립인 확률변수 $X_{n,1}, \dots, X_{n,n}$이 주어져 있으며 이들의 분포함수가 모두 $F$라 하자. 확률공간은 $n$마다 달라도 된다. 이 확률변수들의 분산이 있다고 하자. 분포가 같으므로 기댓값과 분산은 $n$과 $k$에 관계없는 수 $\mu$와 $v \ge 0$이다. $\sigma = \sqrt{v}$, $S_n = X_{n,1} + \dots + X_{n,n}$으로 쓰고, $v > 0$이면
$$
W_n = \frac{S_n - n\mu}{\sigma\sqrt{n}}
$$
을 표준화한 합이라 한다.

다음이 성립한다. (1)–(3)에서 $v > 0$이다.

1. (중심극한정리) $(W_n)$은 $\Phi$로 분포수렴한다. 더욱이 모든 $\varepsilon > 0$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 모든 실수 $x$에서 $|P_n(W_n \le x) - \Phi(x)| \le \varepsilon$이다.
2. (구간의 확률) $a < b$이면 $(P_n(a < W_n < b))$는 $\Phi(b) - \Phi(a)$로 수렴한다. 두 부등호의 한쪽이나 양쪽을 $\le$로 바꾸어도 같다.
3. (표준편차로 나누지 않은 꼴) $(\sqrt{n}(S_n/n - \mu))$는 $x$에서의 값이 $\Phi(x/\sigma)$인 분포함수로 분포수렴한다.
4. (분산이 $0$인 경우) $v = 0$이면 모든 $n$에서 $P_n(S_n = n\mu) = 1$이다.
5. (확률수렴하지 않는다) $(X_k)$가 한 확률공간 위의 독립인 확률변수열이고 모두 분포함수 $F$를 가지며 $v > 0$이라 하자. $S_n = X_1 + \dots + X_n$으로 정한 $(W_n)$은 그 확률공간 위의 어떤 확률변수로도 확률수렴하지 않는다.
:::

:::english
Let $F$ be a distribution function. For each natural number $n$ let independent random variables $X_{n,1}, \dots, X_{n,n}$ on a probability space $(\Omega_n, \mathcal{F}_n, P_n)$ be given, all with distribution function $F$; the spaces may depend on $n$. Suppose these random variables have a variance. Having the same law, they have a common expectation $\mu$ and a common variance $v \ge 0$ not depending on $n$ and $k$. Put $\sigma = \sqrt{v}$, $S_n = X_{n,1} + \dots + X_{n,n}$ and, if $v > 0$, let $W_n = (S_n - n\mu)/(\sigma\sqrt{n})$ be the standardized sum. In (1)–(3) let $v > 0$.

1. (Central limit theorem) $(W_n)$ converges in distribution to $\Phi$. Moreover, for every $\varepsilon > 0$ there is $N$ with $|P_n(W_n \le x) - \Phi(x)| \le \varepsilon$ for all $n \ge N$ and all real $x$.
2. If $a < b$, then $(P_n(a < W_n < b))$ converges to $\Phi(b) - \Phi(a)$; either or both of the inequality signs may be replaced by $\le$.
3. $(\sqrt{n}(S_n/n - \mu))$ converges in distribution to the distribution function with value $\Phi(x/\sigma)$ at $x$.
4. If $v = 0$, then $P_n(S_n = n\mu) = 1$ for all $n$.
5. Let $(X_k)$ be an independent sequence of random variables on one probability space, all with distribution function $F$, and let $v > 0$. The sequence $(W_n)$ formed from $S_n = X_1 + \dots + X_n$ does not converge in probability to any random variable on that space.
:::

## 직관

독립인 작은 영향이 많이 더해지면 합의 모양은 더해진 것 하나하나의 모양을 잊어버립니다. 기억하는 것은 평균과 분산뿐입니다. 특성함수로 보면 까닭이 분명합니다. 합을 $\sqrt{n}$으로 나누면 항 하나의 특성함수는 $t/\sqrt{n}$, 곧 $0$ 근처에서만 쓰이고, 거기에서는 전개의 둘째 차수까지만 남습니다. $1 - t^2/(2n)$을 $n$번 곱하면 복리의 극한에 의해 $\exp(-t^2/2)$이 됩니다.

[[central-limit-theorem|이산 확률공간의 중심극한정리]]는 항을 하나씩 바꾸어 가는 방법으로 이산 확률공간에서 같은 결론을 얻었습니다. 여기서는 확률변수의 값이 가산 개라는 가정이 없고, 증명의 길도 다릅니다. 이산 확률공간에서는 두 정리의 (1)이 같은 말입니다.

(5)는 분포수렴과 확률수렴의 차이를 보여 줍니다. 분포는 $\Phi$로 다가가지만 $W_n$의 값이 한 확률변수의 값으로 다가가지는 않습니다. $W_{2n}$의 분산의 절반은 $W_n$에 들어 있지 않은 새 항들에서 옵니다.

## 증명

:::idea
표준화한 합의 특성함수는 항 하나의 특성함수의 $n$제곱이다. 이것과 $(1 - t^2/(2n))^n$의 차를, 절댓값이 $1$ 이하인 수들의 곱의 차의 어림으로 누른다. (5)는 $\sqrt{2}W_{2n} - W_n$이 $W_n$과 같은 분포를 갖는다는 것에서 모순을 얻는다.
:::

:::hint
$X$의 분산이 있으면 $|\varphi(s) - (1 - s^2/2)| \le s^2\rho(|s|)$이고 $\rho(|s|)$는 $s$가 $0$으로 갈 때 $0$으로 간다. $s = t/\sqrt{n}$을 넣고 $n$을 곱해 보라.
:::

:::proof
"특성함수 항목"은 [[characteristic-function-of-a-distribution|분포의 특성함수]]이고, "약한 수렴 항목"은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]이다.

**(1)** $Y_{n,k} = (X_{n,k} - \mu)/\sigma$로 두자. [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)에 의해 $n$마다 $Y_{n,1}, \dots, Y_{n,n}$은 독립이고, 모두 같은 분포를 가지며 기댓값이 $0$, 분산이 $1$이다. 그 공통의 특성함수를 $\varphi_Y$라 하고, $Y_{n,k}$의 분포로 정해지는 특성함수 항목의 (4)의 (iii)의 함수를 $\rho$라 하자. $W_n = (Y_{n,1} + \dots + Y_{n,n})/\sqrt{n}$이므로 특성함수 항목의 (3)에 의해
$$
\varphi_{W_n}(t) = \varphi_Y\Bigl(\frac{t}{\sqrt{n}}\Bigr)^n
$$
이고
$$
\begin{aligned}
&\Bigl|\varphi_Y\Bigl(\frac{t}{\sqrt{n}}\Bigr) - \Bigl(1 - \frac{t^2}{2n}\Bigr)\Bigr| \\
&\quad \le \frac{t^2}{n}\,\rho\Bigl(\frac{|t|}{\sqrt{n}}\Bigr)
\end{aligned}
$$
이다. $n \ge t^2/4$이면 $|1 - t^2/(2n)| \le 1$이므로 특성함수 항목의 (2)의 (iv)에 의해
$$
\begin{aligned}
&\Bigl|\varphi_{W_n}(t) - \Bigl(1 - \frac{t^2}{2n}\Bigr)^n\Bigr| \\
&\quad \le t^2\rho\Bigl(\frac{|t|}{\sqrt{n}}\Bigr)
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. [[limit-of-compound-interest|복리의 극한]]의 (2)에 의해 $(1 - t^2/(2n))^n$은 $\exp(-t^2/2) = \varphi_\Phi(t)$로 수렴한다. [[levy-continuity-theorem|레비의 연속성 정리]]의 (3)에 의해 $(W_n)$은 $\Phi$로 분포수렴한다. $\Phi$는 연속이므로 약한 수렴 항목의 (3)에 의해 둘째 문장이 성립한다.

**(2)** $P_n(W_n = b) \le P_n(W_n \le b) - P_n(W_n \le b - \delta)$이고 오른쪽은 $\Phi(b) - \Phi(b - \delta)$로 수렴하며, 이 수는 $\delta$를 작게 하면 얼마든지 작다. 따라서 $(P_n(W_n = b))$는 $0$으로 수렴하고 $a$에서도 그렇다. $P_n(a < W_n \le b) = F_{W_n}(b) - F_{W_n}(a)$가 $\Phi(b) - \Phi(a)$로 수렴하므로 네 꼴이 모두 그렇다.

**(3)** $\sqrt{n}(S_n/n - \mu) = \sigma W_n$이고 $P_n(\sigma W_n \le x) = P_n(W_n \le x/\sigma)$이다.

**(4)** $S_n$의 기댓값은 $n\mu$이고 분산은 [[expectation-of-independent-products|독립인 확률변수의 곱의 기댓값]]의 (4)에 의해 $0$이다. $(S_n - n\mu)^2$의 기댓값이 $0$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $S_n = n\mu$이다.

**(5)** $(W_n)$이 확률변수 $W$로 확률수렴한다고 하자. 약한 수렴 항목의 (5)의 (i)과 (1), 극한의 유일성에 의해 $F_W = \Phi$이다. 부분수열 $(W_{2n})$도 $W$로 확률수렴하므로 [[probability-space|확률공간과 확률변수]]의 (4)의 (vi)에 의해
$$
D_n = \sqrt{2}\,W_{2n} - W_n
$$
은 $(\sqrt{2} - 1)W$로 확률수렴한다. 그런데
$$
D_n = \frac{1}{\sigma\sqrt{n}} \sum_{k=n+1}^{2n} (X_k - \mu)
$$
이므로 $D_n$은 분포함수가 $F$인 독립인 $n$개의 확률변수의 표준화한 합이고, (1)에 의해 $(D_n)$은 $\Phi$로 분포수렴한다. 따라서 $(\sqrt{2} - 1)W$의 분포함수도 $\Phi$이고, 특성함수 항목의 (3)과 (5)에 의해 모든 $t$에서
$$
\begin{aligned}
&\exp\Bigl(-\frac{(\sqrt{2} - 1)^2t^2}{2}\Bigr) \\
&\quad = \exp\Bigl(-\frac{t^2}{2}\Bigr)
\end{aligned}
$$
이어야 한다. $(\sqrt{2} - 1)^2 < 1$이므로 $t = 1$에서 모순이다.
:::

## 예시와 반례

:::example[$[0, 1]$에 고르게 놓인 수 $12$개의 합]
$F$가 $0 \le x \le 1$에서 $F(x) = x$이고 그 왼쪽과 오른쪽에서 $0$과 $1$이라 합시다. 이 분포함수를 갖는 확률변수의 값은 거의 확실히 $[0, 1]$에 있으므로 기댓값과 분산을 [[distribution-function-and-stieltjes-mean|분포함수에 대한 평균]]으로 셀 수 있습니다. 기댓값은 $\int_0^1 x\,dx = 1/2$이고 분산은 $\int_0^1 (x - 1/2)^2\,dx = 1/12$입니다. 값이 가산 개가 아니어서 이산 확률공간에는 이런 확률변수가 없습니다. 독립인 $n$개의 합을 표준화하면
$$
W_n = \frac{S_n - n/2}{\sqrt{n/12}}
$$
이고, 이런 확률변수들이 주어져 있으면 (1)에 의해 $\Phi$로 분포수렴합니다. $n = 12$이면 $W_{12} = S_{12} - 6$이라는 간단한 꼴이 됩니다.
:::

:::counterexample[$n$마다 분포가 달라지는 합]
$n \ge 2$이고 $X_{n,1}, \dots, X_{n,n}$이 독립이며 각각 확률 $1/n$로 $1$, 확률 $1 - 1/n$로 $0$이라 합시다. 합 $S_n$의 기댓값은 $1$, 분산은 $1 - 1/n$입니다. 표준화한 합 $W_n = (S_n - 1)/\sqrt{1 - 1/n}$은 $S_n = 0$이면 $-1$ 이하이고 $S_n \ge 1$이면 $0$ 이상입니다. 그래서 $-1 < x < 0$인 모든 $x$에서 $P_n(W_n \le x)$는 같은 수 $P_n(S_n = 0)$입니다. $\Phi$는 순증가이므로 $(W_n)$은 $\Phi$로 분포수렴할 수 없습니다. 모든 $n$에서 분포함수가 같은 $F$라는 가정을 뺄 수 없습니다.
:::

:::counterexample[표준화하지 않은 합]
(1)의 가정에서 $\mu = 0$이라 합시다. $S_n/n = \sigma W_n/\sqrt{n}$은 상수 $0$으로 분포수렴하고, $S_n$ 자신은 어떤 분포함수로도 분포수렴하지 않습니다. 모든 실수 $x$에서 $P_n(S_n \le x) = P_n(W_n \le x/(\sigma\sqrt{n}))$이고 수렴이 고르므로 이 값이 $\Phi(0) = 1/2$로 가기 때문입니다. 나누는 수 $\sqrt{n}$이 꼭 맞는 크기입니다.
:::

## 확인 질문

:::check[(1)의 결론에서 확률변수 $X_{n,k}$의 분포를 얼마나 알아야 하는가?]
기댓값과 분산만 알면 됩니다. 극한 $\Phi$는 $F$에 따라 달라지지 않습니다. 다만 얼마나 큰 $n$부터 오차가 $\varepsilon$ 이하인지는 $F$에 따라 달라집니다.
:::

:::check[(5)의 $(W_n)$이 어떤 확률변수로 거의 확실히 수렴할 수는 있는가?]
없습니다. 거의 확실히 수렴하면 [[probability-space|확률공간과 확률변수]]의 (4)의 (i)에 의해 확률수렴하는데, (5)가 그것을 막습니다. 분포가 수렴한다는 것과 값이 수렴한다는 것은 다른 일입니다.
:::
