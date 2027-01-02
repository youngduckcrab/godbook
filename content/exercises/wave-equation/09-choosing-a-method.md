---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[벽이 있지만 반사할 것이 없는 자료]
$\Omega = \{x \in \mathbb{R}^3 : x_3 > 0\}$의 벽에서 $u = 0$이다. 외력은 $h(x, t) = x_1x_3$이고 초깃값은
$$
\begin{aligned}
f(x) &= \cos 2x_1\,\sin x_3, \\
g(x) &= x_3
\end{aligned}
$$
이다. 방법을 까닭과 함께 정하고 $\overline{\Omega} \times [0, \infty)$에서 벽까지 이어지는 해를 구하라.
:::

:::solution
**방법을 정한다.** 평평한 디리클레 벽을 보면 반사가 먼저 떠오른다. 실제로 홀로 넓힐 수 있지만, 넓힌 것이 같은 식이어서 얻는 것이 없고 키르히호프의 구면 적분이 그대로 남는다. 자료가 멀리서 작아지지 않으므로 푸리에 변환은 정해지지 않는다. 자료의 모양을 다시 보면 셋 다 벽에서 이미 $0$이고, 라플라시안을 하면 자신의 상수배가 된다.
$$
\begin{gathered}
\operatorname{lap}f = -5f, \\
\operatorname{lap}g = 0, \quad \operatorname{lap}(x_1x_3) = 0
\end{gathered}
$$
그러므로 자료를 셋으로 나누고([[choosing-a-method-for-the-wave-equation|파동방정식의 방법 고르기]]의 (1)) 조각마다 $T(t)\Phi(x)$로 둔다. 남는 것은 상미분방정식 셋이다.

**해.** 처음 모양의 조각은 $T'' = -5c^2T$, $T(0) = 1$, $T'(0) = 0$에서 $\cos(\sqrt{5}\,ct)$이다. 처음 속도의 조각은 $T'' = 0$에서 $t$이고, 외력의 조각은 $T'' = 1$에서 $\frac12t^2$이다. 따라서
$$
\begin{aligned}
u(x, t) &= \cos(\sqrt{5}\,ct)\cos 2x_1\,\sin x_3 \\
&\quad + t\,x_3 + \frac{t^2}{2}x_1x_3
\end{aligned}
$$
이다. 방정식과 초깃값과 벽의 조건을 넣어 확인할 수 있고, [[reflection-method-for-waves|반사와 영상]]의 (4)에 의해 해는 이것뿐이다. 크기에 관한 조건은 필요 없다.

영역만 보고 방법을 정하면 품이 든다. 벽의 조건이 자료에 이미 들어 있는지, 자료가 라플라시안의 고유함수인지를 먼저 보는 것이 값싸다.
:::

:::exercise[떠오르는 줄]
길이 $1$, $c = 1$인 줄의 두 끝이 자유로워 $\partial_xu(0, t) = \partial_xu(1, t) = 0$이다. 처음 값은
$$
\begin{aligned}
f(x) &= 3x^2 - 2x^3, \\
g(x) &= x^2(1 - x)^2
\end{aligned}
$$
이다.

1. 방법을 까닭과 함께 정하고 $u(0.3, 200)$과 $u(0.3, 201)$을 정확히 구하라.
2. $u$의 값은 한없이 커진다. 에너지 보존에 어긋나지 않는가?
:::

:::solution
**방법을 정한다.** 묻는 것은 늦은 시각의 값 둘이다. 코사인 급수로 펼치면 상수 모양의 계수가 $T'' = 0$을 만족한다는 것은 곧 보이지만, 나머지 항을 끝없이 더해야 한다. 차분법으로는 $200$까지 걸어가야 한다. 벽이 평평하고 기울기가 $0$인 조건이므로 짝으로 반사하면 주기가 생기고, 주기를 쓰면 시각이 아무리 늦어도 계산이 몇 줄이다.

