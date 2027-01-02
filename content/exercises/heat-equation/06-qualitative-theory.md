---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[1 로 모이는 반응]
$0 < a \le 1 \le b$이고, 모든 $T > 0$에서 $u$는 $\mathbb{R}^n \times [0, T]$에서 유계이고 연속이며 $\mathbb{R}^n \times (0, \infty)$에서
$$
\partial_tu = \operatorname{lap}u + u - u^3
$$
의 해라고 하자. 모든 $x$에서 $a \le u(x, 0) \le b$이다.

1. 모든 $x$와 $t \ge 0$에서 $y_a(t) \le u(x, t) \le y_b(t)$임을 보여라. 여기서
   $$
   y_c(t) = \frac{1}{\sqrt{1 + (c^{-2} - 1)e^{-2t}}}
   $$
   이다.
2. $t \to \infty$일 때 $u$가 $1$로 고르게 수렴함을 보이고, $a = 0.1$, $b = 2$일 때 $t = 3$에서 $u$의 범위를 구하라.
3. $a > 0$을 $a \ge 0$으로 바꾸면 2의 수렴은 어떻게 되는가?
:::

:::solution
**1.** $c > 0$이라 하자. $c^{-2} - 1 > -1$이고 $0 < e^{-2t} \le 1$이므로 제곱근 안은 양수이다. $q = 1 + (c^{-2} - 1)e^{-2t}$로 쓰면 $q' = -2(q - 1)$이므로
$$
\begin{aligned}
y_c' &= -\frac{1}{2}q^{-3/2}q' \\
&= q^{-3/2}(q - 1) \\
&= y_c - y_c^3
\end{aligned}
$$
이고 $y_c(0) = c$이다. $g(y) = y - y^3$은 $|y|, |z| \le R$에서 $|g(y) - g(z)| \le (1 + 3R^2)|y - z|$이므로 국소 립시츠이다. $T > 0$마다 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (나)의 경우에 (2)를 $y_a$, $y_b$로 쓰면 $[0, T]$에서 주장이 나온다.

**2.** $y_a(t) \le 1 \le y_b(t)$이므로 모든 $x$에서
$$
\begin{aligned}
|u(x, t) - 1| \le \max\{&1 - y_a(t), \\
&y_b(t) - 1\}
\end{aligned}
$$
이다. 오른쪽은 $x$와 무관하고 $t \to \infty$이면 $0$으로 간다. $a = 0.1$이면 $a^{-2} - 1 = 99$이므로 $y_a(3) = (1 + 99e^{-6})^{-1/2} = 0.8961$이고, $b = 2$이면 $y_b(3) = (1 - 0.75e^{-6})^{-1/2} = 1.0009$이다. 따라서 $0.896 \le u(x, 3) \le 1.001$이다.

**3.** 수렴하지 않을 수 있다. $u = 0$은 $a = 0$인 가정을 모두 만족하는 해이지만 늘 $0$이다. $a = 0$이면 아래 장벽이 $y = 0$이어서 $u \ge 0$밖에 알려 주지 않는다.
:::

:::exercise[오른쪽이 더 뜨거운 막대]
$f : [0, 1] \to \mathbb{R}$는 연속이고 $f(0) = f(1) = 0$이며, $0 \le x \le \frac{1}{2}$이면 $f(x) \le f(1 - x)$라 하자. $u$는 두 끝을 $0$으로 지킨 막대 $(0, 1)$에서 $f$의 열흐름이다.

1. $0 \le x \le \frac{1}{2}$, $t \ge 0$이면 $u(x, t) \le u(1 - x, t)$임을 보여라.
2. 어떤 $x_1 \in (0, \frac{1}{2})$에서 $f(x_1) < f(1 - x_1)$이면, 모든 $0 < x < \frac{1}{2}$와 $t > 0$에서 $u(x, t) < u(1 - x, t)$임을 보여라.
3. 2의 가정에서 $\partial_1u(\frac{1}{2}, t) \ge 0$임을 보여라. 열은 가운데를 어느 쪽으로 지나는가?
:::

