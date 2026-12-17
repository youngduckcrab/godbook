---
title: 표준정규 누적함수
title_en: Standard Normal Cumulative Distribution Function
aliases: [표준정규 분포함수, 표준정규 누적분포함수, "Φ(x) = ∫_{−∞}^x φ(t) dt", standard normal cumulative distribution function, standard normal distribution function]
kind: definition
field: probability
msc: ["60E05", "26A06"]
level: undergrad
summary: "실수 x 에서의 값이 Φ(x) = ∫_{−∞}^x φ(t) dt 인 함수를 표준정규 누적함수라 한다. Φ(b) − Φ(a) = ∫_a^b φ(t) dt 이고 1 − Φ(x) = ∫_x^∞ φ(t) dt 이다. Φ 는 미분가능하고 Φ′ = φ 이며 순증가이고, |Φ(x) − Φ(y)| ≤ |x − y|/√(2π) 이다. Φ(−x) = 1 − Φ(x), Φ(0) = 1/2 이고, 0 < Φ(x) < 1 이며 Φ(x) 는 ∞ 에서 1 로, −∞ 에서 0 으로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, continuous-function, derivative, derivative-rules, continuously-differentiable, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-second-form, limit-at-infinity, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, change-of-variables-in-improper-integrals, standard-normal-density]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2 Important Densities, Normal Density p.213–214 (prob.txt 10753–10765줄, 10780–10829줄); 9.1 Central Limit Theorem for Bernoulli Trials, Figure 9.4 앞 문단 p.330 (16697–16709줄)과 Figure 9.4 p.331 (16730–16755줄); 9.1절 연습문제 15 (c) p.340 (17157–17160줄); 2.2 Continuous Density Functions, Theorem 2.1 과 그 증명 p.61 (3129–3151줄); 5.2 Important Densities, Example 5.8 p.214–215 (10833–10867줄); 8.2 Law of Large Numbers for Continuous Random Variables, 연습문제 5 p.321 (16289–16298줄)"
    checked: original
    note: "출처 5.2절은 정규 밀도의 누적분포함수 F_X(x) 를 −∞ 부터 x 까지의 적분으로 적고, 'One cannot write F_X in terms of simple functions' 라 하며 값은 수치 적분이나 Appendix A 의 표로 구한다고 적는다(p.213). 같은 절은 표준정규 확률변수 Z 의 누적분포함수 F_Z 로 F_X(x) = F_Z((x − µ)/σ) 를 보이고 이것을 standardization 이라 부른다(p.213–214). 9.1절은 표준정규 밀도함수 아래 a 와 b 사이의 넓이를 'We denote this area by NA(a∗, b∗)' 라 적어 표준화한 끝점의 기호로 쓰고, Figure 9.4 에 0 부터 z 까지의 넓이 NA(0, z) 의 표를 싣고, 대칭으로 −2 와 3 사이의 넓이를 0 부터 2 까지와 0 부터 3 까지의 넓이의 합으로 구한다고 적는다(p.330–331). 이 항목의 Φ(b) − Φ(a) 는 그 넓이와 같은 수이고(진술 (2)), 대칭은 (3)이다. 9.1절 연습문제 15 (c)는 정규 곡선 아래 x 까지의 넓이를 N(x) 로 정의하라고 한다(p.340). 이 사이트는 그 함수를 Φ(x) 로 쓴다. 2.2절의 Theorem 2.1 은 밀도 f 를 갖는 연속 확률변수의 누적분포함수가 F(x) = ∫_{−∞}^x f(t) dt 이고 (d/dx)F(x) = f(x) 라 진술하며, 증명에서 뒤의 것을 미적분의 기본정리로 얻는다(p.61). 이 항목의 (4)의 Φ′ = φ 는 그것을 표준정규 밀도함수에서 이 사이트의 기본정리로 보인 것이다. 예시 '대칭으로 구하는 넓이'의 −2 와 3 사이의 넓이는 출처 p.330 의 같은 넓이이고, −1 과 1 사이의 넓이 2Φ(1) − 1 은 8.2절 연습문제 5 (b)가 .6827 로 적는 넓이이다(p.321). 출처 Example 5.8 은 F_Z(2) − F_Z(−2) 를 표의 값 F_Z(2) = .9772, F_Z(−2) = .0228 로 .9544 라 적는데(p.215), 이것도 그 예시의 2Φ(x) − 1 꼴(x = 2)의 넓이이다. 반례 '표에서 .5000 으로 읽히는 Φ(3.9) − 1/2'는 Figure 9.4 의 z = 3.9 칸 .5000 을 가리킨다(p.331). 확인 질문 '(4)의 부등식으로 Φ(0.1) 을 어느 범위에 넣을 수 있는가?'의 Φ(0.1) − 1/2 는 Figure 9.4 의 z = .1 칸 .0398 과 같은 넓이이다(p.331)."
  - ref: lebl-basic-analysis
    loc: "5.3.2 소절 Second form of the theorem, erf 함수의 정의와 그 뒤 문단 p.203 (realanal.txt 10439–10450줄)"
    checked: original
    note: "출처는 erf(x) = (2/√π)∫_0^x e^{−s²} ds 를 기본 함수로 계산할 수 없는 적분으로 정의한 함수('defined by an integral that cannot be evaluated symbolically in terms of elementary functions')의 예로 들고, 그것이 (2/√π)e^{−x²} 의 0 에서 0 인 원시함수이며 미적분의 기본정리 둘째 꼴로 적분으로 쓸 수 있다고 적는다(p.203). 이 항목의 (4)는 같은 정리를 Φ 에 쓴 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림과 Phi(1) 의 분수 끼우기를 수치로 확인"
