---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 1.6.1소절 Exercises, 연습문제 1.6.4 (p.55) — 문제 '$y' = -\\ln y$의 평형점'과 같은 종류(한 변수 자율 방정식의 평형점을 찾고 안정인지 가리기)"
  - ref: teschl-ode-dynamical-systems
    loc: "6.5 Stability of fixed points, Problem 6.15 (p.200) — 문제 '$y' = -\\ln y$의 평형점'과 같은 결론을 도함수의 부호로 얻는 문제($f'(x_0) < 0$이면 고정점이 지수적으로 안정이다)"
  - ref: lebl-diffyqs
    loc: "3.5절 Two-dimensional systems and their vector fields, 표 3.1 (p.150) — 문제 '양수인 실고윳값이 있으면 불안정'과 문제 '대각합이 $0$이고 행렬식이 양수인 $2 \\times 2$ 행렬'이 다루는 경우를 고윳값에 따른 움직임의 표로 적는다"
  - ref: teschl-ode-dynamical-systems
    loc: "3.2 Linear autonomous first-order systems, Problem 3.14 (p.73) — 문제 '대각합이 $0$이고 행렬식이 양수인 $2 \\times 2$ 행렬'과 같은 발상(대각합과 행렬식의 평면에서 center 의 자리를 가리기)"
  - ref: teschl-ode-dynamical-systems
    loc: "3.2 Linear autonomous first-order systems, Problem 3.16 (p.74) — 문제 '외력이 상수로 가는 2계 방정식'과 같은 발상(고윳값의 실수부가 모두 음수이고 외력이 $g_0$으로 가는 방정식의 해가 어디로 가는지 묻기)"
added: 2026-12-03
---

