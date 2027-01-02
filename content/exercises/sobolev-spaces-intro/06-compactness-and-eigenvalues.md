---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[두 배로 긴 직사각형의 겹친 고윳값]
$Q = (0, 1) \times (0, 2)$이다.

1. $\lambda_1(Q), \dots, \lambda_8(Q)$를 구하고, 중복도가 $2$ 이상인 디리클레 고윳값 가운데 가장 작은 것을 찾아라.
2. $\lambda$를 1에서 찾은 겹친 고윳값이라 하자. $Q$의 점 $p$마다 $U(p) = 0$인 $\lambda$의 고유함수 $U$가 있음을 보여라. $\lambda_1(Q)$에서도 그런가?
:::

:::solution
**1.** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)에 의해 고윳값의 목록은 자연수 $m_1$, $m_2$에 대한
$$
\pi^2\Bigl(m_1^2 + \frac{m_2^2}{4}\Bigr) = \frac{\pi^2}{4}\bigl(4m_1^2 + m_2^2\bigr)
$$
을 작은 것부터 늘어놓은 것이다. $N = 4m_1^2 + m_2^2 \le 29$인 것을 모두 적는다. $m_1 = 1$이면 $m_2 = 1, \dots, 5$에서 $5, 8, 13, 20, 29$이고, $m_1 = 2$이면 $m_2 = 1, 2, 3$에서 $17, 20, 25$이며, $m_1 \ge 3$이면 $N \ge 37$이다. 따라서 $\lambda_1(Q), \dots, \lambda_8(Q)$는 $\frac{\pi^2}{4}$에 차례로
$$
5,\ 8,\ 13,\ 17,\ 20,\ 20,\ 25,\ 29
$$
를 곱한 것이다. 처음으로 겹치는 값은 $\lambda_5(Q) = \lambda_6(Q) = 5\pi^2$이고 중복도는 $2$이다.

**2.** $\lambda = 5\pi^2$은 $(m_1, m_2) = (1, 4)$와 $(2, 2)$에서 나오고, 고유공간은
$$
\begin{aligned}
U_1(x) &= \sin(\pi x_1)\sin(2\pi x_2), \\
U_2(x) &= \sin(2\pi x_1)\sin(\pi x_2)
\end{aligned}
$$
가 주는 두 원소를 기저로 갖는다. 점 $p$에서 $U_1(p) = 0$이면 $U = U_1$로 둔다. $U_1(p) \ne 0$이면 $U = U_2(p)U_1 - U_1(p)U_2$로 둔다. $U_1$과 $U_2$가 주는 원소는 일차독립이고 $U_2$의 계수가 $0$이 아니므로 $J_QU \ne 0$이다. 곧 $U$는 $\lambda$의 고유함수이고 $U(p) = 0$이다.

$\lambda_1(Q)$에서는 그렇지 않다. $Q$는 볼록하므로 연결이고, [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 첫째 고유함수는 $Q$의 어느 점에서도 $0$이 아니다.
:::

:::exercise[직각이등변삼각형의 첫째 고윳값]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_2 < x_1 < \pi\}$이고
$$
\begin{aligned}
U(x) &= \sin x_1\sin 2x_2 \\
&\quad - \sin 2x_1\sin x_2
\end{aligned}
$$
라 하자.

1. $\Omega$의 모든 점에서 $U > 0$임을 보여라.
2. $\lambda_1(\Omega) = 5$임을 보여라.
3. 직각을 낀 두 변의 길이가 모두 $a > 0$인 직각삼각형의 내부의 첫째 디리클레 고윳값을 구하라.
:::

:::solution
**1.** $\sin 2t = 2\sin t\cos t$이므로
$$
\begin{aligned}
&U(x) \\
&\quad = 2\sin x_1\sin x_2\,(\cos x_2 - \cos x_1)
\end{aligned}
$$
이다. $\Omega$에서 $0 < x_2 < x_1 < \pi$이므로 두 사인은 양수이다. 코사인은 $[0, \pi]$에서 순감소하므로 $\cos x_2 - \cos x_1 > 0$이다.

