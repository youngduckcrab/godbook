---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[더하면 닫힌 볼록함수가 되는 두 함수]
열린구간 $(0, 1)$에서 $f(x) = \dfrac{1}{x}$, $g(x) = \dfrac{1}{1 - x}$이라 하자.

1. $f$와 $g$는 볼록이지만 둘 다 닫힌 볼록함수가 아님을 보여라.
2. $f + g$는 닫힌 볼록함수임을 보여라.
3. $f + g$의 최솟값과 최소점을 모두 구하라.
:::

:::solution
$\varphi : \mathbb{R}_{>0} \to \mathbb{R}$를 $\varphi(x) = x^{-1}$로 정하자. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii)에 의해 $\varphi$는 볼록이다. $\{x > 0 : \varphi(x) \le \beta\}$는 $\beta \le 0$이면 공집합이고 $\beta > 0$이면 $\{x : x \ge \beta^{-1}\}$이다. 둘 다 $\mathbb{R}$의 닫힌집합이므로 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (2)의 (b)에 의해 $\varphi$는 닫힌 볼록함수이다.

**1.** $f$는 $\varphi$를 $(0, 1)$로 제한한 것이고 $g(x) = f(1 - x)$이므로, [[convex-function|볼록함수]]의 (2)의 (v)와 (iii)에 의해 둘 다 볼록이다. 그런데
$$
\begin{aligned}
&\{x \in (0, 1) : f(x) \le 2\} = [\tfrac{1}{2}, 1), \\
&\{x \in (0, 1) : g(x) \le 2\} = (0, \tfrac{1}{2}]
\end{aligned}
$$
이다. 앞의 집합은 $1$에, 뒤의 집합은 $0$에 얼마든지 가까운 점을 가지면서 그 점을 품지 않으므로 닫힌집합이 아니다. 에피그래프와 닫힌 볼록함수의 (2)의 (b)가 거짓이므로 $f$와 $g$의 에피그래프는 닫힌집합이 아니다.

**2.** 에피그래프와 닫힌 볼록함수의 (5)의 (iii)을 $x$를 $-x$로 보내는 선형사상과 $b = 1$에 쓰면, $\{x : 1 - x > 0\}$에서 값이 $\varphi(1 - x)$인 함수 $\psi$는 닫힌 볼록함수이다. $\varphi$와 $\psi$의 정의역의 교집합은 $(0, 1)$이고, 그 위에서 $f + g = \varphi + \psi$이다. 그 항목의 (5)의 (i)에 의해 $f + g$는 닫힌 볼록함수이다. $f$가 $1$ 쪽에서 세우지 못한 벽을 $g$가, $g$가 $0$ 쪽에서 세우지 못한 벽을 $f$가 세운다.

**3.** $0 < x < 1$이면
$$
f(x) + g(x) = \frac{1}{x(1 - x)}
$$
이고 $x(1 - x) = \tfrac{1}{4} - (x - \tfrac{1}{2})^2 \le \tfrac{1}{4}$이다. 등호는 $x = \tfrac{1}{2}$일 때만 성립한다. 따라서 최솟값은 $4$이고 최소점은 $\tfrac{1}{2}$ 하나뿐이다.
:::

:::exercise[삼각형의 법선 뿔과 최소점]
$K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0,\ x_1 + 2x_2 \le 4\}$라 하자.

1. $K$의 점 $(0, 0)$, $(4, 0)$, $(2, 1)$에서의 법선 뿔을 각각 구하라.
2. $f(x) = x_1^2 - x_1x_2 + x_2^2 - 4x_1 - 2x_2$의 $K$ 위의 최소점이 $(2, 1)$ 하나뿐임을 보이고 최솟값을 구하라.
3. $c \in \mathbb{R}^2$일 때, $K$에서 $\langle c, x \rangle$가 $(4, 0)$에서 최댓값을 가질 $c$의 조건을 구하라.
:::

