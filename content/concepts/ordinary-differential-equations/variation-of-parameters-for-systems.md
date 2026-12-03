---
title: 연립 방정식의 매개변수 변환
title_en: Variation of Parameters for Linear Systems
aliases: [상수변화법, 매개변수 변환, 뒤아멜 공식, 비동차 선형 연립 방정식의 해의 식, variation of parameters, variation of constants, Duhamel formula]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "연속인 계수 A 와 연속 곡선 g 로 정한 선형 연립 방정식 x′ = A(t)x + g(t) 의 초깃값 x(t₀) = x₀ 인 해는 x(t) = Ψ(t, t₀)x₀ + ∫ Ψ(t, s)g(s) ds (t₀ 에서 t 까지) 이고, 기본해 행렬 X 로는 X(t)(X(t₀)⁻¹x₀ + ∫ X(s)⁻¹g(s) ds) 이다. 동차 방정식의 해의 상수 벡터를 시각에 따라 바꾸어 얻는다."
requires: [real-number-arithmetic, interval, real-valued-function, derivative, derivative-rules, chain-rule, determinant, oriented-integral, fundamental-theorem-of-calculus-second-form, exponential-function, antiderivative-and-integral-of-power, real-function-space, linear-map, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, standard-basis, curves-and-mean-value-inequality, integral-of-vector-valued-function, matrix-valued-functions, system-of-first-order-equations, linear-system-existence-and-uniqueness, solution-space-of-linear-system, fundamental-matrix]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, 식 (3.92)–(3.96) 과 Theorem 3.12 (p.83–84); 3.3절 Linear autonomous equations of order n, 연습문제 3.23 (p.80); 3.2절 Linear autonomous first-order systems, 식 (3.48) (p.72); 1.4절 Finding explicit solutions, 식 (1.38)–(1.40) (pp.13–14)"
    checked: original
    note: "출처는 비동차 방정식 (3.92)(p.83)의 해를 x(t) = Π(t, t₀)c(t), c(t₀) = x₀ 꼴로 두는 variation of constants(또는 variation of parameters)로 찾는다. 미분해 ċ(t) = Π(t₀, t)g(t) (3.95)를 얻고, 적분한 c(t) = x₀ + ∫_{t₀}^t Π(t₀, s)g(s)ds (3.96)에 이어 Theorem 3.12(p.84)에서 x(t) = Π(t, t₀)x₀ + ∫_{t₀}^t Π(t, s)g(s)ds 를 진술한다. 두 식 사이의 Π(t, t₀)Π(t₀, s) = Π(t, s) 는 출처가 따로 적지 않고, 그 등식은 출처 (3.88)(p.82)이다. 이 항목의 (1)이 그 식이고 Π 는 Ψ 로 쓴다. 이 항목은 (2)의 기본해 행렬 꼴로 미분해 해임을 확인하고, 적분 안의 Ψ(t, s) = X(t)X(s)⁻¹ 에서 X(t) 를 적분 밖으로 꺼내 (1)과 같음을 보인다. 출처 연습문제 3.23(p.80)은 상수계수 n계 방정식의 해의 식 (3.57)로 나머지가 적분꼴인 테일러 공식 x(t) = Σ x^{(j)}(t₀)(t − t₀)ʲ/j! + (1/n!)∫ x^{(n+1)}(s)(t − s)ⁿ ds 를 이끌라는 것이다. 예시 '이계도함수가 주어진 함수인 곡선'의 첫 성분 ∫₀ᵗ (t − s)h(s) ds 는 그 식의 n = 1, t₀ = 0 인 경우와 같은 발상이다. 출처 (3.48)(p.72)은 상수 행렬 A 에 대하여 같은 꼴의 해 exp(tA)x₀ + ∫₀ᵗ exp((t − s)A)g(s)ds 를 적고 더 일반적인 결과를 Theorem 3.12 에서 보인다고 한다. 예시 'n = 1 이면 1계 선형 방정식의 해의 식'의 식은 출처 1.4절 (1.40)(p.14)의 1계 선형 방정식 ẋ = a(t)x + g(t) 의 해 φ(t) = x₀A(t, t₀) + ∫_{t₀}^t A(t, s)g(s)ds(A(t, s) 는 (1.38)의 exp(∫_s^t a))와 같은 식이고, 출처 p.84 도 n = 1 의 경우로 (1.40)을 가리킨다."
  - ref: lebl-diffyqs
    loc: "3.9.2소절 First-order variable-coefficient 의 Variation of parameters (p.184–185), Example 3.9.4 (p.185)"
    checked: original
    note: "출처 3.9.2소절(p.184)은 기본해 행렬 X(t) 에 대하여 x⃗_p = X(t)u⃗(t) 를 넣어 X(t)u⃗′(t) = f⃗(t) 를 얻고 특수해를 부정적분 x⃗_p = X(t)∫[X(t)]⁻¹f⃗(t)dt 로 적는다. 이 항목의 (2)는 같은 식을 t₀ 에서 시작하는 정적분으로 쓰고 초깃값까지 맞춘 것이다. 출처 p.185 는 A 가 상수 행렬이고 X(t) = e^{tA} 이면 이것이 적분인자 방법과 같다고 적는다. 출처는 적분 상수를 더하면 X(t)c⃗ 가 더해진다고 적는데, 이 항목의 (3)이 그 내용이다. 예시 '이계도함수가 주어진 함수인 곡선'의 방정식 x₁′ = x₂, x₂′ = h(t) 는 y″ = h 를 바꾼 연립이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(예 (2)의 X′ = AX, det X = 1, tr A = 0 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$n$은 자연수이고 $I$는 구간이며, $A : I \to M_{n \times n}$은 연속인 행렬값 함수, $g : I \to \mathbb{R}^n$은 연속인 곡선이다. 선형 연립 방정식 $x' = A(t)x + g(t)$와 그 해, 딸린 동차 방정식은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, 기본해 행렬과 $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이다. 곡선의 적분 $\int_\alpha^\beta$는 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이고, 곡선의 미분과 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 아래에서 $t_0 \in I$이고 $x_0 \in \mathbb{R}^n$이다.

