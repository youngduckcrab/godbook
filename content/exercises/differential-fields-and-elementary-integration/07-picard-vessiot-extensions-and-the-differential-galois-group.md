---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[계수의 대칭과 해의 대칭]
$B$는 $0$을 중심으로 하는 원판이고 $r : B \to \mathbb{C}$는 정칙함수이다. $\omega$는 $|\omega| = 1$인 복소수이고 모든 $z \in B$에서 $r(\omega z) = \omega^{-2}r(z)$라 하자. $B$ 위의 $y'' = ry$의 해 가운데 $y_1(0) = 1$, $y_1'(0) = 0$인 것을 $y_1$, $y_2(0) = 0$, $y_2'(0) = 1$인 것을 $y_2$라 하자.

1. 모든 $z \in B$에서 $y_1(\omega z) = y_1(z)$이고 $y_2(\omega z) = \omega y_2(z)$임을 보여라.
2. $r$이 짝함수이면 $y_1$은 짝함수이고 $y_2$는 홀함수임을 보여라.
3. $m$이 $0$ 이상인 정수이고 $r = z^m$이면, $0$을 중심으로 하는 멱급수에서 $y_1$에는 지수가 $m + 2$의 배수인 항만, $y_2$에는 지수를 $m + 2$로 나눈 나머지가 $1$인 항만 나타남을 보여라.
:::

:::solution
$|\omega| = 1$이므로 $z \in B$이면 $\omega z \in B$이다. 두 해가 하나씩 있다는 것은 [[linear-equations-on-a-disk|원판 위의 선형 미분방정식]]의 (4)의 (i)이다.

**1.** $f(z) = y_1(\omega z)$로 두면 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $f'(z) = \omega y_1'(\omega z)$이고
$$
\begin{aligned}
f''(z) &= \omega^2y_1''(\omega z) \\
&= \omega^2r(\omega z)\,y_1(\omega z) = r(z)f(z)
\end{aligned}
$$
이다. $f(0) = 1$, $f'(0) = 0$이므로 해의 유일성에 의해 $f = y_1$이다.

$g(z) = \omega^{-1}y_2(\omega z)$도 같은 계산으로 $g'' = rg$를 만족하고 $g(0) = 0$, $g'(0) = y_2'(0) = 1$이다. 따라서 $g = y_2$이다.

**2.** $\omega = -1$로 두면 $\omega^{-2} = 1$이므로 가정은 $r(-z) = r(z)$이다. 1에 의해 $y_1(-z) = y_1(z)$, $y_2(-z) = -y_2(z)$이다.

**3.** $\omega = \exp\left(\dfrac{2\pi i}{m + 2}\right)$로 두면 $\omega^{m+2} = 1$이므로 $r(\omega z) = \omega^mz^m = \omega^{-2}r(z)$이다. $y_1$의 멱급수의 계수를 $c_k$라 하자. $y_1(\omega z)$의 멱급수의 계수는 $c_k\omega^k$이므로, 1과 [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii)에 의해 $c_k\omega^k = c_k$이다. $c_k \ne 0$이면 $\omega^k = 1$이고, [[roots-of-unity|1의 n제곱근]]의 (1)에 의해 $m + 2 \mid k$이다. $y_2$에서는 $c_k\omega^k = \omega c_k$이므로 $c_k \ne 0$이면 $\omega^{k-1} = 1$, 곧 $m + 2 \mid k - 1$이다.

$m = 0$이면 $y_1$은 지수가 짝수인 항만, $y_2$는 홀수인 항만 갖는다. $y'' = y$의 두 해 $\dfrac{e^z + e^{-z}}{2}$, $\dfrac{e^z - e^{-z}}{2}$과 맞는다.
:::

:::exercise[관계식 하나로 군을 구하기]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y)$는 $y' = y$의 피카르–베시오 확대이며 $y \ne 0$, $y' = y$라 하자. 방정식 $u'' - 3u' + 2u = 0$에 대응하는 행렬을 $A$라 하자.

