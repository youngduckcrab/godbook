---
title: n계 선형 방정식의 존재와 유일성
title_en: Existence and Uniqueness for Linear Equations of Order n
aliases: [n계 선형 방정식, 고계 선형 미분방정식, 동반행렬, 선형 방정식의 중첩, linear equation of order n, higher-order linear ODE, companion matrix, superposition for nonhomogeneous equations]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30", "34A12"]
level: undergrad
summary: "구간 위의 연속인 계수 a₀, …, a_{n−1} 과 오른쪽 g 로 정한 n계 선형 방정식 y⁽ⁿ⁾ + a_{n−1}(t)y⁽ⁿ⁻¹⁾ + ⋯ + a₀(t)y = g(t) 를 정의하고, 동반행렬 C(t) 로 쓴 선형 연립 방정식 x′ = C(t)x + g(t)eₙ 과 같은 방정식임을 보인다. 그 결과 초깃값 y(t₀), …, y⁽ⁿ⁻¹⁾(t₀) 를 주면 구간 전체에서 해가 정확히 하나 있고, 오른쪽이 다른 두 방정식의 해의 일차결합은 오른쪽의 같은 일차결합의 해이며, n = 1 이면 1계 선형 방정식과 같다."
requires: [real-number-arithmetic, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, derivative, higher-derivative, power-of-a-real-number, derivative-of-power, real-function-space, finite-sum-of-vectors, standard-basis, matrix, matrix-vector-product, continuity-of-maps-into-rn, curves-and-mean-value-inequality, matrix-valued-functions, system-of-first-order-equations, higher-order-equation-as-system, linear-system-existence-and-uniqueness, ode-integral-solutions, first-order-linear-equation]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.1절 Second-order linear ODEs, 식 (2.1), (2.2), Theorem 2.1.1, Theorem 2.1.2 (pp.79–80), 연습문제 2.1.4–2.1.6, 2.1.9 (pp.82–83); 2.3절 Higher-order linear ODEs, 식 (2.4), Theorem 2.3.1, Theorem 2.3.2 (p.90); 2.5.1소절 Theorem 2.5.1 (p.104); 3.1.3소절 Changing to first-order systems, Example 3.1.4 (pp.122–123); 7.2절 첫 부분 (p.335), 7.3절 Example 7.3.1 (p.342)"
    checked: original
    note: "출처 2.1절(p.79)은 A(x)y″ + B(x)y′ + C(x)y = F(x) 를 A(x) 로 나누어 (2.1) y″ + p(x)y′ + q(x)y = f(x) 로 쓰고 f = 0 이면 동차라 한다. Theorem 2.1.2(p.80)는 p, q, f 가 구간 I 위에서 연속이고 a ∈ I 이면 y(a) = b₀, y′(a) = b₁ 을 만족하는 해가 I 위에 정확히 하나 있다고 진술하고, 2.3절의 Theorem 2.3.2(p.90)는 같은 것을 (2.4)의 n계 방정식에서 초깃값 b₀, …, b_{n−1} 로 진술한다. 출처는 두 정리 다음에 증명을 두지 않는다. 이 항목은 (3)에서 같은 진술을 동반행렬로 바꾼 선형 연립 방정식의 정리로 증명한다. 출처의 첨자 b₀, …, b_{n−1} 은 이 항목의 c₁, …, c_n 이다. Theorem 2.1.1(p.79)과 Theorem 2.3.1(p.90)은 동차 방정식의 해의 일차결합이 해라는 것이고, 출처는 Theorem 2.1.1 만 2계에서 증명한다(p.80). 연습문제 2.1.4(p.82)는 Ly₁ = f, Ly₂ = g 이면 y₁ + y₂ 가 Ly = f + g 의 해임을 보이라고 하며, (4)는 이것을 상수배까지 넣어 진술한다. 2.5.1소절 Theorem 2.5.1(p.104)은 일반해가 동차 방정식의 일반해와 특수해의 합이라고 하고, (4)의 차의 판정이 그 근거이다. 반례 '맨 앞 계수가 0이 되는 방정식'의 방정식 t²y″ − 2ty′ + 2y = 0 은 출처 연습문제 2.1.5–2.1.6(pp.82–83)이 Euler's equations 라 부르는 ax²y″ + bxy′ + cy = 0 의 꼴이고, 출처 2.1절(p.79)이 A(x) 로 나눈다고 적은 그 나눗셈이 t = 0 에서 되지 않는 경우이다. 출처 7.2절(p.335)은 P(x)y″ + Q(x)y′ + R(x)y = 0 에서 P(x₀) = 0 인 점을 singular point 라 하고, 7.3절 Example 7.3.1(p.342)은 2xy′ − y = 0 에 x = 0 을 넣어 0 근처에서 정의된 해는 y(0) = 0 을 만족한다고 적는다. 반례에서 t = 0 을 넣어 2f(0) = 0 을 얻는 것과 같은 발상이다. 예시 '3계 방정식 $y''' + ty' - y = 0$의 동반행렬과 해 하나'의 해 t 는 출처 연습문제 2.1.9(p.83)가 계수가 변하는 방정식 (1 − x²)y″ − xy′ + y = 0 의 해로 보이게 하는 y = x 와 같은 종류(일차함수 해)이다. 같은 예시의 동반행렬은 출처 3.1.3소절 Example 3.1.4(p.123)가 3계 방정식 x‴ = 2x″ + 8x′ + x + t 를 u₁ = x, u₂ = x′, u₃ = x″ 로 1계 연립 방정식으로 바꾸는 것과 같은 발상이다. 확인 질문 '$y'' + ty = t - t^2$의 $\\mathbb{R}$ 위의 해를 하나 찾아라.'는 연습문제 2.1.4(p.82)의 중첩을 쓰는 물음이다."
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, 식 (3.102)–(3.104) (p.87); 3.3절 Linear autonomous equations of order n, 식 (3.51) (p.74), Problem 3.17 (p.79); 2.2절 Theorem 2.2 (p.38)"
    checked: original
    note: "출처는 (3.102)(p.87)의 계수 q₀, …, q_{n−1} 을 연속함수로 두고, 대응하는 연립 방정식의 행렬이 (3.104)의 A(t)(첫 n − 1 개 행은 대각선 바로 위가 1 이고 마지막 행이 −q₀(t), …, −q_{n−1}(t))라고 적는다. 이 항목의 동반행렬 C(t) 는 그 행렬이다. 출처는 해가 초깃값 (3.103)으로 하나로 정해진다는 것을 그 연립 방정식에 기대어 한 문장으로 말한다. 출처는 방정식의 정의역 U 를 ℝ^{n+1} 의 열린 부분집합으로 두고(Theorem 2.2, p.38) 이 사이트는 ℝ × ℝⁿ 의 부분집합으로 둔다. 상수계수일 때의 같은 행렬은 출처 3.3절 (3.51)(p.74)이다. 확인 질문의 방정식 y″ + 3y′ + 2y = 0 은 출처 Problem 3.17 (i)(p.79)의 ẍ + 3ẋ + 2x = sinh(t) 의 왼쪽과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(출처 주장 표본: diffyqs Thm 2.3.2 뒤 증명 없음, Teschl (3.109)–(3.110) 원문 대조, n = 1 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이다. 구간은 [[interval]]의 것이고, 실함수와 그 합·상수배·상수함수·제한은 [[real-valued-function]]의 것이며, 연속은 [[continuous-function]]의 것이다. $k$번 미분가능과 $k$계 도함수 $f^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이고, $n$계 미분방정식 $y^{(n)} = H(t, y, \dots, y^{(n-1)})$과 그 해, 초깃값 문제와 그 해, 도함수를 늘어놓은 곡선 $\Phi_f$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것이다. 행렬과 그 성분, $M_{n \times n}$은 [[matrix|행렬]]의 것이고, 행렬과 벡터의 곱은 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이며, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 행렬값 함수와 그 연속은 [[matrix-valued-functions|행렬값 함수]]의 것이고, 선형 연립 방정식 $x' = A(t)x + g(t)$, 동차와 딸린 동차 방정식, $F_{A,g}$는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이다.

