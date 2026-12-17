---
title: 가우스 꼬리의 어림
title_en: Gaussian Tail Bounds
aliases: [고든 부등식, 표준정규 꼬리의 어림, 밀스 비, "xφ(x)/(1 + x²) ≤ 1 − Φ(x) ≤ φ(x)/x", Gordon's inequality, Gaussian tail bounds, Mills ratio bounds]
kind: theorem
field: probability
msc: ["60E15", "26D15"]
level: undergrad
summary: "x > 0 이면 ∫_x^∞ tφ(t) dt = φ(x), ∫_x^∞ (1 + t⁻²)φ(t) dt = φ(x)/x 이고, 이것으로 xφ(x)/(1 + x²) ≤ 1 − Φ(x) ≤ φ(x)/x 를 얻는다. 따라서 x(1 − Φ(x))/φ(x) 는 x²/(1 + x²) 와 1 사이에 있고 ∞ 에서 1 로 수렴하며, Φ(x) − Φ(−x) ≥ 1 − 2φ(x)/x 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, continuous-function, derivative, derivative-rules, continuously-differentiable, fundamental-theorem-of-calculus-first-form, limit-at-infinity, improper-integral, properties-of-improper-integrals, standard-normal-density, standard-normal-cumulative-function]
proof: full
sources:
  - ref: duembgen-gaussian-tail-bounds
    loc: "1 Introduction, 식 (3) p.2 (1012.2063.txt 69–73줄)과 초록(Abstract) p.1 (11–14줄); 2 First Steps, 2.1 Some first bounds of type ϕ/h 의 Δ 와 H, Recipe 1(h) p.3 (143–163줄)와 'Affine functions h' p.4 (181–182줄); 2.2 Some refined bounds with h(x) = x + 1/g(x) 의 Recipe 1(g) 와 'Affine functions g' p.6 (300–331줄)"
    checked: original
    note: "출처 식 (3)은 x > 0 에서 ϕ(x)/(x + 1/x) < Φ(−x) < ϕ(x)/x 를 진술하고 Gordon (1941) 에게 돌린다(p.2). 출처 2.1절은 Δ(x) = ϕ(x)/h(x) − Φ(−x) 의 도함수가 (ϕ(x)/h(x)²)H(x), H = h² − xh − h′ 이라는 것과 Δ(∞) = 0 에서 Δ 의 부호를 얻는 Recipe 1(h) 를 주고, h(x) = x 이면 H ≡ −1 이어서 위 끝이 나온다고 적는다(p.3–4). 2.2절은 h = x + 1/g 로 Recipe 1(g) 를 주고 g(x) = x 이면 G ≡ −2 이어서 아래 끝이 나온다고 적는다(p.6). 이 항목의 (2)는 같은 두 끝을 ≤ 로 진술하고, 도함수의 부호 대신 (1)의 두 적분을 이상적분의 단조성으로 비교해 증명한다. ϕ(x)/(x + 1/x) 는 xϕ(x)/(1 + x²) 와 같은 수이다. 출처 초록은 (1 − Φ)/ϕ 를 Mills’ ratio 라 부른다(p.1). (3)은 그 비에 x 를 곱한 것이 x²/(1 + x²) 와 1 사이에 있다는 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림과 Phi(1) 의 분수 끼우기를 수치로 확인"
---

:::statement
표준정규 밀도함수 $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, 표준정규 누적함수 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 한 끝이 이상인 이상적분 $\int_x^\infty$와 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이고, $\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이다.

다음이 성립한다. 아래에서 $x$는 양의 실수이다.

1. (값을 아는 두 이상적분) $\int_x^\infty t\,\varphi(t)\,dt$와 $\int_x^\infty (1 + t^{-2})\,\varphi(t)\,dt$는 수렴하고
   $$
   \begin{aligned}
   \int_x^\infty t\,\varphi(t)\,dt &= \varphi(x), \\
   \int_x^\infty (1 + t^{-2})\,\varphi(t)\,dt &= \frac{\varphi(x)}{x}
   \end{aligned}
   $$
   이다.
2. (꼬리의 두 끝) 
   $$
   \frac{x\,\varphi(x)}{1 + x^2} \le 1 - \Phi(x) \le \frac{\varphi(x)}{x}
   $$
   이다. $\Phi(-x) = 1 - \Phi(x)$이므로 $\Phi(-x)$도 같은 두 수 사이에 있다.
3. (비의 극한)
   $$
   \frac{x^2}{1 + x^2} \le \frac{x\,\bigl(1 - \Phi(x)\bigr)}{\varphi(x)} \le 1
   $$
   이다. $x$에서의 값이 $x\bigl(1 - \Phi(x)\bigr)/\varphi(x)$인 함수 $(0, \infty) \to \mathbb{R}$는 $\infty$에서 $1$로 수렴한다.
4. (양쪽 꼬리)
   $$
   \begin{aligned}
   1 - \frac{2\varphi(x)}{x} &\le \Phi(x) - \Phi(-x) \\
   &\le 1 - \frac{2x\,\varphi(x)}{1 + x^2}
   \end{aligned}
   $$
   이다. 또 $1 \le x$이면 $1 - \Phi(x) \le \varphi(x)$이다.
:::

:::english
The standard normal density function $\varphi$ is that of the entry on the standard normal density function, and the standard normal cumulative distribution function $\Phi$ is that of the entry on it. The improper integral $\int_x^\infty$ with one improper end and the convention for larger domains are those of the entry on improper integrals, and convergence at $\infty$ is that of the entry on limits at infinity.

The following hold, where $x$ is a positive real number.

1. (Two improper integrals with known values) $\int_x^\infty t\,\varphi(t)\,dt$ and $\int_x^\infty (1 + t^{-2})\,\varphi(t)\,dt$ converge and
   $$
   \begin{aligned}
   \int_x^\infty t\,\varphi(t)\,dt &= \varphi(x), \\
   \int_x^\infty (1 + t^{-2})\,\varphi(t)\,dt &= \frac{\varphi(x)}{x}.
   \end{aligned}
   $$
2. (Two bounds on the tail)
   $$
   \frac{x\,\varphi(x)}{1 + x^2} \le 1 - \Phi(x) \le \frac{\varphi(x)}{x}.
   $$
   Since $\Phi(-x) = 1 - \Phi(x)$, $\Phi(-x)$ lies between the same two numbers.
3. (Limit of the ratio)
   $$
   \frac{x^2}{1 + x^2} \le \frac{x\,\bigl(1 - \Phi(x)\bigr)}{\varphi(x)} \le 1.
   $$
   The function $(0, \infty) \to \mathbb{R}$ whose value at $x$ is $x\bigl(1 - \Phi(x)\bigr)/\varphi(x)$ converges to $1$ at $\infty$.
4. (Both tails)
   $$
   \begin{aligned}
   1 - \frac{2\varphi(x)}{x} &\le \Phi(x) - \Phi(-x) \\
   &\le 1 - \frac{2x\,\varphi(x)}{1 + x^2}.
   \end{aligned}
   $$
   Also, if $1 \le x$ then $1 - \Phi(x) \le \varphi(x)$.
:::

## 직관

$1 - \Phi(x)$는 표준정규 밀도함수의 그래프 아래에서 $x$보다 오른쪽의 넓이, 곧 꼬리의 넓이입니다. $\varphi$의 원시함수는 알려져 있지 않지만, $t\,\varphi(t)$는 $-\varphi(t)$의 도함수이고 $(1 + t^{-2})\,\varphi(t)$는 $-\varphi(t)/t$의 도함수여서 꼬리의 넓이를 정확히 셀 수 있습니다((1)). 이 두 함수로 $\varphi(t)$를 위아래에서 누르는 것이 이 항목의 생각입니다.

$t \ge x$에서는 $t/x \ge 1$이므로 $\varphi(t) \le (t/x)\,\varphi(t)$이고, 오른쪽의 넓이는 $\varphi(x)/x$입니다. 이것이 위 끝입니다. 또 $t \ge x$에서는 $1 + t^{-2} \le 1 + x^{-2}$이므로 $(1 + t^{-2})\,\varphi(t)$의 넓이 $\varphi(x)/x$는 $\varphi$의 꼬리의 넓이의 $1 + x^{-2}$배를 넘지 않습니다. 이것이 아래 끝입니다. 두 끝의 비는 $x^2/(1 + x^2)$이어서 $x$가 클수록 $1$에 가깝고, 그래서 큰 $x$에서 꼬리의 넓이는 $\varphi(x)/x$와 거의 같습니다((3)). 거꾸로 $x$가 $0$에 가까우면 두 끝이 멀리 떨어져 쓸모가 적습니다.

## 증명

:::idea
(1)은 미적분의 기본정리 (첫째 꼴)로 $[x, R]$ 위의 적분을 계산하고 $R$을 $\infty$로 보낸 것이다. (2)는 $[x, \infty)$에서 $\varphi(t) \le (t/x)\,\varphi(t)$와 $(1 + t^{-2})\,\varphi(t) \le (1 + x^{-2})\,\varphi(t)$를 이상적분의 단조성으로 적분한 것이다. (3)과 (4)는 (2)를 정리한 것이다.
:::

:::hint
$-\varphi(t)/t$를 몫의 법칙으로 미분하면 $\varphi'(t) = -t\,\varphi(t)$ 덕분에 $(1 + t^{-2})\,\varphi(t)$가 나옵니다.
:::

:::proof
"밀도 (3)"처럼 쓴 것은 [[standard-normal-density|표준정규 밀도함수]]의 번호이고, "누적 (1)"은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 번호이며, "성질 (3)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호이다. $x$를 양의 실수라 하고 $J = [x, \infty)$로 두자. $J$의 모든 원소 $t$는 $0 < x \le t$를 만족한다. 이상적분의 더 큰 정의역의 약속에 의해 이 증명의 $\int_x^\infty$는 피적분함수의 $J$로의 제한의 이상적분이고, 아래의 피적분함수는 모두 $J$ 위의 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $J$에서 국소 적분가능하다.

**1의 증명.** 밀도 (3)에 의해 $\varphi$는 미분가능하고 $\varphi'(t) = -t\,\varphi(t)$이며 연속미분가능하다. $u(t) = -\varphi(t)$, $v(t) = -\varphi(t)/t$로 정한 함수 $u$, $v : J \to \mathbb{R}$를 생각하자. [[continuously-differentiable|연속미분가능한 함수]]의 (2), (3)에 의해 $u$는 연속미분가능하고 $u'(t) = t\,\varphi(t)$이다. $J$ 위의 항등함수는 같은 항목의 (4)에 의해 연속미분가능하고 도함수는 값이 $1$인 상수함수이며 $J$에서 $0$이 아니므로, 같은 항목의 (6)과 [[derivative-rules|미분법]]의 (5)의 몫의 법칙에 의해 $v$는 연속미분가능하고
$$
\begin{aligned}
v'(t) &= \frac{t\,\varphi(t)\cdot t - \bigl(-\varphi(t)\bigr)\cdot 1}{t^2} \\
&= (1 + t^{-2})\,\varphi(t)
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)를 구간 $J$와 연속미분가능한 $u$, $v$에 쓰면, $J$의 모든 원소 $R$에서
$$
\begin{aligned}
&\int_x^R t\,\varphi(t)\,dt \\
&\quad = u(R) - u(x) = \varphi(x) - \varphi(R), \\
&\int_x^R (1 + t^{-2})\,\varphi(t)\,dt \\
&\quad = v(R) - v(x) = \frac{\varphi(x)}{x} - \frac{\varphi(R)}{R}
\end{aligned}
$$
이다. 밀도 (6)의 (ii)($m = 0$)에 의해 $\varphi$는 $\infty$에서 $0$으로 수렴하고, (6)의 (iii)에 의해 $\varphi(R)/R$은 $(0, \infty)$ 위에서 $\infty$에서 $0$으로 수렴한다. [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)에 의해 둘 다 $J$로 제한해도 그렇다. 양의 실수 $\varepsilon$이 주어지면 실수 $K$가 있어 $K < R$인 $J$의 모든 $R$에서
$$
\begin{aligned}
\left|\int_x^R t\,\varphi(t)\,dt - \varphi(x)\right| &= |\varphi(R) - 0| \\
&< \varepsilon
\end{aligned}
$$
이므로, $R$에서의 값이 $\int_x^R t\,\varphi(t)\,dt$인 함수 $J \to \mathbb{R}$는 $\infty$에서 $\varphi(x)$로 수렴하고, 이상적분의 (2)의 (ii)에 의해 $J$의 오른쪽 끝에서 $\varphi(x)$로 수렴한다. 곧 $\int_x^\infty t\,\varphi(t)\,dt$는 수렴하고 값은 $\varphi(x)$이다. 둘째 적분도 같은 논법으로 $\varphi(R)/R$의 극한에서 나온다.

