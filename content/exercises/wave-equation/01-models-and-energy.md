---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[다항식인 초깃값]
$n$은 자연수이고 $c > 0$이다.

1. $f, g : \mathbb{R}^n \to \mathbb{R}$가 네 번 연속미분가능하고 $\operatorname{lap}\operatorname{lap} f = 0$, $\operatorname{lap}\operatorname{lap} g = 0$이면
   $$
   \begin{aligned}
   u(x, t) &= f(x) + t\,g(x) \\
   &\quad + \frac{c^2t^2}{2}\operatorname{lap} f(x) \\
   &\quad + \frac{c^2t^3}{6}\operatorname{lap} g(x)
   \end{aligned}
   $$
   가 $\mathbb{R}^n \times \mathbb{R}$에서 초깃값이 $f$, $g$인 파동방정식의 하나뿐인 해임을 보여라.
2. $n = 2$, $f(x) = x_1^2x_2$, $g(x) = x_1^3$일 때 해를 구하라.
3. $n = 1$, $f(x) = x^4$, $g = 0$이면 1의 식은 해가 아니다. 항을 하나 더해 해로 고치고, 그것을 $x + ct$의 함수와 $x - ct$의 함수의 합으로 적어라.
:::

:::solution
**1.** $\operatorname{lap} f$와 $\operatorname{lap} g$는 두 번 연속미분가능하므로 $u$도 그렇다. $t$로 두 번 미분하면
$$
\partial_t\partial_tu = c^2\operatorname{lap} f + c^2t\operatorname{lap} g
$$
이다. $u$의 셋째 항과 넷째 항에 $\operatorname{lap}$을 쓰면 가정에 의해 $0$이므로 $c^2\operatorname{lap} u = c^2\operatorname{lap} f + c^2t\operatorname{lap} g$이다. 두 값이 같다. $t = 0$에서 $u = f$, $\partial_tu = g$이다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다. 거기에는 초깃값의 크기에 대한 조건이 없으므로 다항식이어도 된다.

**2.** $\operatorname{lap} f = 2x_2$, $\operatorname{lap} g = 6x_1$이고 여기에 $\operatorname{lap}$을 한 번 더 쓰면 $0$이다. 따라서
$$
\begin{aligned}
u(x, t) &= x_1^2x_2 + t\,x_1^3 \\
&\quad + c^2t^2x_2 + c^2t^3x_1
\end{aligned}
$$
이다.

