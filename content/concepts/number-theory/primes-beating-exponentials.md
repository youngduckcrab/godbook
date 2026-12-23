---
title: 거듭제곱보다 큰 계승을 갖는 소수
title_en: Primes Whose Factorial Beats an Exponential
aliases: [계승과 거듭제곱의 비교, 계승이 거듭제곱보다 커지는 소수, factorial versus exponential growth]
kind: lemma
field: number-theory
msc: ["11J81", "26D"]
level: undergrad
summary: 음이 아닌 실수 K 와 m 에 대하여 K^m/m! 은 exp(2K)/2^m 이하이다. 따라서 C·K·exp(2K) 보다 큰 모든 자연수 n 에서 C·K^n 은 (n − 1)! 보다 작고, 주어진 실수보다 크면서 이 부등식을 만족하는 소수 p 가 있다.
requires: [prime-number, set-of-primes-is-infinite, factorial-from-zero, archimedean-property, order-properties-of-reals, power-of-a-real-number, bernoulli-inequality, series-indexed-from-zero, exponential-function, exponential-power-series]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "power_over_fact_tendsto_0, power_over_fact_tendsto_0' (E_Transcendental.thy:45–51), e_transcendental_complex 의 증명의 끝 단계 (E_Transcendental.thy:458–470)"
    checked: original
    note: "형식 증명은 x^n/n! 이 0 으로 수렴한다는 것을 지수함수의 급수의 항이 0 으로 간다는 것에서 얻고, 그것으로 어떤 P 가 있어 n ≥ P 이면 E·F^n < (n − 1)! 이라는 것을 얻은 뒤 P 보다 큰 소수를 잡는다. 이 항목의 (2)는 그런 P 를 C·K·exp(2K) 로 밝히고 수열의 극한을 쓰지 않는다."
  - ref: milla-transcendence-of-pi
    loc: "2장 The Transcendence of π, Theorem 2.2 의 증명 Step 8 (p.9)"
    checked: original
    note: "출처는 U·V^k/k! 이 0 으로 간다는 것을 비 판정법으로 말하고, 소수 대신 정해진 정수의 배수인 k 를 쓴다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.3소절 Main lemma, 식 (6) 뒤의 문단 (p.3)"
    checked: original
    note: "출처는 KL^{p−1} 꼴의 어림이 p 가 크면 (p − 1)! 보다 작다는 것을 x^n/n! 의 극한이 0 이라는 것에서 얻는다."
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Lindemann_Basic.lean:129–142"
    checked: original
    note: "형식 증명은 x^n/(n − 1)! 이 0 으로 간다는 것과 소수가 무한히 많다는 것에서, 주어진 수보다 크면서 어림이 1 보다 작아지는 소수 q 를 얻는다. (3)과 같은 쓰임이다."
  - ref: klazar-transcendence-of-e
    loc: "1절 Hilbert's proof and how to make it countable (p.2)"
    checked: original
    note: "출처는 상수 c ≥ 1 에서 c^r/r! 이 0 으로 간다는 사실을 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
계승 $m!$은 [[factorial-from-zero|0부터의 계승]], 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]], $\exp$는 [[exponential-function|지수함수]], 소수는 [[prime-number|소수]]의 것이다. $C$와 $K$는 $0$ 이상인 실수이다.

1. (계승과 거듭제곱의 비교) $0$ 이상인 모든 정수 $m$에서
   $$
   \frac{K^m}{m!} \le \frac{\exp(2K)}{2^m}
   $$
   이다.
2. (문턱) $B = C K \exp(2K)$라 하자. $B < n$인 모든 자연수 $n$에서 $C K^n < (n - 1)!$이다.
3. (소수) 모든 실수 $N$에 대하여 $N < p$이고 $C K^p < (p - 1)!$인 소수 $p$가 있다.
:::

:::english
The factorial $m!$ is the factorial from zero, powers are powers of real numbers, $\exp$ is the exponential function, and primes are as usual. $C$ and $K$ are nonnegative real numbers.

1. (Factorials and powers) For every nonnegative integer $m$,
   $$
   \frac{K^m}{m!} \le \frac{\exp(2K)}{2^m} .
   $$
2. (Threshold) Let $B = C K \exp(2K)$. Then $C K^n < (n - 1)!$ for every natural number $n$ with $B < n$.
3. (Primes) For every real number $N$ there is a prime $p$ with $N < p$ and $C K^p < (p - 1)!$.
:::

## 직관

$K^m$은 $m$이 $1$ 늘 때마다 $K$배가 되지만 $m!$은 $m + 1$배가 됩니다. $m$이 $K$를 넘어서면 계승이 더 빨리 자라므로, 앞에 어떤 상수가 붙어 있어도 결국 계승이 이깁니다. (1)은 이것을 극한 없이 한 줄의 부등식으로 적은 것입니다. $(2K)^m / m!$은 $\exp(2K)$의 급수의 한 항이므로 전체 합을 넘지 못합니다.

