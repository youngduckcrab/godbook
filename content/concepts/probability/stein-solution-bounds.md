---
title: 스타인 해의 어림
title_en: Bounds for the Stein Solution
aliases: ["0 < f_x(w) ≤ √(2π)/4", "|g_x(w)| ≤ 1", 스타인 해의 유계, bounds on the solution of the Stein equation]
kind: theorem
field: probability
msc: ["60F05", "26D15"]
level: undergrad
summary: "반직선의 스타인 해 f_x 는 모든 x, w 에서 0 < f_x(w) ≤ √(2π)/4 이고 등호는 x = w = 0 일 때뿐이다. 도함수를 적은 함수 g_x 는 w ≤ x 에서 0 과 1 사이, w > x 에서 −1 과 0 사이에 있다. 두 어림은 x 에 따라 달라지지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, derivative-rules, derivative-and-monotonicity, differentiable-implies-continuous, mean-value-theorem, limit-at-infinity, limit-laws-at-infinity, standard-normal-density, standard-normal-cumulative-function, gaussian-tail-bounds, stein-solution-for-half-line]
proof: full
sources:
  - ref: ross-fundamentals-stein-method
    loc: "2 Normal Approximation, Lemma 2.2 의 증명 p.7, Lemma 2.5 의 1 p.9; 3.6 Normal approximation in the Kolmogorov metric, Lemma 3.25 p.33"
    checked: original
    note: "출처는 닫힌 꼴과 꼬리의 어림 1 − Φ(w) ⩽ min{1/2, 1/(w√(2π))}e^{−w²/2} (w > 0) 에서 ‖f_x‖ ⩽ √(π/2) 를 얻는다(p.7). Lemma 2.5 의 1 은 유계인 h 의 해 f_h 에서 ‖f_h‖ ⩽ √(π/2)‖h − Φ(h)‖, ‖f_h′‖ ⩽ 2‖h − Φ(h)‖ 라고 진술하고 증명은 다른 문헌을 가리킨다. Lemma 3.25 는 ‖f_x‖ ⩽ √(π/2), ‖f_x′‖ ⩽ 2 와 함께 상수 √(2π)/4 가 든 부등식 |(w + u)f_x(w + u) − (w + v)f_x(w + v)| ⩽ (|w| + √(2π)/4)(|u| + |v|) 를 증명 없이 진술한다. √(π/2) 는 √(2π)/2 이므로 이 항목의 (1)의 상수 √(2π)/4 의 두 배이고, 이 항목의 (2)의 상수 1 은 출처의 2 의 절반이다. (1)의 상수와 등호 조건, (2)는 이 사이트가 증명을 썼다."
  - ref: vershynin-berry-esseen
    loc: "9 Properties of the solution of Stein’s ODE, Lemma 9.1 p.13"
    checked: original
    note: "출처는 값이 0 과 1 사이인 연속함수에 대한 스타인 방정식의 해 f 에서 |f(x)| ≤ 2, |xf(x)| ≤ 1, |f′(x)| ≤ 2 를 증명한다. 이 항목의 (2)는 반직선의 해에서 도함수의 자리에 있는 g_x 의 상수가 1 이라는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표준정규 밀도함수 $\varphi$와 표준정규 누적함수 $\Phi$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, 함수 $f_x$와 $g_x$는 [[stein-solution-for-half-line|반직선의 스타인 해]]의 것이다. 모든 실수 $x$, $w$에서 다음이 성립한다.

1. (해의 크기)
   $$
   0 < f_x(w) \le \frac{\sqrt{2\pi}}{4}
   $$
   이다. 오른쪽의 등호는 정확히 $x = 0$이고 $w = 0$일 때 성립한다.
2. (도함수의 크기) $w \le x$이면 $0 \le g_x(w) \le 1$이고, $w > x$이면 $-1 \le g_x(w) \le 0$이다. 특히 $w = x$를 포함한 모든 $w$에서 $|g_x(w)| \le 1$이다.
:::

:::english
The standard normal density function $\varphi$ and the standard normal cumulative distribution function $\Phi$ are those of the entries on them, and the functions $f_x$ and $g_x$ are those of the entry on the Stein solution for a half-line. For all real numbers $x$ and $w$ the following hold.

1. (Size of the solution)
   $$
   0 < f_x(w) \le \frac{\sqrt{2\pi}}{4}.
   $$
   Equality on the right holds exactly when $x = 0$ and $w = 0$.
