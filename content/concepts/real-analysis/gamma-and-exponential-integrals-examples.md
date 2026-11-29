---
title: 감마함수로 구하는 적분
title_en: Integrals Computed with the Gamma Function
aliases: [감마함수의 예, tⁿ e^(−t) 의 적분, integrals via the gamma function]
kind: proposition
field: real-analysis
msc: ["33B15", "26A42"]
level: undergrad
summary: 0 이상인 정수 n 에 대하여 0 부터 무한대까지의 tⁿ exp(−t) 의 이상적분은 n! 이다. 양수 s, x 에 대하여 t^(x−1) exp(−st) 의 0 부터 무한대까지의 이상적분은 Γ(x) s^(−x) 이고, t^(2n+1) exp(−t²) 의 이상적분은 n!/2 이다. 이상적분의 일차 치환과 제곱 치환으로 감마함수의 적분에 옮긴다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, power-function-is-continuous, unbounded-interval-notation, exponential-function, real-power, continuously-differentiable, continuity-of-sum-and-product, derivative-and-monotonicity, limits-of-exponential-logarithm-and-powers, function-diverges-to-infinity, improper-integral, improper-integral-on-open-interval, improper-and-riemann-integral, properties-of-improper-integrals, p-integrals, change-of-variables-in-improper-integrals, factorial-from-zero, gamma-function, gamma-functional-equation]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.4 (c), 3.4.5 (a), 3.4.9 (c), 3.4.20, trench_real_analysis.tex:12004, 12009–12012, 12056–12062, 12167–12175; 답(Answers to Selected Exercises), tex:39685–39686, 39695"
    checked: original
    note: "(1)은 출처의 연습문제 3.4.5 (a)(tex:12009–12012)가 n = 0, 1, … 에 대하여 구하게 하는 ∫_0^∞ e^{−x} xⁿ dx 와 같은 적분이다(출처의 답은 n!, tex:39695). 연습문제 3.4.4 (c)(tex:12004)의 ∫_0^∞ e^{−px} dx 는 (2)에서 x = 1, s = p 인 적분이고, 출처의 답(tex:39685–39686)은 p > 0 일 때 수렴하고 값이 1/p 라는 것이다. 연습문제 3.4.9 (c)(tex:12056–12062)는 ∫_0^∞ x^p e^{−x} dx 가 수렴하는 p 를 묻고, (2)의 피적분함수는 그 x^p 에 s 배의 지수를 붙인 꼴이다. 연습문제 3.4.20(tex:12167–12175)은 [0, ∞) 위의 연속함수 h 에 대하여 ∫_0^∞ e^{−sx} h(x) dx 가 s_0 에서 수렴하면 s > s_0 에서도 수렴함을 보이게 하고, (2)의 적분은 h(t) = t^{x−1} 인 같은 꼴이다(x < 1 이면 이 h 는 0 에서 정해지지 않는다). 확인 질문 '0 부터 무한대까지 t³ exp(−2t) 의 적분은?'은 (2)의 s = 2, x = 4 인 값이다."
  - ref: lebl-basic-analysis
    loc: 5.5.2 소절 연습문제 5.5.6 (p.224)
    checked: original
    note: "출처의 연습문제 5.5.6(p.224)은 [0, ∞) 위의 f 에 대하여 F(s) = ∫_0^∞ f(t)e^{−st} dt 가 s > a 에서 수렴함을 보이게 하고, (2)의 적분은 f(t) = t^{x−1} 인 같은 꼴이다. 출처는 감마함수를 쓰지 않는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 적분 판정법의 시작점을 자연수로 좁혔고, 감마함수의 정의역을 (0, ∞) 로 두어 x ≤ 0 에서의 발산을 증명했다"
added: 2026-11-29
---

:::statement
감마함수 $\Gamma$와 $g_x(t) = t^{x-1}\exp(-t)$는 [[gamma-function|감마함수]]의 것이고, $n!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. $t^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 거듭제곱이고, 양수의 실수 거듭제곱 $t^r$은 [[real-power]]의 것이며 두 기호는 양수 $t$에서 같은 값이다(그 항목의 (1)). 한 끝이 이상인 이상적분은 [[improper-integral|이상적분]]의 것이고, $(0, \infty)$ 위의 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

