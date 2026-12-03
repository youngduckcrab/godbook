---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4. General linear first-order systems, Problem 3.27 (p.85) — 문제 '$x_1' = x_1 + 2tx_2$, $x_2' = x_2$의 기본해 행렬과 $\\Psi(t, s)$'와 같은 종류(삼각인 계수의 Π(t, t₀) 계산)"
  - ref: teschl-ode-dynamical-systems
    loc: "3.4. General linear first-order systems, Problem 3.29 (pp.85–86) — 문제 '계수가 반대칭인 방정식의 $\\Psi(t, s)$'와 비슷한 발상(복소수의 에르미트 계수에서 U(t, t₀) 가 유니터리이고 노름이 보존된다)"
added: 2026-12-03
---

:::exercise[$x_1' = x_1 + 2tx_2$, $x_2' = x_2$의 기본해 행렬과 $\Psi(t, s)$]
$I = \mathbb{R}$이고 $A(t) = \begin{pmatrix} 1 & 2t \\ 0 & 1 \end{pmatrix}$이라 하자. 방정식 $x' = A(t)x$를 성분으로 쓰면 $x_1' = x_1 + 2tx_2$, $x_2' = x_2$이다.

1. $X(t) = \exp(t)\begin{pmatrix} 1 & t^2 \\ 0 & 1 \end{pmatrix}$로 정한 $X$가 $x' = A(t)x$의 기본해 행렬임을 보여라.
2. $\Psi(t, s)$를 구하라.
3. $\det \Psi(t, s)$를 직접 계산한 값이 [[liouville-formula|리우빌 공식]]의 (3)이 주는 값과 같음을 확인하라.
:::

:::solution
행렬해, 기본해 행렬, $\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이고, 행렬값 함수와 그 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이다. $A$의 성분 함수 $1$, $2t$, $0$, $1$은 연속이므로 $A$는 연속이다.

**1.** $X$의 성분 함수는 $\exp(t)$, $t^2\exp(t)$, $0$, $\exp(t)$이고, [[exponential-function|지수함수]]의 (3)과 [[derivative-rules|미분법]]의 (6)에 의해 미분가능하며 도함수는 차례로 $\exp(t)$, $(t^2 + 2t)\exp(t)$, $0$, $\exp(t)$이다. 한편 [[matrix-product|행렬의 곱]]으로
$$
\begin{aligned}
A(t)X(t) &= \exp(t)\begin{pmatrix} 1 & t^2 + 2t \\ 0 & 1 \end{pmatrix} \\
&= X'(t)
\end{aligned}
$$
이므로 $X$는 행렬해이다. 지수함수의 (1)에 의해 $X(0) = I_2$이고 $\det X(0) = 1 \ne 0$이므로 기본해 행렬의 (2)((b)에서 (a))에 의해 $X$는 기본해 행렬이다.

**2.** $s \in \mathbb{R}$이면 $C = \exp(-s)\begin{pmatrix} 1 & -s^2 \\ 0 & 1 \end{pmatrix}$에 대하여 $X(s)C = CX(s) = I_2$이다([[laws-of-exponential-function|지수함수의 성질]]의 (2)에 의해 $\exp(s)\exp(-s) = 1$). 따라서 $X(s)^{-1} = C$이고, 기본해 행렬의 (5)의 (ii)와 지수함수의 성질의 (1)에 의해
$$
\begin{aligned}
\Psi(t, s) &= X(t)X(s)^{-1} \\
&= \exp(t - s)\begin{pmatrix} 1 & t^2 - s^2 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다.

**3.** [[determinant|행렬식]]의 (4)에 의해 $\det \Psi(t, s) = \exp(t - s)\exp(t - s) = \exp(2(t - s))$이다(지수함수의 성질의 (1)). 한편 $\operatorname{tr} A(t) = 1 + 1 = 2$이므로 [[oriented-integral]]의 (4)에 의해 $\int_s^t \operatorname{tr} A = 2(t - s)$이고, 리우빌 공식의 (3)은 $\det \Psi(t, s) = \exp(2(t - s))$를 준다. 두 값은 같다.
:::

