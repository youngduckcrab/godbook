---
title: 같은 분포일 때의 베리–에센 어림과 그 차수
title_en: The Berry–Esseen Bound for Identically Distributed Summands and Its Order
aliases: [같은 분포의 베리–에센 정리, 베리–에센 어림의 차수, Berry–Esseen theorem for i.i.d. summands, optimality of the order n^(-1/2)]
kind: corollary
field: probability
msc: ["60F05"]
level: undergrad
summary: "셋째 적률이 있고 분산이 0 이 아닌 분포 하나를 따르는 서로 독립인 항 n 개의 표준화한 합과 Φ 의 차는 모든 점에서 (13/2)L/√n 이하이다. L 은 평균에서의 셋째 절대 적률을 표준편차의 세제곱으로 나눈 수이다. 공정한 부호의 합은 1/√n 이라는 차수를 더 낮출 수 없고 상수가 1/√(2π) 이상이어야 함을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, archimedean-property, limit-of-sequence, limit-of-sum-and-product, limits-preserve-inequalities, basic-limits, binomial-coefficient, central-binomial-coefficient-and-wallis, trigonometric-values-and-pi-estimates, properties-of-probability, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, sums-of-random-signs, swapping-one-summand, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, central-limit-theorem, leave-one-out-identity, concentration-inequality-for-sums, berry-esseen-theorem]
proof: full
sources:
  - ref: barbour-chen-stein-magic-method
    loc: "6 The concentration inequality approach, 식 (6.1) p.10"
    checked: original
    note: "출처는 기댓값 0, 둘째 적률 1/n 인 같은 분포의 항에서 |Fₙ(z) − Φ(z)| ≤ Cβn^{−1/2} 로 진술하고 C 의 값을 적지 않는다. 출처의 β = n^{3/2}E|X₁|³ 은 이 항목의 L 이다. 이 항목은 출처의 집중 부등식을 고친 것으로 C 를 13/2 로 잡는다."
  - ref: ross-fundamentals-stein-method
    loc: "1 Introduction, Theorem 1.1 p.2; 3.1 Sum of independent random variables, Theorem 3.2 뒤의 문단 p.10; 3.6 Normal approximation in the Kolmogorov metric, 첫 문단 p.33"
    checked: original
    note: "Theorem 1.1 은 분산이 1 인 항에서 상수 1.88 인 꼴을 증명 없이 진술한다. Theorem 3.2 뒤의 문단은 같은 분포일 때 n^{−1/2} 이 가능한 가장 좋은 차수라고 말하는데, 이것은 바서슈타인 거리에 관한 것이다. (3)과 (4)는 누적분포함수의 차에 관한 것이다. 3.6절의 첫 문단은 표준화한 이항분포에서는 누적분포함수의 차와 바서슈타인 거리가 모두 n^{−1/2} 차수라고 증명 없이 말한다. (3)은 성공 확률이 1/2 인 경우의 아래쪽 어림을 준다."
  - ref: vershynin-berry-esseen
    loc: "식 (0.1) 과 그 뒤의 문장 p.1"
    checked: original
    note: "출처는 식 (0.1)이 분포함수의 고른 수렴과 'the optimal rate O(n^{−1/2})' 를 준다고 적는다. (3)과 (4)의 증명은 공정한 부호의 합이 0 이 될 확률로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간, 확률변수, 분포를 따른다는 것, 서로 독립은 [[discrete-probability-space|이산 확률공간]], [[random-variable-and-its-distribution|확률변수와 그 분포]], [[independent-random-variables|독립인 확률변수]]의 것이다. 표준화한 합은 [[central-limit-theorem|중심극한정리]]의 것이고, 공정한 부호와 $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이며, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

(1)과 (2)에서 $(T, \nu)$는 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $\sum_{t \in T}|t|^3\,\nu(t) < \infty$라 하자. $(T, \nu)$를 따르는 확률변수는 기댓값과 분산이 있다. 그 기댓값 $\mu$와 분산 $v$는 $(T, \nu)$만으로 정해진다. $v > 0$이라 하고 $\sigma = \sqrt{v}$,
$$
L = \frac{1}{\sigma^3}\sum_{t \in T}|t - \mu|^3\,\nu(t)
$$
로 둔다. $L$은 실수이다. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 서로 독립이고 모두 $(T, \nu)$를 따르는 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있다고 하고, 표준화한 합을
$$
W_n = \frac{X_{n,1} + \cdots + X_{n,n} - n\mu}{\sigma\sqrt{n}}
$$
으로 쓴다.

