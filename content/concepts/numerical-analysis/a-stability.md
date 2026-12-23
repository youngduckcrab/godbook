---
title: A-안정한 방법과 경직된 방정식
title_en: A-Stable Methods and Stiff Equations
aliases: [A-안정, A-안정성, 경직, 경직된 방정식, 뻣뻣한 방정식, A-stability, A-stable method, stiffness, stiff equation]
kind: theorem
field: numerical-analysis
msc: ["65L20", "65L04"]
level: undergrad
summary: "절대 안정 영역이 허수축의 왼쪽을 모두 품는 방법을 A-안정하다고 하고, 이것이 해가 모두 0 으로 가는 모든 선형 방정식에서 걸음의 크기에 상관없이 수치해도 0 으로 간다는 말과 같음을 증명한다. 양함수 룽게–쿠타 방법은 어느 것도 A-안정하지 않고, 후진 오일러 방법과 사다리꼴 방법은 A-안정하다. 고윳값이 모두 음수인 대칭행렬에서 양함수 방법이 쓸 수 있는 걸음의 한계를 가장 작은 고윳값으로 적고, 후진 오일러 방법과 사다리꼴 방법에서 수치해의 노름이 커지지 않는 조건을 준다."
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, mathematical-induction, power-of-a-real-number, exponential-function, limit-of-sequence, maximum-of-finite-set, complex-number, complex-field, modulus-of-complex-number, complex-polynomial-function, growth-of-complex-polynomial, finite-sums-in-a-ring, polynomial-ring, real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, matrix, matrix-vector-product, matrix-product, invertible-matrix, matrix-over-a-ring, invertible-matrix-over-a-field, eigenvalue-over-a-field, eigenvalues-of-complexified-real-matrix, self-adjoint-map, spectral-radius, stability-of-linear-systems, one-step-method, convergence-of-one-step-methods, euler-methods, runge-kutta-methods, absolute-stability-region]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Absolute stability, notes/mainmatter/odes.typ:1093-1132, 1201-1208; Stiff differential equations, notes/mainmatter/odes.typ:1239-1303"
    checked: original
    note: "A-안정의 정의(절대 안정 영역이 왼쪽 반평면을 품는다)와, 후진 오일러 방법은 A-안정하고 오일러 방법은 그렇지 않다는 말이 있다. 출처는 경직을 'not a precisely defined concept' 라고 적고 시간 규모가 크게 다른 방정식을 가리키는 말로 쓴다. 예로는 x′ = −α(x − sin t) + cos t 를 들어 오일러 방법에는 Δ < 2/α 가 필요하다고 설명한다. 출처의 1279 행은 이 방정식에서 ∂ₓf = α 라고 적는데, 부호가 빠진 것으로 ∂ₓf = −α 이다. 직관의 경직에 관한 문단은 이 대목을 따른다."
  - ref: dionne-numerical-analysis
    loc: "Absolute Stability and A-Stability, init_value_probl.tex:5935-5956, 6192-6203; Multistep Methods, init_value_probl.tex:6851-6930; Stiff Systems and Stability, init_value_probl.tex:7196-7410"
    checked: original
    note: "'No explicit Runge-Kutta method is A-stable' 의 증명은 차수가 1 이상인 다항식이 왼쪽 반평면에서 유계가 아니라는 것과 상수이면 r(0) = 1 이라는 것으로 하고, (2)의 증명이 같은 길을 음의 실수축에서 간다. 7228-7309 행의 예는 고윳값이 −λ 와 −0.1 인 2 × 2 행렬에서, 해가 천천히 변하는 고유벡터에서 시작해도 오일러 방법의 걸음이 큰 λ 에 묶인다는 것을 보인다. 예시 '천천히 변하는 해와 빨리 사라지는 성분'은 같은 현상을 다른 대칭행렬로 셈한 것이다. 7330-7410 행은 같은 연립 방정식에 사다리꼴 방법을 쓰면 h 에 제한이 없다는 것을 보이고, (3)과 관계가 있다. 출처는 A-안정한 사다리꼴 방법도 계수가 시각에 따라 변하는 방정식에서는 모든 걸음을 쓸 수 있는 것이 아니라고 적는다(6906-6930 행)."
  - ref: lebl-diffyqs
    loc: "1.7절 Numerical methods: Euler's method (p.60)"
    checked: original
    note: "걸음을 아주 작게 해야만 값이 안정되는 문제를 stiff 라 부르기도 한다고 적는다. 직관의 경직에 관한 문단과 관계가 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 세 종류의 방법(양함수 룽게–쿠타 방법, 후진 오일러 방법, 사다리꼴 방법), 방법의 다항식 $P$, $Q$와 함수 $R$, 절대 안정 영역 $\operatorname{AS}(R)$, 실행렬 $B$를 복소수로 옮긴 행렬 $\iota(B)$와 그 고윳값은 [[absolute-stability-region|절대 안정 영역]]의 것이다. $h$는 양수이다. $B$가 $n \times n$ 실행렬일 때 "$x' = Bx$의 수치해"는 실수 $t_0$에 대한 구간 $[t_0, \infty)$에서 $F(t, x) = Bx$로 정한 방정식의, $(t_0, \xi)$에서 시작하는 수치해 $X$를 말한다($\xi \in \mathbb{R}^n$). "모든 수치해가 $0$으로 간다"는 모든 $\xi$에서 $k \to \infty$일 때 $\lVert X_k \rVert$가 $0$으로 수렴한다는 뜻이다.

