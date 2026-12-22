---
title: 중심극한정리의 예
title_en: Examples for the Central Limit Theorem
aliases: [주사위 눈의 합의 정규 근사, 셋째 적률이 없는 분포의 중심극한정리, 값 하나의 확률은 0으로 간다, dice sums and the central limit theorem]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "주사위 n 번의 눈의 합이 기댓값에서 c√n 안에 있을 확률은 2Φ(c√(12/35)) − 1 로 수렴한다. k 의 확률이 1/k⁴ 에 비례하는 분포는 셋째 적률이 무한하지만 중심극한정리를 쓸 수 있다. 분산이 0 이 아닌 같은 분포의 합이 값 하나를 가질 확률과, 기댓값에서 √n 보다 훨씬 좁은 구간에 있을 확률은 0 으로 간다."
requires: [set, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, archimedean-property, limit-of-sequence, limit-of-sum-and-product, series-and-partial-sums, linearity-of-series, sum-of-a-series, harmonic-series-diverges, p-series, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, uniform-distribution, properties-of-probability, random-variable-and-its-distribution, expectation, expectation-from-distribution, variance, standard-normal-cumulative-function, normal-cumulative-function-values, cumulative-distribution-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, sums-of-random-signs, normal-approximation-examples, central-limit-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2절 Central Limit Theorem for Discrete Independent Trials, Example 9.5 (p.343), Example 9.6 (p.343–344), 연습문제 1, 2, 8, 9 (p.354–355); Theorem 9.3 뒤의 주사위 계산 (p.342); 9.1절 Central Limit Theorem for Bernoulli Trials, Theorem 9.1 뒤의 계산 (p.329)과 그다음 문단 (p.330), Example 9.2 (p.332), 연습문제 9 (p.339)"
    checked: original
    note: "Example 9.5 는 주사위 420번의 눈의 합이 1400 과 1550 사이일 확률을 양 끝을 1/2 씩 넓혀 .9670 으로 어림한다. (1)과 '주사위 105번의 눈의 합'이 같은 분포를 쓴다. 연습문제 1 은 24번의 합이 84 보다 클 확률과 84 일 확률을, 연습문제 8 은 S₃₀ = 0 의 확률을 어림하게 하며, (3)은 그런 값 하나의 확률이 0 으로 간다는 것까지만 말한다. 연습문제 2 는 100 걸음 뒤 출발점에서 10 걸음 넘게 떨어질 확률이고, 예시 '공정한 부호의 합이 0 일 확률'의 T_n 과 같은 걷기를 쓴다. 연습문제 9 는 중심극한정리로 큰 수의 법칙을 증명하게 한다. p.342 는 주사위 6번의 합이 21 일 확률과 24번의 합이 72 일 확률을 실제 값과 견준다. 9.1절의 Example 9.2 는 동전 100번의 앞면이 40 이상 60 이하일 확률을 39.5 와 60.5 로 넓혀 어림하며, 예시 '주사위 105번의 눈의 합'이 같은 보정을 쓴다. p.329 는 동전 100번에서 앞면이 정확히 50번일 확률의 실제 값을 .0796 으로 적는데, 이것이 예시 '공정한 부호의 합이 0 일 확률'의 n = 100 인 값이다. p.330 은 이항분포의 값 하나의 확률이 n 이 커질 때 0 으로 간다고 적고, 9.1절 연습문제 9 의 (a)는 성공 비율이 정확히 .8 일 확률의 극한을, (c)는 S_n < .8n + .8√n 일 확률의 극한을 묻는다. 앞의 것은 (3)과, 뒤의 것은 폭이 √n 에 비례하는 (1)과 확인 질문 '(4)에서 bₙ = √n 이면 결론이 성립하는가?'와 같은 발상이다."
  - ref: chin-clt-individual-swapping
    loc: "1. Introduction, Theorem 1 (p.1)과 그 뒤 (p.2, 76–78줄)"
    checked: original
    note: "Theorem 1 의 가정은 기댓값 0 과 분산 1 뿐이고 셋째 적률을 요구하지 않는다. (2)의 분포가 그 가정을 표준화한 뒤에 만족한다. p.2 는 특성함수를 피하는 여러 증명이 Theorem 1 보다 강한 조건, 이를테면 E[|X₁|³] < ∞ 를 요구한다고 적는다. (2)의 분포는 그 조건을 만족하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간 $(T, \nu)$와 그 $\mu$, $v$, $\sigma$, 자연수 $n$마다의 $(\Omega_n, m_n)$, $P_n$, $S_n$은 [[central-limit-theorem|중심극한정리]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]]의 것이다. (3)과 (4)에서는 중심극한정리의 가정과 $v > 0$을 둔다.

1. (주사위) $T = \{1, 2, 3, 4, 5, 6\}$이고 모든 $t \in T$에서 $\nu(t) = 1/6$이면 $\mu = 7/2$, $v = 35/12$이고, 모든 양의 실수 $c$에서 $n$번째 항이
   $$
   P_n\Bigl(\Bigl|S_n - \frac{7n}{2}\Bigr| \le c\sqrt{n}\Bigr)
   $$
   인 수열은 $2\,\Phi\bigl(c\sqrt{12/35}\bigr) - 1$로 수렴한다.
2. (셋째 적률이 무한한 분포) $c$를 $\sum_{k=1}^{\infty} k^{-4}$의 역수라 하고, $k \in \mathbb{N}$에서 $\nu(k) = c\,k^{-4}$이라 하자. $(\mathbb{N}, \nu)$는 이산 확률공간이고
   $$
   \begin{aligned}
   \sum_{k \in \mathbb{N}} k^2\,\nu(k) &< \infty, \\
   \sum_{k \in \mathbb{N}} k^3\,\nu(k) &= \infty, \qquad v > 0
   \end{aligned}
   $$
   이다. 따라서 $(T, \nu) = (\mathbb{N}, \nu)$에서 $(S_n - n\mu)/(\sigma\sqrt{n})$은 $\Phi$로 분포수렴한다.
3. (값 하나의 확률) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$과 모든 실수 $s$에서 $P_n(S_n = s) \le \varepsilon$이다.
4. (좁은 구간) $(b_n)$이 $0$ 이상인 실수의 수열이고 $n$번째 항이 $b_n/\sqrt{n}$인 수열이 $0$으로 수렴하면, $n$번째 항이 $P_n(|S_n - n\mu| \le b_n)$인 수열은 $0$으로 수렴한다.
:::

:::english
The discrete probability space $(T, \nu)$ with $\mu$, $v$, $\sigma$, and the spaces $(\Omega_n, m_n)$ with $P_n$ and $S_n$, are those of the central limit theorem. In (3) and (4) the assumptions of the central limit theorem and $v > 0$ are in force.

1. (Dice) If $T = \{1, 2, 3, 4, 5, 6\}$ and $\nu(t) = 1/6$ for every $t \in T$, then $\mu = 7/2$, $v = 35/12$, and for every positive real $c$ the sequence with $n$th term
   $$
   P_n\Bigl(\Bigl|S_n - \frac{7n}{2}\Bigr| \le c\sqrt{n}\Bigr)
   $$
   converges to $2\,\Phi\bigl(c\sqrt{12/35}\bigr) - 1$.
2. (A distribution with infinite third moment) Let $c$ be the reciprocal of $\sum_{k=1}^{\infty} k^{-4}$ and $\nu(k) = c\,k^{-4}$ for $k \in \mathbb{N}$. Then $(\mathbb{N}, \nu)$ is a discrete probability space with
   $$
   \begin{aligned}
   \sum_{k \in \mathbb{N}} k^2\,\nu(k) &< \infty, \\
   \sum_{k \in \mathbb{N}} k^3\,\nu(k) &= \infty, \qquad v > 0.
   \end{aligned}
   $$
   Hence, for $(T, \nu) = (\mathbb{N}, \nu)$, the random variable $(S_n - n\mu)/(\sigma\sqrt{n})$ converges in distribution to $\Phi$.
3. (Probability of a single value) For every positive real $\varepsilon$ there is a natural number $N$ such that $P_n(S_n = s) \le \varepsilon$ for all natural numbers $n \ge N$ and all real $s$.
4. (Narrow intervals) If $(b_n)$ is a sequence of real numbers $\ge 0$ and the sequence with $n$th term $b_n/\sqrt{n}$ converges to $0$, then the sequence with $n$th term $P_n(|S_n - n\mu| \le b_n)$ converges to $0$.
:::

## 직관

(1)은 정리를 쓰는 보통의 방법입니다. 기댓값과 분산 두 수를 계산하고, 묻는 구간을 $\sigma\sqrt{n}$으로 나누면 답이 $\Phi$의 값으로 나옵니다.

(2)는 정리가 요구하는 것이 얼마나 적은지를 보여 줍니다. 이 분포에서는 큰 값이 꽤 자주 나와서 셋째 적률이 무한합니다. 그래도 둘째 적률이 유한하면 충분합니다.

(3)과 (4)는 합의 흩어진 폭이 $\sqrt{n}$ 정도라는 것의 다른 쪽 면입니다. 합이 기댓값에서 $\sqrt{n}$보다 훨씬 멀리 갈 확률은 작지만, 훨씬 가까이에 머물 확률도 작습니다. 확률이 $\sqrt{n}$ 정도의 폭에 걸쳐 퍼지므로 값 하나나 좁은 구간에 남는 몫은 $0$으로 갑니다. 얼마나 빨리 가는지는 이 논법으로 알 수 없습니다.

## 증명

:::idea
(1)과 (2)는 기댓값과 분산을 확인하고 중심극한정리를 쓴다. (3)은 값 하나를 짧은 구간으로 덮고 고른 수렴을 쓴다. (4)는 $b_n/(\sigma\sqrt{n})$이 언젠가 정해 둔 작은 수보다 작아지는 것을 쓴다.
:::

:::hint
(3)에서 $P_n(W_n = t) \le F_n(t) - F_n(t - \eta)$입니다. $\Phi(t) - \Phi(t - \eta)$는 $t$에 상관없이 $\eta/\sqrt{2\pi}$ 이하입니다.
:::

:::proof
$v > 0$일 때 $W_n = (S_n - n\mu)/(\sigma\sqrt{n})$이라 하고, 그 누적분포함수를 $F_n$으로 쓴다.

**1의 증명.** $\mu = (1 + 2 + 3 + 4 + 5 + 6)/6 = 7/2$이고, 둘째 적률은 $(1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6$이므로 [[variance|분산]]의 (5)의 (ii)에 의해 $v = 91/6 - 49/4 = 35/12$이다. $1/\sigma = \sqrt{12/35}$이고 $\{|S_n - 7n/2| \le c\sqrt{n}\} = \{-c/\sigma \le W_n \le c/\sigma\}$이므로, 중심극한정리의 (3)과 표준정규 누적함수의 (3)에 의해 극한은
$$
\begin{aligned}
&\Phi(c/\sigma) - \Phi(-c/\sigma) \\
&\quad = 2\,\Phi(c/\sigma) - 1
\end{aligned}
$$
이다.

**2의 증명.** [[p-series|p-급수]]의 (1), (2), (4)에 의해 $k^{-4}$의 급수는 수렴하고 합은 $1$ 이상이므로 $c$가 정해지고 $c > 0$이다. [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)와 [[linearity-of-series|급수의 선형성]]의 (2)에 의해 $\sum_{k \in \mathbb{N}} \nu(k) = 1$이고, $k^2\nu(k) = c\,k^{-2}$의 합은 유한하다. $k^3\nu(k) = c\,k^{-1}$이고 [[harmonic-series-diverges|조화급수는 발산한다]](그 항목의 (2)). 합이 유한하다면 같은 (10)의 (ii)에 의해 $c\,k^{-1}$의 급수가, 따라서 $1/c$를 곱한 조화급수가 수렴하게 되므로, 합은 $\infty$이다. $(\mathbb{N}, \nu)$ 위에서 $k$에서의 값이 $k$인 확률변수는 $(\mathbb{N}, \nu)$를 따르고, $\nu(1) > 0$, $\nu(2) > 0$인 두 결과에서 다른 값을 가지므로 분산의 (4)의 (i)에 의해 분산 $v$는 $0$이 아니다. 중심극한정리의 (1)을 쓴다.

**3의 증명.** 양의 실수 $\varepsilon$이 주어졌다고 하자. 중심극한정리의 (2)에 의해 자연수 $N$이 있어, $N$ 이상인 모든 $n$과 모든 $t$에서 $|F_n(t) - \Phi(t)| \le \varepsilon/4$이다. 그런 $n$과 실수 $s$를 잡고 $t = (s - n\mu)/(\sigma\sqrt{n})$으로 두면 [[cumulative-distribution-function|누적분포함수]]의 (2)와 표준정규 누적함수의 (4), [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (1)에 의해
$$
\begin{aligned}
&P_n(S_n = s) = P_n(W_n = t) \\
&\le P_n(t - \varepsilon < W_n \le t) \\
&= F_n(t) - F_n(t - \varepsilon) \\
&\le \Phi(t) - \Phi(t - \varepsilon) + \frac{\varepsilon}{2} \\
&\le \frac{5\varepsilon}{12} + \frac{\varepsilon}{2} < \varepsilon
\end{aligned}
$$
이다.

**4의 증명.** 양의 실수 $\varepsilon$이 주어졌다고 하자. $\sigma > 0$이므로 $b_n/(\sigma\sqrt{n})$의 수열도 $0$으로 수렴하고, 자연수 $N_1$이 있어 $N_1$ 이상인 모든 $n$에서 $b_n/(\sigma\sqrt{n}) \le \varepsilon/2$이다. 중심극한정리의 (3)에 의해 $P_n(-\varepsilon/2 \le W_n \le \varepsilon/2)$의 수열은 $\Phi(\varepsilon/2) - \Phi(-\varepsilon/2)$로 수렴하고, 이 극한은 표준정규 누적함수의 (4)에 의해 $\varepsilon/\sqrt{2\pi} < 5\varepsilon/12$ 이하이다. 따라서 자연수 $N_2$가 있어 $N_2$ 이상인 모든 $n$에서 이 확률은 $\varepsilon$보다 작다. $n$이 $N_1$과 $N_2$ 이상이면
$$
\begin{aligned}
&P_n(|S_n - n\mu| \le b_n) \\
&\quad \le P_n\Bigl(|W_n| \le \frac{\varepsilon}{2}\Bigr) < \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[주사위 105번의 눈의 합]
$n = 105$이면 기댓값은 $367.5$이고 표준편차는 $\sqrt{105 \cdot 35/12} = 17.5$입니다. 합이 $350$ 이상 $385$ 이하일 확률은 표준편차 한 배 안에 있을 확률이고, $2\Phi(1) - 1$은 약 $0.6827$입니다. 실제 확률은 약 $0.6959$입니다. 합이 정수라는 것을 살려 구간의 양 끝을 $1/2$씩 넓혀 $349.5$와 $385.5$로 계산하면 $2\Phi(18/17.5) - 1$, 약 $0.6963$이 되어 훨씬 가깝습니다. [[normal-approximation-examples|정규 근사의 계산 예]]에서 쓴 반 칸 보정을 주사위에 쓴 것입니다.
:::

:::example[공정한 부호의 합이 0 일 확률]
[[sums-of-random-signs|공정한 부호의 합]] $T_n$에서 $n$이 홀수이면 $T_n$도 홀수여서 $P_n(T_n = 0) = 0$입니다. $n = 2$이면 $1/2$, $n = 100$이면 약 $0.0796$, $n = 10000$이면 약 $0.0080$입니다. (3)은 이 확률이 $0$으로 간다는 것까지만 말하고, 홀수와 짝수에서 다르다는 것이나 짝수일 때의 크기는 알려 주지 않습니다.
:::

:::counterexample[성공 확률이 1/100 인 시행 열 번]
$T = \{0, 1\}$, $\nu(1) = 1/100$이면 $v = 99/10000$으로 $0$이 아니므로 중심극한정리를 쓸 수 있습니다. 그러나 $n = 10$일 때 $P_{10}(S_{10} = 0) = (99/100)^{10}$은 약 $0.904$입니다. 값 하나에 확률이 이만큼 몰려 있으면 어떤 연속함수도 $S_{10}$의 누적분포함수를 가깝게 따라갈 수 없습니다. 뛰는 자리 양쪽에서 차를 모두 $0.45$ 아래로 만들 수 없기 때문입니다. 정리가 말하는 "충분히 큰 $n$"은 처음 분포에 따라 다릅니다.
:::

:::counterexample[둘째 적률이 무한한 분포]
(2)에서 지수를 $4$에서 $3$으로 낮추어 $\nu(k)$를 $k^{-3}$에 비례하게 하면 $k^2\nu(k)$는 $k^{-1}$에 비례하여 합이 $\infty$입니다. 기댓값은 있지만 분산이 없어서 $\sigma$가 정해지지 않고, 중심극한정리의 가정이 깨집니다. 이 항목의 논법은 그런 합에 대해 아무것도 말하지 않습니다.
:::

## 확인 질문

:::check[주사위 n 번의 합이 7n/2 에서 √n 안에 있을 확률의 극한은 1/2 보다 큰가?]
$c = 1$이면 극한은 $2\Phi(\sqrt{12/35}) - 1$입니다. $\sqrt{12/35}$는 약 $0.586$이고 극한은 약 $0.442$여서 $1/2$보다 작습니다. 주사위 한 번의 표준편차 $\sigma$가 약 $1.71$로 $1$보다 커서 $\sqrt{n}$은 표준편차 한 배에 미치지 못합니다.
:::

:::check[(4)에서 bₙ = √n 이면 결론이 성립하는가?]
성립하지 않습니다. $b_n/\sqrt{n} = 1$이 $0$으로 가지 않고, 중심극한정리의 (3)에 의해 확률은 $2\Phi(1/\sigma) - 1$로 수렴하는데 $1/\sigma > 0$이므로 이 수는 양수입니다.
:::
