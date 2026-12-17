---
title: 베르누이 시행의 드무아브르–라플라스 정리
title_en: de Moivre–Laplace Theorem for Bernoulli Trials
aliases: [베르누이 시행의 중심극한정리, 성공 횟수의 표준화와 극한, "P(a ≤ (k − np)/√(npq) ≤ b) → Φ(b) − Φ(a)", de Moivre–Laplace theorem in probability language, Central Limit Theorem for Bernoulli Trials]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "0 < p < 1 이고 a < b 이면, 성공 확률이 p 인 n 번의 베르누이 시행에서 성공 횟수 k 를 표준화한 (k − np)/√(npq) 가 a 와 b 사이에 들 확률은 n 이 커질 때 Φ(b) − Φ(a) 로 수렴하고, 끝의 부등식을 엄격하게 바꿔도 같다. 한쪽 꼴의 확률은 Φ(b) 와 1 − Φ(b) 로 수렴하고, 그 확률들은 이항확률의 합과 같은 수이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, sequence, limit-of-sequence, limit-of-sum-and-product, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, product-probability-space, binomial-distribution, independent-random-variables, law-of-large-numbers-for-bernoulli-trials, standard-normal-cumulative-function, local-de-moivre-laplace-theorem, de-moivre-laplace-theorem, one-sided-de-moivre-laplace]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 p.330 (prob.txt 16687–16693줄); 같은 절 Example 9.2 p.332 (16776–16798줄), Example 9.3 p.332–333 (16806–16824줄); 8.1절 Example 8.1 p.306 (15523–15530줄)"
    checked: original
    note: "출처 Theorem 9.2 는 S_n 이 성공 확률 p 인 n 번의 베르누이 시행의 성공 횟수이고 a, b 가 고정된 실수일 때 lim P(a ≤ (S_n − np)/√(npq) ≤ b) = ∫_a^b φ(x) dx 라고 진술하고 'Central Limit Theorem for Bernoulli Trials' 라 부른다(p.330). 이 항목의 (3)은 그 꼴을 성공 횟수 k 로 진술한다. Example 9.2 는 동전을 100 번 던져 앞면이 40 이상 60 이하일 확률을 1/2 보정으로 .9642 로 어림하고 실제 값 .96480 과 견주며(p.332), 예시 '동전 100 번에서 앞면이 40 이상 60 이하' 는 같은 사건을 보정 없이 Φ(2) − Φ(−2) 와 견준다. Example 9.3 은 P(S_1700 > 1060) = P(S_1700 ≥ 1061) 을 한쪽 꼬리의 넓이로 어림한다(p.332–333). (1)의 마지막 부등식은 출처 Example 8.1(p.306)이 평균에서 표준편차의 k 배 넘게 벗어날 확률이 1/k² 이하라고 적는 것을 성공 횟수에 쓴 꼴이다. 확인 질문 '(1)의 마지막 부등식을 n = 100, p = 1/2, A = 2 에 쓰면 무엇을 말하는가?'는 Example 9.2 가 동전 100번에서 표준편차의 두 배를 넘게 벗어나지 않을 확률을 묻는다고 적는 것(p.332)의 여사건이다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1 Introduction, Theorem 1 p.2 (cerf.txt 52–59줄)"
    checked: original
    note: "출처 Theorem 1 은 0 < p < 1 이고 X_1, …, X_n 이 모수 p 인 독립 베르누이 확률변수일 때 실수 a < b 에서 lim P(a < (X_1 + ⋯ + X_n − np)/√(np(1 − p)) < b) = (1/√(2π))∫_a^b e^{−s²/2} ds 라고 진술한다(p.2). 이 항목의 (3)은 엄격한 부등식의 꼴을 함께 진술하고, (5)는 서로 독립인 베르누이 확률변수의 합에도 같은 극한이 성립한다는 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체비쇼프 꼬리 어림과 int phi = 1 이 들어오는 곳을 확인"
---

