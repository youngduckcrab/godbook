---
title: 약수의 개수의 합
title_en: Sums of the Number of Divisors
aliases: [약수의 개수의 평균, 약수 개수 함수의 앞부분 합, d(n) 의 평균, divisor summatory function, average of the divisor function]
kind: theorem
field: number-theory
msc: ["11N37"]
level: undergrad
summary: 자연수 N 에 대하여 1 부터 N 까지의 약수의 개수 d(n) 의 합은 N ln N − N 보다 크고 N ln N + N 이하이며, 오일러–마스케로니 상수 γ_E 로는 N ln N + (γ_E − 1)N 과 N ln N + γ_E N + 1 사이에 있다. 따라서 d(n) 의 평균과 ln N 의 차는 1 이하이고, 합을 N ln N 으로 나눈 값은 1 로 다가간다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, floor-function, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, natural-logarithm, laws-of-logarithm, integrals-with-logarithm-and-exponential, divisor-functions, harmonic-sum-and-euler-constant]
proof: full
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: 狄利克雷双曲线法 (hyperbola.md), Dirichlet 双曲线法 절 hyperbola.md:7–39; 狄利克雷卷积 (dirichlet.md), Dirichlet 卷积的计算 절의 一般情形 소절 dirichlet.md:387–398
    checked: original
    note: "출처는 h = f ∗ g 의 앞부분 합 H(n) = Σ_{k=1}^{n} Σ_{xy=k} f(x)g(y) 가 쌍곡선 xy = n 아래의 격자점 위의 합이라고 적고(hyperbola.md:11–17), 쌍곡선 위의 점 (x₀, y₀) 로 그 합을 세 조각으로 나누는 쌍곡선법의 식을 준 뒤(hyperbola.md:21–27), x₀ > n 으로 두면 H(n) = Σ_{x=1}^{n} f(x)G(⌊n/x⌋) 가 된다고 적는다(hyperbola.md:35–39). f = g = 1 이면 이것이 (1)의 첫 등식 Σ d(n) = Σ ⌊N/k⌋ 이고, 이 등식 자체는 4단원의 약수의 개수와 합 (4)를 인용한다. 출처는 이 식을 계산의 복잡도를 줄이는 도구로 쓰고, 일반 경우의 디리클레 곱 계산에서 곱이 n 이하인 쌍 (k, ℓ) 을 모두 훑는 데 드는 횟수를 O(Σ_{k=1}^{n} n/k) = O(n log n) 으로 적는다(dirichlet.md:387–398). 그 횟수는 이 항목의 합 Σ_{n=1}^{N} d(n) 과 같은 대상이다. (2)–(4)의 명시적인 부등식과 극한의 꼴은 출처의 큰 O 대신 이 항목이 쓴 것이고, 증명은 바닥의 어림과 조화수의 어림(리만 적분 강의의 로그와 지수로 구하는 적분 (5), 이 강의의 조화수와 오일러–마스케로니 상수 (2))으로 이 사이트가 쓴 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Σd(n) 어림(N ≤ 3000), Σ_{n≤12} μ(n)/n, Lebl 의 Mascheroni 검색 재확인."
added: 2026-12-15
---

