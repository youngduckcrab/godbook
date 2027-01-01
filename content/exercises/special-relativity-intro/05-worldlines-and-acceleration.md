---
written_by: Claude
status: reviewed
sources:
  - ref: zakamska-special-relativity
    loc: "4.3절 Problem 4.4 와 풀이 (p.42–43) — 문제 '빨리 다닌 쪽이 더 늙는 경우'의 1과 같은 발상(길의 모양과 상관없이 빠르기만으로 정해지는 고유시간)"
added: 2027-01-01
---

:::exercise[세 조각으로 꺾인 길]
$n = 2$이고
$$
\begin{aligned}
d_1 &= (5, 3, 0), \\
d_2 &= (13, 0, 12), \\
d_3 &= (13, -3, -12)
\end{aligned}
$$
라 하자. $0$에서 출발해 차례로 $d_1$, $d_2$, $d_3$만큼 곧게 나아가는 길을 생각한다.

1. 이 길의 고유시간을 구하고, 조각의 순서를 바꾸어도 고유시간이 같음을 보여라.
2. 이웃한 두 조각을 곧은 길 하나로 바꾸는 방법은 둘이다. 어느 쪽의 고유시간이 더 긴가?
3. 같은 두 끝점을 잇는 길의 고유시간 가운데 가장 긴 것을 구하여라.
:::

:::solution
**1.** $d$가 미래 시간꼴 벡터이고 $x$가 점일 때 $[0, 1]$에서의 값이 $x + \lambda d$인 곡선은 도함수가 늘 $d$인 시간꼴 세계선이고, 그 고유시간은 $\int_0^1 |d|_\eta\,d\lambda = |d|_\eta$이다. 여기서
$$
\begin{aligned}
|d_1|_\eta &= \sqrt{25 - 9} = 4, \\
|d_2|_\eta &= \sqrt{169 - 144} = 5, \\
|d_3|_\eta &= \sqrt{169 - 9 - 144} = 4
\end{aligned}
$$
이고 세 벡터의 시간 성분은 양수이므로 모두 미래 시간꼴 벡터이다. [[proper-time|시간꼴 세계선과 고유시간]]의 (7)에 의해 꺾인 길의 고유시간은 세 조각의 고유시간의 합 $4 + 5 + 4 = 13$이다. 순서를 바꾸면 더하는 차례만 바뀌므로 합은 같다. 끝점 $d_1 + d_2 + d_3$도 같다.

**2.** 처음 두 조각을 이으면 그 변위는 $d_1 + d_2 = (18, 3, 12)$이고
$$
\begin{aligned}
|d_1 + d_2|_\eta &= \sqrt{324 - 9 - 144} \\
&= \sqrt{171}
\end{aligned}
$$
이므로 고유시간은 $\sqrt{171} + 4$이다. 뒤의 두 조각을 이으면 $d_2 + d_3 = (26, -3, 0)$이고
$$
|d_2 + d_3|_\eta = \sqrt{676 - 9} = \sqrt{667}
$$
이므로 고유시간은 $4 + \sqrt{667}$이다. $171 < 667$이므로 뒤의 두 조각을 잇는 쪽이 길다. $d_2$와 $d_3$은 공간에서 거의 반대쪽으로 가는 두 조각이어서, 꺾인 곳을 없앨 때 얻는 시간이 크다.

**3.** 두 끝점의 차는 $d_1 + d_2 + d_3 = (31, 0, 0)$이다. [[twin-paradox|쌍둥이 문제]]의 (2)에 의해 고유시간은 $31$ 이하이고, 선분을 따라가면 $31$이다. 가장 긴 것은 $31$이다. 실제로 $13 < 4 + \sqrt{667} < 4 + 26 < 31$이다.
:::

:::exercise[빨리 다닌 쪽이 더 늙는 경우]
두 사람이 같은 점에서 출발해 표준 관찰자의 시각으로 $20$ 뒤에 다시 만난다. 첫째 사람은 늘 빠르기 $\frac35$으로 움직였다. 둘째 사람은 시간 $2$ 동안 빠르기 $\frac45$로 곧게 나아가고, 같은 빠르기로 시간 $2$ 동안 곧게 되돌아온 뒤 나머지 시간에는 멈추어 있었다.

