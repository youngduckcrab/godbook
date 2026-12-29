---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[사이클로이드 호의 절반의 시간과 삼각함수의 부등식]
$g > 0$이고 $y_0$이 $r = 2$, $\theta_1 = \tfrac{2\pi}{3}$인 사이클로이드 호라 하자.

1. 끝점 $(l, B)$와 내려가는 시간 $T(y_0)$을 구하라. 같은 두 점을 잇는 선분에서 걸리는 시간과 견주어라.
2. 호를 따라 내려가는 점은 $T(y_0)$의 절반이 지났을 때 어느 깊이에 있는가?
3. 최단강하선의 정리를 써서 $0 < \theta < 2\pi$인 모든 $\theta$에서
   $$
   \begin{aligned}
   &\theta^2(1 - \cos\theta) \\
   &\ < 2(\theta - \sin\theta)^2 \\
   &\quad + 2(1 - \cos\theta)^2
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
먼저 $l > 0$, $B > 0$일 때 선분 $y(x) = \tfrac{B}{l}x$에서 걸리는 시간을 구한다. $m = \tfrac{B}{l}$로 두면 $0 < \alpha < \beta < l$에서
$$
\begin{aligned}
&\int_\alpha^\beta \sqrt{\frac{1 + m^2}{2gmx}}\,dx \\
&\quad = 2\bigl(\sqrt{\beta} - \sqrt{\alpha}\bigr)\sqrt{\frac{1 + m^2}{2gm}}
\end{aligned}
$$
이고, 그 상한은
$$
2\sqrt{\frac{(1 + m^2)\,l}{2gm}} = \sqrt{\frac{2(l^2 + B^2)}{gB}}
$$
이다. 이것을 식 (ㄱ)이라 하자.

**1.** $\cos\tfrac{2\pi}{3} = -\tfrac{1}{2}$, $\sin\tfrac{2\pi}{3} = \tfrac{\sqrt{3}}{2}$이므로
$$
\begin{aligned}
l &= 2\Bigl(\frac{2\pi}{3} - \frac{\sqrt{3}}{2}\Bigr) = \frac{4\pi}{3} - \sqrt{3}, \\
B &= 2\Bigl(1 + \frac{1}{2}\Bigr) = 3
\end{aligned}
$$
이다. [[brachistochrone|최단강하선]]의 (1)에 의해
$$
T(y_0) = \frac{2\pi}{3}\sqrt{\frac{2}{g}} \approx \frac{2.962}{\sqrt{g}}
$$
이다. $l \approx 2.457$이므로 선분에서는 (ㄱ)에 의해 $\sqrt{\tfrac{2(l^2 + 9)}{3g}} \approx \tfrac{3.166}{\sqrt{g}}$이 걸린다. 사이클로이드 쪽의 시간이 약 $6$퍼센트 짧다.

**2.** $0 < \theta < \theta_1$이고 $x_1 = r(\theta - \sin\theta)$라 하자. $y_0|_{[0, x_1]}$은 [[cycloid-through-two-points|두 점을 지나는 사이클로이드]]의 (1)에 의해 $r$, $\theta$의 사이클로이드 호이고, 그 호를 내려가는 시간은 최단강하선의 (1)에 의해 $\theta\sqrt{\tfrac{r}{g}}$이다. 곧 걸린 시간은 $\theta$에 비례한다. 따라서 절반의 시간이 지났을 때 $\theta = \tfrac{\pi}{3}$이고 깊이는
$$
2\Bigl(1 - \cos\frac{\pi}{3}\Bigr) = 1
$$
이다. 끝점의 깊이 $3$의 삼분의 일이다.

