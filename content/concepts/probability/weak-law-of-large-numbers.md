---
title: 약한 큰 수의 법칙
title_en: Weak Law of Large Numbers
aliases: [큰 수의 법칙, 대수의 법칙, 평균의 법칙, law of large numbers, weak law of large numbers, law of averages]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: 자연수 n 마다 이산 확률공간 위에 분산이 공통의 수 R 이하이고 쌍마다 상관없는 확률변수 n 개가 있으면, 그 평균이 기댓값들의 평균에서 ε 이상 떨어질 확률은 R/(nε²) 이하이고 n 이 커지면 0 으로 수렴한다. 서로 독립이고 같은 분포를 따르는 경우와, 그런 확률공간과 확률변수가 곱 확률공간으로 있다는 것을 함께 다룬다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, archimedean-property, finite-sum-of-reals, linearity-and-order-of-finite-sums, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, squeeze-lemma, discrete-probability-space, properties-of-probability, uniform-distribution, product-probability-space, random-variable-and-its-distribution, independent-random-variables, no-infinite-independent-family-on-discrete-space, expectation, linearity-of-expectation, variance, covariance-and-correlation, variance-of-a-sum, chebyshev-inequality]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 8.1절 Law of Large Numbers for Discrete Random Variables, 소절 Law of Large Numbers 의 Theorem 8.2 와 그 증명 (p.307), 소절 Law of Averages (p.307), Example 8.2 (p.308), Example 8.3 (p.310), 소절 Historical Remarks (p.310), 연습문제 11, 12 (p.313); 4.1절 Discrete Conditional Probability, Definition 4.5 와 그 다음 문단 (p.144); 6.2절 Variance of Discrete Random Variables, Theorem 6.9 (p.260); 8.2절 Law of Large Numbers for Continuous Random Variables, 연습문제 9 (p.322); 9.3절 Central Limit Theorem for Continuous Independent Trials, Example 9.9 (p.358)
    checked: original
    note: "출처 Theorem 8.2(p.307)는 X1, …, Xn 이 독립 시행 과정(independent trials process)이고 기댓값 µ 와 분산 σ² 이 유한할 때 모든 ε > 0 에서 P(|Sn/n − µ| ≥ ε) → 0 (n → ∞) 이라고 진술하고, 증명은 Theorem 6.9(p.260)로 V(Sn/n) = σ²/n 을 얻은 뒤 체비쇼프 부등식을 쓴다. 출처의 진술은 X1, …, Xn 이 놓인 표본공간을 적지 않는다. 출처 Definition 4.5(p.144)는 독립 시행 과정을 서로 독립이고 같은 분포를 갖는 확률변수의 열로 정의하고, 그 다음 문단(p.144)은 결과가 R = {r1, …, rs} 인 실험을 n 번 거듭하는 표본공간을 Ω = R × R × ⋯ × R 로, 그 위의 Xj 를 j번째 좌표로 만든다. 그래서 출처의 n → ∞ 은 n 마다 다른 표본공간 위의 확률들로 이루어진 수열의 극한이다. 이 항목은 n 마다 다른 이산 확률공간을 진술에 적고, (4)는 출처의 이 구성을 곱 확률공간으로 옮긴 것이다. 출처 8.1절 연습문제 12(p.313, Chebyshev)는 분포가 다를 수 있는 독립 확률변수 X1, …, Xn 에서 mk = E(Xk), σk² = V(Xk) < R, Mn = m1 + ⋯ + mn 일 때 P(|Sn/n − Mn/n| < ε) → 1 을 보이게 하는데, 이것은 (2)를 독립인 경우로 좁힌 것이고 Mn/n 이 이 항목의 \\bar{\\mu}_n 이다. (2)는 독립 대신 쌍마다 상관없다는 것만 가정한다. 출처 p.310 의 Historical Remarks 는 체비쇼프가 이 일반형(연습문제 12)을 증명하려고 그의 부등식을 만들었다고 적는다. 이름 '약한 큰 수의 법칙'은 출처 p.307 의 소절 Law of Averages 가 'often called the \"Weak Law of Large Numbers\"' 라고 적은 것을 따랐다. 예시 '0, 1, 2 에서 고르게 뽑기를 거듭할 때'는 출처 Example 8.2(p.308)가 주사위를 n 번 굴린 평균에 이 정리를 쓰는 것, Example 8.3(p.310)이 성공 확률 .3 인 베르누이 시행에서 체비쇼프 어림 .21/(n(.1)²) 을 계산하는 것과 같은 종류이다. 확인 질문 '분산이 모두 $1$ 이하이고 쌍마다 상관없는 확률변수 $n$개의 평균이 $\\bar{\\mu}_n$에서 $1/10$ 이상 떨어질 확률을 (1)로 $1/100$ 이하라고 보장하려면 $n$이 얼마 이상이면 되는가?'는 출처 8.2절 연습문제 9 의 (b), (c)(p.322)가 [0, 20] 에서 고른 수 20 개와 100 개의 평균이 8 과 12 사이에 있을 확률의 아래 어림을 묻는 것, 9.3절 Example 9.9(p.358)가 측량의 평균이 .0001 안에 들 확률이 .95 를 넘도록 체비쇼프 어림으로 n ≥ 80 을 얻는 것과 같은 발상이고, 예시 '0, 1, 2 에서 고르게 뽑기를 거듭할 때'의 n ≥ 54 도 같은 계산이다. 반례 '모든 번호가 같은 확률변수인 경우'와 관련하여, 출처 8.1절 연습문제 11(p.313)은 두 동전 가운데 하나를 무작위로 고른 뒤 그 동전을 n 번 던질 때 큰 수의 법칙으로 앞면의 비율을 예측할 수 있는지 묻는데, 이것도 던지기들이 서로 독립이 아닌 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(등호 조건 (3)을 마르코프 등호로 다시 따짐, Thm 8.1 증명의 'positive' 원문 확인). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값은 [[expectation|기댓값]]의 것이고, 분산이 있다는 것과 $\operatorname{Var}$는 [[variance|분산]]의 것이며, 쌍마다 상관없다는 것은 [[covariance-and-correlation|공분산과 상관계수]]의 것이다. 확률변수의 합 $X_1 + \cdots + X_n$과 그 평균 $\tfrac{1}{n}(X_1 + \cdots + X_n)$은 [[variance-of-a-sum|합의 분산]]의 (4)의 것이고, $\{|Y - c| \ge \varepsilon\}$, $\{|Y - c| < \varepsilon\}$과 그 확률은 [[chebyshev-inequality|체비쇼프 부등식]]의 것이다. 쌍마다 독립과 서로 독립, 좌표 함수는 [[independent-random-variables|독립인 확률변수]]의 것이고, 곱 확률공간은 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 수열, 수렴과 $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이고, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 모든 $X_{n,i}$의 분산이 있다고 하자. $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$은 $(\Omega_n, m_n)$ 위의 확률, 기댓값, 분산이다.
