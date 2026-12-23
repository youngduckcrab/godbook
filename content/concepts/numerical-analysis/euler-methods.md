---
title: 오일러 방법과 후진 오일러 방법
title_en: Euler's Method and the Backward Euler Method
aliases: [오일러 방법, 전진 오일러 방법, 후진 오일러 방법, 음함수 방법, forward Euler method, explicit Euler method, backward Euler method, implicit Euler method]
kind: theorem
field: numerical-analysis
msc: ["65L05", "65L20"]
level: undergrad
summary: "지금 시각의 F 의 값만큼 나아가는 오일러 방법과, 한 걸음 뒤의 F 의 값을 쓰는 후진 오일러 방법의 오차를 어림한다. F 가 상태 변수에 L-립시츠이고 해가 두 번 연속미분가능하며 이계 도함수의 노름이 M 이하이면 두 방법의 국소 절단오차는 h 의 상수배 이하이고 차수는 적어도 1 이다. 후진 오일러의 한 걸음의 방정식은 hL < 1 이면 정확히 하나의 해를 갖는다. F 가 연속이고 립시츠이기만 해도 두 방법은 수렴하고, 선형 방정식에서는 수치해가 행렬의 거듭제곱으로 적힌다."
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, power-of-a-real-number, exponential-function, square-root-exists, uniform-partition, limit-of-sequence, antiderivative-and-integral-of-power, monotonicity-of-the-integral, continuous-map, compact-space, closed-interval-is-compact, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, contraction-mapping, banach-fixed-point-theorem, complete-metric-space, euclidean-metric-on-rn, convergence-and-completeness-of-rn, lipschitz-map, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, matrix, matrix-vector-product, matrix-product, invertible-matrix, operator-norm, invertible-linear-maps, power-of-linear-map, curves-and-mean-value-inequality, integral-of-vector-valued-function, k-times-continuously-differentiable-curve, system-of-first-order-equations, lipschitz-in-the-state-variable, one-step-method, convergence-of-one-step-methods]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Forward Euler method, notes/mainmatter/odes.typ:349-431; Backward Euler method, notes/mainmatter/odes.typ:433-508"
    checked: original
    note: "출처는 F 가 ℝ × ℝⁿ 에서 상태에 대하여 L-립시츠이고 해가 두 번 연속미분가능할 때 오일러 방법의 오차가 (ΔM/2)·(e^{Lt_n} − 1)/L 이하라는 것을 증명한다. (2)는 이것에 첫 값의 오차를 더한 꼴이다. 후진 오일러 방법에 대해서는 Δ < 1/L 이면 고정점 정리로 잘 정의된다고 하고 오차 어림을 진술한 뒤 'The proof is left as an exercise.' 라고 적는다. (5)의 상수는 출처의 것과 다르고, 이 항목은 그 어림을 증명한다. 이어지는 주의(484-501 행)는 Δ < 1/(2L) 일 때 상수를 지수함수로 바꾸어 적는다. 출처의 고정점 함수의 식(notes/mainmatter/odes.typ:448-451)에는 시각이 t_n 으로 적혀 있는데, 앞의 점화식(440-443)의 시각은 t_{n+1} 이고 이 항목은 점화식을 따른다."
  - ref: dionne-numerical-analysis
    loc: "Euler's Method, init_value_probl.tex:185-197, 348-461; Stiff Systems and Stability, init_value_probl.tex:7259-7283"
    checked: original
    note: "스칼라 방정식의 오일러 방법의 정의와, 이계 도함수의 절댓값이 M 보다 작고 f 가 립시츠일 때의 오차 어림이다. 반올림 오차를 함께 다룬 그 어림은 (2)와 한 단계 방법의 수렴의 (3)을 합친 것이다. 439-450 행의 주의는 반올림 오차가 없으면 h → 0 일 때 격자점에서의 오차의 최댓값이 0 으로 간다고 적는다. 7259-7283 행은 행렬이 A 인 연립 방정식에서 수치해를 I + hA 의 거듭제곱으로 적고, 이것은 (6)의 오일러 방법의 경우와 같은 식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "2.7절 Euler's method and the Peano theorem, 식 (2.78) (p.57), Problem 2.24 (p.58)"
    checked: original
    note: "출처는 F 가 연속이고 상태에 대하여 립시츠일 때 오일러 방법으로 만든 꺾은선이 해로 고르게 다가간다는 것을 어림 (2.78)로 적는다. (3)은 격자점에서의 같은 결론이고, 해의 도함수의 고른 연속으로 증명한다. 예시 '방정식 u′ = u 의 네 걸음'의 방정식과 첫 값은 Problem 2.24 의 것과 같고 걸음이 다르다."
  - ref: lebl-diffyqs
    loc: "1.7절 Numerical methods: Euler's method, Exercise 1.7.5 (p.61), Exercise 1.7.102 (p.62)"
    checked: original
    note: "예시 '방정식 u′ = u 의 네 걸음'은 Exercise 1.7.5 와 방정식과 첫 값이 같고 걸음이 다르다. 예시 '어림이 등호가 되는 방정식'은 Exercise 1.7.102 와 같은 종류의 방정식(오른쪽이 시각의 일차식)을 쓴다."
  - ref: trench-differential-equations-bvp
    loc: "3.1 Euler's Method, 소제목 Truncation Error in Euler's Method, book/chapters/03/3.1.tex:277-433"
    checked: original
    note: "스칼라 방정식에서 f, f_x, f_y 가 연속이고 유계일 때 오일러 방법의 오차가 Kh, K = M(e^{R(b − x₀)} − 1)/(2R) 이하임을 증명한다. (2)와 같은 꼴이고, M 은 해의 이계 도함수의, R 은 f_y 의 절댓값의 상한이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $I$는 [[interval|구간]], $F : I \times \mathbb{R}^n \to \mathbb{R}^n$은 [[continuous-map|연속]]이고 상태 변수에 대하여 $L$-립시츠인([[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]) 함수이며($0 \le L$), $\varphi : I \to \mathbb{R}^n$은 $I$ 위에서 $x' = F(t, x)$의 해이다. 증분함수, 집합 $I^{[h]}$, 격자점 $t_k = t_0 + kh$, 번호의 집합 $\mathcal{K}$, 수치해, 국소 절단오차 $\tau$, $[a, b]$ 위의 한 단계 방법, $\operatorname{GE}_N$, 적합과 차수는 [[one-step-method|한 단계 방법과 국소 절단오차]]의 것이고, 함수 $\mathsf{g}_L$과 "수렴한다"는 [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 것이다. 곡선이 $r$번 연속미분가능하다는 말은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. $h$는 양수이다.

