---
title: 표본분산으로 나눈 중심극한정리
title_en: The Central Limit Theorem with an Estimated Variance
aliases: [스튜던트화한 합의 중심극한정리, 스튜던트화한 합, 분산을 어림한 중심극한정리, studentized sum, self-normalized central limit theorem]
kind: theorem
field: probability
msc: ["60F05", "62E20"]
level: undergrad
summary: "중심극한정리에서 표준편차 σ 대신 σ 로 확률수렴하는 0 이상인 확률변수로 나누어도 Φ 로 분포수렴한다. 나누는 확률변수가 0 인 결과에서는 값을 따로 정하는데, 그 확률이 0 으로 가므로 어떻게 정해도 극한은 같다. 표본표준편차가 그런 확률변수이므로 분산을 몰라도 표준화할 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, continuous-function, continuity-of-sum-and-product, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, variance, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, convergence-in-probability, perturbation-of-convergence-in-distribution, sums-of-random-signs, central-limit-theorem, sample-variance]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, 소절 Applications to Statistics 의 Example 9.4 (p.333–336); 9.3절 Central Limit Theorem for Continuous Independent Trials, 소절 Sample Variance 와 t-Density (p.360)"
    checked: original
    note: "Example 9.4 는 p, q 를 모를 때 p̄, q̄ 를 대신 넣어도 'without too much danger' 라고 하고 다음 식으로 넘어간다. 9.3절은 큰 수의 법칙을 들어 표본분산 σ̄² 을 σ² 대신 쓸 수 있다고 하고, 실제 문제 대부분에서 그렇다는 것이 경험으로 알려져 있다고 덧붙이며('Experience has shown that, in most practical problems of this type'), 오차의 분포가 정규인 경우에 Tₙ* 이 Sₙ* 의 좋은 어림일 것이라고 말한다. (1)과 (2)는 이 두 곳에서 바꾸어 넣은 것의 극한이 그대로임을 증명한다. 출처가 Tₙ* 로 인쇄한 식은 (Sₙ − nµ̄)/(√n σ̄) 인데, µ̄ 를 같은 쪽 위에서 정한 표본평균으로 읽으면 분자는 0 이다. 이 항목은 참 기댓값 μ 를 뺀 꼴을 쓴다. 'Student' 는 출처의 각주 13 이 적는 Gosset 의 필명이고, 이 항목은 그가 다룬 t-밀도를 다루지 않는다. 9.3절의 σ̄² 은 n 으로 나눈 꼴이므로 예시 'n 으로 나눈 표본분산'의 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 어떤 자연수 이상인 $n$에서만 정해져 있어도 된다. $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것, 확률수렴은 [[convergence-in-probability|확률수렴]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 표본평균 $\overline{S}_n$과 표본분산 $V_n$은 [[sample-variance|표본분산]]의 것이다.

[[central-limit-theorem|중심극한정리]]의 가정을 두고 $v > 0$이라 하자. 곧 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 모두 $(T, \nu)$를 따르며, $\mu$와 $v$는 그 분포의 기댓값과 분산이고 $\sigma = \sqrt{v} > 0$이다. 자연수 $n$마다 $(\Omega_n, m_n)$ 위의 확률변수 $D_n$이 정해져 있고, 그 값은 모두 $0$ 이상이며, $D_n$이 $\sigma$로 확률수렴한다고 하자. $D_n$은 $X_{n,1}, \dots, X_{n,n}$과 독립이 아니어도 된다. $(\Omega_n, m_n)$ 위의 확률변수 $R_n$을, $D_n(\omega) > 0$인 $\omega$에서는
$$
R_n(\omega) = \frac{\sqrt{n}\,(\overline{S}_n(\omega) - \mu)}{D_n(\omega)}
$$
로, $D_n(\omega) = 0$인 $\omega$에서는 $R_n(\omega) = 0$으로 정한다. 다음이 성립한다.

1. (표준편차를 바꾸어 넣기) $R_n$은 $\Phi$로 분포수렴한다.
2. (표본표준편차) $2$ 이상인 $n$에서 $D_n = \sqrt{V_n}$으로 둘 수 있다. 이때의 $R_n$을 $Q_n$으로 쓰면, $V_n(\omega) > 0$인 $\omega$에서
   $$
   Q_n(\omega) = \frac{\sqrt{n}\,(\overline{S}_n(\omega) - \mu)}{\sqrt{V_n(\omega)}}
   $$
   이고 $V_n(\omega) = 0$인 $\omega$에서 $Q_n(\omega) = 0$이며, $Q_n$은 $\Phi$로 분포수렴한다.
