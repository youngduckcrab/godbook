---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[두 계단으로 된 함수]
$0 \le t < 1$이면 $f(t) = 1$, $1 \le t < 2$이면 $f(t) = -1$, $2 \le t$이면 $f(t) = 0$으로 실함수 $f : [0, \infty) \to \mathbb{R}$를 정하고, $g_T$를 $f$의 [[truncated-laplace-transform|잘린 라플라스 변환]]이라 하자.

1. $f$가 $[0, \infty)$에서 국소 적분가능함을 보이고, $T \ge 2$이면 모든 복소수 $z$에서 $g_T(z) = g_2(z)$임을 보여라.
2. $g_2(0) = 0$이고, $z \ne 0$이면
   $$
   g_2(z) = \frac{\bigl(1 - \exp(-z)\bigr)^2}{z}
   $$
   임을 보여라.
3. $f$에 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]를 쓸 수 있게 하는 $B$, $U$, $G$를 하나 들고, 정리가 주는 $\int_0^\infty f$의 값을 $\int_0^T f$를 직접 계산한 것과 비교하여라.
:::

:::solution
**1.** 모든 $t$에서 $|f(t)| \le 1$이다. $0 < c$이면 $f$는 $[0, c]$에서 $1$과 $2$가 아닌 모든 점에서 연속이므로 [[finitely-many-discontinuities|불연속점이 유한 개인 함수의 적분가능성]]의 (4)에 의해 $[0, c]$에서 적분가능하다. $0$은 $[0, \infty)$의 최솟값이므로 [[improper-integral|이상적분]]의 (1)의 (iv)에 의해 $f$는 국소 적분가능하다.

$T \ge 2$이고 $z$가 복소수라 하자. $h(t) = f(t)\exp(-zt)$로 두면 $2 \le t$에서 $h(t) = 0$이므로, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (4)의 (iii)과 (5), (6)에 의해
$$
\begin{aligned}
g_T(z) &= \int_0^2 h + \int_2^T h \\
&= g_2(z) + 0
\end{aligned}
$$
이다($T = 2$이면 둘째 적분은 $0$이다).

**2.** 1에서처럼 복소수값 함수의 적분의 (4)의 (iii)을 쓰면 $g_2(z) = \int_0^1 h + \int_1^2 h$이다. $h(t)$는 $[0, 1]$에서 $t = 1$ 한 점을 빼고 $\exp(-zt)$와 같고, $[1, 2]$에서 $t = 2$ 한 점을 빼고 $-\exp(-zt)$와 같다. 실수부와 허수부에 [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)를 쓰면
$$
\begin{aligned}
g_2(z) &= \int_0^1 \exp(-zt)\,dt \\
&\quad - \int_1^2 \exp(-zt)\,dt
\end{aligned}
$$
이다. $z = 0$이면 두 적분이 모두 $1$이므로 $g_2(0) = 0$이다. $z \ne 0$이면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)($c_0 = -z$)에 의해
$$
\begin{aligned}
g_2(z) &= \frac{1 - \exp(-z)}{z} \\
&\quad - \frac{\exp(-z) - \exp(-2z)}{z} \\
&= \frac{1 - 2\exp(-z) + \exp(-2z)}{z}
\end{aligned}
$$
이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\exp(-2z) = \exp(-z)^2$이므로 분자는 $\bigl(1 - \exp(-z)\bigr)^2$이다.

**3.** $B = 1$, $U = \mathbb{C}$, $G = g_2$로 둔다. 잘린 라플라스 변환의 (2)에 의해 $g_2$는 정함수이므로 $G$는 열린집합 $\mathbb{C}$ 위의 정칙함수이다. 1에 의해 $T > 2$이면 $|g_T(z) - G(z)| = 0$이므로, 어떤 $z$와 $\varepsilon$에서도 $K = 2$로 두면 정리의 가정 (가)가 성립한다. 따라서 정리의 (2)에 의해 $\int_0^\infty f$는 수렴하고 $\iota\bigl(\int_0^\infty f\bigr) = G(0) = 0$, 곧 $\int_0^\infty f = 0$이다.

