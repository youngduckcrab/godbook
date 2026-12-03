---
title: 안정성의 예
title_en: Examples of Stability
aliases: [로지스틱 방정식의 평형점, y′ = −y³ 의 안정성, 감쇠 진동자의 안정성, examples of stability, logistic equation equilibria, stability of y′ = −y³]
kind: proposition
field: ordinary-differential-equations
msc: ["34D20"]
level: undergrad
proof: full
summary: "로지스틱 방정식 y′ = y(2 − y) 에서 2 는 점근 안정이고 0 은 불안정이며 양수에서 출발한 해는 모두 2 로 간다. y′ = −y³ 의 0 은 도함수가 0 인데도 점근 안정이고 y′ = y³ 의 0 은 불안정이다. 감쇠 진동자 y″ + 2y′ + 5y = 0 의 해는 모두 0 으로 가고, 고윳값이 0 뿐인 2 × 2 행렬의 방정식에서는 원점이 불안정할 수 있다. 앞 항목들의 판정을 차례로 쓴다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, real-valued-function, continuously-differentiable, derivative-rules, limit-at-infinity, function-diverges-to-infinity, exponential-function, real-function-space, standard-basis, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-over-a-ring, determinant, trace, characteristic-polynomial-2x2, equilibrium-and-stability, autonomous-scalar-equation, constant-coefficient-linear-equation, matrix-exponential, matrix-exponential-and-jordan-form, constant-coefficient-linear-system, stability-of-linear-systems, stability-of-planar-linear-systems]
sources:
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 로지스틱 방정식 x′ = 0.1x(5 − x) 의 논의 (p.52), Exercise 1.6.5, 1.6.7 (p.55); 2.4.2 소절 Free undamped motion (p.98), 2.4.3 소절 Free damped motion (pp.99–101); 3.5절 Exercise 3.5.1 과 3.5.103 (p.151); 8.2.3 소절 The trouble with centers, Example 8.2.3 (pp.359–360)"
    checked: original
    note: "출처 1.6절(p.52)은 x′ = 0.1x(5 − x) 의 critical point 5 는 stable, 0 은 unstable 이라 하고, 해의 극한이 x(0) > 0 이면 5, x(0) = 0 이면 0, x(0) < 0 이면 DNE 또는 −∞ 라고 기울기장에서 읽는다. (1)은 같은 꼴의 방정식 y′ = y(2 − y) 에서 같은 결론을 앞 항목의 판정으로 보인 것이다. 출처의 'stable' 은 끌어당긴다는 뜻으로 쓰인다. 출처 Exercise 1.6.5(p.55)는 0 < x < 1 에서 양수, 0 과 1 에서 0, 그 밖에서 음수인 f 에 대해 x′ = f(x) 의 critical point 를 분류하고 x(0) = 0.5 인 해의 극한을 구하라고 한다. (1)의 g 는 같은 부호 모양을 갖는다. 출처 Exercise 1.6.7(p.55)은 감염자 수 x 가 x′ 이 x 와 S − x 의 곱에 비례하는 방정식을 따를 때 x(0) > 0 이면 x 의 극한을 묻는다. (1)의 0 < y₀ 인 경우와 같은 꼴의 방정식에서 같은 물음이다. 출처 2.4.3 소절(pp.100–101)은 c > 0 인 질량–용수철 방정식 mx″ + cx′ + kx = 0 의 해가 0 으로 간다고 일반해에서 읽고, 출처 Exercise 3.5.1(p.151)은 그 방정식을 1계 연립으로 바꿔 분류하라고 한다. (3)은 m = 1, c = 2, k = 5 인 경우이다. 출처 2.4.2 소절(p.98)은 감쇠가 없는 운동 mx″ + kx = 0 의 일반해를 A cos(ω₀t) + B sin(ω₀t) 로 적는다. (3)의 y″ + 5y = 0 은 m = 1, k = 5 인 경우이다. 출처 Exercise 3.5.103(p.151)은 x′ = y, y′ = 0 의 벡터장과 그 행동을 묻는다. (4)의 연립 x′ = 0, y′ = x 는 두 좌표의 자리를 바꾼 같은 계이다. 출처 Example 8.2.3(p.360)의 x′ = y, y′ = −x + y³ 은 원점에서 야코비 행렬의 고윳값이 ±i 로 일차 근사가 center 이지만, y ≠ 0 인 점에서 야코비 행렬의 고윳값의 실수부가 양수라 해가 원점에서 멀어진다고 적는다. 일차 근사만으로 판정할 수 없는 예라는 점에서 (2)와 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "6.5절 Stability of fixed points, 식 (6.28)–(6.30)과 Example (p.199), 식 (6.32) (p.200)"
    checked: original
    note: "출처 Example(p.199)은 ẋ = μx³ (6.30)이 μ < 0 이면 asymptotically stable, μ ≤ 0 이면 stable, μ > 0 이면 unstable 이라 적고, 그 앞 문장은 f′(x₀) = 0 이면 선형화한 방정식에서 비선형 방정식의 안정성을 읽을 수 없다는 것을 이 예로 보인다고 한다. (2)는 μ = −1 과 μ = 1 인 경우를 앞 항목의 부호 판정으로 보인 것이다. 출처 (6.32)(p.200)의 ẋ = μx − x² 는 μ = 2 이면 (1)의 방정식 y′ = y(2 − y) 와 같다. 출처는 이 방정식이 μ ≠ 0 에서 'two stable fixed points' 를 갖는다고 적고, (1)은 μ = 2 인 경우에 2 가 점근 안정이고 0 이 불안정임을 보인다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(계승 어림과 (3)의 경계 경우 b = 0, 예시 행렬의 근 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
