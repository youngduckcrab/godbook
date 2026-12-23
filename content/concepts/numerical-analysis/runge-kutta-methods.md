---
title: 룽게–쿠타 방법
title_en: Runge–Kutta Methods
aliases: [룽게-쿠타 방법, 양함수 룽게–쿠타 방법, 중점 방법, 호인 방법, 고전적 4단 룽게–쿠타 방법, explicit Runge-Kutta method, midpoint method, Heun's method, improved Euler method, classical Runge-Kutta method, RK4]
kind: theorem
field: numerical-analysis
msc: ["65L06", "65L70"]
level: undergrad
summary: "한 걸음 안에서 F 의 값을 여러 번 셈해 섞는 양함수 룽게–쿠타 방법을 계수로 정의하고, F 가 상태 변수에 립시츠이면 증분함수도 그렇다는 것을 상수와 함께 보인다. 선형 방정식 x′ = Bx 에서는 한 걸음이 계수만으로 정해지는 다항식 R 의 R(hB) 를 곱하는 것이다. 중점 방법과 호인 방법은 해가 세 번 연속미분가능하면 차수가 적어도 2 임을 명시적인 상수로 증명한다. 고전적 4단 방법의 차수가 적어도 4 라는 것은 F 가 시각만의 함수이거나 상수계수 선형인 경우에 증명한다."
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, recursion-theorem, power-of-a-real-number, square-root-exists, uniform-partition, antiderivative-and-integral-of-power, continuous-map, closed-interval-is-compact, extreme-value-theorem-for-compact-spaces, finite-sums-in-a-ring, polynomial-ring, factorial, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, matrix, matrix-vector-product, matrix-product, operator-norm, power-of-linear-map, polynomial-of-linear-map, curves-and-mean-value-inequality, integral-of-vector-valued-function, k-times-continuously-differentiable-curve, system-of-first-order-equations, lipschitz-in-the-state-variable, one-step-method, convergence-of-one-step-methods, euler-methods]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Runge--Kutta methods, notes/mainmatter/odes.typ:711-783; Absolute stability, notes/mainmatter/odes.typ:1219-1228"
    checked: original
    note: "s단 양함수 룽게–쿠타 방법의 꼴, 호인 방법, 가장 널리 알려진 4단 방법, 중점 방법(explicit midpoint method)의 정의가 있다. 출처는 호인 방법의 국소 절단오차가 'also scales as Δ²', 4단 방법의 것이 'scales as Δ⁴' 라고 적고 증명하지 않는다. 이 항목은 (4)와 (5)를 증명한다. F 가 시각만의 함수일 때 4단 방법이 심프슨 공식이 된다는 말은 출처의 766-767 행에 있고 (5)의 (i)이 그 경우이다. 1219-1228 행은 테일러 방법이 x′ = λx 에서 한 걸음마다 곱하는 다항식을 적는데, p = 2, 4 일 때 (3)의 다항식과 같다."
  - ref: dionne-numerical-analysis
    loc: "Runge-Kutta Methods, init_value_probl.tex:597-633, 701-796, 833-925; Convergence, Consistency and Stability, init_value_probl.tex:4365-4445; Absolute Stability and A-Stability, init_value_probl.tex:5883-5932, 6044-6094"
    checked: original
    note: "스칼라 방정식에서 계수가 α_j = ∑β_{j,m}, ∑γ_j = 1 을 만족하는 것으로 룽게–쿠타 방법을 정의한다. 이 항목은 이 두 조건을 정의에 넣지 않는다. 출처는 α₂ = 1 인 2단 방법을 'Modified Euler's method' 라 부르고, 'Heun's method' 라는 이름을 α₂ = 2/3 인 다른 방법에 붙인다. 이 항목의 이름은 Vaes 의 강의록의 것이다. 출처는 2변수 테일러 전개로 2단 방법의 계수를 맞추고, f 의 2계(4계)까지의 혼합 편도함수가 연속이면 국소 절단오차가 O(h²)(O(h⁴))이라고 적는다. 4단의 계산은 'long computation' 이라 하고 다른 문헌에 맡긴다. 룽게–쿠타의 증분함수가 립시츠라는 것은 h 가 작을 때 상수 2Ls 로 보인다(4365–4445). (1)은 양함수 방법에서 h 의 제한 없이 상수를 차례로 셈한다. (4)는 f 의 편도함수 대신 해가 세 번 연속미분가능하다는 것만 쓴다. 방정식 y′ = μy 에서 한 걸음이 함수 r(hμ) 를 곱하는 것이고 양함수 방법이면 r 이 다항식이라는 것은 5883-5932, 6044-6094 행에 있고 (3)과 관계가 있다."
  - ref: teschl-ode-dynamical-systems
    loc: "2.7절 Euler's method and the Peano theorem, Problem 2.23 (pp.57–58), Problem 2.24 (p.58)"
    checked: original
    note: "Problem 2.23 은 호인 방법을 'Heun's method (or improved Euler)' 라는 이름으로 적고 f 가 두 번 연속미분가능할 때 한 걸음의 오차가 O(h³) 임을 보이라고 한다. 그 오차는 국소 절단오차에 h 를 곱한 것이어서 (4)와 같은 크기이다. 예시 '방정식 u′ = u 에서 두 방법의 값'의 방정식과 첫 값은 Problem 2.24 의 것과 같고 걸음이 다르다."
  - ref: trench-differential-equations-bvp
    loc: "3.2 The Improved Euler Method and Related Methods, book/chapters/03/3.2.tex:306-446, Exercise 3.2.32 (3.2.tex:639-664행); 3.3 The Runge-Kutta Method, book/chapters/03/3.3.tex:1-13, Exercise 3.3.28 (3.3.tex:536-560행)"
    checked: original
    note: "호인 방법과 중점 방법을 품는 2단 방법의 족에서 한 걸음의 오차가 O(h³) 임을 테일러 정리로 보이고, 룽게–쿠타 방법의 국소 절단오차가 O(h⁵) 이라고 적는다. 출처의 국소 절단오차는 h 로 나누지 않은 양이다. 출처는 이 항목의 호인 방법을 improved Euler method 라 부르고, Heun's method 라는 이름을 둘째 단의 시각이 x_i + 2h/3 인 방법에 붙인다. Exercise 3.2.32 와 3.3.28 은 y′ = f(x) 에 두 방법을 써서 사다리꼴 공식과 심프슨 공식을 얻게 한다. 뒤의 것은 (5)의 (i)과, 앞의 것은 확인 질문 '$F$가 시각만의 함수 $v(t)$일 때 중점 방법과 호인 방법의 한 걸음은 무엇을 셈하는가?'의 호인 방법의 경우와 같은 셈이다."
  - ref: lebl-diffyqs
    loc: "1.7.1 Exercises, Exercise 1.7.7 과 그 앞의 글 (p.61–62), Exercise 1.7.104 와 그 앞의 글 (p.62)"
    checked: original
    note: "고전적 4단 방법의 식과, 이 항목의 호인 방법의 식(improved Euler's method)이 있다. 뒤의 방법은 걸음을 반으로 줄이면 오차가 1/4 배가 된다고 적는다. (4)와 관계가 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $I$는 [[interval|구간]], $F : I \times \mathbb{R}^n \to \mathbb{R}^n$은 [[continuous-map|연속]]이고 상태 변수에 대하여 $L$-립시츠인([[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]) 함수이며($0 \le L$), $\varphi : I \to \mathbb{R}^n$은 $I$ 위에서 $x' = F(t, x)$의 해이다. 증분함수, 집합 $I^{[h]}$, 격자점 $t_k$, 수치해, 국소 절단오차 $\tau$, $[a, b]$ 위의 한 단계 방법, $h_N$, $\operatorname{TE}_N$, $\operatorname{GE}_N$, 차수는 [[one-step-method|한 단계 방법과 국소 절단오차]]의 것이다. 곡선이 $r$번 연속미분가능하다는 말과 $\gamma^{(j)}$는 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고 빈 합은 $0$이다. $h$는 양수이다.

