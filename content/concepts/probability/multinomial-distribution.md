---
title: 다항분포
title_en: The Multinomial Distribution
aliases: [도수, 도수 벡터, multinomial distribution, count vector]
kind: theorem
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "칸이 k 개이고 칸 i 에 들 확률이 pᵢ 인 시행을 서로 독립으로 n 번 했을 때, 칸마다 나온 횟수(도수)의 분포인 다항분포를 정의한다. 도수가 a 일 확률이 (n!/(a₁!⋯a_k!)) p₁^{a₁}⋯p_k^{a_k} 라는 것을 귀납으로 보이고, 도수 하나와 몇 칸을 합친 도수가 이항분포를 따른다는 것, 서로 다른 두 도수의 공분산이 −npᵢpⱼ 라는 것을 증명한다."
requires: [function, finite-set, number-of-elements-is-unique, operations-on-countable-sets, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, finite-sum-of-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, binomial-coefficient, factorial, factorial-from-zero, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, binomial-distribution, expectation, expectation-from-distribution, linearity-of-expectation, expectations-of-standard-distributions, variance, variances-of-standard-distributions, covariance-and-correlation]
proof: full
sources:
  - ref: statproofbook
    loc: "D/mult, P/mult-pmf, P/mult-mean, P/mult-marg, P/mult-cov, P/bin-mult"
    checked: original
    note: "D/mult 는 다항분포를 서로 독립인 n 번의 시행에서 k 개의 칸마다 나온 관측의 수로 정의하고, P/mult-pmf 는 순서가 있는 결과 하나의 확률에 다항계수를 곱해 (2)의 식을 얻는다. 이 항목은 같은 식을 시행 횟수에 대한 귀납으로 증명하고, 도수의 분포라는 것에서 값의 합이 1 이라는 것도 얻는다. P/mult-marg 는 성분 하나가 이항분포를 따른다는 것을, P/mult-mean 은 평균을, P/mult-cov 는 공분산을 다룬다. (4)의 증명은 P/mult-cov 처럼 도수를 지시확률변수의 합으로 쓰고 공분산을 펼친다. P/bin-mult 는 k = 2 인 다항분포가 이항분포라는 것이다."
  - ref: guney-theory-of-statistics
    loc: "부록 A.3 Multivariate Distributions (p.218)"
    checked: original
    note: "다항분포의 확률의 식과 성분의 평균, 분산, 공분산을 증명 없이 표로 적는다. (2), (3), (4)의 식과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X = x\}$, 분포를 따른다, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. 계승 $a!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이고, 거듭제곱($0^0 = 1$)은 [[power-of-a-real-number]]의 것이며, 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 공분산은 [[covariance-and-correlation|공분산과 상관계수]]의 것이다.

**다항분포.** $k$와 $n$을 자연수라 하고, $p = (p_1, \dots, p_k)$를 $0$ 이상인 실수의 열로서 $p_1 + \cdots + p_k = 1$인 것이라 하자. $a_1 + \cdots + a_k = n$인 $0$ 이상인 정수의 열 $a = (a_1, \dots, a_k)$ 전체의 집합을 $A_{n,k}$로 쓴다. $a \in A_{n,k}$에서의 값이
$$
\begin{aligned}
\operatorname{mult}_{n,p}(a) = {}&\frac{n!}{a_1!\,a_2! \cdots a_k!} \\
&\cdot p_1^{a_1}p_2^{a_2} \cdots p_k^{a_k}
\end{aligned}
$$
인 함수 $\operatorname{mult}_{n,p} : A_{n,k} \to \mathbb{R}$를 생각한다. 아래 (2)에 의해 $(A_{n,k}, \operatorname{mult}_{n,p})$는 이산 확률공간이고, 이것을 시행 횟수가 $n$이고 칸의 확률이 $p$인 **다항분포**(multinomial distribution)라 한다.

**도수.** $i$에서의 값이 $p_i$인 함수도 $p$로 쓰면 $(\{1, \dots, k\}, p)$는 이산 확률공간이다. $X_1, \dots, X_n$을 이산 확률공간 $(\Omega, m)$에서 $\{1, \dots, k\}$로의 함수라 하자. $i \in \{1, \dots, k\}$에 대하여 $\omega$에서의 값이
$$
\begin{aligned}
&N_i(\omega) \\
&= |\{j \in \{1, \dots, n\} : X_j(\omega) = i\}|
\end{aligned}
$$
인 확률변수 $N_i$를 칸 $i$의 **도수**(count)라 하고, $\omega$에서의 값이 $(N_1(\omega), \dots, N_k(\omega))$인 함수 $N$을 **도수 벡터**(count vector)라 한다.

