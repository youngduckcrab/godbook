---
title: 1계 선형 방정식과 적분인자
title_en: First-Order Linear Equations and the Integrating Factor
aliases: [1계 선형 미분방정식, 적분인자, 적분인자법, 지수 성장 방정식, 동차 1계 선형 방정식, first-order linear equation, integrating factor, exponential growth equation]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: 구간 I 위의 연속함수 a, b 에 대하여 y′ = a(x)y + b(x) 의 해는 정확히 적분인자 공식으로 주어지는 함수이고, 초깃값 문제는 x₀ 을 품는 모든 구간에서, 특히 I 전체에서 해를 정확히 하나 가진다. 동차 방정식 y′ = a(x)y 의 해는 C·exp(∫a) 꼴이고 한 점에서 0 이면 영함수이며, 지수 성장 방정식 y′ = ky 의 해는 C·exp(kx) 이다.
requires: [real-number-arithmetic, order-properties-of-reals, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, differentiable-implies-continuous, derivative-rules, chain-rule, derivative-and-monotonicity, oriented-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-second-form, antiderivative-and-integral-of-power, exponential-function, laws-of-exponential-function, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation, ode-integral-solutions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.4절 Linear equations and the integrating factor, 식 (1.3)과 적분인자 (p.40), 식 (1.4) (p.41), Remark 1.4.1 (p.42); 0.2.4 소절 Four fundamental equations (p.13), 연습문제 0.2.1 (p.14); 1.1절 Example 1.1.3 (p.23); 1.6절 Autonomous equations, x′ = k(A − x) 와 그림 1.11 (p.51); 1.2절 Example 1.2.1 (p.29); 1.3.3 소절 Example 1.3.3 (pp.36–37)"
    checked: original
    note: "출처는 1계 선형 방정식을 y′ + p(x)y = f(x) (식 (1.3))로 쓰고, 양변에 r(x) = e^{∫p(x)dx} 를 곱해 왼쪽을 (r(x)y)′ 로 만드는 방법을 적분인자(integrating factor) 방법이라 부른다(p.40). 초깃값 y(x₀) = y₀ 의 해를 정적분으로 쓴 식 (1.4)(p.41)를 주고, Remark 1.4.1(p.42)에서 p, f 가 구간 (a, b) 에서 연속이면 식 (1.4)에서 해가 (a, b) 위에 있고 미분가능하다는 것이 나온다고 적는다. 1.4절은 해의 유일성, 곧 모든 해가 이 꼴이라는 것을 증명하지 않는다. 이 항목은 출처의 p 대신 a = −p 로 y′ = a(x)y + b(x) 꼴을 쓰고, (1)에서 적분인자를 곱한 식과 원래 방정식이 같다는 것을 양방향으로 보여 존재와 유일성을 함께 얻는다. 출처 0.2.4 소절(p.13)은 상수 k > 0 에 대하여 dy/dx = ky 와 dy/dx = −ky 의 일반해가 각각 Ce^{kx}, Ce^{−kx} 라고 적고 증명은 하지 않는다. (5)는 k 를 모든 실수로 두어 두 경우를 함께 진술하고 증명한다. 출처 연습문제 0.2.1(p.14)은 그 일반해가 해임을 확인하라고 하고, Example 1.1.3(p.23)은 k > 0 인 y′ = ky 의 해 Ce^{kx} 를 적분으로 끌어낸다. 예시 '$y' = -2y + 4$, $y(0) = y_0$'과 확인 질문 '$I = \\mathbb{R}$에서 $y' = 3y - 3$, $y(0) = 2$의 해는?'의 방정식은 출처 1.3.3 소절 Example 1.3.3(pp.36–37)의 뉴턴 냉각 법칙 T′ = k(A − T) 와 같은 꼴(상수 계수, 상수 해로의 접근)이고, 출처는 그것을 변수분리로 푼다. 출처 1.6절(p.51)의 x′ = k(A − x) 와 그림 1.11 의 x′ = 0.3(5 − x) 도 같은 꼴이다. 반례 '도함수의 계수가 $0$이 되는 방정식 $xy' = 2y$'는 출처 1.2절 Example 1.2.1(p.29)이 y′ = 1/x 가 xy′ = 1 로 적힐 수 있다고 하며 가리키는 것과 같은 현상(도함수의 계수가 0 이 되는 점)을 다룬다."
  - ref: lebl-basic-analysis
    loc: "6.3.4절 연습문제 6.3.6 (p.252), 6.3.9 (p.253); 5.4.2절 Proposition 5.4.2 (p.209); 6.3.1절 Example 6.3.3 (p.250)"
    checked: original
    note: "출처 연습문제 6.3.6(p.252)은 구간 I, x₀ ∈ I, 연속인 p, q : I → ℝ 에 대하여 y′ + p(x)y = q(x), y(x₀) = y₀ 을 만족하는 미분가능한 f : I → ℝ 가 정확히 하나 있음을 적분인자 공식으로 보이라고 한다. (3)은 그 진술을 a = −p, b = q 로 쓴 것이고, 이 항목은 x₀ 을 품는 모든 부분 구간에서도 진술한다. 출처 Proposition 5.4.2(p.209)는 E′ = E, E(0) = 1 인 함수가 하나뿐이라는 것을 포함하며, (5)의 k = 1 의 경우이다. 출처 Example 6.3.3(p.250)도 f′ = f, f(0) = 1 의 초깃값 문제를 다룬다. 반례 '도함수의 계수가 $0$이 되는 방정식 $xy' = 2y$'는 출처 연습문제 6.3.9(p.253, xy′ = 2y 에서 y(0) = y₀ 이 풀리는 것은 y₀ = 0 일 때뿐)와 같은 방정식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.4절 Finding explicit solutions, 식 (1.37)–(1.40) (pp.13–14); 1.3절 Problem 1.14 (p.12); 1.4절 Problem 1.22 (pp.18–19)"
    checked: original
    note: "출처는 동차 방정식 ẋ = a(t)x 의 해를 x₀A(t, t₀), A(t, s) = exp(∫_s^t a(s)ds) 로(식 (1.37)–(1.38)), 비동차 방정식 ẋ = a(t)x + g(t) 의 해를 x₀A(t, t₀) + ∫_{t₀}^t A(t, s)g(s)ds 로(식 (1.39)–(1.40)) 적고, 직접 계산으로 확인된다고만 한다. 이 항목의 (3)과 (4)의 (ii)는 같은 식이다. 출처는 이 자리(pp.13–14)에서 해가 하나뿐이라는 것을 말하지 않는다. 예시 '$y' = -2y + 4$, $y(0) = y_0$'은 출처 Problem 1.14(p.12, 축전기의 방정식 RQ̇ + Q/C = V₀)와 같은 꼴(상수 계수, 상수 오른쪽)이다. 출처 Problem 1.22(pp.18–19, xy′ + 3x − 2y = 0 을 적분인자 µ(x) 로 풀라)의 동차 부분은 반례 '도함수의 계수가 $0$이 되는 방정식 $xy' = 2y$'의 방정식이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 1단원 진술을 4단원 리우빌 공식이 쓰는 꼴). 자기 검토에서 거짓이던 문장 3건과 넓던 일반화 2건, 메모의 블록 제목 3건을 고쳤다."
added: 2026-12-02
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 연산, 상수함수, 제한은 [[real-valued-function]]의 것이며, 연속과 연속함수는 [[continuous-function]]의 것이다. 미분가능, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이며, 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다. 초깃값 문제와 그 해는 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것이고, 구간 위에서 미분방정식의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이다.

아래에서 $I$는 구간이고 $a$, $b : I \to \mathbb{R}$는 연속함수이며, $x_0 \in I$이다. $F(x, y) = a(x)\,y + b(x)$로 정한 $F : I \times \mathbb{R} \to \mathbb{R}$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 연속이다. 미분방정식
$$
y' = a(x)\,y + b(x)
$$
를 **1계 선형 방정식**(first-order linear equation)이라 하고, $b$가 값이 $0$인 상수함수일 때의 $y' = a(x)\,y$를 **동차**(homogeneous) 방정식이라 한다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $a$는 $I$의 어느 두 점 사이에서도 적분가능하므로
$$
\alpha(x) = \int_{x_0}^{x} a
$$
로 정한 함수 $\alpha : I \to \mathbb{R}$가 있다. $\mu(x) = \exp(-\alpha(x))$로 정한 $\mu : I \to \mathbb{R}$를 이 방정식의 **적분인자**(integrating factor)라 한다.

1. (적분인자) $\alpha$는 미분가능한 함수이고 $\alpha' = a$, $\alpha(x_0) = 0$이다. $\mu$는 미분가능한 함수이고 모든 $x \in I$에서 $0 < \mu(x)$, $\mu'(x) = -a(x)\,\mu(x)$, $\mu(x)\exp(\alpha(x)) = 1$이다. $I'$이 구간이고 $I' \subseteq I$이며 $u : I' \to \mathbb{R}$가 미분가능한 함수이면, 모든 $x \in I'$에서 $u'(x) = a(x)\,u(x) + b(x)$인 것은 정확히 모든 $x \in I'$에서
   $$
   (\mu u)'(x) = \mu(x)\,b(x)
   $$
   일 때이다. 여기서 $\mu u$는 $\mu|_{I'}$과 $u$의 곱이다.
2. (해 전체) $I'$이 구간이고 $I' \subseteq I$라 하자. 함수 $u : I' \to \mathbb{R}$가 $I'$ 위에서 1계 선형 방정식의 해인 것은 정확히 어떤 실수 $C$가 있어 모든 $x \in I'$에서
   $$
   \begin{aligned}
   u(x) &= \exp(\alpha(x))\Bigl(C \\
   &+ \int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt\Bigr)
   \end{aligned}
   $$
   일 때이다. $I'$이 $x_0$을 품지 않아도 된다.
3. (초깃값 문제는 구간 전체에서 해를 하나 가진다) $y_0$을 실수라 하자. $I'$이 구간이고 $x_0 \in I' \subseteq I$이면, $I'$ 위에서 초깃값 문제
   $$
   \begin{aligned}
   &y' = a(x)\,y + b(x), \\
   &y(x_0) = y_0
   \end{aligned}
   $$
   의 해는 정확히 하나 있고, 그것은
   $$
   \begin{aligned}
   u(x) &= \exp(\alpha(x))\Bigl(y_0 \\
   &+ \int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt\Bigr)
   \end{aligned}
   $$
   이다. 특히 $I$ 위의 해가 있고, $I'$ 위의 해는 $I$ 위의 해의 제한이다.
4. (동차 방정식) $I'$이 구간이고 $I' \subseteq I$라 하자.
   - (i) $u : I' \to \mathbb{R}$가 $I'$ 위에서 $y' = a(x)\,y$의 해인 것은 정확히 어떤 실수 $C$가 있어 모든 $x \in I'$에서 $u(x) = C\exp(\alpha(x))$일 때이다.
   - (ii) $u$가 $I'$ 위에서 $y' = a(x)\,y$의 해이면, $I'$의 모든 원소 $x_1$, $x$에서
     $$
     u(x) = u(x_1)\exp\Bigl(\int_{x_1}^{x} a\Bigr)
     $$
     이다.
   - (iii) $u$가 $I'$ 위에서 $y' = a(x)\,y$의 해이고 어떤 $x_1 \in I'$에서 $u(x_1) = 0$이면, $u$는 값이 $0$인 상수함수이다. 그렇지 않으면 $I'$의 모든 $x$에서 $0 < u(x)$이거나, $I'$의 모든 $x$에서 $u(x) < 0$이다.
5. (지수 성장 방정식) $k$가 실수이고 $I = \mathbb{R}$, $a$가 값이 $k$인 상수함수, $b = 0$이라 하자. 구간 $I'$ 위에서 $y' = ky$의 해는 정확히 실수 $C$에 대하여 $u(x) = C\exp(kx)$인 함수이다. $x_0 \in I'$이면 초깃값 문제 $y' = ky$, $y(x_0) = y_0$의 $I'$ 위의 해는 $u(x) = y_0\exp(k(x - x_0))$이다. $k = 0$이면 해는 상수함수이다.
6. (해의 차) $I'$이 구간이고 $I' \subseteq I$이며 $u_1$이 $I'$ 위에서 1계 선형 방정식의 해라 하자. 함수 $u : I' \to \mathbb{R}$가 $I'$ 위에서 1계 선형 방정식의 해인 것은 정확히 $u - u_1$이 $I'$ 위에서 동차 방정식 $y' = a(x)\,y$의 해일 때이다.
:::

:::english
Intervals are as in the entry on intervals; real-valued functions, their operations, constant functions and restrictions are as in the entry on real-valued functions; continuity and continuous functions are as in the entry on continuous functions. Differentiability, differentiable functions and derivatives are as in the entry on derivatives, oriented integrals are as in the entry on oriented integrals, and the exponential function $\exp$ is as in its entry. Initial value problems and their solutions are as in the entry on initial value problems and the integral equation, and solutions of a differential equation on an interval are as in the entry on equations solved by integration.

Throughout, $I$ is an interval, $a$, $b : I \to \mathbb{R}$ are continuous functions, and $x_0 \in I$. The function $F : I \times \mathbb{R} \to \mathbb{R}$ defined by $F(x, y) = a(x)\,y + b(x)$ is continuous by part (2)(i), (ii) of the entry on continuous functions on a closed rectangle. The differential equation
$$
y' = a(x)\,y + b(x)
$$
is called a **first-order linear equation**, and when $b$ is the constant function with value $0$, the equation $y' = a(x)\,y$ is called **homogeneous**. By part (4) of the second form of the fundamental theorem of calculus, $a$ is integrable between any two points of $I$, so there is a function $\alpha : I \to \mathbb{R}$ defined by
$$
\alpha(x) = \int_{x_0}^{x} a.
$$
The function $\mu : I \to \mathbb{R}$ defined by $\mu(x) = \exp(-\alpha(x))$ is called the **integrating factor** of this equation.

1. (The integrating factor) $\alpha$ is a differentiable function with $\alpha' = a$ and $\alpha(x_0) = 0$. $\mu$ is a differentiable function with $0 < \mu(x)$, $\mu'(x) = -a(x)\,\mu(x)$ and $\mu(x)\exp(\alpha(x)) = 1$ for all $x \in I$. If $I'$ is an interval with $I' \subseteq I$ and $u : I' \to \mathbb{R}$ is a differentiable function, then $u'(x) = a(x)\,u(x) + b(x)$ for all $x \in I'$ precisely when, for all $x \in I'$,
   $$
   (\mu u)'(x) = \mu(x)\,b(x).
   $$
   Here $\mu u$ is the product of $\mu|_{I'}$ and $u$.
2. (All solutions) Let $I'$ be an interval with $I' \subseteq I$. A function $u : I' \to \mathbb{R}$ is a solution on $I'$ of the first-order linear equation precisely when there is a real number $C$ such that for all $x \in I'$
   $$
   \begin{aligned}
   u(x) &= \exp(\alpha(x))\Bigl(C \\
   &+ \int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt\Bigr).
   \end{aligned}
   $$
   $I'$ need not contain $x_0$.
3. (The initial value problem has one solution on the whole interval) Let $y_0$ be a real number. If $I'$ is an interval with $x_0 \in I' \subseteq I$, then the initial value problem
   $$
   \begin{aligned}
   &y' = a(x)\,y + b(x), \\
   &y(x_0) = y_0
   \end{aligned}
   $$
   has exactly one solution on $I'$, namely
   $$
   \begin{aligned}
   u(x) &= \exp(\alpha(x))\Bigl(y_0 \\
   &+ \int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt\Bigr).
   \end{aligned}
   $$
   In particular there is a solution on $I$, and the solution on $I'$ is the restriction of the solution on $I$.
4. (The homogeneous equation) Let $I'$ be an interval with $I' \subseteq I$.
   - (i) $u : I' \to \mathbb{R}$ is a solution on $I'$ of $y' = a(x)\,y$ precisely when there is a real number $C$ with $u(x) = C\exp(\alpha(x))$ for all $x \in I'$.
   - (ii) If $u$ is a solution on $I'$ of $y' = a(x)\,y$, then for all elements $x_1$, $x$ of $I'$
     $$
     u(x) = u(x_1)\exp\Bigl(\int_{x_1}^{x} a\Bigr).
     $$
   - (iii) If $u$ is a solution on $I'$ of $y' = a(x)\,y$ and $u(x_1) = 0$ for some $x_1 \in I'$, then $u$ is the constant function with value $0$. Otherwise either $0 < u(x)$ for all $x$ in $I'$ or $u(x) < 0$ for all $x$ in $I'$.
5. (The exponential growth equation) Let $k$ be a real number, $I = \mathbb{R}$, $a$ the constant function with value $k$, and $b = 0$. The solutions of $y' = ky$ on an interval $I'$ are exactly the functions $u(x) = C\exp(kx)$ for real numbers $C$. If $x_0 \in I'$, the solution on $I'$ of the initial value problem $y' = ky$, $y(x_0) = y_0$ is $u(x) = y_0\exp(k(x - x_0))$. If $k = 0$, the solutions are the constant functions.
6. (Differences of solutions) Let $I'$ be an interval with $I' \subseteq I$, and let $u_1$ be a solution on $I'$ of the first-order linear equation. A function $u : I' \to \mathbb{R}$ is a solution on $I'$ of the first-order linear equation precisely when $u - u_1$ is a solution on $I'$ of the homogeneous equation $y' = a(x)\,y$.
:::

## 직관

방정식 $y' = a(x)\,y + b(x)$의 왼쪽 $y' - a(x)\,y$는 그대로는 어떤 함수의 도함수로 보이지 않습니다. 그런데 양변에 $\mu = \exp(-\alpha)$를 곱하면 곱의 법칙에 의해 $\mu y' - a\mu y = (\mu y)'$이 되어, 방정식이 "$\mu y$의 도함수가 $\mu b$"라는 말로 바뀝니다((1)). 이것은 [[ode-integral-solutions|적분으로 푸는 방정식]]이고, 적분 한 번으로 $\mu y$가 상수만큼의 차이로 정해집니다. $\mu$를 곱하는 이 요령 때문에 $\mu$를 적분인자라 부릅니다.

$\mu$는 어디서도 $0$이 아니므로 곱하기 전과 곱한 뒤의 방정식은 같은 해를 갖습니다. 그래서 공식 (2)는 해를 하나 주는 데 그치지 않고 모든 해를 줍니다. 그리고 그 공식은 $a$와 $b$가 연속인 구간 $I$ 전체에서 정해지므로, 초깃값 문제의 해가 $I$ 전체에서 있습니다((3)). [[separable-equation-examples|변수분리형 방정식의 예]]의 $y' = 2xy^2$처럼 오른쪽이 $y$의 제곱을 담으면 해가 유한한 곳에서 끝날 수 있는데, 선형 방정식에서는 그런 일이 없습니다.

동차 방정식의 해 $C\exp(\alpha(x))$는 $C$의 부호를 그대로 지닙니다. 그래서 한 점에서 $0$인 해는 영함수뿐이고((4)의 (iii)), 그렇지 않은 해는 부호를 바꾸지 않습니다. $a$가 상수 $k$이면 $0$이 아닌 해는 $k > 0$일 때 지수적으로 커지고, $k < 0$일 때 지수적으로 작아집니다((5)).

## 증명

:::idea
적분인자 $\mu$는 양수이고 $\mu' = -a\mu$이므로, 곱의 법칙으로 $(\mu u)' = \mu(u' - au)$이다. 따라서 방정식은 $(\mu u)' = \mu b$와 같고, 이것을 적분으로 푼다.
:::

:::hint
$\mu$를 미분할 때는 연쇄법칙과 $\exp' = \exp$를 씁니다.
:::

:::hint
(4)의 (ii)에서는 $\alpha(x) - \alpha(x_1) = \int_{x_1}^x a$와 지수함수의 덧셈 법칙을 씁니다.
:::

:::proof
"순서 성질"은 [[order-properties-of-reals]]의 번호이다.

**(1).** [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리의 둘째 꼴]]의 (4), (6)에 의해 $\alpha$는 미분가능한 함수이고 $\alpha' = a$이며 $\alpha(x_0) = 0$이다. [[exponential-function|지수함수]]의 (3)과 [[chain-rule|연쇄법칙]]의 (2)에 의해 $\mu = \exp \circ (-\alpha)$는 미분가능한 함수이고 $\mu'(x) = \exp(-\alpha(x))\,(-a(x)) = -a(x)\,\mu(x)$이다. 지수함수의 (1)에 의해 $0 < \mu(x)$이고, 지수함수의 (5)에 의해 $\mu(x)\exp(\alpha(x)) = \exp(-\alpha(x))\exp(\alpha(x)) = 1$이다.

$u : I' \to \mathbb{R}$가 미분가능하다고 하자. [[derivative]]의 (2)에 의해 $\mu|_{I'}$은 미분가능하고 도함수는 $\mu'|_{I'}$이므로, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $\mu u$는 미분가능한 함수이고 모든 $x \in I'$에서
$$
\begin{aligned}
(\mu u)'(x) &= \mu(x)\,u'(x) \\
&\qquad - a(x)\,\mu(x)\,u(x) \\
&= \mu(x)\bigl(u'(x) - a(x)\,u(x)\bigr)
\end{aligned}
$$
이다. $u'(x) = a(x)\,u(x) + b(x)$이면 이 값은 $\mu(x)\,b(x)$이다. 거꾸로 $(\mu u)'(x) = \mu(x)\,b(x)$이면 $\mu(x)\bigl(u'(x) - a(x)\,u(x)\bigr) = \mu(x)\,b(x)$이고 $\mu(x) \ne 0$이므로 [[real-number-arithmetic]]의 (K11)에 의해 $u'(x) - a(x)\,u(x) = b(x)$이다.

**(2).** $\mu$는 미분가능하므로 연속이고([[differentiable-implies-continuous|미분가능하면 연속]]의 (2)), $\mu b : I \to \mathbb{R}$는 연속함수의 곱이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속이다. 미적분의 기본정리의 둘째 꼴의 (4)에 의해 $\beta(x) = \int_{x_0}^x \mu b$로 정한 $\beta : I \to \mathbb{R}$는 미분가능한 함수이고 $\beta' = \mu b$이다. 이 $\beta(x)$는 공식의 적분 $\int_{x_0}^{x} \exp(-\alpha(t))\,b(t)\,dt$이다.

$u$가 $I'$ 위의 해라 하자. 해의 정의에 의해 $u$는 미분가능하고 $u'(x) = a(x)\,u(x) + b(x)$이므로, (1)에 의해 모든 $x \in I'$에서 $(\mu u)'(x) = \mu(x)\,b(x) = (\beta|_{I'})'(x)$이다([[derivative]]의 (2)). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 실수 $C$가 있어 모든 $x \in I'$에서 $\mu(x)\,u(x) = \beta(x) + C$이다. 양변에 $\exp(\alpha(x))$를 곱하면 (1)의 $\mu(x)\exp(\alpha(x)) = 1$에 의해 $u(x) = \exp(\alpha(x))\bigl(C + \beta(x)\bigr)$이다.

거꾸로 모든 $x \in I'$에서 $u(x) = \exp(\alpha(x))\bigl(C + \beta(x)\bigr)$라 하자. 연쇄법칙과 지수함수의 (3), [[derivative]]의 (1), (2), 미분의 선형성과 곱·몫의 법칙의 (6)에 의해 $u$는 미분가능한 함수이다. 또 $\mu(x)\,u(x) = C + \beta(x)$이므로 $(\mu u)'(x) = \beta'(x) = \mu(x)\,b(x)$이고, (1)에 의해 모든 $x \in I'$에서 $u'(x) = a(x)\,u(x) + b(x)$이다. $F$의 둘째 변수의 정의역은 $\mathbb{R}$이므로 값의 조건은 저절로 성립하고, $u$는 $I'$ 위의 해이다.

**(3).** $u$가 $I'$ 위의 초깃값 문제의 해이면 (2)의 꼴이고, $x = x_0$을 넣으면 $\alpha(x_0) = 0$, $\beta(x_0) = 0$, $\exp(0) = 1$(지수함수의 (1))에 의해 $y_0 = u(x_0) = C$이다. 따라서 해는 있다면 진술의 $u$뿐이다. 거꾸로 진술의 $u$는 (2)에 의해 $I'$ 위의 해이고 같은 계산으로 $u(x_0) = y_0$이므로 초깃값 문제의 해이다. $I'$ 위의 해와 $I$ 위의 해는 $I'$의 각 점에서 같은 식으로 값이 정해지므로 앞의 것은 뒤의 것의 제한이다([[real-valued-function]]의 (2), (6)).

**(4).** (i) $b = 0$이면 (2)의 적분은 [[oriented-integral]]의 (4)에 의해 $0$이므로 (2)가 (i)이다.

(ii) (i)에 의해 $u(x) = C\exp(\alpha(x))$이다. 미적분의 기본정리의 둘째 꼴의 (1)에 의해 $\alpha(x) - \alpha(x_1) = \int_{x_1}^x a$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
u(x) &= C\exp(\alpha(x_1)) \\
&\qquad \cdot \exp\bigl(\alpha(x) - \alpha(x_1)\bigr) \\
&= u(x_1)\exp\Bigl(\int_{x_1}^{x} a\Bigr)
\end{aligned}
$$
이다.

(iii) (i)의 $C$에서 $u(x) = C\exp(\alpha(x))$이고 $0 < \exp(\alpha(x))$이다. $u(x_1) = 0$이면 [[real-number-arithmetic]]의 (K10)에 의해 $C = 0$이고, 모든 $x$에서 $u(x) = 0$이다. $C \ne 0$이면 순서 성질 (1)의 (iv)에 의해 $0 < C$이거나 $C < 0$이고, 순서 성질 (4)의 (iv)와 (4)의 (i)에 의해 앞의 경우 모든 값이 양수, 뒤의 경우 모든 값이 음수이다.

**(5).** 상수함수는 연속이다([[continuous-function]]의 (4)). $x_0 = 0$으로 두면 [[oriented-integral]]의 (4)에 의해 $\alpha(x) = \int_0^x k\,dt = kx$이므로 (4)의 (i)이 첫 문장이다. $x_0 \in I'$이면 (4)의 (ii)를 $x_1 = x_0$에 쓰고 $\int_{x_0}^x k\,dt = k(x - x_0)$이므로 $u(x) = y_0\exp(k(x - x_0))$이다. $k = 0$이면 $\exp(0) = 1$이므로 $u(x) = C$이다.

**(6).** [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해, $u$가 미분가능한 것은 정확히 $u - u_1$이 미분가능할 때이다($u = (u - u_1) + u_1$). 둘 다 미분가능할 때 모든 $x \in I'$에서
$$
\begin{aligned}
&(u - u_1)'(x) - a(x)\bigl(u(x) - u_1(x)\bigr) \\
&\quad = \bigl(u'(x) - a(x)\,u(x)\bigr) - b(x)
\end{aligned}
$$
이다($u_1'(x) - a(x)\,u_1(x) = b(x)$). 따라서 왼쪽이 $0$인 것은 정확히 $u'(x) = a(x)\,u(x) + b(x)$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y' = -2y + 4$, $y(0) = y_0$]
$I = \mathbb{R}$, $a = -2$, $b = 4$, $x_0 = 0$입니다. $\alpha(x) = -2x$, $\mu(x) = \exp(2x)$이고, [[chain-rule|연쇄법칙]]의 (2)에 의해 $2\exp(2t)$의 도함수는 $4\exp(2t)$이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\int_0^x \exp(2t)\cdot 4\,dt = 2\exp(2x) - 2
$$
입니다. (3)에 의해 실수 전체에서 해가 하나 있고
$$
\begin{aligned}
u(x) &= \exp(-2x) \\
&\qquad \cdot \bigl(y_0 + 2\exp(2x) - 2\bigr) \\
&= 2 + (y_0 - 2)\exp(-2x)
\end{aligned}
$$
입니다. $y_0 = 2$이면 상수 해 $2$이고, 다른 초깃값에서는 해와 $2$의 차가 $(y_0 - 2)\exp(-2x)$로 부호를 바꾸지 않으며((4)의 (iii)과 (6)), $x$가 커지면 그 차가 작아집니다.
:::

:::counterexample[도함수의 계수가 $0$이 되는 방정식 $xy' = 2y$]
$xy' = 2y$는 $x \ne 0$인 곳에서는 $y' = 2x^{-1}y$로 고쳐 쓸 수 있지만, $x = 0$에서 $y'$의 계수가 $0$이 되어 $y' = a(x)\,y + b(x)$ 꼴이 아닙니다. $\mathbb{R}$ 위에서 미분가능하고 모든 $x$에서 $x\,u'(x) = 2u(x)$인 함수 $u$를 해라 부르면, $x = 0$을 넣어 $0 = 2u(0)$이므로 해는 모두 $u(0) = 0$입니다. 그래서 초깃값 $y(0) = 1$인 해는 없습니다. 또 값이 $0$인 상수함수와 $x^2$으로 정한 함수는 둘 다 $u(0) = 0$인 해이므로($x \cdot 2x = 2x^2$), 초깃값 $y(0) = 0$인 해는 하나가 아닙니다. 이 방정식은 $\mathbb{R}$ 위에서 (3)의 꼴로 쓸 수 없어 (3)을 쓸 수 없고, 실제로 (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[$I = \mathbb{R}$에서 $y' = 3y - 3$, $y(0) = 2$의 해는?]
(6)에 의해 상수 해 $1$에 동차 방정식 $y' = 3y$의 해를 더한 것이고, (5)에 의해 $u(x) = 1 + C\exp(3x)$입니다. $u(0) = 2$에서 $C = 1$이므로 $u(x) = 1 + \exp(3x)$입니다. $u'(x) = 3\exp(3x) = 3u(x) - 3$으로 맞습니다.
:::

:::check[동차 방정식 $y' = a(x)\,y$의 두 해 $u$, $v$가 한 점 $x_1$에서 같은 값을 가지면 어떻게 되는가?]
$u - v$는 (6)에 의해(동차 방정식에서 $u_1 = v$로) 동차 방정식의 해이고 $x_1$에서 $0$이므로, (4)의 (iii)에 의해 영함수입니다. 곧 $u = v$입니다.
:::
