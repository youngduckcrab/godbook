---
title: x coth x 의 멱급수
title_en: Power Series of x coth x
aliases: [x coth x 의 전개, 쌍곡코탄젠트의 멱급수, power series of x coth x, expansion of the hyperbolic cotangent]
kind: theorem
field: real-analysis
msc: ["40A30", "33B10"]
level: undergrad
summary: "0 에서 1, 그 밖에서 x coth x 인 함수는 실수 전체에서 연속인 짝함수이고, |x| < π 에서 상수항이 1 이고 x 의 2k 제곱의 계수가 2(−1)^{k+1}π^{−2k} Σ 1/n^{2k} 인 멱급수의 합이다. 부분분수 급수의 각 항을 등비급수로 펼치고 합의 순서를 바꾸어 얻는다. |x| ≥ π 에서는 이 급수가 발산한다."
requires: [partial-fractions-of-hyperbolic-cotangent, real-valued-function, definition-of-pi, sum-of-a-series, absolute-convergence, continuous-function, comparison-test, fubini-for-double-series, terms-of-convergent-series-tend-to-zero, hyperbolic-cosine-and-sine, pointwise-convergence-examples, parseval-examples]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "cot_series_rep (Mathlib/Analysis/SpecialFunctions/Trigonometric/Cotangent.lean:228–235)"
    checked: original
    note: "증명의 출발점인 부분분수 급수의 근거이다. 출처의 진술은 정수가 아닌 복소수에서의 코탄젠트의 것이다. 이 항목의 증명은 그 급수의 항을 등비급수로 펼치고 합의 순서를 바꾸는 것으로, 이 사이트가 썼다."
  - ref: perez-marco-riemann-hypothesis
    loc: "1절 Euler transalgebraic world (pp.2–3)"
    checked: original
    note: "출처는 사인의 무한 곱을 펼친 멱급수와 사인의 멱급수의 계수를 비교해 ζ(2) 와 ζ(4) 를 얻는 오일러의 논법을 적는다. 제타 값이 멱급수의 계수에 나타난다는 점이 (3)과 같고, 여기서는 곱 대신 부분분수의 합을 펼친다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
쌍곡코탄젠트 $\coth$는 [[partial-fractions-of-hyperbolic-cotangent]], 실함수와 값으로 정한 함수는 [[real-valued-function]], 연속은 [[continuous-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 급수의 합 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series]], 절대수렴은 [[absolute-convergence]]의 것이다.

$h(0) = 1$이고 $x \ne 0$이면 $h(x) = x\coth x$인 실함수 $h : \mathbb{R} \to \mathbb{R}$를 생각한다. 또 자연수 $k$에 대하여
$$
s_{2k} = \sum_{n=1}^{\infty} \frac{1}{n^{2k}}
$$
로 둔다. $2k \ge 2$이므로 [[comparison-test]]의 (6)에 의해 이 급수는 수렴한다. $h$와 $s_{2k}$는 이 항목 안에서만 쓰는 이름이다.

1. (연속) $h$는 연속함수이고, 모든 실수 $x$에서 $h(-x) = h(x)$이며 $h(x) \ge 1$이다.
2. (원주율을 떼어 낸 꼴) $|t| < 1$인 모든 실수 $t$에서 아래 급수는 절대수렴하고
   $$
   h(\pi t) = 1 + 2\sum_{k=1}^{\infty} (-1)^{k+1} s_{2k}\,t^{2k}
   $$
   이다.
3. (멱급수) $|x| < \pi$인 모든 실수 $x$에서 아래 급수는 절대수렴하고
   $$
   h(x) = 1 + 2\sum_{k=1}^{\infty} \frac{(-1)^{k+1} s_{2k}}{\pi^{2k}}\,x^{2k}
   $$
   이다.
4. (범위 밖) $|t| \ge 1$이면 (2)의 급수는 발산하고, $|x| \ge \pi$이면 (3)의 급수는 발산한다.
:::

:::english
The hyperbolic cotangent $\coth$, real functions and functions given by values, continuity and the number $\pi$ are those of their entries. The sum $\sum_{n=1}^{\infty}$ of a series and absolute convergence are those of their entries.

Consider the real function $h : \mathbb{R} \to \mathbb{R}$ with $h(0) = 1$ and $h(x) = x\coth x$ for $x \ne 0$. For a natural number $k$ put
$$
s_{2k} = \sum_{n=1}^{\infty} \frac{1}{n^{2k}}.
$$
Since $2k \ge 2$, this series converges by (6) of the entry on the comparison test. The names $h$ and $s_{2k}$ are used only within this entry.