다음이 성립한다. $X_1, \dots, X_n$은 서로 독립이고 모두 $(\{1, \dots, k\}, p)$를 따른다고 하자.

1. (도수의 합) 모든 $\omega$에서 $N(\omega) \in A_{n,k}$이고, $N_i = \chi_{\{X_1 = i\}} + \cdots + \chi_{\{X_n = i\}}$이다.
2. (도수 벡터의 분포) 모든 $a \in A_{n,k}$에서 $P(N = a) = \operatorname{mult}_{n,p}(a)$이다. $(A_{n,k}, \operatorname{mult}_{n,p})$는 이산 확률공간이고 $N$은 이것을 따른다. 가정을 만족하는 $X_1, \dots, X_n$은 모든 $k$, $n$, $p$에 대하여 있다.
3. (칸을 합친 도수) $I \subseteq \{1, \dots, k\}$이고 $p_I = \sum_{i \in I} p_i$이면 확률변수 $\sum_{i \in I} N_i$는 이항분포 $b_{n,p_I}$를 따른다. 특히 $N_i$는 $b_{n,p_i}$를 따르고 $\mathbb{E}(N_i) = np_i$, $\operatorname{Var}(N_i) = np_i(1 - p_i)$이다.
4. (공분산) $i \ne l$이면 $\operatorname{Cov}(N_i, N_l) = -np_ip_l$이다.
5. (칸이 둘인 경우) $k = 2$이면 $0 \le j \le n$인 정수 $j$에서 $\operatorname{mult}_{n,p}(j, n - j) = b_{n,p_1}(j)$이다.
6. (다항분포를 따르는 함수) $M = (M_1, \dots, M_k)$가 어느 이산 확률공간에서 $A_{n,k}$로의 함수이고 다항분포 $(A_{n,k}, \operatorname{mult}_{n,p})$를 따르면, (3)과 (4)가 $N_i$를 $M_i$로 바꾸어도 성립한다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; the events $\{X = x\}$, having a given distribution, and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions. Mutual independence is as in the entry on independent random variables, and the binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions. Factorials $a!$ (with $0! = 1$), powers (with $0^0 = 1$) and products of finite sequences are as in the respective entries. Covariance is as in the entry on covariance and correlation.

**Multinomial distribution.** Let $k$ and $n$ be natural numbers and let $p = (p_1, \dots, p_k)$ be a sequence of nonnegative reals with $p_1 + \cdots + p_k = 1$. Write $A_{n,k}$ for the set of all sequences $a = (a_1, \dots, a_k)$ of nonnegative integers with $a_1 + \cdots + a_k = n$. Consider the function $\operatorname{mult}_{n,p} : A_{n,k} \to \mathbb{R}$ whose value at $a \in A_{n,k}$ is
$$
\begin{aligned}
\operatorname{mult}_{n,p}(a) = {}&\frac{n!}{a_1!\,a_2! \cdots a_k!} \\
&\cdot p_1^{a_1}p_2^{a_2} \cdots p_k^{a_k} .
\end{aligned}
$$
By (2) below, $(A_{n,k}, \operatorname{mult}_{n,p})$ is a discrete probability space; it is called the **multinomial distribution** with $n$ trials and cell probabilities $p$.

**Counts.** Writing $p$ also for the function whose value at $i$ is $p_i$, $(\{1, \dots, k\}, p)$ is a discrete probability space. Let $X_1, \dots, X_n$ be functions from a discrete probability space $(\Omega, m)$ to $\{1, \dots, k\}$. For $i \in \{1, \dots, k\}$, the random variable $N_i$ whose value at $\omega$ is
$$
\begin{aligned}
&N_i(\omega) \\
&= |\{j \in \{1, \dots, n\} : X_j(\omega) = i\}|
\end{aligned}
$$
is called the **count** of cell $i$, and the function $N$ whose value at $\omega$ is $(N_1(\omega), \dots, N_k(\omega))$ is called the **count vector**.

The following hold. Suppose that $X_1, \dots, X_n$ are mutually independent and that each has distribution $(\{1, \dots, k\}, p)$.