**A-안정.** 세 종류의 방법 가운데 하나의 함수가 $R$이라 하자. 이 방법이 **A-안정하다**(A-stable)는 것은 정확히 $\operatorname{Re} z < 0$인 모든 복소수 $z$가 $\operatorname{AS}(R)$에 들 때이다. 이것은 방법에 대한 말이고, 방정식의 평형점이 점근 안정이라는 말([[stability-of-linear-systems|선형 연립 방정식의 점근 안정]])과 다르다.

다음이 성립한다.

1. (방정식으로 쓴 A-안정) 다음 둘은 서로 같은 말이다.
   - (가) 방법이 A-안정하다.
   - (나) 모든 자연수 $n$과, $\iota(B)$의 모든 고윳값의 실수부가 음수인 모든 $n \times n$ 실행렬 $B$와, 모든 양수 $h$에서, 걸음 $h$의 방법이 $x' = Bx$에서 정의되고 모든 수치해가 $0$으로 간다.

   (나)에서 $n = 2$인 경우만 요구해도 같은 말이다. (나)의 $B$에 대한 조건은 $x' = Bx$의 $\mathbb{R}$ 위의 모든 해가 $t \to \infty$에서 $0$으로 수렴한다는 것과 같다.
2. (어느 방법이 A-안정한가) 양함수 룽게–쿠타 방법은 어느 것도 A-안정하지 않다. 후진 오일러 방법과 사다리꼴 방법은 A-안정하다.
3. (대칭행렬에서 걸음의 한계) $B$가 $n \times n$ [[self-adjoint-map|대칭행렬]]이고 고윳값이 모두 음수라 하자. 가장 작은 고윳값을 $-K$로 쓴다($K > 0$). 오일러 방법과 중점 방법, 호인 방법에서는 $\sigma = 2$로, 고전적 4단 룽게–쿠타 방법에서는 [[absolute-stability-region|절대 안정 영역]]의 (6)의 수로 $\sigma = c$로 둔다.
   - (i) 이 네 방법에서 모든 수치해가 $0$으로 가는 것은 정확히 $h < \sigma/K$일 때이다. $h > \sigma/K$이면 유계가 아닌 수치해가 있다.
   - (ii) 후진 오일러 방법과 사다리꼴 방법은 모든 $h$에서 정의되고 모든 수치해가 $0$으로 간다.
4. (노름이 커지지 않는 조건) $B$가 $n \times n$ 실행렬이고 모든 $x \in \mathbb{R}^n$에서 $\langle Bx, x \rangle \le 0$이라 하자. $B$는 대칭이 아니어도 된다. 모든 양수 $h$에서 후진 오일러 방법과 사다리꼴 방법이 정의되고, 수치해 $X$는 $0$ 이상인 모든 정수 $k$에서
   $$
   \lVert X_{k+1} \rVert \le \lVert X_k \rVert
   $$
   이다. 따라서 $X$와 $X'$이 같은 걸음의 두 수치해이면 모든 $k$에서 $\lVert X_k - X'_k \rVert \le \lVert X_0 - X'_0 \rVert$이다.