1. (해의 식) $t \in I$이면 $s$에서의 값이 $\Psi(t, s)g(s)$인 곡선 $I \to \mathbb{R}^n$은 연속이다. $t$에서의 값이
   $$
   \begin{aligned}
   \varphi(t) &= \Psi(t, t_0)x_0 \\
   &\quad + \int_{t_0}^{t} \Psi(t, s)g(s)\,ds
   \end{aligned}
   $$
   인 곡선 $\varphi : I \to \mathbb{R}^n$은 $I$ 위에서 초깃값 문제 $x' = A(t)x + g(t)$, $x(t_0) = x_0$의 하나뿐인 해이다. $I'$이 구간이고 $t_0 \in I' \subseteq I$이면 $I'$ 위의 해는 $\varphi|_{I'}$뿐이다.
2. (기본해 행렬로 쓰기) $X$가 $x' = A(t)x$의 기본해 행렬이라 하자. $t$에서의 값이
   $$
   \begin{aligned}
   c(t) &= X(t_0)^{-1}x_0 \\
   &\quad + \int_{t_0}^{t} X(s)^{-1}g(s)\,ds
   \end{aligned}
   $$
   인 곡선 $c : I \to \mathbb{R}^n$은 연속미분가능하고, $c(t_0) = X(t_0)^{-1}x_0$이며, 모든 $t$에서 $c'(t) = X(t)^{-1}g(t)$이다. 모든 $t \in I$에서 $\varphi(t) = X(t)c(t)$이다.
3. (특수해와 해 전체) $t$에서의 값이 $\int_{t_0}^{t} \Psi(t, s)g(s)\,ds$인 곡선 $\varphi_p$는 $I$ 위에서 $x' = A(t)x + g(t)$의 해이고 $\varphi_p(t_0) = 0_{\mathbb{R}^n}$이다. $X$가 기본해 행렬이면, 곡선 $\psi : I \to \mathbb{R}^n$이 $I$ 위에서 $x' = A(t)x + g(t)$의 해인 것은 정확히 모든 $t$에서 $\psi(t) = X(t)c + \varphi_p(t)$인 $c \in \mathbb{R}^n$이 있을 때이고, 그런 $c$는 하나뿐이다.
:::

:::english
$n$ is a natural number, $I$ is an interval, $A : I \to M_{n \times n}$ is a continuous matrix-valued function and $g : I \to \mathbb{R}^n$ is a continuous curve. The linear system $x' = A(t)x + g(t)$, its solutions and its associated homogeneous equation are those of the entry on existence and uniqueness for linear systems, and fundamental matrices and $\Psi(t, s)$ are those of the entry on fundamental matrices. Integrals $\int_\alpha^\beta$ of curves are those of the entry on integrals of vector-valued functions, and derivatives of curves and continuous differentiability are those of the entry on derivatives of curves. Below, $t_0 \in I$ and $x_0 \in \mathbb{R}^n$.

1. (A formula for the solution) If $t \in I$, the curve $I \to \mathbb{R}^n$ whose value at $s$ is $\Psi(t, s)g(s)$ is continuous. The curve $\varphi : I \to \mathbb{R}^n$ whose value at $t$ is
   $$
   \begin{aligned}
   \varphi(t) &= \Psi(t, t_0)x_0 \\
   &\quad + \int_{t_0}^{t} \Psi(t, s)g(s)\,ds
   \end{aligned}
   $$
   is the unique solution on $I$ of the initial value problem $x' = A(t)x + g(t)$, $x(t_0) = x_0$. If $I'$ is an interval with $t_0 \in I' \subseteq I$, the only solution on $I'$ is $\varphi|_{I'}$.
2. (Writing with a fundamental matrix) Let $X$ be a fundamental matrix of $x' = A(t)x$. The curve $c : I \to \mathbb{R}^n$ whose value at $t$ is
   $$
   \begin{aligned}
   c(t) &= X(t_0)^{-1}x_0 \\
   &\quad + \int_{t_0}^{t} X(s)^{-1}g(s)\,ds
   \end{aligned}
   $$
   is continuously differentiable, $c(t_0) = X(t_0)^{-1}x_0$, and $c'(t) = X(t)^{-1}g(t)$ for all $t$. For all $t \in I$, $\varphi(t) = X(t)c(t)$.
3. (A particular solution and all solutions) The curve $\varphi_p$ whose value at $t$ is $\int_{t_0}^{t} \Psi(t, s)g(s)\,ds$ is a solution of $x' = A(t)x + g(t)$ on $I$ with $\varphi_p(t_0) = 0_{\mathbb{R}^n}$. If $X$ is a fundamental matrix, a curve $\psi : I \to \mathbb{R}^n$ is a solution of $x' = A(t)x + g(t)$ on $I$ exactly when there is $c \in \mathbb{R}^n$ with $\psi(t) = X(t)c + \varphi_p(t)$ for all $t$, and such a $c$ is unique.
:::

## 직관

외력이 없으면 해는 $X(t)c$이고 $c$는 상수입니다. 외력 $g$가 있으면 $c$를 시각에 따라 조금씩 바꾸어 외력을 받아들입니다. $x(t) = X(t)c(t)$를 미분하면 $X'(t)c(t)$는 동차 방정식이 맡고, 남는 $X(t)c'(t)$가 외력 $g(t)$와 같아야 하므로 $c'(t) = X(t)^{-1}g(t)$입니다. 이것을 적분한 것이 (2)이고, 이름 "매개변수 변환"은 상수 $c$를 변수로 바꾼다는 이 생각을 가리킵니다.

(1)의 식은 이렇게 읽을 수 있습니다. 시각 $s$에 외력이 준 작은 변화 $g(s)\,ds$는 그 뒤 동차 방정식을 따라 $\Psi(t, s)$로 옮겨져 시각 $t$에 도착합니다. 시각 $t$의 상태는 처음 상태를 옮긴 $\Psi(t, t_0)x_0$에 $t_0$과 $t$ 사이의 모든 시각에서 온 변화를 더한 것입니다. 적분 안의 행렬이 $\Psi(s, t)$가 아니라 $\Psi(t, s)$인 것은 변화가 $s$에서 $t$로 옮겨지기 때문이고, 순서를 바꾸면 해가 아닐 수 있습니다(아래 반례).

## 증명

:::idea
기본해 행렬 $X$로 $c(t)$를 정하면 곱의 미분으로 $X(t)c(t)$가 해임을 바로 확인할 수 있다. 적분 안의 $\Psi(t, s) = X(t)X(s)^{-1}$에서 $X(t)$는 $s$에 대하여 상수이므로 적분 밖으로 꺼낼 수 있고, 그러면 (1)의 식이 $X(t)c(t)$가 된다.
:::

:::hint
$\Psi(t, s)g(s) = X(t)\bigl(X(s)^{-1}g(s)\bigr)$이고, $T_{X(t)}$는 선형사상입니다.
:::

:::proof
"적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "기본해 (n)"은 [[fundamental-matrix|기본해 행렬]]의 번호, "존재 (n)"은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호, "행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호이다. $(PQ)v = P(Qv)$는 [[matrix-product]]의 (1), $PP^{-1} = I_n$은 [[invertible-matrix|가역행렬과 역행렬]]의 (1), $I_n v = v$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)이다.

먼저 (2)를 보이고, 그 다음 (1), (3)을 보인다. 기본해 (5)의 (i)에 의해 기본해 행렬이 있으므로, 아래에서 $X$를 기본해 행렬 하나라 하자. 기본해 (2)에 의해 모든 $s$에서 $X(s)$는 가역이고 $X^{-1}$은 연속이며, 기본해 (1)에 의해 $X$는 미분가능하다.

**(2).** $s$에서의 값이 $X(s)^{-1}g(s)$인 곡선 $\eta$는 행렬값 (2)에 의해 연속이다. 적분 (5)의 (i)에 의해 $t$에서의 값이 $\int_{t_0}^t \eta$인 곡선은 연속미분가능하고 도함수는 $\eta$이며 $t_0$에서의 값은 $0_{\mathbb{R}^n}$이다. 여기에 상수 벡터 $X(t_0)^{-1}x_0$을 더한 것이 $c$이므로, 곡선 (3), (4)에 의해 $c$는 미분가능하고 $c'(t) = \eta(t) = X(t)^{-1}g(t)$이며, $c(t_0) = X(t_0)^{-1}x_0$이다. $c' = \eta$가 연속이므로 곡선 (5)에 의해 $c$는 연속미분가능하다.

$t$에서의 값이 $X(t)c(t)$인 곡선을 $\tilde{\varphi}$라 하자. 행렬값 (3)의 $(Ax)'$ 규칙과 행렬해의 정의에 의해 $\tilde{\varphi}$는 미분가능하고
$$
\begin{aligned}
\tilde{\varphi}'(t) &= X'(t)c(t) + X(t)c'(t) \\
&= A(t)X(t)c(t) \\
&\quad + X(t)X(t)^{-1}g(t) \\
&= A(t)\tilde{\varphi}(t) + g(t)
\end{aligned}
$$
이다. 또 $\tilde{\varphi}(t_0) = X(t_0)X(t_0)^{-1}x_0 = x_0$이다. 정의역이 $I \times \mathbb{R}^n$이므로 그래프의 조건은 저절로 성립하고, $\tilde{\varphi}$는 $I$ 위에서 초깃값 문제의 해이다.

이제 $t \in I$를 정하자. 기본해 (5)의 (ii)에 의해 모든 $s$에서 $\Psi(t, s) = X(t)X(s)^{-1}$이므로 $\Psi(t, s)g(s) = X(t)\eta(s) = T_{X(t)}(\eta(s))$이다. $T_{X(t)}$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 선형사상이므로, 적분 (6)의 (i)에 의해 $s$에서의 값이 $\Psi(t, s)g(s)$인 곡선은 연속이고
$$
\begin{aligned}
&\int_{t_0}^{t} \Psi(t, s)g(s)\,ds \\
&\quad = X(t)\int_{t_0}^{t} \eta
\end{aligned}
$$
이다. 같은 이유로 $\Psi(t, t_0)x_0 = X(t)\bigl(X(t_0)^{-1}x_0\bigr)$이므로, $T_{X(t)}$의 선형성에 의해 $\varphi(t) = X(t)c(t) = \tilde{\varphi}(t)$이다. 이것으로 (2)의 끝 문장이 나온다.

**(1).** 첫 문장은 위에서 보였다. $\varphi = \tilde{\varphi}$는 $I$ 위의 해이고, 존재 (2)의 (i)에 의해 $I$ 위의 해는 하나뿐이며 $t_0 \in I' \subseteq I$인 구간 $I'$ 위의 해는 그 제한뿐이다.

**(3).** $\varphi_p$는 $x_0 = 0_{\mathbb{R}^n}$일 때의 $\varphi$이다. [[linear-map|선형사상]]의 (T1)에 의해 $\Psi(t, t_0)0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이기 때문이다. 따라서 (1)에 의해 $\varphi_p$는 해이고 $\varphi_p(t_0) = 0_{\mathbb{R}^n}$이다. [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 (5)에 의해 $\psi$가 해인 것은 정확히 $\psi = \varphi_p + \chi$인 동차 방정식의 해 $\chi$가 있을 때이고, 기본해 (4)의 (i)에 의해 동차 방정식의 해는 정확히 $t$에서의 값이 $X(t)c$인 곡선들이다. $X(t)c + \varphi_p(t) = X(t)c' + \varphi_p(t)$가 모든 $t$에서 성립하면 $X(t)c = X(t)c'$이므로 기본해 (4)의 (i)의 유일성에 의해 $c = c'$이다. $\blacksquare$
:::

## 예시와 반례

:::example[이계도함수가 주어진 함수인 곡선]
$I = \mathbb{R}$, $n = 2$, $A(t)$의 값이 모두 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $h : \mathbb{R} \to \mathbb{R}$가 연속함수이며 $g(t) = (0, h(t))$라 합시다. 방정식은 $x_1' = x_2$, $x_2' = h(t)$입니다. $t$에서의 값이 $\begin{pmatrix} 1 & t - s \\ 0 & 1 \end{pmatrix}$인 행렬값 함수는 도함수가 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 이것이 $A(t)$와의 곱과 같으며 $s$에서 $I_2$이므로, [[fundamental-matrix|기본해 행렬]]의 (3)에 의해 이것이 $\Psi(t, s)$입니다. 따라서 $\Psi(t, s)g(s) = \bigl((t - s)h(s),\ h(s)\bigr)$이고, (1)에 의해 $x(0) = 0_{\mathbb{R}^2}$인 해는
$$
\varphi(t) = \Bigl(\int_0^t (t - s)h(s)\,ds,\ \int_0^t h\Bigr)
$$
입니다. 예컨대 $h(s) = s$이면 [[antiderivative-and-integral-of-power]]에 의해 $\varphi(t) = (t^3/6,\ t^2/2)$이고, 실제로 $\varphi_1' = t^2/2 = \varphi_2$, $\varphi_2' = t = h(t)$입니다.
:::

:::example[n = 1 이면 1계 선형 방정식의 해의 식]
$n = 1$이고 $A(t)$의 성분이 연속함수 $a(t)$, $g(t) = h(t)e_1$이며 $x_0 = y_0e_1$이라 합시다. $\alpha(t) = \int_{t_0}^t a$로 두면 성분이 $\exp(\alpha(t))$인 $1 \times 1$ 행렬값 함수 $X$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 [[chain-rule|연쇄법칙]]에 의해 도함수의 성분이 $a(t)\exp(\alpha(t))$이므로 행렬해이고, [[determinant|행렬식]]의 (2)에 의해 행렬식이 그 성분 $\exp(\alpha(t)) > 0$이므로 기본해 행렬의 (2)에 의해 기본해 행렬입니다. [[exponential-function|지수함수]]의 (5)에 의해 $X(s)^{-1}$의 성분은 $\exp(-\alpha(s))$이고 $X(t_0)$의 성분은 $\exp(0) = 1$입니다. (2)에 의해 해의 $t$에서의 값은
$$
\begin{aligned}
&\exp(\alpha(t))\Bigl(y_0 \\
&\quad + \int_{t_0}^{t} \exp(-\alpha(s))h(s)\,ds\Bigr)e_1
\end{aligned}
$$
이고, 이것은 [[first-order-linear-equation|1계 선형 방정식]]의 (3)의 해에 $e_1$을 곱한 곡선입니다.
:::

:::counterexample[적분 안의 Ψ(t, s) 를 Ψ(s, t) 로 바꾼 식]
예시 '이계도함수가 주어진 함수인 곡선'의 방정식에서 $h(s) = s$라 하고, (1)의 적분 안의 $\Psi(t, s)$를 $\Psi(s, t) = \begin{pmatrix} 1 & s - t \\ 0 & 1 \end{pmatrix}$로 바꾸면
$$
\int_0^t \Psi(s, t)g(s)\,ds = \bigl(-t^3/6,\ t^2/2\bigr)
$$
입니다($\int_0^t (s - t)s\,ds = t^3/3 - t^3/2$). 이 곡선의 첫 성분의 도함수는 $-t^2/2$인데 둘째 성분은 $t^2/2$이므로, $t \ne 0$에서 $x_1' = x_2$가 깨져 해가 아닙니다.
:::

## 확인 질문

:::check[$A(t)$의 값이 모두 영행렬이면 (1)의 식은 무엇이 되는가?]
값이 $I_n$인 상수 행렬값 함수는 도함수가 영행렬이고 $A(t)I_n$도 영행렬이므로 행렬해이고, [[fundamental-matrix|기본해 행렬]]의 (3)에 의해 모든 $t$, $s$에서 $\Psi(t, s) = I_n$입니다. 따라서 해는 $\varphi(t) = x_0 + \int_{t_0}^t g$입니다.
:::

:::check[$g$의 값이 모두 $0_{\mathbb{R}^n}$이면 (3)의 $\varphi_p$는 무엇인가?]
모든 $s$에서 $\Psi(t, s)g(s) = 0_{\mathbb{R}^n}$이므로 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (3)에 의해 적분은 $0$배의 적분, 곧 $0_{\mathbb{R}^n}$입니다. 따라서 $\varphi_p$는 값이 모두 $0_{\mathbb{R}^n}$인 곡선이고, (3)은 동차 방정식의 해가 $X(t)c$라는 [[fundamental-matrix|기본해 행렬]]의 (4)의 (i)과 같습니다.
:::