**양함수 룽게–쿠타 방법.** $s$가 자연수이고, $1 \le i \le s$마다 실수 $b_i$와 $0 \le c_i \le 1$인 실수 $c_i$가, $1 \le j < i \le s$마다 실수 $a_{i,j}$가 정해져 있으며 $c_1 = 0$이라 하자. $(t, x) \in I^{[h]} \times \mathbb{R}^n$에 대하여 $K_1, \dots, K_s \in \mathbb{R}^n$을 차례로
$$
\begin{aligned}
K_i &= F\Bigl( t + c_ih, \\
&\qquad\quad x + h\sum_{j=1}^{i-1} a_{i,j}K_j \Bigr)
\end{aligned}
$$
로 정하고
$$
\Phi(t, x) = \sum_{i=1}^{s} b_iK_i
$$
로 둔다. $K_1 = F(t, x)$이다. 증분함수 $\Phi$를 이 계수의 걸음 $h$의 **$s$단 양함수 룽게–쿠타 방법**($s$-stage explicit Runge–Kutta method)이라 한다. $s = 1$, $b_1 = 1$이면 [[euler-methods|오일러 방법]]이다. 다음 셋에 이름을 붙인다. 적지 않은 $a_{i,j}$는 $0$이다.

- **중점 방법**(midpoint method): $s = 2$, $c_2 = a_{2,1} = \tfrac{1}{2}$, $b_1 = 0$, $b_2 = 1$. 곧 $\Phi(t, x) = F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}F(t, x)\bigr)$이다.
- **호인 방법**(Heun's method): $s = 2$, $c_2 = a_{2,1} = 1$, $b_1 = b_2 = \tfrac{1}{2}$. 곧 $\Phi(t, x) = \tfrac{1}{2}\bigl(K_1 + F(t + h, x + hK_1)\bigr)$이다.
- **고전적 4단 룽게–쿠타 방법**(classical Runge–Kutta method): $s = 4$, $c_2 = c_3 = a_{2,1} = a_{3,2} = \tfrac{1}{2}$, $c_4 = a_{4,3} = 1$, $b_1 = b_4 = \tfrac{1}{6}$, $b_2 = b_3 = \tfrac{1}{3}$. 곧
  $$
  \begin{aligned}
  K_1 &= F(t, x), \\
  K_2 &= F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}K_1\bigr), \\
  K_3 &= F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}K_2\bigr), \\
  K_4 &= F(t + h, x + hK_3), \\
  \Phi(t, x) &= \tfrac{1}{6}(K_1 + 2K_2 \\
  &\qquad + 2K_3 + K_4)
  \end{aligned}
  $$
  이다.

다음이 성립한다.

1. (증분함수의 립시츠 상수) $i = 1, \dots, s$에서 차례로
   $$
   \ell_i = L\Bigl( 1 + h\sum_{j=1}^{i-1} |a_{i,j}|\,\ell_j \Bigr)
   $$
   로 정하고 $L_\Phi = \sum_{i=1}^{s} |b_i|\,\ell_i$로 두면, $\Phi$는 상태 변수에 대하여 $L_\Phi$-립시츠이다. $L$과 계수를 두고 $h$를 키우면 $L_\Phi$는 작아지지 않는다. 따라서 $I = [a, b]$이면 $h = b - a$로 셈한 $L_\Phi$로 모든 자연수 $N$에서 걸음 $h_N$의 증분함수가 $L_\Phi$-립시츠이다.