**2.** $U$는 $\mathbb{R}^2$에서 매끄럽고 두 항의 라플라시안이 모두 자신의 $-5$배이므로 $-\operatorname{lap}U = 5U$이다. $\Omega$의 경계의 점에서는 $x_2 = 0$이거나 $x_1 = \pi$이거나 $x_1 = x_2$이고, 1의 식에 의해 어느 경우에나 $U = 0$이다. $\operatorname{lap}U$는 유계이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega U$는 오른쪽이 $5J_\Omega U$인 디리클레 문제의 약한 해이다. 곧 $J_\Omega U \in \mathbf{H}^1_0(\Omega)$이고 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\langle \mathsf{D}v, \mathsf{D}J_\Omega U \rangle = 5\langle v, J_\Omega U \rangle
$$
이다. $U > 0$이므로 $J_\Omega U \ne 0$이고, $U$는 디리클레 고윳값 $5$의 고유함수이다. $\Omega$는 볼록하므로 연결이고, $U$가 $\Omega$에서 $0$ 이상이므로 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (3)에 의해 $5 = \lambda_1(\Omega)$이다.

**3.** 그런 삼각형의 내부는 $\Omega$를 $s = \frac{a}{\pi}$배로 늘이고 직교행렬로 옮긴 뒤 평행이동한 것이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (2)에 의해 첫째 고윳값은 $s^{-2} \cdot 5 = \frac{5\pi^2}{a^2}$이다.
:::

:::exercise[고윳값까지의 거리와 해의 크기]
$\Omega$는 공집합이 아닌 유계 열린집합이고 실수 $\mu$는 $\Omega$의 디리클레 고윳값이 아니라고 하자.

1. $\delta = \min\{|\lambda_k(\Omega) - \mu| : k \in \mathbb{N}\}$이 있고 양수임을 보여라.
2. $f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1_0(\Omega)$가 $-\operatorname{lap}u - \mu u = f$를 약한 꼴로 만족하면, 곧 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\langle \mathsf{D}v, \mathsf{D}u \rangle - \mu\langle v, u \rangle = \langle v, f \rangle$이면
   $$
   \lVert u \rVert \le \frac1\delta\lVert f \rVert
   $$
   임을 보이고, 등호가 성립하는 $f \ne 0$이 있음을 보여라.
3. $\Omega = (0, 1) \times (0, 1)$이고 $\mu = 6\pi^2$일 때 $\delta$를 구하고, 2에서 등호가 성립하는 $f \ne 0$과 그때의 $u$를 하나씩 적어라.
:::

:::solution
**1.** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (i)에 의해 $(\lambda_k(\Omega))$는 무한히 커진다. 그러므로 $\lambda_k(\Omega) \le \mu + |\lambda_1(\Omega) - \mu|$인 $k$는 유한 개이고 $k = 1$은 그 가운데 하나이다. 나머지 $k$에서는 $|\lambda_k(\Omega) - \mu|$가 $|\lambda_1(\Omega) - \mu|$보다 크므로, 유한 개의 $k$에서의 최솟값이 전체의 최솟값이다. $\mu$는 고윳값이 아니므로 이 값은 양수이다.

**2.** 그 항목의 (1)의 정규직교인 고유벡터 $(e_k)$를 잡자. $\{e_k\}$는 $\mathbf{L}^2(\Omega)$의 정규직교 기저이다. 조건에 $v = e_k$를 넣으면 $\langle \mathsf{D}e_k, \mathsf{D}u \rangle = \lambda_k(\Omega)\langle e_k, u \rangle$이므로
$$
(\lambda_k(\Omega) - \mu)\langle u, e_k \rangle = \langle f, e_k \rangle
$$
이다. 따라서
$$
\begin{aligned}
\lVert u \rVert^2 &= \sum_{k=1}^{\infty}\langle u, e_k \rangle^2 \\
&\le \frac{1}{\delta^2}\sum_{k=1}^{\infty}\langle f, e_k \rangle^2 = \frac{1}{\delta^2}\lVert f \rVert^2
\end{aligned}
$$
이다. 1의 최솟값이 $k = m$에서 나온다고 하고 $f = e_m$으로 두면 $u = (\lambda_m(\Omega) - \mu)^{-1}e_m$이 조건을 만족하고, $\lVert u \rVert = \frac1\delta = \frac1\delta\lVert f \rVert$이다.

