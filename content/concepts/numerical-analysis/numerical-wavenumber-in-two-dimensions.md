---
title: 평면 격자의 이산 파수
title_en: The Discrete Wavenumber on a Planar Grid
aliases: [수치 이방성, 평면 격자의 수치 분산, 9점 차분법, 누메로프 방법, numerical anisotropy, numerical dispersion in two dimensions, nine-point scheme, Numerov method]
kind: theorem
field: numerical-analysis
msc: ["65N06", "65N12", "35J05"]
level: grad
summary: "5점 차분법에서 평면파의 파수가 방향에 따라 얼마나 달라지는지 구한다. 축 방향의 어긋남은 대각선 방향의 두 배이고, 파수 하나를 고쳐 모든 방향을 맞출 수 없다. 9점 식은 어긋남을 k⁵h⁴ 의 크기로 줄인다. 허용할 위상의 어긋남에서 한 파장에 둘 칸의 수를 정한다."
requires: [finite-differences-for-the-helmholtz-equation, five-point-scheme, numerical-dispersion, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, inverse-cosine, addition-law-of-complex-exponential, derivative-and-monotonicity, mean-value-theorem, intermediate-value-theorem, taylor-theorem]
proof: full
sources:
  - ref: gander-zhang-helmholtz-finite-differences
    loc: "1절, p.2; 보조정리 2, p.6; 4절 식 (40), p.25"
    checked: original
    note: "출처의 1절은 이산 방정식을 만족하는 푸리에 모드의 파수를 방향의 함수로 보고 본래의 파수와의 차를 위상차(phase difference)라 하며, 이것을 재는 일을 분산 해석(dispersion analysis)이라 부른다. 식은 1차원에서만 계산한다. p.25 에서는 파수를 (2/h)sin(kh/2) 로 바꾸어 1차원의 이산 파수를 본래의 파수와 같게 한다. 반례 '축 방향에 맞춘 파수는 대각선에서 어긋난다'가 쓰는 파수가 이것이다. (1)의 방향에 따른 전개, (2)의 9점 식의 어림, (4)의 칸의 수는 이 사이트에서 계산하고 증명했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$, $h > 0$이고 $t = kh$이다. 평면의 격자점 $(jh, lh)$($j, l \in \mathbb{Z}$)에서의 복소수 값 $U_{j,l}$을 생각하고, [[five-point-scheme|5점 차분법]]의 $\mathsf{L}_h$를 모든 격자점에서 같은 식으로 정한다. 실수 $y$에서 $e^{iy} = \cos y + i\sin y$이고 $i$는 허수단위이다. 실수 $\varphi$는 방향을 나타내고, $s > 0$에 대하여
$$
U_{j,l} = e^{is(j\cos\varphi + l\sin\varphi)}
$$
를 방향이 $\varphi$이고 한 칸의 위상이 $s$인 **격자의 평면파**라 한다. 파수가 $\frac{s}{h}$인 평면파의 격자점에서의 값이다.

1. (**5점 차분법의 파수**) $0 < t < 2$라 하자. 평면파가 모든 격자점에서 식 $\mathsf{L}_hU = k^2U$를 만족하는 것은 정확히
   $$
   \begin{aligned}
   &4\Bigl( \sin\frac{s\cos\varphi}{2} \Bigr)^2 \\
   &\quad + 4\Bigl( \sin\frac{s\sin\varphi}{2} \Bigr)^2 = t^2
   \end{aligned}
   $$
   일 때이고, 이런 $s$는 $(0, \pi)$에 정확히 하나 있다. 그것으로 $k_h(\varphi) = \frac{s}{h}$라 둔다.
   - (i) $t \le 1$이고 $w(\varphi) = (\cos\varphi)^4 + (\sin\varphi)^4$이면
     $$
     \begin{aligned}
     &\Bigl| k_h(\varphi) - k - \frac{w(\varphi)}{24}k^3h^2 \Bigr| \\
     &\quad \le \frac{k^5h^4}{50}
     \end{aligned}
     $$
     이다. $\frac{1}{2} \le w(\varphi) \le 1$이고, 축 방향에서 $w(0) = 1$, 대각선 방향에서 $w\bigl( \frac{\pi}{4} \bigr) = \frac{1}{2}$이다.
   - (ii) $k_h(0)$은 [[finite-differences-for-the-helmholtz-equation|헬름홀츠 방정식의 차분법]]의 (2)의 이산 파수이다.
   - (iii) 실수 $\tilde{k} > 0$을 어떻게 골라도, 방향이 $0$인 것과 $\frac{\pi}{4}$인 것이 모두 한 칸의 위상이 $t$이면서 $\mathsf{L}_hU = \tilde{k}^2U$를 만족하는 일은 없다.