:::exercise[수반 방정식의 해와의 내적]
$n$이 자연수, $I$가 구간이고 $A : I \to M_{n \times n}$이 연속인 행렬값 함수라 하자. $t$에서의 값이 $-A(t)^T$인 행렬값 함수로 정한 동차 선형 연립 방정식을 $y' = -A(t)^Ty$로 쓴다.

1. $I'$이 $I$에 포함된 구간이고 $\varphi$가 $I'$ 위에서 $x' = A(t)x$의 해, $\eta$가 $I'$ 위에서 $y' = -A(t)^Ty$의 해이면, $t$에서의 값이 $\langle \varphi(t), \eta(t) \rangle$인 함수는 상수함수임을 보여라.
2. 문제 1의 $A$에 대하여 실수 $p$, $q$마다 $\eta(t) = \exp(-t)\,(p,\ q - pt^2)$가 $y' = -A(t)^Ty$의 $\mathbb{R}$ 위의 해임을 확인하고, $x' = A(t)x$의 해 $\varphi(t) = X(t)(a, b)$(문제 1의 $X$)와의 내적이 상수임을 직접 계산으로 확인하라.
:::

:::solution
선형 연립 방정식과 그 해는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, $A^T$는 [[transpose|전치행렬]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. $-A(t)^T$의 $(j, k)$ 성분 함수는 $-a_{k,j}$이므로 연속이고, 따라서 $y' = -A(t)^Ty$는 선형 연립 방정식이다.

**1.** $g(t) = \langle \varphi(t), \eta(t) \rangle$로 두면 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $g$는 미분가능하고, 모든 $t \in I'$에서
$$
\begin{aligned}
g'(t) &= \langle A(t)\varphi(t), \eta(t) \rangle \\
&\quad + \langle \varphi(t), -A(t)^T\eta(t) \rangle
\end{aligned}
$$
이다. 표준내적의 (4)에 의해 $\langle A(t)\varphi(t), \eta(t) \rangle = \langle \varphi(t), A(t)^T\eta(t) \rangle$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)와 표준내적의 (1)(내적의 조건)에 의해 둘째 항은 그 $-1$배이다. 따라서 $g' = 0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $g$는 상수함수이다.

**2.** $-A(t)^T = \begin{pmatrix} -1 & 0 \\ -2t & -1 \end{pmatrix}$이다. [[chain-rule|연쇄법칙]], [[exponential-function|지수함수]]의 (3), [[derivative-rules|미분법]]의 (6)에 의해 $\eta_1'(t) = -p\exp(-t) = -\eta_1(t)$이고
$$
\begin{aligned}
\eta_2'(t) &= \exp(-t)(pt^2 - q - 2pt) \\
&= -2t\eta_1(t) - \eta_2(t)
\end{aligned}
$$
이므로 $\eta$는 $\mathbb{R}$ 위의 해이다. [[fundamental-matrix|기본해 행렬]]의 (1)에 의해 $\varphi(t) = X(t)(a, b) = \exp(t)(a + bt^2,\ b)$는 $x' = A(t)x$의 해이고, [[laws-of-exponential-function|지수함수의 성질]]의 (2)에 의해 $\exp(t)\exp(-t) = 1$이므로
$$
\begin{aligned}
\langle \varphi(t), \eta(t) \rangle &= (a + bt^2)p + b(q - pt^2) \\
&= ap + bq
\end{aligned}
$$
이다. 이것은 $t$에 기대지 않는다.
:::

:::exercise[$X^{-1}$의 전치행렬과 수반 방정식]
문제 2의 기호를 쓴다. $X$가 $x' = A(t)x$의 기본해 행렬이면, $t$에서의 값이 $\bigl(X(t)^{-1}\bigr)^T$인 행렬값 함수 $Y$가 $y' = -A(t)^Ty$의 기본해 행렬임을 보여라. 문제 1의 $X$에 대하여 $Y$를 구하고 그 열을 문제 2의 $\eta$와 견주어라.
:::

