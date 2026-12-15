---
title: 체비쇼프의 소수 어림
title_en: Chebyshev's Bounds for the Number of Primes
aliases: [체비쇼프 어림, 소수의 개수의 위아래 어림, x/ln x 의 상수배, Chebyshev's estimates, Chebyshev bounds]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: x 이하인 소수의 개수 |Pr(x)| 와 체비쇼프 함수 ϑ(x) 를 서로 어림하고(ϑ(x) ≤ |Pr(x)| ln x, |Pr(x)| ≤ ϑ(x)/ln √x + √x), ϑ(x) ≤ x ln 4 와 중심 이항계수의 어림을 써서 x > 1 이면 |Pr(x)| < 6x/ln x, x ≥ 2 이면 |Pr(x)| ≥ (ln 2/2)·x/ln x − 1 임을 보인다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, finite-sum-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, binomial-coefficient, central-binomial-coefficient-bounds, primes-in-central-binomial, primorial, primorial-at-most-four-to-the-n, chebyshev-theta]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 pi_ge (Chebyshev.lean:869–873), pi_ge_of_four_le (880–887), theta_le_pi_mul_log (889–890), theta_le_pi_mul_log' (892–893), pi_mul_log_sqrt_le (895–915), pi_le_log4_mul_div (917–921)
    checked: original
    note: "출처의 theta_le_pi_mul_log 는 자연수 n 에서 θ n ≤ π n · log n 이고 이 항목의 (1)과 같은 내용이다(889–890). theta_le_pi_mul_log' 는 실수 x 에서 θ x ≤ π⌊x⌋ · log x 이고(892) 이 항목의 (1)의 실수 꼴과 같다. pi_mul_log_sqrt_le 는 x ≥ 1 에서 π⌊x⌋ · log √x ≤ log 4 · x + √x · log √x 이고, 증명은 소수마다 log √x ≤ log p + (p ≤ √x 일 때만 log √x) 로 놓고 √x 이하인 소수의 개수를 ⌊√x⌋ 이하로 어림한다(895–915). pi_le_log4_mul_div 는 x > 1 에서 π⌊x⌋ ≤ log 4 · x / log √x + √x 이고 주석은 'A weak but completely explicit upper bound' 이다(917–921). 이 항목의 (2)와 같은 길이다. 아래 어림 pi_ge 는 (n log 2 − log(n + 1))/log n ≤ π n 이고 ψ 의 아래 어림 psi_ge 와 ψ n ≤ π n · log n 으로 증명한다(869–873). pi_ge_of_four_le 는 n ≥ 4 에서 n log 2/log n ≤ π n 이다(880–887). 이 항목의 (4)(5)는 ψ 를 거치지 않고 중심 이항계수의 소인수로 한다."
  - ref: villarino-mertens-proof
    loc: 3.5절 Proof the the Grossehilfsatz 1, Theorem 11 과 그 증명, 체비쇼프의 상수를 적은 문단 (pp.14–15)
    checked: original
    note: "출처는 θ(x) := Σ_{p≤x} ln p 로 두고 'Chebyshev's technique' 로 θ(x) < 2x 를 Theorem 11 로 증명한다(p.14). 증명은 ln([x]!) 을 χ(x) = θ(x) + θ(√x) + θ(∛x) + ⋯ 로 쓰고 χ(x) − χ(x/2) 를 스털링 공식으로 어림한 뒤 x, x/2, x/4, … 를 더한다(pp.14–15). 출처는 이어서 체비쇼프가 x ≥ 38750 에서 0.904x < θ(x) < 1.113x 를 증명했다고 적는다(p.15). 이 항목은 θ 의 위 어림으로 체비쇼프 함수 ϑ 의 항목의 x ln 4 를 쓰고, 이것은 ln 4 < 2 이므로 Theorem 11 보다 강하다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절 Remarks (pp.21–22); 2.8절 Another proofs of IP 의 문단 (p.27)
    checked: original
    note: "출처는 소수 정리의 역사를 적으며 체비쇼프가 1851–1852년의 두 논문에서 양의 상수 c₁, c₂ 와 x₀ 이 있어 x > x₀ 에서 c₁x/log x ≤ π(x) ≤ c₁x/log x 임을 증명했다고 쓴다(p.22). 오른쪽 상수는 원문에 c₁ 로 적혀 있다. 이 항목의 (3)과 (5)가 이 꼴의 위아래 어림이고, 상수와 범위는 이 항목의 증명이 주는 것이다. 출처 27쪽은 시에르핀스키의 증명이 'Chebyshev's estimate π(x) ≥ x/ log x' 를 쓴다고 적고, 충분히 큰 x 에서의 실베스터 판 체비쇼프 부등식 0.9 ≤ π(x) log x/x ≤ 1.1 도 인용한다. 이것들도 (3), (5)와 같은 꼴의 어림이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수, $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$과 소수 위의 합은 [[prime-number|소수]]와 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 제곱근 $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이다. $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다.

다음이 성립한다. 아래에서 $x$는 실수이다.

1. ($\vartheta$를 개수로) $x \ge 1$이면 $\vartheta(x) \le |\operatorname{Pr}(x)| \ln x$이다.
2. (개수를 $\vartheta$로) $x > 1$이면 $\sqrt{x} > 1$이고
   $$
   \begin{aligned}
   |\operatorname{Pr}(x)| &\le \frac{\vartheta(x)}{\ln \sqrt{x}} + \sqrt{x} \\
   &\le \frac{x \ln 4}{\ln \sqrt{x}} + \sqrt{x}
   \end{aligned}
   $$
   이다.
3. (위 어림) $x > 1$이면
   $$
   |\operatorname{Pr}(x)| < \frac{6x}{\ln x}
   $$
   이다.
4. (짝수에서의 아래 어림) $n$이 자연수이면
   $$
   \begin{aligned}
   &n \ln 4 - \ln(2n) \\
   &\quad \le |\operatorname{Pr}(2n)| \ln(2n)
   \end{aligned}
   $$
   이다.
5. (아래 어림) $x \ge 2$이면
   $$
   |\operatorname{Pr}(x)| \ge \frac{\ln 2}{2} \cdot \frac{x}{\ln x} - 1
   $$
   이다.
:::

:::english
Primes, $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$ and sums over primes are as in the entries on prime numbers and on the set and number of primes up to $x$; $\ln$ is as in the entry on the natural logarithm, and the square root $\sqrt{x}$ is as in the entry on the existence of square roots. $\vartheta$ is as in the entry on the Chebyshev function $\vartheta$.

The following hold, where $x$ is a real number.

1. ($\vartheta$ by the count) If $x \ge 1$, then $\vartheta(x) \le |\operatorname{Pr}(x)| \ln x$.
2. (The count by $\vartheta$) If $x > 1$, then $\sqrt{x} > 1$ and
   $$
   \begin{aligned}
   |\operatorname{Pr}(x)| &\le \frac{\vartheta(x)}{\ln \sqrt{x}} + \sqrt{x} \\
   &\le \frac{x \ln 4}{\ln \sqrt{x}} + \sqrt{x}.
   \end{aligned}
   $$
3. (Upper bound) If $x > 1$, then
   $$
   |\operatorname{Pr}(x)| < \frac{6x}{\ln x}.
   $$
4. (Lower bound at even integers) If $n$ is a natural number, then
   $$
   \begin{aligned}
   &n \ln 4 - \ln(2n) \\
   &\quad \le |\operatorname{Pr}(2n)| \ln(2n).
   \end{aligned}
   $$
5. (Lower bound) If $x \ge 2$, then
   $$
   |\operatorname{Pr}(x)| \ge \frac{\ln 2}{2} \cdot \frac{x}{\ln x} - 1.
   $$
:::

## 직관

$\vartheta(x)$는 $x$ 이하인 소수를 $\ln p$의 무게로 센 것이고, $|\operatorname{Pr}(x)|$은 무게 $1$로 센 것입니다. 무게 $\ln p$는 $\ln x$를 넘지 않으므로 (1)이 나오고, 거꾸로 $\sqrt{x}$보다 큰 소수의 무게는 $\ln \sqrt{x}$보다 크므로 그런 소수의 개수는 $\vartheta(x) / \ln \sqrt{x}$ 이하이며, $\sqrt{x}$ 이하인 소수는 많아야 $\sqrt{x}$개입니다. 이것이 (2)이고, $\vartheta(x) \le x \ln 4$를 넣으면 (3)이 됩니다.

아래 어림은 중심 이항계수에서 옵니다. $C(2n, n)$은 $4^n/(2n)$ 이상인데, $2n$ 이하인 소수 하나하나가 이 수에 보태는 몫은 많아야 $2n$이므로 그런 소수가 적어도 $\ln\bigl(4^n/(2n)\bigr) / \ln(2n)$개는 있어야 합니다.

두 어림을 합치면 $x \ge 2$에서 $|\operatorname{Pr}(x)|$은 $x / \ln x$의 두 상수배 사이에(아래쪽은 $1$을 뺀 것과) 놓입니다.

## 증명

:::idea
(1)과 (2)는 소수 하나의 무게 $\ln p$를 $\ln x$, $\ln \sqrt{x}$와 비교해 더한다. (3)은 (2)에 $\vartheta(x) \le x \ln 4$와 $\ln y < y$를 넣는다. (4)는 중심 이항계수의 아래 어림과 그 소인수의 어림을 잇고, (5)는 $n = \lfloor x/2 \rfloor$에 (4)를 쓴다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 유한집합 위의 합의 선형성·단조성·상수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i), (ii), (iv)로 쓴다. 소수 $p$는 $2$ 이상이고, [[natural-logarithm|자연로그]]의 (3)에 의해 양의 실수 $a$, $b$ 사이의 $a \le b$, $a < b$는 각각 $\ln a \le \ln b$, $\ln a < \ln b$와 같으며, $1 < a$이면 $0 < \ln a$이다.

