---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[시각마다 확산계수가 다른 물질]
$\kappa : [0, \infty) \to \mathbb{R}$는 연속이고 값이 모두 양수이다. $f : \mathbb{R}^n \to \mathbb{R}$는 연속이고 유계이다. $\mathbb{R}^n \times [0, \infty)$에서 연속이고 유계이며 $u(x, 0) = f(x)$이고 $\mathbb{R}^n \times (0, \infty)$에서
$$
\partial_tu = \kappa(t)\operatorname{lap}u
$$
인 $u$를 찾는다. $u$와 $\partial_ju$, $\partial_i\partial_ju$, $\partial_tu$가 연속이라는 뜻의 해이다.

1. 어떤 방법을 쓸지 까닭과 함께 정하고, 해가 정확히 하나 있음을 보여라.
2. $n = 1$, $f(x) = \cos x + \cos 3x$일 때 $\kappa(t) = \frac{1}{1 + t}$과 $\kappa(t) = e^{-t}$에서 해를 구하라. 두 물질은 오래 지나면 고르게 온도 $0$으로 가는가?
:::

:::solution
**방법을 정한다.** 열핵 적분은 확산계수가 상수 $1$인 방정식의 것이므로 바로 쓸 수 없다. 라플라스 변환은 $\kappa(t)$를 곱한 것을 간단한 식으로 바꾸지 못한다. 그런데 $\kappa$는 자리에 따르지 않으므로 어디서나 같은 비율로 시계가 빨라지거나 느려지는 것과 같다. 시계를 바꾸면 계수가 $1$인 방정식이 된다.