1. (어림) $L \ge 1$이고, 모든 자연수 $n$과 모든 실수 $x$에서
   $$
   \begin{aligned}
   &|P_n(W_n \le x) - \Phi(x)| \\
   &\quad \le \frac{13}{2}\cdot\frac{L}{\sqrt{n}}
   \end{aligned}
   $$
   이다. $n$을 하나로 정하고 그 $n$에서만 확률공간과 확률변수가 있어도 성립한다.
2. (고른 수렴) $\varepsilon > 0$이고 $n \ge \bigl(\frac{13L}{2\varepsilon}\bigr)^2$이면 모든 실수 $x$에서 $|P_n(W_n \le x) - \Phi(x)| \le \varepsilon$이다. 특히 $W_n$은 $\Phi$로 분포수렴한다.
3. (공정한 부호의 합) $k$가 자연수이고 $n = 2k$이며 $T_n$이 이산 확률공간 위의 서로 독립인 공정한 부호 $n$개의 합이면 $L = 1$이고
   $$
   \begin{aligned}
   &P(T_n \le 0) - \Phi(0) \\
   &= \frac{C(2k, k)}{2\cdot 4^k} \ge \frac{1}{\sqrt{2\pi(n + 1)}}
   \end{aligned}
   $$
   이다. 또 $k$번째 항이 $\sqrt{2k}\cdot\frac{C(2k, k)}{2\cdot 4^k}$인 수열은 $\frac{1}{\sqrt{2\pi}}$로 수렴한다.