**3.** $f'' = 12x^2$이고 $f'''' = 24$이다. 1의 식 $x^4 + 6c^2t^2x^2$에서는 $\partial_t\partial_tu = 12c^2x^2$인데 $c^2\,\partial_1\partial_1u = 12c^2x^2 + 12c^4t^2$이다. 모자라는 $12c^4t^2$은 $c^4t^4$을 $t$로 두 번 미분한 것이고, $c^4t^4$은 $x$에 따르지 않으므로 오른쪽을 바꾸지 않는다. 그래서 해는
$$
\begin{aligned}
u(x, t) &= x^4 + 6c^2t^2x^2 + c^4t^4 \\
&= \tfrac12(x + ct)^4 + \tfrac12(x - ct)^4
\end{aligned}
$$
이다. 둘째 줄은 두 네제곱을 펼치면 홀수 차수의 항이 지워지는 것으로 확인한다. 초깃값은 $x^4$과 $0$이다.

이 방법은 구면도 적분도 쓰지 않고 모든 차원에서 통한다. 다항식은 $\operatorname{lap}$을 몇 번 쓰면 $0$이 되기 때문이다.
:::

:::exercise[소리가 나르는 에너지]
$c, \rho_0 > 0$이고 $(p, v)$는 $\mathbb{R}^{n+1}$의 열린집합 $W$에서 [[models-of-the-wave-equation|막과 소리와 전자기장의 모형]]의 선형 음향계의 해이다.
$$
\varepsilon = \frac{p^2}{2\rho_0c^2} + \frac{\rho_0}{2}\lVert v \rVert^2
$$
로 둔다.

1. $W$에서 $\partial_t\varepsilon = -\operatorname{div}(p\,v)$임을 보여라.
2. $W$의 모든 점에서 $\lVert p\,v \rVert \le c\,\varepsilon$임을 보이고, 등호가 성립하는 조건을 구하라.
3. $\phi$가 $\mathbb{R}^n \times \mathbb{R}$에서 파동방정식의 해이고 초깃값이 어떤 공 밖에서 $0$이라 하자. $p = -\rho_0\,\partial_t\phi$, $v = \operatorname{grad}\phi$이면 $\int_{\mathbb{R}^n} \varepsilon(x, t)\,dx$는 $t$에 따르지 않음을 보여라.
:::

:::solution
**1.** $p$와 $v$는 연속미분가능하다. 선형 음향계의 두 식을 넣으면
$$
\begin{aligned}
\partial_t\varepsilon &= \frac{p\,\partial_tp}{\rho_0c^2} + \rho_0\langle v, \partial_tv \rangle \\
&= -p\operatorname{div} v - \langle v, \operatorname{grad} p \rangle
\end{aligned}
$$
이고 오른쪽은 $-\operatorname{div}(p\,v)$이다.

**2.** $a = |p|$, $b = \rho_0c\lVert v \rVert$라 하면
$$
\begin{aligned}
&c\,\varepsilon - \lVert p\,v \rVert \\
&\quad = \frac{1}{2\rho_0c}\bigl(a^2 + b^2 - 2ab\bigr) \\
&\quad = \frac{(a - b)^2}{2\rho_0c} \ge 0
\end{aligned}
$$
이다. 등호는 정확히 $|p| = \rho_0c\lVert v \rVert$일 때 성립한다. $p\,v$는 단위 시간에 단위 넓이를 지나는 에너지이므로, 이 부등식은 소리의 에너지가 속력 $c$보다 빨리 흐르지 못한다는 말이다.

**3.** 모형 항목의 (2)에 의해 $(p, v)$는 선형 음향계의 해이고
$$
\begin{aligned}
\varepsilon &= \frac{\rho_0}{2c^2}(\partial_t\phi)^2 + \frac{\rho_0}{2}\lVert \operatorname{grad}\phi \rVert^2 \\
&= \frac{\rho_0}{c^2}\,e_\phi
\end{aligned}
$$
이다. $e_\phi$는 [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 에너지 밀도이다. [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (4)에 의해 $\int e_\phi$는 상수이므로 $\int \varepsilon$도 그렇다.
:::

:::exercise[소식이 처음 닿는 시각]
$K \subseteq \mathbb{R}^n$은 공집합이 아니고 $\operatorname{dist}(x, K)$는 $y \in K$에 대한 $\lVert x - y \rVert$의 하한이다. $a$, $q$는 실숫값, $b$는 $\mathbb{R}^n$ 값인 $\mathbb{R}^n \times [0, \infty)$ 위의 연속함수이고, $u$는 $\mathbb{R}^n \times [0, \infty)$에서
$$
\begin{aligned}
\partial_t\partial_tu &= c^2\operatorname{lap} u + a\,\partial_tu \\
&\quad + \langle b, \operatorname{grad} u \rangle + qu
\end{aligned}
$$
의 해이며 그 초깃값은 둘 다 $K$ 밖에서 $0$이다.

1. $t > 0$이고 $ct \le \operatorname{dist}(x, K)$이면 $u(x, t) = 0$임을 보여라. 이 시각은 마찰의 세기 $a$에 따라 달라지는가?
2. $n = 2$, $c = 2$이고 $K$는 중심이 $(0, 0)$과 $(10, 0)$이고 반지름이 $1$인 두 닫힌 공의 합집합이다. 점 $x = (3, 4)$에서 1이 $u = 0$을 보장하는 가장 늦은 시각을 구하라.
3. 2에서 둘째 공 안의 초깃값만 다른 해 $\tilde{u}$가 있다고 하자. 1과 같은 방법으로 $\tilde{u}(x, t) = u(x, t)$임을 알 수 있는 가장 늦은 시각은 언제인가?
:::

:::solution
**1.** $\lVert y - x \rVert < ct$인 $y$는 $K$의 원소가 아니므로 $B(x, ct)$에서 초깃값이 모두 $0$이다. 영함수도 같은 방정식의 해이므로 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (1)을 꼭짓점 $(x, t)$에서 쓰면 $u(x, t) = 0$이다. 이 결론은 $a$, $b$, $q$의 크기에 따르지 않는다. 다만 이것은 소식이 그보다 **먼저** 오지 못한다는 말이고, 그 시각에 꼭 온다는 말은 아니다.

**2.** $x$에서 두 중심까지의 거리는 $5$와 $\sqrt{49 + 16} = \sqrt{65}$이므로 두 공까지의 거리는 $4$와 $\sqrt{65} - 1 \approx 7.06$이다. $\operatorname{dist}(x, K) = 4$이고 시각은 $\frac{4}{2} = 2$이다.

**3.** 방정식은 선형이므로 $w = \tilde{u} - u$도 같은 방정식의 해이고, 그 초깃값은 둘째 공 밖에서 $0$이다. $K$를 둘째 공으로 바꾸어 1을 쓰면 $2t \le \sqrt{65} - 1$, 곧 $t \le \frac{\sqrt{65} - 1}{2} \approx 3.53$에서 $w(x, t) = 0$이다. 시각 $2$와 $3.53$ 사이에 들리는 것은 첫째 공에서 온 것뿐이다.
:::

:::exercise[대칭은 시간이 흘러도 남는다]
$u$는 $\mathbb{R}^n \times \mathbb{R}$에서 파동방정식의 해이고 초깃값은 $f$, $g$이다.

1. $P$가 $n \times n$ 직교행렬이고 $\varepsilon \in \{1, -1\}$이며 모든 $x$에서 $f(Px) = \varepsilon f(x)$, $g(Px) = \varepsilon g(x)$라 하자. 모든 $(x, t)$에서 $u(Px, t) = \varepsilon u(x, t)$임을 보여라.
2. $f$와 $g$의 값이 $\lVert x \rVert$만으로 정해지면 $u(x, t)$는 $\lVert x \rVert$와 $t$만으로 정해짐을 보여라.
3. $g = 0$이면 $u(x, -t) = u(x, t)$이고 $f = 0$이면 $u(x, -t) = -u(x, t)$임을 보여라. $f$도 $g$도 영함수가 아니면 $u$는 $t$의 짝함수도 홀함수도 아님을 보여라.
:::

:::solution
**1.** [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (1)의 (ii)에 의해 $u(Px, t)$는 해이고 (i)에 의해 $w(x, t) = \varepsilon u(Px, t)$도 해이다. $w$의 초깃값은 $\varepsilon f(Px) = \varepsilon^2f(x) = f(x)$와 $g(x)$이다. [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)에 의해 $w = u$이고, $\varepsilon$을 곱하면 주장이다.

**2.** $\lVert x \rVert = \lVert y \rVert$이고 $x \ne y$라 하자. $z = x - y$이고
$$
Pv = v - \frac{2\langle v, z \rangle}{\lVert z \rVert^2}\,z
$$
라 하면 $\lVert Pv \rVert = \lVert v \rVert$인 선형사상이므로 직교행렬로 주어진다. $\lVert z \rVert^2 = 2\lVert x \rVert^2 - 2\langle x, y \rangle = 2\langle x, z \rangle$이므로 $Px = x - z = y$이다. $f(Pv) = f(v)$, $g(Pv) = g(v)$이므로 $\varepsilon = 1$로 1을 쓰면 $u(y, t) = u(x, t)$이다.

**3.** $u(x, -t)$는 여러 차원의 파동방정식의 (1)의 (ii)에 의해 해이고 초깃값은 $f$, $-g$이다. $g = 0$이면 $u$와 초깃값이 같으므로 유일성에 의해 $u$와 같다. $f = 0$이면 $-u$와 초깃값이 같다.

$u$가 $t$의 짝함수이면 $f$, $-g$와 $f$, $g$가 같으므로 $g = 0$이고, 홀함수이면 $f = -f$이므로 $f = 0$이다. 따라서 둘 다 영함수가 아니면 어느 쪽도 아니다.

세 답은 모두 같은 꼴이다. 해를 구하지 않고, 바꾼 함수도 같은 문제의 해라는 것을 보인 다음 유일성을 쓴다.
:::

:::exercise[외력이 넣을 수 있는 에너지]
$h : \mathbb{R}^n \times [0, \infty) \to \mathbb{R}$는 연속이고 $u$는 $\mathbb{R}^n \times [0, \infty)$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u + h$의 해이다. $u$의 초깃값 $f$, $g$와 모든 시각의 $h(\cdot, t)$는 한 공 $C(0, R)$ 밖에서 $0$이고, 실수 $M \ge 0$이 모든 $t \ge 0$에서 $\int_{\mathbb{R}^n} h(x, t)^2\,dx \le M^2$을 만족한다. $\mathfrak{E}_u$는 에너지이고 $\lVert \varphi \rVert_2 = (\int_{\mathbb{R}^n} \varphi^2)^{1/2}$로 쓴다.

1. 모든 $t \ge 0$에서 다음을 보여라.
   $$
   \sqrt{\mathfrak{E}_u(t)} \le \sqrt{\mathfrak{E}_u(0)} + \frac{Mt}{\sqrt2}
   $$
2. 모든 $t \ge 0$에서 다음을 보여라.
   $$
   \begin{aligned}
   \lVert u(\cdot, t) \rVert_2 &\le \lVert f \rVert_2 + t\sqrt{2\,\mathfrak{E}_u(0)} \\
   &\quad + \frac{Mt^2}{2}
   \end{aligned}
   $$
:::

:::solution
**1.** $t = 0$이면 분명하다. $t > 0$을 고정하고 $t_0 > t$를 $c(t_0 - t) \ge R + ct$이게 잡는다. 꼭짓점이 $(0, t_0)$인 원뿔에 [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 (3)을 쓴다. $\Phi(0) \le \mathfrak{E}_u(0)$이고, 안쪽의 적분은 모두 $M^2$ 이하이므로
$$
\sqrt{\Phi(t)} \le \sqrt{\mathfrak{E}_u(0)} + \frac{Mt}{\sqrt2}
$$
이다. [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (3)에 의해 $\lVert x \rVert \ge R + ct$에서 $u(x, t) = 0$이므로 $\lVert x \rVert > R + ct$에서 일계 편도함수도 $0$이다. $B_t$의 반지름은 $R + ct$ 이상이므로 $\Phi(t) = \mathfrak{E}_u(t)$이다.

**2.** $N(t) = \lVert u(\cdot, t) \rVert_2^2$이라 하자. 시각이 $[0, T]$에 있으면 $u$와 $\partial_tu$는 $C(0, R + cT)$ 밖에서 $0$이므로 [[parameter-integrals-over-open-sets|매개변수가 있는 열린집합 위의 적분]]의 (4)에 의해 적분 안에서 미분할 수 있고, 코시–슈바르츠 부등식([[square-integrable-functions-on-an-open-set|제곱적분가능한 함수]]의 (1))에 의해
$$
\begin{aligned}
N'(t) &= 2\int u\,\partial_tu \\
&\le 2\sqrt{N(t)}\,\lVert \partial_tu(\cdot, t) \rVert_2 \\
&\le 2\sqrt{N(t)}\,\sqrt{2\,\mathfrak{E}_u(t)}
\end{aligned}
$$
이다. $\delta > 0$이면 $\sqrt{N + \delta}$의 도함수는 $\sqrt{2\,\mathfrak{E}_u(t)}$ 이하이고, 1에 의해 이것은 $\sqrt{2\,\mathfrak{E}_u(0)} + Mt$ 이하이다. $0$부터 $t$까지 적분하고 $\delta \to 0$으로 보내면 주장이다.

$N$이 $0$일 수 있어서 $\sqrt{N}$을 바로 미분하지 않고 $\delta$를 더했다. 에너지만으로는 $u$의 크기를 알 수 없으므로 2에는 $\lVert f \rVert_2$가 꼭 들어온다.
:::

:::exercise[방법을 고르라: 공식, 원뿔, 에너지]
다음 셋에서 어떤 방법을 쓸지 까닭과 함께 정하고 답하라. 다른 방법이 왜 맞지 않는지도 한마디씩 적어라.

1. $\kappa > 0$이고 $u$는 $\mathbb{R}^n \times [0, \infty)$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u - 2\kappa\,\partial_tu$의 해이며 초깃값은 $C(0, 1)$ 밖에서 $0$이다. 에너지 $\mathfrak{E}_u(t) = \int_{\mathbb{R}^n} e_u(x, t)\,dx$는 늘어날 수 있는가?
2. $u : [0, \ell] \times [0, \infty) \to \mathbb{R}$는 [[energy-of-the-wave-equation|구간 위의 파동방정식의 에너지]]의 뜻으로 끝까지 연속미분가능한 파동방정식의 해이고, 모든 $t \ge 0$에서
   $$
   \begin{gathered}
   \partial_1u(0, t) = u(0, t)^3, \\
   \partial_1u(\ell, t) = -u(\ell, t)^3
   \end{gathered}
   $$
   이다. 초깃값이 모두 $0$이면 $u = 0$인가?
3. $n = 1$, $c = 1$, $f = 0$, $g(y) = \frac{y}{(1 + y^2)^2}$일 때 $u(1, 1)$은 얼마인가?
:::

:::solution
**1.** 묻는 것이 공간 전체의 에너지이므로 **전체 공간의 에너지 등식**을 쓴다. 이 방정식의 해의 식은 여기까지 나오지 않았고, 원뿔 안의 에너지는 줄어드는 공 안의 것만 말한다. 다만 적분이 유한하고 등식을 쓸 수 있다는 것은 전파 속도에서 나온다.

[[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (3)을 $a = -2\kappa$로 쓰면 $\lVert x \rVert \ge 1 + ct$에서 $u = 0$이다. 그래서 $h = -2\kappa\,\partial_tu$는 $\mathbb{R}^n \times [0, \infty)$에서 연속이고 $0 \le t \le T$에서 공 $C(0, 1 + cT)$ 밖에서 $0$이다. 같은 항목의 (4)에 의해
$$
\mathfrak{E}_u'(t) = -2\kappa\int_{\mathbb{R}^n} (\partial_tu)^2\,dx \le 0
$$
이다. 늘어날 수 없다.

**2.** 끝의 조건이 $u$에 대해 일차가 아니므로 $\beta$가 정해진 로뱅 조건의 정리를 그대로 쓸 수 없고, 원뿔은 밑면이 구간 안에 드는 곳에서만 말하므로 끝 가까이의 모든 시각을 다루지 못한다. 그러나 경계의 항에 조건을 넣으면 시각 미분의 꼴이 되므로 **에너지 방법**이 통한다.

구간 위의 파동방정식의 에너지의 (2)에 의해
$$
\begin{aligned}
\mathfrak{E}'(t) &= c^2\,\partial_1u(\ell, t)\,\partial_tu(\ell, t) \\
&\quad - c^2\,\partial_1u(0, t)\,\partial_tu(0, t) \\
&= -c^2u(\ell, t)^3\,\partial_tu(\ell, t) \\
&\quad - c^2u(0, t)^3\,\partial_tu(0, t)
\end{aligned}
$$
이다. 같은 항목의 (1)의 (i)에 의해 끝점에서도 $\partial_tu$는 $u$의 시각 미분이므로
$$
\begin{aligned}
&\mathfrak{F}(t) = \mathfrak{E}(t) \\
&\quad + \frac{c^2}{4}\bigl(u(0, t)^4 + u(\ell, t)^4\bigr)
\end{aligned}
$$
의 도함수는 $0$이다. $u(\cdot, 0) = 0$이면 기울기도 $0$이고 처음 속도도 $0$이므로 $\mathfrak{F}(0) = 0$이다. $\mathfrak{F}$의 항은 모두 $0$ 이상이므로 모든 $t$에서 $\mathfrak{E}(t) = 0$이고 $\partial_tu = 0$이다. 따라서 $u(x, t) = u(x, 0) = 0$이다. 그렇다.

**3.** 한 점의 값을 묻는다. 에너지는 적분의 크기만 주므로 답이 되지 않는다. 줄 전체이고 적분할 수 있는 자료이므로 [[dalembert-formula|달랑베르 공식]]이 맞다. $-\frac{1}{2(1 + y^2)}$의 도함수가 $g$이므로
$$
\begin{aligned}
u(1, 1) &= \frac12\int_0^2 \frac{y}{(1 + y^2)^2}\,dy \\
&= \frac14\Bigl(1 - \frac15\Bigr) = \frac15
\end{aligned}
$$
이다.
:::

:::exercise[부호가 뒤집힌 끝의 조건]
$\Omega = (-1, 1)$이고 $u$는 $[-1, 1] \times [0, \infty)$에서 생각한다. 왼쪽 끝에는 파동을 내보내는 조건을, 오른쪽 끝에는 부호를 바꾼 조건을 준다. 곧 모든 $t > 0$에서
$$
\begin{aligned}
c\,\partial_\nu u &= -\partial_tu \quad (x = -1), \\
c\,\partial_\nu u &= \partial_tu \quad (x = 1)
\end{aligned}
$$
이다. $\partial_\nu u$는 바깥쪽 도함수이므로 $x = 1$에서 $\partial_1u$, $x = -1$에서 $-\partial_1u$이다.

1. 초깃값이 모두 $0$이고 두 조건을 만족하지만 영함수가 아닌 파동방정식의 해를 찾아라.
2. 그 해의 에너지 $\mathfrak{E}_u(t)$를 $t = \frac{2}{c}$에서 구하라.
3. [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]]의 몇 단계에서 막히는가?
:::

:::solution
**1.** 왼쪽으로 가는 파동 $u(x, t) = F(x + ct)$에서는 $\partial_tu = cF'$이고 $\partial_1u = F'$이다. 오른쪽 끝에서는 $cF' = cF'$, 왼쪽 끝에서는 $-cF' = -cF'$이므로 $F$가 무엇이든 두 조건이 모두 성립한다. 그래서
$$
F(s) = \begin{cases} 0 & (s \le 1), \\ (s - 1)^3 & (s > 1) \end{cases}
$$
로 둔다. $F$는 두 번 연속미분가능하고 $-1 \le x \le 1$에서 $u(x, 0) = F(x) = 0$, $\partial_tu(x, 0) = cF'(x) = 0$이다. 그러나 $x + ct > 1$이면 $u(x, t) = (x + ct - 1)^3 > 0$이다.

**2.** $e_u = \frac12(cF')^2 + \frac{c^2}{2}F'^2 = c^2F'(x + ct)^2$이다. $ct = 2$이면
$$
\begin{aligned}
\mathfrak{E}_u(2/c) &= c^2\int_1^3 9(s - 1)^4\,ds \\
&= \frac{288}{5}\,c^2
\end{aligned}
$$
이다. 처음에 $0$이던 에너지가 생겼다.

**3.** 4단계이다. 그 항목의 (1)에서 오른쪽 끝의 몫은 $c^2\,\partial_tu\,\partial_\nu u = c\,(\partial_tu)^2 \ge 0$이다. 이것은 $0$ 이하도 아니고 어떤 양의 시각 미분으로 에너지에 옮길 수도 없다. 1의 예는 방법만 막힌 것이 아니라 결론인 유일성도 거짓임을 보여 준다. 이 끝은 밖에 있는 파동이 마음대로 들어오는 문이다.
:::
