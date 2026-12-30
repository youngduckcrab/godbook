---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[가우스 함수에 세 항을 곱한 것]
$\lambda, \mu, \nu \in \mathbb{C}$이고 $G$가 비어 있지 않은 영역이라 하자. $\operatorname{Mer}(G)$의 원소
$$
F = \Bigl(\lambda z^2 + \mu + \frac{\nu}{z^2}\Bigr)\exp(z^2)
$$
을 생각한다.

1. $F$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $\lambda = 2\mu + 4\nu$일 때임을 보이고, 그때의 원시함수를 하나 구하라.
2. $I$가 $0 \notin I$인 열린구간이라 하자. $\Bigl(2 - \dfrac{1}{x^2}\Bigr)\exp(x^2)$과 $\dfrac{1}{x^2}\exp(x^2)$으로 정한 함수 $I \to \mathbb{R}$의 원시함수 가운데 $I$ 위의 초등함수인 것이 있는가?
:::

:::solution
**1.** $f = \lambda z^2 + \mu + \dfrac{\nu}{z^2}$, $g = z^2$으로 둔다. [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 (2)에 의해, 물음은 $f = a' + 2za$인 $a \in \mathbb{C}(z)$가 있는가이다.

*조건이 성립하면 있다.* $a = \dfrac{\lambda}{2}z - \dfrac{\nu}{z}$이면
$$
\begin{aligned}
&a' + 2za \\
&= \frac{\lambda}{2} + \frac{\nu}{z^2} + \lambda z^2 - 2\nu
\end{aligned}
$$
이고, $\lambda = 2\mu + 4\nu$이면 $\dfrac{\lambda}{2} - 2\nu = \mu$이므로 이것은 $f$이다. 이때 원시함수는 $\Bigl(\dfrac{\lambda}{2}z - \dfrac{\nu}{z}\Bigr)\exp(z^2)$이다.

*거꾸로.* $f = a' + 2za$라 하자. $\alpha \ne 0$이면 $f$는 $\alpha$에서 극이 없으므로 같은 항목의 (4)에 의해 $a$도 $\alpha$에서 극이 없다. $a$가 $0$에서 극이 있고 그 위수가 $k \ge 1$이면 (4)의 (i)에 의해 $\operatorname{ord}_0(f) = -(k + 1)$이고, $\operatorname{ord}_0(f) \ge -2$이므로 $k = 1$이다. 따라서 어느 경우에나 $a = \dfrac{c}{z} + P$인 $c \in \mathbb{C}$와 $P \in \mathbb{C}[z]$가 있다. 넣으면
$$
P' + 2zP = \lambda z^2 + (\mu - 2c) + \frac{\nu + c}{z^2}
$$
이다. 왼쪽이 다항식이므로 $c = -\nu$이고
$$
P' + 2zP = \lambda z^2 + \mu + 2\nu
$$
이다. $P \ne 0$이면 $\deg(2zP) = \deg P + 1 > \deg P$이므로 왼쪽의 차수는 $\deg P + 1$이고, 이것이 $2$ 이하이므로 $\deg P \le 1$이다. $P = p_1z + p_0$으로 쓰면($P = 0$인 경우도 들어 있다) 왼쪽은 $2p_1z^2 + 2p_0z + p_1$이다. 계수를 비교하면 $2p_1 = \lambda$, $p_1 = \mu + 2\nu$이고, 따라서 $\lambda = 2\mu + 4\nu$이다.

**2.** 첫째는 $\lambda = 0$, $\mu = 2$, $\nu = -1$이고 $2\mu + 4\nu = 0 = \lambda$이다. 1의 $a = \dfrac{1}{z}$이 주는 $\dfrac{\exp(x^2)}{x}$은 $I$ 위의 초등함수이고 도함수는 $2\exp(x^2) - \dfrac{\exp(x^2)}{x^2}$이다. 따라서 있다.

둘째는 $\lambda = \mu = 0$, $\nu = 1$이고 $2\mu + 4\nu = 4 \ne \lambda$이므로 1에서 본 대로 $\dfrac{1}{z^2} = a' + 2za$인 $a \in \mathbb{C}(z)$가 없다. 유리함수와 지수의 곱의 적분의 (6)에 의해 초등함수인 원시함수가 없다.
:::

:::exercise[부분적분으로 옮기기]
$I$가 $\mathbb{R}$의 열린집합인 구간이고 $u, v : I \to \mathbb{R}$가 $I$ 위의 초등함수이면서 미분가능한 함수라 하자.

1. $uv'$이 $I$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $u'v$가 그럴 때임을 보여라.
2. 다음 함수가 그 구간 위의 초등함수인 원시함수를 갖는지 판정하라.
   - (가) $I$의 원소가 모두 $1$보다 클 때의 $\ln(\ln x)$
   - (나) $I$의 원소가 모두 양수일 때의 $\exp(x)\ln x$
   - (다) $I$의 원소가 모두 양수일 때의 $\dfrac{\arctan x}{x}$
:::

:::solution
**1.** $\Phi$가 $uv'$의 원시함수이고 초등함수라 하자. $\Psi = uv - \Phi$는 [[real-elementary-function|구간 위의 초등함수]]의 (2)의 (i)에 의해 초등함수이고, [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $\Psi' = (uv' + u'v) - uv' = u'v$이다. $u$와 $v$를 바꾸면 거꾸로도 성립한다.

**2.** 세 함수 모두 갖지 않는다.

(가) $u = \ln(\ln x)$, $v = x$로 둔다. $uv' = \ln(\ln x)$이고 $u'v = \dfrac{1}{x\ln x} \cdot x = \dfrac{1}{\ln x}$이다. $1 \notin I$이므로 [[logarithmic-integral-is-not-elementary|로그 적분은 초등함수가 아니다]]의 (3)에 의해 $\dfrac{1}{\ln x}$은 그런 원시함수를 갖지 않고, 1에 의해 $\ln(\ln x)$도 그렇다.

(나) $u = \ln x$, $v = \exp(x)$로 둔다. $uv' = \exp(x)\ln x$이고 $u'v = \dfrac{\exp(x)}{x}$이다. $0 \notin I$이므로 [[sine-integral-is-not-elementary|사인 적분은 초등함수가 아니다]]의 (2)에 의해 $\dfrac{\exp(x)}{x}$은 그런 원시함수를 갖지 않는다.

(다) $u = \arctan x$, $v = \ln x$로 둔다. $\arctan$는 구간 위의 초등함수의 (4)에 의해 초등함수이다. $uv' = \dfrac{\arctan x}{x}$이고 $u'v = \dfrac{\ln x}{x^2 + 1}$이다. 뒤의 함수가 초등함수인 원시함수를 갖는다고 하자. $\Omega$ 위에서 $\ell = \operatorname{Log}$, $K = \mathbb{C}(z)(\ell)$로 두면 [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (3)의 (iii)에 의해 $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(\Omega)$인 미분 부분체이다. $h = \dfrac{\ell}{z^2 + 1} \in K$는 양의 실수에서 $\dfrac{\ln x}{x^2 + 1}$와 값이 같으므로 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (4)에 의해 $K$에서 초등적으로 적분된다. [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 (1)에 의해 $h$는 $\Omega$의 어떤 영역에서 초등적인 원시함수를 갖는다. 그러면 [[elementary-integration-examples|초등적분의 예]]의 (1)에 의해 $\dfrac{1}{z^2 + 1}$의 $i$에서의 유수가 $0$이어야 한다. 그러나 그 유수는 $\dfrac{1}{2i}$이다. 모순이다. 따라서 $\dfrac{\ln x}{x^2 + 1}$과 $\dfrac{\arctan x}{x}$는 둘 다 초등함수인 원시함수를 갖지 않는다.
:::

:::exercise[제곱근 안의 변수를 바꾸기]
1. $I$가 원소가 모두 $1$보다 큰 열린구간이라 하자. $\sqrt{\ln x}$로 정한 함수 $I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아님을 보여라.
2. $I$가 원소가 모두 양수인 열린구간이라 하자. $\cos(\sqrt{x})$로 정한 함수 $I \to \mathbb{R}$는 $I$ 위의 초등함수인 원시함수를 갖는가?
:::

:::solution
**1.** $\Phi$가 $\sqrt{\ln x}$의 원시함수이고 $I$ 위의 초등함수라 하자.
$$
J = \{y \in \mathbb{R} : 0 < y,\ \exp(y^2) \in I\}
$$
로 둔다. $y > 0$에서 $\exp(y^2)$은 순증가이고 연속이므로 $J$는 열린집합이고, $J$의 두 원소 사이의 수는 모두 $J$에 속한다. $x \in I$이면 $\ln x > 0$이고 $y = \sqrt{\ln x}$는 $J$의 원소이며, 서로 다른 $x$는 서로 다른 $y$를 주므로 $J$는 열린집합인 구간이다.

$\Psi(y) = \Phi(\exp(y^2))$으로 정한 $\Psi : J \to \mathbb{R}$는 [[real-elementary-function|구간 위의 초등함수]]의 (2)의 (iii)에 의해 $J$ 위의 초등함수이다. [[chain-rule|연쇄 법칙]]의 (2)에 의해
$$
\begin{aligned}
\Psi'(y) &= \sqrt{\ln(\exp(y^2))} \cdot 2y\exp(y^2) \\
&= 2y^2\exp(y^2)
\end{aligned}
$$
이다($y > 0$이므로 $\sqrt{y^2} = y$이다). 그러면 $\dfrac{1}{2}\Psi$는 $y^2\exp(y^2)$의 원시함수이고 $J$ 위의 초등함수이다. 이것은 [[gaussian-has-no-elementary-antiderivative|가우스 함수의 원시함수는 초등함수가 아니다]]의 (3)($c = 1$, $m = 2$)에 어긋난다.

**2.** 갖는다. $\Phi(x) = 2\sqrt{x}\sin(\sqrt{x}) + 2\cos(\sqrt{x})$는 $I$ 위의 초등함수이다. $s(x) = \sqrt{x}$로 쓰면 $s'(x) = \dfrac{1}{2s(x)}$이고 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
\Phi' &= 2s'\sin s + 2ss'\cos s - 2s'\sin s \\
&= 2ss'\cos s = \cos s
\end{aligned}
$$
이다. $x = y^2$으로 바꾼 적분이 $2y\cos y$의 적분이어서 부분적분이 끝까지 가는 것이다. 1에서는 바꾼 적분이 $2y^2\exp(y^2)$이어서 그렇지 않았다.
:::

:::exercise[다항식을 곱한 가우스 함수를 수 하나로 판정하기]
$\mathbb{R}$-선형인 함수 $\Lambda : \mathbb{R}[X] \to \mathbb{R}$를 $\Lambda(1) = 1$, $\Lambda(X) = 0$이고 $k \ge 2$이면
$$
\Lambda(X^k) = \frac{k - 1}{2}\,\Lambda(X^{k-2})
$$
로 정한다. $P \in \mathbb{R}[X]$이고 $I$가 $\mathbb{R}$의 열린집합인 구간이라 하자.

1. $P(x)\exp(-x^2) = \bigl(Q(x)\exp(-x^2)\bigr)' + \Lambda(P)\exp(-x^2)$인 $Q \in \mathbb{R}[X]$가 있음을 보여라.
2. $P(x)\exp(-x^2)$으로 정한 함수 $I \to \mathbb{R}$가 $I$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $\Lambda(P) = 0$일 때임을 보여라.
3. $\bigl(x^4 + c\bigr)\exp(-x^2)$이 그런 원시함수를 갖는 실수 $c$를 구하고, 그때의 원시함수를 하나 구하라.
:::

:::solution
**1.** 양변은 $P$와 $Q$에 대하여 선형이므로 $P = X^k$일 때 보이면 충분하다. $k$에 대한 강한 귀납법을 쓴다. $k = 0$이면 $\Lambda(1) = 1$이고 $Q = 0$이다. $k = 1$이면 $\Lambda(X) = 0$이고 $Q = -\dfrac{1}{2}$이다. $\bigl(-\tfrac{1}{2}\exp(-x^2)\bigr)' = x\exp(-x^2)$이기 때문이다. $k \ge 2$이면
$$
\begin{aligned}
&\bigl(x^{k-1}\exp(-x^2)\bigr)' \\
&= \bigl((k - 1)x^{k-2} - 2x^k\bigr)\exp(-x^2)
\end{aligned}
$$
이므로
$$
\begin{aligned}
&x^k\exp(-x^2) \\
&= \Bigl(-\frac{x^{k-1}}{2}\exp(-x^2)\Bigr)' \\
&\quad + \frac{k - 1}{2}x^{k-2}\exp(-x^2)
\end{aligned}
$$
이다. 귀납 가정에 의해 $X^{k-2}$에 맞는 $Q_0$이 있고, $Q = -\dfrac{1}{2}X^{k-1} + \dfrac{k - 1}{2}Q_0$으로 두면 $\dfrac{k - 1}{2}\Lambda(X^{k-2}) = \Lambda(X^k)$이므로 등식이 성립한다.

**2.** $Q(x)\exp(-x^2)$은 $I$ 위의 초등함수이다. $\Lambda(P) = 0$이면 1에 의해 이것이 원시함수이다. 거꾸로 $\Phi$가 $P(x)\exp(-x^2)$의 원시함수이고 초등함수라 하자. $\Lambda(P) \ne 0$이면
$$
\frac{1}{\Lambda(P)}\bigl(\Phi(x) - Q(x)\exp(-x^2)\bigr)
$$
은 초등함수이고 $\exp(-x^2)$의 원시함수이다. 이것은 [[gaussian-has-no-elementary-antiderivative|가우스 함수의 원시함수는 초등함수가 아니다]]의 (3)에 어긋난다.

**3.** $\Lambda(X^2) = \dfrac{1}{2}$, $\Lambda(X^4) = \dfrac{3}{2} \cdot \dfrac{1}{2} = \dfrac{3}{4}$이므로 $\Lambda(X^4 + c) = \dfrac{3}{4} + c$이고 $c = -\dfrac{3}{4}$이다. 1의 $Q$는 $X^2$에 대해 $-\dfrac{1}{2}X$이고, $X^4$에 대해 $-\dfrac{1}{2}X^3 + \dfrac{3}{2} \cdot \bigl(-\tfrac{1}{2}X\bigr)$이며, 상수 $c$에 대해 $0$이다. 따라서
$$
-\Bigl(\frac{x^3}{2} + \frac{3x}{4}\Bigr)\exp(-x^2)
$$
이 원시함수이다. 미분하면 $\exp(-x^2)$의 계수가
$$
\begin{aligned}
&-\frac{3x^2}{2} - \frac{3}{4} + x^4 + \frac{3x^2}{2} \\
&= x^4 - \frac{3}{4}
\end{aligned}
$$
이다.
:::

:::exercise[사인 적분으로 쓰는 제곱의 적분]
$I$가 $0 \notin I$인 열린구간이고 $\varphi(x) = \Bigl(\dfrac{\sin x}{x}\Bigr)^2$으로 $\varphi : I \to \mathbb{R}$를 정한다.

1. $\varphi$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아님을 보여라.
2. $\operatorname{Si}$가 [[sine-integral-is-not-elementary|사인 적분은 초등함수가 아니다]]의 (3)의 사인 적분일 때, $\operatorname{Si}(2x)$와 초등함수로 $\varphi$의 원시함수를 하나 써라.
:::

:::solution
**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $(\sin x)^2 = \dfrac{1 - \cos(2x)}{2}$이므로
$$
\frac{\cos(2x)}{x^2} = \frac{1}{x^2} - 2\varphi(x)
$$
이다. $\Phi$가 $\varphi$의 원시함수이고 $I$ 위의 초등함수이면, $-\dfrac{1}{x} - 2\Phi(x)$는 $I$ 위의 초등함수이고 $\dfrac{\cos(2x)}{x^2}$의 원시함수이다. 이것은 사인 적분은 초등함수가 아니다의 (2)($c = 2$, $m = 2$)에 어긋난다.

**2.** 사인 적분은 초등함수가 아니다의 (3)에 의해 $x \ne 0$이면 $\operatorname{Si}'(x) = \dfrac{\sin x}{x}$이고, [[chain-rule|연쇄 법칙]]의 (2)에 의해 $\operatorname{Si}(2x)$의 도함수는 $2 \cdot \dfrac{\sin(2x)}{2x} = \dfrac{\sin(2x)}{x}$이다. 한편
$$
\begin{aligned}
&\Bigl(-\frac{(\sin x)^2}{x}\Bigr)' \\
&= \frac{(\sin x)^2}{x^2} - \frac{2\sin x\cos x}{x} \\
&= \varphi(x) - \frac{\sin(2x)}{x}
\end{aligned}
$$
이다. 따라서
$$
-\frac{(\sin x)^2}{x} + \operatorname{Si}(2x)
$$
가 $\varphi$의 원시함수이다.
:::

:::exercise[너비가 다른 가우스 함수의 합]
$N \ge 1$이 정수이고 $c_0, c_1, \dots, c_N$이 실수이며 $I$가 $\mathbb{R}$의 열린집합인 구간이라 하자.

1. $\varphi(x) = \displaystyle\sum_{n=0}^{N} c_n\exp(-nx^2)$으로 정한 $\varphi : I \to \mathbb{R}$가 $I$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $c_1 = \cdots = c_N = 0$일 때임을 보여라.
2. $\displaystyle\sum_{n=0}^{N} c_n\exp(-nx)$이면 어떠한가?
:::

:::solution
**1.** $c_1 = \cdots = c_N = 0$이면 $\varphi$는 상수함수 $c_0$이고 $c_0x$가 원시함수이다.

거꾸로 $\varphi$가 $I$ 위의 초등함수인 원시함수를 갖는다고 하자. $g = -z^2$으로 두고 $\operatorname{Mer}(\mathbb{C})$에서 $K = \mathbb{C}(z)(\exp \circ g)$로 둔다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (2)의 (iii)에 의해 $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(\mathbb{C})$인 미분 부분체이다. $n \ge 0$이면 $\exp \circ (ng) = (\exp \circ g)^n$이므로
$$
F = \sum_{n=0}^{N} c_n \cdot \bigl(\exp \circ (ng)\bigr) \in K
$$
이고, 실수 $x \in I$에서 $F$의 값은 $\varphi(x)$이다. [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (4)에 의해 $F$는 $K$에서 초등적으로 적분되고, [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 (1)에 의해 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. [[sums-of-exponentials-with-elementary-integrals|지수의 합의 초등적분]]의 (2)를 ($n < 0$인 항의 계수를 $0$으로 두고) 쓰면, $1 \le n \le N$인 모든 $n$에서 $c_n\exp(-nz^2)$이 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. $c_n \ne 0$이면 $c_n$으로 나누어 $\exp(-nz^2)$도 그런데, 이것은 [[gaussian-has-no-elementary-antiderivative|가우스 함수의 원시함수는 초등함수가 아니다]]의 (2)에서 $c = -n$, $m = 0$인 경우에 어긋난다. 따라서 $c_n = 0$이다.

**2.** 언제나 갖는다. $c_0x - \displaystyle\sum_{n=1}^{N} \frac{c_n}{n}\exp(-nx)$가 원시함수이고 초등함수이다. 1의 결론은 지수가 $x$의 이차식이라는 데서 온다.
:::

:::exercise[x 의 x 제곱에 로그의 일차식을 곱하면]
$G$, $\ell$은 [[integral-of-x-to-the-x|x 의 x 제곱의 적분]]의 것이고 $c = 1$, 곧 $E = \exp \circ (z\ell)$이라 하자. $p, q \in \mathbb{C}(z)$라 하자.

1. $(p + q\ell)E$가 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $p = q' + q$일 때임을 보이고, 그때의 원시함수를 하나 구하라.
2. $q \ne 0$이면 $q\ell E$는 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않음을 보여라.
3. 양의 실수 $x$에서 $x^x\Bigl(\dfrac{1}{x} - \dfrac{1}{x^2} + \dfrac{\ln x}{x}\Bigr)$의 원시함수를 하나 구하라.
:::

:::solution
**1.** $f = p + q\ell$로 두면 $f \in \mathbb{C}(z)[\ell]$이다. x 의 x 제곱의 적분의 (2)에 의해 물음은 $f = a' + (1 + \ell)a$인 $a \in K_1 = \mathbb{C}(z)(\ell)$이 있는가이다.

$p = q' + q$이면 $a = q$가 그렇다. $q' + (1 + \ell)q = (q' + q) + q\ell = f$이기 때문이다. 이때 $qE$가 원시함수이다.

거꾸로 그런 $a$가 있다고 하자. $f = 0$이면 $\ell$이 $\mathbb{C}(z)$ 위에서 초월적이므로 $p = q = 0$이고 $p = q' + q$이다. $f \ne 0$이면 같은 항목의 (3)에 의해 $a \in \mathbb{C}(z)[\ell]$, $a \ne 0$이고 $\deg a = \deg f - 1$이다. $\deg f \le 1$이고 $\deg a \ge 0$이므로 $\deg f = 1$, $\deg a = 0$이고 $a \in \mathbb{C}(z)$이다. 그러면
$$
p + q\ell = (a' + a) + a\ell
$$
이고, $\ell$이 $\mathbb{C}(z)$ 위에서 초월적이므로 계수를 비교하면 $a = q$, $p = a' + a = q' + q$이다.

**2.** $p = 0$인 경우이다. 초등적인 원시함수를 가지면 1에 의해 $q' + q = 0$이고, $q \ne 0$이므로 $\dfrac{q'}{q} = -1 = (-z)'$이다. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (1)에 의해 $-z$가 상수가 되어 모순이다.

**3.** $q = \dfrac{1}{z}$이면 $q' + q = \dfrac{1}{z} - \dfrac{1}{z^2}$이므로 1의 조건이 맞고, 원시함수는 $\dfrac{x^x}{x}$이다. $x^x = \exp(x\ln x)$의 도함수가 $x^x(1 + \ln x)$이므로 직접 미분하면
$$
\begin{aligned}
&\Bigl(\frac{1}{x} \cdot x^x\Bigr)' \\
&= -\frac{1}{x^2}x^x + \frac{1}{x}(1 + \ln x)x^x
\end{aligned}
$$
이고, 이것은 주어진 함수이다.
:::
