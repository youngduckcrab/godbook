---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[곱하거나 빼면 사라지는 꺾인 점]
$[0, 2]$에서 $y(x) = |x^2 - 1|$, $z(x) = |x - 1|$이라 하자.

1. $y$와 $z$의 꺾인 점과 그 점에서의 두 한쪽 값을 구하라.
2. $yz$에는 꺾인 점이 없음을 보여라. 또 $y - kz$에 꺾인 점이 없는 실수 $k$를 모두 구하라.
3. $\int_0^2 yz'$과 $\int_0^2 y'z$를 직접 계산하고, 부분적분의 등식이 성립하는지 확인하라.
:::

:::solution
**1.** $[0, 1]$에서 $y = 1 - x^2$, $z = 1 - x$이고 $[1, 2]$에서 $y = x^2 - 1$, $z = x - 1$이다. 두 함수는 분할 $\{0, 1, 2\}$에 대해 조각마다 연속미분가능하므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (5)의 (i)에 의해 꺾인 점이 될 수 있는 점은 $1$뿐이다. 한쪽 값은
$$
\begin{gathered}
y'(1-) = -2, \quad y'(1+) = 2, \\
z'(1-) = -1, \quad z'(1+) = 1
\end{gathered}
$$
이다. 양쪽 값이 다르므로 그 항목의 (5)의 (ii)에 의해 $1$은 $y$와 $z$의 꺾인 점이다.

**2.** 그 항목의 (8)의 (ii)에 의해 $yz \in \mathsf{PC}^1[0, 2]$이고, $(yz)'(1\pm) = y(1)z'(1\pm) + y'(1\pm)z(1)$이다. $y(1) = z(1) = 0$이므로 두 값은 모두 $0$이다. $1$이 아닌 점은 꺾인 점이 아니므로 $yz$에는 꺾인 점이 없다. 실제로 $[0, 2]$에서 $y(x)z(x) = (x - 1)^2(x + 1)$이다.

그 항목의 (8)의 (i)에 의해 $(y - kz)'(1-) = -2 + k$이고 $(y - kz)'(1+) = 2 - k$이다. 두 값이 같은 것은 정확히 $k = 2$일 때이다. 따라서 답은 $k = 2$ 하나이다.

**3.** 직접 계산하면
$$
\begin{aligned}
\int_0^2 yz' &= -\int_0^1 (1 - x^2)\,dx \\
&\quad + \int_1^2 (x^2 - 1)\,dx \\
&= -\tfrac{2}{3} + \tfrac{4}{3} = \tfrac{2}{3}, \\
\int_0^2 y'z &= \int_0^1 (-2x)(1 - x)\,dx \\
&\quad + \int_1^2 2x(x - 1)\,dx \\
&= -\tfrac{1}{3} + \tfrac{5}{3} = \tfrac{4}{3}
\end{aligned}
$$
이다. $y(2)z(2) - y(0)z(0) = 3 \cdot 1 - 1 \cdot 1 = 2$이고 $2 - \tfrac{4}{3} = \tfrac{2}{3}$이므로 조각마다 연속미분가능한 함수의 (10)의 등식이 성립한다.
:::

:::exercise[끝점의 값만으로 정해지는 항 골라 내기]
$\Omega = \mathbb{R}^3$이라 하자.

1. $L(x, y, p) = p^2 + 2xyp + y^2$, $a = 0$, $b = 1$, $A = 1$, $B = 3$인 변분 문제의 전역 최소를 모두 구하고 최솟값을 구하라.
2. $L(x, y, p) = xyp$, $a = 0$, $b = 1$, $A = B = 0$인 변분 문제에서 $\mathfrak{J}_L$이 허용함수의 집합에서 아래로 유계가 아님을 보여라.
:::

