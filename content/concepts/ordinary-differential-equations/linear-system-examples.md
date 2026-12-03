---
title: 선형 연립 방정식의 예
title_en: Examples of Linear Systems
aliases: [기본해 행렬의 계산, 계수가 변하는 선형 연립 방정식의 예, examples of linear systems with variable coefficients]
kind: proposition
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "계수가 시각에 따라 변하는 두 평면 선형 연립 방정식에서 s 에서 단위행렬인 행렬해 Ψ(t, s) 를 구하고, 그 행렬식이 리우빌 공식과 맞는 것과, 외력이 있는 방정식의 해를 매개변수 변환으로 구한 것을 확인한다. 하나는 아래 식을 먼저 풀고 위 식을 푸는 삼각 꼴이고, 다른 하나는 대각합이 늘 0 이라 행렬식이 1 로 머무는 방정식이다."
requires: [real-number-arithmetic, interval, real-valued-function, derivative, derivative-rules, derivative-of-power, chain-rule, oriented-integral, antiderivative-and-integral-of-power, linearity-of-the-integral, exponential-function, laws-of-exponential-function, matrix, matrix-vector-product, matrix-product, invertible-matrix, determinant, trace, fundamental-theorem-of-calculus-first-form, matrix-valued-functions, integral-of-vector-valued-function, linear-system-existence-and-uniqueness, fundamental-matrix, liouville-formula, variation-of-parameters-for-systems]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, 식 (3.84)–(3.86) 의 예 (p.82), 식 (3.90) 앞 문단 (p.83), Theorem 3.12 뒤 문단과 reduction of order 의 예 (pp.84–85), 연습문제 3.27, 3.28 (p.85)"
    checked: original
    note: "(1)은 출처 p.82 의 예 ẋ₁ = x₁ + t x₂, ẋ₂ = 2x₂ 와 같은 발상이다. 두 식 가운데 둘째 성분만 든 식을 먼저 풀고 그 해를 첫째 식에 넣어 Π(t, t₀) 의 열을 구한다. 이 항목의 계수는 첫째 행이 (1, exp(t)), 둘째 행이 (0, 0) 인 행렬이다. (2)의 계수는 기본해 행렬 X 를 먼저 정하고 A(t) = X′(t)X(t)⁻¹ 로 얻은 것인데, 출처 p.83 이 n 개의 일차독립인 해가 방정식을 A(t) = U̇(t)U(t)⁻¹ 로 정한다고 적는 것과 같은 계산이다. 출처 연습문제 3.27, 3.28(p.85)은 주어진 A(t) 의 Π(t, t₀) 를 구하라는 것이고, (1)(i), (2)(ii)가 같은 종류의 계산이다. 직관의 첫 문장은 출처 p.84 가 n = 1 을 빼면 선형 연립 방정식을 푸는 일반적인 방법은 없다고 적는 것과 같은 말이다. 같은 쪽의 reduction of order 와 그 예(pp.84–85, 계수의 첫째 행 (t², −1), 둘째 행 (2t, 0))도 바꾼 방정식에서 둘째 성분만 든 식 ẏ₂ = t²y₂ 를 먼저 풀고 첫째 성분을 적분해 둘째 해를 얻는데, (1)과 같은 발상이다."
  - ref: lebl-diffyqs
    loc: "3.9.2소절 Variation of parameters 의 Example 3.9.4 (p.185)"
    checked: original
    note: "출처 Example 3.9.4(p.185)는 계수가 t 의 유리함수인 2 × 2 방정식에서 기본해 행렬 X(첫째 행 (1, −t), 둘째 행 (t, 1))를 운 좋게 찾았다고 하고 매개변수 변환으로 특수해를 구한다. (2)는 X 를 먼저 정하고 계수를 그것에 맞춰 만든다는 점에서 같은 짝(기본해 행렬과 계수)을 다룬다. (1)의 (iii)은 출처와 같이 기본해 행렬로 매개변수 변환을 계산하는 예이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(예 (2)의 X′ = AX, det X = 1, tr A = 0 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
선형 연립 방정식과 그 해는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, 행렬해, 기본해 행렬, $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이다. $\exp$는 [[exponential-function|지수함수]]이다. 아래에서 $I = \mathbb{R}$, $n = 2$이고 $t$, $s$는 실수이다.