**3.** $0 < \theta < 2\pi$라 하고 $r = 1$, $l = \theta - \sin\theta$, $B = 1 - \cos\theta$로 두면 $l > 0$, $B > 0$이다. $r = 1$, $\theta$의 사이클로이드 호 $y_0$은 $(l, B)$에서 끝난다. $y_0$은 $0$에서 미분가능하지 않으므로(두 점을 지나는 사이클로이드의 (1)의 (iii)) 선분이 아니다. 선분은 최단강하선의 $\mathscr{Y}$에 들므로 그 (2)에 의해 $T(y_0)$은 선분의 시간보다 작다. (ㄱ)과 최단강하선의 (1)을 제곱해 견주면
$$
\frac{\theta^2}{g} < \frac{2(l^2 + B^2)}{gB}
$$
이다. 양변에 $gB > 0$을 곱하고 $l$과 $B$의 식을 넣으면 구하는 부등식이다. $\theta = 2\pi$이면 $B = 0$이라 이 논증을 쓸 수 없다. 실제로 이때 왼쪽은 $0$이고 오른쪽은 $8\pi^2$이어서 부등식은 그대로 성립한다.
:::

:::exercise[어디서 놓아도 같은 시간에 바닥에 닿는 호]
$r > 0$, $g > 0$이고 사이클로이드 호 $x = r(\theta - \sin\theta)$, $y = r(1 - \cos\theta)$ ($0 \le \theta \le \pi$)를 생각하자. $y$는 아래로 잰 깊이이다. $0 \le \theta_0 < \pi$인 자리에 점을 가만히 놓으면, 매개변수가 $\theta$인 자리에서 점의 속력은 $\sqrt{2g(y(\theta) - y(\theta_0))}$이다. 바닥 $\theta = \pi$에 닿을 때까지 걸리는 시간을
$$
\begin{aligned}
&\tau(\theta_0) = \sup\Bigl\{ \\
&\ \int_\alpha^\pi \frac{\sqrt{x'(\theta)^2 + y'(\theta)^2}}{\sqrt{2g(y(\theta) - y(\theta_0))}}\,d\theta : \\
&\quad \theta_0 < \alpha < \pi\Bigr\}
\end{aligned}
$$
로 정한다.

1. $\tau(\theta_0) = \pi\sqrt{\tfrac{r}{g}}$로 $\theta_0$에 무관함을 보여라.
2. 선분 $y = mx$ ($m > 0$)를 따라 $(0, 0)$에서 가만히 놓은 점이 $(l, ml)$에 닿을 때까지 걸리는 시간은 $l$에 따라 달라짐을 확인하라.
:::