:::exercise[$y' = -\ln y$의 평형점]
$J = \mathbb{R}_{>0}$이고 $g(y) = -\ln y$로 정한 $g : J \to \mathbb{R}$에 대한 한 변수 자율 방정식 $y' = g(y)$를 생각한다.

1. $J$와 $g$가 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 가정을 만족함을 보여라.
2. 평형점이 $1$뿐이고 $1$이 점근 안정임을 보여라.
3. 모든 $y_0 \in J$에서 $I_{y_0}$이 위로 유계가 아니고 $u_{y_0}$이 $\infty$에서 $1$로 수렴함을 보여라.
:::

:::solution
"평형 (n)"은 [[equilibrium-and-stability|평형점과 점근 안정]]의 번호, "자율 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호, "로그 (n)"은 [[natural-logarithm|자연로그]]의 번호이다.

**1.** 로그의 머리말에 의해 $J$는 구간이다. $y \in J$이면 $y/2$와 $y + 1$도 $J$에 들고 $y/2 < y < y + 1$이므로 $J$는 최댓값도 최솟값도 갖지 않는다. 로그 (2)에 의해 $\ln$은 연속미분가능하고 $\ln'(y) = y^{-1}$이므로, [[derivative-rules|미분 법칙]]의 (1)에 의해 $g$는 미분가능하고 $g'(y) = -y^{-1}$이며 $g'$은 연속이다. 따라서 $g$는 연속미분가능하고 연속이며, 평형 (4)의 (v)에 의해 립시츠 조건도 만족한다.

**2.** 로그 (1)과 (3)에 의해 $\ln c = 0$인 것은 정확히 $c = 1$일 때이므로, 평형 (4)의 (iii)에 의해 평형점은 $1$뿐이다. 로그 (3)에 의해 $0 < y < 1$이면 $\ln y < 0$, 곧 $0 < g(y)$이고, $1 < y$이면 $g(y) < 0$이다. $r = 1$로 두면 $(0, 2) \subseteq J$이고 $0 < y < 1$에서 $0 < g(y)$, $1 < y < 2$에서 $g(y) < 0$이므로, 자율 (5)에 의해 $1$은 점근 안정이다.

**3.** $y_0 = 1$이면 평형 (4)의 (iii)에 의해 $I_1 = \mathbb{R}$이고 $u_1$은 값이 $1$인 상수함수이므로 결론이 성립한다.

$0 < y_0 < 1$이면 $0 < g(y_0)$이고, 2에 의해 $\{z \in J : y_0 < z,\ g(z) = 0\} = \{1\}$은 공집합이 아니며 그 하한은 $1$이다. 자율 (2)의 (ii)와 (iv)에 의해 $I_{y_0}$은 위로 유계가 아니고 $u_{y_0}$은 $\infty$에서 $1$로 수렴한다.

$1 < y_0$이면 $g(y_0) < 0$이고 $\{z \in J : z < y_0,\ g(z) = 0\} = \{1\}$이며 그 상한은 $1$이다. 자율 (4)의 (i)에 의해 같은 결론이 나온다.
:::

:::exercise[양수인 실고윳값이 있으면 불안정]
$A$가 $n \times n$ 실행렬이고 양수 $\lambda$가 $A$의 고윳값이라 하자. $0$이 $x' = Ax$의 불안정인 평형점임을 보여라.
:::

:::solution
[[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)에 의해 $x' = Ax$는 $f = T_A$로 정한 자율 연립 방정식이고, $0$은 평형점이며, 모든 $x_0$에서 $\varphi_{x_0}(t) = \exp(tA)x_0$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_A$는 선형사상이므로 [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (ii)를 쓸 수 있다.

$v$를 $\lambda$에 속하는 $A$의 고유벡터라 하자. [[eigenvalue-method|고윳값 방법]]의 (1)에 의해 모든 실수 $t$에서 $\varphi_v(t) = \exp(\lambda t)v$이다. [[exponential-function|지수함수]]의 (1)에 의해 $\exp(\lambda t)$는 양수이므로 [[norm-in-inner-product-space|노름]]의 (3)에 의해 $\lVert \varphi_v(t) \rVert = \exp(\lambda t)\lVert v \rVert$이고, 노름의 (1)에 의해 $0 < \lVert v \rVert$이다.

$\varphi_v$가 앞쪽으로 유계가 아님을 보인다. 실수 $M$이 주어지면 $t = |M|(\lambda\lVert v \rVert)^{-1}$로 둔다. $0 \le t$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해
$$
\begin{aligned}
\lVert \varphi_v(t) \rVert &\ge (1 + \lambda t)\lVert v \rVert \\
&= \lVert v \rVert + |M| > M
\end{aligned}
$$
이다. 따라서 $0 \le t$인 모든 $t$에서 $\lVert \varphi_v(t) \rVert \le M$인 실수 $M$은 없고, 평형점과 점근 안정의 (5)의 (ii)에 의해 $0$은 안정이 아니다. 곧 불안정이다.
:::

:::exercise[점근 안정인 평형점 근처의 다른 평형점]
$U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하며, $p$가 $x' = f(x)$의 점근 안정인 평형점이라 하자.

1. 양수 $\eta$가 있어, $\lVert q - p \rVert < \eta$인 $x' = f(x)$의 평형점 $q$는 $p$뿐임을 보여라.
2. $A$가 [[invertible-matrix|가역]]이 아닌 $n \times n$ 실행렬이면 $0$은 $x' = Ax$의 점근 안정인 평형점이 아님을 1로 보여라.
:::

:::solution
**1.** 점근 안정의 정의 (b)의 $\eta$를 잡는다. $q \in U$가 평형점이고 $\lVert q - p \rVert < \eta$이며 $q \ne p$라고 하자. 정의 (b)에 의해 $\varphi_q(t)$는 $t$가 $\infty$로 갈 때 $p$로 수렴한다. 평형점과 점근 안정의 (3)에 의해 $I_q = \mathbb{R}$이고 모든 $t$에서 $\varphi_q(t) = q$이다. [[norm-in-inner-product-space|노름]]의 (1)에 의해 $\varepsilon = \lVert q - p \rVert$는 양수이므로, 수렴의 정의에 의해 실수 $K$가 있어 $K < t$인 모든 실수 $t$에서 $\lVert q - p \rVert < \varepsilon$이다. $t = K + 1$을 넣으면 $\varepsilon < \varepsilon$이 되어 모순이다. 따라서 $q = p$이다.

**2.** [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)에 의해 $x' = Ax$는 $f(x) = Ax$로 정한 자율 연립 방정식이고 $0$은 평형점이다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)를 $\lambda = 0$에 쓰면 $A = A - 0I_n$이 가역이 아니므로 $0$은 $A$의 고윳값이고, $Av = 0$이며 $v \ne 0$인 $v$가 있다.

$0$이 점근 안정이라고 하고 1의 $\eta$를 잡자. $s = \eta(2\lVert v \rVert)^{-1}$로 두면 $s$는 양수이고 $q = sv$에 대하여 $Aq = sAv = 0$이므로 $q$는 평형점이다. 노름의 (3)에 의해 $\lVert q - 0 \rVert = s\lVert v \rVert = \eta/2 < \eta$이고, $s \ne 0$, $v \ne 0$이므로 $q \ne 0$이다. 이것은 1에 어긋난다.
:::

:::exercise[대각합이 $0$이고 행렬식이 양수인 $2 \times 2$ 행렬]
$A$가 $2 \times 2$ 실행렬이고 $\operatorname{tr} A = 0$, $0 < \det A$라 하자. $0$은 $x' = Ax$의 안정인 평형점이지만 점근 안정인 평형점은 아님을 보여라.
:::

:::solution
$d = \det A$라 하고 $b = \sqrt{d}$로 두면 $b$는 양수이고 $b^2 = d$이다.

**$bi$는 특성다항식의 복소수 근이다.** [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 (1)에 의해 $P_A$의 차수는 $2$이고 $z^2$의 계수는 $\iota((-1)^2) = 1$, $z$의 계수는 $\iota(-\operatorname{tr} A) = 0$, 상수항은 $\iota(d)$이므로 모든 복소수 $z$에서 $P_A(z) = z^2 + d$이다. $(bi)^2 + d = -b^2 + d = 0$이므로 $c = 0 + bi$는 $A$의 특성다항식의 복소수 근이고 $b \ne 0$이다.

**안정.** [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]의 (4)에 의해 $\iota(A)$의 고윳값 $c$에 속하는 고유벡터 $z$와 $u = \operatorname{Re} z$, $w = \operatorname{Im} z$가 있어 그 항목의 (1)의 두 식이 $a = 0$으로 성립한다. 고유벡터는 $0$이 아니므로 같은 항목의 (3)에 의해 $u$, $w$는 일차독립이고, [[dimension|차원]]의 (4)와 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)에 의해 $\mathbb{R}^2$의 기저이다.

$x_0 \in \mathbb{R}^2$이면 실수 $\alpha$, $\beta$가 있어 $x_0 = \alpha u + \beta w$이다. 복소수 고윳값에서 얻는 실수 해의 (2)를 $a = 0$에 쓰고 [[exponential-function|지수함수]]의 (1)의 $\exp(0) = 1$을 쓰면, 모든 실수 $t$에서
$$
\begin{aligned}
&\exp(tA)x_0 \\
&\quad = \alpha\bigl(\cos(bt)u - \sin(bt)w\bigr) \\
&\qquad + \beta\bigl(\sin(bt)u + \cos(bt)w\bigr)
\end{aligned}
$$
이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5), [[norm-in-inner-product-space|노름]]의 (3), [[cosine-and-sine|코사인과 사인]]의 (4)의 $|\cos(bt)| \le 1$, $|\sin(bt)| \le 1$에 의해
$$
\begin{aligned}
\lVert \exp(tA)x_0 \rVert &\le (|\alpha| + |\beta|) \\
&\quad \cdot (\lVert u \rVert + \lVert w \rVert)
\end{aligned}
$$
이고, 오른쪽은 $t$에 기대지 않는다. [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (1)에 의해 $\varphi_{x_0}(t) = \exp(tA)x_0$이므로 모든 해가 앞쪽으로 유계이고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (5)의 (ii)에 의해 $0$은 안정이다.

**점근 안정이 아니다.** $\operatorname{tr} A = 0$이므로 $\operatorname{tr} A < 0$이 아니고, [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 $0$은 점근 안정인 평형점이 아니다.
:::

:::exercise[외력이 상수로 가는 2계 방정식]
$I = \{t \in \mathbb{R} : 0 \le t\}$ 위의 방정식
$$
y'' + 4y' + 3y = 6 + (1 + t)^{-1}
$$
을 생각한다. $I$ 위의 모든 해 $y$에서 $y$는 $\infty$에서 $2$로, $y'$은 $\infty$에서 $0$으로 수렴함을 보여라.
:::

:::solution
$g(t) = 6 + (1 + t)^{-1}$로 정한 $g : I \to \mathbb{R}$는 연속함수이고, $f = X^2 + 4X + 3$, $C = C_f$는 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (5)의 행렬이다. 곧 $C$의 행은 $(0, 1)$, $(-3, -4)$이다.

**연립 방정식으로 옮기기.** 같은 항목의 (5)에 의해 이 방정식의 동반행렬은 값이 $C$인 상수 행렬값 함수이고, [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (ii)에 의해 $y$가 $I$ 위의 해이면 $\Phi_y = (y, y')$는 $I$ 위에서 $x' = Cx + g(t)e_2$의 해이다.

**가정 확인.** $\operatorname{tr} C = -4 < 0$이고 $\det C = 0 \cdot (-4) - 1 \cdot (-3) = 3 > 0$이므로, [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 $C$의 특성다항식의 모든 복소수 근의 실수부는 음수이다. $I$는 위로 유계가 아닌 구간이다. $g(t)e_2 - 6e_2 = (1 + t)^{-1}e_2$이므로 [[norm-in-inner-product-space|노름]]의 (3), (8)에 의해 $\lVert g(t)e_2 - 6e_2 \rVert = (1 + t)^{-1}$이다. 양수 $\varepsilon$이 주어지면 $K = \varepsilon^{-1}$로 두고, $t \in I$, $K < t$이면 $\varepsilon^{-1} < 1 + t$이므로 $(1 + t)^{-1} < \varepsilon$이다. 곧 $g(t)e_2$는 $t$가 $\infty$로 갈 때 $6e_2$로 수렴한다.

**극한.** $C(2, 0) = (0, -6) = -6e_2$이므로 $C^{-1}(6e_2) = -(2, 0)$, 곧 $-C^{-1}(6e_2) = (2, 0)$이다. [[linear-system-with-decaying-forcing|사라지는 외력이 있는 선형 연립 방정식]]의 (2)의 (ii)에 의해 $\Phi_y(t)$는 $t$가 $\infty$로 갈 때 $(2, 0)$으로 수렴한다.

$\Phi_y(t) - (2, 0) = (y(t) - 2,\ y'(t))$이다. 실수 $a$, $b$에 대하여 노름의 (8)에 의해 $\lVert (a, 0) \rVert = |a|$, $\lVert (0, b) \rVert = |b|$이고, $a^2 \le a^2 + b^2$, $b^2 \le a^2 + b^2$이므로 노름의 (2)에 의해 둘 다 $\lVert (a, b) \rVert$ 이하이다. 따라서
$$
\begin{aligned}
|y(t) - 2| &\le \lVert \Phi_y(t) - (2, 0) \rVert, \\
|y'(t)| &\le \lVert \Phi_y(t) - (2, 0) \rVert
\end{aligned}
$$
이다. 양수 $\varepsilon$에 대하여 오른쪽이 $\varepsilon$보다 작아지는 $K$가 있으므로, 같은 $K$로 [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 $y$는 $\infty$에서 $2$로, $y'$은 $\infty$에서 $0$으로 수렴한다.
:::

:::exercise[점근 안정인 두 행렬의 합]
$$
\begin{aligned}
A &= \begin{pmatrix} -1 & 4 \\ 0 & -1 \end{pmatrix}, \\
B &= A^T = \begin{pmatrix} -1 & 0 \\ 4 & -1 \end{pmatrix}
\end{aligned}
$$
이라 하자. $0$은 $x' = Ax$와 $x' = Bx$의 점근 안정인 평형점이지만 $x' = (A + B)x$의 불안정인 평형점임을 보여라. 곧 원점이 점근 안정인 행렬끼리 더하면 원점이 점근 안정이 아닐 수 있다.
:::

:::solution
$\operatorname{tr} A = -2 < 0$이고 $\det A = (-1)(-1) - 4 \cdot 0 = 1 > 0$이다. $\operatorname{tr} B = -2 < 0$이고 $\det B = (-1)(-1) - 0 \cdot 4 = 1 > 0$이다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 $0$은 $x' = Ax$와 $x' = Bx$의 점근 안정인 평형점이다.

$A + B$의 행은 $(-2, 4)$, $(4, -2)$이고, $(A + B)(1, 1) = (2, 2) = 2(1, 1)$이므로 양수 $2$는 $A + B$의 고윳값이다. 문제 2에 의해 $0$은 $x' = (A + B)x$의 불안정인 평형점이다.
:::
