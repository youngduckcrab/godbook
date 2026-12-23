---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, Problem 6.18 (p.202) — 문제 '이차식 $ax_1^2 + bx_2^2$의 두 계수'와 같은 종류(이차식이 평면 방정식의 랴푸노프 함수인지 확인하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.6절 Stability via Liapunov's method, Problem 6.19 (p.203) — 문제 '아래로 유계가 아닌 함수의 그래디언트계'와 같은 종류(그래디언트계의 고정점의 안정성을 함수를 해를 따라 미분해 묻기)"
added: 2026-12-23
---

:::exercise[이차식 $ax_1^2 + bx_2^2$의 두 계수]
$x \in \mathbb{R}^2$에서 $f(x) = (-x_1^3 + 3x_2,\ -2x_1 - x_2)$라 하자. $0$은 $x' = f(x)$의 평형점이다.

1. $V(x) = ax_1^2 + bx_2^2$이 $\mathbb{R}^2$에서 $0$의 강한 랴푸노프 함수가 되는 양수 $a$, $b$를 하나 구하여라.
2. 모든 $x \in \mathbb{R}^2$에서 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴함을 보여라.
3. $a = b = 1$이면 $V$는 $0$을 품는 어떤 열린집합 $O$에서도 $0$의 랴푸노프 함수가 아님을 보여라.
:::

:::solution
$f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)와 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정이 성립한다. $\operatorname{grad} V(x) = (2ax_1, 2bx_2)$이므로 [[derivative-along-solutions|해를 따른 도함수]]는
$$
\begin{aligned}
V_f(x) &= 2ax_1(-x_1^3 + 3x_2) \\
&\quad + 2bx_2(-2x_1 - x_2) \\
&= -2ax_1^4 + (6a - 4b)x_1x_2 \\
&\quad - 2bx_2^2
\end{aligned}
$$
이다.

**1.** $6a = 4b$이면 가운데 항이 없어진다. $a = 2$, $b = 3$으로 두면 $V_f(x) = -4x_1^4 - 6x_2^2$이고, $x \ne 0$이면 이 값은 음수이다. $V(0) = 0$이고 $x \ne 0$이면 $0 < V(x)$이므로 $V(x) = 2x_1^2 + 3x_2^2$은 $0$의 강한 [[lyapunov-stability-theorem|랴푸노프 함수]]이다.

**2.** $2\lVert x \rVert^2 \le V(x)$이므로 모든 실수 $c$에서 $\{y \in \mathbb{R}^2 : V(y) \le c\}$는 유계이다. $V$는 강한 랴푸노프 함수이므로 [[lasalle-invariance-principle|라살의 불변 원리]]의 (5)에 의해 모든 해가 $0$으로 수렴한다.

**3.** $a = b = 1$이면 $V_f(x) = -2x_1^4 + 2x_1x_2 - 2x_2^2$이다. $0 < s$이고 $x = (2s, s)$이면
$$
\begin{aligned}
V_f(x) &= -32s^4 + 4s^2 - 2s^2 \\
&= 2s^2(1 - 16s^2)
\end{aligned}
$$
이고, $s < 1/4$이면 이 값은 양수이다. $0$을 품는 열린집합은 충분히 작은 $s$에 대한 $(2s, s)$를 품으므로, 랴푸노프 함수의 조건 (c)가 성립하지 않는다. $0$이 점근 안정이라는 것은 1에서 이미 얻었다. 고른 함수가 랴푸노프 함수가 아니라는 것만으로는 안정성에 관해 아무것도 말할 수 없다.
:::

:::exercise[$\langle x, f(x) \rangle \le -\kappa\lVert x \rVert^2$인 방정식]
$f : \mathbb{R}^n \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고, 양수 $\kappa$가 있어 모든 $x \in \mathbb{R}^n$에서 $\langle x, f(x) \rangle \le -\kappa\lVert x \rVert^2$이라 하자.

1. $0$이 평형점임을 보여라.
2. 모든 $x \in \mathbb{R}^n$에서, $0 \le t$인 모든 실수 $t$가 $I_x$에 들고 그 모든 $t$에서 $\lVert \varphi_x(t) \rVert \le \exp(-\kappa t)\lVert x \rVert$임을 보여라.
3. $0$이 점근 안정임을 보여라.
:::

