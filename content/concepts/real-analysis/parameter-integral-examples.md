---
title: 매개변수 적분의 예
title_en: Examples of Integrals Depending on a Parameter
aliases: [지수함수의 매개변수 적분, 적분 기호 아래의 미분의 예, examples of differentiation under the integral sign]
kind: proposition
field: real-analysis
msc: ["26A42", "26A06"]
level: undergrad
summary: "y 를 ∫₀¹ exp(xy) dx 로 보내는 함수는 y ≠ 0 에서 (exp(y) − 1)/y 이고 y = 0 에서 1 이다. 매개변수 적분의 연속과 라이프니츠 적분 규칙으로 (exp(y) − 1 − y)/y² 이 0 에서 1/2 로 수렴한다는 것과, 부분적분 없이 ∫₀¹ x exp(xy) dx 와 ∫₀¹ x² exp(xy) dx 의 값을 얻는다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, real-valued-function, continuous-function, power-function-is-continuous, cluster-point, limit-of-a-function, derivative, derivative-rules, derivative-of-power, chain-rule, differentiable-implies-continuous, riemann-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, antiderivative-and-integral-of-power, exponential-function, continuous-implies-integrable, monotonicity-of-the-integral, topological-space, standard-topology-on-reals, continuous-map, composition-of-continuous-maps, continuity-agrees-with-analysis, continuous-function-on-a-rectangle, continuity-of-parameter-integral, leibniz-integral-rule]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.1절, Example 9.1.3 (p.67); 9.1.1소절 Exercises, Exercise 9.1.4 (p.68); 10.2.1소절 Exercises, Exercise 10.2.1 (p.107)"
    checked: original
    note: "(3)은 출처 Exercise 9.1.4(p.68: ∫_0^1 e^{tx} dx 를 계산하고, 부분적분을 쓰지 않고 적분 기호 아래의 미분으로 ∫_0^1 xⁿ eˣ dx 의 공식을 끌어내라)와 같은 발상이고, 이 항목은 n = 1, 2 의 경우를 y 가 0 이 아닌 모든 실수에서 진술한다. 출처는 지수함수를 e^{tx} 로 쓰고, 이 항목은 exp(xy) 로 쓴다. 출처 Example 9.1.3(p.67)도 ∫_0^1 (x − 1)/ln(x) dx 를 구하려고 매개변수 y 를 넣은 g(y) = ∫_0^1 (x^y − 1)/ln(x) dx 를 적분 기호 아래에서 미분하는데, 매개변수를 넣은 적분을 미분해 다른 적분을 구한다는 점에서 (3)과 같은 발상이다. (2)와 (3)의 피적분함수 x exp(xy) 는 출처 Exercise 10.2.1(p.107: ∫_0^1 ∫_{−1}^1 x e^{xy} dx dy 를 간단히 계산하라)의 피적분함수와 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 적분값 재계산, 평균값 점을 모으지 않는 라이프니츠 증명). 독립 검토 없음"
added: 2026-12-01
---

:::statement
지수함수 $\exp$는 [[exponential-function]]의 것이고, 실함수의 수렴은 [[limit-of-a-function]]의 것이며, 미분가능, 미분계수와 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이다. 리만 적분과 적분 변수를 쓴 적분은 [[riemann-integral]]의 것이고, 매개변수 적분은 [[continuity-of-parameter-integral|매개변수 적분의 연속]]과 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 것이다.

1. (적분의 값) 모든 실수 $y$에서, $x$에서의 값이 $\exp(xy)$인 함수 $[0, 1] \to \mathbb{R}$는 연속함수이다. $y = 0$이면 $\int_0^1 \exp(xy)\,dx = 1$이고, $y \ne 0$이면
   $$
   \begin{aligned}
   &\int_0^1 \exp(xy)\,dx \\
   &\quad = (\exp(y) - 1)\,y^{-1}
   \end{aligned}
   $$
   이다.