$K^p$ 꼴의 어림과 $(p - 1)!$의 배수가 맞서는 논법에서는, 여기에 더해 $p$가 소수이고 주어진 정수들보다 커야 합니다. (3)은 두 요구를 한꺼번에 만족하는 $p$를 줍니다. $C$와 $K$는 $p$보다 먼저 정해져 있어야 합니다.

## 증명

:::idea
$(2K)^m/m!$은 $\exp(2K)$의 급수의 항이다. $C K^n/(n - 1)! = CK \cdot K^{n-1}/(n - 1)!$에 (1)을 쓰면 $B/2^{n-1}$ 이하이고 $n \le 2^{n-1}$이다.
:::

:::hint
$n \ge 2$에서 $2^{n-1} \ge 1 + (n - 1)$은 베르누이 부등식이다.
:::

:::proof
**1의 증명.** $x = 2K \ge 0$으로 두자. [[exponential-power-series|지수함수의 멱급수]]의 (3)에 의해 $-1$ 이상인 정수까지의 부분합은 모두 $0$ 이상이고 $\exp(x)$ 이하이다. $m$까지의 부분합은 $m - 1$까지의 부분합에 $x^m/m!$을 더한 것이므로([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (2)) $x^m/m! \le \exp(x)$이다. $x^m = 2^m K^m$이고([[power-of-a-real-number|실수의 거듭제곱]]의 (2)) $2^m > 0$이므로 양쪽을 $2^m$으로 나누면 된다.

**2의 증명.** $B < n$인 자연수 $n$에서 $n - 1$은 $0$ 이상인 정수이므로 (1)과 $CK \ge 0$([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv))에 의해
$$
\begin{aligned}
\frac{C K^n}{(n - 1)!} &= CK \cdot \frac{K^{n-1}}{(n - 1)!} \\
&\le \frac{C K \exp(2K)}{2^{n-1}} = \frac{B}{2^{n-1}}
\end{aligned}
$$
이다. $n \le 2^{n-1}$이다: $n = 1$이면 $1 \le 1$이고, $n \ge 2$이면 [[bernoulli-inequality|베르누이 부등식]]에 $x = 1$과 지수 $n - 1$을 넣는다. 따라서 $B < n \le 2^{n-1}$이고 $B/2^{n-1} < 1$이다. $(n - 1)! > 0$을 곱하면 $C K^n < (n - 1)!$이다.

**3의 증명.** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $N$과 $B$ 가운데 작지 않은 쪽보다 큰 자연수 $N'$이 있고, [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $N' < p$인 소수 $p$가 있다. $N < p$이고 $B < p$이므로 (2)를 $n = p$에 쓴다.
:::

## 예시와 반례

:::example[$C = 1$, $K = 2$일 때의 소수]
$B = 2\exp(4)$는 약 $109.2$이므로 (2)는 $110$ 이상인 모든 자연수 $n$에서 $2^n < (n - 1)!$이라고 말합니다. 실제로는 훨씬 일찍 성립합니다. $n = 5$에서는 $2^5 = 32 > 24 = 4!$이지만 $n = 7$에서는 $2^7 = 128 < 720 = 6!$입니다. (2)의 $B$는 충분한 문턱이고, 가장 작은 문턱은 아닙니다.
:::

:::counterexample[$K$가 $p$와 함께 커지면 깨지는 예]
$C = 1$로 두고 $K$ 자리에 $p$를 넣으면 부등식 $p^p < (p - 1)!$이 되는데, 이것은 어떤 소수 $p$에서도 성립하지 않습니다. $(p - 1)!$은 $p$보다 작은 자연수 $p - 1$개의 곱이므로 $p^{p-1}$ 이하이고, $p^{p-1} < p^p$입니다. (3)의 $C$와 $K$는 $p$를 고르기 전에 정해진 수여야 합니다.
:::

## 확인 질문

:::check[$K = 0$이면 (3)은 무엇을 말하는가?]
$p \ge 1$이므로 $0^p = 0$이고 $C K^p = 0 < (p - 1)!$은 모든 소수 $p$에서 성립합니다. 그러므로 $N$보다 큰 소수이면 아무것이나 됩니다. (2)에서도 $B = 0$이어서 모든 자연수 $n$이 문턱을 넘습니다.
:::

:::check[정수 $a$, $b$가 주어졌을 때 $|a| < p$, $|b| < p$, $C K^p < (p - 1)!$을 모두 만족하는 소수 $p$를 잡으려면?]
(3)에서 $N$을 $|a| + |b|$로 두면 됩니다. $|a| \le N < p$이고 $|b| \le N < p$입니다. 조건이 여러 개이면 그 수들보다 작지 않은 실수 하나를 $N$으로 잡습니다.
:::
