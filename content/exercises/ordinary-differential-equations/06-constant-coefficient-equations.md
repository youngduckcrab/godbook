---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "2.3절 Higher-order linear ODEs, 2.3.3소절 Exercises, 연습문제 2.3.3 (p.94) — 문제 '$y^{(4)} - 2y''' + 5y'' = 0$의 해 공간과 초깃값 문제'와 같은 종류($0$이 근인 고계 상수계수 방정식의 해 전체를 구하기)"
  - ref: lebl-diffyqs
    loc: "2.5절 Nonhomogeneous equations, 2.5.4소절 Exercises, 연습문제 2.5.3, 2.5.7 b) (p.110) — 문제 '$y'' - 2y' + y = 6t\\exp(t)$'와 같은 종류(특성다항식의 중근 $r$에 대하여 오른쪽에 $e^{rx}$가 있을 때 특수해를 구하기)"
  - ref: lebl-diffyqs
    loc: "2.5절 Nonhomogeneous equations, 2.5.4소절 Exercises, 연습문제 2.5.6 (p.110) — 문제 '$y''' - y' = 2 + \\exp(t)$'와 같은 종류(근과 겹치는 여러 오른쪽의 합에 대한 특수해의 꼴)"
  - ref: lebl-diffyqs
    loc: "8.2절 Stability and classification of isolated critical points, 8.2.4소절 Conservative equations (p.361) — 문제 '$y'' + b^2y = 0$의 해에서 바뀌지 않는 양'과 같은 발상(해를 따라 바뀌지 않는 에너지)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.7 Newton's equation in one dimension, 조화 진동자 $\\ddot{x} = -x$의 에너지 $E = \\dot{x}^2 + x^2$ (p.205) — 문제 '$y'' + b^2y = 0$의 해에서 바뀌지 않는 양'의 $b = 1$인 경우와 같은 양"
added: 2026-12-03
---

