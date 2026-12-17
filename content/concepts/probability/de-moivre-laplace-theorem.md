---
title: 드무아브르–라플라스 정리
title_en: de Moivre–Laplace Theorem
aliases: [드무아브르 라플라스 정리, 이항확률의 합의 극한, 베르누이 시행의 극한 정리, "Σ b_{n,p}(k) → Φ(b) − Φ(a)", de Moivre–Laplace theorem, integral de Moivre–Laplace theorem]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "0 < p < 1, a < b 이면 (k − np)/√(npq) 가 a 와 b 사이에 드는 k 에 대한 이항확률 b_{n,p}(k) 의 합은 n 이 커질 때 Φ(b) − Φ(a) 로 수렴한다. √(npq) ≥ 2 max(|a|, |b|) 이면 그 합과 Φ(b) − Φ(a) 의 차를 국소 극한 정리의 어림과 격자 합의 어림으로 상수를 밝혀 누를 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, exponential-function, laws-of-exponential-function, floor-function, sequence, limit-of-sequence, subset-of-finite-set, sum-over-a-finite-set, binomial-distribution, standard-normal-density, standard-normal-cumulative-function, local-de-moivre-laplace-theorem, binomial-sums-as-riemann-sums]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 p.330 (prob.txt 16687–16693줄)과 그 뒤 문단 p.330 (16697–16699줄); 같은 절, Approximation of Binomial Probabilities 소절의 1/2 보정 p.330–332 (16712–16769줄, 사이에 Figure 9.4)와 Example 9.2 p.332 (16776–16798줄); 9.1절 연습문제 1 p.338 (17052–17058줄); 3.2절 Table 3.8 p.99 (5063–5075줄)"
    checked: original
    note: "출처 Theorem 9.2 는 S_n 이 성공 확률 p 인 n 번의 베르누이 시행의 성공 횟수이고 a, b 가 고정된 실수이면 lim P(a ≤ (S_n − np)/√(npq) ≤ b) = ∫_a^b φ(x) dx 라고 진술하고 'Central Limit Theorem for Bernoulli Trials' 라 부른다(p.330). 바로 뒤에서 Theorem 9.1 의 어림을 더해 증명할 수 있고 더 일반적인 중심극한정리의 특수한 경우라고 적는다(p.330). 이 항목의 (3)은 같은 극한을 이항확률의 합으로 진술한다. 출처는 이어서 i ≤ S_n ≤ j 의 확률을 (i − 1/2 − np)/√(npq) 와 (j + 1/2 − np)/√(npq) 사이의 넓이로 어림하는 것이 조금 더 정확하다고 하고(p.330, 332), Example 9.2 에서 동전 100 번에 이 보정을 쓴다(p.332). 반례 'n = 100 에서 [−1, 1] 과 [−0.99, 0.99] 의 합은 0.09 넘게 다르다'는 같은 보정이 왜 필요한지를 보인다. 예시 '공정한 동전에서 [−1, 1] 사이에 드는 확률'의 n = 100 의 합은 출처 Table 3.8(p.99)에 적힌 k = 45, …, 55 의 열한 확률의 합이고, 반례의 [−0.99, 0.99] 의 합은 9.1절 연습문제 1 (b)가 묻는 P(45 < S_100 < 55) 이다(p.338). 반례의 b_{100,1/2}(55) 는 출처 Example 9.1(p.329)의 확률이다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1 Introduction, Theorem 1 p.2 (cerf.txt 52–59줄); 3 de Moivre–Laplace theorem, (68)–(71) p.13–14 (803–854줄), (79)–(83) p.15 (923–973줄), (88)–(90)과 그 뒤 문단 p.16–17 (1030–1086줄)"
    checked: original
    note: "출처 Theorem 1 은 0 < p < 1 이고 X_1, …, X_n 이 모수 p 인 독립 베르누이 확률변수일 때 실수 a < b 에서 lim P(a < (X_1 + ⋯ + X_n − np)/√(np(1 − p)) < b) = (1/√(2π))∫_a^b e^{−s²/2} ds 라고 진술한다(p.2). 부등식이 이 항목의 ≤ 와 달리 엄격하다. 출처 3절은 가운데 항의 번호 m 에서 출발해 P_n(x) = P(m ≤ S_n < m + x√(npq)) 를 이웃한 이항확률의 비의 곱으로 쓰고((71)), 그 비를 지수함수로 위아래에서 눌러 합을 적분과 견주는 두 부등식 (83), (89)를 얻은 뒤, 1 − p 로 바꾼 확률변수로 음의 쪽을 얻고 대칭인 경우처럼('As in the symmetric case') 임의의 구간 [a, b] 로 넓힌다고 적는다(p.13–17). 이 항목은 가운데 항에서의 비 대신 국소 극한 정리의 (2)와 격자 합의 어림 (2)를 더한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 격자 합과 명시적 어림을 세 경우에 수치로 확인"
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $s = \sqrt{npq}$, $x_k = (k - np)/s$, $B_n(A)$는 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 것이고, 격자 점의 번호 집합 $K$는 [[binomial-sums-as-riemann-sums|표준정규 밀도함수의 격자 합]]의 것이다. 유한집합 위의 합 $\sum_{k \in K_n}$은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, $a < b$인 실수 $a$, $b$에 대하여 $A = \max(|a|, |b|)$로 둔다. $a < b$이므로 $a$와 $b$가 모두 $0$일 수는 없어서 $0 < A$이다. 자연수 $n$마다 $\{0, \dots, n\}$의 원소 $k$ 가운데 $a \le x_k \le b$인 것 전체의 집합을 $K_n$이라 하고
$$
P_n = \sum_{k \in K_n} b_{n,p}(k)
$$
로 둔다. $K_n$은 $\{0, \dots, n\}$의 부분집합이므로 유한집합이다. $K_n$과 $P_n$은 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다.