:::solution
"최적성 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 번호이다. $K$는 행이 $r_1 = (-1, 0)$, $r_2 = (0, -1)$, $r_3 = (1, 2)$이고 오른쪽이 $(0, 0, 4)$인 일차부등식계의 해 전체이다. 최적성 (7)의 (i)에 의해 $N_K(p)$는 $p$에서 등호가 성립하는 행만 써서 만든 $\lambda_1r_1 + \lambda_2r_2 + \lambda_3r_3$($\lambda_i \ge 0$) 전체이다.

**1.** $(0, 0)$에서 등호가 성립하는 행은 $r_1$, $r_2$이므로
$$
N_K(0, 0) = \{z : z_1 \le 0,\ z_2 \le 0\}
$$
이다. $(4, 0)$에서는 $r_2$, $r_3$이고 $\lambda_2r_2 + \lambda_3r_3 = (\lambda_3, 2\lambda_3 - \lambda_2)$이므로
$$
N_K(4, 0) = \{z : z_1 \ge 0,\ z_2 \le 2z_1\}
$$
이다. $(2, 1)$에서는 $r_3$뿐이므로 $N_K(2, 1) = \{(s, 2s) : s \ge 0\}$이다.

**2.** $f(x) = \tfrac{1}{2}\langle Ax, x \rangle + \langle b, x \rangle$이고
$$
A = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}, \quad b = (-4, -2)
$$
이다. 모든 $v$에서 $\langle Av, v \rangle = v_1^2 + v_2^2 + (v_1 - v_2)^2 \ge \lVert v \rVert^2$이므로 [[strongly-convex-function|강볼록 함수]]의 (6)의 (i)에 의해 $f$는 $\mathbb{R}^2$에서 $1$-강볼록이다. 정의의 부등식은 $K$의 점에서도 성립하므로 $f|_K$도 $1$-강볼록이다. 최적성 (1)의 (iv)에 의해 $\operatorname{grad} f(2, 1) = (4 - 1 - 4,\ -2 + 2 - 2) = (-1, -2)$이다. 따라서 $-\operatorname{grad} f(2, 1) = (1, 2) \in N_K(2, 1)$이고, 최적성 (4)의 (ii)에 의해 $(2, 1)$은 최소점이다. 강볼록 함수의 (4)의 (i)에 의해 다른 최소점은 없다. 최솟값은 $4 - 2 + 1 - 8 - 2 = -7$이다.

**3.** $\langle c, x \rangle$가 $(4, 0)$에서 최대인 것은 볼록함수 $-\langle c, x \rangle$가 거기에서 최소인 것이다. 그래디언트가 $-c$이므로 최적성 (4)의 (ii)에 의해 이것은 $c \in N_K(4, 0)$, 곧 $c_1 \ge 0$이고 $c_2 \le 2c_1$이라는 것과 같다.
:::

:::exercise[변수를 하나 없애서 얻은 노름]
$K = \{x \frown ye_1 : x \in \mathbb{R}^n,\ y > 0\} \subseteq \mathbb{R}^{n+1}$에서
$$
F(x \frown ye_1) = \frac{\lVert x \rVert^2}{y} + y
$$
라 하자.

1. $F$는 볼록임을 보여라.
2. $x \in \mathbb{R}^n$마다 $h(x) = \inf\{F(x \frown ye_1) : y > 0\}$을 구하고, 이 하한이 최솟값인 $x$를 모두 구하라.
3. $\operatorname{epi} F$는 닫힌집합이 아니지만 $h$는 닫힌 볼록함수임을 보여라.
:::

:::solution
"부분 최소화 (n)"은 [[partial-minimization-and-perspective|부분 최소화와 원근 함수]]의 번호이다.

**1.** $\mathbb{R}^n$에서 $\lVert x \rVert^2$은 [[convex-function|볼록함수]]의 (5)의 (iii)에 의해 볼록이다. 그 원근 함수의 정의역은 $K$이고 값은 $y\lVert y^{-1}x \rVert^2 = \lVert x \rVert^2y^{-1}$이므로 부분 최소화 (3)에 의해 볼록이다. 여기에 아핀 함수 $y$를 더한 $F$도 볼록함수의 (2)의 (i)과 (5)의 (i)에 의해 볼록이다.

