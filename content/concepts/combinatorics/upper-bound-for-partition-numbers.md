---
title: "분할의 개수의 상한"
title_en: "An Upper Bound for the Partition Numbers"
aliases: ["분할의 수의 상한", "pt(n) ≤ exp(π√(2n/3))", "upper bound for p(n)"]
kind: theorem
field: combinatorics
msc: ["11P82", "05A17"]
level: undergrad
summary: "분할의 생성함수에 1 보다 조금 작은 양수를 넣은 값을 위에서 어림하여, n 의 분할의 개수가 π√(2n/3) 의 지수함수 값 이하임을 보인다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, square-root-exists, power-of-a-real-number, finite-sum-of-reals, finite-product-of-reals, sum-of-a-series, series-indexed-from-zero, limits-preserve-inequalities, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, logarithm-power-series, definition-of-pi, zeta-at-even-integers, complex-power-series, infinite-product, partition-generating-function, elementary-bounds-for-partition-numbers, values-of-formal-infinite-products]
proof: full
sources:
  - ref: afp-partitions-and-q-series
    loc: "Partition'_le, Pentagonal_Number_Theorem/Pentagonal_Number_Theorem.thy:424; 증명의 설명, 401–423행"
    checked: original
    note: "출처는 n > 1 에서 π·exp(π√(2n/3))/√(6(n − 1)) 이하라는 부등식을 증명하고, 증명은 판 린트의 것을 아포스톨의 책 14.5 정리를 따라 옮긴 것이라고 적는다. n 이 크면 (3)보다 작은 상한이다. 출처의 증명은 pt(m) ≥ pt(n)(m ≥ n)을 함께 쓰고, 이 항목은 급수의 항 하나만 쓴다. 증명의 가운데에 있는 ln(1/φ(x)) ≤ π²/(6t)(t = (1 − x)/x)가 (1)에 해당한다. 설명의 끝(420–422행)이 역사와 맥락에 적은 점근식을 적는다."
  - ref: nathanson-erdos-partitions
    loc: "1 Asymptotic formulas for partition functions, (2), p. 1"
    checked: original
    note: "출처의 (2)는 분할의 개수의 로그와 π√(2n/3)의 비가 1로 간다는 것이다. (3)의 지수가 그 수이다."
  - ref: cohen-antonir-shapira-hardy-ramanujan
    loc: "1.1 Historical perspective, p. 2"
    checked: original
    note: "출처는 하디와 라마누잔이 초등적인 방법으로 log p(n) ≤ √(8n) 을 얻었다고 적는다. (3)의 지수 π√(2n/3) 은 √(8n) 보다 작다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.1 Definitions, p. 206"
    checked: original
    note: "n 이 14 이하일 때의 p(n) 의 표와 p(100) = 190 569 292 가 있다. 예시 '상한과 실제 값'의 두 값이 여기에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]]이고, $\exp$는 실수의 [[exponential-function|지수함수]], $\pi$는 [[definition-of-pi|원주율]]이다. 다음이 성립한다.

1. (생성함수의 값의 상한) $t$가 양의 실수이면 $m$에서의 값이 $\operatorname{pt}(m)\exp(-tm)$인 급수는 수렴하고
   $$
   \begin{aligned}
   &\sum_{m=0}^{\infty} \operatorname{pt}(m)\exp(-tm) \\
   &\quad \le \exp\Bigl( \frac{\pi^2}{6t} \Bigr)
   \end{aligned}
   $$
   이다.
2. ($t$가 든 상한) $n \ge 0$인 정수이고 $t$가 양의 실수이면 $\operatorname{pt}(n) \le \exp\bigl( \frac{\pi^2}{6t} + tn \bigr)$이다.
3. (상한) $n \ge 0$인 모든 정수에서 다음이 성립한다.
   $$
   \operatorname{pt}(n) \le \exp\Bigl( \pi \sqrt{\frac{2n}{3}} \Bigr)
   $$
:::

:::english
$\operatorname{pt}(n)$ is the number of partitions of $n$, $\exp$ is the real exponential function and $\pi$ is the circle constant. The following hold.

1. (Bound for the value of the generating function) If $t$ is a positive real number, the series with terms $\operatorname{pt}(m)\exp(-tm)$ converges and
   $$
   \begin{aligned}
   &\sum_{m=0}^{\infty} \operatorname{pt}(m)\exp(-tm) \\
   &\quad \le \exp\Bigl( \frac{\pi^2}{6t} \Bigr) .
   \end{aligned}
   $$