3. ($D_n = 0$인 결과) $n$번째 항이 $P_n(D_n = 0)$인 수열은 $0$으로 수렴한다. $R'_n$이 $(\Omega_n, m_n)$ 위의 확률변수이고 $D_n(\omega) > 0$인 모든 $\omega$에서 $R'_n(\omega) = R_n(\omega)$이면, $D_n(\omega) = 0$인 $\omega$에서의 값이 무엇이든 $R'_n$도 $\Phi$로 분포수렴한다.
4. (나누지 않은 꼴) $z$가 양의 실수이면, $n$번째 항이
   $$
   P_n\Bigl(|\overline{S}_n - \mu| \le \frac{z\,D_n}{\sqrt{n}}\Bigr)
   $$
   인 수열은 $\Phi(z) - \Phi(-z)$로 수렴한다. $\le$를 $<$로 바꾸어도 같다. 여기서는 $D_n(\omega) = 0$인 $\omega$도 뺄 필요가 없다.
:::

:::english
The phrase "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $P_n$, is that of the entry on distribution functions; it is enough that they are given for all $n$ from some natural number on. Convergence in distribution to $\Phi$, convergence in probability, the sample mean $\overline{S}_n$ and the sample variance $V_n$ are those of the corresponding entries.

Make the assumptions of the central limit theorem with $v > 0$: for every natural number $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ on $(\Omega_n, m_n)$ are mutually independent and all follow $(T, \nu)$, and $\mu$ and $v$ are the expected value and the variance of that distribution, with $\sigma = \sqrt{v} > 0$. For every natural number $n$ let a random variable $D_n$ on $(\Omega_n, m_n)$ be given all of whose values are nonnegative, and suppose that $D_n$ converges in probability to $\sigma$. It need not be independent of $X_{n,1}, \dots, X_{n,n}$. Define a random variable $R_n$ on $(\Omega_n, m_n)$ by
$$
R_n(\omega) = \frac{\sqrt{n}\,(\overline{S}_n(\omega) - \mu)}{D_n(\omega)}
$$
where $D_n(\omega) > 0$, and by $R_n(\omega) = 0$ where $D_n(\omega) = 0$.
The following hold.

1. (Replacing the standard deviation) $R_n$ converges in distribution to $\Phi$.
2. (Sample standard deviation) For $n \ge 2$ one may take $D_n = \sqrt{V_n}$. Writing $Q_n$ for the resulting $R_n$, we have
   $$
   Q_n(\omega) = \frac{\sqrt{n}\,(\overline{S}_n(\omega) - \mu)}{\sqrt{V_n(\omega)}}
   $$
   when $V_n(\omega) > 0$ and $Q_n(\omega) = 0$ when $V_n(\omega) = 0$, and $Q_n$ converges in distribution to $\Phi$.
3. (Outcomes with $D_n = 0$) The sequence with $n$th term $P_n(D_n = 0)$ converges to $0$. If $R'_n$ is a random variable on $(\Omega_n, m_n)$ with $R'_n(\omega) = R_n(\omega)$ whenever $D_n(\omega) > 0$, then $R'_n$ also converges in distribution to $\Phi$, whatever its values are where $D_n(\omega) = 0$.
4. (Form without division) If $z$ is a positive real number, the sequence with $n$th term
   $$
   P_n\Bigl(|\overline{S}_n - \mu| \le \frac{z\,D_n}{\sqrt{n}}\Bigr)
   $$
   converges to $\Phi(z) - \Phi(-z)$. The same holds with $<$ in place of $\le$. Here outcomes with $D_n(\omega) = 0$ need not be excluded.
:::

## 직관

중심극한정리는 $\sqrt{n}\,(\overline{S}_n - \mu)$를 $\sigma$로 나눕니다. 그런데 나온 값들만 보고 $\mu$를 어림하려는 사람은 대개 $\sigma$도 모릅니다. 값들로 어림한 $\sigma$, 곧 표본표준편차를 대신 넣고 싶지만, 그것은 결과마다 달라지는 확률변수이고 분자와 같은 값들로 만들어져 분자와 독립이 아닐 수 있습니다.

그래도 되는 까닭은 $n$이 커지면 표본표준편차가 높은 확률로 $\sigma$에 가깝다는 데 있습니다. $R_n$은 표준화한 합에 $1$에 가까운 수 $\sigma/D_n$을 곱한 것이고, $1$로 확률수렴하는 확률변수를 곱하는 일은 [[perturbation-of-convergence-in-distribution|작은 교란]]이어서 분포의 극한을 바꾸지 못합니다. 교란과 처음 확률변수가 독립일 필요가 없다는 것이 여기서 쓰입니다.