1. 다시 만날 때까지 두 사람의 고유시간을 구하여라. 첫째 사람이 다닌 길의 모양은 알 필요가 없음도 밝혀라.
2. 어느 때에는 둘째 사람이 더 빨랐다. 누가 더 늙었는가?
3. $T > 0$이고 $\mathbf{x}, \mathbf{y} : [0, T] \to \mathbb{R}^n$이 빠르기가 늘 $1$보다 작은 연속미분가능한 곡선이며, 모든 $t$에서 $\lVert \mathbf{x}'(t) \rVert \le \lVert \mathbf{y}'(t) \rVert$라 하자. $\mathbf{x}$를 따라 흐른 고유시간이 $\mathbf{y}$를 따라 흐른 고유시간 이상임을 보여라.
:::

:::solution
**1.** [[proper-time|시간꼴 세계선과 고유시간]]의 (2)의 (ii)에 의해 시각으로 매긴 세계선의 고유시간은 $\sqrt{1 - \lVert \mathbf{x}'(t) \rVert^2}$의 적분이다. 이 식에는 빠르기만 나온다. 첫째 사람의 피적분함수는 늘 $\sqrt{1 - \frac{9}{25}} = \frac45$이므로 고유시간은 $20 \cdot \frac45 = 16$이다. 길이 몇 번 꺾여 있어도 같은 항목의 (7)에 의해 조각마다 더하면 되므로 값은 같다.

둘째 사람은 움직이는 시간 $4$ 동안 피적분함수가 $\frac35$이고 멈춘 시간 $16$ 동안 $1$이다. 고유시간은
$$
4 \cdot \tfrac35 + 16 = \tfrac{92}{5}
$$
이다.

**2.** $\frac{92}{5} = 18.4 > 16$이므로 둘째 사람이 더 늙었다. 어느 순간에 더 빨랐는지가 아니라, 만날 때까지 모은 $\sqrt{1 - \lVert \mathbf{x}' \rVert^2}$의 적분이 나이를 정한다.

**3.** 모든 $t$에서 $0 \le \lVert \mathbf{x}'(t) \rVert^2 \le \lVert \mathbf{y}'(t) \rVert^2 < 1$이므로
$$
\begin{aligned}
&\sqrt{1 - \lVert \mathbf{y}'(t) \rVert^2} \\
&\quad \le \sqrt{1 - \lVert \mathbf{x}'(t) \rVert^2}
\end{aligned}
$$
이다. 두 함수는 연속이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해 $[0, T]$에서의 적분도 같은 순서이다. 시간꼴 세계선과 고유시간의 (2)의 (ii)에 의해 두 적분은 차례로 $\mathbf{y}$와 $\mathbf{x}$를 따라 흐른 고유시간이다. 두 곡선의 끝점이 같을 필요는 없다.
:::

:::exercise[고유시간이 모두 2 보다 작은 운동]
$n = 1$이고 $-\frac{\pi}{2} < t < \frac{\pi}{2}$에서 $x(t) = 1 - \cos t$라 하자. 세계선 $(t, x(t))$를 생각한다.

1. 이것이 시간꼴 세계선임을 보이고, $t = 0$에서 $0$이 되도록 고유시간 $\tau$를 잡아 $\tau$를 $t$의 식으로 나타내어라.
2. 부호 있는 신속도 $\theta$와 부호 있는 고유가속도 $\beta$를 $\tau$의 식으로 나타내어라.
3. 이 세계선의 두 점 사이에 흐르는 고유시간은 늘 $2$보다 작고, 고유가속도는 유계가 아님을 보여라.
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $x'(t) = \sin t$이다. $\cos$는 짝함수이고 [[inverse-cosine|아크코사인]]의 (1)에 의해 $[0, \pi]$에서 순감소이며 $\cos\frac{\pi}{2} = 0$이므로, $|t| < \frac{\pi}{2}$이면 $\cos t > 0$이다. 그래서 $(\sin t)^2 = 1 - (\cos t)^2 < 1$이고, [[proper-time|시간꼴 세계선과 고유시간]]의 (2)의 (ii)에 의해 $(t, x(t))$는 시간꼴 세계선이다. 피적분함수는 $\sqrt{1 - (\sin t)^2} = \cos t$이므로
$$
\tau = \int_0^t \cos = \sin t
$$
이다. $\tau$의 범위는 열린구간 $(-1, 1)$이다.

**2.** 시각으로 잰 속도는 $v = \sin t = \tau$이다. 4-속도는 $(\cosh\theta, \sinh\theta)$이므로 $\tanh\theta = v$이고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (4)에 의해
$$
\theta(\tau) = \operatorname{artanh} \tau
$$
이다. $x$는 두 번 연속미분가능하므로 고유시간으로 매긴 세계선도 그렇다(시간꼴 세계선과 고유시간의 (4)의 (i)). [[motion-from-acceleration|가속도계로 정하는 운동]]의 (1)에 의해
$$
\beta(\tau) = \theta'(\tau) = \frac{1}{1 - \tau^2}
$$
이다. 다른 길로도 확인된다. 로런츠 인자는 $\gamma = 1/\cos t$이고 $x''(t) = \cos t$이므로 [[four-acceleration|4-가속도와 고유가속도]]의 (4)에 의해 고유가속도는
$$
\gamma^3\,|x''(t)| = \frac{1}{(\cos t)^2} = \frac{1}{1 - \tau^2}
$$
이다.

**3.** 두 점의 $\tau$의 값을 $\tau_1 < \tau_2$라 하면 둘 다 $(-1, 1)$에 있으므로 $\tau_2 - \tau_1 < 2$이다. 한편 $c > 1$인 실수 $c$가 무엇이든 $\tau = \sqrt{1 - 1/c}$에서 $\beta(\tau) = c$이다. 그러므로 고유가속도 $|\beta|$는 유계가 아니다.
:::

:::exercise[똑같이 가속한 두 로켓]
$n = 1$이고 $d > 0$이라 하자. 첫째 로켓은 표준 관찰자의 시각 $0 \le t \le \frac34$에서 위치가 $x(t) = \sqrt{1 + t^2} - 1$이고, 그 뒤로는 $t = \frac34$에서의 속도로 등속으로 움직인다. 둘째 로켓의 위치는 늘 첫째 로켓의 위치에 $d$를 더한 것이다.

1. $t = \frac34$에서 두 로켓의 속도와, 그때까지 두 로켓에서 흐른 고유시간을 구하여라.
2. 가속을 마친 뒤 첫째 로켓과 함께 움직이는 관찰자가 재는 두 로켓 사이의 공간 거리를 구하여라. 표준 관찰자가 재는 거리와 견주어라.
3. 이 관찰자에게는 어느 로켓이 얼마나 먼저 가속을 마쳤는가?
:::

:::solution
**1.** $x$는 [[uniformly-accelerated-motion|등가속도 운동과 린들러 지평선]]의 (4)에서 $\alpha = 1$인 것이다. 그래서 $t = \frac34$에서
$$
\begin{aligned}
x'\bigl(\tfrac34\bigr) &= \frac{3/4}{\sqrt{1 + 9/16}} \\
&= \frac{3/4}{5/4} = \frac35
\end{aligned}
$$
이고 흐른 고유시간은 $\operatorname{arsinh}\frac34$이다. 둘째 로켓의 세계선은 첫째 것을 $(0, d)$만큼 옮긴 것이므로 속도가 같고, [[proper-time|시간꼴 세계선과 고유시간]]의 (6)에 의해 고유시간도 같다.

**2.** 속도 $\frac35$의 로런츠 인자는 $\frac54$이므로 관찰자의 4-속도는 $u = (\frac54, \frac34)$이다. 가속을 마친 뒤 두 로켓의 세계선은 $u$ 방향의 직선이고, 둘째 것은 첫째 것을 $b = (0, d)$만큼 옮긴 것이다. 그러므로 관찰자에게 동시인 두 점의 차는 $b + cu$ 꼴이고 $u$와 직교한다. 그 공간 부분은 $b$의 공간 부분과 같다. $b$의 시간 차는 $-\eta(b, u) = -\frac34 d$이므로, 공간 거리를 $D$라 하면 [[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (iii)에 의해
$$
d^2 = q(b) = -\tfrac{9}{16}d^2 + D^2
$$
이고 $D = \frac54 d$이다. 표준 관찰자가 재는 거리는 가속하는 동안에도 그 뒤에도 $d$이다. 두 로켓에 똑같은 가속을 주면 표준 관찰자에게는 간격이 그대로이지만, 나중에 함께 움직이는 관찰자에게는 간격이 $\frac54$배로 늘어나 있다.

**3.** 첫째 로켓이 가속을 마친 점에서 둘째 로켓이 마친 점까지의 차는 $b$이다. 이 관찰자가 재는 시간 차는 위에서 본 대로 $-\frac34 d < 0$이다. 그러므로 앞에 있는 둘째 로켓이 $\frac34 d$만큼 먼저 가속을 마쳤다. 앞쪽이 먼저 나아갔으니 간격이 벌어진 것이 이상하지 않다.
:::

:::exercise[간격을 지키며 가속하기]
$n = 1$이고 $\alpha_1, \alpha_2$가 서로 다른 양수라 하자. $i = 1, 2$에 대하여
$$
z_i(\tau) = \frac{1}{\alpha_i}\bigl(\sinh(\alpha_i\tau), \cosh(\alpha_i\tau)\bigr)
$$
라 하자. 두 세계선은 같은 린들러 지평선을 갖는 등가속도 운동이다.

1. $\tau_1$이 실수라 하자. $z_1$의 $\tau_1$에서의 순간 정지 관찰자에게 $z_1(\tau_1)$과 동시인 점이 둘째 세계선에 꼭 하나 있음을 보이고, 그 점 $z_2(\tau_2)$의 $\tau_2$를 구하여라. 그 점에서 $z_2$의 4-속도는 무엇인가?
2. 이때 두 점의 공간 거리가 $\tau_1$에 따르지 않음을 보여라.
3. $\alpha_1 = 1$, $\alpha_2 = \frac12$일 때, 첫째 시계가 $1$만큼 가는 동안 동시인 둘째 시계는 얼마나 가는가?
:::

:::solution
**1.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 $z_1$의 $\tau_1$에서의 4-속도는 $\theta = \alpha_1\tau_1$일 때 $u = (\cosh\theta, \sinh\theta)$이다. $\eta(z_1(\tau_1), u) = 0$이다. $\theta_2 = \alpha_2\tau_2$로 쓰면 같은 항목의 (1)과 (5)에 의해
$$
\begin{aligned}
&\alpha_2\,\eta(z_2(\tau_2), u) \\
&\quad = -\sinh\theta_2\cosh\theta \\
&\qquad + \cosh\theta_2\sinh\theta \\
&\quad = \sinh(\theta - \theta_2)
\end{aligned}
$$
이다. 두 점이 동시라는 것은 $\eta(z_2(\tau_2) - z_1(\tau_1), u) = 0$, 곧 $\sinh(\theta - \theta_2) = 0$이라는 것이고, 같은 항목의 (3)에 의해 이것은 $\theta_2 = \theta$라는 것이다. 그러므로 그런 점은
$$
\tau_2 = \frac{\alpha_1}{\alpha_2}\,\tau_1
$$
에서 하나뿐이다. 그 점에서 $z_2$의 4-속도는 $(\cosh\theta_2, \sinh\theta_2) = u$이다. 곧 둘째 점의 순간 정지 관찰자도 4-속도가 같고, 그에게도 두 점은 동시이다.

**2.** $\theta_2 = \theta$이므로
$$
\begin{aligned}
&z_2(\tau_2) - z_1(\tau_1) \\
&\quad = \Bigl(\frac{1}{\alpha_2} - \frac{1}{\alpha_1}\Bigr)(\sinh\theta, \cosh\theta)
\end{aligned}
$$
이다. 시간 차가 $0$이므로 공간 거리는 이 벡터의 $q$의 값의 제곱근이고, $q((\sinh\theta, \cosh\theta)) = 1$이므로 늘
$$
\Bigl|\frac{1}{\alpha_2} - \frac{1}{\alpha_1}\Bigr|
$$
이다.

**3.** $\tau_2 = 2\tau_1$이므로 둘째 시계는 $2$만큼 간다. 간격은 $2 - 1 = 1$로 일정하다. 간격을 지키려면 지평선에 가까운 쪽이 더 세게 가속해야 하고, 그쪽의 시계가 덜 간다.
:::

:::exercise[가속도의 한계와 갈 수 있는 거리]
$n = 1$이고 $g > 0$, $\bar{T} > 0$이라 하자. $z : [0, \bar{T}] \to \mathbb{R}^{1+1}$은 고유시간으로 매겨진 두 번 연속미분가능한 시간꼴 세계선이고 $z(0) = 0$, $z'(0) = e_0$이며, 부호 있는 고유가속도 $\beta$가 늘 $|\beta(\tau)| \le g$를 만족한다. $z(\bar{T}) = (t, x)$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   t &\le \frac{1}{g}\sinh(g\bar{T}), \\
   |x| &\le \frac{1}{g}\bigl(\cosh(g\bar{T}) - 1\bigr)
   \end{aligned}
   $$
2. 첫 부등식에서 등호가 성립하는 것은 정확히 $\beta$가 상수 $g$이거나 상수 $-g$일 때임을 보여라.
3. $g = 1$이고 $\sinh\bar{T} = \frac43$일 때 두 한계를 구하여라.
:::

:::solution
**1.** $\theta$를 부호 있는 신속도라 하자. $\theta(0) = 0$이므로 [[motion-from-acceleration|가속도계로 정하는 운동]]의 (1)에 의해 $\theta(\tau) = \int_0^\tau \beta$이고, [[monotonicity-of-the-integral|적분의 단조성]]의 (5)와 (3)에 의해 $|\theta(\tau)| \le g\tau$이다. 또 가속도계로 정하는 운동의 (2)에 의해
$$
\begin{aligned}
t &= \int_0^{\bar{T}} \cosh\theta(\tau)\,d\tau, \\
x &= \int_0^{\bar{T}} \sinh\theta(\tau)\,d\tau
\end{aligned}
$$
이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $\cosh\theta(\tau) \le \cosh(g\tau)$이다. $\sinh$는 순증가인 홀함수이므로 $|\sinh\theta(\tau)| = \sinh|\theta(\tau)| \le \sinh(g\tau)$이다. 적분의 단조성의 (3)과 (5), $\cosh' = \sinh$와 $\sinh' = \cosh$에 의해
$$
\begin{aligned}
t &\le \int_0^{\bar{T}} \cosh(g\tau)\,d\tau \\
&= \frac{1}{g}\sinh(g\bar{T}), \\
|x| &\le \int_0^{\bar{T}} \sinh(g\tau)\,d\tau \\
&= \frac{1}{g}\bigl(\cosh(g\bar{T}) - 1\bigr)
\end{aligned}
$$
이다.

**2.** $\beta$가 상수 $g$나 $-g$이면 $\cosh\theta(\tau) = \cosh(g\tau)$이므로 등호가 성립한다.

거꾸로 등호가 성립한다고 하자. $k(\tau) = \cosh(g\tau) - \cosh\theta(\tau)$는 $0$ 이상인 연속함수이고 $[0, \bar{T}]$에서의 적분이 $0$이다. $K(\tau) = \int_0^\tau k$로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $K' = k \ge 0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $K$는 단조증가이다. $K(0) = K(\bar{T}) = 0$이므로 $K$는 늘 $0$이고 $k = K' = 0$이다.

그러므로 모든 $\tau$에서 $\cosh\theta(\tau) = \cosh(g\tau)$이고 $|\theta(\tau)| = g\tau$이다. $0 < \tau \le \bar{T}$에서 연속함수 $\theta$는 $0$이 아니므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 부호가 바뀌지 않는다. 따라서 $[0, \bar{T}]$ 전체에서 $\theta(\tau) = g\tau$이거나 전체에서 $\theta(\tau) = -g\tau$이고, $\beta = \theta'$은 상수 $g$이거나 상수 $-g$이다.

**3.** $\cosh\bar{T} = \sqrt{1 + \frac{16}{9}} = \frac53$이므로 $t \le \frac43$이고 $|x| \le \frac23$이다.
:::

:::exercise[두 부스트에서 나오는 회전]
$n = 3$이고 $u_1 = (3, 2, 2, 0)$, $u_2 = (3, 0, 2, 2)$라 하자.

1. $w = L_{u_1}u_2$와 $w' = L_{u_2}u_1$을 구하여라.
2. 토머스 회전 $R = R(u_1, u_2)$의 축과 각을 구하여라.
3. $R$을 행렬로 적고, $R$이 $w'$의 공간 성분을 $w$의 공간 성분으로 보내는 것을 확인하여라.
:::

:::solution
**1.** $q(u_1) = q(u_2) = -9 + 8 = -1$이므로 둘은 4-속도이다. $\mathbf{u}_1 = (2, 2, 0)$, $\mathbf{u}_2 = (0, 2, 2)$의 내적은 $4$이다. [[lorentz-boost|로런츠 부스트]]의 정의에 의해 $w$의 시간 성분은 $9 + 4 = 13$이고 공간 성분은
$$
\begin{aligned}
\mathbf{u}_2 + \Bigl(3 + \frac{4}{1 + 3}\Bigr)\mathbf{u}_1 &= \mathbf{u}_2 + 4\mathbf{u}_1 \\
&= (8, 10, 2)
\end{aligned}
$$
이다. $u_1$과 $u_2$를 바꾸면 $w'$의 공간 성분은 $\mathbf{u}_1 + 4\mathbf{u}_2 = (2, 10, 8)$이다. 곧
$$
\begin{aligned}
w &= (13, 8, 10, 2), \\
w' &= (13, 2, 10, 8)
\end{aligned}
$$
이다.

**2.** [[thomas-rotation|토머스 회전]]의 (4)를 $\gamma_1 = \gamma_2 = 3$, $\gamma = 13$으로 쓴다. $\mathbf{u}_1 \times \mathbf{u}_2 = (4, -4, 4)$이고 $\mathbf{v}_1 \times \mathbf{v}_2$는 이것의 양수배이므로
$$
\mathbf{m} = \frac{1}{\sqrt3}(1, -1, 1)
$$
이다. 또
$$
\begin{aligned}
1 + \cos\omega &= \frac{(1 + 3 + 3 + 13)^2}{4 \cdot 4 \cdot 14} \\
&= \frac{400}{224} = \frac{25}{14}
\end{aligned}
$$
이므로 $\cos\omega = \frac{11}{14}$이다. $0 < \omega < \pi$이므로 $\sin\omega > 0$이고
$$
\sin\omega = \sqrt{1 - \tfrac{121}{196}} = \tfrac{5\sqrt3}{14}
$$
이다. $R = \operatorname{Rot}(\mathbf{m}, -\omega)$이므로 축은 $\mathbf{m}$이고 각은 $-\omega = -\arccos\frac{11}{14}$이다.

**3.** $\mathbf{y} \in \mathbb{R}^3$이면 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해
$$
\begin{aligned}
R\mathbf{y} &= \tfrac{11}{14}\mathbf{y} - \tfrac{5\sqrt3}{14}\,\mathbf{m} \times \mathbf{y} \\
&\quad + \tfrac{3}{14}\langle \mathbf{m}, \mathbf{y} \rangle\mathbf{m}
\end{aligned}
$$
이다. $\mathbf{c} = (1, -1, 1)$로 두면 $\sqrt3\,\mathbf{m} = \mathbf{c}$이고 $\langle \mathbf{m}, \mathbf{y} \rangle\mathbf{m} = \frac13\langle \mathbf{c}, \mathbf{y} \rangle\mathbf{c}$이므로
$$
\begin{aligned}
R\mathbf{y} = \tfrac{1}{14}\bigl(&11\mathbf{y} - 5\,\mathbf{c} \times \mathbf{y} \\
&+ \langle \mathbf{c}, \mathbf{y} \rangle\mathbf{c}\bigr)
\end{aligned}
$$
이다. 표준기저의 벡터를 넣어 열을 구하면
$$
R = \frac17\begin{pmatrix} 6 & 2 & 3 \\ -3 & 6 & 2 \\ -2 & -3 & 6 \end{pmatrix}
$$
이다. 예를 들어 $\mathbf{y} = \mathbf{e}_1$이면 $\mathbf{c} \times \mathbf{e}_1 = (0, 1, 1)$이므로 첫 열은 $\frac{1}{14}(12, -6, -4)$이다. $(2, 10, 8)$을 넣으면
$$
\begin{aligned}
&\tfrac17(12 + 20 + 24,\ -6 + 60 + 16, \\
&\qquad -4 - 30 + 48) = (8, 10, 2)
\end{aligned}
$$
이다. 토머스 회전의 (1)이 말하는 것과 같다. 두 속도를 더하는 순서를 바꾸면 빠르기는 같고 방향만 $R$만큼 다르다.
:::

:::exercise[세차가 제자리로 돌아올 때]
[[thomas-precession|회전하지 않는 틀과 토머스 세차]]의 (4)의 원운동을 생각한다. 곧 반지름이 $r$, 각속도가 $\Omega > 0$이고 $v = r\Omega < 1$이며 $\gamma$는 $v$의 로런츠 인자이다. $w = L_u(0, \mathbf{y})$는 이 세계선을 따라 회전하지 않고 $\mathbf{y}(0)$은 $\mathbf{e}_3$의 실수배가 아니다.

1. $N$이 자연수일 때, 원을 $N$바퀴 돈 순간에 $w$가 처음의 값으로 돌아와 있는 것은 정확히 $N(\gamma - 1)$이 정수일 때임을 보여라.
2. $v = \frac35$일 때와 $v = \frac45$일 때, 바퀴를 다 돈 순간 가운데 $w$가 처음의 값으로 돌아와 있는 첫 순간은 몇 바퀴 뒤인가?
3. $v = \frac35$일 때 그때까지 흐른 고유시간을 $\Omega$로 나타내어라.
4. $\mathbf{y}(0)$이 $\mathbf{e}_3$의 실수배이면 어떻게 되는가?
:::

:::solution
**1.** $N$바퀴를 돈 시각은 $t = 2\pi N/\Omega$이다. 이때 4-속도 $u$는 처음의 값으로 돌아와 있고 부스트 $L_u$는 가역이므로, $w$가 처음의 값이라는 것은 $\mathbf{y}$가 처음의 값이라는 것이다. 토머스 세차의 (4)에 의해 이때 $\mathbf{y}$의 값은 $\psi = -2\pi N(\gamma - 1)$일 때 $\operatorname{Rot}(\mathbf{e}_3, \psi)\mathbf{y}(0)$이다.

$\mathbf{y}(0) = c\,\mathbf{e}_3 + \mathbf{h}$, $\langle \mathbf{h}, \mathbf{e}_3 \rangle = 0$으로 쓰자. 가정에서 $\mathbf{h} \ne 0$이다. [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Rot}(\mathbf{e}_3, \psi)\mathbf{y}(0) \\
&\quad = c\,\mathbf{e}_3 + (\cos\psi)\mathbf{h} \\
&\qquad + (\sin\psi)\,\mathbf{e}_3 \times \mathbf{h}
\end{aligned}
$$
이다. $\mathbf{e}_3 \times \mathbf{h}$는 $\mathbf{h}$와 직교하고 [[cross-product|외적]]의 (4)에 의해 길이가 $\lVert \mathbf{h} \rVert \ne 0$이다. 그러므로 이것이 $\mathbf{y}(0)$과 같은 것은 정확히 $\cos\psi = 1$이고 $\sin\psi = 0$일 때이다. 이때 $\operatorname{Rot}(\mathbf{e}_3, \psi) = I_3$이고, 거꾸로 회전이 $I_3$이면 $\mathbf{y}(0)$은 그대로이다. 같은 항목의 (5)의 (iii)에 의해 이것은 $\psi \in 2\pi\mathbb{Z}$, 곧 $N(\gamma - 1)$이 정수라는 것이다.

**2.** $v = \frac35$이면 $\gamma - 1 = \frac14$이므로 $N$은 $4$의 배수여야 하고, 첫 순간은 네 바퀴 뒤이다. $v = \frac45$이면 $\gamma - 1 = \frac23$이므로 $N$은 $3$의 배수여야 하고, 첫 순간은 세 바퀴 뒤이다.

**3.** 네 바퀴를 도는 시각은 $t = 8\pi/\Omega$이고 세계선은 $t = \gamma\tau$로 매겨져 있으므로
$$
\tau = \frac{8\pi}{\gamma\,\Omega} = \frac{32\pi}{5\,\Omega}
$$
이다.

**4.** 축과 각으로 정한 회전의 (2)에 의해 $\operatorname{Rot}(\mathbf{e}_3, \psi)\mathbf{e}_3 = \mathbf{e}_3$이므로 $\mathbf{y}$는 상수이다. 한 바퀴를 돌 때마다 $w$는 처음의 값으로 돌아온다. 그래서 1의 가정이 필요하다.
:::