2. (세 방법의 상수) (1)의 $L_\Phi$는 중점 방법과 호인 방법에서 $L\bigl(1 + \tfrac{1}{2}hL\bigr)$이고, 고전적 4단 방법에서 $L\bigl(1 + \tfrac{1}{2}hL + \tfrac{1}{6}h^2L^2 + \tfrac{1}{24}h^3L^3\bigr)$이다.
3. (상수계수 선형 방정식과 다항식 $R$) [[polynomial-ring|다항식환]] $\mathbb{R}[X]$의 원소 $Q_1, \dots, Q_s$와 $R$을
   $$
   \begin{aligned}
   Q_i &= 1 + X\sum_{j=1}^{i-1} a_{i,j}Q_j, \\
   R &= 1 + X\sum_{i=1}^{s} b_iQ_i
   \end{aligned}
   $$
   로 정한다. $R$은 $h$와 방정식에 상관없이 계수만으로 정해지고, $\operatorname{coef}_0(R) = 1$이며 $k > s$이면 $\operatorname{coef}_k(R) = 0$이다. $B$가 $n \times n$ 실행렬이고 모든 $(t, x)$에서 $F(t, x) = Bx$이면, 모든 $(t, x) \in I^{[h]} \times \mathbb{R}^n$에서
   $$
   x + h\,\Phi(t, x) = R(hB)x
   $$
   이고 $(t_0, \xi)$에서 시작하는 수치해는 $X_k = R(hB)^k\xi$이다. 여기서 $R(hB)$는 [[polynomial-of-linear-map|행렬에 다항식 대입하기]]의 것이다. $n = 1$이고 $B$의 성분이 $\lambda$이면 $R(hB)x = R(h\lambda)x$이다. 이 $R$은 오일러 방법에서 $1 + X$, 중점 방법과 호인 방법에서 $1 + X + \tfrac{1}{2}X^2$, 고전적 4단 방법에서 $1 + X + \tfrac{1}{2}X^2 + \tfrac{1}{6}X^3 + \tfrac{1}{24}X^4$이다.
