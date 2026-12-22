---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[매끄럽게 한 지시함수의 값과 평균]
$a = -1$, $\delta = 3$인 $h_{a,\delta}$를 $h$로 쓰자.

1. $h(-1)$, $h(0)$, $h(\tfrac12)$, $h(1)$, $h(2)$를 구하여라.
2. $h'(\tfrac12)$을 구하고, 이 값의 절댓값이 $|h'|$의 최댓값임을 확인하여라.
3. $X$가 $\{-2, 0, 1, 3\}$ 위의 균등 분포를 따를 때 $\mathbb{E}(h(X))$를 구하고, $F_X(-1)$, $P(X < 2)$와 비교하여라.
:::

:::solution
[[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 정의에 의해 $h(x) = 1 - p\bigl(\tfrac{x + 1}{3}\bigr)$이고, $p$는 [[smooth-transition-polynomial|매끄러운 이음 다항식]]의 이음 함수이다.

1. 매끄럽게 한 반직선의 지시함수의 (1)에 의해 $h(-1) = 1$이고 $h(2) = 0$이다. 이음 다항식의 (2)에 의해 $h(\tfrac12) = 1 - p(\tfrac12) = \tfrac12$이다. 또
   $$
   \begin{aligned}
   p\Bigl(\frac13\Bigr) &= \frac{35}{81} - \frac{84}{243} \\
   &\qquad + \frac{70}{729} - \frac{20}{2187} \\
   &= \frac{945 - 756 + 210 - 20}{2187} \\
   &= \frac{379}{2187}
   \end{aligned}
   $$
   이므로 $h(0) = 1 - p(\tfrac13) = \tfrac{1808}{2187}$이고, 이음 다항식의 (2)에 의해 $h(1) = 1 - p(\tfrac23) = p(\tfrac13) = \tfrac{379}{2187}$이다.

2. $h'(x) = -\tfrac13\,p'\bigl(\tfrac{x+1}{3}\bigr)$이다. 이음 다항식의 (1)에 의해 $p'(\tfrac12) = 140 \cdot \tfrac1{64} = \tfrac{35}{16}$이므로 $h'(\tfrac12) = -\tfrac{35}{48}$이다. 매끄럽게 한 반직선의 지시함수의 (1)에 의해 $|h'| \le \tfrac{35}{16 \cdot 3} = \tfrac{35}{48}$이므로 이 값의 절댓값이 $|h'|$의 최댓값이다.

3. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해
   $$
   \begin{aligned}
   \mathbb{E}(h(X)) &= \frac14\bigl(h(-2) + h(0) \\
   &\qquad + h(1) + h(3)\bigr) \\
   &= \frac14(1 + 1 + 0) = \frac12
   \end{aligned}
   $$
   이다. 여기서 $h(0) + h(1) = 1$을 썼다. $F_X(-1) = \tfrac14$이고 $P(X < 2) = \tfrac34$이므로 $F_X(-1) \le \mathbb{E}(h(X)) \le P(X < 2)$이고, 매끄럽게 한 반직선의 지시함수의 (2)가 말하는 것과 맞는다.
:::

:::exercise[네 함수 가운데 시험함수 찾기]
다음 네 함수 $\mathbb{R} \to \mathbb{R}$를 생각하자.
$$
\begin{aligned}
h_1(x) &= \frac{x}{\sqrt{1 + x^2}}, \\
h_2(x) &= \max\{1 - |x|, 0\}, \\
h_3(x) &= \sin(x^2), \\
h_4(x) &= \ln(1 + x^2)
\end{aligned}
$$

1. 네 함수 가운데 시험함수인 것을 모두 찾고, 나머지는 정의의 어느 조건이 깨지는지 말하여라.
2. $T_m$이 서로 독립인 공정한 부호 $m$개의 합이고 $W_m = T_m/\sqrt{m}$일 때, 이 단원의 정리로 $\mathbb{E}_m(h_i(W_m))$이 $\int h_i\varphi$로 수렴한다고 말할 수 있는 $i$를 모두 찾아라.
:::

:::solution
1. $h_1$만 시험함수이다. $|x| \le \sqrt{1 + x^2}$이므로 $|h_1| \le 1$이다. [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)와 [[chain-rule|연쇄 법칙]]으로 차례로 미분하면
   $$
   \begin{aligned}
   h_1'(x) &= (1 + x^2)^{-3/2}, \\
   h_1''(x) &= -3x\,(1 + x^2)^{-5/2}, \\
   h_1'''(x) &= (12x^2 - 3)(1 + x^2)^{-7/2}
   \end{aligned}
   $$
   이다. $1 + x^2 \ge 1$이고 $|x| \le 1 + x^2$, $|12x^2 - 3| \le 12(1 + x^2)$이므로 세 도함수의 절댓값은 차례로 $1$, $3$, $12$ 이하이고, $h_1'''$은 연속함수이다.

   $h_2$는 유계이지만 $0$에서 미분가능하지 않다. $0 < x < 1$이면 $(h_2(x) - h_2(0))/x = -1$이고 $-1 < x < 0$이면 $1$이기 때문이다.

   $h_3$은 유계이고 세 번 미분가능하지만 $h_3'(x) = 2x\cos(x^2)$이 유계가 아니다. $k$가 자연수이고 $x_k = \sqrt{2\pi k}$이면 코사인의 주기성([[periodicity-of-trigonometric-functions|삼각함수의 주기성]])에 의해 $\cos(x_k^2) = \cos(2\pi k) = 1$이어서 $h_3'(x_k) = 2\sqrt{2\pi k}$이고, 이 값은 $k$가 커질 때 한없이 커진다.

   $h_4$는 세 번 미분가능하지만 유계가 아니다. $M$이 양의 실수이고 $x^2 \ge \exp(M)$이면 $h_4(x) > M$이기 때문이다.

2. $h_1$, $h_2$, $h_3$이다. [[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $W_m$은 $\Phi$로 분포수렴하고, $h_1$, $h_2$, $h_3$은 유계인 연속함수이므로 [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)의 (ii)를 쓸 수 있다. 시험함수가 아니어도 유계인 연속함수이면 된다. $h_4$는 유계가 아니어서 이 정리는 $h_4$에 대해 아무 말도 하지 않는다. ($\int h_4\varphi$라는 줄임도 유계인 연속함수에만 쓰기로 했다.)
:::

:::exercise[닫힌구간을 덮는 매끄러운 함수]
$a \le b$인 실수 $a$, $b$와 양의 실수 $\delta$에 대하여 $g = h_{b,\delta} - h_{a-\delta,\delta}$로 두자.

1. $g$가 시험함수이고 $0 \le g(x) \le 1$이며, $a \le x \le b$이면 $g(x) = 1$, $x \le a - \delta$이거나 $b + \delta \le x$이면 $g(x) = 0$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   0 &\le \int g\varphi - \bigl(\Phi(b) - \Phi(a)\bigr) \\
   &\le \frac{\delta}{\sqrt{2\pi}}
   \end{aligned}
   $$
3. $W$가 이산 확률공간 위의 확률변수이고 $\eta$가 $\bigl|\mathbb{E}(g(W)) - \int g\varphi\bigr| \le \eta$인 실수이면
   $$
   \begin{aligned}
   &P(a \le W \le b) \\
   &\quad \le \Phi(b) - \Phi(a) + \frac{\delta}{\sqrt{2\pi}} + \eta
   \end{aligned}
   $$
   임을 보여라. $a = b$이면 이것은 무엇을 말하는가?
:::

:::solution
1. [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 (1)에 의해 두 함수는 시험함수이다. 두 시험함수의 차는 유계이고 세 번 미분가능하며, 그 도함수들은 각 도함수의 차여서 유계이고 셋째 도함수는 연속이다. 따라서 $g$는 시험함수이다.

   두 함수의 값은 $0$과 $1$ 사이에 있고, $x \le b$이면 $h_{b,\delta}(x) = 1$, $b + \delta \le x$이면 $h_{b,\delta}(x) = 0$이며, $x \le a - \delta$이면 $h_{a-\delta,\delta}(x) = 1$, $a \le x$이면 $h_{a-\delta,\delta}(x) = 0$이다. 그러므로 $a \le x \le b$이면 $g(x) = 1 - 0 = 1$이다. $x < a$이면 $x \le b$이므로 $g(x) = 1 - h_{a-\delta,\delta}(x)$이고 이 값은 $0$과 $1$ 사이이며, $x \le a - \delta$이면 $0$이다. $b < x$이면 $a \le x$이므로 $g(x) = h_{b,\delta}(x)$이고 이 값은 $0$과 $1$ 사이이며, $b + \delta \le x$이면 $0$이다.

2. [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 (2)에 의해 $\int g\varphi = \int h_{b,\delta}\varphi - \int h_{a-\delta,\delta}\varphi$이다. 매끄럽게 한 반직선의 지시함수의 (3)에 의해
   $$
   \begin{aligned}
   0 &\le \int h_{b,\delta}\varphi - \Phi(b) \\
   &\le \frac{\delta}{2\sqrt{2\pi}}, \\
   0 &\le \Phi(a) - \int h_{a-\delta,\delta}\varphi \\
   &\le \frac{\delta}{2\sqrt{2\pi}}
   \end{aligned}
   $$
   이다. 두 줄을 더하면 된다.

3. 1에 의해 모든 $\omega$에서 사건 $\{a \le W \le b\}$의 지시확률변수의 값은 $g(W(\omega))$ 이하이다. [[expectation|기댓값]]의 (4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii), 그리고 2에 의해
   $$
   \begin{aligned}
   &P(a \le W \le b) \le \mathbb{E}(g(W)) \\
   &\quad \le \int g\varphi + \eta \\
   &\quad \le \Phi(b) - \Phi(a) + \frac{\delta}{\sqrt{2\pi}} + \eta
   \end{aligned}
   $$
   이다. $a = b$이면 값 하나의 확률의 위 어림 $P(W = a) \le \tfrac{\delta}{\sqrt{2\pi}} + \eta$를 얻는다.
:::

:::exercise[값이 작은 확률변수를 더한 함숫값의 기댓값]
$h$를 시험함수라 하고 $|h'''| \le B_3$이라 하자. $A$는 $0$ 이상인 실수이고, $X$는 모든 $\omega$에서 $|X(\omega)| \le A$이고 $\mathbb{E}(X) = 0$인 확률변수이다.

1. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(x + X)) - h(x) \\
   &\qquad - \tfrac12 h''(x)\operatorname{Var}(X)\Bigr| \\
   &\quad \le \frac{B_3A}{6}\operatorname{Var}(X)
   \end{aligned}
   $$
   임을 보여라.
2. $s$가 실수일 때 1을 $h(x) = \cos x$와 $s$배 한 공정한 부호에 써서 $\bigl|\cos s - 1 + \tfrac{s^2}{2}\bigr| \le \tfrac{|s|^3}{6}$임을 보여라.
3. $\mathbb{E}(X) = 0$이라는 가정을 빼면 1의 부등식이 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. $B_3 \ge 0$이고 $|h''|$도 어떤 실수 이하이므로 [[taylor-remainder-minimum-bound|두 가지로 누르는 테일러 나머지]]의 (3)을 쓸 수 있다. 그 항목의 $R_2$로 쓰면 모든 $\omega$에서
   $$
   \begin{aligned}
   &|R_2(x, X(\omega))| \\
   &\quad \le \frac{B_3|X(\omega)|^3}{6} \le \frac{B_3A}{6}X(\omega)^2
   \end{aligned}
   $$
   이다. $X$는 유계이므로 $X$와 $X^2$, $h(x + X)$의 기댓값이 있고, $\mathbb{E}(X) = 0$이므로 $\mathbb{E}(X^2) = \operatorname{Var}(X)$이다([[variance|분산]]의 (1)의 (ii)와 (2)). [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
   $$
   \begin{aligned}
   &\mathbb{E}(R_2(x, X)) \\
   &= \mathbb{E}(h(x + X)) - h(x) \\
   &\quad - h'(x)\,\mathbb{E}(X) \\
   &\quad - \tfrac12h''(x)\,\mathbb{E}(X^2) \\
   &= \mathbb{E}(h(x + X)) - h(x) \\
   &\quad - \tfrac12h''(x)\operatorname{Var}(X)
   \end{aligned}
   $$
   이고, 선형성의 (4)에 의해 그 절댓값은 $\tfrac{B_3A}{6}\mathbb{E}(X^2)$ 이하이다.

2. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 코사인은 시험함수이고 $B_3 = 1$로 둘 수 있으며, 둘째 도함수의 $0$에서의 값은 $-1$이다. $\{1, -1\}$ 위의 균등 확률공간의 공정한 부호 $\zeta$로 $X = s\zeta$라 하면 $|X| = |s|$, $\mathbb{E}(X) = 0$, $\operatorname{Var}(X) = s^2$이고, 코사인은 짝함수이므로 $\mathbb{E}(\cos X) = \cos s$이다. 1을 $x = 0$, $A = |s|$에 쓰면 $\bigl|\cos s - 1 + \tfrac{s^2}{2}\bigr| \le \tfrac{|s| \cdot s^2}{6}$이다.

3. $X$가 값이 $1$인 상수이고 $h$가 사인, $x = 0$이면 $\operatorname{Var}(X) = 0$이어서 오른쪽은 $0$이다. 그런데 왼쪽은 $|\sin 1 - \sin 0| = \sin 1$이고, 코사인과 사인의 도함수의 (4)의 (iii)에 의해 $\sin 1 \ge 1 - \tfrac16 > 0$이다.
:::

:::exercise[첫째 도함수의 상한만 쓰는 어림]
$W$를 이산 확률공간 위의 확률변수, $K$를 $0$ 이상인 실수라 하고, 모든 시험함수 $h$와 $|h'| \le B_1$인 모든 실수 $B_1$에서
$$
\Bigl|\mathbb{E}(h(W)) - \int h\varphi\Bigr| \le KB_1
$$
이라 하자.

1. 모든 양의 실수 $\delta$와 모든 실수 $x$에서
   $$
   \begin{aligned}
   &|F_W(x) - \Phi(x)| \\
   &\quad \le \frac{\delta}{2\sqrt{2\pi}} + \frac{35K}{16\,\delta}
   \end{aligned}
   $$
   임을 보여라.
2. $K > 0$임을 보여라.
3. $\delta = 3\sqrt{K}$로 두어, 모든 실수 $x$에서 $|F_W(x) - \Phi(x)| \le \tfrac{11}{8}\sqrt{K}$임을 보여라.
:::

:::solution
1. [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 (1)에 의해 모든 실수 $a$에서 $h_{a,\delta}$는 시험함수이고 $|h_{a,\delta}'| \le \tfrac{35}{16\delta}$이다. 가정에 의해 모든 $a$에서
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h_{a,\delta}(W)) - \int h_{a,\delta}\varphi\Bigr| \\
   &\quad \le \frac{35K}{16\,\delta}
   \end{aligned}
   $$
   이므로 [[kolmogorov-distance-by-smoothing|매끄럽게 하기 부등식]]의 (1)을 $\eta = \tfrac{35K}{16\delta}$에 쓰면 된다.

2. $K = 0$이라 하자. 1에 의해 모든 양의 실수 $\delta$에서 $|F_W(x) - \Phi(x)| \le \tfrac{\delta}{2\sqrt{2\pi}}$이므로 모든 $x$에서 $F_W(x) = \Phi(x)$이다. 그러면 $F_W$는 $\mathbb{R}$에서 연속인데, [[cumulative-distribution-function|누적분포함수]]의 (6)에 의해 이산 확률공간 위의 확률변수의 누적분포함수는 $\mathbb{R}$에서 연속이 아니다. 모순이다.

3. 2에 의해 $\delta = 3\sqrt{K}$는 양수이다. [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (1)에 의해 $\tfrac{1}{\sqrt{2\pi}} < \tfrac5{12}$이므로 1의 오른쪽은
   $$
   \begin{aligned}
   &\frac{3\sqrt{K}}{2} \cdot \frac{1}{\sqrt{2\pi}} + \frac{35K}{48\sqrt{K}} \\
   &\le \Bigl(\frac58 + \frac{35}{48}\Bigr)\sqrt{K} \\
   &= \frac{65}{48}\sqrt{K} \le \frac{11}{8}\sqrt{K}
   \end{aligned}
   $$
   이다. 가정에 첫째 도함수의 상한이 들어 있으면 제곱근 한 번으로 끝난다. 셋째 도함수의 상한만 있는 매끄럽게 하기 부등식의 (2)에서는 제곱근을 두 번 씌운 $\sqrt{\sqrt{K}}$가 나온다.
:::

:::exercise[표준정규 밀도로 잰 코사인의 평균]
$s$를 실수, $m$을 자연수라 하고 $T_m$을 서로 독립인 공정한 부호 $\zeta_1, \dots, \zeta_m$의 합이라 하자.

1. 모든 실수 $u$에서 $\mathbb{E}(\cos(uT_m)) = (\cos u)^m$이고 $\mathbb{E}(\sin(uT_m)) = 0$임을 보여라.
2. $m \ge s^2$이면
   $$
   \begin{aligned}
   \Bigl(1 - \frac{s^2}{2m}\Bigr)^m &\le \Bigl(\cos\frac{s}{\sqrt{m}}\Bigr)^m \\
   &\le \Bigl(1 - \frac{s^2}{2m}\Bigr)^m \\
   &\qquad \cdot \exp\Bigl(\frac{s^4}{12m}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \cos(sx)\,\varphi(x)\,dx \\
   &\quad = \exp\Bigl(-\frac{s^2}{2}\Bigr), \\
   &\int_{-\infty}^{\infty} \sin(sx)\,\varphi(x)\,dx = 0
   \end{aligned}
   $$
:::

:::solution
1. $m$에 대한 귀납법으로 보인다. 코사인은 짝함수이고 사인은 홀함수이므로 $\mathbb{E}(\cos(u\zeta_i)) = \cos u$이고 $\mathbb{E}(\sin(u\zeta_i)) = 0$이다. $m = 1$이면 이것이 결론이다. $m$에서 성립한다고 하고 $\zeta_1, \dots, \zeta_{m+1}$이 서로 독립인 공정한 부호라 하자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에 의해
   $$
   \begin{aligned}
   &\cos(uT_{m+1}) \\
   &= \cos(uT_m)\cos(u\zeta_{m+1}) \\
   &\quad - \sin(uT_m)\sin(u\zeta_{m+1}), \\
   &\sin(uT_{m+1}) \\
   &= \sin(uT_m)\cos(u\zeta_{m+1}) \\
   &\quad + \cos(uT_m)\sin(u\zeta_{m+1})
   \end{aligned}
   $$
   이다. [[independent-random-variables|독립인 확률변수]]의 (5)와 (2)의 (ii)에 의해 네 곱의 두 인수는 독립이고 모두 유계이므로, [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)와 귀납 가정에 의해 $\mathbb{E}(\cos(uT_{m+1})) = (\cos u)^m\cos u - 0 = (\cos u)^{m+1}$이고 $\mathbb{E}(\sin(uT_{m+1})) = 0 \cdot \cos u + (\cos u)^m \cdot 0 = 0$이다.

2. $c = 1 - \tfrac{s^2}{2m}$로 두면 $m \ge s^2$이므로 $c \ge \tfrac12$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii)를 $s/\sqrt{m}$에 쓰면
   $$
   \begin{aligned}
   c \le \cos\frac{s}{\sqrt{m}} &\le c + \frac{s^4}{24m^2} \\
   &\le c\Bigl(1 + \frac{s^4}{12m^2}\Bigr)
   \end{aligned}
   $$
   이다. 마지막 부등식에 $c \ge \tfrac12$을 썼다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + \tfrac{s^4}{12m^2} \le \exp\bigl(\tfrac{s^4}{12m^2}\bigr)$이다. 모두 양수이므로 $m$제곱을 하고 그 (3)을 쓰면 된다.

3. $W_m = T_m/\sqrt{m}$은 [[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $\Phi$로 분포수렴하고, $x$에서의 값이 $\cos(sx)$, $\sin(sx)$인 함수는 유계인 연속함수이다. [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)의 (ii)에 의해 $\mathbb{E}_m(\cos(sW_m))$과 $\mathbb{E}_m(\sin(sW_m))$은 구하는 두 적분으로 수렴한다. 1을 $u = s/\sqrt{m}$에 쓰면 앞의 것은 $\bigl(\cos\tfrac{s}{\sqrt{m}}\bigr)^m$이고 뒤의 것은 $0$이다. 둘째 등식은 이것으로 끝난다.

   [[limit-of-compound-interest|복리의 극한]]의 (2)를 $x = -\tfrac{s^2}{2}$에 쓰면 $\bigl(1 - \tfrac{s^2}{2m}\bigr)^m$은 $\exp(-\tfrac{s^2}{2})$으로 수렴하고, 지수함수는 연속이므로 $\exp\bigl(\tfrac{s^4}{12m}\bigr)$은 $\exp(0) = 1$로 수렴한다. 2와 [[squeeze-lemma|조임 정리]]의 (2)에 의해 $\bigl(\cos\tfrac{s}{\sqrt{m}}\bigr)^m$은 $\exp(-\tfrac{s^2}{2})$으로 수렴한다. 극한은 하나이므로 첫째 등식이 성립한다.
:::

:::exercise[두 함수의 기댓값만 맞는 확률변수]
$r = \exp(-\tfrac12)$로 두자. $0 < r < 1$이다. 이산 확률공간 위의 확률변수 $W$가 값 $0$을 확률 $r$로, 값 $\tfrac\pi2$와 $-\tfrac\pi2$를 확률 $\tfrac{1 - r}{2}$씩으로 갖는다고 하고, 모든 자연수 $n$에서 $W_n = W$라 하자. 앞 문제 '표준정규 밀도로 잰 코사인의 평균'의 결과를 써도 된다.

1. $h$가 코사인일 때와 사인일 때 모두, 모든 $n$에서 $\mathbb{E}(h(W_n)) = \int h\varphi$임을 보여라.
2. $W_n$은 $\Phi$로 분포수렴하지 않음을 보여라.
3. $x$에서의 값이 $\cos(2x)$인 시험함수 $h$에서 $\mathbb{E}(h(W_n))$이 $\int h\varphi$로 수렴하지 않음을 보여라. [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)에서 "모든 시험함수"를 "코사인과 사인"으로 줄일 수 있는가?
:::

:::solution
1. [[definition-of-pi|원주율]]의 (1)에 의해 $\cos\tfrac\pi2 = 0$이고 코사인은 짝함수이므로 $\mathbb{E}(\cos W) = r \cdot \cos 0 + 0 = r$이다. 사인은 홀함수이므로 $\mathbb{E}(\sin W) = r \cdot 0 + \tfrac{1-r}{2}(1 - 1) = 0$이다. 앞 문제의 3을 $s = 1$에 쓰면 $\int h\varphi$는 코사인에서 $\exp(-\tfrac12) = r$, 사인에서 $0$이다.

2. 모든 $n$에서 $P(W_n = 0) = r > 0$이다. $\Phi$로 분포수렴한다면 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)에 의해 $P(W_n = 0)$의 수열이 $0$으로 수렴해야 하므로, $W_n$은 $\Phi$로 분포수렴하지 않는다.

3. $x$에서의 값이 $\cos(2x)$인 함수의 도함수들은 $-2\sin(2x)$, $-4\cos(2x)$, $8\sin(2x)$여서 이 함수는 시험함수이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2 \cdot \tfrac\pi2) = 2 \cdot 0 - 1 = -1$이므로 모든 $n$에서
   $$
   \begin{aligned}
   \mathbb{E}(\cos(2W_n)) &= r - (1 - r) \\
   &= 2r - 1
   \end{aligned}
   $$
   이다. 앞 문제의 3을 $s = 2$에 쓰면 $\int h\varphi = \exp(-2) = r^4$이다. 두 수가 다름을 보이자.
   $$
   \begin{aligned}
   &r^4 - (2r - 1) \\
   &\quad = (r - 1)(r^3 + r^2 + r - 1)
   \end{aligned}
   $$
   이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e < 3$이므로 $r = \tfrac{1}{\sqrt{e}} > \tfrac{1}{\sqrt3}$이고
   $$
   \begin{aligned}
   r^3 + r^2 + r &> \frac{1}{3\sqrt3} + \frac13 + \frac{1}{\sqrt3} \\
   &= \frac{4}{3\sqrt3} + \frac13 > 1
   \end{aligned}
   $$
   이다. 마지막 부등식은 $\tfrac{4}{\sqrt3} > 2$, 곧 $16 > 12$와 같다. $r < 1$이므로 위의 곱은 음수이고 $r^4 < 2r - 1$이다. 상수 수열 $2r - 1$은 $r^4$으로 수렴하지 않는다.

   줄일 수 없다. 이 $W_n$은 코사인과 사인에서는 조건을 만족하지만 $\Phi$로 분포수렴하지 않는다. 함수 몇 개의 기댓값이 맞는 것만으로는 분포가 정해지지 않는다.
:::
