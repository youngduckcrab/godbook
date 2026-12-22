---
title: 분포수렴의 예
title_en: Examples of Convergence in Distribution
aliases: [기하분포의 분포수렴, 균등 분포의 분포수렴, 분포수렴하지 않는 열, examples of convergence in distribution]
kind: proposition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 성공 확률이 λ/n 인 기하분포를 따르는 확률변수를 n 으로 나누면 t ≥ 0 에서 1 − exp(−λt) 인 함수로, {1, …, n} 위의 균등 분포를 따르는 확률변수를 n 으로 나누면 [0, 1] 에서 t 인 함수로 분포수렴한다. 값이 n 인 상수는 어느 연속인 누적분포함수로도 분포수렴하지 않는다. 분포수렴하는 열에 드물게 큰 값을 더해도 극한은 그대로이고 기댓값만 달라진다.
requires: [function, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, limit-of-sequence, basic-limits, limit-is-unique, limit-of-sum-and-product, squeeze-lemma, sequences-and-continuity, continuous-function, composition-of-continuous-functions, derivative-and-monotonicity, power-of-a-real-number, limit-at-infinity, natural-logarithm, exponential-function, laws-of-logarithm, real-power, limits-of-exponential-logarithm-and-powers, limit-of-compound-interest, floor-function, discrete-probability-space, uniform-distribution, geometric-distribution, properties-of-probability, random-variable-and-its-distribution, expectation, expectation-from-distribution, linearity-of-expectation, cumulative-distribution-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, convergence-in-probability, perturbation-of-convergence-in-distribution]
proof: full
sources:
  - ref: ross-fundamentals-stein-method
    loc: "5.1 Equilibrium coupling, Example 5.4 p.61 (3193–3198줄)"
    checked: original
    note: "모수가 p 인 기하분포를 따르는 N 에 대하여 'It is well known that as p → 0, pN converges weakly to an exponential distribution' 이라고 적고, 그 뒤에서 오차의 어림을 구한다. (1)은 p = λ/n 으로 두고 N/n 을 보는 꼴이고, 극한 F_λ 가 지수분포의 누적분포함수이다. 출처의 pN 은 (1)의 λX_n/n 이다. (1)의 증명은 출처의 결합 대신 복리의 극한으로 썼다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, Example 5.1 p.186 (9408–9425줄), 소절 Poisson Distribution p.189 (9553–9560줄), 연습문제 17 p.199 (10034–10036줄); 5.2 Important Densities, p.206 (10385–10400줄)"
    checked: original
    note: "Example 5.1 은 손님이 작은 시간 단위마다 확률 p 로 오는 줄에서 다음 손님까지의 시간 T 가 기하분포를 따르고 P(T > k) = q^k 라고 한다. (1)의 증명이 쓰는 꼬리 확률이고, 직관의 버스 이야기가 같은 종류의 상황이다. p.189 는 p = λ/n 인 n 번의 시행에서 한 번도 성공하지 못할 확률 (1 − λ/n)ⁿ 이 큰 n 에서 e^{−λ} 에 가깝다고 적고, 연습문제 17 은 확률이 1/649740 인 일이 n 번 동안 한 번도 없을 확률이 1/e 보다 작아지는 n 을 묻는다. 예시 '$\\lambda = 1$일 때 $n$번이 넘도록 성공하지 못할 확률'이 같은 발상이다. 5.2절은 모수 λ 인 지수 밀도의 누적분포함수를 x ≥ 0 에서 1 − e^{−λx} 로 구하고, 지수 밀도와 기하분포가 모두 기억이 없다는 성질을 갖는다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
누적분포함수와 "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말, 그 $P_n$, $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 연속인 누적분포함수와 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. 기하분포 $g_p$를 따른다는 것은 [[geometric-distribution|기하분포]]의 것이고, 균등 분포를 따른다는 것은 [[uniform-distribution|균등 분포]]의 것이며, $\exp$는 [[exponential-function|지수함수]]의 것이다. $\tfrac1n X$는 [[linearity-of-expectation|기댓값의 선형성]]의 $cX$의 꼴이고, 이것을 $X/n$으로 쓴다.

1. (드문 사건을 기다리는 시간) $\lambda$를 양의 실수라 하고, $\lambda \le n$인 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위에서 기하분포 $g_{\lambda/n}$을 따르는 확률변수 $X_n$이 정해져 있다고 하자. 함수 $F_\lambda : \mathbb{R} \to \mathbb{R}$를
   $$
   \begin{aligned}
   F_\lambda(t) &= 0 \quad (t < 0), \\
   F_\lambda(t) &= 1 - \exp(-\lambda t) \quad (0 \le t)
   \end{aligned}
   $$
   로 정하면 $F_\lambda$는 연속인 누적분포함수이고 $X_n/n$은 $F_\lambda$로 분포수렴한다.