:::solution
**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $1 - \cos\theta = 2\bigl(\sin\tfrac{\theta}{2}\bigr)^2$이고 $1 + \cos\theta = 2\bigl(\cos\tfrac{\theta}{2}\bigr)^2$이다. $0 \le \theta \le \pi$에서 $\sin\tfrac{\theta}{2} \ge 0$이므로
$$
\begin{aligned}
&\sqrt{x'(\theta)^2 + y'(\theta)^2} \\
&\quad = r\sqrt{(1 - \cos\theta)^2 + (\sin\theta)^2} \\
&\quad = r\sqrt{2(1 - \cos\theta)} = 2r\sin\frac{\theta}{2}
\end{aligned}
$$
이다. $\kappa = \cos\tfrac{\theta_0}{2}$로 두면 $\theta_0 < \pi$이므로 $\kappa > 0$이고
$$
\begin{aligned}
y(\theta) - y(\theta_0) &= r(\cos\theta_0 - \cos\theta) \\
&= 2r\Bigl(\kappa^2 - \bigl(\cos\tfrac{\theta}{2}\bigr)^2\Bigr)
\end{aligned}
$$
이다. $u(\theta) = \tfrac{1}{\kappa}\cos\tfrac{\theta}{2}$로 두자. $\theta_0 < \theta \le \pi$이면 [[inverse-cosine|아크코사인]]의 (1)의 (i)에 의해 $0 \le u(\theta) < 1$이고, $u'(\theta) = -\tfrac{1}{2\kappa}\sin\tfrac{\theta}{2}$이다. 피적분함수는
$$
\begin{aligned}
&\frac{2r\sin\frac{\theta}{2}}{2\sqrt{gr}\,\kappa\sqrt{1 - u(\theta)^2}} \\
&\quad = 2\sqrt{\frac{r}{g}} \cdot \frac{-u'(\theta)}{\sqrt{1 - u(\theta)^2}}
\end{aligned}
$$
이다. 아크코사인의 (6)의 (i)에 의해 이것은 $2\sqrt{\tfrac{r}{g}}\arccos u(\theta)$의 도함수이다. $u(\pi) = 0$이고 $\arccos 0 = \tfrac{\pi}{2}$이므로
$$
\begin{aligned}
&\int_\alpha^\pi \frac{\sqrt{x'(\theta)^2 + y'(\theta)^2}}{\sqrt{2g(y(\theta) - y(\theta_0))}}\,d\theta \\
&\quad = \sqrt{\frac{r}{g}}\,\bigl(\pi - 2\arccos u(\alpha)\bigr)
\end{aligned}
$$
이다. $\arccos u(\alpha) \ge 0$이므로 이 값은 $\pi\sqrt{\tfrac{r}{g}}$ 이하이다. $\alpha$가 $\theta_0$으로 가면 $u(\alpha)$는 $u(\theta_0) = 1$로 가고, $\arccos$는 연속이므로 $\arccos u(\alpha)$는 $\arccos 1 = 0$으로 간다. 따라서 상한은 $\pi\sqrt{\tfrac{r}{g}}$이다.

$\theta_0 = 0$이면 이것은 [[brachistochrone|최단강하선]]의 (1)에 $\theta_1 = \pi$를 넣은 값과 같다.

**2.** $\int_\alpha^\beta \sqrt{\tfrac{1 + m^2}{2gmx}}\,dx = 2(\sqrt{\beta} - \sqrt{\alpha})\sqrt{\tfrac{1 + m^2}{2gm}}$이므로 $0 < \alpha < \beta < l$에서의 상한은 $\sqrt{\tfrac{2(1 + m^2)\,l}{gm}}$이다. $l$이 네 배가 되면 시간은 두 배가 된다. 선분에서는 멀리서 놓은 점이 늦게 닿지만, 사이클로이드에서는 멀리서 놓은 점일수록 처음이 가팔라 꼭 그만큼 빨라진다.
:::

:::exercise[모든 현수선이 닿는 두 반직선]
$s_0$과 $\rho_0$은 [[catenaries-through-two-points|두 점을 지나는 현수선]]의 (5)의 것이고, $c > 0$에 대하여 $K_c(x) = c\cosh\tfrac{x}{c}$ ($x \in \mathbb{R}$)로 두자.

1. 모든 $x$에서 $K_c(x) \ge \tfrac{|x|}{\rho_0}$이고, 등호가 성립하는 것은 정확히 $|x| = cs_0$일 때임을 보여라.
2. $x > 0$일 때 $K_c$의 그래프의 $x$에서의 접선이 원점을 지나는 것은 정확히 $x = cs_0$일 때임을 보여라.
3. $X > 0$, $Y > 0$이라 하자. $(X, Y)$를 지나는 $K_c$의 개수를 $\tfrac{X}{Y}$에 따라 구하라. $X = 0$이면 몇 개인가?
:::

:::solution
$\cosh$는 짝함수이므로 $s = \tfrac{|x|}{c}$로 두면 $K_c(x) = c\cosh s$이고 $|x| = cs$이다.

**1.** $s = 0$이면 $K_c(0) = c > 0$이므로 부등식은 $>$로 성립한다. $s > 0$이면 두 점을 지나는 현수선의 (5)의 (i)에 의해 $\tfrac{s}{\cosh s}$는 $s = s_0$에서만 최댓값 $\rho_0$을 갖는다. 따라서 $\tfrac{s}{\cosh s} \le \rho_0$, 곧
$$
K_c(x) = c\cosh s \ge \frac{cs}{\rho_0} = \frac{|x|}{\rho_0}
$$
이고, 등호는 정확히 $s = s_0$, 곧 $|x| = cs_0$일 때 성립한다.

**2.** 접선이 원점을 지나는 것은 정확히 $K_c(x) = xK_c'(x)$일 때이다. $K_c'(x) = \sinh\tfrac{x}{c}$이므로 이 식은 $c\cosh s = cs\sinh s$, 곧 $s\sinh s = \cosh s$이다. 그 항목의 (5)의 (i)에 의해 이것을 만족하는 $s > 0$은 $s_0$뿐이다. 1의 등호와 함께 보면, 이 접선은 기울기가 $\sinh s_0 = \tfrac{\cosh s_0}{s_0} = \tfrac{1}{\rho_0}$인 직선이다. 그러므로 $c$가 무엇이든 $K_c$의 그래프는 두 반직선 $y = \tfrac{|x|}{\rho_0}$에 $|x| = cs_0$인 두 점에서 접하고, 다른 점에서는 그 위에 있다.

**3.** $s = \tfrac{X}{c}$로 두면 $c > 0$과 $s > 0$은 하나씩 대응하고, $K_c(X) = Y$는 $\tfrac{X}{s}\cosh s = Y$, 곧
$$
\frac{s}{\cosh s} = \frac{X}{Y}
$$
와 같다. 이 $s$의 개수는 $R = Y$, $h = X$인 그 항목의 (5)의 (ii)가 세는 수이다. 따라서 $\tfrac{X}{Y} < \rho_0$이면 $2$개, $\tfrac{X}{Y} = \rho_0$이면 $1$개, $\tfrac{X}{Y} > \rho_0$이면 $0$개이다. $X = 0$이면 $K_c(0) = c$이므로 $c = Y$인 $1$개이다. 세로축 위의 점은 두 반직선 사이에 있지만 한 번만 지난다. $s > s_0$ 쪽의 $c$가 $X$를 $0$으로 보낼 때 $0$으로 가 버리기 때문이다.
:::

:::exercise[깊은 현수선의 값]
$R > 0$, $h > 0$이고 $\tfrac{h}{R} < \rho_0$이라 하자. $\mathscr{Y}$와 $I$는 [[minimal-surface-of-revolution|최소 회전면]]의 것이고, $\tfrac{s_1}{\cosh s_1} = \tfrac{s_2}{\cosh s_2} = \tfrac{h}{R}$, $0 < s_1 < s_0 < s_2$이다. $i = 1, 2$에서 $c_i = \tfrac{h}{s_i}$, $y_i(x) = c_i\cosh\tfrac{x}{c_i}$로 두면 $y_1$은 얕은 현수선이고 $y_2$는 깊은 현수선이다. $s > 0$에서
$$
\begin{aligned}
k(s) &= \frac{s}{\cosh s}, \\
F(s) &= \frac{s + \sinh s\cosh s}{(\cosh s)^2}
\end{aligned}
$$
로 정하자.

1. $I(y_i) = R^2F(s_i)$이고 $F'(s) = \dfrac{2k'(s)}{\cosh s}$임을 보여라.
2. $h$와 $R$이 무엇이든 $I(y_2) > R^2$임을 보여라.
3. $I(y_1) < I(y_2)$임을 보여라. 최소 회전면의 정리를 인용하지 말고 1에서 이끌어 내라.
:::

