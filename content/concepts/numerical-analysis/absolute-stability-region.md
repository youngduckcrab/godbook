---
title: 절대 안정 영역
title_en: Regions of Absolute Stability
aliases: [절대 안정, 사다리꼴 방법, 크랭크–니컬슨 방법, absolute stability region, region of absolute stability, trapezoidal method, Crank–Nicolson method]
kind: theorem
field: numerical-analysis
msc: ["65L20", "65L05"]
level: undergrad
summary: "선형 방정식 x′ = Bx 에 한 단계 방법을 쓰면 한 걸음은 유리함수 R 에 hB 를 대입한 행렬을 곱하는 일이 된다. |R(z)| < 1 인 복소수 z 의 집합인 절대 안정 영역을 정의하고, 모든 수치해가 0 으로 가는 것은 정확히 B 의 모든 복소수 고윳값 λ 에서 hλ 가 이 영역에 들 때임을 증명한다. 두 끝의 F 의 값을 평균하는 사다리꼴 방법을 정의해 오차를 어림하고, 오일러 방법과 후진 오일러 방법, 사다리꼴 방법의 영역 전체와 룽게–쿠타 방법의 영역이 실수축, 허수축과 만나는 곳을 구한다."
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, power-of-a-real-number, exponential-function, archimedean-property, uniform-partition, limit-of-sequence, continuous-function, intermediate-value-theorem, derivative-rules, derivative-and-monotonicity, closed-interval-is-compact, extreme-value-theorem-for-compact-spaces, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, finite-sums-in-a-ring, polynomial-ring, evaluation-homomorphism, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, matrix, matrix-vector-product, matrix-product, invertible-matrix, operator-norm, power-of-linear-map, polynomial-of-linear-map, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, linear-maps-over-a-field, invertible-matrix-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, polynomial-of-linear-map-over-a-field, complex-matrices-have-eigenvalues, plane-and-complex-plane, spectral-radius, powers-of-a-matrix-and-spectral-radius, k-times-continuously-differentiable-curve, system-of-first-order-equations, lipschitz-in-the-state-variable, stability-of-linear-systems, trapezoidal-and-simpson-rules, one-step-method, convergence-of-one-step-methods, euler-methods, runge-kutta-methods]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Implicit methods, notes/mainmatter/odes.typ:785-803; Absolute stability, notes/mainmatter/odes.typ:1060-1237; Exercises, notes/mainmatter/odes.typ:1329-1332"
    checked: original
    note: "스칼라 방정식 x′ = λx, x(0) = 1 에서 수치해가 0 으로 갈 때 방법이 'absolutely stable' 하다고 하고, 그런 곱 Δλ 전체의 집합을 'absolute stability region' 으로 정의한다. 이 항목은 |R(z)| < 1 로 정의하고 (4)에서 출처의 정의와 같음을 보인다. 출처의 예(1076-1082 행)는 오일러 방법에서 |1 + Δλ| ≤ 1 이라 적는데, 같은 절의 1201-1203 행은 |1 + Δλ| < 1 로 적는다. 등호일 때 수치해는 0 으로 가지 않으므로 뒤의 것이 맞다. 연립 방정식에 대해서는 A 가 유니터리 행렬로 대각화될 때 성분마다 스칼라 방정식이 된다고 설명한다. (3)은 대각화를 가정하지 않는다. 오일러와 후진 오일러의 영역을 적고 그리며, 크랭크–니컬슨 방법의 영역이 왼쪽 반평면임을 보이라는 것은 1329-1332 행의 연습문제이다. 테일러 방법의 영역으로 적은 {z : |1 + z + ⋯ + z^p/p!| < 1} 은 p = 2, 4 일 때 (6)의 2단 방법과 고전적 4단 방법의 영역과 같은 집합이다. 반례 '해는 커지는데 0 으로 가는 수치해'의 현상은 1206-1208 행에 말로 적혀 있다. 방정식 x′ = f(t, x) 에 대한 크랭크–니컬슨 방법은 785-803 행에 있고, 출처는 f 가 t 에만 의존할 때 이 방법이 적분의 사다리꼴 공식과 같아진다고 적는다."
  - ref: dionne-numerical-analysis
    loc: "Classical Methods, init_value_probl.tex:2859-2904; Absolute Stability and A-Stability, init_value_probl.tex:5863-6094; Multistep Methods, init_value_probl.tex:6851-6894; Exercises, init_value_probl.tex:7845-7889"
    checked: original
    note: "'Trapezoidal Method' 의 정의와 국소 절단오차의 어림이 있다. 두 곳(2875-2904 행, 7845-7889 행의 연습문제) 모두 상수를 5/12 로 얻는다. 이 항목의 (1)은 스칼라가 아닌 방정식에서 h L < 2 를 가정하고 상수 1/12 과 인수 (1 − hL/2)⁻¹ 로 진술한다. 출처의 국소 절단오차는 오른쪽 끝에 참값을 넣은 것이고 이 항목의 것은 한 걸음의 방정식을 푼 값으로 잰 것이어서 그 인수가 생긴다. 룽게–쿠타 방법의 한 걸음이 유리함수를 곱하는 것이고 양함수이면 다항식이라는 것은 6044-6094 행에, 사다리꼴 방법의 영역이 Re z < 0 이라는 증명은 6851-6887 행에 있다. (5)의 셋째 등식과 같은 계산이다. 절대 안정 영역이 {z : |r(z)| < 1} 이라는 따름정리(6081-6094 행)는 (4)와 관계가 있고, 5958-6042 행의 예는 차수가 2 인 룽게–쿠타 방법의 영역을 구한다."
  - ref: lebl-diffyqs
    loc: "1.7절 Numerical methods: Euler's method (p.60–61), Exercise 1.7.6 (p.61)"
    checked: original
    note: "Exercise 1.7.6 은 y′ = −5y 에 오일러 방법을 걸음을 반씩 줄이며 쓰게 하고 값이 언제 0 을 향하기 시작하는지 보게 한다. (6)의 실수축에 대한 판정을 오일러 방법에 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 증분함수, 집합 $I^{[h]}$, 격자점 $t_k = t_0 + kh$, 수치해, 국소 절단오차 $\tau$, $[a, b]$ 위의 한 단계 방법, 차수는 [[one-step-method|한 단계 방법과 국소 절단오차]]의 것이고, 오일러 방법과 후진 오일러 방법은 [[euler-methods|오일러 방법과 후진 오일러 방법]], 양함수 룽게–쿠타 방법과 그 이름은 [[runge-kutta-methods|룽게–쿠타 방법]]의 것이다. $h$는 양수이다. 함수 $\iota : \mathbb{R} \to \mathbb{C}$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], $|\cdot|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이고, 실행렬 $B$를 복소수로 옮긴 행렬 $\iota(B)$는 [[matrix-over-a-ring|환 위의 행렬]], 그 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이다. [[polynomial-ring|다항식환]] $\mathbb{R}[X]$의 원소 $f$와 복소수 $z$에 대하여 $f(z)$는 $f$의 계수를 $\iota$로 옮긴 다항식에 $z$를 [[evaluation-homomorphism|대입한 값]]이고, $n \times n$ 실행렬 $A$에 대하여 $f(A)$는 [[polynomial-of-linear-map|행렬에 다항식 대입하기]]의 것이다.

