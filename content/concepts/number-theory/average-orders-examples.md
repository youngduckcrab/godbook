---
title: 평균 차수의 예
title_en: Examples of Average Orders
aliases: [약수의 개수의 평균의 예, d(n) 과 ln n 의 비교, Σ μ(n)/n 의 값, examples of average orders]
kind: proposition
field: number-theory
msc: ["11N37"]
level: undergrad
proof: full
summary: N = 30 에서 약수의 개수의 합 111 을 바닥의 합으로 세어 N ln N 의 어림들과 견주고, x = 12 에서 Σ μ(n)/n = −1/2310 과 그 합의 항등식을 확인한다. 또 d(n) − ln n 은 위로도(n = 2^k) 아래로도(소수 p) 유계가 아니어서, 평균과 달리 낱낱의 값은 ln n 에서 얼마든지 멀어진다.
requires: [prime-number, well-ordering-principle, prime-power-divisors, squarefree-number, set-of-primes-is-infinite, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, floor-function, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, divisor-functions, mobius-function, harmonic-sum-and-euler-constant, divisor-summatory-function, sum-of-mobius-over-n]
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷双曲线法 (hyperbola.md), Dirichlet 双曲线法 절 hyperbola.md:7–39; 莫比乌斯反演 (mobius.md), 拓展形式 소절의 拓展四와 그 증명 mobius.md:270–300
    checked: original
    note: "(1)의 첫 등식은 출처가 쌍곡선법에서 x₀ > n 으로 둔 식 H(n) = Σ_{x=1}^{n} f(x)G(⌊n/x⌋)(hyperbola.md:35–39)에 f = g = 1 을 넣은 것과 같은 꼴이고, (2)의 항등식은 이 강의 sum-of-mobius-over-n 의 (1)을 x = 12 에 쓴 것이고, 그 (1)이 바탕으로 삼는 식 Σ_{n=1}^{⌊x⌋} μ(n)⌊x/n⌋ = 1 은 출처 拓展四(mobius.md:270–300)에 G = 1 을 넣으면 나오는 식이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Σd(n) 어림(N ≤ 3000), Σ_{n≤12} μ(n)/n, Lebl 의 Mascheroni 검색 재확인."
added: 2026-12-15
---