2. (Size of the derivative) If $w \le x$ then $0 \le g_x(w) \le 1$, and if $w > x$ then $-1 \le g_x(w) \le 0$. In particular $|g_x(w)| \le 1$ for all $w$, including $w = x$.
:::

## 직관

$w$를 고정하고 $x$를 움직이면 $f_x(w)$는 $x = w$에서 가장 큽니다. $w \le x$이면 $1 - \Phi(x)$가 $1 - \Phi(w)$를 넘지 않고, $w \ge x$이면 $\Phi(x)$가 $\Phi(w)$를 넘지 않기 때문입니다. 그래서 $x$는 어림에서 사라지고, 변수 하나짜리 함수 $\Phi(w)(1 - \Phi(w))/\varphi(w)$의 최댓값만 구하면 됩니다. 분자와 분모가 모두 $w = 0$에서 가장 크므로 어느 쪽이 이기는지는 바로 보이지 않습니다. 증명은 분모의 상수배에서 분자를 뺀 함수가 $w = 0$에서 $0$, 끝에서 다시 $0$이고, 그 사이에서 올라갔다가 내려오기만 한다는 것을 보여 음수가 될 수 없음을 확인합니다.

(2)는 $f_x$의 그래프의 기울기가 $1$을 넘지 않는다는 것입니다. $w \le x$이면 $f_x$는 올라가고 $w > x$이면 내려갑니다. 두 어림의 상수에 $x$가 들어 있지 않다는 점이 중요합니다. 스타인 해로 $P(W \le x)$와 $\Phi(x)$의 차를 어림하면, 상수에 $x$가 없으므로 모든 $x$에서 한꺼번에 통하는 어림을 얻을 수 있습니다.

## 증명

:::idea
(1)은 $x$를 없앤 다음 $r(w) = (\sqrt{2\pi}/4)\varphi(w) - \Phi(w)(1 - \Phi(w))$가 $0$ 이상임을 보인다. $w > 0$에서 $r'(w)$의 부호는 순감소하는 도함수를 갖는 함수 $b(w)$의 부호이고, $b$는 한번 $0$ 이하가 되면 그 뒤로 음수이다. 그래서 $w$ 앞에서 $r$가 $r(0) = 0$부터 올라왔거나, $w$ 뒤에서 $r$가 $0$까지 내려간다. (2)는 $w \le x$인 경우만 가우스 꼬리의 어림으로 보이고, 나머지는 대칭으로 얻는다.
:::

:::hint
(1)에서 $r'(w) = \varphi(w)\,b(w)$인 $b$를 구하고 $b(0)$과 $b'$을 계산해 보세요. $b$의 부호가 언제 바뀌는지는 몰라도 됩니다.
:::

:::hint
(2)의 $0 < w \le x$에서는 $1 - \Phi(x)$를 $1 - \Phi(w)$로 키운 다음 $w(1 - \Phi(w)) \le \varphi(w)$를 쓰면 $\Phi(w)$가 지워집니다.
:::

:::proof
"밀도 (3)"처럼 쓴 것은 [[standard-normal-density|표준정규 밀도함수]]의 번호, "누적 (3)"은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 번호이고, "꼬리 (2)"는 [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)이며, "해 (3)"은 [[stein-solution-for-half-line|반직선의 스타인 해]]의 (3)이다. $c = \sqrt{2\pi}/4$로 두자. 밀도 (5)에 의해 $\varphi(0) = 1/\sqrt{2\pi}$이므로 $c\,\varphi(0) = 1/4$이다.

**1의 증명. 양수.** 누적 (5)에 의해 $0 < \Phi(x) < 1$, $0 < \Phi(w) < 1$이고 밀도 (1)에 의해 $0 < \varphi(w)$이므로, 정의의 두 식은 모두 양수이다.

**$x$를 없애기.** 누적 (4)에 의해 $\Phi$는 순증가이다. $w \le x$이면 $1 - \Phi(x) \le 1 - \Phi(w)$이고, $w \ge x$이면 $\Phi(x) \le \Phi(w)$이다. 어느 경우이든
$$
f_x(w) \le \frac{\Phi(w)\,(1 - \Phi(w))}{\varphi(w)}
$$
이고, $w \ne x$이면 부등호가 순부등호이다. 그러므로 실수 $w$마다
$$
r(w) = c\,\varphi(w) - \Phi(w)\,(1 - \Phi(w))
$$
로 정한 함수가 $w = 0$에서 $0$이고 $w \ne 0$에서 양수임을 보이면 충분하다. 실제로 그러면 $f_x(w) \le c$이고, 등호가 성립하려면 $w = x$이고 $w = 0$이어야 하며, 거꾸로 $f_0(0) = (1/4)/\varphi(0) = c$이다.