직접 계산하면 잘린 라플라스 변환의 (6)과 1, 2에 의해 $T \ge 2$에서 $\iota\bigl(\int_0^T f\bigr) = g_T(0) = g_2(0) = 0$이다. $T \ge 2$에서 늘 $0$이므로 극한도 $0$이고, 정리가 준 값과 같다.
:::

:::exercise[뉴먼의 핵을 따라 적분하기]
$R$과 $\delta$를 양의 실수라 하고, $k_R$을 [[newman-kernel|뉴먼의 핵]], $\mathcal{C}_R^{+}$, $\mathcal{S}_{R,\delta}$, $\mathcal{N}_{R,\delta}$를 [[newman-contour|뉴먼의 경로]]의 것이라 하자.

1. $\Gamma$가 상이 $\mathbb{C} - \{0\}$의 부분집합인 닫힌 경로열이면
   $$
   \int_\Gamma k_R(z)\,dz = \int_\Gamma \frac{1}{z}\,dz
   $$
   임을 보이고, $\int_{\mathcal{N}_{R,\delta}} k_R(z)\,dz$를 구하여라.
2. $\mathcal{C}_R^{+}$와 $\mathcal{S}_{R,\delta}$는 닫혀 있지 않다. 이 두 경로열을 따른 $k_R$의 적분을 각각 구하여라.
3. $\mathcal{C}_R^{+}$의 위쪽 절반인 [[circular-arc-path|원호 경로]] $\gamma_{0,R}^{[0,\,\pi/2]}$를 따른 $k_R$의 적분을 구하여라. 이 값은 $\int_{\mathcal{C}_R^{+}} k_R(z)\,dz$의 절반인가?
:::

:::solution
**1.** $F(z) = 1 + z^2/R^2$으로 정한 $F : \mathbb{C} \to \mathbb{C}$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 정칙함수이고, 뉴먼의 핵의 (1)에 의해 $z \ne 0$에서 $k_R(z) = F(z)/z$이다. [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해 $\mathbb{C}$는 별 모양 열린집합이고 $0 \in \mathbb{C}$이므로 [[weighted-cauchy-formula|별 모양 열린집합에서 F(z)/z 의 적분]]에 의해
$$
\begin{aligned}
\int_\Gamma k_R(z)\,dz &= F(0) \int_\Gamma \frac{1}{z}\,dz \\
&= \int_\Gamma \frac{1}{z}\,dz
\end{aligned}
$$
이다. 뉴먼의 경로의 (1)에 의해 $\mathcal{N}_{R,\delta}$는 닫힌 경로열이고, 상의 점은 $|z| = R$이거나 $\mathcal{S}_{R,\delta}$의 상에 있어 $0$이 아니다. 그 항목의 (4)에 의해 $\int_{\mathcal{N}_{R,\delta}} k_R(z)\,dz = 2\pi i$이다.

**2.** $z$에서의 값이 $z$인 함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (4)의 (ii)($a = 0$, $k = 1$)에 의해 $\mathbb{C}$ 위에서 복소 원시함수 $z^2/2$을 갖는다. 그러므로 $u$에서 $v$로 가는 경로열 $\Gamma$에서 그 항목의 (2)의 (ii)와 [[path-integral|경로 적분]]의 (1)에 의해
$$
\int_\Gamma \frac{z}{R^2}\,dz = \frac{v^2 - u^2}{2R^2} \qquad (\ast)
$$
이다. $\mathcal{C}_R^{+}$는 $-iR$에서 $iR$로, $\mathcal{S}_{R,\delta}$는 $iR$에서 $-iR$로 가고 $(iR)^2 = (-iR)^2 = -R^2$이므로 두 경우 모두 $(\ast)$의 값은 $0$이다. 따라서 $k_R$의 적분은 $1/z$의 적분과 같고, 뉴먼의 경로의 (4)에 의해
$$
\begin{gathered}
\int_{\mathcal{C}_R^{+}} k_R(z)\,dz = \pi i, \\
\int_{\mathcal{S}_{R,\delta}} k_R(z)\,dz = \pi i
\end{gathered}
$$
이다. 두 값의 합은 1의 $2\pi i$와 맞는다.

**3.** $\gamma = \gamma_{0,R}^{[0,\,\pi/2]}$로 쓰자. 원호 경로의 (1)에 의해 $\gamma'(t) = iR\exp(it)$이고 $\gamma(t) = R\exp(it)$이므로 $\gamma'(t)/\gamma(t) = i$이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (5)에 의해
$$
\int_\gamma \frac{1}{z}\,dz = \int_0^{\pi/2} i\,dt = \frac{\pi i}{2}
$$
이다. $\gamma$는 $R$에서 $iR$로 가므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에서 $\exp(i\pi/2) = i$) $(\ast)$의 값은 $(-R^2 - R^2)/(2R^2) = -1$이다. 따라서
$$
\int_\gamma k_R(z)\,dz = -1 + \frac{\pi i}{2}
$$
이다. 이것은 $\pi i$의 절반이 아니다. 아래쪽 절반 $\gamma_{0,R}^{[-\pi/2,\,0]}$의 적분은 원호 경로의 (4)에 의해 $\pi i - \bigl(-1 + \tfrac{\pi i}{2}\bigr) = 1 + \tfrac{\pi i}{2}$이고, 두 절반의 $-1$과 $1$이 합에서 지워진다. 2에서 $z/R^2$이 아무것도 보태지 않은 것은 두 끝점 $iR$과 $-iR$의 제곱이 같기 때문이다.
:::