:::solution
**1.** $v = f(0)$이라 하자. $s$가 양수이면 가정을 $x = sv$에 써서 $s\langle v, f(sv) \rangle \le -\kappa s^2\lVert v \rVert^2$이고, $s$로 나누면 $\langle v, f(sv) \rangle \le -\kappa s\lVert v \rVert^2 \le 0$이다. $f$는 연속이므로 $s$를 $0$에 가깝게 잡으면 왼쪽 값은 $\langle v, f(0) \rangle = \lVert v \rVert^2$에 얼마든지 가깝다. 따라서 $\lVert v \rVert^2 \le 0$이고 $v = 0$이다.

**2.** $g(x) = \lVert x \rVert^2$이라 하면 $\operatorname{grad} g(x) = 2x$이므로 $g_f(x) = 2\langle x, f(x) \rangle \le -2\kappa g(x) \le 0$이다. $x \in \mathbb{R}^n$이면 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (4)의 (i)을 $A = \mathbb{R}^n$에 써서 $K = \{y : g(y) \le g(x)\}$가 앞쪽 불변임을 안다. $K$는 닫힌 유계집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 $0 \le t$인 모든 $t$가 $I_x$에 든다.

$0 \le t$에서 $w(t) = \exp(2\kappa t)\,g(\varphi_x(t))$라 하자. 해를 따른 도함수와 제일적분의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]에 의해
$$
\begin{aligned}
w'(t) &= \exp(2\kappa t) \\
&\quad \cdot \bigl(2\kappa g(\varphi_x(t)) + g_f(\varphi_x(t))\bigr) \\
&\le 0
\end{aligned}
$$
이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $w$는 단조감소이므로 $w(t) \le w(0) = \lVert x \rVert^2$이고, $\lVert \varphi_x(t) \rVert^2 \le \exp(-2\kappa t)\lVert x \rVert^2$이다. 양쪽의 제곱근을 잡는다([[square-root-exists|제곱근의 존재]]의 (2)).

**3.** 양수 $\varepsilon$에 대하여 $\delta = \varepsilon$으로 두면, $\lVert x \rVert < \delta$이고 $0 \le t$일 때 2에 의해 $\lVert \varphi_x(t) \rVert \le \lVert x \rVert < \varepsilon$이다. 따라서 $0$은 안정이다. $\exp(-\kappa t)$는 $\infty$에서 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) 모든 $x$에서 $\varphi_x(t)$는 $0$으로 수렴한다.
:::

:::exercise[모든 해가 한 점으로 수렴할 때의 제일적분]
$f : \mathbb{R}^n \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고 $p$가 $x' = f(x)$의 평형점이라 하자.

1. 모든 $x \in \mathbb{R}^n$에서 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $p$로 수렴하면, $\mathbb{R}^n$에서 $x' = f(x)$의 제일적분은 상수함수뿐임을 보여라.
2. $x \in \mathbb{R}^2$에서 $f(x) = (-x_1, -2x_2)$라 하고 $O = \{x \in \mathbb{R}^2 : 0 < x_1\}$이라 하자. $h(x) = x_2/x_1^2$이 $O$에서 제일적분임을 보여라.
3. 2의 $f$는 1의 가정을 $p = 0$으로 만족하는데도 $h$는 상수함수가 아니다. 1의 증명은 $h$에 대하여 어디에서 멈추는가?
:::

:::solution
**1.** $g : \mathbb{R}^n \to \mathbb{R}$가 제일적분이고 $x \in \mathbb{R}^n$이라 하자. [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (2)에 의해 $0 \le t$인 모든 $t$에서 $g(\varphi_x(t)) = g(x)$이다. $g$는 $p$에서 연속이므로, 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $\lVert y - p \rVert < \delta$이면 $|g(y) - g(p)| < \varepsilon$이다. $\varphi_x(t)$가 $p$로 수렴하므로 $\lVert \varphi_x(t) - p \rVert < \delta$인 $t \ge 0$이 있고, 이 $t$에서 $|g(x) - g(p)| = |g(\varphi_x(t)) - g(p)| < \varepsilon$이다. $\varepsilon$은 아무 양수나 되므로 $g(x) = g(p)$이다.

**2.** $O$에서 $x_1 \ne 0$이므로 $h$는 연속미분가능하고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)–(3)) $\partial_1 h(x) = -2x_2/x_1^3$, $\partial_2 h(x) = 1/x_1^2$이다. 따라서
$$
\begin{aligned}
h_f(x) &= -\frac{2x_2}{x_1^3}(-x_1) + \frac{1}{x_1^2}(-2x_2) \\
&= 0
\end{aligned}
$$
이다.

