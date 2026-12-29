---
title: "분할의 생성함수의 크기"
title_en: "Growth of the Partition Generating Function"
aliases: ["1 가까이에서 분할의 생성함수의 어림", "growth of the partition generating function near 1"]
kind: proposition
field: combinatorics
msc: ["11P82", "40A05"]
level: undergrad
summary: "분할의 생성함수에 exp(−t) 를 넣은 값의 로그를 급수로 쓰고, t 가 1 이하일 때 그 값이 π²/(6t) 에서 얼마나 떨어지는지를 상수를 밝힌 부등식으로 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, archimedean-property, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, sum-of-a-series, continuous-function, sequences-and-continuity, limit-is-unique, derivative, derivative-rules, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, logarithm-power-series, integrals-with-logarithm-and-exponential, floor-function, definition-of-pi, zeta-at-even-integers, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, partition-generating-function, values-of-formal-infinite-products, upper-bound-for-partition-numbers]
proof: full
sources:
  - ref: nathanson-erdos-partitions
    loc: "1 Asymptotic formulas for partition functions, p. 2 의 첫머리; 2 Estimates for sums of exponential functions, Lemma 2, pp. 2–3"
    checked: original
    note: "출처의 Lemma 2 는 e⁻ˣ/(1 − e⁻ˣ)² 을 1/x² 과 견주는 부등식이다. x > 0 이면 1/x² 보다 작고, 0 < x ≤ 1 이면 1/x² − 2 보다 크다. (2)의 증명은 1/(exp(u) − 1)을 1/u 과 견준다. 출처는 생성함수의 크기를 거치지 않고 np(n)의 등식에 대한 귀납으로 분할의 개수를 어림한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{pt}(m)$은 [[partition-generating-function|분할의 개수]], $\exp$와 $\ln$은 실수의 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]], $\pi$는 [[definition-of-pi|원주율]]이다. 양의 실수 $t$에 대하여
$$
L(t) = \ln\Bigl( \sum_{m=0}^{\infty} \operatorname{pt}(m)\exp(-tm) \Bigr)
$$
로 둔다. 급수는 [[upper-bound-for-partition-numbers|분할의 개수의 상한]]의 (1)에 의해 수렴하고 $m = 0$인 항이 $1$이므로 $L(t)$는 $0$ 이상인 실수로 정해진다. 다음이 성립한다.

1. (급수) $t > 0$이면
   $$
   L(t) = \sum_{j=1}^{\infty} \frac{1}{j\,(\exp(jt) - 1)}
   $$
   이다.
2. (어림) $t > 0$이면 $L(t) \le \frac{\pi^2}{6t}$이다. $0 < t \le 1$이면
   $$
   L(t) \ge \frac{\pi^2}{6t} - \frac{5}{2} - \frac{1}{2}\ln\frac{1}{t}
   $$
   이다.
3. ($t$를 곱한 꼴) $0 < t \le 1$이면
   $$
   0 \le \frac{\pi^2}{6} - t L(t) \le \frac{5}{2}\,t + \sqrt{t}
   $$
   이다.
:::

:::english
$\operatorname{pt}(m)$ is the number of partitions of $m$, $\exp$ and $\ln$ are the real exponential function and natural logarithm, and $\pi$ is the circle constant. For a positive real number $t$ put
$$
L(t) = \ln\Bigl( \sum_{m=0}^{\infty} \operatorname{pt}(m)\exp(-tm) \Bigr) .
$$
The series converges by part (1) of the entry on the upper bound for the partition numbers, and its term with $m = 0$ is $1$, so $L(t)$ is a well-defined real number $\ge 0$. The following hold.

1. (Series) If $t > 0$, then
   $$
   L(t) = \sum_{j=1}^{\infty} \frac{1}{j\,(\exp(jt) - 1)} .
   $$
2. (Estimate) If $t > 0$, then $L(t) \le \frac{\pi^2}{6t}$. If $0 < t \le 1$, then
   $$
   L(t) \ge \frac{\pi^2}{6t} - \frac{5}{2} - \frac{1}{2}\ln\frac{1}{t} .
   $$
3. (Multiplied by $t$) If $0 < t \le 1$, then
   $$
   0 \le \frac{\pi^2}{6} - t L(t) \le \frac{5}{2}\,t + \sqrt{t} .
   $$
:::

## 직관

앞 항목은 생성함수의 값을 위에서만 어림했습니다. $\operatorname{pt}(n)$의 아래 어림을 얻으려면 그 상한이 실제 크기에 얼마나 가까운지 알아야 합니다. 이 항목은 $t$가 작을 때 로그의 값이 $\frac{\pi^2}{6t}$에서 많아야 $\frac{5}{2} + \frac{1}{2}\ln\frac{1}{t}$만큼만 모자란다고 말합니다. $\frac{\pi^2}{6t}$ 자신에 견주면 작은 양입니다.

