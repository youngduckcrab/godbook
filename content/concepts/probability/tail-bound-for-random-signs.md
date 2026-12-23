---
title: 공정한 부호의 합의 꼬리 어림
title_en: Tail Bound for Sums of Random Signs
aliases: [부호 합의 꼬리 부등식, tail bound for random signs, Chernoff bound for random signs]
kind: theorem
field: probability
msc: ["60E15"]
level: undergrad
summary: 서로 독립인 공정한 부호 m 개의 합이 a 이상일 확률은 exp(−a²/(2m)) 이하이고, 절댓값이 a 이상일 확률은 그 두 배 이하이다. (exp(x) + exp(−x))/2 ≤ exp(x²/2) 를 멱급수의 항을 견주어 보이고, 부호 가운데 일부만 더한 합에 쓸 꼴도 함께 둔다.
requires: [discrete-probability-space, sums-of-random-signs, independent-random-variables, expectation, sum-over-a-finite-set, exponential-function, laws-of-exponential-function, series-indexed-from-zero, power-of-a-real-number, order-properties-of-reals, factorial-from-zero, mathematical-induction, exponential-power-series, sum-of-a-series, linearity-of-expectation, expectation-of-product-of-independent, finite-product-of-reals, markov-inequality-for-random-variables, properties-of-probability, independence-of-grouped-variables, chebyshev-inequality]
proof: full
sources:
  - ref: mulzer-five-proofs-of-chernoff
    loc: 3.1절 The Moment Method (p. 2–3); 5.1절 Hoeffding Extension, Theorem 5.1 (p. 12–13)
    checked: original
    note: "출처 3.1절(p. 2–3)은 값이 0 이나 1 인 독립인 확률변수의 합에 대해, 양수 λ 를 두고 exp(λX) 에 마르코프 부등식을 쓴 뒤 기댓값을 곱으로 나누고 λ 를 고르는 길로 증명한다. 이 항목은 같은 길을 값이 1 이나 −1 인 공정한 부호의 합에 쓴다. 이 항목은 기댓값의 어림을 (1)의 부등식으로 하고 λ = a/m 으로 둔다. 출처 5.1절(p. 12–13)은 같은 방법이 값이 [0, 1] 에 있는 확률변수로 넓어진다는 것을 보인다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1절 Law of Large Numbers for Discrete Random Variables, 연습문제 1, 2 (p. 312)"
    checked: original
    note: "연습문제 1 은 동전을 100번 던져 앞면의 수가 50 에서 15 이상 벗어날 확률을 체비쇼프 부등식으로 어림하라고 하고, 연습문제 2 는 정확한 확률과 비교하라고 한다. 앞면을 1, 뒷면을 −1 로 세면 이 사건은 합의 절댓값이 30 이상인 것이므로, 예시 '부호 100개의 합이 30 이상일 확률'의 양쪽 어림과 같은 확률을 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 공정한 부호와 그 합 $T_m$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 기댓값 $\mathbb{E}$와 사건 $\{X \ge c\}$는 [[expectation|기댓값]]의 것이며, $\{X \le c\}$도 같은 방식으로 쓴다. 유한집합 위의 합 $\sum_{i \in J}$는 [[sum-over-a-finite-set|유한집합 위의 합]], 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다.

$m$을 자연수라 하고, 이산 확률공간 $(\Omega, m_\Omega)$ 위에 서로 독립인 공정한 부호 $\zeta_1, \dots, \zeta_m$이 정해져 있다고 하자. $T_m = \zeta_1 + \cdots + \zeta_m$이다. 실수 $\lambda$에 대하여 $\omega$에서의 값이 $\exp(\lambda T_m(\omega))$인 확률변수를 $\exp(\lambda T_m)$으로 쓴다. 다음이 성립한다.

1. (두 지수의 평균) 모든 실수 $x$에서
   $$
   \frac{\exp(x) + \exp(-x)}{2} \le \exp\Bigl(\frac{x^2}{2}\Bigr)
   $$
   이다.