:::solution
**1.** $y_i' = \sinh\tfrac{x}{c_i}$이고 $1 + (\sinh t)^2 = (\cosh t)^2$이므로 $y_i\sqrt{1 + (y_i')^2} = c_i\bigl(\cosh\tfrac{x}{c_i}\bigr)^2$이다. $(t + \sinh t\cosh t)' = 1 + (\cosh t)^2 + (\sinh t)^2 = 2(\cosh t)^2$이므로
$$
\begin{aligned}
I(y_i) &= \int_{-h}^{h} c_i\Bigl(\cosh\frac{x}{c_i}\Bigr)^2 dx \\
&= c_i^2(s_i + \sinh s_i\cosh s_i)
\end{aligned}
$$
이다. $R = y_i(h) = c_i\cosh s_i$이므로 $c_i^2 = \tfrac{R^2}{(\cosh s_i)^2}$이고 $I(y_i) = R^2F(s_i)$이다.

$F(s) = \dfrac{s}{(\cosh s)^2} + \tanh s$이고 $\tanh' = \tfrac{1}{\cosh^2}$이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3))
$$
\begin{aligned}
F'(s) &= \frac{2}{(\cosh s)^2} - \frac{2s\sinh s}{(\cosh s)^3} \\
&= \frac{2}{\cosh s} \cdot \frac{\cosh s - s\sinh s}{(\cosh s)^2} \\
&= \frac{2k'(s)}{\cosh s}
\end{aligned}
$$
이다.

**2.** [[catenaries-through-two-points|두 점을 지나는 현수선]]의 (5)의 (i)에 의해 $k'(s) = 0$인 $s > 0$은 $s_0$뿐이고 $k$는 $s \ge s_0$에서 순감소이다. 따라서 $s > s_0$이면 $k'(s) < 0$이고, 1에 의해 $F'(s) < 0$이다. 곧 $F$는 $s > s_0$에서 순감소이다. $t > s_2 + 1$이면
$$
F(s_2) > F(s_2 + 1) > F(t) > \tanh t
$$
이다. $\tanh$는 $\mathbb{R}$에서 $(-1, 1)$로의 전단사이고 순증가이므로(쌍곡탄젠트와 역쌍곡함수의 (3)) $t$를 크게 하면 $\tanh t$는 $1$에 얼마든지 가까워진다. 그러므로 $F(s_2 + 1) \ge 1$이고 $F(s_2) > 1$이다. 1에 의해 $I(y_2) > R^2$이다.

**3.** $s > 0$에서
$$
D(s) = F(s) - \frac{2}{\cosh s_0}\,k(s)
$$
로 두면
$$
D'(s) = 2k'(s)\Bigl(\frac{1}{\cosh s} - \frac{1}{\cosh s_0}\Bigr)
$$
이다. $k$는 $[0, s_0]$에서 순증가이고 $k'$은 $0 < s < s_0$에서 $0$이 되지 않으므로, $0 < s < s_0$이면 $k'(s) > 0$이고 $\cosh s < \cosh s_0$이므로(쌍곡탄젠트와 역쌍곡함수의 (1)) $D'(s) > 0$이다. $s > s_0$이면 $k'(s) < 0$이고 $\cosh s > \cosh s_0$이므로 이때도 $D'(s) > 0$이다. $D$는 연속이므로 $[s_1, s_0]$과 $[s_0, s_2]$에서 저마다 순증가이고 $D(s_1) < D(s_0) < D(s_2)$이다. $k(s_1) = k(s_2) = \tfrac{h}{R}$이므로 $D(s_1) < D(s_2)$는 $F(s_1) < F(s_2)$와 같다. 1에 의해 $I(y_1) < I(y_2)$이다.

따라서 깊은 현수선은 어느 경우에도 얕은 현수선에 지고, 두 원판에 해당하는 값 $R^2$에도 진다.
:::

:::exercise[두 끝의 높이가 다른 사슬 계산하기]
[[hanging-chain|매달린 사슬]]의 문제에서 $d = \ln 6$, $e = \tfrac{5}{12}$, $\Lambda = \tfrac{25}{12}$라 하자.

1. $\Lambda > \sqrt{d^2 + e^2}$임을 확인하고 $t$와 $c$를 구하라.
2. 현수선 $Y(x) = c\cosh\tfrac{x - x_0}{c} + k$의 $x_0$과 $k$를 구하고, 사슬의 가장 낮은 점을 구하라.
3. $V$의 최솟값과 사슬의 무게중심의 높이 $\tfrac{V}{\Lambda}$를 구하라.
:::

:::solution
**1.** $\Lambda^2 - e^2 = \tfrac{625 - 25}{144} = \tfrac{25}{6}$이므로 $\sqrt{\Lambda^2 - e^2} = \tfrac{5}{\sqrt{6}} \approx 2.041$이다. $d = \ln 6 \approx 1.792$는 이보다 작으므로 $\Lambda^2 > d^2 + e^2$이다.

$t$는 $\sinh t = \tfrac{5}{\sqrt{6}\,\ln 6}\,t$인 양수이다. $t = \tfrac{1}{2}\ln 6$을 넣으면 $\exp(t) = \sqrt{6}$이므로
$$
\begin{aligned}
\sinh t &= \frac{1}{2}\Bigl(\sqrt{6} - \frac{1}{\sqrt{6}}\Bigr) = \frac{5}{2\sqrt{6}} \\
&= \frac{5}{\sqrt{6}\,\ln 6} \cdot \frac{\ln 6}{2}
\end{aligned}
$$
로 성립한다. 매달린 사슬의 (1)에 의해 이런 $t$는 하나뿐이므로 $t = \tfrac{1}{2}\ln 6$이고 $c = \tfrac{d}{2t} = 1$이다.

**2.** 매달린 사슬의 (2)에 의해 조건을 만족하는 $Y$는 하나뿐이므로 하나를 찾으면 된다. $c = 1$이고 그래프의 길이는 $\int_0^d \cosh(x - x_0)\,dx = \sinh(d - x_0) + \sinh x_0$이다. $x_0 = \ln 2$로 두면 $d - x_0 = \ln 3$이고
$$
\begin{aligned}
\sinh(\ln 2) &= \tfrac{3}{4}, & \cosh(\ln 2) &= \tfrac{5}{4}, \\
\sinh(\ln 3) &= \tfrac{4}{3}, & \cosh(\ln 3) &= \tfrac{5}{3}
\end{aligned}
$$
이다. 길이는 $\tfrac{3}{4} + \tfrac{4}{3} = \tfrac{25}{12} = \Lambda$이고, $k = -\tfrac{5}{4}$로 두면 $Y(0) = 0$, $Y(d) = \tfrac{5}{3} - \tfrac{5}{4} = \tfrac{5}{12} = e$이다. 따라서 $x_0 = \ln 2$, $k = -\tfrac{5}{4}$이다. $0 < \ln 2 < \ln 6$이므로 가장 낮은 점은 $x = \ln 2$에 있고 그 높이는 $1 - \tfrac{5}{4} = -\tfrac{1}{4}$이다.

**3.** 매달린 사슬의 (2)의 $s_1 = \sinh(\ln 2) = \tfrac{3}{4}$이고 $\bar{y}(s) = \sqrt{1 + (s - s_1)^2} - \tfrac{5}{4}$이다. $\sinh$로 치환하면 $\sqrt{1 + v^2}$의 부정적분은 $\tfrac{1}{2}\bigl(v\sqrt{1 + v^2} + \operatorname{arsinh} v\bigr)$이다. $s - s_1$은 $-\tfrac{3}{4} = \sinh(-\ln 2)$에서 $\tfrac{4}{3} = \sinh(\ln 3)$까지 움직이므로
$$
\begin{aligned}
&\int_0^\Lambda \sqrt{1 + (s - s_1)^2}\,ds \\
&\quad = \frac{1}{2}\Bigl(\frac{4}{3} \cdot \frac{5}{3} + \ln 3 \\
&\qquad\quad + \frac{3}{4} \cdot \frac{5}{4} + \ln 2\Bigr) \\
&\quad = \frac{455}{288} + \frac{1}{2}\ln 6
\end{aligned}
$$
이다. 매달린 사슬의 (3)에 의해 최솟값은 $V(\bar{x}, \bar{y})$이고
$$
\begin{aligned}
V(\bar{x}, \bar{y}) &= \frac{455}{288} + \frac{1}{2}\ln 6 - \frac{5}{4} \cdot \frac{25}{12} \\
&= \frac{1}{2}\ln 6 - \frac{295}{288} \\
&\approx -0.1284
\end{aligned}
$$
이다. 무게중심의 높이는 $\tfrac{12}{25}V \approx -0.0616$이다. 이 길이의 다른 어떤 사슬도 무게중심이 이보다 낮지 않다.
:::

:::exercise[원기둥을 감는 가장 싼 곡선]
$r > 0$이고 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$, $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$이 원기둥이라 하자. $h$, $\varphi$가 실수이고 $\mathscr{C}_\varphi$를 $c(0) = (0, 0)$, $c(1) = (h, \varphi)$인 조각마다 연속미분가능한 곡선 $c : [0, 1] \to \mathbb{R}^2$ 전체의 집합이라 하자.

1. $\mathscr{C}_\varphi$에서 에너지를 가장 작게 하는 곡선이 하나뿐임을 보이고, 그 곡선과 최솟값을 구하라.
2. $\mathscr{C}_\varphi$에서 $\mathbf{x} \circ c$의 길이의 최솟값을 구하라. $(h, \varphi) \ne (0, 0)$이면 길이를 가장 작게 하는 곡선은 하나뿐인가?
3. $h > 0$이라 하자. $\mathscr{C}_0$과 $\mathscr{C}_{2\pi}$의 곡선은 모두 공간의 같은 두 점을 잇는다. 두 최소 길이를 견주고, $\mathscr{C}_{2\pi}$에서 가장 짧은 곡선이 공간의 두 점을 잇는 원기둥 위의 가장 짧은 곡선이 아닌 까닭을 말하라.
:::

:::solution
$\partial_1\mathbf{x} = (0, 0, 1)$이고 $\partial_2\mathbf{x} = (-r\sin p_2,\ r\cos p_2,\ 0)$이므로 $E_{\mathbf{x}} = 1$, $F_{\mathbf{x}} = 0$, $G_{\mathbf{x}} = r^2$이다. [[geodesics-as-extremals|극값곡선으로 본 측지선]]의 라그랑지언은 $L(t, u, p) = \tfrac{1}{2}(p_1^2 + r^2p_2^2)$이다.

**1.** $c \in \mathscr{C}_\varphi$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)과 (6)에 의해
$$
\begin{aligned}
\mathfrak{J}_L(c) &= \frac{1}{2}\int_0^1 (c_1')^2 + \frac{r^2}{2}\int_0^1 (c_2')^2 \\
&\ge \frac{1}{2}h^2 + \frac{r^2}{2}\varphi^2
\end{aligned}
$$
이다. 등호가 성립하는 것은 정확히 $c_1'$과 $c_2'$이 유한 개의 점을 빼고 저마다 상수일 때이고, 끝점의 값에서 그 곡선은 $c_*(t) = (th, t\varphi)$ 하나이다. 최솟값은 $\tfrac{1}{2}(h^2 + r^2\varphi^2)$이다.