**3.** [[flow-examples|흐름의 예]]의 (4)에 의해 $\varphi_x(t) = (\exp(-t)x_1, \exp(-2t)x_2)$이고 이것은 $0$으로 수렴하므로 1의 가정이 성립한다. $h(1, 0) = 0$이고 $h(1, 1) = 1$이므로 $h$는 상수함수가 아니다. $x \in O$이면 $O$는 불변이고 모든 $t$에서 $h(\varphi_x(t)) = h(x)$라는 것까지는 1의 증명과 같다. 다음에 쓰는 것은 $p = 0$에서의 연속인데, $0 \notin O$이므로 $h$는 $0$에서 정의되지 않는다. $0$에서의 값을 어떻게 정해도 연속이 되지 않는다. $(1, 0)$에서 출발한 해와 $(1, 1)$에서 출발한 해가 모두 $0$으로 가는데 그 위에서 $h$의 값은 각각 $0$과 $1$이기 때문이다.
:::

:::exercise[$x_1$만 직접 줄어드는 방정식]
$x \in \mathbb{R}^2$에서 $f(x) = (x_2^3 - x_1,\ -2x_1)$이라 하자.

1. $V(x) = ax_1^2 + x_2^4$이 $\mathbb{R}^2$에서 $0$의 랴푸노프 함수가 되는 양수 $a$를 구하여라.
2. 1의 $V$는 $0$의 강한 랴푸노프 함수가 아님을 보여라.
3. 모든 $x \in \mathbb{R}^2$에서 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴함을 보여라.
:::

:::solution
$f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)와 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정이 성립한다. $f(0) = 0$이다.

**1.** $\operatorname{grad} V(x) = (2ax_1, 4x_2^3)$이므로
$$
\begin{aligned}
V_f(x) &= 2ax_1(x_2^3 - x_1) - 8x_1x_2^3 \\
&= -2ax_1^2 + (2a - 8)x_1x_2^3
\end{aligned}
$$
이다. $a = 4$이면 $V_f(x) = -8x_1^2 \le 0$이고, $V(0) = 0$이며 $x \ne 0$이면 $0 < V(x) = 4x_1^2 + x_2^4$이므로 $V$는 $0$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이다. $a \ne 4$이면 그렇지 않다. $x_1 = s$, $x_2 = 1$이면 $V_f(x) = s\bigl((2a - 8) - 2as\bigr)$이고, $2a - 8$과 부호가 같고 절댓값이 충분히 작은 $s$에서 이 값이 양수이기 때문이다. 따라서 구하는 $a$는 $4$뿐이다.

**2.** $V_f(0, 1) = 0$이고 $(0, 1) \ne 0$이다.

**3.** 라살의 불변 원리의 (5)를 쓴다. $V(y) \le c$이면 $0 \le c$이고 $4y_1^2 \le c$, $y_2^4 \le c$이므로 $\{y : V(y) \le c\}$는 모든 실수 $c$에서 유계이다($c < 0$이면 공집합이다). $Z' = \{y \in \mathbb{R}^2 : V_f(y) = 0\} = \{y : y_1 = 0\}$이다. $y \in Z'$이고 모든 $t \in I_y$에서 $\varphi_y(t) \in Z'$이라 하자. $\varphi_y$의 첫째 성분은 늘 $0$이므로 그 도함수도 $0$이고, 방정식의 첫째 식을 $t = 0$에서 쓰면 $0 = y_2^3 - 0$이다. 따라서 $y = 0$이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (3)에 의해 $Z'$에 포함된 불변집합은 $\emptyset$과 $\{0\}$뿐이고, 같은 항목의 (5)에 의해 모든 해가 $0$으로 수렴한다.
:::