1. (아래 식을 먼저 푸는 방정식) $A(t) = \begin{pmatrix} 1 & \exp(t) \\ 0 & 0 \end{pmatrix}$이라 하자. 방정식 $x' = A(t)x$는 $x_1' = x_1 + \exp(t)x_2$, $x_2' = 0$이다.
   - (i) 모든 $t$, $s$에서 $\Psi(t, s)$의 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분은 차례로 $\exp(t - s)$, $(t - s)\exp(t)$, $0$, $1$이다.
   - (ii) $\det \Psi(t, s) = \exp(t - s)$이고, 이것은 [[liouville-formula|리우빌 공식]]의 (3)이 주는 $\exp\bigl(\int_s^t \operatorname{tr} A\bigr)$와 같다.
   - (iii) $g(t) = (0, 1)$이고 $p$, $q$가 실수이면, $\mathbb{R}$ 위에서 초깃값 문제 $x' = A(t)x + g(t)$, $x(0) = (p, q)$의 해는 $t$에서의 값이 $\bigl((p + qt + t^2/2)\exp(t),\ q + t\bigr)$인 곡선이다.
2. (대각합이 늘 $0$인 방정식) $A(t) = \begin{pmatrix} -t & 1 \\ 1 - t^2 & t \end{pmatrix}$이고 $X(t) = \begin{pmatrix} 1 & t \\ t & 1 + t^2 \end{pmatrix}$이라 하자.
   - (i) $X$는 $x' = A(t)x$의 기본해 행렬이고, 모든 $t$에서 $\operatorname{tr} A(t) = 0$이며 $\det X(t) = 1$이다.
   - (ii) $\Psi(t, s)$의 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분은 차례로 $1 + s(s - t)$, $t - s$, $(t - s)(1 - ts)$, $1 + t(t - s)$이다.
   - (iii) $x(0) = (1, 0)$인 $\mathbb{R}$ 위의 해는 $t$에서의 값이 $(1, t)$인 곡선이다.
:::

:::english
Linear systems and their solutions are those of the entry on existence and uniqueness for linear systems, and matrix solutions, fundamental matrices and $\Psi(t, s)$ are those of the entry on fundamental matrices. $\exp$ is the exponential function. Below, $I = \mathbb{R}$, $n = 2$, and $t$, $s$ are real numbers.

1. (An equation whose lower equation is solved first) Let $A(t) = \begin{pmatrix} 1 & \exp(t) \\ 0 & 0 \end{pmatrix}$. The equation $x' = A(t)x$ is $x_1' = x_1 + \exp(t)x_2$, $x_2' = 0$.
   - (i) For all $t$, $s$, the $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ entries of $\Psi(t, s)$ are $\exp(t - s)$, $(t - s)\exp(t)$, $0$, $1$, respectively.
   - (ii) $\det \Psi(t, s) = \exp(t - s)$, which equals $\exp\bigl(\int_s^t \operatorname{tr} A\bigr)$ given by (3) of Liouville's formula.
   - (iii) If $g(t) = (0, 1)$ and $p$, $q$ are real numbers, the solution on $\mathbb{R}$ of the initial value problem $x' = A(t)x + g(t)$, $x(0) = (p, q)$ is the curve whose value at $t$ is $\bigl((p + qt + t^2/2)\exp(t),\ q + t\bigr)$.
2. (An equation whose trace is always $0$) Let $A(t) = \begin{pmatrix} -t & 1 \\ 1 - t^2 & t \end{pmatrix}$ and $X(t) = \begin{pmatrix} 1 & t \\ t & 1 + t^2 \end{pmatrix}$.
   - (i) $X$ is a fundamental matrix of $x' = A(t)x$, and $\operatorname{tr} A(t) = 0$ and $\det X(t) = 1$ for all $t$.
   - (ii) The $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ entries of $\Psi(t, s)$ are $1 + s(s - t)$, $t - s$, $(t - s)(1 - ts)$, $1 + t(t - s)$, respectively.
   - (iii) The solution on $\mathbb{R}$ with $x(0) = (1, 0)$ is the curve whose value at $t$ is $(1, t)$.
:::

## 직관

계수가 시각에 따라 변하는 선형 연립 방정식의 해를 식으로 구하는 일반적인 방법은 없습니다. 이 항목은 풀리는 두 경우를 봅니다. 하나는 (1)처럼 한 성분만 든 식이 있어서 그것을 먼저 풀고 남은 식을 1계 선형 방정식으로 푸는 경우입니다. 다른 하나는 (2)처럼 기본해 행렬을 먼저 알고 있는 경우입니다. 어느 쪽이든 $\Psi(t, s)$를 얻으면 리우빌 공식으로 행렬식을 확인하고 매개변수 변환으로 외력이 있는 방정식을 풀 수 있습니다.

