---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "3.4절 Eigenvalue method, 3.4.4소절 Exercises, 연습문제 3.4.8 (p.145) — 문제 '근이 $\\pm i$와 $3$인 $3 \\times 3$ 행렬'과 같은 종류(복소수 고윳값의 실수부와 허수부로 실수 해를 얻기)"
  - ref: lebl-diffyqs
    loc: "3.9절 Nonhomogeneous systems, 3.9.4소절 Exercises, 연습문제 3.9.5, 3.9.102 (p.188) — 문제 '외력이 $\\exp(t)b$인 연립 방정식'과 같은 종류(외력에 $e^t$가 있는 연립 방정식의 해 구하기)"
  - ref: teschl-ode-dynamical-systems
    loc: "3.2 Linear autonomous first-order systems, Problem 3.13 (p.73) — 문제 '외력이 $\\exp(t)b$인 연립 방정식'과 같은 발상($\\beta$가 고윳값이 아니면 $q(t)e^{\\beta t}$ 꼴의 특수해가 있다)"
  - ref: teschl-ode-dynamical-systems
    loc: "3.1 The matrix exponential, Problem 3.5 (p.66) — 문제 '행렬식이 양수인데 행렬 지수가 아닌 행렬'과 같은 종류(주어진 행렬이 실행렬의 지수인지 묻기. Problem 3.5 의 행렬은 대각성분이 음수인 대각행렬이다)"
added: 2026-12-03
---

:::exercise[근이 $\pm i$와 $3$인 $3 \times 3$ 행렬]
$$
A = \begin{pmatrix} 1 & -1 & 0 \\ 2 & -1 & 0 \\ 0 & 0 & 3 \end{pmatrix}
$$
이라 하고, $u = (1, 0, 0)$, $w = (-1, -2, 0)$이라 하자.

1. $Au = -w$, $Aw = u$, $Ae_3 = 3e_3$임을 보여라.
2. 모든 실수 $t$에서 $\exp(tA)u$, $\exp(tA)w$, $\exp(tA)e_3$을 구하고, 이것으로 $\exp(tA)$의 세 열을 구하라.
3. $x' = Ax$, $x(0) = (1, 1, 1)$의 해를 구하라.
:::

:::solution
**1.** [[matrix-vector-product|행렬과 벡터의 곱]]으로 계산하면 $Au = (1, 2, 0) = -w$, $Aw = (-1 + 2,\ -2 + 2,\ 0) = (1, 0, 0) = u$, $Ae_3 = (0, 0, 3) = 3e_3$이다.

**2.** 1의 앞의 두 식은 [[real-solutions-for-complex-eigenvalues|복소수 고윳값에서 얻는 실수 해]]의 (1)의 두 식을 $a = 0$, $b = 1$로 쓴 것이다($Au = 0u - 1w$, $Aw = 1u + 0w$). 같은 항목의 (2)와 [[exponential-function|지수함수]]의 (1)의 $\exp(0) = 1$에 의해 모든 실수 $t$에서
$$
\begin{aligned}
&\exp(tA)u = \cos t\,u - \sin t\,w \\
&\quad = (\cos t + \sin t,\ 2\sin t,\ 0), \\
&\exp(tA)w = \sin t\,u + \cos t\,w \\
&\quad = (\sin t - \cos t,\ -2\cos t,\ 0)
\end{aligned}
$$
이다. [[eigenvalue-method|고윳값 방법]]의 (1)을 $\lambda = 3$, $v = e_3$에 쓰면 $\exp(tA)e_3 = \exp(3t)e_3$이다.

$e_1 = u$이고 $e_2 = -2^{-1}u - 2^{-1}w$이다. $\exp(tA)$의 $k$번째 열은 $\exp(tA)e_k$이고 행렬과 벡터의 곱은 벡터에 대하여 선형이므로
$$
\begin{aligned}
&\exp(tA)e_1 \\
&\quad = (\cos t + \sin t,\ 2\sin t,\ 0), \\
&\exp(tA)e_2 \\
&\quad = (-\sin t,\ \cos t - \sin t,\ 0), \\
&\exp(tA)e_3 = (0,\ 0,\ \exp(3t))
\end{aligned}
$$
이다. 둘째 식은 $-2^{-1}$을 위의 두 열에 곱해 더한 것이다.

**3.** [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)를 $t_0 = 0$에 쓰면 해는 $t$에서의 값이 $\exp(tA)(1, 1, 1)$인 곡선이고, 이것은 2의 세 열의 합
$$
\bigl(\cos t,\ \sin t + \cos t,\ \exp(3t)\bigr)
$$
이다.
:::

:::exercise[반대칭 행렬의 지수]
$A$가 $n \times n$ 실행렬이고 $A^T = -A$라 하자.

