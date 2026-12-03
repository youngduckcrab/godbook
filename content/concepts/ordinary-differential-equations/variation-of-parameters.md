---
title: 매개변수 변환법
title_en: Variation of Parameters
aliases: [상수변화법, 매개변수 변화법, n계 방정식의 매개변수 변환, variation of parameters, variation of constants]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A05"]
level: undergrad
summary: "연속인 계수와 오른쪽 g 를 가진 n계 선형 방정식에서, s 에서의 초깃값이 (0, …, 0, 1) 인 동차 해의 t 에서의 값 K(t, s) 로 쓴 y_p(t) = ∫_{t₀}^t K(t, s)g(s)ds 가 t₀ 에서 초깃값이 모두 0 인 해라는 것을 보인다. 해 공간의 기저 f₁, …, fₙ 으로는 y_p = u₁f₁ + ⋯ + uₙfₙ 이고 u′ 이 론스키 행렬의 연립방정식을 푼다. 2계에서는 u₁′ = −f₂g/Wr, u₂′ = f₁g/Wr 이다."
requires: [real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, higher-derivative, oriented-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, real-function-space, finite-sum-of-vectors, standard-basis, matrix, matrix-vector-product, invertible-matrix, continuity-of-maps-into-rn, curves-and-mean-value-inequality, integral-of-vector-valued-function, matrix-valued-functions, higher-order-equation-as-system, linear-system-existence-and-uniqueness, solution-space-of-linear-system, fundamental-matrix, variation-of-parameters-for-systems, exponential-function, first-order-linear-equation, linear-equation-of-order-n, solution-space-of-order-n-equation, wronskian, natural-logarithm, power-of-a-real-number]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.5절 Nonhomogeneous equations, 2.5.3소절 Variation of parameters (pp.107–109); 2.5.4소절 Exercises, 연습문제 2.5.7, 2.5.8, 2.5.10, 2.5.104 (p.110)"
    checked: original
    note: "출처(pp.107–109)는 y″ + y = tan x 를 예로, y_p = u₁y₁ + u₂y₂ 로 두고 조건 u₁′y₁ + u₂′y₂ = 0 을 덧붙여 u₁′y₁′ + u₂′y₂′ = f(x) 를 얻은 뒤 두 식을 u₁′, u₂′ 에 대해 풀고 적분한다. 출처는 같은 두 식이 y″ + p(x)y′ + q(x)y = f(x) 에서도 나온다고 말하고, 'There is a general formula for the solution we could just plug into, but instead of memorizing that, it is easier to simply solve it' 이라며 일반 공식을 적지 않는다. (2)의 행 식이 그 두 식을 n계로 늘인 것이고, (3)이 2계의 일반 공식이다. 출처는 방법이 고계 방정식과 계수가 변하는 방정식에도 된다고 말하지만 이 소절에서 그 경우의 계산은 하지 않는다. 연립 방정식의 매개변수 변환은 3.9.2소절(p.184)에 있다. 출처는 p.109 에서 y″ 의 계수가 1 이 아니면 방정식과 f 를 먼저 그 계수로 나누어야 한다고 적으며, 반례 '$t^2y'' - 2ty' + 2y = t^3$에 오른쪽 $t^3$을 그대로 넣으면'이 그 경우이다. 출처의 부정적분과 '적분 상수를 버린다'는 이 항목에서 t₀ 부터의 정적분이고, 그래서 y_p 는 t₀ 에서 초깃값이 모두 0 인 해이다. 연습문제 2.5.7, 2.5.10(p.110)은 같은 방정식의 특수해를 이 방법과 미정계수법으로 구해 비교하게 하며, 두 특수해의 차는 (1)의 (iii)과 같이 동차 방정식의 해이다. 연습문제 2.5.8 은 답을 정적분으로 남겨도 된다고 한다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, Theorem 3.13과 식 (3.105)–(3.108) (p.87); 3.4절 General linear first-order systems, Theorem 3.12 (p.84); 3.3절 Linear autonomous equations of order n, 식 (3.57)과 그 뒤 문장 (pp.75–76), Problems 3.21, 3.23 (p.80); 2.2절 Theorem 2.2 (p.38)"
    checked: original
    note: "출처 Theorem 3.13(p.87)은 Theorem 3.12 의 따름으로, 초깃값 (3.107)을 갖는 (3.106)의 해가 x(t) = x₀φ₁(t, t₀) + ⋯ + x_{n−1}φₙ(t, t₀) + ∫_{t₀}^t φₙ(t, s)g(s)ds 라고 적는다. 여기서 φⱼ(t, t₀) 는 t₀ 에서의 초깃값이 δⱼ 인 해이다. 이 항목의 K(t, s) 는 출처의 φₙ(t, s) 이고, (1)의 (iii)이 그 정리이다(앞의 합은 초깃값 사상의 역 Θ_{t₀}⁻¹(c) 로 썼다). 출처는 φⱼ(t, t₀) 가 (3.105)의 행렬 Π(t, t₀) 의 첫 행에 있다고 적으며, (1)의 (i)이 φₙ 에 대한 그 사실이다. 출처는 Theorem 3.13 다음에 따로 증명을 두지 않고 Theorem 3.12 에서 얻는다고만 한다. 출처는 방정식의 정의역 U 를 ℝ^{n+1} 의 열린 부분집합으로 두고(Theorem 2.2, p.38) 이 사이트는 ℝ × ℝⁿ 의 부분집합으로 둔다. 출처 3.3절 (3.57)(pp.75–76)은 상수계수 방정식의 해를 x_h(t) + ∫₀ᵗ u(t − s)g(s)ds 로 적고 u 를 0 에서 (n − 1)계 도함수만 1 이고 나머지 초깃값이 0 인 동차 해로 정하며 증명을 Problem 3.21(p.80)로 둔다. 그 u 는 이 항목의 K(t, s) 와 같은 초깃값 조건으로 정한 해이다. 확인 질문 '$y'' = g(t)$에서 $K(t, s)$는 무엇인가?'의 y_p(t) = ∫_{t₀}^t (t − s)g(s)ds 는 출처 Problem 3.23(p.80)의 나머지가 적분꼴인 테일러 공식에서 n = 1 인 나머지 항과 같은 꼴이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Teschl Thm 3.13 앞 문장 원문 대조, 오일러 방정식 중근의 론스키안 t^{2r−1} 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 합·곱, 상수함수는 [[real-valued-function]]의 것이며, 연속함수는 [[continuous-function]]의 것이다. $k$번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이다. $\mathbb{R}^n$과 표준기저 $e_1, \dots, e_n$은 [[real-function-space|실숫값 함수의 공간]]과 [[standard-basis]]의 것이고, 행렬과 그 성분, 행렬과 벡터의 곱, 가역행렬과 역행렬은 [[matrix|행렬]], [[matrix-vector-product]], [[invertible-matrix]]의 것이다. 곡선과 그 성분 함수, 미분, 연속미분가능, 곡선의 적분은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]과 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이다. 도함수를 늘어놓은 곡선 $\Phi_f$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것이고, $n$계 선형 방정식과 그 해, 딸린 동차 방정식, 동반행렬은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이며, 해 공간 $\mathcal{N}$과 초깃값 사상 $\Theta_s$는 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 것이다. 기본해 행렬과 $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이고, 론스키안 $\operatorname{Wr}$는 [[wronskian|론스키안]]의 것이다.

