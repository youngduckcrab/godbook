---
title: 미정계수법
title_en: The Method of Undetermined Coefficients
aliases: [미정계수법, 특수해의 꼴, 공명하는 오른쪽, method of undetermined coefficients, undetermined coefficients, particular solution of constant-coefficient equation]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "상수계수 선형 방정식의 오른쪽이 (d차 이하 다항식 꼴 함수)·exp(rt) 이면, r 이 특성다항식의 m 겹 근일 때 t^m Q(t)exp(rt) (Q 는 d차 이하) 꼴의 해가 정확히 하나 있고, 오른쪽이 exp(at)(P(t)cos(bt) + R(t)sin(bt)) 이면 (X − a)² + b² 가 특성다항식을 k 번 나눌 때 t^k exp(at)(Q(t)cos(bt) + S(t)sin(bt)) 꼴의 해가 정확히 하나 있다. m ≥ 1 이고 P 의 차수가 d 이면 t^m 을 곱하지 않은 꼴의 해는 없다."
requires: [mathematical-induction, strong-induction, real-number-arithmetic, power-of-a-real-number, interval, real-valued-function, real-function-space, subspace, linear-map, linear-combination-and-span, linear-independence, basis, dimension, kernel-and-range, injective-iff-surjective-equal-dimension, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, evaluation-homomorphism, coprime-polynomials-and-bezout, power-of-linear-map, polynomial-of-linear-map, kernel-decomposition, factorization-of-real-polynomials, linear-equation-of-order-n, constant-coefficient-linear-equation, exponential-solutions-and-repeated-roots, real-solutions-from-complex-roots]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.5절 Nonhomogeneous equations, 2.5.2소절 Undetermined coefficients (pp.105–107); 2.5.4소절 Exercises (p.110); 2.6.1소절 Undamped forced motion and resonance (p.111)"
    checked: original
    note: "출처 2.5.2소절은 미정계수법을 'The trick is to somehow, in a smart way, guess one particular solution' 으로 시작하는 요령으로 쓰고, 늘 그런 꼴의 해가 있다는 것은 보이지 않는다. 다항식 오른쪽 2x + 1 에 Ax + B 를 넣는 예(p.105)와 'you should not forget the lower degree terms' 라는 주의, 오른쪽 cos(2x) 에 A cos(2x) + B sin(2x) 를 넣는 예(pp.105–106), 곱 (1 + 3x²)e^{−x}cos(πx) 에 (A + Bx + Cx²)e^{−x}cos(πx) + (D + Ex + Fx²)e^{−x}sin(πx) 를 넣는 꼴(p.106), 동차 방정식의 해와 겹치면 'multiply our guess by x until all duplication is gone. But no more!' 라는 규칙과 그 예 y″ − 9y = e^{3x}, y″ − 6y′ + 9y = e^{3x}, y″ − y = xe^x(pp.106–107), 오른쪽이 여러 항이면 따로 풀어 더한다는 것(p.107)을 적는다. 이 항목의 (2)와 (4)가 그 규칙이 늘 통한다는 진술이다. (2)의 (i)의 t^m 은 출처의 '겹침이 없어질 때까지 x 를 곱한다'의 횟수이고, y″ − y = xe^x 에서 출처가 쓰는 꼴 Axe^x + Bx²e^x 가 m = 1, d = 1 인 (2)의 (i)의 꼴이다. (2)의 (iii)은 출처의 y″ − 9y = e^{3x} 에서 Ae^{3x} 로는 안 된다는 계산을 일반적으로 적은 것이다. 출처의 'Multiplying too many times will not work' 는 이 항목이 진술하지 않는다. 예시 '$y'' + y' - 2y = 4t$의 다항식 해'는 출처 식 (2.6) y″ + 5y′ + 6y = 2x + 1 의 예(p.105)와 같은 발상(근이 아닌 r = 0, 일차식 오른쪽)이다. 반례 '$y'' - 4y' + 3y = \\exp(t)$의 해는 $A\\exp(t)$ 꼴이 아니다'는 출처의 y″ − 9y = e^{3x} 의 예(pp.106–107)와 Exercise 2.5.10(p.110)의 y″ − y = e^x 와 같은 발상(오른쪽의 지수가 특성다항식의 한 겹 근)이다. 확인 질문 '$y'' + y = \\cos(2t)$의 해 하나를 구하라'는 출처의 y″ + 2y′ + 2y = cos(2x) 의 예(pp.105–106)와 같은 발상(근이 아닌 진동수의 cos 오른쪽)이고, 그 방정식은 출처 2.6.1소절(p.111)의 mx″ + kx = F₀cos(ωt) 에서 ω₀ = 1 ≠ ω = 2 인 경우로, 출처는 그때 x_p = A cos(ωt) 를 넣어 F₀cos(ωt)/(m(ω₀² − ω²)) 를 얻는다. 확인 질문 '$y''' = 1$의 해 가운데 $t^3$의 상수배인 것은 무엇인가?'는 Exercise 2.5.5(p.110)의 y⁽⁴⁾ − 2y‴ + y″ = e^x 처럼 근이 여러 겹이라 x 의 거듭제곱을 여러 번 곱해야 하는 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.3절 Linear autonomous equations of order n, Lemma 3.8과 그 뒤의 문단 (p.76); Problems 3.17, 3.18 (p.79); Problem 3.22 (p.80)"
    checked: original
    note: "출처 Lemma 3.8(p.76)은 오른쪽이 p(t)e^{βt} 이면 q(t)e^{βt} 꼴의 특수해가 있고, β 가 특성다항식의 근이 아니면 deg q = deg p, 중복도 a_j 인 근이면 deg q = deg p + a_j 라 하며, 그 뒤 문단에서 'in the case β = α_j you can assume the first a_j coefficients of q to be zero' 라 한다. 이 항목의 (2)의 (i)과 (ii)가 실수 β = r 인 그 진술이다(m 이 a_j 이고, 처음 m 개의 계수가 0 인 q 가 t^m Q 이다). 같은 문단은 β 를 복소수로 두고 실수부와 허수부를 취하면 p(t)e^{λt}cos(ωt), p(t)e^{λt}sin(ωt) 의 경우도 들어 있다고 적는다. 이 항목은 복소수값 함수를 쓰지 않고 (4)에서 실함수만으로 그 경우를 진술하고 증명한다. 출처의 증명은 Problem 3.22(p.80)로 남겨져 있고, 2계 방정식을 (d/dt − α₂)(d/dt − α₁) 로 인수분해해 1계 방정식 둘로 푼 뒤 귀납으로 n계로 넓히라고 한다. 이 항목은 유한차원인 핵 위에서 사상의 단사성과 차원으로 증명한다. Problem 3.17 (ii)(p.79)의 ẍ + 2ẋ + 2x = exp(t) 는 (2)의 m = 0 인 경우이고, Problem 3.18(p.79)의 공명 ẍ + ω₀²x = cos(ωt), ω = ω₀ 은 (4)의 k = 1 인 경우이다. Problem 3.17 (i)의 ẍ + 3ẋ + 2x = sinh(t) 는 오른쪽을 (eᵗ − e^{−t})/2 로 쓰면 (5)로 항마다 풀 수 있고 e^{−t} 의 항은 −1 이 한 겹 근이라 (2)의 m = 1 인 경우이며, (iii)의 ẍ + 2ẋ + x = t² 은 (2)의 r = 0, m = 0, d = 2 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(예의 특수해 −3t² − t³ 와 ½t e^{−t} sin t 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $I$는 [[interval|구간]]이다. $\mathcal{Y}_I$, 미분 사상 $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "$I$ 위의 $f$의 방정식", 방정식의 특성다항식은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 것이고, $n$계 선형 방정식과 그 해, 오른쪽은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이다. 실함수의 곱은 [[real-valued-function]]의 것이고, 일차결합, 일차독립은 [[linear-combination-and-span]], [[linear-independence]]의 것이다. 다항식환 $\mathbb{R}[X]$, 차수, 모닉, 거듭제곱, 나누어떨어짐, 대입한 값 $q(r)$, 근은 [[polynomial-ring]], [[degree-of-a-polynomial]], [[finite-products-in-a-commutative-ring]], [[evaluation-homomorphism]]의 것이고, 다항식의 복소수 근은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 것이다.