**2.** $y > 0$이면
$$
\begin{aligned}
&F(x \frown ye_1) - 2\lVert x \rVert \\
&\quad = \frac{(\lVert x \rVert - y)^2}{y} \ge 0
\end{aligned}
$$
이고 등호는 $y = \lVert x \rVert$일 때만 성립한다. $x \ne 0_{\mathbb{R}^n}$이면 $y = \lVert x \rVert$는 양수이므로 최솟값이 $2\lVert x \rVert$이다. $x = 0_{\mathbb{R}^n}$이면 $F = y$이고, 양수 전체의 하한은 $0$이지만 $0$은 양수가 아니므로 최솟값이 없다. 따라서 모든 $x$에서 $h(x) = 2\lVert x \rVert$이고, 하한이 최솟값인 것은 정확히 $x \ne 0_{\mathbb{R}^n}$일 때이다. 부분 최소화 (1)의 (i)에 의해 $h$가 볼록이라는 것도 나온다.

**3.** 자연수 $k$마다 $w_k = 0_{\mathbb{R}^n} \frown k^{-1}e_1$이라 하면 $w_k \in K$이고 $F(w_k) = k^{-1}$이다. $w_k$는 $0_{\mathbb{R}^{n+1}}$로, $k^{-1}$은 $0$으로 수렴한다. $\operatorname{epi} F$가 닫힌집합이면 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (3)에 의해 $0_{\mathbb{R}^{n+1}} \in K$인데, $K$의 점은 마지막 성분이 양수이므로 모순이다.

$h$는 볼록이고 정의역이 $\mathbb{R}^n$이다. [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠 성질]]의 (3)의 (i)에 의해 연속이므로, 에피그래프와 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. 부분 최소화 (5)의 (i)의 가정은 여기서 하나도 성립하지 않지만 결론의 일부는 참이다. 그 가정은 충분조건일 뿐이다.
:::

:::exercise[아래와 위에서 휘어짐 재기]
$\mathbb{R}^2$에서
$$
\begin{aligned}
f(x) &= x_1^2 + x_1x_2 + x_2^2 \\
&\quad + \ln\bigl(\exp(x_1) + \exp(x_2)\bigr)
\end{aligned}
$$
라 하자.

1. $f$는 $1$-강볼록이고 $f$의 그래디언트는 $4$-립시츠임을 보여라.
2. $f$의 최소점 $p$와 최솟값을 구하라.
3. $f(0_{\mathbb{R}^2}) - f(p)$를 직접 구하고, $\operatorname{grad} f(0_{\mathbb{R}^2})$의 크기만으로 얻는 위아래 어림과 견주어라.
:::

:::solution
$f = u + L$로 쓰자. $u(x) = x_1^2 + x_1x_2 + x_2^2$이고 $L$은 로그가 든 항이다.

