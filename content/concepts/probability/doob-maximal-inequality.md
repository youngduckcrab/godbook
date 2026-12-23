---
title: 두브의 최대 부등식
title_en: Doob's Maximal Inequality
aliases: [마팅게일의 최대 부등식, 콜모고로프의 부등식, Doob's martingale inequality, Kolmogorov's inequality]
kind: theorem
field: probability
msc: ["60G42", "60E15"]
level: undergrad
summary: 하방 마팅게일이 시각 N 까지 한 번이라도 λ 이상이 될 확률을 마지막 값의 기댓값만으로 누르는 부등식이다. 서로 독립인 확률변수의 부분합에 쓰면, 마지막 합에 대한 체비쇼프 부등식의 오른쪽 그대로 모든 부분합의 최댓값을 누른다. 정수 위의 걷기가 N 걸음 안에 거리 λ 이상 떨어질 확률은 N/λ² 이하이다.
requires: [set, set-operations, function, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, finite-set, maximum-of-finite-set, indicator-function, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, markov-inequality-for-random-variables, variance, variance-of-a-sum, chebyshev-inequality, finite-martingale, optional-stopping-theorem, martingales-of-the-simple-walk]
proof: full
sources:
  - ref: mathlib4-ballot-and-martingales
    loc: "OptionalStopping.lean:113–135 (smul_le_stoppedValue_hittingBtwn), 137–219 (maximal_ineq)"
    checked: original
    note: "출처의 maximal_ineq 는 0 이상인 하방 마팅게일에 대해 (1)의 (i)의 첫 부등식과 같은 진술이다. 출처의 증명은 최댓값이 ε 이상이 되는 첫 시각에 멈춘 값과 마지막 값을 선택적 멈춤 정리로 견준다. 이 항목은 그 첫 시각의 값에 따라 사건을 유한 개로 나누어 직접 더하고, 첫 부등식에는 0 이상이라는 가정을 두지 않았다. 출처는 문헌에 따라 Doob's maximal inequality 라는 이름이 이 부등식에서 따라 나오는 Lᵖ 부등식을 가리키기도 한다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간과 사건은 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건은 [[random-variable-and-its-distribution|확률변수와 그 분포]], 기댓값은 [[expectation|기댓값]], 분산 $\operatorname{Var}$는 [[variance|분산]], 서로 독립인 확률변수는 [[independent-random-variables|독립인 확률변수]]의 것이다. 역사의 자료, 마팅게일, 하방 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, $N$걸음 걷기 $s_0, \dots, s_N$은 [[martingales-of-the-simple-walk|걷기의 마팅게일과 도박꾼의 파산]]의 것이다. 실수의 유한집합의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 확률변수의 열 $M_0, \dots, M_N$에 대하여 $\omega$에서의 값이 집합 $\{M_t(\omega) : 0 \le t \le N\}$의 최댓값인 확률변수를 $\max_{0 \le t \le N} M_t$로 쓰고, 첨자의 범위가 다른 것도 같은 방법으로 쓴다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이고, $N$은 $0$ 이상인 정수, $\lambda$는 양의 실수이다.

1. (최대 부등식)
   - (i) $M_0, \dots, M_N$이 하방 마팅게일이고 $E = \{\max_{0 \le t \le N} M_t \ge \lambda\}$이면
     $$
     \lambda\,P(E) \le \mathbb{E}(M_N\,\chi_E)
     $$
     이다. 이에 더해 $M_N$이 $0$ 이상이면 $\lambda\,P(E) \le \mathbb{E}(M_N)$이다.
   - (ii) $M_0, \dots, M_N$이 마팅게일이면
     $$
     \begin{aligned}
     &\lambda\,P\Bigl(\max_{0 \le t \le N} |M_t| \ge \lambda\Bigr) \\
     &\quad \le \mathbb{E}(|M_N|)
     \end{aligned}
     $$
     이다. 이에 더해 $0 \le t \le N$인 모든 $t$에서 $\mathbb{E}(M_t^2) < \infty$이면
     $$
     \begin{aligned}
     &\lambda^2\,P\Bigl(\max_{0 \le t \le N} |M_t| \ge \lambda\Bigr) \\
     &\quad \le \mathbb{E}(M_N^2)
     \end{aligned}
     $$
     이다.
