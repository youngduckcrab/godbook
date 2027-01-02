---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[한쪽은 따뜻하고 한쪽은 찬 처음 온도]
$\mathbb{R}^n$에서 처음 온도가 $f(x) = x_1e^{-\lVert x \rVert^2/4}$이다.

1. $f$의 열핵 적분 $u$를 적분 기호가 없는 식으로 구하라.
2. $t \ge 0$을 고정할 때 온도가 가장 높은 점과 그 온도를 구하라.
3. 가장 높은 온도는 $t \to \infty$에서 $t^{-n/2}$보다 빨리 $0$으로 간다. 까닭을 $f$의 적분으로 말하라.
:::

:::solution
**1.** [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (1)에 의해 $\partial_1H(x, 1) = -\frac{x_1}{2}H(x, 1)$이므로 $f(x) = -2(4\pi)^{n/2}\,\partial_1H(x, 1)$이다. $H$는 $t > 0$에서 매끄러운 해이고 편미분의 순서를 바꿀 수 있으므로 $\partial_1H(x, 1 + t)$도 해이다. 그래서
$$
\begin{aligned}
&u(x, t) \\
&\ = -2(4\pi)^{n/2}\,\partial_1H(x, 1 + t) \\
&\ = \frac{x_1}{(1 + t)^{n/2+1}} \\
&\qquad \cdot \exp\Bigl(-\frac{\lVert x \rVert^2}{4(1 + t)}\Bigr)
\end{aligned}
$$
로 두면 $u$는 $t \ge 0$에서 연속이고 유계인 해이며 $u(x, 0) = f(x)$이다. [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)에 의해 이것이 $f$의 열핵 적분이다.

**2.** $x_1 \le 0$이면 $u \le 0$이고 $x_1 > 0$이면 $u > 0$이다. $x_1 > 0$을 고정하면 $x_2 = \dots = x_n = 0$일 때 가장 크다. $x_1\exp\bigl(-\frac{x_1^2}{4(1 + t)}\bigr)$의 도함수는 $1 - \frac{x_1^2}{2(1 + t)}$와 부호가 같으므로 가장 뜨거운 점은
$$
x = \sqrt{2(1 + t)}\,e_1
$$
하나이고, 온도는
$$
\sqrt{\frac{2}{e}}\,(1 + t)^{-(n+1)/2}
$$
이다. 가장 뜨거운 점은 찬 쪽에서 멀어진다.

**3.** $f$는 $x_1$에 대하여 홀함수라 $\int_{\mathbb{R}^n} f = 0$이다. [[long-time-behaviour-on-rn|긴 시간의 점근]]의 (1)에서 $M = 0$이므로 $t^{-n/2}$ 차수의 항이 없고 $|u|$는 $t^{-(n+1)/2}$의 상수배 이하이다. 2의 답의 차수가 꼭 이것이다.
:::

:::exercise[볼록한 처음 온도]
$f : \mathbb{R}^n \to \mathbb{R}$가 연속인 볼록함수이고 $0$ 이상인 실수 $A$, $a$가 모든 $x$에서 $|f(x)| \le Ae^{a\lVert x \rVert^2}$을 만족한다고 하자. $u$는 $f$의 열핵 적분이고, 시각은 모두 $4at < 1$인 $t > 0$이다.

1. $x$의 함수 $u(x, t)$는 볼록함수임을 보여라.
2. $u(x, t) \ge f(x)$임을 보여라.
3. $x$를 고정하면 $u(x, t)$는 $t$에 대하여 단조증가함을 보여라.
4. $n = 1$이고 $f(x) = |x|$일 때 $u(0, t)$를 구하라.
:::

:::solution
**1.** 변수를 바꾸면
$$
u(x, t) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(y)f(x - y)\,dy
$$
이다. $0 \le \theta \le 1$이고 $x = (1 - \theta)p + \theta q$이면 모든 $y$에서 [[convex-function|볼록함수]]의 정의에 의해
$$
\begin{aligned}
&f(x - y) \\
&\ \le (1 - \theta)f(p - y) + \theta f(q - y)
\end{aligned}
$$
이다. 양수 $\mathsf{K}^n_{4\pi t}(y)$를 곱해 적분하면 $u(x, t) \le (1 - \theta)u(p, t) + \theta u(q, t)$이다.

**2.** $\mathsf{K}^n_{4\pi t}(-y) = \mathsf{K}^n_{4\pi t}(y)$이므로 위의 식과 $y$를 $-y$로 바꾼 식을 평균하면
$$
\begin{aligned}
&u(x, t) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(y) \\
&\quad \cdot \frac{f(x - y) + f(x + y)}{2}\,dy
\end{aligned}
$$
이다. $x$는 $x - y$와 $x + y$의 중점이므로 분수는 $f(x)$ 이상이고, 열핵의 적분은 $1$이다.

**3.** $0 < s < s + t$이고 $4a(s + t) < 1$이라 하자. $g(x) = u(x, s)$는 1에 의해 볼록하고 연속이며, [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (3)에 의해 $a' = \frac{a}{1 - 4as}$와 어떤 $A'$으로 $|g(x)| \le A'e^{a'\lVert x \rVert^2}$이다. $4a't < 1$은 $4a(s + t) < 1$과 같은 말이다. 같은 항목의 (5)에 의해 $u(x, s + t)$는 $g$의 열핵 적분의 시각 $t$에서의 값이므로, $g$에 2를 쓰면 $u(x, s + t) \ge u(x, s)$이다.

**4.** $|y|$는 짝함수이므로
$$
\begin{aligned}
u(0, t) &= \frac{2}{\sqrt{4\pi t}}\int_0^\infty ye^{-y^2/(4t)}\,dy \\
&= \frac{2\cdot 2t}{\sqrt{4\pi t}} = 2\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
이다. 볼록한 그래프의 꺾인 바닥이 이 빠르기로 올라온다.
:::

:::exercise[과거가 끝없이 긴 온도]
$u$가 $\mathbb{R}^n \times (-\infty, 0)$에서 열방정식의 해이고, $C \ge 0$과 $0 \le \gamma < 2$가 있어 모든 점에서
$$
|u(x, t)| \le C\bigl(1 + \lVert x \rVert + \sqrt{|t|}\bigr)^\gamma
$$
이라 하자.

1. 실수 $a$와 $b \in \mathbb{R}^n$이 있어 $u(x, t) = a + \langle b, x \rangle$임을 보여라.
2. $\gamma = 2$이면 1의 결론이 거짓임을 보여라.
:::

:::solution
**1.** $(x_0, t_0)$, $t_0 < 0$을 고정하고 $\varrho \ge 1$이라 하자. [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (3)의 $Q$는 $t \le t_0 < 0$인 점으로 되어 있어 정의역에 포함된다. $Q$의 점에서 $\lVert x \rVert \le \lVert x_0 \rVert + \varrho$이고 $\sqrt{|t|} \le \sqrt{|t_0|} + \varrho$이므로, $\varrho$와 무관한 수 $L = 3 + \lVert x_0 \rVert + \sqrt{|t_0|}$로
$$
|u| \le C(L\varrho)^\gamma
$$
이다. $\alpha = (i, j)$의 포물 길이는 $2$이므로
$$
|\partial_i\partial_ju(x_0, t_0)| \le C_\alpha CL^\gamma\varrho^{\gamma - 2}
$$
이다. $\varrho \to \infty$로 보내면 왼쪽은 $0$이다. 점은 아무것이나 골랐으므로 $x$에 대한 이계 편도함수는 모두 영함수이다. 방정식에서 $\partial_tu = \operatorname{lap} u = 0$이므로 $u$는 $t$에 따라 변하지 않는다. $\partial_ju$의 편도함수가 모두 $0$이므로 $\partial_ju$는 상수 $b_j$이고, $u(x, t) - \langle b, x \rangle$의 편도함수도 모두 $0$이라 상수 $a$이다. $\gamma < 1$이면 $b = 0$일 수밖에 없다.

**2.** $x_1^2 + 2t$는 해이고 $|x_1^2 + 2t| \le \lVert x \rVert^2 + 2|t| \le 2\bigl(1 + \lVert x \rVert + \sqrt{|t|}\bigr)^2$이지만 $x$의 일차식이 아니다.

과거가 끝없다는 것을 쓴 곳은 $\varrho$를 한없이 키운 곳이다. 시각 $0$에서 시작한 해에서는 $\varrho^2$이 $t_0$을 넘을 수 없다.
:::

:::exercise[바람이 어떻게 불어도 넘지 않는 온도]
$\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이고 $\{x : 0 < x_1 < 1\}$에 포함된다. $T > 0$이고 $b_1, \dots, b_n : \Omega \times (0, T) \to \mathbb{R}$는 함수이며 $|b_1| \le \beta$이다. $b_2, \dots, b_n$의 크기에는 아무 조건이 없다. $u$는 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 뜻으로 허용되고, $\Omega \times (0, T)$에서
$$
\partial_tu - \operatorname{lap} u - \sum_{j=1}^{n} b_j\,\partial_ju = 1
$$
이며 포물 경계에서 $0$이라 하자. $\overline{\Omega} \times [0, T]$에서
$$
0 \le u(x, t) \le \min\{t,\ e^{\beta + 1} - 1\}
$$
임을 보여라. 같은 항목의 (4)만 쓰면 무엇이 모자라는가?
:::

:::solution
왼쪽의 식을 $\mathsf{P}u$로 쓴다. $0$차항이 없으므로 그 항목의 (3)을 $\kappa_0 = 0$으로 쓸 수 있다.

**아래쪽.** $\mathsf{P}0 = 0 \le 1 = \mathsf{P}u$이고 포물 경계에서 $0 = u$이므로 $0 \le u$이다.

**$t$ 이하.** $\mathsf{P}t = 1$이고 포물 경계에서 $u = 0 \le t$이므로 $u \le t$이다.

**시각과 무관한 위쪽.** $\gamma = \beta + 1$, $v(x, t) = e^\gamma - e^{\gamma x_1}$로 둔다. $v$는 $x_1$만의 함수이므로 $b_2, \dots, b_n$은 나타나지 않고
$$
\begin{aligned}
\mathsf{P}v &= \gamma^2e^{\gamma x_1} + b_1\gamma e^{\gamma x_1} \\
&\ge \gamma(\gamma - \beta)e^{\gamma x_1} = \gamma e^{\gamma x_1} \ge 1
\end{aligned}
$$
이다. 마지막 부등식은 $\gamma \ge 1$과 $x_1 > 0$에서 나온다. $\overline{\Omega}$에서 $0 \le x_1 \le 1$이므로 포물 경계에서 $v \ge 0 = u$이다. 비교에 의해 $u \le v \le e^\gamma - 1$이다.

**(4)만 쓰면.** $\beta$의 자리에 $0$, $M = 1$을 넣어 $|u| \le t$를 얻는다. 이것은 $t$가 크면 한없이 커지는 수이다. 영역이 한 방향으로 유한하고 그 방향의 바람이 유계라는 것을 쓰지 않았기 때문이다. 위의 $v$는 그 두 가지를 써서 시각과 무관한 천장을 만든다.
:::

:::exercise[자라는 처음 온도와 진동하는 열원]
$T > 0$이라 하자. $\mathbb{R}^3$에서
$$
\begin{aligned}
\partial_tu &= \operatorname{lap} u + e^{-t}\cos x_1, \\
u(x, 0) &= \lVert x \rVert^2
\end{aligned}
$$
이고 어떤 $A, a \ge 0$으로 $|u(x, t)| \le Ae^{a\lVert x \rVert^2}$인 $\mathbb{R}^3 \times [0, T]$의 연속함수 $u$를 모두 구하라. 이 단원의 방법 가운데 무엇을 쓸지 까닭과 함께 정하라.
:::

:::solution
**고르기.** 공간 전체이고 계수가 상수라는 점만 보면 [[fourier-method-for-the-heat-equation|푸리에 변환법]]이 떠오른다. 그러나 $\lVert x \rVert^2$도 $\cos x_1$도 $\mathbb{R}^3$에서 절대적분가능하지 않아 적분으로 정한 변환이 없다. 방정식이 선형이므로 처음 온도와 열원을 나누고, 처음 온도에서는 다항식 해를 알아맞히고, 열원에서는 뒤아멜 적분을 쓴다. 열핵 적분을 직접 계산하지 않고 유일성으로 확인한다.

**처음 온도.** $w(x, t) = \lVert x \rVert^2 + 6t$는 $\operatorname{lap}\lVert x \rVert^2 = 6$이므로 해이고 $w(x, 0) = \lVert x \rVert^2$이다. 모든 $b > 0$에서 $\lVert y \rVert^2 \le \frac{1}{b}e^{b\lVert y \rVert^2}$이므로 $4bT < 1$인 $b$를 고를 수 있다. [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)에 의해 $w$는 $\lVert x \rVert^2$의 열핵 적분이다.

**열원.** $F(x, s) = e^{-s}\cos x_1$은 유계이고 $x$에 대한 편도함수도 모두 유계이다. $e^{-\tau}\cos x_1$은 처음 온도가 $\cos x_1$인 유계 해이므로 $\cos y_1$의 열핵 적분이다. 그래서 [[inhomogeneous-heat-equation-on-rn|ℝⁿ 의 뒤아멜 원리]]의 $P$와 $v$는
$$
\begin{aligned}
P(x, \tau, s) &= e^{-s}e^{-\tau}\cos x_1, \\
v(x, t) &= \int_0^t e^{-s}e^{-(t - s)}\cos x_1\,ds \\
&= te^{-t}\cos x_1
\end{aligned}
$$
이다.

**답.** 같은 항목의 (4)에 의해 조건을 만족하는 함수는
$$
u(x, t) = \lVert x \rVert^2 + 6t + te^{-t}\cos x_1
$$
하나뿐이다. 미분하여 확인하면 $\partial_tu = 6 + (1 - t)e^{-t}\cos x_1$이고 $\operatorname{lap} u = 6 - te^{-t}\cos x_1$이므로 차는 $e^{-t}\cos x_1$이다.

**다른 길.** 열원이 $\cos x_1$의 배수이므로 $v = c(t)\cos x_1$로 두고 $c' = -c + e^{-t}$, $c(0) = 0$을 풀어도 된다. 이 문제에서는 이쪽이 더 짧다. 열원이 라플라시안의 고유함수가 아니면 쓸 수 없고, 뒤아멜 적분은 그때에도 남는다.
:::

:::exercise[처음 온도를 모르고 원점의 온도 맞히기]
$\mathbb{R}^2$의 처음 온도 $f$는 연속이고 $f \ge 0$이며 $\lVert y \rVert \ge 1$이면 $f(y) = 0$이다. $f$의 식은 모르고 $M = \int_{\mathbb{R}^2} f > 0$만 안다. 원점의 온도 $u(0, t)$를 $\frac{M}{4\pi t}$으로 어림할 때, 차가 $\frac{M}{4\pi t}$의 $1\%$ 이하라고 장담할 수 있는 시각 $t$를 구하라. 되도록 이른 시각을 얻는 방법을 고르고, 이 단원의 다른 정리를 쓰면 언제가 되는지 견주어라.
:::

:::solution
**고르기.** [[long-time-behaviour-on-rn|긴 시간의 점근]]의 (1)은 바로 이런 차를 어림한다. 그러나 모든 $x$에서 한꺼번에 성립하는 식이고, 묻는 것은 원점 한 곳이다. 원점에서는 열핵 적분이 짧으므로 직접 어림하는 쪽을 먼저 해 본다.

**직접 어림.**
$$
u(0, t) = \frac{1}{4\pi t}\int_{\mathbb{R}^2} e^{-\lVert y \rVert^2/(4t)}f(y)\,dy
$$
이고 $f(y) \ne 0$인 곳에서 $1 \ge e^{-\lVert y \rVert^2/(4t)} \ge e^{-1/(4t)} \ge 1 - \frac{1}{4t}$이다. $f \ge 0$이므로
$$
\begin{aligned}
0 &\le \frac{M}{4\pi t} - u(0, t) \\
&\le \frac{1}{4t}\cdot\frac{M}{4\pi t}
\end{aligned}
$$
이다. $\frac{1}{4t} \le \frac{1}{100}$, 곧 $t \ge 25$이면 된다.

**정리를 쓰면.** $D = \int \lVert y \rVert f \le M$이고 $n = 2$이므로 (1)의 첫 식은 차가 $\frac{M}{4\pi t}\cdot\frac{1}{\sqrt{2et}}$ 이하라고 한다. $\frac{1}{\sqrt{2et}} \le \frac{1}{100}$이려면 $t \ge \frac{5000}{e} = 1839.3\cdots$이어야 한다. $70$배가 넘게 늦다. (1)의 식은 $f$가 한쪽으로 치우쳤을 때 가장 나쁜 점 $x$까지 생각한 것이고, 원점에서는 지수함수의 일차항이 사라진다는 것을 모른다. 같은 항목의 (2)는 수렴한다는 것만 말하고 시각을 주지 않는다.

**더 이르게 할 수 있는가.** 거의 안 된다. 위에서 $e^{-1/(4t)}$을 그대로 두면 조건은 $1 - e^{-1/(4t)} \le \frac{1}{100}$이고, 이것은 $t \ge 24.87\cdots$이다. $f$가 단위원 가까이의 얇은 고리에 모여 있으면 차의 비가 $1 - e^{-1/(4t)}$에 얼마든지 가까우므로, 이보다 이른 시각은 장담할 수 없다.
:::

:::exercise[양쪽 먼 곳의 온도가 다를 때]
$f : \mathbb{R}^n \to \mathbb{R}$가 연속이고 $|f| \le C$이며, 실수 $A$, $B$가 다음을 만족한다고 하자. 모든 $\varepsilon > 0$에 대하여 $R > 0$이 있어, $x_1 \ge R$이면 $|f(x) - B| \le \varepsilon$이고 $x_1 \le -R$이면 $|f(x) - A| \le \varepsilon$이다. $u$를 $f$의 열핵 적분이라 한다.

1. 모든 $x$에서 $t \to \infty$일 때 $u(x, t) \to \frac{A + B}{2}$임을 보여라.
2. $A \ne B$이면 이 수렴은 $x$에 대하여 고르지 않음을 보여라.
:::

:::solution
**1.** $g$를 $y_1 > 0$에서 $B$, $y_1 \le 0$에서 $A$인 함수라 하자. $A$와 $B$는 $f$의 값의 극한이므로 $|A|, |B| \le C$이다. $g$의 열핵 적분은 $y_2, \dots, y_n$에 대하여 먼저 적분하여 [[error-function-and-step-data|오차함수와 계단 자료]]의 (3)의 (iv)로
$$
A + \frac{B - A}{2}\operatorname{erfc}\Bigl(-\frac{x_1}{2\sqrt{t}}\Bigr)
$$
이다. $\varepsilon > 0$과 그 $R$를 고른다. $|y_1| \ge R$에서 $|f - g| \le \varepsilon$이고 $|y_1| < R$에서 $|f - g| \le 2C$이다. $\mathsf{K}_{4\pi t} \le \frac{1}{\sqrt{4\pi t}}$이므로
$$
\begin{aligned}
&\int_{\{|y_1| < R\}} \mathsf{K}^n_{4\pi t}(x - y)\,dy \\
&\ = \int_{-R}^{R} \mathsf{K}_{4\pi t}(x_1 - y_1)\,dy_1 \\
&\ \le \frac{2R}{\sqrt{4\pi t}} = \frac{R}{\sqrt{\pi t}}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\Bigl|u(x, t) - A \\
&\quad - \frac{B - A}{2}\operatorname{erfc}\Bigl(-\frac{x_1}{2\sqrt{t}}\Bigr)\Bigr| \\
&\ \le \varepsilon + \frac{2CR}{\sqrt{\pi t}}
\end{aligned}
$$
이다. $x$를 고정하고 $t \to \infty$로 보내면 $\operatorname{erfc}$의 값은 $1$로, 오른쪽은 $\varepsilon$으로 간다. $\varepsilon$은 아무 양수이므로 $u(x, t) \to A + \frac{B - A}{2} = \frac{A + B}{2}$이다.

**2.** $t > 0$을 고정한다. $\varepsilon > 0$에 대하여 $R$를 위와 같이 고르고, [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)에 의해 $\int_{\{\lVert y \rVert > L\}} \mathsf{K}^n_{4\pi t} \le \varepsilon$인 $L$을 고른다. $x_1 \ge R + L$이면 $\lVert y \rVert \le L$에서 $x_1 - y_1 \ge R$이므로
$$
\begin{aligned}
&|u(x, t) - B| \\
&\ \le \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(y)|f(x - y) - B|\,dy \\
&\ \le \varepsilon + 2C\varepsilon
\end{aligned}
$$
이다. 곧 모든 $t > 0$에서 $x_1 \to \infty$이면 $u(x, t) \to B$이다. 그래서 모든 $t > 0$에서
$$
\sup_x \Bigl|u(x, t) - \frac{A + B}{2}\Bigr| \ge \frac{|B - A|}{2}
$$
이고 이것은 $0$으로 가지 않는다. 가운데의 온도는 $|x_1|$이 $\sqrt{t}$에 견주어 작은 곳까지만 퍼진다. [[long-time-behaviour-on-rn|긴 시간의 점근]]의 (3)의 공 평균의 가정도 이때 성립하지 않는다.
:::

:::exercise[열원이 함께 변하면 도함수는 수렴하지 않을 수 있다]
[[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)에서 도함수까지 수렴한다는 결론은 모든 $k$에서 $F_k = F$일 때의 것이다. $F_k$가 $F$로 고르게 수렴하기만 하면 이 결론이 거짓일 수 있음을 $\mathbb{R}^{n+1}$에서 보여라. $u_k(x, t) = k^{-5/2}\cos kx_1$을 써라. 또 $F_k = F$일 때는 왜 이런 일이 없는지 말하라.
:::

:::solution
$\partial_tu_k = 0$이고 $\operatorname{lap} u_k = -k^{-1/2}\cos kx_1$이므로 $u_k$는 $F_k(x, t) = k^{-1/2}\cos kx_1$일 때 $\partial_tu_k = \operatorname{lap} u_k + F_k$의 해이다. $|u_k| \le k^{-5/2}$이고 $|F_k| \le k^{-1/2}$이므로 $u_k$와 $F_k$는 $\mathbb{R}^{n+1}$ 전체에서 고르게 $0$으로 수렴한다. 극한 $u = 0$은 $F = 0$일 때의 해이고, 여기까지는 (2)의 앞부분대로이다.

그러나
$$
\partial_1\partial_1\partial_1u_k(x, t) = k^{1/2}\sin kx_1
$$
이다. $x = \frac{\pi}{2k}e_1$에서 그 값은 $k^{1/2}$이고, 이 점들은 모두 콤팩트 집합 $\{\lVert x \rVert \le 2,\ |t| \le 1\}$에 든다. 셋째 도함수는 $0$으로 수렴하지 않을 뿐 아니라 유계도 아니다.

$F_k = F$이면 $u_k - u$는 열원이 없는 열방정식의 해이다. 그러면 같은 항목의 (3)이 $u_k - u$의 모든 도함수를 $u_k - u$의 크기만으로 누른다. 위의 예에서는 $u_k - u$의 방정식에 열원 $F_k$가 남고, $F_k$는 작지만 그 도함수는 작지 않다.
:::
