---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[기울기의 코사인과 강한 극소]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = \cos p$이고 $m$이 실수라 하자. $[0, 1]$, $A = 0$, $B = m$의 변분 문제에서 $y_0(x) = mx$를 생각한다.

1. 초과함수 $\mathcal{E}_L(x, y, p, q)$를 구하라.
2. $y_0$이 강한 극소인 것은 정확히 $\cos m = -1$일 때임을 보여라. 이때 $y_0$은 전역 최소임을 보여라.
3. $\cos m = -1$일 때 $y_0$은 엄격한 강한 극소인가?
:::

:::solution
**1.** $L_p = -\sin p$이므로
$$
\begin{aligned}
&\mathcal{E}_L(x, y, p, q) \\
&\quad = \cos q - \cos p + (q - p)\sin p
\end{aligned}
$$
이다.

**2.** $y_0$이 강한 극소이면 [[weierstrass-necessary-condition|바이어슈트라스 필요조건]]의 (1)에 의해 모든 실수 $q$에서
$$
\cos q - \cos m + (q - m)\sin m \ge 0
$$
이다. $\sin m \ne 0$이면 $(q - m)\sin m = -3$인 $q$에서 왼쪽은 $2 - 3 = -1$ 이하이므로 모순이다. 따라서 $\sin m = 0$이고 $\cos m$은 $1$이거나 $-1$이다. $\cos m = 1$이면 $q = m + \pi$에서 왼쪽이 $-2$이므로 역시 모순이다. 곧 $\cos m = -1$이다.

거꾸로 $\cos m = -1$이면 $\mathfrak{J}_L(y_0) = -1$이다. 늘 $L \ge -1$이고 구간의 길이가 $1$이므로 모든 허용함수 $y$에서 $\mathfrak{J}_L(y) \ge -1$이다. 따라서 $y_0$은 전역 최소이고, 특히 강한 극소이다.

$\cos m < 0$이면 $L_{pp}(x, y, m) = -\cos m > 0$이고 둘째 변분의 다른 계수가 $0$이라 켤레점이 없으므로 [[jacobi-sufficient-condition|야코비 충분조건]]의 (2)에 의해 $y_0$은 약한 극소이다. 그러므로 $-1 < \cos m < 0$이면 약한 극소이지만 강한 극소가 아니다.

**3.** 아니다. 자연수 $n$에 대하여 $[0, 1]$을 $2n$등분하고, 홀수 번째 작은 구간에서 기울기 $2\pi$, 짝수 번째 작은 구간에서 기울기 $-2\pi$이고 $\eta_n(0) = 0$인 함수를 $\eta_n$이라 하자. $\eta_n \in \mathsf{PC}^1_0[0, 1]$이고 $0 \le \eta_n \le \frac{\pi}{n}$이다. $y_0 + \eta_n$의 기울기는 $m + 2\pi$와 $m - 2\pi$뿐이므로 $\mathfrak{J}_L(y_0 + \eta_n) = \cos m = -1 = \mathfrak{J}_L(y_0)$이다. $n$을 키우면 $y_0 + \eta_n$은 $y_0$에 얼마든지 가깝고 $y_0$과 다르다.
:::

:::exercise[해밀토니안으로 쓴 초과함수]
$L : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 가정 (가), (나)를 만족하며 $H$가 그 해밀토니안이라 하자. $(x, y, p)$, $(x, y, q) \in \Omega$이고 $z_p = L_p(x, y, p)$, $z_q = L_p(x, y, q)$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\mathcal{E}_L(x, y, p, q) \\
   &\quad = H(x, y, z_p) - H(x, y, z_q) \\
   &\qquad - (z_p - z_q)\,H_z(x, y, z_q)
   \end{aligned}
   $$
2. $M > 0$이고 모든 $r \in \Omega_{x,y}$에서 $L_{pp}(x, y, r) \le M$이면
   $$
   \mathcal{E}_L(x, y, p, q) \ge \frac{(z_p - z_q)^2}{2M}
   $$
   임을 보여라.
3. 모든 실수 $p$, $q$에서
   $$
   \begin{aligned}
   &\sqrt{1 + q^2} - \frac{1 + pq}{\sqrt{1 + p^2}} \\
   &\ \ge \frac{1}{2}\Bigl(\frac{p}{\sqrt{1 + p^2}} - \frac{q}{\sqrt{1 + q^2}}\Bigr)^2
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
$x$, $y$를 고정하고 $L(p)$, $H(z)$처럼 줄여 쓴다.