:::exercise[아래로 유계가 아닌 함수의 그래디언트계]
$x \in \mathbb{R}^2$에서 $V(x) = x_1^2 + x_2^2 + x_1^2x_2$라 하고 $V$의 그래디언트계 $x' = f(x)$를 생각한다.

1. 평형점을 모두 구하고 거기에서의 $V$의 값을 구하여라.
2. $\lVert x \rVert < 4/3$인 모든 $x$에서 $\varphi_x(t)$가 $t$가 $\infty$로 갈 때 $0$으로 수렴함을 보여라.
3. $0$이 아닌 평형점은 점근 안정이 아님을 보여라.
4. $x = (3, -2)$에서 출발한 해에 대하여, $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$인 콤팩트 집합 $K \subseteq \mathbb{R}^2$과 $0 \le t_1$인 $t_1 \in I_x$는 없음을 보여라.
:::

:::solution
"그래디언트 (n)"은 [[gradient-system|그래디언트계]]의 번호이다.
$$
\begin{aligned}
f(x) &= -\operatorname{grad} V(x) \\
&= \bigl(-2x_1(1 + x_2),\ -2x_2 - x_1^2\bigr)
\end{aligned}
$$
이다.

**1.** $f(x) = 0$이면 $x_1 = 0$이거나 $x_2 = -1$이다. 앞의 경우 $x_2 = 0$이고, 뒤의 경우 $x_1^2 = 2$이다. 거꾸로 $0$, $(\sqrt{2}, -1)$, $(-\sqrt{2}, -1)$에서 $f$의 값은 $0$이다. $V(0) = 0$이고 나머지 두 점에서는 $V = 2 + 1 - 2 = 1$이다.

**2.** $O = \{x \in \mathbb{R}^2 : \lVert x \rVert < 4/3\}$이고 $g(x) = \lVert x \rVert^2$이라 하자. $\operatorname{grad} g(x) = 2x$이므로
$$
\begin{aligned}
g_f(x) &= -4x_1^2(1 + x_2) \\
&\quad - 4x_2^2 - 2x_1^2x_2 \\
&= -4\lVert x \rVert^2 - 6x_1^2x_2
\end{aligned}
$$
이다. $2|x_1x_2| \le x_1^2 + x_2^2$이므로 $6|x_1^2x_2| \le 3|x_1|\lVert x \rVert^2$이고, $x \in O$, $x \ne 0$이면 $|x_1| \le \lVert x \rVert < 4/3$이므로
$$
g_f(x) \le -(4 - 3|x_1|)\lVert x \rVert^2 < 0
$$
이다. 따라서 $g$는 $O$에서 $0$의 강한 [[lyapunov-stability-theorem|랴푸노프 함수]]이다. $\lVert x \rVert < 4/3$이면 $\lVert x \rVert < r < 4/3$인 $r$을 잡는다. $C(0, r) \subseteq O$이고, $\lVert y \rVert = r$인 점 위에서 $g$의 최솟값은 $m = r^2$이며 $g(x) < m$이다. 랴푸노프의 안정 정리의 (3)의 (iv)에 의해 $\varphi_x(t)$는 $0$으로 수렴한다.

**3.** $p = (\sqrt{2}, -1)$이라 하자. 모든 실수 $s$에서 $V(\sqrt{2} + s, -1) = (\sqrt{2} + s)^2 + 1 - (\sqrt{2} + s)^2 = 1 = V(p)$이므로 $V$는 $p$에서 엄격한 극소가 아니다. 그래디언트 (5)의 (ii)에 의해 $p$는 점근 안정이 아니다. $(-\sqrt{2}, -1)$도 같다.

**4.** $V(3, -2) = 9 + 4 - 18 = -5$이다. 그런 $K$와 $t_1$이 있다고 하자. 1에 의해 $K$에 든 평형점은 유한 개이므로 그래디언트 (4)에 의해 $\varphi_x(t)$는 어떤 평형점 $q$로 수렴한다. 그래디언트 (1)에 의해 $V_f \le 0$이므로 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (3)에 의해 $0 \le t$에서 $V(\varphi_x(t)) \le -5$이다. $V$는 연속이므로 $V(q) \le -5$인데, 1에 의해 평형점에서 $V$의 값은 $0$이나 $1$이므로 모순이다.
:::

