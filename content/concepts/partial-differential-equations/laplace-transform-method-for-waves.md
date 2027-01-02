---
title: 파동방정식의 라플라스 변환법
title_en: The Laplace Transform Method for Waves
aliases: [파동의 라플라스 변환, 경계에서 흔드는 파동의 변환법, Laplace transform method for the wave equation, transfer function of a boundary]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L20", "44A10"]
level: grad
summary: 공간이 한 변수이고 경계를 흔드는 파동 문제를 시각에 대한 라플라스 변환으로 풀어 후보를 찾고 직접 확인하는 절차를 적는다. 변환하면 공간의 상미분방정식이 되고, 답의 지수 인자는 늦추기로, 기하급수의 항은 벽에서의 반사로 읽힌다. 로뱅 끝과 추를 단 끝을 끝까지 푼다.
requires: [boundary-data-on-a-half-line, laplace-transform, laplace-transform-of-derivatives-and-convolutions, laplace-transform-table, laplace-transform-method, wave-equation-in-several-dimensions, integral-on-an-open-set, iterated-integrals-on-open-sets, parameter-integrals-over-open-sets, fundamental-theorem-of-calculus-second-form, hyperbolic-cosine-and-sine]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3절의 식 (721)과 11.3.1절 The wave equation on a half interval, pp.206–207"
    checked: original
    note: "도함수의 변환의 식과, 끝의 값이 주어진 반직선의 문제를 변환으로 푸는 계산이 있다. 멀리서 0 이라는 조건으로 커지는 지수를 버리고 늦추기로 되돌린다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (736)–(737), p.208"
    checked: original
    note: "쌍곡사인의 역수를 기하급수로 펼치는 계산이다. 출처는 열방정식에 쓰고, 여기서는 지수가 s 에 비례하는 파동방정식에 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 공간의 차원은 $1$이다. 점 $(x, t)$, $\partial_t$는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고 $x$에 대한 편도함수는 $\partial_x$로 쓴다. "$\sigma$에서 변환된다"와 $\mathscr{L}f(s)$는 [[laplace-transform|라플라스 변환]], 반직선의 합성곱 $\star$는 [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 것이다. $u(x, t)$의 변환은 언제나 $x$를 고정하고 $t$에 대하여 하며 $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$로 쓴다. $s$는 실수이다. $[0, \infty)$에서 정한 함수 $p$에 대하여 $\tilde{p}(t)$는 $t \ge 0$에서 $p(t)$, $t < 0$에서 $0$이다.

**쓸 수 있는 때.** 방정식과 경계조건의 계수가 $t$에 따르지 않고, 공간이 한 변수이며, 시각이 $0$에서 시작하고, 경계 자료가 $t$의 함수로 주어지며, 해와 자료가 지수함수보다 빨리 커지지 않을 때이다. 로뱅 끝, 추를 단 끝, 마주 본 두 끝처럼 경계조건에 시각의 도함수나 반사가 섞여 있을 때 특히 잘 맞는다.

**절차.**

- 1단계. 방정식과 경계조건을 $t$에 대하여 변환한다. 방정식은 $c^2U'' = s^2U - s\,u(x, 0) - \partial_tu(x, 0) - \mathscr{L}h$가 된다((1)). $'$은 $x$에 대한 도함수이다.
- 2단계. 이 상미분방정식을 푼다. 초깃값과 외력이 $0$이면 해는 $Ae^{-sx/c} + Be^{sx/c}$이다((2)). 반직선이면 유계인 것을 골라 $B = 0$으로 둔다. 남은 상수는 경계조건으로 정한다.
- 3단계. $x$를 고정하고 되돌린다. $e^{-as}$는 $a$만큼 늦추기, $1 - \rho e^{-as}$로 나눈 것은 늦춘 것들의 합, 유리식은 표와 합성곱이다((3)).
- 4단계. 얻은 함수가 방정식, 초깃값, 경계조건을 만족하는지 직접 확인한다. 앞의 세 단계는 후보를 찾는 계산이다. 이 확인에서 자료가 구석에서 맞아야 하는 조건이 나온다.

