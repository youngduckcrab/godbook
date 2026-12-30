---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[지수가 무리수인 거듭제곱의 탑]
$\Omega$와 $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이고, $\Omega$ 위에서
$$
\begin{aligned}
h &= \exp \circ (\sqrt{2}\operatorname{Log}), \\
s &= \exp \circ \bigl(\tfrac{1}{2}\operatorname{Log}\bigr)
\end{aligned}
$$
로 둔다.

1. $\dfrac{h'}{h} = \dfrac{\sqrt{2}}{z}$임을 보이고, $h$를 원소로 갖는 체로 가는 $\mathbb{C}(z)$의 초등 확대의 탑을 하나 적어라.
2. $(\operatorname{Log}^2 \cdot h)'$을 $\operatorname{Log}$와 $h$와 $z$로 나타내라.
3. $\dfrac{h'}{h} = u'$인 $u \in \mathbb{C}(z)$가 없고 $\dfrac{s'}{s} = u'$인 $u \in \mathbb{C}(z)$도 없음을 보여라. $s$를 원소로 갖는 체로는 한 층의 탑으로 갈 수 있는가?
:::

:::solution
**1.** 주 로그의 (2)에 의해 $\operatorname{Log}' = \dfrac{1}{z}$이고, $\exp' = \exp$와 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 $h' = \dfrac{\sqrt{2}}{z}h$이다. $\exp$는 값 $0$을 갖지 않으므로 $h \ne 0$이고 $\dfrac{h'}{h} = \dfrac{\sqrt{2}}{z}$이다.

$K_0 = \mathbb{C}(z)$, $K_1 = K_0(\operatorname{Log})$, $K_2 = K_1(h)$로 둔다. $\operatorname{Log}' = \dfrac{z'}{z}$이고 $z \in K_0$은 $0$이 아니므로 첫 층은 [[elementary-function-on-a-region|영역 위의 초등함수]]의 (나)이다. $\sqrt{2}\operatorname{Log} \in K_1$이고 $\dfrac{h'}{h} = (\sqrt{2}\operatorname{Log})'$이므로 둘째 층은 (다)이다. 같은 항목의 (5)의 (i)에 의해 $K_2$는 $\operatorname{Mer}(\Omega)$의 미분 부분체이고 $\mathbb{C}(z)$의 초등 확대이다.

**2.** 곱의 법칙에 의해
$$
\begin{aligned}
&(\operatorname{Log}^2 \cdot h)' \\
&= \frac{2\operatorname{Log}}{z}\,h + \operatorname{Log}^2 \cdot \frac{\sqrt{2}}{z}\,h \\
&= \frac{2\operatorname{Log} + \sqrt{2}\operatorname{Log}^2}{z}\,h
\end{aligned}
$$
이다.

**3.** 1과 같은 계산으로 $\dfrac{s'}{s} = \dfrac{1}{2z}$이다. $u \in \mathbb{C}(z)$이면 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)에 의해 $\operatorname{res}_0(u') = 0$이다. 그런데 $\dfrac{\sqrt{2}}{z}$와 $\dfrac{1}{2z}$의 $0$에서의 유수는 $\sqrt{2}$와 $\dfrac{1}{2}$로 $0$이 아니다. 따라서 어느 쪽에도 그런 $u$가 없다. 곧 $h$와 $s$를 $\mathbb{C}(z)$에 (다)로 바로 붙일 수는 없다.

그러나 $s$는 다른 방법으로 한 층에 붙일 수 있다. $\exp$의 덧셈 법칙에 의해 $s^2 = \exp \circ \operatorname{Log} = z$이므로([[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (4)의 (i)) $s$는 $\mathbb{C}(z)$ 위에서 대수적이고, $\mathbb{C}(z) \subseteq \mathbb{C}(z)(s)$가 (가)의 한 층이다.
:::

:::exercise[구간 위의 초등함수는 체를 이루지 않는다]
$f : \mathbb{R} \to \mathbb{R}$를 $x \ge 0$이면 $f(x) = x^2$, $x < 0$이면 $f(x) = 0$으로 정한다.

1. $f$가 $\mathbb{R}$ 위의 초등함수이고 미분가능하며, $f'$도 $\mathbb{R}$ 위의 초등함수임을 보여라.
2. $\mathbb{R}$ 위의 서로 다른 두 초등함수가 어떤 열린구간의 모든 점에서 같을 수 있음을 보여라.
3. 영함수가 아닌 $\mathbb{R}$ 위의 두 초등함수의 곱이 영함수일 수 있음을 보여라. $G$가 비어 있지 않은 영역일 때 $\operatorname{Elem}(G)$에서도 그럴 수 있는가?
:::

:::solution
**1.** 모든 실수 $x$에서
$$
f(x) = \frac{x^2 + x|x|}{2}
$$
이다. $x \ge 0$이면 오른쪽이 $\dfrac{x^2 + x^2}{2}$이고 $x < 0$이면 $\dfrac{x^2 - x^2}{2}$이기 때문이다. [[real-elementary-function|구간 위의 초등함수]]의 (2)의 (i)에 의해 $|x|$는 초등함수이고, 합과 곱도 그러므로 $f$는 $\mathbb{R}$ 위의 초등함수이다.

$k(x) = x|x|$라 하자. $c \ne 0$이면 [[derivative|미분계수와 도함수]]의 (3)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $k$는 $c$에서 미분가능하고, $c > 0$이면 $k'(c) = c + |c| = 2|c|$, $c < 0$이면 $k'(c) = -c + |c| = 2|c|$이다. $0$에서의 차분몫은 $\dfrac{k(x)}{x} = |x|$이고 $x \to 0$일 때 $0$으로 수렴하므로 $k'(0) = 0 = 2|0|$이다. 따라서 $f$는 미분가능하고
$$
f'(x) = \frac{2x + 2|x|}{2} = x + |x|
$$
이다. 이것도 초등함수이다.

**2.** $f$와 $x^2$은 $\mathbb{R}$ 위의 초등함수이고 열린구간 $(0, 1)$의 모든 점에서 같다. 그러나 $f(-1) = 0 \ne 1 = (-1)^2$이므로 다른 함수이다.

**3.** $g(x) = |x| + x$, $h(x) = |x| - x$는 $\mathbb{R}$ 위의 초등함수이고 $g(1) = 2$, $h(-1) = 2$이므로 영함수가 아니다. 그러나 [[absolute-value|절댓값]]의 (5)에 의해 $g(x)h(x) = |x|^2 - x^2 = 0$이다.

$\operatorname{Elem}(G)$에서는 그럴 수 없다. [[elementary-function-on-a-region|영역 위의 초등함수]]의 (1)의 (ii)에 의해 $\operatorname{Elem}(G)$는 체이고, 체에서 $0$이 아닌 두 원소의 곱은 $0$이 아니기 때문이다. $|x|$를 만드는 $\sqrt{x^2}$이 $0$의 양쪽에서 서로 다른 유리함수 $x$, $-x$와 같다는 것이 차이를 만든다.
:::

:::exercise[원판에는 있고 평면에는 없는 제곱근]
$\mathbb{C}(z)$의 원소 $z^2 + 1$을 생각한다.

1. $f^2 = z^2 + 1$인 $f \in \operatorname{Elem}(B(0, 1))$로서 $f(0) = 1$인 것이 있음을 보여라.
2. $g^2 = z^2 + 1$인 $g \in \operatorname{Mer}(\mathbb{C})$가 없음을 보여라.
3. 1의 $f$는 $\operatorname{Mer}(\mathbb{C})$의 어떤 원소를 $B(0, 1)$로 제한한 것이 아님을 보여라.
:::

:::solution
**1.** $z \in B(0, 1)$이면 $|z^2| < 1$이므로 $\operatorname{Re}(1 + z^2) \ge 1 - |z^2| > 0$이고, [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $1 + z^2 \in \Omega$이다. 따라서 $\ell(z) = \operatorname{Log}(1 + z^2)$으로 정한 정칙함수 $\ell : B(0, 1) \to \mathbb{C}$가 있고, 주 로그의 (3)에 의해 $\exp(\ell(z)) = 1 + z^2$이다. 곧 $\ell$은 $1 + z^2$의 정칙 로그이다. $1 + z^2$은 $B(0, 1)$에서 정칙이고 값 $0$을 갖지 않는 초등함수이므로 [[elementary-function-on-a-region|영역 위의 초등함수]]의 (2)의 (ii)에 의해 $\ell$은 초등함수이고, 같은 항목의 (1)의 (ii)와 (2)의 (i)에 의해 $f = \exp \circ \bigl(\tfrac{1}{2}\ell\bigr)$도 초등함수이다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (4)의 (i)에 의해 $f^2 = 1 + z^2$이고, $\ell(0) = \operatorname{Log} 1 = 0$이므로 $f(0) = 1$이다.

**2.** 그런 $g$가 있다고 하자. $g \ne 0$이다. 먼저 $i$가 $g$의 극이라 하자. [[meromorphic-function|유리형 함수]]의 (5)의 (ii)에 의해 $w = g^{-1}$의 극은 $g$의 영점뿐이므로 $w$는 $i$에서 정칙이다. $w^2(z^2 + 1) = 1$의 양변을 $i$에서 계산하면 [[field-of-meromorphic-functions|유리형 함수의 체]]의 (1)의 (ii)에 의해 $w(i)^2 \cdot 0 = 1$이 되어 모순이다.

따라서 $g$는 $i$에서 정칙이고, $g(i)^2 = i^2 + 1 = 0$이므로 $g(i) = 0$이다. 유리형 함수의 체의 (2)에 의해 $g'$도 $i$에서 정칙이고, $g^2 = z^2 + 1$을 미분하면 $2gg' = 2z$이다. $i$에서 계산하면 $2 \cdot 0 \cdot g'(i) = 2i$, 곧 $0 = 2i$가 되어 모순이다.

**3.** $F \in \operatorname{Mer}(\mathbb{C})$이고 $F|_{B(0,1)} = f$라 하자. 제한은 환 준동형이므로 $F^2$과 $z^2 + 1$을 $B(0, 1)$로 제한한 것은 같고, 유리형 함수의 체의 (3)에 의해 제한은 단사이므로 $F^2 = z^2 + 1$이다. 이것은 2에 어긋난다.
:::

:::exercise[삼차방정식의 근이 만족하는 미분방정식]
복소수 $z$에 대하여 $P_z = X^3 - 3X + 2z \in \mathbb{C}[X]$라 하자.

1. $r > 0$과 정칙함수 $\varphi : B(0, r) \to \mathbb{C}$가 있어 $\varphi(0) = 0$이고 모든 $z \in B(0, r)$에서 $P_z(\varphi(z)) = 0$, $\varphi(z)^2 \ne 1$임을 보여라. $\varphi$가 $B(0, r)$ 위의 초등함수임을 보여라.
2. $\operatorname{Mer}(B(0, r))$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\varphi' = \frac{2}{3(1 - \varphi^2)}, \\
   &(1 - z^2)(\varphi')^2 = \frac{4 - \varphi^2}{9}
   \end{aligned}
   $$
3. $(1 - z^2)\varphi'' - z\varphi' + \dfrac{1}{9}\varphi = 0$임을 보여라.
:::

:::solution
**1.** $P_0(0) = 0$이고 $P_0'(0) = -3 \ne 0$이다. [[holomorphic-roots-of-polynomials|계수가 정칙인 다항식의 정칙인 근]]의 (1)을 $G = \mathbb{C}$, $z_0 = w_0 = 0$에 쓰면 $r > 0$과 정칙함수 $\varphi : B(0, r) \to \mathbb{C}$가 있어 $\varphi(0) = 0$이고, 모든 $z \in B(0, r)$에서 $P_z(\varphi(z)) = 0$이고 $P_z'(\varphi(z)) = 3\varphi(z)^2 - 3 \ne 0$이다. 곧 $\varphi(z)^2 \ne 1$이다. $\varphi$는 계수가 $\mathbb{C}(z) \subseteq \operatorname{Elem}(B(0, r))$에 속하는 다항식 $X^3 - 3X + 2z$의 근이므로 [[elementary-function-on-a-region|영역 위의 초등함수]]의 (2)의 (iii)에 의해 초등함수이다.

**2.** $\varphi^3 - 3\varphi + 2z = 0$을 미분하면 $3(\varphi^2 - 1)\varphi' + 2 = 0$이다. $\varphi^2 - 1 \ne 0$이므로 첫째 등식을 얻는다. 또 $2z = 3\varphi - \varphi^3$이므로
$$
\begin{aligned}
4 - 4z^2 &= 4 - \varphi^2(3 - \varphi^2)^2 \\
&= 4 - 9\varphi^2 + 6\varphi^4 - \varphi^6
\end{aligned}
$$
이고
$$
\begin{aligned}
&(1 - \varphi^2)^2(4 - \varphi^2) \\
&= (1 - 2\varphi^2 + \varphi^4)(4 - \varphi^2) \\
&= 4 - 9\varphi^2 + 6\varphi^4 - \varphi^6
\end{aligned}
$$
이므로 둘은 같다. 따라서
$$
\begin{aligned}
&(1 - z^2)(\varphi')^2 \\
&= \frac{(1 - \varphi^2)^2(4 - \varphi^2)}{4} \cdot \frac{4}{9(1 - \varphi^2)^2} \\
&= \frac{4 - \varphi^2}{9}
\end{aligned}
$$
이다.

**3.** 2의 둘째 등식을 미분하면
$$
\begin{aligned}
&2(1 - z^2)\varphi'\varphi'' - 2z(\varphi')^2 \\
&= -\frac{2}{9}\varphi\varphi'
\end{aligned}
$$
이다. 2의 첫째 등식에서 $\varphi' \ne 0$이므로 체 $\operatorname{Mer}(B(0, r))$에서 양변을 $2\varphi'$으로 나누면 $(1 - z^2)\varphi'' - z\varphi' = -\dfrac{1}{9}\varphi$이다. 근의 공식을 쓰지 않고도 대수방정식에서 선형 미분방정식을 얻었다.
:::

:::exercise[해가 영역에 따라 줄어드는 방정식]
미분방정식
$$
z^2y'' - zy' + y = 0
$$
을 생각한다.

1. $\operatorname{Mer}(\Omega)$ 안의 해를 모두 구하고, 해가 모두 $\Omega$ 위의 초등함수임을 보여라. $\Omega$는 [[principal-logarithm|주 로그]]의 것이다.
2. $\operatorname{Mer}(\mathbb{C} - \{0\})$ 안의 해가 정확히 $cz$($c \in \mathbb{C}$)임을 보여라.
:::

:::solution
**1.** $y_1 = z$이면 $y_1' = 1$, $y_1'' = 0$이고 $-z + z = 0$이다. $y_2 = z\operatorname{Log}$이면 $y_2' = \operatorname{Log} + 1$, $y_2'' = \dfrac{1}{z}$이고
$$
z - z(\operatorname{Log} + 1) + z\operatorname{Log} = 0
$$
이다. 곧 둘 다 $y'' - \dfrac{1}{z}y' + \dfrac{1}{z^2}y = 0$의 해이다. [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (6)에 의해
$$
\begin{aligned}
&\operatorname{Wr}(y_1, y_2) \\
&= z(\operatorname{Log} + 1) - z\operatorname{Log} = z \ne 0
\end{aligned}
$$
이다. [[field-of-meromorphic-functions|유리형 함수의 체]]의 (2)에 의해 $\operatorname{Const}(\operatorname{Mer}(\Omega)) = \mathbb{C}$이므로, 론스키안의 (5)의 (ii)에 의해 해는 정확히 $c_1z + c_2z\operatorname{Log}$($c_1, c_2 \in \mathbb{C}$)이다. $\operatorname{Log}$는 $z$의 정칙 로그이므로 [[elementary-function-on-a-region|영역 위의 초등함수]]의 (2)의 (ii)에 의해 초등함수이고, 같은 항목의 (1)의 (ii)에 의해 해는 모두 초등함수이다.

**2.** $G = \mathbb{C} - \{0\}$은 열린집합이고, $\Omega$와 $\{-z : z \in \Omega\}$의 합집합이다. 두 집합은 별 모양이고 $i$를 함께 원소로 가지므로 $G$는 영역이다. $cz$가 해라는 것은 1의 계산과 같다.

$y \in \operatorname{Mer}(G)$가 해라 하자. 제한은 미분 준동형이므로(유리형 함수의 체의 (3)) $y|_\Omega$도 해이고, 1에 의해 $y|_\Omega = c_1z + c_2z\operatorname{Log}$이다. $c_2 \ne 0$이라 하자.
$$
L = \frac{1}{c_2}\Bigl(\frac{y}{z} - c_1\Bigr) \in \operatorname{Mer}(G)
$$
로 두면 $L|_\Omega = \operatorname{Log}$이고 $(L')|_\Omega = \dfrac{1}{z}$이다. 제한은 단사이므로 $L' = \dfrac{1}{z}$이다. 유리형 함수의 체의 (2)에 의해 $L$의 극은 $L'$의 극이고 $\dfrac{1}{z}$은 $G$에서 극이 없으므로, $L$은 $G$에서 정칙이고 $\dfrac{z'}{z}$의 복소 원시함수이다. [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (1)의 (ii)에 의해 $L$에 어떤 복소수를 더한 것이 $G$에서 $z$의 정칙 로그가 되는데, 이것은 같은 항목의 (7)의 (i)에 어긋난다. 따라서 $c_2 = 0$이고 $y|_\Omega = c_1z$이며, 제한이 단사이므로 $y = c_1z$이다.
:::

:::exercise[모든 유리수에서 꺾이는 연속함수]
[[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)의 전단사 $\mathbb{N} \to \mathbb{Q}$를 하나 정하고 $n$에서의 값을 $r_n$이라 하자. $x \in (0, 1)$에 대하여
$$
\begin{aligned}
F(x) &= \sum_{n=1}^{\infty} w_n|x - r_n|, \\
w_n &= \frac{2^{-n}}{1 + |r_n|}
\end{aligned}
$$
로 정한다.

1. 급수가 모든 $x \in (0, 1)$에서 수렴하고 $F : (0, 1) \to \mathbb{R}$가 연속함수임을 보여라.
2. $F$가 $(0, 1)$에 속하는 어느 유리수에서도 미분가능하지 않음을 보여라.
3. $F$를 $(0, 1)$에 포함되는 어느 열린구간으로 제한해도 그 구간 위의 초등함수가 아님을 보여라.
:::

:::solution
**1.** $x \in (0, 1)$이면 [[triangle-inequality|삼각부등식]]의 (3)에 의해 $|x - r_n| \le |x| + |r_n| \le 1 + |r_n|$이므로 $0 \le w_n|x - r_n| \le 2^{-n}$이다. $2^{-n}$의 급수는 [[geometric-series|등비급수]]의 (2)에 의해 수렴하고 합이 $1$이다. [[comparison-test|비교 판정법]]의 (2)에 의해 $F(x)$의 급수도 수렴한다.

$x, y \in (0, 1)$이면 모든 $n$에서 $|x - r_n| \le |x - y| + |y - r_n|$(삼각부등식의 (4))이고 $w_n \le 2^{-n}$이므로
$$
\begin{aligned}
&w_n|x - r_n| \\
&\le w_n|y - r_n| + 2^{-n}|x - y|
\end{aligned}
$$
이다. 비교 판정법의 (2)와 [[linearity-of-series|급수의 선형성]]의 (2), (3)에 의해 $F(x) \le F(y) + |x - y|$이다. $x$와 $y$를 바꾸어도 성립하므로 $|F(x) - F(y)| \le |x - y|$이고, $F$는 연속함수이다.

**2.** $m$이 자연수이고 $r_m \in (0, 1)$이라 하자. $r = r_m$으로 쓴다. $h > 0$이고 $r - h, r + h \in (0, 1)$이면 급수의 선형성에 의해
$$
\begin{aligned}
&F(r + h) + F(r - h) - 2F(r) \\
&= \sum_{n=1}^{\infty} w_n\bigl(|r - r_n + h| \\
&\qquad + |r - r_n - h| - 2|r - r_n|\bigr)
\end{aligned}
$$
이다. 삼각부등식의 (1)에 의해 $2|a| = |(a + h) + (a - h)| \le |a + h| + |a - h|$이므로 모든 항이 $0$ 이상이고, $n = m$인 항은 $2hw_m$이다. 비교 판정법의 (1)에 의해 급수의 합은 부분합 이상이므로
$$
\begin{aligned}
&F(r + h) + F(r - h) - 2F(r) \\
&\ge 2hw_m
\end{aligned}
$$
이다. 양변을 $h$로 나누면
$$
\begin{aligned}
&\frac{F(r + h) - F(r)}{h} \\
&\quad - \frac{F(r - h) - F(r)}{-h} \ge 2w_m
\end{aligned}
$$
이다. $F$가 $r$에서 미분가능하면, $r + h$와 $r - h$에서의 차분몫은 $h$가 충분히 작을 때 둘 다 $F'(r)$과의 차가 $w_m$보다 작다. 그러면 왼쪽은 $2w_m$보다 작아 모순이다($w_m > 0$이다). 따라서 $F$는 $r$에서 미분가능하지 않다.

**3.** $I \subseteq (0, 1)$이 열린구간이고 $F|_I$가 $I$ 위의 초등함수라 하자. [[real-elementary-functions-extend|구간을 줄이면 정칙인 초등함수이다]]의 (2)를 $I_0 = I$에 쓰면 $F|_J$가 미분가능한 함수인 열린구간 $J \subseteq I$가 있다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $J$에는 유리수 $r$이 있다. $J$는 $r$을 원소로 갖는 열린구간이므로 $r$에 충분히 가까운 $x$에서 $F$와 $F|_J$의 차분몫은 같고, $F$는 $r$에서 미분가능하다. 이것은 2에 어긋난다.

$F$는 연속함수이므로 [[real-elementary-function|구간 위의 초등함수]]의 (1)만으로는 이 결론을 얻을 수 없다.
:::
