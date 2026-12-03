---
title: 변수분리형 방정식
title_en: Separable Equations
aliases: [변수분리, 변수분리법, 분리형 미분방정식, separable equation, separation of variables]
kind: theorem
field: ordinary-differential-equations
msc: ["34A05"]
level: undergrad
summary: 연속함수 f, g 로 된 방정식 y′ = f(x)g(y) 에서 g 가 0 이 아니면, 해는 정확히 G(y(x)) = A(x) + C (G 는 1/g 의, A 는 f 의 원시함수)를 만족하는 함수이다. 초깃값 문제의 해가 있는 구간을 정확히 정하고 그 위의 해가 하나뿐임을 보이며, g 의 근에서는 상수 해가 있다는 것, g(y₀) ≠ 0 이면 해가 x₀ 가까이에서 있고 하나뿐이라는 것을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, function-composition, real-valued-function, continuous-function, continuity-of-sum-and-product, intermediate-value-theorem, derivative, differentiable-implies-continuous, derivative-rules, chain-rule, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, continuously-differentiable, oriented-integral, fundamental-theorem-of-calculus-second-form, antiderivative-and-integral-of-power, power-of-a-real-number, natural-logarithm, exponential-function, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation, ode-integral-solutions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.3.1 소절 Separable equations (p.33–34), 1.3.2 소절 Implicit solutions의 singular solutions 문단 (p.35)"
    checked: original
    note: "출처는 y′ = f(x)g(y) 로 쓸 수 있는 방정식을 separable 이라 부르고(p.33), dy/g(y) = f(x)dx 의 양변을 적분해 ∫dy/g(y) = ∫f(x)dx + C 를 얻는다. 더 엄밀하게 하려고 (1/g(y))y′ = f(x) 의 양변을 x 로 적분하고 왼쪽에 치환적분을 쓴다(p.34). 이 대목(pp.33–34)은 방법을 설명할 뿐 정리로 진술하지 않고, g(y) ≠ 0 인 범위, 적분한 식을 y 에 대해 푸는 것(역함수의 존재와 미분가능), 해가 있는 구간을 말하지 않는다. 예에서는 'y = 0 is a solution … assume y ≠ 0'(Example 1.3.1, p.33)처럼 g 의 근을 따로 다룬다. 이 항목은 치환적분 대신 연쇄법칙 하나로 (1)의 (ii)를 양방향으로 보이고, 역함수의 미분으로 y 에 대해 풀며, (1)의 (iii)에서 해가 있는 구간을 정확히 정한다. (2)의 상수 해는 출처의 Example 1.3.1(p.33, y′ = xy 의 해 y = 0)과 'singular solutions'(p.35, 0 으로 나누어 생기는 y = 0 같은 해)와 같은 것이다. 이 대목은 f, g 의 연속을 적지 않는다. 예시 '$y' = 3x^2 \\exp(-y)$, $y(0) = 0$'은 출처 연습문제 1.3.9(p.38, y′ = xe^{−y}, y(0) = 1 의 explicit solution), 연습문제 1.3.10(p.38, xy′ = e^{−y}, y(1) = 1 의 explicit solution)과 같은 꼴의 방정식이다. 확인 질문 '$\\mathbb{R}$ 위의 $y' = \\exp(y)$, $y(0) = 0$의 해가 있는 가장 큰 구간과 해는?'의 방정식은 출처 연습문제 1.1.12(p.26)의 둘째 방정식 y′ = e^y 와 같다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절 First order autonomous equations, 식 (1.20)–(1.25) (p.9), (1.30)–(1.31) (p.10), Problem 1.11 (pp.11–12), Problem 1.12 (p.12)"
    checked: original
    note: "출처는 자율 방정식 ẋ = f(x) 에서 f(x₀) ≠ 0 이면 F(x) = ∫_{x₀}^{x} dy/f(y) 로 모든 해가 F(x(t)) = t 를 만족하고 F 가 x₀ 근처에서 순단조라 역함수로 유일한 해를 얻는다고 적으며(식 (1.21)–(1.22), p.9), 해가 정의되는 구간의 끝을 극한으로 적는다(식 (1.23)–(1.25)). f(x₀) = 0 이면 상수 해가 있고 그것이 하나뿐인지를 묻는다(식 (1.30)–(1.31), p.10). 일반 변수분리형 ẋ = f(x)g(t) 는 f, g ∈ C¹ 을 가정한 Problem 1.11(pp.11–12, f(x₀) ≠ 0 이면 국소적으로 유일한 해가 있음을 보이고 음함수 꼴의 공식을 주라)로 남긴다. 출처는 변수 이름이 이 항목과 반대(출처의 f 가 상태 변수의 함수)이다. 이 항목의 (4)는 그 Problem 의 결론을 f, g 의 연속만으로 진술한 것이고((4)의 (ii)는 초깃값이 J 의 끝이 아니라고 가정한다), (1)의 (iii)은 극한 대신 집합 I* 로 해가 있는 구간을 정한다. 예시 '$y' = 3x^2 \\exp(-y)$, $y(0) = 0$'은 출처 Problem 1.12 (iii)(p.12, ẋ = sin(t)eˣ)과 같은 꼴(시각의 함수와 상태의 지수함수의 곱)의 방정식이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 1단원 진술을 4단원 리우빌 공식이 쓰는 꼴). 자기 검토에서 거짓이던 문장 3건과 넓던 일반화 2건, 메모의 블록 제목 3건을 고쳤다."