---

:::statement
표준정규 밀도함수 $\varphi$는 [[standard-normal-density|표준정규 밀도함수]]의 것이다. 한 끝이 이상인 이상적분 $\int_{-\infty}^{b}$, $\int_a^\infty$와 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이고, 방향 있는 적분 $\int_\alpha^\beta$는 [[oriented-integral]]의 것이다. 미분가능과 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이며, 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $\infty$와 $-\infty$에서의 수렴은 [[limit-at-infinity|무한대에서의 극한]]의 것이다.

**표준정규 누적함수.** 실수 $x$마다 [[standard-normal-density|표준정규 밀도함수]]의 (2)에 의해 이상적분 $\int_{-\infty}^{x}\varphi(t)\,dt$가 수렴한다. 이 수를
$$
\Phi(x) = \int_{-\infty}^{x}\varphi(t)\,dt
$$
로 쓰고, $x$에서의 값이 $\Phi(x)$인 함수 $\mathbb{R} \to \mathbb{R}$를 **표준정규 누적함수**(standard normal cumulative distribution function)라 한다. 기호 $\Phi$는 늘 실수 인자와 함께 $\Phi(x)$, $\Phi(0)$처럼 쓴다.

다음이 성립한다. 아래에서 $a$, $b$, $x$, $y$는 실수이다.

1. (오른쪽 꼬리) $\int_x^\infty \varphi(t)\,dt$는 수렴하고
   $$
   1 - \Phi(x) = \int_x^\infty \varphi(t)\,dt
   $$
   이다.
2. (차는 적분) $\Phi(b) - \Phi(a) = \int_a^b \varphi(t)\,dt$이다. 오른쪽은 방향 있는 적분이므로 $a$와 $b$의 순서와 같음은 아무래도 좋다.
3. (대칭) $\Phi(-x) = 1 - \Phi(x)$이고 $\Phi(0) = 1/2$이다. 따라서 $\Phi(x) = 1/2 + \int_0^x \varphi(t)\,dt$이다.
4. (도함수) 표준정규 누적함수는 미분가능하고 모든 실수 $x$에서 $\Phi'(x) = \varphi(x)$이며, 연속미분가능하고 순증가이다. 또
   $$
   |\Phi(x) - \Phi(y)| \le \frac{|x - y|}{\sqrt{2\pi}}
   $$
   이다.