2. ($y = 0$ 근처) $G(y) = \int_0^1 \exp(xy)\,dx$로 정한 함수 $G : [-1, 1] \to \mathbb{R}$는 연속미분가능하고, $[-1, 1]$의 모든 $y$에서
   $$
   G'(y) = \int_0^1 x \exp(xy)\,dx
   $$
   이며, 특히 $G'(0) = 1/2$이다. 따라서
   - (i) $y$에서의 값이 $(\exp(y) - 1)\,y^{-1}$인 함수 $[-1, 1] - \{0\} \to \mathbb{R}$는 $0$에서 $1$로 수렴하고,
   - (ii) $y$에서의 값이 $(\exp(y) - 1 - y)\,y^{-2}$인 함수 $[-1, 1] - \{0\} \to \mathbb{R}$는 $0$에서 $1/2$로 수렴한다.
3. (미분으로 구하는 적분) $y$가 $0$이 아닌 실수이면
   $$
   \begin{aligned}
   &\int_0^1 x \exp(xy)\,dx \\
   &\quad = \bigl(y\exp(y) - \exp(y) + 1\bigr) \\
   &\qquad \cdot y^{-2}, \\
   &\int_0^1 x^2 \exp(xy)\,dx \\
   &\quad = \bigl(y^2\exp(y) - 2y\exp(y) \\
   &\qquad + 2\exp(y) - 2\bigr)\,y^{-3}
   \end{aligned}
   $$
   이다. 특히 $y = 1$이면 $\int_0^1 x \exp(x)\,dx = 1$이고 $\int_0^1 x^2 \exp(x)\,dx = \exp(1) - 2$이다.
:::

:::english
The exponential function $\exp$ is that of the entry on the exponential function, convergence of real functions is that of the entry on limits of functions, differentiability, derivatives at a point and derivatives are those of the entry on derivatives, and continuous differentiability is that of the entry on continuously differentiable functions. The Riemann integral and integrals written with a variable of integration are those of the entry on the Riemann integral, and integrals depending on a parameter are those of the entries on their continuity and on the Leibniz integral rule.

1. (Value of the integral) For every real number $y$, the function $[0, 1] \to \mathbb{R}$ whose value at $x$ is $\exp(xy)$ is a continuous function. If $y = 0$, then $\int_0^1 \exp(xy)\,dx = 1$, and if $y \ne 0$, then
   $$
   \begin{aligned}
   &\int_0^1 \exp(xy)\,dx \\
   &\quad = (\exp(y) - 1)\,y^{-1}.
   \end{aligned}
   $$
2. (Near $y = 0$) The function $G : [-1, 1] \to \mathbb{R}$ defined by $G(y) = \int_0^1 \exp(xy)\,dx$ is continuously differentiable, and for every $y$ in $[-1, 1]$
   $$
   G'(y) = \int_0^1 x \exp(xy)\,dx;
   $$
   in particular $G'(0) = 1/2$. Consequently
   - (i) the function $[-1, 1] - \{0\} \to \mathbb{R}$ whose value at $y$ is $(\exp(y) - 1)\,y^{-1}$ converges to $1$ at $0$, and
   - (ii) the function $[-1, 1] - \{0\} \to \mathbb{R}$ whose value at $y$ is $(\exp(y) - 1 - y)\,y^{-2}$ converges to $1/2$ at $0$.
3. (Integrals found by differentiation) If $y$ is a nonzero real number, then
   $$
   \begin{aligned}
   &\int_0^1 x \exp(xy)\,dx \\
   &\quad = \bigl(y\exp(y) - \exp(y) + 1\bigr) \\
   &\qquad \cdot y^{-2}, \\
   &\int_0^1 x^2 \exp(xy)\,dx \\
   &\quad = \bigl(y^2\exp(y) - 2y\exp(y) \\
   &\qquad + 2\exp(y) - 2\bigr)\,y^{-3}.
   \end{aligned}
   $$
   In particular, for $y = 1$, $\int_0^1 x \exp(x)\,dx = 1$ and $\int_0^1 x^2 \exp(x)\,dx = \exp(1) - 2$.
:::

## 직관

$\int_0^1 \exp(xy)\,dx$는 원시함수로 바로 구해지지만, $y \ne 0$에서 얻는 식 $(\exp(y) - 1)/y$는 $y = 0$에서 뜻이 없어서 $0$ 근처에서 어떻게 행동하는지가 식만 보아서는 드러나지 않습니다. 적분으로 보면 $y = 0$도 다른 $y$와 다르지 않습니다. 피적분함수 $\exp(xy)$는 직사각형 위에서 연속이고 $y$에 대해 미분가능하므로, 매개변수 적분의 연속과 라이프니츠 적분 규칙이 $G$의 연속과 $G'(0)$을 그대로 줍니다. 그 결과를 식 쪽으로 옮겨 읽은 것이 (2)의 두 극한입니다.