**사다리꼴 방법.** $I$가 [[interval|구간]]이고 $F : I \times \mathbb{R}^n \to \mathbb{R}^n$이 함수라 하자. 모든 $(t, x) \in I^{[h]} \times \mathbb{R}^n$에서 $Y$에 대한 방정식
$$
\begin{aligned}
&Y = x \\
&\ + \frac{h}{2}\bigl( F(t, x) + F(t + h, Y) \bigr)
\end{aligned}
$$
가 $\mathbb{R}^n$에서 정확히 하나의 해를 가질 때, 걸음 $h$의 **사다리꼴 방법**(trapezoidal method)이 정의된다고 한다. 이때 그 해를 $Y_{t,x}$라 하고 증분함수를 $\Phi(t, x) = \tfrac{1}{2}\bigl( F(t, x) + F(t + h, Y_{t,x}) \bigr)$로 정한다. **크랭크–니컬슨 방법**(Crank–Nicolson method)이라고도 한다. 적분을 어림하는 [[trapezoidal-and-simpson-rules|사다리꼴 공식]]과는 다른 말이다.

**방법의 함수 $R$.** 한 단계 방법마다 $P, Q \in \mathbb{R}[X]$를 다음과 같이 정한다.

- $s$단 양함수 룽게–쿠타 방법: $P$는 [[runge-kutta-methods|룽게–쿠타 방법]]의 (3)의 다항식이고 $Q = 1$이다. 오일러 방법에서 $P = 1 + X$, 중점 방법과 호인 방법에서 $P = 1 + X + \tfrac{1}{2}X^2$, 고전적 4단 방법에서 $P = 1 + X + \tfrac{1}{2}X^2 + \tfrac{1}{6}X^3 + \tfrac{1}{24}X^4$이다.
- 후진 오일러 방법: $P = 1$, $Q = 1 - X$이다.
- 사다리꼴 방법: $P = 1 + \tfrac{1}{2}X$, $Q = 1 - \tfrac{1}{2}X$이다.

$Q(z) \ne 0$인 복소수 $z$에서 $R(z) = P(z)/Q(z)$로 정한 함수를 **이 방법의 함수** $R$이라 한다. $Q(z) = 0$인 $z$에서는 $R$을 정하지 않는다.

**절대 안정 영역.** 방법의 함수가 $R$일 때, 그 방법의 **절대 안정 영역**(region of absolute stability)은 집합
$$
\begin{aligned}
&\operatorname{AS}(R) = \\
&\quad \{z \in \mathbb{C} : Q(z) \ne 0,\ |R(z)| < 1\}
\end{aligned}
$$
이다.

다음이 성립한다. (2)–(4)에서는 위의 세 종류의 방법 가운데 하나를 정하고, $P$, $Q$, $R$은 그 방법의 것이다. $t_0$은 실수, $I = [t_0, \infty)$이고, $B$는 $n \times n$ 실행렬이며, 모든 $(t, x) \in I \times \mathbb{R}^n$에서 $F(t, x) = Bx$이다. 수치해는 $(t_0, \xi)$에서 시작하는 것이고, $0$ 이상인 모든 정수 $k$에서 정해진다.

1. (사다리꼴 방법의 오차) $I$가 구간, $F : I \times \mathbb{R}^n \to \mathbb{R}^n$이 연속이고 [[lipschitz-in-the-state-variable|상태 변수에 대하여 L-립시츠]]인 함수이며($0 \le L$), $hL < 2$라 하자. 걸음 $h$의 사다리꼴 방법이 정의되고, 그 증분함수는 상태 변수에 대하여 $\dfrac{L}{1 - hL/2}$-립시츠이다. $\varphi : I \to \mathbb{R}^n$이 $I$ 위에서 $x' = F(t, x)$의 해이고 [[k-times-continuously-differentiable-curve|3번 연속미분가능]]하며 실수 $M$이 모든 $t \in I$에서 $\lVert \varphi'''(t) \rVert \le M$을 만족하면, 모든 $t \in I^{[h]}$에서
   $$
   \lVert \tau(t) \rVert \le \frac{Mh^2}{12(1 - hL/2)}
   $$
   이다. $I = [a, b]$이고 $\varphi$가 3번 연속미분가능하며 자연수 $N_0$이 $h_{N_0}L \le 1$을 만족하면(그런 $N_0$이 있다), $N_0$부터 정해진 사다리꼴 방법의 $\varphi$에서의 차수는 적어도 $2$이고 이 방법은 $\varphi$로 [[convergence-of-one-step-methods|수렴한다]].
2. (선형 방정식의 한 걸음) 걸음 $h$의 방법이 정의되는 것은 정확히 $Q(hB)$가 [[invertible-matrix|가역]]일 때이다. 양함수 룽게–쿠타 방법에서는 $Q(hB) = I_n$이므로 언제나 정의된다. 정의될 때 수치해는
   $$
   X_k = \bigl( Q(hB)^{-1}P(hB) \bigr)^k \xi
   $$
   이다.