나눌 수 없는 결과도 살펴야 합니다. 값이 모두 같으면 표본분산은 $0$입니다. 이런 결과를 확률공간에서 지울 수는 없으므로 값을 하나 정해 줍니다. (3)은 무엇으로 정하든 상관없다고 말합니다. $\sigma > 0$이라 그런 결과의 확률이 $0$으로 가기 때문입니다. (4)는 아예 나누지 않고 부등식의 양쪽에 $D_n$을 곱해 둔 꼴이어서 이런 걱정이 필요 없습니다.

이 정리는 극한의 정리입니다. $n$ 하나에서 $Q_n$의 분포가 어떤지, $n$이 작을 때 $\Phi$와 얼마나 다른지는 말하지 않습니다.

## 증명

:::idea
$W_n = (S_n - n\mu)/(\sigma\sqrt{n})$이라 하면 $R_n = g(D_n)\,W_n$이다. 여기서 $x > 0$이면 $g(x) = \sigma/x$이고 $g(0) = 0$이다. $g$는 $\sigma$에서 연속이므로 $g(D_n)$은 $1$로 확률수렴한다.
:::

:::hint
$g$가 $0$에서 연속이 아니라는 것은 문제가 되지 않습니다. 확률수렴의 (4)는 극한 $\sigma$에서의 연속만 요구합니다.
:::

:::hint
(4)에서는 사건 $\{|\overline{S}_n - \mu| \le zD_n/\sqrt{n}\}$과 $\{|R_n| \le z\}$가 어디서 다를 수 있는지 보세요.
:::

:::proof
**1의 증명.** $W_n$을 [[central-limit-theorem|중심극한정리]]의 표준화한 합 $(S_n - n\mu)/(\sigma\sqrt{n})$이라 하자. $S_n - n\mu = n(\overline{S}_n - \mu)$이므로 $\sqrt{n}\,(\overline{S}_n - \mu) = \sigma W_n$이다.

$E = \{x \in \mathbb{R} : 0 \le x\}$로 두고 $g : E \to \mathbb{R}$를 $x > 0$이면 $g(x) = \sigma/x$, $g(0) = 0$으로 정한다. $A = \{x \in E : |x - \sigma| < \sigma\}$의 원소는 모두 양수이고, $A$ 위에서 $g$는 상수 $\sigma$를 항등함수로 나눈 것이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (2)에 의해 $\sigma$에서 연속이다. [[continuous-function|연속함수]]의 (6)에 의해 $g$는 $\sigma$에서 연속이다. $D_n$의 값은 모두 $E$에 들고 $D_n$은 $\sigma$로 확률수렴하므로, [[convergence-in-probability|확률수렴]]의 (4)에 의해 $g(D_n)$은 $g(\sigma) = 1$로 확률수렴한다.

$D_n(\omega) > 0$이면 $g(D_n(\omega))\,W_n(\omega) = \sigma W_n(\omega)/D_n(\omega) = R_n(\omega)$이고, $D_n(\omega) = 0$이면 양쪽이 모두 $0$이다. 곧 $R_n = g(D_n)\,W_n$이다. 중심극한정리의 (1)에 의해 $W_n$은 $\Phi$로 분포수렴하므로, [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (2)에 의해 $R_n$은 $\Phi$로 분포수렴한다.

**2의 증명.** 서로 독립이면 쌍마다 독립이므로 [[sample-variance|표본분산]]의 (3)–(5)의 가정이 성립한다. 표본분산의 (1)의 (ii)에 의해 $V_n$은 $0$ 이상이고, (4)에 의해 $\sqrt{V_n}$은 $\sigma$로 확률수렴한다. $\sqrt{V_n(\omega)} > 0$인 것은 정확히 $V_n(\omega) > 0$일 때이다. (1)을 쓴다.

**3의 증명.** $D_n(\omega) = 0$이면 $|D_n(\omega) - \sigma| = \sigma$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해
$$
\begin{aligned}
0 &\le P_n(D_n = 0) \\
&\le P_n(|D_n - \sigma| \ge \sigma)
\end{aligned}
$$
이고, $\sigma > 0$이므로 오른쪽의 수열은 $0$으로 수렴한다. [[squeeze-lemma|조임 정리]]에 의해 $P_n(D_n = 0)$의 수열도 그렇다. $\{R_n \ne R'_n\} \subseteq \{D_n = 0\}$이므로 $P_n(R_n \ne R'_n)$의 수열도 $0$으로 수렴하고, 작은 교란과 분포수렴의 (4)에 의해 $R'_n$은 $\Phi$로 분포수렴한다.

**4의 증명.** $G_n = \{|\overline{S}_n - \mu| \le zD_n/\sqrt{n}\}$, $H_n = \{-z \le R_n \le z\}$로 두자. $D_n(\omega) > 0$이면 $\omega \in G_n$인 것은 정확히 $|R_n(\omega)| \le z$, 곧 $\omega \in H_n$일 때이다. 그러므로 $G_n - H_n$과 $H_n - G_n$은 모두 $\{D_n = 0\}$의 부분집합이다. 확률의 기본 성질의 (4)에 의해
$$
\begin{aligned}
P_n(G_n) &= P_n(G_n \cap H_n) \\
&\quad + P_n(G_n - H_n), \\
P_n(H_n) &= P_n(G_n \cap H_n) \\
&\quad + P_n(H_n - G_n)
\end{aligned}
$$
이므로 $|P_n(G_n) - P_n(H_n)| \le P_n(D_n = 0)$이다. $-z < z$이므로 (1)과 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)에 의해 $P_n(H_n)$의 수열은 $\Phi(z) - \Phi(-z)$로 수렴하고, (3)에 의해 두 수열의 차는 $0$으로 수렴한다. 따라서 $P_n(G_n)$의 수열도 $\Phi(z) - \Phi(-z)$로 수렴한다. $\le$를 모두 $<$로 바꾸어도 같은 논법이 그대로 통한다.
:::