$$
\begin{aligned}
S_n &= X_{n,1} + \cdots + X_{n,n}, \\
\overline{S}_n &= \tfrac{1}{n} S_n, \qquad \bar{\mu}_n = \mathbb{E}_n(\overline{S}_n)
\end{aligned}
$$
로 쓴다. [[variance-of-a-sum|합의 분산]]의 (4)에 의해 $\overline{S}_n$의 분산이 있고 $\bar{\mu}_n = \tfrac{1}{n} \sum_{i=1}^{n} \mathbb{E}_n(X_{n,i})$이다. 아래 (2), (3)의 수열은 [[sequence]]의 (1)로 정한 것이다. $\varepsilon$은 양의 실수이고 $R$는 실수이다.

1. ($n$ 하나에서의 어림) $n$이 자연수이고, $X_{n,1}, \dots, X_{n,n}$이 쌍마다 상관없으며 모든 $i$에서 $\operatorname{Var}_n(X_{n,i}) \le R$이면
   $$
   \begin{aligned}
   P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) &\le \frac{R}{n\varepsilon^2}, \\
   P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon) &\ge 1 - \frac{R}{n\varepsilon^2}
   \end{aligned}
   $$
   이다.
2. (약한 큰 수의 법칙) 모든 자연수 $n$에서 $X_{n,1}, \dots, X_{n,n}$이 쌍마다 상관없고, 모든 $n$과 $1 \le i \le n$인 모든 $i$에서 $\operatorname{Var}_n(X_{n,i}) \le R$이면
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) &= 0, \\
   \lim_{n \to \infty} P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon) &= 1
   \end{aligned}
   $$
   이다. 특히 실수 $\mu$가 있어 모든 $n$, $i$에서 $\mathbb{E}_n(X_{n,i}) = \mu$이면 모든 $n$에서 $\bar{\mu}_n = \mu$이므로, 위의 두 극한에서 $\bar{\mu}_n$을 $\mu$로 바꾸어도 된다.
