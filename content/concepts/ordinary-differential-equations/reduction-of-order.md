---
title: 차수 낮추기
title_en: Reduction of Order
aliases: [계수 내리기, 달랑베르의 차수 낮추기, 둘째 해 구하기, reduction of order, d'Alembert's reduction of order]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A05"]
level: undergrad
summary: "2계 동차 선형 방정식 y″ + a₁(t)y′ + a₀(t)y = 0 의 해 f₁ 이 구간의 어느 점에서도 0 이 아니면, 함수 f 를 f₁u 로 쓸 때 f 가 해인 것은 f₁²u′ = Wr(f₁, f) 가 적분인자 μ = exp(−∫a₁) 의 상수배일 때와 같다는 것을 보인다. 그 결과 f₂ = f₁∫μ/f₁² 이 둘째 해이고 f₁, f₂ 가 해 공간의 기저이며 Wr(f₁, f₂) = μ 이다."
requires: [real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, differentiable-implies-continuous, higher-derivative, oriented-integral, fundamental-theorem-of-calculus-second-form, antiderivative-and-integral-of-power, linearity-of-the-integral, exponential-function, natural-logarithm, real-power, power-of-a-real-number, first-order-linear-equation, linear-equation-of-order-n, solution-space-of-order-n-equation, wronskian]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.1절 Second-order linear ODEs, reduction of order method 문단과 그 예 (pp.81–82); 2.1.1소절 Exercises, 연습문제 2.1.8–2.1.10 (p.83); 2.2절 Constant coefficient second-order linear ODEs, Example 2.2.2 (p.86), 연습문제 2.2.12, 2.2.15 (p.89)"
    checked: original
    note: "출처(pp.81–82)는 y″ + p(x)y′ + q(x)y = 0 의 해 y₁ 을 알 때 y₂ = y₁v 를 방정식에 넣어 y₁v″ + (2y₁′ + p(x)y₁)v′ = 0 을 얻고, w = v′ 에 대한 1계 선형 방정식 y₁w′ + (2y₁′ + p(x)y₁)w = 0 을 적분인자로 풀어 v 를 얻는다. 이어 그 공식 y₂(x) = y₁(x)∫(e^{−∫p(x)dx}/y₁(x)²)dx 를 적고, 공식보다 y₂ = y₁v 를 넣는 방법을 기억하라고 한다. 출처는 'one nonzero solution' 이라고만 쓰고, 공식이 뜻을 가지려면 y₁ 이 구간의 어느 점에서도 0 이 아니어야 한다는 것을 그 문단에서 따로 말하지 않는다. 이 항목은 그 조건을 진술에 두고, (1)에서 넣는 계산을, (2)에서 같은 공식을 정적분으로 진술한다. 출처의 예(p.82)는 y″ + x⁻¹y′ − x⁻²y = 0 의 해 x 에서 둘째 해 1/x 를 얻는다. 연습문제 2.1.8(p.83)은 공식을 직접 대입해 해임을 보이라고 하고, 2.1.9–2.1.10 은 체비쇼프·에르미트 방정식에 이 방법을 쓰게 한다. 확인 질문 '$y'' - 2y' + y = 0$의 해 $\\exp$에서 둘째 해를 구하라.'의 답 t·exp(t) 는 출처 Example 2.2.2(p.86)의 중근 r = 4 의 해 xe^{4x} 와 같은 종류이며, 그 방정식은 출처 연습문제 2.2.15(p.89)의 y″ − (2α)y′ + α²y = 0 에서 α = 1 인 것이다. 예시 '$y'' - 2t^{-1}y' + 2t^{-2}y = 0$의 해 $t$에서 둘째 해 구하기'의 방정식에 t² 을 곱한 t²y″ − 2ty′ + 2y = 0 은 출처(p.82)가 Euler's equations 라 부르는 ax²y″ + bxy′ + cy = 0 의 꼴이다. 또 확인 질문 '$y'' = 0$에서 해 $1$로 차수 낮추기를 하면 무엇이 나오는가?'의 방정식은 연습문제 2.2.12(p.89)의 방정식 y″ = 0 이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, 식 (3.114)–(3.116)과 그 다음 예 (pp.88–89), Problem 3.32 (p.89), Problem 3.34 (p.90); 3.4절 General linear first-order systems, 식 (3.98)–(3.101) (p.84)"
    checked: original
    note: "출처는 n계 방정식 (3.102)의 해 φ₁ 을 알 때 x(t) = c(t)φ₁(t) 로 두고(3.114), 라이프니츠 규칙으로 d = ċ 에 대한 n − 1 계 방정식 (3.116)을 얻는다. (3.116)에서 d^{(n−1)} 의 계수는 φ₁ 이다. 이 항목은 2계만 다루고 φ₁ 이 0 이 되지 않는 구간을 가정한다. 출처의 n계 판은 곱의 고계 도함수의 공식(라이프니츠 규칙)을 쓴다. 출처의 다음 예(p.89)는 ẍ − 2tẋ − 2x = 0 의 해 e^{t²} 에서 둘째 해 e^{t²}∫₀ᵗ e^{−s²}ds 를 얻으며, 이것은 (2)의 공식에 a₁(t) = −2t, t₀ = 0 을 넣은 것과 같다. Problem 3.32(p.89)는 이 방법으로 tẍ − 2(t + 1)ẋ + (t + 2)x = 0(φ₁(t) = eᵗ)과 t²ẍ − 3tẋ + 4x = 0(φ₁(t) = t²)의 일반해를 구하게 한다. 그 (ii)는 오일러 꼴 방정식의 거듭제곱 해 하나에서 둘째 해를 얻는 것으로, 예시 '$y'' - 2t^{-1}y' + 2t^{-2}y = 0$의 해 $t$에서 둘째 해 구하기'와 같은 발상이다. Problem 3.34(p.90)는 ẍ + q₀(t)x = 0 의 해 φ₁ 에서 둘째 해 φ₁(t)∫^t φ₁(s)⁻²ds 를 얻게 하는데, (2)의 공식에서 a₁ = 0 인 경우이다. 출처 3.4절 끝(p.84)은 연립 방정식에서도 해 하나 φ₁ 을 알면 X(t) = (φ₁(t), δ₂, …, δₙ) 로 바꿔 크기가 하나 작은 연립 방정식으로 줄이는 방법을 reduction of order (d'Alembert) 라 부른다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Teschl Thm 3.13 앞 문장 원문 대조, 오일러 방정식 중근의 론스키안 t^{2r−1} 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 곱·몫·상수배, 상수함수는 [[real-valued-function]]의 것이며, 연속함수는 [[continuous-function]]의 것이다. 미분가능, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]]의 것이며, 방향 있는 적분은 [[oriented-integral]]의 것이고, $\exp$는 [[exponential-function|지수함수]]이다. $n$계 선형 방정식과 그 해는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이고, 해 공간과 그 기저는 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이며, 론스키안 $\operatorname{Wr}$는 [[wronskian|론스키안]]의 것이다.