1. $F = \begin{pmatrix} y & y^2 \\ y & 2y^2 \end{pmatrix}$이 $Y' = AY$의 기본해 행렬이고 $E$가 $K$ 위의 $Y' = AY$의 피카르–베시오 확대임을 보여라.
2. $X_{1,2} - X_{1,1}^2$이 관계 아이디얼 $I_F$의 원소임을 보이고, $g \in GL_2(\mathbb{C})$가 이 원소에 대하여 조건 $P(Fg) = 0$을 만족하면 $g = \begin{pmatrix} c & 0 \\ 0 & c^2 \end{pmatrix}$ 꼴임을 보여라.
3. $\Gamma_F$를 구하라.
:::

:::solution
**1.** $A = \begin{pmatrix} 0 & 1 \\ -2 & 3 \end{pmatrix}$이다. $y' = y$이고 $(y^2)' = 2y^2$이므로 $u = y$이면 $u'' - 3u' + 2u = (1 - 3 + 2)y = 0$, $u = y^2$이면 $(4 - 6 + 2)y^2 = 0$이다. $F$의 둘째 행은 첫째 행의 미분이므로 $F' = AF$이다. $\det F = 2y^3 - y^3 = y^3 \ne 0$이므로 $F$는 기본해 행렬이다. $K(F) = K(y) = E$이고 $\operatorname{Const}(E) = \mathbb{C}$이므로 $E$는 $Y' = AY$의 [[picard-vessiot-extension|피카르–베시오 확대]]이다.

