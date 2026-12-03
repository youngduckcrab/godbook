---
title: 적분으로 푸는 방정식 y′ = f(x)
title_en: Equations Solved by Integration
aliases: [y′ = f(x), y′′ = f(x), 적분으로 푸는 미분방정식, integrals as solutions]
kind: theorem
field: ordinary-differential-equations
msc: ["34A05"]
level: undergrad
summary: 직사각형 위의 연속함수 F 에 대하여 구간 위에서 미분방정식 y′ = F(x, y) 의 해를 정의하고, 구간 위의 연속함수 f 에 대하여 구간 I′ 위에서 도함수가 f 인 함수는 정확히 x 에서의 값이 C + ∫ f (a 부터 x 까지)인 함수이고, 초깃값 문제 y′ = f(x), y(x₀) = y₀ 은 x₀ 을 품는 모든 구간에서 해를 정확히 하나 가진다. 이계도함수가 f 인 함수는 상수 둘로 정해진다.
requires: [real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, oriented-integral, linearity-of-the-integral, continuously-differentiable, fundamental-theorem-of-calculus-second-form, antiderivative-and-integral-of-power, natural-logarithm, higher-derivative, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.1절 Integrals as solutions, 식 (1.1)과 그 뒤의 'general solution' 문단 (p.21), 식 (1.2)와 그 확인 (p.22), Example 1.1.6 (p.25); 1.2절 Example 1.2.1 (p.29), 연습문제 1.2.106 (p.32)"
    checked: original
    note: "출처는 y′ = f(x) 의 양변을 적분해 y(x) = ∫f(x)dx + C 를 얻고 '이것이 실제로 일반해(general solution)이다'라고 적으며(p.21), 초깃값 y(x₀) = y₀ 이면 해가 y(x) = ∫_{x₀}^{x} f(t)dt + y₀ (식 (1.2))이라고 한 뒤 미적분의 기본정리로 미분해 해임을 확인한다(p.22). 이 대목은 모든 해가 이 꼴이라는 것을 증명하지 않고, f 의 연속과 해의 정의역을 적지 않는다. 이 항목은 f 를 구간 위의 연속함수로, 해를 구간 위의 함수로 두고 (1)에서 두 방향을 모두 증명한다. (3)은 출처 Example 1.1.6(p.25)이 x″ = t² 을 v = x′ 로 두고 두 번의 1계 방정식으로 푸는 것과 같은 발상이며, 출처는 그 계산을 연습문제 1.1.1(p.25)로 남긴다. 예시 '$y'' = 6x$의 해'는 Example 1.1.6 과 같은 발상이고(다항식인 이계도함수, 두 초깃값), 연습문제 1.1.8(p.25, y″ = sin x)도 같은 꼴이다. 예시 '두 구간 위의 $y' = x^{-1}$'은 출처 1.2절 Example 1.2.1(p.29, y′ = 1/x, y(0) = 0 의 일반해 y = ln|x| + C 와 x = 0 에서 해가 없다는 것)과 같은 방정식이고, 이 항목은 두 구간의 상수가 따로 정해진다는 것을 본다. 출처 연습문제 1.2.106(p.32)은 연속인 f 에 대하여 y′ = f(x) 가 모든 x 에서 해를 갖는지 묻는데, (2)가 그 물음에 답한다. 확인 질문 '$\\mathbb{R}$ 위에서 네 번 미분해 $0$이 되는 함수는 상수 몇 개로 정해지는가?'는 출처 연습문제 1.1.107(p.26, y⁗ = 0 의 일반해와 상수의 개수)과 같은 물음이다. 확인 질문 '$\\mathbb{R}$ 위의 초깃값 문제 $y' = 2x + 1$, $y(0) = 5$의 해는?'은 출처 Example 1.1.1(p.21, y′ = 3x²)과 연습문제 1.1.2(p.25, y′ = x² + x, y(1) = 3)와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우의 문장, 1단원 진술을 4단원 리우빌 공식이 쓰는 꼴). 자기 검토에서 거짓이던 문장 3건과 넓던 일반화 2건, 메모의 블록 제목 3건을 고쳤다."
added: 2026-12-02
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 연산, 상수함수, 제한은 [[real-valued-function]]의 것이며, 연속과 연속함수는 [[continuous-function]]의 것이다. 미분가능, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 방향 있는 적분 $\int_\alpha^\beta f$와 "$\alpha$와 $\beta$ 사이"는 [[oriented-integral]]의 것이며, 원시함수는 [[antiderivative-and-integral-of-power]]의 것이다. "2번 미분가능"과 이계도함수 $u''$은 [[higher-derivative]]의 것이고, 초깃값 문제와 그 해는 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 것이다.

**미분방정식의 해.** $I$, $J$가 구간이고 $F : I \times J \to \mathbb{R}$가 연속함수이며, $I'$이 구간이고 $I' \subseteq I$라 하자. 함수 $u : I' \to \mathbb{R}$가 $I'$ 위에서 미분방정식 $y' = F(x, y)$의 **해**(solution)라는 것은 정확히 모든 $x \in I'$에서 $u(x) \in J$이고, $u$가 미분가능한 함수이며 모든 $x \in I'$에서 $u'(x) = F(x, u(x))$일 때이다. 곧 초깃값 문제의 해의 정의의 (a)와 (b)가 성립할 때이고, 이것은 정확히 $I'$의 어느 한 점 $x_1$에서(그리고 그때 모든 점 $x_1$에서) $u$가 초깃값 문제 $y' = F(x, y)$, $y(x_1) = u(x_1)$의 해일 때이다.

아래에서 $I$는 구간이고 $f : I \to \mathbb{R}$는 연속함수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $f$는 $I$의 어느 두 점 사이에서도 적분가능하다.

1. (도함수가 $f$인 함수 전체) $I'$이 구간이고 $I' \subseteq I$이며 $a \in I'$이라 하자. 함수 $u : I' \to \mathbb{R}$가 미분가능한 함수이고 모든 $x \in I'$에서 $u'(x) = f(x)$인 것, 곧 $u$가 $I'$ 위에서 미분방정식 $y' = f(x)$($F(x, y) = f(x)$로 정한 $F : I \times \mathbb{R} \to \mathbb{R}$)의 해인 것은 정확히 모든 $x \in I'$에서
   $$
   u(x) = u(a) + \int_a^x f
   $$
   일 때이다. 따라서 $I'$ 위에서 도함수가 $f|_{I'}$인 함수는 정확히, 실수 $C$에 대하여 $x$에서의 값이 $C + \int_a^x f$인 함수들이고, 서로 다른 $C$는 서로 다른 함수를 준다.
