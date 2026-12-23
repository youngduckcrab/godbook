---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "1.9.1 소절 Exercises, Exercise 1.9.4, 1.9.102, p.77 (0차항의 계수가 변하는 1계 방정식의 초깃값 문제. 문제 '벌어지는 특성곡선'은 특성곡선도 휘어진 방정식에서 같은 일을 한다)"
added: 2026-12-23
---

:::exercise[지수함수 하나가 만족하는 방정식들]
$\alpha$, $\beta$가 실수이고 $p(x, t) = \exp(\alpha x + \beta t)$라 하자.

1. $\mathbb{R}^2$에서 $p$가 다음 방정식의 해가 되는 순서쌍 $(\alpha, \beta)$를 방정식마다 모두 구하라.
   - (가) 열방정식 $\partial_2 u = \partial_1\partial_1 u$
   - (나) $c = 1$인 파동방정식 $\partial_2\partial_2 u = \partial_1\partial_1 u$
   - (다) 라플라스 방정식 $\partial_1\partial_1 u + \partial_2\partial_2 u = 0$
2. 열방정식의 해이면서 $c = 1$인 파동방정식의 해이고, $u(0, 0) = 0$, $\partial_1 u(0, 0) = 1$인 함수 $u : \mathbb{R}^2 \to \mathbb{R}$를 하나 구하라.
:::

:::solution
1. $p$는 몇 번이든 연속미분가능하고
   $$
   \begin{aligned}
   \partial_1\partial_1 p &= \alpha^2 p, \\
   \partial_2 p &= \beta p, \\
   \partial_2\partial_2 p &= \beta^2 p
   \end{aligned}
   $$
   이다. $p$의 값은 모두 양수이므로 방정식은 계수의 등식이 된다. 해의 뜻은 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 것이다.
   - (가) $\beta = \alpha^2$인 모든 쌍이다.
   - (나) $\beta^2 = \alpha^2$, 곧 $\beta = \alpha$이거나 $\beta = -\alpha$인 모든 쌍이다.
   - (다) $\alpha^2 + \beta^2 = 0$, 곧 $(\alpha, \beta) = (0, 0)$뿐이다. 이때 $p$는 상수함수 $1$이다.

2. (가)와 (나)를 함께 만족하는 쌍은 $\beta = \alpha^2$이고 $\alpha^4 = \alpha^2$인 것, 곧 $(0, 0)$, $(1, 1)$, $(-1, 1)$이다. 두 방정식은 모두 선형이고 오른쪽에 남는 항이 없으므로, 편미분방정식과 고전적 해의 (3)에 의해 세 함수에 실수를 곱해 더한 것도 두 방정식의 해이다. 그래서
   $$
   \begin{aligned}
   u(x, t) &= A\exp(x + t) \\
   &\quad + B\exp(-x + t) + C
   \end{aligned}
   $$
   꼴에서 찾는다. $u(0, 0) = A + B + C = 0$이고 $\partial_1 u(0, 0) = A - B = 1$이면 된다. $A = \frac{1}{2}$, $B = -\frac{1}{2}$, $C = 0$으로 두면
   $$
   u(x, t) = \exp(t)\sinh x
   $$
   를 얻는다. $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.

$A = 1$, $B = 0$, $C = -1$로 두어도 된다. 두 조건은 해를 하나로 정하지 않는다.
:::

:::exercise[흐르는 물 위에서 식는 온도]
$c$, $\gamma$가 실수이고 $H = \{(x, t) \in \mathbb{R}^2 : t > 0\}$이라 하자. 함수 $v : H \to \mathbb{R}$에 대하여
$$
u(x, t) = \exp(\gamma t)\,v(x + ct, t)
$$
로 $u : H \to \mathbb{R}$를 정한다.