**$r$의 성질.** 누적 (3)에 의해 $\Phi(0) = 1/2$이므로 $r(0) = 1/4 - 1/4 = 0$이다. $\varphi(-w) = \varphi(w)$이고 $\Phi(-w) = 1 - \Phi(w)$이므로 $r(-w) = r(w)$이다. 따라서 $w > 0$에서 $r(w) > 0$임을 보이면 된다. 밀도 (6)의 (ii)와 누적 (5)에 의해 $\varphi(w)$와 $1 - \Phi(w)$는 $\infty$에서 $0$으로, $\Phi(w)$는 $1$로 수렴하므로, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)의 (i)에 의해 $r$는 $\infty$에서 $c \cdot 0 - 1 \cdot 0 = 0$으로 수렴한다. 밀도 (3), 누적 (4)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $r$는 미분가능하고
$$
\begin{aligned}
r'(w) &= -c\,w\,\varphi(w) \\
&\qquad - \varphi(w)\,(1 - \Phi(w)) \\
&\qquad + \Phi(w)\,\varphi(w) \\
&= \varphi(w)\,b(w), \\
b(w) &= 2\Phi(w) - 1 - c\,w
\end{aligned}
$$
이다. $b$도 미분가능하고 $b(0) = 0$, $b'(w) = 2\varphi(w) - c$이다. 밀도 (5)에 의해 $0 \le y < z$이면 $\varphi(z) < \varphi(y)$이므로 $b'(z) < b'(y)$이다.

**$b$의 부호.** 다음을 보이자: $w_0 > 0$이고 $b(w_0) \le 0$이면, $w > w_0$인 모든 $w$에서 $b(w) < 0$이다. [[mean-value-theorem|평균값 정리]]를 $[0, w_0]$ 위의 $b$에 쓰면 $b(w_0) - b(0) = b'(y)\,w_0$인 $y \in (0, w_0)$이 있다. 왼쪽은 $0$ 이하이고 $w_0 > 0$이므로 $b'(y) \le 0$이다. $z \ge w_0$이면 $y < z$이므로 $b'(z) < b'(y) \le 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $b$는 구간 $\{z : z \ge w_0\}$에서 순감소이고, $w > w_0$이면 $b(w) < b(w_0) \le 0$이다.

**$w_0 > 0$이면 $r(w_0) > 0$.** 두 경우로 나눈다.

$b(w_0) \le 0$이라 하자. 방금 보인 것에 의해 $w > w_0$이면 $b(w) < 0$이고 $r'(w) = \varphi(w)b(w) < 0$이다. $w_1 = w_0 + 1$로 두자. 미분가능한 함수는 연속이므로([[differentiable-implies-continuous|미분가능하면 연속이다]]) 평균값 정리를 쓸 수 있고, $r(w_1) - r(w_0)$은 $(w_0, w_1)$의 어떤 원소에서의 $r'$의 값과 같으므로 음수이다. 또 $r$는 $\{w : w \ge w_1\}$에서 순감소이므로 $w \ge w_1$이면 $r(w) \le r(w_1)$이다. $r$는 $\infty$에서 $0$으로 수렴하므로 무한대에서의 극한의 성질의 (3)의 (ii)에 의해 $0 \le r(w_1)$이다. 따라서 $0 \le r(w_1) < r(w_0)$이다.

$b(w_0) > 0$이라 하자. $0 < w < w_0$이고 $b(w) \le 0$인 $w$가 있으면 방금 보인 것에 의해 $b(w_0) < 0$이 되어 어긋난다. 그러므로 $(0, w_0)$의 모든 $w$에서 $b(w) > 0$이고 $r'(w) > 0$이다. 평균값 정리에 의해 $r(w_0) - r(0) = r'(y)\,w_0 > 0$인 $y \in (0, w_0)$이 있고, $r(0) = 0$이므로 $r(w_0) > 0$이다.

이로써 (1)이 증명되었다.

**2의 증명. $w \le x$인 경우.** 정의에 $f_x(w)$의 첫째 식을 넣으면
$$
g_x(w) = (1 - \Phi(x))\Bigl(1 + \frac{w\,\Phi(w)}{\varphi(w)}\Bigr)
$$
이다.