2. (Bound with a parameter) For every integer $n \ge 0$ and every positive real number $t$, $\operatorname{pt}(n) \le \exp\bigl( \frac{\pi^2}{6t} + tn \bigr)$.
3. (Upper bound) For every integer $n \ge 0$ the following holds.
   $$
   \operatorname{pt}(n) \le \exp\Bigl( \pi \sqrt{\frac{2n}{3}} \Bigr)
   $$
:::

## 직관

항이 모두 $0$ 이상인 급수에서는 항 하나가 합보다 클 수 없습니다. $\sum \operatorname{pt}(m)x^m$의 값을 위에서 어림할 수 있으면 $\operatorname{pt}(n)x^n$이 그보다 작고, $x^n$으로 나누면 $\operatorname{pt}(n)$의 상한이 나옵니다. $x$는 $0$과 $1$ 사이에서 마음대로 고를 수 있습니다.

$x$가 $1$에 가까우면 급수의 값이 커지고, $x$가 작으면 $x^{-n}$이 커집니다. $x = \exp(-t)$로 두면 두 양의 지수는 $\frac{\pi^2}{6t}$과 $tn$입니다. 하나는 $t$가 커질 때 줄고 다른 하나는 늘어납니다. 둘이 같아지는 $t = \frac{\pi}{\sqrt{6n}}$에서 합이 가장 작고, 그 값이 $\pi\sqrt{\frac{2n}{3}}$입니다.

지수에 $\pi^2/6$이 나오는 까닭은 급수의 값의 로그가 $\frac{1}{t}\bigl(1 + \frac{1}{4} + \frac{1}{9} + \cdots\bigr)$보다 작기 때문입니다. 제곱수의 역수의 합이 $\frac{\pi^2}{6}$입니다.

## 증명

:::idea
생성함수를 무한곱으로 쓰고 부분곱의 로그를 $-\ln(1 - y) = \sum_{j \ge 1} y^j / j$로 펼친다. $k$에 대해 먼저 더하면 $\frac{1}{j(\exp(jt) - 1)}$의 합이 되고, $\exp(jt) - 1 \ge jt$이다.
:::

:::hint
$0 < y < 1$이면 $\ln\frac{1}{1 - y} = \sum_{j=1}^{\infty} \frac{y^j}{j}$이다. $y = x^k$로 두고 $k = 1, \dots, N$에 걸쳐 더한다.
:::

:::hint
(3)은 (2)에서 $t$를 $\frac{\pi^2}{6t} = tn$이 되게 고른 것이다.
:::

:::proof
**1의 증명.** $x = \exp(-t)$로 두면 $0 < x < 1$이고 $\exp(-tm) = x^m$이다. [[values-of-formal-infinite-products|형식적 무한곱의 값]]의 (5)에 의해 급수는 수렴하고, 그 합은 부분곱
$$
Q_N = \prod_{k=1}^{N} \frac{1}{1 - x^k}
$$
의 극한이다(실수에서의 급수와 복소수에서의 급수는 [[complex-power-series|복소 멱급수]]의 (5)에 의해 같은 합을 갖는다). 그러므로 모든 자연수 $N$에서 $\ln Q_N \le \frac{\pi^2}{6t}$임을 보이면, $Q_N \le \exp\bigl(\frac{\pi^2}{6t}\bigr)$이고 [[limits-preserve-inequalities|극한과 부등식]]에 의해 (1)이 나온다.

$0 < y < 1$이면 [[logarithm-power-series|로그함수의 멱급수]]의 (1)을 $-y$에 써서 $-\ln(1 - y) = \sum_{j=1}^{\infty} \frac{y^j}{j}$이다. $y = x^k$로 두고 $1 \le k \le N$에 걸쳐 더하면, 수렴하는 급수를 유한 개 더하는 것이므로 [[laws-of-logarithm|로그의 성질]]과 [[sum-of-a-series|급수의 합의 기호]]의 (3)에 의해
$$
\ln Q_N = \sum_{j=1}^{\infty} \frac{1}{j} \sum_{k=1}^{N} x^{jk}
$$
이다. $0 < x^j < 1$이므로 등비급수에서
$$
\begin{aligned}
\sum_{k=1}^{N} x^{jk} &\le \frac{x^j}{1 - x^j} \\
&= \frac{1}{\exp(jt) - 1} \\
&\le \frac{1}{jt}
\end{aligned}
$$
이다. 마지막 부등식은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)의 $1 + jt \le \exp(jt)$이다. 따라서 급수의 비교와 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (1), (4)에 의해
$$
\ln Q_N \le \sum_{j=1}^{\infty} \frac{1}{t j^2} = \frac{\pi^2}{6t}
$$
이다.