3. (같은 분포를 따르는 경우) $(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $\sum_{t \in T} t^2\,\nu(t) < \infty$라 하자. [[variance|분산]]의 (5)의 (ii)에 의해 실수
   $$
   \begin{aligned}
   \mu &= \sum_{t \in T} t\,\nu(t), \\
   v &= \sum_{t \in T} (t - \mu)^2\,\nu(t)
   \end{aligned}
   $$
   가 정해진다. 모든 $n$에서 $X_{n,1}, \dots, X_{n,n}$이 쌍마다 독립이고(서로 독립이면 그렇다) 모든 $n$, $i$에서 $X_{n,i}$가 $(T, \nu)$를 따르면, 모든 $n$, $i$에서 $\mathbb{E}_n(X_{n,i}) = \mu$, $\operatorname{Var}_n(X_{n,i}) = v$이고, 모든 $n$에서 $\bar{\mu}_n = \mu$, $\operatorname{Var}_n(\overline{S}_n) = v/n$,
   $$
   P_n(|\overline{S}_n - \mu| \ge \varepsilon) \le \frac{v}{n\varepsilon^2}
   $$
   이며, $n$번째 항이 $P_n(|\overline{S}_n - \mu| \ge \varepsilon)$인 수열은 $0$으로, $n$번째 항이 $P_n(|\overline{S}_n - \mu| < \varepsilon)$인 수열은 $1$로 수렴한다.
4. (그런 확률공간이 있다) (3)의 $(T, \nu)$에 대하여, 자연수 $n$마다 $(\Omega_n, m_n)$을 곱 확률공간의 정의에서 그 항목의 집합 $X$를 $\mathbb{R}$로, $1 \le i \le n$인 모든 $i$에서 $(\Omega_i, m_i)$를 $(T, \nu)$로 둔 곱 확률공간으로 하고, $X_{n,i}$를 그 $i$번째 좌표 함수로 두자. 그러면 모든 $n$에서 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 모두 $(T, \nu)$를 따르며 분산이 있다. 따라서 (3)의 가정이 성립한다.
:::

:::english
Discrete probability spaces, probabilities, and probability mass functions are as in the entry on discrete probability spaces, and random variables and following a distribution are as in the entry on random variables and their distributions. Expectation is as in the entry on expected value, having a variance and $\operatorname{Var}$ are as in the entry on variance, and being pairwise uncorrelated is as in the entry on covariance and correlation. The sum $X_1 + \cdots + X_n$ of random variables and its average $\tfrac{1}{n}(X_1 + \cdots + X_n)$ are as in (4) of the entry on the variance of a sum, and $\{|Y - c| \ge \varepsilon\}$, $\{|Y - c| < \varepsilon\}$ and their probabilities are as in the entry on Chebyshev's inequality. Pairwise and mutual independence and coordinate functions are as in the entry on independent random variables, and product probability spaces are as in the entry on product probability spaces and Bernoulli trials. Sequences, convergence, and $\lim_{n \to \infty}$ are as in the entries on sequences, limits of sequences, and uniqueness of limits, and finite sums are as in the entry on finite sums of reals.

Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables $X_{n,1}, \dots, X_{n,n}$ on it are given, and that every $X_{n,i}$ has a variance. Let $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$ be the probability, expectation, and variance on $(\Omega_n, m_n)$. Write
$$
\begin{aligned}
S_n &= X_{n,1} + \cdots + X_{n,n}, \\
\overline{S}_n &= \tfrac{1}{n} S_n, \qquad \bar{\mu}_n = \mathbb{E}_n(\overline{S}_n).
\end{aligned}
$$
By (4) of the entry on the variance of a sum, $\overline{S}_n$ has a variance and $\bar{\mu}_n = \tfrac{1}{n} \sum_{i=1}^{n} \mathbb{E}_n(X_{n,i})$. The sequences in (2) and (3) below are defined by (1) of the entry on sequences. Let $\varepsilon$ be a positive real number and $R$ a real number.

1. (Estimate for a single $n$) If $n$ is a natural number, $X_{n,1}, \dots, X_{n,n}$ are pairwise uncorrelated, and $\operatorname{Var}_n(X_{n,i}) \le R$ for all $i$, then
   $$
   \begin{aligned}
   P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) &\le \frac{R}{n\varepsilon^2}, \\
   P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon) &\ge 1 - \frac{R}{n\varepsilon^2}.
   \end{aligned}
   $$