added: 2026-12-02
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 연산, 상수함수, 제한은 [[real-valued-function]]의 것이며, 연속과 연속함수는 [[continuous-function]]의 것이다. 미분가능, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 원시함수는 [[antiderivative-and-integral-of-power]]의 것이며, 순증가, 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이고 순단조는 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 것이다. 방향 있는 적분과 "$\alpha$와 $\beta$ 사이"는 [[oriented-integral]]의 것이다. 초깃값 문제와 그 해는 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것이고, 구간 위에서 미분방정식의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이다.

아래에서 $I$, $J$는 구간이고 $f : I \to \mathbb{R}$, $g : J \to \mathbb{R}$는 연속함수이다. $F(x, y) = f(x)\,g(y)$로 정한 $F : I \times J \to \mathbb{R}$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i), (ii)에 의해 연속이다. 미분방정식
$$
y' = f(x)\,g(y)
$$
를 **변수분리형 방정식**(separable equation)이라 한다. 원시함수 $A : I \to \mathbb{R}$를 갖는다는 것은 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해 늘 성립한다.

1. ($g$가 $0$이 아닐 때) $J$의 모든 $y$에서 $g(y) \ne 0$이라 하자.
   - (i) ($1/g$의 원시함수와 그 역함수) $1/g : J \to \mathbb{R}$는 연속함수이고 원시함수를 갖는다. $G : J \to \mathbb{R}$를 $1/g$의 원시함수 하나라 하자. $J$의 모든 $y$에서 $0 < g(y)$이거나 $J$의 모든 $y$에서 $g(y) < 0$이고, 앞의 경우 $G$는 순증가, 뒤의 경우 순감소이다. $K = G(J)$는 구간이고, $G : J \to K$는 전단사이며 그 역함수 $H : K \to J$는 연속미분가능하고 모든 $z \in K$에서 $H'(z) = g(H(z))$이다.
   - (ii) (해의 판정) $A : I \to \mathbb{R}$를 $f$의 원시함수 하나라 하자. $I'$이 구간이고 $I' \subseteq I$이며 $u : I' \to \mathbb{R}$라 하자. $u$가 $I'$ 위에서 변수분리형 방정식의 해인 것은 정확히, 모든 $x \in I'$에서 $u(x) \in J$이고 어떤 실수 $C$가 있어 모든 $x \in I'$에서
     $$
     G(u(x)) = A(x) + C
     $$
     일 때이다. 이때 모든 $x \in I'$에서 $A(x) + C \in K$이고 $u(x) = H(A(x) + C)$이다.
   - (iii) (초깃값 문제의 해가 있는 구간) $x_0 \in I$, $y_0 \in J$라 하고 $\Phi(x) = G(y_0) + \int_{x_0}^{x} f$로 정한 $\Phi : I \to \mathbb{R}$와
     $$
     \begin{aligned}
     I^* = \{x \in I :{}& x_0\text{과 } x \\
     &\text{ 사이의} \\
     &\text{모든 } t\text{에서} \\
     &\Phi(t) \in K\}
     \end{aligned}
     $$
     를 생각한다. 그러면 $x_0 \in I^*$이고, $I^*$가 서로 다른 두 원소를 가지면 $I^*$는 구간이다. $I'$이 구간이고 $x_0 \in I' \subseteq I$이면, $I'$ 위에서 초깃값 문제 $y' = f(x)\,g(y)$, $y(x_0) = y_0$의 해가 있는 것은 정확히 $I' \subseteq I^*$일 때이고, 그때 해는 하나뿐이며 모든 $x \in I'$에서 $u(x) = H(\Phi(x))$이다. 따라서 $I^*$가 구간이면 $I^*$ 위의 해가 있고 $x_0$을 품는 구간 위의 해는 모두 그것의 제한이며, $I^* = \{x_0\}$이면 어느 구간 위에서도 해가 없다.
   - (iv) (끝점이 아닌 초깃값) (iii)에서 $y_0$이 $J$의 가장 큰 원소도 가장 작은 원소도 아니면, 양의 실수 $\delta$가 있어 $x \in I$이고 $|x - x_0| < \delta$인 모든 $x$가 $I^*$에 든다. 특히 $I^*$는 서로 다른 두 원소를 가지므로 구간이다.