3. (고윳값으로 하는 판정)
   - (i) 방법이 정의되는 것은 정확히 $\iota(B)$의 모든 고윳값 $\lambda$에서 $Q(h\lambda) \ne 0$일 때이다. 이때 $\iota\bigl( Q(hB)^{-1}P(hB) \bigr)$의 고윳값 전체의 집합은 $\{R(h\lambda) : \lambda\text{는 } \iota(B)\text{의 고윳값}\}$이다.
   - (ii) 방법이 정의되고 모든 $\xi \in \mathbb{R}^n$에서 $k \to \infty$일 때 $\lVert X_k \rVert$가 $0$으로 수렴하는 것은 정확히, $\iota(B)$의 모든 고윳값 $\lambda$에서 $h\lambda \in \operatorname{AS}(R)$일 때이다.
   - (iii) 방법이 정의되고 $|R(h\lambda)| > 1$인 $\iota(B)$의 고윳값 $\lambda$가 있으면, $\lVert X_k \rVert$를 $k$번째 항으로 하는 수열이 유계가 아닌 $\xi \in \mathbb{R}^n$이 있다.
4. (스칼라 방정식 $z' = \lambda z$) $\lambda = \alpha + \beta i$($\alpha, \beta \in \mathbb{R}$)이고 $n = 2$,
   $$
   B_\lambda = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}
   $$
   라 하자. $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 $\varpi(x) = x_1 + x_2i$인 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]이다. 모든 $x \in \mathbb{R}^2$에서 $\varpi(B_\lambda x) = \lambda\varpi(x)$이고, $\iota(B_\lambda)$의 고윳값은 $\lambda$와 $\overline{\lambda}$뿐이다. $B = B_\lambda$에서 방법이 정의되는 것은 정확히 $Q(h\lambda) \ne 0$일 때이고, 이때
   $$
   \varpi(X_k) = R(h\lambda)^k\varpi(\xi)
   $$
   이다. $\xi \ne 0$이면, $\lVert X_k \rVert = |\varpi(X_k)|$가 $k \to \infty$일 때 $0$으로 수렴하는 것은 정확히 $h\lambda \in \operatorname{AS}(R)$일 때이다. $n = 1$이고 $B$의 성분이 실수 $\lambda$이며 $\xi = \eta e_1$이면, 방법은 정확히 $Q(h\lambda) \ne 0$일 때 정의되고 $X_k = R(h\lambda)^k\eta e_1$이다.
5. (세 방법의 영역) $z$는 복소수이다. $z \in \operatorname{AS}(R)$인 것은 정확히 $\overline{z} \in \operatorname{AS}(R)$일 때이고, $0 \notin \operatorname{AS}(R)$이다. $\operatorname{AS}(R)$은 오일러 방법에서 $\{z : |1 + z| < 1\}$, 후진 오일러 방법에서 $\{z : |1 - z| > 1\}$, 사다리꼴 방법에서 $\{z : \operatorname{Re} z < 0\}$이다.
6. (실수축과 허수축) 방정식 $x^3 + 4x^2 + 12x + 24 = 0$은 실수해를 정확히 하나 갖는다. 그것을 $-c$로 쓰면 $\tfrac{11}{4} < c < \tfrac{14}{5}$이다.
   - (i) 실수 $x$가 $\operatorname{AS}(R)$에 드는 것은 정확히, 오일러 방법과 중점 방법, 호인 방법에서는 $-2 < x < 0$일 때, 고전적 4단 방법에서는 $-c < x < 0$일 때, 후진 오일러 방법에서는 $x < 0$이거나 $x > 2$일 때, 사다리꼴 방법에서는 $x < 0$일 때이다. 양함수인 네 방법에서 $x < -2$(고전적 4단 방법에서는 $x < -c$)이면 $|R(x)| > 1$이다.
   - (ii) $y$가 $0$이 아닌 실수라 하자. $|R(iy)|^2$은 오일러 방법에서 $1 + y^2$, 중점 방법과 호인 방법에서 $1 + \tfrac{1}{4}y^4$, 고전적 4단 방법에서 $1 - \tfrac{1}{72}y^6 + \tfrac{1}{576}y^8$, 후진 오일러 방법에서 $\dfrac{1}{1 + y^2}$, 사다리꼴 방법에서 $1$이다. 따라서 $iy \in \operatorname{AS}(R)$인 것은 후진 오일러 방법에서는 언제나, 고전적 4단 방법에서는 정확히 $y^2 < 8$일 때이고, 나머지 네 방법에서는 그런 $y$가 없다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the norm $\lVert \cdot \rVert$. Increment functions, the set $I^{[h]}$, the grid points $t_k = t_0 + kh$, numerical solutions, the local truncation error $\tau$, one-step methods on $[a, b]$ and the order are those of the entry on one-step methods; Euler's method and the backward Euler method, and the explicit Runge–Kutta methods with their names, are those of their entries. Let $h$ be positive. The map $\iota : \mathbb{R} \to \mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers, $|\cdot|$ is the modulus, and $\iota(B)$ is the complex matrix obtained from a real matrix $B$; its eigenvalues are those over the field $\mathbb{C}$. For $f$ in the polynomial ring $\mathbb{R}[X]$ and a complex number $z$, $f(z)$ is the value at $z$ of the polynomial whose coefficients are carried over by $\iota$, and $f(A)$ for a real $n \times n$ matrix $A$ is the result of substituting $A$ into $f$.

**The trapezoidal method.** Let $I$ be an interval and $F : I \times \mathbb{R}^n \to \mathbb{R}^n$ a function. If for every $(t, x) \in I^{[h]} \times \mathbb{R}^n$ the equation
$$
\begin{aligned}
&Y = x \\
&\ + \frac{h}{2}\bigl( F(t, x) + F(t + h, Y) \bigr)
\end{aligned}
$$
for $Y$ has exactly one solution in $\mathbb{R}^n$, we say that the **trapezoidal method** with step size $h$ is defined. We then write $Y_{t,x}$ for the solution and define the increment function by $\Phi(t, x) = \tfrac{1}{2}\bigl( F(t, x) + F(t + h, Y_{t,x}) \bigr)$. It is also called the **Crank–Nicolson method**. It is not the trapezoidal rule for integrals.

**The function $R$ of a method.** To each one-step method below we assign $P, Q \in \mathbb{R}[X]$.

- An $s$-stage explicit Runge–Kutta method: $P$ is the polynomial in (3) of the entry on Runge–Kutta methods and $Q = 1$. Thus $P = 1 + X$ for Euler's method, $P = 1 + X + \tfrac{1}{2}X^2$ for the midpoint method and Heun's method, and $P = 1 + X + \tfrac{1}{2}X^2 + \tfrac{1}{6}X^3 + \tfrac{1}{24}X^4$ for the classical Runge–Kutta method.
- The backward Euler method: $P = 1$ and $Q = 1 - X$.
- The trapezoidal method: $P = 1 + \tfrac{1}{2}X$ and $Q = 1 - \tfrac{1}{2}X$.

