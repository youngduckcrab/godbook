---
title: 푸비니 정리의 예
title_en: Examples for Fubini's Theorem
aliases: [반복 적분의 예, 안쪽 적분이 없는 적분가능한 함수, 반복 적분이 있지만 적분가능하지 않은 함수, examples of iterated integrals]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "[0, 1] × [0, 1] 위의 x exp(xy) 의 적분을 y 부터 적분하는 순서로 구해 exp(1) − 2 를 얻는다. x = 0 이고 y 가 유리수인 점에서만 1 인 함수는 적분가능하지만 x = 0 의 단면이 적분가능하지 않고, y 가 유리수이면 2x − 1 이고 아니면 0 인 함수는 한 순서의 반복 적분이 0 이지만 적분가능하지 않다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, rational-and-irrational-numbers, interval, real-valued-function, bounded-function, finite-sum-of-reals, partition-of-an-interval, darboux-sums, lower-and-upper-integrals, riemann-integral, dirichlet-function, changing-finitely-many-values, linearity-of-the-integral, derivative, chain-rule, differentiable-implies-continuous, exponential-function, fundamental-theorem-of-calculus-first-form, antiderivative-and-integral-of-power, integrals-with-logarithm-and-exponential, topological-space, continuous-map, composition-of-continuous-maps, continuity-agrees-with-analysis, continuous-function-on-a-rectangle, finite-double-sum-of-reals, partition-of-a-rectangle, darboux-sums-on-a-rectangle, riemann-integral-on-a-rectangle, integrability-criterion-on-a-rectangle, continuous-functions-on-a-rectangle-are-integrable, continuity-of-parameter-integral, parameter-integral-examples, fubini-theorem-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, Example 10.2.1 과 그 증명 (p.103–104); 10.2.1소절 Exercises, Exercise 10.2.1, Exercise 10.2.4, Exercise 10.2.8, Exercise 10.2.9 (p.107)"
    checked: original
    note: "(1)은 출처 Exercise 10.2.1(p.107: ∫_0^1 ∫_{−1}^1 x e^{xy} dx dy 를 간단히 계산하라)과 같은 피적분함수에서 y 부터 적분하는 순서를 골라 계산하는 같은 발상이고, 이 항목은 직사각형을 [0, 1] × [0, 1] 로 둔다. (2)는 출처 Example 10.2.1(p.103–104: x = 1/2 이고 y 가 유리수이면 1, 아니면 0 인 [0, 1]² 위의 함수는 적분가능하고 적분이 0 이며, ∫_0^1 ∫_0^1 f dx dy = 0 이지만 x = 1/2 의 단면은 적분가능하지 않다)과 같은 발상이고, 이 항목은 선분을 x = 0 에 둔다. 출처의 적분가능성의 증명은 x 방향의 분할 {0, 1/2 − ε, 1/2 + ε, 1} 을 쓰면서 ε < 1/2 이라는 조건을 적지 않는다(p.103). 이 항목은 분할 {0, t, 1} 에서 t = min{ε/2, 1/2} 로 둔다. (2)의 f_1 은 y 마다 x ↦ f_1(x, y) 가 많아야 한 점 x = 0 밖에서 0 이어서 출처 Exercise 10.2.4(p.107: 적분가능하고 y 마다 x ↦ f(x, y) 가 유한 개의 점 밖에서 0 인 함수의 적분은 0)의 가정을 만족하는 함수이다. 출처 Exercise 10.2.9(p.107)도 [0, 1] × [0, 1] 위에서 x, y 가 유리수이고 y = p/q(기약분수)이면 1/q, 아니면 0 인 함수가 적분가능하지만 ∫_0^1 ∫_0^1 f(x, y) dx dy 는 없음을 보이라고 묻는데, 적분가능한 함수의 한 순서의 안쪽 적분이 없을 수 있다는 (2)와 같은 발상이다. (3)은 출처 Exercise 10.2.8(p.107: [−1, 1] × [0, 1] 위에서 y 가 유리수이면 x, 아니면 0 인 함수는 한 순서의 반복 적분만 있고, 푸비니로 적분가능하지 않음을 보여라)과 같은 발상이다. 이 항목은 직사각형을 [0, 1] × [0, 1] 로, 함숫값 x 를 2x − 1 로 옮긴 함수를 쓰고, 적분가능하지 않다는 것을 fubini-theorem-on-a-rectangle 의 (1)의 부등식 사슬로 보인다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, Example 7.2.3, trench_real_analysis.tex:33293–33312; 연습문제 7.2.6, 7.2.7, trench_real_analysis.tex:34104–34141"
    checked: original
    note: "(3)은 Trench 의 Example 7.2.3([0, 1]² 위에서 y 가 유리수이면 2xy, 무리수이면 y 인 함수는 ∫_0^1 f(x, y) dx = y 여서 반복 적분 ∫_0^1 dy ∫_0^1 f dx 가 1/2 이지만 R 위에서 적분가능하지 않다. 적분불가능은 연습문제 7.2.7 로 남긴다)과 같은 발상이다. Trench 의 함수는 y 가 유리수인지에 따라 두 식이 바뀌고 x 쪽 적분이 두 경우에 같아지는 꼴이며, 이 항목의 함수도 같은 꼴이다. 연습문제 7.2.7 b) 는 같은 함수에서 ∫_0^1 (∫̲_0^1 f(x, y) dy) dx 와 ∫_0^1 (∫̄_0^1 f(x, y) dy) dx 를 계산하라고 묻는데, 이 항목의 (3)의 증명이 g_L, g_U 를 구하는 것과 같은 꼴의 계산이다. 연습문제 7.2.6 은 어떤 직사각형 위에서도 적분가능하지 않지만 두 순서의 반복 적분이 모두 (b − a)(d − c) 인 함수를 보이라고 묻는데, 반복 적분이 있어도 적분가능하지 않을 수 있다는 (3)과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 값 exp(1) − 2 와 반례의 하적분·상적분을 다시 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
