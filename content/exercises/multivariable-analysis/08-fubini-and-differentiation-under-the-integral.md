---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 연습문제 7.2.5, trench_real_analysis.tex:34090–34103 — 문제 '직사각형 위의 y/x 의 적분'과 같은 종류의 계산(직사각형 위의 적분을 반복 적분으로 구하기). 출처의 함수는 xy + 1, 2x + 3y 등이다"
  - ref: lebl-basic-analysis-2
    loc: "10.1절 10.1.6소절 Exercises, 연습문제 10.1.13 (p.102) — 문제 '두 변수를 맞바꾼 함수의 적분'의 2와 같은 종류(대칭인 성질로 적분이 0 임을 보이기). 출처의 대칭은 f(x) = −f(−x) 이고 적분의 정의로 보인다"
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.5소절 Exercises, 연습문제 8.3.5 (p.43) — 문제 '단면은 모두 연속인데 최댓값의 함수가 연속이 아닌 예'의 함수는 출처의 xy/(x² + y²) 의 2배이고, 원점에서 연속이 아님을 보이는 것은 출처의 b)와 같다"
added: 2026-12-02
---

:::exercise[직사각형 위의 y/x 의 적분]
$I = [1, 2]$, $J = [0, 1]$이고 $F(x, y) = y\,x^{-1}$로 정한 $F : I \times J \to \mathbb{R}$를 생각한다.

1. 두 순서의 반복 적분 $\int_1^2 \bigl( \int_0^1 F(x, y)\,dy \bigr)\,dx$와 $\int_0^1 \bigl( \int_1^2 F(x, y)\,dx \bigr)\,dy$를 각각 계산하고, $\int_{I \times J} F$를 구하라.
2. $\tfrac{1}{4} < \int_{I \times J} F < \tfrac{1}{2}$임을 보여라.
:::

:::solution
**연속.** [[natural-logarithm|자연로그]]의 진술에 의해 $r(t) = t^{-1}$로 정한 $r : \mathbb{R}_{>0} \to \mathbb{R}$는 연속함수이고, [[continuous-function|연속함수]]의 (5)에 의해 그 제한 $r|_{[1, 2]}$도 연속함수이다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)에 의해 $(x, y)$에서의 값이 $x^{-1}$인 함수와 $y$인 함수는 연속이고, (ii)에 의해 그 곱 $F$가 연속이다. 따라서 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)에 의해 두 반복 적분이 있고 둘 다 $\int_{I \times J} F$와 같다.

**1.** $x \in I$를 정하면 $y$에서의 값이 $x^{-1}y$인 함수 $[0, 1] \to \mathbb{R}$의 적분은 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해
$$
\int_0^1 x^{-1}y\,dy = x^{-1} \cdot \frac{1}{2}
$$
이다. 자연로그의 (5)와 (1)에 의해 $\int_1^2 t^{-1}\,dt = \ln 2 - \ln 1 = \ln 2$이므로(왼쪽은 $1 < 2$인 방향 있는 적분이고 [[oriented-integral|방향 있는 적분]]의 정의에 의해 $[1, 2]$ 위의 적분이다), 다시 적분의 선형성의 (4)에 의해
$$
\int_1^2 \Bigl( \int_0^1 F(x, y)\,dy \Bigr)\,dx = \frac{1}{2}\ln 2
$$
이다. 다른 순서에서는 $y \in J$를 정하면 $\int_1^2 y\,x^{-1}\,dx = y\ln 2$이고, $\int_0^1 y\ln 2\,dy = \ln 2 \cdot \tfrac{1}{2}$이다. 두 값은 같고, 푸비니 정리의 (5)에 의해 $\int_{I \times J} F = \tfrac{1}{2}\ln 2$이다.

**2.** 자연로그의 (6)에 의해 $\tfrac{1}{2} < \ln 2 < 1$이므로 양변에 $\tfrac{1}{2}$을 곱하면 $\tfrac{1}{4} < \int_{I \times J} F < \tfrac{1}{2}$이다([[order-properties-of-reals]]의 (4)의 (i)).
:::

:::exercise[exp(xy)/x 의 매개변수 적분의 도함수]
$I = [1, 2]$, $J = [-1, 1]$이고 $F(x, y) = \exp(xy)\,x^{-1}$로 정한 $F : I \times J \to \mathbb{R}$와
$$
G(y) = \int_1^2 \frac{\exp(xy)}{x}\,dx
$$
로 정한 $G : J \to \mathbb{R}$를 생각한다.

