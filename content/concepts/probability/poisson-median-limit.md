---
title: 지수급수의 앞부분이 차지하는 비율의 극한
title_en: The Limit of the Initial Portion of the Exponential Series
aliases: []
kind: corollary
field: probability
msc: ["60F05", "40A05"]
level: undergrad
summary: "exp(n) 의 급수 Σ nᵏ/k! 에서 k = 0 부터 n 까지의 합이 전체에서 차지하는 비율은 1/2 로 수렴하고 그 차는 13/(2√n) 이하이며, n + x√n 까지의 합이 차지하는 비율은 표준정규 누적함수의 값 Φ(x) 로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, limit-of-sequence, limit-is-unique, factorial-from-zero, series-indexed-from-zero, exponential-function, square-root-exists, sequence-diverges-to-infinity, absolutely-summable-function, sum-over-a-finite-set, discrete-probability-space, random-variable-and-its-distribution, poisson-distribution, standard-normal-cumulative-function, convergence-in-distribution, normal-approximation-of-poisson]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, Exercise 12 p.199 와 Exercise 23 p.200; 5.2 Important Densities, G_n(x) 의 식 p.207; 9.1 Central Limit Theorem for Bernoulli Trials, Exercise 9 p.339"
    checked: original
    note: "출처의 5.1절 Exercise 12 는 포아송분포의 값의 합이 1 이라는 것을 보이라고 한다. 9.1절 Exercise 9 는 성공 확률이 .8 인 베르누이 시행에서 P(S_n < .8n + .8√n) 따위의 극한 넷을 묻는다. 이 항목의 (3)은 끊는 자리를 평균에서 √n 의 상수배만큼 옮긴다는 점에서 그 (c)와 같은 꼴의 물음을 포아송분포에서 다룬다. 5.1절 Exercise 23 은 모수가 m 인 포아송분포에서 확률이 가장 큰 값이 m − 1 ≤ k ≤ m 인 정수 k 임을 보이고 그런 값이 둘인 때를 물으며, m = n 이면 k = n − 1 과 k = n 두 곳이고 직관이 말하는 것과 같다. 5.2절은 모수가 λ 인 지수분포를 따르는 독립인 확률변수 n 개의 합의 누적분포함수를 x > 0 에서 G_n(x) = 1 − e^{−λx}(1 + λx/1! + ⋯ + (λx)^{n−1}/(n−1)!) 로 적는다. λx = n 이면 1 에서 빼는 수가 (2)의 둘째 극한의 n 번째 항이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이고, $0$부터의 합 $\sum_{k=0}^{n}$은 [[series-indexed-from-zero|0부터 번호가 붙은 급수]]의 것이며, $0! = 1$인 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이고, 빈 합은 $0$이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

1. (어림) 모든 자연수 $n$에서
   $$
   \Bigl|\exp(-n)\sum_{k=0}^{n}\frac{n^k}{k!} - \frac12\Bigr| \le \frac{13}{2\sqrt{n}}
   $$
   이고, 합을 $k = n - 1$까지만 더해도 같은 어림이 성립한다.
2. (극한)
   $$
   \begin{aligned}
   &\lim_{n \to \infty}\exp(-n)\sum_{k=0}^{n}\frac{n^k}{k!} \\
   &= \lim_{n \to \infty}\exp(-n)\sum_{k=0}^{n-1}\frac{n^k}{k!} \\
   &= \frac12
   \end{aligned}
   $$
   이다.
3. (다른 곳에서 끊기) $x$가 실수이고, 자연수 $n$마다 $K_n = \{k \in \mathbb{Z} : 0 \le k \le n + x\sqrt{n}\}$이라 하자. $n$번째 항이
   $$
   \exp(-n)\sum_{k \in K_n}\frac{n^k}{k!}
   $$
   인 수열은 $\Phi(x)$로 수렴한다.
:::

