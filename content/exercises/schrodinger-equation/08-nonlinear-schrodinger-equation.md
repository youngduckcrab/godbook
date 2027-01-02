---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[덜 어두운 구멍]
$\kappa = 1$, $\sigma = 1$, $n = 1$이고 $b > 0$, $v$는 실수, $T(x, t) = \tanh\bigl(b(x - vt)\bigr)$이다.

1. $u(x, t) = \bigl(bT(x, t) + iv\bigr)e^{-i(b^2 + v^2)t}$이 $\mathbb{R}^2$의 모든 점에서 $i\partial_tu = -\frac12\partial_x^2u + |u|^2u$를 만족함을 보여라.
2. $a = \sqrt{b^2 + v^2}$이라 하자. $|u|^2$의 가장 작은 값과, 배경 $a^2$에서 모자라는 양 $\int_{\mathbb{R}}(a^2 - |u|^2)\,dx$를 구하라. $a$를 고정하면 얕은 구멍과 깊은 구멍 가운데 어느 것이 빠른가?
3. 이 해는 $v = 0$인 해에 갈릴레이 변환을 한 것인가?
:::

:::solution
**1.** $S = 1 - T^2$으로 두면 $\partial_xT = bS$, $\partial_tT = -vbS$이고 $\partial_x^2T = -2b^2TS$이다. $U = bT + iv$라 하면 $|U|^2 = b^2T^2 + v^2 = b^2 + v^2 - b^2S$이다. 공통인 인수 $e^{-i(b^2 + v^2)t}$을 나누면 왼쪽은
$$
-ib^2vS + (b^2 + v^2)U
$$
이고 오른쪽은
$$
\begin{aligned}
&b^3TS + (b^2 + v^2)U - b^2S(bT + iv) \\
&\quad = (b^2 + v^2)U - ib^2vS
\end{aligned}
$$
이므로 같다.

**2.** $|u|^2 = a^2 - \dfrac{b^2}{(\cosh b(x - vt))^2}$이다. 가장 작은 값은 $x = vt$에서 $a^2 - b^2 = v^2$이다. 모자라는 양은
$$
\begin{aligned}
&\int_{\mathbb{R}}\frac{b^2}{(\cosh by)^2}\,dy \\
&\quad = b\bigl[\tanh by\bigr]_{-\infty}^{\infty} = 2b
\end{aligned}
$$
이다. $a$를 고정하면 $|v| = \sqrt{a^2 - b^2}$이므로 $b$가 작아 구멍이 얕을수록 빠르고, 속력은 늘 $a$보다 작다. $v = 0$이면 가운데가 $0$인 구멍이 멈추어 있다. 이것이 [[solitons-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 솔리톤]]의 (3)의 해이다.