아래에서 $I$는 구간이고 $a_0, a_1 : I \to \mathbb{R}$는 연속함수이며, $\mathcal{N}$은 $I$ 위에서 2계 동차 선형 방정식
$$
y'' + a_1(t)y' + a_0(t)y = 0
$$
의 해 공간이다. $f_1 \in \mathcal{N}$이고 모든 $t \in I$에서 $f_1(t) \ne 0$이라 하자. $t_0 \in I$이라 하고, [[first-order-linear-equation|1계 선형 방정식]]의 $\alpha$와 적분인자 $\mu$를 $a = a_1$, $x_0 = t_0$으로 둔 함수, 곧 $t$에서의 값이
$$
\alpha(t) = \int_{t_0}^{t} a_1
$$
과 $\mu(t) = \exp(-\alpha(t))$인 함수 $\alpha, \mu : I \to \mathbb{R}$를 쓴다.

1. (몫으로 쓰기) $f : I \to \mathbb{R}$가 $2$번 미분가능한 함수이고 $u = f/f_1$이라 하자. 그러면 $u$는 $2$번 미분가능하고, $f = f_1u$이며, 모든 $t \in I$에서 $f_1(t)^2u'(t) = \operatorname{Wr}(f_1, f)(t)$이다. $f \in \mathcal{N}$인 것은 정확히 어떤 실수 $c$가 있어 모든 $t \in I$에서
   $$
   f_1(t)^2u'(t) = c\,\mu(t)
   $$
   일 때이고, 그때 $c = \operatorname{Wr}(f_1, f)(t_0)$이다.