2. (초깃값 문제) $x_0 \in I$이고 $y_0$이 실수라 하자. $F(x, y) = f(x)$로 정한 $F : I \times \mathbb{R} \to \mathbb{R}$는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (2)의 (i)에 의해 연속이다. $I'$이 구간이고 $x_0 \in I' \subseteq I$이면, $I'$ 위에서 초깃값 문제
   $$
   y' = f(x), \qquad y(x_0) = y_0
   $$
   의 해는 정확히 하나 있고, 그것은 $x$에서의 값이 $y_0 + \int_{x_0}^{x} f$인 함수 $I' \to \mathbb{R}$이다. 특히 $I$ 위의 해가 있고, $I'$ 위의 해는 $I$ 위의 해의 제한이다.
3. (이계도함수가 $f$인 함수) $I'$이 구간이고 $I' \subseteq I$이며 $a \in I'$이라 하자. $t \in I'$에서의 값이 $\int_a^t f$인 함수를 $\Phi_a : I' \to \mathbb{R}$라 하면 $\Phi_a$는 연속함수이다. 함수 $u : I' \to \mathbb{R}$가 2번 미분가능하고 $u'' = f|_{I'}$인 것은 정확히 실수 $C_0$, $C_1$이 있어 모든 $x \in I'$에서
   $$
   u(x) = C_0 + C_1 (x - a) + \int_a^x \Phi_a
   $$
   일 때이다. 이때 $C_0 = u(a)$이고 $C_1 = u'(a)$이다. 따라서 실수 $y_0$, $y_1$마다 $I'$ 위에서 2번 미분가능하고 $u'' = f|_{I'}$, $u(a) = y_0$, $u'(a) = y_1$인 함수 $u$가 정확히 하나 있다.
:::

:::english
Intervals are as in the entry on intervals; real-valued functions, their operations, constant functions and restrictions are as in the entry on real-valued functions; continuity and continuous functions are as in the entry on continuous functions. Differentiability, differentiable functions and derivatives are as in the entry on derivatives; the oriented integral $\int_\alpha^\beta f$ and "between $\alpha$ and $\beta$" are as in the entry on oriented integrals; antiderivatives are as in the corresponding entry. "Twice differentiable" and the second derivative $u''$ are as in the entry on higher derivatives, and initial value problems and their solutions are as in the entry on initial value problems and the integral equation.

**Solutions of a differential equation.** Let $I$ and $J$ be intervals, $F : I \times J \to \mathbb{R}$ a continuous function, and $I'$ an interval with $I' \subseteq I$. A function $u : I' \to \mathbb{R}$ is a **solution** on $I'$ of the differential equation $y' = F(x, y)$ precisely when $u(x) \in J$ for all $x \in I'$, $u$ is a differentiable function, and $u'(x) = F(x, u(x))$ for all $x \in I'$. That is, conditions (a) and (b) in the definition of a solution of an initial value problem hold; this happens precisely when, for some point $x_1$ of $I'$ (and then for every point $x_1$), $u$ is a solution of the initial value problem $y' = F(x, y)$, $y(x_1) = u(x_1)$.

Throughout the rest, $I$ is an interval and $f : I \to \mathbb{R}$ is a continuous function. By part (4) of the second form of the fundamental theorem of calculus, $f$ is integrable between any two points of $I$.

1. (All functions with derivative $f$) Let $I'$ be an interval with $I' \subseteq I$ and let $a \in I'$. A function $u : I' \to \mathbb{R}$ is a differentiable function with $u'(x) = f(x)$ for all $x \in I'$, that is, a solution on $I'$ of the differential equation $y' = f(x)$ (with $F : I \times \mathbb{R} \to \mathbb{R}$ defined by $F(x, y) = f(x)$), precisely when, for all $x \in I'$,
   $$
   u(x) = u(a) + \int_a^x f.
   $$
   Hence the functions on $I'$ whose derivative is $f|_{I'}$ are exactly the functions with value $C + \int_a^x f$ at $x$, for real numbers $C$, and distinct $C$ give distinct functions.
2. (Initial value problem) Let $x_0 \in I$ and let $y_0$ be a real number. The function $F : I \times \mathbb{R} \to \mathbb{R}$ defined by $F(x, y) = f(x)$ is continuous by part (2)(i) of the entry on continuous functions on a closed rectangle. If $I'$ is an interval with $x_0 \in I' \subseteq I$, then the initial value problem
   $$
   y' = f(x), \qquad y(x_0) = y_0
   $$
   has exactly one solution on $I'$, namely the function $I' \to \mathbb{R}$ whose value at $x$ is $y_0 + \int_{x_0}^{x} f$. In particular there is a solution on $I$, and the solution on $I'$ is the restriction of the solution on $I$.
3. (Functions with second derivative $f$) Let $I'$ be an interval with $I' \subseteq I$ and let $a \in I'$. Let $\Phi_a : I' \to \mathbb{R}$ be the function whose value at $t \in I'$ is $\int_a^t f$; then $\Phi_a$ is a continuous function. A function $u : I' \to \mathbb{R}$ is twice differentiable with $u'' = f|_{I'}$ precisely when there are real numbers $C_0$, $C_1$ such that for all $x \in I'$
   $$
   u(x) = C_0 + C_1 (x - a) + \int_a^x \Phi_a.
   $$
   In that case $C_0 = u(a)$ and $C_1 = u'(a)$. Consequently, for all real numbers $y_0$, $y_1$ there is exactly one function $u$ on $I'$ that is twice differentiable with $u'' = f|_{I'}$, $u(a) = y_0$ and $u'(a) = y_1$.
:::

## 직관

미분방정식 $y' = f(x)$는 "도함수를 알 때 함수를 찾아라"라는 물음입니다. 속도를 알고 위치를 찾는 일과 같습니다. 속도만으로는 출발점을 알 수 없으니 위치는 상수 하나만큼 정해지지 않고, 한 시각의 위치를 알려 주면 그 상수가 정해집니다. (1)의 $u(a)$가 그 출발점입니다.

이 방정식에서는 해를 구하는 일이 적분 하나로 끝나고, 해가 정의역의 구간 전체에서 있습니다. 거리공간과 완비성 강의의 피카르 정리는 짧은 구간의 해만 주었지만, 여기서는 $f$가 연속인 구간 어디에서나 $y_0 + \int_{x_0}^x f$가 해입니다. 이렇게 되는 것은 오른쪽이 찾는 함수의 값 $y$를 담지 않기 때문입니다.

"모든 해가 이 꼴"이라는 것은 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2), 곧 도함수가 같은 두 함수는 상수만큼 다르다는 사실에서 나옵니다. 이 사실은 정의역이 구간일 때의 것입니다. 정의역이 두 구간으로 떨어져 있으면 조각마다 상수를 따로 잡을 수 있고, 아래 예시가 그것을 보여 줍니다.

이계도함수가 주어지면 적분을 두 번 하고 상수가 둘 생깁니다((3)). 가속도에서 위치를 찾으려면 처음 위치와 처음 속도가 둘 다 필요한 것과 같습니다.

## 증명

:::idea
도함수가 같은 두 함수는 구간 위에서 상수만큼 다르다는 것을, 미적분의 기본정리가 주는 원시함수, 곧 $x$에서의 값이 $\int_a^x f$인 함수에 쓴다. 이계는 $u'$에 한 번, $u$에 한 번 쓴다.
:::

:::hint
$F_a(x) = \int_a^x f$로 두면 $F_a' = f$이고 $F_a(a) = 0$입니다. $u$와 $F_a$의 도함수가 같으면 무엇을 알 수 있습니까?
:::

:::hint
(3)에서는 $u'$이 (1)의 조건을 만족합니다. 그 결과로 얻은 $u'$의 꼴은 연속함수이므로 (1)을 한 번 더 쓸 수 있습니다.
:::

:::proof
**미분방정식의 해.** 마지막 문장: (a)와 (b)가 성립하면 아무 점 $x_1 \in I'$에서 (c) $u(x_1) = u(x_1)$이 성립하므로 $u$는 $y(x_1) = u(x_1)$인 초깃값 문제의 해이다. 거꾸로 어느 한 점 $x_1$에서 그 초깃값 문제의 해이면, 해의 정의에 의해 (a)와 (b)가 성립한다.

**(1).** 둘째 문장의 "곧"은 위의 정의를 $J = \mathbb{R}$에 쓴 것이다($u(x) \in \mathbb{R}$는 늘 성립한다). [[continuous-function]]의 (5)에 의해 $f|_{I'}$은 $I'$ 위의 연속함수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리의 둘째 꼴]]을 구간 $I'$, 함수 $f|_{I'}$, 밑점 $a$에 쓰자. [[oriented-integral]]의 (5)에 의해 $a$와 $x$ 사이에서 $f|_{I'}$과 $f$의 값이 같으므로 $\int_a^x f|_{I'} = \int_a^x f$이다. 그러므로 $F_a(x) = \int_a^x f$로 정한 $F_a : I' \to \mathbb{R}$는 그 항목의 (4)에 의해 미분가능한 함수이고 $F_a' = f|_{I'}$이며, (6)에 의해 $F_a(a) = 0$이다.

$u$가 미분가능한 함수이고 모든 $x \in I'$에서 $u'(x) = f(x)$라 하자. 그러면 모든 $x \in I'$에서 $u'(x) = F_a'(x)$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 실수 $C$가 있어 모든 $x \in I'$에서 $u(x) = F_a(x) + C$이다. $x = a$를 넣으면 $u(a) = 0 + C = C$이다. 따라서 $u(x) = u(a) + \int_a^x f$이다.

거꾸로 모든 $x \in I'$에서 $u(x) = u(a) + \int_a^x f$라 하자. 곧 $u = F_a + k$이고 $k$는 $I'$ 위의 값이 $u(a)$인 상수함수이다. [[derivative]]의 (1)에 의해 $k$는 미분가능한 함수이고 $k' = 0$이므로, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $u$는 미분가능한 함수이고 모든 $x \in I'$에서 $u'(x) = F_a'(x) + 0 = f(x)$이다.

나머지 문장: 앞의 두 문단에 의해, 도함수가 $f|_{I'}$인 함수 $u$는 $C = u(a)$로 둔 $C + F_a$이고, 거꾸로 실수 $C$마다 $C + F_a$는 둘째 문단의 계산과 같은 이유로 도함수가 $f|_{I'}$이다. $C \ne C'$이면 두 함수의 $a$에서의 값이 $C$와 $C'$으로 다르므로 두 함수는 다르다([[real-valued-function]]의 (2)).

**(2).** [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 (3)을 $J = \mathbb{R}$, $\varphi = f$로 쓴다. 그 (3)의 (ii)에 의해 $I'$ 위의 해는 많아야 하나이고, $x$에서의 값이 $y_0 + \int_{x_0}^x f$인 함수의 값은 모두 $J = \mathbb{R}$에 들므로 이 함수가 그 해이다. $I'$ 위의 해와 $I$ 위의 해는 $x \in I'$에서 같은 값 $y_0 + \int_{x_0}^x f$를 가지므로, [[real-valued-function]]의 (2)와 (6)에 의해 앞의 것은 뒤의 것의 제한이다.

**(3).** (1)의 증명에서처럼 $\Phi_a = F_a$는 미분가능한 함수이고 $\Phi_a' = f|_{I'}$이며, [[continuously-differentiable|연속미분가능한 함수]]의 (1)에 의해(도함수 $f|_{I'}$이 연속이므로 $\Phi_a$는 연속미분가능하다) 연속함수이다. 따라서 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\Phi_a$는 $I'$의 어느 두 점 사이에서도 적분가능하고, $\Psi(x) = \int_a^x \Phi_a$로 정한 $\Psi : I' \to \mathbb{R}$는 미분가능한 함수이며 $\Psi' = \Phi_a$, $\Psi(a) = 0$이다(같은 항목의 (6)).

$u$가 2번 미분가능하고 $u'' = f|_{I'}$이라 하자. [[higher-derivative]]의 (1)에 의해 $u$는 미분가능한 함수이고 $u'$도 미분가능한 함수이며 $u'' = (u')'$이다. 따라서 $u'$은 (1)의 조건을 만족하고, (1)에 의해 모든 $x \in I'$에서 $u'(x) = u'(a) + \Phi_a(x)$이다. 이제 $g(x) = u'(a) + \Phi_a(x)$로 정한 $g : I' \to \mathbb{R}$는 상수함수와 연속함수의 합이므로 연속함수이고([[continuous-function]]의 (4), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)), $u' = g$이다. (1)을 구간 $I'$, 연속함수 $g$, 점 $a$에 쓰면 모든 $x \in I'$에서 $u(x) = u(a) + \int_a^x g$이다. [[linearity-of-the-integral|적분의 선형성]]의 (6)과 [[oriented-integral]]의 (4)에 의해
$$
\begin{aligned}
\int_a^x g &= \int_a^x u'(a)\,dt + \int_a^x \Phi_a \\
&= u'(a)(x - a) + \int_a^x \Phi_a
\end{aligned}
$$
이다. 따라서 $C_0 = u(a)$, $C_1 = u'(a)$로 두면 원하는 꼴이다.

거꾸로 실수 $C_0$, $C_1$이 있어 모든 $x \in I'$에서 $u(x) = C_0 + C_1(x - a) + \Psi(x)$라 하자. [[derivative]]의 (1)에 의해 $x$에서의 값이 $C_0 + C_1(x - a) = C_1 x + (C_0 - C_1 a)$인 함수는 미분가능한 함수이고 도함수는 값이 $C_1$인 상수함수이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $u$는 미분가능한 함수이고 모든 $x \in I'$에서 $u'(x) = C_1 + \Phi_a(x)$이다. 다시 같은 두 항목에 의해 $u'$은 미분가능한 함수이고 $(u')' = 0 + \Phi_a' = f|_{I'}$이다. [[higher-derivative]]의 (1)에 의해 $u$는 $1$번 미분가능하고 $u^{(1)} = u'$이며, 같은 항목의 (2)에 의해 $u^{(1)}$이 미분가능한 함수이므로 $u$는 $2$번 미분가능하고, (1)에 의해 $u'' = (u')' = f|_{I'}$이다. 또 $u(a) = C_0 + 0 + \Psi(a) = C_0$이고 $u'(a) = C_1 + \Phi_a(a) = C_1$이다($\Phi_a(a) = 0$).

마지막 문장: 앞의 두 문단에 의해 그런 $u$는 정확히 $C_0 = y_0$, $C_1 = y_1$로 둔 함수 하나이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' = 6x$의 해]
$I = \mathbb{R}$, $f(x) = 6x$, $a = 0$으로 (3)을 씁니다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\Phi_0(t) = \int_0^t 6s\,ds = 3t^2$이고 $\int_0^x \Phi_0 = \int_0^x 3t^2\,dt = x^3$입니다. 그러므로 $\mathbb{R}$ 위에서 2번 미분가능하고 이계도함수가 $6x$인 함수는 정확히
$$
u(x) = C_0 + C_1 x + x^3
$$
꼴이고, 예를 들어 $u(0) = 1$, $u'(0) = -1$이면 $u(x) = 1 - x + x^3$입니다. 다시 미분하면 $u'(x) = -1 + 3x^2$, $u''(x) = 6x$로 맞습니다.
:::

:::example[두 구간 위의 $y' = x^{-1}$]
$f(x) = x^{-1}$은 $\mathbb{R}_{>0} = \{x \in \mathbb{R} : 0 < x\}$ 위에서도, $\{x \in \mathbb{R} : x < 0\}$ 위에서도 연속입니다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). $\mathbb{R}_{>0}$ 위에서 $a = 1$로 (1)을 쓰면, [[natural-logarithm|자연로그]]의 정의에 의해 도함수가 $x^{-1}$인 함수는 정확히 $\ln x + C$ 꼴입니다.

음수 쪽 구간에서는 $v(x) = \ln(-x)$가 [[chain-rule|연쇄법칙]]의 (2)와 자연로그의 (2)에 의해 미분가능하고 $v'(x) = (-x)^{-1}\cdot(-1) = x^{-1}$입니다. 그래서 (1)과 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 그 구간에서 도함수가 $x^{-1}$인 함수는 정확히 $\ln(-x) + C'$ 꼴입니다.

두 구간의 상수 $C$와 $C'$은 서로 아무 관계가 없습니다. 예를 들어 $x > 0$이면 $\ln x$, $x < 0$이면 $\ln(-x) + 5$로 정한 함수를 두 구간으로 각각 제한하면 둘 다 도함수가 $x^{-1}$입니다. $0$이 아닌 실수 전체의 집합은 구간이 아니므로, 두 조각을 한꺼번에 "상수 하나"로 묶는 (1)을 쓸 수 없습니다.
:::

:::counterexample[원시함수가 없는 오른쪽]
$f$의 연속을 빼면 해가 아예 없을 수 있습니다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (5)의 함수 $f : [-1, 1] \to \mathbb{R}$($x < 0$이면 $-1$, $f(0) = 1$, $0 < x$이면 $1$)는 리만 적분가능하지만 원시함수를 갖지 않습니다. 따라서 $[-1, 1]$ 위에서 미분가능하고 모든 $x$에서 $u'(x) = f(x)$인 함수 $u$는 없습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 위의 초깃값 문제 $y' = 2x + 1$, $y(0) = 5$의 해는?]
(2)에 의해 해는 하나이고 $u(x) = 5 + \int_0^x (2t + 1)\,dt = 5 + x^2 + x$입니다. $u'(x) = 2x + 1$, $u(0) = 5$로 맞습니다.
:::

:::check[$\mathbb{R}$ 위에서 네 번 미분해 $0$이 되는 함수는 상수 몇 개로 정해지는가?]
네 개입니다. $u$가 4번 미분가능하고 $u^{(4)} = 0$이라 합시다. [[higher-derivative]]의 (4)를 $u$에, 다시 $u'$에 쓰면 $u''$은 2번 미분가능하고 $(u'')'' = u^{(4)} = 0$입니다. (3)을 $f = 0$, $a = 0$에 쓰면 $u'' = C_0 + C_1 x$이고, 다시 (3)을 이 연속함수에 쓰면 $\Phi_0(t) = \int_0^t (C_0 + C_1 s)\,ds = C_0 t + C_1 t^2/2$이고 $u(x) = D_0 + D_1 x + C_0 x^2/2 + C_1 x^3/6$ 꼴입니다($D_0 = u(0)$, $D_1 = u'(0)$). 거꾸로 이 꼴의 함수는 네 번 미분하면 $0$입니다. 서로 다른 네 상수의 묶음은 서로 다른 함수를 주므로($u(0)$, $u'(0)$, $u''(0)$, $u'''(0)$이 $D_0$, $D_1$, $C_0$, $C_1$입니다) 상수는 넷입니다.
:::
