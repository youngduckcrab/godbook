---
title: 에르고딕 연쇄의 큰 수의 법칙
title_en: Law of Large Numbers for Ergodic Chains
aliases: [마르코프 연쇄의 큰 수의 법칙, 머문 횟수의 비율, law of large numbers for Markov chains, law of large numbers for ergodic Markov chains]
kind: theorem
field: probability
msc: ["60J10", "60F05"]
level: undergrad
summary: 에르고딕 연쇄가 시각 0, …, n − 1 가운데 상태 j 에 머문 횟수 S 에 대해, 근본 행렬 Z 의 성분의 절댓값의 상계 K 로 |𝔼(S) − nwⱼ| ≤ 2K, 𝔼((S − nwⱼ)²) ≤ 12Kn 을 증명하고, 마르코프 부등식으로 P(|S/n − wⱼ| ≥ ε) ≤ 12K/(nε²) 을 얻는다. 그래서 처음 분포와 확률공간이 n 마다 달라도 머문 시각의 비율은 확률로 wⱼ 에 가까워진다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, finite-set, sum-over-a-finite-set, sequence, limit-of-sequence, basic-limits, limit-of-sum-and-product, squeeze-lemma, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, expectation-by-indicators, markov-inequality-for-random-variables, weak-law-of-large-numbers, stochastic-matrix, matrix-product, power-of-linear-map, path-space-of-a-transition-matrix, markov-chain, n-step-transition-probabilities, no-chain-for-all-times, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, ergodic-fundamental-matrix, cesaro-limit-of-powers]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction, 연습문제 16 (p.415); 11.3절 Ergodic Markov Chains, Example 11.16 (p.433), 소절 Equilibrium (p.438), Theorem 11.11 뒤 문단과 Theorem 11.12 (p.438–439), 소절 Simulation 의 Example 11.21 (p.439–440), 연습문제 8 (p.443); 11.5절 Mean First Passage Time for Ergodic Chains, 소절 The Central Limit Theorem for Markov Chains (p.463–464), 소절 Historical Remarks (p.464), 연습문제 23 (p.469–470)
    checked: original
    note: "출처의 Theorem 11.12(p.439, 'Law of Large Numbers for Ergodic Markov Chains')는 'Let Hⱼ⁽ⁿ⁾ be the proportion of times in n steps that an ergodic chain is in state sⱼ. Then for any ε > 0, P(|Hⱼ⁽ⁿ⁾ − wⱼ| > ε) → 0, independent of the starting state sᵢ' 라고 진술하고 증명은 없다. 이 항목의 (3), (4)는 이 진술을 '>' 대신 '≥' 로 하고, 처음 분포가 아무 확률벡터이며 n 마다 달라도 되는 꼴로 진술한 것이다. 출처는 'in n steps' 가 몇 개의 시각인지 이 정리에서 밝히지 않고, Theorem 11.11 뒤 문단(p.438–439)은 'the first n steps' 의 평균을 '(X⁽⁰⁾ + X⁽¹⁾ + ⋯ + X⁽ⁿ⁾)/(n + 1)', 곧 n + 1 개 시각으로 쓴다. 이 항목은 시각 0, …, n − 1 의 n 개 시각을 센다. 출처는 연쇄가 놓인 확률공간을 정하지 않는다. 이 강의는 무한 경로 공간을 두지 않으므로 이 항목은 n 마다 따로 주어진 이산 확률공간 위의 마르코프 연쇄로 진술하고, 경로 공간이 그 예다((4)). (1)의 '기댓값을 n 으로 나눈 것이 wⱼ 로 간다' 는 11.5절 연습문제 23(p.469–470)이 'regardless of the starting state, the expected value of Sⱼ⁽ⁿ⁾, divided by n, tends to wⱼ' 를 보이게 하는 것과 같고, 11.5절 소절 The Central Limit Theorem for Markov Chains(p.463–464)도 Sⱼ⁽ⁿ⁾ 의 기댓값이 nwⱼ 와 점근적으로 같다는 것을 이 연습문제로 돌린다. 같은 소절은 Sⱼ⁽ⁿ⁾ 을 'the number of times that the chain is in state sⱼ in the first n steps' 로 정의하고, Theorem 11.17(p.464)에서 근본 행렬의 성분으로 쓴 점근 분산 'σⱼ² = 2wⱼzⱼⱼ − wⱼ − wⱼ²' 로 중심극한정리를 증명 없이 진술한다. 이 항목의 (2)의 어림 12Kn 은 근본 행렬의 성분의 상계로 쓴 것이고 그 점근 분산과 같은 값은 아니다. 소절 Historical Remarks(p.464)는 마르코프가 1906년의 첫 논문에서 전이확률이 모두 양수인 연쇄에 대해 'the average of the outcomes converges to the expected value of the limiting distribution (the fixed vector)' 를 증명했다고 적는다. 소절 Simulation 의 Example 11.21(p.439–440)은 오즈의 날씨를 흉내 내어 각 상태에 머문 비율을 (.4, .2, .4) 와 비교하며 Theorem 11.12 를 보인다. 11.1절 연습문제 16(p.415)도 n 단계에서 각 상태에 머문 비율을 세어 처음 상태가 그 비율에 영향을 주는지 묻는다. 예시 '맞바꾸는 두 상태 연쇄에서 머문 횟수' 의 행렬은 Example 11.16(p.433)의 행렬이다. 반례 '양 끝에 머무는 세 상태에서 머문 횟수의 비율' 의 행렬은 11.3절 연습문제 8(p.443)의 행렬(2행 (1/4, 1/2, 1/4))과 같은 꼴이다. 확인 질문 '처음 분포를 w 로 하면 머문 횟수의 기댓값은 정확히 얼마인가?' 는 소절 Equilibrium(p.438)이 w 에서 출발하면 모든 단계의 분포가 wPⁿ = w 라 하여 그 과정을 'stationary' 라 부르는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 에렌페스트·되돌아오는 걸음·미로의 고정 벡터와 |D_n| ≤ 2K 를 다시 계산). 짝홀과 r = 1 경계에서 거짓이던 문장 2건과 표기 1건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건과 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수와 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 기댓값과 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이다. 마르코프 연쇄, 처음 분포, 확률 $P_m$, 쉼표로 늘어놓은 조건의 기호는 [[markov-chain|마르코프 연쇄]]의 것이고, 경로 공간 $(\Omega_n, m_{u,n})$은 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 것이다. 확률벡터와 줄여 쓴 성분 $(uP)_j$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이며, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. 아래에서 $r$은 자연수, $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬, $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 $w$이고, $Z$는 [[ergodic-fundamental-matrix|에르고딕 연쇄의 근본 행렬]]의 것, $K$는 모든 $k$, $l$에서 $|z_{k,l}| \le K$인 실수이며([[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]의 (3)에 의해 그런 $K$가 있다), $j$는 상태이다. 정수 $n$에 대하여 $\{0, \dots, n - 1\}$은 정수 $a$ 가운데 $0 \le a \le n - 1$인 것 전체의 집합이다.