1. $0$ 이상인 모든 정수 $m$에서 $(A^m)^T = (A^T)^m$임을 보이고, 모든 $n \times n$ 실행렬 $B$에서 $\exp(B)^T = \exp(B^T)$임을 보여라.
2. 모든 실수 $t$에서 $\exp(tA)^T\exp(tA) = I_n$임을 보여라.
3. 모든 실수 $t$에서 $\det\exp(tA) = 1$임을 보여라.
:::

:::solution
전치행렬과 그 성질은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이고, 그 (7)에 의해 실행렬의 곱과 전치는 선형대수 강의의 것과 같다. "지수 (n)"은 [[matrix-exponential|행렬 지수]]의 번호이다.

**1.** 첫 식은 $m$에 대한 귀납으로 보인다. 지수의 머리말에 의해 $B^0 = I_n$이고 환 위의 행렬의 곱과 전치의 (5)의 (i)에 의해 $I_n^T = I_n$이므로 $m = 0$이면 두 쪽이 모두 $I_n$이다. $(B^m)^T = (B^T)^m$이라 하자. 지수 (1)의 (i)의 $B^{m+1} = BB^m$과 같은 항목의 (5)의 (iii)에 의해
$$
\begin{aligned}
(B^{m+1})^T &= (BB^m)^T = (B^m)^TB^T \\
&= (B^T)^mB^T = (B^T)^{m+1}
\end{aligned}
$$
이다. 마지막 등식은 지수의 머리말의 $C^{m+1} = C^mC$를 $C = B^T$에 쓴 것이다.

$j$, $k \in \{1, \dots, n\}$이면 전치와 행렬 지수의 정의에 의해
$$
\begin{aligned}
(\exp(B)^T)_{j,k} &= \exp(B)_{k,j} \\
&= \sum_{m=0}^{\infty} \frac{(B^m)_{k,j}}{m!}
\end{aligned}
$$
이고, 급수의 $m$번째 항은 $\bigl((B^m)^T\bigr)_{j,k}/m! = \bigl((B^T)^m\bigr)_{j,k}/m!$이다. 이것은 $\exp(B^T)_{j,k}$를 정하는 급수의 항과 같으므로 두 행렬은 모든 성분이 같다.