:::statement
곱 확률공간, 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간과 성공 횟수 $k$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$와 그 확률, 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. 서로 독립인 확률변수는 [[independent-random-variables|독립인 확률변수]]의 것이다. 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $s = \sqrt{npq}$, $x_j = (j - np)/s$, $B_n(A)$는 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 것이며, $K_n$과 $P_n$은 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의 것이고, $J_n(b)$와 $J^<_n(b)$는 [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하자. 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간 $(\Omega, m)$을 생각하고, 그 확률을 $P$, 성공 횟수를 $k : \Omega \to \mathbb{R}$로 쓴다. 이 $P$는 [[law-of-large-numbers-for-bernoulli-trials|베르누이 시행의 큰 수의 법칙]]의 (3)이 $P_n$으로 쓴 것과 같은 확률이다. 이 항목에서는 $P_n$이 드무아브르–라플라스 정리의 합을 가리키므로 확률에는 아래첨자를 붙이지 않는다. 실수 $a$, $b$에 대하여
$$
\begin{aligned}
&\Bigl\{a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr\} \\
&\quad = \Bigl\{\omega \in \Omega : a \le \frac{k(\omega) - np}{\sqrt{npq}} \le b\Bigr\}
\end{aligned}
$$
로 쓰고, 부등식의 한쪽이나 양쪽을 $<$로 바꾼 것과 한쪽 끝이 없는 것도 같은 방법으로 쓴다. 그 확률을 $P\bigl(a \le (k - np)/\sqrt{npq} \le b\bigr)$처럼 쓴다.

1. (확률은 이항확률의 합) $B$가 $\{0, \dots, n\}$의 부분집합이면 $P(k \in B) = \sum_{j \in B} b_{n,p}(j)$이다. 특히 $a < b$이면
   $$
   P\Bigl(a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr) = P_n
   $$
   이고, 실수 $b$에서 $P\bigl((k - np)/\sqrt{npq} \le b\bigr) = \sum_{j \in J_n(b)} b_{n,p}(j)$, $P\bigl((k - np)/\sqrt{npq} < b\bigr) = \sum_{j \in J^<_n(b)} b_{n,p}(j)$이다. 양의 실수 $A$에서 $P\bigl(|k - np| \ge A\sqrt{npq}\bigr) \le 1/A^2$이다.
2. (명시적 어림) $a < b$이고 $A = \max(|a|, |b|)$이며 $\sqrt{npq} \ge 2A$이면
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr) \\
   &\qquad - \bigl(\Phi(b) - \Phi(a)\bigr)\Bigr| \\
   &\quad \le \frac{\exp(B_n(A)) - 1}{\sqrt{2\pi}}\Bigl(b - a + \frac{1}{s}\Bigr) \\
   &\qquad + \frac{b - a + 3}{s\sqrt{2\pi}}
   \end{aligned}
   $$
   이다.
3. (드무아브르–라플라스 정리) $a < b$이면, $n$번째 항이 $n$번째 확률공간에서의 $P\bigl(a \le (k - np)/\sqrt{npq} \le b\bigr)$인 수열은 $\Phi(b) - \Phi(a)$로 수렴한다. 두 부등식의 한쪽이나 양쪽을 $<$로 바꾼 확률의 수열도 모두 $\Phi(b) - \Phi(a)$로 수렴한다.
4. (한쪽 꼴) $b$가 실수이면 $P\bigl((k - np)/\sqrt{npq} \le b\bigr)$와 $P\bigl((k - np)/\sqrt{npq} < b\bigr)$의 수열은 $\Phi(b)$로, $P\bigl((k - np)/\sqrt{npq} > b\bigr)$와 $P\bigl((k - np)/\sqrt{npq} \ge b\bigr)$의 수열은 $1 - \Phi(b)$로 수렴한다.
5. (서로 독립인 베르누이 확률변수의 합) $(\Omega, m)$ 대신 아무 이산 확률공간을 쓰고 $k$ 대신 그 위의 서로 독립인 확률변수 $X_1, \dots, X_n$으로서 모두 성공 확률이 $p$인 베르누이 분포를 따르는 것의 합 $X_1 + \cdots + X_n$을 써도 (1)–(4)가 성립한다.
:::