**머문 횟수.** $n$이 자연수이고, $(\Omega, m)$이 이산 확률공간, $X_0, \dots, X_{n-1}$이 그 위의 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄라 하자. $\mathbb{E}_m$은 $(\Omega, m)$ 위의 기댓값이다. $\xi \in \Omega$에서의 값이 $\{a \in \{0, \dots, n - 1\} : X_a(\xi) = j\}$의 원소의 개수인 함수를 $S_j$로 쓰고, 시각 $0, \dots, n - 1$ 가운데 **$j$에 머문 횟수**라 한다. 양의 실수 $\varepsilon$에 대하여 $\{\xi \in \Omega : |S_j(\xi)/n - w_j| \ge \varepsilon\}$의 확률을 $P_m(|S_j/n - w_j| \ge \varepsilon)$으로 쓴다. $\xi$에서의 값이 $(S_j(\xi) - n w_j)^2$인 확률변수를 $(S_j - n w_j)^2$으로 쓴다.

1. (머문 횟수의 기댓값) $S_j$는 $0$ 이상인 확률변수이고 기댓값이 있으며
   $$
   \mathbb{E}_m(S_j) = \sum_{a \in \{0, \dots, n-1\}} (uP^a)_j
   $$
   이고, $|\mathbb{E}_m(S_j) - n w_j| \le 2K$이다.