1. ($t^n\exp(-t)$) $t^n\exp(-t)$로 정한 함수 $[0, \infty) \to \mathbb{R}$의 이상적분은 수렴하고
   $$
   \int_0^\infty t^n \exp(-t)\,dt = n!
   $$
   이다. 이 함수를 $(0, \infty)$로 제한한 것은 $g_{n+1}$이고, 그 양 끝이 이상인 적분도 $n!$이다.
2. (일차 치환) $s$와 $x$가 양의 실수이면 $t^{x-1}\exp(-st)$로 정한 함수 $(0, \infty) \to \mathbb{R}$의 양 끝이 이상인 적분은 수렴하고
   $$
   \int_0^\infty t^{x-1}\exp(-st)\,dt = \Gamma(x)\,s^{-x}
   $$
   이다.
3. (제곱 치환) $t^{2n+1}\exp(-t^2)$로 정한 함수 $(0, \infty) \to \mathbb{R}$의 양 끝이 이상인 적분은 수렴하고
   $$
   \int_0^\infty t^{2n+1}\exp(-t^2)\,dt = \frac{n!}{2}
   $$
   이다.
:::

:::english
The gamma function $\Gamma$ and $g_x(t) = t^{x-1}\exp(-t)$ are those of the entry on the gamma function, and $n!$ is that of the entry on factorials from zero. $t^n$ (with $n$ an integer $\ge 0$) is the power of the entry on powers of a real number, the real power $t^r$ of a positive number is that of the corresponding entry, and the two notations give the same value for positive $t$ (item (1) of that entry). Improper integrals with one improper end are those of the entry on improper integrals, and integrals over $(0, \infty)$ improper at both ends are those of the corresponding entry. Below, $n$ is an integer $\ge 0$.

1. ($t^n\exp(-t)$) The improper integral of the function $[0, \infty) \to \mathbb{R}$ defined by $t^n\exp(-t)$ converges, and
   $$
   \int_0^\infty t^n \exp(-t)\,dt = n! .
   $$
   The restriction of this function to $(0, \infty)$ is $g_{n+1}$, and its integral improper at both ends is also $n!$.
2. (Linear substitution) If $s$ and $x$ are positive real numbers, the integral improper at both ends of the function $(0, \infty) \to \mathbb{R}$ defined by $t^{x-1}\exp(-st)$ converges, and
   $$
   \int_0^\infty t^{x-1}\exp(-st)\,dt = \Gamma(x)\,s^{-x} .
   $$
3. (Square substitution) The integral improper at both ends of the function $(0, \infty) \to \mathbb{R}$ defined by $t^{2n+1}\exp(-t^2)$ converges, and
   $$
   \int_0^\infty t^{2n+1}\exp(-t^2)\,dt = \frac{n!}{2} .
   $$
:::

## 직관

감마함수의 값을 하나 알면, 치환으로 그 적분 모양으로 옮길 수 있는 다른 적분의 값도 압니다. 지수에 붙은 상수 $s$는 $u = st$로, 지수의 $t^2$은 $u = t^2$으로 없애면 피적분함수가 $u^{x-1}\exp(-u)$의 꼴이 되고, 치환이 남기는 상수 배($s$의 거듭제곱, $\tfrac12$)만 계산하면 됩니다. 비유하자면 단위가 다른 자로 잰 길이를 표준 자의 길이로 바꾸는 환산표와 같습니다. 비유가 맞지 않는 곳은, 미터와 센티미터 같은 길이 단위의 환산은 상수를 곱하는 것뿐이지만 제곱 치환은 피적분함수의 모양($t^{2n+1}$의 지수)까지 바꾼다는 점입니다.