**(1)** $p \in \operatorname{Pr}(x)$이면 $0 < p \le x$이므로 $\ln p \le \ln x$이다. 따라서
$$
\begin{aligned}
\vartheta(x) &= \sum_{p \le x} \ln p \le \sum_{p \le x} \ln x \\
&= |\operatorname{Pr}(x)| \ln x
\end{aligned}
$$
이다.

**(2)** $x > 1$이라 하자. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{1} = 1$이고 $1 < x$이므로 $1 < \sqrt{x}$이며, 따라서 $0 < \ln \sqrt{x}$이다. 또 $x = \sqrt{x} \cdot \sqrt{x} > \sqrt{x} \cdot 1 = \sqrt{x}$이다(순서의 (4)의 (i)).

$N = \lfloor \sqrt{x} \rfloor$으로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $1 \le N \le \sqrt{x}$이므로 $N$은 자연수이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (i), (iii)에 의해 $|\operatorname{Pr}(\sqrt{x})| = |\operatorname{Pr}(N)| \le N - 1 < \sqrt{x}$이다. $\sqrt{x} < p \le x$인 소수 $p$에서는 $\ln \sqrt{x} < \ln p$이다. x 이하인 소수의 집합과 개수의 (5)의 (ii)와 (4)의 (i), [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (2)에 의해
$$
\begin{aligned}
|\operatorname{Pr}(x)| \ln \sqrt{x} &= \sum_{p \le \sqrt{x}} \ln \sqrt{x} \\
&\quad + \sum_{\sqrt{x} < p \le x} \ln \sqrt{x} \\
&\le |\operatorname{Pr}(\sqrt{x})| \ln \sqrt{x} \\
&\quad + \sum_{\sqrt{x} < p \le x} \ln p \\
&\le \sqrt{x} \ln \sqrt{x} \\
&\quad + \vartheta(x) - \vartheta(\sqrt{x}) \\
&\le \sqrt{x} \ln \sqrt{x} + \vartheta(x)
\end{aligned}
$$
이다. 마지막 부등식은 체비쇼프 함수 ϑ의 (2)의 $0 \le \vartheta(\sqrt{x})$이다. 양변을 양수 $\ln \sqrt{x}$로 나누면 첫 부등식을 얻고(순서의 (6)의 (ii)), 체비쇼프 함수 ϑ의 (5)의 (i)에 의해 $\vartheta(x) \le x \ln 4$이므로 둘째 부등식을 얻는다.

**(3)** $x > 1$이라 하자. [[laws-of-logarithm|로그의 법칙]]의 (4)에 의해 $\ln \sqrt{x} = 2^{-1} \ln x$이고 $0 < \ln x$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 < 1$이므로 로그의 법칙의 (3)에 의해 $\ln 4 = 2 \ln 2 < 2$이고, 따라서
$$
\frac{x \ln 4}{\ln \sqrt{x}} = \frac{2x \ln 4}{\ln x} < \frac{4x}{\ln x}
$$
이다. 또 자연로그의 (6)에 의해 $\ln \sqrt{x} \le \sqrt{x} - 1 < \sqrt{x}$이므로
$$
\begin{aligned}
\sqrt{x} \ln x &= 2\sqrt{x} \ln \sqrt{x} \\
&< 2\sqrt{x} \cdot \sqrt{x} = 2x
\end{aligned}
$$
이고, 양변을 $\ln x$로 나누면 $\sqrt{x} < 2x / \ln x$이다. 이 둘을 (2)에 넣으면
$$
|\operatorname{Pr}(x)| < \frac{4x}{\ln x} + \frac{2x}{\ln x} = \frac{6x}{\ln x}
$$
이다.

**(4)** $n$이 자연수이면 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)에 의해 $n \ln 4 - \ln(2n) \le \ln C(2n, n)$이고, [[primes-in-central-binomial|중심 이항계수의 소인수]]의 (3)에 의해 $\ln C(2n, n) \le |\operatorname{Pr}(2n)| \ln(2n)$이다.