아래에서 $n$은 자연수이고 $I$는 구간이며, $a_0, \dots, a_{n-1}, g : I \to \mathbb{R}$는 연속함수이다. 계수가 $a_0, \dots, a_{n-1}$이고 오른쪽이 $g$인 $n$계 선형 방정식
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_0(t)y = g(t)
\end{aligned}
$$
을 생각한다. $\mathcal{N}$은 그 딸린 동차 방정식의 $I$ 위의 해 공간이고, $C$는 동반행렬이며, $\Psi(t, s)$는 $x' = C(t)x$의 것이다. $t_0 \in I$이다.

**동차 방정식의 핵.** $s \in I$이면 $\Theta_s^{-1}(e_n) \in \mathcal{N}$은 $I$ 위에서 초깃값 문제 "딸린 동차 방정식, $y(s) = \cdots = y^{(n-2)}(s) = 0$, $y^{(n-1)}(s) = 1$"의 해이다($n = 1$이면 조건은 $y(s) = 1$ 하나이다). $t$, $s \in I$일 때 이 해의 $t$에서의 값을 $K(t, s)$로 쓴다.

1. (핵으로 쓴 특수해)
   - (i) $t$, $s \in I$이면 $K(t, s)$는 $\Psi(t, s)$의 $(1, n)$ 성분이다. $n = 1$이면 $K(t, s) = \exp\bigl(-\int_s^t a_0\bigr)$이다.
   - (ii) $t \in I$이면 $s$에서의 값이 $K(t, s)g(s)$인 함수 $I \to \mathbb{R}$는 연속함수이다. $t$에서의 값이
     $$
     y_p(t) = \int_{t_0}^{t} K(t, s)g(s)\,ds
     $$
     인 함수 $y_p : I \to \mathbb{R}$는 $I$ 위에서 이 방정식의 해이고 $\Phi_{y_p}(t_0) = 0_{\mathbb{R}^n}$이다.
   - (iii) $c \in \mathbb{R}^n$이면 $I$ 위에서 초깃값 문제 "이 방정식, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$"의 해는 $\Theta_{t_0}^{-1}(c) + y_p$이다.