2. (고르게 놓인 점) 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위에서 $\{1, \dots, n\}$ 위의 균등 분포를 따르는 확률변수 $U_n$이 정해져 있다고 하자. $t$에서의 값이 $G(t) = \min\{\max\{t, 0\}, 1\}$인 함수 $G$는 연속인 누적분포함수이고, 모든 $n$과 모든 $t$에서
   $$
   0 \le G(t) - P_n\Bigl(\frac{U_n}{n} \le t\Bigr) \le \frac1n
   $$
   이다. 따라서 $U_n/n$은 $G$로 분포수렴한다.
3. (멀리 달아나는 상수) 자연수 $n$마다 $W_n$이 이산 확률공간 $(\Omega_n, m_n)$ 위의 값이 $n$인 상수 확률변수이면, 모든 실수 $t$에서 $P_n(W_n \le t)$의 수열은 $0$으로 수렴하고, $W_n$은 어느 연속인 누적분포함수로도 분포수렴하지 않는다.
4. (기댓값은 분포수렴으로 정해지지 않는다) $F$가 연속인 누적분포함수이고, 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$, $D_n$이 정해져 있으며 $W_n$이 $F$로 분포수렴한다고 하자. 모든 $n$에서 $P_n(D_n = n) = \tfrac1n$이고 $P_n(D_n \in \{0, n\}) = 1$이면 $W_n + D_n$도 $F$로 분포수렴한다. 모든 $n$에서 $W_n$의 기댓값이 있으면 $W_n + D_n$의 기댓값도 있고 $\mathbb{E}_n(W_n + D_n) = \mathbb{E}_n(W_n) + 1$이다.
:::

:::english
Cumulative distribution functions, the phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable on it are given", and the corresponding $P_n$, $\mathbb{E}_n$ are as in the entry on cumulative distribution functions; continuous distribution functions and convergence in distribution are as in the entry on convergence in distribution to a continuous distribution function. Following the geometric distribution $g_p$ is as in the entry on the geometric distribution, following a uniform distribution as in the entry on the uniform distribution, and $\exp$ is the exponential function. $\tfrac1n X$ has the form $cX$ of the entry on linearity of expectation, and we write it $X/n$.

1. (Waiting for a rare event) Let $\lambda$ be a positive real, and suppose that for each natural number $n$ with $\lambda \le n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $X_n$ on it following the geometric distribution $g_{\lambda/n}$ are given. Define $F_\lambda : \mathbb{R} \to \mathbb{R}$ by
   $$
   \begin{aligned}
   F_\lambda(t) &= 0 \quad (t < 0), \\
   F_\lambda(t) &= 1 - \exp(-\lambda t) \quad (0 \le t).
   \end{aligned}
   $$
   Then $F_\lambda$ is a continuous distribution function and $X_n/n$ converges in distribution to $F_\lambda$.
2. (Evenly placed points) Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable $U_n$ on it following the uniform distribution on $\{1, \dots, n\}$ are given. The function $G$ with value $G(t) = \min\{\max\{t, 0\}, 1\}$ at $t$ is a continuous distribution function, and for all $n$ and all $t$
   $$
   0 \le G(t) - P_n\Bigl(\frac{U_n}{n} \le t\Bigr) \le \frac1n .
   $$
   Hence $U_n/n$ converges in distribution to $G$.
3. (Constants running away) If for each natural number $n$ the random variable $W_n$ is the constant $n$ on a discrete probability space $(\Omega_n, m_n)$, then for every real $t$ the sequence $P_n(W_n \le t)$ converges to $0$, and $W_n$ does not converge in distribution to any continuous distribution function.
4. (Expected values are not determined by convergence in distribution) Let $F$ be a continuous distribution function, suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables $W_n$, $D_n$ on it are given, and suppose that $W_n$ converges in distribution to $F$. If $P_n(D_n = n) = \tfrac1n$ and $P_n(D_n \in \{0, n\}) = 1$ for all $n$, then $W_n + D_n$ also converges in distribution to $F$. If $W_n$ has an expected value for every $n$, then so does $W_n + D_n$, and $\mathbb{E}_n(W_n + D_n) = \mathbb{E}_n(W_n) + 1$.
:::