5. (음의 실수축에서의 비교) $x$가 음수이면 후진 오일러 방법의 $R$은
   $$
   0 < R(x) < \frac{1}{|x|}
   $$
   이고, 사다리꼴 방법의 $R$은
   $$
   R(x) = -1 + \frac{4}{2 + |x|}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$. The three kinds of methods (explicit Runge–Kutta methods, the backward Euler method, the trapezoidal method), the polynomials $P$, $Q$ and the function $R$ of a method, the region of absolute stability $\operatorname{AS}(R)$, and the complex matrix $\iota(B)$ obtained from a real matrix $B$ with its eigenvalues are those of the entry on regions of absolute stability. Let $h$ be positive. For a real $n \times n$ matrix $B$, "a numerical solution of $x' = Bx$" means a numerical solution $X$ starting from $(t_0, \xi)$ of the equation given by $F(t, x) = Bx$ on the interval $[t_0, \infty)$ for a real number $t_0$ ($\xi \in \mathbb{R}^n$). "All numerical solutions tend to $0$" means that $\lVert X_k \rVert$ converges to $0$ as $k \to \infty$ for every $\xi$.

**A-stability.** Let $R$ be the function of a method of one of the three kinds. The method is **A-stable** if and only if every complex number $z$ with $\operatorname{Re} z < 0$ belongs to $\operatorname{AS}(R)$. This is a statement about the method, and differs from saying that an equilibrium of an equation is asymptotically stable.

The following hold.

1. (A-stability in terms of equations) The following two statements are equivalent.
   - (a) The method is A-stable.
   - (b) For every natural number $n$, every real $n \times n$ matrix $B$ such that all eigenvalues of $\iota(B)$ have negative real part, and every positive $h$, the method with step size $h$ is defined for $x' = Bx$ and all numerical solutions tend to $0$.

   Requiring (b) only for $n = 2$ gives an equivalent statement. The condition on $B$ in (b) is equivalent to saying that every solution of $x' = Bx$ on $\mathbb{R}$ converges to $0$ as $t \to \infty$.
2. (Which methods are A-stable) No explicit Runge–Kutta method is A-stable. The backward Euler method and the trapezoidal method are A-stable.
3. (The step-size limit for symmetric matrices) Let $B$ be a symmetric $n \times n$ matrix all of whose eigenvalues are negative, and write $-K$ for the smallest eigenvalue ($K > 0$). Put $\sigma = 2$ for Euler's method, the midpoint method and Heun's method, and $\sigma = c$, the number in (6) of the entry on regions of absolute stability, for the classical Runge–Kutta method.
   - (i) For these four methods, all numerical solutions tend to $0$ if and only if $h < \sigma/K$. If $h > \sigma/K$, there is an unbounded numerical solution.
   - (ii) The backward Euler method and the trapezoidal method are defined for every $h$, and all numerical solutions tend to $0$.
4. (A condition under which the norm does not grow) Let $B$ be a real $n \times n$ matrix with $\langle Bx, x \rangle \le 0$ for all $x \in \mathbb{R}^n$. The matrix $B$ need not be symmetric. For every positive $h$ the backward Euler method and the trapezoidal method are defined, and a numerical solution $X$ satisfies
   $$
   \lVert X_{k+1} \rVert \le \lVert X_k \rVert
   $$
   for all integers $k \ge 0$. Hence if $X$ and $X'$ are two numerical solutions with the same step size, then $\lVert X_k - X'_k \rVert \le \lVert X_0 - X'_0 \rVert$ for all $k$.
5. (Comparison on the negative real axis) Let $x$ be negative. For the backward Euler method,
   $$
   0 < R(x) < \frac{1}{|x|},
   $$
   and for the trapezoidal method,
   $$
   R(x) = -1 + \frac{4}{2 + |x|}.
   $$
:::

## 직관

오일러 방법의 절대 안정 영역은 반지름이 $1$인 원판이라서, 음수인 고윳값 $\lambda$의 절댓값이 크면 $h\lambda$를 그 안에 넣기 위해 걸음 $h$를 줄여야 합니다. $\lambda$가 해의 눈에 띄는 움직임과 상관이 없어도 마찬가지입니다. 고윳값이 $-2$와 $-100$인 행렬을 생각하면, $-100$에 속하는 성분은 곧 사라지고 해는 $-2$에 속하는 성분처럼 천천히 변합니다. 그런데도 오일러 방법의 걸음은 $100$이 정합니다. (3)이 이것을 부등식으로 적은 것입니다.