한 변수 자율 방정식 $y' = g(y)$, 그 최대 해 $u_{y_0}$과 최대 구간 $I_{y_0}$, 평형점과 그 안정·점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이고, $u^+_{y_0}$과 $\omega_{y_0}$은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 것이다. $x' = Ax$와 그 평형점 $0$의 점근 안정은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)의 것이고, 2계 상수계수 방정식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식]]의 것이다. $2 \times 2$ 행렬의 성분은 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$의 순서로 적는다.

1. (로지스틱 방정식) $J = \mathbb{R}$이고 $g(y) = y(2 - y)$라 하자. $g$는 평형점과 점근 안정의 (4)의 가정을 만족하고, 평형점은 $0$과 $2$뿐이다. $2$는 점근 안정이고 $0$은 불안정이다. 또 $0 < y_0$이면 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 들고 $u_{y_0}$은 $\infty$에서 $2$로 수렴한다. $y_0 < 0$이면 $u^+_{y_0}$은 $\omega_{y_0}$에서 $-\infty$로 발산한다.
2. (도함수가 $0$인 평형점) $J = \mathbb{R}$이라 하자. $g(y) = -y^3$이면 평형점은 $0$뿐이고 $0$은 점근 안정이다. $g(y) = y^3$이면 평형점은 $0$뿐이고 $0$은 불안정이다. 두 경우 모두 $g$는 연속미분가능하고 $g'(0) = 0$이다.
3. (감쇠 진동자) $\mathbb{R}$ 위의 방정식 $y'' + 2y' + 5y = 0$의 모든 해는 $\infty$에서 $0$으로 수렴한다. $\mathbb{R}$ 위의 방정식 $y'' + 5y = 0$에는 $\infty$에서 $0$으로 수렴하지 않는 해가 있다.
4. (고윳값이 $0$뿐인 행렬) $A$의 성분이 차례로 $0$, $0$, $1$, $0$이라 하자. 모든 실수 $t$에서 $\exp(tA) = I_2 + tA$이고, $x' = Ax$의 $(a, b)$에서 출발한 해는 $t$에서의 값이 $(a, b + at)$인 곡선이다. $A$의 특성다항식의 복소수 근은 $0$뿐이고, $x' = Ax$의 평형점 $0$은 불안정이다.
:::

:::english
(1) For the logistic equation $y' = y(2 - y)$, the equilibrium $2$ is asymptotically stable, $0$ is unstable, every solution starting at $y_0 > 0$ tends to $2$, and every solution starting at $y_0 < 0$ diverges to $-\infty$ at the right end of its maximal interval. (2) For $y' = -y^3$ the equilibrium $0$ is asymptotically stable, and for $y' = y^3$ it is unstable, although $g'(0) = 0$ in both cases. (3) Every solution of $y'' + 2y' + 5y = 0$ tends to $0$, while $y'' + 5y = 0$ has a solution that does not. (4) For the $2 \times 2$ matrix with a single nonzero entry $1$ in position $(2, 1)$, $\exp(tA) = I_2 + tA$ and the origin of $x' = Ax$ is unstable, although $0$ is the only characteristic root.
:::