1. $F$와 $E(x, y) = \exp(xy)$가 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 가정을 만족함을 보여라.
2. $G'(0)$과, $y \ne 0$인 $y \in J$에서의 $G'(y)$를 구하라.
3. $G(0) = \ln 2$이고 $G$가 $J$ 위에서 순증가임을 보여라.
:::

:::solution
**1.** [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 $(x, y)$를 $xy$로 보내는 함수 $\mu : I \times J \to \mathbb{R}$는 연속이다. [[exponential-function|지수함수]]의 (2)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $\exp : \mathbb{R} \to \mathbb{R}$는 보통 위상 사이에서 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $E = \exp \circ \mu$는 연속이다. [[natural-logarithm|자연로그]]의 진술과 [[continuous-function|연속함수]]의 (5)에 의해 $x$를 $x^{-1}$로 보내는 함수 $[1, 2] \to \mathbb{R}$는 연속함수이므로, 직사각형 연속의 (2)의 (i), (ii)에 의해 $F$는 연속이다.

$x \in I$를 정하자. $y$를 $xy$로 보내는 함수 $J \to \mathbb{R}$는 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분가능하고 미분계수가 $x$이다. 지수함수의 (3)과 [[chain-rule|연쇄 법칙]]의 (2)에 의해 $y$를 $\exp(xy)$로 보내는 함수는 미분가능하고 미분계수가 $\exp(xy)\,x$이며, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)의 상수배에 의해 $y$를 $F(x, y)$로 보내는 함수 $J \to \mathbb{R}$는 미분가능하고 $y \in J$(끝점 포함)에서의 미분계수는 $x^{-1}\exp(xy)\,x = \exp(xy) = E(x, y)$이다. 따라서 라이프니츠 적분 규칙의 가정이 성립한다.

**2.** 라이프니츠 적분 규칙의 (1)에 의해 $G$는 미분가능하고 모든 $y \in J$에서 $G'(y) = \int_1^2 \exp(xy)\,dx$이다. $y = 0$이면 지수함수의 (1)에 의해 피적분함수는 값이 $1$인 상수함수이므로 [[riemann-integral]]의 (5)에 의해 $G'(0) = 1$이다.

$y \ne 0$이면 $W(x) = \exp(xy)\,y^{-1}$로 정한 $W : [1, 2] \to \mathbb{R}$는 1과 같은 까닭으로(이번에는 $x$를 $yx$로 보내는 함수의 미분계수가 $y$) 미분가능하고 $W'(x) = \exp(xy)\,y\,y^{-1} = \exp(xy)$이며, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속함수이다. 피적분함수는 1의 $E$의 단면이므로 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 적분가능하고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
G'(y) &= W(2) - W(1) \\
&= \bigl(\exp(2y) - \exp(y)\bigr)\,y^{-1}
\end{aligned}
$$
이다.

**3.** $G(0) = \int_1^2 x^{-1}\,dx$이고, 자연로그의 (5)와 (1)에 의해 이 값은 $\ln 2 - \ln 1 = \ln 2$이다.

$x \in I$, $y \in J$이면 $|xy| = |x|\,|y| \le 2 \cdot 1$이므로([[absolute-value]]의 (4), [[order-properties-of-reals]]의 (11)의 (i)) [[absolute-value]]의 (7)에 의해 $-2 \le xy$이고, 지수함수의 (2)에 의해 $\exp(-2) \le \exp(xy)$이다. [[riemann-integral]]의 (2)의 (ii)에 의해 $G'(y) \ge \exp(-2)(2 - 1)$이고, 지수함수의 (1)에 의해 $0 < \exp(-2)$이므로 모든 $y \in J$에서 $0 < G'(y)$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $G$는 순증가이다.
:::

:::exercise[두 변수를 맞바꾼 함수의 적분]
$a < b$이고 $K = [a, b] \times [a, b]$이며 $F : K \to \mathbb{R}$가 연속이라 하자. $F^{\mathrm{s}}(x, y) = F(y, x)$로 정한 $F^{\mathrm{s}} : K \to \mathbb{R}$를 생각한다.

1. $F^{\mathrm{s}}$가 연속이고 $\int_K F^{\mathrm{s}} = \int_K F$임을 보여라.
2. 모든 $x$, $y \in [a, b]$에서 $F(y, x) = -F(x, y)$이면 $\int_K F = 0$임을 보여라.
3. 2로 $\int_{[0, 1] \times [0, 1]} (x - y)\exp(xy)\,d(x, y) = 0$임을 보여라.
:::