닫힌 직사각형 위의 연속함수는 [[continuous-function-on-a-rectangle]]의 것이고, 직사각형 위의 하적분·상적분과 적분은 [[riemann-integral-on-a-rectangle]]의 것이며, 반복 적분과 단면 $u_x$, $w_y$, 함수 $g_{\mathrm{L}}$, $g_{\mathrm{U}}$는 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 것이다. 유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 지수함수 $\exp$는 [[exponential-function]]의 것이다. 아래에서 $I = J = [0, 1]$이다.

1. (순서를 골라 계산하기) $F(x, y) = x\exp(xy)$로 정한 $F : I \times J \to \mathbb{R}$는 연속이고
   $$
   \begin{aligned}
   &\int_0^1 \Bigl( \int_0^1 x\exp(xy)\,dy \Bigr)\,dx \\
   &\quad = \exp(1) - 2
   \end{aligned}
   $$
   이다. 따라서 $\int_{I \times J} F = \exp(1) - 2$이고 $\int_0^1 \bigl( \int_0^1 x\exp(xy)\,dx \bigr)\,dy = \exp(1) - 2$이다. 특히 $y \ne 0$에서의 값이 $\bigl(y\exp(y) - \exp(y) + 1\bigr)\,y^{-2}$이고 $y = 0$에서의 값이 $1/2$인 함수 $[0, 1] \to \mathbb{R}$는 리만 적분가능하고 그 적분은 $\exp(1) - 2$이다.
2. (안쪽 적분이 없는 $x$가 있는 적분가능한 함수) $x = 0$이고 $y \in \mathbb{Q}$이면 $f_1(x, y) = 1$, 그 밖의 점에서 $f_1(x, y) = 0$으로 정한 $f_1 : I \times J \to \mathbb{R}$는 리만 적분가능하고 $\int_{I \times J} f_1 = 0$이다. $u_0$는 $[0, 1]$ 위의 디리클레 함수이고 리만 적분가능하지 않으므로 $\int_0^1 \bigl( \int_0^1 f_1(x, y)\,dy \bigr)\,dx$는 정의되지 않는다. $g_{\mathrm{L}}$은 값이 $0$인 상수함수이고, $g_{\mathrm{U}}(0) = 1$이며 $0 < x$에서 $g_{\mathrm{U}}(x) = 0$이다. 모든 $y \in J$에서 $w_y$는 리만 적분가능하고 $\int_0^1 \bigl( \int_0^1 f_1(x, y)\,dx \bigr)\,dy = 0$이다.
3. (반복 적분이 있지만 적분가능하지 않은 함수) $y \in \mathbb{Q}$이면 $f_2(x, y) = 2x - 1$, $y \notin \mathbb{Q}$이면 $f_2(x, y) = 0$으로 정한 $f_2 : I \times J \to \mathbb{R}$는 유계이고, 모든 $y \in J$에서 $w_y$는 리만 적분가능하며 $\int_0^1 \bigl( \int_0^1 f_2(x, y)\,dx \bigr)\,dy = 0$이다. 그러나 $f_2$는 리만 적분가능하지 않다. 또 $u_x$가 리만 적분가능한 것은 정확히 $x = 1/2$일 때이다.
:::