:::statement
$d$는 [[divisor-functions|약수의 개수와 합]]의 약수의 개수 함수이고, $\mu$는 [[mobius-function|뫼비우스 함수]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 조화수와 $\gamma_E$는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이다. 정수의 거듭제곱 $2^k$는 [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 실수의 거듭제곱과 같은 수이다.

다음이 성립한다.

1. ($N = 30$에서의 약수의 개수의 합) $k = 1, \dots, 30$에서 $\lfloor 30/k \rfloor$는 차례로 $30, 15, 10, 7, 6, 5, 4, 3, 3, 3$이고, $11 \le k \le 15$에서 $2$, $16 \le k \le 30$에서 $1$이다. 따라서
   $$
   \sum_{n=1}^{30} d(n) = \sum_{k=1}^{30} \left\lfloor \frac{30}{k} \right\rfloor = 111
   $$
   이고, 평균은 $\tfrac{111}{30} = 3.7$이다.
2. ($x = 12$에서 $\mu(n)/n$의 합)
   $$
   \sum_{n=1}^{12} \frac{\mu(n)}{n} = -\frac{1}{2310}
   $$
   이다. 또 $n \in \{5, 7, 10, 11\}$에서 $\tfrac{12}{n} - \lfloor \tfrac{12}{n} \rfloor$는 차례로 $\tfrac25$, $\tfrac57$, $\tfrac15$, $\tfrac{1}{11}$이고,
   $$
   \begin{aligned}
   &1 + \left( -\frac25 - \frac57 + \frac15 - \frac{1}{11} \right) \\
   &\quad = -\frac{2}{385} = 12 \cdot \left( -\frac{1}{2310} \right)
   \end{aligned}
   $$
   이다.
3. (낱낱의 값)
   - (i) 모든 실수 $K$에 대하여 $K < p$이고 $K < \ln p - d(p)$인 소수 $p$가 있다.
   - (ii) $0$ 이상인 모든 정수 $k$에서 $d(2^k) - \ln(2^k) = 1 + k(1 - \ln 2)$이고, 모든 실수 $K$에 대하여 $K < d(2^k) - \ln(2^k)$인 자연수 $k$가 있다.
   - (iii) 모든 자연수 $n$에서 $|d(n) - \ln n| \le C$인 실수 $C$는 없다.
:::

:::english
The number-of-divisors function $d$ is as in the entry on the number and the sum of divisors, $\mu$ is as in the entry on the Möbius function, the floor $\lfloor x \rfloor$ is as in the entry on the floor function, finite sums of reals are as in the entry on finite sums of reals, and $\ln$ is as in the entry on the natural logarithm. Harmonic numbers and $\gamma_E$ are as in the entry on harmonic numbers and the Euler–Mascheroni constant. By (4) of the entry on squarefree numbers, the integer power $2^k$ is the same number as the real power.

The following hold.

1. (The divisor sum at $N = 30$) For $k = 1, \dots, 30$, the values $\lfloor 30/k \rfloor$ are $30, 15, 10, 7, 6, 5, 4, 3, 3, 3$ in order, then $2$ for $11 \le k \le 15$ and $1$ for $16 \le k \le 30$. Hence
   $$
   \sum_{n=1}^{30} d(n) = \sum_{k=1}^{30} \left\lfloor \frac{30}{k} \right\rfloor = 111,
   $$
   and the average is $\tfrac{111}{30} = 3.7$.
2. (The sum of $\mu(n)/n$ at $x = 12$)
   $$
   \sum_{n=1}^{12} \frac{\mu(n)}{n} = -\frac{1}{2310}.
   $$
   Moreover, for $n \in \{5, 7, 10, 11\}$ the numbers $\tfrac{12}{n} - \lfloor \tfrac{12}{n} \rfloor$ are $\tfrac25$, $\tfrac57$, $\tfrac15$, $\tfrac{1}{11}$ in order, and
   $$
   \begin{aligned}
   &1 + \left( -\frac25 - \frac57 + \frac15 - \frac{1}{11} \right) \\
   &\quad = -\frac{2}{385} = 12 \cdot \left( -\frac{1}{2310} \right).
   \end{aligned}
   $$
3. (Individual values)
   - (i) For every real number $K$ there is a prime $p$ with $K < p$ and $K < \ln p - d(p)$.
   - (ii) For every nonnegative integer $k$, $d(2^k) - \ln(2^k) = 1 + k(1 - \ln 2)$, and for every real number $K$ there is a natural number $k$ with $K < d(2^k) - \ln(2^k)$.
   - (iii) There is no real number $C$ with $|d(n) - \ln n| \le C$ for every natural number $n$.
:::

## 직관

[[divisor-summatory-function|약수의 개수의 합]]의 (4)의 (i)은 $d(1), \dots, d(N)$의 평균이 $\ln N$에서 $1$ 넘게 벗어나지 않는다고 말합니다. (3)은 같은 말을 낱낱의 $d(n)$에 대해 할 수 없다는 것입니다. 소수에서는 $d(p) = 2$로 작고, $2^k$에서는 $d(2^k) = k + 1$이 $\ln(2^k) = k \ln 2$보다 $k$에 비례하는 만큼 큽니다. 크게 벗어나는 값들이 평균에서는 서로 상쇄되어 $\ln N$ 근처에 모입니다.

## 증명

:::proof
**(1)** 바닥의 값은 [[floor-function|바닥 함수]]의 (1)로 하나씩 확인한다. 예를 들어 $k = 7$이면 $7 \cdot 4 = 28 \le 30 < 35 = 7 \cdot 5$이므로 $4 \le 30/7 < 5$이고 $\lfloor 30/7 \rfloor = 4$이다. $11 \le k \le 15$이면 $2k \le 30 < 3k$이고($3 \cdot 11 = 33$), $16 \le k \le 30$이면 $k \le 30 < 2k$이다. 따라서 합은
$$
\begin{aligned}
&30 + 15 + 10 + 7 + 6 \\
&\quad + 5 + 4 + 3 + 3 + 3 \\
&\quad + 5 \cdot 2 + 15 \cdot 1 \\
&= 86 + 10 + 15 = 111
\end{aligned}
$$
이다. 첫 등식은 [[divisor-functions|약수의 개수와 합]]의 (4)의 마지막 문장을 $N = 30$에 쓴 것이다.

**(2)** $\mu$의 값은 $n = 1, \dots, 12$에서 차례로 $1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0$이다. [[mobius-function|뫼비우스 함수]]의 (3)에 의해 $\mu(1) = 1$이고, 소수 $2, 3, 5, 7, 11$에서는 $-1$이며, $4 = 2^2$, $8 = 2^3$, $9 = 3^2$에서는 $0$이다. $12 = 2^2 \cdot 3$은 $2^2$로 나누어떨어지므로 제곱 인수가 없는 수가 아니고, (4)의 (ii)에 의해 $\mu(12) = 0$이다. $6 = 2 \cdot 3$과 $10 = 2 \cdot 5$는 제곱 인수가 없는 수이고 소인수가 둘이므로 (4)의 (i)에 의해 $(-1)^2 = 1$이다. 따라서
$$
\begin{aligned}
\sum_{n=1}^{12} \frac{\mu(n)}{n} &= 1 - \frac12 - \frac13 - \frac15 \\
&\quad + \frac16 - \frac17 + \frac{1}{10} - \frac{1}{11}
\end{aligned}
$$
이고, $2310 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11$을 공통분모로 하면 분자는
$$
\begin{aligned}
&2310 - 1155 - 770 - 462 \\
&\quad + 385 - 330 + 231 - 210 = -1
\end{aligned}
$$
이다. 둘째 문장: $\lfloor 12/5 \rfloor = 2$, $\lfloor 12/7 \rfloor = 1$, $\lfloor 12/10 \rfloor = 1$, $\lfloor 12/11 \rfloor = 1$(바닥 함수의 (1))이므로 네 수는 $\tfrac{12}{5} - 2 = \tfrac25$, $\tfrac{12}{7} - 1 = \tfrac57$, $\tfrac{12}{10} - 1 = \tfrac15$, $\tfrac{12}{11} - 1 = \tfrac{1}{11}$이다. $\mu(5) = \mu(7) = \mu(11) = -1$, $\mu(10) = 1$이므로 [[sum-of-mobius-over-n|뫼비우스 함수를 n 으로 나눈 합의 어림]]의 (1)의 합 $\sum_{n=1}^{12} \mu(n)\bigl(\tfrac{12}{n} - \lfloor \tfrac{12}{n} \rfloor\bigr)$은 괄호 안의 식이다(나머지 $n$에서는 $\mu(n) = 0$이거나 $n$이 $12$를 나누어 그 수가 $0$이다). $-\tfrac25 + \tfrac15 = -\tfrac15$이고 분모 $385 = 5 \cdot 7 \cdot 11$로 쓰면 괄호 안은 $-\tfrac15 - \tfrac57 - \tfrac{1}{11} = \tfrac{-77 - 275 - 35}{385} = -\tfrac{387}{385}$이고, $1$을 더하면 $-\tfrac{2}{385}$이다. 한편 $12 \cdot \bigl(-\tfrac{1}{2310}\bigr) = -\tfrac{12}{2310} = -\tfrac{2}{385}$이다.

**(3)** (i) $K$를 실수라 하자. [[laws-of-logarithm|로그의 성질]]의 (5)를 실수 $K + 2$에 쓰면 양의 실수 $K_0$이 있어 $K_0 < x$인 모든 양의 실수 $x$에서 $K + 2 < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < n_0$이고 $K_0 < n_0$인 자연수 $n_0$이 있다($t = \max\{K, K_0\}$에 쓰고 [[absolute-value|절댓값]]의 (10)을 쓴다). [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $n_0 < p$인 소수 $p$가 있다. 그러면 $K < p$이고 $K_0 < p$이므로 $K + 2 < \ln p$이다. 약수의 개수와 합의 (3)을 $k = 1$에 쓰면 $d(p) = d(p^1) = 2$이므로 $K < \ln p - 2 = \ln p - d(p)$이다.

(ii) $2$는 소수이므로 약수의 개수와 합의 (3)에 의해 $d(2^k) = k + 1$이다. 진술의 첫 문단대로 $2^k$를 실수의 거듭제곱으로 보면 로그의 성질의 (3)에 의해 $\ln(2^k) = k \ln 2$이다. 따라서 $d(2^k) - \ln(2^k) = k + 1 - k \ln 2 = 1 + k(1 - \ln 2)$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이므로 $0 < 1 - \ln 2$이고, 아르키메데스 성질의 (2)를 $x = 1 - \ln 2$, $y = K$에 쓰면 $K < k(1 - \ln 2)$인 자연수 $k$가 있다. $0 < 1$이므로 $K < 1 + k(1 - \ln 2)$이다.

(iii) 그런 $C$가 있다고 하자. (ii)를 $K = C$에 쓰면 자연수 $k$가 있어 $n = 2^k$에서 $C < d(n) - \ln n \le |d(n) - \ln n|$이다(절댓값의 (6)). 이것은 $|d(n) - \ln n| \le C$와 어긋난다.
:::

## 예시와 반례

:::example[N = 30 의 어림들과의 비교]
$30 \ln 30 \approx 102.036$입니다. [[divisor-summatory-function|약수의 개수의 합]]의 (2)는 $72.036 < 111 \le 132.036$을, (3)은 $\gamma_E \approx 0.5772$로 $89.352 < 111 < 120.352$를 줍니다. 조화수로 쓴 (1)의 어림은 $\sum_{k=1}^{30} k^{-1} \approx 3.99499$로 $89.850 < 111 \le 119.850$입니다. 평균 $3.7$과 $\ln 30 \approx 3.40120$의 차는 약 $0.299$로 $1$ 이하이고, $111/(30 \ln 30) \approx 1.0879$와 $1$의 차는 $1/\ln 30 \approx 0.294$ 이하입니다.
:::

:::example[소수 59 와 2 의 10 제곱]
$59$는 소수이고 $\ln 59 \approx 4.07754$이므로 $\ln 59 - d(59) \approx 2.07754$입니다. 한편 $d(2^{10}) = 11$이고 $\ln(2^{10}) = 10 \ln 2 \approx 6.93147$이므로 $d(2^{10}) - \ln(2^{10}) \approx 4.06853 = 1 + 10(1 - \ln 2)$입니다. 두 수 모두에서 $|d(n) - \ln n|$이 $1$보다 큽니다.
:::

:::counterexample[평균의 어림은 낱낱의 값의 어림이 아니다]
약수의 개수의 합의 (4)의 (i)에서 "평균"을 빼고 $|d(n) - \ln n| \le 1$이라고 읽으면 거짓입니다. $n = 2^{10}$에서 위의 예처럼 차가 약 $4.07$이고, (3)의 (iii)에 의해 어떤 상수로도 모든 $n$에서 누를 수 없습니다.
:::

## 확인 질문

:::check[$\ln p - d(p)$가 양수가 되는 가장 작은 소수 $p$는?]
$d(p) = 2$이므로 $\ln p > 2$인 가장 작은 소수를 찾습니다. $\ln 7 \approx 1.9459 < 2$이고 $\ln 11 \approx 2.3979 > 2$이므로 $p = 11$입니다.
:::

:::check[$d(2^k) - \ln(2^k)$가 처음으로 $3$을 넘는 자연수 $k$는?]
(3)의 (ii)에 의해 이 차는 $1 + k(1 - \ln 2)$이고 $1 - \ln 2 \approx 0.30685$입니다. $k = 6$이면 약 $2.841$, $k = 7$이면 약 $3.148$이므로 $k = 7$입니다.
:::