**3.** 그 항목의 (5)의 (iii)에 의해 고윳값을 $\pi^2$으로 나눈 것은 $2, 5, 5, 8$로 시작하고 그다음은 $10$ 이상이다. $6$에 가장 가까운 것은 $5$이므로 $\mu$는 고윳값이 아니고 $\delta = \pi^2$이다. $f$를 $x$에서의 값이 $\sin(\pi x_1)\sin(2\pi x_2)$인 함수가 주는 원소라 하자. $f$는 $5\pi^2$의 고유벡터이므로 $u = (5\pi^2 - 6\pi^2)^{-1}f = -\pi^{-2}f$가 조건을 만족하고 $\lVert u \rVert = \pi^{-2}\lVert f \rVert$이다. 이 해의 부호는 $f$의 부호와 반대이다.
:::

:::exercise[줄의 한 점을 붙들었을 때의 고윳값]
$I = (0, 1)$, $\frac12 \le a < 1$이고 $\Omega = I - \{a\}$라 하자.

1. $\lambda_1(\Omega)$와 $\lambda_2(\Omega)$를 $a$로 나타내어라.
2. 모든 자연수 $k$에서
   $$
   \lambda_k(I) \le \lambda_k(\Omega) \le \lambda_{k+1}(I)
   $$
   임을 보여라.
3. $a = \frac23$일 때 $k = 1, 2, 3$에서 2의 부등식을 수로 확인하고 등호가 성립하는 곳을 찾아라.
:::

:::solution
**1.** $\Omega$는 서로소인 두 구간 $(0, a)$와 $(a, 1)$의 합집합이므로 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (8)과 (5)의 (iii)에 의해 목록은
$$
\frac{\pi^2m^2}{a^2}, \quad \frac{\pi^2m^2}{(1 - a)^2} \quad (m \in \mathbb{N})
$$
을 합쳐 작은 것부터 늘어놓은 것이다. $1 - a \le a$이므로 가장 작은 것은 $\lambda_1(\Omega) = \frac{\pi^2}{a^2}$이고, 그다음은
$$
\lambda_2(\Omega) = \min\Bigl\{\frac{4\pi^2}{a^2},\ \frac{\pi^2}{(1 - a)^2}\Bigr\}
$$
이다. 뒤의 것이 작거나 같은 것은 정확히 $a \le 2(1 - a)$, 곧 $a \le \frac23$일 때이다.

**2.** 왼쪽 부등식은 $\Omega \subseteq I$와 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)이다.