**1.** $f'$과 $g'$은 $0$과 $1$에서 $0$이다. 그래서 짝이고 주기가 $2$인 연장 $\widetilde{f}$는 두 번, $\widetilde{g}$는 한 번 연속미분가능하고, 그 달랑베르 식은 $x = 0$과 $x = 1$에 대하여 대칭이라 두 끝의 조건을 만족한다. [[energy-of-the-wave-equation|구간 위의 파동방정식의 에너지]]의 (4)에 의해 이것이 해이다. $m$이 자연수이면 길이가 $2m$인 구간은 주기를 $m$번 품으므로
$$
\begin{aligned}
&\frac12\int_{x-m}^{x+m} \widetilde{g} \\
&\quad = \frac12 \cdot 2m\int_0^1 g = \frac{m}{30}
\end{aligned}
$$
이다. $\int_0^1 x^2(1 - x)^2\,dx = \frac13 - \frac12 + \frac15 = \frac{1}{30}$이기 때문이다.

$m = 200$이면 $\widetilde{f}(0.3 \pm 200) = f(0.3) = 0.216$이므로
$$
\begin{aligned}
u(0.3, 200) &= 0.216 + \frac{200}{30} \\
&= 6.88266\ldots
\end{aligned}
$$
이다. $m = 201$이면 $\widetilde{f}(0.3 \pm 201) = \widetilde{f}(1.3) = f(0.7) = 0.784$이므로
$$
u(0.3, 201) = 0.784 + 6.7 = 7.484
$$
이다.

**2.** 어긋나지 않는다. 에너지에는 속도와 기울기만 들어가고 높이는 들어가지 않는다. 줄의 평균 높이 $\int_0^1 u\,dx$를 두 번 미분하면 $\partial_xu(1, t) - \partial_xu(0, t) = 0$이므로, 평균 높이는 한결같은 속도 $\frac{1}{30}$로 올라간다. 붙잡는 것이 없어서 줄 전체가 떠오르고, 그 위에서 떨림은 주기 $2$로 되풀이된다.
:::

:::exercise[점점 느려지는 매질]
시각이 지날수록 전파 속도가 줄어드는 방정식
$$
\partial_t\partial_tu = \frac{1}{(1 + t)^2}\,\partial_x\partial_xu
$$
를 $t \ge 0$에서 생각한다.

1. $0 \le x \le \pi$에서 양 끝의 값이 $0$이고 $u(x, 0) = \sin x$, $\partial_tu(x, 0) = 0$일 때, 방법을 정하고 해를 구하라.
2. 직선 전체에서 처음 값이 $[-1, 1]$ 밖에서 $0$일 때, $x = 4$는 적어도 언제까지 정지해 있는가? 1과 다른 방법이 필요한가?
3. 1의 해에서 $\displaystyle E(t) = \frac12\int_0^\pi \Bigl((\partial_tu)^2 + \frac{(\partial_xu)^2}{(1 + t)^2}\Bigr)dx$는 줄어들지만 진폭은 커짐을 보여라.
:::

:::solution
**방법을 정한다.** 계수가 $t$에 따르므로 라플라스 변환은 곱을 간단히 하지 못하고, 달랑베르 식도 쓸 수 없다. 주행 시간 좌표는 속도가 자리에 따를 때의 것이다. 그러나 계수가 $x$에는 따르지 않으므로 $x$에 대한 고유함수로 나누는 일은 그대로 된다. 계수마다 상미분방정식이 하나씩 남고, 처음 모양이 고유함수 하나이므로 식도 하나이다.

**1.** $u = T(t)\sin x$로 두면 $T'' = -\frac{T}{(1 + t)^2}$이다. $s = 1 + t$의 거듭제곱 $s^\alpha$를 넣으면 $\alpha^2 - \alpha + 1 = 0$이고 $\alpha = \frac12 \pm \frac{\sqrt{3}}{2}i$이다. 그래서 $\nu = \frac{\sqrt{3}}{2}$으로 두면 $\sqrt{s}\cos(\nu\ln s)$와 $\sqrt{s}\sin(\nu\ln s)$가 해이다. $T(0) = 1$, $T'(0) = 0$에서 둘째 것의 계수는 $-\frac{1}{2\nu} = -\frac{1}{\sqrt{3}}$이고
$$
\begin{aligned}
u(x, t) &= \sqrt{1 + t}\,\Bigl(\cos\theta \\
&\quad - \frac{1}{\sqrt{3}}\sin\theta\Bigr)\sin x, \\
\theta &= \frac{\sqrt{3}}{2}\ln(1 + t)
\end{aligned}
$$
이다. 이계 편도함수까지 끝으로 이어지는 해는 이것뿐이다. 그런 해의 사인 계수 $\frac2\pi\int_0^\pi u\sin kx\,dx$는 저마다 $T'' = -\frac{k^2T}{(1 + t)^2}$을 만족하므로 처음 값으로 정해지기 때문이다.