**2의 증명.** 위 끝. $J$의 원소 $t$에서 $1 \le t/x$이고 밀도 (1)에 의해 $0 < \varphi(t)$이므로 $\varphi(t) \le x^{-1}\,t\,\varphi(t)$이다. 밀도 (2)에 의해 $\int_x^\infty\varphi(t)\,dt$는 수렴하고, (1)과 성질 (1)에 의해 $\int_x^\infty x^{-1}\,t\,\varphi(t)\,dt$는 수렴하며 값은 $x^{-1}\varphi(x)$이다. 성질 (3)에 의해 $\int_x^\infty \varphi(t)\,dt \le \varphi(x)/x$이고, 누적 (1)에 의해 왼쪽은 $1 - \Phi(x)$이다.

아래 끝. $J$의 원소 $t$에서 $0 < x^2 \le t^2$이므로 $t^{-2} \le x^{-2}$이고, $0 < \varphi(t)$를 곱하면 $(1 + t^{-2})\,\varphi(t) \le (1 + x^{-2})\,\varphi(t)$이다. (1), 성질 (1)과 성질 (3)에 의해
$$
\begin{aligned}
\frac{\varphi(x)}{x} &= \int_x^\infty (1 + t^{-2})\,\varphi(t)\,dt \\
&\le (1 + x^{-2})\int_x^\infty \varphi(t)\,dt
\end{aligned}
$$
이다. $0 < 1 + x^{-2}$로 나누면 $\int_x^\infty\varphi(t)\,dt \ge \varphi(x)/\bigl(x(1 + x^{-2})\bigr) = x\,\varphi(x)/(x^2 + 1)$이다. 누적 (3)에 의해 $\Phi(-x) = 1 - \Phi(x)$이다.

