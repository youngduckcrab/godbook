---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[두 좌표 가운데 작은 쪽과 큰 쪽]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $f(x) = \min\{x_1, x_2\}$, $g(x) = \max\{x_1, x_2\}$라 하자.

1. $J_\Omega f$와 $J_\Omega g$가 $\mathbf{H}^1(\Omega)$의 원소임을 보이고 약한 도함수를 모두 구하라.
2. $\lVert J_\Omega f \rVert_{\mathbf{H}^1}^2$과 $\langle J_\Omega f, J_\Omega g \rangle_{\mathbf{H}^1}$을 구하라.
3. $\mathsf{D}_1(J_\Omega f)$는 $\mathbf{H}^1(\Omega)$의 원소인가?
:::

:::solution
$V_1 = \{x \in \Omega : x_1 < x_2\}$, $V_2 = \{x \in \Omega : x_1 > x_2\}$, $N = \{x \in \Omega : x_1 = x_2\}$라 하고, $V_i$의 지시함수를 $\chi_i$로 쓰자.

**1.** $N$은 $\nu = (1, -1)$, $c = 0$인 초평면과 $\Omega$의 교집합이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (iii)에 의해 뺄 수 있는 집합이고 두 방향의 직선 조건을 만족한다. $f$와 $g$는 $\Omega$에서 유계이고 연속이다. $f$는 $V_1$에서 $x_1$, $V_2$에서 $x_2$이고 $g$는 그 반대이므로 둘 다 $\Omega - N$에서 연속미분가능하고 편도함수는 $0$이거나 $1$이다. 같은 항목의 (2)의 (i)에 의해
$$
\begin{aligned}
\mathsf{D}_1(J_\Omega f) &= \mathsf{D}_2(J_\Omega g) = J_\Omega\chi_1, \\
\mathsf{D}_2(J_\Omega f) &= \mathsf{D}_1(J_\Omega g) = J_\Omega\chi_2
\end{aligned}
$$
이다.

**2.** [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 (3)으로 계산한다. $V_1$에서 $f = x_1$이고 $x_1 = s$인 단면의 길이는 $1 - s$이며, $V_2$에서는 두 좌표를 바꾸어 같은 값을 얻으므로
$$
\begin{aligned}
\int_\Omega f^2 &= 2\int_0^1 s^2(1 - s)\,ds = \frac16
\end{aligned}
$$
이다. $\int_\Omega (\chi_1^2 + \chi_2^2) = 1$이므로 $\lVert J_\Omega f \rVert_{\mathbf{H}^1}^2 = \frac16 + 1 = \frac76$이다.

$\Omega$의 모든 점에서 $f(x)g(x) = x_1x_2$이고 $\chi_1\chi_2 = 0$이므로
$$
\begin{aligned}
&\langle J_\Omega f, J_\Omega g \rangle_{\mathbf{H}^1} \\
&\quad = \int_\Omega x_1x_2\,dx + 2\int_\Omega \chi_1\chi_2 = \frac14
\end{aligned}
$$
이다.

**3.** 아니다. $J_\Omega\chi_1 \in \mathbf{H}^1(\Omega)$라 하자. $\partial V_1 \cap \Omega = N$은 뺄 수 있는 집합이므로 이미 아는 함수의 약한 도함수의 (4)의 (i)에 의해 두 약한 도함수는 모두 $0$이다. $\Omega$는 유계인 연결 열린집합이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $J_\Omega\chi_1 = J_\Omega c$인 실수 $c$가 있다. $\chi_1$은 $V_1$과 $V_2$의 모든 점에서 연속이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 $1 = c = 0$이다. 이것은 모순이다.
:::

:::exercise[원점에서 방향마다 다른 함수]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $0 \le \beta < 2$인 실수 $\beta$에 대하여 $x \in \Omega - \{0\}$에서
$$
f_\beta(x) = \frac{x_1}{\lVert x \rVert^\beta}
$$
라 하자.

1. $f_\beta \in \mathcal{R}^2(\Omega - \{0\})$임을 보여라.
2. $J_\Omega f_\beta \in \mathbf{H}^1(\Omega)$인 $\beta$를 모두 구하고, 그때 $\lVert \mathsf{D}(J_\Omega f_\beta) \rVert^2$을 구하라.
3. 유계인 함수 $f_1$은 어떠한가? 원점은 점 하나일 뿐인데도 결과가 이렇게 되는 까닭을 말하라.
:::

:::solution
$\Omega_0 = \Omega - \{0\}$으로 쓴다. 자연수 $m \ge 3$에 대하여 $K_m = \{x : \frac1m \le \lVert x \rVert \le 1 - \frac1m\}$이라 하면 $(K_m)$은 $\Omega_0$의 소진열이다. $\Omega_0$에 포함되는 콤팩트 집합 위에서 $\lVert x \rVert$는 $0$보다 큰 최솟값과 $1$보다 작은 최댓값을 갖기 때문이다. 따라서 $0$ 이상인 연속함수의 $\Omega_0$ 위의 적분은 $K_m$ 위의 적분의 극한이고([[integral-on-an-open-set|열린집합 위의 적분]]의 (3)의 (i)), $K_m$ 위의 적분은 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)로 계산한다. $x = \rho(\cos t, \sin t)$로 쓴다.