2. (제곱의 어림) $(S_j - n w_j)^2$의 기댓값이 있고
   $$
   \mathbb{E}_m\bigl( (S_j - n w_j)^2 \bigr) \le 12Kn
   $$
   이다.
3. ($n$ 하나에서의 어림) 모든 양의 실수 $\varepsilon$에서
   $$
   P_m\left( \left| \frac{S_j}{n} - w_j \right| \ge \varepsilon \right) \le \frac{12K}{n \varepsilon^2}
   $$
   이다.
4. (큰 수의 법칙) 자연수 $n$마다 이산 확률공간 $(\Omega^{(n)}, m^{(n)})$과 그 위의 처음 분포 $u^{(n)}$, 전이행렬 $P$의 마르코프 연쇄 $X_{n,0}, \dots, X_{n,n-1}$이 정해져 있다고 하자. 처음 분포 $u^{(n)}$은 $n$마다 달라도 된다. 이 연쇄의 $j$에 머문 횟수를 $S_{j,n}$으로 쓰면, 모든 양의 실수 $\varepsilon$에서 $n$번째 항이
   $$
   P_{m^{(n)}}\left( \left| \frac{S_{j,n}}{n} - w_j \right| \ge \varepsilon \right)
   $$
   인 수열은 $0$으로 수렴하고, $n$번째 항이 $\tfrac{1}{n} \mathbb{E}_{m^{(n)}}(S_{j,n})$인 수열은 $w_j$로 수렴한다. 특히 확률벡터 $u$를 하나 정하고 $(\Omega^{(n)}, m^{(n)}) = (\Omega_{n-1}, m_{u,n-1})$, $X_{n,a}(\omega) = \omega(a)$로 두면 [[markov-chain|마르코프 연쇄]]의 (3)에 의해 이 가정이 성립한다.
:::

:::english
Discrete probability spaces, events and probabilities are as in the entry on discrete probability spaces, random variables and indicator random variables $\chi_E$ are as in the entry on random variables and their distributions, and expectations and having an expectation are as in the entry on expectation. Markov chains, initial distributions, the probability $P_m$ and the notation of conditions listed with commas are as in the entry on Markov chains, and the path space $(\Omega_n, m_{u,n})$ is as in the entry on path spaces with finitely many times. Probability vectors and the abbreviated entries $(uP)_j$ are as in the entry on probability vectors and transition matrices, sums over a finite set are as in the entry on sums over a finite set, and convergence of sequences is as in the entry on limits of sequences. Below, $r$ is a natural number, $P$ is an $r \times r$ transition matrix that is an ergodic chain, $w$ is the $w$ of (1) of the entry on fixed vectors of an ergodic chain, $Z$ is as in the entry on the fundamental matrix of an ergodic chain, $K$ is a real number with $|z_{k,l}| \le K$ for all $k$, $l$ (such a $K$ exists by (3) of the entry on limits of the averages of powers), and $j$ is a state. For an integer $n$, $\{0, \dots, n - 1\}$ denotes the set of integers $a$ with $0 \le a \le n - 1$.

**Number of visits.** Let $n$ be a natural number, $(\Omega, m)$ a discrete probability space, and $X_0, \dots, X_{n-1}$ a Markov chain on it with initial distribution $u$ and transition matrix $P$. $\mathbb{E}_m$ is the expectation on $(\Omega, m)$. The function whose value at $\xi \in \Omega$ is the number of elements of $\{a \in \{0, \dots, n - 1\} : X_a(\xi) = j\}$ is written $S_j$ and called the **number of visits to $j$** among the times $0, \dots, n - 1$. For a positive real number $\varepsilon$, the probability of $\{\xi \in \Omega : |S_j(\xi)/n - w_j| \ge \varepsilon\}$ is written $P_m(|S_j/n - w_j| \ge \varepsilon)$. The random variable whose value at $\xi$ is $(S_j(\xi) - n w_j)^2$ is written $(S_j - n w_j)^2$.

1. (Expected number of visits) $S_j$ is a nonnegative random variable with an expectation,
   $$
   \mathbb{E}_m(S_j) = \sum_{a \in \{0, \dots, n-1\}} (uP^a)_j,
   $$
   and $|\mathbb{E}_m(S_j) - n w_j| \le 2K$.
2. (Bound on the square) $(S_j - n w_j)^2$ has an expectation and
   $$
   \mathbb{E}_m\bigl( (S_j - n w_j)^2 \bigr) \le 12Kn.
   $$