앞 항목에서 잃은 것은 $\frac{1}{\exp(u) - 1}$을 $\frac{1}{u}$로 바꾼 곳입니다. $u$가 작을 때 두 수의 차는 $\frac{1}{2}$을 넘지 않습니다. 그래서 $u = jt$가 $1$ 이하인 $j$에서는 차를 $\frac{1}{2j}$로 어림하고, 나머지 $j$는 통째로 버려도 됩니다. 앞의 차를 모두 더하면 조화 합의 절반이라 $\frac{1}{2}\ln\frac{1}{t}$의 크기가 나옵니다.

## 증명

:::idea
부분곱의 로그의 극한을 두 겹의 합으로 쓰고 순서를 바꾸면 (1)이다. 아래 어림은 $j \le \frac{1}{t}$인 항만 남기고 $\frac{1}{\exp(u) - 1} \ge \frac{1}{u} - \frac{1}{2}$을 쓴다.
:::

:::hint
$0 < u < 2$에서 $\frac{1}{\exp(u) - 1} \ge \frac{1}{u} - \frac{1}{2}$은 $2 + u - (2 - u)\exp(u) \ge 0$과 같은 말이다.
:::

:::hint
$K = \bigl\lfloor \frac{1}{t} \bigr\rfloor$로 두면 $K \ge 1$이고 $\frac{1}{t} < 2K$이다.
:::

:::proof
**1의 증명.** $x = \exp(-t)$라 하자. $0 < x < 1$이고, 급수의 합은 $Q_N = \prod_{k=1}^{N} \frac{1}{1 - x^k}$의 극한이다([[values-of-formal-infinite-products|형식적 무한곱의 값]]의 (5)). 합은 $1$ 이상이고 $\ln$은 연속이므로 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $L(t)$는 $\ln Q_N$의 극한이다. [[logarithm-power-series|로그함수의 멱급수]]의 (1)에 의해
$$
\ln Q_N = \sum_{k=1}^{N} \sum_{j=1}^{\infty} \frac{x^{kj}}{j}
$$
이다. 모든 항이 $0$ 이상이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (ii)와 (9)를 써서 $N$을 크게 한 극한의 순서를 바꾸면
$$
\begin{aligned}
L(t) &= \sum_{k=1}^{\infty} \sum_{j=1}^{\infty} \frac{x^{kj}}{j} \\
&= \sum_{j=1}^{\infty} \frac{1}{j} \sum_{k=1}^{\infty} x^{jk}
\end{aligned}
$$
이다. 안쪽 합은 $\frac{x^j}{1 - x^j} = \frac{1}{\exp(jt) - 1}$이다.

**2의 증명.** 첫째 부등식은 분할의 개수의 상한의 (1)에 $\ln$을 쓴 것이다. 둘째를 보인다.

모든 양의 실수 $u$에서
$$
\frac{1}{\exp(u) - 1} \ge \frac{1}{u} - \frac{1}{2}
$$
이다. $u \ge 2$이면 오른쪽이 $0$ 이하이고 왼쪽은 양수이다. $0 < u < 2$이면 오른쪽은 $\frac{2 - u}{2u}$이고, 양수 $2u(\exp(u) - 1)$을 곱하면 보일 것은 $2u \ge (2 - u)(\exp(u) - 1)$, 곧 $h(u) = 2 + u - (2 - u)\exp(u) \ge 0$이다. $h(0) = 0$이고 $h'(u) = 1 - (1 - u)\exp(u)$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에서 $1 - u \le \exp(-u)$이므로 $(1 - u)\exp(u) \le 1$이고 $h'(u) \ge 0$이다. $h$는 단조증가이므로 $u \ge 0$에서 $h(u) \ge 0$이다.

이제 $0 < t \le 1$이라 하고 $K = \bigl\lfloor \frac{1}{t} \bigr\rfloor$로 두자. $K \ge 1$이고 $\frac{1}{t} < K + 1 \le 2K$이다. (1)의 급수의 항은 모두 양수이므로 $j \le K$인 항만 남기고 위의 부등식을 $u = jt$에 쓰면
$$
\begin{aligned}
L(t) &\ge \sum_{j=1}^{K} \frac{1}{j}\Bigl( \frac{1}{jt} - \frac{1}{2} \Bigr) \\
&= \frac{1}{t} \sum_{j=1}^{K} \frac{1}{j^2} - \frac{1}{2} \sum_{j=1}^{K} \frac{1}{j}
\end{aligned}
$$
이다.

