---
title: 소수의 비의 조밀성
title_en: Density of Quotients of Primes
aliases: [두 소수의 비, 주어진 숫자로 시작하는 소수, density of prime quotients]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "0 이상인 실수 α 와 α < β 인 실수 β 사이에는 두 소수의 비 p/q 가 있고, 충분히 큰 소수 q 는 모두 그런 비의 분모가 된다. 또 자연수 m 마다 충분히 큰 정수 k 에서 m·10^k 보다 크고 (m+1)·10^k 보다 작은 소수가 있다. 둘 다 x 와 λx 사이의 소수에서 나온다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, mathematical-induction, power-of-a-real-number, archimedean-property, prime-number, set-of-primes-is-infinite, limit-at-infinity, primes-in-short-intervals]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Remark 2.5 (p. 5)"
    checked: original
    note: "출처는 두 소수의 비 전체의 집합이 [0, ∞) 에서 조밀하다는 것이 소수 정리의 간단한 따름이라고 적고 다른 논문을 인용하며, 증명은 적지 않는다. 진술 (1)은 이것을 부등식으로 적고 분모에 관한 말을 더한 것이다. 인용된 논문은 보지 않았다. 증명은 이 사이트가 적었다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
소수는 [[prime-number|소수]]의 것이고, 거듭제곱 $10^k$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 다음이 성립한다.

1. (두 소수의 비) $\alpha$, $\beta$가 $0 \le \alpha < \beta$인 실수이면 실수 $K$가 있어, $K < q$인 모든 소수 $q$에 대하여
   $$
   \alpha < \frac{p}{q} < \beta
   $$
   인 소수 $p$가 있다. 특히 이 부등식을 만족하는 소수 $p$, $q$가 있다.
2. ($m \cdot 10^k$ 바로 뒤의 소수) $m$이 자연수이면 자연수 $k_0$이 있어, $k_0$ 이상인 모든 정수 $k$에 대하여
   $$
   m \cdot 10^k < p < (m + 1) \cdot 10^k
   $$
   인 소수 $p$가 있다.
:::

:::english
Primes are as in the entry on prime numbers, and the power $10^k$ is as in the entry on powers of real numbers. The following hold.

1. (Quotients of two primes) If $\alpha$ and $\beta$ are real numbers with $0 \le \alpha < \beta$, then there is a real number $K$ such that for every prime $q$ with $K < q$ there is a prime $p$ with
   $$
   \alpha < \frac{p}{q} < \beta.
   $$
   In particular, there are primes $p$ and $q$ satisfying this inequality.
2. (Primes just after $m \cdot 10^k$) If $m$ is a natural number, then there is a natural number $k_0$ such that for every integer $k \ge k_0$ there is a prime $p$ with
   $$
   m \cdot 10^k < p < (m + 1) \cdot 10^k.
   $$
:::

## 직관

분수 $p/q$의 분자와 분모를 모두 소수로만 고르라고 해도, 양의 실수 어디에나 얼마든지 가까이 갈 수 있습니다. $q$를 큰 소수로 정해 두고 $\alpha q$와 $\beta q$ 사이에서 소수 $p$를 찾으면 됩니다. 이 구간은 왼쪽 끝에 비해 일정한 배율만큼 길므로, $q$가 크면 [[primes-in-short-intervals|x 와 λx 사이의 소수]]가 그 안에 소수가 있다고 말해 줍니다.

(2)도 같은 까닭입니다. $m \cdot 10^k$와 $(m+1) \cdot 10^k$ 사이의 자연수는 익숙한 십진법으로 쓰면 $m$의 숫자들 뒤에 숫자 $k$개가 더 붙은 수입니다. 그래서 (2)는 $0$으로 시작하지 않는 숫자의 줄을 아무렇게나 정해도 그 줄로 시작하는 소수가 있다는 말로 읽을 수 있습니다. 진술과 증명은 부등식만 씁니다.

## 증명

:::idea
구간의 두 끝의 비보다 작고 $1$보다 큰 $\lambda$를 잡아, 왼쪽 끝을 $x$로 하여 $x < p \le \lambda x$인 소수를 찾는다. 오른쪽 끝에 닿지 않도록 $\lambda$를 조금 작게 잡는다.
:::

:::hint
$0 < \alpha$일 때 $\alpha q$와 $\beta q$의 한가운데를 $\alpha q$로 나누면 $q$와 상관없는 수가 됩니다.
:::

:::proof
$\lambda$가 $1 < \lambda$인 실수일 때 [[primes-in-short-intervals|x 와 λx 사이의 소수]]의 (3)에 의해, 충분히 큰 $x$에서 $x < p \le \lambda x$인 소수 $p$가 있다. [[limit-at-infinity|무한대에서의 극한]]의 (2)의 (iii)에 의해 다음과 같은 실수 $K_\lambda$가 있고 $1 \le K_\lambda$로 잡을 수 있다.