2. ($g$의 근에서의 상수 해) $c \in J$이고 $g(c) = 0$이면, $I$에 포함되는 모든 구간 $I'$ 위에서 값이 $c$인 상수함수는 변수분리형 방정식의 해이다. 따라서 $x_0 \in I'$이면 그것은 $I'$ 위에서 초깃값 문제 $y' = f(x)\,g(y)$, $y(x_0) = c$의 해이다.
3. ($g$가 $0$이 아닌 작은 구간) $J_0$이 구간이고 $J_0 \subseteq J$이며 $J_0$의 모든 $y$에서 $g(y) \ne 0$이라 하자. 함수 $u : I' \to \mathbb{R}$가 $I'$ 위에서 방정식 $y' = f(x)\,g|_{J_0}(y)$의 해인 것은 정확히 $u$가 $I'$ 위에서 변수분리형 방정식 $y' = f(x)\,g(y)$의 해이고 그 값이 모두 $J_0$에 들 때이다. 따라서 값이 $J_0$에 드는 해에는 $g$ 자리에 $g|_{J_0}$을 넣은 (1)이 성립하고, 초깃값 문제도 같다.
4. ($g(y_0) \ne 0$인 초깃값) $x_0 \in I$, $y_0 \in J$이고 $g(y_0) \ne 0$이라 하자.
   - (i) (가까이에서 하나뿐) $I'$이 구간이고 $x_0 \in I' \subseteq I$이며 $u$, $v$가 $I'$ 위에서 초깃값 문제 $y' = f(x)\,g(y)$, $y(x_0) = y_0$의 해이면, 구간 $I''$이 있어 $x_0 \in I'' \subseteq I'$이고 $I''$ 위에서 $u = v$이다.
   - (ii) (가까이에서 있다) $y_0$이 $J$의 가장 큰 원소도 가장 작은 원소도 아니면, $x_0$을 품는 어떤 구간 $I'' \subseteq I$ 위에서 이 초깃값 문제의 해가 있다.
:::

:::english
Intervals are as in the entry on intervals; real-valued functions, their operations, constant functions and restrictions are as in the entry on real-valued functions; continuity and continuous functions are as in the entry on continuous functions. Differentiability, differentiable functions and derivatives are as in the entry on derivatives, antiderivatives are as in the corresponding entry, strictly increasing and strictly decreasing are as in the entry on derivatives and monotonicity, and strictly monotone is as in the entry on inverses of strictly monotone functions. Oriented integrals and "between $\alpha$ and $\beta$" are as in the entry on oriented integrals. Initial value problems and their solutions are as in the entry on initial value problems and the integral equation, and solutions of a differential equation on an interval are as in the entry on equations solved by integration.

Throughout, $I$ and $J$ are intervals and $f : I \to \mathbb{R}$, $g : J \to \mathbb{R}$ are continuous functions. The function $F : I \times J \to \mathbb{R}$ defined by $F(x, y) = f(x)\,g(y)$ is continuous by part (2)(i), (ii) of the entry on continuous functions on a closed rectangle. The differential equation
$$
y' = f(x)\,g(y)
$$
is called a **separable equation**. By part (2) of the entry on antiderivatives, $f$ always has an antiderivative $A : I \to \mathbb{R}$.

1. (When $g$ does not vanish) Suppose $g(y) \ne 0$ for all $y$ in $J$.
   - (i) (An antiderivative of $1/g$ and its inverse) $1/g : J \to \mathbb{R}$ is a continuous function and has an antiderivative. Let $G : J \to \mathbb{R}$ be an antiderivative of $1/g$. Either $0 < g(y)$ for all $y$ in $J$, or $g(y) < 0$ for all $y$ in $J$; in the first case $G$ is strictly increasing, in the second strictly decreasing. $K = G(J)$ is an interval, $G : J \to K$ is a bijection, and its inverse $H : K \to J$ is continuously differentiable with $H'(z) = g(H(z))$ for all $z \in K$.
   - (ii) (Characterizing solutions) Let $A : I \to \mathbb{R}$ be an antiderivative of $f$. Let $I'$ be an interval with $I' \subseteq I$ and let $u : I' \to \mathbb{R}$. Then $u$ is a solution on $I'$ of the separable equation precisely when $u(x) \in J$ for all $x \in I'$ and there is a real number $C$ such that for all $x \in I'$
     $$
     G(u(x)) = A(x) + C.
     $$
     In that case $A(x) + C \in K$ and $u(x) = H(A(x) + C)$ for all $x \in I'$.
   - (iii) (The interval where the initial value problem has a solution) Let $x_0 \in I$ and $y_0 \in J$, let $\Phi : I \to \mathbb{R}$ be defined by $\Phi(x) = G(y_0) + \int_{x_0}^{x} f$, and consider
     $$
     \begin{aligned}
     I^* = \{x \in I :{}& \Phi(t) \in K \text{ for} \\
     &\text{every } t \\
     &\text{ between} \\
     &x_0 \text{ and } x\}.
     \end{aligned}
     $$
     Then $x_0 \in I^*$, and if $I^*$ has two distinct elements, then $I^*$ is an interval. If $I'$ is an interval with $x_0 \in I' \subseteq I$, then the initial value problem $y' = f(x)\,g(y)$, $y(x_0) = y_0$ has a solution on $I'$ precisely when $I' \subseteq I^*$; in that case the solution is unique and $u(x) = H(\Phi(x))$ for all $x \in I'$. Hence if $I^*$ is an interval, there is a solution on $I^*$ and every solution on an interval containing $x_0$ is a restriction of it; if $I^* = \{x_0\}$, there is no solution on any interval.
   - (iv) (An initial value that is not an endpoint) In (iii), if $y_0$ is neither the largest nor the smallest element of $J$, then there is a positive real number $\delta$ such that every $x \in I$ with $|x - x_0| < \delta$ lies in $I^*$. In particular $I^*$ has two distinct elements and is therefore an interval.
