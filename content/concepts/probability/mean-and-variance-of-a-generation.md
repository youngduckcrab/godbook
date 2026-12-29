---
title: 세대의 크기의 평균과 분산
title_en: Mean and Variance of a Generation Size
aliases: [분기과정의 평균, 자손 수의 평균, 분기과정의 분산, mean and variance of a branching process, offspring mean]
kind: theorem
field: probability
msc: ["60J80"]
level: undergrad
summary: "분기과정의 n세대의 크기의 평균은 자손 수의 평균의 n제곱이다. 자손 수의 제곱의 평균이 유한하면 분산도 식으로 구한다. 평균이 무한한 자손 분포에서도 평균의 식은 0 이상인 확장된 실수의 등식으로 성립한다."
requires: [galton-watson-process, markov-chain-on-countable-states, expectation-on-a-path-space, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, expectation, variance, markov-inequality-for-random-variables, geometric-series, geometric-sequence-limit, mathematical-induction]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "3.2절, Theorem 3.2.2 (p.39), 6.7절 Example 6.7.2 (p.93)"
    checked: original
    note: "Theorem 3.2.2 가 (2)와 (3)이다. 출처는 생성함수의 s = 1 에서의 일계와 이계 도함수로 점화식을 얻는다. 이 항목은 도함수를 쓰지 않고 지금의 크기로 나누어 셈하므로 평균이 무한한 경우도 (2)에 들어온다. Example 6.7.2 에 지금의 크기가 주어졌을 때 다음 세대의 평균이 Z_n μ 라는 계산이 있고 (1)의 첫 등식이 이것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, 식 (10.5) 뒤의 계산 (p.383)"
    checked: original
    note: "출처는 h_{n+1}(z) = h_n(h(z)) 를 미분해 n세대의 평균이 mⁿ 임을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자손 분포 $\rho$, 갈톤–왓슨 분기과정 $(Z_n)$과 그 확률 $P_i$, 전이함수 $p$는 [[galton-watson-process|갈톤–왓슨 분기과정]]의 것이고, 기댓값 $\mathbb{E}_i$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이다. 값이 $0$ 이상인 유한 시각의 함수의 기댓값은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 뜻으로 $\infty$일 수 있다. $[0, \infty]$의 계산은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의 것이고 $0 \cdot \infty = 0$이다. $c \in [0, \infty]$에 대하여 $c^0 = 1$로 두고, $n \ge 1$이면 $\infty^n = \infty$로 둔다.

**자손 수의 평균과 분산.** 자손 분포 $\rho$에 대하여
$$
m_\rho = \sum_{k \ge 0} k\,\rho(k) \in [0, \infty]
$$
를 자손 수의 **평균**이라 한다. $\sum_{k \ge 0} k^2 \rho(k) < \infty$일 때 $m_\rho$는 실수이고
$$
\sigma_\rho^2 = \sum_{k \ge 0} k^2 \rho(k) - m_\rho^2
$$
을 자손 수의 **분산**이라 한다. 이것들은 이산 확률공간 $(\mathbb{Z}_{\ge 0}, \rho)$ 위의 확률변수 $X(k) = k$의 [[expectation|기댓값]]과 [[variance|분산]]이다.

다음이 성립한다. $i$, $n$은 $0$ 이상인 정수이다.

