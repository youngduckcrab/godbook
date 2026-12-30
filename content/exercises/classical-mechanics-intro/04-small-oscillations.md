---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[두 모드로 나누어 푸는 방정식]
$$
\mathsf{M} = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}, \quad K = \begin{pmatrix} 4 & -2 \\ -2 & 3 \end{pmatrix}
$$
이라 하고 $\mathsf{M}y'' = -Ky$를 생각한다.

1. 비의 고윳값과 각각의 모드 벡터를 구하라.
2. $y(0) = (3, 0)$, $y'(0) = (1, 1)$인 해를 구하라.
3. 2의 해의 에너지를 두 모드의 몫으로 나누어라.
4. 모든 해의 공통 주기 가운데 가장 작은 양수를 구하라.
:::

:::solution
**1.** 실수 $x$에서
$$
\begin{aligned}
\det(K - x\mathsf{M}) &= (4 - 2x)(3 - x) - 4 \\
&= 2(x - 1)(x - 4)
\end{aligned}
$$
이므로 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (3)에 의해 비의 고윳값은 $1$과 $4$이다. $(K - \mathsf{M})v = 0$은 $2v_1 - 2v_2 = 0$이므로 $1$의 모드 벡터는 $(1, 1)$의 $0$ 아닌 실수배이고, $(K - 4\mathsf{M})v = 0$은 $-2v_1 - v_2 = 0$이 되므로 $4$의 모드 벡터는 $(1, -2)$의 $0$ 아닌 실수배이다.

**2.** $\langle \mathsf{M}(1, 1), (1, 1) \rangle = 3$, $\langle \mathsf{M}(1, -2), (1, -2) \rangle = 6$이고 $\langle \mathsf{M}(1, 1), (1, -2) \rangle = 0$이다. 따라서 $\mathbf{p}_1 = \frac{1}{\sqrt{3}}(1, 1)$, $\mathbf{p}_2 = \frac{1}{\sqrt{6}}(1, -2)$를 열로 하는 행렬 $P$가 [[normal-modes|정규모드]]의 것이다. $a = (3, 0)$, $b = (1, 1)$이면
$$
\begin{aligned}
\langle \mathsf{M}a, \mathbf{p}_1 \rangle &= \tfrac{6}{\sqrt{3}}, & \langle \mathsf{M}a, \mathbf{p}_2 \rangle &= \tfrac{6}{\sqrt{6}}, \\
\langle \mathsf{M}b, \mathbf{p}_1 \rangle &= \tfrac{3}{\sqrt{3}}, & \langle \mathsf{M}b, \mathbf{p}_2 \rangle &= 0
\end{aligned}
$$
이므로 정규모드의 (1)에 의해
$$
\begin{aligned}
y(t) &= (2\cos t + \sin t)(1, 1) \\
&\quad + \cos(2t)(1, -2)
\end{aligned}
$$
이다. $t = 0$을 넣으면 $(3, 0)$이고 도함수의 값은 $(1, 1)$이다.

**3.** $\eta = P^{-1}y$의 성분은 $\eta_1 = \sqrt{3}(2\cos t + \sin t)$, $\eta_2 = \sqrt{6}\cos(2t)$이다. 정규모드의 (3)의 두 항은 $t$에 무관하므로 $t = 0$에서 계산하면
$$
\begin{aligned}
\tfrac{1}{2}\bigl(3 \cdot 1 + 1 \cdot 12\bigr) &= \tfrac{15}{2}, \\
\tfrac{1}{2}\bigl(0 + 4 \cdot 6\bigr) &= 12
\end{aligned}
$$
이다. 합은 $\frac{39}{2}$이고, 직접 계산한 $\frac{1}{2}\langle \mathsf{M}b, b \rangle + \frac{1}{2}\langle Ka, a \rangle = \frac{3}{2} + 18$과 같다.

**4.** $\sqrt{\lambda_1} = 1$, $\sqrt{\lambda_2} = 2$이다. 정규모드의 (6)에 의해 $T > 0$이 공통 주기인 것은 정확히 $T/(2\pi)$와 $2T/(2\pi)$가 정수일 때이므로 가장 작은 것은 $2\pi$이다.
:::

