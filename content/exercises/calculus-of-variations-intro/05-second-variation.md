---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[기울기의 코사인]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = \cos p$이고 $m$이 실수라 하자. $[0, 1]$, $A = 0$, $B = m$의 변분 문제에서 $y(x) = mx$를 생각한다.

1. $y$는 극값곡선임을 보이고, $y$에서의 둘째 변분의 계수 $P$, $R$, $T$를 구하라.
2. $\cos m < 0$이면 $y$는 엄격한 약한 극소이고, $\cos m > 0$이면 엄격한 약한 극대임을 보여라.
3. $\cos m = 0$이면 $y$는 약한 극소도 약한 극대도 아님을 보여라.
:::

:::solution
**1.** $L_y = 0$이고 $L_p = -\sin p$는 $y$를 따라 상수 $-\sin m$이다. 따라서 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 $y$는 극값곡선이다. $L_{pp} = -\cos p$이고 $L_{yp} = L_{yy} = 0$이므로 $P = -\cos m$, $R = T = 0$이다.

**2.** $\cos m < 0$이면 $P$는 양의 상수이므로 강한 르장드르 조건이 성립한다. [[jacobi-equation|야코비 방정식]]은 $(Pu')' = 0$이고 $u(0) = 0$, $u'(0) = 1$인 해는 $u(x) = x$이다. 이것은 $0 < x \le 1$에서 $0$이 되지 않으므로 $0$의 켤레점이 없다. [[jacobi-sufficient-condition|야코비 충분조건]]의 (2)에 의해 $y$는 엄격한 약한 극소이다.

$\cos m > 0$이면 $-L = -\cos p$에 같은 계산을 한다. $y$는 $-L$의 극값곡선이고 $P$의 자리에 오는 것은 $\cos m > 0$이다. 따라서 $y$는 $-L$에 대한 엄격한 약한 극소, 곧 $L$에 대한 엄격한 약한 극대이다.

**3.** $\eta$를 $[0, \frac{1}{3}]$에서 기울기 $2$, $[\frac{1}{3}, 1]$에서 기울기 $-1$이고 $\eta(0) = 0$인 함수라 하자. $\eta(1) = \frac{2}{3} - \frac{2}{3} = 0$이므로 $\eta \in \mathsf{PC}^1_0[0, 1]$이다. $\cos m = 0$이므로 모든 실수 $t$에서 $\cos(m + t) = -\sin m\,\sin t$이고
$$
\begin{aligned}
&\mathfrak{J}_L(y + s\eta) \\
&\quad = \tfrac{1}{3}\cos(m + 2s) + \tfrac{2}{3}\cos(m - s) \\
&\quad = -\tfrac{1}{3}\sin m\,\bigl(\sin 2s - 2\sin s\bigr) \\
&\quad = \tfrac{2}{3}\sin m\,\sin s\,(1 - \cos s)
\end{aligned}
$$
이다. 한편 $\mathfrak{J}_L(y) = \cos m = 0$이다. $\sin m$은 $1$이거나 $-1$이다. $0 < |s| < \pi$이면 $1 - \cos s > 0$이고 $\sin s$의 부호는 $s$의 부호와 같으므로, 위의 값은 $s$와 $-s$에서 부호가 서로 반대이고 $0$이 아니다.

$y$가 약한 극소이거나 약한 극대이면 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (3)의 (iii)에 의해($L$이나 $-L$에 쓴다) $|s|$가 작은 모든 $s$에서 $\mathfrak{J}_L(y + s\eta) - \mathfrak{J}_L(y)$의 부호가 한쪽이어야 하므로 모순이다.
:::

:::exercise[계수를 구하고 치환으로 확인하기]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$, $L = \dfrac{p^2}{2y}$이고 $b > 0$이라 하자. $[0, b]$에서 $y(x) = (1 + x)^2$이라 하자.

1. $y$는 극값곡선임을 보이고, $y$에서의 $P$, $R$, $T$를 구하라. $T > 0$이지만 $T - R' < 0$임을 확인하라.
2. $1 + x$와 $(1 + x)^2$은 $y$를 따른 야코비 방정식의 해임을 보여라. 이것으로 $b$가 얼마이든 $0$의 켤레점이 없음을 보여라.
3. $w = \sqrt{\varphi}$로 치환해, $y$가 $L$, $0$, $b$, $1$, $(1 + b)^2$의 변분 문제의 엄격한 전역 최소임을 보여라.
:::

:::solution
$t = 1 + x$로 쓰자. $t$에 대한 미분과 $x$에 대한 미분은 같다.

**1.** $L_p = \dfrac{p}{y}$, $L_y = -\dfrac{p^2}{2y^2}$이다. $y = t^2$, $y' = 2t$를 넣으면 $L_p = \dfrac{2}{t}$, $L_y = -\dfrac{2}{t^2}$이고 $\bigl(\frac{2}{t}\bigr)' = -\frac{2}{t^2}$이므로 $y$는 극값곡선이다. 또
$$
\begin{aligned}
P &= \frac{1}{y} = \frac{1}{t^2}, \\
R &= -\frac{y'}{y^2} = -\frac{2}{t^3}, \\
T &= \frac{(y')^2}{y^3} = \frac{4}{t^4}
\end{aligned}
$$
이다. $R' = \dfrac{6}{t^4}$이므로 $T - R' = -\dfrac{2}{t^4} < 0$이다.

**2.** $P > 0$이고 $R$은 미분가능하므로 [[jacobi-equation|야코비 방정식]]의 (3)에 의해 방정식은
$$
\Bigl(\frac{u'}{t^2}\Bigr)' = -\frac{2u}{t^4}
$$
이다. $u = t$이면 왼쪽은 $(t^{-2})' = -2t^{-3}$이고 오른쪽도 $-2t^{-3}$이다. $u = t^2$이면 왼쪽은 $(2t^{-1})' = -2t^{-2}$이고 오른쪽도 $-2t^{-2}$이다.

두 해의 합과 실수배도 해이므로 $u_0 = t^2 - t = x(1 + x)$는 해이고, $u_0(0) = 0$, $u_0'(0) = 1$이다. $x > 0$에서 $u_0 > 0$이므로 $0$의 [[conjugate-point|켤레점]]은 없다. $T - R' < 0$이어서 켤레점의 (5)는 쓸 수 없지만, 그 조건은 켤레점이 없기 위한 필요조건이 아니다.

**3.** $\varphi$가 허용함수이면 $\varphi > 0$이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (8)의 (iii)에 의해 $w = \sqrt{\varphi} \in \mathsf{PC}^1[0, b]$이고, 꺾인 점을 빼고 $\varphi' = 2ww'$이다. 따라서
$$
\mathfrak{J}_L(\varphi) = \int_0^b \frac{4w^2(w')^2}{2w^2} = 2\int_0^b (w')^2
$$
이다. $w(0) = 1$, $w(b) = 1 + b$이므로 조각마다 연속미분가능한 함수의 (6)과 (11)에 의해
$$
b^2 = \Bigl(\int_0^b w'\Bigr)^2 \le b\int_0^b (w')^2
$$
이고 $\mathfrak{J}_L(\varphi) \ge 2b$이다. 등호는 정확히 유한 개의 점을 빼고 $w'$이 상수일 때, 곧 $w(x) = 1 + x$이고 $\varphi = y$일 때 성립한다. 따라서 $y$는 엄격한 전역 최소이고 최솟값은 $2b$이다.
:::

:::exercise[출발점을 오른쪽으로 옮기기]
$L$은 두 번 연속미분가능하고, $y : [a, b] \to \mathbb{R}$는 강한 르장드르 조건을 만족하는 $L$의 극값곡선이며 $a < c < b$라 하자.

1. $y$를 따른 $a$의 켤레점이 없으면 $y|_{[c, b]}$를 따른 $c$의 켤레점도 없음을 보여라.
2. $y$를 따른 $a$의 켤레점이 $b$ 하나뿐일 때에도 1의 결론이 성립함을 보여라.
3. $a$의 첫 켤레점 $a'$과 $y|_{[c, b]}$를 따른 $c$의 첫 켤레점 $c'$이 모두 있으면 $a' < c'$임을 보여라.
:::

:::solution
$\eta \in \mathsf{PC}^1_0[c, b]$가 상수함수 $0$이 아니라 하고, $[c, b]$에서 $\eta$이고 $[a, c]$에서 $0$인 함수를 $\hat{\eta}$라 하자. [[second-variation|둘째 변분]]의 (6)에 의해 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이고
$$
\delta^2\mathfrak{J}_L(y|_{[c, b]}; \eta) = \delta^2\mathfrak{J}_L(y; \hat{\eta})
$$
이다. $y|_{[c, b]}$도 강한 르장드르 조건을 만족하는 극값곡선이다.

**1.** [[jacobi-sufficient-condition|야코비 충분조건]]의 (1)의 (가)에서 (나)가 나오므로 위의 값은 양수이다. $\eta$는 임의였으므로 $[c, b]$에서 (나)가 성립하고, 따라서 (가)도 성립한다. 곧 $c$의 켤레점이 없다.

**2.** 야코비 충분조건의 (3)에 의해 $\delta^2\mathfrak{J}_L(y; \hat{\eta}) \ge 0$이고, $0$이면 $\hat{\eta} = Cu_a$인 실수 $C$가 있다. [[conjugate-point|켤레점]]의 (2)에 의해 $a < x < b$에서 $u_a(x) > 0$인데 $a < x < c$에서 $\hat{\eta}(x) = 0$이므로 $C = 0$이다. 그러면 $\eta$가 상수함수 $0$이 되어 가정에 어긋난다. 따라서 값은 양수이고, 1과 같이 $c$의 켤레점이 없다.

**3.** $a' \le c$이면 $c' > c \ge a'$이다. $c < a'$이라 하자. 켤레점의 (4)에 의해 $y|_{[a, a']}$을 따른 $a$의 켤레점은 $a'$ 하나이다. 이 함수에 2를 쓰면 $y|_{[c, a']}$을 따른 $c$의 켤레점이 없다. 켤레점의 (4)를 다시 쓰면 $c$의 켤레점 가운데 $a'$ 이하인 것이 없으므로 $c' > a'$이다.
:::

:::exercise[한 점에서 나오는 포물선]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$, $L = \sqrt{y(1 + p^2)}$이라 하자. 실수 $s$에 대하여
$$
Y(x, s) = 1 + sx + \frac{1 + s^2}{4}\,x^2
$$
으로 둔다. $b > 0$이고 $Y_s$는 $s$에 대한 편도함수이다.

1. 모든 $x$에서 $Y(x, s) > 0$이고, $x$에 대한 도함수 $Y_x$에 대하여 $1 + Y_x^2 = (1 + s^2)\,Y$임을 보여라. 이것으로 $Y(\cdot, s)$는 $[0, b]$에서 $L$의 극값곡선임을 보여라.
2. $[0, b]$로 제한한 $Y(\cdot, s)$를 따른 $0$의 켤레점을 모두 구하라.
3. $B > \frac{b^2}{4}$이면 $Y(b, s) = B$인 $s$가 정확히 둘 있음을 보여라. 두 극값곡선 가운데 하나는 $L$, $0$, $b$, $1$, $B$의 변분 문제의 엄격한 약한 극소이고 다른 하나는 약한 극소가 아님을 보여라.
4. $B = \frac{b^2}{4}$이면 어떻게 되는가?
:::

:::solution
**1.** $x$의 이차식 $Y$의 판별식은 $s^2 - (1 + s^2) = -1 < 0$이고 최고차항의 계수가 양수이므로 $Y > 0$이다. $Y_x = s + \frac{1 + s^2}{2}x$이므로
$$
\begin{aligned}
1 + Y_x^2 &= 1 + s^2 + s(1 + s^2)x \\
&\quad + \frac{(1 + s^2)^2}{4}x^2 \\
&= (1 + s^2)\,Y
\end{aligned}
$$
이다. $L_p = \dfrac{\sqrt{y}\,p}{\sqrt{1 + p^2}}$, $L_y = \dfrac{\sqrt{1 + p^2}}{2\sqrt{y}}$이므로 이 곡선을 따라
$$
L_p = \frac{Y_x}{\sqrt{1 + s^2}}, \quad L_y = \frac{\sqrt{1 + s^2}}{2}
$$
이다. $L_p$의 도함수는 $\dfrac{1}{\sqrt{1 + s^2}} \cdot \dfrac{1 + s^2}{2} = L_y$이므로 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 극값곡선이다.

**2.** $L_{pp} = \sqrt{y}\,(1 + p^2)^{-3/2} > 0$이므로 강한 르장드르 조건이 성립한다. $Y$, $Y_x$와 그 $s$에 대한 편도함수는 모두 다항식이므로, 실수 $s_0$마다 $Y$는 $s_0$에서 $Y(\cdot, s_0)$을 지나는 극값곡선의 족이다. $Y(0, s) = 1$이고
$$
Y_s = x + \frac{s}{2}x^2 = x\Bigl(1 + \frac{sx}{2}\Bigr)
$$
이며 $Y_{xs}(0, s) = 1 \ne 0$이다. [[conjugate-points-from-a-family|극값곡선의 족과 켤레점]]의 (2)에 의해 켤레점은 $0 < x \le b$이고 $1 + \frac{sx}{2} = 0$인 $x$이다. 곧 $s < 0$이고 $-\frac{2}{s} \le b$이면 $-\frac{2}{s}$ 하나이고, 그 밖에는 없다.

**3.** $Y(b, s) = B$를 정리하면
$$
\Bigl(1 + \frac{bs}{2}\Bigr)^2 = B - \frac{b^2}{4}
$$
이다. 오른쪽이 양수이므로 해는 둘이고, 하나는 $1 + \frac{bs}{2} > 0$, 다른 하나는 $1 + \frac{bs}{2} < 0$을 만족한다.

- $1 + \frac{bs}{2} > 0$이면 $s \ge 0$이거나, $s < 0$이고 $-\frac{2}{s} > b$이다. 2에 의해 켤레점이 없으므로 [[jacobi-sufficient-condition|야코비 충분조건]]의 (2)에 의해 엄격한 약한 극소이다.
- $1 + \frac{bs}{2} < 0$이면 $s < 0$이고 $0 < -\frac{2}{s} < b$이다. 켤레점이 구간의 안쪽에 있으므로 [[jacobi-necessary-condition|야코비 필요조건]]의 (2)에 의해 약한 극소가 아니다.

**4.** $s = -\frac{2}{b}$ 하나뿐이고, 그 곡선을 따른 켤레점은 $-\frac{2}{s} = b$ 하나이다. 이 경우에는 두 정리 모두 답하지 않는다. $B < \frac{b^2}{4}$이면 이 족에 $(b, B)$를 지나는 곡선이 없다. 켤레점 $x = -\frac{2}{s}$에서의 높이는 $1 - 2 + \frac{1 + s^2}{s^2} = \frac{1}{s^2} = \frac{x^2}{4}$이므로, 켤레점들은 닿을 수 있는 영역의 경계인 포물선 $y = \frac{x^2}{4}$ 위에 놓인다.
:::

:::exercise[켤레점의 위치를 견주어 어림하기]
$V : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $\Omega = \mathbb{R}^3$, $L = \frac{1}{2}p^2 - V(y)$라 하자. $y$는 $[a, b]$에서 $L$의 극값곡선이다.

1. $M > 0$이고 모든 $x \in [a, b]$에서 $V''(y(x)) \le M^2$이며 $b - a < \frac{\pi}{M}$이면, $y$는 엄격한 약한 극소임을 보여라.
2. $m > 0$이고 모든 $x \in [a, b]$에서 $V''(y(x)) \ge m^2$이며 $b - a > \frac{\pi}{m}$이면, $a$의 첫 켤레점이 있고 그것은 $a + \frac{\pi}{m}$ 이하이며 $y$는 약한 극소가 아님을 보여라.
3. $V(y) = \frac{1}{2}y^2 + \frac{1}{4}y^4$이고 $b - a \ge \pi$이면 어느 극값곡선도 약한 극소가 아님을 보여라. $b - a = \pi$인 경우를 따로 따져야 한다.
:::

:::solution
$L_{pp} = 1$, $L_{yp} = 0$, $L_{yy} = -V''(y)$이므로 강한 르장드르 조건이 성립하고, $\eta \in \mathsf{PC}^1[a, b]$에서
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \eta) \\
&\quad = \int_a^b \bigl((\eta')^2 - V''(y)\,\eta^2\bigr)
\end{aligned}
$$
이다.

**1.** $\eta \in \mathsf{PC}^1_0[a, b]$가 상수함수 $0$이 아니면
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y; \eta) \\
&\quad \ge \int_a^b \bigl((\eta')^2 - M^2\eta^2\bigr) > 0
\end{aligned}
$$
이다. 마지막 부등식은 $M(b - a) < \pi$와 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (3)에서 나온다. [[jacobi-sufficient-condition|야코비 충분조건]]의 (1)에 의해 $a$의 켤레점이 없고, (2)에 의해 $y$는 엄격한 약한 극소이다.

**2.** $d = a + \frac{\pi}{m} < b$로 두고 $[a, d]$에서 $\sigma(x) = \sin(m(x - a))$라 하자. $\sigma \in \mathsf{PC}^1_0[a, d]$이고, 끝값이 0인 함수의 비르팅거 부등식의 (4)를 $[a, d]$에서 $k = \omega = m$으로 쓰면
$$
\begin{aligned}
&\delta^2\mathfrak{J}_L(y|_{[a, d]}; \sigma) \\
&\quad \le \int_a^d \bigl((\sigma')^2 - m^2\sigma^2\bigr) = 0
\end{aligned}
$$
이다. 따라서 $[a, d]$에서 야코비 충분조건의 (1)의 (나)가 성립하지 않고, $y|_{[a, d]}$를 따른 $a$의 켤레점이 있다. [[conjugate-point|켤레점]]의 (4)에 의해 그것은 $y$를 따른 켤레점이고 $d$ 이하이다. $d < b$이므로 [[jacobi-necessary-condition|야코비 필요조건]]의 (2)에 의해 $y$는 약한 극소가 아니다.

**3.** $V''(y) = 1 + 3y^2 \ge 1$이므로 $b - a > \pi$이면 2를 $m = 1$로 쓴다. $b - a = \pi$라 하고 $\sigma(x) = \sin(x - a)$로 두자. $\int_a^b \bigl((\sigma')^2 - \sigma^2\bigr) = 0$이다.

- $y$가 상수함수 $0$이 아니면
  $$
  \delta^2\mathfrak{J}_L(y; \sigma) = -3\int_a^b y^2\sigma^2
  $$
  이다. $y^2\sigma^2$은 $0$ 이상인 연속함수이고, $a < x < b$에서 $\sigma(x) > 0$이므로 상수함수 $0$이 아니다. 따라서 이 값은 음수이고, [[second-variation|둘째 변분]]의 (4)에 의해 $y$는 약한 극소가 아니다.
- $y$가 상수함수 $0$이면 $s \ne 0$인 모든 실수 $s$에서
  $$
  \begin{aligned}
  \mathfrak{J}_L(s\sigma) &= -\frac{s^4}{4}\int_a^b \sigma^4 \\
  &< 0 = \mathfrak{J}_L(0)
  \end{aligned}
  $$
  이다. $|s\sigma| \le |s|$이고 $|s\sigma'| \le |s|$이므로 $0$은 약한 극소가 아니다. 이때는 $b$만 켤레점이어서 둘째 변분으로는 알 수 없고 넷째 차수의 항을 보아야 한다.
:::

:::exercise[무게가 붙은 부등식의 가장 좋은 상수]
$b > 1$이고 $\lambda$가 실수라 하자. $\Omega = \{(x, y, p) \in \mathbb{R}^3 : x > 0\}$, $L = \frac{1}{2}\bigl(x^2p^2 - \lambda y^2\bigr)$이고, $[1, b]$, $A = B = 0$의 변분 문제에서 상수함수 $0$을 생각한다.

1. $\lambda = \frac{1}{4} + \omega^2$이고 $\omega > 0$이면 $x^{-1/2}\sin(\omega\ln x)$가 야코비 방정식의 해임을 보이고, $1$의 켤레점을 모두 구하라.
2. 모든 $\eta \in \mathsf{PC}^1_0[1, b]$에서
   $$
   \begin{aligned}
   &\int_1^b x^2\,\eta'(x)^2\,dx \\
   &\quad \ge \Bigl(\frac{1}{4} + \frac{\pi^2}{(\ln b)^2}\Bigr)\int_1^b \eta^2
   \end{aligned}
   $$
   임을 보이고, 등호가 성립하는 $\eta$를 모두 구하라.
3. $\lambda \le \frac{1}{4}$이면 $b$가 얼마이든 상수함수 $0$은 엄격한 전역 최소임을 보여라. $\lambda > \frac{1}{4}$이면 $b$가 클 때 상수함수 $0$은 약한 극소가 아님을 보여라.
:::

:::solution
$L_y = -\lambda y$와 $L_p = x^2p$가 상수함수 $0$을 따라 $0$이므로 $0$은 극값곡선이다. $P = x^2 > 0$, $R = 0$, $T = -\lambda$이고 야코비 방정식은 $(x^2u')' = -\lambda u$이다.

**1.** $u(x) = x^{-1/2}\sin(\omega\ln x)$이고 $\tau = \ln x$라 쓰면
$$
\begin{aligned}
x^2u' &= x^{1/2}\bigl(\omega\cos\omega\tau - \tfrac{1}{2}\sin\omega\tau\bigr), \\
(x^2u')' &= x^{-1/2}\bigl(\tfrac{1}{2}\omega\cos\omega\tau \\
&\qquad - \tfrac{1}{4}\sin\omega\tau - \omega^2\sin\omega\tau \\
&\qquad - \tfrac{1}{2}\omega\cos\omega\tau\bigr) \\
&= -\bigl(\tfrac{1}{4} + \omega^2\bigr)\,u
\end{aligned}
$$
이다. $u(1) = 0$이고 $u$는 상수함수 $0$이 아니므로 [[conjugate-point|켤레점]]의 (1)에 의해 $1$의 켤레점은 $1 < x \le b$이고 $\omega\ln x = k\pi$인 $x$, 곧 $e^{k\pi/\omega} \le b$인 자연수 $k$에 대한 $e^{k\pi/\omega}$이다.

**2.** $\omega = \dfrac{\pi}{\ln b}$, $\lambda = \frac{1}{4} + \omega^2$으로 두면 켤레점은 $b$ 하나이다. $L$이 $(y, p)$의 이차식이므로 $\delta^2\mathfrak{J}_L(0; \eta) = \int_1^b \bigl(x^2(\eta')^2 - \lambda\eta^2\bigr)$이다. [[jacobi-sufficient-condition|야코비 충분조건]]의 (3)에 의해 이 값은 $0$ 이상이고, $0$인 것은 정확히 $\eta$가 1의 해 $u$의 상수배일 때이다. 따라서 부등식이 성립하고, 등호는 정확히 실수 $C$에 대한
$$
\eta(x) = \frac{C}{\sqrt{x}}\,\sin\frac{\pi\ln x}{\ln b}
$$
에서 성립한다.

**3.** $\eta \in \mathsf{PC}^1_0[1, b]$이면 $\mathfrak{J}_L(\eta) = \frac{1}{2}\delta^2\mathfrak{J}_L(0; \eta)$이다. $\lambda \le \frac{1}{4}$이고 $\eta$가 상수함수 $0$이 아니면 $\int_1^b \eta^2 > 0$이므로 2에 의해
$$
\begin{aligned}
\mathfrak{J}_L(\eta) &\ge \frac{\pi^2}{2(\ln b)^2}\int_1^b \eta^2 \\
&> 0 = \mathfrak{J}_L(0)
\end{aligned}
$$
이다. 곧 $0$은 엄격한 전역 최소이다.

$\lambda = \frac{1}{4} + \omega^2$, $\omega > 0$이고 $b > e^{\pi/\omega}$이면 켤레점 $e^{\pi/\omega}$이 구간의 안쪽에 있으므로 [[jacobi-necessary-condition|야코비 필요조건]]의 (2)에 의해 $0$은 약한 극소가 아니다. 그래서 모든 $b > 1$에서 $\int_1^b x^2(\eta')^2 \ge \lambda\int_1^b \eta^2$이 성립하는 가장 큰 $\lambda$는 $\frac{1}{4}$이다.
:::

:::exercise[세제곱 항이 사라져도 극소가 아닌 예]
$\Omega = \mathbb{R}^3$, $L = \frac{1}{2}(p^2 - y^2) + p^3$이고 $[0, \pi]$, $A = B = 0$의 변분 문제에서 상수함수 $0$을 생각한다.

1. 상수함수 $0$은 강한 르장드르 조건을 만족하는 극값곡선이고, $0$의 켤레점은 $\pi$ 하나임을 보여라.
2. 모든 실수 $s$에서 $\mathfrak{J}_L(s\sin x) = 0$임을 보여라.
3. $w_s(x) = s\sin x - s^2\sin 2x$일 때 $\mathfrak{J}_L(w_s) = -\frac{3\pi}{4}s^4$임을 보여라. 상수함수 $0$은 약한 극소인가?
:::

:::solution
**1.** $L_y = -y$와 $L_p = p + 3p^2$은 $y = p = 0$에서 $0$이므로 $0$은 극값곡선이다. $L_{pp} = 1 + 6p$이므로 $P = 1$이고, $R = 0$, $T = -1$이다. $u'' = -u$, $u(0) = 0$, $u'(0) = 1$의 해는 $\sin x$이고 $0 < x \le \pi$에서의 영점은 $\pi$뿐이다.

**2.** $\int_0^\pi (\cos x)^2\,dx = \int_0^\pi (\sin x)^2\,dx = \frac{\pi}{2}$이므로 이차의 항은 $0$이다. $\cos(\pi - x) = -\cos x$이므로 $x$를 $\pi - x$로 바꾸면 $\int_0^\pi (\cos x)^3\,dx = 0$이다.

**3.** $w = w_s$로 쓴다. $w' = s\cos x - 2s^2\cos 2x$이다. $[0, \pi]$에서 $\sin x\sin 2x$와 $\cos x\cos 2x$의 적분은 $0$이다($x$를 $\pi - x$로 바꾸면 부호가 바뀐다). 따라서
$$
\begin{aligned}
&\frac{1}{2}\int_0^\pi \bigl((w')^2 - w^2\bigr) \\
&\quad = \frac{1}{2}\Bigl(s^2\bigl(\tfrac{\pi}{2} - \tfrac{\pi}{2}\bigr) + s^4\bigl(4\cdot\tfrac{\pi}{2} - \tfrac{\pi}{2}\bigr)\Bigr) \\
&\quad = \frac{3\pi}{4}s^4
\end{aligned}
$$
이다. $(w')^3$을 전개하면
$$
\begin{aligned}
&s^3(\cos x)^3 - 6s^4(\cos x)^2\cos 2x \\
&\quad + 12s^5\cos x\,(\cos 2x)^2 \\
&\quad - 8s^6(\cos 2x)^3
\end{aligned}
$$
이다. 첫째와 셋째 항의 적분은 $x$를 $\pi - x$로 바꾸면 부호가 바뀌므로 $0$이다. 넷째 항에서 $\cos 2x$는 $x$를 $\frac{\pi}{2} - x$로 바꾸면 부호가 바뀌므로 $[0, \frac{\pi}{2}]$에서의 적분이 $0$이고, $x$를 $\pi - x$로 바꾸면 그대로이므로 $[\frac{\pi}{2}, \pi]$에서의 적분도 $0$이다. $(\cos x)^2 = \frac{1}{2}(1 + \cos 2x)$이므로 둘째 항의 적분은
$$
-6s^4\cdot\frac{1}{2}\int_0^\pi (\cos 2x)^2\,dx = -\frac{3\pi}{2}s^4
$$
이다. 모두 더하면 $\mathfrak{J}_L(w_s) = \frac{3\pi}{4}s^4 - \frac{3\pi}{2}s^4 = -\frac{3\pi}{4}s^4$이다.

$|w_s| \le |s| + s^2$이고 $|w_s'| \le |s| + 2s^2$이므로 $s$를 작게 하면 $w_s$는 값과 기울기가 모두 $0$에 얼마든지 가깝다. 그런데 $s \ne 0$이면 $\mathfrak{J}_L(w_s) < 0 = \mathfrak{J}_L(0)$이므로 $0$은 약한 극소가 아니다. 둘째 변분이 $0$인 방향 $\sin x$를 따라 곧게만 움직이면 이 사실이 보이지 않는다. 그 방향에서 조금 휘어진 길을 따라가야 보인다.
:::