**2.** 값이 아니라 소식이 닿는 때를 물으므로 급수도 식도 필요 없고, 퍼지는 속력만 보면 된다. 다만 아는 정리는 속력이 상수일 때의 것이므로 시계를 바꾼다. $\tau = \ln(1 + t)$, $u(x, t) = v(x, \tau)$로 두면 $\partial_tu = \frac{\partial_\tau v}{1 + t}$이고 $\partial_t\partial_tu = \frac{\partial_\tau\partial_\tau v - \partial_\tau v}{(1 + t)^2}$이므로
$$
\partial_\tau\partial_\tau v = \partial_x\partial_xv + \partial_\tau v
$$
이다. 낮은 차수의 항은 속력을 바꾸지 않는다. [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (3)에 의해 $|x| \ge 1 + \tau$에서 $v = 0$이다. $x = 4$에서는 $\tau \le 3$, 곧 $t \le e^3 - 1 \approx 19.1$까지 정지해 있다. 같은 답을 $\int_0^t \frac{ds}{1 + s}$가 거리 $3$이 되는 때로 읽을 수 있다.

**3.** 방정식을 쓰고 부분적분하면 $\partial_tu$가 두 끝에서 $0$이므로
$$
E'(t) = -\frac{1}{(1 + t)^3}\int_0^\pi (\partial_xu)^2\,dx \le 0
$$
이다. 한편 $\ln(1 + t)$는 한없이 커지므로 $\theta$는 $2\pi$의 정수배를 거듭 지나고, 그때 $x = \frac{\pi}{2}$의 값은 $\sqrt{1 + t}$이다. 진폭은 한없이 커진다.

줄을 당기는 힘이 점점 약해지므로, 에너지가 줄어도 같은 에너지로 더 크게 늘어날 수 있다. 에너지가 줄어든다는 것만 보고 해가 작아진다고 말할 수 없다. 에너지 안에서 $\partial_xu$에 붙은 수가 시각에 따라 작아지기 때문이다.
:::

:::exercise[숨 쉬는 공이 내는 소리]
반지름이 $R$인 공의 바깥 $\lVert x \rVert > R$에 공기가 있다. 처음에는 고요하고, 공의 겉에서 $r = \lVert x \rVert$ 방향의 기울기를 $\partial_ru = -q(t)$로 준다. $q$는 연속미분가능하고 $q(0) = q'(0) = 0$이다. 거리에만 따르는 해를 찾는다. 곧 $w(r, t) = ru$의 이계 이하의 편도함수가 모두 $r \ge R$, $t \ge 0$까지 연속으로 이어지는 해이다.

1. 방법을 까닭과 함께 정하고 해를 구하라.
2. $0 \le q$이고 $q$는 $0 < t < \varepsilon$에서만 $0$이 아니며 영함수가 아니다. 벽이 없는 공간에서는 짧은 소리가 짧게 들린다. 여기서도 그런가?
3. $\lVert x \rVert = r$과 $t$와 $q$를 고정하고, $t - \frac{r}{c} > 0$일 때 $R \to 0$으로 보내면 $\frac{u}{R^2}$는 어디로 가는가?
:::

:::solution
**방법을 정한다.** 영역이 유계가 아니라 고유함수의 급수가 없고, 벽이 굽어 있어 거울점을 놓을 수 없다. 키르히호프 공식은 벽이 없을 때의 것이다. 하지만 자료가 모두 거리에만 따르므로 $w = ru$는 반직선 $r \ge R$의 줄의 파동이 된다. 이때 경계조건도 함께 옮겨야 한다. 그러면 기울기의 조건이 로뱅 조건으로 바뀌고, 로뱅 조건에는 반사 대신 경계에서 나가는 신호의 식이 있다.

**1.** [[radial-waves|3차원의 구면파]]의 (1)의 (i)에 의해 $w$는 줄의 파동방정식의 해이고 초깃값은 $0$이다. $\partial_ru = \frac{\partial_rw}{r} - \frac{w}{r^2}$이므로 $r = R$에서의 조건은
$$
\partial_rw(R, t) = \frac1R\,w(R, t) - R\,q(t)
$$
이다. $r - R$을 새 자리로 삼아 [[boundary-data-on-a-half-line|반직선의 경계에서 보낸 신호]]의 (4)를 $\beta = \frac1R$과 $Rq$에 쓰면
$$
\begin{aligned}
&\Psi(\tau) = cR\int_0^\tau e^{-c(\tau - s)/R}q(s)\,ds, \\
&u(x, t) = \frac1r\Psi\Bigl(t - \frac{r - R}{c}\Bigr)
\end{aligned}
$$
이다($\tau < 0$이면 $\Psi(\tau) = 0$). 해는 이것뿐이다.

**2.** 그렇지 않다. $\tau \ge \varepsilon$이면
$$
\begin{aligned}
\Psi(\tau) &= cR\,e^{-c\tau/R} \\
&\quad \cdot \int_0^\varepsilon e^{cs/R}q(s)\,ds > 0
\end{aligned}
$$
이므로, 소리가 한 번 닿은 자리는 그 뒤로 정확히 $0$으로 돌아오지 않는다. 꼬리는 $\frac{R}{c}$마다 $e^{-1}$배로 줄어든다. 하위헌스 원리는 벽이 없는 공간에서 초깃값만 준 문제의 것이고, 여기서는 공의 겉이 계속 조건을 강요해 소리를 더 만든다.

**3.** $\tau = t - \frac{r - R}{c}$로 두고 적분의 변수를 $s = \tau - \frac{R}{c}\sigma$로 바꾸면
$$
\begin{aligned}
&\frac{u(x, t)}{R^2} \\
&= \frac1r\int_0^{c\tau/R} e^{-\sigma}q\Bigl(\tau - \frac{R\sigma}{c}\Bigr)d\sigma
\end{aligned}
$$
이다. $R \to 0$이면 $\tau \to t - \frac rc > 0$이고 적분의 위 끝은 한없이 커진다. $q$는 $[0, t]$에서 연속이고 유계이므로, $\sigma \le S$인 부분에서는 $q$의 값이 $q\bigl(t - \frac rc\bigr)$로 고르게 다가가고 나머지는 $e^{-S}\max_{[0,t]}|q|$ 이하이다. 따라서
$$
\frac{u(x, t)}{R^2} \to \frac1r\,q\Bigl(t - \frac rc\Bigr)
$$
이다. 공이 아주 작으면 꼬리가 사라지고, 한 점에서 나가는 구면파가 된다.
:::

:::exercise[공의 겉을 흔들어 가운데에 모으기]
$\Omega = B(0, R) \subset \mathbb{R}^3$이 처음에 고요하고, 모든 벽의 점에서 $u = p(t)$이다. $p$는 세 번 연속미분가능하고 $p(0) = p'(0) = p''(0) = p'''(0) = 0$이다. $\tilde{p}$는 $t < 0$에서 $0$으로 늘인 $p$이다.

1. 방법을 까닭과 함께 정하고 중심의 값 $u(0, t)$를 구하라.
2. $p$가 $0 < t < \varepsilon$에서만 $0$이 아니고 $\varepsilon < \frac{2R}{c}$이다. 중심에서는 언제 무엇이 들리는가? 오래 지나면 잦아드는가?
3. $t \ge t_1$에서 $p(t) = \sin\omega t$라 하자. $\omega = \frac{\pi c}{R}$와 $\omega = \frac{\pi c}{2R}$에서 중심의 값은 유계인가?
:::

:::solution
**방법을 정한다.** 경계의 값이 시각에 따라 변하므로 고유함수로 펼치려면 먼저 경계값을 빼야 하고, 그러면 외력이 생겨 중심의 값이 급수로 나온다. 묻는 것은 한 점에서 언제 무엇이 들리는가이므로 신호를 하나씩 따라가는 식이 낫다. 자료가 모두 거리에만 따르므로 $w = ru$로 줄의 문제로 바꾼다. 왼쪽 끝 $r = 0$에서 $w = 0$, 오른쪽 끝에서 $w = Rp(t)$이고, 한끝을 흔드는 줄에는 신호의 합으로 된 식이 있다.

**1.** [[boundary-data-at-both-ends|양 끝의 경계 자료]]의 (1)과 (2)의 (i)을 $\ell = R$에 쓰면
$$
\begin{aligned}
&W(r, t) \\
&= R\sum_{k=0}^{\infty}\Bigl(\tilde{p}\Bigl(t - \frac{(2k + 1)R - r}{c}\Bigr) \\
&\quad - \tilde{p}\Bigl(t - \frac{(2k + 1)R + r}{c}\Bigr)\Bigr)
\end{aligned}
$$
이다. 시각이 유계이면 유한합이다. $\tilde{p}$는 세 번 연속미분가능하므로 $W$도 그렇고, 식은 $|r| < R$에서도 뜻이 있으며 $r$에 대하여 홀이다. 그래서 $\frac{W(r, t)}{r} = \int_0^1 (\partial_rW)(\sigma r, t)\,d\sigma$는 $r = 0$까지 두 번 연속미분가능한 짝함수로 이어진다. [[radial-waves|3차원의 구면파]]의 (6)에 의해 $u(x, t) = \frac{W(\lVert x \rVert, t)}{\lVert x \rVert}$는 중심까지 두 번 연속미분가능하고, 같은 항목의 (1)의 (i)에 의해 $x \ne 0$에서, 연속이므로 $x = 0$에서도 방정식을 만족한다. 경계값이 맞고 초깃값이 $0$이므로, [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]]의 (2)의 (v)에 의해 이것이 해이다. 중심에서는
$$
\begin{aligned}
&u(0, t) = \partial_rW(0, t) \\
&= \frac{2R}{c}\sum_{k=0}^{\infty} \tilde{p}'\Bigl(t - \frac{(2k + 1)R}{c}\Bigr)
\end{aligned}
$$
이다.