4. (중점 방법과 호인 방법의 차수) $\varphi$가 $3$번 연속미분가능하고, 실수 $M_2$, $M_3$이 모든 $t \in I$에서 $\lVert \varphi''(t) \rVert \le M_2$, $\lVert \varphi'''(t) \rVert \le M_3$을 만족한다고 하자. 모든 $t \in I^{[h]}$에서 중점 방법의 국소 절단오차는
   $$
   \lVert \tau(t) \rVert \le \Bigl( \frac{M_3}{24} + \frac{LM_2}{8} \Bigr)h^2
   $$
   을, 호인 방법의 국소 절단오차는
   $$
   \lVert \tau(t) \rVert \le \Bigl( \frac{M_3}{12} + \frac{LM_2}{4} \Bigr)h^2
   $$
   을 만족한다. $I = [a, b]$이고 $\varphi$가 $3$번 연속미분가능하면 그런 $M_2$, $M_3$이 있고, 두 방법의 $\varphi$에서의 차수는 적어도 $2$이다. 이때 $\xi_N = \varphi(a)$에서 시작하는 두 방법마다 $N$과 상관없는 실수 $C$가 있어 모든 자연수 $N$에서 $\operatorname{GE}_N \le Ch_N^2$이다.
5. (고전적 4단 방법의 두 경우)
   - (i) (시각만의 함수) $v : I \to \mathbb{R}^n$이 $4$번 연속미분가능하고 모든 $(t, x)$에서 $F(t, x) = v(t)$이며, 실수 $M$이 모든 $t \in I$에서 $\lVert v^{(4)}(t) \rVert \le M$을 만족한다고 하자. 그러면 모든 $t \in I^{[h]}$에서
     $$
     \begin{aligned}
     \Phi(t, x) &= \tfrac{1}{6}\bigl( v(t) \\
     &\quad + 4v(t + \tfrac{h}{2}) \\
     &\quad + v(t + h) \bigr)
     \end{aligned}
     $$
     이고 $\lVert \tau(t) \rVert \le \dfrac{M}{2880}h^4$이다.
   - (ii) (상수계수 선형) $B$가 $n \times n$ 실행렬이고 모든 $(t, x)$에서 $F(t, x) = Bx$라 하자. $\beta = \lVert T_B \rVert_{\mathrm{op}}$로 두고, 실수 $M_0$이 모든 $t \in I$에서 $\lVert \varphi(t) \rVert \le M_0$을 만족하면 모든 $t \in I^{[h]}$에서 $\lVert \tau(t) \rVert \le \dfrac{\beta^5M_0}{120}h^4$이다.
   - (iii) $I = [a, b]$이고 $F$가 (i)이나 (ii)의 꼴이면 고전적 4단 방법의 $\varphi$에서의 차수는 적어도 $4$이다. 이때 $\xi_N = \varphi(a)$이면 $N$과 상관없는 실수 $C$가 있어 모든 자연수 $N$에서 $\operatorname{GE}_N \le Ch_N^4$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the norm $\lVert \cdot \rVert$. $I$ is an interval, $F : I \times \mathbb{R}^n \to \mathbb{R}^n$ is a continuous function that is $L$-Lipschitz in the state variable ($0 \le L$), and $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = F(t, x)$ on $I$. Increment functions, the set $I^{[h]}$, grid points $t_k$, numerical solutions, the local truncation error $\tau$, one-step methods on $[a, b]$, $h_N$, $\operatorname{TE}_N$, $\operatorname{GE}_N$ and order are those of the entry on one-step methods. A curve being $r$ times continuously differentiable, and $\gamma^{(j)}$, are those of the entry on k times continuously differentiable curves. The sum $\sum$ is that of the entry on finite sums in a ring, and an empty sum is $0$. $h$ is a positive number.

**Explicit Runge–Kutta methods.** Let $s$ be a natural number, let real numbers $b_i$ and real numbers $c_i$ with $0 \le c_i \le 1$ be given for $1 \le i \le s$, and real numbers $a_{i,j}$ for $1 \le j < i \le s$, with $c_1 = 0$. For $(t, x) \in I^{[h]} \times \mathbb{R}^n$ define $K_1, \dots, K_s \in \mathbb{R}^n$ one after another by
$$
\begin{aligned}
K_i &= F\Bigl( t + c_ih, \\
&\qquad\quad x + h\sum_{j=1}^{i-1} a_{i,j}K_j \Bigr)
\end{aligned}
$$
and put
$$
\Phi(t, x) = \sum_{i=1}^{s} b_iK_i.
$$
We have $K_1 = F(t, x)$. The increment function $\Phi$ is called the **$s$-stage explicit Runge–Kutta method** with these coefficients and step size $h$. For $s = 1$, $b_1 = 1$ it is Euler's method. The following three are given names. Every $a_{i,j}$ not listed is $0$.

- The **midpoint method**: $s = 2$, $c_2 = a_{2,1} = \tfrac{1}{2}$, $b_1 = 0$, $b_2 = 1$. That is, $\Phi(t, x) = F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}F(t, x)\bigr)$.
- **Heun's method**: $s = 2$, $c_2 = a_{2,1} = 1$, $b_1 = b_2 = \tfrac{1}{2}$. That is, $\Phi(t, x) = \tfrac{1}{2}\bigl(K_1 + F(t + h, x + hK_1)\bigr)$.
- The **classical Runge–Kutta method** with four stages: $s = 4$, $c_2 = c_3 = a_{2,1} = a_{3,2} = \tfrac{1}{2}$, $c_4 = a_{4,3} = 1$, $b_1 = b_4 = \tfrac{1}{6}$, $b_2 = b_3 = \tfrac{1}{3}$. That is,
  $$
  \begin{aligned}
  K_1 &= F(t, x), \\
  K_2 &= F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}K_1\bigr), \\
  K_3 &= F\bigl(t + \tfrac{h}{2}, x + \tfrac{h}{2}K_2\bigr), \\
  K_4 &= F(t + h, x + hK_3), \\
  \Phi(t, x) &= \tfrac{1}{6}(K_1 + 2K_2 \\
  &\qquad + 2K_3 + K_4).
  \end{aligned}
  $$

The following hold.

1. (A Lipschitz constant of the increment function) Define, one after another for $i = 1, \dots, s$,
   $$
   \ell_i = L\Bigl( 1 + h\sum_{j=1}^{i-1} |a_{i,j}|\,\ell_j \Bigr)
   $$
   and put $L_\Phi = \sum_{i=1}^{s} |b_i|\,\ell_i$. Then $\Phi$ is $L_\Phi$-Lipschitz in the state variable. If $L$ and the coefficients are kept and $h$ is increased, $L_\Phi$ does not decrease. Hence if $I = [a, b]$, then with the $L_\Phi$ computed for $h = b - a$, the increment function with step size $h_N$ is $L_\Phi$-Lipschitz for every natural number $N$.
2. (The constants of the three methods) The $L_\Phi$ of (1) is $L\bigl(1 + \tfrac{1}{2}hL\bigr)$ for the midpoint method and for Heun's method, and $L\bigl(1 + \tfrac{1}{2}hL + \tfrac{1}{6}h^2L^2 + \tfrac{1}{24}h^3L^3\bigr)$ for the classical method with four stages.
3. (Linear equations with constant coefficients and the polynomial $R$) Define elements $Q_1, \dots, Q_s$ and $R$ of the polynomial ring $\mathbb{R}[X]$ by
   $$
   \begin{aligned}
   Q_i &= 1 + X\sum_{j=1}^{i-1} a_{i,j}Q_j, \\
   R &= 1 + X\sum_{i=1}^{s} b_iQ_i.
   \end{aligned}
   $$
   $R$ is determined by the coefficients alone, independently of $h$ and of the equation, $\operatorname{coef}_0(R) = 1$, and $\operatorname{coef}_k(R) = 0$ for $k > s$. If $B$ is a real $n \times n$ matrix and $F(t, x) = Bx$ for all $(t, x)$, then for all $(t, x) \in I^{[h]} \times \mathbb{R}^n$
   $$
   x + h\,\Phi(t, x) = R(hB)x,
   $$
   and the numerical solution starting at $(t_0, \xi)$ is $X_k = R(hB)^k\xi$. Here $R(hB)$ is that of the entry on substituting matrices into polynomials. If $n = 1$ and the entry of $B$ is $\lambda$, then $R(hB)x = R(h\lambda)x$. This $R$ is $1 + X$ for Euler's method, $1 + X + \tfrac{1}{2}X^2$ for the midpoint method and for Heun's method, and $1 + X + \tfrac{1}{2}X^2 + \tfrac{1}{6}X^3 + \tfrac{1}{24}X^4$ for the classical method with four stages.
4. (The order of the midpoint method and of Heun's method) Let $\varphi$ be $3$ times continuously differentiable and let real numbers $M_2$, $M_3$ satisfy $\lVert \varphi''(t) \rVert \le M_2$ and $\lVert \varphi'''(t) \rVert \le M_3$ for all $t \in I$. For all $t \in I^{[h]}$ the local truncation error of the midpoint method satisfies
   $$
   \lVert \tau(t) \rVert \le \Bigl( \frac{M_3}{24} + \frac{LM_2}{8} \Bigr)h^2,
   $$
   and that of Heun's method satisfies
   $$
   \lVert \tau(t) \rVert \le \Bigl( \frac{M_3}{12} + \frac{LM_2}{4} \Bigr)h^2.
   $$
   If $I = [a, b]$ and $\varphi$ is $3$ times continuously differentiable, there are such $M_2$, $M_3$, and both methods have order at least $2$ at $\varphi$. In that case, for each of the two methods started at $\xi_N = \varphi(a)$ there is a real number $C$, not depending on $N$, with $\operatorname{GE}_N \le Ch_N^2$ for all natural numbers $N$.