2. (지수함수의 기댓값) 모든 실수 $\lambda$에서 $\exp(\lambda T_m)$의 기댓값이 있고
   $$
   \begin{aligned}
   &\mathbb{E}(\exp(\lambda T_m)) \\
   &\quad = \Bigl(\frac{\exp(\lambda) + \exp(-\lambda)}{2}\Bigr)^m \\
   &\quad \le \exp\Bigl(\frac{m\lambda^2}{2}\Bigr)
   \end{aligned}
   $$
   이다.
3. (한쪽 꼬리) $a \ge 0$이면
   $$
   \begin{aligned}
   P(T_m \ge a) &\le \exp\Bigl(-\frac{a^2}{2m}\Bigr), \\
   P(T_m \le -a) &\le \exp\Bigl(-\frac{a^2}{2m}\Bigr)
   \end{aligned}
   $$
   이다.
4. (양쪽 꼬리) $a \ge 0$이면
   $$
   P(|T_m| \ge a) \le 2\exp\Bigl(-\frac{a^2}{2m}\Bigr)
   $$
   이다.
5. (일부의 합) $J \subseteq \{1, \dots, m\}$이고 $k$가 $|J| \le k$인 자연수라 하자. $\omega$에서의 값이 $\sum_{i \in J} \zeta_i(\omega)$인 확률변수를 $T_J$라 하면, $a > 0$일 때
   $$
   P(|T_J| \ge a) \le 2\exp\Bigl(-\frac{a^2}{2k}\Bigr)
   $$
   이다. $J = \emptyset$이어도 된다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and fair random signs and their sum $T_m$ are as in the entry on sums of random signs. Mutual independence is as in the entry on independent random variables; the expectation $\mathbb{E}$ and the event $\{X \ge c\}$ are as in the entry on expected value, and $\{X \le c\}$ is written in the same way. The sum $\sum_{i \in J}$ over a finite set is as in the entry on sums over a finite set, and the exponential function $\exp$ is as in the entry on it.

Let $m$ be a natural number, and let $\zeta_1, \dots, \zeta_m$ be mutually independent fair random signs on a discrete probability space $(\Omega, m_\Omega)$. Then $T_m = \zeta_1 + \cdots + \zeta_m$. For a real number $\lambda$, write $\exp(\lambda T_m)$ for the random variable whose value at $\omega$ is $\exp(\lambda T_m(\omega))$. The following hold.

1. (Average of two exponentials) For every real $x$,
   $$
   \frac{\exp(x) + \exp(-x)}{2} \le \exp\Bigl(\frac{x^2}{2}\Bigr).
   $$
2. (Expectation of the exponential) For every real $\lambda$ the random variable $\exp(\lambda T_m)$ has an expectation, and
   $$
   \begin{aligned}
   &\mathbb{E}(\exp(\lambda T_m)) \\
   &\quad = \Bigl(\frac{\exp(\lambda) + \exp(-\lambda)}{2}\Bigr)^m \\
   &\quad \le \exp\Bigl(\frac{m\lambda^2}{2}\Bigr).
   \end{aligned}
   $$
3. (One-sided tails) If $a \ge 0$, then
   $$
   \begin{aligned}
   P(T_m \ge a) &\le \exp\Bigl(-\frac{a^2}{2m}\Bigr), \\
   P(T_m \le -a) &\le \exp\Bigl(-\frac{a^2}{2m}\Bigr).
   \end{aligned}
   $$
4. (Two-sided tail) If $a \ge 0$, then
   $$
   P(|T_m| \ge a) \le 2\exp\Bigl(-\frac{a^2}{2m}\Bigr).
   $$