2. (둘째 해) $t \in I$에서의 값이 $\mu(t)\bigl(f_1(t)^2\bigr)^{-1}$인 함수 $q : I \to \mathbb{R}$는 연속함수이므로, $t$에서의 값이 $v(t) = \int_{t_0}^{t} q$인 함수 $v : I \to \mathbb{R}$가 있다. $f_2 = f_1v$라 하면 $f_2 \in \mathcal{N}$이고, $f_2(t_0) = 0$, $f_2'(t_0) = f_1(t_0)^{-1}$이며, 모든 $t \in I$에서 $\operatorname{Wr}(f_1, f_2)(t) = \mu(t)$이다. 따라서 $f_1$, $f_2$는 $\mathcal{N}$의 기저이다.
3. (해 전체) $f_2$는 (2)의 것이라 하자. 함수 $f : I \to \mathbb{R}$가 $\mathcal{N}$의 원소인 것은 정확히 어떤 실수 $d$, $c$가 있어 $f = df_1 + cf_2$일 때이다. 그때 $d = f(t_0)f_1(t_0)^{-1}$이고 $c = \operatorname{Wr}(f_1, f)(t_0)$이다.
:::

:::english
Intervals are those of the entry on intervals; real functions, their products, quotients and constant multiples, and constant functions are those of the entry on real-valued functions; and continuous functions are those of the entry on continuous functions. Differentiability, differentiable functions and derivatives are those of the entry on derivatives; "twice differentiable" and $f''$ are those of the entry on higher derivatives; oriented integrals are those of the entry on oriented integrals; and $\exp$ is the exponential function. Linear equations of order $n$ and their solutions are those of the entry on existence and uniqueness for linear equations of order $n$; the solution space and its bases are those of the entry on the solution space of a linear equation of order $n$; and the Wronskian $\operatorname{Wr}$ is that of the entry on the Wronskian.

Below, $I$ is an interval, $a_0, a_1 : I \to \mathbb{R}$ are continuous functions, and $\mathcal{N}$ is the solution space on $I$ of the homogeneous linear equation of order $2$
$$
y'' + a_1(t)y' + a_0(t)y = 0.
$$
Let $f_1 \in \mathcal{N}$ with $f_1(t) \ne 0$ for every $t \in I$. Let $t_0 \in I$, and let $\alpha, \mu : I \to \mathbb{R}$ be the function $\alpha$ and the integrating factor $\mu$ of the entry on first-order linear equations with $a = a_1$ and $x_0 = t_0$; that is, their values at $t$ are
$$
\alpha(t) = \int_{t_0}^{t} a_1
$$
and $\mu(t) = \exp(-\alpha(t))$.

1. (Writing as a quotient) Let $f : I \to \mathbb{R}$ be twice differentiable and $u = f/f_1$. Then $u$ is twice differentiable, $f = f_1u$, and $f_1(t)^2u'(t) = \operatorname{Wr}(f_1, f)(t)$ for every $t \in I$. We have $f \in \mathcal{N}$ exactly when there is a real number $c$ such that for every $t \in I$
   $$
   f_1(t)^2u'(t) = c\,\mu(t),
   $$
   and then $c = \operatorname{Wr}(f_1, f)(t_0)$.
2. (A second solution) The function $q : I \to \mathbb{R}$ whose value at $t \in I$ is $\mu(t)\bigl(f_1(t)^2\bigr)^{-1}$ is continuous, so there is a function $v : I \to \mathbb{R}$ whose value at $t$ is $v(t) = \int_{t_0}^{t} q$. If $f_2 = f_1v$, then $f_2 \in \mathcal{N}$, $f_2(t_0) = 0$, $f_2'(t_0) = f_1(t_0)^{-1}$, and $\operatorname{Wr}(f_1, f_2)(t) = \mu(t)$ for every $t \in I$. Hence $f_1$, $f_2$ is a basis of $\mathcal{N}$.
3. (All solutions) Let $f_2$ be that of (2). A function $f : I \to \mathbb{R}$ belongs to $\mathcal{N}$ exactly when there are real numbers $d$, $c$ with $f = df_1 + cf_2$. Then $d = f(t_0)f_1(t_0)^{-1}$ and $c = \operatorname{Wr}(f_1, f)(t_0)$.
:::

