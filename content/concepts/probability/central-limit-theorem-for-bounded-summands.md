---
title: 고르게 유계인 항의 중심극한정리
title_en: The Central Limit Theorem for Uniformly Bounded Summands
aliases: [유계인 항의 중심극한정리, 유계 항의 합과 분포수렴, uniformly bounded summands]
kind: corollary
field: probability
msc: ["60F05"]
level: undergrad
summary: "삼각배열의 모든 항이 하나의 실수 A 로 눌리고 합의 표준편차가 ∞ 로 발산하면, 기댓값을 빼고 표준편차로 나눈 합은 Φ 로 분포수렴한다. 항의 분포는 서로 달라도 된다. 표준편차가 ∞ 로 발산한다는 가정을 빼면 거짓이다. 성공 확률이 시행마다 다른 베르누이 시행의 성공 횟수에 쓸 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, limit-of-sequence, sequence-diverges-to-infinity, finite-sum-of-reals, linearity-and-order-of-finite-sums, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, binomial-distribution, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, truncated-second-moment, lindeberg-condition, lindeberg-central-limit-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1 Expected Value of Discrete Random Variables, 소절 Records 의 Example 6.11 (p.234–235); 6.2 Variance of Discrete Random Variables, 연습문제 24 (p.267); 9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.5 (p.345)"
    checked: original
    note: "출처는 서로 독립인 이산 확률변수의 열 X₁, X₂, … 하나에 대하여, 모든 n 에서 |X_n| ≤ A 이고 s_n → ∞ 이면 a < b 일 때 표준화한 합이 a 와 b 사이에 있을 확률이 수렴한다고 진술하고 증명은 적지 않는다. 이 항목은 n 마다 항을 새로 두는 삼각배열로 진술하고, 구간의 확률은 (2)에 적는다. 출처는 이런 열을 'uniformly bounded' 라 부르고, s_n → ∞ 가 필요하다는 것은 연습문제 15 에 맡긴다. 6.2절 연습문제 24 는 j번째 문제를 맞힐 확률이 p_j 인 독립 시행의 성공 횟수를 다루며, (3)과 같은 대상이다. Example 6.11 은 j번째 해가 적설량의 기록일 확률이 1/j 임을 보이고 기록의 수의 기댓값을 1 + 1/2 + ⋯ + 1/n 로 구한다. 예시 '성공 확률이 1/j 인 시행'의 기댓값과 같은 합이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2 Central Limit Theorem for Discrete Independent Trials, 연습문제 15 (p.356)"
    checked: original
    note: "합의 분산이 ∞ 로 가지 않고 합이 점근적으로 정규분포를 따르지 않는, 고르게 유계인 열을 찾으라는 문제이다. 반례 '첫 항만 움직이는 배열' 이 그 답의 하나와 같은 꼴이다."
  - ref: kahle-stump-inversions-descents
    loc: "6.1. Conditions for limit theorems, Proposition 6.14 와 그 증명, Proposition 6.15 (p.22); 6.2. Proofs of Theorems 6.1 and 6.2 and Corollaries 6.5 and 6.8, 식 (6.2) 와 Theorem 6.2 의 증명 (p.22)"
    checked: original
    note: "이 항목의 (1)과 같은 진술이고, εs_n 이 유계의 상한을 넘으면 큰 값의 몫이 0 이라는 증명도 같다. 출처는 기댓값을 빼는 것을 따로 말하지 않고, 여기서는 기댓값을 뺀 항을 2A 로 누른다. 6.2절은 성공 확률이 서로 다를 수 있는 독립인 베르누이 확률변수의 합 (6.2)에 Proposition 6.14 를 쓴다. (3)과 같은 쓰임이고, 예시 '성공 확률이 1/2 과 1/3 을 번갈아 갖는 시행'과 예시 '성공 확률이 1/j 인 시행'도 그런 합이다. Proposition 6.15 는 평균을 뺀 합의 값이 간격이 고정된 격자에 있고 중심극한정리가 성립하면 분산이 ∞ 로 간다고 한다. 반례 '첫 항만 움직이는 배열'은 분산이 1 에 머물러 결론이 깨지는 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
삼각배열, 삼각배열을 표준화한 것, 린데베르그 조건은 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이며, 수열이 $\infty$로 발산한다는 것은 [[sequence-diverges-to-infinity]]의 것이다.

$(Y_{n,k})$를 삼각배열, $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$이라 하고 $s_n = \sqrt{\operatorname{Var}_n(S_n)}$으로 두자. 실수 $A$가 있어 모든 $n$과 $1 \le k \le r_n$인 모든 $k$에서
$$
P_n(|Y_{n,k}| \le A) = 1
$$
이고, $(s_n)$이 $\infty$로 발산한다고 하자. 그러면 어떤 자연수 $K$ 이상인 모든 $n$에서 $s_n > 0$이고, 그런 $n$에서만 정해진 것으로 보아 다음이 성립한다.

