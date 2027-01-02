---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[구면 평균으로 푸는 초깃값 문제]
공간이 세 차원이고 $f(x) = x_1x_2^2$, $g(x) = e^{x_1}$이다.

1. [[method-of-spherical-means|구면 평균의 방법]]의 차례대로 해를 구하라.
2. $g$가 만드는 몫은 평면파 둘의 합이다. 그 둘을 적고, 왜 구면 평균을 쓰지 않아도 이 몫을 구할 수 있었는지 말하라.
:::

:::solution
**1.** 1단계. $(x_1 + r\omega_1)(x_2 + r\omega_2)^2$을 펼쳐 평균한다. $\mathsf{m}(\omega_i) = 0$, $\mathsf{m}(\omega_1\omega_2) = 0$, $\mathsf{m}(\omega_2^2) = \frac13$이고, $\omega_1\omega_2^2$은 $\omega$의 부호를 바꾸면 부호가 바뀌므로 평균이 $0$이다([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)). 따라서
$$
M_f(r) = x_1x_2^2 + \frac{r^2}{3}\,x_1
$$
이다. 같은 항목의 (7)에서 $c_3 = \frac12$이므로 $r \ne 0$이면
$$
\begin{aligned}
M_g(r) &= \frac{e^{x_1}}{2}\int_{-1}^{1} e^{rs}\,ds \\
&= e^{x_1}\,\frac{e^r - e^{-r}}{2r}
\end{aligned}
$$
이다.

2단계. $\varphi(r) = r\,x_1x_2^2 + \frac{r^3}{3}x_1$, $\gamma(r) = \frac12e^{x_1}(e^r - e^{-r})$이다.

3–4단계. $u(x, t) = \varphi'(ct) + \frac1c\gamma(ct)$이므로
$$
\begin{aligned}
u(x, t) &= x_1x_2^2 + c^2t^2x_1 \\
&\quad + \frac{e^{x_1}}{2c}\bigl(e^{ct} - e^{-ct}\bigr)
\end{aligned}
$$
이다.

5단계. 앞의 두 항에서 $\partial_t\partial_tu = 2c^2x_1$이고 $\operatorname{lap}(x_1x_2^2) = 2x_1$이다. 마지막 항은 $t$로 두 번 미분하면 $c^2$배, $\operatorname{lap}$을 쓰면 그대로이다. 방정식이 맞고, $t = 0$에서 값은 $x_1x_2^2$, 속도는 $e^{x_1}$이다.

**2.** $\frac{1}{2c}e^{x_1 + ct}$과 $-\frac{1}{2c}e^{x_1 - ct}$이다. $g$가 $x_1$만의 함수이므로 $x_1$의 줄 위에서 달랑베르 공식으로 풀고 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (2)로 차원을 올리면 해이고, 해는 하나뿐이다. $f$는 두 좌표에 따르므로 이렇게 줄일 수 없다.
:::

:::exercise[속이 빈 껍질에서 난 소리]
공간이 세 차원이고 $c = 1$, $f = 0$이다. $1 \le \lVert x \rVert \le 2$에서
$$
g(x) = (\lVert x \rVert - 1)^3(2 - \lVert x \rVert)^3
$$
이고 그 밖에서 $g = 0$이다. $t \ge 0$이다.

1. $g$는 두 번 연속미분가능하다. 원점에서는 언제 소리가 들리는가?
2. $\lVert x \rVert = 5$인 점에서 $u(x, t)$가 $0$이 아닌 시각을 모두 구하라. $4 \le t \le 6$에서는 값이 변하지 않음을 보이고 그 값을 구하라.
3. 껍질의 빈 속에 있는 $\lVert x \rVert = \frac12$인 점에서 소리는 언제 시작하고 언제 끝나는가? 가장 큰 값은 얼마이고 언제인가?
:::

:::solution
$1 \le |s| \le 2$에서 $\hat{g}(s) = (|s| - 1)^3(2 - |s|)^3$, 그 밖에서 $0$이라 하면 $\hat{g}$는 두 번 연속미분가능한 짝함수이다($\pm1$, $\pm2$에서 세제곱으로 $0$이 된다). $\gamma(s) = s\hat{g}(s)$로 두고 [[radial-waves|3차원의 구면파]]의 (2)를 쓴다.

**1.** $u(0, t) = t\,\hat{g}(t)$이므로 정확히 $1 < t < 2$에 들린다.