:::english
The exponential function $\exp$ is as in the entry on it, the sum $\sum_{k=0}^{n}$ starting at $0$ is as in the entry on series indexed from zero, and the factorial with $0! = 1$ is as in the entry on factorials from zero. Sums over a finite set are as in the entry on them, and an empty sum is $0$. $\Phi$ is the standard normal cumulative distribution function.

1. (Bound) For every natural number $n$,
   $$
   \Bigl|\exp(-n)\sum_{k=0}^{n}\frac{n^k}{k!} - \frac12\Bigr| \le \frac{13}{2\sqrt{n}},
   $$
   and the same bound holds if the sum is taken only up to $k = n - 1$.
2. (Limit)
   $$
   \begin{aligned}
   &\lim_{n \to \infty}\exp(-n)\sum_{k=0}^{n}\frac{n^k}{k!} \\
   &= \lim_{n \to \infty}\exp(-n)\sum_{k=0}^{n-1}\frac{n^k}{k!} \\
   &= \frac12.
   \end{aligned}
   $$
3. (Cutting elsewhere) Let $x$ be a real number and let $K_n = \{k \in \mathbb{Z} : 0 \le k \le n + x\sqrt{n}\}$ for each natural number $n$. The sequence whose $n$th term is
   $$
   \exp(-n)\sum_{k \in K_n}\frac{n^k}{k!}
   $$
   converges to $\Phi(x)$.
:::

## 직관

$\exp(n)$은 $n^k/k!$을 $k = 0$부터 끝없이 더한 수입니다. 이 급수의 항은 $k$가 $n$보다 작은 동안 커지고, $k = n - 1$과 $k = n$에서 같은 값으로 가장 크며, 그 뒤로 줄어듭니다. 가장 큰 항이 있는 자리에서 급수를 끊으면 앞부분은 전체의 얼마일까요? 이 따름정리는 $n$이 커지면 꼭 절반에 다가간다고 말합니다.

극한을 구하는 식에는 확률이 없지만, $\exp(-n)\,n^k/k!$은 평균이 $n$인 포아송분포에서 $k$의 확률입니다. 앞부분의 비율은 "포아송분포를 따르는 확률변수가 자기 평균 이하일 확률"이고, 정규 근사는 이것이 $\Phi(0) = 1/2$에 가깝다고 말합니다. 끊는 자리를 $\sqrt{n}$의 $x$배만큼 옮기면 비율이 $\Phi(x)$로 바뀝니다. 항이 몰려 있는 폭이 $\sqrt{n}$ 정도라는 뜻입니다.

## 증명

:::idea
$(\mathbb{Z}_{\ge 0}, \psi_n)$ 위에서 값이 $k$ 자신인 확률변수에 포아송분포의 정규 근사를 쓴다. 앞부분의 비율은 이 확률변수가 $n$ 이하일 확률이다.
:::

:::hint
$\exp(-n)\,n^k/k!$은 어떤 분포의 확률 질량 함수의 값인가? 그 평균과 분산은 얼마인가?
:::

:::proof
$n$을 자연수라 하자. $(\mathbb{Z}_{\ge 0}, \psi_n)$은 [[poisson-distribution|포아송분포]]의 (1)에 의해 이산 확률공간이다. 그 위에서 $k$에서의 값이 $k$인 확률변수를 $X_n$, 확률을 $P_n$이라 하면 $X_n$은 $\psi_n$을 따른다. $B$가 $\mathbb{Z}_{\ge 0}$의 유한 부분집합이면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해
$$
P_n(X_n \in B) = \exp(-n)\sum_{k \in B}\frac{n^k}{k!}
$$
이다. $B = \{0, \dots, n\}$이나 $\{0, \dots, n - 1\}$이면 오른쪽의 합은 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (9)의 (iv)에 의해 (1)의 $0$부터의 합이다.