2. (기저로 쓰기) $f_1, \dots, f_n$이 $\mathcal{N}$의 기저이고, $X : I \to M_{n \times n}$이 $t$에서의 값이 $k$번째 열이 $\Phi_{f_k}(t)$인 행렬인 행렬값 함수라 하자. 그러면 모든 $t \in I$에서 $X(t)$는 가역이다. $t$에서의 값이
   $$
   \begin{aligned}
   &u(t) \\
   &= \int_{t_0}^{t} X(s)^{-1}\bigl(g(s)e_n\bigr)\,ds
   \end{aligned}
   $$
   인 곡선 $u : I \to \mathbb{R}^n$은 연속미분가능하고 $u(t_0) = 0_{\mathbb{R}^n}$이며, 모든 $t$에서 $u'(t) = X(t)^{-1}\bigl(g(t)e_n\bigr)$이다. 따라서 성분 함수 $u_1, \dots, u_n$은 미분가능하고, 모든 $t \in I$와 $j \in \{1, \dots, n\}$에서 $k$번째 항이 $f_k^{(j-1)}(t)u_k'(t)$인 실수의 열의 합 $f_1^{(j-1)}(t)u_1'(t) + \cdots + f_n^{(j-1)}(t)u_n'(t)$는 $j < n$이면 $0$이고 $j = n$이면 $g(t)$이다. 또 모든 $t \in I$에서
   $$
   \begin{aligned}
   &y_p(t) = u_1(t)f_1(t) + \cdots \\
   &\quad + u_n(t)f_n(t)
   \end{aligned}
   $$
   이다.
3. ($2$계) $n = 2$이고 $f_1$, $f_2$가 $\mathcal{N}$의 기저이며 $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$라 하자. 그러면 모든 $t \in I$에서 $\operatorname{Wr}(t) \ne 0$이고, 모든 $t$, $s \in I$에서
   $$
   \begin{aligned}
   K(t, s) &= \bigl(f_1(s)f_2(t) \\
   &\quad - f_1(t)f_2(s)\bigr) \\
   &\quad \operatorname{Wr}(s)^{-1}
   \end{aligned}
   $$
   이다. (2)의 $u_1$, $u_2$는 $t$에서의 값이
   $$
   \begin{aligned}
   u_1(t) &= -\int_{t_0}^{t} f_2(s)g(s) \\
   &\qquad \operatorname{Wr}(s)^{-1}\,ds, \\
   u_2(t) &= \int_{t_0}^{t} f_1(s)g(s) \\
   &\qquad \operatorname{Wr}(s)^{-1}\,ds
   \end{aligned}
   $$
   인 함수이고, $y_p = u_1f_1 + u_2f_2$이다.
:::

:::english
Intervals are those of the entry on intervals; real functions, their sums and products, and constant functions are those of the entry on real-valued functions; and continuous functions are those of the entry on continuous functions. "$k$ times differentiable" and $k$th derivatives are those of the entry on higher derivatives, and oriented integrals are those of the entry on oriented integrals. $\mathbb{R}^n$ and the standard basis $e_1, \dots, e_n$ are those of the entries on spaces of real-valued functions and the standard basis; matrices and their entries, matrix–vector products, invertible matrices and inverses are those of the corresponding entries. Curves and their component functions, derivatives, continuous differentiability and integrals of curves are those of the entries on derivatives of curves and integrals of vector-valued functions. The curve of derivatives $\Phi_f$ is that of the entry on writing a higher-order equation as a first-order system; linear equations of order $n$, their solutions, the associated homogeneous equation and the companion matrix are those of the entry on existence and uniqueness for linear equations of order $n$; and the solution space $\mathcal{N}$ and the initial value map $\Theta_s$ are those of the entry on the solution space of a linear equation of order $n$. Fundamental matrices and $\Psi(t, s)$ are those of the entry on fundamental matrices, and the Wronskian $\operatorname{Wr}$ is that of the entry on the Wronskian.

