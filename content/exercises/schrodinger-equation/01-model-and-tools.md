---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[제자리에서 도는 흐름]
$n = 2$이고 $V(x) = \frac12\lVert x \rVert^2$이다. $\varphi(x) = (x_1 + ix_2)e^{-\lVert x \rVert^2/2}$이라 하자.

1. $u(x, t) = e^{-iEt}\varphi(x)$가 정상상태가 되는 $E$를 구하라.
2. 확률밀도와 확률흐름을 구하라. 확률밀도는 시각에 따라 변하지 않는데 확률은 흐르고 있는가?
3. 원점을 중심으로 하는 반지름 $\rho > 0$인 원 위에서 $\mathfrak{j}_u/|u|^2$의 길이를 구하라. 이것을 속도로 보면 한 바퀴를 도는 데 걸리는 시간은 얼마인가?
4. $\overline{\varphi}$로 만든 정상상태와 견주어, 확률밀도만 재어서 둘을 가릴 수 있는지 답하라. $\varphi$를 실수값인 정상상태의 모양으로 바꾸면 흐름은 어떻게 되는가?
:::

:::solution
**1.** $p = x_1 + ix_2$, $g = e^{-\lVert x \rVert^2/2}$으로 쓴다. $\operatorname{lap} p = 0$, $\operatorname{grad} g = -g\,x$, $\operatorname{lap} g = (\lVert x \rVert^2 - 2)g$이고 $x_1\partial_1p + x_2\partial_2p = p$이므로
$$
\begin{aligned}
\operatorname{lap}\varphi &= p\operatorname{lap} g - 2pg \\
&= (\lVert x \rVert^2 - 4)\varphi
\end{aligned}
$$
이다. 따라서 $-\frac12\operatorname{lap}\varphi + V\varphi = 2\varphi$이고, [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 (4)의 (i)에 의해 $E = 2$이다. $\varphi$가 영함수가 아니므로 다른 $E$는 안 된다.

**2.** $|u|^2 = \lVert x \rVert^2e^{-\lVert x \rVert^2}$이다. $\operatorname{grad}\varphi = (1, i)g - \varphi\,x$이고 $\overline{\varphi}\varphi\,x$는 실수이므로
$$
\begin{aligned}
\mathfrak{j}_u &= \operatorname{Im}\bigl((x_1 - ix_2)(1, i)\bigr)g^2 \\
&= e^{-\lVert x \rVert^2}(-x_2, x_1)
\end{aligned}
$$
이다. 원점 밖에서 $0$이 아니므로 확률은 흐르고 있다. 그런데
$$
\operatorname{div}\mathfrak{j}_u = e^{-\lVert x \rVert^2}(2x_1x_2 - 2x_1x_2) = 0
$$
이다. 어느 곳이나 들어오는 만큼 나가므로 확률밀도가 변하지 않는다. 같은 항목의 (2)와 맞는다.

**3.** $\mathfrak{j}_u/|u|^2 = \lVert x \rVert^{-2}(-x_2, x_1)$이고 길이는 $1/\rho$이다. 방향은 원에 접하고 시계 반대 방향이다. 둘레 $2\pi\rho$를 도는 데 $2\pi\rho^2$이 걸린다. 길이와 둘레의 곱은 $\rho$에 상관없이 $2\pi$이다.

**4.** $V$가 실수값이므로 $\overline{\varphi}$도 $E = 2$인 정상상태를 준다. 확률밀도는 똑같고, 흐름은 부호가 바뀌어 시계 방향으로 돈다. 그래서 확률밀도만 재어서는 둘을 가릴 수 없다. 모양이 실수값이면 $\overline{\varphi}\operatorname{grad}\varphi$가 실수이므로 흐름은 $0$이다. 확률밀도가 멈추어 있다는 것만으로 흐름이 없다고 말할 수는 없다.
:::

:::exercise[벽의 조건이 확률을 지키는가]
$I$는 열린구간이고 $G \subseteq \mathbb{R}^2$은 $[0, 1] \times I$를 포함하는 열린집합이다. $V : G \to \mathbb{R}$이고 $u$는 $G$에서 퍼텐셜이 $V$인 슈뢰딩거 방정식의 해이다($n = 1$). $P(t) = \int_0^1|u(x, t)|^2dx$라 하자.

1. $P'(t) = \mathfrak{j}_u(0, t) - \mathfrak{j}_u(1, t)$를 보여라.
2. 실수 $\alpha$, $\beta$가 있어 모든 $t \in I$에서 $\partial_1u(0, t) = \alpha u(0, t)$이고 $\partial_1u(1, t) = \beta u(1, t)$이면 $P$는 상수임을 보여라.
3. $k > 0$이고 모든 $t \in I$에서 $u(0, t) = 0$, $\partial_1u(1, t) = ik\,u(1, t)$이면 $P$는 어떻게 변하는가? 오른쪽 끝의 조건은 무엇을 나타내는가?
:::

:::solution
**1.** [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 (2)에서 $V$가 실수값이므로 $\partial_t|u|^2 = -\partial_1\mathfrak{j}_u$이다. 이 함수는 $[0, 1] \times I$에서 연속이므로, $I$에 포함되는 닫힌 유계 구간 $K$마다 $[0, 1] \times K$에서 유계이다. 그래서 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)를 $(0, 1)$ 위의 적분에 쓸 수 있고
$$
\begin{aligned}
P'(t) &= \int_0^1\partial_t|u(x, t)|^2dx \\
&= -\int_0^1\partial_1\mathfrak{j}_u(x, t)\,dx \\
&= \mathfrak{j}_u(0, t) - \mathfrak{j}_u(1, t)
\end{aligned}
$$
이다.

**2.** $\mathfrak{j}_u(0, t) = \operatorname{Im}(\alpha|u(0, t)|^2)$이고 $\alpha$가 실수이므로 $0$이다. 오른쪽 끝도 같다. 1에 의해 $P' = 0$이다. $\alpha = \beta = 0$이면 벽에서 기울기가 $0$인 조건이다. 값이 $0$인 조건에서도 $\mathfrak{j}_u = \operatorname{Im}(\overline{u}\,\partial_1u) = 0$이므로 결론은 같다.

**3.** $\mathfrak{j}_u(0, t) = 0$이고 $\mathfrak{j}_u(1, t) = \operatorname{Im}(ik|u(1, t)|^2) = k|u(1, t)|^2$이므로
$$
P'(t) = -k|u(1, t)|^2 \le 0
$$
이다. $P$는 늘지 않고, $u(1, t) \ne 0$인 시각에는 줄고 있다. 오른쪽 끝에서 $u$가 $e^{ikx}$처럼 행동하게 하는 조건이므로, 확률이 오른쪽으로 빠져나가기만 하는 끝이다. $P$가 상수가 되려면 벽의 비례상수가 실수이면 된다.
:::

:::exercise[한 번 곱할 수는 있으나 두 번은 안 되는 상태]
$n = 1$이고 $f(x) = \dfrac{1}{1 + x^2}$, $u = Jf$이다.

1. $xu$는 $\mathbf{L}^2$에 있고 $x^2u$는 없음을 보여라.
2. $u$에 $e^{-itx}$를 곱한 것과 $e^{-itx^2}$을 곱한 것을 차례로 $u_1(t)$, $u_2(t)$라 하자. 둘은 $t$의 함수로서 $\mathbf{L}^2$의 노름으로 연속인가? 미분가능한 시각이 있는가?
3. $\mathbf{F}u$를 계산하지 않고, $\mathsf{D}_1\mathbf{F}u$는 있으나 $\mathsf{D}_1\mathsf{D}_1\mathbf{F}u$는 없음을 보여라. 그다음 $\mathbf{F}u$가 $w(\xi) = \pi e^{-2\pi|\xi|}$으로 주어지는 것을 확인하고 두 결과를 견주어라.
:::

:::solution
**1.** [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (ii)에 의해 함수의 적분만 보면 된다. $x^2f(x)^2 \le \frac{1}{1 + x^2}$이므로 $\int|xf|^2 < \infty$이다. $|x| \ge 1$이면 $x^2f(x) \ge \frac12$이므로 $\int|x^2f|^2 = \infty$이다.

**2.** 같은 항목의 (6)을 $g(x) = x$와 $g(x) = x^2$에 쓴다. (6)의 (i)에 의해 둘 다 연속이다. $xu$가 $\mathbf{L}^2$에 있으므로 (6)의 (iii)에 의해 $u_1$은 모든 시각에 미분가능하고 미분계수는 $-ixu_1(t)$이다.

$u_2$는 어느 시각에도 미분가능하지 않다. 시각 $t$에 미분가능하다고 하자. $\frac1\eta(u_2(t + \eta) - u_2(t))$에 유니터리 작용소 $\mathsf{M}_{\exp(itx^2)}$을 쓰면 $\frac1\eta(u_2(\eta) - u)$이므로 이것도 수렴한다. 그러면 (6)의 (ii)에 의해 $x^2u$가 $\mathbf{L}^2$에 있어야 하는데 1에 어긋난다.

**3.** [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (3)의 (ii)에 의해 $\mathsf{D}_1\mathbf{F}u$가 있고 $\mathbf{F}(-2\pi i\,xu)$와 같다. 같은 사실을 $-2\pi i\,xu$에 쓰면, $\mathsf{D}_1\mathsf{D}_1\mathbf{F}u$가 있는 것은 정확히 $x(xu)$가 $\mathbf{L}^2$에 있을 때이다. 곱하기 항목의 (2)의 (v)에 의해 이것은 $x^2u$가 $\mathbf{L}^2$에 있다는 말이므로 거짓이다.

$w$는 절대적분가능하고 제곱적분가능하며
$$
\begin{aligned}
&\int_{\mathbb{R}} w(\xi)e^{2\pi ix\xi}\,d\xi \\
&\ = 2\pi\int_0^\infty e^{-2\pi\xi}\cos(2\pi x\xi)\,d\xi \\
&\ = 2\pi\cdot\frac{2\pi}{4\pi^2 + 4\pi^2x^2} = f(x)
\end{aligned}
$$
이다. 푸리에 변환 항목의 (2)의 (iii)에 의해 $\mathbf{F}^{-1}(Jw) = Jf$, 곧 $\mathbf{F}u = Jw$이다. $w$는 $\xi = 0$에서 꺾여 있다. 그래서 한 번은 약하게 미분되지만, 그 도함수가 $0$에서 뛰므로 두 번은 안 된다. $f$가 멀리서 $x^{-2}$의 크기로만 줄어드는 것이 변환에서는 꺾인 점으로 나타난다.
:::

:::exercise[꺾인 함수는 몇 번 미분되는가]
$n = 1$이고 $f(x) = \max(1 - |x|, 0)$, $u = Jf$이다.

1. $\mathsf{F}f(\xi) = \dfrac{\sin^2(\pi\xi)}{\pi^2\xi^2}$임을 보여라($\xi = 0$에서는 $1$).
2. $s \ge 0$일 때 $u \in \mathbf{H}^s(\mathbb{R}; \mathbb{C})$인 것은 정확히 $s < \frac32$일 때임을 보여라.
3. $\lVert u \rVert$와 $\lVert \mathsf{D}_1u \rVert$를 구하라. $|f(0)|$을 이 두 수로 누르는 부등식이 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (5)의 (i)과 [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (1)에 하나씩 있다. 어느 쪽이 더 좋은 한계를 주는가?
:::

:::solution
**1.** $f$가 짝함수이므로 $\xi \ne 0$에서 부분적분하면
$$
\begin{aligned}
\mathsf{F}f(\xi) &= 2\int_0^1(1 - x)\cos(2\pi x\xi)\,dx \\
&= \frac{1 - \cos(2\pi\xi)}{2\pi^2\xi^2} = \frac{\sin^2(\pi\xi)}{\pi^2\xi^2}
\end{aligned}
$$
이다. $\xi = 0$에서는 넓이 $1$이다.

**2.** $f$는 절대적분가능하고 제곱적분가능하므로 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (2)의 (i)에 의해 $\mathbf{F}u = J(\mathsf{F}f)$이다. [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (ii)에 의해 $u \in \mathbf{H}^s$인 것은 정확히
$$
\int_{\mathbb{R}}(1 + 4\pi^2\xi^2)^s\,\frac{\sin^4(\pi\xi)}{\pi^4\xi^4}\,d\xi < \infty
$$
일 때이다. 피적분함수는 연속이므로 $|\xi| \ge 1$인 곳만 보면 된다. 거기서 $1 + 4\pi^2\xi^2 \le 49\xi^2$이므로 피적분함수는 $|\xi|^{2s - 4}$의 상수배 이하이고, $s < \frac32$이면 적분이 유한하다.

$s \ge \frac32$라 하자. 자연수 $k$마다 $[k + \frac14, k + \frac34]$에서 $\sin^4(\pi\xi) \ge \frac14$이고 $(1 + 4\pi^2\xi^2)^s \ge (2\pi\xi)^3$이므로, 이 구간의 적분은
$$
\int_{k + 1/4}^{k + 3/4}\frac{2}{\pi\xi}\,d\xi \ge \frac{1}{\pi(k + 1)}
$$
이상이다. $k$에 대하여 더하면 발산한다. 그래서 $u$는 $\mathbf{H}^1$에는 들지만 $\mathbf{H}^{3/2}$에는 들지 않는다.

**3.** $\lVert u \rVert^2 = 2\int_0^1(1 - x)^2dx = \frac23$이다. $h(x) = -1$ $(0 < x < 1)$, $h(x) = 1$ $(-1 < x < 0)$, 그 밖에서 $0$이라 하면, $[-1, 0]$과 $[0, 1]$에서 저마다 부분적분하여 모든 $\varphi \in C_c^\infty(\mathbb{R})$에서 $\int f\varphi' = -\int h\varphi$를 얻는다. [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (i)에 의해 $\mathsf{D}_1u = Jh$이고 $\lVert \mathsf{D}_1u \rVert^2 = 2$이다. 따라서
$$
\lVert u \rVert\,\lVert \mathsf{D}_1u \rVert = \frac{2}{\sqrt3}
$$
이다.

푸리에 변환에서 나온 부등식은 $|f(0)| \le \frac{2}{\sqrt\pi}(\frac{2}{\sqrt3})^{1/2} \approx 1.213$을 준다. 뒤의 부등식은 $C_c^1$의 함수에 대한 것이므로 극한으로 옮긴다. 복소수값 𝐋² 항목의 (5)의 (ii)에 의해 $\mathbf{H}^1$에서 $J\varphi_m$이 $u$로 가는 $\varphi_m \in C_c^\infty(\mathbb{R}; \mathbb{C})$가 있고, 소볼레프 공간 항목의 (4)의 (i)에 의해 $\varphi_m(0)$은 $f(0)$으로 간다. 그래서
$$
|f(0)|^2 \le \lVert u \rVert\,\lVert \mathsf{D}_1u \rVert
$$
이고 $|f(0)| \le 1.075$이다. 참값은 $1$이므로 뒤의 것이 더 좋다. 앞의 것은 (5)의 한 경우이고, (5)는 상수가 큰 대신 다른 차원과 차수에서도 쓸 수 있다.
:::

:::exercise[어느 대칭을 쓸 것인가]
$z = 1 + it$이고 $z^{-1/2}$은 실수부가 양수인 제곱근이다. $v(x, t) = z^{-1/2}e^{-x^2/(2z)}$은 $n = 1$인 자유 슈뢰딩거 방정식의 해이고 $v(x, 0) = e^{-x^2/2}$이다(미분하면 바로 확인된다). [[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]에서 알맞은 것을 골라 $v$에서 다음 해를 만들어라. $F > 0$이다.

1. $V = 0$이고 처음값이 $e^{-2x^2 + 3ix}$인 해
2. $V(x, t) = 3\cos t$이고 처음값이 $e^{-x^2/2}$인 해
3. $V(x, t) = -Fx\cos t$이고 처음값이 $e^{-x^2/2}$인 해. 힘을 $F\sin t$로 바꾸면 확률밀도의 가운데는 오랜 뒤에 어떻게 움직이는가?
4. $V = 0$이고 시각 $1$의 값이 $e^{-x^2/2}$인 해. 시각 $0$에서 $1$까지 확률밀도는 퍼지는가, 모이는가?
:::

:::solution
**1.** 크기 바꾸기와 갈릴레이 변환을 쓴다. (3)에서 $\lambda = \frac12$로 두면 $v(2x, 4t)$는 처음값이 $e^{-2x^2}$인 해이다. 여기에 (2)를 속도 $3$으로 쓰면
$$
\begin{aligned}
w(x, t) &= e^{i(3x - 9t/2)} \\
&\quad \cdot v\bigl(2(x - 3t), 4t\bigr)
\end{aligned}
$$
이고 $w(x, 0) = e^{3ix - 2x^2}$이다.

**2.** 퍼텐셜이 자리에 상관없으므로 게이지 변환이면 된다. (5)에서 $\theta'(t) = 3\cos t$, $\theta(0) = 0$인 $\theta = 3\sin t$를 쓰면 $w = e^{-3i\sin t}v(x, t)$이다. 확률밀도는 자유 입자의 것과 같다.

**3.** 힘이 자리에 상관없이 고르므로 가속하는 좌표계를 쓴다. (6)에서 $q'' = F\cos t$이고 처음값을 바꾸지 않으려면 $q(0) = q'(0) = 0$, $\theta(0) = 0$이어야 한다. 그래서
$$
\begin{gathered}
q = F(1 - \cos t), \quad q' = F\sin t, \\
\theta = \frac12\int_0^tF^2\sin^2s\,ds \\
= F^2\Bigl(\frac t4 - \frac{\sin 2t}{8}\Bigr)
\end{gathered}
$$
이고 $w = e^{i(q'x - \theta)}v(x - q, t)$이다. 확률밀도의 가운데 $q(t)$는 $0$과 $2F$ 사이를 오간다.

힘이 $F\sin t$이면 같은 처음 조건에서 $q = F(t - \sin t)$이다. 평균 속도 $F$로 한없이 멀어진다. 두 힘은 한 주기의 평균이 모두 $0$이고 시작하는 때만 다르다. 뒤의 힘은 처음 반 주기 동안 한쪽으로만 밀어 속도 $F(1 - \cos t)$가 음수가 되지 않는다.

**4.** 시각을 옮긴다. (1)에서 $b = -1$로 두면 $w(x, t) = v(x, t - 1)$이 답이다. $|v(x, t)|^2 = |z|^{-1}e^{-x^2/|z|^2}$이므로
$$
\begin{gathered}
|w(x, t)|^2 = \frac{1}{m(t)}e^{-x^2/m(t)^2}, \\
m(t) = \sqrt{1 + (t - 1)^2}
\end{gathered}
$$
이다. $m$은 $\sqrt2$에서 $1$로 줄므로 시각 $1$까지 모이고, 그 뒤에는 퍼진다. 처음값은 $v(x, -1) = \overline{v(x, 1)}$이다. (4)의 시간 반전에 따르면, 퍼진 모양의 켤레에서 출발하면 퍼진 길을 거꾸로 간다.
:::

:::exercise[자주 들여다보면 변하지 않는가]
$H$는 복소 힐베르트 공간, $U$는 $H$의 유니터리 군, $A$는 그 생성작용소이다. $x \in D(A)$이고 $\lVert x \rVert = 1$이며
$$
\eta = \langle Ax, x \rangle, \quad \varepsilon = \lVert Ax - \eta x \rVert
$$
라 하자. 상태가 $x$인지를 시각 $\frac tm, \frac{2t}{m}, \dots, t$에 차례로 확인한다. 확인할 때마다 그렇다는 답이 나올 확률은 $|\langle U(\frac tm)x, x \rangle|^2$이고, 그 답이 나오면 상태는 다시 $x$라고 하자. 그러면 $m$번 모두 그렇다는 답이 나올 확률은
$$
p_m = \Bigl|\bigl\langle U\bigl(\tfrac tm\bigr)x, x \bigr\rangle\Bigr|^{2m}
$$
이다.

1. 모든 실수 $t$에서 $\lVert U(t)x - e^{-i\eta t}x \rVert \le |t|\varepsilon$임을 보여라.
2. $|\langle U(t)x, x \rangle| \ge 1 - \frac12\varepsilon^2t^2$을 보여라.
3. $t$를 고정하고 $m$을 키우면 $p_m$이 $1$로 수렴함을 보여라.
4. $H = \mathbf{L}^2(\mathbb{R}; \mathbb{C})$, $U(t) = \mathsf{M}_{\exp(-itx)}$이고 $x$ 대신 $f(y) = (\pi(1 + y^2))^{-1/2}$이 주는 원소에서 출발하면 모든 $m$에서 $p_m = e^{-2|t|}$임을 보여라. 3의 어느 가정이 깨졌는가?
:::

:::solution
**1.** [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (2)의 (i)에 의해 $\eta$는 실수이다. $y(t) = e^{i\eta t}U(t)x$로 두자. 같은 항목의 (1)의 (iii)에 의해 $y$는 C¹이고
$$
y'(t) = -ie^{i\eta t}U(t)(Ax - \eta x)
$$
이므로 $\lVert y'(t) \rVert = \varepsilon$이다. $t > 0$이면 [[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]의 (3)의 (ii)와 (2)의 (ii)에 의해
$$
\lVert y(t) - x \rVert = \Bigl\lVert \int_0^ty' \Bigr\rVert \le t\varepsilon
$$
이다. $t < 0$이면 $[t, 0]$에서 적분하고, $t = 0$이면 양쪽이 $0$이다. $y(t) - x$에 절댓값이 $1$인 $e^{-i\eta t}$를 곱하면 구하는 부등식이다.

**2.** $a = U(t)x$와 $b = e^{-i\eta t}x$는 단위벡터이므로 $\lVert a - b \rVert^2 = 2 - 2\operatorname{Re}\langle a, b \rangle$이다. 1에서
$$
\begin{aligned}
|\langle U(t)x, x \rangle| &= |\langle a, b \rangle| \ge \operatorname{Re}\langle a, b \rangle \\
&\ge 1 - \tfrac12\varepsilon^2t^2
\end{aligned}
$$
이다.

**3.** $m$이 커서 $\frac{\varepsilon^2t^2}{2m^2} < 1$이라 하자. 2와 [[bernoulli-inequality|베르누이 부등식]]에 의해
$$
\begin{aligned}
1 \ge p_m &\ge \Bigl(1 - \frac{\varepsilon^2t^2}{2m^2}\Bigr)^{2m} \\
&\ge 1 - \frac{\varepsilon^2t^2}{m}
\end{aligned}
$$
이다. 오른쪽은 $1$로 간다. 짧은 시간에 상태가 바뀔 확률은 시간의 제곱의 크기이므로, 시간을 $m$으로 나누어 $m$번 더해도 $\frac1m$의 크기밖에 되지 않는다.

**4.** $f$가 주는 원소의 노름은 $1$이다. $w(\xi) = \pi e^{-2\pi|\xi|}$이라 하자. 셋째 문제의 계산과 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (2)의 (i), (iii)에 의해 $\frac{1}{1 + y^2}$의 푸리에 변환과 $w$는 같은 원소를 준다. [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (1)에 의해 앞의 것도 연속이므로 둘은 모든 점에서 같다. $\xi = \frac{t}{2\pi}$에서 읽으면
$$
\begin{aligned}
\langle U(t)Jf, Jf \rangle &= \int_{\mathbb{R}}\frac{e^{-ity}}{\pi(1 + y^2)}\,dy \\
&= e^{-|t|}
\end{aligned}
$$
이다. 따라서 $p_m = (e^{-|t|/m})^{2m} = e^{-2|t|}$이고, 아무리 자주 확인해도 달라지지 않는다.

깨진 것은 출발하는 벡터가 $D(A)$에 든다는 가정이다. 유니터리 군 항목의 (6)의 (ii)에 의해 여기서 $A$는 $y$를 곱하는 작용소인데, $|yf(y)|^2$은 멀리서 $\frac1\pi$로 가므로 적분이 유한하지 않다. 짧은 시간의 감소가 $t^2$이 아니라 $|t|$의 크기로 일어난다.
:::
