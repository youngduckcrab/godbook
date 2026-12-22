---
title: 기댓값만 있을 때의 큰 수의 법칙
title_en: The Law of Large Numbers with Only a Finite Mean
aliases: [분산이 없어도 되는 큰 수의 법칙, 기댓값만 가정한 약한 큰 수의 법칙, weak law of large numbers without variance]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: "자연수 n 마다 같은 분포를 따르고 쌍마다 독립인 확률변수 n 개의 평균은, 그 분포에 기댓값만 있으면 분산이 없어도 기댓값 μ 로 확률수렴한다. 값을 크기 c 에서 잘라 𝔼|평균 − μ| 를 c/√n 과 큰 값의 몫의 두 배로 어림하고, c 를 먼저 정한 뒤 n 을 키운다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, limit-of-sequence, archimedean-property, sum-of-nonnegative-terms-over-a-set, laws-of-exponential-function, indicator-function, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, variance-of-a-sum, weak-law-of-large-numbers, cumulative-distribution-function, convergence-in-probability, truncated-second-moment]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1절 Expected Value of Discrete Random Variables, Example 6.3 (p.227); 8.1절 Law of Large Numbers for Discrete Random Variables, Theorem 8.2 (p.307), 연습문제 11, 14 (p.313); 8.2절 Law of Large Numbers for Continuous Random Variables, Theorem 8.4 뒤의 문장 (p.317), 소절 Cauchy Case 의 Example 8.8 (p.320); 9.2절 Central Limit Theorem for Discrete Independent Trials, 연습문제 9 (p.355)"
    checked: original
    note: "Theorem 8.2 는 기댓값과 분산이 모두 유한한 독립 시행에서 P(|Sₙ/n − µ| ≥ ε) → 0 을 진술하고 체비쇼프 부등식으로 증명한다. 이 항목은 같은 결론을 분산의 가정 없이, 서로 독립 대신 쌍마다 독립으로 진술하고, 값을 잘라 분산이 있는 부분에만 분산의 어림을 쓴다. Example 8.8 은 기댓값이 정해지지 않는 코시 밀도에서 평균 Aₙ 의 밀도가 n 에 따라 달라지지 않아 큰 수의 법칙이 성립하지 않는다고 적는다. 반례 '기댓값이 없는 분포에서 평균이 모이지 않음'이 이산 분포로 같은 일을 보인다. 8.1절 연습문제 14 는 X 와 E(X) 의 차가 ε 이상일 확률을 E(|X − E(X)|)/ε 로 어림하게 하는데, (2)에서 (3)을 얻는 데 쓰는 부등식이다. 9.2절 연습문제 9 는 중심극한정리로 큰 수의 법칙을 증명하게 한다. 이 반례의 분포는 Example 6.3 이 St. Petersburg Paradox 라 부르는, 2ⁿ 을 확률 2^{−n} 으로 받는 게임의 분포이고, 출처는 기댓값이 없다는 것까지 다룬다. 8.2절은 연속인 경우의 정리 뒤에서(p.317) 분산이 무한하면 정리가 성립하지 않을 수 있다고 적으며 Example 8.8 을 가리키는데, 그 예는 기댓값도 정해지지 않는 경우이다. 8.1절 연습문제 11 은 두 동전 가운데 하나를 골라 n번 던질 때 앞면의 비율을 예측할 수 있는지 묻는다. 반례 '독립을 뺀 같은 항의 평균'과 같이 처음에 한 번 정해진 우연이 평균에 남는 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 쌍마다 독립과 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 확률수렴은 [[convergence-in-probability|확률수렴]]의 것이다. 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다.