:::solution
**1.** [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)에 의해 $K$의 위상은 최대 거리의 부분공간 거리 $d'$의 거리위상이다. $s(x, y) = (y, x)$로 정한 $s : K \to K$는 모든 점 $p$, $q$에서
$$
\begin{aligned}
&d'(s(p), s(q)) \\
&\quad = \max\{|p_2 - q_2|, |p_1 - q_1|\} \\
&\quad = d'(p, q)
\end{aligned}
$$
를 만족한다([[metric-space-examples]]의 (5), (3)과, 집합 $\{u, v\} = \{v, u\}$의 최댓값을 말하는 [[absolute-value]]의 (11)). 그래서 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1), (2)를 $\delta = \varepsilon$으로 쓰면 $s$는 연속이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $F^{\mathrm{s}} = F \circ s$는 연속이다.

[[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)를 $F^{\mathrm{s}}$에 쓰면 $\int_K F^{\mathrm{s}} = \int_a^b \bigl( \int_a^b F^{\mathrm{s}}(x, y)\,dy \bigr)\,dx$이다. $x$를 정하면 안쪽 적분의 피적분함수는 $y$를 $F(y, x)$로 보내는 함수이므로, $k(x) = \int_a^b F(t, x)\,dt$로 두면 안쪽 적분은 $k(x)$이다([[riemann-integral]]의 적분 변수의 약속). 곧 $\int_K F^{\mathrm{s}} = \int_a^b k$이다. 한편 같은 정리의 (5)를 $F$에 쓰면 $\int_K F = \int_a^b \bigl( \int_a^b F(x, y)\,dx \bigr)\,dy$이고, 바깥 적분의 피적분함수는 $y$를 $\int_a^b F(t, y)\,dt = k(y)$로 보내는 함수, 곧 $k$이다. 따라서 $\int_K F = \int_a^b k = \int_K F^{\mathrm{s}}$이다.

**2.** 가정에 의해 $F^{\mathrm{s}} = (-1)F$이다. [[linearity-and-monotonicity-of-the-integral-on-a-rectangle|직사각형 위의 적분의 선형성과 단조성]]의 (3)과 1에 의해 $\int_K F = \int_K F^{\mathrm{s}} = -\int_K F$이므로 $2\int_K F = 0$이고 $\int_K F = 0$이다.

**3.** $F(x, y) = (x - y)\exp(xy)$로 둔다. 직사각형 연속의 (2)의 (i), (ii)에 의해 $(x, y)$를 $x - y$로, $xy$로 보내는 함수는 연속이고, [[exponential-function|지수함수]]의 (2), [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3), 연속함수의 합성의 (1)에 의해 $\exp(xy)$로 보내는 함수도 연속이므로, 다시 (2)의 (ii)에 의해 $F$는 연속이다. 모든 $x$, $y$에서 $F(y, x) = (y - x)\exp(yx) = -F(x, y)$이므로 2에 의해 적분은 $0$이다.
:::

:::exercise[단면의 최댓값으로 정한 함수의 연속]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이며 $F : I \times J \to \mathbb{R}$가 연속이라 하자.

1. 모든 $y \in J$에서 집합 $\{F(x, y) : x \in I\}$가 최댓값을 가짐을 보여라. 그 최댓값을 $\Theta(y)$로 쓴다.
2. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $|y - z| < \delta$인 모든 $y$, $z \in J$에서 $|\Theta(y) - \Theta(z)| < \varepsilon$임을 보여라. 따라서 $\Theta : J \to \mathbb{R}$는 연속함수이다.
:::

:::solution
**1.** [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 $x$를 $F(x, y)$로 보내는 함수 $w : I \to \mathbb{R}$는 연속함수이다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $w$가 최댓값을 갖는 점 $c_0 \in I$가 있고 $w(c_0) = \max w(I)$이다. $w(I) = \{F(x, y) : x \in I\}$이므로 이 집합은 최댓값을 갖고, 그 값은 [[upper-bound-and-supremum]]의 (1)에 의해 하나로 정해진다.

**2.** 양수 $\varepsilon$이 주어지면 매개변수 적분의 연속의 (3)에 의해, $|y - z| < \delta$인 모든 $y$, $z \in J$에서 모든 $x \in I$에 대하여 $|F(x, y) - F(x, z)| < \varepsilon$인 양수 $\delta$가 있다. 그런 $y$, $z$를 정한다. 1에 의해 $F(c_0, y) = \Theta(y)$인 $c_0 \in I$가 있고, $\Theta(z)$는 $\{F(x, z) : x \in I\}$의 최댓값이므로 상계이다. [[absolute-value]]의 (8)에 의해
$$
\begin{aligned}
\Theta(y) &= F(c_0, y) < F(c_0, z) + \varepsilon \\
&\le \Theta(z) + \varepsilon
\end{aligned}
$$
이다. $y$와 $z$의 역할을 바꾸면 $\Theta(z) < \Theta(y) + \varepsilon$이므로, 다시 [[absolute-value]]의 (8)에 의해 $|\Theta(y) - \Theta(z)| < \varepsilon$이다. 이것은 [[uniform-continuity|고른 연속]]의 정의 그대로이므로 $\Theta$는 고르게 연속이고, 같은 항목의 (2)에 의해 연속함수이다.
:::

:::exercise[푸비니 정리로 다시 얻는 적분 기호 아래의 미분]
$a < b$, $c < d$이고 $I = [a, b]$, $J = [c, d]$이며, $F$, $E : I \times J \to \mathbb{R}$와 $G$가 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 가정과 같다고 하자. $K(y) = \int_a^b E(x, y)\,dx$로 정한 $K : J \to \mathbb{R}$를 생각한다. 라이프니츠 적분 규칙의 (1)–(3)을 쓰지 않고 다음을 보여라.

1. $c < z \le d$인 모든 $z$에서 $G(z) - G(c) = \int_c^z K$이다.
2. $G$는 미분가능한 함수이고 $G' = K$이다.
:::

:::solution
[[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)을 $E$에 쓰면 $K$는 정해지고 연속함수이며, 같은 항목을 $F$에 쓰면 $G$도 정해진다.

**1.** $z$를 정하고 $J_z = [c, z]$로 둔다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (iii)에 의해 $E$를 $I \times J_z$로 제한한 함수 $E_z$는 연속이다. [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)를 $E_z$에 쓰면
$$
\begin{aligned}
&\int_a^b \Bigl( \int_c^z E(x, y)\,dy \Bigr)\,dx \\
&\quad = \int_c^z \Bigl( \int_a^b E(x, y)\,dx \Bigr)\,dy
\end{aligned}
$$
이다.

왼쪽의 안쪽 적분: $x \in I$를 정하면, 가정에 의해 $y$를 $F(x, y)$로 보내는 함수 $J \to \mathbb{R}$는 미분가능하고 미분계수가 $E(x, y)$이다. [[derivative|미분계수와 도함수]]의 (2)에 의해 그 $J_z$로의 제한도 미분가능하고 같은 미분계수를 가지며, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속함수이다. $y$를 $E(x, y)$로 보내는 함수 $J_z \to \mathbb{R}$는 매개변수 적분의 연속의 (2)를 $E_z$에 써서 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_c^z E(x, y)\,dy = F(x, z) - F(x, c)$이다. 매개변수 적분의 연속의 (2)에 의해 $x$를 $F(x, z)$로, $F(x, c)$로 보내는 함수는 적분가능하므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 왼쪽은 $G(z) - G(c)$이다.

오른쪽: 바깥 적분의 피적분함수는 $K$를 $J_z$로 제한한 것이므로 [[riemann-integral]]의 (4)에 의해 오른쪽은 $\int_c^z K$이다.

**2.** [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]을 연속함수 $K$와 밑점 $c$에 쓰고 $\Phi(z) = \int_c^z K$로 두면, 그 (4)에 의해 $\Phi : J \to \mathbb{R}$는 미분가능한 함수이고 $\Phi' = K$이며, (6)에 의해 $\Phi(c) = 0$이다. 1과 함께 보면 $J$의 모든 $z$에서 $G(z) = G(c) + \Phi(z)$이다($z = c$에서는 양쪽이 $G(c)$이다). 값이 $G(c)$인 상수함수는 미분계수가 늘 $0$이므로(미분계수와 도함수의 (1)) [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $G$는 미분가능한 함수이고 $G' = 0 + \Phi' = K$이다. 이것은 라이프니츠 적분 규칙의 (1)과 같은 결론이다.
:::

:::exercise[단면은 모두 연속인데 최댓값의 함수가 연속이 아닌 예]
$I = J = [0, 1]$이고, $(x, y) \ne (0, 0)$이면
$$
F(x, y) = 2xy\,(x^2 + y^2)^{-1}
$$
이고 $F(0, 0) = 0$으로 정한 $F : I \times J \to \mathbb{R}$를 생각한다.

1. 모든 $y \in J$에서 $x$를 $F(x, y)$로 보내는 함수 $I \to \mathbb{R}$가 연속이고, 모든 $x \in I$에서 $y$를 $F(x, y)$로 보내는 함수 $J \to \mathbb{R}$도 연속임을 보여라.
2. 모든 $y \in J$에서 $\{F(x, y) : x \in I\}$의 최댓값 $\Theta(y)$가 있고, $\Theta(0) = 0$이며 $0 < y \le 1$이면 $\Theta(y) = 1$임을 보여라. 따라서 $\Theta$는 $0$에서 연속이 아니다.
3. $F$가 $(0, 0)$에서 연속이 아님을 보이고, 문제 4에서 "$F$가 연속"을 "모든 단면이 연속"으로 바꿀 수 없다는 것을 설명하라.
:::

:::solution
$(x, y) \ne (0, 0)$이면 [[order-properties-of-reals]]의 (5)의 (i), (iii)과 (2)의 (iv)에 의해 $0 < x^2 + y^2$이므로 식이 정해진다.

**1.** $0 < y$인 $y$를 정하면, 모든 $x \in I$에서 $0 < x^2 + y^2$이다. 분자 $2yx$와 분모 $x^2 + y^2$은 [[power-function-is-continuous]]의 (1), [[continuous-function]]의 (4), (5), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $x$에 대한 연속함수이고, 분모는 $0$이 되지 않으므로 같은 항목의 (3)에 의해 몫이 연속함수이다. $y = 0$이면 $0 < x$에서 $F(x, 0) = 0 \cdot (x^2)^{-1} = 0$이고 $F(0, 0) = 0$이므로 값이 $0$인 상수함수이고 연속이다([[continuous-function]]의 (4)). 모든 $x$, $y$에서 $F(y, x) = F(x, y)$이므로 $y$에 대한 단면도 같은 까닭으로 연속이다.

**2.** $y = 0$이면 1에 의해 $\{F(x, 0) : x \in I\} = \{0\}$이므로 $\Theta(0) = 0$이다. $0 < y \le 1$이라 하자. 모든 $x \in I$에서 $x^2 + y^2 - 2xy = (x - y)^2 \ge 0$이므로 $2xy \le x^2 + y^2$이고([[order-properties-of-reals]]의 (5)의 (iii), (3)의 (i)), 양수 $(x^2 + y^2)^{-1}$을 곱하면 $F(x, y) \le 1$이다(같은 항목의 (6)의 (i), (iv)). 또 $y \in I$이고 $F(y, y) = 2y^2(2y^2)^{-1} = 1$이다. 따라서 $1$은 그 집합의 원소이자 상계이므로 최댓값이고, $\Theta(y) = 1$이다.

$\varepsilon = \tfrac{1}{2}$로 두자. 양수 $\delta$가 주어지면 $y = \min\{\delta/2, 1\}$은 $0 < y \le 1$이고 $|y - 0| < \delta$이지만 $|\Theta(y) - \Theta(0)| = 1 \ge \tfrac{1}{2}$이다. [[continuous-function]]의 (1)에 의해 $\Theta$는 $0$에서 연속이 아니다.

**3.** [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)에 의해 $I \times J$의 위상은 최대 거리의 부분공간 거리 $d'$의 거리위상이다. 같은 $\varepsilon = \tfrac{1}{2}$과 양수 $\delta$에 대하여 $t = \min\{\delta/2, 1\}$로 두면 $d'((t, t), (0, 0)) = t < \delta$이지만 2에 의해 $F(t, t) = 1$이어서 $|F(t, t) - F(0, 0)| = 1$이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 $F$는 $(0, 0)$에서 연속이 아니다.

$F$는 모든 단면이 연속이지만(1) 그 단면의 최댓값으로 정한 $\Theta$는 연속이 아니다(2). 문제 4의 결론이 이 $F$에서 성립하지 않으므로, 그 가정의 "$F$가 연속"은 "모든 단면이 연속"으로 바꿀 수 없다. 문제 4의 증명이 쓰는 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)이 바로 두 변수에 한꺼번에 연속이라는 가정에서 나오며, 이 $F$는 그 가정을 만족하지 않는다.
:::
