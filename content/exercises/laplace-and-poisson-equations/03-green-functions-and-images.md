---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[극이 치우친 만큼 기울어지는 유량]
$n \ge 2$, $R > 0$, $0 < t < 1$이고 $B(0, R) \subseteq \mathbb{R}^n$의 점 $x$는 $\lVert x \rVert = tR$를 만족한다. $\lVert y \rVert = R$인 $y$에서 $\mathfrak{G}_{B(0, R)}(x, \cdot)$의 바깥 법선 방향의 미분계수를 $k(y)$로 쓴다.

1. $k$의 최댓값과 최솟값, 그것을 가지는 점을 구하고 두 값의 비를 구하라.
2. $\lambda > 1$이라 하자. 이 비가 $\lambda$가 되는 $t$를 구하라. $n = 3$이고 $\lambda = 27$이면 $t$는 얼마인가?
3. $k$의 구면 위의 평균은 $t$에 따르지 않음을 보여라.
:::

:::solution
**1.** [[green-function-of-a-ball|공의 그린 함수]]의 (3)에 의해
$$
\begin{aligned}
k(y) &= \frac{R^2 - \lVert x \rVert^2}{n\kappa_nR\,\lVert x - y \rVert^n} \\
&= \frac{R(1 - t^2)}{n\kappa_n\lVert x - y \rVert^n}
\end{aligned}
$$
이다. $y$가 구면을 움직일 때 $\lVert x - y \rVert$는 $(1 - t)R$ 이상 $(1 + t)R$ 이하이다. 작은 쪽은 $y = x/t$에서만, 큰 쪽은 $y = -x/t$에서만 나온다. 따라서 최댓값과 최솟값은
$$
\begin{aligned}
k(x/t) &= \frac{1 + t}{n\kappa_nR^{n-1}(1 - t)^{n-1}}, \\
k(-x/t) &= \frac{1 - t}{n\kappa_nR^{n-1}(1 + t)^{n-1}}
\end{aligned}
$$
이고, 비는 $\Bigl(\dfrac{1 + t}{1 - t}\Bigr)^n$이다.

**2.** $\dfrac{1 + t}{1 - t} = \lambda^{1/n}$을 풀면
$$
t = \frac{\lambda^{1/n} - 1}{\lambda^{1/n} + 1}
$$
이다. $n = 3$, $\lambda = 27$이면 $\lambda^{1/3} = 3$이므로 $t = \frac12$이다. 극이 중심과 구면의 한가운데에만 가도 맞은편의 $27$배가 나간다.

**3.** [[representation-by-green-functions|그린 함수로 적은 해]]의 (4)에 의해 $\int_{\partial B(0, R)} k\,d\sigma = 1$이다. 공의 그린 함수의 (1)의 식에서 그 가정, 곧 구면까지 $C^1$이라는 것이 확인된다. 구면의 넓이가 $n\kappa_nR^{n-1}$이므로 평균은 $\dfrac{1}{n\kappa_nR^{n-1}}$이고 $t$에 따르지 않는다. 극이 움직이면 모두 합해 $1$인 유량을 나누는 방법이 달라질 뿐이다.
:::

:::exercise[바닥에서 떠 있는 공의 자료]
$H = \{x \in \mathbb{R}^3 : x_3 > 0\}$이고 $0 < a < h$이다. $f : H \to \mathbb{R}$는 $B(he_3, a)$에서 $1$, 나머지에서 $0$이다.
$$
U(x) = \int_H \mathfrak{G}_H(x, y)f(y)\,dy
$$
로 둔다($x \in \overline{H}$).

1. $x \in \overline{H}$이고 $\lVert x - he_3 \rVert \ge a$일 때와 $\lVert x - he_3 \rVert \le a$일 때의 $U(x)$를 구하라. $U(he_3)$은 얼마인가?
2. 바닥의 점 $(x_1, x_2, 0)$에서 바깥 법선 방향의 미분계수 $-\partial_3U$를 $\rho = \sqrt{x_1^2 + x_2^2}$으로 나타내라.
3. 바닥 전체에서 2의 값을 적분하면 얼마인가? 그 절반이 나가는 원판 $\rho < \rho_0$의 반지름 $\rho_0$을 구하라.
:::