**(5)** $x \ge 2$라 하고 $n = \lfloor x/2 \rfloor$으로 두자. $1 \le x/2$이므로 바닥 함수의 (1)의 (i)에 의해 $n$은 자연수이고, $n \le x/2$이므로 $2 \le 2n \le x$이다. 또 $x/2 \le 2n$이다. 실제로 $x < 4$이면 $x/2 < 2 \le 2n$이고, $x \ge 4$이면 바닥 함수의 (1)에 의해 $x/2 - 1 < n$이므로 $2n > x - 2 \ge x/2$이다.

$2 \le 2n$이므로 $0 < \ln 2 \le \ln(2n) \le \ln x$이다. (4)와 로그의 법칙의 (3)($\ln 4 = 2 \ln 2$)에 의해
$$
\begin{aligned}
|\operatorname{Pr}(2n)| &\ge \frac{2n \ln 2}{\ln(2n)} - 1 \\
&\ge \frac{(x/2) \ln 2}{\ln x} - 1
\end{aligned}
$$
이다. 둘째 부등식은 분자에서 $x/2 \le 2n$을, 분모에서 $\ln(2n) \le \ln x$를 쓴 것이다(순서의 (4)의 (i), (6)의 (iv)). [[prime-counting|x 이하인 소수의 집합과 개수]]의 (2)에 의해 $|\operatorname{Pr}(2n)| \le |\operatorname{Pr}(x)|$이므로 진술의 부등식을 얻는다.
:::