1. (Continuity) $h$ is a continuous function, and $h(-x) = h(x)$ and $h(x) \ge 1$ for every real $x$.
2. (The form with $\pi$ removed) For every real $t$ with $|t| < 1$ the series below converges absolutely, and
   $$
   h(\pi t) = 1 + 2\sum_{k=1}^{\infty} (-1)^{k+1} s_{2k}\,t^{2k}.
   $$
3. (Power series) For every real $x$ with $|x| < \pi$ the series below converges absolutely, and
   $$
   h(x) = 1 + 2\sum_{k=1}^{\infty} \frac{(-1)^{k+1} s_{2k}}{\pi^{2k}}\,x^{2k}.
   $$
4. (Outside the range) The series in (2) diverges if $|t| \ge 1$, and the series in (3) diverges if $|x| \ge \pi$.
:::

## 직관

부분분수 급수에 $t$를 곱하면 $\pi t\coth(\pi t) = 1 + \sum_{n=1}^{\infty} \frac{2t^2}{t^2 + n^2}$입니다. $|t|$가 $1$보다 작으면 $\frac{t^2}{n^2}$도 $1$보다 작으므로, 항마다 등비급수 $\frac{t^2}{n^2} - \frac{t^4}{n^4} + \frac{t^6}{n^6} - \cdots$으로 펼칠 수 있습니다. $t$의 같은 거듭제곱끼리 모으면 $t^{2k}$의 계수에 $\frac{1}{n^{2k}}$을 모든 $n$에 걸쳐 더한 수가 나타납니다. 한 함수의 멱급수 계수에 $\sum \frac{1}{n^2}, \sum \frac{1}{n^4}, \dots$이 한꺼번에 들어가는 것입니다.

펼치는 데 $|t| < 1$이 필요한 것은 $n = 1$인 항 때문입니다. $h$는 실수 전체에서 연속인데도 급수는 $|x| < \pi$에서만 수렴합니다. 실수만 보면 까닭이 드러나지 않지만, 복소수에서 $t^2 + n^2$은 $t = in$과 $t = -in$에서 $0$이 되고 그 가운데 $0$에서 가장 가까운 것이 거리가 $1$인 $i$와 $-i$입니다.

모으는 순서를 바꾸는 일에는 근거가 필요합니다. 부호가 번갈아 나오는 항이 두 방향으로 무한히 늘어서 있기 때문입니다. 절댓값을 모두 더해도 유한하다는 것을 먼저 확인합니다.

## 증명

:::idea
$a_{n,k} = (-1)^{k+1}\bigl(\frac{t}{n}\bigr)^{2k}$을 $k$에 대해 먼저 더하면 부분분수의 항이, $n$에 대해 먼저 더하면 $s_{2k}$가 나온다. 절댓값의 합이 유한하므로 두 순서의 합이 같다.
:::

:::hint
$|t| < 1$이면 모든 자연수 $n$에서 $n^2 - t^2 \ge n^2(1 - t^2)$입니다.
:::

:::proof
**(1).** $x \ne 0$이면 $h(-x) = (-x)\coth(-x) = x\coth x = h(x)$이다([[partial-fractions-of-hyperbolic-cotangent]]의 (1)). 그 항목의 (2)에 $t$를 곱하면 $t \ne 0$에서
$$
h(\pi t) = 1 + \sum_{n=1}^{\infty} \frac{2t^2}{t^2 + n^2} \qquad (\ast)
$$
이고, $t = 0$에서는 양변이 $1$이다. 항이 모두 $0$ 이상이므로 $h \ge 1$이다. $x \ne 0$에서는 $\sinh x \ne 0$이고 $\cosh$, $\sinh$가 연속이므로([[hyperbolic-cosine-and-sine]]의 (4)) $h$는 연속이다. $0 < |t| \le 1$이라 하고 그 항목의 (3)을 $T = |t|$, $N = 1$로 쓰면
$$
\begin{aligned}
|h(\pi t) - 1| &\le |t|\Bigl(\frac{2|t|}{t^2 + 1} + 2|t|\Bigr) \\
&\le 4t^2
\end{aligned}
$$
이므로 $h(x)$는 $x$가 $0$으로 갈 때 $1 = h(0)$으로 수렴하고, $h$는 $0$에서도 연속이다.