이런 방정식을 흔히 **경직되었다**(stiff)고 부릅니다. 시간 규모가 크게 다른 움직임이 섞여 있어서, 해를 그리는 데 필요한 것보다 훨씬 작은 걸음을 양함수 방법이 요구하는 방정식을 가리키는 말입니다. 이 말에는 널리 합의된 정의가 없으므로 이 강의에서도 정의하지 않고, 정리는 (3)처럼 고윳값에 대한 조건으로 적습니다.

A-안정은 이런 걸음의 제한이 전혀 없다는 성질입니다. 후진 오일러 방법과 사다리꼴 방법이 이것을 만족하고, 대가로 걸음마다 연립방정식을 풉니다. 양함수 룽게–쿠타 방법은 단을 아무리 늘려도 A-안정해지지 않습니다. 이 방법의 $R$은 다항식이고, 상수가 아닌 다항식은 음의 실수축을 따라가면 절댓값이 한없이 커지기 때문입니다. A-안정한 두 방법의 $R$은 분모가 있는 분수입니다.

두 방법의 차이는 (5)에 있습니다. $x$가 음수이고 절댓값이 크면 후진 오일러 방법의 $R(x)$는 $0$에 가깝고 사다리꼴 방법의 $R(x)$는 $-1$에 가깝습니다. 뒤의 방법에서 빨리 사라져야 할 성분은 부호를 바꾸며 천천히 줄어듭니다.

(4)는 고윳값이 아니라 내적으로 적은 조건입니다. $\langle Bx, x \rangle \le 0$이면 $x' = Bx$의 해는 $\lVert x \rVert^2$의 도함수가 $2\langle Bx, x \rangle \le 0$이어서 원점에서 멀어지지 않습니다. 두 방법은 이 성질을 걸음마다 그대로 물려받습니다.

## 증명

:::idea
(1)과 (3)은 [[absolute-stability-region|절대 안정 영역]]의 (3)과 (4)를 옮겨 적은 것이다. (2)의 앞부분은 상수가 아닌 다항식의 절댓값이 한없이 커진다는 것에서 나온다. (4)는 한 걸음의 방정식 양쪽의 노름을 제곱해 견준다.
:::

:::hint
A-안정하지 않으면 $\operatorname{Re} z < 0$이고 $z \notin \operatorname{AS}(R)$인 $z$가 있습니다. 이 $z$를 고윳값으로 갖는 $2 \times 2$ 실행렬은 무엇입니까?
:::

:::hint
(4)에서 후진 오일러 방법의 한 걸음은 $x = y - hBy$입니다. $\lVert x \rVert^2$을 $y$로 전개해 보세요.
:::

:::proof
**(1).** (가)를 가정하고 $B$, $h$가 (나)와 같다고 하자. $\iota(B)$의 고윳값 $\lambda$마다 $\operatorname{Re}(h\lambda) = h\operatorname{Re}\lambda < 0$이므로 $h\lambda \in \operatorname{AS}(R)$이고, [[absolute-stability-region|절대 안정 영역]]의 (3)의 (ii)에 의해 (나)가 성립한다.

이제 (나)가 $n = 2$에서 성립한다고 하고 $\operatorname{Re} z < 0$이라 하자. 같은 항목의 (4)의 행렬 $B_z$를 생각하면 $\iota(B_z)$의 고윳값은 $z$와 $\overline{z}$뿐이고 실수부가 모두 음수이다. 걸음 $h = 1$의 방법이 $x' = B_zx$에서 정의되고 모든 수치해가 $0$으로 가므로, 같은 (3)의 (ii)에 의해 $z \in \operatorname{AS}(R)$이다. 곧 (가)가 성립한다.