1. $v$가 $H$에서
   $$
   \partial_2 v = \partial_1\partial_1 v - c\,\partial_1 v - \gamma v
   $$
   의 해인 것은 정확히 $u$가 $H$에서 열방정식의 해일 때임을 보여라. 두 방정식의 목록은 모두 $\{\emptyset, (1), (2), (1, 1)\}$로 한다.
2. $c = 2$, $\gamma = 1$일 때, $\mathbb{R} \times [0, \infty)$에서 연속이고 $H$에서 위 방정식의 해이며 $v(x, 0) = x^2$인 함수를 하나 구하라.
:::

:::solution
1. $\psi(x, t) = (x + ct, t)$라 하면 $\psi$는 $H$를 $H$로 보내는 전단사이고 $u = \exp(\gamma t) \cdot (v \circ \psi)$이다.

   $v$가 목록의 편도함수를 연속으로 갖는다고 하자. $\partial_1 v$, $\partial_2 v$가 연속이므로 $v$는 연속미분가능하다. [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (1)의 (i)에 의해
   $$
   \begin{aligned}
   \partial_1(v \circ \psi) &= (\partial_1 v) \circ \psi, \\
   \partial_2(v \circ \psi) &= c\,(\partial_1 v) \circ \psi \\
   &\quad + (\partial_2 v) \circ \psi
   \end{aligned}
   $$
   이다. $t$를 고정하면 $\psi$는 $x$를 $ct$만큼 옮기는 것이므로 $\partial_1\partial_1(v \circ \psi) = (\partial_1\partial_1 v) \circ \psi$이다. 따라서 $u$도 목록의 편도함수를 연속으로 갖고, 곱의 미분법으로
   $$
   \begin{aligned}
   &\partial_2 u - \partial_1\partial_1 u \\
   &= \exp(\gamma t)\bigl(\partial_2 v + c\,\partial_1 v \\
   &\qquad + \gamma v - \partial_1\partial_1 v\bigr) \circ \psi
   \end{aligned}
   $$
   이다. $\exp(\gamma t) \ne 0$이고 $\psi$는 전사이므로, 왼쪽이 $H$에서 $0$인 것은 정확히 $v$가 $H$에서 방정식을 만족할 때이다.

   거꾸로 $u$가 목록의 편도함수를 연속으로 갖는다고 하자. $v(x, t) = \exp(-\gamma t)\,u(x - ct, t)$이므로, 위에서 $c$, $\gamma$를 $-c$, $-\gamma$로 바꾼 논법에 의해 $v$도 그렇다. 그러므로 위의 등식을 쓸 수 있고 결론이 양쪽으로 성립한다.

2. $x^2$에서 출발하는 열방정식의 해로 $u(x, t) = x^2 + 2t$가 있다. 1번에 의해
   $$
   \begin{aligned}
   &v(x, t) = \exp(-t)\,u(x - 2t, t) \\
   &= \exp(-t)\bigl((x - 2t)^2 + 2t\bigr)
   \end{aligned}
   $$
   는 $H$에서 해이고, $\mathbb{R} \times [0, \infty)$에서 연속이며 $v(x, 0) = x^2$이다.

$c$의 항은 물의 흐름을, $\gamma$의 항은 물 밖으로 잃는 열을 나타낸다. 흐름을 따라가며 보고 잃은 만큼을 되돌리면 열방정식만 남는다.
:::

:::exercise[벌어지는 특성곡선]
$\mathbb{R}^2$에서 방정식
$$
\partial_2 u + 2t(x + 1)\,\partial_1 u = (\cos t)\,u
$$
를 생각하자.

1. $(\xi_0, 0)$을 지나는 $\mathbb{R}$ 위의 특성곡선을 구하라.
2. 모든 $x$에서 $u(x, 0) = x^2$인 해 $u : \mathbb{R}^2 \to \mathbb{R}$를 구하라.
3. $u(x, t) = 0$인 점 전체의 집합을 구하고, 그것이 특성곡선 하나와 같은 까닭을 말하라.
:::

:::solution
[[first-order-linear-pde|1계 선형 편미분방정식과 특성곡선]]의 (3)에서 $J = \mathbb{R}$, $p(t) = q(t) = 2t$, $r(t) = \cos t$인 경우이다. $P(t) = t^2$, $R(t) = \sin t$이고
$$
\begin{aligned}
&\int_0^t \exp(-s^2)\,2s\,ds \\
&\quad = 1 - \exp(-t^2)
\end{aligned}
$$
이다.

1. 그 항목의 (3)의 (i)에 의해
   $$
   \begin{aligned}
   &\xi(t) = \exp(t^2) \\
   &\quad \cdot \bigl(\xi_0 + 1 - \exp(-t^2)\bigr) \\
   &= (\xi_0 + 1)\exp(t^2) - 1
   \end{aligned}
   $$
   이다. 실제로 $\xi'(t) = 2t(\xi(t) + 1)$이고 $\xi(0) = \xi_0$이다.

2. 위의 $h$는
   $$
   \begin{aligned}
   &h(x, t) = \exp(-t^2)x \\
   &\quad - \bigl(1 - \exp(-t^2)\bigr) \\
   &= (x + 1)\exp(-t^2) - 1
   \end{aligned}
   $$
   이다. 1계 선형 편미분방정식과 특성곡선의 (3)의 (iii)에 의해 해는 하나뿐이고
   $$
   \begin{aligned}
   &u(x, t) = \exp(\sin t) \\
   &\ \cdot \bigl((x + 1)\exp(-t^2) - 1\bigr)^2
   \end{aligned}
   $$
   이다.

3. $\exp(\sin t) > 0$이므로 $u(x, t) = 0$인 것은 정확히 $x = \exp(t^2) - 1$일 때이다. 이 집합은 $\xi_0 = 0$인 특성곡선이 지나는 점 전체와 같다. 특성곡선 위에서 $u$의 값은 처음 값에 양수 $\exp(\sin t)$를 곱한 것이므로, 처음 값이 $0$인 곳에서 나온 곡선 위에서는 늘 $0$이고 다른 곡선 위에서는 $0$이 아니다. 처음 값 $x^2$이 $0$인 곳은 $x = 0$ 하나이다.

$x = -1$에서 나온 특성곡선만 제자리에 머물고, 나머지는 그로부터 $\exp(t^2)$배씩 멀어진다.
:::

:::exercise[끝에서 들어오는 물결과 끝으로 나가는 물결]
$E = \{(x, t) : x \ge 0,\ t \ge 0\}$, $G = \{(x, t) : x > 0,\ t > 0\}$이라 하자. $f, k : [0, \infty) \to \mathbb{R}$는 연속미분가능한 함수이다.

1. $u : E \to \mathbb{R}$가 $E$에서 연속이고 $G$에서 $\partial_2 u + \partial_1 u = 0$의 해이며, 모든 $x \ge 0$에서 $u(x, 0) = f(x)$, 모든 $t \ge 0$에서 $u(0, t) = k(t)$라 하자. $E$에서 $u$를 $f$와 $k$로 나타내라.
2. 1번의 $u$가 있는 것은 정확히 $f(0) = k(0)$이고 $k'(0) = -f'(0)$일 때임을 보여라. $0$에서의 미분계수는 오른쪽 미분계수이다.
3. $w : E \to \mathbb{R}$가 $E$에서 연속이고 $G$에서 $\partial_2 w - \partial_1 w = 0$의 해이며 모든 $x \ge 0$에서 $w(x, 0) = f(x)$이면, $w(0, t)$는 무엇인가? 이 방정식에서 끝의 값 $k$를 마음대로 줄 수 없는 까닭을 말하라.
:::

:::solution
1. $(x, t) \in G$라 하고 $m = \max\{0, t - x\}$로 두자. $s > m$이면 $s > 0$이고 $x - t + s > 0$이므로 점 $(x - t + s, s)$는 $G$에 있다. [[transport-equation|수송방정식]]의 (1)을 구간 $\{s : s > m\}$에 쓰면 이 점들에서 $u$의 값은 모두 같고, $s = t$일 때 그 값은 $u(x, t)$이다. $u$는 $E$에서 연속이므로 $s$를 $m$으로 보낸 점에서도 값이 같다. 그 점은 $x \ge t$이면 $(x - t, 0)$이고 $x < t$이면 $(0, t - x)$이다. 따라서
   $$
   \begin{aligned}
   u(x, t) &= f(x - t) \qquad (x \ge t), \\
   u(x, t) &= k(t - x) \qquad (x < t)
   \end{aligned}
   $$
   이다. $x = 0$이거나 $t = 0$인 점에서도 이 식이 맞다. 원점에서는 $u(0, 0) = f(0) = k(0)$이다.

2. $u$가 있으면 $f(0) = u(0, 0) = k(0)$이다. $z \ge 0$에서 $\varphi(z) = f(z)$, $z < 0$에서 $\varphi(z) = k(-z)$라 하면 1번에 의해 $u(x, t) = \varphi(x - t)$이다. $u$는 $G$에서 연속미분가능하므로 $x > 0$에서 값이 $u(x, 1) = \varphi(x - 1)$인 함수도 미분가능하고, 특히 $\varphi$는 $0$에서 미분가능하다. $\varphi$의 $0$에서의 오른쪽 미분계수는 $f'(0)$, 왼쪽 미분계수는 $-k'(0)$이므로 $f'(0) = -k'(0)$이다.

   거꾸로 두 조건이 성립한다고 하자. $\varphi$는 $z \ne 0$에서 미분가능하고, $0$에서는 두 한쪽 미분계수가 같아 미분가능하다. $z > 0$에서 $\varphi'(z) = f'(z)$, $z < 0$에서 $\varphi'(z) = -k'(-z)$이고 둘 다 $z$가 $0$으로 갈 때 $\varphi'(0)$으로 가므로, $\varphi : \mathbb{R} \to \mathbb{R}$는 연속미분가능하다. 수송방정식의 (2)에 의해 $\varphi(x - t)$는 $\mathbb{R}^2$에서 해이고, 그것을 $E$로 제한한 것이 구하는 $u$이다.

3. $t > 0$이라 하자. $0 < s < t$이면 $(t - s, s) \in G$이고, 수송방정식의 (1)을 $c = -1$로 쓰면 이 점들에서 $w$의 값은 모두 같다. $s$를 $0$으로 보내면 그 값은 $w(t, 0) = f(t)$이고, $s$를 $t$로 보내면 $w(0, t)$이다. 따라서 모든 $t \ge 0$에서 $w(0, t) = f(t)$이다.

   물결이 끝을 향해 가므로 끝의 값은 처음 값이 이미 정한다. $k \ne f$인 $k$를 끝의 값으로 주면 해가 없다.
:::

:::exercise[버거스 방정식의 해가 버티는 시간]
[[burgers-equation|버거스 방정식의 초깃값 문제]]의 뜻으로, 초깃값이 $f$인 $E_T$ 위의 해가 있는 $T > 0$을 $f$마다 모두 구하라.

1. $f(x) = -\dfrac{x}{\sqrt{1 + x^2}}$. 가장 큰 $T$에 대한 해 $u$에서 $\partial_1 u(0, t)$도 구하라.
2. $f(x) = \exp(-x)$
3. $f(x) = \exp(x)$. 이 경우의 해 $u$에서 $u(x, t) = 1$인 점 전체의 집합도 구하라.
:::

:::solution
버거스 방정식의 초깃값 문제의 (4)에 의해, 해가 있는 것은 정확히 모든 $\xi$에서 $f'(\xi) \ge -\frac{1}{T}$일 때이다.

1. $f'(\xi) = -(1 + \xi^2)^{-1}\bigl(\sqrt{1 + \xi^2}\bigr)^{-1}$이다. 이 값은 $-1$ 이상이고 $\xi = 0$에서만 $-1$이다. 그러므로 조건은 $-1 \ge -\frac{1}{T}$, 곧 $0 < T \le 1$이다.

   $T = 1$이라 하자. $f(0) = 0$이므로 $\sigma_t(0) = 0$이고, 그 항목의 (3)의 (ii)에 의해 $0 < t < 1$에서
   $$
   \begin{aligned}
   \partial_1 u(0, t) &= \frac{f'(0)}{1 + tf'(0)} \\
   &= -\frac{1}{1 - t}
   \end{aligned}
   $$
   이다. $t$가 $1$에 가까워지면 원점에서 그래프가 끝없이 가팔라진다.

2. $f'(\xi) = -\exp(-\xi)$이고, $\xi$가 $-\infty$ 쪽으로 가면 이 값은 어떤 실수보다도 작아진다. 따라서 어떤 $T > 0$도 조건을 만족하지 않는다. $f$는 몇 번이든 미분가능하지만 아무리 짧은 시간 동안에도 띠 전체의 해가 없다.

3. $f'(\xi) = \exp(\xi) > 0$이므로 모든 $T > 0$에서 해가 있다. $t > 0$이라 하자. 그 항목의 (3)의 (i)에 의해 $u(x, t)$는 $(x, t)$를 지나는 특성직선이 나온 점 $\xi$에서의 값 $\exp(\xi)$이다. 이 값이 $1$인 것은 정확히 $\xi = 0$일 때이고, 이때 $x = \sigma_t(0) = t$이다. $t = 0$에서도 $u(x, 0) = 1$인 것은 $x = 0$일 때뿐이다. 그러므로 구하는 집합은 $\{(t, t) : 0 \le t < T\}$이다.

2번과 3번의 처음 그래프는 서로 좌우로 뒤집은 것이다. 빠른 쪽이 앞에 있으면 특성직선이 벌어지고, 뒤에 있으면 따라잡는다.
:::

:::exercise[오래가는 해는 편평해진다]
$T > 0$이고 $u$가 초깃값이 $f$인 $E_T$ 위의 버거스 방정식의 해라 하자.

1. $0 < t < T$인 모든 $(x, t)$에서 $\partial_1 u(x, t) < \frac{1}{t}$임을 보여라. 따라서 $x < y$이면
   $$
   u(y, t) - u(x, t) < \frac{y - x}{t}
   $$
   이다.
2. $f$가 $p$-주기($p > 0$)이고 모든 $T > 0$에서 초깃값이 $f$인 $E_T$ 위의 해가 있으면, $f$는 상수함수임을 보여라.
3. 1번의 $\frac{1}{t}$을 $1$보다 작은 상수 $\theta$에 대한 $\frac{\theta}{t}$로 바꿀 수 없음을 $f(x) = \kappa x$($\kappa > 0$)로 보여라.
:::

:::solution
1. [[burgers-equation|버거스 방정식의 초깃값 문제]]의 (3)의 (i)에 의해 $x = \sigma_t(\xi)$인 $\xi$가 있다. (3)의 (ii)에 의해 $1 + tf'(\xi) > 0$이고
   $$
   \begin{aligned}
   &\frac{1}{t} - \partial_1 u(x, t) \\
   &\quad = \frac{1}{t} - \frac{f'(\xi)}{1 + tf'(\xi)} \\
   &\quad = \frac{1}{t\,(1 + tf'(\xi))} > 0
   \end{aligned}
   $$
   이다. $x < y$이면 [[mean-value-theorem|평균값 정리]]에 의해 $u(y, t) - u(x, t) = (y - x)\,\partial_1 u(z, t)$인 $z$가 $x$와 $y$ 사이에 있으므로 둘째 부등식이 나온다.

2. 버거스 방정식의 초깃값 문제의 (4)에 의해 모든 $T > 0$과 모든 $\xi$에서 $f'(\xi) \ge -\frac{1}{T}$이다. $T$는 얼마든지 크게 잡을 수 있으므로 $f'(\xi) \ge 0$이고, $f$는 단조증가이다. $\xi \le \eta \le \xi + p$이면
   $$
   f(\xi) \le f(\eta) \le f(\xi + p) = f(\xi)
   $$
   이므로 $f(\eta) = f(\xi)$이다. $f$는 길이가 $p$인 구간에서 상수이고 $p$-주기이므로 상수함수이다.

3. $f'(\xi) = \kappa > 0$이므로 모든 $T$에서 해가 있고, 모든 점에서
   $$
   \partial_1 u(x, t) = \frac{\kappa}{1 + \kappa t} = \frac{1}{t} \cdot \frac{\kappa t}{1 + \kappa t}
   $$
   이다. $t$를 고정하고 $\kappa$를 키우면 $\frac{\kappa t}{1 + \kappa t}$는 $1$에 가까워지므로, $\theta < 1$이면 이 값이 $\frac{\theta}{t}$보다 커지는 $\kappa$가 있다.

1번은 처음 그래프가 얼마나 가파르게 올라가는지와 상관없는 어림이다. 오르막은 시간이 지나면 반드시 완만해진다. 내리막에 대해서는 이런 어림이 없고, 2번에서 주기함수의 내리막은 해가 버티는 시간을 제한한다.
:::

:::exercise[순간마다의 열원을 모으기]
1. [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (5)를 써서, $\mathbb{R}^2$에서 $\partial_2 u = \partial_1\partial_1 u + tx^2$의 해이고 모든 $x$에서 $u(x, 0) = 0$인 함수를 하나 구하라.
2. $\partial_2 u = \partial_1\partial_1 u - u + x^2$에 대하여 같은 일을 하라. $x$를 고정하고 $t$를 $\infty$로 보낼 때 $u(x, t)$의 극한 $q(x)$를 구하고, $q'' - q + x^2 = 0$임을 확인하라.
:::

:::solution
$U = I = \mathbb{R}$로 둔다. 아래의 $P$는 변수들의 다항식이거나 거기에 지수함수를 곱한 것이므로 $P$와 $D$, $Q$, $R$은 모두 연속이다.

1. $g(x, s) = sx^2$이다. 시각 $s$의 열원을 처음 온도로 하는 열방정식의 해로
   $$
   P(x, \tau, s) = s(x^2 + 2\tau)
   $$
   를 잡는다. $P(x, 0, s) = g(x, s)$이고 $D = 2s$, $Q = 2sx$, $R = 2s$이므로 $D = R$이다. 뒤아멜 적분의 미분의 (5)를 $a_0 = a_1 = 0$, $a_2 = 1$로 쓰면 구하는 함수는
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \int_0^t s\bigl(x^2 + 2(t - s)\bigr)\,ds \\
   &= \frac{x^2t^2}{2} + \frac{t^3}{3}
   \end{aligned}
   $$
   이다. 직접 미분해도 $\partial_2 u = x^2t + t^2$, $\partial_1\partial_1 u = t^2$이다.

2. $g(x, s) = x^2$이고
   $$
   P(x, \tau, s) = \exp(-\tau)(x^2 + 2\tau)
   $$
   로 둔다. $P(x, 0, s) = x^2$이고
   $$
   \begin{aligned}
   D &= -P + 2\exp(-\tau), \\
   R &= 2\exp(-\tau)
   \end{aligned}
   $$
   이므로 $D = -P + R$이다. $a_0 = -1$, $a_1 = 0$, $a_2 = 1$로 쓰면, $\tau = t - s$로 치환하여
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \int_0^t \exp(-\tau)(x^2 + 2\tau)\,d\tau \\
   &= x^2\bigl(1 - \exp(-t)\bigr) \\
   &\quad + 2 - 2(1 + t)\exp(-t)
   \end{aligned}
   $$
   를 얻는다. $t \to \infty$이면 $\exp(-t)$와 $t\exp(-t)$는 $0$으로 가므로 $q(x) = x^2 + 2$이고, $q'' - q + x^2 = 2 - x^2 - 2 + x^2 = 0$이다.

1번의 온도는 끝없이 올라가지만 2번에서는 잃는 열 $-u$가 있어 온도가 한 모양으로 자리를 잡는다.
:::

:::exercise[시각 0 에서 멈추는 급수]
$0$ 이상인 정수 $n$에 대하여 $f_n(x, t) = \dfrac{\exp(nx + n^2t)}{n!}$이라 하자.

1. $u(x, t) = \sum_{n=0}^{\infty} f_n(x, t)$가 $\{(x, t) : t \le 0\}$에서 연속인 함수를 정하고 $\{(x, t) : t < 0\}$에서 열방정식의 해임을 보여라. $u(x, 0)$을 급수 없이 나타내라.
2. $t > 0$이면 어떤 $x$에서도 이 급수가 발산함을 보여라.
:::

:::solution
1. $R > 0$이라 하자. $|x| < R$, $t \le 0$이면 $j = 0, 1, 2$에 대하여
   $$
   \begin{aligned}
   n^j f_n(x, t) &\le M_n, \\
   M_n &= \frac{n^2\exp(nR)}{n!}
   \end{aligned}
   $$
   이고($n \ge 1$), $M_0 = 1$로 두면 $n = 0$에서도 맞다($j \ge 1$이면 왼쪽은 $0$이다). $n \ge 1$에서
   $$
   \frac{M_{n+1}}{M_n} = \frac{(n + 1)\exp(R)}{n^2}
   $$
   은 $0$으로 가므로 [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 $(M_n)$의 급수가 수렴한다. $t \le 0$인 점은 모두 이런 집합 가운데 하나에 들고, 이 집합들은 $\{(x, t) : t \le 0\}$의 열린집합이다. 따라서 [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (1), (2), (6)에 의해 급수는 $t \le 0$에서 절대수렴하고 $u$는 거기서 연속이다.

   $t < 0$에서 $\partial_1 f_n = nf_n$, $\partial_1\partial_1 f_n = \partial_2 f_n = n^2f_n$이다. 각 $f_n$은 열방정식의 해이고, 목록 $\{\emptyset, (1), (2), (1, 1)\}$의 편도함수들이 위의 $M_n$으로 국소적으로 지배된다. 급수의 항별 편미분의 (4)와 (6)에 의해 $u$는 $t < 0$에서 열방정식의 해이다.

   $t = 0$이면 $f_n(x, 0) = \frac{(\exp x)^n}{n!}$이므로, [[exponential-power-series|지수함수의 멱급수]]에 의해
   $$
   u(x, 0) = \exp(\exp(x))
   $$
   이다.

2. $t > 0$이라 하자. 모든 항이 양수이고
   $$
   \begin{aligned}
   &\frac{f_{n+1}(x, t)}{f_n(x, t)} \\
   &\quad = \frac{\exp(x + (2n + 1)t)}{n + 1}
   \end{aligned}
   $$
   이다. $\exp(y) \ge 1 + y$에서 $y = nt$로 두고 제곱하면 $\exp(2nt) \ge (1 + nt)^2$이므로, 이 비는
   $$
   \exp(x + t)\,\frac{(1 + nt)^2}{n + 1}
   $$
   이상이고 $n$이 커지면 $1$보다 커진다. 그러므로 급수의 비 판정법의 (4)에 의해 급수는 발산한다.

항마다 보면 $f_n$은 $\mathbb{R}^2$ 전체에서 해이다. 그러나 합은 $t = 0$까지만 정해진다. $x$ 쪽으로 $\exp(\exp(x))$만큼 빨리 자란 온도를 이 급수로는 더 흘려보낼 수 없다.
:::