1. (Sum of the counts) $N(\omega) \in A_{n,k}$ for every $\omega$, and $N_i = \chi_{\{X_1 = i\}} + \cdots + \chi_{\{X_n = i\}}$.
2. (Distribution of the count vector) $P(N = a) = \operatorname{mult}_{n,p}(a)$ for every $a \in A_{n,k}$. $(A_{n,k}, \operatorname{mult}_{n,p})$ is a discrete probability space and $N$ has this distribution. For all $k$, $n$, $p$ there exist $X_1, \dots, X_n$ satisfying the hypotheses.
3. (Merging cells) If $I \subseteq \{1, \dots, k\}$ and $p_I = \sum_{i \in I} p_i$, then the random variable $\sum_{i \in I} N_i$ has the binomial distribution $b_{n,p_I}$. In particular $N_i$ has distribution $b_{n,p_i}$, $\mathbb{E}(N_i) = np_i$ and $\operatorname{Var}(N_i) = np_i(1 - p_i)$.
4. (Covariance) If $i \ne l$, then $\operatorname{Cov}(N_i, N_l) = -np_ip_l$.
5. (Two cells) If $k = 2$, then $\operatorname{mult}_{n,p}(j, n - j) = b_{n,p_1}(j)$ for integers $j$ with $0 \le j \le n$.
6. (Functions with a multinomial distribution) If $M = (M_1, \dots, M_k)$ is a function from some discrete probability space to $A_{n,k}$ having the multinomial distribution $(A_{n,k}, \operatorname{mult}_{n,p})$, then (3) and (4) hold with $N_i$ replaced by $M_i$.
:::

## 직관

주사위를 여러 번 던지고 "1이 몇 번, 2가 몇 번, …"이라고 표에 적는 일을 생각합시다. 어느 번째에 무엇이 나왔는지는 버리고 눈마다의 횟수만 남깁니다. 이 표가 도수 벡터이고, 표의 분포가 다항분포입니다. 칸이 성공과 실패 둘뿐이면 이항분포입니다.

식의 두 부분은 하는 일이 다릅니다. $p_1^{a_1} \cdots p_k^{a_k}$는 칸 $i$가 $a_i$번씩 나오는 결과를 순서까지 정해 하나 골랐을 때 그 결과의 확률입니다. $n!/(a_1! \cdots a_k!)$는 그런 순서의 개수입니다. 순서를 이렇게 세는 일은 [[words-with-prescribed-letter-counts|글자의 개수가 정해진 단어]]에서도 합니다. 아래의 증명은 순서를 따로 세지 않고, 마지막 시행이 어느 칸에 들었는지로 나누어 시행 횟수에 대한 귀납을 합니다. 순서의 개수는 이 식에서 거꾸로 읽어 낼 수 있습니다(아래 예시).

도수 하나만 보면 다른 칸들은 모두 "그 칸이 아님"으로 합쳐집니다. 그래서 $N_i$는 성공 확률이 $p_i$인 시행의 성공 횟수입니다. 하지만 도수들은 보통 서로 독립이 아닙니다. 합이 늘 $n$이므로 한 칸이 많이 차면 나머지 칸에 돌아갈 몫이 줄어듭니다. 공분산이 $0$ 이하인 것이 이 다툼을 나타냅니다.

## 증명

:::idea
(2)는 $n$에 대한 귀납이다. 마지막 시행의 결과 $i$로 사건 $\{N = a\}$를 나누면, 앞의 시행들의 도수는 $a$에서 $i$번째 성분을 $1$ 줄인 것이다. 항마다 $a_i/n$배가 나오고 이것을 모두 더하면 $1$이다. (3)과 (4)는 도수를 지시확률변수의 합으로 써서 얻는다.
:::

:::hint
$a_i \ge 1$이면 $a_i! = (a_i - 1)! \cdot a_i$이고 $p_i^{a_i} = p_i^{a_i - 1}p_i$입니다. 마지막 시행이 칸 $i$에 드는 경우의 확률을 $a$로 써 보세요.
:::

:::hint
(4)에서 $\chi_{\{X_j = i\}}$와 $\chi_{\{X_j = l\}}$의 곱은 무엇인가요? 한 시행이 두 칸에 함께 들 수는 없습니다.
:::

