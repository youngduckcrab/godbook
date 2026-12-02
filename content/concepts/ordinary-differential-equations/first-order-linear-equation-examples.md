---
title: 1계 선형 방정식의 예
title_en: Examples of First-Order Linear Equations
aliases: [적분인자의 예]
kind: proposition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: 양수 위의 y′ = 2y/x + x³, 실수 전체의 y′ = y + exp(x), 동차 방정식 y′ = x(1 + x²)⁻¹y 를 적분인자로 풀어 해 전체와 초깃값 문제의 해를 구한다.
requires: [real-number-arithmetic, order-properties-of-reals, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, power-function-is-continuous, derivative, derivative-rules, chain-rule, oriented-integral, antiderivative-and-integral-of-power, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, square-root-exists, initial-value-problem-and-integral-equation, ode-integral-solutions, first-order-linear-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.4절 Example 1.4.1 (p.41), Example 1.4.2 (pp.42–43), 연습문제 1.4.4, 1.4.5 (p.44), 1.4.104 (p.45)"
    checked: original
    note: "(1)에서 적분인자가 x 의 거듭제곱이 되는 것은 출처 Example 1.4.2(pp.42–43)의 적분인자 (60 + 2t)^{3/2} 를 exp((3/2)ln(60 + 2t)) 로 얻는 것과 같은 발상이다. (2)는 출처 연습문제 1.4.5(p.44, y′ + 6y = e^x)와 같은 꼴(상수 계수와 지수함수 오른쪽)이고, (2)에서는 오른쪽의 지수가 동차 방정식의 해의 지수와 같다. 출처 Example 1.4.1(p.41, y′ + 2xy = e^{x−x²}, y(0) = −1)의 해 e^{x−x²} − 2e^{−x²} 도 오른쪽이 동차 방정식의 해 e^{−x²} 의 e^x 배인 경우이다. (3)의 계수가 x 의 함수인 동차 방정식은 출처 연습문제 1.4.104(p.45, dP/dt = (2 − 0.1t)P)와 같은 종류이다."
  - ref: lebl-basic-analysis
    loc: "6.3.4절 연습문제 6.3.9 (p.253)"
    checked: original
    note: "(1)의 동차 부분 y′ = 2x^{−1}y 는 출처 연습문제 6.3.9(xy′ = 2y, 해 y = Cx²)를 양수 위에서 y′ 에 대해 푼 꼴이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 1단원 진술을 4단원 리우빌 공식이 쓰는 꼴). 자기 검토에서 거짓이던 문장 3건과 넓던 일반화 2건, 메모의 블록 제목 3건을 고쳤다."
added: 2026-12-02
---

:::statement
1계 선형 방정식, 적분인자, 해의 공식과 동차 방정식은 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 것이고, 구간 위에서 미분방정식의 해는 [[ode-integral-solutions|적분으로 푸는 방정식]]의 것이며, 초깃값 문제와 그 해는 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것이다. $\exp$, $\ln$, $\mathbb{R}_{>0}$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이고, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $y_0$은 실수이다.

1. ($y' = 2x^{-1}y + x^3$) $I = \mathbb{R}_{>0}$, $a(x) = 2x^{-1}$, $b(x) = x^3$, $x_0 = 1$이라 하자.
   - (i) $\exp(\alpha(x)) = x^2$이다.
   - (ii) $\mathbb{R}_{>0}$에 포함되는 구간 위의 해는 정확히 실수 $C$에 대하여 $u(x) = Cx^2 + \tfrac{1}{2}x^4$인 함수이다.
   - (iii) $\mathbb{R}_{>0}$ 위에서 초깃값 문제 $y(1) = y_0$의 해는 $u(x) = (y_0 - \tfrac{1}{2})x^2 + \tfrac{1}{2}x^4$이다.
2. ($y' = y + \exp(x)$) $I = \mathbb{R}$, $a = 1$, $b = \exp$, $x_0 = 0$이라 하자. $\mathbb{R}$ 위에서 초깃값 문제 $y(0) = y_0$의 해는 $u(x) = (y_0 + x)\exp(x)$이다.
3. ($y' = x(1 + x^2)^{-1}y$) $I = \mathbb{R}$, $a(x) = x(1 + x^2)^{-1}$, $b = 0$, $x_0 = 0$이라 하자. $\mathbb{R}$ 위에서 초깃값 문제 $y(0) = y_0$의 해는 $u(x) = y_0\sqrt{1 + x^2}$이다.
:::

:::english
First-order linear equations, the integrating factor, the solution formula and homogeneous equations are as in the entry on first-order linear equations and the integrating factor; solutions of a differential equation on an interval are as in the entry on equations solved by integration; initial value problems and their solutions are as in the entry on initial value problems and the integral equation. $\exp$, $\ln$ and $\mathbb{R}_{>0}$ are as in the entries on the exponential function and the natural logarithm, and square roots are as in the entry on the existence of square roots. $y_0$ is a real number.

1. ($y' = 2x^{-1}y + x^3$) Let $I = \mathbb{R}_{>0}$, $a(x) = 2x^{-1}$, $b(x) = x^3$ and $x_0 = 1$.
   - (i) $\exp(\alpha(x)) = x^2$.
   - (ii) The solutions on an interval contained in $\mathbb{R}_{>0}$ are exactly the functions $u(x) = Cx^2 + \tfrac{1}{2}x^4$ for real numbers $C$.
   - (iii) The solution on $\mathbb{R}_{>0}$ of the initial value problem $y(1) = y_0$ is $u(x) = (y_0 - \tfrac{1}{2})x^2 + \tfrac{1}{2}x^4$.
2. ($y' = y + \exp(x)$) Let $I = \mathbb{R}$, $a = 1$, $b = \exp$ and $x_0 = 0$. The solution on $\mathbb{R}$ of the initial value problem $y(0) = y_0$ is $u(x) = (y_0 + x)\exp(x)$.
3. ($y' = x(1 + x^2)^{-1}y$) Let $I = \mathbb{R}$, $a(x) = x(1 + x^2)^{-1}$, $b = 0$ and $x_0 = 0$. The solution on $\mathbb{R}$ of the initial value problem $y(0) = y_0$ is $u(x) = y_0\sqrt{1 + x^2}$.
:::

## 직관

세 예 모두 적분인자 공식에 넣고 적분을 계산하면 끝납니다. 계산의 핵심은 $\exp(\alpha)$를 아는 함수로 알아보는 것입니다. (1)에서는 $\alpha = 2\ln x$라서 $\exp(\alpha)$가 $x^2$이 되고, (3)에서는 $\alpha = \tfrac{1}{2}\ln(1 + x^2)$라서 $\sqrt{1 + x^2}$이 됩니다.

(1)의 방정식은 $x = 0$에서 계수 $2x^{-1}$이 정해지지 않으므로 양수 위에서만 생각합니다. 해 $Cx^2 + \tfrac{1}{2}x^4$은 식으로는 실수 전체에서 뜻이 있지만, 그것은 이 방정식이 $0$을 넘어 해를 준다는 뜻이 아닙니다. 음수 쪽은 따로 푸는 다른 구간의 문제입니다.

(2)에서는 오른쪽 $\exp(x)$가 동차 방정식 $y' = y$의 해와 같은 함수입니다. 그래서 적분인자를 곱하면 적분할 것이 상수 $1$이 되고, 해에 $x\exp(x)$라는 항이 나타납니다.

## 증명

:::idea
[[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (2), (3)의 공식에 넣는다. $\alpha$와 공식 안의 적분은 원시함수를 찾아 계산하고, $\exp(\alpha)$는 로그와 지수의 법칙으로 정리한다.
:::

:::hint
(1)에서 $\int_1^x 2t^{-1}\,dt = 2\ln x$이고, $\exp(2\ln x) = \exp(\ln x)^2$입니다.
:::

:::proof
아래에서 "선형 방정식"은 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 번호이다. 세 경우 모두 $a$와 $b$는 연속함수이다(상수함수, [[power-function-is-continuous]]의 (1), [[exponential-function|지수함수]]의 (2), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). 적분의 계산에는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2), (3)을 쓴다.

**(1).** (i) [[natural-logarithm|자연로그]]의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $2\ln t$로 정한 함수는 $\mathbb{R}_{>0}$ 위에서 $2t^{-1}$의 원시함수이므로, 원시함수와 거듭제곱의 적분의 (2)와 자연로그의 (1)에 의해 $\alpha(x) = \int_1^x 2t^{-1}\,dt = 2\ln x - 2\ln 1 = 2\ln x$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 지수함수의 (1)에 의해 $\exp(2\ln x) = \exp(\ln x)^2 = x^2$이다.

(ii) 같은 항목의 (2)에 의해 $\exp(-\alpha(t)) = \bigl(\exp(\alpha(t))\bigr)^{-1} = (t^2)^{-1}$이므로 $\exp(-\alpha(t))\,b(t) = (t^2)^{-1}t^3 = t$이고, $\int_1^x t\,dt = \tfrac{1}{2}(x^2 - 1)$이다. 선형 방정식의 (2)에 의해 해는 정확히
$$
\begin{aligned}
u(x) &= x^2\bigl(C' + \tfrac{1}{2}(x^2 - 1)\bigr) \\
&= (C' - \tfrac{1}{2})x^2 + \tfrac{1}{2}x^4
\end{aligned}
$$
꼴이다($C'$은 실수). $C = C' - \tfrac{1}{2}$로 두면 $C'$이 실수 전체를 지날 때 $C$도 실수 전체를 지나므로 주장이 성립한다.

(iii) 선형 방정식의 (3)에 의해 해는 (ii)의 식에서 $C' = y_0$인 것이다.

**(2).** $\alpha(x) = \int_0^x 1\,dt = x$이다([[oriented-integral]]의 (4)). [[exponential-function|지수함수]]의 (5)에 의해 $\exp(-t)\exp(t) = 1$이므로 $\int_0^x \exp(-t)\exp(t)\,dt = \int_0^x 1\,dt = x$이다. 선형 방정식의 (3)에 의해 해는 $\exp(x)(y_0 + x)$이다.

**(3).** $1 + t^2 > 0$이므로 $a$의 정의역은 $\mathbb{R}$이다. $\ell(t) = \tfrac{1}{2}\ln(1 + t^2)$로 정한 $\ell : \mathbb{R} \to \mathbb{R}$는 [[chain-rule|연쇄법칙]]의 (2), 자연로그의 (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $\ell'(t) = \tfrac{1}{2}\cdot 2t\,(1 + t^2)^{-1} = a(t)$이므로, $\alpha(x) = \ell(x) - \ell(0) = \tfrac{1}{2}\ln(1 + x^2)$이다($\ln 1 = 0$). [[real-power|실수 거듭제곱]]의 정의와 (3)에 의해 $\exp\bigl(\tfrac{1}{2}\ln(1 + x^2)\bigr) = (1 + x^2)^{1/2} = \sqrt{1 + x^2}$이다. $b = 0$이므로 선형 방정식의 (3)에 의해 해는 $y_0\sqrt{1 + x^2}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[오른쪽의 지수를 바꾼 $y' = y + \exp(2x)$]
(2)에서 오른쪽만 $\exp(2x)$로 바꾸면 $\exp(-t)\exp(2t) = \exp(t)$이고 $\int_0^x \exp(t)\,dt = \exp(x) - 1$이므로, $y(0) = y_0$의 해는
$$
\begin{aligned}
u(x) &= \exp(x)\bigl(y_0 + \exp(x) - 1\bigr) \\
&= (y_0 - 1)\exp(x) + \exp(2x)
\end{aligned}
$$
입니다. $u'(x) = (y_0 - 1)\exp(x) + 2\exp(2x) = u(x) + \exp(2x)$로 맞습니다. 이 경우에는 (2)의 $x\exp(x)$ 같은 항이 생기지 않습니다. 적분할 것이 상수가 아니라 $\exp(t)$이기 때문입니다.
:::

## 확인 질문

:::check[(2)의 해는 $0$이 되는 점이 있는가?]
있습니다. $u(x) = (y_0 + x)\exp(x)$는 $x = -y_0$에서 $0$이고, $\exp(x) > 0$이므로 그 점에서만 $0$입니다. 동차 방정식의 해는 한 점에서 $0$이면 영함수였지만([[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (4)의 (iii)), 동차가 아닌 방정식의 해에는 그런 성질이 없습니다.
:::

:::check[(1)의 해 가운데 $x$가 양수 쪽에서 $0$에 다가갈 때 값이 $0$에 다가가지 않는 것이 있는가?]
없습니다. $|Cx^2 + \tfrac{1}{2}x^4| \le (|C| + \tfrac{1}{2})x^2$($0 < x \le 1$)이므로 모든 해의 값이 $0$에 다가갑니다.
:::