**$n$계 선형 방정식.** $I$가 구간이고 $a_0, \dots, a_{n-1}$이 $0$부터 번호가 붙은 $n$개의 연속함수 $I \to \mathbb{R}$이며 $g : I \to \mathbb{R}$가 연속함수라 하자. $(t, x) \in I \times \mathbb{R}^n$에서의 값이
$$
\begin{aligned}
&H(t, x) = g(t) \\
&\quad - \bigl(a_0(t)x_1 + \cdots + a_{n-1}(t)x_n\bigr)
\end{aligned}
$$
인 함수 $H : I \times \mathbb{R}^n \to \mathbb{R}$를 생각한다. 괄호 안은 $k$번째 항이 $a_{k-1}(t)x_k$인 길이 $n$인 실수의 열의 [[finite-sum-of-vectors|합]]이다. 이 $H$와 $D = I \times \mathbb{R}^n$으로 정한 $n$계 미분방정식을
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_1(t)y' + a_0(t)y = g(t)
\end{aligned}
$$
로 쓰고 **$n$계 선형 방정식**(linear equation of order $n$)이라 한다. $a_0, \dots, a_{n-1}$을 그 **계수**, $g$를 **오른쪽**이라 한다. 그 해와 초깃값 문제는 $n$계 미분방정식의 것이다. $g$가 값이 $0$인 상수함수인 방정식을 **동차**(homogeneous)라 하고 동차가 아닌 방정식을 **비동차**(nonhomogeneous)라 하며, 주어진 방정식과 계수가 같은 동차 방정식을 그 방정식에 **딸린 동차 방정식**이라 한다.

**동반행렬.** $t \in I$마다, $j < n$인 $j$번째 행은 $(j, j + 1)$ 성분만 $1$이고 나머지 성분이 $0$이며, $n$번째 행의 $(n, k)$ 성분이 $-a_{k-1}(t)$인 $n \times n$ 행렬을 $C(t)$로 쓴다. 곧 빈 자리를 $0$으로 하여 $C(t)$는 다음 행렬이다.
$$
\begin{pmatrix}
0 & 1 & & \\
 & \ddots & \ddots & \\
 & & 0 & 1 \\
-a_0(t) & \cdots & \cdots & -a_{n-1}(t)
\end{pmatrix}
$$
마지막 행은 차례로 $-a_0(t)$, $-a_1(t)$, …, $-a_{n-1}(t)$이다. $n = 1$이면 $C(t)$는 성분 $-a_0(t)$ 하나인 $1 \times 1$ 행렬이다. $t$에서의 값이 $C(t)$인 행렬값 함수 $C : I \to M_{n \times n}$을 이 방정식의 **동반행렬**(companion matrix)이라 한다. 또 $t$에서의 값이 $g(t)e_n$인 곡선 $I \to \mathbb{R}^n$을 $ge_n$으로 쓴다.

