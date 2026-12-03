---
title: 상수계수 방정식의 예
title_en: Examples of Linear Equations with Constant Coefficients
aliases: [상수계수 방정식의 풀이 예, 공명의 예, examples of constant-coefficient equations, resonance example]
kind: proposition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "y⁽⁴⁾ − y = 0 의 해 공간의 기저가 exp(t), exp(−t), cos t, sin t 라는 것과 한 초깃값 문제의 해, 근 0 이 두 번 겹친 y‴ − y″ = 6t 의 특수해 −3t² − t³ 과 해 전체, 오른쪽이 특성다항식의 복소수 근과 공명하는 y″ + 2y′ + 2y = exp(−t)cos t 의 특수해 (1/2)t exp(−t) sin t 와 해 전체를 구한다."
requires: [real-number-arithmetic, interval, real-valued-function, linear-combination-and-span, linear-independence, polynomial-ring, irreducible-polynomial, factorization-of-real-polynomials, coprime-polynomials-and-bezout, evaluation-homomorphism, cosine-and-sine, exponential-function, linear-equation-of-order-n, constant-coefficient-linear-equation, exponential-solutions-and-repeated-roots, real-solutions-from-complex-roots, general-solution-of-constant-coefficient-equation, undetermined-coefficients]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.3절 Higher-order linear ODEs, 2.3.2소절 Example 2.3.3, Example 2.3.4 (pp.92–93), 2.3.3소절 Exercise 2.3.1 (p.94); 2.5절 Nonhomogeneous equations, 2.5.2소절 Undetermined coefficients (pp.104–107), 2.5.4소절 Exercises 2.5.5, 2.5.6, 2.5.102, 2.5.103 (p.110); 2.6절 Forced oscillations and resonance, 2.6.1소절 Undamped forced motion and resonance (p.112)"
    checked: original
    note: "(1)은 출처 Example 2.3.3(p.92)과 같은 발상(서로 다른 근에서 얻은 해의 일차결합에서 초깃값으로 계수를 구한다)이고, 그 방정식 y‴ − 3y″ − y′ + 3y = 0 의 근은 모두 실수이다. 출처 Exercise 2.3.1(p.94)의 y‴ − y″ + y′ − y = 0 은 (1)처럼 특성다항식이 실근의 일차 인수와 근이 없는 이차 인수 X² + 1 을 함께 가진다. (2)는 출처 Exercise 2.5.5, 2.5.6(p.110)의 y⁽⁴⁾ − 2y‴ + y″ 처럼 근 0 이 두 번 겹친 방정식이고, Exercise 2.5.6 의 오른쪽 e^x + x + sin x 에는 다항식 항 x 가 있다. Example 2.3.4(p.93)의 y⁽⁴⁾ − 3y‴ + 3y″ − y′ = 0 도 근 0 을 가진다. 출처 2.5.2소절(p.105)은 오른쪽이 x³ + 1 이어도 차수 3 인 일반 다항식을 넣어야 한다고 하는데, (2)에서 t²(A + Bt) 의 A 를 남기는 것과 같은 말이다. (3)의 왼쪽 y″ + 2y′ + 2y 는 출처 2.5.2소절의 예 y″ + 2y′ + 2y = cos(2x)(pp.105–106)의 왼쪽과 같고, 거기서는 오른쪽이 근과 공명하지 않는다. (3)의 공명은 2.6.1소절(p.112)이 ω₀ = ω 일 때 x″ + ω²x = (F₀/m) cos(ωt) 에 x_p = At cos(ωt) + Bt sin(ωt) 를 넣어 특수해 (F₀/(2mω)) t sin(ωt) 를 얻는 것과 같은 발상(오른쪽의 cos 이 동차 방정식의 해와 겹쳐 t 를 곱한다)이다. 예시 '$y''' - y'' = 6t$의 초깃값 문제'는 출처 Exercise 2.5.103(p.110)의 y″ + 2y′ + y = x², y(0) = 1, y′(0) = 2 와 같은 발상(다항식 오른쪽의 초깃값 문제)이고, 그 끝의 특수해 하나만으로는 초깃값 조건을 만족하지 못한다는 말은 출처 2.5.2소절(p.105)의 Note(y_c 의 상수를 초깃값으로 먼저 정하고 y_p 를 나중에 더하면 안 되고, y = y_c + y_p 를 먼저 만든 뒤 상수를 정한다)와 같은 내용이다. 확인 질문 '$y'' - y = \\exp(2t) + t$의 해를 모두 구하라'는 출처 2.5.2소절 끝(p.107)의 Ly = e^{2x} + cos x 를 항마다 따로 푸는 예와 Exercise 2.5.102(p.110)의 y″ + 2y = e^x + x³ 과 같은 발상이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, (3.75), (3.76)과 Problems 3.17, 3.18 (p.79)"
    checked: original
    note: "출처 Problem 3.17 (ii)(p.79)는 ẍ + 2ẋ + 2x = exp(t) 를 풀게 하는데, (3)과 왼쪽이 같고 오른쪽은 근과 공명하지 않는다. Problem 3.18(p.79)은 ẍ + ω₀²x = cos(ωt) 에서 ω = ω₀ 인 공명을 따지게 하는데, (3)과 같은 발상(공명하는 cos 오른쪽)이다. 출처는 그 앞(p.79)에서 감쇠가 있는 ẍ + 2ηẋ + ω₀²x = cos(ωt) (3.76)를 들고, η = 0 이면 공명하는 강제항이 진폭이 ∞ 로 가는 해를 낳는다고 한다. 확인 질문 '(3)의 해는 $t$가 커질 때 어떻게 되는가?'가 실수부가 음수인 (3)과 실수부가 0 인 y″ + y = cos t 를 견주는 것도 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 특수해 −3t² − t³ 와 ½t e^{−t} sin t 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathcal{Y}_I$, $\mathsf{D}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, 방정식의 특성다항식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 것이고, "$I$ 위에서 오른쪽이 $g$인 $f$의 방정식"은 [[undetermined-coefficients|미정계수법]]의 것이다. $\exp$는 [[exponential-function]], $\cos$와 $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. (실근 둘과 근이 없는 이차 인수) $\mathbb{R}$ 위의 동차 방정식 $y^{(4)} - y = 0$의 특성다항식은 $X^4 - 1 = (X - 1)(X + 1)(X^2 + 1)$이고, $t$에서의 값이 $\exp(t)$, $\exp(-t)$, $\cos t$, $\sin t$인 네 함수는 그 해 공간의 기저이다. $\mathbb{R}$ 위에서 초깃값 문제 "$y^{(4)} - y = 0$, $y(0) = 1$, $y'(0) = y''(0) = y'''(0) = 0$"의 해는 $t$에서의 값이
   $$
   \tfrac{1}{4}\exp(t) + \tfrac{1}{4}\exp(-t) + \tfrac{1}{2}\cos t
   $$
   인 함수이다.