3. (A bound for one $n$) For every positive real number $\varepsilon$,
   $$
   P_m\left( \left| \frac{S_j}{n} - w_j \right| \ge \varepsilon \right) \le \frac{12K}{n \varepsilon^2}.
   $$
4. (Law of large numbers) Suppose that for each natural number $n$ a discrete probability space $(\Omega^{(n)}, m^{(n)})$ and a Markov chain $X_{n,0}, \dots, X_{n,n-1}$ on it with initial distribution $u^{(n)}$ and transition matrix $P$ are given; the initial distribution $u^{(n)}$ may depend on $n$. Write $S_{j,n}$ for the number of visits to $j$ of this chain. Then for every positive real number $\varepsilon$ the sequence whose $n$th term is
   $$
   P_{m^{(n)}}\left( \left| \frac{S_{j,n}}{n} - w_j \right| \ge \varepsilon \right)
   $$
   converges to $0$, and the sequence whose $n$th term is $\tfrac{1}{n} \mathbb{E}_{m^{(n)}}(S_{j,n})$ converges to $w_j$. In particular, if a probability vector $u$ is fixed and $(\Omega^{(n)}, m^{(n)}) = (\Omega_{n-1}, m_{u,n-1})$, $X_{n,a}(\omega) = \omega(a)$, then the hypothesis holds by (3) of the entry on Markov chains.
:::

## 직관

독립 시행의 큰 수의 법칙([[weak-law-of-large-numbers|약한 큰 수의 법칙]])에서는 성공의 비율이 성공 확률에 가까워졌습니다. 에르고딕 연쇄에서 "$j$에 있다"를 성공으로 보면 시각마다의 성공은 서로 독립이 아니지만, 비율은 여전히 $w_j$에 가까워집니다. 오래 지켜보면 연쇄가 시간의 $w_j$만큼을 $j$에서 보낸다는 것이 고정 확률벡터의 뜻입니다.