**3의 증명.** (2)의 세 변에 양수 $x/\varphi(x)$를 곱하면 첫째 문장이 된다. 그 비를 $M(x)$라 하면 $0 \le 1 - M(x) \le 1 - x^2/(1 + x^2) = 1/(1 + x^2)$이다. $x^2 - x + 1 = (x - 1/2)^2 + 3/4 > 0$이므로 $x < 1 + x^2$이고, 따라서 $1/(1 + x^2) < 1/x$이다. 양의 실수 $\varepsilon$이 주어지면 $K = 1/\varepsilon$으로 두자. $K < x$이면 $1/x < \varepsilon$이므로 $|M(x) - 1| < \varepsilon$이다. $(0, \infty)$는 위로 유계가 아니므로 이것은 $M$이 $\infty$에서 $1$로 수렴한다는 것이다.

**4의 증명.** 누적 (3)에 의해 $\Phi(x) - \Phi(-x) = \Phi(x) - \bigl(1 - \Phi(x)\bigr) = 1 - 2\bigl(1 - \Phi(x)\bigr)$이다. (2)의 두 끝에 $-2$를 곱하고 $1$을 더하면 첫째 문장이다. $1 \le x$이면 $0 < 1/x \le 1$이고 $0 < \varphi(x)$이므로 $\varphi(x)/x \le \varphi(x)$이고, (2)에 의해 $1 - \Phi(x) \le \varphi(x)$이다.
:::