2. (**9점 식**) 안쪽 점 하나에서 이웃 넷의 값의 합을 $E$, 대각선으로 놓인 네 점의 값의 합을 $D$라 하고, $U = U_{j,l}$로 줄여 쓴 식
   $$
   \begin{aligned}
   &\frac{20U - 4E - D}{6h^2} \\
   &\quad = k^2\,\frac{8U + E}{12}
   \end{aligned}
   $$
   를 생각한다. $0 < t \le 1$이면 모든 $\varphi$에서 이 식을 모든 격자점에서 만족하는 평면파의 $s$가 $(0, \pi)$에 정확히 하나 있고, $k_h^{(9)}(\varphi) = \frac{s}{h}$라 두면
   $$
   |k_h^{(9)}(\varphi) - k| \le \frac{k^5h^4}{240}
   $$
   이다. 또 $\varphi$와 $k$를 고정하고 $h \to 0$이면
   $$
   \begin{aligned}
   &\frac{k_h^{(9)}(\varphi) - k}{k^5h^4} \\
   &\quad \to \frac{3 - 14(\cos\varphi\sin\varphi)^2}{1440}
   \end{aligned}
   $$
   이다.
3. (축을 따라가는 파동) 값이 $l$에 기대지 않아 $U_{j,l} = V_j$이면 (2)의 식은
   $$
   \begin{aligned}
   &-V_{j+1} + 2V_j - V_{j-1} \\
   &\quad = \frac{t^2}{12}(V_{j+1} + 10V_j + V_{j-1})
   \end{aligned}
   $$
   이다. 이 1차원 식을 **누메로프 방법**(Numerov method)이라 한다. $0 < t \le 1$이면 $V_j = e^{ijs}$가 이것을 만족하는 $s \in (0, \pi)$는 $\arccos\frac{1 - 5t^2/12}{1 + t^2/12}$이다.
4. (한 파장에 둘 칸의 수) 5점 차분법에서 $t \le 1$이고 $L > 0$이라 하자. 축 방향의 파동이 거리 $L$을 가는 동안의 위상의 어긋남 $(k_h(0) - k)L$은 $\frac{1}{24}kLt^2$ 이상이고 $\frac{1}{18}kLt^2$ 이하이다. 따라서 $\varepsilon > 0$일 때, $t^2 \le \frac{18\varepsilon}{kL}$이면 어긋남은 $\varepsilon$ 이하이고, $t^2 > \frac{24\varepsilon}{kL}$이면 $\varepsilon$보다 크다. 곧 어긋남이 $\varepsilon$ 이하이려면 한 파장에 드는 칸의 수 $\frac{2\pi}{t}$가
   $$
   2\pi\sqrt{\frac{kL}{24\varepsilon}}
   $$
   이상이어야 한다.
:::

:::english
Let $k > 0$, $h > 0$ and $t = kh$. We consider complex values $U_{j,l}$ at the grid points $(jh, lh)$ of the plane, $j, l \in \mathbb{Z}$, and define the $\mathsf{L}_h$ of the five-point scheme by the same formula at all grid points. For real $y$ we have $e^{iy} = \cos y + i\sin y$, and $i$ is the imaginary unit. The real number $\varphi$ describes a direction, and for $s > 0$
$$
U_{j,l} = e^{is(j\cos\varphi + l\sin\varphi)}
$$
is called the **plane wave on the grid** with direction $\varphi$ and phase $s$ per cell. Its values are those of a plane wave of wavenumber $\frac{s}{h}$ at the grid points.

