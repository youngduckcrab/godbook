---
title: 큰 수의 법칙의 예
title_en: Examples of the Law of Large Numbers
aliases: [체비쇼프 어림과 정확한 확률, 충분한 시행 횟수, examples of the law of large numbers]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: 공평한 동전을 10 번, 20 번 던질 때와 성공 확률이 1/10 인 시행을 10 번 할 때 성공의 비율이 p 에서 벗어날 정확한 확률을 이항분포로 구해 체비쇼프 어림과 견주고, 성공의 비율과 주사위의 평균이 정한 오차 안에 들 확률을 보장하는 시행 횟수를 구한다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, binomial-coefficient, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, binomial-distribution, variance, variance-examples, chebyshev-inequality, weak-law-of-large-numbers, law-of-large-numbers-for-bernoulli-trials]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 8.1절 Law of Large Numbers for Discrete Random Variables, Example 8.2 (p.308), 소절 Numerical Comparisons 와 Example 8.3 (p.308–310), 연습문제 1, 2, 7 (p.312); 8.2절 Law of Large Numbers for Continuous Random Variables, Table 8.1 (p.318–319)
    checked: original
    note: "(1)–(3)은 출처 Example 8.3(p.310)이 성공 확률 .3 인 베르누이 시행에서 체비쇼프 어림 .21/n(ε = .1)을 n = 100, 1000 에 넣어 실제 확률(.962549 와 약 1)과 견주는 것, 8.1절 연습문제 1, 2(p.312)가 동전 100 번에서 체비쇼프 어림을 구하고 프로그램으로 정확한 이항 확률을 구해 견주게 하는 것, 8.2절 Table 8.1(p.318–319)이 연속인 경우에 같은 비교를 표로 보이는 것과 같은 종류의 계산이다. 출처 p.308 의 소절 Numerical Comparisons 는 체비쇼프 부등식이 큰 수의 법칙을 증명하지만 확률에 대해서는 매우 거친 부등식이라고 적는다. (4)의 1/(4nε²) 은 출처 8.1절 연습문제 7(p.312)의 어림이다. (5)는 출처 Example 8.2(p.308)가 주사위를 n 번 굴린 합 Sn 에서 P(|Sn/n − 7/2| ≥ ε) → 0 이라고 적는 것에 체비쇼프 어림의 수치를 붙인 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 정확한 이항 확률 셋, 충분한 시행 횟수 2000·720·234 재계산, Historical Remarks 인용 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간, 성공 횟수 $k$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이고, 성공의 비율 $\overline{k} = \tfrac{1}{n} k$와 그 어림은 [[law-of-large-numbers-for-bernoulli-trials|베르누이 시행의 큰 수의 법칙]]의 것이며, $P(|Y - c| \ge \varepsilon)$는 [[chebyshev-inequality|체비쇼프 부등식]]의 것이다. 이항분포 $b_{n,p}$와 이항계수 $C(n, j)$는 [[binomial-distribution|베르누이 분포와 이항분포]]와 [[binomial-coefficient|이항계수]]의 것이고, $(\Omega_n, m_n)$, $P_n$, $\overline{S}_n$은 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 것이다. (1)–(3)에서 $P$는 그 베르누이 시행의 확률공간의 확률이다.

1. (공평한 동전 $10$번) $p = 1/2$, $n = 10$, $\varepsilon = 3/10$이면 $\{|\overline{k} - \tfrac{1}{2}| \ge \tfrac{3}{10}\} = \{k \in \{0, 1, 2, 8, 9, 10\}\}$이고
   $$
   P\bigl(|\overline{k} - \tfrac{1}{2}| \ge \tfrac{3}{10}\bigr) = \frac{7}{64}
   $$
   이며, 체비쇼프 어림 $pq/(n\varepsilon^2)$은 $5/18$이다.