:::solution
$c = he_3$으로 쓰고, $B(c, a)$의 자료 $1$이 만드는 뉴턴 퍼텐셜을 $N$이라 하자. [[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]의 정의에서 $\mathfrak{G}_H(x, y) = \mathfrak{v}(x - y) - \mathfrak{v}(x - y^\vee)$이고 $\lVert x - y^\vee \rVert = \lVert x^\vee - y \rVert$이므로
$$
U(x) = N(x) - N(x^\vee)
$$
이다.

**1.** $Q = \frac{4\pi a^3}{3}$이다. [[radial-poisson-equation|방사형 푸아송 방정식과 뉴턴의 정리]]의 (2)의 (i)을 중심을 옮겨 쓰면 $\lVert x - c \rVert \ge a$에서
$$
N(x) = Q\mathfrak{v}(x - c) = -\frac{a^3}{3\lVert x - c \rVert}
$$
이다. $\lVert x - c \rVert = s < a$이면 (iii)에 의해 반지름 방향의 미분계수가 $\frac{4\pi s^3}{3}\cdot\frac{1}{4\pi s^2} = \frac s3$이고, $s = a$에서 값이 $-\frac{a^2}{3}$이므로
$$
N(x) = \frac{\lVert x - c \rVert^2}{6} - \frac{a^2}{2}
$$
이다. $x \in \overline{H}$이면 $\lVert x^\vee - c \rVert = \lVert x + c \rVert \ge h > a$이므로 $N(x^\vee)$에는 늘 바깥의 식을 쓴다. 따라서 $\lVert x - c \rVert \ge a$이면
$$
U(x) = -\frac{a^3}{3}\Bigl(\frac{1}{\lVert x - c \rVert} - \frac{1}{\lVert x + c \rVert}\Bigr)
$$
이고, $\lVert x - c \rVert \le a$이면
$$
U(x) = \frac{\lVert x - c \rVert^2}{6} - \frac{a^2}{2} + \frac{a^3}{3\lVert x + c \rVert}
$$
이다. 특히 $U(he_3) = -\dfrac{a^2}{2} + \dfrac{a^3}{6h}$이다.

**2.** $a < h$이므로 바닥의 둘레에서는 바깥의 식이 성립한다. $x_3 = 0$에서 $\lVert x - c \rVert = \lVert x + c \rVert = \sqrt{\rho^2 + h^2}$이고
$$
\begin{aligned}
\partial_3\frac{1}{\lVert x - c \rVert} &= \frac{h}{(\rho^2 + h^2)^{3/2}}, \\
\partial_3\frac{1}{\lVert x + c \rVert} &= -\frac{h}{(\rho^2 + h^2)^{3/2}}
\end{aligned}
$$
이므로
$$
-\partial_3U = \frac{2a^3h}{3(\rho^2 + h^2)^{3/2}}
$$
이다.

**3.** [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해 원판 $\rho < \rho_0$에서의 적분은
$$
\begin{aligned}
&2\pi\int_0^{\rho_0}\frac{2a^3h\,\rho}{3(\rho^2 + h^2)^{3/2}}\,d\rho \\
&\quad = \frac{4\pi a^3}{3}\Bigl(1 - \frac{h}{\sqrt{\rho_0^2 + h^2}}\Bigr)
\end{aligned}
$$
이다. $\rho_0 \to \infty$이면 $\frac{4\pi a^3}{3} = \int_H f$이다. 공에서 생긴 것이 모두 바닥으로 나간다. 절반이 되려면 $\sqrt{\rho_0^2 + h^2} = 2h$이므로 $\rho_0 = \sqrt3\,h$이다. $a$에는 따르지 않는다.

$f$는 구면에서 뛰므로 국소적으로 횔더 연속이 아니고, 반공간의 그린 함수와 푸아송 핵의 (5)를 그대로 쓸 수는 없다. 위에서는 뉴턴의 정리로 직접 계산했으므로 그 가정이 필요하지 않았다.
:::

:::exercise[유계인 조화함수의 중심에서의 기울기]
$n \ge 2$, $p \in \mathbb{R}^n$, $R > 0$이고 $u$는 $B(p, R)$ 위의 조화함수로 $|u| \le A$이다.

1. 다음을 보여라.
   $$
   \lVert \operatorname{grad} u(p) \rVert \le \frac{2\kappa_{n-1}}{\kappa_n}\cdot\frac AR
   $$
2. $n = 2$, $n = 3$일 때 이 상수를 구하고, [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (3)에서 나오는 상수 $n$과 견주어라.
3. 1의 상수를 더 작은 수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $\operatorname{grad} u(p) = 0$이면 보일 것이 없다. 아니면 $e = \operatorname{grad} u(p)/\lVert \operatorname{grad} u(p) \rVert$라 하자. $0 < s < R$이면 $u$는 $C(p, s)$에서 연속이고 그 안에서 조화이므로, 공의 푸아송 핵의 (3)을 반지름 $s$로 쓰고 $e$의 좌표를 곱해 더하면
$$
\begin{aligned}
&\lVert \operatorname{grad} u(p) \rVert \\
&\ = \langle \operatorname{grad} u(p), e \rangle \\
&\ = \frac ns\,\mathsf{m}\bigl(u(p + s\omega)\langle \omega, e \rangle\bigr) \\
&\ \le \frac{nA}{s}\,\mathsf{m}\bigl(|\langle \omega, e \rangle|\bigr)
\end{aligned}
$$
이다. 마지막 평균은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (7)에 의해 $e$에 따르지 않고
$$
\begin{aligned}
&2\cdot\frac{(n - 1)\kappa_{n-1}}{n\kappa_n} \\
&\qquad \cdot \int_0^1 \tau(1 - \tau^2)^{(n-3)/2}\,d\tau \\
&\quad = 2\cdot\frac{(n - 1)\kappa_{n-1}}{n\kappa_n}\cdot\frac{1}{n - 1} \\
&\quad = \frac{2\kappa_{n-1}}{n\kappa_n}
\end{aligned}
$$
이다. 이것을 넣고 $s \to R$로 보내면 된다.

**2.** $\kappa_1 = 2$, $\kappa_2 = \pi$, $\kappa_3 = \frac{4\pi}{3}$이다. $n = 2$이면 $\frac{2\cdot 2}{\pi} = \frac4\pi = 1.27\cdots$이고 $n = 3$이면 $2\pi\cdot\frac{3}{4\pi} = \frac32$이다. 공의 푸아송 핵의 (3)에서 바로 나오는 상수는 $2$와 $3$이다. 위의 계산에서 $|\langle \omega, e \rangle| \le 1$만 쓰면 상수 $n$이 나온다. 평균을 정확히 계산했기 때문에 더 작아졌다.

**3.** $p = 0$, $A = 1$인 경우에 보이면 된다. 경계값으로 $\omega_1 > 0$인 반구면에서 $1$, 반대쪽에서 $-1$을 주고 싶지만 연속이 아니므로 어림한다. 자연수 $k$에 대하여 $\theta_k(\tau) = \max(-1, \min(1, k\tau))$라 하고, 경계값이 $g_k(R\omega) = \theta_k(\omega_1)$인 조화함수를 $u_k$라 하자. 최대 원리([[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3))에 의해 $|u_k| \le 1$이다. $\theta_k(\tau)\tau$는 $|\tau| \ge \frac1k$이면 $|\tau|$와 같고, $|\tau| < \frac1k$이면 $0$ 이상이므로 언제나
$$
\theta_k(\tau)\tau \ge |\tau| - \frac1k
$$
이다. 따라서
$$
\begin{aligned}
\partial_1u_k(0) &= \frac nR\,\mathsf{m}\bigl(\theta_k(\omega_1)\omega_1\bigr) \\
&\ge \frac nR\Bigl(\mathsf{m}(|\omega_1|) - \frac1k\Bigr) \\
&= \frac1R\Bigl(\frac{2\kappa_{n-1}}{\kappa_n} - \frac nk\Bigr)
\end{aligned}
$$
이다. $k$를 키우면 오른쪽은 1의 값에 얼마든지 가까워지므로 상수를 줄일 수 없다.
:::

:::exercise[막힌 그릇에는 노이만 그린 함수가 없다]
$n \ge 2$이고 $\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이며 $y \in \Omega$이다.

1. 다음을 모두 만족하는 함수 $w \in C^1(\overline{\Omega})$는 없음을 보여라: $w$는 $\Omega$에서 조화이고, $N(x) = \mathfrak{v}(x - y) + w(x)$로 두면 $\partial\Omega$에서 $\partial_\nu N = 0$이다.
2. $\Omega = B(0, 1)$이고 $y = 0$이라 하자. $N(x) = \mathfrak{v}(x) - \dfrac{\lVert x \rVert^2}{2n\kappa_n}$은 $\partial\Omega$에서 $\partial_\nu N = 0$임을 보이고, $x \ne 0$에서 $\operatorname{lap} N$을 구하라.
3. $u \in C^1(C(0, 1))$이 $B(0, 1)$에서 두 번 연속미분가능하고 $f = \operatorname{lap} u$가 유계이며 경계에서 $\partial_\nu u = 0$이면
   $$
   \begin{aligned}
   u(0) &= \frac{1}{\kappa_n}\int_{B(0, 1)} u \\
   &\quad + \int_{B(0, 1) - \{0\}} Nf
   \end{aligned}
   $$
   임을 보여라.
4. 반공간이나 쐐기에서는 [[method-of-images|영상법]]의 (6)이 노이만 조건을 만족하는 함수를 준다. 1과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 그런 $w$가 있다고 하자. [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)에 의해 $\int_{\partial\Omega}\partial_\nu w\,d\sigma = \int_\Omega\operatorname{lap} w = 0$이다.

한편 $C(y, \varepsilon) \subseteq \Omega$인 $\varepsilon > 0$을 잡으면 $\Omega_\varepsilon = \Omega - C(y, \varepsilon)$의 경계는 매끄럽고([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (ii)), $v(x) = \mathfrak{v}(x - y)$는 그 폐포를 포함하는 열린집합에서 조화이다. 같은 식을 $\Omega_\varepsilon$에서 쓴다. $\partial B(y, \varepsilon)$에서 $\Omega_\varepsilon$의 바깥쪽 법벡터는 $y$를 향하므로
$$
\begin{aligned}
0 &= \int_{\partial\Omega}\partial_\nu v\,d\sigma \\
&\quad - n\kappa_n\varepsilon^{n-1}\,\mathsf{m}\bigl(\langle \operatorname{grad}\mathfrak{v}(\varepsilon\omega), \omega \rangle\bigr) \\
&= \int_{\partial\Omega}\partial_\nu v\,d\sigma - 1
\end{aligned}
$$
이다. 마지막은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (2)이다. 따라서 $\int_{\partial\Omega}\partial_\nu N\,d\sigma = 1 + 0 = 1$이고 $\partial_\nu N = 0$일 수 없다. 극에서 나온 양 $1$이 경계로 나가지 못하면 갈 곳이 없다는 뜻이다.

**2.** $\lVert x \rVert = 1$에서 $\nu = x$이고, 라플라시안의 기본해의 (1)의 (ii)에 의해 $\partial_\nu\mathfrak{v} = \dfrac{1}{n\kappa_n}$이다. 둘째 항의 법선도함수는 $-\dfrac{2}{2n\kappa_n} = -\dfrac{1}{n\kappa_n}$이므로 합은 $0$이다. $\operatorname{lap}\lVert x \rVert^2 = 2n$이므로 $x \ne 0$에서
$$
\operatorname{lap} N = -\frac{1}{\kappa_n}
$$
이다. 극에서 나온 양 $1$을 공 전체에서 고르게 없애도록 고친 것이다. 공의 부피가 $\kappa_n$이라 상수가 이렇게 된다.

**3.** $0 < \varepsilon < 1$이라 하고 $A_\varepsilon = \{\varepsilon < \lVert x \rVert < 1\}$에서 그린의 둘째 항등식을 $u$와 $N$에 쓴다. $\lVert x \rVert = 1$에서는 $\partial_\nu u = \partial_\nu N = 0$이다. $\lVert x \rVert = \varepsilon$에서는 바깥쪽 법벡터가 $-x/\varepsilon$이므로 $\partial_\nu N = -\dfrac{1}{n\kappa_n}\bigl(\varepsilon^{1-n} - \varepsilon\bigr)$이다. 이 구면에서 $N$의 값은 상수이고 그것을 $N_\varepsilon$으로 쓰면
$$
\begin{aligned}
&\int_{A_\varepsilon}\Bigl(Nf + \frac{u}{\kappa_n}\Bigr) \\
&\ = \int_{\partial B(0, \varepsilon)}\bigl(N\,\partial_\nu u - u\,\partial_\nu N\bigr)\,d\sigma \\
&\ = -n\kappa_n\varepsilon^{n-1}N_\varepsilon\,\mathsf{m}\bigl(\langle \operatorname{grad} u(\varepsilon\omega), \omega \rangle\bigr) \\
&\quad + (1 - \varepsilon^n)M_{u,0}(\varepsilon)
\end{aligned}
$$
이다. $\varepsilon \to 0$이면 $\operatorname{grad} u$는 유계이고 $\varepsilon^{n-1}N_\varepsilon \to 0$이므로($n = 2$이면 $\varepsilon\ln\varepsilon \to 0$이다) 첫 항은 $0$으로 가고, 둘째 항은 $u(0)$으로 간다. $\mathfrak{v}$가 $B(0, 1) - \{0\}$에서 절대적분가능하고 $f$와 $u$가 유계이므로 왼쪽은 $B(0, 1) - \{0\}$ 위의 적분으로 간다. 그래서 원하는 식을 얻는다.

노이만 문제의 해는 상수를 더해도 해이므로, $f$만으로 $u(0)$을 정할 수 없다. 식에 $u$의 평균이 남는 것은 그 때문이다.

**4.** 1의 증명은 유계인 $\Omega$에서 발산 정리를 쓴 것이다. 반공간이나 쐐기는 유계가 아니므로, 벽으로 나가지 못한 양 $1$이 먼 곳으로 빠져나갈 수 있다. 예를 들어 반공간에서 $\mathfrak{v}(x - y) + \mathfrak{v}(x - y^\vee)$는 극이 둘인 함수를 반으로 자른 것이라, 큰 반구면을 지나는 양은 모두 $2$인 유량의 절반인 $1$이다.
:::

:::exercise[한쪽 벽은 0 으로, 한쪽 벽은 막은 판]
$n \ge 2$, $L > 0$이고 $S = \{x \in \mathbb{R}^n : 0 < x_1 < L\}$, $y = (y_1, y') \in S$이다. $x_1 = 0$에서 $0$이고 $x_1 = L$에서 $x_1$ 방향의 미분계수가 $0$인 그린 함수를 만들려고 한다. 판 $S' = \{0 < x_1 < 2L\}$의 그린 함수를 $\mathfrak{G}_{S'}$, $x = (x_1, x')$에 대하여 $\tau x = (2L - x_1, x')$로 쓰고
$$
D(x) = \mathfrak{G}_{S'}(x, y) + \mathfrak{G}_{S'}(x, \tau y)
$$
로 둔다.

1. $D$가 $S - \{y\}$에서 조화이고, $\mathfrak{v}(x - y)$와의 차가 $\overline{S}$를 포함하는 열린집합에서 조화이며, 두 벽의 조건을 만족함을 보여라.
2. $n = 2$일 때 $D$를 $\cosh$와 $\cos$으로 나타내라.
3. $n = 2$, $L = 1$, $y = (\frac12, 0)$일 때 막은 벽의 점 $(1, 0)$에서 $D$의 값을 구하라.
:::

:::solution
**1.** $\tau y$의 첫째 좌표는 $2L - y_1$이고 $L < 2L - y_1 < 2L$이므로 $\tau y \in S' - \overline{S}$이다. [[images-in-a-slab|판 사이의 영상]]의 (2)를 $S'$에서 쓰면, $\mathfrak{G}_{S'}(x, y) - \mathfrak{v}(x - y)$는 $\overline{S'}$를 포함하는 열린집합에서 조화이고, $\mathfrak{G}_{S'}(x, \tau y)$는 그 열린집합에서 $\tau y$를 뺀 곳에서 조화이다. $\tau y \notin \overline{S}$이므로 $D - \mathfrak{v}(x - y)$는 $\overline{S}$를 포함하는 열린집합에서 조화이다. 따라서 $D$는 $S - \{y\}$에서 조화이다. $x_1 = 0$은 $S'$의 벽이므로 거기서 $D = 0$이다.

$x_1 = L$에서의 조건은 대칭에서 나온다. $x$의 함수 $\mathfrak{G}_{S'}(\tau x, \tau y)$를 보자. $\tau$는 $S'$를 $S'$로, 벽을 벽으로 옮기고 거리를 보존하므로, 이 함수는 벽에서 $0$이고 $\mathfrak{v}(x - y)$와의 차가 $S'$ 위의 조화함수로 넓혀지며([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)) $y$의 둘레 밖에서 유계이다. 판 사이의 영상의 (5)에 의해
$$
\mathfrak{G}_{S'}(\tau x, \tau y) = \mathfrak{G}_{S'}(x, y)
$$
이다. 유계라는 것은 벽을 따라 멀리서는 판 사이의 영상의 (3)에서, 나머지 콤팩트한 부분에서는 연속에서 나온다. $y$ 대신 $\tau y$를 넣은 등식과 합하면 $D(\tau x) = D(x)$이다. $D$는 $y$와 $\tau y$를 뺀 곳에서 매끄럽고 $x_1 = L$인 점은 그 둘이 아니다. $D(2L - x_1, x') = D(x_1, x')$을 $x_1$로 미분하고 $x_1 = L$을 넣으면 $-\partial_1D = \partial_1D$이므로 $\partial_1D = 0$이다.

**2.** $v = x_2 - y_2$라 하고
$$
\begin{gathered}
E = \cosh\frac{\pi v}{2L}, \\
b = \cos\frac{\pi(x_1 - y_1)}{2L}, \\
c = \cos\frac{\pi(x_1 + y_1)}{2L}
\end{gathered}
$$
로 쓴다. 판 사이의 영상의 (4)에서 $L$을 $2L$로 바꾸면 $\mathfrak{G}_{S'}(x, y) = \frac{1}{4\pi}\ln\frac{E - b}{E - c}$이다. $\tau y$에서는 $y_1$을 $2L - y_1$로 바꾼다. 그러면
$$
\begin{aligned}
\cos\frac{\pi(x_1 - 2L + y_1)}{2L} &= -c, \\
\cos\frac{\pi(x_1 + 2L - y_1)}{2L} &= -b
\end{aligned}
$$
이므로 $\mathfrak{G}_{S'}(x, \tau y) = \frac{1}{4\pi}\ln\frac{E + c}{E + b}$이고
$$
D(x) = \frac{1}{4\pi}\ln\frac{(E - b)(E + c)}{(E - c)(E + b)}
$$
이다. $x_1 = 0$이면 $b = c$라 $0$이 된다.

**3.** $E = 1$, $b = \cos\frac\pi4 = \frac{\sqrt2}{2}$, $c = \cos\frac{3\pi}{4} = -\frac{\sqrt2}{2}$이다. 따라서
$$
\begin{aligned}
D(1, 0) &= \frac{1}{4\pi}\ln\Bigl(\frac{1 - \sqrt2/2}{1 + \sqrt2/2}\Bigr)^2 \\
&= \frac{1}{2\pi}\ln\frac{2 - \sqrt2}{2 + \sqrt2} \\
&= \frac1\pi\ln(\sqrt2 - 1)
\end{aligned}
$$
이고 그 값은 약 $-0.281$이다. 마지막 등식은 $\frac{2 - \sqrt2}{2 + \sqrt2} = \frac{\sqrt2 - 1}{\sqrt2 + 1} = (\sqrt2 - 1)^2$에서 나온다.

막은 벽은 거울과 같다. 벽 너머에 같은 부호의 극을 놓고 두 배로 넓은 판의 디리클레 문제로 바꾼 것이다.
:::

:::exercise[반원을 도려낸 상반평면의 그린 함수]
$$
U = \{x \in \mathbb{R}^2 : x_2 > 0,\ \lVert x \rVert > 1\}
$$
이고 $y \in U$이다. 다음을 모두 만족하는 $G : U - \{y\} \to \mathbb{R}$를 구하라.

- $G$와 $x$의 함수 $\mathfrak{v}(x - y)$의 차는 $U$ 위의 조화함수로 넓혀진다.
- 모든 $\varepsilon > 0$에 대하여 $U$의 콤팩트 부분집합 $K$가 있어 $U - K$에서 $|G| < \varepsilon$이다.

어떤 방법으로 구할지 까닭과 함께 정하고, 다른 방법이 왜 막히거나 품이 더 드는지도 적어라. 그런 $G$는 하나뿐인가? $y = (0, 2)$, $x = (0, 3)$일 때의 값도 구하라.
:::

:::solution
**방법 고르기.** $U$는 평면의 영역이고 구멍이 없으며, 아는 함수 $z + 1/z$이 이것을 상반평면으로 옮긴다. 그리고 두 조건은 [[conformal-mapping-method|등각사상으로 푸는 방법]]의 (3)의 (ii)에 나온 것과 같다. 그래서 등각사상을 쓴다. 유일성도 그 정리가 준다.

- 공의 그린 함수나 반공간의 그린 함수 하나만으로는 경계의 한 조각만 $0$이 된다.
- 유계 열린집합의 그린 함수와 그 유일성은 $U$가 유계가 아니라서 그대로 쓸 수 없다.
- 영상법으로도 답의 꼴은 얻는다. 아래에서 견준다.

**풀이.** 평면의 점 $(x_1, x_2)$를 복소수 $x_1 + x_2i$로 쓰고, $x$, $y$의 자리에 $z$, $w$를 쓴다. $q(z) = z + 1/z$는 $U$에서 상반평면 $\mathfrak{H}$로의 쌍정칙 함수를 준다([[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (4)의 (iii)). $\mathfrak{H}$는 별 모양이므로 단일연결이고, [[biholomorphic-function|쌍정칙 함수]]의 (3)에 의해 $U$도 단일연결이다. $a = q(w) \in \mathfrak{H}$로 두면 [[cayley-transform|케일리 변환]]의 (1)에 의해
$$
\varphi(z) = \frac{q(z) - a}{q(z) - \overline{a}}
$$
는 $U$에서 단위원판으로의 쌍정칙 함수이고 $\varphi(w) = 0$이다. 등각사상으로 푸는 방법의 (3)에 의해 두 조건을 만족하는 함수는
$$
G(z) = \frac{1}{2\pi}\ln|\varphi(z)|
$$
하나뿐이다. 이제 식을 푼다.
$$
\begin{aligned}
q(z) - q(w) &= (z - w)\Bigl(1 - \frac{1}{zw}\Bigr) \\
&= \frac{(z - w)(z - 1/w)}{z}
\end{aligned}
$$
이고 $\overline{a} = q(\overline{w})$이므로 분모는 $w$ 대신 $\overline{w}$를 넣은 것이다. 따라서
$$
G(z) = \frac{1}{2\pi}\ln\left|\frac{(z - w)(z - 1/w)}{(z - \overline{w})(z - 1/\overline{w})}\right|
$$
이다.

**값.** $w = 2i$, $z = 3i$이면 $1/w = -\frac i2$, $\overline{w} = -2i$, $1/\overline{w} = \frac i2$이므로
$$
\begin{aligned}
G(3i) &= \frac{1}{2\pi}\ln\frac{1\cdot\frac72}{5\cdot\frac52} \\
&= \frac{1}{2\pi}\ln\frac{7}{25} = -0.202\cdots
\end{aligned}
$$
이다.

**영상법과 견주기.** 답은 네 점의 기본해를 더한 것이다. 극 $w$를 실수축에 대해 반사한 $\overline{w}$, 원에 대해 반사한 $1/\overline{w}$, 둘 다 반사한 $1/w$이 나오고 부호는 차례로 $-1$, $-1$, $1$이다. $w$ 말고는 모두 $U$ 밖에 있다. 그러므로 벽마다 짝지어 지워지는 것을 확인하면 영상법으로도 같은 식을 얻는다. 다만 영상법의 (3)은 방을 공의 안쪽으로 자른 것에 대한 진술이고 $U$는 공의 바깥쪽이라 그대로 인용할 수 없다. 원 위에서 $0$이 되는지와 무한대에서 $0$으로 가는지를 손으로 확인하고, 유계가 아닌 영역에서의 유일성도 따로 보여야 한다. 등각사상에서는 이것들이 정리 하나에서 나온다.

$n = 3$에서 $\{x_3 > 0,\ \lVert x \rVert > 1\}$을 생각하면 사정이 뒤바뀐다. 등각사상으로 푸는 방법은 $n \ge 3$에서 쓸 수 없고, 영상법은 구면에 대한 반사에 무게 $1/\lVert y \rVert$을 붙이면 여전히 쓸 수 있다.
:::
