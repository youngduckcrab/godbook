---
title: 여러 분포의 분산
title_en: Variances of Standard Distributions
aliases: [표준 분포의 분산, 이항분포의 분산, 기하분포의 분산, 포아송분포의 분산, 초기하분포의 분산, variance of the binomial distribution, variance of the geometric distribution, variance of the Poisson distribution, variance of the hypergeometric distribution]
kind: theorem
field: probability
msc: ["60E05"]
level: undergrad
summary: 베르누이 분포의 분산은 pq, 이항분포 b_{n,p} 의 분산은 npq, 기하분포 g_p 의 분산은 q/p², 포아송분포 ψ_λ 의 분산은 λ, {1, …, n} 위의 균등 분포의 분산은 (n² − 1)/12, 초기하분포 h_{N,K,n} 의 분산은 N ≥ 2 일 때 nK(N − K)(N − n)/(N²(N − 1)) 이다. 쌍마다 상관없는 베르누이 확률변수 n 개의 합의 분산도 npq 이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, well-ordering-principle, extended-nonnegative-reals, finite-set, finite-sum-of-reals, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, sum-of-integers-and-squares, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, number-of-subsets-of-given-size, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, product-probability-space, independent-random-variables, binomial-distribution, geometric-distribution, poisson-distribution, hypergeometric-distribution, expectation, linearity-of-expectation, expectations-of-standard-distributions, expectation-by-indicators, variance, covariance-and-correlation, variance-of-a-sum]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.2절 Variance of Discrete Random Variables, Example 6.17 (p.257–258), 소절 Bernoulli Trials (p.261), Example 6.19 (p.262), 소절 Poisson Distribution (p.263), 연습문제 11 (p.264), 29 (p.268); 10.1절 Generating Functions for Discrete Distributions, 균등 분포의 예 (p.367), Example 10.1–10.4 (p.367–368); 6.2절 Theorem 6.8 앞 문단 (p.259); 6.1절 연습문제 36 (p.255); 5.1절 Important Distributions, 연습문제 38 (p.203)
    checked: original
    note: "출처의 소절 Bernoulli Trials(p.261)는 j 번째 시행이 성공이면 1, 실패면 0 인 Xj 에 대해 E(Xj²) = 0²q + 1²p = p 이므로 V(Xj) = pq 이고, 성공 횟수 Sn 은 V(Sn) = npq, 평균 An = Sn/n 은 V(An) = pq/n 이라고 적는다. 이 항목의 (1)은 이것을 이항분포를 따르는 모든 확률변수로 옮기고, 독립 대신 쌍마다 상관없다는 가정으로 넓힌 꼴 (ii)를 더했다. Example 6.19(p.262)는 기하분포를 따르는 T 의 E(T²) = p(1 + 4q + 9q² + · · ·) 를 등비급수를 두 번 미분해 (1 + q)/p² 로 구하고 V(T) = q/p² 를 얻는다. 이 항목의 (2)의 증명은 미분 대신 j² 을 1 + 3 + · · · + (2j − 1) 로 쓰고 이중 합의 순서를 바꾸어 꼬리 확률 q^{k−1} 의 합으로 바꾼다. 𝔼(X²) = (2 − p)/p² 는 출처의 (1 + q)/p² 와 같은 수이다. 출처의 소절 Poisson Distribution(p.263)은 이항분포의 분산 npq 에서 λ 를 짐작하고 증명은 연습문제 29(p.268, 'Show that V(X) = λ')로 남긴다. (3)의 증명은 t(t − 1)ψ_λ(t) = λ²ψ_λ(t − 2) 로 번호를 두 칸 옮긴다. (4)는 연습문제 11(p.264)이 1, …, n 에서 무작위로 고른 수에 대해 V(X) = (n − 1)(n + 1)/12 를 보이라고 하는 것이고, 출처는 10.1절(p.367)에서 같은 값을 생성함수로 다시 구한다. Example 6.17(p.257–258)은 주사위 한 번의 분산 35/12 를 구하는데 (4)의 n = 6 이다. (5)의 초기하분포의 분산은 출처에 명제로 없다('hypergeometric' 의 14건(p.193–203, 252, 333 과 색인)과 'without replacement' 의 10건(p.148–255. 한 건은 p.248 에서 줄바꿈에 걸린다)을 모두 열었고, '(N − n)', 'N − 1)' 꼴의 식은 0건이며, 6.2절 연습문제 1–29 에도 없다). 출처 6.1절 연습문제 36(p.255)은 비복원으로 뽑은 노란 공의 수의 기댓값을 c 개의 확률변수의 합으로 써서 구하라고 힌트를 주는데, (5)의 증명은 같은 지시확률변수의 합으로 분산을 구한다. 반례 '모두 같은 베르누이 확률변수의 합'은 출처가 Theorem 6.8 앞(p.259)에서 Y = −X 로 분산이 더해지지 않는 예를 든 것과 같은 종류이다. 예시 '처음 6 이 나올 때까지 굴린 횟수'의 분산 30 은 Example 6.19 의 마지막 문단(p.262)에 있다. 출처 10.1절 Example 10.2–10.4(p.367–368)는 생성함수로 이항분포의 분산 np(1 − p), 기하분포의 µ2 = (1 + q)/p² 와 분산 q/p², 포아송분포의 분산 λ 를 다시 구하고, Example 10.4 는 이것이 6.2절 연습문제 29 보다 쉽다고 적는다. 예시 '복원 뽑기와 비복원 뽑기의 분산'처럼 출처 5.1절 연습문제 38(p.203)도 같은 표본을 복원으로 뽑을 때와 비복원으로 뽑을 때를 견주게 한다(거기서 묻는 것은 분산이 아니라 불량품이 정확히 하나일 확률이다)."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(기하분포 p = 1/6 의 66·30, 포아송 λ = 2 의 6, 초기하 분산 공식 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
분산이 있다는 것과 $\operatorname{Var}(X)$는 [[variance|분산]]의 것이고, 공분산과 쌍마다 상관없다는 [[covariance-and-correlation|공분산과 상관계수]]의 것이다. 베르누이 분포와 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 기하분포 $g_p$와 $0$부터 센 기하분포 $g^0_p$는 [[geometric-distribution|기하분포]]의 것이며, 포아송분포 $\psi_\lambda$는 [[poisson-distribution|포아송분포]]의 것이고, 초기하분포 $h_{N,K,n}$은 [[hypergeometric-distribution|초기하분포]]의 것이다. 분포를 따른다와 균등 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 아래의 확률변수는 모두 어떤 이산 확률공간 위의 실숫값 확률변수이고, $0 \le p \le 1$일 때 $q = 1 - p$이다.

다음이 성립한다.

1. (베르누이 분포와 이항분포) $n$이 자연수이고 $0 \le p \le 1$이라 하자.
   - (i) $X$가 성공 확률이 $p$인 베르누이 분포를 따르면 $X$의 분산이 있고 $\operatorname{Var}(X) = pq$이다. $X$가 이항분포 $b_{n,p}$를 따르면 $X$의 분산이 있고 $\operatorname{Var}(X) = npq$이다.
   - (ii) $X_1, \dots, X_n$이 한 이산 확률공간 위의 확률변수이고, 모두 성공 확률이 $p$인 베르누이 분포를 따르며 쌍마다 상관없으면 $\operatorname{Var}(X_1 + \cdots + X_n) = npq$이다. 특히 쌍마다 독립이거나 서로 독립이면 그렇다.
2. (기하분포) $0 < p \le 1$이라 하자. $X$가 기하분포 $g_p$를 따르면 $X$의 분산이 있고
   $$
   \begin{gathered}
   \mathbb{E}(X^2) = \frac{2 - p}{p^2}, \\
   \operatorname{Var}(X) = \frac{q}{p^2}
   \end{gathered}
   $$
   이다. $X$가 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따라도 $X$의 분산이 있고 $\operatorname{Var}(X) = q/p^2$이다.
3. (포아송분포) $\lambda \ge 0$이고 $X$가 포아송분포 $\psi_\lambda$를 따르면 $X$의 분산이 있고 $\mathbb{E}(X^2) = \lambda^2 + \lambda$, $\operatorname{Var}(X) = \lambda$이다.
4. (균등 분포) $n$이 자연수이고 $X$가 $\{1, \dots, n\}$ 위의 균등 분포를 따르면 $X$의 분산이 있고
   $$
   \operatorname{Var}(X) = \frac{n^2 - 1}{12}
   $$
   이다.
5. (초기하분포) $N$, $K$, $n$이 $0 \le K \le N$, $0 \le n \le N$인 정수이고 $X$가 초기하분포 $h_{N,K,n}$을 따른다고 하자. $X$의 분산이 있고, $N \ge 2$이면
   $$
   \begin{aligned}
   &\operatorname{Var}(X) \\
   &\quad = \frac{nK(N - K)(N - n)}{N^2 (N - 1)}
   \end{aligned}
   $$
   이며, $N \le 1$이면 $\operatorname{Var}(X) = 0$이다.
:::

:::english
Having a variance and $\operatorname{Var}(X)$ are as in the entry on variance, and covariance and pairwise uncorrelated are as in the entry on covariance and correlation. The Bernoulli distribution and the binomial distribution $b_{n,p}$ are as in the entry on Bernoulli and binomial distributions; the geometric distribution $g_p$ and the geometric distribution $g^0_p$ counted from $0$ are as in the entry on the geometric distribution; the Poisson distribution $\psi_\lambda$ is as in the entry on the Poisson distribution; and the hypergeometric distribution $h_{N,K,n}$ is as in the entry on the hypergeometric distribution. Following a distribution and following the uniform distribution are as in the entry on random variables and their distributions. All random variables below are real-valued random variables on some discrete probability space, and $q = 1 - p$ when $0 \le p \le 1$.

The following hold.

1. (Bernoulli and binomial distributions) Let $n$ be a natural number and $0 \le p \le 1$.
   - (i) If $X$ follows the Bernoulli distribution with success probability $p$, then $X$ has a variance and $\operatorname{Var}(X) = pq$. If $X$ follows the binomial distribution $b_{n,p}$, then $X$ has a variance and $\operatorname{Var}(X) = npq$.
   - (ii) If $X_1, \dots, X_n$ are random variables on one discrete probability space, all following the Bernoulli distribution with success probability $p$, and pairwise uncorrelated, then $\operatorname{Var}(X_1 + \cdots + X_n) = npq$. In particular this holds if they are pairwise independent or mutually independent.
2. (Geometric distribution) Let $0 < p \le 1$. If $X$ follows the geometric distribution $g_p$, then $X$ has a variance and
   $$
   \begin{gathered}
   \mathbb{E}(X^2) = \frac{2 - p}{p^2}, \\
   \operatorname{Var}(X) = \frac{q}{p^2}.
   \end{gathered}
   $$
   If $X$ follows $(\mathbb{Z}_{\ge 0}, g^0_p)$, then $X$ also has a variance and $\operatorname{Var}(X) = q/p^2$.
3. (Poisson distribution) If $\lambda \ge 0$ and $X$ follows the Poisson distribution $\psi_\lambda$, then $X$ has a variance, $\mathbb{E}(X^2) = \lambda^2 + \lambda$, and $\operatorname{Var}(X) = \lambda$.
4. (Uniform distribution) If $n$ is a natural number and $X$ follows the uniform distribution on $\{1, \dots, n\}$, then $X$ has a variance and
   $$
   \operatorname{Var}(X) = \frac{n^2 - 1}{12}.
   $$
5. (Hypergeometric distribution) Let $N$, $K$, $n$ be integers with $0 \le K \le N$ and $0 \le n \le N$, and let $X$ follow the hypergeometric distribution $h_{N,K,n}$. Then $X$ has a variance; if $N \ge 2$,
   $$
   \begin{aligned}
   &\operatorname{Var}(X) \\
   &\quad = \frac{nK(N - K)(N - n)}{N^2 (N - 1)},
   \end{aligned}
   $$
   and if $N \le 1$, then $\operatorname{Var}(X) = 0$.
:::

## 직관

분산은 분포만으로 정해지므로, 각 분포를 따르는 확률변수를 다루기 쉬운 모양으로 하나 만들어 그 분산을 구하면 됩니다. 기댓값을 구할 때와 같은 모형을 씁니다.

이항분포는 $n$번의 베르누이 시행의 성공 횟수이고, 이것은 시행마다의 성공을 나타내는 지시확률변수 $n$개의 합입니다. 지시확률변수 하나의 분산은 $p - p^2 = pq$이고, 시행들이 독립이어서 공분산이 모두 $0$이므로 [[variance-of-a-sum|합의 분산]]에 의해 분산이 그대로 더해져 $npq$가 됩니다. 기댓값 $np$는 독립이 아니어도 성립했지만, 분산 $npq$에는 공분산이 $0$이라는 조건이 필요합니다(아래 반례).

초기하분포도 지시확률변수의 합입니다. $N$개 가운데 $n$개를 비복원으로 뽑을 때, 표시된 $K$개 각각에 대해 "뽑혔으면 $1$"인 지시확률변수를 더하면 뽑힌 표시된 것의 개수가 됩니다. 이번에는 두 지시확률변수의 공분산이 $0$ 이하이고, $0 < n < N$이면 음수입니다. 하나가 뽑혔으면 남은 자리가 줄어 다른 것이 뽑힐 확률이 작아지기 때문입니다. 그래서 $N \ge 2$일 때 $p = K/N$으로 두면 분산은 이항분포의 $npq$에 $(N - n)/(N - 1)$을 곱한 것이 되고, $n \ge 1$이면 이 인수는 $1$ 이하입니다.

기하분포와 포아송분포는 값이 끝없이 많아 합을 직접 다룹니다. 기하분포는 $j^2$을 홀수 $1, 3, \dots, 2j - 1$의 합으로 쓰고 더하는 차례를 바꾸면 꼬리 확률 $q^{k-1}$의 합이 되고, 포아송분포는 $t(t - 1)\psi_\lambda(t)$를 번호를 두 칸 옮긴 $\lambda^2 \psi_\lambda(t - 2)$로 바꾸어 계산합니다.

## 증명

:::idea
분포를 따르는 확률변수 하나의 분산을 구하면 같은 분포를 따르는 모든 확률변수의 분산이 그 값이다. 이항분포와 초기하분포는 지시확률변수의 합으로 보고 합의 분산을 쓰고, 기하분포와 포아송분포는 $\mathbb{E}(X^2)$를 합으로 직접 구한다.
:::

:::proof
[[variance|분산]]의 번호를 "분산의 (2)"처럼, [[covariance-and-correlation|공분산과 상관계수]]의 번호를 "공분산의 (2)"처럼, [[variance-of-a-sum|합의 분산]]의 번호를 "합의 분산의 (3)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼, [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 번호를 "표준 기댓값의 (2)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이고("순서의 (10)"처럼 쓴다), 실수 $x$에서 $x^2 = xx$이다. $0$이나 $1$만 값으로 갖는 확률변수 $Z$는 모든 $\omega$에서 $Z(\omega)^2 = Z(\omega)$이므로 $Z^2 = Z$이다.

**공통 단계.** (가) $(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며, 어느 이산 확률공간 위의 확률변수 $Y$가 $(T, \nu)$를 따르고 분산이 있으며 $\operatorname{Var}(Y) = v$라 하자. $X$가 $(T, \nu)$를 따르면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)에 의해 $X$와 $Y$는 같은 분포를 갖고, 분산의 (5)의 (iii)에 의해 $X$의 분산이 있으며 $\operatorname{Var}(X) = v$이다.

(나) $Z$가 이산 확률공간 위의 확률변수이고 값이 $0$이나 $1$이며 $\mathbb{E}(Z) = r$이면, 분산의 (1)의 (ii)($|Z| \le 1$)에 의해 $Z$의 분산이 있고, $Z^2 = Z$이므로 분산의 (2)에 의해 $\operatorname{Var}(Z) = r - r^2 = r(1 - r)$이다. 특히 사건 $E$의 지시확률변수 $\chi_E$는 기댓값의 (4)에 의해 $\mathbb{E}(\chi_E) = P(E)$이므로 $\operatorname{Var}(\chi_E) = P(E)(1 - P(E))$이다.

**1의 증명.** (i) $(\Omega', m')$이 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간이고 $P'$이 그 확률이라 하자. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (iii)의 사건 $S_i = \{\omega : \omega(i) = 1\}$은 $P'(S_i) = p$이고 $S_1, \dots, S_n$은 서로 독립이다. $Z_i(\omega) = \omega(i)$로 두면 $Z_i$는 값이 $0$이나 $1$인 확률변수이고 $\{Z_i = 1\} = S_i$이므로 확률변수와 그 분포의 (7)에 의해 $Z_i = \chi_{S_i}$이다. [[binomial-distribution|이항분포]]의 (3)에 의해 $Z_i$는 성공 확률이 $p$인 베르누이 분포를 따르고, (나)에 의해 분산이 있으며 $\operatorname{Var}(Z_i) = pq$이다. $n = 1$인 경우와 (가)에 의해, 성공 확률이 $p$인 베르누이 분포를 따르는 모든 $X$의 분산이 있고 $\operatorname{Var}(X) = pq$이다.

[[independent-random-variables|독립인 확률변수]]의 (7)에 의해 $Z_1, \dots, Z_n$은 서로 독립이고, 공분산의 (4)에 의해 쌍마다 상관없다. 합의 분산의 (3)과 [[linearity-and-order-of-finite-sums]]의 (2)에 의해 $\operatorname{Var}(Z_1 + \cdots + Z_n) = \sum_{i=1}^{n} pq = npq$이다. 이항분포의 (2)의 (i)에 의해 성공 횟수 $k$는 모든 $\omega$에서 $k(\omega) = \sum_{i=1}^{n} Z_i(\omega)$이므로 $k = Z_1 + \cdots + Z_n$이고, 이항분포의 (2)의 (iii)에 의해 $k$는 $(\{0, \dots, n\}, b_{n,p})$를 따른다. (가)에 의해 $b_{n,p}$를 따르는 모든 $X$의 분산이 있고 $\operatorname{Var}(X) = npq$이다.

(ii) (i)에 의해 각 $X_i$의 분산이 있고 $\operatorname{Var}(X_i) = pq$이므로, 합의 분산의 (3)과 [[linearity-and-order-of-finite-sums]]의 (2)에 의해 $\operatorname{Var}(X_1 + \cdots + X_n) = npq$이다. 쌍마다 독립이거나 서로 독립이면 공분산의 (4)에 의해 쌍마다 상관없다.

**2의 증명.** $0 < p \le 1$이므로 $0 \le q < 1$이다. [[geometric-distribution|기하분포]]의 (1)에 의해 $(\mathbb{N}, g_p)$는 이산 확률공간이다. 그 위에서 $Y(j) = j$로 두면, [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 자연수 $j$에서 $P(Y = j) = P(\{j\}) = g_p(j)$이므로 $Y$는 $(\mathbb{N}, g_p)$를 따른다. $Y$와 $Y^2$은 $0$ 이상이므로 기댓값의 정의와 (1)의 (i)에 의해 $[0, \infty]$에서
$$
\begin{gathered}
\mathbb{E}(Y) = \sum_{j \in \mathbb{N}} j\,g_p(j), \\
\mathbb{E}(Y^2) = \sum_{j \in \mathbb{N}} j^2\,g_p(j)
\end{gathered}
$$
이고, 표준 기댓값의 (2)에 의해 첫째 합은 $1/p$이다.

자연수 $j$에서 [[linearity-and-order-of-finite-sums]]의 (1), (2)와 [[sum-of-integers-and-squares|1부터 n까지의 합]]의 (1)에 의해
$$
\sum_{k=1}^{j} (2k - 1) = j(j + 1) - j = j^2
$$
이다. $(j, k) \in \mathbb{N} \times \mathbb{N}$에서 $k \le j$이면 $w(j, k) = (2k - 1)\,g_p(j)$, $j < k$이면 $w(j, k) = 0$으로 두면 $w$의 값은 $0$ 이상인 실수이다.

- 자연수 $j$를 고정하면 $w(j, \cdot)$은 $\{1, \dots, j\}$ 밖에서 $0$이므로, 합의 (3)의 등호의 경우, 합의 (2)의 (i), [[absolutely-summable-function|절대합가능한 함수]]의 (1)의 (ii)와 (i), [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)과 (4)의 (i)에 의해 $\sum_{k \in \mathbb{N}} w(j, k) = g_p(j) \sum_{k=1}^{j} (2k - 1) = j^2\,g_p(j)$이다.
- 자연수 $k$를 고정하면 $w(\cdot, k)$는 $\{j \in \mathbb{N} : k \le j\}$ 밖에서 $0$이므로, 합의 (3)의 등호의 경우와 (4), 이산 확률공간의 정의 $P(E) = \sum_{j \in E} g_p(j)$와 기하분포의 (1)에 의해 $\sum_{j \in \mathbb{N}} w(j, k) = (2k - 1)\,q^{k-1}$이다.

합의 (9)(토넬리)에 의해
$$
\begin{aligned}
\mathbb{E}(Y^2) &= \sum_{j \in \mathbb{N}} j^2\,g_p(j) \\
&= \sum_{k \in \mathbb{N}} (2k - 1)\,q^{k-1}
\end{aligned}
$$
이다. 이 합을 $B$라 하자. 자연수 $k$에서 $(2k - 1)q^{k-1} + q^{k-1} = 2kq^{k-1} = (2/p) \cdot k\,g_p(k)$이고 $q^{k-1} = (1/p)\,g_p(k)$이므로, 합의 (4)와 이산 확률공간의 (1)의 $\sum_{k \in \mathbb{N}} g_p(k) = P(\mathbb{N}) = 1$에 의해 $[0, \infty]$에서
$$
\begin{aligned}
B + \frac{1}{p} &= \frac{2}{p} \sum_{k \in \mathbb{N}} k\,g_p(k) \\
&= \frac{2}{p} \cdot \frac{1}{p} = \frac{2}{p^2}
\end{aligned}
$$
이다. [[extended-nonnegative-reals]]의 (3)의 (ii)에 의해 $B \le B + 1/p = 2/p^2$이고 같은 항목의 (2)의 (iv)에 의해 $B$는 실수이므로, $B = 2/p^2 - 1/p = (2 - p)/p^2$이다. 따라서 $\mathbb{E}(Y^2) < \infty$이어서 $Y$의 분산이 있고, 분산의 (2)에 의해
$$
\begin{aligned}
\operatorname{Var}(Y) &= \frac{2 - p}{p^2} - \frac{1}{p^2} \\
&= \frac{1 - p}{p^2} = \frac{q}{p^2}
\end{aligned}
$$
이다. $X$가 $g_p$를 따르면 (가)에 의해 $\operatorname{Var}(X) = q/p^2$이고, 표준 기댓값의 (2)에 의해 $\mathbb{E}(X) = 1/p$이며 분산의 (2)에 의해 $\mathbb{E}(X^2) = \operatorname{Var}(X) + \mathbb{E}(X)^2 = (2 - p)/p^2$이다.

$X$가 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따른다고 하자. $\omega$에서의 값이 $X(\omega) + 1$인 확률변수 $X + 1$에 대하여 $(X + 1) - 1 = X$이므로, 기하분포의 (4)에 의해 $X + 1$은 $g_p$를 따르고, 앞 문단에 의해 분산이 있으며 그 값은 $q/p^2$이다. $X = 1 \cdot (X + 1) + (-1)$이므로 분산의 (1)의 (iii)과 (3)에 의해 $X$의 분산이 있고 $\operatorname{Var}(X) = 1^2 \cdot q/p^2 = q/p^2$이다.

**3의 증명.** [[poisson-distribution|포아송분포]]의 (1)에 의해 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$는 이산 확률공간이다. 그 위에서 $Y(t) = t$로 두면 2의 증명과 같이 $Y$는 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$를 따르고, 기댓값의 정의와 (1)의 (i), 표준 기댓값의 (3)에 의해 $[0, \infty]$에서 $\sum_{t \in \mathbb{Z}_{\ge 0}} t\,\psi_\lambda(t) = \mathbb{E}(Y) = \lambda$, $\mathbb{E}(Y^2) = \sum_{t \in \mathbb{Z}_{\ge 0}} t^2\,\psi_\lambda(t)$이다.

$0$ 이상인 정수 $t$에서 $t^2 = t(t - 1) + t$이고 $t(t - 1) \ge 0$이다($t = 0$이면 $0$이고, $t \ge 1$이면 $t - 1 \ge 0$이므로 순서의 (4)의 (iv)). 합의 (4)에 의해
$$
\mathbb{E}(Y^2) = \sum_{t \in \mathbb{Z}_{\ge 0}} t(t - 1)\,\psi_\lambda(t) + \lambda
$$
이다. $D = \{t \in \mathbb{Z}_{\ge 0} : 2 \le t\}$라 하자. $t \in \{0, 1\}$에서 $t(t - 1) = 0$이므로 합의 (3)의 등호의 경우에 의해 첫째 합은 $D$ 위의 합이다. $t \in D$이면 $2 \le t$의 두 변에 $-1$, $-2$를 더해([[well-ordering-principle]]의 (Z7)) $t - 1$과 $t - 2$는 $0$ 이상인 정수이고, 포아송분포의 (3)을 $k = t - 1$과 $k = t - 2$에 쓰면
$$
\begin{aligned}
\psi_\lambda(t) &= \psi_\lambda(t - 1) \cdot \frac{\lambda}{t} \\
&= \psi_\lambda(t - 2) \cdot \frac{\lambda}{t - 1} \cdot \frac{\lambda}{t}
\end{aligned}
$$
이므로 $t(t - 1)\,\psi_\lambda(t) = \lambda^2\,\psi_\lambda(t - 2)$이다. $s$에 $s + 2$를 대응시키는 함수 $\mathbb{Z}_{\ge 0} \to D$는 전단사이다($s \ge 0$이면 $s + 2 \ge 2$이고, $t \in D$이면 $t - 2 \ge 0$이 $t$로 가며, $s + 2 = s' + 2$이면 $s = s'$이다). 합의 (7)과 (4), 이산 확률공간의 (1)에 의해
$$
\begin{aligned}
\sum_{t \in D} \lambda^2\,\psi_\lambda(t - 2) &= \lambda^2 \sum_{s \in \mathbb{Z}_{\ge 0}} \psi_\lambda(s) \\
&= \lambda^2
\end{aligned}
$$
이다. 따라서 $\mathbb{E}(Y^2) = \lambda^2 + \lambda < \infty$이고, $Y$의 분산이 있으며 분산의 (2)에 의해 $\operatorname{Var}(Y) = \lambda^2 + \lambda - \lambda^2 = \lambda$이다. (가)에 의해 $\psi_\lambda$를 따르는 모든 $X$의 분산이 $\lambda$이고, 표준 기댓값의 (3)의 $\mathbb{E}(X) = \lambda$와 분산의 (2)에 의해 $\mathbb{E}(X^2) = \lambda + \lambda^2$이다.

**4의 증명.** $\Omega = \{1, \dots, n\}$ 위의 균등 확률공간에서 $Y(t) = t$로 두자. [[uniform-distribution|균등 분포]]의 (2)에 의해 $t \in \Omega$에서 $P(Y = t) = P(\{t\}) = 1/n$이므로 $Y$는 $\{1, \dots, n\}$ 위의 균등 분포를 따른다. $\Omega$는 유한집합이므로 분산의 (1)의 (ii)에 의해 $Y$의 분산이 있고, 표준 기댓값의 (4)에 의해 $\mathbb{E}(Y) = (n + 1)/2$이다. 기댓값의 (3)의 (iii), 유한집합 위의 합의 (4)의 (i)과 (2)의 (i), [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (2)에 의해
$$
\begin{aligned}
\mathbb{E}(Y^2) &= \frac{1}{n} \sum_{i=1}^{n} i^2 \\
&= \frac{(n + 1)(2n + 1)}{6}
\end{aligned}
$$
이다. 분산의 (2)에 의해
$$
\begin{aligned}
\operatorname{Var}(Y) &= \frac{(n + 1)(2n + 1)}{6} \\
&\quad - \frac{(n + 1)^2}{4} \\
&= \frac{(n + 1)(n - 1)}{12} \\
&= \frac{n^2 - 1}{12}
\end{aligned}
$$
이고, (가)에 의해 $X$의 분산도 이 값이다.

**5의 증명.** 먼저 $T = \{0\}$인 경우를 본다. $X$가 $(\{0\}, \nu)$를 따르면 $\nu(0) = 1$(이산 확률공간의 (1))이므로 $P(X = 0) = 1$이고, 분산의 (4)의 (ii)에 의해 $X$의 분산이 있고 $\operatorname{Var}(X) = 0$이다.

$N = 0$이면 $n = 0$이고 $h_{0,0,0}$의 정의역은 $\{0\}$이므로 위에 의해 $\operatorname{Var}(X) = 0$이다. $N = 1$이면 $n \in \{0, 1\}$이고 $K \in \{0, 1\}$이다. $n = 0$이면 정의역이 $\{0\}$이어서 $\operatorname{Var}(X) = 0$이고, $n = 1$이면 [[hypergeometric-distribution|초기하분포]]의 (3)에 의해 $h_{1,K,1} = b_{1,K}$이므로 $X$는 성공 확률이 $K$인 베르누이 분포를 따르고 (1)에 의해 $\operatorname{Var}(X) = K(1 - K) = 0$이다.

이제 $N \ge 2$라 하자. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $A = \{1, \dots, N\}$은 원소를 $N$개, $R = \{1, \dots, K\}$는 원소를 $K$개 갖고, $K \le N$이므로 $R \subseteq A$이다. $\Omega_0 = \mathscr{P}_n(A)$ 위의 균등 확률공간의 확률을 $P_0$이라 하고 $X_0(S) = |S \cap R|$이라 하자. 초기하분포의 (2)에 의해 $X_0$은 $h_{N,K,n}$을 따르고, $\Omega_0$은 유한집합이므로 분산의 (1)의 (ii)에 의해 $X_0$의 분산이 있다. (가)에 의해 $\operatorname{Var}(X_0)$를 구하면 된다.

$K = 0$이면 $R = \emptyset$이고 $X_0$은 상수 $0$이므로 분산의 (4)의 (ii)에 의해 $\operatorname{Var}(X_0) = 0$이고, 이것은 식의 값 $0$과 같다. $K \ge 1$이라 하자. $a \in A$마다 $E_a = \{S \in \Omega_0 : a \in S\}$로 둔다. $S \in \Omega_0$에서 $\{a \in R : S \in E_a\} = S \cap R$이므로, [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)을 $I = R$에 쓰고 유한집합 위의 합의 (2)의 (i)을 쓰면 모든 $S$에서 $X_0(S) = \sum_{a \in R} \chi_{E_a}(S) = \sum_{i=1}^{K} \chi_{E_i}(S)$이다. 따라서 $X_0 = \chi_{E_1} + \cdots + \chi_{E_K}$이다.

표준 기댓값의 (5)의 (ii)에 의해 $P_0(E_a) = n/N$이므로, (나)에 의해 $\operatorname{Var}(\chi_{E_a}) = (n/N)(1 - n/N) = n(N - n)/N^2$이다. $1 \le i < j \le K$이면 $i \ne j$이고 $\chi_{E_i}\chi_{E_j} = \chi_{E_i \cap E_j}$이며, $E_i \cap E_j = \{S \in \Omega_0 : i \in S\text{이고 } j \in S\}$이므로 표준 기댓값의 (5)의 (iii)과 기댓값의 (4)에 의해 $\mathbb{E}(\chi_{E_i}\chi_{E_j}) = n(n - 1)/(N(N - 1))$이다. 공분산의 (2)에 의해
$$
\begin{aligned}
\operatorname{Cov}(\chi_{E_i}, \chi_{E_j}) &= \frac{n(n - 1)}{N(N - 1)} - \frac{n^2}{N^2} \\
&= -\frac{n(N - n)}{N^2 (N - 1)}
\end{aligned}
$$
이다. 이 값을 $c$라 하자. [[linearity-and-order-of-finite-sums]]의 (2)에 의해 $2 \le j \le K$인 $j$마다 $\sum_{i=1}^{j-1} c = (j - 1)c$이다. [[splitting-and-shifting-finite-sums|유한 합의 쪼개기]]의 (1)을 $k = 1$에 쓰고 1부터 n까지의 합의 (3)을 쓰면 $\sum_{j=2}^{K} (j - 1) = \sum_{j=1}^{K} (j - 1) - 0 = (K - 1)K/2$이다. 합의 분산의 (2)에 의해
$$
\begin{aligned}
\operatorname{Var}(X_0) &= K \cdot \frac{n(N - n)}{N^2} \\
&\quad + 2 \cdot \frac{(K - 1)K}{2}\,c \\
&= \frac{Kn(N - n)}{N^2} \\
&\quad \cdot \Bigl(1 - \frac{K - 1}{N - 1}\Bigr) \\
&= \frac{nK(N - K)(N - n)}{N^2 (N - 1)}
\end{aligned}
$$
이다. (가)에 의해 $X$의 분산도 이 값이다.
:::

## 예시와 반례

:::example[처음 6 이 나올 때까지 굴린 횟수]
주사위를 처음 $6$이 나올 때까지 굴린 횟수가 성공 확률 $p = \tfrac{1}{6}$인 기하분포를 따른다고 하면, (2)에 의해 분산은 $q/p^2 = \tfrac{5}{6} \cdot 36 = 30$이고 $\mathbb{E}(X^2) = (2 - \tfrac{1}{6}) \cdot 36 = 66$입니다. 기댓값은 $1/p = 6$이므로 $66 - 36 = 30$으로 맞습니다. 동전을 처음 앞면이 나올 때까지 던진 횟수($p = \tfrac{1}{2}$)의 분산은 $\tfrac{1}{2} \cdot 4 = 2$입니다.
:::

:::example[복원 뽑기와 비복원 뽑기의 분산]
흰 공 $4$개와 검은 공 $6$개가 든 상자에서 $3$개를 뽑아 흰 공의 개수를 셉시다. 복원으로 뽑는 것을 성공 확률이 $\tfrac{4}{10} = \tfrac{2}{5}$인 $3$번의 베르누이 시행으로 나타내면 흰 공의 개수는 이항분포 $b_{3, 2/5}$를 따르므로 (1)에 의해 분산은 $3 \cdot \tfrac{2}{5} \cdot \tfrac{3}{5} = \tfrac{18}{25}$입니다. 비복원으로 뽑는 것을 [[hypergeometric-distribution|초기하분포]]의 (2)의 모형으로 나타내면 흰 공의 개수는 초기하분포 $h_{10,4,3}$을 따르므로 (5)에 의해 분산은
$$
\frac{3 \cdot 4 \cdot 6 \cdot 7}{100 \cdot 9} = \frac{14}{25}
$$
입니다. 두 기댓값은 모두 $\tfrac{6}{5}$이지만, 비복원 쪽의 분산이 $\tfrac{18}{25} \cdot \tfrac{7}{9}$로 작습니다.
:::

:::counterexample[모두 같은 베르누이 확률변수의 합]
$0 < p < 1$이고 $Z$가 성공 확률이 $p$인 베르누이 분포를 따른다고 합시다. $X_1 = \cdots = X_n = Z$($n \ge 2$)이면 모두 같은 베르누이 분포를 따르고 합의 기댓값은 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (ii)대로 $np$이지만, 합은 $nZ$이므로 [[variance|분산]]의 (3)에 의해 분산은 $n^2 pq$입니다. $npq$보다 큽니다. 이때 $\operatorname{Cov}(X_i, X_j) = \operatorname{Var}(Z) = pq \ne 0$이어서 (1)의 (ii)의 가정이 성립하지 않습니다. 기댓값과 달리 분산에는 쌍마다 상관없다는 가정이 필요합니다.
:::

## 확인 질문

:::check[포아송분포를 따르는 $X$에서 $\mathbb{E}(X^2) = 6$이면 $\lambda$와 $\operatorname{Var}(X)$는 얼마인가?]
(3)에 의해 $\lambda^2 + \lambda = 6$이고 $\lambda \ge 0$이므로 $\lambda = 2$입니다($(\lambda - 2)(\lambda + 3) = 0$). 분산은 $\lambda = 2$입니다.
:::

:::check[$N \ge 2$이고 $n \ge 1$일 때 초기하분포 $h_{N,K,n}$의 분산은 $p = K/N$으로 둔 이항분포 $b_{n,p}$의 분산보다 클 수 있는가?]
없습니다. $p = K/N$이면 $npq = nK(N - K)/N^2$이므로 (5)의 분산은 $npq \cdot (N - n)/(N - 1)$이고, $n \ge 1$이면 $0 \le (N - n)/(N - 1) \le 1$입니다. 두 분산이 같은 것은 $n = 1$이거나 $npq = 0$일 때입니다.
:::