:::exercise[$y^{(4)} - 2y''' + 5y'' = 0$의 해 공간과 초깃값 문제]
$\mathbb{R}$ 위의 동차 방정식
$$
y^{(4)} - 2y''' + 5y'' = 0
$$
을 생각한다.

1. 특성다항식 $f$를 모닉 기약 다항식의 거듭제곱의 곱으로 나타내고, [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 (1)로 해 공간의 기저를 구하라.
2. $y(0) = 0$, $y'(0) = 0$, $y''(0) = 3$, $y'''(0) = 11$인 해를 구하라.
:::

:::solution
"상수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "일반해 (n)"은 [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 번호, "서로소 (n)"은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 번호이다. $I = \mathbb{R}$로 쓴다.

**1.** 특성다항식은 $f = X^4 - 2X^3 + 5X^2$이고, 전개하면
$$
f = X^2\bigl((X - 1)^2 + 2^2\bigr)
$$
이다. $g_1 = X - 0$, $g_2 = (X - 1)^2 + 2^2$, $e_1 = 2$, $e_2 = 1$로 둔다. [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (2)에 의해 $g_1$, $g_2$는 모닉 기약 다항식이고, 같은 항목의 (2)의 마지막 문장에 의해 $g_1 \ne g_2$이다. $g_2(0) = 5 \ne 0$이므로 서로소 (2)의 (iv)와 (i)에 의해 $X$와 $g_2$는 서로소이고, 서로소 (3)에 의해 $X^2$과 $g_2$도 서로소이다. 따라서 일반해의 머리말의 조건 (가), (나)가 성립한다.

$\mathcal{B}_1$은 $(p_0|_I)E_0$, $(p_1|_I)E_0$이고, 상수 (1)의 (iv), (v)에 의해 $E_0$과 $p_0|_I$는 값이 $1$인 상수함수이므로 이 둘은 $t$에서의 값이 각각 $1$, $t$인 함수이다. $\mathcal{B}_2$는 $E_1\cos_2$, $E_1\sin_2$이다. 일반해 (1)에 의해
$$
\begin{aligned}
&1,\quad t,\quad \exp(t)\cos(2t), \\
&\exp(t)\sin(2t)
\end{aligned}
$$
(차례로 $t$에서의 값)가 해 공간의 기저이다.

**2.** $h = E_1\cos_2$로 쓴다. 상수 (1)의 (ii), (v), (vi)에 의해 $\mathsf{D}E_1 = E_1$, $\mathsf{D}\cos_2 = -2\sin_2$, $\mathsf{D}\sin_2 = 2\cos_2$이고 곱의 미분이 성립하므로
$$
\begin{aligned}
h' &= E_1\cos_2 - 2E_1\sin_2, \\
h'' &= -3E_1\cos_2 - 4E_1\sin_2, \\
h''' &= -11E_1\cos_2 + 2E_1\sin_2
\end{aligned}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (2)와 [[exponential-function|지수함수]]의 (1)에 의해 $0$에서 $E_1\cos_2$는 $1$, $E_1\sin_2$는 $0$이므로 $h(0) = 1$, $h'(0) = 1$, $h''(0) = -3$, $h'''(0) = -11$이다.

$y = p_0|_I + p_1|_I - h$, 곧 $y(t) = 1 + t - \exp(t)\cos(2t)$로 두자. $y$는 1의 기저의 일차결합이므로 해이고, 상수 (1)의 (iv)에 의해 $p_0|_I$의 도함수는 $0$, $p_1|_I$의 도함수는 $p_0|_I$이다. 따라서
$$
\begin{aligned}
y(0) &= 1 + 0 - 1 = 0, \\
y'(0) &= 0 + 1 - 1 = 0, \\
y''(0) &= 0 + 0 + 3 = 3, \\
y'''(0) &= 0 + 0 + 11 = 11
\end{aligned}
$$
이다. 일반해 (2)의 (i)에 의해 이 초깃값 문제의 해는 기저의 일차결합 가운데 정확히 하나이므로, 구하는 해는 $y(t) = 1 + t - \exp(t)\cos(2t)$이다.
:::

:::exercise[$y'' - 2y' + y = 6t\exp(t)$]
$\mathbb{R}$ 위의 방정식
$$
y'' - 2y' + y = 6t\exp(t)
$$
을 생각한다. $I = \mathbb{R}$이고 $f = (X - 1)^2$이다.

1. $u = p_3|_I$($t$에서의 값이 $t^3$)에 대하여 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (3)의 (i)로 $f(\mathsf{D})(E_1u)$를 구하고, $t$에서의 값이 $t^3\exp(t)$인 함수가 해임을 보여라.
2. 해를 모두 구하고, $y(0) = 1$, $y'(0) = 0$인 해를 구하라.
:::

:::solution
"상수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호이다. 전개하면 $f = X^2 - 2X + 1$이므로 이 방정식은 오른쪽이 $g = 6(p_1|_I)E_1$인 상수계수 선형 방정식이고 특성다항식은 $f$이다.

**1.** [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (4)의 (i)에 의해 $f(\mathsf{D}) = (\mathsf{D} - i_{\mathcal{Y}_I})^2$이다. 상수 (1)의 (iv)에 의해 $p_3|_I \in \mathcal{Y}_I$이고 $\mathsf{D}^2(p_3|_I) = \mathsf{D}(3p_2|_I) = 6p_1|_I$이다. 상수 (3)의 (i)을 $c = 1$, $k = 2$에 쓰면
$$
\begin{aligned}
f(\mathsf{D})(E_1u) &= E_1\,\mathsf{D}^2u \\
&= 6(p_1|_I)E_1 = g
\end{aligned}
$$
이다. 상수 (1)의 (ii), (iv), (v)에 의해 $g \in \mathcal{Y}_I$이고 $E_1u \in \mathcal{Y}_I$이므로, 상수 (2)의 (ii)에 의해 $y_p = E_1u$, 곧 $y_p(t) = t^3\exp(t)$는 해이다.

**2.** [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 (5)를 $r = 1$에 쓰면, 딸린 동차 방정식의 해는 정확히 실수 $c_1$, $c_2$에 대하여 $t$에서의 값이 $(c_1 + c_2t)\exp(t)$인 함수이다. [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 (5)에 의해 해는 정확히
$$
y(t) = (c_1 + c_2t + t^3)\exp(t)
$$
인 함수이다. 곱의 미분과 상수 (1)의 (v)에 의해
$$
\begin{aligned}
y'(t) &= \bigl(c_1 + c_2 + c_2t \\
&\qquad + 3t^2 + t^3\bigr)\exp(t)
\end{aligned}
$$
이고, [[exponential-function|지수함수]]의 (1)에 의해 $\exp(0) = 1$이므로 $y(0) = c_1$, $y'(0) = c_1 + c_2$이다. $y(0) = 1$, $y'(0) = 0$이면 $c_1 = 1$, $c_2 = -1$이므로 구하는 해는
$$
y(t) = (1 - t + t^3)\exp(t)
$$
이다.
:::

:::exercise[해 공간 위의 미분과 동반행렬]
$I$가 구간이고 $t_0 \in I$이며, $f$가 차수가 $n$인 모닉 다항식이고 $\mathcal{N}$이 $I$ 위의 $f$의 방정식의 해 공간이라 하자. $a_k = \operatorname{coef}_k(f)$이고, $C_f$는 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (5)의 행렬, $\Theta_{t_0}$는 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 초깃값 사상이다.

1. $y \in \mathcal{N}$이면 $y' \in \mathcal{N}$이고 $\Theta_{t_0}(y') = C_f\,\Theta_{t_0}(y)$임을 보여라.
2. 실수 $\lambda$에 대하여, $y' = \lambda y$인 영이 아닌 $y \in \mathcal{N}$이 있는 것은 정확히 $f(\lambda) = 0$일 때임을 보여라. 또 그런 $y$는 $0$이 아닌 실수 $C$에 대한 $CE_\lambda$임을 보여라.
:::

:::solution
"상수 (n)"은 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 번호, "해 공간 (n)"은 [[solution-space-of-order-n-equation|n계 선형 방정식의 해 공간]]의 번호이다.

**1.** 상수 (2)의 (iii)에 의해 $y' \in \mathcal{N}$이다. 값이 $0$인 상수함수는 상수 (1)의 (ii)에 의해 $\mathcal{Y}_I$에 들므로, 상수 (2)의 (i)에 의해 $y \in \mathcal{Y}_I$이다. 상수 (1)의 (i)을 $k = 1$에 쓰면 $0 \le l \le n - 1$에서 $(y')^{(l)} = y^{(l+1)}$이므로
$$
\Theta_{t_0}(y') = \bigl(y'(t_0), \dots, y^{(n)}(t_0)\bigr)
$$
이다. 상수 (2)의 (iii)에 의해 $f(\mathsf{D})y$는 값이 $0$인 상수함수이므로, 상수 (2)의 (ii)에 의해
$$
\begin{aligned}
y^{(n)}(t_0) &= -\bigl(a_0y(t_0) + \cdots \\
&\qquad + a_{n-1}y^{(n-1)}(t_0)\bigr)
\end{aligned}
$$
이다. 한편 [[matrix-vector-product|행렬과 벡터의 곱]]으로 $C_f\,\Theta_{t_0}(y)$를 계산하면, $j < n$인 $j$번째 성분은 $C_f$의 $j$번째 행이 $(j, j + 1)$ 성분만 $1$이므로 $\Theta_{t_0}(y)$의 $j + 1$번째 성분 $y^{(j)}(t_0)$이고, $n$번째 성분은 $k$번째 항이 $-a_{k-1}y^{(k-1)}(t_0)$인 합, 곧 위 식의 오른쪽이다. 두 열은 모든 성분이 같다.

**2.** ($\Rightarrow$) $y \in \mathcal{N}$이 영이 아니고 $y' = \lambda y$라 하자. 해 공간 (3)에 의해 $\Theta_{t_0}$는 동형사상이므로 $\Theta_{t_0}(y) \ne 0$이다. 1과 $\Theta_{t_0}$의 선형성에 의해
$$
\begin{aligned}
C_f\,\Theta_{t_0}(y) &= \Theta_{t_0}(y') \\
&= \Theta_{t_0}(\lambda y) = \lambda\,\Theta_{t_0}(y)
\end{aligned}
$$
이므로 $\lambda$는 $C_f$의 [[eigenvalue-and-eigenvector|고윳값]]이고, 상수 (5)의 (iii)에 의해 $f(\lambda) = 0$이다. 또 모든 $t \in I$에서 $y'(t) - \lambda y(t) = 0$이므로 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 $y$는 $I$ 위의 $X - \lambda$의 방정식의 해이고, [[exponential-solutions-and-repeated-roots|지수함수 해와 중근]]의 (4)에 의해 어떤 실수 $C$에 대하여 $y = CE_\lambda$이다. $y$가 영이 아니므로 $C \ne 0$이다.

($\Leftarrow$) $f(\lambda) = 0$이면 상수 (3)의 (iv)에 의해 $E_\lambda \in \mathcal{N}$이다. 상수 (1)의 (v)에 의해 $E_\lambda$의 값은 모두 양수여서 $E_\lambda$는 영이 아니고, $\mathsf{D}E_\lambda = \lambda E_\lambda$이다. 곧 $y = E_\lambda$가 그런 해이다.
:::

:::exercise[$y''' - y' = 2 + \exp(t)$]
$\mathbb{R}$ 위의 방정식
$$
y''' - y' = 2 + \exp(t)
$$
을 생각한다. $I = \mathbb{R}$이고 $f = X^3 - X$이다.

1. 오른쪽이 값이 $2$인 상수함수인 $f$의 방정식에 대하여, [[undetermined-coefficients|미정계수법]]의 (1)의 $m$을 $r = 0$에 대해 구하고, 해 가운데 어떤 실수 $c$에 대하여 $t$에서의 값이 $ct$인 것을 구하라. 해 가운데 상수함수는 없음을 보여라.
2. 오른쪽이 $E_1$인 $f$의 방정식의 해 가운데 어떤 실수 $c$에 대하여 $t$에서의 값이 $ct\exp(t)$인 것을 구하라.
3. 처음 방정식의 해를 모두 구하라.
:::

:::solution
"미정 (n)"은 [[undetermined-coefficients|미정계수법]]의 번호이다. 다항식환에서 $f = X(X - 1)(X + 1)$이다.

**1.** $f = (X - 0)^1(X^2 - 1)$이고 $X^2 - 1$은 모닉이며 $0$을 대입한 값이 $-1 \ne 0$이므로, 미정 (1)의 하나뿐인 쌍은 $m = 1$, $q = X^2 - 1$이다. 오른쪽 $2p_0|_I$는 $P = 2p_0|_I$, $d = 0$에 대한 $PE_0$이다([[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (1)의 (v)에 의해 $E_0$은 값이 $1$인 상수함수이다). 미정 (2)의 (i)에 의해 $(p_1|_I)QE_0$이 해인 $Q = cp_0|_I$가 정확히 하나 있다. $y(t) = ct$이면 $y' = c$, $y''' = 0$이므로 $y''' - y' = -c$이고, 이것이 $2$인 것은 정확히 $c = -2$일 때이다. 따라서 그 해는 $t$에서의 값이 $-2t$인 함수이다.

값이 $k$인 상수함수는 $Q' = kp_0|_I$에 대한 $Q'E_0$이고, $m = 1 \ge 1$이며 $P$의 $p_0|_I$의 계수 $2$가 $0$이 아니므로, 미정 (2)의 (iii)에 의해 해가 아니다. (직접 보아도 상수함수를 넣으면 왼쪽이 $0$이다.)

**2.** $f = (X - 1)\bigl(X(X + 1)\bigr)$이고 $X(X + 1)$에 $1$을 대입한 값은 $2 \ne 0$이므로 $r = 1$에 대한 미정 (1)의 $m$은 $1$이다. $y(t) = ct\exp(t)$이면 곱의 미분과 [[exponential-function|지수함수]]의 (3)에 의해
$$
\begin{aligned}
y'(t) &= c(1 + t)\exp(t), \\
y''(t) &= c(2 + t)\exp(t), \\
y'''(t) &= c(3 + t)\exp(t)
\end{aligned}
$$
이므로 $y''' - y' = 2c\exp(t)$이다. 이것이 $\exp(t)$인 것은 정확히 $c = 1/2$일 때이다. 미정 (2)의 (i)이 말하는 하나뿐인 해가 이것이다.

**3.** 미정 (5)에 의해 $y_p(t) = -2t + 2^{-1}t\exp(t)$는 오른쪽이 $2 + \exp(t)$인 $f$의 방정식의 해이다. $f = X(X - 1)(X + 1)$에서 $g_1 = X$, $g_2 = X - 1$, $g_3 = X + 1$은 [[factorization-of-real-polynomials|실계수 다항식의 인수분해]]의 (2)에 의해 모닉 기약 다항식이고 서로 다르며, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)에 의해 둘씩 서로소이다. [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 (1)과 (2)의 (ii)에 의해 해는 정확히
$$
\begin{aligned}
y(t) &= -2t + \frac{t\exp(t)}{2} + c_1 \\
&\quad + c_2\exp(t) + c_3\exp(-t)
\end{aligned}
$$
($c_1$, $c_2$, $c_3$은 실수)인 함수이다.
:::

:::exercise[$y'' + b^2y = 0$의 해에서 바뀌지 않는 양]
$b$가 양수이고 $I$가 구간이며 $t_0 \in I$라 하자. $y$가 $I$ 위의 방정식 $y'' + b^2y = 0$의 해이다.

1. $t$에서의 값이 $h(t) = b^2y(t)^2 + y'(t)^2$인 함수 $h : I \to \mathbb{R}$가 상수함수임을 보이고, 모든 $t \in I$에서 $b^2y(t)^2 \le b^2y(t_0)^2 + y'(t_0)^2$임을 보여라.
2. 1만 써서, $y(t_0) = y'(t_0) = 0$이면 $y$가 값이 $0$인 상수함수임을 보여라.
3. $b = 2$, $I = \mathbb{R}$이고 $y(0) = 1$, $y'(0) = 2$이면 모든 $t$에서 $y(t)^2 \le 2$임을 보여라.
:::

:::solution
**1.** 이 방정식은 특성다항식이 $X^2 + b^2$인 동차 상수계수 방정식이고, 값이 $0$인 상수함수는 무한 번 미분가능하므로 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (2)의 (i)에 의해 $y$는 무한 번 미분가능하며, 모든 $t$에서 $y''(t) = -b^2y(t)$이다. [[derivative-rules|미분 법칙]]의 (6)의 곱과 합의 규칙에 의해 $h$는 미분가능하고
$$
\begin{aligned}
h'(t) &= 2b^2y(t)y'(t) + 2y'(t)y''(t) \\
&= 2y'(t)\bigl(b^2y(t) + y''(t)\bigr) = 0
\end{aligned}
$$
이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $h$는 상수함수이다. 따라서 모든 $t$에서 $h(t) = h(t_0)$이고, $0 \le y'(t)^2$이므로 $b^2y(t)^2 \le h(t) = h(t_0)$이다.

**2.** $y(t_0) = y'(t_0) = 0$이면 $h(t_0) = 0$이므로 모든 $t$에서 $b^2y(t)^2 \le 0$이다. $0 < b^2$이고 $0 \le y(t)^2$이므로 $y(t)^2 = 0$이고, 곧 $y(t) = 0$이다.

**3.** 1에 의해 모든 $t$에서 $4y(t)^2 \le 4 \cdot 1 + 2^2 = 8$이므로 $y(t)^2 \le 2$이다.
:::

:::exercise[$y'' + y = 0$의 해 $\cos$의 제곱]
$\mathbb{R}$ 위의 방정식 $y'' + y = 0$의 해 공간을 $\mathcal{N}$이라 하자. $t$에서의 값이 $(\cos t)^2$인 함수를 $\cos^2$으로 쓴다.

1. $\cos \in \mathcal{N}$이지만 $\cos^2 \notin \mathcal{N}$임을 보여라. 곧 $\mathcal{N}$은 함수의 곱에 대하여 닫혀 있지 않다.
2. $\cos^2$이 $\mathbb{R}$ 위의 방정식 $y''' + 4y' = 0$의 해임을 보여라.
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos' = -\sin$, $\sin' = \cos$이므로 $\cos'' = -\cos$이고, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (i)에 의해 $\cos \in \mathcal{N}$이다.

[[derivative-rules|미분 법칙]]의 (6)의 곱의 규칙에 의해 $\cos^2$은 두 번 미분가능하고
$$
\begin{aligned}
(\cos^2)'(t) &= -2\sin t\cos t, \\
(\cos^2)''(t) &= -2\bigl(\cos t\cos t \\
&\qquad - \sin t\sin t\bigr) \\
&= 2(\sin t)^2 - 2(\cos t)^2
\end{aligned}
$$
이다. 따라서 $(\cos^2)''(t) + (\cos t)^2 = 2(\sin t)^2 - (\cos t)^2$이고, [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $t = 0$에서 이 값은 $0 - 1 = -1 \ne 0$이다. 같은 (2)의 (i)에 의해 $\cos^2 \notin \mathcal{N}$이다.

**2.** 코사인과 사인의 (4)에 의해 $(\sin t)^2 = 1 - (\cos t)^2$이므로 1의 식은
$$
(\cos^2)''(t) = 2 - 4(\cos t)^2
$$
이다. 미분 법칙의 (6)에 의해 $\cos^2$은 세 번 미분가능하고 $(\cos^2)'''(t) = -4(\cos^2)'(t)$이다. 곧 모든 $t$에서 $(\cos^2)'''(t) + 4(\cos^2)'(t) = 0$이므로, n계 선형 방정식의 존재와 유일성의 (2)의 (i)에 의해 $\cos^2$은 $y''' + 4y' = 0$의 해이다.
:::