**2.** $c_*$는 에너지를 가장 작게 하므로 극값곡선으로 본 측지선의 (3)에 의해 길이도 가장 작게 한다. $\mathbf{x} \circ c_*$의 속력은 $\sqrt{h^2 + r^2\varphi^2}$으로 일정하므로 길이의 최솟값도 $\sqrt{h^2 + r^2\varphi^2}$이다. $(h, \varphi) \ne (0, 0)$이면 길이를 가장 작게 하는 곡선은 하나가 아니다. $c(t) = (t^2h, t^2\varphi)$는 $\mathscr{C}_\varphi$에 들고 $c_*$와 다르지만, 속력이 $2t\sqrt{h^2 + r^2\varphi^2}$이므로 길이가 같다. 그 에너지는
$$
\begin{aligned}
&\frac{1}{2}\int_0^1 4t^2(h^2 + r^2\varphi^2)\,dt \\
&\quad = \frac{2}{3}(h^2 + r^2\varphi^2)
\end{aligned}
$$
로 더 크다. 에너지는 같은 길을 고르게 달리는 곡선 하나를 골라낸다.

**3.** $\mathbf{x}(h, 0) = \mathbf{x}(h, 2\pi) = (r, 0, h)$이므로 두 집합의 곡선은 모두 $(r, 0, 0)$과 $(r, 0, h)$를 잇는다. 2에 의해 최소 길이는 $\mathscr{C}_0$에서 $h$, $\mathscr{C}_{2\pi}$에서 $\sqrt{h^2 + 4\pi^2r^2}$이고 앞의 것이 더 작다. $\mathscr{C}_{2\pi}$의 최소는 원기둥을 한 바퀴 감는 나선이고, $\mathscr{C}_0$의 최소는 곧은 선분이다. $\mathscr{C}_{2\pi}$에서는 매개변수 평면의 끝점을 $(h, 2\pi)$로 정해 두었으므로 감지 않는 곡선은 처음부터 견주는 대상이 아니다. 극값곡선으로 본 측지선의 (3)은 매개변수 평면의 두 끝점을 정하고 견주는 정리이다.
:::