1. (분포수렴) $(Y_{n,k})$는 린데베르그 조건을 만족하고, $(S_n - \mathbb{E}_n(S_n))/s_n$은 $\Phi$로 분포수렴한다.
2. (구간의 확률) $a < b$인 실수 $a$, $b$에 대하여
   $$
   P_n\Bigl(a < \frac{S_n - \mathbb{E}_n(S_n)}{s_n} < b\Bigr)
   $$
   는 $n$이 커질 때 $\Phi(b) - \Phi(a)$로 수렴한다.
3. (성공 확률이 다른 시행) 자연수 $j$마다 $0 \le p_j \le 1$인 실수 $p_j$가 정해져 있고, $n$번째 항이 $\sum_{j=1}^{n} p_j(1 - p_j)$인 수열이 $\infty$로 발산한다고 하자. $n$마다 $r_n = n$이고 $Y_{n,j}$가 성공 확률이 $p_j$인 베르누이 분포를 따르면 (1)과 (2)가 성립하고
   $$
   \begin{aligned}
   \mathbb{E}_n(S_n) &= \sum_{j=1}^{n} p_j, \\
   s_n^2 &= \sum_{j=1}^{n} p_j(1 - p_j)
   \end{aligned}
   $$
   이다.
:::

:::english
Triangular arrays, standardization and the Lindeberg condition are those of the entry on the Lindeberg condition; convergence in distribution to $\Phi$ and divergence of a sequence to $\infty$ are those of the corresponding entries.

Let $(Y_{n,k})$ be a triangular array, $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$, and $s_n = \sqrt{\operatorname{Var}_n(S_n)}$. Suppose there is a real number $A$ such that for all $n$ and all $k$ with $1 \le k \le r_n$
$$
P_n(|Y_{n,k}| \le A) = 1,
$$
and suppose $(s_n)$ diverges to $\infty$. Then $s_n > 0$ for all $n$ at least some natural number $K$, and, with everything regarded as given only for such $n$, the following hold.

1. (Convergence in distribution) $(Y_{n,k})$ satisfies the Lindeberg condition, and $(S_n - \mathbb{E}_n(S_n))/s_n$ converges in distribution to $\Phi$.
2. (Probability of an interval) For real numbers $a < b$,
   $$
   P_n\Bigl(a < \frac{S_n - \mathbb{E}_n(S_n)}{s_n} < b\Bigr)
   $$
   converges to $\Phi(b) - \Phi(a)$ as $n$ grows.
3. (Trials with different success probabilities) For each natural number $j$ let a real number $p_j$ with $0 \le p_j \le 1$ be given, and suppose the sequence with $n$th term $\sum_{j=1}^{n} p_j(1 - p_j)$ diverges to $\infty$. If $r_n = n$ and $Y_{n,j}$ follows the Bernoulli distribution with success probability $p_j$, then (1) and (2) hold and
   $$
   \begin{aligned}
   \mathbb{E}_n(S_n) &= \sum_{j=1}^{n} p_j, \\
   s_n^2 &= \sum_{j=1}^{n} p_j(1 - p_j).
   \end{aligned}
   $$
:::

## 직관

보폭이 $A$를 넘지 않는 사람들이 차례로 한 걸음씩 걷습니다. 사람마다 걷는 버릇은 다릅니다. 전체가 흩어지는 폭 $s_n$이 한없이 커지면, 그 폭을 $1$로 줄여 본 그림에서 한 걸음은 점점 작아집니다. $A/s_n$이 $0$으로 가기 때문입니다. 어느 자리 $\varepsilon$에서 자르든 언젠가는 모든 걸음이 $\varepsilon$보다 짧아지고, 그때부터 큰 값의 몫은 $0$입니다.

흩어지는 폭이 커지지 않으면 이 말이 통하지 않습니다. 처음 몇 걸음만 우연에 맡기고 그 뒤로는 멈춰 선다면, 아무리 오래 기다려도 위치의 분포는 처음 몇 걸음의 분포 그대로입니다.

## 증명

:::idea
기댓값을 뺀 항의 크기는 확률 $1$로 $2A$ 이하이다. $\varepsilon s_n$이 $2A$를 넘으면 린데베르그 조건의 합이 $0$이다.
:::

:::hint
기댓값의 크기도 $A$ 이하입니다. $|Y - \mathbb{E}(Y)| \le |Y| + |\mathbb{E}(Y)|$입니다.
:::

:::proof
$(s_n)$이 $\infty$로 발산하므로 자연수 $K$가 있어 $K$ 이상인 모든 $n$에서 $s_n > 0$이다. 아래에서 $n$은 $K$ 이상이다. [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}_n(Y_{n,k})$이다.