**1.** $f_\beta(x)^2 = \rho^{2 - 2\beta}(\cos t)^2$이므로
$$
\begin{aligned}
\int_{\Omega_0} f_\beta^2 &= \lim_{m \to \infty} \pi\int_{1/m}^{1 - 1/m} \rho^{3 - 2\beta}\,d\rho \\
&= \frac{\pi}{4 - 2\beta}
\end{aligned}
$$
이다. $\beta < 2$이므로 $3 - 2\beta > -1$이기 때문이다.

**2.** 답은 $\beta < 1$이다. $\Omega_0$에서
$$
\begin{aligned}
\partial_1f_\beta(x) &= \rho^{-\beta}\bigl(1 - \beta(\cos t)^2\bigr), \\
\partial_2f_\beta(x) &= -\beta\rho^{-\beta}\cos t\sin t
\end{aligned}
$$
이고, 제곱하여 더하면
$$
\begin{aligned}
&\rho^{-2\beta}\bigl(1 - 2\beta(\cos t)^2 + \beta^2(\cos t)^2\bigr) \\
&\ = \rho^{-2\beta}\bigl((1 - \beta)^2(\cos t)^2 + (\sin t)^2\bigr)
\end{aligned}
$$
이다. 따라서 $[0, \infty]$에서
$$
\begin{aligned}
&\int_{\Omega_0} \bigl((\partial_1f_\beta)^2 + (\partial_2f_\beta)^2\bigr) \\
&\ = \pi\bigl((1 - \beta)^2 + 1\bigr) \\
&\quad \cdot \lim_{m \to \infty} \int_{1/m}^{1 - 1/m} \rho^{1 - 2\beta}\,d\rho
\end{aligned}
$$
이다. 이 극한은 $\beta < 1$이면 $\frac{1}{2 - 2\beta}$이고 $\beta \ge 1$이면 $\infty$이다.