**1.** $H$의 정의에 의해 $L(p) = pz_p - H(z_p)$이고 $L(q) = qz_q - H(z_q)$이다. 따라서
$$
\begin{aligned}
&L(q) - L(p) - (q - p)z_p \\
&\quad = qz_q - H(z_q) - pz_p + H(z_p) \\
&\qquad - qz_p + pz_p \\
&\quad = H(z_p) - H(z_q) - (z_p - z_q)\,q
\end{aligned}
$$
이다. 해밀토니안과 정준방정식의 (2)에 의해 $H_z(z_q) = \theta(z_q) = q$이다. $L$의 접선에서 벗어난 정도는, $p$와 $q$의 자리를 바꾸면 $H$의 접선에서 벗어난 정도이다.

**2.** $z_p = z_q$이면 오른쪽이 $0$이고, 1에 의해 왼쪽도 $0$이다. $z_p \ne z_q$라 하자. 해밀토니안과 정준방정식의 (1)과 [[legendre-transform|르장드르 변환]]의 (1)에 의해 $H$의 $z$의 정의역은 구간이므로 $z_p$와 $z_q$ 사이의 수를 모두 품는다. [[taylor-theorem|테일러 정리]]의 (3)을 $z_q$에서 쓰면 두 수 사이에 $\zeta$가 있어
$$
\begin{aligned}
&H(z_p) - H(z_q) - (z_p - z_q)H_z(z_q) \\
&\quad = \frac{1}{2}\,\partial_3H_z(\zeta)\,(z_p - z_q)^2
\end{aligned}
$$
이다. 해밀토니안과 정준방정식의 (2)에 의해 $\partial_3H_z(\zeta) = \frac{1}{L_{pp}(\theta(\zeta))} \ge \frac{1}{M}$이다.

**3.** $L = \sqrt{1 + p^2}$이면 $L_p = \frac{p}{\sqrt{1 + p^2}}$이고 $0 < L_{pp} = (1 + p^2)^{-3/2} \le 1$이다. 초과함수는
$$
\begin{aligned}
&\sqrt{1 + q^2} - \sqrt{1 + p^2} - \frac{(q - p)p}{\sqrt{1 + p^2}} \\
&\quad = \sqrt{1 + q^2} - \frac{1 + pq}{\sqrt{1 + p^2}}
\end{aligned}
$$
이므로 2를 $M = 1$로 쓰면 된다.
:::

:::exercise[기울기가 높이에 비례하는 장]
$I$가 최댓값도 최솟값도 갖지 않는 구간이고 $T : I \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $\Omega = \{(x, y, p) \in \mathbb{R}^3 : x \in I\}$에서 $L = \frac{1}{2}\bigl(p^2 + T(x)\,y^2\bigr)$이라 하고 $G = \{(x, y) \in \mathbb{R}^2 : x \in I\}$로 둔다.

