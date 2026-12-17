---
title: 체비쇼프 부등식과 정규 근사의 비교
title_en: Chebyshev's Inequality Compared with the Normal Approximation
aliases: [체비쇼프 어림과 정규 어림, 이항분포의 꼬리의 두 어림, Chebyshev versus normal approximation, Chebyshev and de Moivre–Laplace bounds]
kind: proposition
field: probability
msc: ["60F05", "60E15"]
level: undergrad
summary: 베르누이 시행의 성공 횟수가 평균에서 표준편차의 A배 이상 벗어날 확률은 n 이 커지면 2(1 − Φ(A)) 로 가고 이 수는 체비쇼프 부등식의 위 끝 1/A² 보다 늘 작다는 것, n = 10000 인 동전에서 체비쇼프 부등식이 주는 아래 끝과, 드무아브르–라플라스 정리의 명시적 어림이 A = 1 에서는 더 나은 아래 끝을 주고 A = 3 에서는 아무것도 주지 않는다는 것을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, exponential-function, laws-of-exponential-function, definition-of-pi, sequence, limit-of-sequence, limit-of-sum-and-product, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, chebyshev-inequality, binomial-distribution, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds, local-de-moivre-laplace-theorem, de-moivre-laplace-theorem, one-sided-de-moivre-laplace, de-moivre-laplace-for-bernoulli-trials]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1절 Discrete Random Variables 의 Chebyshev Inequality 소절과 Example 8.3 (p.305–310, prob.txt 줄 15468–15730), 9.1절 연습문제 4 (p.338, 줄 17072–17076), 9.3절 Example 9.9 (p.358–359, 줄 18044–18096), 9.3절 연습문제 6 (p.362, 줄 18255–18264), 8.1절 Example 8.1 (p.306, 줄 15523–15530), 8.2절 연습문제 5 (p.321, 줄 16289–16298), 9.1절 Example 9.2 (p.332, 줄 16776–16798)"
    checked: original
    note: "출처는 체비쇼프 부등식이 큰 수의 법칙을 증명하지만 확률에 대해서는 'a very crude inequality' 이고, 그 힘은 어떤 확률변수에나 성립한다는 데 있다고 적는다(p.308). Example 8.3(p.310)은 성공 확률 .3 인 베르누이 시행에서 체비쇼프의 어림 P(.2 < A_100 < .4) ≥ .79 를 실제 값 .962549 와 견준다. 9.1절 연습문제 4(p.338)는 동전 1,000,000번에서 앞면의 수가 499,500 과 500,500 사이, 499,000 과 501,000 사이, 498,500 과 501,500 사이일 확률을 체비쇼프 부등식과 출처가 Central Limit Theorem 이라 부르는 정리로 어림하라고 묻는다. 표준편차가 500 이므로 이것은 평균에서 표준편차의 1, 2, 3 배 안에 들 확률이고, 예시 '동전 $10000$번에서 표준편차의 $1$, $2$, $3$배 안'은 같은 짜임을 n = 10000 에서 계산한 것이다. Example 9.9(p.358–359)는 측량의 평균에 대해 체비쇼프로는 n ≥ 80 이, 정규 어림으로는 n = 16 이 필요하다고 견주고, 정규 어림은 n 이 충분히 크다는 가정에 기대며 그 정리는 n 이 얼마나 커야 하는지 말하지 않는다고 적는다('The Central Limit Theorem here says nothing about how large n has to be'). 연습문제 6(p.362)은 그 정리가 대개 체비쇼프 부등식보다 좋은 어림을 준다고 적고 두 어림의 그래프를 견주라고 묻는다. Example 8.1(p.306)은 아무 확률변수에서 평균과 표준편차의 k 배 넘게 벗어날 확률이 1/k² 이하라고 적는데, 이것이 (1)의 마지막 문장의 꼴이다. 8.2절 연습문제 5(p.321)는 정규분포에서 P(|X| ≥ 1), P(|X| ≥ 2), P(|X| ≥ 3) 의 체비쇼프 어림을 넓이 .6827, .9545, .9973 과 견주라고 묻는데, 예시 '꼬리의 극한과 체비쇼프의 위 끝'의 A = 1, 2, 3 칸과 같은 비교이다. 반례 '동전 $100$번에서 $|k - 50| \\ge 10$일 확률'은 출처 Example 9.2(p.332)가 동전 100번에서 표준편차의 두 배를 넘게 벗어나지 않을 확률을 묻는다고 적는 것과 같은 n, p, 같은 배수이다. 이 항목의 (1)은 꼬리의 극한이 체비쇼프의 위 끝보다 작다는 것을 모든 A > 0 에서 증명하고, (3)과 (4)는 n 하나에서 정리의 명시적 어림이 무엇을 보장하는지를 계산한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반 칸 보정의 반례(n = 20, p = 3/10), 동전 100번의 꼬리, n = 10^4 의 어림을 다시 계산"