## 직관

분포수렴의 극한이 늘 표준정규 누적함수인 것은 아닙니다. (1)은 다른 극한이 나오는 예입니다. 버스가 올지를 $1/n$분마다 한 번씩 확인하고, 한 번 확인할 때 버스가 와 있을 확률이 $\lambda/n$이라고 합시다. 확인을 촘촘히 할수록 한 번의 확률은 작아지지만 $1$분 동안 확인하는 횟수는 늘어납니다. 처음 버스를 만날 때까지의 확인 횟수가 $X_n$이고, 분으로 잰 시간이 $X_n/n$입니다. $t$분이 넘도록 못 만날 확률은 실패가 약 $nt$번 이어질 확률이고, 그것은 $(1 - \lambda/n)^{nt}$쯤이어서 $\exp(-\lambda t)$로 갑니다. 복리의 극한과 같은 계산입니다.

(2)에서는 극한과의 차가 $1/n$ 이하라는 것까지 모든 자리에서 한꺼번에 알 수 있습니다. 자 위에 눈금을 $n$개 고르게 새기고 그 가운데 하나를 고르는 일은, 눈금이 촘촘해지면 구간 $[0, 1]$에서 길이에 비례하는 확률로 점을 고르는 일과 닮아 갑니다. 극한에 해당하는 확률변수를 이산 확률공간 위에서 만들 수는 없지만, 그 누적분포함수가 될 함수 $G$는 바로 쓸 수 있습니다.

(3)과 (4)는 조심할 점입니다. (3)에서는 확률이 오른쪽으로 끝없이 달아나, 모든 점에서의 극한은 있지만 그 극한이 $\infty$에서 $1$로 가지 않습니다. (4)에서는 확률의 아주 작은 조각만 달아납니다. 달아난 조각은 분포수렴에는 보이지 않지만, 기댓값에서는 값의 크기와 확률의 작음이 서로 맞먹어 $1$이 남습니다.

## 증명

:::idea
(1)은 $t \ge 0$에서 $P(X_n > nt) = (1 - \lambda/n)^{\lfloor nt \rfloor}$이다. 로그를 취하면 $\lfloor nt \rfloor/n$과 $n\ln(1 - \lambda/n)$의 곱이고, 두 극한은 $t$와 $-\lambda$이다. (2)는 $t$ 이하인 눈금의 개수를 바닥함수로 센다. (3)은 정의에, (4)는 작은 교란에 관한 정리에 바로 넣는다.
:::

:::hint
$X_n$의 값은 확률 $1$로 자연수입니다. 자연수 $k$가 $k > nt$인 것과 $k > \lfloor nt \rfloor$인 것은 어떤 사이인가요?
:::

:::hint
복리의 극한에 의해 $(1 - \lambda/n)^n$은 $\exp(-\lambda)$로 수렴합니다. 여기에 $\ln$을 씌워 보세요.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. $\max\{s, 0\}$, $\min\{s, 1\}$은 [[absolute-value|절댓값]]의 것이다. $s \le t$이면 $0 \le \max\{t, 0\} - \max\{s, 0\} \le t - s$이고 $0 \le \min\{t, 1\} - \min\{s, 1\} \le t - s$이다. 따라서 $t$에서의 값이 $\max\{t, 0\}$, $\min\{t, 1\}$인 두 함수는 단조증가인 [[continuous-function|연속함수]]이다(양의 실수 $\varepsilon$에 $\delta = \varepsilon$으로 둔다).

**1의 증명.** *$F_\lambda$는 연속인 누적분포함수이다.* $h(t) = \max\{t, 0\}$으로 두면 $h(t) = t$($0 \le t$), $h(t) = 0$($t < 0$)이고 $\exp(0) = 1$이므로 모든 $t$에서 $F_\lambda(t) = 1 - \exp\bigl(-\lambda h(t)\bigr)$이다. $\exp$와 $h$가 연속함수이므로 [[composition-of-continuous-functions|연속함수의 합성]]에 의해 $F_\lambda$는 연속함수이다. $s \le t$이면 $-\lambda h(t) \le -\lambda h(s)$이고 [[exponential-function|지수함수]]는 순증가이므로 $F_\lambda(s) \le F_\lambda(t)$이다. $t < 0$이면 $F_\lambda(t) = 0$이므로 $F_\lambda$는 $-\infty$에서 $0$으로 수렴한다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $\exp(-\lambda t)$는 $\infty$에서 $0$으로 수렴하므로 $F_\lambda$는 $\infty$에서 $1$로 수렴한다.

