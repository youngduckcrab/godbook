---
title: 매개변수 적분의 연속
title_en: Continuity of Integrals Depending on a Parameter
aliases: [매개변수가 있는 적분의 연속, 매개변수에 의존하는 적분, 두 단면의 연속, continuity of parameter-dependent integrals, integral depending on a parameter]
kind: theorem
field: real-analysis
msc: ["26A42", "26B05"]
level: undergrad
summary: "닫힌 직사각형 I × J 위의 연속함수 F 는 두 변수에 한꺼번에 고르게 연속이고, 한 변수를 고정한 두 단면은 고르게 연속이며 적분가능하다. y 를 ∫ F(x, y) dx 로 보내는 함수와 x 를 ∫ F(x, y) dy 로 보내는 함수는 고르게 연속이고 적분가능하며, 두 값의 차는 피적분함수의 차의 상계에 구간의 길이를 곱한 것 이하이다."
requires: [set, subset, function, cartesian-product, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, power-of-a-real-number, real-valued-function, continuous-function, continuity-of-sum-and-product, power-function-is-continuous, uniform-continuity, derivative, derivative-rules, derivative-of-power, differentiable-implies-continuous, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, antiderivative-and-integral-of-power, metric-space, metric-space-examples, compact-metric-space-sequences, continuity-in-metric-spaces, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, continuous-function-on-a-rectangle]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: "7.5.4소절 Uniform continuity, Proposition 7.5.12 와 그 앞뒤 문단 (p.291–292); 7.5.6소절 Exercises, Exercise 7.5.2 (p.293), Exercise 7.5.17, Exercise 7.5.18 (p.295)"
    checked: original
    note: "(3)의 G 의 연속은 출처 Proposition 7.5.12(p.292: f : [a, b] × [c, d] → ℝ 가 연속이면 g(y) = ∫_a^b f(x, y) dx 로 정한 g : [c, d] → ℝ 는 연속)와 같은 결론이다. 출처의 증명은 y 를 고정하고, [a, b] × [c, d] 가 콤팩트이므로 f 가 고르게 연속이라는 것(같은 소절의 Theorem 7.5.11 의 내용)으로 |z − y| < δ 이면 모든 x 에서 |f(x, z) − f(x, y)| < ε/(b − a) 인 δ 를 잡아 |g(z) − g(y)| ≤ (b − a)·ε/(b − a) = ε 로 마친다. 이 항목도 같은 길이지만, 최대 거리 d′ 으로 고른 연속을 쓰고((1)), 끝을 '< ε' 로 맞추려고 ε/(2(b − a)) 를 쓰며, 출처의 증명이 따로 적지 않는 'x 를 f(x, y) 로 보내는 함수의 적분가능성'(g 의 정의에 쓰인다)을 (2)로 진술해 증명한다. (2)의 y 단면의 연속, (3)의 어림 부등식과 고른 연속, (4)의 다른 변수로 적분한 함수는 이 항목이 진술에 올린 것이다. Proposition 7.5.12 의 앞 문단(p.291)은 이 조건이 충분하지만 필요하지는 않다고 적고, 뒤 문단(p.292)은 y₀ 에서의 연속을 보려면 [a, b] × [y₀ − ε, y₀ + ε] 에 명제를 쓰면 된다고 적는다. 반례 '단면은 모두 연속이지만 $G$가 $0$에서 연속이 아닌 함수'는 출처 Exercise 7.5.17(p.295: 원점에서 0, 그 밖에서 2xy/(x⁴ + y²) 인 함수는 두 단면이 모두 연속이지만 원점에서 연속이 아니고, g(y) = ∫_0^1 f(x, y) dx 는 y = 0 에서 연속이 아니다)과 같은 발상이고, 두 단면이 연속이지만 함수가 원점에서 연속이 아니라는 부분은 Exercise 7.5.2(p.293, 원점에서 0, 그 밖에서 xy/(x² + y²))와도 같은 발상이다. 출처 Exercise 7.5.18(p.295)은 열린 직사각형 위의 유계 연속함수로 넓힌 판을 묻는데, 이 항목은 싣지 않는다."
  - ref: lebl-basic-analysis-2
    loc: "9.1절 Differentiation under the integral, 첫 문단 (p.65); 9.1.1소절 Exercises, Exercise 9.1.6 (p.69)"
    checked: original
    note: "출처 9.1절의 첫 문단(p.65)은 f 가 닫힌 직사각형 [a, b] × [c, d] 위에서 연속이면 1권의 Proposition 7.5.12 에 의해 g(y) = ∫_a^b f(x, y) dx 가 [c, d] 위에서 연속이라고 적는다. 반례 '단면은 모두 연속이지만 $G$가 $0$에서 연속이 아닌 함수'의 함수는 출처 Exercise 9.1.6(p.69)의 원점 밖에서 xy³/(x² + y²)² 인 함수를 y 로 나누고 2 를 곱한 것과 원점 밖에서 같고, 원시함수로 x 에 대해 적분하는 계산도 같은 꼴이다."
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 첫 문단, trench_real_analysis.tex:33044–33058; 연습문제 7.2.3, trench_real_analysis.tex:34073–34079"
    checked: original
    note: "Trench 7.2절의 첫 문단은 f 가 R = [a, b] × [c, d] 위에서 연속이면 y 마다 f(x, y) 가 x 에 대하여 연속이라 F(y) = ∫_a^b f(x, y) dx 가 있고, f 의 고른 연속에 의해 F 가 연속이며(연습문제 7.2.3) 따라서 [c, d] 위에서 적분가능하다고 적는다. 연습문제 7.2.3 은 F 의 연속을 증명하라고 묻고 Theorem 5.2.14 를 쓰라는 힌트를 단다. (2)와 (3)은 이 문단의 세 사실(단면의 연속, F 의 연속, F 의 적분가능성)을 진술한 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 적분값 재계산, 평균값 점을 모으지 않는 라이프니츠 증명). 독립 검토 없음"