1. (한 걸음) $[0, \infty]$에서 $\sum_{j \ge 0} j\,p(i, j) = i\,m_\rho$이다. $\sum_{k \ge 0} k^2 \rho(k) < \infty$이면 $\sum_{j \ge 0} j^2 p(i, j) = i\,\sigma_\rho^2 + i^2 m_\rho^2$이다.
2. (평균) $[0, \infty]$에서 $\mathbb{E}_i(Z_n) = i\,m_\rho^n$이다. 따라서 $m_\rho < \infty$이면 $Z_n$은 모든 $P_i$에 대하여 적분가능하다.
3. (분산) $\sum_{k \ge 0} k^2 \rho(k) < \infty$이면 $\mathbb{E}_i(Z_n^2) < \infty$이고, $V_{i,n} = \mathbb{E}_i\bigl((Z_n - i\,m_\rho^n)^2\bigr)$이라 하면 $V_{i,n} = \mathbb{E}_i(Z_n^2) - i^2 m_\rho^{2n}$이며 $V_{i,0} = 0$이고 $n \ge 1$에서
   $$
   \begin{aligned}
   &V_{i,n} = i\,\sigma_\rho^2\,m_\rho^{n-1} \\
   &\quad \cdot (1 + m_\rho + \dots + m_\rho^{n-1})
   \end{aligned}
   $$
   이다. 곧 $m_\rho = 1$이면 $V_{i,n} = i\,n\,\sigma_\rho^2$이고, $m_\rho \ne 1$이면
   $$
   V_{i,n} = i\,\sigma_\rho^2\,m_\rho^{n-1}\,\frac{m_\rho^n - 1}{m_\rho - 1}
   $$
   이다.
4. (평균으로 나눈 크기) $\sum_{k \ge 0} k^2 \rho(k) < \infty$이고 $m_\rho > 1$이면 모든 $n$에서
   $$
   \begin{aligned}
   &\mathbb{E}_1\bigl((Z_n / m_\rho^n)^2\bigr) \\
   &\quad \le 1 + \frac{\sigma_\rho^2}{m_\rho(m_\rho - 1)}
   \end{aligned}
   $$
   이다.
5. (살아 있을 확률의 위쪽 한계) $[0, \infty]$에서 $P_i(Z_n > 0) \le i\,m_\rho^n$이다. $m_\rho < 1$이면 $P_i(Z_n > 0)$은 $0$으로 수렴한다.
:::

:::english
The offspring distribution $\rho$, the Galton–Watson branching process $(Z_n)$ with its probabilities $P_i$, and the transition function $p$ are as in the entry on the Galton–Watson branching process, and the expectations $\mathbb{E}_i$ are as in the entry on Markov chains on countably many states. The expectation of a nonnegative function of finitely many times may be $\infty$, in the sense of the entry on expectation on a path space. Computation in $[0, \infty]$ is as in the entry on extended nonnegative reals, with $0 \cdot \infty = 0$. For $c \in [0, \infty]$ we put $c^0 = 1$, and $\infty^n = \infty$ for $n \ge 1$.

**Mean and variance of the number of offspring.** For an offspring distribution $\rho$,
$$
m_\rho = \sum_{k \ge 0} k\,\rho(k) \in [0, \infty]
$$
is called the **mean** number of offspring. If $\sum_{k \ge 0} k^2 \rho(k) < \infty$, then $m_\rho$ is a real number and
$$
\sigma_\rho^2 = \sum_{k \ge 0} k^2 \rho(k) - m_\rho^2
$$
is called the **variance** of the number of offspring. These are the expectation and the variance of the random variable $X(k) = k$ on the discrete probability space $(\mathbb{Z}_{\ge 0}, \rho)$.

The following hold. Here $i$, $n$ are nonnegative integers.

1. (One step) In $[0, \infty]$, $\sum_{j \ge 0} j\,p(i, j) = i\,m_\rho$. If $\sum_{k \ge 0} k^2 \rho(k) < \infty$, then $\sum_{j \ge 0} j^2 p(i, j) = i\,\sigma_\rho^2 + i^2 m_\rho^2$.
2. (Mean) In $[0, \infty]$, $\mathbb{E}_i(Z_n) = i\,m_\rho^n$. Hence if $m_\rho < \infty$, then $Z_n$ is integrable with respect to every $P_i$.
3. (Variance) If $\sum_{k \ge 0} k^2 \rho(k) < \infty$, then $\mathbb{E}_i(Z_n^2) < \infty$, and with $V_{i,n} = \mathbb{E}_i\bigl((Z_n - i\,m_\rho^n)^2\bigr)$ we have $V_{i,n} = \mathbb{E}_i(Z_n^2) - i^2 m_\rho^{2n}$, $V_{i,0} = 0$, and for $n \ge 1$
   $$
   \begin{aligned}
   &V_{i,n} = i\,\sigma_\rho^2\,m_\rho^{n-1} \\
   &\quad \cdot (1 + m_\rho + \dots + m_\rho^{n-1}).
   \end{aligned}
   $$
   That is, $V_{i,n} = i\,n\,\sigma_\rho^2$ if $m_\rho = 1$, and if $m_\rho \ne 1$
   $$
   V_{i,n} = i\,\sigma_\rho^2\,m_\rho^{n-1}\,\frac{m_\rho^n - 1}{m_\rho - 1}.
   $$
