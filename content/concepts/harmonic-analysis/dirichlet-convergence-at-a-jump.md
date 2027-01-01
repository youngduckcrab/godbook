---
title: 점프에서의 수렴
title_en: Convergence of Fourier Series at a Jump
aliases: [점프 불연속점에서의 푸리에 급수, 한쪽 극한의 평균으로의 수렴, convergence at a jump discontinuity, Dirichlet's theorem at a jump]
kind: theorem
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "적분가능한 2π-주기함수 f 와 실수 x, 복소수 L₊, L₋ 에 대하여 0 < t < δ 에서 |f(x + t) − L₊| ≤ Mt 이고 |f(x − t) − L₋| ≤ Mt 인 M ≥ 0, δ > 0 이 있으면, f 의 푸리에 급수는 x 에서 (L₊ + L₋)/2 로 수렴한다. f(x) 의 값은 쓰지 않는다. x 의 양쪽 가까이에서 f 가 상수인 경우를 함께 진술한다."
requires: [order-properties-of-reals, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, integral-of-periodic-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, dirichlet-kernel, fourier-partial-sum-as-integral, dirichlet-convergence-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.7소절 Exercises, Exercise 11.8.12 (p.207); 11.8.2소절 Fourier series, Example 11.8.3 뒤 문단 (p.195)"
    checked: original
    note: "출처의 Exercise 11.8.12(p.207)의 (b)는 2π-주기이고 [−π, π] 에서 리만 적분가능한 f, x ∈ ℝ, δ > 0 과 연속미분가능한 g : [x − δ, x] → ℂ, h : [x, x + δ] → ℂ 가 있어 t ∈ [x − δ, x) 에서 f(t) = g(t), t ∈ (x, x + δ] 에서 f(t) = h(t) 이면 lim s_N(f; x) = (g(x) + h(x))/2, 곧 한쪽 극한 둘의 평균임을 증명하게 한다. (a)는 (−π, 0) 에서 0, (0, π) 에서 1 이고 φ(0), φ(π) 는 아무래도 좋은 2π-주기함수 φ 에 대하여 lim s_N(φ; 0) = 1/2 임을 보이게 한다. (1)은 한쪽 극한 대신 복소수 L₊, L₋ 와 t 에 비례하는 어림을 가정하는 꼴이고, 확인 질문 '오른쪽에서 1, 왼쪽에서 0 인 함수의 0 에서의 극한은?'은 (a)와 같은 함수를 (2)로 다룬다. Example 11.8.3 뒤 문단(p.195)은 s_N(h; 0) = 0 이 h(0) 과 다르다고 하고, 괄호 안에서 적당한 점프 불연속점에서는 극한이 두 한쪽 극한의 평균이라고 연습문제를 가리킨다. 예시 '계단함수의 0 에서의 극한'의 극한 0 은 이 s_N(h; 0) = 0 과 같고, 그 h 는 Example 11.8.3(p.194)의 계단함수와 π 의 홀수배에서만 다르다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.2소절 Convergence, Theorem 4.3.1 (p.211); 4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–202), 사각파의 수렴 문단 (p.205); 4.2.4소절 Exercises, Exercise 4.2.6 (p.206); 4.3.5소절 Exercises, Exercise 4.3.11 (p.216), Exercise 4.3.106 (p.217)"
    checked: original
    note: "출처의 Theorem 4.3.1(p.211)은 조각마다 매끄러운 2L-주기함수의 푸리에 급수가 f 가 연속이 아닌 t 에서 (f(t−) + f(t+))/2 로 수렴한다고 진술하고, f(t−), f(t+) 는 4.3.2소절 첫머리(p.210)에서 한쪽 극한으로 정한다. p.205 는 (−π, 0) 에서 0, (0, π) 에서 π 인 사각파의 급수가 π 의 정수배에서 π/2 가 되므로, 그 점들에서 값을 π/2 로 고쳐 정하면 급수가 모든 점에서 함수와 같다고 적는다. 이 사각파는 예시 '계단함수의 0 에서의 극한'과 반례 '계단함수의 π 에서의 극한'의 계단함수 h 를 π/2 배 하고 π/2 를 더한 것과 π 의 정수배에서만 다르고, 그 점들에서의 극한 π/2 는 반례의 극한 0 을 같은 방법으로 옮긴 값이다. Exercise 4.2.6(p.206)의 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수는 h 와 π 의 정수배에서만 다르다. Exercise 4.3.106(p.217)은 (−2, 0] 에서 0, (0, 2] 에서 2 인 함수를 늘인 F 의 F(0) 등을 급수를 계산하지 않고 구하게 하고, Exercise 4.3.11(p.216)은 (−3, 0] 에서 0, (0, 3] 에서 t 인 함수에 대해 같은 것을 묻는다. 확인 질문 '오른쪽에서 1, 왼쪽에서 0 인 함수의 0 에서의 극한은?'은 앞의 것과 같은 발상이다. 확인 질문 '톱니 모양 함수 $r$의 $\\pi$에서의 극한은?'의 r 은 Example 4.2.3(pp.201–202)의 톱니파(sawtooth, (−π, π] 의 t 를 늘인 것)와 π 의 홀수배에서만 다르고, 뒤의 연습문제의 F(3) 이 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 보조 사실 (3)의 증명 길(ψ/sin(t/2) 의 유계와 리만–르베그)과 국소화 (2)의 극한 일치를 표본 확인했다."
updated: 2027-01-01
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 복소수와 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수, $x$를 실수라 하자. 다음이 성립한다.

1. (한쪽마다의 어림) 복소수 $L_+$, $L_-$와 $0$ 이상인 실수 $M$, 양의 실수 $\delta$가 있어, $0 < t < \delta$인 모든 실수 $t$에서
   $$
   \begin{aligned}
   |f(x + t) - L_+| &\le Mt, \\
   |f(x - t) - L_-| &\le Mt
   \end{aligned}
   $$
   이면, $f$의 푸리에 급수는 $x$에서 $(L_+ + L_-)/2$로 수렴한다. 곧 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $|s_N(f; x) - (L_+ + L_-)/2| < \varepsilon$이다. $f(x)$는 어떤 복소수여도 된다.
2. (양쪽에서 상수) 복소수 $c_+$, $c_-$와 양의 실수 $\delta$가 있어, $x < y < x + \delta$이면 $f(y) = c_+$이고 $x - \delta < y < x$이면 $f(y) = c_-$라 하자. 그러면 $f$의 푸리에 급수는 $x$에서 $(c_+ + c_-)/2$로 수렴한다.
:::

:::english
Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of a Fourier series. Complex numbers, the map $\iota$ and the convention of using real numbers in place of complex numbers are those of the entries on complex numbers and the complex field, and the modulus is that of the entry on the modulus of a complex number.

Let $f$ be an integrable $2\pi$-periodic function and $x$ a real number. The following hold.

1. (An estimate on each side) If there are complex numbers $L_+$, $L_-$, a real number $M \ge 0$ and a positive real number $\delta$ such that for every real $t$ with $0 < t < \delta$
   $$
   \begin{aligned}
   |f(x + t) - L_+| &\le Mt, \\
   |f(x - t) - L_-| &\le Mt,
   \end{aligned}
   $$
   then the Fourier series of $f$ converges at $x$ to $(L_+ + L_-)/2$. That is, for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that $|s_N(f; x) - (L_+ + L_-)/2| < \varepsilon$ for every integer $N \ge N_0$. The value $f(x)$ may be any complex number.
2. (Constant on each side) Suppose there are complex numbers $c_+$, $c_-$ and a positive real number $\delta$ such that $f(y) = c_+$ whenever $x < y < x + \delta$ and $f(y) = c_-$ whenever $x - \delta < y < x$. Then the Fourier series of $f$ converges at $x$ to $(c_+ + c_-)/2$.
:::

## 직관

$f$가 $x$에서 값이 뛰더라도, 오른쪽에서는 $L_+$에, 왼쪽에서는 $L_-$에 $t$에 비례하는 빠르기로 다가가면 부분합은 두 값의 한가운데로 갑니다. [[fourier-partial-sum-as-integral|부분합의 적분 표현]]의 반 주기 꼴은 $x$의 오른쪽 값 $f(x + t)$와 왼쪽 값 $f(x - t)$를 같은 무게 $D_N(t)$로 더하고, 무게 $D_N$의 $[0, \pi]$ 위의 적분을 $2\pi$로 나눈 것은 $\frac{1}{2}$입니다. 그래서 오른쪽에서 $L_+$, 왼쪽에서 $L_-$를 빼면 $s_N(f; x)$에서 $(L_+ + L_-)/2$를 뺀 것이 남고, 남은 적분은 [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (3)으로 $0$으로 갑니다.

적분은 한 점의 값을 보지 않으므로 극한에도 $f(x)$는 나타나지 않습니다. $L_+ = L_- = f(x)$이면 (1)의 가정은 디리클레의 수렴 정리의 (1)의 가정과 같고, 극한은 $f(x)$입니다. $L_+ \ne L_-$이면 극한 $(L_+ + L_-)/2$는 $f(x)$를 어떻게 정하든 같습니다.

:::figure{name="dirichlet-convergence-at-a-jump" alt="0의 오른쪽에서 1, 왼쪽에서 −1인 계단함수 f와 N이 7인 부분합의 그래프. 부분합은 점프가 있는 −π, 0, π에서 두 값의 한가운데인 0을 지난다."}
$0 \le x < \pi$에서 $c_+$, $-\pi \le x < 0$에서 $c_-$인 $2\pi$-주기함수 $f$와 부분합 $s_N(f; x)$입니다. $c_+$와 $c_-$를 바꾸면 부분합이 $0$과 $\pm\pi$에서 지나는 자리에 찍힌 점이 두 값의 한가운데로 따라갑니다. 처음 값 $c_+ = 1$, $c_- = -1$이 아래 예시의 $h$입니다.
:::

## 증명

:::idea
[[fourier-partial-sum-as-integral|부분합의 적분 표현]]의 (4)를 $a = L_+$, $b = L_-$로 써서 $s_N(f; x) - (L_+ + L_-)/2$를 $[0, \pi]$ 위의 적분으로 적고, [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (3)을 씁니다.
:::

:::hint
$\psi(t) = (f(x + t) - L_+) + (f(x - t) - L_-)$이면 $0 < t < \delta$에서 $|\psi(t)| \le 2Mt$입니다.
:::

:::proof
**1의 증명.** [[fourier-partial-sum-as-integral|부분합의 적분 표현]]의 (4)를 $a = L_+$, $b = L_-$에 쓰면 $0$ 이상인 모든 정수 $N$에서
$$
\begin{aligned}
&s_N(f; x) - \frac{L_+ + L_-}{2} \\
&\quad = \frac{1}{2\pi}\int_0^\pi \psi(t)D_N(t)\,dt
\end{aligned}
$$
이다. 여기서 $\psi(t) = \bigl(f(x + t) - L_+\bigr) + \bigl(f(x - t) - L_-\bigr)$이다. [[integral-of-periodic-function]]의 (3)에 의해 $t$에서의 값이 $f(x - t)$인 함수와 $f(t - (-x)) = f(x + t)$인 함수는 모든 닫힌구간에서 적분가능하고, 상수함수는 연속이므로 적분가능하다([[integral-of-complex-valued-function]]의 (3)). 따라서 [[properties-of-integral-of-complex-valued-function]]의 (1)에 의해 $\psi$를 $[0, \pi]$로 제한한 것은 적분가능하다. $0 < t < \delta$이면 가정과 [[complex-triangle-inequality]]의 (2)에 의해 $|\psi(t)| \le Mt + Mt = 2Mt$이다.

$\varepsilon > 0$이라 하자. [[dirichlet-convergence-theorem|디리클레의 수렴 정리]]의 (3)을 $\psi$의 $[0, \pi]$로의 제한, $2M$, $\delta$와 양수 $2\pi\varepsilon$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$에서 $\bigl|\int_0^\pi \psi(t)D_N(t)\,dt\bigr| < 2\pi\varepsilon$이고, [[modulus-of-complex-number]]의 (3), (5)에 의해 $|s_N(f; x) - (L_+ + L_-)/2| < \varepsilon$이다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (4)의 (i)에 의해 이것이 결론이다.

**2의 증명.** $0 < t < \delta$이면 $x < x + t < x + \delta$이고 $x - \delta < x - t < x$이므로 $f(x + t) = c_+$, $f(x - t) = c_-$이다. 따라서 $L_+ = c_+$, $L_- = c_-$, $M = 0$으로 (1)의 가정이 성립한다.
:::

## 예시와 반례

:::example[계단함수의 0 에서의 극한]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)의 계단함수 $h$는 $0 \le y < \pi$에서 $1$이고 $-\pi \le y < 0$에서 $-1$입니다. 그래서 (2)가 $x = 0$, $c_+ = 1$, $c_- = -1$, $\delta = \pi$로 성립하고, $h$의 푸리에 급수는 $0$에서 $(1 + (-1))/2 = 0$으로 수렴합니다. 같은 항목의 (2)는 모든 $N$에서 $s_N(h; 0) = 0$이라고 하므로 이 결론과 맞습니다. 함숫값 $h(0) = 1$은 극한과 다릅니다.
:::

:::counterexample[계단함수의 π 에서의 극한]
같은 $h$에서 $x = \pi$를 봅시다. $0 < t < \pi$이면 $\pi + t - 2\pi = t - \pi$는 $-\pi < t - \pi < 0$을 만족하므로 주기성에 의해 $h(\pi + t) = h(t - \pi) = -1$이고, $0 < \pi - t < \pi$이므로 $h(\pi - t) = 1$입니다. 따라서 (2)가 $c_+ = -1$, $c_- = 1$로 성립하고 $h$의 푸리에 급수는 $\pi$에서 $0$으로 수렴합니다. 그런데 $h(\pi) = -1$입니다. 이처럼 (1)의 극한은 $L_+ \ne L_-$이면 $f(x)$와 다를 수 있습니다.
:::

## 확인 질문

:::check[오른쪽에서 1, 왼쪽에서 0 인 함수의 0 에서의 극한은?]
$f$가 적분가능한 $2\pi$-주기함수이고 $0 < y < \pi$에서 $f(y) = 1$, $-\pi < y < 0$에서 $f(y) = 0$이면, (2)가 $c_+ = 1$, $c_- = 0$, $\delta = \pi$로 성립하므로 $f$의 푸리에 급수는 $0$에서 $\frac{1}{2}$로 수렴합니다. $f(0)$을 어떻게 정했는지는 상관이 없습니다.
:::

:::check[톱니 모양 함수 $r$의 $\pi$에서의 극한은?]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 $r$은 $-\pi < y < \pi$에서 $r(y) = y$입니다. $0 < t < \pi$이면 주기성에 의해 $r(\pi + t) = r(t - \pi) = t - \pi$이고 $r(\pi - t) = \pi - t$이므로, $L_+ = -\pi$, $L_- = \pi$, $M = 1$, $\delta = \pi$로 (1)의 가정이 성립합니다. 따라서 $r$의 푸리에 급수는 $\pi$에서 $(-\pi + \pi)/2 = 0$으로 수렴하고, 이것은 $r(\pi) = 0$과 같습니다. 같은 항목의 (4)의 $s_N(r; \pi) = \sum_{n=1}^{N} b_n(r)\sin(n\pi) = 0$과도 맞습니다.
:::