:::proof
유한 합의 계산은 [[finite-sum-of-reals|실수의 유한 합]]과 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 실수의 계산은 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. $p_i \ge 0$이고 합이 $1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\{1, \dots, k\}, p)$는 이산 확률공간이다.

**1의 증명.** $X_j(\omega) = i$이면 $\chi_{\{X_j = i\}}(\omega) = 1$이고 아니면 $0$이므로, 이 값들을 $j$에 대해 더하면 $N_i(\omega)$이다. $\omega$를 정하면 $\{1, \dots, n\}$의 원소 $j$마다 $X_j(\omega) = i$인 $i$가 정확히 하나 있으므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해 $N_1(\omega) + \cdots + N_k(\omega) = n$이다.

**2의 증명.** 먼저 가정을 만족하는 $X_1, \dots, X_n$에 대하여 첫 등식을 $n$에 대한 귀납으로 보인다.

$n = 1$이라 하자. $a \in A_{1,k}$이면 $a_i = 1$인 $i$가 정확히 하나 있고 나머지 성분은 $0$이다. $\{N = a\} = \{X_1 = i\}$이므로 왼쪽은 $p_i$이다. $1! = 0! = 1$이고 $l \ne i$에서 $p_l^{0} = 1$이므로 오른쪽도 $p_i$이다([[finite-product-of-reals|실수의 유한 곱]]의 (6)과 (4)).

$n$에서 성립한다고 하고 $X_1, \dots, X_{n+1}$이 가정을 만족한다고 하자. $N$을 $n + 1$개 전부의 도수 벡터, $N'$을 앞의 $n$개 $X_1, \dots, X_n$의 도수 벡터라 하자. [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)에 의해 $X_1, \dots, X_n$은 서로 독립이므로 $N'$에 귀납 가정을 쓸 수 있고, $N'$은 $X_1, \dots, X_n$의 결합 함수([[joint-distribution|결합분포와 주변분포]])에 정해진 함수를 합성한 것이므로 같은 항목의 (5)에 의해 $N'$과 $X_{n+1}$은 독립이다. $a \in A_{n+1,k}$라 하자. 사건 $\{X_{n+1} = 1\}, \dots, \{X_{n+1} = k\}$는 서로 겹치지 않고 합집합이 $\Omega$이므로, [[properties-of-probability|확률의 기본 성질]]의 (6)의 (i)에 의해
$$
\begin{aligned}
&P(N = a) \\
&= \sum_{i=1}^{k} P(N = a, X_{n+1} = i)
\end{aligned}
$$
이다. $i$를 정하고
$$
c = \frac{n!}{a_1! \cdots a_k!}\,p_1^{a_1} \cdots p_k^{a_k}
$$
로 두면 $i$번째 항은 $a_i c$이다. 이것을 두 경우로 확인한다.

$a_i = 0$이면 $X_{n+1}(\omega) = i$일 때 $N_i(\omega) \ge 1$이므로 $\{N = a, X_{n+1} = i\} = \emptyset$이고, 항은 $0 = a_ic$이다.

$a_i \ge 1$이면 $a$의 $i$번째 성분을 $a_i - 1$로 바꾼 열을 $a'$이라 하자. $a' \in A_{n,k}$이다. $X_{n+1}(\omega) = i$이면 $N_i(\omega) = N'_i(\omega) + 1$이고 $l \ne i$에서 $N_l(\omega) = N'_l(\omega)$이므로, $\{N = a, X_{n+1} = i\} = \{N' = a', X_{n+1} = i\}$이다. 독립과 귀납 가정에 의해 그 확률은 $\operatorname{mult}_{n,p}(a')\,p_i$이다. [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $a_i! = (a_i - 1)! \cdot a_i$이고 $p_i^{a_i} = p_i^{a_i - 1}p_i$이므로, 두 곱에서 $i$번째 항을 떼어 견주면([[finite-product-of-reals|실수의 유한 곱]]의 (6)) $\operatorname{mult}_{n,p}(a')\,p_i = a_ic$이다.

따라서 $P(N = a) = (a_1 + \cdots + a_k)c = (n + 1)c$이고, $(n + 1)! = n! \cdot (n + 1)$이므로 이것은 $\operatorname{mult}_{n+1,p}(a)$이다. 귀납이 끝났다.