$w \le 0$이라 하자. $w = 0$이면 괄호 안은 $1$이다. $w < 0$이면 $v = -w > 0$이고, 꼬리 (2)에 의해 $0 < \Phi(w) = \Phi(-v) \le \varphi(v)/v = \varphi(w)/(-w)$이므로 $-1 \le w\Phi(w)/\varphi(w) < 0$이다. 어느 경우이든 괄호 안은 $0$ 이상 $1$ 이하이고 $0 < 1 - \Phi(x) < 1$이므로 $0 \le g_x(w) \le 1$이다.

$0 < w \le x$라 하자. 괄호 안은 $1$보다 크고 $0 < 1 - \Phi(x) \le 1 - \Phi(w)$이므로 $0 < g_x(w)$이고
$$
\begin{aligned}
g_x(w) &\le (1 - \Phi(w))\Bigl(1 + \frac{w\,\Phi(w)}{\varphi(w)}\Bigr) \\
&= 1 - \Phi(w) \\
&\qquad + \Phi(w)\,\frac{w\,(1 - \Phi(w))}{\varphi(w)}
\end{aligned}
$$
이다. 꼬리 (2)에 의해 $w(1 - \Phi(w)) \le \varphi(w)$이므로 마지막 식은 $1 - \Phi(w) + \Phi(w) = 1$ 이하이다.

**$w > x$인 경우.** 해 (3)에 의해 $g_x(w) = -g_{-x}(-w)$이고 $-w < -x$이다. 앞의 경우를 $-x$와 $-w$에 쓰면 $0 \le g_{-x}(-w) \le 1$이므로 $-1 \le g_x(w) \le 0$이다.
:::

## 예시와 반례

:::example[x = 1 에서의 값]
소수 넷째 자리까지 계산하면 약 다음과 같습니다. 상수 $\sqrt{2\pi}/4$는 약 $0.6267$입니다.

| $w$ | $f_1(w)$ | $g_1(w)$ |
|---|---|---|
| $-1$ | $0.1040$ | $0.0546$ |
| $0$ | $0.1988$ | $0.1587$ |
| $1$ | $0.5517$ | $0.7103$ |
| $2$ | $0.3545$ | $-0.1323$ |
| $3$ | $0.2563$ | $-0.0725$ |

$f_1$은 $w = 1$까지 올라갔다가 내려오고, $w = 1$에서의 값도 $\sqrt{2\pi}/4$보다 작습니다. $g_1$은 $w = 1$에서 $0.7103$이지만 $w$가 $1$보다 조금 크면 $0.7103 - 1$, 곧 약 $-0.2897$에 가깝습니다.
:::

:::counterexample[(2)의 1 을 9/10 으로 바꾼 것은 x = 3 에서 거짓이다]
$w = x > 0$이면 증명의 계산에서 $g_x(x) = 1 - \Phi(x) + \Phi(x) \cdot x(1 - \Phi(x))/\varphi(x)$입니다. $x = 3$이면 이 값은 약 $0.9139$여서 $9/10$보다 큽니다. $1$보다 작은 어떤 상수로도 바꿀 수 없습니다. [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (3)에 의해 $x(1 - \Phi(x))/\varphi(x)$는 $\infty$에서 $1$로 수렴하고 $\Phi(x)$도 그러하므로, $x$에서의 값이 $g_x(x)$인 함수가 $\infty$에서 $1$로 수렴하기 때문입니다. $x = 5$이면 $g_5(5)$는 약 $0.9640$입니다.
:::

## 확인 질문

:::check[x 가 아주 클 때 f_x(x) 와 g_x(x) 는 각각 어떻게 되는가?]
$xf_x(x) = \Phi(x) \cdot x(1 - \Phi(x))/\varphi(x)$는 $1$ 이하이므로 $x > 0$이면 $f_x(x) \le 1/x$이고, $f_x(x)$는 $0$으로 갑니다. 그런데 $g_x(x) = xf_x(x) + 1 - \Phi(x)$는 $1$로 수렴합니다. $x = 10$이면 $f_{10}(10)$은 약 $0.0990$, $g_{10}(10)$은 약 $0.9903$입니다. 큰 $x$에서 해는 작지만 기울기는 작지 않습니다.
:::

:::check[f_x 의 최댓값은 어느 w 에서 나오는가?]
$w = x$입니다. (2)에 의해 $w < x$에서 $f_x'(w) = g_x(w) \ge 0$이고 $w > x$에서 $f_x'(w) \le 0$이므로, 연속함수 $f_x$는 $x$까지 줄어들지 않고 $x$부터 늘어나지 않습니다. 그 최댓값 $f_x(x) = \Phi(x)(1 - \Phi(x))/\varphi(x)$는 $x = 0$일 때만 $\sqrt{2\pi}/4$입니다.
:::