1. (**Wavenumber of the five-point scheme**) Let $0 < t < 2$. The plane wave satisfies the equation $\mathsf{L}_hU = k^2U$ at all grid points exactly when
   $$
   \begin{aligned}
   &4\Bigl( \sin\frac{s\cos\varphi}{2} \Bigr)^2 \\
   &\quad + 4\Bigl( \sin\frac{s\sin\varphi}{2} \Bigr)^2 = t^2 ,
   \end{aligned}
   $$
   and there is exactly one such $s$ in $(0, \pi)$. With it we put $k_h(\varphi) = \frac{s}{h}$.
   - (i) If $t \le 1$ and $w(\varphi) = (\cos\varphi)^4 + (\sin\varphi)^4$, then
     $$
     \begin{aligned}
     &\Bigl| k_h(\varphi) - k - \frac{w(\varphi)}{24}k^3h^2 \Bigr| \\
     &\quad \le \frac{k^5h^4}{50} .
     \end{aligned}
     $$
     We have $\frac{1}{2} \le w(\varphi) \le 1$, with $w(0) = 1$ along the axis and $w\bigl( \frac{\pi}{4} \bigr) = \frac{1}{2}$ along the diagonal.
   - (ii) $k_h(0)$ is the discrete wavenumber in part (2) of the entry on finite differences for the Helmholtz equation.
   - (iii) For no choice of a real number $\tilde{k} > 0$ do the plane waves with directions $0$ and $\frac{\pi}{4}$ and phase $t$ per cell both satisfy $\mathsf{L}_hU = \tilde{k}^2U$.
2. (**Nine-point equation**) At a point let $E$ be the sum of the values at the four neighbours and $D$ the sum of the values at the four diagonal points, and abbreviate $U = U_{j,l}$. Consider the equation
   $$
   \begin{aligned}
   &\frac{20U - 4E - D}{6h^2} \\
   &\quad = k^2\,\frac{8U + E}{12} .
   \end{aligned}
   $$
   If $0 < t \le 1$, then for every $\varphi$ there is exactly one $s$ in $(0, \pi)$ whose plane wave satisfies this equation at all grid points, and with $k_h^{(9)}(\varphi) = \frac{s}{h}$
   $$
   |k_h^{(9)}(\varphi) - k| \le \frac{k^5h^4}{240} .
   $$
   Moreover, if $\varphi$ and $k$ are fixed and $h \to 0$, then
   $$
   \begin{aligned}
   &\frac{k_h^{(9)}(\varphi) - k}{k^5h^4} \\
   &\quad \to \frac{3 - 14(\cos\varphi\sin\varphi)^2}{1440} .
   \end{aligned}
   $$
3. (Waves along an axis) If the values do not depend on $l$, so that $U_{j,l} = V_j$, the equation of (2) becomes
   $$
   \begin{aligned}
   &-V_{j+1} + 2V_j - V_{j-1} \\
   &\quad = \frac{t^2}{12}(V_{j+1} + 10V_j + V_{j-1}) .
   \end{aligned}
   $$
   This one-dimensional equation is called the **Numerov method**. If $0 < t \le 1$, the number $s \in (0, \pi)$ for which $V_j = e^{ijs}$ satisfies it is $\arccos\frac{1 - 5t^2/12}{1 + t^2/12}$.
4. (Number of cells per wavelength) In the five-point scheme let $t \le 1$ and $L > 0$. The phase error $(k_h(0) - k)L$ of a wave along the axis over the distance $L$ is at least $\frac{1}{24}kLt^2$ and at most $\frac{1}{18}kLt^2$. Hence, for $\varepsilon > 0$, the error is at most $\varepsilon$ if $t^2 \le \frac{18\varepsilon}{kL}$, and it is greater than $\varepsilon$ if $t^2 > \frac{24\varepsilon}{kL}$. So for the error to be at most $\varepsilon$, the number $\frac{2\pi}{t}$ of cells per wavelength must be at least
   $$
   2\pi\sqrt{\frac{kL}{24\varepsilon}} .
   $$
:::

## 직관