updated: 2026-12-17
---

:::statement
성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간, 그 확률 $P$와 성공 횟수 $k$, $P\bigl(|k - np| \ge A\sqrt{npq}\bigr)$ 같은 기호는 [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 것이다. 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $B_n(A)$는 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 것이다. 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. 아래에서 $p$는 $0 < p < 1$인 실수이고 $q = 1 - p$이다.

1. (꼬리의 극한과 체비쇼프의 위 끝) $A$가 양의 실수이면, $n$번째 항이 $n$번째 확률공간에서의 $P\bigl(|k - np| \ge A\sqrt{npq}\bigr)$인 수열은 $2\bigl(1 - \Phi(A)\bigr)$로 수렴하고
   $$
   2\bigl(1 - \Phi(A)\bigr) < \frac{1}{A^2}
   $$
   이다. 한편 모든 $n$에서 $P\bigl(|k - np| \ge A\sqrt{npq}\bigr) \le 1/A^2$이다.
2. (동전 $10000$번의 체비쇼프 어림) $n = 10000$, $p = 1/2$이면 $np = 5000$, $\sqrt{npq} = 50$이고, $0$ 이상인 모든 정수 $d$에서
   $$
   \begin{aligned}
   &P(|k - 5000| \le d) \\
   &\quad \ge 1 - \frac{2500}{(d + 1)^2}
   \end{aligned}
   $$
   이다. 여기서 $P(|k - 5000| \le d)$는 사건 $\{|k - 5000| \le d\}$의 확률이다. 특히 $d = 50$, $100$, $150$에서 오른쪽은 각각 $101/2601$, $7701/10201$, $20301/22801$이다.
3. (명시적 어림이 더 나은 경우) $n = 10000$, $p = 1/2$이면
   $$
   P(|k - 5000| \le 50) > \frac{409}{1800} > \frac15
   $$
   이다. (2)의 오른쪽은 $d = 50$에서 $101/2601 < 1/25$이다.
4. (명시적 어림이 아무것도 주지 않는 경우) $n = 10000$, $p = 1/2$이고 $a = -3$, $b = 3$이면 $\sqrt{npq} \ge 2 \cdot 3$이지만, 베르누이 시행의 드무아브르–라플라스 정리의 (2)의 오른쪽은 $1$보다 크다.
:::

:::english
The probability space of $n$ Bernoulli trials with success probability $p$, its probability $P$, the number of successes $k$, and notation such as $P\bigl(|k - np| \ge A\sqrt{npq}\bigr)$ are as in the de Moivre–Laplace theorem for Bernoulli trials. The standard normal density $\varphi(x)$, the cumulative function $\Phi(x)$ and $B_n(A)$ are as in their entries. Below, $0 < p < 1$ and $q = 1 - p$.

1. (Limit of the tail and Chebyshev's upper bound) If $A$ is a positive real number, the sequence whose $n$th term is $P\bigl(|k - np| \ge A\sqrt{npq}\bigr)$ in the $n$th probability space converges to $2\bigl(1 - \Phi(A)\bigr)$, and
   $$
   2\bigl(1 - \Phi(A)\bigr) < \frac{1}{A^2}.
   $$
   On the other hand, $P\bigl(|k - np| \ge A\sqrt{npq}\bigr) \le 1/A^2$ for every $n$.
2. (Chebyshev's estimate for $10000$ coin tosses) If $n = 10000$ and $p = 1/2$, then $np = 5000$, $\sqrt{npq} = 50$, and for every integer $d \ge 0$
   $$
   \begin{aligned}
   &P(|k - 5000| \le d) \\
   &\quad \ge 1 - \frac{2500}{(d + 1)^2}.
   \end{aligned}
   $$
   For $d = 50$, $100$, $150$ the right-hand side is $101/2601$, $7701/10201$, $20301/22801$ respectively.
3. (A case where the explicit bound is better) If $n = 10000$ and $p = 1/2$, then
   $$
   P(|k - 5000| \le 50) > \frac{409}{1800} > \frac15.
   $$
   The right-hand side of (2) for $d = 50$ is $101/2601 < 1/25$.
4. (A case where the explicit bound gives nothing) If $n = 10000$, $p = 1/2$, $a = -3$, $b = 3$, then $\sqrt{npq} \ge 2 \cdot 3$, but the right-hand side of (2) of the de Moivre–Laplace theorem for Bernoulli trials exceeds $1$.
:::

## 직관

체비쇼프 부등식과 드무아브르–라플라스 정리는 같은 꼬리 확률을 다른 방식으로 다룹니다. 체비쇼프 부등식은 분산만 써서 모든 $n$에서 성립하는 위 끝 $1/A^2$를 줍니다. 드무아브르–라플라스 정리는 $n$이 커질 때의 극한 $2\bigl(1 - \Phi(A)\bigr)$를 줍니다. (1)은 그 극한이 체비쇼프의 위 끝보다 늘 작다는 것이고, $A$가 크면 그 차는 아주 큽니다($A = 3$이면 $1/9$와 $0.0027$).

그러나 극한은 고정된 $n$에서의 확률에 대해 아무것도 보장하지 않습니다. 이 사이트의 드무아브르–라플라스 정리는 $n$ 하나에서의 오차의 위 끝도 주므로, 고정된 $n$에서 두 보장을 견줄 수 있습니다. (3)과 (4)가 보이듯 $n = 10000$에서 어느 쪽이 나은지는 $A$에 따라 다릅니다. $A$가 작으면 체비쇼프의 아래 끝 $1 - 1/A^2$가 $0$ 이하이거나 $0$에 가까워 정리의 어림이 낫고, $A$가 크면 정리의 상수 $B_n(A)$가 $A^3$에 비례해 커져 어림이 $1$을 넘습니다.

## 증명

:::idea
(1)은 가우스 꼬리의 위 끝 $\varphi(A)/A$와 $A\exp(-A^2/2) \le 1$, $\sqrt{2\pi} > 2$로 비교한다. (2)는 체비쇼프 꼴의 꼬리 어림을 여사건에 쓴다. (3)은 정리의 명시적 어림의 상수를 유리수로 위에서 누르고, $\Phi(1) - \Phi(-1)$을 꼬리의 어림으로 아래에서 누른다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. 아래에서 $s = \sqrt{npq}$이다.

**(1)의 증명.** $A > 0$이므로 사건 $\{|k - np| \ge As\}$는 서로소인 두 사건 $\{(k - np)/s \ge A\}$와 $\{(k - np)/s \le -A\}$의 합집합이고, [[properties-of-probability|확률의 성질]]의 (3)에 의해 그 확률은 두 확률의 합이다. [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (4)에 의해 앞의 확률의 수열은 $1 - \Phi(A)$로, 뒤의 확률의 수열은 $\Phi(-A)$로 수렴하고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $\Phi(-A) = 1 - \Phi(A)$이다. [[limit-of-sum-and-product|합과 곱의 극한]]의 (1)에 의해 합의 수열은 $2\bigl(1 - \Phi(A)\bigr)$로 수렴한다.

[[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)에 의해 $1 - \Phi(A) \le \varphi(A)/A$이므로
$$
\begin{aligned}
&A^2 \cdot 2\bigl(1 - \Phi(A)\bigr) \\
&\quad \le 2A\,\varphi(A) \\
&\quad = \frac{2}{\sqrt{2\pi}}\,A\exp\Bigl(-\frac{A^2}{2}\Bigr)
\end{aligned}
$$
이다. [[standard-normal-density|표준정규 밀도함수]]의 (4)에 의해 $A\exp(-A^2/2) \le 1$이다. [[definition-of-pi]]의 (4)에 의해 $\pi > 2$이므로 $2\pi > 4$이고, [[square-root-exists]]의 (2)에 의해 $\sqrt{2\pi} > 2$이다. 따라서 오른쪽은 $1$보다 작고, $A^2$으로 나누면 $2\bigl(1 - \Phi(A)\bigr) < 1/A^2$이다. 마지막 문장은 베르누이 시행의 드무아브르–라플라스 정리의 (1)의 마지막 문장이다.

**(2)의 증명.** $np = 10000/2 = 5000$, $npq = 2500$, $s = 50$이다. $k$의 값은 정수이므로 사건 $\{|k - 5000| \le d\}$의 여사건은 $\{|k - 5000| \ge d + 1\}$이고, 이것은 $A = (d + 1)/50$인 사건 $\{|k - np| \ge As\}$이다. (1)의 마지막 문장에 의해 그 확률은 $1/A^2 = 2500/(d + 1)^2$ 이하이고, 확률의 성질의 (2)에 의해 $P(|k - 5000| \le d) \ge 1 - 2500/(d + 1)^2$이다. $51^2 = 2601$, $101^2 = 10201$, $151^2 = 22801$이므로 세 값은 진술과 같다.

**(3)의 증명.** $a = -1$, $b = 1$로 두면 $A = 1$이고 $s = 50 \ge 2A$이다. 사건 $\{-1 \le (k - 5000)/50 \le 1\}$은 $\{|k - 5000| \le 50\}$이다. 국소 극한 정리의 상수는
$$
\begin{aligned}
B &= B_{10000}(1) \\
&= \frac{\frac32 + 1}{50} + \frac{1}{6 \cdot 2500} \\
&= \frac{751}{15000}
\end{aligned}
$$
이다. $B < 1$이므로 [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해 $\exp(B) \le (1 - B)^{-1}$이고
$$
\exp(B) - 1 \le \frac{B}{1 - B} = \frac{751}{14249} < \frac{1}{18}
$$
이다($751 \cdot 18 = 13518 < 14249$). $b - a + 1/s = 101/50$이고 $1/\sqrt{2\pi} < 1/2$이므로, 베르누이 시행의 드무아브르–라플라스 정리의 (2)의 오른쪽은
$$
\begin{aligned}
&\frac{1}{18} \cdot \frac{101}{50} \cdot \frac12 + \frac{5}{50} \cdot \frac12 \\
&\quad = \frac{101}{1800} + \frac{90}{1800} = \frac{191}{1800}
\end{aligned}
$$
보다 작다. 한편 가우스 꼬리의 어림의 (4)를 $x = 1$에 쓰면 $\Phi(1) - \Phi(-1) \ge 1 - 2\varphi(1)$이다. 지수함수의 성질의 (4)에 의해 $\exp(1/2) \ge 3/2$이므로 $\exp(-1/2) \le 2/3$이고, $\sqrt{2\pi} > 2$이므로 $\varphi(1) = \exp(-1/2)/\sqrt{2\pi} < 1/3$이다. 따라서 $\Phi(1) - \Phi(-1) > 1/3$이고
$$
\begin{aligned}
&P(|k - 5000| \le 50) \\
&\quad > \frac13 - \frac{191}{1800} = \frac{409}{1800} \\
&\quad > \frac{360}{1800} = \frac15
\end{aligned}
$$
이다. $2601 > 2525 = 25 \cdot 101$이므로 $101/2601 < 1/25$이다.

**(4)의 증명.** $A = 3$이고 $s = 50 \ge 6$이다.
$$
\begin{aligned}
&B_{10000}(3) \\
&\quad = \frac{\frac32 \cdot 27 + 3}{50} + \frac{1}{15000} \\
&\quad > \frac{43.5}{50} > \frac{4}{5}
\end{aligned}
$$
이다. 지수함수의 성질의 (4)에 의해 $\exp(B_{10000}(3)) - 1 \ge B_{10000}(3) > 4/5$이다. $\pi < 4$이므로 $\sqrt{2\pi} < 3$이고, $b - a + 1/s > 6$이므로 정리의 (2)의 오른쪽의 첫 항은 $(4/5) \cdot 6/3 = 8/5$보다 크다. 둘째 항은 양수이므로 오른쪽은 $1$보다 크다.
:::

## 예시와 반례

:::example[동전 $10000$번에서 표준편차의 $1$, $2$, $3$배 안]
$n = 10000$, $p = 1/2$이면 표준편차 $\sqrt{npq}$는 $50$입니다. $d = 50, 100, 150$에서 $P(|k - 5000| \le d)$를 직접 더한 값과 두 어림을 계산하면 다음과 같습니다.

| $d$ | 실제 값 | (2)의 아래 끝 | $\Phi(d/50) - \Phi(-d/50)$ |
|---|---|---|---|
| $50$ | $0.687505$ | $0.038831$ | $0.682689$ |
| $100$ | $0.955574$ | $0.754926$ | $0.954500$ |
| $150$ | $0.997389$ | $0.890356$ | $0.997300$ |

정규 근사값과 실제 값의 차는 세 경우 모두 $0.005$보다 작지만, 그것은 계산으로 본 것입니다. 이 $n$에서 보장된 아래 끝으로는, $d = 50$에서 (3)의 $409/1800 = 0.2272\ldots$가 체비쇼프의 $0.038831$보다 크고, $d = 150$에서는 (4)에 의해 정리의 명시적 어림이 아무것도 주지 않아 체비쇼프의 $0.890356$이 남습니다.
:::

:::example[꼬리의 극한과 체비쇼프의 위 끝]
몇 개의 $A$에서 계산하면 다음과 같습니다.

| $A$ | $2\bigl(1 - \Phi(A)\bigr)$ | $1/A^2$ |
|---|---|---|
| $1/2$ | $0.617075$ | $4$ |
| $1$ | $0.317311$ | $1$ |
| $2$ | $0.045500$ | $0.25$ |
| $3$ | $0.002700$ | $0.111111$ |

$A \le 1$이면 $1/A^2 \ge 1$이어서 체비쇼프의 위 끝은 확률에 대해 아무것도 말하지 않습니다.
:::

:::counterexample[동전 $100$번에서 $|k - 50| \ge 10$일 확률]
$n = 100$, $p = 1/2$이면 $\sqrt{npq} = 5$이고, 사건 $\{|k - 50| \ge 10\}$은 $A = 2$의 꼬리입니다. 계산하면 그 확률은 $0.056888$이어서, 극한 $2\bigl(1 - \Phi(2)\bigr) = 0.045500$보다 큽니다. 극한값은 고정된 $n$에서의 위 끝이 아닙니다. 체비쇼프의 위 끝 $1/4$는 이 $n$에서도 성립합니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 체비쇼프 부등식이 확률의 어림으로는 거칠지만 어떤 확률변수에나 성립한다는 데 힘이 있다고 적고, 측량의 예에서 정규 어림이 더 적은 측정 횟수로 충분하다고 하면서도, 그 극한 정리는 $n$이 얼마나 커야 하는지 말하지 않는다고 덧붙입니다. 이 항목의 (3)과 (4)는 이 사이트의 드무아브르–라플라스 정리가 $n$ 하나에서 주는 위 끝으로 그 물음에 한 가지 답을 계산한 것입니다.

## 확인 질문

:::check[$n = 10000$, $p = 1/2$에서 (2)를 $d = 49$에 쓰면 오른쪽은 얼마인가?]
$1 - 2500/50^2 = 0$입니다. $d = 49$이면 여사건은 $A = 1$의 꼬리이고, 체비쇼프의 위 끝 $1/A^2 = 1$은 아무것도 말하지 않습니다. 그래서 (2)가 처음으로 양수를 주는 것은 $d = 50$입니다.
:::

:::check[$A = 1/2$처럼 작은 $A$에서도 (1)의 부등식은 참인가?]
참입니다. (1)은 모든 양의 실수 $A$에서 성립합니다. $A < 1$이면 $1/A^2 > 1$이고, 확률의 극한인 $2\bigl(1 - \Phi(A)\bigr)$는 $\Phi(A) > 1/2$이므로 $1$보다 작습니다.
:::