**쓸 수 없는 때.** 계수가 $t$에 따를 때, $t < 0$을 물을 때, 자료가 지수함수보다 빨리 커질 때이다. 질량 항이 있는 방정식을 변환하면 지수에 $\sqrt{s^2 + m^2}$이 나오는데, 여기 적은 규칙으로는 되돌리지 못한다.

이 방법은 다음 사실에 기댄다.

1. (**방정식의 변환**) $I$가 열린구간이고 $\sigma \ge 0$이라 하자. $h : I \times (0, \infty) \to \mathbb{R}$와 $u : I \times [0, \infty) \to \mathbb{R}$가 연속이고 $u$는 $I \times (0, \infty)$에서 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu + h$의 해이며 $\partial_tu$는 $I \times [0, \infty)$의 연속함수로 넓혀진다고 하자. 또 $I$에 포함되는 모든 닫힌구간 $[a, b]$($a < b$)에 대하여 [[integral-on-an-open-set|상자마다 적분가능]]하고 $0 \le v$, $\int_0^\infty v(t)e^{-\sigma t}\,dt < \infty$인 $v : (0, \infty) \to \mathbb{R}$가 있어 $a \le x \le b$, $t > 0$에서 $|\partial_t\partial_tu(x, t)| \le v(t)$, $|h(x, t)| \le v(t)$라 하자. 그러면 모든 $s > \sigma$와 $x \in I$에서 $u(x, \cdot)$는 $s$에서 변환되고, $U(\cdot, s)$는 $I$에서 두 번 연속미분가능하며
   $$
   \begin{aligned}
   &c^2U''(x, s) = s^2U(x, s) \\
   &\quad - s\,u(x, 0) - \partial_tu(x, 0) \\
   &\quad - \mathscr{L}(h(x, \cdot))(s)
   \end{aligned}
   $$
   이다.
2. (**변환한 방정식의 해**) $s > 0$이라 하자. 열린구간에서 $c^2U'' = s^2U$의 해는 정확히 $Ae^{-sx/c} + Be^{sx/c}$($A, B \in \mathbb{R}$)이다. $(0, \infty)$에서 이 가운데 유계인 것은 정확히 $B = 0$인 것이다.
3. (**되돌리는 규칙**) $p : [0, \infty) \to \mathbb{R}$가 연속이고 $p(0) = 0$이며 $\sigma \ge 0$에서 변환된다고 하고 $P = \mathscr{L}p$로 쓰자. $a > 0$이다.
   - (i) (늦추기) $t$에서의 값이 $\tilde{p}(t - a)$인 함수의 변환은 $e^{-as}P(s)$이다($s \ge \sigma$).
   - (ii) (되풀이되는 반사) $\rho$가 실수, $\sigma' \ge \sigma$이고 $|\rho|e^{-a\sigma'} < 1$이면, $t > 0$에서의 값이
     $$
     \sum_{k=0}^{\infty} \rho^k\,\tilde{p}(t - ka)
     $$
     인 함수는 연속이고 $\sigma'$에서 변환되며 그 변환은 $s \ge \sigma'$에서 $\dfrac{P(s)}{1 - \rho e^{-as}}$이다. $t$마다 $0$이 아닌 항은 유한 개이다.
   - (iii) (유리식) $b$가 실수이면 $e^{-bt}$의 변환은 $s > -b$에서 $\dfrac{1}{s + b}$이고, $b > 0$이면 $\dfrac{1 - e^{-bt}}{b}$의 변환은 $s > 0$에서 $\dfrac{1}{s(s + b)}$이다.
:::

:::english
Let $c > 0$ and let space be one-dimensional. Transforms are always taken in $t$ with $x$ fixed, $U(x, s) = \mathscr{L}(u(x, \cdot))(s)$, and $s$ is real. For a function $p$ on $[0, \infty)$, $\tilde{p}(t)$ is $p(t)$ for $t \ge 0$ and $0$ for $t < 0$.