(2)의 대각합은 모든 시각에서 $0$이므로 리우빌 공식에 의해 행렬해의 행렬식은 시간이 지나도 변하지 않습니다. 실제로 $\det X(t) = 1$입니다. 해들이 만드는 평행사변형의 넓이가 그대로라는 뜻입니다.

## 증명

:::proof
"기본해 (n)"은 [[fundamental-matrix|기본해 행렬]]의 번호, "행렬값 (n)"은 [[matrix-valued-functions|행렬값 함수]]의 번호이다. $2 \times 2$ 행렬의 곱은 [[matrix-product|행렬의 곱]]의 (2), 행렬식은 [[determinant|행렬식]]의 (4)로 성분마다 계산한다. 실함수의 미분은 [[exponential-function|지수함수]]의 (3), [[derivative-rules|미분의 선형성과 곱·몫의 법칙]], [[derivative-of-power|거듭제곱의 도함수]]의 (1), [[chain-rule|연쇄법칙]]으로 한다. [[laws-of-exponential-function|지수함수의 법칙]]의 (2)에 의해 $\exp(t - s) = \exp(t)\exp(s)^{-1}$이므로 $s$를 정하면 $t$에 대한 도함수는 $\exp(t - s)$이다.

**(1).** 성분 함수 $1$, $\exp$, $0$이 연속이므로 $A$는 연속인 행렬값 함수이다. (i) $s$를 정하고, $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$ 성분이 차례로 $\exp(t - s)$, $(t - s)\exp(t)$, $0$, $1$인 $2 \times 2$ 행렬을 $Y(t)$라 하자. 성분마다 미분하면(행렬값 함수의 미분의 정의) 곱의 법칙에 의해 $\bigl((t - s)\exp(t)\bigr)' = \exp(t) + (t - s)\exp(t)$이므로 $Y'(t)$의 성분은 차례로 $\exp(t - s)$, $(t - s + 1)\exp(t)$, $0$, $0$이다. 한편 $A(t)Y(t)$의 첫째 행은 $\bigl(\exp(t - s),\ (t - s)\exp(t) + \exp(t)\bigr)$이고 둘째 행은 $(0, 0)$이므로 $Y'(t) = A(t)Y(t)$이다. $Y(s) = I_2$이므로 기본해 (3)과 $\Psi$의 정의에 의해 $Y(t) = \Psi(t, s)$이다.

(ii) 행렬식의 (4)에 의해 $\det \Psi(t, s) = \exp(t - s) \cdot 1 - 0 \cdot (t - s)\exp(t) = \exp(t - s)$이다. $\operatorname{tr} A(t) = 1 + 0 = 1$([[trace|대각합]])이고 [[oriented-integral]]의 (4)에 의해 $\int_s^t \operatorname{tr} A = t - s$이므로 리우빌 공식의 (3)과 같다.