**2.** $k$번째 항은 $\frac{(2k + 1)R}{c}$부터 길이 $\varepsilon$인 시간 동안만 $0$이 아니고, 항들의 시간은 겹치지 않는다. 중심은 시각 $\frac Rc$까지 고요하고, 그 뒤 $\frac{2R}{c}$마다 똑같은 소리 $\frac{2R}{c}\,p'$을 듣는다. $p$가 아니라 그 미분계수가 들리므로 짧게 흔들수록 크다. 잦아들지 않는다. 흔들기를 그친 뒤로는 벽이 $u = 0$인 벽이라 에너지가 빠져나가지 않고, 중심을 지난 소리가 벽에서 되돌아와 다시 모인다.

**3.** $\omega = \frac{\pi c}{R}$이면 시각이 $\frac{2R}{c}$만큼 다를 때 $\cos\omega t$의 값이 같다. $t - \frac{(2k + 1)R}{c} \ge t_1$인 항은 모두 $\omega\cos(\omega t - \pi) = -\omega\cos\omega t$이고, 나머지 $0$이 아닐 수 있는 항의 개수는 시각에 상관없는 수를 넘지 않는다. $\cos\omega t = 1$인 시각에는 같은 항이 한없이 쌓이므로 유계가 아니다.

$\omega = \frac{\pi c}{2R}$이면 이웃한 항의 위상이 $\pi$만큼 달라 부호가 번갈아 바뀐다. $t_1$ 뒤의 항은 둘씩 지워져 합의 절댓값이 $\omega$ 이하이고, 나머지 항의 개수와 크기는 시각에 상관없이 유계이다. 따라서 유계이다. 벽을 밀 때마다 중심에서 돌아온 소리가 미는 것과 맞으면 쌓이고, 반 박자 어긋나면 지워진다.
:::