5. (값의 범위와 양 끝) $0 < \Phi(x) < 1$이다. 표준정규 누적함수는 $\infty$에서 $1$로 수렴하고 $-\infty$에서 $0$으로 수렴한다.
:::

:::english
The standard normal density function $\varphi$ is that of the entry on the standard normal density function. The improper integrals $\int_{-\infty}^{b}$, $\int_a^\infty$ with one improper end and the convention for larger domains are those of the entry on improper integrals, and the oriented integral $\int_\alpha^\beta$ is that of the entry on oriented integrals. Differentiability and derivatives are those of the entry on derivatives, continuous differentiability is that of the entry on continuously differentiable functions, and strictly increasing is that of the entry on derivatives and monotonicity. Convergence at $\infty$ and $-\infty$ is that of the entry on limits at infinity.

**Standard normal cumulative distribution function.** For every real number $x$, the improper integral $\int_{-\infty}^{x}\varphi(t)\,dt$ converges by (2) of the entry on the standard normal density function. Write this number as
$$
\Phi(x) = \int_{-\infty}^{x}\varphi(t)\,dt,
$$
and call the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\Phi(x)$ the **standard normal cumulative distribution function**. The symbol $\Phi$ is always written with a real argument, as in $\Phi(x)$ or $\Phi(0)$.

The following hold, where $a$, $b$, $x$, $y$ are real numbers.

1. (Right tail) $\int_x^\infty \varphi(t)\,dt$ converges and
   $$
   1 - \Phi(x) = \int_x^\infty \varphi(t)\,dt.
   $$
2. (Differences are integrals) $\Phi(b) - \Phi(a) = \int_a^b \varphi(t)\,dt$. The right side is an oriented integral, so the order of $a$ and $b$, and whether they are equal, does not matter.
3. (Symmetry) $\Phi(-x) = 1 - \Phi(x)$ and $\Phi(0) = 1/2$. Hence $\Phi(x) = 1/2 + \int_0^x \varphi(t)\,dt$.
4. (Derivative) The standard normal cumulative distribution function is differentiable with $\Phi'(x) = \varphi(x)$ for every real number $x$; it is continuously differentiable and strictly increasing. Moreover
   $$
   |\Phi(x) - \Phi(y)| \le \frac{|x - y|}{\sqrt{2\pi}}.
   $$
5. (Range and the two ends) $0 < \Phi(x) < 1$. The standard normal cumulative distribution function converges to $1$ at $\infty$ and to $0$ at $-\infty$.
:::

## 직관

$\Phi(x)$는 표준정규 밀도함수의 그래프 아래에서 $x$보다 왼쪽에 있는 넓이입니다. 넓이 전체가 $1$이므로 $x$보다 오른쪽의 넓이는 $1 - \Phi(x)$이고((1)), 두 점 $a < b$ 사이의 넓이는 $\Phi(b) - \Phi(a)$입니다((2)). 그래프가 $0$을 가운데 두고 좌우가 같으므로, $-x$보다 왼쪽의 넓이는 $x$보다 오른쪽의 넓이와 같고 $0$보다 왼쪽은 정확히 절반입니다((3)).

$x$를 오른쪽으로 조금 옮기면 넓이는 대략 그 자리의 높이 $\varphi(x)$에 옮긴 거리를 곱한 만큼 늘어납니다. 이것이 $\Phi'(x) = \varphi(x)$이고((4)), 높이가 어디서나 양수이므로 $\Phi$는 순증가입니다. 높이가 $1/\sqrt{2\pi}$를 넘지 않으므로 두 점에서의 값의 차도 거리의 $1/\sqrt{2\pi}$배를 넘지 않습니다. $\varphi$의 원시함수를 지수함수나 거듭제곱 같은 익숙한 함수로 쓸 수 없다는 것이 알려져 있어서(이 사이트는 그것을 증명하지 않습니다), $\Phi$는 적분 그 자체로 정의하고 그 성질을 적분의 성질에서 얻습니다.

## 증명

