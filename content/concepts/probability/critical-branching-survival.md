---
title: 임계 분기과정의 생존 확률
title_en: Survival Probability of a Critical Branching Process
aliases: [콜모고로프의 생존 확률 어림, 임계 분기과정, 생존 확률의 점근, Kolmogorov's estimate for critical branching processes, critical Galton–Watson process, survival probability]
kind: theorem
field: probability
msc: ["60J80"]
level: undergrad
summary: "자손 수의 평균이 1 이고 분산이 양수이며 유한하면, 분기과정이 n세대까지 살아 있을 확률에 n 을 곱한 것은 2 를 분산으로 나눈 수로 수렴한다. 살아 있다는 조건 아래의 평균 크기는 세대의 수에 비례해 커진다. 멸종은 거의 확실하지만 멸종까지 걸리는 세대 수의 평균은 무한하다."
requires: [galton-watson-process, generating-function-of-a-generation, mean-and-variance-of-a-generation, extinction-probability, extinction-criterion, sum-of-nonnegative-terms-over-a-set, conditional-expectation, geometric-series, harmonic-series-diverges, limit-of-sequence, limit-of-sum-and-product, continuity-of-sum-and-product, finite-sum-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, Exercise 8 (p.393)"
    checked: original
    note: "자손의 수가 j 일 확률이 1/2^{j+1} 인 경우에 n번째 세대의 분포, 정확히 n번째에 멸종할 확률 1/n(n+1), 멸종까지의 평균이 무한함을 묻는 문제이다. 예시 '등비수열로 줄어드는 자손 분포'가 이 경우이고, 정확히 n번째에 멸종할 확률도 이 예시의 끝에 있다. 출처의 문제는 이 분포 하나를 다루고, 이 항목은 분산이 유한한 임계의 자손 분포를 다룬다."
  - ref: abraham-delmas-galton-watson-trees
    loc: "2.2.1절 끝의 임계의 정의 (p.6), 2.2.2절 Corollary 2.5 (p.7)"
    checked: original
    note: "평균이 1 인 자손 분포를 critical 이라 부르고, p(1) < 1 이면 거의 확실히 멸종한다고 적는다. 이 항목이 쓰는 이름과 출발점이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$와 갈톤–왓슨 분기과정 $(Z_n)$, 확률 $P_i$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 자손 수의 평균 $m_\rho$와 분산 $\sigma_\rho^2$은 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 것이다. 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. $m_\rho = 1$인 분기과정을 **임계 분기과정**(critical branching process)이라 한다. $P_1(Z_n > 0)$을 $n$세대까지의 **생존 확률**이라 한다.

$P_1(Z_n > 0) > 0$일 때, 이산 확률공간 $(\mathbb{Z}_{\ge 0}, \mu_n)$($\mu_n(k) = P_1(Z_n = k)$) 위의 확률변수 $X(k) = k$의, 사건 $\{X > 0\}$이 주어졌을 때의 [[conditional-expectation|조건부 기댓값]]을 $\mathbb{E}_1(Z_n \mid Z_n > 0)$으로 쓴다.

$m_\rho = 1$이고 $0 < \sigma_\rho^2 < \infty$라 하자. 다음이 성립한다.

1. (생존 확률) 모든 $n \ge 0$에서 $0 < P_1(Z_n > 0) \le 1$이고
   $$
   \lim_{n \to \infty} n\,P_1(Z_n > 0) = \frac{2}{\sigma_\rho^2}
   $$
   이다.
2. ($i$명에서 시작할 때) 자연수 $i$에 대하여 $\lim_{n \to \infty} n\,P_i(Z_n > 0) = \dfrac{2i}{\sigma_\rho^2}$이다.
3. (살아남은 집안의 평균 크기) 모든 $n \ge 0$에서 $\mathbb{E}_1(Z_n \mid Z_n > 0) = \dfrac{1}{P_1(Z_n > 0)}$이고
   $$
   \lim_{n \to \infty} \frac{1}{n}\,\mathbb{E}_1(Z_n \mid Z_n > 0) = \frac{\sigma_\rho^2}{2}
   $$
   이다.
4. (멸종까지의 평균) 거의 확실히 멸종하지만 $\sum_{n \ge 0} P_1(Z_n > 0) = \infty$이다.
:::

:::english
The offspring distribution $\rho$, the Galton–Watson branching process $(Z_n)$ and the probabilities $P_i$ are as in the entry on the Galton–Watson branching process, and the mean $m_\rho$ and variance $\sigma_\rho^2$ of the number of offspring are as in the entry on the mean and variance of a generation size. Convergence of sequences is as in the entry on limits of sequences. A branching process with $m_\rho = 1$ is called a **critical branching process**. $P_1(Z_n > 0)$ is called the **survival probability** up to generation $n$.

When $P_1(Z_n > 0) > 0$, we write $\mathbb{E}_1(Z_n \mid Z_n > 0)$ for the conditional expectation, given the event $\{X > 0\}$, of the random variable $X(k) = k$ on the discrete probability space $(\mathbb{Z}_{\ge 0}, \mu_n)$ with $\mu_n(k) = P_1(Z_n = k)$.

Let $m_\rho = 1$ and $0 < \sigma_\rho^2 < \infty$. The following hold.

1. (Survival probability) For all $n \ge 0$ we have $0 < P_1(Z_n > 0) \le 1$, and
   $$
   \lim_{n \to \infty} n\,P_1(Z_n > 0) = \frac{2}{\sigma_\rho^2}.
   $$
2. (Starting from $i$ individuals) For a natural number $i$, $\lim_{n \to \infty} n\,P_i(Z_n > 0) = \dfrac{2i}{\sigma_\rho^2}$.
3. (Mean size of a surviving family) For all $n \ge 0$, $\mathbb{E}_1(Z_n \mid Z_n > 0) = \dfrac{1}{P_1(Z_n > 0)}$, and
   $$
   \lim_{n \to \infty} \frac{1}{n}\,\mathbb{E}_1(Z_n \mid Z_n > 0) = \frac{\sigma_\rho^2}{2}.
   $$
4. (Mean time to extinction) The process almost surely becomes extinct, but $\sum_{n \ge 0} P_1(Z_n > 0) = \infty$.
:::

## 직관

평균이 $1$이면 멸종은 거의 확실합니다. 그러면 얼마나 빨리 끊길까요? 평균이 $1$보다 작을 때에는 살아 있을 확률이 등비수열 $m_\rho^n$ 이하입니다. 임계일 때에는 훨씬 천천히, $\tfrac{1}{n}$에 비례해 줄어듭니다.

모든 세대의 평균이 $1$인데 살아 있을 확률이 $\tfrac{2}{\sigma_\rho^2 n}$쯤이면, 살아 있는 집안의 평균 크기는 $\tfrac{\sigma_\rho^2 n}{2}$쯤이어야 셈이 맞습니다. 이것이 (3)입니다. 드물게 살아남은 집안은 세대의 수에 비례할 만큼 큽니다.

계수가 나오는 까닭은 $1$ 가까이에서 $f$의 모양입니다. $u = 1 - s$가 작으면 $1 - f(s)$는 대략 $u - \tfrac{\sigma_\rho^2}{2}u^2$이고, 살아 있을 확률 $u_n$은 $u_{n+1} \approx u_n - \tfrac{\sigma_\rho^2}{2}u_n^2$을 따릅니다. 역수를 잡으면 $\tfrac{1}{u_{n+1}} \approx \tfrac{1}{u_n} + \tfrac{\sigma_\rho^2}{2}$이므로 역수가 세대마다 거의 일정하게 늘어납니다. 증명은 이 어림을 정확한 등식으로 바꾼 것입니다.

## 증명

:::idea
$\frac{1}{1 - f(s)} - \frac{1}{1 - s}$를 정확히 셈하고 $s$가 $1$로 갈 때의 극한이 $\tfrac{1}{2}\sigma_\rho^2$임을 보인다. $s = f_n(0)$을 넣어 더하면 $\tfrac{1}{n}$배의 극한이 나온다.
:::

:::hint
$1 - f(s) = (1 - s)\,g(s)$, $1 - g(s) = (1 - s)\,h(s)$로 두 번 나눈다.
:::

:::hint
수열 $(a_n)$이 $a$로 수렴하면 처음 $n$개의 평균도 $a$로 수렴한다.
:::

:::proof
$\sigma^2 = \sigma_\rho^2$으로 줄여 쓴다. $f$, $f_n$은 [[generating-function-of-a-generation|세대의 크기의 생성함수]](아래에서 "생성함수")의 것이고, 합의 규칙은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3), (4)이다. $\rho(1) < 1$이고 $\rho(0) < 1$이다. 둘 가운데 하나가 $1$이면 $\sigma^2 = 0$이기 때문이다.

**두 번 나누기.** $s \in [0, 1)$에서
$$
\begin{aligned}
g(s) &= \sum_{k \ge 1} \rho(k) \sum_{j=0}^{k-1} s^j, \\
h(s) &= \sum_{k \ge 2} \rho(k) \sum_{j=1}^{k-1} (1 + \dots + s^{j-1})
\end{aligned}
$$
로 두자. $1 - s^k = (1 - s)\sum_{j=0}^{k-1} s^j$이므로([[geometric-series|등비급수]]의 (1)) $1 - f(s) = (1 - s)\,g(s)$이다. $\sum_{k \ge 1} k\,\rho(k) = 1$이므로
$$
\begin{aligned}
1 - g(s) &= \sum_{k \ge 1} \rho(k) \sum_{j=0}^{k-1} (1 - s^j) \\
&= (1 - s)\,h(s)
\end{aligned}
$$
이다. $h(s)$에서 $1 + \dots + s^{j-1} \le j$이고 $\sum_{j=1}^{k-1} j = \tfrac{k(k-1)}{2}$이므로
$$
\begin{aligned}
0 \le h(s) &\le \sum_{k \ge 2} \frac{k(k-1)}{2}\,\rho(k) \\
&= \frac{(\sigma^2 + 1) - 1}{2} = \frac{\sigma^2}{2}
\end{aligned}
$$
이다. $\sum_k k^2 \rho(k) = \sigma^2 + 1$이고 $\sum_k k\,\rho(k) = 1$이기 때문이다. $\varepsilon > 0$이면 $\sum_{k=2}^{K} \tfrac{k(k-1)}{2}\rho(k) > \tfrac{\sigma^2}{2} - \varepsilon$인 $K$가 있고, $k \le K$인 항만 모은 $s$의 다항식은 $1$에서 연속이므로([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]) $1$에 충분히 가까운 $s < 1$에서 $h(s) > \tfrac{\sigma^2}{2} - \varepsilon$이다. 따라서 $s$가 왼쪽에서 $1$로 갈 때 $h(s)$는 $\tfrac{\sigma^2}{2}$으로, $g(s) = 1 - (1 - s)\,h(s)$는 $1$로 간다.

$\rho(0) < 1$이므로 생성함수의 (3)에 의해 $s < 1$이면 $f(s) < 1$이고 $g(s) > 0$이다. 그래서
$$
\begin{aligned}
\frac{1}{1 - f(s)} - \frac{1}{1 - s} &= \frac{1 - g(s)}{(1 - s)\,g(s)} \\
&= \frac{h(s)}{g(s)}
\end{aligned}
$$
이다.

**(1)** $s_n = f_n(0)$, $u_n = 1 - s_n$으로 두면 생성함수의 (4)에 의해 $u_n = P_1(Z_n > 0)$이다. $s_0 = 0 < 1$이고 $s_n < 1$이면 $s_{n+1} = f(s_n) < 1$이므로 모든 $n$에서 $0 < u_n \le 1$이다. [[extinction-criterion|멸종의 판정]]의 (1)과 [[extinction-probability|멸종 확률]]의 (1)에 의해 $s_n$은 $1$로 수렴한다. $a_n = h(s_n)/g(s_n)$으로 두면 $(a_n)$은 $\tfrac{\sigma^2}{2}$으로 수렴하고([[limit-of-sum-and-product|극한의 사칙연산]]), 위의 등식에 $s = s_n$을 넣어 더하면 $u_0 = 1$에서
$$
\frac{1}{u_n} = 1 + \sum_{j=0}^{n-1} a_j
$$
이다.

$a = \tfrac{\sigma^2}{2}$으로 쓰고 $\varepsilon > 0$이라 하자. $j \ge N$이면 $|a_j - a| \le \varepsilon$인 $N$이 있다. $n > N$이면
$$
\begin{aligned}
&\Bigl| \frac{1}{n} \sum_{j=0}^{n-1} a_j - a \Bigr| \\
&\quad \le \frac{1}{n} \sum_{j=0}^{N-1} |a_j - a| + \varepsilon
\end{aligned}
$$
이고 $n$이 크면 오른쪽은 $2\varepsilon$ 이하이다. 따라서 $\tfrac{1}{n u_n}$은 $a$로 수렴하고, $a > 0$이므로 $n u_n$은 $\tfrac{1}{a} = \tfrac{2}{\sigma^2}$로 수렴한다.

**(2)** 생성함수의 (4)에 의해 $P_i(Z_n > 0) = 1 - (1 - u_n)^i = u_n \sum_{j=0}^{i-1} (1 - u_n)^j$이다. $u_n$이 $0$으로 수렴하므로 합은 $i$로 수렴한다. (1)을 곱한다.

**(3)** 조건부 기댓값의 (1)의 (i)에 의해 $u_n\,\mathbb{E}_1(Z_n \mid Z_n > 0)$은 $X \chi_{\{X > 0\}} = X$의 기댓값, 곧 $\mathbb{E}_1(Z_n)$이고 [[mean-and-variance-of-a-generation|세대의 크기의 평균과 분산]]의 (2)에 의해 $1$이다. $\tfrac{1}{n u_n}$의 극한은 (1)의 증명에서 구했다.

**(4)** 멸종의 판정의 (1)에 의해 멸종은 거의 확실하다. (1)에 의해 어떤 자연수 $N$이 있어 $n \ge N$이면 $u_n \ge \tfrac{1}{\sigma^2 n}$이다. [[harmonic-series-diverges|조화급수의 발산]]에 의해 $\sum_{n \ge N} \tfrac{1}{n} = \infty$이므로 $\sum_{n \ge 0} u_n = \infty$이다.
:::

(4)의 합이 왜 멸종까지 걸리는 세대 수의 평균인지 봅시다. 처음 비는 세대의 번호를 $\tau$라 하면 $\tau > n$인 것은 거의 확실히 $Z_n > 0$인 것과 같습니다. 값이 $0$ 이상인 정수일 때 평균은 $\tau > n$일 확률을 모든 $n$에 걸쳐 더한 것이므로, (4)는 "거의 확실히 끊기지만 끊길 때까지의 평균은 무한하다"는 말입니다.

## 예시와 반례

:::example[등비수열로 줄어드는 자손 분포]
$\rho(k) = 2^{-k-1}$이면 $m_\rho = 1$이고 $\sum_k k^2 \rho(k) = 3$이므로 $\sigma_\rho^2 = 2$입니다. [[generating-function-of-a-generation|세대의 크기의 생성함수]]의 예시 '등비수열로 줄어드는 자손 분포'에서 $P_1(Z_n > 0) = \tfrac{1}{n+1}$이고, $n$을 곱하면 $1 = \tfrac{2}{\sigma_\rho^2}$로 갑니다. 살아 있는 집안의 평균 크기는 정확히 $n + 1$입니다. 정확히 $n$세대에 멸종할 확률은 $\tfrac{1}{n} - \tfrac{1}{n+1} = \tfrac{1}{n(n+1)}$입니다.
:::

:::example[없거나 둘인 자손]
$\rho(0) = \rho(2) = \tfrac{1}{2}$이면 $\sigma_\rho^2 = 1$이므로 $n\,P_1(Z_n > 0)$은 $2$로 갑니다. 생존 확률 $u_n$은 $u_0 = 1$, $u_{n+1} = u_n - \tfrac{1}{2}u_n^2$을 정확히 만족하고 $u_1 = \tfrac{1}{2}$, $u_2 = \tfrac{3}{8}$, $u_3 = \tfrac{39}{128}$입니다. 곱은 $n = 3$에서 약 $0.91$이고 $n = 1000$에서 약 $1.98$입니다.
:::

:::counterexample[분산이 0 일 때]
$\rho(1) = 1$이면 $m_\rho = 1$이지만 $\sigma_\rho^2 = 0$이고, 모든 $n$에서 $P_1(Z_n > 0) = 1$입니다. $n\,P_1(Z_n > 0) = n$은 한없이 커지므로 가정 $\sigma_\rho^2 > 0$을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\sigma_\rho^2$이 클수록 임계 분기과정은 오래 살아남는가?]
세대가 충분히 지나면 생존 확률은 오히려 작습니다. 큰 $n$에서 $P_1(Z_n > 0)$은 $\tfrac{2}{\sigma_\rho^2 n}$에 가까우므로 분산에 거의 반비례합니다. 대신 살아남은 집안의 평균 크기는 $\tfrac{\sigma_\rho^2 n}{2}$에 가까우므로 더 큽니다. 둘의 곱이 모든 세대에서 평균 $1$이 되어야 하기 때문입니다.
:::

:::check[$\rho(0) = \rho(2) = \tfrac{1}{2}$일 때 백 명에서 시작해 $1000$세대까지 살아 있을 확률은 대략 얼마인가?]
한 집안의 생존 확률은 약 $\tfrac{2}{1000}$이고 백 집안이 모두 끊길 확률은 약 $(1 - \tfrac{2}{1000})^{100} \approx 0.82$이므로 약 $0.18$입니다. (2)의 어림 $\tfrac{2i}{\sigma_\rho^2 n} = 0.2$는 $n$이 $i$보다 훨씬 클 때 더 정확합니다.
:::