:::solution
$\Omega' = (0, \frac{1}{2})$이라 하고 $0 \le x \le \frac{1}{2}$에서
$$
w(x, t) = u(1 - x, t) - u(x, t)
$$
로 둔다. $u(1 - x, t)$도 열방정식의 해이므로([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (2)의 (i)) $w$는 $\Omega' \times (0, \infty)$에서 해이고 $\overline{\Omega'} \times [0, \infty)$에서 연속이다. $w(0, t) = u(1, t) - u(0, t) = 0$, $w(\frac{1}{2}, t) = 0$이고 $w(x, 0) = f(1 - x) - f(x) \ge 0$이다.

**1.** $T > 0$마다 $w$의 최솟값은 $\Omega'$의 포물 경계에서 얻는다([[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)). 포물 경계에서 $w \ge 0$이므로 $w \ge 0$이다.

**2.** $\Omega'$은 연결이고 유계이며, 포물 경계에서 $w \ge 0$이고 $w(x_1, 0) > 0$이다. [[strong-maximum-principle-for-the-heat-equation|열방정식의 강한 최대 원리]]의 (5)에 의해 모든 $T$에서 $\Omega' \times (0, T)$의 모든 점에서 $w > 0$이다.

**3.** $0 < \eta < \frac{1}{2}$이면 $u(\frac{1}{2} + \eta, t) - u(\frac{1}{2} - \eta, t) = w(\frac{1}{2} - \eta, t) > 0$이다. $2\eta$로 나누어 $\eta \to 0$으로 보내면 $\partial_1u(\frac{1}{2}, t) \ge 0$이다. 열류는 $-\partial_1u$의 부호를 가지므로 열은 가운데를 오른쪽에서 왼쪽으로, 곧 뜨거운 반쪽에서 찬 반쪽으로 지난다(흐르지 않는 순간이 있을 수 있다는 것까지는 이 논증이 막지 못한다).
:::

:::exercise[살아남을 수 있는 가장 작은 원판: 방법을 고르라]
반지름이 $R$인 원판 $\Omega = B(0, R) \subset \mathbb{R}^2$에 사는 생물의 밀도 $u$가
$$
\partial_tu = \operatorname{lap}u + cu, \qquad c > 0
$$
을 따르고, 원판 밖은 살 수 없어서 $\partial\Omega$에서 $u = 0$이라 하자. 모든 $T > 0$에서 $u$는 [[energy-method-for-the-heat-equation|열방정식의 에너지 방법]]의 모임 $\mathcal{E}_T$에 든다. 항 $cu$는 불리고 경계는 줄인다. $j = j_{0,1} = 2.4048\ldots$은 $\operatorname{J}_0$의 첫 양의 영점이다.

$R$이 얼마보다 작으면 처음 밀도가 무엇이든 $\int_\Omega u^2$이 $0$으로 가는가? 비교 원리와 에너지 방법 가운데 어느 것을 쓸지 까닭과 함께 정하고, 얻은 값을 더 크게 할 수 없음을 보여라.
:::

:::solution
**방법을 정한다.** 비교 원리로 쓸 수 있는 가장 간단한 장벽은 자리에 따르지 않는 $z' = cz$의 해이다. 그러면 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (2)는 $|u| \le e^{ct}\max|u(\cdot, 0)|$을 준다. 오른쪽이 늘 자라므로 $u$가 줄어드는 것을 보지 못한다. 이 장벽은 경계에서 잃는 것을 쓰지 않기 때문이다. 경계에서 잃는 양은 원판의 크기가 정하고, 그것을 재는 수는 첫 디리클레 고윳값이다. 에너지 방법은 바로 그 수를 쓴다. 묻는 양이 $\int_\Omega u^2$이라는 것도 맞는다.