:::exercise[고리 모양으로 이은 세 물체]
질량이 모두 $m > 0$인 세 물체가 원둘레 위에 있고, 이웃한 두 물체가 모두 같은 용수철로 이어져 있다고 하자. 평형 자리에서 잰 변위를 $y_1$, $y_2$, $y_3$이라 하고, $\mathsf{M} = mI_3$과
$$
\begin{aligned}
W(y) = \tfrac{1}{2}k\bigl(&(y_1 - y_2)^2 + (y_2 - y_3)^2 \\
&+ (y_3 - y_1)^2\bigr)
\end{aligned}
$$
($k > 0$)로 정한 방정식 $\mathsf{M}y'' = -\operatorname{grad} W(y)$를 생각한다.

1. 비의 고윳값과 그 중복도를 구하라.
2. 해가 $\mathbb{R}$에서 유계인 것은 정확히 $y_1'(0) + y_2'(0) + y_3'(0) = 0$일 때이고, 그때 해는 $T = 2\pi\sqrt{m/(3k)}$에 대하여 $y(t + T) = y(t)$를 만족함을 보여라.
:::

:::solution
$\mathbf{1} = (1, 1, 1)$이라 하자. $\partial_1W(y) = k(2y_1 - y_2 - y_3) = k(3y_1 - (y_1 + y_2 + y_3))$이고 나머지 성분도 번호를 바꾸면 같으므로
$$
Ky = 3ky - k\langle \mathbf{1}, y \rangle\mathbf{1}
$$
이다.

