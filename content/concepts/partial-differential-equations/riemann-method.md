---
title: 리만의 방법
title_en: Riemann's Method
aliases: [리만의 적분 방법, 리만 방법, Riemann's method, Riemann's method of integration]
kind: method
field: partial-differential-equations
msc: ["35L10", "35C15", "35A30"]
level: grad
summary: 두 변수의 선형 쌍곡형 방정식에서, 초깃값을 준 직선과 두 특성선이 만드는 삼각형에 리만 함수를 곱해 적분하여 한 점에서의 해의 값을 초깃값으로 적는 방법이다. 0차항이 있는 파동방정식의 초깃값 문제를 끝까지 풀어 본다.
requires: [goursat-problem, riemann-function, linear-change-of-variables-in-pde, bessel-function, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, continuity-of-parameter-integral, leibniz-integral-rule, derivative-and-monotonicity, exponential-function]
sources:
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.5절, 식 (1.64)–(1.74) (pp.21–23), (1.83) (p.25)"
    checked: original
    note: "방법의 흐름(수반 방정식의 해를 곱하고, 초깃값을 준 곡선과 두 특성선으로 둘러싸인 곳에서 적분하고, 특성선 위의 모르는 항을 지운다)은 여기에서 왔다. 출처는 일반의 곡선을 쓰고, 이 항목은 직선 ξ = η 만 쓴다. 푼 예는 이 사이트에서 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
작용소 $\mathsf{L}$, 직사각형 위의 함수 공간 $\mathcal{G}(S)$는 [[goursat-problem|구르사 문제]]의 것이고, $\mathsf{L}w = h$의 리만 함수 $R$은 [[riemann-function|리만 함수]]의 것이다.

**쓸 수 있는 때.** 두 변수의 선형 방정식이 좌표를 바꾸어 $\mathsf{L}w = h$ 꼴이 되고, 초깃값(값과 미분계수)을 특성선이 아닌 직선 위에서 주었으며, 리만 함수를 알거나 어림할 수 있을 때 쓴다. 해가 있다고 하고 한 점에서의 값을 초깃값과 $h$로 적는다.

**삼각형 위의 공식.** $\eta_0 < \xi_0$이고 $S = [\eta_0, \xi_0] \times [\eta_0, \xi_0]$, $a, b \in C^1(S)$, $q \in C(S)$라 하자. $P = (\xi_0, \eta_0)$, $A = (\eta_0, \eta_0)$, $B = (\xi_0, \xi_0)$,
$$
\Delta = \{(\xi, \eta) : \eta_0 \le \eta \le \xi \le \xi_0\}
$$
라 하자. $w$가 $\Delta$를 품는 열린집합에서 두 번 연속미분가능하고 $z = R(\cdot; P)$이면
$$
\begin{aligned}
&w(P) \\
&= \tfrac12\bigl(z(A)w(A) + z(B)w(B)\bigr) \\
&\ + \int_{\eta_0}^{\xi_0} D(s)\,ds \\
&\ - \int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}z\,\mathsf{L}w\,d\eta\Bigr)d\xi
\end{aligned} \quad (\ast)
$$
이다. $D(s)$는 점 $(s, s)$에서의
$$
\begin{aligned}
&\tfrac12 z\,(\partial_1 w - \partial_2 w) \\
&\ - \tfrac12 w\,(\partial_1 z - \partial_2 z) + (b - a)wz
\end{aligned}
$$
의 값이다. 또 $F$가 $\Delta$에서 연속이면
$$
\begin{aligned}
&\int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}F(\xi, \eta)\,d\eta\Bigr)d\xi \\
&= \int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta}^{\xi_0}F(\xi, \eta)\,d\xi\Bigr)d\eta
\end{aligned} \qquad (\ast\ast)
$$
이다.

**절차.**

1. 특성좌표를 잡아 방정식을 $\mathsf{L}w = h$로 고치고 $a$, $b$, $q$, $h$를 읽는다. 초깃값을 준 직선은 $\xi = \eta$가 되게 한다.
2. 수반 작용소 $\mathsf{L}^*$를 적고, 값을 구할 점 $P$를 정한다.
3. $P$의 리만 함수 $z = R(\cdot; P)$를 구한다. 계수가 상수이면 [[riemann-function|리만 함수]]의 (5)를 쓴다.
4. 직선 $\xi = \eta$ 위에서 $w$, $\partial_1 w - \partial_2 w$, $z$, $\partial_1 z - \partial_2 z$를 초깃값과 알려진 함수로 적는다.
5. $(\ast)$에 넣고 처음의 변수로 되돌린다.
6. 얻은 식은 해가 있을 때의 값이다. 해가 있는지는 따로 보인다. 식을 방정식과 초깃값에 직접 넣어 확인하거나 존재 정리를 쓴다.