2. (Weak law of large numbers) If for every natural number $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ are pairwise uncorrelated, and $\operatorname{Var}_n(X_{n,i}) \le R$ for all $n$ and all $i$ with $1 \le i \le n$, then
   $$
   \begin{aligned}
   \lim_{n \to \infty} P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) &= 0, \\
   \lim_{n \to \infty} P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon) &= 1.
   \end{aligned}
   $$
   In particular, if there is a real number $\mu$ with $\mathbb{E}_n(X_{n,i}) = \mu$ for all $n$, $i$, then $\bar{\mu}_n = \mu$ for all $n$, so $\bar{\mu}_n$ may be replaced by $\mu$ in the two limits above.
3. (Identically distributed case) Let $(T, \nu)$ be a discrete probability space with $T \subseteq \mathbb{R}$ and $\sum_{t \in T} t^2\,\nu(t) < \infty$. By (5)(ii) of the entry on variance, the real numbers
   $$
   \begin{aligned}
   \mu &= \sum_{t \in T} t\,\nu(t), \\
   v &= \sum_{t \in T} (t - \mu)^2\,\nu(t)
   \end{aligned}
   $$
   are defined. If for every $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ are pairwise independent (as they are when mutually independent) and every $X_{n,i}$ follows $(T, \nu)$, then $\mathbb{E}_n(X_{n,i}) = \mu$ and $\operatorname{Var}_n(X_{n,i}) = v$ for all $n$, $i$; for every $n$ we have $\bar{\mu}_n = \mu$, $\operatorname{Var}_n(\overline{S}_n) = v/n$, and
   $$
   P_n(|\overline{S}_n - \mu| \ge \varepsilon) \le \frac{v}{n\varepsilon^2};
   $$
   and the sequence whose $n$th term is $P_n(|\overline{S}_n - \mu| \ge \varepsilon)$ converges to $0$, while the one whose $n$th term is $P_n(|\overline{S}_n - \mu| < \varepsilon)$ converges to $1$.
4. (Such spaces exist) For $(T, \nu)$ as in (3), for each natural number $n$ let $(\Omega_n, m_n)$ be the product probability space obtained by taking the set $X$ in the definition of product probability spaces to be $\mathbb{R}$ and $(\Omega_i, m_i) = (T, \nu)$ for all $1 \le i \le n$, and let $X_{n,i}$ be its $i$th coordinate function. Then for every $n$ the random variables $X_{n,1}, \dots, X_{n,n}$ are mutually independent, all follow $(T, \nu)$, and have variances. Hence the hypotheses of (3) hold.
:::

## 직관