2. (Constant solutions at zeros of $g$) If $c \in J$ and $g(c) = 0$, then on every interval $I' \subseteq I$ the constant function with value $c$ is a solution of the separable equation. Hence if $x_0 \in I'$, it is a solution on $I'$ of the initial value problem $y' = f(x)\,g(y)$, $y(x_0) = c$.
3. (A smaller interval on which $g$ does not vanish) Let $J_0$ be an interval with $J_0 \subseteq J$ and $g(y) \ne 0$ for all $y$ in $J_0$. A function $u : I' \to \mathbb{R}$ is a solution on $I'$ of the equation $y' = f(x)\,g|_{J_0}(y)$ precisely when $u$ is a solution on $I'$ of the separable equation $y' = f(x)\,g(y)$ and all its values lie in $J_0$. Hence (1), with $g|_{J_0}$ in place of $g$, holds for solutions with values in $J_0$, and likewise for initial value problems.
4. (Initial values with $g(y_0) \ne 0$) Let $x_0 \in I$, $y_0 \in J$ and $g(y_0) \ne 0$.
   - (i) (Unique nearby) If $I'$ is an interval with $x_0 \in I' \subseteq I$ and $u$, $v$ are solutions on $I'$ of the initial value problem $y' = f(x)\,g(y)$, $y(x_0) = y_0$, then there is an interval $I''$ with $x_0 \in I'' \subseteq I'$ such that $u = v$ on $I''$.
   - (ii) (Existence nearby) If $y_0$ is neither the largest nor the smallest element of $J$, then this initial value problem has a solution on some interval $I'' \subseteq I$ containing $x_0$.
:::

## 직관

$y' = f(x)\,g(y)$의 양변을 $g(y)$로 나누면 왼쪽은 $y$만의, 오른쪽은 $x$만의 식이 됩니다. $G$가 $1/g$의 원시함수이면 연쇄법칙에 의해 $\bigl(G(y(x))\bigr)' = y'(x)/g(y(x))$이므로, 방정식은 "$G \circ y$의 도함수가 $f$"라는 말이 되고, [[ode-integral-solutions|적분으로 푸는 방정식]]처럼 $G(y(x)) = A(x) + C$를 얻습니다((1)의 (ii)). 남은 일은 이 식을 $y$에 대해 푸는 것인데, $G$가 순단조라 역함수 $H$가 있어 $y = H(A(x) + C)$가 됩니다.

이 계산에는 두 가지가 숨어 있습니다. 하나는 $g$로 나누는 일입니다. $g$가 $0$이 되는 $c$에서는 상수 $c$가 해가 되고((2)), 해가 $c$에 닿으면 나눌 수 없습니다. 그래서 (1)은 $g$가 $0$이 아닌 구간 위에서만 말하고, $g$가 근을 가지면 (3)처럼 $g$가 $0$이 아닌 작은 구간으로 옮겨 씁니다. 해가 근에 닿는 일은 실제로 일어나며, [[picard-theorem-examples|피카르 정리의 예]]의 $f' = 2\sqrt{|f|}$에서는 근에서 출발한 해가 둘이었습니다.

다른 하나는 $A(x) + C$가 $H$의 정의역 $K$ 안에 있어야 한다는 것입니다. $x$가 $x_0$에서 멀어지며 $\Phi(x)$가 $K$의 끝에 닿으면, 값이 $J$에 드는 해는 거기서 더 갈 수 없습니다. (1)의 (iii)의 $I^*$는 $x_0$에서 출발해 $\Phi$가 $K$를 떠나기 전까지의 점들의 집합이고, 해가 있는 구간은 정확히 그 안의 구간들입니다. 공식이 깔끔해도 해가 $I$ 전체에서 있다는 보장은 없습니다.

## 증명

:::idea
연쇄법칙으로 $(G \circ u)' = f$를 얻어 $G \circ u$와 $A$가 상수만큼 다르다는 것을 보이고, 역함수 $H$로 $u$를 되찾는다. 해가 있는 구간은 "$G(u(t)) = \Phi(t)$가 $K$에 들어야 한다"는 조건에서 나온다.
:::