**안 되는 때.** 초깃값을 준 직선이 특성선이면 값과 미분계수를 함께 줄 수 없으므로 쓰지 못한다(그때는 구르사 문제이다). 공간 변수가 둘 이상인 방정식은 $\mathsf{L}w = h$ 꼴이 되지 않는다. 비선형 방정식에는 곱해서 적분할 수반 작용소가 없다. 계수가 변하면 리만 함수는 있지만 알려진 함수로 적히지 않는 것이 보통이다.
:::

:::english
The operator $\mathsf{L}$ and the function space $\mathcal{G}(S)$ on a rectangle are those of the entry on the Goursat problem, and the Riemann function $R$ of $\mathsf{L}w = h$ is that of the entry on the Riemann function.

**When it applies.** The method applies when a linear equation in two variables takes the form $\mathsf{L}w = h$ after a change of coordinates, the initial data (value and derivative) are given on a line that is not characteristic, and the Riemann function is known or can be estimated. Assuming that a solution exists, it expresses the value at a point in terms of the initial data and $h$.

**Formula on a triangle.** Let $\eta_0 < \xi_0$, $S = [\eta_0, \xi_0] \times [\eta_0, \xi_0]$, $a, b \in C^1(S)$ and $q \in C(S)$. Put $P = (\xi_0, \eta_0)$, $A = (\eta_0, \eta_0)$, $B = (\xi_0, \xi_0)$ and
$$
\Delta = \{(\xi, \eta) : \eta_0 \le \eta \le \xi \le \xi_0\}.
$$
If $w$ is twice continuously differentiable on an open set containing $\Delta$ and $z = R(\cdot; P)$, then
$$
\begin{aligned}
&w(P) \\
&= \tfrac12\bigl(z(A)w(A) + z(B)w(B)\bigr) \\
&\ + \int_{\eta_0}^{\xi_0} D(s)\,ds \\
&\ - \int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}z\,\mathsf{L}w\,d\eta\Bigr)d\xi.
\end{aligned} \quad (\ast)
$$
Here $D(s)$ is the value at the point $(s, s)$ of
$$
\begin{aligned}
&\tfrac12 z\,(\partial_1 w - \partial_2 w) \\
&\ - \tfrac12 w\,(\partial_1 z - \partial_2 z) + (b - a)wz.
\end{aligned}
$$
Moreover, if $F$ is continuous on $\Delta$, then
$$
\begin{aligned}
&\int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}F(\xi, \eta)\,d\eta\Bigr)d\xi \\
&= \int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta}^{\xi_0}F(\xi, \eta)\,d\xi\Bigr)d\eta.
\end{aligned} \qquad (\ast\ast)
$$

**Procedure.**

1. Choose characteristic coordinates, bring the equation to the form $\mathsf{L}w = h$ and read off $a$, $b$, $q$, $h$. Arrange that the line carrying the initial data is $\xi = \eta$.
2. Write down the adjoint operator $\mathsf{L}^*$ and fix the point $P$ at which the value is wanted.
3. Find the Riemann function $z = R(\cdot; P)$. If the coefficients are constant, use (5) of the entry on the Riemann function.
4. On the line $\xi = \eta$ express $w$, $\partial_1 w - \partial_2 w$, $z$, $\partial_1 z - \partial_2 z$ by the initial data and known functions.
5. Substitute into $(\ast)$ and return to the original variables.
6. The result is the value of a solution if there is one. Existence is shown separately, either by substituting the formula into the equation and the initial conditions or by an existence theorem.

**When it fails.** If the line carrying the data is characteristic, value and derivative cannot both be prescribed and the method does not apply (one then has a Goursat problem). Equations with two or more space variables do not take the form $\mathsf{L}w = h$. For nonlinear equations there is no adjoint operator to multiply by and integrate. With variable coefficients the Riemann function exists but usually cannot be written in terms of known functions.
:::

## 직관

파동방정식의 초깃값 문제에서 점 $P$의 값은 $P$에서 과거로 그은 두 특성선이 초기 직선에서 잘라 내는 선분 위의 자료로 정해집니다. 리만의 방법은 그 선분과 두 특성선이 만드는 삼각형에서 방정식을 적분합니다. 그냥 적분하면 특성선 위의 모르는 값이 남습니다. 그것을 지우도록 고른 곱수가 리만 함수입니다.

낮은 차수의 항이 없으면 곱수는 $1$이고 결과는 달랑베르 공식입니다. 낮은 차수의 항이 있으면 선분의 안쪽에 있는 처음 모양도 일반으로 $P$에 영향을 주고, 그 무게가 $z$와 그 미분계수로 정해집니다. 그래서 짧은 신호가 지나간 자리에 꼬리가 남을 수 있습니다.

## 왜 올바른가