(1)의 함수는 $0$에서도 정해져 있어 $[0, \infty)$ 위의 한 끝만 이상인 적분으로 쓸 수 있습니다. $0$ 가까이에서는 유계이므로 $[0, 1]$ 부분은 리만 적분이고, 감마함수의 $(0, \infty)$ 위의 적분과 같은 값을 줍니다.

## 증명

:::idea
(1)은 감마함수의 점화식이 주는 $\Gamma(n + 1) = n!$에 $[0, \infty)$와 $(0, \infty)$의 두 적분을 잇는 항목들을 쓴다. (2)는 기울기가 $s$인 일차 치환, (3)은 $\varphi(t) = t^2$의 치환으로 $g_x$의 적분에 옮긴다.
:::

:::hint
$(st)^{x-1} = s^{x-1}t^{x-1}$이고 $s \cdot s^{x-1} = s^x$입니다.
:::

:::hint
$\varphi(t) = t^2$은 $(0, \infty)$에서 순증가이고 $\varphi'(t) = 2t$이므로, $g_{n+1}(\varphi(t))\,\varphi'(t) = 2\,t^{2n+1}\exp(-t^2)$입니다.
:::

:::proof
"치환 (5)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "성질 (6)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호, "감마 (1)"은 [[gamma-function|감마함수]]의 번호, "거듭제곱 (4)"는 [[real-power]]의 번호이다. $J = (0, \infty) = \mathbb{R}_{>0}$([[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 (3))이다. [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)에 의해 $\Gamma(n + 1) = n!$이다.

**1의 증명.** $f(t) = t^n\exp(-t)$로 정한 $f : [0, \infty) \to \mathbb{R}$는 [[power-function-is-continuous|거듭제곱 함수의 연속]]의 (1)과 지수함수가 연속미분가능한 것([[exponential-function|지수함수]]의 (3), [[continuously-differentiable|연속미분가능한 함수]]의 (4), (5), (1))과 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이므로, [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $[0, \infty)$에서 국소 적분가능하고 $[0, 1]$에서 리만 적분가능하다. $t > 0$이면 거듭제곱 (1)에 의해 $t^n$은 실수 거듭제곱 $t^{(n+1)-1}$과 같으므로 $f|_J = g_{n+1}$이다.

감마 (1)에 의해 $\int_1^\infty g_{n+1}$은 수렴하고, $[1, \infty)$ 위에서 $f$와 $g_{n+1}$은 같은 함수이므로 $\int_1^\infty f$도 수렴한다. 이상적분 (5)를 $c = 1$에 쓰면 $f$의 $[0, \infty)$ 위의 이상적분이 수렴한다. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (4)에 의해 $f|_J = g_{n+1}$의 양 끝이 이상인 적분도 수렴하고 값이 같으므로, 두 값은 모두 $\Gamma(n + 1) = n!$이다. ([[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (ii)에 의해 $\int_0^1 g_{n+1}$은 $f$의 $[0, 1]$ 위의 리만 적분과 같고, 이것이 위 값의 $[0, 1]$ 부분이다.)

**2의 증명.** $0 < s$, $0 < x$라 하자. 감마 (1)에 의해 $g_x$의 $J$ 위의 이상적분은 수렴하고 값이 $\Gamma(x)$이며, $g_x$는 연속함수이다. 치환 (7)을 $a = 0$, $b = \infty$, $m = s$, $k = 0$에 쓰면 $c = (0 - 0)/s = 0$, $d = \infty$, $I = J$이고, $\int_0^\infty g_x(st)\,dt$가 수렴하며 $\Gamma(x) = s\int_0^\infty g_x(st)\,dt$이다. 거듭제곱 (4)의 (iv)에 의해 $t \in J$에서
$$
g_x(st) = s^{x-1}\,t^{x-1}\exp(-st)
$$
이다. 거듭제곱 (4)의 (i)과 (ii)에 의해 $s^{x-1} > 0$이고 $(s^{x-1})^{-1} = s^{1-x}$이므로, 성질 (6)의 (i)을 상수 $s^{1-x}$에 쓰면 $t^{x-1}\exp(-st) = s^{1-x} g_x(st)$의 이상적분도 수렴하고
$$
\begin{aligned}
&\int_0^\infty t^{x-1}\exp(-st)\,dt \\
&\quad = s^{1-x} \cdot s^{-1}\,\Gamma(x) \\
&\quad = \Gamma(x)\,s^{-x}
\end{aligned}
$$
이다(거듭제곱 (4)의 (ii)로 $s^{1-x}s^{-1} = s^{-x}$, $s^{-1}$은 역수).

**3의 증명.** $\varphi(t) = t^2$으로 정한 $\varphi : J \to \mathbb{R}$를 생각하자. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(t) = 2t > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이다. 거듭제곱 (1)에 의해 $J$ 위에서 $t^2$은 실수 거듭제곱 $t^2$과 같고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)을 $p = 2$에 쓰면 $\varphi$는 $0^+$에서 $0$으로 수렴하고 $\infty$에서 $\infty$로 발산한다. 이상적분 (2)의 (iv)와 (6)의 (ii)에 의해 $\varphi$는 $J$의 왼쪽 끝에서 $0$으로 수렴하고 오른쪽 끝에서 $\infty$로 발산한다.

치환 (5)를 그 항목의 $I$와 $J$가 모두 $(0, \infty)$인 경우로, 이 $\varphi$와 연속함수 $g_{n+1}$에 쓰면, 양 끝이 이상인 적분 $\int_0^\infty g_{n+1}$이 수렴하므로 $\int_0^\infty g_{n+1}(\varphi(t))\,\varphi'(t)\,dt$도 수렴하고 값이 $n!$이다. [[power-of-a-real-number]]의 (2)의 (ii), (i)과 거듭제곱 (1)에 의해
$$
\begin{aligned}
&g_{n+1}(\varphi(t))\,\varphi'(t) \\
&\quad = (t^2)^n \exp(-t^2) \cdot 2t \\
&\quad = 2\,t^{2n+1}\exp(-t^2)
\end{aligned}
$$
이다. 성질 (6)의 (i)을 상수 $\tfrac12$에 쓰면 $t^{2n+1}\exp(-t^2)$의 이상적분도 수렴하고 값이 $n!/2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[s = 3, x = 2 와 n = 1 일 때]
(2)를 $s = 3$, $x = 2$에 쓰면 $\Gamma(2) = 1! = 1$이므로
$$
\int_0^\infty t\exp(-3t)\,dt = 3^{-2} = \frac19
$$
입니다. (3)을 $n = 1$에 쓰면 $\int_0^\infty t^3\exp(-t^2)\,dt = 1!/2 = \tfrac12$이고, $n = 0$에 쓰면 $\int_0^\infty t\exp(-t^2)\,dt = 0!/2 = \tfrac12$입니다. 두 값이 같은 것은 $1! = 0! = 1$이기 때문입니다.
:::

:::counterexample[s = 0 이면 발산하는 적분]
(2)는 $0 < s$를 가정합니다. $s = 0$이면 $\exp(-0 \cdot t) = 1$이므로 피적분함수는 $t^{x-1} = t^{-(1-x)}$이고, [[p-integrals|p-적분]]의 (3)에 의해 이 함수의 $(0, \infty)$ 위의 이상적분은 어느 $x$에서도 발산합니다. 공식의 오른쪽 $\Gamma(x)\,0^{-x}$도 뜻이 없습니다([[real-power]]의 거듭제곱은 밑이 양수일 때만 정의됩니다).
:::

## 확인 질문

:::check[0 부터 무한대까지 t³ exp(−2t) 의 적분은?]
(2)를 $s = 2$, $x = 4$에 쓰면 $\Gamma(4) \cdot 2^{-4} = 3!/16 = 6/16 = 3/8$입니다([[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)로 $\Gamma(4) = 3!$).
:::

:::check[0 부터 무한대까지 t⁵ exp(−t²) 의 적분은?]
$5 = 2 \cdot 2 + 1$이므로 (3)을 $n = 2$에 쓰면 $2!/2 = 1$입니다.
:::