5. (Two cases of the classical method with four stages)
   - (i) (A function of time only) Let $v : I \to \mathbb{R}^n$ be $4$ times continuously differentiable, let $F(t, x) = v(t)$ for all $(t, x)$, and let a real number $M$ satisfy $\lVert v^{(4)}(t) \rVert \le M$ for all $t \in I$. Then for all $t \in I^{[h]}$
     $$
     \begin{aligned}
     \Phi(t, x) &= \tfrac{1}{6}\bigl( v(t) \\
     &\quad + 4v(t + \tfrac{h}{2}) \\
     &\quad + v(t + h) \bigr)
     \end{aligned}
     $$
     and $\lVert \tau(t) \rVert \le \dfrac{M}{2880}h^4$.
   - (ii) (Linear with constant coefficients) Let $B$ be a real $n \times n$ matrix and $F(t, x) = Bx$ for all $(t, x)$. Put $\beta = \lVert T_B \rVert_{\mathrm{op}}$. If a real number $M_0$ satisfies $\lVert \varphi(t) \rVert \le M_0$ for all $t \in I$, then $\lVert \tau(t) \rVert \le \dfrac{\beta^5M_0}{120}h^4$ for all $t \in I^{[h]}$.
   - (iii) If $I = [a, b]$ and $F$ has the form of (i) or of (ii), then the classical method with four stages has order at least $4$ at $\varphi$. In that case, if $\xi_N = \varphi(a)$, there is a real number $C$, not depending on $N$, with $\operatorname{GE}_N \le Ch_N^4$ for all natural numbers $N$.
:::

## 직관

해가 $h$ 동안 가는 평균 속도를 맞히는 것이 증분함수의 일입니다. 오일러 방법은 출발점의 속도로 답합니다. 중점 방법은 먼저 오일러 방법으로 반 걸음을 가 보고, 거기서 잰 속도로 답합니다. 호인 방법은 한 걸음을 가 본 뒤 출발점과 도착점의 속도를 평균 냅니다. 가 본 곳이 해 위에 있지는 않지만 어긋남의 크기가 $h^2$의 상수배이고, $F$가 립시츠이므로 그곳에서 잰 속도의 어긋남도 $h^2$의 상수배입니다. (4)의 상수에서 $L$이 붙은 항이 이 어긋남이고, 나머지 항은 $F$가 시각만의 함수일 때에도 남는, 중점 하나나 두 끝의 평균으로 평균 속도를 어림하는 데서 생기는 오차입니다.

(4)의 가정은 해 $\varphi$에 대한 것입니다. $F$에서 확인하려면 [[one-step-method|한 단계 방법과 국소 절단오차]]의 (5)의 (ii)를 $r = 2$로 씁니다. $F$가 해의 그래프를 품는 열린집합 위의 $2$번 연속미분가능한 사상에서 오면 해는 $3$번 연속미분가능합니다.

이름을 붙인 세 방법의 $R$은 지수함수의 멱급수 $1 + x + \tfrac{1}{2}x^2 + \cdots$의 처음 세 항이나 다섯 항의 합과 같은 꼴입니다. 방정식 $u' = \lambda u$의 해는 $h$ 동안 $\exp(h\lambda)$배가 되고 수치해는 $R(h\lambda)$배가 되므로, 세 방법은 이 수를 다항식으로 어림합니다.

(5)는 고전적 4단 방법을 두 가지 꼴의 $F$에서만 다룹니다. 다른 $F$에서는, 네 번까지 미분한 편도함수가 모두 연속이면 국소 절단오차가 $h^4$의 크기라고 아래 출처의 한 책이 증명 없이 적습니다. 그 계산은 이 항목에 싣지 않았습니다.

## 증명

:::idea
립시츠 상수는 $K_1, K_2, \dots$의 차를 차례로 누르면 나온다. 선형 방정식에서는 $K_i = B\,Q_i(hB)x$를 귀납으로 보인다. 차수는 절단오차를 "$F$를 해 위의 점에서 재었을 때 남는 오차"와 "해가 아닌 점에서 재어서 생긴 오차"로 나눈다. 앞의 것은 $s = 0$에서 여러 번 미분해도 영벡터인 곡선의 어림이고, 뒤의 것은 립시츠 조건으로 누른다.
:::

:::hint
중점 방법에서는 $m = t + \tfrac{h}{2}$로 두고 $\gamma(s) = \varphi(m + s) - \varphi(m - s) - 2s\varphi'(m)$을 두 번 미분해 보세요.
:::

:::hint
심프슨 공식의 오차에서는 $h$를 $2s$로 바꾸어 $s$의 함수로 보고 세 번 미분하면 $v$의 낮은 도함수가 모두 지워집니다.
:::

:::proof
"오일러 (n)"은 [[euler-methods|오일러 방법과 후진 오일러 방법]]의 번호이고, "곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호이다. $t \in I^{[h]}$이면 $[t, t + h] \subseteq I$이므로 $t + c_ih \in I$이고 $K_i$는 모두 정해진다. $K_1, \dots, K_s$는 [[recursion-theorem|재귀 정리]]로 정한다. $i$번째 단계에서, 앞의 $i - 1$개를 채우고 나머지를 영벡터로 둔 길이 $s$인 열의 $i$번째 항을 채우면 된다.