(가) $K_\lambda < x$인 모든 실수 $x$에 대하여 $x < p \le \lambda x$인 소수 $p$가 있다.

**1의 증명.** 먼저 $0 < \alpha$라 하자.
$$
\lambda = \frac{\alpha + \beta}{2\alpha}
$$
로 두면 $\alpha < \beta$이므로 $1 < \lambda$이고 $\lambda \alpha = \dfrac{\alpha + \beta}{2} < \beta$이다. (가)의 $K_\lambda$에 대하여 $K = K_\lambda/\alpha$로 두자. $q$가 $K < q$인 소수이면 $K_\lambda < \alpha q$이므로, (가)를 $x = \alpha q$에 쓰면
$$
\alpha q < p \le \lambda \alpha q < \beta q
$$
인 소수 $p$가 있다. 양수 $q$로 나누면 된다.

$\alpha = 0$이면 $0 < \beta/2 < \beta$이므로, 앞의 경우를 $\beta/2$와 $\beta$에 써서 얻은 $K$를 잡는다. $K < q$이면 $0 < \beta/2 < p/q < \beta$인 소수 $p$가 있다.

[[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)와 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < q$인 소수 $q$가 있으므로 마지막 문장이 성립한다.

**2의 증명.** $\lambda = 1 + \dfrac{1}{2m}$로 두면 $1 < \lambda$이고
$$
\lambda m = m + \frac{1}{2} < m + 1
$$
이다. (가)의 $K_\lambda$에 대하여 아르키메데스 성질의 (1)에 의해 $K_\lambda < k_0$인 자연수 $k_0$을 잡는다.

$0$ 이상인 모든 정수 $k$에서 $k < 10^k$이다. $k = 0$이면 $0 < 1$이고, $k < 10^k$이면 $k + 1 < 10^k + 1 \le 10 \cdot 10^k = 10^{k+1}$이므로($1 \le 10^k$) [[mathematical-induction|수학적 귀납법]]에 의해 성립한다. $k_0 \le k$이면 $1 \le m$이므로 $K_\lambda < k_0 \le k < 10^k \le m \cdot 10^k$이다. (가)를 $x = m \cdot 10^k$에 쓰면
$$
\begin{aligned}
m \cdot 10^k &< p \le \lambda m \cdot 10^k \\
&< (m + 1) \cdot 10^k
\end{aligned}
$$
인 소수 $p$가 있다.
:::

## 예시와 반례

:::example[$3.14$와 $3.15$ 사이의 비]
$q = 67$, $p = 211$이면 $211/67 \approx 3.1493$이고, $q = 71$, $p = 223$이면 $223/71 \approx 3.1408$입니다. $67$보다 작은 소수 $q$로는 $3.14q$와 $3.15q$ 사이에 소수가 하나도 없습니다. $q = 73$으로도 없습니다. $229.22$와 $229.95$ 사이에는 정수조차 없습니다. (1)의 $K$는 이런 $q$를 지나친 곳에 있습니다.
:::

:::counterexample[(2)의 $k_0$ 없이 모든 $k$에서라고 하면: $m = 20$, $k = 1$]
$200$과 $210$ 사이에는 소수가 없습니다. 홀수만 보면 $201 = 3 \cdot 67$, $203 = 7 \cdot 29$, $205 = 5 \cdot 41$, $207 = 9 \cdot 23$, $209 = 11 \cdot 19$입니다. $k = 2$이면 $2000$과 $2100$ 사이에 소수 $2003$이 있습니다. $k = 0$에서는 $m$이 무엇이든 $m$과 $m + 1$ 사이에 정수가 없으므로 그런 소수가 없습니다.
:::

## 확인 질문

:::check[$\alpha < 1 < \beta$이면 (1)은 소수 정리 없이도 참인가? 분자와 분모가 다른 소수이기를 바라면?]
$p = q$로 잡으면 $p/q = 1$이므로 소수 정리가 필요 없습니다. 서로 다른 소수를 바라면 (1)을 $1$과 $\beta$에 쓰면 됩니다. $1 < p/q$이므로 $p \ne q$입니다. $\alpha$와 $\beta$가 둘 다 $1$보다 작거나 둘 다 $1$보다 크면 $p$와 $q$는 저절로 다릅니다.
:::

:::check[$\sqrt{2}$에 얼마든지 가까운 두 소수의 비가 있는가? $\sqrt{2}$와 같은 것은?]
가까운 것은 있습니다. 양의 실수 $\varepsilon$이 $\varepsilon < \sqrt{2}$일 때 (1)을 $\sqrt{2} - \varepsilon$과 $\sqrt{2} + \varepsilon$에 쓰면 됩니다. 같은 것은 없습니다. $\sqrt{2}$는 무리수이고 $p/q$는 유리수이기 때문입니다.
:::