## 직관

2계 방정식의 해 하나 $f_1$을 알면, 다른 해를 $f_1$에 함수 $u$를 곱한 꼴 $f = f_1u$로 찾아 볼 수 있습니다. $f = f_1u$를 방정식에 넣으면 $u$ 자체가 곱해진 항은 $f_1$이 해라는 것 때문에 모두 사라지고, $u'$과 $u''$만 남습니다. 그래서 $u'$에 대한 1계 방정식이 되고, 차수가 하나 내려갑니다. 이 항목의 (1)은 그 1계 방정식의 해를 미리 적어 둔 것입니다. $f_1^2u'$은 론스키안 $\operatorname{Wr}(f_1, f)$와 같고, $f$가 해일 때 론스키안은 아벨 공식에 의해 $\operatorname{Wr}(f_1, f)(t_0)\mu(t)$입니다.

$u'$을 알면 한 번 더 적분해 $u$를 얻습니다. 상수 $c = 1$과 $u(t_0) = 0$을 고른 것이 (2)의 $v$이고, 그때의 $f_1v$가 둘째 해 $f_2$입니다. $f_2$의 론스키안이 $\mu$이고 $\mu$는 어디서나 양수이므로 $f_1$, $f_2$는 기저입니다.

$f_1$이 $0$이 되는 점이 있으면 $f/f_1$과 $\bigl(f_1^2\bigr)^{-1}$이 그 점에서 정의되지 않습니다. 아래 반례처럼 그런 구간 위에서는 해를 $f_1u$ 꼴로 쓰지 못하는 일이 생깁니다. 그럴 때 $f_1$이 $0$이 되지 않는 더 작은 구간이 있으면 그 위에서 이 정리를 쓰고, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (ii)로 그 구간의 해를 원래 구간 위의 해로 늘일 수 있습니다.

## 증명

:::idea
(1)은 곱의 법칙으로 $f = f_1u$의 두 번째 도함수까지 계산해, 방정식의 왼쪽에 $f_1$을 곱한 것이 $w = f_1^2u'$에 대한 $w' + a_1w$와 같음을 보는 것이다. $f$가 해이면 $w = \operatorname{Wr}(f_1, f)$에 [[wronskian|론스키안]]의 아벨 공식을 쓰고, 거꾸로 $w = c\mu$이면 $\mu' = -a_1\mu$로 $w' + a_1w = 0$이다. (2)는 $u = v$가 (1)의 조건을 $c = 1$로 만족한다는 것이고, (3)은 기저의 성질이다.
:::

:::hint
$t_0$에서 $\alpha(t_0) = 0$이므로 $\mu(t_0) = \exp(0) = 1$입니다. 그래서 $w = c\mu$에 $t_0$을 넣으면 $c = w(t_0)$입니다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "규칙 (n)"은 [[derivative-rules|미분 규칙]]의 번호, "1계 (n)"은 [[first-order-linear-equation|1계 선형 방정식]]의 번호, "선형 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 번호, "론스키안 (n)"은 [[wronskian|론스키안]]의 번호이다.

**준비.** 1계 (1)에 의해 $\alpha$는 미분가능한 함수이고 $\alpha(t_0) = 0$이며, $\mu$는 미분가능한 함수이고 모든 $t$에서 $0 < \mu(t)$, $\mu'(t) = -a_1(t)\mu(t)$이다. 따라서 $\mu(t_0) = \exp(0) = 1$이다([[exponential-function|지수함수]]의 (1)). 선형 (2)의 (i)을 $n = 2$, $g = 0$, $I' = I$에 쓰면, 함수 $h : I \to \mathbb{R}$가 $\mathcal{N}$의 원소인 것은 정확히 $h$가 $2$번 미분가능하고 모든 $t \in I$에서 $h''(t) + a_1(t)h'(t) + a_0(t)h(t) = 0$일 때이다(길이 $2$인 합 $a_0(t)h(t) + a_1(t)h'(t)$를 실수의 계산 법칙으로 늘어놓은 것이다).

