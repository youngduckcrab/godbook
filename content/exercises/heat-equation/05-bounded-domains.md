---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[정사각형에서 곱으로 식는 온도]
$\Omega = (0, \pi)^2$의 경계를 온도 $0$으로 지킨다. 처음 온도는 $f(x) = x_1(\pi - x_1)\sin 2x_2$이다.

1. $f$의 열흐름 $u$를 급수로 적어라.
2. $u\bigl(\tfrac{\pi}{2}, \tfrac{\pi}{4}, \tfrac{1}{4}\bigr)$을 첫 항만으로 어림하고, 버린 것의 크기가 $0.0037$을 넘지 않음을 보여라.
:::

:::solution
**1.** $\Omega$는 볼록하므로 바깥 공 조건을 만족하고([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)), $f$는 연속이고 경계에서 $0$이다. $f$는 두 함수 $h_1(x_1) = x_1(\pi - x_1)$과 $h_2(x_2) = \sin 2x_2$의 곱이므로 [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (2)에 의해 $u(x, t) = u_1(x_1, t)\,u_2(x_2, t)$이다. $u_j$는 구간 $(0, \pi)$에서 $h_j$의 열흐름이다.

$h_2$는 그 자체가 한 항이므로 $u_2(x_2, t) = e^{-4t}\sin 2x_2$이다. $h_1$의 계수는 [[integration-by-parts|부분적분]]을 두 번 하여
$$
\begin{aligned}
b_m &= \frac{2}{\pi}\int_0^\pi y(\pi - y)\sin my\,dy \\
&= \frac{2}{\pi} \cdot \frac{2}{m^2}\int_0^\pi \sin my\,dy \\
&= \frac{4}{\pi m^3}\bigl(1 - (-1)^m\bigr)
\end{aligned}
$$
이다. 첫 번째 부분적분에서는 $y(\pi - y)$가, 두 번째에서는 $\sin my$가 양 끝에서 $0$이어서 끝의 항이 없다. $b_m$은 $m$이 짝수이면 $0$, 홀수이면 $\frac{8}{\pi m^3}$이다. 따라서 $t > 0$에서
$$
\begin{aligned}
u(x, t) &= \frac{8}{\pi}\,e^{-4t}\sin 2x_2 \\
&\quad \cdot \sum_{j=1}^{\infty} \frac{e^{-(2j-1)^2t}}{(2j-1)^3} \\
&\qquad \cdot \sin(2j-1)x_1
\end{aligned}
$$
이다.

**2.** $\sin\frac{(2j-1)\pi}{2} = (-1)^{j-1}$이고 $\sin\frac{\pi}{2} = 1$이므로 구하는 값은
$$
\begin{aligned}
&\frac{8}{\pi}\,e^{-1}\Bigl(e^{-1/4} - \frac{e^{-9/4}}{27} \\
&\qquad\quad + \frac{e^{-25/4}}{125} - \cdots\Bigr)
\end{aligned}
$$
이다. 괄호 안은 절댓값이 줄어들어 $0$으로 가고 부호가 번갈아 바뀌는 급수이므로, 첫 항에서 끊은 오차는 둘째 항의 크기를 넘지 않는다([[alternating-series-test|교대급수 판정법]]의 (1)). 첫 항은 $\frac{8}{\pi}e^{-5/4} = 0.7296$이고 둘째 항의 크기는 $\frac{8}{27\pi}e^{-13/4} = 0.00366 < 0.0037$이다. 실제 값은 $0.7259$이다.
:::

:::exercise[한쪽 끝만 단열된 막대]
막대 $[0, 1]$의 왼쪽 끝은 온도 $0$으로 지키고 오른쪽 끝은 단열했다. 처음 온도는 $f(x) = x(2 - x)$이다. 다음을 만족하는 연속함수 $u : [0, 1] \times [0, \infty) \to \mathbb{R}$를 찾는다.

- $(0, 1) \times (0, \infty)$에서 열방정식의 해이고, 거기서 $\partial_1u$, $\partial_1\partial_1u$, $\partial_tu$는 $(0, 1] \times (0, \infty)$의 연속함수로 늘어난다.
- $u(x, 0) = f(x)$, $u(0, t) = 0$이고, 늘어난 $\partial_1u$는 $t > 0$에서 $\partial_1u(1, t) = 0$이다.

1. 이런 $u$는 많아야 하나이고, $(0, 2)$에서 어떤 디리클레 문제의 열흐름을 제한한 것임을 보여라.
2. $u$를 급수로 적고, 단열된 끝의 온도 $u(1, 1)$을 유효숫자 네 자리까지 구하라.
3. 오른쪽 끝도 온도 $0$으로 지킬 때와 견주어, 오래 지난 뒤 식는 빠르기는 몇 배로 느린가?
:::

:::solution
**1.** $u$가 그런 함수라 하자. $1 < x \le 2$에서 $w(x, t) = u(2 - x, t)$, $0 \le x \le 1$에서 $w = u$로 둔다. $w$는 $[0, 2] \times [0, \infty)$에서 연속이고 $x = 0$과 $x = 2$에서 $0$이다. $x = 1$의 왼쪽에서 $\partial_1w$는 $0$으로 가고, 오른쪽에서는 $-\partial_1u(2 - x, t)$이므로 역시 $0$으로 간다. 평균값 정리에 의해 $\partial_1w(1, t) = 0$이 있고 $\partial_1w$는 $x = 1$에서도 연속이다. $\partial_1\partial_1w$는 왼쪽에서 $\partial_1\partial_1u(x, t)$, 오른쪽에서 $\partial_1\partial_1u(2 - x, t)$이므로 두 쪽의 극한이 같고, 같은 까닭으로 $x = 1$에서도 있고 연속이다. $\partial_tw$도 $x = 1$까지 이어진다. $0 < x < 1$에서 $u(x, t) - u(x, s) = \int_s^t \partial_tu(x, \sigma)\,d\sigma$이고, $x \to 1$로 보내면 $u(1, \cdot)$의 도함수가 늘어난 $\partial_tu(1, \cdot)$이기 때문이다. 따라서 $w$는 $(0, 2) \times (0, \infty)$에서 열방정식의 해이다.

$w(x, 0)$은 $x \le 1$에서 $x(2 - x)$이고 $x > 1$에서 $(2 - x)x$이므로 $[0, 2]$ 전체에서 $x(2 - x)$이다. 이것은 양 끝에서 $0$인 연속함수이고 구간은 바깥 공 조건을 만족하므로, [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)에 의해 $w$는 $(0, 2)$에서 $x(2 - x)$의 열흐름 하나뿐이다. 그러므로 $u$도 많아야 하나이다.

거꾸로 그 열흐름 $w$를 $[0, 1]$로 제한한 것은 조건을 만족한다. $w(2 - x, t)$도 같은 처음 온도의 열흐름이므로 유일성에 의해 $w(2 - x, t) = w(x, t)$이고, $w$는 $(0, 2) \times (0, \infty)$에서 매끄러우므로(같은 항목의 (2)) $x = 1$에서 미분하여 $\partial_1w(1, t) = 0$을 얻는다.

**2.** 길이 $2$인 구간에서 계수는 앞 문제와 같은 부분적분으로
$$
\begin{aligned}
b_m &= \int_0^2 y(2 - y)\sin\frac{m\pi y}{2}\,dy \\
&= \frac{16}{m^3\pi^3}\bigl(1 - (-1)^m\bigr)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
u(x, t) &= \frac{32}{\pi^3}\sum_{j=1}^{\infty} \frac{e^{-(2j-1)^2\pi^2t/4}}{(2j-1)^3} \\
&\qquad \cdot \sin\frac{(2j-1)\pi x}{2}
\end{aligned}
$$
이다. $x = 1$, $t = 1$에서 부호가 번갈아 바뀌고 크기가 줄어드는 급수이므로 첫 항과의 차는 둘째 항의 크기 $\frac{32}{27\pi^3}e^{-9\pi^2/4} < 10^{-11}$ 이하이다. 첫 항은 $\frac{32}{\pi^3}e^{-\pi^2/4} = 0.08752$이다.

**3.** 첫 계수가 $0$이 아니므로 온도는 $e^{-\pi^2t/4}$의 빠르기로 준다. 두 끝이 모두 $0$인 길이 $1$의 막대는 첫 고윳값이 $\pi^2$이다([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)). 지수가 $4$분의 $1$이므로 네 배 느리다. 단열된 끝은 길이가 두 배인 막대의 한가운데와 같다.
:::

:::exercise[정사각형 둘 사이에 끼인 물체의 가운데 온도]
$\Omega \subset \mathbb{R}^2$는 유계 열린집합이고 경계의 모든 점에서 바깥 공 조건을 만족하며
$$
\Bigl(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\Bigr)^2 \subseteq \Omega \subseteq (-1, 1)^2
$$
이라 하자. 원판 $B(0, 1)$이 그 예이다. 처음 온도가 $1$(상수함수가 주는 $\mathbf{L}^2(\Omega)$의 원소)이고 경계를 $0$으로 지킬 때 원점의 온도를 $U_\Omega(t)$라 하자.

1. $U_\Omega$는 $\Omega$가 커지면 줄지 않음을 보여라.
2. $0.225 \le U_\Omega(0.2) \le 0.605$임을 보여라.
3. 원판 $B(0, 1)$에서 $U_\Omega(0.2)$를 소수 셋째 자리까지 구하라. $j_{0,1} = 2.4048$, $\operatorname{J}_1(j_{0,1}) = 0.5191$, $j_{0,2} = 5.5201$, $\operatorname{J}_1(j_{0,2}) = -0.3403$을 써도 된다.
:::

:::solution
**1.** [[dirichlet-heat-kernel-of-a-domain|영역의 열핵과 열 자취]]의 (2)에 의해 $U_\Omega(t) = \int_\Omega p_\Omega(0, y, t)\,dy$이다. $\Omega \subseteq \Omega'$이 둘 다 바깥 공 조건을 만족하면 그 항목의 (4)에 의해 $0 \le p_\Omega \le p_{\Omega'}$이므로
$$
\begin{aligned}
U_\Omega(t) &\le \int_\Omega p_{\Omega'}(0, y, t)\,dy \\
&\le \int_{\Omega'} p_{\Omega'}(0, y, t)\,dy \\
&= U_{\Omega'}(t)
\end{aligned}
$$
이다.

**2.** 길이가 $\ell$인 구간의 처음 온도가 $1$일 때 한가운데의 온도를 $s_\ell(t)$라 하자. 상수함수 $1$은 두 상수함수 $1$의 곱이므로 [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (2)에 의해 한 변이 $\ell$인 정사각형의 가운데 온도는 $s_\ell(t)^2$이고
$$
\begin{aligned}
s_\ell(t) &= \sum_{j=1}^{\infty} (-1)^{j-1}\frac{4}{(2j-1)\pi} \\
&\qquad \cdot e^{-(2j-1)^2\pi^2t/\ell^2}
\end{aligned}
$$
이다. 크기가 줄어드는 교대급수이므로 $s_\ell$은 첫 항 이하이고, 첫 항에서 둘째 항의 크기를 뺀 것 이상이다.

$\ell = 2$, $t = 0.2$이면 첫 항은 $\frac{4}{\pi}e^{-\pi^2/20} < 0.7774$이므로 바깥 정사각형의 값은 $0.7774^2 < 0.605$이다. $\ell = \sqrt{2}$이면 첫 항은 $\frac{4}{\pi}e^{-\pi^2/10} > 0.4745$이고 둘째 항의 크기는 $\frac{4}{3\pi}e^{-9\pi^2/10} < 0.0001$이므로 $s_\ell > 0.4744$이고, 안쪽 정사각형의 값은 $0.4744^2 > 0.225$이다. 1을 두 번 쓰면 주장이 나온다. 정사각형은 볼록하므로 바깥 공 조건을 만족한다([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (i)).

**3.** 변수분리 항목의 (3)에서 $R = 1$, $\varphi = 1$이고 $\operatorname{J}_0(0) = 1$이므로
$$
U_\Omega(t) = \sum_{k=1}^{\infty} \frac{2}{j_{0,k}\operatorname{J}_1(j_{0,k})}\,e^{-j_{0,k}^2t}
$$
이다. $t = 0.2$에서 첫 항은 $1.6020 \cdot e^{-1.1566} = 0.5039$, 둘째 항은 $-1.0647 \cdot e^{-6.0943} = -0.0024$이다. 셋째 항은 $j_{0,3} = 8.654$에서 지수가 $e^{-14.98}$이어서 $10^{-6}$보다 작고 그 뒤는 더 작다. 값은 $0.501$이다. 2의 범위에 든다.
:::

:::exercise[식는 빠르기와 같은 빠르기로 줄어드는 열원]
막대 $[0, 1]$의 두 끝을 $0$으로 지키고, 처음 온도는 $0$이며, 실수 $\beta$에 대하여 열원이 $F(x, t) = e^{-\beta t}\sin\pi x$이다.

1. $\beta \ne \pi^2$일 때의 해를 구하라.
2. $\beta = \pi^2$일 때의 해를 구하고, 막대가 가장 뜨거워지는 때와 그 온도를 구하라.
3. $0 < \beta$일 때, 오래 지난 뒤 온도가 줄어드는 빠르기는 $\beta$가 $\pi^2$보다 작은가, 같은가, 큰가에 따라 어떻게 다른가?
:::

:::solution
$F$는 $\mathbb{R}^2$에서 매끄럽고 처음 온도와 경계 온도가 $0$이므로, [[heat-problem-with-source-and-boundary-data|열원과 변하는 경계 온도]]의 (2)를 $G = 0$으로 쓰면 해가 정확히 하나 있다. 따라서 아래에서는 조건을 만족하는 함수를 하나 찾으면 된다. $F$가 첫 고유함수의 상수배이므로 $u = w(t)\sin\pi x$로 둔다. $w' = -\pi^2w + e^{-\beta t}$, $w(0) = 0$이면 $u$는 방정식과 조건을 모두 만족한다. [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (3)에 의해
$$
w(t) = e^{-\pi^2t}\int_0^t e^{(\pi^2 - \beta)s}\,ds
$$
이다.

**1.** $\beta \ne \pi^2$이면 적분하여
$$
u(x, t) = \frac{e^{-\beta t} - e^{-\pi^2t}}{\pi^2 - \beta}\sin\pi x
$$
이다.

**2.** $\beta = \pi^2$이면 $u(x, t) = t\,e^{-\pi^2t}\sin\pi x$이다. $te^{-\pi^2t}$의 도함수는 $(1 - \pi^2t)e^{-\pi^2t}$이므로 $t = \frac{1}{\pi^2}$에서 가장 크다. 그때 막대의 가운데 $x = \frac{1}{2}$가 가장 뜨겁고 온도는 $\frac{1}{\pi^2e} = 0.0373$이다.

**3.** $\beta < \pi^2$이면 $e^{\beta t}u \to \frac{\sin\pi x}{\pi^2 - \beta}$이므로 온도는 열원의 빠르기 $e^{-\beta t}$으로 준다. $\beta > \pi^2$이면 $e^{\pi^2t}u \to \frac{\sin\pi x}{\beta - \pi^2}$이므로 막대가 저절로 식는 빠르기 $e^{-\pi^2t}$으로 준다. 둘 가운데 느린 쪽이 남는다. $\beta = \pi^2$이면 $e^{-\pi^2t}$보다 $t$배 느리다.
:::

:::exercise[공껍질의 온도: 방법을 고르라]
$\Omega = \{x \in \mathbb{R}^3 : 1 < \lVert x \rVert < 2\}$의 안쪽 면은 온도 $1$, 바깥쪽 면은 온도 $0$으로 지킨다. 처음 온도는, $r = \lVert x \rVert$로 쓸 때
$$
f(x) = \frac{2}{r} - 1 + \frac{\sin\pi(r - 1)}{r}
$$
이다.

1. 어떤 방법으로 풀지 까닭과 함께 정하고 해를 구하라. 다른 방법은 왜 막히거나 품이 더 드는가?
2. 공껍질 $\Omega$의 첫 디리클레 고윳값을 구하라.
:::

:::solution
**방법을 정한다.** 경계 온도가 시각에 따르지 않으므로 먼저 정상해를 뺀다. 남는 문제는 경계 온도가 $0$이고, 처음 온도가 $r$만의 함수이다. 경계도 회전해도 그대로이므로 해를 $v = \varphi(r, t)$로 찾는다. $r > 0$에서 $\partial_jr = x_j/r$이므로 $\operatorname{lap}v = \varphi'' + \frac{2}{r}\varphi'$이고(프라임은 $r$에 대한 미분이다), $\varphi = \omega/r$로 두면
$$
\operatorname{lap}v = \frac{\omega''}{r}
$$
이다. 곧 $\omega = rv$는 길이 $1$인 막대 $1 < r < 2$의 열방정식을 만족하고 두 끝에서 $0$이다. 껍질의 문제가 막대의 문제로 줄었으므로 사인 급수로 푼다.

**다른 방법.** 처음부터 공껍질의 모든 고유함수로 펼치려면 방향에 따라 변하는 고유함수까지 구하고 거기에 곱한 계수가 모두 $0$임을 확인해야 한다. 영상법은 벽이 휘어 있어 쓸 수 없다([[image-method-for-the-heat-equation|열방정식의 영상법]]의 "안 되는 때"). 정상해를 빼지 않고 바로 급수로 펼치면, 급수의 모든 항이 경계에서 $0$인데 안쪽 면의 온도는 $1$이어서 안쪽 면에서 맞지 않는다.

**1.** $U_\infty(x) = \frac{2}{r} - 1$은 위의 식에서 $\omega = 2 - r$인 경우이므로 $\operatorname{lap}U_\infty = 0$이고, $r = 1$에서 $1$, $r = 2$에서 $0$이다. $z = u - U_\infty$는 처음에 $\frac{\sin\pi(r - 1)}{r}$이고 경계에서 $0$이다. $\omega$의 문제의 해는 $e^{-\pi^2t}\sin\pi(r - 1)$이므로
$$
\begin{aligned}
u(x, t) &= \frac{2}{r} - 1 \\
&\quad + e^{-\pi^2t}\,\frac{\sin\pi(r - 1)}{r}
\end{aligned}
$$
가 후보이다. 이 함수는 $\overline{\Omega} \times [0, \infty)$에서 연속이고, 위의 계산에 의해 $\partial_tu = \operatorname{lap}u$이며, 경계 온도와 처음 온도가 맞는다. $\Omega$는 볼록 열린집합 $B(0, 2)$에서 닫힌 공 하나를 뺀 것이므로 바깥 공 조건을 만족한다([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (iii)). 따라서 [[heat-problem-with-source-and-boundary-data|열원과 변하는 경계 온도]]의 (1)에 의해 이것이 하나뿐인 해이다($g = U_\infty$는 원점을 뺀 곳에서 매끄럽고, 원점은 $\overline{\Omega}$에 들지 않는다).

**2.** $\Phi(x) = \frac{\sin\pi(r - 1)}{r}$는 $\overline{\Omega}$를 포함하는 열린집합에서 매끄럽고 경계에서 $0$이며 $-\operatorname{lap}\Phi = \pi^2\Phi$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega\Phi$는 고윳값 $\pi^2$의 고유벡터이다. $\pi^2$이 첫 고윳값 $\lambda_1$이 아니라고 하자. 서로 다른 고윳값의 고유벡터는 직교하므로 $\int_\Omega \Phi U_1 = 0$이다. 그런데 $\Omega$는 연결이므로(두 점을 반지름 방향의 선분과 구면 위의 호로 이을 수 있다) [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (4)에 의해 $U_1$은 $\Omega$에서 $0$이 되지 않고, 연속이므로 부호가 하나이다. $\Omega$에서 $\Phi > 0$이므로 $\int_\Omega \Phi U_1 \ne 0$이 되어 모순이다. 따라서 $\lambda_1 = \pi^2$이다. 두께가 $1$인 평평한 벽의 첫 고윳값과 같다.
:::

:::exercise[지수의 빠르기로 식지 않는 반직선]
1. $x \ge 0$, $t \ge 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \frac{x}{(1 + t)^{3/2}} \\
   &\quad \cdot \exp\Bigl(-\frac{x^2}{4(1 + t)}\Bigr)
   \end{aligned}
   $$
   이라 하자. $u$는 $(0, \infty) \times (0, \infty)$에서 열방정식의 해이고, 끝의 온도가 $0$이며 유계임을 보여라. 각 시각의 최댓값을 구하라.
2. 유계 영역의 디리클레 문제에서는 온도의 최댓값이 어떤 $C$와 $\lambda > 0$에 대하여 $t \ge 1$에서 $Ce^{-\lambda t}$ 이하이다. 1의 $u$에서는 그런 $C$, $\lambda$가 없음을 보이고, 유계 영역의 어느 사실이 반직선에서 빠지는지 설명하라.
:::

:::solution
**1.** $s = 1 + t$로 쓰면 $u = xs^{-3/2}e^{-x^2/(4s)}$이고
$$
\begin{aligned}
\partial_tu &= \Bigl(-\frac{3}{2s} + \frac{x^2}{4s^2}\Bigr)u, \\
\partial_1u &= s^{-3/2}\Bigl(1 - \frac{x^2}{2s}\Bigr)e^{-x^2/(4s)}, \\
\partial_1\partial_1u &= s^{-3/2}\Bigl(-\frac{x}{s} - \frac{x}{2s} \\
&\qquad\quad + \frac{x^3}{4s^2}\Bigr)e^{-x^2/(4s)} \\
&= \Bigl(-\frac{3}{2s} + \frac{x^2}{4s^2}\Bigr)u
\end{aligned}
$$
이므로 해이다. $u(0, t) = 0$이다. 둘째 식에서 $\partial_1u$는 $x < \sqrt{2s}$에서 양수, $x > \sqrt{2s}$에서 음수이므로 시각 $t$의 최댓값은 $x = \sqrt{2(1 + t)}$에서
$$
\sqrt{2}\,e^{-1/2}\,\frac{1}{1 + t}
$$
이다. 이것은 $\sqrt{2}\,e^{-1/2}$ 이하이고 $u \ge 0$이므로 $u$는 유계이다.

**2.** $t \ge 1$인 모든 $t$에서 최댓값이 $Ce^{-\lambda t}$ 이하라면 $\sqrt{2}\,e^{-1/2} \le C(1 + t)e^{-\lambda t}$인데, $\lambda > 0$이면 오른쪽은 $t \to \infty$일 때 $0$으로 가므로 모순이다.

유계 영역에서는 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (2)와 (4)처럼 해가 고유함수의 급수이고 가장 작은 고윳값 $\lambda_1$이 양수여서 $e^{-\lambda_1t}$의 빠르기가 나온다. 반직선은 아무리 긴 구간 $(0, \ell)$도 포함하고, 그 구간의 첫 고윳값 $\frac{\pi^2}{\ell^2}$은 $\ell$이 커지면 $0$으로 간다([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)). 모든 구간에 함께 쓸 수 있는 양수의 빠르기가 없는 것이다.
:::