평면파는 어느 쪽으로 가든 파장이 같습니다. 격자에는 가로와 세로라는 특별한 방향이 있어서 그렇지 않습니다. 바둑판 모양으로 짠 천을 당겨 보면 실이 놓인 방향과 비스듬한 방향의 늘어나는 정도가 다릅니다. 5점 차분도 그처럼 방향을 탑니다. 대각선으로 가는 파동은 가로와 세로로 나누어 떨리므로 각 방향에서 보면 더 완만하고, 완만한 만큼 차분이 정확합니다. 그래서 어긋남이 축 방향의 절반쯤입니다.

방향마다 어긋남이 다르다는 것은 고치기가 어렵다는 뜻입니다. 1차원에서는 식에 넣는 파수를 조금 줄여 격자의 파동을 본래의 파수에 맞출 수 있습니다. (1)의 (iii)은 평면의 5점 식에서는 수 하나를 바꾸어 두 방향을 함께 맞출 수조차 없다는 것입니다.

9점 식은 다른 길을 갑니다. 왼쪽에는 대각선의 네 점을 넣고 오른쪽의 $k^2U$도 이웃과 섞어 평균을 냅니다. 비율을 이렇게 잡으면 $k^3h^2$의 크기인 항이 모든 방향에서 사라집니다. 남는 것은 $k^5h^4$의 크기이고, 여기에는 여전히 방향이 들어 있습니다.

(4)는 이 어긋남을 계산에 앞서 쓰는 방법입니다. 한 파장에 칸을 열 개 둔다는 규칙은 갈 거리를 말하지 않으므로 규칙이 될 수 없습니다. 갈 거리가 네 배로 늘면 한 파장에 둘 칸도 두 배로 늘려야 합니다.

## 증명

:::idea
평면파를 넣으면 차분은 $2 - 2\cos(\cdot)$를 곱하는 일이 된다. 남는 것은 $s$에 대한 방정식 하나이다. 왼쪽이 $s$에 대하여 순증가임을 보이고, 어림한 값을 넣어 본래의 값과 견준다.
:::

:::hint
$X = 2 - 2\cos(s\cos\varphi)$, $Y = 2 - 2\cos(s\sin\varphi)$로 두고 $E$와 $D$를 $X$, $Y$로 적어라. $D$는 두 코사인의 곱의 네 배이다.
:::

:::hint
(2)에서는 $s$가 정확히 $t$일 때가 아니라 해 $s$에서 $X + Y - \frac{XY}{6}$과 $s^2\bigl( 1 - \frac{X + Y}{12} \bigr)$의 차를 어림하라. $s^4$의 항이 모두 지워진다.
:::

:::proof
**준비.** 실수 $x$에서
$$
\begin{aligned}
&x^2 - \frac{x^4}{12} \le 2 - 2\cos x \\
&\quad \le x^2 - \frac{x^4}{12} + \frac{x^6}{360}, \\
&2 - 2\cos x \le x^2
\end{aligned}
$$
이다. [[derivatives-of-cosine-and-sine|코사인의 고계 도함수]]의 절댓값이 $1$ 이하이므로 [[taylor-theorem|테일러 정리]]의 (4)를 $n = 3$, $5$, $1$로 쓴 것이다. 또 $2 - 2\cos x = 4\bigl( \sin\frac{x}{2} \bigr)^2$이다.

$a = s\cos\varphi$, $b = s\sin\varphi$, $X = 2 - 2\cos a$, $Y = 2 - 2\cos b$로 둔다. $a^2 + b^2 = s^2$이고 $0 \le X, Y \le 4$이다. 평면파에서 $E = (2\cos a + 2\cos b)U = (4 - X - Y)U$이고, 대각선의 네 점의 합은 $D = (2\cos a)(2\cos b)U = (2 - X)(2 - Y)U$이다([[addition-law-of-complex-exponential|덧셈 법칙]]의 (1)). $U \ne 0$이므로 식은 $U$를 지운 것과 같다.

$S(s) = X + Y$는 $[0, \pi]$에서 순증가이다. $c = |\cos\varphi|$, $\sigma = |\sin\varphi|$이면 $X = 2 - 2\cos(cs)$의 도함수 $2c\sin(cs)$는 $0 < s < \pi$에서 $0$ 이상이고 $c > 0$이면 양수이다. $Y$도 같고, $c$와 $\sigma$ 가운데 적어도 하나는 양수이다. 그리고 $S(\pi) \ge 4$이다. [[numerical-dispersion|도약법의 수치 분산]]의 (5)에 의해 $0 < y \le \frac{\pi}{2}$에서 $\sin y \ge \frac{2y}{\pi}$이므로 $\sin\frac{\pi c}{2} \ge c$, $\sin\frac{\pi\sigma}{2} \ge \sigma$이고, $S(\pi) \ge 4(c^2 + \sigma^2) = 4$이기 때문이다.