$f_1$은 $2$번 미분가능하므로 고계 (1)에 의해 $f_1$과 $f_1'$은 미분가능한 함수이고 $f_1'' = (f_1')'$이다. 모든 $t$에서 $f_1(t) \ne 0$이므로 규칙 (6)에 의해 $1/f_1$은 미분가능한 함수이고 $(1/f_1)' = -f_1'\cdot(1/f_1)\cdot(1/f_1)$이다. 오른쪽은 미분가능한 함수들의 곱이므로 규칙 (6)에 의해 미분가능한 함수이다. 고계 (2)에 의해 $1/f_1$은 $2$번 미분가능하다.

**(1).** $f$와 $1/f_1$이 $2$번 미분가능하므로, 규칙 (6)에 의해 $u = f \cdot (1/f_1)$은 미분가능하고 $u' = f'\cdot(1/f_1) + f\cdot(1/f_1)'$이다. 오른쪽의 각 항은 미분가능한 함수들의 곱이므로 $u'$은 미분가능한 함수이고, 고계 (2)에 의해 $u$는 $2$번 미분가능하다. 모든 $t$에서 $f_1(t)u(t) = f_1(t)f(t)f_1(t)^{-1} = f(t)$이므로 $f = f_1u$이다. 규칙 (6)을 두 번 쓰면
$$
\begin{aligned}
f' &= f_1'u + f_1u', \\
f'' &= f_1''u + 2f_1'u' + f_1u''
\end{aligned}
$$
이다. $t \in I$에서 $R(t) = f''(t) + a_1(t)f'(t) + a_0(t)f(t)$로 쓰면, 실수의 계산 법칙으로 $u(t)$가 곱해진 항을 모아
$$
\begin{aligned}
R(t) &= u(t)\bigl(f_1''(t) \\
&\qquad + a_1(t)f_1'(t) \\
&\qquad + a_0(t)f_1(t)\bigr) + f_1(t)u''(t) \\
&\quad + \bigl(2f_1'(t) + a_1(t)f_1(t)\bigr)u'(t)
\end{aligned}
$$
이고, 준비에 의해 첫째 괄호는 $0$이다. 따라서 $R(t) = f_1(t)u''(t) + \bigl(2f_1'(t) + a_1(t)f_1(t)\bigr)u'(t)$이다.

론스키안 (5)에 의해 $\operatorname{Wr}(f_1, f)(t) = f_1(t)f'(t) - f_1'(t)f(t) = f_1(t)\bigl(f_1'(t)u(t) + f_1(t)u'(t)\bigr) - f_1'(t)f_1(t)u(t) = f_1(t)^2u'(t)$이다. $w = \operatorname{Wr}(f_1, f)$라 하면 $w = f_1f_1u'$은 미분가능한 함수들의 곱이므로 규칙 (6)에 의해 미분가능하고, 모든 $t$에서
$$
\begin{aligned}
w'(t) &= 2f_1(t)f_1'(t)u'(t) \\
&\quad + f_1(t)^2u''(t) \\
&= f_1(t)R(t) - a_1(t)w(t)
\end{aligned}
$$
이다. 둘째 등호는 앞의 $R(t)$의 식에 $f_1(t)$를 곱한 것이다.

$f \in \mathcal{N}$이라 하자. $f_1$, $f$는 $\mathcal{N}$의 원소이므로 론스키안 (3)의 (iii)을 $n = 2$, $s = t_0$에 쓰면 모든 $t$에서 $w(t) = w(t_0)\exp\bigl(-\int_{t_0}^t a_1\bigr) = w(t_0)\mu(t)$이다. 곧 $c = w(t_0)$으로 두면 된다.

거꾸로 어떤 실수 $c$가 있어 모든 $t$에서 $w(t) = f_1(t)^2u'(t) = c\mu(t)$라 하자. 규칙 (1)과 준비에 의해 $w'(t) = c\mu'(t) = -a_1(t)c\mu(t) = -a_1(t)w(t)$이다. 앞의 식과 비교하면 $f_1(t)R(t) = 0$이고, $f_1(t) \ne 0$이므로 $R(t) = 0$이다. 이것이 모든 $t \in I$에서 성립하고 $f$는 $2$번 미분가능하므로 준비에 의해 $f \in \mathcal{N}$이다.

두 경우 모두 $w = c\mu$이므로 $t_0$을 넣으면 $w(t_0) = c\mu(t_0) = c$이다.

**(2).** $\mu$는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속]]의 (2)에 의해 연속함수이고, 고계 (7)에 의해 $f_1$은 연속함수이다. [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 $f_1f_1$은 연속함수이고 어디서도 $0$이 아니므로, 같은 (3)에 의해 $q$는 연속함수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (6)에 의해 $v$는 미분가능한 함수이고 $v' = q$, $v(t_0) = 0$이다. $q = \mu\cdot(1/f_1)\cdot(1/f_1)$은 미분가능한 함수들의 곱이므로(준비) 규칙 (6)에 의해 미분가능하고, 고계 (2)에 의해 $v$는 $2$번 미분가능하다. 규칙 (6)에 의해 $f_2 = f_1v$는 미분가능하고 $f_2' = f_1'v + f_1v'$이며, 오른쪽의 각 항이 미분가능한 함수들의 곱이므로 $f_2'$도 미분가능하다. 고계 (2)에 의해 $f_2$는 $2$번 미분가능하다.

모든 $t$에서 $f_2(t)f_1(t)^{-1} = v(t)$이므로 $f_2/f_1 = v$이다. (1)을 $f = f_2$에 쓰면 $u = v$이고, 모든 $t$에서 $f_1(t)^2v'(t) = f_1(t)^2\mu(t)\bigl(f_1(t)^2\bigr)^{-1} = 1\cdot\mu(t)$이다. (1)에 의해 $f_2 \in \mathcal{N}$이고, 같은 (1)에 의해 모든 $t$에서 $\operatorname{Wr}(f_1, f_2)(t) = f_1(t)^2v'(t) = \mu(t)$이다. 또 $f_2(t_0) = f_1(t_0)v(t_0) = 0$이고 $f_2'(t_0) = f_1'(t_0)\cdot 0 + f_1(t_0)\mu(t_0)\bigl(f_1(t_0)^2\bigr)^{-1} = f_1(t_0)^{-1}$이다. $\mu(t_0) = 1 \ne 0$이므로 론스키안 (4)의 (c)에서 (a)로 가면 $f_1$, $f_2$는 $\mathcal{N}$의 기저이다.

**(3).** $f = df_1 + cf_2$이면 $f_1$, $f_2 \in \mathcal{N}$이고 [[solution-space-of-order-n-equation|해 공간]]의 (1)에 의해 $\mathcal{N}$은 부분공간이므로 $f \in \mathcal{N}$이다. 거꾸로 $f \in \mathcal{N}$이면 (2)와 해 공간의 (4)의 (iii)에 의해 $f = df_1 + cf_2$인 실수 $d$, $c$가 있다. $t_0$에서 값을 보면 $f(t_0) = df_1(t_0) + c \cdot 0$이므로 $d = f(t_0)f_1(t_0)^{-1}$이다. 론스키안 (5)와 고계 (6)으로 $f' = df_1' + cf_2'$을 쓰면
$$
\begin{aligned}
&\operatorname{Wr}(f_1, f)(t_0) \\
&= d\bigl(f_1f_1' - f_1'f_1\bigr)(t_0) \\
&\quad + c\bigl(f_1f_2' - f_1'f_2\bigr)(t_0)
\end{aligned}
$$
이고, 첫째 괄호는 $0$, 둘째 괄호는 $\operatorname{Wr}(f_1, f_2)(t_0) = \mu(t_0) = 1$이다. 따라서 $c = \operatorname{Wr}(f_1, f)(t_0)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' - 2t^{-1}y' + 2t^{-2}y = 0$의 해 $t$에서 둘째 해 구하기]
$I = \mathbb{R}_{>0}$([[natural-logarithm|자연로그]]의 머리말)이고 $a_1(t) = -2t^{-1}$, $a_0(t) = 2t^{-2}$이라 하자. 둘 다 $I$ 위의 연속함수이다. $f_1(t) = t$이면 $f_1' = 1$, $f_1'' = 0$이고 $0 - 2t^{-1} \cdot 1 + 2t^{-2} \cdot t = 0$이므로 $f_1 \in \mathcal{N}$이며, $I$에서 $f_1$은 $0$이 되지 않는다. $t_0 = 1$로 두자.