**오일러 방법.** $(t, x) \in I^{[h]} \times \mathbb{R}^n$에서 $\Phi(t, x) = F(t, x)$인 증분함수를 걸음 $h$의 **오일러 방법**(Euler's method, forward Euler method)이라 한다. 점화식은 $X_{k+1} = X_k + hF(t_k, X_k)$이다.

**후진 오일러 방법.** 모든 $(t, x) \in I^{[h]} \times \mathbb{R}^n$에서 $Y$에 대한 방정식
$$
Y = x + hF(t + h, Y)
$$
가 $\mathbb{R}^n$에서 정확히 하나의 해를 가질 때, 걸음 $h$의 **후진 오일러 방법**(backward Euler method)이 정의된다고 한다. 이때 그 해를 $Y_{t,x}$라 하고 증분함수를 $\Phi(t, x) = F(t + h, Y_{t,x})$로 정한다. 이 수치해에서 $X_{k+1}$은 $X_{k+1} = X_k + hF(t_{k+1}, X_{k+1})$인 단 하나의 벡터이다.

다음이 성립한다.

1. (도함수의 어림을 적분하기) $s_1 > 0$, $A \ge 0$이고 $j$가 $0$ 이상인 정수라 하자. 곡선 $\gamma : [0, s_1] \to \mathbb{R}^n$이 연속미분가능하고 $\gamma(0) = 0_{\mathbb{R}^n}$이며 모든 $s \in [0, s_1]$에서 $\lVert \gamma'(s) \rVert \le As^j$이면, 모든 $s \in [0, s_1]$에서
   $$
   \lVert \gamma(s) \rVert \le \frac{A}{j + 1}\,s^{j+1}
   $$
   이다.
2. (오일러 방법의 오차) 오일러 방법의 증분함수는 상태 변수에 대하여 $L$-립시츠이다. $\varphi$가 $2$번 연속미분가능하고 실수 $M$이 모든 $t \in I$에서 $\lVert \varphi''(t) \rVert \le M$을 만족하면, 모든 $t \in I^{[h]}$에서 $\lVert \tau(t) \rVert \le \tfrac{1}{2}Mh$이고, $(t_0, \xi)$에서 시작하는 수치해 $X$는 모든 $k \in \mathcal{K}$에서
   $$
   \begin{aligned}
   &\lVert X_k - \varphi(t_k) \rVert \\
   &\quad \le \exp(Lkh)\,\lVert \xi - \varphi(t_0) \rVert \\
   &\qquad + \frac{Mh}{2}\,\mathsf{g}_L(kh)
   \end{aligned}
   $$
   를 만족한다. $I = [a, b]$이고 $\varphi$가 $2$번 연속미분가능하면 그런 $M$이 있고, $N = 1$부터 정해진 오일러 방법의 $\varphi$에서의 차수는 적어도 $1$이다.
3. (오일러 방법의 수렴) $I = [a, b]$라 하자. 오일러 방법은 $\varphi$에서 적합하고 $\varphi$로 수렴한다. 여기서 $\varphi$가 $2$번 연속미분가능하다는 가정은 없다.
4. (음함수로 주어진 한 걸음) $H : \mathbb{R}^n \to \mathbb{R}^n$이 모든 $y$, $z$에서 $\lVert H(y) - H(z) \rVert \le L\lVert y - z \rVert$를 만족하고, $c \ge 0$이며 $cL < 1$이라 하자. 모든 $y \in \mathbb{R}^n$에 대하여 $Y = y + cH(Y)$인 $Y \in \mathbb{R}^n$이 정확히 하나 있다. 이것을 $S(y)$라 하면 모든 $y$, $y'$, $z \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &\lVert S(y) - S(y') \rVert \\
   &\quad \le \frac{\lVert y - y' \rVert}{1 - cL}, \\
   &\lVert S(y) - z \rVert \\
   &\quad \le \frac{\lVert y + cH(z) - z \rVert}{1 - cL}
   \end{aligned}
   $$
   이다.
5. (후진 오일러 방법의 오차) $hL < 1$이면 걸음 $h$의 후진 오일러 방법이 정의되고, 그 증분함수는 상태 변수에 대하여 $\dfrac{L}{1 - hL}$-립시츠이며, 모든 $t \in I^{[h]}$에서 $h\,\tau(t) = \varphi(t + h) - Y_{t,\varphi(t)}$이다. 이에 더해 다음이 성립한다.
   - (i) $\varphi$와 $M$이 (2)와 같으면 모든 $t \in I^{[h]}$에서 $\lVert \tau(t) \rVert \le \dfrac{Mh}{2(1 - hL)}$이다. $hL \le \tfrac{1}{2}$이면 모든 $k \in \mathcal{K}$에서
     $$
     \begin{aligned}
     &\lVert X_k - \varphi(t_k) \rVert \\
     &\le \exp(2Lkh)\,\lVert \xi - \varphi(t_0) \rVert \\
     &\quad + Mh\,\mathsf{g}_{2L}(kh)
     \end{aligned}
     $$
     이다.
   - (ii) $I = [a, b]$이고 자연수 $N_0$이 $h_{N_0}L \le \tfrac{1}{2}$을 만족한다고 하자(그런 $N_0$이 있다). $N_0$부터 정해진 후진 오일러 방법은 $\varphi$에서 적합하고 $\varphi$로 수렴한다. $\varphi$가 $2$번 연속미분가능하면 이 방법의 $\varphi$에서의 차수는 적어도 $1$이다.
6. (상수계수 선형 방정식) $B$가 $n \times n$ 실행렬이고 모든 $(t, x) \in I \times \mathbb{R}^n$에서 $F(t, x) = Bx$이며, $I^{[h]}$가 공집합이 아니라 하자. $I_n$은 단위행렬이다. $L$로는 $\lVert T_B \rVert_{\mathrm{op}}$을 잡을 수 있다.
   - (i) $(t_0, \xi)$에서 시작하는 오일러 방법의 수치해는 $X_k = (I_n + hB)^k\xi$이다.
   - (ii) 걸음 $h$의 후진 오일러 방법이 정의되는 것은 정확히 $I_n - hB$가 [[invertible-matrix|가역]]일 때이다. 이때 $Y_{t,x} = (I_n - hB)^{-1}x$이고 수치해는 $X_k = \bigl((I_n - hB)^{-1}\bigr)^k\xi$이다. $h\lVert T_B \rVert_{\mathrm{op}} < 1$이면 $I_n - hB$는 가역이다.
   - (iii) $n = 1$이고 $B$의 성분이 실수 $\lambda$이면, $\xi = \eta e_1$에서 시작하는 오일러 방법의 수치해는 $(1 + h\lambda)^k\eta e_1$이다. 후진 오일러 방법은 정확히 $h\lambda \ne 1$일 때 정의되고, 그때 수치해는 $\bigl((1 - h\lambda)^{-1}\bigr)^k\eta e_1$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the norm $\lVert \cdot \rVert$. $I$ is an interval, $F : I \times \mathbb{R}^n \to \mathbb{R}^n$ is a continuous function that is $L$-Lipschitz in the state variable ($0 \le L$), and $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = F(t, x)$ on $I$. Increment functions, the set $I^{[h]}$, grid points $t_k = t_0 + kh$, the set $\mathcal{K}$ of indices, numerical solutions, the local truncation error $\tau$, one-step methods on $[a, b]$, $\operatorname{GE}_N$, consistency and order are those of the entry on one-step methods, and the function $\mathsf{g}_L$ and the word "converge" are those of the entry on the convergence of one-step methods. A curve being $r$ times continuously differentiable is that of the entry on k times continuously differentiable curves. $h$ is a positive number.

**Euler's method.** The increment function with $\Phi(t, x) = F(t, x)$ for $(t, x) \in I^{[h]} \times \mathbb{R}^n$ is called **Euler's method** (or the forward Euler method) with step size $h$. The recursion is $X_{k+1} = X_k + hF(t_k, X_k)$.

**The backward Euler method.** When for every $(t, x) \in I^{[h]} \times \mathbb{R}^n$ the equation
$$
Y = x + hF(t + h, Y)
$$
for $Y$ has exactly one solution in $\mathbb{R}^n$, we say that the **backward Euler method** with step size $h$ is defined. In that case the solution is denoted by $Y_{t,x}$ and the increment function is $\Phi(t, x) = F(t + h, Y_{t,x})$. In the numerical solution, $X_{k+1}$ is the only vector with $X_{k+1} = X_k + hF(t_{k+1}, X_{k+1})$.

The following hold.

1. (Integrating a bound on the derivative) Let $s_1 > 0$, $A \ge 0$, and let $j$ be an integer with $j \ge 0$. If a curve $\gamma : [0, s_1] \to \mathbb{R}^n$ is continuously differentiable, $\gamma(0) = 0_{\mathbb{R}^n}$, and $\lVert \gamma'(s) \rVert \le As^j$ for all $s \in [0, s_1]$, then for all $s \in [0, s_1]$
   $$
   \lVert \gamma(s) \rVert \le \frac{A}{j + 1}\,s^{j+1}.
   $$
2. (The error of Euler's method) The increment function of Euler's method is $L$-Lipschitz in the state variable. If $\varphi$ is $2$ times continuously differentiable and a real number $M$ satisfies $\lVert \varphi''(t) \rVert \le M$ for all $t \in I$, then $\lVert \tau(t) \rVert \le \tfrac{1}{2}Mh$ for all $t \in I^{[h]}$, and the numerical solution $X$ starting at $(t_0, \xi)$ satisfies for all $k \in \mathcal{K}$
   $$
   \begin{aligned}
   &\lVert X_k - \varphi(t_k) \rVert \\
   &\quad \le \exp(Lkh)\,\lVert \xi - \varphi(t_0) \rVert \\
   &\qquad + \frac{Mh}{2}\,\mathsf{g}_L(kh).
   \end{aligned}
   $$
   If $I = [a, b]$ and $\varphi$ is $2$ times continuously differentiable, then there is such an $M$, and Euler's method, defined from $N = 1$ on, has order at least $1$ at $\varphi$.
3. (Convergence of Euler's method) Let $I = [a, b]$. Euler's method is consistent at $\varphi$ and converges to $\varphi$. Here it is not assumed that $\varphi$ is $2$ times continuously differentiable.
4. (A step given implicitly) Let $H : \mathbb{R}^n \to \mathbb{R}^n$ satisfy $\lVert H(y) - H(z) \rVert \le L\lVert y - z \rVert$ for all $y$, $z$, and let $c \ge 0$ and $cL < 1$. For every $y \in \mathbb{R}^n$ there is exactly one $Y \in \mathbb{R}^n$ with $Y = y + cH(Y)$. Denoting it by $S(y)$, for all $y$, $y'$, $z \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &\lVert S(y) - S(y') \rVert \\
   &\quad \le \frac{\lVert y - y' \rVert}{1 - cL}, \\
   &\lVert S(y) - z \rVert \\
   &\quad \le \frac{\lVert y + cH(z) - z \rVert}{1 - cL}.
   \end{aligned}
   $$
5. (The error of the backward Euler method) If $hL < 1$, then the backward Euler method with step size $h$ is defined, its increment function is $\dfrac{L}{1 - hL}$-Lipschitz in the state variable, and $h\,\tau(t) = \varphi(t + h) - Y_{t,\varphi(t)}$ for all $t \in I^{[h]}$. Moreover the following hold.
   - (i) If $\varphi$ and $M$ are as in (2), then $\lVert \tau(t) \rVert \le \dfrac{Mh}{2(1 - hL)}$ for all $t \in I^{[h]}$. If $hL \le \tfrac{1}{2}$, then for all $k \in \mathcal{K}$
     $$
     \begin{aligned}
     &\lVert X_k - \varphi(t_k) \rVert \\
     &\le \exp(2Lkh)\,\lVert \xi - \varphi(t_0) \rVert \\
     &\quad + Mh\,\mathsf{g}_{2L}(kh).
     \end{aligned}
     $$
   - (ii) Let $I = [a, b]$ and let a natural number $N_0$ satisfy $h_{N_0}L \le \tfrac{1}{2}$ (there is such an $N_0$). The backward Euler method, defined from $N_0$ on, is consistent at $\varphi$ and converges to $\varphi$. If $\varphi$ is $2$ times continuously differentiable, this method has order at least $1$ at $\varphi$.
6. (Linear equations with constant coefficients) Let $B$ be a real $n \times n$ matrix, $F(t, x) = Bx$ for all $(t, x) \in I \times \mathbb{R}^n$, and let $I^{[h]}$ be nonempty. $I_n$ is the identity matrix. One may take $L = \lVert T_B \rVert_{\mathrm{op}}$.
   - (i) The numerical solution of Euler's method starting at $(t_0, \xi)$ is $X_k = (I_n + hB)^k\xi$.
   - (ii) The backward Euler method with step size $h$ is defined exactly when $I_n - hB$ is invertible. In that case $Y_{t,x} = (I_n - hB)^{-1}x$ and the numerical solution is $X_k = \bigl((I_n - hB)^{-1}\bigr)^k\xi$. If $h\lVert T_B \rVert_{\mathrm{op}} < 1$, then $I_n - hB$ is invertible.
   - (iii) If $n = 1$ and the entry of $B$ is the real number $\lambda$, the numerical solution of Euler's method starting at $\xi = \eta e_1$ is $(1 + h\lambda)^k\eta e_1$. The backward Euler method is defined exactly when $h\lambda \ne 1$, and then its numerical solution is $\bigl((1 - h\lambda)^{-1}\bigr)^k\eta e_1$.
:::

## 직관

오일러 방법은 지금 있는 곳에서 잰 속도로 $h$ 동안 곧게 가고, 도착한 곳에서 속도를 다시 잽니다. 해의 그래프로 보면 접선을 따라 가는 것이어서, 한 걸음에 생기는 어긋남은 해가 $h$ 동안 접선에서 얼마나 휘는가이고 그 크기가 $\tfrac{1}{2}Mh^2$ 이하입니다. 걸음의 수는 $1/h$에 비례하므로 쌓인 뒤에는 $h$의 상수배가 남습니다.

후진 오일러 방법은 도착할 곳의 속도로 갑니다. 도착할 곳을 아직 모르므로 방정식을 풀어야 하고, 이렇게 다음 값이 방정식의 해로 정해지는 방법을 음함수 방법(implicit method)이라 부릅니다. $hL < 1$은 (4)의 증명에서 고정점 정리를 쓸 수 있게 하는 조건입니다. 도착점을 조금 바꾸었을 때 오른쪽 $x + hF(t + h, Y)$가 그보다 덜 바뀐다는 뜻입니다. 이 조건은 충분조건이고 필요조건은 아닙니다. (6)에서 보듯 $n = 1$이고 $\lambda$가 음수이면 $h$가 아무리 커도 방법이 정의됩니다.

(2)의 어림에는 두 가지가 들어갑니다. $\mathsf{g}_L(kh)$에는 $F$의 립시츠 상수와 지나간 시간이, $M$에는 해의 휘는 정도가 들어 있습니다. 해가 직선이면 $M = 0$으로 잡을 수 있고, 정확한 값에서 시작한 오일러 방법은 격자점에서 해와 같습니다.

## 증명

:::idea
절단오차에 $h$를 곱한 것을 $s = h$에서의 값으로 갖는 곡선을 만들고, 그 도함수를 평균값 부등식으로 누른 뒤 (1)로 적분한다. 그다음은 "한 단계 방법의 수렴"에 넣는 일이다. 후진 오일러는 한 걸음의 방정식을 축소 사상의 고정점으로 보고, 해의 값 $\varphi(t + h)$가 그 방정식을 얼마나 어기는지를 (4)의 둘째 부등식에 넣는다.
:::

:::hint
$\gamma(s) = \varphi(t + s) - \varphi(t) - s\varphi'(t)$의 도함수는 $\varphi'(t + s) - \varphi'(t)$입니다.
:::

:::hint
(4)의 둘째 부등식은 $S(y) - z = \bigl(y + cH(z) - z\bigr) + c\bigl(H(S(y)) - H(z)\bigr)$에서 나옵니다.
:::

:::proof
"곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호이고, "수렴 (n)"은 [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 번호이다. [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (2)의 (iii)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(t) = F(t, \varphi(t))$이다.

**(1).** $s = 0$이면 양쪽이 $0$이다. $0 < s \le s_1$이면 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (5)의 (ii)와 (7), [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i), [[antiderivative-and-integral-of-power|거듭제곱의 적분]]의 (3)에 의해
$$
\begin{aligned}
\lVert \gamma(s) \rVert &= \Bigl\lVert \int_0^s \gamma' \Bigr\rVert \le \int_0^s \lVert \gamma'(r) \rVert\,dr \\
&\le \int_0^s Ar^j\,dr = \frac{A}{j + 1}s^{j+1}
\end{aligned}
$$
이다.

**(2).** 증분함수가 $F$의 제한이므로 $L$-립시츠이다. $t \in I^{[h]}$를 정하고 $s \in [0, h]$에서 $\gamma(s) = \varphi(t + s) - \varphi(t) - s\varphi'(t)$로 두자($[t, t + h] \subseteq I$이다). $\gamma(0) = 0$이고 $\gamma'(s) = \varphi'(t + s) - \varphi'(t)$는 연속이다. $\varphi'$의 도함수가 $\varphi''$이므로 곡선 (6)에 의해 $\lVert \gamma'(s) \rVert \le Ms$이고, (1)에 의해 $\lVert \gamma(h) \rVert \le \tfrac{1}{2}Mh^2$이다. $\varphi'(t) = F(t, \varphi(t))$이므로 $\gamma(h) = h\,\tau(t)$이고 절단오차의 어림이 나온다. 뒤의 부등식은 수렴 (3)에 $T = \tfrac{1}{2}Mh$, $\delta = 0$을 넣은 것이다.

$I = [a, b]$이면 $\varphi''$이 연속이므로 $t$에서의 값이 $\lVert \varphi''(t) \rVert$인 실함수는 연속이고, [[closed-interval-is-compact|닫힌구간은 콤팩트]]이므로 [[extreme-value-theorem-for-compact-spaces|최댓값]]을 갖는다. 그 최댓값을 $M$으로 잡으면 모든 $N$에서 $\operatorname{TE}_N \le \tfrac{1}{2}Mh_N$이다.

**(3).** $\varepsilon > 0$이라 하자. $\varphi'$은 콤팩트한 $[a, b]$ 위에서 연속이므로 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이고, 양수 $\delta$가 있어 $[a, b]$의 원소 $t$, $t'$이 $|t - t'| < \delta$이면 $\lVert \varphi'(t) - \varphi'(t') \rVert \le \varepsilon$이다. $h < \delta$이면 (2)의 $\gamma$에서 $\lVert \gamma'(s) \rVert \le \varepsilon$이므로 (1)을 $j = 0$에 써서
$$
\lVert h\,\tau(t) \rVert = \lVert \gamma(h) \rVert \le \varepsilon h
$$
이고 $\lVert \tau(t) \rVert \le \varepsilon$이다. [[uniform-partition|균등 분할]]의 (2)에 의해 $h_{N_1} < \delta$인 $N_1$이 있고 $N_1$ 이상인 모든 $N$에서 $h_N < \delta$이므로 $\operatorname{TE}_N \le \varepsilon$이다. $\varepsilon$은 아무 양수여도 되므로 $\operatorname{TE}_N$은 $0$으로 간다. 증분함수가 모든 $N$에서 $L$-립시츠이므로 수렴 (5)의 (ii)가 결론이다.

**(4).** $y$를 정하고 $f(Y) = y + cH(Y)$로 두면 $\lVert f(Y) - f(Z) \rVert \le cL\lVert Y - Z \rVert$이고 $0 \le cL < 1$이므로 $f$는 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 [[contraction-mapping|축소 사상]]이다. $\mathbb{R}^n$은 [[convergence-and-completeness-of-rn|완비]]이므로((4)) [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $f$의 고정점이 정확히 하나 있다. $z \in \mathbb{R}^n$이면 $S(y) = y + cH(S(y))$이므로
$$
\begin{aligned}
S(y) - z &= \bigl(y + cH(z) - z\bigr) \\
&\quad + c\bigl(H(S(y)) - H(z)\bigr)
\end{aligned}
$$
이고, [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 $\lVert S(y) - z \rVert \le \lVert y + cH(z) - z \rVert + cL\lVert S(y) - z \rVert$이다. 마지막 항을 옮기고 양수 $1 - cL$로 나누면 둘째 부등식이다. 여기에 $z = S(y')$을 넣으면 $cH(S(y')) - S(y') = -y'$이므로 첫째 부등식이다.

**(5).** $t \in I^{[h]}$를 정하고 $H(y) = F(t + h, y)$로 두면 $H$는 (4)의 가정을 $c = h$로 만족한다. 그러므로 방법이 정의되고 $Y_{t,x} = S(x)$이다. $x$, $x' \in \mathbb{R}^n$이면
$$
\begin{aligned}
&\lVert \Phi(t, x) - \Phi(t, x') \rVert \\
&\quad = \lVert H(S(x)) - H(S(x')) \rVert \\
&\quad \le L\lVert S(x) - S(x') \rVert \\
&\quad \le \frac{L}{1 - hL}\lVert x - x' \rVert
\end{aligned}
$$
이다. $\varphi(t) + h\,\Phi(t, \varphi(t)) = Y_{t,\varphi(t)}$이므로 $h\,\tau(t) = \varphi(t + h) - Y_{t,\varphi(t)}$이다. $H(\varphi(t + h)) = \varphi'(t + h)$이므로 (4)의 둘째 부등식에 $y = \varphi(t)$, $z = \varphi(t + h)$를 넣으면
$$
\begin{aligned}
&(1 - hL)\,h\,\lVert \tau(t) \rVert \\
&\quad \le \lVert \varphi(t) + h\varphi'(t + h) \\
&\qquad\quad - \varphi(t + h) \rVert
\end{aligned}
$$
이다. 오른쪽 노름 안의 벡터는, $s \in [0, h]$에서 $\zeta(s) = \varphi(t + h - s) + s\varphi'(t + h) - \varphi(t + h)$로 정한 곡선의 $s = h$에서의 값이다. $\zeta(0) = 0$이고 $\zeta'(s) = \varphi'(t + h) - \varphi'(t + h - s)$이다.

(i) 곡선 (6)에 의해 $\lVert \zeta'(s) \rVert \le Ms$이므로 (1)에 의해 $\lVert \zeta(h) \rVert \le \tfrac{1}{2}Mh^2$이고 첫 어림이 나온다. $hL \le \tfrac{1}{2}$이면 $1 - hL \ge \tfrac{1}{2}$이므로 $\Phi$는 $2L$-립시츠이고 $\lVert \tau(t) \rVert \le Mh$이다. 수렴 (3)에 $L_\Phi = 2L$, $T = Mh$, $\delta = 0$을 넣는다.

(ii) $L = 0$이면 $N_0 = 1$, $L > 0$이면 균등 분할의 (2)로 $h_{N_0} < 1/(2L)$인 $N_0$을 잡을 수 있다. $N \ge N_0$이면 $h_N \le h_{N_0}$이므로 증분함수는 모두 $2L$-립시츠이다. $\varepsilon > 0$에 대하여 (3)의 증명의 $\delta$를 잡으면, $h_N < \delta$일 때 $\lVert \zeta'(s) \rVert \le \varepsilon$이고 (1)에 의해 $\lVert \zeta(h_N) \rVert \le \varepsilon h_N$이므로 $\lVert \tau(t) \rVert \le 2\varepsilon$이다. 따라서 $\operatorname{TE}_N$은 $0$으로 가고 수렴 (5)의 (ii)를 쓴다. $\varphi$가 $2$번 연속미분가능하면 (2)에서 본 $M$으로 (i)에 의해 $\operatorname{TE}_N \le Mh_N$이다.

**(6).** 행렬 $B$가 주는 [[matrix-vector-product|선형사상]]을 $T_B$라 하면 [[operator-norm|연산자 노름]]의 (2)에 의해 $\lVert Bx - By \rVert \le \lVert T_B \rVert_{\mathrm{op}}\lVert x - y \rVert$이다.

(i) $X_{k+1} = X_k + hBX_k = (I_n + hB)X_k$이고 $(I_n + hB)^{k+1} = (I_n + hB)(I_n + hB)^k$이므로([[power-of-linear-map|행렬의 거듭제곱]]의 (5)의 (ii)) $k$에 대한 귀납으로 나온다.

(ii) $Y = x + hBY$는 $(I_n - hB)Y = x$와 같은 방정식이다. $I_n - hB$가 가역이면 해는 정확히 하나이고 $(I_n - hB)^{-1}x$이다. 가역이 아니면 [[invertible-linear-maps|가역 선형사상]]의 (1)에 의해 $(I_n - hB)v = 0$인 영벡터가 아닌 $v$가 있다. $Y$가 해이면 $Y + v$도 해이므로 어느 $x$에서도 해가 정확히 하나일 수 없고, $I^{[h]} \times \mathbb{R}^n$은 공집합이 아니므로 방법이 정의되지 않는다. 수치해의 식은 (i)과 같은 귀납이다. 끝 문장은 $L = \lVert T_B \rVert_{\mathrm{op}}$으로 (5)를 쓴 것이다.

(iii) $n = 1$이면 $I_1 + hB$를 곱하는 것은 $1 + h\lambda$배이고 $I_1 - hB$를 곱하는 것은 $1 - h\lambda$배이다. $I_1 - hB$가 가역인 것은 정확히 $1 - h\lambda \ne 0$일 때이고 그 역을 곱하는 것은 $(1 - h\lambda)^{-1}$배이다. (i)과 (ii)에 넣는다.
:::

## 예시와 반례

스칼라 방정식은 [[one-step-method|한 단계 방법과 국소 절단오차]]의 (4)로 $n = 1$인 경우로 봅니다.

:::example[방정식 u′ = u 의 네 걸음]
$I = [0, 1]$에서 $u' = u$, $u(0) = 1$의 해는 $u(t) = \exp(t)$입니다. $h = \tfrac{1}{4}$이면 (6)의 (iii)에 의해 오일러 방법의 네 걸음 뒤의 값은 $\bigl(\tfrac{5}{4}\bigr)^4 = \tfrac{625}{256} = 2.4414\ldots$이고, 후진 오일러 방법의 값은 $\bigl(\tfrac{4}{3}\bigr)^4 = \tfrac{256}{81} = 3.1604\ldots$입니다. $e = 2.7182\ldots$이므로 하나는 모자라고 하나는 넘칩니다. $L = 1$, $M = e$로 (2)의 어림은 $\tfrac{1}{8}e(e - 1) = 0.5838\ldots$이고, 오일러 방법의 실제 오차는 $0.2768\ldots$입니다.
:::

:::example[어림이 등호가 되는 방정식]
$u' = t$, $u(0) = 0$의 해는 $u(t) = \tfrac{1}{2}t^2$입니다. 오일러 방법은 $y_k = h^2(0 + 1 + \cdots + (k - 1)) = \tfrac{1}{2}h^2k(k - 1)$을 주므로
$$
u(t_k) - y_k = \tfrac{1}{2}h^2k = \tfrac{1}{2}h\,t_k
$$
입니다. $M = 1$, $L = 0$이고 $\mathsf{g}_0(kh) = t_k$이므로 (2)의 부등식이 등호로 성립합니다. $[0, 1]$에서 $\operatorname{TE}_N = \tfrac{1}{2}h_N$이어서 이 해에서 오일러 방법의 차수는 적어도 $2$가 되지 않습니다. 후진 오일러 방법은 $\tfrac{1}{2}h^2k(k + 1)$을 주어 같은 크기만큼 넘칩니다.
:::

:::counterexample[한 걸음의 방정식이 풀리지 않는 걸음]
$\lambda > 0$이고 $u' = \lambda u$, $h = 1/\lambda$라 합시다. 후진 오일러 방법의 한 걸음의 방정식은 $Y = x + Y$입니다. $x \ne 0$이면 해가 없고, $x = 0$이면 모든 수가 해입니다. $L = \lambda$이고 $hL = 1$이므로, (5)의 조건 $hL < 1$을 $hL \le 1$로 바꾸면 거짓이 됩니다.
:::

:::counterexample[립시츠가 아닌 방정식에서 멈춰 있는 수치해]
$[0, 1]$에서 $u' = 2\sqrt{|u|}$, $u(0) = 0$이라 합시다. $u(t) = t^2$은 $u'(t) = 2t = 2\sqrt{t^2}$이므로 해입니다. 그런데 $0$에서 시작한 오일러 방법은 $y_{k+1} = y_k + 2h\sqrt{|y_k|}$이므로 모든 $k$에서 $y_k = 0$이고, 모든 $N$에서 $\operatorname{GE}_N = 1$입니다. 오른쪽 함수는 연속이지만 $0$ 근처에서 립시츠가 아니어서 (3)을 쓸 수 없습니다. 이 초깃값 문제에는 값이 $0$인 상수해도 있고 수치해는 그쪽과 같습니다.
:::

## 확인 질문

:::check[$u' = -10u$에서 $h = 1$이면 후진 오일러 방법은 정의되는가?]
정의됩니다. $L = 10$이어서 $hL < 1$은 성립하지 않지만, $h\lambda = -10 \ne 1$이므로 (6)의 (iii)에 의해 한 걸음의 방정식은 정확히 하나의 해를 갖고 수치해는 $11^{-k}\eta$입니다.
:::

:::check[해가 $t$에서의 값이 $p + tv$인 직선일 때 $p + t_0v$에서 시작한 오일러 방법의 오차는?]
$\varphi'' = 0$이므로 (2)를 $M = 0$으로 쓸 수 있고 첫 값의 오차도 $0$입니다. 모든 격자점에서 오차가 $0$입니다.
:::