:::statement
약수의 개수 $d(n)$은 [[divisor-functions|약수의 개수와 합]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이며, 실수의 유한 합 $\sum_{k=1}^{N}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, $\gamma_E$와 조화수는 [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 것이며, 절댓값은 [[absolute-value|절댓값]]의 것이다.

다음이 성립한다. 아래에서 $N$은 자연수이다.

1. (바닥의 합과 조화수)
   $$
   \sum_{n=1}^{N} d(n) = \sum_{k=1}^{N} \left\lfloor \frac{N}{k} \right\rfloor
   $$
   이고,
   $$
   \begin{aligned}
   N \sum_{k=1}^{N} k^{-1} - N &< \sum_{n=1}^{N} d(n) \\
   &\le N \sum_{k=1}^{N} k^{-1}
   \end{aligned}
   $$
   이다.
2. (로그로 쓴 어림)
   $$
   \begin{aligned}
   N \ln N - N &< \sum_{n=1}^{N} d(n) \\
   &\le N \ln N + N
   \end{aligned}
   $$
   이다. 오른쪽 부등식의 등호는 정확히 $N = 1$일 때 성립한다.
3. ($\gamma_E$로 쓴 어림)
   $$
   \begin{aligned}
   &N \ln N + (\gamma_E - 1)N \\
   &\quad < \sum_{n=1}^{N} d(n) \\
   &\quad < N \ln N + \gamma_E N + 1
   \end{aligned}
   $$
   이다.
4. (평균)
   - (i) $\left| \dfrac{1}{N} \sum_{n=1}^{N} d(n) - \ln N \right| \le 1$이다.
   - (ii) $N \ge 2$이면 $0 < \ln N$이고
     $$
     \left| \frac{\sum_{n=1}^{N} d(n)}{N \ln N} - 1 \right| \le \frac{1}{\ln N}
     $$
     이다.
   - (iii) 모든 양의 실수 $\varepsilon$에 대하여 $2$ 이상인 자연수 $M$이 있어, $M$ 이상인 모든 자연수 $N$에서
     $$
     \left| \frac{\sum_{n=1}^{N} d(n)}{N \ln N} - 1 \right| < \varepsilon
     $$
     이다.
:::

:::english
The number of divisors $d(n)$ is as in the entry on the number and the sum of divisors, the floor $\lfloor x \rfloor$ is as in the entry on the floor function, and finite sums of reals $\sum_{k=1}^{N}$ are as in the entry on finite sums of reals. The natural logarithm $\ln$ is as in the entry on the natural logarithm, $\gamma_E$ and harmonic numbers are as in the entry on harmonic numbers and the Euler–Mascheroni constant, and absolute values are as in the entry on absolute value.

The following hold. Below, $N$ is a natural number.

1. (Sums of floors and harmonic numbers)
   $$
   \sum_{n=1}^{N} d(n) = \sum_{k=1}^{N} \left\lfloor \frac{N}{k} \right\rfloor
   $$
   and
   $$
   \begin{aligned}
   N \sum_{k=1}^{N} k^{-1} - N &< \sum_{n=1}^{N} d(n) \\
   &\le N \sum_{k=1}^{N} k^{-1}.
   \end{aligned}
   $$
2. (Bounds in terms of the logarithm)
   $$
   \begin{aligned}
   N \ln N - N &< \sum_{n=1}^{N} d(n) \\
   &\le N \ln N + N.
   \end{aligned}
   $$
   Equality holds in the right-hand inequality exactly when $N = 1$.
3. (Bounds in terms of $\gamma_E$)
   $$
   \begin{aligned}
   &N \ln N + (\gamma_E - 1)N \\
   &\quad < \sum_{n=1}^{N} d(n) \\
   &\quad < N \ln N + \gamma_E N + 1.
   \end{aligned}
   $$
4. (The average)
   - (i) $\left| \dfrac{1}{N} \sum_{n=1}^{N} d(n) - \ln N \right| \le 1$.
   - (ii) If $N \ge 2$, then $0 < \ln N$ and
     $$
     \left| \frac{\sum_{n=1}^{N} d(n)}{N \ln N} - 1 \right| \le \frac{1}{\ln N}.
     $$
   - (iii) For every positive real number $\varepsilon$ there is a natural number $M \ge 2$ such that for every natural number $N \ge M$,
     $$
     \left| \frac{\sum_{n=1}^{N} d(n)}{N \ln N} - 1 \right| < \varepsilon.
     $$
:::

## 직관

$d(n)$은 들쭉날쭉합니다. 소수에서는 늘 $2$이고, 약수가 많은 수에서는 크게 튑니다. 그러나 $1$부터 $N$까지 더하면 거의 $N \ln N$이 되어, 평균 $\tfrac{1}{N}\sum d(n)$은 $\ln N$에서 $1$ 넘게 벗어나지 않습니다. 이 단원의 제목인 "평균 차수"는 이렇게 낱낱의 값 대신 평균의 크기를 보는 것을 가리킵니다.

셈의 핵심은 [[divisor-functions|약수의 개수와 합]]의 (4)입니다. "$n$의 약수를 센다"를 "$k$의 배수 가운데 $N$ 이하인 것을 센다"로 바꾸면, $k$마다 $\lfloor N/k \rfloor$개가 나옵니다. 바닥을 떼면 $N/k$이고, 이것을 더한 $N \times$($N$번째 조화수)는 $N \ln N$에 가깝습니다. 바닥을 뗄 때 항마다 $1$보다 작은 오차가 생기고 항이 $N$개이므로 오차는 모두 합쳐 $N$보다 작습니다.

이 오차 $N$은 조화수의 오차보다 훨씬 큽니다. 그래서 (3)처럼 $\gamma_E$를 써도 남는 틈은 여전히 $N$ 정도이고, 이 항목의 어림으로는 $\sum d(n) - N \ln N$을 $N$의 상수배보다 더 좁게 정하지 못합니다.

## 증명

:::idea
(1)은 바닥의 특징 $N/k - 1 < \lfloor N/k \rfloor \le N/k$를 $k = 1, \dots, N$에서 더한 것입니다. 여기에 조화수를 $\ln N$으로 어림하는 두 가지 방법을 넣으면 (2)와 (3)이 되고, (4)는 (2)를 $N$이나 $N \ln N$으로 나눈 것입니다.
:::

:::hint
$k = 1$의 항을 떼면 조화수는 $1 + \sum_{k=2}^{N} k^{-1}$이고, $k = N$의 항을 떼면 $\sum_{k=1}^{N-1} k^{-1} + N^{-1}$입니다.
:::

:::proof
(합)은 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 번호이고, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다룬다. 이 증명에서 $D = \sum_{n=1}^{N} d(n)$, $h = \sum_{k=1}^{N} k^{-1}$로 쓴다.

**(1)** 첫 등식은 [[divisor-functions|약수의 개수와 합]]의 (4)의 마지막 문장이다. $1 \le k \le N$인 정수 $k$마다 [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor N/k \rfloor \le N/k < \lfloor N/k \rfloor + 1$이므로, 순서의 (2)의 (ii)에 의해
$$
N k^{-1} - 1 < \left\lfloor \frac{N}{k} \right\rfloor \le N k^{-1}
$$
이다. 이것을 $k = 1, \dots, N$에서 더하면, (합)의 (3)과 (7)($k = 1$에서 부등식이 진짜이다)에 의해
$$
\sum_{k=1}^{N} (N k^{-1} - 1) < D \le \sum_{k=1}^{N} N k^{-1}
$$
이다. (합)의 (1)과 (2)에 의해 $\sum_{k=1}^{N} N k^{-1} = Nh$이고 $\sum_{k=1}^{N} (N k^{-1} - 1) = Nh - N$이다.

**조화수와 로그.** $\ln N < h \le 1 + \ln N$이고, $N \ge 2$이면 $h < 1 + \ln N$임을 보인다.

- [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)을 $m = 1$, $k = 1$에 쓰고 [[finite-sum-of-reals|실수의 유한 합]]의 (2)를 쓰면 $h = 1 + \sum_{k=2}^{N} k^{-1}$이다. [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (5)에 의해 $\sum_{k=2}^{N} k^{-1} \le \ln N$이고, $N \ge 2$이면 $<$이다. 순서의 (2)의 (ii)에 의해 $h \le 1 + \ln N$이고, $N \ge 2$이면 $h < 1 + \ln N$이다. $N = 1$이면 $h = 1 = 1 + \ln 1$이다([[natural-logarithm|자연로그]]의 (1)).
- 쪼개기의 (1)을 $m = 1$, $k = N - 1$에 쓰고 실수의 유한 합의 (2)를 쓰면 $h = \sum_{k=1}^{N-1} k^{-1} + N^{-1}$이다($N = 1$이면 앞의 합은 빈 합이다). 같은 (5)에 의해 $\ln N \le \sum_{k=1}^{N-1} k^{-1}$이고, 순서의 (6)의 (i)에 의해 $0 < N^{-1}$이므로 순서의 (2)의 (iv)에 의해 $\ln N < h$이다.

**(2)** $0 < N$이므로 순서의 (4)의 (i), (iii)에 의해 앞 문단의 부등식에 $N$을 곱하면 $N \ln N < Nh \le N + N \ln N$이다. (1)과 순서의 (1)의 (v)에 의해 $D \le Nh \le N \ln N + N$이고, $N \ln N - N < Nh - N < D$이다(순서의 (2)의 (ii)).

등호. $N = 1$이면 $d(1) = 1$([[divisor-functions|약수의 개수와 합]]의 (3)에서 $k = 0$)이므로 $D = 1$이고 $N \ln N + N = 0 + 1 = 1$이다. $N \ge 2$이면 앞 문단에 의해 $h < 1 + \ln N$이므로 $Nh < N \ln N + N$이고, $D \le Nh$와 함께 $D < N \ln N + N$이다.

**(3)** [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 (2)에 의해 $\ln N + \gamma_E < h < \ln N + \gamma_E + N^{-1}$이다. $N$을 곱하면(순서의 (4)의 (i)) $N \ln N + \gamma_E N < Nh < N \ln N + \gamma_E N + 1$이다($N \cdot N^{-1} = 1$). (1)에 의해 $D \le Nh < N \ln N + \gamma_E N + 1$이고, $N \ln N + \gamma_E N - N < Nh - N < D$이다.

**(4)** (i) (2)의 세 수에서 $N \ln N$을 빼면 $-N < D - N \ln N \le N$이고, $0 < N^{-1}$을 곱하면 $-1 < N^{-1}D - \ln N \le 1$이다(순서의 (2)의 (ii), (4)의 (i), (iii)). [[absolute-value|절댓값]]의 (7)에 의해 $|N^{-1}D - \ln N| \le 1$이다.

(ii) $N \ge 2$이면 $1 < N$이므로 자연로그의 (3)에 의해 $0 < \ln N$이다. (K3)과 (K12)에 의해 $\dfrac{D}{N \ln N} - 1 = (N^{-1}D - \ln N)(\ln N)^{-1}$이므로, 절댓값의 (4), (9)와 (1), (i), 순서의 (4)의 (iii)에 의해
$$
\begin{aligned}
\left| \frac{D}{N \ln N} - 1 \right| &= \frac{|N^{-1}D - \ln N|}{\ln N} \\
&\le \frac{1}{\ln N}
\end{aligned}
$$
이다($0 < (\ln N)^{-1}$은 순서의 (6)의 (i)).

(iii) $\varepsilon$을 양의 실수라 하자. [[laws-of-logarithm|로그의 성질]]의 (5)의 실수 자리에 $\varepsilon^{-1}$을 넣으면, 양의 실수 $K$가 있어 $K < x$인 모든 양의 실수 $x$에서 $\varepsilon^{-1} < \ln x$이다. $K$와 $1$ 가운데 큰 것 $t = \max\{K, 1\}$에 [[archimedean-property|아르키메데스 성질]]의 (1)을 쓰면 $t < M$인 자연수 $M$이 있다. 절댓값의 (10)에 의해 $K \le t$이고 $1 \le t$이므로 $1 < M$이고(순서의 (1)의 (v)), 순서의 (10)과 (Z1)에 의해 $2 \le M$이다. $N \ge M$인 자연수 $N$에서는 $K \le t < M \le N$이므로(순서의 (10), (1)의 (v)) $K < N$이고 $\varepsilon^{-1} < \ln N$이며, 순서의 (6)의 (ii)에 의해 $(\ln N)^{-1} < \varepsilon$이다. $N \ge 2$이므로 (ii)와 순서의 (1)의 (v)에 의해 결론이 나온다.
:::

## 예시와 반례

:::example[N = 6 의 세 어림]
$d(1), \dots, d(6)$은 $1, 2, 2, 3, 2, 4$이고 합은 $14$입니다. 바닥의 합으로는 $6 + 3 + 2 + 1 + 1 + 1 = 14$입니다. $6$번째 조화수는 $\tfrac{49}{20} = 2.45$이므로 (1)은 $14.7 - 6 < 14 \le 14.7$입니다. $6 \ln 6 \approx 10.751$이므로 (2)는 $4.751 < 14 \le 16.751$쯤이고, $\gamma_E \approx 0.5772$로 계산하면 (3)은 $8.21 < 14 < 15.21$쯤입니다. (1)의 위 어림이 셋 가운데 가장 좁습니다.
:::

:::example[N 이 커질 때의 비]
$\sum_{n=1}^{N} d(n)$을 계산하면 $N = 2, 50, 1000$에서 $3$, $207$, $7069$이고, $N \ln N$으로 나눈 비는 차례로 약 $2.16$, $1.058$, $1.023$입니다. (4)의 (ii)의 오른쪽 $1/\ln N$은 약 $1.44$, $0.256$, $0.145$이므로 비와 $1$의 차는 그보다 작습니다. 비는 $1$에 다가가지만 그 빠르기는 $1/\ln N$ 정도로 느립니다.
:::

## 확인 질문

:::check[$N = 4$에서 (1)의 첫 등식의 양변과 (2)의 두 어림은?]
$d(1) + d(2) + d(3) + d(4) = 1 + 2 + 2 + 3 = 8$이고 $\lfloor 4/1 \rfloor + \lfloor 4/2 \rfloor + \lfloor 4/3 \rfloor + \lfloor 4/4 \rfloor = 4 + 2 + 1 + 1 = 8$입니다. $4 \ln 4 \approx 5.545$이므로 (2)는 $1.545 < 8 \le 9.545$쯤입니다.
:::

:::check[(4)의 (i)에서 평균과 $\ln N$의 차가 정확히 $1$이 되는 $N$은?]
(2)의 왼쪽 부등식은 늘 $<$이므로 차가 $-1$이 되는 일은 없고, 오른쪽 등호는 정확히 $N = 1$일 때입니다. $N = 1$이면 평균은 $d(1) = 1$이고 $\ln 1 = 0$이므로 차가 $1$입니다. 따라서 $N = 1$뿐입니다.
:::