**삼각형에서 적분의 순서.** $(\ast\ast)$부터 보인다. 위 끝 $\xi_0$을 변수 $T \in [\eta_0, \xi_0]$으로 바꾸어 두 쪽을 $\Gamma_1(T)$, $\Gamma_2(T)$라 하자. 둘 다 $T = \eta_0$에서 $0$이다. 안쪽 적분이 $\xi$의 연속함수이므로 $\Gamma_1'(T) = \int_{\eta_0}^{T}F(T, \eta)\,d\eta$이다. $0 < k$이고 $|F| \le C$이면
$$
\begin{aligned}
&\Gamma_2(T + k) - \Gamma_2(T) \\
&= \int_{\eta_0}^{T}\Bigl(\int_T^{T+k}F(\xi, \eta)\,d\xi\Bigr)d\eta \\
&\quad + \int_T^{T+k}\Bigl(\int_\eta^{T+k}F(\xi, \eta)\,d\xi\Bigr)d\eta
\end{aligned}
$$
이고 마지막 항의 절댓값은 $Ck^2$ 이하이다. $k$로 나누고 $F$의 고른 연속을 쓰면 오른쪽 미분계수도 $\int_{\eta_0}^{T}F(T, \eta)\,d\eta$이고, $T - k$와 $T$ 사이의 차로 같은 계산을 하면 왼쪽 미분계수도 같다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $\Gamma_1 - \Gamma_2$는 상수이고 $T = \eta_0$에서 $0$이므로 $\Gamma_1 = \Gamma_2$이다.

**공식.** $M$, $N$을 [[riemann-function|리만 함수]]의 (1)의 것이라 하자. 그 항등식은 한 점에서의 미분 계산이므로 $\Delta$의 모든 점에서 성립하고, $\mathsf{L}^*z = 0$이므로 $z\,\mathsf{L}w = \partial_1 M + \partial_2 N$이다. $\Delta$에서 적분하는데, $\partial_1 M$은 $\xi$부터, $\partial_2 N$은 $\eta$부터 적분한다.
$$
\begin{aligned}
&\int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}z\,\mathsf{L}w\,d\eta\Bigr)d\xi \\
&= \int_{\eta_0}^{\xi_0}\bigl(M(\xi_0, \eta) - M(\eta, \eta)\bigr)d\eta \\
&\quad + \int_{\eta_0}^{\xi_0}\bigl(N(\xi, \xi) - N(\xi, \eta_0)\bigr)d\xi
\end{aligned}
$$
특성선 $\xi = \xi_0$ 위에서는 $\partial_2 z = az$이므로 $M = \frac12\partial_2(zw)$이고, 그 적분은 $\frac12\bigl(z(B)w(B) - w(P)\bigr)$이다. 특성선 $\eta = \eta_0$ 위에서는 $\partial_1 z = bz$이므로 $N = \frac12\partial_1(zw)$이고, 그 적분은 $\frac12\bigl(w(P) - z(A)w(A)\bigr)$이다. 남는 $N(s, s) - M(s, s)$가 $D(s)$이다. $w(P)$에 대해 정리하면 $(\ast)$이다.

두 특성선 위에서 $w$의 미분계수가 나타나지 않은 것은 $z$를 그렇게 골랐기 때문이다. 이것이 리만 함수의 두 변 위의 조건이 하는 일이다.

## 예시와 반례

:::example[0차항이 있는 파동방정식]
$c > 0$, $\delta > 0$이라 하고 초깃값 문제
$$
\begin{aligned}
\partial_t\partial_t u &= c^2\,\partial_1\partial_1 u + \delta^2u, \\
u(x, 0) &= f(x), \\
\partial_t u(x, 0) &= g(x)
\end{aligned}
$$
의 해가 $\mathbb{R}^2$에서 두 번 연속미분가능하다고 하고 그 값을 구합시다.

*1단계.* $u(x, t) = w(x + ct, x - ct)$로 둡니다. $\partial_1\partial_1 u - c^{-2}\partial_t\partial_t u = 4\,\partial_1\partial_2 w$이므로 방정식은 $\partial_1\partial_2 w + \frac{\delta^2}{4c^2}w = 0$입니다. $a = b = 0$, $q = \delta^2/(4c^2)$, $h = 0$이고 $t = 0$은 $\xi = \eta$입니다.

*2단계.* $a = b = 0$이므로 $\mathsf{L}^* = \mathsf{L}$입니다. $t > 0$인 점 $(x, t)$의 값을 구하려면 $P = (x + ct, x - ct)$로 둡니다.

*3단계.* 리만 함수의 (5)에 의해 $z(\xi, \eta) = \mathcal{C}_0\bigl(-q(x + ct - \xi)(x - ct - \eta)\bigr)$입니다. $\xi = y + cs$, $\eta = y - cs$를 넣으면 괄호 안의 곱은 $(x - y)^2 - c^2(t - s)^2$이므로
$$
z = \mathcal{C}_0\Bigl(\frac{\delta^2}{4c^2}\bigl(c^2(t - s)^2 - (x - y)^2\bigr)\Bigr)
$$
입니다.