:::english
Product probability spaces, the probability space of $n$ Bernoulli trials with success probability $p$ and the number of successes $k$ are those of the entry on product probability spaces and Bernoulli trials; events $\{X \in B\}$ determined by functions, their probabilities and following a distribution are those of the entry on random variables and their distributions; and the binomial distribution $b_{n,p}$ is that of the entry on Bernoulli and binomial distributions. Independent random variables are those of the entry on them. The standard normal cumulative distribution function $\Phi(x)$ is that of the entry on it; the notation $s = \sqrt{npq}$, $x_j = (j - np)/s$ and $B_n(A)$ is that of the entry on the local de Moivre–Laplace theorem; $K_n$ and $P_n$ are those of the entry on the de Moivre–Laplace theorem; and $J_n(b)$ and $J^<_n(b)$ are those of the entry on the one-sided de Moivre–Laplace theorem. Sums over finite sets are those of the entry on sums over finite sets, and convergence of sequences is that of the entry on limits of sequences.

Let $p$ be a real number with $0 < p < 1$ and $q = 1 - p$. For every natural number $n$ consider the probability space $(\Omega, m)$ of $n$ Bernoulli trials with success probability $p$, and write $P$ for its probability and $k : \Omega \to \mathbb{R}$ for the number of successes. This $P$ is the same probability that part (3) of the entry on the law of large numbers for Bernoulli trials writes as $P_n$. In this entry $P_n$ denotes the sum of the de Moivre–Laplace theorem, so the probability carries no subscript. For real numbers $a$ and $b$ write
$$
\begin{aligned}
&\Bigl\{a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr\} \\
&\quad = \Bigl\{\omega \in \Omega : a \le \frac{k(\omega) - np}{\sqrt{npq}} \le b\Bigr\}
\end{aligned}
$$
and similarly when one or both inequalities are replaced by $<$ or when one end is absent. Its probability is written $P\bigl(a \le (k - np)/\sqrt{npq} \le b\bigr)$ and so on.

1. (Probabilities are sums of binomial probabilities) If $B$ is a subset of $\{0, \dots, n\}$, then $P(k \in B) = \sum_{j \in B} b_{n,p}(j)$. In particular, if $a < b$, then
   $$
   P\Bigl(a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr) = P_n,
   $$
   and for a real number $b$, $P\bigl((k - np)/\sqrt{npq} \le b\bigr) = \sum_{j \in J_n(b)} b_{n,p}(j)$ and $P\bigl((k - np)/\sqrt{npq} < b\bigr) = \sum_{j \in J^<_n(b)} b_{n,p}(j)$. For a positive real number $A$, $P\bigl(|k - np| \ge A\sqrt{npq}\bigr) \le 1/A^2$.
2. (Explicit bound) If $a < b$, $A = \max(|a|, |b|)$ and $\sqrt{npq} \ge 2A$, then
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(a \le \frac{k - np}{\sqrt{npq}} \le b\Bigr) \\
   &\qquad - \bigl(\Phi(b) - \Phi(a)\bigr)\Bigr| \\
   &\quad \le \frac{\exp(B_n(A)) - 1}{\sqrt{2\pi}}\Bigl(b - a + \frac{1}{s}\Bigr) \\
   &\qquad + \frac{b - a + 3}{s\sqrt{2\pi}}.
   \end{aligned}
   $$
3. (de Moivre–Laplace theorem) If $a < b$, the sequence whose $n$-th term is $P\bigl(a \le (k - np)/\sqrt{npq} \le b\bigr)$ in the $n$-th probability space converges to $\Phi(b) - \Phi(a)$. The sequences of probabilities with one or both inequalities replaced by $<$ also converge to $\Phi(b) - \Phi(a)$.
4. (One-sided form) If $b$ is a real number, the sequences of $P\bigl((k - np)/\sqrt{npq} \le b\bigr)$ and $P\bigl((k - np)/\sqrt{npq} < b\bigr)$ converge to $\Phi(b)$, and the sequences of $P\bigl((k - np)/\sqrt{npq} > b\bigr)$ and $P\bigl((k - np)/\sqrt{npq} \ge b\bigr)$ converge to $1 - \Phi(b)$.
5. (Sums of independent Bernoulli random variables) Parts (1)–(4) still hold if $(\Omega, m)$ is replaced by any discrete probability space and $k$ by the sum $X_1 + \cdots + X_n$ of independent random variables $X_1, \dots, X_n$ on it that all follow the Bernoulli distribution with success probability $p$.
:::