:::solution
행렬해와 기본해 행렬은 [[fundamental-matrix|기본해 행렬]]의 것이고, 행렬값 함수의 미분과 $X^{-1}$은 [[matrix-valued-functions|행렬값 함수]]의 것이며, $^T$는 [[transpose|전치행렬]]이다.

**행렬해임.** 기본해 행렬의 (2)에 의해 모든 $t$에서 $X(t)$는 가역이고 $X^{-1}$은 미분가능하며, 행렬값 함수의 (6)의 (ii)와 $X' = AX$에 의해
$$
\begin{aligned}
(X^{-1})'(t) &= -X(t)^{-1}A(t)X(t)X(t)^{-1} \\
&= -X(t)^{-1}A(t)
\end{aligned}
$$
이다. $Y$의 $(j, k)$ 성분 함수는 $X^{-1}$의 $(k, j)$ 성분 함수이므로 $Y$는 미분가능하고, 미분계수의 정의에 의해 $Y'(t) = \bigl((X^{-1})'(t)\bigr)^T$이다. 전치행렬의 (1)과 (4)에 의해
$$
\begin{aligned}
Y'(t) &= -\bigl(X(t)^{-1}A(t)\bigr)^T \\
&= -A(t)^T\bigl(X(t)^{-1}\bigr)^T \\
&= -A(t)^TY(t)
\end{aligned}
$$
이다. 곧 $Y$는 $y' = -A(t)^Ty$의 행렬해이다.

**기본해 행렬임.** 전치행렬의 (4)와 (3)에 의해
$$
\begin{aligned}
Y(t)X(t)^T &= \bigl(X(t)X(t)^{-1}\bigr)^T = I_n, \\
X(t)^TY(t) &= \bigl(X(t)^{-1}X(t)\bigr)^T = I_n
\end{aligned}
$$
이므로 모든 $t$에서 $Y(t)$는 가역이다([[invertible-matrix|가역행렬과 역행렬]]). 기본해 행렬의 (2)((d)에서 (a))에 의해 $Y$는 기본해 행렬이다.

**문제 1의 경우.** 문제 1의 풀이의 2에서 $X(t)^{-1} = \exp(-t)\begin{pmatrix} 1 & -t^2 \\ 0 & 1 \end{pmatrix}$이므로
$$
Y(t) = \exp(-t)\begin{pmatrix} 1 & 0 \\ -t^2 & 1 \end{pmatrix}
$$
이다. 첫째 열 $\exp(-t)(1, -t^2)$은 문제 2의 $\eta$에서 $p = 1$, $q = 0$인 것이고, 둘째 열 $\exp(-t)(0, 1)$은 $p = 0$, $q = 1$인 것이다.
:::

:::exercise[계수가 반대칭인 방정식의 $\Psi(t, s)$]
$n$이 자연수, $I$가 구간이고 $A : I \to M_{n \times n}$이 연속이며 모든 $t \in I$에서 $A(t)^T = -A(t)$라 하자.

1. $x' = A(t)x$의 구간 $I' \subseteq I$ 위의 해 $\varphi$는 $\lVert \varphi(t) \rVert$가 $t$에 기대지 않음을 보여라.
2. 모든 $t$, $s \in I$에서 $\Psi(t, s)^T\Psi(t, s) = I_n$임을 보여라.
3. 모든 $t$, $s \in I$에서 $\det \Psi(t, s) = 1$임을 보여라.
:::