**2.** $r = \lVert x \rVert > 0$이면 $\gamma$가 홀함수이므로 $[-(t - r), t - r]$에서의 적분이 지워져
$$
u(x, t) = \frac{1}{2r}\int_{|r - t|}^{r + t} \gamma(s)\,ds \quad (\ast)
$$
이다. $s > 0$에서 $\gamma(s) > 0$인 것은 정확히 $1 < s < 2$일 때이므로, $u(x, t) \ne 0$인 것은 정확히 $|r - t| < 2$이고 $r + t > 1$일 때이다. $r = 5$이면 $3 < t < 7$이다.

$4 \le t \le 6$이면 $|5 - t| \le 1$이고 $5 + t \ge 2$이므로 적분 구간이 $[1, 2]$를 모두 품는다. $\hat{g}$는 $[1, 2]$에서 $\frac32$에 대하여 대칭이므로 $s$를 $\frac32$로 바꾸어도 적분이 같고
$$
\begin{aligned}
\int_1^2 s\hat{g}(s)\,ds &= \frac32\int_0^1 y^3(1 - y)^3\,dy \\
&= \frac32 \cdot \frac{1}{140} = \frac{3}{280}
\end{aligned}
$$
이다. 따라서 $u(x, t) = \frac{1}{10} \cdot \frac{3}{280} = \frac{3}{2800}$이다.

**3.** $r = \frac12$이면 조건은 $|t - \frac12| < 2$이고 $t > \frac12$, 곧 $\frac12 < t < \frac52$이다. 적분은 전체 $\frac{3}{280}$을 넘지 않고, 전체가 되려면 $|t - \frac12| \le 1$이고 $t + \frac12 \ge 2$여야 하므로 $t = \frac32$일 때뿐이다. 그때 $\frac{1}{2r} = 1$이므로 가장 큰 값은 $\frac{3}{280}$이다.

$\lVert x \rVert = 5$에서는 적분 구간이 껍질을 모두 품는 시간이 길어 값이 고르게 이어지고, $\lVert x \rVert = \frac12$에서는 한순간만 그렇다. 세 점 모두에서 소리는 유한한 시간 뒤에 완전히 그친다.
:::

:::exercise[음수가 되지 않는 해]
공간의 차원 $n$은 $1$, $2$, $3$ 가운데 하나이고, $u$는 $\mathbb{R}^n \times [0, \infty)$에서 초깃값이 $f$, $g$인 파동방정식의 해이다.

1. 모든 $y$에서 $f(y) \ge 0$이고 $g(y) \ge c\lVert \operatorname{grad} f(y) \rVert$이면 $u \ge 0$임을 보여라.
2. $n = 1$이면 $f \ge 0$, $g \ge 0$만으로 충분함을 보여라.
3. $n = 3$에서는 $f \ge 0$, $g \ge 0$만으로는 모자람을 $f(x) = \frac{1}{1 + \lVert x \rVert^2}$, $g = 0$으로 보여라.
:::

:::solution
**1.** $t \ge 0$이고 $\lVert z \rVert \le 1$이면 코시–슈바르츠 부등식에 의해 모든 $y$에서
$$
\begin{aligned}
&f(y) + ct\,\langle \operatorname{grad} f(y), z \rangle \\
&\quad + t\,g(y) \\
&\ \ge f(y) \\
&\quad + t\bigl(g(y) - c\lVert \operatorname{grad} f(y) \rVert\bigr) \\
&\ \ge 0
\end{aligned} \quad (\ast)
$$
이다. $n = 3$이면 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (4)에 의해 $u(x, t)$는 $y = x + ct\omega$, $z = \omega$인 $(\ast)$의 왼쪽의 평균이다. $n = 2$이면 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (3)에 의해 $y = x + ctz$인 $(\ast)$의 왼쪽에 양수 $(1 - \lVert z \rVert^2)^{-1/2}$을 곱해 적분한 것이다. 둘 다 $0$ 이상이다. $n = 1$은 2에서 나온다.

**2.** [[dalembert-formula|달랑베르 공식]]에서 $t \ge 0$이면 $f(x \pm ct)$의 평균도, $g$를 $x - ct$부터 $x + ct$까지 적분한 것도 $0$ 이상이다.

**3.** $f$는 매끄럽고 $f \ge 0$이다. $\hat{f}(s) = \frac{1}{1 + s^2}$이므로 [[radial-waves|3차원의 구면파]]의 (2)에 의해 $s = ct$일 때
$$
\begin{aligned}
u(0, t) &= \hat{f}(s) + s\hat{f}'(s) \\
&= \frac{1 - s^2}{(1 + s^2)^2}
\end{aligned}
$$
이다. $ct > 1$이면 음수이다. 1의 조건은 $f$의 기울기가 만드는 이 음수의 몫을 처음 속도로 덮으라는 것이다.
:::