**When it applies.** The coefficients of the equation and of the boundary condition do not depend on $t$, space is one variable, time starts at $0$, the boundary data are given as functions of $t$, and the solution and data grow no faster than an exponential. It is especially suited to boundary conditions involving time derivatives or reflections: Robin ends, ends with a mass, two facing ends.

**Procedure.**

- Step 1. Transform the equation and the boundary condition in $t$. The equation becomes $c^2U'' = s^2U - s\,u(x, 0) - \partial_tu(x, 0) - \mathscr{L}h$ (fact (1)), where $'$ is the derivative in $x$.
- Step 2. Solve this ordinary differential equation. With zero initial data and forcing the solutions are $Ae^{-sx/c} + Be^{sx/c}$ (fact (2)). On a half-line choose the bounded ones, $B = 0$. The remaining constants come from the boundary condition.
- Step 3. Fix $x$ and invert. A factor $e^{-as}$ is a delay by $a$, division by $1 - \rho e^{-as}$ is a sum of delays, and rational factors are handled by the table and convolution (fact (3)).
- Step 4. Verify directly that the function obtained satisfies the equation, the initial data and the boundary condition. The first three steps only find a candidate. This verification is where the compatibility conditions on the data at the corner appear.

**When it does not apply.** When coefficients depend on $t$, when $t < 0$ is asked for, or when the data grow faster than an exponential. Transforming an equation with a mass term puts $\sqrt{s^2 + m^2}$ in the exponent, which the rules given here cannot invert.

The method rests on the following facts.

1. (**Transform of the equation**) Let $I$ be an open interval and $\sigma \ge 0$. Let $h : I \times (0, \infty) \to \mathbb{R}$ and $u : I \times [0, \infty) \to \mathbb{R}$ be continuous, $u$ a solution of $\partial_t\partial_tu = c^2\,\partial_x\partial_xu + h$ in $I \times (0, \infty)$, with $\partial_tu$ extending continuously to $I \times [0, \infty)$. Suppose that for every closed interval $[a, b] \subseteq I$, $a < b$, there is $v : (0, \infty) \to \mathbb{R}$, integrable on boxes, $0 \le v$, $\int_0^\infty v(t)e^{-\sigma t}\,dt < \infty$, with $|\partial_t\partial_tu(x, t)| \le v(t)$ and $|h(x, t)| \le v(t)$ for $a \le x \le b$, $t > 0$. Then for all $s > \sigma$ and $x \in I$ the function $u(x, \cdot)$ has a transform at $s$, $U(\cdot, s)$ is twice continuously differentiable on $I$, and $c^2U''(x, s) = s^2U(x, s) - s\,u(x, 0) - \partial_tu(x, 0) - \mathscr{L}(h(x, \cdot))(s)$.
2. (**Solutions of the transformed equation**) Let $s > 0$. On an open interval the solutions of $c^2U'' = s^2U$ are exactly $Ae^{-sx/c} + Be^{sx/c}$ with $A, B \in \mathbb{R}$. On $(0, \infty)$ the bounded ones are exactly those with $B = 0$.
3. (**Rules for inversion**) Let $p : [0, \infty) \to \mathbb{R}$ be continuous with $p(0) = 0$ and have a transform $P = \mathscr{L}p$ at $\sigma \ge 0$, and let $a > 0$.
   - (i) (Delay) The function with value $\tilde{p}(t - a)$ at $t$ has transform $e^{-as}P(s)$ for $s \ge \sigma$.
   - (ii) (Repeated reflections) If $\rho$ is real, $\sigma' \ge \sigma$ and $|\rho|e^{-a\sigma'} < 1$, the function with value $\sum_{k=0}^{\infty} \rho^k\,\tilde{p}(t - ka)$ at $t > 0$ is continuous, has a transform at $\sigma'$, and its transform is $\frac{P(s)}{1 - \rho e^{-as}}$ for $s \ge \sigma'$. For each $t$ only finitely many terms are not $0$.
   - (iii) (Rational factors) For real $b$ the transform of $e^{-bt}$ is $\frac{1}{s + b}$ for $s > -b$, and for $b > 0$ the transform of $\frac{1 - e^{-bt}}{b}$ is $\frac{1}{s(s + b)}$ for $s > 0$.