:::solution
**1.** $g(x, u) = xu^2$으로 두면 $\partial_1 g(x, u) + \partial_2 g(x, u)\,q = u^2 + 2xuq$이다. 따라서 $L(x, u, q) = q^2 + \partial_1 g(x, u) + \partial_2 g(x, u)\,q$이고, [[variational-functional|변분 문제와 범함수]]의 (5)의 (ii)에 의해 모든 허용함수 $y$에서
$$
\begin{aligned}
\mathfrak{J}_L(y) &= \int_0^1 (y')^2 + g(1, 3) - g(0, 1) \\
&= \int_0^1 (y')^2 + 9
\end{aligned}
$$
이다. [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)을 상수함수 $1$과 $y'$에 쓰면
$$
\int_0^1 (y')^2 \ge \Bigl(\int_0^1 y'\Bigr)^2 = (3 - 1)^2 = 4
$$
이고, 등호가 성립하는 것은 정확히 유한 개의 점을 빼고 $y'$이 한 상수일 때이다. 그 상수는 $\int_0^1 y' = 2$에서 $2$이다. $y(0) = 1$이므로 그 항목의 (6)에 의해 이런 허용함수는 $y_0(x) = 1 + 2x$뿐이다. 그러므로 전역 최소는 $y_0$ 하나이고 최솟값은 $13$이다.

**2.** $y \in \mathsf{PC}^1_0[0, 1]$이면 $\tfrac{1}{2}y^2 \in \mathsf{PC}^1_0[0, 1]$이고 그 도함수는 $yy'$이다. 조각마다 연속미분가능한 함수의 (10)에 의해
$$
\mathfrak{J}_L(y) = \int_0^1 x\,yy' = -\frac{1}{2}\int_0^1 y^2
$$
이다. 자연수 $n$에 대하여 $y_n(x) = nx(1 - x)$는 허용함수이고 $\int_0^1 x^2(1 - x)^2\,dx = \tfrac{1}{30}$이므로 $\mathfrak{J}_L(y_n) = -\tfrac{n^2}{60}$이다. $n$을 크게 하면 이 값은 얼마든지 작아진다.
:::

:::exercise[세 가지 극소를 가르는 두 라그랑지언]
$\Omega = \mathbb{R}^3$, $a = 0$, $b = 1$, $A = B = 0$이라 하고, 두 라그랑지언을
$$
\begin{aligned}
L(x, y, p) &= p^2(1 - y^2), \\
M(x, y, p) &= p^2(1 - y^2p^2)
\end{aligned}
$$
으로 정하자.

1. 상수함수 $0$은 $L$의 변분 문제에서 엄격한 강한 극소이지만 전역 최소가 아님을 보여라.
2. 상수함수 $0$은 $M$의 변분 문제에서 엄격한 약한 극소이지만 강한 극소가 아님을 보여라.
:::

:::solution
$\mathfrak{J}_L(0) = \mathfrak{J}_M(0) = 0$이다. 극소의 뜻은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다.

**1.** $\delta = 1$로 둔다. $y$가 허용함수이고 모든 $x$에서 $|y(x)| < 1$이면 $1 - y^2 > 0$이므로 $\mathfrak{J}_L(y) \ge 0$이다. $\mathfrak{J}_L(y) = 0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 꺾인 점이 아닌 모든 점에서 $y'(x)^2(1 - y(x)^2) = 0$이고, 따라서 $y'(x) = 0$이다. 그 항목의 (6)에 의해 $y$는 상수함수이고 $y(0) = 0$이므로 $y = 0$이다. 그러므로 $0$은 엄격한 강한 극소이다.

$y$가 $[0, \tfrac{1}{2}]$에서 $4x$, $[\tfrac{1}{2}, 1]$에서 $4(1 - x)$이면 $\int_0^1 y^2 = 2\int_0^{1/2} 16x^2\,dx = \tfrac{4}{3}$이고
$$
\mathfrak{J}_L(y) = 16\Bigl(1 - \frac{4}{3}\Bigr) = -\frac{16}{3} < 0
$$
이다. 따라서 $0$은 전역 최소가 아니다.

**2.** $\delta = 1$로 둔다. $y$가 허용함수이고 모든 $x$에서 $|y(x)| < 1$, 꺾인 점이 아닌 모든 $x$에서 $|y'(x)| < 1$이면 $1 - y^2(y')^2 > 0$이므로 $\mathfrak{J}_M(y) \ge 0$이다. 등호이면 1과 같은 까닭으로 $y = 0$이다. 그러므로 $0$은 엄격한 약한 극소이다.

$n$이 자연수라 하자. $[0, 1]$을 길이가 $\tfrac{1}{2n}$인 $2n$개의 작은 구간으로 나누고, 차례로 기울기가 $2\sqrt{n}$과 $-2\sqrt{n}$으로 번갈아 바뀌며 $y_n(0) = 0$인 함수를 $y_n$이라 하자. $y_n$은 허용함수이고 $0 \le y_n \le 2\sqrt{n} \cdot \tfrac{1}{2n} = \tfrac{1}{\sqrt{n}}$이다. 작은 구간 하나에서 $y_n^2$의 적분은 $\int_0^{1/(2n)} 4nt^2\,dt = \tfrac{1}{6n^2}$이므로 $\int_0^1 y_n^2 = \tfrac{1}{3n}$이다. 따라서
$$
\begin{aligned}
\mathfrak{J}_M(y_n) &= 4n - 16n^2 \cdot \frac{1}{3n} \\
&= -\frac{4n}{3} < 0
\end{aligned}
$$
이다. 어떤 $\delta > 0$이 주어져도 $\tfrac{1}{\sqrt{n}} < \delta$인 $n$을 잡으면 모든 $x$에서 $|y_n(x)| < \delta$이고 $\mathfrak{J}_M(y_n) < \mathfrak{J}_M(0)$이다. 그러므로 $0$은 강한 극소가 아니다.
:::

:::exercise[연속미분가능한 함수에서만 확인한 부등식]
$L$이 $\Omega = \mathbb{R}^3$ 위의 라그랑지언이고 $a < b$이며 $A$, $B$, $\mu$가 실수라 하자.

1. $y(a) = A$, $y(b) = B$이고 연속미분가능한 모든 $y : [a, b] \to \mathbb{R}$에서 $\mathfrak{J}_L(y) \ge \mu$이면, 모든 허용함수 $y$에서도 $\mathfrak{J}_L(y) \ge \mu$임을 보여라.
2. 1의 두 "$\ge$"를 "$>$"로 바꾸면 거짓임을, $L(x, y, p) = p^2(p - 1)^2$, $a = 0$, $b = 2$, $A = 0$, $B = 1$, $\mu = 0$에서 보여라.
:::

:::solution
**1.** $y$가 허용함수이고 $\tau > 0$이라 하자. [[rounding-corners|꺾인 점 다듬기]]의 (2)의 (i)을 $G = \mathbb{R}^2$으로 쓰면, $\psi(a) = A$, $\psi(b) = B$이고 $|\mathfrak{J}_L(\psi) - \mathfrak{J}_L(y)| \le \tau$인 연속미분가능한 $\psi$가 있다. 가정에 의해 $\mathfrak{J}_L(\psi) \ge \mu$이므로 $\mathfrak{J}_L(y) \ge \mu - \tau$이다. $\tau$는 아무 양수이므로 $\mathfrak{J}_L(y) \ge \mu$이다.

**2.** $L \ge 0$이므로 모든 허용함수에서 $\mathfrak{J}_L(y) \ge 0$이다.

연속미분가능한 허용함수 $y$에서 $\mathfrak{J}_L(y) = 0$이라 하자. 피적분함수는 연속이고 $0$ 이상이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 모든 $x \in [0, 2]$에서 $y'(x)$는 $0$이거나 $1$이다. $y'$은 연속이므로, 두 값을 모두 가지면 [[intermediate-value-theorem|중간값 정리]]에 의해 $\tfrac{1}{2}$도 값으로 가져야 한다. 따라서 $y'$은 상수함수 $0$이거나 상수함수 $1$이고, $y(2) - y(0)$은 $0$이거나 $2$이다. 이것은 $y(2) - y(0) = 1$에 어긋난다. 그러므로 연속미분가능한 모든 허용함수에서 $\mathfrak{J}_L(y) > 0$이다.

그러나 $[0, 1]$에서 $0$, $[1, 2]$에서 $x - 1$인 함수는 허용함수이고, 꺾인 점 $1$이 아닌 모든 점에서 기울기가 $0$이거나 $1$이므로 $\mathfrak{J}_L$의 값이 $0$이다. 1은 하한에 관한 부등식만 옮겨 준다.
:::

:::exercise[제약을 만족하는 함수만 곱할 때의 기본 보조정리]
$a < b$이고 $f$, $w : [a, b] \to \mathbb{R}$가 연속함수라 하자. $\mathscr{E}$를 연속미분가능하고 $\eta(a) = \eta(b) = 0$인 $\eta : [a, b] \to \mathbb{R}$ 전체의 집합이라 하자. 다음 둘이 서로 같음을 보여라.

- (가) $\int_a^b w\eta = 0$인 모든 $\eta \in \mathscr{E}$에서 $\int_a^b f\eta = 0$이다.
- (나) $f = \gamma w$인 실수 $\gamma$가 있다.
:::

:::solution
(나)이면 $\int_a^b f\eta = \gamma\int_a^b w\eta$이므로 (가)가 성립한다.

(가)를 가정한다. 먼저 모든 $\eta \in \mathscr{E}$에서 $\int_a^b w\eta = 0$이라 하자. (가)에 의해 모든 $\eta \in \mathscr{E}$에서 $\int_a^b f\eta = 0$이므로, [[fundamental-lemma-of-the-calculus-of-variations|변분법의 기본 보조정리]]의 (4)를 $k = 1$로 쓰면 $f = 0$이다. 같은 까닭으로 $w = 0$이다. 이때 $f = 0 \cdot w$이다.

다음으로 $\int_a^b w\theta \ne 0$인 $\theta \in \mathscr{E}$가 있다고 하자. $\theta$를 그 적분값으로 나누어 $\int_a^b w\theta = 1$이라 해도 된다. $\gamma = \int_a^b f\theta$로 둔다. $\eta \in \mathscr{E}$이면
$$
\zeta = \eta - \Bigl(\int_a^b w\eta\Bigr)\theta
$$
도 $\mathscr{E}$에 들고 $\int_a^b w\zeta = \int_a^b w\eta - \int_a^b w\eta = 0$이다. (가)에 의해
$$
\begin{aligned}
0 = \int_a^b f\zeta &= \int_a^b f\eta - \gamma\int_a^b w\eta \\
&= \int_a^b (f - \gamma w)\,\eta
\end{aligned}
$$
이다. 이것이 모든 $\eta \in \mathscr{E}$에서 성립하고 $f - \gamma w$는 연속이므로, 기본 보조정리의 (4)에 의해 $f - \gamma w = 0$이다.
:::

:::exercise[둘째 도함수를 곱하는 뒤부아레몽 보조정리]
$a < b$이고 $f : [a, b] \to \mathbb{R}$가 연속함수라 하자. $\mathscr{E}_2$를 두 번 연속미분가능하고 $\eta(a) = \eta(b) = 0$, $\eta'(a) = \eta'(b) = 0$인 $\eta : [a, b] \to \mathbb{R}$ 전체의 집합이라 하자.

1. 모든 $\eta \in \mathscr{E}_2$에서 $\int_a^b f\eta'' = 0$인 것은 정확히 $f$가 일차함수 $f(x) = \alpha + \beta x$일 때임을 보여라($\alpha$, $\beta$는 실수이고 $\beta = 0$이어도 된다).
2. $[-1, 1]$에서 $f(x) = |x|$이고 $\eta(x) = (1 - x^2)^2$일 때 $\int_{-1}^1 f\eta''$을 구하고, 1과 맞는지 확인하라.
:::

:::solution
**1.** $f(x) = \alpha + \beta x$이고 $\eta \in \mathscr{E}_2$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (10)에 의해
$$
\begin{aligned}
\int_a^b f\eta'' &= f(b)\eta'(b) - f(a)\eta'(a) \\
&\quad - \beta\int_a^b \eta' \\
&= -\beta(\eta(b) - \eta(a)) = 0
\end{aligned}
$$
이다.

거꾸로 모든 $\eta \in \mathscr{E}_2$에서 $\int_a^b f\eta'' = 0$이라 하자. $m = \tfrac{a + b}{2}$, $\ell = b - a$로 두면 $\int_a^b (x - m)\,dx = 0$이고 $\int_a^b (x - m)^2\,dx = \tfrac{\ell^3}{12}$이다.
$$
\begin{aligned}
\alpha_0 &= \frac{1}{\ell}\int_a^b f, \\
\beta &= \frac{12}{\ell^3}\int_a^b (x - m)f(x)\,dx, \\
r(x) &= f(x) - \alpha_0 - \beta(x - m)
\end{aligned}
$$
으로 두면
$$
\begin{aligned}
&\int_a^b r = \int_a^b f - \alpha_0\ell = 0, \\
&\int_a^b (x - m)r(x)\,dx \\
&\quad = \int_a^b (x - m)f(x)\,dx - \beta\,\frac{\ell^3}{12} \\
&\quad = 0
\end{aligned}
$$
이다. $\rho(x) = \int_a^x r$, $\eta(x) = \int_a^x \rho$로 정한다. $r$는 연속이므로 그 항목의 (7)에 의해 $\rho' = r$, $\eta' = \rho$이고, $\eta$는 두 번 연속미분가능하며 $\eta'' = r$이다. $\eta(a) = \eta'(a) = 0$이고 $\eta'(b) = \int_a^b r = 0$이다. 부분적분하면
$$
\begin{aligned}
\eta(b) &= \int_a^b \rho = \int_a^b (x - m)'\rho(x)\,dx \\
&= (b - m)\rho(b) - (a - m)\rho(a) \\
&\quad - \int_a^b (x - m)r(x)\,dx = 0
\end{aligned}
$$
이다. 그러므로 $\eta \in \mathscr{E}_2$이고 가정에서 $\int_a^b fr = \int_a^b f\eta'' = 0$이다. 이것과 위의 두 등식에서
$$
\begin{aligned}
\int_a^b r^2 = {} &\int_a^b fr - \alpha_0\int_a^b r \\
&- \beta\int_a^b (x - m)r(x)\,dx = 0
\end{aligned}
$$
이다. $r^2$은 연속이고 $0$ 이상이므로 그 항목의 (4)에 의해 $r = 0$이다. 곧 $f(x) = \alpha_0 + \beta(x - m)$은 일차함수이다.

**2.** $\eta'(x) = -4x(1 - x^2)$이므로 $\eta \in \mathscr{E}_2$이고 $\eta''(x) = 12x^2 - 4$이다. 따라서
$$
\begin{aligned}
&\int_{-1}^1 |x|\,\eta''(x)\,dx \\
&\quad = 2\int_0^1 (12x^3 - 4x)\,dx \\
&\quad = 2(3 - 2) = 2
\end{aligned}
$$
이다. $0$이 아니므로 1에 의해 $|x|$는 $[-1, 1]$에서 일차함수가 아니다. $|x|$는 $[-1, 0]$과 $[0, 1]$에서는 저마다 일차함수이지만 $0$에서 꺾인다.
:::

:::exercise[가파를수록 싼 비용]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = \dfrac{1}{1 + p^2}$, $a = 0$, $b = 1$, $A = 0$, $B = 1$인 변분 문제를 생각하자. $y_0(x) = x$로 둔다.

1. $\mathfrak{J}_L$의 하한은 $0$이고 전역 최소는 없음을 보여라.
2. 모든 실수 $h$에서
   $$
   \begin{aligned}
   &\frac{1}{1 + (1 + h)^2} - \frac{1}{2} + \frac{h}{2} \\
   &\quad = \frac{h^2(1 + h)}{2\bigl(1 + (1 + h)^2\bigr)}
   \end{aligned}
   $$
   임을 확인하고, $y_0$이 엄격한 약한 극소임을 보여라.
3. $y_0$이 강한 극소가 아님을 보여라.
:::

:::solution
**1.** 언제나 $L > 0$이고 피적분함수는 조각마다 연속이므로 $\mathfrak{J}_L(y) \ge 0$이다. $\mathfrak{J}_L(y) = 0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 꺾인 점이 아닌 점에서 $L = 0$이어야 하므로 그런 허용함수는 없다. $M > 1$이고 $\sigma = \tfrac{1}{2}\bigl(1 + \tfrac{1}{M}\bigr)$이면 $0 < \sigma < 1$이다. $[0, \sigma]$에서 $Mx$, $[\sigma, 1]$에서 $M\sigma - M(x - \sigma)$인 함수는 $1$에서의 값이 $M(2\sigma - 1) = 1$이므로 허용함수이고, 그 값은 $\tfrac{1}{1 + M^2}$이다. $M$을 크게 하면 이것은 $0$에 얼마든지 가까워진다. 따라서 하한은 $0$이고, 그 값을 주는 허용함수가 없으므로 전역 최소는 없다.

**2.** $D = 1 + (1 + h)^2 = 2 + 2h + h^2$으로 두면
$$
\begin{aligned}
\frac{1}{D} - \frac{1}{2} + \frac{h}{2} &= \frac{2 - D + hD}{2D} \\
&= \frac{h^2 + h^3}{2D}
\end{aligned}
$$
이다. $2 - D = -2h - h^2$이고 $hD = 2h + 2h^2 + h^3$이기 때문이다.

$y$가 허용함수이고 꺾인 점이 아닌 모든 $x$에서 $|y'(x) - 1| < 1$이라 하자. $\eta = y - y_0$으로 두면 $\eta \in \mathsf{PC}^1_0[0, 1]$이고 $\int_0^1 \eta' = 0$이므로
$$
\begin{aligned}
&\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
&\quad = \int_0^1 \Bigl(\frac{1}{1 + (1 + \eta')^2} - \frac{1}{2} + \frac{\eta'}{2}\Bigr) \\
&\quad = \int_0^1 \frac{(\eta')^2(1 + \eta')}{2\bigl(1 + (1 + \eta')^2\bigr)}
\end{aligned}
$$
이다. $1 + \eta' > 0$이므로 피적분함수는 $0$ 이상이다. 적분이 $0$이면 꺾인 점이 아닌 모든 점에서 $\eta' = 0$이고, $\eta(0) = 0$이므로 $\eta = 0$이다. 그러므로 $\delta = 1$로 [[weak-and-strong-minimum|엄격한 약한 극소]]의 정의가 성립한다.

**3.** $n$이 자연수라 하자. $[0, 1]$을 길이가 $\tfrac{1}{2n}$인 $2n$개의 작은 구간으로 나누고, 차례로 기울기가 $4$와 $-4$로 번갈아 바뀌며 $\zeta_n(0) = 0$인 함수를 $\zeta_n$이라 하자. $0 \le \zeta_n \le \tfrac{2}{n}$이고 $\zeta_n(1) = 0$이므로 $y_n = y_0 + \zeta_n$은 허용함수이다. $y_n$의 기울기는 구간의 절반에서 $5$, 나머지 절반에서 $-3$이므로
$$
\begin{aligned}
\mathfrak{J}_L(y_n) &= \frac{1}{2}\Bigl(\frac{1}{26} + \frac{1}{10}\Bigr) \\
&= \frac{9}{130} < \frac{1}{2} = \mathfrak{J}_L(y_0)
\end{aligned}
$$
이다. 모든 $x$에서 $|y_n(x) - y_0(x)| \le \tfrac{2}{n}$이고 $n$은 얼마든지 크게 잡을 수 있으므로 $y_0$은 강한 극소가 아니다.
:::