2. (근 $0$이 두 번 겹친 방정식과 다항식 오른쪽) $I$가 구간이라 하자. $t \in I$에서의 값이 $-3t^2 - t^3$인 함수는 $I$ 위에서 $y''' - y'' = 6t$의 해이다. 이 방정식의 $I$ 위의 해는 정확히, 실수 $c_1$, $c_2$, $c_3$에 대하여 $t$에서의 값이 $c_1 + c_2t + c_3\exp(t) - 3t^2 - t^3$인 함수이다.
3. (복소수 근과 공명하는 오른쪽) $I$가 구간이라 하자. $t \in I$에서의 값이 $\tfrac{1}{2}t\exp(-t)\sin t$인 함수는 $I$ 위에서 $y'' + 2y' + 2y = \exp(-t)\cos t$의 해이다. 이 방정식의 $I$ 위의 해는 정확히, 실수 $c_1$, $c_2$에 대하여 $t$에서의 값이
   $$
   \begin{aligned}
   &\exp(-t)\bigl(c_1\cos t + c_2\sin t\bigr) \\
   &\quad + \tfrac{1}{2}t\exp(-t)\sin t
   \end{aligned}
   $$
   인 함수이다. $\exp(-t)\bigl(A\cos t + B\sin t\bigr)$ 꼴의 함수는 어떤 실수 $A$, $B$에서도 이 방정식의 해가 아니다.
:::

:::english
$\mathcal{Y}_I$, $\mathsf{D}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$ and the characteristic polynomial of an equation are those of the entry on linear equations with constant coefficients, and "the equation of $f$ on $I$ with right-hand side $g$" is that of the entry on undetermined coefficients. $\exp$, $\cos$ and $\sin$ are the usual ones.

1. (Two real roots and a quadratic factor without roots) The characteristic polynomial of the homogeneous equation $y^{(4)} - y = 0$ on $\mathbb{R}$ is $X^4 - 1 = (X - 1)(X + 1)(X^2 + 1)$, and the four functions with values $\exp(t)$, $\exp(-t)$, $\cos t$, $\sin t$ at $t$ form a basis of its solution space. The solution on $\mathbb{R}$ of the initial value problem "$y^{(4)} - y = 0$, $y(0) = 1$, $y'(0) = y''(0) = y'''(0) = 0$" is the function with value
   $$
   \tfrac{1}{4}\exp(t) + \tfrac{1}{4}\exp(-t) + \tfrac{1}{2}\cos t
   $$
   at $t$.