:::exercise[한 차원 위에서 푸는 평면의 문제]
공간이 평면이고 $c, m > 0$이다. [[method-of-descent|내려오는 방법]]을 써서 다음을 풀어라.

1. $\partial_t\partial_tv = c^2\operatorname{lap} v - m^2v$이고 초깃값이 $0$, $\cos x_1$인 해를 구하라. 이 해는 어떤 빠르기로 떠는가?
2. $\partial_t\partial_tv = c^2\operatorname{lap} v + c^2v$이고 초깃값이 둘 다 $\cos x_1$인 해를 구하라. 올린 처음 모양이 어떤 함수인지 살펴보면 적분할 것이 없다.
:::

:::solution
두 방정식 모두 해는 초깃값마다 많아야 하나이다([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)). $\mathbb{R}^3$의 점을 $x \frown y$로 쓴다.

**1.** 내려오는 방법의 (3)의 (i)에서 $V = \cos(\frac{m}{c}y)\,v$의 처음 모양은 $0$, 처음 속도는
$$
\begin{aligned}
&\cos\bigl(\tfrac{m}{c}y\bigr)\cos x_1 \\
&\ = \tfrac12\cos\bigl(x_1 + \tfrac{m}{c}y\bigr) \\
&\quad + \tfrac12\cos\bigl(x_1 - \tfrac{m}{c}y\bigr)
\end{aligned}
$$
이다. 두 항의 $\xi = (1, 0, \pm\frac{m}{c})$는 길이가 같다. $k = \sqrt{1 + m^2/c^2}$이고 $\omega = kc = \sqrt{c^2 + m^2}$으로 쓰면 [[method-of-spherical-means|구면 평균의 방법]]의 (3)과 해의 선형성에 의해
$$
\begin{aligned}
&V(x \frown y, t) \\
&\quad = \cos\bigl(\tfrac{m}{c}y\bigr)\cos x_1\,\frac{\sin(\omega t)}{\omega}
\end{aligned}
$$
이다. 이것은 $\cos(\frac{m}{c}y)\,v(x, t)$의 꼴이므로 (3)의 (i)에 의해
$$
v(x, t) = \cos x_1\,\frac{\sin(\omega t)}{\omega}
$$
가 답이다. 빠르기는 $\sqrt{c^2 + m^2}$이다. 질량 항이 없을 때의 $c$보다 빠르다.

**2.** (3)의 (ii)를 $m = c$로 쓴다. $V = e^{y}v$의 초깃값은 둘 다 $e^{y}\cos x_1$이고, 이것은
$$
\begin{aligned}
&\operatorname{lap}(e^y\cos x_1) \\
&\quad = e^y\cos x_1 - e^y\cos x_1 = 0
\end{aligned}
$$
이므로 조화함수이다. 조화함수의 구면 평균은 중심의 값이므로(구면 평균의 방법의 (1)의 (i)) 키르히호프 공식은 $V = (1 + t)e^y\cos x_1$을 준다. 따라서
$$
v(x, t) = (1 + t)\cos x_1
$$
이다. 넣어 보면 $\partial_t\partial_tv = 0$이고 $c^2\operatorname{lap} v + c^2v = 0$이다. 퍼지려는 힘과 밀어내는 힘이 꼭 비긴다.
:::

:::exercise[전체 양이 0인 충격의 꼬리]
공간이 평면이고 $u$는 $\mathbb{R}^2 \times \mathbb{R}$에서 초깃값이 $0$, $g$인 파동방정식의 해이며 $g$는 $C(0, R)$ 밖에서 $0$이고 $\int g = 0$이다. [[huygens-principle|하위헌스 원리]]의 (2)의 (ii)는 $t\,u(x, t) \to 0$이라고만 말한다.

1. 모든 $x$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\lim_{t \to \infty} t^3u(x, t) \\
   &\ = \frac{1}{4\pi c^4}\int_{\mathbb{R}^2} g(y)\,\lVert x - y \rVert^2\,dy
   \end{aligned}
   $$
2. $s_+ = \max(s, 0)$이고 $R = 1$, $g(x) = x_1(1 - \lVert x \rVert^2)_+^3$일 때 이 극한을 구하라. 원판의 오른쪽은 위로, 왼쪽은 아래로 친 것이다. $x_1 > 0$인 점에서 오래 지난 뒤의 부호는 어떠한가?
:::