## 예시와 반례

:::example[공정한 부호 세 개]
$X_{3,1}, X_{3,2}, X_{3,3}$이 서로 독립인 [[sums-of-random-signs|공정한 부호]]라 합시다. $\mu = 0$, $\sigma = 1$입니다. 세 값이 모두 같을 확률은 $1/4$이고 그때 $V_3 = 0$이므로 $Q_3 = 0$입니다. 나머지 결과에서는 $\overline{S}_3 = \pm\tfrac13$이고 $V_3 = \tfrac12(3 - 3 \cdot \tfrac19) = \tfrac43$이어서 $Q_3 = \pm\tfrac12$입니다. $Q_3$의 값은 $0$, $\tfrac12$, $-\tfrac12$ 셋뿐입니다. 한편 표준화한 합 $W_3$의 값은 $\pm\sqrt3$, $\pm\tfrac{1}{\sqrt3}$입니다. $n = 3$에서는 두 확률변수의 분포가 많이 다르고, 정리는 $n$이 커질 때의 극한이 같다고만 말합니다.
:::

:::example[n 으로 나눈 표본분산]
$n - 1$ 대신 $n$으로 나눈 $\tfrac{n-1}{n}V_n$도 $v$로 확률수렴하므로 그 제곱근을 $D_n$으로 써도 됩니다. $V_n(\omega) > 0$인 결과에서 두 $R_n$은 상수배 $\sqrt{n/(n-1)}$만큼 다르고, 극한은 같습니다.
:::

:::counterexample[다른 수로 확률수렴하는 확률변수로 나누기]
$D_n$을 값이 $2\sigma$인 상수로 두면 $R_n = W_n/2$이고 $P_n(R_n \le t) = P_n(W_n \le 2t)$의 수열은 $\Phi(2t)$로 수렴합니다. $t = 1$에서 $\Phi(2) \ne \Phi(1)$이므로 $R_n$은 $\Phi$로 분포수렴하지 않습니다. $D_n$이 $\sigma$로 확률수렴한다는 가정이 필요합니다.
:::

:::counterexample[분산이 0 인 분포에서 표본표준편차로 나누기]
$v = 0$이면 $2$ 이상인 모든 $n$에서 확률 $1$로 $V_n = 0$이고, $Q_n$을 위와 같은 식으로 정하면 확률 $1$로 $Q_n = 0$입니다. $t < 0$에서 $P_n(Q_n \le t) = 0$이지만 $\Phi(t) > 0$이므로 $\Phi$로 분포수렴하지 않습니다.
:::

## 확인 질문

:::check[증명에서 Dₙ 과 Wₙ 의 독립을 쓰지 않은 것은 어디에서 드러나는가?]
작은 교란과 분포수렴의 (2)를 쓴 자리입니다. 그 진술은 같은 $n$의 확률변수들이 같은 확률공간 위에 있기만 하면 되고 독립을 요구하지 않습니다.
:::

:::check[(4)의 사건에서 Dₙ(ω) = 0 이면 언제 부등식이 성립하는가?]
$\le$이면 $|\overline{S}_n(\omega) - \mu| \le 0$, 곧 $\overline{S}_n(\omega) = \mu$일 때만 성립하고, $<$이면 성립하지 않습니다. 어느 쪽이든 이런 결과의 확률이 $0$으로 가므로 극한에는 영향이 없습니다.
:::

:::check[v > 0 이라는 가정은 증명의 어디에 쓰였는가?]
$W_n$을 만들 때 $\sigma$로 나누는 데, $g$가 $\sigma$에서 연속이라는 데, 그리고 $P_n(D_n = 0)$이 $0$으로 간다는 데 쓰였습니다.
:::