2. (공평한 동전 $20$번) $p = 1/2$, $n = 20$, $\varepsilon = 1/4$이면 $\{|\overline{k} - \tfrac{1}{2}| \ge \tfrac{1}{4}\} = \{k \in \{0, \dots, 5\}\} \cup \{k \ge 15\}$이고
   $$
   P\bigl(|\overline{k} - \tfrac{1}{2}| \ge \tfrac{1}{4}\bigr) = \frac{5425}{131072}
   $$
   이며, 체비쇼프 어림 $pq/(n\varepsilon^2)$은 $1/5$이다.
3. (성공 확률 $1/10$) $p = 1/10$, $n = 10$, $\varepsilon = 1/5$이면 $\{|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{5}\} = \{k \ge 3\}$이고
   $$
   \begin{aligned}
   &P\bigl(|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{5}\bigr) \\
   &\quad = 1 - \frac{9^{10} + 10 \cdot 9^9 + 45 \cdot 9^8}{10^{10}} \\
   &\quad = \frac{87738533}{1250000000}
   \end{aligned}
   $$
   이며, 체비쇼프 어림 $pq/(n\varepsilon^2)$은 $9/40$이고 $p$를 쓰지 않는 어림 $1/(4n\varepsilon^2)$은 $5/8$이다.
4. (성공의 비율에 충분한 시행 횟수) $\varepsilon = 1/20$이라 하자.
   - (i) $1/(4n\varepsilon^2) \le 1/20$인 것은 정확히 $n \ge 2000$일 때이다. 따라서 $n \ge 2000$이면 $0 \le p \le 1$인 모든 $p$에서 $P(|\overline{k} - p| \ge \tfrac{1}{20}) \le \tfrac{1}{20}$이다.
   - (ii) $p = 1/10$이면 $pq/(n\varepsilon^2) \le 1/20$인 것은 정확히 $n \ge 720$일 때이고, 따라서 $n \ge 720$이면 $P(|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{20}) \le \tfrac{1}{20}$이다.
5. (주사위의 평균) $T = \{1, \dots, 6\}$이고 $\nu$가 $T$ 위의 균등 분포라 하자. 약한 큰 수의 법칙의 (4)의 곱 확률공간 $(\Omega_n, m_n)$과 좌표 함수 $X_{n,1}, \dots, X_{n,n}$에서
   $$
   P_n\bigl(|\overline{S}_n - \tfrac{7}{2}| \ge \tfrac{1}{2}\bigr) \le \frac{35}{3n}
   $$
   이고, 오른쪽이 $1/20$ 이하인 것은 정확히 $n \ge 234$일 때이다.
:::

:::english
The probability space of $n$ Bernoulli trials with success probability $p$ and the number of successes $k$ are as in the entry on product probability spaces and Bernoulli trials; the proportion of successes $\overline{k} = \tfrac{1}{n} k$ and its estimates are as in the entry on the law of large numbers for Bernoulli trials; and $P(|Y - c| \ge \varepsilon)$ is as in the entry on Chebyshev's inequality. The binomial distribution $b_{n,p}$ and binomial coefficients $C(n, j)$ are as in the entries on Bernoulli and binomial distributions and on binomial coefficients, and $(\Omega_n, m_n)$, $P_n$, $\overline{S}_n$ are as in the entry on the weak law of large numbers. In (1)–(3), $P$ is the probability of that space of Bernoulli trials.

1. (A fair coin $10$ times) If $p = 1/2$, $n = 10$, $\varepsilon = 3/10$, then $\{|\overline{k} - \tfrac{1}{2}| \ge \tfrac{3}{10}\} = \{k \in \{0, 1, 2, 8, 9, 10\}\}$,
   $$
   P\bigl(|\overline{k} - \tfrac{1}{2}| \ge \tfrac{3}{10}\bigr) = \frac{7}{64},
   $$
   and the Chebyshev estimate $pq/(n\varepsilon^2)$ is $5/18$.