**(1).** $t$를 정하고 $x$, $x'$에서 만든 것을 $K_i$, $K_i'$이라 하자. $\lVert K_i - K_i' \rVert \le \ell_i\lVert x - x' \rVert$를 $i$에 대한 강한 [[mathematical-induction|귀납]]으로 보인다. $j < i$에서 성립하면 $F$의 립시츠 조건과 [[triangle-inequality-for-norm|삼각부등식]]에 의해
$$
\begin{aligned}
&\lVert K_i - K_i' \rVert \\
&\quad \le L\Bigl( \lVert x - x' \rVert \\
&\qquad + h\sum_{j=1}^{i-1} |a_{i,j}|\,\lVert K_j - K_j' \rVert \Bigr) \\
&\quad \le \ell_i\lVert x - x' \rVert
\end{aligned}
$$
이다. 따라서 $\lVert \Phi(t, x) - \Phi(t, x') \rVert \le \sum_{i=1}^{s} |b_i|\ell_i\lVert x - x' \rVert$이다. $\ell_i$는 $0$ 이상인 수를 더하고 곱해 얻으므로 $h$가 커질 때 작아지지 않는다는 것도 같은 귀납으로 나오고, $L_\Phi$도 그렇다. $h_N \le b - a$이므로 끝 문장이 나온다([[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (1)).

**(2).** 중점 방법은 $\ell_1 = L$, $L_\Phi = \ell_2 = L(1 + \tfrac{1}{2}hL)$이다. 호인 방법은 $\ell_2 = L(1 + hL)$이고 $L_\Phi = \tfrac{1}{2}(\ell_1 + \ell_2)$이다. 고전적 4단 방법은 $w = hL$로 쓰면
$$
\begin{aligned}
\ell_1 &= L, \\
\ell_2 &= L\bigl(1 + \tfrac{1}{2}w\bigr), \\
\ell_3 &= L\bigl(1 + \tfrac{1}{2}w + \tfrac{1}{4}w^2\bigr), \\
\ell_4 &= L\bigl(1 + w + \tfrac{1}{2}w^2 + \tfrac{1}{4}w^3\bigr)
\end{aligned}
$$
이고 $\tfrac{1}{6}(\ell_1 + 2\ell_2 + 2\ell_3 + \ell_4) = L\bigl(1 + \tfrac{1}{2}w + \tfrac{1}{6}w^2 + \tfrac{1}{24}w^3\bigr)$이다.

**(3).** $k \ge i$이면 $\operatorname{coef}_k(Q_i) = 0$이라는 것이 $i$에 대한 강한 귀납으로 나온다. $X$를 곱하면 계수의 번호가 하나씩 밀리므로 $\operatorname{coef}_0(R) = 1$이고 $k > s$이면 $\operatorname{coef}_k(R) = 0$이다. $F(t, x) = Bx$라 하자. $K_i = B\,Q_i(hB)x$를 강한 귀납으로 보인다. $j < i$에서 성립하면, [[polynomial-of-linear-map|다항식의 대입]]의 (6)의 (ii), (iii)과 행렬과 벡터의 곱의 규칙에 의해
$$
\begin{aligned}
&x + h\sum_{j=1}^{i-1} a_{i,j}B\,Q_j(hB)x \\
&\quad = \Bigl( I_n + hB\sum_{j=1}^{i-1} a_{i,j}Q_j(hB) \Bigr)x \\
&\quad = Q_i(hB)x
\end{aligned}
$$
이고, 여기에 $B$를 곱한 것이 $K_i$이다. 같은 계산을 $b_i$로 하면 $x + h\,\Phi(t, x) = R(hB)x$이다. $R(hB)^{k+1} = R(hB)R(hB)^k$이므로([[power-of-linear-map|행렬의 거듭제곱]]의 (5)의 (ii)) 수치해의 식은 $k$에 대한 귀납으로 나온다. $n = 1$이면 $hB = h\lambda I_1$이고 대입의 (6)의 (v)에 의해 $R(hB) = R(h\lambda)I_1$이다.

오일러 방법은 $R = 1 + X$이다. 중점 방법과 호인 방법에서는 $Q_2$가 $1 + \tfrac{1}{2}X$와 $1 + X$이고, $R$은 $1 + XQ_2$와 $1 + \tfrac{1}{2}X(1 + Q_2)$로 모두 $1 + X + \tfrac{1}{2}X^2$이다. 고전적 4단 방법에서는
$$
\begin{aligned}
Q_2 &= 1 + \tfrac{1}{2}X, \\
Q_3 &= 1 + \tfrac{1}{2}X + \tfrac{1}{4}X^2, \\
Q_4 &= 1 + X + \tfrac{1}{2}X^2 + \tfrac{1}{4}X^3
\end{aligned}
$$
이고 $R = 1 + \tfrac{1}{6}X(1 + 2Q_2 + 2Q_3 + Q_4)$를 셈하면 적은 식이다.

**(4).** $t \in I^{[h]}$를 정한다. [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (2)의 (iii)에 의해 $I$의 모든 $r$에서 $\varphi'(r) = F(r, \varphi(r))$이다. $0 \le s \le h$에서 $\gamma(s) = \varphi(t + s) - \varphi(t) - s\varphi'(t)$로 두면 오일러 (2)의 증명처럼, 곡선 (6)과 오일러 (1)에 의해
$$
\lVert \varphi(t + s) - \varphi(t) - s\varphi'(t) \rVert \le \tfrac{1}{2}M_2s^2
$$
이다. 이 부등식을 (가)라 하자.

*중점 방법.* $m = t + \tfrac{h}{2}$로 두면 $\Phi(t, \varphi(t)) = F\bigl(m, \varphi(t) + \tfrac{h}{2}\varphi'(t)\bigr)$이고 $\varphi'(m) = F(m, \varphi(m))$이므로, 립시츠 조건과 (가)에 의해
$$
\begin{aligned}
&\lVert \Phi(t, \varphi(t)) - \varphi'(m) \rVert \\
&\quad \le L \cdot \tfrac{1}{2}M_2\bigl(\tfrac{h}{2}\bigr)^2 = \tfrac{1}{8}LM_2h^2
\end{aligned}
$$
이다. $0 \le s \le \tfrac{h}{2}$에서 $\gamma(s) = \varphi(m + s) - \varphi(m - s) - 2s\varphi'(m)$으로 두면
$$
\begin{aligned}
\gamma'(s) &= \varphi'(m + s) + \varphi'(m - s) \\
&\quad - 2\varphi'(m), \\
\gamma''(s) &= \varphi''(m + s) - \varphi''(m - s)
\end{aligned}
$$
이고 $\gamma(0) = \gamma'(0) = 0$이다. 곡선 (6)에 의해 $\lVert \gamma''(s) \rVert \le 2M_3s$이므로 오일러 (1)을 두 번 쓰면 $\lVert \gamma'(s) \rVert \le M_3s^2$, $\lVert \gamma(s) \rVert \le \tfrac{1}{3}M_3s^3$이다. $s = \tfrac{h}{2}$에서 $\lVert \varphi(t + h) - \varphi(t) - h\varphi'(m) \rVert \le \tfrac{1}{24}M_3h^3$이고, $h$로 나누어 앞의 어림과 더하면 결론이다.

*호인 방법.* $\Phi(t, \varphi(t)) = \tfrac{1}{2}\bigl(\varphi'(t) + F(t + h, \varphi(t) + h\varphi'(t))\bigr)$이므로 $s = h$인 (가)에 의해
$$
\begin{aligned}
&\Bigl\lVert \Phi(t, \varphi(t)) \\
&\qquad - \tfrac{1}{2}\bigl(\varphi'(t) + \varphi'(t + h)\bigr) \Bigr\rVert \\
&\quad \le \tfrac{1}{2}L \cdot \tfrac{1}{2}M_2h^2 = \tfrac{1}{4}LM_2h^2
\end{aligned}
$$
이다. $0 \le s \le h$에서 $\gamma(s) = \varphi(t + s) - \varphi(t) - \tfrac{s}{2}\bigl(\varphi'(t) + \varphi'(t + s)\bigr)$로 두면
$$
\begin{aligned}
\gamma'(s) &= \tfrac{1}{2}\bigl(\varphi'(t + s) - \varphi'(t)\bigr) \\
&\quad - \tfrac{s}{2}\varphi''(t + s), \\
\gamma''(s) &= -\tfrac{s}{2}\varphi'''(t + s)
\end{aligned}
$$
이고 $\gamma(0) = \gamma'(0) = 0$이다. $\lVert \gamma''(s) \rVert \le \tfrac{1}{2}M_3s$에서 오일러 (1)을 두 번 쓰면 $\lVert \gamma(h) \rVert \le \tfrac{1}{12}M_3h^3$이다. $h$로 나누어 더한다.

*$I = [a, b]$일 때.* $\varphi''$, $\varphi'''$이 연속이고 [[closed-interval-is-compact|닫힌구간은 콤팩트]]이므로 노름의 [[extreme-value-theorem-for-compact-spaces|최댓값]] $M_2$, $M_3$이 있다. 위의 어림이 모든 $N$에서 같은 상수로 성립하므로 차수가 적어도 $2$이다. (1)의 끝 문장의 $L_\Phi$로 [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 (5)의 (iii)을 쓰면 마지막 문장이다.

**(5).** (i) $K_1 = v(t)$, $K_2 = K_3 = v(t + \tfrac{h}{2})$, $K_4 = v(t + h)$이므로 $\Phi$의 식이 나온다. $m = t + \tfrac{h}{2}$로 두고 $0 \le s \le \tfrac{h}{2}$에서
$$
\begin{aligned}
\gamma(s) &= \varphi(m + s) - \varphi(m - s) \\
&\quad - \tfrac{s}{3}\bigl( v(m - s) \\
&\qquad + 4v(m) + v(m + s) \bigr)
\end{aligned}
$$
로 둔다. $\varphi' = v$이므로 차례로 미분하면
$$
\begin{aligned}
\gamma'(s) &= \tfrac{2}{3}\bigl( v(m + s) \\
&\qquad + v(m - s) - 2v(m) \bigr) \\
&\quad - \tfrac{s}{3}\bigl( v'(m + s) \\
&\qquad - v'(m - s) \bigr), \\
\gamma''(s) &= \tfrac{1}{3}\bigl( v'(m + s) \\
&\qquad - v'(m - s) \bigr) \\
&\quad - \tfrac{s}{3}\bigl( v''(m + s) \\
&\qquad + v''(m - s) \bigr), \\
\gamma'''(s) &= -\tfrac{s}{3}\bigl( v'''(m + s) \\
&\qquad - v'''(m - s) \bigr)
\end{aligned}
$$
이고 $\gamma(0) = \gamma'(0) = \gamma''(0) = 0$이다. 곡선 (6)에 의해 $\lVert \gamma'''(s) \rVert \le \tfrac{2}{3}Ms^2$이고, 오일러 (1)을 세 번 쓰면 $\lVert \gamma(s) \rVert \le \tfrac{2}{3 \cdot 3 \cdot 4 \cdot 5}Ms^5 = \tfrac{1}{90}Ms^5$이다. $s = \tfrac{h}{2}$이면 $\gamma(\tfrac{h}{2}) = \varphi(t + h) - \varphi(t) - h\,\Phi(t, \varphi(t)) = h\,\tau(t)$이고 $90 \cdot 32 = 2880$이다.

(ii) $\varphi' = B\varphi$이므로, 곡선 (3)과 k번 연속미분가능한 곡선의 (1)의 (ii)에 의해 $0$ 이상인 모든 정수 $j$에서 $\varphi$는 $j$번 연속미분가능하고 $\varphi^{(j)}(r) = B^j\varphi(r)$이다($j$에 대한 귀납). $0 \le s \le h$에서
$$
\gamma(s) = \varphi(t + s) - \sum_{j=0}^{4} \frac{s^j}{j!}B^j\varphi(t)
$$
로 두면 $0 \le i \le 4$에서 $\gamma^{(i)}(0) = 0$이고 $\gamma^{(5)}(s) = B^5\varphi(t + s)$이다. [[operator-norm|연산자 노름]]의 (2)를 다섯 번 쓰면 $\lVert \gamma^{(5)}(s) \rVert \le \beta^5M_0$이고, 오일러 (1)을 다섯 번 쓰면 $\lVert \gamma(h) \rVert \le \tfrac{1}{120}\beta^5M_0h^5$이다. (3)에 의해 $\gamma(h) = \varphi(t + h) - R(hB)\varphi(t) = h\,\tau(t)$이다.

(iii) (4)의 끝과 같이 $v^{(4)}$나 $\varphi$의 노름의 최댓값을 $M$이나 $M_0$으로 잡고, (1)과 한 단계 방법의 수렴의 (5)의 (iii)을 쓴다.
:::

## 예시와 반례

스칼라 방정식은 [[one-step-method|한 단계 방법과 국소 절단오차]]의 (4)로 $n = 1$인 경우로 봅니다.

:::example[방정식 u′ = u 에서 두 방법의 값]
$u' = u$, $u(0) = 1$의 해의 $1$에서의 값은 $e = 2.718281\ldots$입니다. (3)에 의해 $N$걸음 뒤의 값은 $R(1/N)^N$입니다.

| $N$ | 중점 방법 | 고전적 4단 방법 |
|---|---|---|
| $1$ | $2.5$ | $2.708333\ldots$ |
| $2$ | $2.640625$ | $2.717346\ldots$ |
| $4$ | $2.694855\ldots$ | $2.718209\ldots$ |

$N = 2$에서 $N = 4$로 갈 때 중점 방법의 오차는 약 $0.0777$에서 $0.0234$로, 4단 방법의 오차는 약 $0.000936$에서 $0.0000719$로 줄어듭니다. 호인 방법의 값은 $R$이 같으므로 이 방정식에서는 중점 방법의 값과 같습니다.
:::

:::example[심프슨 공식의 어림이 등호가 되는 방정식]
$F(t, x) = t^4e_1$, $n = 1$이라 합시다. $m = t + \tfrac{h}{2}$, $s = \tfrac{h}{2}$로 두면 (5)의 증명의 $\gamma$는 $\gamma'''(s) = -\tfrac{s}{3}\bigl(24(m + s) - 24(m - s)\bigr)e_1 = -16s^2e_1$이고, 세 번 적분하면 $\gamma(s) = -\tfrac{4}{15}s^5e_1$입니다. 따라서 모든 $t$에서 $\tau(t) = -\tfrac{1}{120}h^4e_1$입니다. $v^{(4)}$의 노름은 $24$이고 $\tfrac{24}{2880} = \tfrac{1}{120}$이므로 (5)의 (i)의 부등식이 등호로 성립합니다.
:::

:::counterexample[해가 덜 매끄러워 차수가 떨어지는 중점 방법]
$[0, 1]$에서 $u' = \sqrt{t}$, $u(0) = 0$의 해는 $u(t) = \tfrac{2}{3}t\sqrt{t}$입니다. 오른쪽 함수는 연속이고 $u$에 의존하지 않으므로 $L = 0$으로 립시츠입니다. $t = 0$에서 중점 방법의 국소 절단오차는
$$
\begin{aligned}
&\frac{u(h)}{h} - \sqrt{\frac{h}{2}} \\
&\quad = \Bigl( \frac{2}{3} - \frac{1}{\sqrt{2}} \Bigr)\sqrt{h}
\end{aligned}
$$
이고, 괄호 안의 수는 약 $-0.0404$입니다. $\sqrt{h_N}$은 $h_N$의 상수배로 눌리지 않으므로 이 해에서 중점 방법의 차수는 적어도 $1$도 되지 않습니다. $u'$이 $0$에서 미분가능하지 않아 (4)의 가정이 깨집니다.
:::

## 확인 질문

:::check[$F$가 시각만의 함수 $v(t)$일 때 중점 방법과 호인 방법의 한 걸음은 무엇을 셈하는가?]
중점 방법은 $h\,v(t + \tfrac{h}{2})$를, 호인 방법은 $\tfrac{h}{2}\bigl(v(t) + v(t + h)\bigr)$를 더합니다. 앞의 것은 $\int_t^{t+h} v$를 가운데 점의 값으로, 뒤의 것은 두 끝의 평균으로 어림한 것입니다. $L = 0$으로 (4)를 쓰면 한 걸음의 오차는 각각 $\tfrac{1}{24}M_3h^3$, $\tfrac{1}{12}M_3h^3$ 이하이고, 여기서 $M_3$은 $\lVert v'' \rVert$의 상계입니다.
:::

:::check[방정식 $u' = \lambda u$에서 고전적 4단 방법의 한 걸음은 값을 몇 배로 만드는가? $h\lambda = -3$이면?]
$R(h\lambda)$배입니다. $R(-3) = 1 - 3 + \tfrac{9}{2} - \tfrac{27}{6} + \tfrac{81}{24} = \tfrac{11}{8}$입니다. $\lambda < 0$이면 해의 절댓값은 $t$가 커질 때 줄어드는데, 이 걸음에서는 수치해의 절댓값이 걸음마다 $\tfrac{11}{8}$배로 커집니다.
:::
