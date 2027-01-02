---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[전체 변위의 상미분방정식]
$u$는 $\mathbb{R}^n \times [0, \infty)$의 해이고 초깃값 $f$, $g$는 어떤 공 밖에서 $0$이다. $I(t) = \int_{\mathbb{R}^n} u(x, t)\,dx$, $F = \int f$, $G = \int g$로 쓴다.

1. $u$가 [[klein-gordon-equation|클라인–고르돈 방정식]]의 해이면 $I'' + m^2I = 0$임을 보이고 $I$를 구하라.
2. $u$가 [[telegraph-equation|전신 방정식]]의 해이고 $a \ne b$일 때 $I$를 구하라. $b = 0 < a$이면 $t \to \infty$에서 $I$는 어디로 가는가?
3. $a = b$이면 $I$는 무엇인가?
:::

:::solution
두 방정식에서 모두 $T > 0$이면 $0 \le t \le T$인 모든 시각에 $u$는 한 공 $B(0, \rho)$ 밖에서 $0$이다([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (3)). 그래서 [[parameter-integrals-over-open-sets|매개변수가 있는 열린집합 위의 적분]]의 (4)로 적분 안에서 두 번 미분할 수 있다. 또 $\operatorname{grad} u$는 반지름이 $2\rho$인 구면에서 $0$이므로 [[divergence-theorem-on-balls-in-rn|ℝⁿ 의 공 위의 발산 정리]]의 (1)에 의해 $\int \operatorname{lap} u = 0$이다.

**1.** 방정식을 적분하면 $I'' = -m^2I$이고 $I(0) = F$, $I'(0) = G$이므로
$$
I(t) = F\cos mt + \frac{G}{m}\sin mt
$$
이다.

**2.** $I'' + (a + b)I' + abI = 0$이다. 특성방정식의 근은 $-a$, $-b$이고 초깃값을 맞추면
$$
\begin{aligned}
&I(t) = \frac{1}{b - a} \\
&\ \cdot \bigl((G + bF)e^{-at} - (G + aF)e^{-bt}\bigr)
\end{aligned}
$$
이다. $b = 0$이면 $I(t) \to F + \frac{G}{a}$이다. 새는 것 없이 마찰만 있으면 움직임은 멎어도 옮겨진 양은 남는다.

**3.** 근이 겹치므로 $I(t) = \bigl(F + (G + aF)t\bigr)e^{-at}$이다. 전신 방정식의 (2)로 적으면 $u = e^{-at}w$이고, $w$는 초깃값이 $f$, $g + af$인 파동방정식의 해이다. 파동방정식에서는 $I'' = 0$이므로 같은 답이 나온다.

푸리에 변환의 말로 $I(t)$는 $\mathsf{F}(u(\cdot, t))(0)$이다. 공간 전체의 적분은 $\xi = 0$인 물결 하나만 보는 일이어서 상미분방정식 하나로 끝난다.
:::

:::exercise[군속도에서 물결을 찾기]
$\partial_t\partial_tu = 25\operatorname{lap} u - 9u$의 [[dispersion-relation|분산 관계]]를 생각한다.

1. $n = 2$이고 군속도가 $(0, 4)$인 $\xi$를 찾아라. 그 물결의 $\omega$와 위상속도를 구하라.
2. $n = 1$이고 위상속도가 $10$인 $\xi > 0$의 군속도를 구하라.
3. 위상속도가 $4$인 물결이 있는가? 군속도가 $(3, 4)$인 물결이 있는가?
:::

:::solution
$c = 5$, $\mu = 9$이다.

**1.** 분산 관계의 (2)의 마지막 식에서 $v = (0, 4)$, $\sqrt{c^2 - \lVert v \rVert^2} = 3$이므로
$$
\xi = \frac{3\,(0, 4)}{2\pi \cdot 5 \cdot 3} = \Bigl(0, \frac{2}{5\pi}\Bigr)
$$
이다. $4\pi^2c^2\lVert \xi \rVert^2 = 100\pi^2 \cdot \frac{4}{25\pi^2} = 16$이므로 $\omega = \sqrt{16 + 9} = 5$이고
$$
v_{\mathrm{ph}} = \frac{5}{2\pi \cdot \frac{2}{5\pi}} = \frac{25}{4}
$$
이다. $\frac{25}{4} \cdot 4 = 25 = c^2$이므로 (2)의 곱의 식과 맞는다.

**2.** 같은 곱의 식에서 군속도는 $\frac{25}{10} = \frac52$이다. $\xi$를 구할 필요가 없다. 그런 $\xi$가 있는 것은 $v_{\mathrm{ph}}^2 = 25 + \frac{9}{4\pi^2\xi^2} = 100$을 풀어 $2\pi\xi = \frac{\sqrt3}{5}$인 것으로 안다.

**3.** 둘 다 없다. 위상속도는 언제나 $5$보다 크고, 군속도의 크기는 언제나 $5$보다 작은데 $\lVert (3, 4) \rVert = 5$이다.
:::

:::exercise[구간에서는 시간 평균이 반반이다]
$\ell > 0$이고 $u : [0, \ell] \times [0, \infty) \to \mathbb{R}$는 $(0, \ell) \times [0, \infty)$에서 파동방정식의 해이며, $u$, $\partial_tu$, $\partial_1u$가 $[0, \ell] \times [0, \infty)$까지 연속이고 $u(0, t) = u(\ell, t) = 0$이라 하자. 에너지 $\mathfrak{E} = \mathcal{K} + \mathcal{P}$는 상수이다([[energy-of-the-wave-equation|구간 위의 파동방정식의 에너지]]의 (3)). 여기서
$$
\begin{aligned}
\mathcal{K}(t) &= \frac12\int_0^\ell (\partial_tu)^2\,dx, \\
\mathcal{P}(t) &= \frac{c^2}{2}\int_0^\ell (\partial_1u)^2\,dx
\end{aligned}
$$
이다.

1. $J(t) = \int_0^\ell u\,\partial_tu\,dx$라 하면 모든 $T > 0$에서 다음을 보여라.
   $$
   \begin{aligned}
   &J(T) - J(0) \\
   &\ = 2\int_0^T (\mathcal{K} - \mathcal{P})\,dt
   \end{aligned}
   $$
2. $|J(t)| \le \frac{\ell}{c}\,\mathfrak{E}$임을 보이고, $[0, T]$에서 $\mathcal{K} - \mathcal{P}$의 평균이 $T \to \infty$일 때 $0$으로 감을 보여라.
3. [[equipartition-of-wave-energy|파동의 에너지 등분배]]의 (2)와 무엇이 다른가?
:::

:::solution
**1.** 끝에서는 이계도함수를 모르므로 $0 < \delta < \frac{\ell}{2}$를 잡아 $[\delta, \ell - \delta]$에서 먼저 계산한다. 이 구간에서
$$
\begin{aligned}
&\partial_t(u\,\partial_tu) = (\partial_tu)^2 + c^2u\,\partial_1\partial_1u \\
&\ = (\partial_tu)^2 - c^2(\partial_1u)^2 \\
&\quad + c^2\,\partial_1(u\,\partial_1u)
\end{aligned}
$$
이다. $[\delta, \ell - \delta] \times [0, T]$에서 적분하면
$$
\begin{aligned}
&\Bigl[\int_\delta^{\ell-\delta} u\,\partial_tu\,dx\Bigr]_{t=0}^{t=T} \\
&\ = \int_0^T\!\!\int_\delta^{\ell-\delta} \bigl((\partial_tu)^2 \\
&\qquad\qquad - c^2(\partial_1u)^2\bigr)\,dx\,dt \\
&\quad + c^2\int_0^T \bigl[u\,\partial_1u\bigr]_{x=\delta}^{x=\ell-\delta}\,dt
\end{aligned}
$$
이다. 적분하는 함수는 모두 콤팩트 집합 $[0, \ell] \times [0, T]$에서 연속이므로 $\delta \to 0$으로 보낼 수 있다. 끝에서 $u = 0$이므로 마지막 항은 $0$으로 가고, 남는 것이 주장이다.

**2.** $u(0, t) = 0$이므로 $u(x, t) = \int_0^x \partial_1u$이고, 코시–슈바르츠 부등식에 의해 $u(x, t)^2 \le \ell\int_0^\ell (\partial_1u)^2$이다. $x$로 적분하면 $\int_0^\ell u^2 \le \ell^2\int_0^\ell (\partial_1u)^2 = \frac{2\ell^2}{c^2}\mathcal{P}$이다. 따라서
$$
\begin{aligned}
|J| &\le \sqrt{\tfrac{2\ell^2}{c^2}\mathcal{P}}\,\sqrt{2\mathcal{K}} \\
&= \frac{2\ell}{c}\sqrt{\mathcal{P}\mathcal{K}} \le \frac{\ell}{c}\,\mathfrak{E}
\end{aligned}
$$
이다. 1에 넣으면
$$
\begin{aligned}
&\Bigl|\frac1T\int_0^T (\mathcal{K} - \mathcal{P})\,dt\Bigr| \\
&\quad \le \frac{|J(T)| + |J(0)|}{2T} \le \frac{\ell\,\mathfrak{E}}{cT}
\end{aligned}
$$
이고 $0$으로 간다.

**3.** 공간 전체에서는 $\mathcal{K}_u(t)$ 자신이 에너지의 절반으로 간다. 파동이 퍼져 물결들의 박자가 어긋나기 때문이다. 구간에서는 파동이 갈 곳이 없어 $\mathcal{K}$와 $\mathcal{P}$가 끝없이 주고받을 수 있고, 등분배의 (4)가 그런 예이다. 그래도 시간으로 평균하면 반반이다. 여기에는 푸리에 변환도, 해의 식도 쓰지 않았다.
:::

:::exercise[질량과 새는 저항을 견주기]
$n = 1$이고 $f = 0$, $g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하며 $g \ge 0$이다. 실수 $q$에 대하여 $u_q$는 $\mathbb{R} \times \mathbb{R}$에서 초깃값이 $0$, $g$인 $\partial_t\partial_tu = c^2\,\partial_1\partial_1u + qu$의 해이다.

1. $m > 0$이고 $q > 0$일 때 모든 $x$와 $t \ge 0$에서 다음을 보여라.
   $$
   \begin{aligned}
   |u_{-m^2}(x, t)| &\le u_0(x, t) \\
   &\le u_q(x, t)
   \end{aligned}
   $$
2. $a, b \ge 0$이고 $v$가 초깃값이 $0$, $g$인 [[telegraph-equation|전신 방정식]]의 해이면 $t \ge 0$에서 $v(x, t) \ge e^{-(a+b)t/2}u_0(x, t)$임을 보여라. 등호가 모든 $(x, t)$에서 성립하는 것은 언제인가?
3. 1의 왼쪽에서 절댓값을 떼고 $0 \le u_{-m^2}$라고 쓸 수 있는가?
:::

:::solution
**1.** [[klein-gordon-equation|클라인–고르돈 방정식]]의 (6)에 의해
$$
\begin{aligned}
&u_q(x, t) \\
&\ = \frac{1}{2c}\int_{x-ct}^{x+ct} g(y)\,k_q(x - y, t)\,dy
\end{aligned}
$$
이고 $k_0 = 1$이다. 적분 구간에서는 $|x - y| \le ct$이므로 $w = t^2 - \frac{(x-y)^2}{c^2} \ge 0$이다. $k_{-m^2} = \operatorname{J}_0(m\sqrt{w})$이고 $|\operatorname{J}_0| \le 1$이다([[bessel-generating-function|베셀 함수의 생성함수]]의 (3)). $q > 0$이면 $k_q = \mathcal{C}_0(\frac{q}{4}w) \ge 1$이다([[bessel-function|베셀 함수]]의 (1)의 (iv)). $g \ge 0$을 곱해 적분하면 주장이다.

**2.** 전신 방정식의 (1)에 의해 $e^{(a+b)t/2}v$는 $q = \bigl(\frac{a-b}{2}\bigr)^2 \ge 0$의 방정식을 만족하고, $f = 0$이므로 초깃값은 $0$, $g$ 그대로이다. 곧 $u_q$이다. $q = 0$이면 등호이고, $q > 0$이면 1을 쓴다.

$a = b$이면 $q = 0$이므로 모든 곳에서 등호이다. $g$가 영함수이면 양쪽이 모두 $0$이다. 그 밖에는 아니다. $q > 0$이면 $w > 0$인 곳에서 $\mathcal{C}_0(\frac{q}{4}w) > 1$이므로(급수의 둘째 항이 더해진다) $g(y_0) > 0$인 $y_0$을 잡고 $x = y_0$, $t > 0$으로 두면 부등호가 순부등호이다.

**3.** 쓸 수 없다. $g$가 $[-R, R]$ 밖에서 $0$이고 영함수가 아니면 클라인–고르돈 방정식의 (4)에서 $G > 0$이고, $mt - \frac\pi4$가 $\pi$의 홀수배인 큰 $t$에서 어림의 주된 항은 음수이며 오차는 그보다 빨리 작아지므로 $u_{-m^2}(x, t) < 0$이다. 질량 항은 제자리로 당기는 힘이어서 지나쳐 내려간다.
:::

:::exercise[조건 (D)가 없어도 되는 자료]
$n = 1$, $g = 0$이고 $s_+ = \max(s, 0)$이다.

1. $f(x) = (1 - x^2)_+^3$은 [[fourier-representation-of-waves|파동방정식의 해의 푸리에 표현]]의 조건 (D)를 만족하지 않음을 보여라.
2. 그래도 실수 $C$가 있어 모든 $\xi$에서 $|\mathsf{F}f(\xi)| \le C(1 + |\xi|)^{-4}$임을 보이고, $\int \mathsf{F}f(\xi)\cos(2\pi c\xi t)\,e^{2\pi ix\xi}\,d\xi$가 해임을 결론하라.
3. $f(x) = (1 - x^2)_+^2$이면 $\mathbb{R} \times \mathbb{R}$에서 초깃값이 $f$, $0$인 해가 없음을 보여라.
:::

:::solution
**1.** $f$는 공 밖에서 $0$이지만, $x < 1$에서 $1$로 갈 때 $f'''(x) \to -48$이고 $x > 1$에서는 $0$이므로 $f$는 세 번 연속미분가능하지 않다. (가)는 네 번을 요구하고, (나)의 급감소함수는 매끄러우므로 둘 다 성립하지 않는다.

**2.** $[-1, 1]$에서 $f = (1 - x^2)^3$이고 $f$, $f'$, $f''$은 $\pm1$에서 $0$이다. $\xi \ne 0$일 때 $[-1, 1]$에서 네 번 부분적분하면 앞의 세 번에서는 끝의 항이 없고
$$
\begin{aligned}
&(2\pi i\xi)^4\,\mathsf{F}f(\xi) \\
&\ = -\bigl[f'''(x)e^{-2\pi ix\xi}\bigr]_{x=-1}^{x=1} \\
&\quad + \int_{-1}^1 f''''(x)e^{-2\pi ix\xi}\,dx
\end{aligned}
$$
이다. 끝에서 $f'''(\pm1) = \mp48$이므로 오른쪽의 크기는 $C_1 = 96 + \int_{-1}^1 |f''''|$ 이하이다. $|\xi| \ge 1$이면 $1 + |\xi| \le 2|\xi|$이므로 $|\mathsf{F}f(\xi)| \le \frac{16C_1}{(2\pi)^4}(1 + |\xi|)^{-4}$이고, $|\xi| \le 1$이면 $|\mathsf{F}f(\xi)| \le \int |f| \le 2 \le 32(1 + |\xi|)^{-4}$이다. 둘 가운데 큰 상수를 $C$로 둔다.

$n + 3 = 4$이고 $f$는 연속이며 절대적분가능하므로 [[fourier-method-for-the-wave-equation|파동방정식의 푸리에 방법]]의 (2)를 $w_0 = \mathsf{F}f$, $w_1 = 0$, $\mu = 0$으로 쓸 수 있다. 적분은 초깃값이 $f$, $0$인 해이다. 조건 (D)는 충분한 조건이지 필요한 조건이 아니다.

**3.** 해는 두 번 연속미분가능해야 하므로 $u(x, 0) = f(x)$도 그렇다. 그런데 $x < 1$에서 $f''(x) = 12x^2 - 4$는 $x \to 1$일 때 $8$로 가고 $x > 1$에서는 $0$이므로 $f$는 두 번 연속미분가능하지 않다. 해가 없다.

1과 3의 자료는 모두 조건 (D) 밖에 있지만 결과가 반대이다. 줄에서는 $f$가 두 번 연속미분가능하면 달랑베르 공식이 바로 해를 주므로, 1의 자료라면 그쪽이 더 짧은 길이다.
:::

:::exercise[방법을 고르라: 변환할 때와 하지 않을 때]
다섯 물음에 저마다 어떤 방법을 쓸지 까닭과 함께 정하고 답하라. 푸리에 변환을 배운 단원이지만 변환이 늘 답은 아니다.

1. 세 차원의 파동방정식에서 $f = 0$, $g(x) = e^{-\pi\lVert x \rVert^2}$이다. $t = 100$일 때의 에너지 $\mathfrak{E}_u$는 얼마인가?
2. 1의 해에서 $t$가 한없이 커지면 운동 에너지는 어디로 가는가?
3. 세 차원의 클라인–고르돈 방정식에서 $c = 2$이고 초깃값은 $C(0, 1)$ 밖에서 $0$이다. $\lVert x \rVert = 10$인 점의 값이 $0$임을 언제까지 보장할 수 있는가?
4. 줄의 클라인–고르돈 방정식에서 $f(x) = \cos 3x$, $g = 0$일 때 $u(x, t)$
5. 줄에서 $a = b = c = 1$인 전신 방정식이고 $f = 0$, $g(x) = \dfrac{2x}{(1 + x^2)^2}$일 때 $u(x, t)$
:::

:::solution
**1. 보존 법칙을 쓴다.** 시각 $100$의 $u$를 구할 까닭이 없다. 자료가 급감소하므로 [[fourier-representation-of-waves|파동방정식의 해의 푸리에 표현]]의 (2)에 의해 에너지는 상수이고, $t = 0$에서 $u = 0$, $\partial_tu = g$이므로
$$
\begin{aligned}
\mathfrak{E}_u &= \frac12\int_{\mathbb{R}^3} e^{-2\pi\lVert x \rVert^2}\,dx \\
&= \frac12 \cdot 2^{-3/2} = \frac{\sqrt2}{8}
\end{aligned}
$$
이다. 자료가 공 밖에서 $0$이 아니어서 전파 속도의 항목에 있는 보존 법칙은 바로 쓸 수 없다.

**2. 등분배를 쓴다.** 보존 법칙은 합만 말하고 나뉘는 몫은 말하지 않는다. 오래 지난 뒤의 몫은 물결들의 박자가 어긋나는 데서 나오므로 푸리에 쪽의 정리가 맞다. [[equipartition-of-wave-energy|파동의 에너지 등분배]]의 (2)에 의해 절반인 $\frac{\sqrt2}{16}$으로 간다.

**3. 전파 속도를 쓴다.** 푸리에 적분에서는 어디가 $0$인지 읽히지 않는다. [[klein-gordon-equation|클라인–고르돈 방정식]]의 (1)의 (ii)에 의해 $10 \ge 1 + 2t$, 곧 $t \le \frac92$까지 $0$이다. 질량의 크기는 상관없다.

**4. 물결 하나를 그대로 넣는다.** $\cos 3x$는 절대적분가능하지 않으므로 적분으로 정한 푸리에 변환이 없고, 그럴 필요도 없다. 이미 물결 하나이기 때문이다. $u = \cos 3x\,y(t)$를 넣으면 $y'' = -(9c^2 + m^2)y$, $y(0) = 1$, $y'(0) = 0$이므로
$$
\begin{aligned}
&u(x, t) \\
&\quad = \cos 3x\,\cos\bigl(\sqrt{9c^2 + m^2}\,t\bigr)
\end{aligned}
$$
이고, 유일성에 의해 이것이 답이다. 클라인–고르돈 방정식의 (3)의 식에 넣어도 같은 함수이지만 베셀 함수의 적분을 계산해야 한다.

**5. 방정식을 바꾸어 달랑베르 공식으로 푼다.** $a = b$인 것이 실마리이다. [[telegraph-equation|전신 방정식]]의 (2)에 의해 $u = e^{-t}w$이고 $w$는 파동방정식의 해이다. $f = 0$이므로 $w$의 초깃값은 $0$, $g$이다. $-\frac{1}{1 + x^2}$의 도함수가 $g$이므로 [[dalembert-formula|달랑베르 공식]]에 의해
$$
\begin{aligned}
&u(x, t) = \frac{e^{-t}}{2} \\
&\ \cdot \Bigl(\frac{1}{1 + (x - t)^2} \\
&\qquad - \frac{1}{1 + (x + t)^2}\Bigr)
\end{aligned}
$$
이다. $g$를 푸리에 변환해 되돌려도 되지만 길기만 하다. $a \ne b$이면 이 길이 막히고 전신 방정식의 (3)을 써야 한다.

에너지나 긴 시간을 물으면 변환 쪽을, 어디가 $0$인지를 물으면 원뿔을, 식을 물으면 먼저 더 간단한 방정식으로 바꿀 수 있는지를 본다.
:::