**어림.** $E(t) = \int_\Omega u(x, t)^2\,dx$라 하자. 에너지 방법 항목의 (1)을 $F = cu$, 경계에서 $u = 0$으로 쓰면
$$
\frac{1}{2}E'(t) = -D(t) + cE(t)
$$
이다. $0 < t < T$에서 $u(\cdot, t)$는 경계에서 $0$인 연속함수이고 도함수가 유계이므로 $\mathbf{H}^1_0(\Omega)$의 원소를 주고([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)), [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (ii)와 (6)에 의해 $D(t) \ge \frac{j^2}{R^2}E(t)$이다. 따라서
$$
\begin{aligned}
E'(t) &\le 2\Bigl(c - \frac{j^2}{R^2}\Bigr)E(t), \\
E(t) &\le e^{2(c - j^2/R^2)t}E(0)
\end{aligned}
$$
이다. 둘째 줄은 $e^{-2(c - j^2/R^2)t}E(t)$의 도함수가 $0$ 이하라는 것이다. 그러므로 $R < \dfrac{j}{\sqrt{c}}$이면 $E(t) \to 0$이다.

**더 크게 할 수 없다.** $R \ge \frac{j}{\sqrt{c}}$이라 하고 $\varphi(x) = \operatorname{J}_0\bigl(\frac{j\lVert x \rVert}{R}\bigr)$로 둔다. $\operatorname{J}_0$의 급수에는 짝수 거듭제곱만 있으므로 $\varphi$는 $\lVert x \rVert^2$의 멱급수이고 $\mathbb{R}^2$에서 매끄럽다. $\varphi$는 $\partial\Omega$에서 $0$이며 $\varphi(0) = 1$이다. $r = \lVert x \rVert > 0$이고 $s = jr/R$이면 베셀 방정식 $\operatorname{J}_0'' + \frac{1}{s}\operatorname{J}_0' + \operatorname{J}_0 = 0$([[bessel-differential-equation|베셀 방정식]]의 (1))에 의해
$$
\begin{aligned}
\operatorname{lap}\varphi &= \frac{j^2}{R^2}\Bigl(\operatorname{J}_0''(s) + \frac{1}{s}\operatorname{J}_0'(s)\Bigr) \\
&= -\frac{j^2}{R^2}\varphi
\end{aligned}
$$
이고, 연속이므로 $x = 0$에서도 그렇다. 따라서
$$
u(x, t) = e^{(c - j^2/R^2)t}\varphi(x)
$$
는 조건을 모두 만족하는 해이고, $c - \frac{j^2}{R^2} \ge 0$이므로 $\int_\Omega u^2$은 줄지 않는다. 경계가 되는 반지름은 $\dfrac{j}{\sqrt{c}} = \dfrac{2.4048\ldots}{\sqrt{c}}$이다.
:::

:::exercise[믿을 수 없는 세 측정]
두 끝을 $0$으로 지킨 막대 $\Omega = (0, \pi)$가 열원 없이 식는다. $E(t) = \lVert u(t) \rVert^2$을 시각 $0$, $1$, $2$에 재었다는 기록이 셋 있다.

| 기록 | $E(0)$ | $E(1)$ | $E(2)$ |
|---|---|---|---|
| 가 | $4$ | $1$ | $\frac{1}{4}$ |
| 나 | $4$ | $\frac{1}{4}$ | $\frac{1}{100}$ |
| 다 | $4$ | $\frac{1}{4}$ | $\frac{1}{32}$ |

1. 기록 가와 나가 틀렸음을 각각 부등식 하나로 보여라.
2. 기록 다는 1에서 쓴 두 부등식을 모두 통과함을 확인하라.
3. 그래도 기록 다가 틀렸음을 보여라. (도움말: $E$를 계수의 급수로 적고 $k = 1$인 항과 나머지를 나눈다.)
:::

:::solution
$\Omega = (0, \pi)$의 디리클레 고윳값은 $\lambda_k = k^2$이고([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)), 처음 온도의 계수를 $f_k$라 하면 $E(t) = \sum_{k=1}^{\infty} e^{-2k^2t}f_k^2$이다.

**1.** *가.* 모든 $k$에서 $e^{-2k^2t} \le e^{-2t}$이므로 $E(1) \le e^{-2}E(0) = 0.5414$인데 기록은 $1$이다. *나.* [[backward-uniqueness-for-the-heat-equation|로그 볼록성과 거꾸로의 유일성]]의 (1)을 $T = 2$, $t = 1$로 쓰면 $E(1)^2 \le E(0)E(2)$이다. 기록에서는 왼쪽이 $\frac{1}{16} = 0.0625$, 오른쪽이 $0.04$이다.

**2.** $E(1) = 0.25 \le 0.5414$이다. 시각 $1$부터 세어도 $E(2) \le e^{-2}E(1)$이어야 하는데 $0.03125 \le 0.03383$이다. 로그 볼록성은 $0.0625 \le 4 \cdot \frac{1}{32} = 0.125$로 성립한다.

**3.** $p = f_1^2$, $q = \sum_{k \ge 2} f_k^2$이라 하자. 기록이 맞다면 $p + q = 4$이다. $k \ge 2$이면 $e^{-2k^2} \le e^{-8}$이므로
$$
\begin{aligned}
\frac{1}{4} = E(1) &\le pe^{-2} + qe^{-8} \\
&= 4e^{-8} + p(e^{-2} - e^{-8})
\end{aligned}
$$
이고, 따라서
$$
p \ge \frac{\frac{1}{4} - 4e^{-8}}{e^{-2} - e^{-8}} > 1.84
$$
이다. 그러면 $E(2) \ge pe^{-4} > 1.84 \cdot 0.0183 > 0.0336$인데 기록은 $0.03125$이므로 모순이다.

두 부등식은 세 값 가운데 둘이나 셋의 관계만 본다. 통과했다는 것은 그 검사로는 틀린 곳을 찾지 못했다는 뜻일 뿐이다.
:::

:::exercise[온도계 하나로 아는 것]
$f : \mathbb{R}^3 \to \mathbb{R}$는 연속이고 유계이며 $f \ge 0$이고, $u$는 $f$의 열핵 적분이다. $f$는 모르고, 시각 $1$에 원점에서 잰 온도 $u(0, 1) = 1$만 안다.

1. $\lVert x \rVert = 2$인 점 $x$에서 $u(x, 2) \ge 0.13$임을 보여라.
2. $\lVert x \rVert = 1$인 점 $x$에서 $u(x, \frac{1}{2}) \le 4.67$임을 보여라.
3. $u(0, 1) = 1$만으로 $\lVert x \rVert = 2$인 점의 같은 시각의 온도 $u(x, 1)$의 양수인 아래 한계를 얻을 수 있는가?
:::

:::solution
$u(0, 1) = 1$이므로 $f$는 영함수가 아니고, [[harnack-inequality-for-the-heat-equation|리–야우 부등식과 하르나크 부등식]]의 (3)의 (i)을 $n = 3$으로 쓸 수 있다($a = 0$이므로 모든 시각에서 쓴다).

**1.** $(x_1, t_1) = (0, 1)$, $(x_2, t_2) = (x, 2)$이면
$$
\begin{aligned}
u(x, 2) &\ge \Bigl(\frac{1}{2}\Bigr)^{3/2}\exp\Bigl(-\frac{4}{4}\Bigr) \\
&= 0.13006\ldots
\end{aligned}
$$
이다.

**2.** 이번에는 잰 점이 뒤의 시각이다. $(x_1, t_1) = (x, \frac{1}{2})$, $(x_2, t_2) = (0, 1)$이면
$$
\begin{aligned}
1 = u(0, 1) &\ge u\bigl(x, \tfrac{1}{2}\bigr)\Bigl(\frac{1}{2}\Bigr)^{3/2} \\
&\quad \cdot \exp\Bigl(-\frac{1}{2}\Bigr)
\end{aligned}
$$
이므로 $u(x, \frac{1}{2}) \le 2^{3/2}e^{1/2} = 4.663\ldots$이다.

**3.** 얻을 수 없다. 양수 $\varepsilon$이 이런 모든 $f$에서 $u(x, 1) \ge \varepsilon$을 만족한다고 하자. 같은 항목의 (5)를 점 $x$와 $x' = 0$, $t = 1$, $L = \frac{2}{\varepsilon}$로 쓰면 $v(0, 1) > \frac{2}{\varepsilon}v(x, 1)$인 해 $v$가 있다. $v$를 $v(0, 1)$로 나눈 것은 원점의 온도가 $1$인 해이고 $x$의 온도는 $\frac{\varepsilon}{2}$보다 작다. 모순이다. 열이 퍼질 시간이 있어야 한 곳의 온도가 다른 곳의 온도를 아래에서 누른다.
:::

:::exercise[얼마나 정확히 재야 하는가]
두 끝을 $0$으로 지킨 막대 $\Omega = (0, \pi)$에서 시각 $T = 1$의 온도를 오차 $\delta$로 재어 앞 시각의 온도를 되찾으려 한다. 처음 온도는 $\lVert f \rVert \le M = 2$임을 안다. 되찾은 온도의 오차(노름)를 $\frac{1}{10}$ 이하로 하고 싶다.

1. [[regularized-backward-heat-problem|거꾸로 푸는 문제의 정칙화]]의 절차로 $t = \frac{1}{2}$의 온도를 되찾으려면 $\delta$가 얼마면 충분한가? 그때 계수를 몇 개 되돌리는가?
2. 같은 절차로 $t = \frac{1}{10}$의 온도를 되찾으려면 $\delta$가 얼마면 충분한가?
3. $\delta = 2e^{-25}$으로 재면, 어떤 방법을 써도 $t = \frac{1}{10}$에서 원하는 정확도를 보장할 수 없음을 보여라.
:::

:::solution
**1.** 그 항목의 (2)에 의해 오차는 $\sqrt{2}\,M^{1/2}\delta^{1/2} = 2\sqrt{\delta}$ 이하이다. $2\sqrt{\delta} \le \frac{1}{10}$인 것은 $\delta \le \frac{1}{400}$일 때이다. $\delta = \frac{1}{400}$이면 끊는 자리는 $\Lambda = \ln\frac{M}{\delta} = \ln 800 = 6.68$이다. $\lambda_k = k^2$이므로 $k = 1, 2$의 두 계수만 되돌린다.

**2.** 오차의 한계는 $\sqrt{2} \cdot 2^{9/10}\delta^{1/10}$이다. 이것이 $\frac{1}{10}$ 이하인 것은
$$
\begin{aligned}
\delta &\le \Bigl(\frac{1}{10\sqrt{2} \cdot 2^{9/10}}\Bigr)^{10} \\
&= \frac{10^{-10}}{2^{14}} = 6.1 \times 10^{-15}
\end{aligned}
$$
일 때이다. 되돌리는 시간이 $\frac{1}{2}$에서 $\frac{9}{10}$로 늘었을 뿐인데 필요한 정확도는 $10^{11}$배 넘게 높아졌다.

**3.** $\delta = 2e^{-25} = Me^{-\lambda_5T}$이므로 그 항목의 (3)을 $k = 5$로 쓸 수 있다. 어떤 방법 $R$을 쓰더라도 조건에 맞는 $f$와 잰 값 $g^\delta$가 있어 $t = \frac{1}{10}$에서 오차가
$$
\begin{aligned}
M^{9/10}\delta^{1/10} &= 2e^{-5/2} \\
&= 0.164\ldots > \frac{1}{10}
\end{aligned}
$$
이상이다. $2e^{-25}$은 약 $2.8 \times 10^{-11}$이다. 재는 도구의 문제도 방법의 문제도 아니고, 열방정식이 그만큼 지워 버린 것이다.
:::

:::exercise[세 물음, 세 방법]
다음 물음마다 비교 원리, 에너지 방법(또는 고유함수 전개), 로그 볼록성 가운데 하나를 까닭과 함께 골라 답하라. 나머지 두 방법이 왜 그 물음에 답하지 못하는지도 한 가지씩 적어라.

1. $\Omega$는 바깥 공 조건을 만족하는 유계 열린집합이다. 처음 온도가 다를지도 모르는 두 물체 $\Omega$의 경계를 모두 $0$으로 지켰다. 열원은 없다. 시각 $1$의 온도가 모든 점에서 같았다. 처음 온도도 같았는가?
2. $u$는 유계 열린집합 $\Omega$에서 $\partial_tu = \operatorname{lap}u - u^5$을 만족하고 $\overline{\Omega} \times [0, \infty)$에서 연속이며, 경계에서 $0$이고 처음에 $0 \le u \le 1$이다. 시각 $t$의 온도는 어느 점에서나 얼마 이하인가?
3. 길이 $2$인 막대의 두 끝을 단열했다. 온도가 평균에서 벗어난 정도 $\lVert u(t) - \overline{h}J_\Omega1 \rVert$는 언제까지 기다리면 처음의 $1\,\%$ 이하가 되는가?
:::

:::solution
**1. 로그 볼록성.** 묻는 것은 나중에서 앞으로 가는 물음이다. [[backward-uniqueness-for-the-heat-equation|로그 볼록성과 거꾸로의 유일성]]의 (2)의 (ii)를 열원 $0$으로 쓰면 두 온도는 $[0, 1]$의 모든 시각에서 같다. 처음 온도도 같았다. 비교 원리와 에너지 방법은 처음의 차가 나중의 차를 누른다고 말할 뿐이다. 나중의 차가 $0$이라는 것에서 처음의 차에 대해 얻는 부등식은 $0 \le$ (처음의 차)이고, 아무 정보가 없다.

**2. 비교 원리.** 묻는 것은 모든 점의 크기이고 방정식이 선형이 아니다. 자리에 따르지 않는 장벽 $z' = -z^5$, $z(0) = 1$을 푼다. $z = (1 + 4t)^{-1/4}$이면 $z' = -(1 + 4t)^{-5/4} = -z^5$이다. $g(y) = -y^5$은 국소 립시츠이고, 포물 경계에서 $0 \le u \le z$이다($t = 0$에서 $u \le 1 = z(0)$, 경계에서 $u = 0 \le z$). [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 (2)를 장벽 $0$과 $z$로 쓰면
$$
0 \le u(x, t) \le \frac{1}{(1 + 4t)^{1/4}}
$$
이다. 에너지 방법은 적분 $\int_\Omega u^2$을 어림할 뿐 한 점의 값을 주지 않는다. 로그 볼록성은 선형인 방정식의 계수 급수에서 나온 것이라 $u^5$이 있으면 그대로 쓸 수 없다.

**3. 에너지 방법.** 묻는 것은 노름이 줄어드는 빠르기이고, 단열된 물체에서 그것을 정하는 수는 둘째 노이만 고윳값이다. $\Omega = (0, 2)$이면 $\mu_2 = \frac{\pi^2}{4}$이므로([[neumann-eigenvalues|노이만 고윳값]]의 (6)) [[neumann-heat-flow-on-a-domain|노이만 조건의 열흐름]]의 (2)에 의해 $e^{-\pi^2t/4} \le \frac{1}{100}$이면 된다. 곧
$$
t \ge \frac{4\ln 100}{\pi^2} = 1.866\ldots
$$
이면 충분하다. 처음 온도가 $\cos\frac{\pi x}{2}$이면 등식이 성립하므로 이 시각을 더 줄일 수 없다. 비교 원리는 온도가 처음의 최솟값과 최댓값 사이에 머문다는 것만 준다. 로그 볼록성은 너무 빨리 줄지 못한다는 아래쪽 어림이어서 방향이 반대이다.
:::

:::exercise[열원이 있으면 깨지는 로그 볼록성]
$\Omega = (0, \pi)$의 두 끝을 $0$으로 지킨다. $u(x, t) = (1 - t)^2\sin x$가 어떤 열원 $F$의 방정식 $\partial_tu = \partial_1\partial_1u + F$의 해인지 구하라. 이 $u$가 [[backward-uniqueness-for-the-heat-equation|로그 볼록성과 거꾸로의 유일성]]의 (1)과 (3)의 어느 결론을 어기는지 확인하고, 그 항목의 (2)의 (ii)와 모순되지 않는 까닭을 설명하라.
:::

:::solution
$\partial_tu = -2(1 - t)\sin x$, $\partial_1\partial_1u = -(1 - t)^2\sin x$이므로
$$
\begin{aligned}
F(x, t) &= \bigl((1 - t)^2 - 2(1 - t)\bigr)\sin x \\
&= (t^2 - 1)\sin x
\end{aligned}
$$
이다. $\int_0^\pi \sin^2x\,dx = \frac{\pi}{2}$이므로 $E(t) = \frac{\pi}{2}(1 - t)^4$이다. $E(0) = \frac{\pi}{2} > 0$인데 $E(1) = 0$이므로 "처음 온도가 $0$이 아니면 늘 $E(t) > 0$"이라는 (3)의 결론을 어긴다. $T = 1$, $t = \frac{1}{2}$에서 (1)의 오른쪽은 $E(0)^{1/2}E(1)^{1/2} = 0$이지만 왼쪽은 $E(\frac{1}{2}) = \frac{\pi}{32} > 0$이므로 (1)도 어긴다. (1)과 (3)은 열원이 없는 열흐름에 대한 것이다.

(2)의 (ii)는 열원이 있어도 되지만 두 해의 열원이 같아야 한다. $u$는 시각 $1$에 $0$이고, 시각 $1$에 $0$인 다른 해로 영함수가 떠오르지만 영함수의 열원은 $0$이지 $F$가 아니다. 두 해의 차에 열원이 남으므로 그 정리를 쓸 수 없다. 사라진 온도가 처음에 $0$이었다고 말하려면 그동안 열을 넣거나 뺀 것이 없다는 것을 알아야 한다.
:::