:::exercise[t exp(−t) 의 잘린 라플라스 변환]
$f(t) = t\exp(-t)$로 $f : [0, \infty) \to \mathbb{R}$를 정하고 $g_T$를 $f$의 [[truncated-laplace-transform|잘린 라플라스 변환]]이라 하자.

1. $[0, \infty)$의 모든 $t$에서 $|f(t)| \le 1$임을 보여라.
2. $z \ne -1$인 복소수 $z$와 양의 실수 $T$에서, $w = z + 1$로 두면
   $$
   \begin{aligned}
   g_T(z) &= \frac{1}{w^2} \\
   &\quad - \Bigl(\frac{T}{w} + \frac{1}{w^2}\Bigr) \\
   &\qquad \cdot \exp(-wT)
   \end{aligned}
   $$
   임을 보여라.
3. [[newman-tauberian-theorem|뉴먼의 타우버 정리]]로 $\int_0^\infty t\exp(-t)\,dt = 1$임을 보여라.
4. $z = -2$에서 $|g_T(-2) - G(-2)|$는 $T$를 키울 때 어떻게 되는가? ($G$는 3에서 쓴 함수이다.) 이것은 정리의 가정에 어긋나는가?
:::

:::solution
**1.** [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le t < 1 + t \le \exp(t)$이다. 양수 $\exp(-t)$를 곱하면 그 (1)에 의해 $0 \le t\exp(-t) \le \exp(0) = 1$이다.

**2.** $f$는 연속이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능하고 $g_T$가 정해진다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $f(t)\exp(-zt) = t\exp(-wt)$이고 $w \ne 0$이다. $[0, T]$ 위에서
$$
H(t) = -\Bigl(\frac{t}{w} + \frac{1}{w^2}\Bigr)\exp(-wt)
$$
로 두면 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5), (8), (9)에 의해 $H$는 연속미분가능하고
$$
\begin{aligned}
H'(t) &= -\frac{1}{w}\exp(-wt) \\
&\quad + \Bigl(t + \frac{1}{w}\Bigr)\exp(-wt) \\
&= t\exp(-wt)
\end{aligned}
$$
이다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해 $g_T(z) = H(T) - H(0)$이고 $H(0) = -1/w^2$이므로 구하는 식이다.