1. $\kappa : I \to \mathbb{R}$가 연속미분가능하다고 하자. $p(x, y) = \kappa(x)y$를 기울기 함수로 갖는 $G$ 위의 $L$의 장이 있는 것은 정확히 $\kappa' + \kappa^2 = T$일 때임을 보여라. 이때 $S$를 구하라.
2. $a < b$이고 $\varphi \in \mathsf{PC}^1[a, b]$이면
   $$
   \begin{aligned}
   &\int_a^b \bigl((\varphi')^2 + (1 + x^2)\varphi^2\bigr) \\
   &\quad \ge b\,\varphi(b)^2 - a\,\varphi(a)^2
   \end{aligned}
   $$
   임을 보이고, 등호가 성립하는 $\varphi$를 모두 구하라.
3. $\varphi \in \mathsf{PC}^1_0[a, b]$가 상수함수 $0$이 아니면
   $$
   \int_a^b \bigl((\varphi')^2 + x^2\varphi^2\bigr) > \int_a^b \varphi^2
   $$
   임을 보여라. $a$, $b$의 부호와 구간의 길이에는 제한이 없다.
:::

:::solution
**1.** $L_p = p$이므로 장의 두 등식은
$$
\begin{aligned}
\partial_1S &= \tfrac{1}{2}\bigl(\kappa^2y^2 + Ty^2\bigr) - \kappa^2y^2 \\
&= \tfrac{1}{2}(T - \kappa^2)\,y^2, \\
\partial_2S &= \kappa y
\end{aligned}
$$
이다. 이런 $S$가 있으면 [[field-of-extremals|극값곡선의 장]]의 (1)에 의해 $S$는 두 번 연속미분가능하므로 $\partial_2\partial_1S = \partial_1\partial_2S$이다. 곧 모든 $(x, y) \in G$에서 $(T - \kappa^2)y = \kappa'y$이고, $y = 1$을 넣으면 $\kappa' + \kappa^2 = T$이다.

거꾸로 $\kappa' + \kappa^2 = T$이면 $S(x, y) = \frac{1}{2}\kappa(x)y^2$은 연속미분가능하고 $\partial_1S = \frac{1}{2}\kappa'y^2 = \frac{1}{2}(T - \kappa^2)y^2$, $\partial_2S = \kappa y$이다. 다른 $S$는 두 편도함수가 이것과 같으므로 상수만큼만 다르다.

**2.** $I = \mathbb{R}$, $\kappa(x) = x$이면 $\kappa' + \kappa^2 = 1 + x^2$이므로 $T(x) = 1 + x^2$에서 $S = \frac{1}{2}xy^2$과 $p(x, y) = xy$가 장이다. $\mathcal{E}_L(x, y, p, q) = \frac{1}{2}(q - p)^2$이므로 극값곡선의 장의 (2)에 의해
$$
\begin{aligned}
\mathfrak{J}_L(\varphi) &= \tfrac{1}{2}b\,\varphi(b)^2 - \tfrac{1}{2}a\,\varphi(a)^2 \\
&\quad + \tfrac{1}{2}\int_a^b (\varphi' - x\varphi)^2
\end{aligned}
$$
이다. $2$를 곱하면 부등식이 나온다. 등호가 성립하는 것은 정확히 마지막 적분이 $0$일 때이고, [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 이것은 유한 개의 점을 빼고 $\varphi' = x\varphi$라는 것과 같다. 그러면 $\varphi e^{-x^2/2}$의 도함수가 유한 개의 점을 빼고 $0$이므로 같은 항목의 (6)에 의해 $\varphi = Ce^{x^2/2}$이다. 거꾸로 이 함수는 $\varphi' = x\varphi$를 만족한다.

**3.** $\kappa(x) = -x$이면 $\kappa' + \kappa^2 = x^2 - 1$이다. $T(x) = x^2 - 1$에서 2와 같이 하면 모든 $\varphi \in \mathsf{PC}^1[a, b]$에서
$$
\begin{aligned}
&\int_a^b \bigl((\varphi')^2 + (x^2 - 1)\varphi^2\bigr) \\
&\quad = -b\,\varphi(b)^2 + a\,\varphi(a)^2 \\
&\qquad + \int_a^b (\varphi' + x\varphi)^2
\end{aligned}
$$
이다. $\varphi(a) = \varphi(b) = 0$이면 오른쪽은 $\int_a^b (\varphi' + x\varphi)^2 \ge 0$이고, $0$이면 2와 같이 $\varphi = Ce^{-x^2/2}$이다. $\varphi(a) = 0$에서 $C = 0$이므로 $\varphi$가 상수함수 $0$이 아니면 양수이다.
:::

:::exercise[중심이 같은 반원의 장]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$에서 $L = \dfrac{\sqrt{1 + p^2}}{y}$라 하자.

1. $R > 0$이라 하고 $|x| < R$, $\alpha > R$에서 $Y(x, \alpha) = \sqrt{\alpha^2 - x^2}$으로 둔다. [[field-from-a-family|극값곡선의 족이 만드는 장]]을 $x_0 = 0$으로 써서 장 $(p, S)$를 구하라.
2. $G = \{(x, y) \in \mathbb{R}^2 : y > 0\}$ 전체에서 $r = \sqrt{x^2 + y^2}$으로 두면
   $$
   \begin{aligned}
   p(x, y) &= -\frac{x}{y}, \\
   S(x, y) &= \frac{1}{2}\ln\frac{r + x}{r - x}
   \end{aligned}
   $$
   가 $L$의 장임을 보여라.
3. $[-3, 3]$, $A = B = 4$의 변분 문제의 전역 최소와 최솟값을 구하고, 상수함수 $4$의 값과 견주어라.
:::

:::solution
**1.** $J = J_1 = \{x : |x| < R\}$, $I = \{\alpha : \alpha > R\}$로 두고 가정을 확인한다. $\alpha^2 - x^2 > 0$이므로 $Y$와 $Y_x = -\frac{x}{Y}$는 연속미분가능하고, $Y_\alpha = \frac{\alpha}{Y} > 0$이다. $Y(\cdot, \alpha)$를 따라
$$
1 + Y_x^2 = \frac{Y^2 + x^2}{Y^2} = \frac{\alpha^2}{Y^2}
$$
이므로
$$
\begin{aligned}
L_p &= \frac{Y_x}{Y\sqrt{1 + Y_x^2}} = -\frac{x}{\alpha Y}, \\
L_y &= -\frac{\sqrt{1 + Y_x^2}}{Y^2} = -\frac{\alpha}{Y^3}
\end{aligned}
$$
이다. $\frac{x}{Y}$의 도함수는 $\frac{Y - xY_x}{Y^2} = \frac{Y^2 + x^2}{Y^3} = \frac{\alpha^2}{Y^3}$이므로 $L_p$의 도함수는 $-\frac{\alpha}{Y^3} = L_y$이고, $Y(\cdot, \alpha)$는 극값곡선이다.

이 족이 덮는 집합은 $|x| < R$이고 $y > \sqrt{R^2 - x^2}$인 $(x, y)$ 전체이고 $\alpha(x, y) = r$이다. 따라서 $p(x, y) = Y_x = -\frac{x}{y}$이다. $Y_x(0, \alpha) = 0$이므로 $x_0 = 0$에서 $L_p = 0$이고 $g = 0$이다. 곡선을 따라 $L = \frac{\alpha}{Y^2} = \frac{\alpha}{\alpha^2 - t^2}$이므로
$$
\begin{aligned}
S(x, y) &= \int_0^x \frac{\alpha}{\alpha^2 - t^2}\,dt \\
&= \frac{1}{2}\ln\frac{\alpha + x}{\alpha - x}
\end{aligned}
$$
이고 $\alpha = r$를 넣는다.

**2.** $y > 0$이면 $|x| < r$이므로 $S$는 $G$에서 정해진다. $(x, y) \in G$이면 $|x| < R < r$인 $R > 0$이 있고, 그 $R$에 대한 1의 집합은 $(x, y)$를 품는 열린집합이다. 그 위에서 1의 장은 문제의 $p$, $S$를 제한한 것이고, 식에 $R$이 들어 있지 않다. 장의 조건인 연속미분가능과 두 등식은 점마다 그 둘레에서 확인하면 되므로 $(p, S)$는 $G$ 위의 장이다.

**3.** $\sqrt{3^2 + 4^2} = 5$이므로 $y_0(x) = \sqrt{25 - x^2}$은 허용함수이고, $y_0' = -\frac{x}{y_0} = p(x, y_0)$이므로 2의 장의 곡선이다. $L_{pp} = \frac{1}{y(1 + p^2)^{3/2}} > 0$이고 $\Omega_{x,y} = \mathbb{R}$이므로 [[weierstrass-excess-function|바이어슈트라스 초과함수]]의 (2)에 의해 $q \ne p$이면 초과함수가 양수이다. 허용함수의 그래프는 모두 $G$에 들므로 [[field-of-extremals|극값곡선의 장]]의 (4)의 (iii)에 의해 $y_0$은 엄격한 전역 최소이다. 최솟값은 (3)의 (i)에 의해
$$
\begin{aligned}
&S(3, 4) - S(-3, 4) \\
&\quad = \tfrac{1}{2}\ln\tfrac{8}{2} - \tfrac{1}{2}\ln\tfrac{2}{8} = \ln 4
\end{aligned}
$$
이고 약 $1.386$이다. 상수함수 $4$의 값은 $\frac{6}{4} = 1.5$로 더 크다.
:::

:::exercise[완전적분으로 포물선 얻기]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$에서 $L = \sqrt{y(1 + p^2)}$이라 하자.

1. $\Omega^* = \{(x, y, z) : y > 0,\ z^2 < y\}$이고 $H = -\sqrt{y - z^2}$임을 보여라.
2. $N = \{(x, y, \alpha) \in \mathbb{R}^3 : \alpha > 0,\ y > \alpha^2\}$에서
   $$
   S(x, y, \alpha) = \alpha x + \frac{2}{3}(y - \alpha^2)^{3/2}
   $$
   이 완전적분임을 보이고, $S_\alpha = \beta$에서 극값곡선을 구하라.
3. 2에서 얻는 것은 포물선의 오른쪽 반쪽뿐이다. $\alpha > 0$이고 $\beta$가 실수이면 포물선
   $$
   y(x) = \alpha^2 + \frac{(x - \beta)^2}{4\alpha^2}
   $$
   전체가 모든 닫힌구간에서 극값곡선이고, $L$의 극값곡선은 이것뿐임을 보여라.
:::

:::solution
**1.** $L_p = \frac{\sqrt{y}\,p}{\sqrt{1 + p^2}}$이고 $L_{pp} = \sqrt{y}\,(1 + p^2)^{-3/2} > 0$이며 $\Omega_{x,y} = \mathbb{R}$이다. $\frac{p}{\sqrt{1 + p^2}}$의 값은 정확히 $-1$과 $1$ 사이의 실수 전체이므로 $\Omega^*$는 $|z| < \sqrt{y}$인 점 전체이다. $z = L_p$이면
$$
y - z^2 = y - \frac{yp^2}{1 + p^2} = \frac{y}{1 + p^2}
$$
이고
$$
\begin{aligned}
H &= pL_p - L \\
&= \frac{\sqrt{y}\,(p^2 - 1 - p^2)}{\sqrt{1 + p^2}} = -\sqrt{y - z^2}
\end{aligned}
$$
이다.

**2.** $N$은 열린집합이고 $y - \alpha^2 > 0$이므로 $S$는 두 번 연속미분가능하다.
$$
S_x = \alpha, \quad S_y = \sqrt{y - \alpha^2}
$$
이고 $S_y^2 = y - \alpha^2 < y$이므로 $(x, y, S_y) \in \Omega^*$이며, $S_x + H(x, y, S_y) = \alpha - \sqrt{\alpha^2} = 0$이다. 또 $S_{y\alpha} = -\frac{\alpha}{\sqrt{y - \alpha^2}} \ne 0$이므로 완전적분이다.

$S_\alpha = x - 2\alpha\sqrt{y - \alpha^2} = \beta$를 풀면 $x > \beta$이고
$$
y = \alpha^2 + \frac{(x - \beta)^2}{4\alpha^2}
$$
이다. $a > \beta$이면 이 $y$는 $[a, b]$에서 연속이고 $y > \alpha^2$이므로 [[jacobi-complete-integral|완전적분과 극값곡선]]의 (1)에 의해 극값곡선이다.

**3.** $y' = \frac{x - \beta}{2\alpha^2}$이고
$$
1 + (y')^2 = 1 + \frac{(x - \beta)^2}{4\alpha^4} = \frac{y}{\alpha^2}
$$
이다. 따라서 포물선 전체에서 $L_p = \frac{\sqrt{y}\,y'}{\sqrt{y}/\alpha} = \alpha y' = \frac{x - \beta}{2\alpha}$이고 $L_y = \frac{\sqrt{1 + (y')^2}}{2\sqrt{y}} = \frac{1}{2\alpha}$이다. $L_p$의 도함수가 $L_y$이므로 극값곡선이다. 꼭짓점 $x = \beta$에서는 $y = \alpha^2$이라 점이 $N$의 밖에 있지만, 극값곡선은 그대로 이어진다.

$\tilde{y}$가 $[a, b]$ 위의 극값곡선이고 $A = \tilde{y}(a) > 0$, $m = \tilde{y}'(a)$라 하자. $\alpha = \sqrt{\frac{A}{1 + m^2}}$, $\beta = a - 2\alpha^2m$으로 두면 위의 포물선은 $a$에서 기울기가 $\frac{2\alpha^2m}{2\alpha^2} = m$이고 높이가 $\alpha^2 + \alpha^2m^2 = A$이다. [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 (5)의 (iii)에 의해 $\tilde{y}$는 이 포물선과 같다.
:::

:::exercise[그래프 위의 조건만으로는 모자란 예]
$\Omega = \mathbb{R}^3$, $L = \frac{1}{2}p^2 + yp^3$이고 $[0, 1]$, $A = B = 0$의 변분 문제에서 $y_0 = 0$을 생각한다.

1. $y_0$은 강한 르장드르 조건을 만족하는 극값곡선이고 켤레점이 없음을 보여라. 또 $y_0$은 바이어슈트라스 조건을 만족하며, $q \ne 0$이면 $\mathcal{E}_L(x, 0, 0, q) > 0$임을 보여라.
2. $0 < \varepsilon \le \frac{1}{2}$이고 $h = \frac{\varepsilon^2}{2}$이라 하자. $[0, 1 - h]$에서 $0$부터 $\varepsilon$까지 곧게 올라가고 $[1 - h, 1]$에서 $\varepsilon$부터 $0$까지 곧게 내려오는 함수를 $\varphi_\varepsilon$이라 할 때 $\mathfrak{J}_L(\varphi_\varepsilon) < 0$임을 보여라. $y_0$은 강한 극소인가? 약한 극소인가?
3. [[weierstrass-sufficient-condition|강한 극소의 충분조건]]의 (2)의 가정은 어디에서 깨지는가?
:::

:::solution
**1.** $L_y = p^3$과 $L_p = p + 3yp^2$은 $y = p = 0$에서 $0$이므로 $y_0$은 극값곡선이다. $L_{pp} = 1 + 6yp$, $L_{yp} = 3p^2$, $L_{yy} = 0$이므로 $P = 1$, $R = T = 0$이다. 야코비 방정식은 $u'' = 0$이고 $u(0) = 0$, $u'(0) = 1$인 해 $x$는 $0 < x \le 1$에서 양수이므로 켤레점이 없다. 또 $\mathcal{E}_L(x, 0, 0, q) = L(x, 0, q) = \frac{1}{2}q^2$이고, 이것은 $q \ne 0$이면 양수이다.

**2.** 올라가는 기울기는 $m = \frac{\varepsilon}{1 - h}$, 내려오는 기울기는 $-n$, $n = \frac{\varepsilon}{h} = \frac{2}{\varepsilon}$이다. 기울기가 상수 $q$인 도막에서 높이의 적분은 (길이)$\,\cdot\frac{\varepsilon}{2}$이므로
$$
\begin{aligned}
\mathfrak{J}_L(\varphi_\varepsilon) &= \tfrac{1}{2}m^2(1 - h) + \tfrac{1}{2}n^2h \\
&\quad + \tfrac{\varepsilon}{2}m^3(1 - h) - \tfrac{\varepsilon}{2}n^3h \\
&= \tfrac{1}{2}\bigl(m\varepsilon + n\varepsilon \\
&\qquad + m^2\varepsilon^2 - n^2\varepsilon^2\bigr) \\
&= \tfrac{1}{2}\bigl(m\varepsilon + m^2\varepsilon^2 - 2\bigr)
\end{aligned}
$$
이다. $m(1 - h) = \varepsilon$과 $nh = \varepsilon$, $n\varepsilon = 2$를 썼다. $\varepsilon \le \frac{1}{2}$이면 $h \le \frac{1}{8}$이고 $m\varepsilon \le \frac{8}{7}\varepsilon^2 \le \frac{2}{7}$이므로
$$
\begin{aligned}
\mathfrak{J}_L(\varphi_\varepsilon) &\le \frac{1}{2}\Bigl(\frac{2}{7} + \frac{4}{49} - 2\Bigr) \\
&= -\frac{40}{49} < 0
\end{aligned}
$$
이다. $0 \le \varphi_\varepsilon \le \varepsilon$이고 $\mathfrak{J}_L(y_0) = 0$이므로 $\varepsilon$을 줄이면 $y_0$은 강한 극소가 아님을 안다. 한편 1과 [[jacobi-sufficient-condition|야코비 충분조건]]의 (2)에 의해 $y_0$은 엄격한 약한 극소이다.

**3.** $\mathcal{E}_L(x, u, 0, q) = \frac{1}{2}q^2 + uq^3 = q^2\bigl(\frac{1}{2} + uq\bigr)$이다. $\rho > 0$이 무엇이든 $u = \frac{\rho}{2}$, $r = 0$, $q = -\frac{2}{\rho}$로 두면 $|u| < \rho$, $|r| < \rho$이지만
$$
\begin{aligned}
\mathcal{E}_L(x, u, 0, q) &= \frac{4}{\rho^2}\Bigl(\frac{1}{2} - 1\Bigr) \\
&= -\frac{2}{\rho^2} < 0
\end{aligned}
$$
이다. 곧 $y_0$의 그래프 위에서는 초과함수가 $q \ne 0$일 때마다 양수이지만, 그래프를 조금만 벗어나면 가파른 $q$에서 음수가 된다. 필요조건은 그래프 위만 보고, 충분조건은 그 둘레까지 보아야 한다.
:::