**(1).** $\mathsf{L}_hU = h^{-2}(4U - E) = h^{-2}S(s)U$이므로 식은 $S(s) = t^2$이고, 이것이 적은 등식이다. $S(0) = 0 < t^2 < 4 \le S(\pi)$이고 $S$가 연속이며 순증가이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $s \in (0, \pi)$가 정확히 하나 있다.

(i) $c^2 + \sigma^2 = 1$이므로 $w = 1 - 2c^2\sigma^2$이고 $0 \le c\sigma \le \frac{1}{2}$에서 $\frac{1}{2} \le w \le 1$이다. $v = t^2 \le 1$로 쓰고 $p = c^6 + \sigma^6 \le 1$이라 하자. 준비의 부등식을 더하면
$$
\begin{aligned}
&s^2 - \frac{ws^4}{12} \le S(s) \\
&\quad \le s^2 - \frac{ws^4}{12} + \frac{ps^6}{360}
\end{aligned}
$$
이다.

위쪽: $\beta = \frac{wv}{24} + \frac{v^2}{50}$, $s_+ = t(1 + \beta)$로 두자. $0 < \beta < \frac{1}{16}$이고 $s_+ < \pi$이다. [[mean-value-theorem|평균값 정리]]에 의해 $(1 + \beta)^4 - 1 \le 4\beta\bigl( \frac{17}{16} \bigr)^3 \le 4.8\beta$이므로
$$
\begin{aligned}
&\frac{S(s_+)}{t^2} - 1 \\
&\ \ge 2\beta + \beta^2 - \frac{wv}{12}(1 + \beta)^4 \\
&\ \ge \frac{v^2}{25} - \frac{wv}{12} \cdot 4.8\beta \\
&\ \ge \frac{v^2}{25} - 0.4\,v^2\Bigl( \frac{1}{24} + \frac{1}{50} \Bigr) > 0
\end{aligned}
$$
이다. 마지막 괄호는 $0.0617$보다 작으므로 빼는 수는 $0.025v^2$보다 작다. $S$가 순증가이므로 $s < s_+$이다.