**1.** $\tau(t) = \int_0^t\kappa$라 하자. $\tau' = \kappa > 0$이므로 $\tau$는 $[0, \infty)$에서 순증가이고 연속미분가능하다. $v$를 $f$의 열핵 적분을 $t = 0$에서 $f$로 늘인 것이라 하고 $u(x, t) = v(x, \tau(t))$로 둔다. 연쇄법칙에 의해
$$
\begin{aligned}
\partial_tu(x, t) &= \kappa(t)\,(\partial_tv)(x, \tau(t)) \\
&= \kappa(t)\operatorname{lap}u(x, t)
\end{aligned}
$$
이고, $v$는 연속이고 유계이므로([[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1), (2), (4)) $u$는 조건을 모두 만족한다.

거꾸로 $u$가 그런 해라 하자. $T > 0$이고 $S = \tau(T)$이면 $\tau : [0, T] \to [0, S]$의 역함수 $\eta$는 연속이고 $(0, S)$에서 $\eta' = \frac{1}{\kappa(\eta)}$이다. $w(x, s) = u(x, \eta(s))$는 $\partial_sw = \operatorname{lap}w$를 만족하고 유계이며 $w(x, 0) = f(x)$이므로 [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)에 의해 $w = v$이다. 따라서 $u(x, t) = v(x, \tau(t))$이다.

**2.** $e^{-t}\cos x + e^{-9t}\cos 3x$는 유계인 해이므로 $v$이다. 따라서
$$
u(x, t) = e^{-\tau(t)}\cos x + e^{-9\tau(t)}\cos 3x
$$
이다.

$\kappa = \frac{1}{1 + t}$이면 $\tau = \ln(1 + t)$이므로
$$
u(x, t) = \frac{\cos x}{1 + t} + \frac{\cos 3x}{(1 + t)^9}
$$
이다. 온도는 고르게 $0$으로 가지만 지수가 아니라 거듭제곱의 빠르기이다.

$\kappa = e^{-t}$이면 $\tau = 1 - e^{-t} < 1$이므로 모든 $t$에서 $u(0, t) > e^{-1} + e^{-9}$이다. $0$으로 가지 않는다. 이 물질에서는 아무리 기다려도 계수가 $1$인 물질의 시각 $1$보다 더 식지 못한다.
:::

:::exercise[바람 속에서 불어나는 물질을 한 자리에서 재기]
$b > 0$, $c > 0$이고
$$
\partial_tu = \partial_1\partial_1u + b\,\partial_1u + cu
$$
를 $\mathbb{R} \times (0, \infty)$에서 생각한다. 처음에 $x < 0$에서 $u = 1$, $x > 0$에서 $u = 0$이다. $(0, 0)$을 뺀 $\mathbb{R} \times [0, \infty)$에서 연속이고 모든 $T > 0$에서 $0 \le t \le T$ 위에서 유계인 해를 찾는다.

1. 어떤 방법을 쓸지 까닭과 함께 정하고 해를 구하라.
2. 각 시각 $t$에 $u$의 상한은 $e^{ct}$임을 보여라. 한편 원점에서 재는 값 $u(0, t)$는 $c \le \frac{b^2}{4}$이면 $0$으로, $c > \frac{b^2}{4}$이면 한없이 커짐을 보여라.
:::

:::solution
**방법을 정한다.** 항 $b\partial_1u$는 그래프를 왼쪽으로 빠르기 $b$로 옮기고, 항 $cu$는 곳곳에서 같은 비율로 불린다. 영역이 직선 전체이므로 옮겨도 영역이 그대로이다. 그래서 바람을 따라 움직이며 불어난 비율을 나누어 보면 열방정식이 남는다. 푸리에 변환법도 계수가 상수이므로 형식으로는 되지만, 이 처음 값은 절대적분가능하지 않아서 변환이 정해지지 않는다. 영상법과 짝·홀 늘이기는 일계항이 반사할 때 부호를 바꾸므로 맞지 않는다.

**1.** $v$가 열방정식의 해이면 $u(x, t) = e^{ct}v(x + bt, t)$는
$$
\begin{aligned}
\partial_tu &= cu + e^{ct}\bigl(b\,\partial_1v + \partial_tv\bigr) \\
&= cu + b\,\partial_1u + \partial_1\partial_1u
\end{aligned}
$$
를 만족한다($v$의 도함수는 $(x + bt, t)$에서의 값이다). 거꾸로 $u$가 해이면 $v(y, t) = e^{-ct}u(y - bt, t)$가 열방정식의 해이다. $t = 0$에서 두 함수는 같고, 이 대응은 $(0, 0)$을 뺀 곳에서의 연속과 시각이 유계인 범위에서의 유계를 지킨다. $v$는 처음에 $x < 0$에서 $1$, $x > 0$에서 $0$이므로 [[error-function-and-step-data|오차함수와 계단 자료]]의 (3)과 (4)를 $-x$에 쓰면 $v(x, t) = \frac{1}{2}\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$ 하나뿐이다. 따라서
$$
u(x, t) = \frac{e^{ct}}{2}\operatorname{erfc}\Bigl(\frac{x + bt}{2\sqrt{t}}\Bigr)
$$
이다.

**2.** $\operatorname{erfc} < 2$이고 $x \to -\infty$이면 $\operatorname{erfc} \to 2$이므로 상한은 $e^{ct}$이다. 원점에서는 $z = \frac{b\sqrt{t}}{2}$로 쓰면 $u(0, t) = \frac{1}{2}e^{ct}\operatorname{erfc}z$이고 $z^2 = \frac{b^2t}{4}$이다. 같은 항목의 (2)에 의해
$$
\begin{aligned}
&\frac{e^{(c - b^2/4)t}}{b\sqrt{\pi t}}\Bigl(1 - \frac{2}{b^2t}\Bigr) < u(0, t) \\
&\qquad < \frac{e^{(c - b^2/4)t}}{b\sqrt{\pi t}}
\end{aligned}
$$
이다. $c \le \frac{b^2}{4}$이면 오른쪽이 $0$으로 가고, $c > \frac{b^2}{4}$이면 왼쪽이 한없이 커진다.

전체로는 늘 불어나는데도 바람이 세면 한 자리에서는 사라지는 것으로 보인다. 이 까닭에 "불어나는가"라는 물음은 어디서 재는지를 함께 말해야 답이 있다.
:::

:::exercise[같은 바람, 두 끝이 막힌 자리]
$b$, $c$는 실수이고 $f : [0, \pi] \to \mathbb{R}$는 연속이며 $f(0) = f(\pi) = 0$이다. 앞 문제의 방정식을 막대 $(0, \pi)$에서 두 끝의 값을 $0$으로 하여 푼다. 해는 $[0, \pi] \times [0, \infty)$에서 연속인 것을 찾는다.

1. 앞 문제의 방법은 왜 여기서 품이 드는가? 알맞은 방법을 정하고 해를 급수로 구하라.
2. 모든 $f$에서 해가 $0$으로 가는 $b$, $c$의 조건을 구하라. $b = 2$, $c = \frac{3}{2}$, $f(x) = e^{-x}\sin x$일 때의 해는 무엇인가?
:::

:::solution
**방법을 정한다.** $v(y, t) = e^{-ct}u(y - bt, t)$로 바꾸면 끝이 $y = bt$와 $y = \pi + bt$로 움직인다. 방정식은 쉬워지지만 영역이 시각마다 달라져 고유함수로 펼칠 수 없다. 끝을 움직이지 않고 일계항을 없애려면 자리의 함수를 곱한다. $u = e^{\alpha x + \beta t}w$로 두면
$$
\begin{aligned}
&\partial_tu - \partial_1\partial_1u - b\,\partial_1u - cu \\
&= e^{\alpha x + \beta t}\bigl(\partial_tw - \partial_1\partial_1w \\
&\quad - (2\alpha + b)\,\partial_1w \\
&\quad + (\beta - \alpha^2 - b\alpha - c)\,w\bigr)
\end{aligned}
$$
이므로 $\alpha = -\frac{b}{2}$, $\beta = c - \frac{b^2}{4}$로 잡는다. 곱한 함수는 $0$이 아니므로 끝에서 $0$이라는 조건도 그대로이다.

**1.** $w$는 처음 온도가 $e^{bx/2}f(x)$인 디리클레 문제의 열흐름이다. 이 대응은 거꾸로도 되므로 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)에 의해 해는 정확히 하나이고, $t > 0$에서
$$
\begin{aligned}
&u(x, t) = e^{-bx/2} \\
&\quad \cdot \sum_{k=1}^{\infty} b_k\,e^{(c - b^2/4 - k^2)t}\sin kx, \\
&b_k = \frac{2}{\pi}\int_0^\pi e^{by/2}f(y)\sin ky\,dy
\end{aligned}
$$
이다([[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (2)).

**2.** 조건은
$$
c < 1 + \frac{b^2}{4}
$$
이다. 이때 $w$의 최댓값은 $t \ge 1$에서 $e^{-t}$의 상수배 이하이므로(디리클레 문제 항목의 (4)) $u$는 고르게 $0$으로 간다. $c \ge 1 + \frac{b^2}{4}$이면 $f(x) = e^{-bx/2}\sin x$의 해 $e^{(c - b^2/4 - 1)t}e^{-bx/2}\sin x$가 $0$으로 가지 않는다.

$b = 2$, $c = \frac{3}{2}$이면 $f$는 바로 이 꼴이고 해는 $e^{-t/2}e^{-x}\sin x$이다. 같은 $b$, $c$를 직선 전체에 쓰면 앞 문제에서 $c > \frac{b^2}{4} = 1$이므로 한 자리에서도 한없이 커진다. 끝에서 잃는 양이 지수에 $-1$을 더해 결과를 뒤집었다.
:::

:::exercise[잠깐 데운 표면]
긴 막대 $x \ge 0$의 처음 온도가 $0$이다. $0 < t \le 1$ 동안 끝으로 세기 $1$의 열류를 넣고($-\partial_1v(0, t) = 1$), 그 뒤에는 끝을 단열한다.

1. 어떤 방법을 쓸지 까닭과 함께 정하고, $t > 1$에서 끝의 온도 $v(0, t)$를 구하라. $t = 4$에서는 얼마인가?
2. 처음부터 끝점에 열 $1$을 한꺼번에 놓은 단열된 막대로 보면 끝의 온도가 $\frac{1}{\sqrt{\pi t}}$이다. $t > 1$에서
   $$
   \frac{1}{\sqrt{\pi t}} \le v(0, t) \le \frac{1}{\sqrt{\pi(t - 1)}}
   $$
   임을 보여라. 이 바꿔치기의 상대 오차가 $1\,\%$ 이하임이 보장되는 때는 언제부터인가?
:::

:::solution
**방법을 정한다.** 영역은 반직선이고 자료는 끝에서 시각에 따라 변하는 열류이다. 처음 온도를 반사하는 영상법은 벽으로 드나드는 열이 $0$일 때의 방법이라 첫 $1$초에 맞지 않는다. 닮음해는 자료가 늘이기에 대해 상수배가 될 때의 방법인데 시각 $1$이라는 잣대가 있어 쓸 수 없다. 알맞은 것은 끝의 자료를 시각마다 나누어 더하는 방법, 곧 라플라스 변환에서 나온 [[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (6)이다.

**1.** $g$를 $0 < s \le 1$에서 $1$, $s > 1$에서 $0$이라 하면
$$
v(x, t) = 2\int_0^t \mathsf{K}_{4\pi(t - s)}(x)g(s)\,ds
$$
가 해이다. 그 항목의 (6)의 (i)과 (ii)에 의해 연속이고 열방정식을 만족하며, $g$가 연속인 $t \ne 1$에서 끝의 열류가 $g(t)$이다. $\mathsf{K}_{4\pi\tau}(0) = \frac{1}{\sqrt{4\pi\tau}}$이므로 $t > 1$에서
$$
\begin{aligned}
v(0, t) &= \int_0^1\frac{ds}{\sqrt{\pi(t - s)}} \\
&= \frac{2}{\sqrt{\pi}}\bigl(\sqrt{t} - \sqrt{t - 1}\bigr)
\end{aligned}
$$
이다. $t = 4$이면 $\frac{2}{\sqrt{\pi}}(2 - \sqrt{3}) = 0.3023$이다.

**2.** $0 \le s \le 1$에서 $\frac{1}{\sqrt{\pi t}} \le \frac{1}{\sqrt{\pi(t - s)}} \le \frac{1}{\sqrt{\pi(t - 1)}}$이고 구간의 길이가 $1$이므로, 적분하면 부등식이 나온다. 따라서
$$
1 \le \sqrt{\pi t}\;v(0, t) \le \sqrt{\frac{t}{t - 1}}
$$
이다. 오른쪽이 $1.01$ 이하인 것은 $\frac{t - 1}{t} \ge \frac{1}{1.0201}$, 곧 $t \ge \frac{1.0201}{0.0201} = 50.75\ldots$일 때이다. 이때부터는 열을 넣은 시간 동안의 일정을 잊고 총량 $1$만 보아도 된다. $t = 4$에서는 $0.3023$과 $\frac{1}{\sqrt{4\pi}} = 0.2821$로 아직 $7\,\%$ 다르다. 실제로는 $v$의 식에서 더 일찍 $1\,\%$ 안에 들지만, 이 어림은 적분을 계산하지 않고 얻은 것이다.
:::

:::exercise[찬 벽과 단열 벽이 만나는 구석]
$\Omega = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_2 > 0\}$에서 벽 $x_1 = 0$은 온도 $0$, 벽 $x_2 = 0$은 단열되어 있다. 처음 온도는 $f(x) = x_1e^{-\lVert x \rVert^2}$이다. 유계인 해를 구하고, $\Omega$에 남은 열 $\int_\Omega u$가 오래 지난 뒤 어떤 빠르기로 주는지 구하라. 먼저 방법을 까닭과 함께 정하라.
:::

:::solution
**방법을 정한다.** 영역이 유계가 아니어서 고유함수의 급수가 없다. 두 벽은 평평하고 서로 수직이며 조건이 온도 $0$과 단열이므로 영상법이 맞는다. 처음 온도를 $x_1$에 대하여 홀로, $x_2$에 대하여 짝으로 늘인다. 그런데 $f$의 식 $x_1e^{-\lVert x \rVert^2}$은 이미 $x_1$의 홀함수이고 $x_2$의 짝함수이므로, 늘인 함수가 $\mathbb{R}^2$ 전체에서 같은 식으로 주어진다. 네 영상의 합을 적을 것 없이 전체 공간의 문제를 풀면 된다. $x_1$에 대한 변환으로 끝의 조건을 다루는 방법도 있지만 두 벽의 조건이 달라 변환을 두 번 해야 한다.

**해.** $\mathbb{R}^2$에서 처음 온도는 $x_1$의 함수 $x_1e^{-x_1^2}$과 $x_2$의 함수 $e^{-x_2^2}$의 곱이다. $s = 1 + 4t$라 하자. $q(y, t) = s^{-1/2}e^{-y^2/s}$는 처음 값이 $e^{-y^2}$인 일차원 열방정식의 해이다.
$$
\begin{aligned}
\partial_tq &= \Bigl(-\frac{2}{s} + \frac{4y^2}{s^2}\Bigr)q, \\
\partial_1\partial_1q &= \Bigl(-\frac{2}{s} + \frac{4y^2}{s^2}\Bigr)q
\end{aligned}
$$
이기 때문이다. $q$는 매끄러우므로 $-\frac{1}{2}\partial_1q = y\,s^{-3/2}e^{-y^2/s}$도 해이고 처음 값이 $ye^{-y^2}$이다. [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (4)에 의해 두 해의 곱
$$
u(x, t) = \frac{x_1}{(1 + 4t)^2}\exp\Bigl(-\frac{\lVert x \rVert^2}{1 + 4t}\Bigr)
$$
도 해이다. $x_1 = 0$에서 $0$이고, $x_2$의 짝함수이므로 $x_2 = 0$에서 $\partial_2u = 0$이며, 연속이고 유계이다. $f$는 $x_1 = 0$에서 $0$이므로 [[image-method-for-the-heat-equation|열방정식의 영상법]]의 (2)를 $\varepsilon_1 = -1$, $\varepsilon_2 = 1$로 쓰면 유계인 해는 이것뿐이다.

**남은 열.** $\int_0^\infty x_1e^{-x_1^2/s}dx_1 = \frac{s}{2}$이고 $\int_0^\infty e^{-x_2^2/s}dx_2 = \frac{\sqrt{\pi s}}{2}$이므로
$$
\begin{aligned}
\int_\Omega u(x, t)\,dx &= \frac{1}{s^2} \cdot \frac{s}{2} \cdot \frac{\sqrt{\pi s}}{2} \\
&= \frac{\sqrt{\pi}}{4\sqrt{1 + 4t}}
\end{aligned}
$$
이다. 처음에는 $\frac{\sqrt{\pi}}{4}$이고, 오래 지나면 $t^{-1/2}$의 빠르기로 준다. 단열 벽은 열을 내보내지 않으므로 이것은 모두 찬 벽 $x_1 = 0$으로 빠져나간 것이다.
:::

:::exercise[모양을 모르는 물체가 식는 시간]
$\Omega \subset \mathbb{R}^3$은 울퉁불퉁한 유계 열린집합으로 경계의 모든 점에서 바깥 공 조건을 만족한다. 아는 것은 한 변이 $1$인 열린 정육면체 $Q$에 들어 있고, 한 변이 $\frac{1}{2}$인 열린 정육면체 $Q'$을 품는다는 것뿐이다. 처음 온도 $f$는 연속이고 $0 \le f \le 1$이며 $Q'$에서 $1$, 경계에서 $0$이다. 경계를 $0$으로 지킨다.

모든 점의 온도가 $\frac{1}{100}$ 이하가 되는 첫 시각을 $t_*$라 하자. 방법을 까닭과 함께 정하고 $0.04 < t_* < 0.181$임을 보여라.
:::

:::solution
**방법을 정한다.** 모양을 모르므로 $\Omega$의 고유함수를 구할 수 없고, 차분법이나 유한요소법도 영역을 넣어야 시작한다. 최대 원리만 쓰면 온도가 $1$ 이하라는 것밖에 모른다. 에너지 방법은 $\lambda_1(\Omega) \ge 3\pi^2$으로 노름의 어림을 주지만 묻는 것은 모든 점의 온도이다. 그런데 온도는 영역이 커지면 커지고, 정육면체에서는 식을 안다. 그래서 정육면체 둘 사이에 끼운다.

**위에서 누르기.** $x \in \Omega$이면 [[dirichlet-heat-kernel-of-a-domain|영역의 열핵과 열 자취]]의 (2)와 (4)에 의해
$$
\begin{aligned}
u(x, t) &= \int_\Omega p_\Omega(x, y, t)f(y)\,dy \\
&\le \int_Q p_Q(x, y, t)\,dy
\end{aligned}
$$
이다. 오른쪽은 처음 온도가 $1$인 $Q$의 온도이므로 [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (2)에 의해 길이 $1$인 구간의 온도 셋의 곱이다. 구간의 온도는
$$
\begin{aligned}
&\sum_{j=0}^{\infty}\frac{4}{(2j + 1)\pi}e^{-(2j+1)^2\pi^2t} \\
&\qquad \cdot \sin(2j + 1)\pi y
\end{aligned}
$$
이다. $(2j + 1)^2 - 1 = 4j(j + 1) \ge 8j$이므로 $\rho = e^{-8\pi^2t}$로 쓰면 이것은
$$
\frac{4}{\pi}e^{-\pi^2t}\Bigl(1 + \frac{1}{3} \cdot \frac{\rho}{1 - \rho}\Bigr)
$$
이하이다. $t = 0.181$이면 $\rho < 10^{-6}$이므로 괄호는 $1.000001$보다 작고, 세제곱하면
$$
\begin{aligned}
u(x, 0.181) &\le 1.00001\Bigl(\frac{4}{\pi}\Bigr)^3e^{-0.543\pi^2} \\
&< 0.0098
\end{aligned}
$$
이다. 세 번 곱한 이 값은 $x$와 무관하므로 $\sup_xu(x, 0.181) < \frac{1}{100}$이다. $u$는 $\overline{\Omega} \times [0, \infty)$에서 연속이고 $\overline{\Omega}$는 콤팩트이므로 각 시각의 최댓값은 $t$에 대하여 연속이고, $0.181$보다 조금 앞에서도 $\frac{1}{100}$ 이하이다. 따라서 $t_* < 0.181$이다.

**아래에서 받치기.** $x_0$을 $Q'$의 중심이라 하자. $f \ge 0$이고 $Q'$에서 $f = 1$이므로 같은 두 항목에 의해
$$
\begin{aligned}
u(x_0, t) &\ge \int_{Q'}p_\Omega(x_0, y, t)\,dy \\
&\ge \int_{Q'}p_{Q'}(x_0, y, t)\,dy
\end{aligned}
$$
이고, 오른쪽은 길이 $\frac{1}{2}$인 구간의 가운데 온도의 세제곱이다. 가운데 온도는 교대급수이므로 첫 항에서 둘째 항의 크기를 뺀 것 이상이다. $t \le 0.04$이면 $x_0$의 오른쪽 어림은 시각에 대하여 줄어들므로($Q'$의 온도를 시각 $s$에 다시 시작하면 처음 온도가 $1$ 이하인 것이 되어 비교할 수 있다) $t = 0.04$만 보면 된다. 그때
$$
\begin{aligned}
&\frac{4}{\pi}e^{-0.16\pi^2} - \frac{4}{3\pi}e^{-1.44\pi^2} \\
&\qquad > 0.262
\end{aligned}
$$
이고 $0.262^3 > 0.0179 > \frac{1}{100}$이다. 온도는 연속이므로 $0.04$보다 조금 뒤까지도 그렇다. 따라서 $t_* > 0.04$이다.

두 한계의 비는 약 $4.5$이다. 한 변의 비가 $2$이므로 식는 시간은 $4$배쯤 다를 수 있고, 모양을 더 알지 못하면 이보다 크게 좁힐 수 없다.
:::

:::exercise[짧은 동안은 긴 막대]
길이 $\ell$, 확산계수 $\kappa$인 막대의 처음 온도가 $0$이다. $t > 0$에서 왼쪽 끝을 $1$, 오른쪽 끝을 $0$으로 지킨다. 막대의 온도를 $u$라 하자. 다음 두 물음에 각각 어떤 식을 쓸지 까닭과 함께 정하고 답하라.

1. 구리 막대 $\ell = 1\ \mathrm{m}$, $\kappa = 1.1 \times 10^{-4}\ \mathrm{m^2/s}$(계산을 위해 가정한 값)에서, 막대를 끝없이 긴 것으로 보아도 모든 점에서 오차가 $\frac{1}{100}$ 이하인 것은 몇 초까지 보장되는가?
2. $\kappa t = \frac{1}{2}\ell^2$일 때 막대 한가운데의 온도를 오차 $10^{-8}$ 이하로 구하라.
:::

:::solution
[[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (2)의 (ii)와 (3)에 의해 $x = \ell y$, $t = \frac{\ell^2}{\kappa}s$로 쓰면 온도는 $(y, s)$의 함수로 길이 $1$, 확산계수 $1$인 막대의 것이다. 이것은 [[one-heat-problem-four-ways|열방정식의 한 문제를 네 가지로 풀기]]의 문제이다. 그 해도 $u(y, s)$로 적는다.

**1. 반직선의 해.** 짧은 시간에는 왼쪽 끝의 열이 오른쪽 끝에 거의 닿지 않으므로 오른쪽 벽을 없앤 $v(y, s) = \operatorname{erfc}\bigl(\frac{y}{2\sqrt{s}}\bigr)$를 후보로 한다. 급수를 쓰면 짧은 시간에 많은 항이 든다. 오차 $w = v - u$는 막대에서 열방정식의 해이고 모서리 $(0, 0)$을 뺀 곳에서 연속이고 유계이며, 처음과 $y = 0$에서 $0$이다. $y = 1$에서는
$$
0 \le w(1, s) = \operatorname{erfc}\Bigl(\frac{1}{2\sqrt{s}}\Bigr) \le e^{-1/(4s)}
$$
이다([[error-function-and-step-data|오차함수와 계단 자료]]의 (2)). 오른쪽은 $s$가 커지면 커진다. 모서리를 뺀 최대 원리(같은 문제 항목의 (1))를 $w$와 $-w$에 쓰면 $0$부터 $s$까지의 모든 시각과 모든 점에서 $0 \le w \le e^{-1/(4s)}$이다. 이것이 $\frac{1}{100}$ 이하인 것은
$$
s \le \frac{1}{4\ln 100} = 0.05428\ldots
$$
일 때이므로
$$
\begin{aligned}
t &\le \frac{0.05428 \cdot 1^2}{1.1 \times 10^{-4}}\ \mathrm{s} \\
&= 493\ \mathrm{s}
\end{aligned}
$$
까지, 곧 약 $8$분까지 보장된다.

**2. 정상해와 급수.** $s = \frac{1}{2}$은 긴 시간이다. 반직선의 해는 오른쪽 벽을 모르므로 쓸 수 없고, 네 가지로 풀기 항목의 (4)에서 급수를 첫 항까지만 쓴 오차는
$$
\begin{aligned}
&\frac{2}{2\pi} \cdot \frac{e^{-4\pi^2s}}{1 - e^{-5\pi^2s}} \\
&\qquad < 10^{-9}
\end{aligned}
$$
이다. 따라서 온도는
$$
\begin{aligned}
&1 - \frac{1}{2} - \frac{2}{\pi}e^{-\pi^2/2}\sin\frac{\pi}{2} \\
&\qquad = 0.49542150\ldots
\end{aligned}
$$
이다. 정상 온도 $\frac{1}{2}$에 거의 이르렀다.
:::

:::exercise[여섯 상황]
상황마다 먼저 쓸 방법을 표([[choosing-a-method-for-the-heat-equation|열방정식을 푸는 방법 고르기]])에서 골라 까닭을 한두 문장으로 적고, 물음에 답하라.

1. 반지름 $1$인 원판, 경계 온도 $0$, 처음 온도 $1 - \lVert x \rVert^2$. 오래 지난 뒤 온도는 어떤 지수의 빠르기로 주는가?
2. 직선 전체, 처음 온도 $0$, 열원 $F(x, t) = \cos x$. 유계인 해는?
3. 반직선, 처음 온도 $0$, 끝의 온도 $\sqrt{t}$. 해는?
4. $\Omega$는 유계 열린집합, $\partial_tu = \operatorname{lap}u - \sin u$, 경계에서 $0$, 처음에 $0 \le u \le \pi$. 나중에 $u$가 $\pi$를 넘을 수 있는가?
5. 전도율이 네 곳에서 끊기는 막대, 두 끝 $0$, 처음 온도 $1$. 시각 $1$의 온도 분포를 수로 얻고 싶다.
6. 두 끝이 $0$인 막대의 시각 $1$의 온도를 오차 $\delta$로 재었다. 시각 $\frac{1}{2}$의 온도는? 더 물어야 할 것은 무엇인가?
:::

:::solution
**1.** *변수분리.* 영역과 처음 온도가 회전해도 그대로이므로 $\operatorname{J}_0$만 나온다. 벽이 휘어 영상법은 안 된다. [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (3)에서 첫 항은 $b_1e^{-j_{0,1}^2t}\operatorname{J}_0(j_{0,1}\lVert x \rVert)$이고, $0 \le r < 1$에서 $1 - r^2 > 0$, $\operatorname{J}_0(j_{0,1}r) > 0$이므로 $b_1 > 0$이다. 지수는 $j_{0,1}^2 = 5.783$이다.

**2.** *정상해 빼기.* 열원이 시각에 따르지 않고 유계인 정상해 $\cos x$가 있다($-(\cos x)'' = \cos x$). $z = u - \cos x$는 처음 온도가 $-\cos x$인 열방정식의 유계인 해이므로 $-e^{-t}\cos x$이고([[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3))
$$
u(x, t) = (1 - e^{-t})\cos x
$$
이다. 뒤아멜 원리로도 같은 답이 나오지만 적분을 해야 한다. 열원이 $F = 1$이면 유계인 정상해가 없어 이 방법이 막히고, 해는 $u = t$이다.

**3.** *라플라스 변환.* 반직선의 끝 온도가 시각에 따라 변한다. $\sqrt{t}$의 변환은 $\frac{\sqrt{\pi}}{2}s^{-3/2}$이므로([[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (1)) 해의 변환은 $\frac{\sqrt{\pi}}{2} \cdot \frac{e^{-x\sqrt{s}}}{s\sqrt{s}}$이고([[boundary-temperature-on-a-half-line|끝 온도가 변하는 반직선]]의 (5)), 표의 (6)에서
$$
\begin{aligned}
u(x, t) &= \sqrt{t}\,e^{-x^2/(4t)} \\
&\quad - \frac{\sqrt{\pi}}{2}\,x\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
이다. $x = 0$에서 $\sqrt{t}$이다. 이 자료는 늘이면 상수배가 되므로 닮음해의 방법으로도 풀린다.

**4.** *비교 원리.* 방정식이 선형이 아니고 묻는 것은 크기뿐이다. $g(y) = -\sin y$는 $|g(y) - g(z)| \le |y - z|$이고 $g(0) = g(\pi) = 0$이며 포물 경계에서 $0 \le u \le \pi$이므로 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (3)에 의해 $0 \le u \le \pi$가 지켜진다. 넘을 수 없다.

**5.** *약해와 갤러킨 방법.* 계수가 끊겨 고전적 해를 기대할 수 없다. 해의 존재는 [[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (1)이 주고, 값은 [[galerkin-method-for-parabolic-problems|포물형 문제의 갤러킨 방법]]으로 얻는다. 끊기는 네 점을 나눈 점에 넣은 일차 유한요소를 쓰면 행렬의 성분이 조각마다 상수인 전도율로 정확히 계산된다. 처음 온도 $1$은 경계값과 어긋나지만 $H$의 원소이면 충분하다(같은 항목의 (3)).

**6.** *정칙화.* 나중에서 앞으로 가는 문제이므로 급수의 계수에 $e^{\lambda_k/2}$을 그대로 곱하면 잰 오차가 한없이 불어난다. 처음 온도의 크기의 한계 $M$을 물어야 한다. $M$을 알면 [[regularized-backward-heat-problem|거꾸로 푸는 문제의 정칙화]]의 절차가 오차 $\sqrt{2M\delta}$ 이하의 답을 준다(그 항목의 (2)에서 $T = 1$, $t = \frac{1}{2}$). $M$을 모르면 오차를 누를 방법이 없다.
:::