**2.** 환 위의 행렬의 곱과 전치의 (5)의 (i)에 의해 $(tA)^T = tA^T = -tA$이다. 1에 의해 $\exp(tA)^T = \exp(-tA)$이고, [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (3)에 의해 $\exp(-tA) = \exp(tA)^{-1}$이다. 따라서 $\exp(tA)^T\exp(tA) = \exp(tA)^{-1}\exp(tA) = I_n$이다.

**3.** $j \in \{1, \dots, n\}$이면 전치의 정의에 의해 $(A^T)_{j,j} = a_{j,j}$이고 가정에 의해 $(A^T)_{j,j} = -a_{j,j}$이므로 $2a_{j,j} = 0$, 곧 $a_{j,j} = 0$이다. 따라서 $\operatorname{tr} A = 0$이다. 행렬 지수의 성질의 (4)와 [[exponential-function|지수함수]]의 (1)에 의해 $\det\exp(tA) = \exp(t \cdot 0) = 1$이다.
:::

:::exercise[한 직선 위에 머무는 해]
$A$가 $n \times n$ 실행렬이고 $v \in \mathbb{R}^n$, $v \ne 0$이라 하자. 모든 실수 $t$에 대하여 $\exp(tA)v = c(t)v$인 실수 $c(t)$가 있다고 하자.

1. 실수 $\lambda$가 있어 $Av = \lambda v$임을 보여라. 곧 $v$는 $A$의 고유벡터이다.
2. 모든 실수 $t$에서 $c(t) = \exp(\lambda t)$임을 보여라.
:::

:::solution
$v \ne 0$이므로 $v_k \ne 0$인 $k$가 있다. 그런 $k$를 하나 정한다. $\varphi(t) = \exp(tA)v$로 정한 곡선 $\varphi : \mathbb{R} \to \mathbb{R}^n$을 생각한다. 모든 $t$에서 $\varphi_k(t) = c(t)v_k$이므로 $c(t) = \varphi_k(t)v_k^{-1}$이고, $c(t)$는 $t$로 하나로 정해진다.

**1.** [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 $\varphi$는 $x' = Ax$의 해이므로 미분가능하고 모든 $t$에서 $\varphi'(t) = A\varphi(t)$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 곡선의 미분의 정의에 의해 성분 함수 $\varphi_k$는 미분가능하므로, [[derivative-rules|미분 법칙]]의 (1)에 의해 $c = v_k^{-1}\varphi_k$도 미분가능하다. 모든 $j$에서 $\varphi_j(t) = c(t)v_j$이므로 같은 규칙에 의해 $\varphi_j'(0) = c'(0)v_j$이고, 곡선의 미분의 정의에 의해 $\varphi'(0) = c'(0)v$이다.

한편 [[matrix-exponential|행렬 지수]]의 (6)에 의해 $\exp(0A) = \exp(O) = I_n$이므로 $\varphi(0) = v$이고, $\varphi'(0) = Av$이다. 따라서 $\lambda = c'(0)$으로 두면 $Av = \lambda v$이다.

**2.** 1과 [[eigenvalue-method|고윳값 방법]]의 (1)에 의해 모든 $t$에서 $\exp(tA)v = \exp(\lambda t)v$이다. 따라서 $c(t)v = \exp(\lambda t)v$이고, $k$번째 성분을 비교하면 $c(t)v_k = \exp(\lambda t)v_k$이며 $v_k \ne 0$이므로 $c(t) = \exp(\lambda t)$이다.
:::

:::exercise[외력이 $\exp(t)b$인 연립 방정식]
$$
A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix},\quad b = (2, 0)
$$
이라 하고, $\mathbb{R}$ 위의 방정식 $x' = Ax + \exp(t)b$를 생각한다.

1. $w = (0, -1)$에 대하여 $(I_2 - A)w = b$임을 보이고, $t$에서의 값이 $\exp(t)w$인 곡선이 해임을 보여라.
2. $A$의 고윳값과 고유벡터를 써서 해를 모두 구하라.
3. $x(0) = (0, 0)$인 해를 구하라.
:::

:::solution
**1.** $I_2 - A$의 행은 $(0, -2)$, $(-2, 0)$이므로 $(I_2 - A)w = (2, 0) = b$이다. $\psi(t) = \exp(t)w$로 두면 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의와 [[exponential-function|지수함수]]의 (3)에 의해 $\psi'(t) = \exp(t)w$이고,
$$
\begin{aligned}
&A\psi(t) + \exp(t)b \\
&\quad = \exp(t)\bigl(Aw + (I_2 - A)w\bigr) \\
&\quad = \exp(t)w = \psi'(t)
\end{aligned}
$$
이다. 따라서 $\psi$는 해이다.

**2.** $A(1, 1) = (3, 3) = 3(1, 1)$이고 $A(1, -1) = (-1, 1) = -(1, -1)$이므로 $3$과 $-1$은 서로 다른 $A$의 고윳값이고 $(1, 1)$, $(1, -1)$은 각각에 속하는 고유벡터이다. [[eigenvalue-method|고윳값 방법]]의 (3)과 (2)의 (iii)에 의해 $x' = Ax$의 해는 정확히 실수 $c_1$, $c_2$에 대하여 $t$에서의 값이
$$
\begin{aligned}
&c_1\exp(3t)(1, 1) \\
&\quad + c_2\exp(-t)(1, -1)
\end{aligned}
$$
인 곡선이다. 외력 곧 $t$에서의 값이 $\exp(t)b$인 곡선은 연속이고 1의 $\psi$가 해이므로 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 (5)에 의해 $x' = Ax + \exp(t)b$의 해는 정확히
$$
\begin{aligned}
x(t) &= c_1\exp(3t)(1, 1) \\
&\quad + c_2\exp(-t)(1, -1) \\
&\quad + \exp(t)(0, -1)
\end{aligned}
$$
($c_1$, $c_2$는 실수)인 곡선이다.

**3.** $x(0) = (c_1 + c_2,\ c_1 - c_2 - 1)$이므로 $x(0) = (0, 0)$인 것은 정확히 $c_1 = 1/2$, $c_2 = -1/2$일 때이다. 구하는 해는
$$
\begin{aligned}
x(t) &= 2^{-1}\exp(3t)(1, 1) \\
&\quad - 2^{-1}\exp(-t)(1, -1) \\
&\quad + \exp(t)(0, -1)
\end{aligned}
$$
이다.
:::

:::exercise[동반행렬의 지수의 열]
$f$가 차수가 $n$인 모닉 다항식이고 $C_f$가 [[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (5)의 행렬이며, $\mathcal{N}$이 $\mathbb{R}$ 위의 $f$의 방정식의 해 공간이라 하자. $k \in \{1, \dots, n\}$마다 $y_k = \Theta_0^{-1}(e_k)$로 둔다. 곧 $y_k \in \mathcal{N}$이고 $\Phi_{y_k}(0) = e_k$이다.

1. 모든 실수 $t$와 $k$에서 $\exp(tC_f)e_k = \Phi_{y_k}(t)$임을 보여라. 곧 $\exp(tC_f)$의 $k$번째 열은 $\bigl(y_k(t), \dots, y_k^{(n-1)}(t)\bigr)$이다.
2. $f = (X - 1)(X - 2)$이면 $\exp(tC_f)$의 두 열을 구하라.
:::

:::solution
**1.** $f$의 방정식의 동반행렬은 상수계수 선형 방정식과 특성다항식의 (5)에 의해 값이 $C_f$인 상수 행렬값 함수이다. [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (2)의 (ii)에 의해 $\Phi_{y_k}$는 $\mathbb{R}$ 위에서 $x' = C_fx$의 해이고, $\Phi_{y_k}(0) = e_k$이다. [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 $x' = C_fx$, $x(0) = e_k$의 하나뿐인 해는 $t$에서의 값이 $\exp(tC_f)e_k$인 곡선이므로 둘은 같다. $\exp(tC_f)e_k$는 $\exp(tC_f)$의 $k$번째 열이다.

**2.** $f = X^2 - 3X + 2$이므로 $C_f$의 행은 $(0, 1)$, $(-2, 3)$이다. [[general-solution-of-constant-coefficient-equation|상수계수 방정식의 일반해]]의 (4)의 (i)을 $p = -3$, $q = 2$에 쓰면 $\Delta = 1$이고 $E_2$, $E_1$이 해 공간의 기저이다. $y_1 = 2E_1 - E_2$이면 $y_1(0) = 1$, $y_1'(0) = 2 - 2 = 0$이고, $y_2 = E_2 - E_1$이면 $y_2(0) = 0$, $y_2'(0) = 2 - 1 = 1$이다([[constant-coefficient-linear-equation|상수계수 선형 방정식과 특성다항식]]의 (1)의 (v)). 1에 의해
$$
\begin{aligned}
&\exp(tC_f)e_1 \\
&\quad = \bigl(2\exp(t) - \exp(2t), \\
&\qquad\ \ 2\exp(t) - 2\exp(2t)\bigr), \\
&\exp(tC_f)e_2 \\
&\quad = \bigl(\exp(2t) - \exp(t), \\
&\qquad\ \ 2\exp(2t) - \exp(t)\bigr)
\end{aligned}
$$
이다.
:::

:::exercise[행렬식이 양수인데 행렬 지수가 아닌 행렬]
$$
J = \begin{pmatrix} -1 & 1 \\ 0 & -1 \end{pmatrix},\quad N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}
$$
이라 하자. $\det J = 1 > 0$이다. $\exp(A) = J$인 $2 \times 2$ 실행렬 $A$가 없음을 보여라. 곧 [[properties-of-matrix-exponential|행렬 지수의 성질]]의 (4)가 주는 조건 $0 < \det\exp(A)$는 실행렬이 행렬 지수이기 위한 충분조건이 아니다.
:::

:::solution
"지수 (n)"은 [[matrix-exponential|행렬 지수]]의 번호이다. $\exp(A) = J$인 실행렬 $A$가 있다고 하자.

**$A$는 $pI_2 + qN$ 꼴이다.** $AA = AA$이므로 지수 (7)의 둘째 문장을 $B = A$에 쓰면 $\exp(A)A = A\exp(A)$, 곧 $JA = AJ$이다. $J = N - I_2$이므로 $NA = JA + A = AJ + A = AN$이다. $A$의 행을 $(a, b)$, $(c, d)$라 하면 $AN$의 행은 $(0, a)$, $(0, c)$이고 $NA$의 행은 $(c, d)$, $(0, 0)$이다. 성분을 비교하면 $c = 0$이고 $a = d$이다. 따라서 $A = aI_2 + bN$이다.

**$\exp(A)$의 대각성분은 양수이다.** 성분으로 계산하면 $(aI_2)(bN)$과 $(bN)(aI_2)$는 둘 다 $abN$이므로 $aI_2$와 $bN$은 교환하고, 행렬 지수의 성질의 (1)의 마지막 문장에 의해 $\exp(A) = \exp(aI_2)\exp(bN)$이다. 지수 (6)에 의해 $\exp(aI_2) = \exp(a)I_2$이다. $N^2 = O$이고 지수 (1)의 (ii)에 의해 $(bN)^2 = b^2N^2 = O$이므로 지수 (8)을 $p = 2$에 쓰면 $\exp(bN) = I_2 + bN$이다. 따라서
$$
\exp(A) = \exp(a)(I_2 + bN)
$$
이고, 그 $(1, 1)$ 성분은 $\exp(a)$이며 [[exponential-function|지수함수]]의 (1)에 의해 양수이다. 그런데 $J$의 $(1, 1)$ 성분은 $-1$이므로 $\exp(A) = J$에 어긋난다. 따라서 그런 $A$는 없다.
:::