4. (차수와 상수의 한계) 수열 $(c_k)$가 있어, 모든 자연수 $k$와 (3)과 같은 모든 $T_{2k}$, 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{T_{2k}}{\sqrt{2k}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{c_k}{\sqrt{2k}}
   \end{aligned}
   $$
   이면 $(c_k)$는 $0$으로 수렴하지 않는다. $(c_k)$가 상수 $C$이면 $C \ge \frac{1}{\sqrt{2\pi}}$이다. 따라서 (1)에서 $\frac{13}{2}$를 $\frac{1}{\sqrt{2\pi}}$보다 작은 상수로 바꾼 부등식은 모든 $(T, \nu)$와 모든 $n$에서 성립하지는 않는다.
:::

:::english
Discrete probability spaces, random variables, following a distribution and mutual independence are those of the corresponding entries. The standardized sum is that of the entry on the central limit theorem, fair random signs and $|X|^3$ are those of the entry on sums of random signs, and $\Phi$ is the standard normal cumulative distribution function.

In (1) and (2) let $(T, \nu)$ be a discrete probability space with $T \subseteq \mathbb{R}$ and $\sum_{t \in T}|t|^3\,\nu(t) < \infty$. A random variable following $(T, \nu)$ has an expectation $\mu$ and a variance $v$, and these are determined by $(T, \nu)$. Suppose $v > 0$ and put $\sigma = \sqrt{v}$,
$$
L = \frac{1}{\sigma^3}\sum_{t \in T}|t - \mu|^3\,\nu(t),
$$
a real number. For each natural number $n$ let a discrete probability space $(\Omega_n, m_n)$ and mutually independent random variables $X_{n,1}, \dots, X_{n,n}$ on it, all following $(T, \nu)$, be given, and write the standardized sum as
$$
W_n = \frac{X_{n,1} + \cdots + X_{n,n} - n\mu}{\sigma\sqrt{n}}.
$$

1. (The estimate) $L \ge 1$, and for every natural number $n$ and every real $x$
   $$
   \begin{aligned}
   &|P_n(W_n \le x) - \Phi(x)| \\
   &\quad \le \frac{13}{2}\cdot\frac{L}{\sqrt{n}}.
   \end{aligned}
   $$
   This also holds for a single $n$ when the space and the random variables are given only for that $n$.
2. (Uniform convergence) If $\varepsilon > 0$ and $n \ge \bigl(\frac{13L}{2\varepsilon}\bigr)^2$, then $|P_n(W_n \le x) - \Phi(x)| \le \varepsilon$ for every real $x$. In particular $W_n$ converges in distribution to $\Phi$.
3. (Sums of fair random signs) Let $k$ be a natural number, $n = 2k$, and let $T_n$ be the sum of $n$ mutually independent fair random signs on a discrete probability space. Then $L = 1$ and
   $$
   \begin{aligned}
   &P(T_n \le 0) - \Phi(0) \\
   &= \frac{C(2k, k)}{2\cdot 4^k} \ge \frac{1}{\sqrt{2\pi(n + 1)}}.
   \end{aligned}
   $$
   Moreover the sequence with $k$-th term $\sqrt{2k}\cdot\frac{C(2k, k)}{2\cdot 4^k}$ converges to $\frac{1}{\sqrt{2\pi}}$.
4. (Limits on the order and the constant) Suppose $(c_k)$ is a sequence such that for every natural number $k$, every $T_{2k}$ as in (3) and every real $x$
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{T_{2k}}{\sqrt{2k}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{c_k}{\sqrt{2k}}.
   \end{aligned}
   $$
   Then $(c_k)$ does not converge to $0$. If $(c_k)$ is a constant $C$, then $C \ge \frac{1}{\sqrt{2\pi}}$. Hence the inequality in (1) with $\frac{13}{2}$ replaced by a constant smaller than $\frac{1}{\sqrt{2\pi}}$ does not hold for all $(T, \nu)$ and all $n$.
:::

## 직관

같은 분포를 따르는 항 $n$개를 표준화하면 항 하나의 크기는 $1/\sqrt{n}$ 정도입니다. 셋째 거듭제곱은 $1/(n\sqrt{n})$이고 이것이 $n$개 있으므로 $\beta$는 $L/\sqrt{n}$입니다. 그래서 차의 어림은 $1/\sqrt{n}$의 상수배입니다. $L$은 분포의 모양만으로 정해지고, 값을 옮기거나 같은 배수로 늘려도 달라지지 않습니다. 드물게 평균에서 멀리 벗어나는 값이 있으면 커질 수 있습니다. 성공 확률이 $0$에 가까운 베르누이 시행이 그렇습니다.

분포가 같으면 [[concentration-inequality-for-sums|합의 집중 부등식]]의 더 나은 꼴 (2)를 쓸 수 있어 상수가 $8$에서 $\frac{13}{2}$으로 줄어듭니다.

$1/\sqrt{n}$보다 빠른 어림은 기대할 수 없습니다. 공정한 부호 $n$개의 합은 $n$이 짝수일 때 $0$을 꽤 큰 확률로 갖고, 그 확률은 $1/\sqrt{n}$의 상수배입니다. 누적분포함수는 $0$에서 그만큼 뛰는데 $\Phi$는 뛰지 않습니다. 대칭 때문에 뛰는 폭의 정확히 반이 $x = 0$에서의 차입니다. 연속인 함수로는 이 뛰는 폭의 반보다 가까이 갈 수 없습니다.

## 증명

:::idea
$\xi_i = (X_{n,i} - \mu)/(\sigma\sqrt{n})$으로 두면 $\beta = L/\sqrt{n}$이다. 같은 분포의 집중 부등식을 항등식의 (6)에 넣는다. 차수의 한계는 부호의 합의 대칭과 가운데 이항계수의 어림으로 보인다.
:::

:::hint
집중 부등식의 (2)는 $a_0 = 1$, $b_0 = \beta$로 항등식의 (6)의 가정을 채웁니다.
:::

:::hint
$-\zeta_1, \dots, -\zeta_n$도 서로 독립인 공정한 부호입니다. 그래서 $P(T_n < 0) = P(T_n > 0)$입니다.
:::

:::proof
**준비.** $X$가 $(T, \nu)$를 따르는 확률변수이면 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (i)에 의해 $\mathbb{E}(|X|^3) = \sum_{t \in T}|t|^3\nu(t) < \infty$이고, [[swapping-one-summand|합의 한 항 바꾸기]]의 (4)에 의해 $X$의 분산이 있다. [[variance|분산]]의 (5)의 (ii)에 의해 $\mu$와 $v$는 $(T, \nu)$만으로 정해진다. [[berry-esseen-theorem|베리–에센 정리]]의 (2)의 마지막 문장에 의해 $\mathbb{E}(|X - \mu|^3) < \infty$이고, 분포로 구하는 기댓값의 (4)의 (i)에 의해 $L = \mathbb{E}(|X - \mu|^3)/\sigma^3$이다. 합의 한 항 바꾸기의 (4)를 $Y = X - \mu$에 쓰면 $\sigma^3 \le \mathbb{E}(|X - \mu|^3)$이므로 $L \ge 1$이다.

**1의 증명.** $n$을 고정하고 $\xi_i = (X_{n,i} - \mu)/(\sigma\sqrt{n})$으로 두자. 독립인 확률변수의 (4)의 (ii)에 의해 서로 독립이고, 확률변수와 그 분포의 (5)의 (ii)와 (6)에 의해 모두 같은 분포를 갖는다. $\mathbb{E}(\xi_i) = 0$, $\mathbb{E}(\xi_i^2) = \frac{1}{n}$이므로 둘째 적률의 합은 $1$이다. [[leave-one-out-identity|하나를 뺀 합으로 쓴 항등식]]의 독립 합의 가정이 성립하고, $W = W_n$이며
$$
\beta = n\cdot\frac{\mathbb{E}(|X_{n,1} - \mu|^3)}{\sigma^3\,n\sqrt{n}} = \frac{L}{\sqrt{n}}
$$
이다. 집중 부등식의 (2)에 의해, $t \le t'$이면 $P_n(t \le W - \xi_i \le t') \le (t' - t) + \beta$이다. 항등식의 (6)을 $a_0 = 1$, $b_0 = \beta$에 쓰면
$$
\begin{aligned}
&|P_n(W_n \le x) - \Phi(x)| \\
&\le 2\Bigl(1 + \frac{\sqrt{2\pi}}{4} + 1\Bigr)\beta + \beta \\
&= \Bigl(5 + \frac{\sqrt{2\pi}}{2}\Bigr)\beta
\end{aligned}
$$
이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $2\pi < \frac{32}{5} < 9$이므로 $\sqrt{2\pi} < 3$이고, 괄호 안의 수는 $\frac{13}{2}$보다 작다.

**2의 증명.** [[archimedean-property|아르키메데스 성질]]에 의해 그런 자연수 $n$이 있다. $n \ge \bigl(\frac{13L}{2\varepsilon}\bigr)^2$이면 $\sqrt{n} \ge \frac{13L}{2\varepsilon}$이므로 (1)의 오른쪽은 $\varepsilon$ 이하이다. 조건을 만족하는 $n$보다 큰 자연수도 조건을 만족하므로 [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)에 의해 $W_n$은 $\Phi$로 분포수렴한다.

**3의 증명.** $T_n = \zeta_1 + \cdots + \zeta_n$이라 하자. 공정한 부호는 기댓값이 $0$이고 $|\zeta_i|$의 값은 확률 $1$로 $1$이므로 분산과 셋째 절대 적률이 모두 $1$이고 $L = 1$이다. $-\zeta_1, \dots, -\zeta_n$도 서로 독립인 공정한 부호이므로, 독립인 확률변수의 (6)의 (ii)에 의해 두 열의 결합 함수는 같은 곱 확률공간을 따르고, 확률변수와 그 분포의 (5)의 (ii)와 (6)에 의해 $T_n$과 $-T_n$은 같은 분포를 갖는다. 따라서 $P(T_n < 0) = P(T_n > 0)$이고, 세 사건 $\{T_n < 0\}$, $\{T_n = 0\}$, $\{T_n > 0\}$의 확률의 합이 $1$이므로
$$
\begin{aligned}
&P(T_n \le 0) \\
&= P(T_n < 0) + P(T_n = 0) \\
&= \frac{1}{2} + \frac{1}{2}P(T_n = 0)
\end{aligned}
$$
이다. $\Phi(0) = \frac12$이고(표준정규 누적함수의 (3)) 공정한 부호의 합의 (4)에 의해 $P(T_{2k} = 0) = C(2k, k)/4^k$이므로 첫째 등식이 나온다. [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)에 의해
$$
\begin{aligned}
\frac{C(2k, k)}{2\cdot 4^k} &\ge \frac{1}{2\sqrt{\pi(k + \frac12)}} \\
&= \frac{1}{\sqrt{2\pi(2k + 1)}}
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $\sqrt{k}\,C(2k, k)/4^k$은 $\frac{1}{\sqrt{\pi}}$로 수렴하고
$$
\begin{aligned}
&\sqrt{2k}\cdot\frac{C(2k, k)}{2\cdot 4^k} \\
&\quad = \frac{1}{\sqrt{2}}\cdot\sqrt{k}\cdot\frac{C(2k, k)}{4^k}
\end{aligned}
$$
이므로, [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 극한은 $\frac{1}{\sqrt{2\pi}}$이다.

**4의 증명.** 공정한 부호의 합의 (5)에 의해 모든 $k$에서 (3)과 같은 $T_{2k}$가 있다. $x = 0$에서의 부등식에 $\sqrt{2k}$를 곱하면 (3)에 의해
$$
\sqrt{2k}\cdot\frac{C(2k, k)}{2\cdot 4^k} \le c_k
$$
이다. 왼쪽의 수열은 양수 $\frac{1}{\sqrt{2\pi}}$로 수렴한다. $(c_k)$가 수렴하면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 그 극한은 $\frac{1}{\sqrt{2\pi}}$ 이상이므로 $0$이 아니다. $c_k = C$이면 $C \ge \frac{1}{\sqrt{2\pi}}$이다. (1)의 $\frac{13}{2}$를 상수 $C$로 바꾼 부등식이 늘 성립한다면, 공정한 부호의 합은 $L = 1$, $W_n = T_n/\sqrt{n}$인 경우이므로 $C \ge \frac{1}{\sqrt{2\pi}}$이다.
:::

## 예시와 반례

:::example[성공 확률이 10분의 1 인 베르누이 시행]
성공 확률 $p$가 $0 < p < 1$이고 $q = 1 - p$이면, 성공이면 $1$, 실패이면 $0$인 확률변수에서 $\mu = p$, $\sigma^2 = pq$이고 $\mathbb{E}(|X - p|^3) = pq^3 + qp^3 = pq(p^2 + q^2)$이므로
$$
L = \frac{p^2 + q^2}{\sqrt{pq}}
$$
입니다. $p = \frac12$이면 $L = 1$이고, $p = \frac{1}{10}$이면 $L = \frac{0.82}{0.3}$이어서 약 $2.73$입니다. $n = 900$에서 (1)의 오른쪽은 $p = \frac12$일 때 약 $0.217$, $p = \frac{1}{10}$일 때 약 $0.592$입니다. $p = \frac{1}{10}$, $n = 900$일 때 실제 차의 최댓값은 약 $0.028$입니다.
:::

:::example[짝수 개의 부호에서 본 실제 차]
$\sqrt{n}\,(P(T_n \le 0) - \Phi(0))$의 값은 $n = 10$에서 약 $0.3891$, $n = 100$에서 약 $0.3979$, $n = 1000$에서 약 $0.3988$이고 극한 $1/\sqrt{2\pi}$은 약 $0.3989$입니다. (1)이 주는 상수 $6.5$와는 열여섯 배쯤 차이가 납니다. 이 강의는 두 수 사이의 어느 상수까지 줄일 수 있는지 다루지 않습니다.
:::

:::counterexample[x = 0 한 점에서의 빠른 어림]
(4)는 모든 짝수 $n$과 모든 $x$를 함께 볼 때의 말입니다. $n$이 홀수이면 $T_n$은 $0$을 값으로 갖지 않고, 대칭에 의해 $P(T_n \le 0) = \frac12 = \Phi(0)$이어서 $x = 0$에서의 차가 $0$입니다. 한 점에서의 차가 $1/\sqrt{n}$보다 훨씬 작을 수는 있습니다.
:::

## 확인 질문

:::check[X 를 aX + b 로 바꾸면(a ≠ 0) L 은 어떻게 되는가?]
달라지지 않습니다. 평균에서의 차가 $a$배가 되므로 셋째 절대 적률은 $|a|^3$배, 표준편차는 $|a|$배가 되어 비가 그대로입니다. 단위를 바꾸거나 값을 옮기는 것은 (1)의 어림에 영향을 주지 않습니다.
:::

:::check[셋째 적률이 없는 분포에서 (1)은 무엇을 말하는가?]
아무것도 말하지 않습니다. $L$이 정해지지 않습니다. 분산만 있으면 [[central-limit-theorem|중심극한정리]]에 의해 $W_n$은 여전히 $\Phi$로 분포수렴하지만, 차가 $1/\sqrt{n}$의 상수배 이하인지는 이 항목으로 알 수 없습니다.
:::