2. (A fair coin $20$ times) If $p = 1/2$, $n = 20$, $\varepsilon = 1/4$, then $\{|\overline{k} - \tfrac{1}{2}| \ge \tfrac{1}{4}\} = \{k \in \{0, \dots, 5\}\} \cup \{k \ge 15\}$,
   $$
   P\bigl(|\overline{k} - \tfrac{1}{2}| \ge \tfrac{1}{4}\bigr) = \frac{5425}{131072},
   $$
   and the Chebyshev estimate $pq/(n\varepsilon^2)$ is $1/5$.
3. (Success probability $1/10$) If $p = 1/10$, $n = 10$, $\varepsilon = 1/5$, then $\{|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{5}\} = \{k \ge 3\}$,
   $$
   \begin{aligned}
   &P\bigl(|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{5}\bigr) \\
   &\quad = 1 - \frac{9^{10} + 10 \cdot 9^9 + 45 \cdot 9^8}{10^{10}} \\
   &\quad = \frac{87738533}{1250000000},
   \end{aligned}
   $$
   the Chebyshev estimate $pq/(n\varepsilon^2)$ is $9/40$, and the estimate $1/(4n\varepsilon^2)$, which does not use $p$, is $5/8$.
4. (Number of trials for the proportion of successes) Let $\varepsilon = 1/20$.
   - (i) $1/(4n\varepsilon^2) \le 1/20$ exactly when $n \ge 2000$. Hence if $n \ge 2000$, then $P(|\overline{k} - p| \ge \tfrac{1}{20}) \le \tfrac{1}{20}$ for every $p$ with $0 \le p \le 1$.
   - (ii) If $p = 1/10$, then $pq/(n\varepsilon^2) \le 1/20$ exactly when $n \ge 720$, so if $n \ge 720$ then $P(|\overline{k} - \tfrac{1}{10}| \ge \tfrac{1}{20}) \le \tfrac{1}{20}$.
5. (Average of dice) Let $T = \{1, \dots, 6\}$ and $\nu$ the uniform distribution on $T$. For the product probability spaces $(\Omega_n, m_n)$ and coordinate functions $X_{n,1}, \dots, X_{n,n}$ of (4) of the entry on the weak law of large numbers,
   $$
   P_n\bigl(|\overline{S}_n - \tfrac{7}{2}| \ge \tfrac{1}{2}\bigr) \le \frac{35}{3n},
   $$
   and the right-hand side is at most $1/20$ exactly when $n \ge 234$.
:::

## 직관

체비쇼프 부등식에서 온 어림은 기댓값과 분산만 쓰므로 어떤 분포에도 맞지만, 그만큼 거칩니다. (1)–(3)에서 어림은 실제 확률의 약 $2.5$배, $4.8$배, $3.2$배이고, $p$를 쓰지 않는 어림은 (3)에서 실제 확률의 $8$배가 넘습니다. 그래도 어림이 $1/n$에 비례해 작아진다는 것만으로 큰 수의 법칙이 나오고, "몇 번이면 충분한가"에 대한 확실한 답을 줍니다((4), (5)). 이 답은 충분한 횟수이지 꼭 필요한 횟수가 아닙니다. 실제로는 더 적은 횟수로도 확률이 $1/20$ 이하가 될 수 있습니다.

(4)의 (i)과 (ii)를 견주면 $p$를 알 때의 이득이 보입니다. $p = 1/10$이면 $pq = 9/100$이 $1/4$보다 훨씬 작아서 체비쇼프 어림으로 충분한 횟수가 $2000$에서 $720$으로 줄어듭니다. $p$를 모르면 가장 나쁜 경우인 $p = 1/2$에 맞춰야 합니다.

## 증명