*분포수렴.* $\lambda < K$인 자연수 $K$를 잡고($K$는 [[archimedean-property|아르키메데스 성질]]에 의해 있다) $n$은 $K$ 이상인 자연수라 하자. $p = \lambda/n$으로 두면 $0 < p < 1$이다. $X_n$의 값은 확률 $1$로 자연수이다.

$t < 0$이면 $\{X_n/n \le t\} = \{X_n \le nt\}$이고 $nt < 0$이므로 그 확률은 $0 = F_\lambda(t)$이다.

$0 \le t$라 하자. $\lfloor nt \rfloor$는 $0$ 이상인 정수이고, [[floor-function|바닥 함수]]의 (1)의 (ii)에 의해 자연수 $k$가 $nt < k$인 것은 정확히 $\lfloor nt \rfloor < k$일 때이다. 따라서 [[geometric-distribution|기하분포]]의 (3)의 (i)에 의해
$$
\begin{aligned}
P_n\Bigl(\frac{X_n}{n} > t\Bigr) &= P_n(X_n > \lfloor nt \rfloor) \\
&= \Bigl(1 - \frac{\lambda}{n}\Bigr)^{\lfloor nt \rfloor}
\end{aligned}
$$
이다. $0 < 1 - \lambda/n$이므로 [[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 이 수는
$$
\exp\Bigl(\frac{\lfloor nt \rfloor}{n} \cdot n\ln\Bigl(1 - \frac{\lambda}{n}\Bigr)\Bigr)
$$
이다. 바닥 함수의 (1)에 의해 $nt - 1 < \lfloor nt \rfloor \le nt$이므로 $t - \tfrac1n < \lfloor nt \rfloor/n \le t$이고, [[basic-limits|기본적인 극한]]과 [[squeeze-lemma|조임 정리]]에 의해 $\lfloor nt \rfloor/n$의 수열은 $t$로 수렴한다. [[limit-of-compound-interest|복리의 극한]]의 (1), (2)를 $x = -\lambda$에 쓰면 $n\ln(1 - \lambda/n) = \ln\bigl((1 - \lambda/n)^n\bigr)$이고 $(1 - \lambda/n)^n$의 수열은 $\exp(-\lambda)$로 수렴한다. $\ln$은 연속함수이므로([[natural-logarithm|자연로그]]의 (2)) [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $n\ln(1 - \lambda/n)$의 수열은 $\ln\bigl(\exp(-\lambda)\bigr) = -\lambda$로 수렴한다. [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $\exp$의 인자는 $-\lambda t$로 수렴하고, $\exp$가 연속함수이므로 $P_n(X_n/n > t)$의 수열은 $\exp(-\lambda t)$로 수렴한다. 누적분포함수의 (2)에 의해 $P_n(X_n/n \le t) = 1 - P_n(X_n/n > t)$이고, 이 수열은 $F_\lambda(t)$로 수렴한다.

**2의 증명.** 처음에 보인 것과 연속함수의 합성에 의해 $G$는 단조증가인 연속함수이다. $t \le 0$이면 $G(t) = 0$, $0 \le t \le 1$이면 $G(t) = t$, $1 \le t$이면 $G(t) = 1$이므로 $G$는 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴한다. 곧 $G$는 연속인 누적분포함수이다.

$n$을 자연수라 하자. $t < 0$이면 $U_n$의 값이 확률 $1$로 자연수이므로 $P_n(U_n \le nt) = 0 = G(t)$이다. $1 \le t$이면 $n \le nt$이므로 $P_n(U_n \le nt) = 1 = G(t)$이다. $0 \le t < 1$이라 하자. $0 \le \lfloor nt \rfloor < n$이고, 바닥 함수의 (1)의 (i)에 의해 정수 $k$가 $k \le nt$인 것은 정확히 $k \le \lfloor nt \rfloor$일 때이므로 $\{1, \dots, n\}$의 원소 가운데 $nt$ 이하인 것은 $\lfloor nt \rfloor$개이다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (4)의 (ii)에 의해
$$
P_n\Bigl(\frac{U_n}{n} \le t\Bigr) = \frac{\lfloor nt \rfloor}{n}
$$
이고, $t - \tfrac1n < \lfloor nt \rfloor/n \le t = G(t)$이므로 주장한 부등식이 성립한다. $\tfrac1n$의 수열이 $0$으로 수렴하므로 $U_n/n$은 $G$로 분포수렴한다.

**3의 증명.** 실수 $t$에 대하여 $t < K$인 자연수 $K$가 있고, $K$ 이상인 모든 $n$에서 $t < n$이므로 $P_n(W_n \le t) = 0$이다. 따라서 이 수열은 $0$으로 수렴한다. $W_n$이 연속인 누적분포함수 $F$로 분포수렴한다면 [[limit-is-unique|극한의 유일성]]에 의해 모든 $t$에서 $F(t) = 0$이다. 그러면 $F$는 $\infty$에서 $0$으로도 수렴하고 $1$로도 수렴한다. [[limit-at-infinity|무한대에서의 극한]]의 (4)에 의해 극한은 하나뿐이므로 모순이다.

**4의 증명.** $P_n(D_n \in \{0, n\}) = 1$이고 $n \ne 0$이므로 $P_n(D_n \ne 0) = P_n(D_n = n) = \tfrac1n$이고, 이 수열은 $0$으로 수렴한다. [[convergence-in-probability|확률수렴]]의 (1)의 (vi)에 의해 $D_n$은 $0$으로 확률수렴하고, [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (1)에 의해 $W_n + D_n$은 $F$로 분포수렴한다. $P_n(D_n = 0) = 1 - \tfrac1n$이므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $D_n$의 기댓값이 있고
$$
\mathbb{E}_n(D_n) = n \cdot \frac1n + 0 \cdot \Bigl(1 - \frac1n\Bigr) = 1
$$
이다. 기댓값의 선형성의 (2)에 의해 $\mathbb{E}_n(W_n + D_n) = \mathbb{E}_n(W_n) + 1$이다.
:::

## 예시와 반례

:::example[$\lambda = 1$일 때 $n$번이 넘도록 성공하지 못할 확률]
(1)에서 $\lambda = 1$, $t = 1$로 두면 $P_n(X_n > n) = (1 - \tfrac1n)^n$이고 극한은 $\exp(-1)$입니다. 성공 확률이 $\tfrac1{10}$인 시행을 $10$번 해서 모두 실패할 확률은 $(\tfrac9{10})^{10}$, 약 $0.3487$이고, 성공 확률이 $\tfrac1{100}$인 시행을 $100$번 하면 약 $0.3660$입니다. $\exp(-1)$은 약 $0.3679$입니다. "$n$번에 한 번꼴로 일어나는 일"을 $n$번 해 보아도 한 번도 일어나지 않을 확률은 $n$이 커도 $0$으로 가지 않습니다.

모든 $t$에서 한꺼번에 견주면 $|P_n(X_n/n \le t) - F_1(t)|$의 상한은 $n = 10$에서 약 $0.095$, $n = 100$에서 약 $0.010$입니다. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)이 말하는 고른 수렴을 수치로 본 것입니다.
:::

:::counterexample[$n$으로 나누지 않은 기하분포]
(1)의 $X_n$을 $n$으로 나누지 않고 그대로 봅시다. $0 \le t$이고 $\lambda < n$이면 $P_n(X_n \le t) = 1 - (1 - \lambda/n)^{\lfloor t \rfloor}$입니다. $\lfloor t \rfloor$는 $n$과 무관하고 $1 - \lambda/n$은 $1$로 수렴하므로 이 확률은 $0$으로 갑니다. $t < 0$에서는 확률이 $0$입니다. (3)의 상수와 마찬가지로 모든 점에서의 극한이 $0$이므로 $X_n$은 어느 연속인 누적분포함수로도 분포수렴하지 않습니다. $n$으로 나누는 것이 (1)에서 하는 일은 달아나는 확률을 붙잡아 두는 것입니다.
:::

## 확인 질문

:::check[(1)에서 $\lambda = \tfrac12$일 때 $P_n(X_n > 2n)$의 수열의 극한은 무엇인가?]
$\{X_n > 2n\} = \{X_n/n > 2\}$이므로 극한은 $1 - F_{1/2}(2) = \exp\bigl(-\tfrac12 \cdot 2\bigr) = \exp(-1)$입니다.
:::

:::check[(2)의 $U_n$에서 $0 \le t \le 1$일 때 $P_n\bigl((U_n/n)^2 \le t\bigr)$의 수열은 어디로 수렴하는가?]
$U_n/n$의 값은 확률 $1$로 양수이므로 $(U_n/n)^2 \le t$는 확률 $1$로 $U_n/n \le \sqrt{t}$와 같습니다. (2)에 의해 극한은 $G(\sqrt{t}) = \sqrt{t}$입니다.
:::