$f$를 차수가 $n$인 모닉 다항식이라 하자. 연속함수 $g : I \to \mathbb{R}$에 대하여, $k$번째 계수가 값이 $\operatorname{coef}_k(f)$인 상수함수이고 오른쪽이 $g$인 $I$ 위의 $n$계 선형 방정식을 **$I$ 위에서 오른쪽이 $g$인 $f$의 방정식**이라 한다. $g$가 값이 $0$인 상수함수 $o$이면 이것은 $I$ 위의 $f$의 방정식이다.

$d$가 $0$ 이상인 정수이고 $P$가 $p_0|_I, \dots, p_d|_I$의 일차결합 $P = c_0\,p_0|_I + \cdots + c_d\,p_d|_I$이면, [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 (2)에 의해 $p_0|_I, \dots, p_d|_I$는 일차독립이므로 계수 $c_0, \dots, c_d$는 $P$로 하나씩 정해진다. 이 $c_l$을 $P$의 $p_l|_I$의 계수라 한다.

1. (근의 겹친 횟수) $r$이 실수라 하자. $f = (X - r)^m q$이고 $q(r) \ne 0$인 $0$ 이상의 정수 $m$과 모닉 다항식 $q \in \mathbb{R}[X]$의 쌍이 정확히 하나 있다. $m \le n$이고, $m = 0$인 것은 정확히 $r$이 $f$의 근이 아닐 때이다.
2. (지수함수를 곱한 다항식 꼴의 오른쪽) $r$, $m$, $q$가 (1)의 것이고, $d$가 $0$ 이상인 정수이며, $P$가 $p_0|_I, \dots, p_d|_I$의 일차결합이라 하자.
   - (i) $p_0|_I, \dots, p_d|_I$의 일차결합 $Q$ 가운데, $(p_m|_I)\,Q\,E_r$가 $I$ 위에서 오른쪽이 $PE_r$인 $f$의 방정식의 해인 것이 정확히 하나 있다. 곧 $t \in I$에서의 값이 $t^mQ(t)\exp(rt)$인 해가 있고, 이런 꼴의 해에서 $Q$는 하나로 정해진다.
   - (ii) $P$의 $p_d|_I$의 계수가 $0$이 아니면 (i)의 $Q$의 $p_d|_I$의 계수도 $0$이 아니다.
   - (iii) $m \ge 1$이고 $P$의 $p_d|_I$의 계수가 $0$이 아니면, $p_0|_I, \dots, p_d|_I$의 일차결합 $Q'$ 가운데 $Q'E_r$가 $I$ 위에서 오른쪽이 $PE_r$인 $f$의 방정식의 해인 것은 없다.
3. (이차식이 나누는 횟수) $a$, $b$가 실수이고 $b \ne 0$이며 $h = (X - a)^2 + b^2$이라 하자. $f = h^kq$이고 $h \nmid q$인 $0$ 이상의 정수 $k$와 모닉 다항식 $q \in \mathbb{R}[X]$의 쌍이 정확히 하나 있다. $2k \le n$이고, $k = 0$인 것은 정확히 $a + bi$가 $f$의 복소수 근이 아닐 때이다.
4. (코사인과 사인이 있는 오른쪽) $a$, $b$, $h$, $k$, $q$가 (3)의 것이고, $d$가 $0$ 이상인 정수이며, $P$, $R$가 $p_0|_I, \dots, p_d|_I$의 일차결합이라 하자.
   - (i) $p_0|_I, \dots, p_d|_I$의 일차결합의 쌍 $Q$, $S$ 가운데, $(p_k|_I)\,E_a\,(Q\cos_b + S\sin_b)$가 $I$ 위에서 오른쪽이 $E_a(P\cos_b + R\sin_b)$인 $f$의 방정식의 해인 것이 정확히 하나 있다. 곧 $t \in I$에서의 값이 $t^k\exp(at)\bigl(Q(t)\cos(bt) + S(t)\sin(bt)\bigr)$인 해가 있고, 이런 꼴의 해에서 $Q$, $S$는 하나씩 정해진다.
   - (ii) $P$와 $R$ 가운데 하나의 $p_d|_I$의 계수가 $0$이 아니면 (i)의 $Q$와 $S$ 가운데 하나의 $p_d|_I$의 계수도 $0$이 아니다.
   - (iii) $k \ge 1$이고 $P$와 $R$ 가운데 하나의 $p_d|_I$의 계수가 $0$이 아니면, $p_0|_I, \dots, p_d|_I$의 일차결합 $Q'$, $S'$ 가운데 $E_a(Q'\cos_b + S'\sin_b)$가 $I$ 위에서 오른쪽이 $E_a(P\cos_b + R\sin_b)$인 $f$의 방정식의 해인 것은 없다.
5. (오른쪽의 합) $g_1, g_2 : I \to \mathbb{R}$가 연속함수이고 $y_1$, $y_2$가 각각 $I$ 위에서 오른쪽이 $g_1$, $g_2$인 $f$의 방정식의 해이면, $y_1 + y_2$는 $I$ 위에서 오른쪽이 $g_1 + g_2$인 $f$의 방정식의 해이다.
:::

:::english
$n$ is a natural number and $I$ is an interval. $\mathcal{Y}_I$, the differentiation map $\mathsf{D}$, $i_{\mathcal{Y}_I}$, $E_c$, $\cos_b$, $\sin_b$, $p_j|_I$, "the equation of $f$ on $I$" and the characteristic polynomial of an equation are those of the entry on linear equations with constant coefficients, and linear equations of order $n$, their solutions and right-hand sides are those of the entry on linear equations of order $n$. Complex roots of a polynomial are those of the entry on factoring real polynomials.

Let $f$ be a monic polynomial of degree $n$. For a continuous function $g : I \to \mathbb{R}$, the linear equation of order $n$ on $I$ whose $k$th coefficient is the constant function with value $\operatorname{coef}_k(f)$ and whose right-hand side is $g$ is called **the equation of $f$ on $I$ with right-hand side $g$**. If $g$ is the constant function $o$ with value $0$, this is the equation of $f$ on $I$.

If $d$ is an integer $\ge 0$ and $P$ is a linear combination $P = c_0\,p_0|_I + \cdots + c_d\,p_d|_I$, then $p_0|_I, \dots, p_d|_I$ are linearly independent by item (2) of the entry on exponential solutions and repeated roots, so the coefficients $c_0, \dots, c_d$ are determined by $P$. This $c_l$ is called the coefficient of $p_l|_I$ in $P$.

1. (Multiplicity of a root) Let $r$ be a real number. There is exactly one pair of an integer $m \ge 0$ and a monic polynomial $q \in \mathbb{R}[X]$ with $f = (X - r)^m q$ and $q(r) \ne 0$. Moreover $m \le n$, and $m = 0$ exactly when $r$ is not a root of $f$.
2. (Right-hand sides that are polynomial-type functions times an exponential) Let $r$, $m$, $q$ be as in (1), let $d$ be an integer $\ge 0$ and let $P$ be a linear combination of $p_0|_I, \dots, p_d|_I$.
   - (i) Among the linear combinations $Q$ of $p_0|_I, \dots, p_d|_I$ there is exactly one for which $(p_m|_I)\,Q\,E_r$ is a solution on $I$ of the equation of $f$ with right-hand side $PE_r$. That is, there is a solution with value $t^mQ(t)\exp(rt)$ at $t \in I$, and among solutions of this form $Q$ is uniquely determined.
   - (ii) If the coefficient of $p_d|_I$ in $P$ is not $0$, then the coefficient of $p_d|_I$ in the $Q$ of (i) is not $0$.
   - (iii) If $m \ge 1$ and the coefficient of $p_d|_I$ in $P$ is not $0$, then there is no linear combination $Q'$ of $p_0|_I, \dots, p_d|_I$ for which $Q'E_r$ is a solution on $I$ of the equation of $f$ with right-hand side $PE_r$.
3. (How often the quadratic divides) Let $a$, $b$ be real numbers with $b \ne 0$ and let $h = (X - a)^2 + b^2$. There is exactly one pair of an integer $k \ge 0$ and a monic polynomial $q \in \mathbb{R}[X]$ with $f = h^kq$ and $h \nmid q$. Moreover $2k \le n$, and $k = 0$ exactly when $a + bi$ is not a complex root of $f$.
4. (Right-hand sides with cosine and sine) Let $a$, $b$, $h$, $k$, $q$ be as in (3), let $d$ be an integer $\ge 0$ and let $P$, $R$ be linear combinations of $p_0|_I, \dots, p_d|_I$.
   - (i) Among the pairs $Q$, $S$ of linear combinations of $p_0|_I, \dots, p_d|_I$ there is exactly one for which $(p_k|_I)\,E_a\,(Q\cos_b + S\sin_b)$ is a solution on $I$ of the equation of $f$ with right-hand side $E_a(P\cos_b + R\sin_b)$. That is, there is a solution with value $t^k\exp(at)\bigl(Q(t)\cos(bt) + S(t)\sin(bt)\bigr)$ at $t \in I$, and among solutions of this form $Q$, $S$ are uniquely determined.
   - (ii) If the coefficient of $p_d|_I$ in one of $P$ and $R$ is not $0$, then the coefficient of $p_d|_I$ in one of the $Q$ and $S$ of (i) is not $0$.
   - (iii) If $k \ge 1$ and the coefficient of $p_d|_I$ in one of $P$ and $R$ is not $0$, then there are no linear combinations $Q'$, $S'$ of $p_0|_I, \dots, p_d|_I$ for which $E_a(Q'\cos_b + S'\sin_b)$ is a solution on $I$ of the equation of $f$ with right-hand side $E_a(P\cos_b + R\sin_b)$.
5. (Sums of right-hand sides) If $g_1, g_2 : I \to \mathbb{R}$ are continuous and $y_1$, $y_2$ are solutions on $I$ of the equations of $f$ with right-hand sides $g_1$, $g_2$ respectively, then $y_1 + y_2$ is a solution on $I$ of the equation of $f$ with right-hand side $g_1 + g_2$.
:::

## 직관

오른쪽이 $\exp(rt)$에 다항식을 곱한 꼴이면, 해도 같은 꼴에서 찾아볼 만합니다. 미분 사상 $\mathsf{D}$는 "차수가 $d$ 이하인 다항식 곱하기 $\exp(rt)$"의 모임을 자기 자신으로 보내므로, 거기서 $f(\mathsf{D})$는 유한차원 공간 위의 선형사상이 되고, 방정식을 푸는 일은 미지수가 유한 개인 연립 일차방정식이 됩니다. 이것이 "계수를 정하지 않은 채 꼴을 두고 넣어 본다"는 이름의 뜻입니다.

그 연립 방정식이 늘 풀리는지가 문제입니다. 특성다항식을 $(X - r)^m q$로 나누면 $q(\mathsf{D})$는 $q(r) \ne 0$이어서 그 유한차원 공간 위에서 동형사상입니다. 걸림돌은 $(\mathsf{D} - r\,i_{\mathcal{Y}_I})^m$뿐입니다. 이것은 $t^j\exp(rt)$를 $t^{j-1}\exp(rt)$의 상수배로 보내 다항식의 차수를 $m$만큼 낮추고, $j < m$인 것은 아예 $0$으로 보냅니다([[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 (1)). 그래서 차수 $d$인 오른쪽을 얻으려면 처음부터 차수가 $m$만큼 높은 $t^mQ(t)\exp(rt)$를 넣어야 합니다. $r$이 근이 아니면 $m = 0$이라 그냥 같은 꼴을 넣으면 되고, $r$이 근이면 동차 방정식의 해와 겹치는 낮은 차수의 항이 모두 $0$으로 가므로 그만큼 $t$를 곱해 올립니다. (2)의 (iii)은 $m \ge 1$일 때 $t^m$을 곱하지 않은 꼴에서는 해를 찾을 수 없다는 것입니다.

$(X - a)^2 + b^2$이 $k$번 나누는 경우도 같습니다. $\exp(at)$를 떼어 내면 $\mathsf{D}^2 + b^2 i_{\mathcal{Y}_I}$가 $t^j\cos(bt)$, $t^j\sin(bt)$의 차수를 낮춥니다([[real-solutions-from-complex-roots|복소수 근에서 얻는 실수 해]]의 (1)). 오른쪽에 $\cos(bt)$만 있어도 꼴에는 $\sin(bt)$를 함께 넣어야 한다는 것도 이 식에서 나옵니다. 오른쪽이 이런 꼴이 아니면(예컨대 $\mathbb{R}_{>0}$ 위의 $1/t$) 이 항목은 아무것도 말하지 않고, 5단원의 [[variation-of-parameters|매개변수 변환법]]이 적분으로 특수해를 줍니다.

## 증명

:::idea
"차수가 $N$ 이하인 다항식 곱하기 $\exp(rt)$"의 공간은 $\operatorname{Ker}\bigl((X - r)^{N+1}\bigr)(\mathsf{D})$이고 유한차원이다. $f(\mathsf{D})$는 $t^m$을 곱한 꼴의 $(d + 1)$차원 공간을 차수 $d$ 이하의 공간으로 단사로 보내므로, 차원이 같아 전단사이다.
:::

:::hint
$q$와 $(X - r)^{d+1}$이 서로소이면, 서로소인 인수와 핵의 분해의 (2)의 (iv)가 $q(\mathsf{D})$를 $\operatorname{Ker}\bigl((X - r)^{d+1}\bigr)(\mathsf{D})$ 위의 동형사상으로 만들어 줍니다.
:::

:::hint
단사성: $f(\mathsf{D})x = o$이면 $(\mathsf{D} - r\,i_{\mathcal{Y}_I})^m x = o$이므로 $x$는 $w_0, \dots, w_{m-1}$의 일차결합입니다. $x$가 $w_m, \dots, w_{m+d}$의 일차결합이기도 하면 무엇이 되나요?
:::

:::proof
"상수계수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "중근 (n)"은 [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 번호, "복소수 근 (n)"은 [[real-solutions-from-complex-roots|복소수 근에서 얻는 실수 해]]의 번호, "대입 (n)"은 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 번호, "핵의 분해 (n)"은 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 번호, "서로소 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 번호, "차수 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 번호, "인수분해 (n)"은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 번호이다. $i = i_{\mathcal{Y}_I}$로 줄여 쓴다. 중근의 $w_j = (p_j|_I)E_r$, 복소수 근의 $u_j = (p_j|_I)E_a\cos_b$, $v_j = (p_j|_I)E_a\sin_b$를 쓴다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)에 의해 $0$ 이상인 정수 $j$, $l$에서 $(p_j|_I)(p_l|_I) = p_{j+l}|_I$이다.

**(1).** 차수 (6)에 의해 $\mathbb{R}[X]$는 정역이고, 영이 아닌 두 다항식의 곱의 차수는 차수의 합이며 최고차계수는 최고차계수의 곱이다. 특히 모닉 다항식의 곱은 모닉이다.

존재: "차수가 $N$인 모든 모닉 다항식 $f$에 대하여 그런 $m$, $q$가 있다"를 $0$ 이상의 정수 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $f(r) \ne 0$이면 $m = 0$, $q = f$로 두면 된다(차수가 $0$인 모닉 다항식은 $1$이고 $1(r) = 1 \ne 0$이므로 $N = 0$은 이 경우이다). $f(r) = 0$이면 $N \ge 1$이고, 인수분해 (4)의 (i)에 의해 $f = (X - r)f_1$인 $f_1$이 있다. 위의 사실에 의해 $f_1$은 차수가 $N - 1$인 모닉 다항식이므로 귀납 가정에 의해 $f_1 = (X - r)^{m_1}q$, $q(r) \ne 0$인 $m_1$, $q$가 있고, $f = (X - r)^{m_1 + 1}q$이다.

유일성: $(X - r)^mq = (X - r)^{m'}q'$이고 $q(r) \ne 0$, $q'(r) \ne 0$이며 $m \le m'$이라 하자. $(X - r)^m\bigl(q - (X - r)^{m' - m}q'\bigr) = 0$이고 $(X - r)^m \ne 0$이므로 정역에서 $q = (X - r)^{m' - m}q'$이다. $m < m'$이면 [[evaluation-homomorphism|대입 준동형]]에 의해 $q(r) = (r - r)^{m' - m}q'(r) = 0$이 되어 어긋나므로 $m = m'$이고 $q = q'$이다.

나머지: $n = \deg f = m + \deg q \ge m$이다. $m = 0$이면 $f = q$이므로 $f(r) \ne 0$이고, $m \ge 1$이면 $f(r) = 0^m q(r) = 0$이다.

**(3).** (1)과 같은 논법이다. 인수분해 (1)에 의해 $h$는 차수가 $2$인 모닉 다항식이다. 존재는 차수 $N$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $h \nmid f$이면 $k = 0$, $q = f$로 둔다. $h \mid f$이면 $f = hf_1$이고, $f_1$은 차수가 $N - 2$인 모닉 다항식이므로 귀납 가정에 의해 $f_1 = h^{k_1}q$, $h \nmid q$인 $k_1$, $q$가 있으며 $f = h^{k_1 + 1}q$이다. 유일성: $h^kq = h^{k'}q'$, $h \nmid q$, $h \nmid q'$, $k \le k'$이면 정역에서 $q = h^{k' - k}q'$이고, $k < k'$이면 $h \mid q$가 되어 어긋나므로 $k = k'$, $q = q'$이다. $n = 2k + \deg q \ge 2k$이다. 인수분해 (4)의 (ii)에 의해 $h \mid f$인 것은 정확히 $a + bi$가 $f$의 복소수 근일 때이다. $k = 0$이면 $f = q$이므로 $h \nmid f$이고, $k \ge 1$이면 $h \mid f$이다.

**서로소.** (1)의 $q$와 $0$ 이상인 모든 정수 $N$에 대하여 $q$와 $(X - r)^{N+1}$은 서로소이다. 서로소 (2)의 (iv)에 의해 $q$와 $X - r$이 서로소이고, 서로소 (3)과 (2)의 (i)에 의해 $(X - r)^{N+1}$과 $q$가 서로소이기 때문이다. (3)의 $q$와 $h^{N+1}$도 서로소이다. $d$가 $h$와 $q$를 함께 나누는 모닉 다항식이라 하자. $h = de$인 $e$가 있고 $\deg d + \deg e = 2$이다. $\deg d = 1$이면 $d = X - c$인 실수 $c$가 있어 $h(c) = d(c)e(c) = 0$인데, 인수분해 (1)에 의해 $h$는 근이 없으므로 어긋난다. $\deg d = 2$이면 $e$는 영이 아닌 상수이고 $h$, $d$가 모닉이라 $e = 1$, $d = h$이므로 $h \mid q$가 되어 어긋난다. 따라서 $\deg d = 0$이고 $d$는 모닉이므로 $d = 1$이다. 곧 $h$와 $q$는 서로소이고, 서로소 (3)과 (2)의 (i)에 의해 $h^{N+1}$과 $q$도 서로소이다.

**(2).** $l \ge 0$이면 $K_l = \operatorname{Ker}\bigl((X - r)^{l+1}\bigr)(\mathsf{D})$로 두고, $l < 0$이면 $K_l = \{o\}$로 둔다. 중근 (2)에 의해 $l \ge 0$이면 $w_0, \dots, w_l$은 $K_l$의 기저이다. 따라서 $l \le l'$이면 $K_l \subseteq K_{l'}$이다.

(가) $l$이 정수이면 $(\mathsf{D} - ri)(K_l) \subseteq K_{l-1}$이다. $l < 0$이면 선형사상이 $o$를 $o$로 보내기 때문이고, $l \ge 0$이면 중근 (1)에 의해 $(\mathsf{D} - ri)w_0 = o$, $(\mathsf{D} - ri)w_j = j\,w_{j-1}$이므로 $w_0, \dots, w_l$의 일차결합은 $w_0, \dots, w_{l-1}$의 일차결합으로 가기 때문이다. $s$에 대한 귀납과 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (2)에 의해 $0$ 이상인 정수 $s$에서 $(\mathsf{D} - ri)^s(K_l) \subseteq K_{l-s}$이다.

(나) $l$이 정수이고 $\theta \in \mathbb{R}[X]$이면 $\theta(\mathsf{D})(K_l) \subseteq K_l$이다. $l \ge 0$이면 핵의 분해 (1)이고, $l < 0$이면 $\theta(\mathsf{D})o = o$이다.

(다) $l \ge 0$이면 $q(\mathsf{D})$를 $K_l$로 제한한 것은 $K_l$에서 $K_l$로의 동형사상이다. 위의 서로소와 핵의 분해 (2)의 (iv)를 $T = \mathsf{D}$, 서로소인 $(X - r)^{l+1}$과 $q$에 쓰면 $q(\mathsf{D}|_{K_l})$이 $K_l$ 위의 동형사상이고, 핵의 분해 (1)에 의해 이것은 $q(\mathsf{D})$를 $K_l$로 제한한 것이다.

이제 $A$를 $w_m, \dots, w_{m+d}$의 생성으로 둔다. 대입 (4)의 (i), (iii)에 의해 $f(\mathsf{D}) = q(\mathsf{D}) \circ (\mathsf{D} - ri)^m$이다. $A \subseteq K_{m+d}$이므로 (가)에 의해 $(\mathsf{D} - ri)^m(A) \subseteq K_d$이고, (나)에 의해 $f(\mathsf{D})(A) \subseteq K_d$이다. $A$에서 $K_d$로 $x$를 $f(\mathsf{D})x$로 보내는 함수를 $\Phi$라 하면 $\Phi$는 선형사상이다.

$\Phi$는 단사이다. $x \in A$이고 $f(\mathsf{D})x = o$라 하자. $(\mathsf{D} - ri)^mx \in K_d$이고 (다)에 의해 $q(\mathsf{D})$는 $K_d$ 위에서 단사이므로 $(\mathsf{D} - ri)^mx = o$이다. $m = 0$이면 $x = o$이다. $m \ge 1$이면 대입 (4)의 (i)에 의해 $x \in \operatorname{Ker}\bigl((X - r)^m\bigr)(\mathsf{D}) = K_{m-1}$이고, 중근 (2)에 의해 $x$는 $w_0, \dots, w_{m-1}$의 일차결합이다. $x$는 $w_m, \dots, w_{m+d}$의 일차결합이기도 하므로, 두 표현의 차는 $w_0, \dots, w_{m+d}$의 일차결합으로서 $o$이다. 중근 (2)에 의해 $w_0, \dots, w_{m+d}$는 일차독립이므로 그 계수가 모두 $0$이고 $x = o$이다. [[kernel-and-range|핵과 상]]에 의해 $\Phi$는 단사이다.

같은 논법(모든 계수가 $0$)에 의해 $w_m, \dots, w_{m+d}$는 일차독립이므로 $A$의 기저이고 $\dim A = d + 1 = \dim K_d$이다. [[injective-iff-surjective-equal-dimension|단사와 전사가 같아지는 경우]]에 의해 $\Phi$는 전단사이다.

$Q = \beta_0\,p_0|_I + \cdots + \beta_d\,p_d|_I$이면 $(p_m|_I)QE_r = \beta_0w_m + \cdots + \beta_dw_{m+d}$이고, $w_m, \dots, w_{m+d}$가 일차독립이므로 서로 다른 계수의 열은 $A$의 서로 다른 원소를 준다. 곧 $Q$를 $(p_m|_I)QE_r$로 보내는 것은 $p_0|_I, \dots, p_d|_I$의 일차결합 전체에서 $A$로의 전단사이고, $Q$의 $p_l|_I$의 계수는 $w_{m+l}$의 계수이다. 같은 계산으로 $P = c_0\,p_0|_I + \cdots + c_d\,p_d|_I$이면 $PE_r = c_0w_0 + \cdots + c_dw_d \in K_d$이다.

(i) $PE_r$는 연속이고 $\mathcal{Y}_I$에 들므로, 상수계수 (2)의 (ii)에 의해 $y \in \mathcal{Y}_I$가 $I$ 위에서 오른쪽이 $PE_r$인 $f$의 방정식의 해인 것은 정확히 $f(\mathsf{D})y = PE_r$일 때이다. $\Phi$가 전단사이므로 $f(\mathsf{D})x = PE_r$인 $x \in A$가 정확히 하나 있고, 앞 문단의 전단사에 의해 $x = (p_m|_I)QE_r$인 $Q$가 정확히 하나 있다.

(ii) (i)의 $Q$의 $p_d|_I$의 계수가 $0$이라 하자. $d = 0$이면 $Q = o$이므로 $PE_r = f(\mathsf{D})o = o$이고 $c_0w_0 = o$에서 $c_0 = 0$이다. $d \ge 1$이면 $x = (p_m|_I)QE_r$는 $w_m, \dots, w_{m+d-1}$의 일차결합이므로 $x \in K_{m+d-1}$이고, (가)와 (나)에 의해 $PE_r = q(\mathsf{D})\bigl((\mathsf{D} - ri)^mx\bigr) \in K_{d-1}$이다. 곧 $PE_r$는 $w_0, \dots, w_{d-1}$의 일차결합이고, $c_0w_0 + \cdots + c_dw_d$와 같으므로 $w_0, \dots, w_d$의 일차독립에 의해 $c_d = 0$이다. 어느 경우나 대우가 (ii)이다.

(iii) $m \ge 1$이고 $Q'$가 $p_0|_I, \dots, p_d|_I$의 일차결합이라 하자. 앞의 계산으로 $Q'E_r \in K_d$이다. (가)에 의해 $(\mathsf{D} - ri)^m(Q'E_r) \in K_{d-m} \subseteq K_{d-1}$이고, (나)에 의해 $f(\mathsf{D})(Q'E_r) \in K_{d-1}$이다. $Q'E_r$가 해라면 (i)의 첫 문장에 의해 $PE_r = f(\mathsf{D})(Q'E_r) \in K_{d-1}$이고, (ii)의 증명의 마지막 두 문장과 같이 $c_d = 0$이 된다($d = 0$이면 $K_{-1} = \{o\}$이므로 $c_0w_0 = o$). 이것은 가정에 어긋난다.

**(4).** (2)와 같은 논법이다. $l \ge 0$이면 $U_l = \operatorname{Ker}(h^{l+1})(\mathsf{D})$, $l < 0$이면 $U_l = \{o\}$로 둔다. 복소수 근 (2)에 의해 $l \ge 0$이면 $u_0, \dots, u_l, v_0, \dots, v_l$은 $U_l$의 기저이다. 복소수 근 (1)에 의해 $h(\mathsf{D})$는 $u_j$, $v_j$를 첨자가 $j - 1$ 이하인 $u$, $v$의 일차결합(또는 $o$)으로 보내므로 $h(\mathsf{D})(U_l) \subseteq U_{l-1}$이고, 대입 (4)의 (i)과 귀납에 의해 $0$ 이상인 정수 $s$에서 $(h^s)(\mathsf{D})(U_l) \subseteq U_{l-s}$이다. 핵의 분해 (1)에 의해 모든 $\theta \in \mathbb{R}[X]$에서 $\theta(\mathsf{D})(U_l) \subseteq U_l$이고, 위의 서로소와 핵의 분해 (2)의 (iv), (1)에 의해 $l \ge 0$이면 $q(\mathsf{D})$를 $U_l$로 제한한 것은 $U_l$ 위의 동형사상이다.

$A$를 $u_k, \dots, u_{k+d}, v_k, \dots, v_{k+d}$의 생성으로 둔다. 대입 (4)의 (i), (iii)에 의해 $f(\mathsf{D}) = q(\mathsf{D}) \circ (h(\mathsf{D}))^k$이고, 위와 같이 $f(\mathsf{D})(A) \subseteq U_d$이다. $x \in A$이고 $f(\mathsf{D})x = o$이면 $(h(\mathsf{D}))^kx = o$이고, $k = 0$이면 $x = o$, $k \ge 1$이면 $x \in U_{k-1}$이므로 $u_0, \dots, u_{k+d}, v_0, \dots, v_{k+d}$의 일차독립(복소수 근 (2))에 의해 $x = o$이다. $\dim A = 2(d + 1) = \dim U_d$이므로 $x$를 $f(\mathsf{D})x$로 보내는 $A \to U_d$는 전단사이다. $Q = \beta_0\,p_0|_I + \cdots + \beta_d\,p_d|_I$, $S = \beta'_0\,p_0|_I + \cdots + \beta'_d\,p_d|_I$일 때
$$
\begin{aligned}
&(p_k|_I)E_a(Q\cos_b + S\sin_b) \\
&\quad = \beta_0u_k + \cdots + \beta_du_{k+d} \\
&\qquad + \beta'_0v_k + \cdots + \beta'_dv_{k+d}
\end{aligned}
$$
이고, $P$, $R$의 계수 $c_l$, $c'_l$에 대하여 $E_a(P\cos_b + R\sin_b) = c_0u_0 + \cdots + c_du_d + c'_0v_0 + \cdots + c'_dv_d \in U_d$이다. 이제 (2)의 (i), (ii), (iii)의 증명에서 $K_l$, $w_j$, $(\mathsf{D} - ri)^m$을 $U_l$, ($u_j$와 $v_j$), $(h(\mathsf{D}))^k$로 바꾸면 (i), (ii), (iii)이 나온다. (ii)에서는 "$Q$와 $S$의 $p_d|_I$의 계수가 모두 $0$이면 $f(\mathsf{D})x \in U_{d-1}$이고, 따라서 $c_d = c'_d = 0$"이 된다.

**(5).** [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (4)를 $c_1 = c_2 = 1$, $I' = I$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' + y' - 2y = 4t$의 다항식 해]
특성다항식은 $X^2 + X - 2 = (X - 1)(X + 2)$이고 $r = 0$은 근이 아니므로 $m = 0$입니다. $E_0$은 값이 $1$인 상수함수이므로 오른쪽 $4t$는 $P = 4\,p_1|_I$, $d = 1$인 $PE_0$입니다. (2)의 (i)에 의해 $y = A + Bt$ 꼴의 해가 정확히 하나 있습니다. 넣으면 $y' = B$, $y'' = 0$이므로
$$
y'' + y' - 2y = (B - 2A) - 2Bt
$$
이고, $p_0|_I$, $p_1|_I$가 일차독립이므로 $B - 2A = 0$, $-2B = 4$입니다. $B = -2$, $A = -1$이므로 해는 $-1 - 2t$입니다. (2)의 (ii)대로 $t$의 계수 $B$는 $0$이 아닙니다. 오른쪽에 상수항이 없어도 꼴에는 상수항 $A$를 넣어야 했습니다.
:::

:::counterexample[$y'' - 4y' + 3y = \exp(t)$의 해는 $A\exp(t)$ 꼴이 아니다]
특성다항식은 $f = X^2 - 4X + 3 = (X - 1)(X - 3)$이므로 $r = 1$에 대하여 $m = 1$, $q = X - 3$, $q(1) = -2$입니다. 오른쪽은 $P = p_0|_I$, $d = 0$인 $PE_1$입니다. 상수계수 선형 방정식과 특성다항식의 (3)의 (iv)에 의해 $f(\mathsf{D})(AE_1) = f(1)AE_1 = o$이므로 $A\exp(t)$ 꼴의 함수는 오른쪽이 $\exp(t)$인 방정식의 해가 아닙니다. (2)의 (iii)이 말하는 것이 이것입니다.

$t$를 곱한 $y = Bt\exp(t)$를 넣으면 $y' = B(1 + t)\exp(t)$, $y'' = B(2 + t)\exp(t)$이므로
$$
\begin{aligned}
&y'' - 4y' + 3y \\
&\quad = B\bigl((2 + t) - 4(1 + t) \\
&\qquad + 3t\bigr)\exp(t) \\
&\quad = -2B\exp(t)
\end{aligned}
$$
이고 $B = -1/2$입니다. 해는 $-\tfrac{1}{2}t\exp(t)$이고, $-2B$의 $-2$가 $q(1)$입니다.
:::

## 확인 질문

:::check[$y'' + y = \cos(2t)$의 해 하나를 구하라]
$a = 0$, $b = 2$, $h = X^2 + 4$이고 특성다항식 $X^2 + 1$은 $h$로 나누어떨어지지 않으므로 $k = 0$입니다. (4)의 (i)에 의해 $A\cos(2t) + B\sin(2t)$ 꼴의 해가 있습니다. 넣으면 $y'' + y = -3A\cos(2t) - 3B\sin(2t)$이므로 $A = -1/3$, $B = 0$이고, 해는 $-\tfrac{1}{3}\cos(2t)$입니다.
:::

:::check[$y''' = 1$의 해 가운데 $t^3$의 상수배인 것은 무엇인가?]
특성다항식은 $X^3$이므로 $r = 0$에 대하여 $m = 3$, $q = 1$이고 오른쪽은 $d = 0$인 $p_0|_I\,E_0$입니다. (2)의 (i)에 의해 $At^3$ 꼴의 해가 정확히 하나 있고, $(At^3)''' = 6A = 1$에서 $A = 1/6$입니다. 해는 $t^3/6$입니다.
:::