:::hint
(1)의 (i)에서 $g$의 부호가 바뀌면 사잇값 정리에 의해 $g$가 $0$인 점이 생깁니다.
:::

:::hint
(1)의 (iii)에서 해 $u$가 있으면 (ii)의 상수는 $C = G(y_0)$이고 $G(u(t)) = \Phi(t)$입니다. $t$가 $x_0$과 $x$ 사이에 있으면 $t$는 $I'$에 있습니다.
:::

:::hint
(4)에서는 $g$와 해의 연속성으로 $x_0$ 가까이에서 해의 값이 $g$가 $0$이 아닌 작은 구간에 머문다는 것을 보이고 (3)과 (1)을 씁니다.
:::

:::proof
"순서 성질"은 [[order-properties-of-reals]]의 번호이고, "절댓값"은 [[absolute-value]]의 번호이다. 먼저 증명 안에서 쓸 사실 하나를 보인다.

**(가) 점 둘레의 구간.** $T$가 구간이고 $p \in T$이며 $\delta$가 양의 실수이면 $T_\delta = \{x \in T : |x - p| < \delta\}$는 $p$를 원소로 갖는 구간이다. 증명: $|p - p| = 0 < \delta$이므로 $p \in T_\delta$이다. $T$는 구간이므로 $z \ne p$인 $z \in T$가 있다. $|z - p| < \delta$이면 $z \in T_\delta$이다. 그렇지 않으면 $0 < \delta \le |z - p|$이고, $w = p + (\delta/2)\,|z - p|^{-1}(z - p)$로 두면 $0 < (\delta/2)|z - p|^{-1} < 1$이므로 $w$는 $p$와 $z$ 사이에 있고 $w \ne p$이며 $|w - p| = \delta/2 < \delta$이다. [[oriented-integral]]의 (1)에 의해 $p$와 $z$ 사이의 점은 $T$의 원소이므로 $w \in T_\delta$이다. 어느 경우든 $T_\delta$는 서로 다른 두 원소를 갖는다. $x < y < z$이고 $x$, $z \in T_\delta$이면 $T$가 구간이므로 $y \in T$이고, 절댓값 (7)에 의해 $-\delta < x - p$이고 $z - p < \delta$이므로 $-\delta < x - p < y - p < z - p < \delta$이고(순서 성질 (2)의 (ii)), 다시 절댓값 (7)에 의해 $|y - p| < \delta$이다. 따라서 $T_\delta$는 [[interval]]의 정의의 두 조건을 만족한다.

**(1)의 (i).** $g$가 $J$의 어디서도 $0$이 아니므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $1/g : J \to \mathbb{R}$는 연속함수이고, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해 원시함수를 갖는다.