아래쪽: $\beta' = \frac{wv}{24} - \frac{v^2}{50}$, $s_- = t(1 + \beta')$로 두자. $w \ge \frac{1}{2}$, $v \le 1$이므로 $0 < \beta' \le \frac{v}{24}$이고
$$
\begin{aligned}
&\frac{S(s_-)}{t^2} - 1 \\
&\ \le 2\beta' + \beta'^2 - \frac{wv}{12} + \frac{v^2(1 + \beta')^6}{360} \\
&\ \le -\frac{v^2}{25} + \frac{v^2}{576} + \frac{1.5\,v^2}{360} < 0
\end{aligned}
$$
이다. $(1 + \beta')^4 \ge 1$과 $\bigl( \frac{17}{16} \bigr)^6 < 1.5$를 썼다. 따라서 $s > s_-$이다. $s_\pm = t + \frac{wt^3}{24} \pm \frac{t^5}{50}$이므로 $h$로 나누면 적은 부등식이다.

(ii) $\varphi = 0$이면 식은 $\sin\frac{s}{2} = \frac{t}{2}$이고, $\frac{s}{2} \in \bigl( 0, \frac{\pi}{2} \bigr)$이므로 차분법 항목의 (2)의 이산 파수와 같다.

(iii) 두 방향에서 모두 성립하면
$$
4\Bigl( \sin\frac{t}{2} \Bigr)^2 = \tilde{k}^2h^2 = 8\Bigl( \sin\frac{t}{2\sqrt{2}} \Bigr)^2
$$
이다. $y = \frac{t}{2}$, $y' = \frac{t}{2\sqrt{2}}$로 두면 이것은 $\bigl( \frac{\sin y}{y} \bigr)^2 = \bigl( \frac{\sin y'}{y'} \bigr)^2$이다. 그러나 $0 < y' < y < 1 < \pi$이므로 도약법의 수치 분산의 (5)에 의해 $0 < \frac{\sin y}{y} < \frac{\sin y'}{y'}$이다. 모순이다.

**(2)의 식.** $20 - 4(4 - S) - (4 - 2S + XY) = 6S - XY$이고 $8 + (4 - S) = 12 - S$이므로 식은
$$
S - \frac{XY}{6} = t^2\Bigl( 1 - \frac{S}{12} \Bigr)
$$
이다. 오른쪽을 왼쪽으로 옮긴 함수를 $\Phi(s) = \bigl( 1 + \frac{t^2}{12} \bigr)S - \frac{XY}{6} - t^2$이라 하자. 그 도함수는
$$
\begin{aligned}
&\Bigl( 1 + \frac{t^2}{12} - \frac{Y}{6} \Bigr)X' \\
&\quad + \Bigl( 1 + \frac{t^2}{12} - \frac{X}{6} \Bigr)Y'
\end{aligned}
$$
이다. $X, Y \le 4$이므로 괄호는 양수이고, $0 < s < \pi$에서 $X', Y' \ge 0$이며 적어도 하나는 양수이다. 따라서 $\Phi$는 $[0, \pi]$에서 순증가이다. $\Phi(0) = -t^2 < 0$이다. $XY \le \frac{S^2}{4}$이고 $s = \pi$에서 $4 \le S \le 8$이므로
$$
\begin{aligned}
\Phi(\pi) &\ge S - \frac{S^2}{24} - t^2 \\
&\ge S\Bigl( 1 - \frac{1}{3} \Bigr) - 1 > 0
\end{aligned}
$$
이다. 사잇값 정리에 의해 $s \in (0, \pi)$가 정확히 하나 있다.

**(2)의 어림.** 준비에 의해 $X = a^2 - \frac{a^4}{12} + \xi$, $Y = b^2 - \frac{b^4}{12} + \zeta$이고 $0 \le \xi \le \frac{a^6}{360}$, $0 \le \zeta \le \frac{b^6}{360}$이다. $\rho = \xi + \zeta$로 두자. $a^4 + b^4 = ws^4$이고 $s^4 - ws^4 = 2a^2b^2$이므로
$$
\begin{aligned}
R &= S - \frac{XY}{6} - s^2\Bigl( 1 - \frac{S}{12} \Bigr) \\
&= \Bigl( 1 + \frac{s^2}{12} \Bigr)S - \frac{XY}{6} - s^2 \\
&= \frac{a^2b^2 - XY}{6} - \frac{ws^6}{144} \\
&\quad + \Bigl( 1 + \frac{s^2}{12} \Bigr)\rho
\end{aligned}
$$
이다. $s^2 \le 1.2$라 하자. $a^2 \ge X \ge a^2\bigl( 1 - \frac{a^2}{12} \bigr) \ge 0$이고 $Y$도 같으므로
$$
\begin{aligned}
0 &\le a^2b^2 - XY \\
&\le a^2b^2\,\frac{a^2 + b^2}{12} = \frac{(1 - w)s^6}{24}
\end{aligned}
$$
이다. 또 $c^6 + \sigma^6 = 1 - 3c^2\sigma^2 = \frac{3w - 1}{2}$이므로 $0 \le \rho \le \frac{(3w - 1)s^6}{720}$이다. 따라서
$$
\begin{aligned}
&-\frac{s^6}{144} \le -\frac{ws^6}{144} \le R \\
&\ \le \frac{1 - 2w}{144}s^6 + \frac{1.1(3w - 1)}{720}s^6 \\
&\ \le \frac{s^6}{144}
\end{aligned}
$$
이다. 마지막은 $w \ge \frac{1}{2}$에서 첫째 분수가 $0$ 이하이고 $w \le 1$에서 둘째가 $\frac{2.2}{720}$ 이하라는 것이다.

방정식의 해 $s$가 $s^2 < 1.2$임을 보이자. $s_1 = \sqrt{1.2}$에서 $S \le s_1^2 = 1.2$이므로 $1 - \frac{S}{12} \ge 0.9$이고, $t \le 1$이므로
$$
\begin{aligned}
\Phi(s_1) &= R + (s_1^2 - t^2)\Bigl( 1 - \frac{S}{12} \Bigr) \\
&\ge -\frac{1.728}{144} + 0.2 \cdot 0.9 > 0
\end{aligned}
$$
이다. $s_1 < \pi$이고 $\Phi$가 순증가이므로 $s < s_1$이다.

해 $s$에서는 $\Phi(s) = 0$이므로 $(t^2 - s^2)\bigl( 1 - \frac{S}{12} \bigr) = R$이고, $1 - \frac{S}{12} \ge 0.9$이므로
$$
|s^2 - t^2| \le \frac{s^6}{129.6}
$$
이다. $s^4 < 1.44$이므로 오른쪽은 $\frac{s^2}{90}$ 이하이다. 따라서 $s^2 \le \frac{90}{89}t^2$이고 $s^2 \ge \frac{90}{91}t^2$이다. 앞의 것에서 $s^6 \le 1.035\,t^6$, 뒤의 것에서 $s \ge 0.99t$이므로
$$
\begin{aligned}
|s - t| &= \frac{|s^2 - t^2|}{s + t} \\
&\le \frac{1.035\,t^6}{129.6 \cdot 1.99\,t} \le \frac{t^5}{240}
\end{aligned}
$$
이다. $h$로 나누면 적은 어림이다.

**(2)의 극한.** $h \to 0$이면 $t \to 0$이고 방금의 어림에 의해 $\frac{s}{t} \to 1$이다. $a, b \ne 0$이면 $\frac{X}{a^2} = 1 - \frac{a^2}{12} + \frac{\xi}{a^2}$, $\frac{Y}{b^2} = 1 - \frac{b^2}{12} + \frac{\zeta}{b^2}$을 곱하여 $1$에서 뺀 것을 $s^2$으로 나누면 $\frac{1}{12}$로 수렴한다. $a^2b^2 = (c\sigma)^2s^4$이므로 $\frac{a^2b^2 - XY}{s^6} \to \frac{(c\sigma)^2}{12}$이고, $a$나 $b$가 $0$이면 두 쪽이 모두 $0$이다. 준비의 어림에서 $n = 7$을 쓰면 $\bigl| \xi - \frac{a^6}{360} \bigr| \le \frac{2a^8}{8!}$이므로 $\frac{\rho}{s^6} \to \frac{1}{360}(c^6 + \sigma^6)$이다. $q = (c\sigma)^2$이면 $w = 1 - 2q$, $c^6 + \sigma^6 = 1 - 3q$이므로
$$
\begin{aligned}
\frac{R}{s^6} &\to \frac{q}{72} - \frac{1 - 2q}{144} + \frac{1 - 3q}{360} \\
&= \frac{-3 + 14q}{720}
\end{aligned}
$$
이다. $S \to 0$이므로 $\frac{t^2 - s^2}{t^6}$도 같은 값으로 수렴하고, $s - t = -\frac{t^2 - s^2}{s + t}$이므로 $\frac{s - t}{t^5} \to \frac{3 - 14q}{1440}$이다. $\frac{s - t}{t^5} = \frac{k_h^{(9)}(\varphi) - k}{k^5h^4}$이다.

**(3).** $E = V_{j+1} + V_{j-1} + 2V_j$, $D = 2V_{j+1} + 2V_{j-1}$이므로 $20V_j - 4E - D = 12V_j - 6(V_{j+1} + V_{j-1})$이고 $8V_j + E = V_{j+1} + 10V_j + V_{j-1}$이다. (2)의 식에 $h^2$을 곱하면 적은 식이다. $V_j = e^{ijs}$를 넣으면 $2 - 2\cos s = \frac{t^2}{12}(10 + 2\cos s)$이고, $\cos s$에 대하여 풀면 $\cos s = \frac{1 - 5t^2/12}{1 + t^2/12}$이다. $0 < t \le 1$이면 이 값은 $0$과 $1$ 사이에 있으므로 $s$는 그 [[inverse-cosine|아크코사인]]이다.

**(4).** (1)의 (ii)와 차분법 항목의 (2)에 의해 $\frac{k^3h^2}{24} \le k_h(0) - k \le \frac{k^3h^2}{18}$이고 $k^3h^2L = kLt^2$이다. 나머지는 이 부등식을 $t$에 대하여 푼 것이다.
:::

## 예시와 반례

:::example[방향마다의 어긋남]
$t = \frac{1}{2}$, 곧 한 파장에 칸이 약 $12.6$개일 때 $\frac{k_h(\varphi)}{k} - 1$의 값입니다.

| $\varphi$ | 5점 | 9점 |
|---|---|---|
| $0°$ | $0.01072$ | $0.000132$ |
| $15°$ | $0.00934$ | $0.000093$ |
| $30°$ | $0.00662$ | $0.000017$ |
| $45°$ | $0.00528$ | $-0.000022$ |

5점 식의 값은 (i)의 첫 항 $\frac{w(\varphi)}{24}t^2$과 잘 맞습니다. $0°$에서 $0.01042$, $45°$에서 $0.00521$입니다. 9점 식은 식 하나에 드는 이웃을 넷에서 여덟으로 늘린 대가로 어긋남을 $80$배 넘게 줄입니다. $45°$에서 부호가 바뀌는 것은 $3 - 14 \cdot \frac{1}{4} < 0$이기 때문입니다.
:::

:::example[열 파장과 백 파장]
축 방향의 어긋남을 $\varepsilon = 0.1$라디안 이하로 하려 합니다. 파장의 개수가 $n$이면 $kL = 2\pi n$이고 (4)에 의해 한 파장에 적어도 $2\pi\sqrt{\frac{2\pi n}{2.4}}$칸이 필요합니다.

| 파장의 개수 | 한 파장의 칸의 하한 |
|---|---|
| $1$ | $10.2$ |
| $10$ | $32.1$ |
| $100$ | $101.7$ |

한 파장에 열 칸을 두는 규칙은 파장이 하나일 때의 것입니다. 열 칸으로 열 파장을 가면 어긋남이 $1.08$라디안이고, 백 파장을 가면 $10.8$라디안이어서 한 바퀴를 넘습니다.
:::

:::counterexample[축 방향에 맞춘 파수는 대각선에서 어긋난다]
$t = 1$이라 합시다. 축 방향의 파동이 정확해지도록 $\tilde{k}^2h^2 = 4\bigl( \sin\frac{1}{2} \bigr)^2 = 0.9194$로 바꿉니다. 그러면 $0°$의 파동은 한 칸의 위상이 정확히 $1$입니다. $45°$에서는 $8\bigl( \sin\frac{s}{2\sqrt{2}} \bigr)^2 = 0.9194$를 풀어 $s = 0.978$입니다. 이번에는 대각선의 파동이 약 $2$퍼센트 어긋나고, 어긋나는 쪽도 반대입니다. 사방으로 퍼지는 파동에서 방향마다 위상이 다르게 어긋나는 것은 이 방법으로 막지 못합니다.
:::

## 확인 질문

:::check[칸의 수를 가로세로 두 배로 하면 5점 식과 9점 식의 어긋남은 각각 몇 분의 1 이 되는가?]
$h$가 절반이 되므로 5점 식에서는 약 $4$분의 $1$, 9점 식에서는 약 $16$분의 $1$이 됩니다. 9점 식에서 $3 - 14(\cos\varphi\sin\varphi)^2 = 0$인 방향은 예외입니다. 거기서는 $k^5h^4$의 항이 없어 더 빨리 줄어듭니다.
:::

:::check[파수가 두 배인 문제를 같은 영역에서 같은 어긋남으로 5점 식으로 풀려면 평면의 미지수는 몇 배가 되는가?]
어긋남은 $k^3h^2$의 크기이므로 $h$를 $2^{-3/2}$배로 줄여야 합니다. 평면의 미지수의 수는 $h^{-2}$에 비례하므로 약 $2^3 = 8$배입니다. 한 파장에 드는 칸의 수만 지킨다면 $4$배이면 됩니다. 9점 식에서는 $k^5h^4$을 지키면 되므로 $h$를 $2^{-5/4}$배, 미지수를 약 $2^{5/2} = 5.7$배로 하면 됩니다.
:::