:::exercise[여섯 상황]
상황마다 먼저 쓸 방법을 [[choosing-a-method-for-the-wave-equation|파동방정식의 방법 고르기]]의 표를 보며 정하고, 까닭을 한두 문장으로 적고 물음에 답하라.

1. 가로 $2$, 세로 $1$인 직사각형 안에 그린 어떤 모양의 북이다. 가장자리는 붙잡혀 있고 모양은 모른다. 가장 낮은 진동수는 적어도 얼마인가?
2. 직선에서 $\partial_t\partial_tu = c(x)^2\,\partial_x\partial_xu$, $c(x) = \dfrac{1}{2 + \sin x}$이다. 원점에서 난 소식이 $x = 2\pi$에 닿는 때는?
3. 평면에서 $c = 1$, $f = 0$이고 $g$는 두 번 연속미분가능하며 $\lVert x \rVert < 1$에서 양수, 그 밖에서 $0$이다. $\lVert x \rVert = 3$인 점은 $t = 100$에 고요한가?
4. 직선에서 $\partial_t\partial_tu = \partial_x\partial_xu + \cos u$이고 초깃값은 유계이며 $f'$도 유계이다($f$는 두 번, $g$는 한 번 연속미분가능하다). 해가 폭발할 수 있는가?
5. 성질을 아는 줄에 모르는 줄을 이었다. 이음매로 보낸 파동이 뒤집히지 않고 높이 $\frac13$로 되돌아왔다. 두 임피던스의 비는?
6. 한 변이 $1$이고 $c = 1$인 정육면체 방의 소리를 간격 $h = \frac{1}{100}$인 도약법으로 $t = 1$까지 계산한다. 안정성이 보장되려면 적어도 몇 걸음이 필요한가?
:::