The function $R$ defined by $R(z) = P(z)/Q(z)$ at the complex numbers $z$ with $Q(z) \ne 0$ is called **the function** $R$ **of the method**. It is not defined where $Q(z) = 0$.

**The region of absolute stability** of the method whose function is $R$ is the set
$$
\begin{aligned}
&\operatorname{AS}(R) = \\
&\quad \{z \in \mathbb{C} : Q(z) \ne 0,\ |R(z)| < 1\}.
\end{aligned}
$$

The following hold. In (2)–(4) we fix a method of one of the three kinds above, and $P$, $Q$, $R$ belong to it. Let $t_0$ be real, $I = [t_0, \infty)$, let $B$ be a real $n \times n$ matrix, and let $F(t, x) = Bx$ for all $(t, x) \in I \times \mathbb{R}^n$. Numerical solutions start from $(t_0, \xi)$ and are defined for all integers $k \ge 0$.

1. (Error of the trapezoidal method) Let $I$ be an interval, let $F : I \times \mathbb{R}^n \to \mathbb{R}^n$ be continuous and $L$-Lipschitz in the state variable ($0 \le L$), and let $hL < 2$. Then the trapezoidal method with step size $h$ is defined and its increment function is $\dfrac{L}{1 - hL/2}$-Lipschitz in the state variable. If $\varphi : I \to \mathbb{R}^n$ is a solution of $x' = F(t, x)$ on $I$ that is three times continuously differentiable, and $\lVert \varphi'''(t) \rVert \le M$ for all $t \in I$, then
   $$
   \lVert \tau(t) \rVert \le \frac{Mh^2}{12(1 - hL/2)}
   $$
   for all $t \in I^{[h]}$. If $I = [a, b]$, $\varphi$ is three times continuously differentiable and the natural number $N_0$ satisfies $h_{N_0}L \le 1$ (such $N_0$ exists), then the trapezoidal method defined from $N_0$ on has order at least $2$ at $\varphi$ and converges to $\varphi$.
2. (One step for a linear equation) The method with step size $h$ is defined if and only if $Q(hB)$ is invertible. For explicit Runge–Kutta methods $Q(hB) = I_n$, so they are always defined. When the method is defined, the numerical solution is
   $$
   X_k = \bigl( Q(hB)^{-1}P(hB) \bigr)^k \xi.
   $$
3. (Criterion by eigenvalues)
   - (i) The method is defined if and only if $Q(h\lambda) \ne 0$ for every eigenvalue $\lambda$ of $\iota(B)$. In that case the set of all eigenvalues of $\iota\bigl( Q(hB)^{-1}P(hB) \bigr)$ is $\{R(h\lambda) : \lambda \text{ is an eigenvalue of } \iota(B)\}$.
   - (ii) The method is defined and $\lVert X_k \rVert$ converges to $0$ as $k \to \infty$ for every $\xi \in \mathbb{R}^n$ if and only if $h\lambda \in \operatorname{AS}(R)$ for every eigenvalue $\lambda$ of $\iota(B)$.
   - (iii) If the method is defined and $\iota(B)$ has an eigenvalue $\lambda$ with $|R(h\lambda)| > 1$, then there is $\xi \in \mathbb{R}^n$ for which the sequence with $k$th term $\lVert X_k \rVert$ is unbounded.
4. (The scalar equation $z' = \lambda z$) Let $\lambda = \alpha + \beta i$ ($\alpha, \beta \in \mathbb{R}$), $n = 2$ and
   $$
   B_\lambda = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}.
   $$
   Let $\varpi : \mathbb{R}^2 \to \mathbb{C}$ be the map $\varpi(x) = x_1 + x_2i$. Then $\varpi(B_\lambda x) = \lambda\varpi(x)$ for all $x \in \mathbb{R}^2$, and the only eigenvalues of $\iota(B_\lambda)$ are $\lambda$ and $\overline{\lambda}$. For $B = B_\lambda$ the method is defined if and only if $Q(h\lambda) \ne 0$, and then
   $$
   \varpi(X_k) = R(h\lambda)^k\varpi(\xi).
   $$
   If $\xi \ne 0$, then $\lVert X_k \rVert = |\varpi(X_k)|$ converges to $0$ as $k \to \infty$ if and only if $h\lambda \in \operatorname{AS}(R)$. If $n = 1$, the entry of $B$ is the real number $\lambda$ and $\xi = \eta e_1$, then the method is defined if and only if $Q(h\lambda) \ne 0$, and $X_k = R(h\lambda)^k\eta e_1$.
5. (The regions of three methods) Let $z$ be a complex number. Then $z \in \operatorname{AS}(R)$ if and only if $\overline{z} \in \operatorname{AS}(R)$, and $0 \notin \operatorname{AS}(R)$. The set $\operatorname{AS}(R)$ is $\{z : |1 + z| < 1\}$ for Euler's method, $\{z : |1 - z| > 1\}$ for the backward Euler method, and $\{z : \operatorname{Re} z < 0\}$ for the trapezoidal method.
6. (The real and imaginary axes) The equation $x^3 + 4x^2 + 12x + 24 = 0$ has exactly one real solution. Writing it as $-c$, we have $\tfrac{11}{4} < c < \tfrac{14}{5}$.
   - (i) A real number $x$ belongs to $\operatorname{AS}(R)$ if and only if $-2 < x < 0$ for Euler's method, the midpoint method and Heun's method; $-c < x < 0$ for the classical Runge–Kutta method; $x < 0$ or $x > 2$ for the backward Euler method; and $x < 0$ for the trapezoidal method. For the four explicit methods, $|R(x)| > 1$ if $x < -2$ (if $x < -c$ for the classical Runge–Kutta method).
   - (ii) Let $y$ be a nonzero real number. Then $|R(iy)|^2$ is $1 + y^2$ for Euler's method, $1 + \tfrac{1}{4}y^4$ for the midpoint method and Heun's method, $1 - \tfrac{1}{72}y^6 + \tfrac{1}{576}y^8$ for the classical Runge–Kutta method, $\dfrac{1}{1 + y^2}$ for the backward Euler method, and $1$ for the trapezoidal method. Hence $iy \in \operatorname{AS}(R)$ always holds for the backward Euler method, holds exactly when $y^2 < 8$ for the classical Runge–Kutta method, and holds for no such $y$ for the other four methods.