$J$의 두 원소 $y_1$, $y_2$에서 $g(y_1) < 0 < g(y_2)$라 하자. $y_1 \ne y_2$이다. $p$를 둘 가운데 작은 것, $q$를 큰 것이라 하면 [[interval]]의 (4)에 의해 $[p, q] \subseteq J$이고, $0$은 $g(p)$와 $g(q)$ 사이에 엄격히 있으므로 [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 $g(c) = 0$인 $c \in (p, q)$가 있다. 이것은 가정에 어긋난다. 따라서 $g$의 값 가운데 음수와 양수가 함께 있지 않다. 각 $y$에서 순서 성질 (1)의 (iv)에 의해 $0 \le g(y)$이거나 $g(y) \le 0$이고 $g(y) \ne 0$이므로 $0 < g(y)$이거나 $g(y) < 0$이다. 그러므로 모든 값이 양수이거나 모든 값이 음수이다. 순서 성질 (6)의 (i)에 의해 $G' = 1/g$의 값도 같은 부호이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 앞의 경우 $G$는 순증가, 뒤의 경우 순감소이다. 어느 경우든 $G$는 순단조이다.

$G$는 미분가능하므로 연속함수이다([[differentiable-implies-continuous|미분가능하면 연속]]의 (2)). [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $K = G(J)$는 구간이고, 같은 항목의 (2)에 의해 $G : J \to K$는 전단사이며 역함수 $H : K \to J$를 갖는다. 이 $G : J \to K$는 순단조인 전사이고 모든 $y \in J$에서 $G'(y) = g(y)^{-1} \ne 0$이며, $G' = 1/g$가 연속이므로 $G$는 연속미분가능하다. [[derivative-of-inverse-function|역함수의 미분]]의 (2)를 구간 $J$, $K$와 $G$에 쓰면 $H$는 연속미분가능하고 모든 $z \in K$에서
$$
\begin{aligned}
H'(z) &= G'(H(z))^{-1} \\
&= \bigl(g(H(z))^{-1}\bigr)^{-1} = g(H(z))
\end{aligned}
$$
이다([[real-number-arithmetic]]의 (K8)).

**(1)의 (ii).** $u$가 $I'$ 위의 해라 하자. 정의에 의해 모든 $x \in I'$에서 $u(x) \in J$이고, $u$는 미분가능하며 $u'(x) = f(x)\,g(u(x))$이다. [[chain-rule|연쇄법칙]]의 (3)과 (2)에 의해 $G \circ u : I' \to \mathbb{R}$는 미분가능한 함수이고 모든 $x \in I'$에서
$$
\begin{aligned}
(G \circ u)'(x) &= G'(u(x))\,u'(x) \\
&= g(u(x))^{-1} \\
&\qquad f(x)\,g(u(x)) \\
&= f(x)
\end{aligned}
$$
이다. [[derivative]]의 (2)에 의해 $A|_{I'}$은 미분가능하고 도함수는 $f|_{I'}$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 실수 $C$가 있어 모든 $x \in I'$에서 $G(u(x)) = A(x) + C$이다.

거꾸로 모든 $x \in I'$에서 $u(x) \in J$이고 $G(u(x)) = A(x) + C$라 하자. 그러면 $A(x) + C = G(u(x)) \in G(J) = K$이고, $H$가 $G : J \to K$의 역함수이므로 $u(x) = H(G(u(x))) = H(A(x) + C)$이다. $w(x) = A(x) + C$로 정한 $w : I' \to \mathbb{R}$는 [[derivative]]의 (1), (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $w' = f|_{I'}$이며, 값이 $K$에 든다. [[chain-rule|연쇄법칙]]의 (3)에 의해 $u = H \circ w$는 미분가능한 함수이고, (i)에 의해 모든 $x \in I'$에서
$$
\begin{aligned}
u'(x) &= H'(w(x))\,w'(x) \\
&= g(H(w(x)))\,f(x) \\
&= f(x)\,g(u(x))
\end{aligned}
$$
이다. 값이 $J$에 드므로 $u$는 $I'$ 위의 해이다. 앞 방향에서도 같은 계산으로 $A(x) + C \in K$이고 $u(x) = H(A(x) + C)$이다.

**(1)의 (iii).** [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4), (6)에 의해 $A_0(x) = \int_{x_0}^x f$로 정한 $A_0 : I \to \mathbb{R}$는 $f$의 원시함수이고 $A_0(x_0) = 0$이다. $\Phi = A_0 + G(y_0)$이다.

$x_0$과 $x_0$ 사이의 점은 $x_0$뿐이고 $\Phi(x_0) = G(y_0) \in K$이므로 $x_0 \in I^*$이다. $I^*$가 서로 다른 두 원소를 갖는다고 하고, $x < y < z$이며 $x$, $z \in I^*$라 하자. $I$가 구간이므로 $y \in I$이다. $t$가 $x_0$과 $y$ 사이에 있다고 하자. $x_0 \le y$이면 $x_0 \le t \le y < z$이므로 $t$는 $x_0$과 $z$ 사이에 있고, $y < x_0$이면 $x < y \le t \le x_0$이므로 $t$는 $x_0$과 $x$ 사이에 있다. 어느 경우든 $z$나 $x$가 $I^*$에 들므로 $\Phi(t) \in K$이다. 따라서 $y \in I^*$이고 $I^*$는 구간이다.

$I'$이 구간이고 $x_0 \in I' \subseteq I$라 하자. $u$가 $I'$ 위의 초깃값 문제의 해라 하자. (ii)를 $A = A_0$에 쓰면 실수 $C$가 있어 모든 $x \in I'$에서 $G(u(x)) = A_0(x) + C$이고, $x = x_0$을 넣으면 $G(y_0) = C$이다. 따라서 모든 $x \in I'$에서 $G(u(x)) = \Phi(x)$이고 $u(x) = H(\Phi(x))$이다. $x \in I'$이고 $t$가 $x_0$과 $x$ 사이에 있으면 [[oriented-integral]]의 (1)에 의해 $t \in I'$이고, $\Phi(t) = G(u(t)) \in K$이다. 그러므로 $x \in I^*$이고 $I' \subseteq I^*$이다. 해는 $H \circ \Phi|_{I'}$으로 정해지므로 하나뿐이다.

거꾸로 $I' \subseteq I^*$라 하자. $x \in I'$이면 $x$는 $x_0$과 $x$ 사이에 있으므로 $\Phi(x) \in K$이다. $u(x) = H(\Phi(x))$로 $u : I' \to \mathbb{R}$를 정하면 값은 $J$에 들고 $G(u(x)) = \Phi(x) = A_0(x) + G(y_0)$이므로, (ii)에 의해 $u$는 $I'$ 위에서 변수분리형 방정식의 해이다. $u(x_0) = H(G(y_0)) = y_0$이므로 초깃값 문제의 해이다.

마지막 문장: $I^*$가 구간이면 $I' = I^*$로 두어 해가 있고, $x_0$을 품는 구간 $I'$ 위의 해 $v$는 $I' \subseteq I^*$이며 $I'$에서 $v = H \circ \Phi$이므로 $I^*$ 위의 해의 제한이다. $I^* = \{x_0\}$이면 구간은 서로 다른 두 원소를 가지므로 $I' \subseteq I^*$인 구간 $I'$이 없다.

**(1)의 (iv).** 가정에 의해 $J$의 원소 $y_1$, $y_2$가 있어 $y_1 < y_0 < y_2$이다. $G$가 순단조이므로 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (1)에 의해 $G(y_0)$은 $G(y_1)$과 $G(y_2)$ 사이에 엄격히 있다. $m$을 $|G(y_0) - G(y_1)|$과 $|G(y_2) - G(y_0)|$ 가운데 작은 것이라 하면 $0 < m$이다. $\Phi$는 미분가능하므로 연속이고([[differentiable-implies-continuous|미분가능하면 연속]]의 (2)), [[continuous-function]]의 정의에 의해 양의 실수 $\delta$가 있어 $x \in I$, $|x - x_0| < \delta$이면 $|\Phi(x) - \Phi(x_0)| < m$이다. 그런 $x$에서 절댓값 (8)에 의해 $\Phi(x_0) - m < \Phi(x) < \Phi(x_0) + m$이고 $\Phi(x_0) = G(y_0)$이므로 $\Phi(x)$는 $G(y_1)$과 $G(y_2)$ 사이에 엄격히 있고, $K$는 두 수를 원소로 갖는 구간이므로 $\Phi(x) \in K$이다. 이제 $x \in I$이고 $|x - x_0| < \delta$이며 $t$가 $x_0$과 $x$ 사이에 있으면, [[oriented-integral]]의 (1)에 의해 $t \in I$이고 $|t - x_0| \le |x - x_0| < \delta$이므로 $\Phi(t) \in K$이다. 따라서 $x \in I^*$이다. (가)에 의해 $\{x \in I : |x - x_0| < \delta\}$는 서로 다른 두 원소를 가지므로 $I^*$도 그렇고, (iii)에 의해 $I^*$는 구간이다.

**(2).** [[derivative]]의 (1)에 의해 값이 $c$인 상수함수 $k : I' \to \mathbb{R}$는 미분가능하고 모든 점에서 $k'(x) = 0$이며, $f(x)\,g(k(x)) = f(x)\,g(c) = f(x) \cdot 0 = 0$이다([[real-number-arithmetic]]의 (K9)). 값 $c$는 $J$에 든다. 따라서 $k$는 해이고, $k(x_0) = c$이다.

**(3).** $F(x, y) = f(x)\,g(y)$를 $I \times J_0$으로 제한한 것은 $f(x)\,g|_{J_0}(y)$이다. [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 (4)를 $I_1 = I$, $J_1 = J_0$에 쓰면, $u$가 $I'$ 위에서 제한한 방정식의 초깃값 문제 $y(x_1) = u(x_1)$의 해인 것은 정확히 원래 방정식의 같은 초깃값 문제의 해이고 값이 $J_0$에 들 때이다. [[ode-integral-solutions|적분으로 푸는 방정식]]의 "미분방정식의 해"의 정의 끝 문장에 의해 이것이 주장이다. $g|_{J_0}$은 [[continuous-function]]의 (5)에 의해 연속이고 $J_0$에서 $0$이 아니므로 (1)의 가정을 만족한다.

**(4).** $g$는 $y_0$에서 연속이고 $g(y_0) \ne 0$이므로 [[continuous-function]]의 (7)에 의해 양의 실수 $\eta$가 있어 $y \in J$, $|y - y_0| < \eta$이면 $g(y) \ne 0$이다. (가)에 의해 $J_0 = \{y \in J : |y - y_0| < \eta\}$는 $y_0$을 원소로 갖는 구간이고, $J_0$에서 $g$는 $0$이 아니다.

(i) $u$, $v$는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속]]의 (1)에 의해 $x_0$에서 연속이고, 양의 실수 $\delta_1$, $\delta_2$가 있어 $x \in I'$, $|x - x_0| < \delta_1$이면 $|u(x) - y_0| < \eta$이고 $|x - x_0| < \delta_2$이면 $|v(x) - y_0| < \eta$이다. $\delta$를 둘 가운데 작은 것이라 하고 $I'' = \{x \in I' : |x - x_0| < \delta\}$로 두면, (가)에 의해 $I''$은 $x_0$을 품는 구간이다. [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 (2)의 (iii)에 의해 $u|_{I''}$과 $v|_{I''}$은 $I''$ 위의 초깃값 문제의 해이고, $x \in I''$에서 $u(x)$, $v(x)$는 $J$에 들고 $y_0$과의 거리가 $\eta$보다 작으므로 $J_0$에 든다. (3)에 의해 이 둘은 $g|_{J_0}$에 대한 초깃값 문제의 해이고, (1)의 (iii)을 $g|_{J_0}$에 쓰면 그런 해는 하나뿐이므로 $u|_{I''} = v|_{I''}$이다.

(ii) $y_0$이 $J$의 가장 큰 원소도 가장 작은 원소도 아니므로 $J$의 원소 $y_1 < y_0 < y_2$가 있다. $y_1$과 $y_0$ 사이에서 $y_0$에 $\eta$보다 가까운 점 $y_1' = y_0 - \min(\eta/2,\, y_0 - y_1)$과, 같은 방법으로 $y_2' = y_0 + \min(\eta/2,\, y_2 - y_0)$을 잡으면, $y_1'$, $y_2'$은 $J$의 원소이고($[y_1, y_2] \subseteq J$) $J_0$의 원소이며 $y_1' < y_0 < y_2'$이다. 따라서 $y_0$은 $J_0$의 가장 큰 원소도 가장 작은 원소도 아니다. (1)의 (iv)를 $g|_{J_0}$에 쓰면 $g|_{J_0}$에 대한 $I^*$는 구간이고, (1)의 (iii)에 의해 그 위의 해가 있다. (3)에 의해 그것은 원래 초깃값 문제의 해이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y' = 3x^2 \exp(-y)$, $y(0) = 0$]
$I = J = \mathbb{R}$, $f(x) = 3x^2$, $g(y) = \exp(-y)$입니다. [[exponential-function|지수함수]]의 (1)에 의해 $g$는 어디서도 $0$이 아니고 양수입니다. [[chain-rule|연쇄법칙]]의 (2)와 지수함수의 (3)에 의해 $(\exp(-y))' = -\exp(-y)$이고, 지수함수의 (5)에 의해 $1/g(y) = \exp(y)$이므로 $G = \exp$로 둘 수 있습니다. $K = \exp(\mathbb{R}) = \mathbb{R}_{>0}$이고(지수함수의 정의에서 $\exp : \mathbb{R} \to \mathbb{R}_{>0}$는 전단사인 $\ln$의 역함수입니다) $H = \ln$입니다.

$\Phi(x) = \exp(0) + \int_0^x 3t^2\,dt = 1 + x^3$입니다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)). $1 + t^3 = (1 + t)(t^2 - t + 1)$이고 $t^2 - t + 1 = (t - \tfrac{1}{2})^2 + \tfrac{3}{4} > 0$이므로, $\Phi(t) > 0$인 것은 정확히 $t > -1$일 때입니다. 그래서 $I^* = \{x \in \mathbb{R} : -1 < x\}$이고, 해는 이 구간 위의
$$
u(x) = \ln(1 + x^3)
$$
입니다. $-1$을 품는 구간 위에서는 해가 없습니다. 확인하면 $u'(x) = 3x^2(1 + x^3)^{-1}$이고 $3x^2\exp(-u(x)) = 3x^2(1 + x^3)^{-1}$입니다.
:::