첫째 합을 보자. $j \ge 2$이면 $\frac{1}{j^2} \le \frac{1}{j - 1} - \frac{1}{j}$이므로, [[telescoping-sum|망원 합]]의 (2)에 의해 $K < M$인 모든 정수 $M$에서 $\sum_{j=K+1}^{M} \frac{1}{j^2} \le \frac{1}{K} - \frac{1}{M} \le \frac{1}{K}$이다. 따라서 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]의 (4)와 [[sum-of-a-series|급수의 합의 기호]]의 (2), (4)에 의해
$$
\sum_{j=1}^{K} \frac{1}{j^2} \ge \frac{\pi^2}{6} - \frac{1}{K}
$$
이고, $\frac{1}{tK} < 2$이므로 $\frac{1}{t}\sum_{j=1}^{K} \frac{1}{j^2} \ge \frac{\pi^2}{6t} - 2$이다.

둘째 합은 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (6)에 의해 $1 + \ln K$ 이하이고, $K \le \frac{1}{t}$이므로 $1 + \ln\frac{1}{t}$ 이하이다. 두 어림을 합치면
$$
\begin{aligned}
L(t) &\ge \frac{\pi^2}{6t} - 2 \\
&\qquad - \frac{1}{2}\Bigl( 1 + \ln\frac{1}{t} \Bigr)
\end{aligned}
$$
이고, 이것이 둘째 부등식이다.

**3의 증명.** (2)의 두 부등식에 $t$를 곱하면
$$
0 \le \frac{\pi^2}{6} - tL(t) \le \frac{5}{2}\,t + \frac{t}{2}\ln\frac{1}{t}
$$
이다. $y = \frac{1}{\sqrt{t}}$로 두면 $\ln\frac{1}{t} = 2\ln y \le 2(y - 1) \le 2y$이다([[laws-of-logarithm|로그의 성질]]의 (3), [[natural-logarithm|자연로그]]의 (6)). 따라서 $\frac{t}{2}\ln\frac{1}{t} \le \frac{t}{\sqrt{t}} = \sqrt{t}$이다.
:::

## 예시와 반례

:::example[$t = 0.1$에서의 값]
$L(0.1)$은 약 $14.375$입니다. (2)의 상한 $\frac{\pi^2}{0.6}$은 약 $16.449$이고 아래 어림은 약 $12.798$입니다. (3)의 가운데 값은 약 $0.207$이고 오른쪽은 약 $0.566$입니다.
:::

:::example[$t = 0.01$에서의 값]
$L(0.01)$은 약 $161.271$이고, 상한은 약 $164.493$, 아래 어림은 약 $159.691$입니다. $t$가 $10$배 작아지는 동안 상한과의 차는 $2.07$에서 $3.22$로 늘었을 뿐입니다. $\frac{1}{2}\ln\frac{1}{t}$이 그만큼 천천히 커지기 때문입니다.
:::

:::counterexample[상한과의 차를 상수로 묶기]
아래 어림에서 $\frac{1}{2}\ln\frac{1}{t}$을 빼고 "$0 < t \le 1$이면 $L(t) \ge \frac{\pi^2}{6t} - \frac{5}{2}$"라고 하면 거짓입니다. $t = 0.01$에서 $\frac{\pi^2}{6t} - L(t)$는 약 $3.22$로 $\frac{5}{2}$보다 큽니다.
:::

:::counterexample[(2)의 아래 어림을 모든 $t$에 쓰기]
증명은 $t \le 1$을 $K \ge 1$에서 씁니다. $t = 2$이면 $\bigl\lfloor \frac{1}{2} \bigr\rfloor = 0$이어서 남길 항이 없고, $\frac{1}{K}$도 정해지지 않습니다. (1)과 (2)의 첫째 부등식에는 이 제한이 필요하지 않습니다.
:::

## 확인 질문

:::check[(3)에서 $t$가 $0$에 가까워지면 $tL(t)$는 어떻게 되는가?]
오른쪽의 $\frac{5}{2}t + \sqrt{t}$가 얼마든지 작아지므로 $tL(t)$는 $\frac{\pi^2}{6}$에 얼마든지 가까워집니다. 얼마나 가까운지는 (3)의 부등식이 $t$의 식으로 말해 줍니다.
:::

:::check[(1)의 급수에서 $j = 1$인 항만 남기면 어떤 부등식이 나오는가?]
$L(t) \ge \frac{1}{\exp(t) - 1}$입니다. $t$가 작을 때 이것은 $\frac{1}{t}$에 가깝고, $\frac{\pi^2}{6t}$의 상수 $\frac{\pi^2}{6}$보다 작은 $1$만 얻습니다. 상수를 맞추려면 $j$가 $\frac{1}{t}$까지인 항을 모두 써야 합니다.
:::