4. (Size divided by the mean) If $\sum_{k \ge 0} k^2 \rho(k) < \infty$ and $m_\rho > 1$, then for all $n$
   $$
   \begin{aligned}
   &\mathbb{E}_1\bigl((Z_n / m_\rho^n)^2\bigr) \\
   &\quad \le 1 + \frac{\sigma_\rho^2}{m_\rho(m_\rho - 1)}.
   \end{aligned}
   $$
5. (Upper bound for the probability of being alive) In $[0, \infty]$, $P_i(Z_n > 0) \le i\,m_\rho^n$. If $m_\rho < 1$, then $P_i(Z_n > 0)$ converges to $0$.
:::

## 직관

한 사람이 평균 $m_\rho$명의 자손을 남기면 $i$명은 평균 $i\,m_\rho$명을 남깁니다. 그래서 세대마다 평균이 $m_\rho$배가 되고, $n$세대 뒤에는 이자를 원금에 더해 가는 예금처럼 $m_\rho^n$배가 됩니다. 예금과 다른 점은 이것이 평균일 뿐이라는 것입니다. 실제 크기는 우연히 $0$이 될 수 있고, 한 번 $0$이 되면 아무리 큰 배수를 곱해도 $0$입니다.

분산은 두 군데에서 생깁니다. 하나는 지금 있는 사람들이 남기는 자손 수의 우연이고 지금의 크기에 비례합니다. 다른 하나는 지금까지 쌓인 흔들림이고 다음 세대에서 $m_\rho^2$배가 됩니다. $m_\rho > 1$이면 표준편차도 평균과 같은 빠르기로 자라므로, 평균으로 나눈 크기의 흔들림은 (4)처럼 유계로 남습니다. $m_\rho = 1$이면 평균은 늘 $1$인데 분산은 세대의 수에 비례해 커집니다.

## 증명

:::idea
$Z_n = k$일 때 $Z_{n+1}$의 평균과 제곱의 평균은 $k$의 일차식과 이차식이다. 이것을 $k$에 대하여 더하면 점화식이 나온다.
:::

:::hint
합성곱 $u * v$의 평균은 $\sum_{a,b} (a + b)\,u(a)\,v(b)$이고, 제곱의 평균은 $(a + b)^2 = a^2 + 2ab + b^2$으로 나눈다.
:::

:::hint
(3)의 점화식은 $V_{i,n+1} = i\,\sigma_\rho^2\,m_\rho^n + m_\rho^2\,V_{i,n}$이다.
:::

:::proof
[[galton-watson-process|갈톤–왓슨 분기과정]]을 "분기과정", [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]를 "연쇄"로 쓴다. $m_\rho$와 $\sigma_\rho^2$이 $X$의 기댓값과 분산이라는 것은 정의와 [[variance|분산]]의 (1)의 (i), (2)이다. $m = m_\rho$, $\sigma^2 = \sigma_\rho^2$으로 줄여 쓴다.