added: 2026-12-01
---

:::statement
닫힌 직사각형 $I \times J$ 위의 연속함수와 $I \times J$ 위의 최대 거리 $d'$은 [[continuous-function-on-a-rectangle]]의 것이다. 실함수의 연속과 연속함수는 [[continuous-function]]의 것이고, 실함수의 고른 연속은 [[uniform-continuity|고른 연속]]의 것이며, 리만 적분가능과 적분 변수를 쓴 적분 $\int_a^b (x\text{에 대한 식})\,dx$는 [[riemann-integral]]의 것이다. 아래에서 $a$, $b$, $c$, $d$는 $a < b$이고 $c < d$인 실수이고, $I = [a, b]$, $J = [c, d]$이며, $F : I \times J \to \mathbb{R}$는 연속함수이다. 이름을 붙인 함수는 모두 [[real-valued-function]]의 (1)에 의해 값으로 정한 함수이다.

1. (두 변수에 한꺼번에 고르게 연속) 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $|x - x'| < \delta$이고 $|y - y'| < \delta$인 모든 $x$, $x' \in I$와 모든 $y$, $y' \in J$에서
   $$
   |F(x, y) - F(x', y')| < \varepsilon
   $$
   이다.
2. (두 단면) 모든 $y \in J$에서, $x$에서의 값이 $F(x, y)$인 함수 $I \to \mathbb{R}$는 고르게 연속이고, 따라서 연속함수이며 리만 적분가능하다. 모든 $x \in I$에서, $y$에서의 값이 $F(x, y)$인 함수 $J \to \mathbb{R}$도 고르게 연속이고, 따라서 연속함수이며 리만 적분가능하다.
3. (첫째 변수로 적분한 함수) (2)에 의해 $J$의 모든 $y$에서 $\int_a^b F(x, y)\,dx$가 정해지므로
   $$
   G(y) = \int_a^b F(x, y)\,dx
   $$
   로 정한 함수 $G : J \to \mathbb{R}$가 있다. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $|y - z| < \delta$인 모든 $y$, $z \in J$에서 모든 $x \in I$에 대하여 $|F(x, y) - F(x, z)| < \varepsilon$이고
   $$
   |G(y) - G(z)| \le \varepsilon\,(b - a)
   $$
   이다. $G$는 고르게 연속이고, 따라서 연속함수이며 리만 적분가능하다.