:::exercise[한 직선이 모두 평형점인 방정식]
$x \in \mathbb{R}^2$에서 $f(x) = (x_1x_2,\ -x_1^2)$이라 하자.

1. $x' = f(x)$의 평형점은 정확히 실수 $c$에 대한 $(0, c)$임을 보이고, $\lVert x \rVert^2$이 제일적분임을 보여라.
2. 점근 안정인 평형점이 없음을 보여라.
3. $c \le 0$이면 $(0, c)$가 안정임을 보여라.
4. $0 < c$이고 $0 < s$라 하자. $(s, c)$에서 출발한 해는 $t$가 $\infty$로 갈 때 $(0, -\sqrt{s^2 + c^2})$으로 수렴함을 보이고, $(0, c)$가 불안정임을 보여라.
:::

:::solution
$f$의 성분은 좌표 함수의 다항식이므로 앞의 문제와 같은 까닭으로 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정이 성립한다.

**1.** $f(x) = 0$이면 $x_1^2 = 0$이므로 $x_1 = 0$이고, $x_1 = 0$이면 $f(x) = 0$이다. $g(x) = \lVert x \rVert^2$이면 $g_f(x) = 2x_1 \cdot x_1x_2 + 2x_2(-x_1^2) = 0$이다.

**2.** 중심이 $(0, c)$인 열린 공에서 $g$는 상수가 아니다. 반지름이 $\delta$이면 $(\delta/2, c)$에서의 값이 $c^2 + \delta^2/4$이기 때문이다. [[derivative-along-solutions|해를 따른 도함수와 제일적분]]의 (5)에 의해 $(0, c)$는 점근 안정이 아니다.

**3.** $V(x) = x_1^2 + (x_2 - c)^2$이라 하면 $V(0, c) = 0$이고 다른 점에서는 $V$의 값이 양수이다.
$$
\begin{aligned}
V_f(x) &= 2x_1^2x_2 - 2(x_2 - c)x_1^2 \\
&= 2cx_1^2 \le 0
\end{aligned}
$$
이므로 $V$는 $(0, c)$의 랴푸노프 함수이고, [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]의 (1)에 의해 $(0, c)$는 안정이다.

**4.** $x = (s, c)$, $r = \sqrt{s^2 + c^2}$, $K = \{y : \lVert y \rVert = r\}$이라 하자. 1과 해를 따른 도함수와 제일적분의 (4)의 (ii)에 의해 $K$는 불변이다. $K$는 닫힌 유계집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 $I_x = \mathbb{R}$이다. $\varphi_x = (u, v)$로 쓰자.

$x$는 평형점이 아니므로 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (4)의 (ii)에 의해 $\varphi_x$의 값은 평형점이 되지 않는다. 1에 의해 $u$는 $0$이 되지 않고, $u(0) = s > 0$이며 $u$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 늘 $0 < u$이다. 그러면 $v' = -u^2 < 0$이므로 $v$는 순감소이고 $-r \le v$이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $v$는 $\infty$에서 어떤 실수 $\ell$로 수렴하고 $-r \le \ell \le v(1) < c < r$이다. $u = \sqrt{r^2 - v^2}$이고 제곱근은 연속이므로 $u$는 $\sqrt{r^2 - \ell^2}$으로 수렴한다. 따라서 $\varphi_x(t)$는 $q = (\sqrt{r^2 - \ell^2}, \ell)$로 수렴하고, [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $q$는 평형점이다. 1에 의해 $\ell^2 = r^2$이고 $\ell < r$이므로 $\ell = -r$이다.

$(0, c)$가 안정이라 하고 $\varepsilon = c$에 대한 $\delta$를 잡자. $0 < s < \delta$이면 $\lVert (s, c) - (0, c) \rVert = s < \delta$이므로 $0 \le t$인 모든 $t$에서 $\lVert \varphi_x(t) - (0, c) \rVert < c$, 특히 $v(t) > 0$이어야 한다. 그런데 $v$는 음수인 $-r$로 수렴하므로 모순이다. 따라서 $(0, c)$는 불안정이다.
:::