**1.** $K\mathbf{1} = 3k\mathbf{1} - 3k\mathbf{1} = 0$이고, $\langle \mathbf{1}, v \rangle = 0$이면 $Kv = 3kv = \frac{3k}{m}\mathsf{M}v$이다. $\langle \mathbf{1}, v \rangle = 0$인 $v$ 전체는 $2$차원 부분공간이므로, [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (3)에 의해 비의 고윳값은 $0$(중복도 $1$)과 $3k/m$(중복도 $2$)이다. 중복도의 합이 $3$이므로 다른 비의 고윳값은 없다.

**2.** 해 $y$에 대하여 $s = \frac{1}{3}\langle \mathbf{1}, y \rangle$, $z = y - s\mathbf{1}$이라 하자. $\langle \mathbf{1}, z \rangle = 0$이다. $y'' = -\frac{1}{m}Ky = -\frac{3k}{m}z$이므로
$$
\begin{aligned}
s'' &= 0, \quad z'' = -\omega^2z, \\
\omega &= \sqrt{\frac{3k}{m}}
\end{aligned}
$$
이다. 따라서 $s(t) = s(0) + s'(0)t$이고, [[normal-modes|정규모드]]의 (1)을 $K = \omega^2I_3$, $\mathsf{M} = I_3$에 쓰면
$$
z(t) = \cos(\omega t)z(0) + \frac{\sin(\omega t)}{\omega}z'(0)
$$
이다. $z$는 유계이고 $z(t + 2\pi/\omega) = z(t)$이다. $\lVert y(t) \rVert \ge \sqrt{3}\lvert s(t) \rvert - \lVert z(t) \rVert$이므로 $y$가 유계인 것은 정확히 $s'(0) = 0$일 때이고, 이것은 $y_1'(0) + y_2'(0) + y_3'(0) = 0$과 같다. 그때 $s$는 상수이므로 $y(t + T) = y(t)$이고 $T = 2\pi/\omega = 2\pi\sqrt{m/(3k)}$이다.

비의 고윳값 $0$은 세 물체가 함께 원둘레를 따라 도는 운동에 해당한다.
:::

:::exercise[용수철 하나를 더할 때 비의 고윳값]
$n \ge 2$이고 $K$와 $\mathsf{M}$은 $n \times n$ 대칭행렬이며 $\mathsf{M}$은 양의 정부호라 하자. $v \in \mathbb{R}^n$은 $0$이 아니고 $\kappa$는 양수이며
$$
\langle K'x, x \rangle = \langle Kx, x \rangle + \kappa\langle v, x \rangle^2
$$
인 대칭행렬 $K' = K + \kappa vv^T$를 생각한다. $\lambda_k = \lambda_k(K, \mathsf{M})$, $\lambda_k' = \lambda_k(K', \mathsf{M})$이라 하자.

1. $1 \le k \le n - 1$이면 $\lambda_k \le \lambda_k' \le \lambda_{k+1}$이고, $\lambda_n \le \lambda_n'$임을 보여라.
2. 실수 $\lambda$가 $K$의 비의 고윳값으로 $r$번 나타나고 $r \ge 2$이면, $K'$의 비의 고윳값으로 적어도 $r - 1$번 나타남을 보여라.
3. $\kappa$를 크게 잡으면 $\lambda_n'$이 얼마든지 커짐을 보여라.
:::

:::solution
**1.** 모든 $x$에서 $\langle Kx, x \rangle \le \langle K'x, x \rangle$이므로 [[ratio-eigenvalues-and-constraints|비의 고윳값의 최대최소와 끼임]]의 (3)에 의해 모든 $k$에서 $\lambda_k \le \lambda_k'$이다.

$V = \{x \in \mathbb{R}^n : \langle v, x \rangle = 0\}$은 $n - 1$차원 부분공간이다. $V$의 기저를 열로 하는 $n \times (n - 1)$ 행렬을 $B$라 하자. $B^Tv = 0$이므로
$$
\begin{aligned}
B^TK'B &= B^TKB + \kappa(B^Tv)(B^Tv)^T \\
&= B^TKB
\end{aligned}
$$
이다. 따라서 $\mu_k = \lambda_k(B^TKB, B^T\mathsf{M}B)$는 $K$를 $K'$으로 바꾸어도 같은 수이다. $1 \le k \le n - 1$일 때 같은 항목의 (5)를 $K'$에 쓰면 $\lambda_k' \le \mu_k$이고, $K$에 쓰면 $\mu_k \le \lambda_{k+1}$이다. 합하면 $\lambda_k' \le \lambda_{k+1}$이다.

**2.** 비의 고윳값은 작은 것부터 센 것이므로 어떤 $k$에서 $\lambda_k = \lambda_{k+1} = \cdots = \lambda_{k+r-1} = \lambda$이다. $k \le j \le k + r - 2$이면 1에 의해 $\lambda = \lambda_j \le \lambda_j' \le \lambda_{j+1} = \lambda$이다. 이런 $j$는 $r - 1$개이다.

**3.** 비의 고윳값의 최대최소와 끼임의 (2)에 의해 $\lambda_n'$은 $x \ne 0$에서 $\langle K'x, x \rangle/\langle \mathsf{M}x, x \rangle$의 최댓값이다. $x = v$를 넣으면
$$
\lambda_n' \ge \frac{\langle Kv, v \rangle + \kappa\lVert v \rVert^4}{\langle \mathsf{M}v, v \rangle}
$$
이고 $\lVert v \rVert > 0$이므로 오른쪽은 $\kappa$가 커지면 얼마든지 커진다.

$i$번째와 $j$번째 물체 사이에 용수철을 더하는 것은 $v = e_i - e_j$인 경우이다. 용수철을 아무리 세게 해도 $\lambda_n$보다 커지는 비의 고윳값은 $\lambda_n'$ 하나뿐이다.
:::

:::exercise[두 문턱이 있는 퍼텐셜]
$\mathbb{R}^2$에서 질량 행렬이 $I_2$이고 퍼텐셜 에너지가
$$
W(x, y) = \tfrac{1}{2}x^2 + \tfrac{1}{2}y^2 + x^2y
$$
인 자연 라그랑지언을 생각한다.

1. 평형 자리를 모두 구하고 안정과 불안정을 판정하라.
2. $x^2 + y^2 = \frac{3}{4}$이면 $W(x, y) \ge \frac{1}{8}$임을 보여라. 등호는 언제 성립하는가?
3. 처음 자리가 원판 $x^2 + y^2 < \frac{3}{4}$에 있고 에너지가 $\frac{1}{8}$보다 작은 최대 해는 $\mathbb{R}$에서 정의되고 이 원판을 벗어나지 않음을 보여라.
:::

:::solution
**1.** 그래디언트는 $(x + 2xy,\ y + x^2)$이다. $0$이 되려면 $x(1 + 2y) = 0$, $y = -x^2$이어야 한다. $x = 0$이면 $y = 0$이고, $y = -\frac{1}{2}$이면 $x^2 = \frac{1}{2}$이다. 평형 자리는 $(0, 0)$과 $\bigl(\pm\frac{1}{\sqrt{2}}, -\frac{1}{2}\bigr)$의 셋이다. 헤세 행렬은
$$
\operatorname{Hess} W(x, y) = \begin{pmatrix} 1 + 2y & 2x \\ 2x & 1 \end{pmatrix}
$$
이다. $(0, 0)$에서는 $I_2$로 양의 정부호이므로 [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]의 (2)의 (ii)에 의해 안정이다. 나머지 두 점에서는 행렬식이 $0 \cdot 1 - (2x)^2 = -2$로 음수이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)에 의해 부정부호이고, [[instability-of-a-potential-equilibrium|퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리]]의 (4)에 의해 불안정이다.

**2.** $x^2 = \frac{3}{4} - y^2$을 넣으면
$$
\begin{aligned}
W(x, y) - \tfrac{1}{8} &= \tfrac{3}{8} + \bigl(\tfrac{3}{4} - y^2\bigr)y - \tfrac{1}{8} \\
&= \tfrac{1}{4} + \tfrac{3}{4}y - y^3 \\
&= (1 - y)\bigl(y + \tfrac{1}{2}\bigr)^2
\end{aligned}
$$
이다. $y^2 \le \frac{3}{4}$이므로 $1 - y > 0$이고 이 값은 $0$ 이상이다. 등호는 정확히 $y = -\frac{1}{2}$일 때, 곧 $x = \pm\frac{1}{\sqrt{2}}$인 두 불안정한 평형 자리에서 성립한다.

**3.** $B$를 이 열린 원판, $C$를 닫힌 원판 $x^2 + y^2 \le \frac{3}{4}$이라 하자. $C$는 유계인 닫힌집합이므로 콤팩트이고, $C - B$는 2의 원이므로 그 위에서 $\frac{1}{8} \le W$이다. 라그랑주–디리클레 안정 정리의 (1)을 $K = C$, $m = \frac{1}{8}$로 쓰면 결론을 얻는다.

2의 등호 때문에 이 원판에서 $m$을 $\frac{1}{8}$보다 크게 잡을 수는 없다. 원의 두 점에 불안정한 평형 자리가 놓여 있고, 그곳이 가장 낮은 문턱이다.
:::

:::exercise[안장의 직선에 매면 안정해지는가]
질량 행렬이 $I_2$이고 퍼텐셜 에너지가 $W(x) = \frac{1}{2}(x_1^2 - x_2^2)$인 $\mathbb{R}^2$의 질점을 생각한다. 실수 $\sigma$에 대하여 $M_\sigma = \{x \in \mathbb{R}^2 : x_2 = \sigma x_1\}$이라 하자.

1. 매이지 않은 질점의 평형 자리 $0$은 불안정함을 보여라.
2. $\varphi(u) = (u, \sigma u)$로 $M_\sigma$를 매개화하자. $M_\sigma$에 매인 운동을 $u$의 방정식으로 쓰고, 평형 자리 $u = 0$이 안정인 $\sigma$를 모두 구하라.
3. 거꾸로 $K$가 양의 정부호인 $W(x) = \frac{1}{2}\langle Kx, x \rangle$에서는 원점을 지나는 어떤 직선에 매어도 $0$이 안정함을 보여라.
:::

:::solution
**1.** $\operatorname{Hess} W(0) = \operatorname{diag}(1, -1)$이고 $\langle \operatorname{Hess} W(0)e_2, e_2 \rangle = -1 < 0$이므로 [[instability-of-a-potential-equilibrium|퍼텐셜 에너지의 이계도함수와 불안정한 평형 자리]]의 (3)에 의해 불안정이다.

**2.** [[constrained-motion-in-local-coordinates|매인 운동의 국소 좌표와 라그랑주 방정식]]의 (1)과 (2)에 의해 $\varphi \circ u$가 매인 운동인 것은 정확히 $u$가
$$
\begin{aligned}
\mathcal{L}(u, w) &= \tfrac{1}{2}(1 + \sigma^2)w^2 \\
&\quad - \tfrac{1}{2}(1 - \sigma^2)u^2
\end{aligned}
$$
의 라그랑주 방정식의 해일 때이다. 방정식은
$$
u'' = -\frac{1 - \sigma^2}{1 + \sigma^2}\,u
$$
이다. [[normal-modes|정규모드]]의 (4)를 $n = 1$에 쓰면 $u = 0$이 안정인 것은 정확히 $1 - \sigma^2 > 0$, 곧 $\lvert \sigma \rvert < 1$일 때이다. $\lvert \sigma \rvert = 1$이면 $u'' = 0$이고 $W$가 $M_\sigma$ 위에서 $0$이며, $u(t) = \delta t$ 꼴의 해가 아무리 작은 $\delta > 0$에서도 달아나므로 불안정이다.

이 비 $\frac{1 - \sigma^2}{1 + \sigma^2}$은 $-1$보다 크고 $1$ 이하이다. [[ratio-eigenvalues-and-constraints|비의 고윳값의 최대최소와 끼임]]의 (5)가 말하는 대로 $W$의 두 비의 고윳값 $-1$과 $1$ 사이에 있다.

**3.** 직선은 $0$이 아닌 $d$의 실수배 전체이고 $\varphi(u) = ud$로 매개화된다. 매개변수로 쓴 퍼텐셜 에너지는 $\frac{1}{2}\langle Kd, d \rangle u^2$, 질량은 $\lVert d \rVert^2$이고, $\langle Kd, d \rangle > 0$이다. 따라서 정규모드의 (4)에 의해 안정이다.

구속은 불안정한 자리를 안정하게 만들 수 있지만, 헤세 행렬이 양의 정부호인 안정한 자리를 불안정하게 만들지는 못한다.
:::

:::exercise[미끄러지는 수레에 단 진자]
$M_0$, $m$, $\ell$, $\gamma$가 양수이다. 질량이 $M_0$인 수레가 수평인 직선 위를 미끄러지고, 수레에 길이가 $\ell$인 막대로 질량이 $m$인 추가 매달려 있다. 수레의 자리를 $(x, 0)$, 추의 자리를 $(x + \ell\sin\theta,\ -\ell\cos\theta)$로 적고, 추의 퍼텐셜 에너지를 높이의 $m\gamma$배라 하자.

1. 좌표 $(\theta, x) \in \mathbb{R}^2$에서 운동에너지에서 퍼텐셜 에너지를 뺀 자연 라그랑지언 $\mathcal{L}$의 질량 행렬을 구하라.
2. 평형 자리 $(0, 0)$에서 비의 고윳값을 구하고, 이 평형 자리가 불안정함을 보여라.
3. $x$의 운동량의 값 $0$으로 줄인 라그랑지언에서는 $\theta = 0$이 안정한 평형 자리이고, 그 비의 고윳값이 2의 양수인 비의 고윳값과 같음을 보여라.
:::

:::solution
**1.** 곡선 $(\theta, x)$를 따라 추의 속도는 $(x' + \ell\theta'\cos\theta,\ \ell\theta'\sin\theta)$이므로 운동에너지는
$$
\begin{aligned}
&\tfrac{1}{2}M_0(x')^2 + \tfrac{1}{2}m\bigl((x')^2 \\
&\quad + 2\ell x'\theta'\cos\theta + \ell^2(\theta')^2\bigr)
\end{aligned}
$$
이다. 따라서
$$
\mathsf{G}(\theta, x) = \begin{pmatrix} m\ell^2 & m\ell\cos\theta \\ m\ell\cos\theta & M_0 + m \end{pmatrix}
$$
이고 퍼텐셜 에너지는 $W(\theta, x) = -m\gamma\ell\cos\theta$이다. $\det \mathsf{G} \ge m\ell^2(M_0 + m) - m^2\ell^2 = m\ell^2M_0 > 0$이고 대각합도 양수이므로 $\mathsf{G}$는 양의 정부호이다([[positive-definite-matrix|양의 정부호 행렬]]의 (10)의 (iii)).

**2.** $K = \operatorname{Hess} W(0, 0) = \operatorname{diag}(m\gamma\ell, 0)$이고 $\mathsf{M} = \mathsf{G}(0, 0)$이다.
$$
\begin{aligned}
&\det(K - \lambda\mathsf{M}) \\
&= -\lambda(M_0 + m)(m\gamma\ell - \lambda m\ell^2) \\
&\quad - \lambda^2m^2\ell^2 \\
&= \lambda m\ell\bigl(\lambda M_0\ell - (M_0 + m)\gamma\bigr)
\end{aligned}
$$
이므로 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 (3)에 의해 비의 고윳값은
$$
0, \qquad \frac{(M_0 + m)\gamma}{M_0\ell}
$$
이다.

$v$가 실수이면 $\theta(t) = 0$, $x(t) = vt$는 $\mathcal{L}$의 해이다. 해를 따라 $x$의 운동량 $(M_0 + m)v$는 상수이고, $\theta$의 방정식의 왼쪽 $(m\ell v)'$과 오른쪽 $\mathcal{L}_\theta = -m\ell\sin\theta\,\theta'x' - m\gamma\ell\sin\theta$는 $\theta = 0$에서 모두 $0$이기 때문이다. $v$가 아무리 작은 양수여도 이 해는 $(0, 0)$에서 끝없이 멀어지므로 평형 자리는 불안정하다.

**3.** $\mathcal{L}$에 $x$가 나타나지 않으므로 $x$는 순환 좌표이다. [[cyclic-coordinates-and-reduction|순환 좌표와 줄이기]]의 (3)을 $c = 0$으로 쓰면 줄인 라그랑지언은 질량이
$$
\begin{aligned}
\mathsf{G}_{\mathrm{r}}(\theta) &= m\ell^2 - \frac{m^2\ell^2(\cos\theta)^2}{M_0 + m} \\
&= m\ell^2\,\frac{M_0 + m(\sin\theta)^2}{M_0 + m}
\end{aligned}
$$
이고 퍼텐셜 에너지가 $W_0(\theta) = -m\gamma\ell\cos\theta$인 자연 라그랑지언이다. $W_0'(0) = 0$, $W_0''(0) = m\gamma\ell > 0$이므로 [[lagrange-dirichlet-stability|라그랑주–디리클레 안정 정리]]의 (2)의 (ii)에 의해 $\theta = 0$은 안정이다. 비의 고윳값은
$$
\begin{aligned}
\frac{W_0''(0)}{\mathsf{G}_{\mathrm{r}}(0)} &= m\gamma\ell \cdot \frac{M_0 + m}{m\ell^2M_0} \\
&= \frac{(M_0 + m)\gamma}{M_0\ell}
\end{aligned}
$$
로 2의 값과 같다.

2의 불안정은 추가 흔들리는 방향이 아니라 전체가 미끄러져 가는 방향에서 온다. 진동수의 제곱은 매단 점이 고정된 진자의 $\gamma/\ell$보다 크고, $M_0$이 커지면 그 값에 가까워진다.
:::

:::exercise[작은 진동의 오차는 꼭 제곱의 크기이다]
$\mathbb{R}$에서 질량이 $1$이고 퍼텐셜 에너지가 $W(x) = \frac{1}{2}x^2 + \frac{1}{3}x^3$인 자연 라그랑지언의 평형 자리 $0$을 생각한다. $s \ne 0$이 $0$에 가까운 실수일 때 $q$를 $q(0) = s$, $q'(0) = 0$인 최대 해, $y(t) = s\cos t$를 선형화 방정식의 해라 하고 $D = q - y$로 쓴다.

1. $D'' + D = -q^2$이고, $q$가 $[0, \pi]$에서 정의되면
   $$
   D(\pi) = -\int_0^{\pi} q(t)^2\sin t\,dt
   $$
   임을 보여라.
2. $s$가 $0$으로 갈 때 $D(\pi)/s^2$이 $-\frac{2}{3}$으로 수렴함을 보여라.
3. $p > 2$이면 [[small-oscillation-approximation|작은 진동의 근사와 그 오차]]의 (2)에서 $\lVert h \rVert^2$을 $\lVert h \rVert^p$으로 바꾼 어림은 이 방정식에서 어떤 상수로도 성립하지 않음을 보여라.
:::

:::solution
**1.** 방정식은 $q'' = -W'(q) = -q - q^2$이고 $y'' = -y$이므로 $D'' + D = -q^2$이다. $D'\sin t - D\cos t$를 미분하면
$$
D''\sin t + D\sin t = (D'' + D)\sin t
$$
이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
&-\int_0^{\pi} q^2\sin t\,dt \\
&\quad = \bigl[D'\sin t - D\cos t\bigr]_0^{\pi} \\
&\quad = D(\pi) + D(0)
\end{aligned}
$$
이고 $D(0) = s - s = 0$이다.

**2.** $0 < \varepsilon \le 1$이라 하자. 처음 상태의 벡터 $h = (s, 0)$의 길이는 $\lvert s \rvert$이다. 작은 진동의 근사와 그 오차의 (1)을 $T = \pi$에 쓰면 양수 $\delta$가 있어, $0 < \lvert s \rvert < \delta$이면 $q$는 $[0, \pi]$에서 정의되고 그 위에서 $\lvert q - y \rvert \le \varepsilon\lvert s \rvert$이다. $\lvert y \rvert \le \lvert s \rvert$이므로
$$
\begin{aligned}
\lvert q^2 - y^2 \rvert &\le \lvert q - y \rvert\bigl(\lvert q - y \rvert + 2\lvert y \rvert\bigr) \\
&\le \varepsilon(\varepsilon + 2)s^2 \le 3\varepsilon s^2
\end{aligned}
$$
이다. 한편 $-\frac{1}{3}(\cos t)^3$의 도함수가 $(\cos t)^2\sin t$이므로
$$
\begin{aligned}
\int_0^{\pi} y^2\sin t\,dt &= s^2\int_0^{\pi} (\cos t)^2\sin t\,dt \\
&= \tfrac{2}{3}s^2
\end{aligned}
$$
이다. $0 \le \sin t \le 1$이 $[0, \pi]$에서 성립하므로 1에 의해
$$
\Bigl\lvert \frac{D(\pi)}{s^2} + \frac{2}{3} \Bigr\rvert \le 3\pi\varepsilon
$$
이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 $D(\pi)/s^2$은 $-\frac{2}{3}$으로 수렴한다.

**3.** 바꾼 어림이 어떤 상수로 성립한다고 하자. $T = t = \pi$로 고정하면, $c'$과 양수 $\delta'$이 있어 $0 < \lvert s \rvert < \delta'$일 때 $\lvert D(\pi) \rvert \le c'\lvert s \rvert^p$이다. $s^2$으로 나누면 $\lvert D(\pi) \rvert/s^2 \le c'\lvert s \rvert^{p-2}$이고, $p > 2$이므로 오른쪽은 $s$가 $0$으로 갈 때 $0$으로 수렴한다. 이것은 2의 극한값의 절댓값이 $\frac{2}{3}$이라는 것과 모순이다.
:::