5. (Partial sums over a subset) Let $J \subseteq \{1, \dots, m\}$ and let $k$ be a natural number with $|J| \le k$. If $T_J$ denotes the random variable whose value at $\omega$ is $\sum_{i \in J} \zeta_i(\omega)$, then for $a > 0$
   $$
   P(|T_J| \ge a) \le 2\exp\Bigl(-\frac{a^2}{2k}\Bigr).
   $$
   The case $J = \emptyset$ is allowed.
:::

## 직관

직선 위에서 동전을 던져 앞면이면 오른쪽으로, 뒷면이면 왼쪽으로 한 걸음씩 갑니다. $m$걸음 뒤의 자리가 $T_m$입니다. 오른쪽과 왼쪽이 서로 지우므로 멀리 가기는 어렵습니다. 정리는 그 어려움을 재어 줍니다. 출발점에서 $\sqrt{m}$의 $c$배 이상 떨어져 있을 확률은 $2\exp(-c^2/2)$ 이하이고, 이 어림에는 걸음 수 $m$이 남지 않습니다.

증명은 [[chernoff-bound|체르노프 부등식]]과 같은 길입니다. 합을 지수에 올리면 곱이 되고, 서로 독립이므로 기댓값도 곱이 됩니다. 부호 하나마다 나오는 수가 $\exp(\lambda)$와 $\exp(-\lambda)$의 평균입니다. 두 수를 더할 때 $\lambda$의 홀수 제곱 항은 지워지고 짝수 제곱 항만 남습니다. 그래서 (1)의 어림에는 $\lambda$가 아니라 $\lambda^2$이 나타납니다. 부호의 평균이 $0$이라는 사실이 쓰이는 곳이 여기입니다.

## 증명

:::idea
(1)은 양변을 멱급수로 쓰고 $(2j)! \ge 2^j j!$로 항마다 견준다. (1)을 $m$개 곱하면 (2)이고, 마르코프 부등식을 $\exp(\lambda T_m)$에 쓰고 $\lambda = a/m$으로 두면 (3)이다. 부호를 모두 뒤집어도 공정한 부호이고, 일부만 골라도 서로 독립이다.
:::

:::hint
$\exp(x) + \exp(-x)$의 멱급수에는 어떤 항이 남는가? $\exp(x^2/2)$의 멱급수에서 $x^{2j}$의 계수와 견주어 보라.
:::

:::hint
$\exp\bigl(\frac{m\lambda^2}{2} - \lambda a\bigr)$를 가장 작게 하는 $\lambda$는 무엇인가?
:::

:::hint
$T_m \le -a$인 것은 $-T_m \ge a$인 것과 같다. $-\zeta_1, \dots, -\zeta_m$은 어떤 확률변수인가?
:::