:::

## 직관

해가 $0$으로 가는 방정식 $u' = -4u$에 걸음 $h = 1$의 오일러 방법을 쓰면 값이 걸음마다 $-3$배가 됩니다. [[convergence-of-one-step-methods|한 단계 방법의 수렴]]은 구간을 정해 놓고 걸음을 줄일 때의 이야기라서, 걸음을 정해 놓고 오래 갈 때 이런 일이 생기는지는 말해 주지 않습니다. 이 항목은 걸음 $h$를 그대로 두고 $k$를 키울 때 수치해가 $0$으로 가는지를 묻습니다.

모든 방정식에서 한꺼번에 답할 수는 없으므로 가장 간단한 $x' = Bx$를 시험대로 씁니다. 이 방정식에서는 세 종류의 방법이 모두 한 걸음마다 같은 행렬 $Q(hB)^{-1}P(hB)$를 곱합니다. 행렬의 거듭제곱이 $0$으로 가는지는 고윳값의 절댓값이 모두 $1$보다 작은지로 정해지고, 이 행렬의 고윳값은 $B$의 고윳값 $\lambda$를 $R(h\lambda)$로 옮긴 것입니다. 그래서 방법마다 $|R(z)| < 1$인 $z$를 복소평면에 한 번 표시해 두면, 방정식이 무엇이든 점 $h\lambda$들이 그 안에 있는지만 보면 됩니다. 걸음과 방정식이 곱 $h\lambda$로만 나타나는 것도 이 때문입니다.

$B$가 실행렬이어도 복소수인 고윳값을 보아야 합니다. 회전하는 해는 허수부가 $0$이 아닌 고윳값에서 나옵니다. (4)의 $B_\lambda$는 그런 $\lambda$ 하나를 실수 두 개로 적은 가장 작은 행렬입니다.