같은 실험을 $n$번 되풀이해 결과의 평균을 내면, $n$이 클수록 그 평균이 기댓값 가까이에 몰린다는 정리입니다. 평균 $\overline{S}_n$의 분산은 쌍마다 상관없으면 분산들의 합을 $n^2$으로 나눈 것이어서 $R/n$ 이하이고([[variance-of-a-sum|합의 분산]]의 (4)), [[chebyshev-inequality|체비쇼프 부등식]]이 분산이 작은 확률변수는 기댓값에서 멀리 떨어지기 어렵다고 말해 주므로 (1)이 나옵니다. $n$이 커지면 $R/(n\varepsilon^2)$이 $0$으로 가므로 (2)가 나옵니다. 분산이 있다는 것 말고 가정에서 실제로 쓰는 것은, 서로 독립이 아니라 쌍마다 상관없다는 것과 분산의 공통 위 어림 $R$뿐입니다. 아래 두 반례가 둘 가운데 하나만 빠져도 결론이 깨질 수 있음을 보입니다.

진술이 하나의 확률공간 위의 확률변수의 무한열이 아니라 $n$마다 다른 확률공간 $(\Omega_n, m_n)$ 위에 있는 까닭은 이렇습니다. [[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]의 (4)에 의해, 하나의 이산 확률공간 위에서 처음 $n$개가 모든 $n$에서 서로 독립이고 모두 같은 분포를 갖는 확률변수의 무한열은 확률 $1$로 상수인 것뿐입니다. 그래서 주사위를 끝없이 던지는 것처럼 서로 독립이고 같은 분포를 따르는 상수가 아닌 확률변수들은 하나의 이산 확률공간 위에 함께 둘 수 없고, 이 항목은 $n$번 던지는 실험마다 따로 곱 확률공간을 둡니다((4)).

(1)은 극한을 말하지 않고 $n$ 하나에서 확률을 직접 누르므로, "몇 번 되풀이하면 충분한가"에 답할 때 쓰입니다. 다만 체비쇼프 부등식에서 온 어림이라 실제 확률보다 훨씬 클 때가 많습니다.

## 증명

:::idea
합의 분산의 (4)로 $\operatorname{Var}_n(\overline{S}_n) \le R/n$을 얻고, $\overline{S}_n$에 체비쇼프 부등식을 쓴다. 극한은 $0 \le P_n(\cdots) \le (R\varepsilon^{-2})\,n^{-1}$에 조임 정리를 쓴다.
:::

:::hint
$\overline{S}_n$ 하나를 확률변수로 보고 그 기댓값과 분산을 먼저 구해 보세요. (3)에서는 쌍마다 독립이면 쌍마다 상관없다는 것을 씁니다.
:::

:::proof
[[variance-of-a-sum|합의 분산]]의 번호를 "합의 분산의 (4)"처럼, [[chebyshev-inequality|체비쇼프 부등식]]의 번호를 "체비쇼프의 (1)"처럼, [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (4)"처럼 쓴다. 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)와 뺄셈·나눗셈의 정의를 쓴다. $0 < \varepsilon$이므로 [[power-of-a-real-number]]의 (6)의 (i)에 의해 $0 < \varepsilon^2$이고, 순서의 (6)의 (i)에 의해 $0 < (\varepsilon^2)^{-1}$이다. 자연수 $n$은 양수이므로 같은 이유로 $0 < n^{-1}$이다.

**(1)의 증명.** 합의 분산의 (4)를 $(\Omega_n, m_n)$과 $X_{n,1}, \dots, X_{n,n}$에 쓰면 $\overline{S}_n$의 분산이 있고, 그 (4)의 (ii)에 의해 $\operatorname{Var}_n(\overline{S}_n) \le R/n$이다. 체비쇼프의 (1)을 $\overline{S}_n$과 그 기댓값 $\bar{\mu}_n$에 쓰면
$$
P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) \le \frac{\operatorname{Var}_n(\overline{S}_n)}{\varepsilon^2}
$$
이다. $\operatorname{Var}_n(\overline{S}_n) \le R/n$의 양변에 $0 < (\varepsilon^2)^{-1}$을 곱하면 순서의 (4)의 (iii)에 의해 $\operatorname{Var}_n(\overline{S}_n)/\varepsilon^2 \le (R/n)/\varepsilon^2 = R/(n\varepsilon^2)$이고, 순서의 (1)의 (v)에 의해 첫째 부등식이 나온다. 체비쇼프의 (1)에 의해 $P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon) = 1 - P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon)$이고, 첫째 부등식에 순서의 (3)의 (iii)과 (2)의 (i)을 쓰면 이것은 $1 - R/(n\varepsilon^2)$ 이상이다.