**1.** $u(x) = \tfrac{1}{2}\langle Ax, x \rangle$이고 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$이다. $v \in \mathbb{R}^2$이면
$$
\langle Av, v \rangle = \lVert v \rVert^2 + (v_1 + v_2)^2
$$
이고 $0 \le (v_1 + v_2)^2 \le 2\lVert v \rVert^2$이므로 $\lVert v \rVert^2 \le \langle Av, v \rangle \le 3\lVert v \rVert^2$이다. [[strongly-convex-function|강볼록 함수]]의 (6)의 (i)에 의해 $u$는 $1$-강볼록이고, [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (6)의 (i)에 의해 $u$의 그래디언트는 $3$-립시츠이다. 뒤 항목의 (6)의 (ii)에 의해 $L$은 볼록이고 그래디언트가 $1$-립시츠이다. 강볼록 함수의 (5)에 의해 $f$는 $1$-강볼록이다. 또 $\operatorname{grad} f = \operatorname{grad} u + \operatorname{grad} L$이므로 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 $f$의 그래디언트는 $4$-립시츠이다.

**2.** $\pi_i = \exp(x_i)\bigl(\exp(x_1) + \exp(x_2)\bigr)^{-1}$로 두면
$$
\begin{aligned}
&\operatorname{grad} f(x) \\
&\quad = (2x_1 + x_2 + \pi_1, \\
&\qquad x_1 + 2x_2 + \pi_2)
\end{aligned}
$$
이다. $x_1 = x_2 = s$이면 $\pi_1 = \pi_2 = \tfrac{1}{2}$이고 두 성분이 모두 $3s + \tfrac{1}{2}$이다. 따라서 $p = (-\tfrac{1}{6}, -\tfrac{1}{6})$에서 그래디언트가 영벡터이다. $f$가 볼록이므로 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (4)의 (ii)와 (iii)에 의해 $p$는 최소점이고, 강볼록 함수의 (4)의 (i)에 의해 하나뿐이다. 최솟값은
$$
\begin{aligned}
f(p) &= \tfrac{3}{36} + \ln\bigl(2\exp(-\tfrac{1}{6})\bigr) \\
&= \tfrac{1}{12} + \ln 2 - \tfrac{1}{6} = \ln 2 - \tfrac{1}{12}
\end{aligned}
$$
이다.

**3.** $f(0_{\mathbb{R}^2}) = \ln 2$이므로 차는 $\tfrac{1}{12}$이다. $\operatorname{grad} f(0_{\mathbb{R}^2}) = (\tfrac{1}{2}, \tfrac{1}{2})$이고 그 노름의 제곱은 $\tfrac{1}{2}$이다. 그래디언트가 립시츠인 함수의 (4)와 강볼록 함수의 (2)의 (iii)에 $L = 4$, $\mu = 1$을 넣으면
$$
\begin{aligned}
\tfrac{1}{16} &= \tfrac{1}{2 \cdot 4} \cdot \tfrac{1}{2} \le f(0_{\mathbb{R}^2}) - f(p) \\
&\le \tfrac{1}{2} \cdot \tfrac{1}{2} = \tfrac{1}{4}
\end{aligned}
$$
이다. 실제 값 $\tfrac{1}{12}$은 이 사이에 있다. $p$를 몰라도 $0_{\mathbb{R}^2}$에서의 값이 최솟값보다 많아야 $\tfrac{1}{4}$ 크다는 것을 안다.
:::

:::exercise[좌표를 하나씩만 움직여 볼 때]
$K \subseteq \mathbb{R}^n$이 볼록집합이고 $f : K \to \mathbb{R}$가 볼록이라 하자. $p \in K$이고, $p + te_j \in K$인 모든 $j \in \{1, \dots, n\}$와 모든 실수 $t$에서 $f(p) \le f(p + te_j)$일 때 $p$를 "좌표마다의 최소점"이라 부르자.

1. $K = \mathbb{R}^n$이고 $f$가 $p$에서 미분가능하면, 좌표마다의 최소점 $p$는 $f$의 최소점임을 보여라.
2. $\mathbb{R}^2$에서 $f(x) = |x_1 + x_2| + 3|x_1 - x_2|$이면 $(1, 1)$은 좌표마다의 최소점이지만 최소점이 아님을 보여라.
3. $K = \{x \in \mathbb{R}^2 : x_1 + x_2 \ge 2\}$에서 $f(x) = \lVert x \rVert^2$이면 $(\tfrac{1}{2}, \tfrac{3}{2})$은 좌표마다의 최소점이지만 최소점이 아님을 보여라.
:::

:::solution
**1.** $j$를 정하고 $\varphi(t) = f(p + te_j)$라 하자. "최적성 (n)"을 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 번호라 하자. 최적성 (1)의 (i)에 의해 $\varphi$는 $0$에서 미분가능하고 $\varphi'(0) = \langle \operatorname{grad} f(p), e_j \rangle = \partial_j f(p)$이다. $\varphi$는 $\mathbb{R}$에서 정의되고 $0$에서 최솟값을 가지므로, 최적성 (4)의 (i)과 (iii)에 의해 $\varphi'(0) = 0$이다. $j$가 임의이므로 $\operatorname{grad} f(p) = 0_{\mathbb{R}^n}$이고, $f$가 볼록이므로 최적성 (4)의 (ii)와 (iii)에 의해 $p$는 최소점이다.

**2.** 절댓값은 볼록이고([[convex-function|볼록함수]]의 (5)의 (ii)) $f$는 일차식의 절댓값에 양수를 곱해 더한 것이므로, 볼록함수의 (2)의 (i)과 (iii)에 의해 볼록이다. 모든 실수 $t$에서
$$
\begin{aligned}
&f(1 + t, 1) = f(1, 1 + t) \\
&\quad = |2 + t| + 3|t| \\
&\quad \ge 2 - |t| + 3|t| \ge 2 = f(1, 1)
\end{aligned}
$$
이므로 $(1, 1)$은 좌표마다의 최소점이다. 그러나 $f(0, 0) = 0 < 2$이다. $x_1 = x_2$인 직선이 좁은 골짜기를 이루어, 두 좌표를 함께 움직여야만 내려갈 수 있다. $f$는 $(1, 1)$에서 미분가능하지 않으므로 1과 어긋나지 않는다.

**3.** $p = (\tfrac{1}{2}, \tfrac{3}{2})$은 $p_1 + p_2 = 2$이므로 $p + te_j \in K$인 것은 $t \ge 0$일 때이다. $p_j > 0$이므로 이때 $(p_j + t)^2 \ge p_j^2$이고 $f(p + te_j) \ge f(p)$이다. 그러나 $(1, 1) \in K$이고 $f(1, 1) = 2 < \tfrac{5}{2} = f(p)$이다. $f$가 미분가능해도 $K$가 $\mathbb{R}^n$ 전체가 아니면 1의 결론은 거짓일 수 있다.
:::

:::exercise[립시츠 함수를 더할 때 최소점이 움직이는 거리]
$K \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합, $\mu$는 양수, $L \ge 0$이고, $f : K \to \mathbb{R}$는 $\mu$-강볼록, $g : K \to \mathbb{R}$는 볼록이고 $L$-립시츠라 하자. $p$가 $f$의 최소점이고 $q$가 $f + g$의 최소점이라 하자.

1. $\lVert p - q \rVert \le \dfrac{L}{\mu}$임을 보여라.
2. 양수 $\mu$, $L$마다 1에서 등호가 성립하는 예를 $K = \mathbb{R}$에서 찾아라.
3. $f(x) = x^4$이고 $\varepsilon > 0$일 때 $\varepsilon x$를 더하면 최소점은 어디로 가는가? 어떤 실수 $C$도 모든 $\varepsilon > 0$에서 움직인 거리를 $C\varepsilon$ 이하로 막지 못함을 보여라.
:::

:::solution
**1.** $r = \lVert p - q \rVert$라 하자. [[strongly-convex-function|강볼록 함수]]의 (5)에 의해 $f + g$도 $\mu$-강볼록이다. $f$와 $p$, $f + g$와 $q$에 그 항목의 (4)의 (i)을 쓰면
$$
\begin{aligned}
&f(q) \ge f(p) + \tfrac{\mu}{2}r^2, \\
&f(p) + g(p) \\
&\quad \ge f(q) + g(q) + \tfrac{\mu}{2}r^2
\end{aligned}
$$
이다. 두 부등식을 더하고 $f(p) + f(q)$를 빼면 $g(p) - g(q) \ge \mu r^2$이다. $g$가 $L$-립시츠이므로 $Lr \ge \mu r^2$이다. $r > 0$이면 $r$로 나누어 $r \le L/\mu$를 얻고, $r = 0$이면 $L \ge 0$이므로 부등식이 성립한다.

**2.** $f(x) = \tfrac{\mu}{2}x^2$, $g(x) = Lx$라 하자. $f$는 강볼록 함수의 (6)의 (i)에 의해 $\mu$-강볼록이고 최소점은 $0$이다. $f(x) + g(x) = \tfrac{\mu}{2}(x + L/\mu)^2 - \tfrac{L^2}{2\mu}$이므로 $q = -L/\mu$이고 움직인 거리는 $L/\mu$이다.

**3.** $x^4 + \varepsilon x$는 볼록이고 미분가능하므로 최소점은 $4x^3 + \varepsilon = 0$인 점이다. $s$를 $4s^3 = \varepsilon$인 양수라 하면 그 점은 $-s$ 하나뿐이고, $x^4$의 최소점 $0$에서 거리 $s$만큼 움직였다. 모든 $\varepsilon > 0$에서 $s \le C\varepsilon$이라 하자. 양수 $s$를 먼저 정하고 $\varepsilon = 4s^3$으로 두면 모든 $s > 0$에서 $s \le 4Cs^3$, 곧 $1 \le 4Cs^2$이다. $s$를 $0$에 가깝게 잡으면 거짓이므로 그런 $C$는 없다. $\varepsilon x$는 $\varepsilon$-립시츠이므로, 1의 결론은 강볼록이라는 가정 없이는 상수를 어떻게 바꾸어도 성립하지 않는다. $x^4$은 바닥이 너무 평평하다.
:::

:::exercise[일차식의 속도로만 커지는 볼록함수]
1. $f : \mathbb{R}^n \to \mathbb{R}$가 볼록이고, 실수 $a$와 $L \ge 0$이 있어 모든 $x$에서 $f(x) \le a + L\lVert x \rVert$라 하자. $f$는 $L$-립시츠임을 보여라.
2. $\mathbb{R}^n$에서 정의된 볼록함수가 위로 유계이면 상수함수임을 보여라.
3. $\{x \in \mathbb{R} : x \ge 0\}$에서 정의된 함수로 바꾸면 1과 2가 모두 거짓임을 예로 보여라.
:::

:::solution
**1.** $x \ne y$라 하고 $t \ge 1$인 실수 $t$를 잡아 $w = x + t(y - x)$라 하자. $y = (1 - t^{-1})x + t^{-1}w$이고 $0 < t^{-1} \le 1$이므로 $f$가 볼록이라는 것에서
$$
f(y) \le (1 - t^{-1})f(x) + t^{-1}f(w)
$$
이다. 따라서
$$
\begin{aligned}
&f(y) - f(x) \le \frac{f(w) - f(x)}{t} \\
&\quad \le \frac{a + L\lVert w \rVert - f(x)}{t} \\
&\quad \le \frac{a + L\lVert x \rVert - f(x)}{t} \\
&\qquad + L\lVert y - x \rVert
\end{aligned}
$$
이다. 마지막에 [[triangle-inequality-for-norm|노름의 삼각부등식]]으로 $\lVert w \rVert \le \lVert x \rVert + t\lVert y - x \rVert$를 썼다. 왼쪽은 $t$와 상관없고, 오른쪽의 첫 항은 $t$를 크게 하면 $0$으로 간다. 그러므로 $f(y) - f(x) \le L\lVert y - x \rVert$이다. $x$와 $y$를 바꾸어도 되므로 $|f(y) - f(x)| \le L\lVert y - x \rVert$이고, $x = y$이면 두 쪽이 모두 $0$이다.

**2.** 모든 $x$에서 $f(x) \le a$이면 1의 가정이 $L = 0$으로 성립한다. 따라서 $f$는 $0$-립시츠이고, 모든 $x, y$에서 $f(x) = f(y)$이다.

**3.** $f(x) = -\sqrt{x}$는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (7)의 (iv)에 의해 볼록이고 $f(x) \le 0$이다. 그러나 $f(0) = 0$, $f(1) = -1$이므로 상수함수가 아니고, 2가 거짓이다. $a = L = 0$으로 1의 가정이 성립하지만 $f$는 $0$-립시츠가 아니므로 1도 거짓이다. 증명에서 $w$는 $x$에서 $y$ 쪽으로 끝없이 멀어지는데, $x > y$이면 반직선에서는 그럴 자리가 없다.
:::