오른쪽 부등식을 보이자. $W = \operatorname{ext}_I(\mathbf{H}^1_0(\Omega))$라 하자. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (4)에 의해, $u \in \mathbf{H}^1(I)$를 주는 연속함수를 $f_u$라 할 때
$$
W = \{u \in \mathbf{H}^1_0(I) : f_u(a) = 0\}
$$
이다. $E$를 $I$의 고유벡터 $e_1, \dots, e_{k+1}$의 생성이라 하자. $E$의 차원은 $k + 1$이고, $W \cap E$는 $E$의 원소 $u$를 실수 $f_u(a)$로 보내는 선형사상의 핵이므로 차원이 $k$ 이상이다. 그 안에서 차원이 $k$인 부분공간 $E'$을 잡자. $v \in E$이면 $v = \sum_{j \le k+1}c_je_j$로 쓸 때
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \sum_{j=1}^{k+1}\lambda_j(I)c_j^2 \\
&\le \lambda_{k+1}(I)\lVert v \rVert^2
\end{aligned}
$$
이다. 영 연장은 $\mathbf{L}^2$의 노름과 약한 도함수의 노름을 지키므로([[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)) $E'$은 $\mathbf{H}^1_0(\Omega)$의 $k$차원 부분공간에서 온 것이고, 그 부분공간의 $0$이 아닌 모든 원소에서도 $\lVert \mathsf{D}v \rVert^2/\lVert v \rVert^2 \le \lambda_{k+1}(I)$이다. 최소최대 원리와 영역의 단조성의 (1)에 의해 $\lambda_k(\Omega) \le \lambda_{k+1}(I)$이다.

**3.** $a = \frac23$이면 목록은 $\frac94\pi^2m^2$과 $9\pi^2m^2$을 합친 것이므로 $\pi^2$으로 나눈 처음 세 값은 $\frac94, 9, 9$이다. $\lambda_k(I)$를 $\pi^2$으로 나눈 것은 $1, 4, 9, 16$이므로 2의 부등식은
$$
\begin{gathered}
1 \le \tfrac94 \le 4, \\
4 \le 9 \le 9, \\
9 \le 9 \le 16
\end{gathered}
$$
이다. 등호는 $k = 2$의 오른쪽과 $k = 3$의 왼쪽에서 성립한다. $I$의 셋째 고유함수 $\sin(3\pi t)$는 $\frac23$에서 이미 $0$이어서 그 점을 붙들어도 그대로 남는다.
:::

:::exercise[유한 계수 작용소로 줄일 수 있는 오차의 한계]
$\Omega$는 공집합이 아닌 유계 열린집합이고 $m$은 자연수이다.

1. $P : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$가 상의 차원이 $m$ 이하인 선형사상이면, $0$이 아닌 $v \in \mathbf{H}^1_0(\Omega)$가 있어
   $$
   \lVert v - Pv \rVert^2 \ge \frac{1}{\lambda_{m+1}(\Omega)}\lVert \mathsf{D}v \rVert^2
   $$
   임을 보여라.
2. 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \lVert v - Pv \rVert^2 \le \frac{1}{\lambda_{m+1}(\Omega)}\lVert \mathsf{D}v \rVert^2
   $$
   인, 상의 차원이 $m$인 유한 계수 작용소 $P$가 있음을 보여라.
3. $\Omega = (0, 1) \times (0, 1)$이고 $P_2$가 [[rellich-theorem|렐리히 정리]]의 (2)의 (ii)에서 $N = 2$일 때의 작용소이면, $\mathbf{H}^1_0(\Omega)$에서 그 항목이 주는 어림의 상수는 상의 차원이 $4$ 이하인 작용소로 얻을 수 있는 가장 좋은 상수의 몇 배인가?
:::

:::solution
$(e_k)$를 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (i)의 고유벡터라 하고 $c_k = \langle v, e_k \rangle$, $\lambda_k = \lambda_k(\Omega)$로 쓴다.

**1.** $E$를 $e_1, \dots, e_{m+1}$의 생성이라 하자. $\dim E = m + 1$이고 $P|_E$의 상의 차원은 $m$ 이하이므로 $Pv = 0$인 $0$이 아닌 $v \in E$가 있다. $E \subseteq \mathbf{H}^1_0(\Omega)$이고
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \sum_{k=1}^{m+1}\lambda_kc_k^2 \\
&\le \lambda_{m+1}\lVert v \rVert^2 \\
&= \lambda_{m+1}\lVert v - Pv \rVert^2
\end{aligned}
$$
이다.

**2.** $Pu = \sum_{k=1}^{m}\langle u, e_k \rangle e_k$로 두면 $P$는 상이 $e_1, \dots, e_m$의 생성인 유계 작용소이다. $v \in \mathbf{H}^1_0(\Omega)$이면 $\{e_k\}$가 $\mathbf{L}^2(\Omega)$의 정규직교 기저이므로
$$
\begin{aligned}
\lVert v - Pv \rVert^2 &= \sum_{k=m+1}^{\infty}c_k^2 \\
&\le \frac{1}{\lambda_{m+1}}\sum_{k=m+1}^{\infty}\lambda_kc_k^2 \\
&\le \frac{1}{\lambda_{m+1}}\lVert \mathsf{D}v \rVert^2
\end{aligned}
$$
이다.

**3.** $n = 2$, $\ell_1 = \ell_2 = 1$, $N = 2$이면 $P_2$의 상의 차원은 $4$ 이하이고 렐리히 정리의 (2)의 (ii)의 상수는 $\frac{1}{4\pi^2}$이다. 1과 2에 의해 상의 차원이 $4$ 이하인 작용소로 얻을 수 있는 가장 좋은 상수는 $\frac{1}{\lambda_5}$이다. 정사각형의 고윳값을 $\pi^2$으로 나눈 목록은 $2, 5, 5, 8, 10$으로 시작하므로 $\lambda_5 = 10\pi^2$이고, 구하는 비는 $\frac{10\pi^2}{4\pi^2} = \frac52$이다. 경계에서 $0$이라는 조건을 쓰지 않은 작용소여서 이만큼 손해를 본다.
:::

:::exercise[정사각형 한가운데의 작은 구멍]
$\Omega = (0, 1) \times (0, 1)$이고 $p = (\frac12, \frac12)$이다. $0 < \varepsilon < \frac{1}{4\pi}$일 때 $G_\varepsilon = \Omega - C(p, \varepsilon)$으로 쓰자.

1. $\int_\Omega U^2 = 1$인 첫째 고유함수 $U$를 적고
   $$
   \begin{aligned}
   &\lambda_1(G_\varepsilon) \\
   &\quad \le 2\pi^2 + \frac{16\pi}{(1 - 4\pi\varepsilon)\ln(1/\varepsilon)}
   \end{aligned}
   $$
   임을 보여라.
2. $\varepsilon = 10^{-4}$일 때 1의 오른쪽에서 $2\pi^2$을 뺀 값을 소수 첫째 자리까지 구하라.
3. 1의 부등식만으로 $\lambda_1(G_\varepsilon) - \lambda_1(\Omega) < 1$임을 알려면 $\varepsilon = 10^{-21}$로 충분한가? $\varepsilon = 10^{-22}$이면 어떤가?
:::

:::solution
**1.** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)에 의해 $\lambda_1(\Omega) = 2\pi^2$이고 고유함수는 $\sin(\pi x_1)\sin(\pi x_2)$의 배수이다. 이 함수의 제곱의 적분은 $\frac14$이므로 $U(x) = 2\sin(\pi x_1)\sin(\pi x_2)$로 잡을 수 있다.