(iii) [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]의 (1)을 $t_0 = 0$, $x_0 = (p, q)$에 쓴다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 $\Psi(t, 0)(p, q) = \bigl((p + qt)\exp(t),\ q\bigr)$이고, $\Psi(t, s)(0, 1)$은 $\Psi(t, s)$의 둘째 열 $\bigl((t - s)\exp(t),\ 1\bigr)$이다. [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (1)에 의해 적분은 성분마다 하고, [[linearity-of-the-integral]]과 [[antiderivative-and-integral-of-power]]에 의해 $\int_0^t (t - s)\,ds = t^2 - t^2/2 = t^2/2$, $\int_0^t 1\,ds = t$이므로 $\int_0^t \Psi(t, s)(0, 1)\,ds = \bigl((t^2/2)\exp(t),\ t\bigr)$이다. 두 곡선을 더하면 진술의 곡선이다.

**(2).** (i) $\operatorname{tr} A(t) = -t + t = 0$이고 $\det X(t) = 1 \cdot (1 + t^2) - t \cdot t = 1$이다. $X'(t) = \begin{pmatrix} 0 & 1 \\ 1 & 2t \end{pmatrix}$이고, $A(t)X(t)$의 성분을 계산하면
$$
\begin{aligned}
(1, 1)&: -t \cdot 1 + 1 \cdot t = 0, \\
(1, 2)&: -t \cdot t + 1 \cdot (1 + t^2) = 1, \\
(2, 1)&: (1 - t^2) \cdot 1 + t \cdot t = 1, \\
(2, 2)&: (1 - t^2)t + t(1 + t^2) = 2t
\end{aligned}
$$
이므로 $X'(t) = A(t)X(t)$이다. $X$의 성분은 연속이고 $A$의 성분도 연속이므로 $A$는 연속인 행렬값 함수이고, $X$는 행렬해이다. $\det X(0) = 1 \ne 0$이므로 기본해 (2)에 의해 기본해 행렬이다.

(ii) $M = \begin{pmatrix} 1 + s^2 & -s \\ -s & 1 \end{pmatrix}$이라 하면 성분을 계산해 $X(s)M = MX(s) = I_2$이므로([[matrix-product|행렬의 곱]]의 (2)) [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $X(s)^{-1} = M$이다. 기본해 (5)의 (ii)에 의해 $\Psi(t, s) = X(t)X(s)^{-1}$이고, 그 성분은
$$
\begin{aligned}
(1, 1)&: 1 + s^2 - ts = 1 + s(s - t), \\
(1, 2)&: -s + t = t - s, \\
(2, 1)&: t + ts^2 - s - st^2 \\
&\quad = (t - s)(1 - ts), \\
(2, 2)&: -ts + 1 + t^2 = 1 + t(t - s)
\end{aligned}
$$
이다.

(iii) 기본해 (5)의 (iv)에 의해 해는 $\Psi(t, 0)(1, 0)$, 곧 $\Psi(t, 0)$의 첫째 열이다. (ii)에 $s = 0$을 넣으면 $(1, t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[(2)의 계수를 만든 방법]
(2)의 $A(t)$는 기본해 행렬로 삼고 싶은 $X(t)$를 먼저 정하고 $A(t) = X'(t)X(t)^{-1}$로 만든 것입니다. $X$가 미분가능하고 모든 시각에서 $\det X(t) \ne 0$이면, 이렇게 만든 $A$에 대하여 $X'(t) = A(t)X(t)$가 저절로 성립합니다. $A$가 연속이 되려면 $X'$과 $X^{-1}$이 연속이면 되고([[matrix-valued-functions|행렬값 함수]]의 (2), (6)의 (i)), 이 $X$는 성분이 다항식이라 그렇습니다. (2)에서는
$$
\begin{aligned}
&X'(t)X(t)^{-1} \\
&\quad = \begin{pmatrix} 0 & 1 \\ 1 & 2t \end{pmatrix}\begin{pmatrix} 1 + t^2 & -t \\ -t & 1 \end{pmatrix}
\end{aligned}
$$
이고, 곱을 계산하면 $A(t)$가 나옵니다.
:::

:::counterexample[(1)의 방정식에서 Ψ(t, s) 와 Ψ(t − s, 0)]
$\Psi(t, s)$가 두 시각의 차 $t - s$만으로 정해진다고 짐작하기 쉽지만, (1)의 방정식에서는 그렇지 않습니다. (1)의 (i)에서 $\Psi(t - s, 0)$의 $(1, 2)$ 성분은 $(t - s)\exp(t - s)$이고 $\Psi(t, s)$의 $(1, 2)$ 성분은 $(t - s)\exp(t)$입니다. 예컨대 $t = 2$, $s = 1$이면 앞의 것은 $\exp(1)$, 뒤의 것은 $\exp(2)$이고, [[exponential-function|지수함수]]의 (2)에 의해 둘은 다릅니다.
:::

## 확인 질문

:::check[(1)의 방정식에서 $g(t) = (1, 0)$이고 $x(0) = (0, 0)$인 해는 무엇인가?]
매개변수 변환의 (1)에 의해 해는 $\int_0^t \Psi(t, s)(1, 0)\,ds$이고, $\Psi(t, s)(1, 0)$은 첫째 열 $(\exp(t - s), 0)$입니다. $s$에서의 값이 $-\exp(t - s)$인 함수의 도함수가 $\exp(t - s)$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]에 의해 $\int_0^t \exp(t - s)\,ds = -1 + \exp(t)$이고, 해는 $(\exp(t) - 1, 0)$입니다. 실제로 $x_1' = \exp(t) = x_1 + \exp(t) \cdot 0 + 1$입니다.
:::

:::check[(2)의 방정식에서 $x(0) = (0, 1)$인 해는 무엇인가?]
$\Psi(t, 0)$의 둘째 열이므로 (2)의 (ii)에 $s = 0$을 넣어 $(t, 1 + t^2)$입니다. 실제로 $x_1' = 1 = -t \cdot t + 1 \cdot (1 + t^2)$이고 $x_2' = 2t = (1 - t^2)t + t(1 + t^2)$입니다.
:::