1. (번호의 집합) $n$이 $s \ge 2A$인 자연수이면, $a \le x_k \le b$인 모든 정수 $k$에서 $1 \le k \le n - 1$이다. 따라서 $K_n$은 [[binomial-sums-as-riemann-sums|표준정규 밀도함수의 격자 합]]의 집합 $K$를 $c = np$에 쓴 것과 같고, $|K_n| \le (b - a)s + 1$이다.
2. (명시적 어림) $n$이 $s \ge 2A$인 자연수이면
   $$
   \begin{aligned}
   &\bigl|P_n - \bigl(\Phi(b) - \Phi(a)\bigr)\bigr| \\
   &\quad \le \frac{\exp(B_n(A)) - 1}{\sqrt{2\pi}}\Bigl(b - a + \frac{1}{s}\Bigr) \\
   &\qquad + \frac{b - a + 3}{s\sqrt{2\pi}}
   \end{aligned}
   $$
   이다.
3. (드무아브르–라플라스 정리) $n$번째 항이 $P_n$인 수열은 $\Phi(b) - \Phi(a)$로 수렴한다. $\Phi(b) - \Phi(a) = \int_a^b \varphi(x)\,dx$이다.
:::

:::english
The binomial distribution $b_{n,p}$ is that of the entry on Bernoulli and binomial distributions, and the standard normal density function $\varphi(x)$ and the standard normal cumulative distribution function $\Phi(x)$ are those of the entries on them. The notation $s = \sqrt{npq}$, $x_k = (k - np)/s$ and $B_n(A)$ is that of the entry on the local de Moivre–Laplace theorem, and the set $K$ of indices of lattice points is that of the entry on lattice sums of the standard normal density. Sums over finite sets $\sum_{k \in K_n}$ are those of the entry on sums over finite sets, and convergence of sequences is that of the entry on limits of sequences.

Let $p$ be a real number with $0 < p < 1$ and $q = 1 - p$, and for real numbers $a < b$ let $A = \max(|a|, |b|)$. Since $a < b$, the numbers $a$ and $b$ cannot both be $0$, so $0 < A$. For every natural number $n$ let $K_n$ be the set of all $k \in \{0, \dots, n\}$ with $a \le x_k \le b$, and let
$$
P_n = \sum_{k \in K_n} b_{n,p}(k).
$$
Since $K_n$ is a subset of $\{0, \dots, n\}$, it is a finite set. The names $K_n$ and $P_n$ are used in this entry and where it is cited.

1. (The set of indices) If $n$ is a natural number with $s \ge 2A$, then $1 \le k \le n - 1$ for every integer $k$ with $a \le x_k \le b$. Hence $K_n$ equals the set $K$ of the entry on lattice sums of the standard normal density with $c = np$, and $|K_n| \le (b - a)s + 1$.
2. (Explicit bound) If $n$ is a natural number with $s \ge 2A$, then
   $$
   \begin{aligned}
   &\bigl|P_n - \bigl(\Phi(b) - \Phi(a)\bigr)\bigr| \\
   &\quad \le \frac{\exp(B_n(A)) - 1}{\sqrt{2\pi}}\Bigl(b - a + \frac{1}{s}\Bigr) \\
   &\qquad + \frac{b - a + 3}{s\sqrt{2\pi}}.
   \end{aligned}
   $$