## 직관

동전을 $n$번 던질 때 앞면의 횟수 $k$는 평균 $np$ 근처에서 $\sqrt{npq}$ 정도 흔들립니다. 그 흔들림을 $\sqrt{npq}$로 나누어 잰 $(k - np)/\sqrt{npq}$가 어느 구간에 들 확률은, $n$이 커지면 $n$에 상관없는 하나의 수 $\Phi(b) - \Phi(a)$로 갑니다. 확률공간은 $n$마다 다르지만, 그 사건의 확률이 $k$의 분포, 곧 이항분포만으로 정해지므로 문제는 이항확률의 합의 극한이 되고, 그것은 앞의 두 항목이 이미 보였습니다.

## 증명

:::idea
(1)은 성공 횟수 $k$가 이항분포를 따른다는 것과, 사건 $\{a \le (k - np)/\sqrt{npq} \le b\}$가 $\{k \in K_n\}$과 같다는 것이다. (2)–(4)는 (1)의 등식을 드무아브르–라플라스 정리와 그 한쪽 꼴에 넣은 것이고, 엄격한 부등식은 $J_n$과 $J^<_n$의 차집합으로 쓴다. (5)는 서로 독립인 베르누이 확률변수의 합도 이항분포를 따른다는 것이다.
:::

:::hint
$k(\Omega) \subseteq \{0, \dots, n\}$이므로 $\omega$가 그 사건에 드는 것은 정확히 $k(\omega) \in K_n$일 때입니다.
:::