## 직관

(1)과 (2)는 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 부호 판정을 그대로 씁니다. 평형점의 양쪽에서 $g$의 부호만 보면 됩니다. (2)는 그 판정이 도함수를 쓰지 않는다는 것이 쓸모 있는 경우입니다. $g(y) = \mp y^3$의 도함수는 $0$에서 $0$이므로, 원점 근처에서 $g$를 일차식 $g'(0)y = 0$으로 바꿔 보면 두 방정식이 같아 보입니다. 그러나 부호를 보면 $-y^3$은 원점 쪽으로, $y^3$은 원점에서 멀어지는 쪽으로 해를 밉니다. 일차 근사가 $0$이면 그것만으로는 안정성을 알 수 없습니다.

(3)은 [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (3)에 수를 넣은 것입니다. 마찰 $2y'$이 있으면 진동이 잦아들고, 마찰이 없으면 $0$이 아닌 해는 같은 진폭의 진동을 영원히 계속합니다.

(4)는 특성다항식의 근의 실수부가 $0$일 때 점근 안정이 깨지는 것에 그치지 않고 불안정까지 될 수 있다는 것을 보입니다. 근이 $0$뿐이어도 행렬을 대각화할 수 없으면 $\exp(tA)$에 $t$가 곱해진 성분이 나타나고, 그 성분이 어떤 해를 한없이 키웁니다.

## 증명

:::proof
**(1)** $g(y) = 2y - y^2$은 다항식이므로 [[derivative-rules|미분 법칙]]에 의해 미분가능하고 $g'(y) = 2 - 2y$는 연속이다. 따라서 $g$는 연속미분가능하고, 평형점과 점근 안정의 (4)의 (v)에 의해 그 가정을 만족한다. $g(y) = 0$인 것은 정확히 $y = 0$이거나 $y = 2$일 때이다. 부호는 두 인수 $y$, $2 - y$의 부호의 곱이므로, $0 < y < 2$이면 $0 < g(y)$이고, $y < 0$이거나 $2 < y$이면 $g(y) < 0$이다.

$r = 2$로 두면 $0 < y < 2$에서 $0 < g(y)$이고 $2 < y < 4$에서 $g(y) < 0$이므로, 자율 방정식의 해의 단조성과 극한의 (5)에 의해 $2$는 점근 안정이다. $0 < y < 2$에서 $0 < g(y)$이므로 같은 항목의 (6)의 (i)에 의해 $0$은 불안정이다.

$0 < y_0$이라 하자. $y_0 = 2$이면 평형점과 점근 안정의 (4)의 (iii)에 의해 $u_2$는 값이 $2$인 상수함수이다. $0 < y_0 < 2$이면 $0 < g(y_0)$이고 $\{z \in \mathbb{R} : y_0 < z,\ g(z) = 0\} = \{2\}$이며 그 하한은 $2$이므로, 자율 방정식의 해의 단조성과 극한의 (2)의 (ii), (iv)에 의해 결론이 나온다. $2 < y_0$이면 $g(y_0) < 0$이고 $\{z \in \mathbb{R} : z < y_0,\ g(z) = 0\} = \{0, 2\}$이며 그 상한은 $2$이므로, 같은 항목의 (4)의 (i)에 의해 결론이 나온다.

$y_0 < 0$이면 $g(y_0) < 0$이고 $y_0$보다 작은 근이 없으며 $J = \mathbb{R}$은 아래로 유계가 아니므로, 같은 항목의 (4)의 (ii)에 의해 결론이 나온다.

**(2)** $g(y) = -y^3$이면 $g$는 다항식이므로 연속미분가능하고 $g'(y) = -3y^2$, $g'(0) = 0$이다. $y^3 = 0$인 것은 정확히 $y = 0$일 때이므로 평형점은 $0$뿐이다. $y < 0$이면 $y^3 < 0$이어서 $0 < g(y)$이고, $0 < y$이면 $g(y) < 0$이다. $r = 1$로 두면 자율 방정식의 해의 단조성과 극한의 (5)에 의해 $0$은 점근 안정이다. $g(y) = y^3$이면 같은 계산으로 연속미분가능하고 $g'(0) = 0$이며 평형점은 $0$뿐이고, $0 < y < 1$에서 $0 < g(y)$이므로 같은 항목의 (6)의 (i)에 의해 $0$은 불안정이다.

**(3)** 첫째 방정식은 평면 선형 연립 방정식의 점근 안정 판정의 (3)에서 $p = 2$, $q = 5$인 것이고 $0 < p$, $0 < q$이므로 모든 해가 $0$으로 수렴한다. 둘째 방정식은 $p = 0$, $q = 5$인 것이고 $0 < p$가 거짓이므로, 같은 (3)에 의해 모든 해가 $0$으로 수렴하지는 않는다.

**(4)** $A^2$의 성분은 차례로 $0 \cdot 0 + 0 \cdot 1$, $0 \cdot 0 + 0 \cdot 0$, $1 \cdot 0 + 0 \cdot 1$, $1 \cdot 0 + 0 \cdot 0$이므로 $A^2 = O$이다. [[matrix-exponential-and-jordan-form|조르당 표준형과 행렬 지수]]의 (3)을 $\lambda = 0$, $N = A$, 자연수 $2$, $c = t$에 쓰면 $\exp(tA) = \exp(0)(I_2 + tA) = I_2 + tA$이다. [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)에 의해 $(a, b)$에서 출발한 해는 $t$에서 $(I_2 + tA)(a, b) = (a, b + at)$이다.

$\det(A - xI_2) = (-x)(-x) - 0 \cdot 1 = x^2$이므로 특성다항식의 복소수 근은 $0$뿐이다. 해 $\varphi_{e_1}(t) = (1, t)$의 노름은 $|t|$ 이상이므로 $0 \le t$에서 유계가 아니다. 평형점과 점근 안정의 (5)의 (ii)에 의해 $0$은 안정이 아니고, 곧 불안정이다.
:::

## 예시와 반례

:::example[로지스틱 방정식에서 2 의 끌림 영역]
(1)에서 점근 안정의 정의 (b)의 $\eta$로는 자율 방정식의 해의 단조성과 극한의 (5)의 $r = 2$를 쓸 수 있습니다. 곧 $|y_0 - 2| < 2$, 다시 말해 $0 < y_0 < 4$에서 출발한 해는 모두 $2$로 갑니다. 그러나 (1)의 마지막 두 문장은 더 많은 것을 말합니다. $4 \le y_0$에서 출발한 해도 $2$로 가고, $2$로 가지 않는 해는 $y_0 \le 0$에서 출발한 것뿐입니다. 점근 안정의 정의는 "어느 거리 안"만 요구하고, 실제로 끌려오는 출발점의 범위는 그보다 넓을 수 있습니다.
:::

:::counterexample[특성다항식이 같아도 안정과 불안정이 갈린다]
(4)의 행렬 대신 성분이 모두 $0$인 행렬 $O$를 쓰면 모든 해는 상수 곡선이어서 원점은 안정이지만 점근 안정은 아닙니다. 두 행렬 모두 특성다항식이 $x^2$이고 근이 $0$뿐인데, 하나는 안정이고 다른 하나는 불안정입니다. 근의 실수부가 $0$인 경우는 근만으로 안정과 불안정이 갈리지 않습니다. [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)는 실수부가 모두 음수인 경우만 판정합니다.
:::

## 확인 질문

:::check[(1)에서 $y_0 = 1$인 해는 순증가하는가? 그 값은 어느 범위에 있는가?]
$0 < 1 < 2$이고 $g(1) = 1 > 0$이며, 위쪽의 첫 근은 $2$입니다. [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (2)의 (iii)에 의해 $0 \le t$이면 $1 \le u_1(t) < 2$이고, $u^+_1$은 순증가입니다.
:::

:::check[(2)의 $y' = -y^3$에서 $y_0 = 1/2$인 해는 $0 \le t$에서 $1/2$보다 커질 수 있는가?]
커질 수 없습니다. $g(1/2) = -1/8 < 0$이고 $1/2$보다 작은 근은 $0$뿐이므로, [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (4)의 (i)에 의해 $0 \le t$이면 $0 < u_{1/2}(t) \le 1/2$이고 $u^+_{1/2}$은 순감소하며 $0$으로 수렴합니다. (2)의 증명이 쓰는 (5)의 끝 문장 $|u_{y_0}(t)| \le |y_0|$($r = 1$)도 같은 어림을 줍니다.
:::