:::solution
**1.** 모양을 모르므로 고유함수를 구할 수 없고 반사도 할 수 없다. 고윳값의 어림만 쓴다. 진동수는 $c\sqrt{\lambda_k}$이고, 영역이 상자에 들어 있다는 것만으로 고윳값을 아래에서 누를 수 있다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (3)에 의해 가장 낮은 진동수는 $c\sqrt{\lambda_1} \ge \pi c\sqrt{\frac14 + 1} = \frac{\sqrt{5}}{2}\pi c$이다. 직사각형을 가득 채우면 같아진다.

**2.** 속력이 자리에만 따르므로 주행 시간을 본다. 해를 구할 필요는 없다. 걸리는 시간은
$$
\int_0^{2\pi} (2 + \sin x)\,dx = 4\pi
$$
이다. 속력이 아니라 그 역수를 적분한다.

**3.** 적분을 계산하지 않고 공식의 부호와 적분하는 곳을 본다. [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]에서 적분하는 곳은 구면이 아니라 원판 전체이다. $t = 100$이면 반지름이 $100$인 원판이 $g > 0$인 곳을 모두 품고, 곱해진 무게도 양수이다. 따라서 $u > 0$이고 고요하지 않다. 공간이 세 차원이었다면 $t > 4$부터 고요했을 것이다.

**4.** 힘이 비선형이므로 식을 바라지 않고 해가 언제까지 있는지를 묻는다. $F(s) = \cos s$는 $|F'| \le 1$이라 립시츠이므로, [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식의 국소 존재]]의 (4)에 의해 모든 초깃값에서 $T^* = \infty$이다. 폭발하지 않는다. 퍼텐셜이 $0$ 이상인지 따질 필요가 없다.

**5.** 상수 계수의 두 매질이므로 이음매의 반사 계수를 쓴다. [[reflection-and-transmission-of-waves|두 매질의 경계에서의 반사와 투과]]의 (1)에 의해 $\frac{Z_1 - Z_2}{Z_1 + Z_2} = \frac13$이므로 $Z_2 = \frac12Z_1$이다. 모르는 줄의 임피던스가 반이다. 뒤집히지 않았다는 것만으로도 $Z_2 < Z_1$임을 안다. 모르는 줄의 밀도와 탄성을 따로 알아낼 수는 없다.

**6.** 차분법을 쓰기로 했으므로 차원에 맞는 조건을 본다. [[leapfrog-scheme-in-two-dimensions|2차원과 3차원의 도약법]]의 (5)에 의해 $\frac{ck}{h} \le \frac{1}{\sqrt{3}}$, 곧 $k \le \frac{1}{100\sqrt{3}}$이어야 한다. $100\sqrt{3} \approx 173.2$이므로 $174$걸음이 필요하다. 한 차원의 조건 $ck \le h$만 기억하고 $100$걸음으로 계산하면 (2)에 의해 아주 작은 처음 모양에서도 계산값이 커질 수 있다.
:::