오일러 방법의 영역은 $-1$을 중심으로 하는 반지름 $1$인 열린 원판이고, 후진 오일러 방법의 영역은 $1$을 중심으로 하는 반지름 $1$인 닫힌 원판의 바깥입니다. 사다리꼴 방법의 영역은 허수축의 왼쪽 전체입니다. 참해가 $0$으로 가는 것이 정확히 고윳값의 실수부가 모두 음수일 때이므로([[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)), 세 영역 가운데 참해의 행동과 꼭 맞는 것은 사다리꼴 방법의 것입니다.

$x' = Bx$의 영벡터가 점근 안정이라는 말은 방정식의 성질이고, 절대 안정 영역은 방법의 성질입니다. 이름이 비슷하지만 뒤의 것에는 방정식도 걸음도 들어 있지 않습니다.

## 증명

:::idea
(1)은 [[euler-methods|오일러 방법과 후진 오일러 방법]]의 (4)로 한 걸음의 방정식을 풀고 같은 (4)의 둘째 부등식에 참값을 넣는다. (3)은 다항식에 행렬을 대입한 것이 가역이 아닌 때를 고윳값으로 가려내는 보조 사실 하나에서 나온다. 대각화할 수 없는 행렬에서도 핵이 불변 부분공간이라는 것만 쓰면 된다.
:::

:::hint
다항식 $f$와 복소 행렬 $A$에서 $f(A)$가 가역이 아니면 핵 $\{x : f(A)x = 0\}$에 $0$이 아닌 벡터가 있습니다. $A$가 이 핵을 핵 안으로 옮긴다는 것을 쓰면 무엇을 얻습니까?
:::

:::hint
$Q(hB)^{-1}P(hB)$의 고윳값 $\mu$를 찾으려면 $P - \mu Q$에 $hB$를 대입한 행렬이 언제 가역이 아닌지 보면 됩니다.
:::

:::hint
(6)의 고전적 4단 방법에서는 $R(x) > 0$임을 먼저 보이고, $R(x) - 1$을 $x$와 삼차식의 곱으로 적습니다.
:::

:::proof
**보조 사실.** $f \in \mathbb{C}[X]$이고 $A$가 $n \times n$ 복소 행렬이면, $f(A)$가 가역이 아닌 것은 정확히 $f(\mu) = 0$인 $A$의 고윳값 $\mu$가 있을 때이다. 여기서 $f(A)$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다.

먼저 $v \in \mathbb{C}^n$, $Av = \mu v$이면 귀납으로 모든 $k \ge 0$에서 $A^kv = \mu^kv$이므로 계수를 곱해 더하면 $f(A)v = f(\mu)v$이다. 따라서 $v \ne 0$이고 $f(\mu) = 0$이면 $f(A)v = 0$이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $f(A)$는 가역이 아니다.

거꾸로 $f(A)$가 가역이 아니라 하자. 같은 (4)에 의해 $E = \{v \in \mathbb{C}^n : f(A)v = 0\}$에 $0$이 아닌 원소가 있다. $E$는 [[matrices-and-linear-maps-over-a-field|선형사상]] $T_{f(A)} = f(T_A)$의 핵이고([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (8)의 (ii)), $f(T_A)$는 $T_A$와 교환하므로(같은 항목의 (4)의 (ii)) [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (1)의 (ii)에 의해 $E$는 $T_A$-불변이다. $E$는 유한차원이고 $\{0\}$이 아니므로 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 제한한 사상 $T_A|_E$는 고윳값 $\mu$를 갖는다. $\mu$에 속하는 고유벡터 $v \in E$는 $Av = \mu v$, $v \ne 0$을 만족하고, 앞 문단에 의해 $0 = f(A)v = f(\mu)v$이므로 $f(\mu) = 0$이다.

**(1).** $(t, x) \in I^{[h]} \times \mathbb{R}^n$을 정하고 $c = h/2$, $H(y) = F(t + h, y)$로 둔다. $H$는 $\lVert H(y) - H(z) \rVert \le L\lVert y - z \rVert$를 만족하고 $cL < 1$이다. 방정식은 $y = x + cF(t, x)$에 대한 $Y = y + cH(Y)$이므로 [[euler-methods|오일러 방법과 후진 오일러 방법]]의 (4)에 의해 해가 정확히 하나이고, 그 항목의 기호로 $Y_{t,x} = S(x + cF(t, x))$이다. 따라서 방법이 정의된다. $x, x' \in \mathbb{R}^n$이면 $x + cF(t, x)$와 $x' + cF(t, x')$의 차의 노름은 $(1 + cL)\lVert x - x' \rVert$ 이하이므로 같은 (4)의 첫째 부등식에서
$$
\begin{aligned}
&\lVert Y_{t,x} - Y_{t,x'} \rVert \\
&\quad \le \frac{1 + cL}{1 - cL}\lVert x - x' \rVert
\end{aligned}
$$
이고
$$
\begin{aligned}
&\lVert \Phi(t, x) - \Phi(t, x') \rVert \\
&\le \frac{L}{2}\Bigl( 1 + \frac{1 + cL}{1 - cL} \Bigr)\lVert x - x' \rVert \\
&= \frac{L}{1 - cL}\lVert x - x' \rVert
\end{aligned}
$$
이다.

이제 $\varphi$와 $M$이 가정과 같고 $x = \varphi(t)$라 하자. $Y_{t,x} = x + h\,\Phi(t, x)$이므로 $h\,\tau(t) = \varphi(t + h) - Y_{t,x}$이다. (4)의 둘째 부등식을 $y = x + cF(t, x)$, $z = \varphi(t + h)$에 쓰고 $F(t, \varphi(t)) = \varphi'(t)$, $F(t + h, \varphi(t + h)) = \varphi'(t + h)$를 넣으면
$$
h\lVert \tau(t) \rVert \le \frac{\lVert \gamma(h) \rVert}{1 - cL}
$$
이다. 여기서 $\gamma : [0, h] \to \mathbb{R}^n$은
$$
\begin{aligned}
\gamma(s) &= \varphi(t + s) - \varphi(t) \\
&\quad - \frac{s}{2}\bigl( \varphi'(t) + \varphi'(t + s) \bigr)
\end{aligned}
$$
이다. $\varphi$가 3번 연속미분가능하므로 $\gamma$는 2번 연속미분가능하고
$$
\begin{aligned}
\gamma'(s) &= \tfrac{1}{2}\bigl( \varphi'(t + s) - \varphi'(t) \bigr) \\
&\quad - \tfrac{s}{2}\varphi''(t + s), \\
\gamma''(s) &= -\tfrac{s}{2}\varphi'''(t + s)
\end{aligned}
$$
이다. $\gamma(0) = \gamma'(0) = 0$이고 $\lVert \gamma''(s) \rVert \le \tfrac{M}{2}s$이다. 같은 항목의 (1)을 $\gamma'$에 $j = 1$로, 다시 $\gamma$에 $j = 2$로 쓰면 $\lVert \gamma'(s) \rVert \le \tfrac{M}{4}s^2$, $\lVert \gamma(s) \rVert \le \tfrac{M}{12}s^3$이다. $s = h$를 넣고 $h$로 나누면 어림을 얻는다.

$I = [a, b]$라 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $(b - a)L \le N_0$인 자연수 $N_0$이 있고, 이때 $h_{N_0}L \le 1$이다. $N \ge N_0$이면 $h_NL \le 1$이고 $1 - h_NL/2 \ge \tfrac{1}{2}$이므로 증분함수는 $2L$-립시츠이다. $\varphi'''$은 연속이므로 $\lVert \varphi''' \rVert$는 [[closed-interval-is-compact|콤팩트한 구간]] $[a, b]$에서 최댓값 $M$을 갖고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]), 국소 절단오차의 노름은 $\tfrac{M}{6}h_N^2$ 이하이다. 따라서 차수는 적어도 $2$이고, [[one-step-method|한 단계 방법과 국소 절단오차]]의 (3)에 의해 방법은 적합하며, [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 (5)의 (ii)에 의해 $\varphi$로 수렴한다.

**(2).** $F$는 연속이고 $L = \lVert T_B \rVert_{\mathrm{op}}$로 상태 변수에 립시츠이다. 양함수 룽게–쿠타 방법은 언제나 정의되고, 수치해는 [[runge-kutta-methods|룽게–쿠타 방법]]의 (3)에 의해 $P(hB)^k\xi$이다. 후진 오일러 방법에서는 [[euler-methods|오일러 방법과 후진 오일러 방법]]의 (6)의 (ii)가 이 진술이다. 사다리꼴 방법에서 한 걸음의 방정식은
$$
Q(hB)Y = P(hB)x
$$
이다. $Q(hB)$가 가역이면 해는 $Q(hB)^{-1}P(hB)x$ 하나이다. 거꾸로 모든 $x$에서 해가 정확히 하나이면, $x = 0$일 때 $Q(hB)Y = 0$인 $Y$는 $0$뿐이므로 $Q(hB)$는 가역이다. 정의될 때 $x + h\,\Phi(t, x) = Y_{t,x} = Q(hB)^{-1}P(hB)x$이므로 귀납으로 수치해의 식을 얻는다.

**(3).** $A = \iota(B)$, $M = Q(hB)^{-1}P(hB)$로 둔다($M$은 $Q(hB)$가 가역일 때만 쓴다). $f \in \mathbb{R}[X]$의 계수를 $\iota$로 옮긴 다항식을 $f^\iota$로 쓴다. $\iota$는 성분마다 옮긴 행렬의 합, 스칼라배, 곱과 맞으므로([[matrix-over-a-ring|환 위의 행렬]]의 (6)의 (ii), [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (6)) $\iota(f(hB)) = f^\iota(hA)$이다. 또 $\mu$가 $hA$의 고윳값인 것은 정확히 $\mu = h\lambda$인 $A$의 고윳값 $\lambda$가 있을 때이다($h > 0$).

(i) 실행렬 $C$가 가역인 것은 정확히 $\iota(C)$가 가역일 때이다. $C$가 가역이면 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (6)에 의해 $\iota(C)$가 가역이고, $C$가 가역이 아니면 $Cx = 0$인 $x \ne 0$이 $\mathbb{R}^n$에 있어 $\iota(C)\iota(x) = 0$, $\iota(x) \ne 0$이기 때문이다. 따라서 $Q(hB)$가 가역인 것은 정확히 $Q^\iota(hA)$가 가역일 때이고, 보조 사실에 의해 정확히 $A$의 모든 고윳값 $\lambda$에서 $Q(h\lambda) \ne 0$일 때이다. (2)와 합치면 첫 문장을 얻는다.

방법이 정의된다고 하자. $\iota(M) = Q^\iota(hA)^{-1}P^\iota(hA)$이다. 복소수 $\mu$에 대하여
$$
\begin{aligned}
&Q^\iota(hA)\bigl( \iota(M) - \mu I_n \bigr) \\
&\quad = P^\iota(hA) - \mu Q^\iota(hA) \\
&\quad = (P^\iota - \mu Q^\iota)(hA)
\end{aligned}
$$
이고 $Q^\iota(hA)$가 가역이므로, $\iota(M) - \mu I_n$이 가역이 아닌 것은 정확히 오른쪽이 가역이 아닐 때이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)와 보조 사실에 의해, $\mu$가 $\iota(M)$의 고윳값인 것은 정확히 $P(h\lambda) = \mu Q(h\lambda)$, 곧 $\mu = R(h\lambda)$인 $A$의 고윳값 $\lambda$가 있을 때이다.

(ii), (iii) 방법이 정의될 때 $X_k = M^k\xi$이고, (i)에 의해 [[spectral-radius|스펙트럼 반지름]] $\operatorname{spr}(M)$은 $A$의 고윳값 $\lambda$에 걸친 $|R(h\lambda)|$ 가운데 가장 큰 수이다. [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 모든 $\xi$에서 $\lVert X_k \rVert$가 $0$으로 수렴하는 것은 정확히 $\operatorname{spr}(M) < 1$일 때이다. 이것은 $A$의 모든 고윳값에서 $|R(h\lambda)| < 1$이라는 말이고, (i)의 첫 문장과 합치면 (ii)이다. $|R(h\lambda)| > 1$인 $\lambda$가 있으면 $\operatorname{spr}(M) > 1$이므로 같은 항목의 (6)에 의해 (iii)이 성립한다.

**(4).** $B = B_\lambda$라 하자. $\varpi(Bx) = (\alpha x_1 - \beta x_2) + (\beta x_1 + \alpha x_2)i = \lambda\varpi(x)$이다. $\varpi$는 합과 실수배를 지키므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (2)) 귀납으로 $\varpi(B^kx) = \lambda^k\varpi(x)$이고, 모든 $f \in \mathbb{R}[X]$에서 $\varpi(f(hB)x) = f(h\lambda)\varpi(x)$이다.

고윳값을 구하자. $v = (1, -i)$, $w = (1, i)$로 두면 $\iota(B)v = \lambda v$, $\iota(B)w = \overline{\lambda}w$이므로 $\lambda$, $\overline{\lambda}$는 고윳값이다. 계산하면 $(\iota(B) - \alpha I_2)^2 = -\beta^2I_2$이므로, $\iota(B)u = \mu u$, $u \ne 0$이면 $(\mu - \alpha)^2u = -\beta^2u$이고 $(\mu - \lambda)(\mu - \overline{\lambda}) = (\mu - \alpha)^2 + \beta^2 = 0$이다. 고윳값은 이 둘뿐이다.

$Q$의 계수가 실수이므로 $Q(h\overline{\lambda}) = \overline{Q(h\lambda)}$이고, (3)의 (i)에 의해 방법이 정의되는 것은 정확히 $Q(h\lambda) \ne 0$일 때이다. 이때 $Q(hB)X_{k+1} = P(hB)X_k$에 $\varpi$를 쓰면 $Q(h\lambda)\varpi(X_{k+1}) = P(h\lambda)\varpi(X_k)$이므로 $\varpi(X_k) = R(h\lambda)^k\varpi(\xi)$이다. $\lVert X_k \rVert = |\varpi(X_k)| = |R(h\lambda)|^k\lVert \xi \rVert$이고(같은 항목의 (3)의 (i)), $\xi \ne 0$이면 이것이 $0$으로 수렴하는 것은 정확히 $|R(h\lambda)| < 1$일 때이다. $n = 1$일 때는 $Q(hB)$와 $P(hB)$가 성분이 $Q(h\lambda)$, $P(h\lambda)$인 $1 \times 1$ 행렬이므로 (2)에서 나온다.

**(5).** $P$, $Q$의 계수가 실수이므로 $R(\overline{z}) = \overline{R(z)}$이고($Q(z) \ne 0$인 것과 $Q(\overline{z}) \ne 0$인 것은 같다) 첫 문장이 나온다. 세 종류 모두 $P(0) = Q(0) = 1$이므로 $R(0) = 1$이고 $0 \notin \operatorname{AS}(R)$이다. 오일러 방법의 영역은 정의 그대로이다. 후진 오일러 방법에서 $|R(z)| = |1 - z|^{-1}$은 $z \ne 1$에서 정해지고 $1$보다 작은 것은 정확히 $|1 - z| > 1$일 때이다. $z = 1$은 이 조건을 만족하지 않는다. 사다리꼴 방법에서는
$$
\begin{aligned}
\bigl| 1 \pm \tfrac{z}{2} \bigr|^2 &= 1 \pm \operatorname{Re} z \\
&\quad + \tfrac{1}{4}|z|^2
\end{aligned}
$$
(복호동순)이므로 $|P(z)|^2 - |Q(z)|^2 = 2\operatorname{Re} z$이다. $\operatorname{Re} z < 0$이면 $|Q(z)| > |P(z)| \ge 0$이므로 $Q(z) \ne 0$이고 $|R(z)| < 1$이다. 거꾸로 $Q(z) \ne 0$, $|R(z)| < 1$이면 $|P(z)| < |Q(z)|$이므로 $\operatorname{Re} z < 0$이다.

**(6).** 삼차식 $g(x) = x^3 + 4x^2 + 12x + 24$의 [[derivative-rules|도함수]]는
$$
\begin{aligned}
g'(x) &= 3x^2 + 8x + 12 \\
&= 3\bigl( x + \tfrac{4}{3} \bigr)^2 + \tfrac{20}{3} > 0
\end{aligned}
$$
이므로 $g$는 순증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)). $g\bigl( -\tfrac{14}{5} \bigr) = -\tfrac{24}{125} < 0$, $g\bigl( -\tfrac{11}{4} \bigr) = \tfrac{29}{64} > 0$이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 근이 $-\tfrac{14}{5}$와 $-\tfrac{11}{4}$ 사이에 있고, 순증가이므로 하나뿐이다.

(i) 오일러 방법에서 $|1 + x| < 1$은 $-2 < x < 0$과 같고, $x < -2$이면 $|1 + x| > 1$이다. 중점 방법과 호인 방법에서는 $R(x) = \tfrac{1}{2}\bigl( (x + 1)^2 + 1 \bigr) > 0$이므로 $|R(x)| < 1$은 $(x + 1)^2 < 1$, 곧 $-2 < x < 0$과 같고, $x < -2$이면 $R(x) > 1$이다. 고전적 4단 방법에서는
$$
\begin{aligned}
&24R(x) = (x^2 + 2x)^2 \\
&\quad + 8\bigl( x + \tfrac{3}{2} \bigr)^2 + 6 > 0, \\
&24\bigl( R(x) - 1 \bigr) = x\,g(x)
\end{aligned}
$$
이다. 따라서 $|R(x)| < 1$은 $x\,g(x) < 0$과 같다. $g(x)$는 $x > -c$에서 양수, $x < -c$에서 음수이므로 이것은 $-c < x < 0$과 같고, $x < -c$이면 $x\,g(x) > 0$, 곧 $R(x) > 1$이다. 나머지 두 방법은 (5)에서 나온다. $|1 - x| > 1$은 $x < 0$이거나 $x > 2$인 것과 같다.

(ii) $z = iy$를 넣으면 오일러 방법에서 $|1 + iy|^2 = 1 + y^2$이다. 중점 방법과 호인 방법에서
$$
\bigl( 1 - \tfrac{1}{2}y^2 \bigr)^2 + y^2 = 1 + \tfrac{1}{4}y^4
$$
이고, 고전적 4단 방법에서
$$
\begin{aligned}
&\bigl( 1 - \tfrac{1}{2}y^2 + \tfrac{1}{24}y^4 \bigr)^2 \\
&\quad + \bigl( y - \tfrac{1}{6}y^3 \bigr)^2 \\
&= 1 - \tfrac{1}{72}y^6 + \tfrac{1}{576}y^8
\end{aligned}
$$
이다. 마지막 식이 $1$보다 작은 것은 정확히 $\tfrac{1}{576}y^6(y^2 - 8) < 0$, 곧 $y^2 < 8$일 때이다. 후진 오일러 방법에서는 $|1 - iy|^{-2} = (1 + y^2)^{-1} < 1$이고, 사다리꼴 방법에서는 $|1 + \tfrac{1}{2}iy| = |1 - \tfrac{1}{2}iy|$이므로 $1$이다.
:::

## 예시와 반례

:::example[회전하는 방정식의 세 수치해]
$B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이면 $x' = Bx$의 해는 원점과의 거리를 그대로 두고 돕니다. $B = B_\lambda$, $\lambda = -i$이므로 (4)와 (6)의 (ii)에 의해 $\lVert X_k \rVert = |R(-ih)|^k\lVert \xi \rVert$입니다. 오일러 방법에서는 $(1 + h^2)^{k/2}\lVert \xi \rVert$로 커지고, 후진 오일러 방법에서는 $(1 + h^2)^{-k/2}\lVert \xi \rVert$로 $0$으로 가며, 사다리꼴 방법에서는 $\lVert \xi \rVert$ 그대로입니다. $h = 0.1$로 $100$걸음을 가면 앞의 둘은 각각 처음의 약 $1.645$배와 약 $0.608$배입니다. 고전적 4단 방법의 수치해는 $h < 2\sqrt{2}$이면 $0$으로 갑니다.
:::

:::example[고윳값의 절댓값이 1 일 때의 두 행렬]
$|R(h\lambda)| = 1$인 고윳값이 있으면 (3)의 (ii)에 의해 $0$으로 가지 않는 수치해가 있지만, 그 크기는 $R(h\lambda)$만으로 정해지지 않습니다. $B = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix}$에 $h = 2$인 오일러 방법을 쓰면 $R(-2) = -1$이고
$$
(I_2 + 2B)^k = (-1)^k\begin{pmatrix} 1 & -2k \\ 0 & 1 \end{pmatrix}
$$
이므로 $e_2$에서 시작한 수치해는 유계가 아닙니다. 고윳값이 같은 대각행렬 $-I_2$에서는 $X_k = (-1)^k\xi$라 유계입니다. 앞의 $B$는 대각화할 수 없지만 (3)의 판정은 그대로 쓸 수 있습니다. $h = 1$이면 $R(-1) = 0$이고, $(I_2 + B)^2 = O$이므로 모든 수치해가 두 걸음 뒤에 $0$입니다.
:::

:::counterexample[해는 커지는데 0 으로 가는 수치해]
$u' = u$, $u(0) = 1$의 해 $\exp(t)$는 한없이 커집니다. $h = 3$인 후진 오일러 방법에서는 $R(3) = (1 - 3)^{-1} = -\tfrac{1}{2}$이므로 수치해 $\bigl( -\tfrac{1}{2} \bigr)^k$은 $0$으로 갑니다. 절대 안정 영역에 든다는 것은 수치해가 $0$으로 간다는 뜻일 뿐이고, 해도 그렇다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[$u' = -20u$에 고전적 4단 방법을 쓸 때 수치해가 $0$으로 가는 걸음 $h$는 어디까지인가?]
(6)의 (i)에 의해 정확히 $20h < c$일 때입니다. $\tfrac{11}{4} < c < \tfrac{14}{5}$이므로 $h \le \tfrac{11}{80} = 0.1375$이면 $0$으로 가고, $h \ge \tfrac{7}{50} = 0.14$이면 $R(-20h) > 1$이어서 $u_0 \ne 0$인 수치해는 유계가 아닙니다. 오일러 방법에서는 $h < \tfrac{1}{10}$이어야 합니다.
:::

:::check[$h\lambda$가 절대 안정 영역에 들면 수치해가 참해에 가까운가?]
그렇지 않습니다. $u' = -u$, $u(0) = 1$에 $h = 1$인 오일러 방법을 쓰면 $h\lambda = -1$은 영역의 한가운데에 있지만, 첫 걸음의 값은 $0$이고 참값은 $\exp(-1) \approx 0.368$입니다. 이 집합은 수치해가 $k \to \infty$에서 $0$으로 가는지만 가립니다. 오차는 [[convergence-of-one-step-methods|한 단계 방법의 수렴]]의 어림처럼 따로 재어야 합니다.
:::