4. (둘째 변수로 적분한 함수) (2)에 의해 $I$의 모든 $x$에서 $\int_c^d F(x, y)\,dy$가 정해지므로
   $$
   H(x) = \int_c^d F(x, y)\,dy
   $$
   로 정한 함수 $H : I \to \mathbb{R}$가 있다. 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $|x - x'| < \delta$인 모든 $x$, $x' \in I$에서 모든 $y \in J$에 대하여 $|F(x, y) - F(x', y)| < \varepsilon$이고
   $$
   |H(x) - H(x')| \le \varepsilon\,(d - c)
   $$
   이다. $H$는 고르게 연속이고, 따라서 연속함수이며 리만 적분가능하다.
:::

:::english
Continuous functions on the closed rectangle $I \times J$ and the max metric $d'$ on $I \times J$ are those of the entry on continuous functions on a closed rectangle. Continuity and continuous functions for real functions are those of the entry on continuous functions, uniform continuity of real functions is that of the entry on uniform continuity, and Riemann integrability and integrals written with a variable of integration, $\int_a^b (\text{an expression in } x)\,dx$, are those of the entry on the Riemann integral. Below, $a$, $b$, $c$, $d$ are real numbers with $a < b$ and $c < d$, $I = [a, b]$, $J = [c, d]$, and $F : I \times J \to \mathbb{R}$ is a continuous function. Every named function is defined by its values, as in (1) of the entry on real functions.

1. (Uniformly continuous in both variables at once) For every positive $\varepsilon$ there is a positive $\delta$ such that
   $$
   |F(x, y) - F(x', y')| < \varepsilon
   $$
   for all $x$, $x' \in I$ and all $y$, $y' \in J$ with $|x - x'| < \delta$ and $|y - y'| < \delta$.
2. (The two sections) For every $y \in J$, the function $I \to \mathbb{R}$ whose value at $x$ is $F(x, y)$ is uniformly continuous, hence a continuous function and Riemann integrable. For every $x \in I$, the function $J \to \mathbb{R}$ whose value at $y$ is $F(x, y)$ is also uniformly continuous, hence a continuous function and Riemann integrable.
3. (Integrating in the first variable) By (2), $\int_a^b F(x, y)\,dx$ is defined for every $y$ in $J$, so there is a function $G : J \to \mathbb{R}$ defined by
   $$
   G(y) = \int_a^b F(x, y)\,dx.
   $$
   For every positive $\varepsilon$ there is a positive $\delta$ such that, for all $y$, $z \in J$ with $|y - z| < \delta$, we have $|F(x, y) - F(x, z)| < \varepsilon$ for every $x \in I$ and
   $$
   |G(y) - G(z)| \le \varepsilon\,(b - a).
   $$
   The function $G$ is uniformly continuous, hence a continuous function and Riemann integrable.
4. (Integrating in the second variable) By (2), $\int_c^d F(x, y)\,dy$ is defined for every $x$ in $I$, so there is a function $H : I \to \mathbb{R}$ defined by
   $$
   H(x) = \int_c^d F(x, y)\,dy.
   $$
   For every positive $\varepsilon$ there is a positive $\delta$ such that, for all $x$, $x' \in I$ with $|x - x'| < \delta$, we have $|F(x, y) - F(x', y)| < \varepsilon$ for every $y \in J$ and
   $$
   |H(x) - H(x')| \le \varepsilon\,(d - c).
   $$
   The function $H$ is uniformly continuous, hence a continuous function and Riemann integrable.
:::

## 직관

$F$를 직사각형 위에 덮인 지붕의 높이라고 생각합니다. $y$를 하나 정하고 지붕을 가로로 자르면 단면의 높이는 $x$의 함수이고, $G(y)$는 그 단면 아래의 넓이입니다. 이 항목은 자르는 자리 $y$를 조금 옮기면 넓이도 조금만 바뀐다고 말합니다.

까닭은 (1)의 $\delta$가 점마다 따로가 아니라 직사각형 전체에서 하나라는 데 있습니다. $y$와 $z$가 $\delta$보다 가까우면 두 단면의 높이가 **모든** $x$에서 동시에 $\varepsilon$보다 덜 차이 나므로, 넓이의 차는 $\varepsilon$에 밑변의 길이 $b - a$를 곱한 것을 넘지 않습니다. 비유에서 "모든 $x$에서 동시에"가 (3)의 한정 기호 "$\delta$가 있어 … 모든 $x \in I$에 대하여"에 해당합니다.

두 단면이 모두 연속이라는 것만으로는 이 일이 일어난다고 할 수 없습니다. 아래 반례에서는 $y$가 $0$에 가까워질수록 단면 위에 폭이 좁고 높이가 큰 봉우리가 생겨, 단면의 높이는 $x$마다 $0$으로 가는데도 넓이는 $0$으로 가지 않습니다. 이 함수는 원점에서 연속이 아니어서 (1)이 성립하지 않습니다.

## 증명

:::idea
닫힌 직사각형은 최대 거리로 콤팩트 거리공간이므로 $F$는 고르게 연속이고, 그것이 (1)이다. 한 좌표가 같은 두 점에 (1)을 쓰면 두 단면의 고른 연속이 나오고, 같은 $\delta$가 모든 $x$에서 통하므로 함숫값의 범위로 적분을 눌러 $|G(y) - G(z)| \le \varepsilon(b - a)$를 얻는다.
:::

:::hint
$d'((x, y), (x', y'))$는 $|x - x'|$와 $|y - y'|$ 가운데 큰 쪽이다. 두 수가 모두 $\delta$보다 작으면 큰 쪽도 그렇다.
:::

:::hint
$G(y) - G(z)$는 $x$에서의 값이 $F(x, y) - F(x, z)$인 함수의 적분이다. 이 함수의 절댓값이 모든 $x$에서 $\varepsilon$ 이하이면 적분의 절댓값은 얼마 이하인가?
:::

:::proof
"직사각형 연속 ($n$)"은 [[continuous-function-on-a-rectangle]]의 번호이고, "순서 ($n$)"은 [[order-properties-of-reals]]의 번호이며, (K…)는 [[real-number-arithmetic]]의 진술이다.

**1의 증명.** [[metric-space-examples]]의 (5)와 (3)에 의해 $d'$은 $I \times J$의 점 $p = (x, y)$, $q = (x', y')$에서 $d'(p, q) = \max\{|x - x'|, |y - y'|\}$인 거리이고, 같은 항목의 (1)에 의해 $\mathbb{R}$의 보통 거리 $d$는 $d(s, t) = |s - t|$이다. 직사각형 연속 (1)에 의해 $I \times J$의 위상은 $(I \times J, d')$의 거리위상이고, 직사각형 연속 (3)에 의해 그 위상으로 콤팩트 공간이므로 [[compact-metric-space-sequences]]의 머리의 뜻으로 거리공간 $(I \times J, d')$은 콤팩트이다. $F$는 그 위상에서 $\mathbb{R}$의 보통 위상으로 가는 연속함수이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 고른 연속]]의 (1)에 의해 $F : (I \times J, d') \to (\mathbb{R}, d)$는 [[uniformly-continuous-map]]의 뜻으로 고르게 연속이다. 양수 $\varepsilon$이 주어지면, 그 정의에 의해 $d'(p, q) < \delta$인 $I \times J$의 모든 점 $p$, $q$에서 $|F(p) - F(q)| < \varepsilon$인 양수 $\delta$가 있다. $|x - x'| < \delta$이고 $|y - y'| < \delta$이면, [[absolute-value]]의 (10)에 의해 $d'((x, y), (x', y'))$는 이 두 수 가운데 하나이므로 $\delta$보다 작고, 따라서 $|F(x, y) - F(x', y')| < \varepsilon$이다.

**2의 증명.** $y \in J$를 고정하고 $w(x) = F(x, y)$로 정한 $w : I \to \mathbb{R}$를 생각한다. 양수 $\varepsilon$이 주어지면 (1)의 $\delta$를 잡는다. $x$, $x' \in I$이고 $|x - x'| < \delta$이면 [[absolute-value]]의 (2)에 의해 $|y - y| = 0 < \delta$이므로 (1)에 의해 $|w(x) - w(x')| < \varepsilon$이다. 따라서 $w$는 고른 연속의 정의를 만족하고, [[uniform-continuity|고른 연속]]의 (2)에 의해 연속함수이며, $a < b$이므로 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다. $x \in I$를 고정하고 $u(y) = F(x, y)$로 정한 $u : J \to \mathbb{R}$에 대해서는, $y$, $y' \in J$이고 $|y - y'| < \delta$이면 $|x - x| = 0 < \delta$이므로 (1)에 의해 $|u(y) - u(y')| < \varepsilon$이다. 그래서 같은 두 항목과 $c < d$에 의해 $u$는 고르게 연속이고 연속함수이며 리만 적분가능하다.

**3의 증명.** $y \in J$마다 (2)의 함수를 $w_y$로 쓰면 $G(y) = \int_a^b w_y$이다. 양수 $\varepsilon$이 주어지면 (1)의 $\delta$를 잡는다. $y$, $z \in J$이고 $|y - z| < \delta$이면, 모든 $x \in I$에서 $|x - x| = 0 < \delta$이므로 (1)에 의해 $|F(x, y) - F(x, z)| < \varepsilon$이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $w_y - w_z$는 리만 적분가능하고 $\int_a^b (w_y - w_z) = G(y) - G(z)$이다. 모든 $x \in I$에서 $|(w_y - w_z)(x)| < \varepsilon$이므로 $|(w_y - w_z)(x)| \le \varepsilon$이고, [[riemann-integral]]의 (2)의 (iii)을 $B = \varepsilon$으로 쓰면 $|G(y) - G(z)| \le \varepsilon(b - a)$이다.

$G$의 고른 연속: 양수 $\varepsilon$이 주어지면, $0 < b - a$이므로 순서 (4)의 (i), (6)의 (i)에 의해 $\eta = \varepsilon\,(2(b - a))^{-1}$은 양수이다. 앞 문단을 $\eta$에 쓰면 양수 $\delta$가 있어 $|y - z| < \delta$인 모든 $y$, $z \in J$에서 $|G(y) - G(z)| \le \eta(b - a)$이다. (K…)에 의해 $\eta(b - a) = \varepsilon/2$이고 순서 (8)에 의해 $\varepsilon/2 < \varepsilon$이므로 순서 (1)의 (v)에 의해 $|G(y) - G(z)| < \varepsilon$이다. 따라서 $G$는 고르게 연속이고, [[uniform-continuity|고른 연속]]의 (2)에 의해 연속함수이며, $c < d$이므로 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다.

**4의 증명.** $x \in I$마다 (2)의 함수를 $u_x$로 쓰면 $H(x) = \int_c^d u_x$이다. 양수 $\varepsilon$이 주어지면 (1)의 $\delta$를 잡는다. $x$, $x' \in I$이고 $|x - x'| < \delta$이면, 모든 $y \in J$에서 $|y - y| = 0 < \delta$이므로 (1)에 의해 $|F(x, y) - F(x', y)| < \varepsilon$이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $u_x - u_{x'}$은 리만 적분가능하고 $\int_c^d (u_x - u_{x'}) = H(x) - H(x')$이며, [[riemann-integral]]의 (2)의 (iii)을 $[c, d]$ 위에서 $B = \varepsilon$으로 쓰면 $|H(x) - H(x')| \le \varepsilon(d - c)$이다. 고른 연속은 3의 증명의 둘째 문단에서 $b - a$를 $d - c$로, $G$를 $H$로, $y$, $z \in J$를 $x$, $x' \in I$로 바꾸어 그대로 되풀이하면 된다: $\eta = \varepsilon\,(2(d - c))^{-1}$은 양수이고, 앞 문장을 $\eta$에 쓰면 $|x - x'| < \delta$인 모든 $x$, $x' \in I$에서 $|H(x) - H(x')| \le \eta(d - c) = \varepsilon/2 < \varepsilon$이다. 따라서 $H$는 고르게 연속이고, 연속함수이며, $a < b$이므로 리만 적분가능하다(같은 두 항목). $\blacksquare$
:::

## 예시와 반례

:::example[$[0, 1] \times [0, 1]$ 위의 $x + y^2$의 $\delta$]
$I = J = [0, 1]$ 위의 $F(x, y) = x + y^2$은 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)과 (ii)에 의해 연속입니다. 이 함수에서는 (3)의 $\delta$를 직접 적을 수 있습니다. $y$, $z \in [0, 1]$이면 [[triangle-inequality]]의 (1)에 의해 $|y + z| \le |y| + |z| \le 2$이므로, 모든 $x$에서
$$
\begin{aligned}
|F(x, y) - F(x, z)| &= |y + z|\,|y - z| \\
&\le 2\,|y - z|
\end{aligned}
$$
입니다([[absolute-value]]의 (4)). 그래서 양수 $\varepsilon$에 대해 $\delta = \varepsilon/2$로 두면 $|y - z| < \delta$일 때 모든 $x$에서 $|F(x, y) - F(x, z)| < \varepsilon$입니다. 한편 [[linearity-of-the-integral|적분의 선형성]]의 (4), [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3), [[riemann-integral]]의 (5)에 의해
$$
G(y) = \int_0^1 (x + y^2)\,dx = \frac{1}{2} + y^2
$$
이고, 실제로 $|G(y) - G(z)| = |y^2 - z^2| \le 2|y - z|$이어서 (3)의 부등식 $|G(y) - G(z)| \le \varepsilon \cdot 1$과 맞습니다.
:::

:::counterexample[단면은 모두 연속이지만 $G$가 $0$에서 연속이 아닌 함수]
$I = J = [0, 1]$ 위에서 $(x, y) \ne (0, 0)$이면
$$
f(x, y) = 2xy^2\bigl((x^2 + y^2)^2\bigr)^{-1}
$$
이고 $f(0, 0) = 0$인 함수를 봅니다. $(x, y) \ne (0, 0)$이면 [[order-properties-of-reals]]의 (5)에 의해 $0 < x^2 + y^2$이므로 이 식은 정해집니다.

두 단면은 연속입니다. $0 < y$이면 $x$에서의 값이 $f(x, y)$인 함수 $[0, 1] \to \mathbb{R}$는 거듭제곱 함수와 상수함수의 합과 곱을 $0$이 되지 않는 함수 $(x^2 + y^2)^2$으로 나눈 것이므로 [[power-function-is-continuous]]의 (1), [[continuous-function]]의 (4), (5), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고, $y = 0$이면 $0 < x$에서 $f(x, 0) = 0$이고 $f(0, 0) = 0$이므로 값이 $0$인 상수함수입니다. $0 < x$이면 $y$에서의 값이 $f(x, y)$인 함수는 같은 까닭으로 연속이고, $x = 0$이면 $0 < y$에서 $f(0, y) = 0$이므로 상수함수입니다.

$G$를 계산합니다. $G(0) = \int_0^1 0\,dx = 0$입니다([[riemann-integral]]의 (5)). $0 < y$이면 $g(x) = x^2 + y^2$으로 정한 $g : [0, 1] \to \mathbb{R}$는 [[derivative-of-power|거듭제곱 함수의 미분]]의 (1), (2), [[derivative]]의 (1), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $g'(x) = 2x$이며 $0 < g(x)$입니다. 같은 항목의 (6)의 역수와 상수배로 $W(x) = -y^2 g(x)^{-1}$은 미분가능하고
$$
\begin{aligned}
W'(x) &= -y^2 \cdot \bigl(-2x\,(g(x)^2)^{-1}\bigr) \\
&= f(x, y)
\end{aligned}
$$
이며, [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $W$는 연속입니다. 앞 문단에서 $x$에서의 값이 $f(x, y)$인 함수는 연속이므로 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 적분가능하고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
G(y) &= W(1) - W(0) \\
&= -\frac{y^2}{1 + y^2} + 1 = \frac{1}{1 + y^2}
\end{aligned}
$$
입니다. $0 < y \le 1$이면 $1 + y^2 \le 2$이므로 $G(y) \ge 1/2$이고, $|G(y) - G(0)| \ge 1/2$입니다. 그래서 $\varepsilon = 1/2$에 대해 어떤 양수 $\delta$도 [[continuous-function]]의 연속의 정의를 만족하지 않고($y = \min\{\delta/2, 1\}$을 보면 됩니다), $G$는 $0$에서 연속이 아닙니다.

이 $f$에 이 항목을 쓸 수 없는 까닭은 $f$가 원점에서 연속이 아니라는 것입니다. $0 < t \le 1$이면 $f(t, t) = 2t^3 (4t^4)^{-1} = (2t)^{-1} \ge 1/2$입니다. 양수 $\delta$가 주어지면 $t = \min\{\delta/2, 1\}$에서 $d'((t, t), (0, 0)) = t < \delta$인데 $|f(t, t) - f(0, 0)| \ge 1/2$이므로, [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (1)과 [[continuity-in-metric-spaces]]의 (1), (2)에 의해 $f$는 원점에서 연속이 아니고 연속함수가 아닙니다. 단면 위에서 보면, $0 < y$인 단면에는 $x = y$에서 높이가 $(2y)^{-1}$인 봉우리가 있고, $y$가 작아질수록 봉우리는 좁고 높아져 넓이가 $1/2$ 아래로 내려가지 않습니다.
:::

## 확인 질문

:::check[$[0, 1] \times [0, 2]$ 위의 $F(x, y) = xy$에 대해 $G(y) = \int_0^1 F(x, y)\,dx$와 $H(x) = \int_0^2 F(x, y)\,dy$는?]
[[linearity-of-the-integral|적분의 선형성]]의 (4)의 상수배와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)에 의해 $G(y) = y \int_0^1 x\,dx = y/2$이고 $H(x) = x \int_0^2 y\,dy = 2x$입니다. 둘 다 일차함수여서 연속이고, (3)과 (4)의 결론과 맞습니다.
:::

:::check[$\varphi : [a, b] \to \mathbb{R}$가 연속함수이고 $F(x, y) = \varphi(x)$이면 $G$는 어떤 함수인가?]
[[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)에 의해 $F$는 연속입니다. 모든 $y \in J$에서 $x$에서의 값이 $F(x, y)$인 함수는 $\varphi$ 자신이므로 $G(y) = \int_a^b \varphi$이고, $G$는 값이 $\int_a^b \varphi$인 상수함수입니다.
:::