[[linearity-of-the-integral|적분의 선형성]]의 (6)과 자연로그의 정의에 의해 $\alpha(t) = \int_1^t (-2)s^{-1}\,ds = -2\ln t$이고, [[real-power|양수의 실수 거듭제곱]]의 정의와 (1)에 의해 $\mu(t) = \exp(2\ln t) = t^2$이다. 따라서
$$
\begin{aligned}
v(t) &= \int_1^t s^2\bigl(s^2\bigr)^{-1}\,ds \\
&= \int_1^t 1\,ds = t - 1
\end{aligned}
$$
이고([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)), 둘째 해는 $f_2(t) = t(t - 1) = t^2 - t$이다. 직접 넣어 보면 $f_2'' = 2$, $f_2' = 2t - 1$이고 $2 - 2t^{-1}(2t - 1) + 2t^{-2}(t^2 - t) = 2 - 4 + 2t^{-1} + 2 - 2t^{-1} = 0$이다. 론스키안은 $t(2t - 1) - 1\cdot(t^2 - t) = t^2 = \mu(t)$이다.

(3)에 의해 해는 모두 $dt + c(t^2 - t)$ 꼴이다. $t^2 = f_1(t) + f_2(t)$이므로 $t$와 $t^2$도 기저이다. 이 방정식은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 반례 '맨 앞 계수가 0이 되는 방정식'의 방정식 $t^2y'' - 2ty' + 2y = 0$을 $\mathbb{R}_{>0}$ 위에서 $t^2$으로 나눈 것이다.
:::

