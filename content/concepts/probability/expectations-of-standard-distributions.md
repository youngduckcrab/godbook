---
title: 표준 분포의 기댓값
title_en: Expected Values of Standard Distributions
aliases: [이항분포의 기댓값, 기하분포의 기댓값, 포아송분포의 기댓값, 초기하분포의 기댓값, 균등 분포의 기댓값, expected value of the binomial distribution, mean of the geometric distribution, mean of the Poisson distribution]
kind: theorem
field: probability
msc: ["60A05", "60E05"]
level: undergrad
summary: 이항분포 b_{n,p} 를 따르는 확률변수의 기댓값은 np, 기하분포 g_p 는 1/p, 0 부터 센 기하분포는 q/p, 포아송분포 ψ_λ 는 λ, 유한집합 T 위의 균등 분포는 T 의 원소의 평균(특히 {1, …, n} 이면 (n + 1)/2), 초기하분포 h_{N,K,n} 은 nK/N 이다. 성공 확률이 p 인 베르누이 분포를 따르는 n 개의 합의 기댓값은 독립이 아니어도 np 이다.
requires: [set, set-operations, function, real-number-arithmetic, well-ordering-principle, extended-nonnegative-reals, finite-set, number-of-elements-is-unique, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-of-integers-and-squares, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, geometric-series, binomial-coefficient, number-of-subsets-of-given-size, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, product-probability-space, binomial-distribution, geometric-distribution, poisson-distribution, hypergeometric-distribution, expectation, expectation-from-distribution, linearity-of-expectation, tail-sum-formula-for-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, Example 6.2 (p.226–227), Example 6.4 (p.228), 소절 Bernoulli Trials 의 Theorem 6.3 (p.233), 소절 Poisson Distribution (p.233), 연습문제 17, 18 (p.249), 21 (p.250), 36 (p.255); 6.2절 Variance of Discrete Random Variables, Example 6.17 (p.257), 연습문제 11 (p.264), 26 (p.267–268); 3.2절 Combinations, 소절 Binomial Distributions (p.99); 10.1절 Generating Functions for Discrete Distributions, Example 10.1–10.4 (p.367–368)
    checked: original
    note: "출처 Theorem 6.3(p.233)은 n 번의 베르누이 시행의 성공 횟수 S_n 의 기댓값이 np 임을, 시행마다의 지시확률변수 X_j(E(X_j) = p)의 합으로 쓰고 기댓값의 합으로 보인다. (1)의 증명도 같은 길이고, 이 사이트는 이것을 '이항분포를 따르는 아무 확률변수'로 옮기는 단계(분포로 구하는 기댓값)를 덧붙였다. 출처 3.2절(p.99)은 'np 가 이항분포의 평균임을 6장에서 본다'고 미리 적는다. 기하분포의 E(T) = 1/p 는 출처 Example 6.4(p.228)가 1 + 2x + 3x² + ⋯ = 1/(1 − x)² 를 등비급수의 미분으로 얻어 보이고, 이 항목의 (2)는 미분 대신 tail-sum-formula-for-expectation 과 등비급수로 보인다(출처 Example 6.2 가 p = 1/2 에서 쓰는 다시 묶기와 같은 길이다). 출처 연습문제 17(p.249)은 처음 실패까지의 횟수의 기댓값 1/q 를, 6.2절 연습문제 26 의 (a)(p.268)는 성공 사이의 시행 횟수의 기댓값을 묻는다. 포아송분포의 기댓값 λ 는 출처 소절 Poisson Distribution(p.233)이 이항분포의 기댓값에서 짐작한 뒤 '독자가 보이도록(see Exercise 21)' 남기고, 연습문제 21(p.250)은 eˣ 의 급수를 힌트로 준다. (3)의 증명은 kψ_λ(k) = λψ_λ(k − 1) 로 번호를 하나 옮겨 이 사이트가 썼다. 출처 10.1절 Example 10.1–10.4(p.367–368)는 균등 분포, 이항분포, 기하분포, 포아송분포의 평균 (n + 1)/2, np, 1/p, λ 를 적률생성함수 g(t) 의 미분 g′(0) 으로 다시 구한다. {1, …, n} 위의 균등 분포의 기댓값 (n + 1)/2 는 6.2절 연습문제 11(p.264)이 보이라고 하는 것이고, 주사위의 7/2 는 6.2절 Example 6.17(p.257)에 있다. 연습문제 18(p.249)은 여섯 열쇠를 차례로 시험할 때 시험하는 열쇠 수의 기댓값을 묻는다. 초기하분포의 기댓값은 출처 연습문제 36(p.255)이 '노란 공 c 개, 초록 공 d 개에서 k 개를 비복원으로 뽑을 때 노란 공 수의 기댓값'을 '노란 공 수를 c 개의 확률변수의 합으로 쓰라'는 힌트와 함께 묻고, (5)의 증명이 같은 길(빨간 원소마다의 지시확률변수)이다. 예시 '카드 다섯 장 가운데 하트의 수'와 반례 '기댓값이 같지만 분포가 다른 두 분포'의 수는 이 항목에서 골랐다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(수치 161/36·253/365 재계산, 초기하분포의 두 원소 확률 (5)(iii)을 6단원을 위해 진술에 더함). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값과 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이고, 분포를 따른다, $T$ 위의 균등 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 베르누이 분포와 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 기하분포 $g_p$와 $0$부터 센 기하분포 $g^0_p$는 [[geometric-distribution|기하분포]]의 것이며, 포아송분포 $\psi_\lambda$는 [[poisson-distribution|포아송분포]]의 것이고, 초기하분포 $h_{N,K,n}$과 그 모형은 [[hypergeometric-distribution|초기하분포]]의 것이다. 확률변수의 합 $X_1 + \cdots + X_n$은 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 유한집합 위의 합 $\sum_{t \in T}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 원소의 개수 $|T|$는 [[number-of-elements-is-unique]]의 것이며 실수로 본다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이고 $X$는 그 위의 확률변수이다. $p$가 실수이면 $q = 1 - p$로 둔다.

다음이 성립한다.

1. (베르누이 분포와 이항분포) $n$이 자연수이고 $0 \le p \le 1$이라 하자.
   - (i) $X$가 이항분포 $b_{n,p}$를 따르면 $X$의 기댓값이 있고 $\mathbb{E}(X) = np$이다. 특히 $X$가 성공 확률이 $p$인 베르누이 분포를 따르면 $\mathbb{E}(X) = p$이다.
   - (ii) $X_1, \dots, X_n$이 확률변수이고 모두 성공 확률이 $p$인 베르누이 분포를 따르면, 서로 독립이 아니어도 $X_1 + \cdots + X_n$의 기댓값이 있고 $\mathbb{E}(X_1 + \cdots + X_n) = np$이다.
2. (기하분포) $0 < p \le 1$이라 하자. $X$가 기하분포 $g_p$를 따르면 $X$의 기댓값이 있고 $\mathbb{E}(X) = 1/p$이다. $X$가 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따르면 $X$의 기댓값이 있고 $\mathbb{E}(X) = q/p$이다.
3. (포아송분포) $\lambda \ge 0$이고 $X$가 포아송분포 $\psi_\lambda$를 따르면 $X$의 기댓값이 있고 $\mathbb{E}(X) = \lambda$이다.
4. (균등 분포) $T$가 $\mathbb{R}$의 공집합이 아닌 유한 부분집합이고 $X$가 $T$ 위의 균등 분포를 따르면 $X$의 기댓값이 있고
   $$
   \mathbb{E}(X) = \frac{1}{|T|} \sum_{t \in T} t
   $$
   이다. 특히 $n$이 자연수이고 $X$가 $\{1, \dots, n\}$ 위의 균등 분포를 따르면 $\mathbb{E}(X) = (n + 1)/2$이다.
5. (초기하분포) $N$, $K$, $n$이 $0 \le K \le N$, $0 \le n \le N$인 정수라 하자.
   - (i) $X$가 초기하분포 $h_{N,K,n}$을 따르면 $X$의 기댓값이 있다. $N \ge 1$이면 $\mathbb{E}(X) = nK/N$이고, $N = 0$이면 $\mathbb{E}(X) = 0$이다.
   - (ii) $N \ge 1$이고 $A$가 원소를 $N$개 갖는 집합이라 하자. $\mathscr{P}_n(A)$ 위의 균등 확률공간에서, $a \in A$마다 사건 $\{S \in \mathscr{P}_n(A) : a \in S\}$는 원소를 $C(N - 1, n - 1)$개 갖고 그 확률은 $n/N$이다.
   - (iii) $N \ge 2$이고 $A$가 원소를 $N$개 갖는 집합이라 하자. $\mathscr{P}_n(A)$ 위의 균등 확률공간에서, $a \ne b$인 $a, b \in A$마다 사건 $\{S \in \mathscr{P}_n(A) : a \in S\text{이고 } b \in S\}$는 원소를 $C(N - 2, n - 2)$개 갖고 그 확률은 $n(n - 1)/(N(N - 1))$이다.
:::

:::english
Expected values and having an expected value are as in the entry on expected value; following a distribution and following the uniform distribution on $T$ are as in the entry on random variables and their distributions. The Bernoulli and binomial distributions $b_{n,p}$, the geometric distribution $g_p$ and the geometric distribution counted from zero $g^0_p$, the Poisson distribution $\psi_\lambda$, and the hypergeometric distribution $h_{N,K,n}$ with its model are as in the entries of those names. The sum $X_1 + \cdots + X_n$ of random variables is as in the entry on linearity of expectation. The sum $\sum_{t \in T}$ over a finite set is as in the entry of that name, and the number of elements $|T|$ is regarded as a real number. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $X$ a random variable on it. For a real $p$ we put $q = 1 - p$.

The following hold.

1. (Bernoulli and binomial distributions) Let $n$ be a natural number and $0 \le p \le 1$.
   - (i) If $X$ follows the binomial distribution $b_{n,p}$, then $X$ has an expected value and $\mathbb{E}(X) = np$. In particular, if $X$ follows the Bernoulli distribution with success probability $p$, then $\mathbb{E}(X) = p$.
   - (ii) If $X_1, \dots, X_n$ are random variables all following the Bernoulli distribution with success probability $p$, then, even if they are not mutually independent, $X_1 + \cdots + X_n$ has an expected value and $\mathbb{E}(X_1 + \cdots + X_n) = np$.
2. (Geometric distribution) Let $0 < p \le 1$. If $X$ follows the geometric distribution $g_p$, then $X$ has an expected value and $\mathbb{E}(X) = 1/p$. If $X$ follows $(\mathbb{Z}_{\ge 0}, g^0_p)$, then $X$ has an expected value and $\mathbb{E}(X) = q/p$.
3. (Poisson distribution) If $\lambda \ge 0$ and $X$ follows the Poisson distribution $\psi_\lambda$, then $X$ has an expected value and $\mathbb{E}(X) = \lambda$.
4. (Uniform distribution) If $T$ is a nonempty finite subset of $\mathbb{R}$ and $X$ follows the uniform distribution on $T$, then $X$ has an expected value and
   $$
   \mathbb{E}(X) = \frac{1}{|T|} \sum_{t \in T} t.
   $$
   In particular, if $n$ is a natural number and $X$ follows the uniform distribution on $\{1, \dots, n\}$, then $\mathbb{E}(X) = (n + 1)/2$.
5. (Hypergeometric distribution) Let $N$, $K$, $n$ be integers with $0 \le K \le N$ and $0 \le n \le N$.
   - (i) If $X$ follows the hypergeometric distribution $h_{N,K,n}$, then $X$ has an expected value; $\mathbb{E}(X) = nK/N$ if $N \ge 1$, and $\mathbb{E}(X) = 0$ if $N = 0$.
   - (ii) Let $N \ge 1$ and let $A$ be a set with $N$ elements. In the uniform probability space on $\mathscr{P}_n(A)$, for each $a \in A$ the event $\{S \in \mathscr{P}_n(A) : a \in S\}$ has $C(N - 1, n - 1)$ elements and probability $n/N$.
   - (iii) Let $N \ge 2$ and let $A$ be a set with $N$ elements. In the uniform probability space on $\mathscr{P}_n(A)$, for all $a, b \in A$ with $a \ne b$ the event $\{S \in \mathscr{P}_n(A) : a \in S \text{ and } b \in S\}$ has $C(N - 2, n - 2)$ elements and probability $n(n - 1)/(N(N - 1))$.
:::

## 직관

기댓값은 분포만으로 정해지므로([[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)), 분포마다 그 분포를 따르는 확률변수 하나를 계산하기 쉬운 곳에 만들어 계산하면 됩니다. 이항분포는 $n$번의 베르누이 시행의 성공 횟수로, 초기하분포는 부분집합을 고르는 모형의 "빨간 원소의 수"로 만들 수 있고, 둘 다 지시확률변수의 합이어서 선형성으로 바로 더해집니다. 성공마다 $p$씩, 빨간 원소마다 "뽑힐 확률 $n/N$"씩 보태는 것입니다. 선형성에는 독립이 필요 없으므로 비복원으로 뽑는 초기하분포에도 같은 계산이 통하고((5)), 독립이 아닌 베르누이 확률변수들의 합도 기댓값은 $np$입니다((1)의 (ii)).

기하분포는 꼬리 확률이 $P(X \ge k) = q^{k-1}$으로 간단하므로 [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]으로 등비급수 $1 + q + q^2 + \cdots = 1/p$를 얻습니다. 성공 확률이 $p$이면 평균 $1/p$번 만에 처음 성공한다는 뜻입니다. 포아송분포는 $k\,\psi_\lambda(k) = \lambda\,\psi_\lambda(k - 1)$이어서 번호를 하나 옮기면 확률의 합 $1$에 $\lambda$를 곱한 것이 됩니다.

## 증명

:::idea
[[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $(T, \mu)$를 따르는 확률변수의 기댓값은 $\sum_{t \in T} t\,\mu(t)$로 정해진다. 그래서 각 분포를 따르는 확률변수를 하나 만들어 선형성이나 꼬리 합으로 기댓값을 구하면 그 합의 값이 나오고, 같은 분포를 따르는 모든 확률변수의 기댓값이 그 값이다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (1)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼, [[expectation-from-distribution|분포로 구하는 기댓값]]의 번호를 "분포의 (4)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼 쓴다.

**공통 단계.** $(T, \mu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$라 하자. 분포의 (4)의 (ii)를 $S = \mathbb{R}$와 항등함수 $\varphi(x) = x$(그러면 $\varphi(X) = X$)에 쓰면 다음을 얻는다: $(T, \mu)$를 따르는 확률변수 $Y$(어느 이산 확률공간 위의 것이든)의 기댓값이 있는 것은 정확히 $\sum_{t \in T} |t|\,\mu(t) < \infty$일 때이고, 이때 그 기댓값은 $t$에서의 값이 $t\,\mu(t)$인 함수의 $T$ 위의 합 $\sum_{t \in T} t\,\mu(t)$이다. 이 조건과 값은 $(T, \mu)$만으로 정해진다. 그래서

- (가) $(T, \mu)$를 따르는 확률변수 하나의 기댓값이 있고 그 값이 $c$이면, $\sum_{t \in T} |t|\,\mu(t) < \infty$이고 $\sum_{t \in T} t\,\mu(t) = c$이며, 따라서 $(T, \mu)$를 따르는 모든 확률변수의 기댓값이 있고 그 값은 $c$이다.
- (나) $T$가 유한집합이면 절대합의 (1)의 (i)에 의해 $\sum_{t \in T} |t|\,\mu(t) < \infty$이고, $(T, \mu)$를 따르는 모든 확률변수의 기댓값이 있으며 그 값은 [[sum-over-a-finite-set]]의 합 $\sum_{t \in T} t\,\mu(t)$이다.
- (다) $T$의 원소가 모두 $0$ 이상이면 $|t| = t$이므로, $[0, \infty]$의 합 $\sum_{t \in T} t\,\mu(t)$가 실수 $c$이면 절대합의 (1)의 (ii)에 의해 $(T, \mu)$를 따르는 모든 확률변수의 기댓값이 있고 그 값은 $c$이다.

**1의 증명.** (ii)부터 보인다. 각 $X_i$는 $(\{0, 1\}, b_{1,p})$를 따르고, [[binomial-distribution|이항분포]]의 (1)에 의해 $b_{1,p}(0) = q$, $b_{1,p}(1) = p$이다. $\{0, 1\}$은 유한집합이므로 (나)에 의해 각 $X_i$의 기댓값이 있고 $\mathbb{E}(X_i) = 0 \cdot q + 1 \cdot p = p$이다. 선형성의 (5)의 (ii)에 의해 $X_1 + \cdots + X_n$의 기댓값이 있고, [[linearity-and-order-of-finite-sums]]의 (2)에 의해
$$
\mathbb{E}(X_1 + \cdots + X_n) = \sum_{i=1}^{n} p = np
$$
이다.

(i) $(\Omega', m')$이 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간([[product-probability-space|곱 확률공간과 베르누이 시행]])이고 $P'$, $\mathbb{E}'$이 그 확률과 기댓값이라 하자. $1 \le i \le n$마다 $Z_i(\omega) = \omega(i)$로 정한 $Z_i : \Omega' \to \mathbb{R}$는 값이 $\{0, 1\}$에 있는 확률변수이고, $\{Z_i = 1\}$은 곱 확률공간의 (5)의 (iii)의 $S_i$이므로 $P'(Z_i = 1) = p$이다. 이항분포의 (3)의 둘째 문장에 의해 $Z_i$는 성공 확률이 $p$인 베르누이 분포를 따른다. 이항분포의 (2)의 (i)에 의해 성공 횟수 $k$는 모든 $\omega$에서 $k(\omega) = \sum_{i=1}^{n} Z_i(\omega)$이므로 $k = Z_1 + \cdots + Z_n$이고, (ii)에 의해 $\mathbb{E}'(k) = np$이다. 이항분포의 (2)의 (iii)에 의해 $k$는 $(\{0, \dots, n\}, b_{n,p})$를 따르므로, (가)에 의해 $b_{n,p}$를 따르는 모든 확률변수 $X$의 기댓값이 있고 $\mathbb{E}(X) = np$이다. "특히"는 $n = 1$인 경우이다.

**2의 증명.** $0 < p \le 1$이므로 $0 \le q < 1$이다. [[geometric-distribution|기하분포]]의 (1)에 의해 $(\mathbb{N}, g_p)$는 이산 확률공간이다. 그 위에서 $Y(j) = j$로 정한 확률변수 $Y$를 생각하자. 자연수 $j$에서 $\{Y = j\} = \{j\}$이므로 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(Y = j) = g_p(j)$이고, $Y$는 $(\mathbb{N}, g_p)$를 따른다. $Y(\mathbb{N}) = \mathbb{N} \subseteq \mathbb{Z}_{\ge 0}$이고, 자연수 $k$에서 $\{Y \ge k\} = \{j \in \mathbb{N} : k \le j\}$이므로 기하분포의 (1)에 의해 $P(Y \ge k) = q^{k-1}$이다. $k$번째 항이 $q^{k-1}$인 수열의 급수는 첫째 항이 $1$이고 공비가 $q$인 등비급수이고, $|q| < 1$이므로 [[geometric-series|등비급수]]의 (2)에 의해 수렴하며 그 합은 $1/(1 - q) = 1/p$이다. [[tail-sum-formula-for-expectation|꼬리 합으로 구하는 기댓값]]의 (2)에 의해 $Y$의 기댓값이 있고 그 값은 $1/p$이다. (가)에 의해 $g_p$를 따르는 모든 $X$의 기댓값이 있고 $\mathbb{E}(X) = 1/p$이다.

$X$가 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따른다고 하자. $\omega$에서의 값이 $X(\omega) + 1$인 확률변수 $X + 1$에 대하여 $(X + 1) - 1 = X$이므로, 기하분포의 (4)에 의해 $X + 1$은 $g_p$를 따르고, 앞 문단에 의해 $X + 1$의 기댓값이 있고 그 값은 $1/p$이다. $X = (X + 1) + (-1)$이므로 선형성의 (2)의 "특히"에 의해 $X$의 기댓값이 있고 $\mathbb{E}(X) = 1/p - 1 = (1 - p)/p = q/p$이다.

**3의 증명.** [[poisson-distribution|포아송분포]]의 (1)에 의해 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$는 이산 확률공간이므로 $\sum_{s \in \mathbb{Z}_{\ge 0}} \psi_\lambda(s) = 1$이다. 자연수 $t$에서 $t - 1$은 [[well-ordering-principle]]의 (Z7)에 의해 $0$ 이상인 정수이고, 포아송분포의 (3)을 $k = t - 1$에 쓰면 $\psi_\lambda(t) = \psi_\lambda(t - 1)\,\lambda/t$이므로 $t\,\psi_\lambda(t) = \lambda\,\psi_\lambda(t - 1)$이다. $\mathbb{N} \subseteq \mathbb{Z}_{\ge 0}$이고 $\mathbb{Z}_{\ge 0} - \mathbb{N} = \{0\}$에서 $t\,\psi_\lambda(t) = 0$이므로, 합의 (3)의 등호의 경우에 의해
$$
\sum_{t \in \mathbb{Z}_{\ge 0}} t\,\psi_\lambda(t) = \sum_{t \in \mathbb{N}} \lambda\,\psi_\lambda(t - 1)
$$
이다. $s$에 $s + 1$을 대응시키는 함수 $\mathbb{Z}_{\ge 0} \to \mathbb{N}$은 전단사이다($s \ge 0$이면 $s + 1 \ge 1$이고, 자연수 $k$에서 $k - 1$은 (Z7)에 의해 $0$ 이상인 정수이며 $k - 1$이 $k$로 간다. $s + 1 = s' + 1$이면 $s = s'$이다). 이 전단사와 합의 (7), 합의 (4)의 상수배에 의해 오른쪽은
$$
\sum_{s \in \mathbb{Z}_{\ge 0}} \lambda\,\psi_\lambda(s) = \lambda \sum_{s \in \mathbb{Z}_{\ge 0}} \psi_\lambda(s) = \lambda
$$
이다. 따라서 (다)에 의해 $\psi_\lambda$를 따르는 $X$의 기댓값이 있고 $\mathbb{E}(X) = \lambda$이다.

**4의 증명.** $T$ 위의 균등 분포 $\mu$는 모든 $t \in T$에서 $\mu(t) = 1/|T|$이다([[uniform-distribution|균등 분포]]). (나)에 의해 $X$의 기댓값이 있고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)의 "특히"에 의해 $\mathbb{E}(X) = \sum_{t \in T} t/|T| = (1/|T|) \sum_{t \in T} t$이다. $T = \{1, \dots, n\}$이면 $|T| = n$이고, 유한집합 위의 합의 (2)의 (i)과 [[sum-of-integers-and-squares|1부터 n까지의 합]]의 (1)에 의해 $\sum_{t \in T} t = \sum_{i=1}^{n} i = n(n + 1)/2$이므로 $\mathbb{E}(X) = (n + 1)/2$이다.

**5의 증명.** $N = 0$이면 $n = K = 0$이고 $h_{0,0,0}$의 정의역은 $\{0\}$이므로, (나)에 의해 $X$의 기댓값이 있고 그 값은 $0 \cdot h_{0,0,0}(0) = 0$이다. 이제 $N \ge 1$이라 하자.

(ii) $A$의 원소 $a$를 하나 고정하고 $E_a = \{S \in \mathscr{P}_n(A) : a \in S\}$, $A' = A - \{a\}$로 두자. $A'$은 유한집합 $A$의 부분집합이므로 유한집합이고, $\{a\}$는 원소를 $1$개 갖는다. $A = A' \cup \{a\}$이고 $A' \cap \{a\} = \emptyset$이므로 유한집합 위의 합의 (5)의 (i)에 의해 $N = |A'| + 1$, 곧 $A'$은 원소를 $N - 1$개 갖는다. $S \in E_a$이면 같은 이유로 $|S - \{a\}| = |S| - 1 = n - 1$이고 $S - \{a\} \subseteq A'$이므로 $S - \{a\} \in \mathscr{P}_{n-1}(A')$이다. 거꾸로 $U \in \mathscr{P}_{n-1}(A')$이면 $a \notin U$이므로 $|U \cup \{a\}| = n$이고 $U \cup \{a\} \in E_a$이다. $a \in S$이면 $(S - \{a\}) \cup \{a\} = S$이고, $a \notin U$이면 $(U \cup \{a\}) - \{a\} = U$이므로, $S$에 $S - \{a\}$를 대응시키는 함수 $E_a \to \mathscr{P}_{n-1}(A')$는 전단사이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|E_a| = C(N - 1, n - 1)$이다($n = 0$이면 이 수는 $0$이다). [[hypergeometric-distribution|초기하분포]]의 (2)에 의해 $\mathscr{P}_n(A)$는 원소를 $C(N, n)$개 갖고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(N, n)$은 자연수이다. 균등 분포의 (2)와 이항계수의 (4)($N \ge 1$이므로 $n \cdot C(N, n) = N \cdot C(N - 1, n - 1)$)에 의해
$$
P(E_a) = \frac{C(N - 1, n - 1)}{C(N, n)} = \frac{n}{N}
$$
이다.

(iii) $N \ge 2$이고 $a \ne b$인 $a, b \in A$를 고정하고 $E_{a,b} = \{S \in \mathscr{P}_n(A) : a \in S\text{이고 } b \in S\}$로 두자. $E_{a,b} \subseteq E_a$이다. 균등 분포의 (2)에 의해 $P(E_{a,b}) = |E_{a,b}|/C(N, n)$이다.

$n = 0$이면 (ii)에 의해 $|E_a| = C(N - 1, -1) = 0$이고 원소를 $0$개 갖는 집합은 공집합이므로([[finite-set|유한집합]]의 정의) $E_a = \emptyset$이고 $E_{a,b} = \emptyset$이다. 이항계수의 (2)에 의해 $C(N - 2, -2) = 0$이므로 $|E_{a,b}| = C(N - 2, n - 2)$이고, 확률은 $0 = 0 \cdot (-1)/(N(N - 1))$이다.

$n \ge 1$이라 하자. (ii)의 증명의 $A' = A - \{a\}$와, $S$에 $S - \{a\}$를 대응시키는 전단사 $f : E_a \to \mathscr{P}_{n-1}(A')$를 쓴다. $b \ne a$이므로 $b \in A'$이다. $E' = \{U \in \mathscr{P}_{n-1}(A') : b \in U\}$로 두자. $S \in E_{a,b}$이면 $b \in S$이고 $b \ne a$이므로 $b \in S - \{a\} = f(S)$, 곧 $f(S) \in E'$이다. 거꾸로 $U \in E'$이면 $f$가 전사이므로 $f(S) = U$인 $S \in E_a$가 있고, $b \in U = S - \{a\} \subseteq S$이므로 $S \in E_{a,b}$이다. 따라서 $S$에 $f(S)$를 대응시키는 함수 $E_{a,b} \to E'$은 전사이고, 단사인 $f$를 제한한 것이므로 단사여서 전단사이다. $A'$은 원소를 $N - 1$개 갖고 $N - 1 \ge 1$, $0 \le n - 1 \le N - 1$이므로, $N$, $n$, $A$, $a$ 대신 $N - 1$, $n - 1$, $A'$, $b$로 (ii)를 쓰면 $E'$은 원소를 $C(N - 2, n - 2)$개 갖는다. 유한집합의 (F3)과 (F4)에 의해 $E_{a,b}$도 원소를 $C(N - 2, n - 2)$개 갖는다.

이항계수의 (4)를 $N \ge 1$과 $N - 1 \ge 1$에 쓰면 $n \cdot C(N, n) = N \cdot C(N - 1, n - 1)$이고 $(n - 1) \cdot C(N - 1, n - 1) = (N - 1) \cdot C(N - 2, n - 2)$이므로
$$
\begin{aligned}
&n(n - 1) \cdot C(N, n) \\
&\quad= N(n - 1) \cdot C(N - 1, n - 1) \\
&\quad= N(N - 1) \cdot C(N - 2, n - 2)
\end{aligned}
$$
이다. $C(N, n)$은 자연수이고 $N(N - 1) > 0$이므로
$$
\begin{aligned}
P(E_{a,b}) &= \frac{C(N - 2, n - 2)}{C(N, n)} \\
&= \frac{n(n - 1)}{N(N - 1)}
\end{aligned}
$$
이다.

(i) [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $A = \{1, \dots, N\}$은 원소를 $N$개, $R = \{1, \dots, K\}$는 원소를 $K$개 갖고, $K \le N$이므로 $R \subseteq A$이다. $\Omega_0 = \mathscr{P}_n(A)$ 위의 균등 확률공간의 확률과 기댓값을 $P_0$, $\mathbb{E}_0$이라 하고, $X_0(S) = |S \cap R|$이라 하자. 초기하분포의 (2)에 의해 $X_0$은 $h_{N,K,n}$을 따른다. $S \in \Omega_0$이면 $a \in R$에서의 값이 $\chi_{E_a}(S)$인 함수는 $S \cap R$에서 $1$이고 $R - (S \cap R)$에서 $0$이므로, 유한집합 위의 합의 (5)의 (iii)의 등호의 경우와 (4)의 (iv)에 의해
$$
X_0(S) = |S \cap R| = \sum_{a \in R} \chi_{E_a}(S)
$$
이다. $\Omega_0$은 유한집합이므로 기댓값의 (3)의 (iii)에 의해 $\mathbb{E}_0$은 유한집합 $\Omega_0$ 위의 합이고, 유한집합 위의 합의 (4)의 (i)과 (7)(곱집합 $\Omega_0 \times R$ 위의 합을 두 차례로 더하기)에 의해
$$
\begin{aligned}
\mathbb{E}_0(X_0) &= \sum_{S \in \Omega_0} \sum_{a \in R} \chi_{E_a}(S)\,\frac{1}{|\Omega_0|} \\
&= \sum_{a \in R} \sum_{S \in \Omega_0} \chi_{E_a}(S)\,\frac{1}{|\Omega_0|} \\
&= \sum_{a \in R} \mathbb{E}_0(\chi_{E_a})
\end{aligned}
$$
이다. 기댓값의 (4)와 이 항목의 (5)의 (ii)에 의해 $\mathbb{E}_0(\chi_{E_a}) = P_0(E_a) = n/N$이므로, 유한집합 위의 합의 (4)의 (iv)에 의해 $\mathbb{E}_0(X_0) = K \cdot n/N = nK/N$이다. (가)에 의해 $h_{N,K,n}$을 따르는 모든 $X$의 기댓값이 있고 $\mathbb{E}(X) = nK/N$이다.
:::

## 예시와 반례

:::example[카드 다섯 장 가운데 하트의 수]
카드 $52$장의 집합을 $A$, 그 가운데 하트 $13$장의 집합을 $R$라 합시다. $\mathscr{P}_5(A)$ 위의 균등 확률공간에서 다섯 장의 집합 $S$마다 그 가운데 하트의 수 $X(S) = |S \cap R|$를 생각합시다. [[hypergeometric-distribution|초기하분포]]의 (2)에 의해 $X$는 $h_{52,13,5}$를 따르므로 (5)에 의해
$$
\mathbb{E}(X) = \frac{5 \cdot 13}{52} = \frac{5}{4}
$$
입니다. (5)의 (ii)에 의해 하트 한 장 한 장이 $S$에 들 확률은 $5/52$이고, 하트가 $13$장이므로 $13 \cdot 5/52 = 5/4$인 것과 맞습니다. 분포로 직접 더하면 $h_{52,13,5}(x)$에 $x$를 곱해 $x = 0, \dots, 5$에 대해 더해야 하는데, 지시확률변수의 합으로 보면 이 계산이 필요 없습니다.
:::

:::counterexample[기댓값이 같지만 분포가 다른 두 분포]
$X$가 이항분포 $b_{2,1/2}$를 따르고 $Y$가 $\{0, 1, 2\}$ 위의 균등 분포를 따르면 (1)과 (4)에 의해 $\mathbb{E}(X) = 2 \cdot (1/2) = 1$이고 $\mathbb{E}(Y) = (0 + 1 + 2)/3 = 1$입니다. 그러나 $P(X = 1) = b_{2,1/2}(1) = 1/2$이고 $P(Y = 1) = 1/3$이어서 두 분포는 다릅니다. 분포는 기댓값을 정하지만, 이 예처럼 기댓값이 분포를 정하지는 않습니다.
:::

## 확인 질문

:::check[$X$가 이항분포 $b_{10,3/10}$을 따르면 $\mathbb{E}(X)$는 얼마인가?]
$3$입니다. (1)에 의해 $\mathbb{E}(X) = 10 \cdot (3/10) = 3$입니다.
:::

:::check[$X$가 $(\mathbb{Z}_{\ge 0}, g^0_{1/4})$를 따르면 $\mathbb{E}(X)$는 얼마인가?]
$3$입니다. (2)에 의해 $\mathbb{E}(X) = q/p = (3/4)/(1/4) = 3$입니다. $X + 1$은 $g_{1/4}$를 따르고 그 기댓값 $4$에서 $1$을 뺀 것과 같습니다.
:::

:::check[$X$가 $\{2, 4, 6\}$ 위의 균등 분포를 따르면 $\mathbb{E}(X)$는 얼마인가?]
$4$입니다. (4)에 의해 $\mathbb{E}(X) = (2 + 4 + 6)/3 = 4$입니다.
:::