$\varepsilon < \frac{1}{4\pi} < \frac14$이므로 $\sqrt\varepsilon < \frac12$이고 $C(p, \sqrt\varepsilon) \subseteq \Omega$이다. $U$는 $p$에서 가장 큰 값 $2$를 가지므로 [[small-holes-and-the-first-eigenvalue|작은 구멍과 첫째 고윳값]]의 (1)의 $M$은 $2$이다. $\pi\varepsilon M^2 = 4\pi\varepsilon < 1$이므로 그 (1)을 쓸 수 있고, $4\pi M^2 = 16\pi$를 넣으면 구하는 부등식이다.

**2.** $\ln(10^4) = 4\ln10$은 약 $9.2103$이고 $1 - 4\pi \cdot 10^{-4}$은 약 $0.99874$, $16\pi$는 약 $50.265$이다. 그러므로
$$
\frac{50.265}{0.99874 \cdot 9.2103} \approx 5.5
$$
이다. 반지름이 변의 길이의 만분의 일인 구멍에서도 이 부등식은 $2\pi^2 \approx 19.7$의 4분의 1이 넘는 변화를 허락한다.

**3.** $\varepsilon = 10^{-21}$이면 $\ln(1/\varepsilon) = 21\ln10$은 약 $48.35$로 $16\pi$보다 작다. $0 < 1 - 4\pi\varepsilon < 1$이므로 더해지는 항은 $1$보다 크고, 1의 부등식만으로는 알 수 없다. $\varepsilon = 10^{-22}$이면 $\ln(1/\varepsilon) = 22\ln10$은 약 $50.66$이고 $4\pi\varepsilon < 10^{-20}$이므로 더해지는 항은 약 $0.992$로 $1$보다 작다. 따라서 이때는 충분하다.

위의 어림이 로그의 빠르기로만 작아지기 때문에 이렇게 작은 수가 나온다. 이것은 위에서 누르는 부등식에 관한 말이고, $\lambda_1(G_\varepsilon)$의 실제 값이 그만큼 크다는 말은 아니다.
:::

:::exercise[양수인 함수 하나로 아래에서 누르기]
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이다.

1. $w : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $\Omega$에서 $w > 0$이며, 실수 $\mu$가 있어 $\Omega$의 모든 점에서 $-\operatorname{lap}w \ge \mu w$라 하자. $\varphi \in C_c^\infty(\Omega)$에 대하여 $\varphi = w\psi$로 쓰고 $\lambda_1(\Omega) \ge \mu$임을 보여라.
2. $\Omega = \{x \in \mathbb{R}^2 : 1 < \lVert x \rVert < 2\}$이고
   $$
   w(x) = \frac{\sin(\pi(\lVert x \rVert - 1))}{\lVert x \rVert^{1/2}}
   $$
   일 때 $-\operatorname{lap}w$를 구하고
   $$
   \pi^2 - \frac14 \le \lambda_1(\Omega) \le \pi^2 - \frac{1}{16}
   $$
   임을 보여라.
