---
title: 라이프니츠 적분 규칙
title_en: Leibniz Integral Rule
aliases: [적분 기호 아래의 미분, 적분 기호 아래에서 미분하기, 매개변수 적분의 미분, differentiation under the integral sign, Leibniz integral rule]
kind: theorem
field: real-analysis
msc: ["26A42", "26B05"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 연속함수 F 가 x 마다 둘째 변수에 대하여 미분가능하고 그 미분계수를 모은 함수 E 가 연속이면, y 를 ∫ F(x, y) dx 로 보내는 함수는 연속미분가능하고 그 도함수는 y 를 ∫ E(x, y) dx 로 보내는 함수이다. 증명은 x 마다 평균값 정리로 부등식을 얻고 적분의 단조성으로 마치며, 수열이나 고른 수렴을 쓰지 않는다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, real-valued-function, continuous-function, continuity-of-sum-and-product, power-function-is-continuous, cluster-point, limit-of-a-function, derivative, derivative-rules, derivative-of-power, differentiable-implies-continuous, mean-value-theorem, continuously-differentiable, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, antiderivative-and-integral-of-power, metric-space-examples, continuity-in-metric-spaces, continuous-function-on-a-rectangle, continuity-of-parameter-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3.2소절 Partial derivatives, Definition 8.3.8 (p.39); 9.1절 Differentiation under the integral, Theorem 9.1.1 과 그 증명, 그 뒤 문단 (p.65–66); 9.1.1소절 Exercises, Exercise 9.1.6, Exercise 9.1.7 (p.69), Exercise 9.1.8 (p.70)"
    checked: original
    note: "(1)과 (2)는 출처 Theorem 9.1.1(Leibniz integral rule, p.65–66: f 가 [a, b] × [c, d] 위에서 연속이고 ∂f/∂y 가 모든 점에서 있고 연속이면 g(y) = ∫_a^b f(x, y) dx 는 연속미분가능하고 g′(y) = ∫_a^b ∂f/∂y (x, y) dx)와 같은 결론이다. 출처의 ∂f/∂y 는 8.3.2소절 Definition 8.3.8(p.39)의 편도함수이고 그 정의는 열린집합 U ⊂ ℝⁿ 위의 함수에 대한 것인데, Theorem 9.1.1 은 닫힌 직사각형의 모든 점에서 ∂f/∂y 가 있다고 가정한다. 정리 뒤 문단(p.66)은 증명에 필요한 것이 x 쪽 끝점까지 ∂f/∂y 가 있고 연속이라는 것이고 y 쪽으로는 작은 구간이면 된다고 적는다. 이 항목은 기호를 두지 않고, x 마다 y 를 F(x, y) 로 보내는 함수가 J 위에서(끝점 c, d 에서도) 미분가능하고 그 미분계수가 E(x, y) 인 연속함수 E 를 가정으로 둔다. 출처의 증명은 x 마다 평균값 정리로 y₁ 을 잡아 차분몫과 ∂f/∂y (x, y) 의 차가 ε 보다 작다고 한 뒤, 'different y₁ may have been used' 라고 적고 차분몫이 h → 0 일 때 x 의 함수로서 고르게 수렴한다고 하며, 고른 수렴은 수열에 대해서만 정의했으니 h 대신 0 으로 가는 수열 h_n 을 써도 된다고 적고, 고른 수렴이면 극한을 적분 안으로 넣을 수 있다고 마친다. 이 항목은 x 마다 평균값 정리에서 얻은 부등식만 쓰고 점 y₁ 을 x 의 함수로 모으지 않으며, 그 부등식과 함숫값의 범위로 누르기로 차분몫의 적분을 바로 눌러 미분계수의 정의(ε–δ)를 확인한다. 그래서 수열과 고른 수렴이 필요 없다. 그 어림을 (3)으로 진술에 올렸다. 출처는 g′ 의 연속을 1권 Proposition 7.5.12 로 얻고, 이 항목은 continuity-of-parameter-integral 의 (3)을 E 에 쓴다. 출처의 정리 뒤 문단(p.66)은 f 와 ∂f/∂y 의 가정을 약하게 할 수 있지만(Exercise 9.1.8) 빼 버릴 수는 없다고 적는다. 반례 '원점에서 연속이 아닌 $xy^3/(x^2 + y^2)^2$에서 깨지는 등식'은 출처 Exercise 9.1.6(p.69)과 같은 함수이고, 그 연습문제가 묻는 g(y) = y/(2(y² + 1)) 와 g′(0) ≠ ∫_0^1 ∂f/∂y (x, 0) dx 를 계산한 것이다. 출처 Exercise 9.1.7(p.69)은 사인을 쓰는 다른 반례이고 이 항목은 싣지 않는다. 출처 Exercise 9.1.8(p.70)은 열린 직사각형 위의 유계판이고 이 항목은 싣지 않는다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 적분값 재계산, 평균값 점을 모으지 않는 라이프니츠 증명). 독립 검토 없음"
added: 2026-12-01
---

:::statement
닫힌 직사각형 $I \times J$ 위의 연속함수는 [[continuous-function-on-a-rectangle]]의 것이다. 미분가능, 미분계수, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이며, 리만 적분가능과 적분 변수를 쓴 적분은 [[riemann-integral]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이다. $F : I \times J \to \mathbb{R}$와 $E : I \times J \to \mathbb{R}$는 연속함수이고, 모든 $x \in I$에서 $y$에서의 값이 $F(x, y)$인 함수 $J \to \mathbb{R}$가 미분가능한 함수이며 모든 $y \in J$에서 그 미분계수가 $E(x, y)$라 하자. 여기서 $y = c$나 $y = d$에서의 미분계수도 [[derivative]]의 뜻이다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)에 의해
$$
G(y) = \int_a^b F(x, y)\,dx
$$
로 정한 함수 $G : J \to \mathbb{R}$가 있고, 같은 번호를 $E$에 쓰면 $J$의 모든 $y$에서 $\int_a^b E(x, y)\,dx$가 정해진다.

1. (도함수) $G$는 미분가능한 함수이고, $J$의 모든 $y$에서(끝점 $c$, $d$에서도)
   $$
   G'(y) = \int_a^b E(x, y)\,dx
   $$
   이다.
2. (연속미분가능) $G$는 연속미분가능하다.
3. (어림) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $y$, $z \in J$이고 $0 < |z - y| < \delta$이면 모든 $x \in I$에서
   $$
   \begin{aligned}
   &\left| \frac{F(x, z) - F(x, y)}{z - y} - E(x, y) \right| \\
   &\quad < \varepsilon
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\left| \frac{G(z) - G(y)}{z - y} - \int_a^b E(x, y)\,dx \right| \\
   &\quad \le \varepsilon\,(b - a)
   \end{aligned}
   $$
   이다.
:::

:::english
Continuous functions on the closed rectangle $I \times J$ are those of the entry on continuous functions on a closed rectangle. Differentiability, derivatives at a point, differentiable functions and derivatives are those of the entry on derivatives, continuous differentiability is that of the entry on continuously differentiable functions, and Riemann integrability and integrals written with a variable of integration are those of the entry on the Riemann integral. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$ and $J = [c, d]$. Let $F : I \times J \to \mathbb{R}$ and $E : I \times J \to \mathbb{R}$ be continuous functions such that, for every $x \in I$, the function $J \to \mathbb{R}$ whose value at $y$ is $F(x, y)$ is a differentiable function whose derivative at every $y \in J$ is $E(x, y)$. The derivatives at $y = c$ and $y = d$ are also meant in the sense of the entry on derivatives. By (3) of the entry on continuity of integrals depending on a parameter there is a function $G : J \to \mathbb{R}$ defined by
$$
G(y) = \int_a^b F(x, y)\,dx,
$$
and applying the same item to $E$, the integral $\int_a^b E(x, y)\,dx$ is defined for every $y$ in $J$.

1. (Derivative) $G$ is a differentiable function, and for every $y$ in $J$ (the endpoints $c$, $d$ included)
   $$
   G'(y) = \int_a^b E(x, y)\,dx.
   $$
2. (Continuously differentiable) $G$ is continuously differentiable.
3. (Estimate) For every positive $\varepsilon$ there is a positive $\delta$ such that, whenever $y$, $z \in J$ and $0 < |z - y| < \delta$, for every $x \in I$
   $$
   \begin{aligned}
   &\left| \frac{F(x, z) - F(x, y)}{z - y} - E(x, y) \right| \\
   &\quad < \varepsilon
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\left| \frac{G(z) - G(y)}{z - y} - \int_a^b E(x, y)\,dx \right| \\
   &\quad \le \varepsilon\,(b - a).
   \end{aligned}
   $$
:::

## 직관

$G(y)$는 $y$에서 자른 단면 아래의 넓이입니다. 자르는 자리를 $y$에서 $z$로 옮기면 넓이는 $G(z) - G(y)$만큼 바뀌고, 그것을 $z - y$로 나눈 것은 단면의 높이가 바뀐 비율 $(F(x, z) - F(x, y))/(z - y)$를 $x$에 대해 적분한 것입니다. $z$가 $y$에 다가가면 이 비율은 $x$마다 $E(x, y)$에 다가가므로, 넓이가 바뀌는 빠르기는 $E(x, y)$의 적분일 것이라고 짐작할 수 있습니다. 이 항목은 그 짐작이 맞으려면 무엇이 필요한지를 말합니다.

증명에 쓰이는 것은 "$x$마다 다가간다"가 아니라 "모든 $x$에서 한꺼번에 $\varepsilon$보다 가까워진다"는 것입니다. 증명에서는 $x$마다 평균값 정리로 비율을 $E(x, t)$로 바꾸는데, 그 점 $t$는 $y$와 $z$ 사이에 있으므로 $E$의 (두 변수에 한꺼번에) 고른 연속에서 얻은 하나의 $\delta$가 모든 $x$에서 $|E(x, t) - E(x, y)| < \varepsilon$을 줍니다. 점 $t$가 $x$마다 달라도 상관이 없습니다. 부등식만 남기고 점은 버리기 때문입니다.

$E$의 연속은 세 곳에 쓰입니다. $x$에 무관한 $\delta$를 잡는 데, $\int_a^b E(x, y)\,dx$가 정해지는 데, $G'$이 연속인 데입니다. $F$의 연속은 $x$마다의 단면이 적분가능해서 $G$와 비율의 적분이 정해지는 데 쓰이고, $y$ 쪽 단면의 미분가능은 평균값 정리를 쓰는 데 쓰입니다. $y$ 쪽의 단면이 미분가능하면 그 단면은 연속이지만, $x$ 쪽의 단면이 적분가능하다는 것은 그것만으로 나오지 않습니다. 예를 들어 $F(x, y)$가 $x$가 유리수이면 $1$, 아니면 $0$인 함수이면 $y$ 쪽의 단면은 모두 상수함수여서 미분계수가 $0$이고 $E = 0$은 연속이지만, $x$ 쪽의 단면은 디리클레 함수여서 적분가능하지 않습니다.

## 증명

:::idea
$y$와 $z$를 고정하고 $x$마다 평균값 정리를 쓰면 높이의 비율은 $y$와 $z$ 사이의 어떤 $t$에서의 $E(x, t)$이고, $E$의 고른 연속으로 그것이 $E(x, y)$와 $\varepsilon$보다 덜 차이 난다. 이 부등식을 적분하면 $G$의 차분몫이 $\int_a^b E(x, y)\,dx$와 $\varepsilon(b - a)$ 이하로 차이 난다.
:::

:::hint
$x$를 고정하고 $y$를 $F(x, y)$로 보내는 함수를 $y$와 $z$를 끝점으로 하는 닫힌구간으로 제한한 뒤 [[mean-value-theorem|평균값 정리]]를 쓴다. 얻은 점 $t$는 $|t - y| < |z - y|$를 만족한다.
:::

:::hint
$\delta$는 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (1)을 $E$에 써서 잡는다. 그러면 $x$가 무엇이든 같은 $\delta$가 통한다.
:::

:::proof
"순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다. $x \in I$마다 $y$에서의 값이 $F(x, y)$인 함수 $J \to \mathbb{R}$를 $u_x$로, $y \in J$마다 $x$에서의 값이 $F(x, y)$인 함수 $I \to \mathbb{R}$를 $w_y$로, $x$에서의 값이 $E(x, y)$인 함수 $I \to \mathbb{R}$를 $h_y$로 쓴다. 가정에 의해 모든 $x \in I$와 $y \in J$에서 $u_x$는 $y$에서 미분가능하고 $u_x'(y) = E(x, y)$이다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 $w_y$와 $h_y$는 리만 적분가능하고, $G(y) = \int_a^b w_y$이다.

**3의 증명.** 양수 $\varepsilon$이 주어지면 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (1)을 연속함수 $E$에 써서, $|x - x'| < \delta$이고 $|t - t'| < \delta$인 모든 $x$, $x' \in I$와 $t$, $t' \in J$에서 $|E(x, t) - E(x', t')| < \varepsilon$인 양수 $\delta$를 잡는다. $y$, $z \in J$이고 $0 < |z - y| < \delta$라 하자. [[absolute-value]]의 (2)에 의해 $z \ne y$이고, 순서 (1)의 (iv)와 (i)에 의해 $y < z$이거나 $z < y$이다.

첫째 부등식. $x \in I$를 고정한다. $y < z$인 경우: [[interval]]의 (4)에 의해 $[y, z] \subseteq J$이고, 제한 $v = u_x|_{[y, z]}$는 [[derivative]]의 (2)에 의해 $[y, z]$의 모든 점에서 미분가능하고 그 미분계수는 $u_x$의 것과 같다. [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $v$는 연속함수이다. [[mean-value-theorem|평균값 정리]]에 의해 $y < t < z$이고 $u_x(z) - u_x(y) = E(x, t)(z - y)$인 $t$가 있다. $z < y$인 경우: 같은 까닭으로 $[z, y]$에 평균값 정리를 쓰면 $z < t < y$이고 $u_x(y) - u_x(z) = E(x, t)(y - z)$인 $t$가 있고, 양변에 $-1$을 곱하면 (K…)에 의해 $u_x(z) - u_x(y) = E(x, t)(z - y)$이다. 두 경우 모두 $t \in J$이고, [[absolute-value]]의 (1)과 순서 (2), (3)에 의해 $|t - y| < |z - y| < \delta$이다. $z - y \ne 0$이므로 (K…)에 의해
$$
\frac{F(x, z) - F(x, y)}{z - y} = E(x, t)
$$
이고, $|x - x| = 0 < \delta$, $|t - y| < \delta$이므로 $\delta$의 성질에 의해 $|E(x, t) - E(x, y)| < \varepsilon$이다. 이것이 첫째 부등식이다. 점 $t$는 $x$마다 하나 있다는 것만 썼고, $x$를 $t$로 보내는 함수는 쓰지 않는다.

둘째 부등식. $k = (z - y)^{-1}$로 두면 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $q = k(w_z - w_y)$는 리만 적분가능하고
$$
\begin{aligned}
\int_a^b q &= k\Bigl(\int_a^b w_z - \int_a^b w_y\Bigr) \\
&= \frac{G(z) - G(y)}{z - y}
\end{aligned}
$$
이며, 같은 번호에 의해 $q - h_y$도 리만 적분가능하고 $\int_a^b (q - h_y) = \int_a^b q - \int_a^b h_y$이다. 첫째 부등식에 의해 모든 $x \in I$에서 $|(q - h_y)(x)| < \varepsilon$이므로 $|(q - h_y)(x)| \le \varepsilon$이고, [[riemann-integral]]의 (2)의 (iii)을 $B = \varepsilon$으로 쓰면
$$
\left| \frac{G(z) - G(y)}{z - y} - \int_a^b h_y \right| \le \varepsilon\,(b - a)
$$
이다. $\int_a^b h_y = \int_a^b E(x, y)\,dx$이므로 둘째 부등식이다.

**1의 증명.** $y \in J$를 고정하고 $L = \int_a^b E(x, y)\,dx$로 둔다. [[derivative]]의 진술에 의해 $y$는 $J - \{y\}$의 집적점이고, $G$의 $y$에서의 차분몫은 $z \in J - \{y\}$에서의 값이 $(G(z) - G(y))(z - y)^{-1}$인 함수이다. 양수 $\varepsilon$이 주어지면, $0 < b - a$이므로 순서 (4)의 (i), (6)의 (i)에 의해 $\eta = \varepsilon\,(2(b - a))^{-1}$은 양수이다. (3)을 $\eta$에 써서 양수 $\delta$를 잡으면, $z \in J$, $z \ne y$이고 $|z - y| < \delta$인 모든 $z$에서 [[absolute-value]]의 (2)에 의해 $0 < |z - y|$이므로
$$
\begin{aligned}
&\left| \frac{G(z) - G(y)}{z - y} - L \right| \\
&\quad \le \eta\,(b - a) = \frac{\varepsilon}{2} < \varepsilon
\end{aligned}
$$
이다((K…)와 순서 (8), (1)의 (v)). [[limit-of-a-function|함수의 극한]]의 수렴의 정의에 의해 차분몫은 $y$에서 $L$로 수렴하고, [[derivative]]의 정의에 의해 $G$는 $y$에서 미분가능하며 $G'(y) = L$이다. $y$는 $J$의 아무 원소였으므로 $G$는 미분가능한 함수이다.

**2의 증명.** (1)에 의해 $G'(y) = \int_a^b E(x, y)\,dx$이다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (3)을 연속함수 $E$에 쓰면 $y$에서의 값이 $\int_a^b E(x, y)\,dx$인 함수 $J \to \mathbb{R}$는 연속함수이다. 곧 $G'$은 연속함수이고, [[continuously-differentiable]]의 정의에 의해 $G$는 연속미분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[$x^2 y + x y^3$의 매개변수 적분]
$I = [0, 1]$, $J = [c, d]$ 위의 $F(x, y) = x^2 y + x y^3$을 봅니다. [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)와 [[power-function-is-continuous]]의 (1)에 의해 $F$는 연속이고, 같은 까닭으로 $E(x, y) = x^2 + 3xy^2$도 연속입니다. $x$를 고정하면 $y$를 $F(x, y)$로 보내는 함수는 [[derivative-of-power|거듭제곱 함수의 미분]]과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 그 미분계수는 $x^2 + 3xy^2 = E(x, y)$입니다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)으로 계산하면
$$
\begin{gathered}
G(y) = \frac{y}{3} + \frac{y^3}{2}, \\
\int_0^1 E(x, y)\,dx = \frac{1}{3} + \frac{3y^2}{2}
\end{gathered}
$$
이고, 오른쪽이 실제로 왼쪽 $G$의 도함수 $G'(y)$와 같습니다. (1)이 말하는 것이 이 일치입니다.
:::

:::counterexample[원점에서 연속이 아닌 $xy^3/(x^2 + y^2)^2$에서 깨지는 등식]
$I = J = [0, 1]$ 위에서 $(x, y) \ne (0, 0)$이면 $f(x, y) = x y^3 \bigl((x^2 + y^2)^2\bigr)^{-1}$, $f(0, 0) = 0$인 함수를 봅니다($(x, y) \ne (0, 0)$이면 [[order-properties-of-reals]]의 (5)에 의해 $0 < x^2 + y^2$입니다). $y \in [0, 1]$마다 $x$에서의 값이 $f(x, y)$인 함수는 연속입니다: $0 < y$이면 거듭제곱 함수와 상수함수의 합·곱을 $0$이 되지 않는 함수로 나눈 것이고([[power-function-is-continuous]]의 (1), [[continuous-function]]의 (4), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)), $y = 0$이면 값이 $0$인 상수함수입니다.