:::solution
$\Psi(t, s)$는 [[fundamental-matrix|기본해 행렬]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 [[norm-in-inner-product-space|노름]]이다. 가정에 의해 모든 $t$에서 $-A(t)^T = A(t)$이므로, 문제 2의 수반 방정식 $y' = -A(t)^Ty$는 $x' = A(t)x$와 같은 방정식이다.

**1.** $\varphi$는 $x' = A(t)x$의 해이면서 $y' = -A(t)^Ty$의 해이므로, 문제 2의 1을 $\eta = \varphi$로 쓰면 $\langle \varphi(t), \varphi(t) \rangle$는 상수이다. 노름의 (2)에 의해 $\lVert \varphi(t) \rVert$도 상수이다.

**2.** $s \in I$를 정하고 $j \in \{1, \dots, n\}$마다 $\psi_j(t) = \Psi(t, s)e_j$로 둔다. 기본해 행렬의 (5)의 (iv)에 의해 $\psi_j$는 초깃값 문제 $x' = A(t)x$, $x(s) = e_j$의 해이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $\psi_j(t)$는 $\Psi(t, s)$의 $j$번째 열이다. $\psi_k$도 $y' = -A(t)^Ty$의 해이므로 문제 2의 1에 의해
$$
\langle \psi_j(t), \psi_k(t) \rangle = \langle e_j, e_k \rangle
$$
이고, 표준내적의 (2)에 의해 이 값은 $j = k$이면 $1$, $j \ne k$이면 $0$이다. 표준내적의 (5)에 의해 $\Psi(t, s)^T\Psi(t, s)$의 $(j, k)$ 성분은 $\langle \psi_j(t), \psi_k(t) \rangle$이므로 $\Psi(t, s)^T\Psi(t, s) = I_n$이다.

**3.** $k \in \{1, \dots, n\}$이면 $A(t)$의 $(k, k)$ 성분 $a_{k,k}(t)$는 [[transpose|전치행렬]]의 정의에 의해 $A(t)^T$의 $(k, k)$ 성분과 같고, 가정에 의해 그 $-1$배이므로 $a_{k,k}(t) = 0$이다. 따라서 $\operatorname{tr} A(t) = 0$([[trace|대각합]])이고, [[liouville-formula|리우빌 공식]]의 (3)과 [[oriented-integral]]의 (4), [[exponential-function|지수함수]]의 (1)에 의해
$$
\det \Psi(t, s) = \exp\Bigl(\int_s^t 0\Bigr) = \exp(0) = 1
$$
이다.
:::

:::exercise[$x' = A(t)x + (0, \exp(t))$, $x(0) = (1, 0)$]
문제 1의 $A$와 $g(t) = (0, \exp(t))$에 대하여, [[variation-of-parameters-for-systems|연립 방정식의 매개변수 변환]]의 (1)로 $\mathbb{R}$ 위의 초깃값 문제 $x' = A(t)x + g(t)$, $x(0) = (1, 0)$의 해를 구하고, 방정식에 넣어 확인하라.
:::

:::solution
선형 연립 방정식은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이고, 곡선의 적분은 [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 것이다. $g$는 연속이다.

문제 1에서 $\Psi(t, s) = \exp(t - s)\begin{pmatrix} 1 & t^2 - s^2 \\ 0 & 1 \end{pmatrix}$이다. [[laws-of-exponential-function|지수함수의 성질]]의 (1)에 의해 $\exp(t - s)\exp(s) = \exp(t)$이므로
$$
\begin{aligned}
\Psi(t, 0)(1, 0) &= \exp(t)(1, 0), \\
\Psi(t, s)g(s) &= \exp(t)(t^2 - s^2,\ 1)
\end{aligned}
$$
이다. $t$를 정하고 $s$에 대하여 적분하면(벡터값 함수의 적분의 (3)으로 상수 $\exp(t)$를 밖으로 꺼내고 (1)로 성분마다, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3), [[linearity-of-the-integral|적분의 선형성]]의 (6))
$$
\begin{aligned}
\int_0^t \Psi(t, s)g(s)\,ds &= \exp(t)\Bigl(t^3 - \tfrac{1}{3}t^3,\ t\Bigr) \\
&= \exp(t)\Bigl(\tfrac{2}{3}t^3,\ t\Bigr)
\end{aligned}
$$
이다. 연립 방정식의 매개변수 변환의 (1)에 의해 $\mathbb{R}$ 위의 하나뿐인 해는
$$
\varphi(t) = \exp(t)\Bigl(1 + \tfrac{2}{3}t^3,\ t\Bigr)
$$
이다.

**확인.** [[derivative-rules|미분법]]의 (6)과 [[exponential-function|지수함수]]의 (3)에 의해
$$
\begin{aligned}
\varphi_1'(t) &= \exp(t)\bigl(1 + \tfrac{2}{3}t^3 + 2t^2\bigr), \\
\varphi_2'(t) &= \exp(t)(t + 1)
\end{aligned}
$$
이다. 한편 $\varphi_1(t) + 2t\varphi_2(t) + 0 = \exp(t)\bigl(1 + \tfrac{2}{3}t^3 + 2t^2\bigr)$이고 $\varphi_2(t) + \exp(t) = \exp(t)(t + 1)$이다. 지수함수의 (1)에 의해 $\varphi(0) = (1, 0)$이다.
:::

:::exercise[두 행렬해의 곱 $XY$와 계수 $A + B$]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$을 $\mathbb{R}$ 위의 상수 행렬값 함수로 보고, $X(t) = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$, $Y(t) = \begin{pmatrix} 1 & 0 \\ t & 1 \end{pmatrix}$이라 하자.

1. $X$는 $x' = Ax$의, $Y$는 $x' = Bx$의 기본해 행렬임을 보여라.
2. $t$에서의 값이 $X(t)Y(t)$인 행렬값 함수는 $x' = (A + B)x$의 행렬해가 아님을 보여라.
3. $n = 1$이고 $a$, $b$가 실수이면, $x' = ax$의 행렬해 $X$와 $x' = bx$의 행렬해 $Y$의 곱 $XY$는 $x' = (a + b)x$의 행렬해임을 보이고, 2와 무엇이 다른지 밝혀라. (여기서는 성분이 $a$인 $1 \times 1$ 행렬도 $a$로 쓴다.)
:::

:::solution
행렬해와 기본해 행렬은 [[fundamental-matrix|기본해 행렬]]의 것이고, 행렬값 함수의 도함수는 [[matrix-valued-functions|행렬값 함수]]의 것이며, 곱은 [[matrix-product|행렬의 곱]]이다.

**1.** $X'(t) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $AX(t) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이다. $Y'(t) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이고 $BY(t) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이다. 따라서 둘은 행렬해이고, $\det X(0) = \det Y(0) = \det I_2 = 1$이므로 기본해 행렬의 (2)에 의해 기본해 행렬이다.

**2.** $X(t)Y(t) = \begin{pmatrix} 1 + t^2 & t \\ t & 1 \end{pmatrix}$이고, 그 도함수의 $t = 1$에서의 값은 $\begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$이다. 한편
$$
(A + B)X(1)Y(1) = \begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}
$$
이다. 두 행렬은 $(1, 1)$ 성분이 다르므로 $XY$는 행렬해가 아니다. 행렬값 함수의 (3)에 의해 $(XY)' = X'Y + XY' = AXY + XBY$이고, 어긋나는 것은 $XB$와 $BX$가 다르기 때문이다. 실제로 $X(1)B = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$이고 $BX(1) = \begin{pmatrix} 0 & 0 \\ 1 & 1 \end{pmatrix}$이다.

**3.** $n = 1$이면 행렬의 곱은 실수의 곱이므로 교환된다. 행렬값 함수의 (3)에 의해 $(XY)'(t) = aX(t)Y(t) + X(t)bY(t) = (a + b)X(t)Y(t)$이므로 $XY$는 행렬해이다. 2에서는 $2 \times 2$ 행렬 $X(t)$와 $B$의 곱이 교환되지 않아 이 계산의 둘째 단계가 성립하지 않는다.
:::