:::

## 직관

라플라스 변환은 시각에 대한 미분을 $s$를 곱하는 것으로 바꿉니다. 시각에 대한 미분이 없어지면 남는 것은 공간의 상미분방정식이고, 그 답은 지수함수입니다. 경계조건에 아무리 복잡한 시각의 미분이 들어 있어도 $s$의 식이 될 뿐이므로 상수 $A$를 나눗셈으로 구합니다.

답에 나오는 글자들은 저마다 뜻이 있습니다. $e^{-sx/c}$는 "$x/c$만큼 늦게"라는 말입니다. 파동이 거리 $x$를 가는 데 걸리는 시간입니다. 분모에 $1 - \rho e^{-as}$가 있으면 시간 $a$마다 한 번씩 $\rho$배가 되어 돌아오는 메아리입니다. 분모의 $s + b$는 지수로 식어 가는 기억입니다. 식을 되돌리기 전에도 이 글자들만 보면 파동이 어떻게 움직일지 짐작할 수 있습니다.

열방정식에서는 지수에 $\sqrt{s}$가 나와서 되돌리려면 가우스 함수의 표가 필요했습니다. 파동방정식에서는 지수에 $s$ 자체가 나오므로 늦추기 하나로 끝납니다. 열에는 정해진 속력이 없고 파동에는 있다는 차이가 여기에 드러납니다.

## 왜 올바른가

**(1) 방정식의 변환.** $x \in I$를 고정하면 $u(x, \cdot)$는 $[0, \infty)$에서 미분가능하고 도함수 $\partial_tu(x, \cdot)$는 $[0, \infty)$에서 연속, $(0, \infty)$에서 연속미분가능하며 $\partial_t\partial_tu(x, \cdot)$는 $\sigma$에서 변환됩니다. 도함수와 합성곱의 라플라스 변환의 (2)에 의해 $s > \sigma$에서 $u(x, \cdot)$가 변환되고
$$
\begin{aligned}
&\mathscr{L}(\partial_t\partial_tu(x, \cdot))(s) = s^2U(x, s) \\
&\quad - s\,u(x, 0) - \partial_tu(x, 0) \qquad (\ast)
\end{aligned}
$$
입니다. 남은 것은 $\partial_x\partial_xu$의 변환이 $U''$이라는 것입니다. $[a, b] \subseteq I$를 잡고, $a \le x, y \le b$에서
$$
\begin{aligned}
k(x, y) &= \frac{1}{b - a}(\min(x, y) - a) \\
&\quad \cdot (b - \max(x, y))
\end{aligned}
$$
로 둡니다. $\psi$가 $[a, b]$에서 두 번 연속미분가능하면
$$
\begin{aligned}
&\psi(x) \\
&= \frac{(b - x)\psi(a) + (x - a)\psi(b)}{b - a} \\
&\quad - \int_a^b k(x, y)\,\psi''(y)\,dy
\end{aligned} \quad (\ast\ast)
$$
입니다. $[a, x]$와 $[x, b]$에서 부분적분을 두 번 하면 나옵니다. $\psi = u(\cdot, t)$에 쓰고 $e^{-st}$를 곱해 $t$에 대해 적분합니다. $c^2|\partial_x\partial_xu| = |\partial_t\partial_tu - h| \le 2v$이므로 $|k\,\partial_x\partial_xu\,e^{-st}|$는 $y$와 무관한 적분가능한 함수에 눌리고, [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 (3)으로 적분의 순서를 바꿀 수 있습니다. $W(y) = \mathscr{L}(\partial_x\partial_xu(y, \cdot))(s)$로 두면 $U(x, s)$는 $x$의 일차함수에서 $\int_a^b k(x, y)W(y)\,dy$를 뺀 것입니다. $W$는 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 연속입니다. 이 적분을 $y = x$에서 둘로 나누고 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]로 두 번 미분하면 $-W(x)$이므로 $U'' = W$입니다. $c^2W = \mathscr{L}(\partial_t\partial_tu) - \mathscr{L}h$에 $(\ast)$를 넣으면 됩니다.