:::proof
"이항 (2)"처럼 쓴 것은 [[binomial-distribution|베르누이 분포와 이항분포]]의 번호이고, "분포 (3)"은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의, "합 (5)"는 [[sum-over-a-finite-set|유한집합 위의 합]]의, "정리 (2)"는 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의, "한쪽 (3)"은 [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 번호이다.

**1의 증명.** 이항 (2)의 (ii), (iii)에 의해 $k(\Omega) \subseteq \{0, \dots, n\}$이고 $k$는 이항분포 $b_{n,p}$, 곧 $(\{0, \dots, n\}, b_{n,p})$를 따른다. $B \subseteq \{0, \dots, n\}$이면 분포 (3)의 (ii)에 의해 $P(k \in B)$는 이산 확률공간 $(\{0, \dots, n\}, b_{n,p})$에서 $B$의 확률이고, [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 그것은 유한 합 $\sum_{j \in B} b_{n,p}(j)$이다.

$a < b$라 하자. $\omega \in \Omega$이면 $j = k(\omega)$는 $\{0, \dots, n\}$의 원소이고 $(k(\omega) - np)/\sqrt{npq} = x_j$이므로, $\omega$가 사건 $\{a \le (k - np)/\sqrt{npq} \le b\}$에 드는 것은 정확히 $k(\omega) \in K_n$일 때이다. 따라서 그 사건은 $\{k \in K_n\}$이고, 그 확률은 앞 문단에 의해 $\sum_{j \in K_n} b_{n,p}(j) = P_n$이다. 같은 방법으로 $\{(k - np)/\sqrt{npq} \le b\} = \{k \in J_n(b)\}$, $\{(k - np)/\sqrt{npq} < b\} = \{k \in J^<_n(b)\}$이다. $0 < \sqrt{npq}$이므로 $\{|k - np| \ge A\sqrt{npq}\}$는 $|x_j| \ge A$인 $j \in \{0, \dots, n\}$ 전체의 집합 $B$에 대한 $\{k \in B\}$이고, 그 확률은 한쪽 (1)에 의해 $1/A^2$ 이하이다.

**2의 증명.** $s = \sqrt{npq}$이므로 (1)의 등식을 정리 (2)에 넣으면 된다.

**3의 증명.** 첫 문장은 (1)의 등식과 정리 (3)이다. 엄격한 부등식. $a < b$이므로 $x_j \le a$이면 $x_j < b$이고, $J_n(a) \subseteq J^<_n(b)$, $J_n(a) \subseteq J_n(b)$, $J^<_n(a) \subseteq J^<_n(b)$이다. (1)의 첫 문장과 같은 방법으로
$$
\begin{aligned}
&\Bigl\{a < \frac{k - np}{\sqrt{npq}} \le b\Bigr\} \\
&\quad = \{k \in J_n(b) - J_n(a)\}, \\
&\Bigl\{a \le \frac{k - np}{\sqrt{npq}} < b\Bigr\} \\
&\quad = \{k \in J^<_n(b) - J^<_n(a)\}, \\
&\Bigl\{a < \frac{k - np}{\sqrt{npq}} < b\Bigr\} \\
&\quad = \{k \in J^<_n(b) - J_n(a)\}
\end{aligned}
$$
이다. 합 (5)의 (ii)에 의해 각 확률은 큰 집합 위의 합에서 작은 집합 위의 합을 뺀 것이다. 한쪽 (3)에 의해 네 수열 $\sum_{J_n(b)}$, $\sum_{J^<_n(b)}$, $\sum_{J_n(a)}$, $\sum_{J^<_n(a)}$는 차례로 $\Phi(b)$, $\Phi(b)$, $\Phi(a)$, $\Phi(a)$로 수렴하므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (2)에 의해 세 확률의 수열은 모두 $\Phi(b) - \Phi(a)$로 수렴한다.

**4의 증명.** 앞의 둘은 (1)의 등식과 한쪽 (3)이다. $k(\Omega) \subseteq \{0, \dots, n\}$이므로 $\{(k - np)/\sqrt{npq} > b\} = \{k \in \{0, \dots, n\} - J_n(b)\}$이고 $\{(k - np)/\sqrt{npq} \ge b\} = \{k \in \{0, \dots, n\} - J^<_n(b)\}$이다. (1)과 한쪽 (4)에 의해 이 둘의 수열은 $1 - \Phi(b)$로 수렴한다.

**5의 증명.** 이항 (4)에 의해 $X_1 + \cdots + X_n$은 이항분포 $b_{n,p}$를 따른다. 분포 (3)의 (ii)와 이산 확률공간의 (3)에 의해 $\mathbb{R}$의 모든 부분집합 $B$에서 $P(X_1 + \cdots + X_n \in B) = \sum_{j \in B \cap \{0, \dots, n\}} b_{n,p}(j)$이다. 위의 사건들은 모두 $\{X_1 + \cdots + X_n \in B\}$ 꼴이다. 예를 들어 $\{a \le (X_1 + \cdots + X_n - np)/\sqrt{npq} \le b\}$는 $B = \{t \in \mathbb{R} : a \le (t - np)/\sqrt{npq} \le b\}$에 대한 것이고 $B \cap \{0, \dots, n\} = K_n$이다. 같은 방법으로 다른 사건의 $B \cap \{0, \dots, n\}$은 $J_n(b)$, $J^<_n(b)$와 그 차집합, $\{0, \dots, n\}$에서의 여집합, $|x_j| \ge A$인 $j$ 전체가 된다. 그러므로 (1)의 등식들이 그대로 성립하고, (2)–(4)의 증명이 그대로 통한다.
:::

## 예시와 반례

:::example[동전 100 번에서 앞면이 40 이상 60 이하]
$p = 1/2$, $n = 100$이면 $np = 50$, $\sqrt{npq} = 5$이고, $40 \le k \le 60$인 것은 정확히 $-2 \le (k - 50)/5 \le 2$일 때입니다. 그 확률은 (1)에 의해 $\sum_{j=40}^{60} C(100, j)/2^{100} \approx 0.96480$이고, 극한 $\Phi(2) - \Phi(-2) \approx 0.95450$과 약 $0.0103$ 다릅니다. 엄격한 부등식 $40 < k < 60$의 확률은 두 끝의 이항확률이 빠져 약 $0.94311$이지만, (3)에 의해 두 확률의 수열은 같은 극한으로 갑니다.
:::

:::example[성공 확률이 0.1 이고 n = 100 이면 두 꼬리의 확률이 다르다]
$p = 0.1$, $n = 100$이면 $np = 10$, $\sqrt{npq} = 3$입니다. $(k - 10)/3 \le -1$, 곧 $k \le 7$일 확률은 약 $0.20605$이고, $(k - 10)/3 \ge 1$, 곧 $k \ge 13$일 확률은 약 $0.19818$입니다. 이항분포 $b_{100,0.1}$이 $np$를 사이에 두고 대칭이 아니기 때문입니다. $n = 10000$이면 두 확률은 약 $0.16275$와 $0.16268$로 가까워지고, (4)에 의해 둘 다 $\Phi(-1) = 1 - \Phi(1) \approx 0.15866$으로 갑니다.
:::

:::counterexample[구간이 [−1/s, 1/s] 로 줄어들면 확률과 Φ 의 차의 비는 1 로 가지 않는다]
$p = 1/2$이고 $n$이 짝수이면 $s = \sqrt{n}/2$이고, $|(k - np)/s| \le 1/s$인 것은 정확히 $k \in \{n/2 - 1, n/2, n/2 + 1\}$일 때입니다. 그 확률과 $\Phi(1/s) - \Phi(-1/s)$의 비는 수치로 $n = 100$에서 약 $1.4865$, $n = 10000$에서 약 $1.49986$이어서 $3/2$에 가깝습니다. 세 격자 점의 이항확률이 각각 대략 $\varphi(0)/s$인데 넓이는 폭 $2/s$에 높이 대략 $\varphi(0)$이기 때문입니다. 두 수는 모두 $0$으로 가므로 차는 $0$으로 갑니다. (3)은 고정된 $a < b$에서 차가 $0$으로 간다는 정리이고, $n$에 따라 줄어드는 구간에서 비가 $1$로 간다는 것까지 주지는 않습니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 교과서는 이 정리를 확률의 말로 "베르누이 시행의 중심극한정리"라고 부르고, 동전 던지기와 입학 정원의 예에서 표준정규 누적함수의 표로 확률을 어림합니다. Cerf 의 해설은 서로 독립인 베르누이 확률변수의 합에 대해 엄격한 부등식으로 진술합니다. 이 항목은 두 꼴이 모두 이항확률의 합의 극한으로 돌아간다는 것을 (1)과 (5)로 보입니다. 확률공간이 $n$마다 다르므로, 이 정리는 하나의 확률공간 위의 확률변수열에 대한 진술이 아니라 $n$마다의 확률들이 이루는 수열의 극한에 대한 진술입니다.

## 확인 질문

:::check[(1)의 마지막 부등식을 n = 100, p = 1/2, A = 2 에 쓰면 무엇을 말하는가?]
$\sqrt{npq} = 5$이므로 $|k - 50| \ge 10$일 확률이 $1/4$ 이하라는 것입니다. 실제 값은 $1 - P(41 \le k \le 59) \approx 1 - 0.94311 = 0.05689$입니다. 첫 예시의 $0.94311$은 $40 < k < 60$, 곧 $41 \le k \le 59$의 확률이기 때문입니다.
:::

:::check[(3)과 (4)에서 a, b 가 같은 확률의 극한은 어떻게 이어지는가?]
$a < b$이면 $\{(k - np)/\sqrt{npq} \le b\}$는 서로소인 $\{(k - np)/\sqrt{npq} < a\}$와 $\{a \le (k - np)/\sqrt{npq} \le b\}$의 합집합이므로, 확률도 그 둘의 합입니다. 극한에서 이것은 $\Phi(b) = \Phi(a) + \bigl(\Phi(b) - \Phi(a)\bigr)$와 맞습니다.
:::