독립일 때는 $(S_j - n w_j)^2$의 기댓값이 분산의 합이어서 $n$에 비례했습니다. 연쇄에서는 시각 $a$와 $b$의 성공이 서로 영향을 주지만, 그 영향 $(P^{b-a})_{j,j} - w_j$를 $b$에 대해 더한 것이 [[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]의 (3)에 의해 $n$에 상관없이 유계입니다. 그래서 쌍 $(a, b)$ 전체를 더해도 $n$에 비례하는 크기에 머물고, $n^2$으로 나누면 사라집니다.

(4)가 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (2)처럼 $n$마다 다른 확률공간 위에서 진술되는 것은, 모든 행이 같은 전이행렬처럼 하나의 이산 확률공간 위에 모든 시각의 마르코프 연쇄가 없는 경우가 있기 때문입니다([[no-chain-for-all-times|모든 시각의 연쇄를 실을 이산 공간이 없는 예]]의 (2)). 경로 공간은 $n$마다 하나씩 있으므로 (4)를 바로 쓸 수 있습니다.

## 증명

:::idea
$S_j$는 시각마다의 지시확률변수의 합이므로 기댓값은 $\sum_a (uP^a)_j$이다. $Y_a = \chi_{\{X_a = j\}} - w_j$로 두면 $(S_j - n w_j)^2 = \sum_{a, b} Y_a Y_b$이고, 대칭성으로 $a \le b$인 쌍의 합의 두 배 이하이다. $a \le b$이면 $\mathbb{E}_m(Y_a Y_b) = \mu_a\bigl((P^{b-a})_{j,j} - w_j\bigr) - w_j(\mu_b - w_j)$이고($\mu_a = (uP^a)_j$), 두 부분을 $b$에 대해 더한 것이 거듭제곱의 평균의 극한의 $D_m$의 성분이어서 $2K$, $4K$ 이하이다. (3)은 마르코프 부등식, (4)는 조임이다.
:::

:::hint
$a$를 고정하고 $b = a, \dots, n - 1$에 대해 더하면, 첫째 부분은 $d = b - a$로 바꾸어 $(D_{n-a})_{j,j}$이고, 둘째 부분은 $\{0, \dots, n - 1\}$ 위의 합에서 $\{0, \dots, a - 1\}$ 위의 합을 뺀 것입니다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]을 "합의 ($k$)"처럼, [[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]을 "평균의 ($k$)"처럼, [[linearity-of-expectation|기댓값의 선형성]]을 "선형성의 ($k$)"처럼, [[absolute-value|절댓값]]을 "절댓값의 ($k$)"처럼, [[order-properties-of-reals|실수의 순서의 성질]]을 "순서의 ($k$)"처럼 인용한다. 평균의 (2)의 $D_m$을 쓴다. $\mu_a = (uP^a)_j$로 둔다($0 \le a \le n - 1$). [[stochastic-matrix|확률벡터와 전이행렬]]의 (3), (1)의 (iii)에 의해 $uP^a$는 확률벡터이므로 $0 \le \mu_a \le 1$이고, $w$가 확률벡터이므로 $0 \le w_j \le 1$이다. $I = \{0, \dots, n - 1\}$로 둔다. $i$에 $i - 1$을 대응시키는 함수는 $\{1, \dots, n\}$에서 $I$로의 전단사이므로 $I$는 원소를 $n$개 갖는 유한집합이다([[finite-set|유한집합]]의 정의).

**(1)의 증명.** $a \in I$마다 $E_a = \{\xi \in \Omega : X_a(\xi) = j\}$로 두면 $S_j(\xi)$는 $\{a \in I : \xi \in E_a\}$의 원소의 개수이다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $S_j$는 $0$ 이상인 확률변수이고 기댓값이 있으며, 모든 $\xi$에서 $S_j(\xi) = \sum_{a \in I} \chi_{E_a}(\xi)$이고 $\mathbb{E}_m(S_j) = \sum_{a \in I} P_m(E_a)$이다. $a \le n - 1$이므로 [[n-step-transition-probabilities|n 단계 전이확률]]의 (1)($N = n - 1$)에 의해 $P_m(E_a) = P_m(X_a = j) = \mu_a$이다. 평균의 (2)와 합의 (4)의 (i), (iv)에 의해
$$
\begin{aligned}
(uD_n)_j &= \sum_{a \in I} (\mu_a - w_j) \\
&= \mathbb{E}_m(S_j) - n w_j
\end{aligned}
$$
이고, 평균의 (3)에 의해 $|\mathbb{E}_m(S_j) - n w_j| = |(uD_n)_j| \le 2K$이다.

**(2)의 증명.** $a \in I$마다 $\xi$에서의 값이 $\chi_{E_a}(\xi) - w_j$인 확률변수를 $Y_a$로 둔다. $\chi_{E_a}(\xi)$는 $0$이나 $1$이므로([[random-variable-and-its-distribution|확률변수와 그 분포]]의 (7)) $-1 \le -w_j \le Y_a(\xi) \le 1 - w_j \le 1$이고, 절댓값의 (7)에 의해 $|Y_a(\xi)| \le 1$이다. 합의 (4)의 (i), (iv)와 (1)의 증명에 의해 $S_j(\xi) - n w_j = \sum_{a \in I} Y_a(\xi)$이므로, 합의 (8)에 의해
$$
\bigl( S_j(\xi) - n w_j \bigr)^2 = \sum_{(a, b) \in I \times I} Y_a(\xi) Y_b(\xi)
$$
이다. $(a, b) \in I \times I$마다 $\xi$에서의 값이 $Y_a(\xi) Y_b(\xi)$인 확률변수를 $T_{a,b}$로 두면, 절댓값의 (4)와 순서의 (11)의 (i)에 의해 $|T_{a,b}(\xi)| \le 1$이므로 선형성의 (4)에 의해 $T_{a,b}$의 기댓값이 있다. $g(a, b) = \mathbb{E}_m(T_{a,b})$로 둔다. 합의 (7)에 의해 $I \times I$는 원소를 $n^2$개 갖는 유한집합이므로 전단사 $h : \{1, \dots, n^2\} \to I \times I$를 하나 잡으면, 유한집합 위의 합의 정의에 의해 위의 합은 $i$번째 항이 $T_{h(i)}(\xi)$인 실수의 유한 합이고, 선형성의 (5)의 (ii)에 의해 $(S_j - n w_j)^2$의 기댓값이 있고
$$
\mathbb{E}_m\bigl( (S_j - n w_j)^2 \bigr) = \sum_{(a, b) \in I \times I} g(a, b)
$$
이다(오른쪽은 다시 합의 정의로 나열 $h$에 대한 합이다).

*대칭.* $T_{a,b} = T_{b,a}$이므로 $g(a, b) = g(b, a)$이다. 순서의 (5)의 (iii)에 의해 $T_{a,a}(\xi) = Y_a(\xi)^2 \ge 0$이므로 선형성의 (3)의 (i)에 의해 $g(a, a) \ge 0$이다. $U = \{(a, b) \in I \times I : a \le b\}$, $U' = \{(a, b) \in I \times I : a < b\}$, $V = (I \times I) - U$로 둔다. $V$는 $a > b$인 쌍 전체이고, $(a, b)$에 $(b, a)$를 대응시키는 함수 $\varphi$는 $V$에서 $U'$로의 전단사이다(역함수도 같은 꼴이다). 합의 (3)에 의해 $\sum_{y \in V} g(\varphi(y)) = \sum_{x \in U'} g(x)$이고 $g(\varphi(y)) = g(y)$이므로 $\sum_V g = \sum_{U'} g$이다. $U - U'$의 원소는 $(a, a)$ 꼴이어서 $g \ge 0$이므로 합의 (5)의 (iii)에 의해 $\sum_{U'} g \le \sum_U g$이다. 합의 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{I \times I} g &= \sum_U g + \sum_V g \\
&\le 2 \sum_U g \le 2 \left| \sum_U g \right|
\end{aligned}
$$
이다(마지막은 절댓값의 (6)).