**3.** $v \ne 0$이면 아니다. 방정식을 모든 점에서 만족하는 해에도 갈릴레이 변환 $w(x, t) = e^{i(qx - q^2t/2)}u(x - qt, t)$를 할 수 있고([[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]의 (2)를 퍼텐셜 $|u|^2$에 쓴다) $|w(x, t)|^2 = |u(x - qt, t)|^2$이다. 따라서 가운데가 $0$인 해를 변환하면 가운데는 계속 $0$이다. 1의 해는 어디서나 $|u|^2 \ge v^2 > 0$이다. 이 해에서는 배경이 가만히 있고 구멍만 움직인다. 밝은 솔리톤은 진폭과 속도를 따로 고를 수 있지만, 배경을 고정한 구멍은 속도가 깊이를 정한다.
:::

:::exercise[솔리톤처럼 생긴 처음값]
$\kappa = -1$, $\sigma = 1$, $n = 1$이고 $c > 0$이다. 처음값이 $u_0 = J(c\operatorname{sech}x)$인 최대 해를 $u$라 하자.

1. $u$가 모든 시각에서 정해짐을 말하고, 질량과 운동량과 에너지를 구하라.
2. 어떤 시각 $t_0$에서 $u(t_0)$이 [[solitons-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 솔리톤]]의 (2)의 해의 어느 시각의 모습에 절댓값이 $1$인 상수를 곱한 것과 같다면 $c = 1$임을 증명하라.
3. $c = 2$일 때 진폭이 $1$과 $3$이고 속도가 $0$인 두 솔리톤의 질량과 에너지를 각각 더한 것은 $u$의 것과 같은가? 이것으로 $u$가 두 솔리톤으로 나뉜다고 결론지을 수 있는가?
:::

:::solution
**1.** $u_0$의 함수는 매끄럽고 지수적으로 줄므로 모든 $\mathbf{H}^s$에 든다. [[global-solutions-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 모든 시각의 해]]의 (1)의 (ii)에 의해 $T_\pm = \pm\infty$이다. $y = \tanh x$로 치환하면
$$
\begin{gathered}
\int_{\mathbb{R}}(\operatorname{sech}x)^2dx = 2, \\
\begin{aligned}
&\int_{\mathbb{R}}(\operatorname{sech}x)^4dx \\
&\quad = \int_{-1}^1(1 - y^2)\,dy = \frac43,
\end{aligned} \\
\begin{aligned}
&\int_{\mathbb{R}}(\operatorname{sech}'x)^2dx \\
&\quad = \int_{-1}^1y^2\,dy = \frac23
\end{aligned}
\end{gathered}
$$
이다. 따라서 질량은 $2c^2$, 운동량은 처음값이 실수인 원소이므로 $0$이고
$$
\begin{aligned}
\mathcal{E}(u_0) &= \frac12 \cdot \frac{2c^2}{3} - \frac12 \cdot \frac{4c^4}{3} \\
&= \frac{c^2}{3} - \frac{2c^4}{3}
\end{aligned}
$$
이다.

**2.** 진폭이 $a$, 속도가 $v$인 솔리톤의 질량은 $2a$, 운동량은 $2av$, 에너지는 $av^2 - \frac{a^3}{3}$이고, 절댓값이 $1$인 상수를 곱해도 변하지 않는다. [[conservation-laws-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 보존 법칙]]에 의해 $u$의 세 값은 1의 것 그대로이다. 질량에서 $a = c^2$, 운동량에서 $v = 0$이고, 에너지에서
$$
\frac{c^2}{3} - \frac{2c^4}{3} = -\frac{c^6}{3}
$$
이다. 정리하면 $\frac{c^2}{3}(1 - c^2)^2 = 0$이므로 $c = 1$이다.

같은 계산에서 $c \ne 1$이면 $\mathcal{E}(u_0) > -\frac{a^3}{3}$이다. 같은 질량의 멈춘 솔리톤보다 에너지가 많아서 모두를 솔리톤 하나에 담을 수 없다.

**3.** $c = 2$이면 질량은 $8$, 에너지는 $\frac43 - \frac{32}{3} = -\frac{28}{3}$이다. 두 솔리톤의 합은 질량이 $2 + 6 = 8$, 에너지가 $-\frac13 - \frac{27}{3} = -\frac{28}{3}$이어서 같다. 그러나 이것은 그렇게 나뉘는 것이 보존 법칙에 어긋나지 않는다는 뜻일 뿐이다. 보존되는 수 셋이 같은 상태는 많고, 시각이 지난 뒤의 모습은 이 단원의 정리로 알 수 없다.
:::

:::exercise[원 위에서 자라는 무늬의 수]
둘레가 $L$인 원 위의 세제곱 방정식을 $\kappa = -1$에서 본다. 진폭이 $A_0 = 1$인 고른 해에 주기가 $L$인 작은 무늬를 얹는다.

1. $L = 10$일 때 [[modulational-instability-of-plane-waves|평면파의 변조 불안정]]의 (3)의 (iii)인 무늬를 모두 찾고, 각각의 $\lambda$를 구하라. 가장 빨리 자라는 것은 어느 것인가?
2. 선형화한 방정식에서 1의 가장 빠른 무늬 $e^{\lambda t}$이 $100$배가 되는 시각을 구하라. 그 시각에 실제 해의 무늬도 $100$배가 된다고 말할 수 있는가?
3. 같은 항목의 (3)의 $\alpha$, $\beta$에 대하여
   $$
   Q = \Bigl(\frac{q^2}{2} + 2\sigma\gamma\Bigr)\alpha^2 + \frac{q^2}{2}\beta^2
   $$
   이 $t$에 따라 변하지 않음을 보이고, 이것으로 (i)의 유계와 (iii)의 성장을 각각 설명하라.
:::

:::solution
**1.** $\sigma = 1$, $\gamma = -1$이므로 (iii)인 것은 정확히 $q^2 < 4$일 때이다. $q = \frac{2\pi m}{10} < 2$에서 $m < \frac{10}{\pi} = 3.18\ldots$이므로 $m = 1, 2, 3$이다. $\lambda = \sqrt{\frac{q^2}{2}\bigl(2 - \frac{q^2}{2}\bigr)}$이다.

| $m$ | $q$ | $\lambda$ |
|---|---|---|
| $1$ | $0.6283$ | $0.5965$ |
| $2$ | $1.2566$ | $0.9776$ |
| $3$ | $1.8850$ | $0.6301$ |

가장 빠른 것은 $m = 2$이다. 실수 $q$ 전체에서 가장 빠른 $q = \sqrt2$는 이 원의 주기와 맞지 않아서, $\lambda$는 상한 $1$에 조금 못 미친다.

**2.** $\frac{\ln100}{0.9776} = 4.71\ldots$이다. 그렇게 말할 수는 없다. (2)에서 버린 $\rho(w)$는 $|w|^2$의 크기이므로 처음 무늬가 아주 작고 그 시각까지도 작게 남을 때에만 선형화가 믿을 만한 안내가 되고, 이 항목의 진술은 실제 해와의 오차를 주지 않는다. 처음 크기가 $0.1$이면 $100$배인 $10$은 이미 $|w| \le 1$의 밖이다.

**3.** 연립방정식을 넣으면
$$
\begin{aligned}
Q' &= 2\Bigl(\frac{q^2}{2} + 2\sigma\gamma\Bigr)\alpha \cdot \frac{q^2}{2}\beta \\
&\quad - q^2\beta\Bigl(\frac{q^2}{2} + 2\sigma\gamma\Bigr)\alpha = 0
\end{aligned}
$$
이다. $\Delta > 0$이면 $\frac{q^2}{2} + 2\sigma\gamma > 0$이므로 $Q$의 두 계수가 모두 양수이고, $(\alpha(t), \beta(t))$는 한 타원(또는 원점) 위에 머무르므로 유계이다. $\Delta < 0$이면 첫 계수가 음수이므로 $Q$가 일정하다는 것이 $\alpha$와 $\beta$가 함께 커지는 것을 막지 않는다. (iii)의 자라는 해에서는 $\alpha = e^{\lambda t}$, $\beta = \frac{2\lambda}{q^2}e^{\lambda t}$이므로
$$
\begin{aligned}
Q &= \Bigl(\frac{q^2}{2} + 2\sigma\gamma + \frac{2\lambda^2}{q^2}\Bigr)e^{2\lambda t} \\
&= 0
\end{aligned}
$$
이다($\lambda^2 = -\frac{q^2}{2}(\frac{q^2}{2} + 2\sigma\gamma)$). 자라는 해는 보존되는 양이 $0$인 직선을 따라 멀어진다.
:::

:::exercise[모든 시각인가 폭발인가]
$\kappa = -1$이고 $c > 0$이다. 다음 처음값마다, 모든 시각에서 해가 있다고 말할 수 있는 $c$의 범위와 $T_+ < \infty$라고 말할 수 있는 $c$의 범위를 이 단원의 정리로 찾아라. 어느 쪽도 말할 수 없는 범위는 얼마인가? $\int_{\mathbb{R}}x^2(\operatorname{sech}x)^2dx = \frac{\pi^2}{6}$은 써도 된다.

- (가) $n = 1$, $u_0 = J(c\operatorname{sech}x)$이고 $\sigma = 1, 2, 3$
- (나) $n = 2$, $\sigma = 1$, $u_0 = J\bigl(ce^{-\lVert x \rVert^2/2}\bigr)$

(가)에서 $\sigma = 2$, $c = 1.2$일 때 $T_+$의 위쪽 한계도 구하라.
:::

:::solution
$y = \tanh x$로 치환하면 $\int(\operatorname{sech}x)^{2m+2}dx = \int_{-1}^1(1 - y^2)^mdy$이고, $m = 0, 1, 2, 3$에서 차례로 $2, \frac43, \frac{16}{15}, \frac{32}{35}$이다. 또 $\int(\operatorname{sech}'x)^2dx = \frac23$이므로 $\lVert u_0 \rVert^2 = 2c^2$, $\lVert \mathsf{D}u_0 \rVert^2 = \frac{2c^2}{3}$이다.

**(가), $\sigma = 1$.** [[global-solutions-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 모든 시각의 해]]의 (1)의 (ii)에 의해 모든 $c$에서 해가 모든 시각에 있다.

**(가), $\sigma = 2$.** 같은 (1)의 (iii)의 조건은 $4c^4 < \frac{3\pi^2}{8}$, 곧
$$
c < \Bigl(\frac{3\pi^2}{32}\Bigr)^{1/4} = 0.98077\ldots
$$
이다. 에너지는
$$
\begin{aligned}
\mathcal{E}(u_0) &= \frac{c^2}{3} - \frac13 \cdot \frac{16c^6}{15} \\
&= \frac{c^2}{3}\Bigl(1 - \frac{16c^4}{15}\Bigr)
\end{aligned}
$$
이므로 $c > \bigl(\frac{15}{16}\bigr)^{1/4} = 0.98399\ldots$이면 음수이고, [[virial-identity-and-blow-up|비리얼 등식과 폭발]]의 (4)의 (i)에 의해 $T_+ < \infty$이다. $n\sigma = 2$이고 $xu_0$이 $\mathbf{L}^2$에 있어 가정이 맞는다. 그 사이의 폭은 $0.0032$쯤밖에 안 된다. 처음값이 실수인 원소이므로 $G'(0) = 0$이고, (4)의 (ii), (iii)은 이 사이에서 도움이 되지 않는다.

$c = 1.2$이면 $G(0) = \frac{\pi^2c^2}{6} = 2.3687\ldots$, $\mathcal{E}(u_0) = -0.58168\ldots$이다. 같은 항목의 (5)에 의해
$$
\begin{aligned}
T_+ &\le \sqrt{\frac{G(0)}{2|\mathcal{E}(u_0)|}} \\
&= 1.426\ldots
\end{aligned}
$$
이다.

**(가), $\sigma = 3$.** 모든 시각의 해의 (1)의 (iv)의 조건은
$$
\begin{aligned}
&2^4\lVert u_0 \rVert^5\lVert \mathsf{D}u_0 \rVert \\
&\quad = 16 \cdot 2^{5/2} \cdot \sqrt{\tfrac23}\,c^6 = \frac{128}{\sqrt3}c^6 \\
&\quad < 12
\end{aligned}
$$
이므로 $c < \bigl(\frac{3\sqrt3}{32}\bigr)^{1/6} = 0.7386\ldots$이다. 에너지는 $\frac{c^2}{3} - \frac14 \cdot \frac{32c^8}{35} = \frac{c^2}{3} - \frac{8c^8}{35}$이므로 $c > \bigl(\frac{35}{24}\bigr)^{1/6} = 1.0649\ldots$이면 $T_+ < \infty$이다. 사이의 넓은 범위에 대해서는 여기서 쓴 정리들이 말해 주지 않는다.

**(나)** $\int_{\mathbb{R}^2}e^{-\lVert x \rVert^2} = \pi$이므로 $\lVert u_0 \rVert^2 = \pi c^2$이다. 같은 항목의 (2)에 의해 $c^2 < \frac2\pi$, 곧 $c < 0.7978\ldots$이면 모든 시각에 해가 있다. $\lVert \mathsf{D}u_0 \rVert^2 = c^2\int\lVert x \rVert^2e^{-\lVert x \rVert^2} = \pi c^2$이고 $\int|u_0|^4 = \frac{\pi c^4}{2}$이므로
$$
\mathcal{E}(u_0) = \frac{\pi c^2}{2}\Bigl(1 - \frac{c^2}{2}\Bigr)
$$
이다. $n\sigma = 2$이므로 $c > \sqrt2$이면 $T_+ < \infty$이다.

| 경우 | 모든 시각 | 폭발 |
|---|---|---|
| $n = 1$, $\sigma = 1$ | 모든 $c$ | 없음 |
| $n = 1$, $\sigma = 2$ | $c < 0.98077$ | $c > 0.98400$ |
| $n = 1$, $\sigma = 3$ | $c < 0.7386$ | $c > 1.0650$ |
| $n = 2$, $\sigma = 1$ | $c < 0.7978$ | $c > 1.4143$ |

$n = 1$, $\sigma = 2$에서 틈이 좁은 것은 가장 좋은 상수를 가진 부등식을 썼기 때문이다. 표의 끝자리는 말할 수 있는 쪽으로 맞추었다.
:::

:::exercise[처음에 가까워도 나중에는 멀어진다]
$\kappa = -1$, $\sigma = 1$, $n = 1$이다. [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 (3)은 유계인 닫힌구간 $[a, b]$마다 수 $\eta$, $C'$을 준다. $[a, b]$를 $[0, \infty)$로 바꾸면 거짓임을 보이려고 한다. $u$를 진폭 $1$, 속도 $0$인 솔리톤, $w_\delta$를 진폭 $1$, 속도 $\delta > 0$인 솔리톤이라 하자($x_0 = 0$).

1. $\delta$와 상관없는 $C$가 있어 $0 < \delta \le 1$이면 $\lVert w_\delta(0) - u(0) \rVert_1 \le C\delta$임을 보여라.
2. $t \ge 0$일 때 $\lVert w_\delta(t) - u(t) \rVert^2 \ge 4 - 8(1 + \delta t)e^{-\delta t}$임을 보여라.
3. 결론을 말하라. 이것은 (3)과 어긋나는가?
:::

:::solution
$s = 1$로 본다. [[solitons-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 솔리톤]]의 (2)에서 $u$와 $w_\delta$의 함수는
$$
\begin{gathered}
\operatorname{sech}x \cdot e^{it/2}, \\
\operatorname{sech}(x - \delta t) \cdot e^{i(\delta x + (1 - \delta^2)t/2)}
\end{gathered}
$$
이고 두 질량은 $2$이다.

**1.** $t = 0$에서 차이의 함수는 $g(x) = (e^{i\delta x} - 1)\operatorname{sech}x$이다. $|e^{i\delta x} - 1| \le \delta|x|$이고
$$
\begin{aligned}
|g'(x)| &\le \delta\operatorname{sech}x + \delta|x|\,|\operatorname{sech}'x|
\end{aligned}
$$
이다. $\operatorname{sech}x$, $x\operatorname{sech}x$, $x\operatorname{sech}'x$는 모두 제곱적분가능하므로 $\lVert w_\delta(0) - u(0) \rVert_1 \le C\delta$이다.

**2.** 두 노름의 제곱이 $2$이므로
$$
\begin{aligned}
&\lVert w_\delta(t) - u(t) \rVert^2 \\
&\quad = 4 - 2\operatorname{Re}\langle w_\delta(t), u(t) \rangle \\
&\quad \ge 4 - 2\int_{\mathbb{R}}\operatorname{sech}(x - y)\operatorname{sech}x\,dx
\end{aligned}
$$
이다($y = \delta t$). $\operatorname{sech}x \le 2e^{-|x|}$이고
$$
\int_{\mathbb{R}}e^{-|x| - |x - y|}dx = ye^{-y} + e^{-y}
$$
이므로(구간 $[0, y]$에서 $ye^{-y}$, 그 밖의 두 곳에서 $\frac12e^{-y}$씩) 적분은 $4(1 + y)e^{-y}$ 이하이다.

**3.** 어떤 $\eta > 0$과 $C'$이 있어 $\lVert v_0 - u(0) \rVert_1 \le \eta$인 모든 처음값의 해 $v$가 모든 $t \ge 0$에서 $\lVert v(t) - u(t) \rVert_1 \le C'\lVert v_0 - u(0) \rVert_1$을 만족한다고 하자. $C\delta \le \eta$, $C'C\delta < 1$, $\delta \le 1$인 $\delta$를 골라 $v = w_\delta$로 두면 모든 $t \ge 0$에서 거리가 $1$보다 작아야 한다. 그런데 $t = \frac{10}{\delta}$이면 2에서
$$
\begin{aligned}
&\lVert w_\delta(t) - u(t) \rVert_1^2 \\
&\quad \ge 4 - 88e^{-10} > 3.99
\end{aligned}
$$
이므로 모순이다.

(3)과 어긋나지 않는다. 거기서 $\eta$와 $C'$은 구간 $[a, b]$를 정한 뒤에 나온다. 이 예는 구간이 길어지면 $C'$이 한없이 커져야 함을 보인다. 예를 들어 $\delta = 0.01$이면 처음의 $\mathbf{L}^2$ 거리는 약 $0.0128$이지만 $t = 1000$에서는 거의 $2$이다. 두 솔리톤은 모양이 조금도 달라지지 않았고, 단지 서로 다른 곳에 있다.
:::

:::exercise[폭발 시각의 한계를 줄이기]
$\kappa < 0$이고 $n\sigma \ge 2$이며, $u$, $u_0$, $G$는 [[virial-identity-and-blow-up|비리얼 등식과 폭발]]의 것이다.

1. 모든 $t \in (T_-, T_+)$에서 $G''(t) \le 2n\sigma\,\mathcal{E}(u_0)$임을 보여라.
2. $\mathcal{E}(u_0) < 0$이고 $G'(0) = 0$이면 $T_+ \le \sqrt{\dfrac{G(0)}{n\sigma|\mathcal{E}(u_0)|}}$임을 보여라. 같은 항목의 (5)보다 언제 더 좋은가?
3. $n = 3$, $\sigma = 1$, $\kappa = -1$이고 $u_0 = J\bigl(ce^{-\lVert x \rVert^2/2}\bigr)$, $c > 0$이라 하자. $\mathcal{E}(u_0) < 0$인 $c$의 범위를 구하고, $c^2 = 6$에서 두 한계를 견주어라.
:::

:::solution
**1.** 에너지의 정의에서
$$
\begin{aligned}
&\frac{\kappa}{\sigma + 1}\int|f_{u(t)}|^{2\sigma+2} \\
&\quad = \mathcal{E}(u_0) - \frac12\lVert \mathsf{D}u(t) \rVert^2
\end{aligned}
$$
이다. 이것을 비리얼 등식과 폭발의 (3)의 첫 식에 넣으면
$$
\begin{aligned}
G''(t) &= 2\lVert \mathsf{D}u(t) \rVert^2 + 2n\sigma \\
&\quad \cdot \Bigl(\mathcal{E}(u_0) - \frac12\lVert \mathsf{D}u(t) \rVert^2\Bigr) \\
&= 2n\sigma\,\mathcal{E}(u_0) \\
&\quad - (n\sigma - 2)\lVert \mathsf{D}u(t) \rVert^2
\end{aligned}
$$
이다. $n\sigma \ge 2$이므로 마지막 항은 $0$ 이하이다.

**2.** 두 번 적분하면 $0 \le t < T_+$에서 $0 \le G(t) \le G(0) - n\sigma|\mathcal{E}(u_0)|t^2$이다. 따라서 $t^2 \le \frac{G(0)}{n\sigma|\mathcal{E}(u_0)|}$이고 구하는 한계를 얻는다. (5)의 한계는 $G'(0) = 0$일 때 $\sqrt{G(0)/(2|\mathcal{E}(u_0)|)}$이므로 $n\sigma > 2$이면 여기의 것이 더 좋고, $n\sigma = 2$이면 같다.

**3.** $u_0$은 실수인 원소이므로 $G'(0) = 0$이다. 가우스 적분으로
$$
\begin{aligned}
G(0) &= \lVert \mathsf{D}u_0 \rVert^2 \\
&= c^2\int_{\mathbb{R}^3}\lVert x \rVert^2e^{-\lVert x \rVert^2} \\
&= \frac32\pi^{3/2}c^2, \\
\int|u_0|^4 &= c^4\Bigl(\frac\pi2\Bigr)^{3/2}
\end{aligned}
$$
이므로
$$
\mathcal{E}(u_0) = \pi^{3/2}c^2\Bigl(\frac34 - \frac{c^2}{4\sqrt2}\Bigr)
$$
이고, 음수인 것은 정확히 $c^2 > 3\sqrt2 = 4.2426\ldots$일 때이다.

$c^2 = 6$이면 $G(0) = 9\pi^{3/2}$, $\mathcal{E}(u_0) = -1.86396\ldots\pi^{3/2}$이다. (5)의 한계는 $T_+ \le 1.5538$, 2의 한계는 $T_+ \le 1.2687$이다. 방정식을 공 모양으로 대칭인 해에 대하여 수치로 풀어 보면 가운데의 크기가 $t = 0.3$에서 이미 처음의 다섯 배를 넘는다(계산으로 본 값이며 폭발 시각을 증명한 것이 아니다). $G$가 $0$이 되기 훨씬 전에 해가 끝날 수 있으므로 두 한계는 모두 위쪽 한계일 뿐이다.
:::

:::exercise[다섯제곱 방정식의 해가 퍼지는 빠르기]
$n = 1$, $\sigma = 2$이고 $u$는 처음값이 $u_0 \in \mathbf{H}^1$인 최대 해이며 $xu_0$이 $\mathbf{L}^2$에 있다. $G(t) = \lVert xu(t) \rVert^2$, $m = \lVert u_0 \rVert^2$, $I(t) = \int_{\mathbb{R}}|f_{u(t)}|^6$으로 쓴다.

1. 해가 있는 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert xu(t) + it\mathsf{D}u(t) \rVert^2 \\
   &\quad + \frac{2\kappa}{3}t^2I(t) = G(0)
   \end{aligned}
   $$
   임을 보여라.
2. $\kappa > 0$이면 모든 $t \ne 0$에서 $I(t) \le \dfrac{3G(0)}{2\kappa t^2}$임을 보여라.
3. $\kappa < 0$이고 $\theta = \dfrac{8|\kappa|m^2}{3\pi^2} < 1$이면 모든 $t \ne 0$에서 $I(t) \le \dfrac{4m^2G(0)}{\pi^2(1 - \theta)t^2}$임을 보여라.
:::

:::solution
**1.** [[virial-identity-and-blow-up|비리얼 등식과 폭발]]의 (1)에 의해 $xu(t)$가 $\mathbf{L}^2$에 있다. 노름의 제곱을 풀면
$$
\begin{aligned}
&\lVert xu + it\mathsf{D}u \rVert^2 \\
&\quad = G + t^2\lVert \mathsf{D}u \rVert^2 \\
&\qquad - 2t\operatorname{Im}\langle \mathsf{D}u, xu \rangle \\
&\quad = G - tG' + t^2\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다. 둘째 등호는 같은 항목의 (2)이다. 에너지의 정의에서 $\lVert \mathsf{D}u \rVert^2 + \frac{2\kappa}{3}I = 2\mathcal{E}(u_0)$이므로 문제의 왼쪽은
$$
G(t) - tG'(t) + 2\mathcal{E}(u_0)t^2
$$
이다. $n\sigma = 2$이므로 (3)에서 $G'' = 4\mathcal{E}(u_0)$이고, $G(t) = G(0) + G'(0)t + 2\mathcal{E}(u_0)t^2$, $G'(t) = G'(0) + 4\mathcal{E}(u_0)t$이다. 넣으면 $G(0)$만 남는다.

**2.** [[global-solutions-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 모든 시각의 해]]의 (1)의 (i)에 의해 해는 모든 시각에 있다. 1의 첫 항은 $0$ 이상이므로 $\frac{2\kappa}{3}t^2I(t) \le G(0)$이다.

**3.** 같은 (1)의 (iii)의 조건 $m^2 < \frac{3\pi^2}{8|\kappa|}$이 바로 $\theta < 1$이므로 해는 모든 시각에 있다. $t \ne 0$을 정하고 $z = e^{-ix^2/(2t)}u(t)$라 하자. $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 $e^{ix^2/(2t)}\varphi$도 그렇고
$$
\begin{aligned}
&e^{ix^2/(2t)}\varphi' = \bigl(e^{ix^2/(2t)}\varphi\bigr)' \\
&\quad - \frac{ix}{t}e^{ix^2/(2t)}\varphi
\end{aligned}
$$
이다. 이것을 $u(t)$와의 내적에 넣고 약한 도함수의 정의([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (i))를 쓰면 $z \in \mathbf{H}^1$이고
$$
\begin{aligned}
\mathsf{D}z &= e^{-ix^2/(2t)}\Bigl(\mathsf{D}u(t) - \frac{ix}{t}u(t)\Bigr) \\
&= -\frac it\,e^{-ix^2/(2t)} \\
&\qquad \cdot \bigl(xu(t) + it\mathsf{D}u(t)\bigr)
\end{aligned}
$$
이다. $|f_z| = |f_{u(t)}|$이고 $\lVert z \rVert^2 = m$이므로, $z$에 [[sharp-sextic-gagliardo-nirenberg-inequality|직선 위의 여섯제곱 가글리아르도–니런버그 부등식]]의 (1)을 쓰고 1을 넣으면
$$
\begin{aligned}
I(t) &\le \frac{4m^2}{\pi^2t^2}\lVert xu(t) + it\mathsf{D}u(t) \rVert^2 \\
&= \frac{4m^2}{\pi^2t^2}\Bigl(G(0) + \frac{2|\kappa|}{3}t^2I(t)\Bigr) \\
&= \frac{4m^2G(0)}{\pi^2t^2} + \theta I(t)
\end{aligned}
$$
이다. $\theta < 1$이므로 $\theta I(t)$를 옮겨 나누면 된다.

부등식을 $u(t)$에 곧바로 쓰면 $\lVert \mathsf{D}u(t) \rVert$가 유계라는 것만 쓰게 되어 $I(t)$가 준다는 것을 알 수 없다. 퍼지는 파동에는 $x^2$에 비례하는 위상이 생기고, 그것을 먼저 벗겨 내야 $\frac1{t^2}$이 나온다. $\theta = 1$은 정상파가 있는 질량이고, 정상파에서는 $I(t)$가 변하지 않으므로 이런 어림이 있을 수 없다.
:::
