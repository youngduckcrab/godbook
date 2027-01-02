---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[두 다항식 온도와 45도 돌리기]
$\mathbb{R}^2$에서 처음 온도가 다음과 같은 열방정식의 다항식 해를 하나씩 구하라.

1. $u(x, 0) = x_1^2x_2^2$
2. $v(x, 0) = (x_1^2 - x_2^2)^2$. 1의 답을 써서 구하라.
3. 2의 처음 온도는 그대로 두고 방정식을 $\partial_tv = 3\operatorname{lap}v$로 바꾸면 답은 어떻게 되는가?
:::

:::solution
**1.** $n = 1$에서 $x^2 + 2t$는 열방정식의 해이다($\partial_t$도 $\partial_1\partial_1$도 $2$를 준다). [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (4)에 의해 곱
$$
u(x, t) = (x_1^2 + 2t)(x_2^2 + 2t)
$$
은 $\mathbb{R}^2$에서 열방정식의 해이고, $t = 0$에서 $x_1^2x_2^2$이다.

**2.** $Px = \frac{1}{\sqrt{2}}(x_1 + x_2,\ x_1 - x_2)$로 정한 $P$는 직교행렬이고
$$
\begin{aligned}
u(Px, 0) &= \frac{(x_1 + x_2)^2(x_1 - x_2)^2}{4} \\
&= \frac{(x_1^2 - x_2^2)^2}{4}
\end{aligned}
$$
이다. ℝⁿ 의 열방정식의 (2)의 (i)에 의해 $u(Px, t)$는 해이고, 그 $4$배도 해이다. 따라서
$$
\begin{aligned}
&v(x, t) = 4u(Px, t) \\
&\ = \bigl((x_1 + x_2)^2 + 4t\bigr) \\
&\qquad \cdot \bigl((x_1 - x_2)^2 + 4t\bigr) \\
&\ = (x_1^2 - x_2^2)^2 + 8t\lVert x \rVert^2 + 16t^2
\end{aligned}
$$
이다. 마지막 줄에서 $(x_1 + x_2)^2 + (x_1 - x_2)^2 = 2\lVert x \rVert^2$을 썼다.

**3.** 같은 항목의 (3)에 의해 $v(x, 3t)$가 답이다. 곧
$$
(x_1^2 - x_2^2)^2 + 24t\lVert x \rVert^2 + 144t^2
$$
이다.
:::

:::exercise[한쪽으로 갈수록 열이 잘 통하는 막대]
$0 < x < 1$에 놓인 막대의 전도율이 $A(x) = 1 + x$이고 열원은 없다. 온도 $u$가 시각에 따라 변하지 않는다고 하자.

1. 왼쪽 끝의 온도가 $1$, 오른쪽 끝의 온도가 $0$일 때 온도와 열류를 구하라. 온도가 $\frac{1}{2}$인 곳은 막대의 가운데인가?
2. 왼쪽 끝의 온도는 $1$이고, 오른쪽 끝에서는 온도가 $0$인 바깥으로 열류 $h\,u(1)$이 나간다고 하자. $h > 0$은 상수이다. 열류와 오른쪽 끝의 온도를 구하라. $h$가 한없이 커지면 어떻게 되는가?
:::

:::solution
$\partial_tu = 0$이고 열원이 없으므로 [[heat-conduction-model|열전도의 모형]]의 (1)에 의해
$$
\bigl((1 + x)u'(x)\bigr)' = 0
$$
이다. 비열과 밀도는 나타나지 않는다. 그러므로 열류 $q = -(1 + x)u'(x)$는 막대 전체에서 같은 상수이다. 이것을 $J$라 하면 $u'(x) = -\frac{J}{1 + x}$이고, $u(0) = 1$이므로
$$
u(x) = 1 - J\ln(1 + x)
$$
이다.

**1.** $u(1) = 0$이면 $J = \frac{1}{\ln 2}$이고
$$
u(x) = 1 - \frac{\ln(1 + x)}{\ln 2}
$$
이다. $u(x) = \frac{1}{2}$인 곳은 $1 + x = \sqrt{2}$, 곧 $x = \sqrt{2} - 1 = 0.414\cdots$이다. 가운데보다 왼쪽이다. 왼쪽은 열이 덜 통하므로 같은 열류를 보내는 데 더 가파른 기울기가 필요하다.

**2.** 오른쪽 끝의 조건은 $J = h\,u(1) = h(1 - J\ln 2)$이다. 따라서
$$
\begin{aligned}
J &= \frac{h}{1 + h\ln 2}, \\
u(1) &= \frac{1}{1 + h\ln 2}
\end{aligned}
$$
이다. $h \to \infty$이면 $J \to \frac{1}{\ln 2}$이고 $u(1) \to 0$이어서 1의 답이 된다. $h \to 0+$이면 $J \to 0$이고 막대의 온도는 어디서나 $1$에 가까워진다.
:::

:::exercise[가끔 쉬는 걷기]
$h > 0$, $0 \le p < 1$이다. 한 걸음마다 확률 $p$로 그 자리에 머물고, 나머지 확률을 반씩 나누어 왼쪽이나 오른쪽으로 $h$만큼 가는 걷기를 생각한다. 함수 $v : \mathbb{R} \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&(B_hv)(x) = p\,v(x) \\
&\quad + \frac{1 - p}{2}\bigl(v(x + h) + v(x - h)\bigr)
\end{aligned}
$$
로 둔다. $f : \mathbb{R} \to \mathbb{R}$가 유계이고 네 번 미분가능하며 모든 $x$에서 $|f^{(4)}(x)| \le M_4$라 하자. $u$는 $f$의 열핵 적분이다.

1. $m$이 자연수이고 $t = \dfrac{m(1 - p)h^2}{2}$이면 모든 $x$에서
   $$
   |B_h^mf(x) - u(x, t)| \le \frac{t\,h^2M_4}{3}
   $$
   임을 보여라.
2. $p = \frac{3}{4}$인 걷기가 $p = 0$인 걷기와 같은 온도에 가까워지려면 걸음 수가 몇 배여야 하는가?
:::

:::solution
**1.** $\sigma = \frac{(1 - p)h^2}{2} > 0$으로 두면 $t = m\sigma$이다. 유계인 연속함수 $v$의 열핵 적분의 시각 $\sigma$에서의 값을 $Sv$로 쓴다. 곧
$$
(Sv)(x) = \int_{-\infty}^{\infty} \mathsf{K}_{4\pi\sigma}(y)\,v(x - y)\,dy
$$
이다. 모든 점에서 $|v| \le C$이면 $|B_hv| \le C$이고, [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (4)에 의해 $|Sv| \le C$이다. 그 항목의 (6)의 (i)과 (ii)에 의해 $S(B_hv) = B_h(Sv)$이다. [[properties-of-heat-flow|열 흐름의 성질]]의 (1)에 의해 $S^mf(x) = u(x, m\sigma) = u(x, t)$이다.

*한 걸음의 오차.* $x$를 고정한다. [[taylor-theorem|테일러 정리]]의 (4)에 의해 모든 $y$에서
$$
\begin{aligned}
&f(x - y) = f(x) - f'(x)y \\
&\quad + \frac{f''(x)}{2}y^2 - \frac{f'''(x)}{6}y^3 + r(y), \\
&|r(y)| \le \frac{M_4y^4}{24}
\end{aligned}
$$
이다. $y = h$와 $y = -h$를 넣어 더하면 홀수 차수의 항이 지워지고
$$
\begin{aligned}
&|B_hf(x) - f(x) - \sigma f''(x)| \\
&\quad \le \frac{(1 - p)h^4M_4}{24} = \frac{\sigma h^2M_4}{12}
\end{aligned}
$$
이다. 또 [[heat-equation-on-the-line-examples|실수 전체 위의 열방정식의 예]]의 (1)의 (iii)에 의해 $\mathsf{K}_{4\pi\sigma}$를 곱한 $y^2$의 적분은 $2\sigma$, $y^4$의 적분은 $12\sigma^2$이고, $y$와 $y^3$의 적분은 홀함수의 것이라 $0$이다. 그래서
$$
\begin{aligned}
&|Sf(x) - f(x) - \sigma f''(x)| \\
&\quad \le \frac{M_4}{24}\cdot 12\sigma^2 = \frac{\sigma^2M_4}{2} \\
&\quad = \frac{(1 - p)\sigma h^2M_4}{4}
\end{aligned}
$$
이다. 두 식을 합하면 모든 $x$에서
$$
\begin{aligned}
&|B_hf(x) - Sf(x)| \\
&\quad \le \Bigl(\frac{1}{12} + \frac{1 - p}{4}\Bigr)\sigma h^2M_4 \\
&\quad \le \frac{\sigma h^2M_4}{3}
\end{aligned}
$$
이다.

*$m$걸음.* $B_h$와 $S$는 선형이고 순서를 바꿀 수 있으므로
$$
\begin{aligned}
&B_h^mf - S^mf \\
&\quad = \sum_{j=0}^{m-1} B_h^{m-1-j}S^j(B_hf - Sf)
\end{aligned}
$$
이다. $B_h$와 $S$는 절댓값의 상한을 키우지 않으므로 오른쪽의 항은 모두 $\frac{\sigma h^2M_4}{3}$ 이하이고, 합은 $m\sigma\cdot\frac{h^2M_4}{3} = \frac{t\,h^2M_4}{3}$ 이하이다.

**2.** $4$배이다. 시각 $t = \frac{m(1 - p)h^2}{2}$를 같게 하려면 $m(1 - p)$가 같아야 하고 $1 - p = \frac{1}{4}$이다. 쉬는 걸음은 퍼지는 모양을 바꾸지 않고 시계를 늦출 뿐이다. $p = 0$이면 1은 [[random-walk-and-diffusion|무작위 걷기의 극한과 확산]]의 (1)이다.
:::

:::exercise[한 구석만 차가운 평면]
평면의 처음 온도가 $x_1 < 0$이고 $x_2 < 0$인 곳에서 $0$, $x_1 > 0$이거나 $x_2 > 0$인 곳에서 $1$이다. $t > 0$에서 열방정식의 해이고, 처음 온도가 $0$인 열린 구석과 $1$인 열린 부분의 각 점에서 $t \to 0+$일 때 처음 온도로 수렴하는 유계 함수를 하나 구하라. 지금까지 배운 방법 가운데 어느 것을 쓸지 까닭과 함께 정하고, 다른 방법은 왜 더 어려운지도 적어라. 구한 답으로 $t \to \infty$일 때 각 점의 온도의 극한을 구하라.
:::

:::solution
**고르기.** 처음 온도는 크기 바꾸기 $x \to \lambda x$로 바뀌지 않는다. 그래서 [[similarity-method-for-the-heat-equation|닮음해의 방법]]을 바로 쓰면 $\alpha = 0$이고 $u = \varphi(x/\sqrt{t})$이다. 그러나 자료가 방사형이 아니어서 $\varphi$는 변수가 둘인 함수이고, 상미분방정식이 아니라 편미분방정식이 남는다. 변수를 나눌 수 있는지를 먼저 본다. 처음 온도 자체는 $x_1$의 함수와 $x_2$의 함수의 곱이 아니다. 그런데 $1$에서 뺀 것은 차가운 구석의 지시함수이므로 "$x_1 < 0$이면 $1$"과 "$x_2 < 0$이면 $1$"의 곱이다. 따라서 $1 - u$를 일차원 해의 곱으로 만든다.

**풀기.** [[error-function-and-step-data|오차함수와 계단 자료]]의 (3)의 해에서 $x$를 $-x$로 바꾼
$$
c(x, t) = \frac{1}{2}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
$$
는 처음 온도가 $x < 0$에서 $1$, $x > 0$에서 $0$인 해이다. [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (4)에 의해 $c(x_1, t)c(x_2, t)$는 평면의 열방정식의 해이다. 그래서
$$
\begin{aligned}
&u(x, t) = 1 - \frac{1}{4}\operatorname{erfc}\Bigl(\frac{x_1}{2\sqrt{t}}\Bigr) \\
&\qquad \cdot \operatorname{erfc}\Bigl(\frac{x_2}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
로 둔다. $0 < c < 1$이므로 $0 < u < 1$이다.

**확인.** $x_1 < 0$, $x_2 < 0$이면 $t \to 0+$일 때 두 인수 $c(x_1, t)$, $c(x_2, t)$가 모두 $1$로 가므로 $u \to 0$이다. $x_1 > 0$이면 $c(x_1, t) \to 0$이고 다른 인수는 $1$보다 작으므로 $u \to 1$이다. $x_2 > 0$일 때도 같다.

**오래 지난 뒤.** $x$를 고정하고 $t \to \infty$로 보내면 $\operatorname{erfc}$의 인자가 $0$으로 가고 $\operatorname{erfc} 0 = 1$이므로 $u(x, t) \to \frac{3}{4}$이다. 원점에서는 모든 $t > 0$에서 온도가 $\frac{3}{4}$이다. 평면의 넷 가운데 세 구석이 뜨거웠던 것과 맞는다.
:::

:::exercise[켰다가 끈 히터]
처음 온도가 $0$인 반직선 $x \ge 0$의 끝에서, 시각 $0$부터 $1$까지는 열류 $1$을 안으로 보내고 그 뒤에는 끝을 단열한다. 전도율과 확산계수는 $1$이다. [[constant-flux-and-contact-temperature|정해진 열류와 접촉 온도]]의 (1)의 $w$를 쓴다.

1. 온도 $u$를 $w$로 적고, 그것이 조건을 만족하는지 확인하라.
2. 끝의 온도가 가장 높은 때는 언제인가? 가장 높을 때의 절반이 되는 시각과 $\frac{1}{10}$이 되는 시각을 구하라. 절반과 $\frac{1}{10}$은 히터를 끈 뒤의 것을 말한다.
3. $x > 0$인 점의 온도는 히터를 끈 바로 뒤에도 얼마 동안 오르는 것을 보여라.
:::

:::solution
**1.** $t \le 1$이면 $u(x, t) = w(x, t)$, $t > 1$이면
$$
u(x, t) = w(x, t) - w(x, t - 1)
$$
이다. 시각 $1$부터 열류 $-1$을 더 보낸 것과 같다.

$w(x, 0) = 0$이고 $w$가 연속이므로 $u$는 $[0, \infty) \times [0, \infty)$에서 연속이다. 끝의 열류는 $0 < t < 1$에서 $1$, $t > 1$에서 $1 - 1 = 0$이다. $x > 0$에서 $t = 1$을 지날 때도 방정식이 성립하는지 본다. $t \le 0$에서 $w = 0$으로 늘인 함수가 $x > 0$에서 해이면 된다. $t > 0$에서
$$
\begin{aligned}
\partial_1w(x, t) &= -\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr), \\
\partial_tw(x, t) &= \partial_1\partial_1w(x, t) \\
&= \frac{1}{\sqrt{\pi t}}e^{-x^2/(4t)}
\end{aligned}
$$
이고, $x \ge \delta > 0$인 곳에서 $t \to 0+$이면 이들은 고르게 $0$으로 간다. 또 $0 \le w(x, t) \le 2\sqrt{t/\pi}\,e^{-x^2/(4t)}$이므로 $\frac{w(x, t)}{t} \to 0$이어서 $t = 0$에서의 시각에 대한 미분계수는 $0$이다. 따라서 늘인 함수의 편도함수는 $x > 0$에서 모두 있고 연속이며 방정식이 성립한다.

**2.** $w(0, t) = 2\sqrt{t/\pi}$이므로 $t \le 1$에서 끝의 온도는 오르고, $t > 1$에서는
$$
\begin{aligned}
u(0, t) &= \frac{2}{\sqrt{\pi}}\bigl(\sqrt{t} - \sqrt{t - 1}\bigr) \\
&= \frac{2}{\sqrt{\pi}}\cdot\frac{1}{\sqrt{t} + \sqrt{t - 1}}
\end{aligned}
$$
이라 내린다. 가장 높은 때는 $t = 1$이고 그 값은 $\frac{2}{\sqrt{\pi}}$이다.

$\lambda > 1$이고 온도가 그 $\frac{1}{\lambda}$배이면 $\sqrt{t} + \sqrt{t - 1} = \lambda$, $\sqrt{t} - \sqrt{t - 1} = \frac{1}{\lambda}$이므로 $\sqrt{t} = \frac{1}{2}\bigl(\lambda + \frac{1}{\lambda}\bigr)$이다. $\lambda = 2$이면 $\sqrt{t} = \frac{5}{4}$, $t = \frac{25}{16}$이고, $\lambda = 10$이면 $\sqrt{t} = 5.05$, $t = 25.5025$이다. 절반으로 식는 데는 히터를 켠 시간의 $0.5625$배가 걸리지만, $\frac{1}{10}$로 식는 데는 $24$배가 넘게 걸린다.

**3.** $x > 0$을 고정한다. 1에서 본 것처럼 $u(x, \cdot)$의 도함수는 $t = 1$을 지나며 연속이고
$$
\partial_tu(x, 1) = \frac{1}{\sqrt{\pi}}e^{-x^2/4} > 0
$$
이다. 따라서 $t = 1$의 가까이에서 $\partial_tu(x, t) > 0$이고, $1$보다 조금 큰 $t$까지 온도는 계속 오른다. 끝에서 들어온 열이 그 점에 아직 닿는 중이다. 끝 $x = 0$에서는 이 말이 거짓이다.
:::

:::exercise[공간의 한 점에서 쉬지 않고 나오는 열]
온도가 $0$인 공간 $\mathbb{R}^3$의 원점에서 시각 $0$부터 단위 시간마다 열 $1$이 쉬지 않고 나온다. 곧 $x \ne 0$, $t > 0$에서 온도 $u$는 열방정식의 해이고, $x \ne 0$이면 $t \to 0+$일 때 $u(x, t) \to 0$이며, $u$는 $r = \lVert x \rVert$와 $t$만의 함수 $u(r, t)$이고 모든 $t > 0$에서
$$
4\pi\int_0^\infty r^2u(r, t)\,dr = t
$$
이다. 이런 온도를 하나 구하라. 어느 방법을 쓸지 까닭과 함께 정하고, 오랜 시간이 지난 뒤의 온도를 말하라.
:::

:::solution
**고르기.** 공간에서 원점을 뺀 영역도, 처음 온도 $0$도 크기를 바꾸어 그대로이고, 길이의 잣대가 되는 상수가 없다. 그래서 [[similarity-method-for-the-heat-equation|닮음해의 방법]]을 쓴다. 일차원 해의 곱은 쓸 수 없다. 자료가 좌표마다 나뉘지 않기 때문이다. 같은 항목의 (2)의 점 열원 $\alpha = \frac{3}{2}$도 아니다. 그것은 한 번에 나온 열이라 전체 열이 시각에 따라 변하지 않는다. 그런 순간 열원을 시각마다 놓아 더하는 길도 생각할 수 있지만, 그 합이 해라는 것을 따로 보여야 한다.

**지수.** $u = t^{-\alpha}\varphi(\eta)$, $\eta = r/\sqrt{t}$로 두면 전체 열은
$$
\begin{aligned}
&4\pi\int_0^\infty r^2u\,dr \\
&\ = 4\pi t^{3/2 - \alpha}\int_0^\infty \eta^2\varphi(\eta)\,d\eta
\end{aligned}
$$
이다. 이것이 $t$이려면 $\alpha = \frac{1}{2}$이다.

**모양 함수.** 그 항목의 (1)의 (ii)에서 $n = 3$, $\alpha = \frac{1}{2}$이면
$$
\varphi'' + \Bigl(\frac{2}{\eta} + \frac{\eta}{2}\Bigr)\varphi' + \frac{1}{2}\varphi = 0
$$
이다. $\varphi = \psi/\eta$로 두면
$$
\begin{aligned}
\varphi' &= \frac{\psi'}{\eta} - \frac{\psi}{\eta^2}, \\
\varphi'' &= \frac{\psi''}{\eta} - \frac{2\psi'}{\eta^2} + \frac{2\psi}{\eta^3}
\end{aligned}
$$
이므로 대입하면 $\frac{1}{\eta}\bigl(\psi'' + \frac{\eta}{2}\psi'\bigr) = 0$이 된다. 그러므로 $\psi'$은 $e^{-\eta^2/4}$의 상수배이고 $\psi = a + c\operatorname{erfc}\frac{\eta}{2}$이다.

$u = t^{-1/2}\varphi(r/\sqrt{t}) = \frac{1}{r}\psi(r/\sqrt{t})$이다. $r$를 고정하고 $t \to 0+$로 보내면 $u \to \frac{a}{r}$이므로 $a = 0$이다. 전체 열은 $r = 2\sqrt{t}\,z$로 바꾸어
$$
\begin{aligned}
&4\pi c\int_0^\infty r\operatorname{erfc}\Bigl(\frac{r}{2\sqrt{t}}\Bigr)dr \\
&\ = 16\pi ct\int_0^\infty z\operatorname{erfc} z\,dz
\end{aligned}
$$
이다. 부분적분하면 $\int_0^\infty z\operatorname{erfc} z\,dz = \frac{1}{\sqrt{\pi}}\int_0^\infty z^2e^{-z^2}dz = \frac{1}{4}$이다([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (4)). 따라서 $c = \frac{1}{4\pi}$이고
$$
u(x, t) = \frac{1}{4\pi\lVert x \rVert}\operatorname{erfc}\Bigl(\frac{\lVert x \rVert}{2\sqrt{t}}\Bigr)
$$
이다.

**확인.** $\varphi$가 상미분방정식을 만족하므로 (1)의 (ii)에 의해 $u$는 $x \ne 0$, $t > 0$에서 해이고, 나머지 두 조건은 위에서 확인했다.

**오래 지난 뒤.** $x \ne 0$을 고정하고 $t \to \infty$로 보내면 $u(x, t)$는 늘어나면서 $\frac{1}{4\pi\lVert x \rVert}$로 간다. 열이 끝없이 나오는데도 각 점의 온도는 한없이 오르지 않는다. 극한 $\frac{1}{4\pi\lVert x \rVert}$은 원점 밖에서 조화함수이고, 그래서 그 자체로 시각에 따라 변하지 않는 해이다.
:::

:::exercise[녹는 얼음의 열 장부]
[[stefan-problem-with-one-phase|한 상(相) 스테판 문제의 닮음해]]의 (1)의 $s$, $u$, $\ell_0$을 쓴다. 시각 $0$부터 $t$까지 벽 $x = 0$에서 들어온 열을
$$
Q(t) = -\int_0^t \partial_1u(0, \tau)\,d\tau
$$
라 하자($0$에서 이상적분이다).

1. $Q(t)$를 구하라.
2. 모든 $t > 0$에서
   $$
   Q(t) = \int_0^{s(t)} u(x, t)\,dx + \frac{s(t)}{B}
   $$
   임을 계산으로 확인하라. 두 항은 차례로 물을 데운 열과 얼음을 녹인 열이다.
3. 들어온 열 가운데 얼음을 녹인 몫은 시각과 무관하게 $e^{-\ell_0^2}$이고, $e^{-B/2}$ 이상임을 보여라.
:::

:::solution
**1.** $\partial_1u(0, \tau) = -\dfrac{1}{\operatorname{erf}\ell_0}\cdot\dfrac{1}{\sqrt{\pi\tau}}$이므로
$$
Q(t) = \frac{2}{\operatorname{erf}\ell_0}\sqrt{\frac{t}{\pi}}
$$
이다.

**2.** 부분적분하면 $\int_0^{\ell_0} \operatorname{erf} z\,dz = \ell_0\operatorname{erf}\ell_0 - \frac{1}{\sqrt{\pi}}\bigl(1 - e^{-\ell_0^2}\bigr)$이다. $x = 2\sqrt{t}\,z$로 바꾸면
$$
\begin{aligned}
&\int_0^{s(t)} u(x, t)\,dx \\
&\ = 2\sqrt{t}\int_0^{\ell_0}\Bigl(1 - \frac{\operatorname{erf} z}{\operatorname{erf}\ell_0}\Bigr)dz \\
&\ = \frac{2\sqrt{t}}{\sqrt{\pi}\operatorname{erf}\ell_0}\bigl(1 - e^{-\ell_0^2}\bigr) \\
&\ = \bigl(1 - e^{-\ell_0^2}\bigr)Q(t)
\end{aligned}
$$
이다. 한편 $B = \sqrt{\pi}\,\ell_0e^{\ell_0^2}\operatorname{erf}\ell_0$이므로
$$
\begin{aligned}
\frac{s(t)}{B} &= \frac{2\ell_0\sqrt{t}}{\sqrt{\pi}\,\ell_0e^{\ell_0^2}\operatorname{erf}\ell_0} \\
&= e^{-\ell_0^2}Q(t)
\end{aligned}
$$
이다. 더하면 $Q(t)$이다.

**3.** 몫이 $e^{-\ell_0^2}$인 것은 2의 마지막 식이다. 같은 항목의 (2)에서 $\ell_0^2 \le \frac{B}{2}$이므로 $e^{-\ell_0^2} \ge e^{-B/2}$이다. $B$가 작으면 들어온 열이 거의 모두 얼음을 녹이는 데 쓰인다. 예를 들어 $B = 1$이면 $\ell_0 = 0.6200\cdots$이고 몫은 $0.680\cdots$이며, 어림이 주는 값은 $e^{-1/2} = 0.606\cdots$이다.
:::

:::exercise[점마다 유계인 것으로는 모자란다]
[[error-function-and-step-data|오차함수와 계단 자료]]의 (4)는 해가 유계라고 가정한다. 이 가정을 "$x$마다 $t$의 함수로서 유계이고 $t$마다 $x$의 함수로서 유계이다"로 바꾸면 결론이 거짓임을 보여라. $t > 0$에서
$$
w(x, t) = \frac{x}{t^{3/2}}e^{-x^2/(4t)}
$$
이고 $x \ne 0$이면 $w(x, 0) = 0$인 함수를 써라. 이 $w$는 어느 길로 원점에 다가갈 때 한없이 커지는가?
:::

:::solution
[[heat-kernel|열핵]]의 (1)에 의해 $w = -4\sqrt{\pi}\,\partial_1H$이고 $H(x, t) = \mathsf{K}_{4\pi t}(x)$는 모든 번 연속미분가능한 해이다. 편미분의 순서를 바꿀 수 있으므로 $\partial_1H$도, 따라서 $w$도 $t > 0$에서 열방정식의 해이다.

**처음 값까지 연속.** $0 < \delta \le |x| \le R$이면 $|w(x, t)| \le Rt^{-3/2}e^{-\delta^2/(4t)}$이고 $t \to 0+$이면 오른쪽은 $0$으로 간다. 그래서 $w$는 $(0, 0)$을 뺀 $\mathbb{R} \times [0, T]$에서 연속이고 $x \ne 0$에서 $w(x, 0) = 0$이다.

**변수마다 유계.** $x = 0$이면 $w(0, t) = 0$이다. $x \ne 0$을 고정하면 $|w|$의 로그의 도함수는 $-\frac{3}{2t} + \frac{x^2}{4t^2}$이므로 $|w(x, t)|$는 $t = \frac{x^2}{6}$에서 가장 크고, 그 값은
$$
\frac{6\sqrt{6}}{e^{3/2}x^2}
$$
이다. $t > 0$을 고정하면 $x$의 함수 $w(x, t)$는 연속이고 $|x| \to \infty$에서 $0$으로 가므로 유계이다. 그런데 $w$는 영함수가 아니다. 따라서 바꾼 가정으로는 $w = 0$을 얻을 수 없다.

**커지는 길.** 위의 최댓값은 $x \to 0$이면 한없이 커진다. 곧 포물선 $t = \frac{x^2}{6}$을 따라 원점으로 가면 $|w| \to \infty$이다. 일반으로 $c \ne 0$이고 $x = c\sqrt{t}$이면 $w = \frac{c}{t}e^{-c^2/4}$이므로, 이런 포물선은 모두 그렇다. $x$나 $t$ 하나를 고정한 직선은 원점으로 가는 이 길들을 보지 못한다.
:::