Below, $n$ is a natural number, $I$ is an interval, and $a_0, \dots, a_{n-1}, g : I \to \mathbb{R}$ are continuous functions. Consider the linear equation of order $n$ with coefficients $a_0, \dots, a_{n-1}$ and right-hand side $g$,
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_0(t)y = g(t).
\end{aligned}
$$
$\mathcal{N}$ is the solution space on $I$ of its associated homogeneous equation, $C$ is the companion matrix, and $\Psi(t, s)$ is that of $x' = C(t)x$. Let $t_0 \in I$.

**The kernel of the homogeneous equation.** If $s \in I$, then $\Theta_s^{-1}(e_n) \in \mathcal{N}$ is the solution on $I$ of the initial value problem "the associated homogeneous equation, $y(s) = \cdots = y^{(n-2)}(s) = 0$, $y^{(n-1)}(s) = 1$" (if $n = 1$, the only condition is $y(s) = 1$). For $t$, $s \in I$ we write $K(t, s)$ for the value of this solution at $t$.

1. (A particular solution written with the kernel)
   - (i) If $t$, $s \in I$, then $K(t, s)$ is the $(1, n)$ entry of $\Psi(t, s)$. If $n = 1$, then $K(t, s) = \exp\bigl(-\int_s^t a_0\bigr)$.
   - (ii) If $t \in I$, then the function $I \to \mathbb{R}$ whose value at $s$ is $K(t, s)g(s)$ is continuous. The function $y_p : I \to \mathbb{R}$ whose value at $t$ is
     $$
     y_p(t) = \int_{t_0}^{t} K(t, s)g(s)\,ds
     $$
     is a solution of the equation on $I$, and $\Phi_{y_p}(t_0) = 0_{\mathbb{R}^n}$.
   - (iii) If $c \in \mathbb{R}^n$, then the solution on $I$ of the initial value problem "the equation, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$" is $\Theta_{t_0}^{-1}(c) + y_p$.
2. (Using a basis) Let $f_1, \dots, f_n$ be a basis of $\mathcal{N}$, and let $X : I \to M_{n \times n}$ be the matrix-valued function whose value at $t$ is the matrix with $k$th column $\Phi_{f_k}(t)$. Then $X(t)$ is invertible for every $t \in I$. The curve $u : I \to \mathbb{R}^n$ whose value at $t$ is
   $$
   \begin{aligned}
   &u(t) \\
   &= \int_{t_0}^{t} X(s)^{-1}\bigl(g(s)e_n\bigr)\,ds
   \end{aligned}
   $$
   is continuously differentiable, $u(t_0) = 0_{\mathbb{R}^n}$, and $u'(t) = X(t)^{-1}\bigl(g(t)e_n\bigr)$ for every $t$. Hence the component functions $u_1, \dots, u_n$ are differentiable, and for every $t \in I$ and $j \in \{1, \dots, n\}$ the sum $f_1^{(j-1)}(t)u_1'(t) + \cdots + f_n^{(j-1)}(t)u_n'(t)$ of the sequence of real numbers whose $k$th term is $f_k^{(j-1)}(t)u_k'(t)$ is $0$ if $j < n$ and $g(t)$ if $j = n$. Moreover, for every $t \in I$
   $$
   \begin{aligned}
   &y_p(t) = u_1(t)f_1(t) + \cdots \\
   &\quad + u_n(t)f_n(t).
   \end{aligned}
   $$
3. (Order $2$) Let $n = 2$, let $f_1$, $f_2$ be a basis of $\mathcal{N}$, and let $\operatorname{Wr} = \operatorname{Wr}(f_1, f_2)$. Then $\operatorname{Wr}(t) \ne 0$ for every $t \in I$, and for all $t$, $s \in I$
   $$
   \begin{aligned}
   K(t, s) &= \bigl(f_1(s)f_2(t) \\
   &\quad - f_1(t)f_2(s)\bigr) \\
   &\quad \operatorname{Wr}(s)^{-1}.
   \end{aligned}
   $$
   The functions $u_1$, $u_2$ of (2) have values
   $$
   \begin{aligned}
   u_1(t) &= -\int_{t_0}^{t} f_2(s)g(s) \\
   &\qquad \operatorname{Wr}(s)^{-1}\,ds, \\
   u_2(t) &= \int_{t_0}^{t} f_1(s)g(s) \\
   &\qquad \operatorname{Wr}(s)^{-1}\,ds
   \end{aligned}
   $$
   at $t$, and $y_p = u_1f_1 + u_2f_2$.
:::

## 직관