*4단계.* $(y, s)$의 함수를 $s$로 미분한 것은 $c(\partial_1 - \partial_2)$를 쓴 것과 같습니다. $s = 0$에서
$$
\zeta(y) = \frac{\delta^2}{4c^2}\bigl(c^2t^2 - (x - y)^2\bigr)
$$
라 하면 $w = f(y)$, $\partial_1 w - \partial_2 w = g(y)/c$, $z = \mathcal{C}_0(\zeta(y))$이고, $\mathcal{C}_0' = \mathcal{C}_1$이므로 $\partial_1 z - \partial_2 z = -\frac{\delta^2t}{2c}\,\mathcal{C}_1(\zeta(y))$입니다.

*5단계.* $A$와 $B$는 $y = x - ct$와 $y = x + ct$에 해당하고 거기서 $\zeta = 0$, $z = 1$입니다. $(\ast)$에서
$$
\begin{aligned}
&u(x, t) = \tfrac12\bigl(f(x - ct) + f(x + ct)\bigr) \\
&\quad + \frac{1}{2c}\int_{x-ct}^{x+ct}\mathcal{C}_0(\zeta(y))\,g(y)\,dy \\
&\quad + \frac{\delta^2t}{4c}\int_{x-ct}^{x+ct}\mathcal{C}_1(\zeta(y))\,f(y)\,dy
\end{aligned}
$$
를 얻습니다.

*6단계.* 특별한 경우로 식을 시험합니다. $f = 0$, $g = 1$이면 $x$에 따르지 않는 해 $\bigl(e^{\delta t} - e^{-\delta t}\bigr)/(2\delta)$가 있습니다. 식에서는 $y = x + ctr$로 두고 $\mathcal{C}_0(w) = \sum_k w^k/(k!)^2$을 적분하면
$$
\begin{aligned}
&\frac t2\sum_{k=0}^{\infty}\frac{(\delta t/2)^{2k}}{(k!)^2}\int_{-1}^{1}(1 - r^2)^k\,dr \\
&\quad = \sum_{k=0}^{\infty}\frac{\delta^{2k}\,t^{2k+1}}{(2k + 1)!}
\end{aligned}
$$
이고, 이것은 바로 그 해입니다. 여기서 $\int_{-1}^{1}(1 - r^2)^k\,dr = 2^{2k+1}(k!)^2/(2k + 1)!$을 썼습니다. 일반의 $f$, $g$에 대한 존재는 이 시험으로 증명되지 않습니다.
:::

:::counterexample[특성선 위에 초깃값을 준 경우]
$\partial_1\partial_2 w = 0$에서 직선 $\eta = 0$ 위에 $w = 0$, $\partial_2 w = \xi$를 주었다고 합시다. 이 직선은 특성선입니다. 방정식은 $\eta = 0$ 위의 $\partial_2 w$가 $\xi$에 따르지 않는다고 말하므로 해가 없습니다. $P$에서 그은 두 특성선 가운데 하나가 이 직선과 나란하여 만나지 않으므로 적분할 삼각형도 생기지 않습니다.
:::

## 확인 질문

:::check[$a = b = q = 0$, $h = 0$일 때 공식 $(\ast)$는 무엇이 됩니까?]
$z = 1$이므로 $D(s) = \frac12(\partial_1 w - \partial_2 w)(s, s)$입니다. $u(x, t) = w(x + ct, x - ct)$의 초깃값을 $f$, $g$라 하면 $D(s) = g(s)/(2c)$이고, $(\ast)$는 달랑베르 공식 $\frac12\bigl(f(x - ct) + f(x + ct)\bigr) + \frac{1}{2c}\int_{x-ct}^{x+ct}g$입니다.
:::

:::check[푼 예에서 처음 값의 받침이 $[-1, 1]$이면 $|x| < ct - 1$인 곳에서 $u$는 $0$입니까?]
일반으로 $0$이 아닙니다. 그런 $x$에서는 $f(x \pm ct) = 0$이지만 두 적분은 $[-1, 1]$ 전체를 품습니다. $f = 0$이고 $g \ge 0$이 영함수가 아니면, 그 구간에서 $\zeta > 0$이고 $\mathcal{C}_0(\zeta) \ge 1$이므로 $u(x, t) \ge \frac{1}{2c}\int_{-1}^{1}g > 0$입니다. 0차항이 없는 방정식에서도 이 곳의 값은 $\frac{1}{2c}\int_{-1}^{1}g$인 상수이고, 0차항은 거기에 $x$와 $t$에 따라 변하는 꼬리를 더합니다.
:::