3. (de Moivre–Laplace theorem) The sequence whose $n$-th term is $P_n$ converges to $\Phi(b) - \Phi(a)$. Moreover $\Phi(b) - \Phi(a) = \int_a^b \varphi(x)\,dx$.
:::

## 직관

국소 극한 정리는 이항확률 하나하나가 대략 $\varphi(x_k)/s$라는 것을 말합니다. 그러면 $x_k$가 $a$와 $b$ 사이에 드는 $k$에 대한 이항확률의 합은 대략 $\sum \varphi(x_k)/s$이고, 이것은 간격이 $1/s$인 격자 위의 직사각형들의 넓이의 합이므로 대략 $\int_a^b \varphi$입니다. 이 두 "대략"을 각각 상수를 밝힌 부등식으로 만든 것이 (2)입니다.

첫째 차는 국소 극한 정리의 상대 오차 $\exp(B_n(A)) - 1$에 $\varphi(x_k)/s$들의 합을 곱한 것 이하이고, 그 합은 항의 개수 $(b - a)s + 1$ 이하에 $1/(s\sqrt{2\pi})$를 곱한 것 이하입니다. 둘째 차는 격자 합의 어림입니다. $n$이 커지면 $s = \sqrt{npq}$가 커져서 $B_n(A)$와 $1/s$가 모두 $0$에 가까워지므로 두 차가 함께 작아지고, (3)의 극한이 나옵니다. 구간 $[a, b]$가 고정되어 있어야 $A$가 고정되고, 국소 극한 정리의 고른 꼴을 쓸 수 있습니다.

## 증명

:::idea
(1)은 국소 극한 정리의 (2)가 $1 \le k \le n - 1$을 함께 준다는 것이다. (2)는 $P_n$과 격자 합 $\frac{1}{s}\sum_{k \in K}\varphi(x_k)$의 차를 국소 극한 정리의 (2)로, 격자 합과 $\Phi(b) - \Phi(a)$의 차를 격자 합 항목의 (2)로 누르고 더한다. (3)은 (2)의 첫째 차를 국소 극한 정리의 고른 꼴 (3)으로, 둘째 차를 $s$를 크게 잡아 누른다.
:::

:::hint
$k \in K_n$이면 $|x_k| \le A$이므로 $|k - np| \le As$입니다.
:::

:::proof
"국소 (2)"처럼 쓴 것은 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 번호이고, "격자 (2)"는 [[binomial-sums-as-riemann-sums|표준정규 밀도함수의 격자 합]]의, "합 (4)"는 [[sum-over-a-finite-set|유한집합 위의 합]]의, "밀도 (5)"는 [[standard-normal-density|표준정규 밀도함수]]의 번호이다. 아래에서 $\kappa = 1/\sqrt{2\pi}$로 둔다. 이 글자는 이 증명 안에서만 쓴다. 격자 합 항목은 $c = np$와 이 항목의 $s$, $a$, $b$에 쓰고, 그 항목의 $x_k = (k - np)/s$는 국소 극한 정리의 $x_k$와 같은 수이다. 밀도 (5)에 의해 모든 실수 $t$에서 $0 < \varphi(t) \le \kappa$이다.

**1의 증명.** $k$가 $a \le x_k \le b$인 정수이면 $-A \le a \le x_k \le b \le A$이므로 $|x_k| \le A$이고, $0 < s$이므로 $|k - np| = s\,|x_k| \le As$이다. $s \ge 2A$이므로 국소 (2)에 의해 $1 \le k \le n - 1$이다. 따라서 격자 합 항목의 $K = \{k \in \mathbb{Z} : a \le x_k \le b\}$는 $\{0, \dots, n\}$의 부분집합이고, 그 원소는 모두 $K_n$의 원소이다. 거꾸로 $K_n$의 원소는 $K$의 원소이므로 $K_n = K$이다. 마지막 부등식은 격자 (1)의 (iii)이다.