:::idea
$|\overline{k} - p| \ge \varepsilon$을 $|k - np| \ge n\varepsilon$으로 바꾸어 해당하는 $k$의 값을 나열하고, $k$가 이항분포를 따르므로 그 값들의 이항분포 확률을 더한다. 어림과 횟수는 [[law-of-large-numbers-for-bernoulli-trials|베르누이 시행의 큰 수의 법칙]]의 (2)와 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 수를 넣는다.
:::

:::proof
[[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (4)"처럼 쓰고, 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)와 뺄셈·나눗셈의 정의를 쓴다. 아래의 정수 계산은 프로그램으로도 다시 확인했다.

**사건을 $k$로 바꾸기.** $\omega \in \Omega$에서 $\overline{k}(\omega) - p = \tfrac{1}{n}\bigl(k(\omega) - np\bigr)$이고, [[absolute-value|절댓값]]의 (4)와 (1)에 의해 $|\overline{k}(\omega) - p| = \tfrac{1}{n}\,|k(\omega) - np|$이다. $0 < n$이므로 순서의 (6)의 (iv)에 의해 $|\overline{k}(\omega) - p| \ge \varepsilon$인 것은 정확히 $|k(\omega) - np| \ge n\varepsilon$일 때이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (2)의 (ii), (iii)에 의해 $k(\omega)$는 $0$ 이상 $n$ 이하인 정수이고 $k$는 $b_{n,p}$를 따르므로, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $J \subseteq \{0, \dots, n\}$이면
$$
\begin{aligned}
P(k \in J) &= \sum_{j \in J} b_{n,p}(j) \\
&= \sum_{j \in J} C(n, j)\,p^j q^{n - j}
\end{aligned}
$$
이다. 오른쪽은 유한집합 위의 합이다([[sum-of-nonnegative-terms-over-a-set]], [[sum-over-a-finite-set]]).

**(1).** $np = 5$, $n\varepsilon = 3$이고, $0 \le j \le 10$인 정수 $j$ 가운데 $|j - 5| \ge 3$인 것은 $0, 1, 2, 8, 9, 10$이다. $p = q = 1/2$이므로 [[power-of-a-real-number]]의 (2)의 (i)에 의해 $p^j q^{10 - j} = (1/2)^{10} = 1/1024$이다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(10, 0) = 1$, $C(10, 1) = 10$이고, 그 (6)에 의해 $2! \cdot 8! \cdot C(10, 2) = 10!$이므로 $C(10, 2) = 45$이며, 그 (3)에 의해 $C(10, 10) = 1$, $C(10, 9) = 10$, $C(10, 8) = 45$이다. 그래서 확률은 $2(1 + 10 + 45)/1024 = 112/1024 = 7/64$이다. 어림은 $\dfrac{1/4}{10 \cdot 9/100} = \dfrac{1}{4} \cdot \dfrac{10}{9} = \dfrac{5}{18}$이다.

**(2).** $np = 10$, $n\varepsilon = 5$이고, $0 \le j \le 20$인 정수 가운데 $|j - 10| \ge 5$인 것은 $j \le 5$이거나 $j \ge 15$인 것이다. 이항계수의 (2)와 (6)에 의해 $C(20, 0), \dots, C(20, 5)$는 차례로 $1, 20, 190, 1140, 4845, 15504$이고(예: $5! \cdot 15! \cdot C(20, 5) = 20!$에서 $C(20, 5) = \tfrac{20 \cdot 19 \cdot 18 \cdot 17 \cdot 16}{120} = 15504$), 합이 $21700$이다. 그 (3)에 의해 $15 \le j \le 20$에서의 합도 $21700$이다. $p^j q^{20 - j} = 1/2^{20} = 1/1048576$이므로 확률은 $43400/1048576 = 5425/131072$이다. 어림은 $\dfrac{1/4}{20/16} = \dfrac{1}{5}$이다.

**(3).** $np = 1$, $n\varepsilon = 2$이고, $0 \le j \le 10$인 정수 가운데 $|j - 1| \ge 2$인 것은 $j \ge 3$인 것이다($j = 0, 1, 2$이면 $|j - 1| \le 1$). [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(k \ge 3) = 1 - P(k \in \{0, 1, 2\})$이고, $p^j q^{10 - j} = 9^{10 - j}/10^{10}$이므로
$$
\begin{aligned}
&P(k \in \{0, 1, 2\}) \\
&\quad = \frac{9^{10} + 10 \cdot 9^9 + 45 \cdot 9^8}{10^{10}} \\
&\quad = \frac{9298091736}{10000000000}
\end{aligned}
$$
이다($9^8 = 43046721$, $9^9 = 387420489$, $9^{10} = 3486784401$). 그래서 확률은 $701908264/10^{10} = 87738533/1250000000$이다. $pq = 9/100$, $n\varepsilon^2 = 10/25 = 2/5$이므로 어림은 $\tfrac{9}{100} \cdot \tfrac{5}{2} = \tfrac{9}{40}$이고 $1/(4 \cdot \tfrac{2}{5}) = \tfrac{5}{8}$이다.

**(4).** $\varepsilon^2 = 1/400$이다. (i) $1/(4n\varepsilon^2) = 100/n$이고, $0 < n$이므로 순서의 (6)의 (iv)에 의해 $100/n \le 1/20$인 것은 정확히 $2000 \le n$일 때이다. 이때 베르누이 시행의 큰 수의 법칙의 (2)에 의해 모든 $p$에서 $P(|\overline{k} - p| \ge \tfrac{1}{20}) \le 100/n \le 1/20$이다. (ii) $pq = 9/100$이므로 $pq/(n\varepsilon^2) = 36/n$이고, 같은 이유로 $36/n \le 1/20$인 것은 정확히 $720 \le n$일 때이며, 베르누이 시행의 큰 수의 법칙의 (2)의 첫 부등식이 결론을 준다.

**(5).** $(T, \nu)$는 [[uniform-distribution|균등 분포]]의 이산 확률공간이고 $T$가 유한하므로 $\sum_{t \in T} t^2\,\nu(t) < \infty$이다. $t \in T$에서의 값이 $t$인 확률변수는 $(T, \nu)$를 따르고, [[variance-examples|분산의 예]]의 (1)과 [[variance|분산]]의 (5)의 (ii)에 의해 약한 큰 수의 법칙의 (3)의 $\mu$, $v$는 $\mu = 7/2$, $v = 35/12$이다. 약한 큰 수의 법칙의 (4)에 의해 (3)의 가정이 성립하므로 $P_n(|\overline{S}_n - \tfrac{7}{2}| \ge \tfrac{1}{2}) \le \dfrac{35/12}{n/4} = \dfrac{35}{3n}$이다. $35/(3n) \le 1/20$인 것은 정확히 $700 \le 3n$일 때이고, $3 \cdot 233 = 699 < 700 \le 702 = 3 \cdot 234$이므로 정확히 $n \ge 234$일 때이다.
:::

## 확인 질문

:::check[(1)에서 $\varepsilon$을 $2/5$로 바꾸면 정확한 확률과 체비쇼프 어림은 각각 얼마인가?]
$|k - 5| \ge 4$인 $k$는 $0, 1, 9, 10$이므로 정확한 확률은 $2(1 + 10)/1024 = 22/1024 = 11/512$입니다. 어림은 $\dfrac{1/4}{10 \cdot 4/25} = \dfrac{1}{4} \cdot \dfrac{5}{8} = \dfrac{5}{32}$입니다.
:::

:::check[(4)의 (i)에서 오차와 확률을 모두 $1/10$으로 바꾸면 몇 번이면 충분한가?]
$1/(4n\varepsilon^2) = 25/n$이고 $25/n \le 1/10$인 것은 정확히 $n \ge 250$일 때이므로 $250$번이면 충분합니다.
:::