*$a \le b$인 쌍.* $(a, b) \in U$이고 $d = b - a$라 하자. 모든 $\xi$에서 $\chi_{E_a}(\xi) \chi_{E_b}(\xi) = \chi_{E_a \cap E_b}(\xi)$이고(두 값이 $0$이나 $1$이다), [[expectation|기댓값]]의 (4)와 $n$ 단계 전이확률의 (4)에 의해 $\mathbb{E}_m(\chi_{E_a \cap E_b}) = P_m(X_a = j, X_b = j) = \mu_a (P^d)_{j,j}$이다. $T_{a,b}(\xi) = \chi_{E_a \cap E_b}(\xi) - w_j \chi_{E_a}(\xi) - w_j \chi_{E_b}(\xi) + w_j^2$이므로 선형성의 (2)에 의해
$$
\begin{aligned}
g(a, b) &= \mu_a (P^d)_{j,j} - w_j \mu_a \\
&\quad - w_j \mu_b + w_j^2 \\
&= \mu_a \bigl( (P^d)_{j,j} - w_j \bigr) \\
&\quad - w_j (\mu_b - w_j)
\end{aligned}
$$
이다. 따라서 합의 (4)의 (i)에 의해 $\sum_U g = A_1 - w_j A_2$이고, 여기서 $A_1$은 $(a, b)$에서의 값이 $\mu_a((P^{b-a})_{j,j} - w_j)$인 함수의 $U$ 위의 합, $A_2$는 $(a, b)$에서의 값이 $\mu_b - w_j$인 함수의 $U$ 위의 합이다.

*$a$마다 나누기.* 합의 (6)을 $J = I$와 $(a, b)$에 $a$를 대응시키는 함수 $U \to I$에 쓴다. $a \in I$의 조각은 $U_a = \{(a, b) : b \in I, a \le b\}$이고, $b$에 $(a, b)$를 대응시키는 함수는 $B_a = \{b \in \mathbb{Z} : a \le b \le n - 1\}$에서 $U_a$로의 전단사이며, $d$에 $a + d$를 대응시키는 함수는 $\{0, \dots, n - a - 1\}$에서 $B_a$로의 전단사이다. 합의 (3)과 (4)의 (i), 평균의 (2)($k = l = j$, $n - a$에 대하여)에 의해 $U_a$ 위의 첫째 함수의 합은
$$
\begin{aligned}
&\mu_a \sum_{d \in \{0, \dots, n-a-1\}} \bigl( (P^d)_{j,j} - w_j \bigr) \\
&\quad = \mu_a (D_{n-a})_{j,j}
\end{aligned}
$$
이다. 평균의 (3)과 $0 \le \mu_a \le 1$에 의해 그 절댓값은 $2K$ 이하이고, 합의 (4)의 (iii), (ii), (iv)에 의해 $|A_1| \le \sum_{a \in I} 2K = 2Kn$이다.