다음이 성립한다. 아래에서 $I$, $a_0, \dots, a_{n-1}$, $g$, $H$, $C$는 위와 같고, $I'$은 구간이다.

1. (선형 연립 방정식과 같다) $C$는 연속인 행렬값 함수이고 $ge_n$은 연속인 곡선이며, $F_H = F_{C, ge_n}$이다. 곧 $n$계 선형 방정식을 연립으로 바꾼 방정식 $x' = F_H(t, x)$는 선형 연립 방정식 $x' = C(t)x + g(t)e_n$이다.
2. (해)
   - (i) 함수 $f : I' \to \mathbb{R}$가 $I'$ 위에서 $n$계 선형 방정식의 해인 것은 정확히 $I' \subseteq I$이고 $f$가 $n$번 미분가능하며 모든 $t \in I'$에서
     $$
     \begin{aligned}
     &f^{(n)}(t) + \bigl(a_0(t)f(t) + \cdots \\
     &\quad + a_{n-1}(t)f^{(n-1)}(t)\bigr) \\
     &\quad = g(t)
     \end{aligned}
     $$
     일 때이다. 괄호 안은 $k$번째 항이 $a_{k-1}(t)f^{(k-1)}(t)$인 실수의 열의 합이다.
   - (ii) $f : I' \to \mathbb{R}$가 $n - 1$번 미분가능하다고 하자. $f$가 $I'$ 위에서 $n$계 선형 방정식의 해인 것은 정확히 $\Phi_f$가 $I'$ 위에서 $x' = C(t)x + g(t)e_n$의 해일 때이다. $t_0$이 실수이고 $c \in \mathbb{R}^n$이면, $f$가 $I'$ 위에서 초깃값 문제 "$n$계 선형 방정식, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$"의 해인 것은 정확히 $\Phi_f$가 $I'$ 위에서 초깃값 문제 $x' = C(t)x + g(t)e_n$, $x(t_0) = c$의 해일 때이다.