**2의 증명.** (1)의 급수의 항은 모두 $0$ 이상이므로 $m = n$인 항 하나는 합 이하이다. 곧 $\operatorname{pt}(n)\exp(-tn) \le \exp\bigl(\frac{\pi^2}{6t}\bigr)$이다. 양쪽에 양수 $\exp(tn)$을 곱한다.

**3의 증명.** $n = 0$이면 $\operatorname{pt}(0) = 1 = \exp(0)$이다. $n \ge 1$이면 $t = \frac{\pi}{\sqrt{6n}}$로 둔다. 그러면
$$
\begin{aligned}
\frac{\pi^2}{6t} &= \frac{\pi\sqrt{6n}}{6}, \\
tn &= \frac{\pi n}{\sqrt{6n}} = \frac{\pi\sqrt{6n}}{6}
\end{aligned}
$$
이므로 둘의 합은 $\frac{\pi\sqrt{6n}}{3}$이다. $\bigl(\frac{\sqrt{6n}}{3}\bigr)^2 = \frac{2n}{3}$이므로 이 수는 $\pi\sqrt{\frac{2n}{3}}$이고, (2)에서 (3)이 나온다.
:::

## 예시와 반례

:::example[상한과 실제 값]
$n = 0$에서는 양쪽이 $1$입니다. $n = 10$에서 $\operatorname{pt}(10) = 42$이고 오른쪽은 약 $3333$입니다. $n = 100$에서 $\operatorname{pt}(100) = 190569292$이고 오른쪽은 약 $1.38 \times 10^{11}$입니다. 상한은 실제 값보다 꽤 크지만, 로그를 견주면 $n = 100$에서 $19.07$과 $25.65$입니다.
:::

:::example[앞 단원의 상한과 견주기]
[[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (3)은 $\operatorname{pt}(n) \le F_{n+1}$입니다. $n = 10$에서 $F_{11} = 89$이므로 이쪽이 $3333$보다 낫습니다. $n = 100$에서 $F_{101}$은 약 $5.7 \times 10^{20}$이므로 이 항목의 상한이 훨씬 작습니다. 앞의 것은 지수가 $n$에 비례하고 이 항목의 것은 $\sqrt{n}$에 비례하기 때문입니다.
:::

:::counterexample[$t$를 $n$과 상관없이 고르기]
(2)에서 $t = 1$로 두면 $\operatorname{pt}(n) \le \exp\bigl(\frac{\pi^2}{6} + n\bigr)$입니다. 옳은 부등식이지만 $n = 100$에서 오른쪽은 약 $1.4 \times 10^{44}$입니다. $t$를 $n$에 맞추어 줄여야 지수가 $\sqrt{n}$의 크기가 됩니다.
:::

:::counterexample[지수의 $\pi\sqrt{2/3}$을 $1$로 줄이기]
$\operatorname{pt}(n) \le \exp(\sqrt{n})$은 거짓입니다. $n = 10$에서 $\exp(\sqrt{10})$은 약 $23.6$이고 $\operatorname{pt}(10) = 42$입니다. 상수를 어디까지 줄일 수 있는지는 이 단원의 마지막 항목이 답합니다.
:::

## 역사와 맥락

형식 증명 모음 Archive of Formal Proofs 의 문서는 $n > 1$에서 (3)의 오른쪽에 $\frac{\pi}{\sqrt{6(n-1)}}$을 곱한 상한을 판 린트의 증명을 따라 증명하고, $n$이 커질 때 $\operatorname{pt}(n)$과 $\frac{1}{4\sqrt{3}\,n}\exp\bigl(\pi\sqrt{\frac{2n}{3}}\bigr)$의 비가 $1$로 간다고 적습니다. 이 강의는 그 점근식을 증명하지 않습니다.

## 확인 질문

:::check[(2)에서 $n \ge 1$일 때 $t = \frac{\pi}{\sqrt{6n}}$보다 나은 $t$가 있는가?]
없습니다. $a = \frac{\pi^2}{6t}$, $b = tn$이라 하면 $ab = \frac{\pi^2 n}{6}$은 $t$와 상관없습니다. $(a + b)^2 = (a - b)^2 + 4ab$이므로 $a + b$는 $a = b$일 때 가장 작고, 그때의 $t$가 이것입니다.
:::

:::check[(1)의 증명에서 부등식이 느슨해지는 곳은 어디인가?]
$\exp(jt) - 1$을 $jt$로 바꾼 곳입니다. $jt$가 작으면 둘은 가깝지만 $jt$가 크면 크게 다릅니다. $t$가 $0$에 가까울 때 이 손실이 전체에서 얼마나 되는지는 다음 항목이 셉니다.
:::