:::idea
정의의 적분은 표준정규 밀도함수의 (2)의 조각이다. (2)는 이상적분의 시작점 옮기기, (3)은 $t \to -t$ 치환과 $\varphi$가 짝함수라는 것, (4)는 미적분의 기본정리 (둘째 꼴), (5)는 양 끝이 이상인 적분의 두 겹의 극한에서 나온다.
:::

:::hint
$\Phi(x) = 1/2 + \int_0^x\varphi(t)\,dt$를 먼저 얻으면, (4)는 밑점이 $0$인 적분에 상수 $1/2$를 더한 함수의 성질이 됩니다.
:::

:::proof
"밀도 (2)"처럼 쓴 것은 [[standard-normal-density|표준정규 밀도함수]]의 번호이고, "이상적분 (5)"는 [[improper-integral|이상적분]]의 번호이다. $\kappa = 1/\sqrt{2\pi}$로 둔다(이 증명 안에서만 쓰는 이름이다). 밀도 (3)에 의해 $\varphi$는 연속함수이고, [[improper-integral|이상적분]]의 (1)의 (iii)과 (ii)에 의해 $\varphi$와 그 모든 구간으로의 제한은 국소 적분가능하다. 이상적분의 더 큰 정의역의 약속에 의해, 실수 $x$에서 $\int_{-\infty}^{x}\varphi(t)\,dt$는 $\varphi|_{(-\infty, x]}$의 이상적분이고 $\int_x^\infty \varphi(t)\,dt$는 $\varphi|_{[x, \infty)}$의 이상적분이다.

**1의 증명.** 밀도 (2)의 둘째 문장을 $a = x$에 쓰면, $\int_{-\infty}^{x}\varphi(t)\,dt$와 $\int_x^\infty\varphi(t)\,dt$가 수렴하고 그 합이 $1$이다. 첫째 것이 $\Phi(x)$이므로 $1 - \Phi(x) = \int_x^\infty\varphi(t)\,dt$이다.

**2의 증명.** 먼저 $a \le b$라 하자. $J = (-\infty, b]$에 이상적분 (5)의 왼쪽 끝의 경우를 $f = \varphi|_J$와 $c = a \in J$에 쓰면, $f$의 이상적분 $\int_{-\infty}^{b}\varphi(t)\,dt$가 수렴하므로 $\int_{-\infty}^{a}\varphi(t)\,dt$도 수렴하고
$$
\begin{aligned}
\int_{-\infty}^{b}\varphi(t)\,dt &= \int_{-\infty}^{a}\varphi(t)\,dt \\
&\quad + \int_a^b \varphi(t)\,dt
\end{aligned}
$$
이다. 여기서 $\int_a^b$는 $f$의 방향 있는 적분이고, $a$와 $b$ 사이의 점에서 $f$와 $\varphi$의 값이 같으므로 [[oriented-integral]]의 (5)에 의해 $\varphi$의 방향 있는 적분과 같다. 곧 $\Phi(b) - \Phi(a) = \int_a^b\varphi(t)\,dt$이다. $b < a$이면 방금 보인 것을 $a$와 $b$를 바꾸어 쓰면 $\Phi(a) - \Phi(b) = \int_b^a\varphi(t)\,dt$이고, 방향 있는 적분의 정의에 의해 $\int_a^b\varphi(t)\,dt = -\int_b^a\varphi(t)\,dt = \Phi(b) - \Phi(a)$이다.