2. (An equation with the root $0$ repeated twice and a polynomial right-hand side) Let $I$ be an interval. The function with value $-3t^2 - t^3$ at $t \in I$ is a solution of $y''' - y'' = 6t$ on $I$. The solutions of this equation on $I$ are exactly the functions with value $c_1 + c_2t + c_3\exp(t) - 3t^2 - t^3$ at $t$ for real numbers $c_1$, $c_2$, $c_3$.
3. (A right-hand side in resonance with complex roots) Let $I$ be an interval. The function with value $\tfrac{1}{2}t\exp(-t)\sin t$ at $t \in I$ is a solution of $y'' + 2y' + 2y = \exp(-t)\cos t$ on $I$. The solutions of this equation on $I$ are exactly the functions with value
   $$
   \begin{aligned}
   &\exp(-t)\bigl(c_1\cos t + c_2\sin t\bigr) \\
   &\quad + \tfrac{1}{2}t\exp(-t)\sin t
   \end{aligned}
   $$
   at $t$ for real numbers $c_1$, $c_2$. No function of the form $\exp(-t)\bigl(A\cos t + B\sin t\bigr)$, for any real numbers $A$, $B$, is a solution of this equation.
:::

## 직관

세 예는 앞의 두 정리를 차례로 씁니다. (1)은 특성다항식을 인수분해해 기저를 적고 초깃값으로 계수를 정하는 동차 방정식의 예입니다. (2)와 (3)은 오른쪽이 동차 방정식의 해와 겹치는 비동차 방정식입니다. (2)에서는 오른쪽 $6t$가 근 $0$에서 오는 해 $1$, $t$와 겹치므로 $t^2$을 곱한 $t^2(A + Bt)$를 넣고, (3)에서는 오른쪽 $\exp(-t)\cos t$가 복소수 근 $-1 \pm i$에서 오는 해와 똑같으므로 $t$를 곱한 꼴을 넣습니다. (3)의 특수해 $\tfrac{1}{2}t\exp(-t)\sin t$에는 $t$가 곱해져 있지만, $\exp(-t)$ 때문에 $t$가 커지면 $0$으로 갑니다. 공명으로 곱해진 $t$ 때문에 해가 끝없이 커지는 것은 근의 실수부가 $0$인 경우입니다. 실수부 $a$가 양수이면 $t$가 없어도 $\exp(at)$ 때문에 커집니다.

## 증명

:::idea
각 특성다항식을 인수분해해 상수계수 방정식의 일반해의 기저를 적고, 미정계수법이 알려 주는 꼴을 넣어 계수를 정한다.
:::

:::hint
(3)에서는 $\exp(-t)$를 떼어 내는 식을 쓰면 계산이 짧습니다. 상수계수 선형 방정식과 특성다항식의 (3)의 (ii)를 $a = -1$, $b = 1$에 써 보세요.
:::

:::proof
"상수계수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "일반해 (n)"은 [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 번호, "미정계수 (n)"은 [[undetermined-coefficients|미정계수법]]의 번호이다. $i = i_{\mathcal{Y}_I}$로 줄여 쓴다.

**(1).** $(X - 1)(X + 1) = X^2 - 1$이고 $(X^2 - 1)(X^2 + 1) = X^4 - 1$이다. $g_1 = X - 1$, $g_2 = X + 1 = X - (-1)$, $g_3 = X^2 + 1 = (X - 0)^2 + 1^2$, $e_1 = e_2 = e_3 = 1$로 둔다. $g_1$, $g_2$는 차수가 $1$이라 기약이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)), $g_3$은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (1)에 의해 기약이며, 셋은 모닉이고 서로 다르다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)에 의해 $g_1$과 $g_2$는 서로소이고, $g_3(1) = g_3(-1) = 2 \ne 0$이므로 그 (2)의 (iv)와 (i)에 의해 $g_1$과 $g_3$, $g_2$와 $g_3$도 서로소이다. 일반해 (1)에 의해 $E_1$, $E_{-1}$, $E_0\cos_1$, $E_0\sin_1$이 해 공간의 기저이다. 상수계수 (1)의 (v)에 의해 $E_0$은 값이 $1$인 상수함수이므로 이 넷은 $t$에서의 값이 $\exp(t)$, $\exp(-t)$, $\cos t$, $\sin t$인 함수이다.

해를 $y = c_1E_1 + c_2E_{-1} + c_3\cos_1 + c_4\sin_1$이라 하자. 상수계수 (1)의 (v), (vi)에 의해 $\mathsf{D}E_{\pm 1} = \pm E_{\pm 1}$, $\mathsf{D}\cos_1 = -\sin_1$, $\mathsf{D}\sin_1 = \cos_1$이므로
$$
\begin{aligned}
y' &= c_1E_1 - c_2E_{-1} \\
&\quad - c_3\sin_1 + c_4\cos_1, \\
y'' &= c_1E_1 + c_2E_{-1} \\
&\quad - c_3\cos_1 - c_4\sin_1, \\
y''' &= c_1E_1 - c_2E_{-1} \\
&\quad + c_3\sin_1 - c_4\cos_1
\end{aligned}
$$
이다. [[exponential-function|지수함수]]의 $\exp(0) = 1$과 [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $t = 0$을 넣으면 초깃값 조건은
$$
\begin{aligned}
c_1 + c_2 + c_3 &= 1, \\
c_1 - c_2 + c_4 &= 0, \\
c_1 + c_2 - c_3 &= 0, \\
c_1 - c_2 - c_4 &= 0
\end{aligned}
$$
이다. 첫째와 셋째 식에서 $c_1 + c_2 = 1/2$, $c_3 = 1/2$이고, 둘째와 넷째 식에서 $c_1 - c_2 = 0$, $c_4 = 0$이다. 따라서 $c_1 = c_2 = 1/4$, $c_3 = 1/2$, $c_4 = 0$이고, 일반해 (2)의 (i)에 의해 초깃값 문제의 해는 이것 하나이다.

**(2).** 특성다항식은 $f = X^3 - X^2 = X^2(X - 1)$이다. 미정계수 (1)을 $r = 0$에 쓰면 $f = (X - 0)^2(X - 1)$이고 $(X - 1)(0) = -1 \ne 0$이므로 $m = 2$, $q = X - 1$이다. 오른쪽 $6t$는 $E_0$이 값이 $1$인 상수함수이므로 $P = 6\,p_1|_I$, $d = 1$인 $PE_0$이다. 미정계수 (2)의 (i)에 의해 $A$, $B$가 실수일 때 $t$에서의 값이 $t^2(A + Bt) = At^2 + Bt^3$인 함수 가운데 해가 정확히 하나 있다. $y = At^2 + Bt^3$이면 $y'' = 2A + 6Bt$, $y''' = 6B$이므로
$$
y''' - y'' = (6B - 2A) - 6Bt
$$
이다. 이것이 $6t$와 같은 함수인 것은 [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 (2)의 $p_0|_I$, $p_1|_I$의 일차독립에 의해 정확히 $6B - 2A = 0$이고 $-6B = 6$일 때, 곧 $B = -1$, $A = -3$일 때이다. 따라서 $-3t^2 - t^3$은 해이다.

해 전체: $g_1 = X - 0$, $e_1 = 2$, $g_2 = X - 1$, $e_2 = 1$로 두면 둘은 서로 다른 모닉 기약 다항식이고, 서로소인 다항식과 베주 항등식의 (5)에 의해 $X^2$과 $X - 1$은 서로소이다. 일반해 (1)에 의해 $E_0$, $(p_1|_I)E_0$, $E_1$, 곧 $t$에서의 값이 $1$, $t$, $\exp(t)$인 함수가 동차 방정식의 해 공간의 기저이고, 일반해 (2)의 (ii)에 의해 해는 정확히 진술의 함수들이다.

**(3).** 특성다항식은 $f = X^2 + 2X + 2 = (X + 1)^2 + 1$이다. $a = -1$, $b = 1$, $h = (X - a)^2 + b^2$이라 하면 $f = h$이므로 미정계수 (3)의 $k$, $q$는 $k = 1$, $q = 1$이다($h \nmid 1$). 오른쪽은 $P = p_0|_I$, $R = o$, $d = 0$인 $E_{-1}(P\cos_1 + R\sin_1)$이다. 미정계수 (4)의 (i)에 의해 $A$, $B$가 실수일 때 $y = (p_1|_I)E_{-1}(A\cos_1 + B\sin_1)$ 꼴의 해가 정확히 하나 있다. $u = (p_1|_I)(A\cos_1 + B\sin_1)$로 두면 $y = E_{-1}u$이고, 상수계수 (3)의 (ii)를 $k = 1$에 쓰면 $f(\mathsf{D})y = h(\mathsf{D})(E_{-1}u) = E_{-1}(\mathsf{D}^2u + u)$이다. 상수계수 (1)의 (ii), (iv), (vi)의 곱의 미분으로
$$
\begin{aligned}
\mathsf{D}u &= A\cos_1 + B\sin_1 \\
&\quad + (p_1|_I)(-A\sin_1 + B\cos_1), \\
\mathsf{D}^2u &= 2(-A\sin_1 + B\cos_1) - u
\end{aligned}
$$
이므로 $\mathsf{D}^2u + u = 2B\cos_1 - 2A\sin_1$이다. 따라서 $f(\mathsf{D})y = E_{-1}(2B\cos_1 - 2A\sin_1)$이고, $y \in \mathcal{Y}_I$이며 오른쪽 $E_{-1}\cos_1$이 $\mathcal{Y}_I$에 들므로 상수계수 (2)의 (ii)에 의해 $y$가 해인 것은 정확히 이것이 $E_{-1}\cos_1$과 같을 때이다. 상수계수 (3)의 (iii)에 의해 $E_{-1}$을 곱하는 것은 단사이고, 복소수 근 해의 기저 $\cos_1$, $\sin_1$은 일차독립이므로([[real-solutions-from-complex-roots|복소수 근에서 얻는 실수 해]]의 (2)를 $a = 0$, $b = 1$, $k = 1$에 쓴다) 그것은 정확히 $2B = 1$, $-2A = 0$일 때이다. $A = 0$, $B = 1/2$이므로 $\tfrac{1}{2}t\exp(-t)\sin t$는 해이다.

해 전체: $p = q = 2$이면 $\Delta = 4 - 8 = -4 < 0$이고 일반해 (4)의 (iii)에서 $a = -1$, $b = \sqrt{4}/2 = 1$이므로 $E_{-1}\cos_1$, $E_{-1}\sin_1$이 동차 방정식의 해 공간의 기저이다. 일반해 (2)의 (ii)에 의해 해는 정확히 진술의 함수들이다.

마지막 문장: $k = 1 \ge 1$이고 $P$의 $p_0|_I$의 계수가 $1 \ne 0$이므로 미정계수 (4)의 (iii)을 $d = 0$에 쓰면 된다. 직접 보면, $u = A\cos_1 + B\sin_1$일 때 $\mathsf{D}^2u + u = o$이므로 $f(\mathsf{D})(E_{-1}u) = o$이고, 이것은 $E_{-1}\cos_1$과 같지 않다($t = 0$에서의 값이 $0$과 $1$이다). $\blacksquare$
:::

## 예시와 반례

:::example[$y''' - y'' = 6t$의 초깃값 문제]
$\mathbb{R}$ 위에서 $y(0) = 0$, $y'(0) = 0$, $y''(0) = 0$인 해를 구해 봅니다. (2)에 의해 해는 $y = c_1 + c_2t + c_3\exp(t) - 3t^2 - t^3$ 꼴이고, $y' = c_2 + c_3\exp(t) - 6t - 3t^2$, $y'' = c_3\exp(t) - 6 - 6t$입니다. $t = 0$을 넣으면 $c_1 + c_3 = 0$, $c_2 + c_3 = 0$, $c_3 - 6 = 0$이므로 $c_3 = 6$, $c_1 = c_2 = -6$입니다. 해는
$$
-6 - 6t + 6\exp(t) - 3t^2 - t^3
$$
입니다. 오른쪽이 영함수가 아니어도 초깃값은 해 전체의 식에 넣어 정합니다. 특수해 $-3t^2 - t^3$ 하나만으로는 $y''(0) = -6$이라 조건을 만족하지 못합니다.
:::

:::counterexample[$\exp(-t)\cos t$를 오른쪽에 둔 $y'' + 2y' + 2y$에서 $t$를 곱하지 않은 꼴]
(3)의 마지막 문장이 이것입니다. $\exp(-t)\cos t$와 $\exp(-t)\sin t$는 동차 방정식 $y'' + 2y' + 2y = 0$의 해이므로, 그 일차결합을 넣으면 왼쪽은 영함수가 되어 오른쪽 $\exp(-t)\cos t$를 만들 수 없습니다. 미정계수법의 (4)의 꼴에서 $k = 1$인 $t$가 필요한 까닭입니다.
:::

## 확인 질문

:::check[$y'' - y = \exp(2t) + t$의 해를 모두 구하라]
미정계수법의 (5)에 의해 오른쪽 $\exp(2t)$와 $t$에 대한 해를 따로 구해 더합니다. $2$는 $X^2 - 1$의 근이 아니므로 $A\exp(2t)$를 넣으면 $(4A - A)\exp(2t) = \exp(2t)$에서 $A = 1/3$입니다. $0$도 근이 아니므로 $C + Dt$를 넣으면 $-(C + Dt) = t$에서 $C = 0$, $D = -1$입니다. $X^2 - 1 = (X - 1)(X + 1)$이므로 해는 정확히 $c_1\exp(t) + c_2\exp(-t) + \tfrac{1}{3}\exp(2t) - t$ 꼴입니다.
:::

:::check[(3)의 해는 $t$가 커질 때 어떻게 되는가?]
$t \ge 0$이면 $|\tfrac{1}{2}t\exp(-t)\sin t| \le \tfrac{1}{2}t\exp(-t)$이고, 동차 방정식의 해 부분도 $|\exp(-t)(c_1\cos t + c_2\sin t)| \le (|c_1| + |c_2|)\exp(-t)$입니다. 공명으로 $t$가 곱해져 있어도 근의 실수부 $-1$이 음수라 $\exp(-t)$가 이기고, $t\exp(-t)$와 $\exp(-t)$는 $t$가 커지면 $0$으로 가므로 모든 해가 $0$으로 갑니다. 실수부가 $0$인 $y'' + y = \cos t$에서는 특수해 $\tfrac{1}{2}t\sin t$가 끝없이 커지는 값을 가집니다.
:::