마지막 문장은 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)의 (i)과 (iii)이 같은 말이라는 것이다. $B$의 특성다항식의 복소수 근은 $\iota(B)$의 고윳값이다([[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)).

**(2).** 양함수 룽게–쿠타 방법에서 $R = P$는 실계수 다항식이고 $P(0) = 1$이다. $P$가 상수이면 모든 $z$에서 $R(z) = 1$이므로 $\operatorname{AS}(R)$은 공집합이고 A-안정하지 않다. $P$가 상수가 아니면, $P$의 계수로 만든 [[complex-polynomial-function|복소 다항함수]]는 $d \ge 1$, $a_d \ne 0$인 표현 $\sum_{k=0}^{d} a_kz^k$를 가지므로 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (1)의 (iii)을 $M = 1$에 쓰면, 실수 $\rho \ge 1$이 있어 $|z| \ge \rho$인 모든 복소수에서 $|P(z)| \ge 1$이다. $z = -\rho$는 실수부가 음수이고 $\operatorname{AS}(R)$에 들지 않는다.

$\operatorname{Re} z < 0$이면 $|1 - z| \ge \operatorname{Re}(1 - z) = 1 - \operatorname{Re} z > 1$이므로 [[absolute-stability-region|절대 안정 영역]]의 (5)에 의해 후진 오일러 방법은 A-안정하다. 사다리꼴 방법은 같은 (5)에서 바로 나온다.

**(3).** $B$가 대칭이므로 $\iota(B)$의 고윳값은 $B$의 고윳값을 옮긴 것뿐이다([[spectral-radius|스펙트럼 반지름]]의 (4)의 (ii)). 이들은 $-K$ 이상인 음수이고 $-K$가 그 가운데 하나이다.

(i) [[absolute-stability-region|절대 안정 영역]]의 (6)의 (i)에 의해 실수 $x$가 $\operatorname{AS}(R)$에 드는 것은 정확히 $-\sigma < x < 0$일 때이다. 모든 고윳값 $\lambda$에서 $-\sigma < h\lambda < 0$인 것은 정확히 $hK < \sigma$일 때이므로 같은 항목의 (3)의 (ii)에서 첫 문장이 나온다. $hK > \sigma$이면 $|R(-hK)| > 1$이므로 같은 (3)의 (iii)에서 둘째 문장이 나온다.

(ii) (2)에 의해 두 방법은 A-안정하고 고윳값이 모두 음수이므로 (1)의 (나)에서 나온다.

**(4).** $a > 0$이고 $y \in \mathbb{R}^n$이 $y - aBy = 0$을 만족하면 $\lVert y \rVert^2 = a\langle By, y \rangle \le 0$이므로 $y = 0$이다. 따라서 $I_n - aB$는 [[invertible-matrix-over-a-field|가역]]이다(그 항목의 (4)). $a = h$와 $a = h/2$로 쓰면 $Q(hB)$가 가역이므로 [[absolute-stability-region|절대 안정 영역]]의 (2)에 의해 두 방법이 정의된다.

$x = X_k$, $y = X_{k+1}$로 둔다. 후진 오일러 방법에서는 $x = y - hBy$이므로
$$
\begin{aligned}
\lVert x \rVert^2 &= \lVert y \rVert^2 - 2h\langle By, y \rangle \\
&\quad + h^2\lVert By \rVert^2 \ge \lVert y \rVert^2
\end{aligned}
$$
이다. 사다리꼴 방법에서는 $y - x = \tfrac{h}{2}B(x + y)$이다. $w = x + y$로 두면
$$
\begin{aligned}
&\lVert y \rVert^2 - \lVert x \rVert^2 \\
&\quad = \langle y - x, y + x \rangle \\
&\quad = \tfrac{h}{2}\langle Bw, w \rangle \le 0
\end{aligned}
$$
이다. 방정식이 선형이므로 [[absolute-stability-region|절대 안정 영역]]의 (2)의 식에 의해 $X_k - X'_k$는 $\xi - \xi'$에서 시작하는 수치해이고, 앞의 부등식을 되풀이하면 마지막 문장을 얻는다.

**(5).** $x < 0$이면 $1 - x = 1 + |x| > |x| > 0$이므로 $0 < R(x) = (1 - x)^{-1} < |x|^{-1}$이다. 사다리꼴 방법에서는
$$
\begin{aligned}
R(x) + 1 &= \frac{(1 + x/2) + (1 - x/2)}{1 - x/2} \\
&= \frac{4}{2 - x}
\end{aligned}
$$
이고 $2 - x = 2 + |x|$이다.
:::

## 예시와 반례

:::example[천천히 변하는 해와 빨리 사라지는 성분]
$B = \begin{pmatrix} -51 & 49 \\ 49 & -51 \end{pmatrix}$은 대칭이고 $(1, 1)$이 고윳값 $-2$에, $(1, -1)$이 고윳값 $-100$에 속하는 고유벡터입니다. $\xi = (1, 1) + 10^{-6}(1, -1)$에서 시작하면 $t = 1$에서의 참해는 $\exp(-2)(1, 1) \approx (0.1353, 0.1353)$과 소수 넷째 자리까지 같습니다. $h = \tfrac{1}{40}$로 $40$걸음을 가면 한 걸음에 두 성분에 곱하는 수는 다음과 같습니다.

| 방법 | $(1, 1)$ 성분 | $(1, -1)$ 성분 |
|---|---|---|
| 오일러 | $0.95$ | $-1.5$ |
| 후진 오일러 | $20/21$ | $2/7$ |
| 사다리꼴 | $39/41$ | $-1/9$ |

오일러 방법에서는 $10^{-6}$이던 둘째 성분이 $1.5^{40} \cdot 10^{-6} \approx 11.06$으로 자라 $X_{40} \approx (11.19, -10.93)$이 됩니다. 후진 오일러 방법은 두 성분이 모두 약 $0.1420$, 사다리꼴 방법은 약 $0.1353$입니다. (3)에 따르면 오일러 방법의 걸음은 $h < 2/100$이어야 합니다.
:::

:::counterexample[영역에 들지만 부호를 바꾸는 수치해]
$u' = -1000u$, $u(0) = 1$에 $h = 0.1$인 사다리꼴 방법을 쓰면 $R(-100) = -\tfrac{49}{51}$입니다. 수치해는 $0$으로 가지만 걸음마다 부호가 바뀌고, $20$걸음 뒤의 크기가 아직 약 $0.449$입니다. 참값은 $\exp(-2000)$입니다. 후진 오일러 방법에서는 한 걸음마다 $\tfrac{1}{101}$배가 됩니다. A-안정은 수치해가 결국 $0$으로 간다는 것만 보장합니다.
:::

:::counterexample[고윳값이 음수이지만 노름이 커지는 걸음]
$B = \begin{pmatrix} -1 & 10 \\ 0 & -1 \end{pmatrix}$의 고윳값은 $-1$뿐이므로 (1)에 의해 후진 오일러 방법의 모든 수치해가 $0$으로 갑니다. 그러나 $h = 1$로 $e_2 = (0, 1)$에서 시작하면 $X_1 = \bigl( \tfrac{5}{2}, \tfrac{1}{2} \bigr)$이고 노름이 $1$에서 약 $2.55$로 커집니다. $x = (1, 1)$에서 $\langle Bx, x \rangle = 8 > 0$이라 (4)의 조건을 만족하지 않습니다. 고윳값의 조건은 $k$가 클 때의 일을 말하고, 내적의 조건은 걸음마다의 일을 말합니다.
:::

## 확인 질문

:::check[(4)의 조건을 만족하는 방정식에서 모든 수치해가 $0$으로 가는가?]
그렇지 않습니다. $B = O$이면 조건은 등호로 성립하고 모든 수치해가 상수입니다. $B$가 $\langle Bx, x \rangle = 0$인 회전 행렬 $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$일 때도 사다리꼴 방법의 수치해는 노름이 그대로입니다. (4)는 커지지 않는다는 말이고, $0$으로 가는지는 고윳값으로 가립니다.
:::

:::check[고윳값이 $-1$과 $-10^4$인 대칭행렬에서 $t = 10$까지 가려 한다. 오일러 방법의 모든 수치해가 $0$으로 가게 하려면 걸음이 몇 번보다 많아야 하는가?]
(3)의 (i)에 의해 $h < 2 \cdot 10^{-4}$이어야 하고, 걸음 수 $10/h$는 $5 \cdot 10^4$보다 커야 합니다. 고전적 4단 방법에서도 $h < c \cdot 10^{-4}$, $c < \tfrac{14}{5}$이므로 걸음이 $3.5 \cdot 10^4$번을 넘어야 합니다. 후진 오일러 방법과 사다리꼴 방법에는 이런 제한이 없지만, 걸음마다 연립일차방정식을 풀어야 하고 오차 때문에 걸음을 줄여야 하는 것은 따로 따져야 합니다.
:::