:::counterexample[$y'' = 0$의 해 $t$와 $\mathbb{R}$ 위의 해 $1$]
$I = \mathbb{R}$이고 $a_0 = a_1 = 0$이라 하자. $\mathcal{N}$은 $y'' = 0$의 $\mathbb{R}$ 위의 해 공간이다. $f_1(t) = t$와 값이 $1$인 상수함수 $f$는 모두 $\mathcal{N}$의 원소이다. 그런데 $f = f_1u$인 함수 $u : \mathbb{R} \to \mathbb{R}$는 없다. 그런 $u$가 있으면 $t = 0$에서 $1 = 0 \cdot u(0) = 0$이 되기 때문이다. 또 (2)의 피적분 함수 $\mu(t)\bigl(f_1(t)^2\bigr)^{-1} = \bigl(t^2\bigr)^{-1}$은 $t = 0$에서 정의되지 않는다. $f_1$이 $0$이 되는 점이 있으면 이 정리의 결론이 그 구간에서는 성립하지 않을 수 있다.

$f_1$이 $0$이 되지 않는 구간 $\mathbb{R}_{>0}$으로 좁히고 $t_0 = 1$로 두면 $\mu = 1$, $v(t) = \int_1^t s^{-2}\,ds = 1 - t^{-1}$이고 $f_2(t) = t - 1$이다. 이때 $1 = f_1(t) - f_2(t)$로 (3)의 꼴이 되고, $d = 1$, $c = \operatorname{Wr}(f_1, 1)(1) = 1 \cdot 0 - 1 \cdot 1 = -1$이다.
:::

## 확인 질문

:::check[$y'' - 2y' + y = 0$의 해 $\exp$에서 둘째 해를 구하라.]
$I = \mathbb{R}$, $a_1 = -2$, $f_1 = \exp$, $t_0 = 0$으로 (2)를 쓰면 $\alpha(t) = -2t$, $\mu(t) = \exp(2t)$이고, $\exp(s)^2 = \exp(2s)$이므로 $v(t) = \int_0^t 1\,ds = t$입니다. 둘째 해는 $t\exp(t)$이고, 론스키안은 $\exp(2t)$입니다.
:::

:::check[$y'' = 0$에서 해 $1$로 차수 낮추기를 하면 무엇이 나오는가?]
$f_1 = 1$은 어디서도 $0$이 아니므로 $I = \mathbb{R}$, $t_0 = 0$으로 (2)를 쓸 수 있습니다. $a_1 = 0$이라 $\mu = 1$이고 $v(t) = \int_0^t 1\,ds = t$이므로 둘째 해는 $t$입니다. 해는 모두 $d + ct$ 꼴입니다.
:::
