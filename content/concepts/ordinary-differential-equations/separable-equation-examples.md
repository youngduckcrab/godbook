---
title: 변수분리형 방정식의 예
title_en: Examples of Separable Equations
aliases: [변수분리의 예]
kind: proposition
field: ordinary-differential-equations
msc: ["34A05"]
level: undergrad
summary: y′ = 2xy² 의 해가 (−1, 1) 에서만 있다는 것, y′ = 1 − y² 의 상수 해 ±1 과 그 사이에서 실수 전체에 있는 해, 1 보다 큰 초깃값에서 한쪽으로 끝나는 해, y′ = √y 의 해가 근 0 에 닿아 이어진다는 것을 변수분리형 방정식의 정리로 계산한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, real-valued-function, limit-of-a-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, oriented-integral, antiderivative-and-integral-of-power, power-of-a-real-number, square-root-exists, power-function-is-continuous, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, initial-value-problem-and-integral-equation, ode-integral-solutions, separable-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.1절 Example 1.1.4 (p.23–24), 연습문제 1.1.6 (p.25); 1.2절 Example 1.2.2 (p.29), Example 1.2.3 (p.30); 1.3.3 소절 Example 1.3.4 (p.37), 연습문제 1.3.3 (p.38), 1.3.107 (p.39); 1.5.1 소절 Substitution (p.46)"
    checked: original
    note: "(1)의 y′ = 2xy² 는 출처 Example 1.3.4(p.37, y′ = −xy²/3 의 일반해 y = 6/(x² + 2C) 와 singular solution y = 0)와 같은 꼴의 방정식이고 계수만 다르다. 출처 Example 1.2.3(p.30)과 Example 1.1.4(p.23–24)는 y′ = y² 의 해가 한쪽 구간에서만 있다는 것을 보이며, (1)은 그 현상이 양쪽에서 일어나는 경우이다. (3)은 출처 Example 1.2.2(p.29)가 y′ = 2√|y|, y(0) = 0 의 두 해 y = 0 과 (x ≥ 0 에서 x², x < 0 에서 −x²) 를 들어 유일성이 깨진다고 보이는 것과 같은 종류이다. (2)의 y′ = 1 − y² 는 출처 1.5.1 소절(p.46)이 y′ = (x − y + 1)² 를 v = x − y + 1 로 바꾸어 얻은 v′ = 1 − v² 와 같은 방정식이고, 출처는 그것을 변수분리로 풀어 ½ln|(v + 1)/(v − 1)| = x + C, (v + 1)/(v − 1) = De^{2x} 와 상수 해 v = 1, v = −1 을 적는다. 이 항목의 (2)는 같은 발상이며, 초깃값마다 해가 있는 구간을 정한다. 같은 방정식은 출처 연습문제 1.1.6(p.25, y′ = (y − 1)(y + 1), y(0) = 3)의 방정식에서 오른쪽의 부호를 바꾼 것이고, (2)의 (iii)은 그 연습문제처럼 1 보다 큰 초깃값을 다룬다. 출처 연습문제 1.3.3(p.38, x′ = (x² − 1)t, x(0) = 0)과 1.3.107(p.39, 로지스틱 방정식)도 오른쪽이 상태 변수의 이차식인 같은 종류의 문제이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절 First order autonomous equations, f(x) = x² 의 예 (p.10), f(x) = √|x| 의 예와 식 (1.34)–(1.35) (p.11), Problem 1.9 (p.11)"
    checked: original
    note: "(3)은 출처 p.11 의 예(ẋ = √|x|, x₀ > 0 에서 해 (√x₀ + t/2)² 가 −2√x₀ < t 에서 정의되고, 상수 해 0 과 이어 붙여 다른 해를 만든다, 식 (1.34)–(1.35))와 같은 발상이고, 이 항목은 y ≥ 0 인 J 위의 √y 와 초깃값 y(2) = 1 을 쓴다. 출처 p.10 의 f(x) = x² 예는 해가 한쪽으로만 끝나는 경우이다. 출처 Problem 1.9 (ii)(p.11, ẋ = x(1 − x))는 (2)와 같은 종류의 방정식이다."
  - ref: lebl-basic-analysis
    loc: "6.3.4절 연습문제 6.3.8 (p.253)"
    checked: original
    note: "출처 연습문제 6.3.8(y′ = y^{1/3}x)은 초깃값 y(1) = 0 에서 피카르 정리를 쓸 수 없지만 해를 찾으라고 하며, (3)처럼 상태 변수의 거듭제곱근이 근 0 에서 립시츠가 아닌 오른쪽을 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 1단원 진술을 4단원 리우빌 공식이 쓰는 꼴). 자기 검토에서 거짓이던 문장 3건과 넓던 일반화 2건, 메모의 블록 제목 3건을 고쳤다."