**1의 증명.** $X_n \le n$은 $(X_n - n)/\sqrt{n} \le 0$과 같고, $X_n \le n - 1$은 $X_n$의 값이 정수이므로 $(X_n - n)/\sqrt{n} < 0$과 같다. $\Phi(0) = 1/2$이므로([[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)) [[normal-approximation-of-poisson|포아송분포의 정규 근사]]의 (2)와 (3)을 $\lambda = n$, $x = 0$에 쓰면 두 어림을 얻는다.

**2의 증명.** $\varepsilon > 0$이고 $n > \bigl(\frac{13}{2\varepsilon}\bigr)^2$이면 (1)의 오른쪽은 $\varepsilon$보다 작다.

**3의 증명.** $n$번째 항이 $n$인 수열은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4)에 의해 $\infty$로 발산하므로, 포아송분포의 정규 근사의 (4)에 의해 $(X_n - n)/\sqrt{n}$은 $\Phi$로 분포수렴한다. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (4)의 (i)에 의해 $P_n(X_n \le n + x\sqrt{n})$의 수열은 $\Phi(x)$로 수렴한다. $K_n$은 $\mathbb{Z}_{\ge 0}$의 유한 부분집합이고 $P_n(X_n \le n + x\sqrt{n}) = P_n(X_n \in K_n)$이므로 이것이 (3)이다. $n + x\sqrt{n} < 0$이면 $K_n$은 공집합이고 두 수 모두 $0$이다.
:::

## 예시와 반례

:::example[n 에 따른 두 비율]
$k = n$까지 더한 비율과 $k = n - 1$까지 더한 비율은 약 다음과 같습니다.

| $n$ | $n$까지 | $n - 1$까지 | 차 |
|---|---|---|---|
| $1$ | $0.7358$ | $0.3679$ | $0.3679$ |
| $4$ | $0.6288$ | $0.4335$ | $0.1954$ |
| $25$ | $0.5529$ | $0.4734$ | $0.0795$ |
| $100$ | $0.5266$ | $0.4867$ | $0.0399$ |
| $400$ | $0.5133$ | $0.4934$ | $0.0199$ |

이 표에서 $1/2$은 늘 두 비율 사이에 있습니다. 두 비율의 차는 $k = n$인 항 하나 $\exp(-n)\,n^n/n!$이고, (2)에 의해 $0$으로 갑니다.
:::

:::example[√n 만큼 더 더하기]
$x = 1$이면 극한은 $\Phi(1)$, 약 $0.8413$입니다. $n = 100$에서 $k = 110$까지 더한 비율은 약 $0.8529$이고, $n = 400$에서 $k = 420$까지 더한 비율은 약 $0.8472$입니다. $n = 400$에서 항을 스무 개 더 더했을 뿐인데 비율이 절반 근처에서 $0.85$ 근처로 올라갑니다.
:::

:::counterexample[끊는 자리를 n 의 두 배로 잡은 경우]
$k = 2n$까지 더한 비율은 $1/2$이 아니라 $1$로 수렴합니다. 실수 $x$를 아무리 크게 잡아도 $n \ge x^2$이면 $2n \ge n + x\sqrt{n}$이므로 비율은 (3)의 항 이상이고, $\Phi(x)$는 $1$에 얼마든지 가까워질 수 있기 때문입니다. $n = 10$에서 이미 약 $0.998$입니다. 끊는 자리가 $n$에서 $\sqrt{n}$의 상수배보다 멀리 떨어지면 $\Phi$의 가운데 값은 보이지 않습니다.
:::

## 확인 질문

:::check[k 를 10 까지로 고정하고 n 만 키우면 exp(−n)Σ nᵏ/k! 은 어디로 가는가?]
$0$으로 갑니다. 음수 $x$를 하나 잡으면 $n$이 충분히 클 때 $10 \le n + x\sqrt{n}$이므로 합은 (3)의 항 이하이고, $x$를 작게 잡으면 $\Phi(x)$는 $0$에 얼마든지 가깝습니다.
:::

:::check[(2)에서 exp(−n) 을 떼고 두 합의 극한을 따로 말할 수 있는가?]
없습니다. $\sum_{k=0}^{n} n^k/k!$은 $n + 1$ 이상이므로 수렴하지 않습니다. (2)는 이 합과 $\exp(n)$의 비에 관한 말입니다.
:::