**1의 증명.** $\mu_{n,k} = \mathbb{E}_n(Y_{n,k})$로 두자. $m_n(\omega) > 0$인 모든 $\omega$에서 $|Y_{n,k}(\omega)| \le A$이므로, 특히 $A \ge 0$이고, [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (iv)와 (iii)에 의해 $|\mu_{n,k}| \le \mathbb{E}_n(|Y_{n,k}|) \le A$이다. 따라서 그런 $\omega$에서 $|Y_{n,k}(\omega) - \mu_{n,k}| \le 2A$이고, $P_n(|Y_{n,k} - \mu_{n,k}| \le 2A) = 1$이다.

양의 실수 $\varepsilon$을 고정한다. $(s_n)$이 $\infty$로 발산하므로 $K$ 이상인 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 $2A \le \varepsilon s_n$이다. [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (6)을 확률변수 $Y_{n,k} - \mu_{n,k}$, $g(x) = x^2$, $M = 2A$, $c = \varepsilon s_n$에 쓰면, $E = \{|Y_{n,k} - \mu_{n,k}| > \varepsilon s_n\}$으로 두어
$$
\mathbb{E}_n\bigl((Y_{n,k} - \mu_{n,k})^2\,\chi_E\bigr) = 0
$$
이다. 삼각배열과 린데베르그 조건의 (3)의 식에 의해, $(Y_{n,k})$를 표준화한 삼각배열의 $L_n(\varepsilon)$은 $N$ 이상인 모든 $n$에서 $0$이다. $\varepsilon$은 아무 양의 실수였으므로 린데베르그 조건을 만족한다. [[lindeberg-central-limit-theorem|린데베르그의 중심극한정리]]의 (3)을 쓴다.

**2의 증명.** 연속인 누적분포함수로의 분포수렴의 (3)의 (ii)이다.

**3의 증명.** 베르누이 분포를 따르는 확률변수는 확률 $1$로 $0$이나 $1$이므로 $A = 1$로 둘 수 있다. [[variance|분산]]의 (5)의 (ii)에 의해 $Y_{n,j}$의 기댓값은 $p_j$이고 분산은 $p_j - p_j^2 = p_j(1 - p_j)$이다. 기댓값의 선형성의 (5)의 (ii)와 합의 분산의 (3)에 의해 두 식이 성립한다. $(s_n^2)$이 $\infty$로 발산하면 $(s_n)$도 그렇다: 양의 실수 $R$에 대하여 $s_n^2 > R^2$이면 $s_n > R$이다. (1)과 (2)를 쓴다.
:::

## 예시와 반례

:::example[성공 확률이 1/2 과 1/3 을 번갈아 갖는 시행]
$j$가 짝수이면 $p_j = 1/2$, 홀수이면 $p_j = 1/3$이라 합시다. $p_j(1 - p_j)$는 $1/4$이나 $2/9$이므로 $s_n^2 \ge 2n/9$이고 $\infty$로 발산합니다. $n = 2m$이면 $\mathbb{E}_n(S_n) = 5m/6$이고 $s_n^2 = 17m/36$입니다. $S_n$은 이항분포를 따르지 않지만, $(S_n - 5m/6)/s_n$의 누적분포함수는 이항분포의 경우와 같은 $\Phi$로 갑니다.
:::

:::example[성공 확률이 1/j 인 시행]
$p_j = 1/j$이면 $s_n^2 = \sum_{j=1}^{n} \frac1j - \sum_{j=1}^{n} \frac{1}{j^2}$입니다. 첫 합은 $\infty$로 발산하고 둘째 합은 수렴하므로 $s_n^2$은 $\infty$로 발산하고 (3)을 쓸 수 있습니다. 다만 아주 느립니다. $n = 1000$이면 $\mathbb{E}_n(S_n)$은 약 $7.49$, $s_n^2$은 약 $5.84$입니다.
:::

:::counterexample[첫 항만 움직이는 배열]
$r_n = n$이고 $Y_{n,1}$은 공정한 부호, $2 \le k \le n$이면 $Y_{n,k} = 0$이라 합시다. $A = 1$로 눌리지만 모든 $n$에서 $s_n = 1$입니다. $S_n/s_n$은 언제나 공정한 부호여서 $P_n(S_n/s_n \le 1/2) = 1/2$이고, $\Phi(1/2) \ne 1/2$이므로 $\Phi$로 분포수렴하지 않습니다.
:::

:::counterexample[상한이 n 에 따라 커지는 배열]
$n$이 자연수일 때 $r_n = 1$이고 $Y_{n,1}$이 공정한 부호의 $n$배라 합시다. $s_n = n$은 $\infty$로 발산하지만 모든 $n$에 통하는 $A$가 없습니다. $S_n/s_n$은 역시 공정한 부호입니다. 하나의 $A$가 모든 $n$에 통한다는 것이 필요합니다.
:::

## 확인 질문

:::check[모든 항의 분산이 양의 실수 c 이상이면 항의 개수에 관한 어떤 조건으로 충분한가?]
$s_n^2 \ge cr_n$이므로 $(r_n)$이 $\infty$로 발산하면 $(s_n)$도 $\infty$로 발산합니다. 그러면 고르게 유계라는 가정과 함께 (1)을 쓸 수 있습니다.
:::

:::check[2A 대신 A 로 눌러도 되는가?]
기댓값이 $0$이면 됩니다. 일반으로는 안 됩니다. $Y$가 확률 $9/10$로 $1$, 확률 $1/10$로 $-1$이면 $A = 1$이고 기댓값은 $4/5$이어서 $|Y - 4/5|$는 $9/5$까지 커집니다. 증명에서는 상수가 무엇이든 $\varepsilon s_n$이 언젠가 그것을 넘으므로 $2A$로 충분합니다.
:::