**2의 증명.** $s \ge 2A$라 하고 $\delta = \exp(B_n(A)) - 1$로 두자. [[exponential-function|지수함수]]의 (2)에 의해 $\exp$는 증가하고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)을 $n = 0$에 쓰면 $\exp(0) = 1$이며, $0 \le B_n(A)$이므로 $0 \le \delta$이다. (1)과 그 증명에 의해 $K_n$의 모든 원소 $k$에서 $|k - np| \le As$이므로, 국소 (2)에 의해
$$
|s\,b_{n,p}(k) - \varphi(x_k)| \le \delta\,\varphi(x_k) \le \delta\kappa
$$
이다. 합 (4)의 (i), (iii), (ii), (iv)와 (1)의 $|K_n| \le (b - a)s + 1$에 의해
$$
\begin{aligned}
&\Bigl|P_n - \frac{1}{s}\sum_{k \in K_n}\varphi(x_k)\Bigr| \\
&\quad = \frac{1}{s}\Bigl|\sum_{k \in K_n}\bigl(s\,b_{n,p}(k) - \varphi(x_k)\bigr)\Bigr| \\
&\quad \le \frac{1}{s}\,|K_n|\,\delta\kappa \le \delta\kappa\Bigl(b - a + \frac{1}{s}\Bigr)
\end{aligned}
$$
이다. (1)에 의해 $K_n = K$이므로 격자 (2)에 의해
$$
\begin{aligned}
&\Bigl|\frac{1}{s}\sum_{k \in K_n}\varphi(x_k) - \bigl(\Phi(b) - \Phi(a)\bigr)\Bigr| \\
&\quad \le \frac{\kappa\,(b - a + 3)}{s}
\end{aligned}
$$
이다. [[triangle-inequality|삼각부등식]]으로 두 부등식을 더하면 (2)이다.

**3의 증명.** 등식 $\Phi(b) - \Phi(a) = \int_a^b\varphi(x)\,dx$는 격자 (2)의 첫 문장이다. 양의 실수 $\varepsilon$이 주어졌다고 하자.

첫째 차. $\eta = \varepsilon / \bigl(4\kappa(b - a + 1)\bigr)$로 두면 $\eta$는 양의 실수이다. 국소 (3)을 $A$와 $\eta$에 쓰면 자연수 $N_1$이 있어, $n \ge N_1$인 모든 자연수 $n$에서 $s \ge 2A$이고, $|k - np| \le As$인 모든 정수 $k$에서 $|s\,b_{n,p}(k) - \varphi(x_k)| < \eta\,\varphi(x_k) \le \eta\kappa$이다.

둘째 차. $T = 2\kappa(b - a + 3)/\varepsilon$으로 두고, $C$를 $1$과 $T^2$ 가운데 큰 것이라 하자. $N_2 = \lfloor C/(pq) \rfloor + 1$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $C/(pq) < N_2$이고, $0 < C/(pq)$이므로 $N_2$는 자연수이다. $n \ge N_2$이면 $C < npq = s^2$이므로, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 < s$이고 $T < s$이다.

$N$을 $N_1$과 $N_2$ 가운데 큰 것이라 하고, $n \ge N$인 자연수 $n$을 잡자. $s \ge 2A$이므로 (1)과 그 증명에 의해 $K_n$의 모든 원소 $k$에서 $|k - np| \le As$이고, 2의 증명과 같은 계산에서 $\delta$를 $\eta$로 바꾸면
$$
\begin{aligned}
&\Bigl|P_n - \frac{1}{s}\sum_{k \in K_n}\varphi(x_k)\Bigr| \\
&\quad \le \eta\kappa\Bigl(b - a + \frac{1}{s}\Bigr) \\
&\quad \le \eta\kappa\,(b - a + 1) = \frac{\varepsilon}{4}
\end{aligned}
$$
이다($1 < s$이므로 $1/s < 1$). 또 $T < s$이므로 격자 (2)의 오른쪽은 $\kappa(b - a + 3)/s < \kappa(b - a + 3)/T = \varepsilon/2$이다. 삼각부등식으로 $|P_n - (\Phi(b) - \Phi(a))| < \varepsilon/4 + \varepsilon/2 < \varepsilon$이다. $\varepsilon$은 아무 양의 실수였으므로 [[limit-of-sequence|수열의 극한]]의 정의에 의해 $(P_n)$은 $\Phi(b) - \Phi(a)$로 수렴한다.
:::

## 예시와 반례