2. (독립인 확률변수의 부분합) $n$이 자연수이고 $X_1, \dots, X_n$이 $(\Omega, m)$ 위의 서로 독립이고 분산이 있는 확률변수라 하자. $1 \le k \le n$에서 $D_k = \sum_{i=1}^{k} (X_i - \mathbb{E}(X_i))$로 두면
   $$
   \begin{aligned}
   &P\Bigl(\max_{1 \le k \le n} |D_k| \ge \lambda\Bigr) \\
   &\quad \le \frac{1}{\lambda^2} \sum_{i=1}^{n} \operatorname{Var}(X_i)
   \end{aligned}
   $$
   이다.
3. (정수 위의 걷기) $N \ge 1$이고 $s_0, \dots, s_N$이 $p = \tfrac{1}{2}$이고 정수 $z$에서 시작하는 $N$걸음 걷기이면
   $$
   P\Bigl(\max_{0 \le t \le N} |s_t - z| \ge \lambda\Bigr) \le \frac{N}{\lambda^2}
   $$
   이다.
:::

:::english
Discrete probability spaces and events are as in the entry on discrete probability spaces; events determined by a function are as in the entry on random variables and their distributions, expected values as in the entry on expected value, the variance $\operatorname{Var}$ as in the entry on variance, and mutually independent random variables as in the entry on independent random variables. History data, martingales, and submartingales are as in the entry on finite-time martingales, and the $N$-step walk $s_0, \dots, s_N$ is as in the entry on martingales of the walk on the integers and gambler's ruin. The maximum of a finite set of reals is as in the entry on the maximum and minimum of a finite set. For a sequence of random variables $M_0, \dots, M_N$ we write $\max_{0 \le t \le N} M_t$ for the random variable whose value at $\omega$ is the maximum of the set $\{M_t(\omega) : 0 \le t \le N\}$, and we use the same notation for other ranges of the index. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, $N$ a nonnegative integer, and $\lambda$ a positive real number.

1. (Maximal inequality)
   - (i) If $M_0, \dots, M_N$ is a submartingale and $E = \{\max_{0 \le t \le N} M_t \ge \lambda\}$, then
     $$
     \lambda\,P(E) \le \mathbb{E}(M_N\,\chi_E).
     $$
     If moreover $M_N$ is nonnegative, then $\lambda\,P(E) \le \mathbb{E}(M_N)$.
   - (ii) If $M_0, \dots, M_N$ is a martingale, then
     $$
     \begin{aligned}
     &\lambda\,P\Bigl(\max_{0 \le t \le N} |M_t| \ge \lambda\Bigr) \\
     &\quad \le \mathbb{E}(|M_N|).
     \end{aligned}
     $$
     If moreover $\mathbb{E}(M_t^2) < \infty$ for all $t$ with $0 \le t \le N$, then
     $$
     \begin{aligned}
     &\lambda^2\,P\Bigl(\max_{0 \le t \le N} |M_t| \ge \lambda\Bigr) \\
     &\quad \le \mathbb{E}(M_N^2).
     \end{aligned}
     $$
2. (Partial sums of independent random variables) Let $n$ be a natural number and let $X_1, \dots, X_n$ be mutually independent random variables on $(\Omega, m)$ having variances. With $D_k = \sum_{i=1}^{k} (X_i - \mathbb{E}(X_i))$ for $1 \le k \le n$, we have
   $$
   \begin{aligned}
   &P\Bigl(\max_{1 \le k \le n} |D_k| \ge \lambda\Bigr) \\
   &\quad \le \frac{1}{\lambda^2} \sum_{i=1}^{n} \operatorname{Var}(X_i).
   \end{aligned}
   $$
3. (The walk on the integers) If $N \ge 1$ and $s_0, \dots, s_N$ is the $N$-step walk with $p = \tfrac{1}{2}$ starting at an integer $z$, then
   $$
   P\Bigl(\max_{0 \le t \le N} |s_t - z| \ge \lambda\Bigr) \le \frac{N}{\lambda^2}.
   $$
:::

## 직관