(3)은 그 반대 방향입니다. $y \ne 0$이면 $G$를 식으로 알므로 그 식을 미분하면 적분 기호 아래에서 미분한 $\int_0^1 x\exp(xy)\,dx$가 나옵니다. 한 번 더 하면 $x^2$이 붙은 적분이 나옵니다. 부분적분 대신 "매개변수로 미분하면 $x$가 하나씩 내려온다"를 쓰는 셈입니다.

## 증명

:::idea
$(x, y)$를 $\exp(xy)$로 보내는 함수는 닫힌 직사각형 위에서 연속이고, $x$를 고정하면 $y$에 대한 미분계수가 $x\exp(xy)$이며 이것도 연속이다. 그래서 라이프니츠 적분 규칙을 두 번 쓸 수 있다. 원시함수로 구한 식과 규칙이 준 적분을 맞대면 (2)와 (3)이 나온다.
:::

:::hint
$y \ne 0$이면 $x$를 $\exp(xy)\,y^{-1}$로 보내는 함수의 도함수는 [[chain-rule|연쇄 법칙]]으로 $\exp(xy)$이다.
:::

:::hint
(3)에서는 $0$을 품지 않는 $y$ 둘레의 닫힌구간 $J$를 잡는다. 그 위에서 $G$는 식 $(\exp(y) - 1)\,y^{-1}$과 같고, 그 식은 몫의 법칙으로 미분된다.
:::

:::proof
"직사각형 연속 ($n$)"은 [[continuous-function-on-a-rectangle]]의 번호이고, "라이프니츠 ($n$)"은 [[leibniz-integral-rule]]의 번호이며, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다.

**준비: 세 함수.** $a < b$, $c < d$인 실수에 대하여 $I = [a, b]$, $J = [c, d]$라 하고, $k = 0, 1, 2$마다 $F_k(x, y) = x^k \exp(xy)$로 정한 함수 $F_k : I \times J \to \mathbb{R}$를 생각한다($x^0 = 1$). $F_k$는 연속이다: 직사각형 연속 (2)의 (i), (ii)에 의해 $(x, y)$를 $xy$로 보내는 함수 $m$과 $x^k$로 보내는 함수가 연속이고([[power-function-is-continuous]]의 (1)), [[exponential-function]]의 (2)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $\exp : \mathbb{R} \to \mathbb{R}$는 보통 위상 사이에서 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\exp \circ m$이 연속이며, 다시 직사각형 연속 (2)의 (ii)로 곱 $F_k$가 연속이다. 또 $x \in I$를 고정하면, $y$를 $xy$로 보내는 함수 $J \to \mathbb{R}$는 [[derivative]]의 (1)에 의해 미분가능하고 미분계수가 $x$이므로, [[chain-rule|연쇄 법칙]]의 (2)와 [[exponential-function]]의 (3)에 의해 $y$를 $\exp(xy)$로 보내는 함수는 미분가능하고 그 미분계수는 $x\exp(xy)$이며, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 $y$를 $F_k(x, y)$로 보내는 함수는 미분가능하고 그 미분계수는 $x^{k+1}\exp(xy) = F_{k+1}(x, y)$이다((K…)와 [[power-of-a-real-number]]). 곧 $k = 0, 1$에서 $F = F_k$, $E = F_{k+1}$은 라이프니츠 적분 규칙의 가정을 만족한다.