**3.** $B = 1$, $U = \mathbb{C} - \{-1\}$, $G(z) = 1/(z + 1)^2$으로 둔다. $U$는 열린집합이고 $\operatorname{Re} z \ge 0$인 모든 $z$를 원소로 가지며, [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $G$는 정칙함수이다.

가정 (가)를 확인하자. $\operatorname{Re} z = x > 0$이고 $w = z + 1$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $|w| \ge \operatorname{Re} w = 1 + x > 1$이고, 복소 지수함수의 덧셈 법칙의 (6)에 의해 $|\exp(-wT)| = \exp(-(1 + x)T) \le \exp(-T)$이다. 2에 의해
$$
\begin{aligned}
&|g_T(z) - G(z)| \\
&\quad \le \Bigl(\frac{T}{|w|} + \frac{1}{|w|^2}\Bigr)\exp(-T) \\
&\quad \le T\exp(-T) + \exp(-T)
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $T$가 $\infty$로 갈 때 $0$으로 수렴하므로, 양의 실수 $\varepsilon$마다 실수 $K$가 있어 $0 < T$, $K < T$이면 왼쪽이 $\varepsilon$보다 작다. 따라서 정리의 (2)에 의해 $\int_0^\infty f$는 수렴하고 그 값은 $G(0) = 1$이다.

**4.** $z = -2$이면 $w = -1$이므로 2에 의해 $g_T(-2) = 1 - (-T + 1)\exp(T) = 1 + (T - 1)\exp(T)$이고 $G(-2) = 1$이다. $T \ge 2$이면 $|g_T(-2) - G(-2)| = (T - 1)\exp(T) \ge \exp(T)$이므로 이 차는 $T$를 키우면 어떤 실수보다도 커진다. 정리의 가정에 어긋나지 않는다. (가)는 $\operatorname{Re} z > 0$인 $z$에 대한 것뿐이고, $\operatorname{Re} z \le 0$인 $U$의 점에서는 $g_T(z)$가 $G(z)$로 다가가야 한다는 가정이 없다.
:::

:::exercise[0 이상인 함수에서는 경로 적분이 없어도 된다]
$f : [0, \infty) \to \mathbb{R}$가 국소 적분가능하고 모든 $t$에서 $0 \le f(t)$라 하자. $0 < x$, $0 < T$인 실수 $x$, $T$에서 $a_T(x) = \int_0^T f(t)\exp(-xt)\,dt$(실함수의 적분)로 둔다.

1. 실수 $M$과 양의 실수 $r$가 있어 $0 < x < r$인 모든 $x$와 모든 $T > 0$에서 $a_T(x) \le M$이면, $\int_0^\infty f$가 수렴하고 $\int_0^\infty f \le M$임을 보여라.
2. 이 $f$가 유계이고 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 가정을 만족하는 $U$와 $G$가 있다고 하자. 정리를 쓰지 않고, $G$가 $0$에서 연속이라는 것만 써서 $\int_0^\infty f$가 수렴함을 보여라.
3. $f = \cos$으로 바꾸면 $0 < x < 1$인 모든 $x$와 모든 $T > 0$에서 $|a_T(x)| \le 3$이지만 $\int_0^\infty f$는 수렴하지 않음을 보여라. 1의 풀이의 어느 단계가 깨지는가?
:::

:::solution
**1.** $0 < x < r$이고 $0 \le t \le T$이면 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(-xT) \le \exp(-xt)$이고, $0 \le f(t)$를 곱하면 $\exp(-xT)f(t) \le f(t)\exp(-xt)$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해
$$
\exp(-xT)\int_0^T f \le a_T(x) \le M
$$
이고, $\exp(xT)$를 곱하면 $\int_0^T f \le M\exp(xT)$이다. 자연수 $n$마다 $x_n = r/(n + 1)$로 두면 $0 < x_n < r$이고 $(x_n)$은 $0$으로 수렴한다. $\exp$는 연속이고 $\exp(0) = 1$이므로 [[sequences-and-continuity|수열로 본 극한과 연속]]의 (2)에 의해 $M\exp(x_nT)$는 $M$으로 수렴하고, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해
$$
\int_0^T f \le M \qquad (T > 0)
$$
이다. 적분의 단조성의 (4)에 의해 $0 \le \int_0^T f \le M$이므로 $T = 0$일 때의 값 $0$도 $M$ 이하이다. 따라서 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\int_0^\infty f$는 수렴하고, 상계 $M$ 이하인 상한 $\sup\{\int_0^T f : 0 \le T\}$와 같다.

**2.** $0 < x$이면 [[complex-exponential-function|복소 지수함수]]의 (2)와 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해 $g_T(\iota(x)) = \iota(a_T(x))$이다. 먼저 모든 $x > 0$, $T > 0$에서
$$
a_T(x) \le |G(\iota(x))| \qquad (\ast)
$$
임을 보이자. $\varepsilon$을 양의 실수라 하고, 가정 (가)를 $z = \iota(x)$에 써서 $K$를 얻는다. $T' > \max\{K, T\}$인 실수 $T'$을 잡으면, $f(t)\exp(-xt) \ge 0$이므로
$$
\begin{aligned}
0 \le a_T(x) &\le a_{T'}(x) = |g_{T'}(\iota(x))| \\
&< |G(\iota(x))| + \varepsilon
\end{aligned}
$$
이다([[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)). $\varepsilon$은 아무 양수여도 되므로 $(\ast)$이다.

$0 \in U$이고 $U$는 열린집합이며 [[complex-derivative|복소 미분]]의 (3)에 의해 $G$는 $0$에서 연속이므로, 양의 실수 $r$가 있어 $|z| < r$이면 $z \in U$이고 $|G(z)| < |G(0)| + 1$이다. $0 < x < r$이면 $(\ast)$에 의해 모든 $T > 0$에서 $a_T(x) \le |G(0)| + 1$이므로, $M = |G(0)| + 1$로 1을 쓰면 $\int_0^\infty f$가 수렴한다.

**3.** $0 < x < 1$이고 $0 < T$라 하자. [[newman-theorem-examples|뉴먼 정리의 예]]의 (2)의 (i)에서 $z = \iota(x)$로 두면
$$
\begin{aligned}
a_T(x) &= \frac{x}{x^2 + 1} \\
&\quad + \frac{\exp(-Tx)}{x^2 + 1} \\
&\qquad \cdot (\sin T - x\cos T)
\end{aligned}
$$
이다. $x^2 + 1 \ge 1$, $\exp(-Tx) \le 1$, $|\sin T| \le 1$, $|\cos T| \le 1$이므로 $|a_T(x)| \le x + (1 + x) < 3$이다. 그러나 같은 항목의 (2)의 (iii)에 의해 $\int_0^\infty \cos t\,dt$는 수렴하지 않는다.

깨지는 것은 $\exp(-xT)f(t) \le f(t)\exp(-xt)$이다. $f(t) < 0$이고 $t < T$이면 부등호의 방향이 바뀐다. 마지막 단계의 "상계가 있으면 수렴한다"도 $\int_0^T f$가 $T$에 대해 단조증가일 때의 것이고, $\int_0^T \cos t\,dt = \sin T$는 그렇지 않다.
:::

:::exercise[잘린 라플라스 변환의 극한은 정칙이다]
$f : [0, \infty) \to \mathbb{R}$가 국소 적분가능하고 $B$가 모든 $t$에서 $|f(t)| \le B$인 실수라 하자. [[truncated-laplace-transform|잘린 라플라스 변환]]의 (5)의 (i)에 의해 $\operatorname{Re} z > 0$인 $z$마다 그 항목의 (가)를 만족하는 복소수가 정확히 하나 있다. 이것을 $L(z)$로 써서 함수 $L : \mathbb{H}_0 \to \mathbb{C}$를 정한다($\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]]).