:::solution
**1.** $ct > \lVert x \rVert + R$이면 $C(0, R) \subseteq B(x, ct)$이므로 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (3)과 (2)에 의해
$$
\begin{aligned}
&u(x, t) = \frac{1}{2\pi c^2t} \\
&\ \cdot \int_{B(0, R)} \frac{g(y)\,dy}{\sqrt{1 - \rho(y)}}, \\
&\rho(y) = \frac{\lVert x - y \rVert^2}{c^2t^2}
\end{aligned}
$$
이다($\lVert y \rVert = R$에서는 연속에 의해 $g = 0$이다). $0 \le \rho \le \frac12$에서 $(1 - \rho)^{-1/2}$의 이계도함수 $\frac34(1 - \rho)^{-5/2}$는 $6$보다 작으므로 테일러 정리에 의해
$$
\Bigl|(1 - \rho)^{-1/2} - 1 - \frac{\rho}{2}\Bigr| \le 3\rho^2
$$
이다. $D = \lVert x \rVert + R$이면 $B(0, R)$에서 $\lVert x - y \rVert \le D$이므로 $c^2t^2 \ge 2D^2$일 때 이 부등식을 쓸 수 있다. $1$의 몫은 $\int g = 0$이므로 없어지고
$$
\begin{aligned}
&\Bigl|t^3u(x, t) \\
&\quad - \frac{1}{4\pi c^4}\int g(y)\lVert x - y \rVert^2\,dy\Bigr| \\
&\ \le \frac{t^2}{2\pi c^2} \cdot \frac{3D^4}{c^4t^4}\int |g|
\end{aligned}
$$
이다. 오른쪽은 $0$으로 간다.

**2.** $\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2\langle x, y \rangle + \lVert y \rVert^2$에서 $g$가 $y_1$의 홀함수이므로 첫째와 셋째 항의 몫은 $0$이고, $y_2$에 대하여는 짝함수이므로 둘째 항에서 $-2x_1y_1$만 남는다. 극좌표로
$$
\begin{aligned}
&\int y_1^2(1 - \lVert y \rVert^2)_+^3\,dy \\
&\quad = \pi\int_0^1 r^3(1 - r^2)^3\,dr = \frac{\pi}{40}
\end{aligned}
$$
이므로 극한은
$$
\frac{1}{4\pi c^4} \cdot (-2x_1)\frac{\pi}{40} = -\frac{x_1}{80c^4}
$$
이다. $x_1 > 0$에서는 오래 지난 뒤 값이 음수이다. 오른쪽의 양수인 충격은 가까워서 먼저 지나가고, 남은 꼬리에서는 더 먼 왼쪽의 음수인 충격이 조금 더 크기 때문이다.
:::

:::exercise[방법을 고르라: 줄이거나, 읽거나, 계산하거나]
파동방정식의 초깃값 문제 넷이다. 저마다 어떤 방법을 쓸지 까닭과 함께 정하고 답하라. 적분을 하지 않아도 되는 것이 있다.

1. 평면에서 $f = 0$, $g(x) = \dfrac{2(x_1 + x_2)}{\bigl(1 + (x_1 + x_2)^2\bigr)^2}$일 때 $u(x, t)$
2. 세 차원에서 $f(x) = \dfrac{1}{\sqrt{1 + \lVert x \rVert^2}}$, $g = 0$일 때 $u(0, t)$
3. 세 차원에서 $c = 1$이고, $\lVert x \rVert \le 1$에서 $f(x) = (1 - \lVert x \rVert^2)^4e^{x_1x_2}$, $g(x) = (1 - \lVert x \rVert^2)^3\cos x_3$, 그 밖에서 $f = g = 0$일 때 $u((6, 2, 3), 10)$
4. 평면에서 $c = 1$, $f = 0$이고, $\lVert x \rVert \le 1$에서 $g(x) = (1 - \lVert x \rVert^2)^3\cos x_2$, 그 밖에서 $g = 0$일 때 $u((6, 2), 10)$의 부호
:::

