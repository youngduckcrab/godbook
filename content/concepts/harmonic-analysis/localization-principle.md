---
title: 국소화 원리
title_en: Localization Principle
aliases: [리만의 국소화 원리, 푸리에 급수의 국소성, localization principle for Fourier series, Riemann localization principle]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "적분가능한 두 2π-주기함수 f, g 가 열린구간 J 에서 같으면, J 의 모든 점 x 에서 s_N(f; x) − s_N(g; x) 는 0 으로 간다. 따라서 J 의 점에서 f 의 푸리에 급수가 복소수 L 로 수렴하는 것은 정확히 g 의 푸리에 급수가 L 로 수렴할 때이다. 특히 J 에서 상수 c 인 함수의 푸리에 급수는 J 의 모든 점에서 c 로 수렴한다."
requires: [interval, order-properties-of-reals, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, dirichlet-convergence-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.5소절 Localization, Corollary 11.8.12 와 그 앞뒤 문단 (p.203); 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤 문단 (pp.194–195)"
    checked: original
    note: "출처의 Corollary 11.8.12(p.203)는 2π-주기이고 [−π, π] 에서 리만 적분가능한 f 가 열린구간 J 의 모든 x 에서 f(x) = 0 이면 J 의 모든 x 에서 lim s_N(f; x) = 0 이라고 진술하고, 'In particular'로 f, g 가 J 에서 같으면 J 의 모든 x 에서 (s_N(f; x)) 가 수렴하는 것은 정확히 (s_N(g; x)) 가 수렴할 때라고 진술한다. 증명은 정리 11.8.10 에서 M = 0 으로 두는 것과 f − g 를 보는 것, s_N(f − g) = s_N(f) − s_N(g) 의 한 줄이다. (2)는 'In particular'를 두 극한이 같다는 것까지 넣어 진술한 것이고, (3)의 c = 0 인 경우가 Corollary 의 첫 진술이다. 그 앞 문장은 수렴이 x 의 한 근방에서의 f 만으로 정해진다고 적는다. 증명 문단의 끝은 수렴의 빠르기는 f 의 전체 모양에 달렸다고 적고, 그 뒤 문단은 스톤–바이어슈트라스 정리가 주는 삼각다항식은 부분합 s_N 이 아닐 수 있다고 적는다. 예시 '계단함수의 (0, π) 위의 점'과 반례 '열린구간의 끝점에서의 계단함수'의 h 는 Example 11.8.3(p.194)의 계단함수와 π 의 홀수배에서만 다르고, 반례의 s_N(h; 0) = 0 은 그 뒤 문단(p.195)이 적는 것과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 보조 사실 (3)의 증명 길(ψ/sin(t/2) 의 유계와 리만–르베그)과 국소화 (2)의 극한 일치를 표본 확인했다."
added: 2026-12-03
---

:::statement
열린구간은 [[interval]]의 것이다. 적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$f$, $g$를 적분가능한 $2\pi$-주기함수, $J = (a, b)$를 열린구간이라 하자($a < b$). 다음이 성립한다.

1. (부분합의 차) $J$의 모든 $y$에서 $f(y) = g(y)$이면, $J$의 모든 $x$와 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $|s_N(f; x) - s_N(g; x)| < \varepsilon$이다.
2. (수렴이 같다) $J$의 모든 $y$에서 $f(y) = g(y)$이면, $J$의 모든 $x$와 모든 복소수 $L$에 대하여, $f$의 푸리에 급수가 $x$에서 $L$로 수렴하는 것은 정확히 $g$의 푸리에 급수가 $x$에서 $L$로 수렴할 때이다. 특히 $f$의 푸리에 급수가 $x$에서 수렴하는 것은 정확히 $g$의 푸리에 급수가 $x$에서 수렴할 때이다.
3. (상수인 구간) $c$가 복소수이고 $J$의 모든 $y$에서 $f(y) = c$이면, $J$의 모든 $x$에서 $f$의 푸리에 급수는 $x$에서 $c$로 수렴한다. 특히 $J$에서 $f$가 $0$이면 $J$의 모든 $x$에서 $0$으로 수렴한다.
:::

:::english
Open intervals are those of the entry on intervals. Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of a Fourier series. Complex numbers and the convention of using real numbers in place of complex numbers are those of the entries on complex numbers and the complex field, and the modulus is that of the entry on the modulus of a complex number.

Let $f$, $g$ be integrable $2\pi$-periodic functions and $J = (a, b)$ an open interval ($a < b$). The following hold.

1. (Difference of partial sums) If $f(y) = g(y)$ for every $y$ in $J$, then for every $x$ in $J$ and every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that $|s_N(f; x) - s_N(g; x)| < \varepsilon$ for every integer $N \ge N_0$.
2. (Same convergence) If $f(y) = g(y)$ for every $y$ in $J$, then for every $x$ in $J$ and every complex number $L$, the Fourier series of $f$ converges at $x$ to $L$ exactly when the Fourier series of $g$ converges at $x$ to $L$. In particular, the Fourier series of $f$ converges at $x$ exactly when the Fourier series of $g$ converges at $x$.
3. (An interval of constancy) If $c$ is a complex number and $f(y) = c$ for every $y$ in $J$, then for every $x$ in $J$ the Fourier series of $f$ converges at $x$ to $c$. In particular, if $f$ is $0$ on $J$, it converges to $0$ at every $x$ in $J$.
:::

## 직관

푸리에 계수는 한 주기 전체에 걸친 적분이므로, $J$ 밖에서 $f$를 바꾸면 계수가 바뀔 수 있습니다. 그런데도 $J$ 안의 점에서 부분합이 어디로 가는지는 바뀌지 않는다는 것이 이 정리입니다. $f$와 $g$가 $J$에서 같으면 $f - g$는 $x$ 근처에서 $0$이고, $0$인 함수는 [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (1)의 가정을 $M = 0$으로 만족하므로 $f - g$의 부분합은 $x$에서 $0$으로 갑니다. 부분합은 함수에 대하여 선형이므로 이것이 $s_N(f; x) - s_N(g; x)$입니다.

정리가 말하는 것은 수렴하는지와 그 극한이고, 얼마나 빨리 가는지는 아닙니다. 같은 $N$에서 $s_N(f; x)$와 $s_N(g; x)$는 다를 수 있고(아래 예시에서 $N = 0$이면 $0$과 $1$), 이 정리는 그 차가 얼마나 빨리 $0$으로 가는지 말하지 않습니다.

$x$가 $J$의 점이라는 것, 곧 $x$의 양쪽에 $f = g$인 구간이 있다는 것이 쓰입니다. $J$의 끝점에서는 결론이 성립하지 않을 수 있습니다(아래 반례).

## 증명

:::idea
$x \in J$이면 $x$를 가운데에 둔 작은 구간이 $J$ 안에 있습니다. 그 구간에서 $f - g = 0$이므로 [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (1)을 $M = 0$으로 $f - g$에 쓰고, [[fourier-partial-sums|푸리에 급수의 부분합]]의 (2)의 선형성을 씁니다.
:::

:::hint
$\delta = \min(x - a, b - x)$로 두면 $0 < |t| < \delta$에서 $x + t \in J$입니다.
:::

:::proof
**1의 증명.** $x \in J$라 하자. $a < x < b$이므로 $\delta = \min(x - a, b - x)$는 양의 실수이고, $|t| < \delta$이면 $a < x + t < b$이다. [[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $F = f - g$는 적분가능한 $2\pi$-주기함수이다. $|t| < \delta$이면 $x + t \in J$이므로 $F(x + t) = f(x + t) - g(x + t) = 0$이고, 특히 $F(x) = 0$이다. 따라서 $0 < |t| < \delta$에서 $|F(x + t) - F(x)| = 0 \le 0 \cdot |t|$이므로, [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (1)을 $M = 0$으로 쓰면 $F$의 푸리에 급수는 $x$에서 $F(x) = 0$으로 수렴한다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (2)에 의해 모든 $N$에서 $s_N(F; x) = s_N(f; x) - s_N(g; x)$이므로, 같은 항목의 (4)의 (i)에 의해 결론이 나온다.

**2의 증명.** $x \in J$이고 $L$이 복소수라 하자. $g$의 푸리에 급수가 $x$에서 $L$로 수렴한다고 하자. $\varepsilon > 0$이면 (1)에 의해 $N_1$이 있어 $N \ge N_1$에서 $|s_N(f; x) - s_N(g; x)| < \varepsilon/2$이고, [[fourier-partial-sums|푸리에 급수의 부분합]]의 (4)의 (i)에 의해 $N_2$가 있어 $N \ge N_2$에서 $|s_N(g; x) - L| < \varepsilon/2$이다. $N \ge \max(N_1, N_2)$이면 [[complex-triangle-inequality]]의 (2)에 의해 $|s_N(f; x) - L| < \varepsilon$이다. 따라서 $f$의 푸리에 급수는 $x$에서 $L$로 수렴한다. $f$와 $g$의 자리를 바꾸면 반대 방향이 나온다. 마지막 문장은 앞 문장을 모든 $L$에 쓴 것이다.

**3의 증명.** 값이 $c$인 상수함수 $\mathbb{R} \to \mathbb{C}$를 $g$라 하자. 이것은 차수가 $0$ 이하인 삼각다항식이므로 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 적분가능한 $2\pi$-주기함수이고, [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $0$ 이상인 모든 $N$과 모든 실수 $x$에서 $s_N(g; x) = c$이다. 따라서 $g$의 푸리에 급수는 모든 $x$에서 $c$로 수렴한다. $J$에서 $f = g$이므로 (2)에 의해 $J$의 모든 $x$에서 $f$의 푸리에 급수는 $x$에서 $c$로 수렴한다. $c = 0$이면 마지막 문장이다.
:::

## 예시와 반례

:::example[계단함수의 (0, π) 위의 점]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $0 < y < \pi$에서 $h(y) = 1$입니다. (3)을 $J = (0, \pi)$, $c = 1$로 쓰면, $0 < x < \pi$인 모든 $x$에서 $h$의 푸리에 급수는 $x$에서 $1$로 수렴합니다. 같은 항목의 (2)에 의해 $s_N(h; x) = \sum_{n=1}^{N} b_n(h)\sin(nx)$이므로, 예를 들어 $x = \pi/2$에서
$$
\sum_{n=1}^{N} \frac{2\bigl(1 - (-1)^n\bigr)}{\pi n}\sin\Bigl(\frac{n\pi}{2}\Bigr)
$$
가 $N$이 커지면 $1$로 갑니다. 상수함수 $1$과 $h$는 $(0, \pi)$ 밖의 점(예를 들어 $-\pi/2$)에서 다르고 계수도 다르지만($\hat{h}(0) = 0$), $(0, \pi)$의 점에서 두 급수의 극한은 같습니다.
:::

:::counterexample[열린구간의 끝점에서의 계단함수]
같은 $h$는 $0 \le y < \pi$에서 $1$이므로 $x = 0$도 $h = 1$인 구간 $[0, \pi)$에 들어 있습니다. 그러나 같은 항목의 (2)에 의해 모든 $N$에서 $s_N(h; 0) = 0$이므로 $h$의 푸리에 급수는 $0$에서 $0$으로 수렴하고, $1$로는 수렴하지 않습니다. $0$은 $h = 1$인 열린구간의 점이 아니기 때문입니다. $0$을 품는 열린구간은 음수도 품고, 그 음수에서 $h = -1$입니다.
:::

## 확인 질문

:::check[$J$에서 $f = g$이면 $\hat{f}(0) = \hat{g}(0)$인가?]
그렇지 않을 수 있습니다. 위 예시에서 $h$와 상수함수 $1$은 $(0, \pi)$에서 같지만 $\hat{h}(0) = 0$이고 상수함수 $1$의 $0$번째 계수는 $1$입니다([[fourier-coefficients|푸리에 계수]]의 (6)). 같은 것은 $J$의 점에서 두 급수가 수렴하는지와 그 극한입니다.
:::

:::check[$J$가 $[-\pi, \pi]$보다 길어도 되는가?]
됩니다. 진술은 $a < b$만 요구합니다. 다만 예를 들어 $J = (-10, 10)$이면 $J$는 $[-\pi, \pi]$를 품으므로 $[-\pi, \pi]$에서 $f = g$이고, 주기성에 의해 $f = g$가 $\mathbb{R}$ 전체에서 성립합니다. 그러면 계수가 모두 같아 결론은 당연합니다. 정리가 쓸모 있는 것은 $J$가 짧을 때입니다.
:::