$G(y) = \int_0^1 f(x, y)\,dx$를 계산합니다. $G(0) = 0$입니다([[riemann-integral]]의 (5)). $0 < y$이면 $g(x) = x^2 + y^2$은 미분가능하고 $g'(x) = 2x$이며 $0 < g(x)$이므로([[derivative-of-power|거듭제곱 함수의 미분]], [[derivative]]의 (1), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)), 같은 (6)에 의해 $W(x) = -\tfrac{1}{2}y^3 g(x)^{-1}$은 미분가능하고 $W'(x) = \tfrac{1}{2}y^3 \cdot 2x\,(g(x)^2)^{-1} = f(x, y)$입니다. [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2), [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
G(y) &= W(1) - W(0) \\
&= -\frac{y^3}{2(1 + y^2)} + \frac{y}{2} \\
&= \frac{y}{2(1 + y^2)}
\end{aligned}
$$
입니다. 이 식은 $y = 0$에서도 $G(0) = 0$과 맞으므로, $0 < y \le 1$에서 $G$의 $0$에서의 차분몫은 $(G(y) - G(0))\,y^{-1} = (2(1 + y^2))^{-1}$입니다. 오른쪽 식으로 정한 $[0, 1]$ 위의 함수는 연속이고 $0$에서 값이 $1/2$이므로, [[continuous-function]]의 연속의 정의와 [[derivative]]의 정의에 의해 $G$는 $0$에서 미분가능하고 $G'(0) = 1/2$입니다.

한편 $y = 0$에서 $y$ 쪽 단면의 미분계수는 모든 $x$에서 $0$입니다. $x = 0$이면 $0 < y$에서 $f(0, y) = 0$이고 $f(0, 0) = 0$이므로 단면이 상수함수이고([[derivative]]의 (1)), $0 < x$이면 $0$에서의 차분몫이 $0 < y \le 1$에서 $f(x, y)\,y^{-1} = x y^2 \bigl((x^2 + y^2)^2\bigr)^{-1}$이고, 이 식으로 정한 $[0, 1]$ 위의 함수는 $0 < x$라서 분모가 $0$이 되지 않으므로 첫 문단과 같은 까닭으로 연속이어서, 차분몫은 그 함수의 $0$에서의 값 $0$으로 수렴하기 때문입니다([[continuous-function]]의 연속의 정의와 [[derivative]]의 정의). 그래서 단면의 미분계수를 $y = 0$에서 적분하면 $\int_0^1 0\,dx = 0$이고 $G'(0) = 1/2$과 다릅니다.

이 $f$는 이 항목의 가정을 만족하지 않습니다. $0 < t \le 1$이면 $f(t, t) = t^4 (4t^4)^{-1} = 1/4$이므로, [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)과 [[metric-space-examples]]의 (5), [[continuity-in-metric-spaces]]의 (1), (2)에 의해 $f$는 원점에서 연속이 아닙니다($\varepsilon = 1/8$과 아무 양수 $\delta$에 대해 $t = \min\{\delta/2, 1\}$인 점 $(t, t)$를 봅니다).
:::

## 확인 질문

:::check[$F(x, y) = \varphi(x)\,y$ ($\varphi : [a, b] \to \mathbb{R}$는 연속함수)이면 $G'(y)$는?]
$F$와 $E(x, y) = \varphi(x)$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 연속이고, $x$마다 $y$를 $\varphi(x)\,y$로 보내는 함수는 [[derivative]]의 (1)에 의해 미분가능하며 미분계수가 $\varphi(x)$입니다. (1)에 의해 $G'(y) = \int_a^b \varphi$이고 $y$에 따라 달라지지 않습니다. 실제로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $G(y) = y \int_a^b \varphi$입니다.
:::

:::check[(3)의 둘째 부등식의 오른쪽을 $\varepsilon(b - a)$ 대신 $\varepsilon$으로 쓴 진술, 곧 "모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $0 < |z - y| < \delta$이면 차가 $\varepsilon$ 이하"도 참인가?]
참입니다. 양수 $\varepsilon$이 주어지면 $\varepsilon(b - a)^{-1}$도 양수이므로 그 수에 (3)을 써서 $\delta$를 잡으면, 둘째 부등식의 오른쪽이 $\varepsilon(b - a)^{-1}(b - a) = \varepsilon$이 됩니다. 다만 $\varepsilon$ 자신에 대한 (3)의 $\delta$로 오른쪽이 $\varepsilon$이 된다는 것은 (3)에서 읽을 수 없습니다. $b - a > 1$이면 $\varepsilon(b - a) > \varepsilon$이기 때문입니다. (1)의 증명은 같은 일을 $\varepsilon\,(2(b - a))^{-1}$로 해서 "$\varepsilon$보다 작다"까지 얻습니다.
:::
