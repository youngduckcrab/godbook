---
title: n계 선형 방정식의 예
title_en: Examples of Linear Equations of Order n
aliases: [오일러 방정식, 코시–오일러 방정식, 해 둘에서 방정식 되찾기, Euler's equation, Cauchy–Euler equation]
kind: proposition
field: ordinary-differential-equations
msc: ["34A30", "34A05"]
level: undergrad
summary: "ℝ_{>0} 위의 오일러 방정식 y″ + bt⁻¹y′ + ct⁻²y = 0 에서 tʳ 이 해인 것은 r² + (b − 1)r + c = 0 일 때이고, 서로 다른 두 실근이면 두 거듭제곱이, 중근 r 이면 tʳ 과 tʳ ln t 가 해 공간의 기저라는 것을 론스키안과 차수 낮추기로 보인다. 또 두 번 미분가능하고 이계 도함수가 연속이며 론스키안이 0 이 되지 않는 두 함수는 정확히 하나의 2계 동차 선형 방정식의 기저라는 것을 보인다."
requires: [real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, differentiable-implies-continuous, higher-derivative, power-of-a-real-number, oriented-integral, linearity-of-the-integral, exponential-function, natural-logarithm, real-power, linear-equation-of-order-n, solution-space-of-order-n-equation, wronskian, reduction-of-order]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.1절 Second-order linear ODEs, y″ − 2x⁻²y = 0 의 예와 reduction of order method 의 예 (pp.81–82); 2.1.1소절 Exercises, 연습문제 2.1.5–2.1.7 과 그 사이의 Euler's equations 문단, 연습문제 2.1.105 (pp.82–83)"
    checked: original
    note: "출처(p.82)는 ax²y″ + bxy′ + cy = 0 꼴을 Euler's equations 또는 Cauchy–Euler equations 라 부르고 y = x^r 을 넣어 r 을 구한다고 적으며, x ≥ 0 을 가정하라고 한다. 연습문제 2.1.6(p.83)은 (b − a)² − 4ac > 0 일 때 일반해의 공식을, 2.1.7 은 (b − a)² − 4ac = 0 일 때 둘째 해 x^r ln x 를 써서 일반해를 구하게 한다. (1)은 a = 1 로 나눈 그 방정식을 ℝ_{>0} 위에서 다루며, (b − 1)² − 4c 가 출처의 판별식이다. 연습문제 2.1.5(p.82)의 x²y″ − xy′ = 0 은 b = −1, c = 0 인 경우이다. 출처(p.81)의 y″ − 2x⁻²y = 0 의 해 x², 1/x 는 (1)에서 b = 0, c = −2 인 경우이고, 확인 질문 '$y'' - 2t^{-2}y = 0$의 해 공간의 기저는 무엇인가?'가 그 방정식이다. 출처(p.82)의 reduction of order method 의 예 y″ + x⁻¹y′ − x⁻²y = 0 의 해 x, 1/x 는 b = 1, c = −1 인 경우이다. (2)는 출처 연습문제 2.1.105(p.83)가 해 e^x, e^{2x} 를 갖는 방정식을 y″ + Ay′ + By = 0 꼴에 두 해를 넣어 A, B 를 풀어 찾게 하는 것과 같은 물음(해 둘에서 방정식을 되찾기)이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, 식 (3.111)–(3.113)과 그 예 (p.88); Problem 3.32 (p.89); 3.3절 Problem 3.19 (p.79)"
    checked: original
    note: "출처 (3.111)(p.88)은 n 개의 일차독립인 해가 방정식 (3.102)를 하나로 정한다고 적고, 2계의 예 (3.112)–(3.113)에서 q₁ = −Ẇ(φ₁, φ₂)/W(φ₁, φ₂), q₀ = W(φ̇₁, φ̇₂)/W(φ₁, φ₂) 를 얻는다. (2)가 그 2계의 경우이고, 이 항목은 계수가 연속이 되도록 두 함수의 이계 도함수가 연속이고 론스키안이 어디서도 0 이 아니라는 가정을 진술에 두었다. 출처 Problem 3.32 (ii)(p.89)의 t²ẍ − 3tẋ + 4x = 0, φ₁ = t² 은 (1)에서 b = −3, c = 4 인 중근 r = 2 의 경우이고, 예시 '중근을 갖는 $t^2y'' - 3ty' + 4y = 0$'이 그 방정식이다. 출처 Problem 3.19(p.79)는 t > 0 에서 ẍ + (c₁/t)ẋ + (c₀/t²)x = 0 을 Euler equation 이라 부르고 τ = log(t) 로 바꿔 풀고 c₀, c₁ 에 따른 해를 따지게 하는데, (1)과 같은 방정식(b = c₁, c = c₀)이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Teschl Thm 3.13 앞 문장 원문 대조, 오일러 방정식 중근의 론스키안 t^{2r−1} 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 합·곱·몫, 상수함수는 [[real-valued-function]]의 것이며, 연속함수는 [[continuous-function]]의 것이다. 미분가능과 도함수는 [[derivative]]의 것이고, $2$번 미분가능과 $f''$은 [[higher-derivative|고계 도함수]]의 것이다. $\mathbb{R}_{>0}$과 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 양수의 실수 거듭제곱 $t^r$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $n$계 선형 방정식과 그 해는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이고, 해 공간과 그 기저는 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이며, 론스키안 $\operatorname{Wr}$는 [[wronskian|론스키안]]의 것이다.

1. (오일러 방정식) $b$, $c$가 실수이고, $\mathcal{N}$이 $\mathbb{R}_{>0}$ 위에서 2계 동차 선형 방정식
   $$
   y'' + bt^{-1}y' + ct^{-2}y = 0
   $$
   의 해 공간이라 하자. 계수는 $t$에서의 값이 $ct^{-2}$, $bt^{-1}$인 연속함수 $\mathbb{R}_{>0} \to \mathbb{R}$이다. 실수 $r$에 대하여 $t$에서의 값이 $t^r$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$를 $h_r$로 쓴다.
   - (i) $h_r \in \mathcal{N}$인 것은 정확히 $r^2 + (b - 1)r + c = 0$일 때이다.
   - (ii) $r_1 \ne r_2$가 모두 (i)의 이차방정식의 근이면 $h_{r_1}$, $h_{r_2}$는 $\mathcal{N}$의 기저이고, 모든 $t$에서
     $$
     \begin{aligned}
     &\operatorname{Wr}(h_{r_1}, h_{r_2})(t) \\
     &\quad = (r_2 - r_1)t^{r_1 + r_2 - 1}
     \end{aligned}
     $$
     이다.
   - (iii) $(b - 1)^2 = 4c$이고 $r$이 $2r = 1 - b$인 실수이면 $r$은 (i)의 이차방정식의 근이다. $t$에서의 값이 $t^r\ln t$인 함수 $\ell : \mathbb{R}_{>0} \to \mathbb{R}$에 대하여 $h_r$, $\ell$은 $\mathcal{N}$의 기저이고, 모든 $t$에서 $\operatorname{Wr}(h_r, \ell)(t) = t^{2r - 1}$이다.
2. (해 둘에서 방정식 되찾기) $I$가 구간이고 $f_1, f_2 : I \to \mathbb{R}$가 $2$번 미분가능하며 $f_1''$, $f_2''$이 연속함수라 하자. $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$로 쓰고, 모든 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이라 하자. 그러면 $\operatorname{Wr}$는 미분가능하고 모든 $t$에서 $\operatorname{Wr}'(t) = f_1(t)f_2''(t) - f_1''(t)f_2(t)$이다. 연속함수 $a_0, a_1 : I \to \mathbb{R}$의 짝 가운데 $f_1$, $f_2$가 모두 $I$ 위에서 $y'' + a_1(t)y' + a_0(t)y = 0$의 해가 되는 것은 정확히 하나 있고, 그것은 $t$에서의 값이
   $$
   \begin{aligned}
   a_1(t) &= -\operatorname{Wr}'(t)\operatorname{Wr}(t)^{-1}, \\
   a_0(t) &= \operatorname{Wr}(f_1', f_2')(t) \\
   &\quad \operatorname{Wr}(t)^{-1}
   \end{aligned}
   $$
   인 함수이다. 이때 $f_1$, $f_2$는 그 방정식의 해 공간의 기저이다.
:::

:::english
Intervals are those of the entry on intervals; real functions, their sums, products and quotients, and constant functions are those of the entry on real-valued functions; and continuous functions are those of the entry on continuous functions. Differentiability and derivatives are those of the entry on derivatives, and "twice differentiable" and $f''$ are those of the entry on higher derivatives. $\mathbb{R}_{>0}$ and the natural logarithm $\ln$ are those of the entry on the natural logarithm, and real powers $t^r$ of positive numbers are those of the entry on real powers. Linear equations of order $n$ and their solutions are those of the entry on existence and uniqueness for linear equations of order $n$; the solution space and its bases are those of the entry on the solution space of a linear equation of order $n$; and the Wronskian $\operatorname{Wr}$ is that of the entry on the Wronskian.

1. (Euler's equation) Let $b$, $c$ be real numbers and let $\mathcal{N}$ be the solution space on $\mathbb{R}_{>0}$ of the homogeneous linear equation of order $2$
   $$
   y'' + bt^{-1}y' + ct^{-2}y = 0.
   $$
   Its coefficients are the continuous functions $\mathbb{R}_{>0} \to \mathbb{R}$ with values $ct^{-2}$ and $bt^{-1}$ at $t$. For a real number $r$, let $h_r$ denote the function $\mathbb{R}_{>0} \to \mathbb{R}$ whose value at $t$ is $t^r$.
   - (i) $h_r \in \mathcal{N}$ exactly when $r^2 + (b - 1)r + c = 0$.
   - (ii) If $r_1 \ne r_2$ are both roots of the quadratic equation in (i), then $h_{r_1}$, $h_{r_2}$ is a basis of $\mathcal{N}$, and for every $t$
     $$
     \begin{aligned}
     &\operatorname{Wr}(h_{r_1}, h_{r_2})(t) \\
     &\quad = (r_2 - r_1)t^{r_1 + r_2 - 1}.
     \end{aligned}
     $$
   - (iii) If $(b - 1)^2 = 4c$ and $r$ is the real number with $2r = 1 - b$, then $r$ is a root of the quadratic equation in (i). For the function $\ell : \mathbb{R}_{>0} \to \mathbb{R}$ whose value at $t$ is $t^r\ln t$, $h_r$, $\ell$ is a basis of $\mathcal{N}$, and $\operatorname{Wr}(h_r, \ell)(t) = t^{2r - 1}$ for every $t$.
2. (Recovering the equation from two solutions) Let $I$ be an interval, let $f_1, f_2 : I \to \mathbb{R}$ be twice differentiable with $f_1''$, $f_2''$ continuous. Write $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$ and suppose $\operatorname{Wr}(t) \ne 0$ for every $t \in I$. Then $\operatorname{Wr}$ is differentiable and $\operatorname{Wr}'(t) = f_1(t)f_2''(t) - f_1''(t)f_2(t)$ for every $t$. Among pairs of continuous functions $a_0, a_1 : I \to \mathbb{R}$, there is exactly one for which $f_1$ and $f_2$ are both solutions on $I$ of $y'' + a_1(t)y' + a_0(t)y = 0$, namely the functions with values
   $$
   \begin{aligned}
   a_1(t) &= -\operatorname{Wr}'(t)\operatorname{Wr}(t)^{-1}, \\
   a_0(t) &= \operatorname{Wr}(f_1', f_2')(t) \\
   &\quad \operatorname{Wr}(t)^{-1}
   \end{aligned}
   $$
   at $t$. Then $f_1$, $f_2$ is a basis of the solution space of that equation.
:::

## 직관

계수가 상수가 아닌 방정식 가운데 오일러 방정식 $y'' + bt^{-1}y' + ct^{-2}y = 0$은 해를 거듭제곱으로 구할 수 있습니다. $t^r$을 한 번 미분할 때마다 지수가 하나 내려가고 $t^{-1}$을 곱하면 또 하나 내려가므로, 세 항이 모두 $t^{r-2}$의 상수배가 됩니다. 그래서 $t^r$이 해인지가 $r$에 대한 이차방정식 하나로 정해집니다((1)의 (i)). 근이 둘이면 두 거듭제곱의 론스키안이 $0$이 아니고, 중근이면 [[reduction-of-order|차수 낮추기]]로 둘째 해 $t^r\ln t$를 얻습니다. 이 항목은 이차방정식이 실근을 가질 때만 다룹니다.

(2)는 거꾸로 해 둘을 먼저 주고 방정식을 찾습니다. 2계 동차 방정식은 계수 두 개 $a_0(t)$, $a_1(t)$로 정해지고, 두 함수가 해라는 조건은 시각마다 이 두 수에 대한 일차방정식 둘입니다. 그 연립방정식의 행렬식이 론스키안이라서, 론스키안이 $0$이 아닌 시각마다 계수가 하나로 정해집니다. 론스키안이 $0$이 되는 점이 있으면 아래 반례처럼 그 구간 전체에서 연속인 계수를 찾지 못할 수 있습니다.

## 증명

:::idea
(1)의 (i)은 $h_r$을 두 번 미분해 넣으면 $(r^2 + (b - 1)r + c)t^{r-2}$이 된다는 계산이다. (ii)는 론스키안을 계산해 [[wronskian|론스키안]]의 (4)를 쓰고, (iii)은 [[reduction-of-order|차수 낮추기]]의 (2)를 $f_1 = h_r$, $t_0 = 1$에 써서 둘째 해가 $\ell$임을 계산한다. (2)는 $f_1$, $f_2$가 해라는 두 식을 계수 $a_0(t)$, $a_1(t)$에 대한 연립방정식으로 보고 소거하는 것이다.
:::

:::hint
(1)의 (iii)에서 $2r = 1 - b$이면 $-b - 2r = -1$이므로 $s^{-b}\bigl(s^{2r}\bigr)^{-1} = s^{-1}$입니다.
:::

:::proof
"거듭제곱 (n)"은 [[real-power|양수의 실수 거듭제곱]]의 번호, "규칙 (n)"은 [[derivative-rules|미분 규칙]]의 번호, "고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "론스키안 (n)"은 [[wronskian|론스키안]]의 번호이다. [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)을 $n = 2$, $g = 0$에 쓰면, 구간 $J$ 위의 함수 $h$가 $J$ 위에서 $y'' + a_1(t)y' + a_0(t)y = 0$의 해인 것은 정확히 $h$가 $2$번 미분가능하고 모든 $t \in J$에서 $h''(t) + a_1(t)h'(t) + a_0(t)h(t) = 0$일 때이다. 이것을 "해의 판정"이라 한다.

**(1).** $t \in \mathbb{R}_{>0}$이면 $t^{-1}$, $t^{-2}$는 [[real-number-arithmetic|실수]]의 역수와 [[power-of-a-real-number|거듭제곱]]이고, 거듭제곱 (2)에 의해 이 정의의 $t^{-1}$, $t^{-2}$와 같다. 계수가 연속함수인 것은 [[natural-logarithm|자연로그]]의 머리말에서 본 $t^{-1}$의 연속과 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)이다.

(i) 거듭제곱 (7)의 (ii)에 의해 $h_r$은 미분가능하고 $h_r'(t) = rt^{r-1}$이며, 같은 (7)의 (ii)와 규칙 (6)에 의해 $h_r'$은 미분가능하고 $h_r''(t) = r(r - 1)t^{r-2}$이다. 고계 (2)에 의해 $h_r$은 $2$번 미분가능하다. 거듭제곱 (4)의 (ii)에 의해 $t^{-1}t^{r-1} = t^{r-2}$, $t^{-2}t^r = t^{r-2}$이므로
$$
\begin{aligned}
&h_r''(t) + bt^{-1}h_r'(t) + ct^{-2}h_r(t) \\
&\quad = \bigl(r^2 + (b - 1)r + c\bigr)t^{r-2}
\end{aligned}
$$
이다. 거듭제곱 (4)의 (i)에 의해 $0 < t^{r-2}$이므로, 이 값이 모든 $t$에서 $0$인 것은 정확히 $r^2 + (b - 1)r + c = 0$일 때이다. 해의 판정에 의해 (i)이 성립한다.

(ii) (i)에 의해 $h_{r_1}$, $h_{r_2} \in \mathcal{N}$이다. 론스키안 (5)와 거듭제곱 (4)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{Wr}(h_{r_1}, h_{r_2})(t) \\
&\quad = t^{r_1}r_2t^{r_2 - 1} - r_1t^{r_1 - 1}t^{r_2} \\
&\quad = (r_2 - r_1)t^{r_1 + r_2 - 1}
\end{aligned}
$$
이다. $r_2 - r_1 \ne 0$이고 $0 < t^{r_1 + r_2 - 1}$이므로 이 값은 $0$이 아니고, 론스키안 (4)의 (c)에서 (a)로 가면 $h_{r_1}$, $h_{r_2}$는 기저이다.

(iii) $1 - b = 2r$이므로 $b - 1 = -2r$이고 $c = (b - 1)^2/4 = r^2$이다. 따라서 $r^2 + (b - 1)r + c = r^2 - 2r^2 + r^2 = 0$이고, (i)에 의해 $h_r \in \mathcal{N}$이다. 거듭제곱 (4)의 (i)에 의해 $h_r$은 어디서도 $0$이 아니다. [[reduction-of-order|차수 낮추기]]를 $f_1 = h_r$, $t_0 = 1$, $a_1(t) = bt^{-1}$에 쓰자. [[linearity-of-the-integral|적분의 선형성]]의 (6)과 자연로그의 정의에 의해 $\alpha(t) = \int_1^t bs^{-1}\,ds = b\ln t$이고, 거듭제곱의 정의에 의해 $\mu(t) = \exp(-b\ln t) = t^{-b}$이다. 거듭제곱 (4)의 (ii), (iii)에 의해 $\bigl(s^r\bigr)^2 = s^{2r}$이고 $s^{-b}\bigl(s^{2r}\bigr)^{-1} = s^{-b-2r} = s^{-1}$이므로, 차수 낮추기의 (2)의 $v$는
$$
v(t) = \int_1^t s^{-1}\,ds = \ln t
$$
이다. 따라서 차수 낮추기의 (2)의 $f_2$는 $h_rv = \ell$이고, $h_r$, $\ell$은 $\mathcal{N}$의 기저이며 $\operatorname{Wr}(h_r, \ell)(t) = \mu(t) = t^{-b} = t^{2r - 1}$이다.

**(2).** 고계 (1)에 의해 $f_k$와 $f_k'$은 미분가능한 함수이다. 론스키안 (5)에 의해 $\operatorname{Wr} = f_1f_2' - f_1'f_2$이므로 규칙 (6)에 의해 $\operatorname{Wr}$는 미분가능하고 $\operatorname{Wr}' = f_1'f_2' + f_1f_2'' - f_1''f_2 - f_1'f_2' = f_1f_2'' - f_1''f_2$이다. 같은 (5)를 미분가능한 함수 $f_1'$, $f_2'$에 쓰면 $\operatorname{Wr}(f_1', f_2') = f_1'f_2'' - f_1''f_2'$이다. 고계 (7)에 의해 $f_k$, $f_k'$은 연속함수이고 $f_k''$은 가정에 의해 연속함수이므로, [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 $\operatorname{Wr}'$, $\operatorname{Wr}(f_1', f_2')$, $\operatorname{Wr}$는 연속함수이고 $\operatorname{Wr}$가 어디서도 $0$이 아니므로 진술의 $a_1$, $a_0$은 연속함수이다.

이 $a_0$, $a_1$에 대해 $f_1$이 해임을 보이자. $t$를 생략해 쓰면
$$
\begin{aligned}
&\operatorname{Wr}\bigl(f_1'' + a_1f_1' + a_0f_1\bigr) \\
&= f_1''(f_1f_2' - f_1'f_2) \\
&\quad - (f_1f_2'' - f_1''f_2)f_1' \\
&\quad + (f_1'f_2'' - f_1''f_2')f_1 = 0
\end{aligned}
$$
이다. 마지막 등호는 여섯 항을 펼쳐 실수의 계산 법칙으로 짝지어 지운 것이다. $\operatorname{Wr}(t) \ne 0$이므로 $f_1''(t) + a_1(t)f_1'(t) + a_0(t)f_1(t) = 0$이다. $f_2$에 대해서도 같은 계산으로
$$
\begin{aligned}
&f_2''(f_1f_2' - f_1'f_2) \\
&\quad - (f_1f_2'' - f_1''f_2)f_2' \\
&\quad + (f_1'f_2'' - f_1''f_2')f_2 = 0
\end{aligned}
$$
이다. 해의 판정에 의해 $f_1$, $f_2$는 해이다.

연속함수 $b_0$, $b_1$에 대해서도 $f_1$, $f_2$가 $y'' + b_1(t)y' + b_0(t)y = 0$의 해라 하자. $t \in I$에서 $p = a_0(t) - b_0(t)$, $q = a_1(t) - b_1(t)$로 두면, 두 방정식의 식을 빼서 $k = 1, 2$에서 $pf_k(t) + qf_k'(t) = 0$이다. $k = 1$의 식에 $f_2'(t)$를, $k = 2$의 식에 $f_1'(t)$를 곱해 빼면 $p\bigl(f_1(t)f_2'(t) - f_2(t)f_1'(t)\bigr) = p\operatorname{Wr}(t) = 0$이고, $k = 1$의 식에 $f_2(t)$를, $k = 2$의 식에 $f_1(t)$를 곱해 빼면 $q\bigl(f_1'(t)f_2(t) - f_2'(t)f_1(t)\bigr) = -q\operatorname{Wr}(t) = 0$이다. $\operatorname{Wr}(t) \ne 0$이므로 $p = q = 0$이다. 이것이 모든 $t$에서 성립하므로 $b_0 = a_0$, $b_1 = a_1$이다.

마지막으로 $f_1$, $f_2$는 그 방정식의 해이고 론스키안이 $0$이 아니므로 론스키안 (4)의 (c)에서 (a)로 가면 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[중근을 갖는 $t^2y'' - 3ty' + 4y = 0$]
$\mathbb{R}_{>0}$ 위에서 이 방정식은 $t^2$으로 나눈 $y'' - 3t^{-1}y' + 4t^{-2}y = 0$과 해가 같고, $b = -3$, $c = 4$인 오일러 방정식이다. (1)의 이차방정식은 $r^2 - 4r + 4 = (r - 2)^2 = 0$이고 $(b - 1)^2 = 16 = 4c$이다. $2r = 1 - b = 4$에서 $r = 2$이다. (1)의 (iii)에 의해 $t^2$과 $t^2\ln t$가 해 공간의 기저이고, 론스키안은 $t^3$이다.

직접 확인하면 $\ell(t) = t^2\ln t$에서 $\ell'(t) = 2t\ln t + t$, $\ell''(t) = 2\ln t + 3$이고
$$
\begin{aligned}
&(2\ln t + 3) - 3t^{-1}(2t\ln t + t) \\
&\quad + 4\ln t \\
&\quad = 2\ln t + 3 - 6\ln t - 3 \\
&\qquad + 4\ln t = 0
\end{aligned}
$$
이다. 론스키안은 $t^2(2t\ln t + t) - 2t \cdot t^2\ln t = t^3$이다.
:::

:::example[$t$와 $t^2$에서 방정식 되찾기]
$I = \mathbb{R}_{>0}$, $f_1(t) = t$, $f_2(t) = t^2$이라 하자. $f_1'' = 0$, $f_2'' = 2$는 연속함수이다. $\operatorname{Wr}(t) = t \cdot 2t - 1 \cdot t^2 = t^2$은 $I$에서 $0$이 아니고, $\operatorname{Wr}'(t) = t \cdot 2 - 0 \cdot t^2 = 2t$, $\operatorname{Wr}(f_1', f_2')(t) = 1 \cdot 2 - 0 \cdot 2t = 2$이다. (2)에 의해 두 함수를 해로 갖는 2계 동차 선형 방정식은 $a_1(t) = -2t \cdot t^{-2} = -2t^{-1}$, $a_0(t) = 2t^{-2}$인 $y'' - 2t^{-1}y' + 2t^{-2}y = 0$ 하나뿐이다. 이것은 (1)에서 $b = -2$, $c = 2$이고 근이 $1$, $2$인 오일러 방정식이다.
:::

:::counterexample[$\mathbb{R}$ 위의 $t$와 $t^2$]
$I = \mathbb{R}$이고 $f_1(t) = t$, $f_2(t) = t^2$이라 하자. 두 함수는 $2$번 미분가능하고 이계 도함수가 연속이지만, $\operatorname{Wr}(t) = t^2$은 $t = 0$에서 $0$이다. 이때 연속함수 $a_0, a_1 : \mathbb{R} \to \mathbb{R}$의 어떤 짝으로도 $f_1$, $f_2$가 모두 $\mathbb{R}$ 위에서 $y'' + a_1(t)y' + a_0(t)y = 0$의 해가 되지 않는다. 그런 짝이 있으면 [[wronskian|론스키안]]의 (3)의 (iii)에 의해 $\operatorname{Wr}$는 늘 $0$이거나 $0$이 되는 점이 없어야 하는데, $\operatorname{Wr}(0) = 0$이고 $\operatorname{Wr}(1) = 1$이기 때문이다. (2)의 식 $a_1(t) = -2t^{-1}$도 $t = 0$에서 정의되지 않는다.
:::

## 확인 질문

:::check[$y'' - 2t^{-2}y = 0$의 해 공간의 기저는 무엇인가?]
$\mathbb{R}_{>0}$ 위에서 $b = 0$, $c = -2$인 오일러 방정식이므로 (1)의 이차방정식은 $r^2 - r - 2 = (r - 2)(r + 1) = 0$입니다. 근 $2$와 $-1$이 서로 다르므로 (1)의 (ii)에 의해 $t^2$과 $t^{-1}$이 기저이고, 론스키안은 $(-1 - 2)t^{0} = -3$입니다.
:::

:::check[$y'' + 3t^{-1}y' + t^{-2}y = 0$의 해를 모두 구하라.]
$b = 3$, $c = 1$이고 $(b - 1)^2 = 4 = 4c$이므로 중근입니다. $2r = 1 - 3$에서 $r = -1$이고, (1)의 (iii)에 의해 $\mathbb{R}_{>0}$ 위의 해는 모두 $c_1t^{-1} + c_2t^{-1}\ln t$ 꼴입니다.
:::