**1의 증명.** $I = [0, 1]$로 두고 실수 $y$를 고정한다. $J$를 $y$를 품는 닫힌구간 $[y - 1, y + 1]$로 두면 [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 $x$를 $\exp(xy)$로 보내는 함수 $[0, 1] \to \mathbb{R}$는 연속함수이고 리만 적분가능하다. $y = 0$이면 [[exponential-function]]의 (1)에 의해 이 함수는 값이 $1$인 상수함수이고, [[riemann-integral]]의 (5)에 의해 적분은 $1$이다. $y \ne 0$이면 $W(x) = \exp(xy)\,y^{-1}$로 정한 $W : [0, 1] \to \mathbb{R}$는, 준비에서와 같은 까닭(이번에는 $x$를 $yx$로 보내는 함수의 미분계수가 $y$)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 미분가능하고 $W'(x) = y\exp(xy)\,y^{-1} = \exp(xy)$이며, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
\int_0^1 \exp(xy)\,dx &= W(1) - W(0) \\
&= (\exp(y) - 1)\,y^{-1}
\end{aligned}
$$
이다($\exp(0) = 1$).

**2의 증명.** $I = [0, 1]$, $J = [-1, 1]$로 두면 준비에 의해 $F = F_0$, $E = F_1$이 라이프니츠 적분 규칙의 가정을 만족하므로, 라이프니츠 (1), (2)에 의해 $G$는 연속미분가능하고 $G'(y) = \int_0^1 x\exp(xy)\,dx$이다. $y = 0$이면 피적분함수는 $x$이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $G'(0) = 1/2$이다.

(i): [[derivative]]의 진술에 의해 $0$은 $[-1, 1] - \{0\}$의 집적점이다. $G$는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (1)에 의해 $0$에서 연속이고, (1)에 의해 $G(0) = 1$이다. 양수 $\varepsilon$이 주어지면 [[continuous-function]]의 연속의 정의에 의해 $|y| < \delta$인 모든 $y \in [-1, 1]$에서 $|G(y) - 1| < \varepsilon$인 양수 $\delta$가 있다. $y \ne 0$이면 (1)에 의해 $G(y) = (\exp(y) - 1)\,y^{-1}$이므로, [[limit-of-a-function|함수의 극한]]의 수렴의 정의에 의해 (i)의 함수는 $0$에서 $1$로 수렴한다.

(ii): $G'(0) = 1/2$이므로 [[derivative]]의 정의에 의해 $G$의 $0$에서의 차분몫, 곧 $y \in [-1, 1] - \{0\}$에서의 값이 $(G(y) - G(0))\,y^{-1}$인 함수는 $0$에서 $1/2$로 수렴한다. $y \ne 0$이면 (1)과 (K…)에 의해
$$
\begin{aligned}
&\frac{G(y) - G(0)}{y} \\
&\quad = \Bigl(\frac{\exp(y) - 1}{y} - 1\Bigr) y^{-1} \\
&\quad = (\exp(y) - 1 - y)\,y^{-2}
\end{aligned}
$$
이므로 두 함수는 같은 함수이고, (ii)가 성립한다.

**3의 증명.** $y_0$을 $0$이 아닌 실수라 하고, $0 < y_0$이면 $J = [y_0/2, 2y_0]$, $y_0 < 0$이면 $J = [2y_0, y_0/2]$로 둔다. 순서 (8)과 (4)에 의해 두 경우 모두 왼쪽 끝이 오른쪽 끝보다 작고, $y_0 \in J$이며, $J$의 모든 원소는 $y_0$과 부호가 같아 $0$이 아니다. $I = [0, 1]$로 두자. $s(y) = \exp(y) - 1$, $r(y) = y$로 정한 $J$ 위의 함수는 [[exponential-function]]의 (3), [[derivative]]의 (1), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $s' = \exp|_J$, $r' = 1$이다.

첫째 식. 준비에 의해 $F = F_0$, $E = F_1$이 라이프니츠 적분 규칙의 가정을 만족하므로, 라이프니츠 (1)에 의해 $G_0(y) = \int_0^1 \exp(xy)\,dx$로 정한 $G_0 : J \to \mathbb{R}$는 미분가능하고 $G_0'(y) = \int_0^1 x\exp(xy)\,dx$이다. 한편 (1)에 의해 $J$의 모든 $y$에서 $G_0(y) = s(y)\,r(y)^{-1}$이므로 $G_0 = s/r$이고, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)의 몫의 법칙에 의해
$$
\begin{aligned}
G_0'(y) &= \bigl(\exp(y)\,y - (\exp(y) - 1)\bigr) \\
&\qquad \cdot y^{-2} \\
&= \bigl(y\exp(y) - \exp(y) + 1\bigr) \\
&\qquad \cdot y^{-2}
\end{aligned}
$$
이다. 두 값을 $y = y_0$에서 맞대면 첫째 식이다.

둘째 식. 준비에 의해 $F = F_1$, $E = F_2$가 라이프니츠 적분 규칙의 가정을 만족하므로, 라이프니츠 (1)에 의해 $G_1(y) = \int_0^1 x\exp(xy)\,dx$로 정한 $G_1 : J \to \mathbb{R}$는 미분가능하고 $G_1'(y) = \int_0^1 x^2\exp(xy)\,dx$이다. 두 적분은 같은 $J$ 위의 함수이므로, 첫째 식의 계산(라이프니츠 (1)과 몫의 법칙)은 $J$의 모든 $y$에서 $G_1(y) = G_0'(y) = N(y)\,q(y)^{-1}$을 준다. 곧 $G_1 = N/q$이다. 여기서 $N(y) = y\exp(y) - \exp(y) + 1$, $q(y) = y^2$이고, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)과 [[derivative-of-power|거듭제곱 함수의 미분]]에 의해 $N'(y) = \exp(y) + y\exp(y) - \exp(y) = y\exp(y)$, $q'(y) = 2y$이다. 몫의 법칙과 (K…)에 의해
$$
\begin{aligned}
G_1'(y) &= \bigl(y\exp(y)\,y^2 - N(y)\,2y\bigr) \\
&\qquad \cdot y^{-4} \\
&= \bigl(y^2\exp(y) - 2N(y)\bigr)\,y^{-3} \\
&= \bigl(y^2\exp(y) - 2y\exp(y) \\
&\qquad + 2\exp(y) - 2\bigr)\,y^{-3}
\end{aligned}
$$
이다. $y = y_0$에서 맞대면 둘째 식이다. $y_0 = 1$이면 $\exp(1) - \exp(1) + 1 = 1$이고 $\exp(1) - 2\exp(1) + 2\exp(1) - 2 = \exp(1) - 2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y = -1$에서 읽은 두 적분]
(3)에 $y = -1$을 넣으면 $(-1)^{-2} = 1$, $(-1)^{-3} = -1$이므로
$$
\begin{aligned}
&\int_0^1 x\exp(-x)\,dx \\
&\quad = -\exp(-1) - \exp(-1) + 1 \\
&\quad = 1 - 2\exp(-1)
\end{aligned}
$$
이고
$$
\begin{aligned}
&\int_0^1 x^2\exp(-x)\,dx \\
&\quad = -\bigl(\exp(-1) + 2\exp(-1) \\
&\qquad + 2\exp(-1) - 2\bigr) \\
&\quad = 2 - 5\exp(-1)
\end{aligned}
$$
입니다. 둘째 적분의 피적분함수는 모든 $x \in [0, 1]$에서 $0$ 이상이고([[order-properties-of-reals]]의 (5)의 (iii), [[exponential-function]]의 (1)) 연속이어서 적분가능하므로, [[monotonicity-of-the-integral|적분의 단조성]]의 (4)에 의해 $0 \le 2 - 5\exp(-1)$입니다. [[exponential-function]]의 (5)에 의해 $\exp(-1) = \exp(1)^{-1}$이므로, 양변에 양수 $\exp(1)$을 곱하면 $5 \le 2\exp(1)$, 곧 $\exp(1) \ge 5/2$라는 어림이 덤으로 나옵니다.
:::

## 확인 질문

:::check[(2)의 $G'$은 $0$에서 미분가능한가? 그렇다면 미분계수는?]
그렇고, $1/3$입니다. 증명의 준비에서 $F = F_1$, $E = F_2$가 $[0, 1] \times [-1, 1]$ 위에서 라이프니츠 적분 규칙의 가정을 만족하므로, 그 (1)에 의해 $G'(y) = \int_0^1 x\exp(xy)\,dx$는 미분가능하고 $G''(0) = \int_0^1 x^2\,dx = 1/3$입니다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)).
:::

:::check[(1)의 식에서 $y = 2$이면 $\int_0^1 \exp(2x)\,dx$는?]
$(\exp(2) - 1)/2$입니다. $y = 2 \ne 0$이므로 (1)의 둘째 줄을 씁니다.
:::