**(1)** 분포 $u$의 평균을 $M(u) = \sum_j j\,u(j)$, 제곱의 평균을 $Q(u) = \sum_j j^2 u(j)$로 쓰자. 분기과정의 (1)의 (ii)에서 $F(j) = j$로 두면, $u$, $v$의 값의 합이 $1$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (4)에 의해 $M(u * v) = M(u) + M(v)$이다. $M(\rho^{*0}) = 0$이므로 $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $M(\rho^{*i}) = i\,m$이다. $i = 0$이고 $m = \infty$이면 양쪽이 모두 $0$이다.

$Q(\rho) < \infty$라 하자. $F(j) = j^2$으로 두면 $Q(u * v) = Q(u) + 2M(u)\,M(v) + Q(v)$이다. $Q(\rho) = \sigma^2 + m^2$이므로, $Q(\rho^{*i}) = i\sigma^2 + i^2 m^2$이면
$$
\begin{aligned}
&Q(\rho^{*(i+1)}) \\
&= i\sigma^2 + i^2 m^2 + 2i\,m^2 + \sigma^2 + m^2 \\
&= (i + 1)\sigma^2 + (i + 1)^2 m^2
\end{aligned}
$$
이고 $i = 0$에서도 성립한다.

**(2)** 연쇄의 (3)의 (ii)에 의해 $\mathbb{E}_i(Z_n) = \sum_j j\,p_n(i, j)$이다. $n = 0$이면 $i$이다. $p_{n+1}(i, j) = \sum_k p_n(i, k)\,p(k, j)$와 (1), 같은 합의 항목의 (9)와 (4)에 의해
$$
\begin{aligned}
\mathbb{E}_i(Z_{n+1}) &= \sum_{k \ge 0} p_n(i, k)\,k\,m \\
&= m\,\mathbb{E}_i(Z_n)
\end{aligned}
$$
이므로 $n$에 대한 귀납법으로 $\mathbb{E}_i(Z_n) = i\,m^n$이다. $m = \infty$일 때에도 $m \cdot (i\,m^n) = i\,m^{n+1}$이 $i = 0$과 $i \ge 1$에서 모두 성립한다. 마지막 문장은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (1)의 (i)이다.

**(3)** 같은 계산에서 $\mathbb{E}_i(Z_0^2) = i^2$이고 $\mathbb{E}_i(Z_{n+1}^2) = \sigma^2\,\mathbb{E}_i(Z_n) + m^2\,\mathbb{E}_i(Z_n^2)$이므로 귀납법으로 모두 유한하다. $P_i$에 대한 $Z_n$의 기댓값과 제곱의 기댓값은 이산 확률공간 $(\mathbb{Z}_{\ge 0}, p_n(i, \cdot))$에서 셈한 것과 같으므로 분산의 (2)에 의해 $V_{i,n} = \mathbb{E}_i(Z_n^2) - i^2 m^{2n}$이다. $V_{i,0} = 0$이고
$$
\begin{aligned}
V_{i,n+1} &= i\,\sigma^2 m^n + m^2\,\mathbb{E}_i(Z_n^2) \\
&\qquad - i^2 m^{2n+2} \\
&= i\,\sigma^2 m^n + m^2\,V_{i,n}
\end{aligned}
$$
이다. $n = 0$을 넣으면 $V_{i,1} = i\,\sigma^2$이고, $n \ge 1$에서 진술의 식이 성립하면
$$
\begin{aligned}
&V_{i,n+1} \\
&= i\,\sigma^2 m^n \\
&\qquad + i\,\sigma^2 m^{n+1}(1 + \dots + m^{n-1}) \\
&= i\,\sigma^2 m^n (1 + m + \dots + m^n)
\end{aligned}
$$
이다. $m \ne 1$이면 $1 + \dots + m^{n-1} = \frac{m^n - 1}{m - 1}$이다([[geometric-series|등비급수]]의 (1)).