$\beta < 1$이면 두 편도함수는 $\mathcal{R}^2(\Omega_0)$의 원소이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $J_\Omega f_\beta \in \mathbf{H}^1(\Omega)$이고
$$
\lVert \mathsf{D}(J_\Omega f_\beta) \rVert^2 = \frac{\pi\bigl((1 - \beta)^2 + 1\bigr)}{2 - 2\beta}
$$
이다. $\beta \ge 1$일 때 $J_\Omega f_\beta \in \mathbf{H}^1(\Omega)$라 하자. $\Omega_0$으로 제한한 원소 $J_{\Omega_0}f_\beta$도 $\mathbf{H}^1(\Omega_0)$의 원소이고([[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (2)의 (i)), $f_\beta$는 $\Omega_0$에서 연속미분가능하므로 이미 아는 함수의 약한 도함수의 (1)의 (ii)에 의해 두 편도함수가 $\mathcal{R}^2(\Omega_0)$의 원소이다. 그러면 위의 적분이 실수이므로 모순이다.

**3.** $|f_1| \le 1$이지만 2에 의해 $J_\Omega f_1$은 $\mathbf{H}^1(\Omega)$의 원소가 아니다. $f_1$의 값은 방향의 코사인이어서 원점에 가까워져도 같은 폭으로 변한다. 그래서 반지름이 $\rho$인 원 위에서 기울기의 크기가 $\rho^{-1}$에 비례하고, 그 제곱의 적분은 $\int \rho^{-1}\,d\rho$처럼 커진다. 점 하나를 무시해도 된다는 것은 점 밖에서 편도함수가 제곱적분가능할 때의 말이고, 그 가정은 점 둘레에서 함수가 어떻게 변하는지에 달려 있다.
:::

:::exercise[중간 도함수를 양 끝으로 누르기]
1. $u \in \mathbf{H}^1(\mathbb{R}^n)$이고 $\mathsf{D}_j(\mathsf{D}_ju)$가 있으면
   $$
   \begin{gathered}
   \lVert \mathsf{D}_ju \rVert^2 = -\langle u, \mathsf{D}_j(\mathsf{D}_ju) \rangle, \\
   \lVert \mathsf{D}_ju \rVert^2 \le \lVert u \rVert\,\lVert \mathsf{D}_j(\mathsf{D}_ju) \rVert
   \end{gathered}
   $$
   임을 보여라.
2. $\mathbb{R}^n$을 구간 $(0, 1)$로 바꾸면 둘째 식은 거짓임을 예로 보여라.
3. $c \ge 0$이 실수이고 $u \in \mathbf{H}^1(\mathbb{R}^n)$의 모든 $\mathsf{D}_j(\mathsf{D}_ju)$가 있으며 그 합이 $cu$이면 $u = 0$임을 보여라. $n = 1$, $c = 1$일 때 $\mathbb{R}$를 $(0, \infty)$로 바꾸면 어떠한가?
:::

:::solution
**1.** [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (ii)에 의해, 자연수 $m$마다 $\lVert u - J\varphi \rVert_{\mathbf{H}^1} < \frac1m$인 $\varphi \in C_c^\infty(\mathbb{R}^n)$가 있다($J = J_{\mathbb{R}^n}$). 그런 $\varphi$ 하나에서 $w = \mathsf{D}_ju$의 약한 도함수의 정의에 의해
$$
\begin{aligned}
\langle \mathsf{D}_j(J\varphi), w \rangle &= \langle J(\partial_j\varphi), w \rangle \\
&= -\langle J\varphi, \mathsf{D}_jw \rangle
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&|\langle \mathsf{D}_ju, w \rangle + \langle u, \mathsf{D}_jw \rangle| \\
&\ = |\langle \mathsf{D}_j(u - J\varphi), w \rangle \\
&\qquad + \langle u - J\varphi, \mathsf{D}_jw \rangle| \\
&\ \le \frac1m\bigl(\lVert w \rVert + \lVert \mathsf{D}_jw \rVert\bigr)
\end{aligned}
$$
이다. $m$은 아무 자연수이므로 왼쪽은 $0$이고, 이것이 첫째 식이다. 둘째 식은 코시–슈바르츠 부등식이다.

**2.** $u = J_{(0,1)}x$라 하자. $\mathsf{D}_1u = J_{(0,1)}1$이고 $\mathsf{D}_1(\mathsf{D}_1u) = 0$이므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)), 둘째 식의 왼쪽은 $1$이고 오른쪽은 $0$이다. 시험함수가 주는 원소로 이 $u$를 도함수까지 어림할 수 있었다면 1의 증명이 그대로 통했을 것이므로, 그런 어림은 없다.

**3.** 1의 첫째 식을 $j$에 대하여 더하면
$$
\lVert \mathsf{D}u \rVert^2 = -\langle u, cu \rangle = -c\lVert u \rVert^2 \le 0
$$
이므로 $\mathsf{D}u = 0$이다. $\mathbb{R}^n$은 연결이고 $\int_{\mathbb{R}^n} 1 = \infty$이므로 매끄러운 함수로 하는 안쪽 어림의 (3)에 의해 $u = 0$이다.

$(0, \infty)$에서는 거짓이다. $f(x) = \exp(-x)$라 하면 $f$, $f'$, $f''$의 제곱의 적분이 모두 $\frac12$이므로 $u = J_{(0, \infty)}f$는 $\mathbf{H}^1((0, \infty))$의 원소이고 $\mathsf{D}_1(\mathsf{D}_1u) = J_{(0,\infty)}f'' = u \ne 0$이다.
:::

:::exercise[비스듬히 민 정사각형의 에너지]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $T(x) = (x_1 + \frac32x_2,\ x_2)$, $\Omega' = T(\Omega)$라 하자.

1. 모든 $v \in \mathbf{H}^1(\Omega')$에서 $\lVert \mathsf{D}v \rVert^2 = \langle \mathsf{M}_B\mathsf{D}(T^*v), \mathsf{D}(T^*v) \rangle$인 상수행렬 $B$를 구하라.
2. 모든 $v \in \mathbf{H}^1(\Omega')$에서
   $$
   \begin{aligned}
   \tfrac14\lVert \mathsf{D}(T^*v) \rVert^2 &\le \lVert \mathsf{D}v \rVert^2 \\
   &\le 4\lVert \mathsf{D}(T^*v) \rVert^2
   \end{aligned}
   $$
   임을 보여라.
3. 두 부등식의 등호가 각각 성립하고 $\mathsf{D}v \ne 0$인 $v$를 하나씩 찾아라.
:::

:::solution
**1.** $T$는 가역 선형사상이고 야코비 행렬은 상수이므로 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (3)을 단위행렬 $A$로 쓸 수 있다.
$$
\begin{aligned}
DT &= \begin{pmatrix} 1 & \frac32 \\ 0 & 1 \end{pmatrix}, \\
DT^{-1} &= \begin{pmatrix} 1 & -\frac32 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이고 $|\det DT| = 1$이므로
$$
B = DT^{-1}DT^{-T} = \begin{pmatrix} \frac{13}{4} & -\frac32 \\[1mm] -\frac32 & 1 \end{pmatrix}
$$
이다.

**2.** $\xi \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
&\langle B\xi, \xi \rangle - \tfrac14\lVert \xi \rVert^2 \\
&\quad = 3\xi_1^2 - 3\xi_1\xi_2 + \tfrac34\xi_2^2 \\
&\quad = 3\bigl(\xi_1 - \tfrac12\xi_2\bigr)^2 \ge 0, \\
&4\lVert \xi \rVert^2 - \langle B\xi, \xi \rangle \\
&\quad = \tfrac34\xi_1^2 + 3\xi_1\xi_2 + 3\xi_2^2 \\
&\quad = \tfrac34(\xi_1 + 2\xi_2)^2 \ge 0
\end{aligned}
$$
이다. $U = \mathsf{D}(T^*v)$라 하고 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (5)의 (iii)을 $B$와 $c = \frac14$에, 또 $4I_2 - B$와 $c = 0$에 쓰면 $\frac14\lVert U \rVert^2 \le \langle \mathsf{M}_BU, U \rangle \le 4\lVert U \rVert^2$이다. 1에 의해 가운데가 $\lVert \mathsf{D}v \rVert^2$이다.

**3.** 2의 계산에서 등호는 $\xi_1 = \frac12\xi_2$일 때와 $\xi_1 = -2\xi_2$일 때 성립한다. 그래서 $T^*v$의 기울기가 그런 상수벡터가 되게 한다. $y = T(x)$이면 $x_1 = y_1 - \frac32y_2$, $x_2 = y_2$이다.

왼쪽 등호: $T^*v = J_\Omega(x_1 + 2x_2)$, 곧 $v = J_{\Omega'}(y_1 + \frac12y_2)$라 하자. $\Omega$와 $\Omega'$의 부피는 $1$이므로 $\lVert \mathsf{D}v \rVert^2 = 1 + \frac14 = \frac54$이고 $\lVert \mathsf{D}(T^*v) \rVert^2 = 1 + 4 = 5$이다.

오른쪽 등호: $T^*v = J_\Omega(2x_1 - x_2)$, 곧 $v = J_{\Omega'}(2y_1 - 4y_2)$라 하자. $\lVert \mathsf{D}v \rVert^2 = 4 + 16 = 20$이고 $\lVert \mathsf{D}(T^*v) \rVert^2 = 4 + 1 = 5$이다.
:::

:::exercise[사인과 코사인을 합성하기]
$\Omega \subseteq \mathbb{R}^n$이 유계 열린집합이고 $u \in \mathbf{H}^1(\Omega)$라 하자. $t$를 $\sin t$, $\cos t$로 보내는 함수를 $u$에 합성한 원소를 $\sin(u)$, $\cos(u)$로 쓴다.

1. $\sin(u)$, $\cos(u) \in \mathbf{H}^1(\Omega)$이고
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(\sin(u)) \rVert^2 + \lVert \mathsf{D}(\cos(u)) \rVert^2 \\
   &\quad = \lVert \mathsf{D}u \rVert^2
   \end{aligned}
   $$
   임을 보여라.
2. $\Omega$가 공집합이 아닌 연결 열린집합이고 $\sin(u) = 0$이면, $u = J_\Omega(k\pi)$인 정수 $k$가 있음을 보여라.
3. 2에서 $u \in \mathbf{H}^1(\Omega)$를 $u \in \mathbf{L}^2(\Omega)$로 바꾸면 거짓임을 예로 보여라. $\Omega$가 연결이라는 가정을 빼면 어떠한가?
:::

:::solution
$\mathsf{M}_{g(u)}$는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (2)의 작용소이다.

**1.** 사인과 코사인은 미분가능하고 도함수가 유계이며 립시츠 연속이다. $\Omega$가 유계이므로 [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (1)에 의해 두 원소는 $\mathbf{H}^1(\Omega)$에 들고
$$
\begin{aligned}
\mathsf{D}_j(\sin(u)) &= \mathsf{M}_{\cos(u)}(\mathsf{D}_ju), \\
\mathsf{D}_j(\cos(u)) &= -\mathsf{M}_{\sin(u)}(\mathsf{D}_ju)
\end{aligned}
$$
이다. 립시츠 함수와의 합성과 부호의 (2)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\lVert \mathsf{M}_{\cos(u)}\mathsf{D}_ju \rVert^2 + \lVert \mathsf{M}_{\sin(u)}\mathsf{D}_ju \rVert^2 \\
&\ = \langle \mathsf{M}_{\cos(u)}\mathsf{M}_{\cos(u)}\mathsf{D}_ju, \mathsf{D}_ju \rangle \\
&\quad + \langle \mathsf{M}_{\sin(u)}\mathsf{M}_{\sin(u)}\mathsf{D}_ju, \mathsf{D}_ju \rangle \\
&\ = \langle \mathsf{M}_{g(u)}\mathsf{D}_ju, \mathsf{D}_ju \rangle
\end{aligned}
$$
이고, 여기서 $g = \cos^2 + \sin^2$은 값이 $1$인 상수함수이다. $f \in \mathcal{R}^2(\Omega)$이면 $\mathsf{M}_{g(J_\Omega f)} = \mathsf{M}_1$은 항등사상이고, $u$에 대한 연속성에 의해 $\mathsf{M}_{g(u)}$도 항등사상이다. 따라서 위의 값은 $\lVert \mathsf{D}_ju \rVert^2$이고, $j$에 대하여 더하면 된다.

**2.** $\sin(u) = 0$이라 하자. 사인은 $\Omega$에서 합성할 수 있으므로 립시츠 함수와의 합성과 부호의 (2)의 (iv)에 의해, 모든 $\varphi \in C_c(\Omega)$에서 $\mathsf{M}_{\sin(u)}J_\Omega\varphi = \mathsf{M}_\varphi(\sin(u)) = 0$이다. $J_\Omega\varphi$ 전체는 조밀하고 $\mathsf{M}_{\sin(u)}$는 유계이므로 $\mathsf{M}_{\sin(u)}$는 영사상이다. 그러면 $\mathsf{D}_j(\cos(u)) = 0$이다. 또 $\sin(u) = 0$이므로 $\mathsf{D}_j(\sin(u)) = 0$이다. 1에 의해 $\mathsf{D}u = 0$이다.

[[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $u = J_\Omega c$인 실수 $c$가 있다. $0 = \sin(u) = J_\Omega(\sin c)$이고 $\Omega$는 공집합이 아니므로 $\sin c = 0$이다. 따라서 $c = k\pi$인 정수 $k$가 있다.

**3.** $\Omega = (-1, 1)$이고 $u = J_\Omega(\pi\chi_{(0,1)})$이라 하자. 합성의 정의에 의해 $\sin(u)$는 영함수가 주는 원소이므로 $\sin(u) = 0$이지만, $u$는 상수함수가 주는 원소가 아니다. 이 $u$는 $\mathbf{H}^1(\Omega)$의 원소가 아니다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (4)의 (ii)).

연결이라는 가정을 빼도 거짓이다. $\Omega = (-1, 0) \cup (0, 1)$이면 같은 식의 $u$가 두 조각에서 상수이므로 $u \in \mathbf{H}^1(\Omega)$이고 $\sin(u) = 0$이지만, 두 조각의 상수가 $0$과 $\pi$로 다르다.
:::

:::exercise[왼쪽 끝의 값을 읽는 벡터]
$\Omega = (0, 1)$이고, $u \in \mathbf{H}^1(\Omega)$를 주는 연속함수 $[0, 1] \to \mathbb{R}$를 $f_u$로 쓰자. $t \in [0, 1]$에서
$$
g(t) = \frac{\cosh(1 - t)}{\sinh 1}
$$
라 하자.

1. 모든 $u \in \mathbf{H}^1(\Omega)$에서 $\langle u, J_\Omega g \rangle_{\mathbf{H}^1} = f_u(0)$임을 보여라.
2. 모든 $u \in \mathbf{H}^1(\Omega)$에서 $f_u(0)^2 \le C\lVert u \rVert_{\mathbf{H}^1}^2$인 가장 작은 실수 $C$를 구하라. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)의 최댓값의 부등식에서 나오는 상수와 비교하라.
3. $f_u(0) = 1$인 $u \in \mathbf{H}^1(\Omega)$ 가운데 $\lVert u \rVert_{\mathbf{H}^1}$이 가장 작은 것을 구하라.
:::

:::solution
**1.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (1)과 (4)에 의해 $g$는 두 번 연속미분가능하고
$$
\begin{gathered}
g'(t) = -\frac{\sinh(1 - t)}{\sinh 1}, \quad g'' = g, \\
g'(0) = -1, \quad g'(1) = 0
\end{gathered}
$$
이다. 구간 위의 소볼레프 공간의 (4)를 $u$와 $J_\Omega g'$에 쓰면
$$
\begin{aligned}
&\langle \mathsf{D}u, J_\Omega g' \rangle + \langle u, J_\Omega g'' \rangle \\
&\quad = f_u(1)g'(1) - f_u(0)g'(0) \\
&\quad = f_u(0)
\end{aligned}
$$
이다. $g'' = g$이므로 왼쪽은 $\langle u, J_\Omega g \rangle_{\mathbf{H}^1}$이다.

**2.** 1과 코시–슈바르츠 부등식에 의해 $f_u(0)^2 \le \lVert J_\Omega g \rVert_{\mathbf{H}^1}^2\,\lVert u \rVert_{\mathbf{H}^1}^2$이고, $u = J_\Omega g$일 때 등호가 성립하며 $J_\Omega g \ne 0$이다. 따라서 가장 작은 $C$는 $\lVert J_\Omega g \rVert_{\mathbf{H}^1}^2$이고, 1을 $u = J_\Omega g$에 쓰면
$$
C = g(0) = \frac{\cosh 1}{\sinh 1} = 1.3130\cdots
$$
이다.

최댓값의 부등식에서는 $|f_u(0)| \le \lVert u \rVert + \lVert \mathsf{D}u \rVert$이고 오른쪽의 제곱은 $2(\lVert u \rVert^2 + \lVert \mathsf{D}u \rVert^2)$ 이하이므로 상수 $2$가 나온다. 왼쪽 끝에서는 더 작은 상수로 충분하다.

**3.** $f_u(0) = 1$이면 2에 의해 $\lVert u \rVert_{\mathbf{H}^1}^2 \ge \frac1C = \frac{\sinh 1}{\cosh 1}$이다. $u_0 = \frac1C J_\Omega g$라 하면 $f_{u_0}(0) = \frac{g(0)}{C} = 1$이고 $\lVert u_0 \rVert_{\mathbf{H}^1}^2 = \frac{1}{C^2} \cdot C = \frac1C$이므로 최솟값을 준다. 이것은 $t$에서의 값이 $\dfrac{\cosh(1 - t)}{\cosh 1}$인 함수가 주는 원소이다.

이런 원소는 하나뿐이다. $f_u(0) = 1$이고 $\lVert u \rVert_{\mathbf{H}^1}^2 = \frac1C$이면 1에 의해
$$
\begin{aligned}
&\lVert u - u_0 \rVert_{\mathbf{H}^1}^2 \\
&\ = \frac1C - \frac2C\langle u, J_\Omega g \rangle_{\mathbf{H}^1} + \frac1C \\
&\ = \frac2C - \frac2C f_u(0) = 0
\end{aligned}
$$
이기 때문이다.
:::

:::exercise[섞인 미분만 보아서는 모자라다]
$\Omega = \{x \in \mathbb{R}^2 : -1 < x_1 < 1,\ -1 < x_2 < 1\}$이라 하자. 실수 $t$에 대하여 $t > 0$이면 $s(t) = 1$, $t < 0$이면 $s(t) = -1$, $s(0) = 0$이라 하고, $u$를 $f(x) = s(x_1) + s(x_2)$가 주는 원소라 하자.

1. 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u, J_\Omega(\partial_1\partial_2\varphi) \rangle = 0$임을 보여라.
2. $\mathsf{D}_1u$도 $\mathsf{D}_2u$도 없음을 보여라.
3. $v \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle v, J_\Omega(\partial_1\partial_2\varphi) \rangle = 0$이고 $\mathsf{D}_1v$가 있으면, $\mathsf{D}_2(\mathsf{D}_1v)$도 있고 그것은 $0$임을 보여라.
:::

:::solution
$f$는 유계이고, 두 좌표축 위의 점을 뺀 모든 점에서 연속이므로 $\mathcal{R}^2(\Omega)$의 원소이다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (ii)).

**1.** $\varphi$는 매끄러우므로 $\partial_1\partial_2\varphi = \partial_2\partial_1\varphi$이다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 (3)에 의해
$$
\begin{aligned}
&\int_\Omega s(x_1)\,\partial_2\partial_1\varphi(x)\,dx \\
&\ = \int_{-1}^1 s(x_1)\Bigl(\int_{-1}^1 \partial_2(\partial_1\varphi)\,dx_2\Bigr)dx_1
\end{aligned}
$$
이다. $\partial_1\varphi$는 콤팩트 집합 밖에서 $0$이므로 $x_1$을 고정하면 안쪽 적분은 양 끝의 값 $0$의 차, 곧 $0$이다. 따라서 이 적분은 $0$이다. $s(x_2)$의 항은 $x_2$를 고정하고 $x_1$로 먼저 적분하면 같은 계산으로 $0$이다([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)에 의해 두 좌표의 차례를 바꿀 수 있다). 둘을 더하면 된다.

**2.** $V_j = \{x \in \Omega : x_j > 0\}$의 지시함수를 $\chi_j$라 하면, 좌표축 위의 점을 빼고 $s(x_j) = 2\chi_j(x) - 1$이므로
$$
u = 2J_\Omega\chi_1 + 2J_\Omega\chi_2 - J_\Omega2
$$
이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (4)의 (ii)에 의해 $\mathsf{D}_1(J_\Omega\chi_2) = 0$이고, 상수함수가 주는 원소의 약한 도함수도 $0$이다. $\mathsf{D}_1u$가 있다면 [[weak-derivative|약한 도함수]]의 (4)의 (i)에 의해 $\mathsf{D}_1(J_\Omega\chi_1)$도 있다. 그러나 $x_1 = 0$인 점이 $\Omega$에 있으므로 이것은 이미 아는 함수의 약한 도함수의 (4)의 (ii)에 어긋난다. 첨수 $1$과 $2$를 바꾸면 $\mathsf{D}_2u$도 없다.

**3.** $w = \mathsf{D}_1v$라 하자. $\varphi \in C_c^\infty(\Omega)$이면 $\partial_2\varphi$도 시험함수이므로
$$
\begin{aligned}
\langle w, J_\Omega(\partial_2\varphi) \rangle &= -\langle v, J_\Omega(\partial_1\partial_2\varphi) \rangle \\
&= 0 = -\langle 0, J_\Omega\varphi \rangle
\end{aligned}
$$
이다. 약한 도함수의 (2)에 의해 $\mathsf{D}_2w = 0$이다.

1과 2의 $u$에서는 섞어서 두 번 미분한 것이 시험함수로 보면 $0$이지만 한 번 미분한 것이 없다. 약한 도함수의 (6)이 $\mathsf{D}_iu$와 $\mathsf{D}_ju$가 모두 있다고 가정하는 까닭을 여기서 볼 수 있다.
:::