## 예시와 반례

:::example[x = 1, 2, 3 에서의 두 끝]
소수 다섯째 자리까지 계산하면 다음과 같습니다(가운데 값은 수치 적분입니다).

| $x$ | $x\varphi(x)/(1 + x^2)$ | $1 - \Phi(x)$ | $\varphi(x)/x$ |
|---|---|---|---|
| $1$ | $0.12099$ | $0.15866$ | $0.24197$ |
| $2$ | $0.02160$ | $0.02275$ | $0.02700$ |
| $3$ | $0.00133$ | $0.00135$ | $0.00148$ |

두 끝의 비는 $x^2/(1 + x^2)$, 곧 $1/2$, $4/5$, $9/10$이어서 $x$가 클수록 두 끝이 가까워집니다. (4)를 $x = 3$에 쓰면 $\Phi(3) - \Phi(-3) \ge 1 - 2\varphi(3)/3 \approx 0.99705$이고, 실제 값은 약 $0.99730$입니다.
:::

:::counterexample[x = 1/2 에서 위 끝은 1/2 보다 크다]
$x \ge 0$이면 $\Phi$가 순증가이고 $\Phi(0) = 1/2$이므로 $1 - \Phi(x) \le 1/2$입니다. 그런데 $x = 1/2$에서 위 끝은 $\varphi(1/2)/(1/2) = 2\varphi(1/2) \approx 0.70413$으로 $1/2$보다 큽니다. 실제 값 $1 - \Phi(1/2) \approx 0.30854$를 위 끝은 두 배 넘게 크게 어림합니다. $0 < x \le 1$이면 표준정규 밀도함수의 (5)에 의해 $\varphi(1) \le \varphi(x) \le 1/\sqrt{2\pi}$이므로, 위 끝은 $\varphi(1)/x$ 이상이어서 $x$가 $0$에 가까울수록 얼마든지 커지고, 아래 끝은 $x/\sqrt{2\pi}$ 이하여서 $0$에 가까워집니다. 이 어림은 $x$가 클 때 쓰는 것입니다.
:::