**(4)** $n = 0$이면 왼쪽은 $1$이다. $n \ge 1$이면 (3)에 의해
$$
\begin{aligned}
\frac{\mathbb{E}_1(Z_n^2)}{m^{2n}} &= 1 + \frac{V_{1,n}}{m^{2n}} \\
&= 1 + \frac{\sigma^2 (1 - m^{-n})}{m(m - 1)}
\end{aligned}
$$
이고 $0 < m^{-n} < 1$이다.

**(5)** $Z_n$의 값은 $0$ 이상인 정수이므로 $Z_n > 0$이면 $Z_n \ge 1$이다. [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)을 $(\mathbb{Z}_{\ge 0}, p_n(i, \cdot))$에 쓰면 $P_i(Z_n > 0) \le \mathbb{E}_i(Z_n) = i\,m^n$이다. $0 \le m < 1$이면 오른쪽이 $0$으로 수렴한다([[geometric-sequence-limit|등비수열의 극한]]).
:::

## 예시와 반례

:::example[평균이 1 보다 조금 큰 집안]
$\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$이면 $m_\rho = \tfrac{7}{6}$이고 $\sigma_\rho^2 = \tfrac{13}{6} - \tfrac{49}{36} = \tfrac{29}{36}$입니다. 한 명에서 시작한 둘째 세대의 평균은 $\tfrac{49}{36}$이고 분산은 $\tfrac{29}{36} \cdot \tfrac{7}{6} \cdot \bigl(1 + \tfrac{7}{6}\bigr) = \tfrac{2639}{1296}$입니다. 평균은 약 $1.36$, 분산은 약 $2.04$입니다.
:::

:::example[자손 수의 평균이 무한한 경우]
$\rho(0) = \tfrac{1}{2}$이고 $k \ge 1$에서 $\rho(k) = \tfrac{1}{2k(k+1)}$이면 $\sum_{k \ge 1} \tfrac{1}{k(k+1)} = 1$이므로 $\rho$는 분포입니다. $m_\rho = \sum_{k \ge 1} \tfrac{1}{2(k+1)} = \infty$이고, (2)에 의해 $n \ge 1$이면 $\mathbb{E}_1(Z_n) = \infty$입니다. 그래도 $Z_n$의 값은 언제나 유한하고, $P_1(Z_1 = 0) = \tfrac{1}{2}$입니다.
:::

:::counterexample[평균은 그대로인데 비어 가는 집안]
$\rho(0) = \rho(2) = \tfrac{1}{2}$이면 $m_\rho = 1$이므로 모든 세대의 평균이 $1$입니다. 그렇다고 늘 한 명쯤 있는 것은 아닙니다. $f(s) = \tfrac{1}{2} + \tfrac{1}{2}s^2$이므로 비어 있을 확률은 차례로 $\tfrac{1}{2}$, $\tfrac{5}{8}$, $\tfrac{89}{128}$로 커집니다. 분산은 $\sigma_\rho^2 = 1$이므로 $n$세대에 $n$입니다. 드물게 살아남은 집안이 커서 평균을 지탱합니다.
:::

## 확인 질문

:::check[$\rho$가 $\rho(0) = \tfrac{3}{4}$, $\rho(2) = \tfrac{1}{4}$이면 백 명에서 시작해 $20$세대까지 살아 있을 확률은 $\tfrac{1}{1000}$보다 작은가?]
그렇습니다. $m_\rho = \tfrac{1}{2}$이므로 (5)에 의해 그 확률은 $100 \cdot 2^{-20} = \tfrac{100}{1048576}$ 이하이고, 이것은 $\tfrac{1}{10000}$보다 작습니다.
:::

:::check[$\sigma_\rho^2 = 0$이면 $\rho$는 어떤 분포인가?]
분산이 $0$이면 자손의 수는 확률 $1$로 평균과 같으므로 $m_\rho$는 $0$ 이상인 정수 $d$이고 $\rho(d) = 1$입니다. 이때 $Z_n$은 거의 확실히 $i\,d^n$이고 (3)의 식도 모두 $0$입니다. $d = 0$이면 $n \ge 1$에서 $Z_n = 0$입니다.
:::