:::proof
[[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호를 "지수의 (1)"처럼, [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 번호를 "급수의 (1)"처럼 쓴다. 거듭제곱의 계산은 [[power-of-a-real-number]]의 (2), 부호와 순서는 그 (5), (6)과 [[order-properties-of-reals]]의 것이다. 계승은 [[factorial-from-zero]]의 것이다.

**1의 증명.** 먼저 $0$ 이상인 모든 정수 $j$에서 $(2j)! \ge 2^j j!$임을 [[mathematical-induction|귀납법]]으로 보인다. $j = 0$이면 양변이 $1$이다. $j$에서 참이면
$$
\begin{aligned}
(2j + 2)! &= (2j)!\,(2j + 1)(2j + 2) \\
&\ge 2^j j! \cdot 2(j + 1) \\
&= 2^{j+1}(j + 1)!
\end{aligned}
$$
이다.

$x$를 실수라 하고 $u = x^2/2$로 두자. $0$ 이상인 정수 $n$에 대하여 $t_n = \frac{x^n + (-x)^n}{n!}$이라 하자. [[exponential-power-series|지수함수의 멱급수]]의 (1)과 급수의 (9)에 의해 $t_n$의 급수는 수렴하고 그 합은 $\exp(x) + \exp(-x)$이다. $n$이 홀수이면 $(-x)^n = -x^n$이므로 $t_n = 0$이고, $n = 2j$이면 $x^{2j} = 2^j u^j$이므로
$$
0 \le t_{2j} = \frac{2 \cdot 2^j u^j}{(2j)!} \le \frac{2u^j}{j!}
$$
이다. 따라서 $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
\sum_{n=0}^{2N+1} t_n &\le 2\sum_{j=0}^{N} \frac{u^j}{j!} \\
&\le 2\exp(u)
\end{aligned}
$$
이다. 첫째 부등식은 $N$에 대한 귀납법과 급수의 (2)에서 나오고($N$을 하나 늘리면 왼쪽에는 $t_{2N+2} + t_{2N+3}$이, 오른쪽에는 $2u^{N+1}/(N+1)!$이 더해진다), 둘째는 $u \ge 0$이므로 지수함수의 멱급수의 (3)에서 나온다. $t_n \ge 0$이므로 $k \ge 0$이면 $\sum_{n=0}^{k} t_n \le \sum_{n=0}^{2k+1} t_n \le 2\exp(u)$이다. 급수의 정의에서 $\sum_{n=0}^{k} t_n$은 한 칸 옮긴 수열의 부분합이고, 항이 $0$ 이상이므로 [[sum-of-a-series|급수의 합의 기호]]의 (4)의 (ii)에 의해 급수의 합은 이 부분합들의 상한이다. 따라서 합 $\exp(x) + \exp(-x)$도 $2\exp(u)$ 이하이다.

**2의 증명.** $c = \frac{\exp(\lambda) + \exp(-\lambda)}{2}$로 두고, $\omega$에서의 값이 $\exp(\lambda\zeta_i(\omega))$인 확률변수를 $Y_i$라 하자. $E = \{\zeta_i = 1\}$, $E' = \{\zeta_i = -1\}$이라 하면 $P(E) = P(E') = 1/2$이고 $E \cap E' = \emptyset$이므로 $P(E \cup E') = 1$이다. $E \cup E'$에서 $Y_i$는 $\exp(\lambda)\chi_E + \exp(-\lambda)\chi_{E'}$과 같다. 뒤의 확률변수는 [[expectation|기댓값]]의 (4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 기댓값이 있고 그 값이 $c$이므로, 기댓값의 (5)에 의해 $Y_i$도 기댓값이 있고 $\mathbb{E}(Y_i) = c$이다.

지수의 (1)을 되풀이해 쓰면 모든 $\omega$에서 $\exp(\lambda T_m(\omega)) = Y_1(\omega) \cdots Y_m(\omega)$이다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $Y_1, \dots, Y_m$은 서로 독립이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (3)과 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $\mathbb{E}(\exp(\lambda T_m)) = c^m$이다. (1)에 의해 $0 < c \le \exp(\lambda^2/2)$이므로 $c^m \le \exp(\lambda^2/2)^m$이고, 지수의 (3)에 의해 이것은 $\exp(m\lambda^2/2)$이다.

**3의 증명.** $\lambda = a/m$으로 두면 $\lambda \ge 0$이다. $T_m(\omega) \ge a$이면 $\exp(\lambda T_m(\omega)) \ge \exp(\lambda a)$이므로, [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&P(T_m \ge a) \\
&\quad \le \mathbb{E}(\exp(\lambda T_m))\exp(-\lambda a) \\
&\quad \le \exp\Bigl(\frac{m\lambda^2}{2} - \lambda a\Bigr) \\
&\quad = \exp\Bigl(-\frac{a^2}{2m}\Bigr)
\end{aligned}
$$
이다. 독립인 확률변수의 (4)의 (ii)에 의해 $-\zeta_1, \dots, -\zeta_m$도 서로 독립이고, $P(-\zeta_i = 1) = P(\zeta_i = -1) = 1/2$, $P(-\zeta_i = -1) = 1/2$이므로 이것들도 공정한 부호이다. 그 합은 $-T_m$이므로 방금 얻은 부등식을 쓰면 $P(T_m \le -a) = P(-T_m \ge a) \le \exp\bigl(-\frac{a^2}{2m}\bigr)$이다.

**4의 증명.** $|T_m(\omega)| \ge a$이면 $T_m(\omega) \ge a$이거나 $T_m(\omega) \le -a$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)과 (4)에 의해 (3)의 두 어림을 더하면 된다.

**5의 증명.** $q = |J|$라 하자. $q = 0$이면 $T_J$는 값이 $0$인 상수이고 $a > 0$이므로 왼쪽은 $0$이다. $q \ge 1$이면 전단사 $\sigma : \{1, \dots, q\} \to J$가 있다. [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (4)에 의해 $\zeta_{\sigma(1)}, \dots, \zeta_{\sigma(q)}$는 서로 독립인 공정한 부호이고, 유한집합 위의 합의 정의에 의해 그 합은 $T_J$이다. (4)를 $m$ 대신 $q$에 쓰면 왼쪽은 $2\exp\bigl(-\frac{a^2}{2q}\bigr)$ 이하이고, $q \le k$이므로 이것은 $2\exp\bigl(-\frac{a^2}{2k}\bigr)$ 이하이다.
:::

## 예시와 반례

:::example[부호 100개의 합이 30 이상일 확률]
$m = 100$, $a = 30$이면 (3)은 $\exp(-4.5)$, 약 $0.0111$을 줍니다. 실제 확률은 약 $0.00176$입니다. 양쪽을 보면 (4)는 약 $0.0222$를 주고, $T_m$의 분산이 $m$이라는 것([[sums-of-random-signs|공정한 부호의 합]]의 (1))과 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)은 $100/900$, 약 $0.111$을 줍니다. $a = 50$이면 두 어림은 약 $0.0000075$와 $0.04$로 더 크게 벌어집니다.
:::

:::counterexample[$a$가 작을 때의 양쪽 어림]
$m = 100$, $a = 10$이면 (4)의 오른쪽은 $2\exp(-1/2)$, 약 $1.21$입니다. 확률은 늘 $1$ 이하이므로 이 어림은 틀리지는 않지만 아무것도 알려 주지 않습니다. (4)의 오른쪽이 $1$보다 작은 것은 정확히 $a > \sqrt{2m\ln 2}$일 때입니다.
:::

:::counterexample[모두 같은 부호]
공정한 부호 $\zeta_1$ 하나를 두고 $\zeta_2 = \zeta_1$로 정하면 둘 다 공정한 부호이지만 서로 독립이 아닙니다. $T_2$는 $2$이거나 $-2$이고 $P(T_2 \ge 2) = 1/2$입니다. $m = 2$, $a = 2$인 (3)의 오른쪽은 $\exp(-1)$, 약 $0.368$이므로 부등식이 깨집니다.
:::

## 확인 질문

:::check[$M$이 자연수일 때 $a = \sqrt{2m\ln(2M)}$으로 두면 (4)의 오른쪽은 얼마인가?]
$\frac{a^2}{2m} = \ln(2M)$이므로 $2\exp(-\ln(2M)) = \frac{2}{2M} = \frac{1}{M}$입니다. 확률을 $1/M$ 이하로 낮추는 데 $a$를 $\sqrt{\ln(2M)}$에 비례하는 만큼만 키우면 됩니다.
:::

:::check[$a > m$이면 (3)의 첫째 부등식은 무엇을 말하는가?]
각 $i$에서 $\zeta_i$가 $1$이나 $-1$일 확률이 $1$이므로 $T_m \le m$일 확률도 $1$이고, 왼쪽은 $0$입니다. 오른쪽은 양수이므로 부등식은 참이지만 넉넉한 어림입니다. 실제 확률이 $0$이라는 것까지 알려 주지는 않습니다.
:::