3. (존재와 유일성)
   - (i) $t_0 \in I$이고 $c \in \mathbb{R}^n$이면, $I$ 위에서 초깃값 문제
     $$
     \begin{aligned}
     &y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
     &\quad + a_0(t)y = g(t), \\
     &y(t_0) = c_1,\ \dots, \\
     &y^{(n-1)}(t_0) = c_n
     \end{aligned}
     $$
     의 해 $f$가 정확히 하나 있다. $I'$이 구간이고 $t_0 \in I' \subseteq I$이면, $I'$ 위에서 이 초깃값 문제의 해는 $f|_{I'}$뿐이다.
   - (ii) $I' \subseteq I$이고 $h$가 $I'$ 위에서 $n$계 선형 방정식의 해이면, $h = f|_{I'}$인 $I$ 위의 해 $f$가 정확히 하나 있다. 또 $f$, $\tilde{f}$가 $I$ 위의 두 해이고 어느 한 시각 $s \in I$에서 $\Phi_f(s) = \Phi_{\tilde{f}}(s)$이면 $f = \tilde{f}$이다.
4. (중첩과 차) $g_1, g_2 : I \to \mathbb{R}$가 연속함수이고 $c_1$, $c_2$가 실수라 하자. $f_1$이 $I'$ 위에서 계수가 $a_0, \dots, a_{n-1}$이고 오른쪽이 $g_1$인 $n$계 선형 방정식의 해이고, $f_2$가 $I'$ 위에서 계수가 같고 오른쪽이 $g_2$인 방정식의 해이면, $c_1f_1 + c_2f_2$는 $I'$ 위에서 계수가 같고 오른쪽이 $c_1g_1 + c_2g_2$인 방정식의 해이다. 특히 $I' \subseteq I$이면 값이 $0$인 상수함수 $I' \to \mathbb{R}$는 $I'$ 위에서 딸린 동차 방정식의 해이고, $f_p$가 $I'$ 위에서 오른쪽이 $g$인 방정식의 해이면, 함수 $f : I' \to \mathbb{R}$가 $I'$ 위에서 그 방정식의 해인 것은 정확히 $f - f_p$가 $I'$ 위에서 딸린 동차 방정식의 해일 때이다.
5. ($n = 1$과 1계 선형 방정식) $n = 1$이라 하자. $I' \subseteq I$이고 $f : I' \to \mathbb{R}$이면, $f$가 $I'$ 위에서 $y' + a_0(t)y = g(t)$의 해인 것은 정확히 $f$가 $I'$ 위에서 [[first-order-linear-equation|1계 선형 방정식]] $y' = a(x)y + b(x)$의 [[ode-integral-solutions|해]]일 때이다. 여기서 $a = (-1)a_0$이고 $b = g$이다.
6. ($n$계 도함수의 연속) $f$가 $I'$ 위에서 $n$계 선형 방정식의 해이면 $f^{(n)}$은 연속함수이다.
:::

:::english
$n$ is a natural number. Intervals are those of the entry on intervals; real-valued functions and their sums, constant multiples, constant functions and restrictions are those of the entry on real-valued functions; continuity is that of the entry on continuous functions. "$k$ times differentiable" and the $k$th derivative $f^{(k)}$ are those of the entry on higher derivatives, and the $n$th-order differential equation $y^{(n)} = H(t, y, \dots, y^{(n-1)})$ and its solutions, initial value problems and their solutions, and the curve of derivatives $\Phi_f$ are those of the entry on writing a higher-order equation as a first-order system. Matrices, their entries and $M_{n \times n}$ are those of the entry on matrices; the product of a matrix and a vector is that of the entry on matrix–vector products; $e_1, \dots, e_n$ is the standard basis. Matrix-valued functions and their continuity are those of the entry on matrix-valued functions, and linear systems $x' = A(t)x + g(t)$, homogeneous and associated homogeneous equations, and $F_{A,g}$ are those of the entry on existence and uniqueness for linear systems.

**Linear equations of order $n$.** Let $I$ be an interval, let $a_0, \dots, a_{n-1}$ be $n$ continuous functions $I \to \mathbb{R}$ indexed from $0$, and let $g : I \to \mathbb{R}$ be a continuous function. Consider the function $H : I \times \mathbb{R}^n \to \mathbb{R}$ whose value at $(t, x) \in I \times \mathbb{R}^n$ is
$$
\begin{aligned}
&H(t, x) = g(t) \\
&\quad - \bigl(a_0(t)x_1 + \cdots + a_{n-1}(t)x_n\bigr).
\end{aligned}
$$
The parenthesized expression is the sum of the sequence of $n$ real numbers whose $k$th term is $a_{k-1}(t)x_k$. The $n$th-order differential equation given by this $H$ and $D = I \times \mathbb{R}^n$ is written
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_1(t)y' + a_0(t)y = g(t)
\end{aligned}
$$
and is called a **linear equation of order $n$**. The functions $a_0, \dots, a_{n-1}$ are its **coefficients** and $g$ is its **right-hand side**. Its solutions and initial value problems are those of $n$th-order differential equations. The equation is **homogeneous** if $g$ is the constant function with value $0$ and **nonhomogeneous** otherwise, and the homogeneous equation with the same coefficients as a given equation is the **associated homogeneous equation** of that equation.

**The companion matrix.** For each $t \in I$, let $C(t)$ be the $n \times n$ matrix whose $j$th row for $j < n$ has $1$ in the $(j, j + 1)$ entry and $0$ elsewhere, and whose $(n, k)$ entry is $-a_{k-1}(t)$. That is, with blank entries equal to $0$, $C(t)$ is the matrix
$$
\begin{pmatrix}
0 & 1 & & \\
 & \ddots & \ddots & \\
 & & 0 & 1 \\
-a_0(t) & \cdots & \cdots & -a_{n-1}(t)
\end{pmatrix}.
$$
Its last row is $-a_0(t)$, $-a_1(t)$, …, $-a_{n-1}(t)$ in order. If $n = 1$, then $C(t)$ is the $1 \times 1$ matrix with the single entry $-a_0(t)$. The matrix-valued function $C : I \to M_{n \times n}$ whose value at $t$ is $C(t)$ is called the **companion matrix** of the equation. Also, $ge_n$ denotes the curve $I \to \mathbb{R}^n$ whose value at $t$ is $g(t)e_n$.

The following hold. Below, $I$, $a_0, \dots, a_{n-1}$, $g$, $H$ and $C$ are as above, and $I'$ is an interval.

1. (The same as a linear system) $C$ is a continuous matrix-valued function, $ge_n$ is a continuous curve, and $F_H = F_{C, ge_n}$. That is, the system $x' = F_H(t, x)$ obtained from the linear equation of order $n$ is the linear system $x' = C(t)x + g(t)e_n$.
2. (Solutions)
   - (i) A function $f : I' \to \mathbb{R}$ is a solution of the linear equation of order $n$ on $I'$ exactly when $I' \subseteq I$, $f$ is $n$ times differentiable, and for every $t \in I'$
     $$
     \begin{aligned}
     &f^{(n)}(t) + \bigl(a_0(t)f(t) + \cdots \\
     &\quad + a_{n-1}(t)f^{(n-1)}(t)\bigr) \\
     &\quad = g(t).
     \end{aligned}
     $$
     The parenthesized expression is the sum of the sequence of real numbers whose $k$th term is $a_{k-1}(t)f^{(k-1)}(t)$.
   - (ii) Let $f : I' \to \mathbb{R}$ be $n - 1$ times differentiable. $f$ is a solution of the linear equation of order $n$ on $I'$ exactly when $\Phi_f$ is a solution of $x' = C(t)x + g(t)e_n$ on $I'$. If $t_0$ is a real number and $c \in \mathbb{R}^n$, then $f$ is a solution on $I'$ of the initial value problem "the linear equation of order $n$, $y(t_0) = c_1$, …, $y^{(n-1)}(t_0) = c_n$" exactly when $\Phi_f$ is a solution on $I'$ of the initial value problem $x' = C(t)x + g(t)e_n$, $x(t_0) = c$.
3. (Existence and uniqueness)
   - (i) If $t_0 \in I$ and $c \in \mathbb{R}^n$, then the initial value problem
     $$
     \begin{aligned}
     &y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
     &\quad + a_0(t)y = g(t), \\
     &y(t_0) = c_1,\ \dots, \\
     &y^{(n-1)}(t_0) = c_n
     \end{aligned}
     $$
     has exactly one solution $f$ on $I$. If $I'$ is an interval with $t_0 \in I' \subseteq I$, then the only solution of this initial value problem on $I'$ is $f|_{I'}$.
   - (ii) If $I' \subseteq I$ and $h$ is a solution of the linear equation of order $n$ on $I'$, then there is exactly one solution $f$ on $I$ with $h = f|_{I'}$. Moreover, if $f$ and $\tilde{f}$ are two solutions on $I$ and $\Phi_f(s) = \Phi_{\tilde{f}}(s)$ at some time $s \in I$, then $f = \tilde{f}$.
4. (Superposition and differences) Let $g_1, g_2 : I \to \mathbb{R}$ be continuous functions and $c_1$, $c_2$ real numbers. If $f_1$ is a solution on $I'$ of the linear equation of order $n$ with coefficients $a_0, \dots, a_{n-1}$ and right-hand side $g_1$, and $f_2$ is a solution on $I'$ of the equation with the same coefficients and right-hand side $g_2$, then $c_1f_1 + c_2f_2$ is a solution on $I'$ of the equation with the same coefficients and right-hand side $c_1g_1 + c_2g_2$. In particular, if $I' \subseteq I$, then the constant function $I' \to \mathbb{R}$ with value $0$ is a solution of the associated homogeneous equation on $I'$, and if $f_p$ is a solution on $I'$ of the equation with right-hand side $g$, then a function $f : I' \to \mathbb{R}$ is a solution of that equation on $I'$ exactly when $f - f_p$ is a solution of the associated homogeneous equation on $I'$.
5. ($n = 1$ and first-order linear equations) Let $n = 1$. If $I' \subseteq I$ and $f : I' \to \mathbb{R}$, then $f$ is a solution of $y' + a_0(t)y = g(t)$ on $I'$ exactly when $f$ is a solution on $I'$ of the first-order linear equation $y' = a(x)y + b(x)$, where $a = (-1)a_0$ and $b = g$.
6. (Continuity of the $n$th derivative) If $f$ is a solution of the linear equation of order $n$ on $I'$, then $f^{(n)}$ is a continuous function.
:::

## 직관

$n$계 선형 방정식은 "맨 위의 도함수 $y^{(n)}$을, 낮은 도함수들에 연속함수를 곱해 더한 것과 주어진 함수 $g$로 정해 준다"는 방정식입니다. [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]처럼 $y$, $y'$, …, $y^{(n-1)}$을 한 상태 $x$로 모으면, 앞의 $n - 1$개 성분은 "다음 성분이 내 도함수"이고 마지막 성분은 $-a_0(t)x_1 - \cdots - a_{n-1}(t)x_n + g(t)$입니다. 이것은 상태 $x$에 대한 일차식이므로 행렬 하나와 곡선 하나, 곧 $C(t)x + g(t)e_n$으로 쓸 수 있습니다. 동반행렬의 대각선 바로 위의 $1$들이 "다음 성분이 내 도함수"를, 마지막 행이 방정식 자신을 나타냅니다.

이렇게 바꾸고 나면 선형 연립 방정식에 대해 이미 아는 것이 그대로 옮겨 옵니다. 선형 연립 방정식은 계수가 연속인 구간 전체에서 해가 있고 초깃값으로 하나로 정해지므로, $n$계 선형 방정식도 $y(t_0)$, …, $y^{(n-1)}(t_0)$을 주면 구간 $I$ 전체에서 해가 정확히 하나 있습니다((3)). 초깃값은 $y(t_0)$부터 $y^{(n-1)}(t_0)$까지 $n$개의 수이고, $n \ge 2$이면 처음 값 $y(t_0)$ 하나로는 모자랍니다. (3)의 (ii)가 두 해의 같음을 판정할 때 쓰는 것도 $\Phi_f(s)$, 곧 $f(s)$부터 $f^{(n-1)}(s)$까지 $n$개의 값입니다.

이 정리는 방정식이 $y^{(n)}$의 계수가 $1$인 꼴이고 나머지 계수가 구간 $I$ 전체에서 연속이라는 데 기댑니다. 아래 반례처럼 $y''$ 앞에 $t^2$이 붙은 방정식은 $t = 0$에서 $t^2$으로 나눌 수 없어 $0$을 품는 구간 위에서는 나누어 이 꼴로 만들 수 없고, 그런 구간에서 존재와 유일성이 모두 깨질 수 있습니다.

## 증명

:::idea
(1)은 행렬과 벡터의 곱의 행 규칙으로 $C(t)x + g(t)e_n$의 성분을 계산해 $F_H$와 맞춘 것이다. 그러면 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 대응과 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)로 (3)이 나온다. (4)는 $\Phi$가 일차결합을 지키는 것과 행렬과 벡터의 곱의 선형성으로 연립 방정식에서 확인한다.
:::