:::solution
**1. 차원을 줄인다.** 자료가 $x_1 + x_2$만의 함수이므로 평면의 푸아송 공식으로 원판에서 적분할 까닭이 없다. $s = \frac{x_1 + x_2}{\sqrt2}$는 단위벡터 방향의 좌표이고, 처음 속도는 $G(s) = \frac{2\sqrt2\,s}{(1 + 2s^2)^2}$이다. 줄에서 [[dalembert-formula|달랑베르 공식]]으로 푼 $w(s, t)$를 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (2)로 올리고 (1)의 (ii)로 돌리면 평면의 해이고, 해는 하나뿐이다. $-\frac{\sqrt2}{2} \cdot \frac{1}{1 + 2s^2}$의 도함수가 $G$이므로 $\sigma = x_1 + x_2$로 쓰면
$$
\begin{aligned}
&u(x, t) = \frac{1}{2\sqrt2\,c} \\
&\ \cdot \Bigl(\frac{1}{1 + (\sigma - \sqrt2\,ct)^2} \\
&\qquad - \frac{1}{1 + (\sigma + \sqrt2\,ct)^2}\Bigr)
\end{aligned}
$$
이다.

**2. 구면파의 공식을 쓴다.** 세 차원이고 $f$가 거리만의 함수이며 원점의 값만 묻는다. [[radial-waves|3차원의 구면파]]의 (2)에서 $\varphi(s) = \frac{s}{\sqrt{1 + s^2}}$이고 $u(0, t) = \varphi'(ct)$이므로
$$
u(0, t) = (1 + c^2t^2)^{-3/2}
$$
이다. 미분 한 번이면 된다.

**3. 계산하지 않는다.** 이 자료의 구면 평균은 간단한 식으로 나올 것 같지 않다. 그러나 $\lVert (6, 2, 3) \rVert = 7$이고 자료는 $C(0, 1)$ 밖에서 $0$이며 $|10 - 7| \ge 1$이다. $f$는 세 번, $g$는 두 번 연속미분가능하므로 해가 있고, [[huygens-principle|하위헌스 원리]]의 (1)의 (i)에 의해 값은 $0$이다. 중심이 $(6, 2, 3)$이고 반지름이 $10$인 구면은 자료가 있는 공과 만나지 않는다.

**4. 부호만 읽는다.** 평면에서는 앞의 까닭을 쓸 수 없다. 원판의 속도 값에 들어오기 때문이다. 값을 구하는 대신 부호를 묻는 것이므로 하위헌스 원리의 (2)의 (i)을 본다. $|x_2| \le 1$에서 $\cos x_2 > 0$이므로 $g \ge 0$이고 영함수가 아니다. $\lVert (6, 2) \rVert + 1 = \sqrt{40} + 1 < 10$이므로 $u((6, 2), 10) > 0$이다.

같은 자리와 시각을 물어도 세 차원과 두 차원의 답이 다르다. 먼저 자료의 대칭과 차원을 보고, 묻는 것이 값인지 식인지 부호인지를 본 다음에 공식을 고른다.
:::

:::exercise[한 중심의 평균만으로는 모자란다]
공간이 세 차원이고 $w(x, t) = t^2x_1$이라 하자.

1. $w$는 파동방정식의 해가 아니지만, $x = 0$에서의 구면 평균 $M(0, r, t)$는 $r \ne 0$인 모든 점에서 오일러–푸아송–다르부 방정식을 만족함을 보여라.
2. [[spherical-means-of-a-wave|파동의 구면 평균]]의 (2)의 (ii)와 어긋나지 않는 까닭을 말하라. $x = a$에서의 평균을 구해 확인하라.
3. 영함수가 아닌 파동방정식의 해로서 원점을 중심으로 하는 모든 구면 평균이 모든 시각에 $0$인 것을 하나 들어라.
:::

:::solution
**1.** $\partial_t\partial_tw = 2x_1$이고 $c^2\operatorname{lap} w = 0$이므로 해가 아니다. $\mathsf{m}(\omega_1) = 0$이므로 $M(0, r, t) = t^2r\,\mathsf{m}(\omega_1) = 0$이고, 영함수는 그 방정식을 만족한다.

**2.** (2)의 (ii)는 공간의 **모든** 점 $x$를 중심으로 식이 성립할 것을 요구한다. 중심이 $a$이면 $M(a, r, t) = t^2a_1$이므로 왼쪽은 $2a_1$, 오른쪽은 $r$로 미분한 것이라 $0$이다. $a_1 \ne 0$인 중심에서는 식이 거짓이다.

**3.** $u(x, t) = \sin x_1\cos ct$는 정상파이므로 해이다. $x_1$의 홀함수이므로 구면 위의 평균의 (3)의 (i)에 의해 $M(0, r, t) = 0$이다. 원점에 선 사람이 듣는 것은 언제나 $u(0, t) = M(0, 0, t) = 0$이지만 공간은 조용하지 않다. 한 점에서 들은 것만으로는 파동 전체를 알 수 없다.
:::