1. 자연수 $n$마다 $g_n$을 $n$에서 잘린 변환이라 하자. 양의 실수 $r$와 $\operatorname{Re} z > r$인 $z$에서
   $$
   |L(z) - g_n(z)| \le \frac{B}{n r^2}
   $$
   임을 보여라.
2. $L$이 정칙함수임을 보여라.
3. $U$가 $\operatorname{Re} z \ge 0$인 모든 $z$를 원소로 갖는 열린집합이고 $G : U \to \mathbb{C}$가 정칙함수라 하자. $G$가 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 가정 (가)를 만족하는 것은 정확히 모든 $z \in \mathbb{H}_0$에서 $G(z) = L(z)$일 때임을 보여라.
:::

:::solution
**1.** $x = \operatorname{Re} z > r$로 두자. 잘린 라플라스 변환의 (5)의 (ii)를 $T = n$으로 쓰면
$$
\begin{aligned}
|L(z) - g_n(z)| &\le \frac{B\exp(-nx)}{x} \\
&\le \frac{B\exp(-nr)}{r}
\end{aligned}
$$
이다($0 \le |f(0)| \le B$이다). [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (2)에 의해 $nr < 1 + nr \le \exp(nr)$이므로 $\exp(-nr) < 1/(nr)$이고, 구하는 부등식이 나온다.

**2.** 잘린 라플라스 변환의 (2)에 의해 $g_n$은 정함수이므로 $\mathbb{H}_0$으로 제한한 것도 정칙함수이다([[complex-derivative|복소 미분]]의 (4)의 (i)). $a \in \mathbb{H}_0$이라 하고 $r = (\operatorname{Re} a)/2$로 두면 오른쪽 반평면의 (3)에 의해 $B(a, r) \subseteq \mathbb{H}_r \subseteq \mathbb{H}_0$이다. 1의 오른쪽 $B/(nr^2)$은 $z$와 상관없고 $n$이 커질 때 $0$으로 수렴하므로, [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(g_n)$은 $B(a, r)$ 위에서 $L$로 고르게 수렴한다. 따라서 $(g_n|_{\mathbb{H}_0})$은 $L$로 국소적으로 고르게 수렴하고([[locally-uniform-convergence|국소적으로 고른 수렴]]), [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]의 (1)에 의해 $L$은 정칙함수이다.

**3.** 뉴먼의 타우버 정리의 (가)는 $\operatorname{Re} z > 0$인 각 $z$에서 복소수 $G(z)$가 잘린 라플라스 변환의 (5)의 (가)를 만족한다는 말이다. 그런 복소수는 $L(z)$ 하나뿐이므로 이것은 정확히 $\mathbb{H}_0$의 모든 $z$에서 $G(z) = L(z)$일 때이다.

그러므로 유계이고 국소 적분가능한 $f$에 대하여 정리의 가정은 "$\mathbb{H}_0$ 위의 정칙함수 $L$이 $\operatorname{Re} z \ge 0$인 점을 모두 품는 열린집합 위의 정칙함수로 넓혀진다"는 것과 같은 말이다.
:::

:::exercise[f 가 유계라는 가정을 빼면]
$f(t) = \exp(t)\cos(\exp(t))$로 $f : [0, \infty) \to \mathbb{R}$를 정하자. $g_T$를 $f$의 잘린 라플라스 변환이라 하고, $q_T$를 $t$에서의 값이 $\cos(\exp(t))$인 함수의 잘린 라플라스 변환이라 하자.

1. 모든 복소수 $z$와 양의 실수 $T$에서
   $$
   \begin{aligned}
   &g_T(z) \\
   &\quad = \sin(\exp(T))\exp(-zT) \\
   &\qquad - z\cos(\exp(T)) \\
   &\qquad\quad \cdot \exp(-(z + 1)T) \\
   &\qquad - \sin 1 + z\cos 1 \\
   &\qquad - z(z + 1)\,q_T(z + 1)
   \end{aligned}
   $$
   임을 보여라.
2. $\mathbb{H}_{-1} = \{z \in \mathbb{C} : -1 < \operatorname{Re} z\}$ 위의 정칙함수 $G$로서, $\operatorname{Re} z > 0$인 모든 $z$에서 [[newman-tauberian-theorem|뉴먼의 타우버 정리]]의 가정 (가)를 만족하는 것이 있음을 보여라.
3. $\int_0^\infty f$가 수렴하지 않음을 보여라. 이 $f$는 정리의 가정 가운데 무엇을 만족하지 않는가?
:::

:::solution
**1.** $f$와 $\cos(\exp(t))$는 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능하고 두 변환이 정해진다. $z$를 복소수라 하고 $[0, T]$에서
$$
\begin{aligned}
H(t) &= \sin(\exp(t))\exp(-zt) \\
&\quad - z\cos(\exp(t)) \\
&\qquad \cdot \exp(-(z + 1)t)
\end{aligned}
$$
로 두자. [[chain-rule|연쇄 법칙]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\sin(\exp(t))$의 도함수는 $\exp(t)\cos(\exp(t)) = f(t)$이고 $\cos(\exp(t))$의 도함수는 $-\exp(t)\sin(\exp(t))$이다. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3), (5), (8)과 $\exp(t)\exp(-(z + 1)t) = \exp(-zt)$에 의해
$$
\begin{aligned}
H'(t) &= f(t)\exp(-zt) \\
&\quad - z\sin(\exp(t))\exp(-zt) \\
&\quad + z\sin(\exp(t))\exp(-zt) \\
&\quad + z(z + 1)\cos(\exp(t)) \\
&\qquad \cdot \exp(-(z + 1)t)
\end{aligned}
$$
이고, 둘째 항과 셋째 항은 지워진다. $H'$은 연속이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해
$$
\begin{aligned}
&H(T) - H(0) \\
&\quad = g_T(z) + z(z + 1)\,q_T(z + 1)
\end{aligned}
$$
이다. $H(0) = \sin 1 - z\cos 1$이므로 구하는 식이다.

**2.** 모든 $t$에서 $|\cos(\exp(t))| \le 1$이다. 앞 문제 '잘린 라플라스 변환의 극한은 정칙이다'의 2를 이 유계인 함수에 쓰면, $\operatorname{Re} s > 0$인 $s$마다 $q_T(s)$의 극한을 값으로 갖는 정칙함수 $Q : \mathbb{H}_0 \to \mathbb{C}$가 있다. $z \in \mathbb{H}_{-1}$이면 $z + 1 \in \mathbb{H}_0$이므로
$$
\begin{aligned}
G(z) &= -\sin 1 + z\cos 1 \\
&\quad - z(z + 1)\,Q(z + 1)
\end{aligned}
$$
로 $G : \mathbb{H}_{-1} \to \mathbb{C}$를 정한다. [[right-half-plane|오른쪽 반평면]]의 (1)에 의해 $\mathbb{H}_{-1}$은 열린집합이고, [[complex-derivative-rules|복소 미분의 법칙]]의 (1), (2), (4), (5)에 의해 $G$는 정칙함수이다. $\operatorname{Re} z \ge 0$인 모든 $z$는 $\mathbb{H}_{-1}$의 원소이다.

$x = \operatorname{Re} z > 0$이라 하자. [[truncated-laplace-transform|잘린 라플라스 변환]]의 (5)의 (ii)를 $\cos(\exp(t))$, 상계 $1$, 점 $z + 1$에 쓰고, [[cosine-and-sine|코사인과 사인]]의 (4)와 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)을 쓰면
$$
\begin{aligned}
&|g_T(z) - G(z)| \\
&\quad \le \exp(-xT) \\
&\qquad + |z|\exp(-(x + 1)T) \\
&\qquad + |z|\,|z + 1|\,\frac{\exp(-(x + 1)T)}{x + 1}
\end{aligned}
$$
이다. $z$를 정해 두면 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 오른쪽은 $T$가 $\infty$로 갈 때 $0$으로 수렴하므로 (가)가 성립한다.

**3.** 1의 풀이에서 본 대로 $\sin(\exp(t))$의 도함수가 $f$이므로 $\int_0^T f = \sin(\exp(T)) - \sin 1$이다. 자연수 $n$마다 $T_n = \ln(2\pi n)$, $T_n' = \ln(2\pi n + \pi/2)$로 두면 $\pi > 3$이므로 둘 다 양수이고([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)), [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 두 수열은 어떤 실수보다도 커진다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1), (2)에 의해
$$
\begin{aligned}
\int_0^{T_n} f &= -\sin 1, \\
\int_0^{T_n'} f &= 1 - \sin 1
\end{aligned}
$$
이다. $\int_0^\infty f$가 실수 $L$로 수렴하면 [[limit-at-infinity|무한대에서의 극한]]의 (8)에 의해 두 수열이 모두 $L$로 수렴해 $-\sin 1 = L = 1 - \sin 1$이 되어 어긋난다.

$f(T_n) = 2\pi n\cos(2\pi n) = 2\pi n$이므로 모든 $t$에서 $|f(t)| \le B$인 실수 $B$가 없다. $f$는 국소 적분가능하고 2에 의해 $U = \mathbb{H}_{-1}$과 $G$에 관한 가정은 모두 성립하므로, 만족하지 않는 것은 "$f$가 유계이다" 하나이다. 이 가정을 빼면 정리는 거짓이 된다.
:::