[[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]은 $0$ 이상인 $M_N$이 $\lambda$ 이상일 확률이 $\mathbb{E}(M_N)/\lambda$ 이하라고 말합니다. (1)은 하방 마팅게일이면 오른쪽을 그대로 두고 왼쪽을 "시각 $N$까지 한 번이라도 $\lambda$ 이상일 확률"로 키워도 된다고 말합니다.

까닭은 이렇습니다. 처음으로 $\lambda$ 이상이 된 시각에 멈추어 봅시다. 그때의 값은 $\lambda$ 이상이고, 하방 마팅게일은 거기서부터 시각 $N$까지 평균이 줄지 않습니다. 그래서 한 번이라도 $\lambda$에 이른 결과들 위에서 마지막 값 $M_N$의 몫은 적어도 $\lambda$에 그 확률을 곱한 만큼입니다. 도중에 다시 내려온 결과가 있어도, 같은 역사에서 더 올라간 결과가 그것을 메웁니다.

(2)를 $n$번째 합 하나에 대한 [[chebyshev-inequality|체비쇼프 부등식]]과 견주면, 어림의 오른쪽은 같은데 왼쪽은 $n$개의 부분합을 한꺼번에 봅니다.

## 증명

:::idea
$E$를 "처음으로 $\lambda$ 이상이 된 시각이 $t$이다"라는 사건 $E_t$들로 나눕니다. $E_t$는 시각 $t$까지로 정해지므로 $M_t$를 $M_N$으로 바꿀 수 있습니다.
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 번호를 "마팅게일의 (3)"처럼 쓴다.

**1의 증명.** (i) $0 \le t \le N$에서, $M_t(\omega) \ge \lambda$이고 $0 \le s < t$인 모든 $s$에서 $M_s(\omega) < \lambda$인 $\omega$ 전체의 집합을 $E_t$라 하자. 마팅게일의 (1)의 (i)과 (iv)에 의해 $E_t$는 시각 $t$까지로 정해지는 사건이다. $\omega \in E$인 것은 정확히 $M_t(\omega) \ge \lambda$인 $t$가 있을 때이다. 최댓값이 값 가운데 하나이고 모든 값 이상이기 때문이다. 그런 $t$ 가운데 가장 작은 것이 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 하나 있고, 그것이 $\omega \in E_t$인 하나뿐인 $t$이다. 따라서 $E_0, \dots, E_N$은 둘씩 만나지 않고 그 합집합은 $E$이다. 곧 모든 $\omega$에서 $\chi_E(\omega)$는 $\chi_{E_0}(\omega), \dots, \chi_{E_N}(\omega)$의 합이다.

$E_t$ 위에서 $M_t \ge \lambda$이므로 모든 $\omega$에서 $\lambda\,\chi_{E_t}(\omega) \le M_t(\omega)\,\chi_{E_t}(\omega)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)와 [[expectation|기댓값]]의 (4), 그리고 마팅게일의 (3)의 (iii)에 의해
$$
\begin{aligned}
\lambda\,P(E_t) &\le \mathbb{E}(M_t\,\chi_{E_t}) \\
&\le \mathbb{E}(M_N\,\chi_{E_t})
\end{aligned}
$$
이다. 이 $N + 1$개의 부등식을 더하면, [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)에 의해 왼쪽은 $\lambda\,\mathbb{E}(\chi_E) = \lambda\,P(E)$이고 오른쪽은 $\mathbb{E}(M_N\,\chi_E)$이다. $M_N$이 $0$ 이상이면 $M_N\,\chi_E \le M_N$이므로 $\mathbb{E}(M_N\,\chi_E) \le \mathbb{E}(M_N)$이다.

(ii) 마팅게일의 (5)의 (i)에 의해 $|M_0|, \dots, |M_N|$은 $0$ 이상인 하방 마팅게일이므로 첫 부등식은 (i)이다. 제곱의 기댓값이 모두 유한하면 마팅게일의 (5)의 (ii)에 의해 $M_0^2, \dots, M_N^2$은 $0$ 이상인 하방 마팅게일이다. $\lambda > 0$이므로 $|M_t(\omega)| \ge \lambda$인 것은 정확히 $M_t(\omega)^2 \ge \lambda^2$일 때이고([[power-of-a-real-number]]의 (6)의 (ii)와 (iii)), 따라서 $\max_{0 \le t \le N} |M_t| \ge \lambda$인 사건과 $\max_{0 \le t \le N} M_t^2 \ge \lambda^2$인 사건은 같다. (i)을 $M_t^2$과 $\lambda^2$에 쓰면 둘째 부등식이다.