정수 $m$에 대하여 $F(m) = \sum_{b \in \{0, \dots, m-1\}} (\mu_b - w_j)$로 두면 평균의 (2)에 의해 $F(m) = (uD_m)_j$이고, 평균의 (3)에 의해 $0 \le m$이면 $|F(m)| \le 2K$이다. $I$는 서로소인 $\{0, \dots, a - 1\}$과 $B_a$의 합집합이므로 합의 (5)의 (i)에 의해 $\sum_{b \in B_a} (\mu_b - w_j) = F(n) - F(a)$이고, 합의 (3)에 의해 이것이 $U_a$ 위의 둘째 함수의 합이다. [[triangle-inequality|삼각부등식]]에 의해 $|F(n) - F(a)| \le |F(n)| + |F(a)| \le 4K$이므로, 앞 문단과 같이 $|A_2| \le 4Kn$이다. $0 \le w_j \le 1$이므로 $|w_j A_2| \le 4Kn$이다.

*결론.* 삼각부등식에 의해 $\left| \sum_U g \right| \le |A_1| + |w_j A_2| \le 6Kn$이고, 대칭 문단에 의해 $\mathbb{E}_m((S_j - n w_j)^2) \le 12Kn$이다.

**(3)의 증명.** $\xi$에서의 값이 $S_j(\xi) - n w_j$인 확률변수를 $R$로 둔다. $n > 0$이므로 절댓값의 (4)에 의해 $|S_j(\xi)/n - w_j| = |R(\xi)|/n$이고, 순서의 (6)의 (iv)에 의해 이것이 $\varepsilon$ 이상인 것은 정확히 $|R(\xi)| \ge n\varepsilon$일 때이다. 절댓값의 (5)에 의해 $|R|^2 = (S_j - n w_j)^2$이고 (2)에 의해 그 기댓값은 $12Kn$ 이하이다. [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)을 $k = 2$, $a = n\varepsilon > 0$에 쓰면
$$
P_m(|R| \ge n\varepsilon) \le \frac{12Kn}{(n\varepsilon)^2} = \frac{12K}{n\varepsilon^2}
$$
이다.