## 역사와 맥락

두 끝은 고든(Gordon)이 1941 년에 보인 것으로 Dümbgen 의 조사 논문에 소개되어 있습니다. 그 논문은 두 끝을 등호 없는 부등식으로 적고, 어림하는 함수와 꼬리의 넓이의 차를 미분해 그 부호로 증명합니다. 이 항목은 등호를 허락한 꼴을 진술하고, 증명은 도함수의 부호 대신 값을 아는 두 이상적분을 이상적분의 단조성으로 견주는 길을 씁니다. 꼬리의 넓이를 밀도로 나눈 비 $(1 - \Phi(x))/\varphi(x)$는 밀스 비(Mills' ratio)라 불리고, (3)은 그 비에 $x$를 곱한 값이 $\infty$에서 $1$로 수렴한다는 것을 말합니다.

## 확인 질문

:::check[(2)의 아래 끝을 위 끝으로 나눈 비는 얼마이고, x = 2 이면 얼마인가?]
$\bigl(x\varphi(x)/(1 + x^2)\bigr) / \bigl(\varphi(x)/x\bigr) = x^2/(1 + x^2)$입니다. $x = 2$이면 $4/5$이므로, 아래 끝은 위 끝의 $80$퍼센트이고 $1 - \Phi(2)$는 그 사이에 있습니다. 실제로 $0.02160 / 0.02700 = 0.8$입니다.
:::

:::check[(4)로 Φ(2) − Φ(−2) 의 아래 끝을 구하면 얼마인가?]
$1 - 2\varphi(2)/2 = 1 - \varphi(2) \approx 1 - 0.05399 = 0.94601$입니다. 실제 값은 약 $0.95450$입니다. 같은 $x = 2$에서 (4)의 위 끝은 $1 - 4\varphi(2)/5 \approx 0.95681$이어서, 실제 값은 두 끝 사이에 있습니다.
:::