:::

:::solution
**1.** $\varphi \in C_c^\infty(\Omega)$이고 $\psi = \varphi/w$라 하자. $w$가 양수이므로 $\psi$는 두 번 연속미분가능하고 $\varphi$와 같은 콤팩트 집합 밖에서 $0$이다. $\operatorname{grad}\varphi = w\operatorname{grad}\psi + \psi\operatorname{grad}w$이므로
$$
\begin{aligned}
&\lVert \operatorname{grad}\varphi \rVert^2 \\
&\ = w^2\lVert \operatorname{grad}\psi \rVert^2 \\
&\quad + 2w\psi\langle \operatorname{grad}\psi, \operatorname{grad}w \rangle \\
&\quad + \psi^2\lVert \operatorname{grad}w \rVert^2 \\
&\ = w^2\lVert \operatorname{grad}\psi \rVert^2 \\
&\quad + \langle \operatorname{grad}(w\psi^2), \operatorname{grad}w \rangle
\end{aligned}
$$
이다. $w\psi^2 \in C_c^1(\Omega)$이고 $\operatorname{grad}w$는 연속미분가능하므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\begin{aligned}
&\int_\Omega\lVert \operatorname{grad}\varphi \rVert^2 \\
&\ = \int_\Omega w^2\lVert \operatorname{grad}\psi \rVert^2 \\
&\quad + \int_\Omega w\psi^2(-\operatorname{lap}w) \\
&\ \ge \mu\int_\Omega w^2\psi^2 = \mu\int_\Omega\varphi^2
\end{aligned}
$$
이다. 곧 $v = J_\Omega\varphi$일 때 $\lVert \mathsf{D}v \rVert^2 \ge \mu\lVert v \rVert^2$이다. 이런 $v$ 전체는 $\mathbf{H}^1_0(\Omega)$에서 조밀하고 양쪽은 $\mathbf{H}^1$의 노름에 대하여 연속이므로 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 같은 부등식이 성립한다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (ii)에 의해 $\lambda_1(\Omega)$는 $\lVert \mathsf{D}v \rVert^2/\lVert v \rVert^2$의 최솟값이므로 $\mu$ 이상이다.

**2.** $\rho > 0$에서 $s(\rho) = \sin(\pi(\rho - 1))$, $\phi(\rho) = \rho^{-1/2}s(\rho)$로 두자.
$$
\begin{aligned}
\phi' &= \rho^{-1/2}s' - \tfrac12\rho^{-3/2}s, \\
\phi'' &= \rho^{-1/2}s'' - \rho^{-3/2}s' + \tfrac34\rho^{-5/2}s
\end{aligned}
$$
이고 $s'' = -\pi^2s$이므로 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)의 식에 넣으면
$$
\begin{aligned}
-\operatorname{lap}w &= -\phi'' - \rho^{-1}\phi' \\
&= \Bigl(\pi^2 - \frac{1}{4\rho^2}\Bigr)w
\end{aligned}
$$
이다($\rho = \lVert x \rVert$).

$1 < \rho < 2$에서 $0 < \pi(\rho - 1) < \pi$이므로 $w > 0$이고, $\pi^2 - \frac{1}{4\rho^2} > \pi^2 - \frac14$이다. 1을 $\mu = \pi^2 - \frac14$로 쓰면 왼쪽 부등식이 나온다.

$w$는 원점을 뺀 평면에서 매끄럽고 $\rho = 1$과 $\rho = 2$에서 $0$이므로 고전적 해와 약한 해의 (1)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$는 오른쪽이 $J_\Omega(-\operatorname{lap}w)$인 디리클레 문제의 약한 해이다. $J_\Omega w$ 자신으로 시험하면 $\pi^2 - \frac{1}{4\rho^2} < \pi^2 - \frac{1}{16}$이므로
$$
\begin{aligned}
\lVert \mathsf{D}J_\Omega w \rVert^2 &= \int_\Omega w(-\operatorname{lap}w) \\
&\le \Bigl(\pi^2 - \frac{1}{16}\Bigr)\lVert J_\Omega w \rVert^2
\end{aligned}
$$
이다. $J_\Omega w \ne 0$이므로 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에서 오른쪽 부등식이 나온다. 수로는 $\lambda_1(\Omega)$가 $9.61$과 $9.81$ 사이에 있다.
:::