**(2).** $|t| < 1$이라 하고 자연수 $n$, $k$에서 $a_{n,k} = (-1)^{k+1}\bigl(\frac{t}{n}\bigr)^{2k}$로 두자. $r = \frac{t^2}{n^2}$으로 두면 $0 \le r < 1$이고 $|a_{n,k}| = r^k$이다. [[sum-of-a-series]]의 (6)의 (iii)에 의해
$$
\begin{aligned}
\sum_{k=1}^{\infty} |a_{n,k}| &= \frac{r}{1 - r} = \frac{t^2}{n^2 - t^2} \\
&\le \frac{t^2}{1 - t^2} \cdot \frac{1}{n^2}
\end{aligned}
$$
이다. 마지막은 $n^2 - t^2 \ge n^2 - n^2t^2$에서 나온다. $\frac{1}{n^2}$의 급수가 수렴하므로 행마다 더한 $|a_{n,k}|$의 반복합은 실수이고, [[fubini-for-double-series]]의 가정이 성립한다. 그 항목의 (2)에 의해
$$
\sum_{n=1}^{\infty} \sum_{k=1}^{\infty} a_{n,k} = \sum_{k=1}^{\infty} \sum_{n=1}^{\infty} a_{n,k}
$$
이고, 오른쪽의 바깥 급수는 절대수렴한다.

왼쪽에서 [[sum-of-a-series]]의 (6)의 (iii)을 공비 $-r$에 쓰면
$$
\begin{aligned}
\sum_{k=1}^{\infty} a_{n,k} &= -\sum_{k=1}^{\infty} (-r)^k \\
&= \frac{r}{1 + r} = \frac{t^2}{t^2 + n^2}
\end{aligned}
$$
이다. 오른쪽에서 $\sum_{n=1}^{\infty} a_{n,k} = (-1)^{k+1}s_{2k}\,t^{2k}$이다. $(\ast)$에 의해 왼쪽의 두 배에 $1$을 더한 것이 $h(\pi t)$이므로 결론이 나온다.

**(3).** $t = \frac{x}{\pi}$로 두면 $|t| < 1$이고 $t^{2k} = \frac{x^{2k}}{\pi^{2k}}$이므로 (2)이다.

**(4).** $s_{2k}$는 $0$ 이상인 항의 합이고 첫 항이 $1$이므로 $s_{2k} \ge 1$이다. $|t| \ge 1$이면 (2)의 급수의 $k$번째 항의 절댓값은 $s_{2k}t^{2k} \ge 1$이라 항이 $0$으로 수렴하지 않는다. [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)에 의해 수렴하는 급수의 항은 $0$으로 수렴하므로 급수는 발산한다. $|x| \ge \pi$이면 $t = \frac{x}{\pi}$에 이것을 쓴다.
:::

## 예시와 반례

:::example[처음 몇 항]
$s_2 = \frac{\pi^2}{6}$([[pointwise-convergence-examples]]의 (3))이고 $s_4 = \frac{\pi^4}{90}$([[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 (4))이므로 (3)은 $h(x) = 1 + \frac{x^2}{3} - \frac{x^4}{45} + \cdots$으로 시작합니다. $x = 1$에서 이 세 항의 합은 $1.3111\cdots$이고 $\coth 1$은 $1.3130\cdots$입니다. $\pi$의 거듭제곱이 모두 약분되어 계수가 유리수입니다.
:::

:::counterexample[함수는 연속인데 급수가 발산하는 점]
$x = \pi$에서 $h(\pi) = \pi\coth\pi$는 $3.153\cdots$인 실수이지만, (4)에 의해 (3)의 급수는 발산합니다. 항이 $2s_2, -2s_4, 2s_6, \dots$이라 부호만 번갈아 바뀌고 절댓값은 $2$ 아래로 내려가지 않습니다. $h$를 $\pi$에서 계산할 때는 부분분수 급수를 써야 합니다.
:::

## 확인 질문

:::check[(3)에 홀수 제곱의 항이 없는 까닭은 무엇인가?]
$h$가 짝함수이기 때문이라고도 할 수 있고, 계산으로는 부분분수의 항 $\frac{2t^2}{t^2 + n^2}$이 $t^2$만의 식이어서 등비급수로 펼쳐도 짝수 제곱만 나오기 때문입니다. 그래서 $\sum \frac{1}{n^3}$ 같은 홀수 제곱의 합은 이 계수에 나타나지 않습니다.
:::

:::check[절댓값의 합이 유한하다는 확인에서 |t| < 1 은 어디에 쓰였는가?]
두 곳입니다. 먼저 $n = 1$에서 공비 $t^2$이 $1$보다 작아야 등비급수가 수렴합니다. 또 $1 - t^2 > 0$이어야 $\frac{t^2}{n^2 - t^2}$을 $\frac{1}{n^2}$의 상수배로 누를 수 있습니다.
:::