**(4)의 증명.** $n$번째 항이 $P_{m^{(n)}}(|S_{j,n}/n - w_j| \ge \varepsilon)$인 수열을 $(p_n)$으로 두면, 확률이므로 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le p_n$이고, (3)을 $(\Omega^{(n)}, m^{(n)})$과 그 위의 연쇄에 쓰면 $p_n \le c\,n^{-1}$이다($c = 12K\varepsilon^{-2}$). [[basic-limits|기본적인 극한]]의 (2)와 [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $n$번째 항이 $c\,n^{-1}$인 수열은 $0$으로 수렴하고, 기본적인 극한의 (1)에 의해 모든 항이 $0$인 수열도 $0$으로 수렴하므로, [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(p_n)$은 $0$으로 수렴한다.

$e_n = \tfrac{1}{n}\mathbb{E}_{m^{(n)}}(S_{j,n}) - w_j$로 두면 (1)에 의해 $|e_n| \le 2K n^{-1}$이므로 절댓값의 (7)에 의해 $-2K n^{-1} \le e_n \le 2K n^{-1}$이다. 같은 이유로 양 끝의 수열은 $0$으로 수렴하고, 조임 정리에 의해 $(e_n)$은 $0$으로, 합과 곱의 극한의 (5)에 의해 $n$번째 항이 $w_j + e_n$인 수열은 $w_j$로 수렴한다.

경로 공간의 경우는 마르코프 연쇄의 (3)을 $N = n - 1$에 쓰면 $X_{n,0}, \dots, X_{n,n-1}$이 처음 분포 $u$, 전이행렬 $P$의 마르코프 연쇄이다.
:::

## 예시와 반례

:::example[맞바꾸는 두 상태 연쇄에서 머문 횟수]
$S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 에르고딕 연쇄이고 $w = \left(\tfrac{1}{2}, \tfrac{1}{2}\right)$, $Z = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\ \tfrac{1}{4} & \tfrac{3}{4} \end{pmatrix}$입니다($I_2 - S + W$의 행 $\left(\tfrac{3}{2}, -\tfrac{1}{2}\right)$, $\left(-\tfrac{1}{2}, \tfrac{3}{2}\right)$과 곱하면 $I_2$). 그래서 $K = \tfrac{3}{4}$으로 둘 수 있습니다. 상태 $1$에서 출발하는 경로 공간 $(\Omega_{n-1}, m_{1,n-1})$에서 [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 (1)의 (iii)에 의해 확률이 양수인 경로는 $1, 2, 1, 2, \dots$를 번갈아 가는 경로 $\omega^*$ 하나뿐이고 그 확률은 $1$입니다. 다른 경로는 어느 단계에서 $s_{1,1} = 0$이나 $s_{2,2} = 0$을 곱하거나 처음 상태가 $1$이 아니기 때문입니다. $\omega^*$에서 시각 $0, \dots, n - 1$ 가운데 $1$에 있는 시각은 짝수 시각이므로 $S_1(\omega^*)$는 $n$이 짝수이면 $\tfrac{n}{2}$, 홀수이면 $\tfrac{n+1}{2}$입니다. 따라서 $\left|S_1(\omega^*)/n - \tfrac{1}{2}\right| \le \tfrac{1}{2n}$이고, $\tfrac{1}{2n} < \varepsilon$이면 $P_{1,n-1}(|S_1/n - \tfrac{1}{2}| \ge \varepsilon) = 0$입니다. (3)의 어림 $\tfrac{12K}{n\varepsilon^2} = \tfrac{9}{n\varepsilon^2}$보다 훨씬 작습니다. 이 연쇄의 거듭제곱은 수렴하지 않지만 머문 시각의 비율은 $\tfrac{1}{2}$로 갑니다.
:::

:::counterexample[양 끝에 머무는 세 상태에서 머문 횟수의 비율]
$$
D = \begin{pmatrix} 1 & 0 & 0 \\ \tfrac{1}{2} & 0 & \tfrac{1}{2} \\ 0 & 0 & 1 \end{pmatrix}
$$
은 $d_{1,1} = 1$이므로 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (4)에 의해 에르고딕 연쇄가 아닙니다. $n \ge 4$이고 상태 $2$에서 출발하는 경로 공간 $(\Omega_{n-1}, m_{2,n-1})$에서, 확률이 양수인 경로는 $2, 1, 1, \dots, 1$과 $2, 3, 3, \dots, 3$ 둘뿐이고 확률은 각각 $\tfrac{1}{2}$입니다($d_{2,2} = 0$이고, $1$과 $3$에서는 다른 상태로 가는 성분이 $0$입니다). 첫째 경로에서 $S_1 = n - 1$, 둘째 경로에서 $S_1 = 0$입니다. 어떤 실수 $c$를 잡아도 $\tfrac{n-1}{n} \ge \tfrac{3}{4}$과 $0$이 둘 다 $c$와의 거리가 $\tfrac{1}{4}$보다 작을 수는 없으므로(그러면 두 수의 거리가 $\tfrac{1}{2}$보다 작아야 합니다) $P_{2,n-1}(|S_1/n - c| \ge \tfrac{1}{4}) \ge \tfrac{1}{2}$입니다. 머문 시각의 비율이 한 수에 모이지 않습니다. (4)에는 에르고딕 연쇄라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[상태가 하나이면 이 정리는 무엇을 말하는가?]
$r = 1$이면 $P = I_1$, $w = I_1$이고 모든 시각에 연쇄는 상태 $1$에 있으므로 $S_1 = n$이고 $(S_1 - n \cdot 1)^2 = 0$입니다. (2)의 어림 $0 \le 12Kn$과 (3)의 확률 $0$이 그대로 성립합니다. $Z = I_1$이므로 $K = 1$로 둘 수 있습니다.
:::

:::check[처음 분포를 w 로 하면 머문 횟수의 기댓값은 정확히 얼마인가?]
$u = w$이면 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 $wP = w$에서 $a$에 대한 귀납법으로 모든 $a$에서 $wP^a = w$이므로 $(wP^a)_j = w_j$이고, (1)에 의해 $\mathbb{E}_m(S_j) = n w_j$입니다. 이때 (1)의 어림의 왼쪽은 $0$입니다.
:::