:::english
Continuous functions on a closed rectangle are those of the entry on them, lower and upper integrals and the integral on a rectangle are those of the entry on the Riemann integral on a rectangle, and iterated integrals, the sections $u_x$, $w_y$ and the functions $g_{\mathrm{L}}$, $g_{\mathrm{U}}$ are those of the entry on Fubini's theorem on a rectangle. Rational numbers and $\mathbb{Q}$ are those of the entry on rational and irrational numbers, and the exponential function $\exp$ is that of the entry on it. Below, $I = J = [0, 1]$.

1. (Choosing the order) The function $F : I \times J \to \mathbb{R}$ defined by $F(x, y) = x\exp(xy)$ is continuous, and
   $$
   \begin{aligned}
   &\int_0^1 \Bigl( \int_0^1 x\exp(xy)\,dy \Bigr)\,dx \\
   &\quad = \exp(1) - 2.
   \end{aligned}
   $$
   Hence $\int_{I \times J} F = \exp(1) - 2$ and $\int_0^1 \bigl( \int_0^1 x\exp(xy)\,dx \bigr)\,dy = \exp(1) - 2$. In particular, the function $[0, 1] \to \mathbb{R}$ whose value is $\bigl(y\exp(y) - \exp(y) + 1\bigr)\,y^{-2}$ for $y \ne 0$ and $1/2$ for $y = 0$ is Riemann integrable with integral $\exp(1) - 2$.
2. (An integrable function with no inner integral at some $x$) The function $f_1 : I \times J \to \mathbb{R}$ defined by $f_1(x, y) = 1$ if $x = 0$ and $y \in \mathbb{Q}$, and $f_1(x, y) = 0$ at all other points, is Riemann integrable with $\int_{I \times J} f_1 = 0$. The section $u_0$ is the Dirichlet function on $[0, 1]$ and is not Riemann integrable, so $\int_0^1 \bigl( \int_0^1 f_1(x, y)\,dy \bigr)\,dx$ is not defined. The function $g_{\mathrm{L}}$ is the constant function $0$, while $g_{\mathrm{U}}(0) = 1$ and $g_{\mathrm{U}}(x) = 0$ for $0 < x$. For every $y \in J$ the section $w_y$ is Riemann integrable, and $\int_0^1 \bigl( \int_0^1 f_1(x, y)\,dx \bigr)\,dy = 0$.
3. (An iterated integral exists but the function is not integrable) The function $f_2 : I \times J \to \mathbb{R}$ defined by $f_2(x, y) = 2x - 1$ if $y \in \mathbb{Q}$ and $f_2(x, y) = 0$ if $y \notin \mathbb{Q}$ is bounded, the section $w_y$ is Riemann integrable for every $y \in J$, and $\int_0^1 \bigl( \int_0^1 f_2(x, y)\,dx \bigr)\,dy = 0$. Nevertheless $f_2$ is not Riemann integrable. Moreover, $u_x$ is Riemann integrable exactly when $x = 1/2$.
:::

## 직관

(1)은 푸비니 정리를 계산에 쓰는 방법입니다. 두 순서의 반복 적분이 같으므로 쉬운 쪽을 고릅니다. $x\exp(xy)$를 $y$로 적분하면 $x \ne 0$에서 원시함수가 $\exp(xy)$로 바로 보이지만, $x$로 먼저 적분하면 [[parameter-integral-examples|매개변수 적분의 예]]에서 미분으로 구한 복잡한 식이 나옵니다. 정리는 그 복잡한 식의 적분까지 함께 알려 줍니다.

(2)와 (3)은 정리의 가정과 결론이 어긋나는 두 방향을 보여 줍니다. (2)의 함수는 세로 선분 하나 위에서만 값이 흔들리고, 선분 하나는 넓이가 없으므로 적분에는 영향이 없습니다. 그래도 그 선분의 단면은 적분가능하지 않아서 "단면을 적분한 뒤 다시 적분한다"는 순서는 쓸 수 없고, 정리의 (2)처럼 하적분과 상적분으로 단면을 대신해야 합니다. (3)의 함수는 $x$로 적분하면 $y$가 유리수이든 아니든 $0$이 되어 한 순서의 반복 적분이 있지만, 직사각형 위의 함수로서는 적분가능하지 않습니다. 반복 적분이 있다는 것만으로는 적분가능하다고 할 수 없다는 뜻입니다.