added: 2026-12-02
---

:::statement
변수분리형 방정식, 그 해의 판정, 해가 있는 구간 $I^*$, 상수 해는 [[separable-equation|변수분리형 방정식]]의 것이고, 구간 위에서 미분방정식의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이며, 초깃값 문제와 그 해는 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것이다. $\exp$, $\ln$, $\mathbb{R}_{>0}$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이고, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

1. ($y' = 2x y^2$, $y(0) = 1$) $I = J = \mathbb{R}$, $f(x) = 2x$, $g(y) = y^2$이라 하자.
   - (i) $I'$이 $0$을 품는 구간이고 $u$가 $I'$ 위에서 초깃값 문제 $y' = 2xy^2$, $y(0) = 1$의 해이면, 모든 $x \in I'$에서 $1 \le u(x)$이다.
   - (ii) $0$을 품는 구간 $I'$ 위에서 이 초깃값 문제의 해가 있는 것은 정확히 $I'$의 모든 원소 $x$가 $-1 < x < 1$을 만족할 때이고, 그때 해는 하나뿐이며 $u(x) = (1 - x^2)^{-1}$이다.
2. ($y' = 1 - y^2$) $I = J = \mathbb{R}$, $f(x) = 1$, $g(y) = 1 - y^2$이라 하자.
   - (i) 구간 위에서 값이 $1$인 상수함수와 값이 $-1$인 상수함수는 이 방정식의 해이다.
   - (ii) $h(x) = \bigl(\exp(2x) - 1\bigr)\bigl(\exp(2x) + 1\bigr)^{-1}$로 정한 $h : \mathbb{R} \to \mathbb{R}$는 값이 모두 $-1$과 $1$ 사이에 엄격히 있고 초깃값 문제 $y' = 1 - y^2$, $y(0) = 0$의 $\mathbb{R}$ 위의 해이다. $0$을 품는 구간 위의 이 초깃값 문제의 해 가운데 값이 모두 $-1$과 $1$ 사이에 엄격히 있는 것은 $h$의 제한뿐이다.
   - (iii) 초깃값 문제 $y' = 1 - y^2$, $y(0) = 2$의 해 가운데 값이 모두 $1$보다 큰 것을 생각하자. $0$을 품는 구간 $I'$ 위에서 그런 해가 있는 것은 정확히 $I'$의 모든 원소 $x$가 $-\tfrac{1}{2}\ln 3 < x$를 만족할 때이고, 그때 그런 해는 하나뿐이며
     $$
     u(x) = \frac{3\exp(2x) + 1}{3\exp(2x) - 1}
     $$
     이다.
3. ($y' = \sqrt{y}$, $y(2) = 1$) $I = \mathbb{R}$, $J = \{y \in \mathbb{R} : 0 \le y\}$, $f(x) = 1$, $g(y) = \sqrt{y}$라 하자.
   - (i) $2$를 품는 구간 $I'$ 위의 이 초깃값 문제의 해 가운데 값이 모두 양수인 것이 있는 것은 정확히 $I'$의 모든 원소가 양수일 때이고, 그때 그런 해는 하나뿐이며 $u(x) = x^2/4$이다.
   - (ii) $0 \le x$이면 $w(x) = x^2/4$, $x < 0$이면 $w(x) = 0$으로 정한 $w : \mathbb{R} \to \mathbb{R}$는 $\mathbb{R}$ 위에서 이 초깃값 문제의 해이다.
:::

:::english
Separable equations, the characterization of their solutions, the interval $I^*$ on which solutions exist, and constant solutions are as in the entry on separable equations; solutions of a differential equation on an interval are as in the entry on equations solved by integration; initial value problems and their solutions are as in the entry on initial value problems and the integral equation. $\exp$, $\ln$ and $\mathbb{R}_{>0}$ are as in the entries on the exponential function and the natural logarithm, and square roots are as in the entry on the existence of square roots.

1. ($y' = 2x y^2$, $y(0) = 1$) Let $I = J = \mathbb{R}$, $f(x) = 2x$ and $g(y) = y^2$.
   - (i) If $I'$ is an interval containing $0$ and $u$ is a solution on $I'$ of the initial value problem $y' = 2xy^2$, $y(0) = 1$, then $1 \le u(x)$ for all $x \in I'$.
   - (ii) This initial value problem has a solution on an interval $I'$ containing $0$ precisely when every element $x$ of $I'$ satisfies $-1 < x < 1$; in that case the solution is unique and $u(x) = (1 - x^2)^{-1}$.
2. ($y' = 1 - y^2$) Let $I = J = \mathbb{R}$, $f(x) = 1$ and $g(y) = 1 - y^2$.
   - (i) On any interval, the constant function with value $1$ and the constant function with value $-1$ are solutions of this equation.
   - (ii) The function $h : \mathbb{R} \to \mathbb{R}$ defined by $h(x) = \bigl(\exp(2x) - 1\bigr)\bigl(\exp(2x) + 1\bigr)^{-1}$ takes all its values strictly between $-1$ and $1$ and is a solution on $\mathbb{R}$ of the initial value problem $y' = 1 - y^2$, $y(0) = 0$. Among the solutions of this initial value problem on intervals containing $0$, those whose values all lie strictly between $-1$ and $1$ are exactly the restrictions of $h$.
   - (iii) Consider the solutions of the initial value problem $y' = 1 - y^2$, $y(0) = 2$ all of whose values are greater than $1$. Such a solution exists on an interval $I'$ containing $0$ precisely when every element $x$ of $I'$ satisfies $-\tfrac{1}{2}\ln 3 < x$; in that case it is unique and
     $$
     u(x) = \frac{3\exp(2x) + 1}{3\exp(2x) - 1}.
     $$
3. ($y' = \sqrt{y}$, $y(2) = 1$) Let $I = \mathbb{R}$, $J = \{y \in \mathbb{R} : 0 \le y\}$, $f(x) = 1$ and $g(y) = \sqrt{y}$.
   - (i) On an interval $I'$ containing $2$, a solution of this initial value problem with all values positive exists precisely when all elements of $I'$ are positive; in that case it is unique and $u(x) = x^2/4$.
   - (ii) The function $w : \mathbb{R} \to \mathbb{R}$ defined by $w(x) = x^2/4$ for $0 \le x$ and $w(x) = 0$ for $x < 0$ is a solution on $\mathbb{R}$ of this initial value problem.
:::

## 직관

세 예는 변수분리형 방정식의 해가 어디까지 가는지가 방정식마다 다르다는 것을 보여 줍니다. (1)에서는 해 $(1 - x^2)^{-1}$이 $x$가 $1$이나 $-1$에 다가가면 한없이 커져서, $0$에서 출발한 해가 양쪽 모두 유한한 곳에서 끝납니다. 오른쪽 $2xy^2$은 실수 전체에서 연속이므로, 끝나는 까닭은 방정식이 정의되지 않아서가 아니라 해의 값이 커지기 때문입니다.

(2)의 $g(y) = 1 - y^2$은 $\pm 1$에서 $0$이므로 상수 해가 둘 있고, 그 사이에서 출발한 해 $h$는 실수 전체에서 있습니다. 이때 $K = G((-1, 1))$가 실수 전체라서 $\Phi$가 $K$를 벗어날 일이 없습니다. 같은 방정식이라도 $1$보다 큰 값에서 출발한 해를 값이 $1$보다 큰 범위에서 보면 $K$는 양수 전체이고, $x$가 작아지는 쪽으로 가면 $\Phi$가 $0$에 닿아 그런 해가 끝납니다((iii)).

(3)에서는 해가 있는 구간 $I^*$의 끝에서 해가 근 $0$에 닿습니다. 값이 양수인 해는 $x > 0$에서만 있지만, 거기서 끝나는 것이 아니라 상수 해 $0$으로 이어 붙이면 실수 전체의 해 $w$가 됩니다. 변수분리형 방정식의 (1)은 $g$가 $0$이 아닌 곳의 해만 말하므로, 근에 닿는 해는 이렇게 따로 살펴야 합니다.

## 증명

:::idea
각 경우에 $g$가 $0$이 아닌 구간 $J_0$을 잡고 $1/g$의 원시함수 $G$와 그 상 $K$, 역함수 $H$를 구한 뒤 변수분리형 방정식의 (1)의 (iii)과 (3)을 쓴다. (1)의 (i)은 해의 단조성으로, (3)의 (ii)는 차분몫의 어림으로 보인다.
:::

:::hint
(1)의 (i)에서 $u'(x) = 2x\,u(x)^2$의 부호는 $x$의 부호와 같습니다. $x \ge 0$ 쪽과 $x \le 0$ 쪽에서 $u$는 각각 어떻게 움직입니까?
:::

:::hint
(2)에서는 $G(y) = \tfrac{1}{2}\bigl(\ln(1 + y) - \ln(1 - y)\bigr)$를 미분해 보십시오.
:::

:::proof
"순서 성질"은 [[order-properties-of-reals]]의 번호이고, "절댓값"은 [[absolute-value]]의 번호이다. 세 경우 모두 $f$와 $g$는 연속함수이다(상수함수, 일차함수, [[power-function-is-continuous]]의 (1), (2), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). 초깃값 문제의 해가 미분방정식의 해라는 것은 [[ode-integral-solutions|적분으로 푸는 방정식]]의 정의에서 나온다. 아래에서 "변수분리형"은 [[separable-equation|변수분리형 방정식]]의 번호이다.

**(1)의 (i).** $u$가 해라 하자. $P = \{x \in I' : 0 \le x\}$와 $N = \{x \in I' : x \le 0\}$를 생각한다. $P$가 서로 다른 두 원소를 가지면 $P$는 구간이고($0$과 $I'$의 양수 원소 사이의 점은 $I'$에 든다), $P$의 모든 $x$에서 $u'(x) = 2x\,u(x)^2 \ge 0$이다(순서 성질 (4)의 (iv), (5)의 (iii)). [[derivative]]의 (2)에 의해 $u|_P$는 미분가능하고 도함수가 같으므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $u|_P$는 단조증가이고 $x \in P$이면 $u(x) \ge u(0) = 1$이다. 마찬가지로 $N$이 서로 다른 두 원소를 가지면 $N$의 모든 $x$에서 $u'(x) = 2x\,u(x)^2 \le 0$이므로 $u|_N$은 단조감소이고, $x \in N$이면 $x \le 0$에서 $u(x) \ge u(0) = 1$이다. $P$나 $N$이 $\{0\}$이면 그 위의 값은 $u(0) = 1$이다. $I' = P \cup N$이므로 주장이 성립한다.

**(1)의 (ii).** $J_0 = \mathbb{R}_{>0}$으로 두면 $g$는 $J_0$에서 $0$이 아니다. (i)에 의해 해의 값은 모두 $J_0$에 들므로, 변수분리형 (3)에 의해 이 초깃값 문제의 해는 정확히 $g|_{J_0}$에 대한 초깃값 문제의 해이다. $G(y) = -y^{-1}$로 정한 $G : J_0 \to \mathbb{R}$는 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $G'(y) = (y^2)^{-1} = g(y)^{-1}$이므로 $1/g|_{J_0}$의 원시함수이다. $y > 0$이면 $G(y) < 0$이고(순서 성질 (6)의 (i)), $z < 0$이면 $-z^{-1} > 0$이고 $G(-z^{-1}) = z$이므로 $K = G(J_0) = \{z : z < 0\}$이며 $H(z) = -z^{-1}$이다.

$\Phi(x) = G(1) + \int_0^x 2t\,dt = -1 + x^2$이다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)). $\Phi(t) < 0$인 것은 정확히 $t^2 < 1$, 곧 $-1 < t < 1$일 때이다(절댓값 (5), (7)과 순서 성질 (7)). $x$가 $-1 < x < 1$이면 $0$과 $x$ 사이의 $t$도 그렇고, 그렇지 않으면 $t = x$에서 $\Phi(t) \ge 0$이므로, $I^* = \{x : -1 < x < 1\}$이다. 변수분리형 (1)의 (iii)에 의해 해가 있는 것은 정확히 $I' \subseteq I^*$일 때이고, 해는 $H(\Phi(x)) = -(-1 + x^2)^{-1} = (1 - x^2)^{-1}$이다.

**(2)의 (i).** $g(1) = g(-1) = 0$이므로 변수분리형 (2)이다.

**(2)의 (ii).** $J_0 = \{y : -1 < y < 1\}$에서 $1 - y^2 > 0$이다(절댓값 (7), 순서 성질 (7)). $J_0$의 $y$에서 $1 + y$와 $1 - y$는 양수이고, $G(y) = \tfrac{1}{2}\bigl(\ln(1 + y) - \ln(1 - y)\bigr)$로 정한 $G : J_0 \to \mathbb{R}$는 [[chain-rule|연쇄법칙]]의 (2), [[natural-logarithm|자연로그]]의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고
$$
\begin{aligned}
G'(y) &= \tfrac{1}{2}\bigl((1 + y)^{-1} + (1 - y)^{-1}\bigr) \\
&= (1 - y^2)^{-1} = g(y)^{-1}
\end{aligned}
$$
이다. 실수 $z$에서 $e = \exp(2z) > 0$으로 두고 $H(z) = (e - 1)(e + 1)^{-1}$이라 하면 $1 + H(z) = 2e(e + 1)^{-1} > 0$, $1 - H(z) = 2(e + 1)^{-1} > 0$이므로 $H(z) \in J_0$이고, [[laws-of-logarithm|로그의 성질]]의 (1), (2)와 [[exponential-function|지수함수]]의 (1)에 의해
$$
\begin{aligned}
G(H(z)) &= \tfrac{1}{2}\ln\bigl((1 + H(z)) \\
&\qquad\cdot(1 - H(z))^{-1}\bigr) \\
&= \tfrac{1}{2}\ln e = \tfrac{1}{2}\cdot 2z = z
\end{aligned}
$$
이다. 따라서 모든 실수 $z$가 $K = G(J_0)$에 들어 $K = \mathbb{R}$이고, $G : J_0 \to K$의 역함수는 이 $H$이다. $\Phi(x) = G(0) + \int_0^x 1\,dt = x$이고 $\Phi$의 값은 모두 $K$에 드므로 $I^* = \mathbb{R}$이다. 변수분리형 (1)의 (iii)을 $g|_{J_0}$에 쓰고 (3)으로 옮기면, $h = H \circ \Phi$는 $\mathbb{R}$ 위의 해이고 값이 $J_0$에 드는 해는 모두 그 제한이다.

**(2)의 (iii).** $J_1 = \{y : 1 < y\}$에서 $1 - y^2 < 0$이다. $y \in J_1$에서 $y + 1 > 0$, $y - 1 > 0$이고 $G(y) = \tfrac{1}{2}\bigl(\ln(y + 1) - \ln(y - 1)\bigr)$로 정한 $G : J_1 \to \mathbb{R}$는 위와 같은 이유로 미분가능하며
$$
\begin{aligned}
G'(y) &= \tfrac{1}{2}\bigl((y + 1)^{-1} - (y - 1)^{-1}\bigr) \\
&= -(y^2 - 1)^{-1} = g(y)^{-1}
\end{aligned}
$$
이다. $y \in J_1$이면 $(y + 1)(y - 1)^{-1} > 1$이므로 로그의 성질 (2)에 의해 $G(y) = \tfrac{1}{2}\ln\bigl((y + 1)(y - 1)^{-1}\bigr)$이고 자연로그의 (3)에 의해 $G(y) > 0$이다. $z > 0$에서 $e = \exp(2z)$로 두면 지수함수의 (2)에 의해 $e > \exp(0) = 1$이고, $H_1(z) = (e + 1)(e - 1)^{-1}$은 $H_1(z) - 1 = 2(e - 1)^{-1} > 0$이므로 $J_1$에 들며, $(H_1(z) + 1)(H_1(z) - 1)^{-1} = e$이므로 위와 같이 $G(H_1(z)) = z$이다. 따라서 $K = G(J_1) = \{z : 0 < z\}$이고 역함수는 $H_1$이다. $G(2) = \tfrac{1}{2}\ln 3$이므로 $\Phi(x) = \tfrac{1}{2}\ln 3 + x$이고, $\Phi(t) > 0$인 것은 정확히 $t > -\tfrac{1}{2}\ln 3$일 때이다. $-\tfrac{1}{2}\ln 3 < 0$이므로(자연로그의 (3)) (1)의 (ii)와 같은 논리로 $I^* = \{x : -\tfrac{1}{2}\ln 3 < x\}$이다. 해는 $H_1(\Phi(x))$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)과 지수함수의 (1)에 의해 $\exp(2\Phi(x)) = \exp(\ln 3)\exp(2x) = 3\exp(2x)$이므로 $u(x) = (3\exp(2x) + 1)(3\exp(2x) - 1)^{-1}$이다. 변수분리형 (3)으로 값이 $J_1$에 드는 해에 옮긴다.

**(3)의 (i).** $F(x, y) = \sqrt{y}$는 [[power-function-is-continuous]]의 (2)에 의해 $g$가 연속이므로 $\mathbb{R} \times J$ 위에서 연속이다. $J_0 = \mathbb{R}_{>0}$에서 $g(y) = \sqrt{y} > 0$이다([[square-root-exists|제곱근의 존재]]의 (1)). [[real-power|실수 거듭제곱]]의 (3)에 의해 $y^{1/2} = \sqrt{y}$이고, $G(y) = 2y^{1/2}$로 정한 $G : J_0 \to \mathbb{R}$는 같은 항목의 (7)의 (ii)와 (4)의 (ii)에 의해 미분가능하며
$$
\begin{aligned}
G'(y) &= 2 \cdot \tfrac{1}{2}\,y^{-1/2} \\
&= \bigl(y^{1/2}\bigr)^{-1} = g(y)^{-1}
\end{aligned}
$$
이다. $y > 0$이면 $G(y) > 0$이고, $z > 0$이면 $z/2 > 0$이고 $(z/2)(z/2) = z^2/4$이므로 제곱근의 존재 (1)에 의해 $\sqrt{z^2/4} = z/2$, 곧 $G(z^2/4) = z$이다. 따라서 $K = \mathbb{R}_{>0}$이고 $H(z) = z^2/4$이다. $\Phi(x) = G(1) + \int_2^x 1\,dt = 2 + (x - 2) = x$이다([[oriented-integral]]의 (4)). $x > 0$이면 $2$와 $x$ 사이의 $t$는 $2$와 $x$ 가운데 작은 것 이상이라 양수이고, $x \le 0$이면 $t = x$에서 $\Phi(t) \le 0$이므로 $I^* = \mathbb{R}_{>0}$이다. 변수분리형 (1)의 (iii)과 (3)에 의해 주장이 성립하고, 해는 $H(\Phi(x)) = x^2/4$이다.

**(3)의 (ii).** $m(x)$를 $0 \le x$이면 $x$, $x < 0$이면 $0$으로 정하면 $w(x) = m(x)^2/4$이다. 모든 실수 $x$, $c$에서
$$
\Bigl|w(x) - w(c) - \tfrac{m(c)}{2}(x - c)\Bigr| \le \tfrac{(x - c)^2}{4}
$$
임을 보이자. $x$, $c \ge 0$이면 왼쪽의 절댓값 안은 $(x^2 - c^2 - 2c(x - c))/4 = (x - c)^2/4$이다. $x$, $c < 0$이면 왼쪽은 $0$이다. $x \ge 0 > c$이면 절댓값 안은 $x^2/4 \ge 0$이고 $0 \le x \le x - c$이므로 $x^2 \le (x - c)^2$이다(순서 성질 (7)의 (ii)). $x < 0 \le c$이면 절댓값 안은 $-c^2/4 - (c/2)(x - c) = (c/4)(c - 2x) \ge 0$이고 $(c - x)^2 - c(c - 2x) = x^2 \ge 0$이다. 네 경우 모두 부등식이 성립한다.

$c$를 실수라 하고 $x \ne c$이면 이 부등식을 $|x - c|$로 나누어 차분몫 $q_c(x) = (w(x) - w(c))(x - c)^{-1}$이 $|q_c(x) - m(c)/2| \le |x - c|/4$를 만족한다. 양의 실수 $\varepsilon$에 대하여 $\delta = 4\varepsilon$으로 두면 $0 < |x - c| < \delta$에서 $|q_c(x) - m(c)/2| < \varepsilon$이므로, [[limit-of-a-function]]의 정의와 [[derivative]]의 정의에 의해 $w$는 $c$에서 미분가능하고 $w'(c) = m(c)/2$이다. $m(c)/2 \ge 0$이고 $(m(c)/2)^2 = w(c)$이므로 제곱근의 존재 (1)에 의해 $\sqrt{w(c)} = m(c)/2 = w'(c)$이다. $w$의 값은 $0$ 이상이라 $J$에 들고, $w(2) = 1$이다. 따라서 $w$는 $\mathbb{R}$ 위의 해이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y' = 2xy^2$에서 초깃값의 부호를 바꾸면]
초깃값을 $y(0) = -1$로 바꾸고 값이 모두 음수인 해를 찾습니다. $J_0 = \{y : y < 0\}$에서 $G(y) = -y^{-1}$은 (1)의 (ii)의 증명과 같은 계산으로 $1/g$의 원시함수이고, 그 상은 $K = \mathbb{R}_{>0}$, 역함수는 $H(z) = -z^{-1}$입니다. $\Phi(x) = G(-1) + x^2 = 1 + x^2 > 0$이므로 $I^* = \mathbb{R}$이고, [[separable-equation|변수분리형 방정식]]의 (1)의 (iii)과 (3)에 의해 값이 음수인 해는 실수 전체에서 있으며 $u(x) = -(1 + x^2)^{-1}$입니다. $u'(x) = 2x(1 + x^2)^{-2} = 2x\,u(x)^2$으로 맞습니다. 같은 방정식이 초깃값에 따라 유한한 구간에서 끝나기도 하고 실수 전체에서 있기도 합니다.
:::

## 확인 질문

:::check[(2)의 $h$에서 $h(x)$가 $1$에 얼마나 가까워지는가? $x = \ln 10$일 때 $1 - h(x)$를 구하라.]
$\exp(2\ln 10) = 100$이므로 $h(\ln 10) = 99/101$이고 $1 - h(\ln 10) = 2/101$입니다. 일반적으로 $1 - h(x) = 2(\exp(2x) + 1)^{-1}$은 양수이므로 $h$는 $1$에 닿지 않습니다.
:::

:::check[(3)에서 초깃값을 $y(2) = 4$로 바꾸면 값이 양수인 해는 어디에서 있는가?]
$G(4) = 4$이므로 $\Phi(x) = 4 + (x - 2) = x + 2$이고, $I^* = \{x : -2 < x\}$입니다. 해는 $H(\Phi(x)) = (x + 2)^2/4$이고 $x = -2$에서 근 $0$에 닿습니다.
:::