## 예시와 반례

:::example[x = 100 에서 두 어림]
$100$ 이하인 소수는 $25$개입니다. $\ln 100 \approx 4.605$이므로 (3)의 위 어림은 $600 / 4.605 \approx 130.3$이고, (5)의 아래 어림은 $0.3466 \cdot 100 / 4.605 - 1 \approx 6.53$입니다. 실제 개수 $25$는 두 어림 사이에 있지만 어느 쪽에도 가깝지 않습니다. 이 항목의 상수는 증명이 주는 대로 둔 것입니다.
:::

:::counterexample[(4)에서 ln(2n) 을 빼지 않으면]
(4)의 왼쪽에서 $\ln(2n)$을 지운 $n \ln 4 \le |\operatorname{Pr}(2n)| \ln(2n)$은 $n = 1$에서 거짓입니다. 왼쪽은 $\ln 4 = 2 \ln 2$이고 오른쪽은 $|\operatorname{Pr}(2)| \ln 2 = \ln 2$입니다. 증명에서 $\ln(2n)$은 중심 이항계수의 아래 어림 $4^n \le 2n \cdot C(2n, n)$의 $2n$에서 오고, $n = 1$이면 그 어림이 등호 $4 = 2 \cdot 2$입니다.
:::

## 확인 질문

:::check[(1)과 (2)를 $x = 10$에서 확인하면?]
$\operatorname{Pr}(10) = \{2, 3, 5, 7\}$이고 $\vartheta(10) = \ln 210 \approx 5.347$입니다. (1)은 $5.347 \le 4 \ln 10 \approx 9.210$입니다. $\sqrt{10} \approx 3.162$이고 $\ln \sqrt{10} \approx 1.151$이므로 (2)의 가운데는 $5.347 / 1.151 + 3.162 \approx 7.81$이고, $4 \le 7.81$입니다.
:::

:::check[(5)를 $x = 2$에서 확인하면?]
$\dfrac{\ln 2}{2} \cdot \dfrac{2}{\ln 2} - 1 = 0$이므로 (5)는 $|\operatorname{Pr}(2)| = 1 \ge 0$입니다.
:::