## 증명

:::idea
(1)은 $y$부터 적분하면 원시함수 $\exp(xy)$로 안쪽 적분이 $\exp(x) - 1$이 된다. (2)는 분할 $(\{0, t, 1\}, \{0, 1\})$의 하합이 $0$, 상합이 $t$이다. (3)은 단면이 디리클레 함수의 상수배여서 $g_{\mathrm{L}} \le 0$이고 $g_{\mathrm{U}}$는 $[3/4, 1]$에서 $1/2$ 이상이므로, 푸비니 정리의 (1)의 사슬로 하적분이 상적분보다 작다.
:::

:::hint
(3)에서 $u_x$는 $y$를 $(2x - 1)D(y)$로 보내는 함수이다($D$는 디리클레 함수). [[linearity-of-the-integral|적분의 선형성]]의 (2)는 상수배의 하적분과 상적분을 준다.
:::

:::proof
"푸비니 ($n$)"은 [[fubini-theorem-on-a-rectangle]]의 번호이고, "직사각형 다르부 ($n$)"은 [[darboux-sums-on-a-rectangle]]의 번호이며, "하·상 ($n$)"은 [[lower-and-upper-integrals]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이며, (K…)는 [[real-number-arithmetic]]의 진술이다. $[0, 1]$ 위의 디리클레 함수를 $D$로 쓴다([[dirichlet-function]]).

**1의 증명.** *연속.* [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 $(x, y)$를 $xy$로 보내는 함수 $m$과 $x$로 보내는 함수가 연속이고, [[exponential-function]]의 (2)와 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $\exp$는 보통 위상 사이에서 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\exp \circ m$이 연속이고, 다시 (2)의 (ii)로 곱 $F$가 연속이다.

*안쪽 적분.* $x \in I$를 고정한다. $x = 0$이면 $u_0$는 값이 $0$인 상수함수이므로 [[riemann-integral]]의 (5)에 의해 $\int_0^1 u_0 = 0 = \exp(0) - 1$이다([[exponential-function]]의 (1)). $0 < x$이면 $W(y) = \exp(xy)$로 정한 $W : [0, 1] \to \mathbb{R}$는 [[derivative]]의 (1), [[chain-rule|연쇄 법칙]]의 (2), [[exponential-function]]의 (3)에 의해 미분가능하고 $W'(y) = x\exp(xy)$이며, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속이다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)에 의해 $u_x$는 연속이고 적분가능하므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_0^1 x\exp(xy)\,dy = W(1) - W(0) = \exp(x) - 1$이다.

*바깥 적분.* 그래서 $x$에서의 값이 $\int_0^1 F(x, y)\,dy$인 함수는 $x$를 $\exp(x) - 1$로 보내는 함수이고, [[integrals-with-logarithm-and-exponential|로그와 지수함수의 적분]]의 (2), [[riemann-integral]]의 (5), [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
&\int_0^1 (\exp(x) - 1)\,dx \\
&\quad = (\exp(1) - \exp(0)) - 1 \\
&\quad = \exp(1) - 2
\end{aligned}
$$
이다. 푸비니 (5)에 의해 $\int_{I \times J} F$와 다른 순서의 반복 적분도 이 값이다. 마지막 문장: [[parameter-integral-examples|매개변수 적분의 예]]의 (3)에 의해 $y \ne 0$이면 $\int_0^1 x\exp(xy)\,dx = \bigl(y\exp(y) - \exp(y) + 1\bigr)\,y^{-2}$이고, $y = 0$이면 피적분함수가 $x$이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 값이 $1/2$이다. 곧 그 함수는 $y$에서의 값이 $\int_0^1 F(x, y)\,dx$인 함수이고, 푸비니 (5)의 둘째 반복 적분이 그 적분이다.

**2의 증명.** *적분가능.* $f_1$의 값은 $0$ 또는 $1$이므로 모든 점에서 $0 \le f_1 \le 1$이고, 직사각형 다르부 (1)의 (iv)에 의해 유계이다. 양수 $\varepsilon$이 주어지면 $t = \min\{\varepsilon/2, 1/2\}$로 둔다. 순서 (8)과 [[absolute-value]]의 (10)에 의해 $0 < t \le 1/2 < 1$이고 $t < \varepsilon$이므로, $P = \{0, t, 1\}$, $Q = \{0, 1\}$은 $[0, 1]$의 분할이고 $(P, Q)$는 $I \times J$의 분할이다([[partition-of-a-rectangle]]). 작은 직사각형은 $R_1 = [0, t] \times [0, 1]$과 $R_2 = [t, 1] \times [0, 1]$이고 넓이는 $t$와 $1 - t$이다. $R_1$에서: 모든 점에서 $0 \le f_1$이므로 직사각형 다르부 (1)의 (ii)에 의해 $0 \le m_{1,1}$이고, $(t, 0) \in R_1$에서 $f_1(t, 0) = 0$이므로 (1)의 (i)에 의해 $m_{1,1} \le 0$, 곧 $m_{1,1} = 0$이다. 모든 점에서 $f_1 \le 1$이고 $f_1(0, 0) = 1$($0 \in \mathbb{Q}$)이므로 같은 까닭으로 $M_{1,1} = 1$이다. $R_2$의 점은 $0 < t \le x$이므로 $f_1 = 0$이고 $m_{2,1} = M_{2,1} = 0$이다. 따라서 $L(P, Q, f_1) = 0$이고 $U(P, Q, f_1) = t$이며, $L \le 0 \le U$이고 $U - L = t < \varepsilon$이다. [[integrability-criterion-on-a-rectangle|직사각형 위의 적분가능성 판정]]의 (4)를 $r = 0$으로 쓰면 $f_1$은 적분가능하고 $\int_{I \times J} f_1 = 0$이다.

*단면.* $u_0(y)$는 $y \in \mathbb{Q}$이면 $1$, 아니면 $0$이므로 $u_0 = D$이고, [[dirichlet-function]]의 (4)와 [[riemann-integral]]의 정의에 의해 적분가능하지 않으며 $g_{\mathrm{L}}(0) = 0$, $g_{\mathrm{U}}(0) = 1$이다. $0 < x$이면 $u_x$는 값이 $0$인 상수함수이므로 하·상 (6)에 의해 $g_{\mathrm{L}}(x) = g_{\mathrm{U}}(x) = 0$이다. $y \in J$이면, $y \in \mathbb{Q}$일 때 $w_y$는 $x \ne 0$에서 값이 $0$이므로 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)를 값이 $0$인 상수함수와 $p = 0$에 쓰면 적분가능하고 적분이 $0$이며, $y \notin \mathbb{Q}$일 때 $w_y$는 값이 $0$인 상수함수이다. 그래서 $y$에서의 값이 $\int_0^1 f_1(x, y)\,dx$인 함수는 값이 $0$인 상수함수이고, 그 적분은 $0$이다([[riemann-integral]]의 (5)).

**3의 증명.** *유계.* $0 \le x \le 1$이면 순서 (2), (4)에 의해 $-1 \le 2x - 1 \le 1$이므로 모든 점에서 $|f_2(x, y)| \le 1$이고, 직사각형 다르부 (1)의 (iv)에 의해 $f_2$는 유계이다.

*둘째 순서.* $y \in \mathbb{Q}$이면 $w_y(x) = 2x - 1$이고, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[riemann-integral]]의 (5), [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $w_y$는 적분가능하고 $\int_0^1 (2x - 1)\,dx = 2 \cdot \tfrac{1}{2} - 1 = 0$이다. $y \notin \mathbb{Q}$이면 $w_y$는 값이 $0$인 상수함수이고 적분이 $0$이다. 그래서 $y$에서의 값이 $\int_0^1 f_2(x, y)\,dx$인 함수는 값이 $0$인 상수함수이고 반복 적분은 $0$이다.

*첫째 순서의 단면.* $x \in I$이고 $k = 2x - 1$이면 $u_x(y) = k\,D(y)$이므로 $u_x = kD$이다. [[linearity-of-the-integral|적분의 선형성]]의 (2)와 [[dirichlet-function]]의 (4)($\underline{\int_0^1} D = 0$, $\overline{\int_0^1} D = 1$)에 의해, $0 < k$이면 $g_{\mathrm{L}}(x) = 0$, $g_{\mathrm{U}}(x) = k$이고, $k < 0$이면 $g_{\mathrm{L}}(x) = k$, $g_{\mathrm{U}}(x) = 0$이며, $k = 0$이면 $g_{\mathrm{L}}(x) = g_{\mathrm{U}}(x) = 0$이다. 따라서 $u_x$가 적분가능한 것, 곧 $g_{\mathrm{L}}(x) = g_{\mathrm{U}}(x)$인 것은 정확히 $k = 0$, 곧 $x = 1/2$일 때이다((K…)). 세 경우 모두 $g_{\mathrm{L}}(x) \le 0 \le g_{\mathrm{U}}(x)$이고, $3/4 \le x$이면 $1/2 \le k$이므로 $1/2 \le g_{\mathrm{U}}(x)$이다(순서 (2), (4)).

*적분가능하지 않다.* 하·상 (3)을 $M = 0$으로 쓰면 $\overline{\int_0^1} g_{\mathrm{L}} \le 0$이다. $[0, 1]$의 분할 $P' = \{0, 3/4, 1\}$에서 [[darboux-sums]]의 (1)에 의해 첫째 작은 구간의 하한은 $0$ 이상이고 둘째 작은 구간 $[3/4, 1]$의 하한은 $1/2$ 이상이므로, 순서 (4)와 [[finite-sum-of-reals]]의 정의에 의해 $L(P', g_{\mathrm{U}}) \ge 0 \cdot \tfrac{3}{4} + \tfrac{1}{2} \cdot \tfrac{1}{4} = \tfrac{1}{8}$이고, 하·상 (2)에 의해 $\tfrac{1}{8} \le \underline{\int_0^1} g_{\mathrm{U}}$이다. 푸비니 (1)의 두 사슬에 의해
$$
\begin{aligned}
\underline{\int_{I \times J}} f_2 &\le \underline{\int_0^1} g_{\mathrm{L}} \le \overline{\int_0^1} g_{\mathrm{L}} \le 0, \\
\frac{1}{8} &\le \underline{\int_0^1} g_{\mathrm{U}} \le \overline{\int_0^1} g_{\mathrm{U}} \le \overline{\int_{I \times J}} f_2
\end{aligned}
$$
이므로 순서 (1)의 (v)에 의해 $\underline{\int_{I \times J}} f_2 < \overline{\int_{I \times J}} f_2$이고, [[riemann-integral-on-a-rectangle]]의 정의에 의해 $f_2$는 리만 적분가능하지 않다. $\blacksquare$
:::

## 예시와 반례

:::example[(2)의 함수에서 푸비니 정리의 (2)가 말하는 것]
(2)의 $f_1$은 적분가능하므로 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (2)에 의해 $\int_0^1 g_{\mathrm{L}} = \int_0^1 g_{\mathrm{U}} = 0$이어야 합니다. 실제로 $g_{\mathrm{L}}$은 상수함수 $0$이고, $g_{\mathrm{U}}$는 한 점 $x = 0$에서만 $0$과 다르므로 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)에 의해 적분가능하고 적분이 $0$입니다. 두 함수는 다르지만 적분은 같습니다.
:::