이제 $k$, $n$, $p$가 주어졌다고 하자. $(\{1, \dots, k\}, p)$ $n$개의 곱 확률공간의 좌표 함수는 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 서로 독립이고 모두 $(\{1, \dots, k\}, p)$를 따르므로, 가정을 만족하는 $X_1, \dots, X_n$이 있다. $A_{n,k}$의 원소는 $\{1, \dots, k\}$에서 유한집합 $\{0, \dots, n\}$으로의 함수이므로 $A_{n,k}$는 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1), (4), (6)). $\operatorname{mult}_{n,p}$의 값은 $0$ 이상이다. (1)에 의해 $N(\Omega) \subseteq A_{n,k}$이고, $a \in A_{n,k} - N(\Omega)$에서는 $\operatorname{mult}_{n,p}(a) = P(N = a) = 0$이므로, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (2)에 의해 $\operatorname{mult}_{n,p}$의 값의 합은 $N$의 분포의 값의 합 $1$과 같다([[sum-of-nonnegative-terms-over-a-set]]). 따라서 $(A_{n,k}, \operatorname{mult}_{n,p})$는 이산 확률공간이고, 첫 등식에 의해 가정을 만족하는 모든 $X_1, \dots, X_n$에서 $N$은 이것을 따른다.

**3의 증명.** $Z_j = \chi_{\{X_j \in I\}}$로 두면 (1)과 같은 셈으로 $\sum_{i \in I} N_i = Z_1 + \cdots + Z_n$이다. $Z_j$는 $X_j$에 $I$의 지시함수를 합성한 것이므로 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $Z_1, \dots, Z_n$은 서로 독립이다. $P(X_j \in I) = p_I$이므로([[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)) [[binomial-distribution|베르누이 분포와 이항분포]]의 (3)에 의해 $Z_j$는 성공 확률이 $p_I$인 베르누이 분포를 따르고, 같은 항목의 (4)에 의해 합은 $b_{n,p_I}$를 따른다. $I = \{i\}$로 두고 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)을 쓰면 나머지가 나온다.

**4의 증명.** $Y_j = \chi_{\{X_j = i\}}$, $Z_j = \chi_{\{X_j = l\}}$로 두면 $N_i = Y_1 + \cdots + Y_n$, $N_l = Z_1 + \cdots + Z_n$이다. 값이 $0$과 $1$뿐이므로 모두 분산이 있다([[variance|분산]]의 (1)의 (ii)). [[covariance-and-correlation|공분산과 상관계수]]의 (3)의 (iii)을 첫째 자리에, 대칭 (3)의 (i)과 함께 둘째 자리에 쓰면
$$
\operatorname{Cov}(N_i, N_l) = \sum_{j=1}^{n} \sum_{s=1}^{n} \operatorname{Cov}(Y_j, Z_s)
$$
이다. $j \ne s$이면 $X_j$와 $X_s$가 독립이므로 $Y_j$와 $Z_s$도 독립이고([[independent-random-variables|독립인 확률변수]]의 (4)의 (i)과 (2)의 (ii)), 공분산은 $0$이다([[covariance-and-correlation|공분산과 상관계수]]의 (4)). $j = s$이면 $X_j(\omega)$가 $i$이면서 $l$일 수 없으므로 $Y_jZ_j$의 값은 모두 $0$이고, 같은 항목의 (2)와 [[expectation|기댓값]]의 (4)에 의해
$$
\begin{aligned}
&\operatorname{Cov}(Y_j, Z_j) \\
&= \mathbb{E}(Y_jZ_j) - \mathbb{E}(Y_j)\,\mathbb{E}(Z_j) \\
&= 0 - p_ip_l
\end{aligned}
$$
이다. 이런 항이 $n$개이므로 합은 $-np_ip_l$이다.

**5의 증명.** $p_2 = 1 - p_1$이므로 $\operatorname{mult}_{n,p}(j, n - j) = \dfrac{n!}{j!\,(n - j)!}\,p_1^{j}(1 - p_1)^{n-j}$이다. $C(n, j) = n!/(j!\,(n - j)!)$임을 보이면 된다. $1 \le j \le n - 1$이면 [[binomial-coefficient|이항계수]]의 (6)이고, $j = 0$이나 $j = n$이면 [[binomial-coefficient|이항계수]]의 (2)와 $0! = 1$에 의해 양쪽이 $1$이다.