**2의 증명.** [[variance|분산]]의 (1)의 (i)에 의해 $X_i$의 기댓값이 있다. $N = n$, $M_0 = 0$, $1 \le k \le n$에서 $M_k = D_k$로 두면 마팅게일의 (7)의 (ii)($c = 0$)에 의해 $M_0, \dots, M_n$은 마팅게일이다. $X_1, \dots, X_k$는 서로 독립이고([[independent-random-variables|독립인 확률변수]]의 (4)의 (i)), [[variance-of-a-sum|합의 분산]]의 (2)와 (3)에 의해 $X_1 + \cdots + X_k$의 분산이 있고 그 값은 $\sum_{i=1}^{k} \operatorname{Var}(X_i)$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)에 의해 $D_k = X_1 + \cdots + X_k - \mathbb{E}(X_1 + \cdots + X_k)$이므로
$$
\mathbb{E}(D_k^2) = \sum_{i=1}^{k} \operatorname{Var}(X_i) < \infty
$$
이다. $\mathbb{E}(M_0^2) = 0$이다. $M_0 = 0 < \lambda$이므로 $\max_{0 \le k \le n} |M_k| \ge \lambda$인 사건은 $\max_{1 \le k \le n} |D_k| \ge \lambda$인 사건과 같다. (1)의 (ii)의 둘째 부등식을 $\lambda^2$으로 나누면 된다.

**3의 증명.** $p = \tfrac{1}{2}$이면 걸음 $X_i$에서 $\mathbb{E}(X_i) = 0$이고 $X_i^2 = 1$이므로 [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(X_i) = 1$이다. $s_k - z = D_k$이고 $s_0 - z = 0 < \lambda$이므로 (2)에 $n = N$을 넣은 것이다.
:::

## 예시와 반례

:::example[열여섯 걸음 안에 $8$만큼 떨어지기]
$p = \tfrac{1}{2}$, $z = 0$, $N = 16$, $\lambda = 8$이면 (3)은 $P(\max |s_t| \ge 8) \le \tfrac{16}{64} = \tfrac{1}{4}$이라고 합니다. $2^{16}$개의 경로 가운데 $|s_t| \ge 8$인 시각이 있는 것을 $t$에 대한 점화식으로 세면 정확한 값은 $\tfrac{1607}{16384} \approx 0.098$입니다. 마지막 자리만 본 $P(|s_{16}| \ge 8)$은 약 $0.077$입니다.
:::

:::example[등호가 되는 경우]
$N = 1$이고 $M_0 = 1$, $M_1$이 확률 $\tfrac{1}{2}$로 $2$, $0$이면($Z_0$은 상수, $Z_1 = M_1$) $0$ 이상인 마팅게일입니다. $\lambda = 2$이면 $E = \{M_1 = 2\}$이고 $\lambda\,P(E) = 1 = \mathbb{E}(M_1)$이어서 (1)의 (i)의 두 부등식이 모두 등호입니다.
:::

:::counterexample[하방 마팅게일이 아닌 열]
$M_0 = 1$, $M_1 = 0$(상수)이고 $\lambda = 1$이면 $P(\max\{M_0, M_1\} \ge 1) = 1$인데 $\mathbb{E}(M_1) = 0$입니다. 값이 $0$ 이상이지만 시각 $1$에 기댓값이 줄었으므로 하방 마팅게일이 아닙니다.
:::

:::counterexample[$M_N$이 음수일 수 있을 때의 (1)의 (i)의 마지막 부등식]
$M_0 = 0$이고 $M_1$이 확률 $\tfrac{1}{2}$로 $1$, $-1$인 마팅게일에서 $\lambda = 1$이면 $P(E) = \tfrac{1}{2}$인데 $\mathbb{E}(M_1) = 0$입니다. $\lambda\,P(E) \le \mathbb{E}(M_1)$은 거짓입니다. $\mathbb{E}(M_1\,\chi_E) = \tfrac{1}{2}$이므로 첫 부등식은 성립합니다.
:::

## 확인 질문

:::check[(3)의 어림은 $\lambda$가 $\sqrt{N}$ 이하이면 무엇을 말해 주는가?]
$\lambda \le \sqrt{N}$이면 $N/\lambda^2 \ge 1$이므로 확률이 $1$ 이하라는 것보다 나은 정보를 주지 않습니다. $\lambda = 2\sqrt{N}$이면 $\tfrac{1}{4}$ 이하, $\lambda = 10\sqrt{N}$이면 $\tfrac{1}{100}$ 이하라고 말해 줍니다.
:::

:::check[(2)에서 $n = 1$이면 어떤 부등식인가?]
$D_1 = X_1 - \mathbb{E}(X_1)$ 하나뿐이므로 $P(|X_1 - \mathbb{E}(X_1)| \ge \lambda) \le \operatorname{Var}(X_1)/\lambda^2$, 곧 체비쇼프 부등식입니다.
:::