## 확인 질문

:::check[(3)의 $f_2$에서 $\int_0^1 \bigl( \int_0^1 f_2(x, y)\,dy \bigr)\,dx$는 정의되는가?]
정의되지 않습니다. (3)에 의해 $x \ne 1/2$이면 $u_x$가 적분가능하지 않으므로, [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 반복 적분의 정의에 의해 이 기호는 뜻이 없습니다.
:::

:::check[(3)의 $2x - 1$을 $1$로 바꾼 함수, 곧 $y \in \mathbb{Q}$이면 $1$이고 아니면 $0$인 함수 $h : I \times J \to \mathbb{R}$에서 $\int_0^1 \bigl( \int_0^1 h(x, y)\,dx \bigr)\,dy$는 정의되는가?]
정의되지 않습니다. $y$마다 $x$를 $h(x, y)$로 보내는 함수는 상수함수이므로 적분가능하고 그 적분은 $y \in \mathbb{Q}$이면 $1$, 아니면 $0$입니다([[riemann-integral]]의 (5)). 곧 $y$에서의 값이 $\int_0^1 h(x, y)\,dx$인 함수는 디리클레 함수이고, [[dirichlet-function]]의 (4)에 의해 적분가능하지 않으므로 바깥 적분이 없습니다. 안쪽 적분이 모두 있어도 반복 적분이 없을 수 있습니다.
:::