:::counterexample[구간의 끝값에서 출발한 경우]
(1)의 (iv)에서 $y_0$이 $J$의 끝이 아니라는 가정을 빼면 해가 없을 수 있습니다. $I = [0, 1]$, $J = [0, 1]$, $f(x) = -1$, $g(y) = 1$, $x_0 = y_0 = 0$이라 합시다. $G(y) = y$, $K = J = [0, 1]$, $\Phi(x) = 0 + \int_0^x (-1)\,dt = -x$입니다. $0 < x \le 1$이면 $\Phi(x) = -x < 0$이라 $\Phi(x) \notin K$이므로 $I^* = \{0\}$이고, (1)의 (iii)에 의해 어느 구간 위에서도 해가 없습니다. 실제로 해는 $-x$여야 하는데 그 값이 $J$를 벗어납니다. 같은 $f$, $g$에서 $I = [-1, 1]$로 넓히면 $I^* = [-1, 0]$이고 그 위의 해 $-x$가 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 위의 $y' = \exp(y)$, $y(0) = 0$의 해가 있는 가장 큰 구간과 해는?]
$f = 1$, $g = \exp$입니다. $1/g(y) = \exp(-y)$의 원시함수로 $G(y) = -\exp(-y)$를 잡으면 $K = \{z : z < 0\}$이고 $H(z) = -\ln(-z)$입니다. $\Phi(x) = -1 + x$이므로 $I^* = \{x : x < 1\}$이고, 해는 $u(x) = -\ln(1 - x)$입니다. $u'(x) = (1 - x)^{-1} = \exp(u(x))$로 맞습니다.
:::

:::check[$g$가 값이 $1$인 상수함수이면 (1)의 (iii)은 무엇을 말하는가?]
$G(y) = y$, $K = J$, $H$는 항등함수이고 $\Phi(x) = y_0 + \int_{x_0}^x f$입니다. 해는 $y_0 + \int_{x_0}^x f$이고, 그 값이 $x_0$에서 출발해 $J$를 벗어나기 전까지의 점들에서 있습니다. $J = \mathbb{R}$이면 $I^* = I$이고, [[ode-integral-solutions|적분으로 푸는 방정식]]의 (2)와 같습니다.
:::