$(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $\sum_{t \in T} |t|\,\nu(t) < \infty$라 하자. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $(T, \nu)$를 따르는 확률변수는 모두 기댓값이 있고, 그 기댓값은 $(T, \nu)$만으로 정해지는 실수
$$
\mu = \sum_{t \in T} t\,\nu(t)
$$
이다. 양의 실수 $c$에 대하여 $T_c = \{t \in T : |t| > c\}$로 두고
$$
\lambda(c) = \sum_{t \in T_c} |t|\,\nu(t)
$$
로 쓴다. 이것은 $0$ 이상인 실수이고, 이 항목 안에서만 쓰는 이름이다. 분산에 관한 가정은 두지 않는다. $\sum_{t \in T} t^2\,\nu(t)$는 $\infty$여도 된다.

자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 이들은 쌍마다 독립이며(서로 독립이면 그렇다) 모두 $(T, \nu)$를 따른다고 하자. $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$으로 쓴다. 다음이 성립한다.

1. ($n$ 하나에서의 어림) 모든 자연수 $n$에서 $\overline{S}_n$의 기댓값은 $\mu$이고, 모든 자연수 $n$과 모든 양의 실수 $c$에서
   $$
   \mathbb{E}_n(|\overline{S}_n - \mu|) \le \frac{c}{\sqrt{n}} + 2\lambda(c)
   $$
   이다.
2. (평균과의 차의 기댓값) $n$번째 항이 $\mathbb{E}_n(|\overline{S}_n - \mu|)$인 수열은 $0$으로 수렴한다.
3. (큰 수의 법칙) $\overline{S}_n$은 $\mu$로 확률수렴한다. 곧 모든 양의 실수 $\varepsilon$에서 $n$번째 항이 $P_n(|\overline{S}_n - \mu| \ge \varepsilon)$인 수열은 $0$으로 수렴한다.
4. (그런 확률공간이 있다) 자연수 $n$마다 $(\Omega_n, m_n)$을 $(T, \nu)$ $n$개의 [[product-probability-space|곱 확률공간]]으로, $X_{n,i}$를 그 $i$번째 좌표 함수로 두면 위의 가정이 성립한다.
:::

:::english
Discrete probability spaces, random variables, following a distribution, pairwise and mutual independence, the phrase "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given" with $P_n$, $\mathbb{E}_n$, convergence in probability, and sums of nonnegative terms over a set are those of the corresponding entries.

Let $(T, \nu)$ be a discrete probability space with $T \subseteq \mathbb{R}$ and $\sum_{t \in T} |t|\,\nu(t) < \infty$. Every random variable following $(T, \nu)$ has an expected value, namely the real number
$$
\mu = \sum_{t \in T} t\,\nu(t),
$$
which depends only on $(T, \nu)$. For a positive real number $c$ put $T_c = \{t \in T : |t| > c\}$ and
$$
\lambda(c) = \sum_{t \in T_c} |t|\,\nu(t),
$$
a nonnegative real number; this name is used only in this entry. No assumption is made on the variance: $\sum_{t \in T} t^2\,\nu(t)$ may be $\infty$.

For every natural number $n$ let a discrete probability space $(\Omega_n, m_n)$ and random variables $X_{n,1}, \dots, X_{n,n}$ on it be given which are pairwise independent (as they are when mutually independent) and all follow $(T, \nu)$. Write $\overline{S}_n = \tfrac1n(X_{n,1} + \cdots + X_{n,n})$. The following hold.

1. (Estimate for a single $n$) For every natural number $n$ the expected value of $\overline{S}_n$ is $\mu$, and for every natural number $n$ and every positive real $c$
   $$
   \mathbb{E}_n(|\overline{S}_n - \mu|) \le \frac{c}{\sqrt{n}} + 2\lambda(c).
   $$
2. (Expected distance from the mean) The sequence with $n$th term $\mathbb{E}_n(|\overline{S}_n - \mu|)$ converges to $0$.
3. (Law of large numbers) $\overline{S}_n$ converges in probability to $\mu$. That is, for every positive real $\varepsilon$ the sequence with $n$th term $P_n(|\overline{S}_n - \mu| \ge \varepsilon)$ converges to $0$.
4. (Such spaces exist) If for every natural number $n$ the space $(\Omega_n, m_n)$ is the product of $n$ copies of $(T, \nu)$ and $X_{n,i}$ is its $i$th coordinate function, then the assumptions above hold.
:::

## 직관

[[weak-law-of-large-numbers|약한 큰 수의 법칙]]은 분산을 썼습니다. 평균의 분산이 $v/n$이어서 $n$이 커지면 $0$으로 간다는 것이 증명의 전부였습니다. 분산이 없으면 이 길은 첫걸음부터 막힙니다. 그런데 결론에는 분산이 나오지 않습니다. 평균이 $\mu$ 근처에 모인다는 말은 $\mu$만 있으면 뜻이 있습니다.

막힌 까닭은 드물게 나오는 아주 큰 값입니다. 그래서 값을 크기 $c$에서 둘로 가릅니다. 크기가 $c$ 이하인 부분은 유계이므로 분산이 있고, 그 평균은 앞의 길로 다룰 수 있습니다. $c$보다 큰 부분은 분산이 없을 수 있지만, $c$를 크게 잡으면 기댓값에서 차지하는 몫 $\lambda(c)$가 작습니다. 이 부분은 평균을 내면 줄어들기를 바라지 않고, 처음부터 작다는 것만 씁니다.

(1)의 두 항은 $c$에 대해 다르게 움직입니다. $c$를 키우면 $\lambda(c)$는 커지지 않고 $0$으로 다가가지만 $c/\sqrt{n}$은 커집니다. 그래서 순서가 중요합니다. $c$를 먼저 크게 정해 둘째 항을 누르고, 그 $c$를 그대로 둔 채 $n$을 키웁니다. 얼마나 빨리 모이는지는 $\lambda(c)$가 얼마나 빨리 작아지는지에 달려 있고, 이 정리만으로는 알 수 없습니다.

이 정리는 $n$마다 확률공간이 다른 꼴의 진술이고, 한 번의 긴 실험에서 평균이 어떻게 움직이는지를 말하는 강한 큰 수의 법칙이 아닙니다.

## 증명

:::idea
$X_{n,i}$를 크기가 $c$ 이하인 부분 $Y_i$와 나머지 $Z_i$로 나눈다. $Y_i$의 평균은 분산으로, $Z_i$의 평균은 절댓값의 기댓값으로 어림한다.
:::

:::hint
$|D|$의 기댓값은 $D^2$의 기댓값의 제곱근 이하입니다. $D$를 $Y_i$의 평균에서 그 기댓값을 뺀 것으로 두세요.
:::

:::hint
$Z_i$ 쪽에서는 독립을 쓰지 않습니다. 삼각부등식이면 됩니다.
:::

:::proof
**1의 증명.** 자연수 $n$과 양의 실수 $c$를 정하고 $X_i = X_{n,i}$로 쓴다. 모든 $i$에서 $\mathbb{E}_n(X_i) = \mu$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 (2)에 의해 $\overline{S}_n$의 기댓값이 있고 $\mu$이다.

실수 $x$에 대하여 $|x| \le c$이면 $f(x) = x$, $|x| > c$이면 $f(x) = 0$으로 정하고 $g(x) = x - f(x)$로 둔다. $Y_i = f(X_i)$, $Z_i = g(X_i)$로 두면 $X_i = Y_i + Z_i$이다. $Y_i$와 $Z_i$의 평균을
$$
\begin{aligned}
\overline{Y} &= \tfrac1n(Y_1 + \cdots + Y_n), \\
\overline{Z} &= \tfrac1n(Z_1 + \cdots + Z_n)
\end{aligned}
$$
으로 쓰면 $\overline{S}_n = \overline{Y} + \overline{Z}$이다.

*$Y$ 쪽.* 모든 $\omega$에서 $|Y_i(\omega)| \le c$이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $Y_i$의 분산이 있고, 분산의 (2)와 기댓값의 선형성의 (4)에 의해
$$
\operatorname{Var}_n(Y_i) \le \mathbb{E}_n(Y_i^2) \le c^2
$$
이다. $i \ne j$이면 $X_i$와 $X_j$가 독립이므로 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 $Y_i$와 $Y_j$도 독립이다. 곧 $Y_1, \dots, Y_n$은 쌍마다 독립이다. [[variance-of-a-sum|합의 분산]]의 (3)과 분산의 (3)에 의해
$$
\begin{aligned}
\operatorname{Var}_n(\overline{Y}) &= \frac{1}{n^2}\sum_{i=1}^{n}\operatorname{Var}_n(Y_i) \\
&\le \frac{c^2}{n}
\end{aligned}
$$
이다. $D = \overline{Y} - \mathbb{E}_n(\overline{Y})$로 두면 $\mathbb{E}_n(D^2) = \operatorname{Var}_n(\overline{Y})$이고, $|D|$도 유계이므로 분산이 있다. 분산의 (2)를 확률변수 $|D|$에 쓰면 $\mathbb{E}_n(|D|)^2 \le \mathbb{E}_n(D^2) \le c^2/n$이다. 양쪽이 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해
$$
\mathbb{E}_n(|\overline{Y} - \mathbb{E}_n(\overline{Y})|) \le \frac{c}{\sqrt{n}}
$$
이다.

*$Z$ 쪽.* $|g(x)|$는 $|x| > c$이면 $|x|$이고 아니면 $0$이다. 분포로 구하는 기댓값의 (4)의 (i)에 의해 $\mathbb{E}_n(|Z_i|) = \sum_{t \in T}|g(t)|\,\nu(t) = \lambda(c)$이다. [[triangle-inequality|삼각부등식]]에 의해 모든 $\omega$에서 $|\overline{Z}(\omega)| \le \tfrac1n\sum_{i=1}^{n}|Z_i(\omega)|$이므로, 기댓값의 선형성의 (4)와 (5)에 의해 $\overline{Z}$의 기댓값이 있고
$$
|\mathbb{E}_n(\overline{Z})| \le \mathbb{E}_n(|\overline{Z}|) \le \lambda(c)
$$
이다. 따라서 $\mathbb{E}_n(|\overline{Z} - \mathbb{E}_n(\overline{Z})|) \le \mathbb{E}_n(|\overline{Z}|) + |\mathbb{E}_n(\overline{Z})| \le 2\lambda(c)$이다.

*합치기.* $\mu = \mathbb{E}_n(\overline{S}_n) = \mathbb{E}_n(\overline{Y}) + \mathbb{E}_n(\overline{Z})$이므로 모든 $\omega$에서
$$
\begin{aligned}
|\overline{S}_n - \mu| &\le |\overline{Y} - \mathbb{E}_n(\overline{Y})| \\
&\quad + |\overline{Z} - \mathbb{E}_n(\overline{Z})|
\end{aligned}
$$
이다. 양쪽의 기댓값을 취하면 (1)의 부등식을 얻는다.

**2의 증명.** 양의 실수 $\varepsilon$이 주어졌다고 하자. $X = X_{1,1}$은 $(T, \nu)$를 따르고 기댓값이 있다. [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (4)에 의해 양의 실수 $c$가 있어 $\mathbb{E}_1(|X|\chi_{\{|X| > c\}}) < \varepsilon/4$이다. 같은 항목의 (1)의 (ii)를 $g(x) = |x|$에 쓰면 이 기댓값은 $\lambda(c)$이다. 따라서 $2\lambda(c) < \varepsilon/2$이다. 이 $c$를 고정한다. [[archimedean-property|아르키메데스 성질]]에 의해 $4c^2/\varepsilon^2 < N$인 자연수 $N$이 있고, $N$ 이상인 모든 $n$에서 $\sqrt{n} > 2c/\varepsilon$, 곧 $c/\sqrt{n} < \varepsilon/2$이다. (1)에 의해 그런 모든 $n$에서 $0 \le \mathbb{E}_n(|\overline{S}_n - \mu|) < \varepsilon$이다.

**3의 증명.** (2)와 [[convergence-in-probability|확률수렴]]의 (2)의 (i)에 의해 $\overline{S}_n - \mu$는 $0$으로 확률수렴하고, 같은 항목의 (1)의 (iii)에 의해 $\overline{S}_n$은 $\mu$로 확률수렴한다.

**4의 증명.** 독립인 확률변수의 (6)의 (i)에 의해 좌표 함수들은 서로 독립이고 모두 $(T, \nu)$를 따른다. 같은 항목의 (4)의 (i)에 의해 쌍마다 독립이다.
:::

## 예시와 반례

:::example[분산이 없고 기댓값이 있는 분포]
$T = \{2^k : k \in \mathbb{N}\}$, $\nu(2^k) = 3 \cdot 4^{-k}$이라 합시다. 확률의 합은 $3 \cdot \tfrac{1/4}{3/4} = 1$이고, $\mu = \sum 3 \cdot 2^{-k} = 3$이지만 $\sum 4^k\,\nu(2^k)$는 $3$을 끝없이 더한 것이어서 $\infty$입니다. 분산이 없으므로 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)은 쓸 수 없고, 이 정리의 (3)은 평균이 $3$으로 확률수렴한다고 말합니다.

$c = 2^r$이면 $\lambda(c) = \sum_{k > r} 3 \cdot 2^{-k} = 3 \cdot 2^{-r} = 3/c$입니다. (1)의 오른쪽은 $c/\sqrt{n} + 6/c$입니다. $n = 4^{2s}$이고 $c = 2^s$이면 이 값은 $7 \cdot 2^{-s}$입니다.
:::

:::counterexample[기댓값이 없는 분포에서 평균이 모이지 않음]
$T = \{2^k : k \in \mathbb{N}\}$, $\nu(2^k) = 2^{-k}$이라 하면 $\sum 2^k\,\nu(2^k)$는 $1$을 끝없이 더한 것이어서 $\infty$입니다. $X_{n,1}, \dots, X_{n,n}$이 서로 독립이고 모두 이 분포를 따른다고 합시다. $2$ 이상인 자연수 $A$를 정하고, 자연수 $n$마다 $2^k \ge An$인 가장 작은 자연수 $k$를 잡습니다. 그러면 $2^k < 2An$입니다. 한 항이 $2^k$ 이상일 확률은 $2^{-k} + 2^{-k-1} + \cdots = 2^{1-k} > \tfrac{1}{An}$이고, 어느 한 항이라도 $An$ 이상이면 값이 모두 양수이므로 $\overline{S}_n \ge A$입니다. 그래서
$$
\begin{aligned}
P_n(\overline{S}_n \ge A) &\ge 1 - \Bigl(1 - \frac{1}{An}\Bigr)^n \\
&\ge 1 - \exp(-1/A) > 0
\end{aligned}
$$
입니다. 둘째 부등식은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (3)입니다. 오른쪽은 $n$과 상관없는 양수입니다. $\overline{S}_n$이 어떤 실수 $r$로 확률수렴한다면 $A \ge r + 1$인 $A$에서 왼쪽이 $0$으로 가야 하므로, 그런 $r$은 없습니다.
:::

:::counterexample[독립을 뺀 같은 항의 평균]
공정한 동전의 앞면이면 $1$, 뒷면이면 $0$인 확률변수 $X$ 하나를 잡고 모든 $i$에서 $X_{n,i} = X$로 두면, 각 항은 같은 분포를 따르고 $\mu = 1/2$이지만 $n \ge 2$에서 쌍마다 독립이 아닙니다. 모든 $n$에서 $\overline{S}_n = X$이고 $|\overline{S}_n - 1/2| = 1/2$이므로 (2)와 (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 n 을 먼저 정하고 c 를 나중에 정하면 왜 안 되는가?]
$n$을 먼저 정하면 $c$를 키울 때 $c/\sqrt{n}$이 커집니다. 두 항을 함께 작게 하려면 $c$를 먼저 정해 둘째 항을 누르고, 그 $c$에 맞추어 $n$을 키워야 합니다.
:::

:::check[분포가 유계이면 (1)은 무엇을 말하는가?]
실수 $M > 0$이 있어 모든 $t \in T$에서 $|t| \le M$이면 $\lambda(M) = 0$이므로 $\mathbb{E}_n(|\overline{S}_n - \mu|) \le M/\sqrt{n}$입니다. 이때는 $c$를 $n$에 맞추어 바꿀 필요가 없습니다.
:::

:::check[n = 1 일 때 (1)은 맞는가?]
맞습니다. $\overline{S}_1 = X_{1,1}$이고 (1)은 $\mathbb{E}_1(|X_{1,1} - \mu|) \le c + 2\lambda(c)$입니다. 증명에서 $n = 1$이면 쌍마다 독립은 확인할 것이 없고, 나머지는 그대로입니다.
:::