**(2)의 증명.** $a_n = P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon)$, $b_n = P_n(|\overline{S}_n - \bar{\mu}_n| < \varepsilon)$, $c = R\,(\varepsilon^2)^{-1}$로 둔다. $a_n$은 확률이므로 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le a_n$이고, (1)에 의해 모든 자연수 $n$에서
$$
0 \le a_n \le \frac{R}{n\varepsilon^2} = c\,n^{-1}
$$
이다. [[basic-limits|기본적인 극한]]의 (2)에 의해 $n$번째 항이 $n^{-1}$인 수열은 $0$으로 수렴하고, [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $n$번째 항이 $c\,n^{-1}$인 수열은 $c \cdot 0 = 0$으로 수렴한다. 모든 항이 $0$인 수열은 기본적인 극한의 (1)에 의해 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(a_n)$은 $0$으로 수렴한다. 체비쇼프의 (1)에 의해 $b_n = 1 - a_n = 1 + (-1)\,a_n$이므로, 합과 곱의 극한의 (5)를 두 번 쓰면 $(b_n)$은 $1 + (-1) \cdot 0 = 1$로 수렴한다.

모든 $n$, $i$에서 $\mathbb{E}_n(X_{n,i}) = \mu$이면 합의 분산의 (4)의 둘째 문장에 의해 $\bar{\mu}_n = \mu$이므로, 두 수열은 $\bar{\mu}_n$을 $\mu$로 바꾼 것과 항마다 같다.

**(3)의 증명.** $n$과 $i$를 잡는다. $X_{n,i}$가 $(T, \nu)$를 따르고 $\sum_{t \in T} t^2\,\nu(t) < \infty$이므로 [[variance|분산]]의 (5)의 (i), (ii)에 의해 $X_{n,i}$의 분산이 있고 $\mathbb{E}_n(X_{n,i}) = \mu$, $\operatorname{Var}_n(X_{n,i}) = v$이다. 서로 독립이면 [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)에 의해 쌍마다 독립이고, 쌍마다 독립이면 [[covariance-and-correlation|공분산과 상관계수]]의 (4)에 의해 $X_{n,1}, \dots, X_{n,n}$은 쌍마다 상관없다. 합의 분산의 (4)의 둘째 문장과 (iii)에 의해 $\bar{\mu}_n = \mu$이고 $\operatorname{Var}_n(\overline{S}_n) = v/n$이다. 체비쇼프의 (1)을 $\overline{S}_n$에 쓰면 $P_n(|\overline{S}_n - \mu| \ge \varepsilon) \le (v/n)/\varepsilon^2 = v/(n\varepsilon^2)$이다. 모든 $n$, $i$에서 $\operatorname{Var}_n(X_{n,i}) = v \le v$이므로 (2)를 $R = v$로 쓰면 두 수열의 수렴이 나온다.

**(4)의 증명.** $n$을 잡는다. $T \subseteq \mathbb{R}$이므로 곱 확률공간의 정의의 조건이 맞고, 독립인 확률변수의 (6)의 (i)을 그 항목의 집합 $W$를 $\mathbb{R}$로 두어 쓰면 좌표 함수 $X_{n,1}, \dots, X_{n,n}$은 $\Omega_n$에서 $\mathbb{R}$로의 함수, 곧 확률변수이고, 서로 독립이며 모두 $(T, \nu)$를 따른다. $\sum_{t \in T} t^2\,\nu(t) < \infty$이므로 분산의 (5)의 (i)에 의해 모두 분산이 있다. 서로 독립이므로 독립인 확률변수의 (4)의 (i)에 의해 쌍마다 독립이고, (3)의 가정이 모두 성립한다.
:::

## 예시와 반례

:::example[0, 1, 2 에서 고르게 뽑기를 거듭할 때]
$T = \{0, 1, 2\}$이고 $\nu$가 $T$ 위의 [[uniform-distribution|균등 분포]]라 하고, (4)의 곱 확률공간과 좌표 함수를 씁니다. $\mu = \tfrac{0 + 1 + 2}{3} = 1$이고 $v = \tfrac{1 + 0 + 1}{3} = \tfrac{2}{3}$입니다. $\varepsilon = 1/2$이면 (3)은
$$
P_n\bigl(|\overline{S}_n - 1| \ge \tfrac{1}{2}\bigr) \le \frac{2/3}{n/4} = \frac{8}{3n}
$$
을 줍니다. 이 어림이 $1/20$ 이하인 것은 정확히 $160 \le 3n$일 때, 곧 $n \ge 54$일 때입니다($3 \cdot 53 = 159$, $3 \cdot 54 = 162$).

작은 $n$에서는 어림이 쓸모가 없습니다. $n = 2$이면 어림은 $4/3$입니다. 실제 확률을 세어 보면, $\Omega_2$는 $\{0, 1, 2\}$의 원소로 된 길이 $2$인 열 $9$개이고 각각의 확률이 $1/9$이며, $|\overline{S}_2 - 1| < 1/2$인 것은 $S_2 = 2$인 열 $(0, 2)$, $(1, 1)$, $(2, 0)$뿐입니다($\overline{S}_2$의 값은 $0$, $\tfrac{1}{2}$, $1$, $\tfrac{3}{2}$, $2$ 가운데 하나이기 때문입니다). 그래서 $P_2(|\overline{S}_2 - 1| \ge \tfrac{1}{2}) = 1 - 3/9 = 2/3$입니다.
:::

:::example[기댓값이 번호마다 다른 경우]
자연수 $i$마다 $T_i = \{i - 1, i + 1\}$이고 $\nu_i$가 $T_i$ 위의 균등 분포라 합시다. 자연수 $n$마다 $(\Omega_n, m_n)$을 $(T_1, \nu_1), \dots, (T_n, \nu_n)$의 곱 확률공간(그 항목의 집합 $X$는 $\mathbb{R}$)으로, $X_{n,i}$를 그 $i$번째 좌표 함수로 둡니다. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 $X_{n,i}$는 $(T_i, \nu_i)$를 따르므로, [[variance|분산]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
\mathbb{E}_n(X_{n,i}) &= \tfrac{(i - 1) + (i + 1)}{2} = i, \\
\operatorname{Var}_n(X_{n,i}) &= \tfrac{(-1)^2 + 1^2}{2} = 1
\end{aligned}
$$
입니다. [[covariance-and-correlation|공분산과 상관계수]]의 (4)에 의해 쌍마다 상관없으므로 (2)를 $R = 1$로 쓸 수 있고, $\bar{\mu}_n = \tfrac{1}{n}\sum_{i=1}^{n} i$에 대하여 $P_n(|\overline{S}_n - \bar{\mu}_n| \ge \varepsilon) \le 1/(n\varepsilon^2)$이고 이것은 $0$으로 수렴합니다. $X_{n,i}$들의 분포가 모두 다르지만, 기댓값에서 벗어난 양 $X_{n,i} - i$의 분산이 고르게 $1$ 이하이면 충분합니다. 평균 $\overline{S}_n$은 한 수 가까이가 아니라 $n$마다 다른 수 $\bar{\mu}_n$ 가까이에 몰립니다.
:::

:::counterexample[모든 번호가 같은 확률변수인 경우]
모든 자연수 $n$에서 $\Omega_n = \{-1, 1\}$ 위의 균등 분포를 두고, $1 \le i \le n$인 모든 $i$에서 $X_{n,i}(\omega) = \omega$라 합시다. 모든 $X_{n,i}$는 기댓값이 $0$이고 분산이 $1$이므로 분산은 $R = 1$ 이하입니다. 그런데 $\omega \in \Omega_n$에서 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 $S_n(\omega) = \sum_{i=1}^{n} \omega = n\omega$이므로 $\overline{S}_n(\omega) = \omega$이고, 모든 $n$에서 $\bar{\mu}_n = 0$이며
$$
P_n(|\overline{S}_n - 0| \ge 1) = 1
$$
입니다. 이 수열은 $0$으로 수렴하지 않습니다. $n \ge 2$이면 [[covariance-and-correlation|공분산과 상관계수]]의 (3)의 (i)에 의해 $\operatorname{Cov}(X_{n,1}, X_{n,2}) = \operatorname{Var}(X_{n,1}) = 1 \ne 0$이어서 쌍마다 상관없다는 가정이 성립하지 않습니다. 같은 동전을 한 번 던지고 그 결과를 $n$번 받아 적으면 평균이 모이지 않는 것과 같습니다.
:::

:::counterexample[첫째 확률변수의 분산만 커지는 경우]
자연수 $n$마다 $\Omega_n = \{-n, n\}$ 위의 균등 분포를 두고 $X_{n,1}(\omega) = \omega$, $2 \le i \le n$이면 $X_{n,i}(\omega) = 0$이라 합시다. 모든 $X_{n,i}$는 기댓값이 $0$이고, $\operatorname{Var}_n(X_{n,1}) = \tfrac{n^2 + n^2}{2} = n^2$, $i \ge 2$이면 $\operatorname{Var}_n(X_{n,i}) = 0$입니다. [[covariance-and-correlation|공분산과 상관계수]]의 (3)의 (ii)에 의해 상수인 확률변수와의 공분산은 $0$이므로 $X_{n,1}, \dots, X_{n,n}$은 쌍마다 상관없습니다.

$\omega \in \Omega_n$에서 [[finite-sum-of-reals|실수의 유한 합]]의 (1)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 $S_n(\omega) = \omega + \sum_{i=2}^{n} 0 = \omega$이므로 $\overline{S}_n(\omega) = \omega/n \in \{-1, 1\}$이고, 모든 $n$에서 $\bar{\mu}_n = 0$이며 $P_n(|\overline{S}_n - 0| \ge 1) = 1$입니다. 이 수열은 $0$으로 수렴하지 않습니다. 실수 $R$를 아무렇게나 잡아도 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $R < n$인 자연수 $n$이 있고 $1 \le n$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)에 의해 $n = n \cdot 1 \le n \cdot n = n^2$이어서 $R < n^2$이므로, 모든 분산이 $R$ 이하라는 가정이 성립하지 않습니다. $n$마다 따로 위 어림 $R_n = n^2$을 두면 (1)이 주는 어림은 $n^2/(n\varepsilon^2) = n/\varepsilon^2$이어서 아무것도 알려 주지 않습니다.
:::

## 확인 질문

:::check[분산이 모두 $1$ 이하이고 쌍마다 상관없는 확률변수 $n$개의 평균이 $\bar{\mu}_n$에서 $1/10$ 이상 떨어질 확률을 (1)로 $1/100$ 이하라고 보장하려면 $n$이 얼마 이상이면 되는가?]
$n \ge 10000$이면 됩니다. (1)의 어림은 $R/(n\varepsilon^2) = 1/(n/100) = 100/n$이고, $100/n \le 1/100$인 것은 정확히 $10000 \le n$일 때입니다.
:::

:::check[(2)의 가정에서 모든 $n$에 공통인 $R$ 대신 $n$마다 다른 위 어림 $R_n$을 두어도 결론이 성립하는가?]
그대로는 성립하지 않습니다. 반례 '첫째 확률변수의 분산만 커지는 경우'에서 $R_n = n^2$으로 두면 가정의 나머지는 모두 맞지만 확률이 늘 $1$입니다. 다만 (1)은 $n$ 하나에서의 진술이므로 $n$마다 $R = R_n$으로 쓸 수 있고, $n$번째 항이 $R_n/n$인 수열이 $0$으로 수렴하면 (2)의 증명과 같은 조임으로 결론이 성립합니다.
:::