**6의 증명.** (2)에 의해 $N$이 $\operatorname{mult}_{n,p}$를 따르는 $X_1, \dots, X_n$이 있고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)에 의해 $M$과 $N$은 같은 분포를 갖는다. 같은 항목의 (6)에 의해 $\sum_{i \in I} M_i$와 $\sum_{i \in I} N_i$는 같은 분포를 가지므로 (3)이 옮겨진다. $M_i$, $M_l$, $M_iM_l$은 값의 절댓값이 $n^2$ 이하이고 각각 $M$에 정해진 함수를 합성한 것이므로, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해 그 기댓값은 $N_i$, $N_l$, $N_iN_l$의 기댓값과 같다. [[covariance-and-correlation|공분산과 상관계수]]의 (2)에 의해 $\operatorname{Cov}(M_i, M_l) = \operatorname{Cov}(N_i, N_l)$이다.
:::

## 예시와 반례

:::example[칸이 셋인 시행 다섯 번]
칸의 확률이 $p = (\tfrac12, \tfrac13, \tfrac16)$인 시행을 서로 독립으로 다섯 번 합니다. 도수가 $(2, 2, 1)$일 확률은
$$
\begin{aligned}
&\frac{5!}{2!\,2!\,1!}\Bigl(\frac12\Bigr)^{2}\Bigl(\frac13\Bigr)^{2}\Bigl(\frac16\Bigr) \\
&\quad = 30 \cdot \frac{1}{216} = \frac{5}{36}
\end{aligned}
$$
입니다. 첫째 칸의 도수만 보면 $b_{5,1/2}$를 따르고 평균은 $\tfrac52$, 분산은 $\tfrac54$입니다. 첫째와 둘째 칸의 도수의 공분산은 $-5 \cdot \tfrac12 \cdot \tfrac13 = -\tfrac56$입니다.
:::

:::example[도수가 정해진 결과의 개수]
$p_1 = \cdots = p_k = 1/k$로 두면, 길이 $n$인 결과 $(x_1, \dots, x_n)$은 곱 확률공간에서 모두 확률이 $k^{-n}$입니다. 도수가 $a$인 결과의 개수를 $W$라 하면 $P(N = a) = Wk^{-n}$이고, (2)의 식은 $\tfrac{n!}{a_1! \cdots a_k!}k^{-n}$이므로
$$
W = \frac{n!}{a_1!\,a_2! \cdots a_k!}
$$
입니다. 특히 오른쪽은 자연수입니다. 예컨대 공정한 주사위를 여섯 번 던져 여섯 눈이 모두 한 번씩 나오는 결과는 $6! = 720$가지이고, 그 확률은 $720/6^6 = 5/324$입니다.
:::

:::counterexample[도수끼리는 독립이 아니다]
공정한 주사위를 세 번 던져 $1$의 도수를 $N_1$, $2$의 도수를 $N_2$라 합시다. $N_1 + N_2 \le 3$이므로 $P(N_1 = 2, N_2 = 2) = 0$입니다. 그런데 $P(N_1 = 2) = P(N_2 = 2) = 3 \cdot \tfrac{1}{36} \cdot \tfrac56 > 0$이므로 두 확률의 곱은 $0$이 아닙니다. 시행 $X_1, X_2, X_3$은 서로 독립이지만, 그것들을 세어 만든 $N_1$과 $N_2$는 독립이 아닙니다.
:::

## 확인 질문

:::check[$p_i = 0$인 칸이 있으면 (2)의 식은 어떻게 되는가?]
$a_i \ge 1$이면 $p_i^{a_i} = 0$이라 확률이 $0$입니다. $a_i = 0$이면 $p_i^{0} = 1$이고 $0! = 1$이라 그 칸은 식에 아무 영향을 주지 않고, 나머지 칸만의 다항분포의 값과 같습니다. 일어나지 않는 칸을 지워도 된다는 뜻입니다.
:::

:::check[$N_1 + \cdots + N_k = n$이 상수라는 사실에서 (4)의 부호를 짐작할 수 있는가?]
상수와의 공분산은 $0$이므로 $\sum_{l=1}^{k} \operatorname{Cov}(N_i, N_l) = 0$입니다. $l = i$인 항은 분산 $np_i(1 - p_i) \ge 0$이므로 나머지 항의 합은 $-np_i(1 - p_i)$입니다. (4)의 값을 더해도 $-np_i\sum_{l \ne i} p_l = -np_i(1 - p_i)$로 맞습니다. 한 칸의 도수가 흔들리는 만큼 다른 칸들이 반대로 흔들립니다.
:::