비동차 방정식의 해는 해 하나에 동차 방정식의 해를 더한 것으로 모두 쓰이므로([[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (5)), 해 하나만 찾으면 됩니다. [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]은 선형 연립 방정식의 그런 해를 $\int_{t_0}^t \Psi(t, s)b(s)\,ds$로 줍니다. $n$계 방정식을 동반행렬의 연립 방정식으로 바꾸면 외력은 $g(s)e_n$, 곧 마지막 성분에만 있는 벡터이고, $\Psi(t, s)e_n$은 $s$에서 $(n - 1)$계 도함수가 $1$이고 그보다 낮은 계의 도함수가 모두 $0$인 상태에서 출발한 동차 해입니다. 그 첫 성분이 $K(t, s)$입니다. 그래서 $y_p(t)$는 각 시각 $s$에 $(n - 1)$계 도함수를 $g(s)$만큼 밀어 준 효과를 $s$에 대해 모두 더한 것으로 읽을 수 있습니다.

기저 $f_1, \dots, f_n$을 알면 같은 해를 "상수 $c_k$로 쓰던 일반해 $c_1f_1 + \cdots + c_nf_n$의 상수를 함수 $u_k$로 바꾼 것"으로 쓸 수 있습니다. 이것이 이름의 뜻입니다. $u'$은 열이 $\Phi_{f_k}$인 행렬 $X$로 쓴 연립방정식 $X(t)u'(t) = g(t)e_n$을 풀어 얻고, $2$계에서는 그 $2 \times 2$ 연립방정식을 직접 풀어 (3)의 식이 됩니다. $X(t)$의 행렬식이 론스키안이므로, 기저이면 이 연립방정식은 언제나 하나뿐인 해를 가집니다.

방정식의 $y^{(n)}$의 계수가 $1$이 아니면, 그 계수가 $0$이 되지 않는 구간에서 먼저 그 계수로 나누어야 합니다. 이 항목의 $g$는 나눈 뒤의 오른쪽입니다(아래 반례).

## 증명

:::idea
동반행렬의 연립 방정식 $x' = C(t)x + g(t)e_n$에 [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]을 쓰고 첫 성분을 읽는다. (1)의 (i)은 $\Psi(t, s)e_n$이 $s$에서 $e_n$인 해라는 것과 해 공간의 동형 $\Phi$로, (2)는 같은 항목의 (2)를 $X$에 쓴 것으로, (3)은 $2 \times 2$ 행렬 $X(s)$와 벡터의 곱을 직접 계산해 $X(s)^{-1}\bigl(g(s)e_2\bigr)$를 찾은 것으로 얻는다.
:::

:::hint
(3)에서 $X(s)^{-1}$을 따로 구하지 않아도 됩니다. 벡터 $z$에 대해 $X(s)z = g(s)e_2$를 확인하면 양변에 $X(s)^{-1}$을 곱해 $z = X(s)^{-1}\bigl(g(s)e_2\bigr)$입니다.
:::

:::proof
"선형 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 번호, "해 공간 (n)"은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 번호, "기본해 (n)"은 [[fundamental-matrix|기본해 행렬]]의 번호, "연립 변환 (n)"은 [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]의 번호, "론스키안 (n)"은 [[wronskian|론스키안]]의 번호, "곱 (n)"은 [[matrix-vector-product|행렬과 벡터의 곱]]의 번호, "적분 (n)"은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 번호이다.

**준비.** 선형 (1)에 의해 $C$는 연속이고 곡선 $ge_n$은 연속이며, 선형 (1)의 $H$에 대해 $F_H = F_{C, ge_n}$이다. 따라서 연립 변환을 $A = C$와 연속인 곡선 $ge_n$에 쓸 수 있다. 연립 변환 (3)에 의해 $t$에서의 값이
$$
\varphi_p(t) = \int_{t_0}^{t} \Psi(t, s)\bigl(g(s)e_n\bigr)\,ds
$$
인 곡선 $\varphi_p$는 $I$ 위에서 $x' = C(t)x + g(t)e_n$의 해이고 $\varphi_p(t_0) = 0_{\mathbb{R}^n}$이다. 연립 변환 (1)에 의해 $t \in I$이면 $s$에서의 값이 $\Psi(t, s)\bigl(g(s)e_n\bigr)$인 곡선은 연속이다.

**(1).** (i) $s \in I$이고 $h = \Theta_s^{-1}(e_n)$이라 하자. 해 공간 (3)에 의해 $h \in \mathcal{N}$이고 $\Phi_h(s) = \Theta_s(h) = e_n$이다. 해 공간 (2)에 의해 $\Phi_h$는 $I$ 위에서 $x' = C(t)x$의 해이다. 기본해 (5)의 (iv)에 의해 $I$ 위에서 초깃값 문제 $x' = C(t)x$, $x(s) = e_n$의 해는 $t$에서의 값이 $\Psi(t, s)e_n$인 곡선이므로, 모든 $t$에서 $\Phi_h(t) = \Psi(t, s)e_n$이다. 왼쪽의 첫째 값은 $h(t) = K(t, s)$이다. 곱 (1)에 의해 오른쪽의 첫째 값은 $k$번째 항이 $\psi_{1,k}(t, s)(e_n)_k$인 실수의 열의 합이고($\psi_{j,k}(t, s)$는 $\Psi(t, s)$의 $(j, k)$ 성분), $k \ne n$인 항은 $0$이므로 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 그 합은 $\psi_{1,n}(t, s)$이다.

$n = 1$이면 $\Phi_h(s) = h(s)e_1 = e_1$이므로 $h(s) = 1$이고, 선형 (5)에 의해 $h$는 $I$ 위에서 $y' = a(x)y$의 해이다. 여기서 $a = (-1)a_0$이다. [[first-order-linear-equation|1계 선형 방정식]]의 (4)의 (ii)에 의해 $h(t) = h(s)\exp\bigl(\int_s^t a\bigr)$이고, [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $\int_s^t a = -\int_s^t a_0$이다.

(ii) $t \in I$라 하자. 곱 (2)에 의해 $\Psi(t, s)\bigl(g(s)e_n\bigr) = g(s)\bigl(\Psi(t, s)e_n\bigr)$이므로, (i)에 의해 그 첫째 값은 $g(s)K(t, s) = K(t, s)g(s)$이다. 준비에서 본 곡선이 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 그 첫 성분 함수, 곧 $s$에서의 값이 $K(t, s)g(s)$인 함수는 연속함수이다. 적분 (1)에 의해 $\varphi_p(t)$의 첫째 값은 $\int_{t_0}^t K(t, s)g(s)\,ds = y_p(t)$이다. 곧 $y_p$는 $\varphi_p$의 첫 성분 함수이다. $\varphi_p$는 $I$ 위에서 $x' = F_H(t, x)$의 해이므로 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 (2)에 의해 $y_p$는 $I$ 위에서 $H$로 정한 $n$계 미분방정식, 곧 이 방정식의 해이고 $\Phi_{y_p} = \varphi_p$이다. 따라서 $\Phi_{y_p}(t_0) = 0_{\mathbb{R}^n}$이다.

(iii) $h = \Theta_{t_0}^{-1}(c)$라 하자. 해 공간 (3)에 의해 $h$는 $I$ 위에서 딸린 동차 방정식의 해이고 $\Phi_h(t_0) = c$이다. 선형 (4)를 $f_1 = h$, $g_1 = 0$, $f_2 = y_p$, $g_2 = g$, $c_1 = c_2 = 1$에 쓰면 $h + y_p$는 $I$ 위에서 오른쪽이 $0 + g = g$인 방정식, 곧 이 방정식의 해이다. [[wronskian|론스키안]]의 (1)에 의해 $\Phi_{h + y_p}(t_0) = \Phi_h(t_0) + \Phi_{y_p}(t_0) = c + 0_{\mathbb{R}^n} = c$이다. 선형 (3)의 (i)에 의해 그 초깃값 문제의 해는 하나뿐이므로 그것이 $h + y_p$이다.

**(2).** 론스키안 (3)의 (i)에 의해 $X$는 $x' = C(t)x$의 행렬해이고 $\det X = \operatorname{Wr}(f_1, \dots, f_n)$이다. $f_1, \dots, f_n$이 기저이므로 론스키안 (4)의 (a)에서 (d)로 가면 모든 $t$에서 $\det X(t) \ne 0$이고, 기본해 (2)에 의해 $X$는 기본해 행렬이며 모든 $t$에서 $X(t)$는 가역이다.

연립 변환 (2)를 이 $X$와 $ge_n$, $x_0 = 0_{\mathbb{R}^n}$에 쓰자. 곱 (2)에 의해 $X(t_0)^{-1}0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이므로 그 항목의 곡선 $c$는 이 $u$이다. 따라서 $u$는 연속미분가능하고 $u(t_0) = 0_{\mathbb{R}^n}$, $u'(t) = X(t)^{-1}\bigl(g(t)e_n\bigr)$이며, 모든 $t$에서 연립 변환 (1)의 해 $\varphi$에 대해 $\varphi(t) = X(t)u(t)$이다. $x_0 = 0_{\mathbb{R}^n}$이고 곱 (2)에 의해 $\Psi(t, t_0)0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이므로 $\varphi = \varphi_p$이다.

[[curves-and-mean-value-inequality|곡선의 미분]]의 정의에 의해 각 $u_k$는 미분가능하고 $u_k'(t)$는 $u'(t)$의 $k$번째 값이다. [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $T_{X(t)^{-1}}$은 $T_{X(t)}$의 역함수이므로 $X(t)u'(t) = g(t)e_n$이다. $X(t)$의 $(j, k)$ 성분은 $\Phi_{f_k}(t)$의 $j$번째 값 $f_k^{(j-1)}(t)$이므로, 곱 (1)에 의해 왼쪽의 $j$번째 값은 진술의 합이고, 오른쪽의 $j$번째 값은 $j < n$이면 $0$, $j = n$이면 $g(t)$이다.

(1)의 (ii)의 증명에서 $y_p(t)$는 $\varphi_p(t) = X(t)u(t)$의 첫째 값이다. 곱 (1)에 의해 그것은 $k$번째 항이 $f_k(t)u_k(t)$인 실수의 열의 합이고, 실수의 곱의 교환법칙으로 진술의 식이다.

**(3).** $n = 2$이므로 (2)의 증명에서 모든 $t$에서 $\operatorname{Wr}(t) = \det X(t) \ne 0$이다.

먼저 $K$의 식. $s \in I$를 정하고, $p = -f_2(s)\operatorname{Wr}(s)^{-1}$, $q = f_1(s)\operatorname{Wr}(s)^{-1}$로 두면 $h = pf_1 + qf_2$는 해 공간 (1)에 의해 $\mathcal{N}$의 원소이고, $t$에서의 값은 진술의 $K(t, s)$의 오른쪽이다. [[higher-derivative|고계 도함수]]의 (6)에 의해 $h' = pf_1' + qf_2'$이다. $h(s) = \bigl(-f_2(s)f_1(s) + f_1(s)f_2(s)\bigr)\operatorname{Wr}(s)^{-1} = 0$이고, 론스키안 (5)에 의해
$$
\begin{aligned}
h'(s) &= \bigl(f_1(s)f_2'(s) - f_1'(s)f_2(s)\bigr) \\
&\quad \operatorname{Wr}(s)^{-1} = 1
\end{aligned}
$$
이다. 따라서 $\Theta_s(h) = e_2$이고 $h = \Theta_s^{-1}(e_2)$이므로, 모든 $t$에서 $K(t, s) = h(t)$이다.

다음으로 $u$의 식. $s \in I$이고 $z \in \mathbb{R}^2$가 $z_1 = -f_2(s)g(s)\operatorname{Wr}(s)^{-1}$, $z_2 = f_1(s)g(s)\operatorname{Wr}(s)^{-1}$인 원소라 하자. $X(s)$의 성분은 $f_1(s)$, $f_2(s)$(첫 행)와 $f_1'(s)$, $f_2'(s)$(둘째 행)이므로 곱 (1)에 의해 $X(s)z$의 첫째 값은 $\bigl(-f_1(s)f_2(s) + f_2(s)f_1(s)\bigr)g(s)\operatorname{Wr}(s)^{-1} = 0$이고, 둘째 값은 론스키안 (5)에 의해 $\bigl(f_1(s)f_2'(s) - f_1'(s)f_2(s)\bigr)g(s)\operatorname{Wr}(s)^{-1} = g(s)$이다. 곧 $X(s)z = g(s)e_2$이고, 가역행렬과 역행렬의 (2)에 의해 $z = X(s)^{-1}\bigl(g(s)e_2\bigr)$이다. (2)에 의해 이 곡선은 $u$의 피적분 곡선이므로, 적분 (1)에 의해 $u_1(t)$, $u_2(t)$는 진술의 적분이다. 마지막 등식은 (2)이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' - 2t^{-1}y' + 2t^{-2}y = t$의 특수해]
$I = \mathbb{R}_{>0}$, $a_1(t) = -2t^{-1}$, $a_0(t) = 2t^{-2}$, $g(t) = t$, $t_0 = 1$이라 하자. $f_1(t) = t$, $f_2(t) = t^2$은 딸린 동차 방정식의 해이다. $f_1$은 $0 - 2t^{-1} + 2t^{-1} = 0$에서, $f_2$는 $2 - 2t^{-1} \cdot 2t + 2t^{-2}t^2 = 2 - 4 + 2 = 0$에서 확인된다. 또 $\operatorname{Wr}(t) = t \cdot 2t - 1 \cdot t^2 = t^2 \ne 0$이므로 [[wronskian|론스키안]]의 (4)에 의해 기저이다.

(3)에 의해
$$
\begin{aligned}
K(t, s) &= (st^2 - ts^2)s^{-2} \\
&= t^2s^{-1} - t
\end{aligned}
$$
이고, $K(t, s)g(s) = t^2 - ts$이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 적분의 선형성으로
$$
\begin{aligned}
y_p(t) &= \int_1^t (t^2 - ts)\,ds \\
&= t^2(t - 1) - t(t^2 - 1)/2 \\
&= t^3/2 - t^2 + t/2
\end{aligned}
$$
이다. 직접 넣어 보면 $y_p'' = 3t - 2$이고 $-2t^{-1}y_p' = -3t + 4 - t^{-1}$, $2t^{-2}y_p = t - 2 + t^{-1}$이므로 셋의 합은 $t$이다. 또 $y_p(1) = 0$, $y_p'(1) = 3/2 - 2 + 1/2 = 0$이다.

$u$로 계산해도 같다. $u_1(t) = -\int_1^t s^2 \cdot s \cdot s^{-2}\,ds = -(t^2 - 1)/2$이고 $u_2(t) = \int_1^t s \cdot s \cdot s^{-2}\,ds = t - 1$이므로 $u_1(t)t + u_2(t)t^2 = -(t^3 - t)/2 + t^3 - t^2$이 되어 위의 $y_p(t)$와 같다.
:::

:::counterexample[$t^2y'' - 2ty' + 2y = t^3$에 오른쪽 $t^3$을 그대로 넣으면]
$\mathbb{R}_{>0}$ 위에서 방정식 $t^2y'' - 2ty' + 2y = t^3$은 양변을 $t^2$으로 나눈 $y'' - 2t^{-1}y' + 2t^{-2}y = t$와 해가 같다. 그러므로 이 항목의 $g$는 $t$이고, 위 예시의 $y_p$가 해이다.

나누지 않은 오른쪽 $t^3$을 $g$ 자리에 넣어 (1)의 공식을 쓰면
$$
\begin{aligned}
y(t) &= \int_1^t (t^2s^{-1} - t)s^3\,ds \\
&= t^5/12 - t^2/3 + t/4
\end{aligned}
$$
이다. $L(y) = y'' - 2t^{-1}y' + 2t^{-2}y$로 쓰면 $t^2$과 $t$의 항은 동차 방정식의 해라서 $0$을 주고, $t^5/12$의 항은 $5t^3/3 - 5t^3/6 + t^3/6 = t^3$을 준다. 곧 $L(y) = t^3$이고, $t^2y'' - 2ty' + 2y$의 $t$에서의 값은 $t^2L(y)(t) = t^5$이다. $t = 2$에서 $t^5 = 32 \ne 8 = t^3$이므로 이 $y$는 $t^2y'' - 2ty' + 2y = t^3$의 해가 아니다.
:::

## 확인 질문

:::check[$y'' = g(t)$에서 $K(t, s)$는 무엇인가?]
딸린 동차 방정식 $y'' = 0$의 해 가운데 $s$에서 값이 $0$이고 도함수가 $1$인 것은 $t - s$입니다. 그래서 $K(t, s) = t - s$이고, $y_p(t) = \int_{t_0}^t (t - s)g(s)\,ds$는 $y_p(t_0) = y_p'(t_0) = 0$인 해입니다. (3)으로도 $f_1 = 1$, $f_2 = t$, $\operatorname{Wr} = 1$에서 $K(t, s) = 1 \cdot t - 1 \cdot s$입니다.
:::

:::check[$n = 1$이면 (1)의 $y_p$는 무엇인가?]
(1)의 (i)에 의해 $K(t, s) = \exp\bigl(-\int_s^t a_0\bigr)$이므로 $y_p(t) = \int_{t_0}^t \exp\bigl(-\int_s^t a_0\bigr)g(s)\,ds$입니다. (1)의 (ii)와 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (5)에 의해 이것은 $y' = -a_0(t)y + g(t)$의 해로서 $y_p(t_0) = 0$인 것이므로, [[first-order-linear-equation|1계 선형 방정식]]의 (3)의 유일성에 의해 그 항목이 $y_0 = 0$일 때 주는 해와 같습니다.
:::