**(2).** 열방정식을 풀 때의 [[laplace-transform-method|라플라스 변환법]]의 (3)의 (i), (ii)에서 $\kappa$를 $c^2$, $s$를 $s^2$으로, 상수항을 $0$으로 바꾼 것입니다.

**(3) 되돌리는 규칙.** (i)은 라플라스 변환의 (3)의 (iii)입니다. $p$는 $[0, \infty)$에서 연속이므로 $0$ 가까이에서 유계입니다. (ii) $p(0) = 0$이므로 각 항은 연속이고, $t \le T$이면 $ka > T$인 항은 $0$입니다. 그래서 콤팩트 구간마다 합은 유한 합입니다. 또
$$
\begin{aligned}
&\sum_{k=0}^{\infty} |\rho|^k\int_0^\infty |\tilde{p}(t - ka)|e^{-\sigma't}\,dt \\
&\ = \sum_{k=0}^{\infty} \bigl(|\rho|e^{-a\sigma'}\bigr)^k\int_0^\infty |p(t)|e^{-\sigma't}\,dt
\end{aligned}
$$
가 유한하므로 라플라스 변환의 (5)에 의해 항별로 변환할 수 있고, 등비급수를 더하면 됩니다. (iii)의 첫 식은 [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (1)이고, 둘째 식은 $\frac{1}{b}\bigl(\frac{1}{s} - \frac{1}{s + b}\bigr) = \frac{1}{s(s + b)}$에서 나옵니다.

**4단계가 필요한 까닭.** (1)은 해가 이미 있고 도함수가 눌린다고 가정합니다. 찾으려는 해에 대해서는 미리 알 수 없는 일입니다. 그래서 1–3단계가 증명하는 것은 "그런 해가 있다면 이것이다"까지이고, 해라는 것은 얻은 식을 직접 미분해 보아야 압니다.

## 예시와 반례

:::example[로뱅 끝을 끝까지 풀기]
$x \ge 0$, $f = g = 0$, $h = 0$이고 $\partial_xu(0, t) = \beta\,u(0, t) - q(t)$라 합시다. $\beta$는 실수이고 $q$는 어떤 $\sigma \ge 0$에서 변환되며 $Q = \mathscr{L}q$입니다.

- 1단계. $c^2U'' = s^2U$이고 $U'(0, s) = \beta\,U(0, s) - Q(s)$입니다.
- 2단계. 유계인 해는 $U = A(s)e^{-sx/c}$입니다. 경계조건에 넣으면 $-\frac{s}{c}A = \beta A - Q$이므로
  $$
  A(s) = \frac{c\,Q(s)}{s + \beta c}
  $$
  입니다.
- 3단계. $s > -\beta c$에서 $\frac{1}{s + \beta c}$는 $e^{-\beta ct}$의 변환이고 곱은 합성곱이므로, $A$는 $\Psi(t) = c\int_0^t e^{-\beta c(t - s)}q(s)\,ds$의 변환입니다. $e^{-sx/c}$는 $x/c$만큼 늦추라는 뜻이므로 $u(x, t) = \tilde{\Psi}(t - x/c)$입니다.
- 4단계. [[boundary-data-on-a-half-line|반직선의 경계에서 보낸 신호]]의 (4)가 이 확인입니다. $q$가 연속미분가능하고 $q(0) = q'(0) = 0$이면 두 번 연속미분가능한 해이고, 그렇지 않으면 아닙니다. 변환은 이 조건을 알려 주지 않았습니다.
:::

:::example[추를 단 끝]
경계조건이 $m_0\,\partial_t\partial_tu(0, t) = \mathcal{T}\,\partial_xu(0, t) + q(t)$이면 2단계에서
$$
m_0s^2A = -\frac{\mathcal{T}s}{c}A + Q
$$
이므로, $\lambda = \frac{\mathcal{T}}{cm_0}$으로 두어 $A = \frac{Q}{m_0\,s(s + \lambda)}$입니다. (3)의 (iii)에 의해 $\frac{1}{m_0s(s + \lambda)}$는 $\frac{1 - e^{-\lambda t}}{m_0\lambda}$의 변환이고 $m_0\lambda = \frac{\mathcal{T}}{c}$이므로
$$
\Psi(t) = \frac{c}{\mathcal{T}}\int_0^t \bigl(1 - e^{-\lambda(t - s)}\bigr)q(s)\,ds
$$
입니다. 시각의 이계도함수가 든 경계조건도 나눗셈 한 번으로 풀렸습니다.
:::

:::example[마주 본 두 끝]
$0 \le x \le \ell$, $u(0, t) = p(t)$, $u(\ell, t) = 0$이고 초깃값이 $0$이면 2단계의 답은 [[hyperbolic-cosine-and-sine|쌍곡사인]]으로
$$
\begin{aligned}
&U(x, s) = P(s)\,\frac{\sinh\bigl(s(\ell - x)/c\bigr)}{\sinh(s\ell/c)} \\
&\ = P(s)\,\frac{e^{-sx/c} - e^{-s(2\ell - x)/c}}{1 - e^{-2\ell s/c}}
\end{aligned}
$$
입니다. 분자는 늦추기 둘이고, 분모는 (3)의 (ii)에서 $\rho = 1$, $a = 2\ell/c$인 것입니다. 왕복에 걸리는 시간마다 같은 신호가 한 번씩 더 지나갑니다. $p(0) = 0$이고 $p$가 변환되면 되돌린 식은
$$
\begin{aligned}
&\sum_{k=0}^{\infty} \Bigl(\tilde{p}\Bigl(t - \frac{2k\ell + x}{c}\Bigr) \\
&\qquad - \tilde{p}\Bigl(t - \frac{2(k + 1)\ell - x}{c}\Bigr)\Bigr)
\end{aligned}
$$
입니다.
:::

:::counterexample[확인을 건너뛰면 해가 아닌 것을 답으로 적는다]
반직선에서 $f = g = 0$이고 $u(0, t) = 1$이라 합시다. 변환하면 $P(s) = \frac{1}{s}$, $U = \frac{1}{s}e^{-sx/c}$이고, 되돌리면 $x < ct$에서 $1$, $x > ct$에서 $0$인 함수입니다. 계산은 매끄럽게 끝나지만 이 함수는 $x = ct$에서 끊어져 있어 파동방정식의 해가 아닙니다. 구석에서 끝의 값 $1$과 처음 값 $0$이 어긋났기 때문이고, 4단계에서만 드러납니다.
:::

## 확인 질문

:::check[로뱅 끝의 예에서 $\beta < 0$이면 3단계의 $s$는 어떤 범위여야 합니까?]
$e^{-\beta ct} = e^{|\beta|ct}$가 커지므로 $s > |\beta|c$여야 변환됩니다. 분모 $s + \beta c$가 $0$이 되는 점 $s = |\beta|c$의 오른쪽입니다. 변환의 분모가 양수인 $s$에서 $0$이 되면 끝의 움직임이 지수로 커질 수 있다는 신호입니다.
:::

:::check[2단계에서 $e^{sx/c}$를 버린 것은 파동의 말로 무엇을 버린 것입니까?]
멀리서 끝으로 들어오는 파동입니다. 처음에 가만히 있었고 먼 곳에 원천이 없으므로 그런 파동은 없습니다. 유한한 구간에서는 맞은편 끝에서 반사된 파동이 있으므로 두 지수가 모두 필요합니다.
:::
