---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "Exercise 5.3.7 (p.292)"
  - ref: langtangen-linge-finite-difference-computing
    loc: "Problem 3.9 (pp.380–381)"
added: 2027-01-02
---

:::exercise[오차함수가 든 변환과 적분방정식]
1. $\operatorname{erf}\sqrt{t}$의 라플라스 변환을 구하라.
2. $e^t\operatorname{erf}\sqrt{t}$의 변환을 구하고, $e^t\operatorname{erfc}\sqrt{t}$의 변환과 더하여 맞는지 확인하라.
3. $(0, \infty)$에서 연속이고 어떤 $\sigma$에서 변환되는 $y$로서 모든 $t > 0$에서
   $$
   y(t) + \frac{1}{\sqrt{\pi}}\int_0^t \frac{y(\tau)}{\sqrt{t - \tau}}\,d\tau = 1
   $$
   인 것을 모두 구하라.
:::

:::solution
**1.** $f(t) = \operatorname{erf}\sqrt{t}$는 $[0, \infty)$에서 연속이고 $f(0) = 0$이며 $t > 0$에서 $f'(t) = \frac{1}{\sqrt{\pi t}}e^{-t}$이다. [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (2)에서 $x = 0$으로 두면 $\frac{1}{\sqrt{\pi t}}$의 변환은 $\frac{1}{\sqrt{s}}$이고, [[laplace-transform|라플라스 변환]]의 (3)의 (ii)에 의해 $\mathscr{L}(f')(s) = \frac{1}{\sqrt{s + 1}}$이다. [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (1)에 의해 $s > 0$에서
$$
\mathscr{L}f(s) = \frac{1}{s\sqrt{s + 1}}
$$
이다.

**2.** 라플라스 변환의 (3)의 (ii)에 의해 $s$를 $s - 1$로 바꾸면 된다. $s > 1$에서 변환은 $\frac{1}{(s - 1)\sqrt{s}}$이다. 표의 (5)에서 $x = 0$, $h = 1$로 두면 $e^t\operatorname{erfc}\sqrt{t}$의 변환은
$$
\frac{1}{\sqrt{s}(\sqrt{s} + 1)} = \frac{\sqrt{s} - 1}{(s - 1)\sqrt{s}}
$$
이다. 더하면 $\frac{1}{s - 1}$이고 이것은 $e^t$의 변환이다. $\operatorname{erf} + \operatorname{erfc} = 1$과 맞는다.

**3.** $t^{-1/2}$은 연속이고 변환되므로 적분은 $\star$이고, 도함수와 합성곱의 라플라스 변환의 (5)에 의해 충분히 큰 $s$에서
$$
\mathscr{L}y(s)\Bigl(1 + \frac{1}{\sqrt{s}}\Bigr) = \frac{1}{s}
$$
이다. 따라서 $\mathscr{L}y(s) = \frac{1}{\sqrt{s}(\sqrt{s} + 1)}$이고, 라플라스 변환의 (4)에 의해 $y(t) = e^t\operatorname{erfc}\sqrt{t}$일 수밖에 없다. 거꾸로 이 $y$에서 방정식의 왼쪽은 연속이고 그 변환은 $\frac{1}{s}$이므로 같은 (4)에 의해 모든 $t > 0$에서 $1$이다. 답은 이것 하나이다.
:::

:::exercise[두 깊이의 기록으로 땅의 확산계수 재기]
땅속 온도를 오래 재었더니 깊이 $1$ m 에서는 한 해를 주기로 평균에서 위아래로 $8$도, 깊이 $2$ m 에서는 $4$도씩 사인 함수로 흔들렸다. 한 해는 $365$일이다. 땅은 고른 물질이고 [[periodic-boundary-temperature|온도파]]의 모형을 따른다고 하자.

1. 표면의 흔들림의 크기와 감쇠 깊이 $d$, 확산계수 $\kappa$를 구하라.
2. 깊이 $2$ m 의 온도가 가장 높은 날은 깊이 $1$ m 의 그날보다 며칠 늦는가?
3. 실제로 잰 늦음이 $60$일이었다면 무엇을 말할 수 있는가? 이때 $\kappa$를 아직 모른다고 해도 되는가?
:::

:::solution
깊이를 $x$ m, 시각을 일로 재고 $\omega = \frac{2\pi}{365}$으로 둔다. 온도파의 (5)에 의해 표면의 흔들림의 크기가 $c$이면 깊이 $x$의 온도는 평균에 $ce^{-x/d}\sin\bigl(\omega t - \frac{x}{d}\bigr)$를 더한 것이다(시각의 처음은 알맞게 고른다).

**1.** $ce^{-1/d} = 8$, $ce^{-2/d} = 4$이므로 $e^{1/d} = 2$이고
$$
\begin{aligned}
d &= \frac{1}{\ln 2} = 1.442\cdots, \\
c &= 16
\end{aligned}
$$
이다. $d = \sqrt{2\kappa/\omega}$이므로
$$
\kappa = \frac{\omega d^2}{2} = \frac{\pi}{365(\ln 2)^2} = 0.0179\cdots
$$
이다. 단위는 m² 를 일로 나눈 것이고, $86400$으로 나누면 초마다 약 $2.07 \times 10^{-7}$ m² 이다.

**2.** 두 깊이에서 위상은 $\frac{1}{d} = \ln 2$만큼 다르다. 늦음은
$$
\frac{\ln 2}{\omega} = \frac{365\ln 2}{2\pi} = 40.2\cdots
$$
일이다.

**3.** 이 땅은 모형을 따르지 않는다. 늦음에서 구하면 $\frac{1}{d} = 60\omega = 1.03\cdots$이고, 크기에서 구하면 $\frac{1}{d} = 0.693\cdots$이다. 같은 $d$가 둘 다 될 수 없다. 늦음은 한 해의 배수만큼 더해 읽을 수도 있지만, 그러면 $\frac{1}{d}$은 더 커진다.

$\kappa$를 몰라도 이 판단은 할 수 있다. 모형에서는 크기가 절반이 되는 깊이마다 늦음이 언제나 주기의 $\frac{\ln 2}{2\pi}$배, 곧 약 $0.11$배이기 때문이다. 크기와 위상이 같은 수 $\frac{x}{d}$로 정해진다는 것이 이 모형을 시험하는 길이 된다. 어긋났다면 땅이 고르지 않거나 물이 흐르는 것처럼 모형에 없는 일이 있는 것이다.
:::

:::exercise[처음 온도가 거리에 비례하는 반직선]
$x > 0$, $t > 0$에서 열방정식의 해이고, $x > 0$이면 $u(x, 0) = x$, $t > 0$이면 $u(0, t) = 1$인 $u$를 찾는다. $u$는 $x, t \ge 0$인 점에서 $(0, 0)$을 뺀 집합에서 연속이고, $u(x, t) - x$는 모든 $T > 0$에서 $0 \le t \le T$일 때 유계라고 하자. 이런 $u$를 모두 구하라. 이 단원까지의 여러 방법을 견주어 하나를 고르고, 고른 까닭을 적어라.
:::

:::solution
**고르기.** 방법을 쓰기 전에 자료를 간단하게 할 수 있는지 본다. 처음 온도 $x$는 그 자체로 시각에 따라 변하지 않는 해이고 끝에서 $0$이다. 그것을 빼면 처음 온도가 $0$이고 끝 온도가 $1$인 문제만 남고, 그 답은 이미 안다.

**풀기.** $v = u - x$로 둔다. $v$는 열방정식의 해이고 $v(x, 0) = 0$, $v(0, t) = 1$이며, $(0, 0)$을 빼고 연속이고 $t \le T$마다 유계이다. [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (3)의 (ii)를 $f = 0$, $g = 1$로 쓰면 그런 $v$는 정확히 하나이고, [[error-function-and-step-data|오차함수와 계단 자료]]의 (5)에 의해 그것은 $\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$이다. 따라서
$$
u(x, t) = x + \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
$$
하나뿐이다.

**다른 방법.**

- 닮음해: 처음 온도 $x$는 $\alpha = -\frac{1}{2}$, 끝 온도 $1$은 $\alpha = 0$을 요구한다. 두 자료를 한꺼번에 맞추는 $\alpha$가 없으므로 닮음해 하나로는 안 된다. 위의 답은 지수가 다른 두 닮음해의 합이다.
- 영상법: 벽의 온도가 $0$이어야 하므로 먼저 $1$을 빼야 한다. 그러면 처음 온도가 $x - 1$이고, 홀로 늘인 함수가 $0$에서 끊어져 열핵 적분을 셋으로 나누어 계산해야 한다.
- 라플라스 변환: $U'' = sU - x$에서 $U = \frac{x}{s} + \frac{1}{s}e^{-x\sqrt{s}}$을 얻어 표로 되돌리면 같은 답이 나온다. 다만 유계가 아닌 $u$에서 $e^{x\sqrt{s}}$의 항을 버리는 까닭을 따로 대야 하고, 나온 함수를 다시 확인해야 한다.
:::

:::exercise[표면 온도의 기록에서 열류 되찾기]
처음 온도가 $0$인 반직선의 끝으로 열류 $g$가 들어왔다. 끝 온도의 기록 $G(t)$만 남았다. $G : [0, \infty) \to \mathbb{R}$는 연속미분가능하고 $G(0) = 0$이다.

1. $t > 0$에서
   $$
   g(t) = \frac{1}{\sqrt{\pi}}\int_0^t \frac{G'(\tau)}{\sqrt{t - \tau}}\,d\tau
   $$
   로 두면, [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (6)의 $v$가 모든 $t > 0$에서 $v(0, t) = G(t)$를 만족함을 보여라. $G$의 크기에 조건을 더하지 않는다.
2. $G(t) = t$일 때와 $G(t) = t^{3/2}$일 때 열류를 구하라.
:::

:::solution
**1.** $p(t) = \frac{1}{\sqrt{\pi t}}$로 쓰면 $g = p \star G'$이고, $\mathsf{K}_{4\pi\tau}(0) = \frac{1}{\sqrt{4\pi\tau}}$이므로
$$
\begin{aligned}
v(0, t) &= 2\int_0^t \frac{g(s)}{\sqrt{4\pi(t - s)}}\,ds \\
&= (p \star g)(t)
\end{aligned}
$$
이다. [[laplace-transform-of-derivatives-and-convolutions|도함수와 합성곱의 라플라스 변환]]의 (4)와 그 (i)에 의해 $g$는 연속이고 $t \to 0$에서 $0$으로 가므로 $(0, T)$마다 유계이다. 그래서 (6)을 쓸 수 있다.

$T > 0$을 고정하고 $0 < t \le T$에서 보이면 된다. 두 식의 양쪽은 $T$까지의 $G'$의 값만 쓰므로, $t > T$에서 $G'(t) = G'(T)$가 되게 $G$를 바꾸어도 된다. 그러면 $G'$은 연속이고 유계이므로 모든 $\sigma > 0$에서 변환된다. 같은 항목의 (5)를 두 번 쓰고 표의 $\mathscr{L}p(s) = \frac{1}{\sqrt{s}}$과 (3)을 쓰면 $s > 0$에서
$$
\begin{aligned}
&\mathscr{L}(p \star g)(s) \\
&\ = \frac{1}{\sqrt{s}}\cdot\frac{1}{\sqrt{s}}\,\mathscr{L}(G')(s) \\
&\ = \frac{1}{s}\,\mathscr{L}(G')(s) = \mathscr{L}G(s)
\end{aligned}
$$
이다. 마지막 등호에서 $G(t) = \int_0^t G'$, 곧 $G(0) = 0$을 썼다. $p \star g$와 $G$는 연속이므로 [[laplace-transform|라플라스 변환]]의 (4)에 의해 모든 $t > 0$에서 같다.

**2.** $G(t) = t$이면 $G' = 1$이고
$$
g(t) = \frac{1}{\sqrt{\pi}}\int_0^t \frac{d\tau}{\sqrt{t - \tau}} = 2\sqrt{\frac{t}{\pi}}
$$
이다. $G(t) = t^{3/2}$이면 $G'(t) = \frac{3}{2}\sqrt{t}$는 $[0, \infty)$에서 연속이고, [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (1)에 의해
$$
\mathscr{L}g(s) = \sqrt{s}\cdot\frac{\Gamma(5/2)}{s^{5/2}} = \frac{3\sqrt{\pi}}{4}\cdot\frac{1}{s^2}
$$
이다. 따라서 $g(t) = \frac{3\sqrt{\pi}}{4}t$이다.

끝 온도를 정하는 것은 그때의 열류만이 아니라 지난 열류 전부이다. 거꾸로 열류를 되찾으려면 온도가 아니라 온도의 변화율이 필요하다. 그래서 기록의 작은 떨림이 열류에서는 크게 나타날 수 있다.
:::

:::exercise[땅속은 벽의 평균을 본다]
$\psi$와 $u(x, \cdot) = \psi(x, \cdot) \star g$는 [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (1), (2)의 것이고, $g$는 그 항목의 가정을 만족한다.

1. $t \to \infty$일 때 $g(t) \to L$이면, 모든 $x > 0$에서 $u(x, t) \to L$임을 보여라.
2. 모든 $x > 0$에서 $u(x, t) \to 0$이지만 $g(t)$는 수렴하지 않는 $0 \le g \le 1$인 $g$를 하나 들어라.
:::

:::solution
**1.** $g$는 구간 $(0, T)$마다 유계이고 $T$가 크면 그 뒤에서 $L$에 가까우므로 $(0, \infty)$에서 $|g| \le B$인 $B$가 있다. $\varepsilon > 0$이라 하고 $s \ge T$에서 $|g(s) - L| \le \varepsilon$인 $T > 0$을 고른다. $t > T$이면 $\psi \ge 0$이고 전체 적분이 $1$이므로
$$
\begin{aligned}
&\Bigl|u(x, t) - L\int_0^t \psi(x, \tau)\,d\tau\Bigr| \\
&\ \le \int_0^t \psi(x, t - s)|g(s) - L|\,ds \\
&\ \le (B + |L|)\int_{t-T}^{t} \psi(x, \tau)\,d\tau + \varepsilon
\end{aligned}
$$
이다. (1)에 의해 $\int_0^t \psi(x, \tau)\,d\tau = \operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr) \to 1$이고, $\int_{t-T}^{t} \psi(x, \tau)\,d\tau$는 둘 다 $1$로 가는 두 값의 차라 $0$으로 간다. $\varepsilon$은 아무 양수이므로 $u(x, t) \to L$이다.

**2.** 자연수 $k$마다 $[k, k + 2^{-k}]$에서 $1$, 그 밖에서 $0$인 $g$를 잡는다. $(0, T)$마다 유한개의 점을 빼고 연속이므로 가정을 만족한다. $t \to \infty$에서 $g$는 $1$과 $0$을 끝없이 되풀이해 얻으므로 수렴하지 않는다.

$x > 0$을 고정한다. $\psi(x, \tau)$는 $\tau > 0$에서 연속이고 $\tau \to 0+$와 $\tau \to \infty$에서 $0$으로 가므로 어떤 $C$ 이하이다. 또 $\psi(x, \tau) \le \frac{x}{2\sqrt{\pi}\,\tau^{3/2}}$이다. $u(x, t)$의 적분을 $s = \frac{t}{2}$에서 나눈다. $g = 1$인 구간의 길이의 합은 $1$이고, $s > \frac{t}{2}$에 걸리는 구간은 $k > \frac{t}{2} - 1$인 것이므로 $t > 4$이면
$$
\begin{aligned}
&0 \le u(x, t) \\
&\ \le \frac{x}{2\sqrt{\pi}}\Bigl(\frac{2}{t}\Bigr)^{3/2} + C\sum_{k > t/2 - 1} 2^{-k}
\end{aligned}
$$
이다. 오른쪽은 $0$으로 간다.

짧게 튀는 벽 온도는 아무리 높아도 전한 열이 적으면 땅속에 닿지 않는다. $x > 0$의 온도는 $g$의 순간의 값이 아니라 $\psi$로 잰 평균을 따른다. 그래서 1의 역은 거짓이다.
:::

:::exercise[45도 쐐기]
$Q = \{x \in \mathbb{R}^2 : 0 < x_2 < x_1\}$이고 두 벽 $x_2 = 0$과 $x_2 = x_1$의 온도는 $0$이다. $f : \overline{Q} \to \mathbb{R}$는 연속이고 유계이며 두 벽에서 $0$이다.

1. 처음 온도가 $f$인 유계 해를 $Q$ 위의 적분으로 하나 적어라. 핵에는 열핵이 몇 개 나오는가?
2. $f(x) = x_1x_2(x_1^2 - x_2^2)e^{-\lVert x \rVert^2/4}$일 때 1의 해를 적분 기호가 없는 식으로 구하라.
:::

:::solution
**1.** 쐐기를 대각선에 대해 반사하면 사분면 $\Omega = \{x_1 > 0,\ x_2 > 0\}$이 되고, 사분면은 [[image-method-for-the-heat-equation|열방정식의 영상법]]의 (2)로 풀린다. $y' = (y_2, y_1)$로 쓰고, $\overline{Q}$에서 $\tilde{f} = f$, 반대쪽에서 $\tilde{f}(y) = -f(y')$로 $\tilde{f} : \overline{\Omega} \to \mathbb{R}$를 정한다. $f$가 대각선에서 $0$이므로 $\tilde{f}$는 잘 정해지고 연속이며 유계이고, 두 좌표축에서 $0$이다. (2)를 $m = n = 2$, $\varepsilon_1 = \varepsilon_2 = -1$로 쓰면 유계 해 $\tilde{u}$가 하나뿐이다.

$-\tilde{u}(x', t)$도 처음 온도가 $-\tilde{f}(x') = \tilde{f}(x)$인 유계 해이고 벽의 조건을 만족한다. 해가 하나뿐이므로 $\tilde{u}(x', t) = -\tilde{u}(x, t)$이고, 대각선 $x = x'$에서 $\tilde{u} = 0$이다. 따라서 $\tilde{u}$를 $\overline{Q}$로 제한한 $u$가 찾는 해이다. 대각선 위쪽의 적분을 $y$와 $y'$을 바꾸어 $Q$로 옮기면
$$
\begin{aligned}
&u(x, t) = \int_Q \bigl(K_\Omega(x, y, t) \\
&\qquad - K_\Omega(x, y', t)\bigr)f(y)\,dy, \\
&K_\Omega(x, y, t) = \prod_{i=1}^{2}\bigl(\mathsf{K}_{4\pi t}(x_i - y_i) \\
&\qquad - \mathsf{K}_{4\pi t}(x_i + y_i)\bigr)
\end{aligned}
$$
이다. $K_\Omega$를 펼치면 열핵이 넷이므로 모두 여덟이다. 여덟 점은 $y$를 두 벽에 대해 되풀이해 반사한 점이고, $y$만 $Q$ 안에 있다.

**2.** $p(x) = x_1x_2(x_1^2 - x_2^2)$은 사차 동차다항식이고 $\operatorname{lap} p = 6x_1x_2 - 6x_1x_2 = 0$이다. $s = 1 + t$, $E = e^{-\lVert x \rVert^2/(4s)}$로 쓰고 $u = s^{-c}pE$로 두어 본다. 동차이므로 $\langle x, \operatorname{grad} p \rangle = 4p$이고 $\operatorname{grad} E = -\frac{x}{2s}E$이므로
$$
\begin{aligned}
\operatorname{lap}(pE) &= 2\langle \operatorname{grad} p, \operatorname{grad} E \rangle \\
&\qquad + p\operatorname{lap} E \\
&= \Bigl(-\frac{4}{s} + \frac{\lVert x \rVert^2}{4s^2} - \frac{1}{s}\Bigr)pE
\end{aligned}
$$
이다. 한편 $\partial_t(s^{-c}E) = s^{-c}\bigl(-\frac{c}{s} + \frac{\lVert x \rVert^2}{4s^2}\bigr)E$이므로 $c = 5$이면 해이다. 곧
$$
\begin{aligned}
&u(x, t) = \frac{x_1x_2(x_1^2 - x_2^2)}{(1 + t)^5} \\
&\qquad \cdot \exp\Bigl(-\frac{\lVert x \rVert^2}{4(1 + t)}\Bigr)
\end{aligned}
$$
이다. 이 식은 사분면 전체에서 유계이고 연속이며, 두 좌표축에서 $0$이고, $t = 0$에서 1의 $\tilde{f}$이다. 사분면의 유계 해가 하나뿐이므로 $\tilde{u}$와 같고, $\overline{Q}$에서 1의 해이다.
:::

:::exercise[한쪽을 데우고 한쪽을 막은 막대]
길이 $\ell$인 막대의 처음 온도는 $0$이다. $t > 0$에서 왼쪽 끝으로 열류 $1$이 들어오고($-\partial_1u(0, t) = 1$) 오른쪽 끝은 단열되어 있다($\partial_1u(\ell, t) = 0$). [[constant-flux-and-contact-temperature|정해진 열류와 접촉 온도]]의 (1)의 $w$를 쓴다.

1. 라플라스 변환으로 후보를 찾아
   $$
   \begin{aligned}
   &u(x, t) = \sum_{j=0}^{\infty}\bigl(w(2j\ell + x, t) \\
   &\qquad + w(2(j + 1)\ell - x, t)\bigr)
   \end{aligned}
   $$
   를 얻고, 이것이 문제의 해임을 확인하라.
2. $q(x, t) = \dfrac{t}{\ell} + \dfrac{(x - \ell)^2}{2\ell} - \dfrac{\ell}{6}$로 두면 $t \ge \ell^2$에서 $|u(x, t) - q(x, t)| \le \ell e^{-\pi^2t/\ell^2}$임을 보여라.
3. $\ell = 1$일 때 $u(0, 0.1)$과 $u(0, 2)$를 소수 넷째 자리까지 구하라. 각각 어느 식을 쓰는 것이 좋은가?
:::

:::solution
**1.** *후보.* [[laplace-transform-method|라플라스 변환법]]대로 변환하면 $U'' = sU$, $-U'(0, s) = \frac{1}{s}$, $U'(\ell, s) = 0$이고, $r = \sqrt{s}$로 쓰면
$$
U(x, s) = \frac{\cosh((\ell - x)r)}{s\,r\sinh(\ell r)}
$$
이다. 그 항목의 (3)의 (iii)으로 $\frac{1}{\sinh(\ell r)}$을 펼쳐 $\cosh((\ell - x)r) = \frac{1}{2}\bigl(e^{(\ell - x)r} + e^{-(\ell - x)r}\bigr)$을 곱하면
$$
\begin{aligned}
U(x, s) &= \sum_{j=0}^{\infty}\Bigl(\frac{e^{-(2j\ell + x)r}}{s\,r} \\
&\qquad + \frac{e^{-(2(j + 1)\ell - x)r}}{s\,r}\Bigr)
\end{aligned}
$$
이다. [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (6)으로 항마다 되돌리면 위의 급수이다.

*확인.* $z \ge 0$, $0 < t \le T$에서
$$
\begin{aligned}
&0 \le w(z, t) \le 2\sqrt{\frac{T}{\pi}}\,e^{-z^2/(4T)}, \\
&|\partial_1w(z, t)| = \operatorname{erfc}\Bigl(\frac{z}{2\sqrt{t}}\Bigr) \\
&\qquad \le e^{-z^2/(4T)}, \\
&\partial_tw(z, t) = \partial_1\partial_1w(z, t) \\
&\qquad = \frac{1}{\sqrt{\pi t}}e^{-z^2/(4t)}
\end{aligned}
$$
이다. $j \ge 1$이면 $2j\ell + x$와 $2(j + 1)\ell - x$는 모두 $2j\ell$ 이상이므로, 급수와 항별로 미분한 급수들은 $0 \le x \le \ell$, $\delta \le t \le T$에서 고르게 수렴하고($\delta > 0$), 급수 자체는 $0 \le t \le T$에서 고르게 수렴한다. 따라서 $u$는 $[0, \ell] \times [0, \infty)$에서 연속이고 $u(x, 0) = 0$이며, 항별로 미분하여 $t > 0$에서 열방정식의 해이다. 또
$$
\begin{aligned}
&-\partial_1u(x, t) \\
&\ = \sum_{j=0}^{\infty}\Bigl(\operatorname{erfc}\frac{2j\ell + x}{2\sqrt{t}} \\
&\qquad - \operatorname{erfc}\frac{2(j + 1)\ell - x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. $x = 0$이면 이웃한 항이 지워져 $\operatorname{erfc} 0 = 1$만 남고, $x = \ell$이면 괄호가 모두 $0$이다.

**2.** $\partial_tq = \frac{1}{\ell} = \partial_1\partial_1q$이고 $-\partial_1q(0, t) = 1$, $\partial_1q(\ell, t) = 0$이다. 그러므로 $z = u - q$는 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (5)의 노이만 문제의 해이고 처음 값은 $-q(x, 0)$이다. $\int_0^\ell \frac{(x - \ell)^2}{2\ell}\,dx = \frac{\ell^2}{6}$이므로 $q(\cdot, 0)$의 적분은 $0$이고 계수 $A_0$은 $0$이다. $-\frac{\ell}{6} \le q(x, 0) \le \frac{\ell}{3}$이므로 나머지 계수는 $|A_k| \le \frac{2\ell}{3}$이다. $\theta = e^{-\pi^2t/\ell^2}$으로 쓰면 $k^2 \ge k$이므로
$$
\begin{aligned}
|z(x, t)| &\le \frac{2\ell}{3}\sum_{k=1}^{\infty}\theta^{k^2} \\
&\le \frac{2\ell}{3}\cdot\frac{\theta}{1 - \theta}
\end{aligned}
$$
이다. $t \ge \ell^2$이면 $\theta \le e^{-\pi^2} < \frac{1}{3}$이므로 오른쪽은 $\ell\theta$ 이하이다.

**3.** $t = 0.1$에서는 1의 급수를 쓴다. 첫 항은 $w(0, 0.1) = 2\sqrt{0.1/\pi} = 0.35682\cdots$이고 나머지의 합은
$$
\begin{aligned}
&2\sum_{j=1}^{\infty} w(2j, 0.1) \\
&\ \le 2(0.357)\sum_{j=1}^{\infty} e^{-10j^2} < 0.00004
\end{aligned}
$$
이므로 $u(0, 0.1) = 0.3568\cdots$이다. 열이 아직 오른쪽 끝에서 되돌아오지 않아 반직선과 거의 같다. $t = 2$에서는 2를 쓴다. $q(0, 2) = 2 + \frac{1}{2} - \frac{1}{6} = \frac{7}{3}$이고 오차는 $e^{-2\pi^2} < 10^{-8}$이므로 $u(0, 2) = 2.3333\cdots$이다. 이때는 막대 전체가 같은 빠르기로 더워지고 온도의 모양은 포물선이다.
:::

:::exercise[흔들리는 공기 아래의 땅]
표면이 공기와 닿아 있는 땅이 있다. 공기의 온도는 모든 실수 $t$에서 $\sin\omega t$이고($\omega > 0$), 표면에서는 뉴턴의 냉각에 따라
$$
\partial_1u(0, t) = h\bigl(u(0, t) - \sin\omega t\bigr)
$$
이다. $h > 0$은 상수이다. $[0, \infty) \times \mathbb{R}$에서 연속이고 유계이며 $x > 0$에서 열방정식의 해인 $u$를 모두 구하라. 쓸 방법을 까닭과 함께 정하라. 표면의 온도는 공기보다 얼마나 덜 흔들리고 얼마나 늦는가?
:::

:::solution
**고르기.** 시각의 처음이 없으므로 처음 온도를 쓰는 라플라스 변환은 시작할 수 없다. 로뱅 조건에는 길이 $\frac{1}{h}$이 들어 있어 닮음해도 안 되고, 영상 하나로도 안 된다. 자료가 한 진동수로 흔들리므로 해도 같은 진동수로 흔들린다고 보고, [[periodic-boundary-temperature|온도파]]의 크기와 위상을 바꾸어 표면의 조건에 맞춘다. 로뱅 조건의 핵은 유일성에만 쓴다.

**찾기.** $a = \sqrt{\omega/2}$라 하자. 복소수 $A$에 대하여 $Ae^{i\omega t - (1 + i)ax}$의 허수부는 온도파를 상수배하고 시각을 옮긴 것이라 해이고, $|A|e^{-ax}$ 이하이다. 표면의 조건은 $-(1 + i)aA = h(A - 1)$이면 성립하므로
$$
A = \frac{h}{h + a + ia}
$$
로 둔다. $A = |A|e^{-i\delta}$로 쓰면
$$
\begin{aligned}
|A| &= \frac{h}{\sqrt{(h + a)^2 + a^2}}, \\
\delta &= \arctan\frac{a}{h + a}
\end{aligned}
$$
이고
$$
u(x, t) = |A|e^{-ax}\sin(\omega t - ax - \delta)
$$
이다.

**이것뿐이다.** 조건을 만족하는 두 함수의 차를 $z$라 하고 $|z| \le M$이라 하자. $z$는 유계인 해이고 $\partial_1z(0, t) = hz(0, t)$이다. $(x, t)$를 고정하고 $N > |t|$인 자연수 $N$을 잡아 시각 $-N$을 처음으로 보면, [[robin-condition-on-a-half-line|로뱅 조건의 반직선]]의 (1)의 (i)에 의해 $\tau = t + N$일 때
$$
\begin{aligned}
&z(x, t) \\
&\ = \int_0^\infty R_h(x, y, \tau)z(y, -N)\,dy
\end{aligned}
$$
이다. 그 항목의 (2)에서 $R_h > 0$이므로 (3)의 식에 의해
$$
\begin{aligned}
&|z(x, t)| \le M\operatorname{erf}\Bigl(\frac{x}{2\sqrt{\tau}}\Bigr) \\
&\ + Me^{hx + h^2\tau}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{\tau}} + h\sqrt{\tau}\Bigr)
\end{aligned}
$$
이다. $N \to \infty$이면 첫 항은 $0$으로 간다. 둘째 항은 [[error-function-and-step-data|오차함수와 계단 자료]]의 (2)의 $\operatorname{erfc}\zeta < \frac{e^{-\zeta^2}}{\zeta\sqrt{\pi}}$을 $\zeta = \frac{x}{2\sqrt{\tau}} + h\sqrt{\tau}$에 쓰면 $\zeta^2 = \frac{x^2}{4\tau} + hx + h^2\tau$이므로 $\frac{M}{h\sqrt{\pi\tau}}$보다 작고, 역시 $0$으로 간다. 왼쪽은 $N$과 무관하므로 $z(x, t) = 0$이다.

**읽기.** 표면의 흔들림의 크기는 공기의 $|A|$배로 $1$보다 작고, 위상은 $\delta$만큼, 시각으로는 $\frac{\delta}{\omega}$만큼 늦는다. $0 < \delta < \frac{\pi}{4}$이므로 늦음은 한 주기의 $\frac{1}{8}$보다 짧다. $h$가 $a$에 견주어 크면 $|A| \to 1$, $\delta \to 0$이어서 표면이 공기를 그대로 따르고, 작으면 $|A| \to 0$, $\delta \to \frac{\pi}{4}$이다. $a = \sqrt{\omega/2}$이므로 같은 땅에서도 빠른 흔들림일수록 표면에 덜 전해진다.
:::