**3의 증명.** [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (6)을 $J = (-\infty, -x]$($b = -x$, $a$는 $-\infty$), $m = -1$, $k = 0$, $f = \varphi|_J$에 쓰자. 그 번호의 $c$는 $(b - k)/m = x$이고 $d$는 $\infty$이므로 $I = [x, \infty)$이다. 따라서 $\int_{-\infty}^{-x}\varphi(t)\,dt$가 수렴하는 것은 정확히 $\int_x^\infty \varphi(-t)\,dt$가 수렴할 때이고, 이때
$$
\int_{-\infty}^{-x}\varphi(t)\,dt = 1 \cdot \int_x^\infty \varphi(-t)\,dt
$$
이다. 밀도 (1)에 의해 모든 $t$에서 $\varphi(-t) = \varphi(t)$이므로 오른쪽의 피적분함수는 $\varphi|_{[x, \infty)}$와 같은 함수이고, (1)에 의해 그 이상적분은 수렴하며 값은 $1 - \Phi(x)$이다. 왼쪽은 $\Phi(-x)$이므로 $\Phi(-x) = 1 - \Phi(x)$이다. $x = 0$에 쓰면 $\Phi(0) = 1 - \Phi(0)$이므로 $\Phi(0) = 1/2$이고, (2)를 $a = 0$, $b = x$에 쓰면 $\Phi(x) = \Phi(0) + \int_0^x\varphi(t)\,dt = 1/2 + \int_0^x\varphi(t)\,dt$이다.

**4의 증명.** [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]을 구간 $\mathbb{R}$, 연속함수 $\varphi$, 밑점 $0$에 쓰고 $F(x) = \int_0^x\varphi(t)\,dt$로 두자. 그 항목의 (4)에 의해 $F$는 미분가능하고 $F' = \varphi$이며 연속미분가능하다. (3)에 의해 $\Phi(x) = 1/2 + F(x)$이고, 상수함수는 도함수가 $0$이므로 [[derivative-rules|미분법]]의 (2)에 의해 $\Phi$는 미분가능하고 $\Phi'(x) = 0 + F'(x) = \varphi(x)$이다. 도함수 $\varphi$가 연속이므로 $\Phi$는 연속미분가능하다. 밀도 (1)에 의해 모든 $x$에서 $0 < \varphi(x) = \Phi'(x)$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\Phi$는 순증가이다.

립시츠 부등식. $x = y$이면 두 변이 모두 $0$이다. $x \ne y$이면 둘 가운데 작은 것을 $p$, 큰 것을 $q$라 하자. 밀도 (5)에 의해 $[p, q]$의 모든 $t$에서 $|\varphi(t)| = \varphi(t) \le \kappa$이므로, 기본정리 (둘째 꼴)의 (2)를 $[p, q]$와 $B = \kappa$에 쓰면 $|F(x) - F(y)| \le \kappa\,|x - y|$이다. $\Phi(x) - \Phi(y) = F(x) - F(y)$이므로 부등식이 나온다.

**5의 증명.** 밀도 (1)에 의해 $(-\infty, x]$의 모든 $t$에서 $0 \le \varphi(t)$이므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (5)가 왼쪽 끝에 옮긴 (3)에 의해 $0 \le \Phi(x)$이다. 이것은 모든 실수에서 성립하므로 $x - 1$에도 쓰면, (4)의 순증가에 의해 $0 \le \Phi(x - 1) < \Phi(x)$이다. 같은 것을 $-x$에 쓰면 (3)에 의해 $0 < \Phi(-x) = 1 - \Phi(x)$이므로 $\Phi(x) < 1$이다.

$\infty$에서의 극한. 밀도 (2)에 의해 $\varphi$의 $\mathbb{R}$ 위의 이상적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하고 값은 $1$이다. 그 항목의 (2)의 (i)에서 (iii)으로 가면, $J = \mathbb{R}$의 모든 원소 $d$에서 $K(d) = \int_{-\infty}^{d}\varphi(t)\,dt = \Phi(d)$로 정한 함수 $K$가 $\mathbb{R}$의 오른쪽 끝에서 $1$로 수렴한다. 이상적분 (2)의 (ii)에 의해 이것은 $\Phi$가 $\infty$에서 $1$로 수렴한다는 것이다.

$-\infty$에서의 극한. 양의 실수 $\varepsilon$이 주어지면, 방금 보인 것에 의해 실수 $K_0$이 있어 $K_0 < x$인 모든 실수 $x$에서 $|\Phi(x) - 1| < \varepsilon$이다. $x < -K_0$이면 $K_0 < -x$이므로 (3)에 의해 $|\Phi(x) - 0| = |1 - \Phi(-x)| = |\Phi(-x) - 1| < \varepsilon$이다. 따라서 $\Phi$는 $-\infty$에서 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[대칭으로 구하는 넓이]
(2)와 (3)에 의해 $-1$과 $1$ 사이의 넓이는
$$
\begin{aligned}
\Phi(1) - \Phi(-1) &= \Phi(1) - \bigl(1 - \Phi(1)\bigr) \\
&= 2\Phi(1) - 1
\end{aligned}
$$
입니다. 같은 꼴로 $x \ge 0$이면 $-x$와 $x$ 사이의 넓이는 $2\Phi(x) - 1$이고, $x$보다 바깥쪽 양쪽의 넓이는 $2\bigl(1 - \Phi(x)\bigr)$입니다. $-2$와 $3$ 사이의 넓이는 (2)와 (3)에 의해
$$
\begin{aligned}
\Phi(3) - \Phi(-2) &= \Phi(3) - 1 + \Phi(2) \\
&= \bigl(\Phi(3) - \tfrac{1}{2}\bigr) \\
&\quad + \bigl(\Phi(2) - \tfrac{1}{2}\bigr)
\end{aligned}
$$
이어서, $0$부터 $3$까지의 넓이와 $0$부터 $2$까지의 넓이의 합입니다. 수치 적분으로는 $\Phi(1) \approx 0.84134$, $\Phi(2) \approx 0.97725$, $\Phi(3) \approx 0.99865$이므로 위의 세 넓이는 약 $0.68269$, $0.95450$, $0.97590$입니다.
:::

:::counterexample[표에서 .5000 으로 읽히는 Φ(3.9) − 1/2]
(5)에 의해 어떤 실수 $x$에서도 $\Phi(x)$는 $0$이나 $1$이 아닙니다. 그런데 Grinstead 와 Snell 의 표처럼 $\Phi(x) - 1/2$를 넷째 자리까지 반올림하면 $x = 3.9$에서 $.5000$이 됩니다. 이것은 반올림한 값이 $1/2$이라는 뜻일 뿐이고, $\Phi(3.9) = 1$이라는 뜻이 아닙니다. 실제로 $1 - \Phi(3.9)$는 약 $0.0000481$이고, (5)에 의해 $0$보다 큽니다. 극한 $1$은 $\infty$에서의 극한이고, 어느 실수에서의 값도 아닙니다.
:::

## 역사와 맥락

Grinstead 와 Snell 의 확률 교과서는 이 함수를 정규 밀도의 누적분포함수로 다루면서, 그것을 간단한 함수로 쓸 수 없어 값은 수치 적분이나 표로 구한다고 적습니다. 같은 책은 $0$부터 $z$까지의 넓이를 표로 싣고, 음수 쪽 넓이는 대칭으로 구한다고 설명합니다. 이 사이트의 $\Phi(x) - 1/2$가 그 표의 값입니다. Lebl 의 해석학 교과서는 비슷한 함수 $\operatorname{erf}$를 미적분의 기본정리로 적분으로 정의되는 함수의 예로 듭니다. 같은 일을 표준정규 밀도함수에 하면 (4)가 됩니다.

## 확인 질문

:::check[Φ(−x) + Φ(x) 는 x 에 따라 달라지는가?]
달라지지 않습니다. (3)에 의해 모든 실수 $x$에서 $\Phi(-x) + \Phi(x) = 1$입니다. $x = 0$이면 두 항이 같아 각각 $1/2$입니다. 이것은 그래프가 $0$을 가운데 두고 좌우가 같다는 것을 넓이로 말한 것입니다.
:::

:::check[(4)의 부등식으로 Φ(0.1) 을 어느 범위에 넣을 수 있는가?]
$x = 0.1$, $y = 0$을 넣으면 $|\Phi(0.1) - 1/2| \le 0.1/\sqrt{2\pi} \approx 0.0399$이고, $\Phi$가 순증가이므로 $1/2 < \Phi(0.1) \le 1/2 + 0.1/\sqrt{2\pi} \approx 0.5399$입니다. 실제 값은 약 $0.53983$이어서 위 끝에 매우 가깝습니다. $0$ 근처에서 $\varphi(t)$가 최댓값 $1/\sqrt{2\pi}$에 가깝기 때문입니다.
:::