**2.** $F_{1,2} - F_{1,1}^2 = y^2 - y^2 = 0$이므로 $P = X_{1,2} - X_{1,1}^2 \in I_F$이다. $g = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$라 하면 $Fg$의 첫째 행은 $(py + ry^2,\ qy + sy^2)$이므로
$$
\begin{aligned}
P(Fg) &= qy + sy^2 - (py + ry^2)^2 \\
&= qy + (s - p^2)y^2 \\
&\quad - 2pr\,y^3 - r^2y^4
\end{aligned}
$$
이다. [[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (2)의 (i)에 의해 $y' = y$의 군은 $\mathbb{C}^{\times}$로 무한하므로 그 (1)의 (ii)의 경우가 아니고, (1)의 (i)에 의해 $y$는 $K$ 위에서 초월적이다. 따라서 $P(Fg) = 0$이면 모든 계수가 $0$이고 $q = 0$, $s = p^2$, $r = 0$이다. $c = p$로 두면 되고, $g$가 가역이므로 $c \ne 0$이다.

**3.** 2에 의해 $\Gamma_F$의 원소는 모두 $\operatorname{diag}(c, c^2)$ 꼴이다. 거꾸로 $c \in \mathbb{C}^{\times}$이면 위에서 본 $y' = y$의 군이 $\mathbb{C}^{\times}$이므로 $\sigma(y) = cy$인 $\sigma \in \operatorname{Aut}^{\delta}(E/K)$가 있다. $\sigma(y^2) = c^2y^2$이므로 $\sigma(F) = F\operatorname{diag}(c, c^2)$이고, [[differential-galois-group|미분 갈루아 군]]의 (1)에 의해 $\operatorname{diag}(c, c^2) \in \Gamma_F$이다. 따라서
$$
\Gamma_F = \left\{\begin{pmatrix} c & 0 \\ 0 & c^2 \end{pmatrix} : c \in \mathbb{C}^{\times}\right\}
$$
이다. 두 지수함수 $y$, $y^2$ 사이의 관계 하나가 대각행렬의 두 성분을 묶는다.
:::

:::exercise[순환군의 자리스키 폐포]
$GL_2(\mathbb{C})$에서 다음 부분군의 자리스키 폐포를 구하라.

1. $\left\{\begin{pmatrix} 1 & m \\ 0 & 1 \end{pmatrix} : m \in \mathbb{Z}\right\}$
2. $\left\{\begin{pmatrix} 2^m & 0 \\ 0 & 4^m \end{pmatrix} : m \in \mathbb{Z}\right\}$
3. $\left\{\begin{pmatrix} 2^m & 0 \\ 0 & 3^m \end{pmatrix} : m \in \mathbb{Z}\right\}$
:::

:::solution
[[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (5)의 (i)에 의해 자리스키 닫힌 부분집합은 유한 개의 다항식 $f \in \mathbb{C}[X_{1,1}, X_{1,2}, X_{2,1}, X_{2,2}]$로 정해진다. 그러므로 주어진 부분군 $W$의 모든 점에서 $0$인 다항식이 더 큰 집합 $V$의 모든 점에서도 $0$이고 $V$가 닫혀 있으면, $V$가 $W$의 폐포이다.

**1.** $V = \left\{\begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix} : c \in \mathbb{C}\right\}$는 $X_{1,1} = X_{2,2} = 1$, $X_{2,1} = 0$으로 정해지므로 닫혀 있다. 다항식 $f$가 주어진 군에서 $0$이면, $c$의 다항식 $f\begin{pmatrix} 1 & c \\ 0 & 1 \end{pmatrix}$은 모든 정수에서 $0$이다. 근이 무한히 많으므로 영다항식이고 $f$는 $V$에서 $0$이다. 폐포는 $V$이다.

**2.** $V = \{\operatorname{diag}(c, c^2) : c \in \mathbb{C}^{\times}\}$은 $X_{1,2} = X_{2,1} = 0$, $X_{2,2} = X_{1,1}^2$으로 정해지므로 닫혀 있다. $f$가 주어진 군에서 $0$이면 $c$의 다항식 $f(\operatorname{diag}(c, c^2))$은 서로 다른 무한히 많은 수 $2^m$에서 $0$이므로 영다항식이다. 폐포는 $V$이다.

**3.** $V$를 가역인 대각행렬 전체의 집합이라 하자. $X_{1,2} = X_{2,1} = 0$으로 정해지므로 닫혀 있다. $f$가 주어진 군에서 $0$이라 하고 $f(\operatorname{diag}(x, y)) = \sum a_{i,j}x^iy^j$(유한 합, $i, j \ge 0$)로 쓰면, 모든 자연수 $m$에서
$$
\sum a_{i,j}\,(2^i3^j)^m = 0
$$
이다. $0$이 아닌 $a_{i,j}$가 있다고 하자. [[fundamental-theorem-of-arithmetic|산술의 기본정리]]의 (2)에 의해 서로 다른 $(i, j)$에 대한 $2^i3^j$는 서로 다르다. $a_{i,j} \ne 0$인 것 가운데 $2^i3^j$가 가장 큰 쌍을 $(i_0, j_0)$, 그 값을 $\beta$라 하자. 위의 등식을 $\beta^m$으로 나누고 $m$을 한없이 크게 하면 다른 항은 모두 $0$으로 수렴하므로 $a_{i_0,j_0} = 0$이 되어 모순이다. 따라서 $f$는 $V$에서 $0$이고 폐포는 $V$이다.

2와 3의 군은 둘 다 원소 하나로 생성되지만 폐포의 크기가 다르다. $4 = 2^2$이라는 관계는 다항식 $X_{2,2} - X_{1,1}^2$으로 나타나고, $2$와 $3$ 사이에는 그런 관계가 없다.
:::

:::exercise[대수적인 해와 중간 미분체]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E$는 $K$ 위의
$$
y' = \left(\frac{1}{2z} + \frac{1}{3(z - 1)}\right)y
$$
의 피카르–베시오 확대이며 $y \in E$는 $0$이 아닌 해라 하자.

1. $\Gamma_{(y)} = \mu_6$이고, 어떤 $c \in \mathbb{C}^{\times}$에 대하여 $y^6 = c\,z^3(z - 1)^2$임을 보여라. $[E : K]$는 얼마인가?
2. $K$와 $E$ 사이의 중간 미분체를 모두 구하고, 각각이 $K$에 어떤 원소의 제곱근이나 세제곱근을 붙인 체인지 적어라.
:::

:::solution
**1.** $a = \dfrac{1}{2z} + \dfrac{1}{3(z - 1)}$이라 하자. $m$이 자연수이고 $u \in K$, $u \ne 0$이 $u' = mau$를 만족한다고 하자. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (4)에 의해 $\dfrac{u'}{u}$의 부분분수에서 $\dfrac{1}{z - \alpha}$의 계수는 $\operatorname{ord}_\alpha(u)$이다. $\dfrac{u'}{u} = \dfrac{m}{2z} + \dfrac{m}{3(z - 1)}$이므로 $\dfrac{m}{2}$과 $\dfrac{m}{3}$이 정수이고 $6 \mid m$이다. 한편 $u = z^3(z - 1)^2$이면
$$
\frac{u'}{u} = \frac{3}{z} + \frac{2}{z - 1} = 6a
$$
이다. 따라서 그런 $m$ 가운데 가장 작은 것은 $6$이다.

[[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (1)의 (ii)에 의해 $\Gamma_{(y)} = \{c \in \mathbb{C} : c^6 = 1\} = \mu_6$이다. $\dfrac{(y^6)'}{y^6} = 6a = \dfrac{u'}{u}$이고 $\operatorname{Const}(E) = \mathbb{C}$이므로 [[differential-constants|미분 상수]]의 (4)에 의해 $y^6 = cu$인 $c \in \mathbb{C}^{\times}$가 있다. [[differential-galois-correspondence|미분 갈루아 대응]]의 (3)에 의해 $[E : K] = |\mu_6| = 6$이다.

**2.** $\mu_6$은 위수 $6$인 순환군이므로 부분군은 $\mu_1, \mu_2, \mu_3, \mu_6$ 넷이고([[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)와 (5)), 유한집합이므로 모두 자리스키 닫힌 부분군이다. 미분 갈루아 대응의 (1)에 의해 중간 미분체도 넷이다.

$d \in \{1, 2, 3, 6\}$이라 하자. $K(y^d)$는 미분 부분체이다. $c \in \mu_6$에 대응하는 자기동형은 $y^d$를 $c^dy^d$로 보내므로, $K(y^d)$의 원소를 모두 고정하는 것은 정확히 $c \in \mu_d$일 때이다. 따라서 $\mu_d$에 $K(y^d)$가 대응하고, 중간 미분체는
$$
\begin{aligned}
&K(y) = E, \quad K(y^2), \\
&K(y^3), \quad K(y^6) = K
\end{aligned}
$$
이다. 지표를 세면 $K$ 위의 차수는 차례로 $6, 3, 2, 1$이다.

$K(y^3)$에서 $v = \dfrac{y^3}{z(z - 1)}$로 두면 $K(y^3) = K(v)$이고 $v^2 = \dfrac{cz^3(z - 1)^2}{z^2(z - 1)^2} = cz$이다. $c$의 제곱근은 $\mathbb{C}$에 있으므로 $K(y^3)$은 $K$에 $z$의 제곱근을 붙인 체이다.

$K(y^2)$에서 $v = \dfrac{y^2}{z}$으로 두면 $K(y^2) = K(v)$이고 $v^3 = \dfrac{cz^3(z - 1)^2}{z^3} = c(z - 1)^2$이다. $K(y^2)$은 $K$에 $(z - 1)^2$의 세제곱근을 붙인 체이다.
:::

:::exercise[원시함수를 붙인 다항식환이 단순일 조건]
$K$는 표수가 $0$인 미분체이고 $a \in K$라 하자. 다항식환 $K[X]$에 $K$의 미분을 늘이고 $X' = a$인 미분을 주고, 그 분수체를 $K(X)$로 쓴다.

1. $K[X]$가 단순 미분환인 것은 정확히 $u' = a$인 $u \in K$가 없을 때임을 보여라.
2. $\operatorname{Const}(K)$가 대수적으로 닫힌 체이고 $u' = a$인 $u \in K$가 없으면 $\operatorname{Const}(K(X)) = \operatorname{Const}(K)$임을 보여라.
3. $K = \mathbb{C}(z)$, $z' = 1$, $a = \dfrac{1}{z^2}$일 때 $\{0\}$도 $K[X]$도 아닌 미분 아이디얼과, $\mathbb{C}$에 속하지 않는 $K(X)$의 상수를 하나씩 적어라.
:::

:::solution
**1.** *($u$가 있으면 단순이 아니다.)* $u \in K$이고 $u' = a$이면 $(X - u)' = a - a = 0$이다. [[differential-homomorphism|미분체의 준동형]]의 (4)의 (ii)에 의해 $(X - u)K[X]$는 미분 아이디얼이다. $X - u \ne 0$이고 $0$이 아닌 원소의 차수는 모두 $1$ 이상이므로 $\{0\}$도 $K[X]$도 아니다.

*($u$가 없으면 단순이다.)* $I \ne \{0\}$이 미분 아이디얼이라 하자. $I$의 $0$이 아닌 원소 가운데 차수가 가장 작은 것을 잡고 최고차계수로 나누어 모닉인 $f \in I$를 얻는다. $n = \deg f$라 하자. $n = 0$이면 $f = 1$이고 $I = K[X]$이다. $n \ge 1$이라 하고 $X^{n-1}$의 계수를 $b$라 하자. $f' \in I$이고, $X^n$의 계수 $1$의 미분이 $0$이므로 $f'$은 $0$이거나 차수가 $n - 1$ 이하이다. $n$이 가장 작으므로 $f' = 0$이다. $X^{n-1}$의 계수를 보면 $b' + na = 0$이므로 $u = -\dfrac{b}{n} \in K$가 $u' = a$를 만족한다. 이것은 가정에 어긋난다. 따라서 $I = K[X]$이다.

**2.** 1에 의해 $K[X]$는 단순 미분환이고 $K$-대수로 $X$ 하나로 생성된다. [[simple-differential-ring|단순 미분환]]의 (3)에 의해 분수체 $K(X)$의 상수체는 $\operatorname{Const}(K)$이다.

**3.** $u = -\dfrac{1}{z}$이면 $u' = \dfrac{1}{z^2} = a$이다. 1의 풀이에 의해 $\left(X + \dfrac{1}{z}\right)K[X]$가 그런 미분 아이디얼이고, $X + \dfrac{1}{z}$은 $K(X)$의 상수이지만 $\mathbb{C}$에 속하지 않는다. 해가 이미 $K$에 있는데 새 문자를 붙이면 상수가 늘어난다.
:::

:::exercise[합성체와 교집합에 대응하는 군]
$K$는 표수가 $0$이고 상수체가 대수적으로 닫힌 미분체, $E$는 $K$ 위의 $Y' = AY$의 피카르–베시오 확대, $G = \operatorname{Aut}^{\delta}(E/K)$라 하자. $L_1$, $L_2$는 중간 미분체이고 $H_i = \operatorname{Aut}^{\delta}(E/L_i)$이다. $L_1$과 $L_2$를 모두 포함하는 $E$의 가장 작은 부분체를 $L_1L_2$로 쓴다.

1. $L_1L_2$는 중간 미분체이고 $\operatorname{Aut}^{\delta}(E/L_1L_2) = H_1 \cap H_2$임을 보여라.
2. $\operatorname{Aut}^{\delta}(E/L_1 \cap L_2)$는 $\langle H_1 \cup H_2 \rangle$의 자리스키 폐포임을 보여라.
3. $K = \mathbb{C}(z)$, $E = K(y)$, $y' = y$, $y \ne 0$이라 하자. $L_1 = K(y^4)$, $L_2 = K(y^6)$일 때 $L_1L_2$와 $L_1 \cap L_2$를 구하라.
:::

:::solution
**1.** $L_1L_2$는 $L_1$에 $L_2$의 원소를 모두 붙인 체이고, $L_2$의 원소의 미분은 $L_2$에 속한다. [[differential-homomorphism|미분체의 준동형]]의 (2)의 (ii)에 의해 $L_1L_2$는 미분 부분체이다. $\sigma \in G$가 고정하는 원소 전체는 $E$의 부분체이므로, $\sigma$가 $L_1L_2$의 원소를 모두 고정하는 것은 정확히 $L_1$과 $L_2$의 원소를 모두 고정할 때이다. 곧 $\operatorname{Aut}^{\delta}(E/L_1L_2) = H_1 \cap H_2$이다.

**2.** $H = \langle H_1 \cup H_2 \rangle$라 하자. $x \in E$를 고정하는 $G$의 원소 전체는 $G$의 부분군이므로, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $H$가 $x$를 고정하는 것은 정확히 $H_1$과 $H_2$가 모두 $x$를 고정할 때이다. [[differential-galois-correspondence|미분 갈루아 대응]]의 (1)에 의해 $E^{H_i} = L_i$이므로
$$
E^H = E^{H_1} \cap E^{H_2} = L_1 \cap L_2
$$
이다. 미분 갈루아 대응의 (2)에 의해 $\operatorname{Aut}^{\delta}(E/L_1 \cap L_2) = \operatorname{Aut}^{\delta}(E/E^H) = \overline{H}$이다.

**3.** [[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (5)에 의해 $H_1 = \mu_4$, $H_2 = \mu_6$이다. $c^4 = c^6 = 1$이면 $c^2 = 1$이고 거꾸로도 그렇므로 $\mu_4 \cap \mu_6 = \mu_2$이다. 1과 같은 항목의 (5)에 의해 $L_1L_2 = K(y^2)$이다.

$\mu_4$와 $\mu_6$은 $\mu_{12}$의 부분군이므로 $\langle \mu_4 \cup \mu_6 \rangle \subseteq \mu_{12}$이다. 생성하는 부분군의 위수는 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $4$와 $6$의 배수이므로 $12$의 배수이고, 따라서 $\langle \mu_4 \cup \mu_6 \rangle = \mu_{12}$이다. 유한집합은 닫혀 있으므로 폐포도 $\mu_{12}$이다. 2에 의해 $L_1 \cap L_2 = K(y^{12})$이다.

지수로 보면 $4$와 $6$의 최대공약수가 합성체를, 최소공배수가 교집합을 준다.
:::

:::exercise[제곱근과 로그가 함께 나오는 방정식]
$K = \mathbb{C}(z)$, $z' = 1$이고 방정식 $y'' = -\dfrac{1}{4z^2}\,y$를 생각하자. $B = B(1, 1)$ 위에서 $\eta = \operatorname{Log} z$, $y_1 = \exp\left(\dfrac{1}{2}\operatorname{Log} z\right)$, $y_2 = y_1\eta$로 둔다.

1. $y_1, y_2$가 이 방정식의 해이고 $E = K(y_1, \eta) \subseteq \operatorname{Mer}(B)$가 이 방정식의 피카르–베시오 확대임을 보여라.
2. $F = \begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix}$에 대하여
   $$
   \begin{aligned}
   \Gamma_F = \Bigl\{&\varepsilon\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix} : \\
   &\varepsilon \in \{1, -1\},\ b \in \mathbb{C}\Bigr\}
   \end{aligned}
   $$
   임을 보여라.
3. 중간 미분체 $K(y_1)$과 $K(\eta)$에 대응하는 $\Gamma_F$의 부분군을 구하라.
:::

:::solution
**1.** $B$의 모든 점의 실수부는 양수이므로 $\operatorname{Log}$는 $B$에서 정칙이고 $\eta' = \dfrac{1}{z}$이다. $y_1^2 = z$이고 $y_1' = \dfrac{y_1}{2z}$이므로
$$
\begin{aligned}
y_1'' &= \frac{y_1}{4z^2} - \frac{y_1}{2z^2} = -\frac{y_1}{4z^2}, \\
y_2'' &= y_1''\eta + 2y_1'\eta' + y_1\eta'' \\
&= -\frac{y_1\eta}{4z^2} + \frac{y_1}{z^2} - \frac{y_1}{z^2} \\
&= -\frac{y_2}{4z^2}
\end{aligned}
$$
이다. 또
$$
\det F = y_1y_2' - y_1'y_2 = y_1^2\eta' = 1
$$
이므로 $F$는 기본해 행렬이다. $y_1' = \dfrac{y_1}{2z}$, $\eta = \dfrac{y_2}{y_1}$, $y_2' = \dfrac{y_2}{2z} + \dfrac{y_1}{z}$이므로 $K(F) = K(y_1, \eta) = E$이다. $\operatorname{Const}(\operatorname{Mer}(B)) = \mathbb{C}$이므로 [[picard-vessiot-extension|피카르–베시오 확대]]의 (1)에 의해 $E$는 피카르–베시오 확대이다.

**2.** *(이 꼴이다.)* $\sigma \in \operatorname{Aut}^{\delta}(E/K)$라 하자. $\sigma(y_1)^2 = z = y_1^2$이므로 $\sigma(y_1) = \varepsilon y_1$, $\varepsilon \in \{1, -1\}$이다. $(\sigma(\eta) - \eta)' = \dfrac{1}{z} - \dfrac{1}{z} = 0$이므로 $\sigma(\eta) = \eta + b$, $b \in \mathbb{C}$이다. 따라서 $\sigma(y_2) = \varepsilon(by_1 + y_2)$이고
$$
\sigma(F) = F \cdot \varepsilon\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}
$$
이다.

*(모두 나온다.)* $M = K(y_1)$이라 하자. $z$는 $\operatorname{ord}_0(z) = 1$이 홀수라서 $K$에서 제곱이 아니므로 $[M : K] = 2$이고, $M$의 원소는 $a_0 + a_1y_1$($a_0, a_1 \in K$)로 하나로 쓰인다. $u = a_0 + a_1y_1 \in M$이 $u' = \dfrac{1}{z}$을 만족하면
$$
a_0' + \left(a_1' + \frac{a_1}{2z}\right)y_1 = \frac{1}{z}
$$
에서 $a_0' = \dfrac{1}{z}$이다. 그런 $a_0 \in \mathbb{C}(z)$는 없다. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (3)에 의해 $\operatorname{ord}_0(a_0')$은 $0$ 이상이거나 $-2$ 이하이기 때문이다.

$E = M(\eta)$는 $M$ 위의 $Y' = \begin{pmatrix} 0 & 1/z \\ 0 & 0 \end{pmatrix}Y$의 피카르–베시오 확대이고 $\operatorname{Const}(M) = \mathbb{C}$이다. [[differential-galois-group-examples|미분 갈루아 군의 계산]]의 (3)의 (ii)에 의해, 모든 $b \in \mathbb{C}$에 대하여 $y_1$을 고정하고 $\eta$를 $\eta + b$로 보내는 $\sigma \in \operatorname{Aut}^{\delta}(E/M)$이 있다. 그러므로 $\Gamma_F$는 $\varepsilon = 1$인 행렬을 모두 원소로 갖는다. [[differential-galois-correspondence|미분 갈루아 대응]]의 (3)에 의해 $\operatorname{Aut}^{\delta}(E/M)$의 지표는 $[M : K] = 2$이므로 $\varepsilon = -1$인 원소가 적어도 하나 있고, 여기에 $\varepsilon = 1$인 행렬을 곱하면 $\varepsilon = -1$인 행렬도 모두 나온다.

**3.** 2의 $\sigma$가 $y_1$을 고정하는 것은 $\varepsilon = 1$일 때이고 $\eta$를 고정하는 것은 $b = 0$일 때이다. 따라서 $K(y_1)$에는 $\left\{\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix} : b \in \mathbb{C}\right\}$가, $K(\eta)$에는 $\{I_2, -I_2\}$가 대응한다. 앞의 것은 지표가 $2$이고 $K(y_1)$은 $K$의 이차 확대이다. 뒤의 것은 위수가 $2$이고 $E$는 $K(\eta)$의 이차 확대이다.
:::

:::exercise[상수체가 실수체이면 유일하지 않다]
$K = \mathbb{R}$에 모든 원소를 $0$으로 보내는 미분을 주고 $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이라 하자. $M = \mathbb{C}(w)$는 $\mathbb{C}$ 위의 $w$의 유리함수체이고, $\mathbb{C}$의 원소의 미분은 $0$이며 $w' = iw$이다. $M$ 안에서
$$
\begin{aligned}
s &= \frac{1}{2}(w + w^{-1}), \\
t &= \frac{1}{2i}(w - w^{-1})
\end{aligned}
$$
로 두고 $E_1 = \mathbb{R}(s, t)$, $E_2 = \mathbb{R}(is, it)$라 하자.

1. $E_1$과 $E_2$가 모두 $\mathbb{R}$ 위의 $Y' = AY$의 피카르–베시오 확대임을 보여라.
2. $\mathbb{R}$의 원소를 고정하는 미분 동형사상 $E_2 \to E_1$이 없음을 보여라.
3. 이것이 [[solution-ring-is-simple|해가 생성하는 환과 피카르–베시오 확대의 유일성]]의 (4)와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $s' = \dfrac{i}{2}(w - w^{-1}) = -t$이고 $t' = \dfrac{1}{2}(w + w^{-1}) = s$이며 $s^2 + t^2 = 1$이다. 따라서
$$
F_1 = \begin{pmatrix} s & t \\ -t & s \end{pmatrix}, \quad F_2 = iF_1
$$
은 $F_1' = AF_1$, $F_2' = AF_2$를 만족하고 $\det F_1 = 1$, $\det F_2 = i^2 = -1$이다. $\mathbb{R}(F_1) = E_1$, $\mathbb{R}(F_2) = E_2$이므로 [[picard-vessiot-extension|피카르–베시오 확대]]의 (1)에 의해 둘은 $M$의 미분 부분체이다. 남은 것은 $\operatorname{Const}(E_j) = \mathbb{R}$이다.

*$M$의 상수.* $\mathbb{C}$에 미분 $0$을 주면, $\dfrac{a'}{a} = 0$이므로 $\dfrac{a'}{a} = ni$인 $n \ge 1$과 $a \in \mathbb{C}^{\times}$는 없다. [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (ii)에 의해 $\operatorname{Const}(M) = \mathbb{C}$이다. 따라서 $\operatorname{Const}(E_j) = E_j \cap \mathbb{C}$이다. 이 체는 $\mathbb{R}$을 포함하므로, 실수가 아닌 원소를 가지면 $i$를 갖는다. 그러므로 $i \notin E_j$를 보이면 된다.

*$i \notin E_j$.* $\epsilon \in \{1, -1\}$에 대하여, 계수에는 켤레를 취하고 $w$를 $\epsilon w^{-1}$로 바꾸는 환 준동형 $\mathbb{C}[w] \to M$은 $\epsilon w^{-1}$이 $\mathbb{C}$ 위에서 초월적이므로 단사이고, 분수체 $M$의 환 준동형 $\tau_\epsilon : M \to M$으로 늘어난다. $\tau_\epsilon(i) = -i$이다.
$$
\begin{aligned}
\tau_1(s) &= \frac{1}{2}(w^{-1} + w) = s, \\
\tau_1(t) &= -\frac{1}{2i}(w^{-1} - w) = t
\end{aligned}
$$
이므로 $\tau_1$은 $E_1$의 원소를 모두 고정한다. $\tau_1(i) \ne i$이므로 $i \notin E_1$이다. 또 $\tau_{-1}(w) = -w^{-1}$이므로
$$
\begin{aligned}
\tau_{-1}(is) &= -i \cdot \frac{1}{2}(-w^{-1} - w) = is, \\
\tau_{-1}(it) &= -i \cdot \left(-\frac{1}{2i}\right)(-w^{-1} + w) \\
&= it
\end{aligned}
$$
이고 $\tau_{-1}$은 $E_2$의 원소를 모두 고정한다. 따라서 $i \notin E_2$이다.

**2.** 그런 $\sigma : E_2 \to E_1$이 있다고 하고 $p = \sigma(is)$, $q = \sigma(it)$라 하자. $(is)^2 + (it)^2 = -1$이므로 $E_1$에서 $p^2 + q^2 = -1$이다. 이것이 불가능함을 보인다.

$s \ne -1$이므로 $h = \dfrac{t}{1 + s} \in E_1$이 있다. $s^2 + t^2 = 1$에서 $h^2 = \dfrac{1 - s}{1 + s}$이므로
$$
s = \frac{1 - h^2}{1 + h^2}, \quad t = \frac{2h}{1 + h^2}
$$
이고 $E_1 = \mathbb{R}(h)$이다. $h$가 $\mathbb{R}$ 위에서 대수적이면 [[differential-constants|미분 상수]]의 (2)에 의해 $h$가 상수이고 $s$도 상수인데, $s' = -t \ne 0$이므로 모순이다. 따라서 $h$는 $\mathbb{R}$ 위에서 초월적이고, $p$와 $q$는 $h$의 실수 계수의 유리식이다. 공통 분모를 곱하면
$$
p_1^2 + q_1^2 + r_1^2 = 0
$$
이고 $r_1 \ne 0$인 $p_1, q_1, r_1 \in \mathbb{R}[h]$를 얻는다. 셋의 차수 가운데 가장 큰 것을 $k$라 하고 $h^k$의 계수를 $\alpha, \beta, \gamma$라 하면, $h^{2k}$의 계수는 $\alpha^2 + \beta^2 + \gamma^2$이다. 적어도 하나는 $0$이 아닌 실수이므로 이것은 양수이고, 모순이다.

**3.** 유일성은 $\operatorname{Const}(K)$가 대수적으로 닫힌 체라고 가정한다. $\mathbb{R}$은 대수적으로 닫혀 있지 않으므로 그 정리를 쓸 수 없다. 두 기본해 행렬은 $F_2 = F_1 \cdot iI_2$로 이어지지만 $iI_2$는 $GL_2(\mathbb{R})$의 원소가 아니다.
:::