:::example[공정한 동전에서 [−1, 1] 사이에 드는 확률]
$p = 1/2$, $a = -1$, $b = 1$이면 $A = 1$이고 $s = \sqrt{n}/2$입니다. $n = 100$이면 $s = 5$이고 $K_{100} = \{45, \dots, 55\}$이며, 정확한 합은 $P_{100} = \sum_{k=45}^{55} C(100, k)/2^{100} \approx 0.72875$입니다. $n = 10000$이면 $s = 50$이고 $K_{10000} = \{4950, \dots, 5050\}$이며 $P_{10000} \approx 0.68750$입니다. 극한은 $\Phi(1) - \Phi(-1) \approx 0.68269$입니다. (2)의 오른쪽은 $n = 100$에서 약 $0.978$로 아무것도 알려 주지 않지만, $n = 10000$에서는 약 $0.0813$이어서 $P_{10000}$이 $0.60$과 $0.77$ 사이에 있다는 것을 보장합니다. 실제 차 $0.00481$은 이보다 훨씬 작습니다.
:::

:::counterexample[n = 100 에서 [−1, 1] 과 [−0.99, 0.99] 의 합은 0.09 넘게 다르다]
$n = 100$, $p = 1/2$에서 구간을 $[-0.99, 0.99]$로 조금 줄이면 $x_{45} = -1$과 $x_{55} = 1$이 빠져 $K_{100} = \{46, \dots, 54\}$가 되고, 합은 약 $0.63180$으로 $[-1, 1]$의 $0.72875$보다 $0.09695$ 작습니다. 그런데 $\Phi$의 차는 두 구간에서 약 $0.00486$밖에 다르지 않습니다. 끝점의 격자 점 하나에 실린 이항확률 $b_{100,1/2}(55) \approx 0.04847$이 $1/s$에 비례하는 크기여서, 고정된 $n$에서는 끝점이 격자 점에 놓이는지에 따라 합이 크게 바뀝니다. 두 구간에서의 오차의 위 끝을 더한 것은 두 합의 차에서 $\Phi$의 차를 뺀 약 $0.092$ 이상이어야 하므로, (2)의 오른쪽처럼 $a$, $b$가 조금 바뀌어도 거의 바뀌지 않는 위 끝은 $1/s$에 비례하는 크기의 항을 품어야 합니다. Grinstead 와 Snell 이 쓰는 $1/2$ 보정, 곧 $[-1, 1]$ 대신 $[-1.1, 1.1]$의 넓이 $\Phi(1.1) - \Phi(-1.1) \approx 0.72867$은 $0.72875$에 훨씬 가깝습니다.
:::

## 역사와 맥락

드무아브르는 1733 년에 $p = 1/2$인 경우를, 라플라스는 1812 년에 $0 < p < 1$인 모든 경우를 얻었다고 Cerf 의 해설은 적습니다. Grinstead 와 Snell 의 교과서는 이 정리를 "베르누이 시행의 중심극한정리"라 부르고 국소 근사를 더해서 증명할 수 있다고만 적으며, Cerf 는 가운데 항에서 이웃한 이항확률의 비를 지수함수로 눌러 합을 적분과 견주는 증명을 줍니다. 이 사이트는 국소 극한 정리의 명시적 어림과 격자 합의 어림을 더해, 극한과 함께 $n$ 하나에서의 오차의 위 끝 (2)를 얻습니다. 이 증명은 $\varphi$의 넓이가 $1$이라는 값을 쓰지 않습니다.

## 확인 질문

:::check[p = 1/2, [−1, 1] 에서 (2)의 오른쪽이 0.1 보다 작아지는 것은 n 이 얼마부터인가?]
$s = \sqrt{n}/2$, $B_n(1) = (5/2)/s + 1/(6s^2)$을 (2)의 오른쪽에 넣으면 이것은 $n$이 커질수록 줄어들고, 수치로 계산하면 $n = 6660$에서 약 $0.100002$, $n = 6661$에서 약 $0.099994$입니다. 따라서 $n \ge 6661$부터입니다. 그때 실제 차는 약 $0.0023$이고, 바로 앞의 $n = 6660$에서는 부호가 반대인 약 $-0.0036$입니다.
:::

:::check[(3)에서 a < b 대신 a = b 를 허락하면 극한은 무엇인가?]
$a = b$이면 $K_n$은 $x_k = a$인 $k$ 하나이거나 공집합이어서 $P_n$은 $0$이거나 이항확률 하나입니다. 국소 극한 정리의 (3)을 $A = |a| + 1$과 $\varepsilon = 1$에 쓰면 그 이항확률은 큰 $n$에서 $2\varphi(a)/s \le 2/(s\sqrt{2\pi})$보다 작으므로 $P_n$은 $0$으로 수렴하고, 이것은 $\Phi(a) - \Phi(a) = 0$과 같습니다.
:::