:::hint
(1)에서 $j < n$이면 $C(t)$의 $j$번째 행에서 $0$이 아닌 성분은 $(j, j + 1)$ 하나뿐입니다. 합에서 하나를 뺀 모든 항이 $0$이면 합은 그 항입니다.
:::

:::hint
(3)의 (i)에서 $I'$ 위의 해 $h$와 $f|_{I'}$을 비교할 때는 $\Phi_h$와 $\Phi_{f|_{I'}} = \Phi_f|_{I'}$이 모두 $I'$ 위에서 연립 초깃값 문제의 해라는 데서 시작합니다. 같은 곡선이면 첫 성분도 같습니다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "바꾸기 (n)"은 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 번호, "선형 (n)"은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호, "곱 (n)"은 [[matrix-vector-product|행렬과 벡터의 곱]]의 번호, "합 (n)"은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호이다. $C(t)$의 $(j, k)$ 성분을 $c_{j,k}(t)$로 쓴다. 이 증명에서 "해"는 모두 정해진 구간 위의 해이다.

**(1).** $C$의 성분 함수 $c_{j,k}$는 $j < n$이면 값이 $1$ 또는 $0$인 상수함수이고, $j = n$이면 $(-1)a_{k-1}$이다. 상수함수는 [[continuous-function]]의 (4)에 의해 연속함수이고, $(-1)a_{k-1}$은 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속함수이다. 따라서 행렬값 함수의 연속의 정의에 의해 $C$는 연속이다. 곡선 $ge_n$의 $k$번째 성분 함수는 $k = n$이면 $g$이고 $k < n$이면 값이 $0$인 상수함수이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $ge_n$은 연속이다.

$(t, x) \in I \times \mathbb{R}^n$이라 하자. 곱 (1)에 의해 $C(t)x$의 $j$번째 값은 $k$번째 항이 $c_{j,k}(t)x_k$인 실수의 열의 합이다. $j < n$이면 $k \ne j + 1$인 항은 모두 $0$이므로 합 (H7)에 의해 이 합은 $c_{j,j+1}(t)x_{j+1} = x_{j+1}$이다. $j = n$이면 $k$번째 항은 $(-a_{k-1}(t))x_k = (-1)(a_{k-1}(t)x_k)$이므로, 합 (H4)에 의해 이 합은 $(-1)\bigl(a_0(t)x_1 + \cdots + a_{n-1}(t)x_n\bigr)$이다. $g(t)e_n$의 $j$번째 값은 $j < n$이면 $0$, $j = n$이면 $g(t)$이다. 따라서 $C(t)x + g(t)e_n$의 $j$번째 값은 $j < n$이면 $x_{j+1}$이고 $j = n$이면 $g(t) - \bigl(a_0(t)x_1 + \cdots + a_{n-1}(t)x_n\bigr) = H(t, x)$이다. 이것은 바꾸기 항목의 머리말에서 정한 $F_H(t, x)$의 값과 자리마다 같다($n = 1$이면 $j < n$인 자리가 없고 둘 다 $H(t, x)e_1$이다). 두 함수의 정의역이 모두 $I \times \mathbb{R}^n$이므로 $F_H = F_{C, ge_n}$이다. 같은 함수로 정한 연립 1계 미분방정식이므로 두 방정식은 같은 방정식이다.

**(2).** (i) $f$가 해라는 것은 바꾸기 항목의 정의의 (a), (b), (c)이다. (b)는 모든 $t \in I'$에서 $(t, \Phi_f(t)) \in I \times \mathbb{R}^n$, 곧 $t \in I$라는 것이므로 $I' \subseteq I$와 같다. (c)는 모든 $t$에서 $f^{(n)}(t) = g(t) - \bigl(a_0(t)f(t) + \cdots + a_{n-1}(t)f^{(n-1)}(t)\bigr)$라는 것이고, $\Phi_f(t)$의 $k$번째 값이 $f^{(k-1)}(t)$이므로 [[real-number-arithmetic|실수의 계산 법칙]]으로 양변에 괄호 안의 수를 더하면 (i)의 등식과 같다.

(ii) $f$가 해이면 바꾸기 (1)과 (1)에 의해 $\Phi_f$는 $x' = F_H(t, x)$, 곧 $x' = C(t)x + g(t)e_n$의 해이다. 거꾸로 $\Phi_f$가 그 해이면 바꾸기 (2)에 의해 $(\Phi_f)_1$이 해이고, $\Phi_f$의 첫 성분 함수는 $f^{(0)} = f$이므로(고계 (1)) $f$가 해이다. 초깃값 문제의 해는 해이면서 $t_0 \in I'$이고 $\Phi_f(t_0) = c$인 것이므로, 앞의 동치에 이 두 조건을 덧붙이면 둘째 문장이 된다.

**(3).** (i) (1)에 의해 선형 (2)의 (i)을 $C$와 $ge_n$에 쓸 수 있다. 그러면 $I$ 위에서 초깃값 문제 $x' = C(t)x + g(t)e_n$, $x(t_0) = c$의 해 $\varphi$가 정확히 하나 있다. (1)과 바꾸기 (2)에 의해 $f = \varphi_1$은 $I$ 위에서 $n$계 초깃값 문제의 해이고 $\Phi_f = \varphi$이다. $\tilde{f}$도 $I$ 위의 해이면 (2)의 (ii)에 의해 $\Phi_{\tilde{f}}$는 같은 연립 초깃값 문제의 해이므로 $\Phi_{\tilde{f}} = \varphi = \Phi_f$이고, 두 곡선의 첫 성분 함수를 보면 $\tilde{f} = f$이다. 그러므로 해는 정확히 하나이다.

$t_0 \in I' \subseteq I$라 하자. 고계 (5)에 의해 $f|_{I'}$은 $n$번 미분가능하고 $k \le n$에서 $(f|_{I'})^{(k)} = f^{(k)}|_{I'}$이므로, $\Phi_{f|_{I'}} = \Phi_f|_{I'}$이고 (2)의 (i)의 등식이 $I'$의 모든 $t$에서 성립한다. 따라서 $f|_{I'}$은 $I'$ 위의 해이고 $\Phi_{f|_{I'}}(t_0) = c$이다. $h$가 $I'$ 위에서 이 초깃값 문제의 해이면 (2)의 (ii)에 의해 $\Phi_h$는 $I'$ 위에서 연립 초깃값 문제의 해이고, 선형 (2)의 (i)에 의해 $\Phi_h = \varphi|_{I'} = \Phi_{f|_{I'}}$이다. 첫 성분 함수를 보면 $h = f|_{I'}$이다.

(ii) (2)의 (ii)에 의해 $\Phi_h$는 $I'$ 위에서 연립 방정식의 해이고, 선형 (2)의 (ii)에 의해 $\Phi_h = \psi|_{I'}$인 $I$ 위의 연립 방정식의 해 $\psi$가 있다. 바꾸기 (2)에 의해 $f = \psi_1$은 $I$ 위의 해이고 $\Phi_f = \psi$이다. 앞 문단처럼 $\Phi_{f|_{I'}} = \Phi_f|_{I'} = \psi|_{I'} = \Phi_h$이므로 첫 성분 함수를 보면 $f|_{I'} = h$이다. $\hat{f}$도 $h = \hat{f}|_{I'}$인 $I$ 위의 해이면 $\Phi_{\hat{f}}$와 $\psi$는 모두 $I$ 위의 연립 방정식의 해이고 $I'$로 제한하면 $\Phi_h$이다. 선형 (2)의 (ii)의 유일성에 의해 $\Phi_{\hat{f}} = \psi$이고, 첫 성분 함수를 보면 $\hat{f} = f$이다. 마지막 문장: (2)의 (ii)에 의해 $\Phi_f$와 $\Phi_{\tilde{f}}$는 $I$ 위의 연립 방정식의 해이고 $s$에서 값이 같으므로 선형 (2)의 (ii)에 의해 같다. 첫 성분 함수를 보면 $f = \tilde{f}$이다.

**(4).** $f = c_1f_1 + c_2f_2$로 두자. (2)의 (i)에 의해 $I' \subseteq I$이고 $f_1$, $f_2$는 $n$번 미분가능하다. 고계 (6)에 의해 $f$는 $n$번 미분가능하고 $k \le n$에서 $f^{(k)} = c_1f_1^{(k)} + c_2f_2^{(k)}$이다. $t \in I'$이라 하고, $k$번째 항이 $a_{k-1}(t)f_i^{(k-1)}(t)$인 실수의 열의 합을 $S_i$($i = 1, 2$), $k$번째 항이 $a_{k-1}(t)f^{(k-1)}(t)$인 실수의 열의 합을 $S$로 쓰자. 실수의 계산 법칙에 의해 $a_{k-1}(t)f^{(k-1)}(t) = c_1\bigl(a_{k-1}(t)f_1^{(k-1)}(t)\bigr) + c_2\bigl(a_{k-1}(t)f_2^{(k-1)}(t)\bigr)$이므로 합 (H3), (H4)에 의해 $S = c_1S_1 + c_2S_2$이다. 따라서 (2)의 (i)의 등식을 $f_1$, $f_2$에 쓰면
$$
\begin{aligned}
f^{(n)}(t) + S &= c_1\bigl(f_1^{(n)}(t) + S_1\bigr) \\
&\quad + c_2\bigl(f_2^{(n)}(t) + S_2\bigr) \\
&= c_1g_1(t) + c_2g_2(t)
\end{aligned}
$$
이다. $c_1g_1 + c_2g_2$는 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속함수이므로 오른쪽이 $c_1g_1 + c_2g_2$인 방정식이 정해지고, (2)의 (i)에 의해 $f$는 그 방정식의 해이다.

값이 $0$인 상수함수 $I' \to \mathbb{R}$를 $o$라 하자. 선형 (3)에 의해 값이 모두 $0_{\mathbb{R}^n}$인 곡선 $I' \to \mathbb{R}^n$은 $I'$ 위에서 $x' = C(t)x$의 해이고, 이것은 딸린 동차 방정식을 바꾼 연립 방정식이다((1)에서 $g = o$로 둔 것. $0e_n = 0_{\mathbb{R}^n}$). 바꾸기 (2)에 의해 그 첫 성분 함수 $o$는 딸린 동차 방정식의 해이다.

차의 판정: $f$가 오른쪽이 $g$인 방정식의 해이면, 앞의 결과를 $c_1 = 1$, $c_2 = -1$, $g_1 = g_2 = g$로 쓰면 $f - f_p$는 오른쪽이 $g - g = o$인 방정식, 곧 딸린 동차 방정식의 해이다. 거꾸로 $f - f_p$가 딸린 동차 방정식의 해이면, 앞의 결과를 $f - f_p$와 $f_p$, $c_1 = c_2 = 1$, 오른쪽 $o$와 $g$에 쓰면 $(f - f_p) + f_p = f$는 오른쪽이 $o + g = g$인 방정식의 해이다.

**(5).** $n = 1$이므로 (2)의 (i)에 의해, $f$가 $y' + a_0(t)y = g(t)$의 해인 것은 정확히 $f$가 미분가능한 함수이고(고계 (1)) 모든 $t \in I'$에서 $f'(t) + a_0(t)f(t) = g(t)$일 때이다(길이 $1$인 합은 그 항이다. 합 (H0)). 이 등식은 실수의 계산 법칙에 의해 $f'(t) = (-a_0(t))f(t) + g(t) = a(t)f(t) + b(t)$와 같다. $a$와 $b$는 연속함수이므로 [[first-order-linear-equation|1계 선형 방정식]]의 방정식이 정해지고, [[ode-integral-solutions|적분으로 푸는 방정식]]의 해의 정의($J = \mathbb{R}$이므로 $f(t) \in J$는 늘 성립한다)에 의해 이것은 정확히 $f$가 $I'$ 위에서 $y' = a(x)y + b(x)$의 해일 때이다.

**(6).** (2)의 (i)과 실수의 계산 법칙에 의해 모든 $t \in I'$에서 $f^{(n)}(t) = g(t) - \bigl(a_0(t)f(t) + \cdots + a_{n-1}(t)f^{(n-1)}(t)\bigr)$이다. 고계 (7)에 의해 $k \le n - 1$이면 $f^{(k)}$는 연속함수이고, $a_k$와 $g$를 $I'$로 제한한 것도 연속함수이다. [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)과 항의 개수에 대한 귀납(합의 정의)으로 $t$에서의 값이 괄호 안의 합인 함수는 연속함수이고, 같은 (3)에 의해 $f^{(n)}$은 연속함수이다. $\blacksquare$
:::

## 예시와 반례

:::example[3계 방정식 $y''' + ty' - y = 0$의 동반행렬과 해 하나]
$I = \mathbb{R}$, $n = 3$이고 계수가 $a_0(t) = -1$, $a_1(t) = t$, $a_2(t) = 0$, 오른쪽 $g$가 $0$인 동차 방정식입니다. 동반행렬은
$$
C(t) = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -t & 0 \end{pmatrix}
$$
입니다. 마지막 행이 $(-a_0(t), -a_1(t), -a_2(t))$입니다.

$f(t) = t$는 [[derivative]]의 (1)에 의해 $f'$이 값이 $1$인 상수함수이고 상수함수의 도함수는 값이 $0$인 상수함수이므로, [[higher-derivative|고계 도함수]]의 (2), (1)에 의해 세 번 미분가능하고 $f'' = f''' = 0$입니다. 또 $f'''(t) + tf'(t) - f(t) = 0 + t - t = 0$이므로 (2)의 (i)에 의해 $\mathbb{R}$ 위의 해입니다. (2)의 (ii)로 확인하면 $\Phi_f(t) = (t, 1, 0)$이고 $\Phi_f'(t) = (1, 0, 0)$이며, 곱의 행 규칙으로 $C(t)\Phi_f(t) = (1, 0, 1 \cdot t - t \cdot 1 + 0) = (1, 0, 0)$이 되어 두 쪽이 같습니다. $f$는 초깃값 $y(0) = 0$, $y'(0) = 1$, $y''(0) = 0$에 맞는 해이고, (3)에 의해 이 초깃값의 $\mathbb{R}$ 위의 해는 $f$뿐입니다.
:::

:::counterexample[맨 앞 계수가 0이 되는 방정식]
$\mathbb{R}$ 위에서 두 번 미분가능하고 모든 실수 $t$에서
$$
t^2 f''(t) - 2t f'(t) + 2f(t) = 0
$$
인 함수 $f$를 생각합니다. 이 방정식은 $f''$ 앞에 $t^2$이 붙어 있어, 이 항목의 $n$계 선형 방정식의 꼴이 아닙니다. $t^2$으로 나누려면 $t \ne 0$이어야 합니다.

[[derivative-of-power|거듭제곱 함수의 미분]]으로 계산하면 값이 $0$인 상수함수와 $f(t) = t^2$은 둘 다 이 등식을 만족합니다. 뒤의 것은 $f' = 2t$, $f'' = 2$이므로 $t^2 \cdot 2 - 2t \cdot 2t + 2t^2 = 0$입니다. 두 함수는 모두 $f(0) = 0$, $f'(0) = 0$이지만 서로 다르므로, $0$에서의 초깃값이 해를 하나로 정하지 못합니다. 또 $t = 0$을 넣으면 어느 해든 $2f(0) = 0$이므로, $f(0) = 1$인 해는 없습니다.

$\mathbb{R}_{>0} = \{t \in \mathbb{R} : 0 < t\}$ 위에서는 양변을 $t^2$으로 나누어 계수가 연속인 $y'' - 2t^{-1}y' + 2(t^2)^{-1}y = 0$을 얻고, 이것은 이 항목의 방정식이므로 (3)이 성립합니다. 이 방정식에서 (3)의 결론이 깨지는 것은 맨 앞 계수가 $0$이 되는 점 $t = 0$을 품는 구간에서입니다.
:::

## 확인 질문

:::check[$y'' + 3y' + 2y = 0$의 동반행렬은 무엇인가?]
$n = 2$이고 계수는 값이 $2$인 상수함수 $a_0$와 값이 $3$인 상수함수 $a_1$입니다. 첫째 행은 $(0, 1)$이고 마지막 행은 $(-a_0(t), -a_1(t)) = (-2, -3)$이므로
$$
C(t) = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}
$$
입니다. 모든 $t$에서 같은 행렬입니다. 연립 방정식은 $x_1' = x_2$, $x_2' = -2x_1 - 3x_2$입니다.
:::

:::check[$y'' + ty = t - t^2$의 $\mathbb{R}$ 위의 해를 하나 찾아라.]
$\mathbb{R}$ 위에서 계수가 $a_0(t) = t$, $a_1(t) = 0$인 방정식을 봅니다. 값이 $1$인 상수함수 $f_1$은 $f_1'' = 0$이므로 $f_1''(t) + tf_1(t) = t$, 곧 오른쪽이 $g_1(t) = t$인 방정식의 해입니다. $f_2(t) = t$는 $f_2'' = 0$이므로 오른쪽이 $g_2(t) = t^2$인 방정식의 해입니다. (4)를 $c_1 = 1$, $c_2 = -1$로 쓰면 $f_1 - f_2$, 곧 $t$에서의 값이 $1 - t$인 함수가 오른쪽이 $g_1 - g_2$, 곧 $t - t^2$인 방정식의 해입니다. 직접 넣어 보아도 $0 + t(1 - t) = t - t^2$입니다.
:::
